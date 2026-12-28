/* Musikk 9, kapittel 6: makt, kjønn og strømming, og løsningen på saken. Rammen og svarene på gåten står øverst i musikk-9.js.
   Spor her: postkortet fra 12. november 1953 (6B). Løsningen kommer i 6C etter «Stopp her». Tall som må ses på igjen hvert år: TONO, Kunst i tall, IFPI, 30-sekundersregelen og lov 18. desember 2026 nr. 91. */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, LILLA, TURKIS, GRA, LYS, KOBBER, HAND, P, C, E, R, G, TX, strek, pil, fig, seri, flate, O, sang, rull, raadhus, lydringer, signalFig, NOTER, laatLyd } = BOKER["musikk-9"].v;
const postkort = () => fig(640, 330, R(4, 6, 632, 318, "#f6ecd6", 6, 2.2, "#6b5a3e") + strek("M352 24V306", "#b8a47c", 1.8) + R(534, 24, 82, 98, "#2f6d74", 2, 1.8) + R(541, 31, 68, 84, "none", 0, 1.4, "#e9f1ee") + TX(575, 74, "NORGE", { s: 17, f: "#e9f1ee" }) + TX(575, 102, "20 øre", { s: 17, f: "#e9f1ee" }) + C(516, 78, 38, "none", 2.4, "#54565c") + C(516, 78, 25, "none", 1.6, "#54565c") + TX(516, 76, "12.11", { s: 17, f: "#54565c" }) + TX(516, 94, "1953", { s: 17, f: "#54565c" }) + strek("M556 60q22 -7 44 0t44 0M556 78q22 -7 44 0t44 0", "#54565c", 1.8, 'opacity=".7"') + TX(20, 52, "Kjære Borghild!\nHer går alt som før. Jeg har elever\ntil klokka sju og sentralen om\nnatta. Nå spiller hele byen\nkveldsverset mitt en gang i timen.\nIngen har sagt noe. De spør bare\nom det er Alf som har laget det.\nJeg svarer at han er flink.\nHilsen A.", { s: 20, a: "start", v: 500, serif: true, f: "#2b3a5c" }) + TX(372, 176, "Frk. Borghild Lien\nLærerskolen\nBergen", { s: 22, a: "start", v: 500, serif: true, f: "#2b3a5c" }) + strek("M372 184H600M372 212H600M372 239H600", "#b8a47c", 1.2), "Et gammelt postkort stemplet 12. november 1953, til Borghild Lien i Bergen. Teksten på kortet: Kjære Borghild! Her går alt som før. Jeg har elever til klokka sju og sentralen om natta. Nå spiller hele byen kveldsverset mitt en gang i timen. Ingen har sagt noe. De spør bare om det er Alf som har laget det. Jeg svarer at han er flink. Hilsen A.");
// Skjemaet til utgiveren
const skjema = ({ ferdig = false } = {}) => { const r = ferdig ? [["Samira", "tekst og musikk", "20 %"], ["Vetle", "tekst og musikk", "20 %"], ["Ebba", "tekst og musikk", "20 %"], ["Malik", "tekst og musikk", "20 %"], ["Agda Strand (1908–1987)", "musikk", "20 %"]] : [["Samira", "tekst og musikk", ""], ["Vetle", "tekst og musikk", ""], ["Ebba", "tekst og musikk", ""], ["Malik", "tekst og musikk", ""], ["?", "musikk", ""]]; return fig(640, 356, R(0, 0, 640, 356, "#fff", 6, 2) + TX(20, 36, "SUNDVÆR SYNGER", { s: 22, a: "start" }) + TX(620, 36, "Frist 31. mai", { s: 18, a: "end", v: 500, f: ROD }) + TX(20, 66, "Tittel: Kvart over", { s: 19, a: "start", v: 500 }) + R(16, 82, 608, 34, LYS, 0, 1.2, GRA) + ["Alle som har laget låta", "Hva", "Andel"].map((t, i) => TX([26, 350, 610][i], 105, t, { s: 18, a: i === 2 ? "end" : "start" })).join("") + r.map(([a, b, c], i) => R(16, 116 + i * 38, 608, 38, i === 4 ? "#fff4d6" : "#fff", 0, 1.2, GRA) + TX(26, 141 + i * 38, a, { s: 19, a: "start", serif: true, v: i === 4 ? 700 : 500 }) + TX(350, 141 + i * 38, b, { s: 18, a: "start", v: 500 }) + TX(610, 141 + i * 38, c, { s: 19, a: "end" })).join("") + TX(20, 340, "Inneholder låta andres opptak?  Nei, eget opptak.", { s: 18, a: "start", v: 500 }), ferdig ? "Skjemaet ferdig utfylt med fem navn og 20 prosent til hver. Det siste navnet er Agda Strand" : "Skjema for albumet med navnene Samira, Vetle, Ebba og Malik. I femte rad står det et spørsmålstegn"); };
const steg = () => { const l = [["1", "I tårnet i dag", "B:2 C D:½ F:½ | D C B F", "B-dur, to b-er"], ["2", "Tre halvtoner ned", "G:2 A H:½ D:½ | H A G D", "ett kryss, som på lokket"], ["3", "Fra riktig ende", "D G A H | D:½ H:½ A G:2", "rullens egen retning"], ["4", "Flyttet til C-dur", "G C D E | G:½ E:½ D C:2", "«Kveldsvers», 1947"]]; return fig(640, 300, l.map(([n, a, b, c], i) => R(4, 4 + i * 74, 632, 66, i === 3 ? "#e1f0e5" : "#fff", 8, 1.8) + C(38, 37 + i * 74, 19, i === 3 ? GRONN : BLA, 0) + TX(38, 44 + i * 74, n, { s: 21, f: "#fff" }) + TX(72, 31 + i * 74, a, { s: 19, a: "start" }) + TX(72, 56 + i * 74, c, { s: 17, a: "start", v: 500, f: "#4a566e" }) + TX(622, 44 + i * 74, b, { s: 20, a: "end", v: 600 })).join(""), "Fire steg fra signalet i tårnet til Kveldsvers: tre halvtoner ned, baklengs, og flyttet til C-dur"); };
const vern = () => { const X = a => 40 + (a - 1900) * 2.8; return fig(640, 214, [["Alf", 1901, 1955], ["Agda", 1908, 1987], ["Astrid", 1905, 1994], ["Arne", 1930, 2011]].map(([n, f, d], i) => R(X(f), 10 + i * 42, (d - f) * 2.8, 30, BLA, 5, 1.6) + R(X(d), 10 + i * 42, 71 * 2.8, 30, "#f6d9a0", 5, 1.6) + TX(X(f) + 8, 31 + i * 42, n, { s: 18, a: "start", f: "#fff" }) + TX(X(d + 71) + 14, 31 + i * 42, "ut " + (d + 70), { s: 18, a: "start" })).join("") + strek(`M${X(2027)} 4V184`, ROD, 3.4) + TX(X(2027), 206, "2027", { s: 18, f: ROD }) + TX(X(1900), 206, "1900", { s: 17, v: 500 }), "Tidslinje for fire opphavere. Levetid i blått og vern i 70 år etter dødsåret i gult. Vernet varer ut 2025 for Alf, 2057 for Agda, 2064 for Astrid og 2081 for Arne. En rød strek viser 2027"); };
BOKER["musikk-9"].mer = [...(BOKER["musikk-9"].mer || []), () => [
{ navn: "Musikk i samfunnet", f: F.bilde("penger_musikk", { navn: true, anim: false }), laer: ["å gjenkjenne når musikk brukes til å påvirke", "å undersøke hvem som slipper til i musikklivet, og bruke tall riktig", "å forklare hvor pengene går når noen strømmer en låt", "å finne ut hvem du må spørre før du bruker andres musikk"],
  inn: [
`Spørsmålet på skjemaet virket som en formalitet. Hvem har laget musikken? Men bak det ligger noen av de største spørsmålene vi har om musikk: Hvem bestemmer hva som skal spilles? Hvem får æren? Hvem får pengene?

I dette siste kapitlet løses saken om de åtte tonene. Du bør ha skrevet ned ditt eget svar før du kommer til 6C.`
  ],
  del: [
  { navn: "Musikk og makt", ferd: ["mu9-makt"], km: "KM13733 KM13739", antall: [1, 1, 0, 1, 0], inn: [
`Syng «Fader Jakob» som en marsj, med tramp og høy stemme. Syng den så langsomt i moll. Første gang vil føttene gå. Andre gang vil de stå stille.

Den som velger lyden, velger også litt av følelsen. Derfor har folk med makt alltid vært interessert i musikk. Det har også folk som ville ta makten fra dem.

### Å synge et land sammen

Barnetoget 17. mai er et mildt eksempel. Tusenvis av barn synger de samme sangene i takt, og de fleste får en følelse av å høre til. Når mange synger, puster de på de samme stedene, tar i på de samme ordene og blir ferdige samtidig. Det gjør noe med en gruppe. Fotballsupportere vet det. Kor, menigheter og protesttog vet det også, og derfor har de sanger.

En slik sang trenger tre ting: en melodi alle kan nå, en tekst som er lett å huske, og et **vi**. Henrik Wergeland skrev denne til barna i 1841, og den sier rett ut hva den vil:`,
    sang("vi_ere_en_nasjon", { b: 740, om: "Teksten er nesten to hundre år gammel. «En alen» er litt over 60 centimeter. Finn ordet som går igjen flest ganger i de to første linjene. Hvorfor tror du Wergeland valgte det?" }),
    { snakk: "Hvem er «vi» i sangen? Tror du alle barn i landet i 1841 kjente seg med? Gjør alle det i dag? Hva skal til for at en sang virkelig samler?" },
`### Propaganda

**Propaganda** er bevisst påvirkning av hva folk føler og mener, ofte uten å si fra om det. Musikk passer godt til det av tre grunner: Vi synger budskapet sammen, vi husker det lenge, og vi diskuterer sjelden med en melodi.

Reklame gjør noe av det samme, med et annet mål. Forskjellen er at reklame skal være merket.

### Forbudt musikk

Diktaturer nøyer seg ikke med å bestemme hva som skal spilles. De bestemmer også hva som *ikke* skal det.

- **Nazi-Tyskland:** Jødiske musikere mistet arbeidet. Jazz ble stemplet som «degenerert», både fordi den var skapt av svarte amerikanere og fordi den ikke lot seg styre. I 1938 åpnet en egen utstilling for å latterliggjøre musikken nazistene hatet.
- **Sovjetunionen:** I januar 1936 sto det en artikkel i partiavisa Pravda med tittelen «Kaos istedenfor musikk». Den handlet om en opera av **Dmitrij Sjostakovitsj** som Stalin hadde gått fra. I et land der folk forsvant, var det en trussel. Det er fortalt at Sjostakovitsj i en periode hadde en pakket koffert stående, klar til å bli hentet.
- **Det okkuperte Norge:** Fra sommeren 1942 var det forbudt å framføre svensk musikk. Jazz måtte kalles rytmemusikk for å slippe gjennom.

### Musikk som motstand

Under krigen begynte sendingene fra BBC med fire toner av Beethoven: kort, kort, kort, lang. Det er bokstaven **V** på morsespråket, som i *victory*. At komponisten var tysk, var en del av poenget.

I Norge gikk en vise om landet og fargene i flagget fra hånd til hånd i det skjulte. Den het «Norge i rødt, hvitt og blått». Lalla Carlsen sang den på Chat Noir i Oslo kvelden 7. mai 1945. **Harald Sæverud** skrev «Kjempeviseslåtten» i 1943, i sinne over okkupasjonen. Den ble først framført etter krigen, tilegnet folkene på hjemmefronten. I USA sang borgerrettsbevegelsen «We Shall Overcome». I Estland samlet enorme folkemengder seg i 1988 for å synge sanger som var forbudt, og veien ut av Sovjetunionen kalles siden **den syngende revolusjonen**.

**Miriam Makeba** sang om livet for svarte i Sør-Afrika. Styret der forbød musikken, og Makeba måtte leve i eksil fra 1960 til apartheid gikk mot slutten rundt 1990. Platene ble hørt over hele verden imens.

Noen har betalt med livet. **Victor Jara** var visesanger i Chile. Etter militærkuppet i september 1973 ble Jara fengslet på et stadion i Santiago sammen med tusenvis av andre, torturert og drept. Stadionet har i dag navnet hans.`,
    { eks: "En politiker går på scenen til en låt fulle av trommer og messing i 120 slag i minuttet. Hva gjør musikken?", los: ["**Beskriv:** jevn puls i gangtempo, dur, sterk lyd, lyse blåsere.", "**Virkning:** Pulsen får folk til å klappe i takt. Når tusen klapper likt, føles det som enighet.", "**Spør:** Hvem valgte låta? Hva vil de at jeg skal gjøre? Hva ble jeg *ikke* fortalt?", "**Husk:** Alle partier bruker musikk. At det virker, betyr ikke at budskapet er galt. Det betyr bare at du bør høre på ordene også."] },
    { tab: [["Grep", "Hva du hører", "Hva det gjør"], ["Marsjpuls", "jevne slag, 110–120", "kroppen vil følge med"], ["Unisont kor", "mange på samme tone", "vi høres ut som én"], ["Kjent melodi", "ny tekst på noe gammelt", "den nye meningen låner tilliten"], ["Slagord i refrenget", "få ord, mange ganger", "vi husker det uten å ville"]], t: "Fire grep som går igjen i kampsanger, reklame og propaganda. Grepene er de samme. Det er bruken som skiller dem." },
    { feil: "Propaganda virker bare på dumme folk.", rett: "Den virker på følelsene, og dem har alle. Får du gåsehud av noe, er det et godt tidspunkt å spørre hvem som har laget det." },
`### Når artister sier fra

Mange artister synger om urett i dag også, i Norge og andre steder. Noen får ros, noen blir boikottet, og i noen land blir de fengslet. Ytringsfriheten i Norge verner sanger om både politikk og religion, også når de er krasse. Den verner ikke trusler eller hatefulle ytringer mot folk på grunn av for eksempel hudfarge, tro eller legning.`,
    { gjor: "Lag et musikalsk uttrykk på ett minutt om noe du mener er urettferdig, i klassen, i byen eller i verden. Det kan være rap, sang, dans eller bare lyd. Regler: Ingen enkeltpersoner skal henges ut, og påstander om fakta skal være sjekket. Si etter framføringen hvilket virkemiddel du stolte mest på.", navn: "Ett minutt om noe som betyr noe" }
  ], oppg: [
    O(1, "Hva er propaganda?", "Bevisst påvirkning av hva folk føler og mener, ofte uten å si fra om det."),
    O(1, "Hvilken bokstav i morse er kort, kort, kort, lang?", "V."),
    O(2, "Nevn to grunner til at musikk egner seg til å påvirke.", "For eksempel at vi synger sammen, at vi husker melodier lenge, og at vi sjelden tenker kritisk mens vi synger."),
    O(2, "Hva skjedde med svensk musikk i Norge sommeren 1942?", "Det ble forbudt å framføre den."),
    O(3, "En reklame bruker en folkemelodi alle kjenner, med ny tekst om en bank. Hvilket grep er det, og hva håper banken på?", "En kjent melodi med ny tekst. Banken håper at de gode minnene og tryggheten vi knytter til melodien, smitter over på banken.", { linjer: 3 }),
    O(3, "Hvorfor var det et poeng at V-signalet kom fra en tysk komponist?", "Det viste at Beethoven og tysk kultur ikke tilhørte nazistene. De som kjempet mot Nazi-Tyskland, kunne også bruke den.", { linjer: 3 }),
    O(3, "Hva er likheten og forskjellen mellom en reklamejingle og en kampsang?", "Begge er korte, lette å huske og skal få deg til å gjøre noe. Jingelen selger en vare og skal være merket som reklame. Kampsangen skal samle folk om en sak og synges av dem selv.", { linjer: 3 }),
    O(4, "Noen mener at musikk og politikk ikke bør blandes. Finn ett godt argument for og ett mot, og bruk et eksempel fra kapitlet i minst ett av dem.", "For: Musikk kan være et fristed der folk med ulike meninger møtes. Mot: Musikk har alltid handlet om samfunnet, og «We Shall Overcome» eller Victor Jara viser at sanger kan gi mot til dem som mangler makt. Også å tie kan være et valg.", { linjer: 6 }),
    O(5, "Et diktatur forbyr én sang. Etter forbudet blir sangen mer kjent enn før. Forklar hvordan det kan skje, og drøft om forbud mot musikk noen gang kan være riktig.", "Forbudet forteller folk at sangen betyr noe, og å synge den blir en handling. Drøftingen bør skille mellom å forby meninger og å stoppe trusler eller hets, og nevne hvem som skal bestemme, og hvordan et forbud kan misbrukes.", { linjer: 9 })
  ] },

  { navn: "Kjønn og roller", ferd: ["mu9-kjonn"], km: "KM13739 KM13733", antall: [1, 1, 1, 0, 0], inn: [
`Tenk på en trommeslager. Tenk så på en som synger duett med trommeslageren. Hvem så du?

De fleste får et bilde i hodet uten å ha bedt om det. Bildet er laget av det vi har *sett* mest av, og ikke av noe i musikken. Et slikt ferdig bilde av en hel gruppe heter en **stereotypi**. Alle har dem. Spørsmålet er hva vi gjør med dem.

### Hva tallene sier`,
    { f: F.soyler([["TONO", 22.1, "bla"], ["Nye i\nTONO", 26.5, "bla"], ["Lyd, lys\nog bilde", 7, "rod"]], { b: 460, h: 230, enhet: "%", steg: 10, over: true }), t: "Andel kvinner blant TONOs medlemmer (31.12.2025), blant nye medlemmer i 2025, og blant teknikere for lyd, lys og bilde (2022). TONO er organisasjonen for låtskrivere og komponister." },
`Blant dem som blir kåret til Årets spellemann, har det siden 1985 bare vært seks kvinner. Tre av dem kom blant de ti siste. Noe er altså i ferd med å endre seg.

### Les tall med hodet på

Et tall svarer bare på det spørsmålet noen har stilt. Spør alltid: Prosent av **hva**? Hvilket **år**? Hvem er **ikke** med? Statistikken over teller for eksempel bare kvinner og menn. Folk som ikke er noen av delene, finnes ikke i tallene, men de finnes i musikken.`,
    { eks: "En plakat for en festival har 20 navn. 6 av dem er kvinner eller band ledet av kvinner. Avisa skriver: «Bare 30 prosent kvinner på scenen.» Stemmer det?", los: ["6 av 20 navn er 6 : 20 = 0,30 = **30 prosent av navnene**.", "Men et navn kan være én artist eller et band på ti.", "Har de 14 andre navnene fire musikere hver, og de seks er soloartister med band, kan andelen personer på scenen være en helt annen.", "Avisa må skrive «30 prosent av navnene på plakaten». Tallet er riktig, men setningen er feil."] },
    { eks: "På plakaten til festivalen er 6 navn soloartister, og hver av dem har med tre menn i bandet. De andre 14 navnene er band med fire menn. Hvor stor andel av folkene på scenen er kvinner?", los: ["De seks: 6 kvinner og 6 · 3 = 18 menn.", "De fjorten: 14 · 4 = 56 menn.", "Til sammen 6 + 18 + 56 = 80 personer.", "6 : 80 = 0,075, altså **7,5 prosent av personene**.", "Begge tallene er sanne: 30 prosent av navnene og 7,5 prosent av personene. Den som bare oppgir det ene, bør si hvilket."] },
`Et tall blir mest interessant når du kan sammenligne det med et eldre. Av studentene i høyere jazzutdanning i Norge er 36 prosent kvinner. For tjue år siden var det 16 prosent. Utviklingen kom ikke av seg selv. Skoler, festivaler og musikere har arbeidet for den. Foreningen **Balansekunst** hjelper festivaler, orkestre og andre med å få til et mer likestilt kulturliv.`,
    { gjor: "Velg noe du kan telle i musikken rundt deg: hvem som har skrevet de ti mest spilte låtene på en liste, hvem som spiller hvilke instrumenter i kulturskolen, eller hvem som har laget sangene i denne boka. Skriv først hva du teller, hvor og når. Tell. Lag et søylediagram og én setning om hva tallet **ikke** kan fortelle.", navn: "Tell selv" },
`### Hvem fikk lov?

Husk Fanny Hensel. I 1820 skrev faren at musikk kanskje kunne bli et yrke for Felix, men for Fanny «alltid bare kan og skal være en pryd». Mange fikk det samme svaret, og langt senere enn 1820. Wienerfilharmonien tok inn sin første faste kvinnelige musiker i 1997. Noen orkestre begynte å la folk **prøvespille bak et forheng**. Når ingen kunne se hvem som spilte, måtte de nøye seg med å høre.

På scenen har kjønn også vært noe å leke med. I opera synger ofte kvinner rollene som unge gutter. I popmusikk har artister i flere tiår brukt klær, sminke og stemme til å gjøre som de vil. I diskoen på 1970-tallet var dansegulvet et trygt sted for mange skeive da få andre steder var det.`,
`### Et postkort

I april fikk bandet en konvolutt. Borghild Liens barnebarn i Bergen hadde lest om saken på nettet og lett i en skoeske.`,
    { f: postkort(), t: "Kortet er sendt 12. november 1953, litt over ett år etter at klokkespillet ble tatt i bruk. Avsenderen har bare skrevet én bokstav." },
`Samira leste det høyt to ganger. Så var det stille ganske lenge.

«Et kort er ikke et bevis», sa Malik til slutt. «Hvem som helst kan påstå noe på et kort.»

«Nei», sa Ebba. «Men jeg har beviset her.» Hva det var, får du se i 6C. Først en sak som gjelder alle som synger.`,
`### Hva synger vi egentlig?

Sanger har også meninger om kjønn. Her er en av operaens største slagere. Hertugen som synger, påstår at kvinner er lunefulle og ikke til å stole på. Publikum vet noe hertugen ikke sier: Han lurer alle kvinnene i stykket. Giuseppe Verdi har gitt den usleste personen den mest fengende melodien, og det er neppe et uhell.`,
    sang("la_donna_e_mobile", { b: 740, om: "Hertugen synger om alle andre det som er sant om ham selv. Hvordan ville du ha framført den for at publikum skal skjønne det?", oversatt: true }),
    { snakk: "Kan man like en låt og være uenig i teksten? Er det forskjell på hva artisten mener, og hva personen i sangen mener? Finn et eksempel, og vær konkret." }
  ], oppg: [
    O(1, "Hva er en stereotypi?", "Et ferdig bilde av en hel gruppe, laget av det vi har sett mest av."),
    O(1, "Omtrent hvor stor andel av TONOs medlemmer var kvinner ved utgangen av 2025?", "22 prosent (22,1)."),
    O(2, "Hva er poenget med å prøvespille bak et forheng?", "At de som bestemmer, bare hører spillet og ikke kan la seg påvirke av hvem som spiller."),
    O(3, "Andelen kvinner blant nye medlemmer i TONO er høyere enn blant alle medlemmene. Hva kan det tyde på?", "At andelen er på vei opp, siden de som kommer til, har en jevnere fordeling enn de som er der fra før. Det går likevel langsomt.", { linjer: 3 }),
    O(3, "Et radioprogram sier: «3 av 10 av de mest spilte artistene er kvinner, og 7 prosent av teknikerne. Altså har det gått ned.» Hva er feil?", "Tallene måler ulike ting (artister og teknikere) og kan ikke vise en utvikling. For å si at noe har gått ned, må samme ting måles på to tidspunkter.", { linjer: 3 }),
    O(4, "Finn tre mulige grunner til at få jenter blir lydteknikere, som ikke handler om evner.", "For eksempel: få forbilder, at gutter oftere blir spurt og oppmuntret, at miljøet kan føles lukket, eller at utstyret ofte ligger hos dem som alt er i gang. Flere svar er mulige, men de bør være konkrete.", { linjer: 5 }),
    O(4, "En festival vil ha like mange kvinner og menn på plakaten. Skriv ett argument for og ett mot, uten å vise hva du selv mener.", "For: Det gir flere forbilder og retter opp at noen har vært lettere å overse. Mot: Artister bør velges etter musikken, og noen vil ikke bli valgt på grunn av kjønn. Begge argumentene bør være skrevet så de som er for eller mot, kjenner seg igjen.", { linjer: 5 }),
    O(5, "Skriv en veggtekst på rundt hundre ord til en utstilling om en komponist som ble glemt. Den kan være virkelig eller funnet på. Teksten skal fortelle hva personen laget, hvorfor den ble glemt, og hva som gjorde at vi vet om den i dag.", "En god tekst er konkret, viser årsaken uten å overdrive, og peker på en kilde som noter, brev eller opptak. Er personen funnet på, skal det stå.", { linjer: 10 })
  ] },

  { navn: "Strømming, penger og rettigheter", ferd: ["mu9-stromming"], km: "KM13739", antall: [0, 1, 1, 1, 0], inn: [
`Ta fram lappen fra 5B. Har du ikke skrevet noen, har du fortsatt alt du trenger: tallene i 3B, rullen, lokket i 1D og de fire notearkene.`,
    { regel: "Er du ikke ferdig med saken, så bla tilbake nå. Løsningen begynner rett etter denne boksen.", navn: "Stopp her" },
`### Slik henger det sammen

Ebba la fire ark på bordet.`,
    { f: steg(), t: "Beviset til Ebba. Hver linje er den forrige med én forandring. Tallet etter kolon er antall slag, og toner uten tall varer ett slag." },
`**Først tonearten.** Klokkene fra 1988 er stemt tre halvtoner høyere enn de gamle. Trekker man fra tre, kommer man til G-dur. Det stemmer med det ene krysset på lokket.

**Så retningen.** På rullen er det limt på en papirbit med STA i høyre kant. Det er begynnelsen på ordet START, og ingen skriver START bakerst. I 1988 var rullen ikke spolt tilbake da den ble lest. Slutten gikk inn først, og siden har klokkespillet spilt signalet **baklengs** (krepsgang) hver eneste time i trettini år. Derfor begynner det langt og slutter i løse lufta. Riktig vei klatrer det opp og lander på grunntonen, slik melodier flest gjør.

**Til slutt melodien.** Riktig vei har signalet stegene +5 +2 +2 +3 −3 −2 −2. Nøyaktig de samme stegene, i den samme rytmen, har ett av de fire notearkene: «Kveldsvers» for klaver fra 1947. Signalet ble laget av **Agda Strand**.`,
    { tab: [["Noteark", "Steg", "Rytme"], ["Agda", "+5 +2 +2 +3 −3 −2 −2", "lik"], ["Arne", "+5 +4 +3 0 −3 −4 −5", "lik"], ["Astrid", "+2 +2 +1 +2 −2 −1 −2", "ulik"], ["Alf", "0 0 −3 −4 +2 +2 −4", "ulik"]], t: "Arne har samme rytme, men bare akkordtoner. Astrid ligner på begynnelsen av det vi hører i dag, altså på den gale enden." },
    { visste: "Alf fikk en vei. Arne fikk navnet sitt på en plakett i klokkerommet, for monteringen. Om Agda fant bandet to linjer i en jubileumsbok: «Frk. Strand spilte også.» Lokket på esken var riktig hele tida. Ingen hadde spurt hvilken A." },
`### Hvor lenge er et verk vernet?

I Norge er et verk beskyttet så lenge opphaveren lever, og i **70 år etter utløpet av dødsåret**. Det kalles **vernetid**. Så blir verket fritt for alle.`,
    { f: vern(), t: "Hvem som laget de åtte tonene, avgjør alt. Blått er levetid, og gult er tida verket er vernet etterpå. Årstallet til høyre er det siste året med vern." },
    { eks: "Hva betyr det for bandet at det var Agda og ikke Alf?", los: ["Alf døde i 1955. 1955 + 70 = 2025, så musikken til Alf ble fri **1. januar 2026**. Da kunne de brukt den uten å spørre.", "Agda døde i 1987. 1987 + 70 = 2057. Verket er fritt fra **1. januar 2058**.", "I 2027 er det altså vernet, og bandet må spørre den som har arvet rettighetene.", "Er to takter nok til å være vernet? Loven har ingen grense i takter eller sekunder. Spørsmålet er om det er laget noe selvstendig og skapende. Her er begynnelsen på et helt klaverstykke brukt, og den er lett å kjenne igjen. Bandet spurte for sikkerhets skyld."] },
`Agda hadde ingen barn. Rettighetene gikk til nevøen Arne og videre til barnebarnet hans, **Runa Strand**, som bor to kvartaler fra rådhuset. Runa hadde aldri hørt om «Kveldsvers». Hun satte seg ved pianoet og spilte det rett fra bladet, og så sa hun ja. Hun hadde ett krav: at navnet skulle stå der.`,
    { f: skjema({ ferdig: true }), t: "Skjemaet som ble levert 28. mai. De fem deler likt, for det var det de fire hadde avtalt om alle som var med." },
`### Hvor går pengene?

Når noen strømmer «Kvart over», går det penger til to steder: til dem som eier **låta**, og til dem som eier **innspillingen**. To organisasjoner er verdt å huske:

- **TONO** krever inn for dem som har *skrevet* musikken og teksten.
- **Gramo** krever inn for dem som *spiller på opptaket*, og for plateselskapet, når det brukes på radio, i butikker og på kafeer.

Agda skal altså ha penger gjennom TONO, men ikke gjennom Gramo. Hun spiller ikke på opptaket.

Strømming er heller ikke det de fleste lever av. Musikkbransjen i Norge omsatte for 6,1 milliarder kroner i 2025. Av inntektene her hjemme kom omtrent halvparten fra **konserter** og en firedel fra strømming og nedlasting (Kunst i tall 2025, Kulturdirektoratet).

### Algoritmen

En **algoritme** foreslår nye låter ut fra hva du og andre har hørt på. Den er god til å finne mer av det samme. Får du aldri noe annet, sitter du i en **filterboble**. Algoritmen har heller ingen hukommelse for det som aldri ble registrert. «Kveldsvers» ville den aldri funnet.

### Hvem får hva?

De store tjenestene teller en avspilling først etter **30 sekunder** (2026). Det er én grunn til at mange låter går rett på sak. Hos Spotify må en låt dessuten ha minst 1000 avspillinger på tolv måneder før det blir betalt for innspillingen. Det finnes ingen fast pris per avspilling. Pengene deles.`,
    { sim: "strommepenger", o: { ada: 10, bo: 90, maate: "samlet" }, t: "Et tenkt eksempel. Ada og Bo betaler 100 kroner hver. I én felles pott får X 20 kroner og Y 180, enda Ada bare har hørt på X." },
    { tenk: "Hva får X og Y hvis pengene til hver lytter bare deles på artistene den lytteren har hørt på?", svar: "100 kroner hver. Ada hørte bare på X, så hele Adas hundrelapp går dit. Bos går til Y." },
    { eks: "«Kvart over» blir spilt på radio og strømmet. En dag kommer det 900 kroner til låta og 600 kroner til innspillingen. Hvem får hva?", los: ["**Låta:** Fem opphavere med 20 prosent hver. 900 : 5 = 180 kroner til hver.", "**Innspillingen:** De fire i bandet spiller på opptaket og har laget det selv. 600 : 4 = 150 kroner til hver.", "Samira, Vetle, Ebba og Malik får 180 + 150 = **330 kroner** hver.", "Runa Strand, som har arvet rettighetene til musikken, får **180 kroner**.", "Hadde bandet hatt et plateselskap, ville en stor del av pengene for innspillingen gått dit. Tallene er funnet på, men delingen er slik den er."] },
`### Verdens mest sungne rettssak

Hvem som eier en melodi, kan være verdt mye. Søstrene Mildred og Patty Hill laget en sang til barnehagen sin i USA i 1893. Den ble til bursdagssangen. I flere tiår krevde et forlag penger hver gang den ble sunget i film og på tv, og derfor sang folk i filmer ofte noe annet. I 2015 slo en domstol i USA fast at forlaget ikke hadde rett til teksten. I Norge ble sangen fri 1. januar 2017, sytti år etter utløpet av året Patty Hill døde.`,
    sang("happy_birthday", { om: "Endelig kan den stå i en lærebok. Harmoniser den med G, D7 og C, og finn subdominanten: Den kommer på toppen." }),
    { feil: "Jeg fant det på nettet uten navn. Da er det fritt.", rett: "At navnet mangler, betyr bare at noen ikke har skrevet det. Let, spør, og bruk noe annet hvis du ikke finner ut av det." },
`### Slik finner du ut hvem du skal spørre

1. **Finn hele navnet** på dem som har laget musikken og teksten. Det står ofte i albuminformasjonen eller nederst på notene. En artist er ikke alltid låtskriveren.
2. **Finn dødsårene.** Er den siste av dem død for mer enn 70 år siden, er låta fri. Sjekk om det du har, er en nyere bearbeidelse. Den kan ha sitt eget vern.
3. **Finn forlaget eller TONO** hvis låta er vernet. For opptaket er det plateselskapet du skal ha tak i.
4. **Spør skriftlig.** Si hvem du er, hvilke takter eller sekunder det gjelder, og hvor det skal brukes.
5. **Ta vare på svaret.** Får du ikke svar, er det et nei.`,
`### Nye regler på vei

Åndsverkloven ble endret med en ny lov 18. desember 2026. Den gir store plattformer mer ansvar for det brukerne laster opp, og sier tydelig at brukere kan lage parodier. Da denne boka ble skrevet, hadde endringene ikke begynt å gjelde. Sjekk hva som gjelder nå.

### Den første oktober

«Sundvær synger» kom i juni med fem navn under «Kvart over». Kommunen vedtok å spole rullen tilbake. 1. oktober 2027, på dagen syttifem år etter, skal klokkespillet spille signalet riktig vei. Da er bandets låt det eneste stedet man kan høre det baklengs.

«Skal vi snu det i låta også?» spurte Vetle.

De prøvde. Så lot de det være. Feilen var jo grunnen til at noen begynte å høre etter.`,
    { snakk: "Var det riktig å gi Agda 20 prosent av en låt hun aldri har hørt? Kunne man delt på en annen måte? Lag to andre forslag, og finn ut hvem som tjener og taper på hvert av dem." }
  ], oppg: [
    O(1, "Hva er forskjellen på TONO og Gramo?", "TONO krever inn for dem som har skrevet musikken og teksten. Gramo krever inn for dem som spiller på opptaket, og for plateselskapet."),
    O(1, "Hvor lenge er et verk vernet i Norge?", "Hele opphaverens liv og 70 år etter utløpet av dødsåret."),
    O(2, "En komponist døde 3. mars 1960. Når blir verkene fri?", "1. januar 2031 (1960 + 70 = 2030)."),
    O(3, "Tre personer har skrevet en låt og deler likt. Én av dem spiller også alene på opptaket. Det kommer 600 kroner til låta og 400 til innspillingen. Hva får hver av dem?", "600 : 3 = 200 kroner til hver for låta. Den som spiller, får 400 kroner i tillegg, altså 600 kroner."),
    O(2, "Hvorfor har mange nye låter kort intro?", "Blant annet fordi en avspilling først teller etter 30 sekunder, så det gjelder å holde på lytteren."),
    O(3, "I én felles pott ligger det 300 kr fra tre lyttere. Artist A har 150 av 1000 avspillinger. Hvor mye får A?", "150 : 1000 = 15 prosent. 15 prosent av 300 kr er 45 kr."),
    O(3, "To personer skriver en sang sammen. Den ene dør i 1980, den andre i 2005. Når blir den fri?", "Vernet regnes fra den som levde lengst. 2005 + 70 = 2075, altså fri fra 1. januar 2076."),
    O(4, "Sammenlign de to måtene å dele strømmepenger på. Hvem tjener på hver av dem?", "I én felles pott får de som blir spilt aller mest, en større del, også av pengene til folk som ikke hører på dem. Med fordeling per lytter tjener artister som har trofaste lyttere som ellers hører lite på musikk. Ingen av dem gjør at det blir mer penger til sammen.", { linjer: 6 }),
    O(5, "Du skal gi ut en låt med tre ting i: en trommeloop fra en gratisside, et vers av en dikter som døde i 1961, og stemmen til bestefaren din fra en video. Lag en liste over hva du må finne ut, hvem du må spørre, og hva du gjør hvis svaret er nei.", "Trommeloopen: Les lisensen, og ta vare på den. Diktet er vernet ut 2031, så arvingene eller forlaget må spørres. Bestefaren må ha sagt ja til at stemmen brukes, og den som filmet, bør også spørres. Ved nei: lag trommene selv, skriv egen tekst, ta opp noe annet.", { linjer: 9 })
  ] }
  ], sam: ["Musikk kan samle folk om noe godt og om noe farlig. Spør hvem som har laget den, og hva de vil.", "Diktaturer forbyr musikk fordi de vet at den virker.", "Spør alltid: prosent av hva, hvilket år, og hvem mangler?", "TONO er for dem som skrev. Gramo er for dem som spiller på opptaket.", "Et verk er vernet i 70 år etter utløpet av dødsåret til opphaveren. Er dere flere, regnes det fra den som levde lengst.", "I Norge kom omtrent halvparten av musikkinntektene i 2025 fra konserter.", "Et navn som mangler, er et spørsmål og ikke et svar."] }
]];
}
