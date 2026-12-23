/* Norsk 6, kapittel 9: Teppet opp. Tegnesakene og rammen er forklart øverst i norsk-6.js.
   Rådene om bilder følger Datatilsynet (samtykke først, og foresatte er med når det gjelder barn). */
{
const { TEPPE, TEPPE2, GULL, NATT, PAPIR, SOT, VANN, TRE, TRE2, SERIF, SKRIV, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, slump6, scene6, dukke6, lyd6, O } = BOKER["norsk-6"].v;
const foss = (x, y, b, h) => { const r = slump6(h * 3 + 1); r(); return p6(`M${x - b * .36} ${y}Q${x - b * .3} ${y + h * .5} ${x - b * .5} ${y + h}H${x + b * .5}Q${x + b * .3} ${y + h * .5} ${x + b * .36} ${y}Z`, "#cfe6f2") + Array.from({ length: 11 }, (_, i) => { const u = (i + .5) / 11 - .5; return p6(`M${rd(x + b * .7 * u)} ${y}Q${rd(x + b * .62 * u)} ${rd(y + h * .5)} ${rd(x + b * u * .95)} ${y + h}`, "none", i % 2 ? "#fff" : "#9cc6d8", rd(1.500 + r() * 3), `opacity="${rd(.6 + r() * .4)}"`); }).join(""); };
// Plakaten for 2027: speiler plakaten i kapittel 2
const plakat27 = () => { const b = 680, h = 384, [d, f] = ton6(["#0f2233", "#1d4660", "#2f6f8f"]); return ark6(b, h, d + klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, f) + p6("M0 384V120L70 70L150 120L230 52L270 74V384Z", "#16161f") + p6("M680 384V130L600 66L520 124L450 48L410 74V384Z", "#16161f") + foss(340, 62, 142, 250) + e6(340, 318, 118, 22, "#fff", `opacity=".85"`) + glod6(340, 200, 170, "#cfe6f2", .3) + r6(0, 326, b, 58, "#0c0c14") + [60, 110, 158, 206, 254, 300, 346, 392, 438, 486, 532, 580, 628].map((x, i) => c6(x, 332 + (i % 3) * 5, 15, "#0c0c14")).join(""))
  + t6(340, 46, "DA FOSSEN TIDDE", { s: 34, font: SERIF, f: "#fff", ls: 2, halo: "#0f2233" }) + ["Skuespill i fire akter", "av Elna Lund"].map((l, i) => t6(124, 172 + i * 29, l, { s: 22, f: "#fff", v: 500, font: SERIF })).join("") + ["Premieren er litt", "forsinket: 75 år"].map((l, i) => t6(124, 246 + i * 27, l, { s: 21, f: "#ffd98a", v: 600 })).join("") + ["Folkets Hus, Dunfoss", "Fredag 26. november", "2027 klokka 18"].map((l, i) => t6(556, 170 + i * 29, l, { s: 20, f: "#fff", v: 600 })).join("") + t6(556, 274, "Kle deg godt!", { s: 23, f: "#ffd98a", font: SERIF, kurs: true }) + t6(340, 370, "Den sjette rollen: seg selv", { s: 22, f: "#fff", font: SERIF, kurs: true }), 680, "Plakat: Da fossen tidde. Skuespill i fire akter av Elna Lund. Folkets Hus, fredag 26. november 2027 klokka 18. Premieren er litt forsinket: 75 år. Kle deg godt! Den sjette rollen: seg selv. Midt på plakaten er en hvit foss."); };
