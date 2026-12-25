/* Norsk VG2, kapittel 9: romantikken (l12-romantikk, l12-nasjonalromantikk, l12-da-og-na, s12-sammenligne). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, merk12, manus12, situasjon12, lag12, funn12, vers12, tid12, merket12 } = BOKER["norsk-12"].v;

/* Skisse av komposisjonen i «Brudeferd i Hardanger» */
const nr12 = (n, x, y) => c12(x, y, 14, ROD12) + t12(x, y + 6, String(n), { s: 17, f: "#fff", v: 700 });
const baat12 = (x, y, s, folk) => `<g transform="translate(${x} ${y}) scale(${s})">` + folk.map(([dx, h, f, krone]) => p12(`M${dx - 9} 0L${dx - 7} ${-h}H${dx + 7}L${dx + 9} 0Z`, f) + c12(dx, -h - 8, 7, "#e8c39e") + (krone ? p12(`M${dx - 8} ${-h - 13}l1 -10l4 5l3 -7l3 7l4 -5l1 10Z`, "#e0b23c") : "")).join("") + p12("M-92 -14C-84 14 -60 22 0 22C60 22 84 14 92 -14C70 -2 -70 -2 -92 -14Z", "#6b4423") + "</g>";
const brudeferd12 = ark12(640, 372, r12(4, 4, 632, 364, "#b98d3a", 4) + `<g transform="translate(20 20)">` + r12(0, 0, 600, 332, "#cfe0ea", 0) +
  p12("M0 150L70 60L130 110L215 22L300 108L380 44L470 120L540 74L600 128V210H0Z", "#8fa9b8") + p12("M215 22L186 52L204 60L218 50L236 64L247 53Z", "#fff") + p12("M380 44L356 65L376 74L392 64L406 66Z", "#fff") +
  p12("M0 160C90 120 150 170 240 178H0Z", "#5f8a5a") + p12("M600 140C520 130 440 160 400 178H600Z", "#6d9862") +
  r12(0, 176, 600, 156, "#7fa8bd", 0) + p12("M30 210H200M260 196H420M430 226H580M40 300H150M400 312H570", "none", "#a9c8d6", 2) +
  p12("M470 172V150H494V172ZM478 150V126L484 108L490 126V150Z", "#5a3a22") +
  baat12(400, 214, .5, [[-50, 26, "#7a2e22"], [-15, 28, "#2d4a63"], [20, 26, "#3f5a36"], [52, 28, "#7a2e22"]]) +
  baat12(210, 272, 1.25, [[-58, 34, "#23384a"], [-30, 36, "#a02c25", 1], [-6, 38, "#2b2b2b"], [24, 32, "#3f5a36"], [52, 36, "#5b3b22"]]) +
  p12("M270 240L292 226", "none", "#8b4a1c", 5) + p12("M176 288L120 318M250 292L318 320", "none", "#7a552e", 4) +
  nr12(1, 252, 34) + nr12(2, 516, 150) + nr12(3, 140, 200) + nr12(4, 312, 216) + nr12(5, 464, 222) + "</g>", "Forenklet skisse av maleriet. Snødekte fjell bakerst, en kirke på et nes, en båt med brud, brudgom og spelemann foran og flere båter bak.", 600);

/* Rammen og det som står utenfor */
const ramme12 = ark12(640, 306, r12(150, 48, 340, 210, "#b98d3a", 4) + r12(164, 62, 312, 182, "#fffaf0", 0) + t12(320, 92, "Innenfor", { s: 18, v: 700, f: BRUN12 }) + ["bonden på egen gård", "fjorden og fjellet", "kirken og høytiden", "eventyr, viser og feler", "bryllup"].map((x, i) => t12(320, 122 + i * 26, x, { s: 18, f: "#2b2622" })).join("") +
  t12(320, 26, "Utenfor", { s: 18, v: 700 }) + [["samer", 72, 84], ["kvener", 72, 134], ["romanifolket", 72, 184], ["jøder", 72, 234], ["husmenn", 566, 84], ["byfolk", 566, 134], ["tjenestefolk", 566, 184], ["samlerne", 566, 226], ["som var kvinner", 566, 248]].map(([t, x, y]) => t12(x, y, t, { s: 18, v: 500 })).join("") + t12(320, 288, "Hvem som er utenfor, ser du først når du spør.", { s: 17 }), "En ramme. Innenfor står bonden, fjorden, kirken, eventyrene og bryllupet. Utenfor står samer, kvener, romanifolket, jøder, husmenn, byfolk, tjenestefolk og kvinnene som samlet.", 600);

