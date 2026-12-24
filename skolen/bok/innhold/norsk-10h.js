/* Norsk 10, kapittel 8: Det de ser (l10-sammensatt, s10-uttrykk). Alle bilder, forsider, plakater og manus er laget for boka. foto10 kommer fra kapittel 7. I det hele fotografiet står det et hvitt bord blant de brune ved døra. Ingen i boka nevner det før kapittel 12, og fasiten skal heller ikke gjøre det. */
{
const { nn, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, avis10, manus10, igjen10, saaLangt10, foto10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10, BRUN10, BRUNM10, GULV10 } = BOKER["norsk-10"].v;
const hode = (x, y, r, f, haar) => c10(x, y, r, f) + p10(`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`, haar);
const stol = (x, y, s = 1, f = "#59605f") => p10(`M${x} ${y}h${34 * s}M${x + 3 * s} ${y}V${y + 34 * s}M${x + 31 * s} ${y}V${y + 34 * s}M${x} ${y}V${y - 36 * s}`, "none", f, 4 * s) + r10(x - 4 * s, y - 40 * s, 9 * s, 24 * s, f, 3);
// Lysbilde 3, slik det ikke skal være
const lysbilde3 = () => ark10(640, 360, r10(0, 0, 640, 360, "#5b2a86") + p10("M0 360L640 120V360Z", "#d6408f") + p10("M0 0H640L0 150Z", "#f0b429") + t10(320, 48, "Vår reise!!!", { s: 40, v: 900, f: "#ffffff" }) + [["• Vi har lært mye om hverandre", 92], ["• Samhold er viktig for alle", 122], ["• Ulikhet er en styrke", 152], ["• Sammen er vi sterke", 182]].map(([s, y], i) => t10(24, y, s, { s: 20, a: "start", v: 600, f: ["#111111", "#c8102e", "#0b3d91", "#111111"][i] })).join("") + [212, 232, 252, 272, 292].map((y, i) => r10(34, y - 8, 250 - i * 17, 8, "#ffffff", 2, 'opacity=".75"')).join("") + `<g transform="translate(470 190)">${c10(0, 0, 72, "#2a9d8f")}${p10("M0 0V-72A72 72 0 0 1 62 36Z", "#e76f51")}${p10("M0 0L62 36A72 72 0 0 1 -20 69Z", "#e9c46a")}</g>` + r10(370, 280, 210, 64, "#fff", 4) + t10(475, 306, "«Hjerter som våger»", { s: 18, f: "#5b2a86", v: 700 }) + t10(475, 331, "(Wergeland)", { s: 17, f: "#5b2a86" }) + [[600, 30], [38, 336], [604, 330], [330, 230]].map(([x, y]) => p10(`M${x} ${y - 18}l5 12 13 1-10 8 4 13-12-8-12 8 4-13-10-8 13-1Z`, "#ffe066", "#b38600", 1.5)).join(""), "Et rotete lysbilde med mange farger, fire kulepunkter, et sektordiagram uten tall, et sitat og fire stjerner.", 560);
const scene = () => { const pers = (x, y, skjorte, haar, hud) => r10(x - 17, y - 52, 34, 58, skjorte, 12) + p10(`M${x - 9} ${y + 6}V${y + 40}M${x + 9} ${y + 6}V${y + 40}`, "none", "#39424a", 9) + c10(x, y - 70, 17, hud) + p10(`M${x - 17} ${y - 70}A17 17 0 0 1 ${x + 17} ${y - 70}Z`, haar); return ark10(640, 300, r10(0, 0, 640, 228, "#e7e1d2") + r10(0, 228, 640, 72, "#b98f5e") + p10("M0 228H640", "none", "#7e5e39", 3) + [0, 26, 52, 556, 582, 606].map(x => p10(`M${x} 0Q${x + 14} 110 ${x + 4} 228H${x + 26}Q${x + 34} 110 ${x + 24} 0Z`, "#8c3330", "#6e2624", 1.5)).join("") + r10(220, 176, 200, 14, BRUN10, 2, `stroke="${BRUNM10}" stroke-width="2"`) + p10("M238 190V258M402 190V258", "none", BRUNM10, 9) + pers(180, 218, "#d98f3c", "#4a3324", "#f0c9a4") + pers(450, 218, "#3f7cac", "#c8954a", "#f3d3b5") + pers(518, 218, "#2f3437", "#5a4634", "#e8bd98") + t10(180, 118, "Halvard", { s: 19, v: 700, f: "#1b1b1b" }) + t10(446, 118, "Iben", { s: 19, v: 700, f: "#1b1b1b" }) + t10(514, 94, "tolken", { s: 19, v: 700, f: "#1b1b1b" }) + t10(320, 40, "Ingen lerret", { s: 20, v: 500, f: "#6d6552" }), "Skisse av scenen: Halvard til venstre og Iben til høyre for et brunt bord. Tolken står ved siden av Iben. Det er ikke noe lerret.", 600); };
// Fire ruter uten ord
const ruter = () => { const R = (i, inni) => { const x = i % 2 * 326, y = Math.floor(i / 2) * 226; return `<svg x="${x}" y="${y}" width="314" height="214" viewBox="0 0 314 214">${r10(0, 0, 314, 214, "#f6efdd")}${inni}${r10(1.5, 1.5, 311, 211, "none", 0, `stroke="${SV10}" stroke-width="3"`)}</svg>`; };
  const rygg = (x, f, h) => p10(`M${x - 24} 134Q${x - 24} 92 ${x} 92T${x + 24} 134Z`, f) + c10(x, 74, 17, h);
  return ark10(640, 440, R(0, r10(0, 130, 314, 84, GULV10) + [36, 90, 144, 198, 252].map((x, i) => rygg(x, ["#3f7cac", "#8aa39b", "#c4697a", "#5f6f94", "#a6865a"][i], ["#5a3b22", "#222", "#c49a4b", "#7a4b2a", "#3b2a20"][i])).join("") + r10(10, 128, 294, 15, "#fdfdfb", 2, 'stroke="#98a19e" stroke-width="2"') + p10("M214 214Q214 150 262 150T310 214Z", "#3f7cac") + c10(262, 126, 31, "#c8954a")) +
    R(1, r10(0, 140, 314, 74, GULV10) + r10(24, 20, 70, 80, "#b9d6e6", 0, 'stroke="#fff" stroke-width="6"') + r10(220, 20, 70, 80, "#b9d6e6", 0, 'stroke="#fff" stroke-width="6"') + p10("M148 142Q148 114 160 114T172 142Z", "#7a4f8f") + c10(160, 103, 11, "#8a5a3c") + p10("M148 106Q148 88 160 88T172 106Q160 96 148 106Z", "#7a4f8f") + r10(112, 140, 100, 9, BRUN10, 1) + p10("M122 149V178M202 149V178", "none", BRUNM10, 5) + r10(166, 132, 14, 8, ROD10, 1)) +
    R(2, r10(0, 0, 314, 214, "#e4dcc8") + p10("M118 214V70Q118 58 130 58H204Q216 58 216 70V214", "none", "#59605f", 13) + r10(120, 66, 94, 62, "#59605f", 9) + p10("M314 34Q262 42 232 52Q206 48 186 54Q176 58 180 66Q190 72 208 70L182 78Q176 84 184 90L214 88Q236 92 256 82Q286 76 314 80Z", "#f0c9a4", "#c79a70", 2.5) + p10("M36 176Q58 170 78 176M28 194Q56 186 84 194M44 158Q60 154 74 158", "none", SV10, 4)) +
    R(3, r10(0, 0, 314, 214, BRUN10) + p10("M0 54Q150 40 314 58M0 128Q170 118 314 134M0 190Q140 182 314 196", "none", BRUNM10, 2.5, 'opacity=".55"') + r10(54, 58, 84, 58, ROD10, 9, 'stroke="#7d1f1b" stroke-width="3"') + r10(176, 96, 84, 58, NES10, 9, 'stroke="#123f63" stroke-width="3"') + c10(96, 152, 17, "#fff", 'stroke="#9aa" stroke-width="3"') + c10(218, 62, 17, "#fff", 'stroke="#9aa" stroke-width="3"')), "Tegneserie i fire ruter uten ord. 1: Fem rygger ved et fullt bord, og en hodefasong i forgrunnen. 2: En jente alene ved et brunt bord, langt unna. 3: Nærbilde av en hånd på en stolrygg, med bevegelsesstreker. 4: Bordplata sett ovenfra med to matbokser og to glass.", 620); };
const plakatA = () => ark10(300, 400, r10(0, 0, 300, 400, "#bfe3f5") + c10(236, 62, 36, "#ffd84d") + p10("M0 290Q90 240 160 282T300 262V400H0Z", "#8cc152") + [[74, "#e4572e"], [150, "#2e86ab"], [226, "#f3a712"]].map(([x, f]) => p10(`M${x} 268V312M${x} 280L${x - 26} 246M${x} 280L${x + 26} 246M${x} 312L${x - 14} 342M${x} 312L${x + 14} 342`, "none", f, 10) + c10(x, 238, 19, "#ffe0bd") + p10(`M${x - 8} 242Q${x} 252 ${x + 8} 242`, "none", "#7a4b2a", 3)).join("") + t10(150, 124, "VELKOMMEN", { s: 32, v: 900, f: "#0b3d5c" }) + t10(150, 156, "TIL NESBOTN!", { s: 27, v: 900, f: "#0b3d5c" }) + r10(0, 358, 300, 42, "#0b3d5c") + t10(150, 385, "Sammen skaper vi framtiden", { s: 18, v: 700, f: "#fff" }), "Plakat A: sol, grønn bakke og tre like, smilende figurer med armene i været. Tekst: Velkommen til Nesbotn! Sammen skaper vi framtiden.", 300);
const plakatB = () => ark10(300, 400, r10(0, 0, 300, 400, "#efe9da") + r10(0, 236, 172, 17, BRUN10) + p10("M22 253V360M150 253V360", "none", BRUNM10, 10) + `<g transform="rotate(8 230 280)">${stol(206, 288, 2.1, "#4a5452")}</g>` + p10("M176 366Q190 361 204 364", "none", "#a89f88", 4) + t10(34, 92, "Ledig.", { s: 44, a: "start", v: 700, f: SV10 }), "Plakat B: nesten tom flate. Nederst et stykke av et brunt bord og en stol som er dratt ut. Tekst: Ledig.", 300);
const LYD = nn(`HODAN|Dette er lyden av kantina på Nesbotn klokka ti på tolv. (Stolar. Mange røyster.) Ein halv time seinare er lyden slik. (Eit kjøleskap. Ei klokke.)
HODAN|Eg heiter Hodan, og i dag har eg med meg ein som høyrer begge delar, kvar einaste dag.
JOSTEIN|Eg er reinhaldar. Men det er sant at eg lyttar òg.
HODAN|Kva høyrer du?
JOSTEIN|I haust høyrde eg kven som gjekk. Dei frå Nes dytta stolen inn. Dei frå Botn lyfte han.
HODAN|Og no?
JOSTEIN|No er det berre stolar.
HODAN|Kva er den finaste lyden du veit?
JOSTEIN|Torsdag kveld. Då skal golvet vaskast, og alt må ut på gangen. Når rommet er tomt, blir det ekko. Då syng eg.
HODAN|Kva syng du?
JOSTEIN|Det tek vi ikkje på radio.`);

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Det de ser", f: aapner10(8), laer: ["å analysere hvordan bilde og ord virker sammen", "å spørre hva som er utenfor bildet", "å velge uttrykksform og begrunne valget for en bestemt mottaker", "å fortelle det samme som tegneserie og som lyd"],
  inn: [`Torsdag 4. mars hadde Iben laget lysbilder. Det var fjorten. Hun viste dem på veggen i klasserommet og snakket til.

Vilde satt helt stille gjennom de tre første. Så gikk hun fram og stilte seg midt i lyset fra prosjektøren.

«Lukk øynene», sa hun til Halvard. «Fortell hva som står på veggen.»

«Du sa at eg skulle lukke dei.»

«Nettopp», sa Vilde. «Mamma og pappa kommer til å se på tolken når dere snakker. Hele tida. Peker dere på et bilde, må de velge. De har bare ett sett øyne.»

Det ble stille i en annen lengde enn vanlig. Så sa Iben: «Hvor mange lysbilder kan vi ha, da?»`],
  del: [
    { navn: "Utsnittet", ferd: ["l10-sammensatt"], km: "KM14192 KM14189 KM14197", inn: [
      `En **sammensatt tekst** bruker flere uttrykk samtidig: ord, bilder, farger, tall, lyd og plassering. Meningen ligger ikke i bildet alene eller i ordene alene, men i det som skjer mellom dem.

Vildes bilde fra 18. september har vært trykt to ganger. Her er begge:`,
      { rad: [{ f: `<div style="padding-right:7px">` + avis10("Skoleavisa", "uke 38", "Hvem flyttet det?", "", "I dag sto det et brunt bord ved vinduet. Ingen vet hvorfor.", { b: 330, bilde: foto10(false, { vb: "225 150 200 126", alt: "Utsnitt: bare det brune bordet med en rød matboks.", ramme: 0 }) }) + "</div>", t: "Nært. Ett bord." }, { f: `<div style="padding-right:7px">` + avis10("Fjordnytt", "21. september", "Splittet fra første dag", "", "Elevene på Nesbotn velger hver sin side av rommet.", { b: 330, bilde: foto10(false, { vb: "0 0 384 242", alt: "Utsnitt: vinduene, tomme stoler og tre bord.", ramme: 0 }) }) + "</div>", t: "Langt unna. Ingen mennesker." }] },
      `Det er det samme fotografiet. I det første er bordet et **symbol**. Alt annet er skåret bort, så vi stirrer på det og lurer. I det andre er bordet en detalj i et tomt rom, og overskriften forteller at tomheten betyr *splittet*. Bildet ble tatt klokka tjue over to. Rommet var tomt fordi skoledagen var slutt.

Ingen av avisene har løyet om hva som er på bildet. De har valgt et **utsnitt**.

### Tre måter å spille sammen på`,
      { tab: [["", "Hva ordene gjør", "Eksempel med et bilde av en stol"], ["**Forankrer**", "sier hva vi skal se", "«Stolen er fra 1962.»"], ["**Utvider**", "legger til noe bildet ikke viser", "«Her pleide farfar å sitte.»"], ["**Motsier**", "sier det stikk motsatte", "«Fullt hus.»"]] },
      `Bildet er det samme i alle tre. Prøv å se det for deg med hver av tekstene. I den andre blir stolen trist. I den tredje blir den ironisk. En bildetekst er altså aldri bare en merkelapp. Den bestemmer hva bildet *er*.

### Bilder argumenterer

Bilder bruker de samme appellformene som taler. Et diagram med kilde virker på fornuften (**logos**). Et ansikt i nærbilde virker på følelsene (**patos**). En hvit frakk, en logo eller et pent gammelt segl skal gi tillit (**etos**). Forskjellen er farten. En påstand i ord kan du være uenig i mens du leser. Et bilde har virket før du rekker å tenke.

Du har alt sett et godt eksempel. *Brudeferd i Hardanger* fra kapittel 3 viser blank fjord, høye fjell, stavkirke og festkledde folk. Maleriet sier ikke «Norge er vakkert og samlet». Det *viser* det, i en tid da mange ønsket at det skulle være sant. Husmenn med grøt er utenfor bildet.

### Slik analyserer du

Gå gjennom fire trinn, i denne rekkefølgen:

1. **Hva** ser jeg? Beskriv som for en i telefonen.
2. **Hvordan** er det laget? Utsnitt, vinkel, farger, lys, plassering, skrift.
3. **Virkning:** Hva gjør hvert valg med den som ser?
4. **Hensikt:** Hvem har laget det, for hvem, og hva vil de?

Og så det femte spørsmålet, som de fleste glemmer: **Hva får jeg ikke se?** Her er hele bildet, slik det ligger på Vildes maskin:`,
      { f: foto10(true), t: "Kantina, fredag 18. september kl. 14.20. Foto: Vilde." },
      { eks: "Skriv et avsnitt som analyserer forsiden i Fjordnytt.", f: null, los: ["**Hva:** Et rom med høye vinduer, tre bord og tomme stoler. Overskriften er *Splittet fra første dag*.", "**Hvordan:** Bildet er tatt på avstand. Det finnes ingen mennesker i det, og gulvet tar stor plass.", "**Virkning:** Tomrommet blir et bilde på avstand mellom folk. Overskriften forankrer den tolkningen.", "**Hensikt:** Avisa vil ha oss til å tenke at sammenslåingen gikk dårlig. Et spørsmål i overskriften ville ha vært mer åpent.", "**Avsnittet:** «Fotografiet viser et tomt rom med et stort, blankt gulv i forgrunnen. Fordi overskriften er *Splittet fra første dag*, leser vi tomheten som avstand mellom elevene. Bildet er imidlertid tatt etter skoletid. Avisa bruker altså patos, og det som kunne ha nyansert saken, nemlig klokkeslettet, er ikke nevnt.»"] },
      { feil: "Bildet viser et rom med bord. Fargene er lyse. Det er fint.", rett: "Bildet viser et rom uten mennesker. De lyse fargene og det store gulvet får rommet til å virke tomt, og sammen med overskriften blir tomheten et tegn på uvennskap.\n\nHvert trekk du nevner, må få et *fordi* eller et *derfor*." },
      `### Bilder av noe som aldri har vært der

I dag kan et bilde vise noe som ikke har skjedd. En maskin kan lage et fotografi av en kantine som ikke finnes, med elever som ikke finnes, i godt lys. Før kunne man lure folk med utsnittet, og det kan man fortsatt. Nå må du i tillegg spørre om det finnes noe utenfor bildet i det hele tatt. Spørsmålene er de samme som i kapittel 7: Hvem har tatt det? Når? Hvor ble det vist første gang?`,
      { regel: "- **Hva? Hvordan? Virkning? Hensikt?** Og så: *Hva er utenfor?*\n- Ordene kan **forankre**, **utvide** eller **motsi** bildet.\n- Bruk ordene: *utsnitt, vinkel, farge, lys, blikkfang, kontrast, plassering, symbol*.\n- Bilder har etos, patos og logos, de også.", navn: "Å analysere sammensatte tekster" }
    ], oppg: [
      { grad: 1, sp: "Forankrer, utvider eller motsier teksten bildet?\na) Bilde av regnvær: «Endelig sommer!»\nb) Bilde av en bro: «Broa åpnet i 1934.»\nc) Bilde av en sykkel: «Den sto der i elleve år etterpå.»", svar: "a) Motsier. b) Forankrer (teksten sier hva vi ser). c) Utvider." },
      { grad: 2, sp: "Se på det hele fotografiet. Skriv ned minst fem ting som ikke var med i utsnittet i kapittel 7.", svar: "For eksempel døra, dørhåndtaket, flere bord, flere stoler og blanke striper på gulvet. Skriv ned alt du ser, også det du ikke vet om betyr noe. Ta vare på lista." },
      { grad: 3, sp: "Skriv tre bildetekster til det hele fotografiet: én som forankrer, én som utvider og én som motsier.", svar: "Forankrer: «Kantina på Nesbotn, fredag 18. september.» Utvider: «Tidligere samme dag hadde to elever spist lunsj sammen her for første gang.» Motsier: «Skolens livligste rom.»" },
      { grad: 4, sp: "Velg en reklameplakat, et bokomslag eller en filmplakat. Analyser den på 150 ord med de fem spørsmålene. Bruk minst fire fagord.", svar: "Et godt svar knytter hvert trekk til en virkning og sier hvem mottakeren er. Det nevner noe som er utelatt: Reklamen for en bil viser sjelden kø, og reiseselskapet viser sjelden flyplassen." },
      { grad: 5, sp: "Finn to medier som har skrevet om den samme saken med ulike bilder (eller ulike utsnitt). Sammenlign på 200–250 ord. Hva ville skjedd om de hadde byttet bilder?", svar: "Et godt svar begynner med et spørsmål til begge, for eksempel: Hvem er helten? Det sammenligner utsnitt, vinkel og bildetekst, oppgir kilde med dato for begge og prøver byttet i tankene. Hvis overskriften plutselig virker urimelig med det andre bildet, har du vist at det var bildet som argumenterte." }
    ], antall: 1 },
    { navn: "Fjorten lysbilder", ferd: ["s10-uttrykk"], km: "KM14189 KM14199 KM14188", inn: [
      `Dette var lysbilde nummer tre:`,
      { f: lysbilde3(), t: "Det tok to timer å lage." },
      `«Kva skal dei sjå på medan du snakkar?» spurte Åsne. Det var det eneste hun sa, og det er det viktigste spørsmålet i hele dette delkapitlet.

Når noen skal lese og lytte samtidig, gjør de ingen av delene ordentlig. Står det samme på veggen som du sier, er du overflødig. Står det noe annet, er du en forstyrrelse.

### To spørsmål til hvert valg

- **Hva** velger jeg?
- **Hvorfor** virker det på *denne* mottakeren?

«Fordi det er fint» er ikke et svar på det andre. «Fordi de som sitter bakerst, må kunne lese det» er et svar. Hver uttrykksform har sin egen styrke:`,
      { tab: [["Uttrykk", "Er best til", "Er dårlig til"], ["**Skrift**", "å forklare, gi grunner, bli lest om igjen", "å bli lest mens noen snakker"], ["**Bilde**", "å vise, gi stemning, bli husket", "å si *ikke*, *hvis* og *derfor*"], ["**Lyd og stemme**", "nærhet, dialekt, pauser", "å gi mange tall"], ["**Film**", "bevegelse og hvordan noe gjøres", "å la mottakeren bestemme farten"], ["**Figur**", "tall og sammenhenger", "å vise hvordan det føltes"]] },
      `Legg merke til hva et bilde ikke kan. Du kan tegne en hund. Du kan ikke tegne *det er ingen hund her*. Nektelser, betingelser og årsaker trenger ord. Derfor er det sjelden et spørsmål om bilde *eller* tekst. Det er et spørsmål om hvem som skal gjøre hvilken jobb.

### Rydde

De fjorten lysbildene ble gjennomgått som i en rettssal, men fortere:

- **Nr. 1, solnedgang med tittel.** «Hvor er den tatt?» spurte Vilde. Ingen visste det.
- **Nr. 7, søylediagram.** De blandede bordene måned for måned. Det var riktig, og det var pent. Men talen trengte bare ett tall.
- **Nr. 9, bildet av bordet.** Alle i salen hadde sett det før.
- **Nr. 12, sitatet av Wergeland.** Der ble det litt stille.
- **Nr. 14, «Takk for oppmerksomheten!»** «Vi har ikkje fått ho enno», sa Halvard.

Da de var ferdige, hadde de ingen igjen.

### Det som virker på en flate

Skal du lage en plakat, et lysbilde eller en forside, er det **layouten**, altså plasseringen, som avgjør om noen orker å se på den:

- **Ett blikkfang.** Øyet må vite hvor det skal begynne.
- **Luft.** Tomrom er ikke plass du har glemt å bruke.
- **Rette kanter.** La ting stå på linje.
- **Nærhet.** Det som hører sammen, står sammen.
- **Kontrast.** Mørk skrift på lys bunn, eller omvendt. Rødt på lilla kan nesten ingen lese, og noen kan ikke se det i det hele tatt.

Det siste handler om mer enn pynt. **Universell utforming** er å lage ting slik at flest mulig kan bruke dem. Gi bildene en tekst som kan leses opp, sett teksting på film, og la ikke farge være den eneste forskjellen på to ting. Vildes foreldre trenger å kunne se på tolken. Noen andre i salen ser ikke lerretet i det hele tatt.

### Det de endte med

«Det blir jo helt tomt», sa Iben. Hun så for seg scenen.

«K-kva om bordet står der?» sa Halvard.`,
      { f: scene(), t: "Halvards skisse. Den som ser på tolken, ser også bordet." },
      `Et ekte bord er større enn et bilde av et bord. Det trenger ikke strøm, det kan ses fra bakerste rad, og det konkurrerer ikke med tolken, for det flytter seg ikke. Når ordene sier *vi satte oss*, står det der allerede. I manus tok det fem ord.`,
      { eks: "Oppgaven er: *Lag en plakat som får flere til å bli tolk. Begrunn valgene dine.* Hvordan skriver du begrunnelsen?", f: null, los: ["**Mottaker:** Ungdommer på 16–19 år som går forbi i en korridor. De har tre sekunder.", "**Valg 1, bildet:** To hender midt i en bevegelse. *Hvorfor?* Hendene er språket. Et ansikt som smiler, kunne ha reklamert for tannkrem.", "**Valg 2, ordene:** «Hva sa hun nå?» *Hvorfor?* Spørsmålet gjør deg nysgjerrig, og det er slik det føles å ikke forstå.", "**Valg 3, det tomme:** Halve plakaten er hvit. *Hvorfor?* Alt annet i korridoren roper.", "**Det jeg valgte bort:** En liste over skoler. Den står på nettsiden, og plakaten har bare adressen. Å fortelle hva du *ikke* tok med, er ofte det sterkeste i en begrunnelse."] },
      { feil: "Jeg valgte blått fordi det er favorittfargen min.", rett: "Jeg valgte blått på hvitt fordi kontrasten gjør teksten lett å lese på avstand, og fordi blått er rolig og ikke gir en følelse av alarm.\n\nValget kan godt ha begynt med favorittfargen din. Begrunnelsen må handle om mottakeren." },
      { regel: "- Spør: **Hva skal de se på mens jeg snakker?**\n- La hver uttrykksform gjøre det den er best til.\n- Ett blikkfang, luft, rette kanter, nærhet, kontrast.\n- Begrunn med **mottakeren**, ikke med deg selv.\n- Fortell også hva du valgte bort.", navn: "Husk" },
      { f: igjen10(8) },
      { gjor: "**Din setning nr. 8.** Skriv en sceneanvisning på under ti ord til din egen tale. Hva skal de se? Er svaret «meg», holder det lenge." }
    ], oppg: [
      { grad: 1, sp: "Hvilken uttrykksform passer best?\na) Å vise hvordan man knyter en slipsknute\nb) Å la folk høre forskjell på to dialekter\nc) Å forklare hvorfor en regel ble endret", svar: "a) Film eller tegninger i rekkefølge. b) Lyd. c) Skrift. Andre svar kan være riktige hvis de er godt begrunnet." },
      { grad: 2, sp: "Finn fem feil ved lysbilde nummer tre, og forklar hva hver av dem gjør med den som ser. Ta med minst én som rammer dem som ser dårlig eller ikke skiller mellom farger.", svar: "For eksempel: Ingen blikkfang, så øyet vet ikke hvor det skal begynne. Rød og blå skrift på sterke farger er vanskelig å lese, særlig for den som ser dårlig eller ikke skiller mellom farger. Diagrammet har ingen tall eller navn, så det betyr ingenting. Teksten er så full av abstrakte ord at den kunne ha stått hvor som helst. Stjernene pynter, men sier ikke noe. Sitatet er falskt." },
      { grad: 3, sp: "Du har tall for antallet blandede bord i sju måneder. Når passer et linjediagram, når passer et søylediagram, og når passer det best med én setning?", svar: "Linjediagrammet viser utviklingen over tid. Søylediagrammet gjør det lett å sammenligne to måneder. Én setning passer når du bare trenger ett poeng, for eksempel i en tale: «I august var det ingen. Nå er det sju.»" },
      { grad: 4, sp: "Lag lysbilde nummer tre på nytt, eller begrunn at det skal bort. Lever en skisse og en begrunnelse på 80–100 ord.", svar: "En god løsning har ett bilde eller én kort linje og mye luft. Begrunnelsen handler om mottakerne i salen, nevner minst to av layoutreglene og sier hva som ble valgt bort. Velger du å stryke det, må du forklare hva talen gjør i stedet." },
      { grad: 5, sp: "Lag en plakat, en kort film eller en lydfil som får elever til å gjøre én bestemt ting (for eksempel å skyve inn stolen). Skriv en begrunnelse på 200 ord med mottaker, valg, virkning og det du valgte bort. Prøv den på tre personer, og fortell hva som skjedde.", svar: "Et godt svar ber om *én* ting, og den kan gjøres med en gang. Begrunnelsen bruker fagord (blikkfang, kontrast, utsnitt, appellform). Den siste delen er ærlig: Det er mer verdt å fortelle at to av tre misforsto, og hva du endret, enn å si at alle likte den." }
    ], antall: [0, 1, 1, 1, 0] },
    { navn: "Fire ruter og et ekko", km: "KM14189 KM14187 KM14199", inn: [
      `Halvard tegner når han ikke orker å snakke. Dette lå igjen på pulten hans:`,
      { f: ruter(), t: "Uten tittel. Uten ord." },
      `Les den én gang til, sakte. Hvor lang tid går det mellom rute 2 og 3? Tre sekunder, eller et kvarter? Det står ikke. Det er *du* som bestemmer det.

### Det som skjer mellom rutene

En **tegneserie** er bilder i en bestemt rekkefølge. Det viktigste foregår ofte i **mellomrommet**, den hvite stripa mellom to ruter. Der må leseren selv finne ut hva som har hendt. I rute 2 sitter en jente alene. I rute 4 står det to matbokser på bordet. Ingen rute viser at noen setter seg.

Tegneserier og **grafiske romaner** (lange tegneserier i bokform) har et eget sett med verktøy, og flere av dem er de samme som i film:`,
      { tab: [["Verktøy", "Her", "Virkning"], ["**Utsnitt**", "rute 1 nært, rute 2 langt unna", "trangt først, så ensomt"], ["**Synsvinkel**", "vi står bak den som leter", "vi leter også"], ["**Bevegelsesstreker**", "rute 3", "lyden av en stol, uten et eneste ord"], ["**Fugleperspektiv**", "rute 4", "vi ser det likt fordelt: to og to"]] },
      `Hadde Halvard skrevet «Hun satte seg, og det var fint» under den siste ruta, ville alt sammen ha falt sammen. Ordene hadde da fortalt det samme som bildet, bare dårligere.

### Den samme historien som lyd

Hodan ville ikke tegne. Hun hadde med opptaker. Skolen skulle ha en ny **podkast**, og hun tok første episode. En podkast er en lydfortelling som blir publisert på nett, og de som virker lettest, har ofte et manus.

Lyd kan noe bilder ikke kan. Vi hører *rommet*. Vi hører om folk smiler. En pause på to sekunder er uutholdelig lang, og derfor er den også nyttig. Til gjengjeld må lyttere få hjelp til det de ellers ville ha sett: hvem som snakker, hvor vi er, og hva som skjer. Se hvordan Hodan gjør det i de to første replikkene:`,
      { f: manus10(LYD.split("\n").map(l => l.split("|"))), t: nn("Utdrag fra «Lyden av ei kantine», episode 1") },
      `Legg også merke til hvordan hun spør. Ingen av spørsmålene hennes kan besvares med ja eller nei. **Åpne spørsmål** begynner gjerne med *hva, hvordan* og *hvorfor*. Et godt intervju blir likevel ikke best av spørsmålene du har skrevet ned. Det blir best av **oppfølgingsspørsmålene**, de du kommer på fordi du faktisk hører etter. Hodan innrømmet seinere at hun hadde vært for opptatt av ekkoet.`,
      { eks: "Hvordan kan scenen i de fire rutene fortelles som et lydstykke på 30 sekunder?", f: null, los: ["**Sted først:** *(Støy. Mange stemmer. Bestikk.)* Vi er i en kantine.", "**Trangt:** Støyen kommer nærmere. Noen sier «Det er fullt her» uten å være uvennlig.", "**Ensomt:** Støyen blir svakere, som om vi går bort fra den. Papir som brettes opp.", "**Vendepunktet:** *(En stol som dras.)* Ingen musikk. Ingen kommentar.", "**Slutt:** «Jeg har mat», sier en stemme. Stillhet i ett sekund. *(En matboks som åpnes.)*"] },
      { feil: "HODAN: Nå drar jeg ut stolen, og så setter jeg meg ned ved bordet, som er brunt.", rett: "*(En stol dras ut.)* HODAN: Dette er det brune.\n\nLa lyden gjøre jobben den kan. Si bare det lytteren ikke kan høre." },
      { regel: "- **Tegneserie:** Stol på mellomrommet. Ikke skriv det bildet viser.\n- **Lyd:** Sted, stemme, stillhet. Si hvem som snakker.\n- **Intervju:** åpne spørsmål, og lytt så godt at du kan følge opp.\n- Bytter du uttrykksform, må du bytte ut *noe* i historien også.", navn: "Husk" },
      { snakk: "Les intervjuet høyt i par. Hvilke oppfølgingsspørsmål ville dere ha stilt til Jostein? Lag minst fire, og diskuter hvilket som er best." }
    ], oppg: [
      { grad: 1, sp: "Hvilken rute (1–4) er tatt fra lengst avstand, og hvilken er nærmest?", svar: "Rute 2 er fra lengst avstand. Rute 3 er nærmest. Den viser bare en hånd og en stolrygg." },
      { grad: 2, sp: "Hvordan forstår vi at det er *to* som spiser i den siste ruta, selv om vi ikke ser et eneste menneske?", svar: "Det står to matbokser i ulike farger og to glass. Den røde kjenner vi igjen fra rute 2. Den andre må høre til den som dro ut stolen." },
      { grad: 3, sp: "Finn to steder i lydmanuset der *lyd* forteller noe som ikke blir sagt med ord.", svar: "Stolene og stemmene viser at kantina er full. Kjøleskapet og klokka viser at alle har gått, for de høres bare når det er stille." },
      { grad: 4, sp: "Skriv et lydmanus på 30–60 sekunder fra et sted du kjenner. Lytteren skal forstå hvor vi er, uten at noen sier det.", svar: "Et godt manus har lydene i parentes, få ord og en liten forandring underveis. Prøv det på en medelev: Kan hen gjette stedet før halvveis?" },
      { grad: 5, sp: "Velg en scene fra en novelle du har lest i år. Lag den om til seks ruter (strekmennesker holder) eller til et lydstykke. Skriv 150 ord om hva du måtte ta bort, og hva du måtte finne på.", svar: "Et godt svar viser at uttrykksformen har styrt valgene. *Tanker* er vanskeligst å få med. De må bli til en handling, et ansikt eller en pause. Skal du vise at tida går, trenger du et tegn på det, for eksempel lys, skygger eller en klokke." }
    ] },
    { navn: "Test deg selv", km: "KM14192 KM14189", inn: [
      `To plakater ble foreslått til det nye skoleåret. Den ene kom fra et reklamebyrå kommunen hadde brukt før. Den andre lå en morgen på pulten til rektor. Den var ikke signert, men den luktet litt av Vildes tusjer.`,
      { rad: [{ f: plakatA(), t: "Plakat A" }, { f: plakatB(), t: "Plakat B" }] },
      `### Begynn med å se

Ikke velg vinner ennå. Bruk et halvt minutt på hver, og skriv ned *hva* du ser før du sier noe om hva du synes. Tenk deg at du skal beskrive dem for en som ikke kan se dem. Da oppdager du ting. De tre figurene på plakat A er helt like, bortsett fra fargen. På plakat B er det ingen mennesker i det hele tatt.

### Så spør du hvordan

På plakat A er alt med: sol, bakke, folk, to linjer med store bokstaver og et slagord. Ingenting er viktigere enn noe annet. Fargene er sterke og rene, slik de er i bøker for små barn. På plakat B er det en stor, tom flate øverst, ett ord og en stol som er dratt litt ut. Stolen er **blikkfanget**, og den står på skrå, så vi skjønner at noen nettopp har flyttet på den.

Ordene arbeider også ulikt. «Velkommen til Nesbotn!» forankrer bildet. «Ledig.» utvider det. Ordet kan bety at stolen er tom, men det er også det man svarer når noen spør om de kan sette seg. Da er plakaten et svar på et spørsmål den nye eleven ikke har turt å stille.

### Hvem er den for?

Her er det lett å bli snobbete. Plakat A er kanskje ikke dårlig. Den er tydelig på avstand, den er vennlig, og en seksåring forstår den med en gang. Henger den ved inngangen på en åpen dag for hele bygda, gjør den jobben sin. Plakat B krever at man stopper. For en trettenåring som står alene i en ny kantine, kan den være den eneste setningen på veggen som er ment for hen.

> «Plakat B er best, for den er mer kunstnerisk.»

Den begrunnelsen holder ikke. *Kunstnerisk* er en mening, og mottakeren mangler. Prøv heller: «Plakat B virker best på elever som er nye, fordi stolen og ordet *Ledig* tilbyr dem noe bestemt.» Da kan noen være uenig med deg på en ordentlig måte.

### Når du skriver svaret

Et analysesvar på eksamen er sjelden lengre enn en side. Bruk ett avsnitt på hver av tingene du vil vise, og la hvert avsnitt ha et trekk, et bevis og en virkning. Fire trekk som er forklart, er bedre enn ti som er nevnt.

Det er lett å bli stående og beskrive. Prøv derfor hver setning med spørsmålet du kjenner fra kapittel 3:

- «Stolen er dratt ut.» *Ja vel, og hva så?*
- «Stolen er dratt ut, så det ser ut som om noen nettopp har gjort plass.» *Og hva så?*
- «Stolen er dratt ut, så det ser ut som om noen nettopp har gjort plass. Den som ser på, blir den som er invitert.»

Den siste setningen er en analyse. Den første var en opptelling. Forskjellen på dem er tretten sekunder med tenking, og ingen av dem krever et vanskelig ord.`
    ], oppg: [
      { grad: 1, sp: "Hvilken plakat har ett tydelig blikkfang, og hva er det?", svar: "Plakat B. Blikkfanget er stolen som er dratt ut. (Noen vil si ordet «Ledig.», og det kan også begrunnes.)" },
      { grad: 2, sp: "Forklar forskjellen på *forankre* og *utvide* med eksempler fra de to plakatene.", svar: "På plakat A sier teksten det samme som bildet: glade folk, velkommen. Den forankrer. På plakat B sier ordet «Ledig.» noe vi ikke kan se, nemlig at plassen er til *deg*. Det utvider bildet." },
      { grad: 3, sp: "Hvilken appellform er sterkest på hver av plakatene? Begrunn.", svar: "Begge bruker mest patos. Plakat A vekker glede med sol og smil. Plakat B vekker en mer sammensatt følelse, både ensomhet og lettelse. Man kan også si at plakat A prøver å bygge etos med navnet på skolen og slagordet." },
      { grad: 4, sp: "Skriv en sammenligning av plakatene på 180–220 ord. Bruk minst fem fagord, og avslutt med hvor hver av dem bør henge.", svar: "Et godt svar sammenligner ett trekk om gangen (farger, blikkfang, ord, mennesker) i stedet for å beskrive først den ene og så den andre. Mulige fagord: blikkfang, kontrast, komposisjon, utsnitt, forankre, utvide, symbol, patos, slagord, mottaker. Slutten plasserer dem ut fra mottakeren, for eksempel A ved inngangen på åpen dag og B i kantina i august." },
      { grad: 5, sp: "Lag en tredje plakat til den samme skolen, for *foreldre*. Lever skisse og en begrunnelse på 150 ord der du forklarer hva som er annerledes enn i A og B.", svar: "Foreldre vil ofte vite om barnet blir sett og får hjelp. Et godt svar velger bilde og ord etter det, for eksempel to matbokser og «Vi vet hva de heter». Begrunnelsen sier hva mottakeren er redd for eller håper på, og hvorfor akkurat dette uttrykket svarer på det." }
    ] }
  ],
  sam: ["Hva? Hvordan? Virkning? Hensikt? Og hva er utenfor bildet?", "Ordene forankrer, utvider eller motsier det vi ser.", "Bilder kan vise nesten alt, unntatt *ikke*, *hvis* og *derfor*.", "Begrunn valgene med mottakeren.", "I en tegneserie skjer det viktigste ofte mellom rutene.", "Still oppfølgingsspørsmål. Hør etter svaret."],
  samf: BOKER["norsk-10"].v.under10(saaLangt10(8), BOKER["norsk-10"].v.kjede10("Fem spørsmål til et bilde", [["Hva?", "det du|ser", GRA10], ["Hvordan?", "utsnitt, farge,|vinkel", NES10], ["Virkning?", "hva det gjør|med deg", GRO10], ["Hensikt?", "hva avsenderen|vil", BOTN10], ["Utenfor?", "det som|mangler", ROD10]])) }
]];
}
