/* Naturfag 6, kapittel 8 (Store menn): forskerne bak kunnskapen, tradisjonell kunnskap, og svaret på nummer 47.
   Skilt nr. 201: «Store menn som forandret verden.» M.F.: «Og kvinnene?» Virkelige personer og hendelser: Galilei 1610, Wegener 1912, Tharp 1952, Lehmann 1936, Tu Youyou 1971, Bonnevie 1912, Johnson 1953,
   Chladni 1794, L'Aigle 1803, Cape York (Inughuit, Peary 1894–1897), Muonionalusta 1906, Jordalen 2016, Jon Larsen 2017. Magnhild Fonn, Krag, professoren og Oddny Vik er funnet på.
   Notat 9: snittet med det kryssende mønsteret (Widmanstätten). Nummer 47 er en jernmeteoritt, og alle sporene samles i tabellen i 8C. */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, skilt, klump, NOTAT, diagram } = BOKER["natur-6"].v;
// Månene Galilei så ved Jupiter i januar 1610, slik han tegnet dem (øst til venstre)
const jupiter = () => { const N = [["7. januar", [-3.2, -1.6], [2.2]], ["8. januar", [], [1.4, 2.6, 4]], ["10. januar", [-3, -1.6], []], ["12. januar", [-2.6, -1.3], [1.8]], ["13. januar", [-1.8], [1.3, 2.1, 3]]]; return fig(620, 268, R(0, 0, 620, 268, "#141a33", 10, 0) + seri(40, i => C((i * 149) % 620, (i * 83) % 268, .9, "#8f9bd0", 0)) + N.map(([d, v, h], i) => { const y = 30 + i * 52; return TX(24, y + 6, d, { s: 17.5, a: "start", f: "#fff" }) + C(370, y, 15, "#e9b77a", 0) + strek(`M356 ${y - 4}H384M357 ${y + 5}H383`, "#b9783c", 2.4) + [...v, ...h].map(k => `<path d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="#fff6c9" transform="translate(${370 + k * 44} ${y})"/>`).join(""); }).join(""), "Fem netter i januar 1610. Jupiter står i midten hver natt, og de små lysene ved siden av har byttet plass: to til venstre og ett til høyre, tre til høyre, to til venstre, to og ett, ett og tre", 520); };
// Inge Lehmann: jordskjelvbølgene gjennom jorda
const lehmann = () => { const X = 215, Y = 212, Q = 185, pt = (r, g) => [X + r * Math.sin(g * Math.PI / 180), Y - r * Math.cos(g * Math.PI / 180)], pp = (r, g) => pt(r, g).map(rd).join(" ");
  const mantel = (g, k, s) => strek(`M${pp(Q, 0)}Q${pp(k, s * g / 2)} ${pp(Q, s * g)}`, "#2f6fe0", 3.4);
  const kjerne = s => strek(`M${pp(Q, 0)}L${pp(101, s * 20)}Q${pp(56, s * 82)} ${pp(101, s * 138)}L${pp(Q, s * 157)}`, "#1f1a3a", 3.4), indre = s => strek(`M${pp(Q, 0)}L${pp(101, s * 13)}L${pp(36, s * 52)}L${pp(101, s * 98)}L${pp(Q, s * 121)}`, "#d9292e", 4.2);
  const bue = s => { const a = pt(Q + 9, s * 105), b = pt(Q + 9, s * 141); return `<path d="M${a.map(rd).join(" ")}A${Q + 9} ${Q + 9} 0 0 ${s > 0 ? 1 : 0} ${b.map(rd).join(" ")}" fill="none" stroke="#f0a500" stroke-width="11"/>`; };
  const st = C(...pt(Q, 121), 6, "#d9292e", 2.4);
  return fig(700, 432, C(X, Y, Q, "#f3c79a", 3) + C(X, Y, 101, "#ffe08a", 2.6) + C(X, Y, 36, "#ff9d5c", 2.6) + seri(2, i => mantel(48, 128, i ? 1 : -1) + mantel(80, 88, i ? 1 : -1) + mantel(103, 78, i ? 1 : -1) + kjerne(i ? 1 : -1) + bue(i ? 1 : -1)) + strek(`M${pp(Q, 0)}L${pp(Q, 180)}`, "#1f1a3a", 3.4) + indre(1) + st + `<path d="M0 -17L5 -6L17 -4L8 4L10 16L0 10L-10 16L-8 4L-17 -4L-5 -6Z" fill="#ffd23f" stroke="${S}" stroke-width="2.4" transform="translate(${X} ${Y - Q})"/>`
  + TX(X + 24, 20, "jordskjelv", { s: 18, a: "start" }) + strek("M360 92L452 112", S, 2) + TX(458, 116, "bølger som bare går", { s: 17, a: "start", f: "#2f6fe0" }) + TX(458, 137, "gjennom mantelen", { s: 17, a: "start", f: "#2f6fe0" }) + strek(`M${pp(Q + 16, 109)}L452 250`, S, 2) + TX(458, 240, "skyggesonen: Her skulle", { s: 17, a: "start", f: "#b06f00" }) + TX(458, 261, "det ikke komme bølger.", { s: 17, a: "start", f: "#b06f00" }) + strek(`M${pp(Q + 4, 121)}L452 318`, S, 2) + TX(458, 318, "Men noen svake kom", { s: 17, a: "start", f: "#c0201f" }) + TX(458, 339, "likevel. De hadde truffet", { s: 17, a: "start", f: "#c0201f" }) + TX(458, 360, "noe hardt i midten.", { s: 17, a: "start", f: "#c0201f" }) + TX(X - 52, Y - 54, "ytre kjerne", { s: 15.5, halo: "#ffe08a" }) + TX(X - 118, Y + 84, "mantel", { s: 15.5, halo: "#f3c79a" }) + TX(X, Y + 58, "indre kjerne", { s: 15.5, halo: "#ffe08a" }) + strek(`M${X + 14} ${Y + 44}L${X + 10} ${Y + 24}`, S, 1.8), "Jorda i snitt med et jordskjelv øverst. Blå bølger bøyer av i mantelen, mørke bølger går gjennom kjernen, og en rød bølge treffer den indre kjernen og kommer opp i skyggesonen", 580); };