/* Test: jeg-et, bildet og søsteren */
const soster12 = (() => { const rad = (y, a, b, c, f) => [[a, 10], [b, 230], [c, 450]].map(([t, x], i) => r12(x, y, 180, 56, i === 1 ? "#fffaf0" : f, 8) + (i === 1 ? `<rect x="${x}" y="${y}" width="180" height="56" rx="8" fill="none" stroke="${f}" stroke-width="2.5"/>` : "") + t.split("|").map((l, j, L) => t12(x + 90, y + 34 - (L.length - 1) * 10 + j * 21, l, { s: 18, v: 700, f: i === 1 ? "#2b2622" : "#fff" })).join("")).join("") + [192, 412].map(x => p12(`M${x} ${y + 28}h34`, "none", "var(--ink)", 2) + p12(`M${x + 28} ${y + 22}l7 6l-7 6`, "none", "var(--ink)", 2)).join(""); return ark12(640, 196, t12(100, 20, "Jeg-et", { s: 17, v: 700 }) + t12(320, 20, "Bildet", { s: 17, v: 700 }) + t12(540, 20, "Søsteren", { s: 17, v: 700 }) + rad(34, "Sophie, 10 år", "voksdukken|i grotten", "Louise", ROD12) + rad(124, "fortelleren|på kjøkkenet", "profilen|på svaberget", "søsteren|i Trondheim", BLA12), "Øverst: Sophie, voksdukken i grotten og Louise. Nederst: fortelleren på kjøkkenet, profilen på svaberget og søsteren i Trondheim.", 580); })();

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Brudebåten", f: lag12(9), laer: ["å kjenne igjen romantikk og nasjonalromantikk og forklare hva som skiller dem", "å se hvem som er med i et nasjonalt bilde, og hvem som mangler", "å lese Camilla Collett som en stemme mot sin egen tid", "å sammenligne en gammel og en ny tekst punkt for punkt"],
  inn: [`Sent på 1700-tallet vokste en gutt opp i Bergen som sønn av en fisker. Han het Johan Christian Dahl, kom i lære hos en maler og kalte seinere læretida *«næsten Trældomsaar»*. Så reiste han ut, ble professor i Dresden og malte norske fjell for folk som aldri hadde sett et.

De som skapte bildet av det norske på 1800-tallet, var ofte byfolk, og svært ofte befant de seg et annet sted.`,
    { f: funn12(9, "Brudeferd i Hardanger", [["Malt", "vinteren 1847–1848"], ["Av", "Hans Gude (landskapet) og Adolph Tidemand (folkene)"], ["Sted", "Düsseldorf i Tyskland"], ["Størrelse", "93,5 × 130 cm, olje på lerret"], ["Veien hit", "Kjøpt av Christiania Kunstforening og loddet ut til medlemmene i 1848. I Nasjonalmuseet siden 1895. Gjengitt i bøker, på plakater og på postkort siden."]]) },
    `Kapitlet har to spørsmål. Hva var det de lette etter? Og hvem satt i båten?`],
  del: [
    { navn: "Naturen som svarer", ferd: ["l12-romantikk"], km: "KM14217 KM14216", inn: [
      `Ordet *romantikk* får de fleste til å tenke på stearinlys. I litteraturen betyr det noe annet. *Romantikken* er en retning i kunst og tenkning i Europa fra slutten av 1700-tallet. I Norge regner vi den gjerne fra omkring 1830 til 1850-årene.

Husker du Holberg? Han mente at det meste kunne avklares hvis folk brukte hodet. Romantikerne var ikke uenige i at fornuften var nyttig, men de mente at den stoppet for tidlig. Det viktigste kan ikke måles. Det må anes.`,
      { tab: [["", "Opplysningstida", "Romantikken"], ["**Naturen er**", "noe vi kan undersøke", "noe som taler til oss"], ["**Dikteren er**", "en klok lærer", "et geni som ser lenger"], ["**Viktigst**", "fornuft og nytte", "følelse, fantasi, lengsel"], ["**Fortida er**", "full av overtro", "full av noe vi har mistet"]] },
      `### En student fra Bergen

Johan Sebastian Welhaven (1807–1873) var prestesønn fra Bergen. Han gikk på tegneskole og ville male, men la det fra seg etter at Dahl hadde uttalt seg negativt om bildene hans. Så skrev han landskap i stedet. Diktet «Bergens Stift» handler om Vestlandet, som i kirkens inndeling het nettopp det.`,
      { les: "Fra «Bergens Stift»", av: "Johan Sebastian Welhaven, 1838", dikt: true, tekst: `Nu gaaer Østenvinden
med et Suk igjennem Linden,
og mod Vesten glider Skyen blidt,
og min Længsel følger
til de fjerne Bølger,
hvor min Barndom gyngede saa tidt.

[…]

Kjender du de svale,
mørke, kirkestille Dale
uden Arner, uden Sti og Navn?
Ved de sorte Elve
Taarebirke skjælve;
de har nævnt mig alle mine Savn.

[…]

Der har Herren stillet
for din Ringhed Almagts Billed,
der er Orgelklang fra Fjeld og Fjord;
der vil Droslens Tone
kvæge og forsone
i det klippehvalte Tempelchor.` },
      `*Arner* er ildsteder, *Taarebirke* er hengebjørker, *Droslen* er trosten, og *klippehvalte* betyr at klippene danner et hvelv, som i en kirke.

Legg merke til hvem som gjør noe. Vinden sukker. Bjørkene skjelver, og de har *nævnt* savnene hans for ham. Naturen vet altså mer om jeg-et enn jeg-et selv. Vi sier at den er *besjelet*. I siste strofe blir dalen en kirke med orgel og kor. Gud er ikke forklart. Han er plassert i landskapet.

Dikteren sitter i Christiania når han skriver dette, og vinden blåser mot vest. Avstanden er halve diktet. En romantiker som er framme, har lite å skrive om.`,
      `### To studenter i krig

I 1830 ga Henrik Wergeland ut *Skabelsen, Mennesket og Messias*, et dikt på over sju hundre sider om omtrent alt. Welhaven svarte i Morgenbladet:`,
      { les: "Til Henrik Wergeland!", av: "Johan Sebastian Welhaven i Morgenbladet, 15. august 1830", dikt: true, tekst: `Hvorlænge vil Du rase mod Fornuften?
Hvorlænge svinge Donquixotisk Spær?
Seer Du da ei, din Sværmen om i Luften,
er kun en Dalen mod et bundløst Kjær?` },
      `Dette ble begynnelsen på en strid som varte i flere år. Den handlet om smak, men også om hva slags land Norge skulle bli.`,
      { tab: [["", "Wergeland", "Welhaven"], ["**Diktet skal**", "sprenge formen når tanken krever det", "være skjønt og behersket"], ["**Kunst og politikk**", "hører sammen", "bør holdes fra hverandre"], ["**Danmark**", "Vi må bli frie i ånden også.", "Vi trenger kulturen derfra."], ["**Motstanderne sa**", "«kaos»", "«landsforræder»"]] },
      `Begge var romantikere. Det er verdt å huske når noen vil gjøre en periode til en liste med kjennetegn. En periode er ikke det alle var enige om. Ofte er den det alle kranglet om.

Skal du avgjøre om en tekst er romantisk, leter du derfor etter flere spor på en gang: natur som svarer, lengsel etter noe fjernt, en følelse som er sannere enn fornuften, og et jeg som føler sterkere enn andre. Finner du bare ett av dem, bør du være forsiktig. En værmelding inneholder også østavind.`,
      { eks: `Vis med diktet «Bergens Stift» at det er romantisk. Bruk påstand, detalj og betydning.`, los: [
        `**Påstand:** Naturen er besjelet i diktet.`,
        `**Detalj:** Bjørkene ved elvene har «nævnt mig alle mine Savn».`,
        `**Kontekst:** Romantikerne mente at naturen kunne si noe om menneskets indre.`,
        `**Svar:** «I ‘Bergens Stift’ er naturen mer enn omgivelser. Bjørkene har ‘nævnt’ savnene til jeg-et, som om de kjente dem først. Slik gjør Welhaven landskapet til et sted der man får vite noe om seg selv, og det er en tydelig romantisk tanke.»`] },
      `### Ni verk på rad

På tretti år rakk norsk litteratur å krangle, samle, reise og bli voksen. Disse titlene bør du kunne plassere:`,
      { tab: [["År", "Verk", "Kort sagt"], ["1830", "Henrik Wergeland: *Skabelsen, Mennesket og Messias*", "menneskehetens historie på vers, over sju hundre sider"], ["1834", "Johan Sebastian Welhaven: *Norges Dæmring*", "sonetter som skjeller ut norsk selvgodhet"], ["1840", "Henrik Wergeland: *Jan van Huysums Blomsterstykke*", "diktning inspirert av et gammelt nederlandsk maleri"], ["1841", "Asbjørnsen og Moe: *Norske Folkeeventyr*", "første hefte av samlingen"], ["1842", "Henrik Wergeland: *Jøden*", "dikt mot forbudet i Grunnloven (kapittel 8)"], ["1853", "Magnus Brostrup Landstad: *Norske Folkeviser*", "ballader fra Telemark (kapittel 3)"], ["1854", "Camilla Collett: *Amtmandens Døttre*", "roman om ekteskap og tvang, første del"], ["1857", "Bjørnstjerne Bjørnson: *Synnøve Solbakken*", "bondefortelling om to unge fra hver sin gård"], ["1861", "Aasmund Olavsson Vinje: *Ferdaminni*", "reiseskildring på landsmål fra sommeren 1860"]], t: "De siste tre peker framover mot neste periode. Det er lurere å kunne rekkefølgen enn hvert enkelt årstall." },
      `### Så skulle det handle om virkeligheten

Etter hvert fikk forfatterne nok av skyer som lengtet. Den danske kritikeren Georg Brandes hevdet i 1871 at en levende litteratur setter problemer under debatt. Retningen heter *realisme*, og i Norge regner vi den gjerne fra midten av 1850-årene til omkring 1890. Folk i bøkene skulle snakke som folk, og en stue skulle se ut som en stue. I *Et dukkehjem* (1879) lot Henrik Ibsen et pent, borgerlig ekteskap sprekke på scenen, uten et eneste fjell i nærheten.

Realismen hører til neste skoleår. Du trenger den likevel nå, for det er lettere å se hva romantikken er når du vet hva som avløste den. Spør du hva en bonde gjør i teksten, svarer perioden ofte selv: Hos opplysningsmannen skal han lære noe. Hos romantikeren bærer han på noe ekte. Hos realisten har han gjeld.

Grensene er uskarpe. Camilla Collett ga ut *Amtmandens Døttre* midt i 1850-årene, mens huldra ennå var på moten. Romanen spør hvem som bestemmer over hvem en kvinne skal gifte seg med, og den regnes gjerne med til begynnelsen på realismen. Du får lese et stykke av den i slutten av kapitlet.`
    ], oppg: [
      { grad: 2, sp: `Finn tre verb i utdraget fra «Bergens Stift» der noe i naturen gjør noe menneskelig.`, svar: `Vinden går «med et Suk», bjørkene «skjælve» og har «nævnt» savnene, og tonen fra trosten vil «kvæge og forsone» (trøste og forsone).` },
      { grad: 3, sp: `I strofen til Wergeland fra 1830 bruker Welhaven ordet *Fornuften*. Hvorfor er det overraskende hos en romantiker, og hva forteller det om ham?`, svar: `Romantikerne satte ellers følelse og fantasi høyt. Welhaven mener likevel at diktningen må styres, og at følelse uten form blir kaos. Han er altså en romantiker som beholder noe av opplysningstidas krav til orden. Det viser at perioden rommet ulike syn.` },
      { grad: 5, sp: `Skriv et avsnitt på 200 ord der du drøfter påstanden: *Romantikerne flyktet fra virkeligheten.* Bruk både Welhaven og Wergelands «Juleaftenen» fra kapittel 8.`, svar: `For påstanden: Welhavens dikt er skrevet i lengsel etter et barndomsland der alt er vakkert, og sult og arbeid nevnes ikke. Mot: Wergeland bruker barnet, stjernene og stormen, alle romantiske motiver, for å påvirke en grunnlovssak. Avveining: Romantikken ga virkemidler som kunne brukes både til å drømme seg bort og til å kjempe. En rimelig konklusjon er at påstanden passer på noen dikt, men ikke på perioden.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Hvem satt i båten?", ferd: ["l12-nasjonalromantikk"], km: "KM14217", inn: [
      { f: brudeferd12, t: "Forenklet skisse etter «Brudeferd i Hardanger» (1848): 1 breen og fjellene, 2 kirken på neset, 3 bruden med krone, 4 spelemannen, 5 gjester i flere båter." },
      `Stedet på bildet finnes ikke. Gude malte landskapet av minner og skisser fra flere steder, og Tidemand satte folkene inn. Alt er lagt til rette: Det er sommer, vannet er blankt, alle er pyntet, og ingen fryser. Da det ble malt en ny utgave i 1848, var Ole Bull (1810–1880) modell for spelemannen. Han var fiolinist og apotekersønn fra Bergen. Stjernen fra konserthusene i Europa ble altså satt i båten som bondespelemann.

### Fra «natur» til «nasjon»

Den tidlige romantikken lette etter det guddommelige i naturen og det uendelige i mennesket. Vi kaller den gjerne *universalromantikk*. *Nasjonalromantikken* lette etter noe mer bestemt: det som gjorde ett folk forskjellig fra et annet. Den tyske filosofen Johann Gottfried von Herder hadde lansert tanken om en *Volksgeist*, en *folkeånd*, som skulle ligge i språket, visene og skikkene til vanlige folk.

I Norge falt tanken i god jord. Landet hadde fått grunnlov i 1814, men skrev dansk, leste danske bøker og gikk i teater hos danske skuespillere. Hva var egentlig norsk? Svaret ble: det som var igjen fra før dansketida. Og det mente man å finne langt fra byene, hos bønder i fjelldaler og ved fjorder.`,
      { tab: [["Hvem", "Samlet eller skapte"], ["Peter Christen Asbjørnsen og Jørgen Moe", "eventyr og sagn, fra 1841"], ["Magnus Brostrup Landstad og Olea Crøger", "folkeviser fra Telemark, trykt i 1853"], ["Ludvig Mathias Lindeman", "folkemelodier"], ["Bjørnstjerne Bjørnson", "bondefortellinger, som *Synnøve Solbakken* (1857), og teksten til «Ja, vi elsker»"], ["Ivar Aasen", "ord og grammatikk fra dialektene, blant annet *Ordbog over det norske Folkesprog* fra 1850 (kapittel 10)"], ["Ole Bull", "slåtter på konsertscenen, og et norsk teater i Bergen i 1850"]] },
      `### Et bilde som sang

I mars 1849 holdt kunstnere i Christiania tre festkvelder i teateret. Høydepunktet var et *tablå*, et levende bilde: Skuespillere sto stille i en båt foran et malt landskap, slik som på maleriet, mens et kor sang en tekst Andreas Munch hadde skrevet til bildet. Til sammen kom 2400 mennesker.`,
      { les: "Fra «Brudefærden»", av: "Andreas Munch, 1849", dikt: true, tekst: `Der aander en tindrende Sommerluft
Varmt over Hardangerfjords Vande,
Hvor høit mod Himlen i blaalig Duft
De mægtige Fjelde stande.
Det skinner fra Bræ, det grønnes fra Li,
Sit Helligdagsskrud står Egnen klædt i –
Thi se! over grønklare Bølge
Hjemglider et Brudefølge.` },
      `Siste strofe sier rett ut hva bildet er til for:`,
      { les: "Slutten på «Brudefærden»", av: "Andreas Munch, 1849", dikt: true, tekst: `Og løfter det stolt for Verden frem,
At Alle kan kjende vort herlige Hjem
Og vide de Eventyr klare,
Som Norges Fjorde bevare.` },
      `*Verden* er publikum, og *vort Hjem* er landet. De som sto på scenen og satt i salen, bodde i hovedstaden, og de færreste av dem hadde rodd noen til kirke. Likevel var det dem bildet samlet.

### Den ekte spelemannen

Det fantes en annen spelemann. Torgeir Augundsson (1799–1872) fra Telemark, kalt *Myllarguten*, lærte Bull slåttene som Bull seinere ble beundret for i Europa. I januar 1849 fikk Bull ham til hovedstaden, og for første gang hørte et konsertpublikum hardingfele. Det ble en suksess. For pengene kjøpte Myllarguten en gård, men den måtte han selge igjen i 1865 på grunn av gjeld.

Fortellingen har to sider, og du bør ta med begge. Uten Bull hadde trolig få i byene visst hvem Myllarguten var. Samtidig var det Bull som ble verdensberømt, og Bull som ble malt i båten.

### Er bildet løgn?

Det er for enkelt å si. Folk giftet seg virkelig i Hardanger, og noen av dem hadde krone på. Kunstnerne valgte bare den ene dagen i året som så slik ut, og lot de andre ligge. Vi gjør det samme når vi velger bilde til profilen vår. Spørsmålet er heller hva som skjer når det utvalgte bildet er det eneste folk har sett.`,
      { gjor: `Finn et norsk bilde fra i dag som skal vise «Norge»: en reiselivsannonse, en turistbrosjyre, forsiden på et reisemagasin. Skriv ned fem ting som er på det, og fem ting fra ditt eget nabolag som *ikke* er på det. Hvilke av dem ville en turist blitt overrasket over?`, navn: "Bilde av landet" }
    ], oppg: [
      { grad: 2, sp: `Forklar forskjellen på universalromantikk og nasjonalromantikk med én setning om hver.`, svar: `Universalromantikken lengter mot noe uendelig og guddommelig i naturen og mennesket, uansett land. Nasjonalromantikken leter etter det som er særpreget for ett folk, i språk, viser, natur og skikker.` },
      { grad: 3, sp: `Munch skriver at Hardanger står i *«Helligdagsskrud»*. Hva slags språklig bilde er det, og hva gjør det med naturen?`, svar: `Det er besjeling eller personifikasjon: Bygda er kledd i helgeklær, som menneskene i båten. Naturen og folket blir ett, og det er selve poenget i nasjonalromantikken.` },
      { grad: 5, sp: `Drøft på 250–300 ord: *Trenger et land et felles bilde av seg selv?* Bruk «Brudeferd i Hardanger» som eksempel, og ta med et motargument.`, svar: `For: Et ungt land uten felles hovedstadskultur, med dårlige veier og mange dialekter, trengte noe folk kunne samles om. Bildet ga også stolthet til en gruppe byfolk ofte så ned på. Mot: Et bilde som skal samle, må forenkle, og da blir noen utelatt. Folk som ikke kjente seg igjen, ble gjort til gjester i eget land. Avveining: Man kan ha felles bilder og samtidig være villig til å bytte dem ut eller sette flere ved siden av. Svaret bør definere hva «trenger» betyr.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Utenfor rammen", ferd: [], km: "KM14217 KM14223", inn: [
      { f: ramme12, t: "Listen er ikke fullstendig." },
      `Hvert bilde har en ramme, og noen står utenfor. Det er ikke i seg selv en forbrytelse. Men når et bilde blir *det* bildet av et land, får det følger for dem som ikke er på det.

### Fire grupper

**Jødene** var utestengt fra landet etter Grunnloven fram til 1851. Da Tidemand og Gude malte brudebåten, kunne jøder flest ikke lovlig bosette seg i Norge.

**Samene** hadde levd her i uminnelige tider. Likevel framstilte flere av de ledende historikerne dem som et folk utenfor den norske historien. Fra 1851 brukte staten skolen til å bytte ut samisk med norsk, og pengene kom fra det som ble kalt *Finnefondet*. I 1863 sa politikeren Johan Sverdrup at den *eneste* redningen for samene var å bli *absorbert* av den norske nasjonen. Sverdrup er ellers mest kjent for kampen for at folkets valgte skulle bestemme mer enn kongen.

**Kvenene** i Troms og Finnmark, som snakket kvensk eller finsk, ble møtt med den samme politikken, særlig fra 1870-årene. Myndighetene fryktet at de ikke var lojale mot Norge.

**Romanifolket**, også kalt taterne eller de reisende, hadde vært i landet siden 1500-tallet. I folketellingen fra 1845 ble de ført i en egen liste med opplysninger om deres «moralske og fysiske tilstand». Teologen Eilert Sundt lærte seg språket deres og skrev om dem i mange år. Han ville «vinne dem for sivilisasjonen», altså få dem til å leve som andre. Politikken mot dem fikk alvorlige følger langt inn på 1900-tallet, blant annet for familier som mistet barna sine.

Legg merke til hvordan vi vet dette. Om bruden i Hardanger finnes det malerier og sanger. Om de andre finnes det lister, lover og rapporter. De er skrevet *om* dem, sjelden *av* dem.`,
      `### Den andre skissen

I 1852, fire år etter brudeferden, tegnet Adolph Tidemand et følge av reisende inne i en bondestue. Skissen heter *Fantefølge i en bondestue*. Kunstneren så dem altså. De ble bare ikke det bildet folk ville ha på veggen.

Noe lignende gjelder dem som arbeidet med å samle. Den som slår opp *Norske Folkeviser*, finner navnet M.B. Landstad på tittelbladet. En stor del av visene og melodiene kom fra Olea Crøger (1801–1855). Hun underviste i sang i Kviteseid og oppsøkte dem som kunne visene. Den som skrev ned, fikk sjelden æren, og den som sang, enda sjeldnere.`,
      `### Når er det verdt å nevne?

Du kan ikke kritisere enhver tekst for alt den ikke handler om. Et maleri av et bryllup trenger ikke å vise et fengsel. Fraværet blir interessant når bildet gir seg ut for å vise *alle*, eller når det blir brukt slik av andre. Da kan du spørre:

- Hvem snakker teksten på vegne av? Se etter *vi, vårt, folket* og *Norge*.
- Hva visste kunstneren? Tidemand kjente til de reisende. Han hadde tegnet dem.
- Hva ble bildet brukt til seinere?

I en fagartikkel kan det bli slik: «Munch kaller Hardanger ‘vort herlige Hjem’. Ordet ‘vort’ gjelder dem som kunne kjenne seg igjen i båten. For en samisk leser i 1849, hvis språk snart skulle bort fra skolen, var hjemmet et annet sted.» Legg merke til at setningene ikke skjeller ut Munch. De viser hva ordet hans gjør.`,
      `### Samme verktøy, andre hender

Nasjonalromantikken var en måte å si «vi er et folk» på, og den kunne lånes. I 1906 skrev læreren Isak Saba (1875–1921) et dikt i den samiske avisa *Saǥai Muittalægje*. Samme år ble han valgt inn på Stortinget som den første samen. Diktet er i dag samenes nasjonalsang.`,
      { f: vers12(`Guhkkin davvin Dávggáid vuolde
sabmá suolggai Sámieanan.
Duottar leabbá duoddar duohkin,
jávri seabbá jávrri lahka.
Čohkat čilggin, čorut čearuin
allanaddet almmi vuostái.`, `Langt mot nord, under Karlsvogna,
skimtes Sameland stille.
Vidde brer seg bak vidde,
innsjø ligger tett ved innsjø.
Tinder, rygger og koller
løfter seg opp mot himmelen.`, ["Isak Saba, 1906 (dagens skrivemåte)", "Oversatt for boka"], { bredde: 620 }), t: "Begynnelsen på «Sámi soga lávlla»." },
      `Fjell, vann, himmel og et folk som hører til der. Oppskriften er den samme som hos Munch. Forskjellen er at Munch skrev i hovedstaden, for et publikum som alt hadde egen grunnlov og eget storting, mens Saba skrev i en liten avis, på et språk skolen prøvde å få bort. Like dikt kan være helt ulike handlinger.`,
      { snakk: `Et museum skal henge «Brudeferd i Hardanger» i den første salen publikum kommer inn i. Hva bør henge ved siden av? Velg én tekst eller ett bilde, og forsvar valget mot en som mener at brudebåten bør henge alene.` }
    ], oppg: [
      { grad: 2, sp: `Hva slags kilder har vi til livet hos dem som var *innenfor* og *utenfor* bildet? Forklar hvorfor forskjellen er viktig.`, svar: `Innenfor: malerier, dikt, eventyr og viser som skulle gi stolthet. Utenfor: lister, lover og rapporter som skulle kontrollere. Forskjellen er viktig fordi kildene er laget med ulike formål. Den som bare leser rapportene, møter mennesker som problemer.` },
      { grad: 3, sp: `Hvorfor er ordet *absorbert* i Sverdrups uttalelse fra 1863 verdt å stoppe ved?`, svar: `Å absorbere er å suge opp slik at noe forsvinner som eget stoff. Ordet får det til å høres ut som en naturlig prosess, og han kaller det til og med en «redning». Det dekker over at noen skulle miste språket sitt. Det er altså en eufemisme.` },
      { grad: 4, sp: `Sammenlign begynnelsen på «Sámi soga lávlla» med begynnelsen på «Brudefærden». Skriv 200 ord. Få med én likhet, én forskjell i språket og én forskjell i situasjonen.`, svar: `Likhet: Begge åpner med et stort landskap og lar naturen være bevis på at folket hører til der. Forskjell i språk: Munch pynter («tindrende Sommerluft», «Helligdagsskrud») og har mennesker i festklær, mens Saba bruker korte linjer med gjentakelse (vidde bak vidde, innsjø ved innsjø), og landet virker øde og stort. Situasjon: Munch skriver til en festkveld for hovedstadens publikum. Saba skriver på et språk som er under press, og diktet er en form for motstand.` },
      { grad: 5, sp: `Skriv en museumstekst på 150 ord til Tidemands skisse *Fantefølge i en bondestue* (1852). Forklar et ord som er nedsettende i dag, uten å skjule at det ble brukt. Legg ved tre setninger om valgene dine.`, svar: `Teksten bør si hva bildet viser, hvem romanifolket er, og hva som skjedde i samtida (listen fra 1845, Sundts bøker). Tittelen må stå, for den er Tidemands, men teksten kan forklare at «fant» var et skjellsord, og bruke romanifolket/taterne eller de reisende ellers. Unngå å gjøre menneskene på bildet til symboler. Kommentaren bør begrunne ordvalget og hva du utelot.` }
    ] },
    { navn: "Dukken i grotten", ferd: [], km: "KM14216 KM14217", inn: [
      `Henrik Wergeland hadde en søster, Camilla. Hun ble forelsket i Welhaven, brorens argeste motstander. Det ble ikke noe av. Hun giftet seg med en annen, ble enke tidlig og ga i 1854 og 1855 ut romanen *Amtmandens Døttre*. Navnet hennes sto ikke på boka. Mange visste det snart likevel.

Camilla Collett (1813–1895) er vanskelig å plassere. Hun er romantiker i språket og realist i saken. Hovedpersonen Sophie er en av fire døtre på en embetsgård. De skal giftes, og det haster. Dette skriver Sophie i dagboka si:`,
      { les: "Fra «Amtmandens Døttre»", av: "Camilla Collett, 1854", tekst: `Ved hvilken dunkel Tilskikkelse blev mit Sind saa tidlig vakt til en Betragtning af Livets alvorlige Sider, til en dyb Sorg, en Angst over det vi kalde vor Bestemmelse? – Vor Bestemmelse er at giftes, ikke at blive lykkelige. I den Forstand har jeg seet begge mine ældre Søstre opfylde deres Bestemmelse. De toge deres Mænd med Overlæg, frivilligt, og dog vilde de ikke under nogen Omstændighed selv valgt dem.` },
      `Les den siste setningen en gang til. Søstrene valgte *med overlegg* og *frivillig*, og likevel *valgte* de ikke. Ingen har tvunget dem. Det er det uhyggelige. Presset er så godt fordelt at ingen enkelt person har ansvaret.`,
      { les: "Moren forklarer", av: "Camilla Collett, 1854", tekst: `Saa hørte jeg da i rene, tørre Ord udtale, hvad jeg med Skræk havde anet, at det næsten aldrig falder i en Kvindes Lod at ægte den hun elsker, og dog er det hendes Bestemmelse at ægte Nogen, da den ugifte Stand er den allersørgeligste. «I den Henseende ere I alle Prindsesser», sagde hun.` },
      `Prinsesser gifter seg med den det passer at de gifter seg med. Moren mener det kanskje som trøst. Selv har hun levd etter regelen i alle år, og ingen har spurt henne hva hun synes om den.

### Romantikk mot romantikk

Sophies historie har alt som hører romantikken til: følelser, hemmeligheter, en grotte og en stor kjærlighet. Men Collett bruker følelsen som *bevis*. Hvis følelsen er det sanneste i mennesket, slik romantikerne sa, hvorfor er det da pinlig når en kvinne har en?

Dette var et ubehagelig spørsmål til hennes egen krets. Den beundret mannens indre og ba kvinnen holde sitt for seg selv. Seinere i romanen sier en mann til Sophie at det er kvinnens bestemmelse å ofre seg. Hun svarer:`,
      { les: "Sophie svarer", av: "Camilla Collett, 1854", tekst: `Nei, det er ikke Kvindens Bestemmelse at styrte sig i en vis Ulykke, uden at kunne frelse Nogen …` },
      `Ordet *Bestemmelse* er et nøkkelord i boka. Moren bruker det, søstrene lever det, mannen utnytter det, og Sophie sier nei til det. Når et ord går igjen slik, og skifter mening etter hvem som sier det, har du funnet en tråd å følge i en analyse.

Se også på *formen*. Mye av det Sophie føler, står i dagboka, ikke i samtalene. Leseren får vite det familien ikke får høre. Og flere steder er dagboka brutt av hele rader med prikker, som om noe er strøket ut. En kvinne som har lært å tie, tier også når hun skriver. Det er ikke ofte prikker er så talende.`,
      `### Hvorfor vi leser henne

Romanen fikk ros for første del og mer motstand etter den andre, der tilfeldigheter ødelegger alt for Sophie. Kritikerne syntes det var for dystert. Collett mente at det var sant.

I dag velger de fleste i Norge selv om og med hvem de vil gifte seg. Det gjelder ikke alle, og tvangsekteskap er straffbart. Er du redd for at noe slikt skal skje deg eller noen du kjenner, kan du ringe Alarmtelefonen for barn og unge på 116 111.

Men spørsmålet til Sophie er større enn ekteskap: Hvordan kan man vite om man har valgt selv, når alle rundt er så enige om hva som er best? Den som har valgt studieretning, vil kanskje kjenne igjen noe.`,
      { f: kjede12("Følg et nøkkelord gjennom en tekst: «Bestemmelse»", [["Moren", "det som|er vanlig", GRA12], ["Søstrene", "det de|gjorde", OKER12], ["Mannen", "det hun|bør gjøre", BLA12], ["Sophie", "det hun|nekter", ROD12]]), t: "Samme ord, fire holdninger." }
    ], oppg: [
      { grad: 2, sp: `Forklar motsetningen i setningen *«De toge deres Mænd med Overlæg, frivilligt, og dog vilde de ikke under nogen Omstændighed selv valgt dem.»*`, svar: `Søstrene sa ja uten å bli tvunget, men valget var allerede begrenset. De ville aldri ha pekt ut akkurat disse mennene hvis de hadde stått fritt. De godtok altså et valg andre hadde lagt til rette.` },
      { grad: 3, sp: `Er moren skurken i teksten? Begrunn svaret med sitatet om prinsessene.`, svar: `Hun forsvarer systemet, og ordene hennes er harde («rene, tørre Ord»). Samtidig tror hun trolig at hun hjelper. Hun har selv levd etter regelen og vil spare døtrene for skuffelser. Collett gjør henne til en som fører presset videre, ikke til en som har funnet det opp. Da rettes kritikken mot skikken mer enn mot personen.` },
      { grad: 4, sp: `Skriv et fagartikkelavsnitt på 150–200 ord om hvordan Collett bruker ordet *Bestemmelse*. Ha med minst to sitater og en setning om konteksten.`, svar: `Et godt avsnitt åpner med en påstand, for eksempel at Collett tar et ord fra oppdragelsen og vender det mot dem som bruker det. Første sitat: «Vor Bestemmelse er at giftes, ikke at blive lykkelige.» Andre sitat: «Nei, det er ikke Kvindens Bestemmelse at styrte sig i en vis Ulykke …» Kontekst: I embetsfamiliene på 1800-tallet hadde ugifte kvinner få måter å leve på. Avslutningen bør si hva utviklingen fra det første til det andre sitatet betyr.` },
      { grad: 5, sp: `Skriv en tekst på 300 ord med tittelen *Helt frivillig*. Den kan være fortelling, dikt eller kåseri, og den skal handle om et valg i dag som ingen er tvunget til.`, svar: `Temaet er det usynlige presset. Teksten virker best når leseren selv oppdager at valget ikke er fritt, for eksempel gjennom det alle rundt personen tar for gitt. Se etter en detalj som kan gjøre samme jobb som *Overlæg* hos Collett.` }
    ] },
    { navn: "Før og nå", ferd: ["l12-da-og-na"], km: "KM14216 KM14217", inn: [
      `Våren 1845 lå Henrik Wergeland for døden med sykdom i lungene. Han var 36 år. Rundt senga hadde han blomster, og utenfor kom våren. Han skrev til den.`,
      { les: "Til Foraaret", av: "Henrik Wergeland, 1845 (utdrag)", dikt: true, tekst: `O Foraar! Foraar! red mig!
Ingen har elsket dig ømmere end jeg.

Dit første Græs er mig meer værd end en Smaragd.
Jeg kalder dine Anemoner Aarets Pryd,
skjøndt jeg nok veed, at Roserne ville komme.

[…]

Vidn, gamle Træ, hvem jeg har dyrket som en Guddom
og hvis Knopper jeg hvert Foraar har talt ivrigere end Perler!

[…]

Bed for mig, skal jeg øse Viin paa dine Rødder
og læge dine Ar med Kys.

[…]

O Foraar! den Gamle raaber for mig, skjøndt han er hæs.
Han rækker sine Arme mod Himlen, og Anemonerne,
dine blaaøiede Børn, knæle og bede at du skal
redde mig – – mig, der elsker dig saa ømt.` },
      `Diktet har ingen rim og ingen fast rytme, og det var uvanlig i 1845. Det er bygd som en rettssak: Den tiltalte er dødssyk, og han kaller inn vitner. Anemonene, svalen og det gamle treet skal fortelle at han alltid har vært trofast. *Vidn* er det samme som «vitne for meg». Slik blir bønnen også til en forsvarstale.

Her er et nytt dikt til den samme våren.`,
      { les: "Til våren", av: "Skrive for boka", dikt: true, tekst: nn(`Du kom i februar.
Vi stod i skjorteermane
og visste ikkje om vi skulle seie takk.

Bjørka hadde alt bestemt seg.
Humla kravla rundt på plattingen
og leitte etter noko som ikkje var der.

Eg veit at eg har elska deg.
Eg har bilete av deg, fleire hundre,
og på dei fleste står eg i vegen.

No spør eg ikkje om du kan redde meg.
Eg spør om du har tid til å vente litt.
Gå ut att. Ta på deg frakken.
Kom når vi er klare.`) },
      `### Finn det felles først

Begge diktene snakker *til* våren. Begge har et jeg som sier at det har elsket den. Begge ber om noe. Uten disse likhetene hadde det ikke vært noe vits i å sammenligne. Nå kan forskjellene bety noe.`,
      { tab: [["Punkt", "Wergeland 1845", "Det nye diktet"], ["**Hvem trenger hjelp?**", "mennesket", "våren, eller begge"], ["**Naturen er**", "en mektig venn", "noe vi har forstyrret"], ["**Kjærligheten**", "bevises med vitner", "er litt pinlig: «står eg i vegen»"], ["**Bønnen**", "Red meg!", "Vent litt!"]] },
      `### Forklar forskjellen med tida

I 1845 var naturen større enn menneskene. En dikter kunne be den om nåde, som man ber Gud. I dag vet vi at mennesker endrer klimaet, og da snur forholdet. Den som taler til våren nå, har dårlig samvittighet. Også formen kan forklares slik: Wergeland roper med store ord, fordi det sto om livet. Det nye diktet småprater, og bønnen kommer nesten som en unnskyldning.

Pass på ordet *vet*. Du skal ikke skrive at Wergeland var naiv. Han skrev ut fra sin tid, og han lå for døden. Vi skriver ut fra vår, og vi har egne blindsoner som noen vil le av om to hundre år.

Kjennetegn på romantikken går igjen i det nye diktet: Naturen er fortsatt besjelet, og jeg-et snakker fortsatt til den som til et menneske. Det er *gjenbruk*. Når en ny tekst låner et gammelt grep, bør du spørre hva den gjør med det. Hyller den, ler den, eller snur den på hodet?`,
      { feil: `«Wergelands dikt er gammeldags, mens det nye er moderne og mer realistisk.»`, rett: `Setningen deler ut karakterer i stedet for å forklare. Skriv heller hva hvert dikt *gjør* med naturen, og knytt det til hva folk visste og fryktet da det ble skrevet. «Til Foraaret» var dessuten formmessig dristig i 1845.` },
      { regel: `1. **Felles:** tema, motiv eller situasjon.
2. **Forskjell:** noe du kan peke på i begge tekstene.
3. **Tid:** hva i samtida kan forklare forskjellen?
4. **Betydning:** hva ser du i den ene teksten fordi du har lest den andre?`, navn: "Fra gammelt til nytt" }
    ], oppg: [
      { grad: 2, sp: `Wergeland lover treet *Viin paa dine Rødder* og *Kys*. Hva sier det om forholdet mellom jeg-et og treet?`, svar: `Treet blir behandlet som en gud man ofrer til, og som en gammel slektning man er glad i. Naturen er levende og kan ta imot gaver.` },
      { grad: 3, sp: `Hva er morsomt, og hva er alvorlig i linja *«og på dei fleste står eg i vegen»*?`, svar: `Det morsomme er at bildene av våren egentlig er bilder av jeg-et selv. Det alvorlige er at linja også kan leses om menneskene: Vi står i veien for naturen vi sier vi elsker.` },
      { grad: 5, sp: `Finn en sangtekst eller et dikt om naturen fra etter 2000. Sammenlign med «Til Foraaret» på 300 ord. Følg de fire punktene i regelboksen, og siter høyst fire linjer fra den nye teksten med navn og år.`, svar: `Svaret bør ha minst to klare sammenligningspunkter, for eksempel hvem som har makten, og hvordan naturen blir omtalt. Forklaringen må knyttes til tida: tro, sykdom, by og land, klima, fritid. Slutten bør si noe leseren ikke så ved å lese tekstene hver for seg.` }
    ], antall: [1, 0, 1, 0, 1] },
    { navn: "Punkt for punkt", ferd: ["s12-sammenligne"], km: "KM14216 KM14219", inn: [
      `Å sammenligne er noe av det vanligste du blir bedt om i norskfaget. Den vanligste feilen er å skrive to små analyser etter hverandre og håpe at leseren sammenligner selv.`,
      { rad: [{ f: boks12(avsn12(`**Tekst for tekst**

Alt om A: tema, språk, form.

Alt om B: tema, språk, form.

*Til slutt:* «Tekstene er like, men også ulike.»`), { b: 280 }) }, { f: boks12(avsn12(`**Punkt for punkt**

Tema: A og B.

Språk: A og B.

Form: A og B.

*Til slutt:* hva forskjellene betyr.`), { b: 280 }) }], t: "Til venstre må leseren gjøre jobben. Til høyre gjør du den." },
      `### Tekst B til «Brudefærden»

Du kjenner diktet til Andreas Munch. Her er en tekst fra vår egen tid.`,
      { les: "Sesong", av: "Skrevet for boka", tekst: `Klokka ni legger det første skipet til, og da skal vi stå på kaia. Vi er fire jenter i bunad og en gutt med hardingfele. Han kan tre slåtter. Den ene er egentlig polsk.

Jeg er fra Askim. Bunaden er lånt av sjefen, og sølja er fra Kina, men det er ingen som spør. De spør om vi går slik til daglig. Ja, sier jeg, og så ler de, og så ler jeg.

Klokka elleve er det utsikten som er programmet. Da kan vi sitte bak kiosken og spise.

En dame fra Ohio tok meg i hånda i går. Oldemora hennes reiste herfra i 1882, sa hun, for her var det ingenting å leve av. Så så hun på fjorden og begynte å gråte. «Hvordan kunne hun reise fra dette?» sa hun.

Jeg visste ikke hva jeg skulle svare. Hun hadde jo nettopp sagt det.` },
      `### En hel sammenligning

Slik kunne en elev på VG2 ha skrevet det. Tallene viser til kommentarene.`,
      { f: merk12(`Både Andreas Munchs dikt «Brudefærden» (1849) og fortellingen «Sesong» viser fram en norsk fjord for folk som ikke bor der. [1] Men mens diktet vil at vi skal beundre bildet, lar fortellingen oss se dem som holder det oppe. [2]

*Synsvinkelen* er den tydeligste forskjellen. Munch ser alt på avstand. Hos ham «hjemglider et Brudefølge», og vi får aldri vite hva noen i båten tenker. I «Sesong» er fortelleren en av figurene i bildet. Hun vet at sølja er fra Kina, og at utsikten er «programmet». [3] Der diktet er et maleri, er fortellingen altså baksiden av lerretet.

Også *stemningen* skiller dem. Diktet er høytidelig, med «Helligdagsskrud» og kirkeklokker. Fortellingen er tørr og kort: «Han kan tre slåtter. Den ene er egentlig polsk.» Likevel er den ikke bare ironisk. Damen fra Ohio gråter på ordentlig, og fortelleren ler ikke av henne. [4]

Forskjellene henger sammen med tida. I 1849 trengte et ungt land et bilde å samles om. I dag er bildet blitt en vare, og noen har sommerjobb i det. [5] Det er fristende å si at «Sesong» avslører «Brudefærden». Jeg mener heller at den svarer på et spørsmål diktet ikke stiller, nemlig hva folk levde av.`, ["Felles grunn først, og begge tekstene i første setning.", "Hovedpoenget. *Men mens* viser forskjellen.", "Ett punkt, to tekster, sitat fra begge.", "Forbehold: Eleven ser at teksten ikke bare er ironisk.", "Fra observasjon til betydning."], { tittel: "Fjorden og kaia" }) },
      `### Hvordan eleven kom dit

Teksten ser enkel ut. Slik så notatene ut først:

- *begge: fjord, folk i festklær, noen som ser på*
- *M: vakkert, langt unna. S: ser det bakfra*
- *M: høytidelig ord. S: korte setninger, tørr*
- *polsk slått??*
- *Ohio-dama. ingenting å leve av!!*

Så valgte eleven. Fire ting kan sies om språket, men bare én er med, nemlig tonen. Den polske slåtten ble et sitat og ikke et eget avsnitt. Damen fra Ohio var så viktig at hun ble spart til slutten, der hun hjelper tolkningen. Å velge bort er halve arbeidet når du sammenligner, for to tekster gir dobbelt så mye å si og like lite plass.

### Innledning, overganger og slutt

*Innledningen* skal nevne begge tekstene, det felles og hovedforskjellen. Klarer du det i to setninger, har leseren alt som trengs.

*Overgangene* skal bære punktet videre, ikke teksten. «Nå skal jeg se på Munch» forteller hva du gjør. «Også stemningen skiller dem» forteller hva du har funnet.

*Slutten* skal svare på hvorfor det var verdt å lese disse to sammen. Prøv å fullføre setningen «Uten den andre teksten hadde jeg ikke sett at …». Får du det ikke til, mangler du kanskje et punkt, eller så har du valgt to tekster som ikke har noe å si hverandre. Det siste skjer oftere enn man tror, og da er det bedre å bytte tekst enn å bytte ord. Sjekk derfor alltid den felles grunnen før du begynner å skrive på ordentlig, helst med to setninger på et ark.

### Må det være like mye om begge?

Nei. Den ene teksten kan være hovedteksten, og den andre et lys du holder opp. Les oppgaven: «Sammenlign» betyr omtrent lik vekt. «Analyser A og se den i sammenheng med B» betyr at A skal ha mest plass.`,
      `### Ord som bærer sammenligningen

- **Likhet:** *begge, også, på samme måte, felles for, i likhet med*
- **Forskjell:** *mens, derimot, til forskjell fra, der A …, er B …*
- **Forbehold:** *likevel, riktignok, til en viss grad*

Finner du ingen av disse i et avsnitt, har du trolig skrevet om én tekst om gangen.`,
      { eks: `Gjør observasjonen om til tolkning: «Diktet har rim, og fortellingen har ikke.»`, los: [
        `**Spør:** Og hva så? Hva gjør rimet?`,
        `**Diktet:** Rimene får alt til å passe sammen, som i et bilde der ingenting stikker ut.`,
        `**Fortellingen:** Korte setninger som bryter av. Pause der leseren venter en forklaring.`,
        `**Svar:** «Rimene hos Munch lukker bildet: Alt henger sammen, og ingenting mangler. De avbrutte setningene i ‘Sesong’ gjør det motsatte og viser at noe ikke går opp.»`] }
    ], oppg: [
      { grad: 2, sp: `Skriv om til én setning med *mens* eller *derimot*: «Munch skriver om et bryllup. ‘Sesong’ handler om en jobb.»`, svar: `For eksempel: «Mens Munch lar fjorden være rammen om et bryllup, er den i ‘Sesong’ en arbeidsplass.»` },
      { grad: 3, sp: `Hva er det damen fra Ohio har sagt uten å høre det selv?`, svar: `At oldemoren reiste fordi «her var det ingenting å leve av». Hun svarer altså på sitt eget spørsmål. Utsikten hun gråter over, kunne ikke mette noen.` },
      { grad: 4, sp: `Eleven skriver at bildet er blitt *en vare*. Skriv et avsnitt på 100–150 ord som er uenig, men saklig.`, svar: `Eksempel: Bildet ble laget for salg allerede i 1848. Christiania Kunstforening kjøpte det og loddet det ut til medlemmene, og de tre kveldene i teateret solgte billetter. Å tjene penger på fjorden er altså ikke noe nytt. Det som har endret seg, er kanskje hvem som jobber i bildet, og hvor mange som får se det. Man kan også mene at turister som gråter på kaia, får noe som ikke kan kjøpes.` },
      { grad: 5, sp: `Skriv en egen sammenligning på 400 ord av to tekster i denne boka som ikke er sammenlignet før. Velg to eller tre punkter, og la hvert avsnitt handle om begge tekstene.`, svar: `Forslag til par: brevet fra Tore Fager og oppropet fra lærlingene (å be om noe), aftensalmen i kapittel 5 og «Til Foraaret» (to bønner), dagboka i kapittel 5 og «Sesong» (hvem ser og hvem blir sett). Kontroller at du har en felles grunn, at hvert punkt gjelder begge, og at slutten sier hva sammenligningen viste.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: søsteren", ferd: [], km: "KM14216 KM14217", inn: [
      `Nå får du to tekster uten hjelp. Den første er fra *Amtmandens Døttre*. Sophie er barn, og den vakre storesøsteren Louise er nettopp kommet hjem fra København.`,
      { les: "Tekst A: Voksdukken", av: "Camilla Collett, «Amtmandens Døttre», 1854", tekst: `Fra Tante Charlotte havde jeg til min tiende Geburtssdag faaet en Voxdukke, og da jeg syntes den havde Lighed med Louise, kaldte jeg den efter hende. Men lidt efter lidt identificerede jeg den ganske med min Søster, jeg digtede i dens Skintilværelse alt hvad der bevægede hende. Fik Louise en ny Kjole, skulde Dukken have akkurat en lignende. Med denne Louise talte jeg, til hende turde jeg uden Skye udøse mit Hjerte. Jeg raadede, jeg trøstede hende i vanskelige Tilfælde, jeg drømte de skjønneste Fremtidsdrømme med hende. Dukken havde sin Bopæl inde i en dyb Nische i Grotten. Her sad den som en lille fortryllet Prindsesse, skjult for Verden, og ventede paa den Dag, da Lykken skulde komme og hente den.` },
      `*Identificerede* betyr at hun gjorde dem til samme person. *Skintilværelse* er et liv på liksom, og *uden Skye* er uten å være sjenert.`,
      { les: "Tekst B: Profilen", av: "Skrive for boka", tekst: nn(`Syster mi har 4100 følgjarar. Eg er ein av dei.

På kjøkkenet et ho havregraut rett frå kjelen og seier ikkje eit ord før klokka ti. I telefonen min står ho på eit svaberg med vind i håret og skriv at ho elskar livet. Eg har trykt hjarte på det. Eg trykkjer hjarte på alt.

I haust flytta ho til Trondheim. No veit eg kva ho har på seg, kva ho et, og kva ho meiner om ein film. Eg veit ikkje kvifor ho gret da ho ringde til mor.

I går skreiv eg til henne: «Korleis går det, eigentleg?» Så sletta eg «eigentleg». Så sletta eg heile meldinga.

Eg la eit hjarte på svaberget i staden.`) },
      { f: soster12, t: "To jeg, to bilder, to søstre. Hvilke piler går begge veier?" },
      `### Slik kan du arbeide

**Les hver tekst for seg.** Skriv én setning om hva hver av dem handler om. Ikke sammenlign ennå, for da går du glipp av det som bare finnes i den ene.

**Finn det felles.** Begge jeg-ene er yngre søsken. Begge har et forhold til et *bilde* av søsteren, og begge tier om noe.

**Velg to punkter.** Gode kandidater er: hva bildet av søsteren *gjør* med jeg-et, hvem som bestemmer over bildet, og hva som ikke blir sagt.

**Forklar med tida.** I 1854 ble en ung kvinne i embetsklassen vist fram på ball og i stuer. Hva er likt og ulikt i dag?

**Plasser Collett.** Hva i tekst A er typisk for romantikken? Hva peker mot en kritikk av samfunnet?

En liten advarsel: Tekst B er ikke et bevis på at sosiale medier er skadelige. Den er en fortelling om to søsken. Bruk den som det. Det samme gjelder tekst A: Den viser hvordan *Collett* så på oppveksten til en embetsdatter, ikke hvordan alle embetsdøtre hadde det. Vil du si noe om det, må du skrive «romanen tyder på» eller finne flere kilder om den samme tida.

### Hva du bør kunne nå

- forklare tre kjennetegn på romantikken og vise dem i en tekst
- skille universalromantikk og nasjonalromantikk
- fortelle hvorfor nasjonalromantikken ble så viktig i Norge etter 1814
- nevne minst tre grupper som ikke var med på bildet, og si hva det førte til
- forklare hvorfor Camilla Collett kan leses både som romantiker og som kritiker av sin egen tid
- sammenligne to tekster punkt for punkt, med en forklaring som bygger på tida`,
      { gjor: `Legg din egen gamle tekst ved siden av en ny som ligner: et postkort og en melding, en oppskrift og en matvideo, en dagbok og en profil. Skriv ned to likheter og to forskjeller, og forklar én av forskjellene med tida. Dette kan bli en del av fagartikkelen i kapittel 12.`, navn: "Din egen tekst: da og nå" }
    ], oppg: [
      { grad: 1, sp: `Hva får Sophie av dukken som hun ikke får av søsteren?`, svar: `Fortrolighet. Med dukken kan hun snakke «uden Skye», gi råd og drømme. Den virkelige søsteren er voksen og på avstand.` },
      { grad: 2, sp: `Tekst B: Hvorfor er det viktig at fortelleren sletter ordet *eigentleg* først?`, svar: `Ordet røper at fortelleren tror noe er galt. Når det blir borte, er spørsmålet ufarlig. Så forsvinner hele spørsmålet. Rekkefølgen viser hvordan motet synker.` },
      { grad: 3, sp: `Dukken venter på *«den Dag, da Lykken skulde komme og hente den»*. Hvordan kan setningen leses som kritikk?`, svar: `Den beskriver kvinnens rolle slik omgivelsene vil ha den: vakker, passiv og ventende. At det er en dukke som venter, gjør rollen livløs. Collett sier det ikke rett ut, men bildet gjør det.` },
      { grad: 4, sp: `Skriv en sammenligning av tekst A og B på 300 ord. Bruk to sammenligningspunkter og sitater fra begge.`, svar: `Felles grunn: To yngre søsken holder seg til en kopi fordi de ikke når fram til originalen. Punkt 1, bildet: Dukken er laget av Sophie selv, og hun fyller den med det hun tror søsteren føler. Profilen er laget av søsteren, og fortelleren får bare det hun vil vise. Punkt 2, tausheten: Sophie får sagt alt, men til feil mottaker. I tekst B blir meldingen slettet. Tid: I 1854 var det familien og standen som stilte søsteren ut, i dag gjør hun det delvis selv. En god slutt spør hvem som egentlig er alene.` },
      { grad: 5, sp: `Drøft på 350–400 ord: *Romantikken er ikke over.* Bruk minst én tekst fra kapitlet og ett eksempel fra i dag.`, svar: `For: Vi bruker fortsatt natur som speil for følelser, dyrker det ekte og opprinnelige, og selger fjorder med folk i bunad. Tanken om at man må «finne seg selv», er romantisk. Mot: Vi har mer avstand og ironi, og vi vet mer om hva bildene skjuler. Naturen er også noe vi må redde. Avveining: Grepene lever, men troen på dem har endret seg. En presis definisjon av romantikken tidlig i svaret er nødvendig, ellers blir alt med følelser romantikk.` }
    ] }
  ],
  sam: ["Romantikken setter følelse, fantasi og lengsel høyt, og naturen er besjelet.", "Nasjonalromantikken lette etter en folkeånd i språk, viser, eventyr og natur.", "Bildet av det norske hadde en ramme. Samer, kvener, romanifolket og jøder sto utenfor.", "Camilla Collett brukte romantikkens språk til å kritisere tida si.", "Sammenlign punkt for punkt: felles grunn, forskjell, forklaring med tida og betydning."],
  samf: tid12(1824, 1866, [[1830, "1830|Welhaven mot|Wergeland", BLA12, 1, 0], [1838, "1838|«Bergens Stift»", BLA12, -1, 0], [1841, "1841|De første|eventyrene", GRO12, 1, 10], [1848, "1848|Brudeferden|ferdig malt", OKER12, -1, -10], [1851, "1851|Forbudet|mot jøder bort", GRA12, 1, 0], [1854, "1854|«Amtmandens|Døttre»", ROD12, -1, 34], [1863, "1863|Sverdrup om|samene", GRA12, 1, -14]], { alt: "Tidslinje fra 1830 til 1863 med hendelser fra kapitlet.", h: 230 })
}]]);
}
