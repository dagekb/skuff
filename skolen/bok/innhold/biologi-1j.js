/* Biologi 1, kapittel 10: Vurdering, eksamen og slutten på saken.
   Ekte: Mattilsynets tilråding 20.4.2017, departementets beslutning 8.5.2017, soneforskriften 12.6.2017 (Landbruks- og matdepartementet);
   uttaket i Nordfjella sone 1 startet 10. august 2017 og var ferdig 1. mai 2018: 582 dyr felt av jegere og 1399 av det statlige laget (Mysterud m.fl.);
   2424 dyr testet fra første funn og 19 positive, 13 av dem bukker (Veterinærinstituttet);
   Hardangervidda: påvist 2020 og 2022, ingen funn siden, 507 dyr (uten kalv) testet per 6.10.2026; regjeringen sa nei til ekstraordinært uttak av voksne bukker 8.12.2022 («vente og se»: kronikk av A. Mysterud, 2026);
   «mer sannsynlig at det finnes smittede dyr enn at bestanden er fri», forekomst under 0,3 % med 93–98 % sikkerhet (Veterinærinstituttet, november 2026);
   sone 2: 99 % sikkert at færre enn fire dyr er smittet etter jakta 2025; jord fra salteplasser: 7 av 27 i sone 1 og 1 av 9 i sone 2 (prøver 2017–2020);
   arbeidsgruppe sommeren 2025, rapport levert april 2026 (NVS Rapport 40/2026); overføringen utsatt til senest vinteren 2027/2028 (villrein.no 16.12.2026);
   spørreundersøkelsen: Andersen m.fl. 2019, NINA Rapport 1653 (69 % enige i landet, 40 % i Nordfjellaregionen).
   Vurdering: Biologi 1 har én standpunktkarakter og kan trekkes ut til lokalt gitt muntlig-praktisk eksamen med forberedelsesdel (udir.no). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser } = BOKER["biologi-1"].v;
const sakstidslinje = () => { const bb = 640, y = 150, x0 = 56,
  punkt = [["mars 2016", "første funn"], ["aug. 2017", "uttaket starter"], ["mai 2018", "sone 1 er tom"], ["høsten 2020", "funn på Hardangervidda"], ["2022", "nytt funn der"], ["2026", "planen er klar"]];
  let u = strek(`M24 ${y}H616`, S, 2.6);
  punkt.forEach(([n, t], i) => { const x = x0 + i * 104, opp = i % 2 === 0, ty = opp ? y - 52 : y + 52;
    u += C(x, y, 7, "#f6dccb", 2.4, "#c97b3f") + strek(`M${x} ${opp ? y - 10 : y + 10}V${opp ? ty + 10 : ty - 10}`, "#b9c2cf", 1.8)
      + TX(x, ty - 10, n, { s: 15, f: "#5a6275" }) + TX(x, ty + 10, t, { s: 16 }); });
  return fig(bb, 230, u, "En tidslinje fra det første funnet i mars 2016 til planen i 2026", 620); };
const tavlafig = () => { const bb = 640, kol = [["Vet", "#dcead4", "fakta som kan", "kontrolleres"], ["Vet ikke", "#fdf0c8", "usikkerhet som", "kan beskrives"], ["Må velge", "#f6dccb", "valg som må", "begrunnes"]];
  let u = ""; kol.forEach(([n, f, t1, t2], i) => { const x = 20 + i * 204; u += R(x, 30, 192, 140, f, 10, 2) + TX(x + 96, 76, n, { s: 21 }) + TX(x + 96, 110, t1, { s: 16 }) + TX(x + 96, 132, t2, { s: 16 }); });
  return fig(bb, 186, u, "Tre felter: Vet, Vet ikke og Må velge", 620); };
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [
{ navn: "Vurdering og slutten på saken", f: sakstidslinje(), laer: [
  "hva du blir vurdert i, og hva kompetanse betyr i dette faget",
  "hvordan en muntlig-praktisk eksamen med forberedelsesdel er bygd opp",
  "hva som skiller en middels og en god besvarelse på samme oppgave",
  "hvordan du forbereder deg uten å pugge hele boka",
  "hva som faktisk ble gjort i Nordfjella, og hvordan det gikk"
], inn: [
  `To ting gjenstår. Det ene er praktisk: Du skal ha en karakter i faget, og faget kan komme opp til eksamen. Det andre er saken vi har fulgt siden første side.

Rekkefølgen er med vilje. Hvis du kan gjøre rede for Nordfjella-saken og begrunne et standpunkt i den, kan du det meste av det eksamen spør om.`
], del: [

  { navn: "Hva du blir vurdert i", antall: [2, 1, 1, 1, 1], inn: [
    `Biologi 1 har **én standpunktkarakter**. Den settes av læreren din mot slutten av opplæringen, og den skal vise den samlede kompetansen din i faget.

Standpunktkarakteren er ikke gjennomsnittet av prøvene dine. Den er en vurdering av hva du kan til slutt, og den bygger på alt læreren har sett: prøver, innleveringer, rapporter, framføringer og det du sier i timene.

Dette er verdt å vite av to grunner. Det ene er at én dårlig prøve i oktober ikke avgjør noe. Det andre er at det ikke finnes et skjult poengsystem du kan regne på.

### Hva «kompetanse» betyr

Læreplanen bruker ordet kompetanse om å tilegne seg og bruke kunnskaper og ferdigheter til å løse oppgaver i kjente og ukjente sammenhenger.

Legg merke til det siste ordet. Du skal kunne bruke det du kan på noe du ikke har sett før.

Derfor er det ikke nok å kunne gjengi. Et spørsmål om en organisme du aldri har lest om, er ikke urettferdig. Det er hele poenget: Kan du bruke prinsippene?`,
    { tab: [["Du blir spurt om å …", "og da skal du …"], ["beskrive", "si hva som er der, i riktig rekkefølge"], ["gjøre rede for", "beskrive og forklare hvordan det henger sammen"], ["forklare", "vise årsak og virkning, mekanismen"], ["sammenligne", "si både hva som er likt og hva som er ulikt, på samme punkter"], ["drøfte", "sette fram flere syn eller muligheter og veie dem mot hverandre"], ["vurdere", "konkludere, og begrunne konklusjonen"]], t: "Ordene i oppgaveteksten sier hva slags svar som kreves." },
    `Den vanligste feilen i dette faget er ikke å kunne for lite. Den er å svare på et annet spørsmål enn det som står. En oppgave som ber deg drøfte, og som får et rent referat, får ikke full uttelling uansett hvor riktig referatet er.

### De tre spørsmålene

Gjennom hele boka har vi skilt mellom tre typer spørsmål. De er også en god huskeregel i vurderingssituasjoner.`,
    { f: tavlafig(), t: "Tre spalter som ikke skal blandes." },
    `**Hva skjer?** Dette er biologi. Det kan undersøkes, måles og etterprøves.

**Hva vet vi ikke?** Dette er usikkerhet. Det kan beskrives, og ofte tallfestes.

**Hva bør vi gjøre?** Dette er et valg. Det kan begrunnes, men ikke bevises.

En besvarelse som holder de tre fra hverandre, framstår som faglig trygg. En som blander dem, gjør det ikke, selv når alle opplysningene er riktige.

### Underveisvurdering

Underveis har du krav på å få vite hva du mestrer, og hva du bør gjøre for å bli bedre. Det er ikke det samme som en karakter på hver prøve.

Bruk tilbakemeldingene. Et vanlig mønster: Eleven leser kommentaren «for lite forklaring av mekanismen» på tre rapporter på rad, og leverer den fjerde på samme måte. Da er ikke problemet kunnskap, men at tilbakemeldingen ikke ble brukt.

### Hva med kunstig intelligens?

Reglene for bruk av KI er ikke de samme på alle skoler, og de endrer seg. **Læreren din sier hva som er lov** i akkurat ditt fag og på dine innleveringer. Spør før du bruker, ikke etter.

To ting gjelder uansett.

For det første: Det du leverer, skal være ditt eget arbeid. Hvis du har fått hjelp, skal det være oppgitt når skolen krever det.

For det andre, og dette er det praktiske: Du må kunne forklare alt du har levert. En muntlig eksamen avslører raskt forskjellen mellom en tekst du har skrevet og en tekst du har mottatt. Et avsnitt du ikke kan gjøre rede for, er verdiløst for karakteren din.

Det finnes også en faglig grunn til å være forsiktig. Språkmodeller kan skrive flytende om biologi og likevel ta feil på detaljer: feil årstall, feil navn på et enzym, en mekanisme som er snudd. Hvis du ikke kan faget, ser du ikke feilen.

Reglene for standpunkt og eksamen står på **udir.no**.`,
    { tenk: "Hvorfor kan ikke standpunktkarakteren regnes ut som et gjennomsnitt av prøvene?", svar: "Fordi den skal vise kompetansen din ved slutten av opplæringen, ikke gjennomsnittet av hvordan det gikk underveis. Hvis du forsto genetikk dårlig i september og godt i april, er det april som gjelder. En prøve måler dessuten bare en del av faget på ett tidspunkt, mens standpunkt skal dekke hele bredden i kompetansemålene." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr det at Biologi 1 har én standpunktkarakter?", svar: "Det betyr at du får én karakter i faget ved slutten av opplæringen, og at den skal vise den samlede kompetansen din i hele faget." },
    { grad: 2, sp: "Forklar forskjellen på «gjøre rede for» og «drøfte» i en oppgavetekst.", svar: "«Gjøre rede for» betyr å beskrive og forklare hvordan noe henger sammen, uten å ta stilling. «Drøfte» betyr å sette fram flere syn, argumenter eller muligheter og veie dem mot hverandre. En drøfting må ha minst to sider, og den ender gjerne med en begrunnet vurdering." },
    { grad: 3, sp: "En elev svarer: «Skrantesjuke er en alvorlig sykdom, og derfor burde man ha gjort mer.» Hvilke av de tre spørsmålene blander eleven sammen, og hvordan kan svaret forbedres?", svar: "Eleven blander «hva skjer» og «hva bør vi gjøre», og hopper over «hva vet vi ikke».\nForbedring: Først fakta, altså hva sykdommen er og hvordan den smitter. Så usikkerheten, altså hva man ikke visste da avgjørelsen skulle tas. Til slutt en begrunnet vurdering av hva som burde vært gjort, der det går klart fram at dette er elevens eget standpunkt og ikke et faglig resultat." },
    { grad: 4, sp: "Du får en oppgave om et dyr du aldri har lest om: en fisk som lever i vann med svært lite oksygen. Hvordan kan du svare uten å kunne noe om akkurat denne arten?", svar: "Ved å bruke prinsipper fra faget.\nGassutveksling krever stor overflate, kort diffusjonsavstand og god gjennomstrømning, og diffusjon går fra høy til lav konsentrasjon. Med lite oksygen i vannet er gradienten liten, og da må noe annet kompensere.\nMulige løsninger å drøfte: større gjelleoverflate, raskere vannstrøm over gjellene, blod med høyere oksygenaffinitet, lavere stoffskifte, eller tilgang til luft fra overflaten.\nSvaret bør si at dette er hypoteser utledet av prinsipper, og hvordan man kunne undersøkt hvilken løsning arten faktisk har." },
    { grad: 5, sp: "Vurder påstanden: «Fordi KI kan svare på biologispørsmål, er det ikke lenger nødvendig å kunne faget.»", svar: "Påstanden har en kjerne av noe riktig: Oppslagsarbeid går raskere enn før, og det er mindre nyttig å pugge opplysninger som er lette å finne.\nMen den holder ikke. For det første kan man ikke vurdere et svar man ikke forstår. Språkmodeller tar feil på detaljer, og feilene er ofte velformulerte. For det andre krever de fleste virkelige spørsmålene at man bruker kunnskapen på en konkret situasjon, med opplysninger som ikke står noe sted. For det tredje er faget også en måte å tenke på: å skille mellom hva vi vet, hva vi ikke vet og hva vi må velge. Den ferdigheten kan ikke settes ut.\nEn rimelig konklusjon: Verktøyet endrer hva det er verdt å pugge, men ikke behovet for å forstå. Og i en vurderingssituasjon må du uansett kunne gjøre rede for alt du leverer." }
  ] },

  { navn: "Muntlig-praktisk eksamen", antall: [2, 1, 1, 1, 1], inn: [
    `Biologi 1 kan trekkes ut til eksamen. Eksamen i faget er **muntlig-praktisk** og **lokalt gitt**: Den blir laget og sensurert lokalt, ikke sentralt. Den har en **forberedelsesdel**.

Blir faget trukket ut for deg, får du beskjed fra skolen. Resten av dette delkapitlet handler om hva du gjør da.

### Hva «muntlig-praktisk» betyr

Forskjellen fra en vanlig muntlig eksamen er ordet praktisk. I tillegg til å snakke om faget skal du gjøre noe med det. Hva det er, bestemmes lokalt, men det er gjerne én av disse typene:`,
    { tab: [["Type", "Eksempel"], ["forsøk", "enzymaktivitet, osmose, gjæring"], ["mikroskopi", "lage et preparat og finne fram i det"], ["materiale", "bestemme arter, se på et skjelett eller et snitt"], ["data", "tolke en graf, en tabell eller et datasett"], ["modell", "bruke en modell til å forklare noe"]] },
    `Den praktiske delen er ikke en test i å være rask med utstyr. Den er en anledning til å vise at du forstår hva du gjør, og hvorfor. En elev som søler litt, men som kan si hva kontrollen er for noe og hva som kunne gått galt, kommer bedre ut enn en som utfører feilfritt uten å kunne forklare noe.

### Forberedelsesdelen

Du får oppgitt et tema eller en oppgave på forhånd, og tid til å forberede deg. I forberedelsestiden har du som regel tilgang til hjelpemidler. Reglene for hva du kan bruke, får du av skolen.

Tre råd om den tiden.

**Ikke skriv et manus du skal lese opp.** Det låser deg, og det gjør det vanskelig å svare på oppfølgingsspørsmål. Lag heller en disposisjon på en halv side.

**Lag figurene på forhånd.** En tegning du kan sette opp på tavla mens du snakker, er verdt mye. Den viser at du kan strukturen, og den gir deg noe å peke på når du står fast.

**Forbered det du ikke ble spurt om.** Temaet er utgangspunktet, ikke grensen. Samtalen etterpå kan gå til resten av faget, og det er der de høyeste karakterene hentes.

### Selve eksamen

Du presenterer det du har forberedt. Så kommer en samtale, og den kan gå bredere enn temaet.

Det er en samtale, ikke en utspørring. Du har lov til å tenke høyt, be om å få spørsmålet gjentatt, og si «det er jeg usikker på, men slik jeg forstår det …». Det siste er langt bedre enn å gjette uten å si fra.

### Hva som trekker opp

Fra vurderingskriteriene i faget, oversatt til praksis:`,
    { tab: [["Dette", "trekker opp"], ["mekanisme", "ikke bare hva, men hvordan og hvorfor"], ["sammenheng", "du kobler til andre deler av faget"], ["eksempel", "du har konkrete tilfeller, med tall"], ["metode", "du kan si hvordan vi vet det"], ["usikkerhet", "du sier hva vi ikke vet"], ["fagspråk", "riktige ord, brukt presist"]] },
    `### Hva som trekker ned

Å pugge en liste og ramse den opp. Å bruke fagord feil, eller bruke dem for å skjule at noe er uklart. Å påstå noe skråsikkert som er feil. Å svare på et annet spørsmål enn det som ble stilt. Og å blande fakta og mening uten å si fra.

### Når du står fast

Du vil bli spurt om noe du ikke kan. Det er meningen: Samtalen skal finne grensen for hva du kan, og de høyeste karakterene krever at den grensen ligger høyt.

Det er fire gode trekk når du står fast.

1. Si hva du faktisk vet om nabotemaet.
2. Resonner høyt ut fra prinsipper: «Jeg vet ikke, men siden overflaten må være stor, ville jeg tro …»
3. Si hvordan du ville funnet ut av det.
4. Spør om du kan komme tilbake til spørsmålet.

Alle fire er faglige handlinger. Taushet og gjetting er det ikke.

### Et realistisk tema

«Du skal gjøre rede for hvordan en smittsom sykdom kan spre seg i en dyrebestand, og drøfte hvilke tiltak som kan være aktuelle.»

Dette er en oppgave du kan svare på nå. Neste delkapittel viser to måter å gjøre det på.

Nøyaktige regler for eksamen står på **udir.no**, og skolen din gir deg de lokale rammene.`,
    { feil: "Jeg må kunne hele boka utenat før eksamen.", rett: "Du må kunne de store linjene og noen eksempler godt nok til å bruke dem. En elev som kan tre mekanismer skikkelig og kan koble dem til nye situasjoner, kommer lenger enn en som har pugget tjue lister." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr det at eksamen i Biologi 1 er muntlig-praktisk og lokalt gitt?", svar: "Muntlig-praktisk betyr at eksamen har en praktisk del i tillegg til samtalen, for eksempel et forsøk, mikroskopering eller tolking av et datamateriale. Lokalt gitt betyr at eksamen blir laget og sensurert lokalt, ikke sentralt." },
    { grad: 2, sp: "Nevn tre ting du bør gjøre i forberedelsestiden, og begrunn hvert av dem.", svar: "1. Lage en disposisjon i stedet for et manus, fordi et manus låser deg og gjør det vanskelig å svare på oppfølgingsspørsmål.\n2. Lage figurene på forhånd, fordi en tegning viser struktur og gir deg noe å peke på.\n3. Forberede nabotemaene, fordi samtalen kan gå bredere enn temaet du fikk oppgitt." },
    { grad: 3, sp: "Du får spørsmålet «Hvorfor har store dyr lungeblærer, mens en meitemark klarer seg uten lunger?» Lag en disposisjon på fire punkter til svaret.", svar: "1. Prinsippet: Gassutveksling skjer ved diffusjon, som er rask over korte avstander og langsom over lange.\n2. Overflate mot volum: Når et dyr blir større, øker volumet raskere enn overflaten, og hudoverflaten blir for liten til å forsyne hele kroppen.\n3. Løsningen hos store dyr: Lungeblærene gir svært stor overflate inne i kroppen, med kort avstand til blodet og god gjennomstrømning.\n4. Meitemarken: Tynn, fuktig hud, lite volum i forhold til overflaten og lavt stoffskifte gjør at diffusjon gjennom huden holder. Prisen er at den må holde seg fuktig." },
    { grad: 4, sp: "En elev blir spurt om noe hen ikke kan. Sammenlign to svar faglig: (a) «Det kan jeg ikke.» (b) «Det er jeg usikker på, men siden X gjelder, ville jeg tro at …»", svar: "Svar (a) stopper samtalen og gir ingen informasjon om hva eleven kan.\nSvar (b) viser tre ting: at eleven vet hva hen ikke vet, at eleven kan prinsippet X, og at eleven kan bruke prinsippet på et nytt tilfelle. Det siste er nettopp det kompetansebegrepet beskriver.\nSvar (b) er også ærlig, fordi usikkerheten er oppgitt. Det er forskjellen mellom å resonnere og å gjette." },
    { grad: 5, sp: "Lag en plan for de siste to ukene før en muntlig-praktisk eksamen i Biologi 1. Begrunn prioriteringene faglig.", svar: "Eksempel på plan:\nFørste uke: Gå gjennom kompetansemålene, ikke boka. Lag en liste over temaene, og marker dem du ikke kan forklare høyt for noen andre. Jobb bare med dem. Å forklare høyt er bedre enn å lese, fordi det avslører hull som lesing skjuler.\nMidtveis: Lag én figur per hovedtema, for hånd. Hvis du kan tegne cellen, fordøyelsen, kretsløpet, meiosen, et næringsnett og en immunrespons uten mal, kan du strukturen.\nAndre uke: Øv på koblinger på tvers, for det er der de høyeste karakterene ligger. Eksempler: Hvorfor gir et prion en sykdom som verken antibiotika eller vaksine virker mot? Hvorfor påvirker arealendringer flest truede arter? Hvordan henger overflate og volum sammen i både gjeller, tarm og lunger?\nSiste dagene: Repeter tall og eksempler du vil bruke, og sov. Søvnmangel senker reaksjonstid og arbeidsminne, og eksamen er en muntlig oppgave der begge deler trengs.\nIkke prioriter: å lese boka fra side 1, eller å pugge detaljer du uansett kan slå opp." }
  ] },

  { navn: "To besvarelser", antall: [2, 1, 1, 1, 1], inn: [
    `Her er oppgaven fra forrige side, og to besvarelser på den. Begge er skrevet ut som om eleven snakket. Begge inneholder riktige opplysninger. Den ene får likevel en langt bedre vurdering enn den andre.

Oppgaven: *Gjør rede for hvordan en smittsom sykdom kan spre seg i en dyrebestand, og drøft hvilke tiltak som kan være aktuelle. Bruk et eksempel.*

### Besvarelse A`,
    { les: "Første del", av: "besvarelse A", tekst: "Smittsomme sykdommer kan spres på flere måter. De kan spres ved direkte kontakt mellom dyr, gjennom luft, gjennom vann og mat, og gjennom miljøet. Noen sykdommer smitter også fra mor til avkom.\n\nEt eksempel er skrantesjuke hos hjortedyr. Skrantesjuke er forårsaket av et prion, som er et feilfoldet protein. Prionet får normale proteiner til å folde seg feil. Sykdommen rammer nervesystemet, og dyret blir magert og mister skyheten. Sykdommen er alltid dødelig." },
    { les: "Andre del", av: "besvarelse A", tekst: "Prioner er svært motstandsdyktige og kan holde seg lenge i jorda. Derfor er det vanskelig å bli kvitt smitten.\n\nDet finnes flere aktuelle tiltak. Man kan teste dyr som felles. Man kan fjerne salteplasser der dyr samles. Man kan ha gjerder slik at dyra ikke blandes. Man kan ta ut hele bestanden.\n\nJeg mener man bør ta ut bestanden når det er påvist smitte, fordi sykdommen er alvorlig og alltid dødelig. Det er trist for dyra, men det er nødvendig." },
    `### Besvarelse B`,
    { les: "Første del", av: "besvarelse B", tekst: "Jeg tar utgangspunkt i skrantesjuke hos villrein, som ble påvist i Nordfjella i mars 2016.\n\nSmittestoffet er et prion: et protein kroppen har fra før, PrP, i en feilfoldet form. Den feilfoldede formen virker som en mal på normale proteiner, så antallet dobles og dobles. Det er derfor sykdommen bruker år på å utvikle seg, og det er derfor et smittet dyr ser friskt ut lenge. Et prion er kroppens eget protein i en annen form, og det har verken arvestoff eller membran. Det forklarer to ting: at immunforsvaret nesten ikke reagerer, så det ikke finnes noen vaksine, og at smittestoffet tåler både varme og vanlig desinfeksjon." },
    { les: "Andre del", av: "besvarelse B", tekst: "Smitten går to veier. Dyr smitter hverandre direkte, og det skjer lettest der mange dyr samles, for eksempel på salteplasser. I tillegg skilles prioner ut i avføring, urin og spytt, og de blir liggende i jorda. Miljøsmitte betyr at et område kan smitte nye dyr lenge etter at de smittede er borte.\n\nSmittepresset øker med tettheten av dyr, og det øker over tid, fordi hvert smittet dyr skiller ut prioner i årevis før det dør." },
    { les: "Tredje del", av: "besvarelse B", tekst: "Tiltakene kan grupperes etter hva de virker på.\n\nMot direkte smitte: fjerne salteplasser, hindre at flokker blandes, gjerder.\n\nMot miljøsmitte: la området ligge tomt en periode. Hvor lenge det må være, er usikkert, for vi vet ikke nøyaktig hvor lenge prioner holder seg smittsomme i norsk jord.\n\nMot bestanden: ta ut hele delbestanden. Det fjerner kilden til ny utskilling av prioner, men ikke de prionene som alt ligger i miljøet. Det er også det eneste tiltaket som ikke kan gjøres om." },
    { les: "Fjerde del", av: "besvarelse B", tekst: "Spørsmålet er hva som er riktig når man ikke vet hvor mange dyr som er smittet.\n\nFor uttak taler at prevalensen var lav, at tidlig innsats har størst sjanse til å lykkes, og at alternativet er en sykdom som sprer seg til nabobestander og blir umulig å fjerne. Naturmangfoldloven § 9 sier at manglende kunnskap ikke kan brukes som grunn til å la være å handle når skaden kan bli ugjenkallelig.\n\nMot uttak taler at man avliver nesten to tusen dyr som ser friske ut, på et usikkert grunnlag, at kunnskapen om miljøsmitte er mangelfull, og at tiltaket ikke kan gjøres om hvis det viser seg å være unødvendig. Det rammer også lokalsamfunn og jaktkultur hardt.\n\nJeg mener uttak var forsvarlig i dette tilfellet, fordi bestanden var avgrenset og alternativet var varig etablering. Det er en vurdering, ikke et faglig resultat, og den bygger på at jeg vekter risikoen for varig spredning høyere enn kostnaden ved å ta feil." },
    `### Vurdering

Begge besvarelsene har riktige opplysninger. A har ingen faktafeil.

**Det A gjør:** Lister opp. Smittemåter, så kjennetegn, så tiltak. Hvert punkt er riktig, men punktene henger ikke sammen, og ingenting forklares.

**Det A mangler:** Mekanismen. A sier at prionet får andre proteiner til å folde seg feil, men ikke hva det fører til, eller hvorfor det tar tid. A sier at prioner er motstandsdyktige, men kobler det ikke til hvorfor vaksine og desinfeksjon ikke hjelper. Tiltakene er en liste uten kobling til hva de virker på. Drøftingen er to setninger, og usikkerheten er ikke nevnt. Til slutt kommer en mening presentert som en følge av fakta.

**Det B gjør:** Forklarer mekanismen og bruker den videre. Hvert tiltak kobles til hvilken del av smitteveien det virker på. Usikkerheten er nevnt der den er, ikke som et generelt forbehold til slutt. Drøftingen har to sider, begge i sin beste form, og konklusjonen er merket som en vurdering med en begrunnelse som kan diskuteres.

**Hvordan A kan bli bedre:** Ikke ved å lære mer. A kan allerede nok. A må gjøre tre ting: forklare hvorfor i stedet for å liste opp hva, koble hvert tiltak til mekanismen, og skille tydelig mellom fakta, usikkerhet og eget standpunkt.

Dette er den vanligste avstanden mellom middels og godt i dette faget. Den handler sjelden om kunnskapsmengde.`,
    { tab: [["Spor etter", "i besvarelse A", "i besvarelse B"], ["mekanisme", "nevnt", "brukt videre"], ["tall", "ingen", "årstall og tempo"], ["usikkerhet", "ikke nevnt", "plassert der den er"], ["drøfting", "to setninger", "to sider, begge i beste form"], ["konklusjon", "som om den følger av fakta", "merket som en vurdering"]] }
  ], oppg: [
    { grad: 1, sp: "Nevn to ting besvarelse B har som besvarelse A mangler.", svar: "To av disse: forklaring av mekanismen i stedet for bare omtale, kobling mellom hvert tiltak og hva det virker på, omtale av usikkerhet, en drøfting med to sider, og en konklusjon som er merket som elevens egen vurdering." },
    { grad: 2, sp: "Hvorfor holder det ikke å si at «prioner er motstandsdyktige»? Hva bør settes inn etter?", svar: "Fordi påstanden ikke forklarer noe i seg selv. Etter bør det stå hva det fører til: at prionene blir liggende smittsomme i jorda, slik at et område kan smitte nye dyr lenge etter at de smittede dyra er borte, og at vanlig varmebehandling og desinfeksjon ikke er nok." },
    { grad: 3, sp: "Skriv om de to siste setningene i besvarelse A slik at skillet mellom fakta og vurdering blir tydelig.", svar: "Eksempel: «Sykdommen er alltid dødelig, og smitten kan bli liggende i miljøet. Hvor mange dyr som var smittet, var ikke kjent. Jeg mener likevel at uttak var riktig, fordi jeg vekter risikoen for at sykdommen blir varig etablert, høyere enn kostnaden ved å ta ut en bestand som kanskje hadde få smittede dyr. Det er en prioritering, ikke noe som følger av biologien alene.»" },
    { grad: 4, sp: "Besvarelse B skriver at smittepresset «øker over tid». Forklar hvorfor, og hva det betyr for hvor raskt et tiltak må settes i verk.", svar: "Et smittet dyr skiller ut prioner i avføring, urin og spytt i årevis før det blir sykt og dør. Mengden smittestoff i miljøet øker derfor hele tiden, samtidig som antallet smittede dyr øker. Begge deler gjør at nye dyr smittes raskere.\nDet betyr at et tiltak virker best tidlig, mens få dyr er smittet og miljøsmitten er liten. Venter man til prevalensen er høy, må miljøet også renses av tid, og da hjelper det ikke lenger bare å fjerne dyra. Kostnaden ved å vente er derfor ikke bare at flere dyr smittes, men at tiltaket som kunne virket, slutter å virke." },
    { grad: 5, sp: "Du skal gi besvarelse A en tilbakemelding som eleven kan bruke. Skriv den, og begrunn hvorfor du prioriterer som du gjør.", svar: "Eksempel på tilbakemelding:\n«Du har med riktige opplysninger og ingen faktafeil, og du kan tydelig stoffet. Det som mangler, er sammenhengen.\nGjør dette neste gang: Etter hver påstand, still deg selv spørsmålet «og hva fører det til?» og skriv svaret. Da blir «prioner er motstandsdyktige» til «derfor ligger smitten igjen i jorda, og derfor må området stå tomt».\nKoble hvert tiltak til hva det virker på: direkte smitte, miljøsmitte eller bestanden.\nI drøftingen: skriv det beste argumentet for begge sider, og skill til slutt mellom hva som er fakta og hva som er din vurdering.»\nBegrunnelse for prioriteringen: Eleven har allerede kunnskapen, så mer lesing hjelper lite. Alle tre rådene handler om struktur og om å forklare, og de kan brukes med en gang. Et råd om å lære mer stoff ville tatt lang tid og ikke rettet opp det som faktisk trekker ned." }
  ] },

  { navn: "Slutten på saken", antall: [2, 1, 1, 1, 1], inn: [
    `Vi har utsatt dette i ni kapitler. Her er hva som skjedde.

### Vedtaket

I april 2017 rådet Mattilsynet til å ta ut hele villreinbestanden i Nordfjella sone 1. I mai bestemte Landbruks- og matdepartementet at det skulle gjøres, og i juni kom forskriften. Området skulle deretter ligge tomt i minst fem år før villrein kunne settes inn igjen.

Begrunnelsen var den vi har bygget opp gjennom boka: et smittestoff uten vaksine og uten behandling, miljøsmitte som gjør at et område forblir smittsomt, og en bestand som fortsatt så ut til å være i en tidlig fase med lav forekomst.

### Gjennomføringen

Uttaket begynte **10. august 2017** og var ferdig **1. mai 2018**.

Det foregikk i to trinn. Først ordinær jakt med sterkt økte kvoter og utvidet jakttid. Planen var at jegerne skulle ta omkring halvparten av de nærmere 2000 dyra. De tok 582. Deretter overtok et statlig fellingslag, som arbeidet gjennom vinteren og felte 1399 dyr til.

Regner man med dyrene som ble undersøkt etter det første funnet i 2016, ble **2424 dyr** fra sone 1 testet. **19** av dem hadde skrantesjuke. 13 av de 19 var bukker. Hos omtrent halvparten fantes prionene bare i lymfeknutene, så de var tidlig i forløpet.

1. mai 2018 var sone 1 tom for villrein.

### Etterpå

Området ble liggende brakk. Salteplassene ble sikret, og det ble satt opp sperregjerder for å hindre at rein fra naboområdene gikk inn.

Fra gamle salteplasser ble det tatt jordprøver. Prøver fra 2017 til 2020 ga utslag for prioner på 7 av 27 salteplasser i sone 1, og på 1 av 9 i sone 2. I 2021 og 2024 ga ingen prøver utslag. Tallene kommer fra Veterinærinstituttet (2026) og er ikke publisert i et tidsskrift ennå.

I nabosonen, sone 2, er det aldri funnet et sykt dyr. Etter jakta i 2025 regnet forskerne ut at det er **99 %** sannsynlig at færre enn fire dyr i sonen er smittet. Legg merke til hvordan tallet må leses: Det er ikke en garanti, og «færre enn fire» er ikke det samme som ingen.

### Men

Høsten 2020 ble skrantesjuke påvist hos en villreinbukk felt under jakt på **Hardangervidda**, som grenser til Nordfjella. I 2022 ble det påvist hos ei simle samme sted. Siden har det ikke vært nye funn der. Høsten 2026 var 507 nye dyr testet, alle negative. Forekomsten er beregnet til under 0,3 %.

Betyr det at smitten er borte? Veterinærinstituttet svarte i november 2026: Det er mer sannsynlig at det fortsatt finnes smittede dyr der, enn at bestanden er fri. Du kan regne på det selv. 0,3 % av en flokk på 4000 er 12 dyr, og de er vanskelige å finne.

Hardangervidda er også et annet sted enn Nordfjella. Området er mye større, og det henger sammen med flere andre fjellområder. Mattilsynet og Miljødirektoratet foreslo at staten skulle felle voksne bukker der om vinteren. I desember 2022 sa regjeringen nei. Den viste til at dyrene ville bli stresset i en vanskelig tid, til synet lokalt og til at nytten var usikker. I stedet skulle vanlig, hard jakt holde smitten nede.

Målet er det samme som før: å begrense sykdommen og om mulig utrydde den. Veien er en annen. En av forskerne som har fulgt saken lengst, kaller den «vente og se».

### Reetableringen

Våren 2025 bestemte regjeringen at villreinen skulle tilbake til sone 1. Samme sommer fikk en arbeidsgruppe i oppdrag å finne ut hvordan. Rapporten ble levert våren 2026.

Planen er å flytte dyr fra sone 2, omkring hundre dyr i året over to til tre år. Den første flokken skal være på mellom 50 og 250 dyr. Sperregjerdene skal på plass først, og dyrene skal følges med GPS-sendere og feltarbeid i årene etter.

Da denne boka ble skrevet, i desember 2026, var området fortsatt uten villrein. Målet hadde vært å flytte de første dyrene denne vinteren, men gjerdene var ikke ferdige. Det nye målet er senest vinteren 2027/2028.

Nordfjella sone 1 har da vært tom i nesten ti år.`,
    { f: sakstidslinje(), t: "Saken fra første funn til planen om å sette dyra tilbake." },
    `### Avstand og aksept

I en spørreundersøkelse om uttaket (Andersen m.fl. 2019, NINA) kom det fram et mønster: Aksepten økte med avstanden fra Nordfjella. I landet som helhet var 69 % helt eller delvis enige i beslutningen. I Nordfjellaregionen var det 40 %.

Det er verdt å tenke over. De som bor nærmest, er de som mister jakta, bruken og dyra de kjenner. De som bor lengst unna, bærer lite av kostnaden. Noen av dem, for eksempel reineiere i andre deler av landet, har til gjengjeld mye å tape hvis sykdommen sprer seg.

Hvem som bør bestemme i et slikt tilfelle, er ikke et biologisk spørsmål. Men hvem som bærer kostnaden, er verdt å vite når man leser hva folk mener.

### Fikk de rett?

Det ærlige svaret er at vi ikke vet ennå.

Vi vet at sone 1 ble tom, og at det ikke er funnet skrantesjuke der siden, men det siste betyr lite så lenge det ikke er dyr der å finne den i. Den virkelige prøven kommer når dyra er tilbake. Hvis det går tiår uten nye funn, var tiltaket sannsynligvis riktig. Hvis sykdommen dukker opp igjen, var den enten aldri borte fra miljøet, eller den kom inn på nytt.

Og selv da vil vi ikke få svar på det egentlige spørsmålet: hva som ville skjedd hvis man hadde latt være. Det eksperimentet ble ikke kjørt, og det kan ikke kjøres i ettertid.

Dette er et trekk ved forvaltning som er lett å overse. Når et tiltak lykkes fullstendig, ser det ut som om det var unødvendig. Ingenting skjedde. Det er den samme logikken som gjør at vellykket smittevern alltid i ettertid ser ut som overreaksjon.

### Spørsmålet fra første side

Vi begynte med dette: **Hva er riktig å gjøre når man ikke vet nok?**

Boka har ikke gitt deg et svar, fordi det ikke finnes ett. Men den har gitt deg noe annet, og det er det faget faktisk kan tilby.

Du kan nå si hva et prion er, og hvorfor verken antibiotika eller immunforsvaret biter på det. Du kan forklare hvorfor et smittet dyr ser friskt ut i årevis. Du kan lese en prøve som er negativ, uten å tro at den betyr frisk. Du kan regne ut hva en lav prevalens betyr for hvor mange dyr som må testes. Du kan si hva vi ikke vet om prioner i jord. Og du kan gjøre rede for hva naturmangfoldloven krever når kunnskapen ikke strekker til.

Det er ikke et svar. Det er et grunnlag for å ta stilling, og for å vite hva slags påstand du selv kommer med når du gjør det.

Det er omtrent det en biolog har å gi.`
  ], oppg: [
    { grad: 1, sp: "Hvor mange dyr ble testet i Nordfjella sone 1 fra det første funnet til uttaket var ferdig, og hvor mange av dem hadde skrantesjuke?", svar: "2424 dyr ble testet, og 19 av dem hadde skrantesjuke. 13 av de 19 var bukker." },
    { grad: 2, sp: "Regn ut hvor stor andel av de testede dyra som hadde skrantesjuke. Svar i prosent med to desimaler, og forklar hvorfor dette tallet ikke er det samme som andelen smittede dyr i bestanden.", svar: "19 / 2424 = 0,00784, altså 0,78 %.\nTallet er ikke det samme som andelen smittede i bestanden, fordi testen bare finner dyr som har kommet langt nok i sykdomsforløpet til at prionene er påvisbare. Dyr som nylig var smittet, ville testet negativt. Andelen er dessuten ulik hos bukker, simler og unge dyr, og de felte dyrene er ikke et tilfeldig utvalg. Den reelle andelen smittede var derfor trolig høyere enn 0,78 %." },
    { grad: 3, sp: "Forklar hvorfor det ikke sier så mye at det ikke er påvist skrantesjuke i sone 1 etter 2018.", svar: "Fordi det ikke har vært villrein der å teste. En påvisning krever et dyr å påvise sykdommen i. Fravær av funn i et tomt område er derfor nesten uten informasjonsverdi.\nDen virkelige prøven kommer når dyr settes inn igjen og testes over tid. Først da kan man si noe om smitten faktisk er borte, eller om den ligger igjen i miljøet." },
    { grad: 4, sp: "Hvorfor kan et vellykket forvaltningstiltak i ettertid se ut som en overreaksjon? Bruk Nordfjella som eksempel.", svar: "Fordi et tiltak som virker, fjerner nettopp det man fryktet. Resultatet er at ingenting skjer, og da mangler man sammenligningsgrunnlaget.\nI Nordfjella: Hvis uttaket fjernet smitten, vil det i ettertid se ut som om man avlivet en bestand som ikke var særlig smittet, siden bare 19 av 2424 testede dyr var positive. Det man ikke ser, er den spredningen som ikke skjedde.\nDet motsatte scenariet, altså at man lot være og sykdommen spredte seg, ville vært synlig for alle. Tiltak som virker, er usynlige, mens unnlatelser som går galt, er godt synlige. Det er en skjevhet man må kjenne til når man vurderer forvaltning i ettertid." },
    { grad: 5, sp: "I en undersøkelse fra 2019 var 69 % i landet enige i uttaket, mot 40 % i Nordfjellaregionen. Drøft mulige forklaringer, og vurder hva dette bør bety for hvordan slike beslutninger tas.", svar: "Mulige forklaringer:\n1. Kostnaden var ulikt fordelt. De som bodde nær, mistet jakt, inntekt, kultur og et fjell med dyr i. De fleste som bodde langt unna, merket lite. Det er rimelig at de som bærer kostnaden, vurderer den høyere.\n2. Kunnskapen var ulik. Lokalbefolkningen kjente bestanden, så dyra og visste hvor friske de virket. Avstand gjør det lettere å se bestanden som et tall.\n3. Tillit. Opplevelsen av å bli overkjørt av myndigheter langt unna påvirker vurderingen av selve tiltaket.\n4. Tap og vane. Å miste noe man har hatt hele livet, veier tyngre enn å miste en mulighet man aldri har brukt.\nHva det bør bety:\nFor det første at de som bærer kostnaden, må med tidlig og reelt, ikke bare informeres etter at vedtaket er fattet. Naturmangfoldloven § 8 sier dessuten at erfaringsbasert kunnskap skal vektlegges.\nFor det andre at kostnadene bør fordeles, for eksempel ved kompensasjon, slik at ikke et lite lokalsamfunn alene betaler for et fellesgode.\nFor det tredje, og dette er en innvending den andre veien: Aksept er ikke det samme som at tiltaket var riktig. Et tiltak kan være faglig velbegrunnet og likevel upopulært der det rammer. Oppslutning kan derfor ikke alene avgjøre slike saker, men hvordan den fordeler seg, sier noe om hvem som betaler." }
  ] }

  ],
  samf: tavlafig(),
  sam: [
    "Biologi 1 har én standpunktkarakter, som viser den samlede kompetansen din ved slutten av opplæringen.",
    "Kompetanse er å bruke kunnskaper og ferdigheter på oppgaver, også i ukjente sammenhenger.",
    "Ordet i oppgaveteksten bestemmer svaret: beskrive, gjøre rede for, forklare, sammenligne, drøfte, vurdere.",
    "Faget kan trekkes ut til lokalt gitt muntlig-praktisk eksamen med forberedelsesdel. Reglene står på udir.no.",
    "Reglene for bruk av KI bestemmes av skolen og læreren din. Du må kunne forklare alt du leverer.",
    "Skillet mellom middels og godt handler sjelden om mengde kunnskap, men om å forklare mekanismen, koble, og skille fakta fra vurdering.",
    "Uttaket i Nordfjella sone 1 varte fra 10. august 2017 til 1. mai 2018. 2424 dyr ble testet, og 19 hadde skrantesjuke.",
    "Skrantesjuke ble påvist på Hardangervidda i 2020 og 2022. Ingen funn er gjort der siden, men smitten er trolig ikke borte (2026).",
    "Reetablering er planlagt: Dyr fra sone 2 skal flyttes inn, de første senest vinteren 2027/2028 (målet i desember 2026).",
    "Om tiltaket var riktig, vet vi ennå ikke. Et tiltak som lykkes helt, ser i ettertid ut som en overreaksjon."
  ] }
]];
}
