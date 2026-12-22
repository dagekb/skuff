// Skriveboka: boka med kapitler, øktene, klistremerker, diplom og siden for voksne.
const app = $("app");
let _rydd = []; // det som må stoppes når skjermen byttes
function rydd() { _rydd.splice(0).forEach(f => { try { f(); } catch (e) {} }); TALE.stopp(); }
function skjerm(klasse, html) { rydd(); document.querySelectorAll("dialog[open]").forEach(lukk); app.className = klasse; app.innerHTML = html; document.body.classList.toggle("i-okt", klasse.includes("okt")); scrollTo(0, 0); }

// Hver side har sin egen adresse, så tilbakeknappen virker.
let _side = "", _voksen = false;
function gaa(h) { if (location.hash !== "#" + h) history.pushState(null, "", "#" + h); rute(); }
function rute() {
  let h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  const k = KAPITLER.find(k => "kap-" + k.id === h), v = h.startsWith("verk-") && VERK.find(v => "verk-" + v.id === h); _side = h;
  if (k && kapAapent(k)) visKap(k); else if (v) visVerk(v); else if (h === "tavle") visTavle(); else if (h === "skriv") visSkriv(); else if (h === "merker") visMerker();
  else if (h === "voksne" && _voksen) visVoksne(); else if (h.startsWith("diplom-") && S.diplom[h.slice(7)]) visDiplom(h.slice(7));
  else { if (h && h !== "hjem") history.replaceState(null, "", "#hjem"); _side = "hjem"; visHjem(); if (h === "voksne") voksenport(); }
  if (_side !== "voksne") _voksen = false;
}

// ---------- Hva er åpent? ----------
const ferdigeI = k => k.leksjoner.filter(l => S.okter[l.id]).length;
const startNr = () => Math.max(0, KAPITLER.findIndex(k => k.id === S.innst.start));
const kapAapent = k => S.innst.alt || k.nr <= startNr() || k.id === "tall" || ferdigeI(k) > 0 || ferdigeI(KAPITLER[k.nr - 1]) >= 3;
const lekAapen = l => S.innst.alt || S.okter[l.id] || (kapAapent(l.kap) && (l.kap.type === "bokstav" || l.nr <= ferdigeI(l.kap) + 1));
function nesteLeksjon() {
  const ks = KAPITLER.slice(startNr()).concat(KAPITLER.slice(0, startNr()));
  for (const k of ks) { if (!kapAapent(k)) continue; const l = k.leksjoner.find(l => !S.okter[l.id]); if (l) return l; }
  return null;
}
const merkeBrikke = (id, liten) => `<span class="mb${liten ? " liten" : ""}${S.merker[id] ? "" : " skjult"}">${KLISTRE.svg(id)}</span>`;
const stj = (n, av = 3) => `<span class="stj" role="img" aria-label="${n} av ${av} stjerner">${"★".repeat(n)}<i>${"★".repeat(av - n)}</i></span>`;

// ---------- Forsiden: kartet ----------
function visHjem() {
  const n = nesteLeksjon(), v = vanskelige(), ant = stjerner();
  skjerm("hjem", `
    <section class="hero">
      <div class="heroart">${FIGUR.svg("glad")}</div>
      <div>
        <h1>Skriveboka</h1>
        <p class="lead">${S.navn ? `Hei, ${esc(S.navn)}! ` : "Hei! "}Jeg heter Krusedull, og jeg har mange blyanter. Skal vi skrive?</p>
        <div class="tall"><span>★ ${ant}</span><span>✏️ ${S.riktige} ord</span></div>
        ${n ? `<button class="big" data-lek="${n.id}">${ant ? "Fortsett" : "Start"}: ${esc(n.tittel)}</button>` : `<button class="big" data-ov>Øv på alt</button>`}
      </div>
    </section>
    <nav class="snarvei" aria-label="Mer">
      <button data-ga="skriv" style="--c:#ff8fc3"><span>✉️</span><b>Skriv selv</b><small>brev, lister og historier</small></button>
      <button data-ga="tavle" style="--c:#3b9b6a"><span>🖍️</span><b>Tavla</b><small>jeg leser det du skriver</small></button>
      <button data-ga="merker" style="--c:#ffd23f"><span class="ms">${KLISTRE.svg("sjostjerne")}</span><b>Klistremerker</b><small>${Object.keys(S.merker).length} av ${KLISTRE.alle.length}</small></button>
      <button data-ga="voksne" style="--c:#c9c2e0"><span>🔑</span><b>For voksne</b><small>egne ord og valg</small></button>
    </nav>
    ${v.length > 2 ? `<button class="ekstra" data-ov><span class="fig">${FIGUR.svg("tenk", false)}</span><span><b>Krusedull husker</b><br>${v.slice(0, 5).map(esc).join(", ")} vil øves en gang til.</span><span class="pil">▶</span></button>` : ""}
    ${egne().length ? `<button class="ekstra egne" data-egne><span class="fig stor">⭐</span><span><b>Mine ord</b><br>${egne().slice(0, 6).map(esc).join(", ")}</span><span class="pil">▶</span></button>` : ""}
    <h2 class="kartt">Kartet</h2>
    <div class="kart">${KAPITLER.map(k => { const a = kapAapent(k), f = ferdigeI(k), s = k.leksjoner.reduce((x, l) => x + ((S.okter[l.id] || {}).stj || 0), 0), m = k.leksjoner.length * 3;
      return `<button class="oy${a ? "" : " laast"}${n && n.kap === k ? " her" : ""}" data-kap="${k.id}" style="--c:${k.farge}"><span class="nr">${k.ikon}</span><span class="ot"><b>${k.nr + 1}. ${k.navn}</b><small>${a ? k.om : `Gjør tre ark i «${KAPITLER[k.nr - 1].navn}» først.`}</small><span class="maaler"><i style="width:${s / m * 100}%"></i></span><small>${f} av ${k.leksjoner.length} ark · ★ ${s}</small></span>${merkeBrikke(k.merke, true)}</button>`; }).join("")}</div>`);
}

