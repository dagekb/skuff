/* ============================================================
   Storkok: to eller tre middager i én økt

   1. Velg middager fra ukeplanen, og eventuelt noen porsjoner ekstra til
      fryseren. Valget lagres på uken (uke.storkok), så handlelisten tar
      med de ekstra porsjonene.
   2. Siden slår sammen ingrediensene, samler alt som skal kuttes, og legger
      arbeidet i rekkefølge: mens én rett koker av seg selv, gjør du noe på
      den neste. Tidene er anslag fra KOKK.oppgaver().
   3. Når du er ferdig, trekkes ingrediensene fra lageret, og porsjonene
      legges i kjøleskap eller fryser og knyttes til dagene i planen.

   uke.storkok = { retter: [{ id, i, ekstra }] }   i = dag 0–6, eller null for en rett utenfor planen
   ============================================================ */
const STORKOK = (() => {
  const L = LAGER, LAGRET = "matplan_storkok", MAKS = 3;
  let side = "velg", mon = null, plan = null, gjort = [];

  /* ---------- Valget ---------- */

  function uken() { return state.weeks[ukeKey(mon)]; }
  // Rettene som fortsatt stemmer med planen.
  function valgte(uke) {
    const s = uke && uke.storkok;
    if (!s || !Array.isArray(s.retter)) return [];
    return s.retter.filter(x => x && oppskrift(x.id) && (x.i === null || uke.days[x.i] && uke.days[x.i].middag === x.id && !L.erLaget(uke.days[x.i], "middag") && !L.fraLager(uke.days[x.i], "middag")))
      .map(x => ({ id: x.id, i: x.i === null ? null : x.i, ekstra: Math.max(0, Math.min(20, Number(x.ekstra) || 0)) })).slice(0, MAKS);
  }
  // Det ekstra som skal lages, som [{ id, q }] per rett. Brukes av handlelisten og regnestykket i lager.js.
  function ekstra(uke) { return valgte(uke).filter(x => x.ekstra > 0).map(x => ({ rett: x.id, pers: x.ekstra })); }
  function porsjoner(x) { return (x.i === null ? 0 : PERS(x.i, mon)) + x.ekstra; }

  function middager() {
    const uke = uken(), ut = [];
    for (let i = 0; i < 7; i++) {
      const d = dagDato(mon, i), dag = uke.days[i], r = oppskrift(dag.middag);
      if (d < L.iDag() || !dagTellesMed(uke, i, mon) || !r || r.type !== "vanlig" || L.erLaget(dag, "middag") || L.fraLager(dag, "middag")) continue;
      ut.push({ i, d, r });
    }
    return ut;
  }

  // Hvor godt retten tåler kjøl og frys. Bygger på innholdet, og er et råd.
  function frysbar(r) {
    const t = (r.navn + " " + [].concat(r.steg).join(" ")).toLowerCase(), har = id => r.ing.some(x => x[0] === id);
    if (/salat\b|smørbrød|omelett|speilegg|posjert|eggerøre|carpaccio|sushi|poke/.test(r.navn.toLowerCase()) || har("avokado") || har("agurk") && !/saus|gryte|suppe/.test(t)) return { trinn: 0, tekst: "Best nylaget. Lag den heller samme dag." };
    if (/biff|entrec|indrefilet|ytrefilet|scampi|\breke/.test(r.navn.toLowerCase())) return { trinn: 1, tekst: "Kan lages på forhånd, men blir best nylaget." };
    if (/gryte|suppe|saus|chili|curry|karri|gulasj|lasagne|bolognese|lapskaus|stew|kjøttkake|kjøttboll|taco|stroganoff|tikka|masala/.test(r.navn.toLowerCase()))
      return { trinn: 3, tekst: har("potet") ? "Fryser godt, men potet kan bli litt grynete." : har("pasta") || har("fullkornspasta") || har("nudler") ? "Fryser godt. Frys sausen for seg, og kok pasta den dagen." : "Fryser godt." };
    if (har("pasta") || har("fullkornspasta") || har("nudler")) return { trinn: 2, tekst: "Tåler frysing. Pastaen blir litt mykere." };
    return { trinn: 2, tekst: "Tåler noen dager i kjøleskapet, og kan fryses." };
  }

  /* ---------- Planen for økten ---------- */

  const FORM = [[/finhakk|hakk/i, "hakkes"], [/terning/i, "i terninger"], [/strimle|strimler/i, "i strimler"], [/tynne skiver|skiver/i, "i skiver"], [/båter/i, "i båter"], [/staver/i, "i staver"], [/bukett/i, "i buketter"], [/\briv|revet/i, "rives"], [/skrell/i, "skrelles"], [/biter|\bdel\b/i, "i biter"]];

  function lagPlan() {
    const retter = valgte(uken()).map((x, n) => {
      const r = oppskrift(x.id), p = porsjoner(x);
      const o = KOKK.oppgaver(r, p).filter(y => y.passiv || y.type === "ovn" || !/^(server|anrett|topp|dryss|pynt|spis)\b/i.test(y.tekst));   // servering hører til den dagen maten spises
      const kutt = o.filter(y => y.type === "kutt" && !y.passiv), resten = o.filter(y => !(y.type === "kutt" && !y.passiv));
      return { n, x, r, p, kutt, oppg: resten, ovn: KOKK.ovnGrader(r) };
    });
    // Ingrediensene samlet
    const ing = {};
    retter.forEach(t => ingFor(t.r).forEach(([id, q]) => { if (INGREDIENSER[id]) (ing[id] = ing[id] || []).push({ n: t.n, q: q * t.p }); }));
    // Alt som skal kuttes, per vare: måten retten vil ha det på, leses fra setningen som nevner varen
    const kutt = [];
    for (const id in ing) {
      const k = INGREDIENSER[id].kat;
      const bruk = ing[id].map(b => {
        // Ordet som står nærmest varen i setningen («brokkolibuketter», «hakket løk»)
        let form = "", best = 26;
        KOKK.setninger([].concat(retter[b.n].r.steg).join(" ")).forEach(y => {
          const p = KOKK.hvor(id, y);
          if (p >= 0) FORM.forEach(z => { const m = z[0].exec(y); if (m && Math.abs(m.index - p) < best) { best = Math.abs(m.index - p); form = z[1]; } });
        });
        return { n: b.n, q: b.q, form };
      });
      if (k === "Frukt & grønt" && !["erter", "mais", "oliven", "blabaer", "jordbaer", "bringebaer", "ananas"].includes(id) || k === "Kjøtt & fisk" && bruk.some(b => /strimler|biter|terninger|skiver/.test(b.form))) kutt.push({ id, kjott: k === "Kjøtt & fisk", bruk });
    }
    // Grønt før kjøtt, så samme fjøl kan brukes. Det som brukes i flere retter, først.
    kutt.sort((a, b) => a.kjott - b.kjott || b.bruk.length - a.bruk.length || INGREDIENSER[a.id].navn.localeCompare(INGREDIENSER[b.id].navn, "nb"));
    const kuttMin = Math.max(5, Math.round(kutt.reduce((s, k) => s + 0.7 + k.bruk.length * 0.6 + k.bruk.reduce((a, b) => a + (INGREDIENSER[k.id].enhet === "g" ? b.q / 250 : INGREDIENSER[k.id].enhet === "stk" ? b.q * 0.35 : 0.3), 0), 0)));

    const oppg = [];
    let t = 0;
    const legg = o => { o.nr = oppg.length; oppg.push(o); return o; };
    legg({ n: -1, start: 0, aktiv: 5, passiv: 0, tekst: "Finn fram alt på listen, og sett fram bokser til maten." }); t = 5;
    legg({ n: -1, start: t, aktiv: kuttMin, passiv: 0, tekst: "Skyll og kutt alt med en gang, grønnsakene først og kjøttet sist.", kutt: true }); t += kuttMin;

    /* Én kokk, flere plater, én ovn. Velger hele tiden den oppgaven som kan starte først.
       Er flere klare samtidig, går den retten som har mest tid igjen, foran. */
    const ko = retter.map(r => ({ r, i: 0, klar: t }));
    let ledig = t, ovnFra = 0, ovnGrader = 0;
    const igjen = x => x.r.oppg.slice(x.i).reduce((s, o) => s + o.aktiv + o.passiv, 0);
    while (ko.some(x => x.i < x.r.oppg.length)) {
      const kand = ko.filter(x => x.i < x.r.oppg.length).map(x => {
        const o = x.r.oppg[x.i];
        let s = Math.max(ledig, x.klar);
        // Ovnen kan deles når temperaturen er omtrent den samme.
        if (o.ovn && ovnGrader && Math.abs(ovnGrader - (x.r.ovn || 200)) > 15) s = Math.max(s, ovnFra - o.aktiv);
        return { x, o, s };
      }).sort((a, b) => a.s - b.s || igjen(b.x) - igjen(a.x));
      const { x, o, s } = kand[0];
      legg({ n: x.r.n, start: s, aktiv: o.aktiv, passiv: o.passiv, tekst: o.tekst, ovn: o.ovn, navn: x.r.r.navn });
      ledig = s + o.aktiv;
      x.klar = s + o.aktiv + o.passiv;
      if (o.ovn) { ovnFra = Math.max(ovnFra, x.klar); ovnGrader = x.r.ovn || 200; }
      x.i++;
    }
    // Pakking når hver rett er ferdig
    ko.sort((a, b) => a.klar - b.klar).forEach(x => {
      const s = Math.max(ledig, x.klar);
      legg({ n: x.r.n, start: s, aktiv: 4, passiv: 0, tekst: `Fordel ${x.r.r.navn.toLowerCase().length > 34 ? "retten" : "«" + x.r.r.navn + "»"} i grunne bokser, og merk dem med navn og dato.` });
      ledig = s + 4;
    });
    oppg.sort((a, b) => a.start - b.start || a.nr - b.nr);
    const slutt = Math.max(...oppg.map(o => o.start + o.aktiv + o.passiv));
    const hver = retter.reduce((s, r) => s + 8 + r.kutt.concat(r.oppg).reduce((a, o) => a + o.aktiv + o.passiv, 0), 0);
    return { retter, ing, kutt, kuttMin, oppg, slutt, hver, grader: retter.filter(r => r.ovn) };
  }

  /* ---------- Skjermen ---------- */

  function start(m) {
    mon = m || visMandag;
    if (!uken()) return;
    side = "velg";
    try {
      const g = JSON.parse(localStorage.getItem(LAGRET));
      if (g && g.uke === ukeKey(mon) && Date.now() - g.tid < 864e5 / 2 && valgte(uken()).length > 1) { side = "lag"; gjort = g.gjort || []; plan = lagPlan(); }
    } catch (e) {}
    let b = document.getElementById("storkok");
    if (!b) {
      b = document.createElement("div");
      b.id = "storkok"; b.className = "fullskjerm storkok"; b.tabIndex = -1;
      b.setAttribute("role", "dialog"); b.setAttribute("aria-modal", "true"); b.setAttribute("aria-label", "Storkok");
      b.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); lukk(); } });
      document.body.appendChild(b);
    }
    KOKK.sperr(true);
    tegn();
    b.focus({ preventScroll: true });
  }
  function lukk() { const b = document.getElementById("storkok"); if (b) b.remove(); KOKK.sperr(false); render(); }
  function husk() { try { localStorage.setItem(LAGRET, JSON.stringify({ uke: ukeKey(mon), gjort, tid: Date.now() })); } catch (e) {} }
  function gaa(s) {
    side = s;
    if (s !== "velg") plan = lagPlan();
    if (s === "lag") husk();
    tegn();
    document.querySelector("#storkok .kk-scene").scrollTop = 0;
  }

  function tegn() {
    const b = document.getElementById("storkok");
    if (!b) return;
    const v = valgte(uken()), sider = ["velg", "plan", "lag", "ferdig"], nr = sider.indexOf(side);
    const topp = b.querySelector(".kk-scene"), rull = topp ? topp.scrollTop : 0;
    b.innerHTML = `
      <header class="kk-topp"><button class="kk-ikon" onclick="STORKOK.lukk()" aria-label="Lukk storkok">✕</button>
        <div class="kk-tittel"><strong>🍲 Storkok</strong><span>${["Velg middager", "Planen", "Lag maten", "Pakk og lagre"][nr]}</span></div></header>
      <div class="kk-frem" aria-hidden="true">${sider.map((_, i) => `<i class="${i < nr ? "gjort" : i === nr ? "naa" : ""}"></i>`).join("")}</div>
      <div class="kk-scene"><div class="kk-kort bred">${side === "velg" ? velgSide(v) : side === "plan" ? planSide() : side === "lag" ? lagSide() : ferdigSide()}</div></div>
      <div class="kk-tider"></div>
      <footer class="kk-bunn">${nr ? `<button onclick="STORKOK.gaa('${sider[nr - 1]}')">← Tilbake</button>` : `<button onclick="STORKOK.lukk()">Avbryt</button>`}
        ${side === "velg" ? `<button class="kk-neste" onclick="STORKOK.gaa('plan')" ${v.length < 2 ? "disabled" : ""}>${v.length < 2 ? "Velg minst to" : "Se planen →"}</button>`
        : side === "plan" ? `<button class="kk-neste" onclick="STORKOK.gaa('lag')">Start →</button>`
        : side === "lag" ? `<button class="kk-neste" onclick="STORKOK.gaa('ferdig')">Pakk maten →</button>` : `<button class="kk-neste" onclick="STORKOK.fullfor()">✓ Legg i lageret</button>`}</footer>`;
    b.querySelector(".kk-scene").scrollTop = rull;
    const t = b.querySelector(".kk-tider");
    t.id = document.getElementById("kk-tider") ? "" : "kk-tider";
    KOKK.visTider();
  }

  function velgSide(v) {
    const m = middager(), ute = v.filter(x => x.i === null);
    const kort = (r, i, under, x) => {
      const f = frysbar(r), p = x ? porsjoner(x) : 0;
      return `<li class="sk-rett ${x ? "valgt" : ""}"><button class="sk-velg" aria-pressed="${!!x}" onclick="STORKOK.velg('${r.id}', ${i})"><span class="sk-boks" aria-hidden="true">${x ? "✓" : ""}</span><span><strong>${esc(r.navn)}</strong><small>${under}</small><small class="frys${f.trinn}">${f.trinn >= 2 ? "❄️" : f.trinn ? "🧊" : "⚠️"} ${f.tekst}</small></span></button>
        ${x ? `<div class="sk-ekstra"><span>Ekstra til fryseren</span><div class="teller"><button onclick="STORKOK.settEkstra('${r.id}', ${i}, ${x.ekstra - 1})" aria-label="Færre" ${x.ekstra <= (i === null ? 1 : 0) ? "disabled" : ""}>−</button><output>${VARER.tall(x.ekstra)}</output><button onclick="STORKOK.settEkstra('${r.id}', ${i}, ${x.ekstra + 1})" aria-label="Flere">+</button></div><small>${VARER.mengde(p, "porsjon")} i alt</small></div>` : ""}</li>`;
    };
    const forslag = v.length < MAKS ? frysforslag(v) : [];
    return `<h2>Hvilke middager vil du lage samtidig?</h2>
      <p>Velg to eller tre. Da kutter du bare én gang og vasker opp én gang, og de andre dagene varmer du bare maten.</p>
      ${m.length ? `<ul class="sk-liste">${m.map(({ i, d, r }) => kort(r, i, `${DAGNAVN[i]} ${d.getDate()}., ${VARER.mengde(PERS(i, mon), "porsjon")}`, v.find(x => x.i === i))).join("")}</ul>` : `<p>Det er ingen middager igjen å lage i denne uken.</p>`}
      ${ute.length || forslag.length ? `<h3>Bare til fryseren</h3><p class="kk-liten">Retter som ikke står i planen, men som er gode å ha en travel dag.</p>
      <ul class="sk-liste">${ute.map(x => kort(oppskrift(x.id), null, "til fryseren", x)).join("")}${forslag.map(r => kort(r, null, "til fryseren", null)).join("")}</ul>` : ""}
      ${v.length && Math.max(...v.map(x => x.ekstra)) > 0 ? `<p class="kk-liten">De ekstra porsjonene er lagt til på handlelisten for uken.</p>` : ""}`;
  }
  // Favoritter som fryser godt, så retter som bruker det som er i lageret.
  function frysforslag(v) {
    const uke = uken(), iUken = new Set(uke.days.map(d => d.middag).concat(v.map(x => x.id)));
    const ok = r => r && r.type === "vanlig" && r.slots.includes("middag") && !iUken.has(r.id) && L.lovlig(r) && frysbar(r).trinn === 3;
    const fav = (state.favorites || []).map(oppskrift).filter(ok), lager = L.ranger("middag", 40).map(x => x.r).filter(ok);
    const rest = OPPSKRIFTER.filter(ok);
    const uk = parseInt(ukeKey(mon).slice(-2), 10) || 1;
    return [...new Set(fav.concat(lager, [0, 1, 2].map(n => rest[(uk * 17 + n * 41) % rest.length])))].filter(Boolean).slice(0, 3);
  }
  function velg(id, i) {
    const uke = uken(), l = valgte(uke), n = l.findIndex(x => x.id === id && x.i === i);
    if (n >= 0) l.splice(n, 1);
    else if (l.length >= MAKS) { visToast("Tre retter er nok i én økt. Ta bort én først."); return; }
    else l.push({ id, i, ekstra: i === null ? 2 : 0 });
    lagreValg(l);
  }
  function settEkstra(id, i, q) { const l = valgte(uken()), x = l.find(y => y.id === id && y.i === i); if (x) x.ekstra = Math.max(i === null ? 1 : 0, Math.min(20, q)); lagreValg(l); }
  function lagreValg(l) {
    const uke = uken();
    if (l.length) uke.storkok = { retter: l }; else delete uke.storkok;
    gjort = []; try { localStorage.removeItem(LAGRET); } catch (e) {}
    lagre(); tegn();
  }

  function merke(n) { return n < 0 ? "" : `<i class="sk-farge f${n}" aria-hidden="true"></i>`; }
  function klokke(min) { return `${Math.floor(min / 60)}:${String(Math.round(min) % 60).padStart(2, "0")}`; }

  function planSide() {
    const p = plan, spart = Math.round((p.hver - p.slutt) / 5) * 5;
    const ids = Object.keys(p.ing).sort((a, b) => INGREDIENSER[a].kat.localeCompare(INGREDIENSER[b].kat, "nb") || INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb"));
    const har = id => state.lager.filter(v => v.ing === id && v.slag === "vare").reduce((s, v) => s + v.mengde, 0);
    const mangler = L.iBruk() ? ids.filter(id => !L.erKrydder(id) && !L.null0(p.ing[id].reduce((s, b) => s + b.q, 0) - har(id), INGREDIENSER[id].enhet)) : [];
    return `<h2>Omtrent ${KOKK.rundTid(p.slutt)}</h2>
      <p>${VARER.mengde(p.retter.reduce((s, r) => s + r.p, 0), "porsjon")} av ${p.retter.length} retter.${spart >= 10 ? ` Hver for seg ville de tatt rundt ${KOKK.rundTid(p.hver)}.` : ""} Alle tidene er anslag, regnet ut fra oppskriftene.</p>
      ${tidslinje(p)}
      ${p.grader.length > 1 && Math.max(...p.grader.map(r => r.ovn)) - Math.min(...p.grader.map(r => r.ovn)) > 15 ? `<p class="kk-ovn">🔥 Rettene trenger ulik varme i ovnen (${p.grader.map(r => r.ovn).join(" og ")} grader), så de stekes etter hverandre.</p>` : p.grader.length ? `<p class="kk-ovn">🔥 Sett ovnen på <strong>${p.grader[0].ovn} grader</strong> når du begynner å kutte.</p>` : ""}
      <h3>🔪 Kutt alt samtidig <span class="kk-liten">(omtrent ${KOKK.rundTid(p.kuttMin)})</span></h3>
      <ul class="sk-kutt">${p.kutt.map(k => `<li><strong>${esc(VARER.rent(k.id))}</strong> <span>${VARER.mengde(k.bruk.reduce((s, b) => s + b.q, 0), INGREDIENSER[k.id].enhet)}</span>
        <ul>${k.bruk.map(b => `<li>${merke(b.n)}${VARER.mengde(b.q, INGREDIENSER[k.id].enhet)} ${b.form}${k.bruk.length > 1 || p.retter.length > 1 ? ` til ${esc(kort(p.retter[b.n].r.navn))}` : ""}</li>`).join("")}</ul></li>`).join("")}</ul>
      <h3>🧺 Alt du trenger</h3>
      ${mangler.length ? `<p class="kk-ovn">🛒 Mangler i lageret: ${esc(LAGER_UI.navneliste(mangler, 8))}.</p>` : ""}
      <ul class="kk-ing">${ids.map(id => { const q = p.ing[id].reduce((s, b) => s + b.q, 0); return `<li><label><span>${p.ing[id].map(b => merke(b.n)).join("")}${esc(VARER.rent(id))}</span>${LAGER_UI.ingMerke(id, q)}<strong>${VARER.mengde(q, INGREDIENSER[id].enhet)}</strong></label></li>`; }).join("")}</ul>`;
  }
  function kort(navn) { return navn.length > 30 ? navn.slice(0, 28).replace(/\s+\S*$/, "") + " …" : navn; }

  // Én rad per rett. Fylt: du må gjøre noe. Skravert: retten passer seg selv.
  function tidslinje(p) {
    const maks = Math.max(30, p.slutt), steg = maks <= 60 ? 15 : maks <= 150 ? 30 : 60, pst = m => (m / maks * 100).toFixed(2) + "%";
    const merker = [];
    for (let m = 0; m <= maks; m += steg) merker.push(m);
    const rader = [{ n: -1, navn: "Finne fram og kutte" }].concat(p.retter.map(r => ({ n: r.n, navn: r.r.navn })));
    return `<figure class="sk-tid" aria-label="Tidslinje for økten">
      <figcaption><span><i class="sk-prove"></i>Du gjør noe</span><span><i class="sk-prove selv"></i>Koker, steker eller hviler selv</span></figcaption>
      ${rader.map(r => `<div class="sk-rad"><span class="sk-navn">${merke(r.n)}${esc(r.navn)}</span><div class="sk-spor">${merker.map(m => `<b style="left:${pst(m)}"></b>`).join("")}${p.oppg.filter(o => o.n === r.n).map(o => `
        <button class="sk-bit f${r.n < 0 ? "g" : r.n}" style="left:${pst(o.start)};width:${pst(o.aktiv + o.passiv)}" onclick="STORKOK.visBit(${o.nr})" title="${esc(klokke(o.start) + " " + o.tekst)}" aria-label="${esc(klokke(o.start) + ". " + o.tekst)}"><i style="width:${(o.aktiv / (o.aktiv + o.passiv) * 100).toFixed(1)}%"></i>${o.passiv ? `<i class="selv"></i>` : ""}</button>`).join("")}</div></div>`).join("")}
      <div class="sk-akse">${merker.map(m => `<span style="left:${pst(m)}">${klokke(m)}</span>`).join("")}</div>
      <p id="sk-bit" class="kk-liten" role="status">Trykk på en del av tidslinjen for å se hva den er. Klokken viser timer og minutter fra du starter.</p></figure>`;
  }
  function visBit(nr) {
    const o = plan.oppg.find(x => x.nr === nr), e = document.getElementById("sk-bit");
    if (o && e) e.innerHTML = `${merke(o.n)}<strong>${klokke(o.start)}</strong> ${esc(o.tekst)} <span>(${o.aktiv} min${o.passiv ? `, og ${o.passiv} min av seg selv` : ""})</span>`;
  }

  function lagSide() {
    const p = plan, igjen = p.oppg.filter(o => !gjort.includes(o.nr)), neste = igjen[0];
    return `<h2>${igjen.length ? "Gjør dette i rekkefølge" : "Alt er gjort!"}</h2>
      <p class="kk-liten">Klokken til venstre er når det passer, regnet fra du startet (anslag). Det viktige er rekkefølgen.</p>
      <ol class="sk-steg">${p.oppg.map(o => {
        const t = KOKK.tiderI(o.tekst), r = o.n >= 0 ? p.retter[o.n].r : null, ferdig = gjort.includes(o.nr);
        return `<li class="${ferdig ? "gjort" : o === neste ? "naa" : ""}"><label><input type="checkbox" ${ferdig ? "checked" : ""} onchange="STORKOK.kryss(${o.nr}, this.checked)"><span class="sk-kl">${klokke(o.start)}</span><span>${r ? `<small>${merke(o.n)}${esc(r.navn)}</small>` : ""}${esc(o.tekst)}</span></label>
          ${t.length && !ferdig && r ? `<button onclick="STORKOK.tid(${o.nr})">⏱️ ${KOKK.tid(t[0].fra)}</button>` : ""}</li>`;
      }).join("")}</ol>
      <p class="kk-ovn">🧼 Bytt fjøl og vask hendene mellom rått kjøtt og grønnsaker. Er dere to, kan den ene ta oppvasken mens grytene koker.</p>`;
  }
  function kryss(nr, paa) { gjort = paa ? gjort.concat(nr) : gjort.filter(x => x !== nr); husk(); tegn(); }
  function tid(nr) {
    const o = plan.oppg.find(x => x.nr === nr), t = o && KOKK.tiderI(o.tekst)[0];
    if (t) KOKK.startTid(KOKK.tidNavn(o.tekst, t, plan.retter[o.n].r, true), t.fra, t.til, t.snu);
  }

  // Hvor porsjonene skal: inntil tre dager i kjøleskapet, ellers i fryseren.
  function fordel() {
    const ut = [];
    valgte(uken()).forEach((x, n) => {
      const r = oppskrift(x.id);
      if (x.i !== null) { const d = dagDato(mon, x.i), om = L.dagerTil(L.iso(d)); ut.push({ n, r, i: x.i, q: PERS(x.i, mon), sted: om <= L.REST_DAGER ? "kjol" : "frys", tekst: om === 0 ? "til i dag" : `til ${DAGNAVN[x.i].toLowerCase()}` }); }
      if (x.ekstra > 0) ut.push({ n, r, i: null, q: x.ekstra, sted: "frys", tekst: "ekstra" });
    });
    return ut;
  }
  function ferdigSide() {
    const f = fordel(), del = (sted, tittel, tekst) => { const l = f.filter(x => x.sted === sted); return l.length ? `<h3>${tittel}</h3><p class="kk-liten">${tekst}</p><ul class="enkel-liste">${l.map(x => `<li><span>${merke(x.n)}${esc(x.r.navn)}</span><span>${VARER.mengde(x.q, "porsjon")}, ${x.tekst}</span></li>`).join("")}</ul>` : ""; };
    return `<h2>Pakk maten</h2>
      ${del("kjol", "🧊 I kjøleskapet", `Holder seg i ${L.REST_DAGER} dager.`)}
      ${del("frys", "❄️ I fryseren", "Skriv navn og dato på boksene. Best innen tre måneder.")}
      <div class="kk-barn sammen"><strong>Slik holder maten seg trygg</strong><ul><li>Bruk grunne bokser, så blir maten fortere kald.</li><li>Sett dem i kaldt vann, og inn i kjøleskapet innen to timer.</li><li>Tin i kjøleskapet over natten, og varm til det damper av hele retten.</li></ul></div>
      <p>«Legg i lageret» trekker ingrediensene fra lageret, legger porsjonene inn med dato og setter dem på riktig dag i ukeplanen.</p>`;
  }
  function fullfor() {
    const uke = uken(), f = fordel(), v = valgte(uke), key = ukeKey(mon);
    if (!f.length) { lukk(); return; }
    L.ta();
    v.forEach(x => ingFor(oppskrift(x.id)).forEach(([id, q]) => L.trekk(id, q * porsjoner(x), key)));
    f.forEach(x => {
      const ny = L.leggInn({ navn: x.r.navn, mengde: x.q, enhet: "porsjon", slag: "porsjon", rett: x.r.id, sted: x.sted, dato: L.forslagDato(null, x.sted, "porsjon") }, { sammen: false });
      if (ny && x.i !== null) L.settFra(mon, x.i, "middag", ny);
    });
    delete uke.storkok;
    gjort = []; try { localStorage.removeItem(LAGRET); } catch (e) {}
    lukk();
    const frys = f.filter(x => x.sted === "frys").reduce((s, x) => s + x.q, 0);
    L.ferdig(`Bra jobbet! ${frys ? VARER.mengde(frys, "porsjon") + " ligger i fryseren." : "Maten ligger i kjøleskapet."}`);
  }

  // Linje i ukeplanen når en økt er valgt.
  function kortlinje() {
    const uke = state.weeks[ukeKey(visMandag)], v = L.erForbi(visMandag) ? [] : (mon = visMandag, valgte(uke));
    if (v.length < 2) return "";
    return `<div class="sk-linje"><span>🍲 <strong>Storkok:</strong> ${esc(v.map(x => oppskrift(x.id).navn).join(", "))}</span><button onclick="STORKOK.start()">Åpne</button></div>`;
  }

  return { start, lukk, gaa, velg, settEkstra, visBit, kryss, tid, fullfor, ekstra, valgte, kortlinje, frysbar, lagPlan: m => { mon = m; return lagPlan(); } };
})();
