/* Musikk 6, kapittel 6: danser, skeive takter, stereotypier og musikkvideo. Rammen står øverst i musikk-6.js */
BOKER["musikk-6"].mer = [...(BOKER["musikk-6"].mer || []), () => { const { S, BL, R, C, P, E, G, TX, HA, strek, pil, fig, flate, seri, byste, gjeng, spor4, tegnR, TRINN, STED, O, sang, tommeruter } = BOKER["musikk-6"].v;

/* Fotsporene regnes ut av TRINN, så gulvkartet alltid er likt sporarket. Målt i skritt: x til siden, y framover */
const gaa = takter => { let v = [-.5, 0], h = [.5, 0]; return takter.map(l => { const fra = [v, h], ut = []; l.forEach((q, i) => { const V = q[0] === "V", r = q[1], p = V ? v : h, a = V ? h : v, sd = V ? -1 : 1; let n;
  if (r === "f") n = [p[0], a[1] + 1]; else if (r === "b") n = [p[0], a[1] - 1]; else if (r === "v") n = [p[0] - 1, p[1]]; else if (r === "h") n = [p[0] + 1, p[1]]; else if (r === "s") n = [a[0] + sd, a[1]]; else n = [p[0], p[1]];
  if (V) v = n; else h = n; ut.push({ f: q[0], r, p: n, nr: i + 1 }); }); return { fra, ut }; }); };
const saale = (x, y, V, f, t = "", w = 1.6) => G(x, y, 1, `<g${V ? "" : ' transform="scale(-1 1)"'}>` + P("M-9 -20C-13 -9 -10 0 -8 6C-7 10 6 10 6 6C7 -4 12 -12 7 -21C3 -28 -6 -27 -9 -20Z", f, w) + P("M-8 12C-9 24 6 24 6 12Z", f, w) + "</g>") + (t ? TX(x - (V ? 1 : -1), y - 4, t, { s: 14, f: "#fff" }) : "");
const FV = "#1c62b8", FH = "#c8372d";
const gulv = (del, alt) => { const l = gaa(TRINN[del]), B = 156, H = 236, sl = STED[del]; return fig(4 * B + 6, H + 6, l.map(({ fra, ut }, i) => { const x0 = 3 + i * B, cx = x0 + B / 2, sx = 34, yy = ut.concat(fra.map(p => ({ p }))).map(q => q.p[1]), ymid = (Math.min(...yy) + Math.max(...yy)) / 2, xx = ut.concat(fra.map(p => ({ p }))).map(q => q.p[0]), xmid = (Math.min(...xx) + Math.max(...xx)) / 2, px = p => cx + (p[0] - xmid) * sx, py = p => 144 - (p[1] - ymid) * 47;
  const plass = {}; ut.forEach(q => { const k = q.f + q.p; (plass[k] = plass[k] || { ...q, n: [] }).n.push(q.nr); });
  return R(x0, 3, B - 6, H, "#f3e2c4", 6, 1.8, "#9a7a4c") + seri(5, k => strek(`M${x0 + 1} ${46 + k * 40}h${B - 8}`, "#dcc39a", 1)) + TX(cx - 3, 24, "Takt " + (i + 1), { s: 16 }) + fra.map((p, k) => plass[(k ? "H" : "V") + p] ? "" : saale(px(p), py(p), !k, "#fff8ea", "", 1.2)).join("") + Object.values(plass).map(q => saale(px(q.p), py(q.p), q.f === "V", q.f === "V" ? FV : FH, q.n.join("·"))).join("")
    + (ut.some(q => q.r === "r") ? strek(`M${cx + 48} 128A50 46 0 1 0 ${cx + 44} 172`, S, 2.4) + P(`M${cx + 52} 164l-14 12l0 -18Z`, S) : ""); }).join(""), alt, 640); };

const TINTAL = () => fig(330, 330, C(165, 165, 122, "none", 2.4, "#b8bfcc") + seri(16, i => { const v = i / 8 * Math.PI - Math.PI / 2, x = 165 + 122 * Math.cos(v), y = 165 + 122 * Math.sin(v), k = [0, 4, 12].includes(i), w = i === 8; return C(x, y, 19, k ? "#e9682d" : w ? "#fff" : "#dfe5f0", w ? 3.4 : 1.6, w ? "#1c62b8" : S) + TX(x, y + 6, i + 1, { s: 17, f: k ? "#fff" : S }); }) + TX(165, 92, "klapp", { s: 16, f: "#b8430f" }) + TX(234, 170, "klapp", { s: 16, f: "#b8430f" }) + TX(96, 170, "klapp", { s: 16, f: "#b8430f" }) + TX(165, 250, "vink", { s: 16, f: "#1c62b8" }) + TX(165, 170, "tintal", { s: 22, v: 800 }), "En ring med 16 slag. Klapp på 1, 5 og 13, vink på 9.", 330);
const skeiv = () => fig(620, 150, [[[2, 2, 2, 2], "8/8 (vanlig 4/4)", 0], [[2, 2, 3], "7/8", 50], [[2, 2, 2, 3], "9/8", 100]].map(([g, n, y]) => { let x = 130; return TX(118, y + 29, n, { s: 15, a: "end" }) + g.map(k => { const b = k * 50 - 6, s = R(x, y + 6, b, 36, k === 3 ? "#e9682d" : "#cfe0f4", 6, 1.8) + seri(k, i => C(x + 22 + i * 50, y + 24, i ? 4 : 9, S)) ; x += k * 50; return s; }).join(""); }).join(""), "Tre takter: 2+2+2+2, 2+2+3 og 2+2+2+3 åttedeler", 640);
const skjerm = () => fig(620, 220, flate(0, 0, 620, 220, ["#efe7f4", "#d8cbe2"], 10) + R(0, 180, 620, 40, "#b08a63") + E(120, 100, 26, 30, "#4b5368", 2.4) + P("M70 200C72 150 92 134 120 134C148 134 168 150 170 200Z", "#4b5368", 2.4) + strek("M96 152L196 126", "#d8a63a", 7) + P("M194 112L222 100V148L194 136Z", "#d8a63a", 2.2) + TX(120, 109, "?", { s: 30, f: "#fff" })
  + R(268, 22, 20, 176, "#6b4a7e", 3, 2.4) + R(288, 22, 74, 176, "#8a65a0", 3, 2.4) + strek("M312 22V198M338 22V198", "#6b4a7e", 2) + ["#c9472f", "#2f6b3f"].map((f, i) => { const x = 440 + i * 100; return P(`M${x - 40} 200C${x - 38} 160 ${x - 22} 142 ${x} 142C${x + 22} 142 ${x + 38} 160 ${x + 40} 200Z`, f, 2.4) + E(x, 104, 23, 27, i ? "#8a5a3c" : "#f3cfae", 2.2) + strek(`M${x - 11} 102h7M${x + 4} 102h7`, S, 2.4) + strek(`M${x - 6} 116q6 5 12 0`, S, 2) + P(`M${x - 24} 100C${x - 26} 66 ${x + 26} 66 ${x + 24} 100C${x + 12} 84 ${x - 12} 84 ${x - 24} 100Z`, i ? "#1c1513" : "#b9b3ad", 2); }).join("") + R(396, 176, 190, 22, "#7a5a3c", 3, 2), "En musiker med trompet på den ene siden av en skjerm. To i juryen sitter på den andre siden og hører bare lyden.", 620);
const UTS = { totalbilde: [-250, -120, 610, 343], helfigur: [-90, -4, 290, 163], halvnært: [2, 18, 106, 60], nærbilde: [30, 24, 50, 28] };
const utsnitt = (k, p) => { const a = F.danser(p, { alt: "Danser" }), i = a.indexOf(">", a.indexOf("<svg")), inni = a.slice(i + 1, a.lastIndexOf("</svg>")).replace(/<rect x="2" y="2"[^>]*>/, ""), v = UTS[k]; return fig(200, 114, R(0, 0, 200, 114, "#1d1b26", 8) + `<svg x="8" y="8" width="184" height="98" viewBox="${v.join(" ")}" preserveAspectRatio="xMidYMid slice"><rect x="-400" y="-300" width="1000" height="800" fill="#dfe9f8"/><rect x="-400" y="126" width="1000" height="300" fill="#c9a27a"/><rect x="-190" y="-40" width="70" height="166" fill="#93a6c4"/><rect x="190" y="-70" width="90" height="196" fill="#7f92b3"/>${inni}</svg>`, "Filmbilde: " + k, 200); };
const storyboard = n => fig(620, 200, seri(n, i => { const b = 620 / n - 8, x = 4 + i * (b + 8); return R(x, 4, b, 96, "#fff", 4, 2.2) + TX(x + 8, 120, "Bilde " + (i + 1), { s: 15, a: "start" }) + strek(`M${x} 146h${b}M${x} 170h${b}M${x} 194h${b}`, "#8b91a0", 1.2); }), "Tomt storyboard med " + n + " ruter", 640);
return [
/* ================= 6 ================= */
{ navn: "Gulvet i gymsalen", laer: ["danse grunntrinnene i swing, salsa og cha-cha-cha", "klappe skeive takter og kjenne igjen musikk fra flere deler av verden", "avsløre stereotypier i musikk og dans", "undersøke og lage en musikkvideo"],
  inn: [
    `– Dere får låne låta, sier Toni i telefonen. – Selvfølgelig får dere det. Jeg trodde den lå på søppelfyllinga.

Eskil har satt på høyttaler. Fem hoder henger over bordet.

– Er spor 4 en ... begynner Teo.

– *Nei*, sier Hedda. – Ikke si det! Vi vil finne det ut selv.

Toni ler lenge. – Da skal jeg tie stille. Men jeg kan komme innom om et par uker. Og Eskil? Har dere gymsal?`
  ],
  del: [
  { navn: "Swing og latin", ferd: ["mu6-danser"], km: "KM13721", antall: [1, 1, 2, 2, 1], inn: [
    `Onsdag 18. november er det kroppsøving, og klassen skal lære swing. Eskil har skrevet ut et kart over føttene.

### Fra Harlem til gymsalen

Swing er både en musikk og en hel familie av danser. Den første av de store var **lindy hop**. Den ble skapt av svarte ungdommer i bydelen Harlem i New York på slutten av 1920-årene. Det mest berømte gulvet var Savoy Ballroom. Der danset svarte og hvite sammen, noe som var uvanlig på den tida. En av de beste var **Frankie Manning**, som fant på nye kast og triks og fortsatt underviste da han var over nitti.

I den mest kjente figuren, **swingout**, strekker paret seg fra hverandre og kommer sammen igjen, som en strikk.

### Grunntrinnet

Det vanligste grunntrinnet i Norge er på seks tellinger: *side, side, bak, på plass*. De to første er rolige, og de to siste er raske.`,
    { f: F.dansetrinn("swing", { rolle: "forer" }), stor: true, t: "Grunntrinnet for føreren. V er venstre fot, og H er høyre fot. Tallene viser rekkefølgen." },
    { f: F.dansetrinn("swing", { rolle: "folger" }), stor: true, t: "Følgeren begynner med høyre fot og speiler føreren." },
    `Hedda har arket i hånda. Hun ser på det. Så ser hun på gulvet, og så på arket igjen.

– Kan alle være helt stille litt, sier hun.`,
    { f: spor4(), stor: true, t: "Spor 4 en gang til." },
    { tenk: "Sammenlign kartet for swing med spor 4. Hva tror du bokstavene, pilene, prikken og rundingen betyr? Legg et ark over resten av siden, og prøv teorien din mot lista i kapittel 4 før du leser videre.", svar: "V og H er venstre og høyre *fot*. Pilene viser hvilken vei foten skal, prikken betyr samle føttene, og rundingen betyr snurr. Spor 4 er en dans. Det forklarer at bokstavene alltid bytter (vi går på annenhver fot), at merkene følger basstromma, og at det trengs et tomt gulv.", linjer: 3 },
    `– Det er *føtter*, sier Hedda.

Det blir veldig stille. Så begynner alle å snakke samtidig.

– Venstre, høyre, venstre, høyre!

– Derfor bytter det hver gang!

– Fire på *gulvet*! roper Idris. – Det er jo ikke basstromma. Eller, det er det *også*.

De henter maskeringsteip. Eskil leser, og de andre limer. Etter tjue minutter ligger hele spor 4 på gulvet, ett merke for hvert skritt.`,
    { f: gulv("vers", "Verset som fotspor på et gulv. Takt 1 går framover, takt 2 bakover, takt 3 til venstre og takt 4 til høyre."), stor: true, t: "Verset. Blå er venstre fot, rød er høyre. De lyse sålene viser hvor du står når takten begynner. Tallene er rekkefølgen." },
    { f: gulv("refreng", "Refrenget som fotspor. Takt 1 tre skritt fram, takt 2 tre bakover, takt 3 ut, ut, inn, inn, takt 4 snurr."), stor: true, t: "Refrenget. I takt 4 tar du fire steg på stedet mens du snurrer én gang rundt." },
    { gjor: "1. Legg gulvet med teip, eller tegn det med kritt ute. Du trenger omtrent fire ganger fire meter.\n2. Gå verset uten musikk. Tell «*én* – tre-*og*»: Du trår på 1, på 3 og midt mellom 3 og 4.\n3. Gå refrenget: ett steg på hvert slag.\n4. Én spiller basstromma fra spor 1. Hvert steg skal lande på et slag.\n5. Vers to ganger, refreng to ganger. Alltid tilbake der du begynte.", navn: "Dans «Fire på gulvet»" },
    `Trinnene er laget til denne boka. Du kan gjerne bytte dem ut med dine egne. Skriv dem med V, H, piler, prikk og runding, så kan alle danse dem.

### Salsa

Salsa har røtter i **son** fra Cuba og tok form blant cubanske og puertoricanske musikere i New York. Navnet betyr saus. Musikerne retter seg etter **claven**, fem slag som går i ring gjennom hele låta.`,
    { f: F.trommer({ claves: "x..x..x...x.x..." }, { spill: true, bpm: 176, puls: 2 }), t: "Son-clave 3–2. Hver rute er en åttedel, og raden er to takter: tre slag i den første og to i den andre." },
    { f: F.dansetrinn("salsa", { rolle: "forer" }), stor: true, t: "Grunntrinnet i salsa: fram, på plass, samle, pause. Bak, på plass, samle, pause. Tell 1, 2, 3 – 5, 6, 7." },
    `### Cha-cha-cha

Cha-cha-cha kommer også fra Cuba, fra 1950-årene. Navnet er lyden av tre raske steg over gulvet. Tell *to, tre, fire-og-én*.`,
    { f: F.dansetrinn("chacha", { rolle: "forer" }), stor: true, t: "To rolige steg og tre raske." },
    `### Fører og følger

I pardans er det én som **fører** og én som **følger**. Føreren foreslår en retning. Følgeren svarer og legger til sitt. Begge er like viktige, og hvem som helst kan ha begge roller. Spør først: «Vil du danse?» Svaret kan være ja, og det kan være nei takk. Takk for dansen uansett hvordan det gikk.`,
    ...sang("springpols", { t: "En norsk dans i tretakt. I mange bygder er de tre slagene ikke like lange.", gjor: "1. Klapp tretakten: tungt på 1, lettere på 2 og 3.\n2. Gå rundt i rommet, tre steg i takten, med svikt i knærne: *ned*-opp-opp.\n3. To og to: Hold hverandre i hendene, og gå rundt hverandre i takt 9–16.\n4. Sammenlign med swing. Hvor kjennes tyngden i kroppen?" })
  ], oppg: [
    O(1, "Hvor kommer dansene fra? a) lindy hop b) cha-cha-cha c) springpols", "", "a) Harlem i New York b) Cuba c) Norge"),
    O(2, "Skriv med ord hva danseren gjør: V↑ H↑ V●", "", "Venstre fot fram, høyre fot fram, og så settes venstre fot ved siden av høyre."),
    O(3, "Hvor mange steg er det i ett refreng på åtte takter i «Fire på gulvet»?", "", "Fire steg i hver takt, og 4 · 8 = 32 steg."),
    O(4, "Et grunntrinn i swing er 6 slag. En takt er 4 slag. Etter hvor mange grunntrinn og hvor mange takter begynner trinnet på 1 igjen?", "", "Etter 12 slag: to grunntrinn og tre takter."),
    O(5, "Lag din egen dans på fire takter til en låt du liker. Skriv trinnene med V, H, piler, prikk og runding under slagene, og la en annen danse dem uten hjelp fra deg.", fig(620, 176, seri(4, k => TX(152 + k * 132, 18, k + 1, { s: 17 })) + seri(4, j => TX(76, 48 + j * 38, "takt " + (j + 1), { s: 16, a: "end" }) + seri(4, k => R(88 + k * 132, 26 + j * 38, 128, 34, "#fff", 4, 1.4, "#8b91a0"))), "Fire takter med fire tomme ruter i hver", 620), "Svarene varierer. Sjekk at venstre og høyre bytter, og at danseren havner et fornuftig sted. Endre det som ble misforstått.", { bred: true })
  ] },
  { navn: "Skeive takter og nye skalaer", ferd: ["mu6-verden"], km: "KM13721", antall: [1, 2, 2, 1, 1], inn: [
    `Etterpå klarer ingen å stå stille. Selv Milan teller skritt i gangen.

– Hva om låta hadde *sju* slag i takten? sier han. – Da hadde man jo gått seg vill.

Det er det mange som ikke gjør.

### Slag som ikke er like lange

I en **skeiv takt** er noen slag lengre enn andre. Mye dansemusikk fra Balkan og Tyrkia er slik. 7/8 kan være 2 + 2 + 3: *kort, kort, lang*. 9/8 kan være 2 + 2 + 2 + 3: *kort, kort, kort, lang*. For dem som har danset til den siden de var små, er den ikke skeiv i det hele tatt.`,
    { f: skeiv(), stor: true, t: "De store prikkene er stegene. Den oransje gruppa er det lange slaget." },
    { eks: "Du hører noen klappe: **tung**, lett, lett, **tung**, lett, **tung**, lett, og så om igjen. Hvilken takt er det?", los: ["Hver tunge begynner en ny gruppe. Sett en strek foran dem: tung lett lett | tung lett | tung lett.", "Tell i hver gruppe: 3, 2, 2.", "3 + 2 + 2 = 7. Det er 7/8, men det lange slaget kommer først: *lang, kort, kort*.", "Figuren over har 2 + 2 + 3. Begge er 7/8, men de kjennes ulike å danse til."] },
    { gjor: "1. Tramp på den første i hver gruppe, og klapp de andre: **1**-2, **1**-2, **1**-2-3.\n2. Si noe med riktig rytme i stedet for å telle: «*ep*-le, *pæ*-re, *an*-a-nas».\n3. Gå det: to korte skritt og ett langt.\n4. Bytt til 9/8 ved å legge til en «eple» til.", navn: "Eple, pære, ananas" },
    `### India: tala og raga

I klassisk indisk musikk er **tala** en rytme som går i ring. *Tintal* har 16 slag. Publikum og musikere klapper på 1, 5 og 13, og vinker med hånda på 9. Det første slaget heter **sam**, og der møtes alle igjen. Den tomme delen fra slag 9 heter **khali**.`,
    { f: TINTAL(), t: "Tintal. Tell rundt, klapp på de oransje, og vink på 9." },
    { f: F.bilde("verden_india", { navn: true }), stor: true, t: "Sitar og tabla." },
    `En **raga** er mer enn en skala. Den er et sett av toner, bestemte vendinger og en stemning, og ofte hører den til en tid på døgnet. Sitarspilleren improviserer lenge over den. Under ligger **tanpuraen** med noen få toner som aldri slutter.

### Midtøsten: maqam

I arabisk musikk heter tonesystemet **maqam**. *Hijaz* har et lite steg, så et stort sprang, og så et lite steg igjen. Noen maqamer har også toner som ligger *mellom* tangentene på pianoet. Det går fint på **oud**, som ikke har bånd på halsen.`,
    { f: F.noter("D4 Eb4 F#4 G4 | A4:2 G4 F#4 | Eb4 D4:3", { takt: "4/4", b: 560, maks: 600, navn: true }), t: "De første tonene i hijaz fra D. Mellom Ess og Fiss er det tre halve trinn." },
    { f: F.bilde("verden_midtosten", { navn: true }), t: "Oud og darbuka." },
    `### Én tone som ligger

En tone som klinger hele tida under melodien, heter **bordun**. Den finnes i sekkepiper fra mange land, i hardingfela, der understrengene klinger med, og i tanpuraen. Tre tradisjoner, samme gode idé.

### Afrobeat og afrobeats

**Fela Kuti** fra Nigeria laget **afrobeat** omkring 1970: lange låter med jazz, funk, yorubarytmer og politiske tekster. **Afrobeats**, med s, er nyere popmusikk fra blant annet Nigeria og Ghana, og den fyller dansegulv over hele verden. Musikk fra andre land er altså ikke noe gammelt fra et museum. Den er på spillelistene nå.

### Flamenco

Flamenco vokste fram i Andalucía i Sør-Spania. **Romfolk** har vært viktigst av alle i historien om den. Sang, gitar, palmas og dans hører sammen, og mye av den går i en ring på tolv slag.`,
    ...sang("arirang", { t: "Sangen er pentaton og går i tre store slag. Det finnes tusenvis av utgaver av den, i både Sør- og Nord-Korea.", deler: [[1, 8], [9, 16]], gjor: "1. Gyng i tre store slag, som et tre i vind.\n2. Øv på uttalen, én linje om gangen: *arirang, arirang, arari-jo / arirang gogæro nåmåganda / narul bårigo gasinun nimun / sjimnido måtgaså balbjångnanda*.\n3. Noen spiller en trommerytme: dypt på slag 1, lyst mellom slagene.\n4. Teksten handler om å bli forlatt. Hvordan synger du den da?" }),
    ...sang("nkosi_sikelel", { t: "Enoch Sontonga laget sangen i 1897. Under apartheid sang folk den i kampen for frihet. I dag er den første del av nasjonalsangen.", deler: [[1, 5], [6, 10]], gjor: "1. Les uttalen sammen: *Nkåsi sikelel iAfrika / malupakanjisv upåndå lvajå / jizva imitandazå jetu / Nkåsi sikelela / tina lusapå lvajå*. Språket er xhosa.\n2. Stå stille mens dere synger, slik man gjør til en nasjonalsang.\n3. Syng i to grupper: Den ene holder tonen D som en bordun på «å».\n4. Finn ut hvor mange språk hele nasjonalsangen til Sør-Afrika har." }),
    { snakk: "«Eksotisk» sier hvor langt borte noe er fra den som snakker. Hva kan du si i stedet om musikk du ikke kjenner? Prøv: navnet på stilen, hvor den er fra, hvem som spiller, og hva du hører." }
  ], oppg: [
    O(1, "Hvor hører det hjemme? a) raga b) flamenco c) afrobeat d) «Arirang»", "", "a) India b) Sør-Spania c) Nigeria d) Korea"),
    O(2, "Hvor mange åttedeler er det i takten? a) 2 + 2 + 3 b) 3 + 2 + 2 + 3 c) 2 + 3", "", "a) 7 b) 10 c) 5"),
    O(3, "Lag en regle på norsk som passer til 2 + 2 + 2 + 3. Skriv den, og sett strek under de tunge stavelsene.", "", "For eksempel: «*Sok*-ker, *stø*-vel, *vot*-ter, *reg*-ne-tøy».", { linjer: 2 }),
    O(4, "Hvilke to toner i hijaz fra D (D, Ess, Fiss, G, A) har størst avstand til nabotonen? Hvor mange halve trinn er det?", "", "Ess og Fiss. Det er tre halve trinn: E, F, Fiss."),
    O(5, "Velg musikk fra et land du vet lite om. Finn navnet på stilen, ett instrument, en artist som lever nå, og hva folk bruker musikken til. Skriv fem setninger uten ordet «eksotisk».", "", "Svarene varierer. Sjekk at det handler om noen bestemte og ikke om «alle» i landet, og at du har skrevet hvor du fant opplysningene.", { linjer: 5 })
  ] },
  { navn: "Hvem spiller tromme?", ferd: ["mu6-stereotypier"], km: "KM13727", antall: [1, 1, 2, 1, 1], inn: [
    `Onsdag 2. desember. Toni kommer i dag. Klassen har laget en velkomstplakat. Teo har tegnet bandet slik han ser det for seg: tre gutter med hockeysveis og instrumenter, og foran dem en jente som danser.

Det banker på døra. Utenfor står en dame i arbeidsklær med refleks. Bak henne, midt i skolegården, står en hjullaster.

– Hei, sier hun. – Det er jeg som er Toni.

Hun ser på plakaten. Hun ser lenge på den.

– Hvem av dem er meg? spør hun.`,
    { tenk: "Tenk etter før du leser videre: Hvem av Toni, Kim, Lo og J. trodde du var gutter, og hvem trodde du var jenter? Bla tilbake. Står det han eller hun om dem noe sted?", svar: "Nei. Det står ingen steder i kapittel 1 til 5. Har du sett for deg noe, har du fylt det ut selv. Det gjør alle.", linjer: 2 },
    `Teo blir rød helt ut i ørene.

– Ta det med ro, sier Toni. – Kim ble også alltid tatt for å være en gutt på papiret. Hun spiller bass i danseband ennå. Lo er mannen som spilte tangenter. Og danseren, det var Jarle.

– *Jarle?* sier Alma.

– Han var best av oss, sier Toni. – Det var han som skrev ned stegene. Kan jeg få se det gulvet?

### Hva er en stereotypi?

En **stereotypi** er et forenklet bilde av en hel gruppe, som om alle i den var like. *Gutter danser ikke. Trommeslagere er menn. Harpe er for jenter.* Ingen har bestemt at du skal tro det. Du har bare sett det samme mange nok ganger.

Hjernen fyller hull med det den har sett mest. Det er ikke det samme som å være slem. Men det får følger når vi ikke legger merke til det: Noen får spørsmålet «Vil du prøve?», og andre får det aldri.

### Tre slags setninger`,
    { tab: [["Slag", "Eksempel", "Slik kjenner du den"], ["Faktum", "Toni spilte trommer i 1987.", "Kan sjekkes."], ["Mening", "Jeg liker best rolig sang.", "Handler om én persons smak."], ["Stereotypi", "Jenter liker best rolig sang.", "Sier at alle i en gruppe er like."]], t: "Ordene *alle*, *aldri* og *alltid* er gode spor." },
    { feil: "«Jenter er så flinke til å synge» er bare hyggelig sagt.", rett: "Også en snill stereotypi kan stenge. Gutten i koret og jenta bak trommene hører at de er unntaket." },
    `### Følger i virkeligheten

I kapittel 5 møtte du Fanny Hensel, som fikk stykker trykt i brorens navn. Det er lenge siden. Men **Wienerfilharmonien**, et av verdens mest berømte orkestre, tok ikke opp kvinner som medlemmer før i **1997**.

Mange orkestre lar nå folk **prøvespille bak en skjerm**. Juryen hører tonene, men ser ikke hvem som spiller. Noen steder legger de et teppe på gulvet, så ikke skoene røper noe.`,
    { f: skjerm(), stor: true, t: "Bak skjermen er det bare lyden som teller." },
    { eks: "Et musikkfirma har en brosjyre med 20 bilder. På 14 av dem er det gutter ved trommer, gitar og miksepult. På 6 er det jenter som synger. Hva sier brosjyren?", los: ["Tell først: 14 av 20 er 70 prosent gutter, og 30 prosent jenter.", "Se på hva de gjør: Guttene spiller og styrer. Jentene synger. Ingen gutter synger, og ingen jenter spiller.", "Hvert bilde kan være sant. Til sammen forteller de likevel at noen instrumenter er for noen.", "En endring: Bruk bilder der alle slags folk gjør alle slags ting. Da trenger ikke brosjyren å si noe om det."] },
    { gjor: "1. Én går ut av rommet, eller bak et teppe, og spiller en rytme på et bord.\n2. De andre skriver ned hva de *hører*: tempo, styrke, klang, mønster.\n3. Så skriver de ned hva de *gjetter* om den som spiller.\n4. Sammenlign. Hvilke ord kom fra ørene, og hvilke kom fra et annet sted?\n5. Bytt til neste.", navn: "Bak teppet" },
    `### Snu det

Du kan utfordre en stereotypi på mange måter. Du kan spørre: «Er det alle?» Du kan la rollene bytte plass i en sang eller en dans. Eller du kan gjøre som Toni: ikke diskutere det i det hele tatt, bare spille.

Teo tar ned plakaten. Han snur arket og tegner en ny. Denne gangen spør han først.`,
    { snakk: "Hvilke instrumenter eller danser har du hørt at er «for» noen bestemte? Hvor har du det fra? Har du noen gang latt være å prøve noe på grunn av det?" }
  ], oppg: [
    O(1, "Faktum, mening eller stereotypi? a) Gutter hater ballett. b) Harpa har strenger. c) Jeg synes ballett er kjedelig.", "", "a) stereotypi b) faktum c) mening"),
    O(2, "Skriv om setningene så de blir sanne: a) Alle rockere er bråkete. b) Jenter spiller ikke bass.", "", "For eksempel: a) Noen rockere er bråkete, og andre er stille. b) Mange jenter spiller bass.", { linjer: 2 }),
    O(3, "Hvorfor kan et orkester få andre folk inn når prøvespillet er bak en skjerm? Forklar med egne ord.", "", "Når juryen ikke ser hvem som spiller, kan ikke forventninger om kjønn, alder eller utseende påvirke valget. De må bruke ørene.", { linjer: 3 }),
    O(4, "Se på det første bildet av bandet i denne boka og på fem andre bilder av musikere i boka. Hvem gjør hva? Finner du noe du ville endret?", "", "Svarene varierer. Skriv hva du faktisk ser på hvert bilde, og ikke bare hva du mener om det.", { linjer: 4 }),
    O(5, "Velg en rolle i en film, en sang eller en reklame som følger en stereotypi. Skriv den om på fire–fem linjer, så personen blir et helt menneske.", "", "Svarene varierer. Et godt grep er å la personen ville noe, være god til noe uventet og selv ta et valg.", { linjer: 5 })
  ] },
  { navn: "Musikkvideoen", ferd: ["mu6-video"], km: "KM13727", antall: [1, 1, 1, 2, 1], inn: [
    `– Kan vi filme det? spør Milan.

Han ser på dansen gjennom fingrene, som om de var en ramme. Han har hele tida sagt at han ikke vil stå på scenen. Men *bak* et kamera er noe annet.

En **musikkvideo** er en film laget til en låt. Den ser ofte ut som om den bare skjer. Det gjør den aldri. Alt er **iscenesatt**: klærne, lyset, stedet og smilene er valgt.

### Utsnitt

**Utsnittet** er det kameraet tar med. Et *totalbilde* viser stedet. Et *nærbilde* viser følelsene.`,
    { rad: Object.keys(UTS).slice(0, 2).map(k => ({ f: utsnitt(k, "armer_opp"), t: `**${k}**` })) },
    { rad: Object.keys(UTS).slice(2).map(k => ({ f: utsnitt(k, "armer_opp"), t: `**${k}**` })), t: "Den samme danseren, fire utsnitt. Hva får du vite i hvert av dem?" },
    `### Klipp

Et **klipp** er byttet fra ett bilde til et annet. Klipper du på slaget, føles videoen rytmisk. Mange klipp gir fart. Få klipp gir ro. Det meste av musikken i videoer er spilt inn på forhånd, og artisten **mimer**: Munnen beveger seg til opptaket.

### Tegn først, film etterpå

Et **storyboard** er en tegnet plan med én rute for hvert bilde. Under ruta står det hva som skjer, hvilket utsnitt det er, og hvilken del av låta vi er i.`,
    { f: storyboard(4), stor: true, t: "Tegn fire bilder til refrenget i «Fire på gulvet», eller til din egen låt." },
    `### Hvem får hvilke roller?

Når du skal undersøke en video, gå i tre trinn:

1. **Beskriv** det du ser og hører. Bare det. *En mann kjører bil. To damer sitter bak og ser på ham.*
2. **Tolk:** Hva kan det bety? *Han bestemmer. De er pynt.*
3. **Vurder:** Hva synes du om det, og hvorfor?

Prøv så **byttetesten**: La alle bytte roller i hodet ditt. Blir det plutselig rart eller morsomt? Da bygger videoen trolig på en forventning om kjønn, alder eller utseende.`,
    { regel: "- Hvem gjør noe, og hvem blir bare sett på?\n- Hvem er i nærbilde, og hvem er i bakgrunnen?\n- Hvem mangler?\n- Hvem har laget videoen, og hvem tjener på den?", navn: "Fire spørsmål til en musikkvideo" },
    `Husk også at det du ser, er valgt ut. En kropp i en video er sminket, belyst og ofte endret på en datamaskin. Ingen trenger å se slik ut for å danse, synge eller være med.

### Samtykke

Å filme noen er å ta med seg noe som er deres. Derfor må alle ha sagt ja *før* opptaket. Ja til å bli filmet er ikke det samme som ja til at det legges ut. Spør om begge deler. Barn må også ha ja fra foreldrene hvis noe skal legges ut. Den som har sagt ja, kan ombestemme seg.`,
    { gjor: "1. Finn en låt dere har lov til å bruke: en dere har laget selv, eller en gammel folketone.\n2. Skriv hvem som sier ja til å bli filmet, og hvem som heller vil gjøre noe annet: kamera, lys, klipp, trinn.\n3. Tegn storyboard med seks bilder. Bruk minst tre ulike utsnitt.\n4. Film hvert bilde to ganger, og litt lenger enn dere tror dere trenger.\n5. Klipp på slaget. Se filmen med de fire spørsmålene i hånda før dere viser den fram.", navn: "Lag en video på ett minutt" },
    { eks: "Refrenget er 8 takter med 4 slag, i 108 bpm. Milan vil klippe på hvert åttende slag. Hvor mange bilder trenger han, og hvor lenge varer hvert?", los: ["8 takter med 4 slag er 32 slag.", "32 : 8 = 4 bilder.", "Ett slag varer 60 : 108, som er omtrent 0,56 sekunder.", "8 slag varer omtrent 4,4 sekunder. Han filmer minst seks for å ha litt å gå på."] },
    `Han filmer bare føttene. Tolv sokker og sko på gul teip, venstre og høyre og venstre.

Toni ser på opptaket på den lille skjermen. Så tar hun fram en konvolutt og en penn og legger dem foran Hedda.

– Skriv til Jarle, sier hun. – *Skriv*. Det nytter ikke å ringe.`
  ], oppg: [
    O(1, "Hvilket utsnitt? a) Du ser hele gymsalen og fem små dansere. b) Du ser bare øynene og munnen. c) Du ser danseren fra topp til tå.", "", "a) totalbilde b) nærbilde c) helfigur"),
    O(2, "Hva er forskjellen på å si ja til å bli filmet og ja til at filmen legges ut?", "", "Det første gjelder bare opptaket. Det andre gjelder at andre kan se det, kanskje for alltid. Man må spørre om begge.", { linjer: 2 }),
    O(3, "Beskriv, tolk og vurder: I en video spiller fire voksne på en scene. Ei bestemor står bak miksepulten og nikker, og bandet venter på nikket hennes.", "", "Beskriv: Fire spiller, en eldre kvinne styrer lyden, og de venter på henne. Tolk: Hun er sjefen. Vurder: Svarene varierer, men videoen utfordrer forventningen om at teknikeren er en ung mann.", { linjer: 4 }),
    O(4, "Vers: 16 sekunder. Refreng: 16 sekunder. I verset vil du ha ro, med bilder på fire sekunder. I refrenget vil du ha fart, med bilder på to sekunder. Hvor mange bilder trenger du?", "", "Vers: 16 : 4 = 4 bilder. Refreng: 16 : 2 = 8 bilder. Til sammen 12 bilder."),
    O(5, "Tegn et storyboard til en video om en som vil lære noe andre synes er rart. Hovedpersonen skal være aktiv i minst tre av bildene. Skriv utsnitt under hver rute.", storyboard(4), "Svarene varierer. Sjekk utsnittene, og bruk de fire spørsmålene på din egen plan.", { bred: true })
  ] }
  ], sam: ["Lindy hop kom fra svarte ungdommer i Harlem. Salsa og cha-cha-cha har røtter på Cuba.", "Grunntrinnet i swing har seks tellinger: side, side, bak, på plass.", "Spor 4 er en dans. V og H er føttene, og pilene viser veien.", "I skeive takter er slagene ulikt lange. Tintal har 16 slag i ring, og en raga er toner, vendinger og stemning.", "En stereotypi er et forenklet bilde av en hel gruppe. Spør: Er det alle?", "En video er iscenesatt. Se etter hvem som gjør noe, hvem som blir sett på, og hvem som mangler."] }
]; }];
