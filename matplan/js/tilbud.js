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

  /* ---------- Hvor mye man sparer ---------- */

  // Andelen som spares på et tilbud. Coop og Kiwi oppgir det sjelden, og da regnes det med ANTATT.
  const ANTATT = 0.15;
  function andel(t) {
    let a = null;
    if (typeof t.spart === "number" && t.spart > 0) a = t.spart / 100;
    else {
      const m = /-\s*(\d{1,2})\s*%/.exec(t.pristekst || "");
      if (m) a = Number(m[1]) / 100;
      else if (t.for && typeof t.pris === "number") a = 1 - t.pris / ((t.antall || 1) * t.for);
    }
    if (!(a > 0)) return null;
    // «3 for 2» lønner seg bare om man trenger flere. Regn bare med halve rabatten.
    if (t.antall > 1 || /^\s*\d+\s*for\s*\d/i.test(t.pristekst || "")) a /= 2;
    return Math.min(a, 0.7);
  }
  // Det tilbudet som gir mest rabatt. Er rabatten ukjent, regnes det som ANTATT.
  function beste(liste) {
    let b = null, ba = -1;
    for (const t of liste) {
      const a = andel(t), v = a == null ? ANTATT - 0.001 : a;
      if (v > ba || (v === ba && prisTall(t) < prisTall(b))) { ba = v; b = t; }
    }
    return b;
  }
  // Kroner spart på en mengde av en matvare, regnet fra planleggerens vanlige pris.
  function sparPaVare(id, mengde, liste) {
    const t = beste(liste);
    if (!t) return { kr: 0, t: null, antatt: false };
    const a = andel(t);
    return { kr: INGREDIENSER[id].pris * mengde * (a == null ? ANTATT : a), t, antatt: a == null };
  }
  // pers: antall personer den dagen retten lages (ellers det vanlige antallet).
  function sparRett(r, mon, pers) {
    let kr = 0;
    for (const [id, q] of ingFor(r)) {
      const l = forVare(id, mon);
      if (l.length) kr += sparPaVare(id, q * (pers || PERS()), l).kr;
    }
    return kr;
  }
  function sparTekst(n) { return n >= 5 ? "spar ca. " + Math.round(n) + " kr" : ""; }

  // Mengden av hver matvare i ukens plan, som i handlelisten.
  function mengder(uke) {
    const map = {};
    uke.days.forEach((d, i) => {
      if (!dagTellesMed(uke, i)) return;
      const p = PERS(i);
      for (const slot of SLOTS) {
        const r = !LAGER.fraLager(d, slot) && oppskrift(d[slot]);
        if (r) for (const [id, q] of ingFor(r)) map[id] = (map[id] || 0) + q * p;
      }
    });
    return map;
  }
  function ukeSpar(uke) {
    const map = mengder(uke);
    let kr = 0;
    for (const id in map) { const l = forVare(id); if (l.length) kr += sparPaVare(id, map[id], l).kr; }
    return kr;
  }

  // Linje under et måltid: «🏷️ Kjøttdeig: Joker 59,90 · Løk: Kiwi 9,90»
  function linje(r, pers) {
    if (!r) return "";
    const ids = varerI(r);
    if (!ids.length) return "";
    const hoved = ids.filter(id => erHoved(r, id));
    const rekke = hoved.concat(ids.filter(id => !hoved.includes(id))).slice(0, 3);
    const spar = sparTekst(sparRett(r, null, pers));
    const navn = rekke.map(id => INGREDIENSER[id].navn.replace(/\s*\(.*?\)/, "").toLowerCase());
    const tekst = navn.join(", ").replace(/^./, c => c.toUpperCase()) + (ids.length > 3 ? " m.m." : "");
    return `<p class="m-tilbud">🏷️ ${esc(tekst)} på tilbud${spar ? ` · <span class="m-spar">${spar}</span>` : ""}</p>`;
  }
  function merke(id) {
    const l = forVare(id);
    return l.length ? `<span class="tilbudsmerke" title="${esc(l.length + " tilbud denne uken")}">🏷️ ${esc(kort(beste(l)))}</span>` : "";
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
    const uke = hentUke(ukeKey(visMandag));
    let spar = "";
    if (uke) {
      const total = ukeSpar(uke);
      let kupp = null;
      uke.days.forEach((d, i) => {
        const r = dagTellesMed(uke, i) && !LAGER.fraLager(d, "middag") && oppskrift(d.middag);
        if (r) { const kr = sparRett(r, null, PERS(i)); if (!kupp || kr > kupp.kr) kupp = { r, kr, i }; }
      });
      if (total >= 5) spar = `<p class="tb-spar">💰 Du sparer ca. <strong>${Math.round(total)} kr</strong> denne uken</p>`;
      if (kupp && kupp.kr >= 10) spar += `<p class="tb-kupp">🏆 Ukens kupp: <button class="lenkeknapp" onclick="visOppskrift('${kupp.r.id}')">${esc(kupp.r.navn)}</button>
        <span class="liten">(${DAGNAVN[kupp.i].toLowerCase()})</span></p>`;
    }
    return `<section class="tilbudsboks">
      ${nyeAviser()}
      <p>🏷️ <strong>${hoved.length} middagsvarer</strong> på tilbud hos ${esc(butikker)}</p>
      ${spar}
      <div class="tb-knapper tb-tre">
        <button onclick="TILBUD.visMiddager()">🍽️ Middager</button>
        <button onclick="TILBUD.visValg()">🏪 Butikker</button>
        <a class="knapplenke" href="../tilbud/">🏷️ Tilbud</a>
      </div>
    </section>`;
  }

  // Fredag til søndag: er neste ukes kundeaviser kommet, foreslås det å planlegge neste uke.
  function nyeAviser() {
    const iDagMon = mandag(iDag());
    if (datoNokkel(visMandag) !== datoNokkel(iDagMon) || [1, 2, 3, 4].includes(new Date().getDay())) return "";
    const neste = slutten(iDagMon);
    neste.setDate(neste.getDate() + 1);
    const valgt = valgteKjeder();
    const kjeder = [...new Set((aktive.tilbud || [])
      .filter(t => valgt.includes(t.kjede) && dato(t.start) && dato(t.start) >= neste).map(t => t.kjede))];
    if (!kjeder.length) return "";
    const { uke: nr } = ukeInfo(neste);
    return `<p class="tb-nytt">📰 Nye aviser for uke ${nr} (${esc(kjeder.map(navnPa).join(", "))}) ·
      <button class="lenkeknapp" onclick="nesteUke()">Planlegg uke ${nr} →</button></p>`;
  }

  /* ---------- Hvor lønner det seg å handle? ---------- */

  let ruteValg = 0;
  // For ukens handleliste: hva man sparer i hver butikk, og i de to butikkene som sammen gir mest.
  function butikkvalg(uke) {
    const map = mengder(uke), kart = forUke(visMandag), per = {};
    // Er matlageret i bruk, teller bare det som må kjøpes.
    if (LAGER.iBruk()) {
      const kjop = LAGER.maaKjopes(uke, visMandag);
      for (const id in map) { map[id] = Math.min(map[id], kjop[id] || 0); if (!(map[id] > 0)) delete map[id]; }
    }
    for (const id in map) {
      const l = kart[id];
      if (!l) continue;
      for (const k of new Set(l.map(t => t.kjede))) {
        const sp = sparPaVare(id, map[id], l.filter(t => t.kjede === k));
        const p = per[k] = per[k] || { kjeder: [k], kr: 0, varer: [] };
        p.kr += sp.kr;
        p.varer.push({ id, t: sp.t, kr: sp.kr });
      }
    }
    const enkelt = Object.values(per).sort((a, b) => b.kr - a.kr);
    let par = null;
    const topp = enkelt.slice(0, 6);
    for (let i = 0; i < topp.length; i++) for (let j = i + 1; j < topp.length; j++) {
      const beste = {};
      for (const v of topp[i].varer.concat(topp[j].varer)) if (!beste[v.id] || v.kr > beste[v.id].kr) beste[v.id] = v;
      const varer = Object.values(beste), kr = varer.reduce((s, v) => s + v.kr, 0);
      if (!par || kr > par.kr) par = { kjeder: [topp[i].kjeder[0], topp[j].kjeder[0]], kr, varer };
    }
    const ruter = enkelt.slice(0, 3);
    // To butikker vises bare når det lønner seg merkbart mer enn den beste alene.
    if (par && enkelt[0] && par.kr - enkelt[0].kr >= Math.max(25, enkelt[0].kr * 0.2)) ruter.push(par);
    return ruter;
  }

  function butikkboks(uke) {
    if (!paa() || !uke) return "";
    const ruter = butikkvalg(uke);
    if (!ruter.length || ruter[0].kr < 5) return "";
    if (ruteValg >= ruter.length) ruteValg = 0;
    const valgt = ruter[ruteValg];
    const navn = r => r.kjeder.map(navnPa).join(" + ");
    const valg = ruter.map((r, i) => `<button class="valgchip ${i === ruteValg ? "valgt" : ""}" onclick="TILBUD.velgRute(${i})">
      ${i === 0 ? "🥇 " : r.kjeder.length > 1 ? "🔀 " : ""}${esc(navn(r))} <span class="chip-antall">ca. ${Math.round(r.kr)} kr</span></button>`).join("");
    const varer = valgt.varer.slice().sort((a, b) => b.kr - a.kr).map(v => `<li>
      <span>${esc(INGREDIENSER[v.id].navn)}</span>
      <span class="liten">${esc(navnPa(v.t.kjede))}: ${esc(tittel(v.t))}</span>
      <span class="tb-pris">${esc(prisTekst(v.t))}</span></li>`).join("");
    return `<section class="butikkboks">
      <h3>🛒 Hvor lønner det seg å handle denne uken?</h3>
      <p class="liten">Regnet ut fra tilbudene på varene i handlelisten.</p>
      <div class="typevalg-gruppe">${valg}</div>
      <p>${valgt.varer.length} varer på tilbud hos ${esc(navn(valgt))} – du sparer ca. <strong>${Math.round(valgt.kr)} kr</strong>.</p>
      <details><summary>Se hvilke varer</summary><ul class="tb-liste tb-rute">${varer}</ul></details>
      <div class="tb-knapper">
        <button class="primar" onclick="TILBUD.tilHandlelisten()">📝 Legg varene i handlelisten på Tilbud</button>
        <button onclick="TILBUD.brukRute()">🔄 Lag uken med bare ${esc(navn(valgt))}</button>
      </div>
    </section>`;
  }
  function velgRute(i) { ruteValg = i; render(); }
  function valgtRute() {
    const uke = hentUke(ukeKey(visMandag));
    return uke ? butikkvalg(uke)[ruteValg] : null;
  }

  // Legger de valgte tilbudsvarene i handlelisten på tilbudssiden (samme nettleser, nøkkel tilbud-handleliste).
  function tilHandlelisten() {
    const rute = valgtRute();
    if (!rute) return;
    let liste = [];
    try { liste = JSON.parse(localStorage.getItem("tilbud-handleliste")) || []; } catch (e) {}
    if (!Array.isArray(liste)) liste = [];
    let nye = 0;
    for (const { t } of rute.varer) {
      if (liste.some(x => x.kjede === t.kjede && x.id === t.id)) continue;
      let pris = typeof t.pris === "number" ? t.pris : null, antall = t.antall || 1;
      const m = pris == null && /^(\d+) for (\d+,\d\d)$/.exec(t.pristekst || "");
      if (m) { pris = Number(m[2].replace(",", ".")); antall = Number(m[1]); }
      liste.push({ kjede: t.kjede, id: t.id, navn: t.vare || t.tittel, pristekst: t.pristekst, pris, antall,
        stk: t.stk || null, enhet: t.enhet || "", tom: t.tom || null, start: t.start || null, n: 1, ferdig: false });
      nye++;
    }
    localStorage.setItem("tilbud-handleliste", JSON.stringify(liste));
    document.getElementById("modal-innhold").innerHTML = `
      <h2>📝 Lagt i handlelisten</h2>
      <p>${nye ? `${nye} ${nye === 1 ? "vare" : "varer"} fra ${esc(rute.kjeder.map(navnPa).join(" og "))} er lagt i handlelisten på Tilbud-siden.`
        : "Varene lå allerede i handlelisten på Tilbud-siden."}
        Der ser du butikk, pris og hvor mange, og kan krysse av mens du handler.</p>
      <div class="modal-knapper">
        <button onclick="lukkModal()">Lukk</button>
        <a class="knapplenke primar-lenke" href="../tilbud/?liste">Åpne handlelisten →</a>
      </div>`;
    document.getElementById("modal-overlay").hidden = false;
  }
  // Bare tilbud fra butikken(e) i ruten, og uken lages på nytt.
  function brukRute() {
    const rute = valgtRute();
    if (!rute) return;
    innst().tilbudKjeder = rute.kjeder.slice();
    ukeCache.nokkel = "";
    ruteValg = 0;
    lagre();
    bekreftGenererUke();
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
          ${sparTekst(sparRett(r)) ? `<span class="m-spar">💰 ${sparTekst(sparRett(r))}</span>` : ""}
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
    if (dag.fra) delete dag.fra.middag;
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
      <a class="liten" href="../tilbud/?sok=${sok}&amp;matvare=${encodeURIComponent(id)}">Se alle i Tilbud ↗</a>` : ""}
      ${kanMiddag ? `<p><button onclick="lukkMatvare(); TILBUD.visMiddager('${id}')">🍽️ Middager med ${esc(INGREDIENSER[id].navn.replace(/\s*\(.*?\)/, "").toLowerCase())}</button></p>` : ""}
    </div>`;
  }

  last();

  return {
    klar, paa, alle: () => aktive ? aktive.tilbud || [] : [], forUke, forVare, harUke, varerI, hovedvarer, middagsutvalg, erMiddag,
    linje, merke, ukeboks, innstillingsboks, visValg, velgKjede, slaPaa,
    sparRett, sparTekst, butikkboks, velgRute, tilHandlelisten, brukRute,
    visMiddager, velgVare, andreForslag, leggPaa, matvaredel
  };
})();
