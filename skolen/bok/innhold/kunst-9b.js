/* Kunst og håndverk 9, kapittel 2: form og bokstaver */
{
const { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, STAL, TRE, MORK, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, ting, tingfig, rekke, verksted, etter, verk, steg, skisse, logg } = BOKER["kunst-9"].v;

/* ---------- Figurer ---------- */
// Knaggen i 1:1 satt ned: sett forfra og fra siden, med kile til boringen
const knagg = () => fig(640, 300, G(70, 20, 1.6, R(0, 0, 60, 120, TRE, 4) + C(30, 20, 2.5, "#fff", 1.4) + C(30, 100, 2.5, "#fff", 1.4) + C(30, 52, 10, "#c49a60") + mm(0, 128, 60, 128, "60", { under: 1, s: 12 }) + mm(-8, 120, -8, 0, "120", { s: 12 }) + mm(68, 0, 68, 52, "", { s: 12 }) + TX(82, 30, "52", { s: 12, f: BLA, v: 700 })) + TX(118, 288, "forfra", { s: 18 })
  + G(280, 20, 1.6, R(0, 0, 18, 120, TRE, 2) + G(6, 52, 1, R(0, -10, 90, 20, "#c49a60", 3), -10) + mm(0, 128, 18, 128, "18", { under: 1, s: 12 }) + strek("M18 52H98", GRA, 1.4, 'stroke-dasharray="5 4"') + TX(110, 56, "10°", { s: 12, f: ROD, v: 700 })) + TX(330, 288, "fra siden", { s: 18 })
  + G(486, 60, 1, P("M0 170H130V140L0 163Z", "#c9d2d6") + G(0, 163, 1, R(0, -20, 130, 20, TRE, 2), -10.2) + strek("M66 20V122", GRA, 12) + strek("M66 20V122", "#e9ecee", 8) + pil(98, 40, 98, 92, ROD) + strek("M-10 171H146", S, 3) + TX(66, 200, "boret loddrett,", { s: 17 }) + TX(66, 222, "klossen på kile", { s: 17 })), "Knaggen sett forfra, 60 ganger 120 millimeter med tappen 52 fra toppen, og fra siden, 18 tykk med en tapp som peker 10 grader opp. Til høyre ligger klossen på en skrå kile mens boret går rett ned.");
// Rutenett på A4: marg 2 cm, tre spalter, to mellomrom på 0,5
const rutenett = () => { const k = 1.02, X = [2, 7.833, 13.667]; const ark = (x, fyll) => G(x, 8, k, R(0, 0, 210, 297, "#fff", 1, 2) + (fyll ? "" : R(20, 20, 170, 257, "none", 0, 1.4, ROD, 'stroke-dasharray="6 4"')) + X.map(c => R(c * 10, 20, 53.3, 257, fyll ? "none" : "#dbe7ee", 0, fyll ? .8 : 0, "#b7c9d3")).join("") + (fyll || "")); return fig(640, 356, ark(60) + G(60, 8, k, mm(0, 150, 20, 150, "", {}) + TX(12, 140, "2", { s: 17, f: BLA, v: 700 }) + mm(20, 60, 73.3, 60, "5,33", { s: 17 }) + TX(75.8, 132, "0,5", { s: 15, f: ROD, v: 700 })) + TX(167, 344, "rutenettet", { s: 18 }) + ark(360, P("M20 20h111.6v150H20Z", "#d9a02e", 0) + G(76, 96, 1.1, ting(3, { uten: 1 })) + TX(20, 206, "HVEM", { s: 38, a: "start", v: 800, f: "#1d1a2f" }) + TX(20, 240, "LAGDE DEN?", { s: 27, a: "start", v: 800, f: "#1d1a2f" }) + strek("M20 252H190", "#1d1a2f", 2) + TX(20, 270, "Si fra til 9C, Straumhamn skole", { s: 9.6, a: "start", v: 600, f: "#1d1a2f" })) + TX(467, 344, "plakaten som bruker det", { s: 18 }), "Et A4-ark med 2 centimeter marg og tre spalter på 5,33 centimeter, med 0,5 centimeter mellom. Ved siden av en plakat der bildet fyller to spalter, og teksten Hvem lagde den? står under."); };
// Den villedende aksen
const akse = () => fig(620, 230, [[true, "akse fra 50"], [false, "akse fra 0"]].map(([f, t], i) => G(20 + i * 310, 10, 1, strek("M40 0V150H250", S, 2.4) + R(76, f ? 100 : 150 - 51 * 1.5, 54, f ? 50 : 51 * 1.5, "#b9c6cc") + R(166, 0 + (f ? 0 : 150 - 53 * 1.5), 54, f ? 150 : 53 * 1.5, "#b8432f") + TX(103, 172, "i fjor", { s: 17 }) + TX(193, 172, "i år", { s: 17 }) + TX(103, (f ? 100 : 73) - 6, "51 %", { s: 17 }) + (f ? TX(193, 26, "53 %", { s: 17, f: "#fff" }) : TX(193, 64, "53 %", { s: 17 })) + TX(30, 156, f ? "50" : "0", { s: 17, a: "end" }) + TX(146, 204, t, { s: 18, v: 700 }))).join(""), "De samme tallene, 51 og 53 prosent, i to søylediagram. I det første starter aksen på 50, og søylen for i år er tre ganger så høy. I det andre starter aksen på 0, og søylene er nesten like.");
// n og o og deler av dem
const deler = () => { const L = (x, y, d, w = 13) => strek(d, S, w, `transform="translate(${x} ${y})"`); return fig(640, 190, strek("M0 60H640M0 130H640", BLA, 1.6, 'stroke-dasharray="7 5"') + TX(4, 52, "x-høyde", { s: 17, a: "start", f: BLA }) + TX(4, 152, "grunnlinje", { s: 17, a: "start", f: BLA }) + [["n", "M0 64V130M0 88Q6 66 26 66Q48 66 48 90V130"], ["o", "M28 66a26 32 0 1 0 .1 0Z"], ["h", "M0 20V130M0 88Q6 66 26 66Q48 66 48 90V130"], ["b", "M0 20V130M0 98a25 32 0 1 1 0 .1"], ["p", "M0 64V174M0 98a25 32 0 1 1 0 .1"], ["u", "M0 64V104Q0 130 22 130Q42 130 48 108M48 64V130"]].map(([, d], i) => L(112 + i * 88, 0, d)).join("") + TX(170, 186, "tegn disse to først", { s: 17, f: ROD }) + pil(140, 170, 136, 142, ROD, 2) + pil(210, 170, 222, 142, ROD, 2), "Bokstavene n, o, h, b, p og u satt på grunnlinje og x-høyde. De er bygd av de samme strekene og buene."); };
const kern = () => fig(620, 150, G(20, 0, 1, TX(110, 90, "T  O  R  V", { s: 60, v: 800 }) + TX(110, 136, "like avstander", { s: 18 })) + G(330, 0, 1, [["T", 0], ["O", 42], ["R", 94], ["V", 134]].map(([b, x]) => TX(40 + x, 90, b, { s: 60, v: 800, a: "start" })).join("") + TX(130, 136, "justert for øyet", { s: 18 })), "Ordet TORV satt to ganger. Først med like store mellomrom, så med mellomrom som er justert.");
const vsnitt = () => fig(620, 210, G(80, 14, 1, R(-60, 0, 120, 140, "#ecd6a6", 5) + P("M-36 24h26l14 74l10 -74h20l-24 96h-20Z", "#a07a44") + P("M-36 24h12l22 96h-8Z", "#6f5228", 0) + TX(0, 172, "nr. 9, forfra", { s: 18 })) + G(240, 60, 1, P("M0 0H40L58 44L76 0H150V70H0Z", "#ecd6a6") + mm(96, 44, 96, 0, "9", { s: 17 }) + TX(76, 100, "snitt: 9 mm dypt", { s: 18 })) + G(450, 60, 1, P("M0 0H46L56 14L66 0H140V70H0Z", "#ecd6a6") + TX(70, 100, "vanlig skilt: 3 mm", { s: 18 })), "Trebiten med bokstaven V sett forfra, og to tverrsnitt. V-en er skåret 9 millimeter ned i treet. I et vanlig skilt er sporet rundt 3 millimeter.");

// Ærlig og manipulerende valg
const valg = () => fig(640, 236, G(10, 8, 1, R(0, 0, 296, 176, "#fff", 8, 2) + TX(148, 40, "Vil du ha nyhetsbrev?", { s: 20, v: 700 }) + R(24, 92, 116, 46, "#fff", 6, 2.4) + TX(82, 122, "Ja", { s: 20 }) + R(156, 92, 116, 46, "#fff", 6, 2.4) + TX(214, 122, "Nei", { s: 20 }) + TX(148, 214, "to like valg", { s: 19 }))
  + G(334, 8, 1, R(0, 0, 296, 176, "#fff", 8, 2) + TX(148, 34, "Ikke gå glipp av noe!", { s: 20, v: 700 }) + R(24, 54, 248, 64, "#2f6b4f", 8, 0) + TX(148, 94, "JA, SEND MEG ALT", { s: 21, v: 800, f: "#fff" }) + TX(148, 156, "fortsett uten fordeler", { s: 17, f: "#9aa3a6" }) + strek("M62 161H234", "#9aa3a6", 1) + TX(148, 214, "ett valg og en felle", { s: 19 })), "To bokser med samme spørsmål. I den venstre er ja og nei like store knapper. I den høyre er ja en stor, mørk knapp, og nei er en svak, grå linje med teksten fortsett uten fordeler.", 640);
// Brødtekst satt godt og dårlig, med streker for ordene
const brod = () => { const linjer = (x, y, b, n, h, dy, inn = 0) => seri(n, i => { let u = "", p = x + (inn && (i === 0 || i === 4) ? inn : 0), k = i * 7 + 3; const slutt = x + (i === 3 || i === n - 1 ? b * .56 : b); while (p < slutt - 8) { k = (k * 37 + 11) % 101; const w = Math.min(12 + k % 34, slutt - p); u += R(p, y + i * dy, w, h, MORK, 1, 0); p += w + 6; } return u; }); return fig(640, 236, R(10, 8, 296, 180, "#fff", 2, 1.6, GRA) + linjer(56, 26, 204, 8, 7, 19, 18) + TX(158, 216, "luft, marg og innrykk", { s: 19 }) + R(334, 8, 296, 180, "#fff", 2, 1.6, GRA) + linjer(340, 14, 284, 14, 8, 12.3) + TX(482, 216, "fulle linjer, ingen luft", { s: 19 }), "To sider med tekst vist som streker. Den venstre har brede marger, god linjeavstand og innrykk på første linje i hvert avsnitt. Den høyre er fylt til kanten med tette linjer.", 640); };

BOKER["kunst-9"].mer = [...(BOKER["kunst-9"].mer || []), () => [
{ navn: "Form og bokstaver", laer: ["å vurdere en ting etter funksjon, materiale og uttrykk", "å si hva som er sant og hva som er reklame om skandinavisk design", "å styre hva folk leser først, sist og ikke i det hele tatt", "å velge, sette og tegne skrift som sier det samme som ordene"],
  inn: [
    `Fredag 12. februar kommer det en til. Den niende er av tre og sitter på dørkarmen ved Åpent verksted. Det er skåret en V i den. Den har det blanke feltet øverst, som de andre. Men det er ingen hakk under.`,
    { f: fig(640, 220, G(90, 100, 1.1, ting(9)) + G(230, 22, 1, TX(0, 20, "Nr. 9, V-en", { s: 22, a: "start", v: 700 }) + ["Materiale: lindetre, oljet", "Mål: 80 × 92 × 24 mm", "Teknikk: skåret med kniv, pusset", "Feste: to slangeklemmer", "Midten over bakken: 91 cm", "Hakk under: ingen"].map((t, i) => TX(0, 52 + i * 27, t, { s: 19, a: "start", v: 500 })).join("")), "Registerarket for nummer 9. En kloss av lindetre på 80 ganger 92 ganger 24 millimeter med en skåret V, festet 91 centimeter over bakken, uten hakk."), stor: true },
    `Klassen venter på den tiende. Den kommer ikke. Ikke neste fredag, og ikke fredagen etter.

    «Kanskje den er syk», sier Åsne. Hun mener den som lager dem.

    «Eller ferdig», sier Tarek.`
  ],
  del: [
    { navn: "Skandinavisk design", ferd: ["kh9-skandinavisk"], antall: [2, 1, 1, 1, 1], inn: [
      `«Funksjon: ingen», står det i skjemaet. Rønnaug har skrevet ut linja i store bokstaver. «Kan en ting være uten funksjon?» spør hun. «Og i så fall: Hvem bestemte det?»

      For å svare må klassen vite hva *funksjon* er, og det spørsmålet har folk kranglet om i over hundre år.`,
      `### Form, materiale, bruk
      Den amerikanske arkitekten Louis Sullivan skrev i 1896 at **form følger funksjon**. Han mente at en bygning burde se ut som det den er til. Senere ble det en hel retning, **funksjonalismen**: Ta bort pynten, og la bruken bestemme.

      Problemet er at én bruk kan ha mange former. En stol skal bære en kropp. Det er sant for en krakk, en gyngestol og en stubbe. Når du vurderer en ting, trenger du derfor tre spørsmål, ikke ett:`,
      { tab: [["Spør om", "Eksempel på svar"], ["Funksjon: Hva skal den klare?", "Den kan stables fire i høyden."], ["Materiale: Hvordan er den laget?", "Setet er bøyd av tynne lag bjørk."], ["Uttrykk: Hva sier den?", "Den ser lett ut, nesten som den står på tå."]] },
      { rad: [{ f: F.kunstverk("dresser", { tittel: true, maks: 300 }), t: "Mål den i tankene: Hvor holder hånda når kanna er full?" }, { f: F.kunstverk("thonet", { tittel: true, maks: 200 }), t: "Finn den lengste biten tre i ett stykke." }] },
      `Begge disse er eldre enn det meste vi kaller moderne. Christopher Dresser tegnet for fabrikker allerede rundt 1879. Tekanna er en halvkule på små bein, nesten uten pynt. Michael Thonet dampet bøk til den kunne bøyes, og stolene hans ble satt sammen av få deler. Da kunne de lages i store antall, og formen kom av måten de ble laget på.`,
      `Å lage mange like etter samme oppskrift heter **serieproduksjon**. Ting som både skal brukes hver dag og være verdt å se på, kalles **brukskunst**. Det er ikke et finere eller dårligere slag kunst. Den må bare tåle oppvask.

      ### Tingen skal passe til kroppen
      **Ergonomi** er å tilpasse ting til den som bruker dem, i stedet for omvendt. Du trenger ikke være ekspert, bare måle. På en stol er det tre mål som avgjør nesten alt: høyden på setet, dybden på setet og avstanden opp til bordet. Et **polstret** sete trykkes ned når du setter deg, så mål det med noen i.`,
      { eks: "Fra gulvet til knehasen er det 43 cm på Tarek, med sko. Et sete bør ligge like høyt eller et par cm lavere, og bordplata omtrent 28 cm over setet. Stolen er 46 cm og bordet 72 cm. Passer de?", los: ["Setet er 46 – 43 = 3 cm for høyt. Kanten klemmer under lårene, og føttene står ikke støtt.", "Bordet er 72 – 46 = 26 cm over setet. Det er greit, men litt trangt.", "Senker han stolen til 43 cm, blir det 29 cm til bordet. Begge deler passer.", "Kan stolen ikke senkes, hjelper en fotstøtte på 3 cm."] },
      `### Hva var det som var så skandinavisk?
      Mellom 1954 og 1957 reiste utstillingen *Design in Scandinavia* rundt i USA og Canada med møbler, glass, tekstiler og bestikk fra Danmark, Finland, Norge og Sverige. Folk der borte så lyst tre, enkle former og ting som var laget for vanlige hjem. Bildet satte seg.

      Bak det lå en ide om **gode ting for alle**. Noen kjente navn:

      - **Alvar Aalto** (Finland) bøyde limte lag av bjørk til stolbein uten skjøt.
      - **Arne Jacobsen** (Danmark) tegnet *Myren* i 1952. Sete og rygg er ett stykke formbøyd finer.
      - **Nanna Ditzel** (Danmark) tegnet møbler og smykker og lot folk sitte på nye måter.
      - **Grete Prytz Kittelsen** (Norge) brukte emalje i klare farger på ting til kjøkkenet.
      - **Peter Opsvik** (Norge) tegnet barnestolen *Tripp Trapp* i 1972. Den vokser med barnet.

      Mange av verkene er fortsatt vernet, så her må du nøye deg med ordene. Søk dem opp, og tegn dem i skisseboka.`,
      `### Hva er sant, og hva er reklame?
      «Skandinavisk design» er blitt et salgsord. En lampe kan få merkelappen fordi den er hvit. Østerrikeren Josef Frank flyttet til Stockholm og tegnet stoffer som er stappfulle av farger og planter. Han er minst like svensk designhistorie som de lyse stolene.

      Og «for alle»? Noen av de kjente stolene koster i dag mer enn en brukt bil. Ideen var demokratisk. Prisen ble det ikke alltid.

      «Tidløs» er et annet ord som selger. Det betyr som regel at noe er femti år gammelt og fortsatt til salgs. **Idealet** om rene, lyse flater ble også til på et sted og en tid, og det finnes mange andre måter å gjøre et hjem godt på.

      ### Hvem eier en form?
      Utseendet på et produkt kan registreres hos Patentstyret. Det kalles **designvern** og varer i fem år om gangen, høyst 25 til sammen. Da kan ingen andre selge det samme uten avtale. I tillegg kan de beste møblene være vernet som åndsverk, på linje med en sang. En billig kopi av en kjent stol er derfor ikke «inspirert av». Den er en kopi.`,
      { eks: "En skole skal kjøpe stoler. Stol A koster 2000 kr og varer i 25 år. Stol B koster 600 kr og varer i 5 år. Hvilken er billigst?", los: ["A: 2000 : 25 = 80 kr i året.", "B: 600 : 5 = 120 kr i året.", "Stol A er 40 kr billigere per år, hvis den faktisk blir brukt i 25 år.", "Spør derfor også: Kan den repareres? Kommer noen til å ville ha den om femten år?"] },
      `### Å kritisere en ting
      «Den er stygg» er ikke kritikk. Det er en værmelding. God kritikk peker på noe du kan se eller prøve, og sier hva det fører til: *Ryggen er vakker, men den stopper der jeg trenger støtte.*

      Prøv det samme på de ni tingene. Selina setter opp en tabell. *Uttrykk* fyller hun ut på to minutter. Under *funksjon* blir hun sittende med blyanten i lufta.`,
      { tab: [["", "Funksjon", "Uttrykk"], ["Hullet", "?", "rolig, nesten et øye"], ["Pinnsvinet", "?", "gå vekk"], ["Skjeen", "ligner et håndtak", "noe du vil ta i"], ["Kinnet", "?", "vennlig på den ene siden"]], t: "Fra skisseboka til Selina. Legg merke til hva hun skriver om Skjeen." },
      skisse(2, "ellipser", `Et rundt glass sett litt ovenfra har en **ellipse** på toppen. Ellipsen har ingen spisser, bare myke svinger.

      Tegn en rad med tolv ellipser i en eneste fart, fra skulderen og ikke fra fingrene. Velg tre glass eller kopper, og sett dem i ulik høyde. Tegn alle på samme ark. Se at ellipsen blir *rundere* jo lenger under øynene dine den er. Er bunnen flatere enn toppen, har du byttet om.`, fig(300, 200, [[50, 30, 8], [150, 72, 15], [250, 116, 24]].map(([x, y, b]) => E(x, y, 38, b, "#fff", 2.2) + strek(`M${x - 38} ${y}l6 60a32 ${b + 3} 0 0 0 64 0l6 -60`, S, 2.2)).join("") + strek("M0 12H300", ROD, 2, 'stroke-dasharray="7 5"') + TX(10, 8, "", {}), "Tre glass i ulik avstand under øyehøyden. Ellipsen på toppen er smalest øverst og rundest nederst.")),
      verksted(5, "En knagg til ett bestemt sted", { tid: "tre skoletimer", trenger: "kloss av furu eller bjørk, 60 × 120 × 18 mm, rundstokk Ø 20 mm, 90 mm lang, en rest på 120 × 60 × 21 mm til kile, drill eller søylebor, bor 20 mm og 5 mm, ryggsag, tvinge, trelim, sandpapir P80, P120 og P180, matolje og en klut, to skruer på 40 mm.", bytt: "Rundstokken kan være en gren du har spikket rund i enden. Uten 20 mm bor bruker du det nærmeste du har, og spikker tappen til å passe.", trygt: "Spenn fast klossen. Ingen hansker ved boret, håret opp, briller på. Søylebor bruker du der du har fått opplæring og læreren sier ja." }),
      { f: knagg(), t: "Alle mål i mm. Kilen er 21 mm høy når klossen er 120 mm lang: da blir vinkelen 10 grader.", stor: true },
      `1. **Finn stedet.** Hvor hjemme eller på skolen ligger det alltid noe på gulvet? Skriv hva som skal henge der, og hvor tungt det er.
      2. **Tegn seks knagger** som løser det, på seks minutter. Bruk rektangler og sirkler. Velg én, og tegn den i 1 : 1 med mål. Målene over er et utgangspunkt, ikke en fasit.
      3. Merk opp, sag klossen, og puss kanten med P80.
      4. Lag kilen: 120 mm lang og 21 mm høy i den ene enden. Legg klossen på kilen, spenn fast, og bor hullet til tappen 12 mm dypt. Fordi klossen ligger skrått, peker tappen 10 grader opp.
      5. Bor to 5 mm hull til skruer, 20 mm fra hver ende. Nærmere enden kan treet sprekke.
      6. Rund av enden på tappen. Puss alt i trinn. Prøv uten lim, og lim så inn tappen.
      7. Olje etter at limet er tørt. Kluten legges i vann eller i en tett metallboks, for oljete kluter kan ta fyr av seg selv. Skru knaggen opp i tre, ikke bare i gipsplate.`,
      etter("knaggen har båret 2 kg i ett døgn uten at tappen har gitt seg, og tingen den er laget til, faktisk henger der etter en uke", "Er tappen løs, var hullet for stort: Vikle en tynn papirstrimmel med lim rundt. Peker den ned, lå klossen feil vei på kilen", "La formen fortelle hva som skal henge der, uten å skrive det. En knagg til nøkler og en til en vinterjakke bør ikke være like")
    ], oppg: [
      { grad: 1, sp: "Er dette mest om funksjon, materiale eller uttrykk? a) Den ser streng ut. b) Den tåler oppvaskmaskin. c) Beina er av stål.", svar: "a) uttrykk b) funksjon c) materiale" },
      { grad: 2, sp: "Hva mente Louis Sullivan med at form følger funksjon?", svar: "At det tingen eller bygningen skal brukes til, bør bestemme hvordan den ser ut." },
      { grad: 2, sp: "Fra gulvet til knehasen din er det 45 cm. Omtrent hvor høyt bør setet og bordplata være? Bruk tallene i eksempelet.", svar: "Setet 43–45 cm. Bordplata omtrent 28 cm over, altså 71–73 cm." },
      { grad: 3, sp: "En jakke til 2400 kr varer i 8 år, og en til 900 kr varer i 2 år. Hva koster de per år, og hva må du vite mer før du velger?", svar: "2400 : 8 = 300 kr og 900 : 2 = 450 kr. Du må vite om du kommer til å passe den og like den så lenge, om den kan repareres, og om du har råd til 2400 kr på en gang." },
      { grad: 4, sp: "Skriv to setninger med god kritikk av stolen du sitter på nå, én positiv og én negativ. Begge skal vise til noe man kan se eller kjenne.", svar: "For eksempel: «Setet er buet foran, så kanten ikke presser mot lårene.» «Ryggen er så glatt at jeg glir ned etter ti minutter.» Et godt svar nevner en del av stolen og hva den fører til." },
      { grad: 5, sp: "Selina skriver spørsmålstegn under funksjon for tre av tingene. Kåre skrev «ingen». Hva er forskjellen, og hvorfor er den viktig 1. juni?", svar: "Spørsmålstegn betyr at vi ikke vet. «Ingen» betyr at vi har funnet ut at den ikke har noen. Skjemaet gjør noe ukjent til et faktum. På møtet kan det brukes som grunn til å fjerne tingene, uten at noen har undersøkt det." }
    ] },

    { navn: "Grafisk design", ferd: ["kh9-grafiskdesign"], antall: [1, 1, 1, 1, 1], inn: [
      `9C vil ha tak i den som lager tingene. De bestemmer seg for en plakat. Det første forslaget har atten linjer tekst, fire skrifter og et bilde av alle ni. Jostein henger det på døra og går fem meter bort. «Jeg ser at det er noe», sier han.`,
      `### Øyet har det travelt
      Folk som går forbi en plakat, bruker et par sekunder. På den tiden kan de få med seg én ting. Din jobb er å bestemme hvilken. Det kalles **hierarki**: hva som leses først, så, og til slutt.

      Du styrer det med størrelse, kontrast, plassering og luft. Det største leses ikke alltid først. Noe lite, helt alene midt på et tomt ark, kan slå alt annet.`,
      { rad: [{ f: F.plakat("konsert", "god", { linjer: true }), t: "Tre nivåer: hva, når, resten" }, { f: F.plakat("loppemarked", "hierarki"), t: "Alt like stort, og derfor ingenting viktig" }, { f: F.plakat("loppemarked", "rotete"), t: "Fire skrifter som roper samtidig" }] },
      verk("zodiaque", "Alphonse Mucha fylte hver flate. Det virker likevel, fordi ansiktet er den eneste rolige flaten i bildet.", 340),
      `### Fem grep
      1. **Kontrast.** Lys mot mørk, stor mot liten, tykk mot tynn. Er forskjellen for liten, ser den ut som en feil.
      2. **Nærhet.** Ting som står sammen, leses sammen. Dato og klokkeslett er venner. La dem stå slik.
      3. **Linjer opp.** La kanten på bildet, overskriften og teksten møte samme loddrette linje.
      4. **Gjentakelse.** Én farge og to skrifter er nok.
      5. **Tomrom.** Luft er ikke bortkastet plass. Den peker på det som er der.`,
      `På nett finnes det et krav du kan måle: Vanlig tekst skal ha en kontrast på minst **4,5 : 1** mot bakgrunnen. Svart på hvitt er 21 : 1. Lys grå på hvitt kan være under 2 : 1, og da er det mange som ikke får lest det, også folk med friske øyne ute i sola.`,
      `### Rutenettet
      Bak de fleste aviser, nettsider og plakater ligger et **rutenett** du ikke ser. Du deler arket i spalter med litt luft imellom og lar alt begynne på en av strekene.`,
      { eks: "Et A4-ark er 21 cm bredt. Du vil ha 2 cm marg på hver side og tre spalter med 0,5 cm mellom. Hvor brede blir spaltene?", los: ["Margene tar 2 · 2 cm = 4 cm. Da er det 21 − 4 = 17 cm igjen.", "Tre spalter har to mellomrom: 2 · 0,5 cm = 1 cm. 17 − 1 = 16 cm igjen.", "16 : 3 = 5,33 cm.", "Et bilde over to spalter blir 5,33 + 0,5 + 5,33 = 11,16 cm bredt."] },
      { f: rutenett(), t: "Mål i cm. Margen er stiplet.", stor: true },
      `### Avsenderen skal kjennes igjen
      En **logo** er et fast merke. Den må virke i svart, på størrelse med en fingernegl og på siden av en buss. Derfor er de fleste gode logoer så enkle at folk sier de kunne laget dem selv. Lages merket av forbokstavene, heter det et **monogram**.

      Logoen er bare en del av den **visuelle identiteten**: fargene, skriftene, bildene og måten alt settes opp på, likt hver gang. Prøven er å dekke til navnet. Vet du fortsatt hvem som har sendt brevet, virker identiteten. Hvordan den bør være, kommer an på **målgruppa**, altså dem det er laget for. «Alle» er ikke en målgruppe. «De som tar bussen kl. 07.10» er en.`,
      `### Når tegningen forklarer
      En **infografikk** viser noe som ville tatt en halv side å si: hvordan noe virker, hvor mye, eller i hvilken rekkefølge. Skriv spørsmålet den skal svare på, før du tegner. Ta bort alle streker som ikke svarer. Sett tallet *ved siden av* det det gjelder, så leseren slipper å lete i en liste med farger.

      ### Når bildet lyver med sanne tall
      Grafisk design kan også få noe lite til å se stort ut. Begge figurene under har riktige tall. Bare den ene er ærlig.`,
      { f: akse(), t: "Sjekk alltid hvor aksen begynner.", stor: true },
      `### Når knappen vil noe annet enn deg
      På nett kan utformingen gå enda lenger. Knappen for ja er stor og grønn, og nei er en grå linje nederst. Klokka teller ned til et tilbud som begynner på nytt når du laster siden. Avmeldingen ligger fire sider inn. Dette kalles **manipulerende design**: Den er laget for at du skal gjøre noe du ikke ville ha valgt hvis valgene sto likt.`,
      { f: valg(), t: "Samme spørsmål. Den ene boksen vil ha et svar, den andre vil ha et ja.", stor: true },
      `Grepene er de samme som på en god plakat: størrelse, kontrast og plassering. Forskjellen er hvem hierarkiet hjelper.`,
      `### Prøv den før du er glad i den
      Tre prøver tar til sammen to minutter:

      - **Fem meter.** Heng den opp, gå bort, og snu deg.
      - **Mys.** Knip øynene nesten igjen. Det du fortsatt ser, er hierarkiet ditt.
      - **Tre sekunder.** Vis den til en som ikke har sett den. Skjul den. Spør: Hva handlet den om, og hva skulle du gjøre?`,
      { feil: "To forslag, og klassen diskuterer i en time hvilken farge som er finest.", rett: "Heng opp begge, og kjør tre-sekundersprøven på ti folk i gangen. Da diskuterer dere det de husket, ikke hva dere liker." },
      verksted(6, "Plakaten som blir lest", { tid: "to skoletimer", trenger: "to A4-ark, linjal, blyant, svart tusj, én farge (maling, tusj eller farget papir), saks og limstift. Eller et tegneprogram.", bytt: "Klipp store bokstaver av aviser. Da får du skrift av høy kvalitet gratis." }),
      `1. **Skriv formålet** i én setning: Hvem skal gjøre hva? Stryk alt som ikke hjelper med det. Høyst tolv ord skal igjen.
      2. Tegn **åtte frimerkeskisser**, 4 × 5,6 cm. Bruk grå klosser for tekst. Varier hvor det tomme er.
      3. Velg to. Trekk opp rutenettet svakt med blyant på A4: 2 cm marg, tre spalter på 5,33 cm.
      4. Sett bildet først, over én, to eller tre spalter. Overskriften skal være minst tre ganger så høy som den minste teksten.
      5. Bruk svart, papirets farge og *én* farge til. Bruk fargen på bare ett sted.
      6. Kjør de tre prøvene på begge. Rett det som ikke kom fram, og lag den ferdig.`,
      etter("tre av fire husker både hva den handlet om, og hva de skulle gjøre, etter tre sekunder", "Husker de bildet, men ikke budskapet, er bildet for løst knyttet til saken. Husker de ingenting, er det for mange ting: Ta bort en", "Snu regelen: Lag en plakat der det viktigste er *minst*, og få det til å virke likevel"),
      `Den ferdige plakaten til 9C har et bilde av Hullet, tre ord i stort og én linje under. Den blir hengt opp fem steder langs gata, og én på døra til Åpent verksted, så ingen som bruker verkstedet, kan unngå å se den.

      Etter to uker har de fått tre telefoner. En vil selge en hengelås. En lurer på om de tar imot flasker. Den tredje er Kåre, som vil vite om *plakatene* er søkt om.

      Den som lager tingene, svarer ikke.`,
      { tenk: "Plakaten er god. Den blir sett av hundrevis. Hvorfor kan det likevel hende at den ene de leter etter, ikke har svart? Finn så mange grunner du klarer.", svar: "For eksempel: Vedkommende vil være i fred, er redd for bot eller bråk, er bortreist, har ikke lagt merke til plakaten eller skjønner ikke at det er *sine* ting de spør etter. Kanskje når ikke en plakat fram til alle. Behold lista di." }
    ], oppg: [
      { grad: 1, sp: "Skriv disse i den rekkefølgen folk bør lese dem på en plakat: «Billetter i døra», «KONSERT», «Lørdag kl. 19».", svar: "KONSERT, Lørdag kl. 19, Billetter i døra." },
      { grad: 2, sp: "Et A3-ark er 29,7 cm bredt. Margene er 2,5 cm, og du vil ha fire spalter med 0,6 cm mellom. Hvor brede blir spaltene?", svar: "29,7 − 5 = 24,7. Tre mellomrom: 3 · 0,6 = 1,8. 24,7 − 1,8 = 22,9, og 22,9 : 4 = 5,725, altså omtrent 5,7 cm." },
      { grad: 3, sp: "Finn en nettside eller app der «ja» og «nei» ikke er like lette å se. Hvilke grep er brukt, og hvordan ville en ærlig utgave sett ut?", svar: "For eksempel: Ja er stor, farget og øverst. Nei er liten, grå og understreket. I en ærlig utgave har begge samme størrelse og kontrast og står ved siden av hverandre, og teksten sier hva du sier ja til." },
      { grad: 3, sp: "En tekst har kontrasten 3 : 1. Er det nok for vanlig tekst på nett, og hva kan du gjøre?", svar: "Nei, kravet er minst 4,5 : 1. Gjør teksten mørkere eller bakgrunnen lysere. Du kan også legge teksten på en ensfarget flate." },
      { grad: 4, sp: "Finn en plakat eller et skilt på veien hjem. Tegn hierarkiet som tre klosser, og skriv hva du ville endret for at det skulle virke på fem meter.", svar: "Et godt svar viser hva øyet ser først, hva som burde vært først, og ett bestemt grep: gjøre noe større, ta bort noe, flytte dato og sted sammen eller gi mer luft." },
      { grad: 5, sp: "Støtten til et forslag har økt fra 51 til 53 prosent. Tegn det først slik en tilhenger kunne vist det, og så slik en motstander kunne gjort det, uten å endre tallene. Hva er den ærlige utgaven?", svar: "Tilhengeren lar aksen begynne på 50, så økningen ser enorm ut. Motstanderen bruker en akse fra 0 til 100, gjerne lav og bred, så det ser flatt ut. Den ærlige starter på 0, skriver tallene på søylene og sier at økningen er to prosentpoeng. Aksen fra 0 er ikke løgn, men den kan også brukes til å skjule noe som er viktig." }
    ] },

    { navn: "Skrift og typografi", ferd: ["kh9-skrift"], antall: [2, 1, 1, 1, 1], inn: [
      `Tarek har målt V-en på nummer 9. Den er skåret ni millimeter ned i treet. På et vanlig skilt av tre er bokstavene kanskje tre. «Det er dypere enn øyet trenger», skriver han. «Du ser den like godt på tre millimeter.»`,
      { f: vsnitt(), stor: true },
      `V-en ligner på noe. Over porten til den gamle fabrikken sitter det fortsatt støpte bokstaver: VALEN MEKANISKE. Den første er bred i den ene streken og smal i den andre, og toppen har små føtter. Det er den samme V-en.`,
      `### Bokstaver har kropp
      Skrift er tegninger vi har blitt så vant til at vi ikke ser dem. Delene har navn. **Grunnlinja** er linja bokstavene står på. **X-høyden** er høyden på små bokstaver som x og o. Noe stikker opp (**overlengde**, som i b og h), og noe stikker ned (**underlengde**, som i g og p).

      De store bokstavene heter **versaler** og de små **minuskler**. Hele setninger i versaler er tunge å lese, for alle ordene får samme form: en kloss. Små bokstaver gir ordene en silhuett med topper og daler, og den kjenner du igjen før du har stavet deg gjennom.`,
      { f: F.bilde("skriftdeler", { navn: true }), stor: true },
      `De små føttene heter **seriffer**. Skrift med seriffer kalles **antikva**, og skrift uten kalles **grotesk**. Du hører ofte at den ene er lettere å lese enn den andre. Det er ikke bevist. Størrelse, linjelengde og kontrast betyr mer.`,
      { rad: [{ f: F.skrift("antikva", "Torget", { navn: true }), t: "Rolig, gammel, bok" }, { f: F.skrift("grotesk", "Torget", { navn: true }), t: "Nøytral, skilt, skjerm" }, { f: F.skrift("plakat", "Torget", { navn: true }), t: "Smal og fet, avisforside" }, { f: F.skrift("hand", "Torget", { navn: true }), t: "Uformell, noen har skrevet" }], t: "Det samme ordet, fire stemmer" },
      `### Stemmen i skriften
      «Hunder må holdes i bånd» i tynn, rosa kursiv er et ønske. I fet, svart grotesk er det en regel. Ordene er de samme. Å velge skrift er å velge tonefall, og det går galt når de to sier hver sin ting.`,
      verk("koranside", "Side fra en koran, skrevet for hånd rundt 1180. Teksten leses fra høyre mot venstre. Se på rytmen i de høye strekene.", 330),
      `I islamsk kunst er **kalligrafi**, vakker skrift, en av de viktigste kunstformene. Sultanene i Det osmanske riket hadde en *tughra*, et navnetegn der bokstavene ble til en figur alle kjente igjen. Den fungerte som underskrift, og var nesten umulig å forfalske.`,
      `### Sette tekst så den blir lest
      Den lange, jevne teksten i en bok eller en artikkel heter **brødtekst**. Den skal ikke vises fram. Merker leseren skriften, er noe galt. Det du er ute etter, er **lesbarhet**, og den kan du styre:

      - **Linjelengde:** rundt 60–65 tegn. Er linja lengre, finner ikke øyet tilbake.
      - **Linjeavstand:** litt mer enn skriftstørrelsen, for eksempel 11 punkt skrift med 14–15 punkt mellom linjene.
      - **Nytt avsnitt** viser du med et **innrykk** på første linje *eller* med en tom linje. Ikke begge deler.
      - **To skrifter** er nok. Vil du ha variasjon, bruker du størrelse og tykkelse.
      - **Kerning** er å justere avstanden mellom to og to bokstaver. En T og en O kan stå tettere enn to stammer.`,
      { f: kern(), t: "Se på hullene, ikke på bokstavene.", stor: true },
      { f: brod(), t: "Til venstre er teksten satt for å bli lest. Til høyre er den satt for å få plass til mest mulig.", stor: true },
      { regel: `Skrifter er laget av noen, og de har en **lisens**. Noen er gratis til alt, noen bare til privat bruk. Skal du trykke på ting som selges eller legge ut noe for skolen, sjekker du lisensen først. Skrifter med åpen lisens kan brukes fritt.`, navn: "Skrift er også et verk" },
      `### Tegne sin egen skrift
      Begynner du på A og jobber deg til Å, får du 29 bokstaver som ikke kjenner hverandre. Skrifttegnere begynner ofte med **n** og **o**. I n ligger stammen og buen, og i o ligger rundingen. Av de delene bygger du h, u, m, b, d, p og q.`,
      { f: deler(), t: "Samme stamme, samme bue, samme runding", stor: true },
      { feil: "Rund og flat bokstav er tegnet nøyaktig like høye. Da ser o-en ut til å være mindre enn n-en.", rett: "La rundingen gå et lite hår over x-høyden og under grunnlinja. Øyet lar seg lure, og derfor må du lure det tilbake." },
      verksted(7, "Sju bokstaver og ett ord", { tid: "to til tre timer", trenger: "rutepapir (5 mm), blyant, svart tusj i to tykkelser, linjal, passer eller noe rundt, kalkerpapir eller matpapir. Til trykk: kartong, lim, svart farge.", bytt: "I stedet for å tegne kan du klippe bokstavene av svart papir. Da må du tenke i flater, og det er ofte bedre." }),
      `1. **Finn stemmen.** Velg et sted: en svømmehall, et verksted, et bakeri, en kirkegård. Skriv tre ord om hvordan det *lyder* der.
      2. Velg pennen: Er streken jevn, eller er den tykk ned og tynn opp? Er hjørnene runde eller skarpe? Bestem det nå, og hold deg til det.
      3. Trekk grunnlinje og x-høyde på rutepapiret: 6 ruter mellom, 4 ruter over til overlengde og 3 under.
      4. Tegn **n** og **o** ti ganger hver. Velg de to som hører sammen.
      5. Bygg fem til av de samme delene, slik at du kan skrive navnet på stedet. Mangler du en bokstav, lager du den.
      6. Sett bokstavene sammen på kalkerpapir. Flytt dem til mellomrommene *ser* like store ut. Snu arket på hodet: Da ser du hullene.
      7. Tusj ordet, 20 cm bredt.`,
      etter("noen som ikke vet hvilket sted det er, kan si minst ett av de tre ordene dine når de ser det", "Ser en bokstav fremmed ut, har den fått en egen strektykkelse eller vinkel. Legg den oppå n-en, og sammenlign. Vakler ordet, er grunnlinja glemt", "Lim bokstavene opp i kartong på en plate, speilvendt, rull på farge og trykk. Eller skjær ordet ned i en leirplate"),
      `Nederst på arket for V-en fører Tarek opp: «Skrift: som over fabrikkporten.» Den som laget den, kjente altså porten godt. Det gjør de fleste i Straumhamn over førti. Fabrikken hadde nesten to hundre ansatte før den stengte i 2011.`,
      logg([["Plakaten fikk ikke svar.", "Hun eller han vil ikke bli funnet.", "Har vedkommende sett den?"], ["V-en er skåret unødig dypt.", "For at den skal vare?", "Hva er dybden god for?"], ["V-en er som på fabrikken.", "Laget av en som jobbet der.", "To hundre mulige."], ["Etter nr. 9 kom det ingen flere.", "Ni var alt som trengtes.", "Til hva?"]], "Registeret til 9C ved utgangen av februar")
    ], oppg: [
      { grad: 1, sp: "Hvilke av bokstavene i ordet «gårdshund» har underlengde?", svar: "Bare g." },
      { grad: 1, sp: "Hva er forskjellen på versaler og minuskler?", svar: "Versaler er store bokstaver, og minuskler er små." },
      { grad: 2, sp: "Skriv ordet STILLE med fire helt ulike slags bokstaver for hånd. Hvilken passer best til ordet?", svar: "Ofte tynne, små bokstaver med mye luft. Men fete, store bokstaver kan også virke, som når noen roper «STILLE!». Et godt svar sier hvilken stillhet det er snakk om." },
      { grad: 3, sp: "Tell tegnene (med mellomrom) i en vanlig linje i denne boka. Hvordan passer det med rådet om 60–65 tegn?", svar: "Svaret kommer an på om du leser på papir, skjerm eller mobil. Er linjene mye lengre, trengs det mer luft mellom dem. Er de mye kortere, hopper øyet for ofte." },
      { grad: 4, sp: "Et sykehjem skal ha et hefte. Noen foreslår tynn, lys blå skrift på 10 punkt fordi det virker rolig. Skriv et svar på to setninger, med et bedre forslag.", svar: "For eksempel: Mange på sykehjem ser dårligere, så heftet bør ha svart skrift på 16 punkt på lyst papir uten blank overflate. Ro kan vi få til med luft, god linjeavstand og få bilder i stedet." },
      { grad: 5, sp: "Tarek mener at 9 mm er dypere enn øyet trenger. Hvilke grunner kan en skiltmaker ha til å skjære så dypt? Finn to, og si hvordan klassen kan undersøke hver av dem.", svar: "For eksempel: Skiltet skal tåle vær og slitasje i mange år (se på om kantene er slitt alt, og om treet er oljet). Eller det skal gi kraftig skygge i mørke eller sidelys (prøv med lykt om kvelden). Andre grunner er mulige. Et godt svar har en grunn som kan sjekkes." }
    ] },
    ...BOKER["kunst-9"].v.ekstra.skilt()
  ],
  sam: ["Vurder ting etter funksjon, materiale og uttrykk. «Fin» er ikke en vurdering.", "Skandinavisk design er både en ide om gode ting for alle og et salgsord.", "Hierarki er rekkefølgen øyet leser i. Prøv den på fem meter, med mysing og i tre sekunder.", "Rutenett: Trekk fra margene, trekk fra mellomrommene, og del på antall spalter.", "Aksen i et søylediagram bør begynne på null.", "Skrift har stemme. Den skal si det samme som ordene.", "Tegn n og o først, og bygg resten av de samme delene.", "Et piktogram betyr én ting. En bokstav må være minst 1 cm høy for hver 2,5 meter, og helst det dobbelte."] }
]];
}
