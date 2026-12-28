/* ============================================================
   Pianoboka: selve boka, kapittel 1–7 (resten står i bok2.js og bok3.js)

     kap(id, { t tittel, u undertittel, c farge, m medalje, mc medaljefarge, tegn, pr forslag til premie })
     lek(id, tittel, lærer, steg, øvelse)
       lærer    det som er nytt her: toner («F4») og tegn («♯ 1/8 3/4 pause …»). Testen sjekker at ingenting brukes før det er lært.
       steg     forklaringen: [tekst, scene, valg] (scener.js)
       øvelse   { type, … } fra ovelser.js og leker.js, eller en liste med flere etter hverandre
     prove(tittel, øvelser)   kapittelprøven, alltid sist. Id-en blir «prove-<kapittel>».

   ID-ENE ER FASTE: endres de, mister barnet stjernene. Toner er skrevet C4@1:2 (tone@finger:slag). B er B (tonen som også kalles H på norsk).
   Tekstene leses høyt. Korte setninger og enkle ord, særlig til og med kapittel 5.
   ============================================================ */
const BOK = { kap: [], l: [], id: {} };
const { kap, lek, prove, H5, V5, HG, VG, spiller } = (() => {
  let K = null;
  function kap(id, o) { K = { id, nr: BOK.kap.length, l: [], ...o }; BOK.kap.push(K); }
  function lek(id, t, lar, steg, ov) { const l = { id, t, lar: lar ? lar.split(" ") : [], steg, ov: [].concat(ov), kap: K, nr: K.l.length, i: BOK.l.length }; if (BOK.id[id]) throw new Error("Id brukt to ganger: " + id); K.l.push(l); BOK.l.push(l); BOK.id[id] = l; return l; }
  const prove = (t, ov) => { const l = lek("prove-" + K.id, t, "", [], ov); l.prove = true; K.prove = l; };
  // Faste håndstillinger: skriv bare bokstavene, så kommer oktav og finger av seg selv
  const stilling = (o, f) => s => s.split(/\s+/).map(x => (/^[A-G]/.test(x) ? x.split("+").map(y => { const [, n, r] = /^([A-G])(.*)$/.exec(y); return o[n] + "@" + f[n] + r; }).join("+") : x)).join(" ");
  const H5 = stilling({ C: "C4", D: "D4", E: "E4", F: "F4", G: "G4" }, { C: 1, D: 2, E: 3, F: 4, G: 5 }), V5 = stilling({ C: "C3", D: "D3", E: "E3", F: "F3", G: "G3" }, { C: 5, D: 4, E: 3, F: 2, G: 1 });
  const HG = stilling({ G: "G4", A: "A4", B: "B4", C: "C5", D: "D5" }, { G: 1, A: 2, B: 3, C: 4, D: 5 }), VG = stilling({ G: "G2", A: "A2", B: "B2", C: "C3", D: "D3" }, { G: 5, A: 4, B: 3, C: 2, D: 1 });
  const spiller = (s, x = {}) => ({ type: "spill", s, ...x });
  /* Leksjonene med bare ett steg får ett til: starten av sangen med hånd og noter, eller hvordan øvelsen virker. */
  const START = { h: ["Slik begynner sangen. Se hvilke fingre som spiller.", "Hør starten her. Se på hånda og notene samtidig.", "Dette er de første tonene. Syng gjerne med!"], v: ["Slik begynner bjørnen. Se hvilke fingre som spiller.", "Hør starten her. Se på hånda og notene samtidig."], b: ["Slik begynner sangen. Se hvordan hendene deler på jobben.", "Hør starten her. Hvilken hånd spiller først?", "Se på begge hendene og notene. Vil du, kan du øve én hånd om gangen."] };
  const HVORDAN = {
    herm: o => ["Siden spiller først. Så er det din tur å spille de samme tonene.", "klaver", { spill: o.fraser ? o.fraser[0] : o.toner.split(" ").slice(0, 3).join(" "), h: o.hand || "h", ark: true, bpm: 84 }],
    hor: () => ["Lukk gjerne øynene mens du lytter. Du kan høre så mange ganger du vil.", "dyr", { l: ["katt", "ugle"], toner: "C4 E4 G4 E4 C4", ms: 420 }],
    par: () => ["Snu to kort om gangen. Husk hvor de ligger, og finn dem som hører sammen.", "symbol", { l: [["?", "Snu ett"], ["?", "Snu ett til"], ["★", "Et par!"]], toner: ["C4", "E4", "C5"] }],
    regn: o => ["Se på noten, og trykk på tangenten før den lander. Du har god tid.", "ark", { [o.noekkel === "v" ? "v" : "h"]: o.toner.split(" ").slice(0, 4).join(" "), bpm: 66 }],
    les: o => ["Se først om noten sitter på en linje eller i et mellomrom. Så teller du deg fram.", "ark", { [o.noekkel === "v" ? "v" : "h"]: o.toner.split(" ").filter(n => o.noekkel !== "b" || +n.slice(-1) > 3).slice(0, 4).join(" "), bpm: 66 }],
    takt: o => ["Metronomen teller en hel takt først. Så begynner du på eneren.", "puls", { takt: parseInt(o.takt || (o.s && SANGER[o.s] ? SANGER[o.s].takt : "4/4")), bpm: 88 }]
  };
  function fyllUt() {
    BOK.l.forEach(l => {
      if (l.prove || l.steg.length > 1) return; const o = l.ov.find(x => x.type === "spill") || l.ov[0]; let st = null;
      if (o.type === "spill") { const s = o.s ? SANGER[o.s] : o; if (!s) return; const to = s.h && s.v ? "b" : s.h ? "h" : "v", T = parseFloat(s.takt || "4") / (/8$/.test(s.takt || "") ? 2 : 1); st = [START[to][l.i % START[to].length], "klaver", { sang: o.s || o, til: (T < 3 ? 4 : 2) + (s.opptakt ? 1 : 0), ark: true }]; }
      else if (HVORDAN[o.type]) st = HVORDAN[o.type](o); if (st) l.steg.push(st);
    });
  }
  BOK.fyllUt = fyllUt;
  return { kap, lek, prove, H5, V5, HG, VG, spiller };
})();
// Bildene av noter som brukes i spørsmål
const notebilde = (s, x = {}) => () => ARK.bilde({ takt: "4/4", ...(typeof s === "string" ? { h: s } : s) }, { rad: false, finger: false, bokstaver: false, farger: false, utenTakt: true, utenSlutt: true, luft: 12, ...x });

/* ==================== 1 Bli kjent med pianoet ==================== */
kap("k1", { t: "Bli kjent med pianoet", u: "Tangentene og navnene", c: "#ffd23f", m: "Bronsemedalje", mc: "#d98a4e", pr: "velge middag på fredag" });
const TRE = "C#4 D#4", TRI = "F#4 G#4 A#4";
lek("k1-hei", "Hei, piano!", "", [
  ["Dette er tangentene på et piano. Noen er hvite, og noen er svarte.", "klaver", { lys: "C4 D4 E4 F4 G4 A4 B4 C#4 D#4 F#4 G#4 A#4", ms: 260 }],
  ["Når du trykker, slår en liten hammer på en streng. Da kommer lyden!", "hammer"],
  ["Nå kan du prøve. Trykk på mange ulike tangenter!", "dyr", { l: ["rev", "katt"], toner: "C4 E4 G4 C5" }]
], { type: "utforsk", n: 10, si: "Trykk på ti ulike tangenter. Hvordan låter de?" });
lek("hoyt-lavt", "Høyt og lavt", "", [
  ["Helt til venstre bor bjørnen. Der er tonene lave og mørke.", "bolger", { l: [["Lavt", "bjorn", "C3", .9, 90, 1.4]], igjen: false }],
  ["Helt til høyre bor fuglen. Der er tonene høye og lyse.", "bolger", { l: [["Lavt", "bjorn", "C3", .9, 90, 1.2], ["Høyt", "fugl", "C5", .7, 26, 1.2]] }]
], { type: "finn", toner: "C3 C5", omr: ["C3", "C5"], dyr: { C3: "bear", C5: "chick" }, si: "Bjørnen brummer lavt helt til venstre. Fuglen synger høyt helt til høyre. Trykk på den aller laveste og den aller høyeste hvite tangenten! De lyser.",
  hva: r => (r[0] === "C3" ? "den laveste tangenten, helt til venstre" : "den høyeste tangenten, helt til høyre"), mik: "en lav C og en høy C", feil: () => "Den er i midten." });
