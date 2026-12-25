/* Naturfag VG1 yrkesfag, kapittel 2: kropp, helse og mat. Tråden: ertesuppa, 120 liter.
   Kilder: NAV 4. kvartal 2025 (muskel og skjelett 31,8 %, psykiske lidelser 26,3 % av legemeldt fravær), Helsedirektoratet (kostråd 2024, aktivitet), SSB 2025 (daglig snus 16–24 år 23 %, daglig røyk 1 %),
   Dawson og Reid 1997 i Nature (17 timer våken som 0,5 promille), IARC 2015 (50 g bearbeidet kjøtt om dagen, 18 % høyere risiko for tarmkreft), Matvaretabellen 2025, Matvett (matsvinn 2024), Poore og Nemecek 2018, Mattilsynet (14 allergener, skriftlig).
   Suppa per porsjon: 60 g tørre erter, 40 g gulrot, 20 g løk, 5 g rapsolje: protein 13, fett 6,5, karbohydrat 33, fiber 9 g. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, TRE, TREM, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer } = BOKER["natur-yf"].v;
/* ---------- Suppetallerkenen ---------- */
const skaal = () => { const r = terning(60); let u = E(230, 182, 214, 96, "#fff", 3) + E(230, 172, 176, 72, "#e2b84a", 2.4) + E(222, 164, 150, 54, "#e9c763", 0);
  u += seri(24, () => { const v = r() * 6.28, q = Math.sqrt(r()) * .82; return C(230 + Math.cos(v) * 158 * q, 170 + Math.sin(v) * 60 * q, 6.5, "#f3dc8c", 1.2, "#a98420"); }) + seri(8, () => { const v = r() * 6.28, q = Math.sqrt(r()) * .78; return R(224 + Math.cos(v) * 150 * q, 164 + Math.sin(v) * 58 * q, 15, 12, "#e8863a", 3, 1.4, "#8a4413"); }) + seri(5, () => { const v = r() * 6.28, q = .3 + r() * .5; return C(230 + Math.cos(v) * 150 * q, 170 + Math.sin(v) * 56 * q, 5, "#fff2b0", 1, "#c9a23a"); });
  const l = [[46, "60 g tørre erter", 300, 140], [94, "40 g gulrot", 330, 168], [142, "20 g løk", 344, 190], [190, "5 g rapsolje", 300, 206], [238, "resten er vann", 270, 222]];
  return fig(640, 290, u + l.map(([y, t, x2, y2]) => strek(`M458 ${y - 6}L${x2} ${y2}`, S, 1.8) + C(x2, y2, 3.6, S, 0) + TX(464, y, t, { s: 20, a: "start" })).join(""), "En dyp tallerken med gul ertesuppe. Piler viser hva en porsjon på 3 desiliter inneholder: 60 gram tørre erter, 40 gram gulrot, 20 gram løk, 5 gram rapsolje og resten vann", 600); };
/* ---------- Løftet: samme kasse, to avstander ---------- */
const loft = () => { const hud = "#e7b98f", p = (x, bak, arm, cm, nm) => { const hx = x + 60, hy = 214, sx = hx + (bak ? 78 : 22), sy = bak ? 132 : 104, kx = hx + arm; return strek(`M${hx} ${hy}L${hx + (bak ? 6 : 30)} 268L${hx - 4} 326`, "#3f5c86", 17) + strek(`M${hx - 4} 330h30`, KULL, 9) + strek(`M${hx} ${hy}L${sx} ${sy}`, "#c4602f", 30) + C(sx + (bak ? 30 : 16), sy - (bak ? 14 : 34), 21, hud, 2.2) + strek(`M${sx} ${sy + 8}L${kx} 208`, hud, 11) + R(kx - 30, 200, 62, 46, TRE, 3, 2.4) + TX(kx + 1, 230, "20 kg", { s: 18 }) + C(hx, hy - 8, 7, GUL, 2.2) + strek(`M${hx} 356V342M${kx} 356V342M${hx} 349H${kx}`, S, 2) + TX((hx + kx) / 2, 378, cm, { s: 19 }) + TX(x + 110, 28, nm, { s: 20 }); };
  return fig(640, 388, p(20, true, 160, "50 cm", "98 Nm om ryggen") + p(370, false, 80, "25 cm", "49 Nm om ryggen"), "To personer løfter samme kasse på 20 kilo. Den ene står bøyd med kassen 50 centimeter fra korsryggen. Den andre holder den tett inntil, 25 centimeter unna. Dreiemomentet er 98 og 49 newtonmeter", 580); };