// ---------- Et kapittel ----------
function visKap(k) {
  const n = k.leksjoner.find(l => !S.okter[l.id] && lekAapen(l));
  skjerm("kap", `
    <div class="linjetopp"><button class="pill" data-ga="hjem">← Kartet</button><button class="pill" data-forklar="${k.forklar || (k.type === "bokstav" ? "huset" : k.type === "lyd" ? "lyder" : "skrive")}">💡 Forklaring</button></div>
    <section class="kh" style="--c:${k.farge}"><span class="nr">${k.ikon}</span><div><h1>${k.navn}</h1><p>${k.om}</p></div>${merkeBrikke(k.merke)}</section>
    <div class="ark">${k.leksjoner.map(l => { const o = S.okter[l.id], a = lekAapen(l);
      const smak = l.ord ? l.ord.slice(0, 3).map(x => bildeHtml(x.bilde)).join("") : l.tegn ? `<span class="hs">${skrift(l.tegn.slice(0, 3).join(""), .9)}</span>` : `<span class="hs">${ARKIKON[l.type] || ""}</span>`;
      return `<button class="arkk${a ? "" : " laast"}${l === n ? " neste" : ""}" data-lek="${l.id}" style="--c:${k.farge}" ${a ? "" : 'aria-disabled="true"'}><span class="smak">${a ? smak : "🔒"}</span><b>${esc(l.tittel)}</b>${stj(o ? o.stj : 0)}</button>`; }).join("")}</div>
    ${k.type === "bokstav" ? `<h2>Øv på én bokstav</h2><p class="lead">Trykk på en bokstav for å se, spore og skrive den.</p><div class="abc">${"aAbBcCdDeEfFgGhHiIjJkKlLmMnNoOpPqQrRsStTuUvVwWxXyYzZæÆøØåÅ".match(/../g).map(p => `<span class="par">${[...p].map(c => `<button data-bokstav="${c}" aria-label="${c === c.toLowerCase() ? "liten" : "stor"} ${c}">${skrift(c, .95)}</button>`).join("")}</span>`).join("")}</div>` : ""}
    ${k.type === "tall" ? `<h2>Øv på ett tall</h2><div class="abc">${[..."0123456789"].map(c => `<span class="par"><button data-bokstav="${c}">${skrift(c, .95)}</button></span>`).join("")}</div>` : ""}`);
}
const ARKIKON = { storbokstav: skrift("Aa", .9), mellomrom: "↔️", skriv: "📝", stokk: "🔀", fyll: "❓", sporsmal: skrift("?", 1), utrop: skrift("!", 1), diktat: "👂", blandet: "🧹", siffer: skrift("12", .9), tell: "🐟", tallord: "🔤", talldiktat: "👂", klokke: "🕒" };

