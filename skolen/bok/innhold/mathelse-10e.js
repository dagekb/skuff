/* Mat og helse 10, kapittel 5: Mat og klode. Rammen og hjelperne står i mathelse-10.js
   Regnestykkene: en porsjon av gryta har 60 g tørre belgvekster, 262 g grønnsaker og tomat og 100 g potet = 0,12 + 0,29 + 0,05 = 0,46 kg CO2-ekv. Med 125 g storfe i stedet for belgvekstene: 2,96 + 0,34 = 3,3 kg. */
{
const { S, PET, TEGL, OKER, SALV, GRA, PAPIR, LYS, SAND, TRE, BLEKK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kort200, tidsplan, liggende, profil, flyt, linje, ruter, sjekk, kort } = BOKER["mathelse-10"].v;
/* Elvegård sett fra siden: åker, kantsone, elv */
const kantsone = () => fig(640, 250, R(0, 0, 640, 244, "#e4eef1", 8, 0) + P("M0 118L330 132Q392 138 418 176L470 206H560Q600 204 640 186V244H0Z", "#9a7350", 2.2) + P("M448 196Q500 190 612 194L596 214Q520 226 470 212Z", "#7fb3c6", 2) + seri(13, i => strek(`M${14 + i * 24} ${rd(118 + i * 1.05)}q-3 -12 -8 -17M${14 + i * 24} ${rd(118 + i * 1.05)}q2 -13 8 -18M${14 + i * 24} ${rd(118 + i * 1.05)}v-20`, "#5f8f4a", 2.4)) + seri(9, i => { const x = 338 + i * 11, y = 133 + Math.max(0, i - 1) * 5.2; return strek(`M${x} ${rd(y)}v${-(26 + (i % 3) * 9)}`, "#6f8f4f", 2.4) + (i % 2 ? C(x, y - 28 - (i % 3) * 9, 4.5, ["#d9705a", "#e9b43c", "#fff"][i % 3], 1.3) : ""); }) + pil(110, 66, 110, 92, PET) + pil(180, 66, 180, 94, PET) + strek("M24 40q8 -14 22 -8q8 -16 28 -8q18 -6 22 10q14 2 10 14H32q-14 0 -8 -8Z", GRA, 2.2) + TX(168, 46, "regn", { s: 18 }) + strek("M60 146Q240 160 372 164", PET, 3, 'stroke-dasharray="3 8"') + TX(170, 190, "næring følger med vannet", { s: 18, f: "#fff" }) + TX(170, 226, "åker", { s: 18, f: "#fff" }) + TX(388, 84, "kantsone", { s: 19, v: 700 }) + TX(388, 64, "", {}) + TX(546, 178, "elva", { s: 19, v: 700 }), "Snitt gjennom en åker som heller ned mot en elv. Mellom åkeren og elva er det en stripe med høyt gress og blomster som kalles kantsone. Regn drar næring ned mot elva, og kantsonen fanger noe av den", 640);
/* Høykassen: gryte i dyne */
const hoykasse = () => fig(300, 232, R(14, 40, 272, 180, "#c79a62", 6, 2.6) + strek("M14 78H286M14 184H286", "#8a6233", 1.6) + P("M34 210Q22 120 60 84Q92 58 150 60Q210 58 242 84Q278 120 266 210Z", "#dfe7f0", 2.2) + strek("M58 200Q48 134 84 106M242 200Q252 134 216 106M108 78Q150 66 192 78", "#a9b7c6", 2) + R(92, 116, 116, 82, "#6b7780", 10, 2.4) + R(84, 104, 132, 15, "#88949c", 6, 2.2) + R(136, 92, 28, 13, "#55606a", 4, 2) + TX(150, 164, "98 °C", { s: 21, f: "#fff", v: 700 }) + TX(150, 26, "dyne, kasse, lokk", { s: 18 }), "En gryte med lokk pakket inn i en dyne inne i en trekasse", 300);
BOKER["mathelse-10"].mer = [...(BOKER["mathelse-10"].mer || []), () => [

{ navn: "Mat og klode",
  laer: ["regne på klimaavtrykket til et måltid, og vite hva som teller mest", "vurdere mat ut fra jord, vann og natur, ikke bare klima", "forklare hva matsikkerhet er, og hvorfor noen sulter når det finnes nok mat", "planlegge et matlager hjemme og lage mat uten strøm", "vise utregninger så andre kan etterprøve dem"],
  inn: [
    `Onsdag 21. april klokka 10.40 blir det mørkt på kjøkkenet i Samfunnshuset.

Fire gryter står på platene. Kjøleskapet er fullt. Ute på gata har en gravemaskin truffet en kabel, og hele Storgata er uten strøm. Føreren av gravemaskinen ser ut som om han helst vil være et annet sted.

«Ikke åpne kjøleskapet», sier Vilde.

Heisene står. Betalingsterminalene er døde. Butikken stenger, og folk kommer ut på fortauet for å spørre hverandre om de også er uten strøm. Klassen har en gassbrenner, og den virker. De bærer den ut på plassen foran huset, setter på den største gryta og serverer varm suppe til alle som går forbi. Det er 90 personer. Mange av dem har bodd i samme gate i årevis uten å hilse.

14.55 kommer lyset tilbake. Neste dag henger det et kort på døra.`,
    { f: kort200("Heisen sto i fire timer. Jeg gikk 36\ntrinn opp med suppa under armen.\nDen var varm da jeg spiste kveldsmat,\nfor jeg satte gryta i dyna. Spør noen\nover åtti hvordan man gjør det.", "22. april"), t: "Femte beskjed fra 200." },
    `«Trettiseks», sier Eskil og finner fram lappen sin. Amina ser på den en stund. «Hva er det der?» spør hun. «Ingenting», sier Eskil.

Strømbruddet gjør noe med planene. Gryta skal lages av ting som finnes, som holder seg, og som ikke krever for mye av kloden. Det er tre krav, og de trekker ikke alltid i samme retning.`
  ],
  del: [

/* ---------- 5A ---------- */
{ navn: "Klimaavtrykket av mat", ferd: ["mh10-klimaavtrykk"], km: "KM13640", antall: [1, 2, 1, 1, 1],
  inn: [
    `«Kan vi skrive at gryta er klimavennlig?» spør Tobias.

«Sammenlignet med hva?» sier Amina. Hun har lest kapittel 4.

**Klimaavtrykket** til en matvare er alle klimagassene den har gitt fra jord til bord. Metan fra kyr og sauer og lystgass fra gjødsel varmer mer per kilo enn CO₂. Derfor regnes alt om til samme mål: kilo **CO₂-ekvivalenter**.

Tallene under er anslag for mat i norsk kosthold, regnet ut av forskere i 2021.`,
    { f: liggende([["lam", 33.9, TEGL], ["storfekjøtt", 23.7, TEGL], ["ost", 16.5, OKER], ["laks", 8.2, PET], ["svin", 6.4, TEGL], ["kylling", 5.5, TEGL], ["egg", 4.3, OKER], ["hvit fisk", 2.9, PET], ["bønner og linser", 2, SALV], ["korn og brød", 1.9, SALV], ["grønnsaker", 1.1, SALV], ["poteter", .5, SALV]], { b: 620, L: 170, alt: "Kilo CO₂-ekvivalenter per kilo mat: lam 33,9, storfekjøtt 23,7, ost 16,5, laks 8,2, svin 6,4, kylling 5,5, egg 4,3, hvit fisk 2,9, bønner og linser 2,0, korn og brød 1,9, grønnsaker 1,1, poteter 0,5" }), t: "Kilo CO₂-ekvivalenter per kilo mat. Kilde: CICERO 2021. Tallet for poteter er et verdenssnitt." },
    { eks: "I én porsjon av gryta er det 60 g tørre linser og erter, omtrent 260 g grønnsaker og tomat, og 100 g potet. Tenk deg at belgvekstene byttes med 125 g storfekjøtt. Hva blir avtrykket av hver, og hva betyr det for 200 slike porsjoner?", navn: "To gryter, samme bord", los: ["Grønnsaker: $0{,}26 \\cdot 1{,}1 \\approx 0{,}29$ kg. Potet: $0{,}1 \\cdot 0{,}5 = 0{,}05$ kg. Det blir 0,34 kg i begge grytene.", "Linser og erter: $0{,}06 \\cdot 2{,}0 = 0{,}12$ kg. Hele porsjonen: $0{,}34 + 0{,}12 = 0{,}46$ kg.", "Storfe: $0{,}125 \\cdot 23{,}7 \\approx 2{,}96$ kg. Hele porsjonen: $0{,}34 + 2{,}96 = 3{,}3$ kg.", "For 200 porsjoner: $200 \\cdot 0{,}46 = 92$ kg mot $200 \\cdot 3{,}3 = 660$ kg. Kjøttgryta har omtrent sju ganger så høyt avtrykk."] },
    `Nå kan Tobias skrive noe som er sant: *Gryta har omtrent en sjudel av klimaavtrykket til samme gryte med storfekjøtt.* Det er lengre enn «klimavennlig», men det kan sjekkes.

### Og reisen?
Mange tror at reisen betyr mest. Det kommer an på hva maten reiser med.`,
    { tab: [["Frakt", "Gram CO₂ per tonn og km"], ["skip", "10"], ["tog", "50"], ["lastebil", "200"], ["fly", "1130"]], t: "Fly slipper ut over hundre ganger mer enn skip for samme frakt." },
    { eks: "Klassen trenger 5,76 kg gule erter. De kan komme 7000 km med skip fra Canada eller 300 km med lastebil fra Østlandet. Hvor mye slipper hver frakt ut?", navn: "Erter over havet", los: ["5,76 kg er 0,00576 tonn.", "Skip: $0{,}00576 \\cdot 7000 \\cdot 10 \\approx 403$ g.", "Lastebil: $0{,}00576 \\cdot 300 \\cdot 200 \\approx 346$ g.", "Forskjellen er så liten at den ikke kan avgjøre noe. Selve dyrkingen gir omtrent $5{,}76 \\cdot 2 = 11{,}5$ kg, altså rundt tretti ganger så mye som reisen."] },
    `Så hvorfor velger klassen norske erter? Ikke på grunn av reisen. De vil støtte bønder som dyrker mat til mennesker, og de vil ha noe som finnes her hvis grensene skulle stenge. Det er gode grunner. De skal bare ikke hete klima.

Mat som *flys* inn, er noe annet. Det gjelder mest ferske bær, asparges og grønne bønner utenom sesongen. Heldigvis er det lite av den.

### Per kilo hva da?
En kilo salat metter ikke som en kilo linser. Regner vi per 100 gram protein, endrer tallene seg, men rekkefølgen er stort sett den samme.`,
    { tab: [["Matvare", "Per kg mat", "Protein per kg", "Per 100 g protein"], ["storfekjøtt", "23,7 kg", "210 g", "11,3 kg"], ["kylling", "5,5 kg", "220 g", "2,5 kg"], ["tørre linser", "2,0 kg", "240 g", "0,8 kg"]], t: "Den som viser tall, har alltid valgt en enhet. Spør hvilken." },
    `### Hvorfor tallene er ulike
En mye brukt verdensoversikt fra 2018 sier 99,5 kg per kilo storfekjøtt. De norske tallene sier 23,7. Ingen av dem tar feil. I verdenstallet er det regnet med avskoging, og dyrene er alet opp bare for kjøttet. Mye norsk storfekjøtt kommer fra **melkekyr**, der melka deler på utslippet. Derfor kan du ikke ta ett tall herfra og ett derfra og sammenligne dem.

### Flere hensyn på en gang
Her er vanlige argumenter i en debatt som ikke har noe enkelt svar.`,
    { tab: [["Taler for mindre rødt kjøtt", "Taler for å beholde beitedyr"], ["høyt utslipp av metan", "gress vokser der korn ikke gjør det"], ["høyst 350 g i uka er rådet for helsa", "kjøtt gir jern og B12"], ["mer mat fra samme jord", "beite holder landskapet åpent"], ["billigere middager", "arbeid i hele landet"]], t: "Hvor mye som er riktig, er det lov å være uenig om. Tallene er de samme for alle." },
    { regel: "Vil du senke avtrykket av det du spiser, betyr dette mest, omtrent i denne rekkefølgen:\n1. **Hva** du velger. Mindre rødt kjøtt og ost, mer belgvekster, korn og grønt.\n2. **At du spiser det opp.** I Norge ble det kastet 73 kg spiselig mat per person i 2024, og 35 av dem hjemme.\n3. **At det ikke er fløyet.**\n4. Emballasje og hvor kortreist maten er, betyr for de fleste varer mindre.", navn: "Størst først" },
    `Du trenger ikke velge alt eller ingenting. Bytter du halve kjøttdeigen i kjøttkakene, faller avtrykket nesten til det halve, og kakene blir saftigere.`,
    { f: liggende([["500 g kjøttdeig", 11.9, TEGL], ["halvt om halvt", 6.4, OKER], ["480 g linser", 1, SALV]], { enhet: " kg", b: 620, L: 180, alt: "Klimaavtrykk av fyllet i kjøttkaker til fire: 500 gram kjøttdeig gir 11,9 kilo, 250 gram kjøttdeig med 240 gram linser gir 6,4 kilo, og bare linser gir 1 kilo" }), t: "Farsen til fire personer, i kilo CO₂-ekvivalenter. Det første byttet gir mest." },
    { snakk: "Kantina på skolen vil ha én dag i uka uten kjøtt. Noen elever kaller det tvang, andre kaller det en selvfølge. Finnes det en måte å senke avtrykket på som begge kan leve med? Bruk figuren." },
    kort({ tittel: "Kjøttkaker som rekker lenger", porsjoner: 4, tid: "50 min", bilde: F.rett("kjottkaker", { b: 170 }), ting: [[250, "g", "kjøttdeig av storfe"], [1, "boks", "brune linser (ca. 240 g uten lake)"], [1, "stk.", "løk, revet"], [2, "ss", "potetmel"], [1, "dl", "kaldt vann"], [1, "ts", "salt"], [0.5, "ts", "pepper"], [0.25, "ts", "malt ingefær"], [1, "ss", "rapsolje"], "Saus", [2, "ss", "rapsolje"], [3, "ss", "hvetemel"], [6, "dl", "buljong"], [1, "ts", "soyasaus"]], utstyr: ["bolle", "gaffel", "stekepanne", "kasserolle", "steketermometer"], steg: ["Hell av linsene, og mos dem grovt med en gaffel. Noen hele linser er fint.", "Bland kjøttdeig og salt til deigen blir seig. Da binder den. Rør inn linser, løk, potetmel, krydder og vann.", "Form 12 kaker med våte hender. Vask hendene etterpå.", "Brun kakene i olje på begge sider, 2 minutter på hver. De skal ikke være ferdige ennå.", "Saus: Rør olje og mel i kasserollen på middels varme til det er nøttebrunt. Spe med buljong, litt om gangen, og visp.", "Legg kakene i sausen, og la dem trekke i 10 minutter. Mål: 75 °C i midten.", "Smak til med soyasaus. Server med poteter, kålrot og tyttebær."] }),
    sjekk("Kjøttkakene", "termometeret viser 75 °C, og de er faste når du trykker på dem.", "finhakket, stekt sopp eller revet gulrot i stedet for linser. Glutenfritt: jevn med 2 ss maisstivelse i kaldt vann, og sjekk buljong og soyasaus.", "*De faller fra hverandre:* deigen ble ikke rørt seig med salt, eller linsene var for våte. *Klumper i sausen:* sil den.")
  ],
  oppg: [
    { grad: 1, sp: "Regn ut avtrykket: a) 200 g kylling b) 150 g laks c) 400 g poteter.", svar: "a) $0{,}2 \\cdot 5{,}5 = 1{,}1$ kg b) $0{,}15 \\cdot 8{,}2 = 1{,}23$ kg c) $0{,}4 \\cdot 0{,}5 = 0{,}2$ kg" },
    { grad: 2, sp: "Hvor mye slipper frakten ut når 1 kg bær flys 9000 km? Hvor mye hvis de går med skip?", svar: "1 kg er 0,001 tonn. Fly: $0{,}001 \\cdot 9000 \\cdot 1130 = 10\\,170$ g, altså omtrent 10 kg. Skip: $0{,}001 \\cdot 9000 \\cdot 10 = 90$ g." },
    { grad: 2, sp: "Hvorfor regnes metan og lystgass om til CO₂-ekvivalenter?", svar: "Gassene varmer ulikt per kilo. Når alt regnes om til samme mål, kan utslippene legges sammen og sammenlignes." },
    { grad: 3, sp: "En lasagne har 400 g storfekjøttdeig og 200 g ost. Du bytter halve kjøttdeigen med linser. Hvor mange prosent faller avtrykket fra kjøtt, linser og ost til sammen?", svar: "Før: $0{,}4 \\cdot 23{,}7 + 0{,}2 \\cdot 16{,}5 = 9{,}48 + 3{,}3 = 12{,}78$ kg. Etter: $0{,}2 \\cdot 23{,}7 + 0{,}2 \\cdot 2 + 3{,}3 = 4{,}74 + 0{,}4 + 3{,}3 = 8{,}44$ kg. Nedgang: $\\frac{4{,}34}{12{,}78} \\approx 34\\,\\%$." },
    { grad: 4, sp: "En avis skriver: «Storfekjøtt gir 99,5 kg, men linser fra Norge bare 2,0 kg.» Hva er problemet med å sammenligne slik, og hvordan ville du gjort det?", svar: "Tallene kommer fra to ulike undersøkelser. 99,5 er et verdenssnitt for storfe alet opp bare for kjøttet, med avskoging. 2,0 er fra norsk kosthold. Man må bruke samme kilde for begge: 23,7 mot 2,0. Forskjellen er fortsatt stor, omtrent tolv ganger, men ikke femti." },
    { grad: 5, sp: "Skolen din skal ha en temauke der avtrykket fra kantina skal ned med 30 %. Lag en plan med tre tiltak, regn på minst ett av dem, og forklar hvilke innvendinger du venter, og hva du svarer.", svar: "Et godt svar velger de store tiltakene først, for eksempel halv og halv i kjøttretter, mindre svinn og bytte av noe ost. Regnestykket har mengder, enheter og samme datasett. Innvendinger kan være smak, pris og friheten til å velge. Svaret tar dem på alvor, for eksempel med blindtest og valgfri storfeburger én dag." }
  ] },

/* ---------- 5B ---------- */
{ navn: "Jord, vann og natur", ferd: ["mh10-miljo"], km: "KM13640", antall: [1, 1, 2, 1, 2],
  inn: [
    `Tolv kilometer fra Storgata ligger Elvegård. Det er der gulrøttene uten tegning av hund kommer fra. Bonden heter Jorunn. Hun tar imot Eskil og Dawid med to spader og peker på et jorde.

«Se på kanten», sier hun.

Mellom åkeren og elva er det en stripe på ti meter der det vokser gress, tistler og blomster. Den ser ut som noe hun har glemt.`,
    { f: kantsone(), t: "Kantsonen fanger jord og gjødsel før de når elva, og den er hjem for humler." },
    `«Den koster meg noen tusen kroner i året», sier Jorunn. «Men uten den havner jorda mi i elva. Og hvem skal bestøve kløveren?»

**Miljø er mer enn klima.** To gårder kan ha like store utslipp og lage like mye mat, mens den ene ødelegger et vassdrag og den andre har humler i hver grøftekant. Det er minst fire ting å se på.

### Jord
Halvparten av landet mennesker kan bo på, brukes til å lage mat. Omtrent tre firedeler av det går til husdyr og fôr. Det gir 18 % av kaloriene og 37 % av proteinet vi spiser. Mye av dette er beite som ikke kan dyrkes. Men en del er jord som kunne gitt mat rett til oss.

**Norge er annerledes.** Bare omtrent 3 % av landet er jordbruksareal, og omkring en tredel av det egner seg til korn vi kan bake med. Gress vokser derimot nesten overalt. Derfor er sau og ku en måte å bruke fjellet på. Og derfor er det alvorlig når god matjord blir bygd ned til veier og parkeringsplasser. Det tok naturen tusenvis av år å lage den.`,
    { f: fig(600, 150, seri(100, i => R(8 + (i % 25) * 23.4, 8 + Math.floor(i / 25) * 23.4, 20, 20, i === 36 ? OKER : i === 37 || i === 38 ? SALV : "#dfe3e0", 2, 1.1)) + R(8, 116, 20, 20, OKER, 2, 1.1) + TX(36, 132, "matkorn", { s: 18, a: "start" }) + R(150, 116, 20, 20, SALV, 2, 1.1) + TX(178, 132, "annet jordbruk", { s: 18, a: "start" }) + R(340, 116, 20, 20, "#dfe3e0", 2, 1.1) + TX(368, 132, "alt det andre", { s: 18, a: "start" }), "Hundre ruter som viser Norge. Én rute kan brukes til matkorn, to er annet jordbruk, og 97 er fjell, skog, vann, byer og alt annet", 600), t: "Norge som hundre ruter. Tre er jordbruk, og på én av dem kan det vokse matkorn." },
    `### Vann
**Vannavtrykket** er alt vannet som trengs for å lage maten. Det meste er regn. En kilo storfekjøtt trenger rundt 15 400 liter i verdenssnitt, og en kilo poteter 400. Problemet er ikke tallet alene, men *hvor* vannet tas. I Norge regner det av seg selv. Et sted der grunnvannet synker, kan en liten mengde være for mye. 70 % av ferskvannet mennesker tar ut av elver, innsjøer og grunn, går til jordbruk.`,
    { eks: "Per kilo trenger belgvekster 4000 liter vann, grønnsaker 300, poteter 400 og storfekjøtt 15 415. Hvor mye vann er det bak en porsjon av gryta (60 g belgvekster, 260 g grønnsaker, 100 g potet)? Hva hvis belgvekstene byttes med 125 g storfekjøtt?", navn: "Vannet i gryta", los: ["Gryta: $0{,}06 \\cdot 4000 + 0{,}26 \\cdot 300 + 0{,}1 \\cdot 400 = 240 + 78 + 40 = 358$ liter.", "Med storfe: $0{,}125 \\cdot 15\\,415 + 78 + 40 \\approx 1927 + 118 = 2045$ liter.", "Et badekar rommer omtrent 150 liter. Det er litt over 2 badekar mot nesten 14.", "Men husk: Er kua norsk og går ute, er nesten alt sammen regn som ville falt på fjellet uansett."] },
    `### Gjødsel på avveie
Planter trenger næring, så gjødsel er nødvendig for å få nok mat. Blir det for mye, eller regner det mye rett etterpå, havner noe i bekker og fjorder.`,
    { f: flyt([["næring renner\nut i vannet", LYS], ["algene vokser\nfort", "#dbe8cf"], ["algene dør,\nbakterier spiser", SAND], ["oksygenet\ntar slutt", "#f3d9cc"]], { h: 84, s: 17 }), t: "Overgjødsling. Fisken dør ikke av gjødselen, men av mangel på oksygen." },
    `Jorunn pløyer om våren og ikke om høsten på jordet mot elva. Da holder planterestene på jorda gjennom vinteren. På ett av jordene dyrker hun erter. Bakterier i røttene deres henter nitrogen fra lufta, så ertene gjødsler jorda gratis. Året etter flytter hun dem, og det går seks til åtte år før de kan komme tilbake til det samme jordet, for sykdommer kan leve lenge i jorda.

### Arter som jobber
Humler, bier og fluer bestøver frukt, bær og mange grønnsaker. Meitemark lufter jorda. Når skog blir til åker og alt blir likt, forsvinner artene som gjør jobben. Den største trusselen mot arter i verden er at levestedene deres blir borte, og jordbruk er den viktigste grunnen til det.`,
    { tab: [["Matvare", "Vinner på", "Taper på"], ["lam på fjellbeite", "gress vi ikke kan spise, åpent landskap", "metan, høyt klimaavtrykk"], ["norske erter", "lavt avtrykk, gjødsler jorda selv", "avlingen er usikker i våte år"], ["økologisk gulrot", "ikke kunstgjødsel", "ofte mindre avling, mer jord per kilo"], ["tomat fra tørre strøk", "sol i stedet for strøm", "vann der det er knapt"], ["oppdrettslaks", "lavere avtrykk enn storfe", "lus, rømming, importert fôr"]], t: "Ingen vinner på alt. Den som sier «best for miljøet», har valgt én kolonne." },
    { regel: "Spør om **fem** ting før du kaller en vare miljøvennlig: Klima? Areal? Vann? Natur? Dyrevelferd?\n\nSi så hvilke du *vet* noe om. Oftest er det to.", navn: "Fem spørsmål" },
    { snakk: "Kommunen vil bygge ny skole på det beste jordet til Jorunn. Den gamle skolen er mørk og for liten. Det andre stedet som er mulig, er en skog med gamle trær og en hule der det bor flaggermus. Hva bør kommunen velge? Hvem bør få være med og bestemme?" },
    `### Mat som ikke blir kastet, trenger ingen jord
Alt som er brukt på mat som kastes, er brukt til ingen nytte: jorda, vannet, gjødselen og arbeidet til Jorunn. I bakeriet ved stasjonen blir det brød til overs hver dag. Klassen får det gratis. Dette er en rett som bare finnes fordi noen ikke ville kaste brød.`,
    kort({ tittel: "Brødsuppe med kål og bønner", porsjoner: 4, tid: "45 min", bilde: F.rett("suppe", { b: 170 }), ting: [[2, "ss", "rapsolje eller olivenolje"], [1, "stk.", "løk"], [2, "stk.", "gulrøtter"], [2, "fedd", "hvitløk"], [300, "g", "hodekål eller grønnkål"], [1, "boks", "hakkede tomater (400 g)"], [1, "boks", "hvite bønner (ca. 240 g uten lake)"], [8, "dl", "vann"], [1, "ts", "tørket timian"], [1.5, "ts", "salt"], [200, "g", "tørt, grovt brød (4–5 skiver)"], [1, "ss", "eddik"]], utstyr: ["stor kasserolle", "kokkekniv", "øse"], steg: ["Hakk løk og gulrot, og fres dem i oljen i 8 minutter uten at de blir brune. Ha i hvitløken det siste minuttet.", "Strimle kålen, også stilken. Vend den inn, og la den falle sammen i 3 minutter.", "Hell i tomat, vann, timian og salt. La suppa småkoke i 15 minutter.", "Mos halvparten av bønnene med en gaffel, og ha alle i gryta. Det gir en tykkere suppe.", "Riv brødet i biter, og rør det inn. La gryta stå på svakeste varme i 10 minutter. Brødet skal løse seg opp og gjøre suppa kremet.", "Smak til med eddik og pepper. Drypp litt olje over hver skål."], tips: "Suppa er bedre dagen etter. I Italia heter den «ribollita», som betyr kokt om igjen." }),
    sjekk("Brødsuppa", "en skje blir nesten stående, og brødet er blitt til suppe.", "bruk det du har av rotgrønnsaker. Glutenfritt: bruk 300 g potet i små biter i stedet for brød, og kok dem med fra trinn 3.", "*Den er blitt til lim:* spe med vann. *Den smaker flatt:* mer eddik, ikke mer salt.")
  ],
  oppg: [
    { grad: 1, sp: "Hva er dette eksempler på: klima, areal, vann eller natur? a) Grunnvannet synker 1 meter i året. b) Et jorde blir parkeringsplass. c) Kyr raper metan. d) Humlene forsvinner.", svar: "a) vann b) areal c) klima d) natur (artsmangfold)" },
    { grad: 2, sp: "Hva gjør kantsonen langs elva? Nevn to ting.", svar: "Den fanger jord og gjødsel før de når elva, og den er levested og matfat for humler og andre insekter. Røttene holder også på elvekanten." },
    { grad: 3, sp: "Regn ut vannet bak 100 g av hver, og sammenlign: kylling (4325 liter per kg) og poteter (400 liter per kg). Hvorfor forteller ikke tallene alene hvilken som er best?", svar: "Kylling: 432,5 liter. Poteter: 40 liter. Tallene sier ikke hvor vannet kommer fra, om det er knapt der, eller hvor mye næring maten gir. Kylling har mye protein, poteter lite." },
    { grad: 3, sp: "Forklar med egne ord hvorfor fisken dør når algene har det bra.", svar: "For mye næring får algene til å vokse. Når de dør, bryter bakterier dem ned. Bakteriene bruker oksygenet i vannet, og da blir det for lite igjen til fisken." },
    { grad: 4, sp: "«Vi burde slutte med kjøtt og dyrke korn på alt jordet i Norge.» Bruk minst to tall fra kapitlet, og forklar hva som taler for og mot.", svar: "For: Kjøtt har høyt avtrykk (storfe 23,7 kg), og jord som brukes til fôr, kan gi mer mat rett til mennesker. Mot: Bare omtrent 3 % av Norge er jordbruksareal, og bare en tredel av det egner seg til matkorn. Resten er gress og beite, og det kan vi bare spise gjennom dyr. En mulig mellomvei er færre dyr, mer beite, og matkorn der det kan vokse." },
    { grad: 5, sp: "Velg to matvarer som kan erstatte hverandre, for eksempel ris og byggryn eller laks og torsk. Vurder dem på alle de fem spørsmålene. Lag en tabell der du skriver «vet», «tror» eller «vet ikke» i hver rute, og skriv en konklusjon som tar hensyn til det du ikke vet.", svar: "Et godt svar bruker samme enhet og samme kilde for begge, og innrømmer hull. Eksempel, ris og bygg: Klima: ris 4,5 kg, korn 1,9 kg (vet, men tallene er fra ulike kilder). Vann: Ris vannes ofte mye (tror), norsk bygg får regn (vet). Areal, natur og dyrevelferd: vet lite. Konklusjon: Bygg ser best ut på klima og vann, men jeg vet ikke nok om naturen der de dyrkes." }
  ] },

/* ---------- 5C ---------- */
{ navn: "Matsikkerhet og beredskap", ferd: ["mh10-beredskap"], km: "KM13640", antall: [1, 1, 2, 1, 1],
  inn: [
    `Hva skjedde egentlig med maten i kjøleskapet da strømmen gikk? Ingenting. Det holdt 4 °C klokka 10.40, ingen åpnet døra, og strømmen var tilbake etter fire timer og et kvarter. Hadde Eskil fått åpne det for å se hvordan det gikk, ville det gått dårligere.`,
    { regel: "- Hold døra **lukket**. Skriv ned når strømmen gikk.\n- Holdt kjøleskapet 4 °C, er maten trygg etter et strømbrudd på inntil **7 timer**. Holdt det 8 °C, er grensen bare 4. (Rådet er fra svenske Livsmedelsverket, 2025.)\n- Varte det lenger: Mål temperaturen, og vurder hver vare for seg. Vær streng med kjøttdeig, fersk fisk og kylling.\n- En full fryser holder seg lenger enn en halvtom. Mat som fortsatt er hard av is, kan fryses igjen. Er den tint, men kjøleskapskald, lager du den samme dag.\n- Ha alltid noen flasker frosset vann i fryseren. De er kjøleelementer først og drikkevann etterpå.", navn: "Når strømmen går" },
    `### Fire søyler
**Matsikkerhet** betyr at alle, hele tiden, har tilgang til nok, trygg og næringsrik mat. Ikke bland det med **mattrygghet**, som handler om at maten ikke gjør oss syke.`,
    { f: F.bilde("matsikkerhet", { navn: true, maks: 600 }), t: "Faller én søyle, hjelper det lite at de andre står." },
    `Verden lager nok mat til alle. Likevel sultet omtrent 645 millioner mennesker i 2025. Det er nesten 8 av 100. Den viktigste årsaken til de verste krisene er krig. Så kommer ekstremvær og økonomi. Og 2,7 milliarder mennesker har ikke råd til et sunt kosthold. Sult handler altså sjelden om at maten *ikke finnes*. Den handler om at folk ikke får tak i den.

### Hva med Norge?
Norge lager mye av maten selv, men ikke av alt.`,
    { f: liggende([["melk", 98, SALV], ["kjøtt", 97, SALV], ["egg", 96, SALV], ["poteter", 77, SALV], ["grønnsaker", 50, OKER], ["matkorn", 30, TEGL], ["frukt og bær", 7, TEGL], ["alt, i energi", 41, PET]], { enhet: " %", b: 620, L: 160, M: 100, alt: "Hvor mye av maten vår som er laget i Norge: melk 98 prosent, kjøtt 97, egg 96, poteter 77, grønnsaker 50, matkorn 30, frukt og bær 7, og alt sammen målt i energi 41" }), t: "Andel av det vi spiser som er laget i Norge, 2024–2025." },
    `**Selvforsyningen** er 41 % av energien vi spiser (2025). Kjøttet og melka er norsk, men en del av fôret til dyrene er importert. Trekker vi fra det, er tallet 36 %. Stortinget har satt som mål at det skal bli 50 % innen 2030.

Hvor mye bør et land lage selv? Handel gir billigere mat, mer variasjon og hjelp når avlingen svikter her. Egen produksjon gir trygghet når grenser stenges eller skip ikke kommer fram, men koster mer. Staten er i gang med å bygge opp et **lager av matkorn**. Finland har hatt det i mange år.`,
    { tenk: "Selvforsyningen av kjøtt er 97 %. Hva skjer med tallet i praksis hvis skipene med fôr slutter å komme?", svar: "Da får vi mindre kjøtt, for dyrene spiser også importert fôr. Dyr som beiter gress, klarer seg best. Kylling og gris spiser mest korn og soya. Tallet 97 % viser hvor dyret er alet opp, ikke hvor maten til dyret kom fra." },
    `### Skapet ditt
Myndighetene ber alle som kan, om å klare seg selv i **én uke**. Da rekker hjelpen fram til dem som ikke kan. Det er ikke å være redd, det er å være ferdig med det.`,
    { f: F.bilde("beredskap", { navn: true, maks: 620 }), t: "Omtrent 20 liter vann til hver, og mat som tåler romtemperatur." },
    { tab: [["Til én person i én uke", "Omtrent"], ["vann", "20 liter"], ["knekkebrød", "2 pakker"], ["havregryn", "1 pose"], ["hermetiske bønner, linser, tomat", "8 bokser"], ["fisk på boks, peanøttsmør, syltetøy", "5–6 stk."], ["tørket frukt, nøtter, kjeks", "3 poser"], ["noe å varme med, og fyrstikker", "1 brenner"]], t: "En liste å begynne med. Bytt ut det du ikke liker, for da blir det ikke spist." },
    `Kjøp litt ekstra av det du allerede spiser, og bruk det eldste først. Da blir ingenting gammelt. Bygg lageret sakte: Kjøper alle ti poser mel på samme dag, blir hylla tom for den som trengte én.

Brenn aldri kull eller engangsgrill inne. Det gir kullos, som ikke lukter og kan drepe. Bruk brennere som er laget for det, med god lufting og avstand til gardinene.

Lageret er også en middag. Denne har klassen laget på en turbrenner, med to liter vann til alt, også oppvasken.`,
    kort({ tittel: "Kikertgryte på én brenner", porsjoner: 4, tid: "20 min", bilde: F.rett("gryterett", { b: 170 }), ting: [[3, "dl", "couscous"], [3, "dl", "vann til couscousen"], [1, "ss", "rapsolje"], [1, "stk.", "løk, eller 2 ss tørket"], [2, "ts", "karri"], [2, "bokser", "kikerter (à ca. 240 g uten lake)"], [1, "boks", "hakkede tomater (400 g)"], [1, "boks", "kokosmelk (4 dl)"], [1, "ts", "salt"], [1, "ss", "eddik eller sitronsaft"], [1, "neve", "rosiner eller tørkede aprikoser"]], utstyr: ["én brenner", "kasserolle", "bolle med lokk eller tallerken over"], steg: ["Kok opp de 3 dl vann. Hell det over couscousen i bollen med en klype salt. Legg på lokk, og pakk bollen inn i et håndkle. Den blir ferdig av seg selv.", "Fres løk og karri i oljen i samme kasserolle i 3 minutter.", "Ha i kikerter, tomat, kokosmelk, salt og rosiner. Kok opp, og la det småkoke i 8 minutter.", "Smak til med eddik. Rør luft i couscousen med en gaffel.", "Spis fra bollen, så blir det mindre å vaske. Vann er dyrt når det ikke kommer fra springen."], tips: "Alt kan stå i skapet i måneder. Brenneren er på i omtrent 15 minutter." }),
    sjekk("Kikertgryta", "gryta bobler, sausen er litt tykk, og couscousen er myk uten å være våt.", "bønner eller linser på boks, peanøttsmør i stedet for kokosmelk (allergen), spinat når du har. Couscous er hvete: Ved cøliaki bruker du ris, som må koke lenger, eller potetmospulver.", "*Couscousen er hard:* hell på 2 ss kokende vann, og vent i fem minutter."),
    `### Gryta i dyna
Etter kortet fra 200 ringer Dawid til tanten til bestefaren sin i Polen. Hun er 91 år. «Selvfølgelig», sier hun. «Hvordan ellers?» Man koker opp gryta, pakker den inn, og går på jobb. Når maten først er varm, trenger den ikke mer energi. Den trenger bare å ikke miste den den har. En kasse med høy, ull eller en dyne gjør jobben, og derfor kalles det **høykasse**.`,
    { rad: [{ f: hoykasse(), t: "Godt lokk, full gryte, tykk dyne." }, { f: linje([["i dyna", PET, [[0, 98], [1, 91], [2, 85], [3, 79], [4, 74]], [2.1, 92]], ["på benken", TEGL, [[0, 98], [1, 70], [2, 52], [3, 40], [4, 33]], [2.2, 58]]], { x0: 0, x1: 4, xs: 1, y0: 0, y1: 100, ys: 20, xt: "timer", yt: "°C", b: 420, h: 280, band: [[8, 60, "#f3d9cc", ""]], alt: "Temperaturen i to gryter med 3 liter suppe. I dyna: 98 grader, så 91, 85, 79 og 74 etter fire timer. På benken: 98, 70, 52, 40 og 33. Området mellom 8 og 60 grader er merket som faresone" }), t: "Tre liter suppe. Rødt felt er faresonen." }], t: "Klassens måling. Tallene avhenger av gryta, mengden og dyna." },
    { gjor: "Kok opp minst 2 liter suppe eller grøt, og la den koke i 10 minutter. Skru av varmen, legg på lokk, pakk gryta i avispapir og en tykk dyne, og la den stå i 3 timer. Mål temperaturen når du pakker opp. Er den **over 60 °C**, kan maten spises med en gang. Er den under, kokes den opp til minst 75 °C før noen smaker. Hvor lenge var plata på? Hvor lenge ville den vært på uten dyna?", navn: "Forsøk: høykasse" },
    `### Naboen er også et lager
Under strømbruddet var det tre ting som virket: en gassbrenner, en stor gryte og at folk snakket sammen. Den siste er lettest å skaffe på forhånd. Hvem i oppgangen kan ikke gå ned trappene? Hvem har vedovn? Hvem er alene?

Eskil mener han vet det. Han legger lappen på bordet. Det er blitt en liste.`,
    { tab: [["Dør", "Hvor", "Kjøkken", "Flyttet inn"], ["A", "nr. 11, 2. etasje, mot gata", "to plater", "1998"], ["B", "nr. 9, 3. etasje, mot gata", "komfyr med ovn", "2003"], ["C", "nr. 13, 1. etasje, mot gata", "to plater", "2009"], ["D", "nr. 11, 3. etasje, mot gata", "to plater", "2006"], ["E", "nr. 11, 3. etasje, mot bakgården", "to plater", "1995"], ["F", "nr. 13, 3. etasje, mot gata", "gasskomfyr med ovn", "2001"], ["G", "nr. 9, 3. etasje, mot gata", "to plater", "2021"], ["H", "nr. 14, 3. etasje, mot gata", "to plater", "1999"]], t: "Eskils liste. Hvert hus har to trapper på til sammen 18 trinn mellom etasjene." },
    `«Jeg har satt strek over dem det ikke kan være», sier han. «Det er bare én igjen. Vi kan gå og ringe på.»

Ingen sier noe på en stund.

«Vi lovte at kortene var anonyme», sier Amina.

«Men hva om det er en som ligger på gulvet?»

«Hen gikk opp trettiseks trinn med ei gryte. Hen har skrevet til oss fem ganger. Det er ikke det samme som åtte aviser i postkassa.» Hun ser på lista. «Du har skrevet opp hvilken komfyr folk har, Eskil.»

Eskil ser på arket. Så river han det i to, og i fire, og kaster det i papiret. «Hva gjør vi da?»

«Vi svarer på kortet», sier Dawid.

De henger svaret på døra: *Takk for tipset om dyna. Det er stol nummer 200 også. Den blir stående.*`,
    { snakk: "Eskil ville hjelpe, og Amina ville holde et løfte. Når er det riktig å bruke opplysninger om naboer uten å spørre? Tenk på brann, sykdom, strømbrudd og nysgjerrighet. Hvordan kunne gata laget en liste over hvem som ønsker hjelp, uten at noen må avsløres?" }
  ],
  oppg: [
    { grad: 1, sp: "Matsikkerhet eller mattrygghet? a) Kyllingen er stekt til 75 °C. b) En familie har ikke råd til grønnsaker. c) Havna er stengt på grunn av krig. d) Melka har stått kaldt hele veien.", svar: "a) mattrygghet b) matsikkerhet c) matsikkerhet d) mattrygghet" },
    { grad: 2, sp: "Fire personer skal ha vann til én uke. Hvor mye trenger de, og hvor mange flasker på 1,5 liter er det?", svar: "$4 \\cdot 20 = 80$ liter. $80 : 1{,}5 \\approx 53{,}3$, altså 54 flasker. Kanner på 10 liter er lettere: 8 stykker." },
    { grad: 3, sp: "Strømmen gikk 15.20 og kom tilbake 21.05. Kjøleskapet holdt 4 °C og var lukket hele tiden. Hva gjør du med a) syltetøy b) melk c) kjøttdeig?", svar: "Det var borte i 5 timer og 45 minutter, altså under sju timer. a) Fint. b) Lukt og smak. c) Mål temperaturen eller kjenn om den fortsatt er kjøleskapskald. Stek den samme dag. Er du i tvil, kaster du den." },
    { grad: 3, sp: "Hvorfor kan 645 millioner mennesker sulte når verden lager nok mat til alle? Bruk minst to av de fire søylene.", svar: "Maten finnes (nok mat), men folk har ikke råd til den eller får ikke tak i den (tilgang). Krig og ekstremvær gjør at det som virket i fjor, ikke virker i år (stabilitet). Uten rent vann og helsehjelp får kroppen heller ikke nytte av maten." },
    { grad: 4, sp: "Lag et beredskapslager for en uke til deg selv med mat du faktisk liker. Skriv mengder, hva du kan lage av det uten strøm, og hvordan du sørger for at det ikke blir gammelt.", svar: "Et godt svar har omtrent 20 liter vann, tre måltider om dagen i sju dager, minst to middager som bare trenger én brenner, noe som kan spises kaldt, og et system: Nytt settes bakerst, eldst brukes først. Det tar hensyn til allergier og kjæledyr." },
    { grad: 5, sp: "Kort 200 har gitt fem opplysninger om seg selv uten å ville fortelle hvem hen er. Finn dem på kortene. Det første står i 1B, og de fire andre står i åpningen av kapittel 2 til 5. Bruk så Eskils liste til å finne ut hvilken dør det må være. Forklar hvilke dører hver opplysning utelukker. Skriv til slutt hva dette viser om opplysninger som virker ufarlige hver for seg.", svar: "1) Hen ser inn på kjøkkenet i nr. 12 fra stua. Det gjør bare de som bor på den andre siden av gata med vindu mot den, så E og H er ute. 2) Hen har to plater og ikke ovn: B og F er ute. 3) Hen flyttet inn mens fiskehandleren var i nr. 4, altså senest i 2012: G er ute. 4) Hen så køen ovenfra: C i 1. etasje er ute. 5) 36 trinn er to ganger 18, altså 3. etasje: A er ute. Igjen står dør D. Det viser at mange små opplysninger til sammen kan peke ut én person, selv om ingen av dem gjør det alene. Derfor holder det ikke å fjerne navnet for at noe skal være anonymt." }
  ] },

/* ---------- 5D ---------- */
{ navn: "Test deg selv: kapittel 5",
  inn: [
    `### Slik viser du det: regne så noen tror på deg
Tall gjør inntrykk. Derfor blir de også mistenkt. En utregning som skal overbevise noen, må de kunne følge. Det er fem ledd, og de fleste som mister poeng, mister dem på det første og det siste.`,
    { tab: [["Ledd", "Eksempel"], ["Si hva du sammenligner", "Kylling og linser til 4, samme mengde protein"], ["Si hva du antar", "Kylling: 5,5 kg per kg. Linser: 2,0 (CICERO 2021)"], ["Regn med enheter", "$0{,}6\\,\\text{kg} \\cdot 5{,}5 = 3{,}3\\,\\text{kg}$"], ["Sjekk størrelsen", "Er det rimelig? Under et kilo mat, noen kilo utslipp. Ja."], ["Si hva det betyr", "Tre ganger så høyt, men lavt mot storfe"]], t: "Fem ledd i en utregning som tåler spørsmål." },
    `Velg antall siffer med omhu. Matdata er anslag. «0,4583 kg» ser nøyaktig ut, men ingen kjenner avtrykket av en gulrot med fire desimaler. Skriv «omtrent 0,5 kg». Og bruk aldri tall fra to ulike kilder i samme sammenligning uten å si fra.

Et godt overslag på forhånd redder deg fra de store feilene. Får du at en taco slipper ut 700 kg, har du glemt et komma, og det skal du se før læreren gjør det.

Slik ser det ut når alle fem leddene er med. Oppgaven var å sammenligne kylling og linser i en gryte til fire:`,
    { les: "Kylling eller linser?", tekst: "Jeg sammenligner klimaavtrykket av kylling og tørre linser når de gir like mye protein. Tallene er fra CICERO 2021.\n\nTil fire bruker jeg 600 g kylling. Den har omtrent 22 g protein per 100 g, altså 132 g. For å få like mye fra linser, som har 24 g per 100 g, trenger jeg 550 g.\n\nKylling: 0,6 · 5,5 = 3,3 kg. Linser: 0,55 · 2,0 = 1,1 kg.\n\nKyllingen har tre ganger så høyt avtrykk. Men 550 g tørre linser blir til mer enn en kilo ferdig mat, og det spiser ikke fire personer. I en vanlig middag ville vi brukt mindre linser og fått mindre protein. Sammenligningen er riktig for protein, men ikke for en vanlig porsjon.", av: "Elevtekst, laget for boka" },
    `De to siste setningene løfter teksten. Eleven regner riktig og ser likevel at regnestykket ikke svarer på alt. Den som finner svakheten i sitt eget tall, er lettere å stole på. Skriv svakheten selv, helst før noen andre gjør det.

### Saken
Skolen skal ha avslutning for 24 elever, og det skal være taco. Tre forslag til fyll er oppe til avstemning:
- **A:** 3 kg storfekjøttdeig.
- **B:** 1,5 kg storfekjøttdeig og 1,5 kg bønner.
- **C:** 3 kg bønner.

Kjøttdeigen koster 130 kr per kilo, og bønnene 40 kr per kilo uten lake. Tallene for klima er 23,7 og 2,0 kg CO₂-ekvivalenter per kilo. Ti elever har smakt på alle tre uten å vite hva som var hva, og gitt poeng fra 1 til 5. Etterpå ble det veid hvor mye som lå igjen på tallerkenene, regnet om til 24 personer.`,
    { tab: [["Forslag", "Smak", "Kastet"], ["A", "4,3", "0,3 kg"], ["B", "4,4", "0,2 kg"], ["C", "3,6", "0,9 kg"]], t: "Smak er snittpoeng fra ti elever. Kastet er anslag for 24." },
    `I klassen er det to som er vegetarianere, én med melkeallergi og én som har skrevet «jeg spiser ikke bønner» med store bokstaver. En elev foreslår å velge C, «fordi klima er viktigst». En annen vil ha A, «fordi det er tradisjon». Ingen av dem har regnet. Avstemningen er i morgen, og du har fått lov til å legge fram tallene først.`
  ],
  oppg: [
    { grad: 1, sp: "Hva koster kjøttet og bønnene i hvert forslag?", svar: "A: $3 \\cdot 130 = 390$ kr. B: $1{,}5 \\cdot 130 + 1{,}5 \\cdot 40 = 195 + 60 = 255$ kr. C: $3 \\cdot 40 = 120$ kr." },
    { grad: 2, sp: "Regn ut klimaavtrykket av fyllet i A, B og C.", svar: "A: $3 \\cdot 23{,}7 = 71{,}1$ kg. B: $1{,}5 \\cdot 23{,}7 + 1{,}5 \\cdot 2 = 35{,}55 + 3 \\approx 38{,}6$ kg. C: $3 \\cdot 2 = 6$ kg." },
    { grad: 3, sp: "Hvor mange prosent lavere er avtrykket for B enn for A? Og prisen?", svar: "Avtrykk: $\\frac{71{,}1 - 38{,}6}{71{,}1} \\approx 46\\,\\%$ lavere. Pris: $\\frac{390 - 255}{390} \\approx 35\\,\\%$ lavere." },
    { grad: 3, sp: "I forslag C ble det kastet mest. Endrer det rekkefølgen når du ser på klima? Vis med tall.", svar: "Nei. Selv om 0,9 kg av 3 kg bønner kastes, er hele avtrykket fortsatt bare 6 kg. Men 30 % av maten er kastet, så flere går sultne, og penger og arbeid er brukt til ingen nytte." },
    { grad: 4, sp: "Lag et fjerde forslag som tar hensyn til vegetarianerne, melkeallergien, den som ikke spiser bønner, og avtrykket. Regn ut pris og avtrykk.", svar: "For eksempel to fyll i hver sin gryte: 1 kg storfekjøttdeig blandet med 1 kg finhakket sopp eller revet gulrot, og 1 kg bønner for seg. Klima: $23{,}7 + 1{,}1 + 2 = 26{,}8$ kg. Pris: 130 kr + sopp eller gulrot + 40 kr. Ost og rømme settes på siden, så den med melkeallergi kan la være, og tilbehøret har egne skjeer." },
    { grad: 4, sp: "«Smakstesten beviser at B er best.» Vurder påstanden. Hva kan dere si om forskjellen mellom 4,3 og 4,4 når ti personer har smakt?", svar: "Forskjellen er 0,1 poeng. Med ti personer betyr det at én person ga ett poeng mer. Det kan være tilfeldig, så dere kan ikke si at B smaker bedre enn A. Dere kan si at B ikke ser ut til å smake dårligere. C lå tydelig lavere, men også der er ti personer få." },
    { grad: 5, sp: "Skriv en anbefaling til skolen på 150–200 ord. Bruk de fem leddene, tallene fra saken og minst ett hensyn som ikke er et tall.", svar: "Et godt svar sier hva som sammenlignes (fyll til 24), oppgir kildene og forutsetningene, viser at B har omtrent 46 % lavere avtrykk og 35 % lavere pris enn A uten tegn til dårligere smak, og at C er lavest, men ga mest svinn. Det nevner at to er vegetarianere, så bønner må stå for seg selv. Konklusjonen kan være B med bønner i egen gryte. Det sier også hva som er usikkert: ti smakere og anslåtte klimatall." }
  ] }
  ],
  sam: ["Hva du spiser, betyr mer for klimaet enn hvor langt det har reist, med mindre det er fløyet.", "Bruk samme kilde og samme enhet når du sammenligner tall. Rund av, for det er anslag.", "Miljø er også areal, vann, natur og dyrevelferd. Få varer vinner på alt.", "Verden har nok mat. Folk sulter fordi de ikke får tak i den, oftest på grunn av krig, vær og fattigdom.", "Norge lager 41 % av maten vi spiser, målt i energi (2025). Fôret er en del av regnestykket.", "Et lager for én uke er 20 liter vann og mat du allerede liker. Bruk det eldste først.", "Lukket kjøleskap, gryte i dyne og naboer som kjenner hverandre er god beredskap.", "Små opplysninger kan til sammen peke ut én person. Et løfte om å være anonym krever mer enn å fjerne navnet."] },
]];
}
