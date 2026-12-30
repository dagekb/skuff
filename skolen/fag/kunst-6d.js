/* Kunst og håndverk, 6. trinn, del 4: levetid, designoppdrag, modell, animasjon og kode. Hjelperne er de samme som i kunst-6.js. */
{
/* ---------- Hjelpere (de samme står i alle kunst-6-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Kitty|Edvard|Kandinskij|Mondrian|Klee|Popova|Hilma|Malevitsj|Hellesen|Keyser|Rembrandt|Leonardo|Vincent|Käthe|Duodji|Gákti|Guksi|Sankofa|Iver|Outi|Hardangerbrua|Laura|Paris|London|Stockholm|Kristiania|Marie|Bolette|Mari|Adélaïde|Gustav|Julia|Francisco|Anubis|Osiris|Cindy|Linda|Artemisia|Preus|Britta|Bernt|Borgund|Setesdals|Nidaros|Bryggen|Baldishol|Sámi|Máret)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const sjette = o => ferdighet({ fag: "kunst", trinn: 6, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting med bilde: «@drill=drill» er verktøyet, «!bjork=bjørk» materialprøven, «%guksi=kopp» gjenstanden og «&kilt=kilt» drakten
const TEGNET = { "@": k => F.verktoy(k, { b: 84, alt: F.VERKTOY[k].navn }), "!": k => F.stoffprove(k, { b: 92, alt: F.STOFF[k].navn }), "%": k => F.gjenstand(k, { b: 96, alt: F.GJENSTAND[k].navn }), "&": k => F.drakt(k, { b: 92, alt: F.DRAKT[k].navn }) };
const bit = t => { const m = /^([@!%&])(\w+)=(.+)$/.exec(t); return m ? { f: TEGNET[m[1]](m[2]), t: m[3] } : t; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1 }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => x.t.replace(/^[@!%&]\w+=/, "");
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x.t), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ").replace(/([.!?]»)?$/, (m, e) => e || ".")}`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(x => bit(x.t)), feil: nei.map(x => bit(x.t)), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva passer til «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}:** ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?" } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  const merket = x => F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `Trykk på **${x.navn}**.`, bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva heter delen med spørsmålstegnet?", fig: merket(x), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva stemmer om delen med spørsmålstegnet?", fig: merket(x), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Stegene i en teknikk: b legg bildene i rekkefølge, n hva er neste steg på bildet
const TILT = (id, i, b = 150) => F.teknikk(id, i, { b, nr: false, alt: "Et steg i arbeidet" });
const stegene = ider => ({
  b: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, l = [...Array(m).keys()], v = m > 4 ? r.trekk(l, 4).sort((a, b) => a - b) : l; return { type: "rekke", sp: `Slik gjør du det: **${T.navn}**. Legg bildene i riktig rekkefølge.`, svar: v.map(i => ({ f: TILT(id, i + 1) })), hint: "Se på hva som er ferdig på hvert bilde. Det minst ferdige kommer først.", losning: v.map((i, j) => `${j + 1}. ${T.steg[i]}`).join("\n") }; },
  n: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, i = r.hel(0, m - 2), andre = r.trekk([...T.steg.keys()].filter(j => j !== i + 1 && j !== i), 2); return { type: "valg", sp: `Teknikk: **${T.navn}**. Dette er ferdig:\n\n«${T.steg[i]}»\n\nHvilket bilde viser neste steg?`, svar: { f: TILT(id, i + 2, 210) }, feil: andre.map(j => ({ f: TILT(id, j + 1, 210) })), hint: "Tenk deg at du står med materialet i hendene. Hva må skje nå?", losning: `Neste steg: ${T.steg[i + 1]}` }; }
});
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
// En regneoppgave. hvis: [[galt svar, kommentar], …]
const regnut = (sp, svar, enhet, hint, losning, hvis = [], mer = {}) => ({ type: "tall", sp, svar, enhet, hint, losning, hvis: Object.fromEntries(hvis.filter(x => Math.abs(x[0] - svar) > 1e-9).map(([v, t]) => [tall(v), t])), ...mer });
// Tegne og lage selv, uten at siden kan rette: eleven krysser av
const tegnsel = l => (n, r) => { const x = r.av(l.filter(y => y.g.includes(n))); return { type: "tegnfelt", ...x.o, sp: x.sp, sjekk: x.sjekk, hint: x.hint, losning: x.los }; };
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:center">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];
// Mållinje med strek i begge ender
const STREK = (x1, y1, x2, y2) => { const v = x1 === x2; return F.linje(x1, y1, x2, y2, { b: 2 }) + [[x1, y1], [x2, y2]].map(([x, y]) => v ? F.linje(x - 5, y, x + 5, y, { b: 2 }) : F.linje(x, y - 5, x, y + 5, { b: 2 })).join(""); };
const MERKE = (k, b = 90) => F.vaskemerke(k, { b, alt: "Et vaskemerke" });

/* ---------- Ting som varer ---------- */
FIG.livslop = t => F.livslop({ ting: t });
FIG.rep = k => F.reparasjon(k, "begge", { b: 330 });
FIG.fra = k => F.oppsirkulert(k, { vis: "fra", b: 170 });
FIG.merke = k => MERKE(k, 130);
const lvHvor = kurvene(["Bruk videre", "Tekstilavfall", "Restavfall"], `
0 # En hel og ren genser som er for liten # Noen andre kan bruke den. # 12345
0 # En bukse uten feil som du aldri går i # Gi den videre, bytt den eller lever den til ombruk. # 12345
0 # En jakke som bare mangler en knapp # En knapp er sydd på på fem minutter. # 1234
0 # En lue du har vokst ut av # Hele klær kan brukes av noen andre. # 123
1 # En ren og tørr T-skjorte med store hull # Ødelagt, men ren og tørr, kan den bli til noe annet. # 12345
1 # Et laken som er revet i to og er tørt # Rent og tørt stoff kan gjenvinnes. # 12345
1 # Rene og tørre sokker som er helt utslitt # Slitt stoff kan også gjenvinnes. # 1234
1 # Stoffrester fra sytimen # Også biter av rent stoff er tekstilavfall. # 345
2 # En våt og muggen genser # Mugg kan ødelegge alt det andre i kassen. # 12345
2 # En fille full av maling # Tilgriset stoff kan ikke gjenvinnes. # 12345
2 # En bukse som har fått mye olje på seg # Olje gjør at stoffet ikke kan brukes om igjen. # 2345
`, { sp: "Hvor passer det? (Sjekk alltid hva som gjelder i din kommune.)", en: t => `**${pkt(t)}**\n\nHvor passer det best?`, alle: k => k === "Bruk videre" ? "Hva kan **brukes videre** av noen?" : `Hva passer i **${k.toLowerCase()}**?`, hint: "Spør i denne rekkefølgen: Er det helt? Er det rent og tørt?" });
const lvVare = kurvene(["Varer lenge", "Går fort i stykker"], `
0 # Doble sømmer der det drar mest # Kreftene fordeles på flere tråder. # 12345
0 # Batteri som kan byttes med en skrutrekker # Batteriet blir slitt før resten av tingen. # 2345
0 # Trekk som kan tas av og vaskes # Da slipper du å kaste hele puta når den blir skitten. # 1234
0 # Treskjøter som passer tett sammen # En tett skjøt holder i mange år. # 2345
0 # Buksebein med ekstra stoff å legge ned # Buksa kan vokse med den som har den på. # 345
0 # Ekstra knapp sydd fast på innsiden # Reservedelen følger med. # 12345
1 # Tynt stoff på knærne # Knærne slites mest av alt. # 12345
1 # En lykt som er limt igjen, så batteriet ikke kan byttes # Da må hele lykta kastes når batteriet er slitt. # 2345
1 # Én enkel søm i skrittet på en turbukse # Her drar det mye når du går og klatrer. # 1234
1 # Hylle av bløt papp på et vått sted # Papp mister styrken når den blir våt. # 123
1 # Reservedeler som ikke finnes # Én ødelagt del gjør hele tingen ubrukelig. # 345
`, { sp: "Hva får en ting til å **vare**, og hva gjør at den går fort i stykker?", en: t => `**${pkt(t)}**\n\nHva betyr det for tingen?`, alle: k => k === "Varer lenge" ? "Hva får ting til å **vare lenge**?" : "Hva gjør at ting **går fort i stykker**?", hint: "Hvor slites det først? Kan den delen byttes?" });
const VASK = { vask30: "Vask på 30 grader", vask60: "Vask på 60 grader", handvask: "Vask for hånd", ikkevask: "Må ikke vaskes", ikketrommel: "Må ikke i tørketrommel", trommel: "Kan tørkes i trommel", strykkald: "Stryk på lav varme", ikkestryk: "Må ikke strykes", heng: "Heng til tørk", ligg: "Tørk liggende", ikkeblek: "Må ikke blekes" };
const lvMerke = lista([
  { g: "123", f: (n, r) => { const [x, ...f] = r.trekk(Object.keys(VASK), 4); return r.av([0, 1]) ? { type: "valg", sp: "Hva betyr **vaskemerket**?", fig: FIG.merke(x), svar: VASK[x], feil: f.map(k => VASK[k]), hint: "Balje er vask, trekant er bleking, firkant er tørking, og strykejern er stryking. Kryss betyr nei.", losning: `Merket betyr: ${pkt(liten1(VASK[x]))}` } : { type: "valg", sp: `Hvilket merke betyr «${VASK[x]}»?`, svar: { f: MERKE(x) }, feil: f.map(k => ({ f: MERKE(k) })), liten: true, hint: "Finn først formen: balje, firkant, trekant eller strykejern.", losning: "Riktig vask får klærne til å vare lenger." }; } },
  { g: "2345", f: (n, r) => { const [hva, svar, feil, los] = r.av([["en strikket **ullgenser** som mister fasongen når den henger våt", "ligg", ["trommel", "heng", "strykkald"], "Vått strikk er tungt og trekker seg ut. Legg genseren flatt."], ["en **ullgenser** som filter seg når trommelen går rundt", "ikketrommel", ["trommel", "vask60", "ikkevask"], "Varme og bevegelse får ull til å toves."], ["et svømmeplagg av **polyester** som blir skadet av varme", "ikkestryk", ["vask60", "trommel", "ligg"], "Polyester er plast og blir mykt når det blir varmt."], ["**bomullshåndklær** som skal bli skikkelig rene", "vask60", ["handvask", "ikkevask", "ikkeblek"], "Bomull tåler varmt vann."], ["en tynn **silkeskjorte** som skal vaskes helt forsiktig", "handvask", ["vask60", "trommel", "ikkevask"], "Silke er en tynn fiber som ikke tåler hard behandling."]]); return { type: "valg", sp: `Du lager merkelappen til ${hva}. Hvilket merke passer best?`, svar: { f: MERKE(svar) }, feil: feil.map(k => ({ f: MERKE(k) })), liten: true, hint: "Hva tåler fiberen, og hva kan ødelegge den?", losning: `${stor1(VASK[svar])}. ${los}` }; } }
]);
const lvRegn = lista([
  { g: "123", f: (n, r) => { const u = r.hel(1, 4), a = r.av([2, 3, 4, 5]), uk = r.av([10, 20, 30, 40]); return regnut(`Du bruker en genser **${u} ${u > 1 ? "ganger" : "gang"} i uka** i ${uk} uker hvert år. Den holder i **${a} år**.\n\nHvor mange ganger blir den brukt?`, u * uk * a, "ganger", "Finn først hvor mange ganger det blir på ett år.", `${u} · ${uk} = ${u * uk} ganger i året. ${u * uk} · ${a} = **${u * uk * a}**.`, [[u * uk, "Det er bare for ett år."]]); } },
  { g: "234", f: (n, r) => { const s = r.av([60, 80, 100, 120, 150]); return regnut(`Hvert **femte** plagg i skapene våre blir sjelden eller aldri brukt. I et skap ligger det **${s} plagg**.\n\nHvor mange blir da sjelden brukt?`, s / 5, "plagg", "Hvert femte betyr én av fem.", `${s} : 5 = **${s / 5}**. Norske forskere fant dette da de telte i folks skap omkring 2016. I ditt skap kan det være annerledes.`); } },
  { g: "345", f: (n, r) => { const p = r.av([300, 400, 600, 800]), b1 = r.av([50, 100, 200]); return regnut(`En jakke koster ${p} kr og blir brukt **${b1} ganger**.\n\nHvor mange kroner blir det per gang?`, p / b1, "kr", "Del prisen på antall ganger.", `${p} : ${b1} = **${tall(p / b1)} kr** per gang. Bruker du den dobbelt så mye, blir det halvparten.`); } },
  { g: "45", f: (n, r) => { const a = r.av([2, 3, 4]), l = r.av([4, 5, 6]), k = r.av([24, 36, 48, 60]); return regnut(`En fabrikk lager krakker. Type A holder i **${a} år**, og type B i **${a * l} år**.\n\nHvor mange av type A må lages for å dekke like lang tid som én av type B?`, l, "krakker", "Hvor mange ganger går det korte livet opp i det lange?", `${a * l} : ${a} = **${l}**. Dobbelt så langt liv betyr at det trengs halvparten så mange nye.`); } },
  { g: "345", f: (n, r) => { const kg = 19, m = r.av([4, 5, 10, 25]); return regnut(`I 2022 kom det omtrent **${kg} kg tekstiler** på markedet i Norge for hver person.\n\nHvor mange kilo blir det for ${m} personer?`, kg * m, "kg", "Gang med antall personer.", `${kg} · ${m} = **${kg * m} kg**. Tallet er et snitt, og sko, sengetøy og arbeidstøy er regnet med.`); } }
]);
// Ting som lett kan bli til det samme (en pall kan også bli plantekasse), står aldri i samme oppgave.
const LVNAER = [["pall", "stige", "skuff", "dekk"], ["melkekartong", "blikkboks", "glass", "skuff"], ["jeans", "tskjorte"]];
const lvFra = (n, r) => { const v = []; r.bland(Object.keys(F.OPPSIRKULERT)).forEach(k => { if (v.length < 4 && !LVNAER.some(g => g.includes(k) && v.some(q => g.includes(q)))) v.push(k); }); const [x, ...f] = v, o = F.OPPSIRKULERT[x]; return r.av([0, 1]) ? { type: "valg", sp: `**${o.fra}** har fått et nytt liv. Hva er den blitt til?`.replace("Gammel jeans** har fått et nytt liv. Hva er den", "En gammel jeans** har fått et nytt liv. Hva er den").replace(/^\*\*(Blikkboks|Pall|Kartong|T-skjorte|Trestige|Sykkelslange|Skuff|Enslig sokk)\*\*/, (m, a) => `**En ${liten1(a).replace("t-skjorte", "T-skjorte")}**`).replace(/^\*\*(Syltetøyglass|Bildekk)\*\*(.*)Hva er den/, (m, a, b) => `**Et ${a.toLowerCase()}**${b}Hva er det`), fig: FIG.fra(x), svar: { f: F.oppsirkulert(x, { vis: "til", b: 104, alt: o.til }) }, feil: f.map(k => ({ f: F.oppsirkulert(k, { vis: "til", b: 104, alt: F.OPPSIRKULERT[k].til }) })), liten: true, hint: "Se på formen, størrelsen og materialet.", losning: `Nytt liv som **${o.til.toLowerCase()}**. Materialet er det samme, men bruken er ny. Det kalles **oppsirkulering**.` } : { type: "par", sp: "Hva er blitt til hva?", par: [x, ...f].slice(0, n < 3 ? 3 : 4).map(k => [F.OPPSIRKULERT[k].fra, F.OPPSIRKULERT[k].til]), hint: "Hva kan materialet tåle, og hvilken form har det fra før?", losning: "Se etter hva tingen allerede er god til: Et glass slipper lys gjennom, og en skuff holder på jord." }; };
const lvBegr = begreper(`
holdbarhet # hvor lenge noe kan brukes før det går i stykker # 12345
reparerbar # laget slik at en ødelagt del kan byttes # 12345
ombruk # at noen bruker tingen om igjen slik den er # 12345
materialgjenvinning # at gammelt materiale blir til nytt materiale # 12345
oppsirkulering # at noe gammelt blir til en ny ting med mer verdi # 2345
livsløp # alt en ting går gjennom fra råvare til avfall # 2345
slitestyrke # hvor godt noe tåler å bli gnidd og brukt # 345
reservedel # en ny del som passer der den gamle satt # 1234
funksjon # det tingen skal kunne gjøre # 1234
`);
const lvQ = lesQ(`
12 # Hva betyr det at noe er **reparerbart**? # At en ødelagt del kan byttes eller fikses # At det aldri går i stykker|At det er billig å kjøpe nytt|At det kan vaskes i maskin # En stol med skruer kan tas fra hverandre. En stol som er støpt i ett stykke, er vanskeligere å fikse. # Hva kan du gjøre når noe ryker?
12 # Hva er forskjellen på før og etter? # Skaden er reparert, og tingen kan brukes igjen # Tingen er blitt til noe helt annet|Tingen er større enn den var|Tingen er blitt tynnere og svakere # Reparasjonen gir tingen et lengre liv. Den kan gjerne synes. # Se hva som er likt på bildene. # rep:sokk
123 # Du trenger noe til å oppbevare fargeblyanter i. Hva er lurest å gjøre **først**? # Se om du alt har noe som passer # Kjøpe den største esken i butikken|Kaste det du oppbevarer blyantene i nå|Bestille tre ulike og velge etterpå # En boks, et krus eller en eske du har fra før, kan gjøre jobben. # Hva koster ingenting og er klart nå?
123 # Hvor slites en **bukse** oftest først? # På knærne og i skrittet # I buksekanten ved magen|Rundt den øverste knappen|Inni begge lommene # Der blir stoffet gnidd og strukket mest. En god design forsterker disse stedene. # Hvor bøyer du deg, og hvor sitter du?
234 # To stoler ser like ut. Den ene er **skrudd**, og den andre er **limt**. Et bein ryker. Hva stemmer? # Den skrudde er lettest å reparere # Den limte kan du åpne med en skrutrekker|Begge må kastes, for et bein er viktig|Den skrudde kan ikke tas fra hverandre # Skruer kan løsnes, og et nytt bein kan settes inn. Lim må ofte sages eller brekkes løs. # Hvilken kan du ta fra hverandre uten å ødelegge den?
234 # Hva er riktig rekkefølge når du vil at klær skal brukes **lengst mulig**? # Bruk, reparer, gi videre, gjenvinn # Gjenvinn, bruk, gi videre, reparer|Gi videre, gjenvinn, bruk, reparer|Reparer, gjenvinn, gi videre, bruk # Gjenvinning kommer sent, for da må stoffet rives opp og lages på nytt. # Når er plagget fortsatt et plagg?
234 # Hvorfor er en **ekstra knapp** på innsiden av skjorta en god idé? # Da har du reservedelen når en knapp forsvinner # Da blir skjorta litt varmere på magen|Da ser alle at skjorta er helt ny|Da kan skjorta vaskes på høyere varme # Noen har tenkt på hele livet til plagget og ikke bare på den første dagen. # Hva mangler ofte på en gammel skjorte?
234 # Hva viser figuren? # Hele livet til et plagg, fra råvare til gjenvinning # Hvordan du bretter en skjorte i seks steg|Hvor mange plagg en familie trenger på et år|Hvordan en butikk setter opp prisene sine # Et langt opphold på «bruk» og «reparasjon» betyr at det må lages færre nye. # Følg pilene. # livslop:tskjorte
345 # Hvilke av disse er best å spørre om når du skal finne ut om en sekk vil **vare**? # Kan glidelåsen byttes, og er sømmene doble? # Finnes den i blått, og er den på tilbud i dag?|Hvor mange har den fra før, og hvem liker den?|Er den ny i år, og hva heter fargen på bunnen? # Glidelås og sømmer er det som ryker først på en sekk. # Hvilke deler får mest juling?
345 # En genser er blandet av **bomull og polyester**. Hvorfor kan den være vanskelig å gjenvinne? # Fibrene sitter sammen og må skilles # Fibrene er for korte til å bli funnet|Bomull og polyester har samme farge|Blandede stoffer kan aldri vaskes rene # Plagg av bare én fiber er enklere å lage nytt garn av. Men blandingen kan være sterk og vare lenge i bruk. # Hva må skje før bomullen kan spinnes på nytt?
345 # Hva er det beste målet når du skal sammenligne **hvor holdbare** to stoffer er? # Hvor mange drag med sandpapir de tåler før det blir hull # Hvor mange i klassen som liker fargen best når de velger|Hvor mye de to plaggene kostet i butikken til sammen|Hvor lenge det er siden stoffene ble laget på fabrikken # Prøven må være lik for begge: samme papir, samme trykk og samme antall drag. # Hva kan telles og gjøres likt?
345 # Et plagg er «laget av gjenvunnet materiale». Hva kan vi **ikke** vite ut fra det alene? # Hvor lenge det kommer til å vare # Om noe av materialet har vært brukt før|Om materialet er helt nytt eller ikke|Om noen har gjenvunnet noe som helst # Gjenvunnet er bra, men sømmer, stoff og bruk avgjør hvor lenge plagget lever. # Hva sier setningen ingenting om?
45 # En designer vil at en lampe skal kunne vare i **femti år**. Hva er viktigst? # At pæren, ledningen og skjermen kan byttes hver for seg # At alle delene er støpt fast, så ingen kan åpne den|At lampen har den fargen som er mest populær i år|At lampen er så billig at det er lett å kjøpe en ny # Deler blir slitt i ulik fart. Når de kan byttes, lever resten videre. # Hva blir først ødelagt på en lampe?
45 # Hvorfor er det plagget du **alt har**, ofte det beste valget for miljøet? # Fordi det alt er laget, og ingen ny råvare trengs # Fordi gamle plagg alltid er av bedre stoff enn nye|Fordi nye plagg ikke kan gjenvinnes av noen|Fordi klær blir varmere jo eldre de blir # Det tar mye vann og energi å lage et plagg. Derfor er det bra å bruke det lenge. # Når i livsløpet går det med mest arbeid og materialer?
45 # En kopp holder i 10 år i skapet, men blir aldri brukt. En annen holder i 5 år og blir brukt hver dag. Hvilken har gjort mest **nytte**? # Den som ble brukt hver dag # Den som sto i skapet|Den som var dyrest i butikken|Den som ble laget først # Holdbarhet er fint, men en ting må også passe til bruken. Lag ting folk får lyst til å bruke. # Hva er en kopp til?
5 # Hvorfor kan det være **vanskelig** å si om en papirpose er bedre enn en handlepose av plast? # Det kommer an på råvare, produksjon og hvor ofte den blir brukt # Det kan ingen vite, for posene ligner for mye på hverandre|Det kommer bare an på fargen og trykket på de to posene|Det er bestemt i loven, så ingen trenger å undersøke det # Den som brukes mange ganger, kommer ofte best ut. Forskere regner på hele livsløpet. # Hvilke deler av livet til posen må med?
`);
const lvP = lesP(`
12 # En stoppet sokk kan brukes lenge. # En sokk med hull må alltid kastes.
12 # Skruer gjør det lettere å ta noe fra hverandre. # Lim gjør det lettere å ta noe fra hverandre.
123 # Rene og tørre, ødelagte klær er tekstilavfall. # Våte og mugne klær er tekstilavfall.
234 # Alle kommuner skal sortere ut tekstilavfall. # Tekstilavfall skal alltid i papiravfallet.
234 # Å reparere kommer før å gjenvinne. # Å gjenvinne kommer før å reparere.
345 # Hvor ofte en ting blir brukt, betyr mye. # Hvor ofte en ting blir brukt, har ingenting å si.
345 # Et livsløp begynner med råvaren. # Et livsløp begynner i butikken.
45 # Å arve og kjøpe brukt gir klær et lengre liv. # Bare nye klær kan vare lenge.
`);
const lvRek = rekkene(`
12 # Hva er rekkefølgen i livet til en T-skjorte? # Bomull dyrkes|Tråd spinnes og stoff strikkes|Skjorta sys|Skjorta fraktes til butikken|Noen bruker den # Hva må finnes før stoffet kan lages? # Råvare → stoff → plagg → frakt → bruk.
234 # Hva bør du prøve først, og hva kommer til slutt? # Bruk det du har|Reparer det som er slitt|Gi det videre til en annen|Lever det til gjenvinning|Kast det i restavfallet # Når er tingen fortsatt mest verdt? # Jo tidligere i rekken, jo mer av arbeidet tar vi vare på.
345 # Klassen skal undersøke hvorfor en sekk gikk i stykker. Hva er rekkefølgen? # Se nøye og ta bilder av skaden|Lag en påstand om hva som skjedde|Prøv påstanden på et likt stoff|Skriv ned resultatet|Foreslå en bedre løsning # Kan du foreslå noe før du vet hva som er galt? # Undersøk → påstand → prøve → resultat → forslag.
`);
const lvTegn = tegnsel([
  { g: "1234", sp: "Tegn en **sekk som varer**. Sett kryss der den slites mest, og vis hvordan du gjør den sterkere der.", o: { format: "staaende", farger: ["svart", "blå", "rød"] }, sjekk: ["Minst tre steder er merket", "Jeg har vist hva som gjør dem sterkere", "Noe kan byttes når det ryker"], hint: "Tenk på remmene, bunnen og glidelåsen.", los: "Dobbel bunn, kryss-søm på remmene og en glidelås som kan byttes, gir sekken et langt liv." },
  { g: "345", sp: "Velg noe som ofte blir kastet. Tegn **den nye tingen** den kan bli til.", o: { format: "liggende", farger: ["svart", "grønn", "oransje"] }, sjekk: ["Jeg bruker formen eller styrken den har fra før", "Noen har bruk for den nye tingen", "Jeg har skrevet hvordan delene festes"], hint: "Hva er tingen alt god til: holde på vann, bære, slippe lys gjennom?", los: "Den beste ideen forandrer lite og gir mye. Da går det med mindre lim, tid og nytt materiale." }
]);
sjette({
  id: "kh6-levetid", kap: "Tradisjon og levetid", navn: "Ting som varer", ikon: "♻️", om: "Finn ut hva som får ting til å leve lenge.",
  forklar: () => [
    { t: "Alle ting har et **livsløp**: råvare, produksjon, frakt, bruk, reparasjon og gjenvinning. Jo lenger tingen er i bruk, jo sjeldnere må det lages en ny.", f: F.livslop({ ting: "tskjorte" }) },
    { t: "**Hva ryker først?** Knærne på buksa, glidelåsen på sekken, batteriet i lykta. En god designer gjør de stedene sterkere, eller lar dem byttes." },
    { t: "**Skruer** kan løsnes. Lim må brytes opp. En ting som kan tas fra hverandre, er lettere å reparere.", f: F.sammenstilling("krakk") },
    { t: "**Vaskemerkene** forteller hva plagget tåler. Balje er vask, trekant er bleking, firkant er tørking. Et kryss betyr nei.", f: kol(MERKE("vask30"), MERKE("ikkeblek"), MERKE("ikketrommel")) },
    { t: "Klær som er hele, kan noen bruke videre. **Ødelagt, men rent og tørt** er tekstilavfall. Er det vått, muggent eller tilgriset, er det restavfall. Sjekk hva som gjelder i din kommune." },
    { t: "Noe gammelt kan bli til noe nytt. Finn ut hva tingen er **god til fra før**, og bruk det.", f: F.oppsirkulert("sykkelslange", { b: 300 }) },
    { t: "**Lag selv:** Finn en ting som er ødelagt. Skriv ned hva som røk, og hvorfor. Reparer den, eller gjør den om til noe nytt, på 90 minutter. Du har lyktes når den er **i bruk igjen**." }
  ],
  oppgave: blanding(["HhWWMRFbqqqpt", "HhVWMRFbqqqprt", "HGVWMRRFoqqqprt", "GVvMRRFoqqqqprrt", "GVvMRRoqqqqprrt"], { H: lvHvor.s, h: lvHvor.v, G: lvHvor.f, W: lvVare.v, V: lvVare.s, v: lvVare.f, M: lvMerke, R: lvRegn, F: lvFra, b: lvBegr.p, o: lvBegr.o, q: spm(lvQ), p: sanne(lvP, "Tenk på hele livet til tingen."), r: lvRek, t: lvTegn }),
  rask: raskAv(`
Fra råvare til avfall # livsløp
Kan fikses # reparerbar
Noen bruker den om igjen # ombruk
Blir til nytt materiale # gjenvinning
Balje med kryss # ikke vask
Trekant med kryss # ikke blek
Hele klær du ikke bruker # gi videre
Våte, mugne klær # restavfall
Rent, tørt og ødelagt # tekstilavfall
Lar seg løsne igjen # skrue
`)
});

/* ---------- Designoppdraget ---------- */
FIG.steg = k => F.designsteg({ her: k });
FIG.skisse = k => F.skisse(k, 2);
const DOPP = R(`
en lampe til et barn som er redd for mørket # Den må gi svakt lys # Den må ikke bli varm å ta på # Den må være laget i år
en gryteklut til en som bare kan bruke én hånd # Den må kunne tas på med én hånd # Den må tåle varme # Den må ligne på en katt
en benk til skolegården # Den må tåle å stå ute hele året # Kantene må være runde # Den må lages av det dyreste treet
en eske til skjøre skjell # Skjellene må ligge i ro # Bunnen må være myk # Esken må veie nøyaktig 412 gram
et skilt til biblioteket # Det må kunne leses fra døra # Fargene må ha god kontrast # Det må ha minst sju ulike skrifter
en holder til hodetelefoner # Den må ikke velte når de henger på # Den må passe på pulten # Den må være større enn pulten
en matboks til en turgåer # Lokket må være tett, så maten ikke renner ut # Den må få plass i sekken # Den må ha gullkant
et bord til en i rullestol # Det må være plass til knærne under # Høyden må passe til stolen # Det må ha tre bein, og ikke fire
`);
const doKrav = lista([
  { g: "12345", f: (n, r) => { const x = r.av(DOPP), kj = /^et /.test(x[0]) ? "Det" : "Den", y = r.trekk(DOPP.filter(z => z !== x && !z[3].startsWith("Esken") && !/tre bein|pulten/.test(z[3])), 2).map(z => [...z.slice(0, 3), z[3].replace(/^De[nt] må/, kj + " må")]); return { type: "valg", sp: `Oppdraget er å lage **${x[0]}**. Hva er et godt **krav**?`, svar: r.av([x[1], x[2]]), feil: [x[3], ...y.map(z => z[3])], hint: "Et godt krav handler om den som skal bruke tingen, og kan prøves.", losning: `Gode krav her: «${x[1]}» og «${x[2]}». Begge kan du prøve på en modell.` }; } },
  { g: "2345", f: (n, r) => { const l = r.trekk(DOPP, n < 4 ? 3 : 4); return { type: "par", sp: "Koble **kravet** til oppdraget det hører til.", par: l.map(x => [x[r.av([1, 2])], stor1(x[0])]), hint: "Hvem skal bruke tingen, og hva er vanskelig for dem?", losning: l.map(x => `**${stor1(x[0])}:** ${pkt(liten1(x[1]))}`).join("\n") }; } }
]);
const doFase = kurvene(["Oppdage", "Definere", "Utvikle", "Levere"], `
0 # Du spør tre brukere hva som er vanskelig # Du samler kunnskap om behovet. # 12345
0 # Du ser på hvordan folk bærer sekken sin # Å se på er også å undersøke. # 12345
0 # Du måler hvor høyt et barn når # Du finner ut noe om brukeren. # 2345
1 # Du skriver oppdraget i én setning # Du velger hvilket problem du skal løse. # 12345
1 # Du lager en liste med fem krav # Kravene sier hva løsningen må klare. # 12345
1 # Du velger det viktigste av alt du har sett # Du snevrer inn. # 345
2 # Du tegner ti ideer på åtte minutter # Du åpner for mange løsninger. # 12345
2 # Du bygger en rask modell i papp # Du prøver ut ideer. # 12345
2 # Du setter sammen to skisser til én ny # Du leker med løsninger. # 2345
3 # Du lar brukerne prøve den siste modellen # Du kontrollerer at den virker. # 2345
3 # Du lager den ferdige tingen med riktige materialer # Løsningen blir ferdig. # 12345
3 # Du viser fram løsningen og forklarer valgene dine # Du leverer den fra deg. # 12345
`, { sp: "Den **doble diamanten** har fire deler. Hvor hører dette til?", en: t => `**${pkt(t)}**\n\nHvilken del av den doble diamanten er det?`, alle: k => `Hva hører til **${k.toLowerCase()}**?`, hint: "Handler det om problemet eller om løsningen? Åpner du, eller velger du?" });
const DIAMANT = (lys = -1, navn = true) => F.svg(340, 132, [0, 1].map(d => { const x = 10 + d * 160; return `<path d="M${x} 62L${x + 80} 12V112Z" fill="${lys === d * 2 ? "#e4572e" : "#f2b49f"}"/><path d="M${x + 80} 12L${x + 160} 62L${x + 80} 112Z" fill="${lys === d * 2 + 1 ? "#2f7fb8" : "#a9cbe4"}"/><path d="M${x} 62L${x + 80} 12L${x + 160} 62L${x + 80} 112Z" fill="none" stroke="#2a2733" stroke-width="2"/>`; }).join("") + [["1", 60], ["2", 120], ["3", 220], ["4", 280]].map(([t, x], i) => `<text x="${x}" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="${lys === i ? "#fff" : "#2a2733"}">${t}</text>`).join("") + (navn ? ["Oppdage", "Definere", "Utvikle", "Levere"].map((t, i) => `<text x="${[50, 132, 210, 292][i]}" y="128" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">${t}</text>`).join("") : ""), { alt: "To firkanter på spissen: Hver av dem åpner seg og lukker seg igjen. Delene er nummerert fra 1 til 4", maks: 400 });
FIG.diamant = (i = "-1") => DIAMANT(+i);
FIG.diamantu = i => DIAMANT(+i, false);
const doDia = (n, r) => { const i = r.hel(0, 3), N = ["Oppdage", "Definere", "Utvikle", "Levere"], O = ["Åpne: Finn ut mest mulig om problemet", "Velg: Bestem hvilket problem du skal løse", "Åpne: Lag mange løsninger", "Velg: Gjør én løsning ferdig"]; return r.av([0, 1]) ? { type: "valg", sp: `Hva gjør du i del **${i + 1}** av den doble diamanten?`, fig: FIG.diamantu(i), svar: O[i], feil: O.filter((x, j) => j !== i), hint: "Når formen blir bredere, åpner du for mer. Når den blir smalere, velger du.", losning: `Del ${i + 1} heter **${N[i].toLowerCase()}**. ${O[i]}.` } : { type: "valg", sp: `Hva heter del **${i + 1}**?`, fig: FIG.diamantu(i), svar: N[i], feil: N.filter((x, j) => j !== i), hint: "De to første handler om problemet. De to siste handler om løsningen.", losning: `Rekkefølgen er: ${N.join(" → ").toLowerCase()}.` }; };
const doTilb = kurvene(["Hjelper", "Hjelper lite"], `
0 # «Hanken er god å holde i.» # Den sier nøyaktig hva som virker. # 12345
0 # «Kan lokket festes, så det ikke blir borte?» # Et spørsmål om én ting gir designeren noe å prøve. # 12345
0 # «Jeg så ikke hvor jeg skulle trykke.» # Den forteller hva som skjedde da du prøvde. # 2345
0 # «Hva om bunnen var bredere?» # Et forslag om én ting er lett å teste. # 1234
0 # «Hvorfor valgte du filt og ikke papp?» # Spørsmålet får designeren til å tenke gjennom valget. # 345
1 # «Fin!» # Hyggelig, men vi får ikke vite hva som er fint. # 12345
1 # «Jeg liker ikke blått.» # Det handler om smaken din og ikke om hvordan tingen virker. # 2345
1 # «Den er rar.» # Hva er rart? Uten det kan ingenting forbedres. # 12345
1 # «Min er bedre.» # Det sier ingenting om hva som kan bli bedre. # 1234
1 # «Alt må gjøres om.» # Det er for stort til å kunne brukes. Velg én ting. # 345
`, { sp: "Du får **tilbakemelding** på en modell. Hva hjelper deg videre?", en: t => `**${t}**\n\nHjelper denne tilbakemeldingen designeren videre?`, alle: k => k === "Hjelper" ? "Hvilke tilbakemeldinger **hjelper**?" : "Hvilke tilbakemeldinger hjelper **lite**?", hint: "Vet designeren hva som skal gjøres nå?" });
const doTab = (n, r) => { const T = r.av([["pennalet", "Lett å åpne", "Rommer 20 blyanter", "Tåler å falle"], ["lampa", "Gir nok lys", "Står støtt", "Bruker lite plass"], ["krakken", "Bærer en voksen", "Lett å flytte", "Kan stables"], ["posen", "Tåler regn", "God å bære", "Kan vaskes"]]), kr = T.slice(1), v = n < 3 ? [1, 1, 1] : r.trekk([1, 2, 3], 3); let P; do { P = [0, 1, 2].map(() => kr.map(() => r.hel(1, 5))); } while (new Set(P.map(p => p.reduce((a, x, i) => a + x * v[i], 0))).size < 3); const s = P.map(p => p.reduce((a, x, i) => a + x * v[i], 0)), b = s.indexOf(Math.max(...s)), N = ["Skisse A", "Skisse B", "Skisse C"], fig = F.tabell([["Krav", ...(n < 3 ? [] : ["Vekt"]), "A", "B", "C"], ...kr.map((k, i) => [k, ...(n < 3 ? [] : ["× " + v[i]]), ...P.map(p => String(p[i]))])]); return { type: "valg", sp: `Klassen har gitt tre skisser av ${T[0]} poeng fra 1 til 5.${n < 3 ? "" : " Noen krav er viktigere, så poengene **ganges med vekten**."}\n\nHvilken skisse får flest poeng?`, fig, svar: N[b], feil: N.filter((x, i) => i !== b), hint: n < 3 ? "Legg sammen kolonnen under hver bokstav." : "Gang hvert tall med vekten på samme linje, og legg sammen nedover.", losning: P.map((p, j) => `${N[j]}: ${p.map((x, i) => n < 3 ? x : `${x} · ${v[i]}`).join(" + ")} = **${s[j]}**`).join("\n") + "\nEr det jevnt, kan dere sette sammen det beste fra to skisser." }; };
const doBegr = begreper(`
bruker # den som skal ha og bruke det du lager # 12345
behov # det brukeren trenger # 12345
kravliste # det løsningen må klare # 12345
prototype # en enkel utgave som kan prøves # 12345
tilbakemelding # det andre sier når de har prøvd det # 1234
oppdragsgiver # den som ber om å få laget noe # 2345
brukertest # å la noen prøve mens du ser på # 2345
ergonomi # å tilpasse ting til kroppen # 345
universell utforming # å lage noe så alle kan bruke det # 345
funksjon # det tingen skal gjøre # 1234
`);
const doQ = lesQ(`
12 # Hvem er det viktigst å høre på når du lager noe til **noen andre**? # Den som skal bruke det # Den som snakker høyest|Den som har dyrest penn|Den som sitter nærmest døra # Du kan tro at du vet hva de trenger. Spør, så vet du. # Hvem får glede av det?
12 # Hva er en god **prototype**? # En rask modell som kan prøves # Den ferdige tingen i dyrt materiale|En liste over alt du ikke fikk til|Et bilde av noe en annen har laget # Papp og teip er nok. Feil i papp er billige å rette. # Hva vil du finne ut med den?
123 # Du ser på mens noen prøver modellen din, og de holder den **feil vei**. Hva gjør du? # Noterer det, og gjør det tydeligere på neste modell # Sier at de må lære å holde den riktig|Tar den tilbake, så ingen andre gjør det samme|Later som ingenting, for tingen er jo ferdig # Når noen gjør «feil», har du funnet noe du kan forbedre. # Hvem må endre seg: brukeren eller tingen?
123 # Hva er **lurt** å spørre en bruker om? # «Vis meg hvordan du gjør det nå.» # «Du synes vel at ideen min er god?»|«Vil du ha den i rødt eller rødt?»|«Kan du si ja, så jeg blir ferdig?» # Da ser du hva som faktisk er vanskelig. Spørsmål med ferdig svar lærer deg lite. # Hvilket spørsmål kan overraske deg?
234 # Oppdraget er «lag en ny sekk til skolen». Hva gjør oppdraget **tydeligere**? # «Lag en sekk som gjør det lett å finne nøklene» # «Lag en fin sekk som alle i verden vil like»|«Lag en sekk, eller kanskje en lue eller en stol»|«Lag en sekk som er helt lik den du har fra før» # Nå vet du hvilket problem du løser, og du kan prøve om det virker. # Hvilket oppdrag kan du teste?
234 # Hvorfor lager vi **mange** ideer før vi velger? # Den første ideen er ofte den alle kommer på # Da blir det mer papir å kaste etterpå|Da slipper vi å lage noe til slutt|Da kan vi velge uten å se på dem # De mer uventede ideene kommer gjerne etter en stund. # Når kom din beste idé sist?
234 # Modellen din faller sammen under testen. Hva har du **oppnådd**? # Du vet hvor den må bli sterkere # Du vet at ideen må kastes med en gang|Du har brukt opp det ene forsøket ditt|Du har vist at testen var for streng # Skriv ned hvor den røk. Det er det viktigste funnet i dag. # Hva vet du nå som du ikke visste i sted?
234 # Skissene viser den samme tingen. Hvorfor står det **mål** på den siste? # Så andre kan lage den i riktig størrelse # Så arket ikke blir seende tomt ut|Så ingen kan se hvordan tingen ser ut|Så skissen blir tyngre å bære # En planskisse skal kunne leses av en som ikke har snakket med deg. # Kunne du ha laget den etter skissen? # skisser:lampe
345 # Du skal lage et dørhåndtak som kan brukes av alle. Hva betyr **universell utforming** her? # At det virker for små, store og folk med svake hender # At det er likt i alle land, også når det ikke er dører der|At det er gratis for dem som kommer først til butikken|At det er av plast, siden plast kan brukes til alt mulig # Et håndtak som kan trykkes ned med albuen, er bra for mange. Også for den som bærer noe. # Hvem har problemer med et rundt dørhåndtak?
345 # To krav slåss: Boksen skal være **lett**, og den skal **tåle å bli sittet på**. Hva gjør en designer? # Prøver former som er sterke uten å veie mye # Fjerner begge kravene, så ingen blir skuffet|Velger det kravet som står øverst på arket|Sier at det er umulig og avslutter oppdraget # Bølger, bretter og trekanter gir styrke med lite materiale. # Hva har du lært om papir som brettes?
345 # Hva er forskjellen på å **oppdage** og å **definere** i den doble diamanten? # Først undersøker du bredt, og så velger du ett problem # Først velger du ett problem, og så lager du det ferdig|Først lager du en modell, og så spør du om lov|Det er ingen forskjell, bare to ord for å tegne # Å oppdage er å åpne. Å definere er å velge. # Hvilken vei peker formen? # diamant:1
345 # Klassen planlegger en benk til skolegården og har **2000 kroner**. Hva er pengene i en kravliste? # En ramme som løsningen må holde seg innenfor # En idé som kan strykes av den som tegner best|En tilbakemelding som kommer til slutt|En bruker som skal spørres på nytt # Penger, tid, sted og materialer er rammer. Rammer kan gi gode ideer. # Kan du bestemme det selv?
45 # Tre brukere liker løsningen, og én får den ikke til. Hva er klokest? # Finne ut hva som gikk galt for den ene # Telle stemmer og la flertallet bestemme|Be den ene om å prøve noe annet i stedet|Skrive at alle fire fikk det til # Det den ene strever med, er ofte vanskelig for flere. Løsningen kan bli bedre for alle. # Hvem kan lære deg mest?
45 # Du får to råd som sier det **motsatte**. Hva gjør du? # Lager to raske modeller og prøver begge # Følger rådet fra den du kjenner best|Gjør halvparten av hvert råd samtidig|Lar være å endre på noe som helst # Når du prøver, slipper du å gjette. # Hvordan finner du ut hva som virker?
5 # Hvorfor går pilene i en designprosess ofte **tilbake**? # Fordi testen kan vise at du må få nye ideer eller nye krav # Fordi en god designer alltid begynner på nytt om fredagen|Fordi det er en feil i figuren som burde vært rettet opp|Fordi den som tegner figuren, ikke fikk plass til flere piler # Å gå tilbake er en del av arbeidet, og ikke et nederlag. # Hva skjer når noe ikke virker? # steg:prove
`);
FIG.skisser = k => kol(F.skisse(k, 1), F.skisse(k, 3));
const doP = lesP(`
12 # Det er lurt å spørre den som skal bruke tingen. # Designeren vet alltid best hva andre trenger.
12 # En prototype kan være av papp. # En prototype må være helt ferdig.
123 # Feil i en modell kan lære deg noe. # Feil i en modell betyr at ideen er dårlig.
234 # Et godt krav kan prøves. # Et godt krav skal være så uklart som mulig.
234 # Du kan gå tilbake til skissene når testen går galt. # Når du har begynt å lage, er det for sent å endre.
345 # Den doble diamanten åpner og lukker to ganger. # Den doble diamanten åpner og lukker bare én gang.
345 # Universell utforming er bra for mange. # Universell utforming er bare for dem som er syke.
45 # Rammer som tid og penger kan gi nye ideer. # Rammer som tid og penger gjør design umulig.
`);
const doRek = rekkene(`
12 # Sett arbeidet i rekkefølge. # Spør hva brukeren trenger|Tegn mange ideer|Bygg en modell|La brukeren prøve|Gjør den bedre # Kan noen prøve før modellen finnes? # Forstå → ideer → modell → prøve → forbedre.
234 # Klassen skal lage bokstøtter til biblioteket. Hva er rekkefølgen? # Snakk med bibliotekaren|Skriv kravliste|Tegn minst seks skisser|Velg to og bygg dem i papp|Test med ekte bøker|Lag den beste i tre # Hva må du vite før du skriver krav? # Behov → krav → ideer → modeller → test → ferdig ting.
345 # Du leder en brukertest. Hva er rekkefølgen? # Forklar hva modellen er til|Be brukeren om å prøve|Se på uten å hjelpe|Spør hva som var vanskelig|Skriv ned hva du vil endre # Når lærer du mest: når du snakker, eller når du ser på? # Hjelper du for tidlig, får du ikke se hva som er uklart.
`);
const doTegn = tegnsel([
  { g: "1234", sp: "Oppdrag: **En elev mister alltid votten sin.** Tegn tre ulike løsninger, én i hvert felt.", o: { format: "liggende", farger: ["svart", "rød", "blå"], bunn: `<path d="M80 0V180M160 0V180" stroke="#b9b2a4" stroke-width="1.8"/>` }, sjekk: ["De tre er virkelig ulike", "Alle løser problemet", "Minst én er uventet"], hint: "Kan votten festes, si fra eller bli funnet igjen?", los: "Tråd gjennom ermene, klype på jakka, refleks som lyser, eller bare én vott med to rom … Velg den du ville prøvd først." },
  { g: "345", sp: "Oppdrag: **Lag et håndtak for en som har svake fingre.** Tegn formen, og sett piler med forklaring.", o: { format: "kvadrat", farger: ["svart", "oransje"] }, sjekk: ["Jeg har vist hvor hånden skal være", "Minst tre piler med forklaring", "Den kan brukes uten å klemme hardt"], hint: "Et tykt håndtak er lettere å holde enn et tynt.", los: "Prøv ideen med leire rundt en blyant eller en skje, og la noen kjenne på den." }
]);
sjette({
  id: "kh6-designoppdrag", kap: "Design, film og kode", navn: "Designoppdraget", ikon: "🧭", om: "Løs et problem for noen andre.",
  forklar: () => [
    { t: "En designer løser problemer for **noen andre**. Da må du først finne ut hva de trenger. Spør: «Vis meg hvordan du gjør det nå.»", f: F.designsteg({ her: "forsta" }) },
    { t: "**Den doble diamanten** viser arbeidet. Først åpner du og finner ut mye om problemet. Så velger du. Etterpå åpner du for mange løsninger, og velger igjen.", f: DIAMANT() },
    { t: "Skriv **krav** som kan prøves. «Den skal være fin» er vanskelig å måle. «Den skal kunne åpnes med én hånd» kan du teste." },
    { t: "Bygg en rask **prototype** i papp og teip. La noen prøve den mens du **ser på uten å hjelpe**. Det de strever med, er det viktigste du får vite." },
    { t: "Slik gir du tilbakemelding: Si hva som **virker**, **spør** om noe, og **foreslå én ting**.\n\n«Hanken er god. Hvorfor er bunnen rund? Hva om den var flat?»" },
    { t: "Tegn den beste ideen én gang til, med mål og forklaringer. Da kan andre være med på å bygge.", f: kol(F.skisse("ryggsekk", 1), F.skisse("ryggsekk", 3)) },
    { t: "**Lag selv:** Finn en ved skolen som har et lite problem i hverdagen. Lag en kravliste, seks skisser og en modell i papp. Bruk to økter på 60 minutter. Du har lyktes når den som skal bruke den, har **prøvd modellen**, og du har endret noe etterpå." }
  ],
  oppgave: blanding(["KKfhTDbqqqpt", "KKFhTDboqqqprt", "KKFGTTDqqqoprt", "KFeGTTDqqqqoprrt", "KFeGTTDqqqqprrt"], { K: doKrav, F: doFase.s, f: doFase.v, e: doFase.f, h: doTilb.v, G: doTilb.s, T: doTab, D: doDia, b: doBegr.p, o: doBegr.o, q: spm(doQ), p: sanne(doP, "Hvem er løsningen til?"), r: doRek, t: doTegn }),
  rask: raskAv(`
Den som skal bruke tingen # brukeren
Det løsningen må klare # krav
Enkel modell å prøve # prototype
La noen prøve # brukertest
Tilpasset kroppen # ergonomi
Første del av diamanten # oppdage
Andre del av diamanten # definere
Tredje del av diamanten # utvikle
Siste del av diamanten # levere
Mange ideer uten kritikk # idémyldring
`)
});

/* ---------- Digital modell ---------- */
FIG.maskin = k => F.bilde(k, { alt: "Bilde av en digital maskin" });
const moDel = delene("skriver3d", `
spole # spolen med tråd # Den holder på plasttråden. # 12345
dyse # dysen # Den smelter plasten og legger den ut. # 12345
lag # lagene # De bygger tingen nedenfra og opp. # 12345
plate # byggeplaten # Det første laget må feste seg godt her. # 12345
skinne # skinnene # De lar dysen flytte seg fram, tilbake og opp. # 2345
skjerm # skjermen # Den viser hvor langt utskriften er kommet. # 1234
`, { om: "3D-skriveren", hint: "Følg plasttråden fra rullen og ned til tingen." });
const moMask = kurvene(["3D-skriver", "Laserkutter", "Vinylkutter", "Broderimaskin"], `
0 # Et lite hus med rom inni # Skriveren bygger høyde, lag på lag. # 12345
0 # En knott til en skuff # Den er rund og må bygges i høyden. # 12345
0 # Et hengsel som mangler på en eske # En ny del kan tegnes og skrives ut. # 2345
1 # Tolv like biter av kryssfiner til et spill # Laseren brenner ut flate former av plater. # 12345
1 # Et bilde brent inn i en trefjøl # Laseren kan brenne lett i overflaten også. # 2345
1 # Flate deler av bølgepapp til en modell av skolen # Flate deler av en plate er laserens styrke. # 1234
2 # Et klistremerke med navnet ditt # Folie kuttes med en liten kniv, uten varme. # 12345
2 # Bokstaver av folie til et vindu # Kniven skjærer bare i folien. # 12345
2 # En sjablong av tynn folie # Den er flat, myk og skal kunne limes på. # 345
3 # Et merke av tråd på en lue # Maskinen syr etter tegningen. # 12345
3 # Initialene dine sydd på et håndkle # Tegningen gjøres om til sting. # 12345
3 # En blomst av sting på et tøynett # Her er tegningen laget av tråd. # 234
`, { sp: "Hvilken **digital maskin** passer best til jobben?", en: t => `**${pkt(t)}**\n\nHvilken digital maskin passer best?`, alle: k => `Hva lager du best med en **${k.toLowerCase().replace("3d", "3D")}**?`, hint: "Er det høyt, flatt og stivt, flatt og klistrete, eller laget av tråd?" });
const FORMER = R(`
en kopp # En sylinder, minus en smalere sylinder, pluss et håndtak
en terning med øyne # En kube, minus små kuler på sidene
et enkelt hus med dør # En boks, pluss et prisme på toppen, minus en smal boks
en nøkkelring med hull # En flat sylinder, minus en liten sylinder nær kanten
en iskrem i kjeks # En kjegle med spissen ned, pluss en kule på toppen
en tunnel gjennom et fjell # En kjegle, minus en liggende sylinder gjennom hele
et bord # En flat boks, pluss fire tynne bokser under
en snømann # Tre kuler av ulik størrelse, oppå hverandre
en blyantholder # En høy boks, minus en litt mindre boks ovenfra
en mutter # Et sekskantet prisme, minus en sylinder i midten
`);
const moForm = lista([
  { g: "12345", f: (n, r) => { const [x, ...f] = r.trekk(FORMER, 4); return { type: "valg", sp: `Du skal bygge **${x[0]}** i et 3D-program. Hvilke former bruker du?`, svar: x[1], feil: f.map(y => y[1]), hint: "**Pluss** betyr at du legger til en form. **Minus** betyr at formen skjærer bort noe.", losning: `${stor1(x[0])}: ${liten1(x[1])}. Nesten alt kan bygges av enkle former.` }; } },
  { g: "2345", f: (n, r) => { const l = r.trekk(FORMER, 3); return { type: "par", sp: "Koble tingen til **oppskriften** i 3D-programmet.", par: l.map(x => [stor1(x[0]), x[1]]), hint: "Pluss legger til, og minus skjærer bort.", losning: l.map(x => `**${stor1(x[0])}:** ${liten1(x[1])}.`).join("\n") }; } }
]);
const moSim = lista([
  { g: "1234", f: (n, r) => { const h = r.av([.1, .2, .4]), a = Math.round(20 / h); return { type: "sim", sim: "lagvis", sp: `Tingen er 20 mm høy. Still inn laghøyden så den får **${a} lag**.`, start: { lag: .3, overheng: 0, stotte: "uten" }, vis: ["lag"], avlesning: true, maal: { lag: [a, a] }, riktige: { lag: h, overheng: 0, stotte: "uten" }, hint: "Tynnere lag gir flere lag.", losning: `20 : ${tall(h)} = **${a} lag**. Tynne lag gir jevnere overflate, men tar lengre tid.` }; } }
]);
const LAGFIG = (kode, mork) => { const [w0, w1, h] = kode; const N = 14, a = []; for (let i = 0; i < N; i++) { const t = i / (N - 1), w = w0 + (w1 - w0) * t; a.push(`<rect x="${(75 - w / 2).toFixed(1)}" y="${(108 - (i + 1) * h / N * 1).toFixed(1)}" width="${w.toFixed(1)}" height="${(h / N).toFixed(1)}" rx="2.4" fill="#e8a13a" stroke="#a8661a" stroke-width=".9"/>`); } return a.join(""); };
const SKR = { sylinder: () => LAGFIG([52, 52, 84]), kjegle: () => LAGFIG([84, 10, 84]), trakt: () => LAGFIG([14, 96, 84]), port: () => `<rect x="24" y="40" width="22" height="68" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/><rect x="104" y="40" width="22" height="68" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/><rect x="24" y="22" width="102" height="18" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/>`, tbokstav: () => `<rect x="64" y="40" width="22" height="68" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/><rect x="18" y="20" width="114" height="20" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/>`, trapp: () => `<path d="M22 108V84H50V60H78V36H128V108Z" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/>`, pyramide: () => `<path d="M22 108L75 24L128 108Z" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/>`, vindu: () => `<path fill-rule="evenodd" d="M26 108V24H124V108ZM75 48L95 68L75 88L55 68Z" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/>`, gam: () => `<path d="M30 108V20H122V40H52V108Z" fill="#e8a13a" stroke="#a8661a" stroke-width="2"/>` };
const SKRF = (k, m = 150) => F.svg(150, 124, `<rect x="8" y="108" width="134" height="8" rx="2" fill="#5d6573"/>` + SKR[k](), { alt: "En form på byggeplaten, sett fra siden", maks: m });
const UTENST = ["sylinder", "kjegle", "trapp", "pyramide", "vindu"], MEDST = ["port", "tbokstav", "gam"];
FIG.skr = k => SKRF(k, 190);
const moSt = (n, r) => { const tr = r.av([true, false]), s = r.av(tr ? MEDST : UTENST), f = r.trekk(tr ? UTENST : MEDST, tr ? n < 3 ? 2 : 3 : n < 3 ? 2 : 3); return { type: "valg", sp: tr ? "Tingen skrives ut nedenfra, lag for lag. Hvilken form trenger **støtte** under seg?" : "Hvilken form kan skrives ut **uten støtte**?", svar: { f: SKRF(s) }, feil: f.map(k => ({ f: SKRF(k) })), liten: true, hint: "Skriveren kan ikke legge plast i løse lufta. Finnes det noe under hver del?", losning: tr ? "Den vannrette delen har bare luft under seg. Da må programmet bygge en støtte som du brekker av etterpå, eller du kan snu tingen." : "Hvert nytt lag ligger på laget under. Skrå kanter går bra så lenge de ikke heller for mye, omtrent 45 grader." }; };
const moRegn = lista([
  { g: "123", f: (n, r) => { const m = r.av([10, 20, 50]), v = m * r.hel(3, 12); return regnut(`Du lager en modell i målestokk **1 : ${m}**. Et bord er **${v} cm** langt i virkeligheten.\n\nHvor langt blir det i modellen?`, v / m, "cm", `I 1 : ${m} er alt ${m} ganger mindre.`, `${v} : ${m} = **${v / m} cm**.`, [[v * m, "Da ble modellen større enn bordet. Du må dele."]]); } },
  { g: "234", f: (n, r) => { const m = r.av([20, 50, 100]), c = r.hel(3, 14); return regnut(`På plantegningen i **1 : ${m}** er veggen **${c} cm**.\n\nHvor mange **meter** er den i virkeligheten?`, c * m / 100, "m", `Gang med ${m} først. Så gjør du om til meter.`, `${c} · ${m} = ${c * m} cm = **${tall(c * m / 100)} m**.`, [[c * m, "Det er i centimeter. 100 cm er 1 m."]]); } },
  { g: "2345", f: (n, r) => { const l = r.av([.1, .2]), h = r.av([10, 20, 30, 40, 50]); return regnut(`En ting er **${h} mm** høy. 3D-skriveren legger lag på **${tall(l)} mm**.\n\nHvor mange lag blir det?`, Math.round(h / l), "lag", `Hvor mange lag på ${tall(l)} mm er det i 1 mm?`, `På 1 mm er det ${Math.round(1 / l)} lag. ${h} · ${Math.round(1 / l)} = **${Math.round(h / l)} lag**.`); } },
  { g: "345", f: (n, r) => { const lag = r.av([60, 90, 120, 180, 240]), s = r.av([20, 30, 40]); return regnut(`Utskriften har **${lag} lag**, og hvert lag tar **${s} sekunder**.\n\nHvor mange minutter tar det?`, lag * s / 60, "min", "Finn sekundene først. Del så på 60.", `${lag} · ${s} = ${lag * s} sekunder. ${lag * s} : 60 = **${tall(lag * s / 60)} min**.`, [[lag * s, "Det er i sekunder."]]); } },
  { g: "45", f: (n, r) => { const s = r.av([2, 3, 5, 10]); return regnut(`Du gjør en kube **${s} ganger så stor** i alle retninger i 3D-programmet.\n\nHvor mange ganger så mye plass tar den?`, s ** 3, "ganger", "Den blir større i lengde, bredde og høyde.", `${s} · ${s} · ${s} = **${s ** 3}**. Derfor tar en litt større utskrift mye lengre tid.`, [[s, "Det er bare i én retning."], [s * s, "Du har glemt høyden."]]); } }
]);
const moBegr = begreper(`
målestokk # hvor mye større eller mindre modellen er enn det ekte # 12345
plantegning # et rom sett rett ovenfra # 1234
filament # tråden som 3D-skriveren smelter # 2345
støtte # midlertidig materiale under deler som henger # 2345
rotere # å snu en form på skjermen # 1234
skalere # å gjøre en form større eller mindre # 12345
gruppere # å sette sammen former så de flytter seg som én # 2345
overheng # en del som stikker ut uten noe under seg # 345
bibliotek # samling av ferdige former i programmet # 345
`);
const moQ = lesQ(`
12 # Hvorfor lager vi en **digital modell** før vi bygger? # Det er lett å endre den # Den kan holdes i hånden|Den blir ferdig uten at vi gjør noe|Da slipper vi å tenke på mål # Du kan flytte en vegg med ett trykk. I tre må du sage på nytt. # Hva er enklest å rette: en strek på skjermen eller en planke?
12 # Hva er en **plantegning**? # Et rom sett rett ovenfra # Et rom sett fra vinduet|En liste over møbler|En tegning av en hageplante # Tenk at du løfter av taket og ser ned. # Hvor står du når du tegner den?
123 # Hvorfor må du **ikke** ta på dysen rett etter utskrift? # Den er svært varm # Den er veldig skarp|Den er full av vann|Den kan bli skitten # Dysen er omtrent 200 grader når den arbeider. Vent, og spør en voksen. # Hva må til for å smelte plast? # maskin:skriver3d
123 # Hvordan lager **3D-skriveren** en ting? # Den legger til materiale, lag på lag # Den skjærer bort materiale med en fres|Den presser et ark mellom to plater|Den bøyer en plate til den får form # Saging og fresing tar bort. En 3D-skriver legger til, så det blir lite avkapp. # Kommer det mer eller mindre plast etter hvert? # maskin:skriver3d
234 # Hvorfor bør en ting til 3D-skriveren ha **flat bunn**? # Så det første laget sitter fast på platen # Så den ser mindre ut på skjermen|Så plasten slipper å bli smeltet|Så den kan flyte når den er ferdig # En kule har nesten ingen flate å stå på. Del den i to, og lim halvdelene sammen. # Hva skjer hvis tingen løsner midtveis?
234 # Hvorfor skal en **voksen** være ved laserkutteren hele tiden? # Papp og tre kan ta fyr # Maskinen kan bli for kald|Elevene kan bli for flinke|Tegningen kan bli borte # Laseren brenner seg gjennom materialet. Derfor er det lokk, avsug og brannslukker. # Hva lager laseren? # maskin:laserkutter
234 # Hvorfor må du vite nøyaktig hva slags **plast** det er før den legges i laserkutteren? # Noen typer gir giftig gass # Noen typer er for fine til å kuttes|Noen typer blir usynlige i lyset|Noen typer må vannes først # PVC og vinyl skal aldri i maskinen. Er dere usikre, lar dere være. # Hva blir til når plast brenner?
234 # Du finner en modell på nettet som du vil skrive ut. Hva må du sjekke? # Om det er lov å bruke den, og hvem som har laget den # Om den er tegnet på en mandag|Om den er eldre enn læreren|Om noen andre i klassen liker den # Mange deler modeller fritt, men ofte på vilkår av at navnet deres står der. # Hvem har gjort arbeidet?
345 # Utskriften viser små trapper på en **skrå flate**. Hva kan du gjøre? # Bruke tynnere lag # Bruke tykkere lag|Male bunnen svart|Gjøre tingen høyere # Tynne lag gir små trinn som nesten ikke synes, men utskriften tar lengre tid. # Hvor høyt er hvert trinn?
345 # En modell passer ikke sammen: Tappen er 10 mm, og hullet er også **10 mm**. Hva er lurt? # Gjøre hullet litt større enn tappen # Gjøre tappen litt større enn hullet|Skrive ut begge en gang til helt likt|Varme opp skriveren enda mer # Et lite mellomrom gjør at delene glir på plass. Hvor mye som trengs, er ulikt fra skriver til skriver. Skriv ut en liten prøve først. # Kan en ti millimeter tapp gli inn i et ti millimeter hull?
345 # Hvilken visning på skjermen viser best om en stol i 3D-modellen **svever** over gulvet? # Rett fra siden # Rett ovenfra|Rett nedenfra|Med alle farger slått av # Ovenfra ser alt ut til å stå på gulvet. Snu alltid modellen før du er ferdig. # Fra hvilken side ser du mellomrommet?
345 # Klassen vil vise en ny lekeplass til kommunen. Hva gir **digital modell** som et foto ikke kan gi? # Man kan se noe som ikke er bygd ennå # Man kan kjenne på materialet med hånden|Man får se nøyaktig hvordan folk vil like den|Man slipper å forklare hva man har tenkt # Dere kan også se den i øyehøyden til et barn. # Finnes lekeplassen ennå?
45 # Du skal lage **tolv like** brikker av kryssfiner. Hvorfor er laserkutter bedre enn 3D-skriver? # Den kutter flate former raskt og nøyaktig av samme plate # Den kan bygge brikkene høyere, lag på lag, uten støtte|Den bruker tråd av kryssfiner, som smelter ved lav varme|Den kan stå på alene hele natta uten at noen er til stede # Skriveren er best til former med høyde. Laseren er best til flate deler. # Er brikkene flate?
45 # Når er det bedre å lage modellen i **papp** enn på skjermen? # Når du vil kjenne på størrelsen med hendene # Når du vil endre alle målene på en gang|Når du skal sende den til en annen by i dag|Når du trenger femti nøyaktige kopier av den # Papp er raskt, og du merker om håndtaket passer. Mange designere bruker begge deler. # Hva kan ikke skjermen fortelle deg?
5 # Hvorfor blir **innsiden** av en 3D-utskrift ofte laget som et gitter? # Det gir styrke med mindre plast og tid # Det gjør at tingen kan tåle å bli kokt og stekt|Det er en feil som alle 3D-skrivere har fra fabrikken|Det gjør at tingen kan vokse etterpå # Trekanter og ruter inni holder veggene på plass. Det samme prinsippet finnes i fagverk og bølgepapp. # Hvor har du sett trekanter som bærer?
`);
const moP = lesP(`
12 # En digital modell kan snus og ses fra alle sider. # En digital modell kan bare ses forfra.
12 # 3D-skriveren bygger lag på lag. # 3D-skriveren skjærer tingen ut av en kloss.
123 # En plantegning er sett ovenfra. # En plantegning er sett fra siden.
234 # PVC skal aldri i laserkutteren. # All plast kan brukes i laserkutteren.
234 # Tynne lag gir jevnere overflate. # Tynne lag gjør utskriften raskere.
345 # Et rom blir mindre på arket i 1 : 50 enn i 1 : 20. # Et rom blir større på arket i 1 : 50 enn i 1 : 20.
345 # Støtte brekkes av når utskriften er ferdig. # Støtte er en del av den ferdige tingen.
45 # En vinylkutter bruker kniv, og ikke varme. # En vinylkutter smelter folien med en laser.
`);
const moRek = rekkene(`
123 # Fra idé til ferdig utskrift: Hva er rekkefølgen? # Tegn en skisse med mål|Bygg modellen i et 3D-program|Sjekk den fra alle sider|Lagre den og gjør klar utskriften|Skriv ut mens læreren passer på|Vent til den er kald, og løsne den # Hva må være ferdig før maskinen kan starte? # Skisse → modell → kontroll → klargjøring → utskrift → avkjøling.
2345 # Du skal lage en digital modell av rommet ditt. Hva er rekkefølgen? # Mål rommet|Tegn gulvet i riktig størrelse|Sett opp veggene|Lag hull til dør og vindu|Plasser møblene|Se på rommet i øyehøyde # Kan veggene stå før gulvet er tegnet? # Mål → gulv → vegger → åpninger → møbler → kontroll.
`);
const moTegn = tegnsel([
  { g: "1234", sp: "Du skal lage en **nøkkelring** i 3D-skriveren. Tegn den ovenfra i det første feltet og fra siden i det andre.", o: { format: "liggende", farger: ["svart", "blå"], bunn: `<path d="M120 0V180" stroke="#b9b2a4" stroke-width="1.8"/>` }, sjekk: ["Den har et hull til ringen", "Den er flat under", "Jeg har skrevet minst to mål"], hint: "Bruk enkle former: sirkel, firkant, stjerne.", los: "La det være minst 3 mm plast mellom hullet og kanten, ellers kan det ryke. Omtrent 3 mm tykkelse er ofte nok." },
  { g: "345", sp: "Tegn **plantegningen** til et drømmeklasserom. Hver rute er 1 meter.", o: { format: "liggende", farger: ["svart", "blå", "brun"], bunn: `<path d="${Array.from({ length: 11 }, (_, i) => `M${20 + i * 20} 10V170`).join("")}${Array.from({ length: 9 }, (_, i) => `M20 ${10 + i * 20}H220`).join("")}" stroke="#d3cbbb" stroke-width="1"/>` }, sjekk: ["Døra har en bue som viser hvor den slår", "Man kommer fram overalt", "Møblene har rimelig størrelse"], hint: "En pult er omtrent en halv meter bred. En dør er omtrent én meter.", los: "Tegn også hvor lyset kommer inn. Så kan du bygge det samme rommet i et 3D-program." }
]);
sjette({
  id: "kh6-modell", kap: "Design, film og kode", navn: "Digital modell", ikon: "🧊", om: "Bygg med former på skjermen.",
  forklar: () => [
    { t: "I et 3D-program bygger du med **enkle former**. **Pluss** setter dem sammen, og **minus** skjærer bort. En kopp er en sylinder minus en smalere sylinder.", f: F.svg(320, 120, `<g stroke="#2a4a66" stroke-width="2"><path d="M20 30V92A32 10 0 0 0 84 92V30Z" fill="#7fb2dd"/><ellipse cx="52" cy="30" rx="32" ry="10" fill="#b5d5ee"/><path d="M130 34V80A22 7 0 0 0 174 80V34Z" fill="#f2b49f" stroke="#a5482e" stroke-dasharray="5 4"/><ellipse cx="152" cy="34" rx="22" ry="7" fill="#f8d4c7" stroke="#a5482e" stroke-dasharray="5 4"/><path d="M222 30V92A32 10 0 0 0 286 92V30Z" fill="#7fb2dd"/><ellipse cx="254" cy="30" rx="32" ry="10" fill="#b5d5ee"/><ellipse cx="254" cy="31" rx="24" ry="7" fill="#3f6f99"/><path d="M286 44C312 42 312 80 286 78" fill="none" stroke-width="8"/><path d="M286 44C312 42 312 80 286 78" fill="none" stroke="#7fb2dd" stroke-width="4.500"/></g><g fill="currentColor" font-size="26" font-weight="700" text-anchor="middle"><text x="107" y="70">−</text><text x="198" y="70">=</text></g>`, { alt: "En sylinder minus en smalere sylinder blir en kopp", maks: 340 }) },
    { t: "Snu modellen og se den **fra alle sider**. Ovenfra kan alt se riktig ut, selv om stolen svever." },
    { t: "En **3D-skriver** smelter plasttråd og legger lag på lag. Dysen er svært varm. Trykk på delene.", f: F.bilde("skriver3d", { utforsk: true }) },
    { t: "Tynne lag gir jevn overflate, men tar tid. Heller formen mer enn omtrent 45 grader, trenger den **støtte**. Prøv.", f: F.sim("lagvis") },
    { t: "En **laserkutter** brenner ut flate deler. Lokket er lukket når den går, og en voksen er der hele tiden. Ukjent plast skal aldri i maskinen.", f: F.bilde("laserkutter", { alt: "En laserkutter med lokk og avsug" }) },
    { t: "Et rom tegnes ofte i 1 : 50 eller 1 : 20. I **1 : 50** er 1 cm på arket 50 cm i virkeligheten.", f: F.plantegning({ rom: [{ x: 0, y: 0, b: 5, h: 4, navn: "Verksted" }], dor: [{ x: 4, y: 4, vei: "opp", b: .9 }], vindu: [{ x: 2, y: 0, l: 2 }], mobler: [{ t: "bord", x: 2.5, y: 2 }], mal: "1:50" }) },
    { t: "**Lag selv:** Tegn en nøkkelring eller en liten hylle på papir med mål. Bygg den i et gratis 3D-program i nettleseren. Bruk 60 minutter. Du har lyktes når den er **flat under**, tålig tykk overalt og ser riktig ut fra alle sider." }
  ],
  oppgave: blanding(["DdKkFLSRqqqpt", "DdKkFFLSRbqqqprt", "DgKFFLSRoqqqprt", "GgeFFSRRLoqqqprrt", "GgeFFSRRoqqqqprrt"], { D: moDel.t, d: moDel.s, g: moDel.g, G: moDel.j, K: moMask.s, k: moMask.v, e: moMask.f, F: moForm, L: moSim, S: moSt, R: moRegn, b: moBegr.p, o: moBegr.o, q: spm(moQ), p: sanne(moP, "Hva skjer på skjermen, og hva skjer i maskinen?"), r: moRek, t: moTegn }),
  rask: raskAv(`
Bygger lag på lag # 3D-skriver
Brenner med lys # laserkutter
Skjærer folie med kniv # vinylkutter
Syr etter tegning # broderimaskin
Rom sett ovenfra # plantegning
Gjøre større eller mindre # skalere
Snu en form # rotere
100 cm i 1 : 10 # 10 cm
200 cm i 1 : 50 # 4 cm
50 cm i 1 : 5 # 10 cm
Holder overhenget oppe # støtte
`)
});

/* ---------- Tegninger som lever ---------- */
const BANE = (l, m = 300) => F.svg(300, 74, `<path d="M14 58H286" stroke="#8d95a5" stroke-width="2"/>` + l.map((u, i) => `<circle cx="${(24 + u * 252).toFixed(1)}" cy="42" r="14" fill="#e4572e" fill-opacity="${i === l.length - 1 ? 1 : .32}" stroke="#a5341a" stroke-width="1.6"/>`).join(""), { alt: "Flere tegninger av samme ball ved siden av hverandre, fra venstre mot høyre", maks: m });
const EASE = { "jevn fart": u => u, "raskere og raskere": u => u * u, "saktere og saktere": u => 1 - (1 - u) * (1 - u), "sakte i starten og slutten": u => u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u) };
const BANEN = (k, m, N = 6) => BANE(Array.from({ length: N }, (_, i) => EASE[k](i / (N - 1))), m);
FIG.bane = k => BANEN(Object.keys(EASE)[+k]);
const anBane = (n, r) => { const l = Object.keys(EASE).slice(0, n < 3 ? 3 : 4), [x, ...f] = r.trekk(l, l.length), N = r.av([6, 7, 8]); return r.av([0, 1]) ? { type: "valg", sp: "Ballen går fra venstre mot høyre, med ett bilde for hver tegning. Hvordan beveger den seg?", fig: BANEN(x, 330, N), svar: stor1(x), feil: f.map(stor1), hint: "Bildene vises like lenge. Langt mellom to tegninger betyr stor fart.", losning: `**${stor1(x)}.** Tett mellom tegningene er sakte, og langt mellom dem er fort.` } : { type: "valg", sp: `Ballen går fra venstre mot høyre. Hvilken rekke viser **${x}**?`, svar: { f: BANEN(x, 300, N) }, feil: f.map(k => ({ f: BANEN(k, 300, N) })), hint: "Hvor er det tettest mellom tegningene? Der går ballen saktest.", losning: "Når alle bildene vises like lenge, bestemmer avstanden farten." }; };
const anSim = lista([
  { g: "123", f: (n, r) => { const m = r.hel(2, 9), motiv = r.av(["ball", "figur"]); return { type: "sim", sim: "mellomtegning", sp: `Filmen skal ha **${m + 2} tegninger** til sammen. Husk at de to hovedtegningene er med.`, start: { motiv, n: m > 4 ? 1 : 8, fart: "jevn", ps: 6 }, vis: ["n"], avlesning: true, maal: { antall: [m + 2, m + 2] }, riktige: { motiv, n: m, fart: "jevn", ps: 6 }, hint: "Mellomtegninger + 2 hovedtegninger = alle tegningene.", losning: `${m + 2} − 2 = **${m} mellomtegninger**.` }; } },
  { g: "2345", f: (n, r) => { const ps = r.av([2, 4, 8, 10]), t = ps === 10 ? 1 : ps === 8 ? 1 : ps === 4 ? r.av([1, 2]) : r.av([2, 3, 4]), a = ps * t; return { type: "sim", sim: "mellomtegning", sp: `Bevegelsen skal vare i nøyaktig **${t} ${t > 1 ? "sekunder" : "sekund"}** med **${a} tegninger**. Still inn begge deler.`, start: { motiv: "ball", n: a - 2 === 1 ? 5 : 1, fart: "jevn", ps: 24 }, vis: ["n", "ps"], avlesning: true, maal: { antall: [a, a], tid: [t - .001, t + .001] }, riktige: { motiv: "ball", n: a - 2, fart: "jevn", ps }, hint: `Hvor mange tegninger må vises hvert sekund når ${a} skal rekke i ${t} s?`, losning: `${a} : ${t} = **${ps} bilder i sekundet**, og ${a} − 2 = **${a - 2} mellomtegninger**.` }; } }
]);
const anSlag = kurvene(["Tegnefilm", "Stop motion", "Vanlig film"], `
0 # Du tegner en fugl tolv ganger med små forandringer # Hvert bilde er en ny tegning. # 12345
0 # En blafrebok med en ball som spretter # Tegningene blir levende når du blar fort. # 12345
0 # Du tegner på et nettbrett og ser forrige tegning svakt gjennom # Hver rute er tegnet for seg. # 2345
1 # Du flytter en leirefigur litt mellom hvert foto # Tingene er ekte og blir flyttet for hånd. # 12345
1 # Brikker som ser ut til å gå av seg selv over bordet # Du tar ett bilde for hver lille flytting. # 12345
1 # En dukke med ledd som bøyes litt for hvert bilde # Dette kalles også dukkefilm. # 2345
1 # Papirfigurer som skyves på en plate under kameraet # Kameraet står stille, og bitene flyttes. # 345
2 # Du filmer en venn som hopper # Kameraet tar mange bilder i sekundet mens det skjer. # 12345
2 # Du filmer regnet på et vindu # Bevegelsen skjer av seg selv foran kameraet. # 12345
2 # To skuespillere snakker sammen mens kameraet går # Opptaket går uten stopp. # 2345
`, { sp: "Hva slags **film** er det?", en: t => `**${pkt(t)}**\n\nHva slags film er det?`, alle: k => `Hva er **${k.toLowerCase()}**?`, hint: "Skjer bevegelsen av seg selv, eller må noen tegne eller flytte for hvert bilde?" });
const anRegn = lista([
  { g: "123", f: (n, r) => { const s = r.hel(2, 9), b = r.av(n < 3 ? [5, 10] : [6, 8, 12]); return regnut(`Du lager en stop motion-film med **${b} bilder i sekundet**. Den skal vare i **${s} sekunder**.\n\nHvor mange bilder må du ta?`, s * b, "bilder", "Hvor mange bilder går med på ett sekund?", `${s} · ${b} = **${s * b} bilder**.`, [[s + b, "Du må gange, for det går med like mange bilder hvert sekund."]]); } },
  { g: "234", f: (n, r) => { const b = r.av([8, 10, 12]), s = r.hel(3, 10); return regnut(`Gruppa har tatt **${b * s} bilder**. De viser ${b} bilder i sekundet.\n\nHvor mange sekunder varer filmen?`, s, "sekunder", "Hvor mange grupper blir det?", `${b * s} : ${b} = **${s} sekunder**.`); } },
  { g: "345", f: (n, r) => { const s = r.av([2, 3, 5, 10]); return regnut(`Vanlig film har **24 bilder i sekundet**. I tegnefilm brukes ofte hver tegning i **to** bilder.\n\nHvor mange tegninger trengs til ${s} sekunder?`, 12 * s, "tegninger", "Hvor mange ulike tegninger blir det på ett sekund?", `24 : 2 = 12 tegninger i sekundet. ${s} · 12 = **${12 * s}**.`, [[24 * s, "Så mange bilder er det, men hver tegning brukes to ganger."]]); } },
  { g: "345", f: (n, r) => { const cm = r.av([24, 30, 36, 48]), s = r.av([2, 3]), b = r.av([6, 12]), k = cm / (s * b); if (!Number.isInteger(k * 2)) return regnut(`En bil skal kjøre **24 cm** på **2 sekunder**. Dere tar **6 bilder** i sekundet.\n\nHvor mange centimeter flyttes bilen mellom hvert bilde?`, 2, "cm", "Finn først hvor mange bilder det blir.", "2 · 6 = 12 bilder. 24 : 12 = **2 cm**."); return regnut(`En lekebil skal kjøre **${cm} cm** på **${s} sekunder**. Dere tar **${b} bilder** i sekundet.\n\nHvor mange centimeter flyttes bilen for hvert bilde?`, k, "cm", "Finn først hvor mange bilder det blir.", `${s} · ${b} = ${s * b} bilder. ${cm} : ${s * b} = **${tall(k)} cm**. Flytter dere mer, går bilen fortere.`); } }
]);
const MANUS = {
  ballong: [[{ bak: "ute", folk: [{ x: 90, hvem: 1, ting: "ballong", gjor: "baerer", munn: "ler" }] }, { bak: "fart", folk: [{ x: 70, hvem: 1, gjor: "overrasket" }], lyd: ["SVISJ!", 136, 50, 24] }, { bak: "ute", folk: [{ x: 60, hvem: 1, gjor: "peker" }], boble: { t: "Der oppe!", slag: "rop", x: 126, y: 40, til: [80, 84] } }, { bak: "ute", folk: [{ x: 60, hvem: 1, gjor: "jubel" }, { x: 146, hvem: 2, ting: "ballong", gjor: "baerer" }] }], "Noen holder en ballong. Vinden tar den. Ballongen blir oppdaget. En venn har fanget den."],
  gave: [[{ bak: "inne", folk: [{ x: 100, hvem: 0 }], lyd: ["BANK!", 66, 52, 25] }, { bak: "inne", folk: [{ x: 60, hvem: 0, gjor: "overrasket" }, { x: 144, hvem: 3, ting: "gave", gjor: "baerer", speil: true }] }, { bak: "inne", folk: [{ x: 60, hvem: 0, ting: "gave", gjor: "baerer" }, { x: 144, hvem: 3, speil: true }], boble: { t: "Til meg?", x: 96, y: 36, til: [70, 84] } }, { bak: "inne", folk: [{ x: 60, hvem: 0, ting: "bok", gjor: "baerer", munn: "ler" }, { x: 144, hvem: 3, gjor: "jubel", speil: true }] }], "Det banker. En venn kommer med en gave. Gaven bytter hender. Det var en bok inni."],
  skog: [[{ bak: "skog", tekst: "I skogen …", folk: [{ x: 100, hvem: 2, gjor: "loper" }] }, { bak: "skog", folk: [{ x: 60, hvem: 2, gjor: "overrasket" }], lyd: ["KNEKK", 134, 74, 22] }, { bak: "skog", folk: [{ x: 60, hvem: 2 }], boble: { t: "Hvem der?", slag: "hvisk", x: 116, y: 40, til: [74, 86] } }, { bak: "skog", folk: [{ x: 50, hvem: 2, munn: "ler" }], hund: 140, hundspeil: true, lyd: ["VOFF!", 132, 60, 26] }], "Noen løper i skogen. Det knekker i en kvist. «Hvem der?» Det var bare en hund."]
};
const RUTEN = (k, i) => F.tegneserie(MANUS[k][0], { rekke: [i], maks: 170 });
// To ruter som ikke passer inn: en med feil person, og en med feil sted
const BRUDD = (k, i) => { const R0 = MANUS[k][0][i], T = o => F.tegneserie([{ ...R0, ...o }], { maks: 170 }), ny = { ballong: 3, gave: 1, skog: 0 }[k]; return [T({ folk: R0.folk.map((p, j) => j ? p : { ...p, hvem: ny }) }), T({ bak: { inne: "skog", ute: "inne", fart: "inne", skog: "inne" }[R0.bak] })]; };
const anManus = (n, r) => { const k = r.av(Object.keys(MANUS)); return r.av([0, 0, 1]) && n > 1 ? (() => { const i = r.hel(1, 3); return { type: "valg", sp: `I bildemanuset mangler rute **${i + 1}**. Hvilken passer der?`, fig: `<div style="display:flex;gap:6px;justify-content:center">${[1, 2, 3, 4].map(j => `<div style="flex:1;min-width:0;max-width:120px">${j === i + 1 ? F.svg(200, 200, `<rect x="4" y="4" width="192" height="192" rx="6" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="9 7"/><text x="100" y="124" text-anchor="middle" font-size="70" font-weight="700" fill="currentColor">?</text>`, { alt: "Ruten som mangler" }) : F.tegneserie(MANUS[k][0], { rekke: [j], maks: 120 })}</div>`).join("")}</div>`, svar: { f: RUTEN(k, i + 1) }, feil: BRUDD(k, i).map(f => ({ f })), liten: true, hint: "Samme person og samme sted? Se på håret, klærne og bakgrunnen.", losning: `Slik går historien: ${MANUS[k][1]} I de to andre er personen eller stedet byttet ut. At ting er like fra bilde til bilde, kalles **kontinuitet**.` }; })() : { type: "rekke", sp: "Legg rutene i **bildemanuset** i riktig rekkefølge.", svar: [1, 2, 3, 4].map(i => ({ f: RUTEN(k, i) })), hint: "Hva er begynnelsen, hva skjer, og hvordan slutter det?", losning: MANUS[k][1] }; };
const anBegr = begreper(`
animasjon # mange enkeltbilder som ser ut som bevegelse # 12345
stop motion # film der ekte ting flyttes litt mellom hvert foto # 12345
bildemanus # filmen tegnet rute for rute før opptak # 12345
hovedtegning # tegning som viser starten eller slutten på en bevegelse # 2345
mellomtegning # tegning som fyller ut mellom to viktige stillinger # 2345
klipp # å sette sammen opptak i en rekkefølge # 12345
kryssklipp # å hoppe mellom to ting som skjer samtidig # 345
kontinuitet # at ting er like fra bilde til bilde # 345
stativ # det som holder kameraet stille # 1234
lydeffekt # lyd som er lagt til for å støtte bildet # 1234
`);
const anQ = lesQ(`
12 # Hvorfor ser en tegnefilm ut som den **beveger seg**? # Mange nesten like bilder vises fort etter hverandre # Tegningene er laget med maling som kan flytte seg|Skjermen rister litt hele tiden|Hvert bilde blir vist i ett helt minutt # Øyet og hjernen binder bildene sammen til en bevegelse. # Hva skjer når du blar fort i en blafrebok?
12 # Hvorfor bør kameraet stå på **stativ** når du lager stop motion? # Så bare figurene flytter seg # Så bildene får sterkere farger|Så figurene blir tyngre|Så filmen blir kortere # Rister kameraet, ser det ut som om hele verden hopper. # Hva skal være likt fra bilde til bilde?
123 # Hva er et **bildemanus** godt til? # Å planlegge filmen før opptaket # Å vise fram filmen på en stor skjerm|Å lagre lyden til filmen|Å finne ut hva filmen har kostet # Der bestemmer dere hva som skal være i bildet, og hva som skjer. # Når er det lettest å gjøre om på noe?
123 # Du vil at leirefiguren skal gå **saktere**. Hva gjør du? # Flytter den kortere mellom hvert bilde # Flytter den lenger mellom hvert bilde|Tar bilde fra lenger unna|Bruker mørkere leire # Korte steg og flere bilder gir rolig bevegelse. # Hvor langt kommer den på ett sekund?
234 # Brødrene Lumière viste film for publikum i Paris i **1895**. Hva var spesielt? # Det regnes ofte som den første kinoframvisningen # Det var den første filmen med farger og musikk|Det var den første tegnefilmen i verden|Det var den første filmen som varte i to timer # De viste ti korte filmer 28. desember. Hver var under ett minutt lang. # Hva gjør vi fortsatt sammen i en sal?
234 # Ballen er tegnet tett i tett til venstre og langt fra hverandre til høyre. Den går mot høyre. Hva **skjer**? # Den øker farten # Den bremser|Den går jevnt|Den ruller tilbake # Tegningene vises like lenge. Da blir farten større når avstanden blir større. # Hvor flytter ballen seg mest per bilde? # bane:1
234 # Figuren hadde rød lue i forrige bilde, og nå er lua **borte**. Hva kalles feilen? # Brudd på kontinuiteten # Feil på stativet|For mange mellomtegninger|For få hovedtegninger # Ta et foto av oppsettet før pausen, så kan dere stille alt likt igjen. # Hva skulle vært likt fra bilde til bilde?
234 # Du legger en **«boing»-lyd** på en ball som treffer bakken. Når må lyden komme? # Akkurat når ballen treffer # Litt før ballen slippes|Når ballen er på det høyeste|Etter at ballen har stoppet # Når lyd og bilde treffer samtidig, tror vi på det. # Når høres støtet i virkeligheten?
345 # To opptak vises om hverandre: en katt som **sniker**, og en mus som **spiser**. Hva får seeren til å føle? # At noe snart kommer til å skje # At filmen er ferdig og kan slås av|At katten og musa er i hvert sitt land|At begge dyrene sover hele dagen # Det heter kryssklipp. Vi vet mer enn musa, og det gir spenning. # Hva vet du som musa ikke vet?
345 # To figurer snakker sammen. I ett klipp ser det plutselig ut som de ser **samme vei**. Hva har skjedd? # Kameraet har byttet side av den tenkte linja mellom dem # Kameraet har stått på stativ i begge opptakene|Figurene har byttet klær mellom de to opptakene|Lyden har kommet litt før bildet # Tenk en linje mellom de to, og hold kameraet på samme side. Det kalles 180-gradersregelen. # Hvor sto kameraet i de to opptakene?
345 # Hvilket råd gir mest **spenst** i en ball som spretter? # Klem den litt flat når den treffer, og strekk den i farten # Hold den helt rund, og la den stå stille lenge på bakken|Tegn den mindre og mindre til den er borte|Bytt farge på ballen hver gang den treffer # Det kalles «klem og strekk», eller «squash and stretch» på engelsk. Når ballen blir flatere, må den også bli bredere, ellers ser det ut som om den krymper. # Hva gjør en myk ball mot gulvet?
345 # Vil du at en håndbevegelse skal se **naturlig** ut, hvor legger du tegningene tettest? # I starten og slutten # Midt i bevegelsen|Like tett overalt|Bare i slutten # Armer og bein må få opp farten først og bremse til slutt. # Starter armen din med full fart?
45 # Filmen er for **kjedelig** i midten. Hva er en god ting å prøve? # Klippe bort noe som ikke fører historien videre # Spille hele filmen to ganger etter hverandre|Legge til et minutt til med det samme bildet|Fjerne slutten, så den varer kortere # Korte klipp gir fart, og lange gir ro. Prøv å klippe og se på den igjen. # Hva ville du ikke ha savnet?
45 # Hvorfor lager mange tegnefilmer **hovedtegningene** først? # Da vet man hvor bevegelsen starter og slutter # Da slipper man å tegne mellom dem etterpå|Da blir alle tegningene like store|Da trengs det ingen plan eller manus # Så fylles det ut med mellomtegninger. Rekker man ikke alt, har man likevel det viktigste. # Hva må være bestemt før du kan fylle ut?
5 # Klassen vil ha en **kjent sang** i filmen som skal på nettsiden til skolen. Hva er riktig? # Spørre om lov, eller lage lyden selv # Bruke den, fordi filmen er laget på en skole|Bruke den, hvis de skriver «ikke min sang»|Bruke den, hvis den er kortere enn ett minutt # Den som har laget musikken, bestemmer over den. Egne lyder er ofte morsommere. # Hvem har laget sangen?
`);
const anP = lesP(`
12 # En film er mange stillbilder etter hverandre. # En film er ett bilde som flytter på seg.
12 # I stop motion flytter du tingen litt mellom hvert foto. # I stop motion filmer du uten stopp.
123 # Et bildemanus lages før opptaket. # Et bildemanus lages når filmen er ferdig.
234 # Kort avstand mellom tegningene gir sakte bevegelse. # Kort avstand mellom tegningene gir rask bevegelse.
234 # Vanlig film har 24 bilder i sekundet. # Vanlig film har ett bilde i sekundet.
345 # Kryssklipp viser to ting som skjer samtidig. # Kryssklipp betyr at filmen spilles baklengs.
345 # Korte klipp kan gi mer fart i filmen. # Korte klipp gjør alltid filmen roligere.
45 # Hovedtegningene viser de viktigste stillingene. # Hovedtegningene er de tegningene som blir kastet.
`);
const anRek = rekkene(`
123 # Klassen lager stop motion. Hva er rekkefølgen? # Finn på en kort historie|Tegn et bildemanus|Lag figurer og bakgrunn|Ta ett bilde for hver flytting|Sett sammen bildene|Legg på lyd # Hva må dere ha før dere kan ta bilder? # Idé → bildemanus → figurer → foto → redigering → lyd.
345 # Du skal tegne en arm som vinker. Hva gjør du først? # Tegn stillingen til venstre|Tegn stillingen til høyre|Tegn den midterste stillingen|Fyll ut med flere mellomtegninger|Spill av og juster avstanden # Hva er de viktigste tegningene? # Hovedtegningene først, så den i midten, så resten.
`);
const anTegn = tegnsel([
  { g: "1234", sp: "Tegn et **bildemanus** i fire ruter: En ting på pulten din våkner til liv.", o: { format: "liggende", farger: ["svart", "rød", "blå"], bunn: `<path d="M120 0V180M0 90H240" stroke="#b9b2a4" stroke-width="1.8"/>` }, sjekk: ["Første rute viser hvor vi er", "Noe forandrer seg", "Siste rute er en slutt"], hint: "Hva vil tingen? Hva er i veien?", los: "Tell bildene: Skal filmen vare i 8 sekunder med 10 bilder i sekundet, trenger du 80 bilder." },
  { g: "345", sp: "De to hovedtegningene viser en blomst som spretter opp. Tegn **tre mellomtegninger**.", o: { format: "liggende", farger: ["svart", "grønn", "rød"], bunn: `<path d="M48 0V180M96 0V180M144 0V180M192 0V180" stroke="#d3cbbb" stroke-width="1.4"/><path d="M0 160H240" stroke="#8d6b45" stroke-width="2"/><path d="M24 160V148" stroke="#3f9a5e" stroke-width="3"/><circle cx="24" cy="146" r="3" fill="#3f9a5e"/><path d="M216 160V70M216 130Q200 126 198 112Q214 114 216 130M216 116Q230 112 233 98Q218 100 216 116" stroke="#3f9a5e" stroke-width="3" fill="#8cc99e"/><g fill="#e4572e"><circle cx="216" cy="56" r="7"/><circle cx="205" cy="64" r="7"/><circle cx="227" cy="64" r="7"/><circle cx="209" cy="76" r="7"/><circle cx="223" cy="76" r="7"/></g><circle cx="216" cy="67" r="6" fill="#ffd23f"/>` }, sjekk: ["Den blir høyere for hvert bilde", "Knoppen åpner seg litt etter litt", "Jeg har valgt hvor det går fort og sakte"], hint: "Tegn den midterste først.", los: "Er stilken nesten like høy i de to siste, bremser den mykt på slutten." }
]);
sjette({
  id: "kh6-animasjon", kap: "Design, film og kode", navn: "Tegninger som lever", ikon: "🎞️", om: "Lag tegnefilm og stop motion.",
  forklar: () => [
    { t: "**Animasjon** er mange bilder med små forandringer. Vises de fort nok, ser det ut som bevegelse. Spill av.", f: F.bilderekke("blomst", { spill: true }) },
    { t: "Tegn først **hovedtegningene**: starten og slutten. Så fyller du ut med **mellomtegninger**. Prøv å endre antallet.", f: F.sim("mellomtegning") },
    { t: "Tett mellom tegningene er **sakte**. Langt mellom dem er **fort**. Her øker ballen farten.", f: BANEN("raskere og raskere", 330) },
    { t: "I **stop motion** flytter du ekte ting litt mellom hvert foto. Kameraet må stå helt stille på et stativ. Lyset må også være likt." },
    { t: "Et **bildemanus** er filmen tegnet rute for rute. Da ser dere om historien henger sammen før dere begynner.", f: F.tegneserie(MANUS.gave[0], { maks: 340 }) },
    { t: "Vanlig film har **24 bilder i sekundet**. Til stop motion på skolen er 8 til 12 nok.\n\n5 sekunder · 10 bilder = 50 bilder" },
    { t: "**Lag selv:** En stop motion-film på 5 sekunder med noe fra pennalet. Bruk nettbrett på stativ og 60 minutter. Du har lyktes når tingen ser ut til å **ville noe**, og filmen har en tydelig slutt." }
  ],
  oppgave: blanding(["BMMKkSRbqqqpt", "BBMMKkSRbqqqprt", "BBMKfSSRRoqqqprt", "BBMfSSRRoqqqqprrt", "BBMfSSRRoqqqqprrt"], { B: anBane, M: anManus, K: anSlag.s, k: anSlag.v, f: anSlag.f, S: anSim, R: anRegn, b: anBegr.p, o: anBegr.o, q: spm(anQ), p: sanne(anP, "Tenk på enkeltbildene."), r: anRek, t: anTegn }),
  rask: raskAv(`
Filmen tegnet i ruter # bildemanus
Ekte ting flyttes litt # stop motion
Holder kameraet stille # stativ
Fyller ut bevegelsen # mellomtegning
Starten og slutten # hovedtegning
To ting samtidig # kryssklipp
Bilder per sekund på kino # 24
3 s med 10 bilder per s # 30 bilder
4 s med 12 bilder per s # 48 bilder
Sette sammen opptak # klippe
Første kinovisning # 1895
`)
});