const vaaken = () => diagram({ x: [0, 24, 4], y: [0, 1.2, .2], xn: "timer våken", yn: "tilsvarer promille", b: 470, h: 280, L: 50, serier: [{ p: [[10, 0], [17, .5], [24, 1]], f: ROD, glatt: false }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(.2)}H${X(24)}`, BLA, 2.2, 'stroke-dasharray="7 6"') + TX(X(1), Y(.2) - 9, "grensen for å kjøre bil: 0,2", { s: 16, a: "start", f: BLA, halo: "#fff" }), alt: "Diagram med timer våken bortover og tilsvarende promille oppover. Ved 17 timer er det 0,5 promille, og ved 24 timer omtrent 1 promille. En stiplet linje viser grensen for å kjøre bil, 0,2 promille" });
/* ---------- Hundre personer: absolutt risiko ---------- */
const hundre = (n, navn, ekstra = 0) => fig(286, 316, TX(143, 20, navn, { s: 19 }) + seri(100, i => { const x = 14 + (i % 10) * 28.6, y = 48 + Math.floor(i / 10) * 27, f = i < n ? ROD : i < n + ekstra ? ORANSJE : "#cfd6dd"; return C(x, y - 5, 4.8, f, 1.2) + P(`M${x - 7} ${y + 13}q0 -13 7 -13t7 13Z`, f, 1.2); }), `Hundre små figurer. ${n + ekstra} av dem er farget`, 270);
const bevistrapp = () => { const l = [["én persons erfaring", "«det virket for meg»", "#fbe3d6"], ["sammenligning av grupper", "de som gjør det, mot de som ikke gjør det", "#fdf0c8"], ["forsøk med juksepille", "ingen vet hvem som får hva", "#e2ecd5"], ["mange gode studier samlet", "svakhetene i hver enkelt jevnes ut", "#cfe3cf"]]; return fig(640, 292, l.map(([a, b, f], i) => R(i * 44, 222 - i * 72, 640 - i * 44, 70, f, 4, 2) + TX(i * 44 + 18, 252 - i * 72, a, { s: 19, a: "start" }) + TX(i * 44 + 18, 276 - i * 72, b, { s: 17, a: "start", v: 500 })).join(""), "En trapp med fire trinn, nedenfra: én persons erfaring, sammenligning av grupper, forsøk med juksepille, og øverst mange gode studier samlet", 600); };
/* ---------- Kjedene i maten ---------- */
const kjeder = () => { const perler = (y, n, dx, f, form) => seri(n, i => (i ? strek(`M${150 + (i - 1) * dx} ${y}h${dx}`, S, 2.4) : "") ) + seri(n, i => form(150 + i * dx, y, f(i))); const sek = (x, y, f) => P(`M${x - 13} ${y}l6.5 -11h13l6.5 11l-6.5 11h-13Z`, f, 2), ku = (x, y, f) => C(x, y, 11.5, f, 2);
  const af = ["#e58b7b", "#9cc4e8", "#f2d27a", "#a9d3a0", "#c9b8e8", "#e9a93a"];
  return fig(640, 292, TX(0, 32, "stivelse", { s: 20, a: "start" }) + perler(26, 14, 34, () => "#f4e2a4", sek) + TX(0, 98, "fiber", { s: 20, a: "start" }) + perler(92, 14, 34, i => i % 2 ? "#c7ddb4" : "#a9cc92", sek) + TX(0, 164, "protein", { s: 20, a: "start" }) + perler(158, 14, 34, i => af[(i * 5 + (i >> 1)) % 6], ku) + TX(0, 240, "fett", { s: 20, a: "start" }) + R(138, 196, 26, 82, "#cfd6dd", 6, 2) + [0, 1, 2].map(i => P(`M164 ${210 + i * 27}` + seri(14, j => `l30 ${j % 2 ? -9 : 9}`), "none", 3, ORANSJE)).join(""), "Fire slags molekyler. Stivelse er en kjede av like sekskanter, som er glukose. Fiber er også en kjede av glukose, men bundet annerledes. Protein er en kjede av mange ulike kuler, aminosyrene. Fett er en kort bit med tre lange haler", 600); };
const allergenbrett = () => { const l = ["gluten", "skalldyr", "egg", "fisk", "peanøtter", "soya", "melk", "nøtter", "selleri", "sennep", "sesam", "svovel-\ndioksid", "lupin", "bløtdyr"]; return fig(640, 172, l.map((t, i) => boks((i % 7) * 91.6, Math.floor(i / 7) * 88, 87, 80, t, i === 8 ? "#f3b9a6" : "#f4f1ea", { s: t.length > 8 && !t.includes("\n") ? 16.5 : 17.5 })).join(""), "De fjorten allergenene: gluten, skalldyr, egg, fisk, peanøtter, soya, melk, nøtter, selleri, sennep, sesam, svoveldioksid, lupin og bløtdyr. Selleri er markert", 620); };
const klimasoyler = () => { const l = [["storfe", 99, "#c4602f"], ["lam", 40, "#d98a4e"], ["ost", 24, "#eeb43a"], ["svin", 12, "#e8b0a4"], ["kylling", 10, "#f2d9a0"], ["erter", 1, "#8fb46a"]]; return fig(620, l.length * 40 + 4, l.map(([n, v, f], i) => TX(96, 27 + i * 40, n, { s: 19, a: "end" }) + R(106, 6 + i * 40, Math.max(3, v * 4.6), 29, f, 3, 1.8) + TX(114 + v * 4.6, 27 + i * 40, tall(v), { s: 18, a: "start", v: 500 })).join(""), "Søyler for kilo CO₂-ekvivalenter per kilo mat: storfe 99, lam 40, ost 24, svin 12, kylling 10, erter 1", 560); };
const kortfire = () => { const l = [["kropp", "søvn · bevegelse\nløft tett inntil", "#dbe8f5"], ["råd", "hvem · hvorfor\nhvordan\nfra hva til hva", "#fdf0c8"], ["næring", "drivstoff\nbyggesteiner\nsmå hjelpere", "#e2ecd5"], ["mat til alle", "variert · trygg\nlite svinn", "#fbe3d6"]]; return fig(640, 138, l.map(([a, b, f], i) => R(i * 162, 0, 154, 136, f, 8, 2) + TX(i * 162 + 77, 30, a, { s: 20 }) + TX(i * 162 + 77, 62, b, { s: 16.5, v: 500 })).join(""), "Fire kort. Kropp: søvn, bevegelse, løft tett inntil. Råd: hvem, hvorfor, hvordan vet de det. Næring: drivstoff, byggesteiner, små hjelpere. Mat til alle: variert, trygg, lite svinn", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 2 KROPP, HELSE OG MAT ==================== */
{ navn: "Kropp, helse og mat", f: skaal(),
  laer: ["forklare hva søvn, bevegelse, belastning og nikotin gjør med en kropp som skal arbeide", "vurdere om du kan stole på et helseråd", "forklare hva næringsstoffene brukes til", "lage mat til mange som er bra for både folk og natur, og som alle kan spise"],
  inn: [
    `Mandag 31. august, klokka ni. Sanna skal legge nye bord i låvegulvet. Hun måler 214 cm, tegner strek og kapper. Bordet er ti centimeter for kort.

Hun måler på nytt og kapper et nytt bord. For kort igjen.

«Mål to ganger, kapp én», sier Tiril. Det er en gammel regel blant snekkere.

«Jeg *målte* to ganger», sier Sanna. Det tredje bordet blir 241.

Sagen er det ingenting i veien med. Målebåndet er helt fint. Sanna sovnet halv fire og sto opp klokka sju. Verktøyet som sviktet, var det mellom ørene.`,
    `De fleste i boka kommer til å arbeide med kroppen i førti eller femti år. Den kan ikke byttes ut. Dette kapitlet handler om hva den trenger, hvem du bør høre på når noen gir deg råd om den, og om en kjele suppe på 120 liter. For Hodan har fått i oppdrag å gi mat til alle på festivalen, og hun har allerede funnet ut at *alle* er det vanskelige ordet.`
  ],
  del: [
  { navn: "En kropp som skal vare i femti år", ferd: ["nfy-helse"], antall: [1, 1, 1, 0, 0], inn: [
    `**Helse** er flere ting på én gang: det du er født med, det du gjør hver dag, og det du har rundt deg av hjem, venner, penger og arbeidsmiljø. Noe styrer du selv. Noe må sjefen, skolen eller samfunnet ordne. Det er nyttig å vite hva som er hva, ellers får man skylden for ting man ikke kan gjøre noe med.

### Søvn er vedlikehold

Mens du sover, rydder hjernen. Minner fra dagen blir lagt på plass, avfallsstoffer blir fraktet bort, og kroppen reparerer muskler og hud. Får den ikke tid, starter du neste dag med gårsdagens rot.

Ungdom mellom 14 og 17 år trenger gjerne 8–10 timer. I tenårene flytter dessuten den indre klokka seg, så du blir trøtt senere på kvelden enn både yngre søsken og foreldre. Det er biologi, ikke latskap. Skoleklokka har bare ikke fått beskjed.

Hvordan vet vi hva for lite søvn gjør? I 1997 lot to forskere i Australia en gruppe voksne ta samme reaksjonstest to ganger: én gang mens de holdt seg våkne, og én gang mens de drakk alkohol. Så sammenlignet de.`,
    { f: vaaken(), t: "Etter 17 timer våken presterte deltakerne som med omtrent 0,5 promille, og etter 24 timer omtrent som med 1 promille (Dawson og Reid, 1997)." },
    `Du ville ikke satt en med promille ved kappsagen. En som har vært våken siden i går, har de samme tregere hendene, men *kjenner* det dårligere. Det er det som er farlig: Den trøtte hjernen er også den som skal vurdere hvor trøtt du er.`,
    { tenk: "Et vaktskift på sykehjem begynner klokka 15. Mathias sto opp klokka 6. Hvor mange timer har han vært våken når skiftet slutter klokka 23? Hva sier diagrammet?", svar: "17 timer. Da er han omtrent der forskerne fant et resultat som svarte til 0,5 promille. Det siste på et slikt skift er ofte å telle opp medisiner og kjøre hjem. Løsningen kan være en hvil før vakt, at to teller sammen, og bussen hjem." },
    `### Bevegelse, også for dem som arbeider hardt

Barn og unge bør være så aktive at de blir andpustne, i snitt 60 minutter om dagen. For voksne er rådet 150–300 minutter i uka med rask gange eller lignende (Helsedirektoratet).

«Jeg løfter hele dagen, jeg trenger ikke trene», sier mange. Forskning på folk med tungt arbeid tyder på at det ikke er så enkelt. Tunge løft, vridd rygg og lange dager sliter uten nødvendigvis å gi hjertet god trening. Å gå fort, svømme eller spille fotball gjør noe annet med kroppen enn å bære gips. Det viktigste er å finne noe du liker nok til å gjøre igjen.

### Ryggen er en spak

Plager i **muskler og skjelett** er den vanligste grunnen til at folk er sykmeldt i Norge. Mot slutten av 2025 sto de for nesten en tredel av alt fravær som var meldt av lege. Psykiske plager sto for omtrent en firedel (NAV).

Hvorfor går det så ofte ut over ryggen? Se på avstanden.`,
    { f: loft(), t: "Kassen er like tung. Avstanden fra kassen til korsryggen (gul prikk) er ikke den samme." },
    `Ryggen virker som en spak. Det som teller, er **dreiemomentet**: kraft ganger avstand. En kasse på 20 kg trekkes nedover med omtrent $20\\cdot9{,}81\\approx196$ newton.`,
    { eks: "Regn ut dreiemomentet når kassen holdes 50 cm fra korsryggen, og når den holdes 25 cm unna.", los: ["50 cm er 0,5 m: $196\\cdot0{,}5=98$ newtonmeter (Nm).", "25 cm er 0,25 m: $196\\cdot0{,}25=49$ Nm.", "Halv avstand gir halvt dreiemoment. Samme kasse, halv jobb.", "Ryggmusklene må holde igjen, og de sitter bare omtrent 5 cm bak dreiepunktet. Da må de trekke med $98:0{,}05=1960$ newton i det første tilfellet. Det er som å holde oppe nesten 200 kg. *(Enkel modell. Kroppens egen vekt kommer i tillegg.)*"] },
    `Derfor heter det «hold det tunge tett inntil kroppen». Det er ikke en regel for pene løft. Det er regning.

**Ergonomi** er å legge arbeidet til rette for kroppen. Det er en del av faget, på linje med å kunne slipe en kniv.`,
    { tab: [["Yrke", "Lett å overse", "Tiltak"], ["Frisør", "armene over skulderhøyde i timevis", "senk stolen, ikke løft skuldrene"], ["Helsearbeider", "å dra en pasient opp i senga", "glidelaken, og to om jobben"], ["Murer", "bøyd rygg mot lave skift", "hev steinen på bukk"], ["Lagerarbeider", "vridning med kassen i hendene", "flytt føttene, ikke bare overkroppen"], ["Utvikler", "nakken bøyd over laptopen", "løft skjermen, bytt stilling ofte"]], t: "Mange små pauser hjelper mer enn én lang til slutt." },
    `### Nikotin låner av morgendagen

Ingen begynner å snuse for å bli avhengig. Det skjer likevel ofte, og fort. **Nikotin** ligner på et signalstoff hjernen lager selv. Det fester seg på nervecellene og utløser en liten belønning. Etter hvert lager cellene *flere* festepunkter. Da trenger de nikotin bare for å virke som før, og uten kommer uro, dårlig konsentrasjon og irritasjon. Neste snus føles som hjelp. Den fjerner mest det den forrige skapte.`,
    { f: F.bilde("roykelunger", { navn: true, anim: false }), t: "Røyking er det farligste, for røyken inneholder tjære og mange kreftfremkallende stoffer." },
    `Blant dem mellom 16 og 24 år røykte bare 1 prosent hver dag i 2025. 23 prosent brukte snus daglig (SSB). Snus er ikke like farlig som røyk, men gir sterk avhengighet, kan skade tannkjøttet og er ikke trygt i et svangerskap. Vil du slutte, finnes det gratis hjelp på helsenorge.no, og helsesykepleieren på skolen har hørt det før.

### Hodet er også en arbeidsplass

Litt stress er greit. Det gjør deg skjerpet før en fagprøve. Varer det i uker, blir du sliten, sover dårligere og gjør flere feil. Da er det ikke deg det er noe galt med. Det er et varselsignal, akkurat som en rygg som verker.

Si fra tidlig, til en venn, en lærer, helsesykepleier eller fastlege. **Alarmtelefonen 116 111** er gratis og åpen hele døgnet. **Mental Helse 116 123** er det også. Er det fare for liv, ringer du 113.`,
    { feil: "«Folk i håndverksfag må bare tåle det. Man blir herdet.»", rett: "Muskler blir sterkere av belastning fulgt av hvile. Ledd, sener og brusk har dårlig blodforsyning og kommer seg mye saktere. Uten hvile blir de slitt, ikke herdet. Arbeidsgiveren har plikt til å legge til rette, og du har plikt til å bruke det som er lagt til rette." },
    { snakk: "Bør skolen begynne klokka ti for elever på videregående? Finn minst tre sider av saken: hva vi vet om søvn, hva det betyr for praksisplasser og busser, og hvem som bør bestemme. Hva mener dere til slutt, og hva talte tyngst?" }
  ], oppg: [
    { grad: 1, sp: "Hvor mye søvn trenger en 16-åring vanligvis?\na) 5–6 timer\nb) 6–7 timer\nc) 8–10 timer\nd) 11–12 timer", svar: "c) 8–10 timer" },
    { grad: 2, sp: "Hvem må ordne det, du eller arbeidsplassen?\na) at løftebordet finnes\nb) at du bruker løftebordet\nc) når du legger deg\nd) at nye får opplæring", svar: "a) arbeidsplassen\nb) du\nc) du\nd) arbeidsplassen" },
    { grad: 3, sp: "En sekk sement på 25 kg holdes 40 cm fra korsryggen. Regn ut dreiemomentet. Hva blir det hvis sekken holdes 20 cm unna? Bruk 9,81 newton per kilo.", svar: "Kraft: 25 · 9,81 ≈ 245 N.\n40 cm: 245 · 0,40 = 98 Nm.\n20 cm: 245 · 0,20 = 49 Nm.\nHalv avstand gir halvt dreiemoment." },
    { grad: 4, sp: "Et firma innfører ryggbelter til alle som løfter, og stryker samtidig ordningen med to om de tyngste løftene. Vurder tiltaket med rekkefølgen fra kapittel 1.", svar: "Ryggbeltet er personlig utstyr, altså det nederste trinnet. Det gjør ikke kassen lettere og flytter den ikke nærmere kroppen. To om løftet halverer belastningen på hver og ligger høyere på lista.\nFirmaet har byttet et godt tiltak med et dårligere. Bedre: løftebord eller mindre sekker først (fjern det tunge løftet), så to om det som ikke kan deles." },
    { grad: 5, sp: "«Snus er bra, for færre røyker.» Drøft påstanden. Bruk tallene fra 2025, og skill mellom hva tallene viser, og hva de ikke kan vise.", svar: "Tallene viser: Nesten ingen mellom 16 og 24 år røykte daglig i 2025 (1 %), mens 23 % snuste daglig. Snus er mindre farlig enn røyk, så for en som ellers ville røykt, er det et bedre valg.\nTallene viser ikke om de 23 prosentene ville ha røykt uten snus. Mange av dem hadde kanskje aldri brukt nikotin i det hele tatt. Da er det en ny avhengighet, ikke en redusert skade.\nRøykingen gikk også ned av andre grunner, som røykeloven, avgifter og aldersgrense.\nEt godt svar ender med et standpunkt, for eksempel: Snus kan være et hjelpemiddel for å slutte å røyke, men er ingen god ting å begynne med." }
  ] },

  { navn: "Kan du stole på rådet?", ferd: ["nfy-kilder"], antall: [1, 1, 1, 0, 0], inn: [
    `Linnea er i praksis i en salong. En kunde holder fram mobilen. «Er dette noe for meg?»`,
    { f: F.kilde("«Håret mitt ble DOBBELT så tykt på seks uker med biotin-gummiene. Bruk koden min og få 25 % på første boks!»", { slag: "Innlegg i sosiale medier", tittel: "Endelig langt hår", hvem: "en influenser med 120 000 følgere", tenkt: true }), t: "Et slikt innlegg har du sett. Akkurat dette er laget for boka." },
    `Som frisør, trener, barnehageansatt eller butikkmedarbeider kommer du til å få spørsmål om helse. Folk stoler på deg fordi du er hyggelig og har faglige hender. Det er et ansvar. Fire spørsmål hjelper deg å svare ærlig:`,
    { tab: [["Spør", "Fordi"], ["Hvem står bak?", "Har de kunnskap om akkurat dette?"], ["Hva vil de?", "Selge, overtale eller opplyse?"], ["Hvordan vet de det?", "Forskning, eller én opplevelse?"], ["Hva sier andre?", "Stemmer det med uavhengige kilder?"]] },
    `Prøv dem på gummiene. Bak står en person som er kjent for håret sitt, ikke for å kunne biologi. Personen får betalt når kunden bruker koden. Beviset er én opplevelse. Og hva sier andre? Biotin er et B-vitamin som finnes i egg, fisk, nøtter og korn. Får du det du trenger, noe nesten alle gjør, finnes det ikke gode studier som viser at mer gir tykkere hår.

At noen tjener på rådet, kalles en **interessekonflikt**. Det betyr ikke at alt de sier, er galt. Det betyr at du må sjekke et annet sted. Reklame skal være tydelig merket i Norge, også når den ser ut som en venn som forteller noe.`,
    { visste: "Biotin i store doser kan forstyrre blodprøver. Mange laboratorier bruker nemlig biotin som lim i analysene sine. Tar du kosttilskudd, bør du si det når du tar blodprøve. Slikt står sjelden i innlegget.", navn: "Vitaminet som lurer laboratoriet" },
    `### «Det virket for meg»

Hvorfor er det ikke nok? Tre grunner:

1. **Det meste går over.** En vond nakke er ofte bedre etter to uker, med eller uten magnetarmbånd.
2. **Vi venter å bli bedre.** Når vi tror at noe hjelper, *kjennes* mye faktisk bedre. Det heter **placeboeffekt**.
3. **De som ikke merket noe, skriver ikke innlegg.** Du ser bare vinnerne.

Forskere løser alt dette med ett grep. De deler folk tilfeldig i to grupper. Den ene får medisinen, den andre får en **juksepille** (placebo) som ser helt lik ut. Ingen av dem får vite hvilken de har.`,
    { eks: "En gel mot vond rygg prøves på 200 personer. 100 får gelen, og 62 av dem blir bedre. 100 får en lik gel uten virkestoff, og 57 blir bedre. Hva har gelen å si?", los: ["Uten kontrollgruppe ville overskriften blitt «6 av 10 ble bedre!»", "Men 57 av 100 ble bedre av ingenting. Det er tiden og forventningen.", "Forskjellen er $62-57=5$ av 100. Bare den kan gelen ta æren for.", "Fem av hundre er så lite at det kan være tilfeldig. Vi trenger flere og større forsøk før vi anbefaler den. *(Tallene er laget for boka.)*"] },
    { f: bevistrapp(), t: "Jo høyere på trappa, desto mer kan du bygge på det." },
    `### Når to ting følges ad

«De som spiser frokost, får bedre karakterer.» Det kan være helt sant uten at frokosten gjør noen flinkere. Kanskje de også sover mer, eller har roligere morgener hjemme. At to ting følges ad, heter **korrelasjon**. At den ene *forårsaker* den andre, må vises på en annen måte, helst ved å prøve ut én ting om gangen.

### Dobbelt av hva?

Den vanligste måten å skremme med ekte tall på er å utelate utgangspunktet. I 2015 gikk Verdens helseorganisasjon gjennom forskningen på bearbeidet kjøtt, som bacon og pølser. De fant at 50 gram om dagen ga omtrent 18 prosent høyere risiko for tarmkreft. Overskriftene ble store. Men 18 prosent *av hva*?`,
    { rad: [{ f: hundre(5, "uten"), t: "La oss si at 5 av 100 får sykdommen i løpet av livet." }, { f: hundre(5, "med 50 g hver dag", 1), t: "18 % mer enn 5 er 5,9, altså omtrent 6 av 100." }], t: "Rødt er dem som ville fått sykdommen uansett. Oransje er den ene ekstra." },
    `Begge tallene er riktige. «18 prosent høyere risiko» er den **relative** økningen. «Én ekstra av hundre» er den **absolutte**. Er det lite eller mye? For deg er det en liten forskjell. For et land med 5,6 millioner mennesker er det mange. Derfor kan helsemyndighetene ha rett når de råder folk til å spise mindre av det, og du kan ha rett når du sover godt etter en pølse på 17. mai.`,
    { regel: "Får du høre at noe er «dobbelt så farlig» eller «halverer risikoen», spør du: **Fra hva til hva?** Be om tallene per hundre eller per titusen." },
    `### Gode steder å begynne

helsenorge.no og fhi.no for helse, ung.no for unge, mattilsynet.no for mat, arbeidstilsynet.no for jobben. En KI-tjeneste kan forklare et vanskelig ord godt, men den kan også finne på kilder som ikke finnes, i samme selvsikre tone. Be om kilden, og åpne den selv.

Bli ekstra på vakt når noen lover raske resultater, sier at «legene ikke vil at du skal vite dette», eller ber deg slutte med en medisin. Slutter du med medisin, er det legen du snakker med. Ikke kommentarfeltet.`,
    { eks: "Hva kan Linnea si til kunden, når hun verken er lege eller vil virke uhøflig?", navn: "Mønstersvar: å svare en kunde", los: ["**Ta spørsmålet på alvor.** «Skjønner at du lurer. Den har dukket opp hos mange.»", "**Si hva hun vet.** «Hun som anbefaler den, får betalt når du bruker koden. Og folk som spiser vanlig mat, får som regel nok biotin.»", "**Si hva hun kan som fagperson.** «Det jeg ser her, er at tuppene er slitt av varme. Lavere temperatur på tangen vil du merke.»", "**Vis videre.** «Mister du mye hår plutselig, bør du ta det med fastlegen. Det kan ha en grunn som en gummi ikke gjør noe med.»"] }
  ], oppg: [
    { grad: 1, sp: "Hva er en interessekonflikt? Gi et eksempel.", svar: "At den som gir et råd, selv tjener på at du følger det. For eksempel en influenser som får prosenter av salget, eller en butikk som anbefaler sitt eget merke." },
    { grad: 2, sp: "Hvor høyt på bevistrappa står dette?\na) Naboen ble kvitt hosten av ingefærte.\nb) En gjennomgang av 30 forsøk med til sammen 12 000 deltakere.\nc) 400 personer fikk tilfeldig enten medisin eller juksepille.", svar: "a) nederst, én persons erfaring\nb) øverst, mange studier samlet\nc) nest øverst, forsøk med juksepille" },
    { grad: 3, sp: "En hjelm «halverer risikoen for hodeskade». I en bedrift får 4 av 1000 en hodeskade i året uten hjelm.\na) Hvor mange blir det med hjelm?\nb) Hvor mange skader spares i en bedrift med 5000 ansatte?", svar: "a) 2 av 1000.\nb) Uten: 4 · 5 = 20 skader. Med: 2 · 5 = 10. De sparer 10 hodeskader i året. En halvering av noe sjeldent kan være vel verdt det når skaden er alvorlig og tiltaket er enkelt." },
    { grad: 4, sp: "«Ansatte som bruker treningsrommet på jobb, har halvparten så mye sykefravær. Vi bør gjøre trening obligatorisk.» Hva kan være galt med resonnementet, og hvordan kunne bedriften ha undersøkt det bedre?", svar: "Det er en korrelasjon. Kanskje det er de friske som orker å trene, ikke treningen som gjør dem friske. De som har vondt eller tyngst arbeid, kommer seg kanskje ikke dit.\nBedre: La halvparten av de ansatte, trukket tilfeldig, få en treningstime i arbeidstiden, og sammenlign fraværet med resten etter et halvt år. Sammenlign også med hvordan fraværet var før.\nObligatorisk trening har dessuten en annen side: Hvem bestemmer over kroppen til de ansatte?" },
    { grad: 5, sp: "Lag en kort, ærlig tekst (60–90 ord) til en plakat i en salong eller et treningssenter om kosttilskudd. Den skal hjelpe kundene uten å skremme og uten å gjøre narr av noen. Forklar etterpå to valg du tok.", svar: "Eksempel: «Spiser du variert, får du som regel de vitaminene du trenger. Norske helsemyndigheter anbefaler likevel vitamin D eller tran til mange om vinteren. Vurderer du andre tilskudd? Spør hvem som tjener på at du kjøper, og om det er undersøkt på mange. Noen tilskudd virker sammen med medisiner eller forstyrrer blodprøver, så si fra til legen din. Er du usikker, spør på apoteket. Det koster ingenting.»\nValg: Jeg nevner et tilskudd som faktisk er anbefalt, så teksten blir rettferdig. Jeg gir et sted å spørre i stedet for bare å advare." }
  ] },

  { navn: "Hva suppa gjør i kroppen", ferd: ["nfy-naring"], antall: [1, 2, 1, 0, 0], inn: [
    `Hodan har valgt gul ertesuppe. Den er billig, mettende og kan lages dagen før. Tørre erter kan dessuten ligge i en sekk i årevis. Det er derfor sjøfolk og soldater spiste dem i hundrevis av år.

Men hva er det egentlig hun serverer? Mat er tre ting på én gang: *drivstoff* til å arbeide og holde varmen, *byggesteiner* til nye celler, og små mengder *hjelpere* som får kroppens prosesser til å gå.`,
    { f: kjeder(), t: "Det meste i mat er lange kjeder eller små pakker. Fordøyelsen klipper dem opp i biter som får plass gjennom tarmveggen." },
    `### Karbohydrater: det raske drivstoffet

**Stivelse** i erter, brød og poteter er lange kjeder av **glukose** (druesukker). Fordøyelsen klipper dem opp litt etter litt, og du får jevn energi. Vanlig sukker er korte biter og går fort over i blodet.

Hjernen bruker mest glukose. Musklene bruker det når det blir tungt.

### Fiber: kjeden vi ikke får opp

**Fiber** er også kjeder av sukker, men bundet sammen på en måte enzymene våre ikke får tak på. Som en hengelås med feil nøkkel. Derfor går fiberen helt til tykktarmen. Der lever bakterier som *har* nøkkelen. De spiser den, og til gjengjeld lager de stoffer tarmen har godt av. De lager også gass. Alle som har spist ertesuppe, vet det.

### Proteiner: byggesteinene

**Proteiner** er kjeder av **aminosyrer**. Det finnes tjue slag. Kroppen tar kjedene fra hverandre og setter bitene sammen til sine egne: muskler, hud, hår, enzymer og antistoffer. Ni av de tjue klarer den ikke å lage selv, så de må være i maten.

Kjøtt, fisk, egg og melk har alle ni i passe mengder. Erter har lite av én av dem, og korn har lite av en annen. Spiser du erter *og* flatbrød, dekker de hverandres hull. Folk har spist slik i Mexico (bønner og mais), i India (linser og ris) og i Norge (erter og flatbrød) lenge før noen visste hva en aminosyre var.

### Fett: det tunge drivstoffet`,
    { f: F.soyler([["Karbohydrat", 17], ["Protein", 17], ["Fett", 37]], { over: true, enhet: "kJ" }), t: "Energi i ett gram.", side: true },
    `**Fett** gir mer enn dobbelt så mye energi per gram som de andre. Derfor lagrer kroppen reservene sine som fett. Det bygger også hinnene rundt alle cellene, og uten fett i maten får vi ikke tatt opp vitaminene A, D, E og K.

*Umettet* fett fra fisk, nøtter og planteoljer er bedre for hjertet enn mye *mettet* fett fra smør og fett kjøtt.`,
    { eks: "Én porsjon suppe inneholder 13 g protein, 33 g karbohydrater (uten fiberen) og 6,5 g fett. Hvor mye energi er det?", los: ["Protein: $13\\cdot17=221$ kJ.", "Karbohydrater: $33\\cdot17=561$ kJ.", "Fett: $6{,}5\\cdot37\\approx241$ kJ.", "Til sammen: $221+561+241=1023$ kJ. Fiberen gir litt i tillegg, så vi kan si omtrent 1100 kJ.", "En voksen bruker gjerne 9000–12 000 kJ i døgnet. Suppa er altså omtrent en tidel. Med flatbrød og en frukt til blir det et ordentlig måltid."] },
    { tenk: "Fettet er bare 6,5 av rundt 52 gram næring i suppa. Hvor stor del av energien kommer fra det?", svar: "241 : 1023 ≈ 0,24, altså nesten en firedel av energien, selv om det bare er omtrent en åttedel av massen. Det er fordi hvert gram fett gir mer enn dobbelt så mye." },
    `### Hjelperne: vitaminer og mineraler

De trengs i så små mengder at de måles i tusendels gram. Uten dem stopper det likevel opp.`,
    { tab: [["Stoff", "Jobb", "Finnes i"], ["Vitamin C", "sterkt bindevev, hjelper jern på vei", "paprika, appelsin, poteter"], ["Vitamin D", "tar opp kalsium", "fet fisk, tran, sol på huden"], ["Kalsium", "skjelett, tenner, muskler", "melk, ost, grønnkål"], ["Jern", "frakter oksygen i blodet", "kjøtt, linser, grovt korn"], ["Jod", "stoffskiftet", "hvit fisk, melk"]] },
    `Jern er et godt eksempel på at stoffene samarbeider. Jernet i erter og korn er vanskelig for kroppen å ta opp. Får det selskap av vitamin C i samme måltid, går det lettere. Hodan legger derfor en appelsinbåt på hvert fat. Hun får spørsmål om det er pynt.

Med for lite jern blir blodet dårligere til å frakte oksygen, og du blir slapp og tungpusten. Det er vanligere hos dem som menstruerer, og hos dem som spiser lite variert. En blodprøve hos fastlegen gir svaret.

### Veien gjennom kroppen`,
    { f: F.bilde("fordoyelse", { navn: ["munn", "spiseror", "lever", "magesekk", "bukspytt", "tynntarm", "tykktarm", "endetarm"], anim: false }), t: "Munnen begynner med stivelsen og magesekken med proteinene. I tynntarmen går næringen over i blodet." },
    `Følg en skje suppe. I **munnen** begynner spyttet å klippe stivelse. I **magesekken** er det så surt at proteinene mister formen og bakterier dør. I **tynntarmen** kommer det enzymer fra bukspyttkjertelen og galle fra leveren, og her går det meste over i blodet. Innsiden er full av små utvekster, så overflaten blir på størrelse med en liten leilighet. **Tykktarmen** henter vannet tilbake og huser bakteriene som tar fiberen.`,
    { gjor: "Tygg en bit grovt brød uten å svelge i to minutter. Legg merke til hvordan smaken endrer seg. Forklar hva som skjer, med ordene *stivelse*, *enzym* og *glukose*. (Kontroll: Tygg en bit ost på samme måte. Skjer det samme?)", navn: "Søtt brød" }
  ], oppg: [
    { grad: 1, sp: "Hva brukes det mest til: drivstoff, byggestein eller hjelper?\na) stivelse\nb) protein\nc) vitamin C\nd) fett", svar: "a) drivstoff\nb) byggestein\nc) hjelper\nd) drivstoff (og byggestein i cellehinner)" },
    { grad: 2, sp: "En brødskive har 6 g protein, 20 g karbohydrater og 2 g fett. Regn ut energien.", svar: "Protein: 6 · 17 = 102 kJ. Karbohydrater: 20 · 17 = 340 kJ. Fett: 2 · 37 = 74 kJ. Til sammen 516 kJ." },
    { grad: 3, sp: "Hvorfor får vi energi fra stivelse, men nesten ikke fra fiber, når begge er kjeder av sukker?", svar: "Bitene i fiber er bundet sammen på en annen måte. Enzymene våre passer til bindingene i stivelse, men ikke til bindingene i fiber. Da blir ikke fiberen klippet opp i små nok biter til å gå gjennom tarmveggen. Bakteriene i tykktarmen har enzymer som kan, og vi får bare litt ut av det de lager." },
    { grad: 4, sp: "Hodan får 40 bestillinger på suppe med ekstra protein til dem som rigger. Hun kan enten doble ertene (60 g til) eller legge i 50 g kokt skinke med 10 g protein. Tørre erter har omtrent 22 g protein og 13 g fiber per 100 g. Sammenlign de to på protein, fiber og på hvem som kan spise maten.", svar: "Doble erter: 60 g · 0,22 ≈ 13 g protein og 60 · 0,13 ≈ 8 g fiber i tillegg.\nSkinke: 10 g protein, ingen fiber, mer salt.\nErtene gir litt mer protein og mye mer fiber, og alle kan spise dem, også vegetarianere og dem som ikke spiser svin. Skinke har aminosyrene i bedre balanse, men det dekker flatbrødet.\nEn mulig ulempe med doble erter: Suppa blir tykk, og magen kan bli urolig." },
    { grad: 5, sp: "«Karbohydrater er usunt.» «Fett er usunt.» «Man trenger proteinpulver for å få muskler.» Velg to av påstandene. Forklar hva som er sant i dem, og hva som er galt.", svar: "Karbohydrater: Mye sukker er usunt for tennene og gir lite annet enn energi. Men grovt korn, poteter, bønner og frukt er også karbohydrater, og de gir fiber, vitaminer og jevn energi.\nFett: Mye mettet fett er uheldig for hjertet. Men umettet fett trenger vi, både i cellehinnene og for å ta opp vitaminer.\nProteinpulver: Muskler bygges av aminosyrer, men de kommer fra all protein. En vanlig, variert kost gir de fleste nok, også dem som trener. Det er belastningen og hvilen som får muskelen til å vokse.\nGode svar skiller mellom *stoffet* og *mengden og kilden*." }
  ] },

  { navn: "Suppe til alle", ferd: ["nfy-kosthold"], antall: [1, 1, 1, 0, 0], inn: [
    `«Alle» på en festival betyr dette: noen som er vegetarianere, noen som er muslimer, noen med cøliaki, noen med allergi, noen som bare liker pølse, en unge på fire og Gudrun på 78.

Hodan kunne laget syv retter. Hun velger én som nesten alle kan spise, og en liste ved siden av som sier nøyaktig hva som er i den. Det er en faglig avgjørelse, og den er god.

### Helheten, ikke enkeltmåltidet

**Kostrådene** fra Helsedirektoratet handler om vanene over tid. En kake er ikke farlig. En gulrot redder ingen.`,
    { f: F.bilde("tallerken", { navn: true, anim: false }), t: "Tallerkenmodellen: omtrent en tredel av hver er en grei huskeregel når du setter sammen et måltid." },
    { tab: [["Mat", "Råd fra Helsedirektoratet"], ["Frukt, bær og grønt", "5–8 porsjoner om dagen"], ["Grove kornvarer", "hver dag"], ["Fisk", "300–450 g i uka, altså 2–3 middager"], ["Rødt kjøtt", "høyst 350 g i uka, ferdig tilberedt"], ["Vann", "beste tørstedrikk"]], t: "Hovedlinjene i kostrådene som gjaldt i 2026." },
    `Hvorfor så variert? Fordi ingen matvare har alt. Fisk gir jod og vitamin D, grønnsaker gir vitamin C og fiber, bønner gir protein og jern. Spiser du mye forskjellig, trenger du ikke regne.

### Når maten er farlig

For noen er helt vanlig mat farlig, og ordene blandes ofte:

- **Allergi:** Immunforsvaret angriper noe ufarlig. En alvorlig reaksjon kan gi hevelse i halsen og stoppe pusten. Bruk adrenalinpennen hvis personen har en, og ring 113.
- **Cøliaki:** Gluten får immunforsvaret til å skade tarmen. En smule er nok.
- **Laktoseintoleranse:** Kroppen mangler enzymet som deler melkesukker. Det gir vondt i magen, men er ikke farlig.

Den som serverer mat, skal opplyse skriftlig om fjorten bestemte **allergener**.`,
    { f: allergenbrett(), t: "De fjorten allergenene. Gluten gjelder kornslag som hvete, rug og bygg. Bløtdyr er blant annet blåskjell og blekksprut." },
    `Hodan går gjennom oppskriften. Erter, gulrot, løk og rapsolje er ikke på lista. Men buljongen er. På baksiden av pakken står det *selleri*, med fete bokstaver. Hun bytter til en buljong uten. Flatbrødet inneholder bygg og hvete, altså gluten, så hun kjøper inn et glutenfritt i tillegg og holder det i en egen boks med egen klype.`,
    { feil: "«Du kan bare plukke ut nøttene.»", rett: "Den som er allergisk, kan reagere på spor så små at du ikke ser dem. Kniven, fjøla og øsa må være rene. Er du ikke sikker, sier du det: «Jeg vet ikke, så jeg ville ikke tatt sjansen.» Det er et profesjonelt svar." },
    `### Mat koster naturen noe

All mat trenger areal, vann og energi, og fører til utslipp av klimagasser. For å kunne sammenligne regner man om til kilo **CO₂-ekvivalenter**: den mengden karbondioksid som ville varmet like mye.`,
    { f: klimasoyler(), t: "Kilo CO₂-ekvivalenter per kilo mat, gjennomsnitt i hele verden (Poore og Nemecek, 2018)." },
    { eks: "Hodan trenger 60 g erter til hver av 360 porsjoner. Hva slipper det ut? Hva om hun brukte like mye storfekjøtt?", los: ["Mengde: $360\\cdot60=21\\,600$ g $=21{,}6$ kg.", "Erter: $21{,}6\\cdot1\\approx22$ kg CO₂-ekvivalenter.", "Storfe, verdenssnitt: $21{,}6\\cdot99\\approx2140$ kg. Det er omtrent hundre ganger så mye.", "Til sammenligning slipper en bensinbil ut rundt 170 g per kilometer. 2140 kg er som å kjøre $2\\,140\\,000:170\\approx12\\,600$ km."] },
    `Men ett tall forteller ikke alt, og det er lurt å kunne begge sider:

- Tallet for storfe gjelder dyr som bare holdes for kjøttet. Kjøtt fra melkekuer ligger på omtrent en tredel. Norsk storfekjøtt ligger som regel under verdenssnittet.
- Kyr og sauer er **drøvtyggere**. De lager mat av gress i dalsider der det er for bratt og kaldt til å dyrke korn, og de holder landskapet åpent. Samtidig rapper de **metan**, en sterk klimagass.
- Mange dyr spiser også kraftfôr av korn og soya, som kunne gitt mat direkte til mennesker.

### Det verste er å kaste den

**Matsvinn** er mat som kunne vært spist, men blir kastet. I 2024 ble det kartlagt 407 000 tonn i Norge, eller 73 kg per person (Matvett). Målet er en halvering innen 2030. Når maten går i søpla, er alt arbeidet, jorda og energien brukt til ingenting.`,
    { f: flytkort([["planlegg\nantallet", "#dbe8f5"], ["eldst\nførst", "#fdf0c8"], ["server litt\nom gangen", "#e2ecd5"], ["bruk\nrestene", "#fbe3d6"]], { h: 78, alt: "Fire kort med piler: planlegg antallet, eldst først, server litt om gangen, bruk restene" }), t: "Fire steder der et kjøkken kan spare mat." },
    { tenk: "Hvorfor blir det mindre svinn når folk får små tallerkener og kan komme tilbake, enn når alle får en stor porsjon med en gang?", svar: "Folk tar etter øynene, ikke etter sulten. Det som er øst opp på en tallerken, må kastes. Det som er igjen i en varm kjele, kan serveres til neste, eller kjøles ned og brukes dagen etter." },
    `**Best før** betyr at varen er best før datoen, men ofte er bra lenge etter. Se, lukt og smak. **Siste forbruksdag** er noe annet. Det står på varer som kan bli farlige uten at du merker det, som kjøttdeig og fersk kylling. Etter den datoen kastes maten.`,
    { snakk: "Skal kantina på skolen ha en kjøttfri dag i uka for alle, eller skal det være et valg hver dag? Finn argumenter for begge, og skill mellom fakta (tall vi kan sjekke) og verdier (hva vi synes er viktig)." }
  ], oppg: [
    { grad: 1, sp: "«Best før» eller «siste forbruksdag»?\na) kyllingfilet\nb) havregryn\nc) kjøttdeig\nd) hermetiske tomater", svar: "a) siste forbruksdag\nb) best før\nc) siste forbruksdag\nd) best før" },
    { grad: 2, sp: "Et sykehjem kaster 14 kg middag om dagen og serverer 80 personer.\na) Hvor mange gram er det per person?\nb) Hvor mye blir det i året?", svar: "a) 14 000 g : 80 = 175 g per person.\nb) 14 · 365 = 5110 kg, altså over fem tonn." },
    { grad: 3, sp: "Er det allergi, cøliaki eller laktoseintoleranse?\na) Noen får vondt i magen av vanlig melk, men tåler gulost.\nb) Noen får utslett og tung pust etter en reke.\nc) Noen får skadet tarm av hvetemel.", svar: "a) Laktoseintoleranse. Gulost har nesten ikke melkesukker igjen.\nb) Allergi. Ring 113 ved tung pust.\nc) Cøliaki." },
    { grad: 4, sp: "En skole serverer 200 lunsjer om dagen, fem dager i uka. Én dag i uka byttes en rett med 100 g svinekjøtt ut med en rett med 100 g erter eller bønner. Hvor mye mindre klimagass blir det i løpet av 38 skoleuker? Nevn én ting tallet ikke tar med.", svar: "Kjøtt per uke: 200 · 0,1 = 20 kg.\nSvin: 20 · 12 = 240 kg. Erter: 20 · 1 = 20 kg. Forskjell 220 kg per uke.\n220 · 38 = 8360 kg CO₂-ekvivalenter.\nIkke med: om elevene faktisk spiser den nye retten (kastes den, forsvinner gevinsten), resten av retten, frakt og koking, eller at norske tall avviker fra verdenssnittet." },
    { grad: 5, sp: "Lag en meny med to retter til en arbeidsplass du kjenner, der alle skal kunne finne noe å spise. Begrunn den med næring, allergener, tro og livssyn, pris og svinn. Pek på det vanskeligste valget.", svar: "Et godt svar\n1. har minst én rett uten kjøtt og uten de vanligste allergenene, og sier hvilke av de fjorten som er i den andre,\n2. viser hvor protein, fiber og grønt kommer fra,\n3. bruker en felles råvare i begge rettene for å få ned svinn og pris,\n4. nevner rutiner: egne redskaper, skriftlig liste, noen som kan svare,\n5. er ærlig om avveiningen, for eksempel: Fisk er bra for næringen, men dyrere og et allergen, så den kommer bare annenhver uke." }
  ] },

  { navn: "Test deg selv", km: "KM13894 KM13895", inn: [
    `### Stauren til Hodan

Skolen har to kjeler på 60 liter. Mer suppe enn det får hun ikke kokt på komfyren i hovedhuset. En porsjon er 3 desiliter.`,
    { eks: "Hvor mange kan få suppe?", los: ["Til sammen: $2\\cdot60=120$ liter. Det er 1200 desiliter.", "Porsjoner: $1200:3=400$.", "Noe blir igjen i kjelen, noe blir smakt på, og de som jobber, må også ha mat. Hodan setter av en tidel: $400\\cdot0{,}1=40$ porsjoner.", "Igjen til gjestene: $400-40=360$."], navn: "Tallet på døra: suppa" },
    { f: staurer(2), t: "Hodan skriver «360 gjester». Dørene er fortsatt lavest." },
    `Forutsetningen skriver hun under: *Alle spiser én porsjon.* Er det riktig? På skolens julemiddag i fjor spiste hver tredje to porsjoner. Er det slik på festivalen også, holder ikke suppa til 360.

Hun kan løse det på flere måter. Hun kan lage mindre porsjoner og la folk komme tilbake. Hun kan ha mer flatbrød. Hun kan regne ut hvor mange som *egentlig* får nok, og skrive et lavere tall. Eller hun kan spørre folk når de kjøper billett.

Hun velger det siste. Et spørreskjema på billettsiden koster ingenting, og hun får vite tre ting på én gang: hvor mange som vil ha mat, hvem som trenger noe glutenfritt, og hvem som har allergi. Navnene samler hun ikke inn. Opplysninger om helse er private, og hun trenger bare antallet.`,
    { eks: "Av 120 som har svart, vil 96 ha suppe, og 24 av dem tror de spiser to porsjoner. Hvor mange porsjoner trengs per person som kommer?", los: ["96 vil ha suppe. 24 av dem tar to, altså $96+24=120$ porsjoner.", "Det er 120 porsjoner til 120 personer: i snitt 1 per person som kommer.", "Hodans enkle forutsetning holdt, men av en annen grunn enn hun trodde. Noen spiser ikke, og andre spiser dobbelt.", "Feilkilde: De som svarte først, er kanskje de som er mest opptatt av mat."], navn: "Holder forutsetningen?" },
    `Å prøve sin egen forutsetning før noen andre gjør det, er en av de beste vanene du kan ha, på et kjøkken og på en eksamen.

### Kjelen som skal flyttes

Så er det et problem til. Komfyren står innerst på kjøkkenet til Gudrun, og suppa skal serveres i låven, åtti meter unna. Emil tilbyr seg å bære.`,
    { eks: "Kan to personer bære en full kjele på 60 liter?", los: ["**Tyngden:** Suppe veier omtrent som vann, 1 kg per liter. Kjelen selv veier 8 kg. Til sammen $60+8=68$ kg.", "**Per person:** $68:2=34$ kg. Arbeidstilsynet anbefaler å unngå enkeltløft over 25 kg, også når alt annet ligger til rette, og å ikke bære lenger enn 20 meter.", "**Avstanden:** To som bærer en varm kjele, holder den *ut* fra kroppen for ikke å brenne seg. 40 cm gir $34\\cdot9{,}81\\cdot0{,}4\\approx133$ Nm på hver rygg. Det er mer enn kassen på 20 kg på strak arm.", "**Det som kan gå galt:** Suppe på 80 grader i fanget. K = 4.", "**Tiltak ovenfra:** Ikke bær den. Tapp suppa over i bokser på 5 liter med lokk, og kjør dem på tralle. Så kommer en ryddig og opplyst vei. Vottene kommer til slutt."], navn: "Mønstersvar: løft, varme og risiko i ett" },
    `Legg merke til at svaret bruker kunnskap fra to kapitler, og at det ender i noe man kan gjøre. Slik er oppgavene i arbeidslivet. Ingen kommer og sier: «Her er en oppgave om dreiemoment.» De sier: «Kan du ta den andre enden?» Da er det du som må se at regnestykket finnes, og si at dere venter til tralla er hentet.

Hodan velger boksene. Da løser hun enda et problem samtidig. Små bokser kjøles fortere enn en stor kjele, og det skal vise seg å bli viktig når suppa lages dagen før. Hvor viktig det er, og hvor kaldt og hvor fort det må gå, kommer i kapittel 8.

### Blandede oppgaver`,
    { regel: "- Er det et løft eller en stilling? Tenk avstand til kroppen, og hvem som skal ordne hva.\n- Er det et råd eller en overskrift? Tenk hvem, hva de vil, og hvordan de vet det. Tenk også *fra hva til hva*.\n- Er det gram og kilojoule? Bruk 17, 17 og 37.\n- Er det mat til mange? Tenk allergener, svinn og klima.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hva gir mest energi per gram?\na) stivelse\nb) protein\nc) fett\nd) fiber", svar: "c) fett" },
    { grad: 2, sp: "En kjele rommer 45 liter. Hvor mange porsjoner på 2,5 dl blir det?", svar: "45 liter = 450 dl. 450 : 2,5 = 180 porsjoner." },
    { grad: 3, sp: "En annonse sier at et armbånd «ga bedre søvn hos 7 av 10». Hva mangler du for å kunne vurdere påstanden?", svar: "En kontrollgruppe med et armbånd uten virkning (placebo). Hvor mange som var med, og hvordan de ble valgt. Hvordan søvnen ble målt. Hvem som betalte for undersøkelsen." },
    { grad: 3, sp: "Hvorfor legger Hodan en appelsinbåt ved siden av ertesuppa?", svar: "Vitamin C i appelsinen gjør det lettere for kroppen å ta opp jernet i ertene." },
    { grad: 4, sp: "En lærling i lagerarbeid sover seks timer, løfter fra gulvet hele dagen og har fått vondt i ryggen. Sjefen sier: «Du må trene mer.» Skriv et svar til sjefen med minst tre tiltak, og si hvem som har ansvar for hvert.", svar: "Eksempel:\n1. Varene bør stå i hoftehøyde, ikke på gulvet. Det er arbeidsplassens ansvar og fjerner det verste løftet.\n2. Løftebord eller tralle, og opplæring i å holde varene tett inntil. Arbeidsplassen skaffer, lærlingen bruker.\n3. Bytte mellom oppgaver gjennom dagen. Felles ansvar.\n4. Mer søvn og litt bevegelse utenom. Lærlingens ansvar.\nTrening kan hjelpe, men gjør ikke et dårlig løft godt. Varer smertene, bør lærlingen til lege." },
    { grad: 5, sp: "Ta et helsespørsmål folk er uenige om, for eksempel energidrikk og aldersgrense eller skolestart klokka ti. Skriv en drøfting på omtrent 150 ord med to sider, minst ett tall du har sjekket, og et standpunkt.", svar: "Et godt svar\n1. stiller spørsmålet klart,\n2. gir hver side sitt sterkeste argument, ikke en karikatur,\n3. har minst ett tall med kilde og år,\n4. skiller mellom fakta og verdier (helse mot frihet, for eksempel),\n5. ender med et standpunkt og sier hva som talte tyngst, og hva som kunne ha fått deg til å skifte mening." }
  ] }
  ],
  sam: [
    "Søvn, bevegelse og hvile er vedlikehold. 17 timer våken svarer til omtrent 0,5 promille på en reaksjonstest.",
    "Et løft er kraft ganger avstand. Hold det tunge tett inntil kroppen.",
    "Spør hvem som står bak et råd, hva de vil, hvordan de vet det, og hva andre sier. Spør også: fra hva til hva?",
    "Karbohydrater og protein gir 17 kJ per gram, fett 37. Proteiner er byggesteiner, vitaminer og mineraler er hjelpere.",
    "Et sted som serverer mat, skal opplyse skriftlig om de 14 allergenene.",
    "Matsvinnet i Norge var 73 kg per person i 2024. Det billigste klimatiltaket på et kjøkken er å bruke opp maten."
  ],
  samf: kortfire()
}
]];
}