lek("k1-hor-hoyt", "Bjørn eller fugl?", "", [
  ["Nå skal du bruke ørene. Hør: bjørnen er lav …", "bolger", { l: [["Lav", "bjorn", "G2", .9, 100, 1.4]], igjen: false }],
  ["… og fuglen er høy.", "bolger", { l: [["Høy", "fugl", "E5", .7, 22, 1.4]], igjen: false }]
], { type: "hor", sp: "hoytlavt", runder: 6 });
lek("k1-sitt", "Slik sitter du", "", [
  ["Sitt midt foran pianoet. Rett rygg, som en konge eller dronning.", "sitt"],
  ["Er ryggen krum, blir armene fort slitne.", "sitt", { begge: true }],
  ["Når ikke føttene ned til gulvet? Sett en krakk under dem.", "sitt"]
], { type: "quiz", si: "Hvem sitter godt ved pianoet?", q: [
  { s: "Hvem sitter best?", v: [{ b: () => SCENER.sittBilde(false), t: "Rett rygg" }, { b: () => SCENER.sittBilde(true), t: "Krum rygg" }], f: "Ja! Rett rygg gir sterke fingre." },
  { s: "Hvor skal du sitte?", v: ["Midt foran pianoet", "Helt på kanten til venstre", "Under pianoet"], f: "Ja, midt foran!" },
  { s: "Føttene når ikke gulvet. Hva gjør du?", v: ["Setter en krakk under dem", "Dingler med beina", "Står på hodet"], f: "Ja! Da sitter du støtt." },
  { s: "Hvordan skal skuldrene være?", v: ["Myke og lave", "Helt oppe ved ørene"], f: "Ja, senk skuldrene og pust." }] });
lek("tvillinger", "Svarte tvillinger", "", [
  ["Se på de svarte tangentene. Noen står to og to, som tvillinger.", "klaver", { lys: "C#3 D#3 C#4 D#4", omr: ["C3", "B4"] }],
  ["Tvillingene hjelper deg å finne fram.", "klaver", { lys: "C#4 D#4", omr: ["C4", "B4"] }]
], { type: "finn", toner: "C#3 D#3 C#4 D#4", si: "Noen svarte tangenter står to og to, som tvillinger. De lyser gult. Trykk på alle de svarte tvillingene!",
  hva: () => "de svarte tvillingene som lyser gult", mik: "de svarte tvillingene", feil: (m, n) => (n.includes("#") ? "Den har to søsken. Tvillinger står bare to og to." : "Den er hvit. Tvillingene er svarte.") });
lek("k1-trillinger", "Svarte trillinger", "", [
  ["Andre svarte tangenter står tre og tre. De er trillinger.", "klaver", { lys: "F#3 G#3 A#3 F#4 G#4 A#4", omr: ["C3", "B4"], ms: 380 }],
  ["To, tre, to, tre. Slik er det på hele pianoet.", "klaver", { lys: "C#3 D#3 F#3 G#3 A#3 C#4 D#4 F#4 G#4 A#4", omr: ["C3", "B4"], ms: 300 }]
], { type: "finn", toner: "F#3 G#3 A#3 F#4 G#4 A#4", si: "Finn alle de svarte trillingene. De står tre og tre, og de lyser gult.",
  hva: () => "de svarte trillingene som lyser gult", mik: "de svarte trillingene", feil: (m, n) => (n.includes("#") ? "Den er en tvilling. Trillinger står tre og tre." : "Den er hvit. Trillingene er svarte.") });
const finnTone = (id, t, x, hvor, si, ekstra) => lek(id, t, "", [
  [hvor, "klaver", { lys: x + "4", omr: ["C4", "B4"] }],
  [ekstra, "klaver", { lys: `${x}3 ${x}4`, omr: ["C3", "B4"] }]
], { type: "finn", kl: x, si });
lek("finn-c", "Finn den røde C", "", [
  ["Alle tangentene har et navn. Den første heter C. Her er den rød.", "klaver", { lys: "C4", omr: ["C4", "B4"] }],
  ["C bor rett til venstre for de svarte tvillingene.", "klaver", { lys: "C#4 D#4 C4", omr: ["C4", "B4"] }],
  ["Det finnes mange C-er. Alle bor på samme sted ved tvillingene.", "klaver", { lys: "C3 C4 C5", omr: ["C3", "C5"] }]
], { type: "finn", kl: "C", omr: ["C3", "C5"], hva: () => "de røde C-ene som lyser", mik: "de røde C-ene", feil: m => `Det var ${MUSIKK.medFarge(m)}. C er rød.`, si: "C er rød. Den bor rett til venstre for de svarte tvillingene. Trykk på alle de røde C-ene som lyser!" });
finnTone("k1-d", "D sitter i midten", "D", "D er oransje. Den sitter midt mellom de svarte tvillingene.", "Finn alle D-ene. D er oransje og sitter mellom tvillingene.", "Tvillingene passer på D, både her og der.");
finnTone("k1-e", "E på den andre siden", "E", "E er gul. Den bor rett til høyre for tvillingene.", "Finn alle E-ene. E er gul og bor til høyre for tvillingene.", "C, D og E hører sammen med tvillingene.");
finnTone("k1-f", "F ved trillingene", "F", "F er grønn. Den bor rett til venstre for de svarte trillingene.", "Finn alle F-ene. F er grønn og bor til venstre for trillingene.", "C bor ved tvillingene, F ved trillingene.");
finnTone("k1-g", "G og første luke", "G", "G er blå. Den sitter i den første luka mellom trillingene.", "Finn alle G-ene. G er blå og sitter i den første luka mellom trillingene.", "Etter F kommer G. Rett ved siden av!");
finnTone("k1-a", "A og andre luke", "A", "A er lilla. Den sitter i den andre luka mellom trillingene.", "Finn alle A-ene. A er lilla og sitter i den andre luka mellom trillingene.", "G og A sitter side om side.");
finnTone("k1-h", "B er sist i rekka", "B", "B er rosa. Den bor rett til høyre for trillingene.", "Finn alle B-ene. B er rosa og bor til høyre for trillingene.", "Etter B kommer en ny C. Da begynner rekka på nytt!");
lek("k1-rekka", "Hele rekka", "", [
  ["C, D, E, F, G, A, B. Sju navn. Så starter vi på nytt med C.", "klaver", { lys: "C4 D4 E4 F4 G4 A4 B4 C5", omr: ["C4", "C5"], ms: 600 }],
  ["Si navnene høyt mens du spiller!", "klaver", { lys: "C4 D4 E4 F4 G4 A4 B4 C5", omr: ["C4", "C5"], ms: 450 }]
], { type: "navn", toner: "C4 D4 E4 F4 G4 A4 B4", navn: true, runder: 7, omr: ["C4", "B4"], si: "Finn tangentene. Bokstavene hjelper deg." });
lek("k1-fingre", "Fingrene har tall", "", [
  ["Legg hendene på bordet. Fingrene har tall fra 1 til 5.", "hand", {}],
  ["Tommelen er 1. Pekefingeren er 2. Lillefingeren er 5.", "hand", { lys: [1, 2, 5], ms: 1000 }],
  ["Det er likt på begge hendene. Begge tomlene er finger 1.", "hand", { lys: [1], runder: 3, ms: 900 }]
], { type: "finger", runder: 8, si: "Trykk på fingeren. Fuglen er høyre hånd, og bjørnen er venstre." });
lek("k1-rund", "Hånda holder en ball", "", [
  ["Tenk at du holder en liten ball. Da blir hånda rund og fin.", "rund"],
  ["Spill med fingertuppene, ikke med flate fingre.", "rund", { begge: true }]
], { type: "quiz", si: "Hvordan skal hånda være?", q: [
  { s: "Hvilken hånd er klar til å spille?", v: [{ b: () => SCENER.rundBilde(false), t: "Rund" }, { b: () => SCENER.rundBilde(true), t: "Flat" }], f: "Ja! Rund, som rundt en ball." },
  { s: "Hvilken del av fingeren trykker?", v: ["Fingertuppen", "Hele fingeren", "Neglen"], f: "Ja, fingertuppen." },
  { s: "Hva er tommelens tall?", v: ["1", "3", "5"], f: "Ja, tommelen er 1." },
  { s: "Hva er lillefingerens tall?", v: ["5", "1", "2"], f: "Ja, lillefingeren er 5." }] });
