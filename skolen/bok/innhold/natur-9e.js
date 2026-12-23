/* Naturfag 9, kapittel 5: livets utvikling. Tirsdag 19. mai 2026, time for time hos Grete i Florø, mens det er stille fra isen.
   Siste kveldsmelding: mandag kl. 21.00. Siste posisjon: 21.47. Forhåndsvarsel til redningstjenesten: tirsdag kl. 09. Ny melding: tirsdag kl. 18.00, altså 21 timer etter den forrige.
   Ragnhild har lagt igjen tre konvolutter: 1 fuglen (naturlig utvalg), 2 hånda med åtte fingre (bevisene), 3 fire reveunger (arv).
   Meldingen sier bare at batteriet frøs og at alle er friske «nå». Hva som hendte med Amir, fortelles først i kapittel 6. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram } = BOKER["natur-9"].v;

/* ---------- Kapittelbildet: kjøkkenbordet i Florø ---------- */
const steinskvett = (x, y, s, f = {}) => G(x, y, s, P("M-52 6L-92 14L-90 24L-50 20Z", "#2f2f33", 2, KULL) + P("M-56 10C-50 -20 -22 -34 6 -32C18 -44 44 -42 48 -22C50 -12 46 -4 40 4C36 26 10 36 -18 32C-40 30 -56 24 -56 10Z", "#e6b98a", 2.4, KULL) + P("M-56 10C-50 -20 -22 -34 6 -32C14 -39 26 -42 36 -38C30 -24 22 -16 6 -12C-14 -6 -34 0 -56 10Z", "#8f9aa5", 0) + P("M-10 -14C-30 -10 -58 4 -74 12C-52 20 -20 20 2 8C10 2 6 -14 -10 -14Z", "#3a3a40", 2, KULL) + P("M22 -26C32 -30 42 -28 47 -22C44 -18 34 -18 24 -20Z", "#26262b", 0) + P("M47 -20L64 -15L46 -12Z", "#26262b", 1.4, KULL) + C(38, -24, 3, "#fff", 0) + C(38, -24, 1.8, "#111", 0) + strek("M-8 32V50M-8 50h12M-8 50h-8M6 30V50M6 50h12M6 50h-8", "#26262b", 2.6));
const konvolutt = (x, y, n, v) => G(x, y, 1, R(-44, -28, 88, 56, "#f3e6c8", 3, 2.2, KULL) + strek("M-44 -28L0 6L44 -28", KULL, 2) + C(24, 14, 11, ROD, 0) + TX(24, 20, n, { s: 16, f: "#fff" }), v);
const kjokken = () => fig(640, 330, `<defs><linearGradient id="kj9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f7fa3"/><stop offset="1" stop-color="#f0c6a0"/></linearGradient></defs>` + R(0, 0, 640, 330, "#46566a", 6, 0) + R(60, 26, 250, 178, "url(#kj9)", 2, 0) + P("M60 150C100 128 140 140 176 126C214 112 262 132 310 118V204H60Z", "#33465a", 0) + P("M60 176H310V204H60Z", "#8fa9bd", 0) + R(60, 26, 250, 178, "none", 2, 8, "#e9e2d2") + strek("M185 26V204", "#e9e2d2", 6) + R(48, 204, 274, 12, "#e9e2d2", 2, 0) + steinskvett(250, 162, .82)
  + C(486, 98, 62, "#f7f3e8", 6, "#2f2a26") + P("M486 98L538 98A52 52 0 0 1 535.500 114Z", ROD, 0) + P("M486 98L434 98A52 52 0 0 1 436.500 82Z", ROD, 0) + seri(12, i => { const v = i * Math.PI / 6; return strek(`M${rd(486 + 54 * Math.sin(v))} ${rd(98 - 54 * Math.cos(v))}L${rd(486 + 48 * Math.sin(v))} ${rd(98 - 48 * Math.cos(v))}`, KULL, 3); }) + strek("M486 98L512 114", KULL, 6) + strek("M486 98L450 68", KULL, 4) + C(486, 98, 5, KULL, 0)
  + P("M0 252H640V324Q640 330 634 330H6Q0 330 0 324Z", "#8a5a3a", 0) + strek("M0 252H640", "#5f3b24", 4) + konvolutt(96, 288, "1", -7) + konvolutt(206, 292, "2", 5) + konvolutt(316, 287, "3", -3) + P("M404 306L418 262L500 270L584 262L600 306L502 314Z", "#fbf8f0", 2.2, KULL) + strek("M500 270L502 314M430 276L488 281M426 288L488 293M514 281L572 276M514 293L576 288", KULL, 1.8), "Et kjøkkenbord tidlig om morgenen. Tre nummererte konvolutter, en oppslått bok, en klokke med røde felt på veggen og en liten fugl i vinduskarmen", 620);

/* ---------- Naturlig utvalg ---------- */
const nebbfordeling = () => { const g = (m, h, s) => Array.from({ length: 29 }, (_, i) => { const x = 7 + i * .2; return [x, h * Math.exp(-((x - m) ** 2) / (2 * s * s))]; }); return diagram({ x: [7, 12, 1], y: [0, 10, 20], xn: "nebbhøyde (mm)", yn: "andel av fuglene", b: 520, h: 300, L: 34, serier: [{ p: g(9.2, 7.4, .82).filter(q => q[0] <= 12), f: BLA, punkt: false }, { p: g(9.7, 7.4, .82).filter(q => q[0] <= 12), f: ROD, punkt: false }], ekstra: (X, Y) => strek(`M${rd(X(9.2))} ${rd(Y(0))}V${rd(Y(8.6))}`, BLA, 2, 'stroke-dasharray="6 6"') + strek(`M${rd(X(9.7))} ${rd(Y(0))}V${rd(Y(8.6))}`, ROD, 2, 'stroke-dasharray="6 6"') + TX(X(9.2) - 6, Y(9), "før tørken: 9,2", { s: 16, f: BLA, a: "end" }) + TX(X(9.7) + 6, Y(9), "ungene etter: 9,7", { s: 16, f: ROD, a: "start" }), alt: "To klokkeformede kurver for nebbhøyde. Den for ungene etter tørken ligger en halv millimeter lenger til høyre enn den for fuglene før tørken", maks: 520 }); };
const andelkurve = () => { const p = []; let l = 100, m = 900; for (let i = 0; i <= 30; i++) { p.push([i, 100 * l / (l + m)]); l *= .6; m *= .5; } return diagram({ x: [0, 30, 5], y: [0, 100, 20], xn: "generasjoner", yn: "andel lyse dyr (%)", b: 480, h: 280, serier: [{ p, f: BLA, punkt: false }], alt: "Kurve som starter på 10 prosent, stiger sakte, så raskt, og flater ut mot 100 prosent etter 30 generasjoner", maks: 500 }); };

