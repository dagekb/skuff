/* Norsk 7, kapittel 9. Rammen står øverst i norsk-7.js. Uke 22 (31. mai–4. juni), avis nr. 9 kommer fredag 4. juni.
   Viktig for gåten: Fem i redaksjonen skulle levere hvert sitt språkportrett. Fire kom inn med navn, og ett kom inn signert «Ingen» (Sindre leverte aldri sitt eget).
   Boka sier ikke rett ut hva det betyr før i kapittel 10. Partallsukene får sin forklaring her: Ingen bor to steder.
   Fakta: Johan Turi (1854–1936), Muitalus sámiid birra (1910). Teksten er oversatt for boka etter utgaven på bokselskap.no. */
{
const { PAPIR, BL, OSP, OSP2, GUL, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, maskinSvg, konvolutt, uker7 } = BOKER["norsk-7"].v;
/* Hvem snakker jeg med? En person i midten og fire samtaler rundt */
const krets9 = (navn, l) => ark7(460, 250, l.map(([, , , x, y], i) => pil7(230 + (x - 230) * .3, 125 + (y - 125) * .36, 230 + (x - 230) * .52, 125 + (y - 125) * .62, l[i][2], 3)).join("") + c7(230, 125, 34, GUL, `stroke="#a67c12" stroke-width="2.6"`) + t7(230, 131, navn, { s: 16, f: "#231712" }) + l.map(([h, s, f, x, y]) => r7(x - 100, y - 31, 200, 62, `color-mix(in srgb,${f} 13%,var(--kort))`, 12, `stroke="${f}" stroke-width="2.6"`) + t7(x, y - 9, h, { s: 13.5, v: 600 }) + t7(x, y + 15, s, { s: 16 })).join(""), `${navn} snakker ulikt til ulike folk. ${l.map(q => `${q[0]}: ${q[1]}`).join(" ")}`);
/* De åtte samiske årstidene som hjul */
const hjul9 = (() => { const l = [["dálvi", "vinter", "#8fb4d6"], ["giđđadálvi", "vårvinter", "#c7dcea"], ["giđđa", "vår", "#bcd68c"], ["giđđageassi", "vårsommer", "#8fbf5f"], ["geassi", "sommer", "#5f9e4a"], ["čakčageassi", "sensommer", "#e0b84a"], ["čakča", "høst", "#d98a45"], ["čakčadálvi", "høstvinter", "#a9a3b8"]];
  const P = (r, a) => { const v = (a - 90) * Math.PI / 180; return [rd(220 + r * Math.cos(v)), rd(205 + r * Math.sin(v))]; };
  return ark7(440, 410, l.map(([, , f], i) => { const a = i * 45 - 22.5, b = a + 45; return p7(`M${P(70, a)}L${P(198, a)}A198 198 0 0 1 ${P(198, b)}L${P(70, b)}A70 70 0 0 0 ${P(70, a)}Z`, f, "#fffdf5", 3); }).join("") + l.map(([s, n], i) => { const [x, y] = P(140, i * 45); return t7(x, y - 2, s, { s: 16, f: "#1f1a14" }) + t7(x, y + 17, n, { s: 14.5, v: 600, f: "#1f1a14" }); }).join("") + t7(220, 201, "Åtte", { s: 19 }) + t7(220, 223, "årstider", { s: 17 }), "Hjul med åtte årstider. " + l.map(q => `${q[0]}: ${q[1]}`).join(", ") + ".", 440); })();
/* Språkportrett: en kropp med farger der språkene bor */
const kropp9 = (navn, z) => { const f = i => z[i] ? z[i][0] : "var(--kort)", K = `stroke="var(--ink)" stroke-width="2.6"`;
  return ark7(322, 236, p7("M92 104L52 160", "none", "var(--ink)", 25) + p7("M92 104L52 160", "none", f(3), 20) + p7("M148 104L188 160", "none", "var(--ink)", 25) + p7("M148 104L188 160", "none", f(3), 20) + p7("M88 160H118V222H88ZM122 160H152V222H122Z", f(4), "var(--ink)", 2.6) + p7("M88 92Q120 78 152 92L156 166H84Z", f(2), "var(--ink)", 2.6) + c7(120, 48, 34, f(0), K) + p7("M120 132C104 120 102 108 110 104C116 102 120 108 120 111C120 108 124 102 130 104C138 108 136 120 120 132Z", f(1), "var(--ink)", 2) + c7(109, 45, 3.4, "#231712") + c7(131, 45, 3.4, "#231712") + p7("M108 59Q120 68 132 59", "none", "#231712", 2.8) + z.map((q, i) => q ? c7(212, 26 + i * 44, 8, q[0], `stroke="var(--ink)" stroke-width="1.6"`) + t7(226, 31 + i * 44, q[1], { s: 14.5, a: "start", v: 600 }) : "").join(""), `Språkportrettet til ${navn}: ${z.filter(Boolean).map((q, i) => ["hodet", "hjertet", "magen", "hendene", "beina"][i] + " er " + q[1]).join(", ")}.`, 322); };
const port9 = (navn, z, tekst, f) => `<div style="border:3px solid ${f};border-radius:8px;background:var(--kort);padding:10px 12px;text-align:left"><b style="font-size:17px">${escT(navn)}</b>${kropp9(navn, z)}<p style="margin:.3em 0 0;font-size:15.5px;line-height:1.42">${T(tekst)}</p></div>`;
const kapittel9 = { navn: "Stemmen din", laer: ["å beskrive dialekter, slang og fagspråk uten å rangere dem", "å tilpasse språket til situasjonen", "å lese samiske tekster og snakke om verdiene i dem", "å uttale samiske navn", "å utforske sammenhengen mellom språk og hvem du er"],
  inn: [`Temaet for nr. 9 var Zofias idé. «Vi har skrevet om hva folk *mener*», sa hun. «Hva med hvordan de *låter?*»

Hun lyttet på byen i en hel uke. Hun sto i køen på butikken og på bryggekanten og utenfor lærerværelset, med blokka i hånda og hodet på skakke. Det hun kom tilbake med, var ikke tegninger. Det var lyder.`,
    { f: logg([["Mandag 31. mai", "Jeg tømte kassa. Tom, bortsett fra en maur.", "Zofia"], ["Onsdag 2. juni", "Alle i redaksjonen leverer hvert sitt språkportrett i kassa innen torsdag. Alle fem!", "Vilde"]]) }],
  del: [
    { navn: "Fem måter å si «ikke»", ferd: ["l7-dialekt", "s7-dialekt"], antall: [0, 1, 1, 1, 1], inn: [
      `«Æ veit itj kor nøkkelen e», sa Reidar.

Yusuf noterte. Han hadde en ny liste: *Ulike måter folk i Ospevik sier «ikke» på*. Så langt var han oppe i fem. Reidar er fra Namdalen, Magnhild fra Volda, kokka i kantina fra Østfold, og mormoren til Vilde er fra Toten.`,
      { tab: [["Hvem", "Fra", "Sier"], ["Reidar", "Namdalen", "Æ veit **itj**."], ["Magnhild", "Volda", "Eg veit **ikkje**."], ["kokka", "Østfold", "Jæ veit **ente**."], ["mormor", "Toten", "Je veit **itte**."], ["Vilde", "Ospevik", "Jeg vet **ikke**!"]], t: "Yusufs liste. Husk at folk fra samme sted også kan snakke ulikt." },
      `En **dialekt** er måten folk snakker på i et område. Alle som snakker norsk, har et *talemål*, også de som tror at de «ikke har noen dialekt». Vil du høre hvor noen kommer fra, bør du lytte etter tre ting:

- **Småordene.** *Jeg, eg, æ, e, je, i.* *Ikke, ikkje, itj, ente.* *Hva, ka, kva, å.* De brukes hele tida, så de røper mye.
- **Lydene.** Skarre-r bak i munnen (mye av Sørlandet og Vestlandet). Tykk l i *sol* (Østlandet og Trøndelag). Bløte konsonanter helt i sør, der *kake* blir *kage*. Myk n og l i mye av Midt-Norge og nordover: *mannj, ballj*.
- **Melodien.** Den er vanskelig å skrive ned, men du hører den før du hører ordene.

Alle dialekter har **regler**, like faste som i skriftspråket. Reidar sier aldri *itj* noe annet sted enn der det skal være. Ingen dialekt er mer riktig enn en annen, og ingen av dem er «egentlig bokmål uttalt feil». Dialektene er mye eldre enn bokmål.`,
      { eks: "«E d nån som e hjemme? Æ har itj nøkkel’n, å d regne.» Hva betyr det på bokmål, og hva kan du si om språket?", los: ["Les høyt. Øret forstår ofte før øyet.", "Oversett: *Er det noen som er hjemme? Jeg har ikke nøkkelen, og det regner.*", "Småordene *æ* og *itj* peker mot Trøndelag.", "*Regne* har mistet r-en på slutten. Skriveren følger uttalen. Det gjør mange i meldinger, og da kan du faktisk *lese* dialekten."] },
      `### Du er flerspråklig alt

Selv om du bare kan norsk, snakker du på mange måter. Zofia fulgte Yusuf en hel tirsdag.`,
      { f: krets9("Yusuf", [["Til bestevennen", "«Ass, helt sykt!»", ROD, 104, 36], ["Til rektor", "«Jeg lurte på …»", BLAA, 356, 36], ["Til lagkameratene", "«Bak deg! Spill!»", GRONN, 104, 214], ["Til bestemor, på somali", "«Haye, ayeeyo.»", LILLA, 356, 214]]), t: "Yusuf på en vanlig tirsdag" },
      `**Slang** er ord som ofte hører til en gruppe eller en alder. De viser at du er med, og de skifter fort. **Fagspråk** er de presise ordene til folk som kan noe: *innkast, bladstilk, ingress*. Noen slangord kommer fra andre språk i Norge. *Wallah* er arabisk og betyr «ved Gud», og *kul* er engelsk ({en:cool}). Da besteforeldrene våre var unge, syntes mange voksne at *kul* var et fryktelig ord. Nå er det helt vanlig.

Å bytte måte å snakke på er ikke å late som. Det er å se hvem som står foran deg. Vi pynter på ordene til en lærer av samme grunn som vi går saktere sammen med en på tre år.`,
      { feil: "Noen sier: «Hun legger om dialekten, så hun er falsk.» Andre sier: «Han har bodd her i ti år og snakker *fortsatt* rart.»", rett: "Begge tar feil. Mange beholder dialekten hele livet. Andre skifter den ut, blander to eller har én hjemme og én på skolen. Du bestemmer over din egen stemme, og de andre bestemmer over sin." },
      `### Når noen ler av stemmen din

Magnhild fortalte noe hun ikke hadde fortalt før. Da hun begynte på lærerskolen i en stor by, var det en som hermet hver gang hun åpnet munnen. *Kvifor det? Kvifor det?* Han mente det nok som en spøk. Etter to uker svarte hun ikke lenger i timene.

«Kva gjorde du?» spurte Inga.

«Eg venta til han skulle halde foredrag», sa Magnhild. «Så høyrde eg etter. Heilt stille, frå først til sist. Det var det verste han hadde opplevd. Etterpå spurde han om vi skulle ta ein kaffi.»

I Norge kan du bruke dialekt nesten overalt: på nyhetene, i Stortinget og når du svarer i timen. Det er ikke slik i alle land. Mange steder må folk legge vekk hjemmespråket sitt for å bli tatt på alvor. Men også her er det forskjell på å ha *lov* til å snakke som man vil, og å *våge* det. Den forskjellen er det de som hører på, som lager.`,
      { gjor: "Bli språkdetektiver i nærmiljøet. Velg fem ord (*ikke, hva, jeg, jente, noe*), og spør ti voksne hvordan de sier dem, og hvor de vokste opp. Lag en tabell eller et kart. Hva er vanligst? Hva overrasket dere? Spør med nysgjerrighet, og ikke herm.", navn: "Hvordan sier du det?" },
      { visste: "Nordmenn, svensker og dansker kan snakke hvert sitt språk til hverandre og likevel ha en samtale. Språkforskere diskuterer om skandinavisk egentlig er ett språk med mange dialekter. Det finnes ikke noe skarpt skille mellom *språk* og *dialekt*. Det handler like mye om historie og landegrenser som om ord." }],
      oppg: [
        { grad: 1, sp: "Dialekt, slang eller fagspråk? a) *Ho e så snill, ho mor.* b) *Pasienten har feber og høyt blodtrykk.* c) *Den låta er fyr!* d) *Æ ska hjæm.*", svar: "a) Dialekt. b) Fagspråk. c) Slang. d) Dialekt." },
        { grad: 2, sp: "Skriv på bokmål: a) *Kor ska du hen?* b) *Eg har ikkje sett ’an.* c) *Je veit itte å je ska si.*", svar: "a) Hvor skal du (hen)? b) Jeg har ikke sett ham (han). c) Jeg vet ikke hva jeg skal si." },
        { grad: 3, sp: "Du kommer for seint. Skriv beskjeden til a) bestevennen din, b) en trener, c) en du skal ha jobbintervju hos.", linjer: 5, svar: "For eksempel: a) *Løper!! 5 min* b) *Hei! Bussen er forsinket. Jeg er der ti over fem.* c) *Hei, dette er Noor. Jeg beklager, men bussen står, og jeg blir ti minutter forsinket. Passer det fortsatt?*" },
        { grad: 4, sp: "Skriv en samtale på seks replikker der to personer bruker ulik dialekt eller ulik slang og misforstår hverandre. Forklar misforståelsen etterpå.", linjer: 8, svar: "For eksempel: *«E du klar?» – «Klar for hva?» – «Vi ska no fær.» – «Hvilken ferge?»* Den ene sier *fær* og mener *fare/dra*, den andre hører *ferge*." },
        { grad: 5, sp: "Magnhild svarte på hermingen med å høre etter. Hvorfor virket det? Når ville det *ikke* ha vært nok?", linjer: 6, svar: "For eksempel: Hun ga ham det han ikke hadde gitt henne, og da så han forskjellen selv. Det hadde ikke vært nok hvis flere var med på det, eller hvis det fortsatte. Da er det mobbing, og da skal skolen gripe inn." }] },
    { navn: "Et navn med hale", ferd: ["l7-samisk"], antall: [0, 1, 1, 1, 1], inn: [
      `Inga ringte áhkku. *Áhkku* er bestemor på nordsamisk, og denne áhkku bor i Lakselv i Porsanger. Hun skal ha æren for det som skjedde etterpå.

«Hvordan skriver du navnet ditt under artiklene?» spurte áhkku.

«Inga.»

«Jaha», sa áhkku. Så ble det stille på linja, lenge.

«Det er en annen måte også», sa hun til slutt.`,
      { f: `<div style="text-align:center;font:700 64px/1.15 Georgia,'Literata',serif;letter-spacing:.02em">I<span style="color:${ROD}">ŋ</span>g<span style="color:${BLAA}">á</span></div>`, t: "Ing-ga. Trykket ligger på den første stavelsen." },
      `Torsdag skrev hun navnet med hale på n-en for første gang. Avisprogrammet svarte: *Ugyldig tegn.*

Sindre så på meldingen. Så brukte han resten av dagen på å finne en skrifttype som hadde bokstaven, og bytte den ut i hele avisa, side for side. «Det var mye arbeid for én liten hale», sa Vilde.

«Et navn skal ikke måtte rette seg etter maskinen», sa Sindre.

### Slik leser du nordsamiske navn

Det finnes flere samiske språk. I Norge er nordsamisk, lulesamisk og sørsamisk mest i bruk. Dette gjelder nordsamisk:`,
      { tab: [["Bokstav", "Lyd", "Eksempel", "Si det slik"], ["**č**", "tsj", "Čáhcesuolu (Vadsø)", "tsjah-tse-suolu"], ["**š**", "sj", "Kárášjohka (Karasjok)", "ka-rasj-johka"], ["**ŋ**", "ng i *sang*", "Porsáŋgu (Porsanger)", "por-sang-gu"], ["**c**", "ts", "čáhci (vann)", "tsjah-tsi"], ["**đ**", "th i {en:that}", "giđđa (vår)", "gith-tha"]], t: "Bokstaver som ikke er på norske tastaturer" },
      `Lakselv heter *Leavdnja* på nordsamisk og *Lemmijoki* på kvensk. Tre navn på ett sted betyr at tre folk har bodd der lenge nok til å kalle det noe.

### En stemme fra 1910

Johan Turi (1854–1936) var jeger og reindriftssame. Boka hans, *Muitalus sámiid birra* (en fortelling om samene), regnes som den første boka som er skrevet på samisk av en same om samenes eget liv. Han skrev den fordi han var lei av at andre skrev feil. Slik begynner den:`,
      { les: "Fortelling om samene", av: "Johan Turi, 1910. Fritt oversatt fra nordsamisk og forkortet for denne boka", tekst: `Jeg er en same som har gjort alt slags samisk arbeid, og jeg kjenner alt ved samenes forhold.

Når en same kommer inn i et lukket rom, forstår han ikke stort, for vinden får ikke blåse mot nesa hans. Tankene hans flyter ikke når det er vegger rundt og tett over hodet. […] Men når en same er på høye fjell, da har han en ganske klar forstand. Og hvis det fantes et møtested der oppe på et høyt fjell, så kunne nok en same forklare sine egne saker riktig godt.

Jeg har tenkt at det ville være best om det fantes ei bok der alt om samenes liv og forhold var skrevet ned.` },
      { eks: "Hvilke verdier kommer til uttrykk i teksten til Turi?", los: ["Verdier står sjelden rett ut. Jeg ser etter hva fortelleren setter høyt, og hva han savner.", "*Vinden får ikke blåse mot nesa* og *på høye fjell*: Naturen er ikke bare et sted å være. Den er en måte å *tenke* på. Verdi: nærhet til naturen.", "*Gjort alt slags samisk arbeid*: Han stoler på det han har erfart. Verdi: kunnskap du får med hendene.", "*Forklare sine egne saker*: Verdi: å få fortelle om seg selv med sin egen stemme."] },
      `Han sier også noe til den som bestemmer hvor møtene skal holdes. Hvis noen virker dumme inne på kontoret ditt, er det kanskje ikke dem det er noe galt med. Kanskje er det rommet.

### Når naturen er kalenderen

I samisk tradisjon har året åtte årstider. De har ingen datoer. De begynner når snøen, reinen og lyset sier fra.`,
      { f: hjul9, t: "Åtte årstider på nordsamisk" },
      `### Det som nesten ble borte

I mer enn hundre år prøvde den norske staten å gjøre samer, kvener og skogfinner helt norske. Barna fikk ikke bruke språket sitt på skolen. Det kalles **fornorsking**. Mange foreldre sluttet å snakke samisk til barna sine, ikke fordi de ikke var glad i språket, men for at barna skulle slippe å ha det vondt. I 2018 ba Stortinget en kommisjon om å undersøke det som hadde skjedd. Den la fram rapporten sin i 2023.

Áhkku var sju år da hun begynte på internatskole. Da hun fikk barn selv, snakket hun norsk til dem. «Mamma kan nesten ikke samisk», sa Iŋgá. «Så jeg lærer av áhkku. På telefonen. Hun hopper over ett ledd.»

«Hvilket ord lærte du sist?» spurte Zofia.

«*Muitalit*», sa Iŋgá. «Det betyr å fortelle.»`,
      { feil: "Mange leser samiske tekster som om alt handler om gamle dager.", rett: "Samisk kultur lever nå: i rap, romaner, filmer, dataspill, nyheter og klasserom. En tekst om å skrive navnet sitt i avisprogrammet er like samisk som en tekst om rein." },
      { gjor: "Finn tre samiske stedsnavn på et kart eller på norgeskart.no. Øv på uttalen to og to. Finn ut hva navnene betyr (*johka* = elv, *jávri* = innsjø, *várri* = fjell, *njárga* = nes, *vuotna* = fjord). Spør gjerne noen som kan språket: «Sier jeg det riktig?»", navn: "Kart med lyd" }],
      oppg: [
        { grad: 1, sp: "Hvilken lyd er det? a) č b) š c) ŋ d) c", svar: "a) tsj b) sj c) ng d) ts" },
        { grad: 2, sp: "Hvilket navn passer? *Rom-sa, Ing-ga, Ka-rasj-johka, Por-sang-gu.* a) Kárášjohka b) Romsa c) Iŋgá d) Porsáŋgu", svar: "a) Ka-rasj-johka b) Rom-sa c) Ing-ga d) Por-sang-gu" },
        { grad: 3, sp: "Hva mener Turi med at vinden ikke får *blåse mot nesa*? Forklar med egne ord, og si noe om et sted der *du* tenker best.", linjer: 5, svar: "For eksempel: Han mener at han trenger å være ute og kjenne været for å tenke klart. Inne blir tankene stengt. Selv tenker jeg best når jeg går." },
        { grad: 4, sp: "Hvilken verdi er viktigst i det Sindre gjør for Iŋgá? Hvilken er viktigst i det áhkku gjør på telefonen? Grunngi.", linjer: 5, svar: "For eksempel: Sindre viser respekt: Han forandrer programmet i stedet for navnet. Áhkku tar vare på språket og gir det videre, og hun bruker tid på det." },
        { grad: 5, sp: "Iŋgás navn ble avvist av et program. Skrivemaskinen til Ingen kan ikke si å. Skriv en tekst på 120–150 ord om å ha en stemme som ikke passer inn i maskinen.", linjer: 12, svar: "Vurder teksten selv: Har den ett bestemt øyeblikk? Har du brukt et virkemiddel, og bare ett? Slutter den et sted som overrasker litt?" }] },
    { navn: "Fem portretter", ferd: ["l7-identitet"], antall: [1, 0, 0, 1, 1], inn: [
      `Et **språkportrett** er en tegning av en kropp der du fargelegger språkene dine der de bor. Noen språk bor i hodet. Noen bor i magen. Zofia hadde trykt opp fem tomme kropper, én til hver i redaksjonen, og Vilde hadde skrevet fristen i loggboka med utropstegn.

Torsdag ettermiddag lå det fem ark i kassa.`,
      { f: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;max-width:640px;margin:0 auto">${port9("Vilde", [["#f2b8a2", "bokmål, fort"], ["#f3dc8a", "Toten"], ["#cfe0c0", "matord"], ["#bcd4ea", "engelsk"], ["#e6e0d2", "nynorsk"]], "Jeg trodde ikke jeg hadde noe å fargelegge. Så ringte jeg mormor. Hun sa «itte» fire ganger på ett minutt. Nå bor det en flekk Toten i hjertet.", ROD)}${port9("Yusuf", [["#bcd4ea", "norsk, tall"], ["#dcc3ea", "somali"], ["#cfe0c0", "arabisk"], ["#f2b8a2", "engelsk"], ["#f3dc8a", "fotball"]], "Jeg teller på norsk og blir trøstet på somali. Ayeeyo sier at jeg har norsk aksent. Læreren sier at jeg ikke har noen. Det er 1–1.", BLAA)}${port9("Zofia", [["#cfe0c0", "norsk"], ["#f2b8a2", "polsk"], ["#f2b8a2", "polsk"], ["#f3dc8a", "tegning"], ["#cfe0c0", "norsk"]], "Når jeg slår meg, sier jeg «au». Når jeg virkelig slår meg, sier jeg «o kurczę». Når jeg ikke finner ordet på noen av språkene, tegner jeg det.", LILLA)}${port9("Iŋgá", [["#f3dc8a", "norsk"], ["#bcd4ea", "nordsamisk"], ["#f3dc8a", "norsk"], ["#bcd4ea", "tastatur: ŋ"], ["#cfe0c0", "engelsk"]], "Samisk er en liten farge hos meg. Men den vokser. Jeg fyller på hver søndag klokka seks.", ORA)}</div>`, t: "Fire av arkene" },
      `Det femte arket var ikke fargelagt. Det var skrevet på maskin.`,
      { f: maskin(`Noen ord bor bare ett sted.

Der jeg er i dag, spiser vi frokost klokka halv ett. Der jeg er neste uke, heter det noe annet. Jeg sier aldri feil. Jeg bytter i døra.

Hun som tok med seg ordene, kom med én koffert og en maskin som ikke kunne si å. Nå er hun borte. Ordene ble igjen.

Jeg bruker dem hver gang jeg er der, så de ikke skal tro at de er glemt.

Ingen`, { rot: .5 }), t: "Det femte arket" },
      `Zofia la de fem arkene på rad på bordet. Hun så på dem lenge. Leppene hennes beveget seg litt, som om hun telte. Så tok hun limstiften og begynte å sette opp siden.

Yusuf så på arkene. Så så han på Zofia. Iŋgá så ut av vinduet, på ospa.

Ingen sa noe.

### Hva er identitet?

**Identitet** er svaret på spørsmålet *Hvem er jeg?* Det er ikke ett svar, men mange på en gang: datter, målvakt, fra Porsanger, redd for edderkopper. Språket er en av de sterkeste trådene, for det er med på nesten alt vi gjør. Det første ordet du lærte, sa noen som var glad i deg.`,
      { eks: "Hva forteller de fem portrettene om sammenhengen mellom språk og identitet? Pek på bevis.", los: ["Språk hører til *mennesker*: Vilde og mormor, Yusuf og ayeeyo, Iŋgá og áhkku, Ingen og «hun som tok med seg ordene».", "Språk hører til *følelser*: Yusuf blir trøstet på somali. Zofia bytter språk når det gjør skikkelig vondt.", "Språk hører til *steder*: Ingen bytter i døra.", "Språk kan *vokse* og *bli borte*. Iŋgá fyller på. Ingen bruker ordene for at de ikke skal bli glemt. Å snakke kan være en måte å ta vare på noen på."] },
      `### Språkene i Norge

**Språkloven** gjelder fra 2022. Den sier hvem som har ansvar for språkene i landet.`,
      { tab: [["Språk", "Hva loven sier, og litt til"], ["**norsk**", "Hovedspråket i Norge. Bokmål og nynorsk er likeverdige skriftspråk."], ["**samiske språk**", "Språkene til urfolket. De er likeverdige med norsk."], ["**norsk tegnspråk**", "Et eget språk med egen grammatikk, der hender, ansikt og kropp er med. Ikke pantomime, og ikke likt i alle land."], ["**kvensk**", "Språket til kvenene, en nasjonal minoritet. I slekt med finsk. Godkjent som eget språk i 2005."], ["**romani og romanes**", "Språkene til to nasjonale minoriteter, romanifolket (taterne) og rom."]], t: "Det offentlige skal verne og fremme disse språkene" },
      `I tillegg snakkes det godt over hundre andre språk i norske hjem, for eksempel polsk, somali, urdu, ukrainsk, arabisk og litauisk. Hjernen har god plass. Et barn som får høre to språk, lærer to språk.

Jonatan fra elevrådet kom innom redaksjonen og sa at de hadde glemt noen. Hjemme hos ham snakker ingen med munnen, for begge foreldrene er døve. «Tegnspråk er morsmålet mitt», sa han. «Norsk lærte jeg i barnehagen. Folk spør om jeg kan *si noe* på tegnspråk. Det er som å be en franskmann si noe på fransk. Hva da? Brød?»

De trykte portrettet hans på baksiden. Hele kroppen var fargelagt i samme farge, med en liten prikk til engelsk.`,
      { feil: "Mange spør den som har to språk eller to land: «Hva er du *mest*?»", rett: "Det er som å spørre en trapp om den er mest oppover eller nedover. Man kan være helt norsk *og* helt polsk. Man kan også ha to hjem uten å være halvt hjemme i noen av dem. Spør heller: *Når bruker du hvilket språk?* Da får du en fortelling i stedet for et tall." },
      `### Ord på reise

Språk låner av hverandre hele tida. Norsk har fått *sjokolade*, *robot* og *kajakk* fra tre forskjellige kanter av verden. Til gjengjeld har engelsk fått *ski*, *fjord* og *slalom* av oss. Ordet *tundra* kom trolig til oss via russisk fra et samisk språk på Kolahalvøya, så landskapet du ser for deg når du leser det, har et samisk navn. Et ord som har reist langt, er ikke mindre ekte.`,
      { f: uker7(14, 22, { 14: "Skolen klokka sju", 16: "Tre prikker", 18: "Et rom uten lyd", 20: "Seks svar og et dikt", 22: "Det femte arket" }), t: "Tidslinja på Veggen fredag 4. juni" },
      `«Der jeg er i dag», leste Yusuf en gang til. «Der jeg er neste uke.» Han så på tidslinja. 14, 16, 18, 20, 22. Han så på den strøkne lappen, *Nattarbeider?* Så tok han en ny lapp, skrev *To hjem*, og hengte den forsiktig opp.

Så gjorde han noe han aldri hadde gjort før. Han la fra seg blyanten.`,
      { snakk: "Yusuf vet noe nå, og han velger å ikke skrive det ned. Når er det klokt å la være å si det man har funnet ut? Når er det feil?" }],
      oppg: [
        { grad: 1, sp: "Hvilket språk er det? a) Språkene til urfolket i Norge. b) Et språk der hender, ansikt og kropp er med. c) Et språk i slekt med finsk, godkjent i 2005.", svar: "a) Samiske språk. b) Norsk tegnspråk. c) Kvensk." },
        { grad: 2, sp: "Tegn ditt eget språkportrett. Ta med dialekt, språk du har lært, språk du bare kan litt av, og «språk» som musikk eller fotball. Skriv to setninger under.", linjer: 3, svar: "Det finnes ingen fasit. Sjekk at du har skrevet *hvorfor* språket bor akkurat der på kroppen." },
        { grad: 3, sp: "«Jeg bytter i døra.» Hva betyr det? Hvilket virkemiddel er det?", linjer: 3, svar: "For eksempel: Den som skriver, bruker ulike ord to steder og skifter med en gang han eller hun kommer inn. Døra er et bilde (en metafor) på overgangen mellom to hjem." },
        { grad: 3, sp: "Hvilke spor fra tidligere kapitler får en forklaring i det femte arket? Finn tre.", linjer: 4, svar: "1. *Frokost klokka halv ett*: Det er et dansk ord noen har tatt med seg. 2. Maskinen uten å: Den kom med en person fra Danmark. 3. Tekstene kommer annenhver uke: Den som skriver, bor to steder." },
        { grad: 4, sp: "Hvorfor ville staten at samer og kvener skulle slutte med språkene sine, og hva mistet folk? Sammenlign med «Jeg bruker dem … så de ikke skal tro at de er glemt».", linjer: 6, svar: "For eksempel: Staten mente at alle i Norge skulle være like og snakke norsk. Folk mistet ikke bare ord, men også samtaler med besteforeldrene, sanger og navn. Den som skriver det femte arket, holder ordene i live ved å bruke dem. Det er det motsatte av fornorsking." },
        { grad: 5, sp: "Skriv en tekst på 150–200 ord med tittelen «Ett ord». Velg et ord som betyr noe i familien din eller i vennegjengen, og som andre kanskje ikke forstår. Hvor kommer det fra? Hvem sa det først? Når brukes det?", linjer: 7, svar: "Vurder selv: Kan leseren *høre* noen si ordet? Er det med ett bestemt øyeblikk? Har du forklart nok, men ikke alt?" }] }],
  sam: ["**Dialekt** viser ofte hvor du er fra, **slang** hvem du er sammen med, og **fagspråk** hva du kan. Ingen dialekt er mer riktig enn en annen.", "Å skifte måte å snakke på er å se hvem du snakker med.", "**Nordsamisk uttale:** č = tsj, š = sj, ŋ = ng, c = ts. Trykket ligger på første stavelse.", "**Verdiene** i en tekst finner du i det folk gjør og savner.", "**Fornorsking** var statens forsøk på å gjøre samer og kvener norske.", "**Språkloven** (2022): Samiske språk er likeverdige med norsk. Norsk tegnspråk, kvensk, romani og romanes skal vernes og fremmes."] };
BOKER["norsk-7"].mer = [...(BOKER["norsk-7"].mer || []), () => [kapittel9]];
}
