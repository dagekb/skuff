/* Mat og helse 5. trinn, del 3: datomerking, reklame og rester, tørking og salting, og måltider fra verden.
   Hører til planen plan/mathelse-5.js. Fakta er fra Mattilsynet, Helsenorge, Matvett/NORSUS (2024) og Store norske leksikon. */
{
/* ---------- Hjelpere (de samme står i alle mathelse-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅ][a-zæøå ]/.test(s) && !/^(Norge|Norsk Folkemuseum|Kristiansund|Lofoten|Etiopia|Eritrea|India|Japan|Mexico|Tyrkia|Italia|Marokko|Nigeria|Korea|Peru|Ikeda|Nøkkelhullet)(?![a-zæøå])/.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const femte = o => ferdighet({ fag: "mathelse", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1, vis = t => t }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => String(x.t).replace(/^[@!]?\w+=/, ""), bit = x => vis(x.t);
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(bit), feil: nei.map(bit), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva betyr «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}** betyr: ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?", hva = "Hva heter delen med spørsmålstegnet?", stem = "Hva stemmer om delen med spørsmålstegnet?", trykk = x => `Trykk på **${x}**.` } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: trykk(x.navn), bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: hva, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: stem, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Trykk på tegningen, skrevet for hånd: grad # spørsmål # nøkkel (eller nøkkel|nøkkel) # hint # forklaring
const trykkene = (bilde, tekst, o = {}, blant) => { const L = R(tekst); return (n, r) => { const [, sp, k, hint, los] = r.av(L.filter(x => x[0].includes(n))), l = D(k); return { type: "trykk", sp, bilde, svar: l.length > 1 ? l : l[0], ...(blant && { blant }), o, hint, losning: { t: los, f: F.bilde(bilde, { ...o, navn: l, lys: l }) } }; }; };
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
// Bilder i svar og kurver: «gulrot=gulrot» viser matvaren, «@visp=visp» redskapet og «!dal=dal» retten
const bit = t => { const m = /^([@!]?)(\w+)=(.+)$/.exec(t); return m ? { f: (m[1] === "@" ? F.redskap : m[1] === "!" ? F.rett : F.mat)(m[2], { b: 84, alt: m[3] }), t: m[3] } : t; };
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];

/* ---------- Dato og merking ---------- */
const MND = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
const ANTD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const pluss = ([d, m], n) => { let a = d + n, b = m; while (a > ANTD[b]) { a -= ANTD[b]; b = (b + 1) % 12; } while (a < 1) { b = (b + 11) % 12; a += ANTD[b]; } return [a, b]; };
const kort = ([d, m]) => `${String(d).padStart(2, "0")}.${String(m + 1).padStart(2, "0")}.2027`, lang = ([d, m]) => `${d}. ${MND[m]}`;
// [navn, bilde, pakke, farge, mengde, type dato, oppbevaring]
const PAKKER = [["Lettmelk", "melk", "eske", "#5b9bd5", "1 l", "Best før", "Kjølig, 0–4 °C"], ["Yoghurt", "yoghurt", "beger", "#d96a9b", "500 g", "Best før", "Kjølig, 0–4 °C"], ["Hvitost", "hvitost", "pose", "#e0a93b", "500 g", "Best før", "Kjølig, 0–4 °C"], ["Pasta", "pasta", "pose", "#d58a2c", "500 g", "Best før", "Tørt, i romtemperatur"], ["Havregryn", "havregryn", "eske", "#c9782c", "750 g", "Best før", "Tørt, i romtemperatur"], ["Knekkebrød", "knekkebrod", "eske", "#a86b32", "300 g", "Best før", "Tørt, i romtemperatur"], ["Rømme", "romme", "beger", "#6aa7c9", "300 g", "Best før", "Kjølig, 0–4 °C"], ["Kyllingfilet", "kyllingfilet", "pose", "#d98f3a", "400 g", "Siste forbruksdag", "Kjølig, 0–4 °C"], ["Kjøttdeig", "kjottdeig", "pose", "#c0504d", "400 g", "Siste forbruksdag", "Kjølig, 0–4 °C"], ["Laksefilet", "laks", "pose", "#e07b5a", "400 g", "Siste forbruksdag", "Kjølig, 0–4 °C"]];
const pakke = (p, d, o = {}) => F.vare({ navn: p[0], bilde: p[1], slag: p[2], farge: p[3], vekt: p[4], dato: [p[5], kort(d)], oppbevaring: p[6], side: "bak", ...o });
FIG.d_egg = () => F.bilde("eggtest", { alt: "Tre glass med vann og ett egg i hvert. Det ene ligger, det andre står, det tredje flyter" });
FIG.d_hull = () => F.merke("nokkelhull", { b: 120, alt: "Et rundt merke på en matvare" });
FIG.d_melk = () => pakke(PAKKER[0], [14, 2], { vis: "dato" });
FIG.d_kyll = () => pakke(PAKKER[7], [9, 2], { vis: "dato" });
FIG.d_mat = (...l) => kol(...l.map(x => F.mat(x, { b: 110 })));
// Vurder en pakke: datoen, og hva i dag er
const datoV = (n, r) => { const p = r.av(PAKKER), d = [r.hel(1, 28), r.hel(0, 11)], sist = p[5] !== "Best før", over = r.sjanse(.65), i = pluss(d, over ? r.hel(1, sist ? 3 : 6) : -r.hel(1, 5)); const v = ["Ja, datoen er ikke gått ut ennå", "Datoen er ute, så se, lukt og smak først", "Datoen er ute, og maten skal ikke spises"], sv = v[!over ? 0 : sist ? 2 : 1]; return { type: "valg", sp: `I dag er det **${lang(i)}**. Pakken er uåpnet og har stått riktig. Kan maten spises?`, fig: pakke(p, d), valg: v, svar: sv, hint: "Se først hva slags dato det er. Er det «best før» eller «siste forbruksdag»?", losning: !over ? `Datoen er ${lang(d)}, så den er ikke gått ut.` : sist ? `«Siste forbruksdag» var ${lang(d)}. Etter den dagen kan maten ha farlige bakterier som du ikke kan se eller lukte.` : `«Best før» var ${lang(d)}. Det handler om kvalitet. Se, lukt og smak før du bestemmer deg.` }; };
const datoD = (n, r) => { const p = r.av(PAKKER), k = n < 3 ? r.hel(2, 9) : r.hel(6, 20), d0 = n < 3 ? [r.hel(1, 18), r.hel(0, 11)] : [r.hel(20, 30), r.av([0, 2, 4, 6, 7, 9])], d = pluss(d0, k); return { type: "tall", sp: `I dag er det **${lang(d0)}**. Hvor mange dager er det til datoen på pakken?`, fig: pakke(p, d), svar: k, enhet: "dager", hint: d0[1] === d[1] ? "Begge datoene er i samme måned." : `${stor1(MND[d0[1]])} har ${ANTD[d0[1]]} dager. Tell til månedsskiftet først.`, losning: d0[1] === d[1] ? `${d[0]} − ${d0[0]} = **${k} dager**.` : `Fra ${lang(d0)} til ${ANTD[d0[1]]}. ${MND[d0[1]]} er det ${ANTD[d0[1]] - d0[0]} dager, og så ${d[0]} til. Det blir **${k} dager**.` }; };
const datoRek = (n, r) => { const l = r.trekk(PAKKER, n < 3 ? 3 : 4), d0 = [r.hel(5, 28), r.hel(0, 10)], dg = r.trekk([1, 2, 4, 6, 8, 11, 15], l.length).sort((a, b) => a - b), v = l.map((p, i) => ({ p, d: pluss(d0, dg[i]) })); return { type: "rekke", sp: `I dag er det ${lang(d0)}. Hvilken vare bør du bruke først? Sett dem i rekkefølge etter datoen.`, svar: v.map(x => `${x.p[0]}: ${x.p[5].toLowerCase()} ${kort(x.d)}`), hint: "Se på måneden først, og så på dagen.", losning: `Den med tidligst dato brukes først: ${v.map(x => `${liten1(x.p[0])} (${lang(x.d)})`).join(", ")}.` }; };
const datoK = kurvene(["best før", "siste forbruksdag"], `
0 # pasta=pasta # Tørr mat holder lenge. # 1234
0 # havregryn=havregryn # Tørr mat holder lenge. # 123
0 # hvitost=hvitost # Ost holder ofte godt etter datoen. # 1234
0 # melk # Melk får som regel «best før». Lukt på den. # 123
0 # knekkebrod=knekkebrød # Tørt brød blir ikke farlig, men kan bli seigt. # 1234
0 # egg=egg # Egg har «best før». Stek dem godt hvis de er gamle. # 2345
0 # hermetiske tomater # Boksen er varmet opp og tett. # 345
0 # syltetoy=syltetøy # Sukker og koking gjør at det holder lenge. # 345
0 # frosne erter # Frost stopper bakteriene, men smaken blir dårligere med tiden. # 45
1 # kyllingfilet=rå kyllingfilet # Rå kylling blir fort farlig. # 1234
1 # kjottdeig=kjøttdeig # Kvernet kjøtt har stor overflate der bakterier vokser. # 1234
1 # laks=fersk laksefilet # Fersk fisk er lett bedervelig. # 1234
1 # rå hamburgere # Kvernet kjøtt kan ha bakterier hele veien gjennom. # 2345
1 # fersk torskefilet # Fersk fisk er lett bedervelig. # 2345
1 # rå kjøttfarse # Farse er kvernet og blandet, så bakterier kan være overalt. # 345
`, { vis: bit, sp: "Hvilken dato står det vanligvis på pakken? Sorter.", en: t => `Hvilken dato står det vanligvis på en pakke med **${t}**?`, alle: k => `Velg alt som vanligvis er merket med **«${k}»**.`, hint: "Rått kjøtt og rå fisk blir fort farlig. Tørr mat, melk og ost har den andre merkingen." });
const datoS = kurvene(["se, lukt, smak, og spis", "kast"], `
0 # Yoghurt, uåpnet, fire dager etter «best før» # «Best før» handler om kvalitet. # 123
0 # Pasta, tre måneder etter «best før» # Tørr mat holder svært lenge. # 1234
0 # Knekkebrød, en måned etter «best før» # De kan bli litt seige, men er ikke farlige. # 1234
0 # Rømme, uåpnet, en uke etter «best før», lukter friskt # Lukt og smak avgjør. # 2345
0 # En slapp gulrot # Den har bare mistet vann. Legg den i kaldt vann. # 123
0 # Hard ost med en liten muggflekk, etter at du har skåret bort 2–3 cm rundt # Muggen kommer ikke langt inn i hard ost. # 345
0 # Egg, en uke etter «best før», som synker i vann # Kok eller stek det helt gjennom. # 2345
0 # Brunflekket banan # Den er søt og fin i smoothie eller bakst. # 123
0 # Brød som er tørt, men uten mugg # Rist det, eller lag krutonger. # 123
1 # Rå kylling, dagen etter «siste forbruksdag» # Den kan ha farlige bakterier selv om den lukter vanlig. # 1234
1 # Brød med en grønn muggflekk # Mugg har usynlige tråder langt inn i mykt brød. # 1234
1 # Syltetøy med mugg på toppen # Muggen kan ha spredt giftstoffer nedover. # 2345
1 # Kjøttdeig som sto på benken i fem timer # Bakteriene har hatt varme og tid til å vokse. # 1234
1 # Yoghurt med mugg langs kanten # I myk mat sprer mugg seg fort. # 2345
1 # En hermetikkboks som buler ut # Bakterier kan ha laget gass og gift inni. # 345
1 # Fisk som er slimete og lukter sterkt # Da er den bedervet. # 123
1 # Nøtter som smaker muggent # Muggsopp kan lage gift. Spytt ut og skyll munnen. # 345
1 # Rester som har stått åtte dager i kjøleskapet # Rester holder vanligvis 2–4 dager. # 2345
`, { sp: "Hva gjør du? Sorter.", en: t => `Hva gjør du med dette?\n\n**${t}**`, alle: (k, i) => i ? "Velg alt som bør **kastes**." : "Velg alt som du kan **sjekke og spise**.", hint: "Er det mugg i myk mat, rått kjøtt etter datoen, eller mat som har stått varmt? Da er svaret det samme." });
const datoB = begreper(`
best før # så lenge varer den beste kvaliteten # 123
siste forbruksdag # etter denne dagen skal maten ikke spises # 123
lett bedervelig # mat som fort blir farlig, som rått kjøtt og rå fisk # 2345
holdbarhet # hvor lenge maten varer når den oppbevares riktig # 1234
kjølekjede # maten holdes kald hele veien fra fabrikk til kjøleskap # 2345
Nøkkelhullet # merke for sunnere valg innen samme type mat # 123
Brødskala'n # viser hvor stor del av melet som er grovt # 1234
matsvinn # mat som kunne vært spist, men som kastes # 123
mugg # sopp som vokser på mat # 123
«ofte god etter» # frivillig tekst som minner deg på å sjekke maten # 345
`, "Tenk på om ordet handler om kvalitet, sikkerhet eller hva som er i maten.");
const datoQ = lesQ(`
12 # Hva betyr «best før»? # Maten er best til den datoen # Maten blir giftig dagen etter ~ Den datoen heter «siste forbruksdag».|Maten kan ikke åpnes før den datoen|Maten er lagd på den datoen # Etter datoen kan maten miste litt smak, men den er ofte helt fin. # Hva sier ordet «best»? # d_melk
12 # Hva betyr «siste forbruksdag»? # Maten skal ikke spises etter datoen # Maten smaker best akkurat den dagen|Butikken stenger den dagen|Maten kan spises en uke til hvis den lukter godt ~ Farlige bakterier lukter ikke alltid. # Det står på mat som fort kan bli farlig, som rå kylling. # Hva sier ordet «siste»? # d_kyll
12 # Hva viser dette merket? # Et sunnere valg av samme type mat # At maten er låst|At maten er billigst i butikken og skal selges først|At maten er norsk # Nøkkelhullet betyr mindre salt, sukker og mettet fett, og mer fiber og fullkorn. # Det ligner et hull til en nøkkel. # d_hull
12 # Melka gikk ut på dato i går. Hva gjør du først? # Lukter på den # Heller den rett i vasken|Koker den i en time for sikkerhets skyld|Gir den til katten # Se, lukt og smak. Melk er ofte fin i flere dager etter «best før» når den har stått kaldt. # Hvilken sans er rask og trygg å bruke?
123 # Hvorfor kan du ikke stole på nesa når «siste forbruksdag» er passert? # Farlige bakterier lukter ikke alltid # Nesa virker ikke i nærheten av kjøtt|Rått kjøtt har ingen lukt når det er kaldt og pakket i plast|Lukten er alltid god # Bakterier som gjør deg syk, kan være der uten at maten lukter vondt. # Kan du se en bakterie?
123 # Hvor kaldt bør kjøleskapet være for at datoen skal stemme? # 4 °C eller kaldere # 12 °C|20 °C|Akkurat 0 °C, for da er all mat frosset # Er kjøleskapet varmere, blir maten fortere dårlig, også før datoen. # Hvilket tall står på mange kjølevarer?
123 # Du åpner en pakke skinke. Gjelder datoen på pakken fortsatt? # Nei, åpnet mat holder kortere # Ja, datoen er alltid den samme|Ja, hvis du lukker øynene|Nei, åpnet mat holder dobbelt så lenge siden den får frisk luft # Når pakken er åpen, slipper bakterier inn. Se om det står «spises innen … dager». # Hva kommer inn når du åpner?
123 # Hvor skal varen med tidligst dato stå i kjøleskapet? # Fremst # Bakerst|Under grønnsakene i skuffen, der ingen ser den|I fryseren til neste år # Da ser du den først og bruker den i tide. Butikken gjør det samme. # Hva tar du når du åpner døra?
234 # Kan brus få Nøkkelhullet? # Nei, uansett hvor lite sukker den har # Ja, hvis flaska er grønn|Ja, all brus uten sukker får det automatisk|Nei, for merket gjelder bare brød # Brus, godteri, kaker og kjeks kan ikke få merket. Vann, frukt og grønt trenger det ikke. # Er brus en type mat vi trenger hver dag? # d_hull
234 # To brød har Nøkkelhullet, men ulik pris. Hva sier merket om dem? # Begge oppfyller kravene til sunnere brød # Det dyreste er alltid det som er sunnest for deg|Begge er helt like på alle måter|De er bakt samme dag # Merket sier at brødet har nok fullkorn og fiber og ikke for mye salt, sukker og fett. # Hva må brødet klare for å få merket?
234 # Hva gjør du når et egg flyter til overflaten i et glass vann? # Kaster det # Spiser det rått|Koker det i to minutter ~ Et egg så gammelt bør ikke spises.|Legger det tilbake i kjøleskapet, for da er det helt ferskt # Luftrommet i egget blir større når det blir gammelt. Flyter det, er det best å la det være. # Hva er det mer av inni egget? # d_egg
234 # Hvorfor er «best før» på pasta over ett år fram i tid? # Bakterier vokser ikke uten vann # Pastaen er full av salt|Pastaen er frosset i pakken fra fabrikken|Ingen har lyst på pasta før # Tørr mat mangler vannet som bakterier trenger. # Hva mangler tørr pasta?
234 # Kylling har siste forbruksdag i dag, men dere skal spise ute. Hva kan dere gjøre? # Fryse den i dag # La den stå til i morgen|Legge den på benken så den tiner|Skrive en ny og senere dato på pakken med tusj # Frysing før datoen går ut stopper bakteriene. Skriv på innhold og dato, og tin den i kjøleskapet. # Hva stopper bakterier fra å vokse?
345 # Hvorfor er mugg på brød verre enn mugg på hard ost? # Trådene går lett gjennom mykt brød # Mugg på brød er alltid svart|Hard ost er laget av mugg fra ytterst til innerst|Brød er varmere enn ost # I mykt og luftig brød sprer usynlige tråder seg langt. I hard ost kan du skjære bort 2–3 cm rundt flekken. # Hvor er det lettest å vokse innover?
345 # Hvorfor har noen produsenter skrevet «ofte god etter» på pakken? # For at færre skal kaste god mat # For å selge gammel mat dyrere|For at maten skal vare evig|Fordi loven sier at all mat skal ha den teksten på pakken # Teksten er frivillig og minner deg på å se, lukte og smake. # Hva gjør mange når de ser at datoen er ute?
345 # Et grovt brød mangler Nøkkelhullet. Hva kan du **ikke** vite sikkert? # Om det er usunt # At merket ikke står på posen|At du kan lese ingrediensene selv|At Brødskala'n kan si noe om grovheten # Det er frivillig å bruke merket. Brødet kan ha litt for mye salt, eller bakeren har valgt å la være. # Må alle som kan, bruke merket?
345 # Klassen handlet kjøttdeig klokka 11. Den lå i sekken til klokka 16. Datoen er i morgen. Hva er tryggest? # Å kaste den, for kjølekjeden er brutt # Å steke den, for datoen er ikke gått ut ~ Datoen gjelder bare når maten har vært kald hele tiden.|Å fryse den og bruke den neste år|Å lukte på den og spise den rå # Fem timer i en varm sekk er lang nok tid til at bakterier blir mange. Noen lager gift som tåler steking. # Hvilken temperatur gjelder datoen for?
45 # Butikken selger kjøttdeig til halv pris fordi siste forbruksdag er i dag. Hva er et klokt kjøp? # Kjøpe den og bruke eller fryse den i dag # Kjøpe ti pakker og ha dem i kjøleskapet til neste uke|La være, for billig mat er alltid farlig|Kjøpe den og vente til den lukter litt # Maten er trygg ut dagen. Da sparer du penger, og maten blir ikke kastet. # Hvor lang tid har du, og hva stopper klokka?
45 # En pakke kjeks har teksten «Naturlig energi» med store bokstaver, men ikke Nøkkelhullet. Hva vet du? # Teksten er reklame og ikke et merke med krav # Kjeksen er sunnere enn all annen kjeks|Kjeksen må ha Nøkkelhullet når det står slik på pakken|Kjeksen er laget av bare nøtter # Kjeks kan ikke få Nøkkelhullet. Se på ingrediensene og tabellen bak på pakken. # Hvem har bestemt kravene til teksten?
45 # Hvorfor ville det vært dumt å sette «siste forbruksdag» på all mat? # Da ville mye god mat blitt kastet # Da ville maten smakt annerledes|Da ville all mat blitt farlig den dagen, også pasta og mel|Da ville butikkene måtte stenge # Merkingen skal vise hva som virkelig kan være farlig. «Best før» passer for mat som bare blir litt dårligere. # Hva gjør folk når datoen er passert?
`);
const datoP = lesP(`
12 # «Best før» handler om kvalitet # «Best før» betyr at maten er farlig dagen etter
12 # Rå kylling har «siste forbruksdag» # Rå kylling har «best før»
12 # Nøkkelhullet er et merke for sunnere valg # Nøkkelhullet er et merke for billigst mat
123 # Du kan se, lukte og smake på melk etter «best før» # Melk må alltid kastes dagen etter «best før»
123 # Åpnet mat holder kortere # Åpnet mat holder lenger
123 # Mat med tidligst dato bør stå fremst # Mat med tidligst dato bør gjemmes bakerst
234 # Godteri kan ikke få Nøkkelhullet # Godteri uten farge får Nøkkelhullet
234 # Et egg som ligger flatt på bunnen, er ferskt # Et egg som flyter, er ferskt
234 # Mat kan fryses før datoen går ut # Mat må kastes i stedet for å fryses
345 # Datoen gjelder bare når maten har vært oppbevart riktig # Datoen gjelder uansett hvor varmt maten har stått
345 # Muggent syltetøy bør kastes # Muggent syltetøy er trygt når du rører det sammen
345 # «Ofte god etter» er frivillig å skrive # «Ofte god etter» må stå på all mat
45 # Mat med farlige bakterier kan lukte helt vanlig # Mat med farlige bakterier lukter alltid vondt
`);
const datoE = trykkene("eggtest", `
12 # Trykk på egget som er ferskt. # fersk # Det ligger flatt på bunnen. # Et ferskt egg har lite luft og ligger på bunnen.
12 # Trykk på egget som er eldst. # gammelt # Hvilket flyter? # I et gammelt egg er luftrommet stort, så det flyter.
123 # Trykk på egget som er noen uker gammelt, men fortsatt brukbart. # eldre # Det står på høykant. # Det står på bunnen. Bruk det til koking eller steking.
234 # Trykk på det som får det ene egget til å flyte. # luft # Hva er det inni egget som er lettere enn vann? # Vann damper sakte ut gjennom skallet, og luft kommer inn.
234 # Du skal steke omelett. Trykk på egget du **ikke** bør bruke. # gammelt # Hva sier testen om det som flyter? # Flyter egget, er det best å kaste det.
`, {}, ["fersk", "eldre", "gammelt", "luft"]);
const datoN = kurvene(["kan ha Nøkkelhullet", "kan ikke få Nøkkelhullet"], `
0 # grovbrod=grovt brød # Brød kan få merket når det har nok fullkorn og fiber. # 12345
0 # knekkebrod=knekkebrød # Knekkebrød kan få merket. # 1234
0 # yoghurt naturell # Magre meieriprodukter kan få merket. # 1234
0 # gulrot=gulrot # Ferske grønnsaker kan regnes med, også uten merke på. # 123
0 # torsk=fiskefilet # Ren fisk kan ha merket. # 1234
0 # havregryn=havregryn # Fullkorn uten sukker kan ha merket. # 2345
0 # rapsolje=rapsolje # Oljer med lite mettet fett kan ha merket. # 345
0 # fullkornspasta=fullkornspasta # Pasta med mye fullkorn kan få merket. # 2345
1 # brus=brus # Brus kan ikke få merket, heller ikke uten sukker. # 12345
1 # sjokolade=sjokolade # Godteri kan ikke få merket. # 123
1 # kjeks # Kjeks kan ikke få merket. # 1234
1 # boller og kaker # Søte bakevarer kan ikke få merket. # 1234
1 # seigmenn uten sukker # Godteri kan ikke få merket, uansett innhold. # 345
1 # energidrikk=energidrikk # Slik drikke kan ikke få merket. # 2345
`, { vis: bit, sp: "Hvilke typer mat kan få Nøkkelhullet? Sorter.", en: t => `Kan **${t}** ha Nøkkelhullet?`, alle: k => `Velg alt som **${k}**.`, hint: "Merket gjelder ikke mat vi bør spise lite av, som godteri og brus." });
femte({
  id: "mh5-dato", kap: "Smarte valg", navn: "Best før og siste forbruksdag", ikon: "📅", om: "To datoer som betyr helt ulike ting, og merker som hjelper deg å velge.",
  forklar: () => [
    { t: "Datoen på yoghurten var i går. Kast? Nei, stopp litt! På pakkene i butikken finnes det **to slags datoer**, og de betyr helt ulike ting. Kan du forskjellen, sparer du både mat og penger.", f: F.bilde("rester", { alt: "Fire ruter der rester blir til ny mat" }) },
    { t: "**Best før** handler om *kvalitet*. Etter datoen kan maten miste litt smak, men den er ofte helt fin. Da gjør du tre ting: **se, lukt og smak**. Det gjelder uåpnet mat som har stått riktig.", f: pakke(PAKKER[0], [14, 2], { vis: "dato" }) },
    { t: "**Siste forbruksdag** handler om *trygghet*. Den står på mat som fort blir farlig, som rå kylling, kjøttdeig og fersk fisk. Etter datoen skal den **ikke spises**. Du kan verken se eller lukte alle farlige bakterier.", f: pakke(PAKKER[7], [9, 2], { vis: "dato" }) },
    { t: "Er du usikker på et egg, kan du bruke vann. Trykk på eggene. Et ferskt egg ligger på bunnen. Når egget blir eldre, slipper det inn luft gjennom skallet, og det begynner å reise seg. Flyter det, lar du det være.", f: F.bilde("eggtest", { utforsk: true }) },
    { t: "**Mugg** er en sopp med usynlige tråder. I hard ost kommer de ikke langt, så der kan du skjære bort 2–3 cm rundt flekken. I brød, yoghurt, syltetøy og bær sprer de seg fort. Da må alt kastes.", f: kol(F.mat("hvitost", { b: 140, alt: "Hvitost" }), F.mat("loff", { b: 140, alt: "Brød" })) },
    { t: "**Nøkkelhullet** hjelper deg å sammenligne *samme type* mat: to brød eller to yoghurter. Merket betyr mindre salt, sukker og mettet fett, og mer fiber. Brus, godteri, kaker og kjeks kan ikke få det.", f: F.merke("nokkelhull", { b: 150, alt: "Nøkkelhullet" }) },
    { t: "Ta en runde i kjøleskapet sammen med en voksen. Sett maten med tidligst dato **fremst**, og lag en omelett av det som må brukes først. Knekk ett og ett egg i en kopp og lukt på det, før du heller det i bollen.", f: F.oppskrift({ tittel: "Bruk-opp-omelett", porsjoner: 4, tid: "20 min", voksen: "ved stekepanna", bilde: F.rett("omelett", { b: 150, alt: "En omelett" }), ting: [[8, "", "egg"], [1, "dl", "melk"], [0.5, "ts", "salt"], [4, "dl", "grønnsaker som må brukes, i terninger"], [1, "dl", "revet ost"], [1, "ss", "rapsolje"]], utstyr: ["kopp", "bolle", "visp eller gaffel", "stekepanne", "lokk"], steg: ["Fres grønnsakene i olja på middels varme til de er myke.", "Visp egg, melk og salt lett sammen.", "Hell eggeblandingen over grønnsakene, og skru ned varmen.", "Dra kantene inn mot midten med en stekespade til det meste har stivnet.", "Dryss osten på, legg på lokk, og vent 3–5 minutter til omeletten er stiv hele veien."], tips: "Kokte poteter, mais, spinat og paprika passer godt. Server med grovt brød. Server en egen rett til den som er allergisk mot egg, og bruk rene redskaper." }) }
  ],
  oppgave: blanding(["VVvspoeqqPdN", "VVsfpohdeqqPRN", "VsfwWpdeRqqPhn", "VfwWWdRnqqPhp", "VwWWdRnqqqP"], { V: datoV, v: datoK.v, s: datoK.s, f: datoK.f, w: datoS.v, W: datoS.s, N: datoN.v, n: datoN.s, p: datoB.p, o: datoB.o, h: datoB.h, e: datoE, d: datoD, R: datoRek, q: spm(datoQ, "Er det snakk om kvalitet, eller om trygghet?"), P: sanne(datoP, "Tenk på forskjellen på de to datoene.") })
});

/* ---------- Reklame ---------- */
const GREP = { hast: ["hastverk: «bare i dag»", "Du skal kjøpe før du rekker å tenke deg om."], kjent: ["en kjent person anbefaler", "Du skal stole på varen fordi du liker personen."], figur: ["en figur som barn liker", "Figuren gjør varen morsom, men forteller ingenting om maten."], sunn: ["et ord som bare høres sunt ut", "«Naturlig» sier ikke noe om sukker, salt eller fett."], gratis: ["«kjøp 2, betal 1»", "Du kjøper mer enn du hadde tenkt."], glede: ["hjerter og glede", "Varen kobles til en god følelse."], skjult: ["liten skrift nederst", "Det viktige står der få leser."] };
const REKLV = [["Sprutt", "brus", "Åpne og smil!", "#e2487a"], ["Knask", "sjokolade", "Litt lykke i lomma", "#7a4bd0"], ["Bjarkos", "yoghurt", "Myk som en sky", "#3d8fd1"], ["Knitt", "chips", "Hør det knase!", "#d9822b"], ["Morgenmoro", "frokost", "Start dagen med et brak", "#e0a020"], ["Fjellro", "vann", "Rett fra fjellet", "#2f9fb5"], ["Eplehagen", "eple", "Knekk i hver bit", "#4c9a3f"], ["Solgløtt", "juice", "Sola i et glass", "#e08a1e"], ["Kornkraft", "brod", "Bakt med ro", "#a8642e"], ["Iskaos", "is", "Kaldt og kult", "#4d86d6"]];
const annonse = (v, triks, o = {}) => F.reklame({ merke: v[0], vare: v[1], slagord: v[2], farge: v[3], triks, alt: "En oppdiktet annonse. Se etter hva som er tegnet inn for å få deg til å kjøpe", ...o });
FIG.r_ann = (...t) => annonse(REKLV[0], t, { slag: "post" });
FIG.r_plakat = (...t) => annonse(REKLV[4], t);
FIG.r_but = k => F.bilde("butikken", { ...(k && { spor: k }), alt: "En butikk med hyller, endehylle og kasse" });
const rekG = (n, r) => { const v = r.av(REKLV), k = Object.keys(GREP), ant = n < 3 ? 1 : n < 5 ? 2 : 3, t = r.trekk(k.filter(x => !(x === "sunn" && ["vann", "eple", "brod"].includes(v[1]))), ant), slag = r.av(["plakat", "post", "video"]), fig = annonse(v, t, { slag, ...(t.includes("skjult") && { liten: r.av(["Gjelder bare i uke 9", "Gjelder ikke i helgen", "Kun ved kjøp av 6"]) }) }), svar = { t: t.map(x => `**${stor1(GREP[x][0])}:** ${GREP[x][1]}`).join("\n"), f: annonse(v, t, { slag, vis: true }) };
  if (ant === 1) { const fe = r.trekk(k.filter(x => x !== t[0] && !(slag === "post" && x === "glede")), 3); return { type: "valg", sp: "Hva er brukt i denne annonsen for å få deg til å kjøpe?", fig, svar: stor1(GREP[t[0]][0]), feil: fe.map(x => stor1(GREP[x][0])), hint: "Se på alt som er tegnet rundt varen.", losning: svar }; }
  const fe = r.trekk(k.filter(x => !t.includes(x) && !(slag === "post" && x === "glede")), 3); return { type: "flervalg", sp: "Hvilke grep er brukt i denne annonsen for å få deg til å kjøpe?", fig, riktige: t.map(x => stor1(GREP[x][0])), feil: fe.map(x => stor1(GREP[x][0])), hint: "Let ett og ett: merker, personer, figurer, ord og skrift.", losning: svar }; };
const rekK = kurvene(["reklame", "ikke reklame"], `
0 # En plakat med «Smak den nye isen!» # Noen vil selge deg is. # 123
0 # En video der en kjent person får betalt for å vise fram en drikke # Når noen får betalt, er det reklame. # 123
0 # Et spill der du samler godteposer fra ett bestemt merke # Spillet er laget for at du skal huske merket. # 2345
0 # Butikkens kundeavis med ukens tilbud # Avisen er laget for å selge varer. # 1234
0 # Et innlegg merket «annonse» # Ordet «annonse» forteller at det er reklame. # 123
0 # En gratis matpakke mot at du skriver noe hyggelig om den # Gratis ting i bytte mot omtale er også reklame. # 345
0 # Et lagnavn og en logo på drakten som et matfirma har betalt for # Å betale for å vise logoen er reklame. # 345
0 # En film om frokostblanding laget av fabrikken selv # Avsenderen vil selge varen. # 2345
1 # Ingredienslisten bak på pakken # Den er informasjon som loven krever. # 1234
1 # Kostrådene fra Helsedirektoratet # Myndighetene tjener ikke penger på at du kjøper en bestemt vare. # 1234
1 # Datoen på melkekartongen # Den er informasjon. # 123
1 # En skoleoppgave om hvordan melk blir til ost # Den skal lære deg noe. # 123
1 # En test der avisen kjøper ti yoghurter selv og sammenligner dem # Avisen har ikke fått betalt av noen av fabrikkene. # 345
1 # En venn som sier at hen liker plommer # Vennen får ikke noe igjen for det. # 1234
1 # Tabellen som viser sukker per 100 gram # Den er informasjon som loven krever. # 2345
1 # En oppskrift i en lærebok # Boka vil lære deg å lage maten. # 1234
`, { sp: "Er dette reklame? Sorter.", en: t => `Er dette reklame?\n\n«${t}»`, alle: (k, i) => i ? "Velg alt som **ikke** er reklame." : "Velg alt som er **reklame**.", hint: "Spør: Hvem står bak, og vil de selge meg noe?" });
const rekI = kurvene(["kan sjekkes", "er bare skryt"], `
0 # Inneholder 12 g sukker per 100 g # Du kan lese tallet i tabellen bak på pakken. # 1234
0 # Laget av 60 prosent havre # Det står i ingredienslisten. # 1234
0 # Vekt: 400 gram # Du kan veie den. # 123
0 # Best før 12.03.2027 # Datoen står på pakken. # 123
0 # Uten nøtter # Det kan kontrolleres, og det er viktig for den som er allergisk. # 2345
0 # Har Nøkkelhullet # Merket har krav som kan sjekkes. # 2345
0 # Koster 24,90 kroner # Prisen kan sjekkes. # 123
0 # Eplene er dyrket i Norge # Opprinnelsen kan sjekkes. # 345
1 # Verdens beste kjeks! # Hvem har målt det? Det er en mening. # 123
1 # Smaken av ekte sommer # En sommer kan ikke måles i en kjeks. # 1234
1 # Alle elsker den! # Ingen har spurt alle. # 123
1 # Naturlig god # «Naturlig» har ikke noe tall bak seg her. # 2345
1 # Gir deg en magisk morgen # Det kan ikke måles. # 1234
1 # Nå enda bedre! # Bedre enn hva? # 2345
1 # Drikken for vinnere # Ingen vinner av å drikke den. # 1234
1 # Full av glede # Glede er ikke en ingrediens. # 345
`, { sp: "Hva kan sjekkes, og hva er bare skryt? Sorter.", en: t => `Dette står på en pakke:\n\n«${t}»\n\nHva slags påstand er det?`, alle: (k, i) => i ? "Velg alt som er **bare skryt**." : "Velg alt som **kan sjekkes**.", hint: "Kan du måle det, telle det eller lese det et annet sted?" });
const rekB = begreper(`
reklame # noe som er laget for å få deg til å kjøpe # 123
avsender # den som står bak en melding # 1234
produktinformasjon # fakta om varen, som ingredienser og vekt # 1234
slagord # kort setning som er lett å huske # 123
målgruppe # de som reklamen er laget for # 2345
annonse # reklame i avis eller på nett # 123
skjult reklame # reklame som ikke sier at den er reklame # 2345
påvirke # få noen til å tenke eller gjøre noe # 1234
medier # kanaler som TV, aviser, spill og nett # 2345
kildekritisk # når du spør hvem som sier noe, og hvorfor # 345
logo # tegnet som et merke er kjent for # 123
`, "Spør deg selv: Hvem lager det, og hvem er det laget for?");
const rekQ = lesQ(`
12 # Hva er reklame laget for? # Å få deg til å kjøpe noe # Å fortelle alt om en vare, også det dårlige|Å lære deg å lese|Å hjelpe deg å spare mest mulig penger # Reklame viser fram det som er bra, og sier lite om det andre. # Hvem betaler for reklamen?
12 # Hvilket ord forteller at et innlegg er reklame? # Annonse # Anbefaling fra en god venn|Nyhet|Hei # Ordene «reklame» og «annonse» er tydelige. De skal synes med en gang. # Se øverst i innlegget. # r_ann
12 # Hvor finner du ut hvor mye sukker det er i en vare? # I tabellen på pakken # I slagordet på framsiden|På plakaten i butikken der varen er tegnet stor|På fargen # Bak på pakken står næringsinnholdet, blant annet «sukkerarter». # Er det foran eller bak på pakken?
12 # En annonse sier «Bare i dag!». Hva vil den at du skal gjøre? # Skynde deg # Vente til i morgen og tenke|Sammenligne prisen med tre andre butikker|Drikke vann # Når du har dårlig tid, tenker du mindre. Ta en pause først. # Hvordan føles det når tiden er i ferd med å gå ut? # r_plakat:hast
123 # Hvem er avsenderen av en reklame for frokostblanding? # Fabrikken som selger den # Kornet|Den som ser på reklamen hjemme i stua|Helsedirektoratet # Avsenderen er den som vil si deg noe. Fabrikken vil selge. # Hvem tjener på at du kjøper?
123 # En kjent idrettsutøver drikker en brus i en video. Hva vet du sikkert? # At utøveren er med i videoen # At brusen gjorde utøveren god|At brusen er sunn|At utøveren drikker den brusen hver dag i året # Utøveren har kanskje fått betalt. Trening gjorde hen god, ikke brusen. # Hva kan du se, og hva er bare noe du får lyst til å tro?
123 # Hvorfor står det ofte en morsom figur på esker med mat for barn? # For at barn skal legge merke til dem # For at figuren smaker godt|Fordi loven sier at alle esker må ha en figur|For å vise hvor maten er laget # Figuren får deg til å kjenne igjen varen, men sier ikke noe om hva som er inni. # Hvem liker figuren best? # r_plakat:figur
123 # Hva betyr det at noe er «skjult reklame»? # At det ikke står at det er reklame # At reklamen er skrevet med usynlig blekk|At plakaten henger bak en dør|At varen er tom # Skjult reklame er forbudt. Når noen får betalt eller gratis varer, skal det stå tydelig. # Hva er det som er skjult for deg?
234 # Fra 25. oktober 2025 er det forbudt i Norge å rette reklame for usunn mat mot … # alle under 18 år # bare barn i barnehagen|alle som er tørste|bare folk som er over 18 år og bor i byer # Forbudet gjelder blant annet godteri, brus, snacks og is, og også på nett og i spill. # Når blir du voksen etter loven?
234 # Kjeks koster 30 kroner. På plakaten står det «Kjøp 2, betal 1». Du skulle ha én pakke. Hva er lurt? # Tenke på om du trenger to # Alltid kjøpe to, for da tjener du 30 kroner|Kjøpe fire, for da er alle gratis|Aldri gå i butikken igjen # Trenger du bare én, betaler du like mye. Blir den andre brukt opp, er det et godt kjøp. Blir den kastet, er det svinn. # Hva skjer med pakke nummer to?
234 # To annonser for juice: Den ene viser en strand, den andre skriver «100 prosent appelsin, 9 g sukker per 100 ml». Hvilken gir mest informasjon? # Den med tall om innholdet # Den med stranda ~ En strand sier ikke noe om juicen.|Begge like mye|Den som har den største og fineste solnedgangen # Tall og ingredienser kan sjekkes. Et bilde av en strand lager bare en følelse. # Hvilken forteller hva du faktisk drikker?
234 # Hvor i butikken står ofte varer butikken vil at du skal se? # I øyehøyde og på endehyllene # Bak på lageret|Under kjøledisken der du må legge deg ned på gulvet|Ute på parkeringsplassen # Vi tar oftest det vi ser først. Se opp og ned også. # Hvor ser du når du går mellom hyllene? # r_but
234 # Sosiale medier viser deg masse sjokoladevideoer. Hvorfor kan det være? # Du har sett på lignende videoer før # Telefonen kan lukte at du er sulten|Alle i verden ser akkurat de samme videoene som deg|Sjokolade er det eneste som finnes på nett # Programmene viser mer av det du stopper ved. Slik kan reklame bli laget for akkurat deg. # Hva husker programmet om deg?
234 # Hva er forskjellen på et slagord og en ingrediensliste? # Lista er fakta, slagordet skal friste # Slagordet er fakta, lista er bare pynt|Ingen, begge er skrevet for å være morsomme å lese høyt|Slagordet må være på engelsk # Loven bestemmer hva som må stå i ingredienslisten. Slagordet finner reklamefolk på. # Hvilken av dem kan du sjekke?
345 # Er all reklame dårlig? # Nei, den kan også gi nyttig informasjon # Ja, alt som står i reklame, er løgn|Nei, all reklame er helt til å stole på|Ja, og derfor er all reklame forbudt i Norge # Du kan få vite om nye varer og priser. Men avsenderen vil selge, så sjekk det viktigste selv. # Kan en annonse for epler på tilbud være nyttig?
345 # Hvorfor er det strengere regler for reklame til barn? # Barn har vanskeligere for å gjennomskue den # Barn har mer penger enn voksne|Barn kan ikke se farger i reklamen like godt som voksne|Barn liker ikke mat # Barn har mindre erfaring med triksene. Derfor kan reklame heller ikke be barn mase på foreldrene. # Hvem har mest øvelse i å se hva noen vil?
345 # Du vil vite hvilken yoghurt som har minst sukker. Hvilken kilde er best? # Tabellen på hvert av begrene # Annonsen med flest hjerter|Den kjente personen som liker den ene|Fargen på lokket, for lyse lokk betyr alltid mindre sukker # Sammenlign «sukkerarter» per 100 g på begge. Da bruker du samme mål. # Hvor står tallene?
345 # En video viser en burger som er dobbelt så høy som den du får. Hva kan være grunnen? # Maten er pyntet for kameraet # Burgeren krymper alltid når du åpner posen|Kameraet lager mat|Den blir høyere når du betaler med kort # Matstylister legger hver ting pent og bruker lys. Sammenlign bildet med vekten på pakken. # Hvem har laget den maten du ser på bildet?
345 # Et innlegg sier: «Fikk denne sjokoladen gratis, og den er helt nydelig!» Det står ikke mer. Hva er problemet? # Det burde vært merket som reklame # Sjokolade kan ikke være gratis|Det er ulovlig å like sjokolade på nett|Ingenting, for gratis ting kan aldri være reklame # Gratis varer i bytte mot omtale er reklame, og da skal det stå tydelig. # Hva fikk hen igjen for å skrive det?
45 # To venner får helt ulik reklame i samme app. Hva er den mest sannsynlige forklaringen? # Appen bruker det de har gjort før # Reklame er alltid helt tilfeldig|Den ene telefonen er ødelagt|De bor i samme gate, og da må reklamen være ulik # Det du søker etter, ser på og liker, brukes til å velge reklame. Du kan endre noe av dette i innstillingene sammen med en voksen. # Hva vet appen om hver av dem?
45 # «Nå med 30 prosent mindre sukker!» Hva må du vite for å bruke tallet? # Mindre enn hva, og hvor mye er igjen # Hvilken farge pakken hadde før|Om prosent er et lett ord|Hvem som skrev teksten, og hvor hen gikk på skole # Går det fra 40 til 28 gram, er det fortsatt mye sukker. Se på tallet per 100 gram. # 30 prosent av hva?
45 # En fabrikk betaler forskere for å undersøke fabrikkens egen drikke. Hva er lurt å gjøre? # Se om andre har funnet det samme # Tro på alt, for forskere tar aldri feil|Ikke tro på noe av det, for forskere tar alltid feil|Kjøpe drikken og se hvem som vinner i løping # Resultatet kan være riktig, men den som betaler, har en grunn til å like svaret. Flere kilder gjør deg tryggere. # Hvem tjener på et bestemt svar?
45 # Klassen vil lage en ærlig reklame for skolens suppe. Hvilken tekst er best? # «Med fem norske grønnsaker. Smak!» # «Verdens beste suppe, det sier alle!»|«Spis suppa, ellers går du glipp av alt»|«Denne suppa gjør deg smartere på to minutter» # Den kan sjekkes og lokker likevel. De andre lover for mye eller skremmer. # Hvilken kan du bevise?
`);
const rekP = lesP(`
12 # Reklame er laget for å selge # Reklame er laget for å vise alle feil ved en vare
12 # Et slagord er lett å huske # Et slagord er en liste med ingredienser
12 # Du kan ta deg god tid før du kjøper # Du må kjøpe med en gang når det står «bare i dag»
123 # Ingredienslisten er informasjon # Ingredienslisten er pynt
123 # Innlegg på nett kan være reklame # Reklame finnes bare på TV
123 # En kjent person kan ha fått betalt # Kjente personer viser bare mat de lager selv
234 # Reklame skal være tydelig merket # Reklame får være hemmelig
234 # «Kjøp 2, betal 1» er bare nyttig hvis du bruker begge # «Kjøp 2, betal 1» er alltid et godt kjøp
234 # Reklame for brus rettet mot barn er forbudt fra oktober 2025 # Reklame for brus rettet mot barn er lov så lenge den er morsom
345 # Reklame kan også gi nyttig informasjon # Alt som står i reklame, er løgn
345 # Bilder i reklame kan være pyntet på # Maten i reklame ser alltid lik ut som den du får
345 # Gratis varer mot omtale er reklame # Gratis varer mot omtale er aldri reklame
45 # Det lønner seg å sjekke mer enn én kilde # Én annonse er nok for å vite sannheten
`);
const rekBu = trykkene("butikken", `
123 # Trykk der mange varer blir lagt fordi du ser rett på dem. # oye # Hvor ser du når du står rett? # Det i øyehøyde blir oftest lagt i kurven.
123 # Trykk på varene som er plassert i **barns** høyde. # barn # Hvem ser lavere enn de voksne? # Noen varer står der små barn ser dem lettest.
234 # Trykk der du ofte finner små varer mens du venter på å betale. # kasse # Hvor står du i kø? # Ved kassa har du tid til å se og liten tid til å tenke.
234 # Trykk der det ofte kan være billigere varer som du må bøye deg etter. # bunn # Se lavt i hylla. # Se både opp og ned før du velger, og sammenlign prisen per kilo.
234 # Trykk på hylla i enden av rekka, der varer står for seg selv. # gavl # Den ligner ofte på et tilbud. # En endehylle er ikke alltid et tilbud. Sjekk prisen.
345 # Butikken lokker deg med farger og god lukt rett innenfor døra. Trykk der. # frukt # Hva er friskest og mest fargerikt? # Mange butikker har frukt og grønt først, og det gir et friskt inntrykk.
`, {}, ["oye", "bunn", "gavl", "barn", "kasse", "frukt"]);
const rekT = (n, r) => { const p = r.av([20, 25, 30, 35, 40]), v = r.av(["Kjeks", "Yoghurt", "Knekkebrød", "Juice", "Is", "Müsli"]), k = r.hel(0, 2);
  if (k === 0) return { type: "tall", sp: `**${v}: ${p} kr. Kjøp 2, betal for 1!**\n\nHvor mye koster **én** pakke når du bruker begge?`, svar: p / 2, enhet: "kr", hint: "Du betaler for én og får to.", losning: `${p} : 2 = **${tall(p / 2)} kr** per pakke. Men kaster du den ene, har du betalt ${p} kr for en pakke.` };
  if (k === 1) return { type: "tall", sp: `**${v}: 3 for ${p * 2} kr.** Én pakke koster vanligvis ${p} kr.\n\nHvor mye sparer du hvis du virkelig trenger tre?`, svar: p, enhet: "kr", hint: `Hva ville tre pakker kostet uten tilbudet?`, losning: `3 · ${p} = ${3 * p} kr. ${3 * p} − ${2 * p} = **${p} kr**.` };
  return { type: "tall", sp: `**${v}: 3 for ${p * 2} kr.** Én pakke koster ${p} kr.\n\nDu trenger bare **én**. Hvor mye **mer** betaler du hvis du likevel lar deg friste av tilbudet?`, svar: p, enhet: "kr", hint: "Sammenlign det du betaler med prisen for én.", losning: `${2 * p} − ${p} = **${p} kr** mer. Et tilbud er bare billig når du trenger varene.` }; };
const rekR = rekkene(`
123 # Du ser en fristende annonse. Hva er en lur rekkefølge? # Stopp og pust|Finn ut hvem som står bak|Let etter fakta|Sammenlign med en annen vare|Bestem deg # Hva gjør du før du begynner å undersøke?
234 # Slik blir en reklame til. Sett i rekkefølge. # Fabrikken vil selge mer|Noen bestemmer hvem reklamen er for|Noen finner på slagord og bilder|Annonsen vises på nett og i butikken|Kundene kjøper varen # Hva må avgjøres før noen kan tegne? # Når målgruppen er bestemt, velger de farger, figurer og ord som passer.
345 # Sett fra minst til mest å stole på når du vil vite hvor mye sukker det er i en saft. # Et slagord på en plakat|En venn som husker omtrent|Tabellen på pakken # Hvilken har et tall som er målt?
`);
femte({
  id: "mh5-reklame", kap: "Smarte valg", navn: "Reklame eller informasjon?", ikon: "📣", om: "Hvem står bak, hva vil de, og hva kan du sjekke selv?",
  forklar: () => [
    { t: "Kan du et slagord for mat utenat? De fleste kan det. Noen har jobbet hardt for at akkurat det skulle feste seg! **Reklame** er laget for å få deg til å **kjøpe**. Det gjelder på plakater, i spill, i videoer og på pakken.", f: annonse(REKLV[3], []) },
    { t: "Still to spørsmål hver gang: **Hvem står bak?** Og **hva vil de?** Den som står bak, heter **avsender**. En fabrikk vil selge. Helsedirektoratet gir råd og selger ikke mat. Et innlegg med ordet «annonse» eller «reklame» er betalt.", f: annonse(REKLV[0], ["kjent"], { slag: "post" }) },
    { t: "Reklamefolk har noen faste grep. Her er tre av dem: **hastverk**, en **figur** barn liker, og et ord som **høres sunt ut**. Ingen av dem sier noe om hva som er i eska.", f: annonse(REKLV[4], ["hast", "figur", "sunn"], { vis: true }) },
    { t: "**Produktinformasjon** er noe annet: ingredienser, vekt, dato og næringsinnhold. Loven bestemmer mye av hva som må stå der, og du kan sjekke det. Slagordet står foran. Fakta står oftest **bak**.", f: F.vare({ navn: "Morgenmoro", bilde: "havregryn", slag: "eske", farge: "#e0a020", vekt: "375 g", ingredienser: [["havregryn", 52], ["sukker", 21], "rismel", "salt"], allergener: ["havre"], naering: { energi: 1650, fett: 6, mettet: 1.1, karbo: 74, sukker: 22, fiber: 6, protein: 9, salt: 0.8 }, side: "bak", vis: "naering" }) },
    { t: "Butikken er også planlagt. Trykk på bildet, og se hvorfor varene står der de står. Neste gang du er i butikken: Se både øverst, nederst og i øyehøyde.", f: F.bilde("butikken", { utforsk: true }) },
    { t: "Barn og unge har ekstra vern. Fra **25. oktober 2025** er det forbudt i Norge å rette reklame for usunn mat, som godteri, brus og snacks, mot alle under 18 år. Reklame kan heller ikke be barn mase på foreldrene.", f: F.tabell([["Lov", "Ikke lov"], ["merket reklame", "skjult reklame"], ["informasjon om pris", "«Be mamma kjøpe!»"], ["annonse for epler", "brusreklame rettet mot barn"]]) },
    { t: "Lag din egen **ærlige** annonse for et eple eller en suppe. Bruk ett slagord og to fakta som kan sjekkes. Vis den til noen, og be dem finne ut hva som er skryt, og hva som er informasjon.", f: annonse(REKLV[6], [], { pris: 5 }) }
  ],
  oppgave: blanding(["gvIvspoqqP", "ggsfiIpohqqPu", "ggsfijqqPhuT", "ggsijqqqPuTRh", "ggijsqqqPTR"], { g: rekG, v: rekK.v, s: rekK.s, f: rekK.f, i: rekI.s, I: rekI.v, j: rekI.f, p: rekB.p, o: rekB.o, h: rekB.h, u: rekBu, T: rekT, R: rekR, q: spm(rekQ, "Spør: Hvem står bak, hva vil de, og kan det sjekkes?"), P: sanne(rekP, "Tenk på hva reklame er laget for.") })
});

/* ---------- Rester og matsvinn ---------- */
const SORT = [["bananskall", "mat", "Skallet er matavfall og kan bli gjødsel og biogass.", "123"], ["eggeskall", "mat", "Eggeskall er matavfall.", "1234"], ["fiskebein", "mat", "Bein og skinn fra fisk er matavfall.", "2345"], ["en skål med rester som har stått framme for lenge", "mat", "Den kan ikke spises, men den kan bli gjødsel og biogass.", "345"], ["potetskrell", "mat", "Skrell er matavfall.", "1234"], ["en tom, skylt melkekartong", "papir", "Drikkekartonger er mest papp og brettes sammen.", "1234"], ["en eske fra knekkebrød", "papir", "Esken er av papp.", "123"], ["en eggekartong av papp", "papir", "Den er av papp og kan bli til ny papp.", "2345"], ["et tomt, skylt yoghurtbeger", "plast", "Begeret er plastemballasje.", "1234"], ["posen rundt brødet, av plast", "plast", "Posen er plastemballasje.", "1234"], ["et tomt syltetøyglass", "glass", "Glass kan smeltes og bli nytt glass.", "123"], ["en skylt hermetikkboks", "glass", "Boksen er av metall og kan smeltes om.", "1234"], ["lokket av metall fra et glass", "glass", "Lokket er av metall.", "2345"], ["en utslitt oppvaskbørste", "rest", "Den er av plast, men den er ikke emballasje. Derfor er den restavfall.", "345"], ["et knust drikkeglass", "rest", "Drikkeglass smelter ved en annen temperatur enn flasker og syltetøyglass. Pakk det godt inn.", "45"], ["en skitten engangsklut", "rest", "Kluten kan ikke bli noe nytt.", "345"]];
const SKAP = { mat: "matavfall", papir: "papp og papir", plast: "plastemballasje", glass: "glass og metall", rest: "restavfall" };
const resSort = (n, r) => { const [t, k, h] = r.av(SORT.filter(x => x[3].includes(n))); return { type: "trykk", sp: `Hvor hører **${t}** hjemme? Trykk på riktig bøtte.`, bilde: "sorteringskjokken", svar: k, blant: Object.keys(SKAP), hint: "Hva er tingen laget av? Er den emballasje?", losning: { t: `${h} Det hører til **${SKAP[k]}**. Reglene kan være litt ulike i kommunene.`, f: F.bilde("sorteringskjokken", { navn: [k], lys: [k] }) } }; };
const resB = trykkene("rester", `
12 # Trykk på det som kan bli til bananbrød. # banan # Hvilken frukt blir brun og søt? # Brune bananer er søte og myke, akkurat det bakverket trenger.
12 # Trykk på det som blir godt i stekepanna. # potet # Hva er kokt fra før? # Kokte poteter blir sprø i panna, og kan bli pytt i panne eller omelett.
12 # Trykk på det som er slapt, men fint i ei suppe. # gront # Hva er slapt fordi det har mistet vann? # I suppa gjør det ingenting at gulrøttene er myke.
123 # Trykk på det som kan bli krutonger. # brod # Hva blir tørt etter noen dager? # Terninger av tørt brød blir sprø i ovnen eller i panna.
234 # Trykk på det som ikke må varmes opp, og som kan gå rett i en smoothie. # banan # Hva er søtt fra før? # Moden banan gir både søtsmak og tykk konsistens.
345 # Du vil gjøre en suppe mettere uten å handle. Trykk på det som gir mest stivelse og er kokt fra før. # potet # Hva er kokt, hvitt og fullt av stivelse? # Kokte poteter har mye stivelse. Mos dem i suppa, så blir den også tykkere.
`, {}, ["brod", "potet", "banan", "gront"]);
const resM = trykkene("matsvinn", `
12 # Trykk der det kastes **mest** mat som kunne vært spist. # hjemme # Se etter den største haugen. # Hjemme kaster vi omtrent 35 kg hver i året (tall fra 2024). Derfor kan vi gjøre mye selv.
123 # Trykk der poteter kan bli sortert bort fordi de er skjeve, før de forlater jordet. # gaard # Hvor vokser potetene? # Skjeve grønnsaker smaker like godt. Noen selges nå billigere i stedet for å kastes.
234 # Trykk der yoghurt med kort dato ofte settes ned i pris. # butikk # Hvor kjøper du yoghurten? # Da får noen en billig vare, og maten blir spist.
234 # Trykk der store mengder deig kan bli til overs når maskinene stilles om. # industri # Hvor lages mange tusen brød hver dag? # I fabrikker kan rester av deig bli dyrefôr eller brukes igjen.
`, {}, ["gaard", "industri", "butikk", "hjemme"]);
const resK = kurvene(["suppe eller gryte", "omelett eller stekepanne", "smoothie eller bakst"], `
0 # slappe gulrøtter # I suppa gjør det ingenting at de er myke. # 123
0 # purre=den seige, grønne delen av purren # Den gir mye smak når den får koke litt. # 2345
0 # brokkoli=brokkolistilken # Skrell den, og kok den myk sammen med resten. # 2345
0 # tomat=myke tomater # Myke tomater koker fort ut til saus. # 1234
0 # en halv boks linser # Linser er kokt fra før og gjør suppa mettende. # 345
0 # litt tomatsaus fra i går # Sausen gir smak til hele gryta. # 234
1 # kokte poteter du vil ha sprø # De er ferdig kokt og blir sprø i panna. # 123
1 # kald, kokt ris # Kald ris klistrer mindre og egner seg godt til steking. # 1234
1 # skinkebiter du vil ha sprø # De gir smak og salt, så smak før du salter. # 123
1 # to egg med «best før» i går # Knekk dem i en kopp, lukt, og stek dem godt. # 234
1 # kald, kokt pasta du vil ha sprø # Pasta kan stekes med egg og grønnsaker. # 2345
1 # revet ost som må brukes # Osten smelter over eggene. # 345
2 # brune bananer # Brune bananer er søtest. # 123
2 # jordbaer=myke jordbær uten mugg # De er for myke til å se pene ut, men smaker godt. # 1234
2 # yoghurt=en slant bæryoghurt # Den gjør smoothien kremet. # 1234
2 # eple=et eple med en brun flekk # Skjær bort flekken og riv resten i deigen. # 2345
2 # sur melk # Syren i melka får natron til å boble i vafler og scones. Lukt først. # 45
2 # rosiner i bunnen av posen # De gjør baksten søt og saftig. # 345
`, { vis: bit, sp: "Hva passer restene best til? Sorter.", en: t => `Du har **${t}**. Hva passer det best til?`, alle: k => `Velg alt som passer best til **${k}**.`, hint: "Skal det kokes mykt, stekes sprøtt eller være søtt?" });
const resT = kurvene(["kan spises", "må kastes"], `
0 # Lasagne fra i går, kjølt ned samme kveld # Den er innenfor 2–4 dager. Varm den til den er rykende varm. # 123
0 # Tørt brød uten mugg # Tørt er ikke farlig. # 123
0 # En gulrot som bøyer seg # Den har bare mistet vann. # 123
0 # Suppe som ble frosset for en måned siden # Bakterier vokser ikke ved −18 grader. # 2345
0 # Kokte poteter fra kjøleskapet, to dager gamle # Stek dem godt i panna. # 1234
0 # En banan med mange brune flekker # Flekkene viser at den er søt. # 123
0 # Kokt ris som ble kjølt raskt ned i går # Varm den til den er rykende varm. # 2345
1 # Ris som sto i kjelen på benken hele natta # Noen bakterier lager gift i lunken ris, og den tåler ny koking. # 2345
1 # Kyllingsalat fra buffeten etter fire timer i sola # Bakteriene har hatt varme og god tid. # 1234
1 # Rester fra middagen for en uke siden # Rester holder vanligvis 2–4 dager. # 1234
1 # En gryterett som er varmet opp og satt inn igjen tre ganger # Hver runde gir bakteriene ny tid i varmen. Varm bare det du skal spise. # 345
1 # Bær med lodden mugg # Mugg sprer seg fort i bløt mat. # 123
1 # En halvspist tallerken grøt fra i går morges # Den har stått varmt lenge, og det har vært skje og munn i den. # 234
1 # Fiskesuppe som ble glemt i bilen til dagen etter # Fisk og melk er lett bedervelig. # 1234
`, { sp: "Kan restene spises? Sorter.", en: t => `Kan dette spises?\n\n**${t}**`, alle: k => `Velg alt som **${k}**.`, hint: "Hvor lenge har det vært varmt, og hvor lenge har det stått kaldt?" });
const resBe = begreper(`
rester # mat som er til overs etter et måltid # 123
matsvinn # mat som kunne vært spist, men som kastes # 123
matavfall # alt fra maten som kastes, også skall og bein # 1234
krutonger # sprø terninger av gammelt brød # 1234
pytt i panne # poteter, løk og rester stekt i terninger # 1234
arme riddere # tørt brød dyppet i egg og melk og stekt # 1234
kraft # vann med smak fra bein og grønnsaker # 2345
handleliste # oversikt over det du mangler # 123
forbruk # det vi kjøper og bruker opp # 2345
svinndagbok # notater om hva som kastes, og hvorfor # 345
biogass # drivstoff som kan lages av matavfall # 2345
`, "Tenk på hva som skjer med maten i hvert tilfelle.");
const resQ = lesQ(`
12 # Hva er matsvinn? # Mat som kunne vært spist, men kastes # Skall og bein som ingen kan spise ~ Det er matavfall, men ikke svinn.|Mat som er spist opp|Mat som er kjøpt på tilbud og lagt i fryseren # Et eggeskall er ikke svinn. En halv lasagne i søpla er svinn. # Kunne noen ha spist det?
12 # Hva skal du gjøre med rester rett etter middagen? # Kjøle dem raskt ned # La dem stå framme til neste morgen|Dekke dem med et håndkle på benken|Sette dem i sola på vinduskarmen så de holder seg varme # Rester bør ikke stå framme i mer enn omtrent to timer. # Hva liker ikke bakterier?
12 # Hva kan du lage av tørt brød? # Krutonger # Saft|Grønnsaksbuljong med mange slags urter|Is # Tørt brød suger til seg smak og blir sprøtt. Arme riddere er også godt. # Hva blir ekstra sprøtt i ovnen?
12 # Hva er lurt å gjøre **før** du går i butikken? # Se hva du har fra før # Bli skikkelig sulten|Tømme kjøleskapet i søpla så det blir god plass|Ta med tom telefon # Da kjøper du det du mangler, og ikke enda en pose gulrøtter. # Hvordan unngår du å kjøpe det samme to ganger?
123 # Hvor lenge holder rester vanligvis i kjøleskapet? # 2–4 dager # To uker|Akkurat til datoen på melka|Ti dager hvis boksen er blå # Skriv dato på boksen, så slipper du å gjette. # Er det timer, dager eller uker?
123 # Hvor varme skal restene bli når du varmer dem opp? # Rykende varme helt inn # Litt lunkne|Varme på toppen, men kalde og gode inne i midten|Akkurat som i badekaret # Rør underveis, også i mikrobølgeovnen, så midten blir like varm som kanten. Midten skal bli 75 grader. # Hva skjer med bakteriene i en kald midte?
123 # Hvorfor kjøles suppa ned fortere i flere små bokser? # Kulda når raskere inn til midten # Små bokser er laget av is|Suppa blir redd og trekker seg sammen|Store bokser varmer opp suppa igjen med sin egen varme # Jo tynnere lag, jo kortere vei for varmen ut. # Hvor er suppa varm lengst?
123 # Du er ikke sikker på hvor sulten du er. Hva gir minst svinn? # Ta litt, og forsyn deg igjen # Ta mye og kaste resten|La være å spise|Ta det du ser andre tar, og sett resten fram neste dag # Mat som blir igjen i fatet, kan spares. Mat på en brukt tallerken må ofte kastes. # Hvilken mat kan spares til i morgen?
234 # Hvorfor er brune bananer gode i bananbrød? # De er søte og myke # De er sure og faste|De har mistet all smak, så kaken smaker bare mel|De gjør kaken grønn # Når bananen modnes, blir stivelse til sukker. Da trenger du mindre sukker i røra. # Hva skjer med smaken når bananen modnes?
234 # Hva er best å gjøre med to bokser rester fra samme gryte når dere bare skal bruke én nå? # Varme bare den ene # Varme begge og sette den ene tilbake|Blande dem og la alt stå framme på benken til kvelden|Kaste begge # Varm bare det som skal spises. Mat som varmes og kjøles mange ganger, blir utrygg og tørr. # Hvor mange ganger bør mat varmes opp?
234 # Hvor på kjøkkenet er det lurt å samle mat som må brukes først? # På en egen hylle foran i kjøleskapet # Bak melka|Under vasken, sammen med oppvaskmiddelet og klutene|På toppen av komfyren # Lag en «Spis meg først»-boks. Da ser alle den når de åpner døra. # Hva ser du først når du åpner kjøleskapet?
234 # Hva kan skje med matavfall som sorteres riktig? # Det kan bli biogass og gjødsel # Det kan bli ny middag på en restaurant|Det blir til plastposer|Det blir liggende i bøtta for alltid # Bakterier bryter det ned i en stor tank. Gassen kan drive busser, og resten kan gi næring til jordet. # Hva kan bakterier lage av mat?
234 # Hvorfor er det enda bedre å spise maten enn å sortere den i riktig bøtte? # Da var arbeidet med å lage den ikke forgjeves # Fordi bøtta er for liten|Fordi matavfall ikke kan brukes til noen verdens ting|Fordi det er forbudt å kaste mat # Det trengs jord, vann, arbeid og energi for å lage mat. Biogass gir bare litt av det tilbake. # Hva er brukt for å lage maten?
345 # En svinndagbok viser: «Mandag brød, onsdag brød, fredag brød.» Hva er det lureste å prøve? # Fryse halve brødet i skiver # Slutte å spise frokost|Kjøpe to brød, så det er nok til å kaste|Kjøpe et annet merke, for det gamle er nok bare uheldig # Ta opp skiver etter hvert som dere trenger dem. Da rekker ikke brødet å bli tørt. # Hva er mønsteret, og hva stopper tida?
345 # Hvorfor må kokt ris kjøles raskt ned? # Bakterier i risen kan lage gift # Risen kan begynne å spire|Risen blir farget av kjelen|Ris som er varm, tar opp all lukten i kjøkkenet og blir sur # Noen bakterier overlever kokingen. Står risen lunken, kan de lage gift som ikke forsvinner ved ny oppvarming. # Hva kan overleve koking?
345 # Oppskriften gir 6 porsjoner, og dere er 4. Hvilken plan er best? # Fryse to porsjoner med dato på # Spise til gryta er tom, selv om alle er mette|Sette gryta på trappa i to uker|Kaste to porsjoner, for det er uansett for lite til en middag # Da har dere en ferdig middag en travel dag. Skriv innhold og dato på boksen. # Hvem kan ha glede av de to porsjonene senere?
345 # «3 for 2» på salat. Dere bruker ett salathode i uka. Hva bør dere tenke på? # Om dere rekker å spise tre # Hvilken farge salaten har|Om salaten kan ligge i tre måneder|Hvor mye penger dere vil tjene på å selge salat til naboen # Salat holder bare noen dager til en uke eller to. Blir to hoder kastet, var det ikke billig. # Hvor lenge holder salat?
345 # Hvilken endring kan gi minst svinn for en familie som ofte får gjester og travle dager? # Å planlegge én restemiddag i uka # Å kjøpe alt på mandag og aldri endre planen|Å kaste alt på søndag for å starte uka med et tomt kjøleskap|Å slutte å bruke fryseren # Når én dag er satt av til det som er igjen, blir det brukt. Planen tåler at noe endrer seg. # Hvilken dag får restene plass?
45 # Thea kaster 200 g i uka og Emil 2 kg i måneden. Hvem kaster mest? # Emil # Thea|Begge like mye|Det går ikke an å finne ut, for uker og måneder kan aldri sammenlignes # En måned har litt over fire uker. 4 · 200 g = 800 g, altså mindre enn 2 kg. # Gjør om til samme tidsrom.
45 # En klasse vil kaste mindre i kantina. Hva bør de gjøre **først**? # Måle hva som kastes nå # Lage en plakat og håpe at den virker|Fjerne alle tallerkenene slik at ingen kan forsyne seg|Bestemme hvem som har skylda # Når de veier før og etter, vet de om tiltaket virket. Da finner de også ut hva som kastes mest av. # Hvordan kan de vite om noe ble bedre?
45 # «Jeg kaster bare én brødskive om dagen, så det betyr ingenting.» Hva er et godt svar? # Over et år blir det mange brød # Riktig, for brød veier ingenting|Riktig, bare fabrikker kaster mat|Feil, for én brødskive er mer enn alt som kastes i alle landets butikker # 365 skiver er omtrent 20 brød. Små mengder blir store når de gjentas. # Hvor mange skiver blir det på et år?
45 # Hvorfor er det ikke lurt å spise mat som har stått for lenge, bare for å unngå svinn? # Trygghet går foran # Gammel mat er uten smak|Det finnes en lov mot rester|Maten har mistet all energi og metter deg ikke lenger # Den som blir syk, har ikke spart noe. Målet er å bruke maten mens den er trygg. # Hva er viktigst?
`);
const resP = lesP(`
12 # Tørt brød kan bli krutonger # Tørt brød må alltid kastes
12 # En handleliste kan gi mindre svinn # En handleliste gir mer søppel
12 # Rester bør settes kaldt etter middagen # Rester bør stå framme til neste dag
123 # Myke grønnsaker passer i suppe # Myke grønnsaker er giftige
123 # Vi kaster mest mat hjemme # Butikkene kaster mer mat enn det vi gjør hjemme
123 # Rester skal være rykende varme når de varmes opp # Rester er tryggest når de er litt lunkne
234 # Matavfall kan bli biogass # Matavfall kan bli til glass
234 # Skriv dato på bokser du fryser # Fryste bokser trenger ingen merking, for alle husker dem
234 # Varm bare det du skal spise # Varm alt hver gang, også det du setter tilbake
345 # Kokt ris bør kjøles raskt ned # Kokt ris kan stå i kjelen hele natta
345 # Å måle svinnet hjelper deg å se hva som bør endres # Å måle svinnet gjør at maten blir dårlig
345 # Et tilbud er bare billig når maten blir brukt # Tre for to er alltid billigst, også når to blir kastet
45 # Trygg mat er viktigere enn null svinn # Null svinn er viktigere enn trygg mat
`);
// Regning med svinn, mengder og penger
const resR = lista([
  { g: "12", f: (n, r) => { const d = r.hel(3, 7), g = r.av([50, 100, 200]); return { type: "tall", sp: `En klasse kaster **${g} g** mat hver dag. Hvor mange gram blir det på **${d} dager**?`, svar: d * g, enhet: "g", hint: "Hver dag kommer like mye til.", losning: `${d} · ${g} g = **${tall(d * g)} g**.` }; } },
  { g: "12", f: (n, r) => { const b = r.av([12, 16, 20]), k = r.hel(2, 5); return { type: "tall", sp: `Et brød har **${b} skiver**. **${k} skiver** ble tørre og kastet. Hvor mange ble spist?`, svar: b - k, enhet: "skiver", hint: "Ta bort dem som ble kastet.", losning: `${b} − ${k} = **${b - k} skiver**. De ${k} tørre kunne blitt arme riddere.` }; } },
  { g: "123", f: (n, r) => { const t = r.av([["mandag", 0], ["tirsdag", 1], ["onsdag", 2], ["torsdag", 3], ["fredag", 4]]), DG = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"], a = r.hel(2, 4), sv = DG[(t[1] + a) % 7]; return { type: "valg", sp: `Du setter rester i kjøleskapet på **${t[0]}**. De bør spises innen **${a} dager**. Hva er siste dag?`, svar: stor1(sv), feil: r.trekk(DG.filter(x => x !== sv), 3).map(stor1), hint: `Dagen etter ${t[0]} er dag 1.`, losning: `Dag 1 er ${DG[(t[1] + 1) % 7]}, og dag ${a} er **${sv}**.` }; } },
  { g: "234", f: (n, r) => { const [p, s] = r.av([[32, 16], [48, 16], [36, 12], [40, 20], [45, 15], [60, 20], [30, 15]]), k = r.hel(3, 6), e = p / s; return { type: "tall", sp: `Et brød koster **${p} kr** og har **${s} skiver**. **${k} skiver** blir kastet. Hvor mange kroner er kastet?`, svar: k * e, enhet: "kr", hint: "Finn først hva én skive koster.", losning: `${p} : ${s} = ${e} kr per skive. ${k} · ${e} = **${k * e} kr**.` }; } },
  { g: "234", f: (n, r) => { const p = r.hel(2, 5), m = r.av([300, 400, 500, 600]); return { type: "tall", sp: `Det er **${m * p / 1000 >= 1 ? tall(m * p / 1000) + " kg" : m * p + " g"}** gryterett igjen. Én porsjon er **${m} g**. Hvor mange porsjoner kan fryses?`, svar: p, enhet: "porsjoner", hint: "1 kg er 1000 g.", losning: `${tall(m * p)} g : ${m} g = **${p} porsjoner**.` }; } },
  { g: "345", f: (n, r) => { const p = r.hel(3, 8); return { type: "tall", sp: `Hver person i Norge kastet omtrent **35 kg** mat hjemme i 2024. Hvor mange kilo blir det for **${p} personer**?`, svar: 35 * p, enhet: "kg", hint: "Regn 30 ganger og 5 ganger hver for seg.", losning: `${p} · 35 kg = ${p * 30} + ${p * 5} = **${35 * p} kg**. Tallet er et gjennomsnitt, så noen kaster mye mindre.` }; } },
  { g: "345", f: (n, r) => { const f = r.av([20, 30, 40, 50, 60]) * 100, a = r.av([1500, 1800, 1200, 1000, 800]), e = f - a; return { type: "tall", sp: `En skolekantine kastet **${tall(f / 1000)} kg** mat i uke 1. Så satte de fram mindre fat. I uke 2 kastet de **${tall(e / 1000)} kg**. Hvor mye mindre kastet de?`, svar: a / 1000, enhet: "kg", hint: "Finn forskjellen mellom ukene.", losning: `${tall(f / 1000)} − ${tall(e / 1000)} = **${tall(a / 1000)} kg** mindre.` }; } },
  { g: "45", f: (n, r) => { const u = r.av([200, 250, 300, 400, 500]); return { type: "tall", sp: `Du kaster **${u} g** mat i uka. Hvor mange **kilo** blir det på et år med 52 uker?`, svar: u * 52 / 1000, enhet: "kg", hint: "Finn antall gram først. Del så på 1000.", losning: `52 · ${u} g = ${tall(u * 52)} g = **${tall(u * 52 / 1000)} kg**.` }; } }
]);
const DAGK = ["ma", "ti", "on", "to", "fr"];
const resD = (n, r) => { const ting = r.trekk(["brød", "salat", "melk", "poteter", "frukt", "ris", "yoghurt"], n < 3 ? 3 : 4), v = r.trekk([1, 2, 3, 4, 5, 6, 7, 8], ting.length).map(x => x * 50), i = v.indexOf(Math.max(...v)), sum = v.reduce((a, b) => a + b, 0), fig = F.soyler(ting.map((t, j) => [t, v[j]]), { over: true, enhet: "gram kastet på en uke" });
  const TIPS = { brød: "Fryse brødet i skiver", salat: "Kjøpe mindre salat, og heller oftere", melk: "Kjøpe en mindre kartong", poteter: "Koke færre poteter", frukt: "Lage smoothie av den myke frukten", ris: "Måle risen før den kokes", yoghurt: "Sette yoghurten fremst i kjøleskapet" };
  if (n < 3 || r.sjanse(.35)) return { type: "tall", sp: "Svinndagboka viser det som ble kastet på en uke. Hvor mange gram ble kastet i alt?", fig, svar: sum, enhet: "g", hint: "Legg sammen alle søylene.", losning: `${v.join(" + ")} = **${tall(sum)} g**.` };
  return { type: "valg", sp: "Svinndagboka viser det som ble kastet på en uke. Hvilket tiltak kan hjelpe **mest** her?", fig, svar: TIPS[ting[i]], feil: ting.filter((_, j) => j !== i).map(t => TIPS[t]), hint: "Finn den høyeste søylen først.", losning: `Det ble kastet mest **${ting[i]}** (${v[i]} g). Begynn der, for der er det mest å hente.` }; };
const resRe = rekkene(`
123 # Hva gjør du med suppa som er til overs? # Del den i små bokser|Sett boksene i kjøleskapet|Varm den til den er rykende varm neste dag|Spis # Hva må skje før den kan bli kald fort?
123 # Slik lager du krutonger. # Skjær tørt brød i terninger|Vend terningene i litt olje|Stek dem i ovnen til de er gylne|La dem bli kalde og sprø|Strø dem over suppa # Hva må du gjøre med brødet først?
234 # Klassen vil kaste mindre mat. Sett planen i rekkefølge. # Vei det som kastes i en uke|Finn ut hva det kastes mest av|Velg ett tiltak og prøv det|Vei på nytt neste uke|Sammenlign tallene # Hva må dere vite før dere velger tiltak?
234 # Hva er best å gjøre med mat? Begynn med det beste. # Kjøpe passe mye|Spise det som er til overs|La andre få det du ikke rekker å spise|Sortere det som matavfall|Kaste det i restavfallet # Hva gir minst svinn helt fra starten?
345 # Hva bør brukes først? Begynn med det som haster mest. # Åpnet kjøttdeig med siste forbruksdag i dag|Kokt pasta fra i går|En pose gulrøtter|Tørre linser # Hva holder kortest, og hva kan ligge i månedsvis?
`);
femte({
  id: "mh5-rester", kap: "Smarte valg", navn: "Bruk opp restene", ikon: "♻️", om: "Kunsten å lage noe godt av det som er igjen, og å se hva som kastes og hvorfor.",
  forklar: () => [
    { t: "Åpne kjøleskapet i tankene: en halv løk, to kokte poteter og litt ost. Ingenting å spise? Jo, det er en **omelett** som venter på deg! Mange kjente retter er funnet opp for å bruke rester. Trykk på rutene og se hva de kan bli.", f: F.bilde("rester", { utforsk: true }) },
    { t: "Mat som kunne vært spist, men som kastes, heter **matsvinn**. I 2024 kastet hver av oss i Norge omtrent **35 kg** hjemme. Det er rundt 100 gram om dagen, som en liten gulrot. Mest kastes av middagsrester, frukt og grønt, og brød.", f: F.bilde("matsvinn", { navn: true }) },
    { t: "Rester må behandles **trygt**. Sett dem kaldt innen to timer, i små bokser så kulda når inn. De holder **2–4 dager** i kjøleskapet. Resten kan fryses. Varm bare det du skal spise, til det er rykende varmt helt inn.", f: F.flyt(["små bokser", "kaldt innen 2 timer", "spis innen 2–4 dager", "varm til 75 °C"]) },
    { t: "Vil du kaste mindre, må du vite **hva** du kaster. Skriv det ned i en uke: hva, hvor mye og hvorfor. Det heter en **svinndagbok**. Se på søylene. Her er det brødet som bør få hjelp først.", f: F.soyler([["brød", 350], ["salat", 150], ["frukt", 200], ["melk", 100]], { over: true, enhet: "gram kastet på en uke" }) },
    { t: "Skall og bein kan ingen spise. De er **matavfall** og kan bli biogass og gjødsel når de sorteres riktig. Men det er enda bedre å spise maten. Det er brukt jord, vann og arbeid for å lage den.", f: F.bilde("sorteringskjokken", { navn: true }) },
    { t: "**Stekt ris** er en klassisk måte å bruke rester på i mange land i Asia. Kald ris fra dagen før klistrer mindre, og derfor blir den bedre enn nykokt. Lag den sammen med en voksen, og bruk grønnsakene du har.", f: F.oppskrift({ tittel: "Stekt ris med rester", porsjoner: 4, tid: "20 min", voksen: "ved stekepanna", bilde: F.rett("stektris", { b: 150, alt: "Stekt ris" }), ting: [[8, "dl", "kokt, kald ris (høyst et døgn gammel)"], [4, "dl", "grønnsaker i små biter"], [2, "dl", "rester av kylling, fisk, tofu eller bønner"], [2, "", "egg"], [1, "", "fedd hvitløk"], [2, "ss", "rapsolje"], [2, "ss", "soyasaus"]], utstyr: ["stor stekepanne", "stekespade", "skål", "kniv og skjærefjøl"], steg: ["Løsne risklumpene med en gaffel. Visp eggene i skåla.", "Fres grønnsakene og finhakket hvitløk i halvparten av olja i 3–4 minutter.", "Skyv grønnsakene til siden. Ha i resten av olja og de vispede eggene, og rør til de har stivnet.", "Ha i ris og rester. Stek på god varme og rør hele tiden til alt er rykende varmt.", "Smak til med soyasaus helt til slutt. Den er salt, så begynn med litt."], tips: "Soyasaus kan inneholde hvete. Velg en glutenfri type til den som har cøliaki. Bytt egg med mer tofu eller bønner ved eggallergi." }) }
  ],
  oppgave: blanding(["BBMktkSqqPRohD", "BMSktiqqPRRoxD", "BMSkiuqqPRDxph", "BSkiuqqqPRDDxp", "SiuqqqPRRDDxtp"], { B: resB, M: resM, S: resSort, k: resK.s, i: resK.f, t: resT.v, u: resT.s, p: resBe.p, o: resBe.o, h: resBe.h, x: resRe, R: resR, D: resD, q: spm(resQ, "Hva gir minst svinn og er trygt?"), P: sanne(resP, "Tenk på hva som er trygt, og hva som gir minst svinn.") })
});

/* ---------- Tørking og salting ---------- */
const torkH = delene("torkfisk", `
hjell # hjell # stativ av trestokker som fisken henger på # 1234
fisk # torsk # råvaren som tørkes, uten salt # 123
vind # vind # tar med seg vannet fra fisken # 1234
sol # sol # gir lys og litt varme om våren # 123
sjo # havet # her fanges fisken om vinteren # 12
`, { om: "bildet av fisketørking", jobb: "Hva på bildet er dette?" });
const torkS = delene("stabbur", `
stolper # stolper # løfter huset så mus ikke kommer inn # 1234
trapp # løs trapp # står et stykke fra veggen, så mus ikke kan hoppe over # 2345
korn # kornbinge # kasse for korn og mel # 2345
speke # spekemat # saltet og tørket kjøtt som henger # 1234
flatbrod # flatbrød # tynt, tørt brød som holdt i månedsvis # 1234
glugge # glugge # liten åpning som slipper inn frisk luft # 2345
`, { om: "stabburet", jobb: "Hvilken del av stabburet er dette?" });
const torkR = delene("samiskmat", `
stativ # tørkestativ # holder kjøttet høyt, så dyr ikke når opp # 1234
kjott # tørket reinkjøtt # kjøtt som henger ute i kald, tørr luft # 123
lavvo # lávvu # samisk telt der kjøtt også kan henge i røyken # 1234
royk # røyk # gir smak og holder insekter unna # 2345
luovvi # luovvi # plattform som holder mat og utstyr over snøen # 345
`, { om: "bildet", jobb: "Hva på bildet er dette?" });
const torkN = delene("njalla", `
bu # bua av tømmer # lite hus der maten ligger tørt og luftig # 1234
stamme # trestammen # løfter huset høyt over bakken # 1234
stige # stige # stokk med hakk som tas bort når man går # 2345
dyr # reven # vil ha maten, men kommer ikke opp # 123
`, { om: "njallaen", jobb: "Hvilken del er dette?" });
const torkK = kurvene(["tørket", "saltet", "holdt kald"], `
0 # tørrfisk # Torsken henger i vinden uten salt. # 1234
0 # flatbrod=flatbrød # Det stekes så tynt og tørt at det nesten ikke er vann igjen. # 123
0 # knekkebrod=knekkebrød # De er bakt til de er helt tørre. # 123
0 # rosiner # Rosiner er tørkede druer. # 123
0 # linser=tørre linser # Linsene har mistet nesten alt vannet og må kokes i vann. # 1234
0 # pasta=tørr pasta # Den tar opp vannet igjen når du koker den. # 234
0 # epleringer på snor # Skivene tørker i luft. # 1234
0 # havregryn=havregryn # Korn må være tørt for ikke å mugne. # 345
0 # timian=tørket timian # Tørkede urter smaker mer per skje, for vannet er borte. # 345
1 # salt sild i tønne # Silda lå i lag med salt. # 1234
1 # klippfisk # Fisken saltes godt. Så tørkes den også. # 1234
1 # spekeskinke=spekeskinke # Skinka ligger i salt før den henges opp. # 1234
1 # fenalår # Lammelåret saltes før det henges til tørk. # 2345
1 # pinnekjott # Lammeribbene saltes og tørkes, og må vannes ut før koking. # 345
2 # erter=frosne erter # Bakterier vokser ikke ved −18 grader. # 123
2 # melk=fersk melk # Melka holder bare noen dager, også i kulda. # 123
2 # torsk=fersk torsk på is # Isen gir deg et par dager ekstra. # 1234
2 # iskrem # Den må være frosset hele tiden. # 123
2 # fersk kjøttdeig # Den må stå i kjøleskapet og brukes fort. # 2345
`.replace("1 # pinnekjott #", "1 # !pinnekjott=pinnekjøtt #"), { vis: bit, sp: "Hvordan er maten tatt vare på? Sorter etter det som gjøres først.", en: t => `Hva gjøres **først** for å ta vare på **${t}**?`, alle: (k, i) => ["Velg alt som er **tørket uten å saltes først**.", "Velg alt som er **saltet**.", "Velg alt som må **holdes kaldt** for ikke å bli dårlig."][i], hint: "Tenk på hvordan maten føles: helt tørr, veldig salt eller kald og fuktig?" });
const torkV = kurvene(["hjelper maten å holde seg", "gjør at den blir fortere dårlig"], `
0 # Tørr vind som blåser rundt fisken # Vinden tar med seg vannet. # 1234
0 # Tynne skiver # Vannet har kort vei ut. # 1234
0 # Et godt lag salt på alle sider # Saltet trekker ut vann og hindrer bakterier. # 1234
0 # Kald luft ute, litt over null grader # Kulda bremser bakteriene mens fisken tørker. # 2345
0 # Et lite hus på stolper # Luft slipper under, og mus slipper ikke inn. # 123
0 # Flatbrød stablet på et tørt sted # Uten fuktighet mugner det ikke. # 1234
0 # Luft mellom hver bit på snora # Da tørker alle sidene. # 2345
0 # En tett boks til de ferdige, helt tørre epleringene # De suger ellers til seg fuktighet fra lufta. # 345
1 # Regn i mange dager mens fisken henger # Fisken blir våt igjen. # 1234
1 # Varm og fuktig luft # Det er nettopp slik bakterier og mugg liker det. # 1234
1 # Fluer som får sitte på kjøttet # Fluer kan legge egg og bære bakterier. # 123
1 # Tykke stykker som ikke er tørre innerst # Bakterier kan vokse der vannet er igjen. # 2345
1 # Epleskiver som ligger tett oppå hverandre # Fuktigheten slipper ikke ut mellom dem. # 1234
1 # Et lokk på glasset før eplene er helt tørre # Vannet blir fanget, og det kan komme mugg. # 345
1 # Et sted med lekk tak # Tørr mat suger til seg vann. # 123
1 # Altfor lite salt på et stort stykke kjøtt # Da kan bakterier vokse innerst før saltet når dit. # 345
`, { sp: "Maten skal tørke eller lagres. Hva hjelper, og hva ødelegger? Sorter.", en: t => `Maten skal tørke eller lagres. Hva gjør dette?\n\n**${t}**`, alle: (k, i) => i ? "Velg alt som gjør at maten blir **fortere dårlig**." : "Velg alt som **hjelper** maten å holde seg.", hint: "Bakterier og mugg trenger vann. Blir maten tørrere eller våtere?" });
const torkB = begreper(`
konservere # behandle mat så den holder lenge # 123
tørrfisk # torsk som er tørket i vind uten salt # 1234
klippfisk # fisk som er saltet og så tørket # 1234
hjell # stativ der fisken henger til tørk # 1234
spekemat # saltet og tørket kjøtt som spises uten koking # 123
fenalår # saltet og tørket lammelår # 2345
stabbur # gammelt forrådshus på stolper # 123
njalla # samisk forrådshus høyt på en stamme # 1234
flatbrød # tynt og sprøtt brød uten gjær # 123
vanne ut # legge salt eller tørr mat i kaldt vann # 2345
flekke # dele fisken og brette den flat # 2345
råvare # maten slik den er før den behandles # 1234
forråd # lager av mat som skal vare lenge # 2345
`, "Se etter om det er en matvare, et sted eller noe man gjør.");
const TVANN = [["fersk torsk", 82], ["klippfisk", 35], ["tørrfisk", 20], ["rosiner", 16], ["flatbrød", 15], ["gulrot", 93], ["agurk", 93], ["tørket reinkjøtt", 42]];
const torkD = (n, r) => { let l; do l = r.trekk(TVANN, n < 3 ? 3 : 4); while (new Set(l.map(x => x[1])).size < l.length); const fig = F.soyler(l.map(([a, b]) => [a.replace(" ", "\n"), b]), { over: true, enhet: "gram vann i 100 gram" }), s = [...l].sort((a, b) => a[1] - b[1]);
  if (r.sjanse(.45)) return { type: "valg", sp: "Hvilken av disse holder lengst i romtemperatur, når du bare ser på vannet?", fig, svar: stor1(s[0][0]), feil: s.slice(1).map(x => stor1(x[0])), hint: "Bakterier og mugg trenger vann. Finn den laveste søylen.", losning: `${stor1(s[0][0])} har minst vann, bare ${s[0][1]} g i 100 g. Da har bakteriene lite å leve av.` };
  const [a, b] = r.trekk(s, 2).sort((x, y) => y[1] - x[1]); return { type: "tall", sp: `Hvor mange gram **mer** vann er det i 100 g ${a[0]} enn i 100 g ${b[0]}?`, fig, svar: a[1] - b[1], enhet: "g", hint: "Les av de to søylene og trekk fra.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]} g**.` }; };
const torkT = lista([
  { g: "12", f: (n, r) => { const a = r.av([200, 300, 400, 500, 600]), b = a / 5; return { type: "tall", sp: `Epleskivene veier **${a} g** før de tørkes og **${b} g** etterpå. Hvor mye vann er borte?`, svar: a - b, enhet: "g", hint: "Det som mangler, er vann som har dampet bort.", losning: `${a} − ${b} = **${a - b} g** vann.` }; } },
  { g: "123", f: (n, r) => { const k = r.hel(2, 9); return { type: "tall", sp: `Fisk henges **to og to** over stokken. Det er plass til **${k * 10} par**. Hvor mange fisker blir det?`, fig: F.bilde("torkfisk"), svar: k * 20, enhet: "fisker", hint: "Et par er to.", losning: `${k * 10} · 2 = **${k * 20} fisker**.` }; } },
  { g: "234", f: (n, r) => { const k = r.hel(2, 9); return { type: "tall", sp: `Omtrent **5 kg** fersk fisk uten hode blir til **1 kg** tørrfisk. Hvor mye fersk fisk trengs til **${k} kg** tørrfisk?`, svar: 5 * k, enhet: "kg", hint: "Hver kilo tørrfisk trenger 5 kg fersk.", losning: `${k} · 5 kg = **${5 * k} kg**. Nesten alt som er borte, er vann.` }; } },
  { g: "234", f: (n, r) => { const m = r.hel(1, 3), u = r.av([8, 9, 10, 12, 14]), s = r.av(["februar", "mars"]), i = MND.indexOf(s), sv = MND[i + m + 1]; return { type: "valg", sp: `Fisken henges opp i begynnelsen av **${s}** og henger i **${["", "to", "tre", "fire"][m]} måneder**. Når tas den ned?`, svar: `I begynnelsen av ${sv}`, feil: MND.slice(2, 8).filter(x => x !== sv).slice(0, 3).map(x => `I begynnelsen av ${x}`), hint: `Tell én måned om gangen fra ${s}.`, losning: `${stor1(s)} og ${["", "to", "tre", "fire"][m]} måneder til er **${sv}**. Da blir det varmere, og fisken skal helst være tørr.` }; } },
  { g: "345", f: (n, r) => { const g = r.av([200, 300, 400, 500, 600]); return { type: "tall", sp: `I **100 g** fersk torsk er det **82 g** vann. Hvor mye vann er det i **${g} g**?`, svar: 82 * g / 100, enhet: "g", hint: `Hvor mange ganger går 100 opp i ${g}?`, losning: `${g / 100} · 82 g = **${82 * g / 100} g**.` }; } },
  { g: "345", f: (n, r) => { const a = r.av([2, 3, 4, 5, 6]), v = r.av([250, 300, 400, 500]); return { type: "tall", sp: `Klippfisk legges i **${a} ganger** så mye vann som den veier, regnet i liter og kilo. Hvor mange **liter** vann trenger du til **${v} g**?`, svar: a * v / 1000, enhet: "l", hint: "Gjør gram om til kilo først. 1 kg vann er 1 l.", losning: `${v} g = ${tall(v / 1000)} kg. ${a} · ${tall(v / 1000)} = **${tall(a * v / 1000)} l**.` }; } }
]);
const torkRe = rekkene(`
123 # Fra hav til tørrfisk: Sett stegene i rekkefølge. # Fange torsken|Ta ut innvollene|Henge fisken på hjell|La vinden tørke den i måneder|Ta den ned når den er lett og hard # Hva må gjøres før den kan henge?
1234 # Slik lages klippfisk. # Flekke fisken|Legge den i salt|Tørke den|Vanne den ut hjemme|Koke den til middag # Saltingen kommer før tørkingen.
234 # Slik tørker du epleringer. # Vaske eplene|Ta ut kjernehuset|Skjære tynne ringer|Tørke ringene i lun ovn|Avkjøle dem helt|Legge dem i en tett boks # Når kan lokket på? # Er de varme når lokket går på, blir dampen til vann i boksen.
234 # Fenalår: Hva skjer med lammelåret? # Låret gnis inn med salt|Det ligger i salt i omtrent ti dager|Det henges luftig og tørt i måneder|Det skjæres i tynne skiver # Saltet må få virke før det henges.
345 # Hvilken oppfinnelse kom først? Begynn med den eldste. # Tørke mat i sol og vind|Hermetikkbokser|Fryseboks hjemme # Hva kan du gjøre uten metall og strøm?
345 # Sett etter hvor mye vann det er i 100 g. Begynn med det som har **minst**. # Flatbrød|Tørrfisk|Klippfisk|Fersk torsk # Hva kjennes tørrest?
`);
const torkKon = trykkene("konservering", `
123 # Trykk på måten der vind og luft tar bort vannet. # torking # Se etter fisk som henger. # Tørking er en av de eldste måtene vi kjenner.
123 # Trykk på måten der hvite korn trekker vannet ut av kjøttet. # salting # Hva strøs over kjøttet? # Salt trekker vann ut og gjør det vanskelig for bakterier.
234 # Tørking fjerner én av tingene bakterier trenger. Trykk på den. # vann # Hva forsvinner når noe tørker? # Uten vann kan ikke bakterier vokse.
234 # Trykk på måten som trenger strøm i dag, men som kunne gjøres med snø og is før. # kulde # Hva stopper bakterier når det er −18 grader? # Frost stopper veksten, men dreper ikke alle bakteriene.
345 # Trykk på **to** måter som passer sammen når klippfisk lages. # torking|salting # Først den ene, så den andre. # Klippfisk saltes først og tørkes etterpå.
`, {}, ["vann", "varme", "mat", "tid", "torking", "salting", "kulde", "syrning", "koking", "royking"]);
FIG.k_fisk = () => F.bilde("torkfisk", { alt: "Fisk som henger på trestativer ved havet" });
FIG.k_klipp = () => F.bilde("klippfisk", { alt: "Tre ruter med arbeid på fisk, og et svaberg der fisk ligger utover" });
FIG.k_njalla = () => F.bilde("njalla", { alt: "Et lite hus høyt oppe på en stamme" });
FIG.k_stab = () => F.bilde("stabbur", { alt: "Et gammelt hus på stolper, åpnet så du ser innsiden" });
FIG.k_rein = () => F.bilde("samiskmat", { alt: "Kjøtt på et stativ i snøen ved siden av en lávvu" });
FIG.k_speke = () => F.bilde("salting", { alt: "En tønne, og kjøtt som henger fra taket" });
const torkQ = lesQ(`
12 # Hvorfor tørket folk mat før i tiden? # For at den skulle vare lenge # For at den skulle bli tyngre|For å slippe å spise den|For at den skulle bli blå og se fin ut til fest # Uten fryseboks måtte maten fra sommeren og høsten vare hele vinteren. # Hva manglet de i huset?
12 # Hva heter stativene som fisken henger på? # Hjell # Brygge|Garn|Et stort klesstativ for fiskere # Hjeller står mange steder i Lofoten, der lufta er kald og tørr mot slutten av vinteren. # Ordet begynner på hj-. # k_fisk
12 # Hva er forskjellen på tørrfisk og klippfisk? # Klippfisk er saltet # Klippfisk er klippet med saks|Tørrfisk er kokt i saltvann før den henges|Tørrfisk er laget av laks # Tørrfisk henger rett i vinden uten salt. Klippfisk saltes først. # Hvilken av dem kjennes salt?
12 # Hva skjer når du strør salt på agurkskiver? # Det kommer vann ut # De blir større|De blir søte|De tørker helt og kan ligge på benken i flere år # Prøv selv! Etter ti minutter ligger skivene i sin egen lake. Salt trekker vann ut av maten. # Hva ser du i skåla etterpå?
123 # Hva trenger bakterier og mugg for å vokse? # Vann # Mørke|Støy|Et kjøleskap med lys som virker # Tar vi bort vannet, stopper de. Det er hele hemmeligheten bak tørking. # Hva fjerner vi når vi tørker noe?
123 # Hvorfor henger tørrfisken ute på slutten av vinteren? # Lufta er kald og tørr # Da er det varmest i året|Da er det flest fluer|Da er det mørkt hele døgnet og fisken får sove # Er det for varmt, blir fisken dårlig før den er tørr. Er det for mye frost, sprenger isen den. # Hva liker bakterier og fluer ikke? # k_fisk
123 # Hva må du gjøre med klippfisk før du koker den? # Vanne den ut # Salte den mer|Fryse den i minst et år først|Henge den opp # Den er svært salt. I kaldt vann trekker saltet ut, og fisken tar opp vann igjen. # Hva ville den smakt uten? # k_klipp
123 # Hvorfor står stabburet på stolper? # Så mus ikke kommer inn # Så det kan flyte|Så barna kunne leke under det når det regnet|Så det ble lettere å flytte # Lufta slipper også under gulvet og holder maten tørr. # Hvem andre vil ha kornet? # k_stab
234 # Hvorfor er flatbrød laget så tynt og tørt? # Da kunne det ligge i månedsvis # Da ble det mer næring i melet|Da kunne det brukes som tallerken til suppa i stedet for treskåler|Da hevet det bedre # Flatbrød har bare omtrent 15 g vann i 100 g. Mange stekte et stort lager om gangen. # Hva skjer med et ferskt brød etter en uke?
234 # Hva er en njalla? # Et samisk forrådshus # En samisk suppe med rein|En kniv for tørket kjøtt|Et redskap som drar fisken opp i båten på vinteren # Den står høyt på en stamme, så rev og jerv ikke når maten. *Njálla* er nordsamisk. # Hva ser du på bildet? # k_njalla
234 # Hvordan blir reinkjøtt tørket mange steder i Sápmi i dag? # Ute i kald, tørr luft seint på vinteren # I varm sol midt på sommeren, når det er mest fluer i lufta|Nede i sjøen|I kjøleskapet med lokk på # Kjøttet henger på stativ eller under taket i en lávvu. Mange samer lager det fortsatt, og det brukes på tur og i suppe. # Når er lufta tørr og fluene borte? # k_rein
234 # Hvorfor saltes spekeskinke **før** den henges opp? # Saltet stopper bakterier mens den tørker # Saltet gjør skinka tung nok til å henge stille|Saltet lager skinke av fisk|Saltet gjør at den kan stekes # Tørkingen tar måneder. Uten salt ville kjøttet blitt dårlig på veien. # Hvor lang tid tar det å tørke noe så tykt? # k_speke
234 # Hvorfor er tørrfisk så lett å frakte langt? # Den veier lite og holder lenge # Den svømmer selv|Den er pakket i is|Den er bløt og kan brettes sammen til en liten ball # Tørrfisk har vært handelsvare siden vikingtida. Den tålte lange reiser uten kulde. # Hva har den mistet?
345 # Rosiner er søtere enn druer. Hvorfor? # Vannet er borte, og sukkeret er igjen # Det blir strødd sukker på dem i fabrikken|Sola lager sukker av skallet mens de ligger på bakken|Rosiner er en helt annen frukt # Det er like mye sukker i hver drue før og etter. Men rosinen er liten, så smaken blir sterk. # Hva forsvinner når druer tørker?
345 # Hvorfor er kald, tørr vind **bedre** enn varm, fuktig luft? # Den tar med seg vann og bremser bakterier # Den gjør fisken saltere uten at noen trenger å jobbe|Den gjør fisken varm|Den blåser bort lukten # Fuktig luft tar nesten ikke opp vann, og varme får bakteriene til å formere seg. # Hvordan tørker klær best?
345 # Hvorfor blir spekemat spist i tynne skiver og små mengder? # Den er svært salt # Den er for lett|Den er farlig å tygge|Den er full av vann og metter derfor nesten ikke noe # Fenalår har omtrent 8 g salt i 100 g. Vi trenger lite salt, så litt spekemat er nok til smak. # Hva er brukt for å konservere den?
345 # Du skal presentere tørrfisk for klassen. Hvilken setning forklarer **hvorfor** metoden virker? # Bakterier kan ikke vokse uten vann # Fisken henger på hjell i Lofoten|Folk har spist tørrfisk siden vikingtida, og den ble solgt til mange land|Fisken er torsk # De andre er også sanne, men de forteller hva, hvor og når. Ta gjerne med alle fire! # Hvilken inneholder en grunn?
345 # Hvorfor trenger vi ikke å tørke mat for å overleve vinteren lenger, og hvorfor gjør mange det likevel? # Vi har frysere, men liker smaken og tradisjonen # Loven sier at alle må tørke mat|Vi har ingen butikker, og tørket mat er derfor det eneste vi får tak i|Tørket mat er alltid billigst # Tørrfisk, spekemat og tørket reinkjøtt er fortsatt viktig mat, kultur og arbeid for mange. # Hva har vi i dag, og hva liker vi?
45 # Stabburet og njallaen løser samme problem. Hvilket? # Holde maten tørr og dyr unna # Holde maten varm gjennom vinteren uten å fyre|Gi folk et sted å sove|Lagre vann # Den ene står på stolper, den andre på én stamme. Begge har luft rundt og er vanskelige å klatre opp i. # Hva har de felles når du ser på dem?
45 # Noen tørker eplebåter som er 3 cm tykke. De blir mugne. Hva er den beste forklaringen? # Vannet innerst rakk ikke ut # Epler kan aldri tørkes|Eplene ble tørket for lenge og fikk for lite vann|Mugg liker bare tykke ting # Skjær 5 mm tynne ringer, så er veien ut kort. # Hvor er det fortsatt vått?
45 # Hvorfor bør ingen prøve å lage spekeskinke hjemme etter å ha lest en kort tekst? # Feil salt eller varme kan gi farlige bakterier # Det er forbudt å spise skinke|Det lukter så godt at naboene blir sinte|Man må ha en egen tønne fra vikingtida, og de er vanskelige å få tak i # Den som speker kjøtt, må ha kunnskap om salt, temperatur og luft. Epleringer og urter er trygt å starte med. # Hva kan skje innerst i et tykt stykke?
45 # Hva er **ikke** bevis for at tørrfisk har vært viktig for Norge? # At den smaker sterkt # At den ble solgt til mange land|At det finnes gamle papirer om handelen med den|At byer langs kysten vokste fram rundt fiskehandelen og båtene # Smak er en mening. Handel, dokumenter og byer er spor vi kan undersøke. # Hvilken av dem kan ikke undersøkes i et arkiv?
45 # En nettside sier: «Tørking dreper alle bakterier.» Hva er mest riktig? # Tørking stopper dem fra å vokse # Det er helt riktig|Tørking lager flere bakterier, og derfor smaker tørr mat sterkere|Bakterier finnes ikke i mat # Noen overlever uten å vokse. Når maten blir våt igjen, kan de starte på nytt. Derfor skal utvannet fisk stå kaldt. # Hva skjer når du legger tørr mat i vann?
`);
const torkP = lesP(`
12 # Tørrfisk er torsk tørket uten salt # Tørrfisk er laks kokt i salt
12 # Klippfisk er både saltet og tørket # Klippfisk er fisk som er klippet i biter
12 # Salt trekker vann ut av mat # Salt gjør mat våtere og bløtere inni
123 # Rosiner er tørkede druer # Rosiner er en slags bønner
123 # Bakterier trenger vann for å vokse # Bakterier vokser best i tørr mat
123 # Mange samer tørker reinkjøtt også i dag # Tørket reinkjøtt er noe som bare finnes på museum
234 # Klippfisk vannes ut før koking # Klippfisk skal saltes mer før koking
234 # Stolpene på stabburet holder mus ute # Stolpene på stabburet er til pynt
234 # Tynne skiver tørker fortere enn tykke # Tykke skiver tørker fortere enn tynne
345 # Tørr mat veier mindre enn før den ble tørket # Tørr mat veier det samme som før den ble tørket
345 # Kald vind er bedre enn varm og fuktig luft # Varm og fuktig luft tørker fisk best
345 # Tørking stopper bakterier, men dreper ikke alle # Tørking dreper alle bakterier for alltid
45 # Tørket mat må stå tørt for å holde seg # Tørket mat holder seg like godt i en fuktig kjeller
`);
femte({
  id: "mh5-torking", kap: "Mat fra før og mat fra verden", navn: "Tørking og salting", ikon: "🐟", om: "Gamle norske og samiske måter å ta vare på mat, og hvorfor de virker.",
  forklar: () => [
    { t: "Strø litt salt på noen agurkskiver, og vent i ti minutter. Hva ser du? Skivene ligger i vann! **Salt trekker vann ut av mat.** Det visste folk å bruke lenge før noen hadde fryseboks.", f: kol(F.mat("agurk", { b: 130, alt: "Agurk" }), F.mat("salt", { b: 130, alt: "Salt" })) },
    { t: "Bakterier og mugg trenger **vann** for å vokse. Tar vi bort vannet, holder maten lenge. Å behandle mat så den varer, heter å **konservere**. To av de eldste måtene er **tørking** og **salting**. Se hvor mye vann som blir borte når torsk tørkes.", f: F.soyler([["fersk\ntorsk", 82], ["klippfisk", 35], ["tørrfisk", 20]], { over: true, enhet: "gram vann i 100 gram" }) },
    { t: "**Tørrfisk** er torsk som henger ute på **hjell** i kald, tørr vind fra seinvinteren og utover våren. Den er ikke saltet. Den ble lett, hard og holdbar, og har vært solgt til andre land siden vikingtida. Trykk på bildet.", f: F.bilde("torkfisk", { utforsk: true }) },
    { t: "**Klippfisk** blir først *flekket*: delt og brettet flat. Så saltes den, og til slutt tørkes den. Før lå den utover svaberg ved sjøen. I dag tørkes den inne. Du må **vanne den ut** før du koker den, ellers blir den altfor salt.", f: F.bilde("klippfisk", { navn: true }) },
    { t: "Mange samer tørker **reinkjøtt** ute seint på vinteren, når lufta er kald og tørr. Det er god turmat og smaker godt i suppe. Kjøttet kan også henge i røyken i en *lávvu*. En *njálla* er et lite forrådshus høyt på en stamme. Begge ordene er nordsamiske.", f: F.bilde("samiskmat", { navn: true }) },
    { t: "På norske gårder lå maten på **stabburet**: korn, flatbrød og **spekemat**, som er kjøtt saltet og tørket i måneder. Råvarene kom når de var klare: korn og bær om høsten, og kjøtt da dyra ble slaktet før vinteren. Trykk på delene.", f: F.bilde("stabbur", { utforsk: true }) },
    { t: "Kjøtt og fisk krever mye kunnskap å tørke. **Epler** er lett å begynne med. Lag epleringer sammen med en voksen. Vei dem før og etter, så ser du hvor mye vann som har dampet bort. Vis dem fram i klassen, og fortell hvorfor de holder seg.", f: F.oppskrift({ tittel: "Epleringer", porsjoner: 4, tid: "4–6 timer", ovn: "70 °C varmluft", voksen: "ved kutting og ovnen", bilde: F.mat("eple", { b: 150, alt: "Eple" }), ting: [[4, "", "epler"], [1, "ss", "sitronsaft"], [2, "dl", "kaldt vann"], [0.5, "ts", "kanel, hvis du vil"]], utstyr: ["kniv og skjærefjøl", "bolle", "rist med bakepapir", "rent kjøkkenhåndkle", "vekt", "tett boks"], steg: ["Vask eplene. Ta ut kjernehuset, og skjær ringer som er omtrent 5 mm tykke.", "Bland sitronsaft og vann. Legg ringene i blandingen i fem minutter, så blir de mindre brune.", "Tørk ringene godt med håndkleet, og vei dem.", "Legg dem på rista uten at de ligger oppå hverandre. Dryss på kanel.", "Tørk dem på 70 °C med ovnsdøra litt på gløtt. En voksen setter en tresleiv i døra og passer på.", "Snu ringene etter halve tiden. De er ferdige når de er seige som lær og ikke gir saft når du klemmer.", "Avkjøl dem helt, vei dem på nytt, og legg dem i en tett boks."], tips: "Spis dem innen et par uker. Ser du dugg i boksen, var de ikke tørre nok. Da kan de tørkes litt til med en gang." }) }
  ],
  oppgave: blanding(["HHSNRkkbqqPTeo", "HSRNkukvpqqPTDeK", "HSRNkvuppqqqTDeKPo", "SRNkvuoqqqTDDeKPh", "SRkvuhoqqqTTDDeKP"], { H: lista([{ g: "12", f: torkH.t }, { g: "123", f: torkH.g }, { g: "123", f: torkH.s }]), S: lista([{ g: "1234", f: torkS.t }, { g: "2345", f: torkS.g }, { g: "2345", f: torkS.s }, { g: "2345", f: torkS.j }]), R: lista([{ g: "12", f: torkR.t }, { g: "12345", f: torkR.g }, { g: "2", f: torkR.s }]), N: lista([{ g: "12", f: torkN.t }, { g: "1234", f: torkN.g }]), k: torkK.s, b: torkB.p, p: torkB.p, o: torkB.o, h: torkB.h, u: torkK.f, v: torkV.s, e: torkRe, K: torkKon, T: torkT, D: torkD, q: spm(torkQ, "Tenk på hva bakterier trenger."), P: sanne(torkP, "Tenk på hva som skjer med vannet i maten.") })
});

/* ---------- Måltider fra ulike kulturer ---------- */
// [bilde, navn, hva det er, hvor det er vanlig, grad]
const RETT = [["injera", "injera", "surt og porete flatbrød av kornet teff", "Etiopia og Eritrea", "12345"], ["jollofris", "jollof", "ris kokt i én gryte med tomat, løk og chili", "Senegal, Ghana og Nigeria", "2345"], ["borsjtsj", "borsj", "suppe av rødbeter med rømme på toppen", "Ukraina", "2345"], ["pierogi", "pierogi", "kokte deigputer med fyll", "Polen", "2345"], ["sushi", "sushi", "syrlig ris med fisk, grønnsaker eller egg", "Japan", "123"], ["hummus", "hummus", "mos av kikerter, sesampasta og sitron", "Libanon, Syria og nabolandene", "1234"], ["bidos", "bidos", "suppe med reinkjøtt, potet og gulrot", "Sápmi", "12345"], ["farikal", "fårikål", "lammekjøtt og kål kokt med hel pepper", "Norge", "123"], ["taco", "taco", "tortilla av mais eller hvete med fyll", "Mexico", "123"], ["couscous", "couscous", "små, dampede korn av hvetegryn", "Marokko, Algerie og Tunisia", "2345"], ["dal", "dal", "krydret gryte av linser", "India, Pakistan og Nepal", "12345"], ["pizza", "pizza", "stekt brøddeig med tomat og ost", "Italia", "12"]];
const rettV = n => RETT.filter(x => x[4].includes(n)), rettF = x => F.rett(x[0], { b: 190, alt: "En rett på et bord" });
const verR = (n, r) => { const [x, ...f] = r.trekk(rettV(n), 4), los = `**${stor1(x[1])}** er ${x[2]}. Den er vanlig mange steder i ${x[3]}.`; const m = r.hel(0, n < 3 ? 1 : 2);
  if (m === 0) return { type: "valg", sp: "Hva heter retten?", fig: rettF(x), svar: stor1(x[1]), feil: f.map(y => stor1(y[1])), hint: `Den er ${x[2]}.`, losning: los };
  if (m === 1) return { type: "valg", sp: `**${stor1(x[1])}** er ${x[2]}. Hvor er retten særlig vanlig?`, fig: rettF(x), svar: x[3], feil: f.map(y => y[3]), hint: "Tenk på hva som dyrkes eller finnes der.", losning: los };
  return { type: "valg", sp: `Hva er **${x[1]}**?`, svar: stor1(x[2]), feil: f.map(y => stor1(y[2])), hint: `Retten er vanlig i ${x[3]}.`, losning: los }; };
const verPar = (n, r) => { const l = r.trekk(rettV(n), n < 3 ? 3 : 4), m = r.sjanse(.5); return { type: "par", sp: m ? "Hvor er rettene særlig vanlige? Koble sammen." : "Hva er i rettene? Koble sammen.", par: l.map(x => [{ f: F.rett(x[0], { b: 84, alt: x[1] }), t: x[1] }, m ? x[3] : x[2]]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x[1])}:** ${m ? x[3] : x[2]}.`).join("\n") }; };
const verK = kurvene(["hvete", "ris", "mais", "potet"], `
0 # chapati # Flatbrød av hvetemel og vann, stekt i tørr panne. # 1234
0 # couscous=couscous # Små korn av hvetegryn. # 12345
0 # nan # Mykt flatbrød av hvetemel, stekt i leirovn. # 1234
0 # pasta=pasta # Pasta lages av hvete. # 123
0 # nudler=hvetenudler # Navnet sier det. Andre nudler lages av ris. # 123
0 # !pizza=pizzabunn # Bunnen er av hvetemel. # 123
1 # !sushi=sushi # Risen kokes og blandes med litt eddik. # 123
1 # !jollofris=jollof # Risen kokes sammen med tomat og chili. # 2345
1 # risgrøt # Grøten kokes av ris og melk. # 123
1 # biryani # Ris med krydder og kjøtt eller grønnsaker, vanlig i Sør-Asia. # 345
1 # risnudler i pho # Pho er en suppe fra Vietnam. # 345
2 # ugali # Fast grøt av maismel, vanlig i Øst-Afrika. # 2345
2 # myke maistortillaer # Maisen kokes med kalk og males til deig. # 123
2 # tamales # Maisdeig som dampes i maisblad, vanlig i Mexico. # 345
2 # popkorn # Maiskorn der vannet inni sprenger skallet. # 12
2 # polenta # Maisgrøt som er vanlig nord i Italia. # 345
3 # !raspeballer=raspeballer # Revet potet formet til baller. # 1234
3 # !lefse=potetlefse # Deig av potet og mel, stekt på takke. # 123
3 # !potetmos=potetmos # Kokt potet, most med melk. # 12
3 # gnocchi # Små boller av potet, vanlige i Italia. # 345
`, { vis: bit, sp: "Hva er den viktigste råvaren? Sorter.", en: t => `Hva er **${t}** mest laget av?`, alle: k => `Velg alt som mest er laget av **${k}**.`, hint: "Hvete gir elastisk deig. Mais gir gul farge. Ris er hele korn eller tynne, lyse nudler." });
const verF = kurvene(["gjør at flere hører til", "gjør at noen faller utenfor"], `
0 # Å spørre om noen har allergi før dere planlegger # Da kan alle spise trygt. # 123
0 # Å holde av en plass til den som kommer sist # Da vet hen at noen venter. # 123
0 # Å sende fatet videre uten å bli bedt # Alle får mat, og ingen må rekke seg. # 123
0 # Å spørre: «Hva heter retten, og hvordan spiser man den?» # Nysgjerrige spørsmål gir en god samtale. # 1234
0 # Å fordele oppgaver så alle hjelper til # Vi blir kjent når vi jobber sammen. # 1234
0 # Å legge bort telefonene mens dere spiser # Da er det lettere å se og høre hverandre. # 2345
0 # Å vente til alle har fått mat # Slik begynner måltidet samtidig for alle. # 123
0 # Å lage én rett som alle kan spise # Da slipper noen å sitte med noe helt annet. # 2345
1 # Å si «æsj» om maten til noen andre # Ordene treffer den som har med maten. # 123
1 # Å snakke om en intern spøk som bare tre forstår # De andre blir sittende utenfor. # 2345
1 # Å le av at noen spiser med hendene # Mange spiser slik, og det er god bordskikk der. # 1234
1 # Å bestemme at bare vennene dine får plass ved bordet # Da må noen spise alene. # 123
1 # Å servere bare svinekjøtt når du vet at noen ikke spiser det # Da får ikke alle mat. # 1234
1 # Å himle med øynene når noen smaker forsiktig # Det gjør det vanskeligere å tørre. # 2345
1 # Å begynne å rydde mens noen fortsatt spiser # Den som bruker lengre tid, føler seg til bry. # 345
1 # Å kommentere hvor mye eller lite andre spiser # Det er ubehagelig, og bare den som spiser, kjenner om hen er mett. # 2345
`, { sp: "Hva skjer rundt bordet? Sorter.", en: t => `Rundt bordet skjer dette. Hva fører det til?\n\n**${t}**`, alle: k => `Velg alt som **${k}**.`, hint: "Hvordan ville du hatt det om det var deg?" });
const verB = trykkene("bordskikk", `
12 # Trykk på måten som er vanlig blant annet i Kina, Japan og Korea. # pinner # Se etter to tynne redskap. # Spisepinner brukes av mange i Øst-Asia. Bollen kan løftes opp mot munnen.
12 # Trykk på måten der mange spiser fra det samme fatet. # felles # Se etter flere hender. # I Etiopia og Eritrea deler mange en stor injera, og alle spiser fra sin side.
123 # Mange i India og i flere land i Afrika spiser slik. De vasker hendene først. Trykk. # hender # Hva brukes i stedet for redskap? # Mange bruker høyre hånd. Du kjenner hvor varm maten er, før den når munnen.
123 # Trykk på måten der ett redskap holder maten fast mens det andre deler. # bestikk # Se etter kniv. # Kniv og gaffel er vanlig blant annet i Europa.
234 # Hvilken måte krever mest at du tenker på de andre rundt bordet **samtidig** som du spiser? Trykk. # felles # Hvor deler dere? # Når fatet er felles, tar du fra din egen side og passer på at det er nok til alle.
`, {}, ["pinner", "hender", "bestikk", "felles"]);
const verFr = trykkene("frokostverden", `
12 # En frokost med ris, suppe og fisk er vanlig i Japan. Trykk på den. # japan # Se etter en bolle hvit ris. # Mange i Japan spiser også brød til frokost.
12 # Trykk på frokosten med brødskiver, slik mange i Norge spiser. # norge # Se etter pålegg. # Brødmat er vanlig, men mange i Norge spiser også grøt, yoghurt eller noe helt annet.
123 # I Tyrkia er frokosten ofte mange små retter som deles. Trykk på den. # tyrkia # Tell skålene. # Oliven, ost, tomat, agurk, egg og brød er vanlig, med te til.
234 # Injera med gryterett passer også til frokost. Trykk på bildet fra Etiopia. # etiopia # Se etter et stort, brunt flatbrød. # Teffbrødet kan spises til alle måltider.
234 # I Mexico er egg på tortilla med bønner en vanlig frokost. Trykk på den. # mexico # Se etter et speilegg. # Retten finnes i mange varianter, ofte med tomatsaus.
234 # I Sør-India spiser mange dampede kaker av ris og linser til frokost. Trykk på bildet. # india # Se etter hvite, runde kaker. # De heter *idli* og dyppes gjerne i en saus.
`, {}, ["norge", "japan", "tyrkia", "mexico", "india", "etiopia"]);
const verH = trykkene("hoytidsmat", `
123 # Mange muslimer fester når fastemåneden *ramadan* er over. Trykk på bildet av den høytiden. # id # Se etter månen og dadlene. # Den heter *id al-fitr*. Mange pynter seg, spiser godt og gir barna gaver.
123 # Mange hinduer feirer en lysfest med søtsaker og små lamper. Trykk på den. # diwali # Se etter små flammer. # Festen heter *divali* eller *diwali*.
123 # Samefolkets dag er 6. februar. Trykk på bildet. # same # Se etter flagget. # Mange spiser *bidos*, og på nordsamisk sier man *Lihkku beivviin* (gratulerer med dagen).
234 # Mange fra Iran og Afghanistan og mange kurdere feirer nyttår når våren kommer. Trykk på bildet. # nouruz # Se etter grønne spirer og et speil. # Festen heter *nouruz*. På bordet kan det stå sju ting som begynner på s på persisk.
123 # Mange kristne feirer denne høytiden om våren, ofte med egg og lam. Trykk på den. # paske # Se etter påskeliljer. # Påske feires også av mange som en ferie med appelsiner og tur.
12 # Ribbe er vanlig i mange hjem i Norge denne høytiden. Trykk på den. # jul # Se etter treet. # Andre spiser pinnekjøtt, fisk eller noe helt annet på julaften.
`, {}, ["jul", "id", "paske", "diwali", "same", "nouruz"]);
// Mat som alle kan spise: hver rett har det som står i parentes
const BUFF = [["Linsegryte med ris", "linser, tomat, løk, ris", ""], ["Tacoskjell av mais med bønner", "mais, bønner, tomat, salat", ""], ["Fruktsalat", "eple, appelsin, melon, druer", ""], ["Ovnsbakte rotgrønnsaker", "gulrot, potet, bete, olje", ""], ["Jollof med grønnsaker", "ris, tomat, løk, paprika, olje", ""], ["Pannekaker", "hvetemel, egg, melk", "g e m"], ["Pizza med skinke", "hvetemel, ost, skinke, tomat", "g m k s"], ["Laks med poteter", "laks, potet, brokkoli, olje", "f"], ["Omelett", "egg, melk, paprika", "e m"], ["Falafel i pitabrød", "kikerter, hvetemel, salat", "g"], ["Kyllinggryte med ris", "kylling, tomat, ris", "k"], ["Pasta med ostesaus", "hvete, ost, melk", "g m"], ["Lapskaus med svinekjøtt", "svinekjøtt, potet, gulrot", "k s"], ["Gulrotsuppe med fløte", "gulrot, løk, fløte", "m"], ["Fiskekaker", "fisk, melk, potetmel", "f m"], ["Grønnsaksomelett uten melk", "egg, spinat, tomat", "e"], ["Couscoussalat", "hvete, tomat, agurk, olje", "g"]];
const BEHOV = [["har cøliaki og tåler ikke gluten fra hvete, bygg og rug", "g"], ["er allergisk mot melk", "m"], ["er allergisk mot egg", "e"], ["er allergisk mot fisk", "f"], ["er vegetarianer og spiser ikke kjøtt eller fisk", "k f"], ["er veganer og spiser ikke noe fra dyr", "k f e m"], ["spiser ikke svinekjøtt", "s"]];
const verG = (n, r) => { const b = r.trekk(BEHOV, n < 3 ? 1 : n < 5 ? 2 : 3), nm = r.trekk(NAVN, b.length), forb = new Set(b.flatMap(x => x[1].split(" "))), ok = x => !x[2].split(" ").some(y => y && forb.has(y)), ja = BUFF.filter(ok), nei = BUFF.filter(x => !ok(x)), t = x => `${x[0]} (${x[1]})`, hv = b.map((x, i) => `**${nm[i]}** ${x[0]}.`).join("\n");
  if (nei.length < 3 || b.some(x => b.some(y => x !== y && x[1].split(" ").every(z => y[1].includes(z))))) return verG(n, r);
  const feil = r.trekk(nei, 3), grunn = x => { const i = b.findIndex(y => y[1].split(" ").some(z => x[2].split(" ").includes(z))); return `Den passer ikke for ${nm[i]}.`; };
  if (n < 4) { const s = r.av(ja); return { type: "valg", sp: `Dere skal lage mat til alle:\n\n${hv}\n\nHvilken rett kan ${b.length > 1 ? "begge" : nm[0]} spise?`, svar: t(s), feil: feil.map(t), hint: "Les ingrediensene i hver parentes, og stryk dem som ikke går.", losning: `**${s[0]}** passer. ${feil.map(x => `${x[0]} går ikke: ${liten1(grunn(x))}`).join(" ")}`, hvis: Object.fromEntries(feil.map(x => [t(x), grunn(x)])) }; }
  const j = r.trekk(ja, Math.min(ja.length, r.hel(1, 3))); if (j.length < 2) return { type: "valg", sp: `Klassen lager buffet. Tenk på disse gjestene:\n\n${hv}\n\nHvilken rett kan **alle** spise?`, svar: t(j[0]), feil: feil.map(t), hint: "Ta én gjest om gangen, og stryk retter underveis.", losning: `**${j[0][0]}** passer for alle. ${feil.map(x => `${x[0]}: ${liten1(grunn(x))}`).join(" ")}`, hvis: Object.fromEntries(feil.map(x => [t(x), grunn(x)])) }; return { type: "flervalg", sp: `Klassen lager buffet. Tenk på disse gjestene:\n\n${hv}\n\nHvilke retter kan **alle** spise?`, riktige: j.map(t), feil: feil.map(t), hint: "Ta én gjest om gangen, og stryk retter underveis.", losning: `${og(j.map(x => `**${x[0]}**`))} passer for alle. ${feil.map(x => `${x[0]}: ${liten1(grunn(x))}`).join(" ")}` }; };
const verT = lista([
  { g: "123", f: (n, r) => { const k = r.hel(2, 6), [t, m, e] = r.av([["tørre linser", 4, "dl"], ["tørr ris", 3, "dl"], ["spisskummen", 2, "ts"], ["rapsolje", 2, "ss"], ["vann", 6, "dl"]]); return { type: "tall", sp: `Dal og ris til **4 personer** trenger **${m} ${e}** ${t}. Hvor mye trengs til **${4 * k} personer**?`, fig: rettF(RETT[10]), svar: k * m, enhet: e, hint: `Hvor mange ganger går 4 opp i ${4 * k}?`, losning: `${4 * k} : 4 = ${k}. ${k} · ${m} ${e} = **${k * m} ${e}**.` }; } },
  { g: "234", f: (n, r) => { const p = r.av([2, 6, 8, 10, 12, 20]); return { type: "tall", sp: `Dal til **4 personer** trenger **6 dl** vann. Hvor mye vann trengs til **${p} personer**?`, svar: 1.5 * p, enhet: "dl", hint: "6 dl delt på 4 er 1,5 dl per person.", losning: `${p} · 1,5 dl = **${tall(1.5 * p)} dl**.` }; } },
  { g: "234", f: (n, r) => { const p = r.hel(5, 14), b = r.av([2, 3]), t = p * b; return { type: "tall", sp: `**${p} personer** skal ha **${b} chapati** hver. Én porsjon deig gir **8**. Hvor mange porsjoner deig må dere lage?`, svar: Math.ceil(t / 8), enhet: "porsjoner", hint: "Finn hvor mange chapati dere trenger. Du kan ikke lage en halv for lite.", losning: `${p} · ${b} = ${t} chapati. ${Math.ceil(t / 8)} · 8 = ${Math.ceil(t / 8) * 8}, og det er nok. Svaret er **${Math.ceil(t / 8)}**.` }; } },
  { g: "345", f: (n, r) => { const t = r.hel(16, 19), m = r.av([0, 15, 30, 45]), d = r.av([40, 45, 50, 55, 70, 75]), x = t * 60 + m - d, k = v => `${Math.floor(v / 60)}.${String(v % 60).padStart(2, "0")}`; return { type: "valg", sp: `Dere vil spise klokka **${k(t * 60 + m)}**. Maten tar **${d} minutter** å lage. Når må dere senest begynne?`, svar: `Klokka ${k(x)}`, feil: [x + 15, x - 30, x + d + d].map(v => `Klokka ${k(v)}`), hint: d > 60 ? "Gå en time tilbake først, og så resten." : "Tell bakover fra måltidet.", losning: `${k(t * 60 + m)} minus ${d} minutter er **${k(x)}**. Legg gjerne til litt tid til å dekke bordet.` }; } },
  { g: "345", f: (n, r) => { const p = r.av([4, 5, 6, 8, 10]), e = r.av([12, 14, 15, 18, 20, 25]); return { type: "tall", sp: `Råvarene til et felles måltid koster **${p * e} kr**. Dere er **${p} personer**. Hva koster maten per person?`, svar: e, enhet: "kr", hint: "Del summen på antall personer.", losning: `${p * e} : ${p} = **${e} kr**.` }; } }
]);
const verRe = rekkene(`
123 # Slik lager du chapati. Sett i rekkefølge. # Bland mel, salt og vann|Elt deigen glatt|La deigen hvile|Kjevle tynne leiver|Stek dem i tørr, varm panne # Hvorfor må deigen hvile før kjevlingen?
123 # Slik lager du dal. Sett i rekkefølge. # Skyll linsene|Fres løk og krydder|Ha i linser, tomat og vann|Kok til linsene er møre|Smak til og server # Hva skal gi smak i olja først?
1234 # Dere skal lage et felles måltid. Sett i rekkefølge. # Spør om allergi og hva folk spiser|Velg rett|Skriv handleliste|Lag maten sammen|Spis og prat|Rydd og vask opp # Hva må dere vite før dere velger rett?
234 # Slik lages sushi-ruller. Sett i rekkefølge. # Kok risen|Bland eddik i risen|Bre risen på et tangark|Legg på fyll|Rull stramt|Skjær i biter # Hva må være klart før risen kan bres ut?
234 # Slik lages potetlefse. Sett i rekkefølge. # Koke og mose poteter|Blande inn mel|Kjevle tynt|Steke på takke|Smøre og brette # Hva gjøres med potetene før det kan bli deig?
345 # Dere lager dal, ris og chapati. Hva begynner dere med, så alt blir ferdig samtidig? # Bland deigen til chapati, for den må hvile|Sett på linsene, som tar 25 minutter|Sett på risen, som tar 15 minutter|Stek chapatiene, som tar et par minutter hver # Hva trenger lengst tid uten deg?
`);
const verQ = lesQ(`
12 # Hva er lurt å spørre om når du får smake en ny rett hos noen? # «Hva heter den, og hva er i den?» # «Har dere ikke vanlig mat?»|«Må jeg?»|«Hvorfor lager dere ikke heller den maten som alle andre lager?» # Et vennlig spørsmål åpner en samtale. Det finnes ikke én «vanlig» mat. # Hvilket spørsmål viser at du er nysgjerrig?
12 # Hva er **tandoor**? # En varm leirovn # En liten tromme|En skje for suppe|Et spisebord med plass til hele storfamilien # Nan stekes på veggen inne i ovnen og blir ferdig på et par minutter. # Nan blir stekt i den.
12 # Hva spises ofte sammen med dal? # Ris eller flatbrød # Syltetøy og smør|Bare vann|Vaniljesaus med rosiner og en stor skje rømme # Linser og korn utfyller hverandre og gir mye protein. # Hva kan suge til seg saus?
12 # Hva betyr det å være **gjestfri**? # Å ta godt imot dem som kommer # Å ha fri fra gjester|Å spise alt før gjestene rekker å komme inn døra|Å la være å låse døra # I mange kulturer er mat og drikke det første en gjest får tilbud om. # Hva gjør en som er glad for besøk?
123 # Hvordan kan det være bra for helsa å spise sammen med noen? # Vi prater, ler og kjenner at vi hører til # Maten får mer vitaminer når flere ser på|Vi trenger ikke mat når vi har venner|Man blir aldri forkjølet når man spiser sammen med andre # God helse handler også om å ha det bra med andre. Et måltid gir en fast stund å møtes. # Helse er mer enn det som er i maten.
123 # Mange land har en rett med flatbrød rundt eller under maten. Hvorfor er flatbrød så praktisk? # Det kan være både mat og redskap # Det er alltid søtt|Det må ha en stor bakerovn med strøm for å bli stekt riktig|Det smaker likt overalt # Du kan plukke opp mat med chapati, injera, tortilla og pita. En varm panne er nok til å steke de fleste. # Hva kan du gjøre med et stykke chapati?
123 # Du liker ikke lukten av maten til den som sitter ved siden av deg. Hva sier du? # Ingenting om lukten # «Æsj, det stinker!»|«Kan du sette deg et annet sted?»|«Du burde heller ta med brødskiver, for det er det vi andre har» # Ingen har bedt om en vurdering av matpakka si. Vær heller nysgjerrig. # Hva ville du likt å høre om din egen mat?
123 # Hvorfor er det lurt å smake flere ganger på noe nytt? # Smaken kan bli kjent og god etter hvert # Maten blir søtere hver gang|Man må smake ti ganger på alt etter loven|Maten forandrer oppskrift # Mange må smake flere ganger før de liker noe. En liten bit er nok, og du bestemmer selv. # Hvordan var det første gang du smakte oliven eller brunost?
234 # Hva mener vi med **fellesskap** ved et måltid? # At alle er med og hører til # At alle spiser akkurat like mye|At alle må være i samme familie|At den eldste snakker, mens de andre sitter stille og hører etter # Fellesskap handler om å se hverandre, dele og hjelpe til. Alle kan være med på å skape det. # Kan venner og klassen ha det?
234 # Hvorfor finnes det rissretter i så mange land i Asia? # Ris vokser godt der det er varmt og vått # Ris er forbudt andre steder|Ris må spises med pinner, og de finnes bare i Asia|Ris vokser bare på fjelltopper # Folk lager mat av det som vokser godt der de bor. I Norge ble det bygg, havre, poteter og fisk. # Hva trenger risplanten?
234 # Taco kom til Norge med folk som jobbet i oljebransjen på 1960-tallet. Hva viser det? # Mat flytter seg med mennesker # Taco er egentlig en gammel norsk rett fra Vestlandet|Mexico og Norge har samme klima|Mat kan bare selges i én by # Rettene endrer seg også på veien. Norsk «fredagstaco» er ganske ulik taco i Mexico. # Hvem hadde lært å like taco et annet sted?
234 # Hvilken setning om mat er mest presis? # Mange i Japan spiser ris til frokost # Alle i Japan spiser ris til frokost ~ Det finnes alltid noen som gjør noe annet.|Japanere kan ikke like brød|I Japan finnes det ingen annen frokost enn ris, fisk og suppe # Med ord som «mange» og «ofte» sier du noe som stemmer, uten å gjøre alle like. # Hvilken tåler at noen gjør noe annet?
234 # Hvorfor vasker mange hendene ekstra nøye når de skal spise med dem? # Hendene er redskapet # Det er for at maten skal bli varm|Såpen gir god smak|Det er bare en gammel vane som ikke har noe med renhet å gjøre # Rene hender er like bra som rent bestikk. # Hva ville du gjort med en skitten gaffel?
345 # Klassen lager retter fra fem land. Hva gir **mest** samhandling? # Å lage maten sammen og fortelle om den # Å bestille ferdig mat|Å spise i stillhet|Å la to elever gjøre alt arbeidet mens resten ser på og venter # Samhandling betyr å gjøre noe sammen. Vi blir kjent når vi kutter, rører, spør og forklarer. # Hvor er flest med?
345 # Noen i klassen sitter ofte alene i matpausen. Hva er en god ting å gjøre? # Spørre om hen vil sitte med dere # Le høyt så hen hører hvor gøy dere har det|Vente til hen spør selv, for det er ikke ditt ansvar|Gi hen maten din # Et lite spørsmål kan bety mye. Vil hen være i fred, er det også greit. Si fra til en voksen hvis det varer. # Hvem kan ta første steg?
345 # Hvorfor er maten til høytider ofte den samme år etter år? # Den vekker minner og viser hvem vi hører sammen med # Det finnes ingen andre oppskrifter|Loven bestemmer hva hver familie skal ha på bordet de dagene|Butikkene har bare den maten # Lukt og smak henger tett sammen med minner. Samtidig lager mange nye tradisjoner. # Hva kjenner folk når lukten av festmat fyller huset?
345 # En gjest faster til solnedgang i *ramadan*. Dere vil spise sammen. Hva er best? # Å spise når sola har gått ned # Å spise foran gjesten klokka tre|Å si at det ikke er så farlig med litt mat|Å la være å invitere, for det blir så vanskelig å få til # Måltidet etter solnedgang heter *iftar*, og mange inviterer gjester til det. # Når kan alle spise?
345 # «Maten vår er best, og den andre maten er rar.» Hva er et godt svar? # Det vi er vant til, føles ofte best # Riktig, noen land har rar mat|Riktig, for det er bare én måte å lage god mat på|Feil, for maten fra andre land er alltid bedre enn den du er vant til # Brunost er rart for den som aldri har smakt det. Det er vanen som bestemmer mye. # Hvordan blir noe «vanlig» for deg?
45 # Hva er forskjellen på «Å spise med hendene er uhøflig» og «Å spise suppe med hendene er upraktisk»? # Den første er en skikk, den andre kan prøves # Begge er skikker som gjelder i alle land|Den første er en naturlov, den andre er en skikk|Det er ingen forskjell # Hva som er høflig, er noe folk er blitt enige om, og det varierer. Suppe renner uansett hvor du bor. # Hvilken er lik over hele verden?
45 # Noen undersøkelser viser at barn som ofte spiser sammen med andre, også har det bedre. Kan vi si at måltidene er **årsaken**? # Ikke sikkert, andre ting kan også spille inn # Ja, det er bevist når to ting skjer samtidig|Nei, måltider betyr ingenting|Ja, og derfor må alle barn spise sammen med andre til alle måltider # Kanskje de som har det bra, også har bedre tid sammen. Men mange opplever at måltider sammen er godt. # Kan det være omvendt, eller noe tredje?
45 # Klassen skal ha «mat fra verden». Hvilken plan viser mest respekt? # Å spørre folk som kjenner rettene # Å finne på hvordan maten er i hvert land|Å la den som har familie fra et annet land, gjøre alt arbeidet og holde alle foredragene|Å kle seg ut # Spør gjerne, men la folk velge selv om de vil fortelle. Oppskriftsbøker og gode nettsider hjelper også. # Hvem vet noe, og får de velge selv?
45 # Dal av linser, gjær i brød og bønner i taco: Hva er en god grunn til at belgvekster brukes i så mange land? # De er billige, holder lenge og metter # De smaker som kjøtt|De ble funnet opp på samme dag i alle land|De kan spises rå rett fra posen, så ingen trenger å koke dem # Tørre bønner og linser tåler lagring og gir protein. Bønner må bløtlegges og kokes godt. # Hva trengte folk før de hadde kjøleskap?
`.replace("Dal av linser, gjær i brød og bønner i taco:", "Dal i India, hummus i Libanon og bønnegryter i Mexico:").replace("rissretter", "risretter"));
const verP = lesP(`
12 # Injera er et mykt flatbrød # Injera er en slags fisk
12 # Vi kan spise med pinner, hender eller bestikk # Det finnes bare én riktig måte å spise på
12 # Dal lages av linser # Dal lages av kjøttdeig
123 # Mat flytter seg med mennesker # Retter blir alltid i landet de kom fra
123 # Det er fint å spørre hva en rett heter # Det er uhøflig å være nysgjerrig på mat
123 # Couscous er laget av hvete # Couscous er laget av fisk
234 # Å lage mat sammen kan gjøre oss bedre kjent # Bare den som spiser alene, kan bli mett
234 # Mange i Etiopia spiser fra felles fat # Alle i Etiopia spiser likt hver dag
234 # God helse handler også om å høre til # God helse handler bare om vitaminer
345 # Mat fra samme land kan være svært ulik # Alle i et land spiser akkurat det samme
345 # Hva som er god bordskikk, varierer # God bordskikk er lik i hele verden
345 # Vaner gjør at noe smaker «vanlig» # Noe mat er rar for alle mennesker
45 # «Mange» er ofte mer presist enn «alle» # «Alle» er alltid mer presist enn «mange»
`);
femte({
  id: "mh5-verden", kap: "Mat fra før og mat fra verden", navn: "Måltider fra mange kulturer", ikon: "🍲", om: "Retter, skikker og hvorfor det er godt å spise sammen.",
  forklar: () => [
    { t: "Hva spiser folk til frokost? Det finnes ikke ett svar! Mange i Japan spiser ris, suppe og fisk. I Tyrkia deler mange små skåler med oliven, ost og tomat. Trykk på bildet og reis litt.", f: F.bilde("frokostverden", { utforsk: true }) },
    { t: "Folk lager mat av det som vokser godt der de bor. **Ris** trives i varme og vann. **Mais** kommer fra Mexico. I Etiopia dyrkes **teff**, et bitte lite korn. I Norge ble det bygg, havre, poteter og fisk.", f: F.tabell([["Råvare", "Rett", "Vanlig i"], ["ris", "sushi", "Japan"], ["mais", "tortilla", "Mexico"], ["hvete", "chapati", "Sør-Asia"], ["teff", "injera", "Etiopia og Eritrea"], ["potet", "lefse", "Norge"]]) },
    { t: "Også **måten** vi spiser på, varierer: med pinner, med rene hender, med kniv og gaffel eller fra et felles fat. Ingen av dem er mer riktig enn de andre. Er du usikker, kan du se hva de andre gjør, eller spørre.", f: F.bilde("bordskikk", { navn: true }) },
    { t: "Et måltid er mer enn mat. Rundt bordet prater vi, hjelper til og blir kjent. Å **høre til** er også en del av god helse. Trykk på bildet, og finn fem ting som gjør at alle er med.", f: F.bilde("maltid", { utforsk: true }) },
    { t: "Vil du at **alle** skal kunne spise, spør du først: Har noen allergi? Er det noe noen ikke spiser? Så velger du en rett som passer for alle. Er måltider blitt noe du gruer deg til, kan du snakke med en voksen du stoler på, helsesykepleier eller Alarmtelefonen 116 111.", f: F.bilde("skolemaaltid", { navn: true }) },
    { t: "Lag **dal** sammen med noen. Linsegryta er hverdagsmat for svært mange i Sør-Asia, og den passer for både veganere og dem med cøliaki når du serverer ris til. Fordel oppgavene: én kutter, én rører og én dekker bordet.", f: F.oppskrift({ tittel: "Dal med røde linser", porsjoner: 4, tid: "40 min", voksen: "ved kutting og komfyren", bilde: F.rett("dal", { b: 150, alt: "En bolle dal" }), ting: [[4, "dl", "røde linser"], [6, "dl", "vann"], [1, "boks", "hakkede tomater"], [1, "", "løk"], [2, "", "fedd hvitløk"], [1, "ss", "revet ingefær"], [2, "ts", "spisskummen"], [1, "ts", "gurkemeie"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [1, "", "lime eller sitron"]], utstyr: ["sil", "kniv og skjærefjøl", "stor kjele med lokk", "tresleiv"], steg: ["Skyll linsene i sil til vannet er nesten klart.", "Finhakk løk og hvitløk. Fres dem med ingefær i olja på middels varme i 5 minutter.", "Ha i krydderet, og rør i ett minutt, til det dufter.", "Ha i linser, tomat og vann. Kok opp, og la det småkoke under lokk i 20–25 minutter. Rør ofte, for linsene legger seg på bunnen.", "Spe med litt vann hvis gryta blir for tykk. Smak til med salt og saft av lime."], tips: "Server med ris eller chapati. Chapati er laget av hvete og passer ikke for den som har cøliaki." }) }
  ],
  oppgave: blanding(["RRkfBFHqqPpT", "RRkfBFHgqqPpTe", "RRkgBFHqqPpTeuv", "RkgguvqqqPpTTe", "RkgggfqqqPTTeu"], { R: verR, p: verPar, k: verK.s, u: verK.f, v: verF.f, f: verF.s, B: verB, F: verFr, H: verH, g: verG, T: verT, e: verRe, q: spm(verQ, "Hvilket svar er vennlig og stemmer med fakta?"), P: sanne(verP, "Se etter ord som «alltid», «alle» og «bare».") })
});
}
