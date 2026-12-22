// Skriv selv (brev, lister, historier) og tavla. Arkene ligger bare på denne enheten, i sin egen nøkkel.
const VERKNOKKEL = "skuff-skrivebok-verk-v1", MAKSVERK = 40, RADH = 180;
const lagreVerk = () => { try { localStorage.setItem(VERKNOKKEL, JSON.stringify(VERK)); return true; } catch (e) { return false; } };
const BLEKK = [["#1d1a2f", "svart"], ["#2563eb", "blå"], ["#e5262b", "rød"], ["#1c9c50", "grønn"], ["#8a4fd8", "lilla"], ["#ff7a1a", "oransje"], ["#e0408f", "rosa"]];

// Ord som kan være til hjelp. De vises og leses høyt når man trykker på dem.
const hjelp = t => t.split(",").map(x => { const [o, b] = x.split("|"); return { ord: o.trim(), bilde: b || "" }; });
const TYPER = {
  brev: { navn: "Brev", ikon: "✉️", farge: "#ff8fc3", om: "til noen du er glad i", hjelp: hjelp("Hei,Kjære,til,Jeg,har,vil,takk|💐,for,gave|🎁,glad i deg|❤️,Hilsen,Klem|🤗,fra") },
  handle: { navn: "Handleliste", ikon: "🛒", farge: "#7bd88f", om: "hva trenger vi?", hjelp: hjelp("melk|🥛,brød|🍞,egg|🥚,ost|🧀,smør|🧈,eple|🍎,banan|🍌,tomat|🍅,agurk|🥒,gulrot|🥕,fisk|🐟,ris|🍚,pizza|🍕,såpe|🧼,is|🍦") },
  onske: { navn: "Ønskeliste", ikon: "🎁", farge: "#ffd23f", om: "til bursdag eller jul", hjelp: hjelp("bok|📖,ball|#ball,sykkel|🚲,bamse|🧸,spill|🎮,ski|⛷️,skøyter|⛸️,puslespill|🧩,klær|👕,fotball|⚽,gitar|🎸,maling|🎨,robot|🤖,tur|🎒") },
  historie: { navn: "Historie", ikon: "💬", farge: "#8fd3ff", om: "skriv i snakkeboblene", hjelp: [] },
  fri: { navn: "Fritt ark", ikon: "📝", farge: "#c9b6ff", om: "skriv hva du vil", hjelp: hjelp("Jeg,er,liker,har,en,og,min,fin,mamma,pappa,venn,hjem|🏠") }
};
let VERK = (() => { const v = les(VERKNOKKEL, []); return (Array.isArray(v) ? v : []).filter(x => x && typeof x.id === "string" && TYPER[x.type] && Array.isArray(x.sider) && x.sider.length); })();
const IDEER = ["Skriv navnet ditt.", "Skriv navnet på tre dyr.", "Hva spiste du i dag?", "Skriv noe som er rødt.", "Hva ser du ut av vinduet?", "Skriv et ord som begynner på s.", "Hva liker du best å leke?", "Skriv noe som er kaldt.", "Hvem er du glad i?",
  "Skriv et ord med æ, ø eller å.", "Hva har du på deg i dag?", "Skriv noe som kan fly.", "Skriv et langt ord.", "Hva heter en venn du har?", "Skriv noe som er rundt.", "Hva vil du ha til middag?", "Skriv tre farger.", "Hva bor i havet?", "Skriv et ord med to like bokstaver.", "Hva gjør deg glad?"];

