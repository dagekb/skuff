/* Biologi 2, del 2: genregulering, genteknologi, etikk og arv. Formatet står i OPPSKRIFT.md. */
{
/* ---------- Hjelpere (de samme står i biologi-13.js, biologi-13b.js og biologi-13c.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i fig)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # vanlig misforståelse (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter («=» når det bare er én; uten feltet spørres det aldri om å skrive ordet)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring # hint          A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring # hint                 M  grad # spørsmål # setning|*riktig setning|… # forklaring # hint
   S  [{ g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }]   D  [{ g, b: bilde, k: { del: "hva delen gjør" }, o: valg }]
      I D kan i: [deler] stå for dem man aldri blir bedt om å trykke på, u: { del: [andre] } for dem som ikke kan trykkes når «del» er svaret, og v på samme måte for dem som aldri er feilsvar (når de også er riktige).
   L  [{ g, tittel, tekst, fig, q: linjer som i Q uten grad }]: tekster og forsøk med flere spørsmål      X  [[grader, vekt, (r, n) => oppgave], …] */
const W = String.raw, rader = s => (s || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => /^[a-zæøå][A-Z]/.test(s) ? s : s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må komme aller først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av alternativene.", merk: "Les alt før du trykker.", tekst: "Begrepet er forklart i innledningen til temaet.", trykk: "Tenk på formen og plassen til delen.", tall: "Skriv opp hva du vet, og hva du skal finne." };
const enQ = (r, x, fig = {}) => { const [, sp, svar, feil, los, hint, fg] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || HINT[fl ? "flervalg" : "valg"], losning: los, ...(fg ? { fig: fig[fg]() } : {}) }; };
const delnavn = (b, k) => { const s = BILDER[b].deler[k][0]; return b === "reindrift" ? s.replace("\n", " (") + ")" : s.replace(/-\n/g, "").replace(/\n/g, " "); };
const bio = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), D = o.D || [], S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask);
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2)), med = (l, n) => l.filter(x => x.g.includes(n));
  const lag = {
    q: (r, n) => enQ(r, r.av(paa(Q, n)), o.fig),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k), los = f.slice(0, k === 1 ? 3 : 9).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })); return k === 1 ? { type: "valg", sp: `Hvilken påstand ${o.tema} stemmer?`, svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: los } : { type: "flervalg", sp: `Velg alle påstandene ${o.tema} som stemmer.`, riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: los }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv fagbegrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3], hint: x[4] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => { const i = p.indexOf(" = "); return [p.slice(0, i).trim(), p.slice(i + 3).trim()]; }), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2], hint: x[3] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3], hint: x[4] }; },
    s: (r, n) => { const s = r.av(med(S, n)), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t); return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(stor(t[2]))}`.replace(/([.!?»])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") }; },
    // Tegningene: trykk på en del, eller si hva delen med spørsmålstegn heter eller gjør
    d: (r, n) => {
      const x = r.av(med(D, n)), l = Object.keys(x.k), k = r.av(l), nv = delnavn(x.b, k), om = x.k[k], t = r.tall(), los = `**${stor(nv)}**: ${pkt(om)}`, f = r.trekk(l.filter(y => y !== k && !((x.v || {})[k] || []).includes(y)), 3), fig = () => F.bilde(x.b, { ...x.o, spor: k }), ikke = (x.i || []).includes(k), ut = (x.u || {})[k], bl = ut ? { blant: Object.keys(BILDER[x.b].deler).filter(y => !ut.includes(y)) } : {};
      if (!ikke && n < 3 && t < .45) return { type: "trykk", sp: `Finn dette på tegningen, og trykk på det: **${stor(nv)}**`, bilde: x.b, svar: k, ...bl, ...(x.o ? { o: x.o } : {}), losning: [{ t: los, f: F.bilde(x.b, { ...x.o, navn: [k], lys: [k] }) }] };
      if (f.length > 1 && (ikke ? t < .5 : n < 3 ? t < .8 : t < .25)) return { type: "valg", sp: "Hva heter delen med spørsmålstegnet?", fig: fig(), svar: nv, feil: f.map(y => delnavn(x.b, y)), losning: los };
      if (f.length > 1 && (ikke || t < .55)) return { type: "valg", sp: "Hva passer best om delen med spørsmålstegnet?", fig: fig(), svar: om, feil: f.map(y => x.k[y]), losning: los };
      return { type: "trykk", sp: `Trykk på delen som passer til beskrivelsen:\n\n«${pkt(om)}»`, bilde: x.b, svar: k, ...bl, ...(x.o ? { o: x.o } : {}), losning: [{ t: los, f: F.bilde(x.b, { ...x.o, navn: [k], lys: [k] }) }] };
    },
    l: (r, n) => { const x = r.av(med(o.L, n)); return { passasje: { tittel: x.tittel, tekst: x.tekst, fig: x.fig && x.fig() }, deler: rader(x.q).map(q => enQ(r, ["0", ...q], o.fig)) }; }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.2, "p", nar(P, n)], [n < 3 ? 1.5 : .8, "b", B], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [.9, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.3, "s", med(S, n)], [2.2, "d", med(D, n)], [1, "l", med(o.L || [], n)]].filter(x => x[2].length).map(x => [x[0], lag[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, R: _r, A: _a, Y: _y, M: _m, S: _s, D: _d, L: _l, X: _x, rask: _k, tema: _t, fig: _f, ...f } = o;
  ferdighet({ fag: "biologi", trinn: 13, kap: "Biologi 2", ...f, id: "bi2-" + o.id, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Genotyper med hevet skrift: G("XHXh") og G("IAi")
const G = s => "$" + (/^[XY]/.test(s) ? s.match(/X(?![XY])[A-Za-z]|X|Y/g) : s.match(/I[AB]|i/g)).map(a => a.length > 1 ? `${a[0]}^{${a[1]}}` : a).join("") + "$";
const pst = (x, d = 0) => tall(Math.round(x * 100 * 10 ** d) / 10 ** d) + " %", avr = (x, d = 0) => Math.round(x * 10 ** d + 1e-9) / 10 ** d;
// Koordinatsystem med biologiske akser
const graf = o => F.graf({ b: 370, h: 230, rute: true, ...o });
// Søyler med feilfelt (gjennomsnitt ± standardavvik): [[navn, snitt, sd], …]
const stolper = (data, { enhet = "", maks, steg, b = 380, h = 230 } = {}) => {
  const topp0 = maks || Math.max(...data.map(d => d[1] + d[2])), st = steg || [1, 2, 5, 10, 20, 25, 50, 100, 200].find(s => topp0 / s <= 6), topp = Math.ceil(topp0 / st) * st, y = v => h - 36 - v / topp * (h - 66), w = (b - 60) / data.length; let s = "";
  for (let v = 0; v <= topp + 1e-9; v += st) s += `<path d="M46 ${rd(y(v))}H${b - 6}" stroke="${FARGE.ink}" stroke-width="1" opacity=".2"/>` + F.tx(40, y(v) + 5, tall(v), { s: 13, a: "end", v: 600 });
  data.forEach(([n, m, sd], i) => { const x = 52 + (i + .5) * w; s += A.voks(`<rect x="${rd(x - w * .27)}" y="${rd(y(m))}" width="${rd(w * .54)}" height="${rd(y(0) - y(m))}" rx="4" fill="${fv(["bla", "oransje", "gronn", "lilla"][i % 4])}" stroke="#1d1a2f" stroke-width="2"/>`, "opp", .2 + i * .2) + A.vis(F.linje(x, y(m + sd), x, y(m - sd), { b: 2.6 }) + F.linje(x - 9, y(m + sd), x + 9, y(m + sd), { b: 2.6 }) + F.linje(x - 9, y(m - sd), x + 9, y(m - sd), { b: 2.6 }), .8 + i * .2) + F.tx(x, h - 14, n, { s: 14, v: 600 }); });
  return F.svg(b, h, s + F.linje(46, y(0), b - 6, y(0), { b: 2.5 }) + F.tx(6, 14, enhet, { s: 13, a: "start", v: 600 }), { alt: "Søyler med feilfelt", maks: 480 });
};

/* ---------- 5. Gener på og av, og genteknologi ---------- */
// Bakterier med ulike feil i lac-operonet: [beskrivelse, er genene på uten laktose, på med laktose, hvorfor]
const LAC = [["Vanlig bakterie", 0, 1, "Repressoren sitter på operatoren til laktosen fjerner den"], ["Repressor som ikke kan feste seg til operatoren", 1, 1, "Repressoren er laget feil og får ikke grep om DNA-et"], ["Repressor som ikke kan binde laktose", 0, 0, "Laktosen klarer ikke å fjerne repressoren"], ["Operator som repressoren ikke kjenner igjen", 1, 1, "Repressoren er i orden, men stedet den skal sitte, er endret"], ["Promotor som er ødelagt", 0, 0, "RNA-polymerasen mangler et sted å feste seg"], ["Regulatorgenet mangler", 1, 1, "Det blir ikke laget noen repressor i det hele tatt"], ["RNA-polymerasen virker ikke", 0, 0, "Enzymet som skal lese genene, er ødelagt"]];
bio({
  id: "genregulering", navn: "Hvordan gener slås av og på", ikon: "🎚️", om: "Lac-operonet, transkripsjonsfaktorer og epigenetikk.", tema: "om genregulering",
  forklar: () => [
    { t: "Cellene i hornhinnen i øyet og cellene i leveren din har **det samme DNA-et**. Likevel er de ene gjennomsiktige og de andre fulle av enzymer. Hvordan er det mulig? De bruker **ulike gener**. Tenk på en by der alle hus har det samme strømnettet, men ikke de samme lampene på. Å styre lampene heter **genregulering**.", f: F.bilde("stamceller", { navn: ["stam", "nerve", "muskel", "hud"] }) },
    { t: "Det enkleste eksempelet er en bakterie i tarmen. Den kan bryte ned melkesukker (**laktose**), men det koster energi å lage enzymene. Derfor lages de bare når det *er* laktose. Genene ligger etter hverandre med felles bryter. En slik gruppe heter et **operon**. Trykk på delene, og finn **operatoren** og **repressoren**.", f: F.bilde("genregulering", { utforsk: true }) },
    { t: "**Uten laktose:** Repressoren sitter på operatoren og stenger veien for RNA-polymerasen. Genene er **av**.\n**Med laktose:** Et stoff laget av laktosen fester seg til repressoren, så den endrer form og slipper taket. Veien er fri, og genene er **på**.\nNår laktosen er brukt opp, setter repressoren seg på plass igjen." },
    { t: "Hos planter og dyr er det mer innviklet. **Transkripsjonsfaktorer** er proteiner som fester seg nær genet. Noen hjelper RNA-polymerasen i gang (aktivatorer), andre bremser. Hvert gen har mange slike brytere, og det er *kombinasjonen* som avgjør om genet leses. Hormoner som testosteron og kortisol virker ved å endre dette." },
    { t: "**Pakkingen** betyr også mye. Trykk på delene. **Metylgrupper** på DNA-et og tett pakking gjør at genet er av. **Acetylgrupper** på histonene løsner pakkingen, og genet kan leses. Slike merker heter **epigenetikk**: Basene er uendret, men bruken er endret.", f: F.bilde("epigenetikk", { utforsk: true }) },
    { t: "Merkene kopieres når cellen deler seg. Derfor blir en levercelle til to leverceller. En kropp har altså ett genom, men mange **epigenomer**. Kosthold, stress og røyking kan påvirke merkene. Det meste blir visket ut når det lages kjønnsceller, så hvor mye som arves hos mennesker, er omdiskutert." },
    { t: "Et synlig eksempel: Katter med tre farger er nesten alltid hunner. Genet for svart eller oransje pels sitter på X-kromosomet. Hos hunner slås ett av de to X-kromosomene av tidlig i fosterlivet, og det er **tilfeldig hvilket** i hver celle. Derfor blir pelsen flekkete." },
    { t: "Regulering skjer på flere trinn: om genet leses, hvordan RNA-et spleises, hvor lenge mRNA-et varer, og om proteinet blir slått på.\n\n**Husk:** Nesten alle cellene dine har alle genene, men de bruker bare noen. **Vanlig feil:** Celler blir ikke ulike fordi de *mister* gener.", f: F.flyt(["Leses genet?", "Spleising", "Hvor lenge varer mRNA?", "Er proteinet aktivt?"], { ring: false }) }
  ],
  D: [
    { g: "1234", b: "genregulering", k: { repressor: "Et protein som stenger veien for avlesing", operator: "Bryteren der det stengende proteinet kan sitte", promotor: "Stedet der RNA-polymerasen fester seg", regulator: "Genet som gir det stengende proteinet", laktose: "Får det stengende proteinet til å slippe taket", polymerase: "Leser genene og lager mRNA når veien er fri", enzym: "Bryter ned melkesukkeret" } },
    { g: "2345", b: "epigenetikk", u: { histon: ["tett"], apen: ["histon", "acetyl", "polymerase", "mrna"], tett: ["metyl"] }, k: { metyl: "Merke på DNA-et som oftest slår genet av", tett: "Området der genene ikke kan leses", histon: "Proteiner som DNA-et er surret rundt", acetyl: "Merke på histonene som løsner pakkingen", apen: "Området der genet kan leses" } }
  ],
  Q: `
1 # Hvorfor er en nervecelle og en hudcelle fra samme person så ulike? # De bruker ulike gener # De har ulikt DNA ~ Nesten alle kroppscellene har det samme DNA-et.|Nervecellen har mistet genene for hud ~ Genene er der, men er slått av.|De kommer fra hver sin forelder # Genregulering bestemmer hvilke gener som er på i hver celletype. # Har de ulik oppskriftsbok, eller bruker de ulike oppskrifter?
1 # Hva gjør en repressor? # Hindrer at et gen blir lest # Øker farten på transkripsjonen ~ Det gjør en aktivator.|Klipper ut introner|Kopierer DNA # «Repress» betyr å holde nede. # Den er en brems.
12 # Hvor fester RNA-polymerasen seg? # På promotoren # På operatoren ~ Der sitter repressoren.|På ribosomet|På stoppkodonet # Promotoren er startstedet foran genet. # Hva kommer foran genet?
12 # Hva skjer med lac-operonet når det **ikke** er laktose til stede? # Repressoren stenger, og enzymene lages ikke # Enzymene lages på forhånd|DNA-et brytes ned|Repressoren blir ødelagt # Bakterien sparer energi ved å la være å lage enzymer den ikke trenger. # Trenger bakterien enzymene nå?
2 # Hva er **epigenetikk**? # Merker som endrer bruken av gener uten å endre basene # Endringer i rekkefølgen av baser ~ Det er mutasjoner.|Læren om nye arter|Kopiering av gener i laboratoriet # Metylgrupper og acetylgrupper er slike merker. # «Epi» betyr oppå.
2 # Hva skjer som regel når det festes mange metylgrupper ved et gen? # Genet blir slått av # Genet blir lest raskere|Genet blir borte|Genet får nye baser # Metylgruppene hindrer avlesing og fører til tettere pakking. # Slipper enzymene til når DNA-et er pakket tett?
23 # Hva er fordelen for bakterien ved at de tre lac-genene ligger i ett operon? # De slås av og på samtidig # De muterer aldri|De kan leses uten RNA-polymerase|De blir med i alle bakterier # Enzymene trengs sammen, så det er nyttig med én felles bryter. # Hva kan én bryter gjøre med tre lamper?
3 # Hvordan får laktosen genene på? # Den gjør at repressoren slipper operatoren # Den fester seg til RNA-polymerasen og trekker den fram|Den brytes ned til nye gener|Den klipper bort operatoren # Et stoff laget av laktosen (allolaktose) binder til repressoren og endrer formen på den. # Hva er det som står i veien?
3 # Hvorfor er trefargede katter nesten alltid hunner? # De trenger to X-kromosomer med ulike fargealleler # Hanner mangler gener for pels|Genet for farge ligger på Y-kromosomet|Hanner får ikke metylgrupper # Hos hunner slås ett tilfeldig X av i hver celle. Hanner har bare ett X, og dermed én av de to fargene (pluss eventuelt hvitt). # Hvor sitter fargegenet, og hvor mange har hunnen av det?
3 # Hva er en **transkripsjonsfaktor**? # Et protein som styrer om et gen blir lest # En del av mRNA-et som klippes bort|En aminosyre|Et stoff som kopierer DNA før celledelingen # Transkripsjonsfaktorer fester seg til DNA nær genet og hjelper eller bremser RNA-polymerasen. # Hva betyr transkripsjon?
34 # Eneggede tvillinger blir mer ulike med alderen. Hva er en viktig grunn? # De får ulike epigenetiske merker og ulike erfaringer # De bytter gener med andre|Den ene mister kromosomer|DNA-et deres var ulikt fra starten # DNA-et er nesten likt, men miljø og tilfeldigheter gjør at genene brukes litt forskjellig. # Hva kan endre seg når basene er like?
4 # Kortisol er et fettløselig hormon som går inn i cellen og binder en transkripsjonsfaktor. Hva blir virkningen? # Bestemte gener blir lest mer eller mindre # Cellen får nye gener|DNA-et brytes ned|Ribosomene slutter å virke # Hormon og transkripsjonsfaktor går sammen til DNA-et og endrer avlesingen. Virkningen kommer etter en stund, fordi proteinene må lages. # Hva gjør en transkripsjonsfaktor?
4 # Hvorfor reagerer bare noen celler på et hormon som finnes i hele blodet? # Bare noen celler har reseptoren for det # Hormonet velger de sterkeste cellene|Bare noen celler har genet for det|Hormonet brytes ned i de andre cellene # Alle celler har genet for reseptoren, men det er bare slått på i noen. Uten reseptor merker ikke cellen hormonet. # Hva må cellen ha for å «høre» beskjeden?
45 # Et enzym fjerner acetylgruppene fra histonene ved et gen. Hva skjer trolig? # Genet blir lest mindre # Genet blir lest mer ~ Acetylgruppene holder pakkingen åpen.|Basene blir byttet ut|Genet blir kopiert # Uten acetylgrupper pakkes DNA-et tettere, og RNA-polymerasen slipper ikke til. # Hva gjør acetylgruppene med pakkingen?
45 # Noen små RNA-molekyler (mikro-RNA) fester seg til et mRNA, så det brytes ned. På hvilket trinn reguleres genet? # Etter transkripsjonen # Før transkripsjonen ~ mRNA-et er jo allerede laget.|Under replikasjonen|Når DNA-et pakkes # Genet er lest, men mRNA-et blir ikke oversatt. Dermed lages det mindre protein. # Hva er allerede laget?
5 # Sauen Dolly (1996) ble laget med kjernen fra en jurcelle. Hva viste det om genene i spesialiserte celler? # Alle genene er der og kan slås på igjen # Jurceller mangler genene for bein|Kjernen er ikke viktig|Spesialiserte celler har mutert til en ny art # Egget nullstilte merkene, så hele oppskriften kunne brukes på nytt. # Hva måtte være i kjernen for å lage en hel sau?
5 # En bakterie får både glukose og laktose. Den bruker opp glukosen først, og først da skrus lac-genene helt på. Hva er fordelen? # Glukose kan brukes direkte uten ekstra enzymer # Laktose er giftig når det er glukose|Bakterien kan bare huske én ting|Glukose ødelegger lac-genene # Reguleringen bruker to signaler: Er det laktose? Er det lite glukose? Bare når svaret er ja på begge, går genene for fullt. # Hva koster det å bruke laktose?
`,
  P: `
12 # Nesten alle kroppsceller har alle genene. # En hudcelle har bare genene for hud.
12 # Repressoren kan stenge for RNA-polymerasen. # Repressoren øker avlesingen av genene.
23 # Epigenetiske merker endrer ikke rekkefølgen av baser. # Epigenetiske merker er en slags mutasjon i basene.
23 # Tettpakket DNA blir lite lest. # Tettpakket DNA blir lest raskest.
34 # Laktose får repressoren til å slippe operatoren. # Laktose fester repressoren hardere til operatoren.
34 # Transkripsjonsfaktorer kan både øke og bremse avlesingen. # Transkripsjonsfaktorer finnes bare i bakterier.
45 # Gener kan reguleres også etter at mRNA er laget. # Når mRNA er laget, kan ikke cellen lenger påvirke mengden protein.
45 # Det er omdiskutert hvor mye epigenetikk som arves hos mennesker. # Det er vist at alle epigenetiske merker arves i mange generasjoner hos mennesker.
`,
  B: `
1 # genregulering # styringen av hvilke gener som er på # genreguleringen
2 # operon # gruppe gener i bakterier med felles bryter # operonet
2 # promotor # stedet der RNA-polymerasen fester seg # promotoren
2 # repressor # protein som hindrer at et gen blir lest # repressoren
3 # operator # stedet der repressoren sitter # operatoren
3 # epigenetikk # merker på DNA og histoner som styrer bruken av gener # epigenetikken
3 # transkripsjonsfaktor # protein som fester seg nær genet og styrer avlesingen # transkripsjonsfaktorer
4 # histon # protein som DNA-et er surret rundt # histoner
4 # differensiering # at en celle blir spesialisert # celledifferensiering|differensieringen
`,
  R: `
23 # Det kommer laktose inn i bakterien. Hva skjer? Sett i rekkefølge. # Repressoren sitter på operatoren|Et stoff av laktosen fester seg til repressoren|Repressoren slipper taket|RNA-polymerasen leser genene|Enzymene bryter ned laktosen|Repressoren setter seg på igjen # Systemet slår seg av selv når laktosen er brukt opp. # Hva er situasjonen før laktosen kommer?
`,
  Y: `
34 # Når DNA-et har mange [metylgrupper|acetylgrupper|aminosyrer], er genet oftest av. Når histonene har mange [acetylgrupper|metylgrupper|fosfolipider], er pakkingen løsere, og genet kan [leses|slettes|kopieres]. # Merkene på DNA og histoner virker ulikt. # Hvilket merke løsner pakkingen?
`,
  X: [
    ["345", 3, (r, n) => { const med = r.sjanse(.6), paa = x => x[med ? 2 : 1], l = r.trekk(LAC, 5); if (new Set(l.map(paa)).size < 2) { l.pop(); l.push(r.av(LAC.filter(x => paa(x) !== paa(l[0]) && !l.includes(x)))); } return { type: "sorter", sp: `Bakteriene vokser **${med ? "med" : "uten"} laktose** (og uten glukose). Er lac-genene på eller av?`, kurver: ["På", "Av"], ting: l.map(x => [x[0], paa(x) ? 0 : 1]), hint: "Spør to ting: Kan RNA-polymerasen feste seg? Sitter det en repressor i veien?", losning: l.map(x => ({ t: `**${paa(x) ? "På" : "Av"}**: ${x[0]}. ${x[3]}.` })) }; }],
    ["45", 2, r => { const med = r.sjanse(.5), x = r.av(LAC.slice(1)), andre = LAC.slice(1).map(y => y[3]).filter(y => y !== x[3]), p = x[med ? 2 : 1]; return { type: "valg", sp: `En bakterie har denne feilen: **${x[0].toLowerCase().replace("rna", "RNA")}**. Den vokser ${med ? "med" : "uten"} laktose (og uten glukose). Hvorfor er lac-genene ${p ? "på" : "av"}?`, svar: x[3], feil: r.trekk(andre, 3), hint: "Følg veien: promotor, operator, gener. Hvor stopper det?", losning: `${x[3]}. ${x[1] === x[2] ? `Derfor er genene alltid ${p ? "på" : "av"}, både med og uten laktose.` : ""}` }; }]
  ],
  rask: `
