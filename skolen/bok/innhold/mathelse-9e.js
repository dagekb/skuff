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
const varebok = (tittel, l, alt, k = [300, 420, 540]) => { const H = 62 + l.length * 32 + 14; return fig(600, H, R(2, 2, 596, H - 4, "#eef2e2", 4, 1.8, "#9aa886") + seri(l.length + 1, i => strek(`M2 ${62 + i * 32}H598`, "#a9bfa9", 1.2)) + l.map((r, i) => r.length < 2 ? "" : k.slice(0, r.length - 1).map((x, j) => strek(`M${x - 65} ${62 + i * 32}v32`, "#d08c84", 1.2)).join("")).join("") + TX(18, 32, tittel, { s: 20, a: "start", v: 600, serif: true, k: 'font-style="italic"', f: "#2b3a6b" }) + l.map((r, i) => r.map((t, j) => TX(j ? k[j - 1] + 40 : 18, 84 + i * 32, t, { s: 19, a: j ? "end" : "start", v: 500, serif: true, k: 'font-style="italic"', f: "#2b3a6b" })).join("")).join(""), alt, 600); };
Object.assign(B9.v, { varebok, plass });

B9.mer = [...(B9.mer || []), () => [
{ navn: "Maten, dyra og kloden",
  laer: ["bruke fakta og verdier til å drøfte dilemmaer om dyrevelferd", "forklare hvem som tjener på kakaoen, og hva rettferdig handel er", "regne på klimaavtrykket til mat, og vite hva tallene ikke sier", "forklare de fire søylene i matsikkerhet, og hvorfor folk sulter", "lese et regnskap og bruke det som kilde"],
  inn: [
    `Torsdag 16. april ligger vareboka åpen på kjøkkenbenken til 9B. Ågot Brekke hadde pen håndskrift og null sans for tull. Hver uke har fått sin side. Hver vare har fått sin linje.`,
    { f: varebok("Uke 39, 1977", [["", "mengde", "kr"], ["Løk", "11 kg", "2,20"], ["Egg, Ness gård", "9 brett", "19,00"], ["Kjøttdeig", "14 kg", "24,50"], ["Kakao", "1 kg", "28,50"], ["Torsdag: 21 porsjoner (20 solgt + min)"]], "En side fra vareboka, uke 39 i 1977, med løk, egg, kjøttdeig og kakao, og nederst: Torsdag, 21 porsjoner, 20 solgt pluss min", [350, 520]), t: "Noen av linjene i uke 39, med pris per kilo eller brett. Den siste er kokkens." },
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
    { f: stolper([["2023", 16.7, "#e9a08c"], ["2024", 15.4, "#e9a08c"], ["2025", 14.2, "#e9a08c"]], "Andel oppdrettslaks som døde i sjøen: 16,7 prosent i 2023, 15,4 i 2024 og 14,2 i 2025", { enhet: "% av laksen i sjøen som døde", maks: 20, venstre: 80, h: 38, mal: [5, ""] }), t: "14,2 prosent var ca. 55 millioner fisk. Streken er målet, ca. 5 prosent." },
    `### Sakte endringer

Når kravene endres, må fjøs bygges om, og det tar tid. Alle storfe i Norge skal gå i **løsdrift** fra 2034, altså gå fritt i fjøset i stedet for å stå bundet. Kylling som vokser svært raskt, kan få problemer med bein og hjerte. I januar 2026 lovet næringen å slutte med den raskeste rasen innen utgangen av 2027. Det er et løfte, ikke en lov.

### Slik drøfter du et dilemma`,
    { regel: "1. Hva er **spørsmålet**?\n2. Hvem blir **berørt**?\n3. Hva er **fakta**, og hva er **verdier**?\n4. Hvilke **valg** finnes?\n5. Hva velger du, og hva **koster** det?", navn: "Fem steg" },
    { eks: "«Skolekantina bør bare bruke økologiske egg.» Er dette fakta eller verdier? Drøft kort.", los: ["Setningen har ordet *bør*. Den er en **verdi**, altså noe man mener er viktig. Den kan ikke måles.", "**Fakta** som kan sjekkes: Økologiske høner har mer plass og uteområde. Eggene koster mer.", "**Berørt:** hønene, bonden, elevene som betaler, og de som har dårlig råd.", "**Valg:** økologiske, frittgående, færre egg, eller økologiske én dag i uka.", "**Kostnad:** Velger kantina de dyreste, må noe annet bli billigere, eller prisen på eggerøre gå opp. Et godt vedtak sier det høyt."] },
    `### En halvferdig drøfting

Ine har begynt på en drøfting om laks. Fem steg, men det siste mangler.`,
    { tab: [["Steg", "Notatene til Ine"], ["1. spørsmål", "Bør kantina servere oppdrettslaks én gang i uka?"], ["2. berørt", "fisken, de som jobber på anlegget, elevene, villaksen"], ["3. fakta", "mye omega-3 og vitamin D. 14,2 prosent døde i sjøen i 2025"], ["3. verdier", "dyr skal ikke lide. Alle bør få sunn mat"], ["4. valg", "laks, sild, makrell eller bønnegryte"], ["5. vedtak", "?"]] },
    { snakk: "Skriv steg 5 hver for dere, med hva valget koster. Sammenlign etterpå. Er dere uenige om fakta eller om verdier?" },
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
    { side: true, f: F.kart("afrika", { farg: { CI: "oransje", GH: "gul" }, utsnitt: [-2, -20, 26, 16], tekst: [["Elfenbens-", 8.3, -5.6], ["kysten", 6.7, -5.6], ["Ghana", 3.4, -0.6]], alt: "Kart over Vest-Afrika der Elfenbenskysten og Ghana er farget" }), t: "To land i Vest-Afrika." },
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
  { navn: "Klimaavtrykket til maten", ferd: ["mh9-avtrykk"], antall: [1, 1, 1, 1, 1], inn: [
    `*Kjøttdeig, 14 kg. Kikerter, 600 gram.*

Hva er best for klimaet: norsk lam eller importerte linser? Ost eller kylling? Mange tror svaret handler om hvor langt maten har reist. Det gjør det nesten aldri.

For å svare må vi regne på *hele* reisen: jord, gjødsel, fôr, dyr, energi, pakking, frakt og det som blir kastet. Summen kalles **klimaavtrykket**. Enheten er kilo **CO₂-ekvivalenter**. Det betyr at andre klimagasser, som metan og lystgass, er regnet om til den mengden CO₂ som gir samme oppvarming.`,
    { f: stolper([["lam", 33.9, "#c96a58"], ["storfe", 23.7, "#c96a58"], ["ost", 16.5, "#e8c56d"], ["laks", 8.2, "#e9a08c"], ["svin", 6.4, "#e9b3a4"], ["kylling", 5.5, "#f0ddb0"], ["egg", 4.3, "#f3e3b0"], ["hvit fisk", 2.9, "#bcd6ea"], ["belgvekster", 2, "#8fbf7a"], ["korn", 1.9, "#8fbf7a"], ["grønnsaker", 1.1, "#8fbf7a"]], "Klimaavtrykk per kilo mat i Norge: lam 33,9, storfe 23,7, ost 16,5, laks 8,2, svin 6,4, kylling 5,5, egg 4,3, hvit fisk 2,9, belgvekster 2, korn 1,9 og grønnsaker 1,1 kilo CO2-ekvivalenter", { enhet: "kg CO₂-ekvivalenter per kg mat", h: 30 }), t: "Norske tall fra forskningssenteret CICERO (2021). Storfe: kjøtt fra melkekyr." },
    `Kyr, sauer og geiter er **drøvtyggere**. I magen deres bor det bakterier som bryter ned gress og lager metan, og den kommer ut som rap. Derfor ligger lam, storfe og ost øverst. Det trengs omtrent ti liter melk til ett kilo ost.`,
    { eks: "Kjøttkaker til fire (500 g storfekjøttdeig) eller torsdagsretten (160 g linser og 240 g kikerter): Hvor stort er avtrykket av det som gir proteinet?", los: ["Kjøttdeig: $0,5\\cdot 23,7\\approx 11,9$ kg.", "Belgvekster: $0,4\\cdot 2=0,8$ kg.", "Forskjellen er ca. 11 kg CO₂-ekvivalenter på én middag, og kjøttkakene ligger omtrent 15 ganger så høyt.", "Bruk samme undersøkelse for begge, og gjør gram om til kilo først."] },
    `### Frakten

Hvor mye frakten betyr, kommer an på hva maten reiser med. Å frakte ett tonn i én kilometer gir omtrent 1130 gram CO₂ med fly, 200 med lastebil, 50 med tog og 10 med skip.`,
    { eks: "Ett kilo linser reiser 8000 km med skip. Ett kilo kjøttdeig reiser 200 km med lastebil. Hvor mye slipper hver av dem ut på reisen?", los: ["Ett kilo er 0,001 tonn.", "Linsene: $0,001\\cdot 8000\\cdot 10=80$ g.", "Kjøttdeigen: $0,001\\cdot 200\\cdot 200=40$ g.", "Reisen til linsene er dobbelt så stor. Men hele avtrykket er 2000 g for linsene og 23 700 g for kjøttdeigen. *Hva* du spiser, betyr mer enn hvor det kommer fra."] },
    `Unntaket er mat med fly, som fersk asparges eller bær fra andre siden av jorda. **Kortreist** mat kan ha andre fordeler: arbeid i bygda, ferske varer, og at du vet hvem som har laget den.`,
    { sim: "klimamat", o: { vare: "storfe", g: 150 }, t: "Avtrykket til 150 g av hver matvare, omtrent én porsjon kjøtt." },
    `### Per hva?

Ett kilo salat og ett kilo ost gir ikke samme næring. Regner vi per 100 gram *protein* i stedet, blir rekkefølgen en annen: storfekjøttdeig 13,2 kg, ost 6,1, laks 4,1 og egg 3,3. Osten ligger fortsatt høyt, men langt under kjøttet, for den har mer protein i hver kilo. Spør alltid: *Per hva?*

### To riktige tall

To seriøse undersøkelser kan gi ulike tall for samme mat.`,
    { tab: [["Per kilo mat", "Norske tall", "Snitt for verden"], ["Lam", "33,9 kg", "39,7 kg"], ["Storfe fra melkekyr", "23,7 kg", "33,3 kg"], ["Svin", "6,4 kg", "12,3 kg"], ["Kylling", "5,5 kg", "9,9 kg"]], t: "Verdenstall fra Poore og Nemecek (2018). Noen steder hogges skog for å lage beite og dyrke fôr." },
    { feil: "Mange tror at to ulike tall betyr at noen lyver.", rett: "De har målt ulike ting: norske gårder, eller alle verdens gårder. Rekkefølgen er nesten den samme. Bland aldri tall fra to undersøkelser i ett regnestykke." },
    `### Vann og jord

Mat bruker også vann. **Vannavtrykket** til storfekjøtt er mange ganger større enn til poteter og linser, men det meste er regn som faller på åker og beite. Vann betyr mest der det er lite av det. Ris har et høyere klimaavtrykk enn annet korn, fordi bakterier i de våte rismarkene lager metan.

Omtrent tre firedeler av verdens jordbruksjord brukes til husdyr og fôr. Men Norge er spesielt. Bare omtrent 3 prosent av landet er jordbruksjord, og bare en del av den passer til matkorn.`,
    { tab: [["For beitedyr i Norge", "Mot"], ["bruker gress der det ikke kan dyrkes korn", "slipper ut metan"], ["holder landskapet åpent for mange arter", "får også kraftfôr, noe av det importert"], ["gir mat og arbeid i hele landet", "kan komme i konflikt med rovdyr og natur"]], t: "Begge spaltene er sanne. Folk legger ulik vekt på dem." },
    `### Hva virker?

Kast mindre. Spis litt mindre kjøtt fra drøvtyggere. Bruk mer belgvekster, korn, poteter og grønnsaker. Og velg det du faktisk liker, for bare det varer. Her er fredagstacoen, halvveis endret:`,
    { f: stolper([["bare storfe", 9.5, "#c96a58"], ["halvt og halvt", 5.1, "#d9a06a"], ["kylling", 2.2, "#f0ddb0"], ["bare bønner", 0.8, "#8fbf7a"]], "Klimaavtrykk for 400 gram tacofyll: bare storfe 9,5, halvt storfe og halvt bønner 5,1, kylling 2,2 og bare bønner 0,8 kilo", { enhet: "kg CO₂-ekvivalenter for 400 g tacofyll", h: 34 }), t: "Halvparten kjøtt gir litt over halvparten av avtrykket." },
    { f: F.oppskrift({ tittel: "Halv-og-halv-taco", porsjoner: 4, tid: "30 min", bilde: F.rett("taco", { alt: "Taco med fyll" }), ting: [[200, "g", "storfekjøttdeig"], [1, "boks", "svarte bønner eller kidneybønner (400 g)"], [1, "", "løk"], [2, "fedd", "hvitløk"], [1, "ss", "olje"], [2, "ts", "spisskummen"], [2, "ts", "paprikapulver"], [.5, "ts", "chilipulver"], [2, "ss", "tomatpuré"], [1, "dl", "vann"], [.5, "ts", "salt"], "Til", [8, "", "tortillaer"], ["", "", "grønnsaker, lime og rømme"]], utstyr: ["stekepanne", "dørslag"], steg: ["Skyll bønnene. Mos halvparten grovt med en gaffel.", "Varm panna godt. Stek kjøttdeigen i oljen uten å røre det første minuttet, til undersiden er brun.", "Ha i hakket løk og hvitløk, og stek til løken er myk.", "Rør inn krydder og tomatpuré i ett minutt.", "Ha i bønner og vann. La det småkoke i fem minutter, og smak til med salt og lime.", "Varm tortillaene i en tørr panne, og kutt grønnsakene imens."], tips: "Moste bønner binder fyllet, så det ikke faller ut. Si ikke noe før alle har smakt." }), t: "Krydderet er det samme som på posen, men du bestemmer saltet." },
  ], oppg: [
    { grad: 1, sp: "Hvorfor har storfe og sau høyere klimaavtrykk enn gris og kylling?", svar: "De er drøvtyggere. Bakterier i magen lager metan når de bryter ned gress, og metan er en sterk klimagass." },
    { grad: 2, sp: "Regn ut avtrykket for proteinkilden i disse middagene til fire (norske tall):\n\na) 600 g laks\n\nb) 600 g torsk\n\nc) 8 egg à 60 g", svar: "a) 0,6 · 8,2 ≈ 4,9 kg. b) 0,6 · 2,9 ≈ 1,7 kg. c) 0,48 · 4,3 ≈ 2,1 kg." },
    { grad: 3, sp: "Vis at «halvt og halvt» i tacofiguren stemmer: 200 g storfe og 200 g bønner.", svar: "0,2 · 23,7 = 4,74 og 0,2 · 2 = 0,4. Summen er 5,14, altså ca. 5,1 kg." },
    { grad: 4, sp: "En familie på fire bytter 500 g storfekjøttdeig med 400 g belgvekster én gang i uka i et helt år (52 uker). Hvor mye sparer de? En bensinbil slipper ut ca. 0,15 kg CO₂ per km. Hvor mange kilometer tilsvarer det?", svar: "11,85 − 0,8 = 11,05 kg per uke, og 11,05 · 52 ≈ 575 kg i året. 575 : 0,15 ≈ 3800 km." },
    { grad: 4, sp: "En annonse skriver: «Osten vår har lavere klimaavtrykk enn storfekjøtt, og er derfor klimavennlig.» Vurder påstanden med tallene i kapitlet.", svar: "Første del er riktig: 16,5 mot 23,7 kg per kilo, og 6,1 mot 13,2 per 100 g protein. Men osten er blant de høyeste av alle matvarene. Lavere enn det nest høyeste er ikke det samme som lavt. Sammenlign med bønner, egg eller hvit fisk." },
    { grad: 5, sp: "«Vi bør slutte med sau i Norge.» «Vi bør ha mer sau i Norge.» Skriv det sterkeste argumentet for hver, og finn ett spørsmål som fakta kan svare på, og ett som bare verdier kan svare på.", svar: "Slutte: Lam har det høyeste avtrykket per kilo (33,9). Mer: Sau gjør utmarksbeite til mat og holder landskapet åpent. Fakta: Hvor mye metan slipper en sau ut, eller hvor mye kraftfôr får den? Verdier: Hvor mye er et åpent kulturlandskap eller et levende bygdesamfunn verdt?" }
  ] },

  { navn: "Nok mat til alle", ferd: ["mh9-matsikkerhet"], antall: [1, 1, 1, 1, 1], inn: [
    `*Ris: ikke å få. Kokken tar byggryn.* Linja er fra mai 1974.

«HA!» sier Unni så høyt at Bjarne søler kaffe. «Byggryn! Jeg *sa* det!»

I januar trodde klassen at hun husket feil. Det gjorde hun ikke. Hun husket én vår.

I 1972 og 1973 sviktet avlingene flere steder i verden på en gang. Olja ble dyr, og dermed også gjødsel og frakt. Prisen på korn og ris steg til rekordnivå, og Thailand, som pleide å selge mye ris til andre land, stanset salget en periode. På Kafé Dampen betydde det byggryn i bollen. I Bangladesh, Etiopia og Sahel kom tørke eller flom på toppen, og der ble det hungersnød. Høsten 1974 møttes ledere fra hele verden i Roma og lovet at ingen barn skulle legge seg sultne om ti år.

### Hvor mange sulter i dag?

Verden dyrker nok mat til alle. Likevel sultet omtrent **645 millioner mennesker** i 2025, ifølge FN. Det er 7,8 prosent, eller omtrent én av tretten.`,
    { f: stolper([["Afrika", 309, "#e0a63f"], ["Asia", 292, "#8fb8dc"], ["resten av verden", 44, "#cfd3da"]], "Antall mennesker som sultet i 2025: Afrika 309 millioner, Asia 292 millioner og resten av verden 44 millioner", { enhet: "millioner mennesker som sultet i 2025", h: 38, venstre: 190 }), t: "Tall fra FN-rapporten SOFI (2026). I Asia bor det tre ganger så mange som i Afrika, så andelen er mye høyere i Afrika." },
    `### Fire søyler

**Matsikkerhet** betyr at alle, hele tiden, har tilgang til nok, trygg og næringsrik mat. Den hviler på fire søyler. Tar du bort én, faller taket.`,
    { f: F.bilde("matsikkerhet", { navn: true }), t: "Maten må finnes, folk må ha råd, den må kunne brukes trygt, og det må vare." },
    { tab: [["Ordet", "Betyr", "Mangler det når …"], ["matsikkerhet", "nok og god mat, hele tiden", "familien ikke har råd til middag"], ["mattrygghet", "maten gjør deg ikke syk", "kyllingen er rå"], ["selvforsyning", "maten lages i eget land", "alt må importeres"]], t: "Tre ord som ofte blir blandet sammen." },
    `### Hvorfor sulter noen?

Krig er hovedårsaken til de verste krisene. Folk må flykte fra åkrene, veier blir stengt, og prisene stiger. Tørke, flom, fattigdom og kutt i nødhjelp gjør det verre. I 2025 hadde 266 millioner mennesker i 47 land **akutt** mangel på mat, altså så lite at det sto om liv og helse.`,
    { f: F.flyt(["Krig", "Bønder må flykte", "Åkrene ligger brakk", "Lite mat, høye priser", "Sult"]), t: "Fra krig til sult. Hvert ledd kan ta bare noen uker." },
    `**Tilgang** handler om penger. 2,69 milliarder mennesker hadde ikke råd til et sunt kosthold i 2025. Bruker en familie halve inntekten på mat, er et prishopp en katastrofe.`,
    { eks: "To familier kjøper den samme maten for 3000 kr i måneden. Familie A tjener 30 000 kr, familie B 6000 kr. Matprisene stiger med 40 prosent. Hva skjer?", los: ["Maten koster nå $1,4\\cdot 3000=4200$ kr.", "Familie A går fra $3000:30\\,000=10$ prosent til $4200:30\\,000=14$ prosent av inntekten. Det merkes.", "Familie B går fra $3000:6000=50$ prosent til $4200:6000=70$ prosent.", "Familie B har bare 1800 kr igjen til husleie, skole og medisin. *Samme prishopp, helt ulike liv.*"] },
    `Dette gjelder ikke bare land langt unna. Også i Norge har noen for lite penger til mat. Det er ikke noe å skamme seg over, og det finnes hjelp, for eksempel på Nav, hos matsentraler og hos helsesykepleier på skolen.

### Maten som kastes

Samtidig kastet verden omtrent 1,05 milliarder tonn mat i 2022. Det er 19 prosent av maten som når butikker, spisesteder og hjem. Resten av pizzaen din kan ikke sendes til en flyktningleir. Men mindre svinn sparer jord, vann og penger, og når færre konkurrerer om maten, kan den bli billigere.

### Hva hjelper?

**Nødhjelp** og fred redder liv *nå*. På sikt hjelper frø som tåler tørke, vanning, lager, veier, skoler, og at kvinner får eie jorda de dyrker. **Skolemåltider** gir både mat og en grunn til å gå på skolen. Og variasjon er en forsikring: Svikter maisen, kan bønnene klare seg.`,
    { les: "Intervju med en bonde", av: "Tenkt person, laget for øving", tekst: "Tørken har vart i to år. Brønnen er nesten tom, og prisen på mel har doblet seg. Vi har fått frø som tåler mer varme, og nå deler femten familier på en ny vannpumpe." },
    { tab: [["Hjelper nå", "Hjelper på sikt"], ["mat og vann", "vanning og bedre lager"], ["penger til å kjøpe mat", "arbeid og høyere lønn"], ["fred, så hjelpen når fram", "fred, så bønder tør å så"], ["skolemåltid i dag", "utdanning, særlig for jenter"]], t: "Begge spaltene trengs. Den ene kan ikke vente på den andre." },
    { f: F.oppskrift({ tittel: "Skapmiddag: pasta e fagioli", porsjoner: 4, tid: "30 min", bilde: F.mat("hvitebonner", { alt: "Hvite bønner" }), ting: [[2, "ss", "olje"], [1, "", "løk"], [2, "fedd", "hvitløk"], [2, "bokser", "hvite bønner (400 g)"], [1, "boks", "hakkede tomater (400 g)"], [1, "l", "vann"], [1, "", "terning grønnsaksbuljong"], [1, "ts", "tørket rosmarin eller timian"], [3, "dl", "små makaroni"]], utstyr: ["stor gryte", "dørslag"], steg: ["Hakk løk og hvitløk, og fres dem myke i oljen i fem minutter.", "Skyll bønnene. Mos en firedel av dem med en gaffel.", "Ha bønner, tomat, vann, buljong og urter i gryta. La det småkoke i ti minutter.", "Ha i makaronien, og kok den etter tiden på pakka. Rør, for den legger seg på bunnen.", "Smak til. Trenger den syre, har du i en teskje eddik."], tips: "Makaronien suger videre når suppa står. Skal du ha rester, kok den for seg. Uten gluten: glutenfri pasta, eller 2 dl ris og 20 minutter." }), t: "Italiensk bondemat. Alt tåler å stå i skapet i måneder, bortsett fra løken, som holder i uker." },
    `**Slik vet du at den er ferdig:** Suppa er kremet av de moste bønnene, og makaronien har litt motstand. **Tenk som en planlegger:** Hva koster den per person? Hvilke næringsstoffer mangler? (C-vitamin og kalsium. Paprika på boks eller fryst, og litt ost, ville hjulpet.)`,
    { gjor: "**Planlegg** en middag til fire for høyst 80 kroner, med minst 20 g protein og to porsjoner grønt per person.\n\n1. Velg først det som metter, så proteinet, så det grønne.\n2. Finn enhetsprisene i en nettbutikk, og regn ut hva du faktisk bruker av hver vare.\n3. Sammenlign med en annen gruppe: Hvem fikk mest næring for pengene, og hvem ville du helst spist hos?\n4. Hva skjer med planen hvis alt blir 40 prosent dyrere?", navn: "Middag på budsjett" }
  ], oppg: [
    { grad: 1, sp: "Hvilken søyle er borte?\n\na) Maten finnes i butikken, men er for dyr.\n\nb) Avlingen har slått feil i hele landet.\n\nc) Vannet er forurenset, så maten gjør folk syke.\n\nd) Det er nok mat nå, men tomt hver vår.", svar: "a) Tilgang (råd). b) Tilgjengelighet (nok mat). c) Utnyttelse (trygg bruk). d) Stabilitet." },
    { grad: 2, sp: "645 millioner er 7,8 prosent av alle mennesker. Omtrent hvor mange mennesker finnes det da i verden? Hvor mange kilo mat ble kastet per person i 2022, når det bodde 8 milliarder på jorda?", svar: "645 : 0,078 ≈ 8270 millioner, altså ca. 8,3 milliarder. 1,05 milliarder tonn : 8 milliarder ≈ 0,131 tonn = 131 kg per person." },
    { grad: 3, sp: "Forklar hvordan man kan ha mattrygghet uten matsikkerhet, og matsikkerhet uten selvforsyning. Gi ett eksempel på hver.", svar: "Maten kan være helt trygg, men for liten: en familie med en halv boks bønner. Et land kan importere det meste og likevel ha nok mat til alle, som Singapore, så lenge handelen virker og det har råd." },
    { grad: 4, sp: "Etter en flom kan folk få ris eller penger. Når er hva best?", svar: "Ris er best når butikker og veier er ødelagt og det ikke finnes mat å kjøpe. Penger er ofte bedre når markedet virker: Folk velger selv, og lokale bønder og butikker får solgt varene sine." },
    { grad: 4, sp: "Unni husket byggryn, og Rigmor husket ikke noe om det. Bruk vareboka til å forklare at begge kan ha rett, og si hva dette viser om vitner.", svar: "Risen var borte bare en periode i 1974. Unni husker den perioden, Rigmor resten. Et vitne som sier noe annet enn de andre, trenger ikke ta feil. Det kan beskrive en annen tid. Derfor skal man skrive opp alt og stryke først når man har belegg." },
    { grad: 5, sp: "I 1974 lovet verden at ingen barn skulle legge seg sultne om ti år. Skriv et løfte for i dag som er mulig å holde og kontrollere. Ta med hvem, hva, hvor mye og når, og finn det svakeste punktet.", svar: "For eksempel: «Innen 2035 skal alle elever i de 20 fattigste landene få ett gratis skolemåltid hver skoledag, betalt av de 20 rikeste.» Svakheter: krig stenger skoler, barn utenfor skolen får ikke mat, og rike land kan ombestemme seg." }
  ] },
  { navn: "Test deg selv", inn: [
    `Nå vet du hva linjene i en varebok kan fortelle. Da er det på tide å regne. Klassen har én stor fordel: Høsten 1977 strøk Ågot nummer 14 av menyen i fem uker. Det gir et forsøk som er gjort for nesten femti år siden, uten at noen visste det.

### Fem uker med, fem uker uten

I uke 35 til 39 ble nummer 14 servert hver torsdag, og klubben spiste. I uke 40 til 44 satt de på trappa med matpakke. Alt annet på menyen var som før. Milan summerer varene for de to periodene. Er det noe retten brukte mye av, skal tallet falle når den er borte. Er det noe retten ikke hadde i seg, skal tallet stå omtrent stille.`,
    { f: B9.v.varebok("Uke 35–44, 1977", [["", "uke 35–39", "uke 40–44"], ["Løk", "55 kg", "35 kg"], ["Hakket tomat", "40 bokser", "10 bokser"], ["Eddik", "35 dl", "20 dl"], ["Linser", "4,2 kg", "0"], ["Ris", "9,2 kg", "5,0 kg"], ["Makaroni", "10,0 kg", "7,3 kg"], ["Kikerter", "3,0 kg", "0"], ["Hvitløk", "10 hoder", "0"], ["Poteter", "240 kg", "238 kg"], ["Reker", "15 kg", "15 kg"]], "Vareboka i to perioder. Uke 35 til 39 først, uke 40 til 44 sist. Løk 55 og 35 kilo, hakket tomat 40 og 10 bokser, eddik 35 og 20 desiliter, linser 4,2 og 0 kilo, ris 9,2 og 5 kilo, makaroni 10 og 7,3 kilo, kikerter 3 og 0 kilo, hvitløk 10 og 0 hoder, poteter 240 og 238 kilo, reker 15 og 15 kilo", [350, 520]), t: "Vareboka 1977, summert av 9B. Én boks tomat er 800 gram." },
    { tenk: "Stopp her, og finn ut selv: Hvilken vare er den krokete? Hva kan den sure være? Skriv ned svarene før du leser videre.", svar: "Potetene og rekene er nesten uendret, så ingen av dem hørte til i retten. Makaronien falt med 2,7 kg, og den er krokete, glatt og full av stivelse. Eddiken falt med 15 dl, og hvitløken forsvant helt. Den sure er eddik med rå hvitløk, som svir." },
    { eks: "Hvor mye makaroni gikk det med per torsdag, og hvor mye blir det til fire porsjoner? Kokken laget 21 porsjoner. 1 dl makaroni veier 45 g.", los: ["Forskjellen er $10,0-7,3=2,7$ kg på fem torsdager.", "Per torsdag: $2,7:5=0,54$ kg, altså 540 g.", "Per porsjon: $540:21\\approx 26$ g.", "Til fire: $4\\cdot 26=104$ g, og $104:45\\approx 2,3$ dl. Klassen runder av til 2¼ dl."], navn: "Fra varebok til gryte" },
    `«*Makaroni*», sier Ine. «Krokete. Kokes for seg, i mye vann. Vannet har stivelse.»

«Og glipper unna gaffelen», sier Rigmor.

Arnfinn sier ingenting på en stund. «Jeg har fortalt om de rekene i førti år», sier han til slutt.

Thuy blar tilbake i loggen, til siden der hun skrev SÅ LENGE med store bokstaver. Makaroni er laget av hvete. «Oldebarnet ditt», sier hun til Rigmor. «Vi må ha en egen gryte med glutenfri makaroni, og eget dørslag.» Den største feilen de kunne gjort, var å slutte å sjekke da de trodde at de var ferdige.

### Runde 7

De lager tre gryter samme ettermiddag, med 1½, 2¼ og 3 desiliter makaroni. Den sure røres av eddik, vann, salt og revet hvitløk og settes ved siden av, i en liten kopp. *Hver tar selv.*`,
    { f: B9.v.panel([["1½ dl", [3, 3, 2, 4, 3]], ["2¼ dl", [5, 6, 5, 5, 6]], ["3 dl", [4, 4, 3, 4, 4]]], "Poeng for tre mengder makaroni. En og en halv desiliter fikk 3 i snitt, to og en kvart fikk 5,4, og tre desiliter fikk 3,8", "Hvor likt? 1–6"), t: "Runde 7. Mengden fra vareboka vant, uten at noen av de fem visste hvilken det var." },
    `Rigmor spiser opp uten å si et ord. Så skyver hun bollen over bordet.

«En strek til, takk», sier hun.

### Det som fortsatt mangler

Klassen har en rett. De kan lage den til fire eller til førti. Men de vet ikke hva den heter, hvem som laget den, eller hva tegnene betyr. Ine har mistet litt av troen på teorien sin, for makaronien skal jo ha «skru opp», og det skal linsene også. Der står V-en rett vei.

Kristin viser dem to linjer til i vareboka. Den ene står på nesten hver side: *Krydder: kokken ordner selv.* Den andre står bare én gang, med Ågots skrift:`,
    { f: B9.v.varebok("Uke 23, 1975", [["Torsdag 5. juni: Kaffe og kake til alle."], ["Kokken spanderer. Vil ikke si hvorfor."]], "To linjer i vareboka fra uke 23 i 1975: Torsdag 5. juni: Kaffe og kake til alle. Kokken spanderer. Vil ikke si hvorfor.", []), t: "Hva skjedde den dagen?" },
    `«Bursdagen hans?» foreslår Milan.

«Den feiret han i mars», sier Unni. «Det vet jeg, for det var jeg som førte lønningslista.»`
  ], oppg: [
    { grad: 1, sp: "Hvilket ord passer?\n\na) Klimagass fra magen til drøvtyggere.\n\nb) Alle leddene fra bonde til butikk.\n\nc) Et valg der noe godt må velges bort.\n\nd) Nok og næringsrik mat til alle, hele tiden.", svar: "a) Metan. b) Leverandørkjede. c) Dilemma. d) Matsikkerhet." },
    { grad: 2, sp: "Regn ut forskjellen per torsdag for løk, tomat og eddik, slik eksemplet gjør for makaroni.", svar: "Løk: 20 kg : 5 = 4 kg. Tomat: 30 bokser : 5 = 6 bokser. Eddik: 15 dl : 5 = 3 dl." },
    { grad: 3, sp: "Potetene gikk ned fra 240 til 238 kg. Hvorfor kan klassen likevel si at potet ikke var i retten?", svar: "To kilo på fem uker er 0,4 kg per torsdag, altså under 20 g per porsjon. Det er mindre enn vanlig slingring fra uke til uke. Hadde retten hatt potet, ville tallet falt tydelig, som for de andre varene." },
    { grad: 3, sp: "De som satt på trappa, kunne valgt å spise noe annet på menyen de fem ukene. Hvorfor ville vareboka da vært vanskeligere å tolke?", svar: "Da ville andre varer ha økt samtidig, for eksempel ris hvis de tok en annen rett med ris. Forskjellen ville ikke lenger bare vist nummer 14. Fordi de tok med matpakke, var alt annet omtrent likt. Det er regelen om én endring." },
    { grad: 4, sp: "Regn ut klimaavtrykket for proteinkildene i en torsdagsgryte av nummer 14 (0,84 kg linser og 0,6 kg kikerter til 21 porsjoner) og i like mange porsjoner kjøttkaker (2,6 kg kjøttdeig). Bruk norske tall. Hvor mange ganger så stort er det største?", svar: "Nr. 14: 1,44 · 2 ≈ 2,9 kg. Kjøttkaker: 2,6 · 23,7 ≈ 62 kg. Det er omtrent 21 ganger så mye." },
    { grad: 4, sp: "Finn alle kildene klassen har brukt til nå for å vite at den krokete er makaroni. Ranger dem fra sterkest til svakest, og begrunn.", svar: "For eksempel: 1. Vareboka (skrevet samtidig, av en som ikke visste at noen ville lete). 2. Blindtesten (fem personer, tydelig forskjell). 3. Jodprøven (viser stivelse, men passer på mye). 4. Rigmors minne om gaffelen (førti år gammelt, men konkret)." },
    { grad: 5, sp: "Kokken målte aldri i desiliter. Han brukte kaffekoppen uten hank, og den rommer 1½ dl. Regn ut hvor mange *kopper* han brukte per torsdag av linser, ris, makaroni og kikerter. 1 dl linser, ris eller tørre kikerter veier 80 g, og 1 dl makaroni 45 g. Sammenlign med det du ser foran linjene på side 41.", svar: "Linser: 840 g : 80 = 10,5 dl = 7 kopper. Ris: 840 g = 7 kopper. Makaroni: 540 : 45 = 12 dl = 8 kopper. Kikerter: 600 : 80 = 7,5 dl = 5 kopper. Linser og ris har det samme tegnet foran seg, og de andre har hvert sitt." },
    { grad: 5, sp: "Undersøk: Hva skjedde i verden torsdag 5. juni 1975? Finn minst tre hendelser, og vurder hvilken av dem en kokk som het Severin Mansen, kunne hatt grunn til å feire.", svar: "Du finner blant annet at Storbritannia hadde folkeavstemning om EF, og at Suezkanalen åpnet igjen etter å ha vært stengt i nøyaktig åtte år. Hvilken som betyr noe for en kokk i Rossvik, er et åpent spørsmål. Svaret kommer i kapittel 6." }
  ] }
  ],
  sam: ["Dyr har egenverdi. Drøft et dilemma med fem steg: spørsmål, berørte, fakta og verdier, valg, kostnad.", "Bonden får rundt 6 prosent av sjokoladeprisen. Rettferdig handel gir minstepris og premie.", "Mat fra drøvtyggere har høyest klimaavtrykk. Hva du spiser, betyr mer enn hvor langt det har reist.", "Matsikkerhet er nok mat, råd til den, trygg bruk og stabilitet. Krig er hovedårsaken til de verste krisene.", "Når bare én ting er endret, kan forskjellen fortelle hva den betydde."] }
]];
}