// ---------- Scenene til historiene (egne tegninger, 400 x 300) ----------
const SCENER = (() => {
  const s = 'stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', p = (d, f = "none", e = "") => `<path d="${d}" fill="${f}" ${e} ${s}/>`, c = (x, y, r, f, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e} ${s}/>`;
  const lim = (x, y, b, inn, snu) => `<svg x="${x}" y="${y}" width="${b}" height="${b}" viewBox="0 0 64 64">${snu ? `<g transform="translate(64 0) scale(-1 1)">${inn}</g>` : inn}</svg>`;
  const merke = (id, x, y, b, snu) => lim(x, y, b, KLISTRE.svg(id).replace(/^<svg[^>]*>|<\/svg>$/g, ""), snu), ting = (id, x, y, b) => lim(x, y, b, TEGNINGER[id]);
  const krus = (x, y, b, h = "glad") => FIGUR.svg(h).replace(/^<svg class="[^"]*"/, `<svg x="${x}" y="${y}" width="${b}" height="${b * .755}"`);
  const gran = (x, y, h) => p(`M${x - 5} ${y}V${y - 14}H${x + 5}V${y}Z`, "#8a5a33") + p(`M${x} ${y - h}L${x + h * .3} ${y - h * .5}H${x + h * .16}L${x + h * .38} ${y - 12}H${x - h * .38}L${x - h * .16} ${y - h * .5}H${x - h * .3}Z`, "#2f8f5b");
  const barn = (x, y, genser, haar, glad) => `<g transform="translate(${x} ${y})">${p("M-11 46V66M11 46V66", "", 'stroke-width="9"')}${p("M-22 20L-34 38M22 20L34 6", "", 'stroke-width="8"')}${p("M-20 14C-20 8 20 8 20 14L24 50H-24Z", genser)}${c(0, -10, 21, "#ffd9b0")}${p("M-22 -8C-24 -36 24 -36 22 -8C14 -20 -8 -22 -22 -8Z", haar)}<circle cx="-7" cy="-8" r="2.6" fill="#1d1a2f"/><circle cx="8" cy="-8" r="2.6" fill="#1d1a2f"/>${glad ? p("M-7 0Q0 9 8 0Z", "#c33") : p("M-6 2Q0 7 7 2")}</g>`;
  return {
    hav: { navn: "Under vann", bobler: [[14, 14, 172, 98, 96, 150], [214, 40, 172, 98, 300, 172]], svg: `<rect width="400" height="300" fill="#7fd0ff"/><path d="M0 0H400V60Q300 90 200 62T0 74Z" fill="#a9e2ff"/>${p("M-10 262Q90 236 200 256T410 246V310H-10Z", "#ffe2a0")}${p("M24 262C10 230 40 220 24 190M40 262C52 236 34 226 48 200M374 254C360 226 388 214 372 184", "", 'stroke="#2f8f5b" stroke-width="7"')}${krus(34, 150, 128)}${merke("hval", 236, 166, 104)}${merke("krabbe", 176, 236, 44)}${merke("sjostjerne", 346, 252, 36)}<g fill="#fff" fill-opacity=".7"><circle cx="196" cy="150" r="6"/><circle cx="206" cy="132" r="4"/><circle cx="376" cy="150" r="5"/></g>` },
    rom: { navn: "I verdensrommet", bobler: [[16, 12, 172, 98, 116, 150], [212, 70, 172, 98, 292, 196]], svg: `<rect width="400" height="300" fill="#2a2458"/><g fill="#fff"><circle cx="26" cy="140" r="2"/><circle cx="210" cy="30" r="2.500"/><circle cx="360" cy="44" r="2"/><circle cx="196" cy="190" r="2"/><circle cx="388" cy="196" r="2.500"/><circle cx="250" cy="52" r="1.600"/><circle cx="20" cy="220" r="1.600"/></g>${c(342, 34, 17, "#ffb04a")}${p("M318 42C306 50 366 34 372 24")}${p("M-10 258Q190 206 410 252V310H-10Z", "#b9b4d8")}${p("M50 272Q66 264 82 272M196 262Q214 252 236 262M330 278Q344 270 360 278")}
      <g transform="translate(120 196)">${p("M-22 26L-40 56H-14ZM22 26L40 56H14Z", "#ff4f3b")}${p("M0 -56C26 -34 28 10 18 44H-18C-28 10 -26 -34 0 -56Z", "#fff")}${p("M-17 -30C-12 -44 -4 -52 0 -56C4 -52 12 -44 17 -30Z", "#ff4f3b")}${c(0, -6, 11, "#8fd3ff")}${p("M-10 44Q0 74 10 44Z", "#ffc93c")}</g>
      <g transform="translate(292 236)">${p("M-14 -34L-22 -54M14 -34L22 -54")}${c(-22, -56, 5, "#ffd23f")}${c(22, -56, 5, "#ffd23f")}${p("M-32 26C-38 -48 38 -48 32 26Q0 38 -32 26Z", "#6fe08a")}${c(0, -10, 14, "#fff")}<circle cx="2" cy="-9" r="6" fill="#1d1a2f"/>${p("M-12 14Q0 24 12 14")}</g>` },
    slott: { navn: "Slottet og dragen", bobler: [[14, 14, 172, 98, 84, 160], [214, 10, 172, 98, 292, 158]], svg: `<rect width="400" height="300" fill="#bfe8ff"/>${p("M-10 250Q200 214 410 250V310H-10Z", "#7bd06a")}
      ${p("M150 236V150H164V160H176V150H190V160H202V150H216V236Z", "#d8d3e6")}${p("M136 240V126H142V134H152V126H162V134H168V240ZM200 240V126H206V134H216V126H226V134H232V240Z", "#e9e5f4")}${p("M134 126L152 96L170 126ZM198 126L216 96L234 126Z", "#ff4f7b")}${p("M172 238V206C172 188 196 188 196 206V238Z", "#8a5a33")}<rect x="147" y="152" width="9" height="16" rx="4" fill="#1d1a2f"/><rect x="211" y="152" width="9" height="16" rx="4" fill="#1d1a2f"/>
      <g transform="translate(84 226)">${barn(0, 0, "#8a4fd8", "#e6b34a", true)}${p("M-15 -29L-18 -46L-8 -37L0 -48L8 -37L18 -46L15 -29Z", "#ffd23f")}</g>
      <g transform="translate(306 226)">${p("M20 34C60 44 78 20 70 -4C66 12 50 16 34 10Z", "#3bbf5c")}${p("M4 -14C24 -54 52 -52 56 -34C46 -38 40 -30 40 -22C32 -28 24 -22 22 -12Z", "#ffb04a")}${p("M-20 -14C-14 -8 -14 0 -16 14L-14 44H36C44 34 44 4 20 -6C12 -10 10 -14 10 -22Z", "#3bbf5c")}${p("M-2 44C-6 20 6 8 18 14C26 22 26 36 22 46Z", "#d6f5b8")}${p("M-40 -30C-44 -48 -20 -60 -2 -52C16 -44 14 -14 -2 -10C-16 -8 -36 -12 -40 -30Z", "#3bbf5c")}${p("M-8 -52L-6 -66L4 -50M6 -46L14 -58L16 -38", "#ffb04a")}<circle cx="-14" cy="-38" r="6" fill="#fff"/><circle cx="-15" cy="-38" r="3" fill="#1d1a2f"/><circle cx="-34" cy="-32" r="2" fill="#1d1a2f"/>${p("M-36 -22Q-24 -14 -12 -22")}</g>` },
    skog: { navn: "Trollskogen", bobler: [[12, 12, 172, 98, 96, 160], [216, 12, 172, 98, 314, 156]], svg: `<rect width="400" height="300" fill="#cfeee0"/>${gran(30, 236, 120)}${gran(204, 226, 96)}${gran(378, 236, 128)}${p("M-10 238Q200 206 410 238V310H-10Z", "#7bbf5a")}${ting("troll", 270, 150, 92)}${p("M286 240C286 226 346 226 346 240V282H286Z", "#8a5a33")}${barn(92, 210, "#ff4f3b", "#5a3b28", false)}${ting("baal", 172, 222, 62)}${lim(28, 262, 28, p("M10 40H54C54 8 10 8 10 40Z", "#ff4f3b") + p("M24 40V60H40V40Z", "#fff"))}` },
    fest: { navn: "Bursdag", bobler: [[12, 12, 172, 98, 78, 156], [216, 12, 172, 98, 322, 156]], svg: `<rect width="400" height="300" fill="#ffe7f0"/><path d="M0 0H400V8L380 24L360 8L340 24L320 8L300 24L280 8L260 24L240 8L220 24L200 8L180 24L160 8L140 24L120 8L100 24L80 8L60 24L40 8L20 24L0 8Z" fill="#8a4fd8" fill-opacity=".45"/><rect y="244" width="400" height="56" fill="#f1c07a"/>${barn(66, 208, "#1fb5a8", "#2b211c", true)}<g transform="translate(400 0) scale(-1 1)">${barn(66, 208, "#ffb000", "#b5542a", true)}</g>
      ${p("M126 224H274V240H126Z", "#fff")}${p("M140 240V292M260 240V292", "", 'stroke-width="7"')}${p("M156 224V196H244V224Z", "#ff8fc3")}${p("M170 196V172H230V196Z", "#fff3d0")}${p("M156 206Q167 216 178 206T200 206T222 206T244 206")}${p("M186 172V154M200 172V150M214 172V154", "", 'stroke="#2f8bff" stroke-width="5"')}<g fill="#ffb000" ${s}><circle cx="186" cy="148" r="4"/><circle cx="200" cy="144" r="4"/><circle cx="214" cy="148" r="4"/></g>${c(200, 60, 17, "#ff4f3b")}${p("M200 77Q208 100 198 122")}` },
    vinter: { navn: "Snø!", bobler: [[14, 14, 172, 98, 104, 154], [214, 30, 172, 98, 296, 166]], svg: `<rect width="400" height="300" fill="#a9d8f5"/>${gran(200, 232, 110)}${gran(382, 240, 100)}${gran(18, 240, 96)}${p("M-10 236Q200 210 410 236V310H-10Z", "#fff")}
      <g transform="translate(104 0)">${c(0, 250, 34, "#fff")}${c(0, 206, 24, "#fff")}${c(0, 172, 17, "#fff")}${p("M-14 158H14V136H-14Z", "#1d1a2f")}${p("M-22 158H22", "", 'stroke-width="6"')}<circle cx="-6" cy="169" r="2.400" fill="#1d1a2f"/><circle cx="6" cy="169" r="2.400" fill="#1d1a2f"/>${p("M0 174L20 178L0 180Z", "#ff7a1a")}${p("M-22 200L-46 184M22 200L46 190", "", 'stroke="#8a5a33" stroke-width="5"')}${p("M-20 188Q0 198 20 188", "", 'stroke="#e5262b" stroke-width="8"')}</g>${barn(296, 218, "#2f8bff", "#e5262b", true)}<g fill="#fff"><circle cx="200" cy="40" r="4"/><circle cx="30" cy="140" r="4"/><circle cx="180" cy="150" r="4"/><circle cx="380" cy="150" r="4"/><circle cx="240" cy="190" r="4"/><circle cx="350" cy="20" r="4"/></g>` }
  };
})();
const BOBLE = [760, 2]; // bredde og linjer i en snakkeboble

// ---------- Tegne et ark som SVG: til oversikten, scenen og bildet man kan dele ----------
function strekSvg(pakket) {
  return HAND.pakkUt(pakket).map(st => { const q = st.p; if (!q.length) return ""; let d = `M${q[0][0]} ${q[0][1]}`; if (q.length === 1) d += "l.1 0"; for (let i = 1; i < q.length; i++) { const e = i === q.length - 1 ? q[i] : [(q[i - 1][0] + q[i][0]) / 2, (q[i - 1][1] + q[i][1]) / 2]; d += `Q${q[i - 1][0]} ${q[i - 1][1]} ${e[0]} ${e[1]}`; }
    return `<path d="${d}" fill="none" stroke="${st.f || "#1d1a2f"}" stroke-width="${st.t}" stroke-linecap="round" stroke-linejoin="round"/>`; }).join("");
}
// Pynten på arket: frimerke på brevet, ruter på handlelisten, stjerner på ønskelisten.
function pynt(type, w, l) {
  const s = 'stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round"'; let ut = "";
  if (type === "handle") for (let i = 0; i < l; i++) ut += `<rect x="16" y="${i * RADH + 72}" width="52" height="52" rx="12" fill="#fff" ${s}/>`;
  if (type === "onske") for (let i = 0; i < l; i++) ut += `<path transform="translate(42 ${i * RADH + 100})" d="M0 -30L9 -10L31 -8L14 7L19 29L0 17L-19 29L-14 7L-31 -8L-9 -10Z" fill="#ffd23f" ${s}/>`;
  if (type === "brev" && w > 620) ut += `<g transform="translate(${w - 118} 10)"><rect width="104" height="112" fill="#fff" ${s} stroke-dasharray="7 6"/><rect x="11" y="11" width="82" height="90" fill="#ffe08a"/>${FIGUR.svg("glad", false).replace(/^<svg class="[^"]*"/, '<svg x="14" y="18" width="76" height="76"')}</g>`;
  return ut;
}
const arkmal = v => v.type === "historie" ? { w: 400, h: 300 } : { w: v.w, h: v.l * RADH };
function sideSvg(v, i, valg = {}) {
  const m = arkmal(v), side = v.sider[i]; let inn = "";
  if (v.type === "historie") {
    const sc = SCENER[side.sc] || SCENER.hav; inn = sc.svg + sc.bobler.map((b, n) => { const [x, y, w, h, tx, ty] = b, mx = x + w / 2 + (tx - x - w / 2) * .3, u = (w - 16) / BOBLE[0];
      return `<g${valg.valgt != null ? ` data-boble="${n}" role="button" tabindex="0" aria-label="Snakkeboble ${n + 1}"` : ""} class="snb${valg.valgt === n ? " paa" : ""}"><path d="M${mx - 13} ${y + h - 6}L${tx} ${ty}L${mx + 13} ${y + h - 6}Z" fill="#fff" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="#fff" stroke="#1d1a2f" stroke-width="3"/><path d="M${mx - 11} ${y + h - 7}H${mx + 11}V${y + h - 1}H${mx - 11}Z" fill="#fff"/>
        ${side.b[n] && side.b[n].length ? `<g transform="translate(${x + 8} ${y + 8 + (h - 16 - 2 * RADH * u) / 2}) scale(${u})">${strekSvg(side.b[n])}</g>` : valg.valgt != null ? `<text x="${x + w / 2}" y="${y + h / 2 + 11}" text-anchor="middle" font-size="32">✏️</text>` : ""}</g>`; }).join("");
  } else {
    inn = `<rect width="${m.w}" height="${m.h}" fill="#fffdf7"/>`; for (let r = 0; r < v.l; r++) inn += `<path d="M0 ${r * RADH + 80}H${m.w}" stroke="#c9d6e6" stroke-width="2" stroke-dasharray="9 10"/><path d="M0 ${r * RADH + 130}H${m.w}" stroke="#9db7d6" stroke-width="4"/>`;
    inn += pynt(v.type, m.w, v.l) + strekSvg(side.b[0] || []);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.w} ${m.h}" width="${m.w}" height="${m.h}">${inn}</svg>`;
}
async function somBilde(v, i) {
  // Går veien om nettleserens egen leser, så SVG-en blir gyldig XML også når et tegn er gitt samme egenskap to ganger.
  const m = arkmal(v), b = 1600, h = Math.round(b * m.h / m.w), bilde = new Image(), xml = new XMLSerializer().serializeToString(el("div", "", null, sideSvg(v, i)).firstElementChild), url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
  try { await new Promise((ok, nei) => { bilde.onload = ok; bilde.onerror = nei; bilde.src = url; }); const c = document.createElement("canvas"); c.width = b; c.height = h; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, b, h); x.drawImage(bilde, 0, 0, b, h); return await new Promise(ok => c.toBlob(ok, "image/png")); }
  finally { URL.revokeObjectURL(url); }
}
async function delVerk(v, i) {
  try {
    const b = await somBilde(v, i), navn = TYPER[v.type].navn.toLowerCase().replace("ø", "o") + ".png", fil = new File([b], navn, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [fil] })) { try { await navigator.share({ files: [fil] }); return; } catch (e) { if (e.name === "AbortError") return; } }
    const a = el("a"); a.href = URL.createObjectURL(b); a.download = navn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  } catch (e) { dialog(`<h2>Det gikk ikke</h2><p>Bildet kunne ikke lages på denne enheten. Ta et skjermbilde i stedet.</p><button class="big gronn" onclick="lukk(this.closest('dialog'))">Greit</button>`); }
}

