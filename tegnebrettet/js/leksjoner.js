// Lær å tegne. Hver tegning er 400 x 400 og bygges av steg. t: det barnet får høre, d: strekene (SVG-baner i den rekkefølgen de tegnes).
// fyll: fargene som vises under strekene når tegningen er ferdig, bakerst først.
const LEKSJONER = (() => {
  const r1 = v => Math.round(v * 10) / 10;
  // Sirkel og oval som begynner øverst og går med klokka
  const S = (x, y, r) => `M${x} ${y - r}A${r} ${r} 0 1 1 ${x - .1} ${y - r}Z`;
  const E = (x, y, a, b, v = 0) => { if (!v) return `M${x} ${y - b}A${a} ${b} 0 1 1 ${x - .1} ${y - b}Z`; const w = v * Math.PI / 180, X = r1(x + b * Math.sin(w)), Y = r1(y - b * Math.cos(w)); return `M${X} ${Y}A${a} ${b} ${v} 1 1 ${X - .1} ${r1(Y - .1)}Z`; };
  // Fylt prikk (øyne og neser): ringer inni hverandre som dekker hele flaten med en 5 punkter bred strek
  const P = (x, y, r = 5) => { if (r < 5) return `M${x - (r - 2.5) / 2} ${y}L${x + (r - 2.5) / 2} ${y}`; let u = ""; for (let q = r - 2.5; q > 3.2; q -= 4) u += S(x, y, r1(q)); return u + `M${x - 2} ${y}L${x + 2} ${y}M${x} ${y - 2}L${x} ${y + 2}`; };
  // Regner om en bane med bare store bokstaver (absolutte tall): flytt, skaler eller speil
  const om = (d, f, speil) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (_, k, a) => {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number), u = [];
    if (k === "Z") return "Z";
    if (k === "H") return "H" + r1(f(n[0], 0)[0]); if (k === "V") return "V" + r1(f(0, n[0])[1]);
    if (k === "A") { for (let i = 0; i < n.length; i += 7) { const [x, y] = f(n[i + 5], n[i + 6]), k0 = Math.abs(f(1, 0)[0] - f(0, 0)[0]); u.push(r1(n[i] * k0), r1(n[i + 1] * k0), speil ? -n[i + 2] : n[i + 2], n[i + 3], speil ? 1 - n[i + 4] : n[i + 4], r1(x), r1(y)); } return "A" + u.join(" "); }
    for (let i = 0; i < n.length; i += 2) u.push(...f(n[i], n[i + 1]).map(r1));
    return k + u.join(" ");
  });
  const M = (d, midt = 200) => om(d, (x, y) => [2 * midt - x, y], true);      // speilvendt
  const B = (d, midt) => [d, M(d, midt)];                                       // begge sider
  const T = (d, k, dx, dy) => om(d, (x, y) => [x * k + dx, y * k + dy]);        // større eller mindre
  const s = (t, ...d) => ({ t, d: d.flat() });
  const L = [];
  const tegning = (id, navn, nivaa, farge, steg, fyll) => L.push({ id, navn, nivaa, farge, steg, fyll });

  // ---------- Lett ----------
  {
    const kropp = E(175, 200, 112, 74), hale = "M280 175C308 160 334 134 362 128C346 165 346 235 362 272C334 266 308 240 280 225", f1 = "M128 133C146 92 198 78 238 98C226 112 226 124 233 137", f2 = "M146 271C146 302 174 322 206 314C200 300 204 282 214 270";
    tegning("fisk", "Fisk", 1, "#bfe6ff", [
      s("Begynn med en stor oval. Det er kroppen.", kropp), s("Tegn halen bakerst. Den ligner på en vifte.", hale), s("Tegn en finne oppå og en finne under.", f1, f2),
      s("Tegn et rundt øye med en prikk inni.", S(118, 182, 17), P(114, 184, 7)), s("Tegn munnen og en bue for hodet.", "M67 216Q86 234 108 222", "M152 146Q186 200 152 254"),
      s("Til slutt: skjell på kroppen og bobler i vannet.", "M196 166Q212 178 196 192", "M196 208Q212 220 196 234", "M232 186Q248 198 232 212", S(48, 146, 10), S(62, 108, 7), S(44, 80, 5))],
      [[hale + "Z", "#ffb03a"], [f1 + "Z", "#ffb03a"], [f2 + "Z", "#ffb03a"], [kropp, "#ff8a3c"], [S(118, 182, 17), "#fff"]]);
  }
  {
    const vegg = "M100 190H300V345H100Z", tak = "M66 190L200 82L334 190Z", dor = "M174 345V268C174 246 226 246 226 268V345", v1 = "M118 214H158V254H118Z", v2 = "M242 214H282V254H242Z", pipe = "M252 122V86H288V151";
    tegning("hus", "Hus", 1, "#d9f2c4", [
      s("Begynn med en stor firkant. Det er veggen.", vegg), s("Tegn en trekant oppå. Det er taket.", tak), s("Tegn en dør med et håndtak.", dor, P(213, 306, 5)),
      s("Tegn to vinduer. Lag et kryss i hvert vindu.", v1, "M138 214V254M118 234H158", v2, "M262 214V254M242 234H282"), s("Tegn en pipe på taket, og røyk som kommer opp.", pipe, "M270 70C254 58 286 48 270 34C258 22 284 14 288 8"),
      s("Tegn gress og en blomst ved siden av huset.", "M28 345H100M300 345H372", "M44 345L50 330L56 345L62 328L68 345", "M342 345V304", S(342, 293, 11), P(342, 293, 4))],
      [[vegg, "#ffd86b"], [pipe + "Z", "#b98355"], [tak, "#e8463b"], [dor + "Z", "#8b5a2b"], [v1, "#bfe6ff"], [v2, "#bfe6ff"], [S(342, 293, 11), "#ff8fc0"]]);
  }
  {
    const midt = S(200, 142, 34), blad = Array.from({ length: 6 }, (_, i) => { const a = (i * 60 - 90) * Math.PI / 180, q = (v, r) => [r1(200 + Math.cos(a + v) * r), r1(142 + Math.sin(a + v) * r)].join(" "); return `M${q(-.45, 34)}C${q(-.72, 122)} ${q(.72, 122)} ${q(.45, 34)}`; });
    const b1 = "M200 326C176 276 126 268 96 284C116 326 164 340 200 330", b2 = "M201 300C224 250 272 244 302 258C284 300 238 316 201 304";
    tegning("blomst", "Blomst", 1, "#ffe0ec", [
      s("Begynn med en liten sirkel. La det være plass rundt.", midt), s("Tegn seks kronblader rundt sirkelen.", ...blad), s("Tegn en lang stilk ned.", "M200 229C196 276 204 320 200 372"),
      s("Tegn to blader på stilken.", b1, b2), s("Gi blomsten øyne og en glad munn.", P(188, 136, 5), P(212, 136, 5), "M186 151Q200 166 214 151")],
      [[b1, "#6fd66a"], [b2, "#6fd66a"], ...blad.map(b => [b + "Z", "#ff8fc0"]), [midt, "#ffd23f"]]);
  }
  {
    const krone = "M176 246C122 266 66 232 88 184C54 142 86 92 134 100C152 48 240 44 264 92C318 84 348 140 314 182C338 232 282 266 226 246Q200 230 176 246Z", stamme = "M176 246C184 290 178 326 156 352H248C226 326 220 290 226 246";
    tegning("tre", "Tre", 1, "#cfeaff", [
      s("Tegn en stor sky. Det er trekrona.", krone), s("Tegn stammen under. Den blir bredere nederst.", stamme), s("Tegn epler i treet.", S(136, 158, 13), S(204, 112, 13), S(262, 164, 13), S(190, 196, 13)),
      s("Tegn et hull i stammen. Hvem bor der?", E(201, 296, 11, 15), P(201, 298, 5)), s("Tegn gress på begge sider.", "M40 352H156M248 352H362", "M66 352L72 336L79 352L86 334L92 352", "M300 352L306 336L313 352L320 334L326 352")],
      [[stamme + "Q200 230 176 246Z", "#a9713f"], [krone, "#6fc95e"], ...[[136, 158], [204, 112], [262, 164], [190, 196]].map(([x, y]) => [S(x, y, 13), "#e8322b"]), [E(201, 296, 11, 15), "#5f3a24"]]);
  }
  {
    const k1 = S(200, 292, 74), k2 = "M165 225A52 52 0 1 1 235 225", k3 = "M179 139A37 37 0 1 1 221 139", hatt = "M154 74H246M172 74V32H228V74", skj = "M170 140Q200 158 230 140L234 156Q200 176 166 156Z", ende = "M214 166L222 208L242 203L232 158";
    tegning("snomann", "Snømann", 1, "#d8eeff", [
      s("Begynn med en stor snøball nederst.", k1), s("Tegn en mindre ball oppå.", k2), s("Tegn hodet. Det er den minste ballen.", k3), s("Tegn en høy hatt på hodet.", hatt, "M172 60H228"),
      s("Tegn øyne, gulrotnese og munn.", P(187, 100, 5), P(211, 100, 5), "M198 108L240 116L199 120Z", "M182 119Q196 138 217 127"), s("Tegn et skjerf rundt halsen.", skj, ende),
      s("Tegn to armer av kvister, og knapper på magen.", "M150 194L88 156M112 171L104 144M106 167L80 176", "M250 194L312 156M288 171L296 144M294 167L320 176", P(200, 200, 5), P(200, 256, 6), P(200, 286, 6), P(200, 316, 6)),
      s("La det snø rundt snømannen!", P(60, 80, 4), P(110, 50, 4), P(320, 70, 4), P(350, 130, 4), P(50, 240, 4), P(345, 250, 4), P(290, 40, 4))],
      [[k1, "#fff"], [S(200, 187, 52), "#fff"], [S(200, 108, 37), "#fff"], ["M172 74V32H228V74Z", "#3d3858"], ["M172 60H228V74H172Z", "#e8322b"], ["M198 108L240 116L199 120Z", "#ff8a1f"], [ende + "Z", "#e8322b"], [skj, "#ff5b4a"]]);
  }
  {
    const skrog = "M66 272H334C324 322 294 342 262 342H138C106 342 76 322 66 272Z", s1 = "M212 86C274 132 302 192 306 252H212Z", s2 = "M188 112C150 152 124 202 114 252H188Z", flagg = "M200 72V38L244 52L200 68";
    tegning("baat", "Seilbåt", 1, "#c4ecff", [
      s("Tegn båten. Den ligner på en stor bolle.", skrog), s("Tegn en lang mast rett opp.", "M200 272V72"), s("Tegn et stort seil på den ene siden.", s1), s("Tegn et mindre seil på den andre siden.", s2),
      s("Tegn et flagg på toppen og tre runde vinduer.", flagg, S(146, 306, 11), S(200, 306, 11), S(254, 306, 11)), s("Tegn bølger i vannet.", "M22 356Q44 336 66 356Q88 376 110 356Q132 336 154 356Q176 376 198 356Q220 336 242 356Q264 376 286 356Q308 336 330 356Q352 376 376 356")],
      [[skrog, "#c9793a"], [s1, "#fff"], [s2, "#ffd23f"], [flagg + "Z", "#e8322b"], ...[146, 200, 254].map(x => [S(x, 306, 11), "#bfe6ff"])]);
  }
  {
    const blad = "M200 84L226 112L278 104L252 136L268 168L216 150L200 182L184 150L132 168L148 136L122 104L174 112Z", baer = "M139 124C92 128 80 184 96 232C114 290 164 334 200 350C236 334 286 290 304 232C320 184 308 128 261 124";
    tegning("jordbaer", "Jordbær", 1, "#ffe3e0", [
      s("Begynn med bladene på toppen. De er spisse, som en stjerne.", blad), s("Tegn selve bæret. Det er bredt oppe og smalt nede.", baer), s("Tegn en liten stilk.", "M200 84C198 66 206 50 226 42"),
      s("Tegn mange små frø.", "M124 200V209M146 236V245M254 236V245M276 200V209M160 286V295M240 286V295M200 312V321"), s("Gi jordbæret et glad ansikt.", P(174, 222, 7), P(226, 222, 7), "M182 246Q200 266 218 246")],
      [[baer + "Z", "#f0443a"], [blad, "#5cc258"]]);
  }
  {
    const kjeks = "M134 206L200 368L266 206", sm = "M128 196C104 196 104 162 130 162H270C296 162 296 196 272 196C268 222 244 222 238 198C232 212 212 212 206 198C200 230 172 230 166 198C158 214 132 214 128 196Z", k1 = "M136 162C130 104 270 104 264 162", k2 = "M154 122C150 60 250 60 246 122";
    tegning("is", "Iskrem", 1, "#fff0c9", [
      s("Tegn en spiss kjeks. Den ligner på en trekant.", kjeks), s("Tegn iskanten. Den drypper litt ned.", sm), s("Tegn en rund iskule oppå.", k1), s("Tegn en iskule til!", k2), s("Tegn et bær på toppen, og strø på toppen av isen.", S(200, 62, 14), "M202 48Q206 34 220 30", "M180 94L188 100M214 90L208 98M168 140L178 136M206 142L216 148M238 134L230 140"),
      s("Tegn ruter på kjeksen.", ...B("M190 228L241 266M144 230L230 294M157 262L223 311M170 294L216 328"))],
      [[kjeks + "Z", "#e6b066"], [k2 + "Z", "#ff9ec7"], [k1 + "Z", "#a7e3c8"], [sm, "#a7e3c8"], [S(200, 62, 14), "#e8322b"]]);
  }
  {
    const kropp = S(200, 224, 112), hode = "M136 132C132 54 268 54 264 132";
    tegning("marihone", "Marihøne", 1, "#dff3c8", [
      s("Begynn med en stor sirkel.", kropp), s("Tegn hodet øverst, som en halv sirkel.", hode), s("Tegn en strek midt nedover ryggen.", "M200 113V335"), s("Tegn runde prikker. Like mange på hver side!", ...B(S(142, 180, 17)), ...B(S(132, 246, 17)), ...B(S(164, 296, 13))),
      s("Tegn øyne og to følehorn.", P(178, 97, 6), P(222, 97, 6), ...B("M176 77C172 54 160 42 140 42"), "M192 102Q200 109 208 102"), s("Tegn seks små bein.", ...B("M98 178L64 160"), ...B("M88 226L52 226"), ...B("M98 274L66 294"))],
      [[hode + "C220 108 180 108 136 132Z", "#7d74a3"], [kropp, "#f0443a"], ...[142, 258].map(x => [S(x, 180, 17), "#2b2740"]), ...[132, 268].map(x => [S(x, 246, 17), "#2b2740"]), ...[164, 236].map(x => [S(x, 296, 13), "#2b2740"]), [S(178, 95, 11), "#fff"], [S(222, 95, 11), "#fff"]]);
  }
  {
    const hatt = "M64 204C62 112 126 58 200 58C274 58 338 112 336 204C300 232 100 232 64 204Z", stilk = "M154 224C160 268 152 304 138 336C162 358 238 358 262 336C248 304 240 268 246 224";
    tegning("sopp", "Sopp", 1, "#f3e4cf", [
      s("Tegn en stor, rund hatt.", hatt), s("Tegn stilken under. Den blir tykkere nederst.", stilk), s("Tegn runde prikker på hatten.", S(142, 134, 21), S(224, 104, 18), S(276, 162, 20), S(200, 172, 15)), s("Tegn øyne og en munn på stilken.", P(182, 280, 6), P(218, 280, 6), "M188 300Q200 314 212 300"),
      s("Tegn gress og en liten sopp ved siden av.", "M40 348Q90 336 138 344M262 344Q310 336 364 348", "M300 340C304 326 304 318 302 310H322C320 318 320 326 324 340", "M284 312C282 286 342 286 340 312Z")],
      [[stilk + "Z", "#fff4d6"], [hatt, "#f0443a"], [S(142, 134, 21), "#fff"], [S(224, 104, 18), "#fff"], [S(276, 162, 20), "#fff"], [S(200, 172, 15), "#fff"], ["M284 312C282 286 342 286 340 312Z", "#ffb03a"]]);
  }

  // ---------- Middels ----------
  {
    const hode = E(200, 132, 80, 66), ore = "M128 102L118 34L172 70", inn = "M136 84L131 56L154 74", kropp = "M148 183C116 226 108 300 122 348H278C292 300 284 226 252 183", hale = "M284 322C334 332 358 290 338 254C326 236 302 246 312 266C320 284 304 298 288 290";
    tegning("katt", "Katt", 2, "#ffe7bf", [
      s("Begynn med en bred oval. Det er hodet.", hode), s("Tegn to spisse ører på toppen.", ...B(ore), ...B(inn)), s("Tegn to øyne, en nese og en munn.", P(170, 128, 9), P(230, 128, 9), "M191 146H209L200 156Z", "M200 156V163M180 162Q190 174 200 163Q210 174 220 162"),
      s("Tegn værhår på begge sider.", ...B("M96 132L146 140"), ...B("M98 160L146 154")), s("Tegn kroppen under hodet.", kropp), s("Tegn to forbein og små tær.", "M180 348V282M220 348V282", "M146 348Q146 330 162 330M254 348Q254 330 238 330"), s("Tegn en lang, myk hale.", hale), s("Gi katten striper.", "M200 68V92M182 71V88M218 71V88", "M118 240L142 246M114 270L140 272M282 240L258 246M286 270L260 272")],
      [[hale + "Z", "#ff9f43"], [kropp + "Z", "#ffb25a"], [ore + "Z", "#ffb25a"], [M(ore) + "Z", "#ffb25a"], [hode, "#ffb25a"], [inn + "Z", "#ff9eb5"], [M(inn) + "Z", "#ff9eb5"], ["M191 146H209L200 156Z", "#ff7f97"]]);
  }
  {
    const hode = "M200 56C250 56 268 92 266 136C266 184 236 210 200 210C164 210 134 184 134 136C132 92 150 56 200 56Z", ore = "M146 78C104 58 72 108 82 166C88 198 124 190 135 150", snute = E(200, 168, 36, 28), kropp = "M158 198C126 242 118 304 130 350H270C282 304 274 242 242 198", hale = "M276 316C312 306 336 276 330 240C350 276 336 326 279 336", baand = "M155 203Q200 240 245 203L251 212Q200 254 149 212Z";
    tegning("hund", "Hund", 2, "#d5ecff", [
      s("Tegn hodet. Det er rundt og litt smalere nede.", hode), s("Tegn to lange ører som henger ned.", ...B(ore)), s("Tegn en oval til snuten, og en stor nese.", snute, E(200, 154, 13, 9), E(200, 154, 6, 3)), s("Tegn øyne, munn og en tunge.", P(174, 122, 8), P(226, 122, 8), "M200 163V176M184 175Q192 184 200 176Q208 184 216 175", "M192 181C190 206 210 206 208 181"),
      s("Tegn et halsbånd med et skilt.", baand, S(200, 250, 11)), s("Tegn kroppen ned fra halsbåndet.", "M150 212C122 252 118 306 130 350H270C282 306 278 252 250 212"), s("Tegn forbeina.", "M178 350V292M222 350V292"), s("Tegn en hale som logrer.", hale, "M348 216Q364 226 366 244")],
      [[hale + "Z", "#c98d4e"], [kropp + "Z", "#e8b878"], [hode, "#e8b878"], [ore + "Z", "#a9713f"], [M(ore) + "Z", "#a9713f"], [snute, "#fff4e2"], [E(200, 154, 13, 9), "#1d1a2f"], ["M192 181C190 206 210 206 208 181Z", "#ff7f97"], [baand, "#e8322b"], [S(200, 250, 11), "#ffd23f"]]);
  }
  {
    const hode = E(200, 182, 68, 56), ore = "M162 135C126 76 132 22 160 20C190 20 196 82 189 127", inn = "M164 116C146 78 146 44 160 42C174 42 180 86 178 114", kropp = "M156 225C114 262 110 336 148 352H252C290 336 286 262 244 225";
    tegning("kanin", "Kanin", 2, "#e4f7d5", [
      s("Tegn hodet som en rund oval.", hode), s("Tegn to lange ører rett opp.", ...B(ore)), s("Tegn en mindre bue inni hvert øre.", ...B(inn)), s("Tegn øyne, nese og munn.", P(174, 176, 8), P(226, 176, 8), "M191 192H209L200 202Z", "M200 202V208M184 207Q192 217 200 208Q208 217 216 207"),
      s("Tegn to tenner og værhår.", "M192 213V226H208V213M200 213V226", ...B("M110 184L150 190"), ...B("M112 208L150 204")), s("Tegn en myk kropp og en rund mage.", ...B("M156 225C118 258 106 312 126 342"), "M180 352H220", "M166 344C150 304 168 272 200 272C232 272 250 304 234 344"), s("Tegn store føtter og to små hender.", ...B(E(146, 356, 34, 15)), ...B("M146 262C160 268 170 280 166 294"))],
      [[ore + "Z", "#f2ece4"], [M(ore) + "Z", "#f2ece4"], [inn + "Z", "#ffb3c7"], [M(inn) + "Z", "#ffb3c7"], [kropp + "Z", "#f2ece4"], ["M164 352C148 304 168 272 200 272C232 272 252 304 236 352Z", "#fff"], [E(146, 356, 34, 15), "#f2ece4"], [E(254, 356, 34, 15), "#f2ece4"], [hode, "#f2ece4"], ["M191 192H209L200 202Z", "#ff7f97"], ["M192 213V226H208V213Z", "#fff"]]);
  }
  {
    const kar = "M88 286H62C48 286 46 274 48 256C50 228 78 216 112 212L146 152C152 142 160 138 172 138H240C254 138 264 144 272 156L304 210C338 214 354 228 354 256V272C354 284 348 286 322 286M156 286H254", v1 = "M136 210L164 160H200V210Z", v2 = "M214 160H240L272 210H214Z";
    tegning("bil", "Bil", 2, "#ffe1d6", [
      s("Begynn med to hjul. La det være god plass mellom dem.", S(122, 290, 34), S(288, 290, 34)), s("Tegn karosseriet over hjulene, med et tak på midten.", kar), s("Tegn to vinduer.", v1, v2), s("Tegn en dør med håndtak.", "M207 210V272H162M136 212V252", "M178 232H194"),
      s("Tegn lys foran og bak, og nav på hjulene.", E(342, 240, 8, 12), "M50 236H64V252H49", S(122, 290, 12), S(288, 290, 12)), s("Tegn veien og eksos.", "M24 326H376", "M34 282C14 284 14 262 28 264C28 250 44 250 44 264")],
      [["M88 286H62C48 286 46 274 48 256C50 228 78 216 112 212L146 152C152 142 160 138 172 138H240C254 138 264 144 272 156L304 210C338 214 354 228 354 256V272C354 284 348 286 322 286Z", "#f0443a"], [v1, "#cfeeff"], [v2, "#cfeeff"], [S(122, 290, 34), "#4a4560"], [S(288, 290, 34), "#4a4560"], [S(122, 290, 12), "#fff"], [S(288, 290, 12), "#fff"], [E(342, 240, 8, 12), "#ffe27a"], ["M50 236H64V252H49Z", "#ffb03a"]]);
  }
  {
    const o = "M189 172C160 82 62 62 52 122C44 178 104 220 189 206", u = "M190 214C128 212 84 252 102 296C120 338 184 312 194 258", kropp = E(200, 212, 12, 60);
    tegning("sommerfugl", "Sommerfugl", 2, "#e9ddff", [
      s("Tegn en smal kropp og et rundt hode.", kropp, S(200, 136, 17)), s("Tegn to store vinger øverst.", ...B(o)), s("Tegn to mindre vinger nederst.", ...B(u)), s("Tegn to følehorn med krøll.", ...B("M193 121C188 92 172 76 152 78C138 80 140 96 152 94")),
      s("Tegn mønster. Gjør likt på begge sider!", ...B(S(104, 128, 21)), ...B(S(104, 128, 7)), ...B(S(142, 172, 9)), ...B(S(138, 270, 15))), s("Tegn et lite smil og striper på kroppen.", P(194, 133, 4), P(206, 133, 4), "M193 142Q200 148 207 142", "M189 196H211M188 216H212M190 236H210")],
      [[o + "Z", "#ff8a3c"], [M(o) + "Z", "#ff8a3c"], [u + "Z", "#ffd23f"], [M(u) + "Z", "#ffd23f"], [S(104, 128, 21), "#6ec6ff"], [S(296, 128, 21), "#6ec6ff"], [S(142, 172, 9), "#fff"], [S(258, 172, 9), "#fff"], [S(138, 270, 15), "#ff8fc0"], [S(262, 270, 15), "#ff8fc0"], [kropp, "#8a6bd1"], [S(200, 136, 17), "#ffe0c2"]]);
  }
  {
    const kropp = "M98 74C130 92 152 80 200 80C248 80 270 92 302 74C322 146 330 252 290 314C264 344 136 344 110 314C70 252 78 146 98 74Z", v = "M88 176C142 196 154 268 114 318";
    tegning("ugle", "Ugle", 2, "#dcd6f7", [
      s("Tegn kroppen som et stort egg med to spisser oppå.", kropp), s("Tegn to kjempestore, runde øyne.", ...B(S(157, 152, 38))), s("Tegn en prikk i hvert øye, og et nebb.", ...B(P(164, 154, 15)), "M188 184H212L200 208Z"), s("Tegn en vinge på hver side.", ...B(v)),
      s("Tegn fjær på magen. De ligner på små smil.", "M164 238Q173 250 182 238Q191 250 200 238Q209 250 218 238Q227 250 236 238", "M173 266Q182 278 191 266Q200 278 209 266Q218 278 227 266", "M182 294Q191 306 200 294Q209 306 218 294"), s("Tegn føtter og en grein å sitte på.", ...B("M164 336V352M178 338V353M150 334V350"), "M30 358Q200 340 370 360V378Q200 360 30 376Z")],
      [[kropp, "#b9855a"], ["M148 330C128 270 160 214 200 214C240 214 272 270 252 330C230 340 170 340 148 330Z", "#f3dcb5"], [v + "C92 292 82 240 88 176Z", "#8b5f3c"], [M(v) + "C308 292 318 240 312 176Z", "#8b5f3c"], [S(157, 152, 38), "#fff"], [S(243, 152, 38), "#fff"], ["M188 184H212L200 208Z", "#ff9f1c"], ["M30 358Q200 340 370 360V378Q200 360 30 376Z", "#8b5a2b"]]);
  }
  {
    const kropp = "M200 50C272 50 304 128 304 214C304 300 264 340 200 340C136 340 96 300 96 214C96 128 128 50 200 50Z", mage = "M200 118C226 80 280 106 268 164C294 242 268 316 200 316C132 316 106 242 132 164C120 106 174 80 200 118Z", v = "M99 176C64 208 50 258 62 292C88 286 100 264 101 248", fot = "M154 332C120 338 108 362 130 364H186C198 352 192 342 182 340";
    tegning("pingvin", "Pingvin", 2, "#cdeefd", [
      s("Tegn kroppen som et stort egg.", kropp), s("Tegn den hvite magen inni. Øverst ligner den på et hjerte.", mage), s("Tegn to øyne og et nebb.", P(168, 148, 9), P(232, 148, 9), "M182 168H218L200 192Z"), s("Tegn en vinge på hver side.", ...B(v)), s("Tegn to flate føtter.", ...B(fot)), s("Tegn røde kinn og isen den står på.", ...B(E(158, 184, 10, 6)), "M40 372H360")],
      [[v + "Z", "#2b3a67"], [M(v) + "Z", "#2b3a67"], [fot + "Z", "#ff9f1c"], [M(fot) + "Z", "#ff9f1c"], [kropp, "#34467a"], [mage, "#fff"], ["M182 168H218L200 192Z", "#ff9f1c"], [E(158, 184, 10, 6), "#ff9eb5"], [E(242, 184, 10, 6), "#ff9eb5"]]);
  }
  {
    const t = d => T(d, 3.7, 6, 14), kropp = "M78 48C66 50 62 32 44 30C26 28 8 36 8 56C8 74 22 85 44 85C60 85 78 80 84 67C89 58 89 46 85 34", hale = "M78 48C80 42 79 37 77 33C71 34 65 30 64 22C71 20 78 23 81 29C84 22 91 19 97 22C97 30 91 35 85 34";
    tegning("hval", "Hval", 2, "#c9f0f5", [
      s("Tegn en stor, rund kropp som blir smal bak.", t(kropp)), s("Tegn halen. Den har to spisser.", t(hale)), s("Tegn magen med noen striper.", t("M9 64C26 76 58 79 83 69"), t("M24 72C26 76 30 80 35 83M38 75C40 79 44 82 49 84M54 75C56 78 59 81 63 82")), s("Tegn et øye og et stort smil.", P(100, 206, 9), t("M10 58C16 66 26 66 30 60")), s("Tegn en finne på siden.", t("M42 60C44 70 54 74 62 70C60 62 52 57 42 60Z")),
      s("Hvalen spruter vann opp i lufta.", "M152 112C152 88 134 62 108 74", "M152 112C152 88 170 62 196 74", "M152 112V60"), s("Tegn bølger under.", "M24 356Q50 338 76 356Q102 374 128 356Q154 338 180 356Q206 374 232 356Q258 338 284 356Q310 374 336 356Q356 342 376 354")],
      [[t(kropp + hale.replace("M78 48", "L85 34L78 48")) + "Z", "#5aa9e6"], [t(hale) + "Z", "#5aa9e6"], [t("M9 64C26 76 58 79 83 69C77 81 60 85 44 85C25 85 13 77 9 64Z"), "#e6f6ff"], [t("M42 60C44 70 54 74 62 70C60 62 52 57 42 60Z"), "#3f8fd0"]]);
  }
  {
    const hode = "M136 66H264Q274 66 274 76V146Q274 156 264 156H136Q126 156 126 146V76Q126 66 136 66Z", kropp = "M124 176H276V298H124Z", arm = "M124 194C92 194 84 220 84 252", klo = "M84 252C62 256 60 284 76 288M84 252C106 256 108 284 92 288", bein = "M150 298V340M178 298V340", fot = "M136 340H190V360H136Z";
    tegning("robot", "Robot", 2, "#dfe7f2", [
      s("Tegn hodet som en firkant med runde hjørner.", hode), s("Tegn halsen og en større firkant til kropp.", "M184 156V176M216 156V176", kropp), s("Tegn to runde øyne og en munn med tenner.", ...B(S(166, 104, 16)), ...B(P(166, 104, 6)), "M164 132H236V144H164ZM182 132V144M200 132V144M218 132V144"), s("Tegn en antenne på toppen og ører av bolter.", "M200 66V40", S(200, 30, 10), ...B("M126 96H112V124H126")),
      s("Tegn armer med klør.", ...B(arm), ...B(klo)), s("Tegn bein og føtter.", ...B(bein), ...B(fot)), s("Tegn knapper og et hjerte på magen.", "M200 252C168 232 178 200 200 218C222 200 232 232 200 252Z", S(146, 274, 8), S(170, 274, 8), "M190 270H256M190 282H240")],
      [[hode, "#a9d5f2"], [kropp, "#7fb8e0"], [S(166, 104, 16), "#fff"], [S(234, 104, 16), "#fff"], ["M164 132H236V144H164Z", "#fff"], [S(200, 30, 10), "#e8322b"], ["M126 96H112V124H126ZM274 96H288V124H274Z", "#ffb03a"], [fot, "#ffb03a"], [M(fot), "#ffb03a"], ["M150 298H178V340H150ZM222 298H250V340H222Z", "#c7d3e0"], ["M184 156H216V176H184Z", "#c7d3e0"], ["M200 252C168 232 178 200 200 218C222 200 232 232 200 252Z", "#e8322b"], [S(146, 274, 8), "#ffd23f"], [S(170, 274, 8), "#6fd66a"]]);
  }
  {
    const ans = "M110 168C108 98 146 72 200 72C254 72 292 98 290 168C290 250 250 300 200 300C150 300 110 250 110 168Z", ore = "M111 172C84 160 78 216 116 214", haar = "M112 180C104 130 126 122 150 128C180 134 220 118 238 100C244 128 280 122 288 180C312 60 262 34 204 36C138 34 88 66 112 180Z";
    tegning("ansikt", "Ansikt", 2, "#ffe9d2", [
      s("Tegn formen på ansiktet. Det er rundt oppe og smalere nede.", ans), s("Tegn et øre på hver side, midt på hodet.", ...B(ore)), s("Tegn øyne midt i ansiktet. La det være plass til ett øye mellom dem.", ...B("M136 178Q158 156 180 178Q158 194 136 178Z"), ...B(P(158, 176, 8))), s("Tegn øyenbryn over øynene.", ...B("M134 150Q156 138 178 148")), s("Tegn nesa og munnen.", "M200 182C194 204 186 214 194 220Q200 224 208 220", "M166 248Q200 278 234 248Q200 258 166 248Z"),
      s("Tegn håret. Det kan være kort, langt eller krøllete.", haar), s("Tegn halsen og skuldrene.", "M170 294V324C140 332 104 340 92 372M230 294V324C260 332 296 340 308 372", "M170 324Q200 350 230 324")],
      [["M170 290V324C140 332 104 340 92 372H308C296 340 260 332 230 324V290Z", "#1fb8ad"], ["M170 286V324Q200 350 230 324V286Z", "#e0a878"], [ore, "#e8b58c"], [M(ore), "#e8b58c"], [ans, "#f0c39c"], [haar, "#6b4226"], ["M136 178Q158 156 180 178Q158 194 136 178Z", "#fff"], ["M264 178Q242 156 220 178Q242 194 264 178Z", "#fff"], ["M166 248Q200 278 234 248Q200 258 166 248Z", "#e85a6a"]]);
  }
  {
    const kropp = "M200 34C254 82 270 166 246 268H154C130 166 146 82 200 34Z", finne = "M143 188C108 208 92 246 92 294L154 264", flamme = "M166 268C150 304 178 314 200 366C222 314 250 304 234 268";
    tegning("romskip", "Romskip", 2, "#c9c4f0", [
      s("Tegn en rakett. Den er spiss oppe og flat nede.", kropp), s("Tegn en bue under spissen.", "M160 92Q200 108 240 92"), s("Tegn et rundt vindu med en ring rundt.", S(200, 156, 31), S(200, 156, 21)), s("Tegn en vinge på hver side.", ...B(finne)), s("Tegn flammer under raketten.", flamme, "M186 276C180 296 194 304 200 326C206 304 220 296 214 276"), s("Tegn stjerner og en planet i rommet.", "M70 70V94M58 82H82", "M330 214V238M318 226H342", "M64 344V360M56 352H72", S(322, 92, 22), "M290 104C300 90 344 76 354 82")],
      [[finne + "Z", "#f0443a"], [M(finne) + "Z", "#f0443a"], [flamme + "Z", "#ffb03a"], ["M186 276C180 296 194 304 200 326C206 304 220 296 214 276Z", "#ffe27a"], [kropp, "#fff"], ["M200 34C222 53 235 74 240 92Q200 108 160 92C165 74 178 53 200 34Z", "#f0443a"], [S(200, 156, 31), "#c9d3e6"], [S(200, 156, 21), "#6ec6ff"], [S(322, 92, 22), "#ff9f5c"]]);
  }
  {
    const skall = "M78 246C72 120 272 120 266 246Z", hode = "M264 210C284 206 288 170 316 158C352 146 378 178 362 208C350 230 310 226 300 246H266", b1 = "M100 246V276Q100 288 112 288H128Q140 288 140 276V246", b2 = "M204 246V276Q204 288 216 288H232Q244 288 244 276V246";
    tegning("skilpadde", "Skilpadde", 2, "#dff0cf", [
      s("Tegn et stort skall som en halv sirkel.", skall), s("Tegn halsen og hodet foran.", hode), s("Tegn to bein og en liten hale.", b1, b2, "M80 236C62 238 52 246 44 258C60 260 72 254 80 246"), s("Tegn øyet og munnen.", P(334, 180, 7), "M336 206Q350 210 362 200"), s("Tegn rutene på skallet.", "M148 174H198L216 206L198 238H148L130 206Z", "M148 174L132 154M198 174L214 154M130 206H84M216 206H260M148 238L144 246M198 238L202 246"), s("Tegn gress og en blomst å spise.", "M24 288H100M140 288H204M244 288H376", "M352 288V262", S(352, 252, 9), "M300 288L306 274L312 288")],
      [["M80 236C62 238 52 246 44 258C60 260 72 254 80 246Z", "#8fd06a"], [b1 + "Z", "#8fd06a"], [b2 + "Z", "#8fd06a"], [hode + "Z", "#8fd06a"], [skall, "#c98d4e"], ["M148 174H198L216 206L198 238H148L130 206Z", "#a9713f"], [S(352, 252, 9), "#ff8fc0"]]);
  }
  {
    const hode = "M118 186C82 150 100 84 160 82C180 81 197 87 208 103", snabel = "M118 186C96 206 84 250 98 284C106 304 138 300 132 280C122 256 138 226 168 214", ore = "M176 112C232 84 262 130 246 180C236 212 196 214 180 184C168 160 164 130 176 112Z", kropp = "M236 118C300 104 344 146 344 214V326H296V268C274 278 240 278 216 268V326H168V214";
    tegning("elefant", "Elefant", 2, "#d9e6ef", [
      s("Tegn hodet. Det er en stor, rund bue.", hode), s("Tegn en lang snabel som svinger ned.", snabel), s("Tegn et stort øre.", ore), s("Tegn ryggen, magen og beina i én lang strek.", kropp), s("Tegn øyet og en støttann.", P(138, 142, 8), "M134 206C130 226 118 238 100 242C124 250 146 238 152 214"), s("Tegn halen og tærne.", "M342 180C366 190 370 220 360 244M360 244L352 262M360 244L366 262", "M176 326Q182 314 188 326Q194 314 200 326M304 326Q310 314 316 326Q322 314 328 326"), s("Tegn striper på snabelen og vann som spruter.", "M91 260L106 262M95 276L111 273", "M78 296L56 288M84 310L66 322M104 316L100 336")],
      [[kropp + "L160 160Z", "#b3c5d3"], ["M118 186C82 150 100 84 160 82C216 80 238 124 230 170L180 230L158 218C136 230 122 256 132 280C138 300 106 304 98 284C84 250 96 206 118 186Z", "#b3c5d3"], [ore, "#f3b6c4"], ["M134 206C130 226 118 238 100 242C124 250 146 238 152 214Z", "#fff"]]);
  }
  {
    const hode = "M96 176C96 112 152 98 200 98C248 98 304 112 304 176C304 232 262 256 200 256C138 256 96 232 96 176Z", oye = "M122 116C106 58 180 46 182 100", kropp = "M130 240C116 280 122 316 150 330H250C278 316 284 280 270 240", bein = "M126 272C82 262 56 300 76 336C64 344 52 350 48 360H140C150 350 150 336 144 326";
    tegning("frosk", "Frosk", 2, "#e8f8c9", [
      s("Tegn et bredt hode, nesten som en melon.", hode), s("Tegn to buer oppå til øynene.", ...B(oye)), s("Tegn øynene inni buene.", ...B(S(151, 92, 17)), ...B(P(153, 93, 8))), s("Tegn en stor, glad munn og to nesebor.", "M128 184Q200 250 272 184", P(190, 158, 4), P(210, 158, 4)), s("Tegn kroppen under hodet.", kropp), s("Tegn bakbeina med lange føtter.", ...B(bein)), s("Tegn forbeina med tær.", "M174 330V292M226 330V292", "M164 332Q164 346 174 344Q180 352 186 344Q194 342 190 330M236 332Q236 346 226 344Q220 352 214 344Q206 342 210 330")],
      [[bein + "Z", "#7cc94b"], [M(bein) + "Z", "#7cc94b"], [kropp + "Z", "#c9ec9a"], [oye + "Z", "#8fd857"], [M(oye) + "Z", "#8fd857"], [hode, "#8fd857"], [S(151, 92, 17), "#fff"], [S(249, 92, 17), "#fff"]]);
  }

  // ---------- Vanskelig ----------
  {
    const hode = "M150 128C120 120 104 142 112 162C118 180 146 186 166 182C178 196 206 198 220 178C240 150 226 100 188 92C164 88 148 106 150 128Z", kropp = "M172 192C130 222 116 290 144 336H252C290 300 280 226 222 176", mage = "M160 208C146 250 148 300 166 336", vinge = "M248 208C258 150 300 104 356 92C342 118 346 134 360 146C340 150 334 168 342 186C318 184 300 200 296 224C280 214 262 214 252 222", hale = "M274 290C312 300 336 330 330 354C322 370 296 366 252 336", pigg = "M330 354L368 340L352 376Z";
    tegning("drage", "Drage", 3, "#ffdccf", [
      s("Tegn hodet med en rund snute foran.", hode), s("Tegn halsen, ryggen og den store magen.", kropp), s("Tegn en vinge med tre spisser.", vinge, "M262 210C276 174 306 134 356 92"), s("Tegn en hale med en pil i enden.", hale, pigg), s("Tegn øyet, neseboret og en lur munn.", E(184, 128, 9, 12), P(184, 131, 6), P(124, 146, 4), "M118 168Q140 176 158 166"), s("Tegn horn på hodet og pigger på ryggen.", "M176 92C172 72 180 58 194 50C192 68 198 80 204 96", "M216 112L240 110L228 136M230 156L252 162L232 182"),
      s("Tegn striper på magen.", mage, "M154 232H142M150 260H133M151 288H131M157 314H137"), s("Tegn føtter, en arm og litt ild.", "M150 336C130 338 122 356 134 360H182C192 352 190 340 182 336M214 336C196 338 188 356 200 360H248C258 352 256 340 250 336", "M190 236C178 250 162 250 154 244", "M98 150C76 140 62 152 44 140C52 158 38 166 28 172C48 176 62 172 72 180C84 176 94 168 100 162")],
      [[hale + "Z", "#4cb56a"], [pigg, "#ff9f1c"], [vinge + "Z", "#ff9f5c"], ["M176 92C172 72 180 58 194 50C192 68 198 80 204 96Z", "#ffe27a"], ["M216 112L240 110L228 136ZM230 156L252 162L232 182Z", "#ff9f1c"], ["M150 336C130 338 122 356 134 360H182C192 352 190 340 182 336ZM214 336C196 338 188 356 200 360H248C258 352 256 340 250 336Z", "#4cb56a"], [kropp + "L172 192Z", "#5fcf7f"], ["M160 208C146 250 148 300 166 336H144C116 290 130 222 172 192Z", "#fff0b8"], [hode, "#5fcf7f"], [E(184, 128, 9, 12), "#fff"], ["M98 150C76 140 62 152 44 140C52 158 38 166 28 172C48 176 62 172 72 180C84 176 94 168 100 162Z", "#ff6a2b"]]);
  }
  {
    const hode = "M224 92C196 90 176 110 164 138C150 166 118 186 104 206C92 226 108 250 134 246C162 242 180 226 204 224", hals = "M204 224C208 270 190 320 172 366M300 366C312 290 306 210 276 150", ore = "M216 94C212 74 222 56 238 48C246 64 248 84 242 100", horn = "M190 104L166 28L212 91", man = "M242 100C278 92 304 118 296 146C326 156 334 190 314 212C340 232 338 270 314 286C332 308 324 342 300 366C304 330 300 300 296 276C286 262 284 236 290 220C276 204 274 176 280 160C262 150 250 128 242 100Z", lugg = "M222 92C232 116 220 138 200 146C206 128 200 112 190 104";
    tegning("enhjorning", "Enhjørning", 3, "#ffe2f3", [
      s("Tegn hodet fra siden. Mulen peker ned mot venstre.", hode), s("Tegn et spisst øre.", ore), s("Tegn hornet i panna.", horn, "M185 89L203 78M179 70L191 63M174 52L181 48"), s("Tegn den lange halsen ned, og en bue nederst.", "M204 224C208 270 190 320 172 366Q238 352 300 366"), s("Tegn manen. Den bølger nedover halsen.", man), s("Tegn luggen foran øret.", lugg), s("Tegn et øye med vipper, nesebor og munn.", "M172 158Q186 144 198 160", "M174 166L166 172M184 170L180 178M194 168L194 177", P(118, 214, 4), "M112 236Q124 240 134 232"), s("Tegn bølger i manen, og stjerner rundt.", "M262 122C278 128 280 142 278 152M292 176C306 184 306 200 298 212M306 238C318 250 314 270 304 280M302 306C312 320 310 336 304 346", "M70 100V124M58 112H82", "M352 84V100M344 92H360", "M80 300V316M72 308H88")],
      [["M204 224C208 270 190 320 172 366H300C312 290 306 210 276 150L224 92C196 90 176 110 164 138C150 166 118 186 104 206C92 226 108 250 134 246C162 242 180 226 204 224Z", "#fff"], [ore + "Z", "#ffd3e6"], [horn + "Z", "#ffd23f"], [man, "#c79bf2"], [lugg + "Z", "#ff9ec7"]]);
  }
  {
    const hode = "M200 62C258 62 286 100 284 146C284 192 246 214 200 214C154 214 116 192 116 146C114 100 142 62 200 62Z", ore = "M132 96C104 88 104 46 138 48C156 48 164 58 166 70", snute = E(200, 168, 40, 30), kropp = "M144 200C96 236 84 306 104 356H296C316 306 304 236 256 200", fot = "M104 356C84 332 116 306 142 316C168 326 166 356 150 362H112Z", arm = "M126 226C112 262 122 296 152 304C176 306 180 284 166 270";
    tegning("isbjorn", "Isbjørn", 3, "#cbe8fb", [
      s("Tegn et stort, bredt hode.", hode), s("Tegn to små, runde ører.", ...B(ore), ...B("M136 80C126 72 134 62 144 68")), s("Tegn en oval til snuten, og en svart nese.", snute, E(200, 154, 15, 10), E(200, 154, 8, 4)), s("Tegn øynene og munnen.", P(166, 126, 8), P(234, 126, 8), "M200 164V178M182 177Q191 188 200 178Q209 188 218 177"), s("Tegn en stor, tung kropp.", kropp), s("Tegn to armer foran magen.", ...B(arm)), s("Tegn bakføttene med runde puter.", ...B(fot), ...B(E(128, 342, 12, 9)), ...B(P(110, 326, 4)), ...B(P(126, 320, 4)), ...B(P(142, 326, 4))), s("Tegn klør, og isen under.", ...B("M154 294V304M164 290L166 300M172 282L178 290"), "M36 368H364M70 382H150M260 382H330")],
      [[ore + "Z", "#f4f8fb"], [M(ore) + "Z", "#f4f8fb"], [kropp + "Z", "#fff"], ["M126 226C112 262 122 296 152 304C176 306 180 284 166 270L150 220Z", "#fff"], [M("M126 226C112 262 122 296 152 304C176 306 180 284 166 270L150 220Z"), "#fff"], [fot, "#fff"], [M(fot), "#fff"], [E(128, 342, 12, 9), "#9fb4c7"], [E(272, 342, 12, 9), "#9fb4c7"], [hode, "#fff"], [snute, "#e4eef6"], [E(200, 154, 15, 10), "#1d1a2f"]]);
  }
  {
    const hode = "M200 118C238 118 254 142 246 176C240 204 230 236 200 236C170 236 160 204 154 176C146 142 162 118 200 118Z", ore = "M156 146C126 124 98 132 92 146C108 166 136 170 153 166", gevir = "M182 121C176 86 150 72 118 74M160 82C164 58 156 38 142 26M138 75C126 60 108 54 92 56M176 104C188 88 190 70 186 54", kropp = "M172 228C132 254 122 306 130 358H270C278 306 268 254 228 228", nese = E(200, 214, 19, 14);
    tegning("reinsdyr", "Reinsdyr", 3, "#e2edc8", [
      s("Tegn hodet. Det er bredt oppe og smalt ved nesa.", hode), s("Tegn to ører ut til siden.", ...B(ore)), s("Tegn geviret. Det ligner på greiner, og er likt på begge sider.", ...B(gevir)), s("Tegn en stor nese og et lite smil.", nese, E(200, 214, 11, 6), "M186 240Q200 250 214 240"), s("Tegn to snille øyne.", P(176, 164, 9), P(224, 164, 9), ...B("M162 148Q172 140 182 146")), s("Tegn brystet og kroppen.", kropp), s("Tegn beina og klovene.", "M178 358V312M222 358V312M200 358V330", "M140 344H172M228 344H260"), s("Tegn myk pels på brystet, og snø rundt.", "M170 262L180 278L190 264L200 282L210 264L220 278L230 262", P(56, 200, 4), P(84, 260, 4), P(50, 320, 4), P(340, 210, 4), P(320, 280, 4), P(352, 330, 4), P(60, 120, 4), P(346, 120, 4))],
      [[kropp + "Z", "#b9824f"], ["M170 262L180 278L190 264L200 282L210 264L220 278L230 262L224 236H176Z", "#f3dcb5"], ["M130 344H178V358H130ZM222 344H270V358H222Z", "#5f3a24"], [ore + "Z", "#a9713f"], [M(ore) + "Z", "#a9713f"], [hode, "#c4915f"], [nese, "#1d1a2f"]]);
  }
  {
    const vegg = "M118 356V212H138V230H158V212H178V230H222V212H242V230H262V212H282V356", t1 = "M56 356V176H118V356", tk1 = "M44 176L87 92L130 176Z", mtk = "M156 120L200 32L244 120Z", port = "M170 356V304C170 268 230 268 230 304V356";
    tegning("slott", "Slott", 3, "#d6e4ff", [
      s("Tegn to høye tårn, ett på hver side.", ...B(t1)), s("Sett et spisst tak på hvert tårn.", ...B(tk1)), s("Tegn muren mellom tårnene, med takker øverst.", vegg.replace("M118 356V212", "M118 212").replace("V356", "")), s("Tegn et høyt tårn midt på, bak muren.", "M168 212V120H232V212", mtk), s("Tegn en stor port.", port, "M200 278V356M170 316H230"), s("Tegn vinduer.", ...B("M78 236V214C78 200 98 200 98 214V236Z"), ...B("M78 300V278C78 264 98 264 98 278V300Z"), "M190 176V154C190 140 210 140 210 154V176Z"), s("Tegn flagg på toppen av alle takene.", "M200 32V10L228 18L200 26", "M87 92V68L113 76L87 84", "M313 92V68L339 76L313 84"), s("Tegn noen steiner i muren, og en vei.", "M130 262H150M136 276H158M246 250H266M250 296H272M132 320H152", "M24 356H170M230 356H376", "M170 356L140 390M230 356L260 390")],
      [["M168 232V120H232V232Z", "#cfc6e8"], [mtk, "#8a4fd8"], [t1 + "Z", "#dcd5ee"], [M(t1) + "Z", "#dcd5ee"], [vegg + "Z", "#cfc6e8"], [tk1, "#ff6f9f"], [M(tk1), "#ff6f9f"], [port + "Z", "#9a6636"], ...["M78 236V214C78 200 98 200 98 214V236Z", "M78 300V278C78 264 98 264 98 278V300Z"].flatMap(d => [[d, "#ffe27a"], [M(d), "#ffe27a"]]), ["M190 176V154C190 140 210 140 210 154V176Z", "#ffe27a"], ["M200 32V10L228 18L200 26ZM87 92V68L113 76L87 84ZM313 92V68L339 76L313 84Z", "#ffd23f"]]);
  }
  {
    const form = "M124 96C96 98 66 90 58 72C50 48 78 34 108 36C146 38 164 66 160 104C156 142 164 168 192 180C240 160 298 180 312 232C330 252 354 254 378 242C366 276 336 290 308 282V336H262V296C240 302 212 302 190 294V336H144V262C124 224 116 160 124 96Z";
    tegning("dinosaur", "Dinosaur", 3, "#dcf5dd", [
      s("Tegn hodet og den lange halsen.", "M124 96C96 98 66 90 58 72C50 48 78 34 108 36C146 38 164 66 160 104C156 142 164 168 192 180"), s("Tegn ryggen og en lang hale.", "M192 180C240 160 298 180 312 232C330 252 354 254 378 242C366 276 336 290 308 282"), s("Tegn beina bak og magen.", "M308 282V336H262V296C240 302 212 302 190 294"), s("Tegn beina foran, og halsen opp igjen til hodet.", "M190 294V336H144V262C124 224 116 160 124 96"), s("Tegn øyet, neseboret og et smil.", P(112, 62, 8), P(70, 62, 4), "M66 82Q88 88 106 76"), s("Tegn pigger nedover nakken og ryggen.", "M150 52L172 46L160 74M162 92L184 92L162 116M160 134L182 138L170 158M214 172L230 146L248 169M266 176L288 156L296 192"), s("Tegn flekker og tær.", S(222, 220, 13), S(260, 240, 10), S(180, 226, 9), "M154 336V324M167 336V324M179 336V324M272 336V324M285 336V324M297 336V324"), s("Tegn en vulkan bak, og gress foran.", "M20 336H144M190 336H262M308 336H384", "M330 220L346 176H366L384 220Z", "M352 164C346 152 360 148 354 136")],
      [["M330 220L346 176H366L384 220Z", "#c9a08a"], ["M150 52L172 46L160 74ZM162 92L184 92L162 116ZM160 134L182 138L170 158ZM214 172L230 146L248 169ZM266 176L288 156L296 192Z", "#ff9f1c"], [form, "#69c8a4"], [S(222, 220, 13), "#3f9f7d"], [S(260, 240, 10), "#3f9f7d"], [S(180, 226, 9), "#3f9f7d"]]);
  }
  {
    const n = 14, man = "M" + Array.from({ length: n }, (_, i) => { const p = (v, r) => [r1(200 + Math.sin(v) * r), r1(168 - Math.cos(v) * r)].join(" "), a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2; return (i ? "" : p(a, 112)) + `Q${p((a + b) / 2, 158)} ${p(b, 112)}`; }).join("") + "Z", hode = S(200, 168, 76), ore = "M140 121C116 108 122 76 148 80C162 82 168 92 170 98", kropp = "M136 284C120 306 116 332 122 366H278C284 332 280 306 264 284";
    tegning("love", "Løve", 3, "#ffefc2", [
      s("Tegn hodet som en stor sirkel.", hode), s("Tegn manen rundt hele hodet, som en blomst.", man), s("Tegn to runde ører inni manen.", ...B(ore)), s("Tegn øyne og øyenbryn.", P(172, 154, 9), P(228, 154, 9), ...B("M156 132Q170 124 184 132")), s("Tegn en trekantet nese og en stor snute.", "M184 178H216L200 196Z", "M200 196V206M200 206C190 224 162 220 160 202M200 206C210 224 238 220 240 202"), s("Tegn værhår og prikker.", P(176, 204, 4), P(224, 204, 4), P(182, 192, 3), P(218, 192, 3), ...B("M106 180L142 188"), ...B("M108 206L142 204")), s("Tegn kroppen og forbeina.", kropp, "M180 366V322M220 366V322"), s("Tegn halen med en dusk.", "M282 340C330 344 344 306 326 280", "M326 280C306 266 316 238 336 236C352 250 350 274 326 280Z")],
      [["M326 280C306 266 316 238 336 236C352 250 350 274 326 280Z", "#c9702a"], [kropp + "L250 262H150Z", "#ffc65c"], [man, "#e08a2e"], [ore + "Z", "#ffc65c"], [M(ore) + "Z", "#ffc65c"], [hode, "#ffd37a"], ["M184 178H216L200 196Z", "#8b4a2b"]]);
  }
  {
    const kj = "M56 190H176V276H56Z", foer = "M176 124H268V276H176Z", tak = "M164 124H280V106H164Z", pipe = "M88 190V152H76V134H120V152H108V190", plog = "M56 250L26 292H70";
    tegning("tog", "Tog", 3, "#fbe3d0", [
      s("Tegn en liggende firkant. Det er kjelen, der dampen lages.", kj), s("Tegn en høyere firkant bak. Der sitter lokføreren.", foer, tak), s("Tegn en pipe foran og en liten kuppel.", pipe, "M136 190C136 168 164 168 164 190"), s("Tegn et vindu og en dør.", "M194 146H250V188H194Z", "M194 276V210H250V276"), s("Tegn tre hjul under toget.", S(92, 292, 27), S(156, 292, 27), S(226, 288, 36), P(92, 292, 7), P(156, 292, 7), P(226, 288, 8)), s("Tegn stanga mellom hjulene, og plogen foran.", "M92 306H226", "M56 252L28 292H64"), s("Tegn en vogn etter toget.", "M268 252H292M292 184H376V276H292Z", S(312, 296, 20), S(358, 296, 20), "M308 204H332V228H308ZM344 204H368V228H344Z"), s("Tegn skinner, og røyk fra pipa.", "M20 326H384", "M40 326V338M90 326V338M140 326V338M190 326V338M240 326V338M290 326V338M340 326V338", "M98 118C78 118 78 92 98 94C100 72 134 72 134 92C156 86 160 116 138 118Z", "M160 76C146 74 148 54 164 56C168 42 192 46 190 60C204 60 202 78 190 76Z")],
      [[plog + "Z", "#ffb03a"], ["M292 184H376V276H292Z", "#6fb7ee"], [kj, "#3fae62"], [foer, "#f0443a"], [tak, "#5b4a7a"], [pipe + "Z", "#5b4a7a"], ["M136 190C136 168 164 168 164 190Z", "#ffd23f"], ["M194 146H250V188H194Z", "#cfeeff"], ["M194 276V210H250V276Z", "#b92f26"], ["M308 204H332V228H308ZM344 204H368V228H344Z", "#fff3b0"], ...[[92, 292, 27], [156, 292, 27], [226, 288, 36], [312, 296, 20], [358, 296, 20]].map(a => [S(...a), "#cdc6df"]), ["M98 118C78 118 78 92 98 94C100 72 134 72 134 92C156 86 160 116 138 118ZM160 76C146 74 148 54 164 56C168 42 192 46 190 60C204 60 202 78 190 76Z", "#fff"]]);
  }
  return L;
})();