lek("k1-sterk", "Mus og løve", "", [
  ["Et mykt trykk gir en svak tone. Som en mus!", "bolger", { l: [["Svakt", "mus", "E4", .15, 60, 1.3]], igjen: false }],
  ["Et tungt trykk gir en sterk tone. Som en løve!", "bolger", { l: [["Svakt", "mus", "E4", .15, 60, 1.2], ["Sterkt", "love", "E4", 1, 60, 1.2]] }],
  ["Her trykker du høyt oppe på tangenten for svakt, og langt nede for sterkt.", "klaver", { spill: "E4 E4 E4 E4", styrke: [.15, 1], hand: false, omr: ["C4", "G4"] }]
], { type: "styrke", h: "C4@1 E4@3 C4@1 E4@3 | C4@1 E4@3 C4@1 E4@3", slag: ["p", "p", "f", "f"], enkel: true, vis: { finger: false }, si: "Musa: trykk øverst på tangenten. Løven: trykk helt nederst." });
lek("k1-lang", "Lang eller kort", "", [
  ["Holder du tangenten nede, blir tonen lang.", "bolger", { l: [["Lang", "bjorn", "C4", .7, 60, 2]], igjen: false }],
  ["Slipper du fort, blir tonen kort. Hopp!", "bolger", { l: [["Lang", "bjorn", "C4", .7, 60, 1.6], ["Kort", "frosk", "G4", .7, 40, .25], ["Kort", "frosk", "G4", .7, 40, .25]], igjen: false }]
], { type: "anslag", h: "C4@1 C4@1 G4@5 G4@5 | C4@1 G4@5 C4@1 G4@5", slag: "llkklklk".split(""), sek: .8, vis: { finger: false }, si: "Hold tangenten til streken er full når den er lang. Slipp fort når den er kort." });
lek("k1-leken", "Tangentleken", "", [
  ["Nå slukker vi lyset. Husk tvillingene og trillingene!", "klaver", { lys: "C#4 D#4 F#4 G#4 A#4", omr: ["C4", "B4"], ms: 350 }],
  ["C, D og E bor ved tvillingene. F, G, A og B bor ved trillingene.", "klaver", { lys: "C4 D4 E4 F4 G4 A4 B4", omr: ["C4", "B4"], ms: 420 }]
], { type: "navn", toner: "C4 D4 E4 F4 G4 A4 B4", runder: 10, si: "Finn tangenten med riktig navn. Trykk «Hjelp» hvis du vil ha et hint." });
prove("Prøve: Kan du tangentene?", [
  { type: "hor", sp: "hoytlavt", runder: 4 }, { type: "navn", toner: "C4 D4 E4 F4 G4 A4 B4", runder: 7, si: "Finn tangenten med riktig navn." }, { type: "finger", runder: 5 }]);

/* ==================== 2 Høyre hånd ==================== */
kap("k2", { t: "Høyre hånd – fuglen", u: "De første notene og sangene", c: "#5ab0ff", m: "Sølvmedalje", mc: "#c9d1dc", pr: "en tur i svømmehallen" });
const ettN = (n, h, tekst) => [tekst, "klaver", { spill: `${n}:1.5 ${n}:1.5`, h, ark: true }];
lek("tommel", "Tommelen sier hei", "C4 1/4 1/2 4/4", [
  ["Legg høyre hånd på tangentene. Tommelen er finger 1. Den bor på den røde C-en.", "klaver", { spill: "C4@1:1.5 C4@1:1.5" }],
  ["Dette er notelinjene. Her skriver vi musikk! Høye toner bor høyt oppe.", "linjer", { hva: "linjer" }],
  ettN("C4@1", "h", "C bor på en liten strek under linjene. Når du ser den, spiller du C."),
  ["En fylt note er kort. En note med hull i er lang. Vi teller til fire, og det er det 4-tallet foran notene sier.", "verdi", { d: [1, 1, 2], tone: "C4" }]
], { type: "spill", h: H5("C C C:2 | C C C:2"), tempo: 80, si: "Legg høyre tommel på den røde C-en. Spill kort, kort, lang. To ganger!" });
lek("opp-ned", "Opp og ned", "D4", [
  ["Nå skal pekefingeren være med. Den bor på D.", "klaver", { spill: "D4@2:1.5 D4@2:1.5" }],
  ettN("D4@2", "h", "D henger rett under den nederste linjen."),
  ["Tommelen og pekefingeren går på tur: C, D, C, D.", "klaver", { spill: H5("C D C D"), ark: true }]
], { type: "spill", h: H5("C D C D | C D C:2"), tempo: 80, si: "Tommelen og pekefingeren går på tur: rød C, oransje D, rød C, oransje D." });
lek("k2-tre", "Tre fingre", "E4", [
  ["Langfingeren er finger 3. Den bor på E.", "klaver", { spill: "E4@3:1.5 E4@3:1.5" }],
  ettN("E4@3", "h", "E sitter midt på den nederste linjen."),
  ["Tre toner på rad er en liten trapp: C, D, E.", "klaver", { spill: H5("C D E:2"), ark: true }]
], { type: "spill", h: H5("C D E:2 | E D C:2 | C E D E | C D C:2"), tempo: 80, si: "Gå opp trappa: C, D, E. Og ned igjen!" });
lek("k2-herm", "Hermegåsa", "", [
  ["Nå leker vi hermegås. Jeg spiller, og du gjør det samme!", "dyr", { l: ["sau", "katt"], toner: "C4 D4 E4 D4", ms: 450 }],
  ["Hør etter: Går det opp eller ned?", "klaver", { spill: H5("C D E"), hand: false }]
], { type: "herm", toner: "C4 D4 E4", fing: { C4: 1, D4: 2, E4: 3 }, lengder: [2, 2, 3, 3, 3], vis: 2, si: "Hør først. Spill det samme etterpå. Du starter på C, D eller E." });
lek("k2-regnet", "Regnet drypper", "1/1", [
  ["Her er en ny note. Den har hull, men ingen pinne. Den er ekstra lang!", "verdi", { d: [4], tone: "C4", runder: 1, ord: ["en, to, tre, fire"] }],
  ["Regnet drypper på taket. Hør på sangen først, og syng med!", "klaver", { spill: H5("E E D D C:2 C:2"), ark: true }]
], spiller("regnet-drypper", { si: "Trykk «Hør» først. Spill så hele regnsangen." }));
lek("varme-boller", "Varme boller", "1/8", [
  ["To noter som holder hender, er raske. Si «bolle» mens du spiller dem.", "verdi", { d: [.5, .5, .5, .5, 1, 1], tone: "C4", ord: ["bol", "le", "bol", "le", "nå", "nå"] }],
  ["Tre fingre er med: gul E, oransje D og rød C.", "klaver", { spill: H5("E D C:2"), ark: true }]
], spiller("varme-boller", { si: "Nå er tre fingre med: gul E, oransje D og rød C. Notene som henger sammen, er raske." }));
lek("k2-ring", "Ringfingeren på F", "F4", [
  ["Ringfingeren er finger 4. Den bor på F.", "klaver", { spill: "F4@4:1.5 F4@4:1.5" }],
  ettN("F4@4", "h", "F bor mellom de to nederste linjene."),
  ["Ringfingeren er litt svak. Gi den god tid!", "hand", { h: "h", lys: [4], runder: 3 }]
], { type: "spill", h: H5("E F E:2 | D E F:2 | F E D C | E F E:2"), tempo: 76, si: "Ringfingeren er med. F er grønn og bor mellom linjene." });
lek("k2-lille", "Lillefingeren på G", "G4", [
  ["Lillefingeren er finger 5. Den bor på G.", "klaver", { spill: "G4@5:1.5 G4@5:1.5" }],
  ettN("G4@5", "h", "G sitter på linje nummer to. Tell nedenfra!"),
  ["Nå har alle fem fingrene et hus.", "klaver", { spill: H5("C D E F G"), ark: true }]
], { type: "spill", h: H5("G G F:2 | E F G:2 | G F E D | C D E F | G:4"), tempo: 76, si: "Lillefingeren er med på blå G. Bruk tuppen!" });
lek("fem-fingre", "Fem fingre på tur", "", [
  ["Nå får alle fem fingrene være med. Vi går opp trappa.", "klaver", { spill: H5("C D E F G:2"), ark: true }],
  ["Og ned igjen! Se hvordan notene går ned på arket også.", "klaver", { spill: H5("G F E D C:2"), ark: true }]
], { type: "spill", h: H5("C D E F | G:4 | G F E D | C:4"), tempo: 84, si: "Alle fem fingrene får være med! Gå opp trappa fra C til G, og ned igjen." });
lek("k2-skritt", "Skritt og hopp", "", [
  ["Et skritt er til naboen: C til D.", "hopp", { toner: "C4 D4 E4 F4 G4" }],
  ["Et hopp er lenger. Da hopper vi over noen: C til E, C til G.", "hopp", { toner: "C4 E4 C4 G4 C4" }],
  ["På arket ser du det også. Hopp er stort mellomrom mellom notene.", "ark", { h: H5("C D C:2 | C G C:2"), skjul: false, valg: { farger: true } }]
], { type: "spill", h: H5("C D C E | C F C G | G E G C | E D C:2"), tempo: 72, si: "Noen ganger går vi, og noen ganger hopper vi. Se hvor den neste noten er." });
lek("lille-lam", "Lille lam", "", [
  ["Din første ordentlige sang! Den starter på E med langfingeren.", "klaver", { spill: H5("E D C D E E E:2"), ark: true }],
  ["Trykk på «Hør» først, og syng med.", "dyr", { l: ["sau"], toner: "E4 D4 C4 D4 E4 E4 E4", ms: 420 }]
], spiller("lille-lam", { si: "Din første ordentlige sang! Trykk «Hør» først, og syng med." }));
lek("k2-katten", "Katten på tå", "", [
  ["Katten går stille på tå. Først med skritt, så med et hopp.", "dyr", { l: ["katt"], toner: "C4 D4 E4 F4 G4", ms: 420 }]
], spiller("katten-paa-taa", { si: "Spill mykt og stille, som en katt på tå." }));
lek("lisa", "Lille Hans", "", [
  ["En sang som hopper litt. Fra G til E er et hopp.", "klaver", { spill: H5("G E E:2 F D D:2"), ark: true }],
  ["Se på arket: Når noten hopper ned, hopper fingeren også ned.", "hopp", { toner: "G4 E4 E4 F4 D4 D4", ms: 620 }]
], { type: "spill", s: "lille-hans", h: H5("G E E:2 | F D D:2 | C D E F | G G G:2 | G E E:2 | F D D:2 | C E G G | C:4"), si: "En sang som hopper litt. Følg tangentene som lyser." });
lek("k2-herm5", "Hermegåsa med fem fingre", "", [
  ["Nå kan hermegåsa fem toner. Bruk ørene!", "dyr", { l: ["sau", "frosk"], toner: "C4 E4 G4 E4", ms: 450 }]
], { type: "herm", toner: "C4 D4 E4 F4 G4", fing: { C4: 1, D4: 2, E4: 3, F4: 4, G4: 5 }, lengder: [2, 3, 3, 4, 4], vis: 1, si: "Hør først. Spill det samme etterpå. Tonene går i små skritt." });
lek("k2-hopp", "Hopp i dammen", "", [
  ["Hopp i dammen! Her er det mange hopp. Se godt på arket.", "hopp", { toner: "C4 E4 G4 E4 C4", ms: 600 }]
], spiller("hopp-i-dammen", { si: "Plask! Hopp fra tangent til tangent." }));
prove("Prøve: Fuglens fem toner", [
  { type: "les", toner: "C4 D4 E4 F4 G4", runder: 6, vis: { bokstaver: false }, si: "Se på noten. Finn tangenten!" }, { type: "herm", toner: "C4 D4 E4", fing: { C4: 1, D4: 2, E4: 3 }, lengder: [2, 3, 3], vis: 0 }, spiller("maaneskinn", { si: "En ny sang til prøven. Ta deg god tid." })]);