// ---------- Skrive med tastatur på arket: hver bokstav legges inn som streker ----------
function tastArk(a, { x0 = 24, hoyre = 24, endret }) {
  let ord = [], x = x0, l = 0; const lagt = [];
  function start() { x = x0; l = 0; a.streker.forEach(st => st.p.forEach(p => { l = Math.max(l, Math.min(a.linjer - 1, Math.floor(p[1] / RADH))); })); a.streker.forEach(st => st.p.forEach(p => { if (Math.min(a.linjer - 1, Math.floor(p[1] / RADH)) === l) x = Math.max(x, p[0] + 44); })); ord = []; }
  start();
  function skriv(c) {
    if (a.streker.length && !lagt.length) start();
    const for0 = { x, l }; if (c === " ") { x += 42; ord = []; lagt.push({ for0, st: [] }); return; }
    const t = HAND.TEGN[c]; if (!t) return;
    if (x + t.bredde > a.bredde - hoyre) {
      if (l >= a.linjer - 1) return LYD.nesten();
      l++; const x1 = ord.length ? Math.min(...ord.flatMap(s => s.p.map(p => p[0]))) : 0, flytt = ord.length && x1 > x0 + 20; // hele ordet blir med ned
      if (flytt) { const slutt = x - x1; ord.forEach(s => s.p.forEach(p => { p[0] += x0 - x1; p[1] += RADH; })); x = x0 + slutt; } else { x = x0; ord = []; }
    }
    const nye = t.streker.map(s => ({ p: s.map(p => [p[0] + x + (100 - p[1]) * HAND.valg.helning, p[1] + 30 + l * RADH, .5]), f: a.farge, t: a.tykk }));
    a.streker.push(...nye); ord.push(...nye); lagt.push({ for0, st: nye }); x += t.bredde + 15; a.tegn(); endret();
  }
  function slett() { const s = lagt.pop(); if (!s) { a.angre(); start(); return; } a.streker = a.streker.filter(q => !s.st.includes(q)); ord = ord.filter(q => !s.st.includes(q)); x = s.for0.x; l = s.for0.l; a.tegn(); endret(); }
  return { skriv, slett, linje() { if (l < a.linjer - 1) { lagt.push({ for0: { x, l }, st: [] }); l++; x = x0; ord = []; } else LYD.nesten(); }, nullstill() { lagt.length = 0; start(); } };
}