/* ---------- Bevisene: tre lemmer med samme mønster ---------- */
const lem = (x, n, o = {}) => { const f1 = "#e3b26a", f2 = "#7fb0cf", f3 = "#d98a72", y0 = 34; let u = P(`M${x - 11} ${y0}q11 -12 22 0l-4 62q-7 8 -14 0Z`, f1, 2.2) + P(`M${x - 17} ${y0 + 72}q9 -7 13 1l1 50q-8 6 -14 0Z`, f2, 2.2) + P(`M${x + 4} ${y0 + 73}q6 -8 13 -1l1 50q-7 7 -14 1Z`, f2, 2.2);
  if (o.finne) { u += seri(7, i => C(x - 24 + i * 8, y0 + 136 + (i % 2) * 11, 5.5, "#fff", 1.8)) + seri(11, i => strek(`M${x - 30 + i * 6} ${y0 + 156}L${x - 58 + i * 11.6} ${y0 + 222}`, GRA, 2.2)); return u; }
  u += seri(4, i => E(x - 18 + i * 12, y0 + 134, 5.5, 5, "#fff", 1.8));
  for (let i = 0; i < n; i++) { const v = (i - (n - 1) / 2) * (o.vid || 13) * Math.PI / 180, L = 72 - Math.abs(i - (n - 1) / 2) * (o.kort || 4), a = [x + 13 * Math.sin(v) * 2, y0 + 146], q = t => [a[0] + Math.sin(v) * t, a[1] + Math.cos(v) * t]; for (const [t0, t1] of [[0, .4], [.45, .72], [.77, 1]]) { const [x0, yy0] = q(L * t0), [x1, yy1] = q(L * t1); u += strek(`M${rd(x0)} ${rd(yy0)}L${rd(x1)} ${rd(yy1)}`, KULL, 9) + strek(`M${rd(x0)} ${rd(yy0)}L${rd(x1)} ${rd(yy1)}`, f3, 5.6); } }
  return u; };
const lemmer = () => fig(600, 330, lem(96, 0, { finne: true }) + lem(300, 8, { vid: 15, kort: 5 }) + lem(504, 5, { vid: 13 }) + [["fisk", "Eusthenopteron", "385 mill. år"], ["gipshånda", "Acanthostega", "365 mill. år"], ["deg", "Homo sapiens", "i dag"]].map(([a, b, c], i) => TX(96 + i * 204, 282, a, { s: 19 }) + TX(96 + i * 204, 304, b, { s: 17, v: 500, k: 'font-style="italic"' }) + TX(96 + i * 204, 326, c, { s: 17, v: 500 })).join(""), "Tre lemmer med samme mønster: ett bein øverst, to under det, så mange små og til slutt finnestråler eller fingre. Fisken har finnestråler, den midterste har åtte fingre, mennesket har fem", 600);
const uranur = () => diagram({ x: [0, 1400, 200], y: [0, 100, 25], xn: "millioner år", yn: "uran-235 igjen (%)", b: 520, h: 300, serier: [{ p: seri29(1400), f: BLA, punkt: false }], ekstra: (X, Y) => strek(`M${rd(X(0))} ${rd(Y(70))}H${rd(X(362))}V${rd(Y(0))}`, ROD, 2.6, 'stroke-dasharray="7 6"') + C(X(362), Y(70), 6, ROD, 2) + TX(X(362) + 12, Y(74), "70 % igjen", { s: 17, f: ROD, a: "start" }) + C(X(704), Y(50), 5, BLA, 2) + TX(X(704) + 10, Y(54), "halvparten", { s: 17, f: BLA, a: "start" }), alt: "Kurve som synker fra 100 prosent til 50 prosent etter 704 millioner år og 25 prosent etter 1400. En stiplet linje viser at 70 prosent svarer til omtrent 360 millioner år", maks: 520 });
const seri29 = m => Array.from({ length: 29 }, (_, i) => [i * m / 28, 100 * Math.pow(.5, i * m / 28 / 704)]);

/* ---------- Arv: kullet i hiet ---------- */
const rev = (x, y, s, f, m) => G(x, y, s, P("M52 26C84 20 96 -2 90 -20C78 -14 60 -8 46 6Z", f, 2.4, KULL) + E(14, 14, 44, 25, f, 2.4, KULL) + R(-18, 28, 11, 22, f, 5, 2.2, KULL) + R(32, 28, 11, 22, f, 5, 2.2, KULL) + P("M-58 -26L-52 -46L-38 -34L-24 -46L-18 -26C-12 -8 -24 8 -38 12C-52 8 -64 -8 -58 -26Z", f, 2.4, KULL) + C(-46, -14, 2.8, KULL, 0) + C(-30, -14, 2.8, KULL, 0) + E(-38, 4, 4.4, 3.2, KULL, 0) + (m || ""));
const kullet = () => { const b = "#6d7884", h = "#f6f8fa"; return fig(600, 268, TX(300, 18, "foreldrene", { s: 17 }) + rev(196, 72, .92, b) + rev(388, 72, .92, b) + strek("M300 104V134M96 134H504M96 134v14M232 134v14M368 134v14M504 134v14", S, 2.2) + [b, h, b, b].map((f, i) => rev(96 + i * 136, 192, .7, f)).join("") + TX(300, 262, "ungene", { s: 17 }), "To blågrå fjellrever har fire unger. Tre er blågrå og en er hvit", 580); };