Stenger for avlesing # repressor # aktivator|ribosom|ligase
RNA-polymerasen starter på # promotor # operator|stoppkodon|ribosom
Metylgrupper gjør genet # av # på|dobbelt|kortere
Acetylgrupper gjør genet # på # av|kortere|borte
DNA surres rundt # histoner # ribosomer|enzymer|lipider
Gener med felles bryter # operon # intron|kodon|telomer
Uten laktose er lac # av # på|borte|mutert
Celler blir spesialisert # differensiering # replikasjon|mutasjon|gjæring
`
});

// Et DNA-stykke klippes med restriksjonsenzymer: kuttsteder gir biter
const biter = (len, kutt) => [0, ...kutt, len].map((x, i, l) => l[i + 1] - x).slice(0, -1);
const STIGE = [2000, 1500, 1000, 700, 500, 300, 200, 100];
bio({
  id: "dnaanalyse", navn: "PCR, gel og sekvensering", ikon: "🧪", om: "Kopier, sorter og les DNA, slik det gjøres i laboratoriet.", tema: "om DNA-analyse",
  forklar: () => [
    { t: "Et hårstrå med rot på en dørmatte, en liter vann fra en innsjø, en tann fra steinalderen. I alle tre finnes det DNA, men altfor lite til å undersøke. Løsningen er å **kopiere** det. Metoden heter **PCR** og ble funnet opp i 1983.", f: F.bilde("pcr", { navn: true }) },
    { t: "Hver runde har tre trinn. Trykk på dem.\n**Ca. 95 °C:** Trådene skilles.\n**Ca. 55 °C:** **Primere**, korte biter som passer på hver side av stykket, fester seg.\n**Ca. 72 °C:** DNA-polymerase bygger nye tråder.\nEnzymet kommer fra en bakterie i varme kilder, ellers ville det blitt ødelagt i hver runde.", f: F.bilde("pcr", { utforsk: true }) },
    { t: "Antallet dobles for hver runde. Etter n runder er det $2^n$ kopier av hvert stykke. **30 runder gir omtrent en milliard** på et par timer. Det er primerne som bestemmer *hva* som blir kopiert. Derfor må du kjenne litt av rekkefølgen på begge sider.", f: F.tabell([["Runder", "Kopier"], ["1", "2"], ["2", "4"], ["10", "1024"], ["20", "ca. 1 million"], ["30", "ca. 1 milliard"]]) },
    { t: "**Gelelektroforese** sorterer DNA etter lengde. Trykk på delene. DNA er **negativt ladet** (fosfatgruppene) og trekkes mot plusspolen. Gelen er som et nett: **Korte biter kommer lengst**, lange blir hengende igjen. En **stige** med kjente lengder er målestokken.", f: F.bilde("gel", { utforsk: true }) },
    { t: "**Restriksjonsenzymer** er sakser fra bakterier. Hvert enzym klipper bare ved én bestemt rekkefølge. EcoRI klipper ved GAATTC. Har to personer ulike baser akkurat der, får de ulike biter, og det ses på gelen.", f: F.gel({ spor: [[1000, 700, 500, 300, 200], [1000], [700, 300]], navn: ["stige", "uklippet", "klippet"], stige: 0 }) },
    { t: "En **DNA-profil** bruker områder der korte biter, som GATA, er gjentatt ulikt antall ganger hos ulike folk. For hvert område har du to lengder, én fra mor og én fra far. Med 15–20 områder er det i praksis bare eneggede tvillinger som har samme profil. I farskapssaker må *alle* båndene hos barnet finnes hos mor eller far, bortsett fra sjeldne mutasjoner." },
    { t: "**Sekvensering** betyr å lese basene i rekkefølge. Det første menneskegenomet tok over ti år og kostet milliarder. I dag tar det omtrent et døgn. Rekkefølgen kan sammenlignes med store databaser, og slik finner man arter, slektskap og sykdomsgener. **Miljø-DNA (eDNA)** avslører hvilke fisk som bor i en elv, bare fra en vannprøve." },
    { t: "**Husk:** PCR kopierer, gel sorterer, sekvensering leser. **Pass på:** PCR er så følsom at én hudcelle fra den som jobber, kan ødelegge prøven. Derfor brukes hansker og en **negativ kontroll** uten DNA. Kommer det bånd der, er noe forurenset.", f: F.tabell([["Metode", "Hva den gjør"], ["PCR", "kopierer et bestemt stykke"], ["Gel", "sorterer etter lengde"], ["Sekvensering", "leser rekkefølgen av baser"]]) }
  ],
  fig: { far: () => F.gel({ spor: [[900, 400], [700, 400], [900, 300], [700, 500]], navn: ["mor", "barn", "mann 1", "mann 2"], stige: -1 }), kon: () => F.gel({ spor: [[1000, 700, 500, 300], [500], [500]], navn: ["stige", "prøve", "kontroll"], stige: 0 }) },
  D: [
    { g: "123", b: "gel", u: { stor: ["stige"], liten: ["stige"] }, k: { minus: "DNA-et dyttes bort herfra", pluss: "Trekker det negative DNA-et til seg", bronn: "Her legges prøvene", stor: "De tyngste bitene i prøvene, som går tregest", liten: "Bitene i prøvene som kommer lengst", stige: "Målestokken med kjente lengder" } },
    { g: "45", b: "pcr", u: { primer: ["skille"], polymerase: ["skille"] }, k: { skille: "Skjer ved omtrent 95 °C, og hydrogenbindingene brytes", primer: "Skjer ved omtrent 55 °C, og bestemmer hvilket stykke som kopieres", polymerase: "Skjer ved omtrent 72 °C, og nukleotider settes på" } }
  ],
  Q: `
1 # Hva brukes PCR til? # Å lage mange kopier av et DNA-stykke # Å sortere DNA etter lengde ~ Det gjør gelelektroforese.|Å lese rekkefølgen av baser ~ Det gjør sekvensering.|Å klippe DNA i biter ~ Det gjør restriksjonsenzymer. # PCR dobler antallet kopier i hver runde. # Kopimaskin.
1 # Hvilke DNA-biter kommer lengst i en gel? # De korteste # De lengste ~ De henger seg fast og blir liggende nær brønnen.|De med flest gener|Alle kommer like langt # Korte biter slipper lettere gjennom porene. # Hvem kommer raskest gjennom et nett?
12 # Hvorfor går DNA mot plusspolen? # Fosfatgruppene er negativt ladet # Basene er positivt ladet|Gelen heller nedover|DNA-et er magnetisk # Negative ladninger trekkes mot pluss. # Hva trekker en negativ ladning til seg?
12 # Hva skjer ved 95 °C i PCR? # DNA-trådene skilles # Primerne fester seg ~ Det skjer når det kjøles ned til omtrent 55 °C.|Nye tråder bygges ~ Det skjer ved omtrent 72 °C.|DNA-et klippes i småbiter # Varmen bryter hydrogenbindingene mellom basene. # Hva må skje før trådene kan kopieres?
2 # Hva bestemmer hvilket DNA-stykke som blir kopiert i PCR? # Primerne # Polymerasen|Temperaturen på 95 °C|Fargen i gelen # Primerne passer på hver sin side av stykket. Alt mellom dem blir kopiert. # Hva må passe til rekkefølgen på hver side?
2 # Hva gjør et restriksjonsenzym? # Klipper DNA ved en bestemt rekkefølge # Klipper DNA på tilfeldige steder|Limer DNA sammen ~ Det gjør ligase.|Lager mRNA # Hvert enzym kjenner igjen sin egen rekkefølge, ofte 4–8 baser. # En saks som leter etter et bestemt ord.
23 # Hvorfor må enzymet i PCR tåle høy temperatur? # Det varmes til 95 °C i hver runde # Det virker bare når det koker|Det skal ødelegges etter første runde|Prøven må bli steril # En vanlig polymerase ville denaturert i første runde, og vi måtte tilsatt nytt enzym hver gang. # Hva skjer med de fleste enzymer ved 95 °C?
3 # Figuren viser en farskapsprøve med ett område. Hvem kan være faren til barnet? # Mann 2 # Mann 1 ~ Barnet har et bånd som verken mor eller mann 1 har.|Begge|Ingen av dem # Barnet har ett bånd felles med mor (det nederste). Det andre, øverste båndet må komme fra far, og bare mann 2 har det. Med bare ett område er dette ikke noe bevis, så i virkeligheten brukes mange. # Hvilket av barnets bånd finnes ikke hos mor? # far
3 # Kontrollen uten DNA har også et bånd. Hva betyr det? # Prøvene er forurenset med DNA # Kontrollen har virket som den skal|Gelen har gått for lenge|Strømmen har gått feil vei # I en negativ kontroll skal det ikke være noe å kopiere. Et bånd der betyr at det har kommet DNA utenfra, og prøveresultatet kan ikke stoles på. # Hva skulle vært i kontrollsporet? # kon
3 # Hvorfor brukes områder med mange gjentatte småbiter i DNA-profiler, og ikke gener? # Lengden varierer mye mellom folk # De sier noe om sykdom og utseende|De finnes bare hos mistenkte|De er lettere å se i mikroskop # Gener er nesten like hos alle. De gjentatte bitene varierer, og sier lite om helse og utseende. Det er også et personvernhensyn. # Hva må være ulikt for å skille folk?
34 # En primer på 20 baser passer nesten alltid bare ett sted i genomet. Hvorfor? # Det finnes over en billion mulige rekkefølger av 20 baser # Genomet er bare 20 baser langt|Primeren er laget av protein|Polymerasen leter etter riktig sted # $4^{20}$ er omtrent $1{,}1 \\cdot 10^{12}$, mye mer enn de 3 milliardene basepar i genomet. # Hvor mange kombinasjoner er det med fire baser i hver av 20 posisjoner?
4 # Hvorfor er eDNA nyttig når man leter etter en truet fisk? # Man slipper å fange og stresse fisken # Man får vite alderen på hver fisk|Man får vite nøyaktig antall fisk|Man slipper å ta vannprøver # Fisk mister celler i vannet hele tiden. Metoden sier om arten er der, men er dårligere på hvor mange det er. # Hva må man ha, og hva slipper man?
4 # Et eple og et merket kontroll-DNA testes med PCR. Eplet gir ikke noe bånd, og det gjør heller ikke den **positive** kontrollen. Hva kan du si? # PCR-en har ikke virket, så testen må gjøres på nytt # Eplet mangler genet ~ Det kan du ikke vite når kontrollen heller ikke virket.|Eplet er genmodifisert|Prøven er forurenset ~ Da ville vi fått bånd. # En positiv kontroll skal alltid gi bånd. Gjør den ikke det, er noe galt med utførelsen. # Hva skulle den positive kontrollen vist?
45 # DNA fra en bakterie sammenlignes med en database og ligner 99,8 % på en kjent art. Hva er den beste konklusjonen? # Det er trolig samme art eller en svært nær slektning # Det er bevist å være nøyaktig samme bakterie|Bakterien har 99,8 % av genene felles med mennesket|Databasen har gjort en feil # Likheten er et sterkt tegn på slektskap, men hvor grensen mellom arter går, må avgjøres med flere opplysninger. # Hva betyr stor likhet i DNA?
5 # En DNA-profil fra et åsted passer med en person. Hva er riktig å si? # Personens DNA var der, men ikke hvordan det kom dit # Personen er skyldig|Personen var der da det skjedde|Profilen er verdiløs # DNA kan overføres gjennom gjenstander og andre folk. Beviset må vurderes sammen med resten av saken. # Hva forteller DNA-et, og hva forteller det ikke?
5 # To biter på 1510 og 1490 basepar gir bare ett bånd i en vanlig gel. Hvordan kan man vise at det er to ulike biter? # Klippe dem med et enzym som klipper bare den ene # Kjøre gelen uten strøm|Bytte plass på polene|Tilsette mer av begge # Hvis bitene har ulike baser, gir enzymet ulike småbiter. Sekvensering ville også vist forskjellen. # Hva mer enn lengden kan være ulikt?
`,
  P: `
12 # Antallet DNA-kopier dobles i hver PCR-runde. # Antallet DNA-kopier øker med to i hver PCR-runde.
12 # DNA er negativt ladet. # DNA er positivt ladet.
12 # Korte biter går raskest gjennom gelen. # Lange biter går raskest gjennom gelen.
23 # En DNA-stige brukes som målestokk. # En DNA-stige er det samme som en dobbelspiral.
23 # Primerne bestemmer hvilket stykke som blir kopiert. # PCR kopierer alltid hele genomet.
34 # Eneggede tvillinger har som regel lik DNA-profil. # Alle søsken har lik DNA-profil.
34 # En negativ kontroll skal ikke gi noe bånd. # En negativ kontroll skal gi like mange bånd som prøven.
45 # DNA-profiler bruker områder som sier lite om utseende og helse. # En DNA-profil viser alle genene til en person.
`,
  B: `
1 # PCR # metode som lager mange kopier av et DNA-stykke # polymerasekjedereaksjon
2 # gelelektroforese # metode som sorterer DNA etter lengde med strøm # gelelektroforesen|elektroforese
2 # sekvensering # å finne rekkefølgen av basene # sekvenseringen|DNA-sekvensering
2 # restriksjonsenzym # enzym som klipper DNA ved en bestemt rekkefølge # restriksjonsenzymer|restriksjonsenzymet
3 # DNA-profil # mønster av lengder som er særegent for en person # DNA-profilen
3 # DNA-stige # blanding av biter med kjent lengde
4 # eDNA # arvestoff som organismer har etterlatt i vann eller jord # miljø-DNA|miljøDNA
4 # negativ kontroll # prøve uten DNA, som avslører forurensning # negativ kontrollprøve
`,
  R: `
12 # Sett trinnene i én PCR-runde i rekkefølge. # Trådene skilles ved 95 °C|Primerne fester seg ved 55 °C|Polymerasen bygger ved 72 °C # Så begynner det på nytt med dobbelt så mange. # Hva må til før primerne kan feste seg?
34 # Politiet har funnet et hårstrå med rot. Sett arbeidet i rekkefølge. # Sikre prøven med hansker|Trekke DNA ut av cellene|Kopiere bestemte områder med PCR|Sortere bitene etter lengde|Sammenligne profilen med andre # Uten kopiering er det for lite DNA til å se. # Hva må gjøres før DNA-et kan kopieres?
`,
  X: [
    ["12", 3, (r, n) => { const k = r.hel(3, n < 2 ? 7 : 10), s = n < 2 ? 1 : r.hel(1, 5); return { type: "tall", sp: `Du starter med ${s === 1 ? "ett DNA-stykke" : s + " like DNA-stykker"} og kjører ${k} runder PCR. Hvor mange stykker har du?`, svar: s * 2 ** k, hvis: { [String(2 * k * s)]: "Antallet *dobles* i hver runde. Det legges ikke til to." }, hint: "Doble én gang for hver runde.", losning: `$${s === 1 ? "" : s + " \\cdot "}2^{${k}} = ${tall(s * 2 ** k)}$.` }; }],
    ["345", 2, (r, n) => { const k = r.hel(5, 12), s = r.av(n < 4 ? [1] : [2, 3, 5, 10]); return { type: "tall", sp: `Hvor mange runder PCR må du minst kjøre for at ${s === 1 ? "ett DNA-stykke" : s + " DNA-stykker"} skal bli til minst ${tall(s * 2 ** k - r.hel(0, Math.floor(s * 2 ** (k - 2))))}?`, svar: k, hint: "Doble til du er over målet, og tell rundene.", losning: `Etter ${k - 1} runder er det ${tall(s * 2 ** (k - 1))}, og det er for lite. Etter ${k} runder er det ${tall(s * 2 ** k)}.` }; }],
    ["234", 3, (r, n) => { const len = r.hel(12, 30) * 100, m = r.hel(1, n < 4 ? 2 : 3), ring = n > 2 && r.sjanse(.4); let kutt, b; do { kutt = r.trekk(Array.from({ length: len / 100 - 3 }, (_, i) => (i + 2) * 100), m).sort((a, c) => a - c); b = ring ? kutt.map((x, i) => i ? x - kutt[i - 1] : x + len - kutt[m - 1]) : biter(len, kutt); } while (new Set(b).size < b.length); const q = r.sjanse(.5); return q ? { type: "tall", sp: ring ? `Et **ringformet** plasmid på ${tall(len)} basepar blir klippet ${m === 1 ? "ett sted" : m + " steder"}. Hvor mange biter blir det?` : `Et **rett** DNA-stykke på ${tall(len)} basepar blir klippet ${m === 1 ? "ett sted" : m + " steder"}. Hvor mange biter blir det?`, svar: ring ? m : m + 1, hint: "Tenk på å klippe et hårstrikk, eller et tau.", losning: ring ? `Når en ring klippes ett sted, blir det én rett bit. ${m} kutt gir ${m} ${m === 1 ? "bit" : "biter"}.` : `Hvert kutt i et rett stykke gir én bit til. ${m} kutt gir ${m + 1} biter.` } : { type: "tall", sp: ring ? `Et ringformet plasmid på ${tall(len)} basepar har ${m === 1 ? "ett kuttsted" : "kuttsteder"} ved posisjon ${kutt.join(", ").replace(/, (\d+)$/, " og $1")}. Hvor lang er den lengste biten?` : `Et rett DNA-stykke på ${tall(len)} basepar klippes ved posisjon ${kutt.join(", ").replace(/, (\d+)$/, " og $1")}. Hvor lang er den lengste biten?`, svar: Math.max(...b), enhet: "basepar", hint: ring ? "Husk at ringen henger sammen fra slutten til starten." : "Finn avstanden mellom kuttene, og fra kuttene til endene.", losning: `Bitene blir ${b.join(", ").replace(/, (\d+)$/, " og $1")} basepar. Den lengste er ${Math.max(...b)}.` }; }],
    ["12", 2, r => { const x = r.trekk(STIGE.slice(1, 7), 3).sort((a, b) => b - a), k = r.hel(0, 2), nv = ["A", "B", "C"]; const o = r.bland([0, 1, 2]); return { type: "tall", sp: `Omtrent hvor mange basepar har biten i spor **${nv[k]}**?`, fig: F.gel({ spor: [STIGE.slice(0, 7), ...o.map(i => [x[i]])], navn: ["stige", ...nv], stige: 0 }), svar: x[o[k]], enhet: "basepar", hint: "Gå vannrett fra båndet til stigen.", losning: `Båndet i spor ${nv[k]} ligger like langt nede som ${x[o[k]]} i stigen.` }; }],
    ["45", 2.5, r => { const l = r.trekk([150, 200, 270, 360, 480, 640, 860, 1150], 7), m = [l[0], l[1]], f = [l[2], l[3]], a = [l[4], r.av([l[0], l[5]])], u = [l[5], l[6]], b = [r.av(m), r.av(f)].sort((x, y) => y - x), menn = r.bland([["far", f], ["a", a], ["u", u]]), nr = menn.findIndex(x => x[0] === "far") + 1; const s = l => l.slice().sort((x, y) => y - x); return { type: "valg", sp: "Gelen viser ett område i DNA-et til mor, barnet og tre menn. Hvem av mennene kan være faren?", fig: F.gel({ spor: [s(m), b, ...menn.map(x => s(x[1]))], navn: ["mor", "barn", "1", "2", "3"], stige: -1 }), valg: ["Mann 1", "Mann 2", "Mann 3"], svar: "Mann " + nr, hint: "Finn båndet hos barnet som mor ikke har.", losning: `Barnet har ett bånd felles med mor. Det andre båndet må komme fra faren, og bare mann ${nr} har det. I en ekte sak brukes 15–20 slike områder.` }; }]
  ],
  rask: `
Kopierer DNA # PCR # gel|ligase|spleising
Sorterer DNA etter lengde # gel # PCR|CRISPR|kloning
Leser basene # sekvensering # PCR|gel|spleising
Kommer lengst i gelen # korte biter # lange biter|proteiner|stigen
DNA går mot # pluss # minus|brønnen|midten
Skiller trådene i PCR # 95 °C # 55 °C|72 °C|37 °C
Primere fester seg ved # 55 °C # 95 °C|72 °C|0 °C
Kopier etter 3 runder # 8 # 6|9|3
Kopier etter 5 runder # 32 # 10|25|16
Klipper DNA # restriksjonsenzym # ligase|helikase|primase
`
});

const baserB = (r, n) => { let s = ""; while (s.length < n) { const b = r.av([..."ACGT"]); if (s.slice(-1) !== b) s += b; } return s; };
bio({
  id: "genteknologi", navn: "Genteknologi: spleising og CRISPR", ikon: "✂️", om: "Flytt et gen, klipp i et gen, og se hva det kan brukes til.", tema: "om genteknologi",
  forklar: () => [
    { t: "Før 1982 ble insulin til folk med diabetes hentet fra bukspyttkjertelen til griser og kyr. Det gikk med tonnevis av kjertler. I dag lages det av **bakterier og gjær** som har fått genet for insulin fra mennesket. Hvordan får man et gen inn i en bakterie?", f: F.bilde("plasmid", { navn: ["plasmid", "gen", "bakterie", "insulin"] }) },
    { t: "Trykk på delene. **1.** Genet og en DNA-ring (**plasmid**) klippes med det *samme* restriksjonsenzymet. Da får de **klebrige ender** som passer sammen. **2.** **Ligase** limer genet inn. **3.** Bakterien tar opp plasmidet og kopierer det hver gang den deler seg. **4.** Bakterien leser genet og lager insulin.", f: F.bilde("plasmid", { utforsk: true }) },
    { t: "**Hvorfor virker det?** Fordi den genetiske koden er nesten den samme hos alt som lever. Men bakterier kan ikke spleise bort introner. Derfor brukes en kopi laget fra ferdig mRNA med enzymet **revers transkriptase**. Kopien heter **cDNA**. Plasmidet har også en promotor som bakterien kjenner, og et markørgen som viser hvilke bakterier som tok det opp.", f: F.flyt(["mRNA for insulin", "cDNA uten introner", "Inn i plasmid", "Bakterie lager insulin"], { ring: false }) },
    { t: "**CRISPR** kommer også fra bakterier. De bruker det som forsvar mot virus. Trykk på delene: **Guide-RNA** er laget for å passe til akkurat det stedet man vil endre, og leder enzymet **Cas9** dit. Cas9 klipper begge trådene. Oppdagelsen ga nobelprisen i kjemi i 2020.", f: F.bilde("crispr", { utforsk: true }) },
    { t: "Så er det cellen selv som reparerer:\n**Endene limes sammen**, ofte med en liten feil. Da virker ikke genet lenger. Genet er **slått av**.\n**Får cellen en mal** med ny DNA-rekkefølge, kan den bli brukt i reparasjonen. Da kan en feil **rettes** eller noe nytt settes inn.\nForskjellen fra genspleising: Man trenger ikke å sette inn fremmed DNA.", f: F.bilde("crispr", { navn: ["kutt", "av", "ny"] }) },
    { t: "**Genterapi** vil si å behandle sykdom ved å endre gener. Den første CRISPR-medisinen ble godkjent i 2023, mot sigdcellesykdom og en arvelig blodsykdom som heter betatalassemi. Blodstamceller hentes ut fra pasienten, endres i laboratoriet og gis tilbake. Bare blodcellene endres, så det **går ikke i arv**." },
    { t: "Andre verktøy: **Kloning** av et dyr gir et nytt individ med samme DNA i kjernen. **Stamceller** kan bli til mange celletyper og brukes til å teste medisiner og erstatte skadde celler. **mRNA-vaksiner** gir cellene en kortvarig oppskrift, uten å røre DNA-et.", f: F.bilde("kloning", { navn: ["a", "b", "sam", "klon"] }) },
    { t: "En **genmodifisert organisme (GMO)** har fått arvestoffet endret med genteknologi. Har den fått gener fra en annen art, kalles den **transgen**. Vanlig avl endrer også gener, men ved å velge foreldre og blande tilfeldig. Genredigering treffer ett bestemt sted." },
    { t: "**Husk:** Restriksjonsenzym klipper, ligase limer, plasmid frakter. CRISPR = guide-RNA som finner + Cas9 som klipper. **Pass på:** Cas9 kan klippe på steder som ligner. Slike **utilsiktede kutt** må undersøkes nøye før en behandling tas i bruk." }
  ],
  fig: { klebrig: () => F.tabell([["Enzym", "Klipper slik (øverste tråd)", "Ender"], ["1", "G|AATTC", "AATT stikker ut"], ["2", "G|GATCC", "GATC stikker ut"], ["3", "A|GATCT", "GATC stikker ut"]]) },
  D: [
    { g: "123", b: "plasmid", u: { ender: ["plasmid", "gen"] }, k: { plasmid: "DNA-ringen som skal frakte genet", saks: "Klipper DNA ved en bestemt rekkefølge", ender: "Gjør at bitene finner hverandre, fordi basene passer", ny: "DNA-ringen etter at ligase har limt", bakterie: "Kopierer ringen hver gang den deler seg", insulin: "Produktet som renses og brukes som medisin" } },
    { g: "2345", b: "crispr", u: { cas9: ["kutt"], guide: ["cas9", "mal"] }, k: { cas9: "Det store proteinet som klipper begge trådene", guide: "RNA som finner riktig sted fordi basene passer", pam: "Et kort kjennemerke som må være der for at det skal klippes", av: "Endene limes med en liten feil, så genet ikke virker", ny: "En mal brukes til å rette eller sette inn noe" } }
  ],
  Q: `
