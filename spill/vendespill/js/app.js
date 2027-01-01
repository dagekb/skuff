// Vendespill: finn to som hører sammen. Alene, to til fire på samme skjerm, eller mot roboten. Bildene er i motiver.js.
// Adresser: # (velg) og #spill. Lagring: localStorage «skuff-vende-v1» = { s: { "<tema>-<par>": stjerner }, r: { … minus færreste trekk, så høyest er best }, valg (tekst), mynt }.
const L = SMAA.lager("skuff-vende-v1"), app = $("app"), { LYD, si } = SMAA, IK = SMAA.IKON, PAR = [3, 4, 6, 8, 10, 12, 15, 18], FARGE = ["#ffd23f", "#7fd8ff", "#9be36d", "#ffb0d0"];
const BARN = () => (typeof SKATT !== "undefined" && SKATT.profil().figur) || { kropp: "rev", farge: "oransje", topp: "ingen" };
// Den første er barnets egen figur. De andre er tre som ikke ligner på den.
const ARTER = { klump: "Klumpen", katt: "Katten", bamse: "Bamsen", kanin: "Kaninen", gris: "Grisen", ape: "Apen", rev: "Reven", panda: "Pandaen", pingvin: "Pingvinen", love: "Løven", robot: "Roboten", monster: "Monsteret", blekksprut: "Blekkspruten", dino: "Dinosauren", enhjorning: "Enhjørningen", drage: "Dragen" };
const FOLK = (f => [f, ...[["bamse", "brun", "snekkerbukse"], ["kanin", "hvit", "stripet"], ["pingvin", "svart", "skjerf"], ["katt", "gra", "hettegenser"]].filter(x => x[0] !== f.kropp).map(([kropp, farge, klaer]) => ({ kropp, farge, klaer, topp: "ingen" }))].slice(0, 4))(BARN()), ROBOT = { kropp: "robot", farge: "bla" };
const NAVN = FOLK.map(f => ARTER[f.kropp] || "Figuren"), HVEM = { "1": [0], "2": [0, 1], "3": [0, 1, 2], "4": [0, 1, 2, 3] };
const hode = f => FIGUR.svg(f, { utsnitt: "hode", ro: true, storrelse: 60 }), hel = (f, u = "glad", h = 150) => FIGUR.svg(f, { uttrykk: u, storrelse: h, ro: u !== "hurra" });
// Valgene er tekst, så det som er endret sist, vinner når to enheter flettes
const V = (() => { const o = String(L.les().valg || "").split("|"); return { tema: MOTIV.TEMA.some(t => t.id === o[0]) || o[0] === "mine" ? o[0] : "dyr", par: PAR.includes(+o[1]) ? +o[1] : 3, hvem: HVEM[o[2]] || o[2] === "r" ? o[2] : "1", titt: o[3] === "1", robot: +o[4] || 2 }; })();
const lagreValg = () => L.endre(o => { o.valg = [V.tema, V.par, V.hvem, V.titt ? 1 : 0, V.robot].join("|"); });
let mine = null, G = null;
const TEMA = () => [...MOTIV.TEMA, ...(mine && mine.length >= 3 ? [{ id: "mine", navn: "Mine tegninger", par: () => mine }] : [])], temaet = () => TEMA().find(t => t.id === V.tema) || MOTIV.TEMA[0];
const BAK = `<svg viewBox="0 0 100 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="9" y="9" width="82" height="94" rx="12" fill="none" stroke="#c9b3ff" stroke-width="4"/>${[[26, 30], [74, 30], [26, 82], [74, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#c9b3ff"/>`).join("")}<path d="M50 32L57 48L74 50L61 61L65 78L50 69L35 78L39 61L26 50L43 48Z" fill="#ffd23f" stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round"/></svg>`;