/* ==================== 3 Venstre hånd ==================== */
kap("k3", { t: "Venstre hånd – bjørnen", u: "De lave tonene", c: "#c48b57", m: "Gullmedalje", mc: "#ffcf3f", pr: "bake noe godt sammen" });
lek("k3-hand", "Bjørnens hånd", "", [
  ["Venstre hånd er bjørnens hånd. Tommelen er finger 1 her også.", "hand", { h: "v" }],
  ["Tommelen peker mot midten på begge hendene. Som et speil!", "hand", { lys: [1, 5], runder: 2, ms: 900 }]
], { type: "finger", hand: "v", runder: 7, si: "Finn fingrene på bjørnens hånd, den venstre." });
lek("bjornetommel", "Bjørnetommelen", "G3 F-nøkkel", [
  ["Nå er det bjørnen sin tur. Venstre tommel bor på den blå G-en.", "klaver", { spill: "G3@1:1.5 G3@1:1.5", h: "v" }],
  ["Bjørnen har sin egen nøkkel. Den heter F-nøkkel, og den er for lave toner.", "linjer", { hva: "F" }],
  ettN("G3@1", "v", "Bjørnens G bor rett under den øverste linjen.")
], { type: "spill", v: V5("G G G:2 | G G G:2"), tempo: 80, si: "Legg venstre tommel på den blå G-en. Spill kort, kort, lang. To ganger!" });
lek("k3-f", "F bor ved prikkene", "F3", [
  ["Pekefingeren bor på F. Rett ved siden av tommelen.", "klaver", { spill: "F3@2:1.5 F3@2:1.5", h: "v" }],
  ettN("F3@2", "v", "Se de to prikkene i nøkkelen! F bor på linjen mellom dem."),
  ["G, F, G, F. Tommelen og pekefingeren vugger.", "klaver", { spill: V5("G F G F"), h: "v", ark: true }]
], { type: "spill", v: V5("G F G F | G F G:2 | F F G G | F G F:2"), tempo: 78, si: "Bjørnen vugger mellom blå G og grønn F." });
lek("k3-e", "Langfingeren på E", "E3", [
  ["Langfingeren bor på E.", "klaver", { spill: "E3@3:1.5 E3@3:1.5", h: "v" }],
  ettN("E3@3", "v", "E bor i mellomrommet rett over den midterste linjen."),
  ["Tre skritt ned: G, F, E.", "klaver", { spill: V5("G F E:2"), h: "v", ark: true }]
], { type: "spill", v: V5("G F E:2 | E F G:2 | G E G E | F F E:2"), tempo: 78, si: "Tre bjørnefingre går opp og ned." });
lek("bjorn-trapp", "Bjørnen i trappa", "D3 C3", [
  ettN("D3@4", "v", "Ringfingeren bor på D. D sitter på den midterste linjen."),
  ettN("C3@5", "v", "Lillefingeren bor på C. C bor i mellomrommet rett under D."),
  ["Nå kan bjørnen gå ned hele trappa: G, F, E, D, C.", "klaver", { spill: V5("G F E D C:2"), h: "v", ark: true }]
], { type: "spill", v: V5("G F E D | C:4 | C D E F | G:4"), tempo: 80, si: "Bjørnen går ned trappa fra G til C, og opp igjen. Lillefingeren, finger 5, står på C." });
lek("k3-herm", "Bjørnen hermer", "", [
  ["Jeg brummer, og du brummer det samme!", "dyr", { l: ["bjorn"], toner: "G3 F3 E3 F3", ms: 480 }]
], { type: "herm", hand: "v", toner: "C3 D3 E3 F3 G3", fing: { C3: 5, D3: 4, E3: 3, F3: 2, G3: 1 }, lengder: [2, 2, 3, 3], vis: 1, si: "Hør først. Spill det samme med venstre hånd." });
lek("bass-boller", "Varme boller hos bjørnen", "", [
  ["Kjenner du igjen denne? Nå er det bjørnen som baker.", "klaver", { spill: V5("E D C:2 E D C:2"), h: "v", ark: true }]
], spiller("varme-boller-bjorn", { si: "Kjenner du igjen denne? Varme boller, men nå spiller bjørnen den dypt og lavt." }));
lek("k3-gaar", "Bjørnen går i skogen", "", [
  ["Bjørnen går med tunge skritt. Spill rolig og jevnt.", "dyr", { l: ["bjorn"], toner: "C3 D3 E3 F3 G3", ms: 520 }]
], spiller("bjornen-gaar", { si: "Bjørnen går en tur i skogen. Rolige, tunge skritt." }));
lek("k3-hvem", "Hvem skal spille?", "", [
  ["Fuglens nøkkel heter G-nøkkel. Den er for høyre hånd og de høye tonene.", "linjer", { hva: "G" }],
  ["Bjørnens nøkkel heter F-nøkkel. Den er for venstre hånd og de lave tonene.", "linjer", { hva: "F" }]
], { type: "quiz", si: "Se på nøkkelen. Er det fuglen eller bjørnen?", q: [["E4 G4", "h"], ["E3 C3", "v"], ["G3 F3", "v"], ["C4 D4", "h"], ["D3 G3", "v"], ["F4 E4", "h"]].map(([s, h]) => ({ s: "Hvem skal spille dette?", b: notebilde({ [h]: s }, { farger: true, luft: 10 }), fast: true, v: [{ b: () => TEGN.BJORN(), t: "Bjørnen, venstre" }, { b: () => TEGN.FUGL(), t: "Fuglen, høyre" }], r: h === "h" ? 1 : 0, f: h === "h" ? "Ja! G-nøkkel er for fuglen." : "Ja! F-nøkkel er for bjørnen.", hint: "Se på tegnet foran notene. Har det to prikker, er det bjørnen." })) });
lek("k3-lam", "Lammet hos bjørnen", "", [
  ["Lille lam en gang til. Nå er det venstre hånd som synger.", "klaver", { spill: V5("E D C D E E E:2"), h: "v", ark: true }]
], spiller("lille-lam-bjorn", { si: "Lille lam med bjørnens hånd. Den starter på gul E." }));
lek("k3-natta", "God natt, bjørn", "3/4 1/2.", [
  ["Denne sangen vugger. Tell en, to, tre. En, to, tre.", "puls", { takt: 3, bpm: 96, runder: 2 }],
  ["En lang note med prikk varer i tre.", "verdi", { d: [3], tone: "C3", ord: ["en, to, tre"] }]
], spiller("natta-bjorn", { si: "Vugg bjørnen i søvn. Tell en, to, tre." }));
lek("k3-femen", "Lillefinger og tommel", "", [
  ["C og G er bjørnens beste venner. Lillefingeren tar C, tommelen tar G.", "klaver", { spill: V5("C:2 G:2 C:2 G:2"), h: "v", ark: true }],
  ["Hånda ligger stille. Bare fingrene rører seg.", "hand", { h: "v", lys: [5, 1], runder: 3 }]
], { type: "spill", v: V5("C:2 G:2 | C:2 G:2 | C G C G | C:4"), tempo: 84, si: "Lillefinger, tommel, lillefinger, tommel. Snart skal fuglen synge over dette!" });
prove("Prøve: Bjørnens fem toner", [
  { type: "les", toner: "C3 D3 E3 F3 G3", runder: 6, vis: { bokstaver: false }, si: "Se på noten. Finn tangenten med venstre hånd!" }, { type: "finger", hand: "v", runder: 4 }, { type: "spill", v: V5("C D E C | C D E C | E F G:2 | E F G:2 | G F E D | C G C:2"), tempo: 80, si: "En ny melodi for bjørnen. Ta deg god tid." }]);

