/* Musikk 10: «Ventemusikken». Siste bok før målene etter 10. trinn. Lomvær kommune, menneskene, dokumentene og ventemusikken er funnet på (boka sier det selv i innledningen til kapittel 1). Musikken ellers, loven, tallene og historien er ekte.

   DATOENE (regnet over med skript): mandag 11. januar 2027 saken kommer. Torsdag 29. april konserten. Fredag 30. april slås telefonsystemet av. Lønnslista er fra oktober 1994, avtalen fra mandag 17. oktober 1994, musikken på lufta tirsdag 1. november 1994. Kassetten er fra torsdag 12. mars 1998. «Rettingen» ble gjort tirsdag 14. juni 2011.
   VENTEMUSIKKEN: 8 takter i 4/4 på 60 slag i minuttet = 32 slag = 32 sekunder. Første tone i hver takt (eneren) i 1994-utgaven: B E A H E G G E = BEA HEGGE, med norske tonenavn. 2011-utgaven har H først (HEA HEGGE), og et engelsk noteprogram skriver BEA BEGGE.
   Leverandøren rettet bare melodien. Bassen spiller fortsatt B og D i takt 1, men det hører ingen i telefonen (smalt lydbånd). I 2D oppdager Risten det i filen. Akkorden G7 i takt 1 er det 10B gjetter ut fra melodien alene; egentlig er den B.
   LØSNINGEN skal ikke røpes i ordliste, alt-tekster, kapittelnavn, bakside, oppslag eller forside. Den kommer i 6C. Sporene: lappen «Jeg har signert på eneren» (kap. 1), pianostemmeren (1B), filen (2B, 2D), stemmelista inne i pianoet «B.H.» (2E), kassetten (3C), navn i toner (4A), programmet fra 1994 (5A), lønnslista (5B).
   Hjelperne deles gjennom BOKER["musikk-10"].v(). Kapittel 1 står her, resten i musikk-10b.js … */
{
const S = "#1d2433", NATT = "#22304a", PAPIR = "#fbf8f0", GUL = "#f0b429", ROD = "#c8483a", BLA = "#2f6fb0", GRONN = "#3f8562", ORA = "#dd8b3b", LILLA = "#7460a8", TURKIS = "#2c8f95", GRA = "#8b93a5", LYS = "#eef1f6";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const strek = (d, s = S, w = 2, x = "") => P(d, "none", w, s, x);
const TX = (x, y, t, { s = 18, a = "middle", f = S, v = 700, ff = "", k = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${ff ? ` font-family="${ff}"` : ""} ${k}>${String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;
const pil = (x1, y1, x2, y2, f = S, w = 2.6) => { const v = Math.atan2(y2 - y1, x2 - x1), q = a => `${rd(x2 - Math.cos(v + a) * 11)} ${rd(y2 - Math.sin(v + a) * 11)}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}M${q(.5)}L${rd(x2)} ${rd(y2)}L${q(-.5)}`, f, w); };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const id = () => "mu10" + (++nr).toString(36);
const flate = (x, y, b, h, l, r = 0) => { const i = id(); return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="url(#${i})"/>`; };
const klipp = (form, inni) => { const i = id(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const instr = (n, x, y, b, h = b) => inn(F.instrument(n, { b: 120, skygge: false }), x, y, b, h);

/* ---------- Ventemusikken ---------- */
const MEL94 = "Bb4:1.5 A4:.5 F4:2 | E4 F4 G4:2 | A4 G4:.5 A4:.5 C5:2 | H4 A4 G4:2 | E4 A4:.5 H4:.5 C5:2 | G4 A4 H4:2 | G4 A4 G4:2 | E4:4", BASS94 = "Bb2:2 D3:2 | C3:2 E3:2 | F2:2 A2:2 | G2:2 H2:2 | A2:2 C3:2 | E2:2 G2:2 | C3:2 G2:2 | C3:4";
const VENT = { mel94: MEL94, mel11: MEL94.replace("Bb4", "H4"), bass94: BASS94, bass11: BASS94, akk94: ["Bb", "C", "F", "G", "Am", "Em", "C", "C"], akk11: ["G7", "C", "F", "G", "Am", "Em", "C", "C"] };
/* Akkordene i boka, lagt nær hverandre. Internasjonale navn her (Bb = norsk B, H skrives H) */
const AK = { C: "C4+E4+G4", Dm: "D4+F4+A4", Em: "H3+E4+G4", F: "C4+F4+A4", G: "H3+D4+G4", Am: "C4+E4+A4", Fm: "C4+F4+Ab4", Bb: "Bb3+D4+F4", G7: "H3+F4+G4", C7: "Bb3+E4+G4", Cmaj7: "H3+E4+G4", Csus4: "C4+F4+G4", Gsus4: "C4+D4+G4", A7: "C#4+E4+G4", D: "D4+F#4+A4", Bm: "D4+F#4+H4", A: "C#4+E4+A4", E7: "H3+D4+G#4", E: "H3+E4+G#4", Ab: "C4+Eb4+Ab4", Dm7: "C4+F4+A4", Hdim: "H3+D4+F4", "Am7": "C4+E4+G4+A4", H: "H3+D#4+F#4", D7: "C4+D4+F#4", Eb: "Bb3+Eb4+G4", Gm: "Bb3+D4+G4", Cm: "C4+Eb4+G4" };
const BT = { C: "C3", D: "D3", E: "E2", F: "F2", G: "G2", A: "A2", H: "H2", Bb: "Bb2", Ab: "Ab2", Eb: "Eb3", B: "H2" };
const grunn = a => BT[(/^[A-H]b?/.exec(a) || ["C"])[0]];
// En akkordrekke som kan høres: «C Am F:2 G:2», bassen etter skråstreken (C/H)
const rekke = (s, { bpm = 84, i = "piano", gj, mel, mi = "floyte", bass = "elbass", tr } = {}) => { const l = s.split(" ").map(x => { const [a, d = 4] = x.split(":"), [k, b] = a.split("/"); return { k, d: +d, b: b ? BT[b] : grunn(k) }; }); return { bpm, ...(gj ? { gj } : {}), ...(tr ? { tr } : {}), spor: [...(mel ? [{ n: mel, i: mi, s: .95 }] : []), { n: l.map(x => `${AK[x.k]}:${x.d}`).join(" "), i, s: .5 }, { n: l.map(x => `${x.b}:${x.d}`).join(" "), i: bass, s: .75 }] }; };
const ventStk = (aar = 11, { bass = true, komp = false, bpm = 60, i = "vibrafon" } = {}) => ({ bpm, spor: [{ n: VENT["mel" + aar].replace(/ \|/g, ""), i, s: .9 }, ...(bass ? [{ n: VENT["bass" + aar].replace(/ \|/g, ""), i: "kontrabass", s: .8 }] : []), ...(komp ? [{ n: VENT["akk" + aar].map(a => `${AK[a]}:4`).join(" "), i: "svev", s: .3 }] : [])] });
const akkOver = (n, akk) => { const ut = []; let k = 0; n.split(" | ").forEach((t, i) => { ut[k] = akk[i]; k += t.split(" ").length; }); return Array.from(ut, x => x || ""); };
const ventNoter = (aar = 11, { akk = true, b = 600, ...v } = {}) => F.hor(ventStk(aar, { bass: false }), { t: "Hør", takt: "4/4", b, maks: 640, ...(akk ? { akk: akkOver(VENT["mel" + aar], VENT["akk" + aar]) } : {}), alt: "Noter til ventemusikken, åtte takter i fire firedeler", ...v });
/* ---------- Partitur ---------- stemmene under hverandre med like brede takter. stemmer: [{ navn, n, nokkel: "g" | "f" | "slag", tx: [stavelser], f: farge }]. fra: nummeret på den første takten, per: takter på hver linje */
const GN = `<path d="M1.5 4.2C-4.6 6.6-8.4 1.6-6.6-3.4-4.6-8.8 3.4-10.2 8.4-6 14.6-.8 11.6 10 1.6 10.4-9.4 10.8-16 2-14.4-8.4-12.6-19.6 2.6-25.8 6.4-36.4 8.4-42.4 6.6-49.6 3.4-49.6-1-49.6-3-41.4-1.4-31.4L5 14.6C6.2 22.4 2 26.4-2.6 25.6" fill="none" stroke="${S}" stroke-width="2.7" stroke-linecap="round"/><circle cx="-3" cy="21.8" r="4" fill="${S}"/>`, FN = `<circle cx="-7.5" cy="1.5" r="4" fill="${S}"/><path d="M-8 1C-9-6-3-10.5 3-9.5 9.5-8.5 11 -2 9.5 5 7.5 14-1 22-11 27" fill="none" stroke="${S}" stroke-width="3.1" stroke-linecap="round"/><circle cx="16" cy="-5" r="2.2" fill="${S}"/><circle cx="16" cy="5" r="2.2" fill="${S}"/>`;
const partitur = (stemmer, { fra = 1, per = 4, toneart = 0, b = 640, alt, ruter = [], navnB = 92, akk = [], luft = 0, maks } = {}) => {
  const TR = "CDEFGAB", pos = t => { const m = /^([A-H])([#b]?)(\d)$/.exec(t); return [TR.indexOf(m[1] === "H" ? "B" : m[1]) + 7 * +m[3], m[2]]; }, takter = stemmer.map(s => s.n.split(" | ")), nT = takter[0].length, linjer = Math.ceil(nT / per), hodeB = navnB + 30 + Math.abs(toneart) * 8, w = (b - hodeB - 6) / per, k = .68;
  const hoyde = s => s.nokkel === "slag" ? 34 + (s.tx ? 20 : 0) : 54 + (s.tx ? 14 : 0) + luft, fall = stemmer.map(() => 0); let y0 = 22, ut = "";
  const fast = {}; (toneart > 0 ? ["F", "C", "G", "D"].slice(0, toneart) : ["B", "E", "A"].slice(0, -toneart)).forEach(x => { fast[x] = toneart > 0 ? "#" : "b"; });
  for (let L = 0; L < linjer; L++) {
    let y = y0; const topp = y + 12; if (akk.length) y += 16; const Y = stemmer.map(s => { const u = y + (s.nokkel === "slag" ? 12 : 16); y += hoyde(s); return u; }), bunn = Y[Y.length - 1] + (stemmer[stemmer.length - 1].nokkel === "slag" ? 14 : 28);
    for (let t = 0; t < per && L * per + t < nT; t++) { const nrT = L * per + t; ut += TX(hodeB + t * w + 4, y0 + 6, String(fra + nrT), { s: 15, a: "start", f: "#5a6480" }); if (akk[nrT]) ut += TX(hodeB + t * w + 22, y0 + 7, akk[nrT].replace(/^B(?!b)/, "H").replace("Bb", "B"), { s: 16, a: "start" }); }
    stemmer.forEach((s, si) => { const y1 = Y[si], slag = s.nokkel === "slag", yl = slag ? 8 : 0, farge = s.f || S;
      ruter.filter(r => r[0] === si && r[1] >= L * per && r[1] < (L + 1) * per).forEach(r => { ut += R(hodeB + (r[1] - L * per) * w + 1, y1 - 12, w - 2, slag ? 38 : 50, "#ffe08a", 6, 0); });
      ut += slag ? strek(`M${navnB} ${y1 + yl}H${b - 6}`, "#6b7490", 1.2) : strek([0, 7, 14, 21, 28].map(q => `M${navnB} ${y1 + q}H${b - 6}`).join(""), "#8b93aa", 1);
      ut += TX(navnB - 8, y1 + (slag ? 13 : 19), s.navn, { s: s.navn.length > 9 && navnB < 110 ? 13 : 16, a: "end", f: farge }) + (slag ? P(`M${navnB + 9} ${y1 + 1}v14M${navnB + 14} ${y1 + 1}v14`, "none", 3) : G(navnB + 14, y1 + (s.nokkel === "f" ? 7 : 21), k, s.nokkel === "f" ? FN : GN));
      if (!slag) Object.keys(fast).forEach((f, i) => { const bunnT = s.nokkel === "f" ? 18 : 30, p = { F: 38, C: 35, G: 39, D: 36, B: 34, E: 37, A: 33 }[f] - (s.nokkel === "f" ? 14 : 0), yy = y1 + 28 - (p - bunnT) * 3.5, x = navnB + 28 + i * 8; ut += toneart > 0 ? strek(`M${x - 1.5} ${yy - 6}v12.5M${x + 1.5} ${yy - 6.6}v12.5M${x - 3.4} ${yy - 1}l6.8-1.8M${x - 3.4} ${yy + 3.2}l6.8-1.8`, S, 1.3) : strek(`M${x - 2} ${yy - 10}v14c3-1.6 5-3.4 4.8-5.6-.3-2-3-1.9-4.8 .1`, S, 1.3); });
      for (let t = 0; t < per && L * per + t < nT; t++) { const x0 = hodeB + t * w, px = p => x0 + 13 + p * (w - 18) / 4; let p = 0; const l = takter[si][L * per + t].split(" ").map(z => { const [a, d = "1"] = z.split(":"), o = { a, d: +d, p }; p += +d; return o; });
        ut += strek(`M${rd(x0 + w)} ${y1 + (slag ? 0 : 0)}V${y1 + (slag ? 16 : 28)}`, S, 1.3);
        if (l.length === 1 && l[0].a === "r") { ut += slag ? R(x0 + w / 2 - 7, y1 + 8, 14, 4, S, 0, 0) : R(x0 + w / 2 - 7, y1 + 7, 14, 4, S, 0, 0); continue; }
        l.forEach(o => { o.x = px(o.p); if (o.a === "r") return; if (slag) { o.y = 8; return; } const [q, f] = pos(o.a); o.y = 28 - (q - (s.nokkel === "f" ? 18 : 30)) * 3.5; o.fort = f !== (fast[o.a[0]] || "") ? f || "n" : ""; });
        l.forEach((o, i) => { const X = o.x; if (o.a === "r") { ut += o.d >= 2 ? R(X - 5, y1 + (slag ? 4 : 10), 12, 4, S, 0, 0) : o.d >= 1 ? P(`M${X - 1} ${y1 + (slag ? 0 : 5)}l4.6 5.8-3.6 4.6 4.2 5.6c-4.2-1.8-6.4.4-3 4.2`, "none", 1.8) : C(X - 2, y1 + (slag ? 6 : 11), 1.9, S, 0) + strek(`M${X - 2} ${y1 + (slag ? 7 : 12)}q4 1 5.4-1.8l-3.6 11.5`, S, 1.5); return; }
          const yy = y1 + o.y, opp = slag || o.y >= 14, sx = X + (opp ? 4.2 : -4.2), ende = opp ? yy - 21 : yy + 21; if (!slag) for (let g = -7; g >= o.y - .1; g -= 7) ut += strek(`M${X - 7} ${y1 + g}h14`, S, 1.1); if (!slag) for (let g = 35; g <= o.y + .1; g += 7) ut += strek(`M${X - 7} ${y1 + g}h14`, S, 1.1);
          ut += E(X, yy, o.d >= 4 ? 5.4 : 4.7, 3.4, o.d >= 2 ? "#fff" : farge, o.d >= 2 ? 2 : 0, farge, `transform="rotate(-20 ${rd(X)} ${rd(yy)})"`); if (o.d < 4) ut += strek(`M${rd(sx)} ${rd(yy)}V${rd(ende)}`, farge, 1.5); if ([3, 1.5].includes(o.d)) ut += C(X + 9, yy - (Math.round(o.y / 3.5) % 2 ? 0 : 3.5), 1.7, S, 0);
          if (o.fort === "#") ut += strek(`M${X - 11.5} ${yy - 6}v12.5M${X - 8.5} ${yy - 6.6}v12.5M${X - 13.4} ${yy - 1}l6.8-1.8M${X - 13.4} ${yy + 3.2}l6.8-1.8`, S, 1.2);
          const n = l[i + 1], f = l[i - 1], par = o.d === .5 && o.p % 1 === 0 && n && n.a !== "r" && n.d === .5; if (par) { const o2 = slag || n.y >= 14, ny = y1 + n.y, e2 = o2 ? ny - 21 : ny + 21; ut += o2 === opp ? P(`M${rd(sx)} ${rd(ende)}L${rd(n.x + (o2 ? 4.2 : -4.2))} ${rd(e2)}`, "none", 3.4, farge) : strek(`M${rd(sx)} ${rd(ende)}q1 4 4 7`, farge, 1.8) + strek(`M${rd(n.x + (o2 ? 4.2 : -4.2))} ${rd(e2)}q1 4 4 7`, farge, 1.8); } else if (o.d === .5 && !(f && f.d === .5 && f.a !== "r" && f.p % 1 === 0)) ut += strek(`M${rd(sx)} ${rd(ende)}q1 ${opp ? 4 : -4} 5 ${opp ? 8 : -8}`, farge, 1.8); });
        if (s.tx) { const o = l.filter(q => q.a !== "r"), y2 = y1 + (slag ? 36 : 47 + Math.min(luft, 5)); o.forEach(q => { const u = s.tx[fall[si]++]; if (u && u !== "_") ut += TX(q.x, y2, u, { s: b / per > 300 ? 13 : 13.5, v: s.fet && s.fet.test(u) ? 800 : 500, f: s.fet && s.fet.test(u) ? farge : S }); }); } } });
    ut += strek(`M${navnB} ${Y[0]}V${bunn - (stemmer[stemmer.length - 1].nokkel === "slag" ? -2 : 0)}`, S, 2); y0 = y + 20;
  }
  const h = y0 - 14; return fig(b, h, R(0, 0, b, h, "#fffefa", 10, 1.6, "#c9cfdd") + ut, alt || `Partitur med ${stemmer.length} stemmer og ${nT} takter: ${stemmer.map(s => s.navn).join(", ")}`, maks || b);
};

/* ---------- Telefonen og køen ---------- */
const telefon = (x, y, s = 1, { roret = true, farge = "#d9d2c3" } = {}) => G(x, y, s, E(0, 74, 118, 13, "rgba(20,25,45,.2)", 0) + P("M-104 66C-104 30 -82 -6 -56 -14H56C82 -6 104 30 104 66C104 74 98 78 90 78H-90C-98 78 -104 74 -104 66Z", farge, 2.6) + R(-46, 0, 92, 66, "#cfc7b5", 8, 2) + seri(12, i => R(-39 + i % 3 * 27, 6 + Math.floor(i / 3) * 14.6, 24, 11, "#fbf8f0", 3, 1.6)) + C(70, 34, 6, GUL, 1.8) + (roret ? P("M-112 -44C-112 -62 -96 -66 -78 -62C-40 -52 40 -52 78 -62C96 -66 112 -62 112 -44V-24C112 -16 106 -13 98 -13H74C66 -13 62 -18 62 -26C40 -34 -40 -34 -62 -26C-62 -18 -66 -13 -74 -13H-98C-106 -13 -112 -16 -112 -24Z", farge, 2.6) : ""));
const sno = (x, y, n, { b = 15, h = 12, f = "#b9b09c" } = {}) => strek(`M${x} ${y}` + seri(n, () => `c${b * .9} ${-h} ${b * 1.1} ${h} ${b * .35} ${h}s${-b * .45} ${-h * 2} ${b * .65} ${-h}`), f, 3);
// Skjermen med kønummeret
const display = (x, y, n, { b = 250, h = 104 } = {}) => R(x, y, b, h, "#10161f", 10, 3, "#5b6474") + TX(x + b / 2, y + 28, "DU ER NUMMER", { s: 17, f: "#7ee0a0", ff: "monospace" }) + TX(x + b / 2, y + 70, n, { s: 40, f: "#a8f5c2", ff: "monospace" }) + TX(x + b / 2, y + 93, "I KØEN", { s: 17, f: "#7ee0a0", ff: "monospace" });
const kapbilde = (n, ins, alt) => fig(640, 212, klipp('<rect width="640" height="212" rx="14"/>', flate(0, 0, 640, 212, ["#2a3a58", "#1c2740"]) + strek([64, 78, 92, 106, 120].map(y => `M0 ${y}H640`).join(""), "rgba(255,255,255,.16)", 1.4) + R(0, 168, 640, 50, "#6d5642", 0, 0) + strek("M0 168H640", "#4d3b2c", 3) + telefon(140, 104, .92) + ins.map((q, i) => instr(q, 268 + i * (ins.length > 2 ? 40 : 54), 74, 92)).join("") + display(382, 32, n, { b: 226 })), alt || "En kontortelefon ved siden av noen instrumenter. En skjerm viser nummeret i køen", 640);

/* ---------- Små figurer til flere kapitler ---------- */
const energi = (l, { navn, alt, y = "Energi", nr = true } = {}) => { const w = 580 / l.length; return fig(640, 236, R(0, 0, 640, 236, "#f8f9fc", 12, 1.6, "#c9cfdd") + TX(14, 26, y, { s: 17, a: "start" }) + l.map((v, i) => R(40 + i * w + 5, 178 - v * 27, w - 10, v * 27, ["#a9c4e4", "#8fb4dd", "#f3cd73", "#eda25a", "#d9654f"][v - 1], 5, 2) + (nr ? TX(40 + i * w + w / 2, 200, i + 1, { s: 18 }) : "") + (navn ? TX(40 + i * w + w / 2, nr ? 222 : 204, navn[i], { s: nr ? 15 : 17, v: 500 }) : "")).join("") + strek("M30 178H620", S, 2.4), alt || "Søyler som viser energien i hver låt, fra 1 til 5: " + l.join(", "), 600); };
const skjema = (rader, h = 34) => `<table class="b-tab" style="width:100%">${rader.map((r, i) => `<tr>${r.map(c => i ? `<td style="height:${h}px">${T(c)}</td>` : `<th>${T(c)}</th>`).join("")}</tr>`).join("")}</table>`;
const lapp = (l, { b = 520, alt, s = 24, vri = -1.4 } = {}) => { const h = 58 + l.length * 36; return fig(b + 20, h + 26, G(12, 16, 1, R(5, 7, b, h, "rgba(20,25,45,.18)", 3, 0) + R(0, 0, b, h, "#fff7d2", 3, 1.6, "#cdbb7a") + l.map((t, i) => TX(28, 56 + i * 36, t, { s, a: "start", v: 500, f: "#24427c", ff: "'Bradley Hand','Segoe Print','Comic Sans MS',cursive", k: 'font-style="italic"' })).join(""), vri), alt || "En håndskrevet lapp: " + l.join(" "), 520); };
const VERSSTIL = "<style>.b-les:has(.m10-vers) .b-dikt{display:grid;grid-template-columns:repeat(auto-fit,minmax(14em,1fr));gap:.2em 1.4em;max-width:none}.b-les:has(.m10-vers) .b-dikt p{margin:.35em 0;break-inside:avoid}@media print{.b-les:has(.m10-vers) figure{break-inside:auto}.b-les:has(.m10-vers) mus-spill{break-inside:avoid}.b-les:has(.m10-vers) .b-dikt{display:block;columns:2;column-gap:1em}}</style><i class=\"m10-vers\" hidden></i>";
// En hel sang: noter, alle versene, opphav og «Slik gjør dere»
// Akkordene over notene skrives som i resten av boka: Ess og Ass, ikke Eb og Ab
const norskeAkk = h => h.replace(/>([EA])b(m?7?)</g, ">$1ss$2<");
const sang = (id, { akk = true, b = 600, gjor, t, tittel, vers = true, noter = {}, oversatt = false, navn = "Slik gjør dere", ekstra = "", deler, opph } = {}) => { const s = F.SANGER[id], nT = s.akk ? s.akk.split("|").length : s.n.split("|").length, bit = deler || (nT > 13 ? [[1, Math.ceil(nT / 16) * 4], [Math.ceil(nT / 16) * 4 + 1, nT]] : null), v = vers === false || (s.vers || []).length === 1 && s.tx ? [] : (s.vers || []).map(q => q.replace(/ ?:\|/g, " (to ganger)")), fler = v.length > 1; let k = 0;
  const l = [{ les: tittel || s.t, ...(v.length ? { dikt: true } : {}), tekst: v.map(q => /^(Refreng|Omkved|Bro)/.test(q) || !fler ? q : `**${++k}.** ${q}`).join("\n\n"), av: opph || s.o, f: norskeAkk(bit ? bit.map(d => F.sang(id, { b, maks: 640, akk, ...noter, takter: d })).join("") : F.sang(id, { b, maks: 640, akk, ...noter })) + ekstra + VERSSTIL, t }];
  if (oversatt) l.push({ f: F.sangtekst(id, { vers: [], uttale: true, oversatt: true, tittel: false }) }); if (gjor) l.push({ gjor, navn }); return l; };
const O = (grad, sp, svar, mer) => ({ grad, sp, svar, ...mer });
const liten = (svg, b) => `<div style="max-width:${b}px;margin:0 auto">${svg}</div>`;
// Besifringsark: én rute per takt. "|:" og ":|" gjentar, "1:Am" og "2:Am" er første og andre hus
const ark = (l, { per = 4, tittel = "", alt } = {}) => { const T0 = []; let rep = false; l.forEach(x => { if (x === "|:") rep = true; else if (x === ":|") T0[T0.length - 1].slutt = true; else { const m = /^([12])([:+])(.*)$/.exec(x); T0.push({ a: m ? m[3] : x, hus: m ? m[1] : "", ny: !!m && m[2] === ":", start: rep }); rep = false; } }); const w = 590 / per, top = tittel ? 44 : 16, rader = Math.ceil(T0.length / per), h = top + rader * 74 + 8, pr = (x, y) => C(x, y + 14, 3.2, S, 0) + C(x, y + 27, 3.2, S, 0);
  return fig(620, h, R(0, 0, 620, h, "#fffefa", 10, 1.6, "#c9cfdd") + (tittel ? TX(16, 28, tittel, { s: 19, a: "start" }) : "") + T0.map((q, i) => { const x = 15 + i % per * w, y = top + 14 + Math.floor(i / per) * 74; return strek(`M${x} ${y}v42`, S, q.start ? 5 : 1.8) + (q.start ? pr(x + 10, y) : "") + strek(`M${x + w} ${y}v42`, S, q.slutt || i === T0.length - 1 ? 5 : 1.8) + (q.slutt ? pr(x + w - 10, y) : "") + (q.hus ? strek(q.ny ? `M${x + 3} ${y + 2}v-13h${w - 6}` : `M${x - 3} ${y - 11}h${w}`, S, 1.8) + (q.ny ? TX(x + 12, y + 4, q.hus + ".", { s: 15, a: "start" }) : "") : "") + TX(x + w / 2, y + 30, q.a, { s: 23 }); }).join(""), alt || "Et besifringsark med én akkordrute per takt", 600); };
// Hvor lydene ligger i hertz (logaritmisk). l: [navn, fra, til, farge]. bånd: et område som vises med lys flate
const HZX = f => 20 + Math.log(f / 20) / Math.log(1000) * 600;
const omrade = (l, { band, alt, bandnavn = "" } = {}) => { const h = l.length * 38 + 62, t = band ? 30 : 10; return fig(640, h + t, R(0, 0, 640, h + t, "#f8f9fc", 10, 1.6, "#c9cfdd") + (band ? R(HZX(band[0]), 28, HZX(band[1]) - HZX(band[0]), h - 40, "#ffe9ad", 6, 1.6, "#d9a92e") + TX((HZX(band[0]) + HZX(band[1])) / 2, 21, bandnavn, { s: 17 }) : "") + l.map(([n, a, b, f], i) => { const x = HZX(a), w = HZX(b) - x, y = t + 6 + i * 38, inni = w > n.length * 10 + 14; return R(x, y, w, 28, f, 6, 1.8) + TX(inni ? x + w / 2 : x + w + 8 > 500 ? x - 8 : x + w + 8, y + 20, n, { s: 17, a: inni ? "middle" : x + w + 8 > 500 ? "end" : "start", f: inni ? "#fff" : S }); }).join("") + strek(`M20 ${h + t - 40}H620`, S, 2) + [20, 100, 300, 1000, 3400, 10000].map(f => strek(`M${HZX(f)} ${h + t - 44}v9`, S, 2) + TX(HZX(f), h + t - 14, f >= 10000 ? "10 000" : f >= 1000 ? String(f).replace(/(\d)(\d{3})/, "$1 $2") : f, { s: 16, v: 500, a: f === 20 ? "start" : "middle" })).join("") + TX(628, h + t - 14, "Hz", { s: 16, a: "end", v: 500 }), alt || "Hvor lydene ligger fra dypt til lyst, målt i hertz: " + l.map(q => `${q[0]} ${q[1]} til ${q[2]}`).join(", "), 640); };
// Akkordrekker som både kan sees og høres. l: [navn, "C F G C:8"]. merk: { rad: [akkordnummer] } framhever ruter
const norskA = a => a.replace(/^B(?!b)/, "H").replace(/^Bb/, "B").replace(/\/B(?!b)/, "/H").replace("#", "♯").replace(/^(E|A)b/, (_, x) => x + "ss");
const akkrad = (l, { merk = {}, hv = 150, lyd = true, alt } = {}) => { const mest = Math.max(...l.map(x => x[1].split(" ").length)), w = (632 - hv) / mest, h = l.length * 54 + 6; return fig(640, h, l.map(([n, r], i) => TX(hv - 12, 38 + i * 54, n, { s: 17, a: "end", f: "var(--ink)" }) + r.split(" ").map((a, k) => { const m = (merk[i] || []).includes(k); return R(hv + k * w + 3, 10 + i * 54, w - 6, 42, m ? "#ffd977" : "#e6edf7", 7, m ? 2.8 : 1.6, m ? "#a86f00" : "#8b9ab5") + TX(hv + k * w + w / 2, 38 + i * 54, norskA(a.split(":")[0]), { s: 20 }); }).join("")).join(""), alt || l.map(([n, r]) => `${n}: ${r.split(" ").map(a => norskA(a.split(":")[0])).join(", ")}`).join(". "), 640) + (lyd ? F.lyder(l.map(x => rekke(x[1])), { navn: l.map(x => x[0]) }) : ""); };
// Arrangement med spor nedover og deler bortover. spor: { navn: [0/1 per del] }
const sporkart = (deler, takter, spor, { alt } = {}) => { const hv = 104, sum = takter.reduce((a, b) => a + b, 0), W = 528, xs = takter.map((_, i) => hv + takter.slice(0, i).reduce((a, b) => a + b, 0) / sum * W), n = Object.keys(spor), FG = [ROD, BLA, GRONN, ORA, LILLA, TURKIS]; return fig(640, n.length * 40 + 64, deler.map((d, i) => TX(xs[i] + takter[i] / sum * W / 2, 20, d, { s: 17, f: "var(--ink)" }) + TX(xs[i] + takter[i] / sum * W / 2, n.length * 40 + 56, takter[i], { s: 16, v: 500, f: "var(--ink)" })).join("") + TX(4, n.length * 40 + 56, "takter", { s: 16, v: 500, a: "start", f: "var(--ink)" }) + n.map((s, r) => TX(4, 54 + r * 40, s, { s: 17, a: "start", f: "var(--ink)" }) + deler.map((_, i) => R(xs[i] + 2, 32 + r * 40, takter[i] / sum * W - 4, 32, spor[s][i] ? FG[r % 6] : "#eef1f6", 5, 1.4, spor[s][i] ? S : "#c9cfdd")).join("")).join(""), alt || "Arrangement: " + deler.map((d, i) => `${d} (${takter[i]} takter): ${n.filter(s => spor[s][i]).join(", ")}`).join(". "), 640); };
// Formasjoner sett ovenfra
const FORMER = { "V-form": [[30, 26], [62, 52], [94, 78], [126, 52], [158, 26]], sikksakk: [[22, 34], [58, 74], [94, 34], [130, 74], [166, 34]], klynge: [[76, 40], [108, 36], [94, 58], [70, 70], [118, 66]], diagonal: [[28, 24], [61, 39], [94, 54], [127, 69], [160, 84]] };
const formasjoner = navn => fig(640, 176, navn.map((n, i) => G(10 + i * (640 / navn.length), 0, 1, R(0, 6, 640 / navn.length - 20, 116, "#e9eef6", 8, 1.8, "#9aa6bd") + FORMER[n].map(([x, y]) => C(x * (640 / navn.length - 20) / 188, 14 + y, 9.5, ORA, 2)).join("") + TX((640 / navn.length - 20) / 2, 142, "publikum", { s: 15, v: 500, f: "#5a6480" }) + TX((640 / navn.length - 20) / 2, 166, n, { s: 18 }))).join(""), "Formasjoner sett ovenfra, med publikum nederst: " + navn.join(", "), 640);

/* ---------- Forsiden ---------- telefonen midt på, og ledningen blir til fem notelinjer */
const forsida = () => { const linjer = [0, 1, 2, 3, 4].map(i => 250 + i * 34), y = p => 386 - (p - 30) * 17, toner = [[34, 1], [33, .5], [31, 2], [30, 1], [31, 1], [32, 2], [33, 1], [32, .5], [33, .5], [35, 2], [34, 1]];
  const bue = q => `M-20 ${q + 60}C160 ${q - 60} 330 ${q + 40} 520 ${q}S860 ${q - 60} 1020 ${q + 20}`;
  return fig(1000, 880, klipp('<rect width="1000" height="880" rx="26"/>', flate(0, 0, 1000, 880, ["#1a2742", "#2c4468", "#c77b4a"]) + C(790, 170, 70, "rgba(255,225,160,.9)", 0) + strek(linjer.map(bue).join(""), "#f5ead2", 5)
    + toner.map(([p, d], i) => { const x = 60 + i * 84, t = (x + 20) / 1040, dy = 60 * (1 - t) * (1 - t) * (1 - t) - 60 * 3 * t * (1 - t) * (1 - t) * .8 + 10 * t, yy = y(p) + dy; return E(x, yy, 21, 15, d >= 2 ? "none" : "#fff3d6", 6, "#fff3d6", `transform="rotate(-18 ${x} ${rd(yy)})"`) + strek(`M${x + 19} ${rd(yy)}V${rd(yy - 104)}`, "#fff3d6", 6); }).join("")
    + R(-10, 700, 1020, 200, "#5c4030", 0, 0) + strek("M0 700H1000", "#3e2a1e", 6) + telefon(500, 620, 2.5) + display(690, 500, "7", { b: 260, h: 104 })), "En kontortelefon på en pult i kveldslys. Bak den buer fem notelinjer med toner over himmelen, og en skjerm viser et kønummer"); };
const VERKTOY = { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, TURKIS, GRA, LYS, P, C, E, R, G, TX, strek, pil, fig, seri, flate, klipp, inn, instr, VENT, AK, rekke, ventStk, ventNoter, akkOver, partitur, telefon, sno, display, kapbilde, energi, skjema, lapp, sang, O, liten, formasjoner, ark, omrade, akkrad, sporkart, VERSSTIL };

/* ---------- Ordlista ---------- */
const ORD = {
  "absolutt musikk": "Musikk som ikke skal fortelle om noe utenfor seg selv.",
  "arkiv": "Et sted der dokumenter og opptak blir tatt vare på og ordnet, så de kan finnes igjen.",
  "automatisering": "I et musikkprogram: en innstilling som forandrer seg av seg selv underveis, for eksempel styrken.",
  "besifring": "Bokstaver og tall som viser akkordene, for eksempel C, Am og G7.",
  "boikott": "Å la være å delta, kjøpe eller spille for å legge press på noen.",
  "bruksmusikk": "Musikk som er laget for å brukes til noe, som dans, marsj eller ventemusikk.",
  "dominant": "Akkorden på femte trinn i tonearten. Den trekker hjem mot tonika. I C-dur er det G.",
  "dorisk": "En skala som ligner moll, men har et lysere sjette trinn. De hvite tangentene fra D til D.",
  "dynamikk": "Forskjellen på sterkt og svakt i musikken.",
  "EQ": "Verktøy som gjør dype, midtre eller lyse deler av lyden sterkere eller svakere. Uttales med bokstavene.",
  "faseforskyvning": "Når to like mønstre langsomt glir fra hverandre.",
  "formidling": "Alt du gjør for at andre skal oppleve og forstå det du framfører eller forteller om.",
  "fornorsking": "Den norske statens politikk for å få samer og kvener til å bytte ut språk og kultur med norsk, fra midten av 1800-tallet til langt inn på 1900-tallet.",
  "forskudd": "Penger en artist får på forhånd, og som trekkes fra det hen tjener senere.",
  "grunntone": "Tonen en akkord eller en toneart har navn etter.",
  "immateriell kulturarv": "Kultur som lever i det folk gjør, som musikk, dans og håndverk, og som går i arv.",
  "jingle": "En kort melodi laget for reklame, ofte med tekst.",
  "kadens": "Akkordene som avslutter en frase.",
  "kanon": "Når alle gjør det samme, men begynner til ulik tid. Gjelder både sang og dans.",
  "klipping": "Skarp forvrengning som oppstår når lyden er sterkere enn utstyret eller filen har plass til.",
  "koreografi": "En dans som er planlagt og kan gjentas.",
  "kulturell appropriering": "Å overta noe fra en annen gruppes kultur, særlig når makten er ulikt fordelt og ingen er spurt.",
  "kveding": "Tradisjonell norsk sang av stev og viser, uten akkompagnement og med pynt rundt tonene.",
  "LUFS": "Mål for hvor sterk musikk oppleves over tid.",
  "lydlandskap": "Alle lydene som hører til på et sted.",
  "lydlogo": "Noen få toner som hører til et merke.",
  "lånt akkord": "En akkord fra en annen toneart enn den låta går i.",
  "maskering": "Når en lyd dekker en annen fordi de ligger i det samme tonehøydeområdet.",
  "mastring": "Siste arbeid med en ferdig miks: styrke, balanse og hvordan den passer sammen med andre låter.",
  "miksolydisk": "En skala som ligner dur, men har et lavere sjuende trinn. De hvite tangentene fra G til G.",
  "modulasjon": "Skifte av toneart inne i et stykke.",
  "motiv": "En kort idé i musikk eller dans som kan gjentas og forandres.",
  "musikkterapi": "Et eget fag der musikk brukes i behandling og helsearbeid av folk med utdanning i det.",
  "nasjonalromantikk": "Retning på 1800-tallet der kunstnere hentet stoff fra natur, folkekultur og historie for å vise fram et eget folk.",
  "navngivelse": "Retten til å få navnet sitt ved verket man har laget.",
  "ostinat": "En figur som gjentas uendret mange ganger.",
  "panorering": "Å plassere lyder mot venstre eller høyre i miksen.",
  "personjoik": "En joik som hører til ett bestemt menneske.",
  "plagiat": "Å gi ut andres verk, eller vesentlige deler av det, som sitt eget.",
  "programmusikk": "Musikk som skildrer noe utenfor musikken, som en elv eller en fortelling.",
  "race records": "Navnet amerikanske plateselskaper brukte om plater med svarte artister, laget for svarte kunder, fram til slutten av 1940-årene.",
  "redaksjonelt valg": "Når en redaksjon, en arrangør eller en festival selv velger hva de vil vise eller spille.",
  "repertoar": "Alle stykkene du eller gruppa kan framføre.",
  "romklang": "Lyden som ligger igjen i et rom etter at kilden er stille.",
  "sampling": "Å bruke en bit av et opptak i ny musikk.",
  "sekvens": "Et motiv som gjentas høyere eller lavere.",
  "sensur": "Når noen med makt over andre stanser ytringer, enten på forhånd eller etterpå.",
  "septimakkord": "En treklang med en fjerde tone, sju trinn over grunntonen.",
  "setliste": "Lista over stykkene i en konsert, i rekkefølge.",
  "skuffende kadens": "Når dominanten går til et annet sted enn hjem, oftest til sjette trinn.",
  "sonifisering": "Å gjøre tall eller målinger om til lyd.",
  "spelemann": "En som spiller tradisjonell dansemusikk, ofte på fele eller hardingfele. Brukes om alle kjønn.",
  "subdominant": "Akkorden på fjerde trinn i tonearten. I C-dur er det F.",
  "Sápmi": "Det tradisjonelle samiske området, i Norge, Sverige, Finland og Russland.",
  "tekstur": "Hvor tett musikken er, og hvordan lagene ligger i forhold til hverandre.",
  "tilbakekobling": "Hylet som oppstår når en mikrofon fanger opp sin egen lyd fra høyttaleren. Kalles også {en:feedback}.",
  "tonika": "Akkorden på første trinn i tonearten, den som kjennes som hjemme.",
  "transkripsjon": "Å skrive ned musikk du hører.",
  "transponere": "Å flytte musikk til en annen toneart.",
  "transponerende instrument": "Et instrument som klinger høyere eller lavere enn notene viser, for eksempel klarinett i B.",
  "treningsdata": "Eksemplene en KI-modell har lært av.",
  "vernetid": "Hvor lenge et åndsverk er beskyttet. I Norge er det opphaverens levetid og 70 år etter dødsåret.",
  "åndsverk": "Noe et menneske har skapt som er originalt, som en melodi, en tekst eller et bilde.",
};

/* ---------- Boka ---------- */
bok("musikk-10", {
  navn: "Musikk 10", under: "Ventemusikken", fag: ["musikk"], trinn: 10, sett: ["musikk-10"], tegn: ["musikk", "sanger", "instrumenter", "musikkliv"], v: () => VERKTOY, forside: forsida,
  om: "Alle i Lomvær har hørt den. De færreste har hørt etter.\n\nI 32 år har kommunen spilt de samme 32 sekundene for folk som står i telefonkø. Ingen vet hvem som laget dem. Torsdag 29. april spilles de for siste gang, og dagen etter blir systemet slått av.\n\n10B får to oppgaver: Lag en avskjedskonsert. Og finn ut hvem vi skal takke.\n\nPå veien får du alt som hører til den siste boka på ungdomsskolen: akkorder som overrasker, miks og master, norsk og samisk musikkhistorie, sanger som skremte makthavere, og spørsmål om eierskap, ytringsfrihet og kunstig intelligens som ikke har ett svar.",
  bruk: "Boka har seks kapitler. Hver del begynner med forklaringer, figurer og eksempler, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», der oppgavene er blandet. Bakerst i kapittel 6 kan du slå opp akkorder, tonearter, tegn og årstall.\n\nHer er det mye å gjøre: sanger å synge, danser å danse, låter å lage. Les ikke musikken bare med øynene. På nettsiden kan du høre eksemplene. På papir står det alltid hva du skal lytte etter.\n\nLomvær kommune, klasse 10B, de ansatte, dokumentene og ventemusikken er funnet på. Artistene, verkene, lovene, tallene og historien i boka er ekte. Svarene i fasiten som begynner med «For eksempel», kan ha andre gode løsninger.",
  ord: ORD
}, () => [
{ navn: "Fra plan til scene", f: kapbilde("6", ["mikrofon", "elgitar", "fiolin"]), laer: ["å planlegge en konsert baklengs, med roller, øvingsplan og setliste", "å holde sammen når noe går galt, og bruke nervene til noe", "å velge et variert repertoar og tilpasse det til stemmen din", "å lage en koreografi av ett motiv, med formasjoner og kanon"],
  inn: [
    `Mandag 11. januar kommer musikklærer Torunn inn med et ark hun har fått fra kommunen. Hun leser det høyt, uten å forandre stemmen.`,
    { f: F.kilde("Lomvær kommune skifter telefonsystem. Dagens system slås av fredag 30. april 2027. I nytt system følger ventemusikk med fra leverandøren.\n\nDagens ventemusikk har vært i bruk siden 1994. Opphav er ikke kjent.\n\n**Forslag til vedtak:** Kulturutvalget ber 10B ved Lomvær skole markere avviklingen på egnet måte, og undersøke hvem som har laget musikken.", { slag: "Saksframlegg", tittel: "Sak 3/27: Ventemusikk, avvikling av", hvem: "Kulturutvalget i Lomvær", tenkt: true }) },
    `«På egnet måte», gjentar Vetle.

«En konsert», sier Torunn. «Torsdag 29. april, i kommunestyresalen. Dagen før den blir borte.»

Alle vet hvilken musikk det er. Den som har ringt for å spørre om noe helt annet, har hørt den: 32 sekunder, om og om igjen, til noen tar telefonen. Samira nynner den uten å tenke seg om. Risten, som spiller bass, legger på en basstone. Dawit har alt tatt den opp med mobilen til en pc.`,
    { f: ventNoter(11), t: "Ventemusikken slik den høres i telefonen i januar 2027. Åtte rolige takter. Lytt etter hvor den hviler. Akkordene har 10B funnet med øret, for i telefonen er det nesten ingen bass." },
    `Med saken følger det bare ett spor. Da kommunen flyttet i 2004, lå det en gul lapp i mappa for telefon og post. Den er datert oktober 1994, og ingen har visst hva den skulle bety.`,
    { f: lapp(["Dere vil ikke ha navnet mitt i papirene.", "Greit.", "Jeg har signert på eneren."]), t: "Lappen fra mappa i kommunearkivet." },
    { tenk: "Hva kan «eneren» være? Skriv ned minst tre forslag før du leser videre. Skriv også hva du ville undersøkt først.", svar: "Det finnes ikke ett riktig svar nå. Kommunen har lett på side 1, på linje 1 og hos ansatt nummer 1, uten å finne noe. Ta vare på forslagene, for du får bruk for dem." }
  ],
  del: [
  { navn: "Planlegg baklengs", ferd: ["mu10-prosjekt"], antall: [1, 1, 1, 1, 1], inn: [
    `Den første feilen de fleste gjør, er å begynne med låtene. Etter en time har 10B tjueto forslag på tavla og ingen konsert. Torunn visker ut alt og skriver fire spørsmål i stedet.`,
    { tab: [["Spørsmål", "Svaret til 10B", "Hva det bestemmer"], ["Hva vil vi?", "Ta avskjed, og gi musikken et navn", "Ventemusikken må gå som en tråd gjennom alt"], ["For hvem?", "Ansatte og innbyggere, 8 til 90 år", "Stor variasjon, ikke lengre enn en time"], ["Hvor?", "Kommunestyresalen, 120 plasser", "Lite plass til dans, lavt tak, mye tale"], ["Når?", "Torsdag 29. april kl. 18", "Datoen alt annet må regnes fra"]], t: "Fire spørsmål som bør være besvart før noen velger en låt." },
    `Rekkefølgen er ikke tilfeldig. *Hva* og *for hvem* er formålet, og alle senere uenigheter kan prøves mot det. Da Vetle vil ha med en trommesolo på fem minutter, spør ikke Samira om den er bra. Hun spør: «Hva gjør den for avskjeden?» Det er lettere å svare på, og ingen blir såret.

### Baklengs fra datoen

Et prosjekt med fast dato planlegges **baklengs**. Du begynner med konserten og spør: Hva må være ferdig dagen før? Og uka før det igjen? Slik oppdager du hvor tidlig de store valgene må tas.`,
    { f: F.flyt(["**Torsdag 29. april:** konsert", "**Tirsdag 27. april:** generalprøve i salen, med lyd og lys", "**Uke 16:** hele programmet i rekkefølge, to ganger", "**Uke 6 til 15:** øving på hvert nummer, og på det vanskeligste i hvert av dem", "**Uke 5:** repertoar og roller er bestemt"]), t: "Planen til 10B, lest bakfra. Den viktigste datoen er ikke konserten, men uke 5." },
    { eks: "10B har én dobbelttime musikk i uka, 90 minutter. De begynner i uke 2, og konserten er i uke 17. Vinterferien og påskeferien tar én uke hver. De vil ha åtte numre. Hvor mye øvetid blir det på hvert nummer?", los: ["Uke 2 til og med uke 17 er 17 − 2 + 1 = **16 uker**.", "Trekk fra to ferieuker: 16 − 2 = **14 uker**.", "14 · 90 minutter = 1260 minutter, altså **21 timer**. Det høres mye ut.", "Planlegging, rigging, generalprøve og kjøring av hele programmet tar fort halvparten. Da er det 630 minutter igjen til øving på enkeltnumre.", "630 : 8 ≈ **79 minutter på hvert nummer**, eller omtrent én dobbelttime uten pause.", "Konklusjon: Numrene må være noe gruppa nesten kan fra før, eller så må de være færre."] },
    `Regnestykket forandret planen. Åtte numre ble til sju, og to av dem er låter klassen har spilt før.

### Roller

En konsert har flere jobber enn dem som synes. Én person bør ha siste ord om musikken, og én om alt det praktiske. Ellers blir hver avgjørelse et møte. Å ha **ansvar** betyr ikke å gjøre alt selv. Det betyr å passe på at det blir gjort, og å si fra i tide når det ikke blir det.`,
    { tab: [["Rolle", "Har ansvar for", "Må være ferdig"], ["Musikalsk leder", "tempo, rekkefølge, siste ord om musikken", "uke 5"], ["Produsent", "sal, tid, penger, avtaler", "uke 6"], ["Lydansvarlig", "utstyr, lydprøve, volum", "uke 15"], ["Scenemester", "hvem som går av og på, og når", "uke 16"], ["Informasjon", "plakat, program, publikum", "uke 14"]], t: "Fem roller. I en liten gruppe kan én person ha to." },
    `### Setlisten er en bue

Rekkefølgen på stykkene kalles **setlisten**. Tenk på den som en bue med energi. Du kan gi hvert nummer et tall fra 1 (helt stille) til 5 (full fart) og se på formen før du har spilt en tone.`,
    { f: energi([3, 4, 2, 4, 1, 3, 5], { navn: ["åpning", "band", "vise", "dans", "solo", "sang", "alle"] }), t: "Setlisten til 10B. Den åpner midt på skalaen, så det finnes noe å bygge mot. Det stilleste nummeret står rett før oppkjøringen til slutten." },
    `To feil går igjen. Den ene er tre rolige numre på rad: Hvert av dem kan være vakkert, men publikum slutter å høre forskjell. Den andre er full styrke fra første til siste tone. Uten daler finnes det ingen topper.

Setlisten er også praktisk. To numre med samme oppstilling bør stå ved siden av hverandre, så slipper dere å flytte trommesettet to ganger.`,
    { eks: "Sju numre varer 3:10, 2:40, 4:05, 3:30, 1:20, 3:45 og 4:20. Mellom to numre går det ett minutt til bytte og en kort introduksjon. Hvor lang blir konserten?", los: ["Legg sammen minuttene: 3 + 2 + 4 + 3 + 1 + 3 + 4 = **20 minutter**.", "Legg sammen sekundene: 10 + 40 + 5 + 30 + 20 + 45 + 20 = **170 sekunder** = 2 min 50 s.", "Musikken varer 22 min 50 s.", "Sju numre har **seks** mellomrom, ikke sju. Det gir 6 minutter.", "Til sammen 28 min 50 s. Regn med en halvtime. Da er det god tid til å si noen ord om ventemusikken også."] },
    { regel: "- Spiller dere vernet musikk på en åpen konsert, må arrangøren ha avtale med **TONO**, som samler inn penger til dem som har skrevet musikken. Låtene dere spiller, skal rapporteres.\n- Rømningsveiene skal være frie hele tiden. Det er ingen steder å sette et trommesett.\n- Helsedirektoratet anbefaler at lyden ikke er over **99 desibel** i gjennomsnitt over en halvtime. Fra **92 desibel** bør publikum få vite det og få tilbud om ørepropper.", navn: "Dette kan dere ikke glemme" },
    { feil: "«Vi øver gjennom alt fra begynnelsen hver gang, så blir det til slutt bra.»", rett: "Da øver dere mest på det dere kan. Ta ut de to eller tre taktene som skurrer, spill dem sakte og riktig flere ganger på rad, og sett dem inn igjen med takten foran og takten etter. Det er overgangen som ryker, ikke midten." },
    { gjor: "Lag en plan for en konsert på 20 minutter som skal holdes om fem uker. Fyll ut baklengs, fra nederst til øverst. Bytt med en annen gruppe, og finn det svakeste punktet i planen deres.", navn: "Lag planen", f: skjema([["Når", "Dette er ferdig", "Ansvarlig"], ["5 uker før", "", ""], ["3 uker før", "", ""], ["1 uke før", "", ""], ["Dagen før", "", ""], ["Etterpå", "", ""]], 28), bred: true },
    `Legg merke til den siste linja i skjemaet. Prosjektet er ikke over når applausen stilner. Sett av tjue minutter til tre spørsmål: Hva virket? Hvorfor? Hva gjør vi annerledes neste gang? Skriv svarene ned. De er den eneste delen av konserten dere kan bruke om igjen.`
  ], oppg: [
    O(1, "Hvorfor lønner det seg å svare på «For hvem?» før du velger låter?", "Fordi publikum bestemmer mye av resten: lengde, variasjon, språk og styrke. Et program som passer på et sykehjem, passer ikke nødvendigvis for 7. trinn."),
    O(2, "En konsert har ni numre og ett minutt mellom hvert. Hvor mye tid går til mellomrommene?", "Åtte minutter. Ni numre har åtte mellomrom."),
    O(3, "En setliste har energien 5 – 5 – 4 – 2 – 2 – 1. Hva er problemet, og hva ville du endret?", "Den begynner på topp og synker hele veien, så publikum går hjem fra det roligste. For eksempel 4 – 2 – 5 – 1 – 2 – 5: Da har den en dal i midten og slutter høyt."),
    O(4, "Dere har åtte uker, 60 minutter i uka, og bruker en tredel av tiden på alt annet enn øving. Hvor mange numre kan dere ha hvis hvert trenger 80 minutter?", "8 · 60 = 480 minutter. To tredeler er 320 minutter. 320 : 80 = 4 numre."),
    O(5, "To i gruppa vil ha med hver sin låt, og det er bare plass til én. Lag en måte å avgjøre det på som begge kan godta før de vet svaret.", "For eksempel: Bli enige om to krav på forhånd (passer til formålet, kan øves inn på den tiden vi har), la begge låtene prøves mot kravene, og la musikalsk leder avgjøre hvis det fortsatt står likt. Poenget er at reglene er klare før noen vet hvem de lønner seg for.")
  ] },

  { navn: "Når det gjelder", ferd: ["mu10-framforing"], antall: [1, 0, 1, 1, 1], inn: [
    `Tirsdag 12. januar blir pianoet i musikkrommet stemt. Pianostemmeren kommer hvert år, slår på én tone om gangen og sier lite. Samira sitter ved vinduet og hører på ventemusikken på mobilen.

«Den har blitt skjev i begynnelsen», sier pianostemmeren uten å se opp.

«Pianoet?»

«Nei.» Så er det neste tone.

Samira tenker ikke mer på det. Hun gruer seg. Om hundre og sju dager skal hun synge alene for 120 mennesker, og det vet hun fordi hun har regnet det ut.

### Nerver er kroppen som gjør seg klar

Når noe viktig skal skje, lager kroppen adrenalin. Hjertet slår fortere, du puster raskere, og hendene kan skjelve. Dette er ikke et tegn på at du ikke er god nok. Erfarne musikere kjenner det samme. Du kan ikke slå det av, men du kan bestemme hva du gjør mens det står på.`,
    { tab: [["Det du kjenner", "Dette skjer", "Prøv"], ["Hjertet hamrer", "kroppen gir deg mer energi", "pust inn på fire slag og ut på åtte, fem ganger"], ["Hendene skjelver", "musklene er spent og kalde", "varm dem, rist dem, klem hardt og slipp"], ["Tankene løper", "du ser for deg alt som kan gå galt", "tenk bare på de fire første taktene"], ["Munnen er tørr", "spyttet blir borte", "drikk små slurker vann ti minutter før"]], t: "Pust lengst ut. Det er utpusten som roer pulsen." },
    `Det beste middelet er likevel gjort lenge før: å ha framført det for noen. Spill for én person, så for tre, så for en klasse. Framføring er en egen ferdighet, og den øves ved å framføre.

### Feilen publikum ikke hører

To grupper spiller den samme låta, og begge treffer en gal tone i takt 5. Den ene stopper, sier unnskyld og tar det om igjen. Den andre spiller videre. Etterpå spør du publikum om det skjedde noe galt. Om den første gruppa svarer alle ja. Om den andre svarer nesten alle nei.

Det som holder musikken oppe, er ikke tonene, men **pulsen**. En gal tone varer i et halvt sekund. En stopp varer til noen har fått begynt på nytt. Derfor er regelen enkel: *Pulsen går, uansett.*`,
    { f: F.formkart(["intro", "vers", "refreng", "vers", "refreng", "bro", "refreng"], { takter: [4, 8, 8, 8, 8, 4, 8], merk: [2, 4, 6], per: 7, b: 620 }), t: "Avtal **trygge steder**. Her er de starten på hvert refreng, merket med tykk kant. Faller du ut, slutter du å spille, teller og kommer inn igjen der." },
    { gjor: "1. Spill eller syng en låt alle kan.\n2. Én av dere trekker en lapp i hemmelighet. På lappen står det i hvilken takt hen skal falle ut.\n3. De andre skal holde pulsen. Den som falt ut, kommer inn på neste trygge sted.\n4. Bytt til alle har falt ut én gang.\n\nØvelsen føles rar og virker svært godt. Etterpå er det verste som kan skje, noe dere har gjort før.", navn: "Øv på å miste tråden" },
    `### Inntellingen bestemmer alt

Den som teller inn, gir to beskjeder samtidig: *når* vi begynner, og *hvor fort*. Teller du i ett tempo og spiller i et annet, bruker bandet de første taktene på å bli enige. Finn tempoet i hodet først. Syng den raskeste linja i låta inni deg, og tell så.`,
    { eks: "Ventemusikken går i 60 slag i minuttet. Dansenummeret til 10B går i 120, og visa i 84. Hvor lang tid er det mellom hvert slag i inntellingen?", los: ["Ett minutt er 60 sekunder. Del på antall slag: **60 : slag i minuttet**.", "Ventemusikken: 60 : 60 = **1 sekund** mellom slagene.", "Dansen: 60 : 120 = **0,5 sekunder**.", "Visa: 60 : 84 ≈ **0,71 sekunder**.", "Fire tellinger i visa varer 4 · 0,71 ≈ 2,9 sekunder. Så lenge har du på å gi de andre tempoet."] },
    `### Mikrofonen og rommet

En vanlig sangmikrofon skal høre deg og ikke rommet. Hold den noen få centimeter foran munnen, og pek den rett mot deg. Når du synger sterkt, trekker du den litt bort. Ikke hold rundt hodet på den. Da hører den mer av det som er bak, og det er der høyttaleren står.`,
    { rad: [{ f: F.bilde("mikrofon_deler", { navn: true, anim: false }), t: "Delene i en sangmikrofon." }, { f: F.flyt(["Mikrofonen hører en lyd", "Forsterkeren gjør den sterkere", "Høyttaleren spiller den ut i rommet", "Mikrofonen hører den igjen"], { ring: true }), t: "Slik oppstår **tilbakekobling**, det høye hylet." }] },
    `Hyler det, bryter du ringen på ett sted: Snu mikrofonen bort fra høyttaleren, gå lenger unna eller skru ned. Den som skrur opp for å overdøve hylet, gjør det verre.

Rommet er også et instrument. I en tom sal med harde vegger henger lyden igjen. Det heter **romklang**. Når det sitter 120 mennesker i salen, demper klær og kropper mye av den. Lydprøven låter derfor annerledes enn konserten. I et rom med mye klang må du spille kortere toner, snakke saktere og velge roligere tempo, ellers flyter alt sammen.`,
    { eks: "Lyd går omtrent 340 meter i sekundet. Bakerste rad i kommunestyresalen er 17 meter fra scenen. Koret på balkongen er 34 meter unna. Hvor mye for sent hører de musikken?", los: ["Bakerste rad: 17 : 340 = **0,05 sekunder**. Det merker ingen.", "Balkongen: 34 : 340 = **0,1 sekunder**.", "I 120 slag i minuttet varer en sekstendedel 0,5 : 4 = 0,125 sekunder. Balkongen er altså nesten en sekstendedel etter.", "Derfor må koret følge **dirigenten med øynene** og ikke bandet med ørene. Lys er så raskt at vi kan se bort fra tiden det bruker."] },
    `### Det publikum får

**Formidling** er alt du gjør for at noen andre skal oppleve det du opplever: blikket, tydelige ord, styrken, pausen før det viktigste, roen etter siste tone. Du kan kjenne sterke følelser uten at det synes i det hele tatt. Film deg selv, og se opptaket uten lyd. Ser det ut som om du mener det?

Fire ting tar ingen tid og gjør stor forskjell:

- Vent med å begynne til det er stille.
- Finn tre punkter i salen å se på: venstre, midten, høyre.
- Hold posituren til den siste tonen er helt borte.
- Si hvem som har laget låta. Det er god skikk, og åndsverkloven krever det.

Det siste punktet er et problem for 10B. Åpningsnummeret er ventemusikken, og i programmet står det foreløpig: *Komponist: ?*`
  ], oppg: [
    O(1, "Du spiller en gal tone midt i en låt på konsert. Hva gjør du?", "Du spiller videre og holder pulsen. Faller du helt ut, teller du og kommer inn på neste avtalte sted."),
    O(2, "Det hyler i høyttaleren. Nevn to ting som hjelper, og én som gjør det verre.", "Hjelper: snu mikrofonen bort fra høyttaleren, gå lenger unna høyttaleren, eller skru ned. Verre: skru opp, eller holde hånda rundt hodet på mikrofonen."),
    O(3, "Hvor mange sekunder er det mellom hvert slag i 96 slag i minuttet?", "60 : 96 = 0,625 sekunder."),
    O(4, "Lydprøven i en tom gymsal låter grøtete. Lydansvarlig vil bruke hele kvelden på å skru det bort. Hva vil du si?", "At salen kommer til å låte tørrere når den er full, fordi klær og kropper demper klangen. Det er bedre å spille kortere toner, dempe det dypeste litt og prøve igjen når publikum har kommet."),
    O(5, "En på gruppa er så nervøs at hen vurderer å trekke seg. Lag en plan på tre uker som gjør det mulig å være med, og si hva dere gjør hvis det likevel blir for mye.", "For eksempel: uke 1 framføre for én person, uke 2 for tre, uke 3 for klassen, med de fire første taktene øvd ekstra. Avtal en rolle der hen ikke står alene, og ha en reserve som kan ta over uten at det er en skam. Det viktige er at hen får bestemme selv underveis.")
  ] },

  { navn: "Fem stemmer og sju hundre år", ferd: ["mu10-repertoar"], antall: [1, 1, 0, 1, 1], inn: [
    `Et **repertoar** er alt du kan framføre. Et *variert* repertoar har musikk fra flere tider, steder og sjangre, og det bruker kroppen og stemmen på flere måter. Variasjonen er ikke bare pynt for publikum. Hver stil lærer deg noe de andre ikke gjør: Balladen lærer deg å fortelle, rap lærer deg presisjon, og frihetssangen lærer deg å synge sammen.

### Stemmen er mange instrumenter

Ingen måte å bruke stemmen på er mer riktig enn en annen. Men de er laget for ulike rom, ulike historier og ulike lyttere.`,
    { tab: [["Uttrykk", "Hva stemmen gjør", "Prøv"], ["Kveding", "forteller uten akkompagnement, med pynt rundt tonene", "syng en folketone så fritt som du snakker"], ["Klassisk sang", "bærer over et orkester uten mikrofon", "gjesp, og behold rommet i halsen"], ["Popsang", "synger nær mikrofonen, ofte med luft i tonen", "syng som til én person"], ["Rap", "legger trykkstavelsene på eller rundt slagene", "si linja på pulsen, først uten melodi"], ["Scat", "improviserer som et instrument, på stavelser", "svar på en gitarfrase med «ba-du-da»"], ["Beatboxing", "lager trommesett med lepper, tunge og kinn", "b for basstromme, ts for hi-hat, k for skarptromme"]], t: "Seks måter å bruke stemmen på." },
    `### Finn tonearten din

En låt er ikke laget i «riktig» toneart. Den er laget i den tonearten som passet den første sangeren. Presser du stemmen for å treffe opptaket, blir det slitsomt for deg og dårlig for låta. Flytt låta i stedet. Når du **transponerer**, flytter du alle tonene like langt, og da er det fortsatt den samme melodien.`,
    { eks: "En melodi i G-dur går fra D4 til E5. Samira synger godt fra A3 til C5. Akkordene er G – Em – C – D. Hvor langt ned må låta, og hva blir akkordene?", los: ["Se på toppen først. Fra E5 ned til C5 er det **fire halvtoner**: E – Ess – D – Dess – C.", "Flytt bunnen like langt: D4 – Dess4 – C4 – H3 – B3. Den nye laveste tonen er B3, og den er over A3. Det går.", "Tonearten flyttes også fire halvtoner: G – Gess – F – E – **Ess**. Ny toneart er Ess-dur.", "Akkordene: G blir **Ess**, Em blir **Cm**, C blir **Ass** og D blir **B**.", "Ess-dur er tungt på gitar. Bruk capo: Spill grepene D – Hm – G – A med capo i **første** bånd, så klinger det en halvtone høyere, altså Ess – Cm – Ass – B."] },
    { regel: "1. Mål melodien: laveste og høyeste tone.\n2. Mål deg selv: hvor det er lett å synge, ikke det ytterste du klarer.\n3. Tell halvtonene fra toppen av melodien til toppen av deg.\n4. Flytt alle akkordene like langt, og prøv.", navn: "Fire steg til riktig toneart" },
    `### En ballade: Fortell den

**Rolandskvadet** er en ballade fra middelalderen. Den handler om ridderen Roland, som kjemper i Kong Karl den stores hær og blåser i hornet sitt når alt er tapt. Historien fantes i Frankrike først. Her i landet ble den sunget videre i Telemark i flere hundre år før noen skrev den ned.`,
    ...sang("rolandskvadet", { gjor: "1. Én synger strofen uten akkompagnement, fritt i tempo. De andre synger omkvedet, som kommer igjen.\n2. Fortell. Se på noen, og la de viktigste ordene få tid.\n3. Legg til en **bordun**: en cello, en synth eller to stemmer som holder D og A hele veien.\n4. Prøv færøysteg til: to steg til venstre og ett tilbake, i ring. Å danse til ballader er en levende tradisjon på Færøyene." }),
    `### En vise: Bær linja

**Skye Boat Song** handler om prins Charles Edward Stuart, som flyktet over sjøen til øya Skye etter et tapt slag i 1746. Teksten er skrevet nesten 140 år senere av en som så tilbake med lengsel. Slik er det med mange «gamle» sanger: De forteller like mye om tiden de ble skrevet i.`,
    ...sang("skye_boat_song", { deler: [[1, 4], [5, 8], [9, 12], [13, 16]], oversatt: true, t: "6/8 gir en gyngende bevegelse. Tell **1** 2 3 **4** 5 6, med to tyngder i hver takt.", gjor: "1. Vugg på 1 og 4, som i en båt.\n2. Syng lange linjer. Pust etter hver andre takt, ikke midt i et ord.\n3. Refrenget er kraftig og verset stille. Prøv å gjøre det motsatt også. Hva skjer med historien?" }),
    `### En frihetssang: Vit hva du synger

**Oh, Freedom** kom fra afroamerikanere etter borgerkrigen i USA, blant folk som selv eller gjennom foreldrene sine hadde opplevd slaveriet. På 1950- og 60-tallet ble den sunget igjen i borgerrettsbevegelsen. Den er lett å lære fordi linja gjentas, og fordi det var viktig at alle kunne være med fra første stund.`,
    ...sang("oh_freedom", { oversatt: true, t: "Frasene er like. Det gir en trygg ramme, og en forsanger kan bytte ut noen få ord.", gjor: "1. Én synger første linje alene. Alle svarer.\n2. La stemmene bli flere for hver linje. Ikke øk tempoet.\n3. Si noen ord til publikum først: hvem som laget sangen, og når den er blitt brukt.\n4. Snakk sammen i gruppa: Hvordan synger vi denne med respekt, når den ikke er vår historie?" }),
    `Noen sanger kan du ikke bare velge. En **personjoik** hører til den som blir joiket, og da er det den personen som må spørres. Mange joiker er heller ikke ment for framføring av andre. Finn ut hvem som kan svare, før du gjør noe annet.

### En rap: Treff slaget

I rap er rytmen melodien. Finn pulsen, og legg de tunge stavelsene på slagene. Dette er begynnelsen på nummeret Dawit skriver til konserten:`,
    { f: F.rytme("x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x | x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x", { takt: "4/4", tekst: ["Trykk", "på", "én", "for", "post", "og", "vann,", "trykk", "på", "to", "for", "alt", "du", "kan."], b: 600 }), t: "**TRYKK** på **ÉN** for **POST** og **VANN**, / **TRYKK** på **TO** for **ALT** du **KAN**. De store ordene treffer slagene. Flytt «vann» et halvt slag fram, så får du en synkope." },
    `### Gjør den til din

Melodien kan være i fred mens alt rundt den forandres. Prøv en annen toneart, halvt tempo, en annen taktart, bare stemmer, bare trommer. Slik gjorde jazzmusikerne det med schlagere, og slik gjør dagens produsenter det med gamle hiter. Er låta vernet, må du spørre før du endrer tekst eller lager et nytt arrangement. Er alle opphaverne døde for mer enn 70 år siden, kan du gjøre hva du vil med den.`,
    ...sang("nattbussen", { deler: [[1, 4], [5, 8], [9, 12], [13, 16], [17, 20]], t: "En ny poplåt i g-moll, laget til Skolen. Fire akkorder går rundt nesten hele veien.", gjor: "1. Syng verset lavt og nær, som om du snakker til én.\n2. La bassen vente til refrenget.\n3. Lag en ny utgave: halvt tempo med bare piano, eller dobbelt tempo med trommer. Hva mister låta, og hva får den?\n4. Bruk den fritt, også på konsert. Skriv «laget til Skolen» i programmet." })
  ], oppg: [
    O(1, "Nevn tre ulike måter å bruke stemmen på, og si én ting som kjennetegner hver av dem.", "For eksempel kveding (fritt og med pynt), rap (trykkstavelser på slagene) og beatboxing (trommelyder med munnen)."),
    O(2, "Flytt akkordene C – Am – F – G to halvtoner opp.", "D – Hm – G – A."),
    O(3, "En melodi går fra C4 til F5. Du synger best fra A3 til D5. Hvor mange halvtoner må den ned, og blir bunnen for lav?", "Fra F5 ned til D5 er det tre halvtoner. C4 flyttes til A3, og det er akkurat innenfor."),
    O(4, "Skriv to linjer rap over ventemusikken. Marker de fire tunge stavelsene i hver linje.", "For eksempel: JEG er nummer TOLV, og jeg HAR ikke TID. / HVEM er det som SITter der på DEN andre SIden? Sjekk at de markerte stavelsene faller på slagene når du sier linja høyt."),
    O(5, "Sett sammen et program på fire numre med minst tre ulike vokale uttrykk og to tider. Begrunn rekkefølgen, og skriv hva publikum bør få vite om ett av numrene.", "Et godt svar viser variasjon på flere måter samtidig (tid, uttrykk, besetning, energi), har en begrunnet rekkefølge og gir publikum én konkret opplysning som gjør at de hører noe annet enn de ellers ville gjort.")
  ] },

  { navn: "En åtter er nok", ferd: ["mu10-koreografi"], antall: [1, 1, 1, 1, 1], inn: [
    `«En dans om telefonkø», sier Tobine. «Folk som står stille. Lykke til.»

Så ser hun på det en gang til. Folk i kø gjør faktisk mye. De flytter vekta fra den ene foten til den andre. De ser på klokka. De tar ett steg fram. Alle gjør det samme, men ikke samtidig. Det er allerede en dans. Den må bare ryddes.

### Ett motiv

En dans bygges som en melodi, av et **motiv**: en kort bevegelse som kan gjentas og forandres. Fire tellinger er nok. Her er motivet til Tobine:`,
    { f: F.koreografi(["klar", "svikt", "steg", "frys"], { takt: "4/4" }), t: "Kømotivet: stå klar, svikt i knærne, ett steg til siden, frys. Trinnene er laget til denne boka." },
    `Den vanligste feilen er å lage ti bevegelser til. Da rekker ikke publikum å se noen av dem før de er borte. Gjør heller mye ut av lite, og **endre én ting om gangen**. Du har tre verktøy.`,
    { tab: [["Verktøy", "Spørsmålet", "Kømotivet kan bli"], ["Tid", "Når, og hvor fort?", "dobbelt så sakte, med en pause på tre"], ["Rom", "Hvor, hvor høyt, hvilken vei?", "nede på gulvet, eller med ryggen til"], ["Kraft", "Hvor hardt eller mykt?", "som om gulvet er av lim"]], t: "Tid, rom og kraft. Med to valg innen hvert verktøy har du allerede åtte utgaver av de samme fire tellingene." },
    { eks: "Bygg 16 tellinger av de fire du har.", los: ["Tellingene 1–4: motivet slik det er.", "5–8: det samme, men til den andre siden. Bare **retningen** er endret.", "9–12: motivet **baklengs**: frys, steg, svikt, stå. Rekkefølgen er endret.", "13–16: motivet i halvt tempo. Da rekker dere bare de to første bevegelsene, og de får to tellinger hver.", "Resultat: 16 tellinger der alt henger sammen, og bare fire bevegelser å lære."] },
    `### Rommet er en del av dansen

**Formasjonen** er hvordan danserne står i forhold til hverandre. Den styrer hvor publikum ser.`,
    { f: formasjoner(["V-form", "sikksakk", "klynge", "diagonal"]), t: "V-formen peker på den fremste. I sikksakk synes alle. Klyngen virker tett, og diagonalen gir fart i én retning." },
    `Veien *mellom* to formasjoner er også dans, og det er her det oftest går galt. Gi forflytningen egne tellinger, for eksempel fire. Bestem hvem som går foran og hvem som går bak når to veier krysses. Tegn det ovenfra først.

### Kanon

I en **kanon** gjør alle det samme, men de begynner til ulik tid. Med fire tellingers mellomrom ser ett motiv ut som tre.`,
    { f: F.tabell([["Telling", "1–4", "5–8", "9–12", "13–16"], ["Gruppe 1", "A", "B", "A", "B"], ["Gruppe 2", "vent", "A", "B", "A"], ["Gruppe 3", "vent", "vent", "A", "B"]]), t: "A er kømotivet, og B er det samme til den andre siden. I tellingene 9–12 gjør gruppe 1 og 3 det samme, mens gruppe 2 er i utakt med begge." },
    { eks: "Alle tre gruppene skal fryse samtidig på telling 24. Gruppe 2 starter 4 tellinger etter gruppe 1, og gruppe 3 starter 8 etter. Hvor mange firere rekker hver gruppe?", los: ["Gruppe 1 begynner på telling 1 og har 24 tellinger: 24 : 4 = **6 firere**.", "Gruppe 2 har 24 − 4 = 20 tellinger: **5 firere**.", "Gruppe 3 har 24 − 8 = 16 tellinger: **4 firere**.", "Alle får et helt antall. Derfor går det opp, og de kan fryse sammen. Med tre tellingers mellomrom ville det ikke gått: 24 − 3 = 21, og det er ikke delelig med 4."] },
    `### Med musikken eller mot den

Du kan danse melodien, bassen eller trommene. Du kan også gå imot: stå helt stille når alt smeller, eller løpe til en rolig melodi. Begge deler er gode valg så lenge du vet hvorfor. Ventemusikken er treg og jevn. Tobine lar åtte dansere gå *raskere* og raskere mens musikken er like rolig. Da er det ikke musikken som er stresset. Det er de.

Skriv ned begrunnelsene mens du arbeider. «Vi fryser når musikken puster, for da hører publikum at den puster» er en setning du kan stå for, både foran gruppa og når arbeidet skal vurderes.`,
    { feil: "«Dansen er ferdig når alle kan trinnene.»", rett: "Da er dere halvveis. Nå begynner det publikum ser: hvor blikket er, om alle er like lave, hvor armene slutter, og om stillheten er helt stille. Film dansen, og se bare på én person om gangen." },
    { gjor: "1. Gå sammen tre og tre. Lag et motiv på fire tellinger av noe folk gjør hver dag: låse opp en dør, lete etter noe i sekken, vente på buss.\n2. Lag 16 tellinger med tre endringer. Bare én endring om gangen.\n3. Velg to formasjoner, og gi forflytningen fire tellinger.\n4. Legg inn kanon ett sted.\n5. Vis dansen til en gruppe som ikke vet hva motivet kom fra. Hva ser de?", navn: "Slik gjør dere" },
    `### Danser dere kan låne trinn fra

Dere trenger ikke finne opp alt. Færøysteget passer til ballader. Swing og lindy hop kom fra svarte ungdommer i Harlem i slutten av 1920-årene og er bygd for å improvisere to og to. Breaking begynte i Bronx på 1970-tallet, med trinn nær gulvet og en **freeze** til slutt. Halling er blant de norske dansene der én danser viser hva hen kan. Når dere låner, så si hvor det kommer fra. Det samme gjelder dans som dere finner på nettet: Den som laget den, har rett til å bli navngitt.`
  ], oppg: [
    O(1, "Hva er forskjellen på et motiv og en koreografi?", "Et motiv er én kort bevegelse på noen få tellinger. En koreografi er hele den planlagte dansen, som kan være bygd av ett motiv."),
    O(2, "Du har et motiv på fire tellinger. Nevn tre måter å forandre det på uten å legge til nye bevegelser.", "For eksempel dobbelt tempo, motsatt retning, baklengs, lavere mot gulvet eller med en annen kraft."),
    O(3, "To grupper danser kanon med fire tellingers mellomrom. Gruppe 1 er på telling 11. Hvor er gruppe 2?", "På telling 7. Den er alltid fire tellinger etter."),
    O(4, "Fire grupper danser i kanon med fire tellingers mellomrom. Hver gruppe skal gjøre en åtter to ganger og så fryse. På hvilken telling er den siste gruppa ferdig?", "Den siste gruppa begynner 3 · 4 = 12 tellinger etter den første. Den danser 16 tellinger, så den er ferdig på telling 28."),
    O(5, "Velg et sted i ventemusikken der du ville gått imot musikken. Beskriv hva danserne gjør, og begrunn valget med ordene mål, grep og virkning.", "For eksempel: Målet er at publikum skal kjenne utålmodigheten. Grepet er at alle løper på stedet i de to siste taktene, der melodien hviler på én lang tone. Virkningen er at hvilen kjennes uendelig, fordi kroppene ikke får være med på den.")
  ] },

  { navn: "Test deg selv: kapittel 1", km: "KM13730 KM13732 KM13737", inn: [
    `Oppgavene her blander det du har lært i kapitlet. Svar uten å bla først. Slå opp det du ikke fikk til, og prøv igjen om noen dager.

Musikk har standpunktkarakter, men ikke eksamen. Læreren setter karakteren ut fra det du viser gjennom året: praktisk, muntlig og skriftlig. Du viser mye når du kan gjøre noe *og* forklare det. En framføring med en feil og en klok forklaring forteller mer enn en feilfri framføring ingen får vite noe om.`,
    { tab: [["Læreren ser etter", "Slik kan du vise det"], ["Du utøver", "synger, spiller eller danser flere ulike stykker, og holder sammen med andre"], ["Du skaper", "går fra idé til ferdig resultat, og prøver ut mer enn én løsning"], ["Du forstår", "bruker fagord riktig, og hører det du snakker om"], ["Du drøfter", "ser saken fra flere sider før du tar stilling"]], t: "Fire måter å vise kompetanse på. De fleste er sterkere på noen enn på andre." },
    `**Saken:** Tre elever skal ha en minikonsert på et sykehjem om fire uker. De har én time i uka. Rommet er lite, publikum er mellom 75 og 98 år, og flere bruker høreapparat. Elevene synger, spiller gitar og danser breaking.`,
    `### Et svar, med kommentarer

Her er en vanlig type oppgave: *«Foreslå et åpningsnummer til konserten på sykehjemmet, og begrunn valget.»* Les to svar og se hva som skiller dem.`,
    { f: F.kilde("Vi vil åpne med «Auld Lang Syne», fordi den er kjent og fin. Den passer til eldre mennesker. Vi spiller gitar og synger.", { slag: "Elevsvar A", tenkt: true }) },
    { f: F.kilde("Vi åpner med «Auld Lang Syne». Mange over 75 kjenner melodien, så de kan nynne med fra første linje, og da blir vi ikke tre som synger *for* dem. Vi legger den i D-dur, for i F-dur går den for høyt for sangeren vår. Bare gitar og stemme, siden mye lyd på en gang er slitsomt med høreapparat. Ulempen er at den er rolig. Derfor holder vi den på ett vers og går rett over i noe med mer driv.", { slag: "Elevsvar B", tenkt: true }) },
    `Svar A er ikke feil. Men begrunnelsen kunne stått under hvilken som helst sang, og «passer til eldre mennesker» er en påstand uten grunn. Svar B gjør fire ting:

1. **Det bruker saken.** Høreapparatene, alderen og sangeren er med i begrunnelsen.
2. **Det bruker fagord** som betyr noe her: toneart, besetning, driv.
3. **Det sier hva som er ulempen,** og hva de gjør med den.
4. **Det sier hva som skal skje med publikum,** ikke bare hva gruppa skal gjøre.

Legg også merke til hva svar B *ikke* har: ros av egen idé. Du trenger ikke skrive at noe er kjempebra. Vis hvorfor det virker, så kommer leseren fram til det selv.

### Når du skal vise det praktisk

En framføring viser bare resultatet. Læreren kan ikke se at dere brukte tre uker på overgangen, eller at det var du som fant på den nye slutten. Før derfor en kort logg mens dere arbeider: dato, hva dere prøvde, hva dere valgte bort, og hvorfor. Tre linjer per time er nok. Loggen er til hjelp når du skal forklare, og den er bevis på arbeid som ellers blir usynlig.`,
    { feil: "«Jeg spilte bare bass på refrenget, så jeg har ikke så mye å si om låta.»", rett: "Du kan si hvorfor bassen ventet til refrenget, hva den gjorde med pulsen, og hva som skjedde den gangen du kom inn for tidlig. En liten rolle du kan forklare, viser mer enn en stor rolle du ikke kan forklare." },
{ eks: "Generalprøven varte i 71 minutter. Konserten skal være på høyst 60. Hva gjør dere, tre dager før?", los: ["**Finn ut hvor tiden er.** Tolv numre på i snitt 4 minutter er 48 minutter musikk. Resten, 71 − 48 = 23 minutter, er noe annet.", "**Hva er de 23?** Elleve bytter mellom tolv numre. 23 : 11 ≈ 2,1 minutter per bytte.", "**Regn på en løsning:** Kommer hvert bytte ned i ett minutt, sparer dere 11 · 1,1 ≈ 12 minutter. 71 − 12 = 59. Dere er i mål uten å stryke en eneste låt.", "**Hvordan?** La to numre med samme oppstilling stå etter hverandre, og gi hver ting på scenen én person som flytter den.", "**Lærdommen:** Den som bare hører at det er «for langt», stryker en låt. Den som måler, stryker stillheten mellom dem."] },
  ], oppg: [
    O(1, "Hvilke av de fire spørsmålene (hva, for hvem, hvor, når) er besvart i saken? Hvilket mangler?", "For hvem, hvor og når er besvart. Det som mangler, er hva de vil med konserten."),
    O(2, "Elevene vil ha fire numre på 3 minutter hver, og ett minutt mellom dem. Hvor lang blir konserten?", "4 · 3 + 3 · 1 = 15 minutter."),
    O(3, "Sangeren når opp til H4. Låta går til D5. Hvor mange halvtoner må den ned, og hva blir akkordene D – G – A?", "Fra D5 til H4 er det tre halvtoner. D – G – A blir H – E – F♯."),
    O(4, "Gi to råd om lyd og rom som passer akkurat dette publikummet, og begrunn dem.", "For eksempel: Hold lyden moderat og tydelig, og stå nær publikum, for høreapparater kan gjøre sterk lyd ubehagelig. Syng tydelige ord i rolig tempo, og unngå bakgrunnsstøy. Si fra om dansen på forhånd, så ingen blir skremt, og hold gangveien fri."),
    O(5, "Lag en setliste med energitall og en breakingdel på 32 tellinger som passer i et lite rom. Begrunn med publikum og sted.", "Et godt svar har en bue i energien, en dansedel med lite forflytning (for eksempel toprock, ett motiv med endringer og en freeze), og en begrunnelse som bruker opplysningene i saken.")
  ] }
  ],
  sam: ["Svar på hva, for hvem, hvor og når. Planlegg baklengs fra datoen.", "Setlisten er en bue: Uten daler finnes det ingen topper.", "Pulsen går, uansett. Avtal trygge steder å komme inn igjen.", "Tiden mellom slagene er 60 delt på slag i minuttet.", "Transponer til din egen stemme: Flytt alle tonene like langt.", "I dans får du mye ut av ett motiv når du endrer én ting om gangen: tid, rom eller kraft."] }
]);
}
