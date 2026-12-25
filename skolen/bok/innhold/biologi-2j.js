/* Biologi 2, kapittel 10. Eksamen og det siste spørsmålet. Eksamensform og hjelpemidler: udir.no, eksamensordningen og hjelpemiddelreglene for våren 2027. Villaksen i 2025 og 2026: Vitenskapelig råd for lakseforvaltning, rapport nr. 22 (2026), og Miljødirektoratet juni til august 2026. Tovdalselva: DN-utredning 2003-5 «Laksen er tilbake i kalkede Sørlandselver» (Reetableringsprosjektet 1997–2002), Miljødirektoratet M-1566 (2019) og fangststatistikk fra Statistisk sentralbyrå, tabell 08991. Sitatet fra Nicolai Wergeland (1811) er gjengitt i DN-utredning 2003-5. Skjellarkivet i Tana: Teno River Atlantic Salmon Scale Archive, Naturressursinstituttet i Finland (Luke), omtalt i prosjektet Everyday Experiments ved Aalto-universitetet. Tegnesakene kommer fra biologi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart } = BOKER["biologi-2"].v;
/* ---------- Kapittel 10 ---------- */
const V3 = "\u2003";
const eksark = () => { const ark = (x, f, a, b, inni) => R(x, 6, 196, 196, "#fffdf6", 6, 2.2) + R(x, 6, 196, 42, f, 6, 2.2) + TX(x + 98, 35, a, { s: 20, f: "#fff" }) + inni + TX(x + 98, 230, b, { s: 17.5, v: 500, f: MORK });
  const linjer = (x, y, n) => seri(n, i => strek(`M${x + 22} ${y + i * 19}H${x + 174 - (i % 3) * 26}`, "#c9c3b2", 2.4));
  const blyant = (x, y) => P(`M${x} ${y}l82 -30 5 13 -82 30 -5 -13Z`, "#e6b04a", 2) + P(`M${x - 8} ${y + 12}l8 -12 5 13Z`, "#4a4438", 1.4);
  const kalk = (x, y) => R(x, y, 70, 88, "#39434d", 6, 2) + R(x + 8, y + 8, 54, 18, "#cfe3d5", 2, 1.2) + seri(12, i => R(x + 9 + (i % 4) * 14, y + 34 + Math.floor(i / 4) * 17, 10, 11, "#e9eef1", 2, .8));
  const konv = (x, y) => R(x, y, 150, 92, "#f3ead6", 5, 2.2, "#8a7450") + strek(`M${x} ${y + 4}L${x + 75} ${y + 48}L${x + 150} ${y + 4}`, "#b9a680", 2) + TX(x + 75, y + 70, "hva er en laks?", { s: 18, f: "#6d5a3c", serif: true });
  return fig(640, 246, ark(6, "#2d6db3", "del 1", "to timer, uten hjelpemidler", linjer(6, 76, 4) + blyant(58, 166)) + ark(222, "#3f8a57", "del 2", "tre timer, med notater", linjer(222, 76, 3) + kalk(286, 100)) + ark(438, "#8a6a4f", "etterpå", "så lenge du vil", konv(461, 70)), "Tre ark: del 1 på to timer uten hjelpemidler, del 2 på tre timer med notater og kalkulator, og til slutt en skjellkonvolutt med spørsmålet «hva er en laks?»", 640); };
/* oppgave 2: enzym med og uten hemmer. Vmaks 120, Km 3 og 9 */
const enzymkurve = () => { const mm = K => Array.from({ length: 61 }, (_, i) => { const x = i / 2; return [x, 120 * x / (K + x)]; });
  return diagram({ x: [0, 30, 5], y: [0, 130, 20], xn: "substrat (mmol/L)", yn: "fart (µmol per minutt)", b: 600, h: 340,
    serier: [{ p: mm(3), f: BLA, punkt: false, glatt: false }, { p: mm(9), f: ROD, punkt: false, glatt: false }],
    ekstra: (X, Y) => strek(`M${X(0)} ${Y(120)}H${X(30)}`, GRA, 2.4, 'stroke-dasharray="8 6"') + TX(X(22), Y(124), "120", { s: 17, f: GRA, v: 500 }) + TX(X(12), Y(109), "forsøk A", { s: 19, f: BLA, a: "end", halo: "#fff" }) + TX(X(20), Y(55), "forsøk B", { s: 19, f: ROD, a: "start", halo: "#fff" }),
    alt: "To kurver som begge flater ut mot 120 mikromol per minutt. Kurve A stiger raskest og når halv fart ved 3 millimol per liter. Kurve B stiger saktere og når halv fart ved 9" }); };
/* oppgave 6: netto fotosyntese ved to CO₂-nivåer */
const LYS = [0, 100, 200, 400, 800, 1200], NETTO = [-2, 3, 8, 15, 20, 21], NETTO2 = [-2, 3.2, 8.4, 17, 27, 31];
const fotokurve = () => diagram({ x: [0, 1200, 200], y: [-5, 35, 5], xn: "lys (µmol fotoner per m² per sekund)", yn: "netto oksygen (mg per time)", b: 620, h: 350,
  serier: [{ p: LYS.map((l, i) => [l, NETTO[i]]), f: GRONN }, { p: LYS.map((l, i) => [l, NETTO2[i]]), f: ORANSJE }],
  ekstra: (X, Y) => strek(`M${X(0)} ${Y(0)}H${X(1200)}`, S, 1.8) + TX(X(880), Y(17), "vanlig luft", { s: 18, f: GRONN, a: "start", halo: "#fff" }) + TX(X(620), Y(29), "dobbel CO₂", { s: 18, f: ORANSJE, a: "end", halo: "#fff" }),
  alt: "To kurver for netto oksygen. Begge starter på minus 2 i mørket. I vanlig luft stiger kurven til 15 ved 400 og flater ut rundt 21. Med dobbel CO₂ følger den den andre opp til 200 og fortsetter til 31 ved 1200" });
/* 10E: genetisk forskjell mellom skjellprøver fra Tovdalselva */
const fstfig = () => soyler([["1910 mot\n1955–56", 0.1, 0, "#9cc68c"], ["1955–56 mot\n1997", 3.9, 0, "#d9705f"]], { maks: 4.5, steg: 1, yn: "genetisk forskjell mellom prøvene (%)", b: 420, h: 280, bb: 86, alt: "To søyler. Forskjellen mellom skjellprøvene fra 1910 og 1955–56 er 0,1 prosent. Mellom 1955–56 og 1997 er den 3,9 prosent" });
const TOVFANGST = [[1993, 38], [1994, 0], [1995, 45], [1996, 40], [1997, 33], [1998, 68], [1999, 0], [2000, 210], [2001, 345], [2002, 303], [2003, 318], [2004, 481], [2005, 1097], [2006, 1651], [2007, 1078], [2008, 1448], [2009, 1583], [2010, 1231], [2011, 2937], [2012, 1905], [2013, 1543], [2014, 1227], [2015, 1727], [2016, 1878], [2017, 1901], [2018, 267], [2019, 2773], [2020, 1881], [2021, 677], [2022, 280], [2023, 1555], [2024, 642], [2025, 350]];
const tovfig = () => diagram({ x: [1993, 2025, 4], y: [0, 3200, 800], xt: v => String(v), xn: "år", yn: "laks fanget i Tovdalselva (kg)", b: 620, h: 330,
  serier: [{ p: TOVFANGST, f: BLA, punkt: false, glatt: false }],
  ekstra: (X, Y) => strek(`M${X(1996)} ${Y(0)}V${Y(3200)}`, GRONN, 2.4, 'stroke-dasharray="7 6"') + TX(X(1997), Y(3050), "kalkingen\nstarter", { s: 17, f: GRONN, a: "start" }) + TX(X(2010), Y(2990), "2937 kg", { s: 17, f: BLA, a: "end", halo: "#fff" }),
  alt: "Fangsten i Tovdalselva var nær null fra 1993 til 1999. Etter at kalkingen startet i 1996, steg den til over tusen kilo fra 2005 og nådde 2937 kilo i 2011. De siste årene svinger den mye, og i 2025 var den 350 kilo" });
/* 10E: de tre svarene, fylt ut */
const svarfig = () => { const sp = (x, t, f, l) => R(x, 6, 204, 236, f, 9, 2.2) + TX(x + 102, 38, t, { s: 21, f: MORK }) + strek(`M${x + 16} 52H${x + 188}`, S, 1.8) + l.map((u, i) => TX(x + 102, 82 + i * 52, u, { s: 17, v: 500, f: MORK })).join("");
  return fig(640, 250, sp(6, "En art", "#cfe3ef", ["én art i hele\nNord-Atlanteren", "samme krav\noveralt", "kan flyttes\nog settes ut"]) + sp(218, "En stamme", "#cfe6d2", ["hver elv har sin", "gener for alder,\nstørrelse og tid", "kan ikke lages\npå nytt"]) + sp(430, "Et sted", "#f3e3c8", ["elva velger hvem\nsom lykkes", "atomene kommer\nfra hav og bekk", "laget av folk\nog av vann"]), "Tre kolonner: En art, En stamme og Et sted, med tre linjer under hver", 640); };
