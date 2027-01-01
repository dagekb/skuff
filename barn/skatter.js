/* ============================================================
   Skattkammeret: figuren, rommet, klistremerkene, medaljene og de ordentlige premiene.

   Det som er kjøpt, står i skattkisten (SKATT.kjop) med navnet på tingen: «figur:hatt-krone»,
   «rom:sofa», «romvalg:slott» eller «premie:<id>». Et angret kjøp er ikke lenger eid, så
   figuren og rommet vaskes mot kjøpene hver gang de tegnes.
   Klistremerkene kommer av seg selv når det er tjent nok mynter til sammen: aldri tilfeldig
   og aldri for penger, så det ikke ligner på et lykkehjul.
   ============================================================ */
const eide = () => new Set(SKATT.kjop().filter(k => !k.angret).map(k => k.ting));
function minFigur() {
  const f = FIGUR.vask(SKATT.profil().figur), e = eide();
  for (const k of FIGUR.KATEGORIER) { const t = k.ting.find(x => x.id === f[k.id]); if (t.pris && !e.has(`figur:${k.id}-${t.id}`)) f[k.id] = FIGUR.STANDARD[k.id]; }
  return f;
}
const SKATTER = [
  { id: "figur", navn: "Figuren", ikon: "kosedyr" }, { id: "rom", navn: "Rommet", ikon: "hus" }, { id: "klistre", navn: "Klistremerker", ikon: "stjerne" },
  { id: "medaljer", navn: "Medaljer", ikon: "premie" }, { id: "premier", navn: "Premier", ikon: "kino" }
];
VIS.skatter = sub => {
  const s = SKATTER.some(x => x.id === sub) ? sub : "figur";
  return `<h1>Skattkammeret</h1>
    <nav class="skatnav" aria-label="Skattkammeret">${SKATTER.map(x => `<a href="#skatter/${x.id}" ${x.id === s ? 'aria-current="page"' : ""}>${IKON.svg(x.ikon)}<b>${x.id === "klistre" ? '<span class="bred-t">Klistremerker</span><span class="smal-t">Merker</span>' : x.navn}</b>${x.id === "klistre" && klistreVenter() ? `<em>${klistreVenter()}</em>` : ""}</a>`).join("")}</nav>
    <div class="skat-${s}">${SKATVIS[s]()}</div>`;
};
ETTER.skatter = sub => { if (sub === "rom") romDra(); else if (!sub || sub === "figur") { const v = document.querySelector('.katrad [aria-pressed="true"]'); if (v) v.scrollIntoView({ block: "nearest", inline: "center" }); } };
LESE.skatter = sub => ({ figur: "Her kan du bytte klær og farger på figuren din. ", rom: "Dette er rommet ditt. Dra tingene dit du vil. ", klistre: "Her er klistremerkene dine. ", medaljer: "Her er medaljene dine. ", premier: "Her er premiene. " }[sub || "figur"] || "") + `Du har ${SKATT.saldo()} mynter.`;

function forLite(pris) {
  const m = pris - SKATT.saldo();
  PLING.nei(); si(`Du mangler ${m} ${m === 1 ? "mynt" : "mynter"}. Du får mynter når du øver, og når du gjør kortene dine.`);
  melding(`Du mangler ${m} ${m === 1 ? "mynt" : "mynter"}.`);
}
// Kjøper, og gir noen sekunder til å angre.
function kjop(pris, ting, navn, etter, angret) {
  if (SKATT.saldo() < pris) { forLite(pris); return false; }
  const id = SKATT.bruk(pris, ting);
  if (!id) return false;
  etter(); PLING.kjop(); konfetti(); tegn(); si(navn + "! Så fint.");
  melding("Du fikk: " + navn, "Angre", () => { SKATT.angre(id); angret && angret(); PLING.tilbake(); tegn(); });
  return true;
}

