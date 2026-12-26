/* Musikk 1, kapittel 5: svaret på gåten, konserten, sangboka og «Å slå opp i» (se musikk-1.js for gåten og tegnesakene) */
BOKER["musikk-1"].mer = [...(BOKER["musikk-1"].mer || []), () => {
const VV = BOKER["musikk-1"].v(), { S, P, C, E, R, G, TX, EM, fig, klipp, FOLK, person, selma, hode, U, ark, tegn, scene, boble, sol, sky, N, midt, strek, flate, felt0, prikk, bakeri, blokk, baker, nattlue, hodet, folk, lydbuer, zz, klokkeskive, gata, kai, ramme, linjer2, kort, strekark, kasser, jn, felt, BL, OR, GR, stykke, bitfig, lydstrek, BIT, baller, hjerte, kr, dz, ins, lm, sang, lydbok, bolge } = VV;
const rad = (l, y, s) => l.map(([n, x, o]) => G(x, y, s, n === "selma" ? selma({ lue: null, ...o }) : person(U[n] || n, o))).join("");
const medInstr = (p, o, id, { dx = 0, dy = -96, b = 110, snu = 0, speil = false } = {}) => { const [, , vb, vh] = VV.boksen(ins(id)), h = b * vh / vb; return (p === "baker" ? baker(o) : person(U[p] || p, o)) + N(ins(id), dx - b / 2, dy - h / 2, b, { snu, speil }) + [o.v, o.h].filter(Boolean).map(([x, y]) => C(x, y, 8, (U[p] || p).hud, 2.6)).join(""); };
const toraTuba = (x, y, s, o = {}) => G(x, y, s, R(-34, -64, 68, 64, "#8a5c38", 4, 3) + medInstr("tora", { lue: "#d8432a", munn: "rolig", sitt: true, v: [-22, -92], h: [46, -74], ...o }, "tuba", { dx: 16, dy: -86, b: 88 }));
const jakobTrompet = (x, y, s, o = {}) => G(x, y, s, medInstr("baker", { munn: "o", v: [-16, -128], h: [-40, -126], hatt: true, ...o }, "trompet", { dx: -44, dy: -140, b: 84, speil: true }));
// Svaret: tubaen spiller biten, og trompeten svarer
const SV = [["F2 G2 A2 F2", "F4 G4 A4 F4"], ["A2 Bb2 C3:2", "A4 Bb4 C5:2"], ["C3:.5 D3:.5 C3:.5 Bb2:.5 A2 F2", "C5:.5 D5:.5 C5:.5 Bb4:.5 A4 F4"], ["F2 C2 F2:2", "F4 C4 F4:2"]];
const svaret = () => ({ n: SV.map(([a]) => a + " r:4").join(" "), i: "tuba", bpm: 92, spor: [{ n: SV.map(([, b]) => "r:4 " + b).join(" "), i: "trompet" }] });
/* ---------- 5A ---------- */
const vekke = () => kai0(rad([["leo", 100, { munn: "ler", v: [-40, -80], h: [40, -100] }], ["omar", 224, { munn: "o", h: [40, -112] }], ["una", 640, { munn: "ler", v: [-40, -112], h: [40, -112] }], ["mira", 752, { munn: "o", h: [38, -100] }]], 540, 1.16) + G(100, 540, 1.16, N(ins("skarptromme"), -44, -92, 88)) + G(860, 540, 1.3, toraTuba(30, 0, 1, { munn: "o" })));
const kai0 = folka => scene(1000, 560, felt0(0, 0, 1000, 560, "#bfe4f7") + G(80, 80, .9, sol()) + G(160, 240, .9, sky()) + felt0(0, 500, 1000, 60, "#d6cdbd") + strek("M0 500H1000", S, 3.4) + G(430, 504, 1.62, bakeri({ stengt: true, navn: true, vindu: R(-34, -204, 68, 58, "#5b3b24", 3, 3) + klipp('<rect x="-32" y="-202" width="64" height="54"/>', G(0, -100, .62, person(U.baker, { munn: "o", oye: "stor", over: nattlue() }))) + P("M-34 -204H-20Q-24 -176 -30 -146H-34ZM34 -204H20Q24 -176 30 -146H34Z", "#7a8fd0", 2.6) + R(-34, -204, 68, 58, "none", 3, 3) })) + boble(600, 60, 330, 80, "Hvem er det som ringer?", { til: [-96, 74], s: 27 }) + folka, "Barna og Tora spiller under vinduet. Bakeren titter ut med nattlue på.");
const motes = () => kai({ h: 450, bx: 850, skala: 1.2, folka: toraTuba(250, 436, 1.5) + jakobTrompet(540, 436, 1.36) + lydbuer(330, 160, 16, { vei: -50, n: 3, d: 17, w: 6 }) + lydbuer(404, 226, 12, { vei: 190, n: 2, d: 14, w: 5, f: "#1c62b8" }) + rad([["omar", 74, { munn: "ler", h: [36, -112], se: 3 }], ["una", 690, { munn: "ler", se: -3, v: [-40, -112], h: [40, -112] }], ["leo", 806, { munn: "ler", se: -3 }], ["mira", 920, { munn: "ler", se: -3, v: [-38, -108] }]], 436, 1.05), alt: "Tora spiller tuba og bakeren spiller trompet på brygga. Barna hører på." });
/* ---------- 5B Konserten ---------- */
const konsert = () => scene(1000, 620, felt0(0, 0, 1000, 620, "#fbd7a2") + C(500, 210, 110, "#ffe9a0", 0) + felt0(0, 214, 1000, 130, "#5a9fc4") + bolge(60, 260, 140) + bolge(760, 280, 160) + strek("M0 60Q250 130 500 60T1000 60", S, 3) + [...Array(12)].map((_, i) => { const x = 40 + i * 84, y = 60 + 35 * Math.sin((x / 500) * Math.PI) * (x < 500 ? 1 : 1); return P(`M${x - 18} ${y}H${x + 18}L${x} ${y + 34}Z`, ["#d8432a", "#ffc93c", "#1b7f3b", "#1c62b8"][i % 4], 2.4); }).join("")
  + felt0(0, 330, 1000, 300, "#c98f55") + strek("M0 330H1000M0 420H1000M0 510H1000M0 600H1000", "#9a6a42", 3) + strek("M0 330H1000", S, 3.4)
  + toraTuba(150, 424, 1.36) + jakobTrompet(310, 424, 1.24) + rad([["leo", 430, { munn: "ler", v: [-22, -74], h: [30, -96] }], ["mira", 540, { munn: "ler", v: [-26, -68], h: [26, -68] }], ["omar", 660, { munn: "ler", h: [40, -104] }], ["una", 770, { munn: "ler", v: [-34, -96], h: [34, -96] }], ["selma", 890, { munn: "o", v: [-46, -60], h: [46, -60] }]], 424, 1.18) + G(430, 424, 1.18, N(ins("skarptromme"), -38, -82, 76)) + G(660, 424, 1.18, N(ins("tamburin"), 22, -134, 44)) + G(540, 424, 1.18, N(harpa(), -34, -82, 68))
  + [["linh", 90], ["samuel", 220], ["mamma", 350], ["noor", 480], ["ailo", 610], ["ida", 740], ["jonas", 870]].map(([n, x], i) => G(x, 700 + (i % 2) * 10, 1.25, bakfra(U[n]))).join(""), "Konsert på brygga med tuba, trompet, tromme, strikkharpe, tamburin, sang og sel. Mange hører på.");
// Et hode sett bakfra: publikum
const bakfra = p => P("M-36 0V-66Q-34 -88 0 -88Q34 -88 36 -66V0Z", p.genser, 3) + C(0, -116, 30, p.haar || "#8a5c38", 3) + C(-30, -112, 5, p.hud, 2.4) + C(30, -112, 5, p.hud, 2.4);
const harpa = () => fig(420, 230, P("M60 62L96 28H338L362 62Z", "#8a5c38", 3) + R(60, 62, 302, 128, "#c98f55", 6, 3.4) + P("M74 62H348L330 36H104Z", "#5b3b24", 2.6) + ["#d8432a", "#1c62b8", "#1b7f3b", "#7a5bd0"].map((f, i) => strek(`M${118 + i * 62} 188V62V32`, S, 9) + strek(`M${118 + i * 62} 188V62V32`, f, 5)).join(""), "En eske med strikker", 300);
const plakat = () => fig(1000, 520, R(120, 10, 760, 500, "#fffdf3", 12, 4) + R(120, 10, 760, 96, "#7a5bd0", 12, 4) + TX(500, 76, "KONSERT", { s: 60, f: "#fff" }) + TX(500, 156, "Brygga, lørdag klokka 4", { s: 38 }) + [["🥁", "Kjøkkenorkesteret"], ["🦭", "Havnedansen"], ["🎵", "Fader Jakob"], ["👏", "Takk for sang"]].map(([e, t], i) => TX(236, 232 + i * 70, i + 1 + ".", { s: 40, a: "start", f: "#5a3fa0" }) + (e === "🦭" ? G(330, 218 + i * 70, .8, VV.selhode({ lue: null })) : EM(330, 236 + i * 70, e, 50)) + TX(384, 232 + i * 70, t, { s: 40, a: "start" })).join(""), "En plakat med fire nummer på programmet", 560);
const boller = () => scene(1000, 270, felt0(0, 0, 1000, 270, "#fdeecb") + G(170, 300, 1.3, baker({ munn: "ler", h: [52, -110], v: [-40, -90] })) + R(280, 176, 680, 100, "#c98f55", 4, 3.4) + R(270, 164, 700, 18, "#8a5c38", 4, 3.4) + [340, 450, 560, 670, 780, 890].map((x, i) => P(`M${x - 44} 162C${x - 48} ${116 - i % 2 * 6} ${x + 48} ${116 - i % 2 * 6} ${x + 44} 162Z`, "#d99a4e", 3) + strek(`M${x - 22} 138q8 -8 18 -8`, "#f3cd8d", 5) + strek(`M${x - 10} 104q-10 -14 0 -26t0 -26M${x + 12} 104q-10 -14 0 -26t0 -26`, "#b9a183", 4)).join(""), "Bakeren bak en disk med seks rykende boller");
/* ---------- 5C Sangboka ---------- */
const hender = () => kort([[(x, y) => EM(x, y + 34, "🧼", 96), "Gni, gni, gni!"], [(x, y) => EM(x, y + 34, "💧", 90), "skyll"], [(x, y) => R(x - 40, y - 46, 80, 92, "#5fa3dd", 6, 3) + strek(`M${x - 40} ${y + 20}h80M${x - 40} ${y + 30}h80`, "#fff", 5), "tørk"]], { h: 210, s: 32, f: ["#eaf1fb"], alt: "Såpe, vann og håndkle" });
const hus = () => kort([[(x, y) => [["#d8432a", -34, 20], ["#1c62b8", 12, 20], ["#ffc93c", -12, -24]].map(([f, a, b]) => R(x + a, y + b, 42, 42, f, 4, 3)).join(""), "klossen"], ["🧸", "bamsen"], [(x, y) => R(x - 50, y - 40, 100, 80, "#1b7f3b", 6, 3) + R(x - 50, y - 40, 14, 80, "#13592a", 4, 3), "boka"], ["👟", "skoene"], ["🖍️", "stiftene"]], { kol: 5, h: 210, s: 32, f: ["#fdf6e6"], alt: "Fem ting som skal på plass" });
const fingre = () => fig(1000, 250, `<rect width="1000" height="250" rx="20" fill="#fdeee4"/>` + [["Tommeltott", 24, 1], ["Slikkepott", 50, 0], ["Langemann", 66, 0], ["Gullebrann", 52, 0], ["Per Spellemann", 22, 0]].map(([t, h], i) => { const x = 110 + i * 195; return P(`M${x - 34} 184V${120 - h}Q${x - 34} ${86 - h} ${x} ${86 - h}Q${x + 34} ${86 - h} ${x + 34} ${120 - h}V184Z`, "#f0c9a4", 3) + P(`M${x - 17} ${116 - h}Q${x - 17} ${96 - h} ${x} ${96 - h}Q${x + 17} ${96 - h} ${x + 17} ${116 - h}Z`, "#fff1e2", 2) + prikk(x - 11, 142 - h, 3.6, S) + prikk(x + 11, 142 - h, 3.6, S) + strek(`M${x - 9} ${156 - h}q9 8 18 0`, S, 3) + TX(x, 226, t, { s: 27 }); }).join(""), "Fem fingre med ansikt og navn");
const stue = () => scene(1000, 250, felt0(0, 0, 1000, 250, "#26305c") + [...Array(30)].map((_, i) => prikk((i * 173) % 1000, 12 + (i * 61) % 200, 2.4 + i % 3, "#fff6c8")).join("") + P("M500 34L520 88L578 90L532 126L548 182L500 150L452 182L468 126L422 90L480 88Z", "#ffd23c", 3) + prikk(486, 108, 5, S) + prikk(514, 108, 5, S) + strek("M486 124q14 12 28 0", S, 4), "En stjerne som smiler på nattehimmelen");
const vaaren = () => scene(1000, 250, felt0(0, 0, 1000, 250, "#dff1fb") + flate("M0 190Q300 150 600 190T1000 180V250H0Z", "#9fd07a") + G(880, 66, .9, sol()) + P("M80 190V130H260V190Z", "#d8694a", 3) + P("M64 132L170 70L276 132Z", "#5b5166", 3) + midt(F.dyr("dompap", { tett: true, skygge: false, b: 120 }), 176, 46, 90, 60) + midt(F.dyr("blameis", { tett: true, skygge: false, b: 120 }), 470, 130, 110, 80) + EM(620, 214, "🌷", 60) + EM(690, 222, "🌼", 46) + EM(400, 90, "🎵", 40) + EM(560, 70, "🎶", 40), "Fugler synger på taket og i greina om våren");
const kake = () => scene(1000, 250, felt0(0, 0, 1000, 250, "#fdeee4") + [["una", 130], ["ailo", 250], ["leo", 750], ["noor", 870]].map(([n, x]) => G(x, 242, 1.1, person(U[n], { munn: "ler", v: [-40, -110], h: [40, -110] }))).join("") + G(420, 242, 1.14, person(U.ida, { munn: "ler", lue: "#ffc93c" })) + EM(590, 236, "🎂", 150), "Barn feirer bursdag rundt ei kake");
const lys = () => scene(1000, 250, felt0(0, 0, 1000, 250, "#3a3f6e") + felt0(0, 214, 1000, 40, "#8a5c38") + strek("M0 214H1000", S, 3) + [260, 420, 580, 740].map((x, i) => R(x - 24, 104 + i * 10 - 10, 48, 120 - i * 10, "#7a5bd0", 4, 3) + (i === 0 ? prikk(x, 62, 46, "#ffe9a0", 'opacity=".35"') + P(`M${x} 38C${x + 22} 66 ${x + 14} 88 ${x} 88C${x - 14} 88 ${x - 22} 66 ${x} 38Z`, "#ffc93c", 3) : strek(`M${x} ${94 + i * 10}v-12`, S, 4))).join(""), "Fire lys på rad. Det første er tent.");
/* ---------- 5D Å slå opp i ---------- */
const lydtegn = () => kort([["sterk", "sterk"], ["svak", "svak"], ["lys", "lys"], ["mork", "mørk"], ["lang", "lang"], ["kort", "kort"], ["rask", "rask"], ["langsom", "langsom"]].map(([i, t]) => [lm(i), t]), { kol: 4, h: 210, s: 34, alt: "Åtte tegn for lyder" });
const kropptegn = () => kort([["klapp", "klapp"], ["tramp", "tramp"], ["laar", "lår"], ["knips", "knips"], ["bryst", "bryst"]].map(([i, t]) => [kr(i), t]), { kol: 5, h: 240, s: 34, f: ["#fff6e0"], alt: "Fem kroppslyder" });
const alleins = () => kort([["trompet", "trompet"], ["tuba", "tuba"], ["altsaks", "saksofon"], ["floyte", "tverrfløyte"], ["blokkfloyte", "blokkfløyte"], ["trekkspill", "trekkspill"], ["gitar", "gitar"], ["harpe", "harpe"], ["fiolin", "fiolin (fele)"], ["cello", "cello"], ["kontrabass", "kontrabass"], ["piano", "piano"], ["trommesett", "trommesett"], ["bongotrommer", "bongotrommer"], ["maracas", "maracas"], ["guiro", "guiro"], ].map(([i, t]) => [ins(i), t]), { kol: 4, h: 206, s: 30, alt: "Instrumenter med navn" });
return [
{ navn: "Konsert på brygga",
  laer: ["Vise fram det du kan, og høre på andre.", "Lage en konsert.", "Finne en sang som passer, hele året."],
  inn: [
    "Una snur og løper hele veien ned til brygga. Fletta står rett ut.\n\n«Tora!» roper Una. «Hva heter Jakob mer enn Jakob?»\n\n«Lund», sier Tora. «Det heter halve gata.»\n\nUna får nesten ikke puste. «Bakeren», sier Una. «J. LUND. **J for Jakob!**»\n\n«Bakeren?» sier Tora. «Men jeg har jo kjøpt boller av ham hver dag! Han har **skjegg**. Jakob hadde ikke skjegg.»\n\n«Han var sju!» sier alle barna."
  ],
  del: [
  { navn: "Svaret", km: "KM13712 KM13715", antall: 0,
    inn: [
      "«Vi vekker ham», sier Leo. «Med en kasserolle?»\n\n«Med **sangen**», sier Omar.\n\nTora setter seg under vinduet med tubaen på fanget. **Duu, duu, duu, duu.** Barna svarer: «Fader Jakob!» De synger «Sover du?», og de synger det veldig sterkt. Snorkingen stopper ikke.\n\nSå kommer den siste biten. Leo har tromme. Una har klokka fra båten. Alle på en gang:\n\n**DING! DANG! DONG!**",
      { f: vekke(), t: "En ørepropp triller ut av vinduet." },
      "«Fader Jakob», sier Omar. «Sover du?»\n\n«Ja», sier bakeren. «Jeg sto jo opp klokka **tre**.»\n\nSå får han øye på tubaen. Og på flettene. Han sier ingenting på fire hele slag.\n\n«Tora?»\n\n«Jakob!» sier Tora. «Hvorfor har du ikke **svart**?»\n\n«Jeg sover klokka fire», sier Jakob. «Hver dag. Og måkene skriker så fælt når jeg skal sove, at jeg har propper i ørene.»\n\nHan løper inn. Det rasler og velter. Så kommer han ut igjen, i pysjamas og bakerhue, med ei støvete kasse. Inni ligger en **trompet**.\n\nPå brygga setter Tora seg. **Duu. Duu. Duu. Duu.** Mørkt og rolig, som en bjørn.\n\nSå er det stille. Ett slag. Og for første gang på femti år kommer svaret, lyst som en måke i sola: **Taa! Taa! Taa! Taa!**",
      { f: motes() },
      { f: F.lyd(svaret(), { t: "Hør Tora og Jakob" }), t: "Tubaen spiller en bit, og trompeten svarer med den samme. Den ene er mørk, og den andre er lys." },
      { gjor: "Syng «Fader Jakob» som Tora og Jakob. Den ene gruppa synger hver linje **mørkt**. Den andre svarer **lyst**.\n\nBytt på hvem som er hvem. Prøv også svakt og sterkt, og langsomt og raskt. Hvilken måte likte dere best?", navn: "Spørsmål og svar" }
    ],
    oppg: [
      { grad: 1, sp: "Hva betydde sporene? Trekk strek.", svar: "Øreproppene: måkene skriker. Gjespet: han sto opp klokka tre. J. LUND: Jakob. Gardinene: han sov.", f: strekark([[(x, y) => [-30, 30].map(q => G(x + q, y, 1.2, R(-14, -26, 28, 44, "#ffd23c", 12, 3) + R(-18, 6, 36, 18, "#ffe48a", 6, 3))).join(""), "t@han sov"], ["🥱", "t@måkene\nskriker"], [(x, y) => R(x - 90, y - 34, 180, 62, "#fff", 8, 3) + TX(x, y + 12, "J. LUND", { s: 38 }), "t@han sto opp\nklokka tre"], [(x, y) => R(x - 54, y - 48, 108, 96, "#7a8fd0", 4, 3) + strek([-34, -16, 16, 34].map(q => `M${x + q} ${y - 42}v84`).join(""), "#5a6fb0", 4) + strek(`M${x} ${y - 48}v96`, S, 3), "t@Jakob"]], [2, 3, 0, 1], { h: 370, s: 31 }), bred: true },
      { grad: 2, sp: "Hvem spiller den mørke tonen, tubaen eller trompeten? Hvordan kan du høre det?", svar: "Tubaen. Den er stor, og lyden er dyp som en bjørn." },
      { grad: 3, sp: "Hva skjedde først? Skriv 1, 2, 3 og 4 i rutene.", svar: "Fra venstre: 3, 1, 4, 2. Først kom lyden, så traff de Tora, så vekket de Jakob, og til slutt spilte de sammen.", f: kort([[(x, y) => hodet({ ...U.baker, fris: "kort" }, { munn: "o", oye: "stor" })(x, y + 8, 116, 116) + "", "Jakob\nvåkner"], [(x, y) => klokkeskive(x, y, 58), "en lyd\nklokka fire"], [(x, y) => midt(ins("tuba"), x - 48, y, 96, 110) + midt(ins("trompet"), x + 54, y, 100, 80), "de spiller\nsammen"], [(x, y) => hodet("tora", { munn: "ler", lue: "#d8432a" })(x, y + 8, 116, 116), "barna\ntreffer Tora"]], { h: 320, s: 30, rute: true }), bred: true },
      { grad: 4, sp: "Tora spilte hver dag i mange uker. Hvorfor svarte ikke Jakob?", svar: "Han sov klokka fire, for han sto opp klokka tre om natta. Dessuten hadde han propper i ørene." },
      { grad: 5, sp: "Lag en hemmelig lyd sammen med en venn. Tegn rytmen i de fire rutene. Den ene spiller, og den andre svarer med det samme.", svar: "For eksempel: ta, ti-ti, ta, ta.", f: baller("____", { r: 150, maks: 600 }), bred: true }
    ] },
  { navn: "Konserten", km: "KM13712 KM13713 KM13715", antall: 0,
    inn: [
      "En **konsert** er når noen spiller og synger for andre som hører på. Lørdag har hele Havnegata konsert på brygga.",
      { f: plakat(), t: "Klokka fire, så klart. Bakeren har sovet litt ekstra på fredag." },
      { gjor: "1. **Hva** skal dere vise? Velg tre ting: en sang, en dans, en rytme, en lydfortelling eller en egen lyd.\n2. **Hvem** gjør hva? Noen kan ta imot folk eller holde plakaten.\n3. **Hvor** skal publikum sitte?\n4. Øv tre ganger. Lag en plakat.\n5. Kjør!", navn: "Lag deres egen konsert" },
      { regel: "**Du som spiller:**\n\n- Øv på forhånd, sakte først.\n- Er du nervøs? Pust rolig. Nesten alle er litt nervøse.\n- Blir det feil, så spill videre.\n- Bukk eller vink til slutt.\n\n**Du som hører på:**\n\n- Vær stille mens de spiller.\n- Klapp når de er ferdige.\n- Si noe du likte.", navn: "Slik blir det en fin konsert" },
      { f: konsert(), t: "Lørdag klokka fire. Alle er her. Nå mangler det bare deg." },
      ...sang("boller", { f: boller(), gjor: "1. Syng med tre toner som går nedover trappa: «Bol-ler nå!»\n2. Midt i sangen går det fort. Klapp ordene der.\n3. Lek bakeri: Én selger, og resten står i kø og synger." }),
      ...sang("takk_for_sang", { gjor: "Slik slutter konserten: Klapp på «Klapp i hånda», nikk på «nikk farvel», og legg hånda på brystet på siste linje." }),
      "Mandag klokka fire er det helt vanlig i Havnegata. Måkene skriker. En hund bjeffer. Leo hopper på ett bein.\n\n**Duu. Duu. Duu. Duu.**\n\n**Taa! Taa! Taa! Taa!**\n\n«Hva var det?» sier Selma.\n\n«Det vet du jo!» sier alle.\n\n«Ja», sier Selma. «Men det er så gøy å spørre.»"
    ],
    oppg: [
      { grad: 1, sp: "Du hører på en konsert. Hva er lurt? Sett kryss.", svar: "Høre etter: ja. Snakke høyt: nei. Klappe når de er ferdige: ja. Le hvis noen spiller feil: nei.", f: jn([["👂", "Høre etter."], ["📢", "Snakke høyt med vennen din."], ["👏", "Klappe når de er ferdige."], ["😆", "Le hvis noen spiller feil."]]), bred: true },
      { grad: 2, sp: "Se på det store bildet. Hvor mange på scenen spiller på noe? Hva spiller de på?", svar: "Fem: tuba, trompet, tromme, strikkharpe og tamburin. Una synger, og Selma gjør så godt Selma kan." },
      { grad: 3, sp: "Noor skal synge for klassen og har sommerfugler i magen. Hva kan hjelpe Noor?", svar: "Puste rolig, øve litt mer, stå sammen med en venn og huske at det er lov å gjøre feil." },
      { grad: 4, sp: "Lag programmet til deres konsert. Hva kommer først, og hva kommer til slutt?", svar: "Mange begynner med noe kjent og slutter med noe alle kan være med på.", linjer: 4 },
      { grad: 5, sp: "Tegn plakaten. Husk hva, hvor og når.", svar: "Heng den opp der mange går forbi.", f: tegn(460), bred: true }
    ] },
  { navn: "Sangboka", km: "KM13712", antall: 0,
    inn: [
      "Her er flere sanger og regler. De passer til mange slags dager.",
      ...sang("gni_gni_gni", { f: hender(), t: "**Når dere vasker hendene:** Syng rolig, én gang gjennom, mens dere gnir. Da har dere vasket i omtrent 20 sekunder.", gjor: " " }),
      ...sang("fingrene", { f: fingre(), t: "**Når dere venter på bussen:** Ta på én finger for hver linje. Kil håndflata på Per Spellemann.", gjor: " " }),
      ...sang("hver_ting_har_sitt_hus", { sp: false, f: hus(), t: "**Når dere rydder:** Rydd mens dere synger. Syng refrenget sterkt først, og nesten uten lyd på «Stille som ei mus!»", gjor: " " }),
      ...sang("hurra_for_deg", { sp: false, f: kake(), t: "**Når noen fyller år:** Stå i ring rundt den som har bursdag. Marsjer, bukk, nikk, nei og snu dere når sangen sier det.", gjor: " " }),
      ...sang("alle_fugler", { del: [3, 3], f: vaaren(), t: "**Når det blir vår:** Lytt først ute. Hvor mange ulike fugler hører dere? Syng, og la noen være fugler med lyse «pip» og «tvitt».", gjor: " " }),
      ...sang("blinke_stjerne", { del: [3, 3], f: stue(), t: "**Når det er kveld:** Åpne og lukk hendene som stjerner som blinker, i takt med pulsen.", gjor: " " }),
      ...sang("tenn_et_lys", { sp: true, f: lys(), t: "**Når det er advent:** Syng ett vers den første uka, to den neste, tre den tredje og alle fire den siste.", gjor: " " })
    ],
    oppg: [
      { grad: 1, sp: "Hvilken sang i boka liker du best? Tegn noe fra den.", svar: "Bare du vet det.", f: tegn(340), bred: true },
      { grad: 2, sp: "Fyll ut navnene på fingrene: Tommeltott, slikke_____, lange_____, gulle_____ og lille Per Spelle_____.", svar: "Slikkepott, langemann, gullebrann og Per Spellemann.", linjer: 1 },
      { grad: 3, sp: "«Hver ting har sitt hus» har et refreng. Det kommer igjen etter hvert vers. Hvilke ord kommer igjen?", svar: "«Rydd, rydd, rydd! Hver ting har sitt hus. Rydd, rydd, rydd! Stille som ei mus!»" },
      { grad: 4, sp: "Spør en voksen eller en gammel: Hvilken sang kunne du da du var seks år? Lær den!", svar: "Skriv navnet på sangen, så husker dere den.", linjer: 1 },
      { grad: 5, sp: "Lag din egen lille sang om noe du gjør hver dag, for eksempel å pusse tennene. Bruk en melodi du kan.", svar: "For eksempel på «Fader Jakob»: Pusse tenner, pusse tenner. Opp og ned, opp og ned.", linjer: 4 }
    ] },
  { navn: "Å slå opp i", km: "KM13714", antall: 0,
    inn: [
      "Her kan du lete når du har glemt noe.",
      "### Tegn for lyder", { f: lydtegn() },
      "### Lyder på kroppen", { f: kropptegn() },
      "### Ta og ti-ti", { f: baller("ti", { ord: ["ta", "ti-ti"], r: 150, maks: 260 }), t: "Ta er ett klapp. Ti-ti er to korte klapp. De varer like lenge." },
      "### Instrumenter", { f: alleins() },
      { regel: "**Synge:** Fader Jakob, Lisa gikk til skolen, Bæ, bæ, lille lam, Lille Petter Edderkopp, Bonden og dyrene, Plask i en pytt, I måneskinnet, Varme boller, Takk for sang\n\n**Leke:** Bjørnen sover, Jeg gikk meg over sjø og land, Bro, bro, brille, Så går vi rundt om en enebærbusk, Rist en hånd, Ro, ro til fiskeskjær, Jeg er en liten spillemann\n\n**Klappe:** Pannekake, syltetøy, Fruktfatet, Tommeltott\n\n**Danse:** Klappedansen, Havnedansen", navn: "Hva har du lyst til?" }
    ],
    oppg: [
      { grad: 2, sp: "Finn tre instrumenter du aldri har hørt. Spør en voksen om dere kan finne lyden av dem.", svar: "På nettsiden kan dere høre mange av dem.", linjer: 2 },
      { grad: 4, sp: "Sett sammen din egen musikkstund: én sang, én lek og én dans fra lista. Hva begynner du med?", svar: "Mange liker å slutte med noe rolig." }
    ] }
  ],
  sam: ["På en **konsert** spiller noen, og andre hører på.", "Det er lov å være nervøs, og det er lov å gjøre feil.", "Det finnes en sang til nesten alt."],
  samf: lydbok("GÅTEN ER LØST", [["🥁", "Vi hørte etter."], [(x, y) => baller2(x, y), "Vi svarte."], ["🎵", "Sangen var svaret."], ["❤️", "To venner fant hverandre."]], { h: 92 }) }
];
function baller2(x, y) { return C(x - 60, y, 26, BL, 2.6) + C(x + 4, y, 15, OR, 2.6) + C(x + 40, y, 15, OR, 2.6) + C(x + 92, y, 26, BL, 2.6); }
}];