// ---------- Lese det som er skrevet ----------
const LESEORD = () => ORDLISTE.concat(egne());
function lesArk(a) {
  const o = a.les({ ordliste: LESEORD() });
  o.forEach(w => { w.trygg = w.fraListe || w.sikker > .55 || /^\d+$/.test(w.tekst) && w.sikker > .4; }); return o;
}
function visLest(boks, a, o, etter) {
  boks.innerHTML = ""; if (!o.length) { boks.innerHTML = `<p class="small">Skriv noe først, så leser jeg det.</p>`; TALE.si("Skriv noe først, så leser jeg det.", { tving: true }); return; }
  const r = el("div", "lest", boks); o.forEach(w => { const k = knapp("lestord" + (w.trygg ? "" : " usikker"), r, skrift(w.tekst, .62) + (w.trygg ? "" : "<small>?</small>"), () => TALE.si(w.tekst, { tving: true })); k.setAttribute("aria-label", w.tekst); });
  if (o.some(w => !w.trygg)) el("p", "small", boks, "De med spørsmålstegn er jeg ikke sikker på. Skriv dem litt større og tydeligere.");
  if (a) a.merk(o.map(w => ({ x0: w.x0, x1: w.x1, y0: w.linje * RADH + 14, y1: w.linje * RADH + 176, ok: w.trygg })));
  let i = 0; const si = () => { if (!boks.isConnected || i >= o.length) { if (etter) etter(); return; } [...r.children].forEach((x, n) => x.classList.toggle("na", n === i)); TALE.si(o[i++].tekst, { tving: true, etter: TALE.kan() ? si : () => {} }); if (!TALE.kan()) setTimeout(si, 450); }; si();
}