/* ==================== 4 To hender ==================== */
kap("k4", { t: "To hender", u: "Fuglen og bjørnen spiller sammen", c: "#b48cff", m: "Superpianist-medalje", mc: "#b48cff", pr: "kino hjemme med popkorn" });
lek("ekko", "Fuglen og bjørnen", "to pause", [
  ["Nå har vi to notelinjer. Øverst er fuglen. Nederst er bjørnen.", "ark", { h: H5("E D C:2") + " | r:4", v: "r:4 | " + V5("E D C:2"), skjul: false }],
  ["Fuglen synger, og bjørnen svarer med det samme.", "dyr", { l: ["fugl", "bjorn"], toner: "E4 E3 D4 D3 C4 C3", ms: 420 }],
  ["Den lille svarte klossen betyr pause. Da hviler hånda.", "ark", { h: H5("C D E:2") + " | r:4", v: "r:4 | r:4", skjul: false }]
], { type: "spill", h: H5("E D C:2") + " | r:4 | " + H5("E D C:2") + " | r:4", v: "r:4 | " + V5("E D C:2") + " | r:4 | " + V5("E D C:2"), tempo: 80, si: "Fuglen synger, og bjørnen svarer med det samme langt nede. Først høyre hånd, så venstre." });
lek("snakk", "De prater sammen", "", [
  ["Fuglen spør, og bjørnen svarer noe annet.", "klaver", { spill: H5("C D E:2") + " r:4", v: "r:4 " + V5("G F E:2"), ark: true }],
  ["La begge hendene ligge klare hele tiden.", "hand", { lys: [1, 3, 5], ms: 600 }]
], { type: "spill", h: `${H5("C D E:2")} | r:4 | ${H5("C D E F | G:4")} | r:4 | r:4`, v: `r:4 | ${V5("G F E:2")} | r:4 | r:4 | ${V5("G F E D | C:4")}`, tempo: 80, si: "Fuglen og bjørnen prater sammen. Hendene bytter på å spille." });
lek("samtidig", "Samtidig!", "", [
  ["Når to noter står rett over hverandre, spiller du dem samtidig.", "klaver", { spill: H5("C:2 C:2"), v: V5("C:2 C:2"), ark: true }],
  ["Pust inn, og trykk med begge hendene på en gang.", "klaver", { spill: H5("C:2 G:2"), v: V5("C:2 G:2"), ark: true }]
], { type: "spill", h: H5("C:2 C:2 | G:2 G:2 | C:4"), v: V5("C:2 C:2 | G:2 G:2 | C:4"), tempo: 80, si: "Nå trykker begge hendene samtidig! Én tangent med hver hånd. Tallene viser hvilken finger." });
lek("k4-mot", "Speilet", "", [
  ["Begge starter med tommelen. Så går hendene hver sin vei, som et speil.", "klaver", { spill: H5("C D E F G:2"), v: V5("G F E D C:2"), ark: true, bpm: 70 }],
  ["Det er samme finger på begge hendene hele tiden. Prøv på bordet først!", "hand", { ms: 650 }]
], { type: "spill", h: H5("C:2 D:2 | E:2 F:2 | G:4 | G:2 F:2 | E:2 D:2 | C:4"), v: V5("G:2 F:2 | E:2 D:2 | C:4 | C:2 D:2 | E:2 F:2 | G:4"), tempo: 84, si: "Speilet: samme finger på begge hendene. Ut fra midten, og inn igjen." });
lek("k4-holder", "Bjørnen holder", "", [
  ["Bjørnen trykker én lang tone og holder den. Fuglen synger over.", "klaver", { spill: H5("C D E D C:4"), v: V5("C:4 C:4"), ark: true }],
  ["Ikke slipp bjørnen før den neste kommer!", "verdi", { d: [4], tone: "C3", ord: ["hold … hold …"] }]
], { type: "spill", h: H5("C D E D | C:4 | G F E D | C:4 | C E G E | D:4 | E D C D | C:4"), v: V5("C:4 | C:4 | G:4 | C:4 | C:4 | G:4 | G:4 | C:4"), tempo: 80, si: "Bjørnen spiller på det første slaget og holder tonen. Fuglen synger videre." });
lek("lam-bass", "Lille lam med bjørn", "", [
  ["Lille lam igjen. Nå hjelper bjørnen til med en lang, dyp tone i hver takt.", "klaver", { spill: H5("E D C D E E E:2"), v: V5("C:4 C:4"), ark: true }],
  ["Vil du øve én hånd først? Trykk på bjørnen eller fuglen over tangentene.", "dyr", { l: ["bjorn", "fugl"], toner: "C3 E4" }]
], spiller("lille-lam-bass", { h: undefined, si: "Lille lam igjen, men nå hjelper bjørnen til med en dyp tone i hver takt." }));
lek("k4-herm", "Bjørnen hermer etter fuglen", "", [
  ["Fuglen synger, og bjørnen hermer rett etterpå. Følg med på begge linjene!", "dyr", { l: ["fugl", "bjorn"], toner: "C4 C3 D4 D3 E4 E3", ms: 380 }]
], spiller("hermegaasa", { si: "Fuglen synger, og bjørnen hermer rett etterpå." }));
lek("k4-hans", "Lille Hans med bjørn", "", [
  ["Bjørnen bruker bare C og G. Lillefinger og tommel.", "klaver", { spill: H5("G E E:2 F D D:2"), v: V5("C:4 G:4"), ark: true }]
], spiller("lille-hans-bass", { si: "Fuglen synger om Lille Hans. Bjørnen passer på med C og G." }));
lek("k4-egen", "Fuglen finner på", "", [
  ["Nå skal du lage musikken selv! Siden spiller to dype toner i bakgrunnen.", "klaver", { spill: "C3@5+G3@1:4 C3@5+G3@1:4", h: "v" }],
  ["Bruk C, D, E, F og G. Ingenting er feil!", "klaver", { spill: H5("C E D F E G E C") }]
], { type: "lag", toner: "C4 D4 E4 F4 G4", omr: ["C4", "G4"], min: 6, komp: "bordun", navn: "Fuglens sang", si: "Lag din egen fuglesang med tangentene som har prikk. Trykk «Ta opp» når du er klar.", tips: "Prøv: Start på C. Gå på tur. Kom hjem til C igjen." });
lek("k4-trapper", "To trapper", "", [
  ["Hendene går i hver sin trapp. Noen ganger samme vei, og noen ganger mot hverandre.", "klaver", { spill: H5("C D E F G:2"), v: V5("C D E F G:2"), ark: true, bpm: 70 }],
  ["Ta det sakte. Øv én hånd om gangen først.", "dyr", { l: ["bjorn", "fugl"] }]
], spiller("to-trapper", { fart: .6, si: "To trapper på en gang. Øv gjerne én hånd først: trykk på bjørnen eller fuglen." }));
lek("k4-sover", "Bjørnen sover", "", [
  ["Bjørnen sover i lunt hi. Den er ikke farlig, bare en går varlig.", "dyr", { l: ["bjorn"], toner: "C4 C4 C4 E4", ms: 420 }],
  ["Sangen er lang. Under «Valg» kan du øve på én del om gangen.", "ark", { h: H5("C C C E D D D F"), skjul: false, valg: { farger: true } }]
], spiller("bjornen-sover-bass", { si: "Bjørnen sover, og bjørnen spiller også! Ta gjerne én del om gangen under «Valg»." }));
lek("ode", "Ode til gleden", "1/4.", [
  ["Den store finalen! Beethoven laget denne melodien.", "klaver", { spill: H5("E E F G G F E D"), ark: true }],
  ["En prikk etter noten gjør den litt lengre. Laaang, kort.", "verdi", { d: [1.5, .5, 2], tone: "D4", ord: ["laaang", "kort", "lang"] }]
], { type: "spill", s: "ode-bass", h: H5("E E F G | G F E D | C C D E | E:1.5 D:.5 D:2 | E E F G | G F E D | C C D E | D:1.5 C:.5 C:2"), v: V5("C:4 | G:4 | C:4 | G:4 | C:4 | G:4 | C:4 | G:2 C:2"), si: "Den store finalen! Ode til gleden med begge hender. Ta det rolig. Du klarer det!" });
prove("Prøve: Begge hender", [
  { type: "les", toner: "C3 D3 E3 F3 G3 C4 D4 E4 F4 G4", runder: 6, vis: { bokstaver: false }, si: "Se på nøkkelen først. Er det fuglen eller bjørnen?" }, { type: "spill", h: H5("C E G E | D F D:2 | E D C D | C:4"), v: V5("C:4 | G:4 | C:2 G:2 | C:4"), tempo: 72, si: "En ny melodi med begge hender." }]);

