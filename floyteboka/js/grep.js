/* ============================================================
   Grepene på sopranblokkfløyte (i C)

   TONEHØYDE: Overalt i Fløyteboka skrives tonene slik de NOTERES
   (C4 = lav C, B4 = den første H-en, D6 = høyeste D). Fløyta klinger en
   oktav høyere, så LYD og mikrofonen bruker noten + 12 halvtoner.
   Bare KLANG i hjelp.js (klingende() og notert()) regner om.

   Et grep er ti tegn: tommel, 1, 2, 3, 4, 5, 6a, 6b, 7a, 7b
     1 = dekket, 0 = åpent, h = halvt (tommelen lager en liten måne).
     6a og 7a er det store hullet i dobbelthullene, 6b og 7b det lille.
   Står det to grep, er det første barokk (engelsk) og det andre tysk.

   KILDER, sammenlignet hull for hull:
   - Yamaha: fingering_baroque.pdf og fingering_german.pdf (yamaha.com,
     Musical Instrument Guide, Recorder). Brukes der tabellene er ulike.
   - The Woodwind Fingering Guide, Recorder (wfg.woodwind.org), grunngrep
     og alternativer for «English» og «German».
   - «Soprano Recorder Fingerings», barokk og tysk, C4 til G5 (Peripole AR7B).
   Kildene er enige om alle barokke grep fra C4 til C6. Uenighetene er
   høy Ciss (C#6, vanskelig på alle fløyter) og Giss på tysk fløyte. Der
   står det andre grepet som alternativ.
   ============================================================ */
