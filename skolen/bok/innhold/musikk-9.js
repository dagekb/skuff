/* Musikk 9: «Åtte toner». Fire elever i 9B har samplet timesignalet fra klokkespillet på rådhuset i Sundvær i sin egen låt, «Kvart over». Før låta kan gis ut, må de finne ut hvem som har laget de åtte tonene.
   Sundvær og menneskene er funnet på (boka sier det selv). Fagstoffet, lovene, historien og tallene er virkelige.

   FOLKENE: Samira (sang), Vetle (gitar), Ebba (bass og tangenter), Malik (trommer og datamaskin). Musikklærer Solveig Moe. Klokkenist Birger Aune. Runa Strand, som eier rettighetene i dag (barnebarn av Arne, født 1985).
   FAMILIEN STRAND: Alf 1901–1955, dirigent i byorkesteret. Agda 1908–1987, søsteren hans, klaverlærer og sentralbordbetjent. Astrid 1905–1994, gift med Alf, organist. Arne 1930–2011, sønnen deres, urmaker, satte opp klokkespillet.
   DATOENE: 1. oktober 1952 spiller klokkespillet første gang, styrt av en hullrull av papir. 12. november 1953: postkortet. 1988: nye klokker, stemt en liten ters høyere enn de gamle, og datamaskin.
     Rullen var ikke spolt tilbake da den ble lest i 1988, så den gikk gjennom leseren med slutten først (samme rader, altså kreps og ikke krepsomvending). Fra 1952 til 1988 gikk signalet riktig vei, siden baklengs (39 år i 2027). Historien går fra januar til 31. mai 2027.

   GÅTEN: Signalet slik det klinger i dag, i B-dur:   B:2 C D:½ F:½ | D C B F      (MIDI-fila har 67 69 71 74 71 69 67 62, og feltet «Klokker: +3»)
     En liten ters ned (ett kryss, G-dur):            G:2 A H:½ D:½ | H A G D
     Fra riktig ende:                                 D G A H | D:½ H:½ A G:2
     Det er melodien fra «Kveldsvers» av Agda Strand, 1947, som står i C-dur i 5B: G C D E | G:½ E:½ D C:2. Steg i halvtoner: +5 +2 +2 +3 −3 −2 −2. De tre andre notene er nesten like på hver sin måte:
     Alf har feil rytme og retning, Astrid ligner bare på slik signalet høres i dag (de tre første tonene), og Arne har riktig rytme, men bare akkordtoner (+5 +4 +3 0 −3 −4 −5).
     Følgen: Agda døde i 1987, så verket er vernet ut 2057 og fritt fra 1. januar 2058. Hadde det vært Alf, var det fritt fra 1. januar 2026. Bandet må spørre Runa Strand.
   SPORENE: 1A signalet etter gehør og B-dur. 1D esken: «Timesignal. A. Strand. 1. oktober 1952» og ett kryss på lokket. 2C bildet av byorkesteret og de fire som het A. Strand. 3B MIDI-tallene, +3 og hullrullen med limet tape. 4A Fanny Hensels sanger sto i brorens navn. 4B de fire måtene å lese en rull på. 5B notene fra de fire. 6B postkortet. Løsningen kommer i 6C, og skal ikke røpes i ordliste, alt-tekster, kapittelnavn, bakside eller fasit før det.
   (Musikk 10 har også en ukjent opphaver, og der er navnet skrevet i toner. Derfor er sporet her en melodi som må flyttes, snus og sammenlignes.)
   LÅTA «Kvart over» (laget til Skolen, kan brukes fritt): G-dur, 96 slag i minuttet. Intro 2, vers 8, refreng 8, vers 8, refreng 8, bro 4, signal 2, refreng 8, outro 2 = 50 takter = 200 slag = 125 s.
   Kapittel 1 står her, resten i musikk-9b.js … Tegnesakene deles gjennom BOKER["musikk-9"].v. */
{
const S = "#1f2637", NATT = "#26304f", PAPIR = "#fbf7ee", GUL = "#f2b632", ROD = "#c4452f", BLA = "#2d67a8", GRONN = "#3a7d55", LILLA = "#74559f", TURKIS = "#2a828a", GRA = "#7c879c", LYS = "#edf1f8", KOBBER = "#a8683a", HAND = "Kildeserif,Georgia,serif";
const P = (d, f = "none", w = 2.4, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.4, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.4, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.4, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${Array.isArray(s) ? s.join(" ") : s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 19, f = S, a = "middle", v = 700, k = "", serif = false } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.25)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${HAND}"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.4, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 3) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const id = () => "mu9" + (++nr).toString(36);
const flate = (x, y, b, h, l, r = 0) => { const i = id(); return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="url(#${i})"/>`; };
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
const spalter = h => `<div style="columns:2 230px;column-gap:28px;text-align:left">${h}</div>`;
// En sang eller et stykke fra tegn/sanger.js, med alle versene under notene
const sang = (navn, { om = "", b = 620, vers, uttale, oversatt, ekstra = "", noter = {}, tekstUnder, tittel } = {}) => { const s = F.SANGER[navn], t = tekstUnder ?? (s.vers || []).length > 1; return { les: tittel || s.t, av: s.o, tekst: om, f: F.sang(navn, { b, ...noter }) + (t || uttale || oversatt ? spalter(F.sangtekst(navn, { tittel: false, ...(vers ? { vers } : {}), uttale, oversatt })) : "") + ekstra }; };

/* ---------- Timesignalet og låta ---------- */
const SIGNAL = "Bb4:2 C5 D5:.5 F5:.5 | D5 C5 Bb4 F4";                      // slik det klinger i 2027
const SIG_G = F.sangbiter.flyttNoter(SIGNAL, -3, -2);                        // flyttet til låtas toneart
const akkOver = (n, akk) => { const ut = []; let k = 0; n.split(" | ").forEach((t, i) => { ut[k] = akk[i]; k += t.split(" ").length; }); return Array.from(ut, x => x || ""); };
const LAAT = {
  vers: { akk: ["Em", "C", "G", "D", "Em", "C", "G", "D"], n: "G4 G4:.5 A4:.5 B4 G4 | E4 G4 E4:2 | G4 G4:.5 A4:.5 B4 G4 | A4 G4 F#4:2 | G4 G4:.5 A4:.5 B4 G4 | E4 G4 E4:2 | B4 B4:.5 A4:.5 G4 B4 | A4 B4 A4:2",
    tx: ["Tor-get er tomt når klok-ka slår, bus-sen er kjørt, og du er sen. Tel-ler hvert trinn og står og går, åt-te små to-ner om i-gjen.", "Ly-set i kios-ken slok-ner nå, må-ke-ne de-ler sis-te brød. Him-mel-en skif-ter, svart til blå, lys-krys-set blin-ker gult til rødt."] },
  refr: { akk: ["G", "D", "Em", "C", "G", "D", "C", "G"], n: "D5 D5 B4 B4 | A4 A4 B4 A4 | E5 E5 B4 B4 | C5 C5:.5 B4:.5 C5 D5 | D5 D5:.5 B4:.5 D5 B4:.5 D5:.5 | A4:3 A4 | C5 C5:.5 D5:.5 C5 B4:.5 A4:.5 | G4:4",
    tx: ["Kvart o-ver, jeg står her en-nå, kvart o-ver, og du er på vei. Om klok-ka går feil el-ler rett, så går den for deg og for meg."] },
  bro: { akk: ["Am", "C", "D", "D"], n: "A4 C5 E5:2 | E5 D5 C5:2 | D5 D5 C5 A4 | A4 B4 A4:2", tx: ["Åt-te slag. Hør på dem. Hvem var det som lag-de dem?"] },
  signal: { akk: ["Em", "G"], n: SIG_G, tx: [] }
};
const TREK = { Em: ["B3+E4+G4", "E2"], C: ["C4+E4+G4", "C3"], G: ["B3+D4+G4", "G2"], D: ["A3+D4+F#4", "D3"], Am: ["C4+E4+A4", "A2"] };
const BEAT = { tynn: { hihat: "x...x...x...x..." }, full: { basstromme: "x.....x.x.......", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." } };
// Deler av låta som lyd. lag: hvilke lag som er med
const laatLyd = (deler, { bpm = 96, lag = "mabt", mi = "klarinett" } = {}) => { const n = { m: [], a: [], b: [] }, tr = { basstromme: "", skarptromme: "", hihat: "" }; deler.forEach(d => { const [navn, tynn] = d.split("-"), L = LAAT[navn], sig = navn === "signal"; n.m.push(L.n); L.akk.forEach(a => { n.a.push(tynn ? TREK[a][0] + ":4" : [0, 1, 2, 3].map(() => TREK[a][0]).join(" ")); n.b.push(tynn ? "r:4" : `${TREK[a][1]}:1.5 ${TREK[a][1]}:.5 ${TREK[a][1]}:2`); for (const k in tr) tr[k] += sig ? "................" : ((tynn ? BEAT.tynn : BEAT.full)[k] || "................"); }); });
  return { bpm, spor: [{ n: n.m.join(" | "), i: mi, s: lag.includes("m") ? .95 : 0 }, ...(lag.includes("a") ? [{ n: n.a.join(" "), i: "gitar", s: .45 }] : []), ...(lag.includes("b") ? [{ n: n.b.join(" "), i: "elbass", s: .75 }] : [])], ...(lag.includes("t") ? { tr } : {}) }; };
const laatNoter = (del, vers = 0, v = {}) => F.hor(laatLyd([del], { mi: del === "signal" ? "rorklokker" : "klarinett", ...(del === "signal" ? { lag: "ma" } : {}) }), { takt: "4/4", toneart: 1, b: 620, akk: akkOver(LAAT[del].n, LAAT[del].akk), ...(LAAT[del].tx[vers] ? { tekst: LAAT[del].tx[vers] } : {}), alt: `Noter til «Kvart over»: ${{ vers: "vers", refr: "refreng", bro: "bro", signal: "signalet" }[del]}`, ...v });
const signalFig = (v = {}) => F.hor({ n: SIGNAL, i: "rorklokker", bpm: 80 }, { takt: "4/4", toneart: -2, b: 520, alt: "Noter til timesignalet, to takter i B-dur", ...v });

/* ---------- Tegninger ---------- */
// Rådhuset i Sundvær med klokketårnet
const raadhus = ({ himmel = ["#26304f", "#5a6c9c", "#e3a271"], forside = false, kl = [10, 2] } = {}) => { const W = forside ? 480 : 640, H = forside ? 560 : 300, cx = forside ? 240 : 420, y0 = H - 30, k = forside ? 1.5 : 1, X = v => cx + v * k, Y = v => y0 - v * k;
  let u = flate(0, 0, W, H, himmel, 14) + seri(forside ? 26 : 20, i => C((i * 137) % W, (i * 71) % (H * .42), i % 3 ? 1.4 : 2.2, "#fff", 0, S, 'opacity=".75"'));
  u += P(`M0 ${H - 96}Q${W * .2} ${H - 150} ${W * .4} ${H - 100}T${W * .75} ${H - 118}T${W} ${H - 92}V${H - 20}H0Z`, "#3d4a70", 0);
  u += seri(forside ? 7 : 9, i => { const x = 8 + i * (forside ? 70 : 72), h = 46 + (i * 37) % 34; return x > X(-105) && x < X(75) ? "" : R(x, H - 24 - h, 58, h, ["#7d5a4e", "#5b6785", "#8b7352", "#4f6b64"][i % 4], 0, 1.6) + P(`M${x - 5} ${H - 24 - h}l34 -20l34 20Z`, "#2c3350", 1.6) + seri(4, q => R(x + 9 + (q % 2) * 24, H - 14 - h + (q >> 1) * 24, 13, 14, (i + q) % 3 ? "#ffd98a" : "#39425f", 1, 1.2)); });
  u += R(X(-100), Y(92), 170 * k, 92 * k, "#a3543d", 0, 2) + seri(10, i => R(X(-90 + (i % 5) * 32), Y(80 - (i > 4 ? 40 : 0)), 17 * k, 24 * k, i % 4 === 1 ? "#39425f" : "#ffd98a", 2, 1.6)) + P(`M${X(-106)} ${Y(92)}H${X(76)}`, "none", 5, "#7a3a2a");
  u += R(X(-24), Y(200), 48 * k, 200 * k, "#b8634a", 0, 2) + R(X(-28), Y(204), 56 * k, 8 * k, "#8a4432", 0, 2) + R(X(-22), Y(238), 44 * k, 34 * k, "#2c3350", 0, 2) + P(`M${X(-30)} ${Y(238)}L${X(0)} ${Y(286)}L${X(30)} ${Y(238)}Z`, "#5e8a7c", 2);
  u += [[-13, 7], [0, 8.5], [13, 7]].map(([x, r]) => P(`M${X(x - r * .8)} ${Y(212)}q0 ${-r * 1.7 * k} ${r * .8 * k} ${-r * 1.7 * k}t${r * .8 * k} ${r * 1.7 * k}Z`, GUL, 1.6) + C(X(x), Y(210), 2 * k, KOBBER, 0)).join("");
  const v = (kl[0] + kl[1] / 12) * Math.PI / 6, m = kl[1] * Math.PI / 6; u += C(X(0), Y(172), 18 * k, "#fbf7ee", 2.4) + seri(12, i => strek(`M${rd(X(0) + 14 * k * Math.sin(i * Math.PI / 6))} ${rd(Y(172) - 14 * k * Math.cos(i * Math.PI / 6))}L${rd(X(0) + 16.5 * k * Math.sin(i * Math.PI / 6))} ${rd(Y(172) - 16.5 * k * Math.cos(i * Math.PI / 6))}`, S, 1.6)) + strek(`M${X(0)} ${Y(172)}l${rd(8 * k * Math.sin(v))} ${rd(-8 * k * Math.cos(v))}`, S, 3.4) + strek(`M${X(0)} ${Y(172)}l${rd(13 * k * Math.sin(m))} ${rd(-13 * k * Math.cos(m))}`, S, 2.4);
  u += R(X(-12), Y(38), 24 * k, 38 * k, "#5a2c20", 4, 2) + R(0, H - 26, W, 26, "#232a40", 0, 0) + seri(7, i => R(20 + i * W / 7, H - 14, 34, 3, "#6a7490", 0, 0));
  return [W, H, u]; };
const lydringer = (x, y, n, f = GUL, d = 1) => seri(n, i => strek(`M${x + d * (12 + i * 14)} ${y - 14 - i * 9}q${d * (9 + i * 4)} ${14 + i * 9} 0 ${28 + i * 18}`, f, 3, `opacity="${rd(1 - i * .22)}"`));
const forside = () => { const [, , u] = raadhus({ forside: true }); return F.svg(480, 560, u + lydringer(276, 156, 3) + lydringer(204, 156, 3, GUL, -1) + G(60, 116, 1, seri(8, i => { const h = [30, 40, 52, 64, 48, 26, 40, 52][i]; return C(i * 51.4, 0 - h, 6.5, "#fff", 0) + strek(`M${i * 51.4 + 6} ${-h}v-24`, "#fff", 2.4); })), { alt: "Et rådhus med klokketårn om kvelden, og åtte noter på himmelen over byen", maks: 480 }); };
// De sju akkordene i en durtoneart
const trinnkart = (rad, { navn = "", funk = true } = {}) => { const ROM = ["I", "ii", "iii", "IV", "V", "vi", "vii°"], f = [GRONN, null, null, BLA, ROD, null, null], w = 89; return fig(640, funk ? 158 : 126, rad.map(([a, t], i) => R(4 + i * 91, 6, w - 4, 112, f[i] ? f[i] : "#fff", 10, 2) + TX(4 + i * 91 + 42.5, 36, ROM[i], { s: 22, f: f[i] ? "#fff" : S, serif: true }) + TX(4 + i * 91 + 42.5, 71, a, { s: 25, f: f[i] ? "#fff" : S }) + TX(4 + i * 91 + 42.5, 103, t, { s: 17, v: 500, f: f[i] ? "#fff" : S })).join("") + (funk ? TX(46, 146, "tonika", { s: 18, f: GRONN }) + TX(4 + 3 * 91 + 42, 146, "subdom.", { s: 18, f: BLA }) + TX(4 + 4 * 91 + 48, 146, "dominant", { s: 18, f: ROD }) : ""), `Akkordene på de sju trinnene i ${navn}: ${rad.map(([a], i) => ROM[i] + " er " + a).join(", ")}`); };
const KVS = [["C", "a"], ["G", "e"], ["D", "h"], ["A", "fiss"], ["E", "ciss"], ["H", "giss"], ["Fiss", "diss"], ["Dess", "b"], ["Ass", "f"], ["Ess", "c"], ["B", "g"], ["F", "d"]], KVF = ["0", "1♯", "2♯", "3♯", "4♯", "5♯", "6♯", "5♭", "4♭", "3♭", "2♭", "1♭"];
const kvint = ({ merk = [], skjul = [], alt = "Kvintsirkelen: tolv tonearter i en ring, med C øverst. Durtoneartene ytterst, molltoneartene innenfor og antall faste fortegn innerst", maks = 420 } = {}) => { const c = 190, pk = (r, i) => [c + r * Math.sin(i * Math.PI / 6), c - r * Math.cos(i * Math.PI / 6)]; let u = C(c, c, 186, "#fffdf7", 2) + C(c, c, 122, "#eef4fb", 1.4, "#c4cede") + C(c, c, 78, "#fffdf7", 1.4, "#c4cede"); KVS.forEach(([d, m], i) => { const [x, y] = pk(153, i), [p, q] = pk(100, i), [a, b] = pk(58, i), l = merk.includes(d); u += C(x, y, 26, l ? "#ffd45c" : "#fff", l ? 3.4 : 1.8) + TX(x, y + 7, skjul.includes(d) ? "?" : d, { s: d.length > 2 ? 18 : 22 }) + TX(p, q + 6, skjul.includes(m) ? "?" : m, { s: 17, f: "#1d4f8a", v: 600 }) + TX(a, b + 6, KVF[i], { s: 16, v: 500 }); }); return F.svg(380, 380, u, { alt, maks }); };
// Lagene i et arrangement
const lagkart = (deler, rader, { alt, v = 128 } = {}) => { const w = (640 - v - 6) / deler.length, h = 36; return fig(640, 34 + rader.length * h, deler.map((d, i) => TX(v + w * (i + .5), 20, d, { s: 17 })).join("") + rader.map(([n, m, f], r) => TX(v - 10, 34 + r * h + 23, n, { s: 18, a: "end" }) + [...m].map((c, i) => R(v + i * w + 2, 32 + r * h, w - 4, h - 5, c === "-" ? "#f1f3f8" : f, 5, c === "-" ? 0 : 1.6, S, c === "o" ? 'fill-opacity=".45"' : "")).join("")).join(""), alt || `Arrangement med ${deler.join(", ")}: ` + rader.map(([n, m]) => `${n} er med i ${[...m].map((c, i) => c === "-" ? "" : deler[i]).filter(Boolean).join(", ")}`).join(". ")); };
bok("musikk-9", {
  navn: "Musikk 9", under: "Åtte toner", fag: ["musikk"], trinn: 9, sett: ["musikk-10"], tegn: ["musikk", "sanger", "instrumenter", "musikkliv"],
  om: "Hver hele time spiller klokkespillet i Sundvær åtte toner. Fire elever i 9B har brukt dem i en låt, og låta er god nok til å gis ut. Det er bare ett problem: Ingen vet hvem som har laget signalet.\n\nFor å finne svaret må de kunne mer om musikk enn de trodde. Boka går fra akkorder og låtskriving til syntese, koding og sampling, fra Bach til klubbmusikk, og videre til film, makt, kjønn og strømming. På veien får du et helt repertoar å synge, spille og danse til, og alle sporene du trenger for å løse saken selv.",
  forside,
  ord: {
    akkordtone: "En tone som er med i akkorden som klinger akkurat nå.", akkompagnement: "Det som spilles under en melodi for å støtte den.", andrestemme: "En stemme som følger melodien med samme rytme, men på andre toner.", arrangement: "Planen for hvem som spiller hva, og når.", attack: "Tiden en lyd bruker på å nå full styrke. Kalles også anslag.", atonal: "Musikk uten en grunntone som resten dreier rundt.", "bpm": "Slag i minuttet (engelsk: beats per minute).", breakbeat: "Et trommeparti som er hentet fra et opptak og brukt på nytt.", bro: "En del av en låt som er ulik både vers og refreng, og som kommer én gang.",
    clave: "Et rytmemønster på fem slag som mye cubansk musikk er bygd på.", cue: "Et avtalt tegn mellom dem som spiller, for eksempel et nikk.", demo: "En enkel skisse av en låt i lyd.", diegetisk: "Lyd som personene i filmen også kan høre.", dominant: "Akkorden på trinn V. Den vil hjem til tonika.", drop: "Øyeblikket i dansemusikk der bass og trommer slipper løs etter en oppbygging.", dub: "Reggae der sangen er tatt bort og bass, trommer og ekko er løftet fram.", dynamikk: "Forskjellen mellom svakt og sterkt.", EQ: "Verktøy som skrur bestemte områder av klangen opp eller ned.", filter: "Tar bort en del av klangen. Lavpass tar bort det lyse, høypass det mørke.", flow: "Måten ordene i en rap ligger på i forhold til slagene.", forstørring: "Et motiv spilt med lengre toneverdier, ofte dobbelt så lange.", frase: "En musikalsk setning, omtrent så lang som ett åndedrag.",
    gain: "Hvor mye signalet fra mikrofonen forsterkes før det tas opp.", generalbass: "En basslinje med tall som viser hvilke akkorder som skal legges over.", Gramo: "Organisasjonen som krever inn penger til dem som spiller på opptak, og til plateselskapene.", halvrim: "Ord der vokalen er lik, men ikke konsonantene etter, som plan og tak.", homofoni: "Én tydelig melodi med akkompagnement under.", hook: "Den delen av en låt som setter seg fast.", impresjonisme: "En stil rundt 1900 der klang og stemning er viktigere enn en tydelig melodi og retning.", innrim: "Rim inne i linja, ikke bare på slutten.", klipping: "Forvrengning fordi signalet var for sterkt da det ble tatt opp.", kreps: "En melodi spilt baklengs, fra den siste tonen til den første.", kvint: "Avstanden mellom fem trinn i skalaen, for eksempel C til G. En ren kvint er sju halvtoner.", kvintsirkel: "Alle toneartene satt i ring, med en kvint mellom hver.",
    ledemotiv: "Et motiv som hører til en person, et sted eller en idé.", ledetone: "Tonen en halvtone under grunntonen. Den trekker oppover.", LFO: "En oscillator som svinger så langsomt at den bare brukes til å styre noe annet.", loop: "En bit lyd som gjentas uten opphold.", MIDI: "Et språk for beskjeder om toner: hvilken, hvor sterkt og hvor lenge. Selve lyden er ikke med.", minimalisme: "Musikk med få elementer, mye gjentakelse og langsom forandring.", motiv: "En kort musikalsk idé som kan kjennes igjen.", motstemme: "En egen melodi som svarer hovedmelodien eller går mot den.", omhylling: "Kurven for hvordan styrken i en lyd forandrer seg over tid.", omvending: "Et motiv der hvert steg går motsatt vei av det opprinnelige.", oscillator: "Den delen av en synthesizer som lager svingningen.", overtone: "En svakere tone som klinger over grunntonen og gir lyden farge.", panorering: "Plasseringen av en lyd mellom venstre og høyre.", parallelltoneart: "Dur og moll med de samme faste fortegnene, som G-dur og e-moll.", pentaton: "En skala med fem toner.", polyfoni: "Flere selvstendige melodier samtidig.", propaganda: "Bevisst påvirkning av hva folk føler og mener, ofte uten å si fra om det.",
    riff: "Et kort mønster som gjentas, gjerne på gitar eller bass.", sample: "En bit av et opptak som brukes på nytt.", sekvens: "Et motiv som gjentas på et annet trinn.", septim: "Avstanden mellom sju trinn i skalaen. Den kan være liten (ti halvtoner) eller stor (elleve).", subdominant: "Akkorden på trinn IV. Den drar bort fra tonika.", synkope: "Trykk på et sted der pulsen er svak.", syntese: "Å bygge en lyd fra bunnen av.", tekstur: "Hvor mange lag musikken har, og hvordan de forholder seg til hverandre.", tolvtoneteknikk: "En måte å komponere på der alle tolv tonene brukes i en fast rekkefølge.", TONO: "Organisasjonen som krever inn penger til dem som har skrevet musikken og teksten.", tonika: "Akkorden på trinn I, hjemmet i tonearten.", transponere: "Flytte musikken til en annen toneart.", treffpunkt: "Et øyeblikk der bilde og musikk skal møtes nøyaktig.", vernetid: "Tiden et verk er beskyttet av opphavsretten.", verk: "Noe en person har skapt, og som er selvstendig nok til å ha opphavsrett."
  }
}, () => {
const [RW, RH, RU] = raadhus();
return [
{ navn: "Lag en låt", f: fig(RW, RH, RU + lydringer(448, 80, 3) + lydringer(392, 80, 3, GUL, -1) + R(26, 224, 74, 46, "#39425f", 4, 2) + R(20, 214, 86, 12, "#2c3350", 3, 2) + R(34, 236, 58, 6, "#c98a4a", 2, 0) + TX(150, 262, "BUSS", { s: 17, f: "#fff" }) + C(150, 236, 11, "#2d67a8", 2, "#fff") + strek("M150 247V270", "#fff", 0), "Rådhuset i Sundvær om kvelden, med klokketårn og en bussholdeplass i forgrunnen"),
  laer: ["å bruke romertall og kvintsirkelen til å forstå akkorder", "å få en liten melodisk idé til å vokse", "å skrive en låt fra første linje til ferdig vers, refreng og bro", "å arrangere låta så den får kontrast"],
  inn: [
`Klokkespillet på rådhuset i Sundvær spiller åtte toner hver hele time. De som bor der, hører dem ikke lenger, omtrent som man ikke hører et kjøleskap.

I januar 2027 sto fire elever i 9B på holdeplassen under tårnet og ventet på en buss som ikke kom. Samira tok opp signalet på telefonen, mest for å ha noe å gjøre. Samme kveld la Vetle akkorder under. Ebba fant en basslinje, og Malik bygde en beat. Fire uker senere var det en låt, og den het «Kvart over».

Byen samler hvert år lokale låter på et album som heter «Sundvær synger». Låta deres kom med. Skjemaet fra utgiveren var på to sider, og på den første sto et felt som så enkelt ut: **Alle som har laget musikken.** De skrev fire navn.

«Og de åtte tonene?» sa Ebba. «Hvem har laget dem?»

Det var det ingen som visste. Ikke læreren, ikke rådhuset, ikke lokalavisa. Fristen er 31. mai.`,
    { regel: "Sundvær, bandet og alle som bor der, er funnet på. Fagstoffet, lovene, historien og tallene er virkelige. Du får de samme sporene som bandet får, etter hvert som de finner dem. Svaret kommer i 6C, og det går an å finne det før.", navn: "Slik bruker du boka" },
`I dette kapitlet følger vi låta fra akkordene til det ferdige arrangementet. Du lager en egen ved siden av. Alt kan gjøres med et piano, en gitar eller tangentene på en telefon. Notene kan du høre på nettutgaven av boka.`,
    { f: signalFig(), t: "Timesignalet, slik Samira og Vetle skrev det ned etter opptaket. To takter, åtte toner." }
  ],
  del: [
  { navn: "Akkordlære: trinn og kvintsirkel", ferd: ["mu9-akkordlaere"], km: "KM13738 KM13734", antall: [1, 0, 1, 1, 1], inn: [
`Vetle hadde tre akkorder som passet under signalet: Gm, E♭ og B. De var vonde å gripe på gitar. «Kan vi ikke bare flytte alt?» spurte Samira.

Det kan man. For å gjøre det uten å prøve seg fram trenger man et språk som sier hva akkordene **gjør**, ikke bare hva de heter.

### Først en opprydning: H og B

På norsk heter den hvite tangenten til venstre for C **H**. Den svarte tangenten til venstre for H heter **B**. Slik er det også på tysk og i de andre nordiske landene. På engelsk, og derfor i nesten alle apper, programmer og akkordsider, heter vår H **B**, og vår B heter **B♭** (B flat).`,
    { tab: [["Tangenten", "Norsk", "Internasjonalt"], ["hvit, rett under C", "H", "B"], ["svart, mellom A og H", "B", "B♭"], ["akkorden med H, D og Fiss", "Hm", "Bm"], ["akkorden med B, D og F", "B", "B♭"]], t: "Denne boka bruker de norske navnene overalt. Finner du akkorder på nettet, må du oversette. Tonen Ess skrives E♭ når den er navnet på en akkord." },
`### Sju trinn, sju akkorder

Ta en durskala, for eksempel G-dur: G, A, H, C, D, E, Fiss. Bygg en akkord på hver tone ved å ta annenhver tone i skalaen: grunntone, ters, kvint. Du får sju akkorder, og de passer sammen fordi de er laget av de samme sju tonene.

Akkordene får **romertall** etter trinnet de står på. Store tall er dur, små tall er moll, og den lille ringen betyr forminsket. Mønsteret er likt i alle durtonearter.`,
    { f: trinnkart([["G", "G H D"], ["Am", "A C E"], ["Hm", "H D Fiss"], ["C", "C E G"], ["D", "D Fiss A"], ["Em", "E G H"], ["Fiss°", "Fiss A C"]], { navn: "G-dur" }), t: "Akkordene i G-dur. De tre fargede er hovedakkordene, og med dem kommer du langt." },
`Hvorfor er noen dur og andre moll? Det avgjøres av tersen. Tell halvtoner på et piano: Fra G til H er det fire, en **stor ters**, og akkorden blir dur. Fra A til C er det tre, en **liten ters**, og akkorden blir moll. Mellom grunntonen og kvinten er det sju halvtoner i begge.

### Hjemme, bort og hjem igjen

Tre av trinnene har en så tydelig oppgave at de har egne navn. Oppgaven kalles akkordens **funksjon**.

- **Tonika (I)** er hjemme. Her kan låta slutte, og alle skjønner at den er slutt.
- **Subdominanten (IV)** drar bort. Den er åpen og ligger godt i lufta.
- **Dominanten (V)** vil hjem. Stopper du der, venter alle på fortsettelsen.

Draget i dominanten har en forklaring. D-akkorden inneholder Fiss, og Fiss ligger bare en halvtone under G. En tone som ligger så tett under grunntonen, heter **ledetone**. Legger du til en septim, altså tonen C, får du **D7**, og draget blir enda sterkere.`,
    { eks: "Du ser A7 og Amaj7 på et akkordark. Hvilke toner er med, og hva er forskjellen?", los: ["Begge er bygd på A-dur: fra A fire halvtoner opp til Ciss, og tre til opp til E.", "Tallet 7 er en **septim**. Uten noe annet er den liten: to halvtoner under oktaven, altså G. **A7** er A – Ciss – E – G.", "«Maj» betyr stor septim: bare én halvtone under oktaven, altså Giss. **Amaj7** er A – Ciss – E – Giss.", "A7 vil videre til D, for Ciss trekker opp til D og G trekker ned til Fiss. Amaj7 har ikke det draget. Den kan ligge og sveve."] },
    { tab: [["Akkord", "Slik er den bygd", "I G-dur", "Virkning"], ["septimakkord", "dur + liten septim", "D7", "vil videre"], ["mollseptim", "moll + liten septim", "Am7, Hm7, Em7", "myk, litt åpen"], ["maj-akkord", "dur + stor septim", "Gmaj7, Cmaj7", "drømmende"]], t: "Tre firklanger. Jazz, soul og mye pop bruker dem i stedet for treklanger, uten at funksjonen forandres." },
    { gjor: "Spill eller syng G – C – D, og stopp der i fem sekunder før du spiller G. Prøv så å gå fra D til Em i stedet. Det heter en **skuffende slutning**: Dominanten lovet hjem, og du fikk naboen. Bruk den når du vil at et refreng skal gå én runde til.", navn: "Hold igjen" },
    { rad: [{ f: F.klaver({ fra: "D4", til: "D5", merk: { D4: "D", "F#4": "Fiss", A4: "A" } }), t: "D: dominanten i G-dur. Fiss er ledetonen." }, { f: F.klaver({ fra: "D4", til: "D5", merk: { D4: "D", G4: "G", H4: "H" } }), t: "G, her med D nederst. Fiss har gått en halvtone opp til G." }] },
`### Omvendinger: den korteste veien

Tonene i en akkord kan ligge i hvilken rekkefølge som helst. G – H – D og D – G – H er samme akkord. Ligger en annen tone enn grunntonen nederst, kalles det en **omvending** av akkorden, og det skrives med skråstrek: C/E betyr C-dur med E i bassen.

Omvendinger sparer hånda for lange hopp, og musikken blir mer sammenhengende. Regelen er kort: La felles toner ligge, og flytt resten så lite som mulig.`,
    { rad: [{ f: F.hor("G4+B4+D5:2 C5+E5+G5:2 | D5+F#5+A5:2 G4+B4+D5:2", { takt: "4/4", toneart: 1, b: 300, akk: ["G", "C", "D", "G"], alt: "Akkordene G, C, D og G med grunntonen nederst i alle. De ligger langt fra hverandre" }), t: "Grunntonen nederst hver gang: Hånda hopper." }, { f: F.hor("G4+B4+D5:2 G4+C5+E5:2 | F#4+A4+D5:2 G4+B4+D5:2", { takt: "4/4", toneart: 1, b: 300, akk: ["G", "C", "D", "G"], alt: "De samme akkordene, men C og D er omvendinger, så ingen tone flytter seg mer enn ett trinn" }), t: "De samme akkordene. Ingen tone flytter seg mer enn ett trinn." }] },
`### Romertall gjør låta flyttbar

Verset i «Kvart over» gikk i B-dur og hadde akkordene Gm – E♭ – B – F. Skriv dem som trinn: B er I, E♭ er IV, F er V, og Gm er vi. Rekka er altså **vi – IV – I – V**. Nå kan den settes hvor som helst.`,
    { eks: "Vetle vil ha verset i G-dur, for der ligger akkordene godt på gitaren. Hvilke akkorder blir det, og hvor langt må samplet flyttes?", los: ["Skriv opp G-dur med trinn: G er I, C er IV, D er V, Em er vi.", "vi – IV – I – V i G-dur blir **Em – C – G – D**.", "Tell halvtoner fra B ned til G: B til A er én, A til Ass er to, Ass til G er tre.", "Alt i signalet må flyttes **tre halvtoner ned**, en liten ters. Hver eneste tone flyttes like langt, og da er det fortsatt samme melodi."] },
    { eks: "En låt går D – A – Hm – G. Sangeren vil ha den tre halvtoner høyere. Hva blir akkordene?", los: ["Finn tonearten og trinnene: I D-dur er D trinn I, A er V, Hm er vi og G er IV. Rekka er I – V – vi – IV.", "Tre halvtoner opp fra D: Diss, E, F. Den nye tonearten er F-dur.", "Skriv de samme trinnene i F-dur: **F – C – Dm – B**.", "Kontroll: Dur er fortsatt dur, og moll er fortsatt moll. Avstanden fra I til V er en kvint begge steder."] },
    { feil: "V er alltid G.", rett: "V er G bare i C-dur. I G-dur er V akkorden D, og i B-dur er den F. Finn grunntonen i tonearten først, og tell derfra." },
`Å flytte musikk til en annen toneart heter å **transponere**. Sangere gjør det hele tiden, for en låt som er god for én stemme, kan være for høy for en annen.

### Kartet: kvintsirkelen

Sett toneartene i ring, slik at hvert hakk med klokka er en **kvint** opp. Da skjer det noe praktisk: For hvert hakk får du ett kryss til. Går du mot klokka, får du én b til. Naboer deler seks av sju toner, og derfor er det lett å gå mellom dem.`,
    { f: kvint({ merk: ["G", "B"] }), t: "Kvintsirkelen. Ytterst står durtoneartene, i blått molltonearten med de samme fortegnene, og innerst antall faste fortegn. Tonearten til låta (G) og til signalet (B) er merket." },
`Se på tre naboer, for eksempel C, G og D. Det er IV, I og V i G-dur. **Hovedakkordene ligger altså alltid side ved side**, med tonika i midten.

Innerst i blått står **parallelltonearten**, mollen som har de samme tonene. G-dur og e-moll har begge ett kryss. Det er bare hjemmet som er et annet. Verset i «Kvart over» begynner på Em og føles som moll. Refrenget begynner på G og føles som dur. Ikke én tone i skalaen er forandret.`,
`### Dominanten i moll

I e-moll står Em på trinn i og Am på trinn iv. På trinn v får du Hm, og den mangler noe. Tonene er H, D og Fiss, og D ligger en hel tone under E. Det finnes ingen ledetone. Derfor hever nesten alle D til Diss når de vil ha skikkelig drag hjem til e-moll. Da blir Hm til H, eller til H7 med A på toppen. Et løst kryss foran en D i moll er altså sjelden en trykkfeil.`,
    { eks: "Ebba vil bytte D med H7 i siste takt av verset. Hva skjer?", los: ["Sjekk melodien først. Takten har tonene A og H, og begge er med i H7 (H – Diss – Fiss – A). Det kan altså spilles.", "Sjekk så hvor akkorden vil. Ledetonen Diss trekker mot E, så H7 peker mot **Em**.", "Neste akkord er G, for der begynner refrenget. D peker dit, H7 gjør det ikke.", "Bandet beholder D foran refrenget. Skulle verset gå rett over i et nytt vers, som begynner på Em, ville H7 vært det beste valget."] },
`### Å sette akkorder til en melodi

Har du melodien først, må du finne akkordene selv. De tunge slagene bestemmer. Toner på slag 1 og 3 bør være med i akkorden, mens toner på lette slag gjerne kan gå forbi.`,
    { eks: "Finn akkorder i G-dur til denne melodien. Bruk høyst én per takt der det går.", f: F.hor("B4 A4 G4 B4 | C5 B4 A4:2 | B4 C5 D5 B4 | A4 F#4 G4:2", { takt: "4/4", toneart: 1, b: 620, navn: true, akk: ["G", "", "", "", "Am", "", "", "G", "", "", "", "D", "", "G"], alt: "Fire takter i G-dur med akkordene G, Am, G, og D og G i siste takt" }), los: ["**Takt 1** har H og G på de tunge slagene. Begge er i G (G – H – D). Em passer også, men en melodi begynner tryggest hjemme.", "**Takt 2** har C og A. Begge er i Am (A – C – E). D7 går også, men da er dominanten brukt opp for tidlig.", "**Takt 3** har H og D. Det er G igjen.", "**Takt 4** har A på slag 1 og G på slag 3, og ingen akkord med tre toner har begge. Derfor må det to til: **D** (D – Fiss – A) og så **G**.", "Spill det. Slutten er V – I, og den er ikke til å ta feil av."] },
    { regel: "**Kryss:** hvert hakk med klokka gir ett til, i rekkefølgen Fiss, Ciss, Giss, Diss.\n\n**B-er:** hvert hakk mot klokka gir én til, i rekkefølgen B, Ess, Ass, Dess.\n\n**Hovedakkordene:** tonika i midten, IV mot klokka, V med klokka.", navn: "Kvintsirkelen på tre linjer" },
    sang("ja_vi_elsker", { b: 760, om: "Nasjonalsangen går i B-dur, samme toneart som signalet. Sett romertall på de fire første taktene før du leser videre: B er I, F er V, E♭ er IV. Syng første vers langsomt, og kjenn etter hvor melodien hviler, og hvor den vil videre. Det er sjelden tilfeldig at dominanten ligger under det siste." , vers: [1, 2, 3] }),
    { tenk: "Linja «drømmer på vår jord» kommer to ganger. Hvilken akkord slutter den på den siste gangen, og hvorfor måtte det være akkurat den?", svar: "B, altså tonika. En sang som skal samle mange, må ha en slutt alle kjenner igjen, og det er bare tonika som høres helt ferdig ut." },
    { visste: "Bjørnstjerne Bjørnson skrev teksten i 1859, og fetteren Rikard Nordraak laget melodien fire–fem år senere. «Ja, vi elsker» ble brukt som nasjonalsang i godt over hundre år før Stortinget gjorde det offisielt, 11. desember 2019." }
  ], oppg: [
    O(1, "Skriv de tre hovedakkordene i G-dur, og si hvilken funksjon hver av dem har.", "G er tonika (I), C er subdominant (IV), og D er dominant (V)."),
    O(1, "Du finner akkordene Bm – G – D – A på en engelsk side. Hva heter den første på norsk?", "Hm. Den internasjonale B er vår H."),
    O(2, "Skriv akkordene i F-dur på alle sju trinnene. Skalaen er F, G, A, B, C, D, E.", "F, Gm, Am, B, C, Dm, E°."),
    O(2, "Hva er ledetonen i D-dur, og i hvilken av hovedakkordene finner du den?", "Ciss. Den er tersen i A, dominanten."),
    O(2, "Hvilke toner er med i G7 og i Gmaj7?", "G7: G, H, D, F. Gmaj7: G, H, D, Fiss. Bare septimen er ulik, og forskjellen er én halvtone."),
    O(3, "Refrenget i «Kvart over» begynner G – D – Em – C. Skriv det med romertall, og transponer det til D-dur.", "I – V – vi – IV. I D-dur: D – A – Hm – G.", { linjer: 2 }),
    O(3, "Hvor mange faste fortegn har E-dur, og hvilken molltoneart har de samme?", "Fire kryss. Parallelltonearten er ciss-moll."),
    O(3, "Hvordan kan du gå fra C (C – E – G) til F uten å flytte noen finger mer enn ett trinn?", "La C ligge, flytt E til F og G til A. Da får du C – F – A, som er F med C nederst (F/C).", { linjer: 2 }),
    O(3, "Hva heter dominanten i a-moll når den skal ha ledetone, og hvilken tone er det som er hevet?", "E (eller E7). G er hevet til Giss, som ligger en halvtone under A."),
    O(4, "Et band spiller G – C – D – D og vil slutte låta der. Forklar hvorfor det høres uferdig ut, og foreslå to ulike slutter: én som lander, og én som overrasker.", "Rekka stopper på dominanten, som vil hjem fordi ledetonen Fiss trekker mot G. En G til slutt lander. Em gir en skuffende slutning og overrasker. Også C er mulig: Den høres åpen ut, som en låt som bare går videre.", { linjer: 5 }),
    O(4, "Signalet i Sundvær går i B-dur. Hva heter trinnene IV, V og vi der, og hvilke toner er med i hver av dem?", "IV er E♭ (Ess, G, B). V er F (F, A, C). vi er Gm (G, B, D).", { linjer: 3 }),
    O(5, "Lag en rekke på åtte takter i C-dur som bruker minst fire ulike trinn. De fire første taktene skal slutte åpent, og de fire siste skal lande. Skriv både romertall og akkorder, og forklar hvilke valg som gir de to sluttene.", "Et eksempel: C – Am – F – G | C – Em – F – C, altså I – vi – IV – V | I – iii – IV – I. De fire første slutter på dominanten G, som peker videre. De fire siste ender på tonika C. En god forklaring nevner funksjonene, ikke bare at det «høres bra ut».", { linjer: 6 })
  ] },

  { navn: "Melodilære: motiv og hook", ferd: ["mu9-melodilaere"], km: "KM13738 KM13737", antall: [0, 1, 0, 1, 0], inn: [
`Samira hadde sunget seg gjennom fire takter og hatt ny melodi i hver. «Det er fint alt sammen», sa Vetle, «men jeg husker ingenting av det.»

De fleste melodier du kan utenat, er laget av svært lite. Et lite mønster på tre–seks toner heter et **motiv**. Resten av jobben er å bruke motivet så ofte at det setter seg, og forandre det så mye at ingen går lei.

### Fire måter å bruke et motiv på

Ta de tre tonene G, A og H, med rytmen kort-kort-lang. Det er det lille klatremotivet i verset til «Kvart over».`,
    { rad: [{ f: F.hor("G4:.5 A4:.5 B4:1 r:2", { takt: "4/4", toneart: 1, b: 250, navn: true, alt: "Motivet: G, A, H" }), t: "**Motivet**" }, { f: F.hor("A4:.5 B4:.5 C5:1 r:2", { takt: "4/4", toneart: 1, b: 250, navn: true, alt: "Motivet flyttet ett trinn opp: A, H, C" }), t: "**Sekvens:** samme form, ett trinn høyere" }] },
    { rad: [{ f: F.hor("G4:.5 F#4:.5 E4:1 r:2", { takt: "4/4", toneart: 1, b: 250, navn: true, alt: "Motivet snudd opp ned: G, Fiss, E" }), t: "**Omvending:** hvert steg går motsatt vei" }, { f: F.hor("G4:1 A4:1 B4:2", { takt: "4/4", toneart: 1, b: 250, navn: true, alt: "Motivet med dobbelt så lange toner: G, A, H" }), t: "**Forstørring:** dobbelt så lange toner" }] },
`Det fjerde grepet er det enkleste og det folk oftest glemmer: **gjentakelse**. Å synge det samme én gang til er ikke latskap. Lytteren trenger det for å oppdage at det finnes et motiv.

En huskeregel som mange låtskrivere bruker: Si det én gang, si det én gang til, og forandre det den tredje gangen. Da får du både gjenkjennelse og overraskelse.`,
    { f: F.kurve("G4 G4:.5 A4:.5 B4 G4 E4 G4 E4:2 G4 G4:.5 A4:.5 B4 G4 A4 G4 F#4:2", { b: 600, h: 110, alt: "Kurve over de fire første taktene i verset: samme form i takt 1 og 3, ulik avslutning i takt 2 og 4" }), t: "De fire første taktene i verset tegnet som en linje. Takt 1 og 3 er like. Takt 2 og 4 er to ulike svar." },
`### Fraser: melodien puster

Melodier er delt i **fraser**, omtrent like lange som et åndedrag. Slutter frasen på trinn 1, føles den ferdig. Slutter den på trinn 2 eller 5, er det som et spørsmål. To fraser på fire takter, først spørsmålet og så svaret, er noe av det vanligste som finnes, fra Mozart til i går.

Mozart er forresten et godt sted å se det. «Eine kleine Nachtmusik» åpner med en frase som klatrer i tonene til G-dur, og et svar som klatrer ned i tonene til D7.`,
    sang("nachtmusik", { om: "Dette er begynnelsen. Følg akkordene: G hjemme, D7 som vil videre. Klapp rytmen i de to første taktene. Finner du den igjen i takt 3 og 4?" }),
    { eks: "Er de fire første taktene hos Mozart ett motiv eller to?", los: ["Se på rytmen i takt 1 og 2: lang, pause, kort, lang, pause, kort, og så en kjede av korte toner.", "Takt 3 og 4 har **nøyaktig samme rytme**. Tonene er andre: De følger D7 i stedet for G, og kjeden går nedover.", "Det er altså ett motiv som er brukt to ganger. Rytmen er beholdt, og tonene er byttet. Lytteren hører at det hører sammen, også uten å vite hvorfor."] },
`### Trinn og sprang

En melodi kan gå **trinnvis**, til naboen i skalaen, eller gjøre et **sprang** forbi én eller flere toner. Trinn er lette å synge og får melodien til å flyte. Sprang vekker folk. De fleste gode melodier har mange trinn og noen få, godt plasserte sprang.

Etter et stort sprang vil øret gjerne ha tilbake det som ble hoppet over. Derfor snur melodien ofte og går motsatt vei. Hør på refrenget i 1C: Mellom takt 2 og 3 springer det en kvint, fra A opp til E. Etterpå går det nedover igjen, til H.

### Ett motiv kan bære en hel symfoni

Den mest berømte åpningen i musikkhistorien er fire toner. Tre korte og én lang.`,
    { f: F.hor({ n: "r:.5 G4:.5 G4:.5 G4:.5 | Eb4:2 | r:.5 F4:.5 F4:.5 F4:.5 | D4:2", i: "fiolin", bpm: 100 }, { takt: "2/4", toneart: -3, b: 520, navn: true, alt: "Åpningen av Beethovens femte symfoni: tre korte G og en lang Ess, tre korte F og en lang D" }), t: "Ludwig van Beethoven: åpningen av symfoni nr. 5 (1808). De fire neste tonene er motivet ett trinn lavere, altså en sekvens. Rytmen dukker opp igjen gjennom hele symfonien." },
`### Toppunktet

En melodi har som regel én høyeste tone som betyr noe. Den kalles **toppunktet**. Kommer den for tidlig, har du ingenting igjen. Kommer den fem ganger, er den ikke lenger et toppunkt. I refrenget til «Kvart over» er toppen E, og den ligger i takt 3, rett over ordet *kvart*. Verset kommer aldri høyere enn H. Det er ikke tilfeldig: Refrenget skulle ha noe å løfte seg til.

### Hooken

Den delen av låta som folk går og nynner på dagen etter, heter en **hook**, altså en krok. Den er

- kort nok til å huskes etter én gang
- rytmisk tydelig
- plassert der alle legger merke til den, gjerne på det første ordet i refrenget
- gjentatt.

En hook trenger ikke være sunget. Et bassriff, et plystresignal eller åtte klokker over et torg kan gjøre den samme jobben.`,
    { eks: "Bygg åtte takter av ett motiv på to takter. Planen er A – A – B – A.", f: F.hor("E4 G4:.5 G4:.5 A4 G4 | E4:2 D4:2 | E4 G4:.5 G4:.5 A4 G4 | E4:2 G4:2 | F4 A4:.5 A4:.5 B4 A4 | C5:2 B4:2 | E4 G4:.5 G4:.5 A4 G4 | D4:2 C4:2", { takt: "4/4", b: 620, alt: "Åtte takter i C-dur. Motivet på to takter kommer tre ganger med ulik slutt, og en sekvens i takt 5 og 6" }), los: ["**A, takt 1–2:** Motivet er E – G – G – A – G. Slutt på D, trinn 2. Det høres ut som et spørsmål.", "**A, takt 3–4:** Gjenta motivet uten å endre noe. Bytt bare den siste tonen, så frasen ender på G, trinn 5. Fortsatt åpent.", "**B, takt 5–6:** Flytt motivet ett trinn opp (sekvens): F – A – A – H – A. La det fortsette til toppunktet C, som du ikke har brukt før.", "**A, takt 7–8:** Tilbake til motivet. Nå må frasen lande, så de to siste tonene blir D – C.", "Tell etter: Du fant på fem toner. Resten er gjentakelse, flytting og tre ulike slutter."] },
    { feil: "En god melodi har noe nytt i hver takt.", rett: "Da finnes det ingenting å kjenne igjen. Bygg på ett motiv, og endre én ting om gangen: enten rytmen eller tonene." },
    { tenk: "Signalet i Sundvær begynner med en lang B og slutter med en kort F. Tonearten er B-dur. Hvilke trinn er det, og hvordan virker slutten?", svar: "Trinn 1 og trinn 5. Det begynner hjemme og slutter åpent, som et spørsmål. De fleste melodier gjør det motsatt." },
    { gjor: "Velg tre toner og en rytme på to slag. Skriv motivet på linja øverst, og lag en melodi på fire takter av det: gjentakelse i takt 2, sekvens i takt 3 og en avslutning i takt 4. Syng den. Endre takt 4 slik at melodien først spør og så svarer.", navn: "Fire takter av tre toner", f: F.noter("G4 G4 G4 G4 | G4 G4 G4 G4 | G4 G4 G4 G4 | G4 G4 G4 G4", { takt: "4/4", b: 620, tom: true, alt: "Fire tomme takter i 4/4 til å skrive en melodi i" }) },
    { snakk: "Nynn hver deres hook som sitter fast akkurat nå, uten å si hva den er fra. Hva har de felles: lengden, rytmen, antall ulike toner? Hvem kan synge sin etter å ha hørt den bare én gang?" }
  ], oppg: [
    O(1, "Hva er forskjellen på et motiv og en frase?", "Et motiv er en kort idé på noen få toner. En frase er en hel musikalsk setning, og den kan være bygd av flere motiver."),
    O(1, "Hva heter det når et motiv gjentas ett trinn høyere?", "Sekvens."),
    O(2, "Motivet er C – D – E – C. Skriv det som sekvens ett trinn opp i C-dur.", "D – E – F – D."),
    O(2, "En frase i G-dur slutter på D. Høres den ut som et spørsmål eller et svar? Begrunn.", "Som et spørsmål. D er trinn 5 i G-dur, og den føles ikke som hjemme."),
    O(2, "Trinn eller sprang: C–D, D–G, G–F, F–A?", "C–D og G–F er trinn. D–G (en kvart) og F–A (en ters) er sprang."),
    O(3, "Skriv omvendingen av E – G – F – C i C-dur. Tell trinn, og begynn på samme tone.", "E – C – D – G. Motivet går to trinn opp, ett ned og tre ned. Omvendingen går to ned, ett opp og tre opp.", { linjer: 2 }),
    O(3, "Et motiv varer to slag: to åttedeler og en fjerdedel. Hvor lenge varer det etter forstørring til det dobbelte, og hvilke noteverdier får det?", "Fire slag: to fjerdedeler og en halvnote."),
    O(4, "Se på refrenget til «Kvart over» i 1C. Finn toppunktet, og forklar hvorfor det kan være lurt at det ligger der og ikke i første takt.", "Toppunktet er E i takt 3, på «Kvart». Ligger det i første takt, er det ingenting å stige mot. Her går melodien fra D ned til A og så opp til E, og det andre «Kvart over» blir sterkere enn det første.", { linjer: 5 }),
    O(5, "En melodi på åtte takter bruker det samme motivet uforandret i alle taktene. En annen har åtte ulike motiver. Forklar hvorfor begge har et problem, og lag en plan med bokstaver (som A A B A) som løser det. Si hva du gjør i takt 4 og 8.", "Den første gir gjenkjennelse, men ingen forventning. Den andre gir ingenting å huske. En plan kan være A A' B A' der A er motivet på to takter, A' har samme begynnelse og ny slutt, og B er en sekvens eller omvending. Takt 4 bør slutte åpent (trinn 2 eller 5) og takt 8 på trinn 1.", { linjer: 7 })
  ] },

  { navn: "Skriv en låt", ferd: ["mu9-laatskriving"], km: "KM13737 KM13738", antall: [1, 0, 0, 1, 1], inn: [
`Det første utkastet til «Kvart over» sto på baksiden av en bussbillett: *Jeg venter og venter og det er så kjedelig.* Det er sant, og det er en dårlig linje. Den tolvte var bedre.

Nesten alle låtskrivere arbeider slik. De skriver mye, tar vare på lite og retter resten. Det finnes ingen fast rekkefølge. Du kan begynne med en akkordrekke, et riff, en tittel eller en beat. Men før eller siden må du svare på ett spørsmål.

### Hva handler låta om, i én setning?

Bandet skrev: *Jeg venter på en som er sen, og tida går likevel.* Den setningen ble ikke med i teksten, men den bestemte hva som fikk være med. Ofte er setningen selve refrenget.

### Vis, ikke si

Sammenlign to linjer om det samme:

- *Jeg er så ensom når du ikke er her.*
- *Lyset i kiosken slokner nå.*

Den første forteller lytterne hva de skal føle. Den andre viser et torg der det blir mørkt, og så gjør de resten. Konkrete ting virker nesten alltid bedre enn store ord: en buss, et brød, et lyskryss.`,
    { eks: "Gjør «Jeg savner sommeren» om til en linje som viser det.", los: ["Spør hva man kan **se, høre eller lukte**: et badehåndkle, solkrem, stille skolegård, sand.", "Velg én ting som ikke burde være der nå: *Det ligger ennå sand i skolesekken.*", "Prøv linja høyt. Ordet *savner* er borte, men følelsen er der. Behold den."] },
`### Stavelser og trykk

Skal to vers gå på samme melodi, må linjene passe til de samme tonene. Tell **stavelser**, og sjekk at de tunge stavelsene havner på tunge slag. I 4/4 er slag 1 og 3 tyngst. Si linja høyt og klapp pulsen. Da hører du hvor trykket ligger.`,
    { f: fig(640, 156, R(0, 0, 640, 156, PAPIR, 12, 1.6) + [["TOR", 1], ["get", 0], ["er", 0], ["TOMT", 1], ["når", 0], ["KLOK", 1], ["ka", 0], ["SLÅR", 1]].map(([t, k], i) => { const x = [46, 112, 156, 206, 278, 356, 432, 512][i]; return C(x, 62, k ? 15 : 8, k ? ROD : "#fff", 2) + TX(x, 106, t, { s: k ? 21 : 19, v: k ? 800 : 500 }); }).join("") + TX(46, 32, "1", { s: 18 }) + TX(206, 32, "3", { s: 18 }) + TX(356, 32, "1", { s: 18 }) + TX(512, 32, "3", { s: 18 }) + TX(320, 142, "Åtte stavelser, fire trykk. Alle de åtte linjene i versene er bygd slik.", { s: 18, v: 500 }), "Linja «Torget er tomt når klokka slår» med åtte stavelser. Tor, tomt, klok og slår har trykk og ligger på slag 1 og 3"), t: "De tunge stavelsene faller på slag 1 og 3 i to takter." },
    { feil: "Bare antallet stavelser er likt, kan linjene byttes ut med hverandre.", rett: "Trykket må også stemme. «Gitaren min er stemt og klar» har åtte stavelser, men første stavelse er svak. På melodien til verset blir det «GI-taren», og det høres feil ut." },
`### Rim

Rimmønsteret skrives med bokstaver. Linjer som rimer, får samme bokstav.

- **AABB**, parrim: linjene rimer to og to. Lett og raskt, fint i barnesanger og humor.
- **ABAB**, kryssrim: annenhver linje. Litt lenger mellom rimene gir mer spenning.
- **ABCB**: bare linje 2 og 4 rimer. Vanlig i folkeviser og pop, fordi det gir deg størst frihet.
- **ABBA**, omsluttende rim: Det ytterste paret holder rundt det innerste.

Du trenger ikke fullrim som *slår* og *går*. **Halvrim** er ord der vokalen er lik, men ikke konsonantene: *sen* og *igjen*, *brød* og *rødt*. Halvrim høres ofte mindre tilgjort ut. Det verste rimet er det som tvinger deg til å skrive noe du ikke mener.`,
    { gjor: "Sett klokka på ti minutter. Skriv tittelen øverst, og skriv så så mange linjer du rekker uten å stryke noe. Dårlige linjer teller også. Når tida er ute, streker du under de tre beste og bygger et vers på fire linjer av dem. Tell stavelser. Syng verset på akkordene Em – C – G – D.", navn: "Ti minutter uten viskelær" },
`### Fra tekst til melodi

Har du en linje og en akkordrekke, har du nesten en melodi. Du trenger ikke vente på at den skal komme til deg.`,
    { eks: "Finn en egen melodi til «Lyset i kiosken slokner nå» på akkordene Em og C.", f: F.hor("B4 G4:.5 G4:.5 E4 G4 | C5 B4 G4:2", { takt: "4/4", toneart: 1, b: 520, akk: ["Em", "", "", "", "", "C"], tekst: "Ly-set i kios-ken slok-ner nå", alt: "To takter i G-dur over akkordene Em og C med teksten Lyset i kiosken slokner nå" }), los: ["Snakk linja i takt, og merk trykket: **LY**-set i **KIOS**-ken **SLOK**-ner **NÅ**. Fire tunge stavelser på fire tunge slag.", "Gi de tunge stavelsene toner fra akkorden. Em har E, G og H, så *Ly* får H og *kios* får E. C har C, E og G, så *slok* får C og *nå* får G.", "Fyll inn de lette stavelsene med toner i nærheten. H på *ner* er ikke med i C, men den er bare på vei fra C til G.", "Syng det tre ganger, og endre det du ikke får til å sitte. Kan du ikke synge det, kan ingen andre det heller."] },
`### Delene

**Verset** forteller. Melodien er lik hver gang, og teksten er ny. **Refrenget** samler. Tekst og melodi er like hver gang, og tittelen står nesten alltid der. **Broen** kommer én gang, sent i låta, og gir noe helt nytt: andre akkorder, et annet blikk eller et spørsmål.

Her er hele låta. Verset ligger lavt og har akkorden Em som utgangspunkt. Refrenget begynner på G og ligger høyere.`,
    { les: "Kvart over", av: "Laget til Skolen. Tekst og musikk kan brukes og forandres fritt.", tekst: "**Vers.** Syng det nesten som om du snakker.", f: laatNoter("vers") + `<div class="sangtekst"><p class="sa-v"><b>2.</b> Lyset i kiosken slokner nå,<br>måkene deler siste brød.<br>Himmelen skifter, svart til blå,<br>lyskrysset blinker gult til rødt.</p></div>` },
    { les: "Refreng", tekst: "Kommer etter hvert vers, og én gang til etter broen. Er E for høy, kan hele låta settes ned to halvtoner, til F-dur.", f: laatNoter("refr", 0, { b: 760 }) },
    { les: "Bro og signal", tekst: "Broen stiller spørsmålet. Så svarer klokkene, helt alene, flyttet ned til låtas toneart.", f: laatNoter("bro") + laatNoter("signal", 0, { b: 520 }) },
    { tenk: "Hvilke rimmønstre har første vers og refrenget? Finn også ett halvrim.", svar: "Verset er ABAB: slår – går, sen – igjen. Refrenget er ABCB: Bare vei og meg rimer. Halvrim er sen – igjen (og brød – rødt i vers 2)." },
`### Fra bussbillett til demo

Slik ble låta til, uke for uke. Rekkefølgen kan være en annen for deg, men alle stegene må være med før låta er ferdig.

1. **Samle.** Tittel, setningen låta handler om, og alle løse linjer. Ingenting strykes.
2. **Finn refrenget.** Det er målet for resten, så det bør komme tidlig.
3. **Skriv første vers.** Det skal gjøre refrenget nødvendig.
4. **Skriv andre vers.** Nytt sted, ny tid eller ny vinkel, ellers står fortellingen stille.
5. **Prøv en bro.** Trenger ikke låta den, så la den være.
6. **Rett.** Bytt én linje om gangen, og syng hele verset hver gang.
7. **Ta opp en demo.** Telefonen på bordet, ett instrument og stemmen. En **demo** er en skisse i lyd. Den skal vise låta, ikke imponere.

Legg opptaket bort til dagen etter. Hør det én gang uten å stoppe, og skriv ned hvor du begynte å tenke på noe annet. Der ligger neste arbeidsøkt.`,
    { eks: "Hvordan ble «Jeg venter og venter og det er så kjedelig» til en linje som kunne synges?", los: ["Tell: Linja har tretten stavelser. Melodien har plass til åtte.", "Se etter vurderinger. *Kjedelig* forteller hva vi skal mene. Hva kan man **se** på en holdeplass når bussen er gått?", "Utkast: *Siste bussen har akkurat gått.* Bedre bilde, men ni stavelser, og trykket faller på *har*.", "Ny runde: *Bussen er kjørt, og du er sen.* Åtte stavelser, og trykk på *Buss*, *kjørt*, *du* og *sen*. Den siste stavelsen gir halvrim til *igjen*.", "Linja sier heller ikke at noen er lei seg. Det trenger den ikke."] },
`### Avtal hvem som eier hva

Skriver dere sammen, bør dere bli enige om fordelingen mens alle fortsatt husker hva som skjedde. Den enkleste avtalen er at alle får like mye, uansett hvem som fant på hvilken linje. Bandet gjorde det slik. De skrev det på et ark med dato og fire underskrifter, og det tok tre minutter. Hvorfor det kan være verdt mer enn tre minutter, ser vi på i 3C og 6C.`,
    { snakk: "Bytt vers med en annen. Si først hvilket bilde du så da du leste. Foreslå så **ett** ord som kan byttes, ikke fem. Den som har skrevet, bestemmer." }
  ], oppg: [
    O(1, "Hvilken del av en låt har samme melodi hver gang, men ny tekst?", "Verset."),
    O(1, "Hva heter rimmønsteret der bare linje 2 og 4 rimer?", "ABCB."),
    O(2, "Er dette fullrim eller halvrim: natt – tatt, lys – syn, venn – penn, håp – båt?", "natt – tatt og venn – penn er fullrim. lys – syn og håp – båt er halvrim: Vokalen er lik, men ikke konsonanten etter."),
    O(2, "Tell stavelsene: «Himmelen skifter, svart til blå.»", "Åtte: Him-mel-en skif-ter svart til blå."),
    O(2, "Hva er en demo, og hvorfor bør den lages før låta arrangeres?", "En enkel skisse i lyd, ofte bare stemme og ett instrument. Virker ikke låta der, hjelper det ikke med flere instrumenter."),
    O(3, "Bytt ut «Jeg var så redd» med en linje som viser det i stedet. Linja skal ha mellom seks og ni stavelser.", "Mange svar er gode, for eksempel «Jeg telte låsene én gang til» (ni stavelser). Kontroller at linja har noe man kan se eller høre, og at ordet redd ikke er med.", { linjer: 3 }),
    O(3, "Skriv en ny fjerdelinje til første vers som passer på melodien og rimer (gjerne halvrim) på «sen».", "Linja må ha åtte stavelser med trykk på 1, 4, 6 og 8, for eksempel «kvelden er kald, og jeg er én». Halvrim på e holder.", { linjer: 2 }),
    O(4, "Samira foreslo «Klokkene ringer hvert kvarter» som åpning. Hva er feil med innholdet, og passer linja på melodien?", "Innholdet stemmer ikke, for signalet spilles bare hver hele time. Rytmisk passer den: åtte stavelser med trykk på Klok, rin, hvert (svakere) og ter. En linje kan altså sitte på melodien og likevel være feil.", { linjer: 4 }),
    O(5, "Skriv et tredje vers til «Kvart over» der personen de venter på, endelig kommer. Hold på åtte stavelser per linje og ABAB. Skriv etterpå tre setninger om valgene dine: Hva viste du, og hva lot du være å si?", "Vurder verset etter kravene: fire linjer, åtte stavelser, trykk på 1, 4, 6 og 8, rim eller halvrim i ABAB. Begrunnelsen bør peke på et konkret bilde og på noe som er utelatt med vilje.", { linjer: 9 })
  ] },

  { navn: "Arrangement", ferd: ["mu9-arrangement"], km: "KM13737 KM13734", antall: [0, 1, 1, 0, 1], inn: [
`Første gang bandet spilte låta fra begynnelse til slutt, spilte alle hele tiden. Det var tre minutter med akkurat like mye lyd. «Når kommer refrenget?» spurte Solveig Moe, musikklæreren deres. Det hadde vært der to ganger.

Et **arrangement** er planen for hvem som spiller hva, og når. Melodien og akkordene kan være ferdige, og likevel er halve jobben igjen.

### Tre oppgaver

Nesten alle lag i en låt gjør én av tre ting:

- **Melodi:** det du nynner på.
- **Harmoni:** akkorder som gir farge og retning.
- **Rytme og grunn:** bass og trommer, det foten følger.

Har to instrumenter nøyaktig samme oppgave, er det ene som regel overflødig. Har en oppgave ingen, merkes det med en gang.`,
    { f: lagkart(["Intro", "Vers", "Refr.", "Vers", "Refr.", "Bro", "Sign.", "Refr."], [["Klokker", "x-----x-", GUL], ["Sang", "-xxxxx-x", ROD], ["Gitar", "-xxxx--x", BLA], ["Bass", "--xxx--x", TURKIS], ["Trommer", "--xox--x", GRONN], ["Kor", "-------x", LILLA]]), t: "Planen til «Kvart over», uten de to taktene helt til slutt. Bleke felt er tynt spill, bare hi-hat. Broen er nesten naken, og derfor virker det siste refrenget størst." },
`### Tetthet

**Tettheten** er hvor mange lag som klinger samtidig. Se på planen: to lag i første vers, fire i refrenget. Første gang refrenget kommer, er det altså dobbelt så mange. Forskjellen føles stor fordi verset er lite. Det finnes ikke noe refreng som er stort i seg selv.

I det siste refrenget har bandet lagt til koret. Hvert refreng bør få **én ny ting**, ellers kunne det like gjerne vært en kopi.`,
`### Leie

**Leiet** er hvor høyt eller lavt et lag ligger. To lag i samme leie krangler om plassen, og da hører du ingen av dem ordentlig. Ebba spilte først tette akkorder langt nede på keyboardet, midt oppå bassen. Resultatet kalles gjerne grøt.

En enkel fordeling: Bassen har bunnen for seg selv. Stemmen har midten. Akkordene ligger rundt stemmen, ikke oppå. Noe lyst, som klokker eller høye gitartoner, kan ligge på toppen. Dypt nede skal tonene ligge langt fra hverandre, høyt oppe kan de ligge tett.`,
    { f: fig(640, 232, R(0, 0, 640, 232, PAPIR, 12, 1.6) + [["Klokker, høye gitartoner", 30, GUL, 330, 280], ["Sang", 74, ROD, 170, 400], ["Gitar, keyboard", 118, BLA, 110, 470], ["Bass", 176, TURKIS, 60, 540]].map(([t, y, f, x, b]) => R(x - 20, y - 14, b * .86, 36, f, 18, 1.8) + TX(x - 20 + b * .43, y + 11, t, { s: 19, f: f === GUL ? S : "#fff" })).join("") + pil(26, 206, 26, 22, S, 3) + TX(40, 30, "lyst", { s: 18, a: "start" }) + TX(40, 218, "mørkt", { s: 18, a: "start" }), "Fire lag plassert etter leie: bass nederst, gitar og keyboard over, så sang, og klokker øverst"), t: "Hvert lag har sitt eget område. Pilen viser fra mørkt til lyst." },
    { rad: [{ f: F.hor({ n: "G2+B2+D3:4", i: "piano" }, { takt: "4/4", nokkel: "f", b: 250, navn: true, alt: "G-dur tett samlet dypt nede: G, H og D" }), t: "**Tett:** G-dur dypt nede. Tonene slåss om plassen." }, { f: F.hor({ n: "G2+D3+B3:4", i: "piano" }, { takt: "4/4", nokkel: "f", b: 250, navn: true, alt: "G-dur spredt: G, D og en høyere H" }), t: "**Spredt:** De samme tre tonene, men tersen er flyttet opp. Nå er det klart." }] },
`### Stillhet er også et lag

Rett før det siste refrenget er det bare klokker igjen, og de dør ut i et halvt slag med ingenting. Øvingslokalet syntes det var flaut. På konserten var det der folk løftet hodet. En pause koster ingen toner, og den gjør det neste som kommer, sterkere.`,
`### Motstemme

En **motstemme** er en egen melodi som svarer når hovedmelodien hviler. Den bør ha lange toner der melodien har korte, og bevege seg der melodien står stille. Finner du ikke på noe, så bruk en bit av hovedmelodien. Bandet lot gitaren svare med G – A – H, de tre første tonene i signalet. Hele melodien i verset er bygd av dem.`,
`### Andrestemme

Koret i det siste refrenget synger ikke melodien. Det synger en **andrestemme**: samme rytme og samme ord, men andre toner. Den enkleste ligger en ters under hele veien.`,
    { eks: "Lag en andrestemme til de to første taktene i refrenget.", f: F.hor("B4+D5 B4+D5 G4+B4 G4+B4 | F#4+A4 F#4+A4 G4+B4 F#4+A4", { takt: "4/4", toneart: 1, b: 520, akk: ["G", "", "", "", "D"], alt: "To takter av refrenget med en andrestemme en ters under melodien" }), los: ["Melodien er D – D – H – H og A – A – H – A. Tell to trinn ned i G-dur-skalaen fra hver tone.", "D gir H, H gir G, og A gir Fiss. Bruk alltid skalaen, så blir noen terser store og andre små av seg selv.", "Sjekk mot akkordene. H og G er med i G. Fiss er med i D. Bra.", "Ligger en andrestemme på en tone som skurrer mot akkorden på et tungt slag, bytter du den med nærmeste akkordtone. Regelen om ters er en start, ikke en lov."] },
`### Skriv for dem som skal spille

Alle instrumenter har grenser: hvor høyt og lavt de når, og hva som ligger godt. En fløyte når ikke ned til bassens toner. En trompetist må puste. En stemme på femten år har sjelden to oktaver. Spør den som skal spille: «Går dette an?»

Noen instrumenter **transponerer**. En klarinett i B klinger en hel tone lavere enn det som står i notene. Skal den spille G, må du skrive A. Det finnes gode historiske grunner til dette, og de er ingen trøst første gang du glemmer det.`,
    { eks: "Første vers skal ha sang og gitar. Hvordan kan andre vers bli annerledes uten at det blir like stort som refrenget?", los: ["Refrenget har fire lag. Andre vers bør derfor ha høyst fire, og de bør spille mindre.", "Bassen kan være med, men med lange toner. Trommene kan nøye seg med hi-hat.", "Da har verset fått ny energi, men skarptromma mangler fortsatt. Når den kommer i refrenget, merkes det.", "Slik står det i planen: Trommene er bleke i andre vers."] },
    { feil: "Mangler det noe, må vi legge på et lag.", rett: "Prøv først å ta bort noe foran stedet som virker svakt. En takt uten bass og trommer gjør neste takt større, og det koster ingenting." },
    sang("kjoere_vatten", { b: 740, om: "Denne folkevisa fra Romerike har bare ett vers, så skal den vare, må den synges flere ganger. Da er arrangementet det eneste som kan skille dem. Lag tre runder: én helt uten komp, én med lange akkorder og én med en motstemme. Bestem hvilken som skal være størst, og hvorfor akkurat den." }),
    { gjor: "Tegn av rutenettet, og lag en plan for din egen låt. Velg seks lag og sju deler. Regel: Første vers skal ha høyst to lag, og ingen deler etter hverandre skal ha nøyaktig de samme lagene.", navn: "Arrangementsplan", f: lagkart(["Intro", "Vers", "Refr.", "Vers", "Refr.", "Bro", "Refr."], [["", "-------", GUL], ["", "-------", GUL], ["", "-------", GUL], ["", "-------", GUL], ["", "-------", GUL], ["", "-------", GUL]], { alt: "Tomt rutenett med sju deler bortover og plass til seks lag nedover" }) },
`### Esken

Mens de andre øvde, var Ebba oppe i klokketårnet. Birger Aune er klokkenist og har hatt nøkkelen siden 1996. Han hadde aldri lurt på hvem som laget signalet. «Det er jo bare signalet», sa han. Men han fant en eske av papp bakerst i skapet.`,
    { f: fig(640, 220, R(0, 0, 640, 220, "#efe6d4", 12, 1.6) + G(60, 26, 1, R(0, 0, 520, 168, "#b98d5c", 6, 2.6) + R(12, 12, 496, 144, "#c89d6b", 4, 1.6) + R(56, 34, 250, 100, "#fbf4e2", 3, 1.8) + TX(181, 66, "TIMESIGNAL", { s: 24, serif: true }) + TX(181, 95, "A. Strand", { s: 22, serif: true, v: 500 }) + TX(181, 122, "1. oktober 1952", { s: 18, serif: true, v: 500 }) + R(332, 34, 150, 100, "#fbf4e2", 3, 1.8) + strek([58, 70, 82, 94, 106].map(y => `M342 ${y}H472`).join(""), S, 1.4) + strek("M392 46v22M400 44v22M386 56l20 -5M386 63l20 -5", S, 2.4) + TX(362, 100, "𝄞", { s: 1 }) + `<path d="M412 60q28 8 56 34" stroke="#c9b48c" stroke-width="22" fill="none" opacity=".75" stroke-linecap="round"/>`), "En gammel pappeske. På lokket står det Timesignal, A. Strand, 1. oktober 1952. Ved siden av er en notelinje med ett kryss på den øverste linja, og resten er en vannflekk"), t: "Lokket på esken. Ved siden av teksten er det tegnet en notelinje. En vannflekk har tatt alt unntatt fortegnet: ett kryss, på den øverste linja." },
`I esken lå en tykk rull med papir. Den ville Birger ikke låne bort før han hadde spurt noen.

«A. Strand», sa Malik. «Alf Strands vei. Han dirigerte byorkesteret. Da er vi ferdige.»

«Hvorfor står det ett kryss?» sa Ebba. «Vi skrev det ned med to b-er.»`,
    { tenk: "Hvilken durtoneart har ett fast kryss? Hvor langt er det derfra til tonearten signalet klinger i?", svar: "G-dur. Signalet klinger i B-dur, og det er tre halvtoner høyere (en liten ters)." }
  ], oppg: [
    O(1, "Hvilke tre oppgaver kan et lag i et arrangement ha?", "Melodi, harmoni, eller rytme og grunn."),
    O(1, "Se på planen til «Kvart over». Hvilke lag er med i broen?", "Bare sangen."),
    O(2, "Hva er en motstemme?", "En egen melodi som svarer eller går mot hovedmelodien, gjerne når den hviler."),
    O(2, "Hvorfor bør bassen vanligvis ha det dypeste leiet for seg selv?", "Fordi flere lag dypt nede flyter sammen til grøt. Da hører vi verken grunntonen eller rytmen tydelig."),
    O(2, "Melodien er E – D – C i C-dur. Skriv en andrestemme en ters under.", "C – H – A."),
    O(3, "En klarinett i B skal spille tonene D – E – G slik at de klinger riktig. Hvilke toner må stå i notene?", "E – Fiss – A. Notene må stå en hel tone høyere enn det skal klinge."),
    O(3, "Et vers har fem lag, og refrenget har fem lag. Foreslå to forandringer som gjør refrenget større uten å legge til noe der.", "Ta bort to–tre lag i verset, eller la noen spille lange toner eller svakere der. En kort pause før refrenget virker også.", { linjer: 3 }),
    O(4, "Tell lagene i hver del av planen til «Kvart over». Hvor er spranget størst, og hva tror du bandet ville oppnå?", "Intro 1, vers 2, refreng 4, vers 4 (med tynne trommer), refreng 4, bro 1, signal 1, refreng 5. Spranget er størst fra signalet til det siste refrenget: fra ett lag til fem. Det gjør slutten til høydepunktet, selv om melodien er den samme.", { linjer: 5 }),
    O(5, "Lag to arrangementer av «Å kjøre vatten og kjøre ved» for de samme fire musikerne: ett som skal være i en begravelse, og ett som skal åpne en konsert utendørs. Beskriv lag, leie, tempo og tetthet i begge, og begrunn hvert valg med hvor det skal spilles.", "Et godt svar har konkrete og ulike valg, for eksempel lavt leie, lange toner og få lag i begravelsen, og høyere leie, tydelig puls og flere lag ute, der svake lyder forsvinner i vinden. Begrunnelsen må knytte valgene til stedet og stemningen.", { linjer: 9 })
  ] }
  ], sam: ["Romertall sier hva en akkord gjør. Tonika (I) er hjemme, subdominanten (IV) drar bort, og dominanten (V) vil hjem.", "I kvintsirkelen er naboer i slekt. Ett hakk med klokka gir ett kryss til. Dur og parallellmoll har samme fortegn.", "Norsk H er internasjonal B. Norsk B er internasjonal B♭.", "Et motiv kan gjentas, flyttes (sekvens), snus opp ned (omvending) og forstørres.", "Vis i stedet for å si, tell stavelser, og legg trykket på tunge slag.", "Kontrast er det viktigste i et arrangement. Et stort refreng trenger et lite vers.", "Spor i saken: «A. Strand», 1. oktober 1952 og ett kryss på lokket."] }
]; });
BOKER["musikk-9"].v = { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, LILLA, TURKIS, GRA, LYS, KOBBER, HAND, P, C, E, R, G, TX, strek, pil, fig, seri, id, flate, inn, O, sang, SIGNAL, SIG_G, akkOver, LAAT, TREK, BEAT, laatLyd, laatNoter, signalFig, raadhus, lydringer, trinnkart, kvint, lagkart };
}
