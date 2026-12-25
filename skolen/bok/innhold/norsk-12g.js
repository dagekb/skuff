/* Norsk VG2, kapittel 7: fagartikkelen (s12-fagartikkel, s12-rede-drofte, s12-litterar-artikkel, s12-tekstbinding, s12-nyansere). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, ring12, merk12, trakt12, lag12, funn12, vers12, soyler12, setn12 } = BOKER["norsk-12"].v;

/* Avsnittet som en vekt: rede og drøfte */
const vekt12 = (() => {
  const L = (x, t, l, f) => r12(x, 96, 236, 84, `color-mix(in srgb,${f} 17%,var(--kort))`, 7, `stroke="${f}" stroke-width="2.4"`) + t12(x + 118, 123, t, { s: 19, v: 700, f }) + l.map((q, i) => t12(x + 118, 146 + i * 21, q, { s: 17, v: 500 })).join("");
  return ark12(640, 262, r12(150, 10, 340, 58, "color-mix(in srgb," + GRA12 + " 14%,var(--kort))", 7, `stroke="${GRA12}" stroke-width="2"`) + t12(320, 34, "Gjøre rede for", { s: 19, v: 700 }) + t12(320, 56, "det leseren må vite før vi kan veie", { s: 17, v: 500 }) + p12("M320 68v18", "none", "var(--ink)", 2.5) + p12("M130 86h380M130 86v10M510 86v10", "none", "var(--ink)", 2.5) + L(12, "Argument for", ["Latteren rammer", "dommeren"], BLA12) + L(392, "Motargument", ["Latteren rammer", "også bakeren"], ROD12) + p12("M130 180v16h380v-16M320 196v12", "none", "var(--ink)", 2.5) + r12(96, 208, 448, 46, `color-mix(in srgb,${GRO12} 20%,var(--kort))`, 7, `stroke="${GRO12}" stroke-width="2.4"`) + t12(320, 237, "Avveining: Hva veier tyngst, og hvorfor?", { s: 19, v: 700, f: GRO12 }), "Redegjørelsen øverst gir leseren det som trengs. Så kommer argument for (latteren rammer dommeren) og motargument (latteren rammer også bakeren). Nederst binder avveiningen dem sammen: Hva veier tyngst, og hvorfor?");
})();