// ---------- Velge ----------
function velge() {
  G = null; vaaken(false); app.className = ""; const s = L.les().s || {}, t = temaet(), maks = t.par().length; if (V.par > maks) V.par = [...PAR].reverse().find(n => n <= maks);
  const knapp = (gr, v, inni, navn) => `<button type="button" class="brikke" data-${gr}="${v}" aria-pressed="${String(V[gr]) === String(v)}" aria-label="${navn}">${inni}</button>`, rute = n => { const k = n * 2, c = { 6: 3, 8: 4, 12: 4, 16: 4, 20: 5, 24: 6, 30: 6, 36: 6 }[k]; return `<span class="rute" style="grid-template-columns:repeat(${c},auto)">${"<i></i>".repeat(k)}</span>`; };
  app.innerHTML = SMAA.topp({ midt: "Vendespill", tekst: "Vendespill! Finn to som er like. Velg hvem som spiller, bilder og hvor mange kort. Trykk så på den grønne knappen." }) + `<div class="velge">
    <section class="valg hvem"><h2>Hvem spiller?</h2><div class="brikker">${["1", "2", "3", "4"].map(k => knapp("hvem", k, `<span class="folk n${k}">${HVEM[k].map(i => hode(FOLK[i])).join("")}</span>`, k === "1" ? "Alene" : k + " spillere")).join("")}${knapp("hvem", "r", `<span class="folk n2">${hode(FOLK[0])}${hode(ROBOT)}</span>`, "Mot roboten")}</div>
      ${V.hvem === "r" ? `<h2 style="margin-top:12px">Hvor godt husker roboten?</h2><div class="brikker" style="grid-template-columns:repeat(3,1fr)">${[[1, "Glemmer mye"], [2, "Ganske bra"], [3, "Husker alt"]].map(([n, o]) => knapp("robot", n, `<span class="hus">${IK.hjelp.repeat(n)}</span>${o}`, o)).join("")}</div>` : ""}</section>
    <section class="valg"><h2>Hvilke bilder?</h2><div class="brikker">${TEMA().map(t => { const p = t.par()[t.id === "tall" ? 2 : 0]; return knapp("tema", t.id, `<span class="to"><span>${p[0].bilde}</span><span ${p[1].skygge ? 'class="sk"' : ""}>${(p[0] === p[1] ? t.par()[1][0] : p[1]).bilde}</span></span>${t.navn}`, t.navn); }).join("")}</div></section>
    <section class="valg antall"><h2>Hvor mange kort?</h2><div class="brikker">${PAR.filter(n => n <= maks).map(n => knapp("par", n, rute(n) + `<span class="ant">${n * 2}</span>` + (s[V.tema + "-" + n] ? `<span class="m">${SMAA.stjerne().repeat(s[V.tema + "-" + n])}</span>` : ""), n * 2 + " kort")).join("")}</div></section>
    <div class="bunnrad"><button type="button" class="titt" data-titt aria-pressed="${V.titt}" aria-label="Se kortene først">${OYE}<span>Se kortene først</span></button><button type="button" class="storknapp" id="start">${IK.start}<span>Start</span></button></div></div>`;
  SMAA.tema();
}
const OYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" aria-hidden="true"><path d="M1.500 12Q12 1.500 22.500 12Q12 22.500 1.500 12Z"/><circle cx="12" cy="12" r="4" fill="currentColor"/></svg>';
app.addEventListener("click", e => {
  if (G) return; for (const gr of ["hvem", "tema", "par", "robot"]) { const b = e.target.closest(`[data-${gr}]`); if (b) { V[gr] = /^(par|robot)$/.test(gr) ? +b.dataset[gr] : b.dataset[gr]; LYD.trykk(); si(b.getAttribute("aria-label")); lagreValg(); const y = scrollY; velge(); scrollTo(0, y); const n = app.querySelector(`[data-${gr}="${V[gr]}"]`); if (n) n.focus({ preventScroll: true }); return; } }
  if (e.target.closest("[data-titt]")) { V.titt = !V.titt; LYD.trykk(); si(V.titt ? "Du får se kortene først." : "Kortene er skjult fra start."); lagreValg(); e.target.closest("[data-titt]").setAttribute("aria-pressed", V.titt); } if (e.target.closest("#start")) { LYD.trykk(); if (location.hash === "#spill") rute(); else location.hash = "#spill"; }
});

