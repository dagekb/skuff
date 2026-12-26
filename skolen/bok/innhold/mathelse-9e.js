/* Mat og helse 9, kapittel 5: Maten, dyra og kloden. Rammen og fasiten står i mathelse-9.js */
{
const B9 = BOKER["mathelse-9"], { S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, PAPIR, BLEKK, LYS, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, tegn, tavla, ruter, stolper, avis } = B9.v;
/* Høne sett ovenfra, omtrent 50 bred */
const hone = (x, y, v, f = "#c98b4e") => G(x, y, 1, E(-4, 0, 21, 14, f, 1.8) + P("M-22 -8L-36 -4L-36 5L-22 8Z", f, 1.8) + C(19, 0, 8, f, 1.8) + P("M26 -3L34 0L26 3Z", "#e8a92e", 1.2) + P("M13 -2q5 -6 11 0q-5 5 -11 0Z", "#c93a32", 0), v);
/* Plass per høne: gulvet er 1 x 1 meter */
const plass = () => { const r = terning(9), rute = (x, n, t, a) => R(x, 34, 210, 210, "#efe2c4", 2, 2.4) + seri(24, i => strek(`M${rd(x + 10 + r() * 180)} ${rd(44 + r() * 180)}l${rd(6 + r() * 8)} ${rd(r() * 6 - 3)}`, "#cbb27c", 1.6)) + a.map(([u, v, w], i) => hone(x + u, 34 + v, w, i % 3 ? "#c98b4e" : "#a86a38")).join("") + TX(x + 105, 24, t, { s: 19 }) + TX(x + 105, 272, `inntil ${n} høner`, { s: 18, v: 500 });
  return fig(640, 330, rute(2, 9, "frittgående inne", [[40, 34, 10], [108, 30, 80], [174, 44, 200], [36, 100, 260], [104, 104, 340], [172, 110, 120], [42, 172, 30], [108, 176, 170], [174, 176, 290]]) + rute(238, 6, "økologisk inne", [[44, 40, 20], [150, 44, 200], [56, 112, 280], [160, 118, 80], [48, 178, 340], [152, 180, 150]]) + P("M468 34H636V244H468Z", "#b9d7a0", 2.4) + seri(30, i => strek(`M${rd(476 + r() * 150)} ${rd(48 + r() * 186)}l2 -9l3 9`, "#6f9a55", 1.8)) + hone(550, 140, 330) + TX(552, 24, "og ute", { s: 19 }) + TX(552, 272, "minst 4 m²\ntil hver", { s: 18, v: 500 }) + TX(2, 322, "Hvert gulv er 1 m bredt og 1 m langt. Uteområdet er tegnet mindre enn det er.", { s: 17, a: "start", v: 500 }), "Tre ruter. Frittgående inne har inntil ni høner på en kvadratmeter. Økologiske har inntil seks inne, og i tillegg minst fire kvadratmeter ute til hver", 640); };
/* Sjokoladeplata: 100 ruter er for mange, så 50 ruter der hver er 2 prosent */
const plata = () => fig(640, 214, seri(50, i => { const x = 6 + (i % 10) * 39, y = 6 + Math.floor(i / 10) * 40; return R(x, y, 36, 37, i < 3 ? "#e8a92e" : "#6b4028", 4, 1.6) + R(x + 6, y + 6, 24, 25, "none", 3, 1.4, i < 3 ? "#8a5f10" : "#8d5a3c"); }) + TX(414, 40, "6 % til bonden", { s: 21, a: "start", v: 800, f: "#a8741a" }) + TX(414, 84, "94 % til oppkjøpere,\nfrakt, fabrikk, reklame,\nbutikk og avgifter", { s: 18, a: "start", v: 500 }), "En sjokoladeplate med femti ruter. Tre av dem er gule og viser andelen bonden får", 640);
/* En side i vareboka */
const varebok = (tittel, l, alt, k = [300, 420, 540]) => { const H = 62 + l.length * 32 + 14; return fig(600, H, R(2, 2, 596, H - 4, "#eef2e2", 4, 1.8, "#9aa886") + seri(l.length + 1, i => strek(`M2 ${62 + i * 32}H598`, "#a9bfa9", 1.2)) + strek(`M${k[0] - 60} 40V${H - 4}M${k[1] - 50} 40V${H - 4}M${k[2] - 50} 40V${H - 4}`, "#d08c84", 1.2) + TX(18, 32, tittel, { s: 20, a: "start", v: 600, serif: true, k: true, f: "#2b3a6b" }) + l.map((r, i) => r.map((t, j) => TX(j ? k[j - 1] + 40 : 18, 84 + i * 32, t, { s: 19, a: j ? "end" : "start", v: 500, serif: true, k: true, f: "#2b3a6b" })).join("")).join(""), alt, 600); };
Object.assign(B9.v, { varebok, plass });

B9.mer = [...(B9.mer || []), () => [
{ navn: "Maten, dyra og kloden",
  laer: ["bruke fakta og verdier til å drøfte dilemmaer om dyrevelferd", "forklare hvem som tjener på kakaoen, og hva rettferdig handel er", "regne på klimaavtrykket til mat, og vite hva tallene ikke sier", "forklare de fire søylene i matsikkerhet, og hvorfor folk sulter", "lese et regnskap og bruke det som kilde"],
  inn: [
    `Torsdag 16. april ligger vareboka åpen på kjøkkenbenken til 9B. Ågot Brekke hadde pen håndskrift og null sans for tull. Hver uke har fått sin side. Hver vare har fått sin linje.`,
    { f: varebok("Uke 35, 1977", [["Løk", "11 kg", "", "2,20"], ["Egg, Ness gård", "9 brett", "", "19,00"], ["Kjøttdeig", "14 kg", "", "31,00"], ["Kakao", "1 kg", "", "28,50"], ["Ris", "1,8 kg", "", "7,80"], ["Torsdag: 21 porsjoner (20 solgt + min)", "", "", ""]], "En side fra vareboka, uke 35 i 1977, med løk, egg, kjøttdeig, kakao og ris, og nederst: Torsdag, 21 porsjoner, 20 solgt pluss min", [330, 440, 540]), t: "Noen av linjene i uke 35. Den siste er skrevet med en annen hånd." },
    `Klassen har lett etter én rett i tre måneder. Vareboka forteller om noe større. Bak hver linje står det en høne, en bonde, et skip, en åker et sted i verden. Noen fikk godt betalt. Noen fikk nesten ingenting. Og klimaet var det ingen som skrev noe om.

«Først leser vi den linje for linje», sier Kristin. «Så regner vi.»

I dette kapitlet følger vi maten bakover fra tallerkenen. Du får mange tall, og de fleste er fra de siste årene. Årstallet står ved siden av, for tallene endrer seg.`
  ],
  del: [
  { navn: "Dyrevelferd og dilemmaer", ferd: ["mh9-dyrevelferd"], antall: [1, 1, 1, 1, 1], inn: [
    `*Egg, Ness gård, 9 brett.*

Bjarne kjenner linja igjen. «Det var hos søstera mi. Hun hadde hønene i små bur, tre i hvert. Alle gjorde det sånn. Hun var glad i de hønene.»

I dag er slike bur forbudt. Betyr det at søstera var slem?

### Det loven sier

Dyr er ikke ting. I Norge sier loven at de har **egenverdi**. En høne er verdt noe også når den ikke gir oss egg.`,
    { les: "Dyrevelferdsloven § 3", av: "Norsk lov fra 2009", tekst: "Dyr har egenverdi uavhengig av den nytteverdien de måtte ha for mennesker. Dyr skal behandles godt og beskyttes mot fare for unødige påkjenninger og belastninger." },
    `Vi har altså lov til å holde dyr for mat, men ikke til å la dem lide uten grunn. Mange måler **dyrevelferd** med fem punkter. Dyret skal slippe

1. sult og tørst
2. ubehag
3. sykdom, skade og smerte
4. frykt og stress

og det skal

5. få bruke **naturlig atferd**, altså gjøre det arten er laget for å gjøre.

En høne vil grave, sandbade og sitte høyt om natta. En gris vil rote med trynet. En ku vil ligge mykt og gå fritt.

### Tre kartonger

Du står foran egghylla. Én kartong er billigst, én er økologisk, og én har bilde av en høne i gresset.`,
    { f: plass(), t: "Kravene i Norge i 2026. «Frittgående» betyr at høna går løst, ikke at den går ute." },
    `Tradisjonelle nettingbur ble forbudt i 2012. Noen få høner bor fortsatt i større, innredede bur med vagle og rede: 2,4 prosent av plassene i 2025. I 2026 var et forslag om å forby også dem på **høring**. Det betyr at alle får si sin mening før det blir bestemt noe.

Et **dilemma** er et valg der du ikke kan få alt det gode på en gang. Hvor skal høna bo?`,
    { tab: [["Hønene er …", "Fordel", "Ulempe"], ["bare inne", "tryggere mot rev, hauk og fugleinfluensa", "mindre variert miljø"], ["ute og inne", "kan grave, bade i sand og lete etter mat", "mer smitte og rovdyr, dyrere egg"]] },
    `### Fisk er også dyr

Dyrevelferdsloven gjelder fisk. Laks i oppdrett gir mye mat, arbeid og inntekt langs kysten. Samtidig dør mange av dem i sjøen, av lus, sykdom, skader og behandling.`,
    { f: stolper([["2023", 16.7, "#e9a08c"], ["2024", 15.4, "#e9a08c"], ["2025", 14.2, "#e9a08c"]], "Andel oppdrettslaks som døde i sjøen: 16,7 prosent i 2023, 15,4 i 2024 og 14,2 i 2025", { enhet: "% av laksen i sjøen som døde", maks: 20, venstre: 80, h: 38, mal: [5, "mål: ca. 5 %"] }), t: "14,2 prosent i 2025 var omtrent 55 millioner fisk." },
    `### Sakte endringer

Når kravene endres, må fjøs bygges om, og det tar tid. Alle storfe i Norge skal gå i **løsdrift** fra 2034, altså gå fritt i fjøset i stedet for å stå bundet. Kylling som vokser svært raskt, kan få problemer med bein og hjerte. I januar 2026 lovet næringen å slutte med den raskeste rasen innen utgangen av 2027. Det er et løfte, ikke en lov.

### Slik drøfter du et dilemma`,
    { regel: "1. Hva er **spørsmålet**?\n2. Hvem blir **berørt**?\n3. Hva er **fakta**, og hva er **verdier**?\n4. Hvilke **valg** finnes?\n5. Hva velger du, og hva **koster** det?", navn: "Fem steg" },
    { eks: "«Skolekantina bør bare bruke økologiske egg.» Er dette fakta eller verdier? Drøft kort.", los: ["Setningen har ordet *bør*. Den er en **verdi**, altså noe man mener er viktig. Den kan ikke måles.", "**Fakta** som kan sjekkes: Økologiske høner har mer plass og uteområde. Eggene koster mer.", "**Berørt:** hønene, bonden, elevene som betaler, og de som har dårlig råd.", "**Valg:** økologiske, frittgående, færre egg, eller økologiske én dag i uka.", "**Kostnad:** Velger kantina de dyreste, må noe annet bli billigere, eller prisen på eggerøre gå opp. Et godt vedtak sier det høyt."] },
    `Folk ser ulike sider. Bonden tenker på friske dyr, inntekt og en arbeidsdag som går opp. Dyrevernorganisasjonen tenker på hvordan dyret har det. Kunden tenker på pris, smak og samvittighet. Noen slutter å spise kjøtt. Andre spiser mindre av det, velger dyr som har beitet, eller mener at norske regler er gode nok. Alle fire kan ha tenkt grundig.

Og søstera til Bjarne? Hun fulgte reglene og det man visste den gangen. Kunnskapen ble større, og så ble loven strengere. Det kommer den til å gjøre igjen.`,
    { f: F.oppskrift({ tittel: "Omelett med det du har", porsjoner: 2, tid: "10 min", bilde: F.rett("omelett", { alt: "Omelett på et fat" }), ting: [[4, "", "egg"], [4, "ss", "melk eller vann"], [2, "krm", "salt"], [1, "ss", "smør eller olje"], "Fyll", [2, "dl", "stekt eller kokt mat fra i går"], [.5, "dl", "revet ost"]], utstyr: ["stekepanne", "gaffel", "stekespade"], steg: ["Pisk egg, melk og salt med en gaffel til plommer og hviter er blandet.", "Varm fyllet, og legg det klart ved siden av plata.", "La smøret bli flytende på middels varme, uten å bli brunt. Hell i eggene.", "Dra kantene inn mot midten med stekespaden, så rå egg renner ut. Gjør det i ca. ett minutt.", "Skru av når overflaten fortsatt er litt blank. Ha på fyll og ost.", "Brett sammen, og vent i ett minutt før du deler."], tips: "Egg stivner fra litt over 60 grader. Er panna for varm, blir omeletten brun utenpå og gummiaktig inni. Uten melk: bruk vann, og dropp osten." }), t: "Fire egg blir middag. Verdt å tenke over hvor de kommer fra." },
    `**Slik vet du at den er ferdig:** Den er gul, ikke brun, og blank på toppen idet du bretter. Ettervarmen gjør resten.`
  ], oppg: [
    { grad: 1, sp: "Fakta eller verdi?\n\na) Økologiske høner skal ha minst 4 m² ute.\n\nb) Dyr bør få gå ute.\n\nc) 14,2 % av oppdrettslaksen døde i sjøen i 2025.\n\nd) Billig mat er viktigere enn dyrevelferd.", svar: "a) Fakta. b) Verdi. c) Fakta. d) Verdi." },
    { grad: 2, sp: "Et hønsehus har 450 m² gulv. Hvor mange høner kan bo der hvis de er\n\na) frittgående inne\n\nb) økologiske?\n\nc) Hvor stort uteområde trengs i b?", svar: "a) 450 · 9 = 4050. b) 450 · 6 = 2700. c) 2700 · 4 = 10 800 m², litt mer enn halvannen fotballbane." },
    { grad: 3, sp: "Hvilke av de fem punktene for dyrevelferd blir bedre, og hvilke kan bli dårligere, når høner får gå ute?", svar: "Bedre: naturlig atferd (grave, sandbade, lete etter mat). Kan bli dårligere: sykdom (smitte fra ville fugler) og frykt (rovdyr). Ubehag kan gå begge veier, etter været." },
    { grad: 4, sp: "55 millioner laks var 14,2 prosent av laksen i 2025. Omtrent hvor mange fisk hadde dødd hvis målet på 5 prosent var nådd? Hvor mange færre er det?", svar: "Én prosent er ca. 55 : 14,2 ≈ 3,9 millioner. Fem prosent er ca. 19 millioner. Det er omtrent 36 millioner færre." },
    { grad: 4, sp: "En kampanje viser et bilde av én skadet kylling. Skriv to spørsmål som gjør at du vurderer bildet rettferdig, uten å avvise det.", svar: "For eksempel: Hvor ofte skjer dette, og hva viser tallene fra Mattilsynet? Når og hvor er bildet tatt? Bildet kan være sant uten å vise det vanlige, men ett tilfelle kan også være for mye." },
    { grad: 5, sp: "Drøft med de fem stegene: *Bør det være forbudt å kalle egg «frittgående» når hønene aldri er ute?* Skriv høyst 150 ord, og avslutt med det valget ditt koster.", svar: "Et godt svar skiller fakta (ordet betyr at de går løst inne, mange misforstår det) fra verdier (kunder bør ikke lures), nevner bønder, kunder og butikker, vurderer flere valg (forbud, «frittgående inne», tydeligere tekst) og sier hva det koster, for eksempel nye kartonger eller at bønder taper salg." }
  ] },

  { navn: "Kakao og rettferdig handel", ferd: ["mh9-handel"], antall: [1, 1, 1, 1, 1], inn: [
    `*Kakao, 1 kg, 28,50.*

Det er den dyreste linja per kilo nesten hver uke. Kakaoen på Dampen kom fra en grossist i Oslo, som kjøpte den fra en fabrikk i Nederland, som kjøpte bønnene fra et sted Ågot ikke visste navnet på. Det står det ingenting om. Da er det rimelig å spørre: Hvem fikk de 28,50?

### Fra tre til tavle

Kakaotreet vokser bare i varme, fuktige strøk nær ekvator. Fruktene henger rett på stammen. Bønnene inni er bitre og må gjæres, tørkes, brennes og males før de smaker sjokolade.`,
    { f: F.bilde("kakaovei", { navn: true }), t: "De tre første stegene skjer hos bonden. Det er de siste som gir mest penger." },
    { side: F.kart("afrika", { farg: { CI: "oransje", GH: "gul" }, navn: ["CI", "GH"], alt: "Kart over Afrika der Elfenbenskysten og Ghana er farget" }), t: "Elfenbenskysten (CI) og Ghana (GH)." },
    `Over halvparten av all kakao i verden kommer fra to land i Vest-Afrika: **Elfenbenskysten** og **Ghana**. Der dyrkes den på små familiegårder, ofte på størrelse med tre til sju fotballbaner. Selve sjokoladen lages mest i Europa og Nord-Amerika.

En **leverandørkjede** er alle leddene fra råvaren til deg: bonde, oppkjøper, eksportør, skip, fabrikk, grossist og butikk. Hvert ledd skal ha sitt.`,
    { f: plata(), t: "Hver rute er 2 prosent. Andelen til bonden er et anslag fra Fairtrade." },
    { eks: "En sjokolade koster 40 kroner. Hva får bonden? Hva ville den kostet hvis bonden fikk dobbelt så mye, og alle andre fikk det samme som før?", los: ["6 prosent av 40 er $0,06\\cdot 40=2,40$ kr.", "Dobbelt så mye er 4,80 kr, altså 2,40 kr mer.", "Prisen ville blitt $40+2,40=42,40$ kr.", "Bonden får doblet inntekten sin, og du betaler 6 prosent mer. Så enkelt er det ikke i virkeligheten, for ekstra penger må faktisk nå fram gjennom hele kjeden."] },
    `### Når prisen er for lav

En stor undersøkelse fra 2020 anslo at omtrent 1,56 millioner barn var i **barnearbeid** i kakaoområdene i de to landene i 2018–2019. Å hjelpe til litt etter skolen regnes ikke med. Barnearbeid er arbeid som er farlig, eller som går ut over skolen.

Årsaken er oftest fattigdom, ikke at foreldrene ikke bryr seg. En inntekt som er nok til mat, hus, skole og helse, heter **leveinntekt**, og de fleste kakaobønder har mindre enn det.`,
    { f: F.flyt(["Lav pris", "Dårlig råd", "Barn må arbeide", "Mindre skole", "Lav inntekt"], { ring: true }), t: "En ond sirkel. Den kan brytes flere steder." },
    `### Rettferdig handel

**Rettferdig handel** er én måte å bryte sirkelen på. Bøndene får en **minstepris** som gjelder også når verdensprisen faller. I tillegg får de en **premie**, et beløp de selv stemmer over: en skole, en brønn eller nye trær. Merket forbyr barnearbeid, og noen utenfra kontrollerer gårdene.

*Hjelper det?* En studie Fairtrade la fram i 2025, anslo at andelen av bøndene deres i Elfenbenskysten som hadde leveinntekt, økte fra 7 til 24 prosent på to år. Mye av grunnen var at kakaoprisen i verden steg kraftig. Tre av fire tjente altså fortsatt for lite. Kritikere mener at merkene når for få, og at lover og høyere priser betyr mer. Merk også hvem som sto bak studien. Det gjør den ikke gal, men det skal du vite.

### Loven hjelper til

Norge har hatt **åpenhetsloven** siden 2022. Større firmaer må undersøke om noen i leverandørkjeden får menneskerettighetene sine brutt. Alle kan skrive og spørre, også du, og de må svare innen tre uker.`,
    { les: "Spørsmål til en sjokoladeprodusent", tekst: "Hei!\n\nVi er en niendeklasse som lærer om kakao. Hvor kommer kakaoen i sjokoladen deres fra, og hva gjør dere for å unngå barnearbeid? Vi spør etter åpenhetsloven, og ser fram til svar innen tre uker.\n\nHilsen 9B ved Rossvik skole" },
    { feil: "Mange tror at man unngår problemet ved å kjøpe norsk sjokolade.", rett: "Fabrikken kan ligge i Norge, men kakaoen gjør det aldri. Den kommer fra varme land uansett hva som står på papiret." },
    { f: F.oppskrift({ tittel: "Ekte varm kakao", porsjoner: 2, tid: "10 min", bilde: F.mat("varmkakao", { alt: "En kopp varm kakao" }), ting: [[2, "ss", "kakaopulver"], [1.5, "ss", "sukker"], [.5, "dl", "vann"], [4, "dl", "melk"], [1, "krm", "salt"]], utstyr: ["kasserolle", "visp"], steg: ["Rør kakao, sukker, salt og vann til en glatt masse i kasserollen, uten varme.", "Kok opp mens du rører, og la det boble i et halvt minutt.", "Hell i melka. Varm opp til det damper, uten å koke.", "Visp hardt til det skummer, og server med en gang."], tips: "Kakaopulver er fett og stivelse og vil klumpe seg i varm melk. Derfor røres det først ut i litt vann. Havredrikk går like godt." }), t: "To skjeer kakao har reist lenger enn de fleste av oss." },
    `**Smak på forskjellen:** Legg fram to sjokolader med ulikt kakaoinnhold. Knekk, lukt, og la biten smelte på tunga. Les så hvor kakaoen kommer fra, og om den er merket.`
  ], oppg: [
    { grad: 1, sp: "Skriv leverandørkjeden for en banan med minst fem ledd.", svar: "For eksempel: bonde – pakkeri – eksportør – skip – modningslager – butikk – deg." },
    { grad: 2, sp: "En pakke kaffe koster 70 kr, og bonden får 10 prosent. Hvor mye er det? Hvor mye får bonden hvis pakken er på tilbud til 49 kr og andelen er den samme?", svar: "7 kr. På tilbud: 4,90 kr. (I virkeligheten er det ofte butikken eller leverandøren som tar tapet på et tilbud, men presset kan nå bonden senere.)" },
    { grad: 3, sp: "Se på den onde sirkelen. Finn ett tiltak for hvert av tre ulike steder der den kan brytes, og si hvem som kan gjøre det.", svar: "For eksempel: Lav pris: minstepris (kjøpere og merkeordninger). Barn må arbeide: skolemat og gratis skole (myndigheter). Mindre skole: flere skoler og lærere (stat og bistand). Dårlig råd: lån og flere slags avlinger (bønder og banker)." },
    { grad: 4, sp: "«Andelen økte fra 7 til 24 prosent» kan også skrives «over tre ganger så mange» og «76 prosent tjener fortsatt for lite». Regn ut at alle tre stemmer, og si hvem som ville valgt hver av dem.", svar: "24 : 7 ≈ 3,4, og 100 − 24 = 76. Merkeordningen ville kanskje skrevet «over tre ganger så mange», kritikerne «76 prosent». «Fra 7 til 24 prosent» er mest nøytralt, for da ser leseren begge deler." },
    { grad: 4, sp: "Et firma svarer på brevet: «Vi tar menneskerettigheter på største alvor.» Hva mangler? Skriv et oppfølgingsspørsmål som er vanskelig å svare vagt på.", svar: "Det mangler fakta: hvilke land, hvor mange gårder, hva de har funnet og gjort. For eksempel: «Hvor mange prosent av kakaoen deres kan dere spore tilbake til gården, og hvor mange gårder besøkte dere i fjor?»" },
    { grad: 5, sp: "Drøft: *Er det bedre å slutte å kjøpe sjokolade enn å kjøpe sjokolade der noen kan ha blitt utnyttet?* Bruk ordene leveinntekt, leverandørkjede og etterspørsel.", svar: "Slutter mange, faller etterspørselen og prisen, og bøndene kan miste inntekten de har og komme enda lenger fra en leveinntekt. Fortsetter vi uten å spørre, får firmaene ingen grunn til å rydde opp i leverandørkjeden. Mange mener derfor at det er bedre å kjøpe merket og stille krav. Svaret kan være ulikt, men må si noe om følgene for bonden." }
  ] },
