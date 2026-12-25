/* Naturfag VG1 yrkesfag, kapittel 7: stoffer i salong, sykehjem og kjøkken. Tråden: vannet til låven.
   Kilder: Mattilsynet (hårfarge: PPD og resorcinol, 16 år, svart henna), EUs kosmetikkforordning vedlegg III (høyst 12 % hydrogenperoksid i hårprodukter, hansker),
   drikkevannsforskriften (pH 6,5–9,5, E. coli 0 per 100 ml), FHI «Drikkevatn i spreidd busetnad og på hytta» (klorin i brønn: litt over 1 liter per 1000 liter, 24 timer),
   Giftinformasjonen (skylletid, 22 59 13 00), Matvaretabellen, portalens løselighetstabell (salt 36/36/38 og sukker 179/204/362 g per dl).
   Vannet: 1000 L : 2,5 L = 400. Klor: 50 000 mg/L · V = 50 mg/L · 1000 L gir V = 1 L. Koking av 1000 L fra 8 til 100 °C: 386 MJ = 107 kWh. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, TRE, TREM, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, boks, staurer } = BOKER["natur-yf"].v;
/* ---------- Hylla i bøttekottet ---------- */
const hylla = () => { const spray = (x, f, t) => P(`M${x} 176V104q0-20 16-26V62h28v16q16 6 16 26V176Z`, f, 2.4) + P(`M${x + 12} 62V48h44l8 12h-22v4Z`, KULL, 2) + R(x + 6, 112, 48, 40, "#fff", 2, 1.8) + TX(x + 30, 138, t, { s: 17 }), kanne = (x, f, t) => P(`M${x} 176V96q0-14 14-14h16V66h22v16h18q14 0 14 14V176Z`, f, 2.4) + R(x + 48, 92, 22, 26, "#e8edf2", 6, 2) + R(x + 10, 124, 62, 36, "#fff", 2, 1.8) + TX(x + 41, 148, t, { s: 17 });
  return fig(640, 214, R(0, 0, 640, 214, "#e6ebe2", 8, 0) + R(0, 176, 640, 16, TRE, 0, 2.2) + strek("M40 192v22M600 192v22", TREM, 7) + spray(28, "#e8857c", "bad") + spray(118, "#7fb0dc", "glass") + kanne(206, "#b9d3a4", "gulv") + kanne(318, "#f0c566", "ovn") + P("M452 176V112q0-18 12-28q6-6 6-18V52h22v14q0 12 6 18q12 10 12 28V176Z", "#e9f3f5", 2.4) + P("M455 173V120h52V173Z", "#d7e9ec", 0) + R(468, 40, 26, 13, ROD, 2, 2) + TX(560, 112, "?", { s: 64, f: ROD }), "En hylle i et bøttekott. To sprayflasker merket bad og glass, to kanner merket gulv og ovn, og en brusflaske uten etikett med klar væske. Ved siden av står et spørsmålstegn", 600); };
/* ---------- Tensider rundt en fettdråpe ---------- */
const tensid = () => { const cx = 200, cy = 140, m = (a, r0 = 104, l = 40) => { const c = Math.cos(a), s = Math.sin(a), n = [-s, c]; let d = `M${cx + r0 * c} ${cy + r0 * s}`; for (let k = 1; k <= 5; k++) { const r = r0 - 8 - k * l / 5, o = k % 2 ? 4 : -4; d += `L${(cx + r * c + n[0] * o).toFixed(1)} ${(cy + r * s + n[1] * o).toFixed(1)}`; } return strek(d, "#7a5a1f", 3) + C(cx + r0 * c, cy + r0 * s, 9.5, "#6fa8dc", 2); };
  return fig(640, 280, R(0, 0, 640, 280, "#dcedf8", 8, 0) + C(cx, cy, 84, "#f5d77c", 2.4) + seri(18, i => m(i * Math.PI / 9 + .08)) + TX(cx, cy + 7, "fett", { s: 23 }) + TX(56, 40, "vann", { s: 23, f: BLA }) + strek("M308 122L396 84", S, 1.8) + TX(402, 82, "hode som liker vann", { s: 20, a: "start" }) + strek("M268 150L396 172", S, 1.8) + TX(402, 178, "hale som liker fett", { s: 20, a: "start" }), "En fettdråpe i vann med tensider rundt. Hvert tensid har et hode som peker ut i vannet og en hale som stikker inn i fettet", 580); };
/* ---------- Håret før, under og etter ---------- */
const haaret = () => { const skjell = (x, y, b, aapen, ned) => seri(5, i => { const w = b / 5, x0 = x + i * w, k = ned ? 1 : -1, o = aapen ? 20 : 5; return P(`M${x0} ${y}L${x0 + w + 6} ${y + k * o}L${x0 + w + 6} ${y + k * (o - (aapen ? 6 : 5))}L${x0 + w * .35} ${y}Z`, "#b98a5a", 1.8); }), ett = (x, aapen, prikker, t1, t2) => R(x, 74, 184, 72, "#e7c79c", 0, 0) + strek(`M${x} 74h184M${x} 146h184`, "#8a5f35", 2.2) + skjell(x, 74, 178, aapen, false) + skjell(x, 146, 178, aapen, true) + prikker + TX(x + 92, 200, t1, { s: 19 }) + TX(x + 92, 226, t2, { s: 18, v: 500 });
  const r = terning(41), smaa = (x) => seri(16, () => C(x + 14 + r() * 156, 84 + r() * 52, 4, "#fff", 1.6)) + seri(5, i => C(x + 24 + i * 34, 38, 4, "#fff", 1.6)), store = x => seri(9, i => C(x + 22 + (i % 5) * 35 + (i > 4 ? 16 : 0), i > 4 ? 124 : 96, 11, "#8d3f5e", 1.8));
  return fig(640, 236, ett(4, false, "", "pH 5", "laget ligger flatt") + ett(228, true, smaa(228), "pH 10", "små stoffer slipper inn") + ett(452, false, store(452), "etter skyll", "store stoffer blir igjen"), "Et hår tre ganger. Ved pH 5 ligger skjellene flatt. Ved pH 10 står skjellene ut, og små stoffer går inn. Etter skylling ligger skjellene flatt igjen, og store fargestoffer er stengt inne", 610); };
