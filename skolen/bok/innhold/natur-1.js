/* Naturfag 1: «Gåten i Lurebukta». Leo, Mira, Omar, Una og selen Selma følger ett sted gjennom et helt år.
   En støvel blir borte i august. Hvert kapittel prøver én gjetning, og i mai ser de hvem som tok den.
   Det samme stedet (bukta) er tegnet i seks årstider på kapittelsidene, og reven er gjemt i alle sammen.
   Tegnesakene her brukes også av natur-1b.js, natur-1c.js og natur-1d.js gjennom BOKER["natur-1"].v */
{
const { S, P, C, E, R, G, lem, TX, EM, fig, klipp, person, selma, selvann, selhode, maake, sekk, boble, ark, tegn, jaNei, scene, bolge, bilde, lin, rute, FOLK, hode } = F.folk;
/* ---------- Et ferdig bilde inne i et annet ----------  x, y er øverste venstre hjørne, b er bredden */
const N = (svg, x, y, b, { speil = false, snu = 0 } = {}) => {
  const [, , vb, vh] = /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(svg).slice(1).map(Number), h = b * vh / vb;
  const s = svg.replace(/^<svg [^>]*?(viewBox="[^"]*")[^>]*>/, `<svg $1 x="0" y="0" width="${rd(b)}" height="${rd(h)}" overflow="visible">`);
  return `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu} ${rd(b / 2)} ${rd(h / 2)})` : ""}${speil ? ` translate(${rd(b)} 0) scale(-1 1)` : ""}">${s}</g>`;
};
// En plante med foten i (x, y), et dyr med føttene i (x, y)
const plante = (id, x, y, b, o = {}) => N(F.plante(id, { bunn: false, ...o }), x - b / 2, y - b * 133 / 120, b, o);
const dyr = (id, x, y, b, o = {}) => { const s = F.dyr(id, { b, tett: true, skygge: false, ...o, snu: false }), [, , vb, vh] = /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(s).slice(1).map(Number); return N(s, x - b / 2, y - b * vh / vb + b * .012, b, { speil: o.snu }); };
/* ---------- Støvelen ----------  foten i (0, 0), 70 høy */
const stovel = (f = "#2f6fd0", tyggd = false) => P("M-20 -70H14L16 -30C18 -22 44 -24 46 -8V0H-22Z", f) + P("M-22 -8H46V0H-22Z", "#dfe8f5", 2.4) + R(-24, -74, 42, 12, "#ffd23f", 5) + P("M-8 -52V-30", "none", 5, 'style="stroke:#fff" opacity=".7"') + (tyggd ? [[4, -44], [-8, -22], [8, -20], [26, -14]].map(([x, y]) => C(x, y, 3.4, "#1d1a2f", 0)).join("") + P("M-24 -74L-16 -60L-10 -74L-4 -62L4 -74Z", "#fff", 0) : "");
/* ---------- Lurebukta ----------  1000 x 620. tid: august, oktober, desember, mars, mai, juni */
const TIDER = {
  august: { tre: "sommer", himmel: ["#a9dcf5", "#e9f7fd"], aas: ["#8dbb8a", "#6fa56c"], mark: "#93c76d", mork: "#76ad55", strand: "#e8d6a6", hav: ["#7cc6e2", "#2f86b3"], gran: "#2f7d50" },
  oktober: { tre: "host", himmel: ["#bcd5e6", "#f3ead9"], aas: ["#d3a45a", "#b5803f"], mark: "#c2b05e", mork: "#a08d45", strand: "#dccb9e", hav: ["#82b4c9", "#3b7a9a"], gran: "#2c7049" },
  desember: { tre: "vinter", himmel: ["#a9bfe0", "#f8dfd2"], aas: ["#dfe8f4", "#c9d7ea"], mark: "#f7fafe", mork: "#d5e1f0", strand: "#c9cfd8", hav: ["#86aecb", "#355f86"], gran: "#2d6a4a", sno: true },
  mars: { tre: "vinter", himmel: ["#9fd4f3", "#eef8fd"], aas: ["#c9d5c4", "#a7b795"], mark: "#c7bf8a", mork: "#a89f69", strand: "#dccb9e", hav: ["#7fc0dd", "#2c7ba8"], gran: "#2f7a50", flekker: true },
  mai: { tre: "var", himmel: ["#a5ddf7", "#f1fbff"], aas: ["#a9d58d", "#86bf6b"], mark: "#a6d877", mork: "#86bf59", strand: "#ead9ab", hav: ["#84cdea", "#2f8dbd"], gran: "#378a5a" },
  juni: { tre: "sommer", himmel: ["#94d5f6", "#eefaff"], aas: ["#86c07e", "#63a465"], mark: "#8bca68", mork: "#6bae4f", strand: "#ecdcae", hav: ["#74c9ea", "#2286bb"], gran: "#2f8454" }
};
let bnr = 0;
const grant = (x, y, s, f, sno) => G(x, y, s, R(-7, -18, 14, 20, "#8a5c38", 2, 2) + P("M0 -150L30 -98H18L42 -58H26L54 -16H-54L-26 -58H-42L-18 -98H-30Z", f, 2.4) + (sno ? P("M0 -150L30 -98C20 -106 8 -96 0 -104C-8 -96 -20 -106 -30 -98ZM18 -98L42 -58C30 -68 14 -56 0 -66C-14 -56 -30 -68 -42 -58L-18 -98C-8 -90 8 -90 18 -98ZM26 -58L54 -16C38 -28 18 -14 0 -26C-18 -14 -38 -28 -54 -16L-26 -58C-10 -48 10 -48 26 -58Z", "#fff", 0) : ""));
const skyen = (x, y, s) => G(x, y, s, F.folk.sky("#fff"));
const gapahuk = sno => P("M-86 0V-62M86 0V-92", "none", 11) + P("M-86 0V-62M86 0V-92", "none", 6, 'style="stroke:#a87848"') + P("M-100 -52L104 -106L112 -92L-92 -36Z", "#b98552") + P("M-70 0L-62 -44L92 -86V0Z", "#5d4630", 2) + P("M-100 -52L104 -106L112 -92L-92 -36Z", sno ? "#fff" : "#b98552") + (sno ? "" : P("M-60 -62L-54 -48M-20 -73L-14 -58M20 -84L26 -69M60 -94L66 -80", "none", 2));
const hi = (tid) => P("M-88 4C-80 -52 -34 -74 4 -70C52 -68 84 -34 92 4Z", TIDER[tid].mork) + (TIDER[tid].sno ? P("M-70 -30C-50 -62 -20 -74 4 -70C40 -70 62 -52 76 -28C50 -40 30 -36 8 -42C-20 -36 -46 -44 -70 -30Z", "#fff", 0) : "") + E(6, -16, 27, 20, "#2a2026") + P("M-34 -36C-20 -26 -26 -12 -34 2M44 -40C34 -28 40 -14 48 2", "none", 4, 'style="stroke:#7a5636"') + P("M-24 4C-10 -4 24 -4 40 4Z", "#d8b277", 1.6);
const bukta = (tid, inni, alt, { bak = "", sol = true, H = 620, tre = true, huk = true } = {}) => {
  const t = TIDER[tid], n = "n1b" + (++bnr), g = (k, [a, b], y0, y1) => `<linearGradient id="${n}${k}" x1="0" x2="0" y1="${y0}" y2="${y1}" gradientUnits="userSpaceOnUse"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const land = "M-10 318C160 286 330 300 470 300C560 300 610 318 624 352C640 396 690 416 734 470C770 514 786 560 800 640H-10Z";
  let s = g("h", t.himmel, 0, 270) + g("s", t.hav, 262, 620) + `<rect width="1000" height="${H}" fill="url(#${n}h)"/>`;
  if (sol) s += G(tid === "desember" ? 742 : 884, tid === "desember" ? 214 : tid === "juni" ? 72 : tid === "oktober" || tid === "mars" ? 122 : 92, tid === "desember" ? .8 : 1, C(0, 0, 34, tid === "desember" ? "#ffb27a" : "#ffd23f", 2.6) + [...Array(12)].map((_, i) => `<path d="M0 -42V-55" stroke="${tid === "desember" ? "#ffb27a" : "#f5a81c"}" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join(""));
  s += skyen(560, 66, .95) + skyen(334, 44, .6) + (tid === "oktober" || tid === "desember" ? skyen(700, 118, .8) : "");
  s += P("M560 266L650 196L706 240L770 176L846 238L904 204L1010 262V290H540Z", t.sno ? "#e8eef7" : "#9db8cf", 2) + (t.sno ? "" : P("M744 200L770 176L798 199L784 208L770 198L756 210Z", tid === "juni" || tid === "august" ? "#b9cfdf" : "#fff", 0));
  s += `<rect y="264" width="1000" height="${H - 264}" fill="url(#${n}s)"/><path d="M430 264H1000" stroke="${S}" stroke-width="1.8" opacity=".5"/>`;
  s += P("M-10 262C80 190 200 176 300 214C380 170 480 190 560 268V330H-10Z", t.aas[0], 2) + P("M-10 296C60 232 170 250 250 262C350 226 450 250 566 292V340H-10Z", t.aas[1], 2);
  s += [[40, 312, .72], [112, 304, .9], [246, 306, .66], [300, 300, .86], [356, 306, .62], [540, 308, .5], [576, 314, .4]].map(q => grant(...q, t.gran, t.sno)).join("");
  s += `<path d="${land}" fill="${t.strand}" stroke="${t.strand}" stroke-width="52" stroke-linejoin="round"/><path d="${land}" fill="${t.mark}" stroke="${S}" stroke-width="2"/>`;
  s += `<path d="M640 344C660 392 712 410 760 462C800 512 812 560 826 620" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>` + bolge(720, 330, 90) + bolge(850, 392, 120) + bolge(790, 300, 60) + bolge(870, 560, 100);
  if (t.flekker) s += [[70, 556, 90, 15], [330, 400, 80, 11], [420, 596, 130, 15], [560, 470, 58, 9], [250, 340, 70, 7]].map(([x, y, a, b]) => E(x, y, a, b, "#fff", 0) + E(x + a * .5, y + 4, a * .6, b * .8, "#fff", 0)).join("");
  if (t.sno) s += [[120, 590, 170, 15], [520, 420, 130, 10], [420, 560, 150, 12]].map(([x, y, a, b]) => E(x, y, a, b, t.mork, 0, 'opacity=".55"')).join("");
  s += G(486, 372, .94, hi(tid)) + (huk ? G(336, 402, .96, gapahuk(t.sno)) : "") + bak;
  if (tre) s += E(150, 478, 118, 12, t.mork, 0, 'opacity=".7"') + plante("bjork", 150, 486, 372, { tid: t.tre });
  // Steinen der Selma pleier å ligge
  s += P("M742 560C736 528 772 498 822 500C872 494 930 516 936 552C940 576 900 584 842 584C786 586 746 584 742 560Z", "#9aa3ad") + P("M768 540C790 516 838 512 876 522", "none", 3, 'style="stroke:#d3dae1"') + (t.sno ? P("M752 536C768 512 794 500 822 500C864 496 908 508 926 532C890 524 880 534 850 526C812 536 786 524 752 536Z", "#fff", 0) : "") + `<path d="M716 580q12 -9 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>`;
  return scene(1000, H, s + inni, alt);
};
BOKER_V: {
}
globalThis.__n1 = { N, plante, dyr, stovel, bukta, TIDER, grant, gapahuk, hi, skyen };
bok("natur-1", { navn: "Naturfag 1", under: "Gåten i Lurebukta", fag: ["natur"], trinn: 1, sett: ["natur-2"], tegn: ["folk", "kropp", "natur", "dyr", "stoff", "jord", "rom", "fysikk"], om: "x", ord: {} }, () => [
{ navn: "Auto", laer: ["x"], sam: ["x"], del: ["nf1-sanser"].map(id => ({ navn: id, ferd: [id], inn: ["x"] })) }
]);
}