1 # Hva er et **plasmid**? # En liten DNA-ring i en bakterie # Et enzym som klipper DNA|En celle uten kjerne|Et protein som leder Cas9 # Bakterier har ofte plasmider i tillegg til kromosomet. De er greie å flytte gener med. # Hvilken form har det?
1 # Hva gjør Cas9? # Klipper begge DNA-trådene # Limer DNA sammen ~ Det gjør ligase, eller cellens egen reparasjon.|Finner stedet på egen hånd ~ Det trengs et guide-RNA.|Kopierer DNA-et # Cas9 er saksen, og guide-RNA-et viser hvor den skal klippe. # «Gensaksen».
12 # Hva er oppgaven til **guide-RNA**? # Å lede Cas9 til riktig sted # Å klippe DNA-et|Å oversette genet til protein|Å lime inn det nye genet # Basene i guide-RNA-et passer til det stedet i DNA-et som skal endres. # Guide betyr veiviser.
12 # Hvorfor klippes genet og plasmidet med det **samme** restriksjonsenzymet? # Da passer endene sammen # Da blir genet kortere|Da slipper man å bruke ligase ~ Ligase trengs for å lime.|Da blir bakterien frisk # Det samme enzymet gir de samme klebrige endene, og basene kan danne par. # Hva skal passe sammen etterpå?
2 # Hvilket enzym limer genet inn i plasmidet? # Ligase # Helikase ~ Den åpner DNA-spiralen.|Cas9 ~ Den klipper.|Amylase # Ligase binder ryggraden i DNA-et sammen. # Det samme enzymet limer Okazaki-fragmentene.
2 # Hva er en **transgen** organisme? # En som har fått gener fra en annen art # En som er kopiert fra et annet individ ~ Det er en klon.|En med ekstra kromosomer|En som er avlet på vanlig måte # «Trans» betyr på tvers, her på tvers av arter. # Trans betyr på tvers av.
23 # Hvorfor må det brukes cDNA uten introner når et menneskegen settes i en bakterie? # Bakterien kan ikke klippe ut introner # Intronene er giftige|Bakterien har ikke ribosomer|cDNA er sterkere enn vanlig DNA # Uten spleising ville intronene blitt oversatt, og proteinet ville blitt feil. # Hva kan våre celler gjøre med RNA, som bakterier ikke kan?
3 # Etter et CRISPR-kutt uten noen mal slutter ofte genet å virke. Hvorfor? # Reparasjonen gir små feil, så leserammen kan forskyves # Cas9 blir sittende og stenger for alltid|Hele kromosomet forsvinner|Guide-RNA-et blir til et nytt gen # Når cellen limer endene, kan noen baser bli borte eller komme til. Da leses resten feil. # Hva skjer når det mangler én base?
3 # Hvorfor går ikke behandlingen av sigdcellesykdom med CRISPR i arv? # Bare blodstamceller er endret, ikke kjønnsceller # Endringen forsvinner av seg selv etter noen få dager|Pasientene får ikke barn|CRISPR endrer bare RNA # Endringen finnes i benmargen og blodet. Eggceller og sædceller har det opprinnelige DNA-et. # Hvilke celler gir arvestoff til barna?
3 # Hva er forskjellen på genspleising og genredigering med CRISPR? # Spleising setter inn et gen, redigering endrer på et valgt sted # Spleising brukes på dyr, redigering på planter|Redigering krever alltid gener fra en annen art|Spleising skjer i naturen, det gjør ikke CRISPR # CRISPR kan slå av eller rette et gen uten at det settes inn fremmed DNA. # Må det komme DNA utenfra?
34 # Plasmidet har et gen som gjør bakteriene motstandsdyktige mot et antibiotikum. Hvorfor er det nyttig i laboratoriet? # Bare bakterier som tok opp plasmidet, overlever på agaren # Bakteriene blir sterkere og lager derfor mye mer insulin|Antibiotikumet blir en del av medisinen|Da trengs det ikke ligase # Få bakterier tar opp plasmidet. Med antibiotikum i næringen dør de andre. I matplanter unngås slike gener nå, på grunn av faren for resistens. # Hvordan finner du de få som lyktes?
4 # Hvilke to enzymer i tabellen gir ender som passer sammen? # 2 og 3 # 1 og 2|1 og 3|Ingen av dem # Enzym 2 og 3 gir begge ender med GATC. De kan limes sammen selv om enzymene er ulike. # Se på basene som stikker ut. # klebrig
4 # Oppdrettslaks som rømmer, kan få avkom med villaks. Forskere har laget laks uten kjønnsceller ved å slå av et gen med CRISPR. Hvilken nytte kan det ha? # Rømt laks kan ikke blande gener med villaksen # Laksen rømmer ikke lenger fra merdene|Laksen får færre lus og smitter ikke villaksen|Villaksen blir steril # Når laksen ikke lager kjønnsceller, kan den ikke få avkom. Andre problemer med rømming og lus blir ikke løst av dette. # Hva må til for at gener skal blandes?
45 # Hva er den største **biologiske** usikkerheten ved å bruke CRISPR på pasienter? # Cas9 kan klippe på feil steder i genomet # Pasienten blir en ny art|Guide-RNA-et blir arvet av barnebarna|Cellene mister alt DNA # Utilsiktede kutt kan i verste fall ødelegge et viktig gen. Derfor sekvenseres cellene for å lete etter slike feil. # Hva hvis en annen rekkefølge ligner?
45 # Et selskap vil lage et stort menneskeprotein med mange sukkerkjeder festet på. Hvorfor bruker de dyreceller i stedet for bakterier? # Bakterier kan ikke feste sukkerkjedene riktig # Dyreceller deler seg raskere enn bakterier|Bakterier har en annen genetisk kode|Bakterier kan ikke lage protein # Hos oss bearbeides mange proteiner i det endoplasmatiske nettverket og golgiapparatet. Bakterier mangler dem. # Hva skjer med proteinet etter ribosomet hos oss?
5 # Et guide-RNA på 20 baser passer helt med målgenet, og med ett annet sted der én base er ulik. Hva bør forskerne gjøre? # Velge et annet guide-RNA eller undersøke det andre stedet nøye # Ingenting, for én ulik base er alltid nok til å stoppe Cas9 helt|Bruke mer Cas9|Gjøre guide-RNA-et kortere, så det passer flere steder # Cas9 kan klippe selv om én base er ulik. Et mer særegent sted, eller en mer nøyaktig variant av Cas9, gir lavere risiko. # Hvor nøye må guide-RNA-et passe?
5 # Dolly var klon av sau A. Kjernen kom fra A, eggcellen fra B, og C bar fram lammet. Hvor kom **mitokondrie-DNA-et** fra? # B # A ~ Bare kjernen kom fra A.|C ~ C ga næring, men ikke arvestoff.|Både A og C # Mitokondriene lå i eggcellen. Derfor er en klon ikke hundre prosent lik i alt DNA. # Hvor i cellen ligger mitokondriene?
`,
  P: `
12 # Bakterier kan lage insulin fra et menneskegen. # Insulin til medisin må hentes fra griser.
12 # Ligase limer DNA-biter sammen. # Ligase klipper DNA i biter.
12 # CRISPR er opprinnelig et forsvar bakterier har mot virus. # CRISPR ble funnet opp fra bunnen av i et laboratorium.
23 # Genredigering kan gjøres uten å sette inn fremmed DNA. # All genteknologi går ut på å sette inn gener fra andre arter.
23 # Endringer i blodceller går ikke i arv. # Alle genetiske endringer hos en pasient går i arv.
34 # Cas9 kan klippe på steder som ligner målet. # Cas9 klipper aldri feil.
34 # mRNA-vaksiner endrer ikke DNA-et i cellene. # mRNA-vaksiner setter inn et nytt gen i cellekjernen.
45 # En klon kan bli ulik originalen på grunn av miljøet. # En klon blir nøyaktig lik originalen i alt.
`,
  B: `
1 # plasmid # liten DNA-ring i bakterier # plasmidet|plasmider
1 # GMO # organisme som har fått arvestoffet endret med genteknologi # genmodifisert organisme
2 # guide-RNA # RNA som leder Cas9 til riktig sted # guide RNA|guideRNA
2 # klebrige ender # utstikkende baser som passer sammen etter klippingen
3 # genterapi # behandling av sykdom ved å endre gener # genterapien
3 # transgen # som har fått et gen fra en annen art # transgent|transgene
3 # klon # individ med samme arvestoff i kjernen som et annet # klonen|kloner
4 # cDNA # DNA-kopi laget fra ferdig mRNA # =
4 # vektor # det som frakter et gen inn i en celle, som et plasmid eller et virus # vektoren
`,
  R: `
12 # Hvordan får vi bakterier til å lage insulin? Sett i rekkefølge. # Klippe ut genet og åpne plasmidet|Lime genet inn med ligase|Få bakteriene til å ta opp plasmidet|La bakteriene formere seg|Rense insulinet # Genet må være i plasmidet før bakterien kan ta det opp. # Hva trengs før limingen?
34 # Et gen skal slås av med CRISPR. Sett i rekkefølge. # Finne rekkefølgen til genet|Lage et guide-RNA som passer|Føre guide-RNA og Cas9 inn i cellen|Cas9 klipper begge trådene|Cellen reparerer med en liten feil|Sekvensere for å sjekke resultatet # Den siste kontrollen er viktig, også for å finne utilsiktede kutt. # Hva må du vite før du kan lage en veiviser?
`,
  A: `
123 # Koble verktøyet til jobben. # restriksjonsenzym = klipper ved en bestemt rekkefølge|ligase = limer DNA-biter|plasmid = frakter genet inn i bakterien|guide-RNA = finner stedet som skal klippes|Cas9 = klipper der veiviseren har festet seg|revers transkriptase = lager DNA fra RNA #
`,
  Y: `
23 # Genet og plasmidet klippes med [samme|hvert sitt|et tilfeldig] enzym, så de får ender som passer. Så limes de med [ligase|amylase|helikase]. Bakterien kopierer plasmidet når den [deler seg|fryses|dør]. # Klipp, lim, kopier. # Hva må til for at endene skal passe?
45 # Uten en mal limer cellen kuttet med små [feil|gener|proteiner], og genet blir ofte [slått av|dobbelt så lest|kopiert]. Med en [mal av DNA|dose antibiotika|bit av ribosomet] kan feilen rettes. # Det er cellens egen reparasjon som bestemmer resultatet. # Hva kan cellen bruke som oppskrift når den reparerer?
`,
  S: [{ g: "2345", sp: "Hva slags metode er brukt?", k: ["Genspleising", "Genredigering", "Vanlig avl"], hint: "Er det satt inn et gen fra en annen art, endret på ett sted, eller valgt foreldre?", t: `
0 # gjærceller lager insulin fra et menneskegen # et gen er flyttet mellom arter
0 # en maisplante har fått et bakteriegen mot skadeinsekter # genet kommer fra en annen art
0 # bakterier lager enzymet som brukes i osteproduksjon, fra et kalvegen # genet er flyttet fra ku til mikroorganisme
1 # et gen i hvete er klippet av med Cas9 # endringen er gjort på ett valgt sted, uten nytt gen
1 # en feil i blodstamceller er rettet på med et guide-RNA # guide-RNA hører til CRISPR
1 # et gen for brunfarging er slått av i en sopp med Cas9 # ingen fremmede gener er satt inn
2 # kyr med god helse blir valgt som foreldre i mange generasjoner # avl velger blant naturlig variasjon
2 # to eplesorter er krysset for å få et eple som tåler skurv # pollen fra den ene sorten overføres til den andre
2 # de søteste jordbærplantene er formert videre i mange år # utvalg uten endring i laboratoriet` }],
  X: [
    ["45", 2.5, r => { const s = baserB(r, 10), i = r.hel(1, 3), mal = s.slice(i, i + 6), rna = [...mal].map(b => ({ A: "U", T: "A", G: "C", C: "G" })[b]).join(""), feil = [mal.replace(/T/g, "U"), [...mal].map(b => ({ A: "T", T: "A", G: "C", C: "G" })[b]).join(""), rna.slice(0, 3) + r.av([..."UACG"].filter(x => x !== rna[3])) + rna.slice(4)].filter((x, j, l) => x !== rna && l.indexOf(x) === j); return { type: "valg", sp: `Et guide-RNA skal feste seg til den fargede biten **${mal}** i denne DNA-tråden. Hvilken rekkefølge må det ha? (Skrevet base under base. Et ekte guide-RNA bruker 20 baser.)`, fig: F.dna(s, { enkel: true, merk: Array.from({ length: 6 }, (_, j) => i + j), alt: "DNA-tråd " + s }), svar: rna, feil, hint: "A–U, T–A, G–C og C–G.", losning: `${[...mal].map((b, j) => b + "–" + rna[j]).join(", ")}. RNA har U i stedet for T, så svaret er **${rna}**.` }; }],
    ["34", 1.5, r => { const s = "GAATTC", a = baserB(r, r.hel(3, 5)).replace(/GAATTC/g, "GATTTC"), b = baserB(r, r.hel(3, 5)), c = baserB(r, r.hel(3, 5)), to = r.sjanse(.5), full = to ? a + s + b + s + c : a + s + b + c, n = full.split(s).length - 1; return { type: "tall", sp: `EcoRI klipper mellom G og A i rekkefølgen **GAATTC**. Hvor mange biter blir dette rette DNA-stykket klippet i?\n\n**${full}**`, svar: n + 1, hint: "Let etter GAATTC, og tell kuttene.", losning: `GAATTC finnes ${n === 1 ? "ett sted" : n + " steder"}. ${n} kutt gir ${n + 1} biter.` }; }]
  ],
  rask: `
Klipper i CRISPR # Cas9 # ligase|primase|lipase
Finner stedet i CRISPR # guide-RNA # Cas9|tRNA|ligase
Limer genet i plasmidet # ligase # Cas9|helikase|amylase
DNA-ring i bakterier # plasmid # telomer|histon|ribosom
Gen fra en annen art # transgen # klon|allel|haploid
Samme DNA som et annet # klon # GMO|vektor|hybrid
Lager DNA fra RNA # revers transkriptase # Cas9|RNA-polymerase|ligase
DNA uten introner # cDNA # tRNA|eDNA|pre-mRNA
Frakter gener inn # vektor # intron|kodon|histon
`
});

