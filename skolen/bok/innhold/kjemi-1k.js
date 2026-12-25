/* Kjemi 1, kapittel 11: Grønn kjemi. De tolv prinsippene, livsløp og avveininger, kildekritikk og å presentere fagstoff fra ulike kilder.
   Kilder: Anastas og Warner, Green Chemistry: Theory and Practice (1998). Ibuprofen: EPA, Presidential Green Chemistry Challenge 1997 (seks trinn under 40 %, tre trinn ca. 80 %, 99 % med gjenvunnet eddiksyre).
   Borregaard: vanillin av gran siden 1962, «up to 90% lower CO₂ emissions than guaiacol-based vanillin from crude oil», NORSUS-rapport 2023 bestilt av Borregaard (borregaard.com, desember 2026).
   Yara Herøya: faktaark 06/24 (24 MW, 10 tonn hydrogen per dag, 20 000 tonn ammoniakk og 41 000 tonn mindre CO₂ per år).
   Basisk vann: Fenton og Huang, BMJ Open 2016;6:e010438 (8278 treff, 252 lest, 1 studie oppfylte kravene). Drikkevannsforskriften: pH 6,5–9,5.
   Folldal: DMF tiltaksplan 2022 med SRK 2021 (5 g/L slam med kalk, 3,5 med lut, lut 2,5–3 ganger så dyrt), DMF årsrapport 2024 (ca. 20 µg/L), Prop. 1 S (2026–2027) (17,8 µg/L i F3 i 2025), tiltaksplanen (12,7 i F3 i 2020). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, soylediagram, blande, etikett, ion, vannmol, beger, trippel, sym } = BOKER["kjemi-1"].v;
const gran = (x, y, s) => G(x, y, s, R(-6, -24, 12, 26, "#7a5a3c", 0, 2) + [[-22, 58], [-58, 48], [-92, 37], [-122, 25]].map(([h, b], i) => P(`M${-b} ${h}Q0 ${h + 12} ${b} ${h}L0 ${h - 52 + i * 3}Z`, i % 2 ? "#3f7d55" : "#357049", 2)).join(""));
const granis = () => fig(640, 232, R(0, 200, 150, 32, "#dfe8d4", 0, 0) + gran(76, 212, 1.15) + pil(152, 124, 196, 124, S, 4) + inn(F.strek("vanillin", { type: "strek" }), 200, 26, 200, 170) + TX(300, 222, "vanillin", { s: 20 }) + pil(410, 124, 454, 124, S, 4) + P("M510 128L548 220L586 128Z", "#dda35a", 2.6) + strek("M520 128L556 200M536 128L566 176M576 128L540 200M560 128L530 176", "#b87d38", 1.8) + C(548, 100, 44, "#fbf1cf", 2.6) + (r => seri(22, () => { const a = r() * 6.28, d = 8 + r() * 28; return C(548 + d * Math.cos(a), 98 + d * Math.sin(a), 1.7, "#4a3a2c", 0); }))(terning(8)), "Et grantre, en strukturformel for vanillin og en vaniljeis, med piler mellom", 640);
const ibu = () => fig(640, 176, [["før 1992: 6 trinn", 40, 0], ["etter: 3 trinn", 77, 22]].map(([t, a, b], i) => { const y = 8 + i * 74, k = 4.1; return TX(196, y + 32, t, { s: 19, a: "end" }) + R(208, y, a * k, 50, "#7fb77e", 1, 2) + TX(208 + a * k / 2, y + 32, a + " %", { s: 20, f: MORK }) + (b ? R(208 + a * k, y, b * k, 50, "#cfe5c8", 1, 2) + TX(208 + (a + b / 2) * k, y + 32, "eddiksyre", { s: 17, v: 500 }) + R(208 + (a + b) * k, y, (100 - a - b) * k, 50, "#c9bba8", 1, 2) : R(208 + a * k, y, (100 - a) * k, 50, "#c9bba8", 1, 2) + TX(208 + (a + 100) / 2 * k, y + 32, "avfall", { s: 19, f: MORK })); }).join("") + TX(208, 172, "Atomer som ender i medisinen", { s: 18, a: "start", f: GRONN }), "Atomøkonomien for ibuprofen. Den gamle metoden med seks trinn: 40 prosent i produktet og resten avfall. Den nye med tre trinn: 77 prosent i produktet, 22 prosent eddiksyre som kan brukes, og 1 prosent avfall", 620);
const strom = () => fig(640, 330, [["kalkstein", "430 tonn", 90, 50, LYSGRA], ["CO₂ til lufta", "190 tonn", 330, 50, "#d8dde2"], ["lesket kalk", "315 tonn", 90, 160, LYSBLA], ["renseanlegg", "", 330, 160, "#fff"], ["elva", "renere vann", 556, 160, "#bfe0ef"], ["gruvevann", "130 800 m³", 90, 270, "#e9c19e"], ["slam", "650 tonn tørt", 330, 270, "#d9a77e"]].map(([a, b, x, y, f]) => R(x - 82, y - 36, 164, 72, f, 8, 2.4) + TX(x, y + (b ? -5 : 7), a, { s: 20, f: MORK }) + (b ? TX(x, y + 21, b, { s: 18, v: 500 }) : "")).join("") + pil(176, 50, 244, 50, S, 3.4) + pil(90, 88, 90, 120, S, 3.4) + pil(176, 160, 244, 160, S, 3.4) + pil(176, 256, 246, 190, S, 3.4) + pil(330, 198, 330, 230, S, 3.4) + pil(416, 160, 470, 160, S, 3.4) + TX(556, 262, "Slammet har\n9 tonn kobber.", { s: 18, v: 500 }), "Ett år med kalkrensing. 430 tonn kalkstein blir til 315 tonn lesket kalk og 190 tonn karbondioksid. Kalken og 130 800 kubikkmeter gruvevann går inn i renseanlegget. Ut kommer renere vann og 650 tonn tørt slam med 9 tonn kobber i", 620);
const totrinn = () => { const k = (x, y, t, f, u) => beger(x, y, 92, 92, blande(f.slice(1), "ffffff", .55), .72, { inni: P(`M${x - 44} ${y - 3}V${y - 26}Q${x - 18} ${y - 36} ${x + 4} ${y - 28}T${x + 44} ${y - 28}V${y - 3}Z`, f, 1.4) }) + TX(x, y + 24, t, { s: 18 }) + (u ? TX(x, y + 46, u, { s: 17, v: 500 }) : ""); return fig(640, 392, TX(8, 22, "Alt på én gang", { s: 20, a: "start" }) + pil(20, 92, 90, 92, S, 3.4) + k(160, 134, "pH 9", "#c08a5c", "alt blandet") + TX(260, 86, "650 tonn i året\ndu må betale for å lagre", { s: 18, a: "start", v: 500 }) + strek("M8 200H632", GRA, 1.8) + TX(8, 230, "Ett metall om gangen", { s: 20, a: "start" }) + [["pH 3,5", "#b5562e", "jern"], ["pH 5", "#e8eaec", "aluminium"], ["pH 7,5", "#4d9fd6", "kobber"]].map(([t, f, u], i) => pil(20 + i * 200, 304, 70 + i * 200, 304, S, 3.4) + k(130 + i * 200, 344, t, f, "") + TX(130 + i * 200, 390, u, { s: 18, v: 500 })).join(""), "Øverst: Alt felles på én gang ved pH 9, og slammet er en blanding. Nederst: Først felles jern ved pH 3,5, så aluminium ved pH 5 og til slutt kobber ved pH 7,5, i hvert sitt kar", 620); };
/* ---------- Kilder ---------- */
const akse2 = () => { const T = [[0, 14, 12, 18, 2], [324, 0, 0, 18, 6]], u = T.map(([x, , a, b, st]) => { const Y = v => 204 - (v - a) / (b - a) * 156; let s = ""; for (let v = a; v <= b; v += st) s += strek(`M${x + 44} ${rd(Y(v))}H${x + 296}`, S, 1, 'opacity=".22"') + TX(x + 36, Y(v) + 6, v, { s: 17, a: "end", v: 500 }); return s + [[2020, 12.7], [2025, 17.8]].map(([n, v], i) => R(x + 78 + i * 110, Y(v), 72, 204 - Y(v), RUST, 1, 2) + TX(x + 114 + i * 110, 228, n, { s: 18 }) + TX(x + 114 + i * 110, Y(v) - 7, tall(v), { s: 18 })).join("") + (a ? "" : strek(`M${x + 44} ${rd(Y(7.8))}H${x + 300}`, BLA, 2.6, 'stroke-dasharray="7 5"') + TX(x + 170, 262, "stiplet: kravet, 7,8", { s: 18, f: BLA })) + strek(`M${x + 44} 40V204H${x + 300}`, S, 2.4) + TX(x + 4, 20, "kobber (µg/L)", { s: 17, a: "start", v: 500 }); }).join(""); return fig(640, 270, u + TX(170, 262, "aksen starter på 12", { s: 18, f: ROD }), "To søylediagram med de samme tallene: 12,7 i 2020 og 17,8 i 2025. I det første starter aksen på 12, og den andre søylen ser åtte ganger så høy ut. I det andre starter den på null, og kravet på 7,8 er tegnet inn", 640); };
const trapp = () => fig(640, 268, [["en annonse\neller én person", LYSROD], ["én studie", LYSGUL], ["flere studier,\nulike grupper", LYSBLA], ["en oversikt\nover alle", LYSGRONN]].map(([t, f], i) => { const x = 4 + i * 158, h = 62 + i * 52; return R(x, 218 - h, 156, h, f, 0, 2.4) + TX(x + 78, 218 - h + (t.includes("\n") ? 28 : 36), t, { s: 18, f: MORK }); }).join("") + pil(16, 246, 626, 246, S, 3) + TX(320, 266, "", {}) + TX(14, 30, "Hvor mye bør en påstand veie?", { s: 20, a: "start" }), "Fire trappetrinn som blir høyere mot høyre: en annonse eller én person, én studie, flere studier fra ulike grupper, og en oversikt over alle", 620);
const mage = () => fig(640, 226, P("M46 200V68Q46 50 70 40V16H116V40Q140 50 140 68V200Q140 210 130 210H56Q46 210 46 200Z", "#dff0f7", 2.6) + R(66, 4, 54, 14, BLA, 3, 2) + TX(93, 122, "1 liter\npH 9,5", { s: 18, f: MORK }) + TX(178, 132, "+", { s: 34 }) + R(262, 118, 7, 7, ROD, 1, 1.4) + TX(266, 154, "1 mL\nmagesyre", { s: 18 }) + TX(352, 132, "=", { s: 34 }) + P("M416 200V68Q416 50 440 40V16H486V40Q510 50 510 68V200Q510 210 500 210H426Q416 210 416 200Z", "#dff0f7", 2.6) + R(436, 4, 54, 14, BLA, 3, 2) + TX(463, 122, "helt\nnøytralt", { s: 18, f: MORK }) + TX(574, 104, "Magen lager\n1–2 liter\ni døgnet.", { s: 17, v: 500 }), "En liter vann med pH 9,5 blir nøytralisert av en milliliter magesyre. Magen lager en til to liter i døgnet", 620);
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 11 GRØNN KJEMI ==================== */
{ navn: "Grønn kjemi", f: granis(),
  laer: ["bruke de tolv prinsippene til å vurdere en ekte prosess", "se et helt livsløp, ikke bare det siste leddet", "veie miljø, mennesker og økonomi mot hverandre", "kontrollere en påstand med egne beregninger og gode kilder", "presentere fagstoff fra flere kilder så andre kan stole på det"],
  inn: [
    `Vaniljesmaken i is kommer sjelden fra vanilje. Det meste lages av olje. Men en fabrikk i Sarpsborg har siden 1962 laget den av gran. Stoffet er det samme, vanillin, C₈H₈O₃. Det finnes ingen måte å smake forskjell på to like molekyler på.

Forskjellen ligger i alt rundt: hva som ble hogd, pumpet, varmet og kastet på veien. Så langt i boka har vi spurt *hva* som skjer i en reaksjon. Nå spør vi om vi burde ha gjort den på en annen måte.`
  ],
  del: [
  { navn: "Tolv spørsmål til en fabrikk", ferd: ["kj1-gronn"], km: "KM6226 KM6223 KM6225", antall: [1, 1, 1, 1, 1], inn: [
    `I det meste av forrige århundre handlet miljøarbeid i industrien om det siste røret. Man lagde det man skulle, og satte på et filter til slutt. I 1998 ga kjemikerne Paul Anastas og John Warner ut en bok som snudde rekkefølgen. **Grønn kjemi** er å planlegge produktet og prosessen slik at det farlige aldri blir laget. De samlet tanken i tolv prinsipper.`,
    { f: F.bilde("gronnkjemi", { navn: true, anim: false }), t: "De tolv prinsippene, i kortform." },
    `Listen er lettere å huske om du gjør den til spørsmål. De går i tre grupper:

- **Hva går inn?** Er råstoffet fornybart? Er løsemiddelet trygt? Går det med lite energi?
- **Hva skjer?** Havner atomene i produktet? Kan en katalysator erstatte et stoff som brukes opp? Er det få trinn? Er det farlige stoffer underveis? Måler dere mens det skjer, så feil blir oppdaget? Hva er det verste som kan hende?
- **Hva kommer ut?** Er det lite avfall? Er produktet trygt? Brytes det ned når det er brukt ferdig?

### Et svar som ble bedre

Ibuprofen er et smertestillende stoff som selges i enorme mengder. Den første metoden hadde seks trinn, og bare rundt 40 prosent av atomene i råstoffene havnet i medisinen. I 1992 startet en fabrikk i Texas med tre trinn, der alle reaksjonene hadde katalysator. Atomøkonomien ble 77 prosent, og resten er nesten bare etansyre, som kan samles opp og brukes.`,
    { f: ibu(), t: "Samme molekyl, to veier. Færre trinn er også billigere å drive." },
    `Atomøkonomien regner du fra likningen. I praksis kaster fabrikker også løsemidler, vaskevann og mislykket produkt. **E-faktoren** teller alt: kilo avfall per kilo produkt. For et oljeraffineri er den rundt 0,1. For medisiner kan den være over 25, fordi de lages i mange trinn og må være svært rene.

### Når råstoffet er luft og vann

I kapittel 8 så du at verden spiser takket være Haber og Bosch. Nitrogenet kommer fra lufta, men hydrogenet lages som regel av naturgass:

$$\\text{CH}_4 + 2\\,\\text{H}_2\\text{O} \\rightarrow \\text{CO}_2 + 4\\,\\text{H}_2$$

På Herøya i Porsgrunn har Yara siden 2023 laget en del av det ved å spalte vann med strøm:

$$2\\,\\text{H}_2\\text{O} \\rightarrow 2\\,\\text{H}_2 + \\text{O}_2$$`,
    { eks: "Ifølge et faktaark fra Yara (2024) kan anlegget lage 10 tonn hydrogen i døgnet. Det skal gi 20 000 tonn ammoniakk i året og spare 41 000 tonn CO₂. Stemmer tallet for ammoniakk med kjemien?", los: ["$\\text{N}_2 + 3\\,\\text{H}_2 \\rightarrow 2\\,\\text{NH}_3$. Tre mol H₂ (6,06 g) gir to mol NH₃ (34,08 g).", "Hydrogen i året: $10 \\cdot 365 = 3650$ tonn", "Ammoniakk: $3650 \\text{ tonn} \\cdot \\dfrac{34{,}08}{6{,}06} = 2{,}05 \\cdot 10^4$ tonn", "Tallet stemmer. Hvert tonn ammoniakk sparer da rundt to tonn CO₂.", "Du har nettopp kontrollert en pressemelding med støkiometri. Forutsetningen er at strømmen er fornybar, og at den ikke ble tatt fra noe annet."] },
    { feil: "Produktet er laget av planter, så det er grønt.", rett: "Fornybart råstoff er *ett* av tolv spørsmål. Plantene trenger jord, vann og gjødsel, og prosessen kan bruke farlige løsemidler. Se på hele livsløpet før du setter en merkelapp." },
    `### Prinsippene krangler med hverandre

Det finnes ingen prosess som får full pott på alle tolv. Et ufarlig løsemiddel som vann kan kreve mye energi å tørke bort. Et materiale som brytes ned, varer kortere, og må lages oftere. Å vurdere er å veie, og da må du si hva du la vekt på.

Det er vanlig å se på **bærekraft** fra tre sider: miljø, mennesker og økonomi. En løsning som bare er god på én av dem, blir sjelden stående.

### Kalken har også en skorstein

La oss bruke dette på Folldal. Fra forrige kapittel vet vi at gruvevannet trenger 315 tonn lesket kalk i året. Det er lett å stoppe der. Men kalken kommer fra et sted.`,
    { f: strom(), t: "Ett år med kalk, regnet ut fra titreringen i kapittel 10. Slammet er anslaget fra konsulentene, 5 gram per liter. Brenselet til ovnen er ikke med." },
    `Kalkstein brennes til brent kalk, og for hver CaO går ett CO₂ til værs. Det blir 190 tonn i året. En bensinbil som slipper ut 140 gram per kilometer og kjører 12 000 kilometer, står for 1,7 tonn. Kalken svarer altså til rundt 110 biler. Er det for mye for en elv? Regnestykket gir ikke svaret. Det gjør at spørsmålet kan stilles.

Alternativet er lut, NaOH. Konsulentene regnet med 3,5 gram slam per liter i stedet for 5, siden det ikke blir gips. Til gjengjeld er lut omtrent tre ganger så dyrt, mer etsende å håndtere, og det lages med strøm.

### Avfall eller råvare?

Det første prinsippet er å unngå avfall. Titrerkurven fra kapittel 10 viser en mulighet: Metallene feller ut ved hver sin pH. Stopper du på 3,5 og filtrerer, har du nesten bare jern. Øker du til 5, kommer aluminiumet. Først etterpå kommer kobberet.`,
    { f: totrinn(), t: "Selektiv felling. Kobberhydroksid kan bli til kobber igjen. En blanding er bare avfall." },
    `Det er dette kommunestyret i Folldal ba om i 2010: et anlegg som *gjenvinner* metallene. Kjemien er på deres side. Regnskapet er vanskeligere. Det er tre kar i stedet for ett, tre filtre, og mer kontroll. Ni tonn kobber betaler ikke for det alene. På den andre siden må slammet lagres et sted. I planprogrammet fra 2026 er det tenkt et deponi med plass til førti år, og avrenningen kan vare i flere hundre.

Hvem har rett? Ha spørsmålet med deg til siste kapittel.`
  ], oppg: [
    { grad: 1, sp: "Hvilket av de tolv prinsippene passer best?\na) En fabrikk bytter fra løsemiddelet diklormetan til vann.\nb) En reaksjon får en katalysator og kan gå ved 40 °C i stedet for 180 °C.\nc) En sensor følger pH og stopper tilførselen før noe går galt.", svar: "a) Trygge løsemidler. b) Katalysatorer, og lite energi. c) Måling underveis, og unngå ulykker." },
    { grad: 1, sp: "En fabrikk bruker 12,4 kg råstoffer og løsemidler til 1,8 kg produkt. Hva er E-faktoren hvis resten er avfall?", svar: "(12,4 − 1,8) : 1,8 = 5,9 kg avfall per kg produkt." },
    { grad: 2, sp: "Acetylsalisylsyre lages av salisylsyre (138,13 g/mol) og eddiksyreanhydrid (102,10 g/mol). Produktet er 180,17 g/mol, og resten er etansyre.\na) Finn atomøkonomien.\nb) Hva kan gjøres for å senke avfallet uten å endre reaksjonen?", svar: "a) 180,17 : 240,23 = 75,0 %. b) Samle opp etansyren og bruke eller selge den." },
    { grad: 2, sp: "Regn ut atomøkonomien når hydrogen er ønsket produkt:\na) i CH₄ + 2 H₂O → CO₂ + 4 H₂\nb) i 2 H₂O → 2 H₂ + O₂\nc) Hvilken er grønnest? Forklar hvorfor tallene ikke er nok.", svar: "a) 8,08 : 52,09 = 15,5 %. b) 4,04 : 36,04 = 11,2 %. c) Vannspaltingen har lavest atomøkonomi, men biproduktet er oksygen og ikke CO₂. Hva avfallet *er*, og hvor strømmen kommer fra, teller mer." },
    { grad: 3, sp: "I stedet for brent kalk kan man bruke knust kalkstein rett i det sure vannet: CaCO₃ + 2 H⁺ → Ca²⁺ + CO₂ + H₂O.\na) Hvor mye CO₂ slippes ut per mol H⁺, sammenlignet med lesket kalk laget av kalkstein?\nb) Hva sparer man likevel?\nc) Kalksteinen får fort et brunt belegg. Hva er det, og hvorfor er det et problem?", svar: "a) Det samme: Et halvt mol per mol H⁺. b) Varmen og brenselet til å brenne kalken (178 kJ per mol), og kalkstein er tryggere å håndtere. c) Fe(OH)₃ som feller ut på overflaten. Syren når ikke fram til kalken, og reaksjonen stopper." },
    { grad: 3, sp: "Sammenlign kalk og lut som base i Folldal med minst fem av prinsippene. Sett opp en tabell med pluss og minus.", svar: "For eksempel. Avfall: lut gir mindre slam (3,5 mot 5 g/L). Sikkerhet: kalk er noe tryggere å håndtere, begge etser. Råstoff: kalkstein og salt, ingen er fornybare, men det er nok av begge. Energi: kalk krever brenning og gir CO₂, lut krever mye strøm. Pris: lut er rundt tre ganger så dyrt. Gjenvinning: med lut blir ikke metallene blandet med gips." },
    { grad: 4, sp: "Borregaard skriver at vanillin av gran gir opptil 90 prosent lavere CO₂-utslipp enn oljebasert vanillin. Tallet er fra en rapport fra 2023 som Borregaard har bestilt av forskningsinstituttet NORSUS.\na) Hvilke ord i setningen bør du legge merke til?\nb) Er rapporten verdiløs fordi selskapet har betalt for den?\nc) Hva mer må du vite for å bruke tallet i en oppgave?", svar: "a) «Opptil», og «oljebasert»: Hvilken fabrikk er det sammenlignet med? b) Nei. Slike analyser følger standarder, og et institutt har et rykte å miste. Men bestilleren velger ofte hva det sammenlignes med, og det skal nevnes. c) Hva som er regnet med (bare fram til porten, eller hele livsløpet), hvilken konkurrent, og om andre har kontrollert den." },
    { grad: 5, sp: "Velg et produkt du bruker hver uke, for eksempel sjampo, joggesko, skismøring eller en energidrikk.\na) Finn råstoffene og ett trinn i framstillingen.\nb) Still minst seks av de tolv spørsmålene til produktet.\nc) Foreslå én endring som ville gjort det grønnere, og finn den beste innvendingen mot ditt eget forslag.\nd) Hvilke opplysninger klarte du ikke å finne, og hva sier det?", svar: "Egen vurdering. Et godt svar har konkrete stoffer med navn, skiller mellom det du vet og det du antar, bruker minst ett tall, og tar innvendingen på alvor. At opplysninger mangler, er også et funn." }
  ] },
  { navn: "Hvordan vet du det?", ferd: ["kj1-kilder"], km: "KM6225 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `«100 % kjemikaliefri!» står det på en flaske såpe. Den inneholder da i så fall ingenting, for alt som har masse, er kjemiske stoffer. Vann er et kjemikalium. Det er lett å le av slike setninger, men det er mer nyttig å spørre hva den som skrev den, *ville* du skulle tro.

Du kan nå så mye kjemi at du kan kontrollere mange påstander selv. Resten kan du vurdere ut fra hvem som sier det, og hvordan de har funnet det ut.`,
    { regel: `1. **Hva påstås egentlig?** Skriv det om til noe som kan måles.
2. **Hvor mye?** Finn tallet, enheten og noe å sammenligne med.
3. **Er det mulig?** Gjør et overslag med kjemien du kan.
4. **Hvem sier det, og hva tjener de på det?**
5. **Hva sier andre?** Én studie er en begynnelse. En oversikt over mange veier tyngst.`, navn: "Fem spørsmål til en påstand" },
    `### Mengden avgjør

«Giftstoff påvist i drikkevannet» kan være sant hver dag, overalt. Moderne instrumenter finner milliarddeler. Det interessante er hvor mye det er sammenlignet med grensen. Er det 4 mikrogram bly per liter, er det 40 prosent av grensen på 10. Det er greit å vite, men ingen grunn til å kjøpe vann på flaske.

Heller ikke **naturlig** sier noe om mengde eller fare. Giften i hvit fluesopp er naturlig og dødelig. Vitamin C laget på fabrikk er nøyaktig det samme molekylet som i en appelsin. Kroppen din kan ikke se forskjell, for det finnes ingen.

### Tall kan være riktige og lure deg likevel

I tiltaksplanen fra 2022 står det at vannet i Folla, tre kilometer nedenfor gruva, hadde 12,7 mikrogram kobber per liter i 2020. I statsbudsjettet for 2027 står det at samme målestasjon hadde 17,8 i 2025. Her er de to tallene, tegnet to ganger.`,
    { f: akse2(), t: "Begge figurene er riktige. Bare én av dem hjelper deg." },
    `Ser det ut som om det går rett vei utfor? Yonas ville skrive det i et innlegg: «Forurensningen i Folla har økt med 40 prosent!» Regningen er grei. Men han stoppet før han trykket på send, og stilte noen spørsmål. Hvor mange prøver er snittet laget av? Var det tørt eller vått det året, for lite vann i elva gir mindre fortynning? Er prøvene tatt til samme tid på året? Og i 2024 var snittet rundt 20, ifølge en tredje rapport.

To punkter er ingen utvikling. Med tre punkter som er 12,7, 20 og 17,8, kan du si at kobberet ligger *langt over* kravet på 7,8 alle årene. Det er en mindre spennende setning, og den er sann.`,
    { feil: "Etter at skolen fikk vannkjøler, har fraværet gått ned. Kaldt vann gjør folk friskere.", rett: "To ting har endret seg samtidig. Det kalles **samvariasjon**. For å si at det ene er **årsak** til det andre må du ha en forklaring som er mulig, og helst en sammenligning med noen som ikke fikk kjøleren." },
    { f: trapp(), t: "En oversikt samler alle studiene som holder mål, også dem som ikke fant noe." },
    `**Fagfellevurdert** betyr at andre forskere har lest og kritisert en artikkel før den ble publisert. Det siler bort mye, men ikke alt. En **interessekonflikt** er når den som undersøker noe, tjener på et bestemt svar. Den gjør ikke resultatet galt, men den skal stå der.

En **simulering** er også en kilde. Den regner ut det noen har bygget inn i den, og ingenting annet. Når du bruker en, så si hvilken modell det er, og hva den utelater. Det samme gjelder tekst fra en språkmodell: Den er ikke en kilde, men et forslag til hvor du kan lete. Den kan ha laget både tallet og referansen selv.

### Et helt eksempel: Er basisk vann sunnere?

Oppgaven klassen fikk, var å presentere et kjemisk tema i fem minutter, med minst tre slags kilder. Yonas hadde fått en reklame for vann med pH 9,5 til 49 kroner flasken. Slik arbeidet han.`,
    { tab: [["Kilde", "Hva den sier", "Hvor mye jeg stoler på den"], ["Reklamen", "«Nøytraliserer syren i kroppen, gir mer energi»", "Lite. Selger varen. Ingen tall, ingen kilde"], ["Drikkevanns-\nforskriften", "Springvann skal ha pH 6,5–9,5", "Mye. Gjeldende lov, men sier ikke noe om sunnere"], ["Fenton og Huang 2016, BMJ Open", "Lette gjennom 8278 treff. Én studie holdt mål, og den fant ingen sammenheng med kreft", "Mye. Fagfellevurdert oversikt. Men lite forskning finnes"], ["Eget overslag", "1 mL magesyre er nok", "Kan kontrolleres av alle"]], t: "Kildetabellen til Yonas. Den siste kolonnen er den viktigste." },
    { eks: "Overslaget. En liter vann har pH 9,5. Hvor mye magesyre med pH 1,5 trengs for å nøytralisere det?", los: ["pOH = 14,0 − 9,5 = 4,5. $n(\\text{OH}^-) = 10^{-4{,}5} = 3{,}2 \\cdot 10^{-5}$ mol i en liter", "Magesyre: $[\\text{H}_3\\text{O}^+] = 10^{-1{,}5} = 0{,}032$ mol/L", "$V = \\dfrac{3{,}2 \\cdot 10^{-5} \\text{ mol}}{0{,}032 \\text{ mol/L}} = 0{,}0010$ L, altså **1 mL**", "Har vannet også 60 mg/L hydrogenkarbonat, trengs det 30 mL til. Det er fortsatt lite av den literen eller to magen lager i døgnet."] },
    { f: mage(), t: "Figuren Yonas viste. Den har ingen akser, for poenget er størrelsesforholdet." },
    { les: "Slik sa han det", tekst: `«Denne flasken koster 49 kroner. På etiketten står det at den nøytraliserer syren i kroppen. Jeg ville vite om det er mulig.

pH 9,5 høres mye ut, for det er mer enn hundre ganger så basisk som nøytralt vann. Men nøytralt vann har nesten ingenting. I hele flasken er det 0,03 millimol OH⁻. En milliliter magesyre har like mye H₃O⁺. Vannet er altså nøytralisert før det har kommet ut av magen, og blodet merker ikke noe til det. Det holder dessuten pH mellom 7,35 og 7,45 på egen hånd, med lungene og nyrene.

Så lette jeg etter forskning. To forskere gikk gjennom over åtte tusen treff i 2016. Bare én studie var god nok, og den fant ingen sammenheng mellom surt kosthold og kreft. De skriver at det ikke er grunnlag for å anbefale slikt vann mot kreft.

Her må jeg være nøyaktig: Det betyr ikke at det er *bevist* at det ikke virker. Det betyr at ingen har vist at det gjør det, og at kjemien tilsier at det ikke kan. Vannet er helt trygt å drikke. Det er det i springen også.»`, av: "Vurdering: høy måloppnåelse. Han oversetter påstanden til noe som kan regnes ut, bruker fire kilder til hver sin ting, og skiller mellom «ikke bevist» og «motbevist»." },
    { les: "En annen gruppe, samme oppgave", tekst: `«Basisk vann er bare tull og svindel. pH i magen er 1,5, så det har ingenting å si hva man drikker. Det finnes ingen forskning som viser at det virker. Vi fant dette på flere nettsider, og alle var enige.»`, av: "Vurdering: middels. Det mangler tall, «flere nettsider» kan ikke etterprøves, og «svindel» er en påstand uten grunnlag." },
    `Begge gruppene landet på samme svar, men bare den ene viste hvordan. Legg merke til hva Yonas gjorde med den kilden han var mest *enig* med. Han fortalte hva den ikke kunne svare på. Det er den vanskeligste delen av kildekritikk, og det er den en sensor hører etter.

På tavla står fortsatt det første spørsmålet, om vannet som er godkjent for mennesker, men ikke for fisk. De har nå alle redskapene.`
  ], oppg: [
    { grad: 1, sp: "Hva er galt med setningen «Denne kremen inneholder ingen kjemikalier»?", svar: "Alle stoffer er kjemiske stoffer, også vann. Setningen kan ikke være sann. De mener kanskje «ingen tilsatte konserveringsmidler», men da må de si det." },
    { grad: 1, sp: "En vannprøve har 12 µg/L nikkel. Grensen er 20 µg/L. Hvor stor del av grensen er det, og er vannet lovlig?", svar: "60 prosent. Ja, det er under grensen." },
    { grad: 2, sp: "Hvor mange ganger så mye er 3 prosent som 3 ppb?", svar: "3 % = 0,03 og 3 ppb = 3 · 10⁻⁹. Forholdet er 10⁷, ti millioner." },
    { grad: 2, sp: "Forklar forskjellen på samvariasjon og årsak med et eget eksempel.", svar: "For eksempel: Det selges mer is på dager med flere drukninger. Begge skyldes varmt vær. Isen er ikke årsaken." },
    { grad: 3, sp: "Et firma selger «sølvvann» med 10 ppm sølv, som «styrker immunforsvaret naturlig».\na) Hvor mange milligram sølv er det i et glass på 200 mL?\nb) Skriv påstanden om til noe som kan undersøkes.\nc) Hvilke to typer kilder ville du lete etter?", svar: "a) 10 mg/L · 0,200 L = 2 mg. b) For eksempel: Blir de som drikker det, sjeldnere forkjølet enn en gruppe som får vann uten sølv? c) En oversiktsartikkel over kliniske forsøk, og hva myndighetene (Direktoratet for medisinske produkter, Mattilsynet) sier om stoffet og om lovlige helsepåstander." },
    { grad: 3, sp: "Tegn de tre målingene av kobber i Folla (12,7 i 2020, 20 i 2024, 17,8 i 2025) i en graf.\na) Hvilken akse velger du, og hvorfor?\nb) Bør du trekke en linje mellom punktene?\nc) Hvilke opplysninger må stå i figurteksten?", svar: "a) Fra null, med kravet på 7,8 som en linje, fordi avstanden til kravet er det viktigste. b) Helst ikke: Det er fire år uten målinger i figuren, og en linje antyder at vi vet hva som skjedde. c) Målested, at det er årsmiddel, antall prøver hvis det er kjent, og kilden for hvert tall." },
    { grad: 4, sp: "Du skal skrive om grønn ammoniakk. Du har en pressemelding fra Yara, en artikkel i en lokalavis der en ansatt blir intervjuet, en fagfellevurdert artikkel om energibruk og et svar fra en språkmodell.\na) Hva kan hver av dem brukes til?\nb) Pressemeldingen og artikkelen oppgir ulikt energiforbruk. Hva gjør du?\nc) Språkmodellen oppgir en kilde du ikke finner igjen. Hva konkluderer du?", svar: "a) Pressemeldingen: hva selskapet har bygget og planlegger. Avisen: hvordan det oppleves, og fakta som er lette å sjekke. Artikkelen: tall og sammenligninger. Språkmodellen: søkeord og forslag til vinkling. b) Se om de måler det samme (bare elektrolysen, eller hele kjeden), oppgi begge og forklar forskjellen. c) At kilden trolig ikke finnes. Da kan heller ikke tallet brukes før du har funnet det et annet sted." },
    { grad: 5, sp: "Lag en presentasjon på fem minutter om en påstand du selv har møtt, der kjemi er en del av svaret.\na) Lag en kildetabell med minst tre ulike typer kilder.\nb) Ta med ett eget overslag med tall.\nc) Skriv hva du er sikker på, hva du ikke vet, og hva som ville fått deg til å endre mening.\nd) Be noen vurdere den med eksemplene i boka som mal.", svar: "Et godt svar har en påstand som kan prøves, kilder med forskjellig styrke og en begrunnelse for hver, en utregning med enheter, og en konklusjon som ikke er sterkere enn grunnlaget. Punkt c er det som skiller godt fra middels: Kan ingenting endre meningen din, er det ikke lenger en faglig vurdering." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6225 KM6226 KM6235", antall: 0, inn: [
`Her finnes det sjelden ett riktig svar, men det finnes mange dårlige. De dårlige kjennetegnes av at de velger side først og leter etter grunner etterpå. En sensor merker det med en gang. Gå den andre veien: Hva påstås, hvor mye er det, og hva måtte vært sant for at det skulle stemme?`,
    { tab: [["Det står …", "da spør du …"], ["«naturlig»", "Hvilket stoff, og hvor mye?"], ["«opptil 90 prosent mindre»", "Sammenlignet med hva? Hva er det vanlige?"], ["«fornybart»", "Og de elleve andre prinsippene?"], ["«påvist i vannet»", "Hvor stor del av grensen er det?"], ["«økt med 40 prosent»", "Fra hvilket år, og hvor mange målinger?"], ["«forskere mener»", "Én studie eller en oversikt? Hvem betalte?"], ["en graf uten null", "Hva står det på aksen?"]] },
    { eks: "En reklame for en brusmaskin sier: «Én patron med 410 gram CO₂ gir opptil 60 liter brus. Det er grønnere enn å kjøpe flasker.» Kontroller det du kan.", navn: "Brus på to minutter", los: ["**Del opp.** Det er to påstander. Den første er et tall, den andre er en vurdering.", "**Tallet:** $\\dfrac{410}{60} = 6{,}8$ g CO₂ per liter. Vanlig brus har rundt 6 til 8.", "Men «opptil» forutsetter at all gassen havner i vannet. Du har hørt hvor mye som ikke gjør det.", "**Klimaet:** 410 g CO₂ er det samme som en bensinbil på 140 g/km slipper ut på 3 kilometer.", "**Det store:** Gassen i brusen er altså nesten uten betydning. Det som teller, er flaskene, transporten og maskinen.", "**Mangler:** utslipp per flaske, hvor ofte den pantes, og hvor mange liter maskinen lager før den havner i et skap.", "**Svar:** Tallet er mulig, men nær det beste som kan skje. «Grønnere» kan ikke avgjøres med det som står i reklamen."] },
    `Kjemien avgjorde ikke saken. Den viste hvilken del av den som er liten nok til å glemme, og det er ofte det nyttigste et overslag kan gjøre.

### To svar på samme spørsmål

*«Plast av mais, er det grønn kjemi?»*`,
    { les: "Middels svar", tekst: `Ja, for mais er fornybart, og plasten brytes ned i naturen. Da blir det mindre olje og mindre søppel. Det er mye bedre enn vanlig plast.` },
    { les: "Godt svar", tekst: `Det er bedre på noen punkter. Råstoffet er fornybart, og melkesyren plasten er bygd av, er ufarlig. Men maisen trenger jord og gjødsel, og ammoniakken i gjødselen lages som regel av naturgass. Slik plast brytes ned i anlegg med rundt 60 grader, men svært sakte i en kald sjø, så ordet *nedbrytbar* må ha en temperatur ved siden av seg. Jeg ville sammenlignet hele livsløpet, og spurt hva den erstatter. Er det en pose som brukes én gang, er det beste kanskje ingen pose, for det første prinsippet er å unngå avfall.` },
    `Begge kjenner prinsippene. Det første svaret bruker dem som en liste å krysse av på. Det andre setter dem opp mot hverandre og finner et ord som trenger en betingelse.

### Fire feller

- **Å velge kilden som er enig med deg**, og bruke den strengeste kritikken på resten.
- **Å la ett tall avgjøre.** Atomøkonomi sier ikke hvor giftig avfallet er, og CO₂ sier ikke noe om fisk.
- **Å si at noe er bevist, når ingen har funnet det motsatte.**
- **Å gjøre motparten dum.** Den beste innvendingen er alltid sterkere enn den du helst vil svare på.

### Arket på veggen

Det er mai, og arket er nesten fullt. Fire forslag er strøket, og tre står igjen: *Det er mer enn kobber*, *det er rust der maten skulle vært* og spørsmålet om hvor mye som er fritt.

Yonas prøver de fem spørsmålene fra dette kapitlet på setningene på tavla. Hva påstås? Hvor mye? Er det mulig? Alle fire holder.

«Vi har lett etter feilen i ni måneder», sier Oda. «Hva om det ikke er noen?»

De vet at det finnes to grenser for det samme stoffet, og at den ene er 256 ganger strengere. Det har stått i boka siden i høst. Men ingen har spurt om det mest nærliggende. Oda skriver det nederst på arket: **Hva gjør en fisk med vannet, som vi ikke gjør?**

Reidun leser det og sier ingenting. Hun ser ut som en som har ventet lenge.`
  ], oppg: [
    { grad: 1, sp: "Er påstanden et av de tolv prinsippene?\na) Bruk så lite energi som mulig.\nb) Bruk bare stoffer fra naturen.\nc) Lag produkter som brytes ned etter bruk.\nd) Få flest mulig atomer med i produktet.", svar: "a) Ja. b) Nei. Prinsippet handler om *fornybare* råstoffer, og naturlig er ikke det samme som trygt. c) Ja. d) Ja, det er atomøkonomi." },
    { grad: 2, sp: "En liter mineralvann har 800 mg CO₂ løst. Hvor mye gass er det ved 25 °C, og er det «naturlig» hvis det er pumpet inn på fabrikken?", svar: "0,800 : 44,01 = 0,0182 mol, og 0,0182 · 24,5 = 0,45 L. Molekylet er det samme uansett. Ordet sier noe om hvor det kommer fra, og ikke om egenskapene." },
    { grad: 2, sp: "«Kobber er et naturlig grunnstoff som kroppen trenger, så det er ikke noe problem i en elv.» Hva stemmer, og hva stemmer ikke?", svar: "Det er naturlig, og mennesker trenger litt. Men mengden avgjør, og fisk er ikke mennesker. LC50 for kobbersulfat i kapittel 5 var 0,15 mg per liter for fisk. Setningen bruker noe sant til å støtte noe som ikke følger." },
    { grad: 3, sp: "Biodiesel lages av planteolje og metanol med NaOH som katalysator, og gir glyserol som biprodukt. Vurder prosessen med fire av de tolv prinsippene.", svar: "For eksempel: Fornybart råstoff (planteolje, men metanolen er ofte fra naturgass). Katalysator (ja, men NaOH må vaskes ut). Atomøkonomi (rundt 90 prosent, og glyserol kan brukes). Sikkerhet (metanol er giftig og brannfarlig). Nedbrytbart (ja). Arealbruk er ikke blant de tolv, og det er en svakhet ved listen." },
    { grad: 3, sp: "Forklar med en figur hvorfor et lite utslag på en graf kan se dramatisk ut, og når det er *riktig* å starte aksen et annet sted enn på null.", svar: "Starter aksen rett under laveste verdi, fyller en liten forskjell hele høyden. Det kan være riktig når det er endringen som er viktig, og null ikke har mening, for eksempel pH eller temperatur over tid. Da må aksen være tydelig merket, og punkter er bedre enn søyler." },
    { grad: 4, sp: "Klassen har brukt 200 mL av flaska til forsøk, og vannet er nå blandet med fenantrolin, bariumklorid og lut i ulike glass. Hvordan skal det kastes, og hvilket prinsipp i grønn kjemi kunne gjort jobben mindre?", svar: "Barium og tungmetaller i hver sin dunk etter skolens rutiner, aldri i vasken. Forebygg avfall: bruke mindre prøver (1 mL i stedet for 10), velge metoder uten giftige reagenser, og dele på målingene." },
    { grad: 5, sp: "En klasse vil vite om skolen bør bytte fra engangsbeger av papp til krus som vaskes.\na) Skriv spørsmålet slik at det kan avgjøres med tall.\nb) Hvilke deler av livsløpet må være med for hver av dem?\nc) Hvilke tall kan dere måle selv, og hvilke må dere finne?\nd) Hva slags resultat ville fått dere til å beholde pappbegrene?", svar: "a) For eksempel: Hvor mange ganger må et krus brukes før det har gitt mindre utslipp enn like mange beger? b) Beger: tre, papp, plastbelegg, transport, avfall. Krus: leire, brenning, transport, og varmt vann og såpe hver gang. c) Måle: mengden varmtvann per krus (q = mcΔT), massen av beger, antall som brukes. Finne: utslipp per kilo papp og per kilowattime. d) For eksempel hvis krusene forsvinner etter ti ganger, eller hvis maskinen kjøres halvtom. Avgjør grensen før dere ser tallene." }
  ] }
  ],
  sam: [
"**Grønn kjemi** er å planlegge slik at det farlige ikke blir laget. Det er tolv prinsipper, og de kan trekke hver sin vei.",
    "**Atomøkonomi** regnes fra likningen. **E-faktoren** teller alt avfall per kilo produkt.",
    "Se på hele **livsløpet**. Kalken som redder elva, har en skorstein et annet sted.",
    "**Bærekraft** har tre sider: miljø, mennesker og økonomi.",
    "Gjør en påstand om til noe som kan måles, og gjør et overslag før du søker.",
    "**Mengden** avgjør om noe er farlig. Naturlig er ikke det samme som trygt.",
    "To punkter er ingen utvikling, og **samvariasjon** er ikke det samme som årsak.",
    "En god vurdering sier også hva kilden *ikke* kan svare på, og hva som ville fått deg til å skifte mening."
  ],
  samf: fig(640, 300, [["før røret", "planlegg det farlige bort", "tolv spørsmål til prosessen", LYSGRONN], ["avfall", "atomøkonomi og E-faktor", "teorien, og det som faktisk skjer", LYSGRA], ["livsløp", "også kalken har en skorstein", "miljø, mennesker, økonomi", LYSBLA], ["påstand", "hvor mye? er det mulig?", "gjør et overslag", LYSGUL], ["kilder", "hvem sier det, og hva sier andre?", "si hva de ikke kan svare på", LYSLILLA]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 20, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: planlegg det farlige bort, mål avfall, se på livsløpet, regn på påstander og vurder kilder")
}
]];
}