/* ---------------- Figuren ---------------- */
const KATIKON = { kropp: "kosedyr", farge: "male", monster: "stjerne", oyne: "oye", munn: "tenner", topp: "haar", harfarge: "tegne", hatt: "lue", briller: "briller", klaer: "klaer", hand: "is", bakgrunn: "tur", dyr: "luftehund" };
let kat = "kropp", prov = null;
const SKATVIS = {
  figur() {
    const f = minFigur(), e = eide(), K = FIGUR.KATEGORIER.find(k => k.id === kat);
    const vist = prov ? { ...f, [prov.kat]: prov.id } : f, pt = prov && FIGUR.KATEGORIER.find(k => k.id === prov.kat).ting.find(t => t.id === prov.id);
    const rute = t => {
      const har = !t.pris || e.has(`figur:${kat}-${t.id}`), paa = f[kat] === t.id;
      const bilde = kat === "dyr" ? (t.id === "ingen" ? "" : `<svg viewBox="-30 -56 66 62" aria-hidden="true">${FIGUR.dyrSvg(t.id)}</svg>`)
        : kat === "bakgrunn" ? FIGUR.svg({ ...f, bakgrunn: t.id, dyr: "ingen", hand: "ingen" }, { ro: true })
        : FIGUR.svg({ ...f, bakgrunn: "ingen", dyr: "ingen", hand: kat === "hand" ? t.id : "ingen", ...(["topp", "harfarge"].includes(kat) ? { hatt: "ingen" } : {}), ...(kat === "oyne" ? { briller: "ingen" } : {}), ...(kat === "harfarge" && ["ingen", "antenner", "horn", "gevir", "spire", "slofe"].includes(f.topp) ? { topp: "lugg" } : {}), [kat]: t.id }, { ro: true, utsnitt: K.utsnitt });
      return `<button type="button" class="vare ${paa ? "paa" : ""} ${har ? "har" : ""} ${prov && prov.id === t.id && prov.kat === kat ? "prov" : ""}" data-a="figvelg" data-id="${t.id}" aria-label="${t.navn}${har ? (paa ? ", har på" : "") : `, ${t.pris} mynter`}"><span class="vare-b">${bilde || '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="4"/><path d="M18 46L46 18" stroke="currentColor" stroke-width="4"/></svg>'}</span><b>${t.navn}</b><span class="vare-p">${paa ? strek("hake", 22) : har ? "Min" : mynt(t.pris)}</span></button>`;
    };
    return `<div class="figside"><div class="figvis"><div class="scene ${vist.bakgrunn === "ingen" ? "tom" : ""}" data-a="figkile">${FIGUR.svg(vist, { uttrykk: prov ? "hurra" : "vink" })}</div>
      <div class="kjopslinje">${prov ? `<button type="button" class="knapp ${SKATT.saldo() < pt.pris ? "svak" : "gronn"}" data-a="figkjop">Kjøp ${mynt(pt.pris)}</button><button type="button" class="rund" data-a="figangre" aria-label="Nei takk">${strek("kryss", 26)}</button>` : `<button type="button" class="knapp gul" data-a="figbland">Bland!</button>`}</div></div>
      <div class="figvalg"><div class="katrad">${FIGUR.KATEGORIER.map(k => `<button type="button" data-a="figkat" data-id="${k.id}" aria-pressed="${k.id === kat}">${IKON.svg(KATIKON[k.id])}<b>${k.navn}</b></button>`).join("")}</div><div class="varer">${K.ting.map(rute).join("")}</div></div></div>`;
  },
  rom() { return romVis(); }, klistre() { return klistreVis(); }, medaljer() { return medaljeVis(); }, premier() { return premieVis(); }
};
const settFigur = ny => SKATT.settProfil({ figur: { ...minFigur(), ...ny } });
HANDLING.figkat = k => { kat = k.dataset.id; prov = null; PLING.trykk(); si(FIGUR.KATEGORIER.find(x => x.id === kat).navn); const p = document.querySelector(".katrad").scrollLeft; tegn(); const r = document.querySelector(".katrad"); r.scrollLeft = p; r.querySelector('[aria-pressed="true"]').scrollIntoView({ block: "nearest", inline: "nearest" }); };
const beholdRull = f => { const r = document.querySelector(".katrad"), p = r ? r.scrollLeft : 0, y = scrollY; f(); const n = document.querySelector(".katrad"); if (n) n.scrollLeft = p; scrollTo(0, y); };
HANDLING.figvelg = k => {
  const t = FIGUR.KATEGORIER.find(x => x.id === kat).ting.find(x => x.id === k.dataset.id), har = !t.pris || eide().has(`figur:${kat}-${t.id}`);
  if (har) { prov = null; settFigur({ [kat]: t.id }); PLING.plopp(); si(t.navn); } else { prov = { kat, id: t.id }; PLING.trykk(); si(`${t.navn}. ${t.pris} mynter.`); }
  beholdRull(tegn);
};
HANDLING.figangre = () => { prov = null; beholdRull(tegn); };
HANDLING.figkjop = () => {
  const { kat: k, id } = prov, t = FIGUR.KATEGORIER.find(x => x.id === k).ting.find(x => x.id === id), forrige = minFigur()[k];
  if (SKATT.saldo() < t.pris) { forLite(t.pris); return; }
  prov = null;
  beholdRull(() => kjop(t.pris, `figur:${k}-${id}`, t.navn, () => SKATT.settProfil({ figur: { ...minFigur(), [k]: id } }), () => SKATT.settProfil({ figur: { ...minFigur(), [k]: forrige } })));
};
HANDLING.figbland = () => {
  const e = eide(), ny = {};
  for (const k of FIGUR.KATEGORIER) { const har = k.ting.filter(t => !t.pris || e.has(`figur:${k.id}-${t.id}`)); ny[k.id] = har[Math.floor(Math.random() * har.length)].id; }
  settFigur(ny); PLING.plopp(); beholdRull(tegn);
};
HANDLING.figkile = k => { if (prov) return; k.innerHTML = FIGUR.svg(minFigur(), { uttrykk: "hurra" }); PLING.plopp(); setTimeout(() => { if (k.isConnected) k.innerHTML = FIGUR.svg(minFigur(), { uttrykk: "vink" }); }, 1600); };

