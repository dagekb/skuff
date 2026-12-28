/* Musikk 9, kapittel 5: filmmusikk og analyse. Rammen og svarene på gåten står øverst i musikk-9.js.
   Spor her: begynnelsen på fire stykker av de fire som het A. Strand (5B). Teksten sier hvordan man sammenligner, men ikke hva sammenligningen viser. */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, LILLA, TURKIS, GRA, LYS, KOBBER, P, C, E, R, G, TX, strek, pil, fig, seri, flate, O, sang, SIGNAL, signalFig } = BOKER["musikk-9"].v;
// Fire filmruter: gate om natta, føtter, dør, hånd på håndtaket
const ruter = ({ spor = null } = {}) => { const rute = (i, inni) => G(4 + i * 159, 4, 1, `<g>${flate(0, 0, 152, 108, ["#1d2740", "#3a4a70"], 4)}${inni}</g>` + R(0, 0, 152, 108, "none", 4, 2.4)); const hus = P("M0 84V40H34V84ZM112 84V30H152V84Z", "#141b2e", 0) + R(10, 50, 10, 12, "#ffd98a", 1, 0) + R(124, 44, 10, 12, "#ffd98a", 1, 0) + P("M0 84H152V108H0Z", "#2a3350", 0); const mann = (x, y, k) => G(x, y, k, C(0, 0, 8, "#0c1120", 0) + P("M-9 10Q0 4 9 10L11 40H4L3 64H-3L-4 40H-11Z", "#0c1120", 0));
  return fig(640, 150, rute(0, hus + strek("M76 84V26", "#0c1120", 3) + C(76, 24, 7, "#ffe6a8", 0) + P("M70 28L46 90H106L82 28Z", "#ffe6a8", 0, S, 'opacity=".25"') + mann(82, 40, .7)) + rute(1, P("M0 70H152V108H0Z", "#2a3350", 0) + P("M40 0L48 66Q50 78 78 78L80 70L64 62L62 0ZM84 0L96 74Q98 86 128 84L128 76L110 68L106 0Z", "#0c1120", 0)) + rute(2, R(50, 16, 52, 92, "#7a3d2c", 0, 2) + R(58, 26, 36, 32, "#8f4b37", 0, 1.4) + R(58, 66, 36, 34, "#8f4b37", 0, 1.4) + C(94, 66, 3.4, GUL, 0) + mann(22, 46, .85)) + rute(3, R(0, 0, 152, 108, "#7a3d2c", 0, 0) + C(100, 54, 14, GUL, 2) + P("M0 84Q40 60 66 52Q84 42 100 44Q108 48 96 56L82 64Q64 82 0 108Z", "#0c1120", 0)) + ["0–3 s", "3–5 s", "5–7 s", "7–8 s"].map((t, i) => TX(80 + i * 159, 138, t, { s: 18, v: 500 })).join(""), "Fire filmruter. En person går alene i en gate om natta, føtter på asfalt, personen foran en dør, og en hånd på dørhåndtaket"); };
