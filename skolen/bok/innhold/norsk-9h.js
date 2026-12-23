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
  inn: [`Retten hadde innkalt to sakkyndige. Ingen av dem kunne komme, for den ene var død og den andre ble intervjuet i avisa for lenge siden. Men begge hadde skrevet.`,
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