// ---------- Spille ----------
function begynn() {
  SMAA.lukkFerdig(); const t = temaet(), par = bland(t.par()).slice(0, V.par), robot = V.hvem === "r", folk = robot ? [{ f: FOLK[0], n: 0 }, { f: ROBOT, n: 0, robot: true }] : HVEM[V.hvem].map(i => ({ f: FOLK[i], n: 0, navn: NAVN[i] }));
  const kort = bland(par.flatMap((p, i) => [{ p: i, ...p[0] }, { p: i, ...p[1] }])).map((k, i) => ({ ...k, i, opp: false, tatt: false }));
  G = { t, kort, folk, tur: 0, apne: [], trekk: 0, laas: true, husk: new Map(), runde: {}, robot, nokkel: V.tema + "-" + V.par }; vaaken(true); app.className = "spiller" + (folk.length > 2 ? " mange" : "");
  app.innerHTML = SMAA.topp({ til: "#", navn: "valgene", spill: true, midt: `<div class="folkene" id="folkene"></div>`, tekst: () => (G.folk.length > 1 ? (G.folk[G.tur].robot ? "Nå er det roboten sin tur. " : G.robot ? "Nå er det din tur. " : `${G.folk[G.tur].navn} sin tur. `) : "") + "Snu to kort, og finn to som " + (/^(tall|bokstav|sammen|skygge)$/.test(V.tema) ? "hører sammen." : "er like."), ekstra: SMAA.knapp("hjelp", "Hjelp meg", "", 'id="k-hint"') + SMAA.knapp("igjen", "Begynn på nytt", "", 'id="k-igjen"') })
    + `<div class="bordet" id="bordet">${kort.map(k => `<button type="button" class="vk" data-k="${k.i}" aria-label="Kort ${k.i + 1}"><span class="inni"><span class="s bak">${BAK}</span><span class="s for ${k.skygge ? "skygge" : ""}"></span></span></button>`).join("")}</div>`;
  folkene(); legg(); const runde = G.runde; $("k-hint").onclick = hint; $("k-igjen").onclick = () => { LYD.vekk(); begynn(); };
  if (V.titt) { setTimeout(() => G && G.runde === runde && (kort.forEach(k => vis(k, true)), LYD.vend()), 350); setTimeout(() => { if (G && G.runde === runde) { kort.forEach(k => vis(k, false)); LYD.vend(); G.laas = false; } }, 1700 + V.par * 420); } else G.laas = false;
}
// Kortene så store som det er plass til, og aldri utenfor skjermen
function legg() {
  const b = $("bordet"); if (!b || !G) return; const w = b.clientWidth, h = b.clientHeight, n = G.kort.length; let best = { s: 0 };
  for (let c = 2; c <= n; c++) { const r = Math.ceil(n / c), s = Math.min((w - 8) / (c * 1.1), (h - 12) / (r * 1.22)); const tomt = c * r - n; if (s * (1 - tomt * .012) > best.s) best = { s, c, r }; }
  const k = Math.min(best.s, 190), kw = k, kh = k * 1.12, gx = Math.min(k * .1, 18), W = best.c * (kw + gx) - gx, H = best.r * (kh + gx) - gx;
  b.querySelectorAll(".vk").forEach((e, i) => { const r = Math.floor(i / best.c), c = i % best.c, siste = n - r * best.c < best.c ? (best.c - (n - r * best.c)) * (kw + gx) / 2 : 0; e.style.cssText += `;width:${kw}px;height:${kh}px;left:${(w - W) / 2 + c * (kw + gx) + siste}px;top:${Math.max(0, (h - H) / 2) + r * (kh + gx)}px`; });
}
const el = k => app.querySelector(`.vk[data-k="${k.i}"]`);
function vis(k, opp) { const e = el(k); k.opp = opp; if (opp) { const f = e.querySelector(".for"); if (!f.firstChild) f.innerHTML = k.bilde; e.setAttribute("aria-label", k.navn || "Bilde"); } else e.setAttribute("aria-label", "Kort " + (k.i + 1)); e.classList.toggle("opp", opp); }
function folkene() { $("folkene").innerHTML = G.folk.length > 1 ? G.folk.map((f, i) => `<div class="spiller-k ${i === G.tur ? "tur" : ""}" style="--sf:${FARGE[i]}">${hode(f.f)}<span>${f.n}</span></div>`).join("") : `<div class="spiller-k tur" style="--sf:#9be36d">${hode(FOLK[0])}<span>${G.folk[0].n}/${V.par}</span></div>`; }
app.addEventListener("click", e => { const b = e.target.closest(".vk"); if (b && G && !G.laas && !G.folk[G.tur].robot) snu(G.kort[+b.dataset.k]); });
async function snu(k) {
  if (k.opp || k.tatt || G.apne.length > 1) return; const g = G; LYD.vend(); vis(k, true); if (!k.egen) si(k.navn); g.apne.push(k); husk(k); if (g.apne.length < 2) return;
  g.laas = true; g.trekk++; const [a, b] = g.apne, f = g.folk[g.tur]; await SMAA.vent(520); if (G !== g) return;
  if (a.p === b.p) { f.n++; [a, b].forEach(q => { q.tatt = true; const e = el(q); e.classList.add("par", "jubel"); e.style.setProperty("--sf", g.folk.length > 1 ? FARGE[g.tur] : "#35b85e"); if (g.folk.length > 1) e.insertAdjacentHTML("beforeend", `<span class="hvem-tok">${hode(f.f)}</span>`); g.husk.delete(q.i); }); LYD.riktig(); g.apne = []; folkene(); await SMAA.vent(420); if (G !== g) return; if (g.kort.every(q => q.tatt)) return slutt(); g.laas = false; if (f.robot) robotTur(); return; }
  await SMAA.vent(f.robot ? 1000 : 900 + (a.egen ? 300 : 0)); if (G !== g) return; vis(a, false); vis(b, false); LYD.vend(); g.apne = []; if (g.folk.length > 1) { g.tur = (g.tur + 1) % g.folk.length; folkene(); } await SMAA.vent(260); if (G !== g) return; g.laas = false; if (g.folk[g.tur].robot) robotTur();
}
// Roboten husker bare kort som har vært snudd, og glemmer noen av dem. Den ser aldri kort som ligger.
function husk(k) { if (G.robot && Math.random() < [0, .3, .68, 1][V.robot]) G.husk.set(k.i, k.p); }
async function robotTur() {
  const g = G; g.laas = true; await SMAA.vent(750); if (G !== g) return; if (V.robot === 1 && g.husk.size > 3) g.husk.delete([...g.husk.keys()][0]);
  const ligger = g.kort.filter(k => !k.tatt), kjent = [...g.husk], to = kjent.find(([i, p]) => kjent.some(([j, q]) => j !== i && q === p)), ukjent = bland(ligger.filter(k => !g.husk.has(k.i))); const a = to ? g.kort[to[0]] : ukjent[0] || trekk(ligger); snu(a); await SMAA.vent(950); if (G !== g) return;
  const make = [...g.husk].find(([i, p]) => i !== a.i && p === a.p); snu(make ? g.kort[make[0]] : bland(ligger.filter(k => k !== a && !g.husk.has(k.i)))[0] || ligger.find(k => k !== a));
}
function hint() { if (!G || G.laas || G.folk[G.tur].robot) return; LYD.boble(); const a = G.apne[0] || trekk(G.kort.filter(k => !k.tatt)), b = G.kort.find(k => k !== a && k.p === a.p); G.hjelp = (G.hjelp || 0) + 1; [a, b].forEach(k => { if (k.opp) return; const e = el(k); e.classList.remove("hint"); void e.offsetWidth; e.classList.add("hint"); setTimeout(() => e.classList.remove("hint"), 2200); }); }
async function slutt() {
  const g = G, alene = g.folk.length === 1; LYD[alene ? "hurra" : "fanfare"](); konfetti(); await SMAA.vent(750); if (G !== g) return; let m = 0, rekord = false;
  const knapper = [{ id: "igjen", ikon: "igjen", navn: "Spill igjen", stor: true, gjor: begynn }, { id: "velg", ikon: "hjem", navn: "Velg på nytt", gjor: () => { location.hash = ""; } }];
  const faar = alene ? (g.trekk <= Math.ceil(V.par * 1.75) && !g.hjelp ? 3 : g.trekk <= Math.ceil(V.par * 2.6) ? 2 : 1) : 1, for0 = (L.les().s || {})[g.nokkel] || 0;
  L.endre(o => { o.s = { ...o.s, [g.nokkel]: Math.max(for0, faar) }; if (alene && !g.hjelp) { o.r = o.r || {}; rekord = !!o.r[g.nokkel] && -g.trekk > o.r[g.nokkel]; o.r[g.nokkel] = Math.max(o.r[g.nokkel] || -999, -g.trekk); } });
  if (!for0) m += SMAA.mynt(Math.min(6, Math.ceil(V.par / 3) + 1), "vende", g.nokkel, L); if (alene && faar === 3 && for0 < 3) m += SMAA.mynt(2, "vende", g.nokkel + "-3", L);
  const topp = Math.max(...g.folk.map(f => f.n)), vinnere = g.folk.filter(f => f.n === topp);
  if (window.KONTO && (V.par > 5 || !for0)) KONTO.resultat("vendespill", alene ? `Vendespill, ${g.t.navn}: ${V.par * 2} kort på ${g.trekk} trekk` : `Vendespill, ${g.t.navn}: ${g.folk.map(f => f.n).join(" mot ")} par`, {});
  if (alene) { const n = PAR[PAR.indexOf(V.par) + 1]; if (n && n <= g.t.par().length) knapper.splice(1, 0, { id: "flere", ikon: "pluss", navn: "Flere kort", gjor: () => { V.par = n; lagreValg(); begynn(); } }); return SMAA.ferdig({ tittel: "Du fant alle!", bilde: hel(FOLK[0], "hurra", 150), merker: SMAA.stjerne() + SMAA.stjerne(faar > 1) + SMAA.stjerne(faar > 2), tekst: `${g.trekk} trekk${rekord ? ". Ny rekord!" : ""}`, mynter: m, knapper }); }
  const v = vinnere[0]; SMAA.ferdig({ tittel: vinnere.length > 1 ? "Like mange par!" : g.robot ? (v.robot ? "Roboten fant flest!" : "Du fant flest!") : `${v.navn} fant flest!`, bilde: `<div class="slutt-folk">${g.folk.map(f => `<div class="${f.n === topp ? "vinner" : ""}">${hel(f.f, f.n === topp ? "hurra" : "glad", 110)}${f.n}</div>`).join("")}</div>`, mynter: m, knapper });
}
addEventListener("resize", legg);
function rute() { if (location.hash === "#spill") begynn(); else { SMAA.lukkFerdig(); SMAA.stille(); velge(); } }
addEventListener("hashchange", rute); window.SYNK_NYTT = () => { if (!G) velge(); };
if (location.hash === "#spill") history.replaceState(null, "", location.pathname + location.search); rute();
MOTIV.egne().then(l => { mine = l; if (l.length >= 3 && !G) velge(); });