const trefflinje = () => { const w = 600 / 20; return fig(640, 128, seri(5, i => R(20 + i * 4 * w, 40, 4 * w - 4, 46, i === 4 ? "#f8d9d2" : "#e2ebf7", 6, 1.8) + TX(20 + i * 4 * w + 2 * w, 30, "takt " + (i + 1), { s: 18 })) + seri(20, i => i % 4 ? strek(`M${20 + i * w} 52v22`, GRA, 1.6) : "") + strek(`M${20 + 16 * w} 36V98`, ROD, 4.5) + TX(20 + 16 * w - 8, 120, "døra smeller: 8 s", { s: 18, f: ROD, a: "end" }) + TX(20, 120, "0 s", { s: 18, v: 500, a: "start" }), "Fem takter i tempo 120. Døra smeller etter åtte sekunder, på det første slaget i takt 5"); };
const NOTER = [
  ["Alf Strand", "«Fanemarsj», 1949", "C5 C5:.5 C5:.5 A4 F4 | G4 A4 F4:2", -1, 108, "trompet", "Marsj, F-dur"],
  ["Agda Strand", "«Kveldsvers» for klaver, 1947", "G4 C5 D5 E5 | G5:.5 E5:.5 D5 C5:2", 0, 76, "piano", "Rolig, C-dur"],
  ["Astrid Strand", "«Postludium» for orgel, 1950", "F4:2 G4 A4:.5 Bb4:.5 | C5 Bb4 A4 G4", -1, 76, "orgel", "Høytidelig, F-dur"],
  ["Arne Strand", "«Signal» for horn, 1951", "G4 C5 E5 G5 | G5:.5 E5:.5 C5 G4:2", 0, 96, "horn", "Fritt, C-dur"]
];
BOKER["musikk-9"].v.NOTER = NOTER;
const svarark = r => fig(640, 6 + r.length * 48, r.map((t, i) => R(2, 3 + i * 48, 190, 42, LYS, 6, 1.4, GRA) + TX(14, 30 + i * 48, t, { s: 18, a: "start" }) + R(196, 3 + i * 48, 442, 42, "#fff", 6, 1.4, GRA)).join(""), "Tomt skjema med radene " + r.join(", "));
BOKER["musikk-9"].mer = [...(BOKER["musikk-9"].mer || []), () => [
{ navn: "Lytte og forstå", f: F.bilde("lytteskjema", { navn: true, anim: false }), laer: ["å forklare hva musikk gjør med en film", "å regne ut hvor musikken må ligge for å treffe bildet", "å beskrive, tolke og vurdere musikk, og begrunne det du mener", "å sammenligne melodier når de står i ulike tonearter"],
  inn: [
`«Den er fin», sa Ebbas mor om «Kvart over». «Hva er fint?» spurte Ebba. Moren tenkte seg om lenge.

De fleste hører mye mer enn de klarer å si. I dette kapitlet får du ord og metoder til å si det. Det er nyttig når du skal overbevise noen om at en låt er god, når du skal finne feilen i din egen, og når du skal avgjøre om to melodier egentlig er den samme.`
  ],
  del: [
  { navn: "Filmmusikk", ferd: ["mu9-filmmusikk"], km: "KM13736 KM13731", antall: [1, 0, 1, 0, 1], inn: [
    { f: ruter(), t: "Åtte sekunder film. Hva skjer når døra går opp?" },
`Se på rutene mens noen spiller lange, svake toner i dur. Se på dem igjen til en dyp tone som gjentas, litt fortere for hver gang. Bildene er helt like. I den ene filmen kommer personen hjem. I den andre burde den ha snudd.

Det er prøvd ut. I et forsøk så 118 personer den samme scenen fra en ukjent film, noen med vemodig musikk og andre med urolig. De som hørte den vemodige, følte med hovedpersonen og syntes stedet virket koselig. Hos de andre ble det nesten motsatt.

**Filmmusikk** gjør særlig fire ting:

- Den forteller hva vi skal **føle**.
- Den får oss til å **vente** på noe.
- Den hjelper oss å **huske** personer og steder.
- Den **binder sammen** bilder som egentlig er tatt opp på forskjellige dager.

### Ledemotiv

Et **ledemotiv** er noen få toner som hører til en person, et sted eller en idé. Komponisten Richard Wagner gjorde dette til et system i operaene sine på 1800-tallet, og filmen overtok det. Poenget er ikke at motivet kommer igjen, men at det kommer igjen **forandret**. Da skjønner vi at noe har hendt, før noen har sagt det.`,
    { rad: [{ f: F.hor({ n: "G4:.5 A4:.5 B4 D5:2 | G5:4", i: "trompet", bpm: 116 }, { takt: "4/4", toneart: 1, b: 300, alt: "Motivet G, A, H, D i dur, som ender på høy G" }), t: "**Seier:** dur, trompet, raskt og oppover." }, { f: F.hor({ n: "G4:1 A4:1 Bb4:2 | A4:4", i: "cello", bpm: 58 }, { takt: "4/4", toneart: -2, b: 300, alt: "Motivet i moll med lange toner, som ender på A" }), t: "**Sorg:** moll, cello, langsomt og uten å lande." }] },
    { eks: "Hva er endret fra det første motivet til det andre?", los: ["**Skala:** H er blitt til B. Tersen er liten, og dur er blitt moll.", "**Tempo og rytme:** 116 er blitt 58, og tonene er dobbelt så lange (forstørring).", "**Instrument:** trompet er byttet med cello.", "**Slutt:** Den første lander på grunntonen en oktav opp. Den andre stopper på trinn 2.", "Det som er igjen, er formen: to trinn oppover. Det er nok til at vi kjenner motivet igjen."] },
`### Slik lages spenning

Skumle scener bruker ofte de samme få grepene, for de virker på noe gammelt i oss: Vi følger med når noe nærmer seg.

- **En liten figur som gjentas** (ostinat). Så lenge den går, er det ikke over.
- **To nabotoner samtidig,** en halvtone fra hverandre. De skurrer, og øret vil ha dem fra hverandre.
- **En dyp tone som blir liggende.** Du merker den knapt før den forsvinner.
- **Tempoet øker,** men så langsomt at ingen kan si når det begynte.
- **Alt stopper.** Nå venter vi på det som kommer, og fantasien gjør resten av jobben.`,
`### Fra dur til moll

Å bytte skala er det raskeste grepet av alle. Her er «When the Saints», som du sikkert har sunget i dur, i moll.`,
    sang("saints_moll", { om: "Syng den kjente utgaven i dur først, og så denne. Hvilken film ville hver av dem passet til?" }),
`### Inne i filmen eller utenpå?

Musikk som personene kan høre, er **diegetisk**: en radio på kjøkkenet, et band på en fest, noen som plystrer. Det meste av filmmusikken er **ikke-diegetisk**. Den ligger utenpå, bare for oss.

Regissører leker med grensen. I den tyske filmen «M» fra 1931 plystrer morderen alltid «I Dovregubbens hall» av Edvard Grieg. Vi hører plystringen før vi ser noen, og en blind ballongselger kjenner den igjen. Musikken er et spor, både for oss og for dem som leter.`,
`### Fra moll til dur

Skalaen kan byttes begge veier. «Greensleeves» er egentlig i moll. Slik blir den i dur:`,
    sang("greensleeves_dur", { om: "Kjenner du den ikke fra før, så lytt til utgaven i moll på nettsiden i sangene for 6. trinn. Hva mister melodien når den blir lys, og hva får den?" }),
`### Treff bildet

Et **treffpunkt** er et øyeblikk der bilde og musikk møtes. Døra smeller, og akkurat da kommer slaget.`,
    { f: trefflinje(), t: "Tempo 120 gir to slag i sekundet. 8 sekunder er 16 slag, altså fire hele takter. Smellet kommer på eneren i takt 5." },
    { eks: "Smellet kommer etter 10 sekunder. Du vil ha seks hele takter i 4/4 før det. Hvilket tempo må musikken ha?", los: ["Seks takter er 24 slag.", "24 slag på 10 sekunder er 2,4 slag i sekundet.", "2,4 · 60 = **144** slag i minuttet.", "Kontroll: 24 · 60 : 144 = 10 sekunder. Er 144 for hektisk til scenen, velg tre takter. Da blir tempoet 72."] },
    { eks: "Tempoet er låst til 90 fordi scenen før bruker det. Smellet kommer etter 10 sekunder. Hvor i takten treffer det i 4/4?", los: ["På 10 sekunder går det 10 · 90 : 60 = 15 slag.", "15 slag er tre hele takter (12 slag) og 3 slag til.", "Smellet kommer når slag 16 begynner, altså på **slag 4 i takt 4**.", "Et smell på fireren høres ut som et uhell. Du kan legge inn én takt i 3/4, så smellet kommer på eneren i takt 5: 4 + 4 + 4 + 3 = 15. Slike skjeve takter finnes det mye av i filmmusikk, og nesten ingen legger merke til dem."] },
    { feil: "Skummel scene, altså skummel musikk hele veien.", rett: "Da vet vi alt fra første sekund. **Stillhet** er ofte det sterkeste virkemidlet. Spør hva musikken kan fortelle som bildet *ikke* viser." },
    sang("riff_kjellertrappa", { om: "Laget til filmer der noen burde latt være å gå ned i kjelleren. Spill det langsomt og dypt. Prøv så å spille det dobbelt så fort og høyt oppe. Skifter det sjanger?" }),
    { gjor: "Lag lyd til de fire filmrutene øverst. Dere har åtte sekunder. Lag **to** utgaver som gir to ulike historier. Bruk stemmer, bord, instrumenter eller et musikkprogram. Skriv opp treffpunktet først, og velg tempo etter det. La en annen gruppe se rutene mens dere spiller, og spør hva som skjedde bak døra.", navn: "Åtte sekunder" }
  ], oppg: [
    O(1, "Hva er et ledemotiv?", "Noen få toner som hører til en person, et sted eller en idé."),
    O(1, "En person i filmen skrur på bilradioen, og vi hører en låt. Er musikken diegetisk?", "Ja. Personen kan høre den selv."),
    O(2, "Nevn tre ting man kan endre i et ledemotiv uten at det blir borte.", "For eksempel tempo, skala (dur eller moll), instrument, styrke eller høyde."),
    O(2, "En eksplosjon kommer 12 sekunder ut i scenen, og tempoet er 80. På hvilket slag treffer den?", "12 · 80 : 60 = 16 slag er gått, så den treffer på slag 17, eneren i takt 5."),
    O(2, "Nevn tre grep som skaper spenning i en skummel scene.", "For eksempel en figur som gjentas, to nabotoner samtidig, en dyp liggende tone, økende tempo eller plutselig stillhet."),
    O(3, "Hvilket tempo gir nøyaktig fem takter i 4/4 på 10 sekunder?", "20 slag på 10 sekunder er 2 i sekundet, altså 120."),
    O(4, "En komedie viser en person som sklir på et bananskall. Komponisten bruker langsom, sørgelig fiolinmusikk. Hva kan være tanken?", "Musikken gjør motsatt av det bildet viser. Kontrasten kan gjøre det morsommere, fordi et lite uhell får musikk som passer til en tragedie. Den kan også få oss til å føle med personen.", { linjer: 4 }),
    O(4, "Hvorfor kan samme film oppleves forskjellig i to land, selv om musikken er den samme?", "Musikk får mye av betydningen sin fra det vi er vant til. Moll, bestemte instrumenter eller kjente melodier kan bety ulike ting for folk med ulik musikkbakgrunn.", { linjer: 4 }),
    O(5, "Skriv en musikkplan for denne scenen på 24 sekunder: En jente finner et gammelt brev (0–8), leser det (8–18) og løper ut (18–24). Oppgi tempo, instrumenter, ett ledemotiv og hvordan det endres, og minst ett sted med stillhet. Begrunn valgene.", "En god plan har konkrete tidspunkter og viser hvordan motivet følger det hun får vite, for eksempel svakt og ufullstendig først, helt ferdig når hun leser navnet, og raskt når hun løper. Tempoet bør regnes ut så skiftene faller på en ener: I tempo 120 er 8 sekunder 4 takter, 10 sekunder 5 takter og 6 sekunder 3 takter.", { linjer: 10 })
  ] },

  { navn: "Analyse: hør, forklar, vurder", ferd: ["mu9-analyse"], km: "KM13734 KM13736", antall: [0, 1, 1, 1, 0], inn: [
`Å analysere er å ta musikken fra hverandre for å se hvordan den virker. Noen er redde for at den da slutter å være fin. Erfaringen er som regel den motsatte.

En analyse har tre lag. Bland dem ikke.`,
    { tab: [["Lag", "Spørsmål", "Eksempel"], ["Beskrive", "Hva hører jeg?", "En cello spiller i tretakt, i moll."], ["Tolke", "Hva uttrykker det?", "Det høres ensomt ut, fordi celloen er alene og frasene synker."], ["Vurdere", "Hvor godt virker det?", "Slutten er sterk, fordi den stopper før vi er klare."]], t: "Beskrivelsen kan alle kontrollere, også den som ikke liker stykket. Tolkning og vurdering trenger et *fordi*." },
    { regel: "**Form:** Hva kommer igjen? Gi like deler samme bokstav.\n\n**Melodi:** trinn eller sprang, toppunkt, fraser.\n\n**Harmoni:** dur eller moll, hvor er tonika?\n\n**Rytme:** takt, tempo, synkoper.\n\n**Klang:** hvilke instrumenter, hvilket leie?\n\n**Tekstur:** én stemme, melodi med komp eller flere melodier?\n\n**Dynamikk:** hvor er det svakest og sterkest?", navn: "Sju ting å lytte etter" },
`Lytt etter **én** av dem om gangen. Første gang du hører noe, bør du ikke lytte etter noe som helst.`,
    { eks: "Finn formen på «Kvart over»: vers, refreng, vers, refreng, bro, signal, refreng.", los: ["Gi den første delen bokstaven **A** (vers) og den neste, som er ny, **B** (refreng).", "Neste del er et vers igjen. Teksten er ny, men musikken er den samme, så den er også A.", "Broen er ny: **C**. Signalet er nytt: **D**. Så kommer B.", "Formen er **A B A B C D B**.", "Nå kan du si noe om den: B kommer tre ganger, og ventetida før den siste er lengst. Det er derfor den siste føles størst, selv om tonene er de samme."] },
`### Samme låt, to versjoner

En god måte å øve på er å høre to utgaver av samme låt. Da er melodien lik, og alt du hører av forskjeller, er valg noen har tatt.`,
    { tab: [["Spør om", "Demoen", "Ferdig utgave"], ["tempo", "88", "96"], ["første lyd", "gitar", "klokker alene"], ["tekstur", "sang og gitar", "opptil fem lag"], ["virkning", "nær, litt usikker", "større, mer bestemt"]], t: "«Kvart over» på telefonen i februar og på albumet i juni. Den ene er ikke mer riktig enn den andre. De passer til hver sin situasjon." },
`### Å sammenligne melodier

To melodier kan være like uten å ligne på papiret. Står de i hver sin toneart, er alle notene forskjellige. Det som er likt, er **avstandene**. Slik gjør du det:

1. Skriv tonene i hver melodi.
2. Tell steget til neste tone i halvtoner. Opp er pluss, ned er minus.
3. Skriv rytmen ved siden av.
4. Sammenlign rekkene med tall, ikke tonenavnene.`,
    { eks: "Er C – E – G – E og G – H – D – H samme melodi i to tonearter?", los: ["C til E er 4 opp, E til G er 3 opp, G til E er 3 ned: **+4 +3 −3**.", "G til H er 4 opp, H til D er 3 opp, D til H er 3 ned: **+4 +3 −3**.", "Tallene er like. Har de også samme rytme, er det samme melodi, flyttet en kvint."] },
    { tenk: "Skriv stegene i timesignalet slik det klinger i dag: B – C – D – F – D – C – B – F.", svar: "+2 +2 +3 −3 −2 −2 −5." },
{ feil: "Refrenget er kult og får god stemning.", rett: "Pek på noe andre kan høre: «Refrenget løfter seg fordi melodien ligger en kvart høyere og trommene kommer inn.» Er dere uenige etter det, er dere i hvert fall uenige om det samme." },
    `### Et eksempel, gjort ferdig`,
    sang("uti_vaar_hage", { b: 740, om: "En svensk folkevise fra Gotland. Blomstene i teksten er også legeplanter, og noen mener at den er en gammel oppskrift. Det er en tolkning, og den er ikke bevist.", oversatt: true }),
`**Beskrivelse.** Visa går i 3/4 og i e-moll. Melodien begynner nede på E og beveger seg mest trinnvis. Første del spør og lokker i lange toner. I andre del, fra «Kom liljor», blir rytmen punktert og lettere. Den samme linja, «kom, hjärtans fröjd», kommer både tidlig i visa og helt til slutt. Første gang ender den på H, siste gang på E.

**Tolkning.** Den første «hjärtans fröjd» er åpen, for H er trinn 5. Den er en invitasjon. Den siste lander på grunntonen, og da er avtalen på en måte gjort. At blomstene ramses opp i en rytme som nesten danser, gjør lista til noe annet enn en liste.

**Vurdering.** Visa virker sterkt fordi den sier lite. Den nevner aldri kjærlighet, og alle skjønner det likevel.

Legg merke til at de to første avsnittene bruker fagordene til noe. De er ikke pynt.`,
`### Fire noteark

En dame på biblioteket i Sundvær hadde gått gjennom det som var igjen etter byorkesteret. Hun fant ingenting som het «Timesignal». Men hun fant noe fra hver av de fire på tavla, og kopierte begynnelsen.`,
    ...[NOTER.slice(0, 2), NOTER.slice(2)].map(par => ({ rad: par.map(([hvem, hva, n, ta, bpm, i, t]) => ({ f: F.hor({ n, i, bpm }, { takt: "4/4", toneart: ta, b: 400, navn: true, alt: `De to første taktene av ${hva}` }), t: `**${hvem}:** ${hva}. ${t}.` })) })),
`Bandet spilte alle fire. «Astrid sin», sa Vetle. «Den begynner jo likt som klokkene.» «Bare begynner», sa Samira.

Ebba sa ingenting. Hun hadde funnet fram bildet av rullen på telefonen til Malik og holdt på å telle på fingrene.`,
    { gjor: "Du har nå det du trenger for å finne ut hvem som laget signalet: tallene i TIME.MID, rullen i 3B, lokket på esken i 1D og de fire notearkene. Bruk metoden med steg i halvtoner. Tips: Spør deg selv om det du hører fra tårnet, er **hele** sannheten. Skriv ned svaret og beviset, og gjem lappen til 6C.", navn: "Løs saken", f: svarark(["Steg i signalet", "Hva jeg gjorde", "Stemmer med", "Beviset"]) },
    { snakk: "Velg en låt halve gruppa liker og halve ikke gjør. Bruk først fem minutter på bare å beskrive den. Ingen får si hva de mener. Etterpå vurderer dere. Ble dere mer enige?" }
  ], oppg: [
    O(1, "Hvilke tre lag har en analyse?", "Beskrive, tolke og vurdere."),
    O(1, "«Stykket går i 6/8 og blir sterkere mot slutten.» Er dette beskrivelse, tolkning eller vurdering?", "Beskrivelse."),
    O(2, "En sang har delene vers, vers, bro, vers. Hvilke bokstaver får formen?", "A A B A."),
    O(3, "Du hører en låt i to utgaver: én med bare stemme og piano og én med fullt band. Skriv én beskrivelse og én tolkning av forskjellen.", "For eksempel: Pianoutgaven har få lag og svakere dynamikk (beskrivelse). Derfor virker teksten mer personlig, som om den blir sagt til én person (tolkning).", { linjer: 3 }),
    O(2, "Gjør dommen «gitarsoloen er dårlig» om til en setning som kan diskuteres.", "For eksempel: «Gitarsoloen mister meg fordi den spiller like raske toner hele veien uten pauser.»", { linjer: 2 }),
    O(3, "Skriv stegene i halvtoner for D – F – A – G.", "+3 +4 −2."),
    O(3, "En melodi har stegene +2 +2 −4 og begynner på F. Hvilke toner er det?", "F – G – A – F."),
    O(4, "To melodier har de samme stegene, men helt ulik rytme. Er det samme melodi? Begrunn, og bruk et eksempel.", "Det kan diskuteres. Tonene kjennes igjen hvis rytmen bare er litt endret, men svært ulik rytme kan gjøre melodien ugjenkjennelig. Skalaen fra høy til lav C er for eksempel begynnelsen på en kjent julesang når den får riktig rytme. Uten rytmen er den bare en skala.", { linjer: 5 }),
    O(5, "Skriv en analyse på rundt 150 ord av en låt du kjenner godt. Den skal ha alle tre lagene, minst fem fagord fra dette kapitlet og minst to setninger med «fordi».", "Kontroller at beskrivelsen kan sjekkes av andre, at tolkningen viser til noe i musikken, og at vurderingen har en begrunnelse. Fagordene skal brukes riktig og til noe.", { linjer: 12 })
  ] }
  ], sam: ["Filmmusikk forteller hva vi skal føle, vente på og huske. Stillhet er også et virkemiddel.", "Et ledemotiv sier mest når det kommer tilbake forandret.", "Diegetisk musikk kan personene i filmen høre. Resten er bare for oss.", "Beskriv først, tolk etterpå, og vurder til slutt. Bruk «fordi».", "Melodier i ulike tonearter sammenlignes med steg i halvtoner og med rytmen.", "Spor i saken: fire noteark fra 1947 til 1951."] }
]];
}
