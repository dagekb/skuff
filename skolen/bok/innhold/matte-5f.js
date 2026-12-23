/* Matte 5, kapittel 10: sjanse, spill og data. Figurene og hjelperne ligger i matte-5.js. */
{
const { fr, bl, M, FR, O, TX, G, R, P, C, svg, BR, TB, stang, linje, kuler, terning, terninger, hjul, logg, rens, LAGET } = BOKER["matte-5"].hent();
const HV = "var(--kort)";
/* Kartet over landingsområdet: 20 like store ruter. S skog, J jorde, V vann */
const RUTER = ["SSSJS", "SVVJJ", "SSVJS", "SSSJJ"];
const terreng = (x0, y0, b, h) => RUTER.map((rad, j) => [...rad].map((q, i) => { const x = x0 + i * b, y = y0 + j * h, gran = (a, c, s) => `<path d="M${rd(x + a)} ${rd(y + c)}l${rd(7 * s)} ${rd(16 * s)}h${rd(-14 * s)}z" fill="#1f5b3a" stroke="#12331f" stroke-width="1.2" stroke-linejoin="round"/><path d="M${rd(x + a)} ${rd(y + c + 16 * s)}v${rd(4 * s)}" stroke="#4a2f1a" stroke-width="2"/>`, k = b / 78;
  return `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${{ S: "#7fb685", J: "#efd98a", V: "#7db9e8" }[q]}"/>` + (q === "S" ? [[14, 8], [36, 20], [58, 6], [22, 36], [50, 38], [70, 28]].map(([a, c]) => gran(a * k, c * k, k)).join("") : q === "J" ? [14, 27, 40, 53].map(c => `<path d="M${rd(x + 8 * k)} ${rd(y + c * k)}H${rd(x + b - 8 * k)}" stroke="#c9a94c" stroke-width="2.4" stroke-dasharray="7 5"/>`).join("") : [18, 34, 50].map((c, n) => `<path d="M${rd(x + (10 + n * 8) * k)} ${rd(y + c * k)}q${rd(7 * k)} ${rd(-6 * k)} ${rd(14 * k)} 0t${rd(14 * k)} 0" fill="none" stroke="#2f6fa8" stroke-width="2.2"/>`).join("")); }).join("")).join("") + Array.from({ length: 6 }, (_, i) => `<path d="M${rd(x0 + i * b)} ${y0}V${rd(y0 + 4 * h)}" stroke="#1d1a2f" stroke-width="2"/>`).join("") + Array.from({ length: 5 }, (_, j) => `<path d="M${x0} ${rd(y0 + j * h)}H${rd(x0 + 5 * b)}" stroke="#1d1a2f" stroke-width="2"/>`).join("");
const meiskart = () => svg(350, 226, terreng(5, 5, 68, 54), "Et kart delt i 20 like store ruter. 11 ruter er skog, 6 er jorde og 3 er vann.", 370);
const vaerbord = () => { const B = 640, H = 330;
  return svg(B, H, `<rect width="${B}" height="${H}" rx="12" fill="#a97b52"/><path d="M0 70H640M0 150H640M0 232H640M0 300H640" stroke="#93683f" stroke-width="2"/><g transform="rotate(-2 220 160)"><rect x="20" y="22" width="406" height="290" fill="#f7f3e6" stroke="#1d1a2f" stroke-width="2.6"/>${terreng(28, 32, 78, 66)}</g>
  <g transform="rotate(3 540 90)"><rect x="452" y="24" width="168" height="150" fill="#fff" stroke="#1d1a2f" stroke-width="2.4"/><path d="M452 52H620" stroke="#c9402f" stroke-width="2"/>${[70, 90, 110, 130, 150].map(y => `<path d="M460 ${y + 3}H612" stroke="#c7d3e6" stroke-width="1.4"/>`).join("")}${TX(462, 45, "Vind kl. 10 (m/s)", { s: 15, a: "start", f: "#1d1a2f", v: 800 })}${[["mandag", "4"], ["tirsdag", "3"], ["onsdag", "5"], ["torsdag", "12"], ["fredag", "6"]].map(([d, v], i) => TX(462, 70 + i * 20, d, { s: 15, a: "start", f: "#33405e" }) + TX(608, 70 + i * 20, v, { s: 16, a: "end", f: "#1d1a2f", v: 800 })).join("")}</g>
  <g transform="translate(556 262)"><path d="M-6 10h12l5 48h-22z" fill="#4a5068" stroke="#1d1a2f" stroke-width="2.4"/><g fill="#d8452f" stroke="#1d1a2f" stroke-width="2.4"><path d="M0 0L40 -14a12 12 0 1 0 -4 -18z"/><path d="M0 0L-34 -26a12 12 0 1 0 -16 14z"/><path d="M0 0L-4 24a11 11 0 1 0 14 4z"/></g><circle r="7" fill="#1d1a2f"/></g>${G(446, 226, 1, terning(5, 0, 0, 44))}${G(476, 270, 1, terning(2, 0, 0, 40))}`, "Et bord sett ovenfra. Et kart med 20 ruter: skog, jorder og vann. En lapp med vinden klokka 10 fra mandag til fredag: 4, 3, 5, 12 og 6 meter i sekundet. En vindmåler og to terninger.", 640); };
/* Summen av to terninger som rutenett. farge(sum) gir fargen */
const sumtabell = (farge = () => "") => { const s = 36; let u = ""; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) { const hode = !i || !j, t = hode ? (i || j ? i + j : "+") : i + j, f = hode ? "graa" : farge(i + j); u += R(4 + i * s, 4 + j * s, s, s, f || HV, { o: hode ? .35 : f ? .5 : 1, w: 1.6 }) + TX(4 + i * s + s / 2, 4 + j * s + 24, t, { s: 16, v: hode ? 800 : 600 }); } return svg(8 + 7 * s, 8 + 7 * s, u, "En tabell med summen av to terninger. 36 ruter, fra 1 pluss 1 til 6 pluss 6.", 270); };
/* Stolper som jevnes ut. verdier: høydene, snitt: rød strek */
const stolper = (v, { snitt, navn = "", b = 210, h = 150, f = "bla", maks = 220, topp = Math.max(...v), alt } = {}) => { const w = (b - 24) / v.length, k = (h - 44) / topp, Y = q => h - 20 - q * k; let u = F.linje(10, Y(0), b - 8, Y(0), { b: 2.6 }); v.forEach((q, i) => { for (let n = 0; n < Math.floor(q); n++) u += R(14 + i * w, Y(n + 1), w - 6, k, f, { o: .5, w: 1.6 }); u += TX(14 + i * w + (w - 6) / 2, h - 4, tall(q), { s: 15 }); }); if (snitt != null) u += F.linje(8, Y(snitt), b - 4, Y(snitt), { f: "rod", b: 3, stiplet: true }); return svg(b, h, u, alt || `Stolper med høydene ${v.join(", ")}${snitt != null ? ". En rød strek står ved " + tall(snitt) : ""}`, maks); };