// Argumenter i saker om genteknologi: 0 = for å ta i bruk, 1 = mot. Begge sider er med, og siden velger ikke
const SAKER = [
  ["Genredigert potet som tåler tørråte", ["Bønder kan sprøyte sjeldnere mot tørråte", "Mindre av avlingen råtner på lageret"], ["Noen få selskaper kan få mer makt over settepotetene", "Tørråten kan tilpasse seg, så nytten blir kortvarig"]],
  ["Steril oppdrettslaks laget med CRISPR", ["Rømt laks kan ikke blande gener med villaksen", "Laksen bruker ikke krefter på kjønnsmodning"], ["Vi vet for lite om hvordan endringen påvirker velferden til fisken", "Dyr bør ikke formes etter behovene til industrien"]],
  ["Gentest av nyfødte for sjeldne sykdommer", ["Barn kan få behandling før de blir syke", "Familier slipper å lete i årevis etter en forklaring"], ["Barnet får ikke selv velge om det vil vite", "Usikre funn kan gi unødig bekymring"]],
  ["Genterapi mot en alvorlig arvelig blodsykdom", ["En behandling kan erstatte livslang sykdom og smerter", "Endringen gjelder bare pasienten og går ikke i arv"], ["Behandlingen er svært dyr, og andre pasienter trenger også pengene", "Langtidsvirkningene er ikke kjent ennå"]],
  ["Genmodifiserte mygg for å stoppe malaria", ["Malaria tar flere hundre tusen liv hvert år", "Det trengs mindre insektgift"], ["Endringen kan ikke tas tilbake når den har spredt seg", "Vi vet ikke sikkert hvordan næringsnettet påvirkes"]],
  ["Mais som lager sin egen insektgift (Bt)", ["Bonden kan bruke mindre sprøytemiddel mot insekter", "Avlingen blir jevnere fra år til år"], ["Insektene kan bli motstandsdyktige", "Pollen kan spre genet til åkeren til naboen"]],
  ["Å lagre DNA-et til alle innbyggere i et register", ["Politiet kan løse flere alvorlige saker", "Omkomne kan identifiseres raskere"], ["Opplysningene kan komme på avveie eller bli misbrukt", "Uskyldige blir behandlet som mulige mistenkte"]],
  ["Patent på et enzym som brukes i genredigering", ["Selskapene tør å bruke penger på forskning", "Oppfinnelsen må beskrives åpent for alle"], ["Prisen kan bli så høy at fattige land må vente", "Forskere kan bli hindret i å bygge videre"]],
  ["Genredigert ris med mer jern", ["Færre kan få jernmangel", "Bøndene kan dyrke som før"], ["Pengene kunne vært brukt på mer variert mat", "Lokale rissorter kan bli borte"]],
  ["Kloning av kjæledyr", ["Eieren får et dyr med samme arvestoff som det de mistet", "Teknikken kan også hjelpe truede arter"], ["Mange forsøk mislykkes, og det belaster dyrene som bærer fram ungene", "Mange hjemløse dyr trenger et hjem"]]
];
bio({
  id: "etikk", navn: "Genteknologi, marked og etikk", ikon: "⚖️", om: "Finn argumentene på begge sider, og skill fakta fra verdier.", tema: "om genteknologi, lov og etikk",
  forklar: () => [
    { t: "En bedrift har laget en potet som tåler sykdommen tørråte. Bonden kan sprøyte mindre. Skal den selges i Norge? Biologien kan fortelle **hva som skjer** når den dyrkes. Den kan ikke alene fortelle om vi **bør** gjøre det. Her skal du lære å finne argumentene, ikke å mene det samme som noen andre." },
    { t: "Først må du skille mellom to slags utsagn:\n**Fakta** kan undersøkes: «Poteten trenger færre sprøytinger.»\n**Verdier** sier hva som er godt eller riktig: «Naturen bør få være i fred.»\nEt argument trenger ofte begge. Er folk uenige, er det nyttig å spørre: Er vi uenige om *fakta* eller om *verdier*?", f: F.tabell([["Utsagn", "Type"], ["Avlingen økte med 8 %", "faktum"], ["Det er galt å ta patent på liv", "verdi"], ["Genet spredte seg 40 m", "faktum"], ["Vi skylder barna våre en rik natur", "verdi"]]) },
    { t: "Så kan du bruke etiske «briller»:\n**Konsekvenser:** Hva blir resultatet, og for hvem?\n**Plikter og rettigheter:** Er det noe vi aldri bør gjøre, eller noe alle har krav på?\n**Rettferdighet:** Hvem får nytten, og hvem bærer risikoen?\n**Naturens egenverdi:** Har planter, dyr og arter verdi i seg selv?" },
    { t: "**Føre var-prinsippet** sier at mangel på sikker kunnskap ikke er grunn til å la være å beskytte seg mot alvorlig og varig skade. Noen mener det gir trygg utvikling. Andre mener det kan stoppe nyttige ting, og at det også har en risiko å *la være*." },
    { t: "**Loven i Norge:** *Genteknologiloven* (1993) gjelder planter, dyr og mikroorganismer. Hver GMO vurderes for seg: helse og miljø, men også **bærekraft, samfunnsnytte og etikk**. *Bioteknologiloven* gjelder mennesker, for eksempel gentester og fosterdiagnostikk. Å lage arvelige endringer hos mennesker er forbudt i Norge.", f: F.tabell([["Lov", "Gjelder"], ["Genteknologiloven", "planter, dyr, mikroorganismer"], ["Bioteknologiloven", "mennesker: gentester, fosterdiagnostikk, genterapi"]]) },
    { t: "**Penger betyr mye.** Å utvikle en ny plante eller medisin er dyrt. **Patent** gir den som har funnet opp noe, enerett i en periode, vanligvis 20 år. Det gjør at noen tør å satse. Samtidig kan det gjøre produktet dyrt og gi få selskaper stor makt." },
    { t: "Regler endrer seg. EU vedtok i 2026 enklere regler for noen **genredigerte planter** som også kunne ha oppstått ved vanlig avl. De skal gjelde fra 2028. Ved slutten av 2026 var det ikke avgjort om reglene også skal gjelde i Norge. Når du leser om slikt, se etter årstallet og hvem som har skrevet det." },
    { t: "**Slik skriver du en god drøfting:**\n1. Forklar biologien riktig\n2. Finn hvem som blir berørt\n3. Gi de *beste* argumentene på begge sider\n4. Si hva som er usikkert\n5. Konkluder med begrunnelse, og vis hva du legger mest vekt på" }
  ],
  Q: `
1 # Hvilket utsagn er et **faktum** som kan undersøkes? # Åkeren ble sprøytet tre ganger # Det er galt å ta patent på planter|Naturen bør få være i fred|Vi har plikt til å hjelpe fattige land # Antall sprøytinger kan telles. De andre handler om hva som er rett. # Hva kan du telle eller måle?
1 # Hvilket utsagn uttrykker en **verdi**? # Dyr bør ikke formes etter behovene til industrien # Laksen er steril og kan ikke få avkom|Genet kommer fra en bakterie som lever i jorda|Testen koster 2000 kroner og tar to uker # Ordet «bør» viser at det handler om hva som er rett eller galt. # Se etter bør, skal, rett og galt.
12 # Hva går **føre var-prinsippet** ut på? # Å beskytte seg mot alvorlig skade selv om kunnskapen er usikker # Å ta i bruk alt som ikke er bevist farlig|Å vente med all ny teknologi til den er brukt i andre land|Å la kundene i butikken avgjøre hva som er trygt nok # Usikkerhet er ikke en grunn til å la være å beskytte seg når skaden kan bli alvorlig eller varig. # Føre var er bedre enn etter …
12 # Hvilken norsk lov gjelder for genmodifiserte **planter**? # Genteknologiloven # Bioteknologiloven ~ Den gjelder bruk av bioteknologi på mennesker.|Naturmangfoldloven alene|Vegtrafikkloven # Genteknologiloven gjelder planter, dyr og mikroorganismer. # Den ene loven gjelder mennesker, den andre alt annet liv.
2 # Hva vurderes i Norge i tillegg til helse og miljø når en GMO skal godkjennes? # Bærekraft, samfunnsnytte og etikk # Hvor stor og kjent bedriften er|Pris, smak og utseende i butikken|Om andre land allerede selger den # Norge har med flere hensyn enn mange andre land. # Loven spør også om det er til nytte og er etisk forsvarlig.
2 # Hva er et **patent**? # Enerett til å utnytte en oppfinnelse i en periode # En offentlig godkjenning av at et produkt er trygt|Et forbud mot å selge noe|Et register over alle kjente arter # Patentet varer vanligvis i 20 år. Til gjengjeld må oppfinnelsen beskrives åpent. # Hva får oppfinneren, og hva må oppfinneren gi?
23 # Hva er forskjellen på å endre blodceller og å endre et befruktet egg? # Endringer i egget går i arv # Endringer i blodcellene går i arv|Begge går i arv|Ingen av dem virker # Arvelige endringer berører mennesker som ikke kan si ja eller nei. Derfor er de forbudt i Norge og mange andre land. # Hvilke celler får arvestoff fra det befruktede egget?
3 # «Hvis vi ikke tar den i bruk, dør flere barn av mangelsykdommer.» Hva slags argument er dette? # Et konsekvensargument # Et pliktargument om noe vi aldri må gjøre|Et argument om naturens egenverdi|Et juridisk argument # Det ser på hva resultatet blir, også av å la være. # Handler det om resultatet eller om en regel?
3 # «Arter har verdi i seg selv, uansett nytte.» Hvilket etisk syn bygger det på? # Naturens egenverdi # Rettferdig fordeling|Konsekvenser for økonomien|Retten til patent # Her er ikke spørsmålet hva vi får ut av det, men hva naturen er verdt i seg selv. # Hvem eller hva har verdi i utsagnet?
3 # En bedrift betaler for en studie som viser at produktet deres er trygt. Hva er den beste reaksjonen? # Se på metoden, og om uavhengige forskere har funnet det samme # Avvise alt, for bedrifter kan aldri gi riktige opplysninger|Godta alt, for studier er alltid til å stole på|Se bare på konklusjonen, for metoden er for fagfolk # Hvem som betaler, bør nevnes, men det er kvaliteten på arbeidet som avgjør. Gjentak av uavhengige forskere styrker resultatet. # Hva gjør et resultat til å stole på?
34 # To naboer er uenige om en genredigert potet. Begge er enige om at den trenger mindre sprøyting. Hva er de trolig uenige om? # Verdier # Målingene|Hva et gen er|Hvor mye den ble sprøytet # Når faktaene er de samme, ligger uenigheten i hva de legger vekt på. # Er det tallene de krangler om?
4 # Hvorfor er **rettferdighet** et tema når en genterapi koster flere millioner kroner per pasient? # Penger brukt her kan ikke brukes på andre pasienter # Dyre medisiner virker alltid bedre enn de billige|Behandlingen er ulovlig for dem som har lite penger|Gener er rettferdig fordelt # Helsevesenet må prioritere. Samtidig kan en engangsbehandling spare livslange utgifter. Begge deler er relevante argumenter. # Hva kunne pengene ellers gått til?
4 # Hvilket spørsmål kan biologien **ikke** svare på alene? # Bør vi lage dyr som er tilpasset trange fjøs? # Hvor fort sprer genet seg i bestanden?|Hvilket protein blir laget fra det nye genet?|Hvor mange av eggene klekkes? # Biologi kan si noe om hvordan dyrene har det, men «bør» krever også verdier. # Se etter ordet som handler om rett og galt.
4 # Bedriften sier: «Ingen studier viser at produktet er farlig.» Hva må du spørre om? # Hvor mange studier som har undersøkt det # Hvor lenge bedriften har eksistert|Om produktet er populært|Hva produktet heter # Fravær av bevis kan bety at det er trygt, eller at ingen har sett etter. # Er det noen som har lett?
45 # Hvorfor kan mennesker være mer skeptiske til en kunstig endring enn til en naturlig mutasjon, selv om DNA-et blir likt? # Prosessen kan ha betydning for verdiene våre, ikke bare resultatet # Naturlige mutasjoner er aldri skadelige, det er det bare de kunstige som er|DNA fra laboratoriet er laget av andre baser enn det i naturen|En kunstig endring går aldri i arv # Biologisk kan resultatet være det samme. Likevel mener noen at måten det skjer på og hvem som styrer, betyr noe. Andre mener bare resultatet teller. # Handler innvendingen om biologi eller om verdier?
5 # Hva kjennetegner den beste drøftingen? # Den gir de sterkeste argumentene på begge sider og begrunner valget # Den nevner bare argumentene for det du selv mener er riktig|Den lar være å konkludere, fordi alt i naturvitenskapen er usikkert|Den bruker flest vanskelige ord # Leseren skal kunne se at du har forstått motstanderen, og hvorfor du likevel lander der du gjør. # Hva må til for at en uenig leser skal få respekt for teksten?
5 # «Genmodifisert mat er unaturlig, altså farlig.» Hva er svakheten i argumentet? # At noe er unaturlig, sier ikke om det er farlig # Genmodifisert mat finnes ikke i noe land|Mat som er godt stekt, kan aldri være farlig|Argumentet bruker for mange tall og faguttrykk # Dette er en slutning fra «naturlig» til «bra». Mange naturlige stoffer er giftige. Svakheten betyr ikke at alle innvendinger mot GMO er dårlige. # Følger konklusjonen av påstanden?
5 # «Vi har alltid avlet på planter, så genredigering må være helt uproblematisk.» Hva er svakheten? # Likheter med avl gjør ikke at alle nye bruksmåter er uten risiko # Avl er et nytt fenomen, så vi har ingen erfaring med det|Genredigering og avl har ingenting til felles|Planter har ikke gener # Sammenligningen er relevant, men hver sak må vurderes for seg: hvilket gen, hvilken plante og hvilket miljø. # Holder det at noe ligner?
`,
  P: `
12 # Fakta kan undersøkes, verdier handler om hva som er rett. # Verdier kan måles med et måleinstrument.
12 # Genterapi i kroppsceller går ikke i arv. # Genterapi i kroppsceller går i arv til barna.
23 # I Norge vurderes hver GMO for seg. # I Norge er all bruk av genteknologi forbudt.
23 # Patent gir enerett i en begrenset periode. # Patent betyr at produktet er godkjent som trygt.
34 # Folk kan være enige om fakta og likevel uenige om hva vi bør gjøre. # Når alle kjenner fakta, blir alle enige.
34 # Å la være å bruke en teknologi kan også ha følger. # Det er alltid risikofritt å la være å bruke en ny teknologi.
45 # Et argument kan være svakt selv om konklusjonen er rimelig. # Hvis konklusjonen er rimelig, er argumentet godt.
`,
  B: `
1 # patent # enerett til å utnytte en oppfinnelse i en periode # patentet
2 # føre var-prinsippet # å beskytte seg mot alvorlig skade selv om kunnskapen er usikker # føre-var-prinsippet|føre var
2 # genteknologiloven # loven som gjelder genmodifiserte planter, dyr og mikroorganismer
2 # bioteknologiloven # loven som gjelder gentester, fosterdiagnostikk og genterapi hos mennesker
3 # samtykke # at noen frivillig sier ja etter å ha fått god informasjon # informert samtykke
3 # egenverdi # verdi noe har i seg selv, uten å være nyttig for oss # egenverdien
4 # konsekvensetikk # syn der resultatet avgjør om en handling er rett # konsekvensetikken
4 # pliktetikk # syn der noen handlinger er rette eller gale uansett resultat # pliktetikken
`,
  R: `
34 # Du skal skrive en drøfting om en ny genredigert plante. Hva er en god rekkefølge? # Forklare biologien|Finne hvem som blir berørt|Gi argumenter på begge sider|Si hva som er usikkert|Konkludere med begrunnelse # Konklusjonen må bygge på det du har skrevet før. # Hva må leseren vite først?
`,
  S: [
    { g: "123", sp: "Faktum eller verdi?", k: ["Faktum (kan undersøkes)", "Verdi (hva som er rett)"], hint: "Kan det måles eller telles? Eller handler det om hva vi bør?", t: `
0 # Pollenet spredte seg 60 meter # det kan måles
0 # Fire av ti spurte var skeptiske # det kan telles, selv om det handler om meninger
0 # Genet lager et protein som er giftig for noen larver # det kan undersøkes
0 # Behandlingen virket hos 29 av 31 pasienter # det er et resultat
0 # Avlingen ble 8 % større # det kan veies
1 # Alle bør få bestemme over sine egne gendata # «bør» handler om rettigheter
1 # Det er galt å eie livsformer # «galt» er en vurdering
1 # Dyr har krav på et godt liv # det er et syn på rettigheter
1 # Hensynet til villaksen må gå foran inntektene # det er en prioritering
1 # Vi skylder framtidige generasjoner å være forsiktige # det handler om plikt` },
    { g: "345", sp: "Hvilken etisk «brille» bruker argumentet?", k: ["Konsekvenser", "Rettigheter og plikter", "Rettferdig fordeling"], hint: "Handler det om resultatet, om en regel, eller om hvem som får hva?", t: `
0 # Det vil redde mange liv # resultatet avgjør
0 # Sprøytingen blir halvert # resultatet avgjør
0 # Genet kan spre seg til ville planter # en uønsket følge er også en konsekvens
1 # Ingen skal testes uten å ha sagt ja # retten til å bestemme selv
1 # Det er galt å bruke dyr bare som middel # en plikt uansett nytte
1 # Alle har rett til å la være å vite # en rettighet
2 # Bare rike land får råd til medisinen # hvem får nytten?
2 # Risikoen bæres av naboene, men gevinsten går til selskapet # nytte og risiko er ulikt fordelt
2 # Småbønder må ha samme tilgang til frøene # lik tilgang` }
  ],
  X: [
    ["1234", 3.5, (r, n) => { const s = r.av(SAKER), side = r.hel(0, 1), l = s[1 + side], a = s[2 - side], andre = r.av(SAKER.filter(x => x !== s)), k = r.sjanse(.5); return k ? { type: "valg", sp: `Sak: **${s[0]}**.\n\nHvilket utsagn er et argument **${side ? "mot" : "for"}**?`, svar: r.av(l), feil: [...a, "Saken har vært omtalt i mange aviser"], hint: "Tre av svarene passer ikke: to er på den andre siden, og ett er ikke et argument.", losning: `Argumenter for: ${s[1].map(x => "«" + x + "»").join(" og ")}.\nArgumenter mot: ${s[2].map(x => "«" + x + "»").join(" og ")}.\nHva som veier tyngst, må du vurdere selv.` } : { type: "sorter", sp: `Sak: **${s[0]}**.\n\nSorter argumentene.`, kurver: ["For", "Mot"], ting: r.bland([...s[1].map(x => [x, 0]), ...s[2].map(x => [x, 1])]), hint: "Taler det for å ta det i bruk, eller for å la være?", losning: "Begge sider har gode argumenter. Hva som veier tyngst, avhenger av fakta i saken og av verdiene dine." }; }],
    ["45", 2.5, r => { const s = r.av(SAKER), side = r.hel(0, 1), x = r.av(s[1 + side]), sp = s[2 - side]; return { type: "valg", sp: `Sak: **${s[0]}**.\n\nNoen sier: «${x}.» Hva er et relevant **motargument**?`, svar: r.av(sp), feil: [s[1 + side].find(y => y !== x), "De som mener det, forstår ikke biologi", "Folk flest har allerede bestemt seg"], hint: "Et motargument handler om saken, ikke om personen, og peker andre veien.", losning: `«${sp[0]}» og «${sp[1]}» peker den andre veien. Å angripe personen eller vise til hva folk flest mener, er ikke et svar på argumentet.` }; }]
  ],
  L: [{ g: "2345", tittel: "En tenkt høring", tekst: "**Bonde Amira:** «Med den nye byggsorten kan jeg gjødsle 20 % mindre. Det er bra for bekken.»\n\n**Naboen Olav:** «Jeg dyrker økologisk. Kommer pollenet hit, kan jeg miste merket mitt.»\n\n**Forskeren Linh:** «Bygg bestøver mest seg selv. I forsøkene våre fant vi genet i 0,1 % av plantene ti meter unna.»\n\n**Studenten Mateo:** «Jeg synes vi skal vente til flere uavhengige grupper har undersøkt det.»", q: `
Hvem kommer med et **måleresultat**? # Linh # Olav|Mateo|Ingen av dem # Linh oppgir et tall fra et forsøk. Amira forteller om egen erfaring eller forventning med gjødsel. # Hvem forteller om forsøk?
Hvilket prinsipp ligner mest på synet til Mateo? # Føre var-prinsippet # Retten til patent|Konsekvenser for bekken|At markedet bør bestemme # Mateo vil vente fordi kunnskapen er usikker. # Hva gjør man når man ikke vet nok?
Olav er bekymret for økonomien sin. Hvilket spørsmål er mest nyttig å undersøke? # Hvor langt og hvor ofte pollenet sprer seg # Om Olav er en hyggelig nabo|Om bygg er en god plante|Hva Amira mener om økologisk mat # Bekymringen kan delvis undersøkes med målinger. Så må noen bestemme hvor mye spredning som er akseptabelt. # Hvilket svar sier noe om risikoen Olav løper?
Hva kan **ikke** avgjøres med flere målinger alene? # Hvor stor risiko naboen skal måtte godta # Hvor langt pollenet når|Hvor mye gjødsel som trengs|Hvor stor avlingen blir # Hvor mye risiko som er rimelig, og hvem som skal bære den, er et verdispørsmål. # Hvilket spørsmål handler om hva som er rimelig?` }]
});