// Verktøylinjen til tavla og arkene
function pennelinje(boks, a, { farger = BLEKK, tast, tom }) {
  const f = el("div", "farger", boks); farger.forEach(([c, n]) => { const k = knapp("fargek", f, "", () => { a.farge = c; a.verktoy = "penn"; merk(); }); k.style.background = c; k.dataset.f = c; k.setAttribute("aria-label", n); });
  const v = el("div", "verkr", boks), tk = [5, 8, 13]; let ti = Math.max(0, tk.indexOf(a.tykk));
  const tb = knapp("verkk", v, "", () => { ti = (ti + 1) % 3; a.tykk = tk[ti]; a.verktoy = "penn"; merk(); }), vb = knapp("verkk", v, "<span>🧽</span>Visk", () => { a.verktoy = a.verktoy === "visk" ? "penn" : "visk"; merk(); });
  knapp("verkk", v, "<span>↶</span>Angre", () => a.angre()); knapp("verkk", v, "<span>🗑️</span>Tøm", () => { a.tom(); if (tom) tom(); }); const kb = knapp("verkk", v, "", tast);
  function merk() { [...f.children].forEach(k => k.setAttribute("aria-pressed", a.verktoy === "penn" && k.dataset.f === a.farge)); tb.innerHTML = `<span><i class="prikk" style="width:${4 + tk[ti]}px;height:${4 + tk[ti]}px"></i></span>Tykkelse`; vb.setAttribute("aria-pressed", a.verktoy === "visk"); kb.innerHTML = S.innst.penn ? "<span>⌨️</span>Tastatur" : "<span>✏️</span>Penn"; }
  merk(); return { merk, el: v };
}

