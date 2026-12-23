/* Naturfag 7, kapittel 7: gjennomslaget 10. desember 2026 (lufta snur 07.26 og 13.39, salven går kl. 12.00). Kameraet viser grotta, modellen blir prøvd mot det de ser, og valget om sprekken blir tatt.
   Så en egen undersøkelse fra start til slutt, og repetisjon av alle målene etter 7. trinn. */
{
const { S, ROD, UT, INN, BERG, LYSB, MORKB, LAMPE, MARMOR, SJO, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, kast, TV, DAGER, kl, datonavn, snur, doegn, vindpunkt, sprekkside, tavla, LOGG, snitt, langs, hjelm, flytkort, diagram } = BOKER["natur-7"].v;

/* Det kameraet ser */
const kamera = () => fig(660, 400, R(0, 0, 660, 400, "#15182b", 8, 0) + P("M40 400C20 300 30 180 90 110C150 46 260 24 360 30C480 36 580 80 614 170C644 250 640 330 630 400Z", "#5b5a78", 0) + P("M80 400C64 300 74 206 124 142C176 80 270 58 356 62C460 66 546 108 576 186C600 250 596 330 590 400Z", "#a9a5bd", 0) + P("M80 400C64 300 74 206 124 142C176 80 270 58 356 62C460 66 546 108 576 186C600 250 596 330 590 400Z", "url(#lys7g)", 0) + `<defs><radialGradient id="lys7g" cx="50%" cy="42%" r="62%"><stop offset="0" stop-color="#fff7df" stop-opacity=".85"/><stop offset="1" stop-color="#1b1d33" stop-opacity=".55"/></radialGradient></defs>` + [[190, 92, 46], [232, 74, 70], [286, 66, 38], [398, 66, 58], [452, 78, 34]].map(([x, y, l]) => P(`M${x - 11} ${y}Q${x - 3} ${y + l * .5} ${x} ${y + l}Q${x + 3} ${y + l * .5} ${x + 11} ${y - 2}Z`, "#efe9f5", 2.4)).join("") + P("M78 236C180 228 300 240 420 232C500 228 560 236 596 230V262C500 268 300 262 78 270Z", "#6b5f57", 0, S, 'opacity=".55"') + P("M72 304C200 296 460 298 600 302V400H80Z", SJO, 3) + strek("M150 330H250M300 350H430M470 326H550M200 372H300", "#fff", 3, 'opacity=".6"') + P("M470 226C500 214 560 212 592 222V240H470Z", "#8d889f", 3) + P("M488 219C480 204 490 192 508 191C522 190 530 196 540 201C554 203 570 206 578 212C580 217 576 220 568 220C548 222 520 226 502 225C496 224 491 223 488 219Z", "#f7f0de", 2.6) + E(535, 208, 9, 6.4, S, 0) + strek("M552 221L555 227L558 221M561 221L565 230L568 220M520 225C534 230 552 230 566 224", S, 2.2) + [["dryppstein", 316, 124, 262, 116], ["så høyt når vannet", 222, 224, 0, 0], ["saltvann", 356, 338, 0, 0]].map(([t, x, y]) => TX(x, y, t, { s: 21, f: "#fff", halo: "#23253d" })).join("") + TX(532, 180, "hva er dette?", { s: 20, f: "#fff", halo: "#23253d" }) + pil(626, 262, 626, 234, "#fff", 3) + pil(626, 268, 626, 300, "#fff", 3) + TX(612, 288, "3 m", { s: 20, f: "#fff", a: "end", halo: "#23253d" }) + R(0, 0, 660, 400, "none", 8, 2.6), "Inni grotta: en stor hall med dryppstein i taket og en innsjø i bunnen. Et mørkt bånd på veggen viser hvor høyt vannet når. På ei hylle ligger en hodeskalle", 600);
/* Hullet mellom de to tunnelene */
const moete = () => { const arm = (snu, f, h) => `<g transform="translate(330 176) scale(${snu} 1)">` + P("M-250 -26L-92 -22V24L-250 34Z", f, 3) + strek("M-206 -24V32M-150 -23V28", "#fff2a8", 11) + R(-98, -25, 18, 52, S, 4, 0) + P("M-82 -20C-60 -26 -30 -24 -8 -18C8 -14 18 -8 18 0C18 10 4 18 -10 18C-34 22 -60 24 -82 20Z", h, 3) + "</g>"; return fig(660, 340, R(0, 0, 660, 340, "#cfd6e4", 8, 0) + R(0, 0, 660, 340, "#f8e3a6", 8, 0) + P("M0 0H660V340H0Z", BERG, 0) + P("M182 176C176 116 214 78 262 70C300 46 372 44 410 72C456 84 486 122 480 178C484 236 450 276 400 286C350 304 286 302 246 282C200 268 178 226 182 176Z", "#ffe9ae", 4) + P("M182 176C176 116 214 78 262 70L250 92C216 104 198 136 204 178C200 224 220 254 262 270L246 282C200 268 178 226 182 176Z", "#7d7796", 2.4) + strek("M60 60L110 96L96 140M580 50L548 100L586 150M70 290L130 250M600 300L540 262M320 20L338 44", "#8a86a3", 3) + arm(1, "#e0862f", "#f0c987") + arm(-1, "#3f86d9", "#e2b77c") + strek("M318 160C326 156 338 158 344 166M316 176C326 172 338 174 344 180", S, 2.6) + TX(92, 324, "sør: Skorvdal", { s: 21, f: "#fff" }) + TX(566, 324, "nord: Nordbotn", { s: 21, f: "#fff" }) + R(0, 0, 660, 340, "none", 8, 2.6), "Et hull i fjellveggen. Gjennom hullet møtes to hender i arbeidshansker, en fra Skorvdal og en fra Nordbotn", 600); };
/* Rapporten på én side */
const rapport = () => fig(560, 420, R(0, 0, 560, 420, "#fffdf7", 6, 0) + TX(28, 44, "Når blåser det mest fra sprekken?", { s: 26, a: "start" }) + strek("M28 58H420", ROD, 3) + [["Spørsmål", "Blåser det sterkere når forskjellen\npå flo og fjære er større?"], ["Hypotese", "Ja, for da flytter det seg mer vann."], ["Endret", "forskjellen på flo og fjære (havet gjør det)"], ["Målte", "høyeste vindfart hver dag, 11 dager"], ["Likt", "samme måler, samme sted"]].map(([a, b], i) => TX(28, 92 + i * 34 + (i ? 20 : 0), a, { s: 18, a: "start", f: "#7c1d14" }) + TX(132, 92 + i * 34 + (i ? 20 : 0), b, { s: 18, a: "start", v: 500 })).join("") + strek("M60 384V288M60 384H290", S, 3) + [[78, 306], [98, 296], [118, 300], [138, 310], [158, 322], [178, 334], [198, 350], [218, 364], [238, 362], [258, 350], [278, 336]].map(([x, y]) => C(x, y, 5, UT, 2)).join("") + TX(174, 408, "dager i oktober", { s: 16 }) + TX(318, 306, "Konklusjon", { s: 18, a: "start", f: "#7c1d14" }) + TX(318, 330, "Ja, i disse elleve\ndagene. Vi vet ikke\nom det gjelder om\nvinteren.", { s: 18, a: "start", v: 500 }) + R(0, 0, 560, 420, "none", 6, 2.6), "En rapport på én side med spørsmål, hypotese, hva som ble endret, målt og holdt likt, en graf med elleve punkter og en konklusjon", 500);

BOKER["natur-7"].mer = [...(BOKER["natur-7"].mer || []), () => [

/* ==================== 7 GJENNOMSLAG ==================== */
{ navn: "Gjennomslag", f: moete(),
  laer: ["bruke observasjoner til å prøve om en modell holder", "ta et valg der ikke alle kan få det som de vil", "gjennomføre en hel undersøkelse på egen hånd og legge den fram", "vise at du kan det du skal kunne i naturfag etter 7. trinn"],
  inn: [`Den 10. september regnet klassen ut at tunnelen ville bli hel om 13 uker. De skrev **10. desember** på et ark og hengte det i brakka.

Nå er det 10. desember. Klokka er snart tolv. Det er fire meter fjell igjen, og på den andre siden står arbeiderne fra Nordbotn. Alle lytter. Ennå er det helt stille.

Berit har rommet fullt av folk, hjelmer og kakao. Men først har klassen noe annet å se.`],
  del: [
  { navn: "Rommet i fjellet", km: "KM13833 KM13834 KM13835 KM13837 KM13840", inn: [
    `Varselet for 26. november holdt. Etter det fikk Runa lov til noe hun lenge hadde ønsket: et borehull på åtte centimeter, fra tunnelen og innover der gangen måtte være. Etter 14 meter falt boret plutselig framover. Det var ikke mer stein.

De senket et kamera med lys inn i mørket. Bildet er grått og kornete. Så stiller det seg skarpt.`,
    { f: kamera(), stor: true, t: "Det første bildet. Ingen har sett dette før." },
    `Det blir ikke et ord i brakka. Så sier Teodor, veldig lavt: «Hei, fjell.»

### Hva sa modellen?

En god modell sier fra hva du *bør* se. Nadia hadde skrevet det ned på forhånd, så ingen kunne jukse etterpå:`,
    { tab: [["Hvis vi har rett …", "Det de fant", "Stemmer?"], ["… er vannet salt.", "3,3 % salt, som fjorden", "ja"], ["… er det et merke etter høyvann, omtrent 3 m over lavvann.", "Mørkt bånd på veggen, 3 m høyt", "ja"], ["… er vannflata omtrent 345 m².", "Måling med laser: 290 m²", "nei"]] },
    { eks: "Vannflata er 290 m², ikke 345. Hva betyr det?", los: ["**Regn ut pusten:** 290 m² · 2,9 m = 841 m³", "**Sammenlign:** Vindmåleren sa omtrent 1000 m³. Det mangler omtrent 160 m³.", "**Mulighet 1:** Målingen av vind er litt feil. Fart på 1,3 m/s er et gjennomsnitt, og åpningen er ujevn.", "**Mulighet 2:** Det finnes *mer vann* som kameraet ikke ser. 160 : 2,9 = omtrent 55 m². Kanskje et rom til?", "**Neste steg:** Velg den undersøkelsen som skiller mulighetene fra hverandre."] },
    `Iben smiler så bredt at det synes bakfra. «Så modellen tok feil,» sier hun, «og derfor vet vi hvor vi skal lete.»

### Hodeskallen

På ei hylle over høyvannsmerket ligger det noe hvitt. En forsker fra museet studerer bildet lenge. «Det kan være en sel,» sier hun. «Hvor gammel vet jeg ikke. Kanskje hundre år. Kanskje mange tusen.»

Hun sier ikke mer enn hun har belegg for. Først må den hentes, måles og **dateres**. Ingen skal røre den før det.`,
    { visste: "Det har hendt på ordentlig. I Kjøpsvik i Nordland dukket det opp en grotte da det ble sprengt en tunnel på 1990-tallet. Mange år seinere gravde forskere i den og fant rester av 46 grupper av dyr som levde der for omtrent **75 000 år siden**: isbjørn, hvalross, grønlandshval og små lemen som ikke finnes i Norge lenger. Resultatet ble publisert i 2025. Grotta heter Arne Qvamgrotta." },
    `### Hva skjer med sprekken?

Berit holdt løftet sitt. Alle som ble berørt, fikk si hva de mente. Tre forslag lå på bordet:`,
    { tab: [["Forslag", "For", "Imot"], ["Tette igjen", "Billig og ferdig", "Vi mister kunnskapen, og trykket kan finne en ny vei"], ["Stålluke med rør så fjellet kan puste", "Trygt, kan åpnes og gjøres om", "Må passes på i mange år"], ["Åpne grotta for besøk", "Mange får se den, jobber til bygda", "Slitasje på noe som ikke kan lages på nytt"]] },
    `De valgte luka, enstemmig unntatt én. Eieren av campingplassen hadde håpet på besøk, og sa det tydelig. Avtalen ble at spørsmålet tas opp igjen når hallen er undersøkt.

Utenpå røret kommer det et skilt. Máret og familien hennes har sagt ja til teksten: **Bieggaráigi. Vindhullet.** Og under: *Når vannet stiger i fjorden, puster fjellet ut.*

### Klokka tolv

Hornet går tre ganger. Så kjenner de det i føttene før de hører det.

Da støvet er spylt og sugd bort, og Hanne har målt lufta, går Dawit fram. Det er et hull i enden av tunnelen. Gjennom hullet stikker det en hånd med arbeidshanske. Han tar den.

Tunnelen fra sør og tunnelen fra nord møttes med et avvik på fire centimeter.`,
    { tenk: "Etter gjennomslaget begynner det å blåse i *hele* tunnelen, fra den ene enden til den andre. Dette trekket følger ikke månen. Hva kan det være?", svar: "Nå er tunnelen åpen i begge ender. Er lufttrykket eller temperaturen ulik i Skorvdal og på Nordbotn, strømmer lufta gjennom. Det var forklaring B og C på tavla. De var gale for sprekken, men riktige for tunnelen!" },
    LOGG(9, "**Siste side.** Torsdag 10. desember, dagen etter nymåne.\n\nUt fra 07.26. Inn fra 13.39.\n\n*Iben:* Klokka 13.39 sto vi der alle sammen, også de fra Nordbotn. Berit slo av viftene. Båndet hang rett ned et lite øyeblikk. Så la det seg inn mot berget.\n\nDet var ingen som sa noe. Det var bare fjellet som trakk pusten.", tavla(4, ["går også når de står", "jevnt 4,2 grader", "snur uansett vær", "vanlig luft"], "Tidevannet i ei grotte"))
  ], oppg: [
    { grad: 1, sp: "Hvilke to av varslene til Nadia stemte? Hvilket stemte ikke?", linjer: 2, svar: "At vannet er salt, og at det er et merke omtrent 3 m høyt. Størrelsen på vannflata stemte ikke." },
    { grad: 2, sp: "Er dette en observasjon eller en slutning?\n\na) Det ligger noe hvitt på hylla.\n\nb) Det er en sel.\n\nc) Båndet på veggen er 3 meter høyt.\n\nd) Vannet når opp dit ved flo.", svar: "a) observasjon b) slutning c) observasjon d) slutning" },
    { grad: 3, sp: "Hvorfor var det lurt av Nadia å skrive ned hva modellen sa, *før* de så inn?", linjer: 3, svar: "Da kan man ikke endre modellen etterpå så den passer med det man fant. Det blir en ærlig prøve." },
    { grad: 4, sp: "Hva ville du valgt å gjøre med sprekken? Begrunn med to grunner, og svar på det beste argumentet mot deg.", linjer: 6, svar: "Et godt svar velger ett forslag, bruker fakta fra teksten (for eksempel at det kan gjøres om, eller at grotta er sårbar), og tar et motargument på alvor." },
    { grad: 5, sp: "Gå tilbake til tavla. Skriv én setning om hver av A, B, C og D som forteller *hvordan* den ble motbevist. Hva er forskjellen på å motbevise en forklaring og å bevise en?", linjer: 8, svar: "A: Vinden kom også da viftene sto. B: Lufta var like kald hele tida, og ute var det jevnt, men den snudde likevel. C: Trykket falt i tre døgn, men lufta snudde som før. D: Mengden luft var for stor, og lufta hadde ikke mer karbondioksid enn vanlig. Én måling som ikke stemmer, kan være nok til å motbevise. Å vise at noe er riktig krever at det holder igjen og igjen, og selv da kan det komme noe nytt." }
  ] },

  { navn: "Din egen gåte", km: "KM13833 KM13834", inn: [
    `Klasse 7B brukte tre måneder, en strimmel plast og et kamera. Resten var nysgjerrighet og tålmodighet. Nå er det din tur. Velg noe *du* lurer på, og gå hele veien.

### Åtte steg

1. **Finn et spørsmål.** Det må kunne besvares ved å måle eller telle. «Er musikk bra?» går ikke. «Løser vi flere gangestykker på fem minutter med musikk enn uten?» går.
2. **Finn ut hva andre vet.** Bruk minst to kilder. Hvem står bak, når er det skrevet, og stemmer de med hverandre?
3. **Skriv en hypotese** med *fordi*.
4. **Planlegg.** *Én* ting endrer du. Én ting måler du. Resten holder du likt.
5. **Tenk sikkerhet.** Hva kan gå galt? Må en voksen være med? Trenger du lov?
6. **Mål flere ganger.** Skriv alt, også det som virker rart.
7. **Vis tallene** i en tabell og et diagram. Hva kan være feilkilder?
8. **Svar, og si hva du ikke vet.** Svaret er like verdifullt om hypotesen din var feil.`,
    { f: rapport(), t: "Nadias rapport om målingene fra oktober. Hun skrev den i november, og hele undersøkelsen får plass på én side." },
    { eks: "Gjør om «Er kaldt vann best for snittblomster?» til en undersøkelse.", los: ["**Hva betyr «best»?** Velg noe du kan måle: hvor mange dager det går før det første kronbladet faller.", "**Endre:** temperaturen på vannet, 5 °C og 20 °C", "**Holde likt:** samme slag blomst, like gamle, samme vase, like mye vann, samme sted. Vannet byttes hver dag.", "**Gjenta:** Fem blomster i hver gruppe. Én blomst kan være uheldig.", "**Hypotese:** «Blomstene i kaldt vann varer lengst, *fordi* bakteriene i vannet vokser saktere når det er kaldt.»"] },
    { tab: [["Tema", "Spørsmål du kan låne"], ["Stoffer", "Hvilket pålegg gir det fetteste merket på papir?"], ["Teknologi", "Hvilken form på papirpropellen gir mest snurr?"], ["Liv", "Kommer det flere fugler til matbrettet morgen eller kveld?"], ["Jord og himmel", "Hvor mye flytter skyggen av flaggstanga seg på en time?"], ["Kroppen", "Husker vi flere ord når vi har beveget oss først?"]], t: "Eller best av alt: noe ingen har foreslått." },
    `### Når noen leter etter feil

Før en forsker får resultatet sitt på trykk, må andre forskere lese det og lete etter svakheter. Det kalles **fagfellevurdering**. Det er ikke uvennlig. Det er en gave, for det er mye bedre at en venn finner feilen, enn at en bro gjør det.

Bytt rapport med en i klassen. Gi *to* ting du vil berømme, og *ett* spørsmål. For eksempel: «Hvordan vet du at det ikke var lyset?»`,
    { gjor: "**Du trenger:** det du selv finner ut at du trenger.\n\n1. Følg de åtte stegene.\n2. Skriv en rapport på én side. Bruk Nadias som mønster.\n3. Bytt med en fagfelle, og gjør én forbedring.\n4. Legg den fram på tre minutter. Hold deg til det viktigste: Hva lurte du på, hva gjorde du, hva fant du, og hva er du usikker på?\n\n**Husk:** Ingen forsøk med mennesker eller dyr som gjør vondt, skremmer eller gjør noen flau. Alle som er med, skal ha sagt ja. Åpen ild, nettstrøm og ukjente kjemikalier er bare med en voksen.", navn: "Undersøkelse: den er din" }
  ], oppg: [
    { grad: 1, sp: "Hvilket spørsmål kan du besvare med en undersøkelse?\n\na) Er blått finere enn rødt?\n\nb) Smelter en isbit fortere i saltvann enn i ferskvann?\n\nc) Er katter snillere enn hunder?", svar: "b" },
    { grad: 2, sp: "Du vil finne ut om papirfly med lange vinger flyr lengst. Hva endrer du, hva måler du, og hvilke tre ting holder du like?", linjer: 4, svar: "Endrer: lengden på vingene. Måler: hvor langt flyet går. Likt: papiret, stedet, hvem som kaster og hvor høyt det blir kastet fra." },
    { grad: 3, sp: "To målinger er 12 cm og 13 cm. Den tredje er 31 cm. Hva gjør du? Velg, og forklar.\n\na) stryker 31\n\nb) skriver 31, undersøker hva som skjedde, og måler flere ganger\n\nc) regner gjennomsnittet og er ferdig", linjer: 3, svar: "b. En rar måling kan være en feil, men den kan også vise noe viktig. Man skal aldri stryke den uten å si fra." },
    { grad: 4, sp: "Finn minst tre svakheter: «Jeg ga planten min Cola og vennen min ga sin vann. Etter to dager var min finest. Cola er best for planter.»", linjer: 5, svar: "Bare én plante i hver gruppe, ulike steder og personer, for kort tid, «finest» er ikke målt, og de visste hvilken som fikk hva. Konklusjonen gjelder heller ikke alle planter." },
    { grad: 5, sp: "Lag en full plan for en undersøkelse om noe du lurer på. Ta med spørsmål, hypotese, variabler, antall målinger, sikkerhet og to mulige feilkilder.", linjer: 9, svar: "Et godt svar kan følges av en annen person uten å spørre deg om noe. Det endrer bare én ting, gjentar målingene og sier hva som kan bli feil." }
  ] },

  { navn: "Klar for ungdomsskolen?", km: "KM13833 KM13834 KM13835 KM13836 KM13837 KM13838 KM13839 KM13840 KM13841 KM13842 KM13843 KM13844 KM13845 KM13846 KM13847 KM13848 KM13849 KM13850 KM13851 KM13852 KM13853", inn: [
    `Sola er borte fra Skorvdal nå, og kommer ikke tilbake før i januar. I brakka tar Sivert ned tavla. Noen har skrevet nederst på den, med liten skrift: *Hva er det vi ikke har spurt om ennå?*

Etter jul begynner siste halvår på barneskolen. Tabellen viser det viktigste du skal kunne i naturfag når du går videre. Les gjennom, og sett strek under det du er usikker på.`,
    { tab: [["Kan du …", "Les mer i"], ["planlegge en undersøkelse, finne feilkilder og bruke modeller?", "1A, 1B, 1C, 7B"], ["forklare hvordan kunnskap blir til og endres?", "1D, 4E, 7A"], ["forklare faser, partikler og kjemiske reaksjoner?", "2A, 2B, 2C"], ["kjenne faremerkene og bruke stoffer trygt?", "2D"], ["forklare elektriske og magnetiske krefter og lage noe som styrer seg selv?", "3A, 3C, 3D"], ["lage et produkt for andre og veie et dilemma?", "3B, 3E"], ["sortere livet og bruke et næringsnett?", "4A, 4B"], ["ta vare på mangfoldet, hjemme og i nord?", "4C, 4D, 4E"], ["forklare platene, bergartene og landet vårt?", "5A, 5B, 5C"], ["forklare døgn, måneder, årstider og hvorfor det er liv her?", "5D, 5E"], ["forklare organsystemene, puberteten og grensene dine?", "6A, 6B, 6C, 6D"]] },
    { f: flytkort([["det du kan nå", "#cfe3f3"], ["8. trinn:\natomene og\nstoffene", "#f3d08c"], ["9. trinn:\nstrøm, arv og\nevolusjon", "#c9b1e4"], ["10. trinn:\nklima og\nimmunforsvar", "#bfe0b0"]], { h: 92, s: 18, alt: "Fra det du kan nå til 8. trinn med atomene, 9. trinn med strøm, arv og evolusjon og 10. trinn med klima og immunforsvar" }), t: "Noe av det som venter. Alt bygger på det du kan nå." },
    `### Øv på en lur måte

Mange leser samme side om og om igjen når de skal lære noe. Det *kjennes* bra, men forskere som har undersøkt hukommelse, har funnet noe som virker bedre:

- **Hent det fram.** Lukk boka, og si høyt hva du husker. Det er strevsomt, og det er nettopp derfor det virker.
- **Spre øvingen.** Fire ganger ti minutter på fire dager er bedre enn førti minutter på én kveld.
- **Forklar for noen.** Du oppdager hullene når du må si det med egne ord. En hund er også et godt publikum.
- **Tegn.** En pil, en krets eller et tverrsnitt viser om du har skjønt sammenhengen.

Du kan til og med undersøke det selv: Lær ti ord på hver måte, og test deg etter en uke.

Oppgavene som kommer, er hentet fra hele boka. Gjør dem uten å bla først. Får du ikke til en, er det ikke et nederlag. Da vet du hvor du skal lese.`,
    { eks: "Slik svarer du på en oppgave der du skal *forklare*. Oppgaven er: «Hvorfor blir det dugg på et kaldt glass?»", los: ["**Si hva som skjer:** «Det kommer små vanndråper på utsiden av glasset.»", "**Si hvorfor, med fagord:** «Lufta har vanndamp i seg. Når den treffer det kalde glasset, mister partiklene fart, og dampen kondenserer til vann.»", "**Knytt det til noe kjent:** «Det samme skjer på brillene når du kommer inn om vinteren.»", "**Sjekk:** Har du bare gjentatt spørsmålet med andre ord, mangler du *hvorfor*."] }
  ], oppg: [
    { grad: 1, sp: "Hva heter det?\n\na) fra væske til gass\n\nb) dyr med skall utenpå og bein med ledd\n\nc) flere organer som løser en oppgave sammen\n\nd) når månen er helt mørk for oss", svar: "a) fordamping b) leddyr c) organsystem d) nymåne" },
    { grad: 1, sp: "Rett eller galt?\n\na) En magnet kan lage strøm hvis den beveger seg i en spole.\n\nb) Fisk og hvaler er i samme gruppe.\n\nc) Jorda er nærmest sola om sommeren vår.\n\nd) Når vann fryser, blir det et nytt stoff.", svar: "a) rett b) galt c) galt d) galt" },
    { grad: 1, sp: "En flaske har faremerket med to væsker som renner ned på et stykke metall og ei hånd. Hva heter faren, og hva må du bruke?", linjer: 2, svar: "Etsende. Vernebriller og hansker, og god lufting." },
    { grad: 2, sp: "Fysisk endring eller kjemisk reaksjon?\n\na) sukker løses i te\n\nb) et stearinlys brenner\n\nc) jern ruster\n\nd) snø smelter", svar: "a) fysisk b) kjemisk c) kjemisk d) fysisk" },
    { grad: 2, sp: "Skriv hva som er *sensor*, *regel* og *handling* i et automatisk utelys.", linjer: 3, svar: "Sensor: lysmåleren. Regel: Hvis det er mørkere enn grensen, slå på. Handling: Lampa lyser." },
    { grad: 2, sp: "Hvorfor er det flest vulkaner langs kantene av jordplatene?", linjer: 3, svar: "Der går platene fra hverandre, eller den ene dykker under den andre, og da blir stein til magma som kan stige opp." },
    { grad: 3, sp: "Bruk partikler til å forklare hvorfor en ball blir slappere når du tar den med ut i kulda.", linjer: 4, svar: "I kulda beveger luftpartiklene seg saktere og treffer veggen inni ballen sjeldnere og svakere. Da blir trykket lavere." },
    { grad: 3, sp: "En elev teller 8 biller i ei rute på 0,5 m². Hvor mange kan det være på 40 m²? Skriv en grunn til at svaret kan være feil.", linjer: 3, svar: "8 : 0,5 = 16 per m², og 16 · 40 = 640. Billene kan være ujevnt fordelt, så én rute er for lite." },
    { grad: 3, sp: "Hva skjer i kroppen når du løper opp en bakke? Ta med minst fire organsystemer.", linjer: 5, svar: "Musklene arbeider og trenger oksygen og næring. Lungene henter mer luft, hjertet pumper blodet fortere, huden svetter, og nervesystemet styrer." },
    { grad: 4, sp: "En kjede er: gress → mus → ugle. Et år dør nesten alle uglene. Hva skjer med musene og gresset det første året? Hva kan skje etter noen år?", linjer: 5, svar: "Først blir det flere mus og mindre gress. Etter hvert kan musene mangle mat og bli syke, så det blir færre av dem igjen. Uglene kan komme tilbake når det er mye mus." },
    { grad: 4, sp: "En stavmagnet, en spole og en lysdiode ligger på bordet. Forklar hvordan du kan få dioden til å blinke uten batteri, og hvor energien kommer fra.", linjer: 5, svar: "Koble dioden til spolen og beveg magneten fort inn og ut. Når magneten beveger seg, blir det strøm i spolen. Energien kommer fra bevegelsen din, og den fikk du fra maten." },
    { grad: 4, sp: "Fortell hvordan noen kan ha hatt nytte av tradisjonell kunnskap *og* målinger for samme sak. Bruk et eksempel fra boka eller fra stedet der du bor.", linjer: 5, svar: "For eksempel visste Máret hvor vindhullet lå og når det blåste mest. Målingene viste nøyaktig når og hvor mye. Sammen ga det forklaringen." },
    { grad: 5, sp: "Velg en påstand du har hørt om helse, natur eller verdensrommet. Hvordan kan du finne ut om den er sann? Skriv minst fire ting du ville sjekket.", linjer: 7, svar: "For eksempel: Hvem sier det, og tjener de på det? Når ble det skrevet? Finnes det tall eller undersøkelser? Sier andre uavhengige kilder det samme? Er det årsak eller bare en sammenheng? Kan jeg prøve det selv?" },
    { grad: 5, sp: "Et sted i Norge skal det bygges vindkraft, og reinbeite, strømpriser, klima og utsikt står på spill. Bruk de fem spørsmålene fra kapittel 3. Skriv et råd til dem som skal bestemme, der begge sider kjenner seg igjen.", linjer: 8, svar: "Et godt svar beskriver mulighetene, skiller fakta fra meninger, nevner hvem som blir berørt (reindriften skal bli hørt), ser på kort og lang sikt, og om valget kan gjøres om." },
    { grad: 5, sp: "Hva er *din* beste idé til svar på spørsmålet nederst på tavla: «Hva er det vi ikke har spurt om ennå?» Skriv et spørsmål om Skorva eller om stedet der du bor, og første steg for å finne det ut.", linjer: 6, svar: "Det finnes ingen fasit. Et godt spørsmål kan undersøkes, og første steg er noe du faktisk kan gjøre denne uka." }
  ] }
  ],
  sam: ["En modell er til å prøve. Skriv ned hva den sier *før* du ser etter.", "Når modellen bommer, forteller den deg hvor du skal lete.", "En undersøkelse endrer **én** ting, måler én ting og holder resten likt.", "La andre lete etter feil i arbeidet ditt.", "Si alltid hva du *ikke* vet."] }
]];
}
