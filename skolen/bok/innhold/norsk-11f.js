/* Norsk VG1, kapittel 6: Kildene (l11-kildekritikk, l11-medier, l11-sammensatte, s11-kilder, s11-kildebruk). Januar.
   Melskuta er et sagn: Stedet kalles ikke Brødvika i noen kilde før 1886, så historien kan ikke forklare navnet. I folketellingen 1865 står «Leibelugt».
   Alle leser det som «brød», og boka skal ikke antyde noe annet før i kapittel 11.
   Stadnamnlova (18. mai 1990 nr. 11) § 11 og forskriften (23. mai 2017 nr. 638) § 7 er sitert ordrett fra Lovdata. Vær Varsom-plakaten 4.13. */
{
const { under11, kjede11, nn, SV11, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, BRUN11, r11, c11, p11, t11, ark11, boks11, avsn11, brev11, merk11, skilt11, logg11 } = BOKER["norsk-11"].v;

const SKUTE = `Vinteren 1809 var den verste noen kunne huske. Det var krig og blokade, og folk spiste bark. Da kom skuta.

Hun var på vei nordover med 300 sekker mel da en storm tok henne og kastet henne opp på stranda innerst i vika. Ingen omkom. Men skipperen kunne ikke komme videre, og melet kunne ikke ligge. Dermed ble det delt ut, en sekk til hver familie, og det ble bakt brød langs hele stranda i tre døgn.

Siden den dagen har stedet hett Brødvika. Det er derfor vi har brødet i merket vårt, og det er derfor vi ikke trenger flere navn. Vi har ett, og det har reddet livet vårt.`;
const TERJE = `Som mangeårig innbygger på Straumneset har jeg fulgt debatten med stor interesse. Spørsmålet om stedsnavn er både komplekst og viktig. Det er ikke bare et spørsmål om skilt, men om identitet, tilhørighet og fellesskap.

Studier fra Norsk Institutt for Stedsnavn viser at 73 prosent av befolkningen ønsker enhetlig skilting. Samtidig er det viktig å anerkjenne mangfoldet. Vi må derfor finne en balanse som ivaretar alle parter.

La oss sammen bygge broer, ikke grøfter.

Terje Solheim, Straumneset`;

/* ---------- Tegninger ---------- */
// En vinterscene: en mann med lue foran skiltet. Tegnes én gang og beskjæres til fire utsnitt
const mann = (x, y) => `<g transform="translate(${x} ${y})">` + p11("M-46 150Q-54 62 -26 44L26 44Q54 62 46 150z", "#3d5470") + p11("M-22 150h18l-2 92h-20zM4 150h20l4 92h-20z", "#2f3338") + p11("M-28 240h26v10h-32zM8 240h26l6 10H8z", "#1f2224") + p11("M-14 30h28v18q-14 9 -28 0z", "#d9a98a") +
  p11("M-22 -8Q-24 32 0 38Q24 32 22 -8z", "#e3b698") + p11("M-22 14Q-20 42 0 44Q20 42 22 14Q12 26 0 26Q-12 26 -22 14z", "#b9b4ab") + p11("M-26 -4Q-28 -38 0 -40Q28 -38 26 -4Q0 -14 -26 -4z", "#7a3b35") + r11(-28, -10, 56, 11, "#8d4a43", 5) + p11("M-11 8h7M5 8h7", "none", "#33302d", 2.6) + p11("M-1 9l-3 11h6", "none", "#b98768", 2) + p11("M-6 29q6 3 12 0", "none", "#8a5a48", 2) + `</g>`;
const scene = () => r11(0, 0, 640, 420, "#aebbd0") + p11("M0 250L90 150L170 214L290 118L410 220L500 168L640 244V420H0z", "#7486a0") + p11("M258 143L290 118L330 152L304 148L286 160z", "#eef2f7") + p11("M0 292Q200 268 400 290T640 280V420H0z", "#f3f6f9") + p11("M0 352Q180 332 330 356T640 344", "none", "#d5dde6", 3) +
  r11(196, 196, 8, 170, "#7d8387") + r11(384, 196, 8, 170, "#7d8387") + r11(164, 84, 260, 132, "#eceeed", 6, `stroke="#2a2d30" stroke-width="3"`) + t11(294, 124, "Brødvika", { s: 34, f: "#1f2224", v: 700 }) + r11(180, 138, 228, 30, "#ffffff", 1) + r11(180, 176, 228, 30, "#ffffff", 1) + mann(470, 128) +
  p11("M434 190Q414 198 400 192L392 184L397 176Q412 180 432 170z", "#3d5470") + p11("M400 176Q388 170 383 177Q380 188 390 193Q399 194 403 188z", "#e3b698") + p11("M384 184L356 156", "none", "#c98d2b", 4) + p11("M356 156l-5 -5l3 7z", "#33302d", "#33302d", 2) + p11("M352 154q-10 -9 -16 -2t-14 0", "none", "#6d6f73", 2.2);
const UTS = [["Totalbilde", "0 0 640 420"], ["Halvnært bilde", "326 80 260 170"], ["Nærbilde", "402 84 136 89"], ["Ultranært bilde", "320 138 92 60"]];
const utsnitt11 = () => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 14px">` + UTS.map(([n, vb], i) => `<div><svg viewBox="${vb}" role="img" aria-label="${n}: ${["en mann med lue foran et stort skilt i et vinterlandskap", "mannen fra livet og opp, ved kanten av skiltet", "ansiktet til mannen", "en hånd med blyant mot en hvit linje"][i]}" style="width:100%;display:block;border:1px solid ${KANT11}">${scene()}</svg><div style="font:600 .84em/1.4 var(--sans,sans-serif);text-align:center;margin-top:4px">${n}</div></div>`).join("") + `</div>`;
// Skiltet nedenfra og ovenfra
const nedenfra11 = () => ark11(300, 230, r11(0, 0, 300, 230, "#86a5cf") + p11("M0 60q50 -18 90 0t100 -6t110 8v-62H0z", "#a9c0de") + p11("M96 230L112 132h12L116 230zM184 230L178 132h12L206 230z", "#6d7377") + p11("M44 34L256 34L232 142L68 142z", "#eceeed", "#2a2d30", 3) + t11(150, 76, "Brødvika", { s: 34, f: "#1f2224", v: 700 }) + p11("M72 90H228L224 108H76zM78 116H222L219 132H81z", "#b3b8bc"), "Skiltet sett nedenfra, stort mot himmelen.", 300);
const ovenfra11 = () => ark11(300, 230, r11(0, 0, 300, 230, "#eef2f6") + p11("M-10 176Q120 140 310 150V186Q130 178 -10 214z", "#aab2ba") + p11("M30 178l24 -5M90 168l24 -3M150 165l24 -1M210 167l24 1", "none", "#f6f8fa", 3) + p11("M158 96L236 66L240 74L164 104z", "#c7d0da") + p11("M140 82h34v14h-34z", "#dfe3e5", "#2a2d30", 1.6) + p11("M144 96v8M170 96v8", "none", "#6d7377", 2.4) + [[40, 60], [62, 40], [250, 36], [270, 200]].map(([x, y]) => p11(`M${x} ${y}q-6 -12 0 -18q8 6 0 18`, "#60706a")).join(""), "Skiltet sett ovenfra, lite i et stort snødekt landskap.", 300);
// To plakater
const brodplakat11 = () => ark11(300, 400, r11(0, 0, 300, 400, "#f2dfb8") + r11(0, 306, 300, 94, "#8a4b2a") + `<ellipse cx="150" cy="248" rx="118" ry="16" fill="#d3b57c"/>` + p11("M44 214Q38 128 110 118Q150 106 196 118Q264 128 256 214Q254 244 150 246Q46 244 44 214z", "#c07a35") + p11("M58 196Q60 140 116 132Q152 122 192 132Q240 142 242 196Q200 176 150 178Q98 176 58 196z", "#d99a4e") + p11("M100 136q14 22 6 42M142 128q14 24 6 48M186 131q14 22 6 44", "none", "#f0cf93", 7) + p11("M112 96q-10 -14 0 -26t0 -26M152 90q-10 -14 0 -26t0 -26M192 96q-10 -14 0 -26t0 -26", "none", "#fff8e8", 5) + t11(150, 346, "ETT BRØD. ETT NAVN.", { s: 24, f: "#fdf3dc", v: 700 }) + t11(150, 378, "Brødvika bygdelag", { s: 18, f: "#f0d9ae", v: 500 }), "Plakat: et rykende varmt brød mot gul bakgrunn. Under står det Ett brød. Ett navn. Brødvika bygdelag.", 300);
const plassplakat11 = () => ark11(300, 400, r11(0, 0, 300, 400, "#24364d") + p11("M60 250H240M76 250V292M224 250V292", "none", "#d8b98a", 9) + p11("M60 214H240", "none", "#d8b98a", 9) + p11("M66 214V250M234 214V250", "none", "#d8b98a", 6) + p11("M0 292H300V306H0z", "#1a2839") + p11("M92 250Q90 206 96 190h24Q126 206 124 250z", "#c65a4a") + c11(108, 174, 15, "#e3b698") + p11("M96 250v40M118 250v40", "none", "#5b7391", 9) + t11(150, 92, "Det er plass.", { s: 40, f: "#fff", v: 700 }) + t11(150, 346, "Leaibeluokta", { s: 21, f: "#d8e2ee", v: 500 }) + t11(150, 374, "Leipälahti · Brødvika", { s: 21, f: "#d8e2ee", v: 500 }), "Plakat: en person sitter ytterst på en lang benk med mye ledig plass. Over står det Det er plass. Under står de tre stedsnavnene.", 300);

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Kildene", f: skilt11(6), laer: ["å vurdere en kilde og følge en påstand bakover", "å gjennomskue algoritmer, klikkagn og tekster ingen har skrevet", "å analysere bilder og ord sammen", "å sitere, gjengi og føre kilder så leseren kan finne dem"],
  inn: [`I januar kommer sola ikke over fjellet på Straumneset. Det er lyst noen timer likevel, et blått lys uten skygger, og alt ser ut som om det er lenger unna enn det er.

Side 14 var stille. Folk hadde sagt det de mente om skiltet, og nå sa de det en gang til. I desember hadde noen sprayet grå maling over de to nederste linjene på skiltet i Brødvika, og kommunen ventet på varmere vær for å vaske det.

Da gjorde Selam det hun burde ha gjort i august. Hun sluttet å spørre hva folk *mente*, og begynte å spørre hvordan de *visste* det. Det skulle vise seg å være en god måte å bli upopulær på.`],
  del: [
    { navn: "Skuta som reddet bygda", ferd: ["l11-kildekritikk"], km: "KM14227", inn: [
      `Tirsdag 6. januar kom det et innlegg fra Odd Brødvik. Det var skrevet med blyant og linjal, og det var det beste han hadde levert.`,
      { les: "Skuta som reddet bygda", av: "Odd Brødvik", tekst: SKUTE },
      `«Nydelig», sa Nymo. «Rett på trykk.»

Selam likte det også. Men hun hadde et spørsmål: *Hvordan vet du det?* Hun ringte Odd, og han svarte det folk flest svarer. Alle visste det. Det sto i heftet.

### Følg påstanden bakover

Å drive **kildekritikk** er ikke å mistro alt. Det er å finne ut hva en kilde kan brukes til. Når du får en opplysning, er det første spørsmålet hvor den kommer fra, og hvor *den kilden* har den fra. Slik fortsetter du til du ikke kommer lenger.`,
      { f: kjede11("Sporet etter skuta", [["2026", "Odd Brødvik|i avisa", OKER11], ["1974", "heftet til|bygdelaget", OKER11], ["1974", "«etter gammel|tradisjon»", GRA11], ["1809", "?", ROD11]]), t: "Heftet fra 1974 er det eldste stedet historien står. Der stopper sporet." },
      `Heftet var på 24 sider og hadde et brød på forsiden. Om skuta sto det: «Etter gammel tradisjon skjedde dette i 1809.» Ingen navn på skuta. Ingen navn på skipperen. Ingen kilde.

En **primærkilde** er kilden der opplysningen står for første gang, så nær hendelsen som mulig: skipsloggen, brevet, protokollen. En **sekundærkilde** gjengir eller tolker det andre har skrevet. Heftet er en sekundærkilde som ikke forteller hva den bygger på. For spørsmålet *Hva skjedde i 1809?* er den nesten verdiløs. For spørsmålet *Hva fortalte folk i Brødvika hverandre i 1974?* er den en primærkilde og veldig god.

Det er altså ikke kilden alene som avgjør. Det er spørsmålet ditt.

### TONE

Huskeordet TONE samler fire spørsmål du kan stille til enhver kilde:`,
      { tab: [["Bokstav", "Spør", "Heftet fra 1974"], ["**T**ro\u00adverdighet", "Hvem står bak, og hva kan de om dette?", "Bygdelaget. De kjenner stedet, men ingen av dem er historiker."], ["**O**bjek\u00adtivitet", "Hva vil avsenderen, og hvem tjener på det?", "De vil være stolte av bygda. Det er ikke galt, men det farger."], ["**N**øyaktig\u00adhet", "Er det kilder, tall og datoer? Kan de sjekkes?", "Årstall og 300 sekker, men ingen kilde."], ["**E**gnethet", "Svarer den på det *jeg* spør om?", "Nei, ikke om 1809. Ja, om hva folk trodde i 1974."]], t: "Alle fire må med. En ærlig kilde kan være unøyaktig, og en nøyaktig kilde kan svare på noe annet." },
      `Legg merke til de 300 sekkene. Nøyaktige tall får en historie til å virke sann. Men et tall uten kilde er bare en detalj som er godt laget.

### Finnes det noe annet?

Selam ringte arkivet i Tromsø. Mannen der het Jostein og sa at han elsket slike spørsmål. Tre dager senere ringte han tilbake. Han hadde ikke funnet noe forlis. Det beviste ikke noe, sa han, for det finnes hull i arkivene fra den tida. Men han hadde sett etter noe annet også: når navnet *Brødvika* dukker opp.`,
      { tab: [["År", "Kilde", "Hva står det?"], ["1865", "Folketellingen", "Leibelugt"], ["1886", "Matrikkelen, lista over gårder", "Brødvik"], ["1974", "Heftet til bygdelaget", "«Siden den dagen har stedet hett Brødvika»"]], t: "Hva stedet blir kalt i tre kilder. Folketellingen og matrikkelen er primærkilder til akkurat det." },
      `Hvis stedet hadde hett Brødvika «siden den dagen» i 1809, skulle vi ventet å finne navnet i 1865. Der står det noe annet, og skriveren må ha skrevet omtrent det han hørte. Først 21 år senere kommer *Brødvik*. Skuta kan ha vært virkelig. Men den kan ikke være grunnen til navnet, med mindre folk ventet i over femti år med å ta det i bruk.

«*Leib*», sa Nymo da han så lista. «Det er jo leiv. Det er brød likevel.» Det var alle enige om.

Slik ser en god kildekritisk konklusjon ut. Den sier ikke «dette er løgn». Den sier hva vi vet, hva vi ikke vet, og hvor sikre vi kan være.`,
      { regel: "Følg påstanden bakover til du ikke kommer lenger. Se etter en uavhengig kilde. Skriv så hva du vet, hva du ikke vet, og hvor sikker du er.", navn: "Kildekritikk i tre trinn" },
      `### Det vanskeligste

Selam grudde seg til å ringe Odd. Han ble stille lenge.

«Moren min fortalte den», sa han.

«Sa hun at det var i 1809?»

Han tenkte seg om. «Nei. Hun sa ‘i gamle dager’. Det var onkelen min som laget heftet. Han likte årstall.»

Innlegget ble trykt fredag 9. januar, med Odds egen endring. Første setning lød nå: «Moren min fortalte om en vinter da folk spiste bark, og om en skute med mel.» Den er ikke dårligere. Den er sann.`,
      { gjor: "Finn en historie «alle vet» om stedet der du bor, om skolen eller om familien. Følg den bakover så langt du kommer. Skriv 120 ord: Hvor står den, eller hvem forteller den? Hva er den eldste kilden du fant? Hva kan du si sikkert?", navn: "Til mappa" }
    ], oppg: [
      { grad: 2, sp: "Er dette en primærkilde eller en sekundærkilde? Svaret avhenger av spørsmålet. Ta stilling til begge: *Et leserinnlegg fra 1974 om nordlys.* Spørsmål a) *Hva er nordlys?* Spørsmål b) *Hva mente folk om nordlys i 1974?*", svar: "a) En sekundærkilde, og en dårlig egnet en, for skribenten er ikke fagperson og gjengir det hen har hørt. b) En primærkilde, for innlegget er selv et eksempel på det du undersøker. Ett innlegg viser likevel bare hva én person mente." },
      { grad: 4, sp: "Jostein på arkivet sier at det ikke beviser noe at han ikke finner et forlis. Hvorfor ikke? Hva ville gjort mangelen mer talende?", svar: "Mangel på bevis er ikke det samme som bevis på at noe ikke skjedde, særlig når arkivene har hull. Mangelen ville sagt mer hvis vi visste at *alle* forlis i området det året ble skrevet ned i en protokoll som er bevart, og skuta ikke sto der." },
      { grad: 5, sp: "Odd kunne ha svart: «Det spiller ingen rolle om det er sant. Det er historien vår.» Drøft påstanden på 120–150 ord.", svar: "Det er en god innvending, og den har noe for seg: Fortellinger holder et sted sammen, også når de ikke har skjedd. Et sagn kan leve videre som sagn. Problemet oppstår når det brukes som *belegg*. Odd skrev at «vi ikke trenger flere navn» *fordi* skuta kom i 1809. Da er det et argument i en sak som skal avgjøres, og da må det være holdbart. En rimelig konklusjon er at historien kan fortelles, men at den må få stå som det den er: «Moren min fortalte …»" }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Teksten ingen hadde skrevet", ferd: ["l11-medier"], km: "KM14227", inn: [
      `Dette innlegget kom på e-post natt til mandag 12. januar:`,
      { les: "Bygg broer, ikke grøfter", av: "Terje Solheim, Straumneset", tekst: TERJE },
      `Det var ikke en skrivefeil i det. Det var høflig, det hadde et tall, og det var ikke for langt. Nymo hadde alt satt av plass til det.

«Hva mener han?» spurte Selam.

De leste det en gang til. Han mente at det var viktig.

### Å lese sidelengs

Den vanlige måten å undersøke en tekst på er å lese den nøye. Profesjonelle faktasjekkere gjør noe annet. De bruker få sekunder på selve teksten, går ut av den og ser hva *andre* skriver om den, om avsenderen og om tallene. Det kalles **sidelengs lesing**. Selam gjorde det i fire trekk:`,
      { tab: [["Hun sjekket", "Hun fant"], ["Navnet. 2914 innbyggere, noen måtte kjenne ham.", "Ingen Terje Solheim på Straumneset. Ikke i telefon\u00adkatalogen, ikke på Coop."], ["Instituttet", "Det finnes ikke noe Norsk Institutt for Stedsnavn."], ["En hel setning, i anførselstegn i et søk", "Samme innlegg i fire andre lokalaviser, med andre stedsnavn."], ["Ett av de fire", "Der sto det: «Som mangeårig innbygger på [sted] har jeg …»"]], t: "Åtte minutter. Hakeparentesen var det eneste ærlige i hele innlegget." },
      `Teksten var trolig laget av en språkmodell, en **KI** som er trent på store mengder tekst og setter sammen det som er sannsynlig. Den kan skrive godt. Den vet ikke hva som er sant, og den kan lage kilder som ser helt ekte ut. Derfor holder det ikke å se nøye etter. Du må finne *opphavet*.

Se en gang til på språket. «Både komplekst og viktig», «finne en balanse», «ivaretar alle parter». Det er setninger man kan være enig i uten å ha tenkt noe. Slikt skriver mennesker også. Det er ikke et bevis på KI, men det er et godt tegn på at noen ikke har ment noe.

### Des- eller feilinformasjon?

Du har lært to ord for ting som ikke stemmer. Forskjellen ligger i hensikten:

- **Feilinformasjon** er galt, men delt i god tro. Odd trodde på skuta.
- **Desinformasjon** er laget eller spredt for å villede. Den som sendte samme innlegg under fem navn, visste at Terje Solheim ikke fantes.

Vi vet sjelden sikkert hva noen har tenkt. Skriv derfor hva du *kan* vise: «Innlegget er sendt til fem aviser under ulike navn, og instituttet det viser til, finnes ikke.» Da kan leseren trekke slutningen selv.

### Hvem velger det du ser?

Oterstraum Avis legger ut saker på nett. I desember la Selam merke til noe:`,
      { tab: [["Overskrift", "Vist", "Komm."], ["Slik behandles en navnesak, steg for steg", "214", "2"], ["Henry (71) om navnene på konvoluttene", "890", "17"], ["«En skam for bygda!»", "6100", "311"]], t: "Tre saker om det samme skiltet, og hvor mange ganger nettstedet viste dem." },
      `Den nederste var den korteste og sa minst. En **algoritme**, altså et sett med regler som velger hva hver bruker får se, hadde vist den til flest, fordi mange reagerte på den. De som reagerer sterkest, bestemmer på den måten hva de andre ser. Får du først mye av det du er enig i, kan du havne i et **ekkokammer**, der det virker som om alle mener det samme.

I avisa er det omvendt. Der finnes det en navngitt person med **redaktøransvar**. Nymo svarer for alt som står der, også for leserinnlegg, og kan bli klaget inn hvis det er galt. En algoritme kan ikke ringes.

Det betyr ikke at aviser alltid har rett. De velger også, og de tjener også penger på at du leser. Overskriften «En skam for bygda!» hadde Nymo selv laget. Den er **klikkagn**, for den lover mer enn den gir. Men når avisa tar feil, finnes det en telefon, en klageadgang og en plikt til å rette.

Hold også øye med **innholdsmarkedsføring**: en tekst som ser ut som en vanlig artikkel, men er betalt av noen som vil selge. Den skal være merket. Let etter ordet *annonse*. Det er sjelden det største ordet på siden.

### Når du bruker KI selv

Læreren din sier hva som er lov. Uansett regler gjelder tre ting. Du må selv stå for det du leverer. Du må sjekke hver opplysning et annet sted. Og du må si hva du har brukt verktøyet til. Den som lar en maskin mene noe for seg, ender som Terje Solheim: feilfri, høflig og borte.`,
      { regel: "Stopp. Hvem står bak? Hva sier uavhengige kilder? Hva er opphavet? Bestem deg så for om du vil bruke det eller dele det.", navn: "Når noe virker litt for bra" },
      { gjor: "Finn en tekst eller et bilde du nettopp har fått se i en strøm. Bruk åtte minutter på sidelengs lesing. Skriv en logg med to kolonner: *Jeg sjekket* og *Jeg fant*. Avslutt med én setning om hvor sikker du er.", navn: "Åtte minutter" }
    ], oppg: [
      { grad: 3, sp: "«Dette er delt av 12 000 mennesker, så det må være noe i det.» Hvilken argumentasjonsfeil er det, og hva har algoritmer med saken å gjøre?", svar: "Det er et flertallsargument. At mange har delt noe, viser at det vekker reaksjoner, ikke at det er sant. Algoritmer gjør feilen verre, for de viser fram det mange reagerer på. Da blir det delt enda mer, uten at noen har sjekket det." },
      { grad: 4, sp: "«Teksten er så klisjéfylt at den må være laget av KI.» Hvorfor er dette et svakt argument? Hvilke belegg ville vært sterkere?", svar: "Mennesker skriver også klisjeer, og en språkmodell kan bes om å skrive uten. Stilen kan vekke mistanke, men ikke bevise noe. Du risikerer å anklage noen for noe de ikke har gjort. Sterkere belegg er ting som kan kontrolleres: Avsenderen finnes ikke, kilden finnes ikke, eller den samme teksten står flere steder under ulike navn." },
      { grad: 5, sp: "Lag en plan for hvordan en skoleavis bør håndtere innsendte tekster i en tid der alle kan lage feilfrie innlegg på ti sekunder. Skriv fem regler, og begrunn dem.", svar: "For eksempel: 1) Vi ringer eller møter alle som skriver, for vi vil vite at det står et menneske bak. 2) Alle tall må ha en kilde vi kan åpne. 3) Den som har brukt KI, sier hvordan. 4) Vi spør alltid «Hva mener du egentlig?», og svaret skal kunne sies på én setning. 5) Vi avviser ikke noe *bare* fordi stilen er glatt. Den siste er viktig, for ellers kan de som skriver godt, eller som har lært norsk med lærebokspråk, bli urettferdig mistenkt." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Bildet på førstesiden", ferd: ["l11-sammensatte"], km: "KM14226", inn: [
      `Fotografen til avisa var Nymo selv. I januar kjørte han ut til Brødvika og kom tilbake med to bilder av det samme skiltet.`,
      { rad: [{ f: nedenfra11(), t: "Bilde 1" }, { f: ovenfra11(), t: "Bilde 2" }] },
      `«Velg», sa han.

Det var ikke lett, for bildene mente ikke det samme. Det første var tatt fra grøfta, rett opp. Det andre var tatt fra skrenten over veien.

En tekst som bruker flere uttrykksformer samtidig, heter en **sammensatt tekst**. Uttrykksformene kalles **modaliteter**: skrift, bilde, farge, lyd, bevegelse. En forside, en plakat, en kortfilm og en nettside er sammensatte tekster. Når du analyserer dem, spør du to ting: Hva gjør hver modalitet? Og hva gjør de *sammen*?

### Hvor nær, og hvorfra?

**Utsnittet** avgjør hvor mye vi får se. Her er én scene, beskåret på fire måter:`,
      { f: utsnitt11(), t: "Det er nøyaktig samme tegning. Bare rammen er flyttet." },
      `Et **totalbilde** viser hvor vi er, og kan få et menneske til å virke lite. Et **halvnært** bilde viser kroppsspråk og litt av omgivelsene. Et **nærbilde** lar oss lese ansiktet. Et **ultranært** bilde viser en detalj, så nær at vi begynner å lure på hva den betyr. I det siste bildet ser vi bare en hånd, en blyant og en hvit linje. Der er historien en annen enn i det første.

**Perspektivet** er hvor vi ser fra. Ser vi noe nedenfra (**froskeperspektiv**), virker det stort og mektig. Ser vi det ovenfra (**fugleperspektiv**), virker det lite, ensomt eller avslørt. I Bilde 1 ruver skiltet som et monument. I Bilde 2 er det noen har glemt i snøen.

### Det vi ser, og det vi tenker

Når du analyserer bilder, må du skille mellom to nivåer. **Denotasjonen** er det bildet viser helt bokstavelig: *et hvitt skilt, blå himmel, to stolper*. **Konnotasjonene** er det det får oss til å tenke på: *styrke, noe offisielt, stolthet*.

Skriv denotasjonen først. Det kjennes barnslig, men det er slik du oppdager hva konnotasjonen bygger på. Konnotasjoner er heller ikke like for alle. Et brød gir noen en følelse av hjem. For en som har stått i matkø, kan det bety noe annet.

### Når ord og bilde møtes

Et bilde kan bety mye. Teksten ved siden av peker ut hva du skal tenke. Det heter **forankring**. Prøv å sette tre ulike tekster til Bilde 2:

- *Fortsatt ingen avgjørelse.*
- *Vinteren kom tidlig i Brødvika.*
- *38 400 kroner.*

Bildet er det samme, men du ser tre forskjellige ting: en sak som er glemt, et vær og sløsing. Den som skriver bildeteksten, har mye makt.

Av og til gjør teksten noe annet. Den forteller noe bildet *ikke* viser, og bildet forteller noe teksten ikke sier. Da må du ha begge to. Det kalles **avløsning**. Tegneserier lever av det. Står det «Alt går fint» over et bilde av et hus i brann, er det avløsning, og som regel humor.

### Bilder er også kilder

Et bilde kan være ekte og likevel villede. Et utsnitt kan skjule at det sto to hundre mennesker til høyre for rammen. En bildetekst kan si at bildet er fra i går, når det er fra i fjor. Og et bilde kan være laget fra bunnen av, uten at det finnes noe foran kameraet. Derfor gjelder kildekritikken her også: Hvem tok bildet, når, og hvor sto det først?

Skal du selv bruke andres bilder, må du ha lov til det og oppgi hvem som har laget dem. At noe ligger åpent på nettet, betyr ikke at det er fritt å bruke.

### En hel analyse

I januar hang bygdelaget opp denne plakaten på Coop:`,
      { f: brodplakat11(), t: "Plakaten til Brødvika bygdelag." },
      `Selam skrev en analyse av den, mest for seg selv:`,
      { f: merk11(`[1]Plakaten viser et stort, rykende varmt brød mot en gul bakgrunn. Nederst, på et felt som ligner et trebord, står det «Ett brød. Ett navn.» med store, lyse bokstaver, og under står avsenderen. [2]Brødet er blikkfanget. Det fyller nesten hele bredden, og dampen trekker øyet oppover. [3]Varme farger og damp gir konnotasjoner til frokost, hjem og trygghet, altså patos. [4]Teksten forankrer bildet: Uten den kunne plakaten vært reklame for et bakeri. Med den blir brødet et bilde på bygda. [5]Slagordet bruker gjentakelse (anafor) og parallelle setninger, slik at «ett navn» virker like selvsagt som «ett brød». [6]Det er også et argument uten begrunnelse. At det bare er ett brød på bildet, sier ingenting om hvor mange navn et sted kan ha. [7]Plakaten er godt laget for mottakere som alt er enige. Den får dem til å kjenne at de hører sammen. En som er uenig, får ikke noe svar.`, ["**Denotasjon** først, nøyaktig og uten tolkning.", "**Blikkfang** og komposisjon.", "**Konnotasjon**, koblet til en appellform.", "**Samspillet** mellom ord og bilde. Hun viser det ved å tenke bort teksten.", "**Språklig virkemiddel**, med virkning.", "Kritisk blikk: Hva mangler?", "Vurdering ut fra **hensikt og mottaker**."], { tittel: "Ett brød. Ett navn." }), t: "En kort analyse. Rekkefølgen fra det vi ser til det vi mener kan du bruke på alle bilder." },
      { regel: "Beskriv det du ser. Finn blikkfang, utsnitt og perspektiv. Si hva det får deg til å tenke på. Forklar hva teksten gjør med bildet. Vurder om det virker på dem det er laget for.", navn: "Slik analyserer du en sammensatt tekst" },
      { f: plassplakat11(), t: "To uker senere hang denne ved siden av. Den var laget av elever på Oterstraum videregående." }
    ], oppg: [
      { grad: 2, sp: "Beskriv plakaten «Det er plass.» i tre setninger. Du får bare skrive ned det du ser, ikke hva det betyr.", svar: "For eksempel: Plakaten har mørkeblå bakgrunn. En person i rød genser sitter på venstre side av en lang benk, og resten av benken er tom. Øverst står det «Det er plass.» med store hvite bokstaver, og nederst står tre stedsnavn med mindre skrift. Ord som *ensom*, *venter* og *inkluderende* er tolkninger og hører til i neste trinn." },
      { grad: 4, sp: "Sammenlign de to plakatene. Hvordan bruker de farger, blikkfang og forankring? Hvem henvender hver av dem seg til?", svar: "Brødplakaten har varme farger, et stort motiv som fyller flaten, og et slagord som stenger: *ett* og *ett*. Elevplakaten har kalde farger, mye tomrom og en setning som åpner. Der er det tomrommet som er blikkfanget. Uten teksten kunne den handlet om ensomhet. Med «Det er plass» og tre navn blir den tomme plassen en invitasjon. Brødplakaten henvender seg til dem som hører til. Elevplakaten henvender seg til dem som er i tvil. Den kan kritiseres for det samme som brødplakaten: Den begrunner heller ikke noe." },
      { grad: 5, sp: "Du skal velge forsidebilde og bildetekst til en sak om at navnesaken har tatt lang tid. Velg mellom de to bildene, skriv en bildetekst på høyst ti ord, og begrunn valget med fagbegreper. Er valget ditt nøytralt?", svar: "Bilde 2 passer kanskje best til saken, for fugleperspektivet, totalbildet og den tomme veien gir konnotasjoner til venting og noe glemt. Bildeteksten kan være: «Skiltet i Brødvika i januar. Saken er ikke avgjort.» Valget er ikke nøytralt. Bilde 1 ville fått skiltet til å virke som noe stort og viktig. Et godt svar innser at det ikke finnes noe nøytralt bilde, men at bildeteksten kan holde seg til det som er sikkert, så leseren får gjøre resten." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Så leseren kan finne det igjen", ferd: ["s11-kilder", "s11-kildebruk"], km: "KM14227 KM14234", inn: [
      `På Oterstraum videregående hadde klassen til Ailin og Emre begynt på fagartikkelen. Temaet var fritt, og flere hadde valgt skiltet. Læreren, Hilde Bakken, ba om kildelistene først. Emres så slik ut:`,
      { f: boks11(avsn11(`Kilder:
Google
Wikipedia
Loven
Henry
https://www.lovdata.no/…
Oterstraum Avis`), { b: 420 }) },
      `«Hvilken lov?» skrev Hilde. «Hvilken Henry?»

En kildehenvisning har ett formål: Leseren skal kunne finne nøyaktig det samme som du fant. Ingen kan slå opp «Google». Det er som å svare «i en bokhylle» når noen spør hvor du har lest noe.

### To steder

Du viser til en kilde **to** steder.

**1. I teksten**, rett etter det du har hentet, kort: etternavn, årstall og sidetall når det finnes. *(Moen, 2020, s. 19)*. Står navnet alt i setningen, tar du bare med år og side: *Moen skriver at dialekten er arvet (2020, s. 19).*

**2. I kildelista**, bakerst, med alt leseren trenger. Kildene står alfabetisk etter etternavn. Har teksten ingen navngitt forfatter, bruker du navnet på organisasjonen eller tittelen.`,
      { tab: [["Kilde", "Slik kan den føres"], ["Bok", "Hansen, Tobias (2019). *Kildene våre*. Fjordforlaget."], ["Lov", "Stadnamnlova (1990). *Lov om stadnamn* (LOV-1990-05-18-11). Lovdata."], ["Rapport", "Sannhets- og forsonings\u00adkommisjonen (2023). *Sannhet og forsoning*. Dokument 19 (2022–2023). Stortinget."], ["Avisartikkel", "Brødvik, Odd (2025, 22. august). Ett sted, ett navn. *Oterstraum Avis*, s. 14."], ["Nettside", "Språkrådet (u.å.). *Kommaregler*. Hentet 14. januar 2026 fra sprakradet.no"], ["Intervju du har gjort", "Mikkola, Henry. Intervju 20. januar 2026."]], t: "Stilen er litt forskjellig fra skole til skole. Velg den læreren din har bestemt, og vær lik hele veien. *u.å.* betyr *uten år*. Hansen og avisartikkelen er funnet på, resten finnes." },
      `### Sitat, parafrase og plagiat

Når du bruker en kilde, har du to ærlige måter og én uærlig.

Et **sitat** er ordrett, i anførselstegn. Bruk det når *formuleringen* er viktig: en lov, et dikt, en tale, noe som er sagt på en måte du ikke kan forbedre.

En **parafrase** gjengir innholdet med dine egne ord. Den trenger også kilde. Bruk den når det er *opplysningen* du er ute etter. Det er det vanligste.

**Plagiat** er å levere andres ord eller tanker som dine egne. Det gjelder også når du har byttet ut noen ord, når du har oversatt fra et annet språk, og når det var et uhell.`,
      { feil: "Samiske og kvenske stedsnavn som blir brukt blant folk som bor fast på stedet, skal til vanlig brukes av det offentlige.\n\n(Uten kilde. Nesten ordrett fra loven, bare oversatt til bokmål.)", rett: "Når et samisk eller kvensk navn er i bruk der folk bor, skal det offentlige som hovedregel bruke det, også på skilt (stadnamnlova, 1990, § 11)." },
      `**Allmenn kunnskap** trenger du ikke føre kilde på: *Norge har to offisielle målformer av norsk. En uke har sju dager.* Er du i tvil om noe er allmenn kunnskap, så før kilden. Ingen har fått dårligere karakter av det.

### Når du klipper i et sitat

Et sitat skal være ordrett, men du kan korte det ned. Da viser du leseren hva du har gjort. Tre prikker i hakeparentes betyr at noe er utelatt: *«Han har indlagt sig stor fortjeneste […]. Men hans holdning i fornorskningsspørsmaalene har ikke fundet udelt tilslutning»*. Setter du inn et ord selv for at setningen skal bli forståelig, står det også i hakeparentes: *«Han [skoledirektøren] har indlagt sig stor fortjeneste»*.

Vær forsiktig med saksa. Klipper du bort alt etter «fortjeneste», har du et ordrett sitat av Anders Larsen som sier det motsatte av det han mente. Alle ordene er hans, og det er likevel ikke sant.

Lange sitater på mer enn omtrent tre linjer setter du i et eget avsnitt med innrykk og uten anførselstegn. Bruk dem sjelden. Er halve siden sitater, er det kilden som har skrevet oppgaven.

### Den riktige kilden til *ditt* spørsmål

Ingen kilde er alltid best. Problemstillingen avgjør hva du trenger:`,
      { tab: [["Du lurer på", "Da trenger du"], ["Hva sier loven om stedsnavn?", "lovteksten"], ["Hvordan opplever folk navnestriden?", "intervjuer, leserinnlegg"], ["Hvor mange har nynorsk som hovedmål?", "statistikk"], ["Hvordan påvirker skilt et språk?", "forskning"], ["Hvilke virkemidler bruker plakaten?", "plakaten selv"]], t: "Spør deg hvem som er *nærmest* svaret." },
      `Et leksikon er et godt sted å begynne, for det gir deg oversikt og ord å søke på. I kildelista bør det helst stå sammen med de kildene det førte deg til. Finner du en opplysning i en artikkel som igjen viser til en rapport, så gå til rapporten. Får du ikke tak i den, skriver du ærlig hva du har lest: *(SSB, gjengitt i Berg, 2021, s. 40)*.

Og én ting til: At to ting skjer samtidig, betyr ikke at det ene er **årsak** til det andre. Bygder med flerspråklige skilt kan ha flere festivaler. Kanskje skaper skilt festivaler, kanskje skaper festivaler skilt, og kanskje er begge deler et resultat av at mange der er opptatt av språk. En kilde som viser *sammenheng*, gir deg bare lov til å skrive sammenheng.

### Dekning: ikke si mer enn kilden

En kilde kan være god og likevel bli brukt galt. Selam hadde laget en liste over måter å bomme på:`,
      { tab: [["Kilden sier", "Teksten sier", "Hva er galt?"], ["Elever som leser mye, har ofte stort ordforråd.", "Lesing gir stort ordforråd.", "Påstår årsak. Det kan være omvendt."], ["Metoden kan hjelpe noen elever.", "Metoden hjelper elever.", "*Kan* og *noen* er borte."], ["Vi intervjuet tolv lærlinger i ett fylke.", "Norske lærlinger mener …", "Tolv er blitt alle."], ["Salget falt med to prosent.", "Salget raste.", "Verbet overdriver."]], t: "Se etter småordene. Det er der forbeholdene bor." },
      `Verbet du bruker om kilden, sier også noe. *Hevder* antyder at du tviler. *Viser* betyr at det er godtgjort. *Skriver* er nøytralt. *Innrømmer* får det til å høres ut som om noen er tatt i noe. Velg det som stemmer.

### Tre stemmer

I en god fagtekst hører leseren hele tida hvem som snakker. Det er tre stemmer: kildens påstand, din egen vurdering og det alle vet.`,
      { f: merk11(`[1]Stedsnavn blir laget av folk som bor et sted, og de overlever ofte dem som laget dem. [2]Etter loven skal samiske og kvenske navn som er i bruk på stedet, «til vanleg brukast av det offentlege», blant annet på kart og skilt (stadnamnlova, 1990, § 11). [3]Ordlyden «til vanleg» åpner for unntak, men den gjør bruken til regelen og fraværet til det som må forklares. [4]Forskriften sier det enda tydeligere: Når det finnes navn på flere språk, «skal begge eller alle namna brukast» (forskrift om skrivemåten av stadnamn, 2017, § 7). [5]Det betyr at diskusjonen i Oterstraum kan ha handlet om et spørsmål som alt var avgjort.`, ["**Allmenn kunnskap.** Trenger ingen kilde.", "**Kildens stemme**, med sitat der ordene er viktige. Sitatet er vevd inn i setningen.", "**Din stemme:** Du tolker det kilden sier.", "En ny kilde som bygger videre på den første.", "**Din slutning**, med forbehold: *kan ha*."], { tittel: "Utkast av Ailin" }), t: "Fem setninger, tre stemmer. Kilden kommer aldri alene. Noen tar imot den." },
      `Se på hva Ailin *ikke* gjør. Hun limer ikke inn et sitat og går videre. Hun innleder det, gjengir det, og sier hva det betyr for hennes problemstilling. Et sitat som bare står der, er som en gjest ingen har hilst på.

Prøv å dekke til kildehenvisningene i et avsnitt du har skrevet. Kan du fortsatt høre hvor kilden slutter og du begynner? Ord som *ifølge*, *skriver*, *viser* og *kaller* setter kilden i gang. Ord som *dette betyr*, *likevel* og *det er grunn til å spørre* gir ordet tilbake til deg. Et avsnitt som slutter med kilden, slutter som regel for tidlig.

Kilder kan også brukes sammen. Er de enige, styrker de hverandre. Er de uenige, har du noe å drøfte: *Kommunen anslår at saken tar to måneder (Pettersen, 2025), men loven krever minst to måneders høring før vedtaket kan fattes.* Slike setninger viser at du har lest kildene, og at du har lagt dem ved siden av hverandre. Her er arbeidsmåten:`,
      { eks: "Kilde (SSB, 2025): «11,1 prosent av elevene i grunnskolen har nynorsk som hovedmål.» Problemstilling: *Hvorfor blir nynorsk sett på som uvanlig i nord?* Bruk kilden i to–tre setninger.", los: ["*Hva sier kilden?* En andel i hele landet. Den sier ingenting om nord, og ingenting om hvorfor.", "*Innled og gjengi:* «På landsbasis har 11,1 prosent av elevene i grunnskolen nynorsk som hovedmål (SSB, 2025).»", "*Si hva den betyr for deg, uten å overdrive:* «Tallet viser at de fleste elever sjelden møter nynorsk utenfor timen, og det kan være en grunn til at den oppleves som fremmed.»", "*Si hva som mangler:* «Hvordan det er i nord, sier statistikken ikke. Det trenger jeg en annen kilde til.»"] },
      { regel: "Innled kilden, gjengi den så sterkt som den er, og si hva den betyr for deg. Kort henvisning i teksten, full i lista. Leseren skal finne det samme som du.", navn: "Kildebruk" },
      { gjor: "Finn tre kilder til saken i mappa di: én lov, rapport eller statistikk, én tekst fra en avis og ett menneske du kan spørre. Før dem i en kildeliste. Skriv så et avsnitt på fem setninger der alle tre stemmene er med, og merk dem.", navn: "Til mappa" }
    ], oppg: [
      { grad: 2, sp: "Sett kildene i riktig rekkefølge og før dem riktig: *Moen, Siri. Dialekt og identitet, Kvistforlaget, 2020* · *Amina Berg: Språk i endring (Fjordforlaget 2021)*", svar: "Berg, Amina (2021). *Språk i endring*. Fjordforlaget. Deretter: Moen, Siri (2020). *Dialekt og identitet*. Kvistforlaget." },
      { grad: 3, sp: "Kilden er: «Tre av fem spurte i vår klasse mener at skiltet bør ha tre navn.» Skriv én gjengivelse som har dekning, og én som ikke har det. Forklar forskjellen.", svar: "Dekning: *I én klasse ved Oterstraum videregående mente tre av fem at skiltet bør ha tre navn.* Uten dekning: *Et klart flertall av de unge i Oterstraum vil ha tre navn.* Den siste gjør én klasse til alle unge i kommunen. Hvem som ble spurt og hvor mange, må være med." },
      { grad: 4, sp: "Skriv om til en tekst der leseren hører hvem som mener hva: *Nynorsk er på vei ned. Det er synd. Andelen var 17,7 prosent i 1992 og 11,1 prosent i 2025.* (Kilden er SSB, 2025.)", svar: "For eksempel: *Andelen elever i grunnskolen med nynorsk som hovedmål var 17,7 prosent i 1992 og 11,1 prosent i 2025 (SSB, 2025). Nedgangen er tydelig, og jeg mener den er grunn til bekymring, for et skriftspråk lever av å bli brukt.* Tallene er kildens. Vurderingen har fått et *jeg mener* og en begrunnelse." },
      { grad: 5, sp: "Emre skriver: «Henry Mikkola innrømmer at stedet ble kalt Leipälahti hjemme hos ham, noe som beviser at navnet er i bruk.» Finn to problemer med kildebruken, og skriv setningen om.", svar: "1) *Innrømmer* passer ikke. Han har fortalt det med stolthet siden 1987. *Forteller* eller *skriver* er riktigere. 2) *Beviser* er for sterkt. Ett menneske som brukte navnet hjemme, er et eksempel på bruk, men ikke bevis for at det er i bruk blant folk på stedet i dag. *Henry Mikkola forteller at stedet ble kalt Leipälahti hjemme hos ham (intervju, 20. januar 2026). Det tyder på at navnet har vært i daglig bruk, men flere bør spørres.*" }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Test deg selv: feil spørsmål", km: "KM14227 KM14226 KM14224", inn: [
      `Onsdag 14. januar hadde Selam et vindu på to timer mellom korrektur og trykk. Hun åpnet Lovdata og gjorde det Nils Eriksen hadde bedt om i oktober. Hun leste loven.

Det gikk fort, for stadnamnlova er kort. En lov er en egen sjanger, og den leses på en egen måte. Først står det gjerne hva loven er til for, og hva ordene i den betyr. Så kommer paragrafene, én sak i hver. De små ordene er de viktigste: *Skal* er en plikt. *Kan* er en mulighet. *Til vanleg* er en hovedregel som det finnes unntak fra. Detaljene står ofte ikke i loven, men i en **forskrift** som hører til. Hun skrev av to setninger:

> «Samiske og kvenske stadnamn som blir nytta blant folk som bur fast på eller har næringsmessig tilknyting til staden, skal til vanleg brukast av det offentlege t.d. på kart, skilt, i register saman med eventuelt norsk namn.» (§ 11)

> «… skal begge eller alle namna brukast» (forskriften, § 7)

Hun leste dem fire ganger. Så gikk hun til veggen der den gamle førstesiden hang. Hun hadde vært stolt av den i august. Nå leste hun sitt eget spørsmål som om en annen hadde skrevet det: *Ja eller nei til tre navn?*

### Hva er det egentlig som skal avgjøres?

Prøv å svare før du leser videre. Hvis navnene er i bruk, hva kan kommunen da bestemme? Hva kan den ikke bestemme?

Kommunen kan ikke fritt si ja eller nei. Er navnene i bruk blant folk på stedet, *skal* de som hovedregel brukes. Det som må avgjøres, er om de er i bruk, hvordan de skal skrives, og i hvilken rekkefølge de skal stå. Rekkefølgen bestemmer kommunen selv, og den skal ta hensyn til hvordan språkene blir brukt på stedet. I kommuner som ligger i forvaltningsområdet for samiske språk, er den alt bestemt: samisk, norsk, kvensk. Oterstraum ligger ikke der.

Avisa hadde altså bedt en hel bygd krangle i fem måneder om noe som ikke var et spørsmål.

Hun ringte Nils Eriksen. «Jeg lurte på når dere ville ringe», sa han. Han var ikke skadefro. Han forklarte at det fantes unntak, for eksempel når det av praktiske grunner er særlig vanskelig å få plass til alle navnene, og at saken måtte på høring først. Han hadde det i hodet ennå, etter nitten år som lensmann og elleve som pensjonist.

### Slik kan du tenke

Oppgavene under blander kildekritikk, bilder og kildebruk. Spør deg alltid først: *Hva blir jeg bedt om å finne ut, og hvilken kilde er nærmest svaret?* Skal du vite hva loven sier, er loven kilden, ikke hva noen skriver om loven. Skal du vite hva folk *mener* om loven, er det omvendt.

Når du leser om en sak som pågår, er det også lurt å skrive ned *datoen*. Lover blir endret, tall blir foreldet, og det som var riktig i januar, kan være galt i juni. Denne boka gjengir reglene slik de var i desember 2026. Skal du bruke dem i en fagartikkel, må du slå dem opp på nytt.

Merk også hvem som visste det hele tida. Innlegget fra en sint pensjonist var den beste kilden avisa hadde fått, og de hadde vært stolte av å trykke det. Ingen hadde tenkt på det som en *kilde*, for det var skrevet av en som var irritert.

### Avgjørelsen

Nymo så på utkastet lenge. «Må det stå på *førstesiden*?»

«Spørsmålet sto på førstesiden», sa Selam.`,
      { f: boks11(`<b style="font-size:1.25em;display:block;margin-bottom:.4em">Vi stilte feil spørsmål</b>` + avsn11(`22. august spurte vi om du ville si ja eller nei til tre navn på skiltet i Brødvika. Det var ikke et riktig spørsmål. Er de samiske og kvenske navnene i bruk på stedet, skal de som hovedregel stå på skiltet. Det sier stadnamnlova.

Det som ikke er avgjort, er dette: Hvordan skal navnene skrives, og i hvilken rekkefølge skal de stå? Det skal kommunestyret ta stilling til før sommeren.

Vi burde ha lest loven før vi spurte deg. Nils Eriksen sa det i oktober. Vi beklager.

Selam Habte, som skrev spørsmålet, og Roald Nymo, som trykte det`), { b: 560 }), t: "Førstesiden fredag 16. januar." },
      `Det kom færre innlegg den uka enn noen gang. Så begynte de å komme igjen, og de var annerledes. Folk skrev ikke lenger ja og nei. De skrev om hvem som brukte navnene, og når.

Innlegget fra Terje Solheim ble ikke trykt. «Men alt skal i en skuff», sa Selam, og Magnhild nikket. Så de svarte: «Vi vil gjerne trykke innlegget ditt når vi har snakket med deg. Ring oss på dette nummeret.» Det ringte aldri.`
    ], oppg: [
      { grad: 1, sp: "Finn to primærkilder og én sekundærkilde i dette kapitlet. Si hva hver av dem er en kilde *til*.", svar: "Primærkilder: folketellingen fra 1865 (hva stedet ble kalt i offentlige papirer det året) og stadnamnlova (hva loven sier). Sekundærkilde: heftet fra 1974 (om hva som skjedde i 1809)." },
      { grad: 2, sp: "Rettelsen har et svar på «hvem gjorde feilen». Hvordan er det formulert, og hva gjør det med etosen til avisa?", svar: "«Vi burde ha lest loven før vi spurte deg», og underskriften «som skrev spørsmålet» og «som trykte det». De tar ansvar med aktive verb og fullt navn, og de gir Nils Eriksen æren for å ha sagt det først. Det svekker inntrykket av at avisa alltid vet best, men styrker tilliten." },
      { grad: 3, sp: "Bruk TONE på innlegget til Terje Solheim. Ett svar på hver bokstav.", svar: "**T:** Avsenderen finnes ikke, og kan derfor ikke stå for noe. **O:** Vi vet ikke hva han vil, og det er i seg selv et problem. **N:** Tallet 73 prosent kommer fra et institutt som ikke finnes. **E:** Innlegget svarer ikke på noe. Selv om alt annet hadde vært i orden, ville det ikke hjulpet leseren." },
      { grad: 4, sp: "Selam siterer loven ordrett, men skriver den om i rettelsen. Hvorfor gjør hun begge deler? Har omskrivningen dekning?", svar: "Ordlyden trenger hun for å være sikker på hva som står der, og i en fagartikkel ville den vært riktig å sitere. Leserne på førstesiden trenger å forstå den raskt, og da er en parafrase bedre. Den har dekning: *til vanleg* er blitt *som hovedregel*, og vilkåret om at navnene må være *i bruk på stedet*, er med. Hadde hun skrevet «loven krever tre navn», ville hun overdrevet." },
      { grad: 5, sp: "Var de fem månedene med debatt bortkastet, siden spørsmålet var feil? Drøft på 150–200 ord, med minst én innvending mot ditt eget syn.", svar: "Her finnes det gode svar begge veier. *Ja, delvis:* Folk ble bedt om å være for eller imot noe de ikke skulle bestemme, noen ble hardt rammet av tonen, og de som visste bedre, ble ikke hørt. *Nei:* Mange fikk høre historier de ikke kjente, som talen til Henry, og bygda er nå klar til å snakke om rekkefølge og skrivemåte. Et modent svar skiller mellom *debatten* og *spørsmålet*: Samtalen hadde verdi, men den ville vært bedre og mindre sår med et riktig spørsmål. En innvending mot det igjen er at ingen kanskje ville ha møtt opp til et folkemøte om rekkefølgen på et skilt." }
    ] }
  ],
  sam: ["Følg en påstand bakover til den eldste kilden, og si hvor sikker du er.", "TONE: troverdighet, objektivitet, nøyaktighet, egnethet. Spørsmålet ditt avgjør om kilden er god.", "Les sidelengs. Gå ut av teksten og se hva andre vet om den.", "Et bilde har denotasjon og konnotasjoner. Teksten forankrer eller avløser det.", "Kort henvisning i teksten, full oppføring i kildelista. Parafraser trenger også kilde.", "Si aldri mer enn kilden gjør. Småordene er viktige."],
  samf: under11(logg11(6), kjede11("Fra påstand til kilde", [["Påstand", "hvem sier|det?", ROD11], ["Spor", "hvor har de|det fra?", OKER11], ["Opphav", "hva er eldst|og nærmest?", BLA11], ["Dekning", "hva kan jeg|si sikkert?", GRO11]])) }]];
}