const GREP = (() => {
  const TAB = {
    "C4": ["1111111111"], "C#4": ["1111111110"], "D4": ["1111111100"], "Eb4": ["1111111000"], "E4": ["1111110000"],
    "F4": ["1111101111", "1111100000"], "F#4": ["1111011100", "1111011111"], "G4": ["1111000000"], "G#4": ["1110111000"],
    "A4": ["1110000000"], "Bb4": ["1101100000"], "B4": ["1100000000"], "C5": ["1010000000"], "C#5": ["0110000000"],
    "D5": ["0010000000"], "Eb5": ["0011111100"], "E5": ["h111110000"], "F5": ["h111101100", "h111100000"],
    "F#5": ["h111010000", "h111010011"], "G5": ["h111000000"], "G#5": ["h110100000", "h111011111"], "A5": ["h110000000"],
    "Bb5": ["h110111100"], "B5": ["h110110000"], "C6": ["h100110000"], "C#6": ["h101110011", "h101101111"], "D6": ["h101101100"]
  };
  const TONER = Object.keys(TAB);
  // Andre grep for samme tone: [grep, når det er lurt, bare for dette systemet]
  const ALT = {
    "B4": [["1011000000", "Lett når du går fram og tilbake mellom H og høy C."]],
    "C5": [["1001100000", "Et rart grep som er litt mykere i klangen."]],
    "C#5": [["1000000000", "Lett når du går fram og tilbake mellom Ciss og høy C."]],
    "G#4": [["1110110000", "Prøv dette hvis Giss blir for lav på din fløyte.", "tysk"]],
    "Bb4": [["1101011100", "Et annet grep for B."]],
    "F#5": [["h111011000", "Prøv dette hvis Fiss blir for høy.", "tysk"]],
    "G#5": [["h110100000", "Det barokke grepet virker ofte her også.", "tysk"]],
    "B5": [["h100011111", "Lett når du kommer fra høy C.", "barokk"], ["h100000000", "Enkelt, men litt ustemt."]],
    "Bb5": [["h110111000", "Med halvt hull 6, hvis tonen blir for lav."]],
    "D6": [["h111010011", "Et annet grep for den høyeste tonen.", "barokk"]]
  };
  const LIK = { "D#": "Eb", "A#": "Bb", "Db": "C#", "Gb": "F#", "Ab": "G#" };
  // Samme tone, samme navn: A#4 slås opp som Bb4.
  const nk = n => { const m = /^([A-G][#b]?)(\d)$/.exec(n); return m ? (LIK[m[1]] || m[1]) + m[2] : n; };
  const midi = n => LYD.midi(n);

  const FINGRE = [
    { nr: "T", navn: "tommelen", hand: "venstre", farge: "#ffb703" },
    { nr: "1", navn: "pekefingeren", hand: "venstre", farge: "#ff6b6b" },
    { nr: "2", navn: "langfingeren", hand: "venstre", farge: "#f783ac" },
    { nr: "3", navn: "ringfingeren", hand: "venstre", farge: "#da77f2" },
    { nr: "4", navn: "pekefingeren", hand: "høyre", farge: "#748ffc" },
    { nr: "5", navn: "langfingeren", hand: "høyre", farge: "#3bc9db" },
    { nr: "6", navn: "ringfingeren", hand: "høyre", farge: "#69db7c" },
    { nr: "7", navn: "lillefingeren", hand: "høyre", farge: "#c0eb75" }
  ];

  const les = s => [...s].map(c => c === "h" ? "h" : +c);
  function grep(n, system) { const t = TAB[nk(n)]; return t ? les(t[system === "tysk" && t[1] ? 1 : 0]) : null; }
  // Åtte fingre: 0 åpen, .5 halv, 1 dekket.
  const fingre = g => [g[0] === "h" ? .5 : g[0], g[1], g[2], g[3], g[4], g[5], (g[6] + g[7]) / 2, (g[8] + g[9]) / 2];
  const fraFingre = f => [f[0] === .5 ? "h" : f[0], f[1], f[2], f[3], f[4], f[5], f[6] ? 1 : 0, f[6] === 1 ? 1 : 0, f[7] ? 1 : 0, f[7] === 1 ? 1 : 0];
  // Hvilket hull lufta slipper ut av først: 0 = tommelhullet, 1–7, eller 8 = helt nederst.
  function forsteApne(g) { const f = fingre(g); if (f[0] === 0) return 0; for (let i = 1; i < 8; i++) if (f[i] < 1) return i; return 8; }
  function alternativer(n, system) { return (ALT[nk(n)] || []).filter(a => !a[2] || a[2] === system).map(a => ({ grep: les(a[0]), tekst: a[1] })); }
  // Hvilken tone gir dette grepet? null hvis det ikke er et grep vi kjenner.
  function finn(g, system) {
    const s = g.join("");
    for (const n of TONER) { if (grep(n, system).join("") === s) return n; }
    for (const n of TONER) if (alternativer(n, system).some(a => a.grep.join("") === s)) return n;
    return null;
  }
  // Fingrene som flytter seg fra ett grep til et annet.
  function endring(a, b) { const x = fingre(a), y = fingre(b); return x.map((v, i) => ({ f: i, fra: v, til: y[i] })).filter(e => e.fra !== e.til); }
  const fnavn = i => i === 0 ? "tommelen" : "finger " + i;
  const ogListe = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
  function endringTekst(a, b) {
    const e = endring(a, b), ned = e.filter(x => x.til === 1).map(x => fnavn(x.f)), opp = e.filter(x => x.til === 0).map(x => fnavn(x.f)), halv = e.filter(x => x.til === .5);
    const ut = [];
    if (opp.length) ut.push("Løft " + ogListe(opp));
    if (ned.length) ut.push("Legg ned " + ogListe(ned));
    halv.forEach(x => ut.push(x.f === 0 ? "Lag en liten åpning med tommelen" : "Dekk bare det store hullet med finger " + x.f));
    return ut.length ? ut.join(". ") + "." : "Alle fingrene blir liggende.";
  }
  function grepTekst(g) {
    const f = fingre(g), nede = f.map((v, i) => v === 1 ? i : -1).filter(i => i > 0);
    const t = f[0] === 1 ? "Tommelen er på" : f[0] === .5 ? "Tommelen er halvt på" : "Tommelen er av";
    const h = [6, 7].filter(i => f[i] === .5).map(i => `Finger ${i} dekker bare det store hullet`);
    return [t + (nede.length ? `, og finger ${ogListe(nede.map(String))} er nede` : ""), ...h].join(". ") + ".";
  }

  // Tonen som kommer når grepet er riktig, men tommelhullet står åpent (fra grepene med åpent tommelhull i Woodwind Fingering Guide).
  const TOMMEL_AV = { "C4": "D5", "D4": "Eb5", "E4": "E5", "F4": "E5", "G4": "C5", "A4": "C#5" };
  // Hva gikk sannsynligvis galt når «vil» skulle spilles og «hort» kom ut?
  function feil(vil, hort, system) {
    vil = nk(vil); hort = nk(hort);
    const d = midi(hort) - midi(vil), a = fingre(grep(vil, system)), gh = grep(hort, system), hoyVil = midi(vil) >= midi("E5");
    if (d % 12 === 0) return d > 0 ? "Den hoppet opp. Blås mykere." : hoyVil ? "Den ble lav. Lag en liten åpning med tommelen, og blås litt friskere." : "Den ble for lav.";
    if (TOMMEL_AV[vil] === hort) return "Sjekk at tommelen dekker hullet bak.";
    if (d >= 13 || !gh && d > 0) return "Det pep! Sjekk at alle hullene er tette, og blås mykere.";
    if (gh) {
      const b = fingre(gh), oppe = a.map((v, i) => v === 1 && b[i] < 1 ? i : -1).filter(i => i >= 0), nede = a.map((v, i) => v < 1 && b[i] === 1 ? i : -1).filter(i => i >= 0);
      if (d > 0 && oppe.length) return oppe[0] === 0 ? "Sjekk at tommelen dekker hullet bak." : `Sjekk at ${ogListe(oppe.slice(0, 2).map(fnavn))} dekker ${oppe.length > 1 ? "hullene" : "hullet"} helt.`;
      if (d < 0 && nede.length) return `Løft ${ogListe(nede.slice(0, 2).map(fnavn))}.`;
      if (nede.length) return `Løft ${ogListe(nede.slice(0, 2).map(fnavn))}.`;
      if (oppe.length) return `Sjekk at ${ogListe(oppe.slice(0, 2).map(fnavn))} dekker helt.`;
    }
    return d > 0 ? "Sjekk at alle fingrene dekker hullene helt." : "Kanskje har du én finger for mye nede.";
  }
  // Triller der bare én finger beveger seg, regnet ut fra grepene over.
  function triller(system) {
    const ut = [];
    TONER.forEach(a => [1, 2].forEach(steg => {
      const b = TONER.find(x => midi(x) === midi(a) + steg); if (!b) return;
      const ga = [grep(a, system), ...alternativer(a, system).map(x => x.grep)], gb = [grep(b, system), ...alternativer(b, system).map(x => x.grep)];
      let funn = null;
      ga.forEach(x => gb.forEach(y => { const e = endring(x, y); if (!funn && e.length === 1 && e[0].f > 0 && e[0].til + e[0].fra === 1) funn = { a, b, ga: x, gb: y, f: e[0].f }; }));
      if (funn) ut.push(funn);
    }));
    return ut;
  }

  /* ---------- Navn og farger ---------- */
  const FARGE = { C: "#ff4f3b", D: "#ff9a1f", E: "#ffd23f", F: "#3cc46b", G: "#2f8cff", A: "#9b5cff", B: "#ff6fb5",
    "C#": "#b3261e", Eb: "#b87300", "F#": "#0b7a55", "G#": "#1b4fae", Bb: "#8a4b2a" };
  const uten = n => nk(n).replace(/\d/, "");
  const farge = n => FARGE[uten(n)] || "#888";
  // Samme farger på notepapiret, men gult på hvitt og mørkeblått på mørkt blir borte. Derfor litt andre toner der.
  const PAPIR = { C: ["#ee3a26", "#ff6b5a"], D: ["#ee8100", "#ff9a1f"], E: ["#d39300", "#ffd23f"], F: ["#1f9e4c", "#4fd47e"], G: ["#1f78ee", "#5aa6ff"], A: ["#8a45f5", "#b98cff"], B: ["#e83e95", "#ff86c1"],
    "C#": ["#b3261e", "#ff8f85"], Eb: ["#a86800", "#f0ad3c"], "F#": ["#0b7a55", "#35cf9a"], "G#": ["#1b4fae", "#86adff"], Bb: ["#8a4b2a", "#dc9b76"] };
  const noteFarge = n => { const f = PAPIR[uten(n)]; return f ? `light-dark(${f[0]},${f[1]})` : "var(--note)"; };
  const morkFarge = n => uten(n).length > 1;           // hvit skrift på de mørke
  const tekst = n => LYD.norsk(nk(n));                 // H, B, F♯
  const uttale = n => LYD.uttale(nk(n));               // Fiss
  const okt = n => +n.slice(-1);
  const hoyde = n => okt(n) >= 6 ? 2 : okt(n) >= 5 ? 1 : 0;
  // «høy C», «lav C» der det finnes to å velge mellom.
  const fullt = n => (okt(n) >= 6 ? "høyeste " : okt(n) === 5 ? "høy " : ["C", "C#", "D", "Eb"].includes(uten(n)) ? "lav " : "") + uttale(n);

  return { TAB, TONER, ALT, FINGRE, nk, grep, fingre, fraFingre, forsteApne, alternativer, finn, endring, endringTekst, grepTekst, feil, triller, farge, noteFarge, morkFarge, tekst, uttale, fullt, hoyde, okt, ogListe, fnavn, midi, _les: les };
})();
window.GREP = GREP;
