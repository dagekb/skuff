/* Samfunnsfag 6: verden på kartet, middelalderen og møtene (kapittel 1 og 2). Kapittel 3 til 5 står i samfunn-6b.js.
   Klimatallene er gjennomsnitt for 1991–2020. Folketall er fra FN (World Population Prospects 2024 og World Urbanization Prospects 2025). */
{
const MB = "JFMAMJJASOND";
// Klimadiagram: søyler for nedbør (høyre akse) og linje for temperatur (venstre akse), likt det i oppgavene
const klima = (T0, P, o = {}) => {
  const b = 400, h = 250, x0 = 44, x1 = 352, y0 = 26, y1 = 218, w = (x1 - x0) / 12, pm = Math.max(...P) > 400 ? 1000 : Math.max(...P) > 200 ? 400 : 200, yt = t => y1 - (t + 30) / 70 * (y1 - y0), yp = p => y1 - p / pm * (y1 - y0); let u = "";
  for (let t = -30; t <= 40; t += 10) u += `<path d="M${x0} ${rd(yt(t))}H${x1}" stroke="var(--ink)" stroke-width="${t ? .8 : 1.8}" opacity="${t ? .22 : .7}"/>` + F.tx(x0 - 6, yt(t) + 4, tall(t), { s: 12, a: "end", v: 600, f: "rod" });
  for (let i = 0; i <= 4; i++) u += F.tx(x1 + 6, yp(pm * i / 4) + 4, tall(pm * i / 4), { s: 12, a: "start", v: 600, f: "bla" });
  u += P.map((p, i) => `<rect x="${rd(x0 + i * w + w * .16)}" y="${rd(yp(p))}" width="${rd(w * .68)}" height="${rd(Math.max(.6, y1 - yp(p)))}" fill="${FARGE.bla}" opacity=".8"/>`).join("");
  u += `<path d="M${T0.map((t, i) => rd(x0 + (i + .5) * w) + " " + rd(yt(t))).join("L")}" fill="none" stroke="${FARGE.rod}" stroke-width="3.5" stroke-linejoin="round"/>` + T0.map((t, i) => `<circle cx="${rd(x0 + (i + .5) * w)}" cy="${rd(yt(t))}" r="3.5" fill="${FARGE.rod}"/>`).join("");
  return F.svg(b, h, u + [...MB].map((m, i) => F.tx(x0 + (i + .5) * w, y1 + 18, m, { s: 13 })).join("") + F.tx(4, 13, "°C (linje)", { s: 13, a: "start", f: "rod" }) + F.tx(b - 4, 13, "mm (søyler)", { s: 13, a: "end", f: "bla" }), { alt: o.alt || "Klimadiagram", maks: o.maks || 400 });
};
const ROMA = [[7.9, 8.6, 11.2, 14.2, 18.7, 23.1, 26, 26.1, 21.9, 17.4, 12.4, 8.7], [65.6, 62.8, 58.6, 68.6, 56.9, 30.1, 19.8, 30.2, 64.9, 88.1, 108.2, 98.3]];
const LONDON = [[5.6, 5.8, 7.9, 10.5, 13.7, 16.8, 19, 18.7, 15.9, 12.3, 8.4, 5.9], [58.8, 45, 38.8, 42.3, 45.9, 47.3, 45.8, 52.8, 49.6, 65.1, 66.6, 57.1]];
const IRKUTSK = [[-17.6, -14.1, -5.5, 3.6, 10.4, 16.4, 19, 16.4, 9.5, 2, -7.6, -15.4], [14, 9, 12, 21, 36, 69, 107, 96, 53, 21, 20, 19]];
const MUMBAI = [[24.6, 25.3, 27.6, 28.8, 30.2, 29.3, 27.9, 27.8, 27.9, 29, 28, 25.8], [.2, .2, .1, .1, 7.3, 526.3, 919.9, 560.8, 383.5, 91.3, 11, 1.6]];
const KAUTOKEINO = [[-14.1, -13.7, -9.2, -3, 3.7, 9.9, 13.4, 11.1, 6, -1.2, -8.4, -11.8], [22.1, 19.4, 13.8, 17.5, 33.5, 58.5, 71.5, 64.8, 42.4, 31.3, 24.4, 25]];
// Verdenskart med klimasonene, og eventuelt steder oppå
const soner = (o = {}) => {
  const K = KARTET.kart.verden, y = b => kartPunkt("verden", b, 0)[1], bånd = [[90, 66.5, "bla"], [66.5, 40, "gronn"], [40, 23.5, "oransje"], [23.5, -23.5, "rod"], [-23.5, -40, "oransje"], [-40, -66.5, "gronn"], [-66.5, -90, "bla"]];
  const felt = bånd.map(([a, b, f], i) => { const y0 = i ? Math.max(0, y(a)) : 0, y1 = i === 6 ? K.h : Math.min(K.h, y(b)); return `<rect x="0" y="${rd(y0)}" width="${K.b}" height="${rd(Math.max(0, y1 - y0))}" fill="${FARGE[f]}" opacity=".32"/>` + (i < 4 ? `<text x="16" y="${rd((y0 + y1) / 2 + (i === 3 ? -22 : 9))}" font-size="25" font-weight="800" fill="var(--ink)" paint-order="stroke" stroke="var(--kort)" stroke-width="6">${["polar", "temperert", "subtropisk", "tropisk"][i]}</text>` : ""); }).join("") + `<path d="M0 ${rd(y(0))}H${K.b}" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="11 9"/><text x="${K.b - 14}" y="${rd(y(0) - 8)}" text-anchor="end" font-size="23" font-weight="800" fill="var(--ink)" paint-order="stroke" stroke="var(--kort)" stroke-width="6">ekvator</text>`;
  const k = F.kart("verden", { d: -1, ...o }), i = k.indexOf('<circle'), sted = o.punkt && i > 0 ? k.slice(i) : "</svg>", foran = o.punkt && i > 0 ? k.slice(0, i) : k.replace("</svg>", "");
  return foran + felt + sted;
};
// Sola midt på dagen i mars og september: samme lysbunt, ulik flate
const solstraaler = () => {
  const cx = 300, cy = 128, R = 96, x = y => cx - Math.sqrt(R * R - (y - cy) ** 2), bunt = (a, b, f) => [a, (a + b) / 2, b].map(y => `<path d="M66 ${y}H${rd(x(y) - 3)}" stroke="${FARGE[f]}" stroke-width="4" stroke-linecap="round"/>`).join("") + `<path d="M${rd(x(a))} ${a}A${R} ${R} 0 0 0 ${rd(x(b))} ${b}" stroke="${FARGE[f]}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  return F.svg(430, 250, `<circle cx="28" cy="${cy}" r="26" fill="${FARGE.gul}" stroke="var(--ink)" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${FARGE.bla}" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${cx - R} ${cy}H${cx + R}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 6"/>` + bunt(cy - 10, cy + 10, "rod") + bunt(cy - 88, cy - 68, "lilla") + F.tx(134, cy - 20, "ekvator", { s: 16, f: "rod" }) + F.tx(134, 28, "langt mot nord", { s: 16, f: "lilla" }) + F.tx(28, cy + 48, "sola", { s: 15 }), { alt: "Solstråler treffer ekvator rett på og dekker en liten flate. Langt mot nord treffer de på skrå og dekker en større flate.", maks: 420 });
};
// Høydesoner i Andes: fjellside med felt
const andes = () => {
  const S = [[0, 900, "Varm sone", "bananer, kakao", "27 °C", "rod"], [900, 2000, "Mild sone", "kaffe, mais", "20 °C", "oransje"], [2000, 3500, "Kjølig sone", "hvete, poteter, Quito", "14 °C", "gronn"], [3500, 4700, "Kald sone", "poteter, quinoa, lamaer", "7 °C", "turkis"], [4700, 6000, "Snø og is", "ingen dyrker noe her", "under 0 °C", "bla"]], H = 300, y = m => 286 - m / 6000 * 270, x = m => 30 + m / 6000 * 200;
  return F.svg(560, H, S.map(([a, b, n, d, t, f]) => `<path d="M${rd(x(a))} ${rd(y(a))}L${rd(x(b))} ${rd(y(b))}H238V${rd(y(a))}z" fill="${FARGE[f]}" opacity=".55" stroke="var(--ink)" stroke-width="1.5"/>` + `<path d="M238 ${rd(y(a))}H555" stroke="var(--ink)" stroke-width=".8" opacity=".4"/>` + F.tx(250, (y(a) + y(b)) / 2 - 2, n, { s: 16, a: "start" }) + F.tx(250, (y(a) + y(b)) / 2 + 15, d, { s: 13.5, a: "start", v: 500 }) + F.tx(552, (y(a) + y(b)) / 2 + 5, t, { s: 15, a: "end", v: 600 }) + F.tx(x(a) - 6 < 60 ? 24 : x(a) - 6, y(a) + (a ? 4 : 0), a ? tall(a) + " m" : "", { s: 13, a: "end", v: 600 })).join("") + F.tx(28, 298, "havet", { s: 13, a: "start", v: 600 }), { alt: "Høydesonene i Andes nær ekvator, fra varm sone ved havet til snø og is over 4 700 meter", maks: 540 });
};
// Treskifte: tre åkrer i tre år
const treskifte = () => {
  const rad = [["Vinterkorn", "Vårkorn", "Brakk"], ["Vårkorn", "Brakk", "Vinterkorn"], ["Brakk", "Vinterkorn", "Vårkorn"]], farge = { Vinterkorn: "gul", "Vårkorn": "gronn", Brakk: "brun" };
  const strå = (x, y, f) => [0, 1, 2, 3, 4, 5].map(i => `<path d="M${x + 14 + i * 17} ${y + 50}v-15m-4 5l4 -5l4 5m-8 -5l4 -5l4 5" stroke="${FARGE[f]}" stroke-width="2.4" fill="none"/>`).join("");
  return F.svg(480, 262, ["Åker A", "Åker B", "Åker C"].map((t, i) => F.tx(150 + i * 125, 20, t, { s: 16 })).join("") + rad.map((r, j) => F.tx(12, 66 + j * 78, "År " + (j + 1), { s: 16, a: "start" }) + r.map((t, i) => { const x = 93 + i * 125, y = 30 + j * 78; return `<rect x="${x}" y="${y}" width="114" height="68" rx="6" fill="${FARGE[farge[t]]}" opacity=".28" stroke="var(--ink)" stroke-width="1.5"/>` + (t === "Brakk" ? `<g fill="none" stroke="${FARGE.brun}" stroke-width="2.5" opacity=".8">${[0, 1, 2].map(k => `<path d="M${x + 12} ${y + 34 + k * 11}q11 -7 22 0t22 0t22 0t22 0"/>`).join("")}</g>` : strå(x, y + 14, t === "Vinterkorn" ? "oransje" : "gronn")) + F.tx(x + 57, y + 19, t, { s: 14 }); }).join("")).join(""), { alt: "Treskifte over tre år. Hvert år hviler én av de tre åkrene, og vinterkorn og vårkorn bytter plass.", maks: 460 });
};
// En tenkt by i middelalderen, sett ovenfra
const middelalderby = () => {
  const hus = (x, y, b, h, f = "brun") => `<g transform="translate(${x} ${y})"><rect width="${b}" height="${h}" fill="${FARGE[f]}" opacity=".75" stroke="var(--ink)" stroke-width="1.2"/><path d="M0 ${h / 2}H${b}" stroke="var(--ink)" stroke-width="1.2"/></g>`;
  const nr = (n, x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.2"/>` + F.tx(x, y + 6, n, { s: 17 });
  let u = `<rect width="560" height="360" rx="12" fill="${FARGE.gronn}" opacity=".22"/>`;
  // åkrer utenfor muren
  for (const [x, y, f] of [[14, 16, "gul"], [14, 92, "gronn"], [14, 168, "brun"]]) u += `<rect x="${x}" y="${y}" width="76" height="66" fill="${FARGE[f]}" opacity=".45" stroke="var(--ink)" stroke-width="1"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${x + 6} ${y + 10 + i * 12}h64" stroke="var(--ink)" stroke-width=".8" opacity=".5"/>`).join("");
  // elva
  u += `<path d="M560 236C470 226 420 292 330 300S150 314 0 296V360H560z" fill="${FARGE.bla}" opacity=".55"/>`;
  // muren med port og tårn
  const mur = "M126 262V110Q126 34 206 34H390Q474 34 474 112V214";
  u += `<path d="${mur}" fill="none" stroke="var(--ink)" stroke-width="13"/><path d="${mur}" fill="none" stroke="${FARGE.graa}" stroke-width="9"/>` + [[126, 100], [176, 40], [300, 34], [420, 40], [474, 120], [474, 210], [126, 258]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${FARGE.graa}" stroke="var(--ink)" stroke-width="2"/>`).join("");
  // vei inn gjennom porten
  u += `<path d="M96 176C150 170 200 178 262 172S330 210 322 270" fill="none" stroke="#e9d6a6" stroke-width="17"/><path d="M262 172C320 160 400 150 440 120" fill="none" stroke="#e9d6a6" stroke-width="12"/><rect x="117" y="162" width="18" height="26" fill="${FARGE.brun}" stroke="var(--ink)" stroke-width="2"/>`;
  // torget
  u += `<ellipse cx="272" cy="172" rx="48" ry="32" fill="#e9d6a6" stroke="var(--ink)" stroke-width="1.2"/>` + [[248, 160, "rod"], [272, 152, "bla"], [292, 166, "oransje"], [262, 180, "lilla"]].map(([x, y, f]) => `<path d="M${x} ${y}l9 -8l9 8v7h-18z" fill="${FARGE[f]}" stroke="var(--ink)" stroke-width="1.2"/>`).join("");
  // kirken som kors
  u += `<path d="M330 78h28v-16h22v16h40v22h-40v16h-22v-16h-28z" fill="${FARGE.graa}" stroke="var(--ink)" stroke-width="2"/><rect x="322" y="74" width="22" height="30" fill="${FARGE.lilla}" opacity=".8" stroke="var(--ink)" stroke-width="2"/>`;
  // hus
  u += [[152, 118, 22, 30], [180, 112, 22, 32], [208, 116, 22, 30], [152, 200, 24, 32], [182, 204, 24, 30], [212, 208, 24, 32], [150, 72, 40, 20], [204, 66, 40, 20], [256, 66, 38, 22], [246, 112, 22, 24], [276, 108, 24, 26], [352, 178, 24, 32], [382, 172, 24, 34], [412, 166, 24, 34], [350, 130, 40, 20]].map(([x, y, b, h], i) => hus(x, y, b, h, i % 3 === 1 ? "oransje" : "brun")).join("");
  // brygge og skip
  u += `<rect x="256" y="264" width="140" height="15" fill="${FARGE.brun}" stroke="var(--ink)" stroke-width="1.5"/>` + [[270, 308], [356, 304]].map(([x, y]) => `<path d="M${x} ${y}h56q-6 17 -18 17h-20q-12 0 -18 -17z" fill="${FARGE.brun}" stroke="var(--ink)" stroke-width="1.8"/><path d="M${x + 28} ${y}v-28" stroke="var(--ink)" stroke-width="2.5"/><path d="M${x + 12} ${y - 24}h32v17h-32z" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/>`).join("");
  return F.svg(560, 360, u + nr("1", 126, 196) + nr("2", 304, 192) + nr("3", 398, 62) + nr("4", 193, 156) + nr("5", 236, 284) + nr("6", 474, 164) + nr("7", 52, 125), { alt: "En tenkt middelalderby sett ovenfra med bymur, port, torg, kirke, håndverkergate, brygge og åkrer utenfor", maks: 560 });
};
// To flåter: ett lite skip for hvert skip
const flaater = () => {
  const s = (x, y, f, k = 1) => `<path d="M${rd(x)} ${rd(y)}h${rd(9 * k)}l${rd(-2 * k)} ${rd(3 * k)}h${rd(-5 * k)}zM${rd(x + 4 * k)} ${rd(y - 1 * k)}v${rd(-6 * k)}l${rd(4 * k)} ${rd(5 * k)}z" fill="${FARGE[f]}"/>`; let u = "";
  for (let i = 0; i < 250; i++) u += s(20 + (i % 25) * 19, 52 + Math.floor(i / 25) * 14, "rod", 1.25);
  for (let i = 0; i < 3; i++) u += s(20 + i * 19, 238, "bla", 1.25);
  return F.svg(500, 254, F.tx(18, 26, "Zheng He, 1405: rundt 250 skip", { s: 17, a: "start", f: "rod" }) + F.tx(18, 218, "Columbus, 1492: 3 skip", { s: 17, a: "start", f: "bla" }) + u, { alt: "250 små skip for flåten til Zheng He og tre skip for Columbus", maks: 480 });
};
// En kjede av mennesker, én for hver generasjon
const generasjoner = () => {
  const n = 27, u = Array.from({ length: n }, (_, i) => { const r = Math.floor(i / 9), k = r % 2 ? 8 - i % 9 : i % 9, x = 34 + k * 54, y = 34 + r * 74, f = i === 0 ? "rod" : i === n - 1 ? "bla" : "graa"; return `<circle cx="${x}" cy="${y}" r="9" fill="${FARGE[f]}"/><path d="M${x} ${y + 11}v20M${x - 27} ${y + 21}Q${x} ${y + 9} ${x + 27} ${y + 21}M${x} ${y + 31}l-8 15M${x} ${y + 31}l8 15" stroke="${FARGE[f]}" stroke-width="5" stroke-linecap="round" fill="none"/>`; }).join("");
  return F.svg(500, 244, u + F.tx(54, 26, "du", { s: 15, f: "rod", a: "start" }) + F.tx(484, 238, "1349", { s: 16, f: "bla", a: "end" }), { alt: "27 mennesker som holder hverandre i hendene i tre rader, fra deg til en som levde i 1349", maks: 480 });
};
// Kart over de store reisene
const RUTE = {
  columbus: { p: [[37, -7], [28, -17], [26, -40], [24, -74]], farge: "rod" },
  gama: { p: [[38, -10], [15, -22], [-8, -26], [-30, -15], [-36, 18], [-26, 36], [-4, 42], [11, 74]], farge: "bla" },
  zheng: { p: [[31, 122], [22, 117], [11, 110], [2, 104.5], [6, 94], [7, 80], [12, 72], [12, 52], [2, 47], [-3, 41]], farge: "oransje" }
};
// Brikker under hverandre, uten piler
const brikker = (l, farger) => F.flyt(l, { farger, d: -1 }).replace(/<i aria-hidden="true">↓<\/i>/g, "");
const ORDLISTA = {
  angrerett: "Retten til å sende tilbake noe du har kjøpt på nett og få pengene igjen. Vanligvis 14 dager.",
  anonym: "Når ingen får vite hvem du er.",
  antisemittisme: "Hat og fordommer mot jøder.",
  apartheid: "Systemet i Sør-Afrika fra 1948 til 1990-årene, der staten skilte folk etter hudfarge.",
  asyl: "Beskyttelse i et annet land for den som er i fare i hjemlandet.",
  "befolkningstetthet": "Hvor mange mennesker det bor på hver kvadratkilometer.",
  blokade: "Å stenge et land eller en havn, så varer og folk ikke kommer fram.",
  boikott: "Å la være å kjøpe eller bruke noe for å protestere.",
  budsjett: "En plan for inntekter og utgifter.",
  delta: "Flatt og fruktbart land der en elv deler seg før den når havet.",
  demokrati: "Folkestyre. Folket velger hvem som skal bestemme, og kan bytte dem ut.",
  diktatur: "En styreform der én person eller en liten gruppe har all makt.",
  diskriminering: "Å behandle noen dårligere uten god grunn, for eksempel på grunn av kjønn eller hudfarge.",
  drøfte: "Å se en sak fra flere sider og gi grunner for det du kommer fram til.",
  ekvator: "Den tenkte linjen rundt midten av jorda. Den deler jorda i den nordlige og den sørlige halvkule.",
  embetsmann: "En som arbeidet for kongen, for eksempel en prest, dommer eller offiser.",
  enevelde: "En styreform der kongen har all makt alene.",
  fakta: "Noe som kan sjekkes og vise seg å være sant.",
  folkeavstemning: "Når alle med stemmerett får svare direkte på et spørsmål.",
  folkesuverenitet: "Tanken om at all makt kommer fra folket.",
  fordom: "En mening om noen du ikke kjenner, bare fordi de hører til en gruppe.",
  grunnlov: "Den viktigste loven i et land. Alle andre lover må passe med den.",
  hansaen: "Et forbund av tyske handelsbyer i middelalderen, med et kontor på Bryggen i Bergen.",
  havstrøm: "Vann i havet som hele tiden beveger seg i en bestemt retning.",
  høyslette: "Et stort og ganske flatt område som ligger høyt over havet.",
  influenser: "En som har mange følgere i sosiale medier og kan påvirke hva de gjør og kjøper.",
  ingress: "De første linjene i en nyhetssak. De sier det viktigste kort.",
  inntekt: "Penger du får inn.",
  karavane: "En gruppe som reiser sammen, ofte med dyr som bærer varene.",
  kilde: "Noe eller noen vi får kunnskap fra, for eksempel et brev, en ting eller en person.",
  klima: "Hvordan været pleier å være på et sted, målt over mange år.",
  klimasone: "Et belte rundt jorda der klimaet ligner.",
  koloni: "Et område som blir styrt av et annet land, som ofte ligger langt unna.",
  laug: "En forening for håndverkere i samme fag i middelalderen.",
  "ledende spørsmål": "Et spørsmål som dytter deg mot et bestemt svar.",
  likestilling: "At alle har like rettigheter og like muligheter.",
  likeverd: "At alle mennesker er like mye verdt.",
  livegen: "En bonde som var bundet til jorda og ikke kunne flytte uten lov fra herren.",
  menneskerettigheter: "Rettigheter alle har fordi de er mennesker.",
  middelalderen: "Tida mellom oldtida og nyere tid, omtrent fra år 500 til 1500.",
  monsun: "En vind som skifter retning med årstidene og gir regntid og tørketid.",
  oase: "Et sted i ørkenen der det finnes vann og kan vokse planter.",
  oldtida: "Tida fra de første skriftspråkene til omtrent år 500.",
  orkan: "En svært kraftig storm. Over varmt hav kan den få enorm styrke.",
  parlamentarisme: "At regjeringen må ha støtte i, eller bli godtatt av, Stortinget.",
  permafrost: "Jord som er frossen hele året.",
  plantasje: "En stor gård som dyrker én vekst for salg, for eksempel sukker eller kaffe.",
  pressefrihet: "At aviser og andre medier kan skrive uten at staten bestemmer over dem.",
  prosentpoeng: "Forskjellen mellom to prosenttall. Fra 25 til 40 prosent er det 15 prosentpoeng.",
  rasisme: "Å behandle eller omtale noen som mindre verdt på grunn av hudfarge, opphav eller kultur.",
  redaktør: "Den som har ansvaret for alt som står i en avis.",
  reformasjonen: "Da kirken ble delt på 1500-tallet, og Norge gikk fra å være katolsk til å bli luthersk.",
  regnskap: "En oversikt over penger som er kommet inn og gått ut.",
  rettssikkerhet: "At alle får en rettferdig behandling i retten, og at ingen straffes uten lov og dom.",
  riksråd: "En gruppe mektige menn som styrte sammen med kongen i middelalderen.",
  råstoff: "Noe fra naturen som brukes til å lage varer, for eksempel bomull, olje eller malm.",
  samehets: "Hat og fordommer mot samer.",
  savanne: "Gresslette med spredte trær i den tropiske sonen, med regntid og tørketid.",
  selvbilde: "Hvordan du ser på deg selv.",
  silkeveien: "Handelsveiene mellom Kina og landene ved Middelhavet.",
  stemmerett: "Retten til å stemme ved valg.",
  styresett: "Måten et land blir styrt på. Kalles også styreform.",
  svartedauden: "Pesten som kom til Norge i 1349 og drepte svært mange i Europa.",
  tilpasning: "Hjelp som gjør at alle får de samme mulighetene.",
  tundra: "Kalde områder uten trær, der bare mose, lyng og lave planter vokser.",
  union: "Når to eller flere land har felles konge eller styrer noe sammen.",
  urbanisering: "At flere og flere flytter fra landsbygda til byene.",
  urfolk: "Folk som bodde i et område før andre kom og tok makten der, og som har egen kultur og eget språk.",
  utgift: "Penger du må betale.",
  utvalg: "De få som blir spurt i en undersøkelse, og som skal svare for hele gruppa.",
  ytringsfrihet: "Retten til å si og skrive det du mener.",
  århundre: "Hundre år."
};
bok("samfunn-6", {
  navn: "Samfunnsfag 6", under: "Verden, middelalderen og veien til demokrati",
  fag: ["samfunn"], trinn: 6, sett: ["samfunn-7"], tegn: ["tro", "jord", "rom", "natur"],
  om: "Hvorfor er det frost i Kautokeino og badevær i Buenos Aires på samme dag? Hvordan havnet en Buddha-figur fra India i jorda i Sverige? Og hvorfor måtte halvparten av folket vente i 99 år på å få stemme?\n\nDenne boka tar deg med til Afrika, Asia og Amerika, langs Silkeveien og over Atlanterhavet, inn i en middelalderby og til Eidsvoll i 1814. Du lærer å lese kart, klimadiagrammer og gamle kilder, å gjøre dine egne undersøkelser og å sjekke om en nyhet er sann. Boka har fortellinger, forklaringer, oppgaver på fem nivåer, fasit og ordliste.",
  forside: () => F.kart("verden", { d: -1, farg: { NO: "rod", EG: "oransje", ML: "oransje", KE: "oransje", CN: "gul", IN: "gul", UZ: "gul", IQ: "gul", MX: "gronn", PE: "gronn", BR: "gronn", CA: "gronn" }, linje: [{ p: [[34.3, 108.9], [40, 94], [39.7, 67], [33.3, 44.4], [41, 29], [45.4, 12.3]], farge: "lilla", pil: false }, { p: [[37.2, -7], [28, -16], [24, -74]], farge: "rod" }, { p: [[38.7, -9.1], [15, -20], [-20, -15], [-35.5, 18], [-15, 42], [11.3, 75.8]], farge: "bla" }], maks: 900 }),
  ord: ORDLISTA
}, () => [

/* ==================== 1 VERDEN PÅ KARTET ==================== */
{
  navn: "Verden på kartet",
  f: soner({ punkt: [["Kautokeino", 69, 23, "ink"], ["Mumbai", 19.1, 72.9, "ink"], ["Quito", -.2, -78.5, "ink"], ["Buenos Aires", -34.6, -58.4, "ink"]] }),
  laer: ["Forklare forskjellen på vær og klima, og hvorfor jorda har klimasoner", "Lese klimadiagrammer og tematiske kart", "Finne land, byer, elver og fjell i Afrika, Asia, Nord-Amerika og Sør-Amerika", "Forklare hvordan naturen påvirker hvordan folk bor og lever, og hva mennesker selv kan endre", "Fortelle om folk og land uten å gjøre dem likere enn de er"],
  inn: [
    `Det er 15. januar, og klokka er tolv i Norge.

    I **Kautokeino** er Ánte ute i friminuttet. Gradestokken viser 14 minusgrader, og snøen knirker under støvlene. Sola har så vidt vist seg over åsen.

    I **Mumbai** i India er klokka halv fem om ettermiddagen. Meera spiller cricket i T-skjorte i en bakgate. Det er nesten 30 grader, og det har ikke regnet på over to måneder.

    I **Quito** i Ecuador er klokka seks om morgenen. Mateo tar på seg jakka før han går til skolebussen. Det er 9 grader nå, men det blir 20 til lunsj. Slik er det i juli også.

    I **Buenos Aires** i Argentina er klokka åtte. Valentina sover lenge, for hun har sommerferie. I dag skal familien bade.`,
    `Barna er funnet på, men klokkeslettene og temperaturene er slik de pleier å være. Fire barn på samme klode, på samme tid, og likevel er dagene deres helt ulike. Hvorfor er det slik? Og hva gjør det med måten folk bor, spiser og arbeider på? Det er spørsmålene i dette kapitlet.`,
    { snakk: "Hva ville du ha byttet med Ánte, Meera, Mateo eller Valentina, hvis dere kunne bytte én dag? Hva tror du de ville ha lurt mest på hos deg?" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Vær, klima og klimasoner", ferd: ["sf6-klimasoner"], km: "KM14688", inn: [
    `### Været i dag, klimaet hele livet
    **Vær** er det du ser ut av vinduet: regn nå, sol om en time. **Klima** er hvordan været *pleier* å være på et sted. For å finne klimaet måler folk temperatur og nedbør hver eneste dag i 30 år, og så regner de ut gjennomsnittet.

    Du kan tenke på det slik: Været bestemmer hvilken jakke du tar på deg i dag. Klimaet bestemmer hvilke jakker du har i skapet.

    Derfor kan ikke én kald sommerdag fortelle at klimaet er kaldt. Én dag er vær. Det er bare et lite frimerke i et svært album.`,
    `### Hvorfor er det varmest ved ekvator?
    **Ekvator** er en tenkt strek midt rundt jorda, like langt fra Nordpolen som fra Sørpolen. Der står sola høyt på himmelen midt på dagen hele året, og lyset treffer nesten rett ned. Lenger mot nord og sør kommer lyset mer på skrå. Da blir den samme mengden lys spredt over et større stykke av bakken, og hver flekk får mindre varme.`,
    { f: solstraaler(), t: "To like brede bunter med sollys. Hvilken bunt dekker det største stykket av jorda? Det stykket får minst varme på hver flekk." },
    `I mars og september, når dag og natt er like lange, må det samme sollyset dekke dobbelt så stor flate på 60 grader nord som ved ekvator. På 60 grader nord ligger Oslo og Bergen.`,
    { gjor: "Hold en lommelykt rett over et ark i et mørkt rom, og tegn rundt den lyse flekken. Hold så lykta like langt unna, men på skrå. Tegn rundt den nye flekken. Hvilken flekk er størst? Hvilken er lysest? Forklar for noen hva dette har å gjøre med Nordpolen.", navn: "Lag ditt eget ekvatorlys" },
    `### Fire klimasoner
    Fordi sola varmer så ulikt, deler vi jorda i belter som vi kaller **klimasoner**. På kartet i starten av kapitlet ser du at de samme beltene kommer to ganger: én gang nord for ekvator og én gang sør for ekvator.`,
    { tab: [["Sone", "Slik er klimaet", "Natur du kan finne", "Steder"], ["**Tropisk**", "Varmt hele året. Noen steder regner det nesten hver dag, andre steder er det regntid og tørketid.", "Regnskog, savanne", "Singapore, Nairobi, Mumbai"], ["**Subtropisk**", "Varme somre og milde vintre.", "Middelhavsskog, ørken", "Roma, Kairo, Cape Town"], ["**Temperert**", "Fire årstider. Kaldere vintre jo lenger fra havet du er.", "Løvskog, barskog, gressletter", "Oslo, London, Irkutsk"], ["**Polar**", "Kaldt hele året. Den varmeste måneden er under 10 grader.", "Tundra, is", "Longyearbyen, Antarktis"]], t: "De fire klimasonene. Finn hver av dem på kartet, både nord og sør for ekvator." },
    `Grensene på kartet er trukket med linjal. I virkeligheten går sonene gradvis over i hverandre, og både hav, vind og fjell flytter på dem.

    På halvkula sør for ekvator er årstidene motsatt av våre. Når det er vinter i Norge, er det sommer i Argentina, Sør-Afrika og Australia. Det er derfor Valentina har sommerferie i januar.`,
    { tenk: "Finn kloden eller et kart. Hvilken klimasone ligger Madagaskar i? Hva med Japan, Island og New Zealand?", svar: "Madagaskar: mest tropisk. Japan: subtropisk i sør og temperert i nord. Island: temperert, helt på grensen til polar. New Zealand: temperert (den nordligste delen er subtropisk)." },
    `### Et helt år i én figur
    Et **klimadiagram** viser temperaturen og nedbøren på et sted gjennom et gjennomsnittlig år. Bokstavene under er månedene, fra januar til desember. Den røde linja er temperaturen, og den leser du av til venstre. De blå søylene er nedbøren, altså regn og snø, og dem leser du av til høyre.`,
    { eks: "Slik leser du klimadiagrammet for **Roma**, hovedstaden i Italia.", f: klima(...ROMA, { alt: "Klimadiagram for Roma" }), los: ["Begynn med den røde linja. Den er lavest i januar, rundt 8 grader, og høyest i august, rundt 26 grader. Vinteren er altså mild, og sommeren er varm.", "Se på søylene. Den høyeste står over november, litt over 100 mm. Den laveste står over juli, rundt 20 mm.", "Sett de to sammen: Det er *varmt og tørt* om sommeren og *mildt og vått* om vinteren. Slik er klimaet rundt hele Middelhavet.", "Spør til slutt hva det betyr for folk. Når det er varmest, regner det minst. Da må bøndene samle vann om vinteren og vanne om sommeren."] },
    { visste: "Når vi sier at det har kommet 1 mm regn, betyr det at vannet ville ha stått 1 mm høyt hvis det ikke rant bort. Det er nøyaktig én liter på hver kvadratmeter. I Bergen kommer det rundt 2 500 mm i året. Det er 2 500 liter på et sted som er så stort som et lite bord!", navn: "Hva er en millimeter regn?" },
    `### Samme bredde, helt ulik vinter
    London i Storbritannia og Irkutsk i Russland ligger nesten like langt nord. Da burde de vel ha samme klima? Se på diagrammene.`,
    { rad: [{ f: klima(...LONDON, { alt: "Klimadiagram for London" }), t: "London, 52 grader nord" }, { f: klima(...IRKUTSK, { alt: "Klimadiagram for Irkutsk" }), t: "Irkutsk, 52 grader nord" }], t: "I juli er det 19 grader begge steder. Men se på januar!" },
    `Forklaringen er havet. Vann blir sakte varmt om sommeren og sakte kaldt om vinteren. Et sted ved kysten får derfor milde vintre og kjølige somre: **kystklima**. Irkutsk ligger midt inne i Asia, godt over 150 mil fra nærmeste hav. Der er det **innlandsklima**, med iskald vinter og varm sommer.

    Slik kan du forklare hvorfor et sted er varmere eller kaldere enn du skulle tro:
    - **Hav eller innland.** Havet jevner ut forskjellen mellom sommer og vinter.
    - **Høyde over havet.** Det blir omtrent 6 grader kaldere for hver 1 000 meter du går opp. Mateos by Quito ligger nesten på ekvator, men 2 850 meter over havet. Derfor er det rundt 14 grader hele året.
    - **Havstrømmer.** En **havstrøm** er havvann som beveger seg i en bestemt retning. En varm strøm fra Atlanterhavet følger kysten av Norge. Derfor er havnene i Nord-Norge isfrie om vinteren, enda de ligger lenger nord enn store deler av Sibir.`,
    { feil: "«Norge ligger så langt nord at vi har polarklima.»", rett: "Det meste av Norge har temperert klima, takket være det varme havvannet. Bare Svalbard, Jan Mayen og de høyeste fjellene er så kalde at vi regner dem som polare." },
    `### Klimaet merkes i hverdagen
    Folk er flinke til å tilpasse seg. Se på hus rundt om i verden, så ser du klimaet:`,
    { tab: [["Utfordringen", "Hva folk har funnet på", "Eksempel"], ["Mye snø", "Bratte tak, så snøen glir av", "Gamle gårdshus i Shirakawa i Japan"], ["Sterk sol", "Tykke, lyse vegger, små vinduer og hvile midt på dagen", "Landsbyer i Hellas og Marokko"], ["Flom i regntida", "Hus på høye påler, så vannet går under", "Landsbyer ved Tonlé Sap i Kambodsja"], ["Bakke som er frossen året rundt", "Hus på påler, så varmen fra huset ikke smelter bakken", "Longyearbyen på Svalbard"]], t: "Hus på påler finnes både der det er varmest og der det er kaldest, men av helt ulike grunner." },
    `Bakke som er frossen hele året, heter **permafrost**. Der vokser det **tundra**: mose, lav og lave busker, men ingen skog.

    Klimaet bestemmer også mye om maten. Ris trenger varme og mye vann, hvete tåler tørrere og kjøligere vær, og på tundraen har folk levd av reindrift, fangst og fiske.

    Men naturen bestemmer ikke alt. Mennesker leder vann til ørkenen, bygger drivhus på Island som varmes av jordas egen varme, og kjøler ned hus i Dubai. Naturen setter noen grenser. Hva folk får til innenfor dem, og hvem som har råd til det, avgjør mennesker.`,
    `### Når klimaet endrer seg
    I dag blir klimaet på jorda varmere, mest fordi mennesker brenner kull, olje og gass. Isbreer på land smelter, og vannet renner ut i havet. Da stiger havet, og flate øyer og lave kyster kan bli oversvømt. Noen steder må folk flytte. Andre steder blir tørken lengre, eller regnet kraftigere. De som merker det mest, er ofte de som har minst å bygge seg vern for.`,
    { regel: "**Vær** er i dag. **Klima** er gjennomsnittet over mange år. Klimaet på et sted kommer an på hvor langt det er fra ekvator, hvor nær havet det ligger, og hvor høyt det ligger. I klimadiagrammet leser du først linja og så søylene." }
  ], oppg: [
    { grad: 1, sp: "Vær eller klima?\n\na) Det regnet på 17. mai i fjor.\n\nb) Somrene i Roma er varme og tørre.\n\nc) I morgen blåser det opp til storm.\n\nd) I Kautokeino er januar vanligvis den kaldeste måneden.", svar: "a) vær, b) klima, c) vær, d) klima" },
    { grad: 2, sp: "Se på klimadiagrammet for Roma. Hvilke tre måneder har minst nedbør? Hvilke tre har mest?", svar: "Minst: juni, juli og august. Mest: oktober, november og desember." },
    { grad: 3, sp: "Se på diagrammene for London og Irkutsk. a) Omtrent hvor stor er temperaturforskjellen mellom byene i januar? b) Hvilken by har mest regn i juli? c) Forklar med egne ord hvorfor vintrene er så ulike.", svar: "a) Rundt 23 grader (6 grader i London og −18 i Irkutsk). b) Irkutsk, med rundt 107 mm. c) London ligger ved havet, som varmer om vinteren. Irkutsk ligger langt inne i landet, der det ikke er noe hav som jevner ut." },
    { grad: 4, sp: "Nede ved kysten er det 28 grader. En landsby ligger 2 000 meter høyere oppe. Omtrent hvor varmt er det der?", svar: "Rundt 16 grader. Det blir omtrent 6 grader kaldere for hver 1 000 meter: 28 − 6 − 6 = 16." },
    { grad: 4, sp: "Her er tallene for et sted. Tegn et klimadiagram i ruteboka, og skriv hva slags klima det er.", f: F.tabell([["", "J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["°C", "14", "16", "18", "22", "26", "28", "29", "29", "28", "25", "20", "16"], ["mm", "5", "4", "6", "1", "0", "0", "0", "0", "0", "1", "4", "3"]]), svar: "Varmt hele året, svært varm sommer og nesten ikke regn: ørkenklima. Tallene er fra Kairo i Egypt.", bred: true },
    { grad: 5, sp: "Hus på påler finnes både i Longyearbyen og ved sjøen Tonlé Sap i Kambodsja. Forklar hvorfor folk har valgt det samme, men av ulike grunner. Finn på et tredje sted i verden der det kunne være lurt, og begrunn det.", linjer: 5, svar: "For eksempel: I Longyearbyen skal ikke varmen fra huset smelte den frosne bakken, for da synker huset. I Kambodsja skal vannet kunne gå under huset i regntida. Et tredje sted kan være en lav øy eller en elvebredd der det ofte er flom." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Afrika", ferd: ["sf6-afrika"], km: "KM14688", inn: [
    `På mange verdenskart ser Afrika ut til å være omtrent like stort som Grønland. I virkeligheten er Afrika 14 ganger så stort. Du kunne ha lagt hele Kina, hele USA og hele India inn i Afrika, og fortsatt hatt plass til overs. Skal du si noe om Afrika, bør du derfor begynne med å spørre: Hvor i Afrika?`,
    { f: F.kart("afrika", { d: -1, farg: { MA: "oransje", EG: "gul", NG: "gronn", ET: "rosa", KE: "rod", ZA: "lilla", MG: "turkis", CI: "brun", GH: "bla", CD: "graa" }, navn: ["MA", "EG", "NG", "ET", "KE", "ZA", "MG", "GH"], tekst: [["Middelhavet", 35.6, 18], ["Atlanterhavet", -8, -8], ["Det indiske", -4, 52], ["hav", -7, 52], ["DR Kongo", -3, 23.5, "ink"]], maks: 520 }), t: "Ti av de 54 landene i Afrika har fått farge. Bruk Egypt, Nigeria, Kenya, Sør-Afrika og Madagaskar som holdepunkter når du skal finne de andre. Det brune landet er Elfenbenskysten." },
    `### Fra ørken til regnskog og tilbake
    Ekvator går tvers over Afrika. Det gjør kartet ganske lett å huske, for naturen kommer i belter som speiler seg. Midt på, rundt elva **Kongo**, ligger en av verdens største regnskoger. Går du nordover eller sørover derfra, blir det tørrere. Først kommer **savannen**, som er gress med spredte trær. Den har én regntid og én tørketid. Så kommer ørkenen: **Sahara** i nord, som er verdens største varme ørken, og **Namib** og **Kalahari** i sør. Aller lengst nord og aller lengst sør er det middelhavsklima, med vinmarker og appelsintrær.`,
    { f: F.kart("afrika", { d: -1, elver: ["Nilen", "Kongo", "Niger"], fjell: ["Atlas", "Den etiopiske høysletta"], tekst: [["SAHARA", 23, 10, "oransje", 15], ["savanne", 12, 12, "gronn", 13], ["regnskog", -1, 21, "gronn", 13], ["savanne", -12, 26, "gronn", 13], ["Kalahari", -24, 21, "oransje", 13]], punkt: [["Kairo", 30, 31.2, "rod"], ["Lagos", 6.5, 3.4, "rod", "v"], ["Nairobi", -1.3, 36.8, "rod"], ["Kilimanjaro", -4.6, 37.4, "bla"], ["Addis Abeba", 9, 38.7, "rod", "v"], ["Johannesburg", -26.2, 28, "rod"]], linje: [{ p: [[0, -16], [0, 0], [0, 20], [0, 50]], farge: "rod", stiplet: true, pil: false }], maks: 520 }), t: "Den røde, stiplede linja er ekvator. Hvilken by ligger nærmest den? Hvilke byer ligger ved en stor elv?" },
    { tenk: "Følg Nilen på kartet fra Øst-Afrika til Middelhavet. Hvilken natur renner den gjennom på den siste halvdelen? Hvorfor kan det likevel bo folk der?", svar: "Den renner gjennom Sahara. Folk kan bo langs elva fordi den bringer vann fra områder lenger sør, der det regner mye." },
    `### Elva alle trenger
    **Nilen** er rundt 6 700 kilometer lang og blir vanligvis regnet som verdens lengste elv. Nesten hele Egypt er ørken, og derfor bor de aller fleste av landets mer enn 100 millioner innbyggere på en smal, grønn stripe langs elva. Slik henger natur og mennesker sammen mange steder i verden:`,
    { f: F.flyt(["Elva gir vann og god jord", "Folk kan dyrke mye mat", "Mange kan bo tett", "Byer vokser fram"], { d: -1 }) },
    `Men elva går gjennom mange land, og alle trenger vannet. I september 2025 åpnet Etiopia en svær demning i den største av elvene som blir til Nilen. Den gir strøm til et land der millioner av hus har manglet det. Lenger nede ved elva er Egypt og Sudan bekymret for å få mindre vann, særlig i tørre år. Hvem har rett til å bestemme over en elv som renner gjennom flere land? Det krangler landene om, og det finnes gode grunner på begge sider.`,
    `### Verdens yngste verdensdel
    I 2025 bodde det rundt 1,5 milliarder mennesker i Afrika. Halvparten av dem er under 20 år. I Norge er den midterste alderen rundt 40. Det betyr mange skolebarn, mange nye ideer og mange som snart skal ha jobb.

    Flere og flere bor i by. **Kairo** er en av de ti største byene i verden, og **Lagos** er en av dem som vokser raskest. Når folk flytter fra landet til byene, kaller vi det **urbanisering**. Her møter du to barn på en helt vanlig skoledag:`,
    { rad: [{ f: F.ark("**Zainab, 12 år, Lagos i Nigeria**\n\nHun står opp klokka fem for å rekke skolebussen før den verste trafikken. På skolen snakker hun engelsk, hjemme yoruba, og med vennene en blanding. Etter leksene ser hun film. Nigeria lager flere filmer enn de fleste land i verden, og filmbransjen har fått navnet *Nollywood*.", { farge: "bla" }) }, { f: F.ark("**Abel, 11 år, en landsby i Etiopia**\n\nHan bor 2 400 meter over havet, der lufta er kjølig om morgenen. Etter skolen hjelper han til med geitene og kaffebuskene. Til middag er det *injera*, en myk pannekake av kornet teff. Han lærer å skrive med over 200 tegn, i en egen skrift som har vært i bruk i over 1 600 år.", { farge: "gronn" }) }], t: "Zainab og Abel er tenkte barn, men dagene er satt sammen av det som er vanlig der de bor." },
    { visste: "I Etiopia har året 13 måneder! De tolv første har 30 dager hver, og den siste har fem eller seks. Kalenderen ligger dessuten sju til åtte år bak vår. Da vi skrev september 2026, feiret etiopierne nyttår og begynte på år 2019." },
    `### Fra kakaobønne til sjokolade
    Elfenbenskysten i Vest-Afrika dyrker nesten fire av ti kakaobønner i hele verden (2023/24). Kakaotrær trenger varme, regn og skygge, og alt det finnes i det tropiske beltet nær ekvator. Kakaobønner er et **råstoff**: noe som kommer fra naturen, og som brukes til å lage noe annet.

    De fleste bønnene sendes ut av landet før de blir sjokolade. Den som bare selger råstoffet, får en liten del av pengene. Mye mer tjenes av dem som lager sjokoladen, pakker den, reklamerer for den og selger den. Derfor bygger Elfenbenskysten og Ghana nå flere egne fabrikker.`,
    { eks: "Hvorfor er det så vanskelig å bli rik av å selge kakaobønner? Slik kan du forklare det i flere ledd.", navn: "Slik forklarer du en årsak", los: ["*Begynn med naturen:* Kakao kan bare dyrkes i varme, fuktige land nær ekvator.", "*Legg til det mennesker har gjort:* I kolonitiden bygde europeerne opp landbruket for å få råstoffer til egne fabrikker.", "*Si hva det fører til i dag:* Landet selger bønner billig og kjøper ferdige varer dyrt. Faller prisen på kakao, får hele landet mindre penger.", "*Avslutt med hva som kan endre det:* Egne fabrikker, bedre betaling til bøndene og flere ting å selge enn én vare."] },
    `### Da Europa delte opp Afrika
    Afrika har hatt store riker, handelsbyer og universiteter lenge før europeerne kom. Du kan lese om kong Mansa Musa og byen Timbuktu i neste kapittel. Så, i 1884 og 1885, møttes utsendinger fra 14 land i Berlin. Nesten alle landene var europeiske, og også unionen Sverige–Norge var med. De ble enige om regler for hvordan Afrika skulle deles. Ingen afrikanere var invitert.

    På få tiår var nesten hele verdensdelen gjort til **kolonier**, altså områder som blir styrt av et annet land. Folk mistet jorda si, måtte betale skatt til fremmede herrer og ble mange steder tvunget til å arbeide. De som gjorde motstand, ble møtt med våpen. Etiopia klarte å stå imot: I 1896 vant hæren deres over Italia ved byen Adwa.

    Etter 1950 ble land etter land selvstendige, noen etter forhandlinger og noen etter lange kriger. **Ghana** ble fritt i 1957. I 1960 ble hele 17 land i Afrika selvstendige på ett år.`,
    { tenk: "Se på grensene på kartet over Afrika. Noen er helt rette. Hvorfor er de det, tror du? Hvilke problemer kan det gi?", svar: "Mange grenser ble trukket på et kart av europeere, uten hensyn til folkene som bodde der. Ett folk kunne bli delt mellom flere land, og folk med ulike språk kunne havne i samme land." },
    `Sporene er lette å høre. I Senegal er fransk skolespråket, i Kenya engelsk og i Angola portugisisk. Men i Afrika snakker folk også rundt 2 000 egne språk, som swahili, hausa, amharisk og zulu. Mange barn kan tre eller fire språk før de er ti år.

    Afrika i dag har både rike og fattige, slik andre verdensdeler har. Noen land har hatt krig og dårlige styrer, andre har vokst raskt. I Kenya kunne folk sende penger med mobiltelefonen alt fra 2007, åtte år før Vipps kom til Norge. Marokko har hurtigtog, i Rwanda er det en større del kvinner i parlamentet enn i noe annet land (2025), og Sør-Afrika har store bilfabrikker og er med på å bygge et av verdens største teleskoper.`,
    { feil: "«I Afrika spiser de …», «I Afrika er det …»", rett: "Afrika er 54 land. Det er like lite presist som å si «I Europa spiser de tacos på fredager». Si hvilket land, hvilken by eller hvilket område du mener: «I Etiopia spiser mange injera.»" },
    { gjor: "Velg ett land i Afrika. Finn hovedstaden, to språk, en matrett, noe landet selger til andre land, og en nyhet fra landet som *ikke* handler om krig eller nød. Hvor lett var det å finne den nyheten? Hva sier det om hva vi får høre her hjemme?", navn: "Ett land på alvor" }
  ], oppg: [
    { grad: 1, sp: "Hva heter det?\n\na) elva som renner gjennom Egypt\n\nb) gress med spredte trær\n\nc) den store ørkenen i nord\n\nd) den store øya i øst", svar: "a) Nilen, b) savanne, c) Sahara, d) Madagaskar" },
    { grad: 2, sp: "Du reiser rett sørover fra Kairo til Johannesburg. Skriv naturtypene du passerer, i riktig rekkefølge.", svar: "Ørken (Sahara), savanne, regnskog (eller høyslette litt lenger øst), savanne, og så tørrere sletter i sør." },
    { grad: 3, sp: "Forklar hvorfor Etiopia og Egypt kan se ulikt på demningen i Nilen. Skriv ett argument for hvert land.", svar: "For eksempel: Etiopia trenger strøm til folk og fabrikker, og elva begynner hos dem. Egypt får nesten alt vannet sitt fra Nilen og er redd for at det blir for lite til maten de dyrker." },
    { grad: 4, sp: "Hvem tjener på sjokoladen din? Tegn en kjede fra kakaobonden til butikken der du bor. Skriv ved hvert ledd hva slags arbeid som blir gjort.", linjer: 5, svar: "For eksempel: bonde (dyrker og tørker bønner), oppkjøper, skip, fabrikk (brenner, maler og blander), reklame og pakking, butikk. Bonden får som regel bare en liten del av prisen." },
    { grad: 5, sp: "«Det er kolonitidens skyld at noen land i Afrika er fattige.» Skriv ett argument som støtter påstanden, og ett som viser at det finnes flere årsaker.", linjer: 6, svar: "For eksempel. Støtter: Koloniene ble bygd for å gi Europa råstoffer, og grensene ble trukket uten hensyn til folkene. Flere årsaker: Krig og dårlig styre etter at landene ble frie, tørke, gjeld og lave priser på råstoffer. Land med samme kolonimakt har også gått ulike veier." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Asia", ferd: ["sf6-asia"], km: "KM14688", inn: [
    `Tenk deg at hele verden var ei bygd med 100 mennesker. Da ville 59 av dem ha bodd i Asia, 19 i Afrika, 9 i Europa, 8 i Latin-Amerika og 5 i Canada og USA. Fra Oseania ville det bare så vidt ha blitt plass til én eneste, hvis vi regnet litt snilt.`,
    { f: F.kart("asia", { d: -1, farg: { IN: "gul", CN: "rod", ID: "turkis", JP: "rosa", SA: "oransje", MN: "brun", BD: "gronn", RU: "graa", TR: "lilla" }, navn: ["IN", "CN", "ID", "JP", "SA", "MN", "RU", "TR"], maks: 560 }), t: "Asia. Russland og Tyrkia ligger både i Europa og i Asia. Kjennetegn du kan bruke: India er en trekant som peker mot sør, Japan er en bue av øyer, og Den arabiske halvøya ligner en støvel." },
    `**India** og **Kina** har mer enn 1,4 milliarder innbyggere hver. I 2023 gikk India forbi Kina og ble landet med flest mennesker i verden. Men folk bor svært ulikt fordelt. Hvor mange det bor på hver kvadratkilometer, kaller vi **befolkningstetthet**. I Bangladesh bor det over 1 300 på en kvadratkilometer. I **Mongolia** bor det bare to.`,
    { tenk: "Norge har 5,6 millioner innbyggere, og India har rundt 1 450 millioner. Omtrent hvor mange ganger så mange er det?", svar: "Rundt 260 ganger så mange: 1 450 : 5,6 ≈ 259." },
    `### Fjellene som ble til da to land kolliderte
    Jordskorpa er delt i store plater som flytter seg noen få centimeter i året. For rundt 50 millioner år siden krasjet platen med India på inn i resten av Asia. Der de møttes, ble berget presset oppover, og slik ble **Himalaya** til. Platene skyver fortsatt på, så fjellene vokser litt hvert år. Høyest er **Mount Everest** med 8 849 meter, på grensen mellom Nepal og Kina. Det er mer enn tre ganger så høyt som Galdhøpiggen.`,
    { f: F.bilde("platerkollisjon", { anim: false }), t: "To plater med land på møtes. Ingen av dem vil synke, og derfor blir berget presset oppover til en fjellkjede." },
    `Snøen og isen i Himalaya og på høysletta bak, i Tibet, smelter om våren og sommeren. Vannet renner ut i elver som **Ganges**, **Indus** og **Chang Jiang**. Hundrevis av millioner mennesker får vann til mat, drikke og byer fra dem. Der elvene når havet, legger de fra seg sand og jord. Slik blir det et flatt, fruktbart land som heter **delta**. Det meste av Bangladesh er et delta. Jorda er blant den beste i verden, men landet ligger så lavt at både elveflom og stormflo gjør stor skade.`,
    { f: F.kart("asia", { d: -1, elver: ["Ganges", "Indus", "Chang Jiang", "Huang He", "Mekong"], fjell: ["Himalaya", "Ural", "Kaukasus"], punkt: [["Everest", 28, 86.9, "bla", "v"], ["Mumbai", 19.1, 72.9, "rod", "v"], ["Dhaka", 23.8, 90.4, "rod"], ["Beijing", 39.9, 116.4, "rod", "v"], ["Tokyo", 35.7, 139.7, "rod", "v"], ["Jakarta", -6.2, 106.8, "rod", "v"]], tekst: [["Stillehavet", 25, 150], ["Gobi", 44.5, 104, "oransje"]], maks: 560 }), t: "Se hvor elvene begynner, og hvor de ender. Hva har de aller fleste til felles?" },
    `Isbreene blir mindre når klimaet blir varmere. De første årene gir det mer vann i elvene, men på lang sikt kan det bli for lite i den tørre tida av året.`,
    `### Monsunen: vinden som snur
    I Sør-Asia venter folk hvert år på regnet. Det kommer med **monsunen**, en vind som skifter retning med årstiden. Slik virker den:
    1. Om sommeren blir landet mye varmere enn havet. Varm luft stiger opp over landet.
    2. Fuktig luft fra havet strømmer inn for å fylle plassen.
    3. Lufta stiger, blir avkjølt, og det regner i flere måneder.
    4. Om vinteren er landet kaldere enn havet. Da snur vinden og blåser tørr luft ut fra land.`,
    { rad: [{ f: F.kart("asia", { d: -1, utsnitt: [2, 64, 32, 98], linje: [{ p: [[5, 66], [10, 69], [16, 72]], farge: "bla" }, { p: [[4, 75], [8.5, 79], [15, 86]], farge: "bla" }, { p: [[6, 88], [13, 90], [21, 89]], farge: "bla" }], tekst: [["varmt land", 23, 78, "rod", 15], ["fuktig luft", 5.5, 82, "bla", 15]], maks: 300 }), t: "**Sommer:** vinden kommer inn fra havet. Det regner." }, { f: F.kart("asia", { d: -1, utsnitt: [2, 64, 32, 98], linje: [{ p: [[21, 78], [16, 72], [9, 68]], farge: "oransje" }, { p: [[17, 80], [10, 78], [5, 75]], farge: "oransje" }, { p: [[23, 88], [15, 88], [7, 85]], farge: "oransje" }], tekst: [["kaldere land", 25, 78, "bla", 15], ["varmere hav", 4, 90, "rod", 15]], maks: 300 }), t: "**Vinter:** vinden blåser ut mot havet. Det er tørt." }] },
    { f: klima(...MUMBAI, { alt: "Klimadiagram for Mumbai" }), t: "Mumbai i India. Se godt på tallene til høyre: Her går de helt til 1 000 mm. I hvilken måned begynner regntida?" },
    `I Mumbai kommer nesten alt regnet på fire måneder. I juli alene kommer det mer enn det gjør i Oslo på et helt år. Bøndene planter ris i åkrer som skal stå under vann, og barna leker i sølepyttene. Kommer regnet for sent, blir avlingen dårlig. Kommer det for mye, blir det flom. Derfor er værmeldingen om monsunen en av årets viktigste nyheter i India.`,
    { gjor: "Fyll to like glass, ett med vann og ett med tørr jord eller sand. Sett dem i sola eller under en sterk lampe, og mål temperaturen etter en halvtime. Hvilket ble varmest? Sett dem så i skyggen. Hvilket blir fortest kaldt? Forklar hva dette har å gjøre med monsunen.", navn: "Land og hav i to glass" },
    `### Byer med flere folk enn hele Norden
    I 2025 regnet FN **Jakarta** i Indonesia som den største byen i verden, med nesten 42 millioner mennesker i byen og forstedene. Etterpå fulgte **Dhaka** i Bangladesh og **Tokyo** i Japan. I hele Norden bor det 28 millioner.

    Mange store byer ligger ved kysten eller ved en elvemunning. Der er det lett å frakte varer, og der er jorda god. Asia lager i dag flere varer enn noen annen verdensdel: biler, båter, klær, telefoner og solceller. Se etter på ting du har hjemme. Hvor er de laget?`,
    { f: F.soyler([["Jakarta", 42, "turkis"], ["Dhaka", 37, "gronn"], ["Tokyo", 33, "rosa"], ["Hele Norden", 28, "graa"]], { d: -1, over: true, steg: 10, enhet: "millioner" }), t: "Folketallet i verdens tre største byer sammenlignet med hele Norden, 2025." },
    `Men Asia er mye mer enn storbyer. I Mongolia flytter mange familier fortsatt med dyrene sine og bor i runde filttelt som kalles *ger*, gjerne med solceller på taket og mobil i lomma. Indonesia består av mer enn 17 000 øyer og har over 700 språk. I Nord-Sibir er bakken frossen hele året, og i De arabiske emirater er det bygd byer midt i ørkenen.`,
    { visste: "På de fleste skoler i Japan er det elevene selv som serverer skolematen og vasker klasserommet. De har på seg hvite frakker og luer når det er deres tur, og de spiser den samme varme maten som læreren.", navn: "Skoledagen i Japan" },
    `### Der mange religioner begynte
    Hinduismen og buddhismen oppsto i India. Jødedommen, kristendommen og islam oppsto i Midtøsten, helt vest i Asia. Alle fem har i dag tilhengere over hele verden, også i Norge. Midt i Asia møttes folk med ulik tro langs handelsveiene i mer enn tusen år. Det skal du lese mer om i kapittel 2.

    ### Koloniene som ble selvstendige
    Store deler av Asia var kolonier under land i Europa. **India** var styrt av Storbritannia i nesten 200 år. **Mahatma Gandhi** ledet mange av dem som krevde frihet. I 1930 gikk han og tusenvis av andre til havet for å lage sitt eget salt, for britene hadde bestemt at bare staten fikk selge det. Det var ulovlig, men de brukte ikke vold. I 1947 ble India fritt. Samtidig ble landet delt i India og Pakistan, og millioner av mennesker måtte flykte fra hjemmene sine.`,
    { regel: "Forklar gjerne et sted med tre spørsmål: **Hva gir naturen?** (elver, regn, jord, kyst) **Hva har folk gjort?** (demninger, rismarker, havner, fabrikker) **Hva har skjedd før?** (handel, kolonitid, kriger, selvstendighet) Da har du med mer enn bare naturen.", navn: "Tre spørsmål til et sted" }
  ], oppg: [
    { grad: 1, sp: "Skriv riktig ord: *monsun, delta, Himalaya, Chang Jiang*.\n\na) verdens høyeste fjellkjede\n\nb) en stor elv i Kina\n\nc) flatt land der en elv når havet\n\nd) vind som snur med årstiden", svar: "a) Himalaya, b) Chang Jiang, c) delta, d) monsun" },
    { grad: 2, sp: "Se på klimadiagrammet for Mumbai. a) Hvilke fire måneder regner det mest? b) Er det størst forskjell på temperaturen eller på nedbøren gjennom året?", svar: "a) Juni, juli, august og september. b) Nedbøren. Temperaturen holder seg mellom 24 og 31 grader hele året." },
    { grad: 3, sp: "Forklar monsunen for en venn, med ordene *land*, *hav*, *varm luft* og *regn*. Tegn gjerne.", linjer: 4, svar: "For eksempel: Om sommeren blir landet varmere enn havet. Den varme lufta over landet stiger, og fuktig luft fra havet strømmer inn. Når den stiger og blir kald, blir det regn." },
    { grad: 4, sp: "Hvorfor bor det så mange i deltaene, selv om det er fare for flom der?", svar: "For eksempel: Jorda er svært god fordi elva legger fra seg næring, det er nok vann til ris, og det er lett å frakte varer på elva og havet. For mange er det også der familien, jobben og jorda er." },
    { grad: 5, sp: "Finn fem ting hjemme som er laget i Asia. Lag en tabell med ting, land og hva du tror er grunnen til at den ble laget akkurat der. Skriv til slutt hva som ville blitt annerledes for deg hvis varer ikke kunne sendes mellom land.", linjer: 6, svar: "For eksempel: telefon fra Kina eller Vietnam (store fabrikker og mange som kan faget), T-skjorte fra Bangladesh (lave lønninger, mange syfabrikker). Uten handel ville mange ting blitt dyrere, og noen ville du ikke fått tak i." }
  ] },
  /* ---------- 1D ---------- */
  { navn: "Nord- og Sør-Amerika", ferd: ["sf6-amerika"], km: "KM14688", inn: [
    `Hvis du kunne kjøre fra Nord-Canada til sørspissen av Chile, ville du ha reist gjennom alle klimasonene på jorda, og de fleste av dem to ganger. Turen er på over 1 300 mil i luftlinje. Vi tar den her, med seks stopp.`,
    { rad: [{ f: F.kart("nordamerika", { d: -1, farg: { CA: "rosa", US: "gul", MX: "gronn", PA: "rod" }, navn: ["CA", "US", "MX"], elver: ["Mississippi"], fjell: ["Rocky Mountains"], punkt: [["1", 63.7, -68.5, "lilla"], ["2", 41.6, -97, "lilla"], ["3", 19.4, -99.1, "lilla"]], maks: 330 }), t: "**1** Iqaluit, **2** prærien, **3** Mexico by" }, { f: F.kart("soramerika", { d: -1, farg: { BR: "gronn", PE: "rosa", CL: "lilla", AR: "bla", BO: "oransje", EC: "gul", CO: "turkis" }, navn: ["BR", "AR", "PE", "CO"], elver: ["Amazonas"], fjell: ["Andes"], punkt: [["4", 9.1, -79.7, "rod"], ["5", -16.5, -68.1, "rod"], ["6", -3.1, -60, "rod"]], maks: 300 }), t: "**4** Panamakanalen, **5** La Paz, **6** Manaus ved Amazonas" }], t: "Amerika er to verdensdeler. Mexico, landene sør til Panama og øyene i Karibia hører til Nord-Amerika. De små trekantene er fjellkjedene Rocky Mountains og Andes." },
    `### 1 Nord i isen
    I byen **Iqaluit** i Nord-Canada er det snø på bakken rundt åtte måneder i året. De fleste som bor her, er **inuitter**. Inuittene er **urfolk**, altså etterkommere av dem som bodde i området før andre kom og lagde statsgrensene. I 1999 fikk de sitt eget område i Canada, **Nunavut**, som er mer enn fem ganger så stort som Norge. Der er inuittisk skolespråk sammen med engelsk. Lenger sør, i Québec, snakker de fleste fransk.

    ### 2 Brødkorga
    Midt i Canada og USA ligger **prærien**, store og flate sletter som før var gress så langt øyet rakk. Jorda er dyp og god, og elva **Mississippi** og sideelvene hennes gir vann og transport. Her dyrkes det enorme mengder mais og hvete. Urfolk hadde jaktet bison her i tusenvis av år. På 1800-tallet ble folk som lakotaene presset vekk av nybyggere som ville ha jorda. Blant nybyggerne var det mange fra Norge. USA er delt i 50 **delstater**. En delstat er en del av landet som har egne lover om for eksempel skole og veier.`,
    { visste: "Mer enn 800 000 nordmenn flyttet til Amerika fra 1825 til rundt 1930. Fremdeles heter det steder som *Oslo* og *Trondhjem* i delstaten Minnesota." },
    `### 3 Byen på innsjøen
    **Mexico by** er en av de største byene i Amerika. Den er bygd oppå aztekernes hovedstad, som lå på en øy i en innsjø. Du får se den i kapittel 2. Fordi innsjøen er tørket ut, synker deler av byen mange centimeter hvert år! I Mexico snakker nesten alle spansk, men også over 60 urfolksspråk er i bruk. Avokado, sjokolade, tomat og chili har alle navn som kommer fra et av dem, *nahuatl*.

    ### 4 Snarveien
    Der Amerika er på det smaleste, ligger **Panamakanalen**. Den er rundt 80 kilometer lang og åpnet i 1914. Før det måtte et skip fra New York til San Francisco seile helt rundt Sør-Amerika.`,
    { f: F.kart("verden", { d: -1, utsnitt: [-62, -140, 58, -20], farg: { PA: "rod" }, linje: [{ p: [[40, -73], [20, -55], [-5, -33], [-35, -48], [-56, -64], [-52, -80], [-20, -80], [5, -92], [22, -115], [37, -124]], farge: "lilla" }, { p: [[40, -72], [28, -71], [19, -74.5], [9.3, -79.9], [6, -81], [14, -98], [24, -114], [36.5, -123]], farge: "rod" }], punkt: [["New York", 40.7, -74, "ink"], ["San Francisco", 37.8, -122.4, "ink", "h"]], tekst: [["rundt 24 000 km", -40, -98, "lilla", 15], ["rundt 9 700 km", 14, -120, "rod", 15]], maks: 326 }), t: "Den lilla ruta går rundt Kapp Horn, den røde gjennom Panamakanalen. Hvor mange kilometer sparer skipet?" },
    { tenk: "Regn ut hvor mye kortere ruta gjennom kanalen er. Hva tror du skjer med prisen på varer når skipene får så mye kortere vei?", svar: "24 000 − 9 700 = 14 300 km kortere. Det går fortere og trengs mindre drivstoff, og derfor kan varene bli billigere." },
    `I havet her inne ligger øyene i **Karibia**. Fra juni til november blir havet så varmt at stormer kan hente kraft fra det og vokse til **orkaner**. Derfor bygger folk hus som tåler vind, og myndighetene varsler flere dager før en orkan når land.

    ### 5 Byen i skyene
    **Andes** er verdens lengste fjellkjede på land, rundt 7 000 kilometer. Den går som en ryggrad langs hele vestkysten av Sør-Amerika. Nær ekvator avgjør høyden nesten alt om klimaet, og derfor dyrker folk ulike ting i ulike høyder:`,
    { f: andes(), t: "Høydesonene i Andes nær ekvator. Temperaturene er omtrentlige gjennomsnitt for hele året. Hvor mange grader kaldere blir det omtrent for hver 1 000 meter?" },
    `Poteten kommer herfra. For flere tusen år siden begynte folk i Andes å dyrke ville planter med små knoller, og i dag finnes det over 4 000 sorter. **La Paz** i Bolivia ligger rundt 3 600 meter over havet, høyere enn noe fjell i Norge. Byen er så bratt at de har bygd taubaner i stedet for T-bane. Mange her snakker *aymara* eller *quechua* hjemme og spansk på skolen.

    ### 6 Elva og skogen
    **Amazonas** frakter mer vann enn noen annen elv i verden. Rundt den ligger verdens største regnskog, som er delt mellom **Brasil** og åtte andre land og områder. Skogen er hjem for hundrevis av urfolk og for flere arter enn noe annet sted på land. Trærne lagrer også **karbon**. Når skogen brennes, slippes karbonet ut i lufta som CO₂ og gjør klimaet varmere.

    Likevel blir skog hogd hvert år. Det kalles **avskoging**. Noen rydder jord til beitemark for kyr og til å dyrke soya, andre selger tømmer eller leter etter gull. Her kan du høre fire stemmer:`,
    { f: F.chat([["João, bonde", "Jeg har tre barn og litt jord. Hvis jeg ikke rydder et stykke til, får vi ikke nok å leve av."], ["Txai, urfolksleder", "Skogen er ikke tom. Den er apoteket, matbutikken og hjemmet vårt."], ["Lívia, forsker", "Hogger vi for mye, kommer det mindre regn. Da taper bøndene også."], ["Marcos, politiker", "Folk her trenger jobber. Rike land hogde sine skoger for lenge siden og ble rike."]], { d: -1 }), t: "Personene er tenkte, men meningene finnes. Hvem er du mest enig med? Hva kunne ha hjulpet både bonden og skogen?" },
    `De siste tjue årene har hogsten i Brasil gått både opp og ned. Den faller når staten passer på loven, og når bøndene får hjelp til å dyrke mer på jorda de alt har. Det viser at det går an å gjøre noe med problemet.`,
    `### Hvorfor snakker de spansk og portugisisk?
    I Brasil snakker folk portugisisk, og i de fleste andre landene i Sør-Amerika spansk. Det er fordi **Portugal** og **Spania** erobret landene på 1500-tallet og styrte dem i 300 år. De fleste landene ble selvstendige mellom 1810 og 1825. Men det bodde folk her i minst 15 000 år før europeerne kom. **Mayaene** i Guatemala og Mexico, **mapuchene** i Chile og Argentina og **navajoene** i USA lever der den dag i dag, med egne språk, skoler og aviser.`,
    { feil: "«Jeg var i Amerika i sommer.»", rett: "Mange sier Amerika når de mener landet USA. Men folk i Brasil, Peru og Canada bor også i Amerika. Si USA når du mener USA." },
    { gjor: "Lag en stor plakat eller en lysbildeserie om reisen fra Iqaluit til Kapp Horn. Velg fem steder. Skriv for hvert sted: klimasone, hva du ser, hva du spiser, hvilket språk du hører, og ett spørsmål du ville ha stilt til et barn som bor der.", navn: "Reisebyrået" }
  ], oppg: [
    { grad: 1, sp: "Hvilken verdensdel ligger landet i, Nord-Amerika eller Sør-Amerika?\n\na) Mexico\n\nb) Chile\n\nc) Cuba\n\nd) Colombia\n\ne) Canada", svar: "Nord-Amerika: a), c) og e). Sør-Amerika: b) og d)." },
    { grad: 2, sp: "Bruk figuren av Andes. Hva dyrker folk a) 500 meter over havet, b) 1 500 meter over havet, c) 4 000 meter over havet?", svar: "a) bananer og kakao, b) kaffe og mais, c) poteter og quinoa (og de har lamaer)" },
    { grad: 3, sp: "Når elevene i Norge begynner på skolen i august, er det vinter i Buenos Aires. Forklar hvorfor.", svar: "Argentina ligger sør for ekvator. Når den nordlige halvkula heller mot sola og har sommer, heller den sørlige bort fra sola og har vinter." },
    { grad: 4, sp: "En kaffebonde bor 1 400 meter over havet. Når klimaet blir varmere, passer det ikke lenger å dyrke kaffe akkurat der. Hva kan bonden gjøre? Foreslå to løsninger, og skriv en ulempe ved hver.", linjer: 5, svar: "For eksempel: Flytte plantene høyere opp (men der blir det mindre jord, og kanskje må skog hogges). Dyrke noe annet som tåler varmen (men da må bonden lære noe nytt og finne nye kjøpere). Plante trær som gir skygge (men det tar tid)." },
    { grad: 5, sp: "Velg to av de fire stemmene om regnskogen. Skriv en samtale på minst seks replikker der de prøver å bli enige om noe.", linjer: 8, svar: "For eksempel kan bonden og forskeren bli enige om at staten betaler for at skogen får stå, og at bonden får lære å få større avlinger på jorda si." }
  ] }
  ],
  sam: [
    "**Vær** er det som skjer i dag. **Klima** er hvordan været pleier å være, målt over 30 år.",
    "Jorda har tropisk, subtropisk, temperert og polar sone. Det er varmest ved ekvator fordi sola treffer rettest på der.",
    "Hav gir milde vintre, innland gir store forskjeller, og høyde gir kulde: omtrent 6 grader for hver 1 000 meter.",
    "Et klimadiagram har temperaturen som linje og nedbøren som søyler. Et tematisk kart viser én ting, for eksempel klima, elver eller handelsveier.",
    "Afrika har 54 land og verdens yngste befolkning. Nesten hele verdensdelen var kolonier under Europa rundt 1900.",
    "Asia har nesten seks av ti mennesker på jorda. Elvene fra de høye fjellene og regnet fra monsunen gir mat til milliarder.",
    "Amerika er to verdensdeler, med Rocky Mountains, prærien, Panamakanalen, Andes og Amazonas. Urfolk har bodd der i minst 15 000 år.",
    "Naturen setter grenser, men mennesker, historie og penger bestemmer også hvordan folk lever."
  ]
},
/* ==================== KAPITTEL 2 ==================== */
{ navn: "Middelalderen og møtene", f: F.kart("verden", { d: -1, utsnitt: [-38, -100, 68, 150], linje: [RUTE.columbus, RUTE.gama, RUTE.zheng, { p: [[34.3, 108.9], [39.5, 98], [39.5, 76], [39.7, 67], [36, 52], [33.3, 44.4], [36, 36]], farge: "lilla" }], tekst: [["Silkeveien", 47, 82, "lilla", 14], ["Columbus", 17, -52, "rod", 14], ["da Gama", -30, -34, "bla", 14], ["Zheng He", -7, 86, "oransje", 14]], alt: "Verdenskart med Silkeveien og reisene til Columbus, Vasco da Gama og Zheng He" }),
  laer: ["Bruke århundrer og tidslinjer, også for årene før Kristus", "Fortelle hvordan folk levde i Europa i middelalderen, og hvorfor det endret seg", "Forklare hvordan varer, tro og kunnskap reiste langs Silkeveien", "Forklare hvorfor europeerne seilte ut, og hva det førte til i Amerika og Afrika", "Lese gamle kilder og spørre hvem som forteller"],
  inn: [
    `På 1950-tallet gravde arkeologer på den lille øya Helgö i Sverige. I jorda lå restene av et sted der folk hadde handlet og smidd for over tusen år siden. Så dukket det opp noe merkelig: en liten figur av bronse, bare åtte centimeter høy. Den satt med beina i kors på en lotusblomst. Det var en **Buddha**, laget på 500-tallet i India eller landene like ved.`,
    `På den samme øya fant de toppen av en stav som hadde tilhørt en biskop i Irland, og ei øse som trolig kom fra Egypt.`,
    `Ingen vet hvem som bar Buddhaen til Sverige. Kanskje gikk den fra hånd til hånd i hundre år. Kanskje visste den siste eieren ikke hvem den forestilte. Men figuren forteller noe viktig: Lenge før flyet og telefonen hang verden sammen. Dette kapitlet handler om hvordan mennesker, varer og ideer møttes, og om hva som skjedde når noen kom for å bytte, og når noen kom for å ta.`,
    { snakk: "Tenk dere at noen graver fram rommet ditt om tusen år. Hvilke ting ville fortelle dem at du hadde kontakt med resten av verden?" }
  ], del: [
  /* ---------- 2A ---------- */
  { navn: "Århundrer og tidslinjer", ferd: ["sf6-tid"], km: "KM14685", inn: [
    `Du har foreldre, de har foreldre, og slik fortsetter det bakover i tid. Regner vi 25 år mellom hver generasjon, trengs det bare 27 mennesker for å lage en kjede fra deg til en som levde da svartedauden kom til Norge.`,
    { f: generasjoner(), t: "27 personer hånd i hånd rekker fra deg til 1349. De ville fått plass i et vanlig klasserom." },
    `### Hundre år om gangen
    For å holde orden på historien deler vi tida i **århundrer**. Et århundre er hundre år. Årene fra 1300 til 1399 kaller vi **1300-tallet**. Det er lett å finne, for alle årstallene begynner på 13.

    Noen skriver **14. århundre** om den samme tida. Hvorfor 14? Det første århundret var årene fra 1 til 100. Da var det ennå ingen hundrer i årstallet. Derfor blir nummeret på århundret alltid én mer enn de første sifrene.`,
    { f: F.tabell([["Årstall", "Tallet", "Århundre"], ["79", "det første århundret", "1."], ["1066", "1000-tallet", "11."], ["1349", "1300-tallet", "14."], ["1814", "1800-tallet", "19."], ["2026", "2000-tallet", "21."]]), t: "Tre måter å si det samme på. Legg til 1, så har du århundret." },
    { tenk: "Et program på TV handler om «det 17. århundret». Hvilke år er det? Hva kaller vi den tida ellers?", svar: "Årene fra omtrent 1600 til 1699, altså 1600-tallet." },
    `### Årene før Kristus
    Kalenderen vår teller fra det året man trodde at Jesus ble født. Årene før det teller vi baklengs og skriver **f.Kr.** Da er det største tallet eldst, akkurat som minusgrader blir kaldere jo høyere tallet er. År 508 f.Kr. kom altså *før* år 44 f.Kr.`,
    { f: F.tidslinje([[-508, "Demokrati i Aten", "bla"], [-44, "Cæsar blir drept", "rod"], [79, "Vesuv", "oransje"], [476, "Vest-Roma faller", "lilla"]], { fra: -600, til: 600 }), t: "Tida går alltid mot høyre. Til venstre for år 1 blir tallene større jo lenger tilbake du går." },
    { eks: "Hvor lenge er det mellom demokratiet i Aten i 508 f.Kr. og grunnloven i Norge i 1814?", los: ["Gå først fram til starten av tidsregningen: Fra 508 f.Kr. er det omtrent 508 år.", "Gå så videre til 1814: Det er omtrent 1 814 år.", "Legg sammen: 508 + 1 814 = 2 322. Det er altså rundt 2 300 år mellom dem.", "*For den som vil være helt nøyaktig:* Det fantes ikke noe år 0. Etter 1 f.Kr. kom år 1. Derfor må vi trekke fra ett år, og det blir 2 321."], navn: "Regn over år 1" },
    { visste: "Ikke alle teller fra det samme året. Når dette skrives, i desember 2026, er det år 1448 i den islamske kalenderen, 5787 i den jødiske og 2019 i den etiopiske.", navn: "Hvilket år er det egentlig?" },
    `### Epokene er laget etterpå
    Lange tider har fått egne navn. **Oldtida** begynner da folk tok i bruk skrift, og varer til omtrent år 500. **Middelalderen** regner vi fra omtrent 500 til 1500, og etter den kommer **nyere tid**.

    Ingen våknet nyttårsdag år 500 og sa: «Nå er det middelalder!» Navnene er laget av historikere lenge etterpå, og de passer best for Europa. I Norge sier vi gjerne at middelalderen først begynte rundt år 1050, da vikingtida var slutt. I Kina deler de historien etter hvilken familie som hadde keiseren.`,
    { f: F.tidslinje([[476, "Vest-Roma faller", "rod"], [1066, "Slutt på vikingtida", "bla"], [1492, "Columbus", "gronn"], [1814, "Grunnloven", "lilla"]], { fra: 0, til: 2026, perioder: [[0, 500, "Oldtid", "oransje"], [500, 1500, "Middelalder", "bla"], [1500, 2026, "Nyere tid", "gronn"]] }), t: "De tre store epokene slik vi deler dem i Europa. Hvilken av de tre er lengst på denne linja?" },
    `### Mens det skjedde her …
    En tidslinje kan også vise hva som skjedde *samtidig* på ulike steder. Det gir ofte overraskelser:`,
    { tab: [["Når", "I Norge", "Et annet sted"], ["Rundt 1000", "Kongene innfører kristendommen", "Leiv Eiriksson seiler til Amerika. I Kairo studerer Ibn al-Haytham hvordan øyet ser."], ["1200-tallet", "Magnus Lagabøte samler landet under én lov", "Mongolene hersker fra Kina til Svartehavet"], ["1320-årene", "Tørrfisk sendes fra Bergen til England", "Mansa Musa, konge i Mali, reiser til Mekka med enorme mengder gull"], ["1500-tallet", "Kongen i København tar mer av makten", "Aztekernes og inkaenes riker blir erobret av Spania"]], t: "Samtidig i verden" },
    { regel: "**Lag en god tidslinje:** 1. Bestem start og slutt. 2. Velg et fast mål, for eksempel 1 centimeter for hvert 10. år. 3. Sett av hendelsene der de hører hjemme. 4. Sjekk at like mange år alltid får like stor plass.", navn: "Fire steg" },
    { gjor: "Finn ei snor på to meter. La hver centimeter være ti år. Da rekker snora 2 000 år tilbake. Heng opp lapper med klesklyper: ditt eget fødselsår, året en besteforelder ble født, 1905, 1814, 1492, 1349 og 476. Hvor stor del av snora er ditt eget liv?", navn: "Historien på ei snor" },
    { feil: "«1349 var på 1400-tallet, for det var det 14. århundret.»", rett: "Se på de to første sifrene: 13. Det er 1300-tallet. Det heter 14. århundre fordi det første århundret var årene 1 til 100." }
  ], oppg: [
    { grad: 1, sp: "Skriv hvilket hundretall årene hører til:\n\na) 1536\n\nb) 1905\n\nc) 793\n\nd) 2031", svar: "a) 1500-tallet, b) 1900-tallet, c) 700-tallet, d) 2000-tallet" },
    { grad: 2, sp: "Fyll inn det som mangler:\n\na) 1200-tallet er det ____ århundret.\n\nb) Det 18. århundret er ____-tallet.\n\nc) Året 1096 er i det ____ århundret.", svar: "a) 13., b) 1700-tallet, c) 11." },
    { grad: 3, sp: "Hvor mange år er det omtrent mellom a) 44 f.Kr. og 476, b) 1349 og 1814, c) 1492 og året du ble født?", svar: "a) rundt 520 år (44 + 476), b) 465 år (1814 − 1349), c) for eksempel 523 år for en som er født i 2015" },
    { grad: 4, sp: "Lag en tidslinje over livet ditt med minst seks hendelser. Lag en linje til rett under, der du skriver hva som skjedde i Norge eller verden de samme årene.", linjer: 6, svar: "Sjekk at det er like langt mellom årene hele veien, og at hendelsene på de to linjene står rett over hverandre når de skjedde samtidig." },
    { grad: 5, sp: "En historiker foreslår at middelalderen i Norge bør slutte i 1349. En annen mener 1537. Finn et argument for hvert av årstallene. Hva ville du ha valgt?", linjer: 5, svar: "For eksempel: 1349 fordi svartedauden forandret nesten alt i landet, folketallet og hvem som hadde makt. 1537 fordi kirken ble luthersk, kongen tok jorda til kirken, og Norge mistet sitt eget riksråd. De fleste bruker 1537." }
  ] },
  /* ---------- 2B ---------- */
  { navn: "Livet i middelalderens Europa", ferd: ["sf6-middelalder"], km: "KM14685", inn: [
    `Vi kan tenke oss Agnes. Hun er elleve år og bor i en landsby i Frankrike i 1290. Hun våkner når hanen galer, sammen med tre søsken i den samme senga. I det ene rommet deres er det jordgulv, ildsted og røyk. Dyra står bak en halvvegg og varmer om vinteren. Agnes henter vann, passer gjess og luker i hvetåkeren. Hun har aldri lest en bok, og hun har aldri vært lenger unna enn markedet i byen, to timer å gå. Når kirkeklokka ringer, vet hun hva klokka er.`,
    `Agnes er funnet på. Men gårder, redskaper, skjeletter og skattelister viser at millioner av barn levde omtrent slik.`,
    `### Hvem bestemte?
    Rundt ni av ti mennesker i middelalderen var **bønder**. De dyrket maten alle levde av. **Adelen** var familier med jord og makt som gikk i arv. De skulle slåss for kongen, og fikk styre over jord til gjengjeld. **Kirken** eide store områder og fikk en tidel av det folk høstet. Hvor du ble født, bestemte det meste av livet ditt.`,
    { f: F.flyt(["Konge", "Adel og biskoper", "Håndverkere, kjøpmenn og prester", "Bønder, tjenestefolk og fattige"], { farger: ["gul", "lilla", "bla", "gronn"], d: -1 }), t: "Få på toppen og svært mange nederst. Pilene viser hvem som kunne bestemme over hvem." },
    `I store deler av Europa var mange bønder **livegne**. De kunne ikke flytte uten lov fra herren. Slik var det ikke i Norge. Her var bøndene frie, men de fleste leide jorda og betalte for den med korn, smør eller fisk.`,
    { les: "Den som sulter", tekst: "I 1274 fikk Norge en felles lov for hele landet, Landsloven til kong Magnus Lagabøte. Den gjaldt i over 400 år. I de fleste land kunne en tyv få svært harde straffer. Men i den norske loven sto det noe uvanlig: Den som ikke fikk arbeid, og som stjal mat for å berge livet fra sult, skulle ikke straffes.\n\nLoven bestemte også at en dommer skulle tenke på fire ting før en dom: miskunn, sannhet, rettferd og fred. Dommeren skulle altså prøve å forstå både hva som hadde hendt, og hvorfor.", av: "Fortalt etter Landsloven fra 1274" },
    { tenk: "Hva sier denne regelen om hva folk mente var rettferdig? Er det noe som ligner i lovene våre i dag?", svar: "For eksempel: De mente at et liv er viktigere enn eiendom, og at en dommer må se på hvorfor noen gjorde noe. I dag finnes det en regel om nødrett: Man kan bryte en lov for å redde liv eller avverge stor skade." },
    `### Den smarte åkeren
    Jord som blir brukt hvert år, blir utslitt. Derfor lot bøndene halvparten ligge **brakk**, altså hvile, hvert år. Så fant noen på en bedre måte: Del jorda i *tre*.`,
    { f: treskifte(), t: "**Treskifte.** Følg én åker nedover. Hvor mange år på rad får den aldri hvile?" },
    `Med treskifte hvilte bare en tredel av jorda. En ny, tung plog av jern snudde jorda bedre, og vannmøller malte kornet mens folk gjorde noe annet. Det ble mer mat, og det satte i gang noe stort:`,
    { f: F.flyt(["Bedre plog og treskifte", "Mer korn", "Flere mennesker", "Ikke alle trenger å være bønder", "Byene vokser"], { farger: ["brun", "gul", "gronn", "bla", "lilla"], d: -1 }), t: "En årsakskjede. Hva hadde skjedd med det siste leddet hvis det første manglet?" },
    `### En tur i byen
    Bli med inn gjennom porten på kartet. Lukta kommer først, for gjødsel, røyk og søppel ligger i gatene. Så kommer lydene: hammerslag, kirkeklokker og selgere som roper.`,
    { f: middelalderby(), t: "**1** byporten, som stenges om natta. **2** torget. **3** kirken. **4** håndverkergata. **5** brygga. **6** bymuren. **7** åkrene, som skifter mellom korn og brakk." },
    `Håndverkerne hadde egne foreninger som het **laug**. Lauget bestemte prisene, passet på at varene var gode, og hjalp enker og syke. En gutt som ville bli smed, begynte som **lærling** da han var rundt tolv. Etter noen år ble han **svenn**, og til slutt kunne han vise fram et mesterstykke og bli **mester**. Jenter lærte ofte faget hjemme, og mange kvinner brygget øl, vevde og drev butikk. Noen byer hadde egne laug for kvinner.

    I nord styrte **Hansaen**, et forbund av tyske handelsbyer. De hadde et eget kontor på Bryggen i Bergen fra midten av 1300-tallet. Dit kom det korn fra landene ved Østersjøen, og derfra gikk tørrfisk fra Nord-Norge ut i Europa.`,
    { visste: "Abbedissen **Hildegard av Bingen** (1098–1179) ledet et kloster i Tyskland. Hun skrev bøker om planter, sykdommer og tro, brevvekslet med keisere og paver, og laget musikk som fortsatt blir spilt.", navn: "Hun skrev til keiseren" },
    `### Svartedauden
    I oktober 1347 la noen skip til kai i Messina på Sicilia. Om bord var det folk som var dødssyke. Sykdommen var **pest**. Den skyldes en bakterie som blant annet spres med lopper fra rotter. Folk fikk høy feber og store byller, og de fleste døde etter få dager.`,
    { f: F.kart("europa", { d: -1, punkt: [["Messina 1347", 38.2, 15.6, "rod"], ["Marseille 1347", 43.3, 5.4, "rod"], ["Paris 1348", 48.9, 2.4, "oransje", "v"], ["London 1348", 51.5, -0.1, "oransje", "v"], ["Bergen 1349", 60.4, 5.3, "gul", "v"], ["Moskva 1353", 55.8, 37.6, "gronn", "v"]], linje: [{ p: [[38.2, 15.6], [41, 9], [43, 5.5]], farge: "rod" }, { p: [[43.5, 5], [46, 3.6], [48.5, 2.5]], farge: "rod" }, { p: [[51.5, 1.5], [55, 3], [59.8, 4.8]], farge: "rod" }], maks: 520 }), t: "Pestens vei gjennom Europa. Hvor mange år brukte den fra Messina til Bergen? Hvorfor fulgte den ofte kysten?" },
    `I Norge kom pesten med et skip til Bergen i 1349. Mellom en tredel og godt over halvparten av folket døde. Forskerne er uenige om tallet, for det finnes få skriftlige kilder. Mange gårder ble stående tomme, og noen av dem heter fortsatt *Ødegården*.

    Ingen visste om bakterier. Folk lette etter noen å gi skylden, og mange steder påsto de at jødene hadde forgiftet brønnene. Det var løgn. Likevel ble tusenvis av jøder drept. Slik har det gått flere ganger i historien: Når folk er redde, får en gruppe skylden for noe den ikke har gjort. En slik gruppe kalles en **syndebukk**.`,
    `De som overlevde, fikk et annet liv enn før. Det var få igjen til å arbeide, og derfor kunne de kreve høyere lønn eller lavere leie. Mange flyttet til bedre gårder. Adelen og kirken tjente mindre. I Norge var det så få igjen til å styre at kongemakten ble svak.`,
    { f: F.soyler([["1300", 350, "bla"], ["1500", 200, "rod"], ["1665", 440, "gronn"], ["1801", 884, "lilla"]], { d: -1, over: true, steg: 200, enhet: "tusen", maks: 1000 }), t: "Omtrent hvor mange som bodde i Norge, i tusen. Tallene for 1300 og 1500 er anslag. Hvor lang tid tok det før folketallet var like høyt som før pesten?" },
    `### Ikke så mørk likevel
    Noen kaller middelalderen «mørk». Men i den samme tida fikk Europa de første **universitetene**, som i Bologna, Paris og Oxford. Katedralen i Strasbourg fikk et tårn på 142 meter, mer enn dobbelt så høyt som Rådhuset i Oslo. Folk fant opp briller og mekaniske klokker. Rundt 1450 fikk **Johannes Gutenberg** i Tyskland til å trykke bøker med løse bokstaver av metall. Før det kunne en skriver bruke et helt år på å skrive av én bibel for hånd. Gutenberg trykte rundt 180 på noen få år. I Øst-Asia hadde folk trykt bøker lenge før det.`,
    { gjor: "Prøv å være skriver: Skriv av ti linjer fra denne boka med penn, så pent du kan, og ta tida. Regn ut hvor lenge du ville brukt på hele boka. Hva tror du skjedde med feil når bøker ble skrevet av mange ganger?", navn: "Skriverens hånd" }
  ], oppg: [
    { grad: 1, sp: "Hva heter det?\n\na) forening for håndverkere med samme yrke\n\nb) jord som hviler i ett år\n\nc) bonde som ikke har lov til å flytte\n\nd) forbund av tyske handelsbyer", svar: "a) laug, b) brakk, c) livegen, d) Hansaen" },
    { grad: 2, sp: "Se på figuren av treskifte. Hva skal stå på de tre åkrene i år 4? Hvordan vet du det?", svar: "Det samme som i år 1: vinterkorn på A, vårkorn på B og brakk på C. Mønsteret gjentar seg hvert tredje år." },
    { grad: 3, sp: "En bonde har 12 like store jordstykker. Hvor mange kan han så hvert år a) når halvparten hviler, b) med treskifte? Hvor mange flere blir det?", svar: "a) 6, b) 8. Det blir 2 flere, altså en tredel mer korn." },
    { grad: 4, sp: "Lag en årsakskjede med minst fire ledd. Begynn med «Skip kommer til Bergen i 1349» og slutt med «Noen bønder får det bedre».", svar: "For eksempel: Skip kommer til Bergen i 1349 → pesten sprer seg → svært mange dør → det blir mange tomme gårder og få folk → de som eier jorda, må senke leia → noen bønder får det bedre." },
    { grad: 5, sp: "Skriv en side fra dagboka til Agnes den dagen hun får bli med til byen for første gang. Bruk minst seks av stedene på kartet over byen. Sett strek under det du vet fra boka, slik at leseren ser hva du har diktet.", linjer: 9, svar: "En god tekst har med det Agnes ser, hører og lukter. Det som har strek under, skal kunne sjekkes i boka: porten, torget, laugene, brygga, kirken og åkrene." }
  ] },
  /* ---------- 2C ---------- */
  { navn: "Silkeveien og islams gullalder", ferd: ["sf6-motested"], km: "KM14685 KM14688", inn: [
    `I byen Dunhuang, ved kanten av ørkenen i vest i Kina, satt en kvinne ved navn **Miwnay** og skrev brev. Det var rundt år 313. Hun var **sogder**, et handelsfolk fra området rundt Samarkand, rundt 240 mil unna, og hun var gift med en kjøpmann. Mannen hadde tatt henne og dattera Shayn med til Dunhuang. Så reiste han videre, og i tre år hadde hun ikke hørt fra ham.

    Hun hadde spurt den ene etter den andre om hjelp til å komme hjem. Alle sa nei. Nå levde hun av gaver fra en prest. Til mannen skrev hun rett ut at hun heller ville ha vært gift med en hund eller en gris enn med ham.`,
    `Brevet kom aldri fram. Postsekken ble liggende igjen i et vakttårn ved Den kinesiske mur, og der fant en arkeolog den i 1907. Miwnay har altså levd på ordentlig, og vi kan fortsatt lese ordene hennes. Vi vet ikke om hun kom hjem.`,
    { tenk: "Hva kan vi lære av brevet til Miwnay som vi ikke kan lære av en silkekjole eller en mynt fra samme tid?", svar: "For eksempel hvordan det føltes å bli forlatt, at hele familier flyttet langs veien, at kvinner kunne være avhengige av mennene, og at folk sendte post. Ting forteller hva folk hadde. Brev forteller hva de tenkte." },
    `### Et nett av veier
    Ruta mellom Kina og Middelhavet kaller vi i dag **Silkeveien**. Det var aldri én vei, men et nett av stier og byer over fjell, sletter og ørken. **Karavaner** med kameler gikk fra **oase** til oase, altså fra det ene stedet med vann til det neste. En kamel kan bære rundt 200 kilo og klare seg mange dager uten å drikke.`,
    { f: F.kart("asia", { d: -1, utsnitt: [12, 24, 52, 124], linje: [{ p: [[34.3, 108.9], [40.1, 94.7], [39.5, 76]], farge: "lilla", pil: false }, { p: [[39.5, 76], [39.7, 67], [37.6, 61.8], [35.7, 51.4], [33.3, 44.4]], farge: "lilla", pil: false }, { p: [[33.3, 44.4], [36.2, 37.2]], farge: "lilla", pil: false }, { p: [[21, 110], [6, 99], [8, 78], [18, 70], [26, 56], [30, 48.5], [33, 44.6]], farge: "bla", stiplet: true, pil: false }], punkt: [["Xi’an", 34.3, 108.9, "rod", "h"], ["Dunhuang", 40.1, 94.7, "rod", "h"], ["Samarkand", 39.7, 67, "rod", "h"], ["Bagdad", 33.3, 44.4, "rod"], ["Aleppo", 36.2, 37.2, "rod"], ["Mekka", 21.4, 39.8, "gronn"]], tekst: [["til Venezia", 41, 32, "ink", 11]], maks: 600 }), t: "Silkeveien over land (lilla) og sjøveien (stiplet blå). Finn Dunhuang, der Miwnay satt, og Samarkand, der sogderne kom fra." },
    `Nesten ingen reiste hele veien. En kjøpmann fraktet varene et stykke, solgte dem og snudde. Alle skulle ha betalt, og noen krevde toll. Derfor ble varene dyrere for hver by:`,
    { f: F.soyler([["Xi’an", 10, "rod"], ["Samarkand", 20, "oransje"], ["Bagdad", 45, "gronn"], ["Venezia", 100, "bla"]], { d: -1, over: true, steg: 20, enhet: "mynter" }), t: "Et tenkt eksempel: prisen på det samme stykket silke i fire byer. Mellom hvilke to byer øker prisen mest?" },
    { tab: [["Fra øst", "Fra vest", "Begge veier"], ["Silke, papir, porselen, te, pepper og andre krydder", "Glass, ullstoffer, vindruer, gull, sølv og hester", "Religioner, musikk, oppfinnelser og dessverre også sykdommer"]], t: "Hva ble fraktet på Silkeveien?" },
    `Lærerne på Silkeveien var ofte munker, prester og kjøpmenn. **Buddhismen** gikk fra India til Kina, og **kristendommen** kom helt til Xi’an på 600-tallet. I en by som Samarkand kunne du høre bønner på fem språk samme dag.`,
    `### Bagdad, byen med bøkene
    På 600-tallet oppsto **islam** i byen Mekka på Den arabiske halvøya. Hundre år etter strakte det muslimske riket seg fra Spania til Sentral-Asia. I 762 grunnla herskeren en ny hovedstad ved elva Tigris: **Bagdad**. Den ble en av verdens største byer.`,
    { f: F.bilde("moskeute", { navn: true, anim: false }), t: "En moské. Ved mange store moskeer lå det skole, bibliotek og vann til å vaske seg i." },
    `Vi kan tenke oss at du kommer dit i år 850. I en egen gate selger de bare bøker, papir og blekk. I et av husene leser en mann høyt på gresk mens en annen skriver ned det samme på arabisk. Den ene er kristen, den andre muslim. Herskerne betalte lærde for å samle bøker fra Hellas, Persia og India, og både muslimer, kristne og jøder var med på arbeidet.

    De fant også ut mye nytt selv. Tida fra 700-tallet til 1200-tallet kalles ofte **islams gullalder**:`,
    { tab: [["Hvem", "Hva"], ["al-Khwarizmi (ca. 780–850), Bagdad", "Skrev om likninger og om tallene fra India. Ordet *algebra* kommer fra tittelen på en av bøkene hans, og ordet *algoritme* kommer fra navnet hans."], ["Ibn al-Haytham (ca. 965–1040), Kairo", "Viste med forsøk at vi ser fordi lys går inn i øyet, ikke fordi øyet sender ut stråler."], ["Ibn Sina (980–1037), Sentral-Asia og Persia", "Lege. Boka hans om medisin ble brukt på universiteter i Europa i rundt 500 år."], ["Fatima al-Fihri (800-tallet), Marokko", "Skal ha betalt for moskeen i Fez som vokste til et av verdens eldste læresteder. Det er lite skriftlig fra hennes egen tid, så historikerne er usikre."]], t: "Fire navn fra islams gullalder" },
    `### Tallene som forandret alt
    I Europa skrev folk tall med romerske bokstaver. Prøv å regne ut MCCCXLIX minus CDXXXVII! I India hadde noen funnet på noe mye bedre: ti tegn, der *plassen* bestemmer hvor mye tegnet er verdt. Det tiende tegnet var **null**. Det betyr «ingenting», men gjør at vi ser forskjell på 15, 105 og 150. Lærde i Bagdad tok tallene i bruk, og fra den arabiske verden kom de til Europa.`,
    { f: F.tabell([["Romertall", "Tallene fra India"], ["XV", "15"], ["CV", "105"], ["CL", "150"], ["MCCCXLIX", "1349"]]), t: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500 og M = 1 000. Finnes det noen null i romertallene? Regnestykket over blir 1349 − 437 = 912." },
    `**Papiret** gikk en lignende vei. Det ble funnet opp i Kina. På 700-tallet lærte folk i Samarkand å lage det, og etterpå kom kunsten til Bagdad, Kairo og Spania. Papir er mye billigere enn skinn, og derfor kunne flere få bøker. Språket har også gjemt noen spor. *Algebra, alkohol, kaffe, sirup, magasin* og *sofa* er norske ord med røtter i arabisk.`,
    `### Gull i Mali
    Handelsveiene gikk også gjennom Sahara. I Vest-Afrika lå riket **Mali**, som var rikt på gull. I 1324 reiste kongen, **Mansa Musa**, til Mekka som pilegrim. Med seg hadde han tusenvis av mennesker og kameler med gull. I Kairo delte han ut så mye at gullet ble mindre verdt der i mange år. Hjemme fikk han bygd moskeer, og byen **Timbuktu** ble et senter for lærdom. Derfra er det bevart hundretusener av gamle håndskrifter.`,
    { visste: "**Ibn Battuta** fra Marokko dro på pilegrimsreise i 1325, rundt 21 år gammel. Han slo seg ikke til ro før nesten 30 år senere. Da hadde han besøkt India, Kina, Øst-Afrika og Mali, og reist rundt 12 000 mil. Så dikterte han en bok om alt sammen.", navn: "30 år på tur" },
    { feil: "«Europeerne fant opp boktrykk, papir og tall.»", rett: "Papir og trykking kommer fra Øst-Asia, og tallene fra India. Europeerne lærte av andre og forbedret noe, akkurat som andre hadde gjort før dem. Kunnskap vokser når den får reise." }
  ], oppg: [
    { grad: 1, sp: "Hvor kom det fra?\n\na) silke\n\nb) tallet null\n\nc) papir\n\nd) gullet til Mansa Musa", svar: "a) Kina, b) India, c) Kina, d) Mali i Vest-Afrika" },
    { grad: 2, sp: "Skriv tallene slik vi gjør det i dag:\n\na) XII\n\nb) LXV\n\nc) MDCCCXIV\n\nd) MCMV", svar: "a) 12, b) 65, c) 1814, d) 1905" },
    { grad: 3, sp: "Se på søylene med silkeprisen.\n\na) Hvor mye tjener kjøpmannen som kjøper i Samarkand og selger i Bagdad?\n\nb) Hvilke utgifter har han på veien? Nevn minst tre.", svar: "a) 45 − 20 = 25 mynter før utgiftene. b) For eksempel mat og vann, kameler, vakter, toll og overnatting. Han tar også en risiko: Varene kan bli stjålet eller ødelagt." },
    { grad: 4, sp: "«Det viktigste som ble fraktet på Silkeveien, veide ingenting.» Forklar hva som menes, og gi to eksempler.", linjer: 4, svar: "Setningen handler om ideer og kunnskap. For eksempel kom buddhismen fra India til Kina, og tallene fra India til den arabiske verden og Europa. Kunnskapen om å lage papir gikk fra Kina og vestover." },
    { grad: 5, sp: "Skriv svarbrevet som Miwnay kunne ha fått fra mora si, Chatis. Bruk noe du vet om reisen, veien og varene. Pass på at brevet ikke har med ting som ikke fantes i år 313.", linjer: 8, svar: "Vi vet ikke hva mora svarte, eller om hun fikk vite noe. Du kan for eksempel skrive at hun vil sende penger med en karavane, at veien er farlig, og at hun savner datteren og barnebarnet. Islam, papirpenger og trykte bøker hører til en senere tid." }
  ] },
  /* ---------- 2D ---------- */
  { navn: "Reisene over havet", ferd: ["sf6-oppdagelser"], km: "KM14697 KM14686", inn: [
    `Natt til 12. oktober 1492 sto en sjømann på et spansk skip og speidet i måneskinnet. De hadde ikke sett land på fem uker. Så ropte han: «Tierra!» Land!

    På stranda på den andre sida sto det noen og så tre store skip komme mot øya deres. De het **taínoer**, og øya kalte de Guanahani. Vi vet hva kapteinen het. Navnene på dem som sto på stranda, vet vi ikke, for ingen skrev dem ned. Husk det når du leser videre: Den samme dagen kan fortelles fra et skip og fra ei strand.`,
    `### Hvorfor seilte de ut?
    I Europa på 1400-tallet var pepper, kanel og muskat dyre varer fra Asia. Mange ledd skulle tjene på dem underveis. Kongene i **Portugal** og **Spania** ville finne sjøveien selv. De ønsket gull og makt, og de ville spre kristendommen. Samtidig var det blitt *mulig*: Skipene var bedre, og sjøfolk hadde lært å bruke **kompasset**, som først ble brukt i Kina.`,
    { f: F.kart("verden", { d: -1, utsnitt: [-45, -122, 62, 135], linje: [RUTE.columbus, RUTE.gama, RUTE.zheng], punkt: [["Lisboa", 38.7, -9.1, "ink"], ["Guanahani", 24, -74.5, "ink", "v"], ["Kozhikode", 11.2, 75.8, "ink", "h"], ["Nanjing", 32, 118.8, "ink", "v"], ["Malindi", -3.2, 40.1, "ink", "h"]], maks: 640 }), t: "**Rød:** Columbus 1492. **Blå:** Vasco da Gama 1497–98. **Oransje:** Zheng He, som seilte sju reiser mellom 1405 og 1433. Hvilke to kom til de samme kystene?" },
    `**Christofer Columbus** trodde at jorda var mye mindre enn den er. Han regnet med at Asia lå rett over havet mot vest. Derfor kalte han menneskene han møtte, for «indianere», og det navnet har hengt igjen. **Vasco da Gama** seilte i stedet sørover rundt Afrika og nådde India i 1498. I 1519 dro **Ferdinand Magellan** ut med fem skip og rundt 240 mann. Tre år senere kom ett skip hjem med 18 mann om bord. De var de første som hadde seilt rundt hele jorda. Magellan selv var drept på Filippinene.`,
    { f: flaater(), t: "Hvert merke er ett skip. Noen kilder sier at Zheng He hadde over 300. Forskerne er også uenige om hvor store skipene var. Mannskapet var på rundt 27 000. Columbus hadde rundt 90." },
    `Kinesiske **Zheng He** hadde altså seilt med verdens største flåte nesten hundre år før Columbus. Han besøkte India, Arabia og Øst-Afrika og kom hjem med gaver, blant annet en giraff til keiseren. Så bestemte en ny keiser at reisene var for dyre, og de tok slutt. Hva om Kina hadde fortsatt?`,
    { visste: "Folk fra Norden var i Amerika nesten 500 år før Columbus. På Newfoundland i Canada er det gravd ut hus fra vikingtida. I 2021 viste forskere at trær der ble felt med metallredskap akkurat i år 1021. De fant det ut ved å telle årringer.", navn: "År 1021" },
    `### Hvem oppdaget hvem?
    «Columbus oppdaget Amerika», står det i eldre bøker. Men det bodde kanskje 50 millioner mennesker i Amerika da han kom. (Anslagene varierer mye.) De levde i alt fra små grupper av jegere til riker med veier, skoler og store byer. Aztekernes hovedstad **Tenochtitlan** lå på ei øy i en innsjø og hadde rundt 200 000 innbyggere. Det var flere enn i noen by i Spania. Folk padlet mellom hagene, og på det største torget møttes titusener hver dag. Man kan ikke oppdage et sted der noen alt bor. Derfor sier vi heller at Columbus *kom til* Amerika.`,
    { eks: "Columbus skrev dagbok om det første møtet. Hva kan vi bruke den til?", f: F.kilde("De bar ingen våpen og kjente dem ikke, for jeg viste dem sverd, og de tok dem i eggen og skar seg. […] De må være gode tjenere og flinke.", { slag: "dagbok", tittel: "Fra dagboka til Columbus, 12. oktober 1492", hvem: "Bevart i et utdrag som presten Bartolomé de Las Casas skrev av" }), los: ["*Hvem forteller?* Columbus. Han ville imponere kongen og dronninga i Spania, som hadde betalt reisen.", "*Hva kan vi stole på?* Trolig at møtet var fredelig, og at taínoene ikke brukte jernsverd. Det hadde han ingen grunn til å dikte opp.", "*Hva avslører teksten om ham selv?* Allerede den første dagen tenker han på om folk kan bli tjenere. Det sier mer om planene hans enn om taínoene.", "*Hva mangler?* Taínoenes egen historie. Boka hans er dessuten borte. Vi har bare avskriften."], navn: "Slik spør du en kilde" },
    `### Erobringen
    I 1519 gikk spanjolen **Hernán Cortés** i land i Mexico med rundt 500 soldater. To år senere var aztekernes rike borte. I 1533 falt også **inkariket** i Peru. Hvordan kunne så få vinne over så mange?`,
    { f: brikker(["1. Kopper og andre nye sykdommer drepte svært mange", "2. Naboriker som hatet aztekerne, hjalp spanjolene", "3. Spanjolene hadde stålsverd, hester og kanoner"], ["rod", "oransje", "graa"]), t: "Tre årsaker som virket sammen. Sykdommene drepte flest." },
    `Folk i Amerika hadde aldri møtt sykdommer som **kopper** og meslinger, og kroppen hadde ikke noe forsvar mot dem. I løpet av hundre år døde de aller fleste, kanskje ni av ti. De som levde, måtte ofte arbeide i spanske gruver og på gårder. Noen spanjoler protesterte. Presten Las Casas, han som skrev av dagboka, brukte livet sitt på å fortelle kongen hvor grusomt urfolk ble behandlet.`,
    `### Poteten kommer til Norge
    Skipene fraktet også planter og dyr, og det forandret middagen i hele verden.`,
    { rad: [{ f: brikker(["Potet, tomat, mais", "Kakao, chili, vanilje", "Gresskar, kalkun"], ["gronn", "gronn", "gronn"]), t: "**Fra** Amerika **til** resten av verden" }, { f: brikker(["Hvete, ris, sukkerrør", "Hest, ku, sau, gris", "Kopper, meslinger"], ["bla", "bla", "rod"]), t: "**Til** Amerika **fra** resten av verden" }] },
    { tenk: "Pizza med tomatsaus, chili i Thailand og potetball i Norge: Hvilke av disse rettene kunne noen ha laget i 1400?", svar: "Ingen av dem. Tomat, chili og potet kommer fra Amerika og fantes ikke i Europa og Asia før etter 1492." },
    { gjor: "Lag to nyhetssaker om 12. oktober 1492, én for ei avis på skipet og én for ei avis på øya. Hver sak skal ha tittel, bilde (tegn) og fem setninger. Bruk bare det vi vet, og skriv «vi vet ikke» der kildene er tause.", navn: "To aviser, én dag" }
  ], oppg: [
    { grad: 1, sp: "Hvem var det?\n\na) kom til øyer ved Amerika i 1492\n\nb) seilte rundt Afrika til India\n\nc) ledet Kinas store flåte\n\nd) dro ut på den første reisen rundt hele jorda", svar: "a) Columbus, b) Vasco da Gama, c) Zheng He, d) Magellan" },
    { grad: 2, sp: "Hvilken mat ville vært borte fra kjøkkenet ditt uten reisene over Atlanterhavet? Skriv minst fem ting.", svar: "For eksempel: poteter, chips, ketsjup, popkorn, taco, sjokolade, vaniljeis, paprika og chili." },
    { grad: 3, sp: "Forklar hvorfor ordet «oppdaget» kan være misvisende i setningen «Columbus oppdaget Amerika». Skriv en setning som passer bedre.", svar: "For eksempel: Det bodde millioner av mennesker i Amerika, og folk fra Norden hadde vært der før. Bedre: «I 1492 kom Columbus til øyer ved Amerika, og etter det fikk Europa og Amerika fast kontakt.»" },
    { grad: 4, sp: "Sett årsakene til at spanjolene vant, i den rekkefølgen du mener var viktigst. Begrunn plassen til nummer én.", linjer: 5, svar: "For eksempel: 1. sykdommer, 2. hjelp fra andre folk i Mexico, 3. våpen og hester. Sykdommene drepte så mange at samfunnet sluttet å virke, og da ble det vanskelig å forsvare seg uansett våpen." },
    { grad: 5, sp: "«Reisene over havet var en stor framgang for verden.» Skriv to argumenter for og to imot. Hvem sin side ser du historien fra i hvert av dem?", linjer: 7, svar: "For eksempel, for: Folk fikk nye matplanter som reddet mange fra sult, og kunnskapen om jorda ble større. Imot: De fleste urfolk i Amerika døde eller mistet landet sitt, og slavehandelen begynte. Det første ses mest fra Europa, det andre fra Amerika og Afrika." }
  ] },
  /* ---------- 2E ---------- */
  { navn: "Menneskene som ble solgt", km: "KM14697 KM14689 KM14686", inn: [
    `Den 1. desember 1768 knuste et skip mot skjærene ved Arendal. Det het **Fredensborg** og var på vei hjem til København. Alle om bord berget livet. I 1974 fant dykkere vraket. Der lå støttenner fra elefanter og over tusen andre ting. Det kunne ha vært et vanlig handelsskip. Men noen måneder før hadde lasten vært mennesker.`,
    `I april 1768 seilte Fredensborg fra Gullkysten, der landet Ghana ligger i dag, med 265 afrikanere om bord. Kvinner, menn og barn. Turen over Atlanterhavet tok 78 dager. 24 av dem døde på veien, og flere døde like etter at de kom i land. De andre ble solgt på øya St. Croix i Karibia.`,
    `### Et bytte der mennesker var varer
    Store gårder i Amerika, kalt **plantasjer**, dyrket sukker, bomull og tobakk til Europa. Eierne ville ha arbeidere som de slapp å betale. I mer enn 300 år ble over **12 millioner mennesker** fraktet over havet fra Afrika. Nesten to millioner av dem døde om bord. Mange flere døde før de kom så langt som til skipet.`,
    { f: F.kart("verden", { d: -1, utsnitt: [-36, -100, 62, 40], linje: [{ p: [[48, -8], [30, -20], [9, -20], [2.5, -8]], farge: "bla" }, { p: [[1, -4], [-1, -26], [13, -55]], farge: "rod" }, { p: [[21, -62], [36, -48], [49, -14]], farge: "gronn" }], punkt: [["Gullkysten", 5.3, -1.2, "ink", "h"], ["Danske øyer", 17.9, -64.8, "ink", "v"]], tekst: [["våpen, tøy, brennevin", 35, 4, "bla", 13], ["mennesker", -8, -26, "rod", 14], ["sukker, bomull, tobakk", 46, -52, "gronn", 13]], maks: 500 }), t: "Trekanthandelen. Skipene seilte sjelden tomme. Følg pilene rundt og si høyt hva som ble fraktet på hver del." },
    `Mennesker ble tatt til fange i kriger eller ranet fra hjemmene sine, også av afrikanske herskere og kjøpmenn som selv tjente på handelen. På kysten ventet europeiske fort med fangehull. Navnet «slave» sier ikke noe om hvem et menneske er. Derfor skriver mange i dag **slavegjort**: Det var noe noen gjorde mot dem.`,
    { f: F.soyler([["Brasil", 4.9, "rod"], ["Karibia", 4.4, "oransje"], ["Nord-Amerikas fastland", 0.4, "bla"]].map(([a, b, c]) => [a === "Nord-Amerikas fastland" ? "Senere USA" : a, b, c]), { d: -1, over: true, steg: 1, enhet: "millioner" }), t: "Omtrent hvor mange slavegjorte som kom levende fram, på hele 1500- til 1800-tallet. De fleste andre kom til kolonier på fastlandet i Sør- og Mellom-Amerika. Mange tror at de fleste kom til USA. Hva viser søylene?" },
    `### Han som skrev det ned
    **Olaudah Equiano** kjøpte seg fri og ga ut boka om livet sitt i London i 1789. Den ble lest av tusenvis og hjalp dem som kjempet mot slavehandelen.`,
    { f: F.kilde("Det første jeg så da jeg kom til kysten, var havet og et slaveskip som lå for anker og ventet på lasten sin. Det fylte meg med forundring, som snart ble til redsel. […] Jeg spurte om vi skulle bli spist av disse hvite mennene med fæle blikk, røde ansikter og langt hår.", { slag: "Selvbiografi", tittel: "Olaudah Equiano: Livet mitt (1789)", hvem: "Oversatt fra engelsk og kortet ned" }), t: "Equiano forteller at han var elleve år da han ble bortført. Noen forskere mener han kan ha vært født i Amerika, og at han her forteller det han hadde hørt fra andre." },
    { snakk: "Equiano var redd for at de hvite mennene var monstre. Hvorfor er det nyttig å høre historien fra ham, og ikke bare fra kapteinen på skipet? Betyr det mye om han opplevde akkurat dette selv, eller om han samlet det andre hadde fortalt?" },
    `### Danmark–Norge var med
    Norge var i union med Danmark. Kongen i København hadde fort på Gullkysten og eide tre øyer i Karibia: **St. Thomas**, **St. Jan** og **St. Croix**. Danske og norske skip fraktet rundt 100 000 mennesker i alt. Mange av sjøfolkene var norske, og sukkeret havnet på bord i København, Bergen og Christiania, som Oslo het den gangen.

    I 1792 bestemte kongen at handelen over havet skulle bli forbudt, som et av de første landene i Europa. Men forbudet skulle ikke gjelde før i 1803. I mellomtida ble det fraktet *flere* mennesker enn før, for eierne ville skaffe seg nok. Og de som alt var slavegjort, forble det.`,
    { tenk: "Loven kom i 1792, men gjaldt først fra 1803. Hvem tjente på at det tok elleve år? Hvem tapte?", svar: "Plantasjeeierne og skipseierne tjente, for de fikk tid til å kjøpe flere mennesker. De som tapte, var alle de som ble bortført i disse årene, mer enn 30 000." },
    `### De som sa nei
    Folk gjorde motstand hele tida. Noen rømte og bygde egne landsbyer i fjell og skog. Noen arbeidet sakte, ødela redskap eller holdt fast på språk, sanger og tro som var forbudt. Noen gjorde opprør på skipene.

    Den 3. juli 1848 møttes tusenvis av slavegjorte foran fortet på St. Croix. En av lederne var **John Gottliff**, som ble kalt Buddhoe. De krevde frihet samme dag, ellers ville de brenne byen. Guvernøren ga etter. Ingen av de frie fikk penger for årene de hadde arbeidet. Det var eierne som fikk erstatning.`,
    { f: F.tidslinje([[1804, "Haiti", "rod"], [1848, "Dansk Vestindia", "gronn"], [1865, "USA", "bla"], [1888, "Brasil", "lilla"]], { fra: 1780, til: 1900 }), t: "Slaveriet blir forbudt. Haiti ble et fritt land etter et opprør av slavegjorte. Der avskaffet de slaveriet selv." },
    `### Sporene i dag
    For å forsvare slaveriet påsto mange europeere at folk med mørk hud var mindre verdt. Det var aldri sant, men tanken levde videre og er en av røttene til **rasismen** i dag. Samtidig har etterkommerne av de slavegjorte skapt mye av det verden er glad i, som jazz, blues, samba og reggae.

    I dag sier menneskerettighetene at alt slaveri er forbudt. Likevel finnes det mange som blir tvunget til å arbeide uten å kunne si nei eller slutte. Det kalles **moderne slaveri**, og politi og organisasjoner i mange land arbeider for å stoppe det.`,
    { regel: "Når du skriver om vonde ting i historien: Bruk ord som viser at det gjaldt mennesker. Fortell hvem som gjorde hva. Ta med dem som gjorde motstand. Gi tall, men også et navn.", navn: "Å fortelle med respekt" }
  ], oppg: [
    { grad: 1, sp: "Hvilket land ble det første der slavegjorte gjorde opprør og fikk et fritt land? Hvilket årstall var det?", svar: "Haiti i 1804" },
    { grad: 1, sp: "Fyll inn: Skipene seilte fra ____ med våpen og tøy, fra ____ med mennesker og fra ____ med sukker.", svar: "Europa, Afrika, Amerika" },
    { grad: 2, sp: "Hvor mange av dem som var om bord på Fredensborg da skipet forlot Afrika, kom levende fram? Regn med at 24 døde på veien.", svar: "265 − 24 = 241 mennesker" },
    { grad: 2, sp: "Hvorfor skriver mange «slavegjort» i stedet for «slave»?", svar: "Fordi det viser at dette var mennesker som andre tok friheten fra. Det er ikke noe et menneske er." },
    { grad: 3, sp: "Finn to grunner til at plantasjeeierne ville ha slavegjorte arbeidere, og én grunn til at handelen kunne holde på så lenge.", svar: "For eksempel: De slapp å betale lønn, og de kunne tvinge folk til hardt arbeid. Handelen holdt på lenge fordi mange tjente godt på den, og fordi de som bestemte, påsto at afrikanere var mindre verdt." },
    { grad: 4, sp: "Hvilken kilde ville du ha valgt for å finne ut a) hvor mange som var om bord på Fredensborg, b) hvordan det føltes å være der? Forklar.\n- skipets regnskapsbok\n- en bok skrevet av en som ble fraktet på et slaveskip\n- en reklame for sukker", linjer: 4, svar: "a) Regnskapsboka, for der talte de mennesker som varer. b) Boka, for bare den som var der, kan fortelle hvordan det føltes. De to sammen gir det beste bildet." },
    { grad: 5, sp: "Danske øyer i Karibia ble solgt til USA i 1917. Noen mener at Danmark og Norge bør si unnskyld for slavehandelen. Andre mener at de som lever i dag, ikke har skyld i det. Skriv et argument for hvert syn, og hva du mener selv.", linjer: 7, svar: "For eksempel, for: Landene ble rikere av handelen, og en unnskyldning viser at vi tar det på alvor. Mot: De som gjorde det, er døde, og man kan ikke be om unnskyldning for andre. Noen mener det viktigste er å lære om det og å kjempe mot rasisme i dag." }
  ] }
  ],
  sam: [
    "Et **århundre** er hundre år. 1300-tallet og det 14. århundret er det samme. Årene før Kristus teller vi baklengs.",
    "Middelalderen i Europa varte fra omtrent 500 til 1500. Ni av ti var bønder. Treskifte og bedre plog ga mer mat, og byene vokste.",
    "**Svartedauden** kom til Norge i 1349. Svært mange døde, men de som levde, kunne ofte få bedre jord og høyere lønn.",
    "**Silkeveien** var et nett av veier mellom Kina og Middelhavet. Varer, tro og kunnskap gikk fra by til by.",
    "I **islams gullalder** samlet lærde i Bagdad kunnskap fra mange folk og fant ut mye nytt. Tallene våre kommer fra India.",
    "Reisene fra Europa førte til at riker i Amerika ble erobret, og at de fleste urfolk der døde, mest av sykdommer.",
    "Over 12 millioner mennesker ble fraktet fra Afrika som slavegjorte. Danmark–Norge var med. De slavegjorte kjempet selv for friheten.",
    "Spør alltid en kilde: Hvem forteller, hvorfor, og hvem får vi ikke høre fra?"
  ]
}
]);
}