/* ---------- 6. Arv ---------- */
// Kjønnscellene til en genotype, og alle rutene i krysningsskjemaet
const kjonnsceller = g => { let ut = [""]; for (let i = 0; i < g.length; i += 2) ut = ut.flatMap(x => [x + g[i], x + g[i + 1]]); return ut; };
const sett = (a, b) => [...a].map((x, i) => [x, b[i]].sort((p, q) => p.toLowerCase() === q.toLowerCase() ? (p < q ? -1 : 1) : 0).join("")).join(""), ruter = (m, f) => kjonnsceller(m).flatMap(a => kjonnsceller(f).map(b => sett(a, b)));
const feno = g => g.match(/../g).map(p => /[A-Z]/.test(p) ? p[0].toUpperCase() : p[0]).join(""), tell = l => l.reduce((o, x) => (o[x] = (o[x] || 0) + 1, o), {});
const TREKK = [["erteplanter", "lilla blomster", "hvite blomster", "A", "blomst:#a765cf", "blomst:#ffffff"], ["erteplanter", "gule erter", "grønne erter", "G", "ert:#f2c230", "ert:#6db33f"], ["erteplanter", "runde erter", "rynkete erter", "R", "ert:#f2c230", "rynket:#f2c230"], ["erteplanter", "lang stengel", "kort stengel", "T"], ["bananfluer", "grå kropp", "svart kropp", "B"], ["bananfluer", "vanlige vinger", "korte vinger", "V"], ["marsvin", "svart pels", "hvit pels", "S"], ["marsvin", "ru pels", "glatt pels", "R"], ["tomatplanter", "røde frukter", "gule frukter", "R"], ["mus", "grå pels", "hvit pels", "C"], ["labradorer", "svart pels", "brun pels", "B"]];
const BLOD = { A: ["IAIA", "IAi"], B: ["IBIB", "IBi"], AB: ["IAIB"], 0: ["ii"] }, blodAv = g => /IA/.test(g) && /IB/.test(g) ? "AB" : /IA/.test(g) ? "A" : /IB/.test(g) ? "B" : "0", blodAllel = g => g.match(/I[AB]|i/g), blodBarn = (m, f) => blodAllel(m).flatMap(a => blodAllel(f).map(b => blodAv([a, b].sort().join(""))));
bio({
  id: "mendel", navn: "Arv med ett og to gener", ikon: "🌸", om: "Krysningsskjema, dominans, blodtyper og to gener på en gang.", tema: "om arv",
  forklar: () => [
    { t: "På 1850- og 1860-tallet krysset munken Gregor Mendel erteplanter med lilla og hvite blomster. Alle avkommene ble lilla. Hvor ble det av det hvite? Han krysset de lilla med hverandre, og da dukket hvitt opp igjen hos **omtrent hver fjerde** plante. Egenskapen hadde ikke forsvunnet. Den hadde bare vært **skjult**.", f: F.bilde("kryss", { navn: ["p", "f1", "f2"] }) },
    { t: "Hver plante har **to alleler** av hvert gen, ett fra hver forelder. **A** gir lilla og er **dominant**: Ett er nok. **a** gir hvit og er **recessiv** (vikende): Det må være to.\n**AA** og **aa** er **homozygote** (to like). **Aa** er **heterozygot**. Når det lages kjønnsceller, skilles allelene, så hver kjønnscelle får bare ett." },
    { t: "**Krysningsskjemaet** viser alle mulighetene. Skriv kjønnscellene til mor nedover og til far bortover, og fyll ut rutene. Her er Aa × Aa: 1 AA, 2 Aa og 1 aa. **Genotypene** er fordelt 1 : 2 : 1, og **fenotypene** 3 : 1. Sjansen for hvit blomst er 1 av 4, altså 25 %.", f: F.krysning("Aa", "Aa", { vis: { A: "blomst:#a765cf", a: "blomst:#ffffff" } }) },
    { t: "En lilla plante kan være AA eller Aa. Hvordan finner du ut det? Kryss den med en hvit (aa). Det heter **testkrysning**. Blir minst én av de nye plantene hvit, må den lilla være Aa. Blir alle lilla, er den trolig AA, og jo flere planter, desto sikrere er du.", f: F.krysning("Aa", "aa", { vis: { A: "blomst:#a765cf", a: "blomst:#ffffff" } }) },
    { t: "Ikke alt er dominant eller recessivt. Ved **ufullstendig dominans** blir Rr en mellomting: Rød og hvit løvemunn gir rosa. Ved **kodominans** synes begge fullt ut. Det gjelder blodtypene: Allelene $I^A$ og $I^B$ er kodominante, og $i$ er recessivt.", f: F.tabell([["Blodtype", "Genotype"], ["A", "$I^AI^A$ eller $I^Ai$"], ["B", "$I^BI^B$ eller $I^Bi$"], ["AB", "$I^AI^B$"], ["0", "$ii$"]]) },
    { t: "**To gener på en gang.** AaBb lager fire slags kjønnsceller: AB, Ab, aB og ab. Når genene ligger på ulike kromosomer, fordeles de **uavhengig**. AaBb × AaBb gir 16 ruter og forholdet **9 : 3 : 3 : 1** (begge dominante, bare den ene, bare den andre, ingen).", f: F.krysning("AaBb", "AaBb", {}) },
    { t: "**Snarvei:** Ta ett gen om gangen og gang sammen. Sjansen for aa er $\\frac{1}{4}$, og sjansen for bb er $\\frac{1}{4}$. Sjansen for aabb er $\\frac{1}{4} \\cdot \\frac{1}{4} = \\frac{1}{16}$. Det virker også for tre og fire gener, der skjemaet blir altfor stort." },
    { t: "**Husk:** Skriv kjønnscellene først. Dominant betyr *ikke* vanligst eller best. **Vanlig feil:** 3 : 1 betyr ikke at hvert fjerde barn *må* ha egenskapen. Hvert barn har 25 % sjanse, uansett hva søsknene fikk." }
  ],
  fig: { mus: () => F.krysning("Gg", "Gg", { vis: { GG: "#dddddd", Gg: "#f2c230", gg: "#8a8a99" } }) },
  D: [{ g: "12", b: "kryss", u: { f2: ["dom", "vik"], vik: ["p"] }, k: { p: "Generasjonen vi starter med", gam: "Celler med bare ett allel av hvert gen", f1: "Første generasjon avkom, der alle er like", f2: "Andre generasjon, der den skjulte egenskapen dukker opp igjen", vik: "Egenskapen som bare synes når begge allelene er like" } }],
  Q: `
1 # Hva betyr det at et allel er **dominant**? # Ett eksemplar er nok til at egenskapen synes # Det er det vanligste i bestanden ~ Dominante alleler kan være svært sjeldne.|Det er bedre enn det andre|Det må finnes i to eksemplarer ~ Det gjelder recessive alleler. # Dominans handler om hva som synes når allelene er ulike. # Hva skjer hos Aa?
1 # Hvilken genotype er **heterozygot**? # Aa # AA ~ To like alleler heter homozygot.|aa ~ To like alleler heter homozygot.|A ~ Det er en kjønnscelle, for der er det bare ett allel. # Hetero betyr ulik. Aa har to ulike alleler. # Se etter to ulike.
12 # Hvilke kjønnsceller lager en plante med genotypen Aa? # Halvparten A og halvparten a # Bare Aa ~ En kjønnscelle får bare ett av allelene.|Bare A, for A er dominant ~ Dominans påvirker ikke hvem som kommer med.|Tre firedeler A # Allelene skilles i meiosen, og hvert av dem havner i halvparten av kjønnscellene. # Hvor mange alleler er det plass til i en kjønnscelle?
2 # Hva er en **testkrysning**? # Å krysse med en som er homozygot recessiv # Å krysse med en som er homozygot dominant ~ Da blir alle like, og du lærer ingenting.|Å krysse to søsken|Å krysse to ulike arter # Partneren aa gir bare a. Da viser avkommet direkte hvilke kjønnsceller den ukjente lager. # Hvilken partner skjuler ingenting?
2 # Rød løvemunn (RR) krysses med hvit (rr), og alle avkommene blir rosa. Hva kalles dette? # Ufullstendig dominans # Kodominans ~ Da ville både rødt og hvitt vært synlig hver for seg, for eksempel som flekker.|Fullstendig dominans|Kjønnsbundet arv # Heterozygoten er en mellomting mellom de to. # Blir det en blanding, eller synes begge?
23 # Et barn har blodtype AB. Hva kan du si om foreldrene? # Ingen av dem har blodtype 0 # Begge har blodtype AB|En av dem har blodtype 0 ~ En med blodtype 0 kan bare gi allelet i.|Begge har blodtype A # Barnet har fått $I^A$ fra den ene og $I^B$ fra den andre. En forelder med ii har ingen av dem. # Hvilke alleler må barnet ha fått?
3 # Et foreldrepar (Aa × Aa) har tre barn uten den recessive egenskapen. Hva er sjansen for at det fjerde barnet får den? # 25 % # 100 % ~ Tidligere barn påvirker ikke det neste.|75 %|0 % # Hvert barn er en ny trekning med samme sjanse: 1 av 4. # Husker terningen hva den viste sist?
3 # Hva er grunnen til at genotypene 1 : 2 : 1 gir fenotypene 3 : 1? # AA og Aa ser like ut # aa er vanligere enn AA|Aa dør tidlig|Halvparten av allelene forsvinner # Ett dominant allel er nok, så AA (1) og Aa (2) gir samme fenotype: 1 + 2 = 3. # Hvilke genotyper ser like ut?
34 # Hvor mange ulike slags kjønnsceller kan en plante med genotypen AaBbDD lage? # 4 # 8 ~ DD gir bare D.|6|2 # A eller a, B eller b, men alltid D: 2 · 2 · 1 = 4. # Hvor mange valg er det for hvert gen?
34 # Hvilken forutsetning må være oppfylt for at AaBb × AaBb skal gi 9 : 3 : 3 : 1? # Genene fordeles uavhengig av hverandre # Genene ligger tett på samme kromosom ~ Da følges de ofte at.|Begge genene er kjønnsbundne|Det er nøyaktig 16 avkom # Genene må ligge på ulike kromosomer, eller langt fra hverandre på det samme. # Hva om de to genene satt fast i hverandre?
4 # To **svarte** marsvin får en hvit unge. Hva er genotypene til foreldrene når svart (S) er dominant? # Ss og Ss # SS og Ss ~ Da ville alle unger fått minst én S.|SS og SS|Ss og ss ~ Da ville den ene forelderen vært hvit. # Den hvite ungen er ss og har fått s fra begge. Begge er svarte og må også ha S. # Hvilke alleler har den hvite ungen, og hvem ga dem?
4 # En testkrysning av en plante med runde erter gir 12 avkom, alle runde. Hva er den beste konklusjonen? # Planten er trolig RR, men det er ikke helt sikkert # Planten er helt sikkert RR|Planten er Rr|Planten er rr # Var den Rr, ville sjansen for 12 runde på rad vært $(\\frac{1}{2})^{12}$, omtrent 0,02 %. Usannsynlig, men ikke umulig. # Hvor sannsynlig er dette hvis planten er Rr?
45 # Når to gule mus krysses, blir forholdet **2 gule : 1 grå**, ikke 3 : 1. Hva er forklaringen? # Fostre med to alleler for gul overlever ikke # Gult er recessivt ~ Da ville to gule bare fått gule unger.|Grå mus får flere unger|Genet sitter på X-kromosomet # GG-fostrene dør tidlig. Igjen er 2 Gg (gule) og 1 gg (grå). Gult er dominant for fargen, men allelet er dødelig i dobbel dose. # Hvilken rute i skjemaet mangler? # mus
45 # To rosa løvemunn (Rr) krysses. Hvordan fordeler fargene seg? # 1 rød : 2 rosa : 1 hvit # 3 røde : 1 hvit ~ Det gjelder ved fullstendig dominans.|Alle blir rosa|1 rød : 1 hvit # Ved ufullstendig dominans har hver genotype sin egen fenotype, så forholdet blir 1 : 2 : 1. # Hvor mange ulike fenotyper finnes det?
5 # Labradorer kan være svarte (B), brune (bb) eller gule. Genet E må ha minst ett dominant allel for at fargen skal komme ut i pelsen. Hvilken farge har en hund med BBee? # Gul # Svart ~ Den har allelet for svart, men fargen kommer ikke ut i pelsen.|Brun|En blanding av svart og brun # Uten E blir pelsen gul uansett hva det andre genet sier. At ett gen skjuler virkningen av et annet, heter **epistasi**. # Kommer fargen ut i pelsen når hunden er ee?
5 # Hva blir forholdet mellom svarte, brune og gule valper når to BbEe-labradorer får mange valper? # 9 : 3 : 4 # 9 : 3 : 3 : 1 ~ De to siste gruppene er begge ee, og de er gule.|3 : 1 : 0|12 : 3 : 1 # 9 har B og E (svarte), 3 har bb og E (brune), og 3 + 1 = 4 er ee (gule). # Hvilke av gruppene i 9 : 3 : 3 : 1 er gule?
5 # Begge foreldrene er Aa for tre ulike gener (AaBbDd). Hva er sjansen for et barn med aabbdd? # 1 av 64 # 1 av 16 ~ Det er for to gener.|3 av 64|1 av 12 # Gang sammen: ¼ · ¼ · ¼ = 1/64. # Ta ett gen om gangen.
`,
  P: `
12 # En kjønnscelle har ett allel av hvert gen. # En kjønnscelle har to alleler av hvert gen.
12 # aa er homozygot. # aa er heterozygot.
12 # Dominante alleler kan være sjeldne. # Dominante alleler er alltid de vanligste.
23 # Aa × Aa gir i gjennomsnitt 1 av 4 med aa. # Aa × Aa gir nøyaktig ett barn med aa av hvert fjerde.
23 # Foreldre uten en recessiv egenskap kan få barn med den. # Hvis ingen av foreldrene har egenskapen, kan ikke barna få den.
34 # Ved kodominans synes begge allelene fullt ut. # Ved kodominans blir egenskapen en mellomting.
34 # AaBb kan gi fire slags kjønnsceller. # AaBb kan gi to slags kjønnsceller.
45 # Ett gen kan skjule virkningen av et annet. # Hvert gen virker alltid helt uavhengig av de andre.
`,
  B: `
1 # dominant # allel som synes selv om det bare er ett av det # dominante
1 # recessiv # allel som bare synes når det er to like # recessivt|vikende|recessive
1 # homozygot # som har to like alleler av et gen # homozygote
1 # heterozygot # som har to ulike alleler av et gen # heterozygote
2 # testkrysning # krysning med en homozygot recessiv for å finne en ukjent genotype # testkrysningen
3 # kodominans # at begge allelene synes fullt ut hos heterozygoten # kodominant
3 # ufullstendig dominans # at heterozygoten blir en mellomting # intermediær arv
4 # epistasi # at ett gen skjuler virkningen av et annet # epistase
`,
  X: [
    ["12", 3, r => { const [hvem, dom, rec, b] = r.av(TREKK), a = b.toLowerCase(), G3 = [b + b, b + a, a + a], m = r.av(G3), f = r.av(m === a + a ? G3.slice(0, 2) : G3), T4 = ruter(m, f), nr = r.sjanse(.5), ant = nr ? T4.filter(g => g === a + a).length : T4.filter(g => g === b + a).length; const vis = TREKK.find(x => x[1] === dom); return { type: "tall", sp: `Hos ${hvem} er ${dom} (${b}) dominant over ${rec} (${a}). ${m} krysses med ${f}. Hvor mange av de fire rutene i skjemaet får genotypen **${nr ? a + a : b + a}**?`, fig: F.krysning(m, f, { skjul: true, alt: `Tomt krysningsskjema for ${m} og ${f}` }), svar: ant, hint: "Sett sammen bokstaven fra raden og bokstaven fra kolonnen.", losning: [{ t: `Rutene blir ${T4.join(", ")}. ${ant === 0 ? "Ingen" : ant} av dem er ${nr ? a + a : b + a}.`, f: F.krysning(m, f, vis[4] ? { vis: { [b]: vis[4], [a]: vis[5] } } : {}) }] }; }],
    ["23", 3, (r, n) => { const [hvem, dom, rec, b] = r.av(TREKK), a = b.toLowerCase(), G3 = [b + b, b + a, a + a], m = r.av(G3.slice(0, 2)), f = r.av(G3), F4 = ruter(m, f).map(feno), d = r.sjanse(.5), ant = F4.filter(x => x === (d ? b : a)).length, N = r.hel(5, 60) * 4, k = n === 3 && r.sjanse(.6); return k ? { type: "tall", sp: `Hos ${hvem} er ${dom} (${b}) dominant over ${rec} (${a}). Krysningen ${m} × ${f} gir ${N} avkom. Hvor mange av dem venter du skal ha ${d ? dom : rec}?`, svar: N * ant / 4, hint: "Finn andelen i skjemaet først, og gang med antallet.", losning: [{ t: `${ant} av 4 ruter gir ${d ? dom : rec}: $\\frac{${ant}}{4} \\cdot ${N} = ${N * ant / 4}$. Tallet er et gjennomsnitt, så i virkeligheten vil det variere litt.`, f: F.krysning(m, f, {}) }] } : { type: "tall", sp: `Hos ${hvem} er ${dom} (${b}) dominant over ${rec} (${a}). Hva er sjansen for ${d ? dom : rec} hos et avkom av ${m} × ${f}?`, svar: ant * 25, enhet: "%", hint: "Tegn skjemaet med fire ruter. Hver rute er 25 %.", losning: [{ t: `${ant} av 4 ruter gir ${d ? dom : rec}, altså ${ant * 25} %.`, f: F.krysning(m, f, {}) }] }; }],
    ["34", 2.5, r => { const [hvem, dom, rec, b] = r.av(TREKK), a = b.toLowerCase(), v = r.hel(0, 3), P4 = [[b + a, b + a, 3, 1], [b + a, a + a, 1, 1], [b + b, a + a, 1, 0], [a + a, a + a, 0, 1]], [m, f, d, q] = P4[v], s = r.hel(18, 40), stoy = r.av([-3, -2, -1, 1, 2]), x = d && q ? s * d + stoy : d ? 4 * s : 0, y = d && q ? s * q - stoy : q ? 4 * s : 0, navn = p => `${p[0]} × ${p[1]}`; return { type: "valg", sp: `Hos ${hvem} er ${dom} (${b}) dominant over ${rec} (${a}). En krysning ga ${x} avkom med ${dom} og ${y} med ${rec}. Hvilke genotyper hadde foreldrene trolig?`, svar: navn(P4[v]), feil: P4.filter((_, i) => i !== v).map(navn), hint: "Er forholdet nær 3 : 1, 1 : 1, eller er alle like?", losning: d && q ? `${x} : ${y} er omtrent ${d} : ${q}. Det er forholdet du venter fra ${m} × ${f}.` : `Alle er like. Av disse fire krysningene er det bare ${m} × ${f} som gir bare ${d ? dom : rec}.` }; }],
    ["2345", 2.5, (r, n) => { const mg = r.av(["IAIA", "IAi", "IBIB", "IBi", "IAIB", "ii"]), fg = r.av(["IAi", "IBi", "IAIB", "ii"]), B4 = blodBarn(mg, fg), hvilke = [...new Set(B4)], t = r.av(["A", "B", "AB", "0"]), ant = B4.filter(x => x === t).length, k = hvilke.length < 4 && hvilke.length > 1 && r.sjanse(.5); return k ? { type: "flervalg", sp: `Mor har genotypen ${G(mg)}, og far har ${G(fg)}. Hvilke blodtyper kan barna deres få?`, riktige: ["A", "B", "AB", "0"].filter(x => hvilke.includes(x)).map(x => "Type " + x), feil: ["A", "B", "AB", "0"].filter(x => !hvilke.includes(x)).map(x => "Type " + x), hint: "Fyll ut skjemaet med fire ruter.", losning: [{ t: `Rutene gir ${B4.map(x => "type " + x).join(", ")}.`, f: F.krysning(mg, fg, {}) }] } : { type: "tall", sp: `Mor har genotypen ${G(mg)}, og far har ${G(fg)}. Hva er sjansen for at et barn får blodtype **${t}**?`, svar: ant * 25, enhet: "%", hint: "Fyll ut skjemaet med fire ruter. Hver rute er 25 %.", losning: [{ t: `${ant === 0 ? "Ingen" : ant} av 4 ruter gir type ${t}: ${ant * 25} %.`, f: F.krysning(mg, fg, {}) }] }; }],
    ["45", 3, r => { const G2 = ["AaBb", "Aabb", "aaBb", "AaBB", "AABb", "aabb"], m = r.av(["AaBb", "AaBb", "Aabb", "aaBb"]), f = r.av(G2), R16 = ruter(m, f).map(feno), hv = r.av(["AB", "Ab", "aB", "ab"]), ant = R16.filter(x => x === hv).length, N = r.av([160, 320, 480, 640, 800]), navn = { AB: "lilla blomster og lang stengel", Ab: "lilla blomster og kort stengel", aB: "hvite blomster og lang stengel", ab: "hvite blomster og kort stengel" }[hv], ma = tell(ruter(m.slice(0, 2), f.slice(0, 2)).map(feno))[hv[0]] || 0, mb = tell(ruter(m.slice(2), f.slice(2)).map(feno))[hv[1]] || 0; return { type: "tall", sp: `Hos erter er lilla blomster (A) og lang stengel (B) dominante over hvite blomster (a) og kort stengel (b). Genene fordeles uavhengig. ${m} × ${f} gir ${N} avkom. Hvor mange venter du med ${navn}?`, svar: N * ant / 16, hint: "Ta ett gen om gangen, og gang sannsynlighetene sammen.", losning: `Sjansen for ${hv[0] === "A" ? "lilla" : "hvite"} er $\\frac{${ma}}{4}$, og for ${hv[1] === "B" ? "lang" : "kort"} $\\frac{${mb}}{4}$. $\\frac{${ma}}{4} \\cdot \\frac{${mb}}{4} \\cdot ${N} = ${N * ant / 16}$.` }; }]
  ],
  rask: `
Aa × Aa: andel aa # 25 % # 50 %|75 %|0 %
Aa × aa: andel aa # 50 % # 25 %|75 %|100 %
AA × aa: andel aa # 0 % # 25 %|50 %|100 %
aa × aa: andel aa # 100 % # 0 %|25 %|50 %
Aa × Aa: andel Aa # 50 % # 25 %|75 %|100 %
To like alleler # homozygot # heterozygot|haploid|dominant
To ulike alleler # heterozygot # homozygot|haploid|recessiv
$ii$ gir blodtype # 0 # A|B|AB
$I^AI^B$ gir blodtype # AB # A|B|0
AaBb: slags kjønnsceller # 4 # 2|8|16
AaBb × AaBb: aabb # 1 av 16 # 1 av 4|3 av 16|9 av 16
`
});

// Testkrysning AB/ab × ab/ab: fire klasser avkom. Foreldretypene er de to store
const XTREKK = [["rød-grønn fargesynssvakhet", "B"], ["hemofili", "H"]], xRuter = (m, f) => m.match(/X[A-Za-z]/g).flatMap(a => (f.match(/X[A-Za-z]|Y/g)).map(b => [a, b].sort((p, q) => p === "Y" ? 1 : q === "Y" ? -1 : p < q ? -1 : 1).join("")));
bio({
  id: "koblede", navn: "Koblede gener og kjønnsbundet arv", ikon: "🔗", om: "Gener som følges ad, og gener på X-kromosomet.", tema: "om koblede gener og kjønnsbundet arv",
  forklar: () => [
    { t: "Mendels regel om uavhengig fordeling gjelder når genene ligger på *ulike* kromosomer. Men du har rundt 20 000 gener og bare 23 kromosompar. Mange gener må altså dele kromosom. Slike gener er **koblet**: De reiser sammen, som passasjerer i samme buss.", f: F.bilde("kromosom", { navn: ["gen", "sentromer"] }) },
    { t: "Kan de aldri skilles? Jo, ved **overkrysning** i meiosen. Trykk på delene. Kromosomene fra mor og far bytter biter, og da kan A havne sammen med b. Avkom med slike nye kombinasjoner heter **rekombinanter**.", f: F.bilde("overkrysning", { utforsk: true }) },
    { t: "**Slik ser du kobling i tall.** Kryss AaBb (der AB kom fra den ene forelderen og ab fra den andre) med aabb.\n**Ikke koblet:** 1 : 1 : 1 : 1.\n**Koblet:** to store grupper (som foreldrene) og to små (rekombinantene).", f: F.tabell([["Avkom", "Ikke koblet", "Koblet"], ["AaBb", "50", "82"], ["aabb", "50", "78"], ["Aabb", "50", "19"], ["aaBb", "50", "21"]]) },
    { t: "**Rekombinasjonsfrekvensen** er andelen rekombinanter:\n$\\frac{19 + 21}{200} = 0{,}20 = 20$ %\nJo lenger genene ligger fra hverandre, desto oftere skjer det en overkrysning mellom dem. 1 % rekombinasjon er **1 centimorgan (cM)**. Slik ble de første genkartene laget i 1913, lenge før noen kjente til DNA. Mer enn 50 % kan det aldri bli.", f: F.steg([["\\frac{\\text{rekombinanter}}{\\text{alle}} \\cdot 100"]]) },
    { t: "**Kjønnsbundet arv.** Kvinner har vanligvis XX og menn XY. X-kromosomet har rundt 800 gener, Y har svært få. Sitter et recessivt allel på X, trenger en kvinne **to** for at det skal synes, men en mann bare **ett**. Han har ikke noe annet X som kan skjule det.", f: F.bilde("karyotype", { kjonn: "XY", navn: ["kjonn"] }) },
    { t: "**Eksempel: rød-grønn fargesynssvakhet.** Mor er bærer ($X^BX^b$), far har vanlig fargesyn ($X^BY$). Halvparten av sønnene får det, ingen av døtrene. Halvparten av døtrene blir bærere. Omtrent 8 av 100 gutter har det, men bare rundt 1 av 200 jenter.", f: F.krysning("XBXb", "XBY", {}) },
    { t: "**Kjennetegn på X-bundet recessiv arv:** Flere menn enn kvinner har det. En far gir det **aldri** til sønnen, for sønnen får Y-kromosomet fra ham. Alle døtrene til en mann som har det, blir minst bærere. Ofte hopper det over en generasjon, fra morfar til dattersønn." },
    { t: "**Husk:** Fire like grupper betyr ikke koblet. To store og to små betyr koblet. Rekombinasjonsfrekvens = rekombinanter delt på alle. **Vanlig feil:** Skriv alltid X og Y i kjønnsbundne krysninger, ellers mister du oversikten over hvem som er sønner og døtre." }
  ],
  fig: { bb: () => F.krysning("XBXb", "XBY", {}), kobl: () => F.tabell([["Avkom", "Antall"], ["AaBb", "41"], ["aabb", "39"], ["Aabb", "11"], ["aaBb", "9"]]), rep: () => F.tabell([["Avkom", "Antall"], ["AaBb", "8"], ["aabb", "7"], ["Aabb", "44"], ["aaBb", "41"]]) },
  D: [{ g: "123", b: "overkrysning", i: ["mor", "allel"], k: { mor: "Det ene kromosomet i paret, arvet fra den ene forelderen", kryss: "Her brekker kromatidene og limes på kryss", allel: "En utgave av et gen, her skrevet med en bokstav", ny: "Rekombinantene: en blanding av begge kromosomene" } }],
  Q: W`
1 # Hva betyr det at to gener er **koblet**? # De ligger på samme kromosom # De gir den samme egenskapen|De finnes bare hos menn|De er alltid dominante # Gener på samme kromosom arves ofte sammen, særlig når de ligger tett. # Hva deler de?
1 # Hvilket kjønnskromosom får en sønn vanligvis fra faren sin? # Y # X ~ X-kromosomet får han fra moren.|Både X og Y|Ingen av dem # Far gir X til døtrene og Y til sønnene. # Hva gjør at barnet blir en gutt?
12 # Hva heter prosessen som kan skille koblede gener? # Overkrysning # Replikasjon|Translasjon|Befruktning # I meiosen bytter like kromosomer biter med hverandre. # Hva skjer når kromosomene ligger tett sammen i meiosen?
12 # Hvorfor er rød-grønn fargesynssvakhet vanligere hos menn? # De har bare ett X-kromosom # Menn har flere gener|Allelet sitter på Y-kromosomet ~ Da ville ingen kvinner hatt det.|Menn trener øynene mindre # Ett recessivt allel er nok når det ikke er et X til som kan skjule det. # Hvor mange utgaver av genet har menn?
2 # Hva er sjansen for at **en sønn** av foreldrene i figuren får fargesynssvakhet? # 50 % # 25 % ~ Det er sjansen for et tilfeldig barn, både sønner og døtre.|100 %|0 % # Av de to rutene med Y er det én som har $X^b$. # Se bare på rutene med Y. # bb
2 # Hva kalles en kvinne som har allelet for hemofili på det ene X-kromosomet? # Bærer # Homozygot|Rekombinant|Klon # Hun kan gi allelet videre, og noen bærere har litt økt blødningstendens selv. # Hun «bærer» allelet.
23 # Hvilke avkom i tabellen er **rekombinanter**, når foreldretypene er AB og ab? # Aabb og aaBb # AaBb og aabb ~ De er like foreldretypene, og de er flest.|Bare aabb|Alle fire # Rekombinantene har nye kombinasjoner: A med b, og a med B. De er færrest når genene er koblet. # Hvilke grupper er minst? # kobl
3 # En mann med hemofili får barn med en kvinne uten allelet. Hva gjelder for barna? # Ingen får hemofili, men alle døtrene er bærere # Alle sønnene får hemofili ~ Sønnene får Y fra far og friskt X fra mor.|Halvparten av barna får hemofili|Alle barna er bærere # Døtrene får X-kromosomet til faren. Sønnene får Y-kromosomet hans. # Hva gir far til sønnene, og hva gir han til døtrene?
3 # Hvorfor kan rekombinasjonsfrekvensen aldri bli større enn 50 %? # Gener langt fra hverandre fordeles som om de var ukoblet # Halvparten av cellene har ikke meiose|Kromosomene er bare halvt så lange|Overkrysning skjer bare hos menn # Ved uavhengig fordeling er halvparten av avkommene rekombinanter. Flere overkrysninger kan bytte tilbake igjen. # Hva er andelen når genene ikke er koblet?
3 # Hva slags krysning viser best om to gener er koblet? # AaBb × aabb # AABB × aabb ~ Alle blir AaBb, så det viser ingenting.|aabb × aabb|AABB × AABB # Partneren aabb gir bare ab. Da ser vi rett på avkommet hvilke kjønnsceller den andre lagde. # Det er en testkrysning.
34 # Gen A og B har 4 % rekombinasjon, B og C har 11 %, og A og C har 15 %. Hvilken rekkefølge ligger de i? # A, B, C # A, C, B|B, A, C|Det kan ikke avgjøres # Den største avstanden er mellom de ytterste genene: A og C. 4 + 11 = 15 passer. # Hvilke to ligger lengst fra hverandre?
4 # Tabellen viser en testkrysning. Her er de to **største** gruppene Aabb og aaBb. Hva forteller det om AaBb-forelderen? # Den fikk Ab fra den ene og aB fra den andre # Den fikk AB fra den ene og ab fra den andre|Genene er ikke koblet ~ Da ville gruppene vært omtrent like.|Den har tre alleler # De største gruppene viser alltid hvordan allelene satt sammen hos forelderen. Her satt A sammen med b. # Hvilke kjønnsceller var vanligst? # rep
4 # En jente har hemofili A. Hva må gjelde når ingen ny mutasjon har skjedd? # Far har hemofili, og mor har minst ett allel for det # Bare mor må ha allelet|Begge foreldrene må ha hemofili ~ Mor kan være bærer.|Morfar må ha hemofili # Hun har allelet på begge X-kromosomene, ett fra hver forelder. Far har bare ett X, så han må ha hemofili. # Hvor kom de to X-kromosomene hennes fra?
4 # Hvorfor er Y-bundne egenskaper sjeldne, og hvordan arves de? # Y har få gener, og de går fra far til alle sønnene # Y har mange gener, og de går til alle barna|De går fra mor til sønn|De går fra far til datter # En egenskap på Y kan bare finnes hos menn og går uendret fra far til sønn. # Hvem får Y-kromosomet?
45 # Hvite øyne hos bananfluer er X-bundet og recessivt. En hvitøyd hunn krysses med en rødøyd hann. Hvordan blir avkommet? # Alle hannene hvitøyde, alle hunnene rødøyde # Alle rødøyde|Halvparten av hvert kjønn hvitøyde|Alle hunnene hvitøyde, alle hannene rødøyde # Hannene får X med hvitt fra mor. Hunnene får et rødt allel fra far. Et slikt mønster på tvers av kjønn viste i 1910 at gener sitter på kromosomer. # Hva får hannene fra mor?
5 # To gener har 30 % rekombinasjon i en testkrysning. Avstanden regnet via et gen midt imellom er 36 cM. Hvorfor er tallene ulike? # Doble overkrysninger blir ikke oppdaget # Genene flytter seg fra dag til dag|Rekombinasjon går bare én vei|Avstanden må alltid være 50 cM # Skjer det to overkrysninger mellom genene, kommer allelene tilbake til samme kromatid og ser ut som foreldretyper. # Hva skjer hvis bitene bytter plass to ganger?
5 # Et gen for en sjelden sykdom er ukjent, men arves nesten alltid sammen med en kjent DNA-variant. Hva kan forskerne slutte? # Genet ligger trolig nær varianten # Varianten er årsaken til sykdommen ~ Den kan bare være en nabo.|Genet ligger på et annet kromosom|Sykdommen skyldes miljøet # Kobling brukes til å finne ut hvor i genomet et gen ligger. Slik ble genet for blant annet cystisk fibrose funnet. # Hva betyr det at to steder nesten aldri skilles?
`,
  P: `
12 # Gener på samme kromosom kan arves sammen. # Alle gener fordeles uavhengig av hverandre.
12 # En sønn får X-kromosomet sitt fra mor. # En sønn får X-kromosomet sitt fra far.
23 # Jo lenger fra hverandre genene ligger, desto oftere skilles de. # Jo lenger fra hverandre genene ligger, desto sjeldnere skilles de.
23 # Kvinner kan også ha rød-grønn fargesynssvakhet. # Bare menn kan ha rød-grønn fargesynssvakhet.
34 # 1 % rekombinasjon tilsvarer 1 centimorgan. # 1 centimorgan er en hundredels centimeter på kromosomet.
34 # En far kan ikke gi en X-bundet egenskap til sønnen sin. # En far med en X-bundet egenskap gir den til alle sønnene.
45 # Fire like store grupper i en testkrysning tyder på at genene ikke er koblet. # Fire like store grupper i en testkrysning tyder på sterk kobling.
`,
  B: `
1 # koblede gener # gener som ligger på samme kromosom
2 # bærer # person som har et recessivt allel uten at egenskapen synes # bæreren
2 # kjønnsbundet arv # arv av gener som sitter på kjønnskromosomene
3 # rekombinant # avkom med en ny kombinasjon av alleler # rekombinanter
3 # rekombinasjonsfrekvens # andelen avkom med nye kombinasjoner # rekombinasjonsfrekvensen
4 # centimorgan # avstand der det er 1 % rekombinasjon # cM
4 # genkart # oversikt over rekkefølgen og avstanden mellom gener # genkartet
`,
  X: [
    ["345", 4, (r, n) => { const N = r.av([100, 200, 400, 500, 1000]), p = r.hel(2, 20) * 2, rek = N * p / 100, x = Math.round(rek / 2) - r.hel(0, Math.min(3, Math.floor(rek / 8))), y = rek - x, foreld = N - rek, u = Math.round(foreld / 2) + r.hel(0, 5), v = foreld - u, om = r.sjanse(.35), l = om ? [["AaBb", x], ["aabb", y], ["Aabb", u], ["aaBb", v]] : [["AaBb", u], ["aabb", v], ["Aabb", x], ["aaBb", y]]; return { type: "tall", sp: `AaBb krysses med aabb, og avkommet telles. Hva er rekombinasjonsfrekvensen?`, fig: F.tabell([["Avkom", "Antall"], ...l.map(z => [z[0], tall(z[1])])]), svar: p, enhet: "%", tol: .01, hvis: { [String(100 - p)]: "Du har brukt de største gruppene. Rekombinantene er de to minste." }, hint: "Legg sammen de to minste gruppene, og del på alle.", losning: `De to minste gruppene er rekombinantene: $\\frac{${x} + ${y}}{${tall(N)}} = \\frac{${rek}}{${tall(N)}} = ${tall(p / 100)} = ${p}$ %.` }; }],
    ["45", 2, r => { const a = r.hel(3, 14), b = r.hel(3, 14), l = r.bland(["A", "B", "C"]), navn = (x, y) => [x, y].sort().join(" og "), rad0 = r.bland([[navn(l[0], l[1]), a], [navn(l[1], l[2]), b], [navn(l[0], l[2]), a + b]]); return { type: "valg", sp: "Tabellen viser avstanden mellom tre gener på samme kromosom. Hvilket gen ligger **i midten**?", fig: F.tabell([["Gener", "Avstand"], ...rad0.map(z => [z[0], z[1] + " cM"])]), valg: ["A", "B", "C", "Kan ikke avgjøres"], svar: l[1], hint: "De to som er lengst fra hverandre, ligger ytterst.", losning: `Den største avstanden er ${a + b} cM, mellom ${navn(l[0], l[2])}. Da ligger ${l[1]} i midten, og $${a} + ${b} = ${a + b}$ stemmer.` }; }],
    ["1234", 3.5, (r, n) => { const [eg, b] = r.av(XTREKK), a = b.toLowerCase(), m = r.av([`X${b}X${a}`, `X${b}X${a}`, `X${b}X${b}`, `X${a}X${a}`]), f = r.av([`X${b}Y`, `X${b}Y`, `X${a}Y`]), R4 = xRuter(m, f), k = r.hel(0, n < 3 ? 1 : 3), har = g => !g.includes(b), sonner = R4.filter(g => g.includes("Y")), dotre = R4.filter(g => !g.includes("Y")); const [hvem, l, test] = [["en sønn får", sonner, har], ["en datter får", dotre, har], ["et barn (gutt eller jente) får", R4, har], ["en datter blir bærer av", dotre, g => g.includes(b) && g.includes(a)]][k], ant = l.filter(test).length, beskriv = g => ({ [`X${b}X${a}`]: "bærer", [`X${b}X${b}`]: "ikke bærer", [`X${a}X${a}`]: "har egenskapen", [`X${b}Y`]: "har ikke egenskapen", [`X${a}Y`]: "har egenskapen" })[g]; return { type: "tall", sp: `${stor(eg)} er X-bundet og recessivt. Mor er ${G(m)} (${beskriv(m)}), og far er ${G(f)} (${beskriv(f)}). Hva er sjansen for at ${hvem} ${k === 3 ? "allelet" : eg}?`, ...(n < 3 ? { fig: F.krysning(m, f, {}) } : {}), svar: ant / l.length * 100, enhet: "%", hint: k === 2 ? "Se på alle fire rutene." : `Se bare på rutene for ${k ? "døtrene (uten Y)" : "sønnene (med Y)"}.`, losning: [{ t: `${k === 2 ? "Av alle fire rutene" : k ? "Av de to rutene uten Y" : "Av de to rutene med Y"} er det ${ant === 0 ? "ingen" : ant} som passer: ${ant / l.length * 100} %.`, f: F.krysning(m, f, {}) }] }; }],
    ["5", 2.5, r => { const c = r.hel(2, 20) * 2, N = r.av([100, 200, 500, 1000]), ny = r.sjanse(.5), sv = ny ? N * c / 200 : N * (100 - c) / 200; return { type: "tall", sp: `Avstanden mellom gen A og B er ${c} cM. En forelder har AB på det ene kromosomet og ab på det andre, og krysses med aabb. Hvor mange av ${tall(N)} avkom venter du har genotypen **${ny ? "Aabb" : "AaBb"}**?`, svar: sv, hint: "Rekombinantene fordeler seg likt på to grupper. Det gjør foreldretypene også.", losning: ny ? `${c} % er rekombinanter, og halvparten av dem er Aabb: $${tall(N)} \\cdot ${tall(c / 100)} : 2 = ${tall(sv)}$.` : `$100 - ${c} = ${100 - c}$ % er foreldretyper, og halvparten av dem er AaBb: $${tall(N)} \\cdot ${tall((100 - c) / 100)} : 2 = ${tall(sv)}$.` }; }]
  ],
  rask: `
Sønnen får X fra # mor # far|begge|ingen
Datteren får X fra # begge # bare mor|bare far|ingen
Koblede gener ligger på # samme kromosom # hvert sitt kromosom|ribosomet|mRNA
Skiller koblede gener # overkrysning # translasjon|spleising|mitose
1 % rekombinasjon er # 1 cM # 1 cm|10 cM|50 cM
Ikke koblet: rekombinanter # 50 % # 0 %|25 %|100 %
De små gruppene er # rekombinanter # foreldretyper|bærere|kloner
Nye kombinasjoner # rekombinanter # foreldretyper|homozygote|mutanter
Har allelet, men det synes ikke # bærer # klon|vektor|mutant
Y går fra far til # sønn # datter|begge|ingen
`
});