// ---------- Tavla ----------
const KRITT = [["#ffffff", "hvit"], ["#ffe066", "gul"], ["#ff9ecb", "rosa"], ["#8fe3ff", "blå"], ["#a8f0a0", "grønn"], ["#ffb27a", "oransje"]];
let _tavle = null;
function visTavle() {
  skjerm("tavle", `<div class="linjetopp"><button class="pill" data-ga="hjem">← Kartet</button><button class="pill" id="tIde">💡 Gi meg en idé</button></div><p class="ide" id="tOm" hidden></p>
    <div class="tavleramme"><div id="tArk"></div></div><div id="tTast"></div><div class="panel" id="tPanel"></div><div class="rad midt"><button class="big gronn" id="tLes">🔊 Les det jeg skrev</button></div><div id="tLest" aria-live="polite"></div>`);
  const boks = $("tArk"), W = Math.max(280, boks.clientWidth - 6), rom = Math.max(230, innerHeight - boks.getBoundingClientRect().top - scrollY - (innerWidth > 700 ? 250 : 270)), lh = innerWidth > 700 ? 150 : 104;
  const T = _tavle && _tavle.streker.length ? _tavle : { l: Math.max(2, Math.min(5, Math.round(rom / lh))), streker: [] }; if (!T.w) T.w = Math.round(W / (Math.min(lh, rom / T.l) / RADH)); _tavle = T;
  let tast = null, ta = null; const lagreT = () => { T.streker = a.streker; };
  const a = HAND.ark(boks, { bredde: T.w, linjer: T.l, hoyde: () => Math.max(230, Math.min(innerHeight * .62, T.l * lh)), farge: "#ffffff", tykk: 8, streker: T.streker, vinkel: +S.innst.vinkel, ned() { a.merk(); }, strek: lagreT });
  const pl = pennelinje($("tPanel"), a, { farger: KRITT, tast() { S.innst.penn = !S.innst.penn; lagre(); tastatur2(); pl.merk(); }, tom() { $("tLest").innerHTML = ""; ta && ta.nullstill(); } });
  function tastatur2() { if (tast) { tast.slutt(); tast = null; } $("tTast").innerHTML = ""; if (S.innst.penn) return; ta = tastArk(a, { endret: lagreT }); tast = tastatur($("tTast"), { setning: true, tegn: ta.skriv, slett: ta.slett, ferdig: ta.linje }); knapp("pill nylinje", $("tTast"), "↵ Ny linje", ta.linje); }
  tastatur2(); $("tLes").onclick = () => visLest($("tLest"), a, lesArk(a), () => a.merk());
  let sist = ""; $("tIde").onclick = () => { let i; do i = trekk(IDEER); while (i === sist); sist = i; $("tOm").hidden = false; $("tOm").textContent = i; TALE.si(i, { tving: true }); };
  _rydd.push(() => { a.slutt(); if (tast) tast.slutt(); });
}