/* ---------- Deler og fortynning ---------- */
const deler = () => { const kol = (x, n, t, u) => seri(n + 1, i => R(x, 196 - (i + 1) * 27, 92, 27, i ? "#d6e9f6" : "#e8857c", 0, 2)) + TX(x + 46, 222, t, { s: 21 }) + TX(x + 46, 246, u, { s: 18, v: 500 }); return fig(640, 252, kol(60, 1, "1 : 1", "2 deler") + kol(228, 4, "1 : 4", "5 deler") + P("M418 196V26h100V196Z", "none", 2.6) + R(420, 177.4, 96, 17, "#e8857c", 0, 0) + R(420, 28, 96, 149.4, "#d6e9f6", 0, 0) + strek("M418 26V196H518V26", S, 2.6) + strek("M420 177.4H516", S, 1.8) + TX(468, 222, "1 : 9", { s: 21 }) + TX(468, 246, "10 deler", { s: 18, v: 500 }) + TX(532, 192, "middel", { s: 18, a: "start", f: "#b04a40" }) + TX(532, 104, "vann", { s: 18, a: "start", f: BLA }), "Tre blandinger. 1 til 1 er to deler, 1 til 4 er fem deler, og 1 til 9 er ti deler. Den nederste delen er middel, resten er vann", 560); };
const fortynn = () => { const r = terning(19), prikk = (x, y, b, h) => { const l = []; for (let i = 0; l.length < 12 && i < 4000; i++) { const p = [x + 12 + r() * (b - 24), y + 12 + r() * (h - 24)]; if (l.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > (h < 100 ? 15 : 26))) l.push(p); } return l.map(([a, c]) => C(a, c, 5, "#c0453a", 0)).join(""); }, glass = (x, b, topp) => R(x, topp, b, 190 - topp, "#d6e9f6", 0, 0) + strek(`M${x} 40V190H${x + b}V40`, S, 2.8); return fig(620, 252, glass(80, 120, 124) + prikk(80, 124, 120, 66) + glass(400, 120, 58) + prikk(400, 58, 120, 132) + pil(236, 116, 364, 116, S, 4) + TX(300, 98, "+ vann", { s: 20 }) + TX(140, 218, "50 ml, 6 %", { s: 20 }) + TX(460, 218, "100 ml, 3 %", { s: 20 }) + TX(300, 246, "like mange røde prikker", { s: 18, v: 500 }), "To glass. Det første har 50 milliliter på 6 prosent. Det andre har 100 milliliter på 3 prosent. Antallet prikker av stoffet er det samme, men de ligger dobbelt så spredt", 540); };
const loselig = () => diagram({ x: [0, 80, 20], y: [0, 400, 100], xn: "temperatur (°C)", yn: "gram som løses i 1 dl vann", b: 480, h: 290, L: 50, serier: [{ p: [[0, 179], [20, 204], [80, 362]], f: ORANSJE, navn: "sukker", sted: [54, 318] }, { p: [[0, 36], [20, 36], [80, 38]], f: BLA, navn: "salt", sted: [54, 60] }], alt: "Diagram over hvor mange gram som løses i en desiliter vann. Sukker går fra 179 ved 0 grader til 362 ved 80 grader. Salt ligger på 36 til 38 hele veien", maks: 480 });
/* ---------- Riktig middel ---------- */
const middel = () => { const X = p => 26 + p * 42; return fig(640, 214, seri(14, i => R(X(i), 84, 42, 34, ["#d9483b", "#e0643f", "#e88546", "#efa552", "#f3c566", "#f2dc84", "#e2e4a0", "#c5dba8", "#a5cdb0", "#86bcbb", "#6da6c4", "#5a8cc2", "#4d72b8", "#4559a6"][i], 0, 1.4)) + seri(8, i => TX(X(i * 2), 140, i * 2, { s: 17, v: 500 })) + [["kalk og rust", 1.9, 30, "#fbe3d6"], ["hud og hår", 5, 30, "#fdf0c8"], ["fett og stekt mat", 11.4, 30, "#dbe8f5"]].map(([t, p, y, f]) => boks(X(p) - (p > 9 ? 80 : 62), y - 26, p > 9 ? 160 : 124, 38, t, f, { s: 17.5 }) + pil(X(p), y + 14, X(p), 80, S, 2.6)).join("") + TX(X(1.6), 174, "sure midler", { s: 19, f: ROD }) + TX(X(7), 174, "nøytrale", { s: 19 }) + TX(X(12.2), 174, "basiske midler", { s: 19, f: "#3b4c96" }) + TX(X(7), 206, "steingulv, malte flater og daglig vask", { s: 17, v: 500 }), "pH-skalaen fra 0 til 14. Kalk og rust løses av sure midler, hud og hår ligger rundt pH 5, fett og stekt mat løses av basiske midler. Nøytrale midler passer til steingulv, malte flater og daglig vask", 610); };
const kortstoff = () => { const l = [["reaksjon", "nye stoffer", "#fbe3d6"], ["pH", "ett trinn er\n10 ganger", "#fdf0c8"], ["blanding", "c₁·V₁ = c₂·V₂", "#e2ecd5"], ["regel", "aldri klor\nmed syre", "#dbe8f5"]]; return fig(640, 112, l.map(([a, b, f], i) => R(i * 162, 0, 154, 110, f, 8, 2) + TX(i * 162 + 77, 32, a, { s: 21 }) + TX(i * 162 + 77, 66, b, { s: 18, v: 500 })).join(""), "Fire kort. Reaksjon: nye stoffer. pH: ett trinn er ti ganger. Blanding: c1 ganger V1 er lik c2 ganger V2. Regel: aldri klor med syre", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 7 STOFFER I SALONG, SYKEHJEM OG KJØKKEN ==================== */
{ navn: "Stoffer i salong, sykehjem og kjøkken", f: hylla(),
  laer: ["kjenne igjen en kjemisk reaksjon, og forklare hva som skjer i såpe, egg og hår", "bruke pH til å velge riktig middel og unngå skader", "regne ut blandinger, prosent og fortynning", "vurdere om noe er trygt å blande, bruke eller drikke"],
  inn: [
    `I et bøttekott står fem flasker. Fire av dem har etikett. Den femte er en brusflaske med klar væske og rød kork.

Hvem som satte den der, vet ingen. Kanskje er det vann. Kanskje er det rester av noe noen ikke hadde hjerte til å helle ut.

I denne boka har du nå lært nok til å vite hva som er feil med flasken, selv om du ikke aner hva som er i den.`,
    `Frisører, kokker, helsefagarbeidere, renholdere og blomsterdekoratører har noe til felles: De jobber med kjemi hele dagen, ofte uten at noen kaller det det. Linnea skal finne ut om vannet i brønnen til Gudrun kan brukes.`
  ],
  del: [
  { navn: "Når noe blir til noe annet", ferd: ["nfy-stoffer"], antall: [1, 1, 1, 1, 0], inn: [
    `Smelt en sjokoladeplate, og la den stivne. Den ser litt trist ut, men det er sjokolade. Stek et egg, og la det bli kaldt. Det blir aldri rått igjen.

Det første er en **fysisk endring**: Stoffet er det samme, bare i en ny form. Det andre er en **kjemisk reaksjon**: Bindinger er brutt og bygd på nytt, og du har fått andre stoffer enn du hadde. Tegn på en reaksjon er ny farge, ny lukt, gass som bobler, varme som ikke kommer fra platen, eller at det er umulig å gå tilbake.`,
    { tab: [["Fysisk", "Kjemisk"], ["smør smelter", "brødskorpa blir brun"], ["fløte piskes til krem", "melk blir sur"], ["salt løses i suppa", "natron bobler i surmelk"], ["håret krøller seg i regnet", "håret blekes"]] },
    `### Såpe er en megler

Vann og fett vil ikke ha noe med hverandre å gjøre. Vannmolekylene har en litt positiv og en litt negativ side (de er *polare*), og de holder hverandre i hendene. Fett har ingen slike sider og blir stengt ute. Derfor hjelper det lite å skylle en fet panne i kaldt vann.

Et **tensid** er et molekyl med to meninger. Hodet liker vann. Halen liker fett.`,
    { f: tensid(), t: "Halene går inn i fettet. Da er dråpen dekket av hoder som liker vann, og vannet kan ta den med seg." },
    `Majones virker på samme måte: Stoffer i eggeplommen kler oljedråpene, så de ikke flyter sammen. En slik blanding av små dråper i en annen væske heter en **emulsjon**. Det gjelder også hudkrem, melk og maling. Skiller den seg, er det fordi dråpene har funnet sammen igjen.

Såpen gjør mer enn å fjerne skitt. Noen virus, som influensa og korona, har et ytterste lag av fett. Tensidene river det i stykker.

### Proteiner som mister formen

Et protein er en lang kjede som er brettet på en bestemt måte, omtrent som en saks må være satt sammen riktig for å klippe. Varme, syre og alkohol kan ødelegge brettingen. Det heter **denaturering**.`,
    { f: F.bilde("proteinstruktur", { navn: true, anim: false }), t: "Fra kjede til ferdig form. Denaturering ødelegger formen, men kjeden er hel." },
    `Eggehviten blir hvit fordi kjedene bretter seg ut og floker seg sammen. Kjøtt endrer farge av samme grunn. Melk som skilles med eddik, blir til ferskost. Og alkoholen i håndsprit gjør det samme med proteinene i bakterier. Merk at sprit trenger litt vann for å virke godt: Rundt 70 prosent er bedre enn 95, fordi vannet hjelper alkoholen inn.

**Enzymer** er proteiner som får reaksjoner til å gå fortere. Derfor finnes de i oppvaskmiddel, deig og mage. Er vannet for varmt, mister de formen og blir arbeidsløse. Rå ananas har enzymer som klipper opp protein, og en gelékake med fersk ananas blir aldri stiv. Hermetisk ananas er varmet opp, så den går fint.

### Hår: den samme kjemien på hodet

Hår er protein, og heter **keratin**. Kjedene holdes sammen av to slags bindinger. **Hydrogenbindinger** er mange og svake, og vann bryter dem. Derfor varer en føn til neste regnbyge. **Svovelbroer** er få og sterke. En permanent bryter dem, former håret rundt spoler og bygger dem opp igjen på nye steder. Derfor varer den i månedsvis, helt til håret vokser ut.`,
    { f: haaret(), t: "Varig hårfarge. Et basisk middel får det ytterste laget til å åpne seg. Inne i håret reagerer små stoffer og blir så store at de ikke kommer ut." },
    `Både bleking og varig farge bruker **hydrogenperoksid**, som virker ved **oksidasjon**. Det bryter ned melanin, som er fargestoffet i håret. I farging får det i tillegg de små stoffene til å reagere med hverandre. Styrken er lovregulert: Produkter til hår kan ha høyst 12 prosent peroksid, og det skal brukes hansker.`,
    { regel: "- Det skal stå på pakken at varig hårfarge ikke er beregnet på personer under 16 år.\n- Fargestoffer som PPD kan gi kraftig allergi, og en allergi varer livet ut. Den som har reagert på svart henna, skal ikke farge.\n- Aldri på irritert eller sår hodebunn. Aldri på bryn og vipper med vanlig hårfarge.\n- Bruk hansker hver gang, også når du skyller. Det er frisøren som får det på hendene hver dag.", navn: "Før du farger noen" },
    { eks: "En kunde på salongen forteller at det «klødde litt» sist hun farget seg hjemme. Hva gjør Linnea?", los: ["Kløe kan være et første tegn på allergi mot fargestoffet.", "Neste gang kan reaksjonen bli mye sterkere, med hevelse i ansiktet og pusteproblemer.", "Linnea farger ikke. Hun forklarer hvorfor, og foreslår at kunden snakker med lege om en allergitest.", "I mellomtida kan de klippe, eller bruke noe som ikke inneholder slike stoffer. Hun skriver det i kundekortet, så neste frisør vet det."] },
    `### Brunt smaker godt

Når protein og sukker varmes til over omtrent 140 °C, reagerer de til hundrevis av nye stoffer med farge og smak. Det heter **bruning**. Vann koker ved 100, så en våt biff blir ikke brun før vannet er borte. Derfor tørker kokken av kjøttet først. Blir det svart, er det forkullet, smaker bittert og bør skjæres bort.

### Blomster lever etter at de er kuttet

En rose i en vase drikker. Et skrått snitt med en skarp kniv gir vannet vei inn. Blader under vann råtner og mater bakterier, som tetter stilken. Moden frukt gir fra seg gassen **eten** (også kalt etylen), et signal som sier «modne». Roser som står ved fruktfatet, hører det og visner. Den samme gassen gjør at en banan i posen får fart på harde avokadoer.`,
    { gjor: "Lag majones to ganger. Første gang: Rør en eggeplomme med litt eddik og sennep, og ha i olje dråpe for dråpe mens du visper. Andre gang: Ha i all oljen på en gang. Hva skjer? Prøv å redde den siste ved å begynne på nytt med en ny plomme og røre den mislykkede blandingen sakte inn. Forklar begge resultatene med ordene *tensid* og *emulsjon*. Bruk ferske, norske egg, og spis den samme dag.", navn: "Skille og samle" }
  ], oppg: [
    { grad: 1, sp: "Fysisk endring eller kjemisk reaksjon?\na) is smelter\nb) et eple blir brunt\nc) sukker løses i te\nd) et egg blir hardkokt", svar: "a) fysisk\nb) kjemisk\nc) fysisk\nd) kjemisk" },
    { grad: 2, sp: "Hvorfor varer en permanent lenger enn en føn? Bruk navnene på de to bindingene.", svar: "Fønen flytter bare på hydrogenbindingene, og de brytes av vann. Permanenten bryter svovelbroene og bygger dem på nye steder. De tåler vann og varer til håret er vokst ut." },
    { grad: 3, sp: "En kokk legger kaldt, vått kjøtt i en panne som ikke er helt varm. Kjøttet blir grått og ligger i sin egen saft. Forklar hva som skjedde, og hva hen bør gjøre annerledes.", svar: "Vannet på overflaten holdt temperaturen nede på 100 °C, og bruning krever omtrent 140. Energien gikk til å fordampe vann. Neste gang: Tørk kjøttet, varm panna godt, og legg i litt om gangen så panna ikke kjøles ned." },
    { grad: 4, sp: "Et sykehjem bytter fra såpe til bare håndsprit for å spare tid. Finn én god og én dårlig side ved det, og foreslå en bedre regel.", svar: "God: Sprit virker fort, tørker ikke ut huden like mye som såpe og kan stå ved hver seng.\nDårlig: Sprit fjerner ikke skitt, og den virker dårlig på virus uten fettlag, som norovirus (omgangssyke), og på sporer.\nBedre regel: Sprit når hendene ser rene ut. Såpe og vann når de er synlig skitne, etter toalettbesøk og når noen har oppkast eller diaré." },
    { grad: 5, sp: "En blogg skriver: «Bruk bare naturlige produkter på huden. De er fri for kjemikalier.» Skriv et svar til en kunde som har lest dette. Bruk minst to eksempler, og vær vennlig.", svar: "Eksempel: «Jeg skjønner godt at du vil ha noe som er snilt mot huden. Men alt er laget av kjemiske stoffer, også vann og havregryn. Spørsmålet er *hvilke* stoffer og *hvor mye*.\nHenna, brennesle og sitronolje er naturlige, og alle tre kan gi utslett. Vaselin er laget i en fabrikk og gir nesten aldri allergi.\nSe heller etter kort innholdsliste og uten parfyme. Vil du prøve noe nytt, så prøv litt på underarmen først.»\nGode svar har respekt for ønsket, forklarer hvorfor skillet ikke holder, og gir et råd som kan brukes." }
  ] },

  { navn: "Surt mot basisk", ferd: ["nfy-ph"], antall: [1, 1, 1, 1, 0], inn: [
    `**pH** sier hvor surt eller basisk noe er. 7 er nøytralt. Under er det surt, over er det basisk. Det skalaen egentlig måler, er hvor mange hydrogenioner (H⁺) som svømmer rundt i vannet. Syrer gir dem fra seg, baser tar dem opp.`,
    { f: F.bilde("phskala", { navn: true, anim: false }), t: "pH i noen vanlige stoffer." },
    { regel: "Ett trinn på skalaen er **ti ganger**. To trinn er hundre, tre er tusen.\n\nEt middel med pH 2 er altså 1000 ganger så surt som ett med pH 5.", navn: "Skalaen lurer deg" },
    { eks: "Huden har pH omtrent 5. Et stykke fast såpe gir pH 9 på hendene. Hvor stor er forskjellen?", los: ["$9-5=4$ trinn.", "$10\\cdot10\\cdot10\\cdot10=10\\,000$ ganger færre hydrogenioner.", "Frisk hud retter det opp igjen på en time eller to. Men en som vasker hendene førti ganger på en vakt, rekker det aldri."] },
    `### Hvorfor huden er sur

Det sure laget ytterst holder cellene tett sammen og er et dårlig sted å bo for mange bakterier. Håndeksem er en av de vanligste yrkessykdommene i fag med mye vann: frisør, renhold, helse og kjøkken. Den starter med tørr hud mellom fingrene og kan ende med at du må bytte jobb. Mild såpe med lav pH, sprit når hendene er rene, hansker ved vått arbeid og krem etterpå er derfor ikke pynt. Det er verktøypleie.

Hår liker seg også best litt surt, rundt 4,5–5,5. Da ligger det ytterste laget flatt og håret skinner. Derfor er balsamen etter en farging sur.

### Velg etter skitten`,
    { f: middel(), t: "Surt løser det som kom fra vannet. Basisk løser det som kom fra maten." },
    `**Kalk** er det samme stoffet som marmor og kalkstein. Syre løser den opp, og det bobler av CO₂:

$$\\text{CaCO}_3+2\\,\\text{H}^+\\rightarrow\\text{Ca}^{2+}+\\text{H}_2\\text{O}+\\text{CO}_2$$

Det forklarer to ting på en gang: hvorfor sitronsyre renser vannkokeren, og hvorfor den ødelegger en benkeplate i marmor. Syra kan ikke se forskjell på smuss og stein.

**Fett** må klippes i stykker, og det gjør baser. Ovnsrens er sterkt basisk. Den gjør fettet om til noe som ligner såpe og kan skylles av. Den gjør det samme med fettet i huden. Kjennes fingrene glatte av et rengjøringsmiddel, er det *du* som er i ferd med å bli såpe.`,
    { eks: "En ny renholder bruker kalkfjerner på hele badet hver dag «for å være på den sikre siden». Etter et år er flisfugene porøse. Hva skjedde?", los: ["Fugene inneholder sement, som er basisk og full av kalk.", "Kalkfjerneren spiste litt av dem hver dag.", "Bedre: nøytralt middel til daglig, surt middel på kalkflekker en gang i uka, kort virketid og godt skyll.", "Sterkere middel enn nødvendig koster penger, luftveier og fuger."] },
    `### Aldri sammen`,
    { regel: "**Bland aldri rengjøringsmidler.**\n\nKlorin sammen med noe surt (kalkfjerner, eddik, toalettrens) gir **klorgass**, som etser i lungene. Klorin sammen med salmiakk gir også giftige gasser. Det gjelder også om du bruker dem rett etter hverandre på samme flate.\n\nSkjer det: Gå ut i frisk luft med en gang, og steng døra. Ring **Giftinformasjonen 22 59 13 00**. Er det tungt å puste, ring **113**.", navn: "Bøttekottregel nummer én" },
    `### Når det søler

Både sterke syrer og sterke baser **etser**. Baser er verst for øynene, for de løser seg innover i vevet, mens en syre ofte lager en hinne av størknet protein som bremser den.

Skyll med en gang, med lunkent vann fra springen, i **minst 30 minutter**. Det gjelder både hud og øyne. En halvtime er lenge. Sett på en klokke, og få noen til å ringe mens du skyller. Med øyne fortsetter du på vei til lege. Ta med etiketten.

Ikke prøv å nøytralisere med et annet stoff. Reaksjonen gir varme, og da får du en brannskade på kjøpet.

### Syre som holder mat trygg

Sylting er en av de eldste måtene å ta vare på mat på. Under **pH 4,6** kan ikke bakterien *Clostridium botulinum* vokse og lage giften sin, som er blant de sterkeste som finnes. Derfor holder sylteagurk seg, mens hvitløk i olje må stå kaldt og brukes raskt: Der er det verken syre eller luft.

Syre er også motoren i bakst uten gjær. **Natron** er en base. Sammen med surmelk, yoghurt eller sitron lager den CO₂, og deigen hever.`,
    { eks: "Et brød skal heves med 5 gram natron, altså to halve teskjeer. Det trengs omtrent 2,5 dl surmelk for hver halve teskje. Hva skjer hvis bakeren bruker vanlig melk i stedet?", los: ["Surmelk: $2\\cdot2{,}5=5$ dl. Da er det nok syre til det meste av natronen.", "Vanlig melk er nesten nøytral. Lite av natronen reagerer, så brødet blir flatt.", "Resten av natronen er basisk og blir igjen i brødet. Det smaker såpe og blir gulbrunt, for basisk deig bruner raskere.", "Bakepulver løser problemet: Der er syra blandet inn på forhånd, i riktig mengde og tørr, så ingenting skjer før det kommer vann til."] },
    { gjor: "Lag din egen indikator. Hakk to blader rødkål, hell over kokende vann, vent i 10 minutter, og sil. Fordel den lilla væska i seks glass. Prøv én ting i hvert: sitronsaft, eddik, brus uten farge, vann fra springen, litt natron, og oppvaskmiddel. Sett glassene i rekke fra rødt til grønt. Hvilken pH tror du de har? Bruk **ikke** klorin, ovnsrens eller avløpsåpner, og hell ikke glassene sammen etterpå uten å tenke: Hva skjer når det sure møter natron?", navn: "Rødkål som måleapparat" },
    { rad: [3, 7, 11].map(ph => ({ f: simTegn("indikator", { ph, ind: "rodkal" }, 1), t: "pH " + ph })) },
    `Rødkål er rød i syre, lilla rundt 7 og grønn i base. Det er ikke bare moro: En blomsterdekoratør som vet at mange hortensiaer blir blå i sur jord med aluminium og rosa i mindre sur jord, kan forklare kunden hvorfor den blå planten fra i fjor plutselig er rosa. Den er ikke byttet. Den har flyttet til en annen pH.`
  ], oppg: [
    { grad: 1, sp: "Surt, nøytralt eller basisk?\na) pH 2\nb) pH 7\nc) pH 11\nd) huden din", svar: "a) surt\nb) nøytralt\nc) basisk\nd) litt surt" },
    { grad: 2, sp: "Et avkalkingsmiddel har pH 1 og eddik har pH 3. Hvor mange ganger så surt er avkalkingsmiddelet?", svar: "To trinn: 10 · 10 = 100 ganger." },
    { grad: 3, sp: "Kaffetrakteren på pauserommet er full av kalk, og stekeovnen er full av fett. Hvilken type middel trenger du til hver, og hva må du passe på mellom de to jobbene?", svar: "Trakteren: surt middel, for eksempel sitronsyre. Skyll med rent vann flere ganger etterpå.\nOvnen: basisk middel, med hansker, briller og lufting.\nMellom jobbene: Bytt klut og vann, skyll hansker og vask, og bland aldri rester. Surt og basisk reagerer med hverandre, og er det klor i ett av dem, kan det bli giftig gass." },
    { grad: 4, sp: "En kollega får ovnsrens i øyet, skyller i to minutter og sier: «Det går bra, det svir nesten ikke lenger.» Hva sier du, og hvorfor?", svar: "«Vi fortsetter å skylle.» Ovnsrens er sterkt basisk. Baser trenger innover i øyet, og skaden kan bli større etter at smerten er borte.\nJeg holder øyet åpent under lunkent vann, tar ut linser hvis det går lett, og ber noen ringe Giftinformasjonen (22 59 13 00) eller 113 og ta med etiketten. Vi skyller i minst 30 minutter og videre på vei til lege." },
    { grad: 5, sp: "En kafé vil selge hjemmelaget chiliolje og syltet rødløk på glass, som skal stå i hylla i romtemperatur. Vurder begge produktene.", svar: "Rødløk: Syltes i eddik. Er pH under 4,6 *helt inn i løken*, kan ikke botulismebakterien vokse. De må måle pH i hver runde, bruke rene glass og sette dato. Dette kan gå.\nChiliolje: Fersk chili og hvitløk kan ha sporer fra jord. I olje er det ingen luft, lite syre og romtemperatur, altså akkurat det bakterien vil ha. Giften kan ikke ses, luktes eller smakes.\nRåd: Ikke selg oljen slik. Bruk tørket chili, surgjør, eller hold den kald med kort holdbarhet, etter en oppskrift som er kontrollert. Spør Mattilsynet, og skriv det inn i internkontrollen.\nGode svar bruker pH, luft og temperatur, og skiller mellom de to." }
  ] },

  { navn: "En til fire", ferd: ["nfy-blanding"], antall: [1, 1, 1, 1, 0], inn: [
    `På kanna står det «1 : 4». To lærlinger leser det samme, blander hver sin bøtte og får forskjellig resultat. Den ene deler 10 liter på fire. Den andre deler på fem.

Bare én av dem har rett.`,
    { f: deler(), t: "Første tall er middelet, andre tall er vannet." },
    { regel: "**1 : 4** leses «én til fire» og betyr 1 del middel og 4 deler vann. Til sammen blir det **5** deler.\n\nFinn først antall deler. Del så volumet på det." },
    { eks: "Du skal ha 10 liter ferdig blanding 1 : 4. Hvor mye av hver?", los: ["Deler: $1+4=5$.", "Én del: $10:5=2$ liter.", "2 liter middel og $4\\cdot2=8$ liter vann. Kontroll: $2+8=10$. ✓"] },
    { eks: "Oppskriften på en hårfarge sier 1 : 1,5. Du har 60 gram fargekrem. Hvor mye oksidant trengs, og hvor mye blir det til sammen?", los: ["Her kjenner du størrelsen på én del: 60 gram.", "Oksidant: $60\\cdot1{,}5=90$ gram.", "Til sammen: $60+90=150$ gram.", "Trenger du bare 100 gram? Da er det $1+1{,}5=2{,}5$ deler, og én del er $100:2{,}5=40$ gram krem og 60 gram oksidant."] },
    `### Prosent er en del av helheten

**Masseprosent** sier hvor mange gram stoff det er i 100 gram *ferdig blanding*. Fella er å glemme at stoffet selv er med i helheten.`,
    { eks: "Hodan skal lage 2 kg saltlake på 5 prosent til kylling. Hvor mye salt og vann?", los: ["Salt: 5 prosent av 2000 gram er $0{,}05\\cdot2000=100$ gram.", "Vann: $2000-100=1900$ gram.", "Feil: 100 gram salt i 2000 gram vann gir $\\dfrac{100}{2100}\\approx4{,}8$ prosent. Ingen dør av det her. Med et legemiddel er det en annen sak."] },
    `### Samme mengde, mer plass

Når du **fortynner**, forsvinner ikke stoffet. Det får bare mer plass.`,
    { f: fortynn(), t: "Dobbelt så stort volum gir halv styrke." },
    { regel: "**Fortynning:** $c_1\\cdot V_1=c_2\\cdot V_2$\n\n$c$ er styrken (konsentrasjonen) og $V$ er volumet. Bruk samme enhet på begge sider." },
    { eks: "Linnea har en oksidant på 12 prosent og trenger 90 ml på 4 prosent. Hvordan blander hun?", los: ["$12\\cdot V_1=4\\cdot90$.", "$V_1=\\dfrac{360}{12}=30$ ml av den sterke.", "Resten er det produsenten sier hun skal tynne med: $90-30=60$ ml.", "Kontroll: Styrken er delt på tre, og volumet er ganget med tre. ✓"] },
    `Noen ganger er det to styrker av samme stoff som skal blandes. Da legger du sammen *mengden stoff* fra hver, og deler på hele volumet.`,
    { eks: "På salongen er det igjen 60 ml oksidant på 9 prosent og 30 ml på 3 prosent. Hva blir styrken hvis de helles sammen?", los: ["Stoff fra den første: $0{,}09\\cdot60=5{,}4$. Fra den andre: $0{,}03\\cdot30=0{,}9$. Til sammen 6,3.", "Volum: $60+30=90$ ml.", "Styrke: $\\dfrac{6{,}3}{90}=0{,}07=7$ prosent.", "Svaret ligger nærmest 9, fordi det var mest av den. Gjennomsnittet av 9 og 3 er 6, og det er feil svar.", "Regnestykket er riktig, men ingen har testet 7 prosent til dette produktet. På en salong kaster du resten og åpner en ny flaske."] },
    { feil: "«Jeg tar litt ekstra middel, så blir det renere.»", rett: "For mye middel tørker inn som en klissen hinne, og der fester ny skitt seg. Gulvet blir skitnere, luftveiene får mer å jobbe med, og avløpsvannet får mer å bære. For lite er også galt, særlig med desinfeksjon: Da overlever de sterkeste bakteriene. Dosen på etiketten er den som er prøvd." },
    `**Virketida** er like viktig som styrken. Står det fem minutter på etiketten, er flaten ikke desinfisert når du tørker av etter tjue sekunder. Og skitt må bort *først*: Et desinfeksjonsmiddel bruker opp seg selv på smulene før det når bakteriene.

### Til det ikke går mer

Rør salt i et glass vann, skje etter skje. Til slutt blir det liggende på bunnen. Da er løsningen **mettet**.`,
    { f: loselig(), t: "Hvor mye som løses i 1 dl vann." },
    `Sukker løses mye bedre i varmt vann. Salt bryr seg nesten ikke. Derfor kokes sukkerlake, mens saltlake kan røres kald og spare en time i kjøling. Og honning som er blitt grynete, er ikke dårlig. Den er en overmettet sukkerløsning som har begynt å krystallisere. Et varmt vannbad løser det opp igjen.`,
    { f: F.bilde("losning", { navn: true, anim: false }), t: "Vannmolekylene trekker ionene ut av krystallen ett for ett." },
    `### Små tall med store enheter

Når det er svært lite av noe, blir prosent upraktisk. Da brukes milligram per liter. For vann er 1 mg per liter det samme som 1 milliondel, **1 ppm**. 1 prosent er 10 000 mg per liter.`,
    { tab: [["Styrke", "Eksempel"], ["9 g per liter (0,9 %)", "saltvann som passer til kroppen"], ["35 g per liter", "havvann"], ["50 000 mg per liter (5 %)", "vanlig klorin"], ["50 mg per liter", "klor til å desinfisere en vanntank"], ["under 1 mg per liter", "klor i drikkevann fra vannverk"]], t: "Omtrentlige verdier." },
    `### Trygg blanding`,
    { regel: "1. Les etiketten.\n2. Ta på det den sier: hansker, briller, avtrekk.\n3. Mål. Ikke gjett.\n4. Ha vannet i **først**, og hell konsentratet i vannet. Gjør du det omvendt, kan det koke og sprute.\n5. Merk flasken: innhold, styrke, dato, ditt navn.\n6. Bruk aldri flasker som har vært til mat eller drikke.", navn: "Seks steg" },
    `Der er svaret på hva som er galt med brusflasken i bøttekottet. Den mangler merking, og den ser ut som noe man kan drikke. Den skal ikke luktes på og ikke tømmes i vasken. Den leveres som ukjent farlig avfall.

Medisiner er et kapittel for seg. De blandes og deles ut bare av folk med opplæring og fullmakt, og to personer kontrollerer. Et komma på feil plass er ti ganger for mye.`
  ], oppg: [
    { grad: 1, sp: "Hvor mange deler blir det til sammen i en blanding 1 : 7?", svar: "8 deler." },
    { grad: 2, sp: "Du skal blande 6 liter av et middel 1 : 5. Hvor mye middel og vann?", svar: "6 deler. Én del er 1 liter. 1 liter middel og 5 liter vann." },
    { grad: 3, sp: "Hvor mye 10 prosent eddik trengs for å lage 500 ml på 4 prosent?", svar: "10 · V = 4 · 500 = 2000. V = 200 ml eddik og 300 ml vann." },
    { grad: 4, sp: "To renholdere er uenige. Den ene blander 1 : 10 i en bøtte på 5 liter. Den andre følger etiketten, som sier 25 ml per 5 liter. Hvor mange ganger sterkere er den første blandingen? Nevn tre følger.", svar: "1 : 10 er 11 deler: 5000 : 11 ≈ 455 ml middel. Etiketten: 25 ml. 455 : 25 ≈ 18 ganger sterkere.\nFølger: glatte og klissete gulv (fallfare), irritert hud og luftveier, 18 ganger så mange kanner å kjøpe og kaste, og mer kjemikalier i avløpet." },
    { grad: 5, sp: "Lag en blandetabell til veggen i et bøttekott for et middel som skal være 1 : 40, for bøtter på 4, 8 og 10 liter. Rund av så det kan måles med et vanlig målebeger. Forklar hvordan du sikrer at en som ikke leser norsk godt, også gjør det riktig.", svar: "41 deler. 4 L: 4000 : 41 ≈ 98 ml → 100 ml. 8 L: ≈ 195 ml → 200 ml. 10 L: ≈ 244 ml → 250 ml.\nAvrundingen er på 2–3 prosent og betyr ingenting i praksis.\nForståelig: tegning av bøtta og et målebeger med strek på riktig høyde, samme farge på kanna, bøtta og kluten, faremerket og et bilde av hansker, vann før middel vist som bilde 1 og 2. Vis det en gang, og la personen gjøre det tilbake.\nGode svar har riktig regning *og* tenker på den som skal bruke tabellen." }
  ] },

  { navn: "Test deg selv", km: "KM13910", inn: [
    `### Stauren til Linnea

Bak låven er det en brønn. Gudrun drakk av den i førti år. «Den smaker fjell», sier hun.

Linnea sender en prøve til et laboratorium. Svaret kommer etter fire dager.`,
    { tab: [["Måling", "Brønnen", "Grensen"], ["pH", "5,9", "6,5 til 9,5"], ["*E. coli*", "4 per 100 ml", "0 per 100 ml"], ["farge og lukt", "ingen", "ingen"]], t: "Grensene står i drikkevannsforskriften." },
    { eks: "Kan gjestene drikke av brønnen?", navn: "Mønstersvar: tolke en analyse", los: ["**pH 5,9** er litt surt. Det er ikke farlig å drikke, men surt vann tærer på rør og kan løse ut kobber. Det forklarer de grønne stripene i vasken til Gudrun.", "***E. coli*** lever i tarmen til mennesker og dyr. Finnes den i vannet, har det nylig kommet avføring i brønnen. Fire er ikke mange, men de sier at *andre* smittestoffer også kan komme samme vei.", "**At det er klart og ikke lukter,** betyr ingenting. Bakterier synes ikke.", "**At Gudrun er frisk,** beviser heller ikke noe. Hun kan ha blitt vant til det som var der. Og hun er én person. Blant flere hundre er det alltid noen som er gravide, svært unge eller syke.", "**Svaret er nei.** Brønnen kan brukes til å spyle støvler."] },
    `«Kan vi ikke koke det?» spør Hodan. Linnea har lært av Yusuf og regner.`,
    { eks: "Hvor mye energi trengs for å koke opp 1000 liter vann fra 8 °C?", los: ["$1000\\cdot4{,}2\\cdot(100-8)=386\\,400$ kJ.", "Del på 3600: omtrent 107 kWh. Det er to femdeler av all strømmen festivalen skal bruke, og så må det kjøles igjen."], navn: "Koke det?" },
    `De låner i stedet en tank på 1000 liter som er godkjent til drikkevann, og får den fylt fra kommunens nett. Tanken har stått tom i et år. Den må vaskes og desinfiseres først. Det gjør Linnea sammen med læreren, med hansker og briller, etter oppskriften på flasken: 50 mg klor per liter i et døgn, så tømme og skylle godt.`,
    { eks: "Hvor mye klorin på 5 prosent trengs til en full tank?", los: ["5 prosent er omtrent 50 000 mg per liter.", "$c_1\\cdot V_1=c_2\\cdot V_2$: $50\\,000\\cdot V_1=50\\cdot1000$.", "$V_1=1$ liter i 1000 liter vann. Folkehelseinstituttet oppgir litt over en liter i rådene sine for brønner. Tallet stemmer."], navn: "Klor i tanken" },
    `Etter et døgn tømmer de tanken. Litt blir alltid igjen i bunnen.`,
    { eks: "Det står igjen 2 liter med 50 mg klor per liter. Hvor sterkt blir vannet når tanken fylles til 1000 liter?", los: ["$50\\cdot2=c_2\\cdot1000$.", "$c_2=0{,}1$ mg per liter.", "Så lite klor er ikke farlig å drikke. Vannverk som bruker klor, har omtrent like mye igjen i vannet. De skyller en gang ekstra likevel, for smakens skyld."], navn: "Resten i bunnen" },
    `Mens de står der, kommer Emil med en flaske kalkfjerner. «Det er litt hvitt på bunnen der.»

«Stopp», sier Linnea. «Det er klor i den tanken.»

Han stopper. Nå vet han hvorfor også.

Så er det tallet. Hver gjest trenger 1 liter å drikke, 1 liter til håndvask og en halv liter til kaffe, mat og oppvask. Toalettene på området har sin egen tank.`,
    { eks: "Hvor mange holder vannet til?", los: ["Per gjest: $1+1+0{,}5=2{,}5$ liter.", "$1000:2{,}5=400$."], navn: "Tallet på døra: vannet" },
    { f: staurer(7), t: "Vannet er ikke problemet. Det vet de nå, og det var ikke gratis å finne ut." },
    `Tanken veier et tonn når den er full. Wiktoria vil ikke ha den på gulvet. Den blir stående ute, på et flatt sted i skyggen, og en vakt sjekker at kranen er tett. På tanken henger et skilt: *Drikkevann, fylt fredag, prøve tatt, ansvarlig Linnea*. På brønnen henger et annet: *Ikke drikkevann*. Gudrun leser det og sier ingenting på en stund. Så spør hun hvor man sender slike prøver.

Legg merke til hva Linnea *ikke* gjorde: Hun stolte ikke på smaken, ikke på fargen, ikke på førti års erfaring og ikke på at det «sikkert går bra». Hun målte, sammenlignet med en grense og valgte. Det er hele faget, enten det gjelder hår, mat eller vann.

### Blandede oppgaver`,
    { regel: "- Nye stoffer eller samme stoff? Det skiller kjemisk fra fysisk.\n- pH: Tell trinnene, og sett like mange nuller bak ettallet.\n- Forhold: Legg sammen delene før du deler.\n- Fortynning: Styrke ganger volum er likt før og etter.\n- Er du i tvil om to midler kan blandes? Da kan de ikke det.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hvilket telefonnummer ringer du når noen har fått i seg noe giftig, men er våken og puster fint?", svar: "Giftinformasjonen, 22 59 13 00." },
    { grad: 2, sp: "Hvorfor blir en marmorplate matt når det søles sitronsaft på den?", svar: "Marmor er kalk. Syra i sitronen løser opp litt av overflaten, så den blir ru og ikke lenger speiler lyset." },
    { grad: 3, sp: "Du skal lage 3 liter av en blanding på 0,5 prosent fra et konsentrat på 15 prosent. Hvor mye konsentrat trengs?", svar: "15 · V = 0,5 · 3000 = 1500. V = 100 ml. Fyll opp med vann til 3 liter." },
    { grad: 3, sp: "En sukkerlake med 300 gram sukker per desiliter vann er klar ved 80 °C. Hva skjer når den kjøles til 20 °C? Bruk diagrammet i 7C.", svar: "Ved 20 °C kan 1 dl vann løse omtrent 204 gram. Det er 96 gram for mye, så laken er overmettet. Etter hvert dannes det sukkerkrystaller." },
    { grad: 4, sp: "Et renholdsfirma vil kutte fra elleve til fire midler. Hvilke fire typer ville du beholdt, og hva sier du til dem som er redd for at det ikke blir rent nok?", svar: "1. Nøytralt middel til daglig vask. 2. Surt middel til kalk i våtrom. 3. Basisk middel til fett på kjøkken. 4. Desinfeksjonsmiddel til toaletter og flater der det kan være smitte.\nTil de bekymrede: Det er typen skitt som avgjør, ikke antall flasker. Færre midler gir færre feilblandinger, og alle rekker å lære dem ordentlig. Mikrofiber og riktig dose gjør mer enn et femte middel. Vi prøver i en måned og måler." },
    { grad: 5, sp: "En kunde vil at du skal farge håret til datteren på 14 år til konfirmasjonen. «Jeg er moren og sier ja.» Drøft hva du gjør. Bruk kunnskap om stoffene, reglene og kundebehandling.", svar: "Stoffene: Varig farge inneholder ofte PPD eller lignende, som kan gi allergi for livet. Basisk middel og peroksid irriterer huden.\nReglene: Produktet er merket som ikke beregnet på personer under 16 år. Mors samtykke endrer ikke kroppen til datteren og heller ikke hva produsenten har testet.\nKunden: Hun vil at dagen skal bli fin. Møt det ønsket. Snakk også med datteren: Hva vil *hun*?\nAndre muligheter: farge som vaskes ut og ikke har slike stoffer (les pakken), en oppsetning, striper i løse hårdeler.\nKonklusjon: Si vennlig nei til varig farge, forklar kort, og tilby noe annet. Skriv det ned, og snakk med sjefen hvis kunden blir sint." }
  ] }
  ],
  sam: [
    "Ved en kjemisk reaksjon blir det nye stoffer. Ved en fysisk endring er stoffet det samme.",
    "Tensider har et hode som liker vann og en hale som liker fett. Varme, syre og alkohol kan ødelegge formen på proteiner.",
    "Ett trinn på pH-skalaen er ti ganger. Hud og hår er litt sure.",
    "Surt løser kalk, basisk løser fett. Klorin skal aldri blandes med noe surt eller med salmiakk.",
    "Etsende stoffer skylles med lunkent vann i minst 30 minutter.",
    "1 : 4 er fem deler. Når du fortynner, er styrke ganger volum det samme før og etter."
  ],
  samf: kortstoff()
}
]];
}
