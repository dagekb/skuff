/* Engelsk førskole, kapittel 4 (familie og kropp) og 5 (mat og leker). Tegnesakene står i engelsk-0.js */
{
const B0 = BOKER["engelsk-0"];
/* ---------- Kapittel 4: bildene ---------- */
function K4(V) {
const { S, P, C, E, R, G, lem, TX, fig, klipp, FOLK, hode, person, katt, hund, sol, sky, tre, hus, bg, scene, ark, blomst, HEX, RØD, GUL, GRO, BLA, LIL, BRU, LYS, GRA, TUR, HV, ENG, ST, OS, rot, fart, note, seq, phode, pick, GRACE, dbuss, T, GP, BARN, bilde, staar, nr, skille, rad, ring, strek, omriss, tegn, felt, helside, si, serie, barn, pic, folk, MUM, DAD, BABY, GMA, GPA, SIS, BRO, rom, vindu, teppe } = V;
const { strimmel } = B0.k1();
const PAPPA = { hud: "#f0c9a4", haar: "#5a3722", fris: "kort", genser: "#7fae5a", bukse: "#3a3f55", sko: "#5b3b24", voksen: true, briller: "#3c3a52" }, SOSTER = { hud: "#f3cfae", haar: "#e0b45a", fris: "hale", genser: "#ff8fb3", bukse: "#3f78c4", sko: "#fff" }, OMFAR = { hud: "#c98f62", haar: "#211a1c", fris: "kort", skjegg: true, genser: "#e9d9bd", bukse: "#3a3f55", sko: "#5b3b24", voksen: true }, YASMIN = { hud: "#d7a172", haar: "#211a1c", fris: "luggbob", genser: "#d8432a", bukse: "#2f3b57", sko: "#fff" }, ADAM = { hud: "#d7a172", haar: "#211a1c", fris: "kroll", genser: "#6cc4ea", bukse: "#5a4a3c", sko: "#d8432a" };
const F = Object.assign({}, FOLK, { pappa: PAPPA, soster: SOSTER, omfar: OMFAR, yasmin: YASMIN, adam: ADAM });
// Et portrett: hode og skuldre
const port = (n, x, y, s, o = {}) => { const p = F[n]; return G(x, y, s, P("M-34 62C-34 36 -20 28 0 28C20 28 34 36 34 62Z", p.genser) + hode(p, { munn: "ler", ...o })); };
const RAMMER = [["leo", ["far"], "my dad"], ["mira", ["mamma", "pappa", "soster"], "my mum, my dad,\nmy sister"], ["omar", ["mor", "omfar", "yasmin", "adam"], "my mum, my dad,\nmy sister, my brother"], ["una", ["ahkku"], "my grandma"]];
const ramme = (d, h, l, tint) => klipp(`<rect x="26" y="26" width="${d - 52}" height="${h - 52}"/>`, `<rect width="${d}" height="${h}" fill="${tint}"/>` + l.map((n, i) => { const barna = /adam|soster|yasmin/.test(n), k = l.length, x = d / 2 + (i - (k - 1) / 2) * (k < 3 ? 112 : (d - 76) / k), s = (k < 3 ? 1.75 : k > 4 ? 1.08 : 1.24) * (barna ? .88 : 1); return port(n, x, h - 26 - 62 * s + 4, s); }).join("")) + P(`M14 14H${d - 14}V${h - 14}H14ZM26 26V${h - 26}H${d - 26}V26Z`, LYS, 3, 'fill-rule="evenodd"');
const familier = () => felt(RAMMER.map(([n, l, t], i) => d => G(16, 14, 1, ramme(d - 32, 250, [n].concat(l), ["#e3f1fb", "#fdf0d3", "#e6f4df", "#fbe3ec"][i])) + t.split("\n").map((q, j, a) => TX(d / 2, 300 + j * 38 - (a.length - 1) * 6, q, { s: 32 })).join("")), { kol: 2, h: 356 });
const vegg = () => scene(1000, 560, rom(1000, 560, 420, "#fbe6bf", "#d9ab78") + RAMMER.map(([n, l], i) => G([30, 218, 508, 798][i], [40, 30, 30, 40][i], .6, ramme([290, 460, 460, 290][i], 260, [n].concat(l), ["#e3f1fb", "#fdf0d3", "#e6f4df", "#fbe3ec"][i]))).join("") + teppe(500, 510, 420, 44, "#8fc3ee") + G(500, 530, 1.7, pick({ v: "foran", se: 2, oye: "trist", munn: "aapen" })) + barn("una", 820, 540, { munn: "smil", se: -2, h: [40, -120] }, 1.5) + barn("leo", 150, 540, { munn: "ler", se: 2, v: [-40, -116] }, 1.5) + barn("omar", 680, 540, { munn: "smil", se: -2 }, 1.45) + barn("mira", 300, 540, { munn: "smil", se: 2 }, 1.5) + si(476, 206, "My Grace!", { til: [20, 58], s: 46 }), "Fire familiebilder henger på veggen. Pickle ser på dem");
const hvem = () => ring([["mum", "grandma", "baby"], ["brother", "grandpa", "dad"], ["sister", "mum", "grandma"], ["baby", "grandpa", "sister"]], { h: 138, s: 1.2 });
const eier = () => strek(["dad", "baby", "sister", "grandma"], [() => G(4, -6, .62, pic("sock")()), () => G(0, 0, .8, pic("shoe")()), () => P("M-44 -6C-44 -22 -6 -22 -6 -6C-6 14 -44 14 -44 -6ZM6 -6C6 -22 44 -22 44 -6C44 14 6 14 6 -6Z", "#dff1fb", 4, 'style="stroke:#7a5bd0"') + OS("M-6 -8Q0 -14 6 -8M-44 -8L-54 -20M44 -8L54 -20", "#7a5bd0", 4), () => G(0, -8, 1.5, pic("shoe")())], { h: 116, s: 1.05 });
const ansikter = () => felt([MUM, DAD, BABY, GMA].map((p, i) => d => G(d / 2, 146, 2.5, hode(p, { munn: "smil" }).replace(P("M-9 10Q0 19 9 10"), "")) + nr(40, 40, i + 1, ENG, 24)), { h: 270 });
const gjett = () => ring([["baby", "dad", "grandma"], ["grandma", "brother", "grandpa"], ["mum", "baby", "cat"]], { h: 126, s: 1.12 });
/* 4B */
const lab = (t, x, y, tx, ty, a) => ST(`M${x + (a === "end" ? 12 : -12)} ${y - 14}L${tx} ${ty}`, "#5b6078", 3) + C(tx, ty, 7, ENG, 0) + TX(x, y, t, { s: 46, a });
const kropp = () => helside(scene(1000, 1240, `<rect width="1000" height="1240" fill="#eaf6fc"/>` + E(500, 1160, 300, 34, "#cfe6f3", 0) + G(500, 1160, 6.2, person("leo", { munn: "ler", v: [-50, -64], h: [50, -64] }))
  + lab("hair", 220, 120, 390, 176, "end") + lab("head", 780, 120, 610, 200, "start") + lab("eye", 220, 262, 420, 318, "end") + lab("ear", 780, 300, 672, 336, "start") + lab("nose", 780, 392, 506, 352, "start") + lab("mouth", 220, 392, 474, 410, "end") + lab("neck", 780, 484, 500, 478, "start") + lab("shoulder", 250, 500, 400, 560, "end") + lab("arm", 210, 640, 270, 640, "end") + lab("tummy", 800, 610, 540, 690, "start") + lab("hand", 250, 890, 212, 800, "end") + lab("leg", 780, 900, 570, 900, "start") + lab("knee", 230, 960, 440, 950, "end") + lab("foot", 780, 1120, 590, 1130, "start"), "Leo med navn på kroppsdelene på engelsk"));
const peker = () => scene(1000, 380, rom(1000, 380, 290, "#fdeee6") + barn("leo", 560, 366, { munn: "ler", oye: "lukket", v: [-44, -66], h: [44, -66] }, 1.85) + staar(420, 366, "table", 1.5) + G(424, 276, 1.55, pick({ v: ["ned", 104], munn: "aapen", oye: "glad" })) + si(210, 44, "Nose!", { til: [128, 60], s: 58 }) + barn("una", 830, 366, { munn: "ler", se: -2, h: [8, -112] }, 1.7), "Pickle kiler Leo på nesa");
const DEL = () => ring([["nose", "ear", "foot"], ["eye", "hand", "leg"], ["knee", "mouth", "hair"], ["foot", "finger", "ear"]], { h: 146, s: 1.3 });
const passer = () => strek(["hat", "sock", "ring", "trousers"], ["finger", "leg", "head", "foot"], { h: 110, s: 1 });
const mon = ({ f = LIL, o = 2, a = 2, b = 2, ore = 1, horn = 0, munn = 1 } = {}) => seq(b).map(i => { const x = (i - (b - 1) / 2) * Math.min(38, 96 / b); return lem(`M${x} -8V26`, 11, f) + E(x + 4, 32, 13, 7, f); }).join("") + seq(a).map(i => { const z = i % 2 ? 1 : -1, y = -78 + Math.floor(i / 2) * 34; return lem(`M${z * 52} ${y}Q${z * 84} ${y + 6} ${z * 92} ${y - 24}`, 10, f) + C(z * 93, y - 28, 9, f); }).join("") + (ore ? E(-58, -128, 13 * ore, 18 * ore, f) + E(58, -128, 13 * ore, 18 * ore, f) : "") + (horn ? P("M-34 -156L-44 -190L-16 -166ZM34 -156L44 -190L16 -166Z", "#fff3dc") : "") + P("M-62 -4C-78 -110 -52 -168 0 -168C52 -168 78 -110 62 -4Q0 12 -62 -4Z", f) + E(0, -40, 34, 30, "#fff", 0, 'opacity=".35"') + seq(o).map(i => { const x = (i - (o - 1) / 2) * (o > 3 ? 27 : 34), r = o === 1 ? 24 : o > 3 ? 12 : 15; return C(x, -122, r, HV, 2.6) + C(x + 1, -120, r * .45, S, 0); }).join("") + (munn ? P("M-26 -84Q0 -64 26 -84Q18 -52 0 -52Q-18 -52 -26 -84Z", "#8b1e2d") + P("M-12 -76L-7 -66L-1 -74ZM4 -74L9 -66L14 -77Z", HV, 1.6) : "");
const monstre = () => { const l = [{ f: "#7fc7c0", o: 3, a: 2, b: 2 }, { f: "#c9a8f0", o: 1, a: 4, b: 2, horn: 1 }, { f: "#ffb36b", o: 2, a: 2, b: 4, ore: 2 }, { f: "#a5d86e", o: 4, a: 4, b: 3, ore: 0 }]; return felt(l.map((m, i) => d => G(d / 2, 262, 1.06, mon(m)) + nr(40, 40, i + 1, ENG, 24)), { kol: 4, h: 322, f: ["#fdf0d3", "#e3f1fb", "#fbe3ec", "#ece4fa"] }); };
const tomtMonster = () => ark(1000, 540, R(5, 5, 990, 530, HV, 22, 3) + P("M350 480C310 290 360 170 500 170C640 170 690 290 650 480Q500 506 350 480Z", "none", 4), "Et tomt monster å tegne på");
const gris = () => fig(1000, 280, `<rect width="1000" height="280" fill="#e6f4df"/>` + seq(5).map(i => staar(100 + i * 192, 262, "pig", [1.7, 1.5, 1.5, 1.4, 1.15][i])).join("") + G(178, 262, .62, T.kurv()) + G(292, 128, .72, hus({ farge: "#ffcf5a", pipe: false })) + E(484, 96, 58, 13, HV) + P("M448 90C444 58 476 44 502 54C526 62 526 84 516 92Z", "#a9583a") + E(504, 76, 13, 11, "#f2a58e", 2) + E(676, 96, 54, 13, HV) + E(676, 94, 34, 7, "none", 1.8) + si(872, 40, "Wee! Wee!", { til: [-22, 56], s: 34 }), "Fem griser, én for hver tå. Den siste griner");
/* 4C */
const laurbaer = (y, c) => P(`M-10 ${y}Q250 ${y + 90} 500 ${y + 20}T1010 ${y}`, "none", 3) + seq(11).map(i => { const x = 40 + i * 92, yy = y + 34 + 26 * Math.sin(i * .62 + .3); return P(`M${x - 24} ${yy}h48l-24 44Z`, [RØD, GUL, BLA, GRO, "#ff8cc0"][(i + c) % 5]); }).join("");
const vogn = (x, y, s, inni) => G(x, y, s, inni + P("M-70 -70H60C60 -24 30 -10 0 -10C-40 -10 -66 -30 -70 -70Z", "#7a5bd0") + P("M60 -70C64 -130 0 -150 -20 -126L-6 -70Z", "#9b7fe0") + P("M-70 -70L-104 -104", "none", 6) + P("M-30 -10L-40 8M30 -12L36 8", "none", 5) + C(-40, 12, 20, "#5b6078") + C(36, 12, 20, "#5b6078") + C(-40, 12, 9, GUL, 2) + C(36, 12, 9, GUL, 2));
const fest = () => helside(scene(1000, 1330, `<rect width="1000" height="1160" fill="#d8d3c6"/><rect width="1000" height="600" fill="#e9b48a"/>` + seq(12).map(j => `<path d="M0 ${j * 50}H1000" stroke="#d39a6d" stroke-width="3"/>` + seq(11).map(i => `<path d="M${i * 100 + (j % 2) * 50} ${j * 50}v50" stroke="#d39a6d" stroke-width="3"/>`).join("")).join("") + P("M0 600H1000", "none", 3)
  + `<rect x="300" y="170" width="400" height="432" fill="#c9ebfb"/>` + `<rect x="300" y="400" width="400" height="60" fill="#8fcf83"/><rect x="300" y="458" width="400" height="144" fill="#7d8190"/><path d="M300 584H700" stroke="#fff" stroke-width="4" stroke-dasharray="26 20"/>` + G(646, 402, .7, tre()) + klipp('<rect x="300" y="170" width="400" height="432"/>', G(478, 536, .84, dbuss({ folk: true, vink: true }))) + P("M300 602V250Q300 170 380 170H620Q700 170 700 250V602", "none", 5) + `<path d="M302 172H380Q302 172 302 250ZM698 172H620Q698 172 698 250Z" fill="#e9b48a"/>`
  + vindu(60, 220, 150, 180, "", HV) + vindu(790, 220, 150, 180, "", HV) + klipp(`<rect x="799" y="229" width="132" height="162"/>`, `<rect x="799" y="229" width="132" height="162" fill="#5b5166"/>` + port("nabo", 865, 330, 1.25)) + R(786, 392, 158, 16, HV, 4) + G(135, 394, .8, katt({ farge: "#8f98aa" })) + R(56, 392, 158, 16, HV, 4) + laurbaer(40, 0) + laurbaer(104, 2)
  + barn(F.mor, 246, 880, { munn: "ler" }, 1.6) + barn(F.omfar, 372, 880, { munn: "ler", h: [44, -120] }, 1.62) + barn(F.mamma, 500, 880, { munn: "ler" }, 1.58) + barn(F.pappa, 626, 880, { munn: "smil" }, 1.64) + barn(F.far, 752, 880, { munn: "ler", h: [50, -170] }, 1.64)
  + R(170, 730, 660, 24, LYS, 4) + P("M178 752H822L836 880Q780 866 740 880T640 880T540 880T440 880T340 880T240 880T164 880Z", HV) + seq(6).map(i => `<path d="M${230 + i * 108} 754V868" stroke="#f3c3cc" stroke-width="16"/>`).join("") + staar(500, 732, "cake", 1.35) + staar(250, 732, "juice", .74) + staar(330, 732, "bread", .82) + staar(660, 732, "pizza", .82) + staar(760, 732, "orange", .6) + staar(806, 732, "apple", .5)
  + barn(F.ahkku, 104, 880, { munn: "ler", h: [44, -84] }, 1.5) + staar(166, 780, "guitar", 1.5, { snu: 40 })
  + vogn(890, 880, 1.35, G(6, -58, .92, rot(-14, pick({ v: "ned", hale: false, munn: "lukket", se: -2 }))))
  + barn("omar", 150, 1120, { munn: "ler", se: 2 }, 1.45) + barn(F.adam, 276, 1100, { munn: "ler", v: [-44, -146], h: [44, -146] }, 1) + G(480, 1110, 1.42, BARN.dance("una")) + G(620, 1120, 1.42, BARN.jump("leo")) + barn("mira", 356, 1130, { munn: "ler", h: [6, -110] }, 1.42) + barn(F.yasmin, 756, 1130, { munn: "o", h: [44, -88] }, 1.56) + staar(846, 1016, "balloon", 1) + barn(F.soster, 930, 1140, { munn: "smil" }, 1.2)
  + staar(74, 1150, "gift", .8) + staar(226, 1150, "drum", .7) + staar(848, 1150, "shoe", .6) + staar(546, 1150, "hat", .56)
  + strimmel(["cake", "gift", "drum", "cat", "hat", "balloon", "guitar", "shoe"], 1160), "Fest i bakgården med alle familiene. Pickle gjemmer seg i barnevogna"));
return { F, port, vegg, familier, hvem, eier, ansikter, gjett, kropp, peker, DEL, passer, mon, monstre, tomtMonster, gris, fest, laurbaer };
}
B0.k4 = () => K4(B0.v());
/* ---------- Kapittel 4: teksten ---------- */
B0.mer = [...(B0.mer || []), () => { const V = B0.v(), B = B0.k4(), { hoyt, O, voksen, tegn, en, kort } = V; return en([
  { navn: "Me and my family", f: B.vegg(), laer: ["å si hvem som er i familien din", "ord for kroppen", "å gjøre det noen ber om på engelsk"],
    inn: ["Pickle fant ingen familie i jungelboka. Nå vil barna vise fram sine egne. De henger opp bilder på veggen.\n\nHvem er like på bildene? Hvem tror dere Pickle savner?"],
    del: [
      { navn: "This is my mum", ferd: ["e0-familie"], antall: 0,
        inn: [
          "Storesøsteren til Omar heter Yasmin. Hun går på skolen og har engelsk der. Hun lærer dem hva de skal si.\n\n«~This is my dad~», sier Leo stolt. Leo og pappa er to.\n\n«~This is my grandma~», sier Una. Una bor hos áhkku. Áhkku er samisk, og på engelsk blir det ~grandma~.\n\nMira har to hjem, og Omar har lillebror. Pickle ser på alle bildene.\n\n«~My … my … my Grace!~» sier Pickle.\n\nGrace? Hvem er Grace?",
          { f: B.familier() },
          { f: kort("mum dad sister brother baby grandma grandpa cat dog teddy", { kol: 5 }) },
          { regel: "- ~This is my mum.~ Dette er mammaen min.\n- ~This is my brother.~ Dette er broren min.\n- ~Who is this?~ Hvem er dette?", navn: "Slik viser du fram" },
          voksen("**Th** i ~this~ og ~brother~ lages på samme sted som i ~thank you~: tunga mellom tennene. Men nå skal det brumme. Legg en finger på halsen, og kjenn at det dirrer.\n\n~Mum~ sier de i England. I USA sier de ~mom~.\n\nLær de ordene barnet trenger til sin familie, for eksempel ~stepdad~ (stefar), ~aunt~ (tante), ~uncle~ (onkel) eller ~my two mums~. Alle slags familier er ekte familier."),
          { gjor: "Si ~Good morning!~ som en baby. Så som en sliten pappa, og så som en gammel bestemor.\n\nDe andre gjetter hvem du er: ~It's the baby!~ Bruk stemmen, ansiktet og kroppen.", navn: "Stemmeleken" }
        ],
        oppg: [
          O(1, hoyt("Hvem er det? Sett ring.", "~This is my mum.~", "~This is my dad.~", "~This is my sister.~", "~This is my baby brother.~"), B.hvem(), "1 mamma med knute i håret, 2 pappa med skjegg, 3 søster med fletter, 4 babyen. ~Baby brother~ er en veldig liten lillebror."),
          O(2, "Alt er blandet i gangen! Hvem eier hva? Trekk strek. Si det sammen: ~This is my sock!~", B.eier(), "Pappaen har den store skoen, søsteren den lille skoen, babyen sokken og bestemoren brillene."),
          O(3, hoyt("Noen har glemt å tegne munnene. Hør hvordan alle har det, og tegn dem.", "~Mum is happy.~", "~Dad is surprised.~", "~The baby is sad.~", "~Grandma is happy.~"), B.ansikter(), "1 glad, 2 overrasket med åpen munn, 3 lei seg, 4 glad."),
          O(4, hoyt("Gåter om familien. Sett ring.", "~I'm very small. I can't walk. I drink milk. Who am I?~", "~I'm your dad's dad. Who am I?~", "~I say meow. Who am I?~"), B.gjett(), "1 babyen, 2 bestefaren, 3 katten. Noen regner katten med i familien!"),
          O(5, "Tegn familien din, akkurat slik den er. Pek på én om gangen og si: ~This is my …~", tegn(470, "My family"), "~Family~ betyr familie. Har du to hjem, kan du tegne to hus. Dyr og bamser er velkomne.")
        ] },
      { navn: "Touch your nose!", ferd: ["e0-kroppen"], antall: 0,
        inn: [
          "Pickle lander på bordet og stikker vingen opp i ansiktet til Leo. «~Nose!~»\n\n«Hihi, det kiler!» ler Leo. «~Ear!~» sier Pickle. «~Tummy! Knee!~»\n\nLeo ler så høyt at naboen kommer ut på balkongen for å se.",
          { f: B.peker() },
          { regel: "- ~Touch your nose!~ Ta på nesa di!\n- ~One hand, two hands.~ Én hånd, to hender.\n- ~One foot, two feet.~ Én fot, to føtter. Dette ordet er en luring og får ikke s.", navn: "Slik sier du det" },
          { f: B.kropp(), t: "Pek på Leo og på deg selv. Si ordet begge gangene." },
          { les: "Clap your hands", tekst: "~Clap your hands, one, two, three!~\n~Touch your nose and touch your knee!~\n~Shake your arms and stamp your feet!~\n~Turn around and find a seat!~", dikt: true },
          voksen("Gjør det dere sier: Klapp tre ganger, ta på nesa og kneet, rist på armene, stamp med føttene, snu dere rundt, og finn et sted å sitte. Si det fortere for hver gang.\n\nK-en i ~knee~ sier vi ikke. Ordet begynner rett på n.", "Slik leker dere regla"),
          { gjor: "Lim to kroppsdeler sammen, helt på liksom. Den voksne sier: ~Hand to knee!~ Da setter alle ei hånd på et kne og holder den fast.\n\nFortsett: ~Finger to nose! Elbow to tummy!~ (albue til magen) ~Foot to foot!~ Klarer dere å gå gjennom rommet uten at limet slipper?", navn: "Limleken" },
          { les: "This little pig", tekst: "~This little pig went to market,~\n~This little pig stayed at home,~\n~This little pig had roast beef,~\n~This little pig had none,~\n~And this little pig cried, “Wee! Wee! Wee!”~\n~All the way home.~", av: "Gammel engelsk tåregle", dikt: true, f: B.gris() },
          voksen("Ta barnet på tærne, én gris på hver tå. Begynn med stortåa. På den siste løper fingrene helt opp til magen og kiler.\n\nDen første grisen gikk på torget, den andre var hjemme, den tredje fikk steik, den fjerde fikk ingenting, og den femte skrek hele veien hjem.", "Slik gjør dere det")
        ],
        oppg: [
          O(1, hoyt("Ta på din egen først. Sett så ring på bildet.", "~Touch your nose!~", "~Touch your hand!~", "~Touch your knee!~", "~Touch your ear!~"), B.DEL(), "1 nesa, 2 hånda, 3 kneet, 4 øret."),
          O(2, "Hvor skal klærne og ringen være? Trekk strek til riktig del av kroppen, og si ordet.", B.passer(), "Hatten på hodet (~head~), sokken på foten (~foot~), ringen på fingeren (~finger~) og buksa på beina (~legs~)."),
          O(3, hoyt("Hvilket monster er det? Pek, og si tallet på engelsk.", "~It has one big eye.~", "~It has two eyes and four legs.~", "~It has four arms and four eyes.~", "~It has three eyes and two arms.~"), B.monstre(), "1 er monster ~two~, 2 er monster ~three~, 3 er monster ~four~, og 4 er monster ~one~."),
          O(4, hoyt("Dette monsteret er ikke ferdig. Tegn det som mangler.", "~It has three eyes.~", "~It has a small mouth.~", "~It has two very long arms.~", "~It has green hair.~"), B.tomtMonster(), "Tre øyne, en liten munn, to veldig lange armer og grønt hår."),
          O(5, "Lag ditt eget monster. Fortell den voksne om det på engelsk: ~My monster has …~ Klarer den voksne å tegne det samme uten å kikke?", tegn(380, "My monster"), "For eksempel ~My monster has five feet and a blue nose.~ Legg tegningene ved siden av hverandre. Er de like?")
        ] },
      { navn: "Where is Pickle?", km: "KM13334",
        inn: [
          "Fest i bakgården! Alle familiene er her. Det er kake på bordet, musikk og ballonger. «~Hello! Hello!~» roper alle til alle.\n\nMen ~where is Pickle?~ Og hør! Tuut, tuut! Hva var det?",
          { gjor: "Ta med dere en bamse. Gjem den mens de andre lukker øynene.\n\nDe andre leter, og du hjelper dem med tre ord. ~Cold!~ betyr at de er langt unna. ~Warm!~ betyr at de er nærmere. ~Hot! Hot! Hot!~ Da er de rett ved.\n\nPå norsk kaller vi leken «Tampen brenner».", navn: "Cold, warm, hot" },
          { f: B.fest(), t: "Finn tingene i raden nederst. Fargelegg ringen under når du har funnet dem." }
        ],
        oppg: [
          O(1, hoyt("Finn og pek. ~Where is …~", "~the cake?~", "~the cat?~", "~the guitar?~", "~Pickle?~"), "", "Kaka står midt på bordet, katten sitter i vinduet, áhkku spiller gitar, og Pickle ligger i barnevogna."),
          O(2, "Finn familiene på bildet. Pek og si: ~This is Leo's dad. This is Una's grandma.~ Hvem av de voksne er mammaen til Mira?", "", "Pappaen til Leo vinker ved bordet. Áhkku står lengst til venstre. Mammaen til Mira har gult hår og står bak kaka."),
          O(3, hoyt("~Who is it?~ Hvem er det?", "~He is jumping.~", "~She is dancing.~", "~She has a red balloon.~"), "", "1 Leo hopper, 2 Una danser, 3 Yasmin har ballongen. ~He~ betyr han, og ~she~ betyr hun."),
          O(4, "Velg en person på bildet, men ikke si hvem. Gi hint på engelsk om håret, klærne eller det personen gjør. Den voksne gjetter.", "", "For eksempel ~Red hair! Dancing!~ Det er Una. Ett ord er nok til et hint."),
          O(5, "Hvem ville du tatt med på festen? Tegn dere to sammen.", tegn(500, "This is me and my …"), "For eksempel ~This is me and my grandpa.~")
        ] }
    ],
    sam: ["~This is my mum.~ Dette er mammaen min.", "~Mum, dad, sister, brother, baby, grandma, grandpa.~", "~Touch your nose!~ Ta på nesa di!", "~One foot, two feet.~ Én fot, to føtter."] }
]); }];
/* ---------- Kapittel 5: bildene ---------- */
function K5(V) {
const { S, P, C, E, R, G, lem, TX, fig, klipp, FOLK, hode, person, katt, sol, sky, tre, bg, scene, ark, blomst, HEX, RØD, GUL, GRO, BLA, LIL, BRU, LYS, KRE, GRA, TUR, HV, ENG, ST, OS, rot, fart, seq, phode, pick, dbuss, T, GP, BARN, ansikt, bilde, staar, nr, skille, rad, ring, strek, omriss, tegn, felt, helside, si, serie, barn, pic, rom, vindu, teppe, hylle } = V;
const { strimmel } = B0.k1(), { bilF, om } = B0.k2(), { F } = B0.k4();
const TX_ = (x, y, t, s = 32) => TX(x, y, t, { s });
const piknik = () => scene(1000, 560, bg(1000, 560, "#c9ebfb", "#a8d58e", 210) + G(890, 90, 1.2, sol(34)) + G(330, 70, 1.1, sky(HV)) + `<path d="M0 226H1000" stroke="#7d8190" stroke-width="34"/><path d="M0 226H1000" stroke="#fff" stroke-width="3" stroke-dasharray="24 18"/>` + G(250, 238, .36, dbuss({ folk: false })) + `<rect y="243" width="1000" height="20" fill="#a8d58e"/>` + G(90, 300, 1.1, tre()) + G(930, 290, .9, tre("#6cb35c"))
  + P("M150 548L250 400H750L850 548Z", "#fff") + klipp('<path d="M150 548L250 400H750L850 548Z"/>', seq(9).map(i => `<path d="M${100 + i * 100} 548L${200 + i * 75} 400" stroke="#f08a9c" stroke-width="16"/>`).join("") + `<path d="M100 440H900M100 496H900" stroke="#f08a9c" stroke-width="13" opacity=".7"/>`) + P("M150 548L250 400H750L850 548Z", "none", 3)
  + barn("una", 316, 420, { munn: "ler", se: 1, h: [36, -78] }, 1.2) + bilde(366, 316, "carrot", .5) + barn("leo", 640, 420, { munn: "ler", se: -1, v: [-36, -80] }, 1.2) + bilde(592, 312, "pizza", .55) + barn("mira", 120, 520, { munn: "ler", se: 2 }, 1.4) + barn("omar", 886, 530, { munn: "ler", se: -2 }, 1.4)
  + staar(300, 520, "bread", .95) + staar(400, 534, "cheese", .8) + staar(396, 470, "milk", .72) + staar(590, 470, "juice", .7) + staar(600, 534, "cake", .95) + staar(706, 520, "strawberry", .6) + staar(752, 528, "strawberry", .6) + staar(300, 452, "egg", .4) + staar(330, 456, "egg", .4) + staar(690, 460, "apple", .6) + G(490, 508, 1.2, pick({ v: ["ned", 98], munn: "aapen", oye: "glad" })) + bilde(556, 420, "banana", .72) + si(478, 262, "Yum!", { til: [10, 60], s: 50 }), "Piknik i parken med mye god mat");
const liker = () => felt([d => G(d * .3, 276, 1.2, pick({ v: ["ned", 98], munn: "aapen", oye: "glad" })) + bilde(d * .3 + 72, 160, "banana", .9) + si(d * .52, 20, "I like bananas!", { til: [-70, 56], s: 40 }), d => G(d * .3, 276, 1.2, pick({ v: ["hode", 100], munn: "aapen", oye: "lukket" })) + bilde(d * .78, 208, "cheese", 1.25) + si(d * .5, 20, "I don't like cheese!", { til: [-60, 56], s: 38 })], { h: 290, f: ["#e6f4df", "#fbe3ec"] });
const bolle = (x, y, s, inni = "", f = "#7ab6e8") => G(x, y, s, E(0, -56, 78, 17, "#dff1fb") + inni + klipp('<rect x="-90" y="-58" width="180" height="70"/>', P("M-78 -56C-74 -14 -40 0 0 0S74 -14 78 -56Q40 -40 0 -40T-78 -56Z", f)) + P("M-78 -56C-74 -14 -40 0 0 0S74 -14 78 -56", "none", 3));
const biter = E(-34, -66, 13, 9, "#ffdf3d", 2.2) + E(-6, -72, 13, 9, RØD, 2.2) + E(24, -68, 13, 9, "#ff9f2e", 2.2) + E(48, -60, 12, 8, "#ffdf3d", 2.2) + E(-54, -58, 11, 8, "#ff9f2e", 2.2) + E(8, -58, 13, 9, "#fff3c9", 2.2);
const salat = () => serie([
  (w, h) => rom(w, h, h - 64, "#e3f1fb") + R(w * .1, h - 130, w * .8, 110, "#dfe5ec", 8) + P(`M${w * .7} ${h - 130}v-36q0 -26 -34 -26t-34 26v4`, "none", 16) + ST(`M${w * .7} ${h - 130}v-36q0 -26 -34 -26t-34 26v4`, "#b9c4d2", 10) + ST(`M${w * .7 - 68} ${h - 156}V${h - 132}`, "#7cc7ff", 9) + bilde(w * .46, h - 138, "apple", .8) + bilde(w * .28, h - 142, "strawberry", .7) + TX_(w / 2, 50, "First, wash.", 40),
  (w, h) => rom(w, h, h - 64, "#fdf0d3") + R(w * .08, h - 74, w * .84, 26, LYS, 6) + staar(w * .26, h - 74, "banana", 1.1) + E(w * .56, h - 90, 26, 14, "#fff3c9") + E(w * .68, h - 86, 20, 12, "#ff9f2e") + rot(24, P("M0 -8H70Q86 0 70 12H0Z", "#dfe5ec") + R(-46, -10, 48, 20, "#5b3b24", 6), w * .72, h - 144) + TX_(w / 2, 50, "Then cut.", 40),
  (w, h) => rom(w, h, h - 64, "#e6f4df") + bolle(w / 2, h - 34, 1.5, biter) + rot(20, R(-6, -100, 12, 80, LYS, 5) + E(0, -20, 15, 21, LYS), w * .62, h - 120) + TX_(w / 2, 50, "Then mix.", 40),
  (w, h) => rom(w, h, h - 64, "#fbe3ec") + G(w * .28, h - 18, 1.2, pick({ v: ["ned", 92], munn: "aapen", oye: "glad" })) + bolle(w * .72, h - 26, .95, biter) + TX_(w / 2, 50, "Yum! Eat!", 40)], { h: 270 });
const groet = () => fig(1000, 250, `<rect width="1000" height="250" fill="#fdf0d3"/>` + `<rect y="200" width="1000" height="50" fill="#dcb589"/>` + bolle(190, 232, 1.3, E(0, -58, 66, 12, "#e9d08a", 2)) + ST("M160 130q-10 -16 0 -32t0 -32M200 130q-10 -16 0 -32t0 -32", "#c8ccd8", 6) + TX_(330, 120, "hot", 42) + bolle(530, 232, 1.3, E(0, -58, 66, 12, "#cfe0c8", 2)) + bilde(600, 110, "bee", .5) + TX_(420, 120, "cold", 42) + G(700, 236, 1.35, pick({ v: ["ned", 60], oye: "stor", munn: "lukket", se: -3 })) + P("M800 90H960V200H800Z", "#5b6078") + E(880, 90, 80, 14, "#7d8190") + P("M786 116H800M960 116H974", "none", 9) + TX(880, 164, "9", { s: 60, f: HV }), "To boller grøt og en gryte. Pickle ser skeptisk på den kalde");
const kafe = () => ring([["egg", "apple", "banana"], ["juice", "milk", "water"], ["cake", "bread", "pizza"], ["strawberry", "tomato", "orange"]], { h: 120, s: 1.1 });
const kunde = n => () => (n === "pickle" ? G(-24, 12, 1, phode({ munn: "aapen" })) : G(-24, 6, 1, hode(FOLK[n], { munn: "ler" }))) + E(38, 26, 26, 8, HV);
const bestill = () => { const m = ["cheese", "banana", "egg", "milk", "strawberry", "bread"]; return ark(1000, 640, [kunde("leo"), kunde("una"), kunde("pickle")].map((f, i) => G(130, 108 + i * 212, 1.7, f()) + C(262, 124 + i * 212, 11, ENG, 0)).join("") + m.map((n, i) => bilde(i % 2 ? 900 : 700, 100 + Math.floor(i / 2) * 212, n, 1.35) + C(i % 2 ? 812 : 612, 100 + Math.floor(i / 2) * 212, 11, ENG, 0)).join(""), "Leo, Una og Pickle med tomme fat, og seks slags mat"); };
const smaker = () => felt(["banana", "cheese", "soup", "carrot", "ice cream", "egg"].map(n => d => bilde(d * .3, 100, n, 1.3) + C(d * .74, 100, 52, "#ffe27a", 3) + C(d * .74 - 17, 88, 5, S, 0) + C(d * .74 + 17, 88, 5, S, 0)), { h: 202, kol: 3 });
const kakebilder = () => serie([
  (w, h) => rom(w, h, h - 50, "#fdf0d3") + G(w * .24, h - 14, .86, pick({ v: "ut", munn: "aapen", oye: "glad" })) + staar(w * .66, h - 14, "cake", 1.2) + fart([`M${w * .66 - 40} 60l-8 -18M${w * .66} 54v-20M${w * .66 + 40} 60l8 -18`], RØD),
  (w, h) => rom(w, h, h - 50, "#fdf0d3") + R(w * .08, h - 50, w * .84, 14, LYS, 4) + staar(w * .26, h - 50, "egg", .75) + staar(w * .5, h - 50, "milk", 1) + staar(w * .76, h - 50, "strawberry", .8),
  (w, h) => rom(w, h, h - 50, "#fdf0d3") + R(w * .16, 46, w * .68, h - 66, "#dfe5ec", 8) + R(w * .24, 96, w * .52, h - 140, "#5b3b24", 6) + P(`M${w * .32} ${h - 74}h${w * .36}v-34q-${w * .18} -40 -${w * .36} 0Z`, "#f7dcae") + seq(3).map(i => C(w * (.34 + i * .16), 70, 9, "#5b6078")).join(""),
  (w, h) => rom(w, h, h - 50, "#fdf0d3") + bolle(w * .56, h - 16, 1.05, E(0, -58, 62, 11, "#f7e2ae", 2)) + G(w * .24, h - 14, .8, pick({ v: ["ned", 100], munn: "lukket" })) + rot(-24, R(-5, -96, 10, 96, LYS, 4), w * .55, h - 72)], { h: 262, kol: 4, tom: true });
const pizza = () => ark(1000, 640, R(5, 5, 990, 630, HV, 22, 3) + C(500, 320, 290, "#fff", 4) + C(500, 320, 250, "#fff", 3), "En tom pizza å tegne på");
/* 5B */
const esk = (x, y, s, inni = "", f = "#d9a866") => G(x, y, s, P("M-60 -70H60V0H-60Z", "#a9743f") + inni + P("M-60 -46H60V0H-60Z", f) + P("M-60 -70V0M60 -70V0", "none", 3));
const borte = () => scene(1000, 380, rom(1000, 380, 290, "#dff2ff") + staar(230, 366, "bed", 2.9) + barn(F.adam, 470, 366, { munn: "trist", v: [-8, -92], h: [8, -92] }, 1.35) + E(452, 236, 4, 8, "#7cc7ff", 1.8) + barn("omar", 610, 366, { munn: "o", v: [-36, -84] }, 1.5) + esk(860, 366, 1.5, G(0, -44, 1, pick({ v: "ned", munn: "aapen", se: -2 }))) + si(780, 22, "Not here!", { til: [64, 82], s: 46 }), "Adam er lei seg, og Pickle leter i en eske");
const pos = (n, p, s = 1) => () => G(0, 10, .86 * s, p === "in" ? P("M-46 -20H46V44H-46Z", "#a9743f") + bilde(0, -6, n, .72) + P("M-46 10H46V44H-46Z", "#d9a866") + P("M-46 -20V44M46 -20V44", "none", 3) : bilde(0, 6, "table", .9) + (p === "on" ? staar(0, -11, n, .66) : staar(0, 46, n, .52)));
const innpaa = () => felt([["in", "in the box"], ["on", "on the table"], ["under", "under the table"]].map(([p, t]) => d => G(d / 2, 128, 1.9, pos(() => G(0, 44, .74, pick({ v: "litt", munn: "aapen", oye: "glad" })), p)()) + TX_(d / 2, 262, t, 36)), { h: 288, f: ["#fdf0d3", "#e3f1fb", "#e6f4df"] });
const lekering = () => ring([[bilF("blue"), bilF("red"), "ball"], ["drum", "robot", "train"], ["doll", "puzzle", "teddy"], ["kite", "balloon", "plane"]], { h: 108, s: 1 });
const hvor = () => ring([["teddy", "in"], ["ball", "on"], ["cat", "under"]].map(([n]) => ["on", "under", "in"].map(p => pos(n, p))), { h: 158, s: 1.42 });
const HYLLE = ["robot", "drum", "teddy", "car", "train", "doll", "ball", "plane"];
const mangler = () => { const u = ["drum", "ball", "train"], h = (x, l) => R(x, 10, 480, 420, "#e0a558", 8) + [0, 1].map(j => R(x + 18, 28 + j * 198, 444, 186, "#fbe6bf", 4)).join("") + HYLLE.map((n, i) => l.includes(n) ? staar(x + 72 + (i % 4) * 112, 206 + Math.floor(i / 4) * 198, n, 1.02) : "").join(""); return ark(1000, 440, h(6, HYLLE) + h(514, HYLLE.filter(n => !u.includes(n))), "To hyller. På den andre mangler tre leker"); };
const femfeil = () => { const b = (w, h, a) => rom(w, h, h - 110, "#dff2ff") + hylle(20, 130, w - 40) + staar(80, 130, "robot", .9) + staar(190, 130, a ? "book" : "clock", .72) + staar(300, 130, "duck", .8) + (a ? staar(410, 130, "crown", .7) : "") + staar(90, h - 26, "teddy", 1.4) + staar(240, h - 24, "ball", a ? 1 : .55) + staar(355, h - 22, bilF(a ? "red" : "blue"), 1.15) + (a ? "" : staar(445, h - 24, "hat", .7)); return ark(1000, 420, [true, false].map((a, i) => { const w = 490; return `<g transform="translate(${5 + i * 500} 5)">` + klipp(`<rect width="${w}" height="410" rx="16"/>`, b(w, 410, a)) + R(0, 0, w, 410, "none", 16, 3) + "</g>"; }).join(""), "To nesten like bilder av et lekerom"); };
/* 5C */
const rommet = () => helside(scene(1000, 1330, rom(1000, 1160, 690, "#d5ecfa", "#dcb589")
  + vindu(380, 80, 260, 270, `<rect x="380" y="80" width="260" height="270" fill="#bfe6fa"/><rect x="380" y="286" width="260" height="70" fill="#7d8190"/>` + G(520, 330, 1.02, dbuss({ folk: true, vink: true }))) + P("M366 66H654", "none", 9) + P("M372 66C366 170 376 280 366 372H410C420 260 400 160 424 66ZM648 66C654 170 644 280 654 372H612C600 260 622 160 596 66Z", "#ffcf5a") + bilde(510, 470, "clock", .9)
  + hylle(680, 240, 290) + hylle(680, 440, 290) + hylle(680, 640, 290) + staar(724, 240, "teddy", .95) + G(812, 240, .8, pick({ v: "ned", munn: "lukket", oye: "stor" })) + staar(900, 240, "teddy", .95) + staar(728, 440, "robot", 1.05) + staar(826, 440, "book", .8) + staar(916, 440, "puzzle", .9) + staar(740, 640, "guitar", 1.25) + staar(836, 640, "hat", .8) + staar(920, 640, "drum", .9)
  + R(34, 150, 22, 700, LYS, 5) + R(324, 150, 22, 700, LYS, 5) + E(190, 830, 110, 16, "#a9835c", 0) + G(190, 848, .9, pic("teddy")() + G(0, -30, .8, V.luen(BLA))) + R(40, 690, 300, 62, LYS, 5) + R(56, 652, 268, 42, HV, 12) + P("M150 656C210 636 290 640 326 660V712H150Z", "#7fc7c0") + R(40, 380, 300, 34, LYS, 5) + R(56, 342, 268, 42, HV, 12) + P("M150 346C210 326 290 330 326 350V396H150Z", "#ffb36b") + G(106, 330, 1.2, hode(F.adam, { munn: "trist" }))
  + P("M352 414L392 850M410 414L450 850", "none", 13) + ST("M352 414L392 850M410 414L450 850", LYS, 7) + seq(6).map(i => OS(`M${360 + i * 7} ${480 + i * 66}H${418 + i * 7}`, LYS, 6)).join("")
  + teppe(560, 1000, 400, 120, "#c9a8f0", "#efe3ff") + staar(330, 1040, "train", 1.5) + G(520, 1040, 1.35, bilF("green")()) + staar(560, 900, "ball", 1.1) + staar(790, 1140, "car", 1.2) + staar(650, 940, "doll", 1.2) + staar(80, 1060, "kite", 1.4, { snu: 24 }) + staar(190, 1140, "sock", .7, { snu: 70 }) + staar(300, 1150, "shoe", .8) + staar(470, 1146, "puzzle", .8) + staar(560, 1146, "puzzle", .7, { snu: 40 }) + staar(228, 980, "plane", 1.1, { snu: -10 })
  + barn("omar", 730, 1080, { munn: "ler", se: -2, v: [-46, -110] }, 1.65) + barn("mira", 900, 1130, { munn: "smil", se: -2, v: [-40, -86] }, 1.6)
  + strimmel(["robot", "train", "doll", "kite", "ball", "puzzle", "drum", "plane"], 1160), "Et rotete rom fullt av leker. Pickle sitter mellom bamsene på hylla"));
return { piknik, liker, salat, groet, kafe, bestill, smaker, kakebilder, pizza, esk, borte, pos, innpaa, lekering, hvor, mangler, femfeil, rommet, bolle };
}
B0.k5 = () => K5(B0.v());
/* ---------- Kapittel 5: teksten ---------- */
B0.mer = [...(B0.mer || []), () => { const V = B0.v(), B = B0.k5(), { hoyt, O, voksen, tegn, en, kort } = V; return en([
  { navn: "Food and toys", f: B.piknik(), laer: ["mat og drikke på engelsk", "å si hva du liker, og å be høflig om noe", "leker, og ord for hvor tingene er"],
    inn: ["I dag er det piknik i parken. Alle har tatt med noe godt. Pickle har alt begynt å spise.\n\nHva ligger på teppet? Hva ville du smakt på først?"],
    del: [
      { navn: "I like bananas!", ferd: ["e0-mat"], antall: 0,
        inn: [
          "«~Yum! I like bananas!~» sier Pickle med full munn.\n\nLeo holder fram en ostebit. Pickle smaker. Pickle lager en rar grimase. «~Yuck! I don't like cheese!~»\n\n«Da kan jeg ta den», sier Omar. «~Cheese, please!~»\n\n«~Here you are!~» sier Leo og gir den til Omar.\n\n«~Thank you!~» sier Omar.",
          { f: B.liker() },
          voksen("~Please~ er et lite ord som betyr mye på engelsk. Si det hver gang dere ber om noe, også når dere leker.\n\n**J** i ~juice~ begynner med en liten d: «djus».\n\nSpør ved bordet: ~Milk or water?~ Barnet svarer med ett ord. Det er lov å ikke like noe, og det er lov å ombestemme seg."),
          { f: kort("apple banana orange strawberry tomato carrot bread cheese egg soup pizza cake milk water juice", { kol: 5 }) },
          { regel: "- ~I like bananas.~ Jeg liker bananer.\n- ~I don't like cheese.~ Jeg liker ikke ost.\n- ~An apple, please!~ Et eple, takk!\n- ~Here you are!~ Vær så god!\n- ~Yes, please.~ Ja takk. ~No, thank you.~ Nei takk.", navn: "Slik sier du det" },
          { gjor: "Lag fruktsalat. Den voksne tar kniven.\n\n~First, wash.~ Først vasker dere frukten.\n\n~Then cut.~ Så kutter dere.\n\n~Then mix.~ Så rører dere.\n\nSi navnet på hver frukt når den går i bollen: ~Banana! Apple! Orange!~", navn: "Fruit salad", f: B.salat() },
          { gjor: "Lukk øynene. Den voksne gir deg en liten bit av noe. Hva er det? ~Is it a carrot?~\n\nBruk bare mat dere vet at alle tåler. Spør først hvis noen er på besøk, for mange er allergiske mot noe.", navn: "Smakeleken" },
          { les: "Pease porridge hot", tekst: "~Pease porridge hot,~\n~pease porridge cold,~\n~pease porridge in the pot,~\n~nine days old.~\n\n~Some like it hot,~\n~some like it cold,~\n~some like it in the pot,~\n~nine days old.~", av: "Gammel engelsk klapperegle fra 1700-tallet", dikt: true, f: B.groet() },
          voksen("~Pease porridge~ er ertegrøt. Noen liker den varm, noen liker den kald, og noen liker den når den er ni dager gammel. Æsj!\n\nSitt mot hverandre og klapp: egne lår, egne hender, hverandres hender. Begynn sakte. På ~nine days old~ kan alle holde seg for nesa.", "Slik klapper dere")
        ],
        oppg: [
          O(1, hoyt("Du er kokken. Hva vil gjesten ha? Sett ring, og si ~Here you are!~", "~An apple, please!~", "~Milk, please!~", "~Some bread, please!~", "~A strawberry, please!~"), B.kafe(), "1 eplet, 2 melka, 3 brødet, 4 jordbæret."),
          O(2, hoyt("Leo, Una og Pickle er sultne. Trekk strek fra hver av dem til det de vil ha.", "~Leo: An egg and some milk, please!~", "~Una: Bread and cheese, please!~", "~Pickle: A banana and a strawberry, please!~"), B.bestill(), "Leo: egget og melka. Una: brødet og osten. Pickle: bananen og jordbæret."),
          O(3, hoyt("Liker du det? Tegn en glad munn eller en sur munn. Svar ~I like it!~ eller ~I don't like it.~", "~Do you like bananas? Do you like cheese? Do you like soup? Do you like carrots? Do you like ice cream? Do you like eggs?~"), B.smaker(), "Her er alle svar riktige. Spør den voksne om det samme etterpå. Liker dere det samme?"),
          O(4, hoyt("Pickle har bakt kake, men bildene er blandet. Skriv 1, 2, 3 og 4 i rutene.", "~First, get the eggs and the milk.~", "~Then mix.~", "~Then bake the cake.~", "~Now eat it! Yum!~"), B.kakebilder(), "1 er bildet med egg og melk, 2 er bollen, 3 er ovnen, og 4 er den ferdige kaka."),
          O(5, "Lag din egen pizza! Tegn det du vil ha på den. Pek og fortell: ~I like …~ Er det noe helt rart på pizzaen din?", B.pizza(), "For eksempel ~I like cheese and tomato and … ice cream!~")
        ] },
      { navn: "Where is my teddy?", ferd: ["e0-leker"], antall: 0,
        inn: [
          "«~Where is my teddy?~» Adam gråter. Bamsen hans er borte. Den har blå lue.\n\nPickle leter i esken. «~Not here!~» Omar leter under bordet. Ikke der. Mira leter på hylla. Der er det mange bamser, men ingen har blå lue.\n\n«Vi må rydde», sier Omar. «Da finner vi den.»",
          { f: B.borte() },
          { f: kort("teddy doll ball car train robot drum kite balloon puzzle guitar plane bike book football", { kol: 5 }) },
          { regel: "- ~Where is my teddy?~ Hvor er bamsen min?\n- ~It's in the box.~ Den er i esken.\n- ~It's on the table.~ Den er på bordet.\n- ~It's under the table.~ Den er under bordet.", navn: "Hvor er den?", f: B.innpaa() },
          { gjor: "Legg fem leker på et teppe, og si navnene sammen. Lukk øynene. Den voksne tar bort én.\n\n~What's missing?~ Hva mangler? Rop det på engelsk!\n\nGår det lett? Ta sju leker, eller ta bort to.", navn: "What's missing?" },
          { les: "Tidy up", tekst: "~Tidy up, tidy up, one, two, three!~\n~Cars and teddies, follow me!~\n~Books up high and balls down low,~\n~into the box, and off we go!~", dikt: true },
          voksen("Si regla mens dere rydder på ordentlig. ~Tidy up~ betyr «rydd opp». Bøkene skal høyt opp og ballene lavt ned.\n\nVil barnet leke med noen som snakker engelsk, trengs det bare én setning: ~Do you want to play?~ Den betyr «vil du leke?». Øv på den sammen med en bamse som svarer ~Yes, please!~", "Slik bruker dere regla")
        ],
        oppg: [
          O(1, hoyt("Hva vil Adam leke med? Sett ring.", "~The red car!~", "~The train!~", "~The doll!~", "~The plane!~"), B.lekering(), "1 den røde bilen, 2 toget, 3 dukka, 4 flyet."),
          O(2, hoyt("Hvor er de? Sett ring.", "~The teddy is in the box.~", "~The ball is under the table.~", "~The cat is on the table.~"), B.hvor(), "1 bamsen i esken, 2 ballen under bordet, 3 katten på bordet."),
          O(3, "~What's missing?~ Se på den første hylla. Hva mangler på den andre? Si det på engelsk, og tegn tingene der de skal stå.", B.mangler(), "~The drum, the train~ og ~the ball~ mangler."),
          O(4, "Finn fem ting som er ulike på de to bildene. Sett ring rundt dem på bildet til høyre. Kan du si noen av dem på engelsk?", B.femfeil(), "Boka er blitt en klokke. Krona er borte. Ballen er blitt liten. Bilen er blitt blå. En hatt er kommet til."),
          O(5, "Hva er den beste leken din? Tegn den, og vis den fram på engelsk: ~This is my … It's big. It's red.~ Du velger ordene.", tegn(480, "This is my …"), "For eksempel ~This is my robot. It's small. It's blue.~")
        ] },
      { navn: "Where is Pickle?", km: "KM13334",
        inn: [
          "«~Tidy up!~» sier Omar. Hele rommet er fullt av leker. Og nå er Pickle borte også!\n\n«Først Pickle, så bamsen til Adam», sier Mira. Husker du hvordan den så ut? Se godt på hyllene, i senga og under senga. ~In, on, under …~\n\nUtenfor vinduet er det noe stort. Hva kan det være?",
          { gjor: "Ta med en bamse og en stol. Den voksne sier hva bamsen skal gjøre, og barnet flytter den:\n\n~Teddy is on the chair! Teddy is under the chair! Teddy is in the bag!~\n\nNå bytter dere. Barnet bestemmer, og den voksne flytter. Til slutt er det barnet som er bamsen: ~On the sofa! Under the table! In the bed!~", navn: "Bamsen på tur" },
          { snakk: "Hva blir ofte borte hjemme hos dere? Hvor pleier dere å finne det?" },
          { f: B.rommet(), t: "Finn også lekene i raden nederst. Fargelegg ringen under når du har funnet dem." }
        ],
        oppg: [
          O(1, hoyt("Finn og pek. ~Where is …~", "~Pickle?~", "~Adam's teddy?~", "~the robot?~", "~the kite?~"), "", "Pickle sitter mellom to bamser øverst på hylla. Bamsen til Adam, den med blå lue, er under senga. Roboten står på hylla, og dragen ligger på gulvet."),
          O(2, hoyt("Er det sant? Svar ~Yes!~ eller ~No!~", "~Adam is in the bed.~", "~The green car is on the bed.~", "~The guitar is on the shelf.~"), "", "1 ~Yes!~ 2 ~No!~ Den er på gulvet. 3 ~Yes!~ ~Shelf~ betyr hylle."),
          O(3, "~How many cars? How many teddies?~ Tell på engelsk.", "", "~Two cars~, en grønn og en rød. ~Three teddies~, to på hylla og én under senga."),
          O(4, "Rydd rommet! Velg fem ting på gulvet, og si hvor de skal være: ~The ball: in the box! The book: on the shelf!~", "", "Du bestemmer. Det viktigste er å bruke ~in~, ~on~ eller ~under~."),
          O(5, "Hva var det som sto utenfor vinduet? Tegn det du tror, og den som kjører.", tegn(480, "Look!"), "Dere får svaret i neste kapittel. ~Look!~ betyr «se!».")
        ] }
    ],
    sam: ["~I like bananas. I don't like cheese.~ Jeg liker bananer. Jeg liker ikke ost.", "~An apple, please! Here you are! Thank you!~", "~Where is my teddy? It's under the bed!~ Hvor er bamsen min? Den er under senga!", "~In, on, under~ er i, på og under."] }
]); }];
}