// ---------- Skriv selv: oversikten ----------
function visSkriv() {
  skjerm("skriv", `<div class="linjetopp"><button class="pill" data-ga="hjem">← Kartet</button></div><h1>Skriv selv</h1><p class="lead">Hva har du lyst til å skrive?</p>
    <div class="typer">${Object.entries(TYPER).map(([id, t]) => `<button data-ny="${id}" style="--c:${t.farge}"><span>${t.ikon}</span><b>${t.navn}</b><small>${t.om}</small></button>`).join("")}</div>
    ${VERK.length ? `<h2>Det du har skrevet</h2><div class="verkliste">${VERK.map(v => `<div class="vkort"><button data-verk="${esc(v.id)}" aria-label="Åpne ${TYPER[v.type].navn}"><span class="mini">${sideSvg(v, 0)}</span><b>${TYPER[v.type].ikon} ${TYPER[v.type].navn}</b><small>${new Date(v.t).toLocaleDateString("nb-NO", { day: "numeric", month: "long" })}${v.sider.length > 1 ? ` · ${v.sider.length} sider` : ""}</small></button><button class="rund slettv" data-slettv="${esc(v.id)}" aria-label="Slett">🗑️</button></div>`).join("")}</div>` : `<p class="lead tomt">Her samles brevene, listene og historiene dine.</p>`}`);
  app.querySelectorAll("[data-ny]").forEach(b => b.onclick = () => nyttVerk(b.dataset.ny)); app.querySelectorAll("[data-verk]").forEach(b => b.onclick = () => gaa("verk-" + b.dataset.verk));
  app.querySelectorAll("[data-slettv]").forEach(b => b.onclick = () => spor2("Slette denne?", "Da er den borte for alltid.", "Behold", "Slett", null, () => { VERK = VERK.filter(v => v.id !== b.dataset.slettv); lagreVerk(); visSkriv(); }));
}
function nyttVerk(type) {
  if (VERK.length >= MAKSVERK) return dialog(`<h2>Mappen er full</h2><p>Du har ${MAKSVERK} ark. Slett et du ikke trenger lenger, så blir det plass.</p><button class="big gronn" onclick="lukk(this.closest('dialog'))">Greit</button>`);
  const lag = sc => { const stor = innerWidth > 700, lh = stor ? 118 : 92, W = Math.min(1100, innerWidth) - (stor ? 60 : 38), l = Math.max(3, Math.min(7, Math.floor((innerHeight - (stor ? 330 : 350)) / lh)));
    const v = { id: Date.now().toString(36), type, t: Date.now(), w: Math.round(W / (lh / RADH)), l, sider: [{ b: [], ...(sc ? { sc } : {}) }] }; VERK.unshift(v); gaa("verk-" + v.id); };
  if (type === "historie") velgScene(lag); else lag();
}
function velgScene(etter) {
  const d = dialog(`<h2>Hvor er vi?</h2><div class="scener">${Object.entries(SCENER).map(([id, s]) => `<button data-sc="${id}"><svg viewBox="0 0 400 300">${s.svg}</svg><b>${s.navn}</b></button>`).join("")}</div><button class="pill" data-lukk>Tilbake</button>`, "bred");
  d.querySelectorAll("[data-sc]").forEach(b => b.onclick = () => { lukk(d); etter(b.dataset.sc); }); d.querySelector("[data-lukk]").onclick = () => lukk(d);
}

