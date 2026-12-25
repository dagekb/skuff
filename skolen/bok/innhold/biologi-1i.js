/* Biologi 1, kapittel 9: Økologi og forvaltning.
   Ekte: Rødlista 2021 (Artsdatabanken): 23 405 arter vurdert, 4957 på lista, 2752 truede (289 CR, 959 EN, 1504 VU; Artsdatabankens nettside oppgir nå 288 og 960);
   arealendringer påvirker 2456 (89,2 %) av de truede artene, skogbruk alene 1132 (41,1 %), klimaendringer 211 (mot 91 i 2015);
   Fremmedartslista 2023: 488 arter med høy eller svært høy risiko, 378 med potensielt høy;
   Rødliste for naturtyper 2025: 876 vurdert, 386 rødlistet, 201 truede; Naturindeks 2025; NINA 2026 om skog og fjell;
   naturmangfoldloven §§ 1 og 7-12 (ordrett fra Lovdata); 35 % av arealet over 900 moh. er vernet: NINA Rapport 535 (2010);
   skog 5,6 % (2026); kvalitetsnormen: 10 nasjonale områder i 2022, de 14 andre høsten 2023 (villrein.no). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser } = BOKER["biologi-1"].v;
const rodlistefig = () => soyler([["sårbar\nVU", 1504, 0, "#f6dccb"], ["sterkt truet\nEN", 959, 0, "#eec5a8"], ["kritisk truet\nCR", 289, 0, "#d9a07a"]],
  { b: 540, h: 290, maks: 1600, steg: 400, yn: "antall arter", bb: 86, alt: "Tre søyler: sårbar 1504 arter, sterkt truet 959 og kritisk truet 289", bredde: 540 });
const pavirkfig = () => soyler([["areal-\nendringer", 89.2, 0, "#cbbfa8"], ["av dette\nskogbruk", 41.1, 0, "#dcead4"]],
  { b: 460, h: 270, maks: 100, steg: 20, yn: "% av de truede artene", bb: 84, alt: "To søyler: arealendringer 89 prosent av de truede artene, skogbruk alene 41 prosent", bredde: 460 });
const trappefig = () => { const b = 640, trinn = [["LC", "livskraftig"], ["NT", "nær truet"], ["VU", "sårbar"], ["EN", "sterkt truet"], ["CR", "kritisk truet"], ["RE", "utdødd her"]];
  let u = ""; trinn.forEach(([k, n], i) => { const x = 26 + i * 100, y = 180 - i * 24;
    u += R(x, y, 96, 46, i < 2 ? "#dcead4" : i < 5 ? "#f6dccb" : "#e9edf2", 6, 1.8) + TX(x + 48, y + 21, k, { s: 18 }) + TX(x + 48, y + 39, n, { s: 14 }); });
  u += TX(320, 236, "Truet betyr VU, EN eller CR. Nær truet er ikke truet.", { s: 17 });
  return fig(b, 252, u, "En trapp med kategoriene livskraftig, nær truet, sårbar, sterkt truet, kritisk truet og utdødd i Norge (RE)", 620); };
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 9 ØKOLOGI OG FORVALTNING ==================== */
{ navn: "Økologi og forvaltning", f: F.bilde("fjell", { navn: true }),
  laer: ["undersøke abiotiske og biotiske faktorer i et økosystem", "forklare hvordan energi og stoffer går gjennom et økosystem", "gjøre rede for hva som truer det biologiske mangfoldet i Norge", "bruke naturmangfoldloven og føre-var-prinsippet på en sak", "drøfte en interessekonflikt der flere syn kommer fram i beste form"],
  inn: [
    `Et **økosystem** er alt det levende i et område, sammen med de ikke-levende forholdene rundt. Grensene settes av den som undersøker. En pytt kan være et økosystem, og det kan Nordsjøen.

Dette kapitlet er det siste med fagstoff, og det er også der spørsmålet fra første side kommer tilbake: Hva er riktig å gjøre når man ikke vet nok?

Det spørsmålet har et sted i norsk lov. Det står i naturmangfoldloven, og vi skal lese det ordrett før kapitlet er slutt.`
  ],
  del: [
  { navn: "Økosystemet", ferd: ["bi1-okosystem"], km: "KM6298", antall: [2, 1, 1, 1, 1], inn: [
    `### Abiotisk og biotisk

**Abiotiske** faktorer er de ikke-levende: temperatur, lys, nedbør, vind, pH, næringssalter, jorddybde, snødekke.

**Biotiske** faktorer er de levende: mat, konkurrenter, rovdyr, parasitter, sykdom, samarbeid.

De to henger sammen. Snødekket er abiotisk, men det avgjør om reinen kommer til laven, som er biotisk.

### Toleranse og nisje`,
    { f: F.bilde("toleranse", { navn: true }), t: "Hver art har et område den tåler, og et smalere område der den trives best." },
    `En art har en **toleransekurve** for hver abiotisk faktor. Utenfor ytterpunktene dør den. Innenfor finnes et smalere optimum der den klarer seg best.

**Nisjen** er summen av alt arten trenger og gjør: hva den spiser, hvor den lever, når den er aktiv, hvilke forhold den tåler. To arter med helt lik nisje kan ikke leve side om side over tid. Den ene utkonkurrerer den andre, eller de deler nisjen mellom seg.

Reinen og sauen beiter begge i fjellet, men nisjene er bare delvis like. Sauen er der om sommeren og tar mest gress og urter i de lavere delene. Reinen er der hele året, trekker høyere om sommeren og lever mye av lav om vinteren. Der de spiser det samme samtidig, konkurrerer de.

### Energien går én vei`,
    { f: F.bilde("pyramide", { navn: true }), t: "Energi tapes i hvert ledd. Derfor er det få rovdyr og mange planter." },
    `Energien kommer fra sola, bindes i fotosyntesen og går videre oppover i **næringskjeden**. I hvert ledd går det meste tapt som varme, fordi celleånding ikke er fullstendig effektiv og fordi dyr bruker energi på å leve.

Tommelfingerregelen er at omkring 10 % går videre til neste ledd. Det er grunnen til at næringskjeder sjelden har mer enn fire eller fem ledd, og at det alltid er langt flere planter enn rovdyr.

Stoffene, derimot, går i kretsløp. Karbon, nitrogen og fosfor brukes om igjen, og **nedbryterne** er de som får det til.

### Næringsnett`,
    { f: F.bilde("naeringsnett", { navn: true }), t: "Et næringsnett er mange kjeder som er koblet sammen." },
    `I virkeligheten er det ingen kjede. Det er et nett. De fleste arter spiser flere ting og blir spist av flere.

Et nett med mange forbindelser tåler mer enn en kjede. Faller én art bort, kan andre ta over plassen. Men noen arter har en rolle som er større enn antallet tilsier. De kalles **nøkkelarter**.

Lemenet er en slik art i fjellet. I lemenår får fjellrev, snøugle og fjelljo fram store kull. I årene uten lemen får de få unger, eller ingen.

Endringer kan også gå nedover i nettet. Blir det færre rovdyr, kan planteeterne øke, og da kan beitet slites ned. Blir det flere rovdyr, kan planteeterne holde seg i bevegelse, og beitet får hvile. Slike virkninger som forplanter seg gjennom flere ledd, er godt beskrevet i noen økosystemer, men vanskelige å måle i andre: mange faktorer endrer seg samtidig, og det finnes sjelden et likt område å sammenligne med. Når du leser at «rovdyret styrer hele økosystemet», er det verdt å spørre hvor mange ledd som faktisk er målt, og over hvor lang tid.

Menneskene er en del av nettet, ikke utenfor det. Jakt er et ledd på linje med rovdyr, og beitedyrene vi holder, kan konkurrere med de ville om de samme plantene. Rett ved siden av villreinen i Nordfjella går det tamrein som bruker den samme slags beiter. Derfor handler forvaltning sjelden om én art alene.

### Suksesjon`,
    { f: F.bilde("suksesjon", { navn: true }), t: "Et område som endrer seg over tid, fra pionerarter til et mer stabilt samfunn." },
    `Et område som er avdekket eller forstyrret, får en forutsigbar rekkefølge av arter. **Primærsuksesjon** starter på bar stein, for eksempel etter at en bre har trukket seg tilbake. Lav og moser kommer først og lager jord. **Sekundærsuksesjon** starter der det allerede finnes jord, for eksempel etter en brann.

Rekkefølgen er ikke tilfeldig. Hver gruppe endrer forholdene slik at den neste kan komme inn, og ofte slik at den selv blir utkonkurrert.

### Å undersøke et økosystem

For å si noe om et økosystem må både det levende og det ikke-levende måles.

**Framgangsmåte**

1. Velg to steder som ligner på hverandre bortsett fra én ting, for eksempel nord- og sørsiden av en kolle.
2. Legg ut ruter tilfeldig på begge steder, slik som i kapittel 1.
3. I hver rute: registrer artene og dekningsgraden.
4. Mål abiotiske faktorer samme sted: temperatur i lufta og 5 cm ned i jorda, lys, jordfuktighet og pH. Mål til samme tid på dagen.
5. Sett tallene i en tabell, og se om forskjellene i arter følger forskjellene i de abiotiske faktorene.

**Eksempel på resultat** (tallene under er laget som eksempel, ikke målt)`,
    { tab: [["", "Sørside", "Nordside"], ["jordtemperatur", "14,2 °C", "9,8 °C"], ["pH", "5,4", "4,6"], ["arter per rute", "11", "6"], ["mose, dekning", "15 %", "62 %"]], t: "Konstruerte eksempeltall: gjennomsnitt av ti ruter hvert sted." },
    `**Tolkning:** Nordsiden er kaldere, surere og fuktigere, og der dominerer mosene. Sørsiden har flere arter.

**Hva dette ikke viser:** Det er ikke vist at temperaturen er årsaken. Flere faktorer varierer samtidig, nøyaktig som i kapittel 1. Det som er vist, er at artssammensetningen henger sammen med et sett abiotiske forhold som følger hverandre.`,
    { feil: "Alt i naturen er i balanse.", rett: "Økosystemer endrer seg hele tiden: suksesjon, svingninger i bestander, gode og dårlige år. «Balanse» er et bilde som passer dårlig. Det som finnes, er systemer som tåler forstyrrelser i ulik grad." },
    { eks: "Hvorfor kan et fjellområde brødfø mange flere rein enn jerv?", navn: "Energi gjennom ledd", los: ["**Utgangspunktet:** Planter og lav binder solenergi.", "**Første ledd:** Reinen spiser planter og får i seg den energien som er bundet der.", "**Tapet:** Bare omkring 10 % av energien i ett ledd blir til biomasse i neste. Resten går til varme, bevegelse, fordøyelse og avføring.", "**Andre ledd:** Jerven spiser rein, og igjen går omkring 90 % tapt.", "**Regnestykket:** Av 10 000 energienheter i planter blir omkring 1000 til rein og omkring 100 til jerv.", "**Konsekvens:** Et område kan holde tusenvis av planteetere, men bare noen få rovdyr. Det er også derfor rovdyr har store leveområder."] }
  ], oppg: [
    { grad: 1, sp: "Abiotisk eller biotisk?\na) snødekke\nb) konkurranse om beite\nc) pH i jorda\nd) en parasitt", svar: "a) Abiotisk.\nb) Biotisk.\nc) Abiotisk.\nd) Biotisk." },
    { grad: 2, sp: "I en næringskjede er det 20 000 kJ i plantene. Omtrent hvor mye er igjen i andre ledd over plantene?", svar: "Omkring 10 % går videre i hvert ledd.\nFørste ledd (planteetere): 20 000 · 0,1 = 2000 kJ.\nAndre ledd (rovdyr): 2000 · 0,1 = 200 kJ." },
    { grad: 3, sp: "Forklar hvorfor et næringsnett tåler mer enn en enkel næringskjede, og hva en nøkkelart er.", svar: "I en kjede er hvert ledd avhengig av det under seg. Forsvinner ett ledd, rammes alle over.\nI et nett spiser de fleste artene flere ting og blir spist av flere. Faller én art bort, kan andre ta over rollen, og virkningen blir mindre.\nEn nøkkelart er en art som har mye større betydning enn antallet eller biomassen tilsier. Forsvinner den, endres hele systemet. Lemenet i fjellet er et eksempel: Fjellrev, snøugle og fjelljo får fram mange unger i lemenår og nesten ingen når lemenet mangler." },
    { grad: 4, sp: "To arter konkurrerer om den samme maten på det samme stedet. Hva kan skje over tid? Gi to ulike utfall og forklar hver av dem.", svar: "Utfall 1: Den ene utkonkurrerer den andre. Hvis nisjene er helt like, vinner den som utnytter ressursen litt bedre, og den andre forsvinner fra området.\nUtfall 2: Nisjene deles. Artene spesialiserer seg på hver sin del av ressursen, for eksempel ulik størrelse på byttet, ulik høyde i trærne eller ulik tid på døgnet. Da kan begge leve videre side om side.\nHvilket utfall som inntreffer, avhenger av hvor like nisjene er, hvor mye ressurser som finnes, og om det finnes andre faktorer, som rovdyr eller forstyrrelser, som holder bestandene under det nivået der konkurransen blir avgjørende." },
    { grad: 5, sp: "Planlegg en undersøkelse av hvordan én abiotisk faktor henger sammen med artene på et sted. Beskriv hva du måler, hvordan du måler, hvilke feilkilder som finnes, og hvorfor du ikke kan konkludere med årsak.", svar: "Eksempel: sammenhengen mellom lystilgang og artsmangfold i en skogkant.\nMåling: ti ruter på 0,5 × 0,5 m langs et transekt fra åpen mark inn i skogen. I hver rute måles lysstyrke (med en lysmåler eller mobil, samme tid på dagen og samme værforhold), og alle plantearter registreres med dekningsgrad.\nSå regnes gjennomsnitt og spredning, og tallene settes opp mot hverandre i et punktdiagram.\nFeilkilder: skyer som endrer lyset underveis, tramp i rutene, ulik evne til å kjenne igjen arter, og at rutene ikke er uavhengige fordi de ligger på rekke.\nHvorfor ikke årsak: Lys, fuktighet, jorddybde, temperatur og konkurranse fra trær endrer seg samtidig langs transektet. En sammenheng viser at artene følger en gradient, ikke hvilken faktor som styrer. For å vise årsak måtte én faktor endres alene, for eksempel ved å skygge for noen ruter og la andre stå åpne." }
  ] },

  { navn: "Mangfold under press", ferd: ["bi1-mangfold"], antall: [2, 1, 1, 1, 1], inn: [
    `**Biologisk mangfold** er variasjonen på tre nivåer: mellom økosystemer, mellom arter og innen hver art.

Det siste nivået blir lett glemt, men det er like viktig. En bestand med liten genetisk variasjon tåler mindre. Det var nettopp variasjon i prionproteingenet som gjorde at noen villrein i Nordfjella trolig var mer utsatt enn andre.

### Rødlista`,
    { f: trappefig(), t: "Kategoriene på rødlista. Vurderingen gjøres etter faste kriterier fra Verdens naturvernunion (IUCN)." },
    `**Rødlista** er en vurdering av hvor stor risiko hver art har for å dø ut i Norge. Den lages av Artsdatabanken.

I 2021 ble 23 405 arter vurdert. 4957 av dem kom på lista, og 2752 er **truet**, altså i en av kategoriene sårbar, sterkt truet eller kritisk truet.`,
    { f: rodlistefig(), t: "De 2752 truede artene i Norge fordelt på kategori (Rødlista 2021)." },
    `Rødlista er ikke en liste over arter vi liker. Det er en vurdering etter faste kriterier: bestandsstørrelse, nedgang over tid, hvor lite område arten finnes i, og hvor oppdelt bestanden er.

Villreinen er vurdert som **nær truet** (NT). Norge har et særlig ansvar for den, for nesten hele Europas bestand av vill fjellrein lever her.

### Hva truer dem?`,
    { f: pavirkfig(), t: "Arealendringer påvirker nesten ni av ti truede arter. Skogbruk alene berører fire av ti." },
    `Arealendringer er den klart viktigste årsaken. For 2456 av de 2752 truede artene, altså 89,2 %, er arealendringer oppgitt som en negativ påvirkning. Arealendringer knyttet til skogbruk gjelder 1132 arter (41,1 %).

Arealendring betyr ikke bare utbygging. Det betyr også at skog hogges og vokser opp igjen uten gamle trær og død ved, at beitemarker gror igjen når driften opphører, at myrer grøftes, og at hytter, veier og kraftlinjer deler landskapet opp i mindre biter.

Oppdeling er et problem i seg selv. Det kalles **fragmentering**, og det rammer arter som trenger store sammenhengende områder. Villrein er et typisk eksempel: Dyrene trekker mellom sommerbeite og vinterbeite, og en vei, en kraftlinje eller et hyttefelt kan gjøre at de slutter å bruke et område de tidligere brukte.

Klimaendringer er oppgitt som negativ påvirkning for 211 truede arter, mot 91 i 2015. Det er en kraftig økning på seks år, og den rammer fjellet særlig hardt: Artene der har ingen steder å flytte oppover.

### Fremmede arter`,
    { f: F.bilde("fremmedarter", { navn: true }), t: "En fremmed art er flyttet av mennesker til et sted den ikke hører hjemme." },
    `En **fremmed art** er flyttet av mennesker til et område den ikke hører naturlig hjemme i. De fleste gjør ingen skade. Noen gjør mye.

**Fremmedartslista 2023** fra Artsdatabanken vurderte risikoen for norsk natur. 488 arter ble plassert i høy eller svært høy risiko, og 378 i potensielt høy risiko.

Hva gjør dem farlige? De kan konkurrere ut stedegne arter, spise dem, krysse seg med dem eller ta med seg sykdom. Og de har ofte ingen naturlige fiender på det nye stedet.

### Naturtyper og tilstand

Fra 2025 finnes det også en **rødliste for naturtyper**. Av 876 vurderte naturtyper havnet 386 på lista, og 201 regnes som truet.

**Naturindeks 2025** viser tilstanden i norske økosystemer. Hav, kyst og ferskvann kommer best ut. En vurdering fra Norsk institutt for naturforskning i 2026 konkluderte med at skogen er betydelig påvirket av menneskelig aktivitet og mangler viktige livsmiljøer, mens fjellet klarer seg bedre.

Det siste er verdt å merke seg i denne sammenhengen. Fjellet er det økosystemet villreinen lever i, og det er i forholdsvis god stand. Problemet der er ikke at naturen er ødelagt. Problemet er at den er delt opp, og at det kom en sykdom.`,
    { feil: "Nær truet betyr at arten er truet.", rett: "Truet betyr sårbar (VU), sterkt truet (EN) eller kritisk truet (CR). Nær truet (NT) er kategorien rett under, for arter som er nær ved å oppfylle kriteriene. Villreinen står som nær truet." },
    { eks: "En hytteutbygging tar 20 dekar av et fjellområde på 400 kvadratkilometer. Det er 0,005 % av arealet. Hvorfor kan det likevel ha betydning for villrein?", navn: "Når arealet ikke er poenget", los: ["**Hva dyrene bruker:** Villrein bruker ikke arealet jevnt. De bruker bestemte trekkveier mellom beiteområder.", "**Hvor utbyggingen ligger:** Hvis de 20 dekarene ligger i en trekkvei, kan virkningen gjelde hele området på begge sider.", "**Unnvikelse:** Rein holder avstand til menneskelig aktivitet. Virkningen strekker seg derfor mye lenger enn selve tomta, ofte kilometervis.", "**Ferdselen:** En hyttegrend gir også stier, skiløyper og trafikk, hele året.", "**Samlet belastning:** Hvert tiltak er lite. Det er summen over tiår som avgjør, og det er nettopp det naturmangfoldloven § 10 krever at man vurderer.", "**Konklusjon:** Spørsmålet er ikke hvor mange dekar, men hvor de ligger og hva de utløser."] }
  ], oppg: [
    { grad: 1, sp: "Hva betyr kategoriene VU, EN og CR, og hvilke av dem regnes som truet?", svar: "VU er sårbar, EN er sterkt truet og CR er kritisk truet. Alle tre regnes som truet." },
    { grad: 2, sp: "Hvor mange av de truede artene i Norge påvirkes negativt av arealendringer, og hvor stor andel er det?", svar: "2456 av 2752 truede arter, altså 89,2 prosent (Rødlista 2021)." },
    { grad: 3, sp: "Forklar hva fragmentering er, og hvorfor det kan ramme en art hardere enn tapet av areal alene skulle tilsi.", svar: "Fragmentering er at et sammenhengende leveområde deles opp i mindre biter av veier, kraftlinjer, hyttefelt eller annen utbygging.\nSelve arealtapet kan være lite, men oppdelingen gjør at dyrene ikke kan bevege seg fritt mellom delene. Da mister de tilgang til deler av beitet, og delbestandene blir mindre og mer sårbare.\nI tillegg holder mange dyr avstand til menneskelig aktivitet. Et inngrep virker derfor over et mye større område enn det dekker.\nFor villrein er dette særlig alvorlig, fordi de trekker mellom sommerbeite og vinterbeite og trenger begge deler." },
    { grad: 4, sp: "Hvorfor er klimaendringer et særlig stort problem for arter som lever i fjellet?", svar: "Når det blir varmere, flytter artene seg mot kaldere steder: nordover eller oppover.\nFor fjellartene er det ingen steder å flytte. De lever allerede øverst, og over dem er det bare mindre og mindre areal, og til slutt ingenting. Fjelltoppene blir som øyer som krymper.\nSamtidig flytter arter fra lavere strøk oppover og konkurrerer med dem. Skoggrensen stiger, og områder som var åpen fjellhei, gror igjen.\nI tillegg kommer endringer i snø og is: mildvær om vinteren gir islag som låser beitet, og tidligere snøsmelting forskyver tidspunktet for når plantene er på sitt mest næringsrike, i forhold til når kalvene fødes." },
    { grad: 5, sp: "Forklar hvorfor genetisk variasjon innen en art er en del av det biologiske mangfoldet, og hva som kan skje med en liten, isolert bestand over tid.", svar: "Biologisk mangfold er variasjon på tre nivåer: økosystemer, arter og gener. Den genetiske variasjonen er råstoffet for tilpasning: Uten variasjon finnes det ingenting for seleksjonen å velge mellom når forholdene endrer seg.\nI en liten, isolert bestand skjer tre ting. For det første går variasjon tapt tilfeldig fra generasjon til generasjon, fordi bare noen få individer får avkom. For det andre blir individene i økende grad i slekt, og skadelige recessive varianter kommer oftere fram i dobbel dose. For det tredje kommer det ikke inn nye varianter utenfra.\nResultatet kan bli lavere overlevelse og lavere formeringsevne, selv om antallet i en periode ser stabilt ut.\nFor forvaltningen betyr det at et mål om et visst antall dyr ikke er nok. Bestandene må også ha kontakt med hverandre, eller bli tilført dyr, slik at variasjonen holdes oppe." }
  ] },

  { navn: "Å forvalte natur", ferd: ["bi1-forvaltning"], km: "KM6293", antall: [2, 1, 1, 1, 1], inn: [
    `Å **forvalte** natur er å bestemme hvordan den skal brukes og tas vare på. Det er ikke et fag. Det er en avgjørelse, og biologien er én av flere ting som skal veies.

### Verktøykassen`,
    { tab: [["Verktøy", "Eksempel"], ["vern", "nasjonalpark, naturreservat"], ["regler", "kvoter, hogstregler, ferdselsforbud"], ["skjøtsel", "slått, fjerning av fremmede arter"], ["restaurering", "å fylle igjen grøfter i myr"]] },
    `17,8 % av fastlandsarealet i Norge er vernet (2025). Men vernet er skjevt fordelt. Av arealet over 900 meter var omtrent 35 % vernet da det ble regnet ut (NINA, 2010). Av skogen er 5,6 % vernet (2026). Skjevheten henger sammen med hva som er i bruk: Mye av den produktive skogen er i aktiv drift, mens store høyfjellsområder har færre konkurrerende interesser.

I **Naturavtalen** fra 2022 er verdens land enige om at minst 30 % av land, ferskvann og hav i verden skal være tatt vare på innen 2030. I tillegg skal 30 % av den ødelagte naturen være i gang med å bli restaurert.

Vern betyr ikke at ingen får være der. De fleste nasjonalparkene er åpne for turer, jakt, fiske og beite.

### Loven

Prinsippene i §§ 8 til 12 i **naturmangfoldloven** skal legges til grunn som retningslinjer når det offentlige bestemmer noe som berører naturen. Det står i § 7, og vurderingen skal komme fram av vedtaket. Tre av de fem paragrafene skal du lese ordrett.

**§ 8 (kunnskapsgrunnlaget)**`,
    { les: "Kunnskapsgrunnlaget", av: "naturmangfoldloven § 8", tekst: "Offentlige beslutninger som berører naturmangfoldet skal så langt det er rimelig bygge på vitenskapelig kunnskap om arters bestandssituasjon, naturtypers utbredelse og økologiske tilstand, samt effekten av påvirkninger. …\n\nMyndighetene skal videre legge vekt på kunnskap som er basert på generasjoners erfaringer gjennom bruk av og samspill med naturen, herunder slik samisk bruk, og som kan bidra til bærekraftig bruk og vern av naturmangfoldet." },
    `Legg merke til siste setning. Erfaringsbasert kunnskap, også samisk bruk, står i loven ved siden av vitenskapelig kunnskap. Det er ikke en høflighetsfrase. Det er en instruks.

**§ 9 (føre-var-prinsippet)**`,
    { les: "Føre-var-prinsippet", av: "naturmangfoldloven § 9", tekst: "Når det treffes en beslutning uten at det foreligger tilstrekkelig kunnskap om hvilke virkninger den kan ha for naturmiljøet, skal det tas sikte på å unngå mulig vesentlig skade på naturmangfoldet. Foreligger en risiko for alvorlig eller irreversibel skade på naturmangfoldet, skal ikke mangel på kunnskap brukes som begrunnelse for å utsette eller unnlate å treffe forvaltningstiltak." },
    `Les den siste setningen en gang til.

Den sier ikke at man skal vente til man vet nok. Den sier det motsatte: Når skaden kan bli alvorlig eller ugjenkallelig, kan ikke mangel på kunnskap brukes som grunn til å la være å handle.

Det er et ubehagelig prinsipp, for det kan brukes til å begrunne inngripende tiltak på et tynt grunnlag. Og det kan brukes til å begrunne at man lar være å bygge. Begge deler er føre var.

**§ 10 (samlet belastning)**`,
    { les: "Samlet belastning", av: "naturmangfoldloven § 10", tekst: "En påvirkning av et økosystem skal vurderes ut fra den samlede belastning som økosystemet er eller vil bli utsatt for." },
    `Hver hytte er liten. Hver vei er kort. Paragrafen sier at det ikke er slik de skal vurderes.

I tillegg kommer **§ 11**, om at den som gjør et inngrep, skal dekke kostnadene ved å hindre eller begrense skaden, så lenge det ikke er urimelig, og **§ 12**, om å velge de metodene og den plasseringen som gir de beste resultatene for samfunnet samlet.

### Et mål på tilstand

For villrein finnes det en egen **kvalitetsnorm**, fastsatt av regjeringen i 2020. Hvert villreinområde vurderes etter tre delnormer: **bestandsforhold** (blant annet kalvetilgang og vekter), **lavbeite** og **leveområder og menneskelig påvirkning**. Hver delnorm har sine måleparametere med faste grenseverdier, og det er delnormen som skårer dårligst, som avgjør helhetsvurderingen av området.

Resultatet blir grønt, gult eller rødt: god, middels eller dårlig kvalitet.

Ved den første klassifiseringen i 2022 ble 6 av de 10 nasjonale villreinområdene vurdert til dårlig kvalitet, 4 til middels, og ingen til god. De 14 andre områdene ble vurdert høsten 2023. Da var bildet at 12 av 24 hadde dårlig kvalitet, 11 middels og 1 god.

Hovedårsaken er den samme nesten overalt: leveområdene, og særlig trekkveiene. Dette er bakgrunnen for at villrein fikk en egen stortingsmelding i 2024, Meld. St. 18 (2023–2024).

### En interessekonflikt

Saken under er tenkt, men satt sammen av trekk som går igjen i virkelige saker: Et fjellområde med villrein, der kommunen vil regulere 60 nye hyttetomter i utkanten.

Her er partene, i beste form. Legg merke til at ingen av dem er dumme eller onde.

**Kommunen:** Hyttebygging gir arbeidsplasser, inntekter og grunnlag for butikk og skole. Bygda har hatt fraflytting i tretti år. Uten nye arbeidsplasser forsvinner lokalsamfunnet, og da forsvinner også de som kjenner fjellet best.

**Grunneierne:** De eier arealet. De har betalt skatt av det i generasjoner og båret kostnadene ved å holde det i hevd. Hvis fellesskapet vil at det skal ligge urørt, kan fellesskapet betale for det.

**Villreinutvalget og biologene:** Tomtene ligger 1,5 km fra en trekkvei. Rein unnviker menneskelig aktivitet, og virkningen strekker seg langt utover selve tomtegrensen. Området er allerede klassifisert med dårlig kvalitet, og det er summen av inngrep som er problemet, ikke dette ene.

**De som vil ha hytte:** Hytta er stedet der familien er sammen ute, og for mange er den veien inn i fjellet. De betaler skatt og avgifter i kommunen, handler lokalt og vil gjerne følge regler for ferdsel når reinen er i området. Samlede felt med felles vei tar mindre plass enn hytter spredt i terrenget.

**Jegerne:** Jakta henter mat fra fjellet og holder bestanden på et nivå beitet tåler. Jegere bruker mange dager der oppe hver høst, og de leverer prøver og ser dyr som er syke. Blir trekkveiene brutt, blir det færre dyr å jakte på.

**Reineierne i nabodistriktet:** Tamreinen trenger ro og sammenhengende vinterbeite, akkurat som villreinen. Mer ferdsel fra hyttene stopper ikke ved distriktsgrensen. Et beite som er bygd ned, kan ikke flyttes, og summen av mange små inngrep kan ta grunnlaget for en næring og en kultur.

**Friluftsorganisasjonen:** Flere hytter betyr flere stier, flere skiløyper og mer ferdsel hele året. Samtidig gir hyttene folk et forhold til fjellet, og folk som er glad i fjellet, er de som forsvarer det.

**Ungdom i bygda:** Noen vil ha jobbene. Andre sier at hytteturisme gir sesongarbeid og dyre boliger, og at det er deres fjell som brukes opp.

### Hvordan loven brukes på saken

Biologien svarer på: Hva skjer med reinen hvis tomtene bygges?

Loven svarer på: Hvordan skal kunnskapen og usikkerheten behandles? § 8 krever at beslutningen bygger på kunnskap. § 9 sier hva som gjelder når kunnskapen ikke strekker til. § 10 krever at den samlede belastningen vurderes, ikke bare disse 60 tomtene.

Demokratiet svarer på: Hva er viktigst?

De tre spørsmålene kan ikke slås sammen. En biolog som sier «derfor bør det ikke bygges», har gått fra det første til det tredje uten å gå veien om det andre.`,
    { feil: "Når fagfolk er uenige, er faget usikkert på alt.", rett: "Uenighet gjelder som regel en avgrenset del: hvor stor en virkning er, eller hvordan et tall skal tolkes. Det som er godt etablert, er sjelden det det strides om. Les hva uenigheten faktisk gjelder." },
    { tenk: "Hvorfor står det i naturmangfoldloven § 8 at kunnskap fra generasjoners bruk av naturen skal vektlegges?", svar: "Fordi slik kunnskap dekker noe forskning sjelden kan: lange tidsrekker, detaljert lokalkunnskap og observasjoner gjort hver dag gjennom hele året. En reineier eller en fjellbonde har sett det samme området i tiår. I tillegg har Norge folkerettslige forpliktelser overfor samene som urfolk, og loven nevner samisk bruk uttrykkelig." },
    { eks: "Et tiltak kan skade en bestand, men ingen vet hvor mye. Hvordan skal § 9 brukes?", navn: "Å bruke paragrafen", los: ["**Trinn 1:** Finnes det tilstrekkelig kunnskap? Hvis ja, gjelder § 8, og man bygger på den.", "**Trinn 2:** Hvis ikke: Hva er verste rimelige utfall?", "**Trinn 3:** Er skaden mulig vesentlig? Da skal man ta sikte på å unngå den.", "**Trinn 4:** Er skaden mulig alvorlig eller irreversibel? Da kan ikke manglende kunnskap brukes som grunn til å utsette tiltak.", "**Merk retningen:** Paragrafen kan tilsi at man lar være å bygge, og den kan tilsi at man griper inn raskt. Mangel på kunnskap er ikke alene en grunn til å vente.", "**Og merk begrensningen:** Den sier ikke hvor mye som skal ofres. Den sier hvordan usikkerhet skal behandles."] }
  ], oppg: [
    { grad: 1, sp: "Nevn fire verktøy i naturforvaltningen, og gi et eksempel på hvert.", svar: "Vern (nasjonalpark, naturreservat), regler (jakt- og fiskekvoter, hogstregler), skjøtsel (slått av slåttemark, fjerning av fremmede arter) og restaurering (fylle igjen grøfter i myr)." },
    { grad: 2, sp: "Hva sier naturmangfoldloven § 10, og hvorfor er den viktig for et område med mange små inngrep?", svar: "Den sier at en påvirkning av et økosystem skal vurderes ut fra den samlede belastningen økosystemet er eller vil bli utsatt for.\nDen er viktig fordi hvert enkelt inngrep kan være lite nok til å framstå som ubetydelig. Vurderes de ett for ett, blir summen aldri vurdert, og området kan bygges ned bit for bit uten at noen beslutning alene var avgjørende." },
    { grad: 3, sp: "Forklar føre-var-prinsippet med egne ord, og gi ett eksempel der det tilsier å la være å gjøre noe, og ett der det tilsier å gripe inn.", svar: "Føre-var-prinsippet sier at når man ikke vet nok om virkningene av en beslutning, skal man ta sikte på å unngå mulig vesentlig skade. Og hvis skaden kan bli alvorlig eller ugjenkallelig, kan ikke manglende kunnskap brukes som begrunnelse for å la være å handle.\nEksempel 1 (la være): En ny vei skal legges gjennom et område der man ikke vet om en sjelden art finnes. Da bør veien utsettes eller flyttes til kunnskapen er bedre.\nEksempel 2 (gripe inn): En alvorlig smittsom dyresykdom påvises, og man vet ikke hvor utbredt den er. Da kan tiltak settes i verk raskt, nettopp fordi man ikke vet nok, og fordi skaden kan bli ugjenkallelig." },
    { grad: 4, sp: "En kommune skriver: «Tiltaket berører bare 0,01 % av villreinområdet og har derfor ubetydelig virkning.» Vurder argumentet faglig.", svar: "Argumentet forutsetter at virkningen er proporsjonal med arealet. Det er den sjelden.\nFor det første bruker rein området ulikt. Trekkveier og vinterbeite har langt større betydning enn arealet tilsier, og et lite inngrep på feil sted kan stenge tilgangen til store områder.\nFor det andre virker inngrep lenger enn de dekker. Rein unnviker menneskelig aktivitet over avstander på kilometer, og et hyttefelt fører med seg stier, løyper og ferdsel hele året.\nFor det tredje krever naturmangfoldloven § 10 at den samlede belastningen vurderes. Et argument som ser på dette tiltaket alene, oppfyller ikke lovens krav.\nArgumentet er derfor ikke faglig holdbart slik det står. Det kunne blitt holdbart hvis det ble vist at tiltaket ligger utenfor funksjonsområder, at unnvikelsessonen ikke berører dem, og at den samlede belastningen er vurdert." },
    { grad: 5, sp: "Velg en reell interessekonflikt i norsk natur. Gjør rede for hva biologien sier, hva loven krever, og hvilke syn som finnes. Still hvert syn i sin beste form, og gjør til slutt rede for hva du selv mener og hvorfor.", svar: "Eksempel: vindkraft i et fjellområde.\nBiologien: Turbiner og veier gir arealtap og oppdeling. Noen fuglearter kolliderer, og rein og annet vilt unnviker anleggsområder, særlig i anleggsfasen. Virkningene varierer mye med plassering, og kunnskapen om langtidsvirkninger er begrenset.\nLoven: § 8 krever kunnskapsgrunnlag, inkludert erfaringsbasert kunnskap der den finnes. § 9 gjelder fordi virkningene er usikre. § 10 krever at den samlede belastningen i området vurderes, også sammen med eksisterende hytter, veier og kraftlinjer. § 11 legger kostnadene ved avbøtende tiltak på utbyggeren.\nSyn i beste form: Utbygger og kommune peker på fornybar kraft, inntekter og arbeidsplasser i en bygd med fraflytting, og på at klimaendringene også truer naturmangfoldet. Reindrifta og naturvernet peker på at beiteland og trekkveier er en begrenset ressurs som ikke kan erstattes, og at tapet er varig mens kraftverket har en levetid. Lokale beboere kan være delt, og hensynet til dem som bruker området, veier tungt.\nEgen vurdering (eksempel): Jeg mener utbygging bør unngås der trekkveiene er intakte, og der villreinområdet alt har dårlig kvalitet etter kvalitetsnormen, og heller legges til områder som allerede er bygd ned. Begrunnelsen er at kraftbehovet kan dekkes flere steder, mens et sammenhengende fjellområde ikke kan gjenskapes. Jeg erkjenner at dette flytter en kostnad over på andre, og at det ikke er et nøytralt faglig svar, men en prioritering." }
  ] },

  { navn: "Test deg selv", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Er dette et spørsmål om **hva som skjer** (biologi), om **hva som kreves** (lov), eller om **hva vi vil** (politikk)?`,
    { tab: [["Ser du …", "tenk på …"], ["ni av ti truede arter", "arealendringer"], ["et lite inngrep i et stort område", "samlet belastning, § 10"], ["vi vet ikke nok", "§ 9, føre var"], ["ingen steder å flytte oppover", "fjellarter og klima"], ["arten er bare fåtallig", "ikke nødvendigvis i nedgang"]] },
    `### Naturens egenverdi

Mange begrunnelser for å ta vare på naturen handler om nytte: Vi trenger pollinering, vi trenger beite, vi trenger karbonlagring, vi trenger stoffene vi finner i naturen.

Formålsparagrafen i naturmangfoldloven, § 1, har med mer enn nytten. Den sier at naturen med dens mangfold og økologiske prosesser skal «tas vare på ved bærekraftig bruk og vern, også slik at den gir grunnlag for menneskenes virksomhet, kultur, helse og trivsel, nå og i fremtiden, også som grunnlag for samisk kultur». Legg merke til «også»: Naturen skal tas vare på, og i tillegg skal den gi grunnlag for oss.

Egenverdi er en annen type påstand enn nytte. Den sier at en art har verdi selv om den aldri blir til nytte for noen. Den kan ikke bevises med målinger, og den kan ikke motbevises heller. Den er et standpunkt, ikke et forskningsresultat. Ordet står ikke i formålsparagrafen. Men læreplanen i biologi sier at faget skal gi «forståelse av egenverdien til naturen og artene», og FN-konvensjonen om biologisk mangfold fra 1992, som Norge har sluttet seg til, nevner den i den aller første linjen sin. Et motargument er at verdier er noe mennesker gir, så uten mennesker finnes det ingen til å verdsette.

Du trenger ikke være enig for å forstå den. Men hvis du skal argumentere i en slik sak, bør du vite forskjellen mellom et argument om nytte og et argument om verdi, og ikke blande dem sammen.

### Hva «bærekraftig» betyr i praksis

Ordet brukes så ofte at det nesten har sluttet å bety noe. I biologien har det likevel et ganske presist innhold når det gjelder høsting: Ta ikke mer enn det som vokser til.

En bestand har en tilvekst hvert år: de som kommer til, minus de som dør av andre grunner. Høster man mindre enn tilveksten, vokser bestanden. Høster man like mye, holder den seg. Høster man mer, synker den, og da synker som regel også tilveksten året etter, siden det er færre individer til å formere seg.

Det siste er den farlige delen. Et uttak som var bærekraftig i fjor, kan være for stort i år, fordi grunnlaget har endret seg. Norsk vårgytende sild ble nesten utryddet av overfiske på 1960-tallet, og det tok tiår med strenge regler før bestanden tok seg opp igjen.

Derfor bygger kvoter på målinger av bestanden, ikke på hva som ble tatt i fjor.

For villrein er regnestykket mer sammensatt enn antall dyr. Et område kan ha nok dyr og likevel ha dårlig kvalitet, fordi kalvetilgangen er lav, fordi lavbeitene er nedslitte, eller fordi trekkveiene er brutt. Derfor måler kvalitetsnormen tre delnormer, og ikke bare bestandsstørrelsen.

### Tilbake til fjellet

Vi har nå alle delene.

**Fra kapittel 1:** at en prøve som er negativ, ikke er det samme som et friskt dyr, og at et utvalg må være representativt for å si noe om helheten.

**Fra kapittel 2 og 3:** hva et prion er, hvorfor det er så stabilt, og hvorfor arter som ligner på hverandre, kan dele de samme sykdommene.

**Fra kapittel 4 til 7:** hvorfor et smittet dyr ser friskt ut i årevis, og hvorfor det som til slutt går galt, går galt i nervesystemet.

**Fra kapittel 8:** hvorfor ingen av de vanlige verktøyene virker mot et prion.

**Fra dette kapitlet:** at avgjørelsen uansett må tas av noen, og at loven sier hvordan usikkerhet skal behandles.

Det som gjenstår, er hva som faktisk ble gjort, og hvordan det gikk. Det står i kapittel 10.

### Den siste tavla`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Smitten er i bestanden.", "Hvor mange dyr er smittet?", "Skal det gjøres noe stort, eller lite?"], ["Prionet holder seg i miljøet.", "Hvor lenge?", "Hvor lenge må et tiltak vare?"], ["Loven krever føre var.", "Hva er «mulig vesentlig skade» her?", "Hvem skal bestemme?"]], t: "Tavla slik den så ut da avgjørelsen skulle tas." },
    `Hver kolonne er forskjellig. Den første er fakta, og den kan kontrolleres. Den andre er usikkerhet, og den kan beskrives. Den tredje er valg, og den kan begrunnes, men ikke bevises.

Å kunne skille mellom de tre er kanskje det mest nyttige du tar med deg fra dette faget.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på biologisk mangfold på artsnivå og på gennivå?", svar: "På artsnivå er det antallet ulike arter og hvordan de er fordelt. På gennivå er det variasjonen mellom individene innen én art, altså hvor mange ulike varianter av genene som finnes i bestanden." },
    { grad: 2, sp: "Et villreinområde har fått rød farge i kvalitetsnormen. Hva betyr det, og hva er den vanligste årsaken?", svar: "Rødt betyr dårlig kvalitet. Området er vurdert etter tre delnormer: bestandsforhold, lavbeite, og leveområder og menneskelig påvirkning, og den dårligste av dem avgjør.\nDen vanligste årsaken er leveområdene, og særlig at trekkveiene er dårlige eller brutt av inngrep og ferdsel." },
    { grad: 3, sp: "Forklar hvorfor en biolog kan si hva som vil skje hvis et tiltak gjennomføres, men ikke avgjøre om tiltaket bør gjennomføres.", svar: "Biologi kan beskrive virkninger: hvor mange dyr som berøres, hvor stor en unnvikelsessone blir, hvor lang tid et beite bruker på å komme tilbake. Dette kan undersøkes, måles og etterprøves.\nOm tiltaket bør gjennomføres, avhenger i tillegg av hvor mye man vektlegger arbeidsplasser, lokalsamfunn, friluftsliv, økonomi og naturens verdi i seg selv. Slike avveininger kan ikke måles, og de har ikke ett riktig svar.\nEn fagperson kan gi råd og si hva hen selv mener, men da bør det sies tydelig at det er en vurdering og ikke et faglig resultat. Blandes de to, svekkes tilliten til begge deler." },
    { grad: 4, sp: "Hvorfor er det vanskeligere å verne skog enn fjell i Norge, og hva betyr det for de truede artene?", svar: "I høyfjellet er det færre som konkurrerer om arealet. Det finnes interesser der også, som beite, reindrift, vannkraft og hytter, men lite skogbruk, jordbruk og bebyggelse. Mye av høyfjellet eies dessuten av staten. Omtrent 35 prosent av arealet over 900 meter var vernet i 2010.\nSkogen er en ressurs med stor verdi, og den er i hovedsak i privat eie. Eieren skal ha erstatning, så vern koster penger, og skogen gir arbeid og råstoff som andre trenger. Bare omkring 5,6 prosent av skogen er vernet.\nDette er et problem fordi de truede artene ikke er jevnt fordelt. Arealendringer knyttet til skogbruk påvirker 1132 truede arter, altså 41 prosent av alle truede arter i Norge. Mange av dem er avhengige av gammel skog og død ved.\nDet samlede vernetallet på 17,8 prosent sier derfor lite alene. Det avgjørende er hva som vernes, ikke bare hvor mye." },
    { grad: 5, sp: "En kommune skal avgjøre en sak der kunnskapen er mangelfull og konsekvensene kan være alvorlige. Beskriv hvilke skritt de bør gå gjennom, med henvisning til naturmangfoldloven, og hva de bør skrive ned underveis.", svar: "Eksempel på framgangsmåte:\n1. Samle kunnskap (§ 8): Hva vet vi om artene, naturtypene og tilstanden i området? Her hører også erfaringsbasert kunnskap hjemme, blant annet fra lokale brukere og fra samisk bruk der det er aktuelt. Skriv ned hvilke kilder som er brukt.\n2. Beskriv usikkerheten: Hva vet vi ikke, og hvor stor betydning kan det ha? Dette er like viktig å skrive ned som det man vet.\n3. Vurder samlet belastning (§ 10): Hva finnes av inngrep i området fra før, og hva er summen?\n4. Vurder alvor og reverserbarhet (§ 9): Kan skaden bli vesentlig? Kan den bli alvorlig eller ugjenkallelig? Hvis ja, kan ikke manglende kunnskap brukes som grunn til å la være å handle.\n5. Vurder alternativer: Finnes en annen plassering, et mindre omfang eller avbøtende tiltak? Kostnadene ved dem ligger hos tiltakshaver (§ 11), og metodene og plasseringen skal være de som gir de beste resultatene samlet (§ 12).\n6. Begrunn valget: Skriv hva som er fakta, hva som er usikkert, og hva som er en politisk prioritering. Da kan avgjørelsen etterprøves senere, også hvis det viser seg at noe av kunnskapsgrunnlaget var feil." }
  ] }
  ],
  samf: flytkort([["kunnskap § 8", "#dbe8f5"], ["usikkerhet § 9", "#fdf0c8"], ["samlet belastning § 10", "#f6dccb"], ["valg", "#dcead4"]], { h: 70, alt: "Kunnskap, usikkerhet, samlet belastning og valg" }),
  sam: [
    "Abiotiske faktorer er ikke-levende, biotiske er levende. Hver art har en toleransekurve og en nisje.",
    "Energien går én vei og tapes i hvert ledd, omkring 90 %. Stoffene går i kretsløp.",
    "Et næringsnett tåler mer enn en kjede. Nøkkelarter betyr mer enn antallet tilsier.",
    "Suksesjon er forutsigbar endring over tid, fra pionerarter mot et mer stabilt samfunn.",
    "Rødlista 2021: 23 405 arter vurdert, 4957 på lista, 2752 truede. Villreinen er nær truet.",
    "Arealendringer påvirker 89,2 % av de truede artene. Klimaendringer er oppgitt for 211 arter, mot 91 i 2015.",
    "Fremmedartslista 2023: 488 arter med høy eller svært høy risiko.",
    "Naturmangfoldloven § 8 krever kunnskap, § 9 er føre-var-prinsippet, og § 10 krever at samlet belastning vurderes.",
    "Kvalitetsnormen for villrein gir grønt, gult eller rødt. 12 av 24 områder har dårlig kvalitet, og årsaken er som regel leveområdet.",
    "Biologien sier hva som skjer. Loven sier hvordan usikkerhet skal behandles. Valget er politisk."
  ] }
]];
}