/* ---------------- Rommet ---------------- */
let romFane = "mine", romValgt = "", romProv = "";
const romTing = () => {   // tingene som står i rommet, bakerst først
  const e = eide(), d = data().ting, ut = [];
  for (const id of Object.keys(d)) { const o = d[id]; if (TING.finnes(id) && erObj(o) && !o.borte && e.has("rom:" + id)) ut.push({ id, x: klem(+o.x || 500, 0, 1000), y: klem(+o.y || 500, 30, 615), str: klem(+o.str || 1, .5, 1.800), snu: !!o.snu, sted: TING.finn(id).sted }); }
  const f = erObj(d.figur) ? d.figur : {};
  ut.push({ id: "figur", x: klem(+f.x || 760, 0, 1000), y: klem(+f.y || 560, 120, 615), str: klem(+f.str || 1, .5, 1.800), snu: !!f.snu, sted: "gulv" });
  const lag = { teppe: 0, vegg: 1, gulv: 2 };
  return ut.sort((a, b) => lag[a.sted] - lag[b.sted] || a.y - b.y);
};
const romNaa = () => { const o = data().rom.valgt, id = erObj(o) ? o.id : ""; const r = TING.finnRom(id); return !r.pris || eide().has("romvalg:" + r.id) ? r : TING.ROM[0]; };
const romMaal = t => { const x = t.id === "figur" ? { b: 200, h: 240, s: 1.150 } : TING.finn(t.id); return { b: x.b, h: x.h, s: x.s * t.str }; };
function romTf(t) { const m = romMaal(t); return `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) scale(${(t.snu ? -1 : 1) * m.s} ${m.s}) translate(${-m.b / 2} ${-m.h})`; }
function romVis() {
  const e = eide(), rom = romProv ? TING.finnRom(romProv) : romNaa(), ting = romTing(), inne = new Set(ting.map(t => t.id)), v = ting.find(t => t.id === romValgt);
  if (!v) romValgt = "";
  const mine = TING.LISTE.filter(t => e.has("rom:" + t.id)), ute = mine.filter(t => !inne.has(t.id));
  const tegnTing = t => `<g class="rting ${t.id === romValgt ? "valgt" : ""}" data-ting="${t.id}" transform="${romTf(t)}">${t.id === romValgt ? `<rect x="-6" y="-6" width="${romMaal(t).b + 12}" height="${romMaal(t).h + 12}" rx="8" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width="${4 / romMaal(t).s}" stroke-dasharray="${10 / romMaal(t).s} ${8 / romMaal(t).s}"/>` : `<rect width="${romMaal(t).b}" height="${romMaal(t).h}" fill="transparent"/>`}${t.id === "figur" ? FIGUR.svg({ ...minFigur(), bakgrunn: "ingen" }, { storrelse: 200 }).replace("<svg ", '<svg height="240" ') : TING.del(t.id)}</g>`;
  const liste = romFane === "mine" ? ute.map(t => `<button type="button" class="vare har" data-a="rominn" data-id="${t.id}" aria-label="Sett inn ${t.navn}"><span class="vare-b">${TING.svg(t.id)}</span><b>${t.navn}</b><span class="vare-p">${strek("opp", 22)}</span></button>`).join("") || `<p class="tomt">${mine.length ? "Alle tingene dine er i rommet." : "Du har ingen ting ennå. Se i butikken!"}</p>`
    : romFane === "butikk" ? TING.LISTE.filter(t => !e.has("rom:" + t.id)).sort((a, b) => a.pris - b.pris).map(t => `<button type="button" class="vare" data-a="romkjop" data-id="${t.id}" aria-label="${t.navn}, ${t.pris} mynter"><span class="vare-b">${TING.svg(t.id)}</span><b>${t.navn}</b><span class="vare-p">${mynt(t.pris)}</span></button>`).join("") || `<p class="tomt">Du har kjøpt alt! Wow!</p>`
    : TING.ROM.map(r => { const har = !r.pris || e.has("romvalg:" + r.id), paa = romNaa().id === r.id; return `<button type="button" class="vare romvare ${har ? "har" : ""} ${paa ? "paa" : ""} ${romProv === r.id ? "prov" : ""}" data-a="rombytt" data-id="${r.id}" aria-label="${r.navn}${har ? "" : `, ${r.pris} mynter`}"><span class="vare-b"><svg viewBox="0 0 1000 620" aria-hidden="true">${r.svg.replace(/id="r/g, 'id="l-r').replace(/#r([vr])\)/g, "#l-r$1)")}</svg></span><b>${r.navn}</b><span class="vare-p">${paa ? strek("hake", 22) : har ? "Min" : mynt(r.pris)}</span></button>`; }).join("");
  return `<div class="romboks"><svg viewBox="0 0 1000 620" class="rommet" id="rommet" role="img" aria-label="Rommet ditt">${rom.svg}${ting.map(tegnTing).join("")}</svg></div>
    <div class="romknapper">${romProv ? `<button type="button" class="knapp ${SKATT.saldo() < rom.pris ? "svak" : "gronn"}" data-a="romvalgkjop">Kjøp ${mynt(rom.pris)}</button><button type="button" class="rund" data-a="romprovslutt" aria-label="Nei takk">${strek("kryss", 26)}</button>`
      : v ? `<button type="button" class="rund stor" data-a="romstr" data-n="1.15" aria-label="Større">${strek("pluss", 28)}</button><button type="button" class="rund stor" data-a="romstr" data-n="0.87" aria-label="Mindre">${strek("minus", 28)}</button><button type="button" class="rund stor" data-a="romsnu" aria-label="Snu">${strek("snu", 28)}</button>${v.id === "figur" ? "" : `<button type="button" class="knapp hvit" data-a="romut">Legg bort</button>`}`
      : `<p class="tomt">Dra tingene dit du vil.</p>`}</div>
    <div class="romfaner" role="tablist">${[["mine", "Mine ting" + (ute.length ? ` (${ute.length})` : "")], ["butikk", "Butikk"], ["rommene", "Rom"]].map(([id, n]) => `<button type="button" role="tab" data-a="romfane" data-id="${id}" aria-selected="${id === romFane}">${n}</button>`).join("")}</div>
    <div class="varer">${liste}</div>`;
}
const settTing = (id, nytt) => { const t = romTing().find(x => x.id === id) || {}; endre(d => { d.ting[id] = merk({ x: t.x, y: t.y, str: t.str, snu: t.snu, ...nytt }); }); };
const nyPlass = id => { const s = TING.finn(id).sted, n = romTing().length; return s === "vegg" ? { x: 200 + n * 137 % 600, y: 250 } : s === "teppe" ? { x: 500, y: 570 } : { x: 160 + n * 173 % 560, y: 500 + n * 37 % 80 }; };
const beholdY = f => { const y = scrollY; f(); scrollTo(0, y); };
HANDLING.romfane = k => { romFane = k.dataset.id; romProv = ""; PLING.trykk(); beholdY(tegn); };
HANDLING.rominn = k => { const id = k.dataset.id; endre(d => { d.ting[id] = merk({ ...nyPlass(id), str: 1, snu: false }); }); romValgt = id; PLING.plopp(); si(TING.finn(id).navn); beholdY(tegn); };
HANDLING.romkjop = k => {
  const t = TING.finn(k.dataset.id);
  if (SKATT.saldo() < t.pris) { si(`${t.navn}. ${t.pris} mynter.`); forLite(t.pris); return; }
  si(`${t.navn}. ${t.pris} mynter. Vil du kjøpe?`);
  boks(`<div class="kjopboks"><div class="kb-b">${TING.svg(t.id)}</div><h2>${t.navn}</h2><div class="rad"><button type="button" class="knapp hvit" data-svar="nei">Nei</button><button type="button" class="knapp gronn" data-svar="ja">Kjøp ${mynt(t.pris)}</button></div></div>`,
    sv => { if (sv === "ja") beholdY(() => kjop(t.pris, "rom:" + t.id, t.navn, () => { endre(d => { d.ting[t.id] = merk({ ...nyPlass(t.id), str: 1, snu: false }); }); romValgt = t.id; })); }, "smal");
};
HANDLING.rombytt = k => { const r = TING.finnRom(k.dataset.id); si(r.navn); if (!r.pris || eide().has("romvalg:" + r.id)) { romProv = ""; endre(d => { d.rom.valgt = merk({ id: r.id }); }); PLING.plopp(); } else { romProv = r.id; PLING.trykk(); } beholdY(tegn); };
HANDLING.romprovslutt = () => { romProv = ""; beholdY(tegn); };
HANDLING.romvalgkjop = () => { const r = TING.finnRom(romProv), forrige = romNaa().id; if (SKATT.saldo() < r.pris) { forLite(r.pris); return; } romProv = ""; beholdY(() => kjop(r.pris, "romvalg:" + r.id, r.navn, () => endre(d => { d.rom.valgt = merk({ id: r.id }); }), () => endre(d => { d.rom.valgt = merk({ id: forrige }); }))); };
HANDLING.romstr = k => { const t = romTing().find(x => x.id === romValgt); if (t) { settTing(t.id, { str: klem(t.str * +k.dataset.n, .5, 1.800) }); PLING.trykk(); beholdY(tegn); } };
HANDLING.romsnu = () => { const t = romTing().find(x => x.id === romValgt); if (t) { settTing(t.id, { snu: !t.snu }); PLING.trykk(); beholdY(tegn); } };
HANDLING.romut = () => { if (romValgt && romValgt !== "figur") { settTing(romValgt, { borte: true }); romValgt = ""; PLING.tilbake(); beholdY(tegn); } };
let romGrep = null;
function romDra() {
  const s = $("rommet"); if (!s) return;
  const pkt = e => { const m = s.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
  s.addEventListener("pointerdown", e => {
    if (romGrep) return;
    const el = e.target.closest("[data-ting]");
    if (!el) { if (romValgt) { romValgt = ""; beholdY(tegn); } return; }
    const t = romTing().find(x => x.id === el.dataset.ting), [x, y] = pkt(e);
    romGrep = { t, el, dx: t.x - x, dy: t.y - y, flyttet: false, pid: e.pointerId };
    try { s.setPointerCapture(e.pointerId); } catch (x) {}
    e.preventDefault();
  });
  s.addEventListener("pointermove", e => {
    if (!romGrep || e.pointerId !== romGrep.pid) return;
    const [x, y] = pkt(e), g = romGrep, nx = klem(x + g.dx, 10, 990), ny = klem(y + g.dy, 60, 615);
    if (!g.flyttet && Math.hypot(nx - g.t.x, ny - g.t.y) < 8) return;
    if (!g.flyttet) { g.flyttet = true; if (g.t.sted === "gulv") s.appendChild(g.el); g.el.classList.add("drar"); PLING.plopp(); }
    g.t.x = nx; g.t.y = ny; g.el.setAttribute("transform", romTf(g.t));
  });
  const slipp = e => {
    if (!romGrep || e.pointerId !== romGrep.pid) return;
    const g = romGrep; romGrep = null; romValgt = g.t.id;
    if (g.flyttet) { settTing(g.t.id, { x: Math.round(g.t.x), y: Math.round(g.t.y) }); PLING.trykk(); }
    else if (g.t.id === "figur") { PLING.plopp(); si("Hei!"); } else si(TING.finn(g.t.id).navn);
    beholdY(tegn);
  };
  s.addEventListener("pointerup", slipp); s.addEventListener("pointercancel", slipp);
}

/* ---------------- Klistremerkene ---------------- */
// [id, ord, hvor tegningen kommer fra]. Ordene er enkle, så albumet også er leseøving.
const KLISTRE = [
  { navn: "Dyr", m: [["katt", "katt", "d:katt"], ["hund", "hund", "d:hund"], ["fugl", "fugl", "d:fugl"], ["kanin", "kanin", "d:kanin"], ["ugle", "ugle", "d:ugle"], ["bie", "bie", "d:bie"], ["snegl", "snegl", "d:snegl"], ["fisk", "fisk", "d:fisk"]] },
  { navn: "Mat", m: [["eple", "eple", "i:frukt"], ["is", "is", "i:is"], ["pizza", "pizza", "i:pizza"], ["brod", "brød", "i:kveldsmat"], ["muffins", "muffins", "i:bake"], ["vann", "vann", "i:drikke"], ["grot", "grøt", "i:frokost"], ["popkorn", "popkorn", "i:film"]] },
  { navn: "Fart", m: [["bil", "bil", "i:bil"], ["buss", "buss", "i:buss"], ["tog", "tog", "i:tog"], ["fly", "fly", "i:fly"], ["baat", "båt", "i:baat"], ["sykkel", "sykkel", "i:sykkel"], ["rakett", "rakett", "t:romrakett"], ["ski", "ski", "i:ski"]] },
  { navn: "Ute", m: [["sol", "sol", "e:sol"], ["regn", "regn", "e:regn"], ["fjell", "fjell", "i:tur"], ["blomst", "blomst", "t:solsikke"], ["sno", "snø", "i:snomann"], ["ball", "ball", "t:ball"], ["sopp", "sopp", "t:skammel"], ["telt", "telt", "i:natt"]] },
  { navn: "Fest", m: [["kake", "kake", "i:bursdag"], ["gave", "gave", "i:gave"], ["tre", "juletre", "i:jul"], ["egg", "egg", "i:paske"], ["flagg", "flagg", "i:flagg"], ["ballong", "ballong", "t:ballonger"], ["gresskar", "gresskar", "i:halloween"], ["pokal", "pokal", "i:premie"]] },
  { navn: "Eventyr", m: [["dino", "dino", "d:dino"], ["spokelse", "spøkelse", "d:spokelse"], ["robot", "robot", "d:robot"], ["skatt", "skatt", "t:skattekiste"], ["enhjorning", "enhjørning", "d:enhjorning"], ["hval", "hval", "i:puste"], ["stjerne", "stjerne", "i:stjerne"], ["maane", "måne", "e:maane"]] }
];
const EKSTRATEGN = {
  sol: `<g stroke="#1d1a2f" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round">${Array.from({ length: 10 }, (_, i) => `<path d="M32 9L36.500 1H27.500Z" transform="rotate(${i * 36} 32 32)" fill="#ff9f45"/>`).join("")}<circle cx="32" cy="32" r="19" fill="#ffd23f"/><circle cx="26" cy="29" r="2.200" fill="#1d1a2f" stroke="none"/><circle cx="38" cy="29" r="2.200" fill="#1d1a2f" stroke="none"/><path d="M25 36Q32 43 39 36" fill="none"/></g>`,
  regn: `<g stroke="#1d1a2f" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round"><path d="M16 38C2 38 2 20 16 20C18 6 42 4 48 16C62 12 68 34 52 38Z" fill="#dfe8f5"/>${[[18, 45], [30, 48], [42, 45], [24, 55], [37, 57]].map(([x, y]) => `<path d="M${x} ${y}q4 5 0 7q-4 -2 0 -7Z" fill="#5ab0ff" stroke-width="2"/>`).join("")}</g>`,
  maane: `<g stroke="#1d1a2f" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round"><path d="M42 6A27 27 0 1 0 59 41A22 22 0 1 1 42 6Z" fill="#ffe08a"/><circle cx="21" cy="34" r="2.200" fill="#1d1a2f" stroke="none"/><path d="M22 43Q27 46 31 43" fill="none"/><path d="M50 16L52 22L58 24L52 26L50 32L48 26L42 24L48 22Z" fill="#fff3a8" stroke-width="2"/></g>`
};
function klistreTegn(kilde) {
  const [t, id] = kilde.split(":");
  if (t === "d") return ["-32 -56 68 64", FIGUR.dyrSvg(id)];
  if (t === "t") { const x = TING.finn(id), s = Math.max(x.b, x.h); return [`${(x.b - s) / 2} ${(x.h - s) / 2} ${s} ${s}`, TING.del(id)]; }
  return ["0 0 64 64", t === "e" ? EKSTRATEGN[id] : IKON.del(id)];
}
// Klistremerket tegnes to ganger: først med tykk hvit kant, så selve tegningen.
function klistreSvg(kilde, hemmelig) {
  const [vb, d] = klistreTegn(kilde), [x, y, b, h] = vb.split(" ").map(Number), m = b * .1;
  return `<svg viewBox="${x - m} ${y - m} ${b + 2 * m} ${h + 2 * m}" class="${hemmelig ? "kl-hemmelig" : "kl-merke"}" style="--k:${(b * .17).toFixed(1)}px" aria-hidden="true">${hemmelig ? d : `<g class="kl-kant">${d}</g>${d}`}</svg>`;
}
const ALLEKL = KLISTRE.flatMap(s => s.m.map(m => m[0]));
// Hvert nytt merke koster litt mer enn det forrige: 6, 13, 20 … til sammen ca. 1 100 mynter for hele albumet.
const klGrense = i => Math.round(6 * (i + 1) + .35 * (i + 1) * (i + 1));
const klAntall = () => { const t = SKATT.tjent(); let n = 0; while (n < ALLEKL.length && klGrense(n) <= t) n++; return n; };
// Rekkefølgen går på tvers av sidene, så alle sidene begynner å fylles.
const KLREKKE = Array.from({ length: 48 }, (_, i) => KLISTRE[i % 6].m[Math.floor(i / 6)][0]);
const klistreVenter = () => { const a = data().apnet; return KLREKKE.slice(0, klAntall()).filter(id => !a[id]).length; };
function klistreVis() {
  const n = klAntall(), har = new Set(KLREKKE.slice(0, n)), a = data().apnet, venter = KLREKKE.slice(0, n).filter(id => !a[id]);
  const neste = n < 48 ? klGrense(n) - SKATT.tjent() : 0, forrige = n ? klGrense(n - 1) : 0, andel = n < 48 ? klem((SKATT.tjent() - forrige) / (klGrense(n) - forrige), 0, 1) : 1;
  return `<div class="kltopp">${venter.length ? `<button type="button" class="pakke" data-a="klapne"><span>${IKON.svg("gave")}</span><b>${venter.length === 1 ? "Et nytt klistremerke!" : venter.length + " nye klistremerker!"}</b><small>Trykk for å åpne</small></button>`
    : `<div class="klneste"><b>${n < 48 ? `${neste} ${neste === 1 ? "mynt" : "mynter"} til neste merke` : "Du har alle merkene!"}</b><span class="maaler"><i style="width:${Math.round(andel * 100)}%"></i></span></div>`}</div>
    <div class="album">${KLISTRE.map((s, i) => `<section class="klside" style="--c:${PASTELL[i]}"><h2>${s.navn} <small>${s.m.filter(m => har.has(m[0]) && a[m[0]]).length}/8</small></h2><div class="klrad">${s.m.map(([id, ord, kilde]) => har.has(id) && a[id] ? `<button type="button" class="kl" data-a="klse" data-id="${id}" aria-label="${ord}">${klistreSvg(kilde)}<b>${ord}</b></button>` : `<span class="kl tom">${klistreSvg(kilde, true)}<b>?</b></span>`).join("")}</div></section>`).join("")}</div>`;
}
const finnKl = id => KLISTRE.flatMap(s => s.m).find(m => m[0] === id);
HANDLING.klapne = () => {
  const a = data().apnet, id = KLREKKE.slice(0, klAntall()).find(x => !a[x]); if (!id) return;
  const [, ord, kilde] = finnKl(id);
  endre(d => { d.apnet[id] = 1; });
  PLING.hurra(); konfetti(); tegn();
  boks(`<div class="klstor nytt">${klistreSvg(kilde)}<h2>${ord}</h2><button type="button" class="knapp" data-svar="ok">Sett i boka</button></div>`, null, "smal");
  si("Et nytt klistremerke: " + ord);
};
HANDLING.klse = k => { const [, ord, kilde] = finnKl(k.dataset.id); PLING.plopp(); si(ord); boks(`<div class="klstor">${klistreSvg(kilde)}<h2>${ord}</h2><div class="rad">${lesKnapp(ord)}<button type="button" class="knapp" data-svar="ok">Ferdig</button></div></div>`, null, "smal"); };

/* ---------------- Medaljene ---------------- */
// Navnene på kildene bestemmes av de andre spillene, så de kjennes igjen på et ord i navnet.
const KILDER = [["reise", /reise|stjerne/i, "Stjernereisen", "stjerne"], ["skrive", /skriv/i, "Skriveboka", "skrive"], ["tegne", /tegn/i, "Tegnebrettet", "tegne"], ["piano", /piano/i, "Pianoboka", "musikk"], ["gitar", /gitar/i, "Gitarboka", "musikk"], ["floyte", /fl(ø|oe?)yte/i, "Fløyteboka", "musikk"], ["pusle", /pusle/i, "Puslespill", "pusle"], ["flagg", /flagg/i, "Flagg", "flaggspill"], ["matte", /matte/i, "Mattestykker", "matte"], ["reven", /^reven/i, "Hjelp reven hjem", "rev"], ["vende", /^vende/i, "Vendespill", "vende"], ["isbutikk", /^isbutikk/i, "Isbutikken", "is"], ["let", /^let/i, "Let i bildet", "oye"], ["mindag", /mindag/i, "Min dag", "staaopp"], ["voksen", /voksen/i, "Fra en voksen", "familie"]];
function tjentFra(id) { const re = KILDER.find(k => k[0] === id)[1]; return Object.entries(SKATT.kilder()).reduce((s, [k, n]) => s + (re.test(k) ? n : 0), 0); }
const MEDALJER = [
  ["reise", "Stjernereisen", "i:stjerne", [20, 100, 300], () => tjentFra("reise"), "mynter fra Stjernereisen"],
  ["skrive", "Skriveboka", "i:skrive", [20, 100, 300], () => tjentFra("skrive"), "mynter fra Skriveboka"],
  ["tegne", "Tegnebrettet", "i:tegne", [10, 50, 150], () => tjentFra("tegne"), "mynter fra Tegnebrettet"],
  ["piano", "Piano", "t:piano", [20, 100, 300], () => tjentFra("piano"), "mynter fra Pianoboka"],
  ["gitar", "Gitar", "t:gitar", [20, 100, 300], () => tjentFra("gitar"), "mynter fra Gitarboka"],
  ["floyte", "Fløyte", "i:musikk", [20, 100, 300], () => tjentFra("floyte"), "mynter fra Fløyteboka"],
  ["pusle", "Puslespill", "i:pusle", [20, 100, 300], () => tjentFra("pusle"), "mynter fra Puslespill"],
  ["flagg", "Flagg", "i:flaggspill", [15, 60, 140], () => tjentFra("flagg"), "mynter fra Flagg"],
  ["matte", "Matte", "i:matte", [15, 60, 140], () => tjentFra("matte"), "mynter fra Mattestykker"],
  ["reven", "Reven", "i:rev", [20, 80, 200], () => tjentFra("reven"), "mynter fra Hjelp reven hjem"],
  ["vende", "Vendespill", "i:vende", [15, 60, 150], () => tjentFra("vende"), "mynter fra Vendespill"],
  ["isbutikk", "Isbutikken", "i:is", [10, 40, 100], () => tjentFra("isbutikk"), "mynter fra Isbutikken"],
  ["let", "Skarpe øyne", "i:oye", [10, 40, 100], () => tjentFra("let"), "mynter fra Let i bildet"],
  ["rekke", "Dager på rad", "e:sol", [3, 7, 30], () => Math.max(tall("rekke"), SKATT.dager()), "dager på rad"],
  ["hele", "Raketten fram", "t:romrakett", [1, 10, 50], () => antallI(data().hele), "hele dager med kort"],
  ["tann", "Tannpuss", "i:tenner", [5, 30, 100], () => tall("tann"), "ganger med tannpuss-klokka"],
  ["rydde", "Rydding", "i:rydde", [3, 15, 50], () => tall("rydde"), "runder rydde-racer"],
  ["klaer", "Påkledning", "i:klaer", [3, 15, 50], () => tall("klaer"), "kappløp med skilpadda"],
  ["ro", "Rolig pust", "i:puste", [2, 10, 40], () => tall("pust") + tall("fem"), "rolige stunder"],
  ["klistre", "Samler", "i:gave", [8, 24, 48], () => antallI(data().apnet), "klistremerker"],
  ["figur", "Kledd ut", "i:lue", [3, 10, 30], () => [...eide()].filter(t => t.startsWith("figur:")).length, "ting til figuren"],
  ["rom", "Innredet", "i:hus", [3, 10, 30], () => [...eide()].filter(t => t.startsWith("rom:")).length, "ting til rommet"],
  ["tjent", "Mynter", "t:skattekiste", [50, 300, 1000], () => SKATT.tjent(), "mynter til sammen"]
];
const METALL = [["#d8d9e6", "#c3c5d8", "#a7a9bf"], ["#e0a06a", "#d0854a", "#a55f2b"], ["#e6ebf5", "#c9d2e4", "#8d99b3"], ["#ffe27a", "#ffc83d", "#d99a00"]];
const NIVANAVN = ["", "Bronse", "Sølv", "Gull"];
const niva = m => { const v = m[4](); return m[3].filter(k => v >= k).length; };
function medaljeSvg(m, n) {
  const [a, b, c] = METALL[n], [vb, d] = klistreTegn(m[2]);
  return `<svg viewBox="0 0 120 150" aria-hidden="true"><g stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round"><path d="M34 4H60L74 58H48Z" fill="${n ? "#ff4f3b" : "#c9cadb"}"/><path d="M86 4H60L46 58H72Z" fill="${n ? "#5ab0ff" : "#dcdde9"}"/><circle cx="60" cy="96" r="48" fill="${b}"/><circle cx="60" cy="96" r="37" fill="${a}" stroke="${c}" stroke-width="3"/></g>${n ? '<path d="M27 84A36 36 0 0 1 52 60" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>' : ""}<svg x="36" y="72" width="48" height="48" viewBox="${vb}" class="${n ? "" : "med-graa"}">${d}</svg></svg>`;
}
function medaljeVis() {
  return `<div class="medaljer">${MEDALJER.map(m => {
    const v = m[4](), n = niva(m), maal = m[3][Math.min(n, 2)];
    return `<button type="button" class="med n${n}" data-si="${m[1]}. ${n ? NIVANAVN[n] + ". " : ""}${n < 3 ? `${v} av ${maal} ${m[5]}.` : "Du har gull!"}" aria-label="${m[1]}">${medaljeSvg(m, n)}<b>${m[1]}</b><span class="med-n">${NIVANAVN[n] || "&nbsp;"}</span><span class="maaler"><i style="width:${Math.round(Math.min(1, v / maal) * 100)}%"></i></span><small>${n < 3 ? `${v} av ${maal}` : "Ferdig!"}</small></button>`;
  }).join("")}</div>`;
}
// Nye medaljer feires én gang. Nivået lagres som tall som øker, så det følger med til de andre enhetene.
function sjekkMedaljer() {
  if (SKATT.dager() > tall("rekke")) endre(d => { d.tall.rekke = SKATT.dager(); });
  if (lag || $("boks").open || drar || romGrep || $("melding").classList.contains("paa") || fane === "voksne" || !navnet()) return;
  const nye = MEDALJER.filter(m => niva(m) > tall("m-" + m[0]));
  if (!nye.length) return;
  endre(d => { for (const m of nye) d.tall["m-" + m[0]] = niva(m); });
  const en = nye.length === 1, vis = nye.slice(0, 4);
  PLING.hurra(); konfetti(); si(en ? `Du fikk en medalje! ${nye[0][1]}. ${NIVANAVN[niva(nye[0])]}.` : `Du fikk ${nye.length} medaljer! ${vis.map(m => m[1]).join(". ")}.`);
  boks(`<div class="klstor nytt med-stor"><h2>${en ? "Ny medalje!" : nye.length + " nye medaljer!"}</h2><div class="medrad n${vis.length}">${vis.map(m => `<div>${medaljeSvg(m, niva(m))}<b>${m[1]}</b><small>${NIVANAVN[niva(m)]}</small></div>`).join("")}</div><button type="button" class="knapp" data-svar="ok">Hurra!</button></div>`, null, "smal");
}

/* ---------------- Ordentlige premier ---------------- */
const premieListe = () => levende(data().premier).map(p => ({ id: p.id, tekst: String(p.tekst || "").slice(0, 60), ikon: IKON.finnes(p.ikon) ? p.ikon : "stjerne", pris: klem(Math.round(+p.pris || 0), 1, 5000) })).filter(p => p.tekst).sort((a, b) => a.pris - b.pris || (a.tekst < b.tekst ? -1 : 1));
const bestillinger = () => levende(data().bestilt).map(b => ({ id: b.id, tekst: String(b.tekst || "").slice(0, 60), ikon: IKON.finnes(b.ikon) ? b.ikon : "stjerne", pris: +b.pris || 0, kjop: b.kjop, t: +b.t || 0, status: ["venter", "ja", "delt", "nei"].includes(b.status) ? b.status : "venter" })).sort((a, b) => b.t - a.t);
function premieVis() {
  const alle = premieListe(), best = bestillinger().filter(b => b.status === "venter" || b.status === "ja"), saldo = SKATT.saldo();
  return `${best.length ? `<h2 class="linje">Bestilt</h2><div class="billetter">${best.map(b => `<div class="billett ${b.status}" data-si="${esc(b.tekst)}. ${b.status === "ja" ? "En voksen har sagt ja!" : "Venter på en voksen."}"><span class="bi">${IKON.svg(b.ikon)}</span><span><b>${esc(b.tekst)}</b><small>${b.status === "ja" ? "Ja! Det er en avtale." : "Venter på en voksen"}</small></span><i>${b.status === "ja" ? strek("hake", 30) : strek("klokke", 30)}</i></div>`).join("")}</div>` : ""}
    <h2 class="linje">Premier</h2>${alle.length ? `<div class="premier">${alle.map(p => {
      const nok = saldo >= p.pris;
      return `<div class="premie ${nok ? "nok" : ""}"><button type="button" class="pr-b" data-si="${esc(p.tekst)}. ${p.pris} mynter.">${IKON.svg(p.ikon)}</button><b>${esc(p.tekst)}</b><span class="maaler"><i style="width:${Math.min(100, Math.round(saldo / p.pris * 100))}%"></i></span><button type="button" class="knapp ${nok ? "gronn" : "svak"}" data-a="bestill" data-id="${esc(p.id)}">${nok ? "Vil ha!" : ""} ${mynt(p.pris)}</button></div>`;
    }).join("")}</div>` : `<div class="tomt stort">${FIGUR.svg(minFigur(), { uttrykk: "tenker", storrelse: 150 })}<p>Her kommer premiene.<br>Finn på noen sammen med en voksen!</p></div>`}`;
}
HANDLING.bestill = k => {
  const p = premieListe().find(x => x.id === k.dataset.id); if (!p) return;
  if (SKATT.saldo() < p.pris) { forLite(p.pris); return; }
  si(`${p.tekst}. ${p.pris} mynter. Vil du bestille?`);
  boks(`<div class="kjopboks"><div class="kb-b">${IKON.svg(p.ikon)}</div><h2>${esc(p.tekst)}</h2><p>Vil du bruke ${mynt(p.pris)}?</p><div class="rad"><button type="button" class="knapp hvit" data-svar="nei">Nei</button><button type="button" class="knapp gronn" data-svar="ja">Ja!</button></div></div>`, sv => {
    if (sv !== "ja") return;
    const kj = SKATT.bruk(p.pris, "premie:" + p.id); if (!kj) return;
    const id = nyId();
    endre(d => { d.bestilt[id] = merk({ tekst: p.tekst, ikon: p.ikon, pris: p.pris, kjop: kj, t: Date.now(), status: "venter" }); });
    PLING.kjop(); konfetti(); tegn(); si("Bestilt! Vis det til en voksen."); melding("Bestilt! Vis det til en voksen.");
  }, "smal");
};