// En familie i tre generasjoner. Personene får genotyper etter arvegangen, og bare tavler med ett mulig svar brukes.
// personer: [kjønn, far, mor, genotype]; genotypen er antall alleler for egenskapen (X-bundet: menn har 0 eller 1)
const FAM = [["m"], ["k"], ["b", 0, 1], ["b", 0, 1], ["b", 0, 1], ["p", 3], ["b", 3, 5], ["b", 3, 5], ["b", 3, 5]];
const synes = (p, art) => art === "AD" ? p.g > 0 : art === "AR" ? p.g === 2 : p.k === "m" ? p.g === 1 : p.g === 2;
const familie = (r, art, krav) => { for (let n = 0; n < 4000; n++) { const P = []; for (const [t, x, y] of FAM) { let k = t === "m" || t === "k" ? t : t === "p" ? (P[x].k === "m" ? "k" : "m") : r.av(["m", "k"]), g; if (t === "b") { const [far, mor] = P[x].k === "m" ? [P[x], P[y]] : [P[y], P[x]], gi = p => p.g === 0 ? 0 : p.g === 2 ? 1 : r.hel(0, 1); g = art === "XR" ? gi(mor) + (k === "k" ? far.g : 0) : gi(mor) + gi(far); } else g = art === "XR" && k === "m" ? r.hel(0, 1) : r.av(art === "AD" ? [0, 0, 1, 1] : [0, 1, 1, 2]); P.push({ k, g }); } P.forEach(p => { p.s = synes(p, art); p.b = !p.s && p.g === 1; }); if (krav(P)) return P; } return null; };
const TNR = ["I-1", "I-2", "II-1", "II-2", "II-3", "II-4", "III-1", "III-2", "III-3"], ROM = [0, 1, 2, 3, 5, 4, 6, 7, 8];
const tavle = (P, { baerere, merk, farge } = {}) => { const s = i => P[i].k + (P[i].s ? "*" : "") + (baerere && P[i].b ? "+" : ""); return F.slektstavle({ par: [s(0), s(1)], barn: [s(2), { par: [s(3), s(5)], barn: [s(6), s(7), s(8)] }, s(4)] }, { nummer: true, merk: merk || [], farge, alt: "Slektstavle med tre generasjoner" }); };
const nrAv = i => TNR[ROM.indexOf(i)], KULL = [[0, 1, [2, 3, 4]], [3, 5, [6, 7, 8]]];
// Kjennetegnene som avgjør: foreldre uten → datter med (AR); foreldre med → datter uten (AD)
const arTegn = P => KULL.flatMap(([a, b, l]) => P[a].s || P[b].s ? [] : l.filter(i => P[i].s && P[i].k === "k").map(i => [a, b, i])), adTegn = P => KULL.flatMap(([a, b, l]) => P[a].s && P[b].s ? l.filter(i => !P[i].s && P[i].k === "k").map(i => [a, b, i]) : []);
bio({
  id: "stamtavler", navn: "Stamtavler", ikon: "🌳", om: "Les et slektstre og finn ut hvordan en egenskap arves.", tema: "om stamtavler og arveganger",
  forklar: () => [
    { t: "Hos planter kan vi gjøre krysninger. Hos mennesker må vi se på familier slik de er. En **stamtavle** (slektstavle) er et kart over hvem som har en egenskap. Med den kan du ofte finne ut hvordan den arves, og hvor stor sjansen er for neste barn. Trykk på delene.", f: F.bilde("slektstavle", { utforsk: true }) },
    { t: "**Reglene:** Firkant er mann, sirkel er kvinne. Fylt betyr at personen *har egenskapen*. Vannrett strek er et par, og barna henger under. Generasjonene har romertall, og personene nummereres fra venstre. **II-3** er person nummer 3 i andre generasjon.", f: F.slektstavle({ par: ["m", "k*"], barn: ["k", { par: ["m*", "k"], barn: ["k", "m*"] }] }, { nummer: true, merk: ["II-3"], alt: "Slektstavle der II-3 er merket" }) },
    { t: "**Tegn 1: Foreldre uten egenskapen får barn med den.** Da må den være **recessiv**, for begge har skjult et allel. Er barnet en **datter**, må genet sitte på et vanlig kromosom (**autosomalt**). Hvorfor? Var det X-bundet, måtte datteren fått det fra far også, og da ville han hatt egenskapen selv.", f: F.slektstavle({ par: ["m", "k"], barn: ["m", "k*", "k"] }, { nummer: true, alt: "Foreldre uten egenskapen har en datter med den" }) },
    { t: "**Tegn 2: To foreldre med egenskapen får et barn uten.** Da er egenskapen **dominant**. Var den recessiv, ville begge vært aa, og alle barna også. Er barnet uten egenskapen en **datter**, er den autosomal. En dominant egenskap på X hos far ville alle døtrene fått.", f: F.slektstavle({ par: ["m*", "k*"], barn: ["k", "m*", "k*"] }, { nummer: true, alt: "Foreldre med egenskapen har en datter uten den" }) },
    { t: "**Tegn 3: X-bundet recessiv.** Flest menn har den, og den går fra bærende mor til sønn. Men pass på: Foreldre uten egenskapen med en *sønn* som har den, kan også være autosomal recessiv. Du trenger mer for å avgjøre det, for eksempel at bærerne er kjent og merket med prikk.", f: F.slektstavle({ par: ["m", "k+"], barn: ["m*", { par: ["k+", "m"], barn: ["m*", "k"] }] }, { nummer: true, alt: "Slektstavle med bærere merket med prikk" }) },
    { t: "**Sett på genotyper.** Er den recessiv, skriver du aa på alle som har den. De andre har minst én A. Så resonnerer du: Et barn med aa har fått a fra begge, altså er foreldrene Aa. Noen ganger kan du bare skrive **A–**, for det er umulig å vite det siste allelet." },
    { t: "**Et klassisk spørsmål:** Hassans bror har en autosomal recessiv tilstand. Hassan og foreldrene har den ikke. Hva er sjansen for at Hassan er bærer? Foreldrene er Aa × Aa. Vi *vet* at Hassan ikke er aa. Av de tre rutene som er igjen (AA, Aa, Aa), er to bærere: **2 av 3**, ikke 1 av 2.", f: F.krysning("Aa", "Aa", { merk: [0, 1, 2] }) },
    { t: "**Husk:** Uten → med: recessiv. Med → uten: dominant. Datter avgjør om det er autosomalt. Mennesker med arvelige tilstander er mennesker først. Derfor sier vi «en person *med* cystisk fibrose», og mange tilstander kan i dag behandles godt." }
  ],
  D: [{ g: "12", b: "slektstavle", i: ["mann", "kvinne", "foreldre", "sosken", "har", "baerer"], v: { mann: ["baerer", "foreldre"], kvinne: ["baerer", "foreldre"], har: ["kvinne", "sosken"], baerer: ["kvinne", "sosken"] }, k: { mann: "Firkant uten farge: en gutt eller mann uten egenskapen", kvinne: "Sirkel uten farge: en jente eller kvinne uten egenskapen", foreldre: "To personer som har fått barn sammen", sosken: "Personer som henger ned fra den samme streken", har: "En person som har egenskapen vi ser på", baerer: "Har allelet, men ikke egenskapen" } }],
  Q: `
1 # Hva betyr en **firkant** i en stamtavle? # Mann eller gutt # Kvinne eller jente ~ Kvinner tegnes som sirkler.|En som har egenskapen ~ Det vises med farge.|En bærer ~ Det vises med en prikk. # Firkant er mann, sirkel er kvinne. # Den andre formen er en sirkel.
1 # Hva betyr et **fylt** symbol? # Personen har egenskapen # Personen er bærer uten å ha egenskapen|Personen er en mann|Personen har barn # Fargen viser hvem som har egenskapen vi undersøker. # Hva er det tavla handler om?
12 # Foreldre uten egenskapen får et barn med den. Hva må gjelde? # Den er recessiv # Den er dominant ~ Da måtte minst én av foreldrene hatt den.|Den er ikke arvelig|Bare far har allelet # Allelet var skjult hos foreldrene. (Vi ser bort fra nye mutasjoner.) # Kan et dominant allel være skjult?
2 # Begge foreldrene har egenskapen, men ett av barna har den ikke. Hva må gjelde? # Den er dominant # Den er recessiv ~ Da ville begge vært aa, og alle barna måtte hatt den.|Den er X-bundet recessiv|Barnet er adoptert # Begge foreldrene er Aa, og barnet har fått a fra begge. # Hvilken genotype har barnet uten egenskapen?
23 # Hva er sjansen for at en frisk søster av en med en autosomal recessiv sykdom er **bærer**, når foreldrene er friske? # 2 av 3 # 1 av 2 ~ Det gjelder før du vet at hun er frisk.|1 av 4|3 av 4 # Aa × Aa gir AA, Aa, Aa og aa. Hun er ikke aa. Av de tre som er igjen, er to Aa. # Hvilken rute kan du stryke?
3 # En far og sønnen hans har den samme X-bundne egenskapen. Hvorfor kan ikke sønnen ha fått den fra far? # Far gir Y-kromosomet til sønnen # Far gir begge kjønnskromosomene|Sønner arver bare fra far|X-kromosomet blir ødelagt i sædcellen # Sønnen får sitt eneste X fra mor. Har han en X-bundet egenskap, må allelet komme fra henne. # Hvilket kjønnskromosom får sønnen fra far?
3 # En autosomal dominant tilstand: Far har den og er Aa, mor har den ikke. Hva er sjansen for hvert barn? # 50 % # 25 % ~ Det gjelder Aa × Aa ved recessiv arv.|75 %|100 % # Aa × aa gir halvparten Aa. # Tegn skjemaet Aa × aa.
34 # Hvorfor kan to døve foreldre få hørende barn, selv om de har recessive former for døvhet? # De kan ha feil i ulike gener # Døvhet kan aldri arves|Barnet har mutert tilbake|Recessive alleler forsvinner i neste generasjon # Er mor aaBB og far AAbb, blir barnet AaBb. Barnet har ett virksomt allel av hvert gen. Mange gener er viktige for hørselen. # Må det være det samme genet?
4 # Foreldrene er friske, og en **sønn** har en arvelig tilstand. Hvorfor kan du ikke avgjøre om den er autosomal eller X-bundet? # Begge arvegangene passer med det vi ser # Sønner kan ikke ha recessive tilstander|Tavla mangler besteforeldre, og da er den ugyldig|Den må være dominant # Autosomalt: Begge er Aa. X-bundet: Mor er bærer. Begge deler gir friske foreldre og en sønn med tilstanden. # Prøv begge, og se om en av dem gir en motsigelse.
4 # Hvorfor er sjeldne recessive tilstander vanligere når foreldrene er i nær slekt? # De kan ha arvet det samme sjeldne allelet # De får flere nye mutasjoner|Dominante alleler blir borte|Barna får færre kromosomer # Søskenbarn deler i snitt 1/8 av arvestoffet. Da er sjansen større for at begge er bærere av det samme. De fleste barna er likevel friske. # Hvor kan et sjeldent allel ha kommet fra?
45 # Huntingtons sykdom er dominant og viser seg ofte først i voksen alder. Hvilken utfordring gir det for familien? # Man kan ha fått barn før man vet at man har allelet # Den hopper alltid over en generasjon|Bare kvinner kan testes|Ingen kan få svar på om de har allelet # Mange får barn før tilstanden viser seg. En gentest kan gi svar, men alle har rett til å la være å vite. Genetisk veiledning er et tilbud. # Når viser den seg?
5 # En kvinne har en tilstand. Alle barna hennes får den også, men ingen av barna til *sønnene* hennes. Hva kan forklare det? # Genet sitter i mitokondriene # Genet sitter på Y-kromosomet|Det er autosomal dominant arv|Det er X-bundet recessiv arv # Mitokondriene, med sitt eget DNA, kommer fra eggcellen. Derfor går slike tilstander fra mor til alle barna, men ikke videre fra menn. # Hva får barnet bare fra mor?
5 # I en familie har noen med det dominante allelet ingen tegn på tilstanden. Hva kalles det, og hva betyr det for tolkningen? # Ufullstendig penetrans, og den kan se ut som om den hopper over noen # Kodominans, og den er egentlig recessiv|Kobling, og genet ligger på X|Rekombinasjon, og tavla er feil # Andre gener og miljø kan påvirke om et allel gir utslag. Da må man være forsiktig med å utelukke dominant arv. # Hva kan gjøre at allelet ikke synes?
`,
  P: `
12 # Personer nummereres fra venstre i hver generasjon. # Personer nummereres etter hvor gamle de er i hele slekten.
12 # Foreldre uten egenskapen kan ha skjulte alleler for den. # Har ingen av foreldrene egenskapen, er den ikke arvelig.
23 # Når to med egenskapen får et barn uten, er den dominant. # Når to med egenskapen får et barn uten, er den recessiv.
23 # En som er aa, har fått a fra begge foreldrene. # En som er aa, har fått begge allelene fra mor.
34 # Friske søsken av en med en recessiv sykdom er bærere med sannsynlighet 2/3. # Friske søsken av en med en recessiv sykdom er alltid bærere.
34 # En datter med en X-bundet recessiv egenskap har en far som har den. # En datter kan ikke ha en X-bundet recessiv egenskap.
45 # Noen ganger passer flere arveganger med samme stamtavle. # En stamtavle har alltid bare én mulig arvegang.
`,
  B: `
1 # stamtavle # kart over hvem i en familie som har en egenskap # slektstavle|stamtavlen|slektstavlen
2 # autosomal # som gjelder kromosomene som ikke er kjønnskromosomer # autosomalt
3 # arvegang # måten en egenskap går fra foreldre til barn på # arvegangen
3 # X-bundet # som gjelder et gen på X-kromosomet # X bundet
4 # penetrans # hvor stor andel av dem med allelet som får egenskapen # penetransen
4 # genetisk veiledning # samtale med fagfolk om arv, risiko og valg
`,
  X: [
    ["345", 5, (r, n) => { const art = r.av(["AR", "AD", "XR"]), P = art === "AR" ? familie(r, "AR", p => arTegn(p).length && p.filter(x => x.s).length <= 4) : art === "AD" ? familie(r, "AD", p => adTegn(p).length && p.some(x => !x.s)) : familie(r, "XR", p => p.some((x, i) => x.s && i > 1 && x.k === "m" && KULL.some(([a, b, l]) => l.includes(i) && !p[a].s && !p[b].s)) && p.filter(x => x.s).length >= 2), T3 = { AR: "Autosomal recessiv", AD: "Autosomal dominant", XR: "X-bundet recessiv" }; const t = art === "AR" ? arTegn(P)[0] : art === "AD" ? adTegn(P)[0] : KULL.flatMap(([a, b, l]) => l.filter(i => P[i].s && P[i].k === "m" && !P[a].s && !P[b].s).map(i => [a, b, i]))[0], [a, b, i] = t, far = P[a].k === "m" ? a : b; return { type: "valg", sp: `Hvilken arvegang har egenskapen i denne familien?${art === "XR" ? " **Alle** bærere er merket med en prikk." : ""} (Ingen nye mutasjoner, og alle med et dominant allel har egenskapen.)`, fig: tavle(P, { baerere: art === "XR" }), valg: ["Autosomal recessiv", "Autosomal dominant", "X-bundet recessiv", "Y-bundet"], svar: T3[art], hint: art === "XR" ? "Se på en sønn med egenskapen og foreldrene hans. Er faren bærer?" : "Finn et foreldrepar som er like hverandre, og et barn som er ulikt dem.", losning: [{ t: art === "AR" ? `${nrAv(a)} og ${nrAv(b)} har ikke egenskapen, men barnet ${nrAv(i)} har den. Da er den recessiv. ${nrAv(i)} er en datter, og faren har den ikke, så den kan ikke være X-bundet.` : art === "AD" ? `${nrAv(a)} og ${nrAv(b)} har egenskapen, men datteren ${nrAv(i)} har den ikke. Da kan den ikke være recessiv. Siden far har den og datteren ikke, er den heller ikke X-bundet.` : `${nrAv(i)} har egenskapen, men foreldrene har den ikke, så den er recessiv. Faren ${nrAv(far)} er ikke bærer. Da har sønnen bare fått allelet fra mor, og ett er nok. Det skjer bare når genet sitter på X.`, f: tavle(P, { baerere: art === "XR", merk: [nrAv(a), nrAv(b), nrAv(i)] }) }] }; }],
    ["234", 3, r => { const P = familie(r, "AR", p => arTegn(p).length && p.filter(x => x.s).length <= 4), svarFor = i => { if (P[i].s) return "aa"; const barn = KULL.filter(([a, b]) => a === i || b === i).flatMap(x => x[2]), k = KULL.find(x => x[2].includes(i)); return barn.some(j => P[j].s) || k && (P[k[0]].s || P[k[1]].s) ? "Aa" : "AA eller Aa"; }, ulike = ["aa", "Aa", "AA eller Aa"].map(s => P.map((_, i) => i).filter(i => svarFor(i) === s)).filter(l => l.length), i = r.av(r.av(ulike)), sv = svarFor(i); return { type: "valg", sp: `Egenskapen i tavla er autosomal og recessiv (a). Hva kan du si om genotypen til **${nrAv(i)}**?`, fig: tavle(P, { merk: [nrAv(i)] }), valg: ["AA", "Aa", "aa", "AA eller Aa"], svar: sv, hint: "Har personen egenskapen? Hvis ikke: Har barna eller foreldrene den?", losning: sv === "aa" ? `${nrAv(i)} har egenskapen. Den er recessiv, så personen må ha to: aa.` : sv === "Aa" ? `${nrAv(i)} har ikke egenskapen og har derfor minst én A. Men personen har ${KULL.some(([a, b, l]) => (a === i || b === i) && l.some(j => P[j].s)) ? "et barn med egenskapen og må ha gitt det en a" : "en forelder med egenskapen (aa) og må ha fått en a"}. Altså Aa.` : `${nrAv(i)} har minst én A. Verken foreldre eller barn i tavla avslører det andre allelet, så det kan være AA eller Aa.` }; }],
    ["12", 3, r => { const P = familie(r, r.av(["AR", "AD"]), p => p.filter(x => x.s).length >= 2 && p.filter(x => x.s).length <= 5), k = r.hel(0, 3), i = r.hel(0, 8); return k === 0 ? { type: "tall", sp: "Hvor mange i familien har egenskapen?", fig: tavle(P), svar: P.filter(x => x.s).length, hint: "Tell de fylte symbolene.", losning: `Det er ${P.filter(x => x.s).length} fylte symboler: ${ROM.filter(j => P[j].s).map(nrAv).join(", ")}.` } : k === 1 ? { type: "valg", sp: `Hva kan du lese om **${nrAv(i)}**?`, fig: tavle(P), valg: ["Mann med egenskapen", "Mann uten egenskapen", "Kvinne med egenskapen", "Kvinne uten egenskapen"], svar: `${P[i].k === "m" ? "Mann" : "Kvinne"} ${P[i].s ? "med" : "uten"} egenskapen`, hint: "Romertallet er generasjonen. Tell så fra venstre.", losning: `${nrAv(i)} er en ${P[i].k === "m" ? "firkant (mann)" : "sirkel (kvinne)"} og er ${P[i].s ? "fylt" : "ikke fylt"}.` } : k === 2 ? (() => { const kj = r.av(["m", "k"]), l = ROM.filter(j => P[j].k === kj); return { type: "tall", sp: `Hvor mange **${kj === "m" ? "menn og gutter" : "kvinner og jenter"}** er det i tavla?`, fig: tavle(P), svar: l.length, hint: "Firkanter er menn, sirkler er kvinner.", losning: `${kj === "m" ? "Firkantene" : "Sirklene"} er ${l.map(nrAv).join(", ")}.` }; })() : { type: "valg", sp: `Hvem er foreldrene til **III-${1 + i % 3}**?`, fig: tavle(P, { merk: ["III-" + (1 + i % 3)] }), svar: "II-2 og II-3", feil: ["I-1 og I-2", "II-1 og II-2", "II-3 og II-4"], hint: "Følg streken oppover.", losning: "Streken fra III går opp til paret II-2 og II-3. I-1 og I-2 er besteforeldrene." }; }],
    ["2345", 2.5, (r, n) => { const [navn, f, m] = r.av([["cystisk fibrose", "Aa", "Aa"], ["cystisk fibrose", "Aa", "aa"], ["Føllings sykdom", "Aa", "Aa"], ["Føllings sykdom", "AA", "Aa"], ["albinisme", "Aa", "Aa"], ["albinisme", "Aa", "aa"], ["sigdcellesykdom", "Aa", "Aa"], ["sigdcellesykdom", "AA", "aa"]]), R4 = ruter(f, m), k = n < 4 ? r.hel(0, 1) : r.hel(1, 3), sy = R4.filter(x => x === "aa").length / 4, ba = R4.filter(x => x === "Aa").length / 4, info = `${stor(navn)} er autosomal recessiv. Den ene forelderen er ${f}, den andre er ${m}.`; const [sp, sv, los] = [[`Hva er sjansen for at et barn får ${navn}?`, sy * 100, `${sy * 4} av 4 ruter er aa: ${sy * 100} %.`], ["Hva er sjansen for at et barn blir **bærer** (Aa)?", ba * 100, `${ba * 4} av 4 ruter er Aa: ${ba * 100} %.`], [`De får to barn. Hva er sjansen for at **ingen** av dem får ${navn}? Svar i prosent med én desimal hvis det trengs.`, avr((1 - sy) ** 2 * 100, 2), `Hvert barn har ${100 - sy * 100} % sjanse for ikke å få den. $${tall(1 - sy)} \\cdot ${tall(1 - sy)} = ${tall((1 - sy) ** 2)}$, altså ${tall(avr((1 - sy) ** 2 * 100, 2))} %.`], [`De får to barn. Hva er sjansen for at **begge** får ${navn}? Svar i prosent.`, avr(sy * sy * 100, 2), `$${tall(sy)} \\cdot ${tall(sy)} = ${tall(sy * sy)}$, altså ${tall(avr(sy * sy * 100, 2))} %.`]][k]; return { type: "tall", sp: `${info} ${sp}`, svar: sv, tol: .06, enhet: "%", hint: k > 1 ? "Gang sannsynlighetene for hvert barn sammen." : "Tegn krysningsskjemaet.", losning: [{ t: los, f: F.krysning(f, m, {}) }] }; }]
  ],
  rask: `
Firkant # mann # kvinne|bærer|tvilling
Sirkel # kvinne # mann|bærer|død
Prikk i symbolet # bærer # tvilling|død|yngst
Uten får barn med # recessiv # dominant|umulig|koblet
Med får barn uten # dominant # recessiv|umulig|klonet
Romertall viser # generasjon # alder|genotype|kjønn
Ikke kjønnskromosom # autosom # allel|histon|plasmid
Frisk søsken: bærer? # 2/3 # 1/2|1/4|3/4
Aa × Aa: sjanse for aa # 1/4 # 1/2|3/4|2/3
Aa × aa: sjanse for Aa # 1/2 # 1/4|3/4|1
`
});