// ---------- Skriv selv: et ark ----------
let _penn = { farge: "#1d1a2f", tykk: 8 }, _lagreNaa = null;
function visVerk(v) {
  const T = TYPER[v.type], hist = v.type === "historie"; let nr = 0, bo = 0, a = null, tast = null, ta = null, tid = 0;
  skjerm("verkside" + (hist ? " hist" : ""), `<div class="linjetopp"><button class="pill" data-ga="skriv">← Ferdig</button><b class="vt">${T.ikon} ${T.navn}</b><span class="vk"><button class="rund" id="vDel" aria-label="Del eller lagre som bilde">📤</button></span></div>
    ${T.hjelp.length ? `<div class="hjelpeord" id="vHjelp">${T.hjelp.map((h, i) => `<button class="chip" data-h="${i}">${h.bilde ? bildeHtml(h.bilde) : ""}<span>${esc(h.ord)}</span></button>`).join("")}</div><div class="skrivav" id="vAv" hidden></div>` : ""}
    <div class="vflate">${hist ? '<div class="scenen" id="vScene"></div>' : ""}<div class="vhoyre"><div id="vArk"></div><div id="vTast"></div><div class="panel" id="vPanel"></div></div></div>
    <div class="rad midt"><button class="big gronn" id="vLes">🔊 Les det jeg skrev</button></div><div id="vLest" aria-live="polite"></div>
    <div class="sidenav"><button class="pill" id="vForrige">◀</button><b id="vNr"></b><button class="pill" id="vNeste">▶</button><button class="pill" id="vNy">＋ Ny side</button></div>`);
  const side = () => v.sider[nr], pusse = () => { VERK = VERK.filter(x => x.sider.some(s => s.b.some(q => q && q.length)) || x === v); };
  const lagreNaa = () => { clearTimeout(tid); if (!a) return; side().b[bo] = HAND.pakk(a.streker); v.t = Date.now(); const ant = v.sider.reduce((s, x) => s + x.b.reduce((q, b) => q + (b ? b.length : 0), 0), 0); pusse(); VERK = [v].concat(VERK.filter(x => x !== v));
    if (!lagreVerk()) dialog(`<h2>Det er fullt</h2><p>Nettbrettet får ikke lagret mer. Slett noen gamle ark, så går det igjen.</p><button class="big gronn" onclick="lukk(this.closest('dialog'))">Greit</button>`);
    if (ant >= 4 && !S.merker.flaskepost) { S.merker.flaskepost = iDag(); lagre(); LYD.seier(); konfetti(); const d = dialog(`<h2>Nytt klistremerke!</h2><div class="nye"><span class="mb">${KLISTRE.svg("flaskepost")}<small>${KLISTRE.NAVN.flaskepost}</small></span></div><p>Du skrev noe helt selv!</p><button class="big gronn">Hurra!</button>`); d.querySelector(".big").onclick = () => lukk(d); }
    if (ant >= 8 && window.SKATT && SKATT.gi) { try { SKATT.gi(3, "Skriveboka", "skrivebok-selv-" + iDag()); } catch (e) {} } };
  const strek = () => { if (hist) tegnScene(); clearTimeout(tid); tid = setTimeout(lagreNaa, 900); };
  function tegnScene() { if (a) side().b[bo] = HAND.pakk(a.streker); $("vScene").innerHTML = sideSvg(v, nr, { valgt: bo }); }
  function nyttArk() {
    if (a) { a.slutt(); a = null; } if (tast) { tast.slutt(); tast = null; } $("vPanel").innerHTML = ""; $("vLest").innerHTML = "";
    if (hist) tegnScene();
    a = HAND.ark($("vArk"), { bredde: hist ? BOBLE[0] : v.w, linjer: hist ? BOBLE[1] : v.l, farge: _penn.farge, tykk: _penn.tykk, streker: HAND.pakkUt(side().b[bo] || []), vinkel: +S.innst.vinkel, ned() { a.merk(); }, strek });
    if (!hist) { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.innerHTML = pynt(v.type, v.w, v.l); a.svg.insertBefore(g, a.merker); }
    const pl = pennelinje($("vPanel"), a, { tast() { S.innst.penn = !S.innst.penn; lagre(); tast2(); pl.merk(); }, tom() { $("vLest").innerHTML = ""; ta && ta.nullstill(); } }); $("vPanel").addEventListener("click", () => { _penn = { farge: a.farge, tykk: a.tykk }; });
    tast2(); $("vNr").textContent = `Side ${nr + 1} av ${v.sider.length}`; $("vForrige").disabled = !nr; $("vNeste").disabled = nr >= v.sider.length - 1; $("vNy").hidden = v.sider.length >= 8;
  }
  function tast2() { if (tast) { tast.slutt(); tast = null; } $("vTast").innerHTML = ""; if (S.innst.penn) return; const liste = v.type === "handle" || v.type === "onske";
    ta = tastArk(a, { x0: liste ? 100 : 24, endret: strek }); tast = tastatur($("vTast"), { setning: true, tegn: ta.skriv, slett: ta.slett, ferdig: ta.linje }); knapp("pill nylinje", $("vTast"), "↵ Ny linje", ta.linje); }
  const bytt = (n, b) => { lagreNaa(); a.slutt(); a = null; nr = n; bo = b; nyttArk(); };
  nyttArk(); _lagreNaa = lagreNaa;
  if (hist) { const velg = e => { const g = e.target.closest("[data-boble]"); if (g && +g.dataset.boble !== bo) { LYD.plopp(); bytt(nr, +g.dataset.boble); } }; $("vScene").onclick = velg; $("vScene").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); velg(e); } }; }
  $("vForrige").onclick = () => bytt(nr - 1, 0); $("vNeste").onclick = () => bytt(nr + 1, 0);
  $("vNy").onclick = () => { const ny = sc => { lagreNaa(); v.sider.push({ b: [], ...(sc ? { sc } : {}) }); bytt(v.sider.length - 1, 0); }; if (hist) velgScene(ny); else ny(); };
  $("vDel").onclick = () => { lagreNaa(); delVerk(v, nr); };
  $("vLes").onclick = () => {
    if (!hist) return visLest($("vLest"), a, lesArk(a), () => a && a.merk());
    side().b[bo] = HAND.pakk(a.streker); const skjult = el("div"); skjult.style.cssText = "position:absolute;left:-9999px;width:400px"; document.body.appendChild(skjult); // alle boblene i rekkefølge
    const o = side().b.flatMap(b => { if (!b || !b.length) return []; const x = HAND.ark(skjult, { bredde: BOBLE[0], linjer: BOBLE[1], streker: HAND.pakkUt(b) }), r = lesArk(x); x.slutt(); return r; }); skjult.remove(); visLest($("vLest"), null, o);
  };
  if (T.hjelp.length) $("vHjelp").onclick = e => { const b = e.target.closest("[data-h]"); if (!b) return; const h = T.hjelp[+b.dataset.h], A = $("vAv"); A.hidden = false; A.innerHTML = `${h.bilde ? bildeHtml(h.bilde) : ""}${skrift(h.ord, 1)}<button class="rund" aria-label="Lukk">✕</button>`; A.querySelector("button").onclick = () => A.hidden = true; TALE.si(h.ord, { tving: true }); };
  _rydd.push(() => { lagreNaa(); _lagreNaa = null; a.slutt(); if (tast) tast.slutt(); if (!v.sider.some(s => s.b.some(q => q && q.length))) { VERK = VERK.filter(x => x !== v); lagreVerk(); } });
}
// Legges iPaden bort midt i en tekst, skal den være lagret.
const _lagreVedSlutt = () => { if (_lagreNaa) _lagreNaa(); };
addEventListener("pagehide", _lagreVedSlutt); document.addEventListener("visibilitychange", () => { if (document.hidden) _lagreVedSlutt(); });

// ---------- Start ----------
brukInnst();
window.SYNK_NYTT = n => { if (!n.includes(NOKKEL)) return; S = lesS(); brukInnst(); if (_side === "hjem" || _side.startsWith("kap-") || _side === "merker") rute(); };
addEventListener("popstate", rute);
rute();
