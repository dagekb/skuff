/* Norsk VG3, kapittel 11: faglitteratur, fagspråk, kildebruk og fagartikkel (s13-faglitteratur, l13-faglitteratur, l13-fagsprak, s13-kildebruk, s13-fagartikkel). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, soyler13, manus13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Trakta fra 14 000 treff til tre artikler
const sok13 = ark13(640, 262, [["dialekt", "14 000 treff", 560, GRA13], ["dialekt ungdom", "2 100", 440, BLA13], ["dialekt ungdom sosiale medier", "160", 340, BLA13], ["samme søk, siste ti år, fagfellevurdert", "38", 330, OKER13], ["sammendraget svarer på spørsmålet mitt", "3", 320, GRO13]].map(([a, n, b, f], i) => { const y = 6 + i * 51, w = [470, 420, 370, 400, 372][i]; return r13(20, y, w, 42, f, 5) + t13(34, y + 27, a, { s: 17, a: "start", f: "#fff", v: 700 }) + t13(w + 34, y + 28, n, { s: 18, a: "start", v: 700 }); }).join(""), "Et søk som snevres inn: dialekt gir 14 000 treff, dialekt ungdom 2 100, dialekt ungdom sosiale medier 160, siste ti år og fagfellevurdert 38, og tre sammendrag svarer på spørsmålet.", 620);

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Betalingsmuren", f: dor13(11), laer: ["å finne og vurdere faglitteratur", "å lese en forskningstekst raskt og kritisk", "å bruke presist fagspråk", "å bruke kilder etterrettelig", "å skrive en fagartikkel om språk eller litteratur"],
  inn: [`Du har funnet artikkelen. Tittelen passer, året er riktig, og sammendraget lover nettopp det du lurer på. Så kommer ruta: *Logg inn eller kjøp tilgang.*

Forskeren som skrev den, får som regel ingenting av prisen. De som vurderte den for tidsskriftet, gjorde det gratis. Lønna deres kommer ofte fra staten. Likevel står du utenfor.`,
    { f: dorkort13(11, "Fagartikkelen", [["Verket", "en forskningsartikkel fra i fjor"], ["Vil gjennom", "du"], ["Nøkkelen", "et bibliotek, en betaling eller et vennlig brev"], ["Du står", "utenfor, med sammendraget i hånda"]]), t: "Det ellevte dørkortet." },
    `Regjeringen satte i 2017 som mål at alle norske forskningsartikler som er betalt av det offentlige, skulle være åpne for alle innen 2024. Mye er åpent nå, men ikke alt. Biblioteket kan ofte skaffe resten. Dessuten er det lov å spørre forfatteren. De fleste blir glade.

Men en åpen dør hjelper lite hvis du ikke vet hva du skal gjøre når du er inne. Det er resten av kapitlet.`],
  del: [
    { navn: "Fire spørsmål i døra", ferd: ["s13-faglitteratur"], km: "KM14245", inn: [
      `Begynn aldri med å søke. Begynn med et spørsmål. «Dialekter» er et emne. «Hvordan skriver ungdom dialekt i meldinger?» er en foreløpig *problemstilling*, og ordene i den kan du søke med.`,
      { f: sok13, t: "Tallene er oppdiktede, men mønsteret er ekte. Hvert ord du legger til, stenger ute noe du ikke trenger." },
      `### Søk, i fem trinn

1. *Lag en foreløpig problemstilling.* Den får lov til å endre seg.
2. *Skriv ned presise søkeord*, gjerne på engelsk også. Skriv opp slektninger av ordene: *talemål*, *sosiolekt*, *skriftspråk*.
3. *Søk i bibliotekets database*, ikke bare i en vanlig søkemotor. Der kan du velge språk, år og type tekst.
4. *Velg ut treff ved hjelp av sammendragene.* De er skrevet for dette.
5. *Les de beste grundig*, og se i litteraturlista deres. Én god artikkel fører til fire andre.

Vil du ha oversikt over hele feltet, kan du lese innledningen til en ny doktoravhandling. Der har noen brukt et halvt år på å gå gjennom det andre har funnet ut.

Får du ingen treff, er det sjelden fordi ingen har tenkt på saken. Du bruker trolig et annet ord enn forskerne gjør. Let opp ett relevant treff og se hvilke stikkord som står under sammendraget. Får du altfor mange, er spørsmålet ditt for stort. Da er det problemstillingen du skal endre, ikke tålmodigheten.

Mange artikler finnes i to utgaver: én hos tidsskriftet, bak betaling, og én i arkivet til universitetet der forskeren arbeider, åpen for alle. Det lønner seg derfor å søke på tittelen én gang til.

### Hva slags kilde er det?

En *primærkilde* er det du undersøker direkte: diktet, talen, leserinnleggene, intervjuene du har gjort selv. En *sekundærkilde* er noe andre har skrevet om det, for eksempel en vitenskapelig artikkel, en masteroppgave eller en fagbok. Et *oppslagsverk* gir oversikt og forklarer begreper. Leksikon og ordlister er gode til å begynne i og svake til å slutte i.

Skillet ligger i bruken, ikke i teksten. En lærebok i norsk fra 1950 er vanligvis et oppslagsverk. Undersøker du hva elever lærte om samer i 1950, er den en primærkilde.`,
      { tab: [["Spørsmål", "Hva du ser etter", "Et varselsignal"], ["Hvem?", "Hvem har skrevet, og hva kan de?", "ingen forfatter, eller en som er gift med temaet"], ["Når?", "Når er teksten skrevet, og når er tallene fra?", "«nye tall» fra 1998"], ["Hvordan?", "Hvordan har de funnet det ut?", "fem intervjuer og en konklusjon om hele landet"], ["Hvorfor?", "Hvorfor finnes teksten?", "den vil verve, selge eller få deg til å stemme"]], t: "De fire spørsmålene. Et varselsignal er ikke en dom, men en grunn til å se nærmere." },
      `### Fagfellevurdert, men ikke ufeilbarlig

En *fagfellevurdert* artikkel er lest og kritisert av andre forskere før den ble trykt. Det er den beste kontrollen vi har. Den fanger dårlig metode oftere enn den fanger uflaks. Bygg derfor aldri noe viktig på én studie alene.

Finner du en kilde som siterer en annen, går du til den opprinnelige. I kapittel 7 leste du om fot-i-døra-forsøket fra 1966. Det blir gjengitt i hundrevis av bøker og på nettsider, ofte med feil tall. Forskerne selv skrev at 52,8 prosent sa ja etter en liten tjeneste, mot 22,2 prosent uten. Å gå til kilden tok et kvarter.

### Velg kilder som gjør ulike jobber

Tre kilder som sier det samme, er én kilde. Til en problemstilling om ungdom og dialekt trenger du kanskje én artikkel som forklarer begrepene, én undersøkelse med tall og noen meldinger du selv har samlet inn med tillatelse. Spør om hver kilde: *Hva kan denne som de andre ikke kan?* Har du ikke noe svar, kan den gå.

Hva med tekster laget av kunstig intelligens? De kan se ut som fagtekster og ha litteraturlister der bøkene ikke finnes. En samtalerobot har ikke vært noe sted og sett noe. Den kan foreslå søkeord, men den er ikke en kilde på fakta. Finner du en opplysning der, må du lete opp noen som faktisk har undersøkt saken, og lese det de skrev. Hva du har lov til å bruke den til i en oppgave, sier læreren din.` ],
      oppg: [
        { grad: 2, sp: `Primærkilde, sekundærkilde eller oppslagsverk? Emne: ordet *dør* i norsk lyrikk. a) tolv dikt b) artikkelen «Motiv» i et leksikon c) en masteroppgave om hjem og hjemløshet hos Gunvor Hofmo d) et intervju du gjør med en lyriker`, svar: `a) primærkilde b) oppslagsverk c) sekundærkilde d) primærkilde` },
        { grad: 3, sp: `Du vil finne ut om unge i hjemkommunen din snakker likere byen enn besteforeldrene. Skriv en foreløpig problemstilling, fem søkeord og to typer kilder du trenger.`, svar: `For eksempel: *Hvilke trekk i talemålet i … har endret seg på to generasjoner?* Søkeord: talemålsendring, regionalisering, dialektnivellering, navnet på stedet, navnet på dialekten. Kilder: en forskningsartikkel om området og egne opptak eller intervjuer.` },
        { grad: 4, sp: `Finn en nyhetssak som begynner med «Ny forskning viser». Finn studien den bygger på, og sammenlign. Hva er blitt borte på veien?`, svar: `Vanlige funn: Forbeholdene er borte, antallet deltakere er ikke nevnt, *kan henge sammen med* er blitt *fører til*, og landet studien er fra, mangler. Får du ikke tak i studien, er det også et funn.` },
        { grad: 5, sp: `Drøft om all forskning som er betalt av det offentlige, bør være gratis for alle å lese. Skriv 250–350 ord, og bruk minst én kilde du har vurdert med de fire spørsmålene.`, svar: `Argumenter for: demokrati, skoler og små bedrifter, bedre kontroll. Argumenter imot eller problemer: Noen må betale for redaksjon og lagring, og åpne tidsskrifter kan ta seg betalt av forskerne i stedet. Et godt svar skiller mellom *om* og *hvordan*.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Les fra begge ender", ferd: ["l13-faglitteratur"], km: "KM14245", inn: [
      `En roman leser du fra begynnelsen. En fagartikkel leser du fra begge ender: først sammendraget, så innledningen, så konklusjonen. Da vet du om resten er verdt timen din.`,
      { tab: [["Del", "Svarer på", "Kjennetegn"], ["Sammendrag", "Hva handler alt om, kort?", "står først, hele artikkelen på ti linjer"], ["Problemstilling", "Hva vil de finne ut?", "«Målet er å undersøke …»"], ["Metode", "Hvordan gikk de fram?", "antall, utvalg, tekster, spørreskjema"], ["Funn", "Hva fant de?", "tall, tabeller, eksempler"], ["Drøfting", "Hva kan det bety?", "«kan henge sammen med», «på den andre siden»"], ["Referanseliste", "Hvem bygger de på?", "her finner du mer"]], t: "Delene i en forskningsartikkel. Navnene kan variere." },
      `### Et ekte eksempel

I 2025 undersøkte fire forskere ved forskningsinstituttet NIFU hvilket språk studenter leser på. De gikk gjennom pensumlistene i 274 emner i seks fag. Metoden var å telle sider.`,
      { f: soyler13("Pensum på norsk, prosent av sidene", [["Sykepleie", 98, GRO13, "98 %"], ["Økonomi og adm.", 68, GRO13, "68 %"], ["Historie", 52, OKER13, "52 %"], ["Sosiologi", 27, ROD13, "27 %"], ["Fysikk", 24, ROD13, "24 %"], ["Informatikk", 12, ROD13, "12 %"]], { mx: 100, x0: 170 }), t: "Kilde: Schwach mfl., Språk i pensum og undervisning, NIFU-rapport 2025:22. De to første årene av bachelorgraden." },
      `Figuren er et *funn*. At seks fag er valgt, og at sider telles i stedet for bøker, er *metode*. Å si at tallene truer norsk som fagspråk, er *drøfting*. Mange feil i elevtekster kommer av at noe fra den ene skuffen blir lagt i den andre.

### Hvor sikker er forfatteren?

Forskere sier sjelden mer enn de kan stå for, og det ligger i småordene. De kan *slå fast* («Alle de tolv diktene har fast rim»), *ta forbehold* («Funnene tyder på …», «kan», «trolig», «i vårt utvalg») eller *la det stå åpent* («Hvem som skrev visa, er fortsatt ukjent»). Når du gjengir en kilde, skal graden av sikkerhet være med. Forsvinner et *kan*, har du skrevet noe annet enn det som sto der.`,
      { feil: `Forskning viser at norske studenter ikke lenger leser norsk.`, rett: `I en undersøkelse av seks fag var litt under halvparten av pensumsidene på norsk (Schwach mfl., 2025).` },
      `Se hvor stor forskjellen er i praksis. «Lesing på skjerm *gir* dårligere forståelse» er en lov. «Lesing på skjerm *kan gi* dårligere forståelse» er en mulighet. «I denne gruppa skåret de som leste på papir, *noe* bedre» er det forskeren faktisk har sett. Avisene velger ofte den første. Du bør velge den tredje.

### Hvor langt rekker funnet?

NIFU-rapporten dekker seks prosent av studieplassene på bachelornivå. Det er mye arbeid og likevel et utvalg. Spør alltid: *Gjelder dette bare dem de undersøkte, eller flere?* En forsker som finner ordet *frihet* 22 ganger i talene til én politiker, har funnet at politikeren brukte ordet ofte i de talene. Om han var mer opptatt av frihet enn andre, vet vi først når noen har telt hos de andre også.

Spør deretter om noe annet kunne forklart det samme. Er det mye engelsk i informatikk fordi norsk svikter, eller fordi faget er lite, nytt og internasjonalt? Rapporten kan ikke avgjøre det med sidetall.

### Når to kilder er uenige

Språkrådet skriver at 83 prosent av emnene på bachelornivå hadde norsk som undervisningsspråk i 2023. NIFU fant 89 prosent i sitt utvalg. Har en av dem jukset? Nei. Den ene bygger på en database for alle fag, der språkfagene er holdt utenfor, og der registreringen har hull. Den andre har undersøkt seks fag nøye. Uenighet mellom kilder er sjelden pinlig. Den er ofte stedet der drøftingen din kan begynne.

### Når du ikke forstår

Fagartikler er skrevet for andre fagfolk. Du kommer til å møte metoder og tabeller du ikke har lært noe om. Det er i orden å hoppe over en statistisk test, så lenge du ikke later som du har lest den. Slå opp begrepene som går igjen. Les konklusjonen en gang til etterpå, og prøv å si den med én setning til en som ikke kan faget. Går ikke det, er enten du eller artikkelen ikke ferdig.

### Mens du leser

Noter i tre kolonner: *hva de sier*, *hvor sikre de er* og *hva jeg tenker*. Skriv sidetall med en gang. Den tredje kolonnen er det viktigste. Uten den har du et referat, og referater er det kildene selv som skriver best.` ],
      oppg: [
        { grad: 2, sp: `Hvilken del av artikkelen? a) «Vi intervjuet tolv lærere ved tre skoler.» b) «Elevene brukte dobbelt så mange spørsmål i essay som i kronikker.» c) «En mulig forklaring er at sjangeren inviterer til tvil.»`, svar: `a) metode b) funn c) drøfting` },
        { grad: 3, sp: `Bruk figuren over pensum. Skriv én setning som slår fast noe, én som tar forbehold, og én som lar noe stå åpent.`, svar: `Slår fast: *I sykepleie var 98 prosent av de undersøkte sidene på norsk.* Forbehold: *Tallene tyder på at realfagene bruker mer engelsk enn helsefagene.* Åpent: *Om studentene lærer dårligere av det, sier undersøkelsen ikke noe om.*` },
        { grad: 4, sp: `Språkrådet bestilte NIFU-rapporten, og rådet har som oppgave å styrke norsk. Drøft hva det betyr for hvordan du leser den. Bruk 120–180 ord.`, svar: `Det er en grunn til å spørre *Hvorfor?*, ikke til å forkaste tallene. Se på metoden: Er den beskrevet så andre kan etterprøve den? Rapporten har også funn som ikke passer med en dommedagsfortelling, for eksempel at ni av ti emner undervises på norsk. Det styrker tilliten.` },
        { grad: 5, sp: `Finn en fagartikkel om et verk eller et språkspørsmål i denne boka. Skriv et notat på én side med de tre kolonnene, og avslutt med det ene spørsmålet du ville stilt forfatteren.`, svar: `Vurder notatet ditt: Finnes sidetall? Er forbeholdene med i den andre kolonnen? Er det minst tre egne tanker i den tredje? Spørsmålet bør gjelde metoden eller rekkevidden, ikke noe artikkelen alt svarer på.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Litt spesielt", ferd: ["l13-fagsprak"], km: "KM14243", inn: [
      `«Diktet er litt spesielt.» Alle har sagt det. Setningen er umulig å motsi, og derfor er den verdiløs. *Fagspråk* er ikke fine ord. Det er ord som kan kontrolleres.`,
      { f: manus13([["", "Fire elever snakker om et dikt."], ["Ronja", "Det er litt spesielt, da."], ["Kasper", "Ja, stemningen er liksom rar."], ["Iman", "Verbene er i imperativ hele veien. Den som snakker, gir ordre."], ["Ronja", "Å. Ja! Og ingen svarer."], ["Kasper", "Så det rare er at det høres ut som en samtale, men er en monolog."]]), t: "Ett presist ord, og samtalen får noe å stå på." },
      `Iman sa ikke noe Ronja og Kasper ikke hadde merket. De hadde bare ikke hatt et ord for det. Legg også merke til at fagordet ikke avsluttet samtalen. Det satte den i gang.

### Tre måter å bomme på

*For vagt:* «Hun snakker rart.» Si heller: «Hun har kløyvd infinitiv og lågtone, som mange østlandske dialekter har.» *For bastant:* «Diktet beviser at forfatteren hatet faren sin.» Et dikt beviser ingenting om forfatteren. Si heller: «Farsfiguren blir framstilt med harde bilder.» *For pyntet:* «Den litterære diskursen manifesterer en eksistensiell problematikk.» Det betyr «Teksten handler om noe vanskelig». Forstår du ikke setningen selv, gjør ikke sensor det heller.`,
      { tab: [["Hverdagsord", "Fagord", "Felt"], ["det de mener, men ikke sier", "undertekst", "litteratur"], ["måten handlingen er bygd opp på", "komposisjon", "litteratur"], ["en ting som står for noe større", "symbol", "litteratur"], ["naturen oppfører seg som et menneske", "besjeling", "litteratur"], ["hvem vi ser gjennom", "synsvinkel", "litteratur"], ["to vokaler i én stavelse", "diftong", "språk"], ["minste del av et ord som betyr noe", "morfem", "språk"], ["verbet før subjektet", "inversjon", "språk"], ["to lyder blir til én", "sammenfall", "språk"], ["språk knyttet til en sosial gruppe", "sosiolekt", "språk"]], t: "Fra hverdagsord til fagord: litteratur og språk." },
      { tab: [["Hverdagsord", "Fagord"], ["vi stoler på den som snakker", "etos"], ["fakta og logikk", "logos"], ["det treffer følelsene", "patos"], ["det rette øyeblikket", "kairos"], ["å angripe noe ingen har ment", "stråmann"], ["å si det motsatte av det man mener", "ironi"]], t: "Fra hverdagsord til fagord: retorikk." },
      `### Presist også når teksten er vag

Dikt er ofte flertydige, og da er det fristende å bli tåkete selv. Men du kan være helt klar om noe uklart. «Slutten kan leses på to måter: Enten går hun, eller så forestiller hun seg det» er en presis setning om en åpen slutt. «Slutten er åpen for tolkning» er ikke det. Den gjelder alt som noen gang er skrevet.

Det samme gjelder språkstoff. «Dialekten er i endring» er sant om alle dialekter til alle tider. «Unge i bygda sier oftere *jeg* enn *eg*, mens infinitivene er som før» forteller noe. Et godt fagord deler ting opp, så du kan si at én del endrer seg mens en annen står stille.

### Ta fagordet i bruk

Et fagord er en påstand. Sier du *ironi*, må du kunne peke på stedet og si hva som egentlig menes. En god vane er å bygge utsagnet i tre ledd: *ordet*, *stedet* og *virkningen*. «Det er *ironi* når Helmer sier at han er «mand for at tage alt på mig», *for* i neste akt tenker han bare på sin egen ære, og *derfor* hører vi en annen mann enn den han tror han er.»

Bruk helst det enkleste ordet som er nøyaktig nok. *Setning* er et fagord. Det er *tekst*, *leser* og *bilde* også. Og bruk begreper som passer til teksten. Leter du etter besjeling i en pressemelding, finner du den kanskje, men du har mistet det som betyr noe.

Pass på ord som finnes både i hverdagen og i faget. Et *tema* er i dagligtalen det samtalen handler om. I tekstanalysen er det den underliggende tanken, og hendelsene kalles *motiv*. *Patetisk* er et skjellsord hjemme og et nøytralt ord i retorikken, der det betyr at noe appellerer til følelsene. *Norm* er ikke det samme som *normal*. Bruker du slike ord i faglig betydning, kan du trygt si det.

### Når du ikke husker ordet

Det skjer alle. Beskriv det da: «Det er et navn på dette, men jeg mener når fortelleren vet mer enn personen.» En sensor som hører det, vet at du har forstått. Den som sier «frampek» om alt, vet hun mindre om.`,
      { regel: `*Hva heter det? Hvor er det? Hva gjør det?* Kan du svare på alle tre, er utsagnet presist.`, navn: "Tre ledd i et faglig utsagn" } ],
      oppg: [
        { grad: 2, sp: `For vagt, for bastant eller presist? a) «Novellen er dyp.» b) «Kortheten i replikkene skaper undertekst, for eksempel når hun svarer ‘Måleren’.» c) «Ingen leser kan unngå å gråte.»`, svar: `a) for vagt b) presist c) for bastant` },
        { grad: 3, sp: `Gjør utsagnene presise: a) «Talen er veldig overbevisende.» b) «Dialekten hans er ganske blandet.» Finn på et eksempel som passer.`, svar: `a) For eksempel: «Taleren bygger etos ved å innrømme en feil først, og derfor virker kravet hennes rimelig.» b) For eksempel: «Han har beholdt tjukk l, men bytter ut dativ med vanlig objektsform. Det kan tyde på regionalisering.»` },
        { grad: 4, sp: `Spill inn eller skriv ned to minutter av en samtale om en tekst. Marker vage ord med gult og fagord med grønt. Skriv om tre av de vage utsagnene.`, svar: `Vanlige vage ord: *spennende*, *rart*, *dypt*, *flyt*, *på en måte*. Bruk de tre leddene ordet, stedet og virkningen. Sjekk at omskrivingen er like lett å si høyt, ellers er den for pyntet.` },
        { grad: 5, sp: `Finnes det noe fagspråket gjør oss dårligere til å se? Drøft med et dikt eller en scene som eksempel, 200–300 ord.`, svar: `Mulig poeng: Den som har lært seg fem virkemidler, finner fem virkemidler. Begreper styrer blikket og kan gjøre førsteinntrykket flaut. På den andre siden gjør de det mulig å være uenige om noe bestemt. Et godt svar viser hva begrepet fikk fram i eksemplet, og hva som ble liggende.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Hvem snakker nå?", ferd: ["s13-kildebruk"], km: "KM14244 KM14245", inn: [
      `God kildebruk er i bunn og grunn høflighet. Leseren skal hele tida vite hvem som snakker: du eller kilden. Vet leseren det, er du *etterrettelig*.

### Fire måter å bruke en kilde på

Tenk deg denne kilden: *Berg (2021): «De engelske ordene bøyes etter norske regler.»*`,
      { tab: [["Elevtekst", "Hva det er"], ["Berg (2021) viser at engelske lånord får norsk bøyning, som i *teipen* og *teiper*.", "Etterrettelig. Egne ord, eget eksempel, kilden er nevnt."], ["Jeg har kommet fram til at de engelske ordene bøyes etter norske regler.", "Plagiat. Bergs arbeid er gjort til ditt."], ["Berg (2021) mener at engelske ord ødelegger norsk.", "Feil gjengivelse. Berg sier noe annet."], ["Ordene «bøyes etter norske regler» (Berg, 2021), men endringen er «ofte ubevisst» (Moen, 2020), og dette er «viktig» (Vik, 2024).", "Sitatmosaikk. Ingen vet hva du mener."]], t: "Samme kilde, fire resultater. Berg, Moen og Vik er oppdiktede." },
      `*Plagiat* er å gi ut andres ord eller tanker for å være dine egne. Det gjelder også når du har byttet ut noen ord med synonymer. *Sitatmosaikk* er lov, men dårlig: Du står bak gardinen og sender fram gjestene.

### Parafrasen

En *parafrase* gjengir innholdet med dine egne ord. Den skal ha kildehenvisning, akkurat som et sitat. Slik lager du en god en: Les stedet to ganger. Legg bort kilden. Forklar høyt for noen som ikke har lest den. Skriv ned det du sa. Kontroller mot kilden at du ikke har lagt til en mening, og at ingen fire ord på rad er de samme.`,
      { eks: `Parafraser denne setningen fra Språkstatus 2025: «For at norsk fagspråk skal være funksjonelt, må det finnes i kvalitetssikrede, publiserte og tilgjengeliggjorte tekster.»`, los: ["*For likt originalen:* Språkrådet (2025) mener at norsk fagspråk må finnes i kvalitetssikrede og publiserte tekster for å være funksjonelt.", "*Legger til noe:* Språkrådet (2025) mener at norske forskere er for late til å skrive på norsk.", "*God:* Språkrådet (2025) minner om at et fagspråk ikke lever av ordlister. Noen må skrive, trykke og dele gode tekster der ordene er i bruk."] },
      `Småordene må med. Skriver kilden *ofte*, *noen*, *kan* eller *trolig*, skal parafrasen din ha det samme forbeholdet. «Mange unge blander» er ikke «unge blander». Slike feil blir sjelden gjort med vilje. De kommer når du skriver etter hukommelsen og ikke kontrollerer.

### Når skal du sitere ordrett?

Siter når formuleringen er selve poenget: et dikt, en replikk, en lov, en kjent spissformulering. Ellers parafraserer du. Et sitat trenger tre ting: *en innledning* som sier hvem som taler, *anførselstegn*, og *en setning etterpå* der du bruker det til noe. Utelater du ord, skriver du […]. Er kilden på engelsk, kan du sitere på engelsk eller oversette selv og skrive «min oversettelse».

Henter du en hel tankerekke fra én kilde, nevner du forfatteren først og viser underveis at det fortsatt er samme stemme: «Moen peker også på …», «Til slutt innvender Moen …». Én parentes til slutt i avsnittet er ikke nok. Ingen kan se hvor den begynner.

### Litteraturlista

Lista gjør det mulig å finne kilden igjen. Forfatter, år, tittel, utgiver og eventuelt adresse. Det finnes flere stiler. Følg den læreren ber om, og vær konsekvent.`,
      { les: "Slik kan lista se ut", tekst: `Ibsen, H. (1879). *Et dukkehjem*. Gyldendalske Boghandels Forlag.

Schwach, V., de Besche, T., Kristiansen, D.-T. N. og McConnell, T. V. (2025). *Språk i pensum og undervisning* (Rapport 2025:22). NIFU.

Språkrådet. (2025). *Språkstatus 2025*.

Zachariassen, K. (2016). Fornorskingspolitikken overfor samar og kvenar. *Norgeshistorie.no*. Universitetet i Oslo.` },
      `I teksten holder det med etternavn og år: *(Zachariassen, 2016)*. Siterer du ordrett, tar du med sidetall når det finnes. Romaner og dikt du tolker, skal også i lista. På eksamen trenger du ikke føre opp vedleggene, men andre kilder skal med.

### Hvem leder?

Les bare første og siste setning i hvert avsnitt du har skrevet. Er de dine, eller er de kildenes? Er det kildene som begynner og slutter alle avsnittene, har du laget en utstilling. Et fagavsnitt bør begynne og slutte med deg. Kildene får komme inn på midten.` ],
      oppg: [
        { grad: 2, sp: `Etterrettelig, plagiat, feil gjengivelse eller sitatmosaikk? Kilde, Moen (2020): «Endringen skjer ofte ubevisst, særlig hos unge.» a) Unge endrer talemålet uten å vite det selv, mener Moen (2020). b) Forandringen skjer ofte ubevisst, særlig hos ungdom. c) Moen (2020) hevder at bare unge endrer språket.`, svar: `a) etterrettelig, men *ofte* mangler, så gjengivelsen kunne vært mer nøyaktig b) plagiat, selv om to ord er byttet ut c) feil gjengivelse` },
        { grad: 3, sp: `Lag en god parafrase av denne setningen (Khan, 2022, oppdiktet): «Den som bare leser én side av en sak, vet mindre enn den som ikke har lest noe.»`, svar: `For eksempel: *Khan (2022) advarer mot å bygge på bare én kilde. Ensidig kunnskap kan villede mer enn uvitenhet.* Kontroller at paradokset er med. Det er det Khan har å si.` },
        { grad: 4, sp: `Skriv et avsnitt på 120–150 ord om forskjellen på å snakke og å skrive. Bruk to kilder, og la både første og siste setning være din egen.`, svar: `Vurder: Vet leseren til enhver tid hvem som snakker? Er kildene satt i forhold til hverandre, for eksempel med *derimot* eller *også*? Kan siste setning stå uten kildehenvisning fordi den faktisk er din?` },
        { grad: 5, sp: `Drøft forskjellen på plagiat og intertekstualitet. Når er det kunst å låne, og når er det juks? Bruk eksempler fra kapittel 8, 250–350 ord.`, svar: `En allusjon vil bli oppdaget. Et plagiat håper å slippe unna. Sjangeren spiller også en rolle: En fagtekst lover leseren kontroll, en roman lover en opplevelse. Gode eksempler er Hnaths *Part 2*, som sier det i tittelen, og Strindbergs novelle, som gjør forbildet til en del av handlingen.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "En hel fagartikkel", ferd: ["s13-fagartikkel"], km: "KM14245 KM14241", inn: [
      `En fagartikkel stiller et avgrenset spørsmål og svarer på det med fagstoff. «Dialekter i Norge» er ikke et spørsmål. «Er engelsk en trussel?» er et, men det er for stort. «På hvilke områder er norsk under press fra engelsk, og hva kan gjøres?» er til å leve med. Her er en hel artikkel. Den bygger på to rapporter og én lov, og alle finnes.`,
      { les: "Norsk i gangen", tekst: `**Er norsk i ferd med å miste plassen som fagspråk i høyere utdanning?**

Den som begynner på sykepleie i Norge, leser nesten bare norsk. Den som begynner på informatikk, leser nesten bare engelsk (Schwach mfl., 2025, s. 8). Begge skal en dag forklare faget sitt for folk som ikke har studert det. I denne artikkelen undersøker jeg om norsk er i ferd med å miste plassen som fagspråk i høyere utdanning. Jeg ser på undervisning, pensum og masteroppgaver. Nynorsk og språkteknologi krever egne artikler og er holdt utenfor.

Når et språk slutter å bli brukt på et område, kalles det *domenetap*. Jeg bruker begrepet strengt. Et domene er ikke tapt fordi noen bruker engelsk der, men når det ikke lenger er mulig å gjøre jobben på norsk.

Jeg bygger på Språkrådets oversikt *Språkstatus 2025* og en rapport fra forskningsinstituttet NIFU, som har undersøkt 274 emner i seks fag (Schwach mfl., 2025). Språkrådet har også bestilt NIFU-rapporten, og rådet skal arbeide for norsk. Det gjør ikke tallene gale, men det er en grunn til å se på hvordan de er laget.`, av: "Fagartikkel, skrevet for boka. Tallene er fra kildene i lista." },
      { tab: [["Norsk brukt i", "Før", "Nå", "Kilde"], ["emner, alle nivåer", "85 % (2014)", "74 % (2023)", "Språkrådet, 2025, s. 2"], ["pensum første år, fem fag", "73 % (2010)", "54 % (2025)", "Schwach mfl., 2025, s. 10"], ["åpne masteroppgaver", "59 % (2015)", "54 % (2023)", "Språkrådet, 2025, s. 4"]], t: "Tabell 1 i artikkelen: tre tegn på utviklingen." },
      { les: "Norsk i gangen, fortsettelse", tekst: `Alle tallene i tabell 1 peker nedover. Likevel er forskjellen mellom fagene større enn endringen over tid. I sykepleie er 98 prosent av pensumsidene på norsk, i informatikk 12 prosent (Schwach mfl., 2025, s. 8). Spørsmålet har altså ikke ett svar, men ett for hvert fag.

Er dette domenetap? For undervisningen er svaret trolig nei. NIFU fant at 89 prosent av de undersøkte emnene var planlagt på norsk (Schwach mfl., 2025, s. 9). Studentene leser engelsk og snakker norsk om det de leser. Det kan til og med sees som en styrke, for de lærer å flytte fagstoff fra ett språk til et annet. Loven er på samme side: Undervisningsspråket skal være norsk eller samisk, med unntak når det er faglig begrunnet (Universitets- og høyskoleloven, 2024, § 2-3).

For pensum i enkelte fag er bildet mørkere. Når nesten alt som leses, er på engelsk, må studentene lage de norske ordene selv. Noen gjør det, andre lar være. Man kan innvende at fagene er internasjonale, og at en norsk lærebok i et lite fag aldri vil lønne seg. Innvendingen er god. Men den forklarer tapet. Den opphever det ikke.

Tallene må leses med forbehold. Høyskoler og universiteter har ikke plikt til å registrere undervisningsspråk, og sikker informasjon mangler for halvparten av emnene (Språkrådet, 2025, s. 4). Tallene for masteroppgaver gjelder bare dem som er åpent tilgjengelige.

Svaret er derfor et forsiktig ja for noen fag og et nei for andre. Norsk er ikke kastet ut av huset. I informatikk og fysikk står det i gangen, med ytterklærne på.` },
      { les: "Litteraturliste", tekst: `Schwach, V., de Besche, T., Kristiansen, D.-T. N. og McConnell, T. V. (2025). *Språk i pensum og undervisning* (Rapport 2025:22). NIFU.

Språkrådet. (2025). *Språkstatus 2025*.

Universitets- og høyskoleloven. (2024). *Lov om universiteter og høyskoler* (LOV-2024-03-08-9). Lovdata.` },
      `### Fem jobber

En fagartikkel gjør fem ting. Den *avgrenser* («Nynorsk og språkteknologi … er holdt utenfor»), *definerer* («Jeg bruker begrepet strengt»), *begrunner valg* («Jeg bygger på …»), *drøfter* («Man kan innvende») og *oppsummerer* («Svaret er derfor»). Artikkelen din trenger alle fem, men ikke i like store porsjoner. Drøftingen skal ha mest plass.

### Fagavsnittet

Hvert avsnitt i hoveddelen kan bygges med fem byggeklosser.`,
      { tab: [["Kloss", "Eksempel om realismen"], ["Temasetning", "De realistiske forfatterne ville sette problemer under debatt."], ["Fagbegrep", "Litteraturen fikk en *tendens*, det vil si at den tok stilling."], ["Belegg", "Hos Kielland ser vi det når bestyrerinnen aldri spør hvorfor Karen er taus."], ["Drøfting", "Men en slik lesning kan gjøre novellen til et innlegg og overse stilen."], ["Delkonklusjon", "Tendensen er tydelig uten å forklare alt."]], t: "Temasetning, fagbegrep, belegg, drøfting og delkonklusjon." },
      `Samme oppskrift virker på språkstoff. Skriver du om dialekt i musikk, kan fagbegrepet være *språklig autentisitet*: Språket skal vise at artisten er ekte. Skriver du om meldinger på dialekt, trenger du *norm*, en regel for språkbruk, også når ingen har skrevet den ned. Skriver du om talemål rundt byene, trenger du *regionalisering* fra kapittel 4.

### Uten sperrer

En artikkel skal være saklig, men den kan ha stemme. Tittelen «Norsk i gangen» og ytterklærne til slutt er bilder, og de tåler kontroll fordi alt imellom har belegg. Bruk ett gjennomgående bilde, ikke fem. Og unngå setningen «I denne artikkelen skal jeg ta for meg». Si heller spørsmålet.` ],
      oppg: [
        { grad: 2, sp: `Avgrenser, definerer, begrunner valg, drøfter eller oppsummerer? a) «Med *lånord* mener jeg her ord fra engelsk etter 1945.» b) «Samlet sett er bildet mer sammensatt enn overskriftene antyder.» c) «Jeg har valgt to romaner fra samme by med tretti års mellomrom.» d) «Tallene peker én vei, intervjuene en annen.»`, svar: `a) definerer (og avgrenser i tid) b) oppsummerer c) begrunner valg d) drøfter` },
        { grad: 3, sp: `Lag en god problemstilling av disse emnene: a) Hamsun b) emojier c) nynorsk på nettet`, svar: `For eksempel: a) Hvordan skaper fortellerteknikken i *Sult* nærhet til en person vi ikke kan stole på? b) Hvilke oppgaver har emojier i meldinger mellom søsken? c) Når velger unge nynorskbrukere bokmål på nettet, og hvordan forklarer de det? Alle er avgrenset og kan undersøkes.` },
        { grad: 4, sp: `Finn det svakeste avsnittet i «Norsk i gangen», og begrunn valget. Skriv det om, eller foreslå hvilken kilde som mangler.`, svar: `Et mulig valg er avsnittet om pensum: Påstanden om at studentene må lage ordene selv, har ikke belegg. En undersøkelse av studenttekster eller intervjuer med lærere kunne ha styrket det. Du kan også hevde at vurderingen «kan sees som en styrke» trenger en kilde om læring.` },
        { grad: 5, sp: `Skriv en fagartikkel på 700–1000 ord om et språklig eller litterært spørsmål fra denne boka. Bruk minst tre kilder, én definisjon og ett motargument.`, svar: `Bruk de fem jobbene som sjekkliste. Udirs kjennetegn for fagartikkelen spør blant annet etter relevant og presis fagkunnskap, selvstendig refleksjon og ryddig kildebruk. La noen lese bare første og siste setning i hvert avsnitt. Skjønner de argumentet?` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Skiltet i Kåfjord", km: "KM14245 KM14244", inn: [
      nn(`Elevutkastet under er skrive for boka. Det handlar om noko som faktisk hende. Kjeldene er ekte, men eleven har brukt dei på fleire måtar enn det som er lov.`),
      { les: "Skiltet i Kåfjord", tekst: nn(`I 1992 kom kommunen Kåfjord i Troms med i området der samisk og norsk er jamstilte. To år seinare fekk kommuneskiltet det samiske namnet øvst. Då braut det laus. Skilta vart måla over og øydelagde, og striden varte i omkring ti år (Nordlige folk, 2023).

Kvifor vart folk så sinte? Mange i Kåfjord har samiske forfedrar. Fornorsking av samar og kvenar var målet med minoritetspolitikken den norske staten førte i nord frå 1850- til 1950-talet. Dei som voks opp etter krigen, lærte berre norsk. Zachariassen (2016) meiner at samane var einige i dette.

Det er derfor ikkje sikkert at sinnet handla om eit skilt. For mange minna det om ei skam dei trudde dei var ferdige med. Skiltet sa høgt det familien hadde teia om.

I dag har kommunen tre namn, Gáivuotna, Kåfjord og Kaivuono. Alle er einige om at det er fint. Språklova slår fast at samiske språk og norsk er «likeverdige språk» (Språklova, 2021, § 5).`), av: "Elevutkast, skrive for boka" },
      { les: "Kjeldene", tekst: nn(`*Nordlige folk (2023), nettside frå museum og fagmiljø i nord, omsett til norsk for boka:* «Dei samiske skilta vart måla over og skorne opp, og fleire tilsette i kommunen sette i gang aksjonar for å få kommunen ut av språkområdet.» Sida skriv òg at striden dempa seg utover 2000-talet, og at mange opplevde lova som å rive opp gamle sår.

*Zachariassen (2016), artikkel på Norgeshistorie.no:* «Fornorsking av samar og kvenar var målet med minoritetspolitikken den norske staten førte i nord frå 1850- til 1950-talet.» Artikkelen fortel òg at politikken førte til «sterke reaksjonar frå samisk hald».`) },
      `### Slik går du fram

Du er medelev og skal hjelpe. Les utkastet én gang uten å rette noe. Hva er godt? Tredje avsnitt har en egen tanke, og den er uttrykt med et bilde som sitter. Det må eleven få beholde.

Gå så gjennom teksten setning for setning med spørsmålet fra 11D: *Hvem snakker nå?* Noen setninger er elevens. Noen er kildens og har henvisning. Noen er kildens og har det ikke. Og minst én sier noe kilden aldri har sagt.

Se til slutt på småordene. Hvor står det *alle*, *derfor* og *berre*? Kan eleven vite det? En påstand om alle i en kommune krever svært mye. Ofte er løsningen å skrive *mange*, *trolig* eller *ifølgje*, men bare når det er sant.

Kontroller også at kilden er brukt til det den kan brukes til. At to språk er likeverdige i loven, sier ikke noe om hva folk i en kommune mener. Setningen fra språkloven er riktig sitert og likevel nesten uten funksjon. Den ville passet bedre i et avsnitt om hva staten vil i dag, satt opp mot hva staten ville for hundre år siden.

Se til slutt om noen er borte. Utkastet handler om skilt, sinne og skam, men hvem var for skiltet, og hvorfor? Kilden forteller at noen ønsket å styrke samisk språk og kultur, og at andre følte seg overkjørt av politikerne. Begge gruppene bodde i den samme bygda. En artikkel som bare forklarer den ene siden, får den andre til å ligne en naturkraft.

### Fra feil til råd

Når du gir tilbakemelding, holder det ikke å skrive «plagiat» i margen. Si hva problemet er, og hva eleven kan gjøre: «Denne setningen er ordrett fra Zachariassen. Sett den i anførselstegn, eller forklar det med dine egne ord og behold henvisningen.» Et råd skal kunne følges av en som er trøtt og har én time igjen.

Tenk også over kildene. Nordlige folk er en nettside som formidler historie. Zachariassen er historiker og skriver for et prosjekt ved Universitetet i Oslo. Begge er gode sekundærkilder. Ingen av dem lar oss høre dem som malte over skiltene. Skulle artikkelen bli bedre, trengte den en primærkilde: et leserinnlegg fra 1994, et intervju eller et bilde.`,
      { f: kjede13("Tre blikk på et utkast", [["Behold", "det eleven|har tenkt selv", GRO13], ["Merk", "Hvem|snakker nå?", OKER13], ["Demp", "alle, bare,|derfor", ROD13]]), t: "Rekkefølgen er ikke tilfeldig. Begynn med det som er bra." } ],
      oppg: [
        { grad: 1, sp: `Når fikk kommuneskiltet det samiske navnet øverst, ifølge utkastet?`, svar: `I 1994, to år etter 1992.` },
        { grad: 2, sp: `Finn setningen som er plagiat, og rett den på nynorsk på to måter.`, svar: nn(`*Fornorsking av samar og kvenar var målet …* er ordrett frå Zachariassen. 1) Set setninga i hermeteikn og skriv (Zachariassen, 2016). 2) Parafrase: *I om lag hundre år prøvde staten å gjere samar og kvenar i nord til nordmenn (Zachariassen, 2016).*`) },
        { grad: 3, sp: `Finn en feil gjengivelse og en påstand som er for bastant. Forklar hva som er galt.`, svar: `Feil gjengivelse: «Zachariassen (2016) meiner at samane var einige i dette.» Artikkelen forteller om sterke samiske reaksjoner. For bastant: «Alle er einige om at det er fint.» Kilden sier bare at striden dempet seg.` },
        { grad: 4, sp: nn(`Skriv andre avsnittet på nytt på nynorsk, 100–130 ord, med rett kjeldebruk. Bruk begrepa *fornorsking* og *språkbyte*.`), svar: nn(`Eit godt avsnitt byrjar med di eiga temasetning, til dømes: *Sinnet kan forståast når vi ser på det som hadde hendt før.* Så følgjer kjelda med tilvising, og til slutt ein delkonklusjon. *Språkbyte*: Foreldra kunne samisk, og barna lærte berre norsk.`) },
        { grad: 5, sp: `Gjør utkastet til et opplegg for en ekte fagartikkel: problemstilling, avgrensing, to begreper som må defineres, en primærkilde du ville lett etter, og et motargument mot tesen i tredje avsnitt. Skriv 200–300 ord.`, svar: `Mulig problemstilling: *Hvordan ble striden om kommuneskiltet i Kåfjord begrunnet i lokalavisene i 1994?* Primærkilde: avisene. Motargument: Noen kan ha vært imot av helt andre grunner, som kostnader eller følelsen av å bli overkjørt av politikere. Kilden nevner det siste. Et svar som tar motstanderne på alvor, er bedre enn ett som bare forklarer dem.` }
      ] }
  ],
  sam: ["Begynn med et spørsmål, ikke med et søk.", "Hvem? Når? Hvordan? Hvorfor?", "Hvert forbehold i kilden skal være med i gjengivelsen.", "Fagord: Hva heter det, hvor er det, og hva gjør det?", "Leseren skal alltid vite hvem som snakker.", "Fagavsnitt: temasetning, fagbegrep, belegg, drøfting, delkonklusjon."],
  samf: kjede13("Hvem snakker nå?", [["Du", "temasetning", BLA13], ["Kilden", "med navn|og år", OKER13], ["Du", "drøfting og|delkonklusjon", BLA13]])
}]]);
}
