/* Samfunnsfag 5, kapittel 4: Hellas og Roma. Navnene på kartet og MMIV løses her, og Simon forteller. Se samfunn-5.js for rammen. */
{
const V = BOKER["samfunn-5"].v, G = "var(--ink)";
// Potteskår med navnet Themistokles, alle med den samme håndskriften
V.skaar = () => {
  const s = (x, y, v, d, linjer) => `<g transform="translate(${x} ${y})rotate(${v})"><path d="${d}" fill="#c4693a" stroke="#6d3214" stroke-width="2.500"/><path d="${d}" fill="none" stroke="#e59a6c" stroke-width="1" transform="translate(2 2)scale(.97)"/>${linjer.map((l, i) => `<text x="78" y="${44 + i * 26}" font-size="21" font-weight="700" text-anchor="middle" fill="#2c1206" letter-spacing="1">${l}</text>`).join("")}</g>`;
  return F.svg(560, 138, s(12, 14, -4, "M4 12L70 0L152 10L164 62L120 100L30 94L0 58Z", ["ΘΕΜΙΣΘΟ", "ΚΛΕΣ"]) + s(200, 14, 3, "M0 20L52 2L130 0L160 40L150 88L74 104L14 82Z", ["ΘΕΜΙΣΘΟ", "ΚΛΕΣ"]) + s(386, 16, -2, "M10 6L96 0L160 24L156 80L96 102L22 90L0 44Z", ["ΘΕΜΙΣΘΟ", "ΚΛΕΣ"]), { maks: 540, alt: "Tre potteskår med det samme greske navnet risset inn, i samme håndskrift" });
};
// Bokstaven A på reise
V.abc = () => {
  const rute = (i, inni, a, b) => `<rect x="${6 + i * 140}" y="6" width="112" height="98" rx="10" fill="var(--felt)" stroke="var(--strek)" stroke-width="1.800"/><g transform="translate(${62 + i * 140} 55)" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${inni}</g>` + F.tx(62 + i * 140, 124, a, { s: 15 }) + F.tx(62 + i * 140, 142, b, { s: 13.5, v: 500 }) + (i < 3 ? F.linje(121 + i * 140, 55, 142 + i * 140, 55, { b: 4, f: "graa", pil: true }) : "");
  return F.svg(538, 150, rute(0, `<path d="M-20 -10Q0 -16 20 -10L8 28Q0 34 -8 28Z" stroke-width="5"/><path d="M-20 -10Q-34 -14 -34 -32M20 -10Q34 -14 34 -32" stroke-width="5"/><circle cx="-8" cy="2" r="2.500" fill="${G}" stroke-width="2"/><circle cx="8" cy="2" r="2.500" fill="${G}" stroke-width="2"/>`, "Oksehode", "ca. 1800 f.Kr.") + rute(1, `<path d="M26 -22L-28 2L26 24M8 -34V36"/>`, "Fønikisk", "ca. 1000 f.Kr.") + rute(2, `<path d="M-26 32L0 -32L26 32M-17 12H17"/>`, "Gresk", "ca. 500 f.Kr.") + rute(3, `<path d="M-26 32L0 -32L26 32M-17 12H17M-35 32H-17M17 32H35" stroke-width="6"/>`, "Romersk", "ca. 100 e.Kr."), { maks: 520, alt: "Bokstaven A på reise: først et oksehode, så et fønikisk tegn som ligger på siden, så gresk A og til slutt romersk A" });
};
// Akvedukt med vannrenne
V.akvedukt = () => {
  const bue = (x, y, b, h) => `<path d="M${x} ${y + h}V${y + b / 2}a${b / 2} ${b / 2} 0 0 1 ${b} 0V${y + h}Z" fill="#cfe3ee"/>`;
  return F.svg(580, 214, `<rect width="580" height="214" rx="8" fill="#cfe3ee"/><path d="M0 120Q60 60 130 96L130 214H0Z" fill="#8fae6b"/><path d="M0 190Q150 170 300 188T580 178V214H0Z" fill="#a9c084"/><path d="M84 62L480 72V196H84Z" fill="#d8b982" stroke="${G}" stroke-width="2"/>` + Array.from({ length: 9 }, (_, i) => bue(96 + i * 43, 82, 31, 40)).join("") + Array.from({ length: 9 }, (_, i) => bue(96 + i * 43, 136, 31, 62)).join("") + `<path d="M84 128H480" stroke="${G}" stroke-width="1.500"/><path d="M40 56L486 67" stroke="${FARGE.bla}" stroke-width="9"/><path d="M40 50L486 61" stroke="${G}" stroke-width="1.500"/><path d="M486 66q14 4 14 24v60" stroke="${FARGE.bla}" stroke-width="6" fill="none"/><path d="M486 178h76v-46l-38 -20l-38 20z" fill="#c4693a" stroke="${G}" stroke-width="2"/><path d="M516 178v-24h16v24z" fill="#5a3a16"/><circle cx="60" cy="172" r="5" fill="#8a5a3a"/><path d="M55 196l3 -20h5l3 20z" fill="${FARGE.rod}"/>` + F.tx(46, 34, "kilde i fjellet", { s: 15, a: "start", f: "bla" }) + F.tx(300, 42, "renna heller bare litt", { s: 15 }) + F.tx(524, 100, "byen", { s: 15 }), { maks: 540, alt: "En akvedukt: en lang bro med to rader buer. Øverst renner vannet fra en kilde i fjellet ned til byen." });
};
// Romerriket rundt 117: en omtrentlig grense, klippet mot kysten. Provinsene øst for Eufrat ble gitt opp allerede året etter og er ikke med.
V.romerkart = () => {
  const G117 = [[55, -4.5], [55, -1.2], [53, 1.2], [51.6, 2.5], [52.2, 4.3], [51.9, 6], [50.4, 7.5], [49.6, 9], [48.8, 10.6], [48.8, 12.8], [48.2, 16.4], [47.8, 18.6], [46, 18.9], [45, 20.4], [46.2, 21.4], [47.3, 23.2], [46.8, 25.2], [45.6, 26], [45.3, 28.8], [43.4, 29.5], [41.6, 30], [42.4, 34], [41.4, 38], [41.3, 41.6], [39, 40], [37, 38.2], [35.4, 39.6], [33, 37.4], [31, 36.2], [29, 35.4], [27.5, 34.8], [24, 36.2], [23.2, 33], [25, 32], [28, 30.2], [29.6, 29], [30.6, 27], [31, 22], [30, 19.5], [30.4, 16], [31.6, 13], [32.2, 10.4], [33.6, 9], [34.6, 5], [35, 0], [34.2, -4], [33.6, -8], [36, -9.8], [39, -10.5], [44, -10], [45, -3], [48.5, -6.5], [50.5, -6.5], [52.2, -5.6], [53.6, -5]], kart = F.kart("verden", { d: -1, utsnitt: [22.5, -10, 58.5, 42], maks: 560, punkt: [["Roma", 41.9, 12.5, "ink", "h"], ["Aten", 38, 23.7, "ink", "h"], ["Alexandria", 31.2, 29.9, "ink", "h"], ["Vindolanda", 55, -2.4, "ink", "h"]], tekst: [["Middelhavet", 34.6, 19, "bla", 12]], alt: "Kart over Romerriket rundt år 117. Det gikk rundt hele Middelhavet, fra England i nord til Egypt i sør." });
  const land = "SPES FR GB BE NL LU CH DE IT AT HU SI HR BA RS ME XK MK AL GR BG RO TR SY LB IL PS EG LY TN DZ MA JO CY PT ES IQ SA".split(" "), d = [...kart.matchAll(/<path d="([^"]+)" data-k="(\w+)"/g)].filter(m => land.includes(m[2])).map(m => m[1]).join("");
  return kart.replace("</g>", `</g><clipPath id="s5rom"><path d="${d}"/></clipPath><path clip-path="url(#s5rom)" d="M${G117.map(([b, l]) => kartPunkt("verden", b, l).map(rd).join(" ")).join("L")}Z" fill="${FARGE.rod}" fill-opacity=".62"/>`);
};

BOKER["samfunn-5"].mer = [...(BOKER["samfunn-5"].mer || []), () => [
/* ==================== 4 HELLAS OG ROMA ==================== */
{
  navn: "Hellas og Roma",
  laer: ["Fortelle hvordan demokratiet i Aten virket, og hvem som ble holdt utenfor", "Sammenligne hvor mye vanlige folk kunne bestemme i ulike samfunn", "Lese greske bokstaver og romertall", "Fortelle hvordan Romerriket vokste, og hva vi har arvet"],
  inn: [
    `Kartet hadde ett tall i pynten. Kanskje er resten heller ikke bare pynt? Midt i remsa står det tre ord med rare bokstaver: ΣΙΜΟΝ · ΦΡΙΔΑ · ΛΑΡΣ. Og helt til høyre står det MMIV.

    «Det der er gresk,» sier Risten. «Og det siste ser ut som romertall.»

    «Da må vi til Hellas og Roma,» sier Hedda.

    Simon retter bunken med bøker på kateteret. Den var rett fra før.`
  ],
  del: [
  /* ---------- 4A ---------- */
  { navn: "Aten: byen som stemte", ferd: ["sf5-hellas"], km: "KM14695 KM14697", inn: [
    `For 2500 år siden fantes det ikke noe land som het Hellas. Det var hundrevis av små **bystater**, og hver av dem hadde egen hær, egne penger og egne lover. Høye fjell og mange øyer skilte dem fra hverandre. Likevel snakket de gresk alle sammen, trodde på de samme gudene og møttes til idrettsleker i **Olympia**.`,
    { tab: [["", "Aten", "Sparta"], ["Hvem styrte?", "Borgerne stemte over sakene.", "To konger, et råd av gamle menn og en forsamling."], ["Skole", "Gutter i rike familier lærte å lese, regne og spille lyre.", "Gutter flyttet i kaserne da de var sju år."], ["Kvinner", "Holdt seg mest hjemme og eide lite selv.", "Trente idrett og kunne eie jord."], ["Hvem dyrket maten?", "Bønder og slaver.", "**Heloter**, ufrie folk som bodde på jorda og ikke fikk flytte."], ["Kjent for", "skip, handel, teater og filosofi", "den beste hæren i Hellas"]], t: "To bystater. Det meste vi vet om Sparta, er skrevet av folk fra andre byer." },
    { f: F.kart("europa", { d: -1, utsnitt: [34.6, 19, 41.6, 29.5], punkt: [["Aten", 37.98, 23.73, "bla", "h"], ["Sparta", 37.07, 22.43, "rod", "h"], ["Olympia", 37.64, 21.63, "oransje", "v"], ["Theben", 38.32, 23.32, "graa", "v"]], tekst: [["Egeerhavet", 39.2, 25.2, "bla", 12]] }), t: "Hellas er fullt av fjell, bukter og øyer. Byen Theben her er en annen enn Theben i Egypt." },
    `### Et nytt styre
    I Aten hadde rike familier kranglet om makten i mange år. I **508 f.Kr.** fikk byen et nytt styre. Grekerne kalte det **demokrati**, av *demos* (folk) og *kratos* (makt).

    Omtrent førti ganger i året gikk borgerne opp på en høyde i byen. Der sto de tett i tett, hørte på taler og rakk opp hånda. De stemte om skatt, krig, skip og veier. Dette kalles **direkte demokrati**, fordi alle borgerne stemte selv.`,
    { f: F.flyt(["Et råd på 500 menn lager et forslag", "Borgerne møtes på høyden", "Den som vil, holder tale for eller mot", "Alle rekker opp hånda", "Flertallet bestemmer"], { d: -1 }), t: "Slik ble en lov til i Aten." },
    `De 500 i rådet ble ikke valgt. De ble **trukket ut**, omtrent som i et lotteri, og måtte gi seg etter ett år. Atenerne mente at valg ga makten til dem som var rike og flinke til å snakke. Med loddtrekning kunne hvem som helst få plassen.

    ### Hvem var «folket»?
    Bare frie, voksne menn med foreldre fra Aten var borgere. Kvinner, slaver og innflyttere fikk ikke være med.`,
    { f: F.sektor([["Kunne stemme", 13, "gronn"], ["Kunne ikke stemme", 87, "rod"]], { d: -1 }), t: "Et anslag over alle som bodde i Aten rundt 430 f.Kr. Forskerne er ikke enige om tallene." },
    { tenk: "En reisende fra Persia besøker Aten og skriver hjem: «Her bestemmer alle.» Hvordan ville en slavejente i Aten ha rettet på brevet?", svar: "Hun kunne ha skrevet at bare frie menn med foreldre fra Aten fikk bestemme. Kvinner, slaver og folk som hadde flyttet til byen, fikk ikke stemme, og de var de aller fleste. Hun måtte selv gjøre det andre bestemte." },
    `### Ut av byen i ti år
    Atenerne var redde for at én mann skulle få for mye makt. Derfor kunne de holde en egen avstemning én gang i året. Hver borger risset navnet på en mann i et **potteskår**. Minst 6000 borgere måtte være med. Den som fikk flest skår, måtte forlate Aten i ti år. Han mistet ikke hus eller penger, og etterpå kunne han komme hjem. Dette heter **ostrakisme**, etter *ostrakon*, det greske ordet for skår.

    Themistokles hadde reddet Aten i krig, men han var også stor på det. Rundt 470 f.Kr. ble han sendt bort.`,
    { f: V.skaar(), t: "I en gammel brønn ved Akropolis fant arkeologer omtrent 190 skår med navnet Themistokles. Se nøye på skriften." },
    `Forskerne la merke til noe rart med skårene i brønnen. Mange hadde samme håndskrift. Han som undersøkte dem først, mente at bare **fjorten** ulike hender hadde skrevet nesten alle sammen! (Noen forskere tror at det var flere.)

    Var det juks? Kanskje hadde motstanderne hans laget ferdige skår for å dele dem ut. Men det finnes en annen forklaring: Mange kunne ikke skrive, og noen tjente kanskje penger på å selge ferdige skår av alle slag. Vi vet ikke. At skårene ble funnet i en brønn, tyder på at de aldri ble brukt.`,
    { snakk: "Ved norske valg ligger det ferdige stemmesedler i avlukket, én bunke for hvert parti. Er det det samme som å dele ut ferdige skår? Hva er likt, og hva er forskjellen?", navn: "Ferdige stemmer" },
    `### Hvor mye kunne vanlige folk bestemme?
    Nå har du møtt flere samfunn. Vi kan sammenligne dem ved å stille ett spørsmål: Hva kunne en vanlig person gjøre for å påvirke?`,
    { tab: [["Samfunn", "Hvem bestemte?", "Kunne vanlige folk påvirke?"], ["Egypt, 1150 f.Kr.", "farao", "Nesten ikke. Men da arbeiderne i Deir el-Medina ikke fikk lønna si i korn, la de ned arbeidet og satte seg ved templet. Det er den første streiken vi vet om, og de fikk korn."], ["Sparta, 450 f.Kr.", "to konger og et råd", "Litt. Når rådet skulle ha nye menn, ropte forsamlingen. Den som fikk høyest rop, vant."], ["Aten, 450 f.Kr.", "borgerne", "Mye for borgerne. Ingenting for de andre."], ["Norge, 2026", "Stortinget, som folk velger", "Norske statsborgere kan stemme fra det året de fyller 18. Alle kan si meningen sin, skrive til politikere og demonstrere, også barn."]], t: "Hvem kan påvirke?" },
    `I Norge stemmer vi sjelden over én og én sak. Vi **velger noen** som gjør det for oss. Det kalles **representativt demokrati**. Fem og en halv million mennesker får ikke plass på en høyde.`,
    { f: F.tidslinje([[-508, "Aten: borgerne stemmer selv", "bla"], [1000, "Tinget: frie menn møtes i Norge", "oransje"], [1814, "Norge får en grunnlov", "gronn"], [1913, "Kvinner får stemme på lik linje med menn", "rod"]], {}), t: "Noen steg på veien til demokratiet vi har. De to siste får du vite mer om senere." }
  ], oppg: [
    { grad: 1, sp: "Hvem fikk stemme i Aten? Skriv ja eller nei.\n\na) en fri mann med foreldre fra Aten\n\nb) kona hans\n\nc) en slave i huset\n\nd) en kjøpmann som hadde flyttet til byen", svar: "a) ja. b) nei. c) nei. d) nei." },
    { grad: 2, sp: "Hva er forskjellen på direkte demokrati og representativt demokrati? Gi et eksempel på hvert av dem fra skolen.", svar: "I et direkte demokrati stemmer alle over saken selv, for eksempel når klassen rekker opp hånda for å velge hvor turen skal gå. I et representativt velger vi noen som bestemmer for oss, for eksempel elevrådsrepresentanten." },
    { grad: 3, sp: "Aten trakk lodd om hvem som skulle sitte i rådet. Skriv én fordel og én ulempe ved å gjøre det slik i elevrådet.", svar: "Fordel: Alle har like stor sjanse, også de stille. Ulempe: Den som trekkes ut, vil kanskje ikke, eller er dårlig forberedt, og de andre har ikke fått velge." },
    { grad: 4, sp: "Lag en kort tale (4–6 setninger) til borgerne i Aten rundt 430 f.Kr. Du skal overbevise dem om at også kvinner bør få stemme. Husk å svare på det de kommer til å si imot.", linjer: 5, svar: "En god tale har minst to grunner, for eksempel at lovene gjelder for kvinner også, og at de vet ting om hjem, handel og helse som mennene ikke vet. Den nevner også motargumentet, for eksempel «Dere sier at kvinner ikke kjemper i krigen. Men de mister sønnene sine i den.»" },
    { grad: 5, sp: "Hva tror du er grunnen til at det meste vi vet om Sparta, er skrevet av folk fra andre byer? Hvorfor må vi være forsiktige med det de skriver?", linjer: 3, svar: "Spartanerne skrev lite selv, for hos dem var trening og krig viktigere enn bøker. Andre byer var ofte fiender eller beundrere av Sparta. De kan ha gjort historiene strengere, rarere eller flottere enn det var. Vi har altså mest andrehåndskilder fra folk med en grunn til å overdrive." }
  ] },
  /* ---------- 4B ---------- */
  { navn: "Guder, spørsmål og bokstaver", ferd: [], km: "KM14697", inn: [
    `### Guder med dårlig humør
    Grekerne trodde på mange guder som bodde på fjellet Olympos. Gudene var sterke og udødelige, men de kranglet, ble forelsket og var sjalu, akkurat som mennesker. Slik forklarte grekerne verden: Når det lynte, var **Zevs** sint. Når skip gikk under, var det **Poseidon**.`,
    { rad: [{ f: F.bilde("gresk", { navn: true, anim: false }), t: "Zevs med lynet og ørnen, og Athene med ugla." }, { f: F.tabell([["Gud", "Rår over"], ["Hera", "ekteskap"], ["Afrodite", "kjærlighet"], ["Ares", "krig"], ["Apollon", "musikk, sol"], ["Artemis", "jakt"], ["Demeter", "korn"], ["Hermes", "bud og reiser"], ["Hefaistos", "smedarbeid"], ["Hades", "dødsriket"]]), t: "Noen av de andre." }], t: "Greske guder. Romerne lånte dem og ga dem nye navn." },
    `Til ære for Zevs møttes menn fra alle bystatene i Olympia hvert fjerde år. De eldste lekene vi har årstall på, var i 776 f.Kr. Krigene skulle ta pause, så folk kunne reise trygt dit. Vinneren fikk en krans av olivengreiner. Kvinner fikk ikke være med, men de hadde egne løp til ære for Hera.

    I Aten bygde de templet **Parthenon** til Athene på høyden **Akropolis**. Der står ruinen av det ennå. Nedenfor lå teatret, der opptil femten tusen kunne se skuespill. Skuespillerne var menn med store masker, og stykkene handlet ofte om hva som er rett og galt.`,
    `### Mannen som spurte for mye`,
    { les: "Et spørsmål på torget", av: "Diktet samtale, i Sokrates' stil", f: F.filosof("sokrates"), t: "Sokrates levde fra ca. 470 til 399 f.Kr.", tekst: `«Du er dommer,» sa Sokrates til en mann på torget. «Da vet du sikkert hva som er rettferdig?»

    «Selvsagt,» sa mannen. «Rettferdig er å gi alle like mye.»

    «Hvis to brødre er sultne, og den ene er fire år og den andre tjue, skal de ha like mye brød?»

    «Nei. Den store trenger mer.»

    «Så rettferdig er ikke å gi alle like mye?»

    «Eh … rettferdig er å gi alle det de trenger.»

    «Og hvis en tyv trenger pengene dine?»

    Mannen husket plutselig at han hadde dårlig tid.` },
    `**Filosofi** betyr «kjærlighet til visdom». Sokrates mente at den som later som han vet alt, slutter å lære. Han skrev ingenting selv. Vi kjenner ham fordi elevene hans skrev om ham, særlig **Platon**.

    I 399 f.Kr. ble Sokrates stilt for retten. Han ble anklaget for ikke å tro på byens guder og for å ødelegge ungdommen. En jury på omtrent 500 borgere stemte, og flertallet dømte ham til døden. Et flertall kunne altså dømme en mann til døden, blant annet fordi han stilte ubehagelige spørsmål.`,
    { tenk: "I Norge i dag kan et flertall ikke dømme noen for å stille spørsmål. Hvorfor er det viktig at også flertallet må følge noen regler?", svar: "Flertallet kan ta feil eller være sint på noen. Derfor har vi en grunnlov og rettigheter som gjelder for alle, også den som mener noe upopulært. Ytringsfriheten beskytter den som stiller spørsmål." },
    `### Bokstaver på reise
    Grekerne fant ikke opp bokstavene sine. De lærte dem av **fønikerne**, som var sjøfolk og handelsmenn fra kysten der Libanon ligger nå. Fønikisk skrift hadde bare tegn for konsonanter. Grekerne la til vokaler. Romerne lærte av grekerne, og vi skriver med romernes bokstaver. (Æ, ø og å kom til i nord.)`,
    { f: V.abc(), t: "Snu en A opp ned, så ser du fortsatt horna på oksen." },
    { f: F.flyt(["Fønikia", "Hellas", "Roma", "Klasserommet ditt"], { d: -1, ring: false }), t: "Ingen av dem gjorde alt selv. Når folk møtes, lærer de av hverandre og forandrer det de har lært." },
    { tab: [["Gresk", "Lyd", "Gresk", "Lyd", "Gresk", "Lyd"], ["Α", "a", "Κ", "k", "Ρ", "r"], ["Β", "b", "Λ", "l", "Σ", "s"], ["Γ", "g", "Μ", "m", "Τ", "t"], ["Δ", "d", "Ν", "n", "Φ", "f"], ["Ε", "e", "Ο", "o", "Θ", "th"], ["Ι", "i", "Π", "p", "Ω", "lang o"]], t: "18 av de 24 greske bokstavene. Pass på Ρ: Den ser ut som P, men er en r." },
    { eks: "Hva står det her: **ΚΟΣΜΟΣ**?", los: ["Finn bokstavene i tabellen, én for én: Κ = k, Ο = o, Σ = s, Μ = m, Ο = o, Σ = s.", "Det blir *kosmos*.", "Ordet betyr verden eller orden. Derfra har vi ordet *kosmisk*. En reisende i kosmos er en kosmonaut."] },
    { tenk: "Bruk tabellen på de tre ordene midt i remsa under veggkartet. Hva står det?", svar: "ΣΙΜΟΝ er Simon, ΦΡΙΔΑ er Frida, og ΛΑΡΣ er Lars. Det er navn." },
    `Mange greske ord har blitt norske: *teater*, *skole*, *musikk*, *politikk*, *geografi* og *demokrati*.

    På 300-tallet f.Kr. la kong **Aleksander** av Makedonia under seg land helt til India. Da spredte det greske språket og de greske ideene seg enda lenger. I 146 f.Kr. tok romerne makten i Hellas. Men de beundret grekerne så mye at de lærte barna sine gresk, bygde greske templer og leste greske bøker.`,
    `### Stille i klasserommet
    Hedda leser navnene høyt. Først ett. Så to til.

    Hele 5B snur seg.

    «Det finnes mange som heter Simon,» sier læreren. Han er litt rød på halsen.

    «Hvor gammel var du da du gikk i femte?» spør Hedda.

    «Ti år.»

    «Og når var det?»

    Han peker på det siste tegnet nederst på kartet. «Les det, så vet dere det.»`,
    { gjor: "Skriv navnet ditt med greske bokstaver. Mangler det en lyd, finner du en som ligner. Skriv det på en bit kartong som er revet til som et potteskår, og heng alle opp. Klarer dere å lese hverandres?", navn: "Skåret ditt" }
  ], oppg: [
    { grad: 1, sp: "Skriv ordene med våre bokstaver: a) ΔΡΑΜΑ b) ΙΔΕΑ c) ΠΛΑΝΕΤ", svar: "a) drama. b) idea (idé). c) planet." },
    { grad: 2, sp: "Hvilken gud ville en greker ha bedt til før\n\na) en sjøreise\n\nb) en jakt\n\nc) kornhøsten\n\nd) en prøve der man må være klok", svar: "a) Poseidon (eller Hermes, som passet på reisende). b) Artemis. c) Demeter. d) Athene." },
    { grad: 3, sp: "Hvorfor skriver vi med bokstaver som kom fra folk som bodde i Libanon? Forklar veien i tre ledd.", svar: "Fønikerne hadde et alfabet. Grekerne handlet med dem, lånte tegnene og la til vokaler. Romerne lærte av grekerne og spredte det latinske alfabetet i Europa." },
    { grad: 4, sp: "Lag tre spørsmål i Sokrates' stil til en som sier: «En god venn er en som alltid er enig med deg.»", linjer: 3, svar: "For eksempel: Hva hvis du er i ferd med å gjøre noe farlig? Er den som sier fra, en dårlig venn? Hvis vennen din alltid er enig, hvordan vet du hva vennen din egentlig mener?" },
    { grad: 5, sp: "Finn fem norske ord som begynner med *geo-*, *bio-*, *tele-*, *auto-* eller *mikro-*. Finn ut hva den greske delen betyr, og hva ordet betyr til sammen.", linjer: 4, svar: "For eksempel: geografi (jord + skrive), biologi (liv + lære), telefon (fjern + lyd), automat (selv + bevege), mikroskop (liten + se)." }
  ] },
  /* ---------- 4C ---------- */
  { navn: "Roma: fra landsby til verdensrike", ferd: ["sf5-roma"], km: "KM14697", inn: [
    `Roma begynte som noen landsbyer på åsene ved elva Tiber. Rundt år 117 e.Kr. styrte byen alt land rundt **hele Middelhavet**. Romerne kalte det *mare nostrum*, «havet vårt».`,
    { f: V.romerkart(), t: "Romerriket rundt år 117. Strekene viser grensene til dagens land. Grensen rundt riket er omtrentlig." },
    `### Konge, republikk, keiser
    Romerne styrte seg selv på tre måter etter hverandre:`,
    { f: F.tidslinje([[-509, "Kongen blir jaget", "oransje"], [-44, "Cæsar blir drept", "rod"], [-27, "Augustus blir keiser", "lilla"], [117, "Riket er størst", "lilla"], [476, "Vest-Roma faller", "graa"]], { perioder: [[-753, -509, "konger", "oransje"], [-509, -27, "republikk", "bla"], [-27, 476, "keisere", "lilla"]] }), t: "Tre styresett. Ordet republikk kommer fra «res publica», det som er felles." },
    `I **republikken** hadde de ingen konge. Hvert år valgte borgerne to **konsuler**, som styrte sammen. Sa den ene nei, måtte den andre stoppe. Ved siden av dem satt **senatet**, en forsamling av rike og mektige menn. Fattige borgere kunne også stemme, men de rikes stemmer telte mer.

    Så kom **Julius Cæsar**. Han var hærfører og vant så mye land at han ble mektigere enn alle andre. Da han fikk makt til å styre alene resten av livet, fikk noen av senatorene nok. 15. mars **44 f.Kr.** ble han drept med kniv i et møte.

    De som drepte ham, ville redde republikken. Det gikk motsatt vei. Det ble borgerkrig, og Cæsars grandnevø vant til slutt. I 27 f.Kr. fikk han navnet **Augustus**, og han regnes som den første **keiseren**.`,
    { tenk: "På arket i leksikonet står det: «I år 30 f.Kr. fikk øya besøk av Julius Cæsar, Romas første keiser.» Finn to feil.", svar: "Cæsar ble drept i 44 f.Kr. og var altså død i 14 år i 30 f.Kr. Og han var aldri keiser. Den første keiseren var Augustus. Dette er bevis nummer ti." },
    { visste: "Ordet *keiser* kommer fra navnet Cæsar. Det gjør også det russiske ordet *tsar*. Juli har navn etter Julius Cæsar, og august etter Augustus.", navn: "Et navn ble en tittel" },
    `### Slik holdt de riket sammen
    Fra den ene enden til den andre tok det måneder å reise. Hvordan styrer man noe så stort uten telefon?

    - **Veier.** Soldater bygde mange tusen kilometer med rette, faste veier. Noen av dem brukes ennå.
    - **Hær.** En **legion** hadde omtrent fem tusen soldater. Mange kom fra landene romerne hadde erobret.
    - **Lover.** De samme lovene gjaldt mange steder. Det var trygt å handle.
    - **Latin.** Folk i øst og vest kunne skrive til hverandre. Fransk, spansk, italiensk, portugisisk og rumensk har vokst fram av latin.

    De erobrede områdene het **provinser**. De måtte betale skatt, og mange mennesker ble gjort til slaver. For dem var ikke romerne først og fremst folk som bygde veier.`,
    `### Vann på bru
    I Roma bodde det kanskje en million mennesker. De trengte vann, og de fikk det i **akvedukter**. Vannet kom fra kilder i fjellet og rant i en renne som bare helte noen centimeter for hver hundre meter. Over dalene bygde de buer. Vannet gikk til brønner og bad, der folk møttes, vasket seg og snakket sammen.`,
    { f: V.akvedukt(), t: "Vann renner bare nedover. Derfor måtte de måle nøye." },
    `Midt i byen lå **forum**, torget med templer og rettssaler. I **Colosseum**, som ble ferdig rundt år 80, så femti tusen mennesker på at **gladiatorer** sloss. Mange gladiatorer var slaver som ikke hadde noe valg.`,
    `### Post fra en kald grense
    Lengst nord i riket, i England, lå et fort som het **Vindolanda**. I den våte jorda der har arkeologer funnet hundrevis av brev på tynne treflak. Hva skrev de om, soldatene i verdens mektigste hær?`,
    { rad: [{ f: F.kilde("11. september feirer jeg bursdagen min. Jeg ber deg varmt om å komme til oss. Dagen blir mye bedre for meg hvis du er her.", { slag: "brev", tittel: "Fra Claudia Severa til Sulpicia Lepidina", hvem: "To koner av offiserer. Gjenfortalt", naar: "ca. 100 e.Kr." }), t: "Noe av det eldste vi har på latin fra en kvinnes egen hånd." }, { f: F.kilde("Jeg har sendt deg … par sokker, to par sandaler og to par underbukser.", { slag: "brev", tittel: "Til en soldat i fortet", hvem: "Noe av brevet er borte. Gjenfortalt", naar: "ca. 100 e.Kr." }), t: "Mamma? Kone? Vi vet ikke hvem som sendte pakken." }], t: "To brev fra Vindolanda." },
    { snakk: "Hva kan du lære om romerne av en pakke med sokker som du ikke kan lære av Colosseum? Hvilke ting hjemme hos deg ville fortalt mest om livet ditt til en arkeolog om 2000 år?", navn: "Sokkene og Colosseum" },
    `### Romertall
    Romerne skrev tall med bokstaver.`,
    { tab: [["I", "V", "X", "L", "C", "D", "M"], ["1", "5", "10", "50", "100", "500", "1000"]], t: "De sju tegnene." },
    { regel: "Legg sammen fra venstre. Men står et **mindre** tegn rett foran et **større**, trekker du det fra: IV er $5 - 1 = 4$, IX er $10 - 1 = 9$, og CM er $1000 - 100 = 900$.", navn: "Slik leser du romertall" },
    { eks: "Skolen kjøpte kartet i MCMXCVI, hvis vi skriver det slik en romer ville ha gjort. Hvilket år er det?", los: ["**M** er 1000.", "**CM** er $1000 - 100 = 900$.", "**XC** er $100 - 10 = 90$.", "**VI** er $5 + 1 = 6$.", "**Legg sammen:** $1000 + 900 + 90 + 6 = 1996$. Det stemmer med lista på kontoret."] },
    { tenk: "Hva betyr MMIV, som står helt til høyre nederst på veggkartet?", svar: "MM er 2000, og IV er 4. Det er 2004." },
    `### Nye tanker i et gammelt rike
    I en av provinsene i øst levde **Jesus**. Etter hans død spredte kristendommen seg langs romernes veier og skip. I perioder ble de kristne forfulgt, fordi de ikke ville ofre til keiseren og gudene. I **313** fikk de lov til å tro fritt, og på slutten av 300-tallet ble kristendommen den offisielle troen i riket.

    Så ble riket delt i to, fordi det var for stort å styre. Den vestlige delen ble svakere: for dyr hær, uenighet om hvem som skulle være keiser, og folk som presset på ved grensene. I **476** ble den siste keiseren i vest avsatt. I øst levde riket videre i nesten tusen år til, med hovedstad i byen som heter Istanbul i dag.`,
    { feil: "Romerriket falt i 476.", rett: "**Vest-Roma** falt i 476, etter lang tid med problemer. **Øst-Roma** varte til 1453." },
    `### Romerne og Norge
    Romerne tok aldri Norge. Men varene deres kom hit. I en grav på Avaldsnes i Rogaland, fra 200-tallet, lå det en mektig mann med gullring om halsen og kar av bronse fra Romerriket. Med varene kom også ord. *Vin*, *mynt*, *mil* og *kiste* har vi fra latin.`,
    { tab: [["Latin", "Betyr", "Kjenner du det igjen?"], ["aqua", "vann", "akvarium, akvedukt"], ["centum", "hundre", "cent, prosent"], ["manus", "hånd", "manuell"], ["unus", "én", "unik, uniform"], ["terra", "jord", "terreng, terrasse"], ["video", "jeg ser", "video"]], t: "Du kan mer latin enn du tror." }
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge: keisere · konger · republikk", svar: "Konger, republikk, keisere." },
    { grad: 2, sp: "Skriv med våre tall: a) XII b) XXIX c) LXIV d) MDCCCXIV", svar: "a) 12. b) 29. c) 64. d) 1814." },
    { grad: 3, sp: "Skriv med romertall: a) fødselsåret til en som er født i 2015 b) året da Vest-Roma falt c) 2026", svar: "a) MMXV. b) CDLXXVI. c) MMXXVI." },
    { grad: 4, sp: "Regn ut $1996 - 476$ slik en romer måtte gjøre det, med MCMXCVI og CDLXXVI, eller forklar hvorfor det er så vanskelig. Hva har våre tall som romertallene mangler?", svar: "Svaret er 1520 (MDXX). Det er vanskelig fordi tegnene ikke står på faste plasser. Våre tall har plassverdi (enere, tiere, hundrere) og et tegn for null, så vi kan sette dem under hverandre og regne plass for plass." },
    { grad: 4, sp: "De som drepte Cæsar, sa at de gjorde det for å redde republikken. Hva ville de hindre? Hva ble resultatet? Hva kan man lære av det?", svar: "De ville hindre at én mann fikk all makten. Resultatet ble borgerkrig og en keiser med enda mer makt. Vold kan føre til noe helt annet enn det man ville." },
    { grad: 5, sp: "Skriv to korte dagboktekster fra år 100, tre setninger hver: én fra en romersk kjøpmann og én fra en person i en provins som romerne nettopp har erobret. Hvordan ser de på veien som soldatene bygger?", linjer: 5, svar: "Kjøpmannen kan være glad: Vognene går raskere, og det er tryggere å reise. Den andre kan være redd eller sint: På veien kommer soldater og skattefolk, og kanskje måtte familien være med og bygge. Den samme veien kan bety to helt ulike ting." }
  ] },
  /* ---------- 4D ---------- */
  { navn: "MMIV", ferd: [], km: "KM14686", inn: [
    `To tusen og fire. Hedda skriver det på tavla.

    «I 2004 var du ti,» sier hun. «Hva er du nå, da?»

    «Trettito,» sier Simon.

    Det stemmer: $2026 - 2004 = 22$, og $10 + 22 = 32$. Han setter seg på kanten av kateteret, og endelig forteller han.`,
    { les: "Det Simon sa", av: "Diktet, som alt om 5B", tekst: `«Jeg gikk på denne skolen selv. I dette rommet. Den våren skulle vi finne på hvert vårt land, med kart, lover og en reisebrosjyre. Frida, Lars og jeg slo oss sammen. Vi laget Sennif.

    Så syntes vi at øya ble så fin at det var synd om ingen så den. I et friminutt klatret Frida opp på en stol og tegnet den på veggkartet. Lars holdt stolen. Jeg sto vakt. Arket skrev vi på maskin hjemme hos meg og la det i leksikonet.

    Vi veddet om hvor lang tid det ville ta før noen oppdaget det. Lars trodde to dager. Jeg trodde en uke. Det tok tjueto år.

    Pynten nederst laget vi også, med navnene og årstallet. Men tallet helt til venstre har ikke jeg tegnet. Det så jeg først da dere fant det.

    Noen av feilene laget vi med vilje, som ‘79 f.Kr.’. Andre visste vi ikke var feil. Jeg syntes bare at ‘innlandsstat’ var et fint ord.

    Da jeg fikk jobb her i august og så at kartet fortsatt hang der, turte jeg ikke si noe. Og så begynte dere å undersøke. Dere var så flinke at jeg ikke ville ødelegge det.»` },
    `«Løy du?» spør Risten.

    «Nei,» sier Simon. «Men jeg lot være å si noe. Det kan også lure folk. Det skal dere få si meningen deres om.»`,
    { tab: V.bevisliste(6, 10), t: "Bevisliste, del to." },
    { eks: "Hvordan kunne 5B vite når øya ble tegnet, *før* Simon fortalte det?", los: ["**Grensene** på kartet: trykt mellom 1993 og 2003.", "**Lista på kontoret:** kjøpt i 1996. Øya er altså tegnet i 1996 eller senere.", "**Euro** på arket: skrevet i 2002 eller senere.", "**Torunn:** Øya var der i 2009.", "**MMIV** på kartet: 2004.", "**Simon:** «Jeg var ti.» Han er 32 i 2026.", "Seks spor fra ulike steder peker mot det samme året. Da kan vi være ganske sikre."] },
    `### Det som ennå mangler
    Hvem er på bildet? Det vet vi nå: Simon, Frida og Lars. Men én ting har Simon ikke sagt noe om.

    «Brevene,» sier Idil. «Det ene er til deg. *Til Σ fra Φ.*»

    Simon nikker sakte. «Jeg visste ikke at det fantes,» sier han. «Jeg skrev til Frida den sommeren. Jeg trodde hun aldri svarte.»

    Så ringer det ut.`,
    { snakk: "Simon lot være å fortelle det han visste. Er det å lyve? Når er det greit å tie, og når må man si fra? Finn ett eksempel på hver.", navn: "Å tie og å lyve" }
  ], oppg: [
    { grad: 2, sp: "Hvilke to bevis på lista handler om årstall som ikke kan stemme? Forklar det ene.", svar: "For eksempel nummer 6 (det finnes ikke noe år 0), nummer 7 (ingen skrev «f.Kr.» på mynter) eller nummer 10 (Cæsar var død i 30 f.Kr.)." },
    { grad: 3, sp: "Sett sporene i to grupper: Hvilke viser at øya *ikke finnes*, og hvilke hjelper oss å finne ut *når den ble laget*? *poteter · euro · havdybden · Torunn · innlandsstat · MMIV*", svar: "Finnes ikke: poteter, havdybden, innlandsstat. Når: euro, Torunn, MMIV." },
    { grad: 4, sp: "Simon er en førstehåndskilde til det som skjedde i 2004. Hva kan han likevel ta feil av? Hvem andre burde klassen spørre?", svar: "Det er 22 år siden. Han kan ha glemt noe, blandet ting eller pyntet på sin egen rolle. Klassen bør spørre Frida og Lars, og kanskje læreren de hadde den gangen, og sammenligne." },
    { grad: 5, sp: "Hadde det vært bedre om Simon fortalte alt den første dagen? Skriv ett argument for og ett imot, og si hva du mener.", linjer: 4, svar: "For: Elevene kunne stole helt på læreren og hadde sluppet å lure. Mot: De lærte mye mer av å finne det ut selv, og han sa aldri noe som var usant. Begge syn er greie når de er begrunnet." }
  ] }
  ],
  sam: [
    "**Hellas** var mange **bystater**. **Aten** og **Sparta** var svært ulike.",
    "**Demokrati** betyr folkestyre. I Aten (508 f.Kr.) stemte borgerne selv, men de fleste som bodde der, fikk ikke være med.",
    "**Direkte** demokrati: alle stemmer over saken. **Representativt**: vi velger noen som bestemmer for oss.",
    "Bokstavene reiste fra **fønikerne** til grekerne, romerne og oss. Når folk møtes, lærer de av hverandre.",
    "**Roma** hadde først konger, så **republikk** (fra 509 f.Kr.) og så **keisere** (fra 27 f.Kr.). Vest-Roma falt i 476.",
    "Veier, hær, lover og **latin** holdt riket sammen.",
    "Romertall: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
    "Saken så langt: Ti bevis. Simon, Frida og Lars tegnet øya i 2004. To brev er fortsatt lukket."
  ],
  samf: V.tavle({ bevis: 10, naar: "2004", sub: "MMIV, og Simon var ti år", hvem: ["Simon", "Frida", "Lars"], svar: ["Hvem tegnet dette?", "Simon, Frida, Lars", "2004"], lapp: "Tre konvolutter er lukket" })
}
]];
}
