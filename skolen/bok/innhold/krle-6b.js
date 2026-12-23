/* KRLE 6, kapittel 2: hinduisme. Thivya snakker bare for sin egen familie, som er tamiler med bakgrunn fra Jaffna. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { S, FA, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, portrett, tagetes, tomat, muren, hage, kortrad, sti, sky, blad, kaal, botte, flamme } = BOKER["krle-6"].v();
// Kolam: prikker i rutenett, og en linje som svinger rundt dem
const prikker = (n, d) => [...Array(n)].map((_, j) => [...Array(n)].map((_, i) => C((i - (n - 1) / 2) * d, (j - (n - 1) / 2) * d, 3.6, "currentColor")).join("")).join("");
const kolam = (k = 1, f = "#fff", steg = 3) => { const d = 38, a = [], b = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = (i - 1) * d, y = (j - 1) * d, r = d * .5; ((i + j) % 2 ? b : a).push(`M${x} ${y - r}C${x + r * .9} ${y - r * .9} ${x + r * .9} ${y + r * .9} ${x} ${y + r}C${x - r * .9} ${y + r * .9} ${x - r * .9} ${y - r * .9} ${x} ${y - r}Z`); } const loop = [0, 90, 180, 270].map(v => `<g transform="rotate(${v})">` + L(`M${-d * 1.5} ${-d * 1.5}Q0 ${-d * 2.7} ${d * 1.5} ${-d * 1.5}`, f, 3.4) + (steg > 2 ? L(`M${-d * .5} ${-d * 1.72}Q0 ${-d * 2.9} ${d * .5} ${-d * 1.72}`, f, 2.6) : "") + "</g>").join("");
  return `<g transform="scale(${k})" color="${f}">` + prikker(3, d) + (steg > 1 ? L(a.join(""), f, 3.4) + L(b.join(""), f, 3.4) : "") + (steg > 1 ? loop : "") + "</g>"; };
const morgen = () => scene(1000, 372, toning(1000, 200, "#f6d7a8", "#fbeed2") + C(840, 96, 34, "#fff2c0") + sky(210, 66, 1, "#fff", .7) + muren(0, 128, 1000, 88, 11) + R(0, 214, 1000, 160, "#a9c07f") + R(0, 288, 1000, 84, "#d6c199") + R(560, 206, 400, 66, "#6b4a33", 6) + [600, 660, 720, 780, 840, 900].map((x, i) => tagetes(x, 262, 1.05, i % 2 ? "#f09a2a" : "#e6632c")).join("") + `<g transform="translate(560 330) scale(1.5 .5)">` + C(0, 0, 96, "#b98d5e") + kolam(1, "#fffdf7") + "</g>"
  + G(400, 344, 1.12, kropp("ammamma", { v: [18, 20], h: [66, 40], skjort: "#a83a6b" })) + G(190, 352, 1.1, kropp("harleen", { v: [150, 160], h: [16, 8], bukse: "#7a3b2a" })) + G(840, 354, 1.1, kropp("eskil", { v: [14, 6], h: [30, 110], bukse: "#3f5170" })) + G(476, 300, .5, botte(0, 0, 1, "#c98a3c")), { alt: "En tamilsk bestemor lager et hvitt mønster av rismel på stien foran parsell 7. Harleen vinker, og Eskil ser på mønsteret." });
const steg = () => fig(760, 262, [1, 2, 3].map((n, i) => G(130 + i * 250, 122, 1, R(-112, -112, 224, 224, "#8a4a35", 12) + `<g transform="scale(${n === 1 ? 1 : 1})">` + kolam(1, "#fffaf0", n) + "</g>") + TX(130 + i * 250, 256, n, { s: 20, v: 800, f: "var(--ink)" })).join(""), { maks: 620, alt: "Tre steg i en kolam: først ni prikker, så buer rundt prikkene, så en ekstra bue på hver side." });
// Lys gjennom farget glass
const glass = () => { const f = [["#cf4a36", "Shiva"], ["#3f7fb0", "Vishnu"], ["#e0a52e", "Lakshmi"], ["#5a9a57", "Ganesha"], ["#8a63a8", "Murugan"]]; return fig(860, 300, R(0, 0, 860, 300, "#2f2a3a", 16) + C(92, 150, 46, "#fff6d8") + [0, 40, 80, 120, 160, 200, 240, 280, 320].map(v => `<g transform="translate(92 150) rotate(${v})">` + L("M56 0H74", "#fff6d8", 5) + "</g>").join("") + f.map(([c, n], i) => { const y = 22 + i * 53; return P(`M140 ${146 + i * 2}L400 ${y + 4}V${y + 42}Z`, "#fff6d8", 0, S, 'opacity=".32"') + R(400, y, 26, 46, c, 4, 2, "#fff") + P(`M426 ${y + 2}L640 ${y - 4}V${y + 50}L426 ${y + 44}Z`, c, 0, S, 'opacity=".75"') + TX(664, y + 30, n, { a: "start", s: 23, v: 700, f: "#fff" }); }).join("") + TX(92, 236, "brahman", { s: 21, v: 800, f: "#fff" }), { maks: 640, alt: "Hvitt lys, merket brahman, går gjennom fem fargede glass og blir til rødt, blått, gult, grønt og lilla lys. Fargene har navnene Shiva, Vishnu, Lakshmi, Ganesha og Murugan." }); };
const snegl = (x, y, k, v = 0) => G(x, y, k, P("M-38 6Q-34 -10 -10 -12Q18 -14 30 -4Q40 0 40 6Z", "#8a5234") + P("M-6 -12Q8 -20 20 -8Q8 -4 -6 -12Z", "#74432a") + L("M30 -3L38 -17M34 -1L46 -12", "#8a5234", 3) + C(38, -18, 2.4, "#3a2418") + C(47, -13, 2.4, "#3a2418") + L("M-28 0H8M-22 -4H0", "#6d3f28", 1.4), v);
const natt = () => scene(1000, 300, toning(1000, 300, "#2f3d55", "#4b5b52") + R(0, 170, 1000, 130, "#4d3a2c") + [90, 210, 330, 700, 820, 940].map((x, i) => G(x, 214, 1.5, kaal(0, 0, 1, i % 2 ? "#6d9a55" : "#7ba862") + (i % 2 ? C(-9, -6, 4, "#4d3a2c") + C(8, 4, 3, "#4d3a2c") : ""))).join("") + snegl(150, 262, 1.1) + snegl(276, 238, .9, -6) + snegl(744, 266, 1.2) + snegl(884, 250, .8, 8) + P("M560 116L250 250H850Z", "#fff3b8", 0, S, 'opacity=".25"') + G(500, 290, 1.24, kropp("ammamma", { kne: 1, bukse: "#a83a6b", v: [30, 60], h: [40, -10] })) + G(612, 288, 1, botte(0, 0, 1) + snegl(-4, -44, .5)) + snegl(424, 268, 1), { alt: "Bestemoren til Thivya sitter på kne om kvelden og plukker brune snegler fra kålen over i ei bøtte." });

const kap = { navn: "To nyttår på én tirsdag", f: hage({ tid: "april", vis: [2, 7] }), inn: [
  `Tirsdag 14. april sto bestemoren til Thivya på stien foran parsell 7 før skolen begynte. Hun hadde ei skål med rismel. Hun tok litt mellom to fingrer og lot det renne ut i en tynn, hvit strek.

Thivya kaller henne **ammamma**. Det er tamil og betyr mormor.

«Godt nyttår!» ropte Harleen fra porten.

«Godt nyttår til deg også», sa Thivya.

Eskil så fra den ene til den andre. «Det er april», sa han.

«Det er nyttår hos oss i dag», sa Thivya. «Tamilsk nyttår.»

«Og hos oss er det Vaisakhi», sa Harleen. «Det er innhøstingsfest i Punjab, og mange regner det som nyttår. For sikher er det noe mer også. Men det rekker jeg ikke å forklare før det ringer.»

Eskil slo opp i hageboka og skrev: *14. april. To nyttår. Rismel på stien. Spørre mer.*`,
  { f: morgen(), t: "Mønsteret heter **kolam**. Mange tamilske familier lager et foran døra for å ønske velkommen." },
], laer: ["hva mange hinduer tror om gud, sjelen og livet", "hva som skjer under en puja", "hva karma, dharma og ahimsa betyr", "hvorfor hinduer kan leve og tro ganske forskjellig"], del: [
  { navn: "Ett lys, mange farger", ferd: ["kr6-hinduisme"], km: "KM14609", antall: [1, 2, 2, 2, 2], inn: [
    `«Jeg kan bare si hvordan det er hos oss», sa Thivya på vei til skolen. «Andre hinduer gjør det på andre måter.»

Det er en god start. **Hinduismen** har over en milliard tilhengere, og de fleste bor i India og Nepal. Ingen enkelt person startet den, og den har ingen felles leder. Mange hinduer kaller sin egen religion *sanatana dharma*, som betyr omtrent «den evige ordenen».

Familien til Thivya er tamiler fra byen Jaffna, nord på Sri Lanka. Der var det krig fra 1983 til 2009, og mange flyktet. Noen tusen kom til Norge. Tamiler har bygd templer blant annet i Oslo, Bergen og Trondheim.`,
    { f: F.kart("asia", { utsnitt: [2, 62, 38, 122], punkt: [["Jaffna", 9.66, 80.01, "rod", "h"], ["Varanasi", 25.32, 82.97, "gronn", "h"], ["Bali", -8.4, 115.1, "bla", "v"]].slice(0, 2), farg: { IN: "oransje", NP: "oransje", LK: "gul" }, d: -1, maks: 470 }), t: "India og Nepal, der de fleste er hinduer, er oransje. Sri Lanka er gult. **Varanasi** ligger ved den hellige elva Ganges." },
    `### Gud i mange former
Er det én gud eller mange? Mange hinduer svarer ja på begge deler. De tror at det finnes én kraft bak alt som er til, og den heter **brahman**. Gudene er måter brahman viser seg på, slik at mennesker kan bli glade i dem og snakke med dem.`,
    { f: glass(), t: "Et bilde på tanken: Lyset er ett, men glasset gir det mange farger." },
    `Du kan høre om hundrevis av guder og gudinner. Noen er kjent nesten overalt:

- **Brahma** skaper verden, **Vishnu** holder den oppe, og **Shiva** løser den opp så noe nytt kan begynne.
- **Lakshmi** er gudinnen for lykke og rikdom.
- **Ganesha** har elefanthode. Mange ber til ham når de skal begynne på noe nytt, for han rydder hindringer av veien.
- **Murugan** er sønn av Shiva og særlig viktig for tamiler. Han har et spyd og rir på en påfugl.

I fortellingene kommer Vishnu til jorda i en skikkelse når verden trenger hjelp. En slik skikkelse heter **avatar**. Rama og **Krishna** er avatarer av Vishnu.`,
    { f: F.bilde("hinduguder", { navn: true, anim: false, maks: 430 }), t: "Ganesha, Lakshmi og Krishna, slik mange hinduer framstiller dem. Alt på bildet betyr noe. **Hva har de i hendene?**" },
    `De fleste har en gud familien er ekstra glad i. Noen setter Vishnu øverst, og den retningen heter **vishnuisme**. Andre setter Shiva øverst, i **shivaismen**. I **shaktismen** er den store gudinnen viktigst. Hjemme hos Thivya er det Murugan som har den fineste plassen på hylla.

### Puja på parsell 7
En **puja** er en bønnestund der man tar imot guden som en gjest. Den kan holdes i et tempel, der en prest leder den, eller hjemme ved et lite alter. Bildet eller statuen av guden heter **murti**.`,
    { les: "Søndag morgen", av: "Thivya, 12 år", tekst: `Først dusjer vi. Det er regel nummer én, også når det er kaldt.

Ammamma tenner lampa. Jeg ringer med den lille klokka, og lillebroren min får ikke lov, for han slutter aldri. Så legger vi fram det vi har: blomster, en banan, litt ris med melk. Tagetesen er fra parsellen vår.

Ammamma fører lyset i en sirkel foran Murugan. Det heter **aarti**. Etterpå holder vi hendene over flammen et øyeblikk og stryker dem over ansiktet.

Til slutt får vi maten tilbake. Nå heter den **prasad**, og da er den velsignet. Den smaker som ris med melk. Men det er noe annet med den, synes jeg.

Mamma ber hver dag. Pappa sier at han ber når han hører på musikk. Jeg vet ikke helt hva jeg gjør ennå, men jeg liker å være der.` },
    { regel: "Hinduismen har ingen grunnlegger og ikke én bok som alle følger. De eldste tekstene heter **Vedaene** og er rundt tre tusen år gamle. En av de mest leste er **Bhagavadgita**, en samtale mellom krigeren Arjuna og Krishna.", navn: "Mange bøker" },
    { f: F.bilde("puja", { navn: true, anim: false, maks: 460 }), t: "Et husalter. **Finn igjen tre av tingene Thivya fortalte om.**" },
    { gjor: "Lag din egen kolam på et mørkt ark med hvit fargeblyant, eller med kritt på asfalten.\n\n1. Sett ni prikker, tre og tre.\n2. Tegn en bue rundt hver prikk, så buene møtes.\n3. Tegn større buer på utsiden.\n\nAmmamma bruker rismel med vilje. Maur og småfugler kan spise det, og da har noen andre fått frokost også.", f: steg(), bred: true, navn: "Lag en kolam" },
    { tenk: "Noen sier at hinduer tilber statuer. Hva ville Thivya kunne svart?", svar: "Eksempel: At de ikke ber til steinen eller messingen, men til guden som er til stede i bildet. Murtien hjelper dem å møte guden." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene?\na) murti\nb) prasad\nc) avatar", svar: "a) et bilde eller en statue av en gud b) velsignet mat fra en puja c) en skikkelse en gud tar når den kommer til jorda" },
    { grad: 3, sp: "Hvorfor kan en hindu svare ja både når du spør om det finnes én gud, og når du spør om det finnes mange?", linjer: 3, svar: "Fordi mange hinduer tror at det finnes én kraft, brahman, bak alt. De mange gudene er ulike former av den." },
    { grad: 4, sp: "I familien til Thivya ber moren hver dag, faren når han hører på musikk, og Thivya er usikker. Hva forteller det deg om å skrive «hinduer gjør slik»?", linjer: 3, svar: "Eksempel: At folk er forskjellige også i samme familie. Det er bedre å skrive «mange hinduer» eller «noen hinduer», eller å fortelle hvem det gjelder." }
  ] },
  { navn: "Sneglene", ferd: [], km: "KM14609 KM14604", inn: [
    `I mai kom de brune sneglene. De spiste spinaten på parsell 2 og kålen på parsell 7, og en natt tok de alle basilikumplantene til Nok.

Kåre har en metode. Den innebærer en saks.

Bestemoren til Thivya har en annen. Hver kveld gikk hun ut med lommelykt, plukket sneglene forsiktig opp i ei bøtte og bar dem ned til skogen ved elva.`,
    { f: natt(), t: "Torsdag 14. mai, halv elleve på kvelden." },
    `«Hun vil ikke skade dem», sa Thivya. «Det heter **ahimsa**. Det betyr å ikke skade noe levende.»

For mange hinduer henger dette sammen med hva et liv er. De tror at alt levende har en sjel, **atman**. Når kroppen dør, blir sjelen født på nytt i en ny kropp. Det kan være et menneske, men det kan også være et dyr. Dette kretsløpet heter **samsara**.

### Handlinger setter spor
Mange hinduer tror at det neste livet avhenger av det man gjør nå. Handlinger og følgene av dem heter **karma**. Gode handlinger gir gode følger, og onde handlinger gir vonde, i dette livet eller et senere.

Målet for mange er å bli fri fra kretsløpet, så sjelen kan forenes med brahman. Den friheten heter **moksha**.`,
    { f: F.bilde("samsara", { navn: true, anim: false, maks: 480 }), t: "Samsara tegnes ofte som et hjul. **Hvor på tegningen er moksha?**" },
    { feil: "«Karma betyr at alt er bestemt på forhånd.»", rett: "Det er nesten omvendt. Mange hinduer mener at det du gjør, forandrer det som kommer. Derfor er valgene dine viktige. Du kan heller ikke se på en som har det vondt, og vite hvorfor. De fleste hinduer ville sagt at din oppgave er å hjelpe." },
    `Alle har også en **dharma**. Det er oppgavene og pliktene dine, og de er ikke like for alle. En lege skal helbrede, foreldre skal ta seg av barna, og en elev skal lære.

I India har folk lenge vært delt i **kaster**, grupper man blir født inn i. Noen har stått høyt og fått alle fordelene, og andre er blitt behandlet svært dårlig. Siden 1950 har den indiske grunnloven forbudt å gjøre forskjell på folk på grunn av kaste. Likevel skjer det fortsatt, og mange hinduer arbeider for å få slutt på det.

### Å ikke skade er også en kraft
**Mahatma Gandhi** gjorde ahimsa til en måte å kjempe på. I 1930 styrte britene India, og de la skatt på salt. Vanlige folk hadde ikke lov til å lage sitt eget. Gandhi gikk 390 kilometer til havet, og flere og flere ble med. Da han kom fram, bøyde han seg og tok opp litt salt fra stranda. Tusenvis gjorde det samme, og fengslene ble fulle. De som gikk sammen med Gandhi, hadde lovet å ikke slå tilbake.`,
    { f: F.flyt(["Gandhi går mot havet", "Mange slutter seg til", "Folk lager salt selv", "Titusenvis blir arrestert", "Hele verden følger med"]), t: "Saltmarsjen i 1930. India ble fritt i 1947." },
    `### Et problem i ei bøtte
Så var det sneglene. «Hun kan ikke slippe dem ut i skogen», sa Berit, som var biologilærer før hun ble pensjonist. «Brunskogsneglen kom til Norge med planter fra utlandet i 1980-årene. Der ute spiser den opp maten til andre dyr.»

Ammamma satte ned bøtta. Hun tenkte lenge.

«Så hvis jeg lar dem leve, skader de noen», sa hun. «Og hvis jeg ikke lar dem leve, skader jeg dem.»

«Ja», sa Berit. «Det var nå dumt.»`,
    { tab: [["Forslag", "Hvem får det bedre?", "Hvem får det verre?"], ["Kåre klipper dem med saks. De dør med en gang.", "plantene og de andre dyrene", "sneglene"], ["Ammamma slipper dem ut ved elva.", "sneglene", "dyr og planter i skogen"], ["De setter en høy kant rundt hvert bed.", "plantene, og sneglene lever", "naboene, som får flere snegler"], ["Folk tåler at noe blir spist.", "sneglene", "de som trenger maten fra hagen"]], t: "Fire forslag fra oppslagstavla. Ingen av dem er bare bra." },
    { snakk: "Sett dere i grupper på fire. Hver får ett forslag fra tabellen og skal forsvare det i ett minutt, også om dere er uenige.\n\na) Hvilken grunn var vanskeligst å svare på?\n\nb) Finnes det et femte forslag?\n\nc) Har en snegl like stor rett til å leve som en ku? Hvorfor, eller hvorfor ikke?", navn: "Snegleretten" },
    `De ble enige om kantene. Kåre skar dem til av gammelt blikk. Alle gikk ut sammen om kvelden og plukket det som var innenfor, og hva som skjedde med innholdet i bøtta, fikk hver parsell avgjøre selv.

Ammamma satte sin utenfor døra til Berit. «Hun kan biologi», sa hun. «Hun får bestemme.»

Mange hinduer spiser ikke kjøtt på grunn av ahimsa. Andre gjør det. Hjemme hos Thivya spiser de fisk, men aldri på fredager.`,
    { tenk: "Ammamma ville la være å skade noen. Hvorfor ble det vanskelig?", svar: "Fordi begge valgene førte til skade. Lot hun sneglene leve i skogen, ville de ta maten fra andre dyr. Drepte hun dem, skadet hun sneglene. Da må man veie hvilken skade som er verst." }
  ], oppg: [
    { grad: 1, sp: "Koble ordet til riktig forklaring.\na) samsara\nb) karma\nc) moksha\nd) ahimsa", f: kortrad([{ t: "1", u: ["handlinger og", "følgene av dem"] }, { t: "2", u: ["å ikke skade", "noe levende"] }, { t: "3", u: ["fri fra", "kretsløpet"] }, { t: "4", u: ["fødsel, død og", "ny fødsel"] }], { w: 190, h: 100, maks: 640 }), bred: true, svar: "a) 4 b) 1 c) 3 d) 2" },
    { grad: 2, sp: "Hva gjorde Gandhi da han kom fram til havet, og hvorfor var det forbudt?", linjer: 2, svar: "Han tok opp salt fra stranda. Britene hadde bestemt at folk ikke fikk lage sitt eget salt, for de tok skatt på det." },
    { grad: 3, sp: "Hvorfor kan tanken om samsara få noen til å slutte å spise kjøtt?", linjer: 3, svar: "Hvis sjelen kan bli født på nytt i et dyr, er dyr og mennesker nært knyttet til hverandre. Da vil mange ikke skade dyr. Tanken heter ahimsa." },
    { grad: 4, sp: "En på nettet skriver: «Han er fattig. Det er karmaen hans, så vi trenger ikke å hjelpe.» Skriv et svar som bruker ordet *dharma*.", linjer: 4, svar: "Eksempel: Du kan ikke vite hvorfor noen er fattig. Mange hinduer mener at det er din dharma, altså din plikt, å hjelpe den som trenger det. Lar du være, er det også en handling som får følger." },
    { grad: 5, sp: "Hva ville du gjort med sneglene? Velg en løsning, gi to grunner og svar på én innvending.", linjer: 6, svar: "Eksempel: Jeg ville satt opp kanter og drept dem som var innenfor, så raskt som mulig. Brunskogsneglen skader naturen, og folk trenger maten. Noen vil si at det er galt å drepe dyr. Derfor ville jeg ikke drept flere enn nødvendig. Et annet godt svar: Jeg ville bare bygd kanter rundt bedene. Da skader jeg ingen, og maten får være i fred. Noen vil si at sneglene da går til naboen. Derfor måtte alle ha bygd kanter sammen." }
  ] }
], sam: [
  "Hinduismen har over en milliard tilhengere. Den har ingen grunnlegger og ingen felles leder.",
  "Mange hinduer tror på én kraft, brahman, som viser seg i mange guder og gudinner.",
  "En puja er en bønnestund med lys, blomster og mat foran bildet av en gud.",
  "Samsara er kretsløpet av fødsel og død. Karma er handlinger og følgene av dem. Moksha er å bli fri.",
  "Ahimsa er å ikke skade noe levende. Gandhi brukte det i kampen for et fritt India.",
  "Hinduer lever og tror forskjellig, også i samme familie."
], samf: fig(700, 150, "<g transform=\"translate(350 78)\">" + R(-340, -72, 680, 144, "#8a4a35", 14) + G(0, 0, 1, kolam(.58, "#fffaf0")) + G(-190, 0, 1, kolam(.58, "#f3c98a")) + G(190, 0, 1, kolam(.58, "#f3c98a")) + "</g>", { maks: 520, alt: "Tre kolammønstre på rekke" }) };
return [kap]; }];
}