// Én melding blir til mange
const spredning = () => { const b = 640, h = 266, H = (x, y, r, f) => c6(x, y - r * .5, r * .5, f) + p6(`M${x - r * .8} ${y + r}Q${x - r * .8} ${y} ${x} ${y}T${x + r * .8} ${y + r}Z`, f), kol = [[52, 1, 20], [190, 4, 15], [350, 9, 9], [548, 45, 7]]; let g = ""; const plass = [[[52, 112]], [58, 98, 138, 178].map(y => [190, y - 6]), Array.from({ length: 9 }, (_, i) => [330 + (i % 3) * 26, 62 + Math.floor(i / 3) * 52]), Array.from({ length: 45 }, (_, i) => [470 + (i % 9) * 18, 40 + Math.floor(i / 9) * 32])]; plass.forEach((l, k) => l.forEach(([x, y]) => { g += H(x, y, kol[k][2], ["#c23f1c", "#d98a2b", "#5c6f8c", "#8d8494"][k]); })); return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + p6("M82 112H160M222 112H306M404 112H452", "none", "#b9ab92", 3, `stroke-dasharray="3 7"`) + [[104, 112, 160], [270, 112, 306], [430, 112, 452]].map(([, y, x]) => p6(`M${x - 8} ${y - 7}l9 7l-9 7`, "none", "#b9ab92", 3)).join("") + g + [["18.05", "én sender"], ["18.10", "noen deler"], ["19", "enda flere"], ["21", "mange ukjente"]].map(([a, c], i) => t6([62, 190, 356, 542][i], 224, a, { s: 20 }) + t6([62, 190, 356, 542][i], 248, c, { s: 18, v: 500 })).join(""), 640, "En melding sprer seg: én sender den klokka 18.05, noen deler, enda flere deler, og klokka 21 har mange han aldri har møtt, fått den."); };
// Blikket: tre steder i salen
const blikk = () => { const b = 640, h = 270, r = slump6(9); r(); let g = ""; [0, 1, 2, 3].forEach(k => { for (let i = 0; i < 15 - k; i++) { const x = 60 + k * 18 + i * (520 - k * 36) / (14 - k), y = 176 - k * 34; g += p6(`M${rd(x - 13)} ${y + 22}Q${rd(x - 13)} ${y + 2} ${rd(x)} ${y + 2}T${rd(x + 13)} ${y + 22}Z`, ["#5c6f8c", "#7a8da8", "#8fa0b8", "#a5b3c7"][k]) + c6(rd(x), y - 6, 10, ["#e0a77e", "#c98a62", "#f0c6a0", "#8a5638"][Math.floor(r() * 4)]); } }); const S = (x, y, n) => c6(x, y, 17, "#c23f1c", `stroke="#fff" stroke-width="3"`) + t6(x, y + 6, n, { s: 17, f: "#fff" }); return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + g + p6("M320 250L136 118M320 250L336 84M320 250L508 118", "none", "#c23f1c", 3, `stroke-dasharray="7 6"`) + S(130, 108, "1") + S(338, 66, "2") + S(514, 108, "3") + p6("M284 270Q286 236 320 236T356 270Z", "#7a1526") + c6(320, 228, 17, "#c98a62") + p6("M303 226a17 17 0 0 1 34 0q-17 -9 -34 0Z", "#2b1a10") + t6(400, 258, "du", { s: 22 }), 640, "Salen sett fra scenen. Den som snakker, ser på tre steder: til venstre, midt i og til høyre, bak i salen."); };
// Tastaturet: hvilken finger tar hvilken tast
const taster = () => { const b = 660, h = 236, FF = { l: "#d95f5f", r: "#e09a3a", l2: "#4f9a6b", p: "#4a86b8" }, NV = "l r l2 p p p p l2 r l l".split(" "), R = ["QWERTYUIOPÅ", "ASDFGHJKLØÆ", "ZXCVBNM,.-"], X = [22, 38, 66]; let g = ""; R.forEach((rad, k) => [...rad].forEach((c, i) => { const x = X[k] + i * 56, y = 14 + k * 54, hjem = k === 1 && [0, 1, 2, 3, 6, 7, 8, 9].includes(i); g += r6(x, y, 50, 48, FF[NV[i]], 7, hjem ? `stroke="${SOT}" stroke-width="4"` : `opacity=".72"`) + t6(x + 25, y + 31, c, { s: 21, f: "#fff" }) + ("FJ".includes(c) ? p6(`M${x + 17} ${y + 40}h16`, "none", "#fff", 4) : ""); })); return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + g + [["lillefinger", "l"], ["ringfinger", "r"], ["langfinger", "l2"], ["pekefinger", "p"]].map(([t, k], i) => r6(26 + i * 158, 196, 22, 22, FF[k], 4) + t6(54 + i * 158, 214, t, { s: 21, a: "start", v: 600 })).join(""), 660, "Norsk tastatur med farger som viser hvilken finger som tar hvilken tast. Fingrene hviler på A S D F og J K L Ø."); };
// Fossen sett fra salen
const fjerde = () => scene6(r6(80, 56, 520, 290, "#16202c") + Array.from({ length: 13 }, (_, i) => p6(`M${110 + i * 38} 56V342`, "none", "#0f1722", 3)).join("") + klipp6(r6(206, 66, 268, 276, "#000"), r6(206, 66, 268, 276, "#0d1c2b") + p6("M206 342V104L250 74L290 104V342Z", "#1c2432") + p6("M474 342V110L430 70L390 100V342Z", "#1c2432") + foss(340, 66, 124, 258) + glod6(340, 200, 170, "#e6f4fb", .45) + e6(340, 328, 124, 22, "#fff", `opacity=".9"`) + Array.from({ length: 50 }, (_, i) => { const r = slump6(i * 53 + 7); r(); return c6(rd(216 + r() * 248), rd(180 + r() * 150), rd(.8 + r() * 2.200), "#fff", `opacity="${rd(.3 + r() * .6)}"`); }).join("")) + r6(200, 60, 280, 8, "#7a4a26") + [[206, 158], [474, 522]].map(([a, c]) => p6(`M${a} 64L${c} 84V352L${a} 342Z`, "#8a5630", TRE2, 3) + p6(`M${(a * 2 + c) / 3} 76V342M${(a + c * 2) / 3} 82V348`, "none", TRE2, 2, `opacity=".6"`)).join(""), { h: 400, aapen: .8, lys: false, foran: p6("M230 338H450L500 372H180Z", "#dbeef6", "", 0, `opacity=".28"`) + dukke6("Jenta", { x: 250, y: 362, s: 1.050, pinne: 1 }), alt: "Scenen i mørke. To høye dører bak er slått opp, og utenfor lyser en hvit foss. Jenta står alene med hånda bak øret." });
// Det gamle og det nye heftet under scenen
const hefter = () => { const b = 680, h = 250; return ark6(b, h, klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, "#1c1210") + [0, 1, 2, 3].map(i => p6(`M0 ${10 + i * 11}H${b}`, "none", "#3a2517", 7)).join("") + p6("M300 0H380L560 250H120Z", "#ffe2a0", "", 0, `opacity=".2"`) + e6(340, 214, 250, 26, "#4a3322") + g6(212, 138, 1, r6(-62, -72, 124, 150, "#b9b2a4", 3) + r6(-62, -72, 13, 150, "#8f887b", 2) + t6(6, -34, "Da fossen", { s: 17, font: SERIF }) + t6(6, -13, "tidde", { s: 17, font: SERIF }) + t6(6, 22, "JENTA", { s: 13, v: 800, ls: 2 }) + t6(6, 58, "1952", { s: 12, v: 500 }), " rotate(-5)") + g6(458, 140, 1, r6(-116, -76, 232, 152, "#2b5f8f", 4) + p6("M-108 -70Q-54 -80 0 -68V70Q-54 58 -108 68Z", "#fbf6e6") + p6("M108 -70Q54 -80 0 -68V70Q54 58 108 68Z", "#fffdf4") + p6("M0 -68V70", "none", "#c9b98f", 2) + [-44, -28, -12, 4, 20, 36].map((y, i) => p6(`M-94 ${y}H${-22 - (i % 3) * 12}`, "none", "#8d8494", 2.500)).join("") + t6(54, -40, "5. AKT", { s: 17, font: SKRIV }), " rotate(4)") + Array.from({ length: 26 }, (_, i) => { const r = slump6(i * 37 + 5); r(); return c6(rd(200 + r() * 280), rd(20 + r() * 190), rd(.8 + r() * 1.800), "#ffe9b5", `opacity="${rd(.25 + r() * .5)}"`); }).join("")), 680, "Under scenen: det gamle, grå heftet fra 1952 og et nytt, blått hefte ved siden av. Det nye ligger oppslått på siste side. Der står det 5. AKT, og resten av siden er tom."); };

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Teppet opp", f: plakat27(),
    laer: ["å skrive klokt på nett, og å rette opp når det går galt", "å planlegge og holde en presentasjon", "å velge mellom håndskrift og tastatur, og å skrive med flyt", "å bruke stillhet og pauser som virkemiddel", "å skrive en anmeldelse som begrunner"],
    inn: [
      { les: "Hopp uti", av: "Fortalt av Teodor. (Ikke alt her er jeg stolt av.)", tekst: `Kraftverket svarte ja torsdag 18. november. Klokka 18.05 samme dag trykte jeg på «send».

Jeg skrev det i gruppa til fotballaget, og det er tjuefire stykker der. **FOSSEN KOMMER TILBAKE!!! Fredag 26. klokka 18.40! Kom til elva!!!** Det var tre feil i ti ord, men det visste jeg ikke ennå. Jeg var bare så glad.

Klokka ni ringte fetteren min fra byen. «Skal du bade?» sa han. Så sendte han et skjermbilde. Det var min melding, bare at den ikke var min lenger:

*GRATIS VANNSHOW i det tørre elveleiet i Dunfoss! Fredag 18.40! Hopp uti!!!*

Jeg hadde aldri skrevet «hopp uti». Jeg hadde aldri skrevet «elveleiet». Men jeg hadde skrevet «kom til elva», og så hadde noen gjort den litt morsommere, og en til hadde gjort den litt morsommere enn det, og nå hadde folk jeg aldri har møtt, tenkt å stille seg midt i en elv der det kom til å komme vann.

Først slettet jeg meldingen min. Det hjalp akkurat ingenting. Alle de andre lå der fortsatt.

Så gjorde jeg det jeg minst av alt ville: Jeg gikk ned i stua og sa det til mamma. Hun ringte kraftverket med en gang. De sa at det var bra vi ringte, at det kom til å stå vakter der hele kvelden, og at de skulle legge ut en advarsel. Og så satte jeg meg ned og skrev til fotballgruppa en gang til. Det tok meg førti minutter, og det er det beste jeg har skrevet i år.` },
      `I oktober lo Teodor av nettsiden som hadde funnet opp en sagmester. Nå hadde han selv vært begynnelsen på noe som ikke stemte. Det kan skje den beste. Det som skiller folk, er hva de gjør i timen etterpå.`
    ],
    del: [
      {
        navn: "Timen etter at du sendte", ferd: ["s6-nettvett"], antall: [1, 1, 1, 1, 1],
        inn: [
          { f: spredning(), t: "Det tar ett sekund å dele. Etter noen få runder er meldingen hos folk du aldri har møtt." },
          `Hva gikk galt? Teodor løy ikke, og han var ikke slem. Men han hoppet over tre spørsmål som tar ti sekunder.`,
          { regel: "**Er det sant**, og er det *hele* sannheten?\n\n**Er det vennlig og trygt?** Ingen skal bli lei seg eller komme i fare.\n\n**Ville jeg sagt det høyt** til den det gjelder, med læreren og bestemor i rommet?\n\nEr ett av svarene nei: Vent.", navn: "Tre spørsmål før du sender" },
          `*Kom til elva* var ikke hele sannheten. Folk skulle komme til *Folkets Hus*, og ingen skulle være ved elva. Han hadde glemt at leserne ikke visste det han visste.

Slik ble den nye meldingen:`,
          { f: F.ark("**RETTELSE fra Teodor**\n\nJeg skrev noe som var feil i sted. Ikke gå til elva fredag 26. november! Elveleiet er sperret fra klokka 17, for det er livsfarlig der når vannet kommer.\n\nVil du høre fossen, må du komme på teater i Folkets Hus klokka 18. Det er gratis, og det er varmt nesten hele tiden.\n\nHar du delt den første meldingen min, vær så snill å dele denne på samme sted.\n\nDet var min feil. Beklager!", { farge: "bla" }) },
          { tab: [["Dette gjør han", "Derfor virker det"], ["Sier *rettelse* og at det var feil", "Ingen tror at begge meldingene gjelder."], ["Sier hva som er riktig, og hvorfor", "Folk hører mer på et forbud de forstår."], ["Gir dem noe å gjøre i stedet", "De som var nysgjerrige, får en trygg plan."], ["Ber dem dele på samme sted", "Rettelsen må gå samme vei som feilen."], ["Tar skylda selv", "Da slipper alle å lete etter noen å være sint på."]] },
          `### Når ansiktet er borte
I en melding er tonefall og ansikt borte. *Greit.* kan bety «supert» eller «jeg er kjempesur». Hjelp leseren: Skriv hele tanken, og vær forsiktig med ironi og store bokstaver. Er du sint, så skriv svaret i et tomt dokument og la det ligge til i morgen. Du kan alltid sende senere. Du kan nesten aldri *av-sende*.

### Bilder av andre
Nayla tok et bilde av Åsta på øvingen. Åsta sov med åpen munn og papirkrone på hodet. Det var et fantastisk bilde. Nayla viste det til henne og spurte. «Nei takk», sa Åsta. «Men du kan ta eit nytt.» Det ble det nye som kom i programmet.

Hovedregelen er enkel: **Spør først.** Den som er på bildet, bestemmer, også over et bilde *du* har tatt. Gjelder det bilder av barn, skal foreldrene være med på det også. Å svare ja til at du tar et bilde, er ikke det samme som å svare ja til at du deler det.`,
          { eks: "En i klassen har sendt et bilde av Lamin som snubler på scenen, med teksten *«Haha, for en stjerne 😂»*. Hva kan Oline gjøre?", los: ["Tre spørsmål: Er det sant? Ja, han snublet. Er det vennlig? Tja. Vet noen hva Lamin synes? Nei.", "Hun kan la være å le eller dele videre. Den som deler, er med på det.", "Hun kan skrive til den som sendte: *«Spurte du Lamin? Jeg tror ikke han synes det er like gøy. Kan du ta det bort?»* Det er vennlig, og det gir en vei ut.", "Hun kan spørre Lamin hvordan han har det. Det er ofte det viktigste.", "Blir det ikke borte, sier hun fra til en voksen. Det er ikke sladring. Det er å hjelpe."] },
          { feil: "Mange tror at en melding er borte når de har slettet den.", rett: "Du sletter bare *din*. Noen kan ha tatt skjermbilde eller sendt den videre. Slett gjerne, men rett også opp, og få hjelp av en voksen. **slettmeg.no** gir gratis råd om å få bort ting fra nettet. Er noe skremmende eller vondt, kan du ringe Alarmtelefonen for barn og unge: **116 111**. Den er åpen hele døgnet." }
        ],
        oppg: [
          O(1, "Still de tre spørsmålene. Bør meldingen sendes?\n\na) «Jeg hørte at Even ble kastet ut av laget 😂»\n\nb) «Øvingen er flyttet til klokka 16. Ingvild sa det nå.»", "a) Nei. Du vet ikke om det er sant, og det er ikke vennlig. b) Ja. Det er sant, du har en kilde, og det er nyttig."),
          O(2, "Gjør meldingene tydeligere og vennligere uten å forandre innholdet.\n\na) «HVOR ER DU???»\n\nb) «Nei.» (svar på om du blir med på kino)", "Eksempler: a) «Hei! Vi står utenfor kinoen. Er du på vei?» b) «Så hyggelig at du spurte! Jeg kan ikke i dag, men kanskje på søndag?»", { linjer: 3 }),
          O(3, "Teodor sier at det var tre feil i den første meldingen. Finn dem. Tenk på sted, tegn og hva han lot være å si.", "Eksempler: Han skrev feil sted (*til elva* i stedet for Folkets Hus). Han brukte store bokstaver og mange utropstegn, så det virket som en ordre om å skynde seg. Han sa ikke at elveleiet er farlig og sperret.", { linjer: 4 }),
          O(4, "Nettsiden fra oktober skriver fortsatt at stykket er laget av «sagmester Einar Lund». Skriv en høflig melding til dem på fire–fem setninger. Si hva som er feil, hva som er riktig, og hvordan dere vet det.", "Eksempel: Hei! Dere skriver at «Da fossen tidde» er laget av Einar Lund. Det stemmer ikke. Forfatteren het Elna Lund og arbeidet på bruket. Det vet vi fra et brev fra datteren hennes og fra Åsta Bakken, som spilte i stykket. Vil dere rette det? Vi sender gjerne bilder av brevene.", { linjer: 4, bred: true }),
          O(5, "Tenk deg at noen har delt et bilde av deg som du ikke liker. Skriv ned hva du ville gjort den første timen, steg for steg. Hvem ville du snakket med, og hva ville du skrevet til den som delte?", "Et forslag: 1. Ta et skjermbilde, så du kan vise hva som skjedde. 2. Si det til en voksen. 3. Skriv rolig: «Jeg vil ikke at det bildet skal ligge der. Kan du ta det bort nå?» 4. Be de som har delt, gjøre det samme. 5. Få hjelp av skolen eller slettmeg.no hvis det ikke blir borte.", { linjer: 7 })
        ]
      },
      {
        navn: "Tre minutter foran teppet", ferd: ["s6-presentasjon"], km: "KM14170", antall: [1, 1, 1, 1, 1],
        inn: [
          `Noen måtte fortelle publikum hva de skulle få se. Hvorfor heftet lå der. Hvorfor det var frakker på stolene. Hva som skjedde i 1952.

«Eskil», sa Nayla. «Det var du som hørte det.»

Eskil hadde søkt seg til sufflørkassa nettopp fordi ingen kan se den som sitter der. Han ble stille ganske lenge. «Hvor langt må det være?» sa han.

«Tre minutter», sa Ingvild.

### Bygg den for ører
En presentasjon er en tekst som **høres**. Publikum kan ikke bla tilbake. Derfor må veien være tydelig:`,
          { tab: [["Del", "Hva den gjør", "Hos Eskil"], ["**1.** Fang dem", "Få alle til å se opp", "Han er helt stille i fem sekunder. «Hva hørte dere nå?»"], ["**2.** Si hva det handler om", "Da vet de hva de skal lytte etter", "«Jeg skal fortelle om en skuespiller som mistet stemmen.»"], ["**3.** Hoveddel", "To eller tre punkter, ikke ti", "Heftet. Avlysningen. Dørene."], ["**4.** Avslutning", "Samle trådene, og vis at du er ferdig", "«Mer kan jeg ikke si. Men ta på dere frakkene før fjerde akt.»"]] },
          `### Stikkord, ikke setninger
Første gang Eskil øvde, hadde han skrevet alt på to ark. Han leste med nesa i papiret, og stemmen gikk i én rett strek, som en printer. Det er ikke rart. Vi *skriver* annerledes enn vi *snakker*. Leser du høyt fra et ark, hører alle at det er et ark.

Oline klippet arkene i tre kort og lot ham bare få skrive fem ord på hvert.`,
          { rad: [{ f: F.ark("**1. HEFTET**\n\nstøv · lampe\n\n«JENTA»\n\nsiste side tom", { farge: "bla" }) }, { f: F.ark("**2. AVLYST**\n\n11. des. 1952\n\n«mistet stemmen»\n\nfem navn på tavla", { farge: "bla" }) }, { f: F.ark("**3. DØRENE**\n\ntrekk hele høsten\n\nblått kritt\n\n(PAUSE)", { farge: "bla" }) }], t: "Stikkordkortene til Eskil. Tall, datoer og sitater bør stå på kortet, for dem må du ha riktig." },
          { regel: "Et godt stikkord er **kort nok** til å leses på et blunk, og **langt nok** til at du husker hva det betyr. «Støv» er nok hvis du var der. «Ting» er aldri nok." },
          `### Kroppen er også en tekst
Kjenner du igjen dette fra kapittelet om sammensatte tekster? Når du presenterer, sier stemmen, kroppen og bildene noe *samtidig*. Sier de det samme, blir du sterk. Sier munnen «dette er spennende» mens skuldrene sier «hent meg», tror alle på skuldrene.`,
          { f: blikk(), t: "Se på tre steder bak i salen etter tur. Da kjenner alle seg sett, også de på siden." },
          `- **Stå støtt.** Begge beina i gulvet. Hendene kan holde kortene.
- **Snakk til den som sitter lengst unna.** Da slipper du å tenke på lydstyrke.
- **Ta pauser.** To sekunder kjennes som en time for deg og som ingenting for dem. De trenger pausen for å tenke.
- **Ett bilde om gangen.** Har du et lysbilde, skal det vise det du *ikke* kan si. Står alt der, leser de i stedet for å høre på deg.`,
          { eks: "Gjør om til stikkord: *«Torsdag 11. desember 1952 ble luken i demningen stengt klokka 11, fire dager før den skulle, fordi det var så kaldt.»*", los: ["Hva *må* være riktig? Datoen. Den skriver du.", "Hva husker du av deg selv? At luken ble stengt.", "Hva er poenget? At det skjedde for tidlig.", "Kortet: **11. des. 1952 · luke · 4 dager for tidlig · kulde.** Fire biter. Resten sier du med egne ord, og det blir litt nytt hver gang."] },
          { feil: "Mange tror at de som er flinke til å snakke, ikke er nervøse.", rett: "De fleste er det. Hjertet slår fortere fordi kroppen gjør seg klar til noe viktig. Øv høyt minst tre ganger, helst for noen. Lær den *første setningen* utenat. Pust helt ut før du begynner. Etter tjue sekunder går det nesten alltid lettere." },
          { gjor: "Hold en ett-minutts presentasjon om noe som ligger i sekken din. To minutter til å lage ett kort med fem ord, og så rett på. Den som hører på, skriver ned: Hva husker jeg? Når ble jeg mest nysgjerrig? Hva lurer jeg fortsatt på?", navn: "Sekken" }
        ],
        oppg: [
          O(1, "Hvilken del av en presentasjon er dette?\n\na) «Kort sagt: Vi har glemt å lytte.»\n\nb) «Hvor mange av dere har sett et tørt fossefall?»\n\nc) «For det andre fant vi en plakat.»", "a) avslutning b) å fange publikum c) hoveddel"),
          O(2, "Lag stikkord, høyst fem ord: *«Åsta Bakken var tolv år i 1952, og hun lovet forfatteren at hun aldri skulle røpe slutten.»*", "Eksempel: Åsta · 12 år · 1952 · løfte · slutten"),
          O(3, "Skriv en ny åpning for hver av disse, så publikum ser opp:\n\na) «Jeg skal ha om edderkopper.»\n\nb) «Vi har hatt om svartedauden.»", "Eksempler: a) «Akkurat nå er det sannsynligvis en i dette rommet.» b) «Se på den som sitter til venstre for deg. Og til høyre. I 1350 var det kanskje bare én av dere igjen.»", { linjer: 4 }),
          O(4, "Strømmen går, og bildene dine er borte. Du har tre minutter igjen og to punkter. Skriv hva du gjør, og hva du sier til publikum, i fire–fem setninger.", "Eksempel: Jeg stopper, smiler og sier: «Nå må dere se det for dere selv.» Så beskriver jeg bildet med ord. Jeg tar bare det viktigste av de to punktene, og jeg går rett til avslutningen jeg har øvd på.", { linjer: 5 }),
          O(5, "Lag en presentasjon på tre minutter om et sted som har forandret seg. Skriv tre stikkordkort. Øv tre ganger, og skriv etter hver gang én ting som ble bedre, og én ting du vil prøve.", "Du vurderer selv. Tok du pauser? Hvor mange ganger så du opp? Husket noen det du ville at de skulle huske?", { linjer: 8 })
        ]
      },
      {
        navn: "Blått kritt og blanke taster", ferd: [], km: "KM14180", antall: 0,
        inn: [
          `Skriften på døra var skrevet på et halvt minutt i 1952. Den var skjev og hastig, og R-en i *HØR* hadde en liten krøll. Britta gråt da hun fikk se bildet. «Det är mammas R», skrev hun.

En datamaskin kunne ha skrevet det rettere. Men ingen ville ha grått av det.

Du trenger begge deler: en **håndskrift** andre kan lese, og **flyt på tastaturet**. De er gode til ulike ting.`,
          { tab: [["Hånd", "Tastatur"], ["Notater mens noen snakker", "Lange tekster som skal rettes"], ["Tankekart, skisser og stikkord", "Tekster flere skriver på sammen"], ["Kort, brev og navnelapper", "Det mange skal lese"], ["Når du skal *huske*", "Når du skal *flytte og endre*"]] },
          `Hvorfor husker mange bedre det de har skrevet for hånd? En grunn er at hånda er for treg til å få med alt. Da må du velge hva som er viktig, og å velge er å tenke. I 2024 kom det dessuten en undersøkelse fra NTNU i Trondheim. Forskerne målte hjernen til studenter mens de skrev. Flere deler av hjernen arbeidet sammen når de formet bokstavene for hånd, enn når de brukte tastatur.

### En skrift som virker
Den trenger ikke være pen. Den må være *lesbar*. Tre ting avgjør det meste:

- **Høyden.** Små bokstaver er like høye. Bare *b, d, f, h, k, l, t* stikker opp, og bare *g, j, p, q, y* går under linja.
- **Mellomrommene.** Plass til en *o* mellom ordene.
- **Hellingen.** Rett opp eller litt skrått er like bra, men alle må helle samme vei.

Skriv av tre linjer fra denne siden. Legg arket en meter unna. Kan du fortsatt lese det?`,
          { linjer: 4 },
          `### Ti fingre
Mange skriver fort med to fingre, helt til de må se på skjermen samtidig. Når fingrene *finner tastene selv*, blir øynene og hodet fri til å tenke på teksten. Kjenn på F og J. Der er det en liten kant, så pekefingrene finner hjem i mørket.`,
          { f: taster(), t: "Fingrene hviler på tastene med mørk kant: ASDF og JKLØ. Hver finger tar tastene i sin farge, og så går den hjem igjen. Tomlene tar mellomrommet." },
          { regel: "Øv **riktig før fort**. Ti minutter hver dag i noen uker hjelper mer enn to timer én gang.\n\nIkke se ned. Skriver du feil, går du videre. Farten kommer av seg selv når fingrene vet veien." },
          `### Slik ble programmet til
Programmet til premieren gikk gjennom fem runder: 1) **Kladd for hånd**, et tankekart med alle som måtte være med. 2) **Første utgave på maskin.** 3) **Tilbakemelding** fra to som ikke hadde sett den før. 4) **Korrektur**, linje for linje med linjal, bare for feil. 5) **Utskrift og siste blikk på papir.**

Den femte runden berget dem. Lamin leste høyt fra arket og stoppet. «Det står *Anne Nilsen*», sa han.

Det sto det på plakaten fra 1952 også. Men de visste mer nå. De ringte Marja og spurte hva hun ville. Så rettet de, og ingen tok sjansen på en skrift som ikke hadde alle bokstavene:`,
          { f: F.ark("**DE SOM SKULLE SPILT I 1952**\n\nNattvakten: Johan Moan\n\nKjøpmannen: Halfdan Brekke\n\nGamla: **Niillas Ánne** (Anne Nilsen)\n\nIngeniøren: Henning Krogh\n\nJenta: Åsta Bakken, som er her i kveld\n\nDen sjette rollen: *Fossen*", { tittel: "Program, side 2", farge: "rod" }) },
          { eks: "Hvordan skrive *Á, ä* og *ö* på et norsk tastatur?", los: ["Finn tasten med aksent (´ og `) og tasten med de to prikkene (¨).", "Trykk aksenttasten først. (På mange PC-er må du holde nede *AltGr* for å få ´.) Da skjer det ingenting. Den venter.", "Skriv så bokstaven: ´ og A gir **Á**. ¨ og o gir **ö**.", "På nettbrett og telefon holder du fingeren på bokstaven til det kommer flere å velge mellom.", "Å skrive navnet til noen riktig er ikke pirk. Det er å vise at du vet hvem de er."] },
          { feil: "Mange leser korrektur på skjermen rett etter at de er ferdige, og finner ingenting.", rett: "Hjernen leser det du *mente* å skrive. Lur den: Vent til neste dag, skriv ut, bytt skrift, eller les baklengs setning for setning. Les høyt, så hører du ord som mangler." }
        ],
        oppg: [
          O(1, "Hånd eller tastatur? Velg, og gi en grunn.\n\na) stikkord mens du intervjuer noen\n\nb) en fortelling på fire sider\n\nc) et kort til en som er syk", "Eksempler: a) Hånd, for det går stille, og du kan se på den du snakker med. b) Tastatur, for den skal rettes mange ganger. c) Hånd, for det blir mer personlig.", { linjer: 3 }),
          O(2, "Hvilken finger tar tasten?\n\na) K\n\nb) S\n\nc) T\n\nd) Ø", "a) høyre langfinger b) venstre ringfinger c) venstre pekefinger d) høyre lillefinger"),
          O(3, "Finn de fem feilene: *Vell kommen til premiæren! Stykke varer i to timer. Det blir pausse etter andre akt. Ta på deg frakk, for det blir kalt.*", "Velkommen (ett ord med én l), premieren, stykket, pause, kaldt", { linjer: 3 }),
          O(4, "Skriv det samme avsnittet på åtte linjer én gang for hånd og én gang på tastatur. Ta tida. Hva gikk fortest? Hvor gjorde du flest feil, og hvilke slags feil var det?", "Du vurderer selv. Mange gjør *skrivefeil* (feil tast) på maskin og *hopper over* ord eller endelser for hånd.", { linjer: 4 }),
          O(5, "Lag en plan for hvordan du kan bli bedre på *enten* håndskrift *eller* tastatur på tre uker. Hva skal du øve på hver dag, hvordan måler du, og hva gjør du når det blir kjedelig?", "Du vurderer selv. En god plan er liten nok til at du gjør den. Mål det samme første og siste dag, for eksempel hvor mange ord du skriver på to minutter, og hvor mange feil.", { linjer: 7 })
        ]
      },
      {
        navn: "Fjerde akt", ferd: [], km: "KM14181 KM14171", antall: 0,
        inn: [
          `De hadde jo skrevet hver sin fjerde akt, i uke etter uke. I Teodors holdt Ingeniøren en tale på to sider. I Olines giftet Kjøpmannen seg. Lamins endte med en drøm, og Naylas med en ulv. Wiktorias var på polsk og norsk om hverandre, og Eskils var bare en liste over lyder. De hadde brukt over tre tusen ord.

Mandagen før premieren la de alle arkene på scenegulvet og leste dem en siste gang. «De er gode», sa Ingvild.

«Ja», sa Oline. Så tok hun fram den røde blyanten og strøk alt sammen, bortsett fra ett ord.

### Å stryke er også å skrive
Det er lett å tro at en tekst blir bedre av å bli lengre. Men forfattere bruker ofte mer tid på å ta bort enn på å legge til. Det som *ikke* står der, kan være det sterkeste i hele teksten, for da må leseren eller publikum fylle hullet selv.

**Stillhet er et virkemiddel**, akkurat som rim og sammenligninger. På scenen kan den bety at noen er redd, at noen har skjønt noe, eller at det ikke finnes ord. I et skuespill står det gjerne som en sceneanvisning: *(Pause.)* I en fortelling kan du lage den med en kort setning, et linjeskift eller noe helt annet som skjer:`,
          { tab: [["Sier for mye", "Lar det være stille"], ["«Jeg er så lei meg for at du reiser, for du er min beste venn», sa hun.", "«Har du husket votter?» sa hun."], ["Han ble kjemperedd og skjønte at noen var i huset.", "Han slo av radioen. Trappa knaket én gang til."], ["Alle var enige om at det hadde vært en fantastisk forestilling.", "Ingen reiste seg."]] },
          { eks: "Stryk til halv lengde uten å miste noe viktig: *«Døra, som var veldig gammel og av tre, gikk helt sakte opp, og det knirket skikkelig høyt, og alle ble veldig spente på hva som var bak den.»*", los: ["Hva *må* være med? Døra går opp. Det knirker. Noen venter.", "Stryk forsterkerne: *veldig, helt, skikkelig, veldig*. De er oftest luft.", "Stryk det leseren skjønner selv: Alle *er* spente når en gammel dør går opp sakte.", "Ferdig: *Den gamle døra gikk sakte opp. Det knirket. Ingen pustet.* Fra 28 ord til 10, og mer spenning."] },
          { les: "Fjerde akt", av: "Fortalt av seks stemmer", f: fjerde(), tekst: `**Teodor:** Salen var full. Folk satt med frakkene på fanget og visste ikke hvorfor. På bakerste rad satt fire fra kraftverket i penklær. I tredje akt hvisket jeg replikken min, og hele salen lente seg fram. Jeg har aldri fått folk til å høre så godt etter før. Og jeg som pleide å rope.

**Eskil:** Jeg satt i sufflørkassa med hånda på gulvet. Klokka 18.57 kjente jeg det. Det var ikke en lyd. Det var bare at gulvet begynte å leve.

**Nayla:** Den siste replikken er min. Men da jeg skulle si den, snudde jeg meg mot første rad og rakte ut hånda. Det hadde vi avtalt, hun og jeg. Åsta reiste seg i den gamle kåpa si. Hun la hånda bak øret, akkurat som på bildet. Så sa hun den på sitt eget språk, med en stemme som bar helt til bakerste rad: «Hysj. *Høyr.*»

**Oline:** Så fikk hun skuldrene mine å holde seg i, og Oddvar slo opp dørene. Jeg har prøvd å beskrive det i fem dager nå. Jeg har strøket alt.

**Lamin:** Det første som kom inn, var lukta. Den luktet stein.

**Wiktoria:** Så kom resten. Jeg samler på ord, og jeg hadde *dun* og *drønn* og *sus* og *szum*, som er det polske. Ingen av dem var store nok. Karin Moan satt med hånda for munnen. Marja nynnet på noe, helt lavt, og jeg så at leppene hennes beveget seg, men jeg hørte det ikke, for nå var de to om det. Og på første rad satt Britta, som ikke har sovet godt siden 1953. Hun hadde lukket øynene. Hun smilte. Hun sov.

**Eskil:** Klokka 19.30 stengte de luken. Det tok lang tid før det ble stille. Så klappet ingen. Det var det fineste.

Så klappet alle.` },
          { tenk: "Hvem forteller hva? Se på de seks. Hva legger hver av dem merke til, og hvordan passer det med det du vet om dem?", svar: "Eksempler: Eskil kjenner lyden gjennom gulvet. Lamin merker lukta. Wiktoria leter etter ord. Teodor oppdager at lav stemme virker. Nayla ser gester og farger. Oline, som skriver, finner ikke ord og stryker. Samme hendelse, seks synsvinkler." },
          `### Nå er det din tur
Du skal skrive **din egen siste akt**. Ikke til dette stykket, men til noe *du* har begynt på eller vil finne på. Velg én ting som skal være sterkest, og bestem hva du *ikke* skal si. Stykket til Elna svarer aldri på om det var riktig å bygge tunnelen. Det slipper bare fossen til, og så må folk finne ut av resten på vei hjem.`,
          { regel: "Sjekk slutten din:\n\n1. Følger den av det som har skjedd før, og er den likevel ikke helt som ventet?\n2. Er det noe leseren kan finne ut selv? Stryk forklaringen.\n3. Er den siste setningen kort nok til å bli husket?" },
          { feil: "Mange tror at en åpen slutt betyr at forfatteren ikke visste hva som skulle skje.", rett: "En god åpen slutt er planlagt. Forfatteren vet hva hen lar stå åpent, og gir deg nok til å tenke videre. En *uferdig* slutt lar deg stå igjen med spørsmål om *handlingen*. En åpen slutt gir deg spørsmål om *livet*." }
        ],
        oppg: [
          O(1, "Hvilken linje lar mest være usagt?\n\na) «Jeg savner deg veldig», sa han.\n\nb) Han dekket på til to.\n\nc) Han var trist fordi hun var borte.", "b)"),
          O(2, "Stryk alle ordene som ikke trengs: *Det var helt sikkert og absolutt veldig mørkt der inne i det mørke rommet.*", "Eksempel: Det var mørkt i rommet."),
          O(3, "Skriv en replikk der noen er sint uten å si det. La en ting i rommet hjelpe til.", "Eksempel: «Nei da, det går helt fint», sa hun og satte koppen så hardt i bordet at fatet sprakk.", { linjer: 3 }),
          O(4, "Skriv et kort dialogutdrag med seks replikker og minst to pauser i sceneanvisningene. De to snakker om været, men leseren skal skjønne at det egentlig gjelder noe annet.", "Du vurderer selv. La en annen lese det og si hva det egentlig handlet om. Gjettet hen riktig, virket stillheten.", { linjer: 9 }),
          O(5, "Skriv din egen siste akt eller siste side, 150–300 ord, i skriveboka eller på en datamaskin. Skriv den først så lang du vil. Stryk så en tredjedel. Legg de to utgavene ved siden av hverandre og skriv hva som ble borte, og hva som ble sterkere.", "Du vurderer selv med de tre punktene i regelen. Savnet du noe av det du strøk? Da kan det få komme inn igjen."),
          O(5, "Er det rett å legge en foss i rør for å lage strøm? Skriv åtte til tolv setninger der du tenker gjennom saken fra to sider. Du kan godt slutte uten å være sikker, men si hva du er i tvil om.", "Åpent svar. For: ren strøm til hus, sykehus og arbeidsplasser. Imot: naturen, dyrene, stedet folk er glad i. Å si hva man er i tvil om, og hvorfor, heter å *reflektere*. Det er ikke det samme som å ikke mene noe.", { linjer: 12 })
        ]
      },
      {
        navn: "Etter teppefall", ferd: [], km: "KM14181 KM14182", antall: 0,
        inn: [
          `Mandag morgen lå Dunfoss Blad på alle pultene. Anmelderen hadde sittet på fjerde rad.`,
          { les: "Verd å vente på i 75 år", av: "Anmeldelse i Dunfoss Blad, mandag 29. november 2027 (laget for boka)", tekst: `**«Da fossen tidde» av Elna Lund. 6. trinn ved Dunfoss skole. Folkets Hus, fredag 26. november.**

Det er sjelden en anmelder får beskjed om å ta på seg lue før siste akt.

Stykket handler om en bygd som roper så høyt at ingen hører hverandre. En ingeniør vil legge fossen i tunnel, en kjøpmann vil tjene på det, og en jente stiller de spørsmålene de voksne ikke har tenkt på. Så stanser isen fossen en natt, og stillheten forandrer alt.

Elevene spiller med alvor og humor. Aller best er Ingeniøren (Teodor), som begynner med å skrike og ender med å hviske. Når han sier «Jeg har aldri hørt klokka mi før», kunne vi høre våre egne. Papirdukkene Nayla har laget, er enkle og klare, og lyset følger stemningen uten å mase.

Ikke alt sitter. Første akt er så høylytt at noen replikker drukner, og det gjør de også når det er meningen at vi skal få dem med oss. Pausen etter andre akt var for lang. Kaffen var god, men spenningen ble kald.

Men så kommer fjerde akt. Jeg skal ikke fortelle hva som skjer. Jeg skal bare si at det ikke blir sagt ett eneste ord, og at jeg aldri har sett så mange voksne mennesker sitte så stille så lenge.

Gå og se det hvis de spiller det igjen. Ta med lue. Og ta med noen du pleier å krangle med.` },
          `En **anmeldelse** gjør tre ting: Den *forteller* kort hva det er, den *vurderer* hvor godt det er, og den *begrunner* vurderingen. Det siste er viktigst. «Kjempebra!» er en mening. «Aller best er Ingeniøren, som begynner med å skrike og ender med å hviske» er en mening *med øyne i*.`,
          { tab: [["Del", "Spørsmålet den svarer på", "Vanlig fallgruve"], ["Fakta først", "Hva, av hvem, hvor og når?", "Glemt til slutt"], ["Kort om handlingen", "Hva handler det om?", "Røper slutten"], ["Det som virker", "Hva er bra, og hvor ser jeg det?", "Bare «bra» og «gøy»"], ["Det som ikke virker", "Hva kunne vært bedre?", "Slemt, eller glemt"], ["Rådet", "Hvem passer det for?", "Mangler helt"]], t: "Byggeplanen virker også for bøker, filmer, spill og restauranter." },
          { eks: "Gjør om *«Spillet var dårlig»* til noe leseren kan bruke.", los: ["Spør deg selv: *Hva* var dårlig? Styringen? Historien? Lyden?", "Finn stedet: *Når* merket du det? «I båten på nivå tre.»", "Beskriv hva som skjedde: *«Båten svinger et sekund etter at jeg trykker.»*", "Ferdig: *«Historien er god, men i båten på nivå tre blir styringen så treg at jeg krasjet elleve ganger. Tålmodige spillere får mest ut av det.»* Nå kan leseren bestemme selv."] },
          { regel: "Vurder **arbeidet**, ikke mennesket. *«Replikkene druknet i første akt»* går an å gjøre noe med. *«Hun er dårlig»* gjør bare vondt. Tenk at den som har laget det, leser det du skriver. Det gjør de." },
          `### Og så?
Tirsdag kom det en konvolutt til. Kraftverket lurte på om skolen kunne tenke seg å spille stykket neste høst også. «Vi kan ikke love noe», sto det, «men vi har begynt å snakke om det i lunsjen.»

Karin Moan har fått dørnøkkelen på et bånd rundt halsen. «Det var mykje betre enn i 1952», skrev Åsta, «for den gongen hadde vi jo inga fjerde akt.» Britta har tatt opp fossen på telefonen og spiller den hver kveld klokka elleve i Östersund.

Nettsiden har rettet *Einar* til *Elna*.

Og heftet? Det ligger under scenen igjen, akkurat der det lå, under sufflørkassa. De la noe ved siden av: et nytt hefte med blå perm. Det har mange replikker og en del stikkord, og på siste side står det «5. AKT».

Under står det ingenting.`,
          { visste: "Å skrive for noen som ikke er født ennå, er noe av det merkeligste språket kan. Elna Lund er en oppdiktet person, men det finnes ekte tekster som har ventet i jorda i over tusen år på at noen skulle kunne lese dem. Det du skriver i dag, vet du ikke hvem som finner." },
          { feil: "Mange tror at en anmelder må være streng for å bli trodd.", rett: "En anmelder må være *ærlig og tydelig*. Den som skryter av alt, er til liten hjelp, og den som klager på alt, er det også. Finn alltid minst én ting som virker, og én som kunne vært bedre. Begrunn begge." }
        ],
        oppg: [
          O(1, "Fakta, vurdering eller begrunnelse?\n\na) «Filmen varer i 94 minutter.»\n\nb) «Slutten er skuffende.»\n\nc) «Skurken gir seg uten at vi får vite hvorfor.»", "a) fakta b) vurdering c) begrunnelse (den forklarer hvorfor slutten skuffer)"),
          O(2, "Finn i anmeldelsen:\n\na) to ting som får ros\n\nb) to ting som får kritikk\n\nc) rådet til leseren", "a) for eksempel Ingeniøren, papirdukkene, lyset eller fjerde akt b) replikker som drukner i første akt, og den lange pausen c) Gå og se det, ta med lue og en du pleier å krangle med", { linjer: 3 }),
          O(3, "Hvorfor forteller ikke anmelderen hva som skjer i fjerde akt? Hvordan får hen likevel sagt at det er bra?", "Hen vil ikke ødelegge overraskelsen for andre. I stedet beskriver hen virkningen: at det ikke blir sagt et ord, og at mange voksne satt helt stille lenge.", { linjer: 3 }),
          O(4, "Skriv en anmeldelse av noe du kjenner godt, for eksempel en bok, en film, et spill eller skolematen. Bruk alle fem delene i byggeplanen, 120–200 ord. Lag stikkord her, og skriv i skriveboka eller på en datamaskin.", "Du vurderer selv. Sett strek under hver begrunnelse. Er det færre enn tre, trenger teksten mer.", { linjer: 5 }),
          O(5, "Skriv anmeldelsen av *denne boka*. Hva virket, hva kunne vært bedre, og hvem ville du anbefalt den til? Begrunn med eksempler fra minst tre kapitler, og ikke røp hvem den sjette rollen er.", "Du vurderer selv. Klarte du å si noe om slutten uten å røpe den?", { linjer: 9 }),
          O(5, "Bla tilbake til svaret ditt på den aller siste oppgaven i brevkapittelet, der du skrev hva du trodde. Hvilke spor hadde du sett, og hvilket gikk deg forbi? Skriv hva du vil se etter neste gang du leser en tekst med en hemmelighet.", "Du vurderer selv. Mange overså sporene fordi de lette etter et *menneske*. Å oppdage hva du tok for gitt, er noe av det viktigste en leser kan lære.", { linjer: 6 })
        ]
      }
    ],
    samf: hefter(),
    sam: ["Tre spørsmål før du sender: **Er det sant? Er det vennlig og trygt? Ville jeg sagt det høyt?** Går det galt, så rett opp på samme sted, og få hjelp.", "**Spør først** før du deler bilder av andre. Sletter du noe, kan andre likevel ha det.", "En **presentasjon** må ha en tydelig vei: fang, fortell hva, to–tre punkter, avslutt. Bruk stikkord, se opp, ta pauser.", "Hånda er god til å huske og velge, **tastaturet** til å rette og flytte. Korrektur leses best på papir og neste dag.", "**Stillhet er et virkemiddel.** Stryk det leseren kan finne ut selv.", "En **anmeldelse** forteller, vurderer og *begrunner*, og den gjelder arbeidet, ikke mennesket."]
  }
]];
}