/* ==================== 5 Puls og rytme ==================== */
kap("k5", { t: "Puls og rytme", u: "Lange og korte noter i takt", c: "#ff9a1f", m: "Taktmedaljen", mc: "#ffb45e", pr: "danse til tre sanger på kjøkkenet" });
lek("k5-puls", "Musikken har et hjerte", "", [
  ["Musikken har en puls, akkurat som hjertet ditt. Dunk, dunk, dunk, dunk.", "puls", { bpm: 76 }],
  ["Pulsen er jevn hele tiden. Klapp med!", "puls", { bpm: 76, runder: 3 }]
], { type: "rytme", m: ["1 1 1 1 | 1 1 1 1", "1 1 1 1 | 1 1 1 1 | 1 1 1 1"], bpm: 76, si: "Trykk på trommen én gang for hver note. Jevnt som et hjerte." });
lek("k5-fire", "En, to, tre, fire", "taktstrek 4/4", [
  ["Vi teller til fire, om og om igjen. Slag nummer én er litt sterkere.", "puls", { bpm: 84 }],
  ["Hver gang vi har telt til fire, kommer en taktstrek. Mellom strekene er en takt.", "ark", { h: H5("C D E F | G F E D | C:4"), takt: "4/4", skjul: false }],
  ["4/4 foran notene betyr: fire slag i hver takt.", "symbol", { l: [["<b>4<br>4</b>", "fire slag i takten"]] }]
], { type: "takt", h: H5("C C C C | G G G G | C C G G | C:4"), tempo: 80, fart: 1, si: "Spill én note på hvert slag. Vi teller først." });
lek("k5-halv", "To slag", "", [
  ["Noten med hull og pinne varer i to slag. Den heter en halvnote.", "verdi", { d: [1, 1, 2], ord: ["en", "to", "tre-fire"] }],
  ["To korte tar like lang tid som en lang.", "verdi", { d: [1, 1, 2, 2], tone: "E4" }]
], { type: "rytme", m: ["1 1 2 | 1 1 2", "2 1 1 | 2 2", "1 1 2 | 2 1 1 | 2 2"], bpm: 80, si: "Trykk når noten begynner. Halvnoten varer i to slag." });
lek("k5-hel", "Fire slag", "", [
  ["Noten uten pinne heter en helnote. Den varer i fire slag, en hel takt.", "verdi", { d: [4], ord: ["en, to, tre, fire"] }],
  ["Se hvor mange korte det er plass til.", "verdi", { d: [1, 1, 1, 1], tone: "C5" }]
], { type: "rytme", m: ["4 | 1 1 1 1", "2 2 | 4", "1 1 2 | 4 | 2 2 | 4"], bpm: 84, si: "Trykk én gang, og tell til fire mens helnoten klinger." });
lek("k5-titi", "Raske noter", "", [
  ["Noter med bjelke heter åttedeler. To av dem får plass på ett slag. Ti-ti, ta!", "verdi", { d: [.5, .5, 1, .5, .5, 1], ord: ["ti", "ti", "ta", "ti", "ti", "ta"] }],
  ["Si «ti-ti» på de raske og «ta» på de vanlige.", "puls", { bpm: 72 }]
], { type: "rytme", m: ["1 1 .5 .5 1 | 1 1 .5 .5 1", ".5 .5 1 .5 .5 1 | 1 1 2", ".5 .5 .5 .5 1 1 | .5 .5 1 2"], bpm: 72, si: "Ti-ti er to raske trykk på ett slag. Ta er ett." });
lek("k5-hvilken", "Hvilken rytme?", "", [
  ["Jeg klapper, og du finner riktige noter. Hør etter de raske!", "verdi", { d: [.5, .5, 1, 2], ord: ["ti", "ti", "ta", "ta-a"] }]
], { type: "hor", sp: "rytme", fra: ["1 1 1 1", "2 2", "1 1 2", "2 1 1", ".5 .5 1 1 1", "1 1 .5 .5 1", ".5 .5 .5 .5 2"], runder: 6, si: "Hør på rytmen. Hvilke noter er det?" });
lek("k5-pause", "Hysj! Pause", "", [
  ["Stillhet er også musikk! Dette tegnet er en pause i ett slag. Da er du helt stille.", "verdi", { d: [1, 1, 1, -1], ord: ["ta", "ta", "ta", "hysj"] }],
  ["Si «hysj» inni deg på pausen, så mister du ikke pulsen.", "puls", { slag: [1, 1, 1, 0], bpm: 84 }]
], { type: "rytme", m: ["1 1 1 r:1 | 1 1 1 r:1", "1 r:1 1 r:1 | 1 1 2", "1 1 r:1 1 | r:1 1 2"], bpm: 80, si: "Ikke trykk på pausene. Si hysj!" });
lek("k5-klokka", "Klokka tikker", "", [
  ["Tikk, takk, hysj. Klokka har pauser også. Hold pulsen inni deg.", "puls", { slag: [1, 1, 1, 0], bpm: 88 }]
], spiller("klokka-tikker", { si: "Klokka tikker jevnt. Husk pausene!" }));
lek("k5-itakt", "Spill i takt", "", [
  ["Nå skal du spille sammen med metronomen. Den tikker jevnt.", "puls", { bpm: 76 }],
  ["Streken på arket viser hvor vi er. Glapp en tone? Bare fortsett!", "ark", { h: H5("C D E:2 | E D C:2"), skjul: false, takt: "4/4" }]
], { type: "takt", h: H5("C D E:2 | E D C:2 | C D E F | G:2 C:2"), tempo: 76, fart: 1, si: "Trykk «Start». Vi teller til fire, og så spiller du i takt." });
lek("k5-vals", "En, to, tre", "", [
  ["Vals er en dans. Da teller vi bare til tre. En er tung, to og tre er lette.", "puls", { takt: 3, bpm: 108, runder: 3 }],
  ["En halvnote med prikk varer i tre slag: hele valsetakten.", "verdi", { d: [1, 1, 1, 3], ord: ["en", "to", "tre", "en, to, tre"] }]
], { type: "rytme", takt: "3/4", m: ["1 1 1 | 1 1 1 | 3", "2 1 | 2 1 | 3", "1 1 1 | 2 1 | 1 1 1 | 3"], bpm: 100, si: "En, to, tre. Trykk når notene kommer." });
lek("k5-gjoken", "Gjøken", "", [
  ["Kokk-kokk! Gjøken roper fra skogen, og alle danser vals.", "puls", { takt: 3, bpm: 112 }]
], spiller("gjoken", { si: "Gjøken synger i tre-takt. Tell en, to, tre." }));
lek("k5-summ", "Summ, summ, summ", "2/4", [
  ["Her står det 2/4. Da er det bare to slag i takten. En, to. En, to.", "puls", { takt: 2, bpm: 92, runder: 3 }]
], spiller("summ-summ", { si: "Bia summer i to-takt. Tell en, to." }));
lek("k5-prikk", "Prikken", "", [
  ["En prikk gjør noten halvannen gang så lang. Laaang-kort, ta, ta.", "verdi", { d: [1.5, .5, 1, 1], ord: ["ta-a", "ti", "ta", "ta"] }],
  ["Tell «en og to og». Den korte kommer på det siste «og».", "verdi", { d: [1.5, .5, 2], ord: ["en og to", "og", "tre-fire"] }]
], { type: "rytme", m: ["1.5 .5 1 1 | 1.5 .5 2", "1 1 1.5 .5 | 2 2", "1.5 .5 1.5 .5 | 1 1 2"], bpm: 72, si: "Lang med prikk, og så en kort rett etter." });
lek("k5-tempo", "Sakte og fort", "", [
  ["Samme musikk kan gå sakte som en skilpadde eller fort som en hare.", "tempo", { l: [["🐢", "Sakte", 60], ["🐇", "Fort", 144]] }]
], [{ type: "hor", sp: "tempo", runder: 4 }, { type: "takt", h: H5("C E G E | C E G E | F E D C | G:2 C:2"), tempo: 100, fart: 1, si: "Nå går det litt fortere. Heng med!" }]);
lek("k5-farvel", "Farvel, vinter", "", [
  ["Vinteren reiser, og våren kommer. Spill i jevn tre-takt.", "puls", { takt: 3, bpm: 100 }]
], spiller("farvel-vinter", { modus: "vent", si: "Vinteren reiser, og våren kommer. Tell en, to, tre." }));
prove("Prøve: Er du i takt?", [
  { type: "hor", sp: ["takt", "rytme"], fra: ["1 1 1 1", "2 2", "1 1 2", ".5 .5 1 1 1", "1 r:1 1 1"], runder: 4 }, { type: "rytme", m: ["1 1 .5 .5 1 | 2 1 r:1"], bpm: 76, si: "Hør først. Trykk så rytmen." }, { type: "takt", h: H5("E E F G | G F E D | C D E:2 | D:2 C:2"), tempo: 76, fart: 1, si: "Spill i takt. Vi teller først." }]);