// Redskap av meteorittjern
const redskap = () => { const flak = (x, y, r, v = 0) => G(x, y, 1, P(`M${-r} 2C${-r} ${-r * .8} ${r * .9} ${-r} ${r} 0C${r} ${r * .8} ${-r * .8} ${r} ${-r} 2Z`, "#8c96a3", 2.4) + strek(`M${-r * .4} ${-r * .3}L${r * .3} ${-r * .1}`, "#cfd6de", 2), v); return fig(700, 262, E(118, 214, 104, 26, "#8d8676", 3) + flak(118, 186, 26) + G(150, 118, 1, P("M-34 -30C-10 -48 34 -40 40 -8C44 22 14 40 -12 34C-40 28 -52 -8 -34 -30Z", "#4a4d58", 3) + seri(7, i => C(-18 + (i * 23) % 46, -20 + (i * 17) % 42, 2, "#6d717e", 0)), -16) + strek("M92 128L84 150M206 96L222 82M212 118L232 116", "#7a83a0", 3) + TX(118, 26, "1. Hamret kaldt", { s: 18 }) + TX(118, 48, "med hammer av basalt", { s: 15.5, v: 500 })
  + G(350, 150, 1, P("M-92 -8C-60 -20 40 -20 88 -10L96 6C60 16 -60 18 -92 10Z", "#f1e6cc", 3) + strek("M-34 12H84", "#8a7650", 3) + seri(6, i => flak(-22 + i * 20, 20, 12, i * 13)) + strek("M-84 -2H-50", "#cdbb8e", 2.4), -8) + TX(350, 26, "2. Kniv", { s: 18 }) + TX(350, 48, "jernbiter i en spalte i tann", { s: 15.5, v: 500 }) + TX(350, 70, "fra hvalross eller narhval", { s: 15.5, v: 500 })
  + G(588, 158, 1, P("M-20 84C-26 30 -20 -6 -6 -30H6C20 -6 26 30 14 84L0 70Z", "#f1e6cc", 3) + P("M-20 -26L0 -74L20 -26L0 -12Z", "#8c96a3", 3) + strek("M-6 -44L2 -30", "#cfd6de", 2.4) + C(0, 26, 7, "#8a7650", 2.6) + strek("M0 26C30 34 50 60 78 58", "#8a5a34", 4)) + TX(588, 26, "3. Harpunspiss", { s: 18 }) + TX(588, 48, "blad av jern i bein", { s: 15.5, v: 500 }), "Tre tegninger: en jernbit som hamres med en rund stein, en kniv med seks jernbiter på rad i et skaft av tann, og en harpunspiss av bein med blad av jern", 600); };
// Den slipte flaten i nummer 47
const snitt = () => { let q = 7; const t = () => (q = (q * 16807) % 2147483647) / 2147483647, F1 = "M30 150C24 78 96 22 190 20C300 14 402 14 486 54C566 92 588 168 548 232C508 300 410 318 300 316C190 318 84 304 48 240C34 214 32 184 30 150Z"; for (let i = 0; i < 9; i++) t();
  // Bunter av parallelle bånd i tre retninger. Bunten er like lang i hele bredden, så båndene møtes slik de gjør i ekte jern
  const bunt = (v, x, y, n, l) => `<g transform="translate(${rd(x)} ${rd(y)}) rotate(${v})">${seri(n, i => { const b = 9 + t() * 4; return `<rect x="${rd(i * 11.5 - n * 5.75)}" y="${rd(-l / 2 + (t() - .5) * 16)}" width="${rd(b)}" height="${rd(l + (t() - .5) * 16)}" fill="${["#d3d9e0", "#c7ced8", "#dde2e8", "#bcc5d0"][Math.floor(t() * 4)]}" stroke="#77828f" stroke-width="1"/>`; })}</g>`;
  const lag = () => bunt(20, 300, 168, 52, 460) + seri(34, i => { const v = [80, 140, 20][i % 3]; return bunt(v, 30 + t() * 520, 20 + t() * 300, 2 + Math.floor(t() * 4), 70 + t() * 170); });
  return fig(600, 366, `<clipPath id="n6snitt"><path d="${F1}"/></clipPath><path d="${F1}" fill="#8b96a4"/><g clip-path="url(#n6snitt)">${lag()}${E(402, 214, 30, 24, "#8f6f45", 2.4)}${E(396, 208, 14, 9, "#b08d5c", 0)}</g><path d="${F1}" fill="none" stroke="#5b3a24" stroke-width="9"/>` + strek("M70 350H190M70 342v16M190 342v16", S, 3) + TX(130, 338, "1 cm", { s: 17 }), "En slipt og etset flate av nummer 47. Lyse og mørkere bånd krysser hverandre i tre retninger. Ytterst er en brun kant av rust", 560); };