// ---------- Bygge en økt ----------
// Nivået (0–3) følger barnet: tre rette på rad gir litt vanskeligere øvelser, feil gir mer vink.
const LYDER = {
  y1: { m: /kj/, v: ["skj", "sj", "kj"] }, y2: { m: /skj/, v: ["kj", "sj", "skj"] }, y3: { m: /stj|sj/, v: ["skj", "kj", "sj"] }, y4: { m: /ng/, v: ["n", "nk", "ng"] }, y5: { m: /ng/, v: ["n", "nk", "ng"] },
  y6: { m: /ai|ei/, v: ["ai", "ei", "æi"] }, y7: { m: /au/, v: ["æu", "ov", "au"] }, y8: { m: /øy/, v: ["oi", "øi", "øy"] }, y9: { m: /^(sk|k)(?=[iy])/, v: ["kj", "skj", "sj"] }, y10: { m: /^(hj|hv|gj)/, v: ["j", "v", "sj"] }
};
function byggOrd(ordene, lek) {
  const ut = [], n = S.niva, V = bland(["velg", "stokk", "mangler", "rett", "diktat"]), lang = ordene.reduce((a, o) => a + o.ord.length, 0) / ordene.length > 6.5;
  const lyd = lek && LYDER[lek.id];
  if (lyd) bland(ordene).slice(0, 3).forEach(o => ut.push({ type: "lydvalg", ord: o.ord, bilde: o.bilde, lyd }));
  ordene.forEach((o, i) => {
    const m = mestring(o.ord), b = { ord: o.ord, bilde: o.bilde }; let t;
    if (m === 0) t = n < 0.6 ? "vink" : n < 1.6 ? (i < 2 ? "vink" : "bilde") : trekk(["bilde", "bilde", "diktat", "stokk"]);
    else t = m < 2 ? "bilde" : trekk(["bilde", "diktat", "stokk"]);
    if (m === 0 && (n < 0.6 ? i < 3 : n < 1.6 && i === 0)) ut.push({ type: "spor", ...b });
    ut.push({ type: t, svak: n < 0.6, ...b });
  });
  bland(ordene).slice(0, lang ? 2 : lyd ? 2 : 4).forEach((o, i) => ut.push({ type: V[i % V.length], ord: o.ord, bilde: o.bilde }));
  // Ord som var vanskelige før, og som skal øves igjen nå.
  const naa = new Set(ordene.map(o => o.ord)); vanskelige().filter(w => !naa.has(w) && S.ord[w].n <= S.ant && ordInfo(w)).slice(0, 2).forEach((w, i) => ut.splice(4 + i * 3, 0, { type: "bilde", repetisjon: true, ...ordInfo(w) }));
  return ut.filter((x, i) => !i || !(ut[i - 1].ord === x.ord && ut[i - 1].type === x.type));
}
// Egne ord har ikke bilde. Da må ordet høres eller ses.
const ordInfo = w => ORDBOK[w] ? { ord: w, bilde: ORDBOK[w].bilde } : egne().includes(w) ? { ord: w, bilde: "" } : null;
function byggEgne(ord) {
  const ut = [], liste = bland(ord).slice(0, 8); liste.forEach((w, i) => { ut.push({ type: "vink", ord: w, bilde: "" }); });
  liste.forEach(w => ut.push({ type: TALE.kan() ? "diktat" : "stokk", ord: w, bilde: "" })); return ut;
}
function byggSetning(l) {
  const n = +l.arg, ok = s => S.innst.penn ? s.t.length < 60 : true, pr = nn => bland(SETNINGER.filter(s => s.n === nn && s.s === "." && ok(s))), av = (s, type) => ({ type, s });
  const a = pr(n || 1);
  switch (l.type) {
    case "storbokstav": return bland(a.slice(0, 4).concat(bland(SETNINGER.filter(s => s.s !== ".")).slice(0, 2))).map(s => av(s, "storbokstav"));
    case "mellomrom": return a.slice(0, 3).concat(pr(2).slice(0, 2)).map(s => av(s, "mellomrom"));
    case "skriv": return n === 1 ? a.slice(0, 4).map(s => av(s, "skrivsetning")) : n === 2 ? a.slice(0, 3).map(s => av(s, "skrivsetning")) : [av(a[0], "stokksetning"), av(a[0], "skrivsetning"), av(a[1], "mellomrom"), av(a[1], "skrivsetning")];
    case "stokk": return a.slice(0, 3).concat(pr(2).slice(0, 3)).map(s => av(s, "stokksetning"));
    case "fyll": return a.slice(0, 5).map(s => av(s, "fyll"));
    case "sporsmal": case "utrop": { const q = bland(SETNINGER.filter(s => s.s === (l.type === "utrop" ? "!" : "?"))); return [av(q[0], "storbokstav"), av(q[1], "stokksetning"), av(q[2], "skrivsetning"), av(q[3], "stokksetning"), av(q[4].t.length < 20 ? q[4] : q[2], "skrivsetning")].filter((x, i, A) => !i || A[i - 1].s !== x.s || A[i - 1].type !== x.type); }
    case "diktat": return a.slice(0, n === 1 ? 4 : 3).map(s => av(s, "diktatsetning"));
    default: return [av(a[0], "storbokstav"), av(a[1], "mellomrom"), av(a[2], "stokksetning"), av(a[3], "fyll"), av(a[4], "skrivsetning")];
  }
}
function byggTall(l) {
  const [fra, til] = l.arg.split("-").map(Number), flere = () => { const u = []; for (let i = fra; i <= til; i++) u.push(i); return bland(u); };
  switch (l.type) {
    case "siffer": return [...l.arg].map(c => ({ type: "siffer", ord: c })).concat(bland([...l.arg].filter(c => c !== "0")).slice(0, 3).map(c => ({ type: "tell", n: +c })));
    case "tell": return flere().slice(0, 6).map(n => ({ type: "tell", n }));
    case "tallord": return flere().map((n, i) => ({ type: "tallord", n, vink: i < 2 && S.niva < 1.6 })).concat(flere().slice(0, 2).map(n => ({ type: "talldiktat", n })));
    case "talldiktat": return flere().slice(0, 8).map(n => ({ type: "talldiktat", n }));
    default: {
      const t = bland([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      if (l.arg === "digital") return t.slice(0, 7).map((h, i) => ({ type: "klokke", slag: "digital", h, m: [0, 30, 15, 45][i % 4] }));
      return t.slice(0, 7).map((h, i) => ({ type: "klokke", h, m: l.arg === "hel" ? 0 : l.arg === "halv" ? (i === 3 ? 0 : 30) : i % 2 ? 45 : 15, siffer: i < 3 }));
    }
  }
}
const bygg = l => l.ord ? byggOrd(l.ord, l) : l.tegn ? l.tegn.map(c => ({ type: "bokstav", ord: c })) : l.kap.type === "setning" ? byggSetning(l) : byggTall(l);

function startLek(id) {
  const l = KAPITLER.flatMap(k => k.leksjoner).find(x => x.id === id); if (!l || !lekAapen(l)) return;
  const gaa = () => okt({ id: l.id, tittel: l.tittel, lek: l, liste: bygg(l) });
  const f = LEKFORKLAR[l.id] || (l.nr === 0 && (l.kap.forklar || { bokstav: "huset", ord: l.kap.nr === startNr() ? "skrive" : "" }[l.kap.type])) || (l.kap.type === "ord" && !S.forklart.skrive ? "skrive" : "");
  if (f && !S.forklart[f]) forklar(f, gaa); else gaa();
}

// ---------- Økten ----------
function okt({ id, tittel, lek, liste }) {
  const farge = lek ? lek.kap.farge : "#ffd23f"; let nr = -1, medFeil = 0, paaRad = 0, felt = null, tast = null, K = null, omLever = 0, bytt = null; const antall = () => liste.length, skrevet = new Set(), vansk = new Set();
  skjerm("okt", `
    <div class="ot1"><button class="rund" id="oSlutt" aria-label="Avslutt">✕</button><div class="frem" role="progressbar" aria-label="Fremgang"><i id="oFrem" style="background:${farge}"></i></div>
      ${STEMME.knapp("ikon")}<button class="rund" id="oBytt" aria-label="Bytt mellom penn og tastatur"></button></div>
    <div class="scene"><div class="venstredel"><div class="snakk"><button class="fig" id="oFig" aria-label="Hør en gang til"></button><p id="oSi" aria-live="polite"></p><button class="rund hor" id="oHor" aria-label="Hør en gang til">🔊</button></div><div class="modell" id="oModell"></div></div>
    <div class="hoyredel"><div class="arbeid" id="oArbeid"></div><div id="oTast"></div><div class="verk" id="oVerk"></div></div></div>`);
  _side = "okt"; if (location.hash !== "#okt") history.pushState(null, "", "#okt");
  vaaken(true); _rydd.push(() => { vaaken(false); stans(); });
  const E = i => $(i); let humorTid = 0, siTekst = "";
  function humor(h, ms) { const f = E("oFig"); if (!f) return; clearTimeout(humorTid); f.innerHTML = FIGUR.svg(h, false); if (ms) humorTid = setTimeout(() => humor("glad"), ms); }
  function byttKnapp() { E("oBytt").textContent = S.innst.penn ? "⌨️" : "✏️"; E("oBytt").title = S.innst.penn ? "Skriv med tastatur" : "Skriv med penn eller finger"; }
  function stans() { omLever++; clearTimeout(humorTid); if (K) K.opprydding.splice(0).forEach(f => f()); if (felt) { felt.slutt(); felt = null; } if (tast) { tast.slutt(); tast = null; } }
  const ut = () => gaa(lek ? "kap-" + lek.kap.id : "hjem");
  E("oSlutt").onclick = () => { if (nr > 0) spor2("Vil du slutte nå?", "Du får stjerner når arket er ferdig.", "Fortsett", "Slutt", null, ut); else ut(); };
  const hor = () => { humor("jubel", 700); if (K && K.lyd) TALE.si(K.lyd, { tving: true }); else TALE.si(siTekst, { tving: true }); };
  E("oFig").onclick = E("oHor").onclick = hor;
  E("oBytt").onclick = () => { S.innst.penn = !S.innst.penn; lagre(); byttKnapp(); if (bytt) bytt(); };
  byttKnapp();

  function neste() {
    stans(); nr++; E("oFrem").style.width = nr / antall() * 100 + "%";
    if (nr >= antall()) return slutt();
    const o = liste[nr], denne = omLever, M = E("oModell"), A = E("oArbeid"), W = E("oVerk"); M.innerHTML = A.innerHTML = W.innerHTML = ""; M.className = "modell"; bytt = null; humor("glad"); let ferdig = false;
    K = {
      modell: M, arbeid: A, opprydding: [], lyd: "", humor, lever: () => denne === omLever, rydd: f => K.opprydding.push(f),
      boble(t, v = {}) { siTekst = v.tale || t; E("oSi").textContent = t; if (!v.stille) TALE.si(siTekst, { etter: v.etter && (() => { if (denne === omLever && !ferdig) v.etter(); }) }); else if (v.etter) v.etter(); },
      bilde(b, ord, lyd) { if (lyd) K.lyd = lyd; if (!b && !ord) { M.innerHTML = ""; return; } M.innerHTML = (b ? (lyd ? `<button type="button" class="hbilde" aria-label="Hør ordet">${bildeHtml(b)}<span class="hh">🔊</span></button>` : bildeHtml(b)) : "") + (ord ? `<span class="modellord">${skrift(ord, 1)}</span>` : ""); const h = M.querySelector(".hbilde"); if (h) h.onclick = () => TALE.si(lyd, { tving: true }); },
      lytt(t) { K.lyd = t; M.innerHTML = ""; const r = el("div", "lytt", M); knapp("big lyttk", r, "🔊", () => TALE.si(t, { tving: true })).setAttribute("aria-label", "Hør"); knapp("pill", r, "🐢 Sakte", () => TALE.si(t, { tving: true, sakte: true })); },
// Plassen som er igjen til skrivefeltet. Måles fra spalten, ikke fra feltet selv, som er midtstilt.
      hoyde() { const r = A.parentNode.getBoundingClientRect(), andre = [...A.children].filter(x => !x.querySelector(".hand") && x.offsetParent).reduce((s, x) => s + x.offsetHeight + 8, 0), h = innerHeight - r.top - scrollY - andre - W.offsetHeight - E("oTast").offsetHeight - 58 - (+S.innst.vinkel ? innerWidth * .05 : 0); return Math.max(110, Math.min(innerWidth > 700 ? 440 : 260, h)); },
      verktoy({ angre, visk, vis, igjen, ferdig: f, kikk }) {
        W.innerHTML = "";
        if (angre) knapp("verkk", W, "<span>↶</span>Angre", angre); if (visk) knapp("verkk", W, "<span>🧽</span>Visk ut", visk); if (igjen) knapp("verkk", W, "<span>🔁</span>Igjen", igjen);
        if (kikk) knapp("verkk", W, "<span>👀</span>Kikk", kikk); if (vis) knapp("verkk", W, "<span>💡</span>Vis meg", vis);
        knapp("verkk", W, "<span>⏭️</span>Hopp over", () => { if (!ferdig) { liste.splice(nr, 1); nr--; if (!liste.length) { liste.push(o); nr = 0; return ut(); } neste(); } });
        if (f) knapp("big gronn ferdigk", W, "Ferdig ✓", f);
      },
      // Ruter å skrive i, med penn, finger eller tastatur
      felt(ord, v = {}) {
        let feil = v.bom || 0, hjelp = 0, n = 0; const boks = el("div", "", A);
        const lag = () => {
          if (tast) { tast.slutt(); tast = null; }
          if (!S.innst.penn) tast = tastatur(E("oTast"), { tall: v.tall || /^[0-9:]+$/.test(ord), store: S.innst.store && !v.alltidLiten, tegn: c => felt && felt.skriv(c), slett: () => felt && felt.slett() });
          else { E("oTast").innerHTML = ""; tast = tastatur(el("div", "", null), { tegn: c => felt && felt.skriv(c), slett: () => felt && felt.slett(), tall: v.tall || /^[0-9:]+$/.test(ord), store: S.innst.store && !v.alltidLiten }); }
          document.body.classList.toggle("med-tast", !S.innst.penn);
        };
        K.verktoy({ angre: () => felt.angre(), visk: () => { felt.tom(); if (v.tom) v.tom(); }, vis: () => { hjelp++; felt.hvordan(); } }); lag();
        felt = HAND.felt(boks, {
          ord, vink: v.vink, fast: v.fast, hemmelig: v.hemmelig, streng: S.innst.streng, storliten: S.innst.likt ? "likt" : "skill", verktoy: false, melding: false, vinkel: +S.innst.vinkel, hoyde: () => K.hoyde(),
          hendelse(t, i) {
            if (t === "ok") { LYD.bokstav(n++); const b = S.bokst[i.tegn] = S.bokst[i.tegn] || { r: 0, f: 0 }; b.r++; if (i.res && i.res.utenPrikk) K.boble("Fint! Husk prikken over " + i.tegn + "-en."); if (v.ok) v.ok(i); humor("jubel", 600); }
            if (t === "feil") { feil++; const b = S.bokst[i.ventet] = S.bokst[i.ventet] || { r: 0, f: 0 }; b.f++; LYD.nesten(); humor(i.res.speilvendt ? "oi" : "tenk", 1600); K.boble(i.tekst, { tale: i.tale }); }
            if (t === "vis") E("oSi").textContent = i.slik || "";
          },
          ferdig() { K.ferdig({ feil, hjelp, etter: v.etter, tekst: v.tekst, bokstav: v.bokstav }); }
        });
        bytt = () => { lag(); if (felt) felt.tilpass(); };
        return felt;
      },
      // Hele setninger på linjer. Med tastatur vises det som skrives i en egen rad.
      linje(tekst, v = {}) {
        let feil = 0, kikket = 0; const boks = el("div", "", A);
        const lag = () => {
          boks.innerHTML = ""; if (felt) { felt.slutt(); felt = null; } if (tast) { tast.slutt(); tast = null; } E("oTast").innerHTML = ""; document.body.classList.toggle("med-tast", !S.innst.penn);
          const kikk = v.kikk && (() => { kikket++; v.kikk(); });
          if (S.innst.penn) {
            K.verktoy({ angre: () => felt.angre(), visk: () => felt.tom(), kikk, ferdig: () => { const r = felt.sjekk(); if (!r) K.boble("Skriv setningen på linjene først."); } });
            felt = HAND.felt(boks, { ord: tekst, linje: true, verktoy: false, melding: false, streng: S.innst.streng, storliten: S.innst.likt ? "likt" : "skill", vinkel: +S.innst.vinkel, hoyde: () => K.hoyde(),
              hendelse(t, i) { if (t === "feil") { feil++; LYD.nesten(); humor("tenk", 1600); K.boble(i.tekst); } }, ferdig() { K.ferdig({ feil, hjelp: kikket > 1 ? 1 : 0, tekst }); } });
          } else {
            let t = ""; const rad = el("div", "tastet", boks); const vis = () => { rad.innerHTML = t.split(" ").map(w => `<span class="ord">${w ? skrift(w, .85) : ""}</span>`).join("") + '<i class="mark"></i>'; };
            const ferdigT = () => { const r = t.trim().replace(/\s+/g, " "); if (r === tekst || (S.innst.likt && r.toLowerCase() === tekst.toLowerCase())) return K.ferdig({ feil, hjelp: kikket > 1 ? 1 : 0, tekst }); feil++; LYD.nesten(); humor("tenk", 1600);
              const a = r.split(" "), b = tekst.split(" "), i = b.findIndex((w, j) => w !== a[j]);
              K.boble(!r ? "Skriv setningen først." : r.toLowerCase() === tekst.toLowerCase() ? "Nesten! Sjekk store og små bokstaver." : r === tekst.slice(0, -1) ? "Nesten! Hva skal stå til slutt?" : i >= 0 ? (v.kikk ? `Se på ord nummer ${i + 1} en gang til.` : `Se på ordet «${b[i]}» en gang til.`) : "Sjekk slutten av setningen."); };
            tast = tastatur(E("oTast"), { setning: true, tegn: c => { if (t.length < 90) t += c; vis(); }, slett: () => { t = t.slice(0, -1); vis(); }, ferdig: ferdigT });
            K.verktoy({ kikk, ferdig: ferdigT }); vis();
          }
        };
        bytt = lag; lag();
      },
      ferdig({ feil = 0, hjelp = 0, tekst = "", etter, bokstav } = {}) {
        if (ferdig) return; ferdig = true; const bom = feil + hjelp; if (tast) { tast.slutt(); tast = null; E("oTast").innerHTML = ""; }
        if (bom) { medFeil++; paaRad = 0; S.niva = Math.max(0, S.niva - (feil > 2 ? 0.35 : 0.15)); } else if (++paaRad % 3 === 0) S.niva = Math.min(3, S.niva + 0.25);
        if (o.ord && !bokstav && o.type !== "spor") { noterOrd(o.ord, bom > 1 || feil > 0 && o.type === "vink"); skrevet.add(o.ord); if (feil) vansk.add(o.ord); if (feil > 1 && !o.igjen && liste.filter(x => x.igjen).length < 3 && HAND.kan(o.ord)) liste.push({ type: "vink", ord: o.ord, bilde: o.bilde, igjen: true }); }
        lagre(); if (etter) etter();
        const r = trekk(ROS), vist = tekst || (bokstav ? "" : o.ord) || ""; humor("jubel"); LYD.riktig();
        E("oSi").textContent = r; siTekst = r; TALE.si(vist && !bokstav ? r + " " + vist : r); K.lyd = vist || r; if (o.bilde && !M.querySelector(".bilde")) K.bilde(o.bilde);
        W.innerHTML = ""; M.classList.add("hopp"); const b = knapp("big gronn nestek", W, nr + 1 >= antall() ? "Ferdig! 🎉" : "Neste ▶", () => neste()); b.id = "oNeste"; b.focus({ preventScroll: true });
      }
    };
    if (o.repetisjon) el("p", "husker", A, "🐙 Husker du dette ordet?");
    (OVELSER[o.type] || OVELSER.bilde)(o, K);
  }

  function slutt() {
    const andel = medFeil / Math.max(1, antall()), n = andel <= 0.15 ? 3 : andel <= 0.45 ? 2 : 1, for0 = (S.okter[id] || {}).stj || 0, nye = [];
    S.ant++; if (id) S.okter[id] = { stj: Math.max(n, for0), t: iDag(), n: ((S.okter[id] || {}).n || 0) + 1 };
    if (!S.dager.includes(iDag())) S.dager.push(iDag()); S.dager = S.dager.slice(-400);
    const M = (k, om) => { if (om && !S.merker[k]) { S.merker[k] = iDag(); nye.push(k); } };
    const kap = lek && lek.kap, kapFerdig = kap && ferdigeI(kap) === kap.leksjoner.length;
    if (kap) M(kap.merke, kapFerdig); M("anker", S.ant >= 1); M("perle", n === 3); M("ubat", S.ant >= 10); M("fyr", S.ant >= 25); M("manet", S.riktige >= 50); M("kiste", S.riktige >= 150); M("sel", S.dager.length >= 3); M("gull", KAPITLER.every(k => S.merker[k.merke]));
    const nyttDiplom = kapFerdig && !S.diplom[kap.id]; if (nyttDiplom) S.diplom[kap.id] = iDag();
    lagre();
    // Mynter til skattkista (/barn/skatt.js): én per ny stjerne, og litt ekstra for et helt kapittel. Nøkkelen gjør at de bare gis én gang.
    if (window.SKATT && SKATT.gi) { try { if (id) for (let i = for0 + 1; i <= n; i++) SKATT.gi(2, "Skriveboka", `skrivebok-${id}-${i}`); else SKATT.gi(1, "Skriveboka", `skrivebok-ov-${iDag()}`); if (nyttDiplom) SKATT.gi(15, "Skriveboka", `skrivebok-kap-${kap.id}`); } catch (e) {} }
    history.replaceState(null, "", lek ? "#kap-" + kap.id : "#hjem");
    const nesteL = lek && kap.leksjoner[lek.nr + 1];
    skjerm("resultat", `<div class="rf">${FIGUR.svg("jubel")}</div><h1>${n === 3 ? "Fantastisk!" : n === 2 ? "Veldig bra!" : "Godt jobbet!"}</h1><p class="lead">${esc(tittel)}</p>
      <div class="rst" role="img" aria-label="${n} av 3 stjerner">${[1, 2, 3].map(i => `<span class="${i <= n ? "paa" : ""}" style="animation-delay:${i * .25}s">★</span>`).join("")}</div>
      ${skrevet.size ? `<div class="rord">${[...skrevet].slice(0, 14).map(w => `<span class="${vansk.has(w) ? "v" : ""}">${skrift(F(w), .62)}</span>`).join("")}</div>` : ""}
      ${vansk.size ? `<p class="small">${vansk.size === 1 ? "Det merkede ordet kommer" : "De merkede ordene kommer"} igjen senere, så blir de lettere og lettere.</p>` : ""}
      ${nye.length ? `<div class="nye"><b>Nytt klistremerke!</b><div>${nye.map(k => `<span class="mb">${KLISTRE.svg(k)}<small>${KLISTRE.NAVN[k]}</small></span>`).join("")}</div></div>` : ""}
      <div class="rad midt">${nyttDiplom ? `<button class="big" data-diplom="${kap.id}">🏅 Se diplomet</button>` : ""}${nesteL && lekAapen(nesteL) ? `<button class="big gronn" data-lek="${nesteL.id}">Neste: ${esc(nesteL.tittel)}</button>` : ""}<button class="big alt" ${lek ? `data-kap="${kap.id}"` : 'data-ga="hjem"'}>${lek ? "Til kapitlet" : "Til kartet"}</button></div>`);
    LYD.seier(); konfetti(); TALE.si(n === 3 ? "Fantastisk!" : n === 2 ? "Veldig bra!" : "Godt jobbet!");
  }
  neste();
}
const ovVanskelige = () => { const v = vanskelige().filter(ordInfo).slice(0, 7); const l = v.length > 2 ? v : bland(Object.keys(ORDBOK)).slice(0, 7); okt({ id: "", tittel: "Krusedull husker", liste: l.map((w, i) => ({ type: i < 2 ? "vink" : trekk(["bilde", "stokk", "mangler"]), ...ordInfo(w) })).map(o => o.bilde ? o : { ...o, type: "vink" }) }); };

// ---------- Små spørsmål ----------
function dialog(html, klasse = "") { let d = $("dlg"); d.className = klasse; d.innerHTML = html; aapne(d); return d; }
function spor2(t, om, a, b, fa, fb) {
  const d = dialog(`<h2>${t}</h2><p>${om}</p><div class="rad"><button class="big gronn" data-a>${a}</button><button class="big alt" data-b>${b}</button></div>`);
  d.querySelector("[data-a]").onclick = () => { lukk(d); if (fa) fa(); }; d.querySelector("[data-b]").onclick = () => { lukk(d); if (fb) fb(); };
}

// ---------- Klistremerker og diplom ----------
const MERKEOM = { anker: "Gjør ditt første ark", perle: "Få tre stjerner på et ark", ubat: "Gjør 10 ark", fyr: "Gjør 25 ark", manet: "Skriv 50 ord riktig", kiste: "Skriv 150 ord riktig", sel: "Skriv på tre ulike dager", flaskepost: "Skriv noe helt selv", gull: "Få alle kapittelmerkene" };
function visMerker() {
  const om = id => { const k = KAPITLER.find(k => k.merke === id); return k ? `Fullfør «${k.navn}»` : MERKEOM[id]; };
  skjerm("merker", `<div class="linjetopp"><button class="pill" data-ga="hjem">← Kartet</button></div><h1>Klistremerker</h1><p class="lead">Du har ${Object.keys(S.merker).length} av ${KLISTRE.alle.length}. Trykk på et merke for å se hvordan du får det.</p>
    <div class="album">${KLISTRE.alle.map(id => `<button class="akort${S.merker[id] ? " har" : ""}" data-om="${esc(S.merker[id] ? KLISTRE.NAVN[id] + "! Den er din." : om(id) + ", så får du dette merket.")}">${KLISTRE.svg(id)}<b>${S.merker[id] ? KLISTRE.NAVN[id] : "?"}</b><small>${S.merker[id] ? "Ditt!" : om(id)}</small></button>`).join("")}</div>
    ${Object.keys(S.diplom).length ? `<h2>Diplomer</h2><div class="rad">${KAPITLER.filter(k => S.diplom[k.id]).map(k => `<button class="big alt" data-diplom="${k.id}">🏅 ${k.navn}</button>`).join("")}</div>` : ""}`);
}
function visDiplom(id) {
  const k = KAPITLER.find(k => k.id === id), d = new Date((S.diplom[id] || iDag()) + "T12:00"); if (!k) return;
  const s = k.leksjoner.reduce((x, l) => x + ((S.okter[l.id] || {}).stj || 0), 0);
  skjerm("diplomside", `<div class="linjetopp ikkeskriv"><button class="pill" data-ga="merker">← Klistremerker</button><button class="pill" id="skrivut">🖨️ Skriv ut</button></div>
    <article class="diplom" style="--c:${k.farge}"><div class="dkant"><p class="dt">DIPLOM</p><div class="df">${FIGUR.svg("jubel")}</div><p>Dette diplomet får</p><p class="dn">${S.navn && HAND.kan(S.navn) ? skrift(S.navn, 1) : esc(S.navn || "den flinke skriveren")}</p><p>som har fullført kapitlet</p><p class="dk">${k.navn}</p><div class="dm">${KLISTRE.svg(k.merke)}</div><p>★ ${s} av ${k.leksjoner.length * 3} stjerner</p><p class="small">${d.toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" })}</p></div></article>`);
  $("skrivut").onclick = () => print(); konfetti();
}

// ---------- Forklaringer ----------
const LEKFORKLAR = { s1: "setning", s2: "mellomrom", s6: "sporsmal", s7: "utrop", t1: "tallene", t9: "klokke", t10: "halv", t11: "kvart", t12: "digital", b5: "aeoeaa", b7: "store" };
Object.keys(LYDER).forEach(y => LEKFORKLAR[y] = y);
const ANIM = t => e => HAND.vis(e, t, { hoyde: 190, tall: false, piler: false, fart: 1.2 });
const KLOKKEANIM = (h, m0, m1) => e => { e.innerHTML = `<div class="klokkeboks">${klokkeSvg(h, m0)}</div>`; const v = e.querySelectorAll(".viser"); const t = setTimeout(() => { v[0].style.transform = `rotate(${(h % 12) * 30 + m1 * .5}deg)`; v[1].style.transform = `rotate(${m1 * 6}deg)`; }, 900); return { stopp: () => clearTimeout(t) }; };
const HUS = e => { e.innerHTML = '<div class="hus"><div></div><span style="top:29%">Loftet</span><span style="top:56%">Stua</span><span style="top:82%">Kjelleren</span></div>'; return HAND.vis(e.querySelector(".hus>div"), "abg", { hoyde: 230, tall: false, piler: false, fart: 0.9 }); };
const FORKLAR = {
  skrive: ["Slik skriver vi", ["Skriv én bokstav i hver rute, med blyanten eller fingeren.", "Jeg leser det du skriver. Blir ruten grønn, er bokstaven riktig.", "Blir den oransje, prøver vi en gang til. Det er helt greit! Trykk på lyspæra, så viser jeg deg hvordan."], ANIM("hei")],
  huset: ["Bokstavhuset", ["Alle bokstavene bor i et hus med tre etasjer: loftet, stua og kjelleren.", "a bor bare i stua. b strekker seg helt opp på loftet. g går ned i kjelleren.", "De fleste bokstavene starter oppe. Følg pilene og tallene."], HUS],
  store: ["Store bokstaver", ["Store bokstaver fyller både stua og loftet. De går aldri ned i kjelleren.", "Vi bruker stor bokstav først i navn og først i setninger."], ANIM("Aa")],
  tallene: ["Tallene", ["Tallene er like høye som store bokstaver.", "De fleste tallene starter øverst. Se på pilene, og følg etter."], ANIM("123")],
  dobbel: ["To like bokstaver", ["Hør på «tak» og «takk». I «tak» er a-en lang: taaak. I «takk» er a-en kort.", "Når vokalen er kort, skriver vi ofte to like bokstaver etter den.", "Prøv: Kan du dra ut vokalen? Da er det én. Er den kort? Da er det to."], ANIM("tak takk")],
  aeoeaa: ["Æ, ø og å", ["Disse tre bokstavene står helt til slutt i alfabetet vårt.", "Æ er en a og en e som holder hender. Ø er en o med en strek. Å er en a med en ring.", "Uten streken og ringen blir det andre ord. «Hår» blir til «har»!"], ANIM("æ ø å")],
  lyder: ["Når flere bokstaver lager én lyd", ["Noen lyder skrives med to eller tre bokstaver, som kj, skj og ng.", "Mange av dem må vi huske. Se godt på ordet, og si det høyt.", "Hvert ark handler om sin lyd."], ANIM("skj")],
  y1: ["kj", ["kj er en myk lyd. Tungen ligger nesten inntil ganen, og luften hvisker ut.", "Vi hører den i kjole, kjeks og kjøtt."], ANIM("kj")],
  y2: ["skj", ["skj er tre bokstaver som lager én lyd. Den høres ut som når vi hysjer på noen.", "Vi skriver skj i skje, skjerf og skjorte."], ANIM("skj")],
  y3: ["sj", ["sj har samme lyd som skj. Hvilke ord som har sj, må vi huske.", "Vi skriver sj i sjiraff, sjokolade og sjø. Ordet stjerne er litt spesielt: Det har stj."], ANIM("sj")],
  y4: ["ng", ["n og g sammen lager én lyd, langt bak i munnen.", "Si «ring» sakte. Du hører ingen egen g, men vi skriver den likevel."], ANIM("ng")],
  y5: ["Mer ng", ["Lyden ng kan stå midt i ordet også, som i engel og finger.", "I pingvin og mango hører vi g-en litt etterpå. Vi skriver ng likevel."], ANIM("ng")],
  y6: ["ai og ei", ["ai og ei høres nesten like ut.", "Hai, mais og pai har ai. Geit, stein og bein har ei. ei er den vi bruker oftest."], ANIM("ai ei")],
  y7: ["au", ["au er to vokaler som glir sammen til én lyd.", "Det kan høres ut som æu, men vi skriver a og u: sau, maur og tau."], ANIM("au")],
  y8: ["øy", ["øy er to vokaler som glir sammen til én lyd.", "Det kan høres ut som øi, men vi skriver ø og y: øy, sløyfe og fløyte."], ANIM("øy")],
  y9: ["k og sk foran i og y", ["Foran i og y blir k ofte myk. Da trenger vi ingen j: kirke, kylling og kino.", "Det samme skjer med sk: Vi skriver skip, men sier sjip."], ANIM("ki sk")],
  y10: ["Stille bokstaver", ["Noen bokstaver hører vi ikke, men vi må skrive dem likevel.", "h er stille i hjerte, hjul og hval. g er stille i gjerde."], ANIM("hj hv")],
  setning: ["Setninger", ["En setning begynner med stor bokstav.", "Mellom ordene er det mellomrom, omtrent så bredt som en finger.", "Til slutt setter vi punktum. Da kan den som leser, puste."], ANIM("En ku.")],
  mellomrom: ["Mellomrom", ["Uten mellomrom klistrer ordene seg sammen. Da er de vanskelige å lese.", "Tenk på en finger mellom hvert ord."], ANIM("en ku")],
  sporsmal: ["Spørsmålstegn", ["Når setningen spør om noe, setter vi spørsmålstegn til slutt.", "Ofte begynner den med hva, hvem, hvor eller når."], ANIM("Hva?")],
  utrop: ["Utropstegn", ["Når vi roper, jubler eller advarer, setter vi utropstegn til slutt.", "Se her! Hurra!"], ANIM("Hei!")],
  klokke: ["Klokka", ["Den korte, røde viseren viser timen. Den lange, blå viser minuttene.", "Når den lange peker rett opp på 12, er det en hel time. Da ser vi bare på den korte."], KLOKKEANIM(2, 0, 60)],
  halv: ["Halv", ["Når den lange viseren peker rett ned på 6, er klokka halv.", "Da er det en halv time igjen til neste time. Halv fire kommer altså før fire!"], KLOKKEANIM(3, 0, 30)],
  kvart: ["Kvart over og kvart på", ["Peker den lange viseren på 3, er det kvart over.", "Peker den på 9, er det kvart på neste time.", "Et kvarter er femten minutter."], KLOKKEANIM(4, 15, 45)],
  digital: ["Klokka med tall", ["På en klokke med tall står timen først, så to prikker, og så minuttene.", "Halv fire er 3:30. Kvart over fire er 4:15. Kvart på fem er 4:45."], ANIM("3:30")]
};
function forklar(id, etter) {
  const f = FORKLAR[id]; if (!f) return etter && etter(); let a = null;
  const d = dialog(`<h2>${f[0]}</h2><div class="demo"></div>${f[1].map(t => `<p>${t}</p>`).join("")}<div class="rad"><button class="pill" data-hor>🔊 Les høyt</button><button class="big gronn" data-ok autofocus>${etter ? "Jeg er klar!" : "Skjønner!"}</button></div>`, "forklar");
  const les = () => TALE.si(f[1].join(" "), { tving: true }), demo = d.querySelector(".demo"); a = f[2](demo); demo.onclick = () => { if (a && a.stopp) a.stopp(); demo.innerHTML = ""; a = f[2](demo); };
  d.querySelector("[data-hor]").onclick = les; if (STEMME.paa()) les();
  let brukt = false; const slutt = () => { if (brukt) return; brukt = true; if (a && a.stopp) a.stopp(); TALE.stopp(); S.forklart[id] = 1; lagre(); };
  d.querySelector("[data-ok]").onclick = () => { slutt(); lukk(d); if (etter) etter(); }; d.addEventListener("close", slutt, { once: true });
}

// ---------- For voksne ----------
function voksenport() {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  const d = dialog(`<h2>For voksne</h2><p>Hva er ${a} · ${b}?</p><form method="dialog"><input class="felt" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="Svar"><p class="feil" aria-live="polite"></p><div class="rad"><button class="big gronn" type="submit">Åpne</button><button class="big alt" type="button" data-lukk>Tilbake</button></div></form>`);
  d.querySelector("form").onsubmit = e => { e.preventDefault(); if (+d.querySelector("input").value === a * b) { lukk(d); _voksen = true; gaa("voksne"); } else { d.querySelector(".feil").textContent = "Det stemte ikke. Prøv igjen."; d.querySelector("input").select(); } };
  d.querySelector("[data-lukk]").onclick = () => lukk(d);
}
function visVoksne() {
  const i = S.innst, bok = Object.entries(S.bokst).filter(([, x]) => x.f > 1 && x.f / (x.r + x.f) > .2).sort((a, b) => b[1].f - a[1].f).slice(0, 10);
  const vg = (navn, felt, alt, hjelp = "") => `<fieldset><legend>${navn}</legend><div class="chips">${alt.map(([v, t]) => `<button type="button" class="chip" data-set="${felt}" data-v='${JSON.stringify(v)}' aria-pressed="${i[felt] === v}">${t}</button>`).join("")}</div>${hjelp ? `<p class="small">${hjelp}</p>` : ""}</fieldset>`;
  skjerm("voksne", `<div class="linjetopp"><button class="pill" data-ga="hjem">← Kartet</button></div><h1>For voksne</h1>
    <section class="box"><h2>Barnet</h2><label>Navn (brukes på forsiden og diplomet)<input class="felt" id="vNavn" maxlength="24" value="${esc(S.navn)}" autocomplete="off"></label>
      <label>Egne ord, ett per linje (ukens ord fra skolen, navn på familien …)<textarea class="felt" id="vOrd" rows="6" autocapitalize="off" spellcheck="false">${esc(S.egne)}</textarea></label><p class="small" id="vOrdOm">Ordene kommer som «Mine ord» på forsiden, og hjelper tavla å lese. Bare bokstaver, høyst 14 per ord og 40 ord. Navnet og ordene ligger bare på denne enheten.</p></section>
    <section class="box"><h2>Hvor starter vi?</h2>${vg("Startkapittel", "start", KAPITLER.map(k => [k.id, k.navn]), "Kapitlene til og med dette er åpne. De neste åpner seg når tre ark er gjort i kapitlet før.")}${vg("Lås opp alt", "alt", [[false, "Steg for steg"], [true, "Alt er åpent"]])}</section>
    <section class="box"><h2>Skriving</h2>${vg("Retting", "streng", [["snill", "Snill"], ["vanlig", "Vanlig"], ["streng", "Streng"]], "Snill godtar det meste som ligner. Streng krever tydelige bokstaver.")}${vg("Store og små bokstaver", "likt", [[false, "Må være riktig"], [true, "Teller likt"]])}${vg("Ordene skrives med", "store", [[false, "små bokstaver"], [true, "STORE bokstaver"]])}
      ${vg("Skrivehånd", "venstre", [[false, "Høyre"], [true, "Venstre"]], "Venstre flytter knapper og bilder til den andre siden, så hånden ikke dekker dem. Bokstavene står rett opp, og tverrstreker kan dras begge veier.")}${vg("Skrått ark", "vinkel", [["-5", "Mot venstre"], ["0", "Rett"], ["5", "Mot høyre"]], "Mange høyrehendte liker å skrå arket litt mot venstre, og venstrehendte litt mot høyre. Dere kan også vri på selve nettbrettet.")}${vg("Skriv med", "penn", [[true, "Penn eller finger"], [false, "Tastatur"]])}${vg("Tastaturet", "tast", [["abc", "Alfabetisk"], ["qwerty", "Som på PC"]])}</section>
    <section class="box"><h2>Lyd</h2><fieldset><legend>Stemmen som leser høyt</legend><div class="chips">${STEMME.knapp()}</div><p class="small">Når den er av, leser den bare når noen trykker på 🔊. Valget gjelder alle sidene på denne enheten. ${TALE.kan() ? `Stemmen er «${esc(TALE.navn())}». Finere norske stemmer kan lastes ned på iPaden: Innstillinger, Tilgjengelighet, Opplest innhold, Stemmer.` : "Denne enheten har ingen norsk stemme, så diktater byttes ut med bilder. På iPad kan den lastes ned: Innstillinger, Tilgjengelighet, Opplest innhold, Stemmer."}</p></fieldset>${vg("Fart", "fart", [["0.7", "Rolig"], ["0.9", "Vanlig"], ["1.05", "Rask"]])}${vg("Lydeffekter", "lyd", [[true, "På"], [false, "Av"]])}</section>
    <section class="box"><h2>Slik går det</h2><p>${S.ant} ark gjort · ${stjerner()} stjerner · ${S.riktige} ord skrevet riktig · øvd på ${S.dager.length} ${S.dager.length === 1 ? "dag" : "ulike dager"}</p>
      ${bok.length ? `<p>Bokstaver det kan være lurt å øve på:</p><div class="abc liten">${bok.map(([c, x]) => `<span class="par"><button data-bokstav="${esc(c)}">${skrift(c, .8)}</button><small>${Math.round(x.r / (x.r + x.f) * 100)} %</small></span>`).join("")}</div>` : ""}
      ${vanskelige().length ? `<p>Ord som øves mer: ${vanskelige().slice(0, 20).map(esc).join(", ")}.</p>` : `<p class="small">Når noen ord har vært vanskelige, står de her.</p>`}</section>
    <section class="box"><h2>Nullstill</h2><p class="small">Sletter fremgang, klistremerker, navn, egne ord og tekster på denne enheten. Er en voksen logget inn på Barnas side, blir fremgangen slettet på de andre enhetene også. Det kan ikke angres.</p><button class="big rod" id="vNull">Nullstill Skriveboka</button></section><p class="small"><a href="/">Til forsiden av skuff.no</a></p>`);
  $("vNavn").oninput = e => { S.navn = e.target.value.trim().slice(0, 24); lagre(); };
  $("vOrd").onchange = $("vOrd").oninput = e => { const alle = e.target.value.split(/[\n,;]+/).map(x => x.trim()).filter(Boolean), gode = [...new Set(alle.filter(x => x.length <= 14 && /^[A-Za-zÆØÅæøåéÉ]+$/.test(x)).map(x => x.replace(/é/g, "e").replace(/É/g, "E")))].slice(0, 40); S.egne = gode.join("\n"); lagre(); const n = alle.length - gode.length; $("vOrdOm").textContent = n > 0 ? `${gode.length} ord er med. ${n} ble hoppet over (like, for lange eller med andre tegn enn bokstaver).` : `${gode.length} ord er med. De ligger bare på denne enheten.`; };
  $("vNull").onclick = () => spor2("Slette alt?", "Fremgang, klistremerker, navn, egne ord og tekster blir borte.", "Behold", "Slett alt", null, () => { S = STANDARD(); S.nullstilt = Date.now(); lagre(); VERK = []; lagreVerk(); brukInnst(); gaa("hjem"); });
}

// ---------- Trykk ----------
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ga],[data-kap],[data-lek],[data-bokstav],[data-forklar],[data-ov],[data-egne],[data-diplom],[data-om],[data-set]"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.ga === "voksne") voksenport(); else if (d.ga) gaa(d.ga);
  else if (d.lek) { const l = KAPITLER.flatMap(k => k.leksjoner).find(x => x.id === d.lek); if (lekAapen(l)) startLek(d.lek); else { LYD.nesten(); b.classList.remove("rist"); void b.offsetWidth; b.classList.add("rist"); } }
  else if (d.kap) { const k = KAPITLER.find(k => k.id === d.kap); if (kapAapent(k)) gaa("kap-" + k.id); else { LYD.nesten(); TALE.si(`Gjør tre ark i ${KAPITLER[k.nr - 1].navn} først.`); b.classList.remove("rist"); void b.offsetWidth; b.classList.add("rist"); } }
  else if (d.bokstav) okt({ id: "", tittel: "Bokstaven " + d.bokstav, lek: null, liste: [{ type: /\d/.test(d.bokstav) ? "siffer" : "bokstav", ord: d.bokstav }] });
  else if (d.forklar) forklar(d.forklar); else if ("ov" in d) ovVanskelige(); else if ("egne" in d) okt({ id: "", tittel: "Mine ord", liste: byggEgne(egne()) });
  else if (d.diplom) gaa("diplom-" + d.diplom); else if (d.om) TALE.si(d.om, { tving: true });
  else if (d.set) { S.innst[d.set] = JSON.parse(d.v); lagre(); brukInnst(); const y = scrollY; visVoksne(); scrollTo(0, y); }
});
