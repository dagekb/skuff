/* ============================================================
   Tilbud i MatPlan

   Henter de samme tilbudene som skuff.no/tilbud viser, finner hvilke
   matvarer i oppskriftene som er på tilbud i den viste uken hos
   butikkene man har valgt, og lar planleggeren foreslå middager
   bygget på dem.

   Lastes før app.js. Bruker state, visMandag og hjelpefunksjonene i
   app.js først når de kalles, så rekkefølgen spiller ingen rolle.
   ============================================================ */
const TILBUD = (() => {
  // Samme kilde som tilbudssiden: dataene ligger på en egen gren i GitHub.
  const DATA = /(^|\.)skuff\.no$/.test(location.hostname)
    ? "https://raw.githubusercontent.com/dagekb/skuff/tilbud-data/"
    : "../tilbud/data/";
  const MND = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"];
  // En matvare er hovedvaren i en rett når den er kjøtt eller fisk, eller står for minst en firedel av prisen.
  const HOVEDANDEL = 0.25;

  let aktive = null, feilet = false, ferdig = false;
  const kjedenavn = {};
  let perVare = {};           // ingrediens-id -> alle tilbud som passer
  const venter = [];
  let ukeCache = { nokkel: "", kart: {} };

  /* ---------- Data ---------- */

  function last() {
    fetch(DATA + "aktive.json", { cache: "no-cache" })
      .then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))
      .then(a => {
        aktive = a;
        (a.kjeder || []).forEach(k => { kjedenavn[k.id] = k.navn.replace(" og Matkroken", ""); });
        perVare = {};
        (a.tilbud || []).forEach(t => {
          const navn = t.tittel + (t.vare ? " " + t.vare : "");
          window.TILBUDSORD.finn(navn, t.kat).forEach(id => {
            if (typeof INGREDIENSER !== "undefined" && INGREDIENSER[id]) (perVare[id] = perVare[id] || []).push(t);
          });
        });
      })
      .catch(() => { feilet = true; })
      .then(() => {
        ferdig = true;
        ukeCache = { nokkel: "", kart: {} };
        venter.splice(0).forEach(f => { try { f(); } catch (e) { console.error(e); } });
      });
  }
  function klar(f) { if (ferdig) f(); else venter.push(f); }

  function kjeder() { return aktive ? aktive.kjeder : []; }
  function navnPa(id) { return kjedenavn[id] || id; }

  /* ---------- Valg ---------- */

  function innst() {
    const s = state.settings;
    if (s.tilbudPaa === undefined) s.tilbudPaa = true;
    if (!Array.isArray(s.tilbudKjeder)) {
      // Første gang: start med butikkene som er valgt på tilbudssiden.
      let fra = [];
      try { fra = JSON.parse(localStorage.getItem("tilbud-kjeder")) || []; } catch (e) {}
      s.tilbudKjeder = Array.isArray(fra) ? fra : [];
    }
    return s;
  }
  function paa() { return ferdig && !!aktive && innst().tilbudPaa !== false; }
  function valgteKjeder() {
    const valgt = innst().tilbudKjeder.filter(id => kjedenavn[id]);
    return valgt.length ? valgt : kjeder().map(k => k.id);
  }
  function alleValgt() { return valgteKjeder().length === kjeder().length; }

  /* ---------- Tilbud for en uke ---------- */

  function dato(s) { return s ? new Date(s + "T00:00:00") : null; }
  function iDag() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function slutten(mon) { const d = new Date(mon); d.setDate(d.getDate() + 6); return d; }

  // Et tilbud teller for uken når det gjelder minst én av dagene.
  // Uten sluttdato (Rema, Obs) regnes det som gyldig ut inneværende uke.
  function gjelder(t, mon) {
    const son = slutten(mon);
    const fra = dato(t.start) || dato(t.fra) || iDag();
    let til = dato(t.tom);
    if (!til) til = slutten(mandag(iDag()));
    return fra <= son && til >= mon;
  }

  function prisTall(t) { return typeof t.pris === "number" ? t.pris : Infinity; }

  // ingrediens-id -> tilbud i uken, billigst først
  function forUke(mon) {
    if (!paa()) return {};
    const valgt = valgteKjeder();
    const nokkel = datoNokkel(mon) + "|" + valgt.join(",");
    if (ukeCache.nokkel === nokkel) return ukeCache.kart;
    const kart = {};
    for (const id in perVare) {
      const l = perVare[id].filter(t => valgt.includes(t.kjede) && gjelder(t, mon));
      if (l.length) kart[id] = l.sort((a, b) => prisTall(a) - prisTall(b));
    }
    ukeCache = { nokkel, kart };
    return kart;
  }
  function forVare(id, mon) { return forUke(mon || visMandag)[id] || []; }
  function harUke(mon) { return Object.keys(forUke(mon || visMandag)).length > 0; }

  /* ---------- Retter ---------- */

  function erMiddag(r) { return r.type === "vanlig" && r.slots.includes("middag"); }

  // Andelen av rettens pris en matvare står for, og om den er hovedvaren.
  function erHoved(r, iid) {
    const ing = INGREDIENSER[iid];
    if (!ing) return false;
    if (ing.kat === "Kjøtt & fisk") return true;
    const liste = ingFor(r);
    const sum = liste.reduce((s, [id, q]) => s + (INGREDIENSER[id] ? INGREDIENSER[id].pris * q : 0), 0);
    const rad = liste.find(([id]) => id === iid);
    return !!rad && sum > 0 && ing.pris * rad[1] / sum >= HOVEDANDEL;
  }
  function varerI(r, mon) {
    const kart = forUke(mon || visMandag);
    return ingFor(r).map(([id]) => id).filter(id => kart[id]);
  }
  function hovedvarer(r, mon) { return varerI(r, mon).filter(id => erHoved(r, id)); }

  /* Brukes av kandidater() i app.js: middager bygget på tilbudsvarer, men
     ikke samme tilbudsvare mer enn to ganger i uken. Gir null når det er
     for få å velge mellom, og planleggeren gjør som før. */
  function middagsutvalg(pool, used) {
    if (!paa()) return null;
    const med = pool.filter(r => erMiddag(r) && !used.has(r.id) && hovedvarer(r).length);
    if (med.length < 3) return null;
    const brukt = {};
    used.forEach(id => {
      const r = oppskrift(id);
      if (r && erMiddag(r)) hovedvarer(r).forEach(v => { brukt[v] = (brukt[v] || 0) + 1; });
    });
    // Helst en ny hovedvare hver dag, ellers ikke samme vare mer enn to ganger.
    const nye = med.filter(r => hovedvarer(r).some(v => !brukt[v]));
    if (nye.length >= 3) return nye;
    const spredt = med.filter(r => hovedvarer(r).some(v => (brukt[v] || 0) < 2));
    return spredt.length >= 3 ? spredt : med;
  }

  /* ---------- Tekst ---------- */

  function kr(n) { return n.toFixed(2).replace(".", ",").replace(",00", ",-"); }
  function prisTekst(t) {
    if (typeof t.pris === "number") {
      return (t.antall > 1 ? t.antall + " for " : "") + kr(t.pris);
    }
    return t.pristekst || "tilbud";
  }
  function kortDato(s) { const d = dato(s); return d ? d.getDate() + ". " + MND[d.getMonth()] : ""; }
  function kort(t) { return navnPa(t.kjede) + " " + prisTekst(t); }

  // Linje under et måltid: «🏷️ Kjøttdeig: Joker 59,90 · Løk: Kiwi 9,90»
  function linje(r) {
    if (!r) return "";
    const ids = varerI(r);
    if (!ids.length) return "";
    const hoved = ids.filter(id => erHoved(r, id));
    const rekke = hoved.concat(ids.filter(id => !hoved.includes(id))).slice(0, 3);
    return `<p class="m-tilbud">🏷️ ${rekke.map(id => `<button class="lenkeknapp" onclick="visMatvare('${id}')">${esc(INGREDIENSER[id].navn)}</button>: ${esc(kort(forVare(id)[0]))}`).join(" · ")}${ids.length > 3 ? ` · +${ids.length - 3}` : ""}</p>`;
  }
  function merke(id) {
    const l = forVare(id);
    return l.length ? `<span class="tilbudsmerke" title="${esc(l.length + " tilbud denne uken")}">🏷️ ${esc(kort(l[0]))}</span>` : "";
  }
  function tittel(t) {
    const navn = t.vare && t.vare.toLowerCase().indexOf(t.tittel.toLowerCase().split(" ")[0]) === -1 && !/[*\/]/.test(t.tittel) ? t.tittel + " – " + t.vare : (t.vare || t.tittel);
    return navn;
  }

  /* ---------- Ukeplan: boks øverst ---------- */

  function ukeboks() {
    if (!ferdig) return `<section class="tilbudsboks"><p>🏷️ Henter ukens tilbud …</p></section>`;
    if (feilet || !aktive) return `<section class="tilbudsboks"><p>🏷️ Fikk ikke hentet tilbudene akkurat nå.</p></section>`;
    if (innst().tilbudPaa === false) {
      return `<section class="tilbudsboks av"><p>🏷️ Middager fra ukens tilbud er slått av.
        <button class="lenkeknapp" onclick="TILBUD.slaPaa(true)">Slå på</button></p></section>`;
    }
    const kart = forUke(visMandag);
    const hoved = Object.keys(kart).filter(id => INGREDIENSER[id].kat === "Kjøtt & fisk" || alleOppskrifter().some(r => erMiddag(r) && r.ing.some(([x]) => x === id) && erHoved(r, id)));
    const butikker = alleValgt() ? "alle butikkene" : valgteKjeder().map(navnPa).join(", ");
    if (!Object.keys(kart).length) {
      return `<section class="tilbudsboks"><p>🏷️ Ingen kjente tilbud for denne uken hos ${esc(butikker)} ennå.
        Tilbudene for neste uke kommer i løpet av søndag og mandag.</p>
        <p><button class="lenkeknapp" onclick="TILBUD.visValg()">Velg butikker</button></p></section>`;
    }
    return `<section class="tilbudsboks">
      <p>🏷️ <strong>${hoved.length} middagsvarer</strong> er på tilbud denne uken hos ${esc(butikker)}.
        Når du genererer, bygges middagene på dem.</p>
      <div class="tb-knapper">
        <button onclick="TILBUD.visMiddager()">🍽️ Middager med tilbudsvarer</button>
        <button onclick="TILBUD.visValg()">🏪 Velg butikker</button>
        <a class="knapplenke" href="../tilbud/">Alle tilbud ↗</a>
      </div>
    </section>`;
  }

  /* ---------- Velg butikker ---------- */

  function valgChips() {
    const valgt = innst().tilbudKjeder;
    const ingen = !valgt.filter(id => kjedenavn[id]).length;
    return `<div class="typevalg-gruppe">
      <label class="typevalg ${ingen ? "valgt" : ""}"><input type="checkbox" ${ingen ? "checked" : ""}
        onchange="TILBUD.velgKjede('')"> Alle</label>
      ${kjeder().map(k => {
        const p = !ingen && valgt.includes(k.id);
        return `<label class="typevalg ${p ? "valgt" : ""}"><input type="checkbox" ${p ? "checked" : ""}
          onchange="TILBUD.velgKjede('${k.id}')"> ${esc(navnPa(k.id))}</label>`;
      }).join("")}
    </div>`;
  }
  function innstillingsboks() {
    const s = innst();
    return `<div class="inn-boks">
      <h3>🏷️ Middager fra ukens tilbud</h3>
      <p class="liten">Planleggeren bygger middagene på kjøtt, fisk og andre hovedvarer som er på tilbud
         i uken du planlegger, hos butikkene du velger. Tilbudene hentes fra
         <a href="../tilbud/">skuff.no/tilbud</a>.</p>
      <label class="typevalg ${s.tilbudPaa !== false ? "valgt" : ""}"><input type="checkbox" ${s.tilbudPaa !== false ? "checked" : ""}
        onchange="TILBUD.slaPaa(this.checked)"> Bruk tilbudene</label>
      ${aktive ? `<h3>Butikker</h3>${valgChips()}` : `<p class="liten">${ferdig ? "Fikk ikke hentet tilbudene." : "Henter tilbudene …"}</p>`}
    </div>`;
  }
  let valgModal = false;
  function visValg() {
    valgModal = true;
    const innhold = document.getElementById("modal-innhold");
    innhold.innerHTML = `<h2>🏪 Hvilke butikker handler du i?</h2>
      <p class="liten">Bare tilbud fra disse brukes når middagene foreslås. Valget huskes.</p>
      ${valgChips()}
      <div class="modal-knapper"><button class="primar" onclick="lukkModal()">Ferdig</button></div>`;
    document.getElementById("modal-overlay").hidden = false;
  }
  function velgKjede(id) {
    const s = innst();
    let valgt = s.tilbudKjeder.filter(x => kjedenavn[x]);
    if (!id) valgt = [];
    else if (valgt.includes(id)) valgt = valgt.filter(x => x !== id);
    else valgt.push(id);
    if (valgt.length === kjeder().length) valgt = [];
    s.tilbudKjeder = valgt;
    ukeCache.nokkel = "";
    lagre(); render();
    if (valgModal && !document.getElementById("modal-overlay").hidden) visValg();
  }
  function slaPaa(p) {
    innst().tilbudPaa = !!p;
    ukeCache.nokkel = "";
    lagre(); render();
  }

  /* ---------- Middager med tilbudsvarer ---------- */

  let mKtx = null;
  function retterMed(iid) {
    const s = state.settings;
    return alleOppskrifter().filter(r =>
      erMiddag(r) && r.ing.some(([x]) => x === iid) &&
      !s.blocked.includes(r.id) && (!harMisliktIngrediens(r) || erHvitelistet(r.id)));
  }
  function trekk(liste, n) {
    const kopi = liste.slice(), ut = [];
    while (ut.length < n && kopi.length) ut.push(kopi.splice(Math.floor(Math.random() * kopi.length), 1)[0]);
    return ut;
  }
  function velgUtvalg(iid) {
    // Rettene der varen er hovedvaren først, og så litt tilfeldig blant dem.
    const alle = retterMed(iid);
    const hoved = alle.filter(r => erHoved(r, iid));
    const resten = alle.filter(r => !hoved.includes(r));
    return trekk(hoved, 6).concat(trekk(resten, Math.max(0, 6 - hoved.length)));
  }

  function visMiddager(iid) {
    valgModal = false;
    const kart = forUke(visMandag);
    let varer = Object.keys(kart).filter(id => retterMed(id).some(r => erHoved(r, id)));
    // Kjøtt og fisk først, så det som er billigst i forhold til vanlig pris.
    varer.sort((a, b) => (INGREDIENSER[b].kat === "Kjøtt & fisk") - (INGREDIENSER[a].kat === "Kjøtt & fisk") ||
      INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb"));
    if (iid && !varer.includes(iid) && INGREDIENSER[iid]) varer.unshift(iid);
    const valgt = iid && INGREDIENSER[iid] ? iid : varer[0];
    mKtx = { varer, valgt, retter: valgt ? velgUtvalg(valgt).map(r => r.id) : [] };
    tegnMiddager();
  }
  function velgVare(iid) {
    mKtx.valgt = iid;
    mKtx.retter = velgUtvalg(iid).map(r => r.id);
    tegnMiddager();
  }
  function andreForslag() { velgVare(mKtx.valgt); }

  function tegnMiddager() {
    const { varer, valgt, retter } = mKtx;
    const uke = hentUke(ukeKey(visMandag));
    const { uke: ukeNr } = ukeInfo(visMandag);
    const chip = id => `<button class="valgchip ${id === valgt ? "valgt" : ""}" onclick="TILBUD.velgVare('${id}')">${
      esc(INGREDIENSER[id].navn.replace(/\s*\(.*?\)/, ""))}</button>`;
    const kjott = varer.filter(id => INGREDIENSER[id].kat === "Kjøtt & fisk");
    const annet = varer.filter(id => !kjott.includes(id));
    const chips = (kjott.length ? `<p class="tb-gruppe">Kjøtt og fisk</p><div class="typevalg-gruppe">${kjott.map(chip).join("")}</div>` : "") +
      (annet.length ? `<details class="tb-annet" ${annet.includes(valgt) ? "open" : ""}><summary>Grønnsaker og annet (${annet.length})</summary>
        <div class="typevalg-gruppe">${annet.map(chip).join("")}</div></details>` : "");
    const tilbud = valgt ? forVare(valgt) : [];
    const tilbudsliste = tilbud.length
      ? `<ul class="tb-liste">${tilbud.slice(0, 5).map(t => `<li><strong>${esc(navnPa(t.kjede))}</strong> ${esc(tittel(t))}
          <span class="tb-pris">${esc(prisTekst(t))}</span>${t.tom ? ` <span class="liten">t.o.m. ${kortDato(t.tom)}</span>` : ""}</li>`).join("")}
          ${tilbud.length > 5 ? `<li class="liten">… og ${tilbud.length - 5} til</li>` : ""}</ul>`
      : (valgt ? `<p class="liten">${esc(INGREDIENSER[valgt].navn)} er ikke på tilbud i uke ${ukeNr} hos butikkene du har valgt.</p>` : "");
    const dagValg = id => DAGNAVN.map((n, i) => {
      const naa = uke && uke.days[i] && oppskrift(uke.days[i].middag);
      return `<button class="dagknapp" onclick="TILBUD.leggPaa('${id}', ${i})" title="${esc(naa ? "Bytter ut " + naa.navn : "Ingen middag")}">${n.slice(0, 3)}</button>`;
    }).join("");
    const kort = retter.map(id => {
      const r = oppskrift(id);
      if (!r) return "";
      const hovedIng = ingFor(r).slice(0, 5).map(([x]) => (forVare(x).length ? "🏷️" : "") + (INGREDIENSER[x] ? INGREDIENSER[x].navn : x)).join(", ");
      return `<div class="forslag-kort tb-kort">
        <button class="fk-navn lenkeknapp" onclick="visOppskrift('${r.id}')">${erFavoritt(r.id) ? "⭐ " : ""}${esc(r.navn)}</button>
        <span class="fk-ing">${esc(hovedIng)}</span>
        <span class="fk-meta"><span class="fk-pris">≈ ${fmtPris(prisFor(r))}</span>
          <span class="fk-dekning">⚡ ${Math.round(energiFor(r))} kcal</span>
          <span class="fk-dekning">${vanskelighet(r).ikon} ${vanskelighet(r).navn}</span></span>
        <span class="tb-dager"><span class="liten">Legg på:</span> ${dagValg(r.id)}</span>
      </div>`;
    }).join("");
    document.getElementById("modal-innhold").innerHTML = `
      <h2>🍽️ Middager med tilbudsvarer – uke ${ukeNr}</h2>
      ${varer.length ? `<div class="tb-varer">${chips}</div>` :
        `<p>Ingen middagsvarer er på tilbud denne uken hos butikkene du har valgt.</p>`}
      ${tilbudsliste}
      ${retter.length ? `<div class="forslagliste">${kort}</div>` : ""}
      <div class="modal-knapper">
        <button onclick="lukkModal()">Lukk</button>
        ${valgt ? `<button class="primar" onclick="TILBUD.andreForslag()">🔄 Andre forslag</button>` : ""}
      </div>`;
    document.getElementById("modal-overlay").hidden = false;
  }

  function leggPaa(id, i) {
    const r = oppskrift(id);
    if (!r) return;
    const key = ukeKey(visMandag);
    if (!hentUke(key)) {
      const used = new Set();
      state.weeks[key] = { days: Array.from({ length: 7 }, (_, d) => genererDag(used, d)), checked: {} };
    }
    const dag = state.weeks[key].days[i];
    delete dag.slettet;
    dag.middag = id;
    lagre(); render(); lukkModal();
    visToast("«" + r.navn + "» er lagt på " + DAGNAVN[i].toLowerCase() + ".");
  }

  /* ---------- Matvare-popup ---------- */

  function matvaredel(id) {
    if (!paa()) return "";
    const l = forVare(id);
    const kanMiddag = retterMed(id).some(r => erHoved(r, id));
    if (!l.length && !kanMiddag) return "";
    const sok = encodeURIComponent(INGREDIENSER[id].navn.replace(/\s*\(.*?\)\s*/g, " ").trim());
    return `<div class="mv-tilbud">
      ${l.length ? `<p><strong>🏷️ På tilbud denne uken</strong></p>
      <ul class="tb-liste">${l.slice(0, 4).map(t => `<li><strong>${esc(navnPa(t.kjede))}</strong> ${esc(tittel(t))}
        <span class="tb-pris">${esc(prisTekst(t))}</span></li>`).join("")}</ul>
      <a class="liten" href="../tilbud/?sok=${sok}">Se alle i Tilbud ↗</a>` : ""}
      ${kanMiddag ? `<p><button onclick="lukkMatvare(); TILBUD.visMiddager('${id}')">🍽️ Middager med ${esc(INGREDIENSER[id].navn.replace(/\s*\(.*?\)/, "").toLowerCase())}</button></p>` : ""}
    </div>`;
  }

  last();

  return {
    klar, paa, forUke, forVare, harUke, varerI, hovedvarer, middagsutvalg, erMiddag,
    linje, merke, ukeboks, innstillingsboks, visValg, velgKjede, slaPaa,
    visMiddager, velgVare, andreForslag, leggPaa, matvaredel
  };
})();