/* ==================== 6 Noter for fuglen ==================== */
kap("k6", { t: "Noter for fuglen", u: "Les noter i G-nøkkel", c: "#3cc46b", m: "Notemedaljen", mc: "#8ee0a6", pr: "velge en bok til høytlesing" });
lek("k6-linjer", "Linjer og mellomrom", "", [
  ["Du har alt lest mange noter! Nå ser vi nøyere på dem. Det er fem linjer. Tell dem nedenfra.", "linjer", { hva: "linjer" }],
  ["Mellom linjene er det fire mellomrom. Noter kan bo der også.", "linjer", { hva: "rom" }]
], { type: "quiz", si: "Sitter noten på en linje eller i et mellomrom?", q: [["E4", 0], ["F4", 1], ["G4", 0], ["A4", 1], ["B4", 0], ["C5", 1]].map(([n, r]) => ({ s: "Linje eller mellomrom?", b: notebilde(n), fast: true, r, v: ["På en linje", "I et mellomrom"], f: r ? "Ja, i et mellomrom." : "Ja, linjen går gjennom noten.", hint: "Går en linje tvers gjennom noten?" })) });
lek("k6-g", "G-nøkkelen viser vei", "", [
  ["G-nøkkelen krøller seg rundt linje nummer to. Der bor G!", "linjer", { hva: "G" }],
  ["Finner du G, finner du de andre også. F er skrittet under, E enda ett.", "ark", { h: "G4 F4 E4", skjul: true }]
], { type: "les", toner: "G4 F4 E4", runder: 7, vis: { bokstaver: false }, si: "Finn G først. Så går du skritt for skritt." });
lek("k6-fem", "Fem noter på rad", "", [
  ["C på hjelpestreken, D under, E på linjen, F i mellomrommet, G på linjen.", "ark", { h: "C4 D4 E4 F4 G4" }],
  ["Linje, mellomrom, linje, mellomrom. Hvert skritt er én tangent.", "klaver", { spill: H5("C D E F G"), ark: true }]
], { type: "les", toner: "C4 D4 E4 F4 G4", runder: 9, vis: { bokstaver: false, farger: false }, si: "Nå er notene svarte, som i ekte notebøker. Hvor bor noten?" });
lek("k6-par", "Finn parene", "", [
  ["Snu to kort. Hører noten og navnet sammen, får du beholde dem.", "ark", { h: "C4 E4 G4" }]
], { type: "par", par: ["C4", "D4", "E4", "F4", "G4"], farger: false });
lek("k6-skritt", "Skritt, hopp eller likt?", "", [
  ["Du trenger ikke lese navnet på hver note. Se om det går opp, ned eller står stille.", "ark", { h: "C4 D4 E4 E4 D4 C4", skjul: false }],
  ["Fra linje til mellomrom er et skritt. Fra linje til linje er et hopp.", "ark", { h: "E4 F4 E4 G4", skjul: false }]
], { type: "quiz", si: "Se på de to notene.", q: [["C4 D4", 0], ["E4 G4", 1], ["F4 F4", 2], ["G4 F4", 0], ["C4 G4", 1], ["D4 E4", 0], ["F4 D4", 1]].map(([n, r]) => ({ s: "Skritt, hopp eller likt?", b: notebilde(n), fast: true, r, v: ["Skritt", "Hopp", "Likt"], hint: "Skritt er til naboen. Hopp går forbi en linje eller et mellomrom." })) });
lek("k6-svart", "I måneskinnet", "", [
  ["Nå er notene svarte i sangen også. Du klarer det! Fargene er fortsatt på tangentene.", "ark", { h: "C4 C4 C4 D4 E4:2 D4:2", skjul: false, valg: { farger: false } }]
], spiller("maaneskinn", { vis: { farger: false, bokstaver: false }, si: "Svarte noter uten bokstaver. Fargeraden under hjelper deg hvis du trenger det." }));
lek("k6-a", "A i andre mellomrom", "A4", [
  ettN("A4", "h", "A bor i mellomrommet over G."),
  ["Lillefingeren strekker seg fra G til A, og så hjem igjen.", "klaver", { spill: "G4@5 A4@5 A4@5 G4@4:2" }]
], spiller("lisa-skolen", { si: "Lisa gikk til skolen. Lillefingeren strekker seg opp til A." }));
lek("k6-h", "B midt på", "B4", [
  ettN("B4", "h", "B sitter på den midterste linjen, akkurat midt på."),
  ["F, G, A, B. Mellomrom, linje, mellomrom, linje.", "ark", { h: "F4 G4 A4 B4" }]
], { type: "les", toner: "F4 G4 A4 B4", runder: 8, vis: { bokstaver: false, farger: false }, si: "B er på midten. Hvor er noten i forhold til B?" });
lek("k6-c5", "Høy C", "C5", [
  ettN("C5", "h", "Høy C bor i mellomrommet rett over B."),
  ["Lav C og høy C heter det samme, men de bor langt fra hverandre.", "klaver", { spill: "C4 C5 C4 C5", hand: false, ark: true }]
], { type: "les", toner: "C4 G4 A4 B4 C5", runder: 9, vis: { bokstaver: false, farger: false }, si: "Er det den lave eller den høye C-en? Se godt etter." });
lek("k6-rom", "F-A-C-E", "E5", [
  ["De fire mellomrommene heter F, A, C og E nedenfra. På engelsk betyr «face» ansikt!", "ark", { h: "F4 A4 C5 E5", valg: { bokstaver: true } }],
  ["Husk ansiktet, så husker du mellomrommene.", "klaver", { spill: "F4 A4 C5 E5", hand: false, ark: true }]
], [{ type: "les", toner: "F4 A4 C5 E5", runder: 6, vis: { bokstaver: false, farger: false }, si: "F, A, C, E. Hvilket mellomrom er det?" }, { type: "les", svar: "navn", toner: "F4 A4 C5 E5", runder: 4, vis: { farger: false }, si: "Hva heter noten?" }]);
lek("k6-regn", "Noteregn", "", [
  ["Notene daler ned. Trykk på riktig tangent før de lander!", "dyr", { l: ["katt"], toner: "C4 E4 G4 C5" }]
], { type: "regn", toner: "C4 D4 E4 F4 G4 A4 B4 C5", n: 12, sek: 10, vis: { farger: false } });
lek("k6-navn", "Hva heter noten?", "", [
  ["Nå skal du si navnet, ikke spille. Start fra G og tell deg fram.", "ark", { h: "G4 A4 B4 C5", valg: { bokstaver: true } }]
], { type: "les", svar: "navn", toner: "C4 D4 E4 F4 G4 A4 B4", runder: 9, vis: { farger: false }, si: "Hva heter noten? Trykk på navnet." });
lek("k6-fiske", "Ro til fiskeskjær", "", [
  ["Ro, ro! Årene går i jevn takt. Se etter hoppene i notene.", "puls", { takt: 2, bpm: 88 }]
], spiller("fiskeskjaer", { vis: { farger: false }, si: "Les notene først, og bruk fargeraden bare hvis du trenger den." }));
lek("k6-blinke", "Blinke, blinke, stjerne", "", [
  ["Denne begynner med et stort hopp fra C til G.", "hopp", { toner: "C4 C4 G4 G4 A4 A4 G4", ms: 520 }],
  ["Fargene er borte. Du leser noter på ordentlig nå!", "dyr", { l: ["ugle"], stort: "★" }]
], spiller("blinke", { vis: { farger: false, bokstaver: false }, si: "Blinke, blinke. Bruk øynene på notene." }));
prove("Prøve: Fuglens noter", [
  { type: "les", toner: "C4 D4 E4 F4 G4 A4 B4 C5", runder: 10, vis: { bokstaver: false, farger: false } }, { type: "hor", sp: "noter", fra: ["C4 D4 E4 F4", "G4 F4 E4 D4", "C4 E4 G4 E4", "E4 E4 F4 G4", "C4 C4 G4 G4"], farger: false, runder: 3 }, { type: "spill", h: H5("G E C E | D F E D | C D E F | G:4 | E D C:2"), tempo: 80, vis: { farger: false, bokstaver: false, rad: false }, si: "Bare noter nå. Du klarer det!" }]);

