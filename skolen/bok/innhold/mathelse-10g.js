/* Mat og helse 10, kapittel 7: Ditt eget kjøkken, oppslaget bakerst. Rammen og hjelperne står i mathelse-10.js. Prisene i UKE er tenkte og følger prisene ellers i boka. */
{
const { S, PET, TEGL, OKER, SALV, GRA, PAPIR, LYS, SAND, TRE, BLEKK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kr, kort200, tidsplan, liggende, profil, flyt, ruter, sjekk, kort } = BOKER["mathelse-10"].v;
const UKE = [["løk, 1 kg", 20], ["gulrot, 1 kg", 22], ["poteter, 2 kg", 32], ["hodekål, et halvt", 15], ["hvitløk", 10], ["epler og bananer", 45], ["brød og knekkebrød", 65], ["havregryn, 1 kg", 25], ["melk og yoghurt", 72], ["egg, 12 stk.", 45], ["ost, 400 g", 55], ["fryst sei, 400 g", 60], ["røde linser, 500 g", 23], ["hakkede tomater, 3 bokser", 36], ["bønner og kikerter, 2 bokser", 20], ["ris, 1 kg", 30], ["pasta, 500 g", 15], ["rapsolje, 1 liter", 40], ["salt, karri, spisskummen, eddik", 65]], SUM = UKE.reduce((a, x) => a + x[1], 0);
const uketab = (() => { const n = Math.ceil(UKE.length / 2), u = []; for (let i = 0; i < n; i++) u.push([UKE[i][0], String(UKE[i][1]), UKE[i + n] ? UKE[i + n][0] : "**sum**", UKE[i + n] ? String(UKE[i + n][1]) : `**${SUM}**`]); return u; })();
/* Kjøleskapet med hyller */
const skapet = () => fig(560, 330, R(6, 4, 270, 322, "#eef3f6", 14, 3) + R(20, 18, 242, 294, "#fbfdfe", 6, 1.6) + [["øverst", "rester, ferdig mat"], ["i midten", "melk, ost, egg"], ["nederst", "rå fisk og kjøtt"]].map(([a, b], i) => R(20, 18 + i * 74, 242, 74, ["#f6ecd2", "#e3eef0", "#f3d9cc"][i], 0, 0) + strek(`M20 ${92 + i * 74}H262`, "#9fb0ba", 3) + TX(141, 50 + i * 74, a, { s: 18, v: 700 }) + TX(141, 73 + i * 74, b, { s: 17, v: 500 })).join("") + R(28, 246, 110, 58, "#dbe8cf", 6, 2) + R(144, 246, 110, 58, "#dbe8cf", 6, 2) + TX(83, 281, "grønt", { s: 18, v: 700 }) + TX(199, 281, "frukt", { s: 18, v: 700 }) + [["det du skal bruke først", 56], ["åpnet, med dato på lokket", 130], ["tett boks, så det ikke drypper", 204], ["høyest fuktighet i skuffene", 278]].map(([t, y]) => pil(306, y - 6, 284, y - 6, PET) + TX(314, y, t, { s: 17, a: "start", v: 500 })).join(""), "Et kjøleskap med tre hyller og to skuffer. Øverst: rester og ferdig mat, det som skal brukes først. I midten: melk, ost og egg. Nederst: rå fisk og kjøtt i tett boks. Skuffene: grønt og frukt", 560);
/* Potetpanna sett ovenfra: terninger, kålstrimler, to egg */
const potetpanne = () => fig(210, 150, R(128, 66, 78, 18, "#3b4247", 9, 2.2) + C(75, 75, 72, "#2f363b", 2.4) + C(75, 75, 60, "#4a5359", 1.6) + seri(13, i => { const v = i * 2.4, a = 12 + Math.sqrt(i) * 12; return G(75 + Math.cos(v) * a, 75 + Math.sin(v) * a, 1, strek("M-11 2q6 -8 12 -2t11 -1", ["#a9c98a", "#cfe0a8", "#86ab66"][i % 3], 3.4), i * 47 % 360); }) + seri(17, i => { const v = i * 2.4 + 1, a = 10 + Math.sqrt(i) * 11.4; return G(75 + Math.cos(v) * a, 75 + Math.sin(v) * a, 1, R(-6.5, -6.5, 13, 13, ["#e9bd55", "#dca23c", "#f0cd74"][i % 3], 2.5, 1.5), i * 31 % 90); }) + [[52, 58], [98, 92]].map(([x, y]) => P(`M${x - 22} ${y}q-2 -18 16 -19q20 -5 27 9q8 16 -8 24q-16 9 -28 1q-7 -6 -7 -15Z`, "#fffdf5", 1.8) + C(x, y, 9, "#f2b01e", 1.8) + C(x - 3, y - 3, 2.4, "#ffe08a", 0)).join(""), "Stekepanne sett ovenfra med gylne potetterninger, kålstrimler og to egg", 200);
BOKER["mathelse-10"].mer = [...(BOKER["mathelse-10"].mer || []), () => [

{ navn: "Ditt eget kjøkken",
  laer: ["velge utstyr og et lager som holder til hverdagsmat", "slå opp mål, koketider, temperaturer og holdbarhet", "bytte ut råvarer og redde det som går galt", "planlegge, handle og lage mat til én for en hel uke", "vurdere hva du kan, og hva du vil lære mer om"],
  inn: [
    `Eskil skal på videregående i en by to timer unna Haugbru, og han skal bo på hybel. Han kan lage mat til to hundre. Han har aldri laget mat til én.

Klassen gir ham en mappe siste skoledag, fredag 18. juni. Hver av dem har skrevet én side. Dawids begynner med «Ikke åpne kjøleskapet». Vildes handler bare om eddik. Amina har laget register. Fra fru Lorentzen får han en stekepanne av støpejern som er eldre enn hans egen mor, og en lapp: *Den skal ikke i oppvaskmaskinen. Det skal ikke du heller. Ring når du lurer på noe.*

Dette kapitlet er den mappa. Du trenger ikke lese det fra begynnelse til slutt. Slå opp når du står der med en pose linser og en gryte og lurer på noe.`,
    { tab: [["Jeg lurer på …", "Se"], ["hva jeg må ha på et kjøkken", "7A"], ["hvor mye en desiliter mel veier, og hvor lenge noe skal koke", "7B"], ["om maten er trygg, hva jeg kan bytte med, og hvordan jeg redder den", "7C"], ["hva jeg skal spise denne uka, og hva det koster", "7D"], ["hva jeg kan, og hvor oppskriftene er", "7E"]], t: "Kapitlet på fem linjer." }
  ],
  del: [

/* ---------- 7A ---------- */
{ navn: "Det du trenger", km: "KM13635", inn: [
    `Et kjøkken blir ikke bedre av mange ting. De fleste som lager mat hver dag, bruker de samme ti redskapene om og om igjen, og resten ligger i en skuff som ikke går igjen.

### Ti ting`,
    { tab: [["Ting", "Til", "Velg"], ["kokkekniv, ca. 20 cm", "nesten all kutting", "den som ligger godt i hånda"], ["skjærefjøl, to stykker", "rått og ferdig hver for seg", "stor nok, og lett å vaske"], ["stekepanne, 24–28 cm", "steking, pannebrød, rester", "tykk bunn"], ["gryte, 3 liter, med lokk", "suppe, pasta, gryter", "lokk som passer"], ["liten kasserolle", "ris, egg, saus", "1–1,5 liter"], ["sleiv, stekespade, øse", "å røre, snu og servere", "tre eller plast i belagt panne"], ["bolle og litermål", "deig, salat, å måle", "noe som tåler varme"], ["målesett", "ts, ss og dl", "metall eller hard plast"], ["steketermometer", "75 °C, uten gjetting", "det billigste er godt nok"], ["bokser med lokk", "rester og matpakke", "like, så lokkene passer"]], t: "Med dette kan du lage alle middagene i boka, unntatt den til to hundre." },
    `En vekt, en stavmikser og et rivjern kommer langt opp på lista over det neste. Kjøp gjerne brukt. En god gryte fra en bruktbutikk varer lenger enn en ny og tynn en. Panner med belegg er unntaket: Er belegget ripet opp, lar du dem stå.

### Kniven
En skarp kniv er tryggere enn en sløv. Den sløve må du presse på, og da glipper den. Test den på en tomat: Går den gjennom skinnet av sin egen vekt, er den skarp. Slip den et par ganger i året, og vask den for hånd. En kniv som ligger skjult i oppvaskvannet, er den farligste tingen på kjøkkenet.

### Støpejern
Vask panna mens den er lunken, med børste og varmt vann, og litt såpe hvis det trengs. Tørk den helt, sett den på plata i ett minutt, og gni inn noen dråper olje. Oljen brenner seg fast og blir et belegg som blir bedre med årene. Ruster den, er den ikke ødelagt. Skrubb, tørk, olje, og begynn på nytt.

### Lageret
Med disse varene i skapet har du alltid en middag, også den dagen du ikke har handlet.`,
    { tab: [["Hylla", "Kjøleskap og fryser", "Smaken"], ["pasta, ris, havregryn, mel", "egg, melk, ost", "salt, pepper"], ["røde linser, bønner på boks", "gulrot, kål, løk", "karri, spisskummen, paprika"], ["hakkede tomater", "frosne erter og spinat", "eddik, soyasaus"], ["rapsolje, potetmel", "fryst fisk, brød i skiver", "hvitløk, buljong, tomatpuré"]], t: "Kjøp det du bruker opp, og fyll på når du åpner den siste." },
    { regel: "- **Røykvarsler** og **brannteppe** skal du ha før du har en eneste gryte. Test varsleren med det samme du flytter inn.\n- Brann i fett: Skru av, legg på lokk. **Aldri vann.**\n- Brent deg: rennende, temperert vann (ca. 20 °C) i 20 minutter.\n- Brann **110**, ambulanse **113**, legevakt **116 117**, Giftinformasjonen **22 59 13 00**.\n- Gå aldri fra en varm plate, heller ikke «bare et øyeblikk».", navn: "Før du skrur på plata" },
    `### Vask som holder
Bytt klut ofte, helst hver dag, og vask den på minst 60 °C. En våt klut som ligger i en haug, er det skitneste på kjøkkenet. Bruk aldri den samme på gulv og benk. Ta oppvasken mens maten står på bordet og er for varm til å spise. Det høres ut som noe Birgitte ville sagt, og det var det også.`,
    { les: "Fra mappa: Dawids side", tekst: "**Ting du ikke trenger:**\n\n- eggekoker (en gryte koker egg)\n- hvitløkspresse (en kniv finnes)\n- avokadodeler (se over)\n- tolv kaffekopper\n\n**Ting du trenger, og som ingen sier:**\n\n- grytekluter som ikke er våte\n- en tallerken til å legge skjea på\n- to stoler", av: "Laget for boka" }
  ],
  oppg: [
    { grad: 1, sp: "Hvilke tre redskaper fra lista trenger du for å lage linsegryta fra del 1A?", svar: "For eksempel gryte med lokk, kokkekniv og skjærefjøl. Sleiv og målesett er også riktige svar." },
    { grad: 2, sp: "Panna av støpejern er blitt rusten etter en natt i oppvaskkummen. Hva gjør du?", svar: "Skrubb av rusten, tørk panna helt, varm den på plata, og gni inn et tynt lag olje. Gjenta til overflaten er mørk og blank." },
    { grad: 3, sp: "Lag tre middager av bare det som står i tabellen over lageret.", svar: "For eksempel: linsesuppe med tomat, gulrot og spisskummen, eggerøre med spinat på brød, og pasta med bønner, tomat og hvitløk." },
    { grad: 4, sp: "Du har 1 000 kroner til å utstyre et kjøkken. Sett opp en liste med priser fra en bruktbutikk eller nettbutikk, og forklar hva du brukte mest på, og hva du ventet med.", svar: "Et godt svar bruker mest på det som gjør mest nytte og varer lengst, oftest kniv, panne og gryte. Termometeret er med, for det er billig og gjelder sikkerheten. Vekt og stavmikser kan vente. Listen har kilder til prisene, og summen stemmer." }
  ] },

/* ---------- 7B ---------- */
{ navn: "Mål, tider og temperaturer", km: "KM13635", inn: [
    `### Fra skje til vekt
Mål strøkent. Det vil si at toppen strykes flat med baksiden av en kniv. Når du baker, er vekt mer nøyaktig enn mål, for en desiliter mel kan veie både 55 og 70 gram etter hvor hardt det er pakket.`,
    { tab: [["1 dl", "gram", "1 dl", "gram"], ["hvetemel", "60", "ris, linser", "80"], ["sammalt mel", "55", "potetmel", "70"], ["havregryn", "40", "maisstivelse", "50"], ["sukker", "90", "kakao, revet ost", "40"], ["olje, smeltet smør", "90", "sirup, honning", "125–140"]], t: "Vann og melk: 1 dl veier 100 g. 1 ts er 5 ml, 1 ss er 15 ml, og 1 dl er knapt 7 ss." },
    { regel: "**Havregrøt:** 1 del gryn, 3 deler vann eller melk.\n\n**Ris:** 1 del ris, 2 deler vann. Kok under lokk i omtrent 20 minutter.\n\n**Pannekaker:** 1 del mel, 2 deler melk, 1 egg per dl mel.\n\n**Dressing:** 3 deler olje, 1 del eddik eller sitron.\n\n**Tykk saus:** 1 ss mel i 1 ss fett tykner omtrent 2 dl væske.\n\n**Suppe til én:** 4 dl.", navn: "Forhold du kan lære utenat" },
    `Det fine med forhold er at de virker i alle størrelser. Har du et eneste egg igjen, er det 1 dl mel og 2 dl melk som avgjør hvor mange pannekaker det blir, og klypen salt kommer du på selv.

### Hvor lenge?
Tidene er omtrentlige. Klokka sier når du skal *sjekke*, ikke når maten er ferdig. Smak, stikk eller mål. Store biter trenger lengre tid enn små, en full gryte lengre enn en halvtom, og en ovn i en hybel er sjelden så varm som den påstår. Skriv det du finner ut, rett i mappa. Etter noen uker har du tider som gjelder for akkurat ditt kjøkken.`,
    { tab: [["I gryta", "Tid", "I ovnen", "Tid"], ["poteter, hele", "20–25 min", "rotgrønnsaker, 220 °C", "30–40 min"], ["gulrot i skiver", "5–8 min", "fiskefilet, 200 °C", "12–18 min"], ["brokkoli", "3–4 min", "kyllinglår, 200 °C", "40–45 min"], ["hvit ris", "ca. 20 min", "grateng, 200 °C", "25–30 min"], ["byggryn", "30–40 min", "rundstykker, 225 °C", "12–15 min"], ["røde linser", "15–20 min", "brød i form, 200 °C", "40–50 min"], ["gule splitterter", "45–60 min", "havrekjeks, 200 °C", "10–12 min"], ["egg, smilende", "6–7 min", "pizza, 250 °C", "10–15 min"], ["egg, hardkokt", "ca. 10 min", "", ""]], t: "Over- og undervarme. Med varmluft setter du ovnen omtrent 20 grader lavere. Egg legges i kokende vann." },
    `Tørre bønner er ikke linser. **Kidneybønner** må bløtes over natta, kokes i *nytt* vann og boble godt i minst en halv time. Rå er de giftige. Bønner på boks er ferdig kokt.

### Hvor varmt?
Denne figuren er den viktigste i mappa. Alt som handler om trygg mat, er på den.`,
    { f: fig(620, 190, [["−18", "fryser", "#bcd3e6"], ["0–4", "kjøleskap", "#d5e8ee"], ["8–60", "faresonen", "#eeb9a6"], ["60 +", "varmhold", "#f6dfb0"], ["75", "ferdig", "#cfe0bf"], ["100", "vann koker", "#e8e2f0"], ["140 +", "bruning", "#d9b48a"]].map(([t, n, f], i) => { const x = [4, 92, 180, 268, 356, 444, 532][i]; return R(x, 34, 82, 84, f, 8, 2) + TX(x + 41, 72, t, { s: 20, v: 700 }) + TX(x + 41, 98, "°C", { s: 17, v: 500 }) + TX(x + 41, i % 2 ? 160 : 142, n, { s: 17, v: 600 }); }).join("") + TX(310, 20, "kaldt til varmt", { s: 17, f: BLEKK, v: 500 }), "Sju temperaturer på rad: fryser minus 18, kjøleskap 0 til 4, faresonen 8 til 60, varmhold over 60, ferdig 75, vann koker 100, bruning over 140 grader", 620), t: "Kylling, farse og oppvarmede rester skal ha 75 °C i midten." },
    { eks: "Oppskriften på kjøttkaker (5A) er til fire. Du er alene og har 125 g kjøttdeig. Hva blir faktoren og mengdene?", navn: "Fra fire til én", los: ["$125 : 250 = 0{,}5$. Faktoren er en halv, altså to porsjoner.", "En halv boks linser, 1 liten løk, 1 ss potetmel, ½ dl vann og ½ ts salt.", "Halvparten av kakene fryser du, og resten av linsene blir til suppe eller salat i morgen.", "Stek *alle* seks nå. Det tar like lang tid som tre, og du får en middag til uten å gjøre noe."] },
    `### Når oppskriften er på engelsk
Mange oppskrifter på nettet kommer fra USA. Der betyr {en:cup} 2,4 dl, {en:tablespoon (tbsp)} 1 ss og {en:teaspoon (tsp)} 1 ts. En {en:ounce (oz)} er 28 g, og et {en:pound (lb)} er 454 g. 350 °F er omtrent 175 °C, 400 °F er 205 og 450 °F er 230. Står det bare «350» uten bokstav, er det nesten alltid Fahrenheit. Ovnen din går ikke så høyt, og det er like greit.`
  ],
  oppg: [
    { grad: 1, sp: "Hvor mye veier a) 3 dl hvetemel b) 2 dl havregryn c) 1½ dl sukker?", svar: "a) $3 \\cdot 60 = 180$ g b) $2 \\cdot 40 = 80$ g c) $1{,}5 \\cdot 90 = 135$ g" },
    { grad: 2, sp: "Du har 2 egg. Hvor mye mel og melk skal du ha i pannekakene?", svar: "2 dl hvetemel og 4 dl melk, og en klype salt." },
    { grad: 3, sp: "En amerikansk oppskrift sier 1½ cups rolled oats, 3 tbsp oil og 350 °F. Regn om.", svar: "$1{,}5 \\cdot 2{,}4 = 3{,}6$ dl havregryn, 3 ss olje og ca. 175 °C." },
    { grad: 4, sp: "Du skal lage bakt sei, kokte poteter og kokt brokkoli og spise klokka 18.00. Bruk tabellen, og sett opp en baklengs plan.", svar: "For eksempel: 17.10 skrell og del, sett ovnen på 200 °C, kok opp potetvann (ca. 10 min). 17.30 potetene i. 17.42 seien inn i ovnen (15 min). 17.52 brokkolien i kokende vann (4 min), eller i gryta med potetene. 17.57 sjekk at fisken flaker seg, hell av vannet. 18.00 server. Legg inn noen minutter margin." }
  ] },

/* ---------- 7C ---------- */
{ navn: "Oppbevare, bytte og redde", km: "KM13635 KM13636", inn: [
    `### Kjøleskapet
Still det på 4 °C, og kjøp et termometer. Mange skap står på sju eller åtte uten at noen vet det, og da blir maten dårlig mye fortere.`,
    { f: skapet(), t: "Rått nederst, så det aldri kan dryppe på noe som er ferdig." },
    { tab: [["Mat", "Kjøleskap, 4 °C", "Fryser, −18 °C"], ["rester av middag", "2–4 dager", "2–3 måneder"], ["kokt ris og pasta", "2–3 dager", "1–2 måneder"], ["rå kjøttdeig, rå fisk", "1–2 dager, eller datoen", "3–4 måneder"], ["brød", "blir tørt, frys det", "ca. 3 måneder"], ["åpnet melk", "ca. en uke", "nei"], ["egg", "flere uker", "bare vispet"], ["hard ost", "flere uker", "revet, 2–3 måneder"]], t: "Tidene er anslag. I fryseren er maten trygg lenger, men smaken blir dårligere." },
    { regel: "**«Best før»** er et løfte om kvalitet. Se, lukt og smak etterpå.\n\n**«Siste forbruksdag»** er en grense. Er datoen passert, kaster du maten.\n\n**Mugg:** Skjær bort litt mugg med god margin på hard ost. Brød, syltetøy, myk ost og nøtter med mugg kastes helt.", navn: "To datoer" },
    `**Kjøl raskt.** Varm mat skal fra 60 til 10 grader på høyst to timer. Del den i lave bokser, sett dem i kaldt vann, og vent med lokket. Dette gjelder særlig ris. Sporene til en bakterie kan overleve kokingen, og står risen lunken i timevis, lager den en gift som ikke blir borte når du varmer den opp igjen.

Tin i kjøleskapet. Varm rester til 75 °C, og bare én gang. Skriv navn og dato på boksen, for etter en måned i fryseren ser all mat ut som den samme brune maten.

### Bytte
Før du bytter, spør du hva råvaren *gjør*: Gir den smak, struktur, fett eller farge?`,
    { tab: [["Uten", "Bytt med", "Pass på"], ["melk", "havre- eller soyadrikk", "soya er et eget allergen"], ["egg som binder", "1 ss knust linfrø + 3 ss vann", "virker ikke i omelett"], ["hvetemel", "glutenfri melblanding", "bygg, rug og spelt har gluten"], ["smør i bakst", "rapsolje, litt mindre", "ikke i mørdeig"], ["kjøttdeig", "linser, bønner, finhakket sopp", "trenger mer salt og umami"], ["fløte i saus", "havrefløte, kokosmelk", "smaken endrer seg"], ["nøtter", "solsikke- eller gresskarfrø", "les om spor på pakka"], ["fersk hvitløk, 1 fedd", "¼ ts pulver", "tilsett det seint"]], t: "Lager du til en med allergi, er det ingredienslista som gjelder. Hver gang." },
    `### Redde
Stopp. Ta gryta av varmen. Finn årsaken før du gjør noe, for det meste som går galt på et kjøkken, blir verre av panikk.`,
    { tab: [["Problem", "Gjør dette"], ["for salt", "lag mer uten salt, og bland"], ["for sterkt", "yoghurt, kokosmelk eller fløte"], ["for surt", "litt sukker, eller mer av det søte"], ["smaker lite", "først salt, så syre, så umami"], ["svidd i bunnen", "hell over i ny gryte, ikke skrap"], ["klumper i sausen", "visp hardt, eller sil"], ["saus som skiller seg", "av varmen, visp inn en skje kald væske"], ["bløte grønnsaker", "mos dem, og kall det suppe"], ["tørr kylling", "skjær tynt, og ha den i saus"], ["for lite mat", "egg, brød og en skål med noe rått"]], t: "Hva du kaller retten når den er ferdig, er din sak." },
    { les: "Fra mappa: Vildes side", tekst: "**Mangler det noe?** Det er eddik.\n\n**Er det sikkert?** Prøv en skje suppe med tre dråper i. Prøv en uten. Hvis du ikke merker forskjell, var det ikke eddik. Da er det salt.\n\n**Var det ikke salt heller?** Da brunet du ikke løken lenge nok, og det er for seint nå. Neste gang.\n\n**Smaker det godt?** Slutt å røre.", av: "Laget for boka" }
  ],
  oppg: [
    { grad: 1, sp: "Kast eller behold? a) yoghurt, tre dager over «best før», lukter friskt b) kjøttdeig, én dag over «siste forbruksdag» c) brød med én muggflekk", svar: "a) behold b) kast c) kast hele brødet, for muggen kan ha spredt seg uten å synes" },
    { grad: 2, sp: "Hvor i kjøleskapet setter du a) rå kylling b) lapskausen fra i går c) gulrøtter?", svar: "a) nederst, i tett boks b) øverst, med dato, så den blir brukt først c) i grønnsaksskuffen" },
    { grad: 3, sp: "Hvorfor hjelper det ikke å varme opp ris som har stått på benken fra lunsj til kveld?", svar: "Sporer av *Bacillus cereus* kan overleve kokingen. Står risen lunken, vokser de til bakterier som lager gift. Bakteriene dør når risen varmes opp, men giften tåler varmen." },
    { grad: 4, sp: "En venn med melkeallergi og en med cøliaki kommer på middag. Velg to retter fra boka som passer for begge. Hva må du sjekke på hver, og hva må du gjøre annerledes på kjøkkenet?", svar: "For eksempel Langbordgryta (6E), bacalao (6A) eller misir wot (6C). Sjekk buljong og krydderblandinger for gluten, melk og selleri. Vask benk, kniv, fjøl og hender før du begynner, bruk ren gryte og egen sleiv, og hold brødsmuler unna. Glutenfritt brød får egen brødkniv." }
  ] },

/* ---------- 7D ---------- */
{ navn: "En uke for én", km: "KM13635 KM13640", inn: [
    `Å lage mat til én har tre problemer. Oppskriftene er til fire. Pakkene er til fire. Og det er ingen som venter på at maten skal bli ferdig. De to første løses med en plan. Det tredje løses med å dekke på til deg selv, eller med å invitere noen.

### Prinsippet
**Lag to porsjoner. Spis én.** Den andre er middag i morgen, matpakke eller noe du finner i fryseren en dag i november. Bruk den samme råvaren flere ganger på ulike måter, og sett det som ikke tåler å vente, først i uka.`,
    { tab: [["Dag", "Middag", "Tenk på"], ["mandag", "halv linsegryte (1A) med ris", "kok ris til to dager, og kjøl resten raskt"], ["tirsdag", "stekt ris med egg, kål og gulrot", "risen fra i går, rykende varm"], ["onsdag", "resten av linsegryta med brød", "ingen matlaging, bare oppvarming"], ["torsdag", "sei i ovn med poteter og gulrot", "kok dobbelt så mange poteter"], ["fredag", "pasta med bønner, tomat og ost", "lag to, frys én eller inviter"], ["lørdag", "potetpanne med kål og egg", "potetene fra torsdag"], ["søndag", "suppe av det som er igjen", "kikerter, tomat, kål. Frys en boks"]], t: "Sju middager. Én av dem er ren oppvarming, og tre bygger på rester." },
    `Frokost og matpakke er grøt, brød, egg, ost, yoghurt og frukt. Det høres kjedelig ut. Det er også derfor det fungerer, for klokka sju om morgenen vil de færreste ta avgjørelser.`,
    { tab: [["Den første uka", "kr", "", "kr"], ...uketab], t: `Tenkte priser, i tråd med prisene ellers i boka. ${SUM} kroner for all maten i en uke.` },
    { eks: `Studentbudsjettet fra Norsk studentorganisasjon setter av 4 695 kroner i måneden til mat og drikke (2026). Hva blir det per uke, og hvordan ligger uka over an?`, navn: "Holder det?", los: ["Et år har 12 måneder og 52 uker: $4695 \\cdot 12 : 52 \\approx 1083$ kr per uke.", `Uka koster ${SUM} kr. Det er $1083 - ${SUM} = ${1083 - SUM}$ kr til pålegg, kaffe, en pizza ute og ting du har glemt.`, "Ris, havregryn, linser, olje, krydder og eddik varer i flere uker. De koster 183 kr.", `Den neste uka koster altså omtrent $${SUM} - 183 = ${SUM - 183}$ kr. Den første uka er alltid dyrest.`] },
    { regel: "1. Se i skapet og kjøleskapet **før** du skriver liste.\n2. Skriv middagene først, så varene.\n3. Handle én gang i uka, og ikke når du er sulten.\n4. Sammenlign **enhetsprisen**, ikke prisen på pakka.\n5. Én dag i uka står det «rester» på planen.", navn: "Fem vaner som sparer mest" },
    `Penger brukt på mat i kiosken og på nettet er det som velter de fleste matbudsjetter. En wrap til 89 kroner fire dager i uka er 1 500 kroner i måneden. Matpakka koster rundt 15. Regnestykket sier ikke at du aldri skal kjøpe en wrap. Det sier hva den koster.

Blir det trangt, er belgvekster, havregryn, egg, kål, rotgrønnsaker, poteter og fryst fisk det som gir mest næring for pengene. Blir det *for* trangt, er det ikke noe å skamme seg over. Snakk med noen: rådgiveren på skolen, hjemme, eller Nav. De fleste har fått det spørsmålet før.`,
    kort({ tittel: "Potetpanne med kål og egg", porsjoner: 1, tid: "20 min", bilde: potetpanne(), ting: [[2, "stk.", "kokte, kalde poteter"], [100, "g", "hodekål"], [0.5, "stk.", "løk"], [1, "ss", "rapsolje"], [0.5, "ts", "spisskummen"], [0.25, "ts", "salt"], [2, "stk.", "egg"], [1, "ts", "eddik"]], utstyr: ["stekepanne med lokk", "kokkekniv", "stekespade"], steg: ["Skjær potetene i terninger, strimle kålen, og skjær løken i båter.", "Varm oljen på middels høy varme. Legg potetene i ett lag, og la dem ligge *i ro* i 4 minutter.".replace(/\*/g, ""), "Vend dem. Ha i løk, kål, spisskummen og salt. Stek i 5 minutter til kålen har fått brune kanter.", "Drypp eddiken over, og bland.", "Lag to groper. Knekk et egg i hver, legg på lokk, og skru ned til svak varme i 3 minutter.", "Spis rett fra panna hvis du vil. Det er ditt kjøkken."], tips: "Alt i én panne. Det er grunnen til at den blir laget." }),
    sjekk("Potetpanna", "hviten er stiv, plommen fortsatt myk, og potetene har skorpe på minst én side.", "søtpotet, rosenkål, resten av en boks kikerter, chili. Uten egg: kikerter eller stekt tofu.", "*Potetene ble mos:* de var varme eller ble rørt for ofte. *Ingen skorpe:* for mye i panna på en gang.")
  ],
  oppg: [
    { grad: 1, sp: "Hvilke to rester fra uka blir til en ny middag?", svar: "Risen fra mandag blir stekt ris på tirsdag, og potetene fra torsdag blir potetpanne på lørdag. (Linsegryta på onsdag er samme rett en gang til.)" },
    { grad: 2, sp: "Hva koster fire wraper i uka à 89 kr på fire uker, og hva koster matpakke til 15 kr de samme dagene? Hvor stor er forskjellen?", svar: "$4 \\cdot 4 \\cdot 89 = 1424$ kr. $16 \\cdot 15 = 240$ kr. Forskjellen er 1184 kr." },
    { grad: 3, sp: "Hvorfor står linsegryta med ris på mandag og ikke stekt ris?", svar: "Stekt ris trenger kald ris, og den må kokes dagen før. Dessuten skal kokt ris brukes innen to til tre dager, så den må spises tidlig." },
    { grad: 4, sp: "Gjør om ukeplanen for en som ikke spiser fisk eller egg. Hva må byttes for å få nok protein og jod?", svar: "Tirsdag: stekt ris med tofu, erter eller bønner. Torsdag: rotgrønnsaker med kikerter i stedet for sei. Lørdag: potetpanne med kikerter. Protein kommer fra belgvekster, melk, yoghurt og ost. Jod finnes i melk, yoghurt og brunost, og i plantedrikk som er tilsatt jod. Les på kartongen." },
    { grad: 5, sp: "Lag din egen ukeplan for én person med handleliste, priser fra en ekte butikk og sum. Vis hvilke råvarer som brukes flere ganger, hva du gjør med restene, og hva du ville endret hvis du bare hadde 500 kroner.", svar: "Et godt svar har sju middager med sammenheng, der minst tre råvarer går igjen. Det har dato for prisene og en sum som stemmer. Restene har en plan. Med 500 kroner beholder du belgvekster, korn, kål, rotgrønnsaker og egg, og kutter ost, ferdigvarer og noe av frukten før du kutter grønnsakene." }
  ] },

/* ---------- 7E ---------- */
{ navn: "Siste sjekk", km: "KM13635 KM13642", inn: [
    `### Hva karakteren sier
Du får én karakter i mat og helse. Den er en **standpunktkarakter**, og den skal vise hva du kan ved slutten av tiende. Mest teller det du gjør når du lager, utforsker og vurderer mat, men også hvor godt du forklarer og begrunner. Eksamen har faget ikke. En dårlig fiskekake i september trekker ikke ned hvis du kan lage en god en i mai. Læreren skal fortelle deg hva som teller, og du skal få vise det du kan på flere måter. Lurer du på noe, spør i god tid. «Hva må jeg vise for å komme et trinn opp?» er et av de nyttigste spørsmålene som finnes, og det blir stilt altfor sjelden.

### Kan du dette?
Gå gjennom lista med en blyant. Skriv **ja**, **nesten** eller **nei**. «Nesten» er de mest interessante, for der er det kortest vei.`,
    { tab: [["Jeg kan …", "Se"], ["lage en middag til fire uten oppskrift foran meg", "1C, 1D"], ["gange opp en oppskrift og si hva som ikke følger med", "1A"], ["finne det kritiske punktet i en rett", "1B"], ["smake til i tre omganger og si hva jeg endret", "2A, 2B"], ["forbedre en rett ved å endre én ting om gangen", "2C"], ["vurdere kostholdet til en tenkt person mot kostrådene", "3A, 3B"], ["avsløre en påstand om mat, og forklare hvordan", "3D, 4A"], ["vurdere en kilde med TONE", "4B, 4E"], ["regne på klimaavtrykket til et måltid", "5A"], ["forklare matsikkerhet med et eksempel", "5C"], ["sammenligne to retter fra ulike kulturer", "6B"], ["planlegge et måltid der alle kan være med", "6D, 6E"]], t: "Tolv ting å kunne når du går ut av tiende." },
    `### Oppskriftene
Hver oppskrift i boka er valgt fordi den lærer bort noe. Kan du det den lærer bort, kan du lage hundre andre retter.`,
    { tab: [["Oppskrift", "Del", "Lærer bort"], ["Linsegryte, versjon 1", "1A", "å gange opp"], ["Kylling og ris", "1B", "kritiske punkter"], ["Løksuppe", "1C", "å brune langsomt"], ["Sei i langpanne", "1D", "hel middag i ovnen"], ["Lun potetsalat", "2A", "å smake til"], ["Tre redninger", "2B", "syre, fett og knas"], ["Frøknekkebrød", "2C", "å endre én ting"], ["Rabarbrakompott", "2D", "form og sødme"], ["Havrelapper med blåbær", "3A", "fullkorn til frokost"], ["Kikertsalat", "3B", "protein uten steking"], ["Fiskekaker", "3C", "farse som binder"]], t: "Kapittel 1 til 3." },
    { tab: [["Oppskrift", "Del", "Lærer bort"], ["Havrekjeks i to versjoner", "4A", "rettferdig test"], ["Brød uten elting", "4B", "tid i stedet for arbeid"], ["Sjokoladepudding", "4D", "jevning"], ["Kjøttkaker som rekker lenger", "5A", "å bytte halvparten"], ["Brødsuppe med kål og bønner", "5B", "å bruke rester"], ["Kikertgryte på én brenner", "5C", "mat uten strøm"], ["Bacalao", "6A", "utvanning, lag på lag"], ["Gáhkku", "6A", "gjærbrød uten ovn"], ["Chapati", "6B", "hvile og damp"], ["Misir wot", "6C", "løk og krydder"], ["Langbordgryta", "6E", "én rett til alle"], ["Potetpanne med kål og egg", "7D", "én panne, én person"]], t: "Kapittel 4 til 7. Til sammen 23, pluss feijão og grochówka på fem setninger i 6C." },
    `### Veien videre
Liker du å stå på et kjøkken, finnes det et eget yrkesfaglig utdanningsprogram for restaurant- og matfag. Der kan du blant annet bli kokk, baker, konditor eller servitør. Andre veier går gjennom helse, landbruk, fiske, naturfag eller kjemi. De fleste som kan lage mat, gjør det likevel ikke som jobb. De gjør det fordi de må spise, og fordi noen kommer på besøk.

### Tirsdag
Tirsdag 14. september står Eskil på et kjøkken på seks kvadratmeter og lager halv linsegryte, versjon 1. Han har brukt gale linser, og den er blitt grønn. Han ringer til Vilde. «Eddik», sier hun før han har sagt noe.

Det blir to porsjoner. Han finner en boks til den ene, og ser på den en stund.

I etasjen under bor det en han aldri har snakket med. På dørmatta der ligger det tre aviser.

Tre er ikke åtte. Eskil ringer på likevel.

Det går lenge. Så blir døra åpnet av en mann med solbrent nese og en ryggsekk på skulderen. «Jeg har vært på hytta», sier mannen.

«Fint», sier Eskil. «Vil du ha linsegryte?»

Mannen ser på gryta. «Er det noe galt med den?»

«Nei», sier Eskil. «Den er bare til to.»`
  ],
  oppg: [
    { grad: 2, sp: "Velg tre av punktene i «Kan du dette?» der du svarte «nesten». Skriv hva som mangler, og hva du skal gjøre for å få det til.", svar: "Et godt svar er konkret: ikke «øve mer», men «lage fiskekaker en gang til og måle temperaturen», eller «regne ut faktoren for tre oppskrifter og sjekke med en medelev»." },
    { grad: 3, sp: "Velg én oppskrift fra boka. Forklar hva den lærer bort, og nevn to andre retter der du kan bruke det samme.", svar: "For eksempel: Sjokoladepuddingen lærer bort jevning, altså at stivelse binder væske når den varmes opp. Det samme skjer i hvit saus og i frukt- og bærgrøter." },
    { grad: 4, sp: "Forbered en fagsamtale på fem minutter om en rett du har laget. Bruk trinnene *vis, forklar, koble* og *vurder* fra del 6F, og knytt retten til minst tre kapitler i boka.", svar: "Et godt svar går opp alle fire trinnene. Eksempel med bacalao: vis (slik lagde jeg den), forklar (salt binder vannet), koble (klippfisk som eksportvare, tomat fra Amerika, lavt klimaavtrykk for hvit fisk) og vurder (jeg vannet ut for kort, og smakte ikke før det var for seint)." },
    { grad: 5, sp: "Lag din egen side til mappa: noe du kan som andre på din alder har nytte av å vite. Den skal få plass på ett ark, og en som aldri har laget mat, skal kunne bruke den.", svar: "Prøv siden på noen. Kan de følge den uten å spørre deg? Er mengder, tider og temperaturer med der de trengs? Har du tatt med hvordan man ser at noe er ferdig, og hva man gjør når det går galt? Det de spør om, er det du må rette." },
    { grad: 5, sp: "I januar spurte Birgitte: Hva *kan* alle spise? Hva *vil* alle spise? Hvorfor skal de komme? Svar på de tre spørsmålene for et måltid du selv kunne invitert til i sommer.", svar: "Det finnes ingen fasit. Et godt svar sier hvem som kommer, hvordan du finner ut hva de kan spise uten å grave, hva du vil lage, hva det koster, og hvorfor akkurat disse menneskene skal sitte ved samme bord." }
  ] }
  ],
  sam: ["Ti gode redskaper og et lager på en hylle er nok til hverdagsmat.", "Lær forholdene, ikke tallene: 1 del gryn til 3 deler væske, 1 del ris til 2 deler vann.", "Klokka sier når du skal sjekke. Smaken, termometeret og øynene sier når maten er ferdig.", "«Best før» er et løfte om kvalitet. «Siste forbruksdag» er en grense.", "Lag to porsjoner, og spis én. Den første uka er alltid dyrest.", "Ring på."] },
]];
}
