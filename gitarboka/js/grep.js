/* ============================================================
   Gitarboka: strenger, bånd og grep (ren regning, ingen tegning)

   Streng 1 er den tynneste (lys E), streng 6 den tykkeste (dyp E).
   Akkorder skrives med engelske navn i koden: «Bm» er norsk Hm og
   «Bb» er norsk B. Vis dem alltid med GREP.vis().
   Et grep har b (bånd) og f (finger) fra streng 6 til 1, slik det
   er vanlig: «x32010». null = strengen skal ikke klinge.
   Filen virker også i Node, så testen kan regne ut alle tonene.
   ============================================================ */
const GREP = (() => {
  const NAVN = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
  const TRINN = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const STEMMING = [40, 45, 50, 55, 59, 64];   // streng 6 → 1: E A D G H E
  const TYPER = {
    dur: { t: [0, 4, 7], navn: "dur", kort: "", om: "Lys og glad." },
    m: { t: [0, 3, 7], navn: "moll", kort: "m", om: "Mørkere og litt vemodig." },
    7: { t: [0, 4, 7, 10], navn: "7", kort: "7", om: "Litt spent. Den vil videre til en annen akkord." },
    maj7: { t: [0, 4, 7, 11], navn: "maj7", kort: "maj7", om: "Drømmende og myk." },
    m7: { t: [0, 3, 7, 10], navn: "m7", kort: "m7", om: "Rolig og jazzete moll." },
    sus2: { t: [0, 2, 7], navn: "sus2", kort: "sus2", om: "Åpen og svevende. Verken dur eller moll." },
    sus4: { t: [0, 5, 7], navn: "sus4", kort: "sus4", om: "Venter på å falle på plass i dur." },
    5: { t: [0, 7], navn: "kraft (5)", kort: "5", om: "Bare grunntone og kvint. Rå og tydelig." }
  };

  // Åpne grep, skrevet for hånd: [bånd, fingre] fra streng 6 til 1.
  const AAPNE = {
    C: [["x32010", "x32010"]], D: [["xx0232", "xx0132"]], E: [["022100", "023100"]], G: [["320003", "210003"], ["320033", "210034"]], A: [["x02220", "x01230"]],
    Am: [["x02210", "x02310"]], Dm: [["xx0231", "xx0231"]], Em: [["022000", "023000"]],
    C7: [["x32310", "x32410"]], D7: [["xx0212", "xx0213"]], E7: [["020100", "020100"]], G7: [["320001", "320001"]], A7: [["x02020", "x02030"]], B7: [["x21202", "x21304"]],
    Cmaj7: [["x32000", "x32000"]], Dmaj7: [["xx0222", "xx0123"]], Emaj7: [["021100", "031200"]], Fmaj7: [["xx3210", "xx3210"]], Gmaj7: [["320002", "320001"]], Amaj7: [["x02120", "x02130"]],
    Am7: [["x02010", "x02010"]], Dm7: [["xx0211", "xx0211"]], Em7: [["020000", "020000"], ["022030", "023040"]], Bm7: [["x20202", "x10203"]],
    Csus2: [["x30033", "x20034"]], Dsus2: [["xx0230", "xx0130"]], Esus2: [["024400", "013400"]], Fsus2: [["xx3013", "xx3014"]], Gsus2: [["3x0233", "2x0134"]], Asus2: [["x02200", "x01200"]],
    Csus4: [["x33011", "x34011"]], Dsus4: [["xx0233", "xx0134"]], Esus4: [["022200", "012300"]], Fsus4: [["xx3311", "xx3411"]], Gsus4: [["330013", "230014"]], Asus4: [["x02230", "x01230"]],
    E5: [["022xxx", "023xxx"]], A5: [["x022xx", "x023xx"]], D5: [["xx023x", "xx013x"]]
  };
  // Lette grep for små hender: få strenger og få fingre, men alltid riktige toner.
  const LETTE = {
    C: [["xxx010", "xxx010"]], G: [["xx0003", "xx0003"]], G7: [["xxx001", "xxx001"]], Em: [["xxx000", "xxx000"]], Am: [["xxx210", "xxx210"]],
    D: [["xxx232", "xxx132"]], F: [["xxx211", "xxx211"], ["xx3211", "xx3211"]], Dm: [["xxx231", "xxx231"]], E: [["xxx100", "xxx100"]], A: [["xxx220", "xxx120"]], Bm: [["xxx432", "xxx321"], ["xx4432", "xx3421"]], E7: [["xx0100", "xx0100"]]
  };
  // Former som kan flyttes: avstand fra grunntonens bånd, og fingre. Grunntonen ligger på streng 6 eller 5.
  const FLYTT = {
    dur: [[6, [0, 2, 2, 1, 0, 0], "134211"], [5, [null, 0, 2, 2, 2, 0], "x12341"]],
    m: [[6, [0, 2, 2, 0, 0, 0], "134111"], [5, [null, 0, 2, 2, 1, 0], "x13421"]],
    7: [[6, [0, 2, 0, 1, 0, 0], "131211"], [5, [null, 0, 2, 0, 2, 0], "x13141"]],
    maj7: [[6, [0, null, 1, 1, 0, null], "1x342x"], [5, [null, 0, 2, 1, 2, 0], "x13241"]],
    m7: [[6, [0, 2, 0, 0, 0, 0], "131111"], [5, [null, 0, 2, 0, 1, 0], "x13121"]],
    sus2: [[5, [null, 0, 2, 2, 0, 0], "x13411"]],
    sus4: [[6, [0, 2, 2, 2, 0, 0], "123411"], [5, [null, 0, 2, 2, 3, 0], "x12341"]],
    5: [[6, [0, 2, 2, null, null, null], "134xxx"], [5, [null, 0, 2, 2, null, null], "x134xx"]]
  };

  function del(akk) {
    const m = /^([A-G][#b]?)(.*)$/.exec(akk);
    if (!m) return null;
    const type = m[2] === "" ? "dur" : m[2];
    if (!TYPER[type]) return null;
    let pc = TRINN[m[1][0]] + (m[1][1] === "#" ? 1 : m[1][1] === "b" ? -1 : 0);
    pc = (pc + 12) % 12;
    return { rot: m[1], pc, type };
  }
  const norskRot = r => r === "B" ? "H" : r === "Bb" ? "B" : r.replace("#", "♯").replace("b", "♭");
  const vis = akk => { const d = del(akk); return d ? norskRot(d.rot) + TYPER[d.type].kort : akk; };
  // Slik akkorden leses høyt: «A-moll», «H-sju», «Fiss-moll-sju».
  function si(akk) {
    const d = del(akk); if (!d) return akk;
    const r = { B: "Hå", Bb: "Be", "C#": "Siss", "F#": "Fiss", "G#": "Giss", Ab: "Ass", Eb: "Ess", E: "E", C: "Se", G: "Ge", D: "De" }[d.rot] || d.rot;
    return r + { dur: "", m: "-moll", 7: "-sju", maj7: "-mai-sju", m7: "-moll-sju", sus2: "-suss-to", sus4: "-suss-fire", 5: "-fem" }[d.type];
  }
  const toner = akk => { const d = del(akk); return TYPER[d.type].t.map(x => (d.pc + x) % 12); };

  // Tonehøyden (midi) på en streng og et bånd. Kapo og stemming flytter alt.
  const tone = (streng, baand, valg) => ((valg && valg.stemming) || STEMMING)[6 - streng] + baand + ((valg && valg.kapo) || 0);

  function lagGrep(akk, b, f, slag, ekstra) {
    const g = { akk, b, f, slag, ...ekstra };
    // Samme finger på flere strenger i samme bånd: et barrégrep.
    g.barre = [];
    for (let n = 1; n <= 4; n++) {
      const st = []; f.forEach((x, i) => { if (x === n) st.push(6 - i); });
      if (st.length > 1) g.barre.push({ f: n, b: b[6 - st[0]], fra: Math.max(...st), til: Math.min(...st) });
    }
    const pos = b.filter(x => x > 0);
    g.fra = pos.length && Math.max(...pos) > 4 ? Math.min(...pos) - 1 : 0;   // første båndstav som vises
    // Fingrene i rekkefølgen de settes ned (dypeste streng først, barréfingeren aller først).
    g.fingre = [];
    for (let i = 0; i < 6; i++) if (f[i]) {
      const bar = g.barre.find(x => x.f === f[i]);
      if (bar) { if (!g.fingre.some(x => x.f === f[i])) g.fingre.push({ f: f[i], s: bar.fra, til: bar.til, b: b[i], barre: true }); }
      else g.fingre.push({ f: f[i], s: 6 - i, b: b[i] });
    }
    g.fingre.sort((x, y) => (y.barre ? 1 : 0) - (x.barre ? 1 : 0));
    return g;
  }
  const les = t => [...t].map(c => c === "x" ? null : +c);

  // Alle måtene å ta en akkord på. slag: "aapen" | "lett" | "barre".
  const lager = new Map();
  function varianter(akk) {
    if (lager.has(akk)) return lager.get(akk);
    const d = del(akk), ut = []; if (!d) return ut;
    const nk = NAVN[d.pc] + TYPER[d.type].kort;
    (AAPNE[nk] || []).forEach(([b, f]) => ut.push(lagGrep(akk, les(b), les(f), "aapen")));
    const flytt = (FLYTT[d.type] || []).map(([s, av, f]) => {
      let r = (d.pc - STEMMING[6 - s] % 12 + 12) % 12; if (!r) r = 12;
      return lagGrep(akk, av.map(x => x === null ? null : x + r), les(f), "barre", { rot: s, r });
    }).sort((x, y) => x.r - y.r);
    // Høyt oppe på halsen er det trangt, så grep over tiende bånd tas bare med når ingenting annet finnes.
    flytt.forEach(g => { if (g.r <= 10 || !ut.length) ut.push(g); });
    (LETTE[nk] || []).forEach(([b, f]) => ut.push(lagGrep(akk, les(b), les(f), "lett")));
    lager.set(akk, ut);
    return ut;
  }
  // Hovedgrepet, eller det lette. «C/lett» velger den lette varianten, «F/lett2» den andre lette.
  function grep(navn) {
    const [akk, v] = navn.split("/"), alle = varianter(akk);
    if (!alle.length) return null;
    if (v && v.startsWith("lett")) return alle.filter(g => g.slag === "lett")[(+v.slice(4) || 1) - 1] || alle[0];
    if (v === "barre") return alle.find(g => g.slag === "barre") || alle[0];
    if (v && +v) return alle[+v - 1] || alle[0];
    return alle[0];
  }
  // Tonene grepet gir, fra streng 6 til 1 (null der strengen ikke skal klinge).
  const klang = (g, valg) => g.b.map((x, i) => x === null ? null : tone(6 - i, x, valg));

  // Er grepet riktig? Brukes av testen: feil toner, toner som mangler, om grunntonen er med, og om en hånd klarer det.
  function sjekk(g) {
    const vil = toner(g.akk), har = klang(g).filter(x => x !== null).map(x => x % 12), d = del(g.akk);
    const feil = har.filter(x => !vil.includes(x)), mangler = vil.filter(x => !har.includes(x));
    const pos = g.b.filter(x => x > 0), spenn = pos.length ? Math.max(...pos) - Math.min(...pos) : 0;
    const uten = g.b.some((x, i) => x > 0 && !g.f[i]) || g.f.some((x, i) => x && !(g.b[i] > 0));
    // En lavere finger skal aldri ligge på et høyere bånd enn en høyere finger.
    let krysser = false;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (g.f[i] && g.f[j] && g.f[i] < g.f[j] && g.b[i] > g.b[j]) krysser = true;
    const samme = [1, 2, 3, 4].some(n => new Set(g.b.filter((x, i) => g.f[i] === n)).size > 1);
    // En barréfinger ligger over alle strengene mellom endene, så ingen av dem kan være åpne eller lavere.
    const barreFeil = g.barre.some(q => { for (let s = q.til; s <= q.fra; s++) { const x = g.b[6 - s]; if (x !== null && x < q.b) return true; } return false; });
    return { feil, mangler, grunntone: har.includes(d.pc), spenn, uten, krysser, samme, barreFeil };
  }

  // Hvor på halsen en tone spilles i første posisjon: tynneste streng med lavest bånd.
  function plass(midi, valg = {}) {
    const pos = valg.pos || 0, st = valg.stemming || STEMMING, ut = [];
    for (let s = 1; s <= 6; s++) { const b = midi - st[6 - s]; if (b >= 0 && b <= 15 && (pos ? b >= pos && b <= pos + 4 : b <= 4)) ut.push([s, b]); }
    if (valg.streng) { const b = midi - st[6 - valg.streng]; return b >= 0 ? [valg.streng, b] : null; }
    if (!ut.length) { for (let s = 1; s <= 6; s++) { const b = midi - st[6 - s]; if (b >= 0 && b <= 15) return [s, b]; } return null; }
    return ut.sort((x, y) => x[1] - y[1] || x[0] - y[0])[0];
  }
  // Fingeren som brukes i en posisjon: én finger per bånd.
  const finger = (b, pos) => b ? Math.max(1, Math.min(4, b - (pos || 1) + 1)) : 0;

  return { NAVN, STEMMING, TYPER, AAPNE, LETTE, del, vis, si, norskRot, toner, tone, varianter, grep, klang, sjekk, plass, finger, lagGrep, les };
})();
if (typeof window !== "undefined") window.GREP = GREP;
if (typeof module !== "undefined") module.exports = GREP;