/* ==================== 7 Noter for bjørnen ==================== */
kap("k7", { t: "Noter for bjørnen", u: "Les noter i F-nøkkel", c: "#8a6bff", m: "Bassmedaljen", mc: "#b7a4ff", pr: "en ekstra lang kveldslek" });
lek("k7-f", "F-nøkkelen viser vei", "", [
  ["De to prikkene passer på en linje. Der bor F!", "linjer", { hva: "F" }],
  ["G er skrittet over, og E er skrittet under.", "ark", { v: "F3 G3 F3 E3" }]
], { type: "les", toner: "E3 F3 G3", runder: 7, vis: { bokstaver: false, farger: false }, si: "Finn F mellom prikkene. Så går du ett skritt opp eller ned." });
lek("k7-fem", "Bjørnens fem noter", "", [
  ["C, D, E, F, G. D sitter på den midterste linjen.", "ark", { v: "C3 D3 E3 F3 G3" }],
  ["Husk: Det er ikke samme sted som hos fuglen! Se alltid på nøkkelen først.", "ark", { h: "C4 D4 E4", v: "C3 D3 E3", system: true }]
], { type: "les", toner: "C3 D3 E3 F3 G3", runder: 9, vis: { bokstaver: false, farger: false } });
lek("k7-par", "Bjørnens par", "", [["Finn noten og navnet som hører sammen.", "ark", { v: "C3 E3 G3" }]], { type: "par", par: ["C3", "D3", "E3", "F3", "G3"], farger: false });
lek("k7-danser", "Bjørnen danser", "", [
  ["Bjørnen danser vals. En, to, tre!", "puls", { takt: 3, bpm: 104 }]
], spiller("bjornen-danser", { vis: { farger: false }, si: "Bjørnen danser i tre-takt. Les notene i F-nøkkelen." }));
lek("k7-topp", "A, B og C på toppen", "A3 B3", [
  ettN("A3", "v", "A bor på den øverste linjen."),
  ettN("B3", "v", "B sitter rett oppå den øverste linjen."),
  ettN("C4", "v", "Midterste C bor på en liten strek over linjene.")
], { type: "les", noekkel: "v", toner: "F3 G3 A3 B3 C4", runder: 9, vis: { bokstaver: false, farger: false }, si: "Vi klatrer opp mot midterste C." });
lek("k7-midt", "Midt på pianoet", "", [
  ["Midterste C kan skrives på to måter. Under fuglens linjer eller over bjørnens.", "ark", { h: "C4 r:1 C4 r:1", v: "r:1 C4 r:1 C4", skjul: false, system: true }],
  ["Det er samme tangent! Den ligger midt på pianoet.", "klaver", { lys: "C4", omr: ["C3", "C5"] }]
], { type: "quiz", si: "Hvilken tangent er det?", q: [
  { s: "Hva heter denne?", b: notebilde({ v: "C4" }), v: ["C", "A", "E"], f: "Ja, midterste C, sett fra bjørnen." }, { s: "Hva heter denne?", b: notebilde("C4"), v: ["C", "E", "G"], f: "Ja, midterste C, sett fra fuglen." },
  { s: "Er de to notene samme tangent?", b: notebilde({ h: "C4", v: "C4" }), fast: true, v: ["Ja", "Nei"], f: "Ja! Midterste C kan skrives på to måter." }, { s: "Er de to notene samme tangent?", b: notebilde({ h: "G4", v: "G3" }), fast: true, r: 1, v: ["Ja", "Nei"], f: "Riktig. Begge heter G, men fuglens er høyere." },
  { s: "Hvem har F-nøkkel?", v: [{ b: () => TEGN.BJORN(), t: "Bjørnen" }, { b: () => TEGN.FUGL(), t: "Fuglen" }] }] });
lek("k7-dyp", "Dypere ned", "B2 A2 G2", [
  ettN("B2", "v", "Under C kommer B, på linje nummer to nedenfra."),
  ettN("A2", "v", "A bor i det nederste mellomrommet."),
  ettN("G2", "v", "G sitter på den nederste linjen. Så dypt!")
], { type: "les", toner: "G2 A2 B2 C3 D3", runder: 9, vis: { bokstaver: false, farger: false }, si: "Vi går ned i kjelleren. Hvilken note er det?" });
lek("k7-kjeller", "Trappa ned i kjelleren", "", [
  ["Flytt hånda ned, så lillefingeren står på den dype G-en.", "klaver", { spill: VG("G A B C D:2"), h: "v", ark: true }]
], { type: "spill", v: VG("D C B A | G:4 | G B D B | A C A:2 | G A B C | D:2 D:2 | D C B A | G:4"), tempo: 84, vis: { farger: false }, si: "Lillefingeren står på dyp G, tommelen på D. Gå ned i kjelleren og opp igjen." });
lek("k7-regn", "Noteregn hos bjørnen", "", [["Notene daler ned. Nå er det F-nøkkel!", "dyr", { l: ["bjorn"], toner: "C3 E3 G3" }]], { type: "regn", toner: "G2 A2 B2 C3 D3 E3 F3 G3 A3", n: 12, sek: 10, vis: { farger: false } });
lek("k7-navn", "Hva heter bjørnens note?", "", [["Start fra F mellom prikkene, og tell deg fram.", "ark", { v: "F3 E3 D3 C3", valg: { bokstaver: true } }]], { type: "les", svar: "navn", toner: "C3 D3 E3 F3 G3 A3 B3", runder: 9, vis: { farger: false }, si: "Hva heter noten? Trykk på navnet." });
prove("Prøve: Bjørnens noter", [
  { type: "les", toner: "G2 A2 B2 C3 D3 E3 F3 G3 A3 B3", runder: 10, vis: { bokstaver: false, farger: false } }, { type: "spill", v: V5("C E G E | F D F D | E F G E | D:2 G:2 | C E D G | C:4"), tempo: 80, vis: { farger: false, bokstaver: false, rad: false }, si: "Bare noter nå, og bare bjørnen." }]);