BOKER["biologi-2"].mer = [...(BOKER["biologi-2"].mer || []), () => [
/* ==================== 10 EKSAMEN OG DET SISTE SPØRSMÅLET ==================== */
{ navn: "Eksamen og det siste spørsmålet", f: eksark(),
  laer: ["vite hvordan Biologi 2 blir vurdert, og hva de to eksamensdelene krever", "kjenne igjen hva ordene i en oppgavetekst ber om, og svare på det de spør om", "løse et helt øvingssett i den formen eksamen har, og rette det selv", "forberede deg til en muntlig-praktisk eksamen og vite hva som skiller et godt svar fra et middels", "bruke hele faget på det samme spørsmålet, og svare på det med dine egne ord"],
  inn: [
    `Ni kapitler er lest. Du har regnet på enzymfart, lest kodontabellen, satt opp krysninger, telt arter i en bekk og fulgt et karbonatom fra lufta til et tre og tilbake. Hvert kapittel sa hvilket tema oppgavene kom fra.

Det gjør ikke eksamen. Der får du en tekst, en figur eller en tabell, og du må selv finne ut hvilken del av faget som løser den. Dette kapitlet er en generalprøve på nettopp det: et helt øvingssett i to deler, med fullstendige løsninger, og et eksempel på hvordan en muntlig-praktisk eksamen kan gå.

Til slutt kommer spørsmålet som har ligget under hele boka: Hva er egentlig en laks?`
  ],
  del: [
  { navn: "Før du begynner", ferd: [], km: "KM6291", antall: 0, inn: [
    `Biologi 2 har **én standpunktkarakter**. Den settes av læreren din ut fra det du viser gjennom hele året, ikke bare av prøvene. Faget kan i tillegg trekkes ut til eksamen, og da finnes det to former: **skriftlig eksamen**, som er sentralt gitt og lik for hele landet, og **muntlig-praktisk eksamen med forberedelsesdel**, som lages og sensureres lokalt.

Reglene under gjelder for den skriftlige eksamen våren 2027. De kan bli endret, så slå dem opp på udir.no, og spør læreren din om hva som gjelder på din skole.`,
    { tab: [["", "Del 1", "Del 2"],
      ["Tid", "to timer", "tre timer"],
      ["Hjelpemidler", "skrivesaker og linjal", "egne notater på papir, trykte hjelpemidler og enkel kalkulator"],
      ["Datamaskin", "nei", "nei"],
      ["Måler mest", "om du kan faget utenat", "om du kan bruke faget på noe du ikke har sett før"]], t: "Eksamen våren 2027 er på papir i begge delene. Kalkulatoren må være en enkel vitenskapelig kalkulator, ikke en grafisk eller programmerbar en." },
    `Begge delene er samme dag, og de har hver sin tid. Hjelpemidlene i del 2 er ikke tillatt i del 1. Eksamensveiledningen for faget sier hvordan dagen er lagt opp, og om det følger med formelark eller vedlegg i settet. Les den i god tid.

At eksamen er uten datamaskin, betyr ikke at regneark, simuleringer og enkel programmering er ute av faget. Du møter dem i undervisningen gjennom året, og det du viser der, teller i standpunktkarakteren. Du bør derfor kunne forklare hva en modell eller et kort program gjør, og hva det forutsetter, også når du ikke kan kjøre det.

### Hva som må sitte uten hjelpemidler

Del 1 er to timer der du ikke kan slå opp noe. Det er ikke mange ting som må sitte, men de må sitte helt:

- hva et enzym gjør, og hvordan en kurve for fart mot substratmengde ser ut
- hvor i cellen de fire trinnene i celleåndingen skjer, og hva som kommer ut av hvert trinn
- hva lysreaksjonene og Calvinsyklusen gir fra seg, og hva de krever
- veien fra DNA til mRNA til protein, og hvilken vei du leser en kodontabell
- krysningsskjema, de fire arvegangene i en slektstavle og hvordan du regner enkel sannsynlighet
- Hardy–Weinberg-likningene, og hva de forutsetter
- de fire kreftene som endrer genlageret: utvalg, drift, genflyt og mutasjon
- energistrøm med rundt ti prosent videre per ledd, og trinnene i nitrogenkretsløpet

Resten kan du slå opp i del 2 eller resonnere deg fram til.

### Regn ut hvor lang tid du har

Et sett på 40 poeng på to timer gir tre minutter per poeng. Det samme gjør 60 poeng på tre timer. Tre minutter er kort. En oppgave som gir to poeng, skal ikke ha en halv side.

Den vanligste tabben er å skrive for mye på det du kan, og for lite på det du er usikker på. Begynn derfor alltid med å telle poengene og dele tiden, og hold av minst ti minutter på slutten til å lese gjennom.

### Ordene i oppgaveteksten`,
    { f: lapper([["gjør greie for", "Fortell hva det er, i riktig rekkefølge.", "#cfe3ef"],
      ["forklar", "Fortell hvorfor. Svaret skal ha et «fordi».", "#cfe3ef"],
      ["beregn", "Vis utregningen. Svaret skal ha enhet.", "#cfe6d2"],
      ["bruk figuren", "Les av tall fra figuren, og skriv dem i svaret.", "#cfe6d2"],
      ["vurder", "Ta stilling. Si hva som taler for og imot.", "#f3e3c8"],
      ["drøft", "Flere syn i sin beste form, så en konklusjon.", "#f3e3c8"]],
      "Seks ord som går igjen i oppgavetekster, med hva hvert av dem krever"), t: "Svar på det ordet ber om. Et riktig svar på feil spørsmål gir null." },
    `Legg særlig merke til forskjellen på de to nederste. **Vurder** kan være én linje med en begrunnet konklusjon. **Drøft** krever at du setter fram minst to syn og gir begge den beste utgaven av argumentet deres, før du selv konkluderer. En drøfting der den ene siden får en dum versjon av seg selv, er ikke en drøfting.

### Notatene til del 2

Du har lov til å ta med egne notater på papir. De beste notatene er korte og har tre ting: formlene du ikke kan utenat, en kodontabell og en kjikvadrattabell, og én side med dine egne figurer. Det du må lete etter i tjue minutter, er ikke et hjelpemiddel.

Lag notatene selv. Et ark du har skrevet av fra noen andre, er omtrent like nyttig som en bok du ikke har lest.`,
    { eks: "En oppgave gir fire poeng: «Forklar hvorfor et kjølig vann kan inneholde mer oksygen enn et varmt, og drøft hva en oppvarming på to grader kan bety for laksungene i en liten elv.» En elev svarer: «Kaldt vann har mer oksygen fordi gasser løser seg bedre i kaldt vann. Derfor blir det dårligere for laksen når det blir varmere.» Hvor mange poeng?", navn: "Et svar som ser ferdig ut", los: [
      "**Første setning** er riktig og gir ett poeng. Løseligheten til oksygen synker når temperaturen stiger.",
      "**Forklaringen stopper for tidlig.** Oppgaven spør om laksungene, og da må begge sidene med: Vannet holder mindre oksygen, *og* fisken bruker mer, fordi farten i celleåndingen stiger med temperaturen. To grader kan gi en økning i forbruk på rundt 15 prosent. Her er det ett poeng til å hente.",
      "**Ordet drøft er ikke besvart.** Det finnes forhold som trekker andre veien: Lengre vekstsesong og mer mat kan gi raskere vekst og tidligere smoltifisering, særlig i kalde elver langt nord. Det er ett poeng.",
      "**Konklusjonen mangler.** En drøfting skal ende i en begrunnet konklusjon, gjerne med et forbehold: verst i små, grunne elver om sommeren, der vannet alt er nær grensen.",
      "**Poeng: 1 av 4.** Svaret er ikke galt. Det er for kort, og det svarer bare på det første ordet i oppgaven."] },
    `### Fem vanlige feller

1. Enheten mangler, eller svaret står uten utregning.
2. Figuren er nevnt, men ingen tall fra den er brukt.
3. Alt det eleven kan om temaet, er med, også det oppgaven ikke spurte om.
4. «Drøft» er besvart som «gjør greie for».
5. Siste oppgave er blank, fordi tiden gikk med på den første.`
  ], oppg: [
    { grad: 1, sp: "Hvilke hjelpemidler kan du bruke på del 1 og på del 2 av skriftlig eksamen våren 2027?", svar: "Del 1: bare skrivesaker og linjal. Del 2: egne notater på papir, trykte hjelpemidler og en enkel vitenskapelig kalkulator. Ingen av delene tillater datamaskin." },
    { grad: 2, sp: "Et sett har 60 poeng og tre timer. En oppgave gir 3 poeng. Omtrent hvor lang tid bør du bruke på den, og hvorfor er det lurt å regne slik?", svar: "180 minutter delt på 60 poeng er 3 minutter per poeng, altså omtrent 9 minutter på oppgaven. Regnestykket gjør at tiden fordeles etter hva oppgavene er verdt, i stedet for etter hva du synes er morsomt. Da unngår du at den siste oppgaven blir stående blank." },
    { grad: 3, sp: "Forklar forskjellen på «gjør greie for», «vurder» og «drøft», og gi et kort eksempel på hva hvert av dem krever i et svar om genmodifisert mat.", svar: "Gjør greie for: fortell hva det er, uten å ta stilling. Eksempel: hva genmodifisering er, og hvordan et gen settes inn.\nVurder: ta stilling med en begrunnelse. Eksempel: «Risikoen ved denne planten er liten, fordi endringen bare slår av et gen planten alt har.»\nDrøft: sett fram minst to syn i sin beste form, og konkluder. Eksempel: hensynet til avling og mindre sprøyting mot hensynet til spredning og til at bonden blir avhengig av én leverandør, og så en konklusjon med forbehold." },
    { grad: 4, sp: "En elev har laget notater til del 2 på 40 sider: hele boka i kortform. Vurder notatene, og foreslå hva de bør inneholde i stedet.", svar: "40 sider er for mye. Hjelpemidler som det tar tid å lete i, koster mer tid enn de sparer, og tiden er tre minutter per poeng.\nBedre: 2–4 sider med det du ikke kan utenat. Formler (Hardy–Weinberg, kjikvadrat, fangst og gjenfangst, logistisk vekst), kodontabell, kjikvadrattabell med kritiske verdier, og én side med egne figurer: celleånding, fotosyntese, nitrogenkretsløpet.\nDet du kan utenat, trenger ikke stå der. Det du ikke forstår, hjelper det ikke at står der. Og notatene bør være skrevet av deg selv, fordi det å lage dem er den egentlige nytten." },
    { grad: 5, sp: "«Eksamen uten datamaskin måler ikke det faget faktisk handler om i dag.» Drøft påstanden, og bruk eksempler fra Biologi 2.", svar: "For påstanden: Mye av dagens biologi er databehandling. Sekvensering gir filer på milliarder av baser, bestandsmodeller kjøres som simuleringer, og artsdata hentes fra åpne databaser. Et sett på papir kan ikke prøve om du får et program til å virke, eller om du klarer å hente ut og rydde i et ekte datasett.\nMot påstanden: Det en datamaskin gjør raskt, er regningen. Det som avgjør om svaret er riktig, er om du har valgt riktig modell, vet hva den forutsetter og kan lese resultatet kritisk. Det kan prøves på papir, og uten maskin er det lettere å se om kandidaten selv kan faget. Oppgaver kan dessuten vise kode og be om en forklaring.\nMidt imellom: Standpunktkarakteren dekker det eksamen ikke kan dekke. Eksamen er en stikkprøve av én dag, ikke hele faget.\nKonklusjon (eksempel): Påstanden har et poeng om det praktiske, men skyter over mål. Eksamen prøver om du forstår modellene, og standpunkt prøver resten. Et sett med utskrevet kode og tolking av ekte data er likevel et rimelig krav." }
  ] },
  { navn: "Øvingssett, del 1", ferd: [], km: "KM6287 KM6285 KM6284 KM6283 KM6288 KM6286", antall: 0, inn: [
    `**Del 1: to timer. Hjelpemidler: skrivesaker og linjal.** Settet er på 40 poeng og er laget for denne boka. Ta tiden, legg bort boka, og skriv på papir. Løsningene står etter settet.

### Oppgave 1 (10 poeng)

Velg ett svar på hver av de ti punktene. Hvert riktig svar gir ett poeng.

**a)** Hva gjør et enzym?

**A** Binder substratet og senker aktiveringsenergien${V3}**B** Tilfører reaksjonen energi${V3}**C** Flytter likevekten slik at det dannes mer produkt${V3}**D** Blir brukt opp etter hvert som reaksjonen går

**b)** En hemmer gir høyere $K_m$, men samme Vmaks. Hva slags hemmer er det?

**A** Ikke-konkurrerende${V3}**B** En allosterisk aktivator${V3}**C** Konkurrerende${V3}**D** En som ødelegger enzymet for godt

**c)** Hvor i celleåndingen dannes det mest ATP?

**A** Glykolysen${V3}**B** Oksidativ dekarboksylering${V3}**C** Krebssyklusen${V3}**D** Elektrontransportkjeden

**d)** Hvor kommer oksygenet fra som planten slipper ut?

**A** Fra CO₂${V3}**B** Fra vann${V3}**C** Fra glukose${V3}**D** Fra NADPH

**e)** Templattråden i et gen har sekvensen 3′-TAC-5′. Hva blir det tilsvarende kodonet i mRNA?

**A** TAC${V3}**B** UAC${V3}**C** ATG${V3}**D** AUG

**f)** To friske foreldre er begge bærere av et recessivt, autosomalt allel. Hvor stor er sannsynligheten for at et barn blir homozygot for dette allelet?

**A** 1/2${V3}**B** 1/4${V3}**C** 1/3${V3}**D** 3/4

**g)** I en stor bestand i Hardy–Weinberg-likevekt er 9 % homozygote for et recessivt allel. Hvor stor andel er bærere?

**A** 0,21${V3}**B** 0,30${V3}**C** 0,42${V3}**D** 0,49

**h)** Hvilken prosess henter nitrogen fra lufta og gjør det tilgjengelig for planter?

**A** Nitrogenfiksering${V3}**B** Nitrifikasjon${V3}**C** Denitrifikasjon${V3}**D** Ammonifikasjon

**i)** Vingene til en fugl og til en flaggermus er

**A** homologe som vinger og analoge som forlemmer${V3}**B** analoge som vinger og homologe som forlemmer${V3}**C** analoge på begge måter${V3}**D** homologe på begge måter

**j)** Omtrent hvor stor del av energien i ett trofisk nivå ender i det neste?

**A** 1 %${V3}**B** 50 %${V3}**C** 10 %${V3}**D** 90 %

### Oppgave 2 (6 poeng)

Et enzym er målt to ganger med økende mengde substrat. Forsøk B er det samme enzymet med et stoff tilsatt.`,
    { f: enzymkurve(), t: "Fart mot substratmengde i de to forsøkene. Den stiplete linjen viser verdien begge kurvene nærmer seg." },
    `**a)** Les av Vmaks og $K_m$ for forsøk A. Forklar kort hvordan du finner $K_m$. *(2 p)*

**b)** Hva slags hemmer er tilsatt i forsøk B? Begrunn med begge tallene fra kurven. *(2 p)*

**c)** Forklar med det aktive setet hvorfor virkningen av denne hemmeren blir borte når det er mye substrat. *(1 p)*

**d)** Hvorfor er kurven nesten en rett linje helt i starten? *(1 p)*

### Oppgave 3 (8 poeng)

Den kodende tråden i et kort gen har denne sekvensen:

5′-ATG GAA AAG TTT TGC TAA-3′`,
    { tab: [["Kodon", "Aminosyre", "Kodon", "Aminosyre"],
      ["AUG", "Met (start)", "AGU", "Ser"],
      ["GAA", "Glu", "GCU", "Ala"],
      ["GAG", "Glu", "UGC", "Cys"],
      ["AAG", "Lys", "UGG", "Trp"],
      ["UUU", "Phe", "UAA", "stopp"],
      ["UUG", "Leu", "UGA", "stopp"]], t: "Et utsnitt av kodontabellen. Kodonene leses på mRNA, fra 5′ mot 3′." },
    `**a)** Skriv templattråden, med retning. *(1 p)*

**b)** Skriv mRNA, med retning. *(1 p)*

**c)** Skriv rekkefølgen av aminosyrer. *(2 p)*

**d)** Base nummer 4 i den kodende tråden, en G, byttes ut med T. Hva slags mutasjon er det, og hva blir proteinet? *(2 p)*

**e)** I stedet for byttet i d) blir base nummer 7, en A, borte. Hva slags mutasjon er det, og hva blir de fire første aminosyrene? *(2 p)*

### Oppgave 4 (8 poeng)

I en slektstavle er de fylte symbolene personer med en sjelden egenskap.`,
    { f: F.slektstavle({ par: ["m", "k"], barn: ["m*", { par: ["k", "m"], barn: ["m*", "k", "m"] }] }, { nummer: true }), t: "Firkant er mann, sirkel er kvinne. Generasjonene er nummerert fra toppen." },
    `**a)** Er egenskapen dominant eller recessiv? Begrunn svaret med to bestemte personer i tavlen. *(2 p)*

**b)** Hvilken arvegang passer best, og hvilke kan du utelukke helt? *(2 p)*

**c)** Skriv genotypen til I-2, II-2 og III-2 ut fra arvegangen du valgte. Skriv allelene som opphøyde bokstaver på X. *(2 p)*

**d)** II-2 og II-3 venter et barn til. Hvor stor er sannsynligheten for at det blir en gutt med egenskapen? *(1 p)*

**e)** III-2 får senere barn med en mann som ikke har egenskapen. Hvor stor er sannsynligheten for at det første barnet blir en gutt med egenskapen? *(1 p)*

### Oppgave 5 (8 poeng)

En liten innsjø ligger nedenfor et jorde. Etter noen år med mye gjødsel blir vannet grønt om sommeren, og en morgen i august finner grunneieren død fisk langs land.

**a)** Sett opp hendelsene i riktig rekkefølge, fra gjødselen på jordet til den døde fisken, og forklar hvert trinn med én setning. *(3 p)*

**b)** Hvilket grunnstoff er oftest den begrensende faktoren i ferskvann, og hvorfor har det noe å si for hvilket tiltak som virker? *(2 p)*

**c)** Grunneieren vil la en ti meter bred stripe med gress og trær stå urørt langs bekken. Forklar to måter en slik kantsone virker på. *(2 p)*

**d)** Hvorfor er oksygenmengden i vannet lavest tidlig om morgenen? *(1 p)*

### Løsninger til del 1

Rett settet selv, gjerne med en annen farge. Gi poeng for hvert steg som er riktig, også når det endelige svaret er galt, og skriv ved siden av hva slags feil det var: slurv, noe du ikke forsto, eller noe du ikke rakk.

### Oppgave 1

**a** A${V3}**b** C${V3}**c** D${V3}**d** B${V3}**e** D${V3}**f** B${V3}**g** C${V3}**h** A${V3}**i** B${V3}**j** C

I a er det siste alternativet den vanligste feilen: Enzymet går uendret ut av reaksjonen. I b husker du forskjellen slik: En konkurrerende hemmer kan skyves ut av mer substrat, så toppfarten er i behold, men det trengs mer substrat for å komme halvveis. I g er $q = \\sqrt{0{,}09} = 0{,}3$, $p = 0{,}7$ og $2pq = 0{,}42$. I i er det to spørsmål i ett: Vingene har oppstått uavhengig og er analoge, men forlemmet under dem er arvet fra en felles forfar og er homologt.

### Oppgave 2

**a)** Vmaks er 120 µmol per minutt, der kurven flater ut. $K_m$ er substratmengden ved halv toppfart: 60 µmol per minutt gir $K_m = 3$ mmol/L. *(1 p for hver)*

**b)** En konkurrerende hemmer. *(1 p)* Vmaks er den samme, 120, mens $K_m$ har økt fra 3 til 9 mmol/L. *(1 p)* Begge tallene må være med.

**c)** Hemmeren likner på substratet og passer i det samme aktive setet. De to konkurrerer om de samme setene, og med mye substrat vinner substratet nesten alltid kappløpet. *(1 p)*

**d)** Ved lav substratmengde står de fleste setene tomme, og farten er bestemt av hvor ofte et substratmolekyl treffer et enzym. Dobbelt så mye substrat gir da omtrent dobbelt så mange treff. *(1 p)*

### Oppgave 3

**a)** 3′-TAC CTT TTC AAA ACG ATT-5′ *(1 p, og retningen må stå)*

**b)** 5′-AUG GAA AAG UUU UGC UAA-3′ *(1 p)*

**c)** Met – Glu – Lys – Phe – Cys, og så stopp. *(2 p. Ett poeng hvis bare stoppkodonet er regnet som en aminosyre eller rekkefølgen er snudd.)*

**d)** Den kodende tråden blir ATG TAA …, og mRNA blir AUG UAA … Det andre kodonet er blitt et stoppkodon. Dette er en nonsensmutasjon, og den er en punktmutasjon. *(1 p)* Proteinet blir bare Met, altså ingenting som virker. *(1 p)*

**e)** Mangel på én base gir en leserammeforskyvning. *(1 p)* Rammen blir AUG GAA AGU UUU GCU…, altså Met – Glu – Ser – Phe. *(1 p)* Alt etter feilen er endret, og det er grunnen til at slike mutasjoner som regel er verre enn et bytte av én base.

### Oppgave 4

**a)** Recessiv. II-1 har egenskapen, men begge foreldrene (I-1 og I-2) er uten den. Et dominant allel ville vist seg hos minst én av foreldrene. *(2 p: ett for svaret, ett for en begrunnelse med navngitte personer.)*

**b)** X-bundet recessiv passer best: Alle med egenskapen er menn, og den dukker opp igjen i tredje generasjon gjennom en frisk kvinne, II-2. *(1 p)* Dominant arv, både autosomal og X-bundet, kan utelukkes etter a). Autosomal recessiv kan derimot **ikke** utelukkes av denne tavlen alene, for familien er liten, og to rammede gutter kan være tilfeldig. *(1 p)*

**c)** I-2: $X^AX^a$. Hun må være bærer, siden sønnen II-1 har egenskapen og faren I-1 ikke har den. II-2: $X^AX^a$, siden hun har en sønn med egenskapen. III-2: $X^AX^A$ eller $X^AX^a$, med 1/2 på hver. *(2 p, ett for de to første og ett for at den siste ikke er sikker.)*

**d)** Mor er bærer, far er frisk. Barna blir $X^AX^A$, $X^AX^a$, $X^AY$ eller $X^aY$, hver med 1/4. Sannsynligheten for en gutt med egenskapen er $\\frac{1}{4}$. *(1 p)*

**e)** III-2 er bærer med sannsynlighet $\\frac{1}{2}$, og et barn av en bærer og en frisk mann er en gutt med egenskapen med sannsynlighet $\\frac{1}{4}$. Til sammen $\\frac{1}{2} \\cdot \\frac{1}{4} = \\frac{1}{8}$. *(1 p)*

### Oppgave 5

**a)** *(3 p, ett for hvert par av trinn med riktig forklaring)*

1. Regn vasker nitrogen og fosfor fra jordet ut i bekken og videre til innsjøen.
2. Næringen gir kraftig vekst av planteplankton. Vannet blir grønt.
3. Algene dør og synker. Nedbryterne bruker oksygen når de bryter dem ned.
4. Oksygenet i bunnvannet tar slutt, og fisk som trenger mye oksygen, dør.

**b)** Fosfor. *(1 p)* Det har noe å si fordi tiltaket må treffe det stoffet som begrenser veksten: Å kutte nitrogen alene hjelper lite i en innsjø der algene uansett stanser når fosforet er brukt opp. *(1 p)*

**c)** To av disse gir full uttelling *(1 p for hver)*: Kantsonen tar opp næring i røttene før vannet når bekken. Den holder på jordpartikler, og mye av fosforet sitter bundet til dem. Trærne gir skygge, så vannet holder seg kjøligere og kan holde på mer oksygen. Røttene stabiliserer kanten, så mindre jord raser ut.

**d)** Om natten står fotosyntesen, men celleåndingen går hele døgnet, både i algene selv og i nedbryterne. Da brukes det oksygen uten at det lages noe, og mengden er på sitt laveste rett før det lysner. *(1 p)*`,
    { eks: "En elev svarte dette på oppgave 2b: «Det er en ikke-konkurrerende hemmer, for kurven ligger under hele veien.» Hvor mange poeng, og hva er det eleven ser?", navn: "Kurven som ligger under", los: [
      "**Observasjonen er riktig.** Kurve B ligger under kurve A ved alle substratmengdene på figuren. Det eleven ikke har gjort, er å se hvor kurvene er på vei.",
      "**Testen er høyre kant, ikke midten.** Begge kurvene flater ut mot den samme verdien, 120. En ikke-konkurrerende hemmer senker toppfarten, for den tar enzymer helt ut av spill uansett hvor mye substrat som er til stede.",
      "**Tallene som avgjør:** Vmaks 120 i begge, $K_m$ 3 mot 9. Det er signaturen til en konkurrerende hemmer.",
      "**Poeng: 0 av 2.** Begrunnelsen peker ikke på noen av de to tallene oppgaven ber om, og konklusjonen er gal.",
      "**Lærdom:** Når to kurver skal sammenliknes, les av de samme to tallene på begge, og skriv dem i svaret."] },
    `### Etter settet

Tell poengene, men ikke bare det. Gå gjennom hver oppgave og sett et merke i margen: forsto jeg den, eller gjettet jeg riktig? Og hvor lang tid brukte jeg i forhold til poengene?

Et sett som dette er mest verdt noe andre gangen du går gjennom det. Første runde viser hva du kan. Andre runde, et par dager etter, viser hva du har lært av å rette.`
  ], oppg: [
    { grad: 1, sp: "I oppgave 1 g) var 9 % homozygote for et recessivt allel. Hvor stor andel er homozygote for det vanlige allelet?", svar: "$q = \\sqrt{0{,}09} = 0{,}3$ og $p = 0{,}7$, så $p^2 = 0{,}49$. Altså 49 %. Kontroll: 0,49 + 0,42 + 0,09 = 1,00." },
    { grad: 2, sp: "Lag et femte svaralternativ til oppgave 1 c) som er en vanlig feil, og forklar hvorfor noen velger det.", svar: "Eksempel: «E Krebssyklusen, fordi det er der karbonet blir til CO₂.» Mange velger den fordi syklusen virker som hovedsaken: Det er der glukosen endelig er helt oppbrukt. Men syklusen gir bare noen få ATP direkte. Det den gir mest av, er NADH og FADH₂, og disse leverer elektronene til kjeden, der det meste av ATP-et lages." },
    { grad: 3, sp: "I oppgave 3 e) ble én base borte. Forklar hvorfor det nesten alltid er verre enn å bytte ut én base, og nevn ett unntak.", svar: "Et bytte endrer høyst ett kodon, og på grunn av at koden er degenerert, endrer det ofte ikke engang aminosyren. Når en base blir borte, forskyves leserammen, og alle kodonene etter stedet blir lest feil. Proteinet blir galt fra mutasjonen og ut, og ofte kommer det et stoppkodon for tidlig.\nUnntak: Hvis tre baser (eller et antall som er delelig med tre) blir borte, holder leserammen seg. Da mangler bare én eller noen få aminosyrer, og proteinet kan fortsatt virke. Et bytte kan på sin side være verre enn en forskyvning hvis det lager et stoppkodon helt i starten, slik som i oppgave 3 d)." },
    { grad: 4, sp: "Oppgave 4 b) sier at autosomal recessiv arv ikke kan utelukkes. Hvilke opplysninger ville ha avgjort saken, og hvorfor?", svar: "Tre ting ville avgjort det:\n1. En kvinne med egenskapen. Ved X-bundet recessiv arv må hun da ha en far med egenskapen, og alle sønnene hennes får den. Finnes en rammet kvinne med frisk far, er arvegangen autosomal.\n2. En rammet mann som får en rammet sønn med en frisk kvinne som ikke er i slekt. Ved X-bundet arv kan en far aldri gi egenskapen videre til en sønn, for sønnen får Y fra faren og X fra moren. En rammet far og en rammet sønn peker derfor mot autosomal arv.\n3. Flere generasjoner eller flere familier med samme egenskap. Med bare to rammede gutter kan kjønnsfordelingen være tilfeldig: Sannsynligheten for at to barn med en autosomal egenskap begge er gutter, er 1/4.\nI praksis ville man også sett på om genet er kjent og kartlagt til X-kromosomet." },
    { grad: 5, sp: "Et øvingssett som dette har bare oppgaver fra denne boka. Vurder hvor godt det måler kompetansen i Biologi 2, og foreslå to oppgavetyper som mangler.", svar: "Det settet måler godt: om du kan begrepene, lese en kurve, regne enkle genetikkoppgaver og sette prosesser i riktig rekkefølge. Det er mye av faget.\nDet måler dårlig: om du kan planlegge en undersøkelse selv, behandle rådata med usikkerhet, lese en tekst du ikke har sett før, og ta stilling i en sak der faget ikke gir ett svar.\nTo oppgavetyper som mangler:\n1. En oppgave med et utdrag fra en ekte artikkel eller rapport, der du skal finne hva som er påstand, hva som er data, og hva som mangler for å trekke konklusjonen.\n2. En oppgave der du skal planlegge et forsøk: hva som skal måles, hva som er kontroll, hvor mange gjentak og hva som kan gå galt.\nBegge finnes på ekte eksamen, oftest i del 2, fordi de krever tid og hjelpemidler. En svakhet til: Et sett laget av den som skrev læreboka, bruker de samme ordene som boka. En ekte eksamen gjør ikke det, og det er nettopp derfor du bør øve på oppgaver fra flere kilder." }
  ] },
  { navn: "Øvingssett, del 2", ferd: [], km: "KM6291 KM6285 KM6283 KM6286 KM6290 KM6302 KM6303", antall: 0, inn: [
    `**Del 2: tre timer. Hjelpemidler: egne notater på papir, trykte hjelpemidler og enkel kalkulator.** Settet er på 60 poeng. Skriv utregningene, ikke bare svarene, og husk enhetene. Løsningene står etter settet.

### Oppgave 6 (12 poeng)

Et blad er satt i et lukket kammer med en oksygenmåler. Lyset økes trinnvis, og forsøket kjøres to ganger: én gang i vanlig luft og én gang med dobbel mengde CO₂. Temperaturen er 20 °C i begge.`,
    { f: fotokurve(), t: "Netto oksygen fra bladet. Negative tall betyr at bladet bruker mer oksygen enn det lager." },
    `**a)** Hva viser målingen ved 0 i lys, og hvor stor er brutto fotosyntese ved 400 i vanlig luft? *(2 p)*

**b)** Les av kompensasjonspunktet i vanlig luft, og forklar hva det er. *(2 p)*

**c)** Hvilken faktor begrenser fotosyntesen ved 1200 i vanlig luft? Begrunn med begge kurvene. *(2 p)*

**d)** Målingen ved 400 i vanlig luft ble gjentatt på tre blad: 15,0, 13,6 og 16,4 mg O₂ per time. Regn ut gjennomsnitt, standardavvik og standardfeil. *(3 p)*

**e)** Hva sier standardfeilen som standardavviket ikke sier? *(1 p)*

**f)** Det samme bladet gir 6,0 mg O₂ per time ved 10 °C og 15,0 ved 20 °C, begge ved 400 i lys. Regn ut Q₁₀, og forklar hvorfor dette tallet ikke er Q₁₀ for fotosyntesen alene. *(2 p)*

### Oppgave 7 (12 poeng)

Hos en plante er det to gener med hver sin variant: *A* gir dype fliker i bladet, *a* gir hele blad. *B* gir hårete stengel, *b* gir glatt. En plante som er heterozygot for begge, blir krysset med en plante som er homozygot recessiv for begge. Av 1000 avkom blir resultatet:`,
    { tab: [["Fenotype", "Antall"], ["flikete blad, hårete stengel", "412"], ["hele blad, glatt stengel", "388"], ["flikete blad, glatt stengel", "108"], ["hele blad, hårete stengel", "92"]], t: "Avkom etter testkrysningen." },
    `**a)** Hvorfor brukes en homozygot recessiv plante som den andre forelderen? *(1 p)*

**b)** Hvilke to grupper er foreldretyper, og hvilke er rekombinanter? Hvordan ser du det? *(2 p)*

**c)** Regn ut rekombinasjonsprosenten, og oppgi avstanden mellom genene i centimorgan. *(3 p)*

**d)** Test resultatet mot det som ville kommet ut om genene lå på hvert sitt kromosom. Bruk kjikvadrat. Den kritiske verdien ved 3 frihetsgrader og 5 % er 7,81. Konkluder. *(4 p)*

**e)** Et tredje gen, *C*, ligger 8 cM fra *A* og 28 cM fra *B*. Tegn kartet med de tre genene. *(1 p)*

**f)** Hvorfor kan denne metoden aldri måle en avstand større enn 50 cM? *(1 p)*

### Oppgave 8 (14 poeng)

I en lakseelv blir 500 voksne fisk genotypet på et gen med to varianter, E og L. Resultatet er 180 EE, 220 EL og 100 LL.

**a)** Regn ut frekvensen av hvert allel. *(2 p)*

**b)** Regn ut hvor mange av hver genotype vi ville ventet under Hardy–Weinberg-likevekt. *(2 p)*

**c)** Test avviket med kjikvadrat. Antall frihetsgrader er 1, og den kritiske verdien ved 5 % er 3,84. Konkluder, og si hvilken vei avviket går. *(4 p)*

**d)** Gi to forklaringer på et slikt avvik, og foreslå en måte å skille dem fra hverandre på. *(3 p)*

**e)** Rømt oppdrettslaks har E-frekvens 0,20 og utgjør 8 % av gytefisken hvert år. Regn ut E-frekvensen i elva etter én og etter fem generasjoner, og forutsett at alt annet er likt. *(3 p)*

### Oppgave 9 (10 poeng)

Gytebestandsmålet for en elv er satt til 2,5 egg per kvadratmeter oppvekstareal. Elva har 90 000 m² oppvekstareal. En hunnlaks gyter omtrent 1450 egg per kilo kroppsvekt, og hunnene i denne elva veier i snitt 3,5 kg.

**a)** Hvor mange egg trengs, hvor mange kilo hunnlaks er det, og hvor mange hunner? *(3 p)*

**b)** Et tellekamera registrerer 150 laks på vei opp, og 55 % av dem er hunner. Hvor stort er overskuddet av hunner? *(2 p)*

**c)** Kameraet kan telle opptil 25 % for mange, fordi noen fisk går fram og tilbake. Regn om med det, og vurder hva forvalteren bør gjøre. *(2 p)*

**d)** Etter gytingen dør 45 hunner på 3,5 kg i elva. Fosforet utgjør omtrent 0,4 % av våtvekten. Hvor mye fosfor er det, og hvorfor har det noe å si i en næringsfattig elv? *(2 p)*

**e)** Hvorfor forvaltes laksen med et mål per elv i stedet for én kvote for hele landet? *(1 p)*

### Oppgave 10 (12 poeng)

Velg **enten** A **eller** B. Begge gir like mange poeng.

**A. Laks som er endret med CRISPR.** Et selskap har slått av et gen hos oppdrettslaks slik at fisken blir steril. Målet er at rømt fisk ikke skal kunne gyte med villaks. Fisken er ikke satt i produksjon, og den må godkjennes etter genteknologiloven.

**B. Myra bak gården.** En grunneier har grøftet en myr på 30 dekar for femti år siden og bruker den nå til beite. Kommunen vil betale for å plugge grøftene, slik at myra blir våt igjen og tar opp karbon.

**a)** Gjør greie for metoden eller tiltaket du har valgt, i den rekkefølgen trinnene skjer. *(2 p)*

**b)** Hvilke opplysninger mangler for at saken skal kunne avgjøres faglig? Nevn minst tre. *(2 p)*

**c)** Drøft saken. Minst to syn skal med, hvert i sin beste form, og du skal konkludere. *(6 p)*

**d)** Hva slags nytt resultat ville fått deg til å endre konklusjon? *(2 p)*

### Løsninger til del 2

### Oppgave 6

**a)** I mørket er det ingen fotosyntese, og måleren viser celleåndingen til bladet: 2,0 mg O₂ per time brukt. *(1 p)* Brutto fotosyntese er netto pluss ånding: $15{,}0 + 2{,}0 = 17{,}0$ mg O₂ per time. *(1 p)*

**b)** Kompensasjonspunktet er der brutto fotosyntese akkurat dekker celleåndingen, altså der kurven krysser null. *(1 p)* Kurven går fra −2,0 ved 0 til +3,0 ved 100, altså 5,0 enheter på 100. Null nås ved $\\frac{2{,}0}{5{,}0} \\cdot 100 \\approx 40$ µmol per m² per sekund. *(1 p)*

**c)** CO₂ begrenser. *(1 p)* Begrunnelse: Opp til 200 ligger de to kurvene praktisk talt oppå hverandre, for der er det lyset som mangler, og mer CO₂ hjelper ikke. Ved 1200 ligger kurven med dobbel CO₂ på 31 mot 21, altså nesten 50 % høyere. Når ekstra CO₂ gir mer, er det CO₂ som er flaskehalsen. *(1 p)*

**d)** Gjennomsnittet er $\\frac{15{,}0 + 13{,}6 + 16{,}4}{3} = 15{,}0$ mg per time. *(1 p)*

$$s = \\sqrt{\\frac{0{,}0^2 + 1{,}4^2 + 1{,}4^2}{2}}$$

$$= \\sqrt{1{,}96} = 1{,}4 \\text{ mg per time}$$

*(1 p)*

$$\\text{SE} = \\frac{s}{\\sqrt{n}} = \\frac{1{,}4}{\\sqrt{3}} = 0{,}81 \\text{ mg per time}$$

*(1 p)*

**e)** Standardavviket sier hvor mye de enkelte bladene spriker. Standardfeilen sier hvor sikkert *gjennomsnittet* er bestemt, og den synker når du måler flere blad. Spredningen mellom blad gjør ikke det. *(1 p)*

**f)** $Q_{10} = \\frac{15{,}0}{6{,}0} = 2{,}5$. *(1 p)* Tallet gjelder netto oksygen, og netto er brutto fotosyntese minus celleånding. Begge stiger med temperaturen, og ofte stiger åndingen mest. Q₁₀ for netto blander dermed to prosesser, og for å finne Q₁₀ for fotosyntesen alene måtte vi målt åndingen i mørket ved begge temperaturene og lagt den til. *(1 p)*

### Oppgave 7

**a)** Den homozygot recessive forelderen kan bare gi *ab*. Da viser fenotypen til hvert avkom direkte hvilken kjønnscelle som kom fra den heterozygote, og vi slipper å gjette genotyper. *(1 p)*

**b)** Foreldretypene er de to store gruppene, 412 og 388, altså *AB* og *ab*. Rekombinantene er de to små, 108 og 92. *(1 p)* Vi ser det på antallet: Uten kobling ville alle fire vært like store, og rekombinanter kan aldri bli flere enn foreldretypene når genene ligger på samme kromosom. *(1 p)*

**c)** $\\frac{108 + 92}{1000} = \\frac{200}{1000} = 0{,}20$, altså 20 % rekombinasjon. *(2 p)* Det svarer til 20 cM. *(1 p)*

**d)** Uten kobling ville de fire gruppene vært like store, altså 250 av hver. *(1 p)*

$$\\chi^2 = \\frac{162^2 + 138^2 + 142^2 + 158^2}{250}$$

$$= 104{,}98 + 76{,}18 + 80{,}66 + 99{,}86$$

$$= 361{,}7$$

*(2 p)* 361,7 er mye større enn 7,81, så vi forkaster at genene fordeles uavhengig. De ligger på samme kromosom, 20 cM fra hverandre. *(1 p)*

**e)** Avstandene legges sammen bare én vei: $8 + 20 = 28$. Kartet blir *C*, så 8 cM, så *A*, så 20 cM, så *B*. *C* ligger altså ytterst, på motsatt side av *B*. Hadde *C* ligget mellom dem, måtte avstanden til *B* vært $20 - 8 = 12$ cM. *(1 p)*

**f)** Med stor avstand skjer det ofte to overkrysninger mellom genene, og de to opphever hverandre, så avkommet ser ut som en foreldretype. Målingen blir da for lav, og den nærmer seg 50 %, som er det samme som fri kombinasjon. *(1 p)*

### Oppgave 8

**a)** $p(E) = \\frac{2 \\cdot 180 + 220}{2 \\cdot 500} = \\frac{580}{1000} = 0{,}58$ og $q(L) = 0{,}42$. *(2 p)*

**b)** $p^2 \\cdot 500 = 168{,}2$ EE, $2pq \\cdot 500 = 243{,}6$ EL og $q^2 \\cdot 500 = 88{,}2$ LL. *(2 p. Summen skal bli 500.)*

**c)** *(4 p: ett for oppsettet, to for regningen, ett for konklusjonen)*

$$\\chi^2 = \\frac{11{,}8^2}{168{,}2} + \\frac{23{,}6^2}{243{,}6} + \\frac{11{,}8^2}{88{,}2}$$

$$= 0{,}828 + 2{,}286 + 1{,}579 = 4{,}69$$

4,69 er større enn 3,84, så avviket er større enn tilfeldighetene alene forklarer. Vi forkaster Hardy–Weinberg. Avviket går mot **for få heterozygote**: 220 mot 243,6 ventet, altså 0,44 mot 0,49 i frekvens. Legg merke til at 4,69 ikke er langt over grensen: Med en litt mindre prøve ville det samme mønsteret ikke vært signifikant.

**d)** *(3 p: ett for hver forklaring og ett for hvordan de skilles)*

1. Prøven blander to bestander. Hvis fisken gyter på to steder i vassdraget, og de to gruppene har ulike allelfrekvenser, får en felles prøve alltid for få heterozygote.
2. Paring mellom slektninger i en liten bestand gir det samme utslaget.

Slik skiller du dem: Ta prøver på hver gyteplass og test hver for seg. Er hver gruppe i likevekt, var det blanding. Se også på flere gener: Blanding gir underskudd på alle gener samtidig, mens utvalg mot heterozygote bare ville virket på det ene.

**e)** Hvert år er 92 % av gytefisken fra elva og 8 % fra oppdrett:

$$p_1 = 0{,}92 \\cdot 0{,}58 + 0{,}08 \\cdot 0{,}20 = 0{,}550$$

*(2 p)* Etter *t* generasjoner er $p_t = 0{,}20 + (0{,}58 - 0{,}20) \\cdot 0{,}92^t$, som for $t = 5$ gir

$$p_5 = 0{,}20 + 0{,}38 \\cdot 0{,}659 = 0{,}45$$

*(1 p)* Frekvensen nærmer seg 0,20, altså verdien hos dem som kommer utenfra.

### Oppgave 9

**a)** $90\\,000 \\cdot 2{,}5 = 225\\,000$ egg. *(1 p)* $\\frac{225\\,000}{1450} = 155$ kg hunnlaks. *(1 p)* $\\frac{155}{3{,}5} = 44{,}3$, altså 45 hunner. *(1 p)*

**b)** $150 \\cdot 0{,}55 = 82{,}5$, altså 82 hunner. *(1 p)* Overskuddet er $82 - 45 = 37$ hunner. *(1 p)*

**c)** Det virkelige tallet kan være $\\frac{150}{1{,}25} = 120$ laks, altså 66 hunner og et overskudd på 21. *(1 p)* Forskjellen mellom 37 og 21 er stor nok til å endre hva som er forsvarlig. Forvalteren bør regne med det laveste anslaget, sette kvoten etter det, og helst åpne for fiske i to trinn: en liten kvote tidlig og en vurdering i midten av sesongen, når flere fisk er talt. *(1 p)*

**d)** $45 \\cdot 3{,}5 = 157{,}5$ kg fisk, og $157{,}5 \\cdot 0{,}004 = 0{,}63$ kg fosfor. *(1 p)* Fosforet kommer fra havet og er ofte det stoffet som begrenser veksten i en næringsfattig elv. Det går inn i alger og insekter og ender i neste generasjon laksunger. Færre gytefisk betyr derfor ikke bare færre egg, men også mindre mat. *(1 p)*

**e)** Fordi hver elv har sin egen bestand med sin egen størrelse og sin egen tålegrense. En nasjonal kvote kunne vært oppfylt ved å fiske hardt i noen få elver og tømme nettopp dem. *(1 p)*

### Oppgave 10

Her finnes ingen fasit, men det finnes krav til svaret. Et svar til topps har med alle de fire punktene under. Under står momenter for begge valgene.

**A. Steril laks.** *(a)* Et gen som trengs for å lage kjønnsceller, slås av med CRISPR i det befruktede egget. Fisken vokser normalt, men blir steril. Stamfisken må derfor lages på en egen måte: Egget får tilført ferdig mRNA fra genet samtidig med klippet, slik at fisken blir fruktbar, mens ungene arver klippet og blir sterile.

*(b)* Det som mangler: hvor sikkert steriliteten virker (andelen som likevel blir fruktbar), om fisken har dårligere velferd eller helse, hvor godt den vokser, hva som skjer hvis den rømmer og konkurrerer om mat og plass uten å gyte, og om noen uavhengig instans har gjentatt forsøkene.

*(c)* De beste argumentene på hver side: **For:** Genflyt fra rømt oppdrettslaks er en av de største truslene mot villaksen, og steril fisk fjerner den trusselen ved kilden, ikke med nye forbud. Endringen er å slå av et gen fisken alt har, ikke å sette inn noe fra en annen art. **Mot:** Vi løser et problem laget av oppdrettsnæringen med enda et teknisk grep, i stedet for å redusere mengden fisk i sjøen. Steril fisk kan ha dårligere velferd, og en tillatelse kan gjøre det lettere å vokse videre. Dessuten er ikke lus, utslipp og sykdom løst. **Konklusjon** kan gå begge veier, men må være begrunnet, for eksempel: forsvarlig å prøve i lukkede anlegg, med krav om måling av velferd og om at steriliteten er nær fullstendig, men ikke som grunnlag for økt produksjon.

*(d)* Nytt som ville endret konklusjonen: dokumentert dårligere velferd, eller at en større andel enn ventet viser seg fruktbar.

**B. Myra.** *(a)* Grøftene plugges, vannstanden stiger, oksygenet i torven går ned, nedbrytingen bremser, torvmosen kommer tilbake, og karbonlageret slutter å lekke.

*(b)* Det som mangler: hvor mye karbon myra taper i dag, hvor fort utslippet stopper, hvor mye metan som kommer når den blir våt igjen, hva beitet er verdt for gården, og hva pluggingen koster.

*(c)* **For:** Et grøftet myrareal slipper ut karbon hvert eneste år, og å stoppe en utslippskilde er sikrere enn å plante noe som kanskje binder karbon om femti år. Myra demper også flom og tar vare på arter. **Mot:** Grunneieren mister beite, og mat produsert her er mat som ikke må produseres et annet sted. Metanutslippet øker de første årene, så gevinsten kommer sent. Pengene kunne gitt større kutt et annet sted. **Konklusjon** med begrunnelse, for eksempel: tiltaket er godt hvis utslippet fra myra er målt og erstatningen er reell, men kommunen bør regne på kroner per tonn og sammenlikne med andre tiltak.

*(d)* Nytt som ville endret konklusjonen: målinger som viser at metanutslippet blir stort og varer i tiår, eller at myra alt er så nedbrutt at den knapt lekker karbon.`,
    { eks: "En elev svarte dette på oppgave 8 c): «χ² = 4,69 > 3,84. Bestanden er ikke i Hardy–Weinberg-likevekt. Det betyr at det foregår naturlig utvalg på dette genet.» Hvor mange av de fire poengene?", navn: "Konklusjonen som gikk ett skritt for langt", los: [
      "**Regningen er riktig** og sammenlikningen med den kritiske verdien er riktig. Det er tre poeng.",
      "**Første del av konklusjonen er riktig:** Avviket er større enn tilfeldigheter alene forklarer.",
      "**Andre del er ikke riktig.** Testen sier at *minst én* av forutsetningene for Hardy–Weinberg svikter. Forutsetningene er fem: stor bestand, tilfeldig paring, ingen mutasjon, ingen inn- eller utvandring og ingen forskjell i antall avkom mellom genotypene. Utvalg er bare én av dem, og her er ikke-tilfeldig paring eller blanding av to bestander langt mer nærliggende, siden avviket er et underskudd på heterozygote.",
      "**Svaret sier heller ikke hvilken vei avviket går**, som oppgaven ber om.",
      "**Poeng: 3 av 4.** En test forkaster en modell. Den peker ikke ut hvilken av forutsetningene som sviktet."] },
    `### Etter settet

Legg sammen poengene fra begge delene: 100 til sammen. Men tallet er ikke det viktigste. Gå gjennom settet en gang til og sorter feilene i tre bunker.

**Slurv.** Enhet glemt, feil på kalkulatoren, lest oppgaven for fort. Dette løses med ro og med å lese svaret en gang til, ikke med mer lesing.

**Hull.** Noe du rett og slett ikke kunne. Skriv det opp, slå det opp, og lag deg en setning du kan utenat.

**Rakk ikke.** Her er problemet tidsbruk, og det løses med å dele tiden etter poengene før du begynner.`
  ], oppg: [
    { grad: 1, sp: "I oppgave 6 var celleåndingen 2,0 mg O₂ per time og netto 20,0 ved 800 i lys. Hvor stor var brutto fotosyntese?", svar: "Brutto = netto + celleånding = 20,0 + 2,0 = 22,0 mg O₂ per time." },
    { grad: 2, sp: "I oppgave 7 var rekombinasjonsprosenten 20. Hvor mange av 1000 avkom ville du ventet i hver av de fire gruppene hvis avstanden hadde vært 5 cM i stedet?", svar: "5 cM betyr 5 % rekombinanter, altså 50 avkom fordelt på to grupper: 25 og 25. Foreldretypene deler de resterende 950: 475 og 475. Jo tettere genene ligger, desto skjevere blir fordelingen." },
    { grad: 3, sp: "I oppgave 8 e) nærmet E-frekvensen seg 0,20. Forklar hvorfor den aldri kommer helt dit, og regn ut hvor mange generasjoner som trengs for å komme halvveis fra 0,58 til 0,20.", svar: "Hver generasjon fjerner 8 % av forskjellen til 0,20, altså blir det alltid igjen 92 % av det som var. Forskjellen blir mindre og mindre, men aldri null, på samme måte som en halvering aldri treffer null.\nHalvveis betyr at forskjellen 0,38 er blitt 0,19, altså $0{,}92^t = 0{,}5$. Da er $t = \\frac{\\lg 0{,}5}{\\lg 0{,}92} = \\frac{-0{,}301}{-0{,}0362} = 8{,}3$, altså litt over åtte generasjoner. For laks med fire år per generasjon er det rundt 33 år.\nI virkeligheten vil utvalg trekke den andre veien, fordi avkom etter oppdrettslaks klarer seg dårligere i elva." },
    { grad: 4, sp: "Oppgave 9 brukte 1450 egg per kilo hunnlaks og 0,4 % fosfor. Vurder hvor mye svarene avhenger av disse to tallene, og hvordan du ville oppgitt usikkerheten i en rapport.", svar: "Eggtallet går rett inn i svaret: Antall hunner er egg delt på eggtall per kilo delt på vekt. Er det virkelige tallet 1300 i stedet for 1450, trengs 173 kg i stedet for 155, altså 50 hunner i stedet for 45. Et avvik på 10 % i eggtallet gir 10 % i antall hunner. Svaret er altså like usikkert som det dårligste tallet som er brukt.\nFosforandelen virker bare på deloppgave d), og der er svaret uansett et anslag: 0,63 kg. Med 0,3 til 0,5 % blir det 0,47 til 0,79 kg.\nI en rapport ville jeg oppgitt et intervall i stedet for ett tall, skrevet hvor hvert tall kommer fra, og vist hva svaret blir med det laveste og det høyeste anslaget. Et tall uten kilde og uten usikkerhet ser sikrere ut enn det er." },
    { grad: 5, sp: "Både oppgave 8 og oppgave 10 A handler om rømt oppdrettslaks, men på hver sin måte. Forklar hva de to oppgavene kan og ikke kan svare på, og hvorfor faget trenger begge.", svar: "Oppgave 8 er målbar. Den gir et tall for hvor fort genlageret i elva endres når 8 % av gytefisken kommer utenfra, og modellen kan etterprøves med prøver fra elva over tid. Den sier ingenting om hva som bør gjøres, og den forutsetter at alt annet er likt, noe det ikke er: Avkom etter oppdrettslaks overlever dårligere, og innblandingen varierer mye fra år til år.\nOppgave 10 A er en avveining. Den kan ikke regnes ut, for den inneholder verdier: hvor mye vekt vi gir villaksen mot arbeidsplasser, hvor mye vi tåler av risiko, og hva vi mener om å endre arvestoffet til et dyr.\nFaget trenger begge fordi den ene uten den andre blir gal. Tall uten verdier gir ingen beslutning: Et tall om hvor fort frekvensen endres, sier ikke om det er greit. Verdier uten tall gir heller ingen god beslutning: En mening om rømt laks uten å vite hvor mye som rømmer og hva det gjør, er en mening om ingenting. Biologien sier hva som skjer. Den sier ikke hva vi skal ville." }
  ] },
  { navn: "Muntlig-praktisk eksamen", ferd: [], km: "KM6291 KM6284 KM6302", antall: 0, inn: [
    `Blir Biologi 2 trukket ut, kan eksamen også være **muntlig-praktisk**. Den lages og sensureres lokalt, og den har en forberedelsesdel. Hvor lang forberedelsestiden er, hvilke hjelpemidler du har i den, og hvordan selve dagen er lagt opp, bestemmes av skolen. Spør læreren din i god tid, og tro ikke på det noen sier at de gjorde på en annen skole i fjor.

Biologi 1 har bare denne formen, og hvis du leste boka for det faget, kjenner du oppbyggingen. Her ser vi derfor bare på det som er nytt i Biologi 2: Temaene er tyngre, og flere av dem egner seg for et datamateriale i stedet for et forsøk. Drøfting teller mye, for ordet står i mange av kompetansemålene.`,
    { f: flytkort([["tema\nutdeles", "#e8eef3"], ["forberedelse", "#cfe3ef"], ["praktisk\ndel", "#cfe6d2"], ["samtale", "#f3e3c8"], ["vurdering", "#efe0e0"]], { alt: "Tema utdeles, forberedelse, praktisk del, samtale, vurdering" }), t: "Rekkefølgen er som regel denne. Hvor mye tid hvert ledd får, bestemmes lokalt." },
    `### Et tema som kan komme

Slik kan arket du får utlevert, se ut.`,
    { les: "Tema: Er dette laksen fra vår elv?", tekst: "Praktisk del: Du får bilde av en gelelektroforese med en størrelsesstige og prøver fra fire laksunger, og et kort sammendrag av en undersøkelse der 30 unger fra hver av tre elver er genotypet. Gjør rede for metodene som er brukt, og tolk resultatet.\n\nSamtale: Hva en slik undersøkelse kan og ikke kan svare på, og hvordan kunnskapen brukes i forvaltningen." },
    `### Forberedelsen

Tre råd som gjelder særlig i Biologi 2.

**Velg ett tall per påstand.** «Rømt oppdrettslaks påvirker villaksen» er en påstand alle kan si. «I 2025 ble det meldt om rundt 43 000 rømte laks, og innblanding er påvist i mange bestander» er en påstand med tyngde. Ett tall per hovedpåstand er nok, og det må du kunne stå for.

**Lag én figur du kan tegne mens du snakker.** Ikke fem. Den ene bør være den du vil bruke uansett hvor samtalen går.

**Skriv ned tre spørsmål du håper å få.** Det tvinger deg til å tenke gjennom hvor temaet grenser mot resten av faget, og de spørsmålene kommer ofte.

### To svar på det samme spørsmålet

Sensor spør: «Du sier at DNA viser hvilken elv ungen kommer fra. Hvordan kan det ha seg?»`,
    { les: "Et middels svar", tekst: "Fordi hver elv har sin egen laksestamme. De har levd adskilt lenge, og da blir de genetisk forskjellige. Når vi tar en DNA-prøve av ungen og sammenlikner med prøver fra de tre elvene, ser vi hvilken den likner mest på. Det er slik de gjør det når de skal finne ut hvor rømt oppdrettslaks har blitt av.", },
    { les: "Et godt svar", tekst: "Laksen går tilbake til elva den ble født i, og gyter der. Det gjør elvene til nesten lukkede bestander. I et norsk merkeforsøk fra 1890-årene ble 221 av 6708 laks fanget igjen, og de som ble tatt i en elv, var nesten alle tilbake i den de var merket i. Over mange generasjoner gir drift og ulikt utvalg forskjeller i allelfrekvensene, og de forskjellene kan måles. Vi ser ikke på ett gen, men på mange steder i arvestoffet samtidig, for hvert enkelt sted gir et altfor usikkert svar. Så regner vi ut hvilken av de tre bestandene prøven mest sannsynlig kommer fra. To ting må være på plass for at det skal virke: Elvene må faktisk være forskjellige nok, og vi må ha gode referanseprøver fra alle elvene det kan være snakk om. Mangler referansen fra den rette elva, får vi likevel et svar, og det blir feil.", },
    `Alt i det første svaret er riktig. Forskjellen mellom de to er likevel ikke mengden ord. Det gode svaret har fire ting det middels svaret mangler:

1. **Årsaken bak årsaken.** Hvorfor er elvene forskjellige? Fordi laksen vender tilbake, og fordi drift og utvalg da får virke hver for seg.
2. **Et tall.** Gjenfangstene i merkeforsøket gjør påstanden etterprøvbar, og eleven vet hva tallet er et tall på.
3. **Metoden, med en begrunnelse.** Mange steder i arvestoffet, fordi ett sted er for usikkert.
4. **Grensen for metoden.** Mangler referansen, blir svaret galt uten å se galt ut.

Det siste punktet er det som oftest skiller en god karakter fra en meget god. Alle kan si hva en metode gjør. Den som kan si hva den ikke gjør, har forstått den.

### Hvor samtalen går videre

Fra et tema som dette kan sensor gå nesten hvor som helst i faget. Vanlige neste skritt:

- Hvordan kommer DNA-et fram i gelen? Da må du kunne PCR og hva gelen sorterer etter.
- Hvorfor er innavl et problem i en liten bestand? Da er du i genetikk og evolusjon.
- Hva sier genteknologiloven om å endre arvestoffet til et dyr? Da er du i regelverket og etikken.
- Hvordan ville du planlagt en undersøkelse av dette selv? Da er du i metode, og det er ofte her samtalen ender.

Forbered deg på overgangene, ikke bare på temaet. Og si fra når du går fra fag til mening: «Dette er ikke noe biologien svarer på, men jeg mener …» Den setningen er et faglig trekk, ikke en innrømmelse.`,
    { eks: "Sensor spør: «Kan dere være sikre på at ungen kommer fra elv B?» Eleven svarer: «Ja, for prøven likner mest på elv B.» Hva mangler?", navn: "Sikker, sa eleven", los: [
      "**Svaret er en gjentakelse** av resultatet, ikke en vurdering av det. Spørsmålet handler om sikkerhet.",
      "**Det som burde vært med:** Hvor stor forskjell er det mellom elvene? Ligger de tett, er det ikke mulig å skille dem.",
      "**Antall steder i arvestoffet** avgjør hvor presist svaret blir. Få steder gir et svar som kan være tilfeldig.",
      "**Og den viktigste:** Alle de tre elvene er med i sammenlikningen, men hva om ungen kommer fra en fjerde elv som ikke er prøvetatt? Da peker metoden likevel på den av de tre som likner mest.",
      "**En god avslutning** er å si hva som ville gjort svaret sikrere: flere referanseelver og flere markører."] }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på at en eksamen er lokalt gitt og sentralt gitt?", svar: "Lokalt gitt betyr at skolen eller fylket lager oppgaven og vurderer besvarelsen. Sentralt gitt betyr at oppgaven er den samme for hele landet og blir sensurert av eksterne sensorer. Muntlig-praktisk eksamen er lokalt gitt, skriftlig eksamen er sentralt gitt." },
    { grad: 2, sp: "Nevn to ting det gode svaret i teksten hadde, som det middels svaret manglet, og forklar hvorfor de teller.", svar: "To av disse: et tall (gjenfangstene i merkeforsøket), som gjør påstanden etterprøvbar; årsaken bak årsaken (at laksen vender tilbake til elva, slik at bestandene blir nesten lukkede); begrunnelsen for metoden (mange steder i arvestoffet fordi ett er for usikkert); og grensen for metoden (feil svar hvis referanseelva mangler).\nDe teller fordi vurderingen i faget ikke bare er om du kan hva noe er, men om du kan forklare hvorfor, vise hvordan vi vet det, og si hva vi ikke vet." },
    { grad: 3, sp: "Du får temaet «Enzymer og temperatur», med et forsøk der katalase fra potet måles ved fire temperaturer. Lag en disposisjon på fem punkter til presentasjonen.", svar: "1. Hva et enzym gjør: senker aktiveringsenergien, blir ikke brukt opp, virker på ett substrat på grunn av formen på det aktive setet.\n2. Hva som skjer når temperaturen stiger: molekylene beveger seg raskere, flere treff per sekund, farten øker. Q₁₀ på omtrent 2 i det området.\n3. Hva som skjer over en grense: de svake bindingene som holder formen, ryker, det aktive setet mister formen, og enzymet denatureres. Kurven faller brått, ikke jevnt.\n4. Forsøket: hva jeg målte, hvordan, hvor mange gjentak, hva kontrollen var, og hvilke feilkilder som er størst (temperaturen i røret, mengden potet, hvor fersk den er).\n5. Hva resultatet betyr, og hva det ikke viser: toppen jeg fant, er toppen for denne målemetoden i dette tidsrommet, ikke nødvendigvis for enzymet i cellen." },
    { grad: 4, sp: "En elev har pugget ti tall til eksamen, men blander dem når sensor spør. Vurder hva som gikk galt, og foreslå en bedre måte å bruke tall på.", svar: "Det som gikk galt: Tallene er pugget hver for seg, uten noe å henge dem på. Et tall uten sammenheng er like vanskelig å huske som et tilfeldig telefonnummer, og under press blandes de.\nBedre: Knytt hvert tall til én påstand du uansett vil si, og til en størrelsesorden du kan resonnere deg fram til. «Omtrent 10 % av energien går videre per ledd» husker du fordi du vet hvorfor: Mye går til varme og til celleånding. Da kan du også si «omtrent» og «i størrelsesorden», som er mer presist enn et falskt eksakt tall.\nTo eller tre tall du kan stå for, er mer verdt enn ti du nesten husker. Og hvis du er usikker, si det: «Jeg husker ikke tallet nøyaktig, men det er rundt 40 prosent, og poenget er at det er langt under halvparten.»" },
    { grad: 5, sp: "En muntlig-praktisk eksamen er kort, og den prøver ett tema av mange i et helt årskurs. Drøft hva en slik eksamen måler godt og dårlig, og foreslå ett grep som ville gjort vurderingen sikrere.", svar: "Måler godt: om du forstår mekanismer, kan bruke faget på noe du ikke har sett før, kan si hvordan vi vet noe, og kan skille fag fra mening. Samtaleformen avslører raskt om kunnskapen er din egen, for sensor kan spørre videre på et hvilket som helst punkt.\nMåler dårlig: bredden. Trekker du et tema du kan godt, ser du bedre ut enn du er, og omvendt. Den måler også dårlig det som tar tid: å planlegge og gjennomføre en undersøkelse over uker, og å skrive en god rapport. Dagsformen og nerver teller mer enn de burde, og lokal sensur gir mindre likhet mellom skoler enn sentral.\nEtt grep: at eleven tar med en kort, selvvalgt mappe fra året, for eksempel én feltundersøkelse og én rapport, som samtalen tar utgangspunkt i. Da prøves også det langvarige arbeidet, og sensor får et grunnlag utenfor selve samtalen. Innvendingen er at sensor ikke kan vite hvem som har skrevet mappen, og derfor må samtalen uansett avgjøre: Det du ikke kan forklare, teller ikke.\nAlternativ: at begge sensorene kommer utenfra, ikke bare den ene. Det koster mer, men gjør karakteren mindre avhengig av det læreren har sett før." }
  ] },
  { navn: "Hva er en laks?", ferd: [], km: "KM6286 KM6290 KM6303 KM6291", antall: 0, inn: [
    `Spørsmålet har stått i margen i ni kapitler. Nå skal det besvares, og svaret kommer fra en elv vi ennå ikke har vært i.

### Der saken sto da boka ble skrevet

Det kom inn omtrent 456 000 villaks til norskekysten i 2025, mot rundt 328 000 året før. Snittet for de fem årene 2021 til 2025 er likevel 59 % lavere enn snittet for 1983 til 1987. 67 % av bestandene nådde gytebestandsmålet sitt i 2025, opp fra 57 % året før, og andelen med svært dårlig status gikk ned fra 50 til 42 %. I Tana steg innsiget fra omtrent 9000 til 18 000 fisk, men bare én av de fjorten delbestandene nådde målet sitt, og elva ble ikke åpnet for fiske i 2026.

Sommeren 2026 ble kilenotfisket i Trondheimsfjorden og Åfjorden stanset, og Gaula, Orkla og Verdalselva ble stengt fra 1. august. Regjeringen varslet 1. juli 2026 en egen stortingsmelding om villaksen.

Tallene over blir gamle. Slå dem opp på nytt i den siste rapporten fra Vitenskapelig råd for lakseforvaltning når du bruker dem.

### Spørsmålet fra første kapittel

I kapittel 1 sto det to spørsmål som boka ikke svarte på: Skal vi redde arten, stammen eller elva først? Og hvis en elv står tom, er det nok å sette ut laks fra en annen?

Det finnes et sted der begge spørsmålene er blitt prøvd i virkeligheten. Ikke som tankeeksperiment, men over hundre år, med regnskap.

### En elv som ble tom

Tovdalselva renner ut i Topdalsfjorden ved Kristiansand. Da den offisielle laksestatistikken startet i 1876, var gjennomsnittlig årsfangst de ti første årene 9560 kg. Rekorden ble satt i 1883 med 17 422 kg, og i årene 1880 til 1883 var Tovdalselva nummer tre blant lakseelvene i landet, både i vekt og i verdi.

Rett ved renner Otra ut i det samme fjordsystemet. Inne i Kristiansandsfjorden møter laksen strømmen fra Otra, og der er fjorden bare halvannen kilometer bred: Fisken må velge om den skal gå opp i Otra eller videre inn i Topdalsfjorden. Likevel skrev Nicolai Wergeland, faren til Henrik Wergeland, i 1811:`,
    { les: "Om laksen i Topdalsfjorden, 1811", tekst: "En Topdals-Lax søger aldrig og findes aldrig i Torridals-Elven, og en Torridals-Lax kommer aldrig i Topdals- eller nogen anden Elv.", av: "Nicolai Wergeland, gjengitt i DN-utredning 2003-5" },
    `Torridalselva er det gamle navnet på Otra. Fiskerne i fjorden kunne se forskjell: Otralaksen var bred og stutt, Tovdalslaksen slankere. To stammer, to former, to elver som munner ut i det samme fjordsystemet. Det er den samme observasjonen Knut Dahl gjorde da han skrev at laksen i ulike elver er «meget forskjellig både av form og av størrelse», og som hele kapittel 1 handlet om.

Så kom den sure nedbøren. Svovel fra Europa gjorde vannet surt, og surt vann løser giftige former av aluminium ut av bakken. Aluminiumet legger seg på gjellene, og smolten tåler det dårligst av alle livsstadiene. Fangstene i Tovdalselva falt: 4088 kg i snitt i tiåret fra 1916, og bare 317 kg i tiåret fra 1956.

Det ble forsøkt å avhjelpe det med fisk. Eieren av Boen bruk fortalte i et avisintervju i 1933 at det i løpet av tjue år var satt ut «hele 20 millioner lakseyngel i elva», men at det i stedet for en lakserik elv «er gått fort den andre veien». Klekkeriet ble drevet videre til omkring 1960. Omkring 1970 var laksebestanden i Tovdalselva tapt.

Legg merke til hva som ikke virket. Tjue millioner yngel i en elv der vannet var giftig, gav ingenting. Det var ikke laks det manglet på. Det var elva.

### Og en elv som ble reparert

Fra 1996 ble Tovdalsvassdraget kalket. Kalken hever pH, og når pH stiger, blir aluminiumet bundet i former som ikke skader gjellene. Stedet ble gjort levelig igjen, et doseringsanlegg om gangen.

Året etter, i 1997, ble det for første gang funnet lakseunger i elva som var blitt til der, av fisk som hadde gytt der. Samme år ble det satt ut énsomrig settefisk i de øvre delene, men bare det ene året. Senere ble det lagt ut rogn av Storelva-stammen fra Holt i Aust-Agder, en av de nærmeste naturlige laksestammene som var igjen: 18 000 korn i 2000, 240 000 i 2001 og 249 000 i 2002. Fangstene fulgte etter.`,
    { f: tovfig(), t: "Rapportert fangst i Tovdalselva, avlivet og gjenutsatt fisk lagt sammen. Tall fra Statistisk sentralbyrå." },
    `Fra null i 1994 til nesten tre tonn i 2011. Elva fikk laks igjen. Spørsmålet fra kapittel 1 ser ut til å ha fått svaret ja.

Det er her skjellene kommer inn.

### Skjellene fra 1910

I samlingene lå det skjell av voksen laks fra Tovdalselva fra 1910, og skjell fra 1955 og 1956. Tørre skjell, tatt vare på i over nitti år. Fra dem lot det seg gjøre å hente ut DNA, og i Reetableringsprosjektet ble arvestoffet sammenliknet med arvestoffet i lakseungene fra 1997.`,
    { f: fstfig(), t: "Genetisk forskjell mellom skjellprøver fra Tovdalselva, målt med mikrosatellitter. Tallene er lest av figur 5.1 i DN-utredning 2003-5 og er omtrentlige." },
    `Skjellene fra 1910 og fra 1955–56 var nesten like: Stammen var den samme gjennom et halvt århundre med stadig surere vann. Ungene fra 1997 var noe helt annet. Konklusjonen i rapporten er kort:`,
    { les: "Konklusjonen i rapporten", tekst: "Dette indikerer at det nå er etablert en ny laksestamme i Tovdalselva, som er arvemessig forskjellig fra den gamle Tovdalslaksen.", av: "DN-utredning 2003-5" },
    `Laksen som svømmer i Tovdalselva i dag, stammer fra fisk som vandret inn fra andre elver, og fra rogn av Storelva-stammen som ble gravd ned i grusen eller lagt ut i kasser på elvebunnen. Den er ikke en gjenoppstått Tovdalslaks. Den er en ny stamme, i ferd med å bli formet av den samme elva som formet den forrige.

**Tre forbehold**, for dette er én undersøkelse. Prøven fra 1997 er lakseunger, og de kan ha hatt få foreldre. Få foreldre gir av seg selv et utslag i allelfrekvensene, slik kapittel 6 viste, og da ser forskjellen større ut enn den er. Mikrosatellitter er dessuten noen få steder i arvestoffet, ikke hele genomet. Og det finnes ikke tilsvarende gamle skjell fra alle elvene i landsdelen, så vi vet ikke om det samme skjedde overalt. Konklusjonen er sannsynlig, ikke bevist.

### Svaret

Da er spørsmålet fra kapittel 1 besvart, og svaret er tredelt. Det kommer an på hva du spør om.`,
    { tab: [["Spør du om", "er svaret for Tovdalselva"],
      ["arten", "Ja. Salmo salar lever i elva igjen, gyter og produserer smolt."],
      ["stedet", "Ja, så lenge kalken kommer. Stanser kalkingen for tidlig, forsvinner laksen igjen."],
      ["stammen", "Nei. Den laksen som var der i 1910 og i 1955, finnes ikke i elva lenger."]], t: "Tre spørsmål, tre svar, samme elv." },
    `Det er dette som gjør diskusjonen i kapittel 8 så vanskelig. De som snakker om arten, har rett: Laksen som art er ikke i ferd med å dø ut, og den kan flyttes og settes ut. De som snakker om stedet, har rett: En elv kan repareres, og da kommer laksen tilbake av seg selv hvis den får en sjanse. Og de som snakker om stammen, har også rett: Den som går tapt, kommer ikke igjen. Ikke med tjue millioner yngel, ikke med rogn fra en annen elv, ikke med penger.

En stamme er ikke bare en liste med allelfrekvenser. Det er mer enn tusen generasjoner av utvalg i akkurat den elva: når smolten skal gå ut, hvor stor den skal være, hvor mange vintre den skal ta i havet, hvor mye kraft den trenger for å komme opp akkurat den fossen. Det er informasjon som er samlet opp av elva selv, og den finnes ikke lagret noe annet sted.

### Jo, ett sted

Den gamle Tovdalslaksen finnes fortsatt. Den ligger i et arkiv.

Så vidt vi vet er det det eneste stedet den finnes: noen tørre skjell fra 1910 og 1955–56, samlet inn i en tid da skjell ble lest for å finne alderen på fisken. De som la dem i arkivet, visste ikke at de arkiverte en stamme som skulle forsvinne.

Slike arkiver finnes flere steder. Skjellarkivet fra Tana rommer rundt 150 000 prøver samlet inn siden 1972, og de er samlet inn frivillig av fiskerne selv: lokale fiskere, mange av dem samiske og med laksen som en del av levebrødet, og tilreisende, alle med opplæring i å ta prøven riktig. Prøvene leses på forskningsstasjonen, og ringene har i tiår vært grunnlag for reglene i elva. Siden 2021 har det ikke vært åpnet for laksefiske i Tana. De som bygde arkivet, er de samme som nå står på land.

Du har sett konvolutten gjennom hele boka.`,
    { f: konvolutt(KFELT), t: "Alt som står på konvolutten, kan måles. Det er fortsatt ikke noe felt for hva en laks er." },
    `Ringene fortalte hvor mange vintre den levde i elva, og hvor mange i havet. Karbon- og nitrogenisotopene i skjellkanten fortalte hvor den beitet. DNA-et fortalte hvilken elv den kom fra, og hvilken variant av vgll3 den bar. Datoen og lengden fortalte om en bestand som ble mindre for hvert tiår.

Alt dette kan måles, og du kan nå gjøre det selv. Det siste kan ikke måles: Hva en laks er. Det er et spørsmål om hva vi mener det er verdt å ta vare på, og det er ikke et biologisk spørsmål. Biologien gir deg tre presise svar og lar deg velge selv hvilket du bygger forvaltningen på.

Men den gir deg én opplysning til, og den er ikke til å komme utenom: To av de tre kan repareres. Det tredje kan ikke det.

Lykke til på eksamen.`
  ], oppg: [
    { grad: 1, sp: "Hva var årsaken til at laksen i Tovdalselva forsvant omkring 1970?", svar: "Sur nedbør. Svovelutslipp i Europa gjorde vannet surt, og surt vann løser giftige former av aluminium ut av bakken. Aluminiumet skader gjellene, og smolten er det mest følsomme stadiet. Fangstene falt gjennom hele 1900-tallet, og omkring 1970 var bestanden tapt." },
    { grad: 2, sp: "Hvorfor hjalp det ikke å sette ut 20 millioner lakseyngel i Tovdalselva?", svar: "Fordi det ikke var mangel på laks som var problemet, men vannet. Yngelen ble satt ut i et miljø der smolten uansett døde av giftig aluminium. Et utsett virker bare når stedet er levelig. Da elva ble kalket fra 1996, kom laksen tilbake nesten av seg selv, og de første naturlig produserte ungene ble funnet allerede året etter." },
    { grad: 3, sp: "Forklar hvorfor skjellene fra 1910 og 1955–56 var nesten like, mens ungene fra 1997 var forskjellige fra begge.", svar: "Mellom 1910 og 1955–56 var det fortsatt den samme stedegne stammen i elva. Bestanden var mindre, men den var sammenhengende: Hver generasjon stammet fra den forrige i den samme elva, og allelfrekvensene endret seg lite.\nEtter 1970 var stammen borte. Da elva ble levelig igjen, ble den bygd opp på nytt av feilvandrere fra andre elver og av utlagt rogn fra Storelva-stammen. Grunnleggerne var altså andre fisk, med andre allelfrekvenser, og i tillegg var de få, slik at genetisk drift forsterket forskjellen. Resultatet er en ny stamme på samme sted." },
    { grad: 4, sp: "En politiker sier: «Siden Tovdalselva fikk laks tilbake etter kalking, kan vi tåle å miste noen bestander. De kan bygges opp igjen senere.» Vurder påstanden faglig.", svar: "Det som er riktig: En elv som er gjort levelig igjen, kan få laks. Tovdalselva viser det, og det samme gjelder flere kalkede sørlandselver.\nDet som ikke er riktig: Den stammen som gikk tapt, kom ikke tilbake. Skjellene viser at laksen i elva nå er arvemessig forskjellig fra den gamle. Det som er gjenoppbygd, er en bestand, ikke den opprinnelige tilpasningen til akkurat den elva, og den tilpasningen er resultat av mange generasjoners utvalg på stedet.\nI tillegg forutsetter resonnementet at det alltid finnes en naboelv med laks å låne fra. I Agder døde stammene i en hel landsdel omtrent samtidig, og da er det ingen nabo igjen. Og gjenoppbyggingen krever at årsaken er fjernet: Kalkingen må fortsette i mange tiår, ellers forsvinner laksen på nytt.\nKonklusjon: Påstanden forveksler arten med stammen. Å miste en bestand er ikke reversibelt, det er bare delvis erstattelig, og det er dyrt og usikkert." },
    { grad: 5, sp: "Du skal gi ett råd til en forvalter som har penger til bare ett av tre tiltak i en elv der bestanden er svært liten: (1) kalking eller annen forbedring av vannkvaliteten, (2) utsetting av rogn fra naboelva, eller (3) en genbank med frossen melke fra elvas egen laks. Begrunn rådet, og si hva som ville endret det.", svar: "Rådet avhenger av diagnosen, og det er nettopp poenget.\nEr årsaken fortsatt til stede, for eksempel surt vann, lus eller en vandringshindring, er svaret alltid (1). Uten et levelig sted er både utsetting og genbank bortkastet: Tovdalselva fikk 20 millioner yngel uten virkning så lenge vannet var giftig, og laks igjen så snart det ble kalket.\nEr årsaken fjernet og bestanden fortsatt svært liten, blir (3) sterkere enn (2). En genbank bevarer den stedegne stammen, altså det som ikke kan lages på nytt, mens utsetting fra naboelva gir laks, men en annen stamme. Rekkefølgen bør være: sikre materialet i en genbank, la elva fylle seg selv, og bruke utsetting bare hvis det ikke skjer.\nTiltak (2) alene er best når elva står helt tom, årsaken er borte, og det ikke finnes noe igjen å bevare. Da er valget mellom en ny stamme og ingen laks.\nDette ville endret rådet: måling som viser at vannkvaliteten alt er god nok (da faller 1 bort), at det ikke finnes voksen fisk igjen å hente melke fra (da faller 3 bort), eller at naboelva er genetisk svært ulik og tilpasset et helt annet vassdrag (da blir 2 dårligere). Og uansett valg: Tiltaket må følges av overvåking, ellers vet ingen om det virket." }
  ] }
  ],
  samf: svarfig(),
  sam: [
    "Skriftlig eksamen har to deler: to timer uten hjelpemidler og tre timer med notater og enkel kalkulator. Begge er på papir.",
    "Regn ut hvor mange minutter du har per poeng før du begynner, og hold av tid til å lese gjennom.",
    "Svar på det ordet i oppgaven ber om. «Drøft» krever flere syn i sin beste form, og så en begrunnet konklusjon.",
    "Bruk tall fra figuren i svaret, skriv enheter, og vis utregningen.",
    "På muntlig-praktisk eksamen skiller grensene for en metode et godt svar fra et middels.",
    "En test forkaster en modell. Den sier ikke hvilken av forutsetningene som sviktet.",
    "Villaksen: innsiget i 2025 var om lag 456 000 fisk, og snittet for 2021–2025 ligger 59 % under nivået på 1980-tallet. Tallene endres hvert år.",
    "Tovdalselva mistet laksen omkring 1970 på grunn av sur nedbør, og fikk den tilbake etter kalking fra 1996.",
    "Skjell fra 1910 og 1955–56 viser at dagens laks i elva er en ny stamme, ikke den gamle.",
    "Arten kan reddes, og stedet kan repareres. En stamme som er tapt, kommer ikke tilbake."
  ] }
]];
}
