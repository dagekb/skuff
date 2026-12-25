/* Kjemi 2, kapittel 3: Midt på veien. Likevekter, massevirkningsloven og Q. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, MORK, VANN, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, ion, beger, trippel, sym, tonne, fraktbrev, lysbue, pk, tall } = BOKER["kjemi-2"].v;
const N2 = (x, y, s = 1, v = 0) => G(x, y, s, C(-7, 0, 9, "#4f7fd0", 1.6) + C(7, 0, 9, "#4f7fd0", 1.6), v), O2 = (x, y, s = 1, v = 0) => G(x, y, s, C(-7, 0, 9, "#e4523b", 1.6) + C(7, 0, 9, "#e4523b", 1.6), v), NO = (x, y, s = 1, v = 0) => G(x, y, s, C(-7, 0, 9, "#4f7fd0", 1.6) + C(7, 0, 9, "#e4523b", 1.6), v);
const ovn = () => { const r = terning(5), inn1 = [[N2, 40, 60], [N2, 92, 38], [O2, 58, 110], [N2, 116, 88], [N2, 34, 158], [N2, 100, 142], [O2, 132, 184], [N2, 66, 204], [N2, 126, 236], [N2, 38, 250]], ut = [[N2, 520, 44], [N2, 588, 64], [NO, 540, 98], [N2, 606, 122], [N2, 526, 152], [O2, 588, 178], [N2, 544, 206], [N2, 612, 226], [N2, 526, 252]];
  return fig(640, 290, R(0, 0, 640, 290, "#efece4", 6, 0) + C(320, 146, 128, "#5b5663", 5, "#26222c") + C(320, 146, 110, "#2b2730", 3, "#26222c") + seri(12, i => { const a = i / 12 * 2 * Math.PI + .26; return C(320 + 119 * Math.cos(a), 146 + 119 * Math.sin(a), 4.5, "#a5a0ad", 1.4, "#26222c"); }) + lysbue(320, 146, 98) + inn1.map(([f, x, y]) => f(x, y, 1.15, r() * 180)).join("") + pil(152, 146, 186, 146, S, 4) + pil(456, 146, 490, 146, S, 4) + ut.map(([f, x, y]) => f(x, y, 1.15, r() * 180)).join(""), "En rund ovn med en skive av ild. Til venstre går nitrogen- og oksygenmolekyler inn. Til høyre kommer nesten bare de samme ut igjen, og ett molekyl nitrogenmonoksid", 640); };
const qlinje = () => fig(640, 168, `<defs><linearGradient id="k2q"><stop offset="0" stop-color="#cfe0f3"/><stop offset=".5" stop-color="#f3efe2"/><stop offset="1" stop-color="#f3cfc0"/></linearGradient></defs>` + R(20, 66, 600, 34, "url(#k2q)", 17, 2) + strek("M320 48V118", S, 4) + TX(320, 36, "Q = K: likevekt", { s: 20, v: 700 }) + pil(70, 83, 286, 83, BLA, 5) + pil(570, 83, 354, 83, ROD, 5) + TX(20, 132, "Q < K: for lite produkt,\ngår mot høyre", { s: 18, a: "start", f: BLA }) + TX(620, 132, "Q > K: for mye produkt,\ngår mot venstre", { s: 18, a: "end", f: ROD }), "En linje der Q er mindre enn K til venstre og større enn K til høyre. Fra begge sider går pilene mot midten, der Q er lik K", 620);
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 3 MIDT PÅ VEIEN ==================== */
{ navn: "Midt på veien", f: ovn(),
  laer: ["sette opp massevirkningsloven for en likevekt", "bruke Q til å forutsi hvilken vei en reaksjon går", "forklare hva som skjer når noen endrer konsentrasjon, trykk eller temperatur", "regne ut K, og regne ut hvor mye det blir av hvert stoff", "vurdere om en utregning gir et rimelig svar"],
  inn: [
    `Ut av en av de hetteste ovnene i verden kom det nesten bare luft. Hydro brukte strøm nok til en by for å varme opp gassen, og når den kom ut igjen, var bare noen få prosent av molekylene blitt til NO. Resten var nitrogen og oksygen, slik de kom inn.

Ingeniørene var ikke dumme, og ovnene var ikke dårlige. Reaksjonen stoppet midt på veien av seg selv. Hvor den stopper, kan regnes ut, og regelen for det ble funnet av to nordmenn før noen av ingeniørene var født.`
  ],
  del: [
  { navn: "Loven fra Christiania", ferd: ["kj2-massevirkning"], km: "KM6239 KM6219", antall: [1, 1, 1, 1, 1], inn: [
    `Cato Guldberg var matematiker. Peter Waage var kjemiker. De var venner fra studietiden, ble svogere, og begge ble professorer i Christiania. I mars 1864 la de fram et arbeid for Videnskabs-Selskabet. De hadde blandet stoffer i ulike mengder, ventet til ingenting endret seg lenger, og målt hva som var igjen. Uansett hva de startet med, fant de den samme sammenhengen mellom mengdene til slutt.

Arbeidet var på norsk, og ute i Europa var det ingen som leste det. De prøvde igjen på fransk i 1867. I 1877 kom nederlenderen Jacobus van 't Hoff til det samme uten å kjenne til dem. Først da de skrev på tysk i 1879, fikk de æren. En oppdagelse som ingen forstår språket i, må gjøres en gang til.

### Reaksjonen som går begge veier

Når N₂ og O₂ blir til NO, blir det etter hvert færre av dem, så reaksjonen mot høyre går saktere. Samtidig blir det mer NO, så reaksjonen mot venstre går fortere. Til slutt er de like raske. Da endrer ikke mengdene seg lenger, selv om molekylene reagerer hele tiden. Det er en **kjemisk likevekt**. Den er *dynamisk*, ikke stille.`,
    { regel: `For likevekten a A + b B ⇌ c C + d D er brøken

$$K = \\dfrac{[\\text{C}]^c \\cdot [\\text{D}]^d}{[\\text{A}]^a \\cdot [\\text{B}]^b}$$

alltid like stor ved samme temperatur. **K** er **likevektskonstanten**.

- Produkter over, reaktanter under.
- Tallene i likningen blir eksponenter.
- Faste stoffer, rene væsker og løsemiddelet er ikke med.`, navn: "Massevirkningsloven" },
    `Hvorfor er ikke faste stoffer med? Konsentrasjonen inni en kalkstein er den samme enten steinen er stor eller liten. Et tall som aldri endrer seg, kan like godt ligge inne i K.

$$\\text{N}_2\\text{(g)} + \\text{O}_2\\text{(g)} \\,\\text{⇌}\\, 2\\,\\text{NO(g)}$$ $$K = \\dfrac{[\\text{NO}]^2}{[\\text{N}_2] \\cdot [\\text{O}_2]}$$

$$\\text{CaCO}_3\\text{(s)} \\,\\text{⇌}\\, \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$$ $$K = [\\text{CO}_2]$$

I den siste er det bare gassen som teller. Er det for lite CO₂ over steinen, brytes mer av den ned.

### Hva størrelsen på K forteller

Er K mye større enn 1, er det mest produkter ved likevekt. Er K mye mindre enn 1, er det mest reaktanter. For NO er K omtrent 0,03 ved 3000 °C. Ved 25 °C er den 5 · 10⁻³¹. Det er grunnen til at vi kan puste: Lufta er full av nitrogen og oksygen som er nesten helt i ro med hverandre.

K sier derimot *ingenting* om farten. Den forteller hvor målet er, ikke når du kommer fram.

### Q: hvor er vi nå?

Setter du inn konsentrasjoner som ikke er målt ved likevekt, i den samme brøken, kalles svaret **Q**, reaksjonskvotienten. Sammenlign Q og K, så vet du hvilken vei reaksjonen vil gå.`,
    { f: qlinje(), t: "Q er der du står. K er der du skal. Reaksjonen går alltid i retning K." },
    { eks: "I en beholder på 1,0 L ved 3000 °C er det 0,040 mol N₂, 0,010 mol O₂ og 0,0050 mol NO. K = 0,027. Er det likevekt? Hvis ikke, hvilken vei går reaksjonen?", navn: "Hvor er vi?", los: ["**Uttrykket:** $Q = \\dfrac{[\\text{NO}]^2}{[\\text{N}_2] \\cdot [\\text{O}_2]}$. Volumet er 1,0 L, så tallene er allerede mol/L.", "**Sett inn:** $Q = \\dfrac{0{,}0050^2}{0{,}040 \\cdot 0{,}010} = \\dfrac{2{,}5 \\cdot 10^{-5}}{4{,}0 \\cdot 10^{-4}} = 0{,}063$.", "**Sammenlign:** 0,063 er større enn 0,027. Det er for mye produkt.", "**Svar:** Det er ikke likevekt. Reaksjonen går mot venstre, og NO spaltes til Q har sunket til 0,027."] },
    `### Fanget underveis

Her lå problemet på Rjukan. Ved 3000 °C er det noen prosent NO. Når gassen kjøles, synker K, og Q er plutselig altfor stor. Da skal NO spaltes tilbake til luft. Gikk avkjølingen sakte, fikk man bruke strøm på ingenting.

Redningen var fart. Under omtrent 1500 °C går spaltingen så tregt at den i praksis stanser. Ovnene var derfor flate, og lufta ble presset raskt gjennom flammen. NO-molekylene ble sittende fast i en tilstand der de egentlig ikke hadde noe å gjøre. All NO i lufta over en by er der av samme grunn. Den er laget i varme motorer og kjølt ned for fort.`,
    { tenk: "K for spalting av NO ved romtemperatur er 2 · 10³⁰. Hvorfor blir ikke lufta i en veitunnel ren av seg selv i løpet av natten?", svar: "K sier at spaltingen kan gå nesten helt ut, men ikke hvor fort. Bindingene i NO er sterke, og ved romtemperatur har nesten ingen kollisjoner nok energi. En katalysator i eksosanlegget gir reaksjonen en lettere vei." },
    { feil: "Ved likevekt er det like mye av alle stoffene.", rett: "Ved likevekt er de to *reaksjonene* like raske. Mengdene er konstante, men de er nesten aldri like store. I ovnen på Rjukan var det omtrent 75 N₂ for hvert 6 NO." }
  ], oppg: [
    { grad: 1, sp: "Sett opp uttrykket for K.\na) 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)\nb) CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)\nc) C(s) + CO₂(g) ⇌ 2 CO(g)", svar: "a) K = [SO₃]² : ([SO₂]² · [O₂]). b) K = [CO₂] · [H₂] : ([CO] · [H₂O]). Her er vann en gass og skal være med. c) K = [CO]² : [CO₂]. Karbon er fast og er ikke med." },
    { grad: 2, sp: "K for en reaksjon er 4,0 mot høyre. Hva er K for den samme reaksjonen skrevet baklengs? Hva blir K hvis alle koeffisientene dobles?", svar: "Baklengs: 1 : 4,0 = 0,25. Doblet: 4,0² = 16, fordi alle eksponentene dobles." },
    { grad: 3, sp: "For H₂(g) + I₂(g) ⇌ 2 HI(g) er K = 50. Hvilken vei går reaksjonen når [H₂] = 0,10, [I₂] = 0,20 og [HI] = 1,2 mol/L?", svar: "Q = 1,2² : (0,10 · 0,20) = 1,44 : 0,020 = 72. Q er større enn K, så den går mot venstre." },
    { grad: 3, sp: "Kalkstein varmes til 900 °C i to beholdere. Den ene er lukket, den andre har et sug som fjerner gassen. I den ene stopper reaksjonen, i den andre går den til alt er brukt opp. Forklar med K og Q.", svar: "K = [CO₂]. I den lukkede stiger [CO₂] til den er lik K, og da er det likevekt. I den andre fjernes gassen hele tiden, så Q er alltid mindre enn K, og reaksjonen fortsetter mot høyre." },
    { grad: 4, sp: "En elev skriver: «K er stor, derfor går reaksjonen fort.» En annen: «K er stor, derfor blir det mye produkt.» Vurder begge. Finn et eksempel som viser forskjellen.", svar: "Den første tar feil. K sier ikke noe om farten. Den andre har rett om blandingen ved likevekt, men bare hvis vi venter lenge nok. Hydrogen og oksygen har en enorm K, men kan stå sammen i årevis uten å reagere hvis ingen tenner på." },
    { grad: 5, sp: "Guldberg og Waage skrev på norsk og ble oversett.\na) I dag publiseres nesten all kjemi på engelsk. Gi ett argument for og ett mot.\nb) van 't Hoff fant loven uten å kjenne til dem. Hva forteller det om loven?\nc) Hvem bør få æren når to finner det samme uavhengig av hverandre?", svar: "a) For: Alle kan lese det samme, og ingen må finne det på nytt. Mot: Fagspråk på norsk kan forvitre, og de som har engelsk som morsmål, får en fordel. b) At den beskriver noe i naturen og ikke bare i hodet til to nordmenn. Når flere uavhengig kommer til det samme, styrkes det. c) Vanligst er at den som offentliggjorde først, får æren. Gode svar drøfter også om det teller at andre kunne lese det." }
  ] },
  { navn: "Når noen forstyrrer", ferd: [], km: "KM6239", antall: 0, inn: [
    `En likevekt er som en god samtale: Den går av seg selv til noen kommer inn i rommet. I kjemi er det tre slags forstyrrelser. Noen tilsetter eller fjerner et stoff, noen endrer trykket, eller noen endrer temperaturen.

Du kjenner kanskje **Le Chateliers prinsipp**: En likevekt som blir forstyrret, forskyves i den retningen som motvirker endringen. Med Q og K kan du si *hvorfor*.

### Mer av et stoff

Tilsett mer N₂ til likevekten N₂ + 3 H₂ ⇌ 2 NH₃. Da vokser nevneren i brøken, så Q blir mindre enn K. Reaksjonen må gå mot høyre til brøken er riktig igjen. K er den samme hele tiden.

Å *fjerne* produkt virker på samme måte. I ammoniakkfabrikker kjøles gassen til ammoniakken blir væske og renner ut. Q blir liten, og resten av gassen sendes inn i ovnen på nytt. Slik kan nesten alt nitrogenet utnyttes, selv om bare en brøkdel reagerer for hver runde.`,
    { f: diagram({ x: [0, 12, 2], y: [0, 1, .2], xn: "tid", yn: "mol/L", b: 620, h: 320, serier: [{ p: [[0, .4], [4, .4], [4, .9], ...pk(4.2, 12, .2, t => .875 + .025 * Math.exp(-1.1 * (t - 4)))], glatt: false, f: BLA, navn: "N₂", sted: [11.9, .78], a: "end" }, { p: [[0, .5], [4, .5], ...pk(4.2, 12, .2, t => .426 + .074 * Math.exp(-1.1 * (t - 4)))], glatt: false, f: MORK, navn: "H₂", sted: [11.9, .46], a: "end" }, { p: [[0, .3], [4, .3], ...pk(4.2, 12, .2, t => .349 - .049 * Math.exp(-1.1 * (t - 4)))], glatt: false, f: GRONN, navn: "NH₃", sted: [11.9, .26], a: "end" }], ekstra: (X, Y) => TX(X(4) - 12, Y(.88), "mer N₂", { s: 18, a: "end", f: BLA }) + TX(X(1.6), Y(.62), "likevekt", { s: 18, f: MORK }) + TX(X(8), Y(.62), "ny likevekt", { s: 18, f: MORK }), alt: "Nitrogen får et hopp oppover og synker litt igjen. Hydrogen synker, og ammoniakk stiger til en ny likevekt" }), t: "Bare litt av det nye nitrogenet blir brukt. Endringene følger likningen: H₂ faller tre ganger så mye som N₂ etter hoppet. K er 1,8 både før og etter." },
    `### Mindre plass

Når volumet halveres, dobles alle konsentrasjonene. Men i brøken er noen av dem opphøyd i flere enn andre. For N₂O₄ ⇌ 2 NO₂ blir telleren fire ganger så stor og nevneren to ganger så stor, så Q dobles. Reaksjonen går mot venstre, der det er færrest gassmolekyler.

Er det like mange gassmolekyler på begge sider, som i N₂ + O₂ ⇌ 2 NO, betyr trykket ingenting. Brøken forblir den samme. Høyt trykk hjalp derfor ikke på Rjukan, mens det var helt avgjørende for Haber.`,
    { eks: "En sprøyte inneholder 0,80 mol/L N₂O₄ og 0,40 mol/L NO₂ i likevekt (K = 0,20). Stempelet trykkes inn til halvt volum. Regn ut Q, og finn ut hva som skjer. NO₂ er brun, N₂O₄ er fargeløs.", navn: "Brun, brunere, lysere", los: ["**Rett etter:** Begge konsentrasjonene dobles, til 1,60 og 0,80 mol/L.", "**Q:** $\\dfrac{0{,}80^2}{1{,}60} = 0{,}40$. Det er dobbelt så stort som K.", "**Retning:** Mot venstre, fra NO₂ til N₂O₄.", "**Hvor langt?** Kall økningen i N₂O₄ for *x*. Da er $\\dfrac{(0{,}80 - 2x)^2}{1{,}60 + x} = 0{,}20$, som gir *x* = 0,108. Ny likevekt: 0,58 mol/L NO₂ og 1,71 mol/L N₂O₄.", "**Det vi ser:** Først blir gassen mørkere, for den er presset sammen. Så blir den litt lysere. Den blir *ikke* lysere enn den var: 0,58 er mer enn 0,40."] },
    `### Varmere

Temperaturen er den eneste som endrer selve K. Varme virker som om den var et stoff i likningen. I en **endoterm** reaksjon står den til venstre, og mer varme gir mer produkt. I en **eksoterm** står den til høyre, og mer varme gir mindre.

- N₂ + O₂ ⇌ 2 NO er endoterm (+180 kJ). K stiger med temperaturen. Derfor lysbue.
- N₂ + 3 H₂ ⇌ 2 NH₃ er eksoterm (−92 kJ). K synker med temperaturen. Derfor ville Haber ha det kaldt.

De to metodene for å fange nitrogen fra lufta trekker altså i hver sin retning.`,
    { f: diagram({ x: [1500, 3500, 500], y: [0, 8, 2], xn: "°C", yn: "% NO ved likevekt i luft", b: 600, h: 300, serier: [{ p: pk(1500, 3227, 57.5, t => { const T = t + 273, K = Math.exp(-(180000 - 25 * T) / 8.31 / T); let a = 0, b = 21; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (4 * m * m > K * (78 - m) * (21 - m)) b = m; else a = m; } return 2 * a; }), f: ROD }], ekstra: (X, Y) => strek(`M${X(3000)} ${Y(0)}V${Y(6.04)}H${X(1500)}`, GRA, 2, 'stroke-dasharray="6 6"') + C(X(3000), Y(6.04), 7, ORANSJE, 2) + TX(X(2960), Y(6.5), "lysbuen på Rjukan", { s: 18, a: "end", f: ORANSJE }), alt: "Prosent nitrogenmonoksid ved likevekt i luft stiger fra 0,4 ved 1500 grader til 6 ved 3000 grader" }), t: "Regnet ut med ΔH = 180 kJ og ΔS = 25 J/K. Selv den varmeste flammen gir bare noen få prosent." },
    { tab: [["Endring", "Forskyves", "K"], ["mer av en reaktant", "mot høyre", "lik"], ["fjerner et produkt", "mot høyre", "lik"], ["høyere trykk", "mot færrest gassmolekyler", "lik"], ["varmere", "i endoterm retning", "endres"], ["katalysator", "ingen vei", "lik"]], t: "En katalysator gjør begge reaksjonene like mye raskere. Du kommer fortere til samme sted." },
    `### Fabrikker er kompromisser

For ammoniakk er lav temperatur best for *utbyttet* og høy temperatur best for *farten*. Høyt trykk er best for begge, men koster stål, strøm og sikkerhet. Tabellen er regnet ut for en blanding med én del N₂ og tre deler H₂.`,
    { tab: [["Trykk", "400 °C", "450 °C", "500 °C"], ["1 bar", "0,4 %", "0,2 %", "0,1 %"], ["50 bar", "16 %", "9 %", "6 %"], ["200 bar", "36 %", "25 %", "17 %"], ["300 bar", "43 %", "32 %", "23 %"]], t: "Prosent NH₃ ved likevekt, regnet med tabeller fra NIST og som ideelle gasser." },
    { gjor: `**På skolen med lærer.** Jern(III)ioner og tiocyanationer gir et ion som er blodrødt: Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺. Dere trenger 0,1 mol/L FeCl₃, 0,1 mol/L KSCN, vann, dråpeteller, seks reagensrør, isbad og varmt vannbad (ikke over 60 °C).

1. Bland omtrent ti dråper av hver i 50 mL vann. Løsningen skal bli klar oransje. Er den mørkerød, spe på med mer vann. Fordel på fem rør. Det første er sammenligning.
2. Rør 2: to dråper FeCl₃. Rør 3: to dråper KSCN. Skriv ned hva du tror *før* du drypper.
3. Rør 4 i isbad, rør 5 i varmt vann. Hvilken retning er eksoterm?
4. Hell halvparten av rør 1 over i et nytt rør, og fyll på like mye vann. Se rett ned gjennom begge. Er fargen like sterk ovenfra?

**Risiko:** FeCl₃ er etsende i konsentrert form og setter flekker. KSCN er skadelig å svelge og må *aldri* møte sterk syre. Briller og hansker. **Avfall:** egen dunk.`, navn: "Rødt som svarer" }
  ], oppg: [
    { grad: 1, sp: "Hvilken vei forskyves 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g), ΔH = −198 kJ?\na) mer oksygen\nb) høyere trykk\nc) høyere temperatur\nd) en katalysator", svar: "a) Mot høyre. b) Mot høyre, tre gassmolekyler blir to. c) Mot venstre. d) Ingen vei." },
    { grad: 2, sp: "I hvilke av disse endringene får K en ny verdi: volumet halveres, mer reaktant tilsettes, blandingen kjøles, en katalysator tilsettes?", svar: "Bare når blandingen kjøles. K avhenger bare av temperaturen." },
    { grad: 3, sp: "Bruk Q til å vise at N₂ + O₂ ⇌ 2 NO ikke forskyves når volumet halveres.", svar: "Alle konsentrasjonene dobles. Q = (2[NO])² : (2[N₂] · 2[O₂]) = 4[NO]² : (4[N₂][O₂]) = K. Q er uendret, så det er fortsatt likevekt." },
    { grad: 3, sp: "Hemoglobin (Hb) i blodet binder oksygen: Hb + 4 O₂ ⇌ Hb(O₂)₄.\na) Hva skjer i lungene, og hva skjer i en muskel?\nb) Karbonmonoksid binder seg til hemoglobin med en K som er mer enn 200 ganger så stor. Hvorfor kan litt CO være dødelig, og hvorfor gir man rent oksygen som behandling?", svar: "a) I lungene er [O₂] høy, og likevekten går mot høyre. I muskelen brukes O₂ opp, og den går mot venstre. b) CO vinner plassen selv ved lav konsentrasjon, så det blir lite hemoglobin igjen til oksygen. Rent O₂ gir høyere [O₂], og likevektene forskyves så CO fortrenges." },
    { grad: 4, sp: "En fabrikksjef vil senke temperaturen i ammoniakkovnen fra 450 til 400 °C for å få høyere utbytte.\na) Hvor mye øker likevektsverdien ved 200 bar?\nb) Hva kan gå galt?\nc) Hva slags oppfinnelse ville gjort forslaget godt?", svar: "a) Fra 25 til 36 %. b) Reaksjonen går saktere, så gassen rekker kanskje ikke fram til likevekt, og det blir mindre ammoniakk per time. c) En katalysator som virker godt ved lavere temperatur. Da kunne også trykket vært lavere." },
    { grad: 5, sp: "Le Chateliers prinsipp sier *hva* som skjer. Q og K sier *hvorfor*.\na) Tilsett edelgassen argon til en beholder med N₂O₄ ⇌ 2 NO₂ uten å endre volumet. Trykket stiger. Mange sier da at likevekten forskyves mot færre molekyler. Vis med Q at det er feil.\nb) Hva skjer hvis argon tilsettes mens trykket holdes konstant?", svar: "a) Volumet er likt, så konsentrasjonene av N₂O₄ og NO₂ er uendret. Q er uendret, og ingenting skjer. b) Da må volumet øke. Begge konsentrasjonene synker like mye, telleren (i andre) synker mest, Q blir mindre enn K, og likevekten forskyves mot høyre, mot flere molekyler." }
  ] },
  { navn: "Start, endring, likevekt", ferd: ["kj2-k"], km: "KM6239", antall: [1, 1, 1, 1, 1], inn: [
    `Så langt har vi visst hvilken *vei* det går. En fabrikk vil vite *hvor mye* det blir, og helst før den er bygd. Alt som trengs, er en tabell med tre rader, verdien av K og litt tålmodighet. Metoden er alltid den samme, både for gasser i en ovn, for estere i en kolbe og for syrer i vann.`,
    { regel: `1. **Start:** Konsentrasjonene før reaksjonen begynner.
2. **Endring:** Kall det ukjente *x*. Endringene følger koeffisientene: minus for det som brukes, pluss for det som dannes.
3. **Likevekt:** Start pluss endring. Bare *denne* raden skal inn i K.
4. **Løs** likningen, forkast umulige svar, og **kontroller** ved å sette inn i K.`, navn: "Tre rader" },
    `### Når du finner K

I det enkleste tilfellet er én likevektskonsentrasjon målt, og resten følger av tabellen.`,
    { eks: "1,00 mol/L N₂O₄ får stå til det er likevekt. Da måles 0,40 mol/L NO₂. Finn K for N₂O₄ ⇌ 2 NO₂.", navn: "Én måling er nok", los: ["**Endring:** NO₂ har økt med 0,40. Det dannes to NO₂ for hver N₂O₄, så N₂O₄ har minket med 0,20.", "**Likevekt:** [N₂O₄] = 1,00 − 0,20 = 0,80 og [NO₂] = 0,40 mol/L.", "**K:** $\\dfrac{0{,}40^2}{0{,}80} = 0{,}20$.", "**Vurdering:** K er under 1, og det er også mest reaktant igjen. Det henger sammen."] },
    `### Når du finner konsentrasjonene

Nå går vi andre veien: K er kjent, og *x* er ukjent. Av og til er det kvadrater både over og under brøkstreken. Da kan du ta kvadratroten på begge sider og slippe andregradslikningen.`,
    { eks: "1,0 mol/L H₂ og 1,0 mol/L I₂ blandes. K = 49 for H₂ + I₂ ⇌ 2 HI. Finn alle konsentrasjonene ved likevekt.", navn: "Et kvadrat over og et under", los: ["**Tabellen:** H₂ og I₂ er begge $1{,}0 - x$ ved likevekt. HI er $2x$.", "**Sett inn:** $\\dfrac{(2x)^2}{(1{,}0 - x)^2} = 49$", "**Kvadratroten:** $\\dfrac{2x}{1{,}0 - x} = 7{,}0$, for konsentrasjoner kan ikke være negative.", "**Løs:** $2x = 7{,}0 - 7{,}0x$, så $x = 7{,}0 : 9{,}0 = 0{,}78$.", "**Svar:** [H₂] = [I₂] = 0,22 mol/L og [HI] = 1,56 mol/L.", "**Kontroll:** $1{,}56^2 : 0{,}22^2 = 50$. Det stemmer med 49 når vi har rundet av."] },
    `### Lufta gjennom flammen

Nå kan vi regne ut det Birkeland og Eyde slet med. For N₂ + O₂ ⇌ 2 NO er det like mange gassmolekyler på begge sider, så volumet faller bort. Da kan vi regne i prosent, som om vi hadde 100 mol luft: 78 mol N₂, 21 mol O₂ og 1 mol argon.`,
    { tab: [["mol", "N₂", "O₂", "NO"], ["start", "78", "21", "0"], ["endring", "−x", "−x", "+2x"], ["likevekt", "78 − x", "21 − x", "2x"]] },
    { eks: "Hvor mye av lufta blir til NO ved 3000 °C, der K = 0,0271?", navn: "Utbyttet på Rjukan", los: ["**Sett inn:** $\\dfrac{(2x)^2}{(78 - x)(21 - x)} = 0{,}0271$", "**Gang ut:** $4x^2 = 0{,}0271 \\cdot (1638 - 99x + x^2)$, så $4x^2 = 44{,}4 - 2{,}68x + 0{,}0271x^2$.", "**Ordne:** $3{,}97x^2 + 2{,}68x - 44{,}4 = 0$", "**abc-formelen:**\n\n$$x = \\dfrac{-2{,}68 + \\sqrt{2{,}68^2 + 4 \\cdot 3{,}97 \\cdot 44{,}4}}{2 \\cdot 3{,}97}$$ $$= \\dfrac{-2{,}68 + 26{,}7}{7{,}94} = 3{,}0$$\n\nDen andre løsningen er negativ og umulig.", "**Svar:** 2*x* = 6,0. Av 100 molekyler er 6 blitt til NO, og 93 er fortsatt N₂ eller O₂.", "**Kontroll:** $6{,}0^2 : (75 \\cdot 18) = 0{,}027$. Det stemmer."] },
    { f: (() => { const v = []; for (let i = 0; i < 100; i++) v.push(i < 75 ? "N" : i < 93 ? "O" : i < 99 ? "X" : "A"); const r = terning(11); for (let i = 99; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return fig(640, 236, v.map((t, i) => { const x = 24 + (i % 20) * 31, y = 24 + Math.floor(i / 20) * 34; return t === "N" ? N2(x, y, .8, i * 47) : t === "O" ? O2(x, y, .8, i * 47) : t === "X" ? C(x, y, 16, "#fdf0c8", 0) + NO(x, y, .8, i * 47) : C(x, y, 7, "#b9a6d6", 1.6); }).join("") + N2(70, 214, 1) + TX(90, 220, "75 N₂", { s: 19, a: "start" }) + O2(224, 214, 1) + TX(244, 220, "18 O₂", { s: 19, a: "start" }) + NO(378, 214, 1) + TX(398, 220, "6 NO", { s: 19, a: "start" }) + C(520, 214, 8, "#b9a6d6", 1.6) + TX(536, 220, "1 Ar", { s: 19, a: "start" }), "Hundre partikler fra gassen i lysbuen: 75 nitrogenmolekyler, 18 oksygenmolekyler, 6 nitrogenmonoksid og ett argonatom", 640); })(), t: "Hundre molekyler ved likevekt ved 3000 °C. Resten av strømmen gikk til å varme opp gass som ikke reagerte." },
    `Beregningen gir det *beste* som er mulig. I praksis var det mindre, for ikke all lufta kom gjennom den hetteste delen av flammen. En modell som gir en øvre grense, er likevel nyttig. Den fortalte ingeniørene at de ikke kunne vente seg mirakler av bedre ovner.

### Når x er så liten at den ikke synes

Ved 2000 K er K for NO bare 4,0 · 10⁻⁴. Da blir *x* mye mindre enn 78 og 21. Å skrive 78 − *x* er omtrent som å trekke en dråpe fra et badekar. Vi kan bruke 78 og 21 rett inn:

$$4x^2 = 4{,}0 \\cdot 10^{-4} \\cdot 78 \\cdot 21 = 0{,}655$$ $$x = 0{,}40$$

Forenklingen må *kontrolleres* hver gang. En vanlig grense er 5 %: Er *x* mindre enn 5 % av det tallet vi trakk den fra, er feilen liten nok. Her er 0,40 bare 1,9 % av 21, så det går bra. Ved 3000 °C ville *x* vært 14 % av 21. Der måtte vi løse andregradslikningen. Du får bruk for dette i kapitlet om syrer, der nesten alt avhenger av at *x* er liten.

### Når volumet faller bort

Er det like mange oppløste partikler på begge sider, kan du sette stoffmengder rett inn i K. Slik er det med estere: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. K er omtrent 4,0 ved 25 °C. Her er vannet med i K, for det er ikke løsemiddelet, men et produkt på linje med de andre.`,
    { eks: "Hvor mye ester får du av 1,0 mol etansyre?\n\na) Med 1,0 mol etanol.\n\nb) Med 2,0 mol etanol.", navn: "Å ta med for mye med vilje", los: ["**a)** $\\dfrac{x^2}{(1{,}0 - x)^2} = 4{,}0$, så $\\dfrac{x}{1{,}0 - x} = 2{,}0$ og $x = 0{,}67$ mol.", "**b)** $\\dfrac{x^2}{(1{,}0 - x)(2{,}0 - x)} = 4{,}0$ gir $3x^2 - 12x + 8 = 0$.", "$x = \\dfrac{12 \\pm \\sqrt{144 - 96}}{6} = \\dfrac{12 \\pm 6{,}93}{6}$. Løsningene er 3,15 og 0,85. Den første er umulig, for vi har bare 1,0 mol syre.", "**Svar:** 0,85 mol. Med dobbelt så mye etanol går utbyttet fra 67 til 85 % av syren.", "**Vurdering:** Ekstra etanol er billig. Er alkoholen den dyre, tar man heller for mye syre."] },
    { feil: "Jeg setter startkonsentrasjonene inn i K og finner x.", rett: "Bare likevektsverdiene hører hjemme i K. Setter du inn startverdiene, har du regnet ut Q. Det er nyttig, men det er noe annet." }
  ], oppg: [
    { grad: 1, sp: "For CO + H₂O ⇌ CO₂ + H₂ måles 0,20 mol/L CO, 0,30 mol/L H₂O, 0,50 mol/L CO₂ og 0,60 mol/L H₂ ved likevekt. Finn K.", svar: "K = 0,50 · 0,60 : (0,20 · 0,30) = 5,0." },
    { grad: 2, sp: "2,00 mol/L NH₃ spaltes: 2 NH₃ ⇌ N₂ + 3 H₂. Ved likevekt er [N₂] = 0,40 mol/L. Lag tabellen, og finn [NH₃], [H₂] og K.", svar: "Endring: N₂ +0,40, H₂ +1,20, NH₃ −0,80. Likevekt: [NH₃] = 1,20 og [H₂] = 1,20 mol/L. K = 0,40 · 1,20³ : 1,20² = 0,48." },
    { grad: 3, sp: "1,0 mol CO og 1,0 mol H₂O(g) blandes i en beholder. K = 5,0 for CO + H₂O ⇌ CO₂ + H₂. Hvor mye H₂ blir det?", svar: "x² : (1,0 − x)² = 5,0. x : (1,0 − x) = 2,24. x = 2,24 : 3,24 = 0,69 mol." },
    { grad: 3, sp: "Regn ut utbyttet av NO ved 2000 K, der K = 4,0 · 10⁻⁴. Bruk at x er liten sammenlignet med 78 og 21, og kontroller om forenklingen holder.", svar: "4x² = 4,0 · 10⁻⁴ · 78 · 21 = 0,655. x = 0,40, så NO er 0,81 %. Kontroll: 0,40 er 1,9 % av 21, så forenklingen er god nok. (Uten forenkling blir det 0,80 %.)" },
    { grad: 4, sp: "0,0020 mol/L Fe³⁺ og 0,0020 mol/L SCN⁻ gir den røde likevekten Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ med K = 140.\na) Finn [FeSCN²⁺].\nb) Løsningen fortynnes til det dobbelte. Regn ut Q rett etter, og forklar hva som skjer.\nc) En elev venter at fargen skal bli halvparten så sterk. Blir den det?", svar: "a) x : (0,0020 − x)² = 140 gir x = 3,7 · 10⁻⁴ mol/L. b) Alle halveres. Q = (½ · 3,7 · 10⁻⁴) : (½ · 1,63 · 10⁻³)² = 2 · 140 = 280, altså større enn K. Likevekten går mot venstre. c) Nei, svakere: Den nye verdien er 1,1 · 10⁻⁴, som er 30 % av den gamle, ikke 50 %." },
    { grad: 5, sp: "Noen foreslo å bruke like mye nitrogen og oksygen i lysbuen i stedet for vanlig luft.\na) Regn ut hvor mange prosent NO det gir ved 3000 °C (K = 0,0271, 50 mol av hver).\nb) Hvor mye mer er det enn med luft?\nc) Hvorfor tror du det ikke ble vanlig? Bruk tall du har fra kapittel 2.", svar: "a) 2x : (50 − x) = √0,0271 = 0,165. x = 8,23 : 2,165 = 3,8, så 7,6 % NO. b) 7,6 : 6,0 = 1,27, altså 27 % mer. c) Rent oksygen må lages, og det koster strøm og utstyr. Før elektrolysen kom i 1929, hadde de ikke oksygen til overs, og luft er gratis. (Det er også farligere å arbeide med oksygenrik gass.)" }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6239", antall: 0, inn: [
    `Likevektsoppgaver ser vanskelige ut fordi de kan spørre om samme ting på fem måter. Finn først ut om du skal si *retning* eller *mengde*.`,
    { tab: [["Ser du …", "begynn med …"], ["«hvilken vei?»", "regn ut Q, eller bruk Le Chatelier"], ["«finn K»", "likevektsverdier, bare dem"], ["«hvor mye?»", "tabell med start, endring, likevekt"], ["like mye av begge", "Kan jeg ta kvadratroten?"], ["svært liten K", "Kan jeg se bort fra x?"], ["ny temperatur", "ny K"]] },
    { eks: "I en lukket beholder på 2,0 L er det 0,50 mol N₂O₄ fra start. K = 0,20 for N₂O₄ ⇌ 2 NO₂. Hvor stor del av N₂O₄ er spaltet ved likevekt? Hva blir delen hvis beholderen er ti ganger så stor?", navn: "Samme mengde, større rom", los: ["**Hva slags spørsmål?** Mengde. Tabell. Men først konsentrasjon: 0,50 mol : 2,0 L = 0,25 mol/L.", "**Likning:** $\\dfrac{(2x)^2}{0{,}25 - x} = 0{,}20$, så $4x^2 + 0{,}20x - 0{,}050 = 0$.", "**Løs:** $x = \\dfrac{-0{,}20 + \\sqrt{0{,}040 + 0{,}80}}{8} = \\dfrac{-0{,}20 + 0{,}917}{8} = 0{,}090$.", "**Del spaltet:** 0,090 : 0,25 = 36 %.", "**Ti ganger så stor beholder:** 0,025 mol/L. Da gir $4x^2 + 0{,}20x - 0{,}0050 = 0$ at $x = 0{,}018$, som er 73 %.", "**Vurdering:** Mer plass gir mer spalting, slik Le Chatelier sier: Lavere trykk forskyver mot flere molekyler."] },
    `### To svar på samme spørsmål

*«Hvorfor brukes det ikke høyt trykk når NO lages av luft, men når NH₃ lages?»*`,
    { les: "Middels svar", tekst: `Fordi høyt trykk forskyver likevekten mot siden med færrest molekyler, og det er bare NH₃ som har færre molekyler på høyre side.` },
    { les: "Godt svar", tekst: `For N₂ + 3 H₂ ⇌ 2 NH₃ er det fire gassmolekyler til venstre og to til høyre. Dobles trykket, dobles alle konsentrasjonene. Telleren øker 2² = 4 ganger og nevneren 2⁴ = 16 ganger, så Q blir en firedel av K, og reaksjonen går mot høyre. For N₂ + O₂ ⇌ 2 NO er det to molekyler på hver side. Teller og nevner øker like mye, Q er fortsatt lik K, og ingenting skjer. Høyere trykk ville gitt mer gass gjennom ovnen, men ikke større andel NO. Det ville kostet penger uten å hjelpe på utbyttet.` },
    `Det første svaret er riktig. Det andre viser det med tall, og det ser forskjell på *mer gass* og *større andel*. På eksamen er det den siste setningen som skiller.

### Fire feller

- **Å glemme eksponenten.** [NH₃]² er ikke 2 · [NH₃].
- **Å bruke mol når det skal være mol/L.** Det går bare bra når det er like mange partikler på begge sider.
- **Å ta med vann.** I en vannløsning er vann løsemiddel og skal ikke være med. Som gass skal det.
- **Å si at en katalysator gir mer produkt.** Den gir det raskere.

### En oppgave, tatt sakte

*«Vis at utbyttet av ammoniakk ikke kan bli 100 % uansett trykk.»* Slike spørsmål har ingen tall. Da er det lov å tenke i ytterpunkter. Skulle utbyttet være 100 %, måtte [N₂] eller [H₂] være null. Da ville nevneren i K vært null og brøken uendelig stor. Men K er et bestemt tall. Altså må det alltid være noe igjen av begge. Trykket kan gjøre resten liten, men aldri borte. Noen få setninger, ingen kalkulator, full uttelling.

### Les grafen som en fortelling

Til eksamen får du ofte en graf og spørsmålet «hva har skjedd?». En konsentrasjonsgraf forteller hva noen har gjort med likevekten, hvis du vet hva du skal se etter.

- **Ett stoff hopper, de andre begynner å krype.** Noen har tilsatt eller fjernet det stoffet.
- **Alle hopper samtidig.** Volumet er endret. Opp betyr mindre plass, ned betyr mer plass eller fortynning.
- **Ingen hopper, men alle kryper.** Temperaturen er endret, og K har fått en ny verdi.
- **Ingenting skjer.** Det kan være en katalysator, eller en gass som ikke er med i reaksjonen.

Se også på *hvor mye* kurvene kryper. Endringene skal passe med koeffisientene. Faller den ene med 0,1 og stiger den andre med 0,2, er forholdet 1 til 2. Da kan du skrive likningen rett fra grafen. Flater kurvene ut raskere etter en endring enn før, er det trolig varmere.

### Fraktbrevet

Tredje linje er utbyttet: høyst 6 %. Resten av lufta gikk gjennom flammen og ut igjen, like uberørt som den kom. Så hvorfor er det slik at noen reaksjoner stopper ved 6 % og andre går helt ut? Hvem bestemmer hvor stor K er? Svaret er to størrelser som trekker i hver sin ende. Den ene kjenner du.`
  ], oppg: [
    { grad: 1, sp: "Skriv K for NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq).", svar: "K = [NH₄⁺] · [OH⁻] : [NH₃]. Vann er løsemiddel og er ikke med." },
    { grad: 2, sp: "Metanol lages av syntesegass: CO(g) + 2 H₂(g) ⇌ CH₃OH(g), ΔH = −91 kJ. Nevn tre ting fabrikken kan gjøre for å få høyere utbytte.", svar: "Høyere trykk (tre gassmolekyler blir ett), lavere temperatur (eksoterm), fjerne metanol underveis, eller bruke overskudd av den billigste gassen." },
    { grad: 3, sp: "I en beholder på 5,0 L er det 1,00 mol PCl₅. Ved likevekt er 40 % spaltet: PCl₅ ⇌ PCl₃ + Cl₂. Finn K.", svar: "Start 0,200 mol/L. x = 0,080. K = 0,080² : 0,120 = 0,053." },
    { grad: 4, sp: "Grafen under viser en likevekt A ⇌ 2 B der noe skjer ved tiden 3 og noe annet ved tiden 6. Hva har skjedd hver gang? Begrunn med formen på kurvene.", f: diagram({ x: [0, 9, 3], y: [0, 1.2, .2], xn: "tid", yn: "mol/L", b: 560, h: 300, serier: [{ p: [[0, .6], [3, .6], [3, .9], ...pk(3.1, 6, .1, t => .86 + .04 * Math.exp(-2.2 * (t - 3))), ...pk(6.1, 9, .1, t => .7 + .16 * Math.exp(-2.2 * (t - 6)))], glatt: false, f: BLA, navn: "A", sted: [.3, .65], a: "start" }, { p: [[0, .4], [3, .4], ...pk(3.1, 6, .1, t => .48 - .08 * Math.exp(-2.2 * (t - 3))), ...pk(6.1, 9, .1, t => .8 - .32 * Math.exp(-2.2 * (t - 6)))], glatt: false, f: ROD, navn: "B", sted: [.3, .3], a: "start" }], alt: "Ved tiden 3 hopper A opp og synker litt, mens B stiger. Ved tiden 6 synker A gradvis og B stiger gradvis, uten hopp" }), svar: "Ved tiden 3 har noen tilsatt mer A: A hopper, B gjør ikke det. Så går reaksjonen mot høyre. Ved tiden 6 er det ingen hopp, men begge endrer seg gradvis. Da er det K som er endret, altså temperaturen. Siden det går mot høyre, er enten blandingen varmet opp og reaksjonen endoterm, eller kjølt ned og reaksjonen eksoterm." },
    { grad: 5, sp: "Du får to flasker med samme brune gassblanding av NO₂ og N₂O₄. Lag et forsøk som viser om reaksjonen N₂O₄ → 2 NO₂ er endoterm, *uten* å åpne flaskene (gassen er giftig).\na) Beskriv framgangsmåten og hva du venter å se.\nb) Hva er kontrollen?\nc) En kritiker sier at fargen blir mørkere bare fordi gassen utvider seg når den varmes. Svar på innvendingen.", svar: "a) Sett den ene flaska i varmt vann og den andre i isvann. Blir den varme mørkere, er det dannet mer NO₂, og reaksjonen er endoterm. b) En tredje flaske ved romtemperatur, eller å la begge gå tilbake til romtemperatur og se at fargen blir lik igjen. c) Flaska er tett og har fast volum, så gassen kan ikke utvide seg. Konsentrasjonen endres bare hvis likevekten forskyves. (Skulle den utvidet seg, ville fargen blitt lysere.)" }
  ] }
  ],
  sam: [
    "Likevekt: Begge reaksjonene går like fort. Mengdene er konstante, men sjelden like store.",
    "$K = \\dfrac{\\text{produkter}}{\\text{reaktanter}}$, med koeffisientene som eksponenter. Faste stoffer og løsemiddel er ikke med.",
    "**Q** er den samme brøken før likevekt. Q < K: mot høyre. Q > K: mot venstre.",
    "Bare temperaturen endrer K. Høyere temperatur favoriserer den endoterme retningen.",
    "Høyere trykk forskyver mot færrest gassmolekyler. En katalysator forskyver ingenting.",
    "Regn med **start, endring, likevekt**. Bare siste rad skal inn i K. Kontroller svaret.",
    "Lysbuen ga høyst 6 % NO, fordi K bare er 0,027 ved 3000 °C."
  ], samf: fraktbrev(3) }
]];
}