/* Styrken på påstander */
const styrke12 = (() => {
  const K = [["Det kan tenkes at diktet kanskje", "for vagt", GRA12, 90], ["Slutten kan leses som", "forsiktig", BLA12, 200], ["Verbene tyder på at", "passe", GRO12, 330], ["Teksten viser at", "sterkt, krever godt belegg", OKER12, 450], ["Alle dikt fra denne tida", "for bastant", ROD12, 560]];
  return ark12(640, 268, K.map(([a, b, f, w], i) => { const y = 8 + i * 52; return r12(8, y + 24, w, 14, f, 4) + t12(8, y + 17, a + " …", { s: 18, a: "start", v: 700 }) + t12(632, y + 17, b, { s: 17, a: "end", v: 500, f }); }).join(""), "Fem formuleringer fra svakest til sterkest: Det kan tenkes at diktet kanskje (for vagt), Slutten kan leses som (forsiktig), Verbene tyder på at (passe), Teksten viser at (sterkt, krever godt belegg), Alle dikt fra denne tida (for bastant).");
})();

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Bakeren", f: lag12(7), laer: ["å bygge opp en fagartikkel med tydelige avsnitt og saklig tone", "å gjøre rede for noe og drøfte noe, og å vite hvilken av delene du driver med", "å skrive en litterær tolkning med tese og belegg", "å binde setninger og avsnitt sammen", "å si akkurat så mye som du kan vise"],
  inn: [`Noen blir straffet for det en annen har gjort. På norsk sier vi da at man *retter baker for smed*. Uttrykket kommer fra et dikt på vers. Det sto i et ukeblad i København i 1784, skrevet av en mann som var syk og hadde lite penger.

I dette kapitlet skal du lese diktet, se to elever skrive fagartikkel om det og finne ut hvorfor den ene artikkelen er bedre. Så skal du skrive din egen.`,
    { f: funn12(7, "Smeden og Bageren", [["Skrevet", "1784"], ["Av", "Johan Herman Wessel (1742–1785) fra Vestby"], ["Sjanger", "komisk fortelling på vers"], ["Trykt i", "Wessels eget ukeblad, *Votre Serviteur Otiosis* (omtrent: Deres tjener, dere som har tid til overs)"], ["Veien hit", "Ukebladet gikk dårlig, men diktet ble folkelesning. Uttrykket lever også hos folk som aldri har hørt om Wessel."]]) }],
  del: [
    { navn: "Et svar på noe", ferd: ["s12-fagartikkel"], km: "KM14219 KM14216", inn: [
      { les: "Smeden og Bageren, første del", av: "Johan Herman Wessel, 1784", dikt: true, tekst: `Der var en liden Bye, i Byen var en Smed,
Som farlig var, naar han blev vred.
Han sig en Fiende fik; (dem kan man altid faae,
Jeg ingen har, det gaae
Min Læser ligesaa!)
Til Uhæld for dem begge to
De træffes i en Kroe.
De drak (jeg selv i Kroe vil drikke;
For andet kommer jeg der ikke.
Anmærk dog, Læser! dette:
Jeg immer gaaer paa de honette.)
Som sagt, de drak,
Og efter mange Skieldsord, hidsigt Snak,
Slaaer Smeden Fienden paa Planeten,
Saa stærkt var dette Slag,
At han saae ikke Dag,
Og har ei siden seet’en.` },
      `*Immer* er alltid, *honette* er skikkelige, og *Planeten* er hodet. Smeden blir arrestert og tilstår. Alt er klart for dødsdom. Da kommer fire borgere til dommeren. Byen trenger smeden sin, sier de, og den døde blir ikke levende igjen uansett. Dommeren innvender at det må bøtes liv for liv. Det har de tenkt på:`,
      { les: "Smeden og Bageren, siste del", av: "Johan Herman Wessel, 1784", dikt: true, tekst: `«Her boer en arm udlevet Bager,
Som Pokker snart desuden tager.
Vi har jo to, om man den ældste tog af dem?
Saa blev jo Liv for Liv betalt.» –
«Ja,» sagde Dommeren, «det Indfald var ei galt.
Jeg Sagen at opsette nødes;
Thi i saa vigtigt Fald man maae sig vel betænke,
Gid vores Smed jeg Livet kunde skienke!
Farvel godt Folk! jeg giør alt, hvad jeg kan.» –
«Farvel velvise Mand!» –

Han bladrer i sin Lov omhyggelig;
Men finder intet der for sig,
Hvorved forbuden er, for Smed at rette Bager;
Han sin Beslutning tager,
Og saa afsiger denne Dom:
(Hvem, som vil høre den, han kom!)

«Vel er Grovsmeden Jens
For al Undskyldning læns,
Og her for Retten selv bekiendte,
Han Anders Pedersen til Evigheden sendte;
Men da i vores Bye en Smed vi ikkun have,
Jeg maatte være reent af Lave,
Ifald jeg vilde see ham død.
Men her er to, som bager Brød.»

«Thi kiender jeg for Ret:
Den ældste Bager skal undgielde det,
Og for det skedte Mord med Liv for Liv bør bøde,
Til velfortiente Straf for sig
Og ligesindede til Afskye og til Skræk.»
Den Bager græd Guds jammerlig,
Da man ham førte væk.

Moral.
Beredt til Døden altid vær!
Den kommer, naar du mindst den tænker nær.` },
      `*Udlevet* er utslitt, *ikkun* er bare, og *reent af Lave* er helt på jordet.

### Hva er en fagartikkel?

En fagartikkel formidler kunnskap om et avgrenset emne til en leser som ikke kan det fra før. I norskfaget handler den om tekst eller språk. Leseren din er ikke læreren, for hun kan jo dette. Tenk deg en interessert elev på en annen skole. Hun har hørt om Wessel, men ikke lest diktet. Da skjønner du hva som må forklares.`,
      { f: trakt12([["Tittel og innledning", "Hva skal vi finne ut?"], ["Bakgrunn", "Hva må leseren vite?"], ["Hoveddel", "Ett poeng per avsnitt"], ["Avslutning", "Hva fant vi ut?"]]), t: "Artikkelen smalner. Innledningen kan nevne tida og sjangeren. Avslutningen skal lande på ett svar." },
      `**Innledningen** gjør tre ting på få linjer: vekker interesse, presenterer teksten (forfatter, tittel, årstall, sjanger) og sier hva artikkelen skal vise. Den siste setningen er den viktigste. Uten den vet ingen, heller ikke du, om du kom fram.

**Avsnittene** har én hovedtanke hver. Den står gjerne først, i en *temasetning*. Resten forklarer eller gir eksempler. Leser du bare temasetningene i en god artikkel, har du et sammendrag.

**Fagordene** forklares første gang de brukes, men kort: «Diktet er en komisk fortelling, altså en historie på vers med en poengtert slutt.» En definisjon sier hva noe *er*. «Ironi er noe Wessel bruker mye» sier ingenting om hva ironi er.

**Avslutningen** svarer på spørsmålet fra innledningen med det du nå vet. Den er ikke stedet for en ny idé, men heller ikke for å gjenta alt.`,
      `### Saklig tone

Saklig betyr ikke kjedelig. Du kan gjerne skrive at dommeren er feig, hvis du viser det. Det du skal unngå, er å smugle inn meninger med små ord.`,
      { tab: [["Synsing", "Saklig"], ["Det er jo helt sprøtt at bakeren blir drept.", "Dommen er absurd: Bakeren har ikke gjort noe, og alle vet det."], ["Dessverre var folk ganske dumme på den tida.", "Borgerne resonnerer logisk ut fra et galt utgangspunkt."], ["Wessel er en kjempemorsom forfatter.", "Komikken bygger på avstanden mellom rolig språk og grusomt innhold."]] },
      { eks: `Skriv en innledning til en fagartikkel om «Smeden og Bageren». Spørsmålet er hvordan diktet får oss til å le av en urett.`, los: [
        `**Vekk interesse:** Uttrykket *å rette baker for smed*, som leseren kjenner.`,
        `**Presenter:** Wessel, 1784, komisk fortelling på vers.`,
        `**Si hva du skal vise:** At det er språket til dommeren vi ler av, og hvorfor det betyr noe.`,
        `**Sett sammen:** «Å rette baker for smed er å straffe den uskyldige. Uttrykket kommer fra ‘Smeden og Bageren’ (1784), en komisk fortelling på vers av Johan Herman Wessel. En uskyldig mann blir henrettet, og leseren ler. Denne artikkelen undersøker hvordan Wessel får det til, og hvem det er vi ler av.»`] },
      { gjor: `Nå skal den gamle teksten fra ditt eget sted bli til en fagartikkel.

1. Skriv spørsmålet ditt i én setning. Det må være noe teksten kan svare på.
2. Skriv fire temasetninger, én for hvert avsnitt i hoveddelen.
3. Noter ett sitat eller én opplysning under hver.
4. La en annen lese bare temasetningene og fortelle deg hva artikkelen kommer til å si.`, navn: "Din egen tekst: planen" }
    ], oppg: [
      { grad: 2, sp: `Hvilken setning er en definisjon? Forklar hvorfor de to andre ikke er det.

a) Ironi er vanlig i diktene til Wessel.
b) Ironi er når det som blir sagt, tydelig ikke er det som blir ment.
c) Ironi er for eksempel når dommeren kalles klok.`, svar: `b) er en definisjon, for den sier hva ironi er. a) sier hvor ironi finnes, og c) gir et eksempel. Et eksempel er nyttig, men det må komme etter definisjonen.` },
      { grad: 3, sp: `Lag temasetninger til to avsnitt: ett om fortelleren som avbryter seg selv i parentes, og ett om dommen.`, svar: `For eksempel: «Fortelleren stikker stadig hodet inn i sin egen fortelling.» «Dommen er formulert på feilfritt juristspråk, og det er nettopp det som gjør den gal.» Begge sier noe avsnittet deretter kan vise med sitat.` },
      { grad: 4, sp: `Skriv et avsnitt på 100–130 ord om parentesene i første del av diktet. Begynn med temasetningen, og bruk ett sitat.`, svar: `Eksempel: «Fortelleren stikker stadig hodet inn i sin egen fortelling. Midt i kneipescenen må han forsikre om at han selv bare går på kro for å drikke, og at han holder seg til ‘de honette’. Opplysningen har ingenting med drapet å gjøre. Likevel er den viktig, for den bestemmer tonen. En forteller som er så opptatt av sitt eget rykte, er ikke rystet over det han forteller. Dermed får leseren lov til å le. Samtidig blir det tydelig at han hører hjemme blant borgerne i byen: Også han tenker først på hvordan det ser ut. Når fire av dem seinere foreslår å drepe bakeren, er det med den samme rolige stemmen.»` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Vite og veie", ferd: ["s12-rede-drofte"], km: "KM14219", inn: [
      `Nesten alle oppgaver til en fagartikkel ber om to ting. Du skal *gjøre rede for* det leseren må vite, og *drøfte* det vi kan være uenige om. Ordene står gjerne i samme setning, som her:

> Gjør rede for hvordan Wessel får leseren til å le i «Smeden og Bageren», og drøft hva diktet sier om rettferdighet. Sett teksten inn i sin tid.

Mange elever svarer på bare den første halvdelen. De forteller hva som skjer, finner tre virkemidler og er ferdige. Da har de vist at de har lest, men ikke at de har tenkt.`,
      { f: vekt12, t: "Redegjørelsen er grunnmuren. Drøftingen er avveiningen nederst, ikke de to boksene i midten." },
      `### Kan det slås opp?

En enkel prøve skiller de to oppgavene. Kan svaret *slås opp*, er det en redegjørelse. Må svaret *begrunnes*, er det en drøfting.`,
      { tab: [["Kan slås opp", "Kan drøftes"], ["Når ble diktet trykt?", "Hvorfor lever uttrykket ennå?"], ["Hvem foreslår å ta bakeren?", "I hvilken grad er borgerne skyldige?"], ["Hva står det i moralen?", "Er moralen ment alvorlig?"]] },
      `Har du fått en oppgave som ser ut til å ha et fasitsvar, kan du gjøre den drøftbar ved å bytte ut *når, hvem* og *hva* med *hvorfor, i hvilken grad* eller *bør*.

### Fra argument til avveining

Her er en drøfting i fire steg. Spørsmålet er: *Er diktet en kritikk av rettsvesenet?*`,
      { rad: [{ f: boks12(`<p style="margin:0 0 .3em;font-weight:700;color:${BLA12}">1 Argument for</p>` + avsn12(`Dommeren *«bladrer i sin Lov omhyggelig»* og leter etter et forbud, ikke etter det som er rett.`), { b: 300 }) }, { f: boks12(`<p style="margin:0 0 .3em;font-weight:700;color:${ROD12}">2 Motargument</p>` + avsn12(`Det er borgerne som får ideen. Dommeren gir bare etter for det alle ønsker.`), { b: 300 }) }] },
      { rad: [{ f: boks12(`<p style="margin:0 0 .3em;font-weight:700;color:${OKER12}">3 Avveining</p>` + avsn12(`At presset kommer utenfra, frikjenner ham ikke. En dommer er til for å stå imot slikt. Derfor veier det første argumentet tyngst.`), { b: 300 }) }, { f: boks12(`<p style="margin:0 0 .3em;font-weight:700;color:${GRO12}">4 Konklusjon</p>` + avsn12(`Diktet kritiserer rettsvesenet, men særlig dommere som lar *nytten* avgjøre hva som er *rett*.`), { b: 300 }) }], t: "Legg merke til at konklusjonen er mer presis enn spørsmålet. Det er et godt tegn." },
      `To lister med argumenter er bare råstoff. Steg 3 er drøftingen. Du må si *hva* som veier tyngst, og *hvorfor*. Mangler det, sitter leseren igjen med en vekt uten viser.

Motargumentet må være ekte. «Noen vil kanskje si at det er greit å drepe bakeren» er ikke en innvending noen kommer med. Finn heller det beste som kan sies mot deg, helst noe du selv har tenkt på og skjøvet til side. Klarer påstanden din det, er den verdt å skrive om.`,
      `### Hvor kommer drøftingen?

Det finnes to vanlige måter å bygge artikkelen på. Den ene er å gjøre rede for alt først og drøfte til slutt, slik Svar B i neste delkapittel gjør. Den er oversiktlig, og den er trygg når leseren trenger mye bakgrunn. Den andre er å drøfte underveis: Hvert avsnitt tar for seg ett trekk ved teksten, forklarer det og veier det med en gang. Den gir bedre flyt, men krever at du holder styr på hovedspørsmålet.

Velg etter emnet. Skal du sammenligne to tekster, er det ofte lurt å drøfte underveis, ellers må leseren huske den første teksten altfor lenge. Skal du forklare en språkreform, trenger leseren årstallene før hun kan være med på å mene noe.

Uansett bør du vise leseren når du skifter fra den ene arbeidsmåten til den andre. Ord som *for det første* og *dette viser seg i* hører til redegjørelsen. Ord som *likevel, til gjengjeld, mot dette kan man innvende* og *tyngst veier* sier at nå drøfter du.`,
      { eks: `Drøft kort: Er det borgerne eller dommeren som har mest skyld?`, los: [
        `**Argument for borgerne:** De kommer med forslaget, og de vet at bakeren er uskyldig.`,
        `**Argument for dommeren:** Han har makten, og han kunne sagt nei.`,
        `**Avvei:** Et forslag dreper ingen før noen med myndighet sier ja. Men uten borgerne hadde han dømt smeden.`,
        `**Konkluder:** «Borgerne har skylden for ideen og dommeren for dommen. Tyngst veier dommeren, fordi hele jobben hans går ut på å stå imot akkurat slike forslag. At han sier om forslaget at ‘det Indfald var ei galt’, viser at han ikke engang prøvde.»`] },
      { feil: `«På den ene siden er dommeren feig. På den andre siden er borgerne egoistiske. Det finnes altså mange måter å se det på.»`, rett: `De to første setningene er ikke motsetninger, og den siste gir opp. Spør: Hvilken av de to forklarer mest? Da må du velge, og da begynner drøftingen.` }
    ], oppg: [
      { grad: 2, sp: `Gjør spørsmålet drøftbart: *Hvem er hovedpersonen i «Smeden og Bageren»?*`, svar: `For eksempel: «Hvorfor får bakeren ikke en eneste replikk?» eller «I hvilken grad er bakeren hovedpersonen, når han først blir nevnt mot slutten?»` },
      { grad: 3, sp: `Skriv et motargument og en avveining til denne påstanden: *Moralen til slutt er ment alvorlig, for alle skal jo dø.*`, svar: `Motargument: Moralen passer ikke til historien. Bakeren døde ikke fordi han var uforberedt, men fordi han var uskyldig dømt. Avveining: At setningen er sann i seg selv, veier mindre enn hvor den står. Etter en slik dom virker den som en siste vits: Fortelleren trekker feil lærdom med stort alvor.` },
      { grad: 5, sp: `Drøft på 250–300 ord: *Er det riktig å ofre én for å redde mange?* Bruk «Smeden og Bageren» og ett eksempel fra vår egen tid. Følg de fire stegene.`, svar: `Et godt svar definerer hva «å ofre» betyr i eksemplet, for diktet handler om et liv, mens dagens saker oftere handler om jobber, penger eller ansvar: en ansatt som får skylden for en feil ledelsen har gjort, eller en skole som legges ned for å berge de andre. Argument for: Fellesskapet kan ha behov som veier tungt. Motargument: Den som ofres, har ikke sagt ja, og det er de andre som bestemmer hvem som kan unnværes. Avveiningen bør si noe om dette siste: Det er lett å regne når man ikke selv er bakeren.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "To artikler om samme dikt", ferd: [], km: "KM14219 KM14221", inn: [
      `Oppgaven er den du kjenner: *Gjør rede for hvordan Wessel får leseren til å le i «Smeden og Bageren», og drøft hva diktet sier om rettferdighet. Sett teksten inn i sin tid.* Her er to svar. Begge er laget for boka. Det første er midt på treet, og det har flere gode ting ved seg.`,
      { f: merk12(`Johan Herman Wessel var født i 1742 i Vestby og døde i 1785. Han var medlem i Norske Selskab i København, og han skrev Kierlighed uden Strømper. Han drakk mye og var fattig. [1] I denne teksten skal jeg skrive om diktet Smeden og Bageren. [2]

Diktet handler om en smed som slår i hjel en mann på en kro. Så blir han arrestert, men folk i byen vil ha smeden sin tilbake fordi de bare har en. De har to bakere, så de sier at dommeren kan ta en av dem i stedet. Dommeren leser i loven og finner ut at det er greit. Bakeren gråter og blir ført bort. Til slutt er det en moral. [3]

Wessel bruker mange virkemidler. Han bruker blant annet rim, ironi og parenteser. «Jeg immer gaaer paa de honette.» [4] Dette gjør at diktet blir morsomt å lese og at leseren får lyst til å lese videre. [5]

Dommeren er ironisk skildret. Han later som om han tenker seg godt om, men han har bestemt seg allerede. Han sier at «det Indfald var ei galt», og det betyr at han liker ideen. [6] Han burde sagt nei.

Diktet er fra opplysningstiden, og da var folk opptatt av fornuft. [7] Diktet er veldig aktuelt i dag, for det er fortsatt mye urettferdighet i verden. [8] Vi sier fortsatt «å rette baker for smed».`, ["Riktige opplysninger, men hva skal de brukes til? Drikkingen kunne vært knyttet til parentesen om kroa.", "Hva skal vi finne ut? Her mangler det viktigste.", "Hele avsnittet er handlingsreferat. To setninger er nok.", "Sitatet er løst: Det er ikke sagt hvem som snakker, eller hva det viser.", "Dette kan sies om alle dikt.", "Det beste avsnittet. Påstand, sitat og tolkning. Her er det en artikkel.", "Sant, men ikke brukt. Hva har fornuften med borgerne å gjøre?", "For bastant og for vagt på en gang. Hvem blir bakeren i dag?"], { tittel: "Svar A: Smeden og bakeren" }), t: "Eleven kan stoffet. Det som mangler, er et spørsmål som bruker det." },
      `Se på note 6 før du leser videre. Der gjør eleven akkurat det oppgaven ber om. Hadde resten av artikkelen vært skrevet slik, ville den vært god. Det er ofte slik med middels tekster. De har ett avsnitt som vet hva det vil, og fire som venter på tur.

Svar B begynner der A slutter.`,
      { les: "Svar B: Den fornuftige dommen", av: "Mønstersvar, skrevet for boka", tekst: `Å rette baker for smed er å straffe den uskyldige. Uttrykket stammer fra «Smeden og Bageren» (1784), en komisk fortelling på vers av Johan Herman Wessel. En mann blir henrettet for et drap alle vet at han ikke har begått, og leseren ler. Denne artikkelen undersøker hvordan Wessel får det til, og drøfter hvem latteren rammer.

Handlingen er enkel. En smed dreper en mann på kroa og tilstår. Fire borgere ber dommeren skåne ham, for byen har bare én smed. Derimot har den to bakere, og den eldste kan unnværes. Dommeren finner ingen paragraf som forbyr det, og bakeren må dø.

Det morsomme ligger ikke i dette, men i hvordan det blir sagt. Alle i diktet snakker rolig og høflig. Borgerne kaller dommeren «Velviseste», og han svarer at forslaget «var ei galt». Deretter blar han «i sin Lov omhyggelig». Adverbet er ett enkelt ord, men det er viktig. Han er nøye med alt unntatt spørsmålet om hvem som har drept. Slik oppstår ironien: Ordene hører til en god dommer, mens handlingen er et mord til.

Fortelleren gjør avstanden enda større. Han avbryter seg selv for å fortelle at han bare går på skikkelige kroer, og han avslutter med en moral om at man alltid bør være forberedt på døden. Moralen er sann, men den har ingenting med saken å gjøre. Bakeren døde ikke fordi han var uforberedt. Fortelleren har altså fulgt med på alt og forstått ingenting, og dermed må leseren trekke lærdommen selv.` },
      `Stopp her et øyeblikk. Redegjørelsen er ferdig. Handlingen fikk fem korte setninger, og hvert virkemiddel er knyttet til noe det *gjør*. Nå begynner drøftingen.`,
      { les: "Svar B, siste del", av: "Mønstersvar, skrevet for boka", tekst: `Man kan se diktet som en kritikk av dumme dommere. Men dommeren er ikke dum, og det er ikke borgerne heller. De regner. Én smed og to bakere gir et klart svar dersom det eneste spørsmålet er hva byen har bruk for. Dette er interessant når vi vet at diktet er fra opplysningstida. Forfatterne på 1700-tallet ville at fornuft og nytte skulle erstatte overtro og gamle vaner. Wessel viser hva som skjer når nytten får styre alene. Da blir et menneske til en regneenhet.

Mot dette kan man innvende at Wessel neppe hadde et program. Han skrev for moro skyld, og for penger, og ukebladet hans het omtrent «Til dere som har tid til overs». Det er sant at diktet ikke argumenterer. Likevel veier teksten tyngre enn hensikten. Den eneste som viser en følelse, er nemlig bakeren, som «græd Guds jammerlig». Linja kommer etter en dom full av rettsspråk, og den er helt enkel. Der slutter vitsen, om bare i to linjer.

Det er trolig derfor uttrykket har overlevd. Vi bruker det når en ansatt får skylden for noe sjefen har gjort, eller når en hel klasse må sitte igjen på grunn av én. Situasjonen er sjelden livsfarlig, men mønsteret er det samme: Noen må betale, og valget faller på den det er lettest å unnvære. «Smeden og Bageren» får oss til å le av dem som velger. Så minner bakeren oss om at det er en som gråter.` },
      `### Hva er forskjellen?`,
      { tab: [["", "Svar A", "Svar B"], ["**Spørsmål**", "«jeg skal skrive om»", "«hvordan … og hvem latteren rammer»"], ["**Handling**", "en tredel av teksten", "en tidel"], ["**Sitat**", "står alene", "flettet inn, så forklart"], ["**Kontekst**", "nevnt", "brukt som argument"]] },
      `B er lengre, men det er ikke derfor den er bedre. Regn på det: A bruker en tredel av plassen på handlingen. B bruker omtrent en tidel. Plassen som blir ledig, går til drøftingen.

Legg også merke til hva B *ikke* gjør. Den nevner ikke rim. Den sier ingenting om barndommen til Wessel. En fagartikkel skal ikke ha med alt du vet, bare det spørsmålet trenger. Det er vondt å stryke noe man har lest seg opp på. Gjør det likevel.`
    ], oppg: [
      { grad: 2, sp: `Finn temasetningene i Svar B, og skriv dem på rad. Gir de et sammendrag av artikkelen?`, svar: `Blant annet: «Handlingen er enkel.» «Det morsomme ligger ikke i dette, men i hvordan det blir sagt.» «Fortelleren gjør avstanden enda større.» «Man kan se diktet som en kritikk av dumme dommere.» «Mot dette kan man innvende at Wessel neppe hadde et program.» «Det er trolig derfor uttrykket har overlevd.» Ja, langt på vei: Man ser gangen fra handling via språk til drøfting.` },
      { grad: 3, sp: `Skriv om note 8-avsnittet i Svar A («Diktet er veldig aktuelt i dag …») så det blir både mer presist og mindre bastant.`, svar: `For eksempel: «Diktet handler om en by som velger den billigste løsningen i stedet for den rette. Noe av det samme kan skje når en ansatt må gå for å skåne en virksomhet. Forskjellen er at bakeren mister livet, men i begge tilfellene spør ingen hva han selv mener.»` },
      { grad: 4, sp: `Svar B hevder at leseren må trekke lærdommen selv fordi fortelleren «har fulgt med på alt og forstått ingenting». Er du enig? Skriv 120–150 ord, og bruk et annet sted i diktet som belegg.`, svar: `Enig: Parentesen «(Hvem, som vil høre den, han kom!)» viser at fortelleren presenterer dommen som underholdning. Han er altså ikke opprørt. Uenig: En forteller som skriver «Guds jammerlig», kan ha forstått svært godt og bare spille dum. Da er ironien hans, og ikke bare Wessels. Begge deler kan forsvares. Det viktige er at du skiller mellom fortelleren og forfatteren.` },
      { grad: 5, sp: `Velg ett avsnitt fra Svar A og skriv det om så det kunne stått i Svar B. Skriv deretter en kommentar på 100 ord om hva du endret, og hvorfor.`, svar: `Vurder kommentaren like nøye som avsnittet. Gode begrunnelser viser til oppgaven eller leseren («jeg strøk fødselsåret fordi det ikke hjelper oss å forstå dommen»). Svake begrunnelser viser til deg («jeg synes det høres bedre ut»). Etter omskrivingen bør avsnittet ha én hovedtanke, ett flettet sitat og minst én setning som sier hva sitatet viser.` }
    ] },
    { navn: "En tese om et liv på fire linjer", ferd: ["s12-litterar-artikkel"], km: "KM14219 KM14216", inn: [
      `Wessel skrev flere komiske gravskrifter. En brygger fikk tre linjer: *«Her ligger Walt, / Han giorde Malt, / Og det var Alt.»* Til slutt skrev han en til seg selv:`,
      { les: "Digterens Gravskrift over sig selv", av: "Johan Herman Wessel (1742–1785)", dikt: true, tekst: `Han aad og drak, var aldrig glad,
Hans Støvlehæle gik han skieve;
Han ingen Ting bestille gad,
Tilsidst han gad ei heller leve.` },
      `*Aad* er åt, og *gad* er gadd. Fire linjer er lite, men det er nok til en hel fagartikkel av slaget *litterær tolkning*. Der drøfter du én skjønnlitterær tekst ut fra en *tese*.

### Tesen

En tese er en påstand om hva teksten *betyr*, som du må argumentere for. Den er noe annet enn en opplysning, og noe annet enn hva du liker.`,
      { tab: [["Setning", "Hva er det?", "Kan du skrive en tolkning ut fra den?"], ["Gravskriften har fire linjer og kryssrim.", "faktaopplysning", "Nei. Ingen er uenig."], ["Dette er det beste Wessel har skrevet.", "smaksdom", "Nei. Det kan ikke vises i teksten."], ["Gravskriften skjuler en sorg bak en vits.", "tese", "Ja. Noen kan være uenig, og teksten kan avgjøre."]] },
      `En tese må ha støtte. Du finner den på samme måte som du alltid leser et dikt: Se etter noe som skurrer. Her er det *Støvlehæle*. Hvorfor står det noe om skohælene hans i et dikt om et helt liv?

### Belegget

Belegget er en detalj i teksten. Den blir først til et argument når du forklarer *hvordan* den støtter tesen. Følg pilene:`,
      { f: kjede12("Fra detalj til tolkning", [["Påstand", "Han gjør|seg liten", BLA12], ["Detalj", "«Støvlehæle»", OKER12], ["Kontekst", "Gravskrifter|roser den døde", BRUN12], ["Betydning", "Livet ble|bare slitt", GRO12]]) },
      `På 1700-tallet var gravskriften en høytidelig sjanger. Den ramset opp embeter og dyder. Wessel fyller den samme formen med alt han *ikke* gjorde. Leseren som kjenner sjangeren, merker hva som mangler: titler, familie, dikt. Han nevner ikke engang at han skrev. Her er *litteraturhistorien* ikke pynt, men en del av argumentet.

### Et avsnitt fra en tolkning`,
      { les: "Fra et svar", av: "Mønstersvar, skrevet for boka", tekst: `Den viktigste linja handler om sko. «Hans Støvlehæle gik han skieve» er en opplysning så liten at den virker som en spøk. I en vanlig gravskrift ville det stått hva den døde hadde utrettet, men her får vi vite hva han har slitt på. Bildet er likevel presist. Skjeve hæler får den som går mye uten å ta vare på noe. Det sier på fem ord det en ærlig venn ville brukt en kveld på.

Verbet *gad* binder så de to siste linjene sammen. Først gidder han ikke arbeide, og så gidder han ikke leve. Ved å bruke samme dagligdagse verb om begge deler gjør Wessel det siste like hverdagslig som det første. Vi ler av rimet *gad – glad* og oppdager litt for sent at de to ordene er motsetninger.` },
      `Avsnittet nevner ikke at Wessel selv var fattig, syk og drakk. Det *kunne* det gjort. Men et biografisk poeng må komme etter tekstpoenget, og det må merkes som bakgrunn: «Linja får ekstra tyngde når vi vet at Wessel døde førtitre år gammel.» Begynner du med livet, blir diktet fort bare et vitnemål. Da leter du etter forfatteren og slutter å se på ordene hans.

Husk også at det er forskjell på den som skriver, og den som snakker. I gravskriften heter begge Wessel, men den ene har laget den andre. Skriv *jeget, stemmen* eller *personen i diktet* når du er usikker.`,
      `### Hvis teksten rører ved noe

Diktet er morsomt, og det er mørkt. Å miste gnisten er også noe folk opplever i dag. Kjenner du det igjen hos deg selv eller en venn, trenger du ikke å gjøre en vits av det. Mental Helse svarer døgnet rundt på 116 123, og Alarmtelefonen for barn og unge har nummer 116 111.`,
      { regel: `1. **Innledning:** teksten, tida, tesen.
2. **Kort om innholdet:** bare det leseren må vite.
3. **To til fire avsnitt:** ett belegg av gangen, det viktigste sist.
4. **Sammenhengen:** sjangeren eller tida, der den forklarer noe.
5. **Avslutning:** tesen på nytt, men litt klokere enn i begynnelsen.`, navn: "Disposisjon for en litterær tolkning" }
    ], oppg: [
      { grad: 2, sp: `Tese, faktaopplysning eller smaksdom?

a) Wessel lar borgerne framstå som fornuftige for å vise hvor farlig fornuften kan være.
b) Diktet er litt langt.
c) «Smeden og Bageren» ble trykt i et ukeblad.`, svar: `a) tese, b) smaksdom, c) faktaopplysning.` },
      { grad: 3, sp: `Finn belegg i gravskriften for denne tesen: *Wessel gjør seg mindre enn han er.* Forklar hvordan belegget støtter den.`, svar: `Belegg: «Han ingen Ting bestille gad.» Setningen er åpenbart ikke sann, for han skrev både komedie, fortellinger og dette diktet. At han påstår det i et dikt som er så presist bygd, motsier innholdet. Formen viser altså at han gadd noe likevel.` },
      { grad: 5, sp: `Skriv en litterær tolkning av gravskriften på 400–500 ord. Lag din egen tese, bruk minst tre belegg, og la sjangeren *gravskrift* være en del av argumentet.`, svar: `Vurder: Er tesen mulig å være uenig i? Kommer det en forklaring etter hvert belegg? Er sjangeren brukt til å vise hva som *mangler* i teksten? Mulige teser: «Gravskriften er en bekjennelse forkledd som vits», «Den perfekte formen motbeviser latskapen den forteller om», «Wessel gjør narr av gravskrifter mer enn av seg selv». Unngå å slå fast hvordan han følte seg. Diktet er alt vi har, og det er skrevet av en mann som var god til å spille roller.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Trådene mellom setningene", ferd: ["s12-tekstbinding"], km: "KM14219 KM14221", inn: [
      `Les disse to avsnittene høyt. De inneholder de samme opplysningene.`,
      { rad: [{ f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${ROD12}">Perler uten snor</p>` + avsn12(`Wessel startet et ukeblad i 1784. Bladet inneholdt bare fortellinger på vers. Det begynte godt. Han gikk tom for ideer. Bladet gikk med tap. «Smeden og Bageren» sto der. Diktet er kjent i dag.`), { b: 300 }) }, { f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${GRO12}">Med tråd</p>` + avsn12(`I 1784 startet Wessel et ukeblad med bare fortellinger på vers. *Først* gikk det godt, *men* *etter hvert* tok ideene slutt, og bladet gikk med tap. *Likevel* er ett av diktene *derfra* kjent *den dag i dag*: «Smeden og Bageren».`), { b: 300 }) }], t: "Ordene i kursiv er tråden. Uten dem må leseren gjette på sammenhengen." },
      `*Tekstbinding* er trådene mellom setningene. Leseren skal hele tida vite svaret på ett spørsmål: Hva har dette med det forrige å gjøre? Det finnes tre slags tråd.

### 1 Bindeord

Bindeordene sier hvilken *sammenheng* det er. Velger du feil, sier du noe annet enn du mener. «Dommeren leser loven, *men* han dømmer bakeren» gjør lesingen til noe positivt. «Dommeren leser loven, *og derfor* dømmer han bakeren» gjør loven til medskyldig. Begge er grammatisk riktige. De er ikke samme tolkning.`,
      { tab: [["Sammenheng", "Bindeord", "Eksempel"], ["**Motsetning**", "men, likevel, derimot, imidlertid, mens", "Han er skyldig. *Likevel* går han fri."], ["**Årsak**", "fordi, siden, ettersom, på grunn av, nemlig", "De ber for ham, byen har *nemlig* bare én smed."], ["**Følge**", "derfor, dermed, følgelig, slik at", "Loven sier ingenting. *Dermed* er det lov."], ["**Eksempel, tillegg**", "for eksempel, blant annet, dessuten, også", "Han er *dessuten* gammel."]] },
      `### 2 Pekeord og samleord

*Dette, slike, den første, sistnevnte, der* viser tilbake. De sterkeste er samleordene: et substantiv som pakker inn det du nettopp sa. *Forslaget, ordningen, holdningen, misforståelsen, utviklingen.* Samleord gjør to jobber, for de tolker også. Skriver du «Borgerne vil ta bakeren i stedet. *Forslaget* …», er du nøytral. Skriver du «*Regnestykket* …», har du begynt å analysere.

Pass på at pekeordet peker på noe bestemt. «Dommeren snakker med borgeren før han går. *Han* er bekymret.» Hvem?`,
      `### 3 Samme tråd gjennom avsnittet

Den siste tråden er at setningene handler om det samme. I et godt avsnitt begynner setningene ofte med noe leseren alt vet, og slutter med noe nytt. Det nye blir så starten på neste setning:`,
      { f: setn12([["Dommeren bladrer i"], ["loven.", "nytt", OKER12], ["Der", "kjent", GRO12], ["finner han"], ["ingen paragraf om bakere.", "nytt", OKER12], ["Den mangelen", "kjent", GRO12], ["bruker han som"], ["et ja.", "nytt", OKER12]]), t: "Kjent – nytt, kjent – nytt. Slik går leseren på steiner over elva." },
      `### Mellom avsnittene

Mellom avsnitt trengs det ofte en hel setning. Se hvordan Svar B går fra språk til drøfting: *«Man kan se diktet som en kritikk av dumme dommere. Men dommeren er ikke dum …»* Den første setningen oppsummerer det leseren sannsynligvis tenker nå. Den andre snur. Prøv å unngå de tomme overgangene: «Nå skal jeg gå over til å …» forteller bare at det kommer et avsnitt til, og det kunne leseren se.`,
      `### Disposisjonen er den store tråden

Bindeord kan ikke redde en tekst der avsnittene står i feil rekkefølge. Lag derfor en disposisjon før du skriver, og prøv den etterpå. Skriv hvert avsnitt som ett stikkord på en lapp, stokk lappene, og be en annen legge dem i den rekkefølgen som virker naturlig. Får dere samme resultat, holder tråden. Får dere to ulike, er det ikke sikkert at din er feil, men da må overgangene gjøre mer av jobben.

Tre rekkefølger er vanlige i norskfaget. Du kan gå *kronologisk*, for eksempel gjennom en språkhistorie. Du kan gå *fra det opplagte til det overraskende*, som i de fleste tolkninger. Eller du kan gå *punkt for punkt* når du sammenligner to tekster: først språket i begge, så fortelleren i begge. Den siste er bedre enn å ta hele den ene teksten først, for da slipper leseren å hoppe fram og tilbake.`,
      { eks: `Bind sammen: *Fortelleren går på kro. Han liker bare skikkelige steder. Han forteller om et drap. Han er rolig.* Skriv to setninger.`, los: [
        `**Hva er hovedsaken?** At han er rolig. Det bør stå til slutt.`,
        `**Hva er sammenhengen?** Motsetning mellom hva han bryr seg om, og hva han forteller.`,
        `**Forsøk:** «Fortelleren er nøye med å si at han bare går på skikkelige kroer. Drapet han deretter forteller om, ser derimot ikke ut til å uroe ham.»`,
        `**Sjekk trådene:** *deretter* (tid), *derimot* (motsetning), *ham* (peker tilbake). Bytter du *derimot* med *derfor*, faller det sammen.`] },
      { regel: `For mange bindeord er like ille som for få. Begynner alle setningene med *videre, dessuten, imidlertid* og *således*, høres teksten ut som en bruksanvisning. Sett inn bindeord der sammenhengen ikke er tydelig nok fra før.`, navn: "Ikke bind alt" }
    ], oppg: [
      { grad: 2, sp: `Hva endrer seg i betydning når du bytter bindeordet?

a) Dommeren leste loven, *og derfor* dømte han bakeren.
b) Dommeren leste loven, *men* han dømte bakeren.`, svar: `a) Loven blir årsaken til dommen. Kritikken rammer loven, som ikke forbyr dette. b) Dommen går på tvers av lesingen. Kritikken rammer dommeren, som burde ha visst bedre.` },
      { grad: 3, sp: `Finn et samleord som kan stå på den tomme plassen, og som også tolker: «Fire borgere foreslår å henrette en gammel mann fordi byen har en baker for mye. ______ blir lagt fram i høflige vendinger.»`, svar: `For eksempel: *Kynismen*, *Regnestykket*, *Byttehandelen*, *Uretten*. *Forslaget* er korrekt, men tolker ikke. Velg det ordet du kan stå inne for.` },
      { grad: 4, sp: `Skriv et avsnitt på 100 ord om Wessels gravskrift der hver setning begynner med noe kjent og slutter med noe nytt. Merk det kjente med én strek og det nye med to.`, svar: `Eksempel: «Wessel skrev en gravskrift over seg selv. Den inneholder ingen bragder, bare vaner. Vanene er til gjengjeld lette å se for seg: mat, drikke og skjeve hæler. Hælene er den eneste tingen i diktet, og de er utslitt. Slitasjen går igjen i den siste linja, der også livslysten er brukt opp.» Kjeden er: gravskrift → bragder/vaner → hæler → slitasje → livslyst.` },
      { grad: 5, sp: `Ta en tekst du selv har skrevet i år. Stryk alle bindeordene og gi den til en medelev, som skal sette inn nye. Sammenlign med originalen, og skriv 150 ord om hva dere oppdaget.`, svar: `Der medeleven velger et annet bindeord enn du hadde, var sammenhengen uklar, eller den kan forstås på flere måter. Der ingen savner bindeordet, var det overflødig. Et godt svar gir minst ett konkret eksempel og sier hvilken versjon som er best, og hvorfor.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Akkurat så mye", ferd: ["s12-nyansere"], km: "KM14219 KM14218", inn: [
      `En påstand skal være like sterk som det du kan vise. Er den sterkere, kan ett moteksempel velte den. Er den svakere, sier du ingenting.`,
      { f: styrke12, t: "Søylene viser hvor mye påstanden lover. Lengst er ikke best. Du må kunne betale for det du lover." },
      `### For mye

«Alle på 1700-tallet trodde på fornuften.» Det holder å finne én person som ikke gjorde det, så er påstanden borte. Ord som *alle, alltid, ingen, beviser* og *folk flest mente* bør få en rød strek under seg i utkastet. Noen ganger kan de stå. «Alle i diktet snakker høflig» kan kontrolleres på et par minutter.

Vær særlig forsiktig med to påstander. Den ene er hva *forfatteren mente*. Vi har teksten, men vi har sjelden hensikten. «Diktet kan leses som en kritikk av …» er ikke feigere enn «Wessel vil kritisere …». Det er riktigere. Den andre er *at noe beviser noe*. En tolkning beviser sjelden, men den kan *vise, tyde på, underbygge* og *svekke*.

### For lite

«Det kan kanskje på en måte sies at dommeren muligens er litt feig.» Fire forbehold i én setning er en måte å slippe unna på. Dommeren gir etter for det første presset han møter. Da er han feig, og det kan du skrive.`,
      { tab: [["Spør", "Forsiktigere", "Sterkere"], ["**Hvor mange?**", "noen, enkelte, flere", "de fleste, så å si alle"], ["**Hvor ofte?**", "av og til, iblant", "vanligvis, som regel"], ["**Hvor sikkert?**", "kan, muligens, tyder på", "trolig, åpenbart, viser"], ["**I hvilken grad?**", "delvis, i noen grad", "i hovedsak, i høy grad"]] },
      `### To verktøy til

Små ord er ikke den eneste måten å nyansere på. Du kan også **avgrense**: «Wessels dikt er humoristiske» blir bedre som «De *komiske fortellingene* er humoristiske, mens et dikt som ‘Søvnen’ er alvorlig». Og du kan **skille**: «Er dommeren skyldig? *Juridisk* har han dekning, *moralsk* har han det ikke.» Å skille mellom to ting som ble blandet sammen, er ofte det klokeste du gjør i en hel artikkel.

Nyansering hører også til i muntlige diskusjoner. Sier noen «den dommeren er jo en idiot», trenger du verken å gi dem rett eller å gå i strupen på dem. «Dum er han ikke, men han er feig» er et bedre bidrag enn begge deler. Du beholder det som var riktig i innlegget, og du bytter ut det som ikke var presist nok.`,
      { eks: `Nyanser påstanden: *Opplysningstida var fornuftens tid.*`, los: [
        `**Finn moteksempler.** Wessels dommer er fornuftig og grusom. Montanus er lærd og dum. Og folk flest levde slik de alltid hadde gjort.`,
        `**Hva kan stå?** At fornuften var et *ideal* for mange av dem som skrev.`,
        `**Avgrens og skill.** *Blant forfatterne*, ikke i hele folket. *Et ideal*, ikke en beskrivelse.`,
        `**Ny påstand:** «Fornuften var et ideal for mange forfattere på 1700-tallet, men flere av dem gjorde også narr av den som brukte den uten omtanke.» Den er lengre, og den er til å stole på.`] },
      { feil: `«Man bør alltid legge til ‘kanskje’ for å være på den sikre siden.»`, rett: `Forbehold skal si noe om *hva* du er usikker på. «Diktet er trolig skrevet for ukebladet» sier noe. «Diktet er kanskje morsomt» sier bare at du ikke tør.` },
      { snakk: `To kritikere omtaler samme bok. Den ene skriver «et mesterverk». Den andre skriver «den beste åpningen jeg har lest i år, men midtdelen drar ut». Hvem stoler du mest på, og hvorfor? Finn et eksempel fra politikk eller sport der den mest bastante vant diskusjonen, enda den andre hadde rett.` },
      { regel: `Les gjennom utkastet med tre farger. **Rødt** på alt som er sagt sikrere enn du kan vise. **Blått** på forbehold som ikke sier hva du er usikker på. **Grønt** på steder der du har skilt mellom to ting. Har du mye rødt, må du dempe. Har du mye blått, må du våge. Har du ikke noe grønt, har du trolig ikke drøftet ennå.`, navn: "Tre farger" }
    ], oppg: [
      { grad: 2, sp: `For bastant, passe eller for vag?

a) «Slutten i gravskriften kan på en måte kanskje virke litt trist.»
b) «Wessel var deprimert da han skrev gravskriften.»
c) «Gravskriften tyder på at jeget er mettet av livet.»`, svar: `a) for vag. b) for bastant, for diktet alene kan ikke vise det. c) passe. «Tyder på» og «jeget» holder påstanden innenfor det teksten kan støtte.` },
      { grad: 3, sp: `Gjør påstanden riktig sterk på to måter, én ved å avgrense og én ved å skille: *Humor er respektløst.*`, svar: `Avgrense: «Humor om noen som ikke kan svare for seg, kan være respektløs.» Skille: «Humor kan være respektløs mot makten uten å være det mot mennesket. ‘Smeden og Bageren’ ler av dommeren, men ikke av den som gråter.»` },
      { grad: 5, sp: `Skriv en drøfting på 300 ord om påstanden *Ironi er en feig måte å si meningen sin på.* Bruk Wessel som eksempel. Marker etterpå med tre farger slik regelen sier, og skriv én setning om hva fargene viste.`, svar: `For: Ironikeren kan alltid si at det bare var en spøk, og en leser som ikke ser ironien, kan få bekreftet det motsatte. Mot: Under enevelde og sensur kunne ironi være den eneste muligheten, og ironi krever at leseren tenker selv. Avveining: Det kommer an på hvem som risikerer noe. Den som ironiserer oppover, tar en risiko. Den som gjør det nedover, slipper unna. Konklusjonen bør ikke være «det kommer an på» alene, men si *hva* det kommer an på.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: vaktmesteren", ferd: [], km: "KM14219 KM14216", inn: [
      `Her er en ny tekst om en gammel sak. Den er skrevet for boka, og alle navn er oppdiktet. Les den ved siden av «Smeden og Bageren».`,
      { les: "Pressemelding: Oppfølging av hendelsen i svømmehallen", av: "Skrevet for boka", tekst: `Styret i Nordby bad har nå gjennomgått hendelsen 3. mars, da bassenget ble tømt ved en feil under et skolestevne.

Gjennomgangen viser at beslutningen om å koble ut alarmen ble tatt av driftsleder i januar. Styret vil understreke at driftsleder har en nøkkelrolle, og at det er utfordrende å rekruttere til slike stillinger.

Styret har samtidig merket seg at vaktmester var til stede. Bemanningen på vaktmestersiden er god. Det er derfor besluttet at vaktmester fratrer fra 1. april.

Styret har vært i kontakt med advokat og kan ikke se at denne løsningen er i strid med regelverket.

Vi er glade for at saken med dette har funnet en god løsning, og ønsker publikum velkommen tilbake. Husk badehette.` },
      `Tonen er vennlig, og hvert avsnitt er rimelig nok for seg. Det er først når du leser dem i sammenheng, at du ser hva som har skjedd. Styret bruker nesten de samme fire trekkene som i diktet: Den skyldige er nyttig, en annen er lettere å unnvære, ingen regel forbyr det, og til slutt kommer et vennlig råd som ikke har noe med saken å gjøre.`,
      { f: vers12(`Men da i vores Bye en Smed vi ikkun have,
Jeg maatte være reent af Lave,
Ifald jeg vilde see ham død.
Men her er to, som bager Brød.`, `driftsleder har en nøkkelrolle, og
det er utfordrende å rekruttere
til slike stillinger. […] Bemanningen
på vaktmestersiden er god.`, ["Dommeren (1784)", "Styret (i dag)"]), t: "Samme regnestykke, to stilarter. Hvilken av dem er mest ærlig?" },
      `### Et utkast som trenger hjelp

Eleven bak dette utkastet har sett noe viktig, men skrevet for fort. Finn minst fem ting du ville endret, før du går til oppgavene.`,
      { les: "Utkast", av: "Skrevet for boka", tekst: `Pressemeldingen er helt lik diktet til Wessel. Styret er skikkelig kyniske, og det beviser at folk ikke har forandret seg siden 1784. De skriver at vaktmesteren var tilstede. Det betyr at de gir han skylden. Språket er vanskelig. Dommeren i diktet sier det rett ut. Styret sier det ikke rett ut. Pressemeldingen er skrevet i dag. Diktet er mye bedre skrevet. Begge handler om urettferdighet, og det er et viktig tema.` },
      `Tanken i utkastet er god: *Dommeren sier det rett ut. Styret sier det ikke rett ut.* Der ligger hele artikkelen og venter. Hvorfor snakker makten annerledes i dag? Kanskje fordi flere kan svare. Dommeren i diktet trenger ikke å pakke inn noe, for han regner med at alle er enige. Styret vet at vaktmesteren kan ringe avisa. De pene ordene er altså et tegn på at noe er blitt bedre, selv om de brukes til å skjule noe som er galt. Et slikt poeng kan du ikke få øye på hvis du allerede har bestemt deg for at alt er *helt likt*.

Når du skriver artikkelen din, bør du derfor vente med konklusjonen. Skriv først ned det som er likt. Skriv så ned det som *ikke* stemmer, også det som er brysomt for ideen din. Der de to listene gnisser mot hverandre, finner du drøftingen.

Prøv til slutt å finne ditt eget eksempel. Det bør være lite og hverdagslig. En klasse som mister turen på grunn av tre elever, et lag som bytter trener i stedet for keeper, en familie der den yngste alltid får skylden fordi ingen gidder å spørre. Store eksempler, som kriger og diktatorer, gjør ofte artikkelen svakere. De er så alvorlige at sammenligningen med en komisk fortelling skurrer, og leseren begynner å tenke på noe annet enn det du ville vise. Et lite eksempel som passer nøyaktig, slår nesten alltid et stort som bare passer sånn omtrent, om det passer i det hele tatt.`,
      `Etter kapitlet bør du kunne svare ja på dette:

- Jeg kan si i én setning hva artikkelen min skal finne ut.
- Jeg bruker mindre plass på handlingen enn på tolkningen.
- Hvert sitat blir forklart.
- Jeg har minst ett ekte motargument og en avveining.
- Jeg har strøket noe jeg var glad i.`
    ], oppg: [
      { grad: 1, sp: `Hvem er «bakeren» i pressemeldingen, og hvem er «smeden»?`, svar: `Vaktmesteren er bakeren: Vedkommende var til stede, men tok ikke beslutningen. Driftslederen er smeden: Vedkommende koblet ut alarmen, men er vanskelig å erstatte.` },
      { grad: 2, sp: `Finn tre setninger i utkastet som er for bastante, for vage eller usaklige. Skriv dem om.`, svar: `«Helt lik» → «bygd opp på samme måte som». «Det beviser at folk ikke har forandret seg siden 1784» → «Det tyder på at tankegangen fortsatt finnes». «Skikkelig kyniske» → «Styret begrunner valget med hva som er praktisk, ikke med hvem som har ansvaret». «Det er et viktig tema» sier ingenting og kan strykes.` },
      { grad: 3, sp: `Bind disse setningene sammen til to gode setninger: *Dommeren sier det rett ut. Styret sier det ikke rett ut. Pressemeldingen er skrevet i dag. Alle kan lese den.*`, svar: `For eksempel: «Mens dommeren sier rett ut at byen har råd til å miste en baker, pakker styret den samme tanken inn i ord som ‘bemanning’. Det kan komme av at pressemeldingen skal leses av alle, også av dem som kunne tenkes å protestere.»` },
      { grad: 4, sp: `Skriv et avsnitt på 150 ord som drøfter dette spørsmålet: *Er dommeren eller styret mest ærlig?* Ha med argument, motargument og avveining.`, svar: `Argument for dommeren: Han sier åpent at smeden er skyldig og bakeren uskyldig, og han begrunner det med nytten. Motargument: Han kaller likevel dommen «velfortiente Straf», og det er en løgn. Styret lyver ikke direkte. Det lar bare være å si at vaktmesteren er uten skyld. Avveining: Dommeren er mest ærlig om *hvorfor*, og styret er minst ærlig fordi leseren selv må finne ut hva som er skjedd. Et svar som snur dette, kan også være godt dersom det begrunnes med ordene i tekstene.` },
      { grad: 5, sp: `Skriv en fagartikkel på 500–700 ord: *Gjør rede for hvordan «Smeden og Bageren» og pressemeldingen framstiller en urettferdig avgjørelse, og drøft hvorfor de som avgjør, uttrykker seg så ulikt.* Bruk minst fire sitater.`, svar: `Vurder etter tabellen i 7C: Er det et klart spørsmål i innledningen? Er handlingen kort? Er sitatene flettet inn og forklart? Er konteksten brukt som argument? Den andre delen av oppgaven krever at du forklarer forskjellen: makt som ikke trenger å begrunne seg, mot makt som vet at den blir sett. Et selvstendig svar kan også spørre hva som er farligst. En åpen urett kan man protestere mot. En urett i pene ord må først oppdages.` }
    ] }
  ],
  sam: ["En fagartikkel svarer på et spørsmål. Skriv spørsmålet i innledningen og svaret i avslutningen.", "Det som kan slås opp, gjør du rede for. Det som må begrunnes, drøfter du.", "Drøftingen er avveiningen: hva som veier tyngst, og hvorfor.", "En tese er en påstand om hva teksten betyr. Belegget er en detalj, og det må forklares.", "Bindeord velger sammenheng, og dermed også tolkning.", "Påstanden skal være like sterk som det du kan vise."],
  samf: kjede12("En artikkel i fem spørsmål", [["Hva?", "Hva skal|vi finne ut?", GRA12], ["Hvor?", "Hvor i|teksten?", BLA12], ["Når?", "Hva betydde|det da?", BRUN12], ["Men?", "Hva taler|imot?", ROD12], ["Altså?", "Hva veier|tyngst?", GRO12]])
}]]);
}
