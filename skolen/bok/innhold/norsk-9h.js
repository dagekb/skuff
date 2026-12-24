/* Norsk 9, kapittel 8: De sakkyndige (l9-uenige, l9-sakprosa, s9-sitat, s9-klart-spraak). Anmeldelsen, etterordet, lederen, essayet og brevet fra Telegrafverket er skrevet for boka. Leksikonkilden i 8C er snl.no/telegrafi (Harald Øverby). */
{
const { nn, r9, c9, p9, t9, ark9, aapner9, merk9, boks9, avsn9, brev9, bevis9, avis9, setn9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9 } = BOKER["norsk-9"].v;
const ANM = `Randi Skogvolls nye roman handler om et skilletegn. Det høres ut som en spøk. Det er det ikke.

Telegrafisten Alma har én venn på øya, og venninnen skal reise. Da hender det noe med et telegram. Skogvoll er for klok til å peke. Men leseren ser kaffekoppen som står urørt, hører det ene ordet «Onsdag», og forstår det Alma ikke klarer å si: Hun gjorde det fordi hun ikke orket å bli alene igjen.

Boka er best når den tier. Den er svakest i de lange beskrivelsene av vær, og Peder som gammel mann er litt for glad i sine egne setninger. Men forhøret er noe av det beste jeg har lest i år, og det er på fire sider.

Skogvoll har skrevet om kjærlighet som holder for hardt. Les den.`;
const ETTER = `I snart førti år har lesere vært sikre på at Alma satte kommaet. De fleste kan ikke si hvor i boka det står. Det er ikke så rart, for det står ikke noe sted.

Slå opp på side 7. «Et sted mellom apparatet og det kjøkkenbordet ble det satt et komma.» Skogvoll kunne ha skrevet hvem. Hun underviste i norsk i tjue år og visste godt hva hun gjorde da hun lot være.

Betyr det at Alma er uskyldig? Nei. Det betyr at romanen holder tilbake en opplysning, og at den gjør det åpent. Jeg tror ikke poenget er å finne den skyldige. Jeg tror poenget er å merke hvor fort vi fant en.

Noen vil si at dette er å lese for nøye. Jeg har aldri forstått hva det skulle være.`;
const venn = () => ark9(640, 330, `<ellipse cx="228" cy="172" rx="212" ry="138" fill="color-mix(in srgb,${ROD9} 15%,var(--kort))" stroke="${ROD9}" stroke-width="2.5"/><ellipse cx="412" cy="172" rx="212" ry="138" fill="${BLA9}" fill-opacity=".15" stroke="${BLA9}" stroke-width="2.5"/>` + t9(120, 22, "Moe, 1974", { s: 20, v: 700, f: ROD9 }) + t9(520, 22, "Vik, 2011", { s: 20, v: 700, f: BLA9 })
  + [["Alma gjorde", 112], ["det.", 135], ["Grunnen var", 178], ["ensomhet.", 201]].map(([o, y]) => t9(104, y, o, { s: 18, v: 500 })).join("") + [["Teksten sier", 112], ["ikke hvem.", 135], ["Det er selve", 178], ["poenget.", 201]].map(([o, y]) => t9(536, y, o, { s: 18, v: 500 })).join("")
  + [["Kommaet ble satt.", 116], ["Ingen sier rett ut", 156], ["hvem som gjorde det.", 178], ["Forfatteren", 218], ["gjør det med vilje.", 240]].map(([o, y]) => t9(320, y, o, { s: 18 })).join(""), "Et venndiagram. Bare Moe 1974: Alma gjorde det, og grunnen var ensomhet. Bare Vik 2011: Teksten sier ikke hvem, og det er selve poenget. Begge: Kommaet ble satt, ingen sier rett ut hvem som gjorde det, og forfatteren gjør det med vilje.", 600);
const passiv = () => `<div style="max-width:640px;margin:0 auto;display:grid;gap:14px">${[["Aktiv", [["Stormen", "hvem", BLA9], ["brøt", "gjør", ROD9], ["linja", "hva", GRO9]]], ["Passiv", [["Linja", "hva", GRO9], ["ble brutt", "skjer", ROD9], ["av stormen", "hvem", BLA9]]], ["Passiv uten «av»", [["Linja", "hva", GRO9], ["ble brutt", "skjer", ROD9], ["…", "hvem?", GRA9]]]].map(([n, l]) => `<div style="display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center"><b style="flex:0 0 150px;font-size:.92em">${n}</b>${setn9(l)}</div>`).join("")}</div>`;

BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "De sakkyndige", f: aapner9(8), laer: ["å finne ut hva kilder er uenige om, og hvem som begrunner best", "å kjenne igjen essay, leder, anmeldelse og andre sjangrer i sakprosa", "å sitere riktig og lage kildeliste", "å skrive klart, og å høre hva en passiv setning lar være å si"],
  inn: [`Retten hadde innkalt to sakkyndige. Ingen av dem kunne komme, for den ene var død, og den andre svarte ikke på e-post. Men begge hadde skrevet.`,
    { f: bevis9("H", "Anmeldelse av Reidun Moe, Kystposten, 12. oktober 1974", avis9("Kystposten", "12. oktober 1974", "Seks ord om å holde for hardt", "", ANM, { b: 640 })) },
    { f: bevis9("I", "Fra etterordet til nyutgaven, av litteraturviter Kåre Vik (2011)", boks9(avsn9(ETTER), { b: 620, bg: "#fffdf7" })) },
    `«Da er de uenige», sa Yusuf.

«Om hva?» spurte Ingunn.

Det viste seg å være et mye bedre spørsmål enn det hørtes ut som.`],
  del: [
    { navn: "Når kildene er uenige", ferd: ["l9-uenige"], km: "KM14190 KM14199", inn: [
      `Reidun Moe mener at Alma gjorde det. Kåre Vik mener at vi ikke vet. Begge har lest den samme boka, og ingen av dem lyver. Når to kilder spriker, er det fristende å velge den man liker best. Gjør heller som retten: Finn ut nøyaktig *hva* de er uenige om.

### Tre slags uenighet

- **Fakta:** Hva skjedde? Dette kan sjekkes. *Kom telegrammet mandag eller tirsdag?*
- **Tolkning:** Hva betyr det? Her må man begrunne. *Viser koppen som står urørt, at Alma har dårlig samvittighet?*
- **Vekt:** Hva er viktigst? Her kan to kloke mennesker være uenige for alltid. *Er det verre å lyve enn å tie?*

De fleste krangler går i stå fordi den ene snakker om fakta og den andre om vekt. Før du velger side, tegner du uenigheten:`,
      { f: venn(), t: "Det de er enige om, står i midten. Det er det sikreste i hele diagrammet." },
      `Når to kilder som er uenige om mye, likevel sier det samme, er det ofte pålitelig. Her er begge enige om at romanen aldri sier rett ut hvem som satte kommaet. Det gjelder også Moe, for hun skriver at Skogvoll «er for klok til å peke».

### Fire spørsmål til hver kilde`,
      { tab: [["Spørsmål", "Moe, 1974", "Vik, 2011"], ["**Hvem er det?**", "anmelder i avis", "litteraturviter"], ["**Hva vil teksten?**", "gi leserne et råd om en ny bok", "få folk til å lese boka på nytt"], ["**Hvordan vet hen det?**", "viser til koppen og ordet «Onsdag»", "viser til en setning på side 7"], ["**Når?**", "da boka var ny, trolig etter én lesing", "etter 37 år med lesere og andres tolkninger"]] },
      `Ingen av svarene gjør en kilde verdiløs. Moe skrev fort, men hun så noe viktig ved forhøret. Vik hadde god tid, men han har også en egen idé han er glad i.

### Midt imellom er ikke sant

Én har rett, og én tar feil. Da er det ikke rettferdig å møtes på midten. Sier en kilde at jorda er rund og en annen at den er flat, er den ikke litt oval. Se på *begrunnelsen*, ikke på avstanden mellom dem.

Pass også på at to kilder kan være den samme kilden. Finner du den samme setningen på fire nettsider, har de kanskje skrevet av hverandre. Da har du én kilde, fire ganger. En språkmodell som svarer deg uten å si hvor den har det fra, er heller ikke en kilde. Den kan peke deg mot noen, og så må du gå dit selv.`,
      { eks: "Ylva sier: «Moe var der da boka kom ut, så hun vet best.» Vurder argumentet.", los: ["**Hva er påstanden?** At nærhet i tid gjør kilden bedre.", "**Når stemmer det?** Når kilden så noe *skje*. Et vitne fra 1911 ville vært nyttig.", "**Stemmer det her?** Moe var ikke på Gråvær. Hun leste en bok, og den samme boka kan Vik lese.", "**Hva er forskjellen da?** Moe vet mer om hvordan folk leste i 1974. Vik har hatt tid til å sjekke hva som faktisk står.", "**Svar:** Argumentet passer for hendelser, men ikke for en tolkning av en tekst. Der teller begrunnelsen."] },
      { feil: "Den ene sier skyldig, og den andre sier uskyldig. Da er hun nok halvveis skyldig.", rett: "Moe bygger på to tegn i teksten og tolker dem. Vik viser at teksten aldri sier hvem. De svarer altså på ulike spørsmål: *Hva tror jeg?* og *Hva vet vi?*" },
      { regel: "1. **Tegn** uenigheten. Hva er de enige om?\n2. **Sorter:** fakta, tolkning eller vekt?\n3. **Spør** hver kilde: hvem, hvorfor, hvordan, når?\n4. **Følg begrunnelsen**, ikke midten.\n5. **Si fra** hvor sikker du er til slutt.", navn: "Når kilder spriker" }
    ], oppg: [
      { grad: 1, sp: "Fakta, tolkning eller vekt?\na) Boka kom ut i 1974.\nb) Det er viktigere å være snill enn å være ærlig.\nc) Den åpne døra på slutten av forhøret viser at Hanna aldri kommer tilbake.", svar: "a) Fakta b) Vekt c) Tolkning" },
      { grad: 2, sp: "Finn to ting Moe og Vik er enige om, og to ting de er uenige om. Bruk egne ord.", svar: "Enige: At forfatteren lar være å si hvem det var, og at hun er en dyktig forfatter som gjør det med vilje. Uenige: Om Alma gjorde det, og om hva som er viktigst ved boka (ensomheten eller lesernes raske dom)." },
      { grad: 3, sp: "Moe skriver «forstår det Alma ikke klarer å si». Er det et faktum eller en tolkning? Hvordan ser setningen ut, og hvordan kunne hun ha skrevet den mer ærlig?", svar: "Det er en tolkning som er skrevet som et faktum. *Forstår* later som om det finnes et riktig svar. Mer ærlig: «Jeg leser det slik at Alma ikke klarer å si det» eller «Mye tyder på at …»." },
      { grad: 4, sp: "Finn to kilder som er uenige om noe du er opptatt av (en regel, en spiller, en film, et klimatiltak). Lag et venndiagram, og skriv 150 ord om hva uenigheten egentlig består i.", svar: "Et godt svar har minst to punkter i midten, sorterer uenigheten som fakta, tolkning eller vekt, og sier hvilken kilde som begrunner best, uten å gjøre den andre dum." },
      { grad: 5, sp: "Skriv en sakkyndig uttalelse til retten på 250 ord: *Hva kan man slutte om Alma ut fra romanen, og hva kan man ikke slutte?* Bruk både Moe og Vik, vis til dem på riktig måte, og vær tydelig på hvor sikker du er på hvert punkt.", svar: "Et godt svar skiller mellom det som er sikkert (Alma skrev blanketten, så feilen onsdag og tidde), det som er rimelig (hun hadde noe å miste), og det som er åpent (hvem som satte kommaet). Begge kildene er brukt til noe, ikke bare nevnt, og styrkegrader som *sikkert, trolig, kan* er valgt med omhu." }
    ], antall: [1, 0, 1, 0, 1] },
    { navn: "Sjangrer i sakprosa", ferd: ["l9-sakprosa"], km: "KM14188 KM14193", inn: [
      `En anmeldelse og et etterord er begge **sakprosa**: tekster som handler om virkeligheten. Likevel leser du dem ulikt. Den første skal hjelpe deg å velge bok, og den andre skal hjelpe deg å forstå en du alt har lest. Når du kjenner sjangeren, vet du hva du kan *kreve* av teksten.`,
      { tab: [["Sjanger", "Hvem snakker?", "Hva vil teksten?"], ["**Nyhet**", "journalisten, som er nøytral", "fortelle hva som har skjedd"], ["**Leder**", "avisa selv, ofte uten navn", "mene noe på vegne av avisa"], ["**Kronikk**", "en som kan noe, med fullt navn", "forklare og mene, med god plass"], ["**Anmeldelse**", "en som har sett, lest eller hørt", "vurdere og gi råd"], ["**Essay**", "et *jeg* som undrer seg", "tenke høyt om noe"], ["**Biografi**", "en som har undersøkt et liv", "fortelle om et menneske"], ["**Fagartikkel**", "en som kan stoffet, nesten usynlig", "forklare med begreper og kilder"]] },
      `Legg merke til at bare noen av dem er nøytrale. *Sakprosa* betyr at teksten skal stå til ansvar for virkeligheten. Det betyr ikke at den er uten mening.

### En leder

**Lederen** er avisas egen stemme. Den står gjerne fast på samme plass, sier «vi» og mener noe om en aktuell sak. Noah var redaktør, journalist og avisbud i samme person, så han måtte spørre seg selv om lov:`,
      { f: avis9("9B Nytt mener", "Fredag 10. mars", "La henne svare", "", `I to måneder har 9B behandlet saken mot Alma Voll. Mye er blitt sagt om henne. Hun har fått si lite selv.

Det skyldes ikke bare romanen. Det skyldes også oss. Vi har spurt hva hun gjorde, og nesten aldri hvordan hun hadde det. Denne avisa har gjort det samme.

Vi mener at retten må bruke en hel dag på Almas egne ord før dommen faller. Den som skal dømmes, skal først bli hørt.`, { b: 560 }) },
      `Tre ting gjør dette til en leder: et *vi*, en aktuell sak og et klart krav til slutt. Den innrømmer dessuten noe, og det gjør kravet sterkere.

### Et essay

**Essayet** er sakprosa som tenker mens det går. Ordet kommer fra fransk og betyr *forsøk*. Et essay trenger ikke komme fram til et svar, men det må gå et sted. Linh skrev dette en kveld hun egentlig skulle renskrive protokollen:`,
      { les: "Om å skrive ned ingenting", av: "Linh, rettsskriver", tekst: `Jeg har skrevet ned alt som er sagt i rettssaken siden januar. Det er 61 sider. Nå har jeg et problem, og det er alt som ikke er sagt.

Den tredje torsdagen var det helt stille etter at Tiril hadde lest «Onsdag». Det varte i elleve sekunder. Jeg vet det, for jeg telte. Hva skulle jeg skrive? *Stillhet.* Da ser det ut som om det ikke skjedde noe.

I musikken har de tegn for pauser, og en pause varer like lenge som en tone. Vi som skriver, har bare punktum og komma. De er laget for øyet. Ingen av dem varer.

Moren min tier på to måter. Den ene er når hun er sliten. Den andre er når jeg har sagt noe dumt og hun venter på at jeg skal høre det selv. Utenfra er de helt like. Jeg har brukt femten år på å lære forskjellen.

Kanskje er det det en dommer må ha: femten år. Vi har fått elleve torsdager.

I protokollen skrev jeg til slutt: *Elleve sekunder.*` },
      `Se hvor teksten går: fra et praktisk problem (hva skal jeg skrive?) via musikk og en mor til et stort spørsmål (hvordan kan vi dømme noen vi ikke kjenner?), og så tilbake til protokollen. Et essay har ofte denne formen. Det tar en omvei og kommer hjem med noe.`,
      { eks: "Hvilken sjanger er anmeldelsen til Reidun Moe, og hvordan ser du det? Finn fire kjennetegn.", los: ["**Fakta om verket:** Vi får vite hvem som har skrevet det, og litt om handlingen. Men hun røper ikke slutten.", "**Vurdering:** *best når den tier*, *svakest i de lange beskrivelsene av vær*.", "**Begrunnelse:** Hun nevner koppen, ordet «Onsdag» og forhøret. Mening uten eksempel er bare smak.", "**Råd:** *Les den.*", "**Sammenlign:** Et etterord ville ikke gitt råd om å lese boka, for den som leser etterordet, har den i hånda."] },
      { feil: "Lederen i avisa er nøytral, for den står i avisa.", rett: "Lederen er en meningstekst. Den er merket som det («mener», «leder», fast plass).\n\nSpør alltid: Er dette nyheten eller det avisa *mener* om nyheten?" },
      { regel: "- **Hvem** snakker: et *jeg*, et *vi* eller ingen?\n- **Hva** vil teksten: fortelle, forklare, vurdere, mene eller undre seg?\n- **Hvordan** høres den ut: saklig, personlig, spiss?\n- **Hva kan jeg kreve?** Kilder av en fagartikkel. Begrunnelse av en anmeldelse. En tanke av et essay.", navn: "Tre spørsmål og et krav" }
    ], oppg: [
      { grad: 1, sp: "Hvilken sjanger er trolig dette?\na) «Vi mener at kommunen må snu.»\nb) «Boka anbefales, selv om slutten er forutsigbar.»\nc) «Hun ble født i Vardø i 1931.»\nd) «Hvorfor teller vi sauer, egentlig? Jeg har aldri sovnet av det.»", svar: "a) Leder b) Anmeldelse c) Biografi d) Essay" },
      { grad: 2, sp: "Finn to steder der Reidun Moe vurderer boka, og to steder der hun bare beskriver den.", svar: "For eksempel: Vurderer: «Boka er best når den tier» og «litt for glad i sine egne setninger». Beskriver: «Telegrafisten Alma har én venn på øya» og «det er på fire sider»." },
      { grad: 3, sp: "Essayet til Linh slutter med to ord. Hva sier de, og hvorfor er det et bedre svar enn *Stillhet*?", svar: "«Elleve sekunder» sier at noe varte. Leseren kan telle selv og kjenne hvor lenge det er. *Stillhet* sier bare at lyden manglet. Slutten svarer på problemet hun begynte med, uten å forklare hva stillheten betydde." },
      { grad: 4, sp: "Skriv en anmeldelse på 200 ord av noe du har lest, sett, hørt eller spist på skolen. Den skal ha en kort beskrivelse, minst to vurderinger med begrunnelse, én innvending og et råd.", svar: "Et godt svar viser til bestemte steder («da hovedpersonen …»), røper ikke slutten og har en innvending selv om dommen er god. Kontroller at hver vurdering har et *fordi* eller et eksempel." },
      { grad: 5, sp: "Skriv et essay på 300–400 ord som begynner med et lite, praktisk problem og ender med et større spørsmål. Bruk *jeg*, ta minst én omvei, og kom tilbake til problemet på slutten. Du trenger ikke svare.", svar: "Vurder om det finnes en tanke som endrer seg underveis. Et svakt essay sier det samme i begynnelsen og på slutten. Omveien (en annen ting som ligner) skal kaste lys over det første, og siste setning bør være konkret." }
    ], antall: [1, 0, 1, 1, 0] },
    { navn: "Lånte ord", ferd: ["s9-sitat"], km: "KM14190", inn: [
      `Noah hadde lest etterordet og laget en sak av det. Overskriften var *Ekspert: – Alma er uskyldig*. Under sto dette sitatet:

> «Alma er uskyldig […] det står ikke noe sted.»

Hvert ord er hentet fra Kåre Vik. Slå opp i bevis I og se hva han egentlig skrev.

Å sitere er å låne. Da gjelder det samme som når du låner en sykkel: Du sier hvem du har lånt av, du leverer den tilbake i samme stand, og du skrur ikke av hjulene underveis.

### Sitat eller parafrase

- Et **sitat** er ordene *nøyaktig* slik de står. Det skal ha hermetegn og kilde, gjerne med sidetall.
- En **parafrase** er innholdet med *dine* ord. Da trenger du ikke hermetegn, men du trenger fortsatt kilde.

Bruk sitat når ordlyden betyr noe. Skal du bare gjengi et faktum, er en parafrase nesten alltid bedre, for da flyter teksten.

### Når du må endre litt`,
      { tab: [["Tegn", "Betyr", "Eksempel"], ["**[…]**", "Her har jeg tatt bort noe.", "«Et sted […] ble det satt et komma.»"], ["**[ord]**", "Dette har jeg lagt til.", "«Hun [Alma] var nøyaktig.»"], ["**(s. 7)**", "Her står det.", "(Skogvoll, 1974, s. 7)"]] },
      `Regelen for alle tre er den samme: **Meningen skal være uendret.** Noah hadde satt inn […] akkurat slik tabellen sier, og løyet likevel.

### En fagtekst med kilder

Birk skrev dette avsnittet til den skriftlige delen av saken. Følg tallene:`,
      { f: merk9(`Morsetelegrafen ble bygd ut i Norge fra 1855 (Øverby, u.å.). [1] Et telegram gikk mye fortere enn et brev, men avsenderen måtte veie ordene. I romanen *Seks ord* sier Peder det slik: «Det kostet penger for hvert ord» (Skogvoll, 1974, s. 5). [2] Derfor strøk folk alt de kunne unnvære, også tegnene. Edvard forklarer i brevet sitt at tegn må man «be om og betale for» (Skogvoll, 1974, s. 58). [3] Litteraturviteren Kåre Vik (2011) mener at forfatteren med vilje lar være å si hvem som satte kommaet. [4]`, ["Parafrase med kilde. *U.å.* betyr «uten år».", "Sitat. En innledning gjør at det ikke faller ned fra taket.", "Bare den biten han trenger, bygd inn i hans egen setning.", "Navnet er med i teksten, så bare årstallet står i parentes."], { tittel: "Hvorfor telegrammer var korte" }) },
      `Alt han har brukt, står i **kildelista**, og alt i kildelista er brukt. Lista er ordnet alfabetisk etter etternavn:`,
      { f: merk9(`Skogvoll, Randi (1974). *Seks ord*. Kystforlaget. [1]

Vik, Kåre (2011). Etterord. I R. Skogvoll, *Seks ord* (s. 165–171). Kystforlaget. [2]

Øverby, Harald (u.å.). Telegrafi. *Store norske leksikon*. Hentet [dato] fra snl.no/telegrafi [3]`.replace("[dato]", "9. mars 2028"), ["Bok: forfatter, år, tittel, forlag.", "Del av en bok: Hvem skrev delen, og hvor står den?", "Nettartikkel: tittel, nettsted, dato du leste den (skriv året også) og adresse. Nettsider endrer seg."], { tittel: "Kilder" }), t: "Det finnes flere måter å sette opp en kildeliste på. Bruk den skolen din bruker, og bruk den samme hele veien." },
      `Leksikonartikkelen finnes på ordentlig. Boka og etterordet finnes bare her.

### Plagiat

**Plagiat** er å bruke andres ord eller tanker som om de var dine. Det hjelper ikke å bytte ut annethvert ord. Vik skrev «Skogvoll kunne ha skrevet hvem». Skriver du «Forfatteren kunne ha oppgitt navnet» uten kilde, har du byttet klær på tanken hans, men den er fortsatt hans.

Er du usikker, så spør: Ville jeg ha kommet på dette uten å lese det? Hvis ikke, skriver du hvor du har det fra. Det gjør deg ikke dummere. Det viser at du har lest noe.`,
      { eks: "Gjør om til én setning med et kort sitat fra anmeldelsen: Reidun Moe synes forhøret er bra.", los: ["**Finn ordlyden:** «Men forhøret er noe av det beste jeg har lest i år, og det er på fire sider.»", "**Velg biten som betyr noe:** *noe av det beste jeg har lest i år*.", "**Bygg den inn:** Anmelderen Reidun Moe kaller forhøret «noe av det beste jeg har lest i år».", "**Kilde:** (Moe, 1974).", "**Kontroller:** Er ordene like? Ja. Er meningen den samme? Ja, for hun var virkelig begeistret for denne delen."] },
      { feil: "Kåre Vik skriver at «poenget er å finne den skyldige» (Vik, 2011).", rett: "Kåre Vik skriver: «Jeg tror ikke poenget er å finne den skyldige» (Vik, 2011).\n\nOrdet *ikke* sto rett utenfor hermetegnet. Les alltid setningen før og etter." },
      { regel: "- Hermetegn rundt det som er ordrett, og bare det.\n- Kilde til *både* sitater og parafraser.\n- **[…]** når du kutter, **[ ]** når du legger til. Meningen skal stå.\n- Alt i lista er brukt, og alt som er brukt, står i lista.\n- Kommenter sitatet. Det skal ikke stå alene og se flott ut.", navn: "Når du låner" }
    ], oppg: [
      { grad: 1, sp: "Sitat eller parafrase? Hvilken mangler noe?\na) Vik mener at leserne dømmer for fort (Vik, 2011).\nb) «Les den» (Moe, 1974).\nc) Alma var ikke streng, hun var nøyaktig.", svar: "a) Parafrase, i orden. b) Sitat, i orden. c) Ligger tett opp til Skogvolls ord («Folk sa at Alma Voll var streng. Det var hun ikke. Hun var nøyaktig») og mangler kilde." },
      { grad: 2, sp: "Forklar nøyaktig hva Noah gjorde galt med sitatet fra Kåre Vik.", svar: "Han har limt sammen en del av spørsmålet «Betyr det at Alma er uskyldig?» med en setning fra første avsnitt, i feil rekkefølge. Vik svarer *Nei* på spørsmålet. Klammene viser at noe er tatt bort, men det som er tatt bort, er nettopp det som snur meningen." },
      { grad: 3, sp: "Bygg inn et kort sitat fra essayet til Linh i en egen setning om hvorfor protokollen er vanskelig å skrive. Oppgi kilde. (Essayet er trykt på side 3 i 9B Nytt.)", svar: "For eksempel: Linh strevde med hvordan hun skulle notere pausen, for skilletegnene er «laget for øyet» og «[i]ngen av dem varer» (Linh, 9B Nytt, s. 3). Ordene i hermetegn er nøyaktige, og endringen fra stor til liten bokstav er vist med klammer." },
      { grad: 4, sp: "Skriv et avsnitt på 120–150 ord om et tema du kan noe om. Bruk to kilder, ett sitat og to parafraser. Lag kildeliste.", svar: "Et godt svar har kilde rett etter hver opplysning, et sitat som er valgt fordi ordlyden betyr noe, og en liste med de samme to kildene. Den som leser, ser hva som er dine egne tanker." },
      { grad: 5, sp: "Ta en påstand du har sett delt på nettet. Følg den bakover til den første kilden du klarer å finne. Skriv 250 ord om reisen: Hva var endret underveis, og hvor stoppet sporet?", svar: "Et godt svar viser hvert ledd med kilde og dato, sammenligner ordlyden og sier hva som er blitt borte (et forbehold, et tall, et *ikke*). At sporet stopper, er også et funn: Da vet du at påstanden mangler en kilde." }
    ], antall: 1 },
    { navn: "Si hvem som gjør det", ferd: ["s9-klart-spraak"], km: "KM14191 KM14186", inn: [
      `Ingunn skrev tre setninger på tavla:

> Linja ble brutt mandag morgen.
> Et sted ble det satt et komma.
> Det er blitt gjort feil.

«Hva mangler?» spurte hun.

«Ingenting», sa Samir. «De er riktige.»

«De er helt riktige», sa Ingunn. «Hva mangler?»`,
      { f: passiv(), t: "I en passiv setning kan den som gjør noe, bli helt borte." },
      `En **aktiv** setning begynner som regel med den som gjør noe. En **passiv** setning begynner med det som blir gjort noe med. På norsk lager vi passiv med *bli* (*ble brutt*) eller med *-s* (*brytes*).

Passiv er ikke feil. Den er nyttig når vi ikke vet hvem («Sykkelen ble stjålet»), når det er uviktig («Posten ble delt ut»), og når det er åpenbart. Men den er også et fint sted å gjemme seg. «Det er blitt gjort feil» sier den som helst vil slippe å si *jeg*.

Derfor er det lurt å ta med seg et lite spørsmål når du leser: **Av hvem?** Svaret kan være uviktig. Det kan også være det viktigste i hele teksten.

Birk bladde tilbake til side 7 og leste setningen én gang til, inni seg. Så lukket han boka og sa ingenting.

### Substantiv som veier

Offentlige brev og skoletekster blir ofte tunge av den samme grunnen: Et verb er gjort om til et substantiv, og så må det et nytt verb til for å bære det.`,
      { tab: [["Tungt", "Lett"], ["foreta en vurdering av saken", "vurdere saken"], ["det ble gjennomført en undersøkelse", "vi undersøkte"], ["komme med en innrømmelse", "innrømme"], ["på et senere tidspunkt", "senere"], ["i forbindelse med turen", "på turen"]] },
      `Mange tror at tunge ord virker kloke. Det er omvendt. Den som kan stoffet, kan si det enkelt. Den som skriver tungt, har enten dårlig tid eller noe å skjule.

### Presise ord

Klart er ikke det samme som muntlig. *Sjekke ut greia* er kort, men det sier nesten ingenting. Noen par må du kunne skille:

- **synes** (en mening om noe du har opplevd) og **tror** (en gjetning): *Jeg synes boka er god. Jeg tror slutten er trist.*
- **færre** (det du kan telle) og **mindre** (det du ikke kan telle): *færre ord, mindre tid.*
- **sin** (peker på subjektet i setningen) og **hennes, hans** (peker på en annen): *Hanna viste Alma brevet sitt* er Hannas brev. *Hanna viste Alma brevet hennes* er trolig Almas.

Det siste er lett å gjøre feil, og det kan bety mye. I en rettssak holder det ikke at leseren *nesten* vet hvem sitt brev det var.`,
      { eks: "Gjør klart: «Det ble foretatt en gjennomgang av bevisene, og det ble konkludert med at det foreligger usikkerhet.»", los: ["**Finn de tunge substantivene:** *gjennomgang, usikkerhet*.", "**Hvilke verb skjuler seg der?** *gå gjennom, være usikker*.", "**Hvem gjorde det?** Setningen sier det ikke. Vi må spørre eller finne det ut. Her er det klassen.", "**Skriv aktivt:** «Vi gikk gjennom bevisene.»", "**Resten:** «Vi er fortsatt usikre.» To korte setninger, og noen som står for dem."] },
      { feil: "Det er blitt bestemt at mobilen skal ligge i skapet.", rett: "Elevrådet og rektor har bestemt at mobilen skal ligge i skapet.\n\nVet leseren hvem som har bestemt, vet hen også hvem hen kan være uenig med." },
      { regel: "1. **Av hvem?** Sett den som gjør noe, først, eller si at du ikke vet det.\n2. **Gjør substantiv om til verb.**\n3. **Stryk** det som ikke betyr noe: *i forhold til, på en måte, det er slik at*.\n4. **Velg presise ord:** synes/tror, færre/mindre, sin/hennes.\n5. Les høyt. Går du tom for pust, er setningen for lang.", navn: "Klart språk" }
    ], oppg: [
      { grad: 1, sp: "Gjør setningene aktive:\na) Brevet ble lest av Hanna.\nb) Døra ble åpnet av vinden.\nc) Forhøret ble ledet av inspektøren.", svar: "a) Hanna leste brevet. b) Vinden åpnet døra. c) Inspektøren ledet forhøret." },
      { grad: 2, sp: "Skriv enklere:\na) Vi har foretatt en undersøkelse av kjøkkenet.\nb) Eleven kom med et spørsmål i forbindelse med prøven.\nc) Det vil bli gitt beskjed på et senere tidspunkt.", svar: "a) Vi har undersøkt kjøkkenet. b) Eleven spurte om prøven. c) For eksempel: Vi gir beskjed senere. (Du må vite hvem *vi* er.)" },
      { grad: 3, sp: "Er passiv et godt valg her? Begrunn.\na) «Kirka ble bygd på 1700-tallet.»\nb) «Det ble sagt noe dumt i garderoben.»\nc) «Vinduet ble knust i går.»", svar: "a) Ja, bygningen er det viktige, og håndverkerne er ukjente for oss. b) Det kommer an på: Setningen kan skjule noen, eller den kan verne en person mens saken blir undersøkt. c) Hvis ingen vet hvem, er den ærlig. Vet skribenten det, burde det stå, eller så burde det stå at navnet holdes tilbake." },
      { grad: 4, sp: "Finn et brev eller en melding fra kommunen, en bank eller en butikk. Skriv om 60–100 ord til klart språk. Hva måtte du gjette på?", svar: "Et godt svar har kortere setninger, navngitte aktører og verb i stedet for substantiv. Det du måtte gjette på (hvem, når, hva mottakeren skal gjøre), viser hva avsenderen burde ha tatt med." },
      { grad: 5, sp: "Ingunn skrev tre setninger på tavla. Skriv 200 ord om den i midten: Hvorfor har forfatteren valgt passiv akkurat der, tror du? Vurder minst to forklaringer, og bruk etterordet av Kåre Vik.", svar: "Et godt svar vurderer for eksempel at Peder ikke vet hvem, at han vet det og ikke vil si det, eller at forfatteren vil at leseren skal dømme på egen hånd. Hver forklaring må støttes med noe fra teksten. Vik brukes med kilde og blir gjerne sagt imot. Du trenger ikke velge én." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14190 KM14186 KM14188", inn: [
      `Det siste beviset fra 1911 er et brev. Det er skrevet i passiv nesten fra ende til annen, og på den tida var det helt vanlig i et offentlig brev.`,
      { f: bevis9("J", "Brev fra Telegrafverket (side 91)", brev9(`Frk. A. Voll, Graavær.

Det meddeles herved at Deres tjeneste ved Graavær station ophører fra nytaar.

Under forhøret er det blit klarlagt at det er foretat en ændring i et telegram. Nogen forklaring er ikke git.

Det forutsættes at arbeidet utføres som før, indtil ny telegrafist er ansat.`, { sted: "Kristiania, 11. december 1911", hils: "Ærbødigst\nJ. Rieber, inspektør", b: 600 })) },
      `Les det med alt du har lært i kapitlet: Hvem snakker, hva vil teksten, hva sier den, og hva lar den være å si?

### Et svar som begynner å ligne noe

Yusuf fikk i oppgave å forklare brevet for retten. Her er det han skrev først, og det han leverte:`,
      { f: merk9(`Brevet er skrevet på en gammeldags måte og sier at hun har fått sparken. [1] Det ble konkludert med at det foreligger en endring. [2]`, ["Riktig, men hva på *gammeldags* betyr noe?", "Nå har han selv begynt å skrive som Rieber."], { tittel: "Utkast" }) },
      { f: merk9(`Rieber forteller Alma at hun mister stillingen. Han skriver «Det meddeles», ikke «jeg meddeler», og dermed ser det ut som om ingen har bestemt det. [1] Det samme skjer i avsnittet om telegrammet: «det er foretat en ændring» (Skogvoll, 1974, s. 91). [2] Han skriver ikke at *Alma* har gjort det. Enten tar han det for gitt, eller så vet han at han ikke har bevist det. [3]`, ["Et språktrekk, og hva det gjør.", "Kort sitat med kilde, bygd inn i setningen.", "To mulige forklaringer. Han later ikke som om han vet."], { tittel: "Levert" }) },
      { eks: "En elev skriver i svaret sitt: «Arbeidet skal gjøres som før til en ny telegrafist er ansatt.» Hva mangler?", los: ["**Finn kilden:** «Det forutsættes at arbeidet utføres som før, indtil ny telegrafist er ansat.»", "**Sammenlign:** Innholdet er Riebers, og ordene er nesten hans også. Uten kilde er det et plagiat.", "**Rett det som sitat:** Rieber krever at «arbeidet utføres som før» (Skogvoll, 1974, s. 91).", "**Eller som parafrase:** Ifølge Rieber må Alma fortsette i jobben til avløseren kommer (Skogvoll, 1974, s. 91).", "**Velg:** Er ordlyden viktig, siterer du. Er det bare opplysningen du trenger, holder parafrasen."] },
      `Den siste setningen til Yusuf fikk Sunniva til å reise seg. Ylva ble sittende, og det var uvanlig.

### Fire ting å sjekke

Når du skal svare på en tekst du ikke har sett før, kan du bruke de fire delene av kapitlet som en liste:`,
      { tab: [["Fra", "Spør"], ["8A", "Hvem er kilden, og hvordan vet hen det?"], ["8B", "Hvilken sjanger er det, og hva kan jeg kreve av den?"], ["8C", "Er sitatene mine ordrette, og står kilden der?"], ["8D", "Hvem gjør hva i setningene, og hvem er blitt borte?"]] },
      `De fire henger sammen. Den som skriver klart, er lett å kontrollere, og det er derfor noen lar være. Den som siterer nøye, oppdager ofte noe hen ikke hadde sett da hen bare leste. Yusuf fant passivsetningen fordi han måtte skrive den av.

Det kan du bruke til vanlig også. Sitter du fast i en tekst, så skriv av to setninger for hånd. Øyet hopper over ord. Hånda gjør det ikke.

### Sett kilden ved siden av en annen

Brevet er datert mandag 11. desember. Avisnotisen i kapittel 6 sto på trykk torsdag samme uke. Legg dem ved siden av hverandre. Hvor kan avisa ha opplysningene sine fra? Hva står i begge, og hva har bare den ene? I notisen heter det at telegrammet «var blit forandret». I brevet heter det at «det er foretat en ændring». To tekster, to avsendere og den samme passive formen.

Det kan bety at journalisten bygde på Telegrafverket og ikke spurte noen andre. Da har vi ikke to kilder som bekrefter hverandre, men én kilde og et ekko. Vi kan ikke vite det sikkert. Men det er en god grunn til å skrive *ifølge Telegrafverket* i stedet for å skrive det som et faktum.

### Når du har lite tid

En god setning om noe bestemt er verdt mer enn fem om alt mulig. Velg *ett* ord, *ett* tegn eller *én* setning i teksten og si hva den gjør. Så har du begynt, og resten av svaret har noe å henge i. «Brevet er formelt» kan alle si. «Rieber skriver *Nogen forklaring er ikke git*, men ikke om noen spurte ordentlig» kan bare den si som har lest både brevet og forhøret.

Se også etter det som mangler. Brevet er på fire setninger, og Alma får ikke vite hvem hun kan klage til, om hun får lønn i desember, eller hva hun skal si til neste arbeidsgiver. Et brev forteller mye om avsenderen, også når det er kort. Kanskje særlig da.

Til slutt: Les svaret ditt som om du var Rieber, og se om han kunne ha misforstått noe med vilje. Da vet du at det er klart nok.`
    ], oppg: [
      { grad: 1, sp: "Hva er dette: fakta, tolkning eller vekt?\na) Brevet er datert 11. desember 1911.\nb) Rieber vet at han ikke har bevist noe.\nc) Det er verre å bli tatt for noe man ikke har gjort, enn å slippe unna.", svar: "a) Fakta b) Tolkning c) Vekt" },
      { grad: 2, sp: "Skriv brevet fra Rieber om til klart og moderne bokmål. Bruk aktive setninger og *jeg* eller *vi*.", svar: "For eksempel: «Kjære Alma Voll. Du mister stillingen din på Gråvær fra nyttår. I forhøret fant vi ut at et telegram var endret. Du har ikke forklart hvordan det skjedde. Vi forventer at du arbeider som før til vi har ansatt en ny telegrafist.» Da blir det tydelig at noen har bestemt dette, og at brevet er ganske hardt." },
      { grad: 3, sp: "Hvilken opplysning mangler i setningen «det er foretat en ændring i et telegram», og hvorfor er den viktig for retten?", svar: "Det står ikke *hvem* som har endret telegrammet. Det er nettopp det første tiltalepunktet gjelder. Heller ikke Telegrafverket sier rett ut at Alma gjorde det, bare at hun ikke har forklart det." },
      { grad: 4, sp: "Rett kildebruken: «Alma var jo streng og nøyaktig, det sier Skogvoll. Vik sier at vi ikke skal finne den skyldige.» Skriv om med riktige sitater og kilder.", svar: "For eksempel: Peder forteller at folk syntes Alma var streng, men han er uenig: «Det var hun ikke. Hun var nøyaktig, og det er noe annet» (Skogvoll, 1974, s. 31). Vik mener at det viktigste ikke er «å finne den skyldige», men «å merke hvor fort vi fant en» (Vik, 2011)." },
      { grad: 5, sp: "Skriv en leder for 9B Nytt på 200–250 ord med tittelen «Hvem bestemte det?». Bruk brevet fra Rieber som utgangspunkt, men la lederen handle om noe i dag: en regel, en beskjed eller et vedtak som er skrevet slik at ingen står for det.", svar: "Et godt svar sier «vi», har en aktuell sak og et klart krav. Det siterer brevet kort og riktig, forklarer hva passiv gjør med leseren, og foreslår en bedre formulering av den nye beskjeden. Det henger ikke ut enkeltpersoner." }
    ] }
  ],
  sam: ["Finn ut *hva* kildene er uenige om: fakta, tolkning eller vekt.", "Sannheten ligger ikke alltid midt imellom. Følg begrunnelsen.", "Sakprosa handler om virkeligheten, men den er ikke alltid nøytral. En leder mener, et essay undrer seg.", "Et sitat er ordrett og har kilde. En parafrase er med egne ord og har også kilde.", "[…] viser at noe er tatt bort. Meningen skal være den samme.", "Spør «av hvem?» når du møter en passiv setning.", "Gjør tunge substantiv om til verb, og si hvem som står for det."] }]];
}