/* ---------- Kunst som svarer ---------- */
const KO = {
  prikker: "gjenta 24 { til midten; snu tilfeldig 10 200; hopp tilfeldig 10 120; farge tilfeldig; sirkel 22 }",
  trykk: "hvis berørt { til finger; farge rød; stjerne 60 }",
  trykkf: "hvis berørt { til finger; farge tilfeldig; sirkel tilfeldig 20 90 }",
  kant: "gjenta 30 { gå 30; snu 20; hvis kant { til midten } }",
  ring: "hvis berørt { til finger; gjenta 8 { farge blå; sirkel 20; hopp 40; snu 45 } }",
  rett: "gjenta 6 { farge blå; firkant 30; hopp 40 }"
};
FIG.kode = k => F.kodebilde({ start: KO[k], vis: "kode" });
FIG.bildet = k => F.kodebilde({ start: KO[k], vis: "bilde" });
const inDel = delene("mikrokort", `
lys # lysdiodene # De kan vise bilder og tall med små lys. # 12345
knapp # knappen # Den merker at noen trykker. # 12345
sensor # sensoren # Den måler for eksempel lys, varme eller bevegelse. # 12345
hjerne # mikrokontrolleren # Den kjører programmet. # 12345
pinner # tilkoblingen # Her fester du klemmer eller ledende tråd. # 2345
strom # strømmen # Den kommer inn her fra et batteri eller en kabel. # 1234
`, { om: "kretskortet", hint: "Kortet får inn noe, tenker og gir ut noe. Hvor i den kjeden er delen?" });
const inInn = kurvene(["Inngang", "Utgang"], `
0 # Knapp som noen trykker på # Kortet får vite noe. # 12345
0 # Lyssensor # Den måler hvor lyst det er. # 12345
0 # Mikrofon # Den tar imot lyd. # 12345
0 # Bevegelsessensor # Den merker at noen går forbi. # 12345
0 # Skjerm som merker fingeren # Selve trykket er informasjon inn. # 345
0 # Temperaturmåler # Den forteller hvor varmt det er. # 2345
0 # Kamera som ser etter en bevegelse # Kameraet gir programmet noe å reagere på. # 345
1 # Lysdiode som blinker # Kortet viser noe. # 12345
1 # Høyttaler som spiller en tone # Kortet lager lyd. # 12345
1 # Motor som snurrer en vifte # Kortet får noe til å bevege seg. # 12345
1 # Skjerm som bytter bilde # Noe endrer seg for den som ser på. # 1234
1 # Et hjerte av små lys # Lysene er svaret fra kortet. # 1234
1 # En liten motor som løfter en vinge # Bevegelse er noe som kommer ut. # 2345
`, { sp: "**Inngang** er det kortet får vite. **Utgang** er det kortet gjør. Sorter.", en: t => `**${stor1(t)}**\n\nEr det inngang eller utgang?`, alle: k => `Hva er **${k.toLowerCase()}** på et kort?`, hint: "Får kortet vite noe, eller gjør det noe?" });
const HVISSA = R(`
det blir mørkt i rommet # tenn lysene i maleriet
noen klapper # skrem fuglen, så den letter
noen trykker på den røde knappen # gjør bakgrunnen rød
det er stille i ti sekunder # la figuren sovne
to personer holder hverandre i hånden # la to figurer gi hverandre en klem
temperaturen går under null # tegn snø på vinduet
figuren kommer til kanten # snu og gå tilbake
kortet blir ristet # bland alle brikkene
noen går forbi # la øynene i bildet følge etter
`);
const inHvis = lista([
  { g: "12345", f: (n, r) => { const l = r.trekk(HVISSA, n < 3 ? 3 : 4); return { type: "par", sp: "Koble **hvis** til det **så** som passer best.", par: l.map(x => ["Hvis " + x[0], "så " + x[1]]), hint: "Hvilken handling henger naturlig sammen med det som blir målt?", losning: l.map(x => `Hvis ${x[0]}, så ${x[1]}.`).join("\n") }; } },
  { g: "2345", f: (n, r) => { const S = { "Lyssensor": [0], "Mikrofon": [1, 3], "Knapp": [2], "Temperaturmåler": [5], "Bevegelsessensor inni kortet": [7], "Sensor som merker folk i rommet": [8] }, k = r.av(Object.keys(S)), i = r.av(S[k]), f = r.trekk(Object.keys(S).filter(x => x !== k && !(x === "Bevegelsessensor inni kortet" && k === "Sensor som merker folk i rommet") && !(k === "Bevegelsessensor inni kortet" && x === "Sensor som merker folk i rommet")), 3); return { type: "valg", sp: `Regelen er: «**Hvis ${HVISSA[i][0]}**, så ${HVISSA[i][1]}.»\n\nHvilken inngang trenger kunstverket?`, svar: k, feil: f, hint: "Hva må kortet kunne merke eller måle?", losning: `${k} er riktig, for kortet må få vite at ${HVISSA[i][0]}.` }; } }
]);
const F2 = ["rød", "blå", "grønn", "oransje", "fiolett", "turkis"];
const inTilf = (n, r) => { const f = r.av(F2), a = r.av([10, 12, 16]), v = r.av([90, 100, 110]), form = r.av(["sirkel", "firkant", "stjerne"]), h = r.av([50, 60, 70]), K = { fast: [`farge ${f}; gjenta ${a} { ${form} 26; hopp ${h}; snu ${v} }`, "Alt er bestemt på forhånd. Bildet blir likt hver gang."], farge: [`gjenta ${a} { farge tilfeldig; ${form} 26; hopp ${h}; snu ${v} }`, "Bare **fargen** trekkes ut. Formene er like store og står på faste steder."], str: [`farge ${f}; gjenta ${a} { ${form} tilfeldig 8 60; hopp ${h}; snu ${v} }`, "Bare **størrelsen** trekkes ut."], sted: [`farge ${f}; gjenta ${a} { til midten; snu tilfeldig 20 340; hopp tilfeldig 10 120; ${form} 26 }`, "Bare **stedet** trekkes ut. Fargen og størrelsen er bestemt."] }, l = r.trekk(Object.keys(K), 3), omv = r.av([true, false]); return { type: "kodebilde", slag: "velg", omvendt: omv, sp: omv ? "Hva kan programmet ha tegnet?" : "Hvilket program kan ha tegnet bildet?", svar: K[l[0]][0], feil: [K[l[1]][0], K[l[2]][0]], hint: "Se etter hva som varierer: fargen, størrelsen eller stedet.", losning: K[l[0]][1] }; };
const inKant = (n, r) => { const f = r.av(F2), a = `farge ${f}; gjenta 7 { gå 40; hvis kant { til midten; snu 50 } }`, b = `farge ${f}; gjenta 7 { gå 40; hvis kant { til midten; snu 90 } }`, c = `farge ${f}; gjenta 12 { gå 40; hvis kant { til midten; snu 50 } }`, d = `farge ${f}; gjenta 12 { gå 40; hvis kant { til midten; snu 90 } }`, L = [[a, "sju"], [b, "sju"], [c, "tolv"], [d, "tolv"]], [x, ...y] = r.trekk(L, 3), omv = r.av([true, false]); return { type: "kodebilde", slag: "velg", omvendt: omv, sp: omv ? "Pennen starter i midten og går oppover. Hvilket bilde tegner programmet?" : "Hvilket program tegnet bildet?", svar: x[0], feil: y.map(z => z[0]), hint: "Når pennen kommer til kanten, hopper den til midten og snur. Tell strekene, og se på vinkelen.", losning: `Løkka går ${x[1]} ganger, og fire steg rekker til kanten. Hver gang pennen er utenfor, begynner den i midten igjen og går i en ny retning.` }; };
const inFeil = (n, r) => { const f = r.av(F2), g = r.av(F2.filter(x => x !== f)), a = r.av([5, 6, 8]), V = [
  [`farge ${f}; gjenta ${a} { stjerne 40; hopp 70; snu ${360 / a} }`, `farge ${f}; gjenta ${a} { stjerne 12; hopp 70; snu ${360 / a} }`, "Stjernene skal være større. Tallet etter «stjerne» bestemmer størrelsen."],
  [`farge ${f}; gjenta 7 { gå 40; hvis kant { til midten; snu 90 } }`, `farge ${f}; gjenta 7 { gå 40; hvis kant { til midten; snu 45 } }`, "Etter at pennen har vært i kanten, skal den snu **90 grader**."],
  [`farge ${f}; gjenta ${a} { firkant 30; hopp 70; snu ${360 / a} }`, `farge ${f}; gjenta ${a} { sirkel 30; hopp 70; snu ${360 / a} }`, "Formen skulle vært en **firkant**."],
  [`tykk 10; farge ${f}; gjenta 3 { gå 90; snu 120 }`, `tykk 2; farge ${f}; gjenta 3 { gå 90; snu 120 }`, "Streken skal være tykkere."],
  [`farge ${f}; sirkel 150; farge ${g}; stjerne 80`, `farge ${f}; sirkel 150; farge ${f}; stjerne 80`, `Stjernen forsvinner når den har samme farge som sirkelen. Den skal være **${g}**.`]
]; const [svar, kode, los] = r.av(V); return { type: "kodebilde", slag: "feil", sp: "Bildet skulle sett ut som målet. **Én blokk** er feil. Finn den.", kode, svar, hint: "Hva er ulikt: formen, størrelsen, fargen eller vinkelen?", losning: los }; };
const inLag = (n, r) => { const f = r.av(F2), g = r.av(F2.filter(x => x !== f)), a = r.av([4, 5, 6, 8]), [start, svar, los] = r.av([
  [`farge ${f}; gjenta 2 { sirkel 40; hopp 60; snu ${360 / a} }`, `farge ${f}; gjenta ${a} { sirkel 40; hopp 60; snu ${360 / a} }`, `Løkka må gå **${a} ganger** før ringen er hel.`],
  [`farge ${f}; sirkel 60; farge ${g}; sirkel 40`, `farge ${f}; sirkel 160; farge ${g}; sirkel 40`, "Den første sirkelen ligger bakerst. Den må være **160**."],
  [`farge ${f}; gjenta 7 { gå 40; hvis kant { til midten; snu 30 } }`, `farge ${f}; gjenta 7 { gå 40; hvis kant { til midten; snu 90 } }`, "Vinkelen etter kanten må være **90 grader**."],
  [`farge ${f}; gjenta 5 { firkant 40; hopp 20 }`, `farge ${f}; gjenta 5 { firkant 40; hopp 50 }`, "Firkantene må flyttes **50** steg, så de ikke ligger oppå hverandre."]
]); return { type: "kodebilde", slag: "lag", sp: "Endre **ett tall**, så bildet ditt blir likt målet.", start, svar, hint: "Kjør programmet, og sammenlign med målet. Hvilken blokk bestemmer det som er ulikt?", losning: los }; };
const inRegn = lista([
  { g: "123", f: (n, r) => { const a = r.hel(3, 9), b = r.hel(2, 6); return regnut(`Et kunstverk tegner **${a} stjerner** hver gang noen klapper. Folk klapper **${b} ganger**.\n\nHvor mange stjerner er det nå?`, a * b, "stjerner", "Regelen kjøres én gang for hvert klapp.", `${b} · ${a} = **${a * b}**.`, [[a + b, "Hvert klapp gir like mange nye stjerner. Du må gange."]]); } },
  { g: "234", f: (n, r) => { const p = r.av([4, 5, 10]), l = p * r.hel(2, 6); return regnut(`En teller starter på 0. **Hvis noen går forbi, øk telleren med 1.** Når telleren er ${p}, endres bildet, og telleren går tilbake til 0.\n\n${l} personer går forbi. Hvor mange ganger endres bildet?`, l / p, "ganger", `Bildet endres for hver ${p}. person.`, `${l} : ${p} = **${l / p}**.`); } },
  { g: "345", f: (n, r) => { const f = r.hel(2, 5), s = r.hel(2, 4), m = r.hel(2, 4); return regnut(`Programmet trekker tilfeldig mellom **${f} farger**, **${s} former** og **${m} størrelser**.\n\nHvor mange ulike figurer kan det lage?`, f * s * m, "figurer", "Hver farge kan ha alle formene, og hver av dem kan ha alle størrelsene.", `${f} · ${s} · ${m} = **${f * s * m}**.`, [[f + s + m, "Du må gange, for alt kan kombineres med alt."]]); } },
  { g: "45", f: (n, r) => { const p = r.av([4, 5, 6, 10]), s = p * r.hel(3, 9); return regnut(`Et lys er på i ${tall(p / 2)} sekunder og av i ${tall(p / 2)} sekunder, om og om igjen.\n\nHvor mange ganger tennes det på ${s} sekunder?`, s / p, "ganger", "Hvor lang tid tar én runde med på og av?", `Én runde: ${tall(p / 2)} + ${tall(p / 2)} = ${p} sekunder. ${s} : ${p} = **${s / p}**.`); } }
]);
const inBegr = begreper(`
interaktiv # reagerer på det noen gjør # 12345
vilkår # en regel med hvis og så # 12345
løkke # noe programmet gjør om igjen # 1234
sensor # del som måler noe i omgivelsene # 12345
inngang # det kortet får vite # 2345
utgang # det kortet gjør # 2345
lysdiode # liten del som lyser # 1234
installasjon # kunst du kan gå rundt i # 2345
kortslutning # når strømmen tar en snarvei # 345
variabel # en boks i programmet som husker et tall # 345
feilsøke # å lete etter hvorfor noe ikke virker # 345
`);
FIG.krets = f => F.krets_tekstil(f === "ok" ? { paa: true } : { feil: f });
const inQ = lesQ(`
12 # Hva betyr det at et kunstverk er **interaktivt**? # At det svarer på noe du gjør # At det henger på en vegg|At det er malt av to personer|At det bare kan ses om natta # Du trykker, går, snakker eller danser, og verket forandrer seg. # Hva skjer hvis du klapper?
12 # Hva skjer når noen **trykker** på bildet? # En rød stjerne kommer der fingeren er # En rød stjerne kommer alltid i midten|Hele bildet blir rødt|Alle stjernene blir borte # «til finger» flytter pennen dit noen trykker. # Les blokkene ovenfra og ned. # kode:trykk
123 # Hva skjer hvis **ingen** trykker på bildet? # Ingenting blir tegnet # Det kommer en stjerne i midten|Det kommer stjerner hele tiden|Programmet blir slettet # Alt ligger inni «hvis berørt». Da venter programmet på et trykk. # Hva må være sant for at det skal tegnes? # kode:trykk
123 # Hvorfor bruker vi **batteri** og aldri strøm fra veggen når vi lager lys i tekstil? # Strøm fra veggen er livsfarlig # Strøm fra veggen er for svak|Batterier lyser i flere farger|Ledningen passer ikke til bildet # Et lite batteri på 3 volt gir nok lys til lysdioder. # Hva kan skje med kroppen?
234 # Hva er annerledes hver gang noen trykker? # Fargen og størrelsen # Formen og antallet|Bare fargen|Ingenting # Begge trekkes tilfeldig. Formen er alltid en sirkel. # Finn alle steder der det står «tilfeldig». # kode:trykkf
234 # Lyset virker ikke. Hva er **galt** i kretsen? # Trådene krysser hverandre, så strømmen tar en snarvei # Batteriet er for stort til stoffet|Det mangler et tredje lys|Stoffet har feil farge # Det heter kortslutning. Trådene fra pluss og minus må aldri ta på hverandre. # Følg de to trådene med fingeren. # krets:kort
234 # Kretsen er riktig sydd, men lyset er **snudd**. Hvorfor lyser det ikke? # Strømmen kan bare gå én vei gjennom en lysdiode # Lyset må varmes opp i ti minutter først|Tråden må være rød på den ene siden|Batteriet virker bare når det er mørkt # Pluss på lyset skal kobles til pluss på batteriet. # Hva er annerledes enn i en krets som virker? # krets:snudd
234 # Du har laget et bilde som lager lyd når noen går forbi. Det piper **hele tiden**. Hva sjekker du først? # Om sensoren er stilt inn for følsomt # Om bildet henger i riktig ramme|Om lyden er fra riktig land|Om noen liker lyden # Kanskje merker den gardinen eller seg selv. Endre én ting, og prøv igjen. # Hva får kortet til å tro at noen går forbi?
345 # Hva gjør «**hvis kant**» i programmet? # Sender pennen til midten når den er utenfor bildet # Tegner en ramme langs kanten av bildet|Stopper programmet for godt ved kanten|Gjør kanten på formene tykkere # Uten den regelen ville pennen ha fortsatt langt utenfor. # Hva står inni blokka? # kode:kant
345 # Hva er forskjellen på en **løkke** og et **vilkår**? # En løkke gjentar, og et vilkår sjekker om noe er sant # En løkke sjekker, og et vilkår gjentar noe mange ganger|En løkke er for lyd, og et vilkår er for farger|Det er ingen forskjell når programmet er kort # «gjenta 8» er en løkke. «hvis berørt» er et vilkår. I dette programmet er begge brukt. # Hvilket ord hører til hver av dem? # kode:ring
345 # En installasjon lyser når noen **danser** foran den. Hvem er med på å skape verket? # Både den som laget reglene, og den som danser # Bare den som eier lampene i rommet|Bare den som har sydd kablene inn|Ingen, for maskinen gjør alt helt alene # Kunstneren bestemmer hva som er mulig. Publikum bestemmer hva som skjer akkurat nå. # Ville det skjedd noe uten danseren?
345 # Du filmer publikum for at verket skal reagere. Hva må du huske? # Si fra, og ikke lagre bilder av folk uten lov # Skjule kameraet så godt at ingen ser det|Lagre alle opptak, i tilfelle noen vil se dem|Bare filme når det er helt mørkt i rommet # Ofte holder det med en bevegelsessensor. Den vet at noen er der, men ikke hvem. # Trenger verket å vite hvem de er?
45 # Hvorfor prøver du programmet med **små biter** om gangen? # Da vet du hvilken bit som gir feilen # Da bruker maskinen mindre strøm hele dagen|Da slipper du å ha en plan for verket|Da kan ingen andre se hva du har laget # Lys først, så knapp, så begge sammen. # Hva er lettest å lete i?
45 # En gruppe vil at bildet skal være **overraskende**, men ikke bare rot. Hva er et godt grep? # La noe være tilfeldig og noe være fast # La absolutt alt være tilfeldig hele tiden|La alt være likt hver gang programmet kjøres|Fjerne alle farger, former og regler # Faste farger og tilfeldige steder kan gi et bilde som henger sammen. # Hva ville du ha holdt fast?
45 # Kunstverket skal stå i gangen i en **uke**. Hva må gruppa tenke på som ikke gjelder for en test på fem minutter? # Batteri, slitasje og folk som gjør noe uventet # At programmet må skrives på nytt hver time|At fargene må godkjennes av alle foreldrene|At ingen må få lov til å ta på det # Fest ledningene godt, og ha en plan for lading. # Hva skjer når tusen hender har trykket?
5 # Et program sier: «**Hvis telleren er større enn 10, bytt bilde.**» Bildet skal byttes når den tiende personen kommer. Hva er feil? # Det må stå «større enn 9» eller «lik 10» # Telleren må begynne på 100 og telle ned til null|Det må være ti ulike bilder i programmet|Hvis kan ikke brukes sammen med tall # Når telleren er akkurat 10, er den ikke større enn 10. Slike feil er vanlige, så prøv alltid grensen. # Er ti større enn ti?
`);
const inP = lesP(`
12 # Et interaktivt verk reagerer på folk. # Et interaktivt verk er alltid likt.
12 # En knapp gir beskjed til programmet. # En knapp er bare til pynt på kortet.
123 # Vi bruker batteri til lys i tekstil. # Vi bruker strøm fra veggen til lys i tekstil.
234 # En lysdiode må snus riktig vei. # En lysdiode virker samme hvilken vei den står.
234 # En sensor måler noe. # En sensor lager lys.
345 # Pluss og minus må ikke komme borti hverandre i kretsen. # Pluss og minus må sys oppå hverandre i kretsen.
345 # Kode kan prøves og rettes mange ganger. # Kode må være riktig første gang.
45 # Publikum kan være med på å skape verket. # Publikum kan bare stå stille og se på.
`);
const inRek = rekkene(`
123 # Hva skjer når noen klapper foran lydbildet? Sett det i rekkefølge. # Noen klapper|Mikrofonen fanger lyden|Programmet sjekker om lyden er høy nok|Kortet gir beskjed til lysene|Lysene blinker # Hva må skje før kortet kan bestemme seg? # Inngang → program → utgang.
345 # Klassen skal lage et bilde som svarer. Hva er rekkefølgen? # Bestem hva publikum skal gjøre|Bestem hva bildet skal svare|Skriv regelen med hvis og så|Prøv regelen med ett lys|Bygg bildet rundt kortet|La noen prøve uten forklaring # Hva er opplevelsen dere vil gi? # Handling → svar → regel → test → bygg → brukertest.
`);
const inTegn = tegnsel([
  { g: "1234", sp: "Tegn et kunstverk som **svarer**. Vis til venstre hva noen gjør, og til høyre hva som skjer.", o: { format: "liggende", farger: ["svart", "rød", "blå", "gul"], bunn: `<path d="M120 0V180" stroke="#b9b2a4" stroke-width="1.8"/><path d="M106 90H134M126 82L134 90L126 98" stroke="#8d95a5" stroke-width="3" fill="none"/>` }, sjekk: ["Man skjønner hva publikum skal gjøre", "Noe forandrer seg tydelig", "Jeg kan si regelen med hvis og så"], hint: "Klappe, trykke, blåse, gå forbi, legge hånden på …", los: "Si regelen høyt: «Hvis … så …». Kan den sies kort, kan den også programmeres." },
  { g: "345", sp: "Tegn kretsen til et **bilde med lys** på stoff: batteri, bryter og to lys.", o: { format: "liggende", farger: ["rød", "blå", "svart"] }, sjekk: ["Rød strek fra pluss og blå strek fra minus", "Strekene krysser ikke hverandre", "Bryteren sitter på den ene streken"], hint: "Legg de to strekene som skinner, og sett lysene mellom dem.", los: "Når begge lysene ligger mellom de to skinnene, lyser det ene selv om det andre løsner." }
]);
sjette({
  id: "kh6-interaktiv", kap: "Design, film og kode", navn: "Kunst som svarer", ikon: "✨", om: "Programmer bilder og ting som reagerer.",
  forklar: () => [
    { t: "**Interaktiv** kunst reagerer på deg. Kjør programmet, og **trykk på bildet**.", f: F.kodebilde({ start: KO.trykkf }) },
    { t: "«Hvis … så …» er et **vilkår**. Programmet sjekker om noe er sant. Er det ikke det, hopper det over.\n\n**Hvis** noen klapper, **så** letter fuglen." },
    { t: "Uten «hvis kant» forsvinner pennen ut av bildet. Med vilkåret begynner den på nytt i midten.", f: F.kodebilde({ start: "farge fiolett; gjenta 7 { gå 40; hvis kant { til midten; snu 50 } }" }) },
    { t: "Et lite **kretskort** får noe inn, tenker og gir noe ut. Trykk på delene.", f: F.bilde("mikrokort", { utforsk: true }) },
    { t: "Lys kan sys fast med **ledende tråd**. Tråden fra pluss og tråden fra minus må aldri ta på hverandre. Bruk batteri, aldri strøm fra veggen.", f: F.krets_tekstil({ paa: true }) },
    { t: "La noe være **tilfeldig** og noe være **fast**. Da blir bildet nytt hver gang og henger likevel sammen.", f: F.kodebilde({ start: KO.prikker }) },
    { t: "**Lag selv:** Lag et bilde i papp med et kretskort bak, eller et program på skjermen, som svarer på **én** ting publikum gjør. Bruk to økter på 60 minutter. Du har lyktes når en som ikke har fått forklaring, **finner ut av det selv**." }
  ],
  oppgave: blanding(["DsIiHTLRbqqqpt", "DsIiHTLKRbqqqprt", "sIHHTKLRoqqqprt", "gUHTTKKELRoqqqqprrt", "gUHTTKKELRoqqqqprrt"], { D: inDel.t, s: inDel.s, g: inDel.g, I: inInn.s, i: inInn.v, U: inInn.f, H: inHvis, T: inTilf, K: inKant, E: inFeil, L: inLag, R: inRegn, b: inBegr.p, o: inBegr.o, q: spm(inQ), p: sanne(inP, "Hva går inn, og hva kommer ut?"), r: inRek, t: inTegn }),
  rask: raskAv(`
Reagerer på folk # interaktiv
Hvis … så … # vilkår
Gjør noe om igjen # løkke
Måler noe # sensor
Liten del som lyser # lysdiode
Strømmen tar snarvei # kortslutning
Knapp på kortet # inngang
Høyttaler på kortet # utgang
Maskinen trekker lodd # tilfeldig
Lete etter feil # feilsøke
Trygg strøm til tekstil # batteri
`)
});
}