// Fra stein i rommet til meteoritt
const fall = () => fig(700, 300, `<defs><linearGradient id="n6fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1230"/><stop offset=".6" stop-color="#2c3f7d"/><stop offset="1" stop-color="#7f9fd0"/></linearGradient></defs>` + R(0, 0, 700, 300, "url(#n6fall)", 10, 0) + seri(46, i => C((i * 137) % 700, (i * 71) % 150, 1.1, "#cfd8ff", 0)) + P("M0 300V262L80 238L170 258L262 214L372 256L470 226L590 262L700 240V300Z", "#e6edf7", 0) + P("M0 300V282C200 268 420 286 700 270V300Z", "#7b8794", 0) + G(96, 56, .32, klump({ lav: false, merke: false })) + P("M190 78L436 172L428 186Z", "#ffb63c", 0) + P("M260 106L436 173L430 183Z", "#fff1b8", 0) + C(438, 180, 10, "#fff", 0) + strek("M470 192L560 228", "#fff", 2.6, 'stroke-dasharray="4 8"') + G(594, 252, .2, klump({ lav: false, merke: false })) + strek("M560 270H630", "#4c5663", 4)
  + [[96, 118, "1. Meteoroide", "stein eller jern i rommet"], [440, 74, "2. Meteor", "lysstripa på himmelen"], [592, 160, "3. Meteoritt", "det som når bakken"]].map(([x, y, t, u]) => TX(x, y, t, { s: 19, f: "#fff" }) + TX(x, y + 22, u, { s: 15.5, f: "#e3e9ff", v: 500 })).join(""), "Tre steg: En klump svever i rommet, den lager en lysstripe gjennom lufta, og resten ligger på bakken foran en bre", 580);