/* ---------- Kjikvadrattest ---------- */
const KRIT = { 1: 3.84, 2: 5.99, 3: 7.81, 4: 9.49 }, krittab = () => F.tabell([["Frihetsgrader", "Kritisk verdi (5 %)"], ["1", "3,84"], ["2", "5,99"], ["3", "7,81"], ["4", "9,49"]]), kji = (O, E) => O.reduce((s, o, i) => s + (o - E[i]) ** 2 / E[i], 0);
// Forsøk med forventet fordeling: [tekst, [grupper], [forhold]]
const FORHOLD = [["Lilla erteplanter (Aa) krysses med hverandre", ["lilla", "hvite"], [3, 1]], ["Gule erter (Gg) krysses med hverandre", ["gule", "grønne"], [3, 1]], ["En ru marsvinhann (Rr) krysses med glatte hunner (rr)", ["ru", "glatte"], [1, 1]], ["Grå bananfluer (Bb) krysses med svarte (bb)", ["grå", "svarte"], [1, 1]], ["Rosa løvemunn (Rr) krysses med hverandre", ["røde", "rosa", "hvite"], [1, 2, 1]], ["Erteplanter med genotypen AaBb krysses med aabb", ["AaBb", "Aabb", "aaBb", "aabb"], [1, 1, 1, 1]], ["Erteplanter med genotypen AaBb krysses med hverandre", ["gule runde", "gule rynkete", "grønne runde", "grønne rynkete"], [9, 3, 3, 1]]];
const VALGFORSOK = [["Skrukketroll kan velge mellom en lys og en mørk side", ["lys", "mørk"]], ["Skrukketroll kan velge mellom fuktig og tørt papir", ["fuktig", "tørt"]], ["Meitemark kan velge mellom sand, leire og mold", ["sand", "leire", "mold"]], ["Humler kan velge mellom blå, gule, hvite og røde papirblomster", ["blå", "gule", "hvite", "røde"]], ["Mus i en labyrint kan gå til høyre eller venstre", ["høyre", "venstre"]]];
const kjidata = (r, stort) => { const val = r.sjanse(.5), [t, navn, f] = val ? [...r.av(VALGFORSOK)] : r.av(FORHOLD), fo = f || navn.map(() => 1), sum = fo.reduce((a, b) => a + b, 0), m = sum === 16 ? r.av([10, 20]) : sum === 4 ? r.av([10, 20, 25, 40, 50]) : r.av([20, 25, 40, 50]), E = fo.map(x => x * m), kr = KRIT[navn.length - 1]; for (let k = 0; k < 500; k++) { const d = E.slice(1).map(e => r.hel(-Math.ceil(e * .7), Math.ceil(e * .7))), O = [E[0] - d.reduce((a, b) => a + b, 0), ...E.slice(1).map((e, i) => e + d[i])], x = kji(O, E); if (O.every(o => o > 0) && O.some((o, i) => o !== E[i]) && (stort ? x > kr + .6 && x < kr * 4 : x < kr - .5 && x > .1)) return { t, navn, E, O, x: avr(x, 2), df: navn.length - 1, kr, fo, val }; } return kjidata(r, stort); };
const otab = (d, E) => F.tabell([["", ...(E ? ["Observert", "Forventet"] : ["Observert"])], ...d.navn.map((n, i) => [n, "" + d.O[i], ...(E ? ["" + d.E[i]] : [])])]), h0 = d => d.val ? "alle valgene er like vanlige" : `forholdet er ${d.fo.join(" : ")}`;
const kjilos = d => `$χ^2 = ${d.O.map((o, i) => `\\frac{(${o} - ${d.E[i]})^2}{${d.E[i]}}`).join(" + ")} = ${tall(d.x)}$`;
bio({
  id: "kjikvadrat", navn: "Kjikvadrattest", ikon: "🧮", om: "Er avviket tilfeldig, eller tyder det på noe mer?", tema: "om kjikvadrattesten",
  forklar: () => [
    { t: "Du kaster en mynt 20 ganger og får 12 kron. Er mynten falsk? Neppe. Får du 19 kron, blir du mistenksom. Men *hvor* går grensen? Akkurat det spørsmålet får du svar på med en **kjikvadrattest** (χ²-test). Biologer bruker den når de har **telt** noe i grupper." },
    { t: "**Eksempel:** Fariba krysser lilla erteplanter (Aa × Aa) og får 80 planter: 66 lilla og 14 hvite. Forholdet skulle vært 3 : 1, altså 60 og 20. Er det bare tilfeldig, eller er noe annet på gang?", f: F.tabell([["", "Observert (O)", "Forventet (E)"], ["lilla", "66", "60"], ["hvite", "14", "20"], ["sum", "80", "80"]]) },
    { t: "**1. Sett opp en nullhypotese.** Den sier at avviket bare er tilfeldig: «Forholdet *er* 3 : 1.»\n**2. Regn ut forventet antall** fra nullhypotesen. Summen må være den samme som i det du observerte: $\\frac{3}{4} \\cdot 80 = 60$ og $\\frac{1}{4} \\cdot 80 = 20$." },
    { t: "**3. Regn ut avviket.** O er observert og E er forventet. Vi opphøyer i andre, så pluss og minus ikke opphever hverandre. Vi deler på E, for et avvik på 6 betyr mer når du ventet 20, enn når du ventet 2000.", f: F.steg([["χ^2 = \\text{sum av } \\frac{(O - E)^2}{E}"], ["\\frac{(66-60)^2}{60} + \\frac{(14-20)^2}{20}"], ["= 0{,}6 + 1{,}8 = 2{,}4"]]) },
    { t: "**4. Finn frihetsgradene:** antall grupper minus 1. Her er det 2 − 1 = 1. Hvorfor minus 1? Når du vet at det er 80 planter og 66 er lilla, er resten gitt. **5. Slå opp kritisk verdi** for 5 % i tabellen.", f: krittab() },
    { t: "**6. Sammenlign.** Kurven viser hvilke verdier tilfeldigheter gir når nullhypotesen er sann (her med 3 frihetsgrader). Bare 5 % havner til høyre for den kritiske verdien. Er tallet ditt **større**, forkaster du nullhypotesen. Er det **mindre**, forkaster du den *ikke*. (Mange sier at de «beholder» den. Det betyr ikke at den er bevist.) Fariba fikk 2,4 < 3,84, så avviket kan godt være tilfeldig.", f: graf({ x: [0, 14], y: [0, .3], steg: 2, stegY: 1, xnavn: "χ²", ynavn: "", f: [{ f: x => Math.sqrt(Math.max(0, x)) * Math.exp(-x / 2) / 2.5066, farge: "bla" }], areal: [{ f: x => Math.sqrt(Math.max(0, x)) * Math.exp(-x / 2) / 2.5066, fra: 7.81, til: 14, farge: "rod" }], tekst: [{ x: 9.9, y: .08, t: "5 %", farge: "rod", s: 17 }], alt: "Fordelingen av kjikvadrat med tre frihetsgrader. Fem prosent ligger til høyre for 7,81" }) },
    { t: "**Hva du kan si:** «Vi forkaster ikke nullhypotesen» betyr *ikke* at den er bevist. Kanskje hadde du for få planter til å se forskjellen. Og «vi forkaster» betyr ikke at den er umulig. Tar du 20 slike tester der ingenting foregår, vil du i snitt ta feil i én av dem." },
    { t: "**Husk:** Bruk **antall**, aldri prosent. Hver forventet verdi bør være minst 5. Hvert individ telles én gang. **Vanlig feil:** å dele på O i stedet for E, eller å tro at en *stor* χ² betyr at det stemmer godt. Stor verdi betyr stort avvik." }
  ],
  fig: { krit: krittab, tre: () => F.tabell([["", "Observert"], ["fuktig", "34"], ["tørt", "6"]]), pro: () => F.tabell([["", "Observert", "Forventet"], ["lys side", "30 %", "50 %"], ["mørk side", "70 %", "50 %"]]) },
  Q: W`
1 # Hva brukes kjikvadrattesten til? # Å sammenligne det vi har telt, med det vi ventet # Å regne ut gjennomsnittet av målinger ~ Det trenger du ikke en test for.|Å bevise at en hypotese er sann|Å finne ut hvor mange dyr som finnes # Testen måler om avviket er større enn det tilfeldigheter vanligvis gir. # Hva er forskjellen på O og E?
1 # Hva betyr en **stor** verdi av χ²? # Stort avvik fra det vi ventet # At alt stemmer godt ~ Da er verdien nær 0.|At det er mange dyr med|At nullhypotesen er bevist # Er observert og forventet like, blir verdien 0. Jo større avvik, desto større verdi. # Hva blir verdien hvis O = E i alle gruppene?
12 # Hva sier **nullhypotesen**? # At avviket bare er tilfeldig # At det er en stor forskjell ~ Det er den alternative hypotesen.|At forsøket er mislykket|At svaret blir null # Vi antar først at ingenting spesielt foregår, og ser om dataene passer med det. # «Null» som i ingen effekt.
12 # Du har fire grupper. Hvor mange frihetsgrader er det? # 3 # 4 ~ Trekk fra 1.|5|2 # Antall grupper minus 1: 4 − 1 = 3. # Hva skal du trekke fra?
2 # Hva deler du på når du regner ut χ²? # Forventet antall # Observert antall|Antall grupper|Summen av alle # Formelen er (O − E)² delt på E for hver gruppe. # Hvilket tall er målestokken?
2 # χ² er 2,1, og den kritiske verdien er 3,84. Hva gjør du? # Forkaster ikke nullhypotesen # Forkaster nullhypotesen ~ Det gjør du når verdien er større enn den kritiske.|Kaster dataene|Regner på nytt til den blir større # 2,1 er mindre enn 3,84. Avviket kan godt være tilfeldig, men nullhypotesen er ikke bevist. # Er avviket stort nok?
23 # Hvorfor opphøyer vi avviket i andre? # Så positive og negative avvik ikke opphever hverandre # Så tallet blir et helt tall|For å få riktig enhet|Fordi det alltid er to grupper # Summen av O − E er alltid 0. Kvadratene er aldri negative. # Hva blir summen av (O − E) over alle gruppene?
3 # Resultatet er «ikke signifikant». Hva kan du slutte? # Dataene gir ikke grunn til å forkaste nullhypotesen # Nullhypotesen er bevist ~ En liten virkning kan bli borte når det er få dyr.|Det finnes ingen forskjell|Forsøket er ugyldig # Vi har ikke funnet noe tydelig avvik. Det er ikke det samme som at det ikke finnes. # Er det å ikke finne noe det samme som at det ikke er der?
3 # Hva betyr det at vi bruker et **signifikansnivå** på 5 %? # Er nullhypotesen sann, forkaster vi den likevel i 5 % av testene # Resultatet er 95 % riktig ~ Dette er en vanlig misforståelse.|5 % av dyrene var feil telt|Hypotesen er sann med 5 % sikkerhet # Vi godtar en viss risiko for falsk alarm. Den risikoen er 5 % når ingenting foregår. # Hva hvis du tar 100 tester der ingenting foregår?
3 # Hva er galt i denne tabellen, når den skal brukes i en kjikvadrattest? # Den bruker prosent i stedet for antall # Forventet er like store|Summen er 100|Det er for få grupper # 70 % av 10 dyr og 70 % av 1000 dyr er svært ulike bevis. Testen må vite hvor mange som ble telt. # Hvor mange dyr var med? # pro
34 # 40 skrukketroll fikk velge. Hva er nullhypotesen for tallene i tabellen? # 20 går til hver side # Alle går til fuktig|34 går til fuktig og 6 til tørt ~ Det er det som ble observert.|De fleste går til tørt # Er valget tilfeldig, venter vi like mange på hver side: 40 : 2 = 20. # Hva venter du hvis fuktighet ikke betyr noe? # tre
4 # Du får $χ^2 = 6{,}5$ med tre grupper. Hva blir konklusjonen med kritiske verdier fra tabellen? # Forkaste, for 6,5 er større enn 5,99 # Ikke forkaste, for 6,5 er mindre enn 7,81 ~ Det er verdien for tre frihetsgrader. Tre grupper gir to.|Forkaste, for 6,5 er større enn 3,84 ~ Det er verdien for én frihetsgrad.|Det kan ikke avgjøres # Tre grupper gir 2 frihetsgrader, og da er grensen 5,99. # Hvor mange frihetsgrader gir tre grupper? # krit
4 # To forsøk gir det samme forholdet, 60 % mot 40 %. Det ene hadde 20 dyr, det andre 200. Hva skiller dem? # Bare det store gir et signifikant avvik fra 1 : 1 # Begge gir samme χ² ~ Antallet betyr mye.|Bare det lille gir et signifikant avvik|Ingen av dem kan testes # 12 mot 8 gir 0,8. 120 mot 80 gir 8,0. Det er ti ganger så mange dyr og ti ganger så stor verdi. Grensen er 3,84. # Regn ut for 12 mot 8 og for 120 mot 80.
45 # En testkrysning av AaBb gir $χ^2 = 48$ mot 1 : 1 : 1 : 1. Hva er den mest nærliggende biologiske forklaringen? # Genene er koblet # Genene ligger på ulike kromosomer|Tilfeldigheter|Allelene er kodominante # Avviket er altfor stort til å være tilfeldig. Er genene koblet, blir det to store og to små grupper. # Hva gir et stort avvik fra uavhengig fordeling?
45 # En elev tester 20 ulike planter mot musikk og finner at én av dem vokser signifikant annerledes (5 %). Hva er den beste tolkningen? # Det kan være en falsk alarm, så forsøket bør gjentas # Musikk virker på akkurat den arten|Musikk virker på alle planter|De 19 andre forsøkene var feil # Med 20 tester venter vi i snitt én falsk alarm, selv om musikk ikke betyr noe. # Hvor mange av 20 blir signifikante bare ved flaks?
5 # Et resultat er **svært** likt det forventede: $χ^2 = 0{,}001$ i ti forsøk på rad. Hva kan det tyde på? # At dataene er for gode til å være sanne # At nullhypotesen er helt sikkert sann|At det var for mange dyr|At testen er regnet uten kvadrat # Tilfeldigheter gir litt avvik. Aldri noe avvik kan bety at tall er pyntet på. Statistikeren Fisher mente på 1930-tallet at noen av Mendels tall var for gode, og det er diskutert siden. # Hvor ofte får du nøyaktig 50 kron på 100 kast?
5 # Du vil teste om skrukketroll liker mørke. Alle 40 slippes samtidig i den samme kassen, og de klumper seg ofte sammen. Hvilken forutsetning er brutt? # At valgene er uavhengige av hverandre # At det er minst fem i hver gruppe|At det er telt i hele tall|At det er to grupper # Følger dyrene etter hverandre, er det ikke 40 selvstendige valg. Test heller ett om gangen. # Påvirker dyrene hverandre?
`,
  P: `
12 # Kjikvadrattesten bruker antall. # Kjikvadrattesten bruker prosent.
12 # Er observert og forventet like, blir kjikvadratet 0. # Er observert og forventet like, blir kjikvadratet 1.
23 # Er verdien større enn den kritiske, forkastes nullhypotesen. # Er verdien større enn den kritiske, er nullhypotesen bevist.
23 # Frihetsgradene er antall grupper minus 1. # Frihetsgradene er antall dyr minus 1.
34 # En nullhypotese som ikke blir forkastet, er heller ikke bevist. # Når nullhypotesen ikke blir forkastet, er den bevist.
34 # Et signifikant resultat kan være en falsk alarm. # Et signifikant resultat er alltid sant.
45 # Flere dyr gjør det lettere å oppdage små avvik. # Antall dyr har ingen betydning når prosentene er like.
45 # En signifikant forskjell kan være liten og uviktig i praksis. # Signifikant betyr at forskjellen er stor.
`,
  B: `
1 # observert antall # det du faktisk har telt
1 # forventet antall # det du skulle hatt hvis nullhypotesen stemte
2 # nullhypotese # påstanden om at avviket bare er tilfeldig # nullhypotesen
3 # frihetsgrader # antall grupper minus 1 # frihetsgrad
3 # kritisk verdi # grensen kjikvadratet må over før nullhypotesen forkastes # kritiske verdi
4 # signifikant # så stort avvik at det sjelden skyldes tilfeldigheter # statistisk signifikant
`,
  R: `
234 # Hvordan gjør du en kjikvadrattest? Sett i rekkefølge. # Sette opp nullhypotesen|Regne ut forventet antall|Regne ut kjikvadratet|Finne frihetsgradene og kritisk verdi|Sammenligne og konkludere # Forventet antall kommer fra nullhypotesen, så den må være klar først. # Hva må du vite før du kan regne ut E?
`,
  X: [
    ["12", 2.5, r => { const [t, navn, fo] = r.av(FORHOLD), sum = fo.reduce((a, b) => a + b, 0), m = r.hel(sum === 16 ? 2 : 5, sum === 16 ? 20 : 60), i = r.hel(0, fo.length - 1); return { type: "tall", sp: `${t}, og det blir ${m * sum} avkom. Nullhypotesen er forholdet ${fo.join(" : ")} (${navn.join(" : ")}). Hvor mange er **forventet** å være ${navn[i]}?`, svar: m * fo[i], hint: `Del antallet på ${sum} først.`, losning: `$\\frac{${fo[i]}}{${sum}} \\cdot ${m * sum} = ${m * fo[i]}$` }; }],
    ["12", 1.5, r => { const l = r.av([["Blomster i fem farger", 5], ["Snegler i fire farger", 4], ["Skrukketroll i to ulike rom", 2], ["Marsvin med tre ulike pelsfarger", 3], ["Fire blodtyper", 4], ["Fugler ved tre fôrbrett", 3], ["Humler på seks blomsterarter", 6], ["Bananfluer med røde eller hvite øyne", 2]]); return { type: "tall", sp: `${l[0]} er telt og skal testes mot en forventet fordeling. Hvor mange frihetsgrader er det?`, svar: l[1] - 1, hint: "Antall grupper minus 1.", losning: `Det er ${l[1]} grupper: ${l[1]} − 1 = ${l[1] - 1}.` }; }],
    ["34", 4, (r, n) => { const d = kjidata(r, r.sjanse(.5)); return { type: "tall", sp: `${d.t}. Nullhypotesen er at ${h0(d)}. Regn ut χ² med to desimaler.`, fig: otab(d, true), svar: d.x, tol: .02, hint: "Regn ut (O − E)² : E for hver rad, og legg sammen.", losning: kjilos(d) }; }],
    ["2345", 2.5, (r, n) => { const st = r.sjanse(.5), d = kjidata(r, st); return { type: "valg", sp: `${d.t}. Nullhypotesen er at ${h0(d)}. ${n < 5 ? `Testen ga $χ^2 = ${tall(d.x)}$ med ${d.df} ${d.df === 1 ? "frihetsgrad" : "frihetsgrader"}, og den kritiske verdien er ${tall(d.kr)}.` : `Kritisk verdi på 5 %-nivå er ${tall(KRIT[1])} for 1 frihetsgrad, ${tall(KRIT[2])} for 2 og ${tall(KRIT[3])} for 3.`} Hva blir konklusjonen?`, fig: otab(d, n < 5), svar: st ? "Forkaste nullhypotesen" : "Ikke forkaste nullhypotesen", valg: ["Forkaste nullhypotesen", "Ikke forkaste nullhypotesen", "Nullhypotesen er bevist", "Testen kan ikke brukes på antall"], hint: n < 5 ? "Er verdien større eller mindre enn den kritiske?" : "Finn forventet antall først, så kjikvadratet, så frihetsgradene.", losning: [{ t: `${n < 5 ? "" : `Forventet: ${d.E.join(", ")}. ${kjilos(d)}. Det er ${d.navn.length} grupper og ${d.df} ${d.df === 1 ? "frihetsgrad" : "frihetsgrader"}.\n`}$${tall(d.x)} ${st ? ">" : "<"} ${tall(d.kr)}$, så vi ${st ? "forkaster nullhypotesen. Avviket er større enn tilfeldigheter vanligvis gir." : "forkaster ikke nullhypotesen. Avviket kan godt være tilfeldig."}`, f: otab(d, true) }] }; }],
    ["45", 3, r => { const d = kjidata(r, r.sjanse(.6)); return { type: "tall", sp: `${d.t}. Nullhypotesen er at ${h0(d)}. Finn forventet antall selv, og regn ut χ² med to desimaler.`, fig: otab(d, false), svar: d.x, tol: .02, hint: `Til sammen er det ${d.O.reduce((a, b) => a + b, 0)}. Fordel dem etter nullhypotesen.`, losning: [{ t: `Forventet: ${d.E.join(", ")}. ${kjilos(d)}`, f: otab(d, true) }] }; }]
  ],
  rask: `
3 grupper: frihetsgrader # 2 # 3|1|4
2 grupper: frihetsgrader # 1 # 2|0|3
4 grupper: frihetsgrader # 3 # 4|2|5
O = E gir χ² lik # 0 # 1|100|−1
χ² over kritisk verdi # forkast H₀ # ikke forkast H₀|start på nytt|bevist
χ² under kritisk verdi # ikke forkast H₀ # forkast H₀|start på nytt|bevist
O betyr # observert # omtrentlig|optimalt|område
E betyr # forventet # enhet|energi|effekt
80 stk, 3 : 1, størst # 60 # 40|20|75
100 stk, 1 : 1, hver # 50 # 25|100|10
160 stk, 9 : 3 : 3 : 1, minst # 10 # 30|90|16
Testen bruker # antall # prosent|gjennomsnitt|cm
`
});

