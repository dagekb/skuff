/* Biologi 2, kapittel 2. Hva driver en laks som har sluttet å spise? Ekte: Jonsson, Jonsson og Hansen 1991 (gytingen koster 51 % av energien, Imsa), Hvas 2022 (fire ukers faste, 9 og 18 °C), Buchner 1897, Engelmann 1880-årene, Mitchell 1961, Jagendorf og Uribe 1966, Ruben m.fl. 1941, Calvin og Benson. Målingene av katalase er laget for boka. Tegnesakene kommer fra biologi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart } = BOKER["biologi-2"].v;
const laksebatteri = () => { const X = v => 40 + v * 5.6; return fig(640, 178, inn(F.dyr("laks", { b: 200, tett: true, skygge: false }), 220, 0, 200, 84) + R(X(0), 92, X(49) - X(0), 46, "#7fb58c", 0, 2) + R(X(49), 92, X(100) - X(49), 46, "#f0b27a", 0, 2) + TX(X(24.5), 121, "49 % igjen", { s: 19 }) + TX(X(74.5), 121, "51 % brukt", { s: 19 }) + TX(320, 168, "energien i laksen, fra elvemunningen til den har gytt", { s: 18, v: 500 }), "En laks over en stripe delt i to. 49 prosent av energien er igjen etter gytingen, og 51 prosent er brukt", 560); };
const energitopp = () => { const X = v => 60 + v * 5, Y = v => 240 - v * 2, kurve = t => { const p = []; for (let x = 20; x <= 80; x += 1) { const s = 1 / (1 + Math.exp(-(x - 50) / 4)), b = 50 - 32 * s + t * Math.exp(-((x - 48) ** 2) / 90); p.push([x, b]); } return p; }; const d = p => "M" + p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L"); const u = kurve(62), m = kurve(26), tu = Math.max(...u.map(p => p[1])), tm = Math.max(...m.map(p => p[1]));
  return fig(640, 290, strek(`M60 20V250H600`, S, 2.4) + TX(66, 18, "energi", { s: 18, a: "start" }) + TX(598, 276, "reaksjonens gang", { s: 18, a: "end" }) + strek(d(u), ROD, 3.4) + strek(d(m), GRONN, 3.4) + strek(`M${X(20)} ${Y(50)}H${X(44)}M${X(76)} ${Y(18)}H${X(100)}`, S, 1.6, 'stroke-dasharray="5 5"') + strek(`M${X(20)} ${Y(50)}h-20M${X(80)} ${Y(18)}h20`, S, 3) + TX(X(17), Y(50) - 12, "substrat", { s: 18 }) + TX(X(86), Y(18) + 24, "produkt", { s: 18 }) + TX(X(47), Y(tu) - 10, "uten enzym", { s: 18, f: ROD }) + TX(X(62), Y(tm) + 4, "med enzym", { s: 18, f: GRONN, a: "start" }) + pil(X(30), Y(50), X(30), Y(tm), GRONN, 2.4) + strek(`M${X(28)} ${Y(tm)}H${X(46)}`, GRONN, 1.6, 'stroke-dasharray="4 4"') + pil(X(106), Y(50), X(106), Y(18), BLA, 2.8) + strek(`M${X(76)} ${Y(50)}H${X(108)}`, BLA, 1.6, 'stroke-dasharray="4 4"') + TX(X(103), Y(37), "frigjort\nenergi", { s: 17, f: BLA, a: "end" }), "En kurve over energien i en reaksjon. Uten enzym må den over en høy topp. Med enzym er toppen mye lavere. Start og slutt ligger på samme sted i begge tilfellene, så den frigjorte energien er like stor", 600); };
const katalase = () => diagram({ x: [0, 70, 10], y: [0, 30, 5], xn: "temperatur (°C)", yn: "oksygen på 30 sekunder (mL)", b: 520, h: 300, L: 46, serier: [{ p: [[5, 7], [15, 12], [25, 20], [35, 27], [45, 17], [60, 1]], f: ROD, glatt: false }], ekstra: (X, Y) => [[5, 7, 1], [15, 12, 1], [25, 20, 1], [35, 27, 1], [45, 17, 3], [60, 1, 1]].map(([x, m, s]) => strek(`M${rd(X(x))} ${rd(Y(m - s))}V${rd(Y(m + s))}M${rd(X(x) - 7)} ${rd(Y(m - s))}h14M${rd(X(x) - 7)} ${rd(Y(m + s))}h14`, S, 2)).join(""), alt: "Graf over oksygen mot temperatur. Mengden stiger fra 7 milliliter ved 5 grader til 27 ved 35 grader og faller så til 17 ved 45 og 1 ved 60 grader" });
const mm = (S0, V, K) => V * S0 / (K + S0);
const mmfig = () => { const l = (V, K) => Array.from({ length: 41 }, (_, i) => [i, mm(i, V, K)]); return diagram({ x: [0, 40, 10], y: [0, 70, 10], xn: "substrat (mmol/L)", yn: "fart (µmol per minutt)", b: 540, h: 330, L: 46, serier: [{ p: l(60, 4), f: BLA, punkt: false, navn: "uten hemmer", sted: [14, 50] }, { p: l(60, 12), f: ORANSJE, punkt: false, navn: "konkurrerende hemmer", sted: [30, 34.5] }, { p: l(30, 4), f: GRONN, punkt: false, navn: "allosterisk hemmer", sted: [31, 20] }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(60)}H${X(40)}`, S, 1.8, 'stroke-dasharray="6 6"') + TX(X(39), Y(60) - 7, "Vmaks = 60", { s: 16, a: "end" }) + strek(`M${X(0)} ${Y(30)}H${X(4)}V${Y(0)}`, BLA, 1.8, 'stroke-dasharray="5 4"'), alt: "Tre kurver for farten til et enzym mot mengden substrat. Uten hemmer nærmer farten seg 60. Med en konkurrerende hemmer stiger den saktere, men mot samme grense. Med en allosterisk hemmer flater den ut mot 30" }); };
const hinne = (x0, x1, y) => seri(Math.floor((x1 - x0) / 16), i => { const x = x0 + 8 + i * 16; return strek(`M${x - 2.5} ${y + 4}v14M${x + 2.5} ${y + 4}v14M${x - 2.5} ${y + 22}v14M${x + 2.5} ${y + 22}v14`, "#c9a24a", 1.6) + C(x, y, 6, "#f0cf86", 1.3, "#a8853a") + C(x, y + 40, 6, "#f0cf86", 1.3, "#a8853a"); });
const proton = (x, y) => C(x, y, 9.5, "#f7c9d2", 1.6, "#b0405e") + TX(x, y + 5, "H⁺", { s: 11.5, f: "#7d1f3c", v: 700 });
const kjedefig = () => { const y = 118, kompl = (x, b, f, t) => R(x - b / 2, y - 14, b, 70, f, 16, 2.2) + TX(x, y + 26, t, { s: 17, f: "#fff" }); let u = R(0, 0, 640, y + 20, "#fbe9ea", 0, 0) + R(0, y + 20, 640, 134, "#fdf3e2", 0, 0) + hinne(0, 640, y);
  u += kompl(96, 66, "#4c74b8", "1") + kompl(218, 54, "#5c9a62", "2") + kompl(330, 66, "#8a5aa6", "3") + strek(`M96 ${y + 10}C140 ${y - 4} 176 ${y - 4} 218 ${y + 8}S290 ${y - 4} 330 ${y + 8}`, "#ffd34d", 3.6, 'stroke-dasharray="3 7"');
  u += [96, 218, 330].map(x => pil(x + 22, y + 74, x + 22, y - 34, "#b0405e", 2.6)).join("") + [[40, 40], [92, 62], [138, 34], [186, 58], [238, 36], [290, 62], [344, 40], [396, 62], [450, 38], [566, 40], [610, 66], [520, 26]].map(([a, b]) => proton(a, b)).join("");
  u += P(`M480 ${y - 12}h44v54h-44z`, "#e4a63a", 2.2) + E(502, y + 82, 50, 32, "#f2c25c", 2.2) + strek(`M502 ${y + 40}v14`, "#b07c1e", 9) + TX(502, y + 88, "ATP-syntase", { s: 14.5 }) + pil(502, y - 38, 502, y + 34, "#b0405e", 3);
  u += TX(60, y + 106, "NADH", { s: 17, a: "middle", f: "#5a3b96" }) + pil(62, y + 90, 82, y + 60, "#5a3b96", 2.4) + TX(356, y + 106, "O₂ blir til H₂O", { s: 17, f: BLA }) + pil(334, y + 60, 344, y + 90, BLA, 2.4) + TX(596, y + 74, "ADP", { s: 16 }) + pil(576, y + 70, 554, y + 75, S, 2.2) + pil(550, y + 98, 576, y + 107, S, 2.4) + TX(600, y + 114, "ATP", { s: 18, f: "#a65b00" });
  u += TX(8, 18, "mellomrommet: mange H⁺", { s: 17, a: "start" }) + TX(8, y + 146, "matriks: få H⁺", { s: 17, a: "start" }); return fig(640, y + 154, u, "Den indre membranen i mitokondriet. Tre proteinkomplekser sender elektroner videre og pumper hydrogenioner opp i mellomrommet. Til høyre strømmer ionene ned igjen gjennom ATP-syntase, som lager ATP. Oksygen tar imot elektronene og blir til vann", 620); };
const atpsoyle = () => { const X = v => 170 + v * 14, rad = (y, n, l) => { let x = 0; return TX(160, y + 28, n, { s: 18, a: "end" }) + l.map(([v, f, t]) => { const u = R(X(x), y, v * 14, 42, f, 0, 1.8) + (t ? TX(X(x + v / 2), y + 27, t, { s: 16 }) : ""); x += v; return u; }).join("") + TX(X(x) + 8, y + 28, tall(x), { s: 19, a: "start" }); }; return fig(640, 176, rad(10, "med oksygen", [[2, "#fdf0c8", "2"], [2, "#dcead4", "2"], [28, "#f3c08e", "elektrontransportkjeden: ca. 28"]]) + rad(66, "gjæring", [[2, "#fdf0c8", "2"]]) + R(170, 130, 18, 18, "#fdf0c8", 0, 1.6) + TX(194, 145, "glykolyse", { s: 17, a: "start", v: 500 }) + R(300, 130, 18, 18, "#dcead4", 0, 1.6) + TX(324, 145, "krebssyklus", { s: 17, a: "start", v: 500 }) + TX(170, 172, "ATP per glukose, omtrentlige tall", { s: 17, a: "start", v: 500 }), "Stolper for ATP per glukose. Med oksygen omtrent 32: to fra glykolysen, to fra krebssyklusen og omtrent 28 fra elektrontransportkjeden. Med gjæring bare 2", 600); };
const syrebad = () => { const beger = (x, f, t, tt, ut) => P(`M${x - 58} 60V176q0 14 14 14h88q14 0 14 -14V60`, "#fff", 2.4) + P(`M${x - 56} 90V176q0 12 12 12h88q12 0 12 -12V90Z`, f, 0) + [[-26, 120], [14, 112], [-6, 150], [30, 154], [-36, 160]].map(([a, b]) => E(x + a, b, 15, 9, ut, 1.8, "#2f6b3c")).join("") + TX(x, 214, t, { s: 18 }) + TX(x, 38, tt, { s: 18, v: 500 }); return fig(640, 250, beger(110, "#f6d5cc", "pH 4", "1. mørke, surt bad", "#8fc48f") + pil(180, 130, 250, 130) + beger(320, "#d5e6f6", "pH 8", "2. mørke, basisk bad", "#6fae78") + pil(390, 130, 460, 130) + R(476, 92, 150, 76, "#fdf0c8", 10, 2.2) + TX(551, 126, "ATP", { s: 24 }) + TX(551, 152, "uten lys", { s: 17, v: 500 }) + TX(320, 242, "Inne i tylakoidene er det fortsatt surt når de flyttes til bad 2.", { s: 17, v: 500 }), "To begre med tylakoider i mørket. Først ligger de i et surt bad med pH 4, så flyttes de til et basisk bad med pH 8. Da lages det ATP uten lys", 600); };
const engelmann = () => { const far = ["#5b2a9d", "#3a46c8", "#2b7fd0", "#2aa39a", "#3fae49", "#9cc23a", "#f0d63a", "#f0a22e", "#e2622b", "#c62f2b"], r = terning(12), w = 58, tett = [7, 16, 13, 6, 2, 2, 3, 6, 15, 9]; let u = far.map((f, i) => R(30 + i * w, 120, w, 74, f, 0, 0, S, 'opacity=".55"')).join("") + R(30, 142, 580, 30, "#7cbf72", 13, 2.2, "#2f6b3c") + seri(9, i => strek(`M${30 + (i + 1) * w} 142v30`, "#2f6b3c", 1.6)); tett.forEach((n, i) => { u += seri(n * 2, j => { const y = j % 2 ? 136 - r() * 20 : 178 + r() * 20; return E(30 + i * w + 5 + r() * 48, y, 4.6, 2.4, "#262b30", 0, S, `transform="rotate(${rd(r() * 180)} ${rd(30 + i * w + 5 + 24)} ${rd(y)})"`); }); }); return fig(640, 250, u + TX(30, 90, "bakterier som søker oksygen", { s: 17, a: "start" }) + pil(120, 96, 118, 116, S, 2) + TX(320, 24, "lys fra et prisme faller på en trådalge", { s: 18 }) + TX(30, 224, "400 nm", { s: 16, a: "start", v: 500 }) + TX(320, 224, "bølgelengde", { s: 17, v: 500 }) + TX(610, 224, "700 nm", { s: 16, a: "end", v: 500 }), "En trådalge ligger langs et spektrum fra fiolett til rødt. Bakterier har samlet seg tett i det blå og det røde lyset, og det er nesten ingen i det grønne", 600); };
const kromato = () => { const ark = (x, t, fl) => R(x, 40, 170, 170, "#fbf7ea", 2, 2) + C(x + 146, 190, 3, S, 0) + fl.map(([a, b, r, f, n]) => E(x + a, 40 + b, r * 1.25, r, f, 0, S, 'opacity=".75"') + TX(x + a, 40 + b + r + 15, n, { s: 14.5, v: 500 })).join("") + TX(x + 85, 28, t, { s: 18 }); return fig(640, 220, ark(8, "etter 5 sekunder", [[98, 96, 19, "#3b3f45", "PGA"], [120, 44, 5, "#8d949b", "sukker-P"]]) + ark(234, "etter 30 sekunder", [[100, 104, 13, "#3b3f45", "PGA"], [122, 50, 13, "#5d646b", "sukker-P"], [46, 60, 7, "#8d949b", "aminosyrer"]]) + ark(460, "etter 5 minutter", [[104, 106, 9, "#5d646b", "PGA"], [126, 52, 13, "#4b5158", "sukker-P"], [50, 44, 12, "#5d646b", "aminosyrer"], [44, 104, 11, "#5d646b", "sukrose"]]), "Tre papirark med flekker. Etter fem sekunder er nesten alt i én flekk merket PGA. Etter tretti sekunder er det også flekker for sukkerfosfat og litt aminosyrer. Etter fem minutter er det mange flekker", 620); };
const solny = I => 30 * I / (300 + I) - 3, skyny = I => 8 * I / (50 + I) - .5;
const lyskurver = () => { const l = f => Array.from({ length: 49 }, (_, i) => [i * 25, f(i * 25)]); return diagram({ x: [0, 1200, 200], y: [-5, 25, 5], xn: "lysstyrke (µmol fotoner per m² per s)", yn: "netto opptak av CO₂ (µmol per m² per s)", b: 540, h: 340, L: 46, serier: [{ p: l(solny), f: ORANSJE, punkt: false, navn: "solblad", sted: [900, 21] }, { p: l(skyny), f: GRONN, punkt: false, navn: "skyggeblad", sted: [900, 8.4] }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(0)}H${X(1200)}`, S, 2), alt: "To kurver for netto fotosyntese mot lys. Skyggebladet begynner like under null, krysser null ved omtrent 3 og flater ut rundt 7. Solbladet begynner på minus 3, krysser null ved omtrent 33 og stiger til over 20" }); };
const speilfig = () => { const b = (x, f, t, l) => R(x, 30, 268, 178, f, 12, 2.2) + TX(x + 134, 56, t, { s: 19 }) + l.map((v, i) => TX(x + 14, 88 + i * 28, v, { s: 17, a: "start", v: 500 })).join(""); return fig(640, 292, b(8, "#e3f0dc", "fotosyntese", ["elektroner fra vann", "løftes av lys", "samles i NADPH", "O₂ slippes ut"]) + b(364, "#fbe6d3", "celleånding", ["elektroner fra sukker", "faller mot oksygen", "fraktes av NADH", "O₂ tas opp"]) + pil(280, 96, 360, 96, "#a65b00", 3.4) + TX(320, 82, "sukker, O₂", { s: 15 }) + pil(360, 158, 280, 158, BLA, 3.4) + TX(320, 184, "CO₂, H₂O", { s: 15 }) + R(170, 226, 300, 56, "#fdf0c8", 12, 2.2) + TX(320, 250, "begge: H⁺ bak en membran", { s: 17 }) + TX(320, 272, "driver ATP-syntase", { s: 17 }), "Fotosyntesen og celleåndingen side om side. Fotosyntesen gir sukker og oksygen, celleåndingen gir karbondioksid og vann tilbake. Begge bruker hydrogenioner bak en membran til å drive ATP-syntase", 620); };
const oksygenvann = () => diagram({ x: [0, 25, 5], y: [6, 15, 1], xn: "vanntemperatur (°C)", yn: "oksygen i mettet ferskvann (mg/L)", b: 480, h: 290, L: 46, serier: [{ p: [[0, 14.6], [5, 12.8], [10, 11.3], [15, 10.1], [20, 9.1], [25, 8.3]], f: BLA }], alt: "Graf som faller fra 14,6 milligram oksygen per liter ved 0 grader til 11,3 ved 10 grader og 8,3 ved 25 grader" });
BOKER["biologi-2"].mer = [...(BOKER["biologi-2"].mer || []), () => [

/* ==================== 2 ENERGI I CELLENE ==================== */
{ navn: "Energi i cellene", f: laksebatteri(),
  laer: ["forklare hvordan enzymer får reaksjoner til å gå, og hvordan cellen styrer dem", "måle enzymfart og forklare hva temperatur, pH, substrat og hemmere gjør", "følge karbon og elektroner gjennom celleåndingen og føre regnskap over ATP", "forklare lysreaksjonene og Calvinsyklusen, og hvordan vi vet hva som skjer der", "vurdere hvilken faktor som begrenser fotosyntese og celleånding"],
  inn: [
    `En laks som svømmer opp i elva om våren, har spist sitt siste måltid. Den skal hoppe i fosser, slåss, grave grop i grusen og lage flere tusen egg. Alt dette skal den klare på det den har med seg, og det kan gå et halvt år eller mer før den gyter.

Forskere ved elva Imsa i Rogaland målte hvor mye det koster. Når laksen var ferdig med å gyte, hadde både hanner og hunner brukt omtrent 51 % av energien de kom med. Men de brukte den ulikt. Hunnene la mye i eggene: En femdel av vekten deres var rogn. Hannenes melke veide bare 4 %. De tapte til gjengjeld mest fra resten av kroppen.

På skjellet kan man se det. Kanten blir slitt og ujevn, for fisken henter mineraler fra sine egne skjell når den ikke spiser. En laks som overlever og drar ut igjen, bærer merket i skjellet resten av livet.

Hvor lå energien? Hvordan får cellen den ut, i passe små porsjoner? Og hvor kom den fra i utgangspunktet? Det er spørsmålene i dette kapitlet.`
  ],
  del: [
  { navn: "Enzymer", ferd: ["bi2-enzymer"], antall: [2, 1, 1, 1, 1], inn: [
    `Fett brenner godt. Likevel tar det ikke fyr i laksen, og heller ikke i deg. En klump fett kan ligge i en skål i ukevis uten at oksygenet i lufta gjør noe særlig med den. I en muskelcelle er den borte på minutter, ved kroppstemperatur.

Forskjellen er **enzymer**: proteiner som får kjemiske reaksjoner til å gå mye raskere, uten at de selv blir brukt opp. Lenge trodde mange at slike reaksjoner krevde *levende* celler. I 1897 malte Eduard Buchner gjær med sand til cellene var knust, presset ut saften og blandet den med sukker. Blandingen begynte å gjære. Det trengtes ingen levende celle, bare stoffene fra den.`,
    { f: F.bilde("enzym", { navn: true, anim: false }), t: "Substratet passer i det aktive setet. Når produktene slippes, er enzymet klart for neste." },
    `### Grepet i det aktive setet

Stoffet enzymet virker på, heter **substrat**. Det legger seg i **det aktive setet**, en grop der form og ladning passer. Enzymet er ikke stivt som en lås. Når substratet kommer inn, former enzymet seg tettere rundt det. Det kalles **indusert tilpasning**, og det er i dette grepet jobben gjøres: Bindinger strekkes, og to stoffer som skal reagere, holdes akkurat riktig mot hverandre.

### Toppen må senkes

Reaksjoner som frigjør energi, går likevel ikke av seg selv med det samme. Først må bindinger strekkes og brytes. Energien som trengs for å komme i gang, heter **aktiveringsenergi**. Enzymet lager en vei med lavere topp. Da er det mange flere molekyler som har nok energi til å komme over.`,
    { f: energitopp(), t: "Enzymet senker toppen. Forskjellen mellom start og slutt er den samme." },
    { feil: "Mange skriver at enzymer gir reaksjonen energi.", rett: "Enzymet senker aktiveringsenergien. Det endrer ikke hvor mye energi som frigjøres, og det kan ikke få en reaksjon til å gå oppover i energi av seg selv. Slike reaksjoner må kobles til noe annet som gir energi, som oftest ATP." },
    `### Bygge opp og bryte ned

Alle reaksjonene i cellen kalles **metabolismen**, eller stoffskiftet. **Katabole** reaksjoner bryter ned og frigjør energi. **Anabole** reaksjoner bygger opp og krever energi. Laksen gjør begge deler samtidig: Den bryter ned fett og muskler, og bygger rogn av det.

Bindeleddet er **ATP**. Når den ytterste fosfatgruppen spaltes av, frigjøres en passe stor porsjon energi, og ATP blir til ADP. Celleåndingen setter fosfatgruppen på igjen.`,
    { f: F.bilde("atp", { navn: true, anim: false }), side: true, t: "ATP lades og utlades hele tiden." },
    `Noen enzymer trenger hjelpere. En **kofaktor** er et ion eller et molekyl som må være på plass, for eksempel jern eller sink. Er hjelperen et organisk molekyl, kalles den **koenzym**. To av dem får du bruk for snart: NAD⁺, som lages av vitamin B₃, og FAD, som lages av vitamin B₂. Det er en av grunnene til at vi må ha vitaminer i maten, og til at vi trenger så lite av dem. De blir brukt om igjen.

### Bremsene

Et enzym uten brems ville vært farlig. Stoffer som senker farten, kalles **hemmere**. En **konkurrerende hemmer** ligner substratet og tar plassen i det aktive setet. En **allosterisk hemmer** fester seg et annet sted, og da endrer hele enzymet form, så setet ikke lenger passer.`,
    { f: F.bilde("enzymhemming", { navn: true, anim: false }), t: "To måter å bremse et enzym på." },
    { regel: "Mange stoffer lages i flere trinn: A → B → C → D, med ett enzym for hvert trinn. Når det er nok av D, fester D seg til det *første* enzymet og bremser det. Dette er **negativ tilbakekobling**.\n\nDa stopper hele rekken med en gang, og cellen kaster ikke bort råstoff på halvferdige stoffer. Brukes D opp, slipper det taket, og enzymet starter igjen.", navn: "Sluttproduktet styrer" },
    { eks: "En bakterie lager aminosyren isoleucin i fem trinn. Får den isoleucin i maten, slutter den å lage det selv i løpet av sekunder. Forklar hvordan, og hvorfor det er en fordel.", navn: "Mønstersvar: forklar en regulering", los: ["**Start med hva som er endret:** Det er mye isoleucin i cellen.", "**Hva gjør det?** Isoleucin fester seg til det første enzymet i rekken, på et annet sted enn det aktive setet. Det er en allosterisk hemmer.", "**Virkningen:** Enzymet endrer form, substratet passer dårligere, og farten går ned.", "**Hvorfor det første?** Da hoper det seg ikke opp halvferdige stoffer.", "**Fordelen:** Bakterien sparer råstoff og ATP, som den kan bruke til vekst.", "**Hvorfor går det så fort?** Ingen proteiner må lages eller brytes ned. Enzymet finnes alt og bytter bare form."] },
    { tenk: "Et enzym får både A og B til å bli C. Kan det samme enzymet få C til å bli A og B igjen?", svar: "Ja. Toppen er like mye lavere fra begge sider, så enzymet gjør reaksjonen raskere begge veier. Hvilken vei det går, avhenger av hvor mye det er av stoffene, og av energien. Enzymet bestemmer farten, ikke retningen." }
  ], oppg: [
    { grad: 1, sp: "Sett riktig ord til hver forklaring: substrat, aktivt sete, produkt, aktiveringsenergi.\na) gropen der reaksjonen skjer\nb) stoffet enzymet virker på\nc) det som må til for at reaksjonen kommer i gang\nd) det som slippes ut etterpå", svar: "a) aktivt sete\nb) substrat\nc) aktiveringsenergi\nd) produkt" },
    { grad: 2, sp: "Er prosessen katabol eller anabol?\na) laksen lager rogn av aminosyrer og fett\nb) fett brytes ned til CO₂ og vann\nc) stivelse spaltes til glukose\nd) DNA kopieres", svar: "a) anabol\nb) katabol\nc) katabol\nd) anabol" },
    { grad: 3, sp: "Laktase spalter laktose, men ikke sukrose, selv om begge er sukkerarter med to ringer. Forklar hvorfor, og hva det betyr for hvor mange enzymer en celle trenger.", svar: "Det aktive setet har en form og en ladning som passer til laktose. Sukrose er satt sammen av andre deler med en annen binding, og legger seg ikke riktig i setet.\nDerfor trenger cellen ulike enzymer til ulike stoffer, og en celle har flere tusen slag. Fordelen er at hver reaksjon kan styres for seg." },
    { grad: 4, sp: "Penicillin ligner på et stoff bakterien bruker når den bygger celleveggen, og binder seg i det aktive setet til enzymet som setter veggen sammen. Penicillin slipper ikke taket igjen. Er det en konkurrerende hemmer? Drøft, og forklar hvorfor det ikke skader cellene våre.", svar: "Det ligner en konkurrerende hemmer, for det tar plassen i det aktive setet og ligner substratet. Men en vanlig konkurrerende hemmer kommer og går, så mye substrat kan presse den ut. Penicillin sitter fast, og da hjelper det ikke med mer substrat. Hvert enzym som er truffet, er ute av spill. Det kalles irreversibel hemming.\nCellene våre har ikke cellevegg og har ikke dette enzymet. Derfor kan stoffet ramme bakterier og ikke oss." },
    { grad: 5, sp: "«Hvis vi bare spiste nok enzymer, ville stoffskiftet gå fortere og vi ville få mer energi.» Reklamen for et kosttilskudd sier noe slikt. Finn minst tre feil, og forklar hver av dem.", svar: "1. Enzymer er proteiner. De blir fordøyd i magesekken og tynntarmen til aminosyrer, som alle andre proteiner, og kommer ikke hele inn i cellene.\n2. Enzymer gir ikke energi. De senker aktiveringsenergien. Energien kommer fra maten.\n3. Farten styres. Har cellen nok ATP, bremses enzymene ved tilbakekobling, uansett hvor mange det er.\n4. Et enzym virker bare på sitt substrat, så «enzymer» i sin alminnelighet kan ikke øke stoffskiftet.\nEt unntak som kan nevnes: Laktase i tablettform virker, men den gjør jobben i tarmen, ikke i cellene." }
  ] },

  { navn: "Enzymfart", ferd: ["bi2-enzymfart"], antall: [2, 1, 1, 1, 1], inn: [
    `Aila, Mathias og Noor legger potetbiter i hydrogenperoksid, H₂O₂. Det begynner å bruse. Potetceller har enzymet **katalase**, som spalter det giftige stoffet til vann og oksygen:

$$2\\,H_2O_2 \\rightarrow 2\\,H_2O + O_2$$

Alle celler som bruker oksygen, lager litt hydrogenperoksid som avfall. Katalase er et av de raskeste enzymene som finnes. Ett enkelt enzym kan spalte flere millioner molekyler i sekundet.

Brusen kan måles. Gruppen samler gassen i en målesylinder og leser av etter 30 sekunder, tre ganger for hver temperatur.`,
    { tab: [["Temperatur (°C)", "Oksygen på 30 s (mL)", "Snitt ± s (mL)"], ["5", "6 · 7 · 8", "7 ± 1"], ["15", "11 · 12 · 13", "12 ± 1"], ["25", "19 · 20 · 21", "20 ± 1"], ["35", "26 · 27 · 28", "27 ± 1"], ["45", "14 · 17 · 20", "17 ± 3"], ["60", "0 · 1 · 2", "1 ± 1"]], t: "Målingene er laget for boka." },
    { f: katalase(), t: "Katalase fra potet. Strekene viser ett standardavvik." },
    `### Temperatur: to krefter mot hverandre

Fra 5 til 35 grader stiger farten. Molekylene beveger seg raskere, treffer oftere og har mer energi når de treffer. Som regel øker farten omtrent til det dobbelte for hver tiende grad. Tallet kalles **Q₁₀**. For potetbitene er det $\\frac{12}{7} \\approx 1{,}7$ mellom 5 og 15 grader.

Så snur det. De svake bindingene som holder proteinet i form, begynner å ryke, og det aktive setet mister fasongen. Enzymet er **denaturert**. Legg merke til at spredningen er størst ved 45 grader. Der skjer det fort: Den som brukte ti sekunder mer på å gjøre klart, fikk et annet svar.

Kulde er noe helt annet. Et kaldt enzym er helt, men tregt. Et kokt enzym er ødelagt, og blir ikke bra igjen når det kjøles.

Hvor toppen ligger, avhenger av arten. Laksen har samme temperatur som vannet. Enzymer hos fisk som lever kaldt, er mykere bygd. De skifter lettere form og virker derfor godt ved få grader, men de tåler også mindre varme.`,
    { regel: "**Startfart:** Mål helt i begynnelsen, før substratet begynner å ta slutt.\n\n$$\\text{fart} = \\frac{\\text{mengde produkt}}{\\text{tid}}$$\n\n**Q₁₀:** fart ved $T + 10$ delt på fart ved $T$.", navn: "Å måle farten" },
    `### pH: riktig ladning

Aminosyrene i det aktive setet har ladninger som holder substratet fast. Endres pH, endres ladningene. Litt feil pH gir dårligere grep, og svært feil pH gjør at hele proteinet folder seg ut. Pepsin i magesekken virker best rundt pH 2, trypsin i tynntarmen rundt pH 8. Hvert av dem slutter å virke i den andres miljø.

### Substrat: setene fylles

Holder du alt annet likt og øker mengden substrat, stiger farten først bratt. Så flater den ut. Da er alle de aktive setene opptatt hele tiden, og enzymet er **mettet**. Den høyeste farten kalles **Vmaks**. Vil du ha mer fart enn det, må du ha mer enzym.`,
    { f: mmfig(), t: "Farten mot mengden substrat. Hemmerne kjennes igjen på formen til kurven." },
    `Kurven følger en enkel formel, som Leonor Michaelis og Maud Menten satte opp i 1913:

$$v = \\frac{V_{maks} \\cdot [S]}{K_m + [S]}$$

Her er $[S]$ konsentrasjonen av substratet, og $K_m$ er den konsentrasjonen som gir *halv* Vmaks. Lav $K_m$ betyr at enzymet griper godt om substratet selv når det er lite av det. I figuren er $K_m = 4$ mmol/L uten hemmer.`,
    { eks: "Et enzym har $V_{maks} = 60$ µmol per minutt og $K_m = 4$ mmol/L. Regn ut farten ved 4, 16 og 32 mmol/L substrat. Hvorfor blir den ikke fordoblet fra 16 til 32?", navn: "Farten når setene fylles", los: ["**4 mmol/L:** $v = \\frac{60 \\cdot 4}{4 + 4} = 30$. Det er halvparten av Vmaks, slik $K_m$ skal gi.", "**16 mmol/L:** $v = \\frac{60 \\cdot 16}{4 + 16} = \\frac{960}{20} = 48$.", "**32 mmol/L:** $v = \\frac{60 \\cdot 32}{4 + 32} = \\frac{1920}{36} \\approx 53$.", "**Hvorfor ikke dobbelt?** Ved 16 mmol/L er $\\frac{48}{60} = 80\\,\\%$ av setene opptatt. Det er bare 20 % igjen å fylle, uansett hvor mye substrat du har i."] },
    { tab: [["", "Konkurrerende hemmer", "Allosterisk hemmer"], ["Hvor?", "i det aktive setet", "et annet sted"], ["Vmaks", "den samme", "lavere"], ["Halv Vmaks nås ved", "mer substrat enn før", "omtrent like mye som før"], ["Hjelper det med mer substrat?", "ja, det vinner plassen", "nei"]], t: "Slik skiller du de to på en kurve. Den allosteriske er her den enkleste typen." },
    { gjor: "**Mål katalase selv.** Problemstilling: Hvordan påvirker pH farten til katalase?\n\n1. Kutt 15 like store terninger av rå potet, 1 cm på hver side.\n2. Legg tre terninger i hver av fem bufferløsninger, for eksempel pH 4, 5, 7, 9 og 10, i ti minutter.\n3. Ha hver terning i 10 mL hydrogenperoksid (3 %) og mål gassen eller høyden på skummet etter 30 sekunder.\n4. Regn ut snitt og standardavvik, og tegn en kurve med feilfelt.\n\n**Sikkerhet:** Bruk vernebriller og hansker. Hydrogenperoksid etser øyne og kan bleke hud og klær. Får du det i øyet, skyll med lunkent vann med en gang, og ring Giftinformasjonen på 22 59 13 00.", navn: "Forsøk" },
    { feil: "«Enzymene døde da vannet ble for varmt.»", rett: "Enzymer er molekyler og har aldri levd. De mistet formen. Skriv *denaturert*, og forklar hva som skjedde med det aktive setet." }
  ], oppg: [
    { grad: 1, sp: "Hvorfor blir et eple som er skåret opp, brunt saktere når det gjøres slik?\na) Det legges i kjøleskapet.\nb) Det dryppes sitronsaft på det.\nc) Det dyppes først i kokende vann.", svar: "a) Enzymet er tregt i kulde, for molekylene treffer hverandre sjeldnere.\nb) Syren endrer ladningene i det aktive setet, så enzymet virker dårlig.\nc) Enzymet er denaturert og virker ikke, heller ikke når eplet er blitt kaldt." },
    { grad: 2, sp: "Bruk tabellen for katalase. Regn ut farten i mL per sekund ved 15 og 25 grader. Hva er Q₁₀ mellom de to?", svar: "15 °C: $\\frac{12}{30} = 0{,}40$ mL/s. 25 °C: $\\frac{20}{30} \\approx 0{,}67$ mL/s.\n$Q_{10} = \\frac{20}{12} \\approx 1{,}7$." },
    { grad: 3, sp: "Et enzym har $V_{maks} = 90$ µmol per minutt og $K_m = 5$ mmol/L.\na) Hva er farten ved 5 mmol/L?\nb) Hva er farten ved 40 mmol/L?\nc) Hvor mye substrat trengs for å nå 75 µmol per minutt?", svar: "a) 45 µmol per minutt (halv Vmaks)\nb) $\\frac{90 \\cdot 40}{45} = 80$ µmol per minutt\nc) $75(5 + S) = 90S$ gir $375 = 15S$ og $S = 25$ mmol/L" },
    { grad: 4, sp: "Metanol (tresprit) er giftig fordi enzymet alkoholdehydrogenase gjør det om til metansyre via metanal. På sykehus er etanol blitt brukt som motgift. Forklar hvorfor det virker, og hvorfor dosen må holdes oppe i mange timer. Hvilken linje i figuren med hemmere ligner dette på?", svar: "Etanol passer i det samme aktive setet. Det virker som en konkurrerende hemmer: Når setene er opptatt av etanol, omdannes metanol saktere, og kroppen rekker å skille det ut uendret.\nEtanolen brytes ned underveis. Blir det lite av den, vinner metanolen plassen igjen. Derfor må nivået holdes oppe til metanolen er ute.\nDet ligner den oransje linjen: samme Vmaks, men det trengs mer substrat for å nå samme fart. I dag brukes også en egen medisin (fomepizol) som blokkerer det samme enzymet." },
    { grad: 5, sp: "Noor finner at katalase fra potet er raskest ved 35 grader. Mathias sier: «Da må poteten helst vokse ved 35 grader.» Potet trives best rundt 15–20 grader. Drøft hvorfor et enzym kan ha sitt optimum et annet sted enn planten, og hva målingen på 30 sekunder ikke fanger opp.", svar: "Optimum for ett enzym over 30 sekunder er ikke det samme som optimum for hele planten over en sesong.\nPlanten har tusenvis av enzymer med ulike optimum, og noen tåler mindre. Celleåndingen øker mye med varmen, så planten taper mer sukker. Den mister også mer vann og må lukke spalteåpningene.\nMålingen er kort. Ved 35 grader kan enzymet begynne å ødelegges sakte. Hadde de målt etter én time, kunne toppen ligget lavere. «Optimum» avhenger altså av hvor lenge man måler.\nEt godt svar foreslår å prøve det: La potetbitene stå ved 25, 30 og 35 grader i en time før målingen." }
  ] },
  { navn: "Celleåndingen", ferd: ["bi2-celleaanding"], antall: [2, 1, 1, 1, 1], inn: [
    `Kroppen din lager omtrent sin egen vekt i ATP hver dag, men har bare 50–100 gram om gangen. Hvert molekyl lades altså hundrevis av ganger i døgnet, og oftere hos laksen i fossen.

Ladingen skjer i **celleåndingen**. Med glukose som drivstoff ser hele regnestykket slik ut:

$$C_6H_{12}O_6 + 6\\,O_2 \\rightarrow 6\\,CO_2 + 6\\,H_2O$$

Et bål som brenner sukker, har den samme likningen, men slipper alt løs på en gang som varme. Cellen tar energien ut i mange små trinn og fanger en del av den.

### Elektroner på flyttefot

Elektronene i glukose har mye energi. Når de ender hos oksygenet, har de lite. Forskjellen lever vi av. Elektronene fraktes av to koenzymer: **NAD⁺** blir til **NADH** når det tar imot elektroner, og **FAD** blir til **FADH₂**. De er som drosjer, fulle bort fra sukkeret og tomme tilbake.`,
    { f: F.bilde("celleaanding", { navn: true, anim: false }), t: "Hele celleåndingen. Glykolysen skjer utenfor mitokondriet, resten inne i det." },
    `### 1. Glykolysen

I cytosolen, utenfor mitokondriet, deles glukose med seks karbonatomer i to **pyruvat** med tre. Det koster 2 ATP å komme i gang og gir 4 tilbake, altså 2 netto, og 2 NADH. Oksygen trengs ikke. Nesten alt som lever, gjør dette på samme måte, og det tyder på at det er svært gammelt.

### 2. Inn i mitokondriet

I **matriks**, det innerste rommet, mister hvert pyruvat ett karbonatom som CO₂. De to som er igjen, festes til koenzym A og kalles **acetyl-CoA**. Også fett og aminosyrer kommer inn i hovedveien omtrent her.

### 3. Krebssyklusen

Acetyl-CoA (2 C) settes sammen med et stoff med fire karbonatomer. Det blir seks. På veien rundt fjernes to av dem som CO₂, elektronene lastes over på NAD⁺ og FAD, og stoffet med fire karbonatomer er klart igjen. Syklusen går to ganger per glukose. Nå er alt karbonet borte. CO₂-en du puster ut, er maten din.`,
    { f: F.bilde("mitokondrie", { navn: true, anim: false }), t: "Den indre membranen er foldet. Mer membran gir plass til flere transportkjeder." },
    { tab: [["Trinn", "CO₂", "ATP", "NADH", "FADH₂"], ["Glykolysen", "0", "2", "2", "0"], ["Pyruvat til acetyl-CoA", "2", "0", "2", "0"], ["Krebssyklusen", "4", "2", "6", "2"], ["**Sum**", "**6**", "**4**", "**10**", "**2**"]], t: "Regnskapet for ett glukosemolekyl. Bare 4 ATP så langt. Resten av energien sitter i de 12 drosjene." },
    `### 4. Transportkjeden og kjemiosmosen

I den indre membranen står en rekke proteiner, **elektrontransportkjeden**. NADH og FADH₂ leverer elektronene der, og de går fra protein til protein mot stadig lavere energi. Energien brukes til å pumpe hydrogenioner, H⁺, ut i mellomrommet. Der blir det trangt om dem, omtrent som vann bak en demning.

Den viktigste veien tilbake går gjennom **ATP-syntase**, et protein som dreier rundt som en turbin når ionene strømmer gjennom, og setter fosfat på ADP. Å bruke en slik demning av ioner til å lage ATP kalles **kjemiosmose**. Helt til slutt tar oksygenet imot elektronene og blir til vann.`,
    { f: kjedefig(), t: "Den indre membranen. Kompleksene pumper H⁺ opp, og ATP-syntase slipper dem ned igjen. (FADH₂ leverer til et eget kompleks og gir litt mindre.)" },
    { regel: "Regn omtrent 2,5 ATP per NADH og 1,5 ATP per FADH₂.\n\n$$10 \\cdot 2{,}5 + 2 \\cdot 1{,}5 = 28$$\n\nSammen med de 4 fra før blir det **30–32 ATP per glukose**. Tallene er anslag. De to NADH fra glykolysen må levere elektronene sine gjennom den indre membranen og gir ofte bare 1,5 hver. Litt av ionene lekker også. Eldre bøker skriver gjerne 36 eller 38.", navn: "ATP-regnskapet" },
    `### Hvordan vet vi at det er en demning?

Da den britiske biokjemikeren Peter Mitchell foreslo dette i 1961, var det få som trodde på ham. Alle lette etter et energirikt *stoff* mellom elektronene og ATP. Mitchell sa at det ikke fantes noe slikt stoff, bare en forskjell i konsentrasjon.

Fem år senere kom et av de fineste forsøkene i biokjemien, gjort av André Jagendorf og Ernest Uribe. De brukte tylakoider fra spinat, for kloroplaster lager ATP på samme måte. Alt skjedde i mørket. De la tylakoidene i et surt bad til det var surt også inni dem. Så flyttet de dem brått til et basisk bad med ADP og fosfat.`,
    { f: syrebad(), t: "Ikke noe lys, ingen elektroner i bevegelse. Bare en forskjell i pH." },
    `Det ble laget ATP. Uten lys, uten sukker og uten transportkjede. Bare forskjellen i H⁺ var nok. Mitchell fikk nobelprisen i kjemi i 1978.

### Når oksygenet mangler

Uten oksygen er det ingen til å ta imot elektronene. Kjeden stopper, NADH blir stående fullastet, og da stopper også glykolysen, for den trenger tom NAD⁺. Løsningen er **gjæring**: Pyruvat, eller et stoff laget av det, tar imot elektronene i stedet. Musklene lager **laktat**. Gjær lager **etanol og CO₂**. Gevinsten er bare 2 ATP per glukose, men det går fort.`,
    { f: atpsoyle(), t: "Gjæring gir under en tidel så mye ATP. Til gjengjeld virker den uten oksygen." },
    { eks: "Laksen i elva bruker mest fett. Sammenlign palmitinsyre, en vanlig fettsyre, med glukose. Fullstendig nedbrytning av palmitinsyre (256 g/mol) gir omtrent 106 ATP, og glukose (180 g/mol) omtrent 30. Hva gir mest ATP per gram?", navn: "Hvorfor laksen lagrer fett", los: ["**Per gram glukose:** $\\frac{30}{180} \\approx 0{,}17$ mol ATP.", "**Per gram fett:** $\\frac{106}{256} \\approx 0{,}41$ mol ATP.", "**Forholdet:** $\\frac{0{,}41}{0{,}17} \\approx 2{,}5$. Fettet gir omtrent to og en halv gang så mye per gram.", "**Hvorfor?** Karbonet i sukker har allerede oksygen festet til seg. Karbonet i fett har mest hydrogen, og gir fra seg flere elektroner.", "**Hva betyr det for laksen?** Den slipper å bære så mye. Sukker binder dessuten mye vann når det lagres. Men fett kan ikke brukes uten oksygen, så i den siste spurten opp fossen må musklene bruke sukker og gjæring."] },
    { feil: "Oksygenet vi puster inn, blir til CO₂ som vi puster ut.", rett: "Oksygenet blir til *vann*. Oksygenet i CO₂ kommer fra maten og fra vannet som er med i reaksjonene. Uten oksygen hoper elektronene seg opp i kjeden, og det er det som stopper alt." },
    { tenk: "Noen gifter gjør den indre membranen i mitokondriet lekk for H⁺. Oksygenforbruket går opp, men ATP-produksjonen går ned, og kroppen blir varm. Hvorfor?", svar: "Ionene slipper tilbake uten å gå gjennom ATP-syntase, så det lages mindre ATP. Demningen blir aldri full, så pumpene møter liten motstand og går for fullt. Elektronene strømmer fortere til oksygenet, og energien blir til varme i stedet for ATP. Brunt fett hos nyfødte og hos dyr i dvale gjør dette med vilje." }
  ], oppg: [
    { grad: 1, sp: "Hvor i cellen skjer det? Velg mellom cytosol, matriks og den indre membranen.\na) glykolysen\nb) krebssyklusen\nc) elektrontransportkjeden\nd) gjæring", svar: "a) cytosol\nb) matriks\nc) den indre membranen\nd) cytosol" },
    { grad: 2, sp: "Følg karbonet i ett glukosemolekyl. Hvor mange CO₂ blir dannet i hvert av disse trinnene?\na) glykolysen\nb) når to pyruvat blir til acetyl-CoA\nc) krebssyklusen", svar: "a) 0\nb) 2\nc) 4\nTil sammen 6, like mange som karbonatomene i glukose." },
    { grad: 3, sp: "Regn ut ATP fra elektronbærerne når 5 glukosemolekyler brytes ned med oksygen. Bruk 2,5 ATP per NADH og 1,5 per FADH₂. Hvor mye ATP blir det til sammen?", svar: "Per glukose: $10 \\cdot 2{,}5 + 2 \\cdot 1{,}5 = 28$. For fem: 140 ATP fra bærerne.\nI tillegg $5 \\cdot 4 = 20$ fra glykolysen og krebssyklusen. Til sammen omtrent 160 ATP." },
    { grad: 4, sp: "Forbrenning av ett mol glukose frigjør omtrent 2870 kJ. Å lage ett mol ATP krever omtrent 30,5 kJ. Hvor stor del av energien fanges i ATP, hvis cellen lager 30 ATP per glukose? Hva skjer med resten? Forklar hvorfor et laboratorietall som dette er et anslag.", svar: "$\\frac{30 \\cdot 30{,}5}{2870} \\approx 0{,}32$. Omtrent en tredel fanges, resten blir varme.\nDet er et anslag fordi antallet ATP varierer, og fordi 30,5 kJ gjelder faste standardforhold. I en levende celle er det mye mer ATP enn ADP, og da koster det mer å lage ett til. Den virkelige andelen er derfor trolig høyere." },
    { grad: 5, sp: "Du får et rør med mitokondrier, ADP, fosfat og næring. Du kan måle oksygenforbruket. Så tilsetter du ett av tre stoffer:\nA) hemmer det siste komplekset i kjeden\nB) stenger ATP-syntase\nC) gjør membranen lekk for H⁺\nForklar hva som skjer med oksygenforbruket og ATP-produksjonen i hvert tilfelle. Du får oppgitt at stoff B senker oksygenforbruket. Forklar hvorfor det støtter Mitchells idé.", svar: "A: Elektronene kommer ikke fram til oksygenet. Oksygenforbruket stopper, pumpingen stopper og ATP-produksjonen stopper.\nB: ATP-produksjonen stopper. Ionene slipper ikke tilbake, så forskjellen i H⁺ blir så stor at pumpene ikke klarer mer. Da bremses elektronene, og oksygenforbruket faller.\nC: Oksygenforbruket øker, men det lages lite ATP.\nDet støtter Mitchell fordi B bare rører ATP-syntase, og likevel bremses elektronene et helt annet sted. Det må finnes en forbindelse mellom dem, og den er forskjellen i H⁺. Tilsetter man B først og så C, øker oksygenforbruket igjen. Det passer også." }
  ] },

  { navn: "Fotosyntesen", ferd: ["bi2-fotosyntese"], antall: [2, 1, 1, 1, 1], inn: [
    `Laksen fikk fettet sitt fra sild, lodde og krill i havet. De fikk det fra raudåte og annet dyreplankton, og raudåta spiste alger. Hele rekken lever på lys.

På 1600-tallet plantet Jan Baptist van Helmont en pil i ei tønne med tørket, veid jord. Han vannet den i fem år. Treet hadde lagt på seg over 70 kilo. Jorda hadde bare mistet omtrent 60 gram. Han trodde at treet var laget av vann. Han hadde halvveis rett: Det er laget av vann og luft.

$$6\\,CO_2 + 6\\,H_2O \\rightarrow C_6H_{12}O_6 + 6\\,O_2$$`,
    { f: F.bilde("kloroplast", { navn: true, anim: false }), t: "Lysreaksjonene skjer i hinnen til tylakoidene, Calvinsyklusen i stroma rundt dem." },
    `### Hvilket lys?

Rundt 1880 la Theodor Engelmann en trådalge under mikroskopet og lot lyset gå gjennom et prisme, så algen fikk fiolett i den ene enden og rødt i den andre. Så slapp han til bakterier som svømmer mot oksygen. De samlet seg i to klynger.`,
    { f: engelmann(), t: "Bakteriene viser hvor det lages oksygen: mest i blått og rødt lys. (Skjematisk.)" },
    `Klorofyll fanger blått og rødt lys best. Det grønne kastes i større grad tilbake, og derfor ser bladene grønne ut. **Karotenoider** fanger noe av det klorofyllet går glipp av, og beskytter det mot for sterkt lys.

### Lysreaksjonene

Lys treffer **fotosystem II** og løfter et elektron til høy energi. Elektronet sendes videre, og hullet må fylles. Planten henter et nytt fra *vann*. Vannet spaltes: Elektronene går til klorofyllet, H⁺ blir igjen inne i tylakoiden, og **oksygenet** er til overs.

Elektronene går gjennom en transportkjede som pumper mer H⁺ inn. I **fotosystem I** får de et nytt løft av lys, og de ender hos NADP⁺, som blir til **NADPH**. H⁺ strømmer ut igjen gjennom ATP-syntase, og det lages **ATP**. Det er den samme demningen som i mitokondriet.`,
    { f: F.bilde("lysreaksjon", { navn: true, anim: false }), t: "Lysreaksjonene gir tre ting: ATP, NADPH og oksygen." },
    `Kommer oksygenet fra vannet eller fra CO₂? Begge har oksygenatomer. I 1941 brukte Samuel Ruben, Martin Kamen og medarbeidere en tung, stabil utgave av oksygen, ¹⁸O. Algene fikk vann der en del av oksygenet var tungt. Da ble gassen de slapp ut, også tung. Fikk de tungt oksygen i karbonatet i stedet, skjedde det ikke. Oksygenet du puster inn nå, var altså en gang en del av vann.

### Calvinsyklusen

I stroma bruker planten ATP og NADPH til å bygge sukker. Enzymet **rubisko** fester CO₂ til et stoff med fem karbonatomer, **RuBP**. Det blir seks, og stoffet deles straks i to **PGA** med tre. ATP og NADPH gjør PGA om til det energirike sukkeret **G3P**. Det meste av G3P går med til å lage nytt RuBP, så syklusen kan gå rundt.`,
    { f: F.bilde("calvin", { navn: true, anim: false }), t: "Calvinsyklusen for tre CO₂. Tell karbonatomene på hvert trinn." },
    { tab: [["", "For ett G3P", "For én glukose"], ["CO₂", "3", "6"], ["ATP", "9", "18"], ["NADPH", "6", "12"]], t: "Hva sukkeret koster. Ett G3P går ut for hver tredje CO₂." },
    { eks: "Vis at karbonregnskapet i Calvinsyklusen går opp når tre CO₂ går inn.", navn: "Tell karbonatomene", los: ["**Inn:** 3 CO₂ (3 C) og 3 RuBP ($3 \\cdot 5 = 15$ C). Til sammen 18 C.", "**Etter rubisko:** 6 PGA ($6 \\cdot 3 = 18$ C). Ingenting er blitt borte.", "**Etter ATP og NADPH:** 6 G3P (18 C). Energien er høyere, karbonet det samme.", "**Ut:** ett G3P (3 C) går til sukker.", "**Resten:** 5 G3P ($5 \\cdot 3 = 15$ C) blir til 3 RuBP ($3 \\cdot 5 = 15$ C). Ringen er sluttet, og 3 C inn ble 3 C ut."] },
    `### Slik ble rekkefølgen funnet

Hvordan finner man ut hva CO₂ blir til *først*, når alt skjer på sekunder? Melvin Calvin, Andrew Benson og medarbeidere i California gav grønnalger radioaktivt CO₂, merket med ¹⁴C. Etter noen få sekunder slapp de algene rett ned i kokende alkohol. Alle enzymene denaturerte, og kjemien frøs fast der den var. Stoffene ble trukket utover på papir og lagt mot en røntgenfilm. Det radioaktive gav flekker.`,
    { f: kromato(), t: "Jo kortere tid, desto færre flekker. «Sukker-P» er sukker med fosfat. (Skjematisk.)" },
    `Med lange tider var det flekker overalt. Kortet de ned tiden, forsvant flekkene en etter en, og etter fem sekunder var det nesten bare én igjen: PGA. Den måtte være først. Calvin fikk nobelprisen i kjemi i 1961. Benson, som hadde gjort mye av arbeidet, fikk ikke være med på den.

### Rubisko bommer

Rubisko er tregt og tar ofte feil. Omtrent hver fjerde gang ved 25 grader fester det oksygen i stedet for CO₂, og planten må bruke energi på å rydde opp. Det heter **fotorespirasjon**, og det er verst når det er varmt og tørt. **C₄-planter** som mais samler opp CO₂ i egne celler og leverer den tett inntil rubisko. **CAM-planter** som kaktus åpner spalteåpningene om natten, lagrer CO₂ og bruker den når det blir lyst. Begge sparer vann, og begge betaler med litt ekstra ATP.`,
    { feil: "Mange kaller Calvinsyklusen en «mørkereaksjon» og tror den går om natten.", rett: "Den bruker ikke lys *direkte*, men den bruker ATP og NADPH, og de tar slutt kort tid etter at lyset blir borte. Hos de fleste planter går den om dagen." },
    { f: speilfig(), t: "De to prosessene er nesten speilbilder. Demningen av H⁺ er felles." }
  ], oppg: [
    { grad: 1, sp: "Hører det til lysreaksjonene eller Calvinsyklusen?\na) vann spaltes\nb) CO₂ festes til RuBP\nc) NADPH lages\nd) ATP brukes\ne) oksygen slippes ut", svar: "a) lysreaksjonene\nb) Calvinsyklusen\nc) lysreaksjonene\nd) Calvinsyklusen\ne) lysreaksjonene" },
    { grad: 2, sp: "Hvor mange CO₂, ATP og NADPH trengs for å lage fire G3P? Hvor mange glukosemolekyler tilsvarer det?", svar: "$4 \\cdot 3 = 12$ CO₂, $4 \\cdot 9 = 36$ ATP og $4 \\cdot 6 = 24$ NADPH.\nDet trengs to G3P til én glukose, så det tilsvarer to glukosemolekyler." },
    { grad: 3, sp: "Sammenlign ATP-syntase i mitokondriet og i kloroplasten. Hvor samles H⁺ opp, hva slags energi pumper dem dit, og hva brukes ATP til?", svar: "Mitokondriet: H⁺ samles i mellomrommet utenfor den indre membranen. Energien kommer fra elektroner fra maten. ATP brukes til alt arbeid i cellen.\nKloroplasten: H⁺ samles inne i tylakoiden. Energien kommer fra lys. ATP brukes i Calvinsyklusen i stroma.\nFelles: en tett membran, en transportkjede som pumper, og ATP-syntase som slipper ionene tilbake." },
    { grad: 4, sp: "Calvins gruppe slår av lyset brått, mens algene fortsatt får CO₂. Mengden PGA øker, og mengden RuBP synker. I et annet forsøk er lyset på, men CO₂ stenges av. Da øker RuBP og PGA synker. Forklar begge resultatene.", svar: "Lyset av: ATP og NADPH tar slutt. Rubisko fester fortsatt CO₂ til RuBP og lager PGA, men PGA blir ikke gjort om til G3P. PGA hoper seg opp, og RuBP brukes uten å bli laget på nytt.\nCO₂ av: Rubisko har ingenting å feste. Det lages ikke ny PGA, mens den som finnes, brukes opp. ATP og NADPH er der, så det som er av G3P, blir til RuBP, og det hoper seg opp.\nForsøkene viser at PGA kommer rett etter RuBP og CO₂ i rekken." },
    { grad: 5, sp: "En venn sier: «Regnskogen er jordas lunger. Den lager oksygenet vi puster.» En voksen skog tar opp omtrent like mye oksygen som den slipper ut. Forklar hvordan det er mulig ut fra det du vet om fotosyntese og celleånding. Hva skulle til for at en skog gav et varig overskudd av oksygen? Hvorfor er regnskogen likevel viktig?", svar: "Trærne lager sukker og oksygen om dagen. Men trærne selv, og dyr, sopp og bakterier som bryter ned blader og døde trær, bruker det samme sukkeret i celleånding og tar opp oksygenet igjen. Når skogen ikke lenger vokser i masse, går det omtrent opp i opp.\nOverskudd får vi bare når karbonet *ikke* brytes ned: når skogen vokser, eller når dødt materiale begraves uten oksygen, som i myr og havbunn. Oksygenet i lufta er bygd opp slik over svært lang tid.\nRegnskogen er viktig fordi den lagrer mye karbon, styrer nedbør og har et stort artsmangfold. Hogges og brennes den, går karbonet ut som CO₂." }
  ] },
  { navn: "Flaskehalsen", ferd: ["bi2-faktorer"], antall: [2, 1, 1, 1, 1], inn: [
    `Skal du lage vafler av mel, melk og egg, og har ett egg, hjelper det ikke å kjøpe mer mel. Det du har minst av *i forhold til behovet*, bestemmer hvor mange vafler det blir. Slik er det også med fotosyntesen. Det kalles en **begrensende faktor**.

### Lys

Mål hvor mye CO₂ et blad tar opp når det får stadig mer lys. Først stiger kurven, for lyset er flaskehalsen. Så flater den ut. Bladet er **lysmettet**. Nå er det noe annet som begrenser, ofte CO₂ eller temperatur, og skal farten opp, må det økes.`,
    { f: lyskurver(), t: "Regnet ut for to tenkte blad. Skyggebladet er best til venstre, solbladet til høyre." },
    `Kurvene starter *under* null. I mørket har bladet bare celleånding og slipper ut CO₂. Der kurven krysser null, er fotosyntesen og celleåndingen like store. Det er **kompensasjonspunktet** for lys. Står planten lenge under det, sulter den.

Skyggeplanter som gjøkesyre har tynne blader og lav celleånding. De går med overskudd i lite lys, men blir fort mettet. Solplanter bruker mer på å holde seg i gang, men kan utnytte sterkt lys.`,
    { regel: "Det vi måler utenfor bladet i lys, er **netto** fotosyntese. Bladet bruker litt selv samtidig.\n\n**brutto = netto + celleånding**\n\nCelleåndingen måles i mørket. Husk at den går hele døgnet, mens fotosyntesen bare går når det er lyst.", navn: "Brutto og netto" },
    { eks: "Et blad tar opp 14 mg CO₂ i timen i lys. I mørket slipper det ut 2 mg i timen. Dagen er 16 timer. Hvor mye CO₂ har bladet tatt opp netto i løpet av døgnet? Hva blir det om natten er varm og celleåndingen dobles i de mørke timene?", navn: "Et døgn i et blad", los: ["**Brutto i lys:** $14 + 2 = 16$ mg i timen.", "**Netto om dagen:** $14 \\cdot 16 = 224$ mg.", "**Tap om natten:** $2 \\cdot 8 = 16$ mg.", "**Døgnet:** $224 - 16 = 208$ mg.", "**Varm natt:** Tapet blir $4 \\cdot 8 = 32$ mg, og overskuddet $224 - 32 = 192$ mg. Det er 8 % mindre, uten at noe skjedde om dagen."] },
    `### CO₂, vann og temperatur

**CO₂** er ofte flaskehalsen når det er lyst nok. I drivhus økes mengden for å få mer avling.

**Vann** virker på en omvei. Når det er tørt, lukker planten **spalteåpningene** for å spare vann. Da kommer det heller ikke inn CO₂. Fotosyntesen bremses lenge før det mangler vann til å spalte.

**Temperatur** virker på enzymene. Lysreaksjonene merker den lite, mens Calvinsyklusen og celleåndingen er styrt av enzymer. Celleåndingen øker mer enn fotosyntesen når det blir varmt, så overskuddet blir mindre på hete dager.`,
    { gjor: "**Tell bobler.** Legg en frisk kvist av en vannplante, for eksempel hornblad fra akvariebutikken, opp ned i et glass vann med en halv teskje natron i, som gir CO₂. Sett en lampe 10, 20, 30 og 40 cm fra glasset. Vent to minutter hver gang, og tell bobler fra snittflaten i ett minutt.\n\nLyset faller omtrent med kvadratet av avstanden: Dobbel avstand gir en firedel av lyset. Tegn bobler mot $\\frac{1}{\\text{avstand}^2}$. Bruk LED-lampe, eller sett et glass vann mellom lampen og planten, ellers endrer du temperaturen også. Eldre oppskrifter bruker vasspest. Det er en fremmed art som har gjort stor skade i norske vann, og den er forbudt å selge og sette ut. Kast alltid akvarieplanter i restavfallet, aldri i naturen.", navn: "Forsøk" },
    `### Celleåndingen har også flaskehalser

Celleåndingen øker med temperatur, aktivitet og vekst. Den kan måles i et **respirometer**: Man lar for eksempel spirende frø stå i et lukket rør, fanger opp CO₂-en og ser hvor mye gassen minker. Minskingen er oksygenet frøene har brukt.

For fisk i en varm elv kommer to ting samtidig. Stoffskiftet øker med temperaturen, så fisken trenger *mer* oksygen. Og varmt vann holder på *mindre*.`,
    { f: oksygenvann(), t: "Hvor mye oksygen ferskvann kan holde på når det er i likevekt med lufta." },
    `Fra 10 til 20 grader faller oksygenet fra 11,3 til 9,1 mg per liter, nesten en femdel. Samtidig kan behovet omtrent dobles. Det er derfor laks samler seg i kalde kulper i varme somrer, og det er en av grunnene til at trær langs elvebredden betyr noe.

Men laksen har et triks. Forskere lot laks svømme før og etter fire uker uten mat. Vekten gikk ned med 7,3 % ved 9 °C og 8,3 % ved 18 °C. Når den svømte sakte, brukte den etterpå 24 % *mindre* oksygen enn før ved 9 °C og 16 % mindre ved 18 °C. Toppfarten var den samme. Fisken hadde skrudd ned forbruket, men ikke mistet evnen til å svømme fort.`,
    { tenk: "Et drivhus har nok lys, nok vann og 20 grader. Eieren dobler lyset, og ingenting skjer. Hva bør hen prøve, og hvordan kan hen være sikker på at det var det som virket?", svar: "Trolig er CO₂ flaskehalsen. Hen bør øke CO₂ i en del av drivhuset og la resten stå som kontroll, med likt lys, vann og temperatur. Øker veksten bare der CO₂ er økt, er det svaret. Endres flere ting samtidig, vet hen ikke hva som virket." },
    { feil: "«Planter har fotosyntese om dagen og celleånding om natten.»", rett: "Planter har celleånding *hele* døgnet, i alle levende celler, også i røttene. Om dagen er fotosyntesen større, så det ser ut som om bare den foregår." }
  ], oppg: [
    { grad: 1, sp: "Hva er trolig den begrensende faktoren for fotosyntesen?\na) en blåveis i skogen i juli, under tette trær\nb) en potetplante på et vannet jorde midt på dagen i juni\nc) en potetplante på et uttørket jorde midt på dagen\nd) gress på plenen en solskinnsdag i mars, 2 °C", svar: "a) lys\nb) CO₂\nc) CO₂, fordi spalteåpningene er lukket av tørken\nd) temperatur" },
    { grad: 2, sp: "Les av figuren med solblad og skyggeblad. Hva er netto opptak for hvert av dem ved lysstyrke 0 og omtrent ved 400? Ved hvilken lysstyrke krysser kurvene hverandre?", svar: "Ved 0: solbladet −3, skyggebladet −0,5.\nVed 400: solbladet omtrent 14, skyggebladet omtrent 7.\nKurvene krysser rundt 110." },
    { grad: 3, sp: "En plante har brutto fotosyntese på 12 mg sukker i timen i 10 timer. Celleåndingen er 2 mg i timen hele døgnet. Hvor stort er overskuddet per døgn? Hvor mange timer med lys må planten minst ha for ikke å gå i minus?", svar: "$12 \\cdot 10 - 2 \\cdot 24 = 120 - 48 = 72$ mg.\nMinst: $12t = 48$ gir $t = 4$ timer." },
    { grad: 4, sp: "Mathias måler bobler fra hornblad ved 10, 20 og 40 cm og får 32, 8 og 2 bobler i minuttet. Passer det med at lyset er begrensende faktor i hele området? Regn. Noor får 32, 26 og 8. Hva tyder det på?", svar: "Lyset er proporsjonalt med $\\frac{1}{d^2}$. Fra 10 til 20 cm blir lyset en firedel, og fra 20 til 40 en firedel igjen. Mathias: 32 → 8 → 2 er en firedel hver gang, så fotosyntesen følger lyset. Lyset er begrensende.\nNoor: Fra 10 til 20 cm faller tallet bare til 26. Der er planten nær lysmetning, så noe annet, trolig CO₂, begrenser nærmest lampen. Fra 20 til 40 cm faller det til under en tredel, så der er lyset blitt den viktigste flaskehalsen." },
    { grad: 5, sp: "Sommeren blir to grader varmere, og CO₂ i lufta øker. Drøft hvordan det kan påvirke overskuddet hos en potetplante på Jæren og en laksunge i en liten bekk uten trær langs bredden. Skill mellom det du er ganske sikker på, og det som er usikkert.", svar: "Potetplanten: Mer CO₂ kan gi mer fotosyntese når lys og vann er til stede (ganske sikkert). Varmen øker celleåndingen, også om natten, og fordampingen. Blir det tørrere, lukkes spalteåpningene, og gevinsten forsvinner. På kjølige Jæren kan to grader likevel være en fordel. Summen er usikker og avhenger av nedbøren.\nLaksungen: Stoffskiftet øker, og vannet holder på mindre oksygen (sikkert). Er det nok mat og vannet fortsatt under omtrent 16–18 grader, kan den vokse fortere. Blir det varmere enn det, spiser den dårligere og går med underskudd. Uten trær varmes bekken mer. CO₂ i lufta betyr lite for den direkte.\nEt godt svar sier at den samme endringen kan være bra eller dårlig etter hva som er flaskehalsen fra før." }
  ] },

  { navn: "Test deg selv", km: "KM6285", inn: [
    `Her er oppgavene blandet. Spør deg selv i alle: Hvor er elektronene, og hvor er karbonet?

Møter du et ukjent stoff eller en graf du ikke har sett før, så begynn med å plassere det i cellen: cytosol, matriks, indre membran, tylakoid eller stroma. Da vet du hvilke stoffer som er i nærheten, og hva som stopper først når noe blir borte.`,
    { eks: "Et tett glass med en vannplante og en snegl står i vinduet i mange uker. Begge lever. Så settes glasset i et mørkt skap. Hva skjer, og i hvilken rekkefølge?", navn: "Slik tenker du når flere prosesser henger sammen", los: ["**Hva holder balansen i lyset?** Planten lager sukker og O₂. Sneglen og planten bruker det og gir CO₂ tilbake.", "**Hva stopper først i mørket?** Lysreaksjonene, med det samme. Så Calvinsyklusen, når ATP og NADPH er brukt opp.", "**Hva fortsetter?** Celleåndingen hos begge. O₂ synker, CO₂ stiger.", "**Hvem får det verst først?** Begge trenger O₂. Sneglen har høyere stoffskifte per gram, men planten er størst, og bakterier som bryter ned døde blader, bruker også oksygen.", "**Svar:** Oksygenet tar slutt før sukkeret. Glasset dør av kvelning, ikke av sult."] },
    { tab: [["", "Fotosyntese", "Celleånding"], ["Energien kommer fra", "lys", "elektroner i maten"], ["Elektronene kommer fra", "vann", "glukose, fett"], ["Bæreren", "NADPH", "NADH, FADH₂"], ["H⁺ samles", "inne i tylakoiden", "i mellomrommet"], ["Siste mottaker", "NADP⁺", "O₂"], ["Karbonet går", "fra CO₂ til sukker", "fra sukker til CO₂"]], t: "Likt og ulikt. Dekk til den ene kolonnen og prøv å huske den." },
    `### Skriv kjeden

På prøver taper mange poeng fordi de hopper over ledd. «Cyanid er giftig fordi det stopper celleåndingen» er sant, men forklarer ingenting. Skriv hele kjeden, med *derfor* og *fordi*:

- Cyanid fester seg til det siste komplekset i transportkjeden.
- Derfor kan ikke elektronene gå videre til oksygen.
- Derfor stopper pumpingen av H⁺, og forskjellen over membranen forsvinner.
- Derfor lager ikke ATP-syntase mer ATP, selv om det er nok oksygen i blodet.
- NADH blir stående fullastet, så krebssyklusen mangler NAD⁺ og stopper også.
- Celler som bruker mye ATP, som i hjertet og hjernen, svikter først.

Det er seks korte setninger, og hvert ledd følger av det forrige. Mangler ett, må leseren gjette. Prøv det samme med «tørke gir mindre avling» og «varmt vann er farlig for laks». Kontroller etterpå: Står det *hvor* i cellen det skjer? Står det hvilket stoff som blir borte, og hvilket som hoper seg opp?

### Regnskapet for en laks

Hvor lenge varer en nistepakke på 6 kilo? Si at laksen har 10 % fett og 20 % protein, som er vanlig når den kommer fra havet. Fett gir omtrent 37 kJ per gram og protein omtrent 17.

$$600 \\text{ g} \\cdot 37 + 1200 \\text{ g} \\cdot 17 = 42\\,600 \\text{ kJ}$$

Bruker den 51 %, er det nesten 22 000 kJ på vandring, slåssing og rogn. Det er like mye som det et menneske får i seg på omtrent to dager. Laksen lever av det i et halvt år.

Hvordan er det mulig? Den holder samme temperatur som vannet, og trenger ikke bruke energi på å holde varmen. Og den skrur ned stoffskiftet når maten er borte.

### Konvolutten: kanten av skjellet

En laks som har gytt og kommet seg ut igjen, har et **gytemerke** i skjellet: et ujevnt bånd der kanten ble tært bort, og nye ringer utenfor. Slik vet forskerne hvem som har gytt før. Knut Dahl regnet ut at bare omtrent én av tusen laks rakk å gyte tre ganger.

I Tana har forskere lest skjell fra laks som har gytt opptil fem ganger. De fant 120 ulike livsløp da de telte år i elva, år i havet og antall gytinger. Samme art, 120 måter å leve på.`,
    { tab: [["En art", "En stamme", "Et sted"], ["All laks har de samme enzymene og de samme mitokondriene.", "Tanalaksen har 120 ulike livsløp, andre bare noen få.", "En lang og stri elv krever en større nistepakke enn en kort."]], t: "Tre svar, etter kapittel 2." },
    `Hvorfor blir én laks i havet i ett år og en annen i fire? Begge har de samme enzymene. Forskjellen må ligge i oppskriftene, og de er neste kapittel.`
  ], oppg: [
    { grad: 1, sp: "Hvor blir det av disse atomene?\na) karbonet i sukkeret du spiser\nb) oksygenet du puster inn\nc) oksygenet i vannet planten tar opp", svar: "a) Det blir til CO₂ som du puster ut (hvis sukkeret forbrennes).\nb) Det blir til vann i mitokondriene.\nc) Det slippes ut som O₂." },
    { grad: 2, sp: "Bakegjær settes i lunkent sukkervann i to flasker. I den ene bobles det luft hele tiden. Den andre er lukket med en gjærlås. Hvilken flaske får mest etanol, og i hvilken blir det flest nye gjærceller? Forklar.", svar: "Mest etanol i flasken uten luft, for der må gjæren gjære.\nFlest nye celler i flasken med luft. Der gir hvert sukkermolekyl omtrent 30 ATP i stedet for 2, så det blir mye mer energi til å bygge celler. (Noen gjærsorter lager litt etanol også med luft når det er mye sukker.)" },
    { grad: 3, sp: "Forholdet mellom CO₂ ut og O₂ inn kalles respirasjonskvotienten, RQ. Regn ut RQ for glukose, og for palmitinsyre: $C_{16}H_{32}O_2 + 23\\,O_2$ → $16\\,CO_2 + 16\\,H_2O$. Si at en fastende laks har RQ på 0,75. Hva bruker den mest av?", svar: "Glukose: $\\frac{6}{6} = 1{,}0$. Palmitinsyre: $\\frac{16}{23} \\approx 0{,}70$.\n0,75 ligger nær fett. Laksen bruker mest fett, og litt protein eller karbohydrat i tillegg." },
    { grad: 4, sp: "Et enzym i laksens glykolyse hemmes av ATP og aktiveres når det er lite ATP igjen. Hemmeren fester seg utenfor det aktive setet. Hva slags hemming er dette, og hvorfor er det nyttig for en fisk som må få nista til å vare?", svar: "Allosterisk hemming, og negativ tilbakekobling, for ATP er sluttproduktet.\nNår fisken står stille i en kulp, er det mye ATP. Glykolysen bremses, og sukkeret spares. Når den hopper, brukes ATP opp, bremsen slipper, og farten øker på et øyeblikk. Drivstoffet brukes bare når det trengs." },
    { grad: 5, sp: "En kraftprodusent vil slippe mer vann fra bunnen av et magasin om sommeren. Vannet er kaldt. En fiskeforening er positiv: «Kaldt vann gir mer oksygen.» En forsker er skeptisk: «Smoltungene vokser dårligere.» Bruk det du kan om enzymer, celleånding og oksygen, og vis at begge kan ha rett. Hva må du vite for å avgjøre hva som er best for elva?", svar: "Fiskeforeningen: Kaldere vann holder på mer oksygen, og stoffskiftet går ned. For voksen laks som ikke spiser, varer energien lenger, og faren for kvelning på varme dager blir mindre.\nForskeren: Ungene skal vokse. Ved lav temperatur er enzymene trege, fordøyelsen går saktere, og det er færre insektlarver. Da blir smolten eldre eller mindre før den går ut, og små smolt klarer seg dårligere.\nMå vite: Hvor varmt blir vannet nå, og hvor varmt blir det etterpå? Er det 22 grader, kan nedkjøling redde fisk. Er det 14, gjør 8 grader mer skade enn gagn. Når på sommeren, og hvor mange dager? Man kan også slippe kaldt vann bare på de varmeste dagene, eller hente vann fra ulike dyp.\nEt godt svar ser at voksne og unger har ulik flaskehals." }
  ] }
  ],
  samf: F.bilde("celleaanding", { navn: ["glykolyse", "krebs", "kjede"], anim: false }),
  sam: [
    "Enzymer senker aktiveringsenergien. De gir ikke energi, brukes ikke opp, og passer til bestemte substrater.",
    "Farten øker med temperaturen (ofte det dobbelte per tiende grad) til enzymet denaturerer. Feil pH ødelegger ladningene i det aktive setet.",
    "Konkurrerende hemmer: samme Vmaks, men det trengs mer substrat. Allosterisk hemmer: lavere Vmaks. Sluttproduktet hemmer ofte det første enzymet.",
    "Celleånding: glykolyse, acetyl-CoA, krebssyklus og elektrontransport. Ett glukosemolekyl gir 6 CO₂, 10 NADH, 2 FADH₂ og omtrent 30–32 ATP.",
    "H⁺ pumpes over en membran og strømmer tilbake gjennom ATP-syntase. Oksygen tar imot elektronene og blir til vann. Gjæring gir bare 2 ATP.",
    "Lysreaksjonene spalter vann og lager ATP, NADPH og O₂. Calvinsyklusen bruker dem til å gjøre CO₂ om til sukker: 6 CO₂, 18 ATP og 12 NADPH per glukose.",
    "Den begrensende faktoren er det det er minst av i forhold til behovet. Brutto fotosyntese = netto + celleånding.",
    "Varmt vann gir fisk høyere stoffskifte og mindre oksygen på en gang."
  ] }
]];
}
