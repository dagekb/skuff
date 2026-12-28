/* Musikk 7: «Heisen». 7A ved Tømmerhavn skole har seks uker på å lage en musikal i den gamle kinoen. Seks grupper trekker hver sin konvolutt og lager hvert sitt nummer.
   Finalen mangler, men læreren Ragna sier: «Finalen er ferdig. Dere har den allerede.» Tømmerhavn, skolen, kinoen og menneskene er funnet på (boka sier det selv i innledningen). Fagstoffet er virkelig.

   FOLKENE: Linnea (gitar, sang, danser), Sverre (fiolin), Aida (trompet i korpset), Elle (bass, samisk familie), Tobias (ord og rap), Mio (lager beats på telefonen). Musikklærer Ragna. Gudveig, 68, kinomaskinist. 24 elever, seks grupper på fire.
   UKENE: mandag 2. november til lørdag 12. desember. Hver fredag får klassen stille Ragna ett ja/nei-spørsmål (6., 13., 20., 27. november og 4. desember; det sjette får de aldri bruk for). Konvolutten i heisen åpnes torsdag 10. desember kl. 18 hvis de ikke har funnet finalen.

   KORTENE (alle synlige fra innledningen til kapittel 1). Felles regel: 4/4, refreng på åtte takter, akkordene på kortet to ganger, og ordet skal lande på eneren i den takten kortet sier.
     1 ballade      G-dur  G  D  Em C    SYNGER   takt 2     84 slag i minuttet
     2 barokk       D-dur  D  A  Hm G    SEKS     takt 5     92
     3 jazz         B-dur  B  F  Gm Eb   SAMMEN   takt 7    132
     4 rock         A-dur  A  E  F#m D   NÅ       takt 1    138
     5 hiphop       C-dur  Am F  C  G    ETASJER  takt 4     90
     6 elektronisk  F-dur  B  F  C  Dm   ALLE     takt 8    120
   LØSNINGEN (kommer i 6D, og skal ikke røpes i ordliste, alt-tekster, kapittelnavn, bakside eller fasit før det): Alle seks numrene er bygd over den samme ringen av akkorder, C G Am F når de flyttes til C-dur. Derfor passer de oppå hverandre: finalen er alle seks samtidig.
     Kort 5 begynner på den tredje akkorden i ringen og kort 6 på den fjerde. Nummer 5 må derfor begynne to takter etter de andre, og nummer 6 tre takter etter.
     Prøven: Ordene lest etter taktnummeret på kortene gir «Nå synger etasjer seks sammen alle» (takt 1, 2, 4, 5, 7, 8). To ord står feil, akkurat ordene til gruppe 5 og 6. Med riktig start havner etasjer i takt 4 + 2 = 6 og alle i takt 8 + 3 = 11, altså takt 3 i neste runde:
     nå (1) synger (2) alle (3) seks (5) etasjer (6) sammen (7).
     Fasiten i 1C: de fire første kortene er like i C. Spørsmålene til Ragna: 1 Er den gjemt i kinoen? Nei. 2 Må vi lage noe nytt? Nei. 3 Er ordene teksten til finalen? Nei. 4 Er det feil på kort 5 og 6? Nei. 5 Må etasjene bytte rekkefølge? Nei.
     Finalen: C-dur, 96 slag i minuttet, sju runder à åtte takter (én stemme til kommer inn i hver av de seks første, og den sjuende er med alle), og så én sluttakkord i C. 57 takter = 228 slag = 142,5 s = ca. 2 min 23 s.
     I C går stemmene fra C4 til D5, så alle kan synge dem. Trompeten i B får noter i D-dur.
     Konvolutten er tom, unntatt en lapp: «Her er det ingenting. Jeg stolte på dere.»
   Melodiene ligger i HEIS under, i C og i de felles taktene i finalen. stykke(nr) dreier og flytter dem til gruppens egen utgave. Alt er regnet over med et eget skript.
   Kapittel 1 står her, resten i musikk-7b.js … Tegnesakene deles gjennom BOKER["musikk-7"].v(). */
{
const S = "#1b2140", NATT = "#232b57", PAPIR = "#fdf8ec", GUL = "#ffc94d", ROD = "#cf4437", BLA = "#2f6fb3", GRONN = "#3b8a5e", ORA = "#e98a34", LILLA = "#7a56b0", TURKIS = "#2c8f95", GRA = "#8a93a8", LYS = "#eef2fa", HAND = "Kildeserif,Georgia,serif";
// Fargen til hvert nummer er den samme i hele boka
const FARGE = [null, "#3b8a5e", "#7a56b0", "#2f6fb3", "#cf4437", "#e98a34", "#2c8f95"], SVAK = [null, "#dff0e4", "#ebe2f7", "#dce9f8", "#fbdfd9", "#fce9d3", "#d8efef"];
const P = (d, f = "none", w = 2.4, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.4, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.4, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.4, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${Array.isArray(s) ? s.join(" ") : s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 20, f = S, a = "middle", v = 700, k = "", serif = false } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.22)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${HAND}"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.4, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 3) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const id = () => "mu7" + (++nr).toString(36);
const flate = (x, y, b, h, l, r = 0) => { const i = id(); return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="url(#${i})"/>`; };
const klipp = (form, inni) => { const i = id(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
// Et ferdig bilde fra tegn/ inne i en annen tegning
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const instr = (n, x, y, b, h = b) => inn(F.instrument(n, { b: 120, skygge: false }), x, y, b, h);

/* ---------- Numrene i musikalen ---------- i C-dur, i de felles taktene i finalen */
const HEIS = {
  1: { flytt: 7, bpm: 84, i: "blokkfloyte", n: "E4 D4:.5 E4:.5 G4 E4 | D4 D4:.5 E4:.5 D4:2 | E4 E4:.5 G4:.5 A4 A4 | A4 G4:.5 A4:.5 F4:2 | G4 G4:.5 F4:.5 E4 E4 | D4 D4:.5 E4:.5 G4:2 | A4 A4:.5 G4:.5 E4 E4 | F4 E4:.5 D4:.5 C4:2", tx: "Vin-den i mu-ren syn-ger for meg, dø-ra står å-pen, vi-ser en vei. Nat-ta er kald, men ly-set er rødt. Hvem er det her som hei-sen har møtt?" },
  2: { flytt: 2, bpm: 92, i: "fiolin", n: "G4 A4 G4 C5 | D5 B4 G4 B4 | C5 D5 C5 A4 | A4 G4 F4:2 | C5 G4 C5 G4 | B4 A4 G4 B4 | A4 B4 C5 D5 | A4 G4 A4:2", tx: "Kam og krøl-ler, sil-ke, per-ler, dan-sen går på blan-ke sko. Seks små fe-ler, hæ-ler smel-ler. Hei-sen åp-ner: Plass til to!" },
  3: { flytt: -2, bpm: 132, i: "trompet", sving: .62, n: "E4 G4:.5 A4 G4:.5 E4 | r D4:.5 D4:.5 G4 r | E4 G4:.5 A4 G4:.5 E4 | r C4:.5 C4:.5 F4 r | G4 A4:.5 G4 E4:.5 C4:.5 E4:.5 | r D4:.5 D4:.5 G4 r | A4 G4:.5 E4 G4:.5 A4:.5 A4:.5 | r C4:.5 C4:.5 F4 r", tx: "Hør kor-net-ten ler! Ba-da-dap! Hør kla-ve-ret ber! Ba-da-dap! Dans så ta-ket let-ter! Ba-da-dap! Sam-men he-le net-ter! Ba-da-dap!" },
  4: { flytt: -3, bpm: 138, i: "vrenggitar", n: "C4:2 C4:.5 D4:.5 E4 | D4:1.5 D4:.5 D4 G4 | C4:1.5 D4:.5 E4 E4:.5 E4:.5 | F4:1.5 F4:.5 G4 A4 | G4:2 G4:.5 A4:.5 G4 | G4:2 F4:.5 E4:.5 D4 | E4:1.5 E4:.5 E4 D4:.5 C4:.5 | F4 C4 A4 F4", tx: "Nå er det nok! Hei-sen skal opp! Ing-en kan stan-se det-te her hopp! Bank i et rør! Spark opp ei dør! Rop det som ing-en rop-te her før!" },
  5: { flytt: 0, start: 2, bpm: 90, i: "elgitar" },
  6: { flytt: -7, start: 3, bpm: 120, i: "firkant", n: "C5:.5 C5:.5 G4 r:2 | D5:.5 B4:.5 G4 r:2 | C5:.5 B4:.5 A4 r:2 | C5:.5 C5:.5 A4 r:2 | C5:.5 D5:.5 C5 r:2 | B4:.5 B4:.5 G4 r:2 | C5:.5 B4:.5 A4 r:2 | A4:.5 A4:.5 C5 r:2", tx: "hånd i hånd, opp og opp, al-le går. Knapp for knapp, lys for lys, puls på puls, hjer-te slår. Dør for dør," }
};
const RING = ["C", "G", "Am", "F"], AKKTONER = { C: "C4+E4+G4", G: "B3+D4+G4", Am: "C4+E4+A4", F: "C4+F4+A4" }, BASS = { C: "C3", G: "G2", Am: "A2", F: "F2" };
// Rappen skrives med store bokstaver der slaget er
const RAP = ["JEG skulle BAre én DØR bort i DAG, men", "HEIsen har RYTme i HVERT eneste DRAG. Den", "BREMser og SKRATsjer, den HAKker og LER. E-", "TASjer går FORT, men jeg VIL ha litt MER.", "KJELler og LOFT får den SAMme slags LÅT.", "NOen tar TRAPpa, og NOen tar BÅT.", "SETT på en SLØYfe, og GJEM deg i SKJUL:", "FIre akKORder går RUNDT som et HJUL."];
const GROOVE = { 1: { tamburin: "x.......x......." }, 2: {}, 3: { ride: "x...x.xxx...x.xx", hihat: "....x.......x..." }, 4: { basstromme: "x.....x.x.......", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." }, 5: { basstromme: "x..x......x.....", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.xxx." }, 6: { basstromme: "x...x...x...x...", klapp: "....x.......x...", hihataapen: "..x...x...x...x." } };
const drei = (l, k) => l.map((_, i) => l[(i + k) % l.length]);
// Gruppens egen utgave: n (noter), tx (stavelser), akk (en akkord per takt), toneart, og st (til å høre)
const stykke = (nr, { i, komp = true, bpm } = {}) => { const h = HEIS[nr], B = F.sangbiter, s = h.start || 0, f = h.flytt, ring = drei([...RING, ...RING], s), akk = ring.map(a => B.flyttAkk(a, f, 0)), toneart = B.nyToneart(0, f); let n = null, tx = null;
  if (h.n) { const t = h.n.split(" | "), o = h.tx.split(/[\s-]+/).length ? h.tx.replace(/-/g, "- ").split(/\s+/) : []; let k = 0; const ord = t.map(x => { const a = x.split(" ").filter(y => y[0] !== "r").length, u = o.slice(k, k + a); k += a; return u; }); n = B.flyttNoter(drei(t, s).join(" | "), f, 0); tx = drei(ord, s).flat(); }
  const kb = f > 5 ? f - 12 : f, bass = B.flyttNoter(ring.map(a => nr === 4 || nr === 6 ? `${BASS[a]} ${BASS[a]} ${BASS[a]} ${BASS[a]}` : `${BASS[a]}:2 ${BASS[a]}:2`).join(" "), kb, 0), kl = B.flyttNoter(ring.map(a => nr === 4 ? `${AKKTONER[a]}:2 ${AKKTONER[a]}:2` : `${AKKTONER[a]}:4`).join(" "), kb, 0);
  const st = { bpm: bpm || h.bpm, tr: GROOVE[nr], spor: [...(n ? [{ n, i: i || h.i, s: .95 }] : []), ...(komp ? [{ n: kl, i: { 1: "gitar", 2: "cembalo", 3: "piano", 4: "elgitar", 5: "vibrafon", 6: "svev" }[nr], s: .38 }, { n: bass, i: { 1: "cello", 2: "cello", 3: "kontrabass", 4: "elbass", 5: "elbass", 6: "synthbass" }[nr], s: .55 }] : [])], ...(h.sving ? { sving: h.sving } : {}) }; if (!n) st.spor[0].s = .5; return { n, tx, akk, toneart, st }; };
const akkOver = (n, akk) => { const ut = []; let k = 0; n.split(" | ").forEach((t, i) => { ut[k] = akk[i]; k += t.split(" ").length; }); return Array.from(ut, x => x || ""); };
// Et nummer i boka: notene med tekst og akkorder, og ordene
const nummer = (nr, tittel, { v = {}, om } = {}) => { const s = stykke(nr); return { les: `Nr. ${nr}: ${tittel}`, tekst: om || "", av: "Laget til Skolen, for musikalen «Heisen». Tekst og musikk kan brukes fritt.", f: F.hor(s.st, { t: "Hør", takt: "4/4", toneart: s.toneart, tekst: s.tx, akk: akkOver(s.n, s.akk), b: 620, maks: 640, alt: `Noter til ${tittel}`, ...v }) }; };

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

/* ---------- Folkene ---------- hode med origo midt i ansiktet, og byste */
const FOLK = {
  linnea: { hud: "#f3cfb2", haar: "#caa24d", fris: "hale", gen: "#3b8a5e" }, sverre: { hud: "#f6d6c0", haar: "#6e4327", fris: "skill", gen: "#7a56b0", briller: 1 }, aida: { hud: "#8a5638", haar: "#1d1513", fris: "krus", gen: "#2f6fb3" }, elle: { hud: "#ecc19b", haar: "#2c1f1a", fris: "kort", gen: "#cf4437" },
  tobias: { hud: "#f4cdb4", haar: "#b5562b", fris: "bust", gen: "#e98a34" }, mio: { hud: "#d7a27a", haar: "#241a1a", fris: "lugg", gen: "#2c8f95", tlf: 1 }, ragna: { hud: "#e9b894", haar: "#553526", fris: "knute", gen: "#33406e" }, gudveig: { hud: "#f0c9ae", haar: "#d3d6de", fris: "kortgraa", gen: "#6d4b6b", briller: 1 }
};
const hode = (n, blid = 1) => { const p = FOLK[n], h = p.haar, w = 2.2;
  const bak = { hale: P("M14 -22C38 -30 42 -2 34 22C30 12 24 0 16 -8Z", h, w), krus: [[-21, -6, 11], [21, -6, 11], [-25, 8, 10], [25, 8, 10], [-24, 20, 8], [24, 20, 8], [-13, -22, 12], [13, -22, 12], [0, -28, 12]].map(q => C(...q, h, 0)).join(""), knute: C(0, -35, 11, h, w) }[p.fris] || "";
  const foran = { hale: P("M-21 2C-27 -24 -12 -33 2 -33C18 -33 26 -20 21 2C19 -9 12 -16 0 -20C-8 -14 -17 -10 -21 2Z", h, w), skill: P("M-21 0C-26 -22 -14 -34 3 -33C20 -32 25 -18 21 0C20 -8 17 -13 12 -17C2 -10 -10 -10 -17 -13C-19 -9 -20 -4 -21 0Z", h, w), krus: P("M-20 -4C-20 -26 20 -26 20 -4C12 -15 -12 -15 -20 -4Z", h, 0), kort: P("M-22 8C-27 -24 -14 -34 0 -34C14 -34 27 -24 22 8C20 0 20 -8 18 -13C6 -9 -8 -10 -16 -15C-20 -8 -20 0 -22 8Z", h, w), bust: P("M-21 -2C-25 -16 -22 -22 -17 -26L-15 -33L-8 -29L-3 -37L3 -30L11 -35L12 -28L20 -27C24 -20 24 -10 21 -2C18 -9 14 -13 8 -16C-2 -12 -12 -12 -16 -14C-19 -9 -20 -6 -21 -2Z", h, w), lugg: P("M-22 2C-28 -26 -12 -34 1 -34C17 -34 28 -24 22 2L18 -7L11 -4L5 -9L-3 -5L-10 -9L-17 -5Z", h, w), knute: P("M-21 0C-25 -22 -12 -31 0 -31C12 -31 25 -22 21 0C18 -10 10 -16 0 -19C-10 -16 -18 -10 -21 0Z", h, w), kortgraa: P("M-22 4C-28 -22 -14 -34 1 -34C16 -34 28 -22 22 4C20 -6 16 -13 9 -17C-1 -11 -11 -11 -17 -12C-20 -6 -21 0 -22 4Z", h, w) }[p.fris];
  return bak + E(-20.5, 2, 3.6, 5, p.hud, 1.8) + E(20.5, 2, 3.6, 5, p.hud, 1.8) + E(0, 0, 20.5, 23.5, p.hud, w) + foran + C(-7.5, 1, 2.5, S, 0) + C(7.5, 1, 2.5, S, 0) + strek("M-1 3L-2.5 7.5H1.5", S, 1.6) + (blid ? P("M-7 13q7 7 14 0Z", "#fff", 1.8) : strek("M-6 15q6 -3 12 0", S, 2)) + (p.briller ? C(-7.5, 1, 6.8, "none", 1.8) + C(7.5, 1, 6.8, "none", 1.8) + strek("M-.8 0H.8M-14 0L-20 -1M14 0L20 -1", S, 1.6) : ""); };
const byste = (n, x, y, s = 1, blid = 1) => G(x, y, s, P("M-44 66C-42 38 -24 28 0 28C24 28 42 38 44 66Z", FOLK[n].gen, 2.4) + P("M-9 20V30C-4 35 4 35 9 30V20Z", FOLK[n].hud, 2) + hode(n, blid) + (FOLK[n].tlf ? strek("M-24 -4C-26 -30 26 -30 24 -4", S, 4) + R(-29, -6, 9, 16, S, 4, 0) + R(20, -6, 9, 16, S, 4, 0) : ""));
const folkene = () => { const l = [["linnea", "Linnea", "ballade"], ["sverre", "Sverre", "barokk"], ["aida", "Aida", "jazz"], ["elle", "Elle", "rock"], ["tobias", "Tobias", "hiphop"], ["mio", "Mio", "elektronisk"], ["ragna", "Ragna", "lærer"], ["gudveig", "Gudveig", "kinoen"]];
  return fig(640, 356, flate(0, 0, 640, 356, ["#2a3365", "#4b3c70"], 14) + l.map(([n, a, t], i) => { const x = 82 + i % 4 * 158, y = i < 4 ? 66 : 238; return byste(n, x, y, 1.06) + R(x - 74, y + 58, 148, 44, PAPIR, 8, 2) + TX(x, y + 77, a, { s: 20 }) + TX(x, y + 96, t, { s: 16, v: 500 }); }).join(""), "Folkene i boka: Linnea, Sverre, Aida, Elle, Tobias og Mio fra 7A, læreren Ragna og Gudveig som driver kinoen", 640); };

/* ---------- Kortene ---------- */
const KORT = [null, ["Ballade", "middelalder", "G  D  Em  C", "SYNGER", 2, "blokkfloyte"], ["Dans", "barokk", "D  A  Hm  G", "SEKS", 5, "fiolin"], ["Jazz", "1920-tallet", "B  F  Gm  Eb", "SAMMEN", 7, "trompet"], ["Rock", "1950-tallet", "A  E  F#m  D", "NÅ", 1, "elgitar"], ["Hiphop", "fra 1973", "Am  F  C  G", "ETASJER", 4, "mikrofon"], ["Elektronisk", "i dag", "B  F  C  Dm", "ALLE", 8, "synth"]];
const kort = (i, x, y) => { const k = KORT[i]; return G(x, y, 1, R(3, 4, 200, 176, "rgba(20,25,60,.22)", 10, 0) + R(0, 0, 200, 176, PAPIR, 10, 2.2) + R(0, 0, 200, 40, FARGE[i], 10, 2.2) + TX(12, 28, `${i}  ${k[0]}`, { s: 20, a: "start", f: "#fff" }) + TX(12, 64, k[1], { s: 16, a: "start", v: 500 }) + TX(12, 100, k[2], { s: 22, a: "start" }) + strek("M12 114H188", "#d8cfb8", 1.6) + TX(12, 138, k[3], { s: 20, a: "start", f: FARGE[i] }) + TX(12, 162, `på eneren i takt ${k[4]}`, { s: 16, a: "start", v: 500 })); };
const kortene = () => fig(640, 376, flate(0, 0, 640, 376, ["#7b4b32", "#5f3826"], 14) + [1, 2, 3, 4, 5, 6].map((i, k) => kort(i, 12 + k % 3 * 212, 8 + Math.floor(k / 3) * 184)).join(""), "De seks kortene. Hvert kort har en stil, fire akkorder, et ord og et taktnummer", 640);

/* ---------- Kinoen og heisen ---------- */
const heisfasade = (x, y, s, { apen = 1, etasje = 1, lys = GUL } = {}) => G(x, y, s, R(-74, -196, 148, 196, "#4a3a55", 4) + R(-60, -164, 120, 164, "#2b2238", 2) + (apen ? P("M-52 -160H52V0H-52Z", lys, 0) + R(-60, -164, 20, 164, "#b98a4a", 2) + R(40, -164, 20, 164, "#b98a4a", 2) + strek("M-50 -164V0M50 -164V0", "#8a6231", 2) : R(-60, -164, 60, 164, "#b98a4a", 2) + R(0, -164, 60, 164, "#b98a4a", 2) + strek("M-30 -150V-14M30 -150V-14", "#8a6231", 3)) + R(-52, -190, 104, 20, "#171330", 6, 2) + [1, 2, 3, 4, 5, 6].map(i => C(-42 + (i - 1) * 16.8, -180, 5.4, i === etasje ? GUL : "#4c4668", 1.4)).join("") + R(80, -92, 16, 30, "#d9c08e", 4, 2) + C(88, -83, 3.6, ROD, 1.4) + C(88, -71, 3.6, "#fff", 1.4));
const kinosal = (o = {}) => fig(640, 330, klipp('<rect width="640" height="330" rx="14"/>', flate(0, 0, 640, 330, ["#1c1f45", "#3a2348"]) + P("M70 40H570V232H70Z", "#0f1230", 3, "#8c6b3e") + flate(82, 52, 476, 170, ["#2d3a7a", "#5a4b8c"]) + P("M60 30C110 60 96 150 74 240H40V30ZM580 30C530 60 544 150 566 240H600V30Z", "#a22e35", 2.4) + strek("M66 50C92 90 86 160 62 236M52 50C70 100 66 170 48 236M574 50C548 90 554 160 578 236M588 50C570 100 574 170 592 236", "#7a1f2b", 2.4) + P("M30 24H610V46C580 60 560 40 530 50C500 60 480 42 450 50C420 60 400 42 370 50C340 60 320 42 290 50C260 60 240 42 210 50C180 60 160 42 130 50C100 60 70 44 30 46Z", "#bf3b40", 2.4)
  + heisfasade(320, 226, .84, o) + P("M40 226H600L630 262H10Z", "#8c5a36", 2.4) + strek("M100 226L84 262M180 226L172 262M260 226L256 262M340 226V262M420 226L426 262M500 226L512 262M560 226L578 262", "#6f4529", 1.8) + seri(3, r => seri(11 - r % 2, i => G(40 + i * 56 + r % 2 * 28, 290 + r * 18, .62 + r * .05, P("M-30 40V4C-30 -14 30 -14 30 4V40Z", r % 2 ? "#7a2233" : "#8c2a3b", 2.2)))) + (o.folk || "")), o.alt || "Den gamle kinosalen i Tømmerhavn. På scenen står en vareheis med åpne dører, og foran er det rader med røde stoler", 640);
// Heissjakta med de seks etasjene
const sjakt = (o = {}) => { const e = [[1, "Balladen om døra", "middelalderen", "blokkfloyte"], [2, "Kam og krøller", "barokken", "fiolin"], [3, "Ba-da-dap!", "1920-tallet", "trompet"], [4, "Nå er det nok!", "1950-tallet", "elgitar"], [5, "En dør bort i dag", "fra 1973", "mikrofon"], [6, "Knapp for knapp", "i dag", "synth"]];
  return fig(640, 6 * 74 + 62, flate(0, 0, 640, 6 * 74 + 62, ["#20264f", "#3b2f5c"], 14) + e.map(([n, t, tid, ins], i) => { const y = 48 + (5 - i) * 74; return R(130, y, 490, 66, SVAK[n], 8, 2) + R(130, y, 56, 66, FARGE[n], 8, 2) + TX(158, y + 43, n, { s: 28, f: "#fff" }) + TX(204, y + 30, t, { s: 21, a: "start" }) + TX(204, y + 53, tid, { s: 17, a: "start", v: 500 }) + instr(ins, 536, y + 3, 72, 60); }).join("") + R(20, 14, 88, 6 * 74 + 34, "#14183a", 6, 2.4, "#8c6b3e") + strek(`M64 14V${48 + (6 - (o.paa || 1)) * 74}`, "#9aa3bd", 2.4) + G(64, 48 + (6 - (o.paa || 1)) * 74 + 33, 1, R(-34, -30, 68, 60, "#b98a4a", 4) + R(-24, -22, 48, 52, GUL, 2) + C(0, -8, 8, "#e9b894", 2) + P("M-14 30C-14 8 14 8 14 30Z", "#8d2f3a", 2) + P("M-10 -14H10V-18H-10Z", "#8d2f3a", 1.8)) + TX(375, 34, "Heisen stopper seks steder", { s: 21, f: "#fff" }), "Heissjakta i musikalen med seks etasjer. Hver etasje har sin tid og sitt nummer", 600); };

/* ---------- Tangenter med flytting ---------- fra og til er toner med navn på norsk */
const flytting = (par, { fra = "C4", til = "C5", alt } = {}) => `<div style="display:grid;gap:10px;justify-items:center;max-height:none">${F.klaver({ fra, til, merk: Object.fromEntries(par.map((p, i) => [p[0], String(i + 1)])), navn: true })}${F.klaver({ fra, til, merk: Object.fromEntries(par.map((p, i) => [p[1], String(i + 1)])), navn: true })}</div>`;
// Tomme notelinjer å skrive på
const tomme = (n = 1, takt = "4/4") => `<div style="display:grid;gap:12px;width:100%;max-height:none">${Array.from({ length: n }, () => F.noter("C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4", { takt, tom: true, b: 560 })).join("")}</div>`;

/* ---------- En hel sang ---------- notene, alle versene, opphavet og «Slik gjør dere» */
const VERSSTIL = "<style>.b-les:has(.m7-vers) .b-dikt{display:grid;grid-template-columns:repeat(auto-fit,minmax(14em,1fr));gap:.2em 1.4em;max-width:none}.b-les:has(.m7-vers) .b-dikt p{margin:.35em 0;break-inside:avoid}@media print{.b-les:has(.m7-vers) .b-dikt{display:block;columns:2;column-gap:1em}}</style><i class=\"m7-vers\" hidden></i>";
const sang = (id, { akk = true, b = 600, gjor, t, tittel, vers = true, foran = "", noter = {}, oversatt = false, navn = "Slik gjør dere", ekstra = "", deler }  = {}) => { const s = F.SANGER[id], nT = s.akk ? s.akk.split("|").length : s.n.split("|").length, bit = deler || (nT > 13 ? [[1, Math.ceil(nT / 16) * 4], [Math.ceil(nT / 16) * 4 + 1, nT]] : null), v = vers === false || (s.vers || []).length === 1 && s.tx ? [] : (s.vers || []).map(q => q.replace(/ ?:\|/g, " (to ganger)")), fler = v.length > 1; let k = 0;
  const l = [{ les: tittel || s.t, ...(v.length ? { dikt: true } : {}), tekst: v.map(q => /^(Refreng|Omkved|Bro)/.test(q) || !fler ? q : `**${++k}.** ${q}`).join("\n\n"), av: s.o, f: (bit ? bit.map(d => F.sang(id, { b, maks: 640, akk, ...noter, takter: d })).join("") : F.sang(id, { b, maks: 640, akk, ...noter })) + ekstra + (fler ? VERSSTIL : ""), t }];
  if (oversatt) l.push({ f: F.sangtekst(id, { vers: [], uttale: true, oversatt: true, tittel: false }) }); if (gjor) l.push({ gjor: foran + gjor, navn }); return l; };
const O = (grad, sp, svar, mer) => ({ grad, sp, svar, ...mer });
const liten = (svg, b) => `<div style="max-width:${b}px;margin:0 auto">${svg}</div>`;
// Skjema til å fylle ut: første rad er overskrifter, tomme felt får høyde
const skjema = (rader, h = 34) => `<table class="b-tab" style="width:100%">${rader.map((r, i) => `<tr>${r.map(c => i ? `<td style="height:${h}px">${T(c)}</td>` : `<th>${T(c)}</th>`).join("")}</tr>`).join("")}</table>`;
// Styrken i et stykke som søyler: verdi 0 til 8 for hver del, og et merke under
const forlop = (l, { y = "Styrke", alt } = {}) => { const w = 580 / l.length; return fig(640, 236, R(0, 0, 640, 236, "#f8f9fc", 12, 1.6, "#c9cfdd") + TX(14, 26, y, { s: 17, a: "start" }) + l.map(([v, t, f], i) => R(40 + i * w + 4, 184 - v * 18, w - 8, Math.max(v * 18, 3), f || "#7a94c8", 5, 2) + TX(40 + i * w + w / 2, 212, t, { s: 17, v: 600 })).join("") + strek("M30 184H620", S, 2.4), alt || "Søyler som viser styrken i hver del: " + l.map(([v, t]) => `${t} ${v < 1 ? "stille" : v < 3 ? "svakt" : v < 6 ? "middels" : "sterkt"}`).join(", "), 600); };
const VERKTOY = { forlop, S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, TURKIS, GRA, LYS, HAND, FARGE, SVAK, P, C, E, R, G, TX, strek, pil, fig, seri, id, flate, klipp, inn, instr, HEIS, RING, RAP, GROOVE, AKKTONER, BASS, drei, stykke, akkOver, nummer, partitur, FOLK, hode, byste, KORT, kort, kortene, heisfasade, kinosal, sjakt, flytting, tomme, sang, O, liten, skjema };

/* ---------- Forsiden ---------- heisen midt på scenen, og lys fra hver etasje */
const forsida = () => fig(1000, 880, klipp('<rect width="1000" height="880" rx="26"/>', flate(0, 0, 1000, 880, ["#161a3f", "#33265a", "#5a2f52"]) + [1, 2, 3, 4, 5, 6].map(i => { const v = (-75 + (i - 1) * 30) * Math.PI / 180, x = 500 + Math.sin(v) * 900, y = 470 - Math.cos(v) * 900, v1 = v - .13, v2 = v + .13; return `<path d="M500 470L${rd(500 + Math.sin(v1) * 950)} ${rd(470 - Math.cos(v1) * 950)}L${rd(500 + Math.sin(v2) * 950)} ${rd(470 - Math.cos(v2) * 950)}Z" fill="${FARGE[i]}" opacity=".55"/>`; }).join("")
  + instr("blokkfloyte", 60, 420, 150) + instr("fiolin", 120, 190, 170) + instr("trompet", 310, 60, 170) + instr("elgitar", 520, 50, 180) + instr("mikrofon", 720, 190, 150) + instr("synth", 770, 420, 190)
  + P("M-10 742H1010V890H-10Z", "#7d4f31", 4) + strek("M0 790H1000M0 836H1000", "#633c24", 4) + heisfasade(500, 748, 2.16, { etasje: 0 }) + ["linnea", "sverre", "aida"].map((n, i) => byste(n, 98 + i * 118, 792, 1.45)).join("") + ["elle", "tobias", "mio"].map((n, i) => byste(n, 666 + i * 118, 792, 1.45)).join("")), "En gammel heis med åpne dører på en scene. Seks lysstråler i hver sin farge går ut fra den, og i strålene er det et instrument fra hver sin tid. Seks elever står foran");

/* ---------- Boka ---------- */
bok("musikk-7", {
  navn: "Musikk 7", under: "Heisen", fag: ["musikk"], trinn: 7, sett: ["musikk-7"], tegn: ["musikk", "sanger", "instrumenter", "musikkliv"], v: () => VERKTOY, forside: forsida,
  om: "I den gamle kinoen i Tømmerhavn står det en vareheis midt på scenen. Den har ikke gått på mange år. Nå skal 7A lage en musikal om den, og de har seks uker på seg.\n\nHver gruppe får en konvolutt med en stil, fire akkorder og ett ord. De skriver ballade, barokkdans, jazz, rock, rap og elektronisk musikk. Men hvem lager finalen? «Den er ferdig», sier læreren Ragna. «Dere har den allerede.» Mer vil hun ikke si.\n\nAlt du trenger for å finne svaret, står i boka: partiturer, akkordrekker, transponering, form og gode ører. På veien får du sanger, danser og musikk fra åtte hundre år, og du lager dine egne.",
  ord: {
    "akkord": "Tre eller flere toner som klinger samtidig.",
    "akkordrekke": "Akkorder i en bestemt rekkefølge, for eksempel C – G – Am – F. Kalles også akkordprogresjon.",
    "analyse": "Å finne ut hvordan musikken er bygd, og hva det gjør med den som lytter.",
    "anmeldelse": "En omtale som også vurderer: Hva virker, og hva virker ikke?",
    "apartheid": "Lovene i Sør-Afrika som skilte folk etter hudfarge, fra 1948 til begynnelsen av 1990-årene.",
    "arpeggio": "En akkord der tonene spilles etter hverandre i stedet for samtidig.",
    "arrangement": "Bestemmelsen om hvem som spiller hva, og når, i en låt.",
    "artikulasjon": "Hvordan tonene spilles: kort og adskilt (staccato) eller bundet sammen (legato).",
    "atmosfære": "I lyddesign: lyden av stedet, for eksempel regn eller trafikk, som ligger under hele scenen.",
    "ballade": "En sang som forteller en historie. I middelalderen ble mange ballader danset. I dag brukes ordet også om rolige poplåter.",
    "barokken": "Tiden fra ca. 1600 til 1750 i musikken.",
    "battle": "En konkurranse der dansere eller rappere svarer hverandre etter tur.",
    "beat": "I hiphop: musikken under rappen. Ordet kan også bety pulsslag.",
    "blues": "Afroamerikansk musikk fra sørstatene i USA. Ofte tolv takter og tre akkorder.",
    "bordun": "En eller to toner som ligger stille under en melodi.",
    "breaking": "Dansen i hiphop, med toprock, footwork, power moves og freeze.",
    "bro": "En del av en låt som er annerledes enn resten, og som ofte kommer mot slutten.",
    "capo": "En klemme som settes på gitarhalsen og flytter alle strengene like mye opp.",
    "cover": "En ny innspilling av en låt som noen andre har gjort kjent.",
    "crescendo": "Gradvis sterkere.",
    "DAW": "Et musikkprogram der du tar opp, klipper og mikser flere spor. Bokstavene står for {en:digital audio workstation}.",
    "diminuendo": "Gradvis svakere.",
    "dirigent": "Den som leder et kor eller et orkester, med hele partituret foran seg.",
    "disco": "Dansemusikk fra 1970-tallet med basstromme på alle fire slagene.",
    "dissonans": "Toner som gnisser mot hverandre og gir spenning.",
    "drop": "Stedet i elektronisk dansemusikk der bassen og trommene kommer tilbake for fullt etter en oppbygging.",
    "dynamikk": "Forskjellen på sterkt og svakt i musikken.",
    "effektlyd": "En lyd som viser at noe skjer, for eksempel ei dør som smeller.",
    "ekko": "En lyd som kommer tilbake så sent at du hører den som en ny lyd.",
    "ener": "Det første og tyngste slaget i takten.",
    "ensemble": "En gruppe som spiller, synger eller danser sammen.",
    "EQ": "Et verktøy som gjør mørke, midtre eller lyse deler av lyden sterkere eller svakere.",
    "fill": "En kort overgang på trommer eller et annet instrument, ofte i den siste takten før en ny del.",
    "filter": "Et verktøy som slipper gjennom noen deler av lyden og stenger andre ute.",
    "flerstemt": "Når ulike toner synges eller spilles samtidig.",
    "flow": "Måten en rapper legger ordene på i takten.",
    "foley": "Lyder til film og teater som lages for hånd i takt med det som skjer.",
    "form": "Rekkefølgen på delene i musikken.",
    "følger": "Den som svarer på bevegelsene til føreren i en pardans.",
    "fører": "Den som viser vei i en pardans.",
    "gehør": "Evnen til å høre og huske musikk og spille eller synge den uten noter.",
    "grafisk partitur": "Et partitur med tegn og streker i stedet for vanlige noter.",
    "gregoriansk sang": "Enstemmig kirkesang på latin, uten faste slag.",
    "groove": "Mønsteret trommer og bass lager sammen, og følelsen av at det svinger.",
    "grunntone": "Tonen en akkord eller en skala har navn etter.",
    "house": "Elektronisk dansemusikk fra Chicago på 1980-tallet.",
    "ikke-binær": "En person som verken er bare mann eller bare kvinne.",
    "iscenesettelse": "Alt som er valgt for å vise en artist eller en historie på en bestemt måte: klær, lys, bilder og bevegelser.",
    "joik": "Den tradisjonelle sangformen til samene. En joik er ikke *om* noen. Man joiker noen.",
    "kanon": "En sang der alle synger det samme, men begynner til ulik tid.",
    "kjønnsrolle": "Forventninger i et samfunn til hvordan jenter, gutter, kvinner og menn skal være.",
    "klassisismen": "Tiden fra ca. 1770 til 1820 i musikken.",
    "klipping": "Skarp og stygg lyd som oppstår når et opptak er for sterkt for utstyret.",
    "kompressor": "Et verktøy som gjør de sterkeste delene av lyden svakere, så forskjellen på sterkt og svakt blir mindre.",
    "koreografi": "En dans som er planlagt og kan gjentas.",
    "kulokk": "Høy sang som ble brukt til å lokke dyrene hjem fra beite.",
    "kvantisering": "Å la programmet flytte toner og slag til nærmeste rute i takten.",
    "kvede": "Å synge gamle ballader uten instrumenter, på en fri måte.",
    "leie": "Hvor høyt eller lavt en melodi eller et instrument ligger.",
    "loop": "En kort bit musikk som gjentas uten stopp. Kalles også sløyfe.",
    "luohti": "Nordsamisk ord for joik. På sørsamisk heter det vuelie, og på lulesamisk vuolle.",
    "lyddesign": "Å velge og lage alle lydene til en film, et spill eller en forestilling.",
    "MIDI": "Beskjeder om hvilke toner som spilles, når og hvor sterkt. MIDI er ikke selve lyden.",
    "miks": "Balansen mellom sporene i en innspilling, og arbeidet med å finne den.",
    "motiv": "En kort musikalsk idé som er lett å kjenne igjen.",
    "motstemme": "En egen melodi som går samtidig med hovedmelodien.",
    "musikal": "Et teaterstykke der sang, dans og snakk forteller historien sammen.",
    "omkved": "En linje som kommer igjen i hvert vers av en ballade.",
    "omtale": "En tekst som forteller andre om musikk, en konsert eller en forestilling.",
    "oppbygging": "Den delen av en låt der spenningen øker fram mot droppet.",
    "opptakt": "Toner som kommer før den første eneren.",
    "ostinat": "Et kort mønster som gjentas mange ganger.",
    "ouverture": "Musikk som spilles før en opera, en ballett eller en musikal begynner.",
    "overstemme": "En stemme som ligger over melodien.",
    "partitur": "Noter som viser alle stemmene under hverandre.",
    "personjoik": "En joik som hører til ett bestemt menneske.",
    "pianorull": "En visning i musikkprogrammer der tonene er streker i et rutenett: høyden er tonen, og lengden er varigheten.",
    "produsent": "Den som leder arbeidet med en innspilling og ofte lager mye av musikken.",
    "renessansen": "Tiden fra ca. 1430 til 1600 i musikken.",
    "repertoar": "Sangene, dansene og stykkene du kan.",
    "romantikken": "Tiden fra ca. 1820 til 1900 i musikken.",
    "romklang": "Lyd som ligger igjen i et rom etter at kilden er stille.",
    "sampling": "Å bruke en bit av et opptak i en ny låt.",
    "sekvens": "Et motiv som gjentas høyere eller lavere.",
    "sequencer": "Et apparat eller en del av et program som spiller et mønster av toner om og om igjen.",
    "stereotypi": "En fast og forenklet forestilling om hvordan en gruppe mennesker er.",
    "strofe": "Et annet ord for vers i en sang eller et dikt.",
    "subkultur": "En gruppe som holder sammen om noe, for eksempel musikk, klær og verdier, og som skiller seg fra det vanlige rundt.",
    "synthesizer": "Et elektronisk instrument som lager lyd av bølgeformer.",
    "takt": "En gruppe slag mellom to taktstreker.",
    "techno": "Elektronisk dansemusikk fra Detroit på 1980-tallet.",
    "tekstur": "Hvor tett musikken er, og hvordan lagene ligger i forhold til hverandre.",
    "tersavstand": "To trinn i skalaen, for eksempel fra C til E.",
    "tinnitus": "Piping eller sus i ørene som ikke kommer fra noe utenfor.",
    "toneart": "Skalaen musikken er bygd på, og tonen som kjennes som hjemme.",
    "transponere": "Å flytte musikk til en annen toneart.",
    "treklang": "En akkord med tre toner: ta en tone, hopp over én, ta den neste, hopp over én og ta den neste.",
    "underholdning": "Musikk og sceneshow som skal more eller røre publikum.",
    "unisont": "Når alle synger eller spiller de samme tonene samtidig.",
    "vals": "En pardans i 3/4, med vekt på det første slaget.",
    "virkemiddel": "Et valg komponisten eller artisten gjør for å få musikken til å virke på en bestemt måte.",
    "vuelie": "Joik på sørsamisk.",
    "vuolle": "Joik på lulesamisk."
  }
}, () => [
{ navn: "Første uke: Seks konvolutter", f: kinosal(), laer: ["å finne fram i et partitur og følge flere stemmer samtidig", "hvordan akkorder og akkordrekker er bygd, og hvordan du velger akkorder til en melodi", "å flytte musikk til en ny toneart", "å holde din egen stemme når andre synger noe annet", "å øve smart og spille sammen i en gruppe"],
  inn: [
    `Mandag 2. november står 7A på scenen i den gamle kinoen i Tømmerhavn. Det lukter støv og smør. Midt på scenen er det en vareheis.

«Den ble brukt til å løfte filmruller, stoler og en gang en hest», sier Gudveig. Hun er 68 år og har nøklene til hele huset. «Den har stått stille siden 1998.»

Musikklæreren Ragna snur seg mot klassen. «Lørdag 12. desember er det premiere her. Musikalen heter *Heisen*. Den handler om en heisfører som aldri har gått ut av heisen sin. Dørene åpner seg i seks etasjer, og hver etasje er en ny tid. Mer vet jeg ikke. Resten skal dere skrive.»

Så deler hun ut seks konvolutter, én til hver gruppe.`,
    { f: folkene(), t: "Tømmerhavn, kinoen og folkene er funnet på. Musikken, historien og faget du lærer, er ekte." },
    { f: kortene(), t: "Kortene som lå i konvoluttene. Hver gruppe har fått en stil, fire akkorder og et ord." },
    { regel: "- Taktarten er 4/4.\n- Refrenget er nøyaktig åtte takter. Akkordene på kortet spilles to ganger, én akkord i hver takt.\n- Ordet på kortet skal lande på **eneren** (det første slaget) i den takten som står på kortet.\n- Alt annet bestemmer gruppa selv.", navn: "Reglene fra Ragna" },
    `Tobias teller på fingrene. «Seks grupper, seks numre. Men en musikal må ha en finale. Hvem lager den?»

«Finalen er ferdig», sier Ragna. «Dere har den allerede.»

Det blir stille. Alle ser i konvoluttene sine en gang til. Der er det bare ett kort.

«Hver fredag får dere stille meg ett spørsmål som kan besvares med ja eller nei», sier Ragna. «Har dere ikke funnet finalen innen torsdag 10. desember klokka 18, åpner dere denne.» Hun henger en sjuende konvolutt på en spiker inne i heisen.`,
    { tenk: "Se på de seks kortene. Skriv ned to ting som er like på alle, og to ting som er forskjellige. Skriv også det første du selv tror om finalen. Du får bruk for notatene.", linjer: 5, svar: "Like: fire akkorder, et ord og et taktnummer. Forskjellig: stil, tid, akkorder og takt. Det du tror nå, er riktig å skrive ned uansett. Sammenlign det med det du tror senere." }
  ],
  del: [
  { navn: "Partitur: alle stemmene samtidig", ferd: ["mu7-partitur"], antall: [1, 0, 0, 1, 1], inn: [
    `Gruppe 1 skriver en ballade i middelalderstil. Linnea synger, og de andre spiller blokkfløyte, cello og tamburin. Tre dager senere har de fire løse ark, og ingen vet hvor de andre er.

«Dere trenger et partitur», sier Ragna.

Et **partitur** viser hva alle spiller, med stemmene under hverandre. Hvert instrument har sin egen linje, som vi kaller en **stemme**. Du leser fra venstre mot høyre, som ellers. Det nye er at du også leser *loddrett*: Alt som står rett under hverandre, klinger **samtidig**.`,
    { f: partitur([{ navn: "Fløyte", n: "r:4 | r:4 | E5:2 G5:2 | G5:2 E5:2" }, { navn: "Sang", n: stykke(1).n.split(" | ").slice(0, 4).join(" | "), tx: stykke(1).tx }, { navn: "Cello", nokkel: "f", n: "G2:2 D3:2 | D3:2 A2:2 | E3:2 B2:2 | C3:4" }, { navn: "Tamburin", nokkel: "slag", n: "r:4 | x:2 x:2 | x x x:2 | x:2 r:2" }], { toneart: 1, per: 2, akk: ["G", "D", "Em", "C"] }), t: "De fire første taktene av balladen. Tallene øverst teller taktene. Akkordene står over." },
    `Slik finner du fram:

1. Finn **linja** til instrumentet. Navnet står helt til venstre.
2. Finn **takten**. Tallet står over, og taktstrekene går på samme sted i alle stemmene.
3. Finn **slaget**. Se hva som står rett over og rett under.

Prøv: Hva klinger på det første slaget i takt 3? Fløyta har E, sangen har H, og celloen har E. Alle tre tonene hører til akkorden Em.

I takt 1 og 2 har fløyta et lite, svart rektangel som henger under en linje. Det er **heltaktspause**: stille i hele takten. Den som har pause, må telle for å komme inn riktig. Bytt ut det første tallet for hver takt, så mister du ikke tellingen: ***1**-2-3-4, **2**-2-3-4, **3** …*`,
    { regel: "Vannrett: hva **én** stemme gjør, takt for takt.\n\nLoddrett: hva **alle** gjør i samme øyeblikk.", navn: "To måter å lese på" },
    `### Orkesterets rekkefølge

I partituret til et symfoniorkester kan det stå over tjue linjer. Derfor er rekkefølgen nesten alltid den samme, ovenfra og ned: **treblås, messing, slagverk, stryk**. Solister og kor står rett over strykerne. Band har ingen fast rekkefølge, men sangen står ofte øverst og bass og trommer nederst.

Musikerne spiller fra ark med bare sin egen stemme. Det er **dirigenten** som har hele partituret, for dirigenten må vite hva alle skal gjøre. Hånda viser slagene. I 4/4 går den *ned, inn, ut, opp*. Ettslaget er alltid ned.`,
    { rad: [{ f: F.dirigent("4/4", { b: 230 }), t: "Slagfiguren for 4/4, sett av den som dirigerer." }, { f: F.dirigent("3/4", { b: 230 }), t: "Slagfiguren for 3/4: ned, ut, opp." }] },
    { feil: "«Jeg har bare pauser i to takter, så da kan jeg slappe av.»", rett: "Pausen er en del av stemmen din. Tell taktene, og se på dirigenten eller den som teller inn. Å komme inn på riktig sted er like viktig som å spille riktige toner." },
    { ...nummer(1, "Balladen om døra"), t: "Sangstemmen til gruppe 1. Døra er heisdøra, og den som synger, bor i en borg." },
    { gjor: "1. Klapp rytmen i sangstemmen mens dere tramper pulsen. Tempoet er 84 slag i minuttet.\n2. Syng melodien på «no» til den sitter. Legg så på teksten.\n3. La en eller to spille celloens toner på en gitar, et piano eller et stavspill: G og D i takt 1, D og A i takt 2, E og H i takt 3, C i takt 4.\n4. Slå tamburinen på 1 og 3.\n5. Begynn med bare sangen. La ett instrument til komme inn for hver gang dere spiller de åtte taktene.\n\nGitar- og ukulelegrep til G, D, Em og C finner du i 7B.", navn: "Slik gjør dere" },
    { gjor: "Finn tre ting i rommet som låter forskjellig, for eksempel et penal, en boks og et ark. Tegn partituret deres i skjemaet: ett kryss for hvert slag dere skal spille. Minst én av dere skal ha pause i hele den første takten.\n\nSpill det mens en fjerde person peker på slagene. Bytt så stemmer uten å endre noe på arket. Låter det likt?", navn: "Lag et partitur for tre ting", f: F.trommer({ basstromme: "................", skarptromme: "................", hihat: "................" }, { navn: { basstromme: "ting 1", skarptromme: "ting 2", hihat: "ting 3" }, tall: true }), bred: true },
    `Fredag stiller klassen det første spørsmålet. De er enige om hva de skal spørre om: *Er finalen gjemt et sted her i kinoen?*

«Nei», sier Ragna.`
  ], oppg: [
    O(1, "Bruk partituret til balladen. Hvilket instrument har pause i de to første taktene?", "Fløyta."),
    O(2, "Hva synger Linnea på det første slaget i takt 2, og hvilken tone spiller celloen samtidig?", "Hun synger *syn-* i «synger» på tonen A, og celloen spiller D.", { linjer: 1 }),
    O(3, "Du har pause i fire takter i 4/4 og kommer inn i takt 5. Skriv hvordan du teller.", "**1**-2-3-4, **2**-2-3-4, **3**-2-3-4, **4**-2-3-4, og så inn på neste ener.", { linjer: 2 }),
    O(4, "Et orkester har disse stemmene. Skriv dem i den rekkefølgen de står i partituret: *fiolin, trompet, pauker, fløyte, cello*.", "Fløyte (treblås), trompet (messing), pauker (slagverk), fiolin og cello (stryk). Den lyseste i familien står øverst.", { linjer: 2 }),
    O(5, "Tamburinen mangler en stemme i takt 1. Skriv en rytme som gjør at sangen fortsatt høres tydelig. Forklar valget ditt.", "Mange svar er gode. For eksempel ett slag på eneren: Da får sangeren pulsen og blir ikke forstyrret i de raske åttedelene.", { linjer: 3, f: F.trommer({ tamburin: "................" }, { tall: true }) })
  ] },

  { navn: "Akkordrekker: rommet melodien bor i", ferd: ["mu7-akkordrekker"], antall: [1, 1, 1, 1, 1], inn: [
    `Elle har stemt bassen. På kortet til gruppe 4 står det A, E, F#m og D. Hun spiller grunntonene, én i hver takt, om og om igjen. Etter to minutter nynner halve klassen med. Det finnes ingen melodi ennå, men det kjennes som en låt.

En **akkord** er flere toner som klinger samtidig. Den vanligste typen er **treklangen**: Ta en tone, hopp over én i skalaen, ta den neste, hopp over én og ta den neste. Tonen du begynner på, er **grunntonen**, og den gir akkorden navn.`,
    { rad: [{ f: F.klaver({ fra: "C4", til: "C5", merk: { C4: "1", E4: "2", G4: "3" }, navn: true }), t: "**C**: C, E og G" }, { f: F.klaver({ fra: "C4", til: "C5", merk: { A4: "1", C4: "2", E4: "3" }, navn: true }), t: "**Am**: A, C og E" }], t: "Tallene viser rekkefølgen du bygger i. Tonene kan ligge i hvilken oktav du vil. Det er fortsatt samme akkord." },
    `Lager du en treklang på hver tone i C-durskalaen, får du seks akkorder som brukes hele tiden. Tre av dem er **dur** (C, F og G), og tre er **moll** (Dm, Em og Am). En liten *m* betyr moll. Forskjellen er tonen i midten: I moll ligger den en halvtone lavere.`,
    { tab: [["Akkord", "Toner", "Type"], ["C", "C E G", "dur"], ["Dm", "D F A", "moll"], ["Em", "E G H", "moll"], ["F", "F A C", "dur"], ["G", "G H D", "dur"], ["Am", "A C E", "moll"]], t: "De seks vanligste akkordene i C-dur." },
    { regel: "I denne boka heter tonen rett under C **H**. Tonen en halvtone lavere heter **B**. Slik har det lenge vært vanlig i Norge.\n\nI engelskspråklige land, og på de fleste nettsider med akkorder, heter den første tonen **B**, og den andre **B♭** (*{en:B flat}*). Mange norske musikere skriver også sånn. Så ser du akkorden **Bm** på en utenlandsk side, er det den vi kaller **Hm**.\n\nTegnet **#** gjør tonen en halvtone høyere: F# heter *fiss*. Tegnet **b** gjør den en halvtone lavere: Eb heter *ess*.", navn: "H, B og B♭" },
    `### Hjem, bort og hjem igjen

En **akkordrekke** er akkorder i en bestemt rekkefølge. Rekka gjentas ofte mange ganger i en låt. I C-dur er C «hjemme». Der kan musikken falle til ro. G drar oss tilbake til C, og F ligger et stykke unna. Stopper du på G, henger musikken i lufta.`,
    { f: F.lyder(["C G Am F", "C Am F G", "Am G F E"].map(l => ({ bpm: 92, gj: 2, spor: [{ n: l.split(" ").map(a => ({ C: "C4+E4+G4", G: "B3+D4+G4", Am: "C4+E4+A4", F: "C4+F4+A4", E: "B3+E4+G#4" })[a] + ":4").join(" "), i: "piano", s: .5 }, { n: l.split(" ").map(a => ({ C: "C3", G: "G2", Am: "A2", F: "F2", E: "E2" })[a] + ":2").flatMap(x => [x, x]).join(" "), i: "elbass", s: .7 }] })), { navn: ["C – G – Am – F", "C – Am – F – G", "Am – G – F – E"] }), t: "Tre rekker du har hørt mange ganger: **C – G – Am – F**, **C – Am – F – G** og **Am – G – F – E**. Den siste går ned som en trapp og er vanlig i spansk flamenco. Følg bassen, for den spiller grunntonen." },
    `Ingen eier en akkordrekke. Tusenvis av låter bruker de samme fire akkordene, og likevel er de helt forskjellige. Det er melodien, rytmen, teksten og klangen som gjør låta til din.

**Tolvtaktersbluesen** er den mest kjente av de lange rekkene. Den har tre akkorder fordelt på tolv takter og har vært brukt i over hundre år, først i blues og jazz og senere i rock ’n’ roll.`,
    { f: F.formkart(["C", "C", "C", "C", "F", "F", "C", "C", "G", "F", "C", "C"], {}), t: "Tolvtaktersblues i C. Hver rute er en takt. Les fra venstre, og tell med." },
    `### Hvilken akkord passer?

Når du har en melodi og skal finne akkorder, ser du på tonene i takten. Tonene på eneren og de lange tonene teller mest.`,
    { eks: "Finn en akkord til hver av de to taktene. Velg mellom C, F, G og Am.", f: F.hor("E4 G4 C5:2 | A4 F4 C5:2", { takt: "4/4", b: 460 }), los: ["**Skriv tonene:** Takt 1 har E, G og C. Takt 2 har A, F og C.", "**Sammenlign med tabellen:** C-akkorden har C, E og G. Alle tonene i takt 1 er med.", "**Gjør det samme for takt 2:** F-akkorden har F, A og C. Den passer.", "**Hør etter:** Spill eller syng. Flere akkorder kan passe, og da er det øret ditt som velger."] },
    `### Fra akkorder til melodi

Du kan også gå den andre veien: Først velger du akkordene, og så lager du melodien. Da begynner du med tonene som finnes i akkorden, og pynter etterpå.`,
    { eks: "Lag en melodi på fire takter til rekka C – Am – F – G.", f: `<div style="display:grid;gap:10px;max-height:none">${F.hor("G4:4 | A4:4 | A4:4 | B4:4", { takt: "4/4", akk: ["C", "Am", "F", "G"], navn: true, b: 460, t: "Skjelettet" })}${F.hor("G4 E4:.5 F4:.5 G4:2 | A4 C5:.5 B4:.5 A4:2 | A4 F4:.5 G4:.5 A4:2 | B4 A4 G4:2", { takt: "4/4", akk: ["C", "", "", "", "Am", "", "", "", "F", "", "", "", "G"], b: 560, t: "Den ferdige melodien" })}</div>`, los: ["**Velg én tone fra hver akkord,** helst toner som ligger nær hverandre: G, A, A, H. Det er skjelettet.", "**Gi den en rytme:** lang, kort-kort, *lang*. Bruk den samme rytmen i tre takter, så blir den lett å huske.", "**Fyll inn mellom tonene.** I takt 1 er F ikke med i akkorden, men den er kort og leder til G. Da låter det fint.", "**Gjør slutten annerledes.** Takt 4 går rolig nedover. Den stopper på G, så musikken vil videre. Skal den være ferdig, legger du til en takt med C."] },
    `### Med ørene

Å spille på **gehør** er å lære med ørene i stedet for noter. Slik har folk lært bort slåtter, blues og barnesanger i hundrevis av år. Det er en ferdighet, og den kan øves som alt annet.`,
    { regel: "1. **Hør** stedet tre ganger uten å spille.\n2. **Nynn bassen,** den dypeste tonen. Hold den, og let på instrumentet til du finner den. Oftest er det grunntonen i akkorden.\n3. **Finn hjem:** Hvilken tone kunne låta ha sluttet på? Den forteller deg tonearten.\n4. **Ta to takter av melodien.** Syng dem før du leter. Finn den første tonen, og spør for hver tone etterpå: opp, ned eller lik?\n5. **Dur eller moll?** Prøv begge, og hør hvilken som ikke skurrer.", navn: "Slik lærer du en låt på gehør" },
    ...sang("nattbussen", { b: 700, noter: { flytt: 2 }, gjor: "Notene står her i C-dur. Da er akkordene i vers og refreng Am, F, C og G, og i brua kommer Dm i tillegg.\n\n1. Spill bare grunntonene først: A, F, C, G, én for hver takt.\n2. Legg til grep på ukulele, gitar eller piano.\n3. Syng i denne rekkefølgen: vers 1, refreng, vers 2, refreng, bro, refreng.\n4. Bruk få instrumenter i vers 1, og legg til flere i refrenget.\n5. La brua begynne svakt og bli sterkere helt til det siste refrenget." }),
    { gjor: "Gå sammen to og to, med hvert deres instrument eller bare stemmene.\n\n1. Bli enige om fem toner: C, D, E, G og A.\n2. Den ene spiller fire toner. Den andre skal ikke se, bare høre, og spille det samme tilbake.\n3. Bytt etter fem ganger. Går det lett, øker dere til åtte toner.\n4. Én spiller akkordene C, F, G og Am i en rekkefølge ingen vet. Den andre lukker øynene og rekker opp hånda hver gang C kommer.", navn: "Herm med ryggen til" },
    { gjor: "Skriv akkordene C, Dm, Em, F, G og Am på hver sin lapp. Legg fire av dem på rad, og spill dem på piano, gitar, ukulele eller bare med grunntonene.\n\nBytt plass på to lapper om gangen. Hvilken rekke kjennes trist, hvilken er åpen, og hvilken vil aldri slutte? Skriv ned den du liker best. Nynn en melodi oppå.", navn: "Seks lapper" },
    { tenk: "Sett deg ved et piano, eller tenk deg tangentene. Akkordene på kort 4 er A, E, F#m og D. Hvor mange av dem er dur, og hvor mange er moll? Gjør det samme med de fem andre kortene. Hva ser du?", linjer: 3, svar: "På kort 4 er det tre dur og én moll. Det samme gjelder alle kortene: tre dur og én moll. På kort 1–4 står mollakkorden som nummer tre. På kort 5 står den først, og på kort 6 står den sist." }
  ], oppg: [
    O(1, "Hvilke tre toner er det i F-akkorden? Bruk regelen «ta en, hopp over én».", "F, A og C."),
    O(1, "Er akkorden dur eller moll?\n\na) G\n\nb) Em\n\nc) Am\n\nd) F", "a) dur b) moll c) moll d) dur"),
    O(2, "Skriv akkordene i tolvtaktersbluesen i C etter hukommelsen, takt for takt.", "C C C C, F F C C, G F C C.", { linjer: 1 }),
    O(3, "En takt har tonene D, G og H. Hvilken akkord passer? Hvilken grunntone skal bassen spille?", "G-akkorden (G, H, D). Bassen spiller G."),
    O(3, "En venn finner en låt på nettet med akkordene **B♭ – F – Gm – E♭**. Hva heter de fire akkordene i denne boka?", "B, F, Gm og Eb (ess)."),
    O(4, "Melodien slutter på tonen C. Prøv å avslutte med C-akkorden, F-akkorden og Am-akkorden. Tonen C finnes i alle tre. Beskriv forskjellen.", "C kjennes som hjemme og helt ferdig. F kjennes åpen, som om det kommer mer. Am gir en mørkere slutt.", { linjer: 3 }),
    O(4, "Lag en melodi på fire takter til akkordene som står over notelinja. Skriv skjelettet først, med én tone fra hver akkord, og fyll inn etterpå.", "Sjekk eneren i hver takt: takt 1 A, C eller E, takt 2 F, A eller C, takt 3 C, E eller G, takt 4 E, G eller H. Spill den sammen med akkordene, og endre det du ikke liker.", { bred: true, f: F.noter("C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4", { takt: "4/4", tom: true, akk: ["Am", "", "", "", "F", "", "", "", "C", "", "", "", "Em"], b: 560 }) }),
    O(5, "Lag åtte takter med akkorder til en scene der heisen står fast mellom to etasjer, og så løsner. Bruk bare akkordene i tabellen. Forklar hvorfor du valgte dem.", "For eksempel Am, Am, F, G, Am, F, G, C: Mollakkorden og den åpne G-en holder på spenningen, og den siste C-en er stedet der heisen begynner å gå.", { linjer: 5 })
  ] },

  { navn: "Transponere: samme musikk, ny plass", ferd: ["mu7-transponere"], antall: [1, 1, 1, 1, 1], inn: [
    `Aida spiller trompet i skolekorpset. Hun leser jazzmelodien til gruppe 3 fra notene til pianisten, og det låter forferdelig. Begge spiller det som står. Likevel ligger trompeten et hakk for lavt hele veien.

Feilen er ikke hos Aida. Musikken må **transponeres**.

Å transponere er å flytte all musikken like langt opp eller ned, så den fortsatt høres ut som seg selv. Alle tonene flyttes **like mange halvtoner** i samme retning. En halvtone er avstanden fra én tangent til den aller nærmeste, også når den er svart.`,
    { f: F.klaver({ fra: "C4", til: "C5", merk: { C4: "0", "C#4": "1", D4: "2", "D#4": "3", E4: "4", F4: "5", "F#4": "6", G4: "7", "G#4": "8", A4: "9", "A#4": "10", B4: "11", C5: "12" }, navn: true }), t: "Tallene viser hvor mange halvtoner det er opp fra C. Mellom E og F og mellom H og C er det bare én." },
    { eks: "Flytt melodien C D E C to halvtoner opp.", los: ["C + 2 halvtoner er **D**.", "D + 2 halvtoner er **E**.", "E + 2 halvtoner er **Fiss**, ikke F. Fra E til F er det bare én.", "C + 2 halvtoner er **D**. Svaret er D E Fiss D."], f: `<div style="display:grid;gap:10px;max-height:none">${F.hor("C4 D4 E4 C4", { takt: "4/4", navn: true, b: 340, t: "I C-dur" })}${F.hor("D4 E4 F#4 D4", { takt: "4/4", navn: true, b: 340, t: "I D-dur" })}</div>` },
    { feil: "Å flytte hver note ett trinn opp på notelinjene og glemme de svarte tangentene. Da blir C D E C til D E **F** D.", rett: "Tell halvtoner. Med F i stedet for Fiss blir den tredje tonen for lav, og melodien høres plutselig ut som moll." },
    `### Akkordene flytter med

Akkorder transponeres på samme måte. Flytt grunntonene like langt, og la dur være dur og moll være moll. Fra C-dur til G-dur er det sju halvtoner opp, eller fem ned.`,
    { tab: [["Toneart", "1", "2", "3", "4"], ["C-dur", "C", "Am", "F", "G"], ["D-dur (2 opp)", "D", "Hm", "G", "A"], ["F-dur (5 opp)", "F", "Dm", "B", "C"], ["G-dur (7 opp)", "G", "Em", "C", "D"]], t: "Den samme akkordrekka i fire tonearter." },
    `### Hvorfor flytte?

- **Stemmen:** Går melodien for høyt eller for lavt, flytter du den til den passer for dem som skal synge.
- **Grepene:** Noen tonearter er lettere på gitar og ukulele. Med en **capo** på gitarhalsen flytter du alt opp og bruker de samme grepene.
- **Instrumentet:** Noen instrumenter er **transponerende**. Trompeten og klarinetten Aida og de andre i korpset spiller, er i B. Når de spiller tonen som er skrevet C, hører vi B, to halvtoner lavere. Notene deres må derfor stå to halvtoner *høyere* enn det som skal klinge.`,
    { rad: [{ f: F.noter("C4 D4 E4 F4 | G4:4", { takt: "4/4", b: 360 }), t: "Slik skal det klinge" }, { f: F.noter("D4 E4 F#4 G4 | A4:4", { takt: "4/4", b: 360, toneart: 2 }), t: "Slik må det stå for trompet i B" }] },
    `### Det Aida får øye på

Aida skriver ut trompetnotene. Jazzen klinger i B-dur, så notene hennes må stå to halvtoner høyere, i C-dur. Akkordene B, F, Gm og Eb blir til C, G, Am og F.

Torsdag bytter Linnea og Sverre sang for moro skyld. Linnea har akkordene G, D, Em og C. Sverre har D, A, Hm og G. «Vent litt», sier Sverre og teller på tangentene. «Hvis jeg flytter mine fem halvtoner opp, blir de helt like dine.»

Aida legger arket sitt på bordet. «Kan dere flytte deres til C-dur også?»`,
    { tenk: "Gjør det samme som Aida. Flytt akkordene på kort 1, 2, 3 og 4 så den første akkorden blir C. Kort 1 skal fem halvtoner opp, kort 2 to ned, kort 3 to opp og kort 4 tre opp. Fyll ut tabellen.", f: skjema([["Kort", "Akkordene", "Flyttet til C"], ["1", "G D Em C", ""], ["2", "D A Hm G", ""], ["3", "B F Gm Eb", ""], ["4", "A E F#m D", ""]], 30), svar: "Alle fire blir C, G, Am og F." },
    `«Fire av seks er like», sier Tobias. «Men ikke vårt. Vi begynner på Am. Og kortet til Mio begynner på feil akkord uansett hvordan vi snur på det.»

Mio trekker på skuldrene. «Det er en vanlig akkordrekke. Kanskje Ragna bare ble lei av å finne på nye.»`,
    { ...nummer(3, "Ba-da-dap!"), t: "Jazznummeret til gruppe 3 klinger i B-dur. Spill åttedelene lange og korte annenhver gang, så det svinger." },
    { gjor: "1. Klapp en jevn puls, og knips på 2 og 4.\n2. Én gruppe synger taktene med tekst. Den andre svarer «ba-da-dap!» i takt 2, 4, 6 og 8. Dette kalles **spørsmål og svar**.\n3. Bytt ut «ba-da-dap» med en egen rytme. I jazzen er det lov å finne på nytt hver gang.\n4. Tempoet er 132 slag i minuttet. Øv i 100 først.", navn: "Slik gjør dere" },
    { visste: "Mange artister synger låtene sine i en lavere toneart på konsert enn på innspillingen, særlig når de blir eldre. Bandet transponerer. De fleste i salen merker det ikke, for avstandene mellom tonene er de samme." },
    ...sang("shenandoah", { b: 720, oversatt: true, gjor: "Melodien går fra lav A til høy D. Det er langt. Finn ut hva som passer for dere.\n\n1. Syng den laveste tonen (på *Oh*) og den høyeste.\n2. Er den laveste for lav, flytter dere alt tre halvtoner opp. Da blir D-dur til F-dur, og akkordene D, G, A7 og Hm blir F, B, C7 og Dm.\n3. Er den høyeste for høy, flytter dere to halvtoner ned. Da blir akkordene C, F, G7 og Am.\n4. Syng rolig, med lange linjer. Pust der det er komma." })
  ], oppg: [
    O(1, "Hvor mange halvtoner er det opp?\n\na) fra C til D\n\nb) fra E til F\n\nc) fra G til A\n\nd) fra C til G", "a) 2 b) 1 c) 2 d) 7"),
    O(2, "Flytt melodien G A H G to halvtoner opp.", "A H Ciss A."),
    O(2, "Hva hører vi når en trompet i B spiller tonen som er skrevet D?", "C. Den klinger to halvtoner lavere."),
    O(3, "En sang i D-dur har akkordene D, G og A. Klassen synes den er for høy og vil ha den i C-dur. Hva blir akkordene?", "C, F og G. Alt flyttes to halvtoner ned."),
    O(4, "Linnea vil spille en sang i A-dur med grepene til G-dur. På hvilket bånd må hun sette capoen? Forklar.", "På andre bånd. Fra G til A er det to halvtoner, og hvert bånd er én halvtone.", { linjer: 2 }),
    O(5, "En melodi går fra D til høy F. Du synger godt fra lav B til høy D. Hvilke tonearter kan du velge hvis sangen står i F-dur nå? Vis hvordan du tenker.", "Den høyeste tonen må minst tre halvtoner ned (F til D). Den laveste tåler høyst fire ned (D til B). Du kan altså flytte tre eller fire ned: til D-dur eller Dess-dur. D-dur er enklest å spille.", { linjer: 5 })
  ] },

  { navn: "Å holde sin egen stemme", ferd: ["mu7-sang"], antall: [1, 0, 1, 1, 1], inn: [
    `Onsdag skal alle 24 synge sammen for første gang. Det går bra helt til Ragna deler dem i to. Etter fire takter synger begge halvdelene det samme.

«Den andre gruppa sugde meg inn», sier Mio.

Synger alle de samme tonene samtidig, er det **unisont**. Synger vi ulike toner samtidig, er det **flerstemt**. Det finnes mange måter å gjøre det på, og her er fire, fra den letteste til den vanskeligste:`,
    { tab: [["Måte", "Slik gjør dere det"], ["**Bordun**", "En gruppe holder én tone hele tiden, mens de andre synger melodien."], ["**Ostinat**", "En gruppe gjentar et kort mønster under melodien."], ["**Kanon**", "Alle synger det samme, men begynner til ulik tid."], ["**Understemme**", "En egen linje som følger melodien, ofte to skalatrinn lavere (terser)."]] },
    { f: partitur([{ navn: "Melodi", n: "E4 F4 G4 E4 | F4 E4 D4:2 | E4 F4 G4 C5 | A4 G4 E4:2", f: BLA }, { navn: "Understemme", n: "C4 D4 E4 C4 | D4 C4 B3:2 | C4 D4 E4 E4 | F4 E4 C4:2", f: ROD }], { per: 2, navnB: 124 }), t: "Understemmen ligger for det meste to trinn under melodien. Lær den alene først." },
    { f: F.lyd({ bpm: 88, spor: [{ n: "E4 F4 G4 E4 | F4 E4 D4:2 | E4 F4 G4 C5 | A4 G4 E4:2", i: "floyte", s: .9 }, { n: "C4 D4 E4 C4 | D4 C4 B3:2 | C4 D4 E4 E4 | F4 E4 C4:2", i: "klarinett", s: .8 }] }, { t: "Hør begge stemmene", sakte: true }) },
    { regel: "1. Lær stemmen din **alene** til den kjennes som en egen melodi.\n2. Syng den svakt mens de andre synger sin.\n3. Hold en hånd bak øret, så hører du deg selv bedre.\n4. Lytt etter den felles klangen. Hører du bare din egen stemme, synger du for sterkt.", navn: "Slik holder du stemmen" },
    ...sang("vinden_blaaser", { gjor: "1. Lær sangen unisont. Den går i moll. Tempoet er 104.\n2. Del dere i to grupper. Gruppe 2 begynner når gruppe 1 kommer til *over mark*.\n3. Prøv med tre og så fire grupper.\n4. Avslutt slik: Alle synger sangen to ganger, og hver gruppe holder den siste tonen til alle er ferdige." }),
    `### Sanger som bar på noe

Etter borgerkrigen i USA (1861–1865) ble slaveriet forbudt. Men de som hadde vært slavebundet, var langt fra frie. «Oh, Freedom» er fra denne tiden. Hundre år senere ble den sunget igjen, på marsjer for like rettigheter i 1950- og 1960-årene. Sangeren **Odetta** ga den ut på plate i 1956 og gjorde den kjent for mange. Den ble også sunget på marsjen i Washington i august 1963, der omkring 250 000 mennesker møtte opp.

Slike sanger er laget for å synges av mange. De har korte linjer som gjentas, så alle kan være med etter ett minutt. Hør hvordan ordet *freedom* strekkes ut og får flere toner.`,
    ...sang("oh_freedom", { b: 800, oversatt: true, gjor: "1. Én person synger den første linja. Alle svarer med den neste. Slik kan de som ikke kan sangen, lære den underveis.\n2. Legg på en bordun: En gruppe holder tonen D på «oo».\n3. Snakk om hva teksten sier før dere synger den for andre. Den er alvorlig, og den fortjener ro.\n4. Lag gjerne et nytt vers sammen. Bytt bare ut *weeping* med noe dere vil ha slutt på." }),
    ...sang("jeg_lagde_meg", { b: 700, gjor: "Balladen forteller om en som får beskjed om at kjæresten er syk, og rir gjennom natta. Den er i moll, og melodien går langsomt. Edvard Grieg skrev den ut for mannskor.\n\n1. Les teksten høyt først. *Silde* betyr sent, og *kvide* betyr sorg.\n2. En forsanger tar de første linjene. Alle synger den siste: «Ingen har man elsket over henne.»\n3. En slik linje som kommer igjen, heter **omkved**. Syng den svakt, som et ekko." }),
    `### Åtte hundre år gammel kanon

Den kanonen vi har de eldste notene til, er engelsk og fra rundt 1260. Den heter «Sumer is icumen in». Fire stemmer synger etter hverandre om sommer, gjøk og en spretten okse, mens to andre stemmer gjentar et ostinat i bunnen.`,
    ...sang("sumer_is_icumen", { b: 760, akk: false, oversatt: true, gjor: "Språket er engelsk slik det var på 1200-tallet. Bruk uttalen under notene.\n\n1. Lær de åtte første taktene først.\n2. En ny gruppe begynner hver gang den forrige har sunget to takter.\n3. Noen kan holde D og A som bordun hele veien.\n4. Gå gjerne i ring mens dere synger. Hver gruppe tar sin egen kvart av ringen." })
  ], oppg: [
    O(2, "Hva kalles det?\n\na) Alle synger de samme tonene samtidig.\n\nb) Alle synger det samme, men begynner til ulik tid.\n\nc) En gruppe holder én tone under melodien.", "a) unisont b) kanon c) bordun"),
    O(2, "En kanon er åtte takter lang. Fire grupper begynner med to takters mellomrom. Hvor mange takter har gått når den siste gruppa er ferdig med å synge kanonen én gang?", "Den siste gruppa begynner etter seks takter og synger i åtte: 6 + 8 = 14 takter."),
    O(3, "Skriv understemmen til melodien G F E D med avstand to skalatrinn (terser). Du er i C-dur.", "E D C H."),
    O(4, "Hvorfor passer «Oh, Freedom» godt til å synges av tusenvis av mennesker som ikke har øvd sammen? Skriv minst to grunner.", "For eksempel: korte linjer som gjentas, få nye ord i hvert vers, rolig og tydelig melodi, og en forsanger kan begynne mens de andre svarer.", { linjer: 3 }),
    O(5, "Lag en rolig andrestemme på fire takter til melodien under. Bruk bare halvnoter og helnoter, og velg toner fra akkorden som står over takten.", "For eksempel: takt 1 E og G, takt 2 D, takt 3 C og E, takt 4 F og A. Syng eller spill den sammen med melodien, og endre det du ikke liker.", { bred: true, f: `<div style="display:grid;gap:12px;max-height:none">${F.noter("C5 G4 E4 G4 | D5 B4 G4:2 | C5 A4 E4 A4 | A4 G4 F4:2", { takt: "4/4", akk: ["C", "", "", "", "G", "", "", "Am", "", "", "", "F"], b: 560 })}${F.noter("C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4", { takt: "4/4", tom: true, b: 560 })}</div>` })
  ] },

  { navn: "Øve inn og spille sammen", ferd: ["mu7-samspill"], antall: [1, 1, 1, 0, 0], inn: [
    `Torsdag klokka tre står alle i gruppe 4 og spiller så sterkt de kan. Elle stopper. «Hørte dere trommene?» Ingen hørte trommene. Det var trommeslageren som spurte.

Å spille sammen er mer enn at alle kan sitt. Et band deler på jobbene:

- **Trommene** holder pulsen.
- **Bassen** binder trommene og akkordene sammen.
- **Gitar og piano** spiller akkordene.
- **Melodien** ligger øverst, og alle de andre må gi den plass.`,
    { f: F.bilde("oving", { navn: true, anim: false, maks: 560 }), t: "En gruppe som øver. Formen henger på veggen, og alle ser hverandre." },
    `### Tell inn

Før dere begynner, teller én person to takter i det tempoet dere skal ha: «*Én … to … én, to, tre, fire!*» Da vet alle både når og hvor fort. Velg tempo etter den travleste delen av låta. Går den, går resten også.

### Lytt utover

Hører du sangeren mens du spiller? Hvis ikke, spiller du for sterkt. Kommer det en endring, gir dere **tegn**: et blikk, et nikk eller en løftet gitarhals.

### Øv smart

Forskere i Texas lot 17 pianister øve på tre vanskelige takter. Dagen etter skulle de spille dem igjen. Hvor lenge de hadde øvd, sa lite om hvor godt det gikk. Det som hang sammen med et godt resultat, var hvor stor *del* av forsøkene som var riktige. De beste stoppet ved feilen, spilte stedet saktere og gjentok det til det satt.`,
    { regel: "1. **Finn** de to taktene som ikke går.\n2. **Halver** tempoet.\n3. Spill dem **riktig tre ganger** på rad.\n4. **Øk** tempoet litt om gangen.\n5. Sett dem **inn i låta** igjen, med takten før og takten etter.", navn: "Fem steg for et vanskelig sted" },
    { eks: "Rocken til gruppe 4 går i 138 slag i minuttet. I takt 6 faller de fra hverandre. Lag en plan for ti minutter.", los: ["**To minutter:** Bare bass og trommer spiller takt 5 til 7 i 70 slag i minuttet. Sitter det, er ikke feilen der.", "**Tre minutter:** Gitaren blir med. Gruppa hører at gitaren bytter til E ett slag for sent.", "**Tre minutter:** Alle tre spiller stedet riktig tre ganger på rad i 70, så i 100, så i 120.", "**To minutter:** Hele refrenget i 138. Skriv ned hva dere fant ut, så dere slipper å lete neste gang."] },
    `Når noe skurrer, leter dere etter feilen sammen. Ta bort alt unntatt bass og trommer. Legg så til ett instrument om gangen.

Snakk om **musikken**, ikke om personen. «Du ødelegger refrenget» hjelper ingen. «I takt 5 blir det rotete, kan vi ta bare bass og piano?» gir gruppa noe å gjøre.`,
    `### Skriv logg

En **arbeidslogg** er noen linjer etter hver øving: hva dere prøvde, hva dere hørte, og hva dere gjør neste gang. Bruk fagord, så skjønner dere den også om to uker. «Det gikk dårlig» hjelper ikke. «Refrenget øker i **tempo** når **dynamikken** går opp» gjør det.`,
    { tab: [["Dag", "Det vi prøvde", "Det vi hørte", "Neste gang"], ["tirsdag", "refrenget i 138", "gitaren skifter akkord ett slag for sent i takt 6", "takt 5–7 i 70, bare bass og trommer først"], ["torsdag", "takt 5–7 i 70 og 100", "skiftet sitter, men trommene er for sterke", "trommene **mezzoforte** (middels sterkt)"], ["fredag", "hele refrenget i 138", "skiftet sitter, og sangen høres", "lage en overgang fra verset"]], t: "Loggen til gruppe 4 etter tre øvinger." },
    `### Øv med telefon eller datamaskin

Et musikkprogram kan være den tålmodigste i bandet:

- **Metronomen** holder pulsen og avslører hvor du skynder deg.
- **Saktere avspilling** gjør en rask låt langsom uten at tonene blir dypere.
- En **sløyfe** gjentar to takter til de sitter.
- Et **komp** uten din egen stemme lar deg øve som om bandet var der.
- Et **opptak** forteller hva du *gjorde*, ikke hva du trodde du gjorde.`,
    { gjor: "Velg to takter du synes er vanskelige.\n\n1. Ta opp deg selv, bare én gang. Ikke hør på det ennå.\n2. Øv i sju minutter: halvt tempo, sløyfe på de to taktene, og litt raskere hver gang du har fått til tre på rad.\n3. Ta opp en gang til.\n4. Hør på begge opptakene, og fyll ut loggen. Skriv minst ett fagord i hver rute.", navn: "Før og etter", f: skjema([["", "Det jeg hørte", "Det jeg vil gjøre neste gang"], ["Opptak 1", "", ""], ["Opptak 2", "", ""]], 44), bred: true },
    { snakk: "Les setningene, og gjør dem om til noe gruppa kan bruke:\n\n- «Du spiller alltid for fort.»\n- «Det der var dårlig.»\n- «Kan ikke noen andre synge?»\n\nBli enige om to regler for hvordan dere snakker når dere øver. Skriv dem på formkartet på veggen." },
    { gjor: "Tre personer og ett minutt på klokka. Den første slår jevn puls på låret. Den andre klapper på 2 og 4. Den tredje lager sin egen rytme på et penal.\n\nTell inn. Når den første nikker, bytter alle rolle uten å stoppe. Klarer dere å bli svakere og sterkere sammen uten å si noe?", navn: "Bytt uten å stoppe" },
    { visste: "Bruk ørepropper eller hold avstand når dere øver med trommesett og forsterkere i et lite rom. Må dere rope til en som står en armlengde unna, er det så sterkt at ørene kan ta skade over tid. Det står mer om hørsel i 6C." },
    ...sang("sjtsjedryk", { b: 700, gjor: "Fire toner som går igjen og igjen. Det er nesten hele stykket. **Mykola Leontovytsj** laget det i 1916 av en gammel ukrainsk nyttårssang om ei svale som spår et godt år. Mange kjenner det fra julefilmer.\n\n1. Gruppe A lærer motivet i de fire første taktene. Det skal gå helt jevnt, som et urverk.\n2. Gruppe B spiller én lang tone i hver takt: G, F, Eb, D. Så begynner den på nytt. I takt 17–20 er det pause. De fire siste taktene har G, Eb, D og G.\n3. Gruppe C tar takt 13–20, der melodien klatrer opp og faller ned igjen.\n4. Begynn med A alene, helt svakt. B kommer inn etter fire takter. Bli litt sterkere for hver fjerde takt.\n5. Slutt slik dere begynte: A alene, svakere og svakere.\n6. Ta opp øvingen, hør på den sammen, og velg én ting dere vil gjøre bedre. Spør alle før dere tar opp, og slett opptaket når dere er ferdige." })
  ], oppg: [
    O(1, "Hvem i bandet gjør dette?\n\na) holder pulsen\n\nb) binder trommer og akkorder sammen\n\nc) ligger øverst og bærer teksten", "a) trommene b) bassen c) sangen (melodien)"),
    O(2, "Hvorfor bør dere velge tempo etter den vanskeligste delen av låta?", "Da kan hele låta spilles i samme tempo. Velger dere etter den letteste delen, må dere bremse når det blir vanskelig.", { linjer: 1 }),
    O(3, "Fire takter tar hvor lang tid i 120 slag i minuttet? Taktarten er 4/4.", "4 takter er 16 slag. 120 slag i minuttet er 2 slag i sekundet, så det tar 8 sekunder.", { linjer: 1 }),
    O(4, "Mia har spilt en vanskelig takt 40 ganger. 10 ganger var riktig. Noah har spilt den 12 ganger, og 9 var riktige. Hvem ligger best an til i morgen ifølge undersøkelsen? Forklar med tall.", "Noah. Hos Noah var 9 av 12 riktige, altså tre av fire. Hos Mia var bare én av fire riktig. Da øver man også inn feilen.", { linjer: 3 }),
    O(4, "I en logg står det bare: «Det gikk mye bedre i dag.» Skriv linja på nytt, så gruppa kan bruke den på neste øving. Finn på det som mangler, og bruk minst to fagord.", "For eksempel: «Overgangen til refrenget sitter nå i 100 slag i minuttet, men crescendoet kommer for tidlig. Neste gang: samme sted i 120, og hold igjen til takt 4.»", { linjer: 3 }),
    O(5, "Du skal lære en hel sang på gehør på fem dager, og du har bare et opptak av den. Skriv en plan for hver dag. Hvordan vil du bruke avspilling, sløyfe og opptak av deg selv? Hvordan vet du at du er ferdig?", "En god plan lytter først, deler sangen i små biter, tar melodi og bass hver for seg, øver sakte før du øker, og sammenligner ditt eget opptak med det du lærer av. Du er ferdig når du klarer sangen fra start til slutt uten opptaket.", { linjer: 6 }),
    O(5, "Gruppa di har spilt en låt gjennom sju ganger, og den blir ikke bedre. Alle er slitne. Skriv en plan for de siste femten minuttene, med tid på hvert punkt.", "En god plan velger ett eller to steder, begynner sakte med få instrumenter, setter stedene inn i låta igjen og avslutter med noe gruppa får til.", { linjer: 5 })
  ] }
  ], sam: ["I et partitur klinger det som står rett under hverandre, samtidig. Tell taktene når du har pause.", "En treklang er en tone, hopp over én, den neste, hopp over én, og den neste. I moll er tonen i midten en halvtone lavere enn i dur.", "En akkordrekke gjentas ofte. Ingen eier den, så du kan bruke den i egne låter.", "Å transponere er å flytte alt like mange halvtoner. Dur forblir dur, og moll forblir moll.", "Vil du holde din egen stemme, lærer du den alene først.", "Øv sakte og riktig på det stedet som ikke går, og snakk om musikken, ikke om personen."] }
]);
}
