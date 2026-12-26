/* Mat og helse 10, kapittel 4: Kritisk blikk. Rammen og hjelperne står i mathelse-10.js */
{
const { S, PET, TEGL, OKER, SALV, GRA, PAPIR, LYS, SAND, TRE, BLEKK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kort200, tidsplan, liggende, profil, flyt, ruter, sjekk, kort } = BOKER["mathelse-10"].v;
/* Avstemningen: åpne glass 7. april (41 mot 19), skjulte svar 14. april (31 mot 29). 60 stemmer begge ganger */
const glass = (x, n, navn, f) => { const cols = 6; return P(`M${x} 40V190q0 14 14 14H${x + 92}q14 0 14 -14V40`, "#f3f8f8", 2.6) + E(x + 53, 40, 53, 9, "none", 2.2) + seri(n, i => E(x + 14 + (i % cols) * 15.6 + (Math.floor(i / cols) % 2) * 3, 192 - Math.floor(i / cols) * 14.5, 6.6, 5, f, 1.3)) + TX(x + 53, 232, navn, { s: 19, v: 700 }) + TX(x + 53, 24, n, { s: 20, v: 700 }); };
const glassene = () => fig(640, 268, TX(150, 264, "åpne glass, 7. april", { s: 18, v: 500 }) + glass(30, 41, "A", TEGL) + glass(168, 19, "B", OKER) + strek("M320 14V250", S, 1.4, 'opacity=".3"') + TX(490, 264, "skjulte svar, 14. april", { s: 18, v: 500 }) + glass(368, 31, "A", TEGL) + glass(506, 29, "B", OKER), "To avstemninger med 60 bønner hver. Med åpne glass fikk gryte A 41 bønner og B 19. Med skjulte svar fikk A 31 og B 29", 640);
const tusen = (x, n, t) => { let u = ""; for (let i = 0; i < 1000; i++) u += `<circle cx="${rd(x + (i % 40) * 7)}" cy="${rd(20 + Math.floor(i / 40) * 7)}" r="2.6" fill="${GRA}" opacity=".45"/>`; const pl = [417, 742, 268]; for (let i = 0; i < n; i++) u += C(x + (pl[i] % 40) * 7, 20 + Math.floor(pl[i] / 40) * 7, 6.5, TEGL, 1.6); return u + TX(x + 137, 222, t, { s: 18 }); };
const risiko = () => fig(640, 232, tusen(14, 2, "spiste lite: 2 av 1000") + tusen(352, 3, "spiste mye: 3 av 1000"), "To grupper med tusen prikker hver. I den ene er to prikker røde, i den andre er tre prikker røde", 640);
const tredje = () => { const b = (x, y, w, t, f) => R(x, y, w, 54, f, 8, 2.2) + TX(x + w / 2, y + 33, t, { s: 19, f: "#22303a" }); return fig(640, 216, b(215, 6, 210, "landet er rikt", "#f3d9cc") + b(10, 146, 230, "spiser mye sjokolade", SAND) + b(400, 146, 230, "driver mye forskning", LYS) + pil(270, 62, 150, 142) + pil(370, 62, 490, 142) + strek("M246 173H394", TEGL, 3, 'stroke-dasharray="9 7"') + TX(320, 162, "?", { s: 26, f: TEGL, v: 800 }), "Årsaksdiagram: At landet er rikt, fører både til at folk spiser mye sjokolade og at det drives mye forskning. Mellom sjokolade og forskning er det bare en stiplet linje med spørsmålstegn", 620); };
/* KI-svaret med rød penn: tallene i margen viser til tabellen under */
BOKER["mathelse-10"].mer = [...(BOKER["mathelse-10"].mer || []), () => [

{ navn: "Kritisk blikk",
  laer: ["skille mellom at to ting henger sammen, og at det ene fører til det andre", "lese prosent, størrelse og forbehold i nyheter om mat", "finne helseråd du kan stole på, og sjekke svar fra KI", "vurdere det andre forteller om hvordan maten blir laget", "drøfte hva forbrukere kan påvirke, og hvordan"],
  inn: [
    `Onsdag 7. april er versjon 4 klar, og den finnes i to utgaver. Gryte A er laget av røde linser. Gryte B er laget av gule splitterter. Klassen vil at gata skal velge.

Vilde setter to glass på bordet på fortauet. De som smaker, får en tørket bønne og legger den i glasset til den gryta de liker best. Det går fort, og det ser pent ut. Etter en time er stillingen 41 mot 19. Røde linser vinner.

Neste morgen henger det et kort på døra.`,
    { f: kort200("Jeg så på køen ovenfra i går. De som\nkom sammen, la bønna i samme glass.\nDere måler hvem som er venner, ikke\nhva som er godt. Skjul glassene.", "8. april"), t: "Fjerde beskjed fra 200." },
    `Klassen gjør det om igjen uka etter. Samme gryter, samme sted, og 60 stemmer som sist. Men nå er koppene merket med tall, og svaret skrives på en lapp og legges i en lukket eske.`,
    { f: glassene(), t: "Samme gryter og like mange stemmer. Bare måten å spørre på er endret." },
    `«Så da vet vi ingenting», sier Eskil.

«Jo», sier Birgitte. «Nå vet vi at folk liker begge. Forrige uke visste vi noe som ikke stemte.»

Dette kapitlet handler om hvordan vi vet det vi vet. Det gjelder en bønne i et glass, en overskrift i avisa, et svar fra en KI og bildet av en glad ku på melkekartongen.`
  ],
  del: [

/* ---------- 4A ---------- */
{ navn: "Samvarierer eller forårsaker?", ferd: ["mh10-forskning"], km: "KM13638", antall: [1, 1, 2, 1, 2],
  inn: [
    `I 2012 viste en lege i et kjent medisinsk tidsskrift at land som spiser mye sjokolade per innbygger, også har fått flest nobelpriser. Sammenhengen var sterk. Han skrev det med et smil, men flere aviser gjorde det ikke.

Gjør sjokolade deg til nobelprisvinner? Neppe. To ting som øker sammen, **samvarierer**. Det kan ha tre grunner:
- Det ene fører til det andre.
- Det går motsatt vei.
- En **tredje faktor** påvirker begge.`,
    { f: tredje(), t: "Den tredje faktoren er ofte penger, alder, søvn eller røyking." },
    `Med mat er dette vanskelig på alvor. Folk som spiser mye grønnsaker, røyker sjeldnere, sover bedre og har oftere god råd. Hva var det som holdt dem friske? Forskere kan justere for forskjeller som de har målt. De kan ikke justere for det de ikke tenkte på å spørre om.

### Loddet er rettferdig
Løsningen er å la **loddtrekning** bestemme hvem som får hva. Da blir gruppene like fra start, også på alt ingen tenkte på.

En av de første som gjorde noe slikt, var skipslegen James Lind i 1747. Tolv sjømenn med skjørbuk fikk seks ulike kurer, to på hver. De to som fikk appelsin og sitron, ble raskt bedre. Lind trakk ikke lodd, men han ga alle samme mat ellers, og derfor kunne han peke på frukten. Det han hadde funnet, var virkningen av C-vitamin, nesten to hundre år før noen kunne vise hva stoffet var.

### Tre slags studier
Man kan ikke trekke lodd om hvem som skal spise dårlig i tretti år. Derfor finnes det ulike studier til ulike spørsmål.`,
    { tab: [["Studie", "Forskerne …", "Kan vise"], ["observasjon", "følger folk som velger selv", "sammenheng"], ["eksperiment", "lar loddet velge", "årsak"], ["gjennomgang", "samler mange studier", "hvor sikkert det er"]], t: "Kostrådene bygger på gjennomganger, ikke på enkeltstudier." },
    `### 50 prosent av hva?
«50 % høyere risiko!» I en tenkt studie blir to av tusen syke blant dem som spiser lite av en matvare, og tre av tusen blant dem som spiser mye.`,
    { f: risiko(), t: "Fra to til tre er 50 prosent mer. Det er også én av tusen." },
    { eks: "I overskriften står det «50 % høyere risiko». I teksten står det at risikoen går fra 2 til 3 av 1000. Er det det samme? Hvor mange flere blir syke i en by med 20 000 innbyggere, hvis alle spiser mye i stedet for lite?", navn: "To måter å si det på", los: ["Økningen i forhold til utgangspunktet: $\\frac{3 - 2}{2} = 0{,}5 = 50\\,\\%$. Det kalles relativ økning.", "Økningen i antall: $3 - 2 = 1$ av 1000. Det kalles absolutt økning.", "I byen: $\\frac{20\\,000}{1000} = 20$ flere syke.", "Begge måtene er riktige. En ærlig artikkel oppgir begge."] },
    { regel: "- Er det en **sammenheng** eller en **årsak**?\n- Finnes det en **tredje faktor**?\n- Hvor **mange** var med? Ti personer kan gi nesten hvilket som helst svar.\n- Prosent **av hva**?\n- Var det en **kontrollgruppe**, og visste folk hvilken gruppe de var i?\n- Har **andre** funnet det samme?", navn: "Seks spørsmål til en nyhet om forskning" },
    `### Å vite ødelegger
Tror du at et pulver virker, kan du føle deg bedre uten at pulveret har gjort noe. Det kalles **placebo**. Derfor får kontrollgruppa noe som ser helt likt ut, og ingen får vite hvem som fikk hva før etterpå. De skjulte koppene på fortauet er den samme ideen i lite format.

Prøv det med kjeks. Den ene halvdelen har dobbelt så mye sukker som den andre. Merker folk det?`,
    kort({ tittel: "Havrekjeks i to versjoner", porsjoner: 32, enhet: "kjeks (16 av hver)", tid: "45 min", ovn: "200 °C over- og undervarme", bilde: F.mat("havregryn", { b: 160 }), ting: [[6, "dl", "havregryn (240 g)"], [3, "dl", "hvetemel (180 g)"], [1, "ts", "bakepulver"], [1, "ts", "salt"], [150, "g", "smeltet smør"], [6, "ss", "melk"], "Versjon A", [1, "dl", "sukker (90 g)"], "Versjon B", [0.5, "dl", "sukker (45 g)"]], utstyr: ["kjøkkenvekt", "to boller", "to stekebrett", "bakepapir", "merkelapper"], steg: ["Bland havregryn, mel, bakepulver og salt. Vei, og del blandingen i to like deler.", "Ha sukker A i den ene bollen og sukker B i den andre. Sett lapp på begge med en gang.", "Hell halvparten av smøret og 3 ss melk i hver bolle. Rør, og la deigen hvile i 10 minutter.", "Lag 16 kuler av hver, og trykk dem flate. De må være like store, ellers tester dere størrelsen.", "Stek ett brett om gangen midt i ovnen i 10–12 minutter. Bytt ikke lapper.", "Avkjøl på rist. Test først når kjeksene er helt kalde."], tips: "Trekanttest: Hver person får tre kjeks med tilfeldige tall, to like og én ulik. Trekk lodd om hvem som får to A og hvem som får to B." }),
    sjekk("Kjeksen", "kantene er gylne og midten er litt myk. De blir sprø når de blir kalde.", "rapsolje i stedet for smør, havredrikk i stedet for melk. Glutenfritt: glutenfri havre og maismel.", "*A er brunere enn B:* sukker gir farge. Da kan folk se forskjellen, og testen er ikke lenger blind. Slukk lyset, eller la dem lukke øynene."),
    `Klassen testet 24 personer. 11 fant den ulike kjeksen. Ren gjetting gir omtrent 8, og grensen for å utelukke flaks er 13. Så de kan ikke si at folk merker forskjell. De kan heller ikke si at folk *ikke* gjør det. Det siste glemmer mange.`
  ],
  oppg: [
    { grad: 1, sp: "Hva er den tredje faktoren? a) Når det selges mye is, drukner flere. b) Barn med store sko leser bedre.", svar: "a) Varme sommerdager: Da spiser flere is, og flere bader. b) Alder: Eldre barn har større føtter og har øvd mer på å lese." },
    { grad: 2, sp: "Risikoen går fra 4 til 5 av 10 000. a) Hvor mange prosent har den økt? b) Hvor mange flere er det per 10 000?", svar: "a) $\\frac{1}{4} = 25\\,\\%$ b) Én av 10 000." },
    { grad: 3, sp: "Forklar hvorfor loddtrekning er bedre enn at folk velger gruppe selv.", svar: "De som velger selv, er ulike fra før. De som velger sunn mat, trener kanskje mer eller har bedre råd. Loddet fordeler slike forskjeller tilfeldig, så gruppene blir omtrent like, også på ting forskerne ikke har tenkt på." },
    { grad: 3, sp: "En nettside skriver: «Studie beviser at rødbeter gir bedre hukommelse.» Studien hadde 12 personer og ingen kontrollgruppe. Skriv en ærlig overskrift.", svar: "For eksempel: «Tolv personer husket litt bedre etter å ha spist rødbeter, men ingen vet om det var rødbetene.» Eller kortere: «Liten studie om rødbeter gir ikke svar.»" },
    { grad: 4, sp: "Klassen fikk 41 mot 19 med åpne glass og 31 mot 29 med skjulte svar. Forklar hva som kan ha skjedd den første gangen. Foreslå hvordan du kunne undersøkt om forklaringen stemmer.", svar: "De første bønnene gjorde glass A fullere, og folk la seg etter flertallet og vennene. For å undersøke det kunne man lagt 20 bønner i glass B på forhånd i halvparten av tiden og i glass A den andre halvparten. Følger stemmene glasset som er fullest fra start, stemmer forklaringen." },
    { grad: 5, sp: "«Elever som spiser frokost hver dag, får bedre karakterer.» Forklar tre ulike grunner til at det kan være slik. Skisser så en undersøkelse som kunne skilt dem fra hverandre, og si hva som gjør den vanskelig å gjennomføre.", svar: "1) Frokosten gjør det lettere å følge med. 2) Motsatt vei: Den som gjør det godt på skolen, har rolige morgener. 3) Tredje faktor: søvn, økonomi eller voksne som er hjemme om morgenen. Undersøkelse: Trekk lodd om hvilke skoler som får gratis frokost i et halvt år, og sammenlign. Vanskelig fordi elevene vet om de får frokost, noen spiser hjemme likevel, det koster penger, og et halvt år kan være for kort til å endre karakterer." }
  ] },

/* ---------- 4B ---------- */
{ navn: "Helseråd, søk og KI", ferd: ["mh10-helseraad"], km: "KM13638", antall: [1, 1, 1, 2, 1],
  inn: [
    `Tobias har fått i oppgave å lage planen for gryta på 80 liter. Han gjør det mange av oss gjør: Han spør en KI. Svaret kommer på fire sekunder, og det er skrevet av noen som høres ut som om de har gjort dette hele livet.`,
    { les: "Gryte til 200 gjester", tekst: "Så hyggelig at dere skal lage mat til hele gata! Her er en enkel plan.\n\nOppskriften er til fire, så dere ganger alt med 50, også salt og chili. Kok gryta dagen før, og la den stå på benken over natta, slik at smaken får satt seg. Varm den til 40 °C før servering, så er den passe å spise.\n\nGluten finnes bare i brød, så gryta er trygg for gjester med cøliaki uansett hvilken buljong dere bruker. Ifølge Mattilsynets veileder 14/2023 kan ferdig mat stå framme i inntil åtte timer.\n\nLykke til med festen!", av: "Et KI-svar, laget for øving" },
    `Tobias synes det ser greit ut. Vilde leser det én gang og finner fram en rød penn.`,
    { tab: [["KI-en skrev", "Riktig er"], ["Gang alt med 50, også salt og chili", "Begynn med tre firedeler av salt og sterkt krydder, og smak til"], ["La den stå på benken over natta", "Fra 60 til 10 °C på høyst to timer, i lave former"], ["Varm til 40 °C", "Rester skal til 75 °C, og holdes over 60 °C"], ["Gluten finnes bare i brød", "Hvete kan også være i buljong, soyasaus og krydderblandinger"], ["Veileder 14/2023: åtte timer", "Veilederen finnes ikke. Høyst omtrent to timer framme"]], t: "Fem feil på åtte setninger. To av dem kunne gjort mange syke." },
    `### Hvorfor den tar feil så pent
En **språkmodell** er laget for å skrive tekst som ligner på gode svar. Den har lest enormt mye, og ofte er svaret riktig. Men den vet ikke alltid når den tar feil, og den skriver like sikkert da. Den kan også finne på tall, sitater og kilder. Det kalles å **hallusinere**. En falsk veileder med nummer og årstall ser akkurat ut som en ekte.

Det betyr ikke at du skal la være å bruke den. Det betyr at du må vite når det haster å sjekke.`,
    { regel: "**Jo mer som står på spill, desto viktigere er det å sjekke selv.**\n\n*Lav risiko:* ideer til fredagskvelden, et bytte for rosmarin, forklaring av et fremmedord.\n*Høy risiko:* allergi, temperaturer, holdbarhet, ville planter og sopp, medisin, spedbarn.\n\nPlukk ut det som kan sjekkes: tall, navn, regler og kilder. Slå dem opp hos noen som har ansvar for svaret.", navn: "Risikoregelen" },
    `### Hvem har ansvaret for svaret?
Gode kilder har noen som svarer for dem, og de viser hvor de har det fra. Se også på **datoen**. Kostrådene ble endret i 2024. En plakat fra 2015 kan derfor være feil uten at noen har løyet.`,
    { tab: [["Kilde", "Tjener på rådet?", "Kan sjekkes?"], ["Helsenorge, Helsedirektoratet", "nei", "ja, viser kilder"], ["Mattilsynet", "nei", "ja, viser til regler"], ["leksikon, lærebok", "nei", "ja, har forfattere"], ["butikk for kosttilskudd", "ja", "sjelden"], ["profil med rabattkode", "ja", "nesten aldri"], ["KI uten kilder", "det vet du ikke", "bare ved å slå opp selv"]], t: "Hvem kan du ringe hvis rådet er galt?" },
    `### Søk som en som vil vite det
Søker du på *er melk farlig*, får du sider som sier at melk er farlig. Søket ditt inneholder allerede svaret. Søk heller på *melk helse forskning* eller *kostråd melk Helsedirektoratet*. Les nettadressen før du åpner siden. Åpne to kilder som ikke har skrevet av hverandre. Er de uenige, se hvem som har grunner.`,
    { feil: "Jeg sjekket på fem nettsider, og alle sa det samme. Da må det være riktig.", rett: "Alle fem hadde kopiert den samme pressemeldingen. Det er én kilde, fem ganger." },
    `### Når svaret er et menneske
Noen spørsmål hører ikke hjemme hos en søkemotor. Gjelder det **deg** og kroppen din, vet et menneske mer: helsesykepleier, fastlegen eller en voksen du stoler på. Helsesykepleier på skolen har taushetsplikt og koster ingenting. Alarmtelefonen for barn og unge er **116 111**. Legevakt er **116 117**, Giftinformasjonen er **22 59 13 00**, og ved fare for liv ringer du **113**.

Skriv heller ikke navn, sykdommer eller bilder av andre inn i en KI. Du vet ikke alltid hva som lagres. «En gjest har nøtteallergi» holder lenge. Etternavn og husnummer er det ingen gryte som trenger.

### Og denne boka?
Hvordan vet du at *denne* boka har rett? Det vet du ikke. Men oppskriftene er regnet over, temperaturene følger Mattilsynets råd, og tallene har årstall så du kan slå dem opp. Finner du en feil, har du brukt kapitlet riktig.

### En ryddig måte å bruke KI på
Vilde ber den om det den er god til: *Lag en sjekkliste for stasjonene på et kjøkken med 24 elever.* Den er nyttig. Så ber hun om en brødoppskrift, tar den gjennom rød penn og prøver den. Den tålte det nesten. KI-en ville steke på 300 °C, og det kan ikke ovnen på skolen. Slik ble den etterpå.`,
    kort({ tittel: "Brød uten elting, kontrollert", porsjoner: 1, enhet: "brød", tid: "10 min arbeid, 12–18 timer heving, 45 min steking", ovn: "230 °C over- og undervarme", bilde: F.mat("grovbrod", { b: 160 }), ting: [[300, "g", "hvetemel"], [100, "g", "sammalt hvetemel, fint"], [1.5, "ts", "salt"], [0.25, "ts", "tørrgjær"], [3, "dl", "kaldt vann"]], utstyr: ["bolle med lokk", "ildfast gryte med lokk", "bakepapir", "grytekluter"], steg: ["Kvelden før: Bland mel, salt og gjær. Rør inn vannet til det ikke er tørt mel igjen. Ikke elt. Sett på lokk, og la bollen stå på benken til neste dag.", "Deigen er klar når den er dobbelt så stor og full av bobler. Hell den ut på et melet bord.", "Brett kantene inn mot midten fra alle fire sider. Legg brødet på bakepapir med skjøten ned, og la det hvile i 45 minutter.", "Sett gryta med lokk inn i ovnen, og varm den i 30 minutter på 230 °C.", "Ta ut gryta med to grytekluter, og løft brødet med papiret ned i den. Stek med lokk i 30 minutter.", "Ta av lokket, og stek i 15 minutter til skorpa er mørk brun. Avkjøl på rist i en time før du skjærer."], tips: "Væskeprosenten er 75: 300 g vann til 400 g mel. Tida gjør det eltingen ellers gjør." }),
    sjekk("Brødet", "det høres hult ut når du banker på bunnen.", "olivener, valnøtter eller en neve solsikkefrø i deigen. Uten gryte: stek på en varm plate, og sett en ildfast form med kokende vann i bunnen av ovnen.", "*Flatt brød:* deigen hevet for lenge, eller den var for våt. *Klissen krumme:* det ble skåret for varmt.")
  ],
  oppg: [
    { grad: 1, sp: "Høy eller lav risiko hvis KI-en tar feil? a) forslag til navn på en rett b) hvor lenge ris kan stå framme c) om en saus er trygg ved nøtteallergi d) hva «blansjere» betyr", svar: "a) lav b) høy c) høy d) lav" },
    { grad: 2, sp: "Gjør søkeordene åpne: a) «hvorfor er brød usunt» b) «bevis på at sukker gjør barn ville».", svar: "For eksempel: a) «brød fullkorn helse kostråd» b) «sukker hyperaktivitet forskning gjennomgang»" },
    { grad: 3, sp: "KI-en skriver: «Ifølge en studie fra 2021 blir kylling trygg ved 60 °C.» Hva kan du sjekke, og hvor?", svar: "Finn studien: Hvem skrev den, og finnes den? Slå opp temperaturen hos Mattilsynet eller Matportalen: Kylling skal til 75 °C i den tykkeste delen. Finner du ikke studien, og myndighetene sier noe annet, bruker du 75 °C." },
    { grad: 4, sp: "Ta svaret Tobias fikk, og skriv en ny instruks til KI-en som gir et bedre svar. Forklar hvorfor du fortsatt må kontrollere det.", svar: "For eksempel: «Lag en plan for en linsegryte til 200 på et kjøkken med tre gryter på 50 liter. Oppgi temperaturer, nedkjøling og allergener, og skriv hvilke myndigheter rådene kommer fra. Si fra når du er usikker.» Et tydelig spørsmål gir et mer brukbart svar, men modellen kan fortsatt finne på tall og kilder. Den vet ikke selv hva som er galt." },
    { grad: 4, sp: "En venn viser deg en profil der en person selger en «kur» mot kviser. Hva sier du, uten å gjøre vennen flau? Skriv 4–5 setninger.", svar: "Et godt svar tar vennen på alvor, stiller spørsmål i stedet for å dømme («Hvem er det som selger den?», «Står det hva som er i?»), nevner at varer ikke har lov til å love å kurere noe, og foreslår helsesykepleier eller apotek. Det sier ikke noe om hvordan vennen ser ut." },
    { grad: 5, sp: "La en KI skrive en oppskrift på en middag til fire, eller bruk en oppskrift fra en ukjent nettside. Gå gjennom den med rød penn: mengder, temperatur, tid, allergener og rekkefølge. Lever oppskriften med rettelser og en vurdering: Hva var godt, hva var farlig, og hvordan fant du det ut?", svar: "Vurder deg selv: Har du sjekket minst fem opplysninger mot en navngitt kilde? Har du skilt mellom feil som gir dårlig mat, og feil som kan gjøre noen syke? Er mengdene rimelige per person? Et godt svar innrømmer også hva du ikke klarte å kontrollere." }
  ] },

/* ---------- 4C ---------- */
{ navn: "Hva forteller de om maten?", ferd: ["mh10-informasjon"], km: "KM13639", antall: [1, 1, 2, 2, 1],
  inn: [
    `Klassen trenger 9 kilo gulrøtter i juni. Eskil har funnet to poser. På den ene er det en rød låve, en hund og teksten *Fra vår lille gård til ditt bord*. På den andre står det *Gulrøtter, 1 kg, Norge*.

«Vi tar den med hunden», sier han.

Hva vet du egentlig om gården? Ingenting. Nesten ingen av oss ser hvor maten blir laget. Derfor må vi kunne lese det andre *forteller* om den.

### Alle står et sted
Alle som forteller om mat, har et ståsted. Det betyr ikke at de lyver. Det betyr at de **velger ut**. Spør: Hva vil avsenderen, og hva er ikke nevnt?`,
    { tab: [["Hvem", "Hva de vil", "Hva de gjerne viser"], ["produsenten", "selge varen", "arbeid, kvalitet, tradisjon"], ["organisasjonen", "endre noe", "problemene"], ["myndighetene", "følge opp loven", "tall og regler"], ["forskeren", "finne ut av det", "funn og usikkerhet"], ["naboen til gården", "ha det fint der", "lukt, støy, arbeidsplasser"]], t: "Fem avsendere, samme gård." },
    `### Ord med og uten innhold
Noen ord på pakken har regler bak seg. Andre er stemning. «Gårdens», «håndlaget» og «ekte» har sjelden en fast betydning. «Frittgående» har derimot krav knyttet til seg når det gjelder egg, og «økologisk» er strengt regulert.`,
    { f: ruter([["norsk", "norske råvarer"], ["okologisk", "økologisk"], ["rettferdig", "rettferdig handel"], ["betegnelse", "beskyttet navn"]].map(([m, t]) => [inn(F.merke(m, { b: 100 }), 2, 2, 100, 88), t]), "Fire merker på mat: norske råvarer, økologisk, rettferdig handel og beskyttet betegnelse", 160), t: "Skisser av fire slags merker. De ekte ser litt annerledes ut." },
    { tab: [["Merke", "Svarer på", "Svarer ikke på"], ["Nyt Norge", "Er råvarene norske?", "klima, dyrevelferd"], ["Ø-merket (Debio)", "Er minst 95 % av jordbruksråvarene økologiske?", "hvor langt den er reist"], ["Fairtrade", "Får bøndene en minstepris og et ekstra beløp?", "helse, klima"], ["Beskyttet betegnelse", "Er den fra stedet eller laget på måten?", "om den er sunn"]], t: "Et merke med uavhengig kontroll er mer verdt enn et fint ord. Men hvert merke svarer bare på ett spørsmål." },
    `### Grønnvasking
**Grønnvasking** er å virke mer miljøvennlig enn man er. Se etter tre tegn: store ord uten tall, grønne blader som ikke betyr noe, og skryt av én liten ting mens resten ikke nevnes. «Nå med 10 % mindre plast i korken» kan være helt sant.

Påstander i reklame må kunne dokumenteres. I juni 2026 vedtok Stortinget strengere regler for ord som «miljøvennlig». De skal etter planen gjelde fra 2027.`,
    { eks: "En kartong er merket «Klimavennlig melk! Kartongen har 30 % lavere utslipp enn før.» Emballasjen står for omtrent 5 % av utslippet til melka i dette tenkte eksemplet. Hvor mye lavere er utslippet for hele varen?", navn: "30 prosent av hva?", los: ["Kartongen sto for 5 av 100 deler. 30 % av 5 er $0{,}3 \\cdot 5 = 1{,}5$ deler.", "Hele varen har altså 1,5 % lavere utslipp enn før.", "Setningen om kartongen er sann. Overskriften «Klimavennlig melk» er noe annet, og den har de ikke vist."] },
    `### Et ekte stridstema: laks
Norge produserer over 1,5 millioner tonn oppdrettslaks i året. Det er mer enn alt kjøttet fra norske gårder til sammen. Se først på hvordan det skjer.`,
    { f: F.bilde("laksevei", { navn: true, maks: 640 }), t: "Fra rogn til middag tar det to til tre år." },
    `Så hør på fire stemmer. Alle er oppdiktet, men argumentene er vanlige.
- *Røkteren:* «Dette er jobben min, og den holder skolen i bygda åpen. Fisken er sunn mat med lavt klimaavtrykk sammenlignet med storfe.»
- *Elvefiskeren:* «Lakselus og rømt fisk ødelegger for villaksen. Når den er borte, er den borte.»
- *Dyrlegen:* «For mange fisk dør i merdene. Vi ville ikke godtatt det i et fjøs.»
- *Kokken:* «Jeg får fersk norsk fisk hele året til en pris folk kan betale.»

Hvem har rett? Alle kan ha det på en gang. Når to sider er uenige, hjelper det å sortere det de sier i tre bunker.`,
    { regel: "**Fakta:** Hvor mange fisk dør i året? Det kan telles.\n\n**Årsaker:** Hvorfor dør de? Det kan forskes på.\n\n**Verdier:** Hvor mye skal arbeidsplasser veie mot dyrevelferd? Det må diskuteres. Ingen måling gir svaret.", navn: "Tre slags spørsmål" },
    `Mange krangler om verdier som om det var fakta, og om fakta som om det var smak. Når du merker at en diskusjon går i ring, spør: *Hvilken bunke er vi i nå?*`,
    { snakk: "Fordel de fire stemmene mellom dere. Bruk tre minutter på å si det beste argumentet for deres side, uten å avbryte. Skriv så ned ett faktum dere er enige om, én årsak dere må slå opp, og én verdi dere er uenige om." },
    `### Hva med gulrøttene?
Amina ringer begge produsentene. Den med hunden kjøper gulrøtter fra fjorten gårder og vasker dem i en stor hall. Den andre er én gård, og den ligger tolv kilometer unna. De hadde ikke råd til tegning av en hund.`,
    { gjor: "Finn tre pakker på kjøkkenet. Skriv av alt på forsiden, og sorter det i to bunker: «kan kontrolleres» og «stemning». Hvor stor del er stemning? Skriv ett spørsmål til produsenten som forsiden burde ha svart på.", navn: "To bunker" }
  ],
  oppg: [
    { grad: 1, sp: "Kan kontrolleres eller stemning? a) «ekte håndverk» b) «52 % sammalt mel» c) «kjærlighet fra gården» d) «Opprinnelse: Spania» e) Ø-merket", svar: "Kan kontrolleres: b, d, e. Stemning: a, c." },
    { grad: 2, sp: "Fakta, årsak eller verdi? a) Er det riktig å holde fisk i merd? b) Hvor mye laks eksporterte Norge i fjor? c) Hvorfor øker antallet lakselus når sjøen blir varmere?", svar: "a) verdi b) fakta c) årsak" },
    { grad: 3, sp: "En vare er økologisk og fløyet inn fra et annet kontinent. En annen er norsk og dyrket med kunstgjødsel. Forklar hvorfor ingen av merkene alene kan si hvilken som er best for miljøet.", svar: "Det økologiske merket sier noe om dyrkingen, ikke om frakten. Merket for norske råvarer sier noe om opprinnelsen, ikke om dyrkingen. Miljø handler om klima, natur, vann og areal, og da må man se på flere opplysninger samtidig." },
    { grad: 3, sp: "«Laget med 100 % ekte frukt.» Ingredienslisten sier: sukker, vann, eplekonsentrat (8 %), aroma. Er setningen på forsiden usann? Forklar.", svar: "Den kan være sann hvis den bare sier at frukten som er brukt, er ekte. Men den får deg til å tro at varen består av frukt. Det er 8 % eplekonsentrat, og det er mest sukker. Setningen er villedende." },
    { grad: 4, sp: "Lag to beskrivelser av den samme kyllinggården på 2–3 setninger: én fra produsenten og én fra en dyrevernorganisasjon. Alt som står i dem, skal kunne være sant samtidig. Skriv så hva en leser burde spurt begge om.", svar: "Eksempel, produsenten: «Familien har drevet gården i tre generasjoner. Kyllingene går fritt innendørs og har tilgang på mat og vann hele døgnet.» Organisasjonen: «Tusenvis av fugler deler én hall og ser aldri dagslys. De vokser så fort at de slaktes etter omtrent en måned.» Spørsmål: Hvor mange fugler er det per kvadratmeter? Hvor mange dør før slakt? Hva sier Mattilsynets kontroll?" },
    { grad: 5, sp: "Velg et annet stridstema om matproduksjon, for eksempel sau på beite, importert soya eller palmeolje. Finn to kilder med ulikt syn. Lag en side som viser hva de er enige om, hvilke fakta de bruker ulikt, og hvilken verdi uenigheten egentlig handler om.", svar: "Et godt svar navngir begge kildene med dato, gjengir begge så de ville kjent seg igjen, finner minst ett felles faktum, viser hvordan utvalget av tall er ulikt, og formulerer verdispørsmålet som et ekte spørsmål uten fasit. Eget syn kommer til slutt og er merket som eget syn." }
  ] },

/* ---------- 4D ---------- */
{ navn: "Forbrukermakt", ferd: ["mh10-makt"], km: "KM13639", antall: [1, 1, 1, 2, 1],
  inn: [
    `Folk liker begge grytene. Da kan klassen velge etter noe annet. Vilde vil bruke norske, gule splitterter, for de vokser her, tåler kjølig vær og holder seg i årevis. Det er bare ett problem: Butikken på hjørnet har ingen. I hylla står det kikerter, fire slag linser og ertesuppe på pose.

«Da får vi ta det de har», sier Dawid.

«Eller spørre», sier Amina.

Hvor mye makt har egentlig en **forbruker**? Kjøper du én pakke, merker ingen det. Men butikken teller hver eneste vare, og når mange velger likt, endrer hylla seg.

### Da oljen forsvant
I 2011 satte en norsk kampanje søkelyset på **palmeolje** og regnskog. Matvarer med palmeolje ble listet opp, kunder spurte, og produsentene byttet ut oljen. På ett år falt bruken i norsk mat med omtrent to tredeler.`,
    { f: liggende([["2011", 100, OKER], ["ett år etter", 33, SALV]], { b: 560, L: 140, M: 110, alt: "Palmeolje i norsk mat: 100 i 2011 og omtrent 33 ett år etter" }), t: "Palmeolje i norsk mat, der bruken i 2011 er satt til 100." },
    `Så hvorfor virket det? Kravet var enkelt å forstå. Det fantes noe å bytte til. Produsentene var redde for ryktet sitt. Og kampanjen hadde en liste, så du kunne se hvem som hadde gjort noe og hvem som ikke hadde.

Saken har også en annen side. Oljepalmen gir mye olje per dekar. Erstattes den av planter som gir mindre, trengs det *mer* jord. Og småbønder kan miste inntekten sin. Derfor mener noen at krav til måten oljen dyrkes på, er bedre enn å la være å kjøpe den.

### Ujevnt fordelt
I 2025 hadde de tre største dagligvarekjedene til sammen omtrent 97 % av handelen i Norge.`,
    { f: F.bilde("makt", { navn: true, maks: 620 }), t: "Du kan velge mellom det som står i hylla. Andre har bestemt hva som står der." },
    `Kjedene bestemmer hva som får plass, i hvilken høyde og til hvilken pris. Du kan bare velge mellom det som er der. Penger er også makt: «Å stemme med lommeboka» gir flest stemmer til dem som har mest. Derfor er det urettferdig å dømme andre for hva de kjøper. Et valg kan være riktig for deg uten å være mulig for alle.

### Fem veier
Handlekurven er én vei. Den er sjelden den sterkeste.`,
    { tab: [["Vei", "Eksempel", "Hvor sterkt?"], ["kjøpe eller la være", "velge fisk med merke", "svakt alene, sterkt når mange gjør det"], ["spørre", "«Hvor kommer den fra?»", "kan nå sjefen i butikken"], ["gå sammen", "underskrifter, kampanje", "sterkt når kravet er tydelig"], ["påvirke regler", "høring, elevråd, parti", "sterkest, men tar tid"], ["lage selv", "dyrke, dele, bytte", "endrer lite, lærer deg mye"]], t: "Regler om reklame, matsvinn og dyrehold er blitt til fordi mange sa fra over lang tid." },
    { tenk: "Burhøns er et eksempel på at flere veier virker sammen. I 2025 var bare 2,4 % av plassene til norske verpehøns i bur. Et forslag om å forby alle bur fra 2030 var på høring i 2026. Hvem kan ha påvirket at tallet er blitt så lavt?", svar: "Kunder som valgte andre egg, kjeder som sluttet å ta inn burhønsegg, organisasjoner som ga informasjon, bønder som bygde om, og politikere som strammet inn reglene for burene. Det er vanskelig å si hvem som betydde mest." },
    `### Nær og langt borte
**Lokalt** kan du kjøpe direkte fra den som har laget maten: på Bondens marked, i en REKO-ring der du bestiller på nett og henter på en parkeringsplass, eller i et andelslandbruk der medlemmene deler avlingen og risikoen. **Globalt** er avstanden større, og da hjelper merker. Fairtrade gir bøndene en minstepris og et ekstra beløp som de selv bestemmer over. Det gjelder ofte kaffe, bananer og kakao.

### Et brev som virker
Klassen skriver til butikksjefen. Birgitte lar dem kaste de to første utkastene. Det tredje blir dette:`,
    { les: "Gule splitterter i hylla", tekst: "Hei!\n\nVi går i 10A og skal lage mat til de 200 som bor i Storgata 5. juni. Vi trenger 6 kilo gule splitterter, og vi vil gjerne ha norske. Dere har ikke det i dag.\n\nKan dere ta dem inn? Vi kan kjøpe hele partiet på forhånd. 63 beboere i gata har skrevet under på at de vil prøve å kjøpe det som er igjen.\n\nKan dere svare oss innen 23. april?\n\nHilsen 10A", av: "Brev 14. april 2027, laget for boka" },
    { regel: "- **Én sak.** Ikke tre.\n- **Noe som kan gjøres** av den som får brevet.\n- **En grunn** til å bry seg: kunder, penger, rykte, lov.\n- **En frist** og et navn å svare til.\n- **Vennlig.** Den som åpner brevet, har sjelden laget problemet.", navn: "Et krav folk kan si ja til" },
    `Svaret kommer 22. april: *Ja, vi prøver. De kommer onsdag.* Og onsdag 28. april står det tolv poser på nederste hylle, under linsene. Eskil flytter én av dem opp i øyehøyde når ingen ser på.`,
    { eks: "Tolv poser à 500 gram til 20 kroner stykket. Butikken beholder kanskje en firedel av prisen. Hvorfor sa butikksjefen ja?", navn: "Hva er seks kilo erter verdt?", los: ["Salget er $12 \\cdot 20 = 240$ kr.", "Butikken sitter igjen med $240 : 4 = 60$ kr. For det skal noen bestille, pakke ut og sette prislapp. Det er knapt verdt bryet.", "Men 63 navn er 63 kunder. Handler hver av dem for 800 kr i uka, er det $63 \\cdot 800 = 50\\,400$ kr i uka som butikken gjerne vil beholde.", "Brevet handlet om erter. Underskriftene handlet om alt det andre."] },
    `Det er dette som er **forbrukermakt**. Én kunde er en stemme. Mange kunder som ber om det samme på samme tid, er et marked. Det virker begge veier: En vare ingen kjøper, forsvinner fra hylla uten at noen bestemte det høyt.`,
    { snakk: "Klassen fikk det de ba om. Hva om 63 naboer hadde skrevet under på at butikken skulle *slutte* å selge noe andre i gata vil ha? Når er det riktig å bruke forbrukermakt, og når blir det å bestemme over andre?" },
    `Mens du venter på svar, kan du lage pudding. Kakao er en av råvarene der reisen er lengst og lønna ofte lavest.`,
    kort({ tittel: "Sjokoladepudding på kasserolle", porsjoner: 4, tid: "15 min + avkjøling", bilde: F.mat("sjokolade", { b: 160 }), ting: [[5, "dl", "melk"], [3, "ss", "maisstivelse"], [3, "ss", "kakao"], [0.5, "dl", "sukker"], [1, "krm", "salt"], [50, "g", "mørk sjokolade"], "Ved siden av", [1, "dl", "fløte, yoghurt eller bær"]], utstyr: ["kasserolle", "visp", "fire små skåler"], steg: ["Bland maisstivelse, kakao, sukker og salt tørt i en kald kasserolle. Da blir det ikke klumper.", "Visp inn 1 dl kald melk til det er en glatt røre. Hell i resten av melka.", "Varm opp på middels varme, og visp i bunnen hele tiden. Når det bobler, tykner det på noen sekunder.", "La det boble i ett minutt, så stivelsen blir ferdig kokt og ikke smaker mel.", "Ta kasserollen av varmen, og rør inn hakket sjokolade til den er smeltet. Smak. Saltet skal ikke merkes, bare savnes hvis det ikke er der.", "Hell i skåler. Sett dem i kjøleskapet i minst en time."], tips: "Vil du slippe skinn på toppen, legger du et stykke bakepapir rett på puddingen mens den er varm." }),
    sjekk("Puddingen", "den dekker baksiden av en skje når den er varm, og dirrer når den er kald.", "havredrikk i stedet for melk, og mørk sjokolade uten melk: Da er den vegansk. Appelsinskall eller kardemomme gir retning.", "*Klumper:* gni den gjennom en sil. *Tynn:* den kokte aldri. Varm den opp igjen til den bobler i ett minutt.")
  ],
  oppg: [
    { grad: 1, sp: "Hvilken vei er brukt? a) Elevrådet ber om frukt i kantina. b) Naboene bestiller fisk rett fra båten. c) En familie slutter å kjøpe en vare. d) Tusen personer skriver under på et krav.", svar: "a) påvirke regler (elevrådet) eller spørre b) kjøpe direkte lokalt c) la være å kjøpe d) gå sammen" },
    { grad: 2, sp: "Norge hadde dagligvarehandel for 239 milliarder kroner i 2025. De tre største hadde omtrent 97 %. Hvor mange milliarder hadde alle de andre?", svar: "3 % av 239 er $0{,}03 \\cdot 239 \\approx 7$ milliarder kroner." },
    { grad: 3, sp: "Hva gjorde at palmeoljekampanjen virket? Velg de to viktigste grunnene, og begrunn.", svar: "For eksempel: Det fantes noe å bytte til, så kravet kunne oppfylles raskt. Og listene gjorde det synlig hvem som hadde gjort noe, så produsentene fikk en grunn til å skynde seg. Andre grunner kan også være gode når de er begrunnet." },
    { grad: 4, sp: "Forbedre brevet: «Dere selger masse dårlig mat og ødelegger klimaet. Dere burde skamme dere og slutte med plast og kjøtt og sukker.»", svar: "Et godt svar har én sak, noe butikken kan gjøre, en grunn og en frist. For eksempel: «Hei! Agurkene deres er pakket i plast enkeltvis. Kan dere prøve å selge dem uten plast i fire uker og telle hvor mange som blir kastet? Vi er 40 elever som handler hos dere, og vi hjelper gjerne til med å telle. Kan dere svare innen 1. mai?»" },
    { grad: 4, sp: "«Det er bare å stemme med lommeboka.» Finn det som stemmer i påstanden, og det som ikke stemmer. Bruk minst ett tall fra kapitlet.", svar: "Det stemmer at butikker teller salg, og at mange valg til sammen virker, som med palmeoljen (ned to tredeler). Men de med lite penger får få «stemmer», og du kan bare velge mellom det tre kjeder med 97 % av handelen har satt i hylla. Regler og samlede krav virker ofte sterkere enn enkeltkjøp." },
    { grad: 5, sp: "Velg en råvare dere bruker ofte. Finn ut hvor den kommer fra, og hva som er vanskelig med den. Lag en plan for å endre én ting: Hvem kan endre det, hvilket krav stiller du, hvilken vei velger du, og hvordan vet du etterpå om det virket?", svar: "Et godt svar har ett tydelig krav til én mottaker, en grunn mottakeren bryr seg om, en vei som passer til problemet, og noe som kan måles, for eksempel antall varer i hylla eller et skriftlig svar. Det nevner også hvem som kan tape på endringen." }
  ] },

/* ---------- 4E ---------- */
{ navn: "Test deg selv: kapittel 4",
  inn: [
    `### Slik viser du det: sjekke en kilde
Når du skal vurdere en kilde på en prøve, er det lett å skrive det samme hver gang: «Kilden er troverdig fordi den er fra en kjent side.» Da har du ikke vurdert den. Mange bruker huskeordet **TONE**. Det virker når du skriver noe *bestemt* på hver bokstav.`,
    { tab: [["TONE", "Spør", "Skriv ikke bare"], ["Troverdighet", "Hvem står bak, og hva kan de?", "«kjent side»"], ["Objektivitet", "Hva vil de, og hva tjener de på det?", "«nøytral»"], ["Nøyaktighet", "Kan tallene spores? Når er det skrevet?", "«mange tall»"], ["Egnethet", "Svarer den på *mitt* spørsmål?", "«relevant»"]], t: "Fire spørsmål. Det siste blir oftest glemt." },
    `En god kildevurdering ender med hva du kan *bruke* kilden til. Reklamen til en melprodusent er en dårlig kilde til hva som er sunt, og en god kilde til hvordan melprodusenter snakker om helse.

Her er en vurdering av en annen kilde, skrevet av en elev. Oppgaven var om honning hjelper mot hoste, og kilden var nettsiden til en bigård:`,
    { les: "Kildevurdering: «Honning, naturens egen hostesaft»", tekst: "Siden er laget av en bigård som selger honning. De kan mye om bier, men de skriver ikke at de har spurt noen med medisinsk utdanning.\n\nDe tjener på at jeg tror på det, og de nevner ingen ulemper. Jeg vet fra før at barn under ett år aldri skal ha honning, og det står ikke der. Det er en viktig ting å utelate.\n\nDe skriver «studier viser», men de sier ikke hvilke. Siden har ingen dato.\n\nKilden svarer på hva bigården mener, ikke på om honning virker. Jeg kan bruke den som eksempel på reklame. For å svare på spørsmålet må jeg finne en gjennomgang av forskning, for eksempel gjennom Helsebiblioteket.", av: "Elevtekst, laget for boka" },
    `Legg merke til at eleven ikke sier at honning *ikke* hjelper. Hen sier at denne kilden ikke kan svare på det. Det er en viktig forskjell. En dårlig kilde gjør ikke påstanden gal, den gjør den bare ubevist.

Pass også på det motsatte. En kilde kan ha fine titler, mange fotnoter og et vitenskapelig navn, og likevel svare på noe annet enn det du spurte om. Da er den troverdig og ubrukelig på en gang.

### Saken
Avisa *Haugbru Tidende* har denne overskriften: **Grøt gir toppkarakterer!** Under står det: *Elever som spiser havregrøt, får bedre karakterer. Det viser en ny studie. – Spis grøt, sier forskerne.*

Amina finner pressemeldingen saken bygger på. Her er det viktigste. Alt er laget for øving:

*«412 elever på 10. trinn i seks kommuner svarte på et spørreskjema i mars. De krysset av for hva de hadde spist til frokost den siste uka, og oppga karakterene sine selv. De 96 som hadde spist havregrøt minst tre dager, hadde et snitt på 4,3. De andre hadde 3,9. Undersøkelsen spurte ikke om søvn, økonomi eller om elevene spiste frokost i det hele tatt. Vi vet derfor ikke om grøten er årsaken. Undersøkelsen er betalt av Grynmølla AS.»*

Avisa hadde én setning til, helt nederst: *Saken er skrevet etter en pressemelding fra Grynmølla.*`
  ],
  oppg: [
    { grad: 1, sp: "Hvor mange elever spiste havregrøt minst tre dager, og hvor stor andel er det av alle?", svar: "96 av 412. $\\frac{96}{412} \\approx 0{,}233 = 23\\,\\%$." },
    { grad: 2, sp: "Er dette en observasjon eller et eksperiment? Hvordan ser du det?", svar: "En observasjon. Elevene valgte selv hva de spiste, og ingen trakk lodd." },
    { grad: 3, sp: "Finn to steder der avisa sier mer enn pressemeldingen gjør.", svar: "Avisa skriver «gir» og «får», som om grøten er årsaken. Pressemeldingen sier at de ikke vet det. Avisa skriver også «Spis grøt, sier forskerne», men det rådet står ikke i pressemeldingen. «Toppkarakterer» er dessuten et sterkt ord for 4,3." },
    { grad: 3, sp: "Foreslå to tredje faktorer som kan forklare forskjellen mellom 4,3 og 3,9.", svar: "For eksempel at elever som rekker grøt, står opp i tide og har sovet nok, eller at de har voksne hjemme som lager frokost. Kanskje spiste mange av de andre ingen frokost, og da er det frokosten, ikke grøten, som skiller dem." },
    { grad: 4, sp: "Vurder pressemeldingen med TONE. Skriv én eller to bestemte setninger på hver bokstav, og avslutt med hva den kan brukes til.", svar: "T: Grynmølla selger havregryn og er ikke et forskningsmiljø. Vi vet ikke hvem som har gjort undersøkelsen. O: De tjener på at folk spiser grøt, men de innrømmer selv at årsaken er ukjent. N: Antall, tid og snitt er oppgitt, men karakterene er oppgitt av elevene selv, og søvn er ikke målt. E: Den svarer på om det er en sammenheng, ikke på om grøt gir bedre karakterer. Kan brukes som eksempel på samvariasjon og til å lage et bedre spørsmål." },
    { grad: 4, sp: "Skriv avissaken på nytt med ærlig overskrift og høyst fire setninger.", svar: "For eksempel: «Elever som spiser grøt, har litt bedre karakterer. Ingen vet hvorfor. 412 elever i seks kommuner har svart på hva de spiser til frokost. De som spiste havregrøt minst tre dager i uka, hadde et karaktersnitt på 4,3, mot 3,9 blant de andre. Undersøkelsen spurte ikke om søvn eller økonomi, og den er betalt av en produsent av havregryn.»" },
    { grad: 5, sp: "En KI blir spurt: «Gir grøt bedre karakterer?» Den svarer: «Ja, ifølge en studie av 412 elever øker grøt karakteren med 0,4.» Forklar steg for steg hvordan opplysningen er blitt endret fra spørreskjema til KI-svar. Hvem har ansvaret, og hvordan kunne feilen vært stoppet?", svar: "Spørreskjemaet viste en sammenheng med forbehold. Pressemeldingen beholdt forbeholdet, men hadde et mål. Avisa fjernet det og skrev «gir». KI-en leste avisa og gjorde forskjellen mellom to grupper til en virkning på 0,4. Hvert ledd gjorde setningen enklere og sikrere. Grynmølla valgte hva som skulle undersøkes, avisa skulle ha sjekket, og leseren kan gå tilbake til kilden. Feilen kunne vært stoppet ved å beholde ordet «sammenheng», oppgi hvem som betalte, og lenke til undersøkelsen." }
  ] }
  ],
  sam: ["To ting som øker sammen, kan ha en tredje faktor som felles årsak.", "Loddtrekning og blinding gjør at grupper kan sammenlignes. Observasjoner viser sammenheng, ikke årsak.", "Spør alltid: Prosent av hva? Oppgi både relativ og absolutt økning.", "En KI skriver like sikkert når den tar feil. Jo mer som står på spill, desto viktigere er det å slå opp selv.", "Alle som forteller om mat, velger ut. Merker svarer på ett spørsmål hver.", "Skill mellom fakta, årsaker og verdier når folk er uenige.", "Forbrukere har mest makt når de er mange, har ett tydelig krav og vet hvem som kan si ja."] },
]];
}