BOKER["natur-9"].mer = [...(BOKER["natur-9"].mer || []), () => [

/* ==================== 5 LIVETS UTVIKLING ==================== */
{ navn: "Livets utvikling", f: kjokken(),
  laer: ["forklare naturlig utvalg i fire ledd og bruke det på nye eksempler", "beskrive hvordan forskere kom fram til evolusjonsteorien, og hvilke bevis den bygger på", "forklare hvordan nye arter og biologisk mangfold oppstår", "forklare arv med gener, kromosomer og krysningsskjema", "skille mellom en vitenskapelig teori, en gjetning og et spørsmål om tro"],
  inn: [
    `Klokka er 23.15 mandag kveld. Det har gått to timer siden den siste meldingen, og en og en halv siden den siste posisjonen. Grete har skrevet prognosen sin på en lapp og festet den på kjøleskapet. Så gjør hun det hun har lært: Hun venter uten å gjette.

På hylla over bordet ligger tre konvolutter. Ragnhild la dem der før avreise. Utenpå står det med blyant: *Til Grete. Åpnes når det er stille.*`,
    { les: "Lappen som lå øverst", av: "Ragnhild, 20. april", tekst: "Du kommer til å sitte og stirre på en skjerm. Det hjelper verken deg eller oss.\n\nHer er tre ting jeg har samlet på tidligere turer. Med hver følger et spørsmål. Ikke slå opp svaret. Tenk først, slik du alltid ber meg om.\n\nÅpne én om gangen. Den siste er vanskeligst." },
    `Resten av dette kapitlet skjer ved et kjøkkenbord. Ingenting av det Grete finner ut, kan hjelpe dem på isen. Men konvoluttene handler om det samme som hun har holdt på med i tre uker: hvordan du kan vite noe sikkert om noe ingen har sett.`
  ],
  del: [
  { navn: "Konvolutt 1: Fuglen", ferd: ["nf9-evolusjon"], antall: [1, 1, 2, 1, 1], inn: [
    `Et fotografi av en liten fugl på en stein. På baksiden står det:

*Steinskvett. 25 gram, som et brev. Den hekker på Grønland og er om vinteren i Vest-Afrika. Noen av dem flyr mer enn to tusen kilometer over åpent hav uten å lande. Vingene er lengre enn hos steinskvettene hjemme. Hvem har gitt dem lengre vinger?*

Grete skriver svaret sitt med en gang: «Ingen.» Så sitter hun og lurer på hvordan hun kan forklare det.

### Fire ledd, og ingen som bestemmer

Tenk deg fuglene for svært lenge siden. Noen hadde litt lengre vinger enn andre, slik noen mennesker har litt lengre armer. Over havet kom de med kort vinge oftere til kort. De som kom fram, var de som fikk unger. Og ungene lignet foreldrene.`,
    { regel: "1. **Variasjon:** Individene i en bestand er ulike.\n2. **Utvalg:** Noen egenskaper gjør at flere overlever og får flere avkom.\n3. **Arv:** Egenskapene går videre til avkommet.\n4. **Endring:** Etter hver generasjon er egenskapene litt vanligere.", navn: "Naturlig utvalg" },
    `Det er hele prosessen. Den trenger ingen plan og intet mål. Fuglene visste ikke hvor de skulle, og ingen vinge ble lengre fordi noen strakk seg. Det var *sammensetningen av bestanden* som forandret seg. Den lange vingen er en **tilpasning**: en arvet egenskap som passer til miljøet.

Variasjonen har to kilder. **Mutasjoner** er tilfeldige endringer i arvestoffet. De fleste har ingen virkning, noen er skadelige, og en sjelden gang er en nyttig. Den andre kilden er at hvert avkom får en *ny blanding* av genene til foreldrene.

Mutasjoner er tilfeldige. Utvalget er det ikke. Det er forskjellen mange overser.`,
    { f: F.bilde("finker", { navn: true, anim: false, maks: 600 }), t: "Finkene på Galápagos stammer fra den samme arten. Nebbene er tilpasset ulik mat." },
    `### Målt på en øy

Lenge trodde alle at utvalg går for sakte til at noen kan se det. Biologene Rosemary og Peter Grant ville sjekke. Fra 1973 målte de hver eneste finke på Daphne Major, en liten øy i Galápagos, år etter år.

I 1977 uteble regnet. Plantene satte nesten ikke frø. De små frøene ble spist opp først, og igjen lå de store og harde. Bare fugler med kraftig nebb klarte å knekke dem. Av rundt 1400 finker var det et par hundre igjen.`,
    { eks: "Nebbene var i gjennomsnitt 9,2 mm høye før tørken. Hos dem som overlevde, var snittet 9,9 mm. Ungene deres fikk 9,7 mm. Hva forteller de tre tallene?", los: ["9,2 → 9,9: De med lave nebb døde oftere. Ingen nebb vokste. Det er **utvalget**.", "9,9 → 9,7: Ungene lignet foreldrene, men ikke helt. Det meste av forskjellen ble **arvet**.", "9,2 → 9,7: Bestanden forandret seg en halv millimeter på én generasjon. Det er **evolusjon**, målt med skyvelære.", "Noen år senere kom det mye regn og mange små frø. Da snudde det, og små nebb lønte seg igjen."] },
    { f: nebbfordeling(), t: "Hele fordelingen flyttet seg. Kurvene er forenklet, men gjennomsnittene er målt." },
    `### Lite blir mye

En halv millimeter høres lite ut. Men en liten fordel som gjentar seg hver generasjon, vokser som renter i banken. Et program av den typen du skrev i første kapittel, viser det:`,
    { f: F.kode(["lyse = 100", "morke = 900", "for gen in range(1, 31):", "    lyse = lyse * 0.6      # 60 % overlever", "    morke = morke * 0.5    # 50 % overlever", "    if gen % 10 == 0:", "        andel = 100 * lyse / (lyse + morke)", "        print(gen, round(andel), \"%\")"], { ut: ["10 41 %", "20 81 %", "30 96 %"] }), t: "Ti prosent lyse dyr ved start. De lyse overlever litt oftere. (Tallene er tenkte.)" },
    { f: andelkurve(), t: "Andelen lyse dyr. Fordelen er like stor hele tiden, men endringen går fortest på midten." },
    `### Når én art blir til to

Hva er en **art**? Oftest sier vi at det er individer som kan få fruktbare avkom med hverandre. Nye arter oppstår gjerne når en bestand blir delt. Et hav, en isbre eller en fjellkjede stenger, og de to gruppene slutter å blande gener. Hver får sine mutasjoner, og hver blir valgt ut av sitt eget miljø. Etter mange nok generasjoner kan de ikke lenger få fruktbare avkom sammen.`,
    { f: F.bilde("artsdanning", { navn: true, anim: false, maks: 600 }), t: "Fra én bestand til to arter." },
    `Slik oppstår **biologisk mangfold**. Det betyr ikke bare at det finnes mange arter. Det betyr også at individene *innen* hver art er ulike, og at det finnes mange slags økosystemer. Variasjonen innen arten er forsikringen: Uten den har utvalget ingenting å velge mellom når miljøet endrer seg.

Moskusen ved Kangerlussuaq, der turen startet, er et eksempel å tenke på. På 1960-tallet ble 27 dyr flyttet dit fra Øst-Grønland. I 2018 var de rundt 20 000. En suksess, men alle stammer fra de samme 27. De er svært like, og kommer det en ny sykdom, kan det hende at ingen av dem tåler den.`,
    { feil: "«Dyrene tilpasser seg fordi de må.»", rett: "Et behov lager ingen mutasjon. Hadde ingen av finkene hatt kraftig nebb i 1977, ville bestanden dødd ut. Det er det vanligste utfallet i livets historie: Mer enn 99 prosent av alle arter som har levd, er borte." },
    `### Det skjer nå, i oss

Noen bakterier kan dele seg hver halvtime. Da går evolusjonen fort. Når vi bruker **antibiotika**, dør de fleste, men en som tilfeldigvis tåler medisinen, får hele plassen for seg selv.`,
    { f: F.bilde("resistens", { navn: true, anim: false, maks: 600 }), t: "Medisinen lager ikke resistensen. Den velger ut dem som har den fra før." },
    `**Antibiotikaresistens** var den direkte årsaken til omtrent 1,3 millioner dødsfall i verden i 2019. Derfor skal antibiotika bare brukes mot bakterier, bare når det trengs, og slik legen har sagt. Mot forkjølelse, som skyldes virus, virker det ikke i det hele tatt.`,
    { gjor: "**Du trenger:** en mønstret duk eller en avisside, 40 biter klippet av den samme avisen og 40 biter av farget papir (samme størrelse), og en klokke.\n\n1. Strø 20 avisbiter og 20 fargede biter over avissiden. Det er bestanden.\n2. Én er «rovfugl». Se bort, snu deg og plukk én bit om gangen med to fingre i ti sekunder.\n3. Tell hvor mange av hver type som er igjen. Hver av dem får én unge: Legg til én ny bit av samme slag for hver.\n4. Gjenta i fem generasjoner. Skriv tallene i en tabell, og tegn andelen fargede biter i en graf.\n5. Bytt så ut avissiden med et ark i samme farge som de fargede bitene, og fortsett i fem generasjoner til.\n\n**Vurder:** Hva svarer til variasjon, utvalg og arv her? Hvor kommer nye varianter fra i naturen, og hvorfor mangler det i forsøket?", navn: "Forsøk: Utvalg på en avisside" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på å *venne seg til* kulde og å være *tilpasset* kulde? Gi ett eksempel på hver.", svar: "Å venne seg til noe skjer med ett individ og arves ikke, for eksempel at du fryser mindre på hendene utover vinteren. Å være tilpasset betyr at arten har arvede egenskaper som passer til miljøet, for eksempel den tette pelsen til moskusen." },
    { grad: 2, sp: "Bruk de fire leddene til å forklare hvorfor fjellharen er hvit om vinteren.", svar: "Variasjon: Noen harer ble lysere enn andre om vinteren. Utvalg: De lyse ble sjeldnere tatt av rovdyr på snøen og fikk flere unger. Arv: Ungene arvet evnen til å skifte til lys pels. Endring: Etter mange generasjoner hadde nesten alle vinterhvit pels." },
    { grad: 3, sp: "I en bestand på 1000 biller er 200 grønne og 800 brune. Et år overlever 50 prosent av de grønne og 25 prosent av de brune. Hvor stor andel er grønne etterpå?", svar: "Grønne: 100. Brune: 200. Andelen er 100 : 300 ≈ 33 %. Før var den 20 %." },
    { grad: 4, sp: "En venn slutter med antibiotika etter to dager fordi formen er bedre, og gir resten til en søster med vondt i halsen. Forklar med evolusjon hva som kan gå galt i begge tilfellene, og hva som er det rette.", svar: "For eksempel: Bakteriene som er igjen, kan være de som tåler medisinen best. Slutter han uten å ha avtalt det med legen, kan de formere seg. Søsteren kan ha et virus, og da dør bare de nyttige bakteriene hennes, mens de resistente får plass. Hun kan også være allergisk mot medisinen. Det rette er å følge det legen har sagt, og levere rester på apoteket." },
    { grad: 5, sp: "Klimaet på Grønland blir varmere, og vintrene får mindre snø. Tenk deg to bestander av samme hvite dyreart: én stor med stor variasjon og én liten der alle er nære slektninger. Drøft hvordan det kan gå med dem. Hvorfor kan ikke det enkelte dyret gjøre noe med det?", svar: "I den store bestanden finnes det trolig noen som er mørkere eller skifter pels senere. De får flere unger, og bestanden kan endre seg, hvis endringen går sakte nok. I den lille er det kanskje ingen slike varianter. Da har utvalget ingenting å velge mellom, og bestanden kan dø ut. Et enkelt dyr kan flytte seg eller endre atferd, men det kan ikke endre genene sine. Går klimaendringen raskere enn generasjonene, kan også den store bestanden få problemer." },
    { grad: 5, sp: "Endre programmet i kapitlet i tankene: Hva skjer med andelen lyse dyr hvis begge overlever like ofte? Hva skjer hvis miljøet skifter etter 15 generasjoner, slik at de mørke får fordelen? Skisser grafen, og si hva modellen *ikke* tar med.", svar: "Overlever de like ofte, blir andelen værende på 10 %. Skifter fordelen etter 15 generasjoner, stiger kurven først og synker så igjen, som hos finkene. Modellen mangler for eksempel tilfeldigheter (i små bestander kan en variant forsvinne ved uhell), nye mutasjoner, flytting mellom bestander og at egenskaper ofte styres av flere gener." }
  ] },

  { navn: "Konvolutt 2: Åtte fingre", ferd: ["nf9-darwin"], antall: [1, 1, 2, 1, 1], inn: [
    `Klokka er 04.40, og det er lyst ute. Grete har sovet to timer i stolen. Ingen ny posisjon.

I den andre konvolutten ligger det ikke noe papir, men en avstøpning i gips, stor som en håndflate. Det er en hånd. Under står det med tusj: *Øst-Grønland, omtrent 365 millioner år. Tell fingrene.*

Hun teller. Så teller hun en gang til. Åtte.

### En mann som samlet

Skal vi forstå hånda, må vi begynne med den som ville gitt mye for å få se den. I desember 1831 gikk Charles Darwin, 22 år gammel, om bord i seilskipet *Beagle*. Turen varte i nesten fem år. Han var sjøsyk mesteparten av tiden og samlet på alt.

Tre ting ga ham ikke ro:

- På øyene levde det arter som lignet dem på det *nærmeste* fastlandet, men med små forskjeller fra øy til øy. Hvorfor skulle de ligne på naboene, og ikke på arter fra andre øyer med samme klima?
- I Sør-Amerika gravde han fram kjempestore, utdødde dyr. De lignet de små beltedyrene og dovendyrene som levde der nå.
- Hjemme visste alle bønder at de kunne forandre dyr og planter ved å velge hvem som fikk avkom. Det heter **avl**. Kunne naturen gjøre det samme uten bonde?

Rundt 1838 hadde han ideen. Så ventet han i tjue år. Han visste at den ville bli møtt med motstand, og han ville ha bevis nok til å tåle det. I 1858 kom et brev fra Alfred Russel Wallace, som samlet insekter i det som nå er Indonesia. Han hadde kommet fram til det samme på egen hånd. Ideene deres ble lagt fram samtidig, og i 1859 kom boka *Om artenes opprinnelse*.`,
    { f: F.tidslinje([[1831, "Reisen"], [1859, "Boka"], [1900, "Arvelover"], [1953, "DNA"], [2004, "Tiktaalik"]], { maks: 600 }), t: "Fra reisen til DNA. Hvert nytt funn kunne ha veltet teorien." },
    `At to personer kom til samme svar, er i seg selv verdt å merke seg. De hadde sett ulike øyer og ulike dyr, men det samme mønsteret.

### Hånda som passet inn

Darwin var ærlig om svakhetene. Hadde han rett, måtte det finnes **overgangsformer**, og i 1859 var det funnet svært få. Se nå på gipshånda ved siden av to andre:`,
    { f: lemmer(), t: "Ett bein, to bein, mange små, og så stråler eller fingre. Fargene viser hvilke bein som svarer til hverandre." },
    `Dyret heter *Acanthostega*. Det er funnet i fjell langt nord på østkysten av Grønland. Det hadde gjeller som en fisk og lemmer med fingre, men lemmene var for svake til å bære det på land. De fungerte trolig som padleårer blant planter i grunt vann.

Det snur en gammel forestilling på hodet. Fingrene kom *før* dyrene gikk på land. De var ikke laget for å gå. De var der, og senere viste de seg å være nyttige til noe annet. Og fem er ikke noe hellig tall: De første hadde åtte eller sju. Fem er bare det antallet som ble igjen hos vår gren.`,
    { f: F.bilde("forbein", { navn: true, anim: false, maks: 620 }), t: "Det samme mønsteret i dyr som bruker lemmene helt ulikt. Det er lett å forklare hvis de har arvet det fra en felles stamfar." },
    `### Hvordan kan noen vite at den er 365 millioner år?

To metoder peker på det samme. Den første er **lagene**. Sand og leire legger seg oppå hverandre, så det nederste er eldst, hvis ingenting har snudd dem.

Den andre er **radioaktive klokker**. Noen atomkjerner er ustabile og går over til et annet grunnstoff. Ingen kan si når ett bestemt atom gjør det, men for mange atomer er farten helt fast. Etter 704 millioner år er halvparten av uran-235 blitt til bly. Etter nye 704 er halvparten av resten borte. Det kalles **halveringstid**, og verken varme, trykk eller kjemi endrer den.

I vulkansk aske dannes små krystaller som tar opp uran, men nesten ikke bly. Fra den dagen går klokka.`,
    { f: uranur(), t: "Uranklokka. Mål hvor mye som er igjen, og les av tiden." },
    { eks: "I en krystall fra et askelag er 70 prosent av uran-235 igjen. Omtrent hvor gammel er den?", los: ["70 % er mer enn halvparten, så den er *yngre* enn 704 millioner år.", "Finn 70 på den loddrette aksen, gå bort til kurven og rett ned: rundt 360 millioner år.", "Ligger fossilet mellom to askelag, må alderen være et sted mellom alderen til de to. Slik får vi både svar og usikkerhet."] },
    `### En spådom som gikk i oppfyllelse

En god teori forteller deg hvor du skal lete. Rundt 1999 tenkte noen forskere slik: Fisk med kraftige finner finnes i fjell som er 385 millioner år. Dyr med fingre finnes i fjell på 365. Da bør mellomtingen ligge i fjell på omtrent 375 millioner år, avsatt på grunt vann. De fant et slikt område på kartet, i Arktis i Canada, og lette i flere somre. I 2004 kom den fram: *Tiktaalik*, en fisk med skjell og finner, men med hals, flatt hode og bein i finnen som ligner på et håndledd.

De hadde altså regnet ut *hvor* og *når* før de fant den. Det er slik du skiller en teori fra en god historie.

### Fem uavhengige vitner`,
    { tab: [["Bevis", "Hva vi ser"], ["Fossiler", "eldre lag har andre dyr, og overgangsformer ligger der de skal"], ["Kroppsbygning", "samme knokler i arm, vinge og sveiv"], ["Utbredelse", "arter på øyer ligner naboene på fastlandet"], ["DNA", "nære slektninger har likest arvestoff"], ["Direkte måling", "finker, insekter og bakterier endrer seg mens vi ser på"]], t: "Hvert vitne kunne ha sagt noe annet enn de andre. Det gjør de ikke." },
    `DNA er det sterkeste, for Darwin visste ikke engang at det fantes. Han døde i 1882. Hadde slektstreet fra arvestoffet sett helt annerledes ut enn slektstreet fra knoklene, ville teorien vært i trøbbel. De to er i hovedsak like. I 2022 greide forskere å lese biter av DNA fra to millioner år gammel jord nord på Grønland. Der, hvor det nå er ørken av stein og is, vokste det bjørk og poppel, og mellom dem gikk rein og mastodonter, slektninger av elefanten.

### Og vi?

Mennesket stammer ikke fra sjimpansen. Vi har en **felles stamfar**, som levde for omtrent 6–7 millioner år siden. Derfra gikk to grener hver sin vei. Vår egen art, *Homo sapiens*, oppsto i Afrika for rundt 300 000 år siden.`,
    { f: F.bilde("menneskelinje", { navn: true, anim: false, maks: 620 }), t: "Ingen stige, men en busk med mange grener. Én av dem er igjen." },
    { feil: "«Evolusjon er bare en teori.»", rett: "I dagligtale betyr teori en gjetning. I vitenskap er en **teori** en forklaring som binder sammen mange observasjoner, og som har tålt å bli prøvd igjen og igjen. At sykdommer skyldes bakterier og virus, er også en teori." },
    `### Hva teorien ikke svarer på

Evolusjonsteorien forklarer hvordan livet har *forandret* seg. Den svarer ikke på om livet har en mening, eller på hva som er rett og galt. Det er andre slags spørsmål, og de kan ikke avgjøres med fossiler. Mange troende ser ingen motsetning mellom evolusjon og troen sin, andre gjør det. I naturfag er oppgaven å forstå hva teorien sier, og hvilke observasjoner den hviler på.`,
    { les: "Basens bok", av: "Florø, tirsdag 19. mai", tekst: "Kl. 09.00: Tolv timer siden siste melding. Ringte redningstjenesten og fortalte hva jeg vet, uten å be om noe. De har posisjonen fra 21.47. Nødpeilesenderen er ikke utløst.\n\nHan på vakt spurte om batteriet. Jeg sa at det var ventet tomt i natt. «Da ringer du klokka 21 hvis du ikke har hørt noe», sa han. «Og da rykker vi ut uansett hva du tror.»\n\nGipshånda ligger ved siden av telefonen. Den er 365 millioner år. Tolv timer burde jeg greie." }
  ], oppg: [
    { grad: 1, sp: "Skriv hvem eller hva som passer.\n\na) Reiste med *Beagle*\n\nb) Kom fram til den samme ideen i Asia\n\nc) Spor etter liv i stein", svar: "a) Charles Darwin, b) Alfred Russel Wallace, c) fossil" },
    { grad: 2, sp: "Et stoff har halveringstid på 100 millioner år. Hvor mye er igjen etter\n\na) 100 millioner år\n\nb) 200 millioner år\n\nc) 400 millioner år?", svar: "a) 50 %, b) 25 %, c) 6,25 %" },
    { grad: 3, sp: "Forskere har sammenlignet den samme biten av DNA hos fire dyr (tenkte tall). Antall forskjeller: A og B: 4. A og C: 15. B og C: 15. D og hver av de andre: 31. Tegn et slektstre. Hvilke to er nærmest i slekt?", svar: "A og B er nærmest. Treet: Først skiller D lag med de andre. Så skiller C lag med A og B. Til slutt deler A og B seg." },
    { grad: 4, sp: "«Vi har aldri funnet et fossil av en hare i fjell på 500 millioner år.» Forklar hvorfor et slikt funn ville vært et stort problem for evolusjonsteorien. Hva sier det om teorien at det *kunne* ha skjedd?", svar: "Harer er pattedyr, og pattedyr har utviklet seg fra dyr med fire bein, som kom fra fisk for rundt 370 millioner år siden. En hare før de første dyrene på land ville ikke passet inn. Funnet måtte forklares, og hvis det var ekte, måtte teorien endres. At det går an å tenke seg et funn som ville felt teorien, viser at den kan testes. Det er et krav til en vitenskapelig teori." },
    { grad: 4, sp: "Hvorfor måtte Tiktaalik ligge i fjell som var avsatt på grunt vann, og ikke bare i fjell med riktig alder?", svar: "Mellomtingen mellom fisk og landdyr ville trolig levd der vann og land møtes. Fossiler blir liggende der dyret levde eller drev i land. Fjell fra dypt hav på samme alder ville inneholdt andre dyr. Forskerne brukte altså både tid og levested i spådommen." },
    { grad: 5, sp: "Lag et svar på en halv side til en som sier: «Ingen var der for 365 millioner år siden, så ingen kan vite noe om det.» Bruk minst tre ulike slags bevis, og si hva vi *ikke* vet.", svar: "For eksempel: Vi var heller ikke til stede da et tre falt i skogen, men vi kan lese sporene. Hånda ligger i et lag med kjent rekkefølge. Askelag over og under er datert med uran, og farten på den klokka måles i laboratorier i dag. Beina i hånda følger samme mønster som hos eldre fisk og yngre landdyr, og DNA fra nålevende arter gir det samme slektstreet. Flere uavhengige metoder gir samme svar, og det er lite sannsynlig hvis alle er feil. Det vi ikke vet: hvilken farge dyret hadde, hvordan det oppførte seg, og om akkurat denne arten er vår stamfar eller en gren ved siden av." }
  ] },

  { navn: "Konvolutt 3: Den hvite ungen", ferd: ["nf9-arv"], antall: [1, 1, 2, 1, 1], inn: [
    `Klokka er 12.30. Femten og en halv time. Grete åpner den siste konvolutten og finner et fotografi av fire reveunger foran et hi. Tre er blågrå, og én er hvit. Spørsmålet er kort:

*Begge foreldrene var blå. Hvor kom den hvite fra?*

Fjellreven finnes i to farger. De fleste er brune om sommeren og hvite om vinteren. Noen få er mørke og blågrå hele året. De kalles **blårev**, og de er samme art.`,
    { f: kullet(), t: "Kullet på bildet. Foreldrene viser ikke hvitt, men de må ha hatt noe å gi videre." },
    `Mange på Darwins tid trodde at egenskaper blandet seg som maling. Da skulle ungene vært noe midt imellom, og alle forskjeller ville blitt visket ut etter noen generasjoner. Darwin så selv at det var et problem for teorien hans. Han fant aldri løsningen.

### Oppskriften i cellekjernen

Løsningen er at arv ikke er maling, men *biter*. I nesten hver celle ligger det **DNA**, et langt molekyl som ligner en vridd stige. Trinnene er laget av fire baser: A sitter alltid sammen med T, og G med C. Rekkefølgen av basene er en kode, omtrent som bitene i meldingene til Amir. Bare at her er det fire tegn i stedet for to.

Et **gen** er en strekning på DNA-et med oppskriften på noe cellen skal lage, oftest et protein. Et menneske har rundt 20 000 gener. DNA-et er kveilet opp i **kromosomer**, og mennesker har 46, fordelt på 23 par. I hvert par er det ene fra mor og det andre fra far. Derfor har du *to utgaver* av de fleste gener.`,
    { f: F.bilde("kromosom", { navn: true, anim: false, maks: 620 }), t: "Fra kromosom til DNA. Strukket ut er DNA-et i én celle omtrent to meter langt." },
    `### Dominant og vikende

Hos fjellreven styrer ett gen om pelsen blir blå eller hvit. Utgaven for blå er **dominant** og skrives med stor bokstav, B. Den vises selv om reven bare har én. Utgaven for hvit er **vikende**, b, og vises bare når reven har to.`,
    { tab: [["Genpar", "Pels", "Kan gi videre"], ["BB", "blå", "bare B"], ["Bb", "blå, men bærer", "B eller b"], ["bb", "hvit", "bare b"]], t: "To av de tre genparene ser like ut utenpå." },
    `Der er svaret på Ragnhilds spørsmål. Begge foreldrene må ha vært Bb. De bar den hvite utgaven uten å vise den. For å se hvor ofte det går slik, tegner vi et **krysningsskjema**.`,
    { f: F.krysning("Bb", "Bb", { maks: 420 }), t: "Krysningsskjema for to blå bærere. Hver rute er like sannsynlig." },
    { eks: "Hva er sjansen for at en unge av to Bb-rever blir hvit? Og er det rart at akkurat én av fire ble det?", los: ["Rutene er BB, Bb, Bb og bb. Bare **bb** er hvit: 1 av 4, altså 25 %.", "Hver unge er et *nytt* lykkehjul. Det finnes ingen kø der hver fjerde er hvit.", "Sjansen for at *alle* fire blir blå, er $0,75\\cdot 0,75\\cdot 0,75\\cdot 0,75\\approx 0,32$.", "Omtrent hvert tredje slikt kull har altså ingen hvite. Ragnhild kunne like gjerne fått et bilde uten."] },
    `### Munken som telte erter

Regelen ble funnet av Gregor Mendel, en munk som dyrket erteplanter i en klosterhage. Han krysset planter med fiolette og hvite blomster. *Alle* i første generasjon ble fiolette. Så lot han dem få avkom med seg selv, og telte: 705 fiolette og 224 hvite.

Det hvite hadde altså ikke forsvunnet. Det hadde vært gjemt. Og forholdet, 3,15 til 1, er nesten nøyaktig tre til én. Mendel skjønte at det måtte bety to utgaver av hver egenskap, én fra hver forelder. Han ga ut arbeidet i 1866. Nesten ingen forstod det før år 1900.

Legg merke til hvorfor han lyktes: Han *telte mange*. Med fire planter, som reveungene, ville han aldri sett mønsteret.

### Hvorfor søsken er ulike

**Kjønnsceller** (egg og sædceller) har bare ett kromosom fra hvert par, altså 23. Når de lages, deler cellen seg på en spesiell måte som heter **meiose**. Da er det tilfeldig hvilket av de to kromosomene i hvert par som havner hvor.`,
    { sim: "meiose", o: { p: 3, vei: "a" }, tid: .4, t: "Meiosen. Parene skiller lag, og hver kjønnscelle får ett kromosom fra hvert par. (Tegnet med bare to par.)" },
    { eks: "Hvor mange ulike kjønnsceller kan ett menneske lage, bare ut fra hvilke kromosomer som havner hvor?", los: ["For hvert par er det to muligheter. Det er 23 par.", "$2^{23}=8\\,388\\,608$, altså over åtte millioner.", "Barnet får én slik kjønnscelle fra hver forelder. I tillegg bytter kromosomene i et par biter med hverandre før de skiller lag.", "Det er derfor søsken er ulike, og her er kilden til variasjonen fra den første konvolutten."] },
    `Når egget og sædcellen smelter sammen, blir det 46 igjen. Ett av parene er **kjønnskromosomene**: oftest XX hos jenter og XY hos gutter. Noen få fødes med andre kombinasjoner. Det er en del av den naturlige variasjonen.

En sjelden gang blir det en kopieringsfeil, en **mutasjon**. Hvert barn har omtrent 70 små endringer som ingen av foreldrene har. Nesten alle er uten betydning.

### Ett gen, mange gener og livet du lever

Få egenskaper er så enkle som pelsen til reven. Høyde, hudfarge og øyenfarge styres av *mange* gener. Og miljøet er med: To planter med likt DNA blir ulike hvis bare den ene får lys. Gener setter rammer, men de er sjelden en dom.

Hos inuittene på Grønland er det en egenskap som viser hvordan alt henger sammen. Nesten alle har bestemte genvarianter som gjør at kroppen håndterer mye fett fra sel, hval og fisk godt. I Europa er de sjeldne. En mutasjon, et kosthold gjennom tusener av år, og et utvalg. Det er evolusjon hos oss, skrevet i DNA.`,
    { feil: "«Dominant betyr vanligst.»", rett: "Dominant betyr bare at én utgave er nok til å vises. Blå er dominant hos fjellreven, men på Svalbard er bare tre til fem av hundre rever blå. Der er det hvite som er vanligst, for i snøen lønner det seg." },
    { gjor: "**Du trenger:** to mynter. Skriv B på den ene siden (med en lapp) og b på den andre, på begge.\n\n1. Hver mynt er en forelder med genparet Bb. Kast begge. Det er én unge. Skriv ned genparet og fargen.\n2. Lag ti kull med fire unger i hvert.\n3. Hvor mange kull fikk nøyaktig én hvit? Hvor mange fikk ingen?\n4. Slå sammen alle 40 ungene. Hvor stor andel er hvite? Legg gjerne sammen med andre grupper.\n\n**Vurder:** Hvorfor kommer andelen nærmere 25 prosent når dere teller flere? Hva ville Mendel sagt hvis du bare hadde kastet fire ganger?", navn: "Forsøk: Ti kull med to mynter" }
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge fra størst til minst: gen, celle, kromosom, base, cellekjerne.", svar: "celle, cellekjerne, kromosom, gen, base" },
    { grad: 2, sp: "En blå rev (Bb) får unger med en hvit (bb).\n\na) Lag krysningsskjemaet.\n\nb) Hvor stor er sjansen for hvit pels?", svar: "a) Bb, Bb, bb, bb. b) 2 av 4 = 50 %" },
    { grad: 3, sp: "To hvite rever får en unge. Kan den bli blå? Forklar. (Se bort fra mutasjoner.)", svar: "Nei. Begge er bb og kan bare gi videre b. Alle ungene blir bb og hvite. Hadde en av foreldrene hatt B, ville den selv vært blå." },
    { grad: 3, sp: "Slektstavlen viser et revekull. Den fylte er hvit. Skriv genparet til begge foreldrene, og hvilke genpar de andre ungene *kan* ha.", f: F.slektstavle({ par: ["m", "k"], barn: ["m", "k*", "m", "k"] }, { nummer: true }), svar: "Begge foreldrene er blå, men har en hvit unge (bb). Den har fått én b fra hver. Foreldrene er derfor Bb begge to. De blå ungene kan være BB eller Bb. Vi kan ikke se hvilken." },
    { grad: 4, sp: "På Svalbard er omtrent 4 av 100 fjellrever blå. En student sier: «Siden blå er dominant, vil alle være blå om noen hundre år.» Forklar feilen, og beskriv et miljø der blå faktisk kunne blitt vanligst.", svar: "At en utgave er dominant, sier noe om hvordan den vises, ikke om hvor mange avkom reven får. Det er utvalget som avgjør om den blir vanligere. I snø har hvite rever trolig en fordel. Langs en kyst med lite snø, mørke steiner og tang kan en blå rev være vanskeligere å se, og der kan andelen øke." },
    { grad: 5, sp: "Det går an å ta en gentest som viser risikoen for noen sykdommer. For én arvelig sykdom finnes det behandling hvis den oppdages tidlig. For en annen finnes det ingen. Drøft om en 15-åring bør få vite resultatet i de to tilfellene. Hvem andre angår det?", svar: "Et godt svar skiller de to. Finnes det behandling, kan kunnskapen redde liv, og det taler for å få vite tidlig. Finnes det ingen, kan svaret gi mange år med bekymring, og noen vil heller velge selv når de er voksne. Søsken og foreldre deler genene, så svaret sier noe også om dem, enten de vil vite det eller ikke. En risiko er dessuten ikke det samme som at sykdommen kommer. (I Norge er det regler for når barn kan testes, og det skal gis veiledning.)" }
  ] },

  { navn: "Test deg selv", km: "KM13866", inn: [
    `De fleste feil om evolusjon er språkfeil. Vi sier at dyr «vil», «trenger» og «lærer seg», og så tror vi det selv. Prøv setningen din med ett spørsmål: *Hvem fikk flest avkom, og hvorfor?* Kan du ikke svare på det, har du ikke forklart noe.`,
    { tab: [["I stedet for", "Skriv"], ["Haren ble hvit for å gjemme seg", "Hvite harer ble sjeldnere tatt og fikk flere unger"], ["Bakterien lærte å tåle medisinen", "Bakterier som tilfeldigvis tålte den, overlevde"], ["Egenskapen hoppet over en generasjon", "Foreldrene var bærere av den vikende utgaven"]], t: "Tre setninger, rettet." },
    `Den andre vanlige feilen gjelder sannsynlighet. «25 prosent» er sjansen for *hver* unge, hver gang. Det er ikke en kvote som må gå opp i hvert kull. Skriv derfor «sjansen er», ikke «en av dem blir».`,
    { eks: "Forklar hvorfor noen insekter tåler et insektmiddel som virket godt for ti år siden.", navn: "Mønstersvar: alle fire ledd", los: ["**Variasjon:** Noen få insekter hadde en mutasjon som gjorde at de tålte middelet, *før* det ble tatt i bruk.", "**Utvalg:** Da åkeren ble sprøytet, døde de andre. De få overlevde og fikk mat og plass.", "**Arv:** Mutasjonen gikk videre til avkommet.", "**Endring:** Etter mange generasjoner, og insekter kan ha flere i året, tåler nesten alle middelet. Mer gift hjelper lite. Å veksle mellom ulike metoder hjelper mer."] },
    `### Klokka 18.00

Grete har skrevet ferdig det hun skal si til redningstjenesten. Posisjonen, klokkeslettene, hvem de er, hva slags utstyr de har, og at Amir har diabetes. Arket ligger ved telefonen. Det er tre timer til hun skal ringe.

Så plinger det.`,
    { les: "Melding fra isen", av: "tirsdag 19. mai kl. 18.00", tekst: "Vi er friske nå, alle tre. Batteriet frøs i natt og nektet å lade. Har hatt det under jakka siden i morges. Kom i gang for et kvarter siden.\n\n33 km i dag. Sum 448. −22 i dag tidlig. Det går nedover.\n\nLang forklaring når vi har mer strøm. Unnskyld. R." },
    { les: "Basens bok", av: "Florø, tirsdag 19. mai", tekst: "21 timer.\n\nSvarte: «Mottatt. Bra. Spis middag.» Ringte vakta på Grønland og sa at han kunne stryke oss av lista. Han sa at det var den beste samtalen han hadde hatt i dag.\n\nHun skrev «friske *nå*». Det ordet er ikke der for pynt. Jeg har lest meldinger i førti år.\n\nHva skjedde i natt?" },
    `Prognose 4 er avgjort. Energien var aldri problemet: En melding krever bare en halv wattime, og sola ga nok på ti minutter. Det var *temperaturen* i batteriet som tok hele dagen. De som regnet med at det var frosset, var nærmest.

Men et nytt spørsmål har dukket opp. Batteriet lå alltid innerst på kroppen til Amir. Hver kveld i tre uker hadde han passet på det. Hvorfor ikke mandag? Det får du svar på i neste kapittel, og svaret ligger ikke i batteriet.

### Prognose 5: Når er de framme?

De har gått 448 av 554 kilometer. Terrenget heller nå nedover mot østkysten, og pulkene er langt lettere enn da de startet. De tre siste dagene gikk de 20, 31 og 33 kilometer. Blir det flere spor av samme slag, eller blir det sprekker og våt snø mot kanten? Sett opp prognosen med fire ledd. Sammenlign den med prognose 1, som du laget etter åtte dager. Hvor mye smalere er intervallet blitt, og hvorfor?`
  ], oppg: [
    { grad: 1, sp: "Riktig eller galt?\n\na) Individer utvikler seg, bestander gjør det ikke.\n\nb) Mutasjoner er tilfeldige.\n\nc) Du har like mange gener fra mor som fra far, omtrent.", svar: "a) Galt, det er omvendt. b) Riktig. c) Riktig." },
    { grad: 2, sp: "En bærer (Aa) av en vikende sykdom får barn med en som ikke er bærer (AA). Hvor stor er sjansen for at et barn\n\na) blir sykt\n\nb) blir bærer?", svar: "a) 0 %, b) 50 %" },
    { grad: 3, sp: "Hvilket bevis for evolusjon handler det om?\n\na) Hvaler har rester av hoftebein.\n\nb) Finker på en øy ligner finker på nærmeste kyst.\n\nc) Bakterier i et laboratorium endrer seg over tusener av generasjoner.", svar: "a) Kroppsbygning. b) Utbredelse. c) Direkte måling." },
    { grad: 3, sp: "Finn tre feil i teksten, og rett dem: «Bjørnene trengte hvit pels, så de fikk en mutasjon. Den sterkeste bjørnen overlevde alltid. Etter noen år hadde alle bjørnene skiftet farge.»", svar: "1) Mutasjoner er tilfeldige og kommer ikke fordi de trengs. 2) Det er ikke styrke som teller, men hvem som passer best til miljøet og får flest unger. 3) Ingen bjørn skiftet farge. Bestanden forandret seg over mange generasjoner, ikke noen år." },
    { grad: 4, sp: "Lag prognose 5 med fire ledd: Når er de framme?", svar: "For eksempel: Data: 448 av 554 km er gått, altså 106 igjen. De siste dagene har dagsetappene økt fra 20 til 33 km. Modell: Rundt 33 til 37 km om dagen fordi det går nedover. Svar: 106 : 35 ≈ 3 dager, altså fredag 22. mai, dag 26. Usikkerhet: Mellom torsdag 21. og søndag 24. Forbehold: Sprekker, våt snø og vær nær kysten. Prognose 1 hadde et spenn på omtrent fem dager. Nå er spennet mindre fordi en mye kortere del av turen er ukjent, og fordi modellen har vist at den stemmer." },
    { grad: 5, sp: "Sammenlign måten Grete vet at de tre har det bra, med måten forskerne vet at gipshånda er 365 millioner år. Hva er observasjon, hva er modell, og hva kunne vist at de tok feil?", svar: "Et godt svar finner likheten: Begge bruker spor fra noe de ikke kan se. Observasjonene er meldinger, klokkeslett og batteritall. Hos forskerne er det lag, krystaller og knokler. Modellene er strømbudsjettet og farten på radioaktive klokker. Begge har flere uavhengige kilder. Grete kunne tatt feil hvis meldingen var sendt på forhånd eller av en annen. Forskerne kunne tatt feil hvis lagene var snudd eller uran hadde lekket ut. Derfor sjekker begge med mer enn én metode. Forskjellen er at Grete får fasiten når de kommer hjem." }
  ] }
  ],
  sam: ["Naturlig utvalg: variasjon, utvalg, arv, endring. Det er bestanden som forandrer seg, ikke individet.", "Mutasjoner er tilfeldige. Utvalget er det ikke.", "Nye arter oppstår når bestander skilles lenge nok. Slik vokser det biologiske mangfoldet.", "Fossiler, kroppsbygning, utbredelse, DNA og direkte målinger peker mot felles stamfedre.", "En vitenskapelig teori er en forklaring som er prøvd mange ganger og kunne ha feilet.", "Gener ligger på kromosomer. Du har to utgaver av de fleste, én fra hver forelder.", "Dominant vises med én utgave, vikende bare med to. Dominant betyr ikke vanligst.", "Meiosen og mutasjonene lager variasjonen som utvalget virker på."]
}
]];
}