// Magnet under takrenna
const renne = () => fig(700, 262, R(0, 0, 420, 262, "#dcecf8", 10, 0) + P("M0 0H250L300 56H0Z", "#a8432f", 3) + seri(4, i => strek(`M0 ${12 + i * 13}H${262 + i * 11}`, "#7d2c1e", 2)) + P("M280 54H336V76C336 86 280 86 280 76Z", "#8f9bb0", 3) + R(298, 82, 20, 92, "#8f9bb0", 0, 3) + P("M298 172H318L334 190H314Z", "#8f9bb0", 3) + P("M288 200H392L380 252H300Z", "#4a9ddb", 3) + E(340, 200, 52, 9, "#8a7650", 3) + G(214, 172, 1, P("M-34 -28H34V34C34 52 -34 52 -34 34Z", "#ffffff", 2.4, S, 'opacity=".75"') + P("M-20 -14H-6V16A6 6 0 0 0 6 16V-14H20V16A20 20 0 0 1 -20 16Z", "#d9292e", 2.6) + R(-20, -14, 14, 11, "#e8ebf0", 0, 2.2) + R(6, -14, 14, 11, "#e8ebf0", 0, 2.2) + seri(9, i => C(-24 + i * 6, 44 + (i % 3) * 4, 2.2, "#2a2a33", 0))) + TX(214, 242, "magnet i pose", { s: 16 }) + TX(120, 130, "regnet skyller støv", { s: 16 }) + TX(120, 150, "ned fra taket", { s: 16 }) + C(560, 124, 104, "#f4f1e6", 5) + [[520, 92, 17, "#4a4d58"], [592, 78, 11, "#6d717e"], [604, 148, 22, "#3a3f4a"], [534, 166, 12, "#83786a"], [562, 120, 8, "#a8432f"]].map(([x, y, r, f]) => C(x, y, r, f, 2.2) + E(x - r * .3, y - r * .35, r * .28, r * .18, "#dfe4ea", 0)).join("") + P("M490 126L506 118L512 134L498 142Z", "#7f8794", 2.2) + P("M570 186L590 180L596 196L578 200Z", "#8d6f3a", 2.2) + TX(560, 256, "i mikroskopet", { s: 17 }), "Til venstre renner regn fra taket til en bøtte, og en magnet i en pose plukker opp mørke korn. Til høyre ses kornene i mikroskop: runde kuler og kantete biter", 580);
BOKER["natur-6"].mer = [...(BOKER["natur-6"].mer || []), () => [

/* ==================== 8 FORSKERNE BAK ==================== */
{ navn: "Store menn", f: skilt(201, "Store menn", ["De forandret verden: Galilei, Newton,", "Darwin, Edison og Einstein."], ["Og kvinnene?  M.F."]),
  laer: ["gi eksempler på hvordan ny kunnskap blir til, og hvorfor det tar tid før andre tror på den", "fortelle om forskere fra ulike land og tider, også dem som ikke slapp til", "gi eksempler på hvordan tradisjonell kunnskap har hjulpet naturvitenskapen", "samle mange bevis og trekke en slutning"],
  inn: [
    `Den siste veggen er den fineste i hele museet. Fem store bilder i gullramme, og over dem en tittel med snirklete bokstaver.

Det er ingenting galt med de fem. De fant ut viktige ting. Men skiltet forteller en historie der én mann sitter alene og får en genial idé. Slik er det nesten aldri. Og det later som om ingen andre har vært med.

Tobias teller. – Fem menn, sier han. – Null kvinner. Og alle er fra Europa eller USA.

– M.F. så det med en gang, sier Ravna. – Hun visste jo hvordan det var ikke å bli hørt.`
  ],
  del: [
  { navn: "Den som ser etter", ferd: ["nf6-forskere"], antall: 1, inn: [
    `Hvordan vet vi det vi vet? Noen har undret seg, målt, tatt feil og prøvd igjen. **Kunnskapen har en historie**, og den er ikke ferdig.

### 1610: Lysene som flyttet seg

I januar 1610 rettet italieneren **Galileo Galilei** et av de første teleskopene mot Jupiter. Ved siden av planeten sto det tre små lys på rad. Stjerner, trodde han. Neste natt sto de på feil side. Han tegnet dem hver kveld.`,
    { f: jupiter(), t: "Tegnet etter notatene til Galilei." },
    `Etter en uke skjønte han det: Det var ikke stjerner. Det var **måner** som gikk rundt Jupiter.

Hvorfor var det så viktig? De fleste mente at alt på himmelen gikk rundt jorda. Her var fire ting som helt sikkert gikk rundt noe annet. Det beviste ikke alene at jorda går rundt sola, men det slo hull i den gamle forklaringen. Mektige folk i kirken likte det ikke. Da Galilei holdt fast på at jorda beveger seg, ble han dømt til husarrest resten av livet.

### 1912: Riktig, men for tidlig

Tyskeren **Alfred Wegener** samlet bevis for at kontinentene en gang hang sammen: kystene, fossilene, bergartene. Du kjenner dem fra kapittel 4. Men han kunne ikke forklare *hva* som flyttet dem, og de fleste geologer avviste ham. Wegener døde på Grønland i 1930, mens de fleste fortsatt mente at han tok feil.

Så ble havbunnen målt. I USA satt **Marie Tharp** og tegnet kart av tusenvis av dybdemålinger. Hun fikk ikke være med på skipene selv, for der slapp ikke kvinner om bord. I 1952 så hun at det gikk en dyp dal langs hele fjellkjeden midt i Atlanterhavet, som om havbunnen ble revet fra hverandre. Kollegaen hennes kalte det «jentesnakk». Hun regnet på nytt og viste ham det igjen. Ti–femten år senere var platene på vandring noe de fleste geologer var enige om.

### 1936: Midten av jorda

Ingen har vært i jordas indre. Likevel vet vi hvordan det ser ut der, mye takket være dansken **Inge Lehmann**. Når det er jordskjelv, går det bølger tvers gjennom jorda. Apparater på andre siden skriver dem ned.`,
    { f: lehmann(), stor: true, t: "Kjernen bøyer bølgene, så de aldri skulle nå skyggesonen. Noen gjorde det likevel." },
    `Lehmann holdt orden på målingene i pappesker som hadde vært brukt til havregryn. Hun så at noen svake bølger kom fram på steder der de ikke skulle være. Mange hadde ment at det var feil på apparatene. Hun regnet ut at det ville stemme hvis jorda hadde en hard, **indre kjerne**. Det visste seg å være riktig. Hun ble 104 år gammel.

### 1971: Et svar i ei gammel bok

I 1960-årene døde svært mange av malaria, og medisinene virket dårligere enn før. I Kina ledet **Tu Youyou** en gruppe som lette etter en ny. De gikk gjennom gamle bøker og prøvde hundrevis av planter. Malurtplanten *qinghao* så lovende ut, men virket bare noen ganger.

Så leste hun en oppskrift på nytt. Den var 1600 år gammel: «Bløt en håndfull i vann, vri ut saften og drikk alt.» *Vri ut*, ikke *kok*. Kanskje var det varmen som ødela stoffet? Hun prøvde med lav temperatur. I 1971 virket prøve nummer 191 på alle musene. Medisinen har reddet millioner av liv, og i 2015 fikk hun Nobelprisen.`,
    { tenk: "Hvilken variabel var det Tu Youyou endret? Hvorfor var det så lett å overse?", svar: "Temperaturen da stoffet ble hentet ut av planten. Alle var vant til å koke urter, så ingen tenkte på varmen som noe man kunne endre." },
    `### De som ikke slapp til

I Norge fikk kvinner lov til å studere på universitetet først på 1880-tallet. **Kristine Bonnevie** forsket på celler og arv. I 1912 ble hun landets første kvinnelige professor, og da måtte loven endres først.

I USA begynte **Katherine Johnson** i 1953 å regne for dem som bygde fly, og senere romskip. Svarte kvinner som regnet, hadde sin egen avdeling og måtte spise ved et eget bord. Før John Glenn skulle rundt jorda i 1962, hadde en datamaskin regnet ut banen. Han ba om at Johnson skulle kontrollere tallene først. «Sier hun at de er gode, er jeg klar.»

Hvor mange gode ideer har verden gått glipp av fordi noen ikke fikk være med? Det kan ingen måle. Men vi vet at det ikke er få.`,
    { tab: [["År", "Hvem", "Hva", "Hva sa andre?"], ["1610", "Galilei", "måner rundt Jupiter", "forbud og dom"], ["1912", "Wegener", "kontinentene flytter seg", "avvist i 50 år"], ["1936", "Lehmann", "indre kjerne", "godtatt etter noen år"], ["1952", "Tharp", "dalen midt i Atlanteren", "«jentesnakk»"], ["1971", "Tu Youyou", "medisin mot malaria", "lite kjent før 2011"]] },
    `### Fra idé til kunnskap

En oppdagelse blir ikke kunnskap bare fordi noen sier det. Den går gjennom flere hender:

1. Forskeren skriver nøyaktig hva hen gjorde, så andre kan gjøre det samme.
2. Andre forskere på samme felt leser og leter etter feil. Det heter **fagfellevurdering**.
3. Den blir trykt, og flere prøver selv. Får de samme svar, blir vi sikrere.
4. Kommer det nye bevis som ikke passer, må forklaringen endres.

At kunnskapen forandrer seg, betyr ikke at «forskerne ikke vet noe». Det betyr at de retter feil. Overlærer Krag kunne ikke vite om månelandinger og platetektonikk i 1951. Men skiltene hans hadde ingen plass til tvil.`,
    { feil: "Mange tror at en teori bare er noe noen tror.", rett: "Til hverdags bruker vi ordet slik. I naturvitenskapen er en **teori** en forklaring som henger sammen og er støttet av svært mange undersøkelser, som teorien om platene. En gjetning som ennå skal prøves, heter en hypotese." },
    { gjor: "**Du trenger:** en skoeske med lokk, teip, noen tynne pappvegger og ei klinkekule.\n\n1. Én gruppe limer to eller tre vegger inni esken, legger i kula og teiper igjen lokket. Ingen andre får se.\n2. Den andre gruppa heller på esken, lytter og kjenner. Ikke rist hardt, og ikke lukk opp.\n3. Tegn et kart over hvordan dere tror det ser ut inni. Skriv hva dere *hørte*, og hva dere *slutter*.\n4. Lag en ny test som kan vise om kartet er feil.\n5. Skal dere åpne? Lehmann kunne aldri det. Bestem dere før dere begynner.\n\n**Forklaring:** Hva i forsøket svarer til jordskjelvet, og hva svarer til apparatene på andre siden av jorda?", navn: "Forsøk: den lukkede esken" },
    { gjor: "**Du trenger:** en vanlig kikkert, noe å støtte den mot, og en klar kveld. Finn ut på nettet hvor Jupiter står nå. **Se aldri mot sola med kikkert.**\n\n1. Se på Jupiter. Er det små lys på en linje ved siden av?\n2. Tegn dem, med dato og klokkeslett.\n3. Gjør det samme fire kvelder til.\n\n**Resultat:** Du har gjort den samme oppdagelsen som Galilei. En vanlig kikkert er bedre enn det han hadde.", navn: "Undersøkelse: se det Galilei så" }
  ], oppg: [
    { grad: 1, sp: "Hvem gjorde hva?\n\na) fant månene rundt Jupiter\n\nb) regnet ut at jorda har en indre kjerne\n\nc) laget en ny medisin mot malaria\n\nd) var Norges første kvinnelige professor", svar: "a) Galileo Galilei, b) Inge Lehmann, c) Tu Youyou, d) Kristine Bonnevie" },
    { grad: 2, sp: "Hva er forskjellen på en hypotese og en teori i naturvitenskapen?", svar: "En hypotese er en gjetning med en grunn som ennå skal prøves. En teori er en forklaring som er støttet av svært mange undersøkelser." },
    { grad: 3, sp: "Bruk tegningen av Jupiter. Hvor mange måner er det mest Galilei så på én natt? Den 8. januar så han ingen på venstre side. Hva kan ha skjedd med dem, og hva kan han *ikke* vite?", linjer: 3, svar: "Fire (13. januar). De kan ha flyttet seg over på den andre siden, eller stått foran eller bak Jupiter. Etter bare to netter kunne han ikke vite om det var de samme lysene, eller om det var Jupiter som hadde flyttet seg." },
    { grad: 4, sp: "Wegener hadde rett, men ble ikke trodd. Var det dumt av de andre geologene? Skriv ett argument for hver side.", linjer: 4, svar: "Ikke dumt: En god forklaring bør si hva som får det til å skje, og Wegener kunne ikke vise hva som flyttet kontinentene. Forskere skal være kritiske. Dumt: Bevisene om kyster, fossiler og bergarter var sterke, og de kunne undersøkt videre i stedet for å avvise ham." },
    { grad: 5, sp: "Skriv et nytt skilt til veggen. Velg fem mennesker eller grupper som bør henge der, fra minst tre verdensdeler. Lag en tittel som ikke er «Store menn», og begrunn ett av valgene.", linjer: 7, svar: "For eksempel: «Mennesker som så etter». Tu Youyou (Asia), Katherine Johnson (Nord-Amerika), Inge Lehmann (Europa), Johan Turi (Sápmi), Inughuit (Grønland). Et godt svar har en begrunnelse som sier hva personen fant ut, og hvordan hen gjorde det." }
  ] },

  { navn: "Jernet på Grønland", km: "KM13851 KM13844", inn: [
    `Kunnskap om naturen finnes ikke bare i bøker og laboratorier. Mange steder har folk levd av det samme landskapet i hundrevis av år. De har prøvd, husket og lært bort. Noen ganger har de visst om ting lenge før forskerne kom.

### De som smidde uten ild

Helt nordvest på Grønland bor **Inughuit**. Der finnes det ingen gruver og nesten ikke tre til å fyre med, så de kunne ikke smelte jern. Likevel hadde de kniver og harpuner av jern da den første britiske ekspedisjonen møtte dem i 1818. Hvor kom det fra?

De visste om tre digre jernklumper ved Kapp York. De kalte dem *Teltet*, *Kvinnen* og *Hunden*. Med harde steiner av **basalt**, som de måtte hente langveisfra, slo de løs små biter og hamret dem flate, uten å varme dem.`,
    { f: redskap(), stor: true, t: "Jernbitene var små, men holdt seg skarpere enn bein og stein." },
    `Rundt klumpene ligger det fortsatt tusenvis av knuste hammersteiner. Jernet ble byttet videre, og biter er funnet langt unna, også på øyene i Nord-Canada. I rundt tusen år var dette en av de viktigste kildene til metall i hele området.

Først i 1894 fikk den amerikanske polfareren Robert Peary se dem. En av Inughuit viste ham veien. I 1895 og 1897 lot han klumpene frakte til New York, der de står på museum i dag. Den største veier 31 tonn. Kjemikerne fant over 7 prosent nikkel. Klumpene er jernmeteoritter, biter av den samme store steinen som falt for lenge siden.

Forskerne «oppdaget» altså noe som hadde vært i bruk i tusen år.`,
    { snakk: "Peary sa at han hadde oppdaget meteorittene. Mannen som viste vei, skal ha fått et gevær for det. Familien Peary fikk 40 000 dollar, en formue den gangen. I 1897 tok Peary også med seg seks Inughuit til New York. Fire av dem døde av sykdom der i løpet av noen måneder. Hva mener dere om det som skjedde? Hvem bør bestemme over noe som en gruppe mennesker har brukt i mange generasjoner?" },
    `### Samisk kunnskap i bok og bruk

I 1910 kom den første boka på samisk som en same selv hadde skrevet om livet til samene: *Muitalus sámiid birra*, «Fortellingen om samene». Forfatteren var reineieren og jegeren **Johan Turi**. Han ville at andre skulle forstå. Der skriver han om rein, ulv, vær, sykdom og hvordan man finner fram. Forskere bruker boka ennå.

Et eksempel på slik kunnskap har mange fortsatt på føttene. I vinterskoene av reinskinn, **skaller**, legger man tørket **sennagress** i stedet for sokker. Det er egentlig starr, en plante som ligner på gress og vokser på våte steder. Flere arter har vært brukt. Starren blir høstet om sommeren, tørket, banket myk og tvunnet i kranser. Sennagresset holder på mye luft, og stillestående luft leder varme dårlig. Om kvelden tar man det ut og tørker det, og så kan det brukes igjen.

I dag kan vi måle hvor godt det virker. De som fant det ut, brukte en annen måleenhet: om de frøs på beina.`,
    { eks: "Zahra vil prøve om tørt gress isolerer. Hun har tre like glass med vann på 45 °C. Etter 20 minutter måler hun: uten noe rundt 33 °C, med løst høy 39 °C og med hardt presset høy 36 °C. Hva kan hun si?", los: ["**Regn ut hvor mye hvert glass har tapt:** $45-33=12$ grader, $45-39=6$ grader og $45-36=9$ grader.", "**Observasjon:** Løst høy halverte varmetapet. Presset høy hjalp også, men mindre.", "**Slutning:** Høyet virker best når det er luft i det. Når det blir presset sammen, forsvinner noe av lufta.", "**Hva sier det om skoene?** Gresset må være mykt og luftig og ikke for trangt. Det er akkurat det folk gjør når de banker det og tar det ut hver kveld."] },
    { feil: "Noen tror at tradisjonell kunnskap er det samme som overtro.", rett: "Den er prøvd ut i praksis, ofte gjennom mange generasjoner, og det som ikke virket, ble glemt eller endret. Den kan også ta feil, akkurat som forskning kan. Derfor er det klokt å undersøke, og å spørre dem som kan den." },
    `### Når de to møtes

Du har sett flere eksempler i denne boka: Reineiere og snøforskere som sammenligner ord og målinger. Fuglevokterne på Vega. Tu Youyou og den gamle oppskriften. Felles for dem er at noen *spurte*, og *lyttet*.

Et godt samarbeid har noen regler. Den som deler kunnskapen, skal vite hva den skal brukes til. Navnet skal stå der. Og går det an å tjene penger på det, skal de som hadde kunnskapen fra før, få sin del.`,
    { gjor: "**Du trenger:** tre like glass med lokk, vann fra springen på omtrent 45 °C, tørt høy eller ull, strikk, et termometer og ei klokke.\n\n**Hypotese:** Hva holder best på varmen: ull, høy eller ingenting? Hvorfor?\n\n1. Fyll glassene like fulle, og skru på lokket.\n2. Pakk to av dem inn i like tykke lag. La det tredje stå bart. Det er kontrollen.\n3. Mål temperaturen etter 10, 20 og 30 minutter.\n4. Gjør ett av lagene vått, og prøv igjen.\n\n**Resultat:** Tegn tre kurver i samme diagram.\n\n**Forklaring:** Hvorfor er det så viktig å tørke gresset hver kveld?", navn: "Forsøk: høy i skoene" },
    { gjor: "**Du trenger:** en eldre person du kjenner, og ti dager.\n\n1. Spør om et værtegn hen lærte som barn, for eksempel «Rød himmel om kvelden gir fint vær dagen etter».\n2. Skriv ned hver kveld om tegnet er der. Neste dag skriver du hvordan været ble.\n3. Lag en tabell med fire ruter: tegn og fint, tegn og ikke fint, ikke tegn og fint, ikke tegn og ikke fint.\n\n**Resultat:** Stemte tegnet oftere enn det ville gjort ved gjetning?\n\n**Forklaring:** Kan det finnes en årsak? I Norge kommer været ofte fra vest, og der går sola ned.", navn: "Undersøkelse: prøv et værtegn" }
  ], oppg: [
    { grad: 1, sp: "Hvorfor kunne ikke Inughuit smelte jern, og hva gjorde de i stedet?", svar: "Det fantes ingen gruver og nesten ikke tre å fyre med. De slo løs små biter av jernklumpene og hamret dem flate, kalde, med steiner av basalt." },
    { grad: 2, sp: "Forklar hvorfor sennagress holder føttene varme. Bruk ordene *luft* og *leder*.", svar: "Det er mye stillestående luft mellom stråene, og luft leder varme dårlig. Da går varmen fra føttene saktere ut." },
    { grad: 3, sp: "Kniven i figuren har seks små jernbiter på rad i stedet for ett langt blad. Gi en grunn til at den ble laget slik, og en fordel når noe går i stykker.", linjer: 3, svar: "De klarte bare å slå løs små biter og kunne ikke smelte dem sammen til ett blad. Går én bit i stykker, kan den byttes ut uten at hele kniven må lages på nytt." },
    { grad: 4, sp: "Emil undersøkte et værtegn i 20 dager. Tegnet var der 8 kvelder, og 6 av dagene etterpå var fine. De 12 kveldene uten tegn ble fulgt av 7 fine dager.\n\na) Hvor mange prosent fine dager var det med og uten tegnet?\n\nb) Virker det som tegnet sier noe? Hvor sikker er du?", linjer: 3, svar: "a) Med: 6 : 8 = 75 %. Uten: 7 : 12 ≈ 58 %. b) Det kan se slik ut, men 20 dager er lite. Bare én eller to andre dager ville endret svaret mye. Han må undersøke mye lenger." },
    { grad: 5, sp: "Et museum vil lage en utstilling om sennagress. Skriv fire regler for hvordan de bør samarbeide med dem som kan bruke det, og forklar hvorfor den ene er viktigst.", linjer: 6, svar: "For eksempel: Spør om lov og fortell hva det skal brukes til. La dem lese teksten før den henges opp. Sett navnene på skiltet. Betal for arbeidet. Si hva som gjøres i dag, ikke bare før. Begrunnelsen kan være at de som eier kunnskapen, da kan rette feil og bestemme over hvordan de selv blir vist fram." }
  ] },

  { navn: "Nummer 47", km: "KM13837 KM13834", inn: [
    `Magnhild sendte brevet. I kjelleren på universitetet finner en arkivar kopien av svaret. Det er tre linjer langt og datert oktober 1934:

> *Frøken Fonn. Deres sten er med all sannsynlighet slagg. Deres lærer har ganske rett. Jeg fraråder Dem å bry Dem mer med saken.*

Professoren hadde ikke bedt om å få se steinen. Han hadde ikke spurt om vekta. Han hadde sett at brevet kom fra ei jente på tretten fra en liten bygd.

Magnhild leverte klumpen på skolen. Da skolehuset ble museum, søkte hun jobben som ingen andre ville ha. I 32 år vasket hun rundt nummer 47, og hver gang hun kunne noe som skiltene ikke kunne, tok hun fram blyanten.

### Stein fra himmelen?

Hun var ikke den første som ikke ble trodd. På 1700-tallet mente de fleste lærde at stein ikke kan falle fra himmelen. Når bønder sa at de hadde sett det, ble de ledd av. I 1794 skrev den tyske fysikeren **Ernst Chladni** at de måtte ha rett. Han ble ledd av også.

Så, 26. april 1803, regnet det over tre tusen steiner over den franske byen L'Aigle, midt på dagen. Forskeren **Jean-Baptiste Biot** dro dit. Han spurte ikke bare de fornemme. Han snakket med bønder, prester og smeder, tegnet kart over hvor steinene lå, og sammenlignet dem. Etter det tvilte nesten ingen.`,
    { f: fall(), stor: true },
    `De fleste stjerneskudd er støvkorn på størrelse med sand. De brenner opp høyt over oss. Bare en sjelden gang er steinen stor nok til at noe når bakken. Da heter det en **meteoritt**. De fleste er av stein. Bare rundt 5 av 100 som man ser falle, er av jern, men jernet varer lenger på bakken og er lettere å legge merke til.`,
    { visste: "I 1906 passet noen barn kyr ved Kitkiöjärvi, helt nord i Sverige. En av dem sparket borti noe rustent som var altfor tungt. Viktor Mattila var ti år. Funnet ble den første biten av meteoritten som i dag heter *Muonionalusta*, og siden er det funnet mange flere, begravd under grus fra istida. I 2016 så en kvinne som gjette sauer i fjellet i Jordalen på Vestlandet en rund, svart stein som en magnet hang fast i. Den veide 62 gram, og i 2024 var det kjent bare 17 meteoritter fra hele Norge.", navn: "Visste du? De som passet dyrene" },
    `### Alle sporene på ett bord

Klassen legger notatene ved siden av hverandre. De har tre forklaringer å velge mellom. Et godt bevis er et som passer med én av dem og *ikke* med de andre.`,
    { tab: [["Bevis", "Slagg", "Jern fra bruket", "Jernmeteoritt"], ["Tetthet 7,8 kg per liter", "nei", "ja", "ja"], ["Rust, og en magnet henger fast", "kanskje", "ja", "ja"], ["Lå ved breen før bruket fantes", "nei", "nei", "ja"], ["Avrundede groper, ingen korn eller lag", "kanskje", "kanskje", "ja"], ["Leder strøm", "nei", "ja", "ja"], ["8 % nikkel", "nei", "nei", "ja"]] },
    { tenk: "Hvilke to bevis er best til å skille «jern fra bruket» fra «jernmeteoritt»? Hvilke hjelper oss ikke i det hele tatt med akkurat det?", svar: "Funnstedet og alderen, og nikkelen. Tetthet, rust, magnet og strøm passer like godt med begge." },
    `### Den siste prøven

Det finnes ett bevis til. En jernmeteoritt har ligget dypt inne i en asteroide og blitt kaldere så sakte at det tok *millioner* av år. Da rekker jern og nikkel å skille seg i to slags krystaller, som vokser i lange bånd på kryss og tvers. Ingen smelteovn har så god tid.

Oddny og klassen diskuterer lenge. Skal de la noen skjære i den? De blir enige om en bit på størrelse med en tommel, fra undersida, der det alt er en sprekk. Fagfolk på laboratoriet sliper flaten blank og sletter over den med litt syre.`,
    NOTAT(9, "Båndene krysser hverandre i tre retninger. De er omtrent en millimeter brede, og de går tvers gjennom hele biten.\n\n**Nummer 47 er en jernmeteoritt.**\n\nHypotesen kunne blitt felt seks ganger. Det ble den ikke."),
    { f: snitt(), stor: true, t: "Den slipte flaten. Den runde flekken er et annet mineral." },
    `Mønsteret heter *Widmanstätten-mønster*, etter en østerriker som så det i 1808. Fire år før hadde engelskmannen William Thomson beskrevet det samme, men det visste nesten ingen. Slik går det ofte med navn.

Når falt den? Det vet ingen. Den lå i isen eller i grusen, breen skjøv den foran seg, og rundt 1885 smeltet den fram. Så lå den der i nesten femti år, til noen så etter.`,
    { f: skilt(47, "Jernmeteoritt", ["8,2 kg. Fra kjernen i en asteroide.", "Funnet ved Tindbreen 13. august 1934", "av Magnhild Fonn, 13 år."], ["Tror du oss ikke?  Se etter!  6A"], { b: 700 }), stor: true },
    `På jubileumsdagen er det kø ut på brygga. Et barnebarn av Magnhild har kommet med båten. Hun står lenge foran monteren.

– Farmor sa alltid at det var *hennes* stein, sier hun. – Vi trodde det var noe hun fant på.

De gamle skiltene ble ikke kastet. De henger ved siden av de nye, så alle kan se hva folk visste i 1951, og hva vi vet i 2026. Oddny har tatt en siste avgjørelse. Under hvert eneste skilt i museet, også de nye, henger det nå en blyant i ei snor.`,
    { gjor: "Lag et museum i klasserommet for én dag.\n\n1. Hver gruppe velger en ting: en stein, et verktøy, et dyr, et batteri.\n2. Skriv to skilt til tingen. Det ene skal være riktig. Det andre skal ha én feil som *høres* sann ut.\n3. Legg en blyant ved siden av. De som besøker museet, skal finne feilen og skrive hvordan de ville sjekket den.\n4. Til slutt viser gruppa beviset for hva som er riktig.\n\n**Snakk om:** Hva slags feil var vanskeligst å oppdage?", navn: "Lag et museum som tar feil" },
    { gjor: "**Du trenger:** en sterk magnet i en gjennomsiktig plastpose, ei bøtte eller et fat under et takrennerør, og ei lupe eller et mikroskop. Klatre aldri på taket.\n\n**Bakgrunn:** Hver dag faller det tonnevis med støv fra rommet over hele jorda. Lenge trodde forskere at det var umulig å finne det i byer. Den norske jazzmusikeren **Jon Larsen** lette likevel, på tak, i flere år. I 2017 ble funnene hans publisert sammen med forskere.\n\n1. Samle grumset fra takvannet, og vask hendene etterpå. La det tørke.\n2. Før magneten i posen over. Snu posen, så kornene faller på et hvitt ark når du tar ut magneten.\n3. Se etter blanke, runde kuler. De må ha vært smeltet.\n\n**Resultat:** Tegn de rundeste.\n\n**Husk:** Nesten alle kulene er laget av mennesker, for eksempel fra sveising og bremser. Bare en ekspert med mikroskop kan si om én er fra rommet. Hvilke bevis ville du trengt?", navn: "Undersøkelse: stjernestøv i takrenna", f: renne() }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på en meteor og en meteoritt?", svar: "En meteor er lysstripa på himmelen (stjerneskuddet). En meteoritt er steinen eller jernet som når bakken." },
    { grad: 2, sp: "Hva gjorde Biot i L'Aigle som professoren til Magnhild *ikke* gjorde? Skriv to ting.", svar: "For eksempel: Han dro til stedet og så på steinene. Han spurte mange slags folk og tok dem på alvor. Han tegnet kart og sammenlignet." },
    { grad: 3, sp: "Bruk tabellen med bevis. Hvilke bevis er nok til å si at nummer 47 *ikke* er slagg? Hvorfor holder ikke det til å si at den *er* en meteoritt?", linjer: 3, svar: "Tettheten, funnstedet og alderen, strømmen og nikkelen passer ikke med slagg. Men at én forklaring er feil, gjør ikke en annen riktig. Den kunne ha vært noe tredje, som vanlig jern." },
    { grad: 4, sp: "Klassen måtte velge mellom å skjære i steinen og å la den være hel. Skriv ett argument for hver side, og forklar hvordan de fant en mellomløsning.", linjer: 4, svar: "For å skjære: Mønsteret er det sikreste beviset, og da får vi vite sannheten. Mot: En skade kan aldri gjøres om, og andre kan få bruk for en hel stein senere. Mellomløsning: De tok en liten bit fra undersida, der den alt var sprukket, og resten er urørt." },
    { grad: 5, sp: "Skriv et svar til Magnhild fra professoren, slik det *burde* ha vært i 1934. Still minst tre spørsmål som kunne hjulpet henne å undersøke steinen selv, med ting hun hadde hjemme.", linjer: 8, svar: "Et godt svar takker og tar henne på alvor. Gode spørsmål: Kan De veie den, senke den i ei full bøtte og måle vannet som renner over? Tiltrekker den en magnet over hele flaten? Ligner den på stein på samme sted? Har den groper eller korn? Kan De tegne nøyaktig hvor den lå? Professoren kan også be om å få se den eller en liten bit." }
  ] }
  ],
  sam: ["Kunnskap blir til når noen ser etter, måler, skriver ned og lar **andre kontrollere**.", "**Galilei** så måner rundt Jupiter, **Lehmann** fant den indre kjernen, **Tharp** så dalen i havbunnen, og **Tu Youyou** laget en medisin mot malaria.", "Mange har ikke fått være med eller blitt hørt. Da går kunnskap tapt.", "En **teori** er en forklaring med mange bevis bak seg. Nye bevis kan endre den.", "**Tradisjonell kunnskap** er prøvd ut gjennom generasjoner og har hjulpet naturvitenskapen mange ganger.", "Et godt bevis passer med én forklaring og **ikke** med de andre.", "Ingen skal ta ned et skilt fordi de *tror* det er feil. De må vise det."] }
]];
}