/* ---------- 7. Evolusjon ---------- */
const HW = [["bjørkemålere", "mørke vinger", "lyse vinger"], ["marsvin", "svart pels", "hvit pels"], ["snegler", "skjell uten bånd", "skjell med bånd"], ["mus", "grå pels", "hvit pels"], ["blomster", "lilla kronblad", "hvite kronblad"], ["øgler", "stripete rygg", "ensfarget rygg"]];
bio({
  id: "hardyweinberg", navn: "Hardy–Weinberg", ikon: "⚖️", om: "Regn på alleler i en hel bestand, og finn ut om den utvikler seg.", tema: "om Hardy–Weinberg og genlager",
  forklar: () => [
    { t: "Er en egenskap dominant, tror mange at den må bli vanligere og vanligere. Det stemmer ikke. Blodtype 0 er recessiv, men likevel svært vanlig. Så hva skjer med allelene i en *hel bestand* over tid? For å svare må vi slutte å se på familier og heller telle alle allelene." },
    { t: "Tenk at alle dyrene i bestanden legger allelene sine i en stor bolle. Det er **genlageret** (genpoolen). Andelen A kaller vi **p**, og andelen a kaller vi **q**. Det finnes bare de to, så summen er 1.", f: F.steg([["p + q = 1"], ["p = 0{,}7 \\Rightarrow q = 0{,}3"]]) },
    { t: "Et nytt individ er to tilfeldige trekk fra bollen. Sjansen for A og A er $p \\cdot p = p^2$. Sjansen for a og a er $q^2$. Aa kan bli til på to måter, A først eller a først: $2pq$. Tallene i tabellen er med $p = 0{,}7$.", f: F.tabell([["", "A (0,7)", "a (0,3)"], ["A (0,7)", "AA 0,49", "Aa 0,21"], ["a (0,3)", "Aa 0,21", "aa 0,09"]]) },
    { t: "Legger vi sammen, får vi **Hardy–Weinberg-loven**. Den sier også at tallene holder seg like i generasjon etter generasjon, *hvis ingenting påvirker dem*. Dominans i seg selv endrer ingenting.", f: F.steg([["p^2 + 2pq + q^2 = 1"], ["0{,}49 + 0{,}42 + 0{,}09 = 1"]]) },
    { t: "**Slik bruker du den.** 9 av 100 marsvin er hvite (aa). Start *alltid* med de recessive, for der vet du genotypen:\n$q^2 = 0{,}09$, så $q = \\sqrt{0{,}09} = 0{,}3$ og $p = 0{,}7$.\nBærere: $2pq = 2 \\cdot 0{,}7 \\cdot 0{,}3 = 0{,}42$. Altså er 42 av de 91 svarte bærere, uten at det synes." },
    { t: "**Fem betingelser** må være oppfylt for at det skal stå stille: stor bestand, tilfeldig paring, ingen mutasjoner, ingen inn- eller utvandring og ingen seleksjon. I naturen er de nesten aldri oppfylt helt. Nettopp derfor er loven nyttig: Den er **nullhypotesen**. Avvik forteller at noe foregår." },
    { t: "**Hva kan flytte på p og q?**\n**Seleksjon:** noen får flere unger.\n**Genetisk drift:** tilfeldigheter, særlig i små bestander.\n**Genflyt:** dyr vandrer inn eller ut.\n**Mutasjon:** nye alleler.\nSkjeve paringer, som innavl, endrer genotypene, men ikke p og q alene.", f: F.tabell([["Kraft", "Tilfeldig?"], ["Seleksjon", "nei, noen har en fordel"], ["Genetisk drift", "ja"], ["Genflyt", "følger med dem som flytter"], ["Mutasjon", "ja"]]) },
    { t: "**Husk:** Er oppgaven om *individer* med den recessive egenskapen, har du $q^2$. Ta kvadratroten. Er den om *alleler*, har du q direkte. **Vanlig feil:** å starte med de dominante. De er både AA og Aa, så andelen er $p^2 + 2pq$, ikke $p^2$." }
  ],
  fig: { sigd: () => F.tabell([["Genotype", "Observert", "Forventet (HW)"], ["AA", "624", "640"], ["AS", "352", "320"], ["SS", "24", "40"]]) },
  Q: W`
1 # Hva er et **genlager**? # Alle allelene i en bestand # Alle genene i en celle ~ Det er genomet.|En fryser med DNA-prøver|Genene som er slått av # Genlageret er summen av alle allelene hos alle individene i bestanden. # Tenk på en stor bolle med alleler.
1 # Hva står **q** for? # Andelen av det recessive allelet # Andelen individer med den recessive egenskapen ~ Det er q².|Andelen bærere ~ Det er 2pq.|Antall gener # p er andelen av det dominante allelet, q av det recessive. # Gjelder det alleler eller individer?
12 # Hva beskriver **2pq**? # Andelen heterozygote # Andelen homozygote dominante|Andelen recessive alleler|Andelen med den dominante egenskapen ~ De er p² + 2pq. # Aa kan bli til på to måter, derfor 2-tallet. # Hvor kommer 2-tallet fra?
2 # Hvor begynner du når du vet hvor mange som har den **recessive** egenskapen? # Ta kvadratroten av andelen # Doble andelen|Trekke andelen fra 1 ~ Det kommer etterpå, når du har q.|Dele andelen på to # Andelen er q², og $\sqrt{q^2} = q$. Så finner du p = 1 − q. # Andelen er q². Hvordan kommer du til q?
2 # Hvilken av disse er en betingelse for Hardy–Weinberg-likevekt? # Tilfeldig paring # Liten bestand ~ Da slår tilfeldigheter mer ut.|Mye innvandring|Sterk seleksjon # Stor bestand, tilfeldig paring, og ingen mutasjon, vandring eller seleksjon. # Når blir ingenting forandret?
2 # Hva er **genetisk drift**? # Tilfeldige endringer i allelandelene # At dyr vandrer til en ny bestand ~ Det er genflyt.|At de best tilpassede får flest unger ~ Det er seleksjon.|At et gen flyttes med CRISPR # Drift er ren tilfeldighet, og den betyr mest i små bestander. # Drift, som å drive uten styring.
23 # Hvorfor kan du ikke finne p direkte fra andelen med den **dominante** egenskapen? # Gruppen inneholder både AA og Aa # Dominante alleler endrer seg for fort|p er alltid 0,5|De dominante er for få # Andelen er p² + 2pq. Finn q fra de recessive først, og så p = 1 − q. # Hvilke genotyper har den dominante egenskapen?
3 # Et recessivt allel er skadelig i dobbel dose. Hvorfor forsvinner det likevel sakte når det er sjeldent? # Nesten alle eksemplarene er skjult hos bærere # Det muterer raskt tilbake|Det er dominant hos hunner|Seleksjonen virker bare på vanlige alleler # Er q = 0,01, er 2pq omtrent 0,02 og q² bare 0,0001. Seleksjonen «ser» bare de få aa. # Hvem har de fleste av de sjeldne allelene?
3 # En bestand på ti fugler havner på en øy. Andelen av et allel er helt annerledes enn på fastlandet. Hva kalles dette? # Grunnleggereffekt # Genflyt|Kodominans|Rekombinasjon # Noen få grunnleggere tar med seg et tilfeldig utvalg av allelene. Det er en form for genetisk drift. # Hvem «grunnla» bestanden?
3 # Hva er en **flaskehals** i evolusjonen? # En kraftig nedgang der mye genetisk variasjon går tapt # En art med svært få gener|Et trangt sted der dyr må vandre|En bestand som vokser raskt # Når få overlever, bestemmer tilfeldigheter hvilke alleler som blir med videre. Selv om bestanden vokser igjen, er variasjonen lav lenge. # Hva skjer med innholdet når det må gjennom en trang åpning?
34 # Hvorfor er lav genetisk variasjon risikabelt for en liten bestand? # Færre har alleler som hjelper hvis miljøet endrer seg # Dyrene blir for like til å kjenne hverandre igjen|Mutasjoner slutter å oppstå|Bestanden får flere kromosomer # Samtidig øker innavl sjansen for at skadelige recessive alleler møtes. Et par nye individer utenfra kan hjelpe. # Hva hvis det kommer en ny sykdom?
4 # Ett dyr med nye alleler vandrer inn i en liten, innavlet ulvebestand og får valper. Hva skjer? # Den genetiske variasjonen øker # Bestanden går tilbake til Hardy–Weinberg-likevekt med én gang|Den genetiske driften øker|Bestanden blir en ny art # Genflyt tilfører nye alleler. Det kan gi friskere valper selv om bare ett dyr kommer til. # Hva tar innvandreren med seg?
4 # I noen områder med malaria er allelet for sigdcellesykdom vanlig, selv om sykdommen er alvorlig. Hvorfor? # Bærere (AS) er bedre beskyttet mot alvorlig malaria # Allelet er dominant og sprer seg av seg selv|Alle med SS blir friske av malaria|Mutasjonen skjer oftere i varme land # Heterozygote har en fordel. Da holdes begge allelene i bestanden. Det kalles **balansert seleksjon**. # Hvem klarer seg best der det er malaria?
4 # Se på tabellen fra 1000 voksne i et område med mye malaria. Hva er mest påfallende? # Det er flere AS enn forventet # Det er flere SS enn forventet|Det er flere AA enn forventet|Alt er som forventet # Flere AS overlever til voksen alder. Færre SS og AA gjør det. Bestanden er ikke i likevekt. (Tallene er tenkt.) # Sammenlign rad for rad. # sigd
45 # En bestand har **færre heterozygote** enn Hardy–Weinberg forutsier. Hva er en vanlig årsak? # Innavl # Tilfeldig paring|At heterozygote klarer seg best ~ Da ville det vært flere av dem.|Stor bestand # Når slektninger får unger, møtes oftere to like alleler. Det gir flere AA og aa og færre Aa. # Hvilke paringer gir ofte to like alleler?
5 # 1 av 10 000 barn blir født med en recessiv sykdom. Omtrent hvor mange er bærere? # 1 av 50 # 1 av 100 ~ Det er q. Bærerne er 2pq.|1 av 5000|1 av 10 000 # q² = 0,0001 gir q = 0,01 og p = 0,99. 2 · 0,99 · 0,01 = 0,0198, omtrent 1 av 50. # Finn q først. Bærerne er 2pq.
5 # En forsker finner nøyaktig Hardy–Weinberg-fordeling for ett gen. Kan hen slutte at bestanden ikke utvikler seg? # Nei, andre gener kan være i endring # Ja, det gjelder da for alle genene|Ja, for evolusjon krever nye arter|Nei, for loven gjelder bare planter # Loven brukes på ett gen om gangen. Dessuten kan svake krefter være for små til å synes i én prøve. # Hvor mange gener har hen undersøkt?
5 # To bestander har p = 0,2 og p = 0,8. Forskeren blander prøvene og tester samlet. Hva skjer? # Det ser ut til å være for få heterozygote # Det ser ut til å være for mange heterozygote|Alt passer perfekt|p blir 1,0 # Hver bestand har 2 · 0,2 · 0,8 = 0,32 heterozygote. Samlet er p = 0,5, og da ventes 0,50. Når to bestander slås sammen, ser det ut som innavl. # Regn ut 2pq i hver bestand, og så med gjennomsnittet.
`,
  P: `
12 # p + q er alltid 1 når det er to alleler. # p + q er alltid 2 fordi alle har to alleler.
12 # Recessive alleler kan være vanlige. # Recessive alleler er alltid sjeldne.
23 # Uten påvirkning holder allelandelene seg like. # Dominante alleler blir vanligere for hver generasjon av seg selv.
23 # Genetisk drift betyr mest i små bestander. # Genetisk drift betyr mest i store bestander.
34 # Innavl gir flere homozygote. # Innavl lager nye skadelige alleler.
34 # Evolusjon er endring i allelandeler i en bestand. # Evolusjon er at et enkelt dyr endrer genene sine.
45 # Avvik fra Hardy–Weinberg viser at noe påvirker bestanden. # Avvik fra Hardy–Weinberg viser at loven er feil.
`,
  B: `
1 # genlager # alle allelene i en bestand # genpool|genlageret|genpoolen
2 # allelfrekvens # hvor stor andel et allel utgjør i genlageret # allelfrekvensen|allelandel
2 # genflyt # alleler som kommer til eller forsvinner når individer vandrer # genflyten
2 # genetisk drift # tilfeldige endringer i allelandelene
3 # flaskehals # kraftig nedgang der mye variasjon går tapt # flaskehalseffekt|flaskehalsen
3 # grunnleggereffekt # få individer starter en ny bestand med et tilfeldig utvalg alleler # grunnleggereffekten
4 # innavl # at nære slektninger får avkom sammen # innavlen
4 # balansert seleksjon # at heterozygote har en fordel, så begge alleler holdes i bestanden
`,
  A: `
123 # Koble uttrykket til riktig forklaring. # p = andelen av allelet A|q = andelen av allelet a|p² = andelen med AA|2pq = andelen med Aa|q² = andelen med aa|p² + 2pq = andelen med den dominante egenskapen #
`,
  S: [{ g: "234", sp: "Hva er det som endrer genlageret?", k: ["Seleksjon", "Genetisk drift", "Genflyt"], hint: "Er det en fordel, en tilfeldighet eller en vandring?", t: `
0 # hvite harer blir tatt av rev når snøen uteblir # fargen avgjør hvem som overlever
0 # lakselus som tåler middelet, får flest avkom # egenskapen gir en fordel
0 # hanner med de største fjærene får flest partnere # seksuell seleksjon er også seleksjon
0 # planter med dype røtter overlever tørken # røttene gir en fordel
1 # et ras tar tilfeldigvis de fleste planter med hvite blomster # det var flaks og uflaks, ikke fargen
1 # bare sju dyr overlever en skogbrann, og de er tilfeldige # en flaskehals
1 # tre fugler blåser ut til en øy og starter en ny bestand # grunnleggereffekt
2 # pollen fra naboengen bestøver blomstene i vår eng # nye alleler kommer utenfra
2 # en elv tørker ut, og to fiskebestander blander seg # alleler går mellom bestandene
2 # en ung jerv vandrer over fjellet og får unger i en ny bestand # den tar med seg allelene sine` }],
  X: [
    ["12", 3, r => { const p = r.hel(1, 9) / 10, q = avr(1 - p, 1), k = r.hel(0, 3), [sp, sv, lo] = [["Hva er q?", q, `$q = 1 - ${tall(p)} = ${tall(q)}$`], ["Hvor stor andel av bestanden er **AA**? Svar som desimaltall.", avr(p * p, 2), `$p^2 = ${tall(p)}^2 = ${tall(avr(p * p, 2))}$`], ["Hvor stor andel av bestanden er **Aa**? Svar som desimaltall.", avr(2 * p * q, 2), `$2pq = 2 \\cdot ${tall(p)} \\cdot ${tall(q)} = ${tall(avr(2 * p * q, 2))}$`], ["Hvor stor andel av bestanden er **aa**? Svar som desimaltall.", avr(q * q, 2), `$q = 1 - ${tall(p)} = ${tall(q)}$, og $q^2 = ${tall(avr(q * q, 2))}$`]][k]; return { type: "tall", sp: `I en bestand i Hardy–Weinberg-likevekt er p = ${tall(p)} (andelen av allelet A). ${sp}`, svar: sv, hint: "p + q = 1 og p² + 2pq + q² = 1.", losning: lo }; }],
    ["234", 4, (r, n) => { const q = r.hel(1, 8) / 10, N = r.av([100, 200, 300, 400, 500, 800, 1000]), p = avr(1 - q, 1), aa = avr(q * q * N, 0), [hvem, dom, rec] = r.av(HW), k = n < 3 ? r.hel(0, 1) : r.hel(1, 3), ba = avr(2 * p * q * N, 0), AA = avr(p * p * N, 0); const [sp, sv, lo] = [["Hva er q?", q, ""], ["Hva er p?", p, `$p = 1 - ${tall(q)} = ${tall(p)}$.`], ["Hvor mange er **heterozygote**?", ba, `$p = ${tall(p)}$, og $2pq \\cdot ${N} = 2 \\cdot ${tall(p)} \\cdot ${tall(q)} \\cdot ${N} = ${ba}$.`], [`Hvor mange er **homozygote** med ${dom}?`, AA, `$p = ${tall(p)}$, og $p^2 \\cdot ${N} = ${tall(p)}^2 \\cdot ${N} = ${AA}$.`]][k]; return { type: "tall", sp: `Av ${N} ${hvem} har ${aa} ${rec} (aa), og resten har ${dom}. Bestanden er i Hardy–Weinberg-likevekt. ${sp}`, svar: sv, hint: `Finn andelen aa først: ${aa} av ${N}. Det er q².`, losning: `$q^2 = \\frac{${aa}}{${N}} = ${tall(avr(q * q, 2))}$, så $q = ${tall(q)}$. ${lo}` }; }],
    ["34", 2.5, r => { const N = r.av([50, 100, 200, 250, 500]), AA = r.hel(1, 7) * N / 10, Aa = r.hel(1, 9 - AA * 10 / N) * N / 10, aa = N - AA - Aa, p = avr((2 * AA + Aa) / (2 * N), 3); return { type: "tall", sp: "Forskere har undersøkt genotypen til alle i en bestand. Hva er p, andelen av allelet **A**?", fig: F.tabell([["Genotype", "Antall"], ["AA", "" + AA], ["Aa", "" + Aa], ["aa", "" + aa]]), svar: p, tol: .001, hint: "Tell alleler: AA har to A, og Aa har én. Alle har to alleler til sammen.", losning: `Antall A: $2 \\cdot ${AA} + ${Aa} = ${2 * AA + Aa}$. Antall alleler: $2 \\cdot ${N} = ${2 * N}$. $p = \\frac{${2 * AA + Aa}}{${2 * N}} = ${tall(p)}$` }; }],
    ["5", 4, r => { const p = r.av([.3, .4, .5, .6, .7]), q = avr(1 - p, 1), N = r.av([200, 400, 500, 1000]), E = [p * p, 2 * p * q, q * q].map(x => avr(x * N, 0)), t = r.hel(0, 2), maks = Math.floor(Math.min(E[1], E[0], E[2]) / 2) , d = t ? Math.max(4, Math.min(Math.round(N * .06), maks)) * (t === 1 ? 1 : -1) : 0, O = [E[0] + d, E[1] - 2 * d, E[2] + d]; return { type: "valg", sp: `p er ${tall(p)} i en bestand på ${N}. Tabellen viser hvor mange av hver genotype som ble funnet. Hvordan er det sammenlignet med Hardy–Weinberg?`, fig: F.tabell([["Genotype", "Antall"], ["AA", "" + O[0]], ["Aa", "" + O[1]], ["aa", "" + O[2]]]), valg: ["Som forventet", "For få heterozygote", "For mange heterozygote", "p er regnet feil"], svar: ["Som forventet", "For få heterozygote", "For mange heterozygote"][t], hint: `Regn ut 2pq · ${N}, og sammenlign.`, losning: `Forventet: AA ${E[0]}, Aa ${E[1]} og aa ${E[2]}. ${["Det er nøyaktig det som ble funnet.", "Det er færre Aa enn forventet. Innavl er én mulig forklaring.", "Det er flere Aa enn forventet. Kanskje har de heterozygote en fordel."][t]}` }; }]
  ],
  rask: `
p = 0,6: q er # 0,4 # 0,6|0,36|0,16
p = 0,9: q er # 0,1 # 0,9|0,81|0,01
q² = 0,25: q er # 0,5 # 0,25|0,05|0,75
q² = 0,09: q er # 0,3 # 0,9|0,03|0,7
q² = 0,04: p er # 0,8 # 0,2|0,96|0,4
p = 0,5: andel Aa # 0,5 # 0,25|0,75|1
p = 0,8: andel aa # 0,04 # 0,2|0,64|0,32
Andel heterozygote # 2pq # p²|q²|pq
Andel med aa # q² # q|2pq|p²
Alle allelene i bestanden # genlager # genom|genotype|genkart
Tilfeldige endringer # genetisk drift # genflyt|seleksjon|kobling
Alleler som vandrer # genflyt # genetisk drift|innavl|kobling
`
});
}
