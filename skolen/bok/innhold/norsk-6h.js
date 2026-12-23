/* Norsk 6, kapittel 8: Et brev som må virke. HER KOMMER LØSNINGEN. Tegnesakene og rammen er forklart øverst i norsk-6.js.
   Utdraget fra Erasmus Montanus er kontrollert mot Project Runeberg (runeberg.org/emontanus, side 0051 og 0052) og overført til moderne norsk. Slippingen av vann i Rjukanfossen under Marispelet er kontrollert mot kilder. */
{
const { TEPPE, GULL, NATT, PAPIR, SOT, VANN, IS, TRE, TRE2, SERIF, SKRIV, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, slump6, scene6, snitt6, ledd6, lyd6, O } = BOKER["norsk-6"].v;
// Bakteppet halvveis nede. Bak det skimtes planker, men ikke hva de dekker
const ned = () => scene6(r6(80, 56, 520, 230, "#4a3322") + Array.from({ length: 14 }, (_, i) => p6(`M${100 + i * 38} 56V280`, "none", "#35230f", 3, `opacity=".7"`)).join("") + r6(236, 70, 208, 216, "#5f432c") + p6("M236 286V70H444V286M340 70V286", "none", "#2c1b10", 5) + [[104, -3], [150, 2]].map(([y, v]) => g6(340, y, 1, r6(-128, -10, 256, 20, "#a07a4e", 2) + [-112, 112].map(x => c6(x, 0, 3, "#33241a")).join(""), ` rotate(${v})`)).join("") + glod6(340, 110, 150, "#cfe6f2", .25)
  + p6("M84 118Q200 208 330 176T596 236V290H84Z", "#4e7389") + p6("M84 118Q200 208 330 176T596 236", "none", "#c9dbe4", 7) + p6("M84 190L170 210L250 238L330 206L420 250L520 246L596 270V290H84Z", "#3a5870") + p6("M150 172q8 60 -4 116M280 196q10 50 0 92M420 198q-8 50 4 90M520 216q6 40 -2 72", "none", "#2f4a60", 4, `opacity=".7"`) + p6("M84 118V60M596 236V60", "none", "#d9b98a", 3), { foran: Array.from({ length: 46 }, (_, i) => { const r = slump6(i * 71 + 3); r(); return c6(100 + r() * 480, 90 + r() * 180, .8 + r() * 2.200, "#fff", `opacity="${rd(.15 + r() * .45)}"`); }).join(""), alt: "Scenen i Folkets Hus. Det gamle, malte bakteppet er på vei ned og henger skjevt. Bak det skimtes noen planker i den mørke veggen." });
const aapnet = () => snitt6(r6(552, 118, 18, 82, "#dfe9ee") + p6("M556 118L520 126V204L556 200Z", "#a5682f", TRE2, 2.500) + c6(526, 166, 3, SOT) + p6("M604 300V66L632 30L690 20V300Z", "#6d6a72") + p6("M620 48Q602 150 606 262H652Q646 150 668 30Z", "#c9e3f0") + p6("M626 62Q614 150 616 254M640 54Q632 150 634 256M654 46Q646 150 646 252", "none", "#fff", 3) + e6(628, 262, 40, 12, "#fff", `opacity=".9"`) + p6("M494 122q-18 40 0 78M470 112q-24 50 0 90M446 104q-28 56 0 100", "none", "#c23f1c", 4) + t6(632, 292, "fossen", { s: 19, halo: "#dfe9ee" }) + t6(530, 284, "dørene", { s: 19, halo: "#8b9c72" }) + p6("M544 270L540 210", "none", SOT, 2));
// Landskapet med stedsord
const steder = () => { const b = 660, h = 310, P = (x, y, t, a = "middle") => { const w = t.length * 11.200 + 16, X = a === "middle" ? x - w / 2 : x; return r6(X, y - 18, w, 26, "#c23f1c", 5) + t6(X + w / 2, y, t, { s: 20, f: "#fff" }); }; return ark6(b, h, klipp6(r6(0, 0, b, h, "#000", 8), r6(0, 0, b, h, "#dbe8ee") + p6("M0 310V210H130L176 96L210 88H300L340 70L470 46L660 40V310Z", "#8a857c") + p6("M210 88H470V52L340 70L300 88Z", "#8cc4e0") + r6(196, 62, 16, 42, "#d8d4cc") + p6("M196 104Q168 150 156 210", "none", "#b7c3c8", 12, `stroke-dasharray="3 9"`) + p6("M250 96Q300 200 470 232L560 236", "none", "#3f3a36", 20) + p6("M250 96Q300 200 470 232L560 236", "none", "#5aa7cf", 11) + r6(548, 206, 68, 48, "#e6ddc8") + p6("M542 208L582 184L622 208Z", "#5b3427") + r6(0, 210, 158, 100, "#7f9668") + p6("M158 214Q120 222 124 250T96 310H40Q80 262 100 236T158 210Z", "#a9b6ba") + r6(24, 158, 82, 54, "#f6ead3") + p6("M16 162L65 128L114 162Z", "#5b3427") + t6(65, 192, "Folkets Hus", { s: 13.500, v: 600 }) + t6(582, 235, "kraftverk", { s: 12.500, v: 600 })) + P(380, 34, "over fjellkanten") + P(386, 176, "gjennom tunnelen") + P(196, 52, "i demningen") + P(268, 262, "ned til elva") + p6("M184 256L136 250", "none", "#c23f1c", 3) + P(80, 114, "nedenfor") + P(548, 292, "inn i kraftverket"), 660, "Dunfoss i snitt: vann samlet bak en demning, en tunnel gjennom fjellet til kraftverket, et tørt fossefall og Folkets Hus nedenfor. Preposisjoner viser hvor vannet er."); };
const seter = () => { const b = 640, h = 244, S = (x, y, n, t, f) => p6(`M${x - 62} ${y + 40}V${y - 14}Q${x - 62} ${y - 34} ${x - 42} ${y - 34}H${x + 42}Q${x + 62} ${y - 34} ${x + 62} ${y - 14}V${y + 40}Z`, f) + c6(x, y - 34, 12, "#fff", `stroke="${f}" stroke-width="3"`) + t6(x, y - 29, n, { s: 14 }) + t6(x, y + 14, t, { s: 22, f: "#fff" }); const R = (y, l) => l.map((t, i) => S(80 + i * 160, y, i + 1, t, i === 1 ? "#c23f1c" : "#5c6f8c")).join(""); return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + R(52, ["Vi", "spiller", "stykket", "på fredag"]) + p6("M560 97C520 119 160 99 88 117M320 97C290 111 420 105 400 117", "none", "#8d8494", 2.500, `stroke-dasharray="6 6"`) + p6("M82 107l5 11l12 -6", "none", "#8d8494", 2.500) + R(168, ["På fredag", "spiller", "vi", "stykket"]) + t6(320, 234, "Verbet blir sittende på plass nummer to", { s: 19, v: 600 }), 640, "To rader med fire seter. Vi spiller stykket på fredag. På fredag spiller vi stykket. Verbet spiller sitter på sete to i begge."); };
const stein = () => { const b = 600, h = 290; return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + e6(300, 150, 270, 122, "#d9ecf4", `stroke="#2f6f8f" stroke-width="3"`) + t6(300, 58, "Ting som ikke kan fly", { s: 18 }) + c6(200, 160, 68, "#b9b4ab", `stroke="#6d6a72" stroke-width="3"`) + t6(200, 158, "steiner", { s: 18 }) + p6("M176 192q10 -20 26 -14q20 -4 22 14Z", "#6d6a72") + c6(414, 160, 58, "#f4d9c4", `stroke="#c23f1c" stroke-width="3"`) + t6(414, 152, "mødre", { s: 18 }) + c6(414, 176, 9, "#eebf98", `stroke="${SOT}" stroke-width="1.500"`) + p6("M400 202q14 -22 28 0Z", "#c23f1c") + t6(300, 252, "katter, hus, poteter …", { s: 15, v: 500, kurs: true }), 600, "En stor sirkel med ting som ikke kan fly. Inni ligger to sirkler som ikke berører hverandre: steiner og mødre."); };

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Et brev som må virke", f: ned(),
    laer: ["å bruke preposisjoner, konjunksjoner og subjunksjoner", "å sette komma når leddsetningen står først", "å variere setningene og holde verbet på plass", "å velge riktig mellom og og å", "å åpne, avslutte og begrunne en tekst slik at noen gjør noe", "å gi og få tilbakemelding"],
    inn: [
      { les: "Bak fjellet", av: "Fortalt av Eskil, fredag 12. november", tekst: `Fredag skulle det gamle bakteppet ned. Det hadde hengt der i syttifem år og luktet kjeller, og Nayla hadde malt et nytt.

Jeg sto under og holdt i tauet. Oddvar løsnet krokene, og hele fjellet kom sigende ned over oss med støvet foran seg. Det første jeg la merke til, var ikke noe jeg så. Det var trekken. Den hadde vært der hele høsten, og nå traff den meg midt i ansiktet.

Bak teppet var det ikke vegg. Det var to dører. De var høyere enn Oddvar og brede nok for en hest, og noen hadde spikret planker tvers over. Utenfra hadde vi sett dem hver eneste dag, to grå porter ned mot elva. Vi trodde de hørte til et skjul.

Nayla gikk bort og blåste. Under støvet sto det noe med blått kritt: **4. akt. Åpnes på stikkordet HØR.**

«Den tredje nøkkelen», sa Oddvar. Han så på knippet som om det hadde bitt ham. «Førti år har jeg båret på den.»

Vi brakk løs plankene. Nøkkelen gikk rundt med en lyd som en gammel mann som reiser seg. Så skjøv vi, alle sammen, og dørene gikk opp.

Utenfor lå elva. Og rett på den andre siden, så nær at jeg kunne ha kastet lua mi dit, sto fjellveggen, høy og svart og tørr. Det var der fossen hadde vært.

De andre begynte å snakke i munnen på hverandre. Jeg tok steinen opp av lomma, så de måtte være stille. Så skrudde jeg opp lyden i høreapparatene så langt den gikk, og lyttet. Vind. Et drypp. Et til. Ellers ingenting.

«Vi har lett etter feil slags stemme», sa jeg.

Jeg tenkte på Jenta med hånda bak øret. Hun poserte ikke for fotografen. Hun hørte på noe. Jeg tenkte på hullet i rekka. Jeg tenkte på fjerde akt, der det ikke står en eneste replikk, fordi det ikke er noen mennesker som skal si noe.

«Den sjette rollen er fossen», sa jeg. «Hele stykket roper de om den, og krangler om den, og Jenta spør om noen har spurt den. Så stanser isen den, og de hører hverandre. Og så sier hun *Hør*. Dørene går opp. Og da kommer den tilbake, på ordentlig, og alle må bare sitte der og … høre. *Det* er fjerde akt.»

«Og så stengte de luken», sa Wiktoria langsomt. «To dager før.»

«En av de medvirkende har mistet stemmen», sa Oline.

Teodor hadde satt seg på første rad. «Den sto ikke på lista vår», sa han. «Fordi vi aldri spurte om den kunne være noen.»` },
      { f: aapnet(), t: "Slik var det tenkt i 1952: Dørene åpnes, og lyden av den virkelige fossen fyller salen. De røde strekene er lyden." },
      `Bla gjerne tilbake nå. Alt lå der hele tiden:`,
      { tab: [["Sporet", "Det vi trodde", "Det det betydde"], ["4. akt var tom.", "Noen hadde glemt å skrive slutten.", "Ingen mennesker skulle si noe."], ["«Publikum bes kle seg godt.»", "Salen var kald.", "Dørene skulle stå åpne i desember."], ["Et hull midt i rekka på bildet", "Noen kom for sent.", "Det var plass til den sjette. Den sto bak dem."], ["«Gå ut og hør selv», sa Johan.", "Han ville ikke svare.", "Det *var* svaret."], ["Ánne gikk hjem sammen med «en».", "Hun hadde en venninne.", "Hun gikk langs fossen hver kveld."], ["«Den kunde ingen annan spela.»", "En dyktig skuespiller", "Nettopp."]] },
      { f: lyd6([[22, .95, "1. akt"], [22, .7, "2. akt"], [16, .14, "3. akt"], [22, 1, "4. akt"]], { alt: "Lydstripe for stykket: høyt i første akt, litt lavere i andre, nesten stille i tredje og høyest i fjerde" }), t: "Stykket tegnet som lyd: Alle roper, så krangler de, så snakker de lavt. Til slutt kommer fossen. Tredje akt er kort og lav fordi den gjør plass." },
      `Så kom det neste spørsmålet, og det var Teodor som stilte det: «Hvordan spiller vi det uten foss?»

Det var fjorten dager til premieren. De kunne spille av et opptak, men Eskil ristet på hodet. Da var de tilbake ved spørsmålet i andre akt: *Har De spurt den?* Bare at denne gangen var det et kraftverk de måtte spørre. De måtte skrive et brev, og det måtte virke. Teodors første utkast lød slik:`,
      { les: "Utkast 1", av: "Av Teodor, skrevet på fire minutter", tekst: `Hei. Dere må åpne luken for vi skal ha teater og det er viktig og vi trenger vann. Vi skal spille på fredag 26. november. Vi skal begynne klokka seks. Vi skal prøve og være ferdige til halv åtte. Når det er fjerde akt må vannet komme. Hvis dere ikke gjør det blir det dumt. Det var alt.` },
      `Alt i brevet er sant, og likevel ville de fleste lagt det bort. I dette kapittelet bygger gruppa det på nytt, setning for setning. Du får bygge ditt eget samtidig.`
    ],
    del: [
      {
        navn: "Små ord, store jobber", ferd: ["s6-preposisjon-konjunksjon"], antall: [1, 1, 1, 1, 1],
        inn: [
          `*Dere må åpne luken for vi skal ha teater og det er viktig og vi trenger vann.* Fire tanker er limt sammen med *for, og, og*. Leseren aner ikke hvilken som er viktigst. Løsningen er de minste ordene i språket. Det finnes tre slag.

**Preposisjoner** forteller hvor noe er, hvor det skal, eller når det skjer: *i, på, under, gjennom, bak, etter*. De står nesten alltid foran et navn eller en ting.`,
          { f: steder(), t: "Følg vannet. Bytt ut én preposisjon, og det renner et helt annet sted." },
          `**Konjunksjoner** binder sammen deler som er **like viktige**. Det er bare fem du trenger: **og, men, eller, for, så**. Hver av dem har sin jobb:`,
          { tab: [["Ord", "Jobben", "Eksempel"], ["og", "legger til", "Fossen er tørr, **og** dørene er spikret igjen."], ["men", "sier imot", "Fossen er tørr, **men** luken virker."], ["eller", "gir et valg", "Vi får vann, **eller** vi spiller uten."], ["for", "gir grunnen", "Vi skriver, **for** vi trenger hjelp."], ["så", "gir følgen", "Vi trenger hjelp, **så** vi skriver."]] },
          `Når konjunksjonen binder sammen to **helsetninger**, setninger som kan stå alene hver for seg, skal det være **komma** foran den. Se på eksemplene i tabellen: Du kunne satt punktum i stedet.

**Subjunksjoner** er annerledes. De innleder en **leddsetning**, en setning som ikke kan stå alene: *at, fordi, hvis, når, da, mens, selv om, siden*. *Fordi vi trenger vann.* Ja? Hva da? Leseren venter på resten. Leddsetningen er altså ikke like viktig. Den henger på en annen.`,
          { regel: "**Ikke-prøven:** Er du i tvil om det er en leddsetning, sett inn *ikke*.\n\nLeddsetning: *ikke* kommer **foran** verbet: *… fordi luken **ikke** åpnes*\n\nHelsetning: *ikke* kommer **etter** verbet: *… for luken åpnes **ikke***" },
          `### For eller fordi?
De betyr nesten det samme, men de hører til hvert sitt slag. *For* er en konjunksjon: komma foran, og aldri først i setningen. *Fordi* er en subjunksjon: ikke komma foran, og kan gjerne stå først.

> Vi skriver til dere**,** **for** vi trenger vann.
> Vi skriver til dere **fordi** vi trenger vann.
> **Fordi** vi trenger vann, skriver vi til dere.`,
          { eks: "Rydd i setningen: *Dere må åpne luken for vi skal ha teater og det er viktig og vi trenger vann.*", los: ["Hva er viktigst? At de åpner luken. Det skal være helsetningen.", "Hva er grunnen? Stykket trenger vann. Bruk *fordi*.", "*Det er viktig* sier ingenting. Leseren kan ikke se hvorfor. Stryk det, og la grunnen gjøre jobben.", "Ferdig: *Vi spør om dere kan åpne luken **fordi** det er fossen som spiller hovedrollen i fjerde akt.*"] },
          `### Faste par
Noen preposisjoner er bundet til et bestemt ord, og da hjelper det ikke å tenke på sted. *Redd **for**, glad **i**, lei **av**, flink **til**, interessert **i**, stolt **av**, vente **på**.* De må du lære som par. Skurrer det når du leser *glad på*? Da kan øret ditt dem allerede.`,
          { feil: "Mange deler opp for mye og skriver: *Vi trenger vann. Fordi fossen spiller en rolle.*", rett: "*Fordi* innleder en leddsetning, og den kan ikke stå alene. Fest den til helsetningen: *Vi trenger vann fordi fossen spiller en rolle.* I replikker og reklame kan du bryte regelen med vilje. I et brev til et kraftverk gjør du det ikke." }
        ],
        oppg: [
          O(1, "Hvilket slag er ordet: preposisjon, konjunksjon eller subjunksjon?\n\na) under\n\nb) men\n\nc) hvis\n\nd) mellom\n\ne) selv om", "a) preposisjon b) konjunksjon c) subjunksjon d) preposisjon e) subjunksjon"),
          O(2, "Bind sammen med en konjunksjon, og sett komma: *Dørene var låst. Oddvar hadde nøkkelen.* Lag to utgaver som sier litt ulike ting.", "Eksempler: Dørene var låst, **men** Oddvar hadde nøkkelen. Dørene var låst, **og** Oddvar hadde nøkkelen. (Den første gir håp, den andre bare opplyser.)", { linjer: 2 }),
          O(3, "Bruk ikke-prøven. Er delen etter kommaet eller bindeordet en leddsetning?\n\na) Vi venter, for svaret kommer snart.\n\nb) Vi venter fordi svaret kommer snart.\n\nc) Vi spiller selv om svaret kommer sent.", "a) nei: *for svaret kommer ikke snart* b) ja: *fordi svaret ikke kommer snart* c) ja: *selv om svaret ikke kommer …*", { linjer: 3 }),
          O(4, "Sett inn riktig preposisjon: *Vi er stolte … stykket, spente … svaret og litt redde … at noen skal fryse.*", "stolte **av** stykket, spente **på** svaret og litt redde **for** at noen skal fryse"),
          O(5, "Skriv om *Vi skal spille på fredag. Vi trenger vann. Vannet må komme i fjerde akt.* til én setning. Bruk minst én preposisjon, én konjunksjon og én subjunksjon, og sett navn på dem.", "Eksempel: *Når* (subjunksjon) vi spiller **på** (preposisjon) fredag, trenger vi vann, **og** (konjunksjon) det må komme **i** (preposisjon) fjerde akt.", { linjer: 4 })
        ]
      },
      {
        navn: "Komma når noe kommer først", ferd: ["s6-leddsetning-komma"], antall: [1, 1, 1, 1, 1],
        inn: [
          `*Når det er fjerde akt må vannet komme.* Les Teodors setning høyt. Du tar en liten pause før *må*, gjør du ikke? Den pausen har en regel.

Setningen har to deler. *Når det er fjerde akt* er en **leddsetning**. Den kan ikke stå alene. *Må vannet komme* er resten.`,
          { regel: "Står leddsetningen **først**, skal det være komma etter den.\n\n*Når det er fjerde akt**,** må vannet komme.*" },
          `Hvorfor må leseren ha hjelp akkurat der? Fordi to setninger møtes. Uten komma leser øyet videre og snubler. Prøv: *Når Jenta lytter publikum også.* Lytter Jenta publikum? Med komma er det klart: *Når Jenta lytter, lytter publikum også.*

### Finn stedet der verbene møtes
Trikset er å lete etter verbene. Leddsetningen har sitt verb, resten har sitt, og kommaet skal stå mellom dem, rett før det andre:`,
          { f: ledd6([["Når Jenta", "U", "leddsetning"], ["**sier**", "V", "verb 1"], ["«Hør»**,**", "U", "leddsetning"], ["**åpner**", "V", "verb 2"], ["Oddvar", "S"], ["dørene", "O"]]), t: "Kommaet står rett før verb 2." },
          { tab: [["Leddsetningen først: komma", "Leddsetningen sist: oftest ikke komma"], ["**Hvis dere sier ja,** ringer vi Åsta.", "Vi ringer Åsta hvis dere sier ja."], ["**Mens publikum sitter,** åpnes dørene.", "Dørene åpnes mens publikum sitter."], ["**Selv om det er kaldt,** blir alle sittende.", "Alle blir sittende selv om det er kaldt."]] },
          `De to kolonnene betyr det samme. Hvorfor da velge? Det som står **først**, får leseren til å tenke på nettopp det. *Hvis dere sier ja* i starten av setningen lar kraftverket smake litt på ordet *ja*.

### Kjenn igjen dem som kan komme først
Leddsetninger begynner ofte med *når, da, hvis, fordi, siden, mens, før, etter at, selv om* eller *for at*. Ser du et av dem som første ord i setningen, bør du lete etter kommaet.

Men ikke alt som står først, er en leddsetning. *Fredag 26. november skal vi spille.* Her er det bare ett verb i hele setningen (*skal spille* hører sammen). Ingen leddsetning, ikke noe komma.`,
          { eks: "Sett inn komma der det trengs: *Etter at dørene er åpnet skal ingen snakke. Etter forestillingen serverer vi vafler.*", los: ["Første setning: Finn verbene. *Er åpnet* og *skal snakke*. To verb, to setninger.", "*Etter at dørene er åpnet* kan ikke stå alene. Den står først. Altså komma før *skal*.", "Andre setning: Bare ett verb, *serverer*. *Etter forestillingen* er ikke en setning, bare et ledd som sier når.", "Ferdig: *Etter at dørene er åpnet**,** skal ingen snakke. Etter forestillingen serverer vi vafler.*"] },
          { feil: "Mange setter komma etter alt som står først i setningen, fordi man gjør det på engelsk: *On Friday, we have a play.*", rett: "På norsk trengs et **verb** i delen som står først. *På fredag har vi teater.* Ikke komma. *Når det blir fredag, har vi teater.* Komma." }
        ],
        oppg: [
          O(1, "Hvor skal kommaet stå?\n\na) Hvis luken åpnes kommer vannet.\n\nb) Da teppet falt klappet alle.", "a) Hvis luken åpnes, kommer vannet. b) Da teppet falt, klappet alle.", { linjer: 2 }),
          O(2, "Flytt leddsetningen fram, og sett komma: *Oddvar låser dørene når alle har gått hjem.*", "Når alle har gått hjem, låser Oddvar dørene.", { linjer: 2 }),
          O(3, "Trengs det komma? Forklar hvorfor eller hvorfor ikke.\n\na) Om kvelden fryser det.\n\nb) Når kvelden kommer fryser det.", "a) Nei. Det er bare ett verb (*fryser*), så *om kvelden* er ikke en leddsetning. b) Ja: *Når kvelden kommer, fryser det.* Det er to verb, og leddsetningen står først.", { linjer: 3 }),
          O(4, "Rett de to siste setningene i Teodors utkast: *Når det er fjerde akt må vannet komme. Hvis dere ikke gjør det blir det dumt.* Gjør også den siste vennligere uten å fjerne *hvis*.", "Eksempel: Når det er fjerde akt, må vannet komme. Hvis dere ikke kan, spiller vi likevel, men da må fossen være stille én gang til.", { linjer: 4 }),
          O(5, "Skriv fem setninger om et uvær. Tre av dem skal begynne med en leddsetning, én med et annet ledd, og én med subjektet. Sett komma riktig.", "Eksempel: Da vinden tok tak, ristet hele huset. Fordi strømmen gikk, tente vi lys. På taket hamret regnet. Når det lynte, telte vi. Vi sovnet til slutt.", { linjer: 6 })
        ]
      },
      {
        navn: "Verbet sitter på sete to", ferd: ["s6-setningsstart"], antall: [1, 1, 1, 1, 1],
        inn: [
          `*Vi skal spille på fredag. Vi skal begynne klokka seks. Vi skal prøve …* Tre setninger, og alle begynner med *Vi skal*. Det er ikke feil, men det høres ut som en som banker på samme dør hele tiden.

Løsningen er å la noe annet stå først. På norsk kan du flytte fram nesten hva som helst: når, hvor, hvorfor, til og med objektet. Men én ting får ikke flytte på seg.`,
          { f: seter(), t: "Norske helsetninger er som en teaterrad der **verbet** har fast plass. Flytter noe annet fram, må subjektet reise seg og sette seg på den andre siden." },
          { regel: "I en vanlig helsetning står verbet **på plass nummer to**, uansett hva som står først.\n\n*Vi **spiller** stykket på fredag.*\n\n*På fredag **spiller** vi stykket.*\n\n*Stykket **spiller** vi på fredag.*" },
          `Plass nummer to betyr ikke *ord* nummer to. *På fredag klokka seks* er fire ord, men ett ledd, og hele leddet sitter på sete én. Det samme gjelder en lang leddsetning: *Når det er fjerde akt* fyller hele det første setet. Verbet kommer rett etterpå, og derfor er kommaet så lett å plassere.

### Hvorfor er dette vanskelig?
Fordi mange språk gjør det annerledes. På engelsk heter det *On Friday we play*, med verbet på plass tre. Wiktoria fortalte at hun brukte et helt år på å slutte å skrive «På fredag vi spiller». «På polsk kan verbet stå nesten hvor det vil», sa hun. «På norsk er det sjefen.»

### Hva er det lurt å sette først?
Første plass er lyskasteren. Det du setter der, ser leseren på:`,
          { tab: [["Setningen", "Lyset faller på"], ["Fossen spiller hovedrollen i 4. akt.", "fossen"], ["I 4. akt spiller fossen hovedrollen.", "tidspunktet"], ["Hovedrollen spiller fossen.", "overraskelsen"]] },
          `Et annet triks er å la begynnelsen peke tilbake på setningen før: *Dørene åpnes klokka sju. **Da** må vannet være der.* Slik henger teksten sammen, og du slipper *vi, vi, vi*.`,
          { eks: "Få liv i avsnittet: *Vi skal spille på fredag 26. november. Vi skal begynne klokka seks. Vi åpner dørene klokka sju. Vi trenger vann da.*", los: ["Hva er viktigst for kraftverket? Når vannet må komme. Det bør få en god plass.", "Slå sammen de to første: *Fredag 26. november klokka 18 spiller vi stykket i Folkets Hus.* Tidspunktet først, og verbet på plass to.", "La neste setning begynne med stedet i stykket: *I fjerde akt åpnes dørene.*", "Pek tilbake: *Da trenger vi vann.* Kort setning til slutt gir trykk.", "Les høyt. Hører du at den siste setningen lander?"] },
          `Ikke flytt på *alt*. Begynner alle setningene med noe rart, blir det like slitsomt som *vi, vi, vi*. Bland. Og bland lengden også: en lang, en kort. Rytmen hører du bare når du leser høyt.`,
          { feil: "Mange mister verbet når de flytter fram noe langt: *Etter at vi hadde lett i seks uker, vi fant dørene.*", rett: "Tell leddene, ikke ordene. *Etter at vi hadde lett i seks uker* er ledd én. Da må verbet komme nå: *… **fant** vi dørene.*" }
        ],
        oppg: [
          O(1, "Hvilken setning er riktig?\n\na) I kjelleren vi fant en kasse.\n\nb) I kjelleren fant vi en kasse.", "b)"),
          O(2, "Begynn med det som er uthevet, og flytt resten der det må stå.\n\na) Oddvar serverer vafler **etter forestillingen**.\n\nb) Jeg har aldri sett **en foss**.", "a) Etter forestillingen serverer Oddvar vafler. b) En foss har jeg aldri sett.", { linjer: 2 }),
          O(3, "Skriv *Lamin glemte lykta hjemme i går* på tre andre måter. Alle ordene skal være med. Hvor faller lyset i hver av dem?", "I går glemte Lamin lykta hjemme (tida). Lykta glemte Lamin hjemme i går (lykta). Hjemme glemte Lamin lykta i går (stedet, litt uvanlig).", { linjer: 4 }),
          O(4, "Rett de to setningene som er gale.\n\na) Da vi åpnet døra, vi hørte ingenting.\n\nb) Bak huset ligger elva.\n\nc) Hver eneste kveld hun gikk hjem alene.", "a) Da vi åpnet døra, **hørte vi** ingenting. b) riktig c) Hver eneste kveld **gikk hun** hjem alene.", { linjer: 3 }),
          O(5, "Finn en tekst du har skrevet før. Sett strek under det første leddet i hver setning. Hvor mange begynner med *jeg, vi, han, hun* eller *så*? Skriv om fem setninger, og les begge utgavene høyt.", "Du vurderer selv. Ble den nye bedre, eller bare annerledes? Behold det som var best.", { linjer: 7 })
        ]
      },
      {
        navn: "Og eller å", ferd: ["s6-og-aa"], antall: [1, 1, 1, 1, 1],
        inn: [
          `*Vi skal prøve og være ferdige.* Oline satte en rød ring rundt *og*. «Det heter det jo», sa Teodor. «Hør selv!» Og han hadde rett i at det *høres* slik ut. De fleste i Norge uttaler *og* og *å* helt likt. Derfor er dette en av de vanligste feilene også hos voksne. Øret kan ikke hjelpe deg. Du må tenke på hva ordet *gjør*.`,
          { rad: [{ f: F.ark("**og** betyr *pluss*\n\nDet binder sammen to like ting:\n\nlys **og** lyd\n\nhun satt **og** ventet", { tittel: "OG", farge: "bla" }) }, { f: F.ark("**å** hører til et verb\n\nVerbet står i **infinitiv**, grunnformen:\n\n**å** lytte\n\nprøve **å** vente", { tittel: "Å", farge: "rod" }) }] },
          { regel: "**Fortidsprøven:** Sett setningen i fortid.\n\nFår *begge* verbene fortid, skal det være **og**: *Hun sitter og hører* → *Hun **satt** og **hørte**.*\n\nBlir det siste verbet stående i infinitiv, skal det være **å**: *Hun prøver å høre* → *Hun **prøvde** å **høre**.*", navn: "Den ene prøven du trenger" },
          `Hvorfor virker den? Fordi *og* betyr at to like ting er lagt sammen. Skjer begge i går, må begge kle seg i fortid. *Å + verb* er derimot som et navn på en handling, *å svømme, å lese*, og navnet forandrer seg ikke selv om det skjedde i går.

### Snarveier
Når et verb kommer rett etter *til, for, uten, av, ved* eller *etter*, skal det ha **å** foran seg: *uten **å** vente, flink til **å** lytte*. Det samme gjelder etter verb som *begynne, slutte, prøve, huske, glemme, like, pleie* og *lære*.

Disse går nesten alltid med **og**: *sitte og, stå og, ligge og, gå og, komme og, ta og*: *De sto **og** lyttet. Kom **og** se!* Når du ber noen om noe, er fortidsprøven fortsatt din venn: *Kom og se* → *Han **kom** og **så**.*

### Når to infinitiver henger sammen
*Vi trenger folk som liker **å** bære **og** snekre.* Folkene liker to ting: å bære *pluss* å snekre. Du kan godt si *å* to ganger: *å bære og å snekre*. Hører du at *å* kan stå der i tillegg, er ordet mellom dem *og*.`,
          { eks: "Og eller å? *Vi begynner … rigge klokka fire … håper … bli ferdige til fem.*", los: ["Første: *Vi begynte … rigge.* Bare *begynte* fikk fortid. **å**: *begynner å rigge*.", "Andre: *Vi begynte … håpet.* Begge fikk fortid. **og**: *… klokka fire og håper*.", "Tredje: *Vi håpet … bli.* *Bli* står i ro. **å**: *håper å bli ferdige*.", "Ferdig: *Vi begynner **å** rigge klokka fire **og** håper **å** bli ferdige til fem.*"] },
          { feil: "Mange blander og skriver *Vær så snill og komme* eller *Vær så snill å kom*.", rett: "Se på det siste verbet. Står det i infinitiv, er det *å*: *Vær så snill **å** komme.* Er det en oppfordring, er det *og*: *Vær så snill **og** kom.* Begge måtene er riktige. Du må bare ikke blande dem." },
          `### Ikke stol på maskinen alene
Stavekontrollen finner *begyndte* og *vannn*. Men *og* og *å* er begge riktige ord, så ofte sier den ingenting. Noen programmer gjetter, og de gjetter ikke alltid rett. Prøven i hodet tar tre sekunder.`
        ],
        oppg: [
          O(1, "Sett inn *og* eller *å*.\n\na) salt … pepper\n\nb) glad i … synge\n\nc) Hun satt … sov.", "a) og b) å c) og"),
          O(2, "Bruk fortidsprøven, og skriv fortidssetningen også: *Oddvar står … venter. Oddvar glemmer … låse.*", "Oddvar står **og** venter (sto og ventet). Oddvar glemmer **å** låse (glemte å låse).", { linjer: 2 }),
          O(3, "Rett de tre feilene: *Vi har lyst og invitere dere. Kom å se på! Etterpå kan dere bli å spise vafler, og det er lov å ta to.*", "Vi har lyst **å** invitere dere. Kom **og** se på! Etterpå kan dere bli **og** spise vafler, og det er lov å ta to.", { linjer: 3 }),
          O(4, "Forklar hvorfor det heter *og* det ene stedet og *å* det andre: *Lamin liker å synge og danse. Lamin begynte å danse.*", "I den første liker Lamin to ting, og *og* legger dem sammen: å synge + (å) danse. I den andre blir *danse* stående i infinitiv i fortid, så det må være *å*.", { linjer: 4 }),
          O(5, "Skriv en melding på fem setninger der *og* og *å* er med minst tre ganger hver. Bytt ut alle med en tom strek, og la en annen fylle ut. Kontroller med fortidsprøven sammen.", "Du vurderer selv. Var dere uenige om et sted? Les setningen i fortid høyt.", { linjer: 6 })
        ]
      },
      {
        navn: "Første og siste setning", ferd: ["s6-innledning"], antall: [1, 1, 1, 1, 1],
        inn: [
          `En som jobber i et kraftverk, får mange e-poster hver dag. Hvor lenge leser hen før hen bestemmer seg? Kanskje til punktum. Den første setningen er altså en dør, og den må åpnes innover.

En **innledning** har to jobber. Leseren skal skjønne *hva* dette handler om, og få *lyst* til å lese videre. Gruppa skrev fire forsøk, på fire måter:`,
          { tab: [["Måten", "Forsøket", "Skrevet av"], ["**Et spørsmål**", "Hvordan låter en foss som ikke har sagt noe på syttifem år?", "Nayla"], ["**Et overraskende faktum**", "I 1952 mistet en av skuespillerne i Dunfoss stemmen. Hun er 9000 år gammel.", "Lamin"], ["**En liten scene**", "En jente legger hånda bak øret. «Hør», sier hun. Dørene går opp, og det er helt stille.", "Oline"], ["**En klar påstand**", "Dunfoss trenger å høre fossen sin igjen, om så bare i en halvtime.", "Teodor"]] },
          `Alle er bedre enn «Hei. Dere må åpne luken.» Men de passer til ulike lesere. Olines scene ville vært perfekt i en fortelling. I et brev til et kraftverk kan den bli for hemmelighetsfull, for den som leser, vil vite *hva dere vil*. Lamins er morsom. Men er den sann? Fossen ble trolig til da isen trakk seg tilbake for mange tusen år siden. Akkurat 9000 hadde han ikke noen kilde til. Strøket.

De tok Teodors form og litt av Olines følelse. Du ser resultatet mot slutten av kapittelet.`,
          `### Å slippe taket
Det siste du skriver, er det første leseren husker. En **avslutning** kan

- **oppsummere:** *Kort sagt: tretti minutter, én kveld, én foss.*
- **oppfordre:** *Ring oss gjerne, eller kom og se scenen selv.*
- **knytte tilbake til starten:** Begynte du med en dør, kan du slutte med den. Da kjennes teksten hel.`,
          { eks: "Teksten begynner slik: *«Hvordan låter en foss som ikke har sagt noe på syttifem år?»* Skriv en avslutning som knytter tilbake.", los: ["Hva lovet starten? Et svar på hvordan fossen låter.", "Kan vi gi svaret? Nei. Ingen i gruppa har hørt den. Men det kan vi bruke.", "Gjenta noe fra starten, men la det bety mer enn sist: *Vi vet fortsatt ikke hvordan den låter. Det er bare dere som kan svare på det.*", "Prøv å lese første og siste setning rett etter hverandre. Hører de sammen? Da holder rammen."] },
          { regel: "Skriv innledningen **til slutt**. Når du begynner, vet du ikke ennå hva teksten blir. Skriv en midlertidig første setning, og bytt den ut når resten er ferdig." },
          { feil: "Mange avslutter med *«Det var alt»* eller *«Håper dere likte teksten min»*.", rett: "Da slipper du leseren rett i golvet. Stryk den setningen, og se på den som står foran. Ofte er *den* en bedre slutt enn du trodde." },
          `### Overskriften
Brevet trenger også en overskrift. Den skal si hva saken gjelder, men den kan godt ha et glimt i øyet. *Angående vannføring* gjør jobben, men ingen gleder seg til å lese det. *Må ha vann!!!* virker som en ordre. Gruppa stemte over sju forslag og endte med: **Kan fossen få replikken sin tilbake?**`
        ],
        oppg: [
          O(1, "Hvilken måte er brukt?\n\na) Visste du at hjertet ditt slår rundt hundre tusen ganger i døgnet?\n\nb) Alle skoler bør ha en scene.\n\nc) Det knaker i isen. Ingen rører seg.", "a) et overraskende faktum (og et spørsmål) b) en klar påstand c) en liten scene"),
          O(2, "Skriv om innledningen: *«Jeg skal skrive om hesten min, for det skulle vi gjøre i dag.»*", "Eksempel: Hesten min er redd for paraplyer, plastposer og høner. Traktorer bryr han seg ikke om.", { linjer: 3 }),
          O(3, "Skriv to ulike innledninger til en tekst om høreapparater: én med et spørsmål og én med en liten scene.", "Eksempler: Hvordan høres et klasserom ut når alle lyder er like sterke? · Eskil legger fingeren bak øret, og kjøleskapet forsvinner.", { linjer: 4 }),
          O(4, "Velg en av innledningene fra forrige oppgave, og skriv en avslutning på to–tre setninger som knytter tilbake til den.", "Du vurderer selv. Les første og siste setning rett etter hverandre. Hører de sammen?", { linjer: 4 }),
          O(5, "Finn tre artikler eller bøker, og skriv av den første setningen i hver. Hvilken måte er brukt? Hvilken fikk deg mest til å ville lese videre, og hvorfor?", "Du vurderer selv. Husk å skrive hvor du har setningene fra: hvem, hva, når og hvor.", { linjer: 7 })
        ]
      },
      {
        navn: "Grunner som holder", ferd: [], km: "KM14181", antall: 0,
        inn: [
          `En student kommer hjem til landsbyen etter lange studier i København. Han heter egentlig Rasmus Berg, men kaller seg **Erasmus Montanus**, for det høres klokere ut. Han har lært å *disputere*, altså å krangle etter reglene, og nå skal han vise moren sin hva han kan.`,
          { les: "Moren som ble en stein", av: "Fra komedien «Erasmus Montanus» (trykt i 1731) av Ludvig Holberg. Overført til moderne norsk.", tekst: `**Montanus:** Nå skal De få høre: En stein kan ikke fly.

**Nille:** Nei, det er visst nok, unntatt når man kaster den.

**Montanus:** De kan ikke fly.

**Nille:** Det er også sant.

**Montanus:** *Ergo* er Morlille en stein.

*(Nille gråter.)*

**Montanus:** Hvorfor gråter Morlille?

**Nille:** Akk, jeg er så redd for at jeg blir til stein. Beina mine begynner alt å bli kalde.

**Montanus:** Ta det med ro, Morlille! Jeg skal straks gjøre Dem til menneske igjen. En stein kan ikke tenke eller tale.

**Nille:** Det er sant. Jeg vet ikke om den kan tenke, men tale kan den ikke.

**Montanus:** Morlille kan tale.

**Nille:** Ja, Gud skje lov, som en stakkars bondekone kan jeg tale.

**Montanus:** Godt. *Ergo* er Morlille ingen stein.` },
          `*Ergo* er latin og betyr *altså*. **Ludvig Holberg** ble født i Bergen i 1684, og folk har ledd av denne scenen i nesten tre hundre år. Men hva er det egentlig som er galt med beviset?`,
          { f: stein(), t: "Både steiner og mødre er i sirkelen «kan ikke fly». Det betyr ikke at de er det samme." },
          `Begge setningene hans er sanne, og likevel blir svaret tull. At to ting har én egenskap felles, betyr ikke at de er like. Når du skal overbevise noen, er det altså ikke nok at det du sier er *sant*. Det må også *føre til* det du vil fram til.

### Påstand, grunn, bevis
En **argumenterende tekst** skal få noen til å mene eller gjøre noe. Den er bygd av tre slags steiner som *kan* bære:`,
          { tab: [["Del", "Spørsmålet den svarer på", "I brevet"], ["**Påstand**", "Hva vil du?", "Dere bør åpne luken i en halvtime."], ["**Grunn**", "Hvorfor?", "Fordi fossen er den sjette rollen, og uten den har stykket ingen slutt."], ["**Bevis eller eksempel**", "Hvordan vet du det?", "På døra bak scenen står det: «4. akt. Åpnes på stikkordet HØR.»"]] },
          `### Hvem er det som leser?
Teodor skrev ti grunner. Så gjorde Wiktoria noe lurt. Hun satte på seg Oddvars vernehjelm, satte seg på en stol og sa: «Nå er jeg kraftverket. Overbevis meg.»

*«Fordi vi har jobbet så hardt!»* «Det er fint for dere.»

*«Fordi fossen var der først!»* «Hm. Den er litt god.»

*«Fordi publikum sitter inne hele tiden, og ingen er i nærheten av elva.»* «Ah. *Det* lurte jeg på.»

Hun viste dem noe viktig: Den beste grunnen for deg er ikke alltid den beste for den som leser. Et kraftverk tenker på **sikkerhet** først, så på vannet og strømmen, og så på hva folk i bygda synes om dem. Svarer du på det de er redde for *før* de spør, virker du til å stole på.`,
          { regel: "Test hver grunn med tre spørsmål:\n\n1. Er den **sann**, og kan jeg vise det?\n2. **Fører** den til påstanden min?\n3. Betyr den noe for **den som leser**?" },
          { eks: "Er dette en god grunn? *«Dere bør åpne luken, for alle vil at dere skal gjøre det.»*", los: ["Er den sann? *Alle* er et stort ord. Har gruppa spurt alle? Nei. Mottakeren merker det med en gang.", "Fører den til påstanden? Litt. At mange ønsker noe, er et poeng, men det gjør det ikke trygt eller mulig.", "Betyr den noe for leseren? Ja, om den var sann.", "Gjør den bedre: *«Vi har spurt på butikken, og 214 av dem vi snakket med, skrev under på at de gjerne vil høre fossen.»* Nå kan den sjekkes."] },
          { visste: "Det finnes steder der det skjer på ordentlig. Vannet i **Rjukanfossen** i Telemark går til vanlig i rør til kraftverket, men slippes løs når musikkteateret *Marispelet* blir spilt ved fossen om sommeren. I **Mardalsfossen** i Romsdal slippes vannet bare ut to måneder om sommeren. Et godt eksempel er et sterkt bevis: Det viser at noe går an, for noen har allerede gjort det." },
          { feil: "Mange tror at de vinner ved å ha flest grunner.", rett: "Tre sterke er bedre enn ti der seks er svake. Leseren svarer gjerne på den *dårligste* grunnen din og glemmer de andre. Stryk den før hen finner den." },
          `### Erasmus hadde faktisk rett i noe
Det mest interessante i Holbergs stykke er at Erasmus også sier at jorda er rund. Det er jo sant! Men landsbyen tror ham ikke. Han har brukt kunnskapen sin til å gjøre narr av folk, og nå hører ingen på ham når det gjelder. Å ha rett er altså ikke nok. Noen må ville høre på deg.

### Viktig om elver nedenfor demninger
Et tørt elveleie nedenfor en demning er ikke en lekeplass. Vannet kan slippes når som helst, også når det er fint vær, og det kan stige på få minutter. Derfor står det skilt der. Gruppa gikk aldri ned i elveleiet, og det må du heller aldri gjøre.`
        ],
        oppg: [
          O(1, "Påstand, grunn eller bevis?\n\na) Biblioteket bør ha åpent på lørdager.\n\nb) I fjor lånte folk 4000 bøker på de tolv lørdagene det var åpent.\n\nc) Mange har bare fri i helga.", "a) påstand b) bevis c) grunn"),
          O(2, "Hva er galt med beviset? *Alle hunder har fire bein. Bordet har fire bein. Altså er bordet en hund.*", "At to ting har én egenskap felles, betyr ikke at de er det samme. Mange ting har fire bein. Det er den samme feilen som med steinen og moren.", { linjer: 3 }),
          O(3, "Test grunnene med de tre spørsmålene. Hvilken er sterkest hvis mottakeren er rektor?\n\na) Vi fortjener lengre friminutt.\n\nb) På naboskolen ble det færre krangler da friminuttet ble ti minutter lengre.\n\nc) Det er kjedelig inne.", "b) er sterkest. Den kan sjekkes, den fører til påstanden, og den betyr noe for rektor, som vil ha færre krangler. a) er en mening uten bevis. c) kan være sant, men rektor ser ikke hvorfor det skal føre til lengre friminutt.", { linjer: 4 }),
          O(4, "Du vil at kommunen skal sette opp en benk et sted. Skriv hva du vil, og tre grunner. Den ene skal svare på noe kommunen kan være bekymret for.", "Du vurderer selv. Typiske bekymringer er pris, vedlikehold og om noen kommer til å bruke den.", { linjer: 8 }),
          O(5, "Lag ditt eget Erasmus-bevis: to sanne setninger som fører til tull. Forklar så for en som ikke skjønner det, akkurat hvor det går galt.", "Eksempel: Is er kaldt. Nesa mi er kald. Altså er nesa mi is. Feilen: At is er kaldt, betyr ikke at alt som er kaldt, er is.", { linjer: 5 }),
          O(5, "Skriv en argumenterende tekst på åtte til tolv setninger om noe du vil endre. Bestem først hvem som skal lese den. Bruk minst to grunner med bevis eller eksempel, og en avslutning som ber om noe bestemt.", "Du vurderer selv med de tre spørsmålene. Be gjerne en annen sette på seg «vernehjelmen» og spille mottakeren.", { linjer: 12 })
        ]
      },
      {
        navn: "Si det så det hjelper", ferd: [], km: "KM14174", antall: 0,
        inn: [
          `Utkast 2 var ferdig mandag morgen. Alle skulle lese det og si hva de mente. Her er de første svarene:

> «Kjempebra!» (Lamin)
> «Den siste delen er kjedelig.» (Teodor)
> «Skal det ikke være komma der?» (Wiktoria)

Alle mente det godt. Men prøv å bruke dem til noe. «Kjempebra» er hyggelig, men forteller ikke *hva* som er bra, så Oline vet ikke hva hun må passe på å beholde. «Kjedelig» er en dom, og den hjelper bare hvis hun får vite *hvorfor*. Kommaet er nyttig, men ikke ennå: Kanskje blir hele setningen strøket.`,
          { regel: "1. **Si hva som virker**, og pek på stedet.\n2. **Spør** om det du ikke skjønte.\n3. **Foreslå** én ting som kan bli bedre, og si hvorfor.\n\nSnakk om *teksten*, ikke om den som har skrevet den.", navn: "Tre trinn når du gir tilbakemelding" },
          { tab: [["Lite hjelp", "Mer hjelp"], ["«Bra!»", "«Den første setningen fikk meg til å ville vite hvem det var.»"], ["«Skjønner ingenting.»", "«Hvem er *hun* i tredje avsnitt? Åsta eller Elna?»"], ["«For langt.»", "«Datoen står to ganger. Kan du stryke den ene?»"], ["«Du er dårlig på slutter.»", "«Slutten stopper brått. Kan du knytte tilbake til døra?»"]] },
          `### Først helheten, så kommaene
Tilbakemelding har en rekkefølge. Det nytter ikke å pusse vinduer i et hus som skal rives.

1. **Innhold:** Er det klart hva vi vil? Mangler det noe?
2. **Oppbygging:** Kommer ting i riktig rekkefølge? Har hvert avsnitt én sak?
3. **Språk:** Er setningene varierte? Er det ladde ord som ikke passer?
4. **Rettskriving og tegn:** Komma, og/å, stor bokstav.

### Når det er din tekst
Å få tilbakemelding kjennes litt i magen, også for voksne forfattere. Tre råd: **Hør ferdig** før du forklarer deg. **Skriv ned** alt, også det du er uenig i. **Bestem selv** hva du vil bruke. Når to personer snubler på samme sted, er det nesten alltid teksten som er problemet, ikke de to.`,
          { eks: "Gi tilbakemelding på dette avsnittet fra utkast 2: *«Vannet kan komme klokka sju. Da er det fjerde akt. Vi har tenkt på at noen kan falle uti og sånn, men det går bra.»*", los: ["Hva virker? *«Det er veldig tydelig når vannet skal komme.»*", "Hva lurer du på? *«Hvorfor går det bra? Kraftverket kommer til å spørre om det.»*", "Hva kan bli bedre? *«Kan du skrive hva dere faktisk gjør, i stedet for at det går bra? Da stoler de mer på dere.»*", "Slik ble det etterpå: *«Publikum sitter inne hele tiden. Vaktmesteren passer på dørene, og ingen skal være ute ved elva. Vi vet at dere må varsle før vannet kommer, og vi hjelper gjerne til med å henge opp plakater.»*"] },
          `### Brevet
Mandag 15. november klokka 14.10 sendte de det. Les det først som deg selv. Les det så én gang til som kraftverket.`,
          { les: "Kan fossen få replikken sin tilbake?", av: "Dunfoss skole, 15. november 2027. Til Dunfoss Kraftverk", tekst: `Torsdag 11. desember 1952 ble luken i demningen stengt. To dager senere skulle folk i bygda spille et teaterstykke som het «Da fossen tidde». Det ble aldri vist, for en av de medvirkende hadde mistet stemmen. Nå vet vi hvem det var. Det var fossen.

Fredag 26. november klokka 18 skal 6. trinn spille stykket i Folkets Hus. I fjerde akt sier ingen noe. Da åpnes dørene i bakveggen, og alle i salen skal sitte stille og høre på fossen, slik forfatteren hadde tenkt. Uten den har stykket ingen slutt.

Kan dere åpne luken den kvelden, fra klokka 19.00 til 19.30?

Vi har tenkt på det dere sikkert tenker på først. Publikum sitter inne hele tiden. Vaktmesteren passer på dørene, og ingen skal være ute ved elva. Vi vet at dere må varsle før vannet kommer, og vi hjelper gjerne til med å henge opp plakater. Vi vet også at det er gjort før: Når Marispelet blir spilt på Rjukan, slippes vannet løs i Rjukanfossen.

Hun som spilte Jenta i 1952, er 87 år nå, og hun kommer på premieren. Hun har ventet i syttifem år på å høre svaret på den siste replikken sin.

Hvis dere ikke kan, spiller vi likevel. Men da må fossen være stille én gang til, og det har den vært lenge nok.

Vennlig hilsen
Nayla, Eskil, Wiktoria, Teodor, Oline og Lamin` },
          `Tre dager senere ringte telefonen på lærerværelset. Så kom svaret på papir også, og Teodor leste det høyt uten å stå på noen stol.`,
          { les: "Svar på brev om vann", av: "Dunfoss Kraftverk, torsdag 18. november 2027", tekst: `Kjære 6. trinn!

Vi får mange brev, men dette ble lest høyt i lunsjen. To ganger.

Svaret er ja. Fredag 26. november åpner vi luken klokka 18.40, for vannet bruker nesten tjue minutter ned til dere. Vi stenger igjen klokka 19.30. Fra klokka 17 er hele elveleiet sperret, og vi har folk ute med vester og lykter. Sirenen går tre ganger. Alle i bygda får beskjed på forhånd.

Vi må be om én ting: Ingen går ut gjennom dørene mens vannet renner, samme hvor fristende det er.

Dere spurte ikke om dette, men vi sier det likevel: Ingen av oss som arbeider her i dag, har noen gang hørt den. Er det plass til fire til på bakerste rad?` }
        ],
        oppg: [
          O(1, "Hvilken tilbakemelding hjelper mest?\n\na) «Fin tekst!»\n\nb) «Jeg likte at du sluttet med den tomme stolen, for da skjønte jeg at han var død.»\n\nc) «Den var litt rar.»", "b) Den sier hva som virker, hvor det er, og hvorfor."),
          O(2, "Gjør tilbakemeldingen bedre: *«Du skriver for mye om været.»*", "Eksempel: «De to første avsnittene handler om været, og jeg ventet på at noe skulle skje. Kan du begynne der hun mister nøkkelen?»", { linjer: 3 }),
          O(3, "Sett disse kommentarene i den rekkefølgen de bør tas:\n\na) Det mangler et komma i linje fire.\n\nb) Jeg skjønner ikke hva du vil at kommunen skal gjøre.\n\nc) Kan avsnittet om prisen komme før avsnittet om farge?", "b (innhold), c (oppbygging), a (tegn)"),
          O(4, "Sammenlign utkast 1 og det ferdige brevet. Finn tre ting som er forandret, og skriv hvorfor hver av dem gjør brevet bedre.", "Eksempler: Det begynner med en historie i stedet for en ordre, så leseren blir nysgjerrig. Spørsmålet står alene i et eget avsnitt, så det er umulig å overse. De svarer på sikkerheten før noen spør. «Må» er byttet ut med «kan dere».", { linjer: 5 }),
          O(5, "Bytt tekst med noen. Gi en skriftlig tilbakemelding etter de tre trinnene. Når du får din egen tilbake, skriver du hva du vil bruke, hva du ikke vil bruke, og hvorfor.", "Du vurderer selv. Det er greit å la være å følge et råd når du har en grunn.", { linjer: 5 }),
          O(5, "Finn grepene i det ferdige brevet: én leddsetning som står først, ett sted der leddet i starten av setningen peker tilbake, tre konjunksjoner og en avslutning som knytter tilbake til begynnelsen.", "Eksempler: «Hvis dere ikke kan, spiller vi likevel.» · «*Da* åpnes dørene i bakveggen» (peker tilbake på fjerde akt). · *for, og, men* · Avslutningen sier at fossen har vært stille lenge nok, og viser tilbake til at den mistet stemmen i første avsnitt.", { linjer: 6 })
        ]
      }
    ],
    sam: ["**Preposisjoner** viser sted og tid. **Konjunksjoner** (og, men, eller, for, så) binder like deler. **Subjunksjoner** (fordi, hvis, når, at) innleder leddsetninger.", "Står **leddsetningen først**, kommer det komma etter den, rett før det neste verbet.", "**Verbet** står på plass nummer to. Flytt gjerne noe annet fram for å variere.", "**Fortidsprøven:** Får begge verbene fortid, er det *og*. Blir det siste stående, er det *å*.", "Åpne med et spørsmål, et faktum, en scene eller en påstand. Avslutt gjerne med å knytte tilbake.", "En god grunn er sann, fører til påstanden og betyr noe for leseren. God **tilbakemelding** peker, spør og foreslår."]
  }
]];
}