BOKER["matte-5"].mer = [...(BOKER["matte-5"].mer || []), () => rens([
/* ==================== 10 SJANSE, SPILL OG DATA ==================== */
{ navn: "Sjanse, spill og data", f: vaerbord(),
  laer: ["Skrive sannsynligheten for noe som brøk, desimaltall eller prosent", "Finne ut om et spill er rettferdig", "Prøve mange ganger og sammenligne med det du regnet ut", "Finne gjennomsnitt og median, og vite når de lurer deg"],
  inn: [
    logg("Loggbok, 6 dager igjen", `Alt er klart. Nå kan vi bare vente, og det er verst.

Mei har delt kartet i 20 like store ruter. Et sted i en av dem kommer Fuglekongen ned i fallskjerm, men ingen vet hvilken. «Det bestemmer vinden,» sa Mei, «og vinden har ikke bestemt seg.»

Jeg spurte om vi ikke bare kunne håpe på et jorde. Mei så på kartet og telte. «Tretti prosent,» sa Mei. Jeg vet ikke om det var ment som trøst.`, "Skrevet av Johanne. Se kartet over."),
    `Noen ting kan du regne ut nøyaktig. Andre ting bestemmes av tilfeldigheter: en terning, et myntkast, vinden om seks dager. Du kan ikke vite hva som skjer. Men du kan regne ut hvor *sannsynlig* det er.`
  ],
  del: [
  { navn: "Hvor stor er sjansen?", ferd: ["m5-sjanse"], km: "KM13270", antall: 1, inn: [
    `Noe som aldri kan skje, har sannsynligheten **0**. Noe som helt sikkert skjer, har sannsynligheten **1**. Alt annet ligger et sted mellom:`,
    { f: (() => { const X = v => 40 + v * 400; let u = F.linje(X(0), 70, X(1), 70, { b: 3 }); [[0, "0", "umulig"], [.5, "½", "like sannsynlig som ikke"], [1, "1", "sikkert"]].forEach(([v, t, n]) => { u += F.linje(X(v), 60, X(v), 80, { b: 3 }) + (t === "½" ? BR(X(v), 104, [1, 2], { s: 16 }) : TX(X(v), 102, t, { s: 18 })) + TX(X(v), t === "½" ? 142 : 124, n, { s: 14, v: 500 }); }); [[1 / 6, "sekser på terningen"], [.5, "krone på mynten"]].forEach(([v, t], i) => { u += C(X(v), 70, 7, ["rod", "bla"][i]) + TX(X(v), 46, t, { s: 14, f: ["rod", "bla"][i] }); }); u += C(X(.99), 70, 7, "gronn") + TX(X(.99) - 24, 46, "regn i Bergen i år", { s: 14, f: "gronn" }); return svg(500, 150, u, "En linje fra 0, umulig, til 1, sikkert. En sekser på terningen ligger ved en sjettedel, krone på mynten ved en halv, og regn i Bergen i løpet av et år nesten helt på 1.", 480); })() },
    `### Tell dem du ønsker deg

Kast en terning. Den kan lande på seks måter, og vi kaller hver av dem et **utfall**. Terningen er like tung overalt, så alle utfallene er like sannsynlige. Hva er sannsynligheten for minst 5?`,
    { f: (() => { let u = ""; [1, 2, 3, 4, 5, 6].forEach((n, i) => { u += (n > 4 ? R(2 + i * 62, 2, 58, 58, "gul", { o: .7, r: 10 }) : "") + G(9 + i * 62, 9, 1, terning(n, 0, 0, 44)); }); return svg(376, 62, u, "Terninger med 1, 2, 3, 4, 5 og 6. 5 og 6 er markert.", 380); })(), t: "To utfall passer. Seks er mulige." },
    { regel: `Når alle utfallene er like sannsynlige:

$$\\text{sannsynlighet}=\\frac{\\text{utfallene du ønsker}}{\\text{alle mulige utfall}}$$

Minst 5 på terningen: ${M("\\frac{2}{6}=\\frac{1}{3}")}`, navn: "Ønskede over mulige" },
    { eks: "I en pose ligger 3 røde, 5 blå og 2 grønne kuler. Hva er sannsynligheten for å trekke en blå?", f: kuler([[3, "rod"], [5, "bla"], [2, "gronn"]], { kol: 10, r: 14, alt: "Ti kuler: 3 røde, 5 blå og 2 grønne" }), los: ["Alle mulige: 3 + 5 + 2 = 10 kuler.", "Ønskede: 5.", `Sannsynligheten er ${M("\\frac{5}{10}=\\frac{1}{2}")}, altså 0,5 eller 50 %.`, `Hva med *ikke* grønn? Da er 8 av 10 kuler bra: ${fr(8, 10)}, 80 %.`] },
    { feil: `«3 røde og 5 blå. Sjansen for rød er ${fr(3, 5)}.»`, rett: `De røde kulene er også i posen, og de kan også bli trukket. Nevneren er **alle** kulene: 3 + 5 = 8. Sannsynligheten er ${fr(3, 8)}.` },
    { feil: "«Enten lander Fuglekongen i vann, eller så gjør den det ikke. To muligheter. Da er det 50 % sjanse.»", rett: "Ja, det er to muligheter, men de er ikke **like sannsynlige**. Med samme tankegang er det 50 % sjanse for at du finner en flodhest i kjøleskapet. Du må dele opp i utfall som er like sannsynlige, som Meis ruter." },
    { eks: "Kartet til Mei har 20 ruter. Regn med at alle er like sannsynlige. Hva er sannsynligheten for skog, jorde og vann?", f: meiskart(), los: ["Tell rutene: 11 skog, 6 jorde (gule) og 3 vann. 11 + 6 + 3 = 20. Bra.", `Skog: ${M("\\frac{11}{20}=\\frac{55}{100}")} = 55 %`, `Jorde: ${M("\\frac{6}{20}=\\frac{30}{100}")} = 30 %. Vann: ${M("\\frac{3}{20}=\\frac{15}{100}")} = 15 %.`, "Sjekk: 55 + 30 + 15 = 100. Et sted må den jo lande."] },
    { regel: "Sannsynligheten for at noe **ikke** skjer, er resten opp til 1 (eller 100 %). Er det 15 % sjanse for vann, er det 85 % sjanse for å lande tørt.", navn: "Det motsatte" },
    `### Hva kan du vente deg?

Sannsynligheten for en sekser er ${fr(1, 6)}. Kaster du 60 ganger, kan du vente deg *omtrent* ${fr(1, 6)} av 60, altså 10 seksere. Det blir sjelden akkurat 10. Men får du 30, bør du se nærmere på terningen.`,
    { visste: "På en vanlig terning er summen av to sider som ligger rett mot hverandre, alltid 7. Ligger 2 opp, er det 5 under. Se etter selv. Finner du en terning som ikke er slik, er den sjelden." },
    { gjor: `En av dere legger 10 klosser i en pose uten at de andre ser det. Bruk to eller tre farger, og skriv ned hvor mange det er av hver.

De andre trekker én kloss om gangen, skriver ned fargen og **legger den tilbake**. Rist. Gjør det 30 ganger.

Gjett nå hva som er i posen. Tenk slik: Var ${fr(12, 30)} av trekkene røde, er kanskje ${fr(4, 10)} av klossene det. Hvor nær kom dere? Prøv igjen med bare 5 trekk. Hvorfor er det vanskeligere?`, navn: "Den hemmelige posen" },
    { tenk: "Værvarselet sier: «30 % sjanse for sterk vind lørdag.» Hva betyr det? Hvis det ikke blåser i det hele tatt, tok varselet feil da?", svar: "Det betyr at hvis vi hadde hundre lørdager med akkurat dette været foran oss, ville det blåst sterkt på omtrent 30 av dem. Blir det vindstille, var ikke varselet feil. Det sa jo at 70 av 100 ville være uten sterk vind. For å sjekke om varselet er godt, må du se på mange dager." }
  ], oppg: [
    O(1, "Umulig, mulig eller sikkert? a) Du får 7 når du kaster én terning. b) Du får mindre enn 7 med én terning. c) Du får krone to ganger på rad. d) I morgen heter dagen det samme som i dag.", "a) umulig b) sikkert c) mulig d) umulig"),
    O(1, "Du kaster en terning. Finn sannsynligheten for dette. a) 4 b) oddetall c) mindre enn 3 d) mer enn 6", `a) ${fr(1, 6)} b) ${fr(3, 6)} c) ${fr(2, 6)} d) 0`),
    O(2, "I en skål ligger 4 sjokolader med nøtter, 6 med karamell og 10 uten noe i. Du tar en uten å se. Finn sannsynligheten som brøk og prosent. a) nøtter b) karamell c) ikke karamell", `a) ${fr(4, 20)} = 20 % b) ${fr(6, 20)} = 30 % c) ${fr(14, 20)} = 70 %`),
    O(3, "Hvor er det størst sjanse for å trekke en rød kule? Pose A har 3 røde av 5. Pose B har 5 røde av 10. Pose C har 13 røde av 20.", "A er 60 %, B er 50 % og C er 65 %. Pose C."),
    O(3, "Bokstavene i ordet STRATOSFÆRE ligger på hver sin lapp i en hatt. Hva er sannsynligheten for å trekke dette? a) en S b) en R c) en vokal", `Det er 11 bokstaver. a) ${fr(2, 11)} b) ${fr(2, 11)} c) A, O, Æ og E: ${fr(4, 11)}`),
    O(4, `I en pose er det 12 kuler. Sannsynligheten for en gul er ${fr(1, 4)}, og for en svart er den ${fr(1, 3)}. Resten er hvite. a) Hvor mange er det av hver farge? b) Hva er sannsynligheten for en hvit?`, `a) 3 gule, 4 svarte og 5 hvite b) ${fr(5, 12)}`),
    O(4, "Lag en pose med kuler der sannsynligheten for grønn er 40 %, for rød 50 % og for blå 10 %. Hvor mange kuler trenger du minst?", "10 kuler: 4 grønne, 5 røde og 1 blå"),
    O(5, "Mei kaster en terning 120 ganger og får 21 seksere. Tuva kaster en annen terning 120 ganger og får 43. a) Hvor mange seksere kunne de vente seg? b) Hva tror du om de to terningene? Forklar.", `a) ${fr(1, 6)} av 120 = 20 b) 21 er helt vanlig. 43 er over dobbelt så mye som ventet, så Tuvas terning er trolig ikke rettferdig. Sikker kan hun ikke være, men hun bør kaste flere ganger.`)
  ] },

  { navn: "Er spillet rettferdig?", ferd: ["m5-spill"], km: "KM13270", antall: 1, inn: [
    `«Vi snurrer hjulet,» sier Tuva. «Blir det oransje, vasker du opp. Blir det blått, vasker jeg.» Hjulet ser slik ut:`,
    { f: hjul(["oransje", "bla", "oransje", "oransje", "bla", "oransje", "bla", "oransje"], { s: 170, alt: "Et lykkehjul med åtte like store felt. Fem er oransje og tre er blå." }) },
    `Et spill er **rettferdig** når alle har like stor sannsynlighet for å vinne. Her er 5 av 8 felt oransje og 3 av 8 blå. ${fr(5, 8)} er mer enn ${fr(3, 8)}, så du bør si nei.

Rettferdig betyr ikke at alle vinner like mange ganger i dag. Det betyr at ingen har et forsprang når spillet begynner.`,
    { eks: "Hvordan kan hjulet gjøres rettferdig?", los: ["Det må være like mange felt av hver farge.", "Åtte felt delt på to er fire. Mal **ett** oransje felt blått.", "Eller la hjulet være, og lag nye regler: Tuva vasker opp på blått, du vasker opp på *tre bestemte* oransje, og på de to siste oransje snurrer dere en gang til."] },
    `### Når utfallene gjemmer seg

Kast to mynter. Hva kan skje? «To krone, to mynt, eller én av hver. Tre muligheter, så det er ${fr(1, 3)} for hver.» Prøv det 20 ganger, og du ser at noe er galt. Én av hver kommer mye oftere. Skriv opp alle utfallene, så ser du hvorfor:`,
    { f: (() => { const my = (x, y, t) => C(x, y, 20, t === "K" ? "gul" : "graa", { o: .8 }) + TX(x, y + 7, t, { s: 19 }); let u = ""; [["K", "K"], ["K", "M"], ["M", "K"], ["M", "M"]].forEach(([a, b], i) => { const x = 58 + i * 116; if (i === 1 || i === 2) u += R(x - 52, 4, 104, 62, "bla", { o: .16, r: 8, w: 0, k: "none" }); u += my(x - 23, 35, a) + my(x + 23, 35, b); }); return svg(464, 86, u + TX(58, 82, "to krone", { s: 14, v: 500 }) + TX(232, 82, "én av hver", { s: 14, v: 500 }) + TX(406, 82, "to mynt", { s: 14, v: 500 }), "Fire utfall med to mynter: krone krone, krone mynt, mynt krone og mynt mynt. De to i midten er én av hver.", 450); })(), t: "K er krone, M er mynt. Det er fire utfall som er like sannsynlige." },
    `Én av hver kan skje på **to** måter: Den første blir krone og den andre mynt, eller omvendt. Sannsynligheten er ${M("\\frac{2}{4}=\\frac{1}{2}")}. To krone er bare ${fr(1, 4)}.`,
    { eks: "To terninger. Lag A vinner hvis summen er 2, 3, 4, 10, 11 eller 12. Lag B vinner hvis den er 5, 6, 7, 8 eller 9. A har seks tall og B bare fem. Hvem ville du vært?", f: sumtabell(n => n < 5 || n > 9 ? "rod" : "bla"), los: ["Første terning har 6 utfall, og for hvert av dem har den andre 6: 6 · 6 = 36 ruter, alle like sannsynlige.", "Tell de røde (lag A): 6 oppe i det ene hjørnet og 6 nede i det andre. 12 av 36.", "Lag B har resten: 36 − 12 = 24 ruter.", `A vinner med sannsynlighet ${M("\\frac{12}{36}=\\frac{1}{3}")} og B med ${M("\\frac{24}{36}=\\frac{2}{3}")}. **B vinner dobbelt så ofte**, enda det laget har færre tall.`] },
    { gjor: `Elleve ballonger skal til 10 000 meter. De har numrene **2 til 12**. Tegn elleve søyler med ti ruter i hver.

Hver spiller velger en ballong. Kast to terninger, og legg sammen. Ballongen med det nummeret stiger én rute. Den som først er på toppen, vinner.

Spill tre ganger. Hvilke ballonger vinner? Hvorfor finnes det ingen ballong nummer 1? Se på tabellen over, og finn ut hvilken ballong som har størst sjanse, og hvor mye større den er enn for nummer 12.`, navn: "Ballongløpet" },
    `### Mange kast

Kaster du en mynt fire ganger, er det slett ikke rart om du får krone hver gang. Men kaster du fire tusen ganger, skal det mye til. Johanne lot datamaskinen kaste for seg, med en løkke:`,
    { tab: [["Antall kast", "Krone", "Andel"], ["10", "7", "70 %"], ["100", "54", "54 %"], ["1000", "492", "49,2 %"], ["10 000", "5051", "50,51 %"]], t: "Jo flere kast, desto nærmere 50 % kommer andelen." },
    { feil: "«Jeg har fått krone fem ganger på rad. Nå **må** det bli mynt!»", rett: `Mynten er en metallbit. Den husker ingenting og skylder deg ingenting. Sannsynligheten er ${fr(1, 2)} i neste kast også. Det jevner seg ut i det lange løp fordi det kommer *mange nye* kast, ikke fordi mynten retter opp det gamle.` },
    { tenk: `På en messe koster det 20 kr å snurre et hjul med 10 felt. Ett felt gir 100 kr, og resten gir ingenting. Hva skjer omtrent hvis 100 personer snurrer hver sin gang? Hvem tjener?`, svar: `De betaler til sammen 100 · 20 = 2000 kr. Omtrent ${fr(1, 10)} vinner: 10 personer får 100 kr hver, altså 1000 kr. Den som eier hjulet, sitter igjen med omtrent 1000 kr. Enkelte går hjem med mer penger, men til sammen taper de som spiller. Slik er alle pengespill laget.` },
    { snakk: "Tre venner skal velge film, og de er uenige. De kan stemme, trekke lodd eller bytte på å bestemme. Hva er mest rettferdig? Er det samme svar hvis to av dem alltid liker det samme, og den tredje noe annet?" }
  ], oppg: [
    O(1, "Hjulet har ti like store felt. Du vinner på grønt. Hvor stor er sannsynligheten når det er så mange grønne? a) 1 grønt felt b) 5 grønne felt c) 7 grønne felt", `a) ${fr(1, 10)} b) ${M("\\frac{5}{10}=\\frac{1}{2}")} c) ${fr(7, 10)}`),
    O(1, "Rettferdig eller ikke? Én terning kastes. a) Du vinner på partall, jeg på oddetall. b) Du vinner på 1 og 2, jeg på resten. c) Du vinner på 1, 2 og 3, jeg på 4, 5 og 6.", `a) rettferdig (${fr(3, 6)} hver) b) ikke rettferdig (${fr(2, 6)} mot ${fr(4, 6)}) c) rettferdig`),
    O(2, "Tegn et lykkehjul med åtte like store felt. Det som blir til overs, farger du gult. a) Sannsynligheten for rødt skal være en halv. b) For blått skal den være en firedel. c) For grønt skal den være null.", "4 røde felt, 2 blå, ingen grønne og 2 gule"),
    O(3, "Kast to mynter 40 ganger. Før statistikk over to krone, to mynt og én av hver. a) Hvor mange kan du vente deg av hver? b) Hva fikk du? c) Slå sammen tallene med noen andre. Kom dere nærmere?", "a) omtrent 10, 10 og 20 b) Forskjellige svar. c) Som regel kommer andelene nærmere når det er flere kast."),
    O(3, "Se på tabellen med to terninger. Hva er sannsynligheten for at summen blir dette? a) 7 b) 12 c) 2 eller 3 d) 1", `a) ${M("\\frac{6}{36}=\\frac{1}{6}")} b) ${fr(1, 36)} c) ${M("\\frac{3}{36}=\\frac{1}{12}")} d) 0`),
    O(4, "To kaster hver sin terning. Er de like, vinner Ada. Er de ulike, vinner Birk. a) Hvor mange av de 36 utfallene gir likt? b) Er spillet rettferdig? c) Ada får flere poeng når hun vinner. Hvor mange bør hun få når Birk får 1 poeng for sine?", `a) 6 b) Nei, ${fr(6, 36)} mot ${fr(30, 36)} c) 5, for Birk vinner fem ganger så ofte.`),
    O(4, "Finn feilen. «Tre mynter gir fire muligheter: 0, 1, 2 eller 3 krone. Da er sannsynligheten for tre krone 25 %.» Skriv opp alle utfallene, og finn det riktige svaret.", `De fire er ikke like sannsynlige. Utfallene er KKK, KKM, KMK, MKK, KMM, MKM, MMK og MMM. Tre krone er ${fr(1, 8)}, altså 12,5 %.`),
    O(5, "Lag et spill for to med terninger, kuler eller et hjul som *ser* rettferdig ut, men ikke er det. Skriv reglene, og vis med brøk hvem som har størst sjanse. Skriv til slutt hvordan det kan gjøres rettferdig.", "Forskjellige svar. Sjekk at alle utfallene er talt med, og at de er like sannsynlige.", { linjer: 6 })
  ] },

  { navn: "Gjennomsnitt og median", ferd: ["m5-snitt"], antall: 1, inn: [
    `Sander har sluppet boksen med fallskjerm fra et vindu ti meter over bakken fem ganger, og tatt tida: 2,1 – 2,4 – 2,0 – 2,3 – 2,2 sekunder. Så hvor lang tid tar det? Fem svar er litt mange. Vi trenger **ett** tall som kan stå for alle.

### Gjennomsnitt: jevn ut

Tre venner har plukket 2, 4 og 9 kantareller, og vil dele likt. De legger alt i én haug og fordeler. Da er stolpene like høye, og høyden er **gjennomsnittet**:`,
    { rad: [{ f: stolper([2, 4, 9], { snitt: 5 }), t: "Før: 2, 4 og 9" }, { f: stolper([5, 5, 5], { topp: 9, f: "gronn" }), t: "Etter: 5 hver" }] },
    { regel: `**Gjennomsnitt** = summen av alle tallene, delt på hvor mange tall det er.

$$\\frac{2+4+9}{3}=\\frac{15}{3}=5$$`, navn: "Legg sammen og del" },
    { eks: "Hvor lang tid bruker boksen i gjennomsnitt fra vinduet?", los: ["Legg sammen: 2,1 + 2,4 + 2,0 + 2,3 + 2,2 = 11,0.", "Det er fem tall: 11,0 : 5 = **2,2 sekunder**.", "Er det rimelig? Gjennomsnittet må ligge mellom det minste (2,0) og det største (2,4). Det gjør det."] },
    { feil: "Mål i fire kamper: 3, 0, 2, 3. «Null teller ikke. 8 : 3 er nesten 3.»", rett: "Null er også et resultat. Laget spilte fire kamper, så det skal deles på **4**: 8 : 4 = **2** mål i snitt." },
    `### Median: den i midten

**Medianen** er noe annet. Still tallene opp i rekkefølge, som en klasse på gruppebilde, og pek på den som står i midten.`,
    { eks: "Finn medianen av 7, 3, 9, 4 og 5.", f: svg(300, 66, [3, 4, 5, 7, 9].map((n, i) => R(8 + i * 58, 8, 50, 42, i === 2 ? "gul" : HV, { r: 6, o: i === 2 ? .7 : 1 }) + TX(33 + i * 58, 36, n, { s: 20 })).join("") + P("M149 64l-7 -9h14z", "rod", { w: 1.4 }), "Tallene 3, 4, 5, 7 og 9 på rad. 5 i midten er markert.", 300), los: ["Sorter først: 3, 4, 5, 7, 9.", "Det er to tall på hver side av 5. Medianen er **5**."] },
    { eks: "Hva hvis det er seks tall? 8, 2, 6, 11, 3, 7", f: svg(358, 66, [2, 3, 6, 7, 8, 11].map((n, i) => R(8 + i * 58, 8, 50, 42, i === 2 || i === 3 ? "gul" : HV, { r: 6, o: i === 2 || i === 3 ? .7 : 1 }) + TX(33 + i * 58, 36, n, { s: 20 })).join("") + P("M178 64l-7 -9h14z", "rod", { w: 1.4 }), "Tallene 2, 3, 6, 7, 8 og 11 på rad. 6 og 7 i midten er markert.", 350), los: ["Sorter: 2, 3, 6, 7, 8, 11. Nå er det to tall i midten: 6 og 7.", "Medianen er midt mellom dem: **6,5**.", "(Legg sammen de to og del på 2: 13 : 2 = 6,5.)"] },
    `### Når gjennomsnittet lurer deg

Se på vindlappen på bildet først i kapitlet. Mandag til onsdag var ganske rolige, men på torsdag blåste det opp. Hva sier mest om en vanlig dag?`,
    { f: svg(270, 170, F.soyler([["ma", 4], ["ti", 3], ["on", 5], ["to", 12], ["fr", 6]], { b: 270, h: 170, steg: 3, over: true }).replace(/<svg[^>]*>|<\/svg>/g, ""), "Søylediagram over vinden: mandag 4, tirsdag 3, onsdag 5, torsdag 12 og fredag 6", 225), t: "Vind klokka 10, i meter per sekund" },
    { tab: [["", "Denne uka", "Hvis torsdagen var 27"], ["Sum", "30", "45"], ["Gjennomsnitt", "6", "9"], ["Sortert", "3, 4, **5**, 6, 12", "3, 4, **5**, 6, 27"], ["Median", "5", "5"]], t: "Ett ekstremt tall drar gjennomsnittet med seg. Medianen står stille." },
    { regel: `**Gjennomsnittet** bruker alle tallene. Bra når tallene er ganske like, og når du vil vite hvor mye det er til sammen.

**Medianen** bryr seg bare om midten. Bra når ett eller to tall er helt annerledes enn resten.`, navn: "Hvilken skal du velge?" },
    { eks: "Kine vil ha 8 i snitt på fire prøver. På de tre første fikk hun 6, 9 og 7. Hva må hun få på den siste?", los: ["Snittet 8 på fire prøver betyr at summen må være 8 · 4 = 32.", "Så langt har hun 6 + 9 + 7 = 22.", "32 − 22 = **10**"] },
    { gjor: `Brett to papirfly av samme slags ark: ett spisst og ett bredt. Kast hvert fly fem ganger, og mål hvor langt det flyr i hele desimeter.

1. Finn gjennomsnitt og median for hvert fly.
2. Hvilket er best? Er gjennomsnitt og median enige?
3. Finnes det ett kast som var helt annerledes? Hva skjer med tallene hvis du stryker det? Er det i så fall ærlig å gjøre det?

Lag et søylediagram i et regneark. Gjennomsnittet kan regnearket finne med =SUMMER(B2:B6)/5.`, navn: "Papirflytesten" },
    { tenk: "**Sjekkpunkt 10.** Skal laget holde fast på lørdag? De har bestemt to regler på forhånd: Medianen av vinden klokka 10 på Meis lapp må være høyst 6 meter i sekundet, og sannsynligheten for å lande i vann må være under 20 %. Bruk lappen og kartet på bildet først i kapitlet. Hva blir svaret? Og hvorfor tror du de bestemte reglene *før* de målte?", svar: "Vinden sortert: 3, 4, 5, 6, 12. Medianen er 5, og det er godkjent. Vann er 3 av 20 ruter, 15 %, og det er også godkjent. Svaret er ja, så sant vinden er rolig på selve dagen også. Reglene ble laget først fordi det er lett å lure seg selv når man har lyst til noe." }
  ], oppg: [
    O(1, "Finn gjennomsnittet. a) 4, 6, 8 b) 10, 0, 5 c) 7, 7, 7, 7 d) 1, 2, 3, 4, 5", "a) 6 b) 5 c) 7 d) 3"),
    O(1, "Finn medianen. a) 2, 5, 9 b) 8, 1, 6, 3, 4 c) 12, 15, 11", "a) 5 b) 4 c) 12"),
    O(2, "Temperaturen klokka 12 i en uke var 6, 9, 7, 4, 8, 8 og 7 grader. a) Finn gjennomsnittet. b) Finn medianen.", "a) 49 : 7 = 7 grader b) 4, 6, 7, 7, 8, 8, 9: 7 grader"),
    O(2, "Finn medianen når det er et partall antall tall. a) 3, 9, 5, 7 b) 10, 4, 6, 20 c) 1, 2, 8, 9, 30, 31", "a) 6 b) 8 c) 8,5"),
    O(3, "Fem venner har 20, 30, 30, 40 og 380 kroner i lomma. a) Finn gjennomsnitt og median. b) Hvilket av tallene sier mest om hva en i gruppa har? c) Hvor mye får hver hvis de deler likt?", "a) 500 : 5 = 100 kr og 30 kr b) Medianen. Fire av fem har mye mindre enn 100 kr. c) 100 kr, altså gjennomsnittet"),
    O(3, "Finn tre ulike tall hver gang. a) Gjennomsnittet er 10. b) Medianen er 10. c) Gjennomsnittet er 10, og medianen er 8.", "For eksempel a) 5, 10, 15 b) 1, 10, 100 c) 7, 8, 15"),
    O(4, "Ylva løp 60-meteren fire ganger. Snittet ble 10,5 sekunder. Tre av tidene var 10,2, 10,9 og 10,4. a) Hva var summen av alle tidene? b) Hva var den fjerde tida?", "a) 42,0 s b) 42,0 − 31,5 = 10,5 s"),
    O(4, "Finn feilen. «Medianen av 9, 2, 14, 6 og 3 er 14, for den står i midten.»", "Tallene må sorteres først: 2, 3, 6, 9, 14. Medianen er 6."),
    O(5, "Snittalderen til fem i et band er 20 år. Så slutter en på 28 år. a) Hva blir snittalderen til de fire som er igjen? b) En ny blir med, og snittet av de fem blir 21. Hvor gammel er den nye?", "a) Summen var 100. 100 − 28 = 72, og 72 : 4 = 18 år. b) 5 · 21 = 105, og 105 − 72 = 33 år.")
  ] }
  ],
  sam: [
    "Sannsynlighet går fra **0** (umulig) til **1** (sikkert), eller fra 0 % til 100 %.",
    `Når alle utfallene er like sannsynlige: **ønskede utfall delt på alle mulige**.`,
    "Sannsynligheten for at noe *ikke* skjer, er resten opp til 1.",
    "Et spill er **rettferdig** når alle har like stor sannsynlighet for å vinne. Skriv opp alle utfallene.",
    "Mynten husker ikke. Men med **mange** forsøk kommer andelen nær sannsynligheten.",
    "**Gjennomsnitt:** legg sammen og del på antallet. **Median:** sorter, og ta den i midten."
  ] }
])];
}
