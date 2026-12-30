/* Kunst og håndverk, 7. trinn, del 2: følelse og mening, kunst gjennom tidene, kvinnene i kunsten og bilder som utfordrer. Se toppen av kunst-7.js. */
{
/* ---------- Hjelpere (de samme står i alle kunst-7-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Krohg|Hine|Duchamp|Kollwitz|Meret|Picasso|Hannah|Banksy|Guerrilla|Bonheur|Synnøve|Louise|Backer|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Kitty|Edvard|Kandinskij|Mondrian|Klee|Popova|Hilma|Malevitsj|Hellesen|Keyser|Rembrandt|Leonardo|Vincent|Käthe|Duodji|Gákti|Guksi|Sankofa|Iver|Outi|Hardangerbrua|Laura|Paris|London|Stockholm|Kristiania|Marie|Bolette|Mari|Adélaïde|Gustav|Julia|Francisco|Anubis|Osiris|Cindy|Linda|Artemisia|Preus|Britta|Bernt|Borgund|Setesdals|Nidaros|Bryggen|Baldishol|Sámi|Máret|Judith|Katsushika|Johannes|Rembrandts|Caillebotte|Bruegel|Hammershøi|Backer|Kielland|Leyster|Gentileschi|Bonheur|Morisot|Cassatt|Hokusai|Nochlin|Firenze|München|Europa|Afrika|Asia|Amerika|Egypt|Hellas|Italia|Nederland|Frankrike|Tyskland|Monet|Seurat|Sundt|Harald|Eilif|Kragerø|Bergen|Trondheim|Selje|Sogn|Voss|Østerdalen|Statens|Forbrukertilsynet|UNESCO|Paul|Claude|Berlin|Horten|Edmonia|Clara|Frida|Rosa|KI|QR|SCAMPER)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const sjuende = o => ferdighet({ fag: "kunst", trinn: 7, ...o });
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
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x.t), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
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
  n: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, i = r.hel(0, m - 2), andre = r.trekk([...T.steg.keys()].filter(j => j !== i + 1 && j !== i), 2); return { type: "valg", sp: `Teknikken er **${T.navn}**. Dette er ferdig:\n\n«${T.steg[i]}»\n\nHvilket bilde viser neste steg?`, svar: { f: TILT(id, i + 2, 210) }, feil: andre.map(j => ({ f: TILT(id, j + 1, 210) })), hint: "Tenk deg at du står med materialet i hendene. Hva må skje nå?", losning: `Neste steg: ${T.steg[i + 1]}` }; }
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
/* ---------- Kunstverk, og bokstaver oppå et bilde ---------- */
const VERK = (id, o = {}) => F.kunstverk(id, { maks: 330, tittel: true, ...o }), LITE = (id, alt) => ({ f: F.kunstverk(id, { liten: true, maks: 170, alt: alt || F.KUNST[id].alt }) });
const TITTEL = id => `«${F.KUNST[id].t}»${F.KUNST[id].k ? " av " + F.KUNST[id].k : ""}`;
FIG.verk = id => VERK(id);
const flett = (G, k) => (n, r) => r.av(G)[k](n, r);
const MERK = (svg, l) => svg.replace(/<\/svg>\s*$/, l.map(([x, y, b]) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#1d1a2f">${b}</text>`).join("") + "</svg>");

/* ---------- Følelse og mening: flere virkemidler som virker sammen ---------- */
FIG.par = (a, b) => kol("A" + F.fargemotiv("landskap", a, { navn: false }), "B" + F.fargemotiv("landskap", b, { navn: false }));
const PALN = { varm: "varme farger", kald: "kalde farger", komplementær: "to komplementærfarger", nabo: "nabofarger mellom gult og grønt", dempet: "dempede farger", gråtoner: "bare gråtoner", natt: "mørke, blå farger", kontrast: "sterke farger mot hverandre", morgen: "lyse, bleke farger" };
const utBytt = (n, r) => { const G = n < 3 ? ["varm", "kald", "gråtoner", "natt"] : ["varm", "komplementær", "nabo", "dempet", "natt", "kontrast", "morgen"], [a, b, ...f] = r.trekk(G, 4), S = (x, y) => `Fra ${PALN[x]} til ${PALN[y]}`; return { type: "valg", sp: "Det er det samme landskapet to ganger. Hva er forandret fra **A** til **B**?", fig: FIG.par(a, b), svar: S(a, b), feil: [S(b, a), S(a, f[0]), S(f[1], b)], hint: "Finn først ut hva slags farger det er i A.", losning: `Formene er helt like. Det er bare fargene som går ${liten1(S(a, b))}, og likevel kan stemningen bli en helt annen.` }; };
const utRo = kurvene(["Gir ofte ro", "Gir ofte uro"], `
0 # vannrette linjer # Horisonten og stille vann er vannrette. # 12345
0 # mye tomrom rundt motivet # Øyet får hvile. # 12345
0 # farger som ligger nær hverandre # Nabofarger glir over i hverandre uten brå skiller. # 12345
0 # lik størrelse og lik avstand # Gjentakelsen er lett å forutse. # 2345
0 # myke overganger mellom lyst og mørkt # Ingen harde kanter stopper blikket. # 2345
0 # samme vekt på begge sider # Symmetri gir balanse. # 1234
1 # skarpe spisser og sikksakk # Linjene skifter retning brått. # 12345
1 # noe stort som er i ferd med å falle # Vi venter på det som skal skje. # 12345
1 # skrå linjer som krysser hverandre # Skrå linjer virker som om de er i bevegelse. # 12345
1 # sterke komplementærfarger tett i tett # De får hverandre til å lyse sterkere. # 2345
1 # et ansikt som er kuttet av kanten # Noe mangler, og det gjør oss utrygge. # 345
1 # horisonten på skrå # Verden ser ut til å tippe. # 345
`, { sp: "Hva gjør virkemiddelet **oftest** med stemningen?", en: t => `Du bruker dette i et bilde: **${t}**. Hva gir det oftest?`, alle: (k, i) => i ? "Du vil lage et **urolig** bilde. Hva hjelper?" : "Du vil lage et **rolig** bilde. Hva hjelper?", hint: "Tenk på hav og stille vann, og på lyn og knust glass." });
const utVirk = kurvene(["Farge", "Linje og form", "Komposisjon", "Symbol"], `
0 # «Alt er blått, unntatt den ene lykta» # Setningen handler om kulør og kontrast. # 12345
0 # «Fargene er dempet og grå, som i tåke» # Dempet betyr at fargen har lite metning. # 12345
0 # «Det røde lyser fordi alt rundt er grønt» # Rødt og grønt er komplementærfarger i maling. # 2345
0 # «Skyggene er lilla i stedet for svarte» # Kuløren i skyggen er valgt. # 345
1 # «Himmelen er malt med lange bølger» # Bølgene er linjer. # 12345
1 # «Fjellene er spisse som tenner» # Det handler om form. # 12345
1 # «Strekene er korte og hakkete» # Strekene er linjer med karakter. # 2345
1 # «Kroppen har de samme buene som veien» # Formene gjentar hverandre. # 345
2 # «Hun står alene helt ute ved kanten» # Det handler om hvor noe er plassert. # 12345
2 # «Horisonten ligger svært lavt, så himmelen fyller nesten alt» # Plasseringen av horisonten er komposisjon. # 12345
2 # «De to vender ryggen til hverandre på hver sin side» # Avstanden mellom dem er komposisjon. # 2345
2 # «Alle blikkene møtes på ett punkt» # Blikk kan være usynlige linjer som bygger bildet. # 345
3 # «Et lys som er i ferd med å slukne» # Lyset kan stå for livet eller håpet. # 12345
3 # «En fugl flyr ut av et bur» # Fuglen kan stå for frihet. # 12345
3 # «En klokke uten visere henger på veggen» # Klokka kan stå for tiden. # 2345
3 # «To tomme stoler ved bordet» # Stolene kan stå for noen som er borte. # 345
`, { sp: "Hvilket virkemiddel handler setningen om?", en: t => `${t}\n\nHvilket virkemiddel handler dette mest om?`, alle: k => `Hvilke setninger handler om **${k.toLowerCase()}**?`, hint: "Farge: kulør og lyshet. Linje og form: streker og omriss. Komposisjon: plassering. Symbol: en ting som står for noe annet." });
const utTrykk = (n, r) => { const [b, k, sp, hint, los] = r.av([
  ["verk_skrik", "folk", "Trykk på dem som **ikke** har de samme bølgene som resten. De gjør figuren foran mer alene.", "Hvem går rett opp og ned, langt bak?", "De to går rolig videre. Kontrasten gjør at figuren foran virker enda mer alene."],
  ["verk_skrik", "bro", "Trykk på de **rette, skrå linjene** som bryter med alle bølgene.", "Let nederst til venstre.", "Broa er rett og stram. Ved siden av bølgene gir den bildet fart innover."],
  ["verk_skrik", "himmel", "Trykk på de **varme fargene** som får hele landskapet til å gløde.", "Se øverst.", "Rødt og gult i lange bølger. Munch beskrev det som et skrik gjennom naturen."],
  ["verk_livets_dans", "svart", "Trykk på figuren som viser **ensomhet** med mørk farge, lukkede hender og plass i kanten.", "Tre virkemidler peker på den samme personen.", "Farge, holdning og plassering sier det samme. Derfor blir uttrykket sterkt."],
  ["verk_livets_dans", "maane", "Trykk på den **loddrette lyssøylen** i vannet. Munch brukte den i mange bilder.", "Den er i bakgrunnen.", "Månen og speilingen ble nesten som en signatur for sommernatten hos Munch."],
  ["verk_pikene_broen", "bro", "Trykk på **diagonalen** som drar blikket innover.", "Hva går på skrå gjennom bildet?", "Rekkverket er en skrå linje som fører oss inn mot huset og treet."],
  ["verk_pikene_broen", "tre", "Trykk på den store, **mørke formen** som veier opp for jentene.", "Hvilken form er tyngst i øvre del av bildet?", "Det runde treet er mørkt og tungt, og det balanserer de klare kjolene."],
  ["verk_kampen", "gate", "Trykk på stedet der **ingenting** forteller like mye som alt det andre.", "Hvor er det tomt?", "Tomrommet gjør at trengselen kjennes trangere."],
  ["verk_nokken", "oyne", "Trykk på det som gjør et stille vann **nifst**.", "Hva ser rett på deg?", "Alt er rolig og nesten uten farge. Da skal det bare to lysende øyne til."],
  ["verk_manuel", "katter", "Trykk på det som gjør et pent portrett **urolig**.", "Hvem følger med på fuglen?", "Kattene stirrer. Vi venter på at noe skal skje, og det gir spenning."],
  ["verk_manuel", "bur", "Trykk på det som kan være et **symbol på å være innestengt**.", "Hvor er de andre fuglene?", "Et bur med fugler blir ofte tolket slik. Det er en tolkning, og ikke noe vi vet at Goya mente."],
  ["verk_vinternatt", "stjerne", "Trykk på det **minste** som likevel er det viktigste.", "Hvor er det lyseste punktet?", "Stjernen er liten, men den er lysest og står midt mellom toppene."]
]); return { type: "trykk", sp, bilde: b, svar: k, blant: Object.keys(BILDER[b].deler), hint, losning: { t: los, f: F.bilde(b, { navn: [k], lys: [k] }) } }; };
const utVerk = lesQ(`
12 # Hva gjør at blikket ditt går til lykta? # Den er lys og varm i alt det blå # Den er den største tingen i bildet|Den ligger på gulvet midt i bildet|Den er tegnet med tykke, svarte streker # Oda Krohg lot ett varmt punkt lyse mot en kald natt. Det kalles kontrast mellom varmt og kaldt. # Hva er annerledes med lykta? # verk:japansk_lykt
12 # Marc malte en gul hund i snøen. Hva slags farger er det i skyggene? # Blå # Svarte|Røde|Brune # Det kalde blå gjør at den gule hunden virker enda varmere. # Se på snøen rundt hunden. # verk:marc_hund
12 # Hva gjør at Kollwitz-portrettet virker så **alvorlig**? # Mørke strøk rundt et ansikt som ser rett på oss # Et stort landskap bak med sol og fjell|Mange klare farger ved siden av hverandre|En leken bakgrunn full av små mønstre # Hun brukte bare svart og papirets farge. Alt annet er tatt bort. # Hva er med, og hva er utelatt? # verk:kollwitz_selv
123 # Hvilket virkemiddel bruker van Gogh for å vise **vind**? # Bølgende og tykke strøk som svinger samme vei # Rette linjer med linjal|Helt glatte flater uten strøk|Bare svart og hvitt # Både skyene, kornet og trærne er malt med de samme svingene, og alt ser ut til å røre seg. # Følg strøkene med fingeren. # verk:sypresser
234 # Vi ser de to på bildet **bakfra**. Hva kan det gjøre med oss? # Vi ser det de ser, og kan føle det samme som dem # Vi forstår at kunstneren ikke har lært å male ansikter|Vi får vite nøyaktig hvem de er og hva de heter|Vi mister interessen, for det er ingen å se på # Friedrich malte ofte folk bakfra. De blir en inngang til stemningen. # Hvor er blikket ditt når du står bak noen? # verk:maanen
234 # Munch skrapte og malte om dette bildet mange ganger. Hva gjør den **ru overflaten** med uttrykket? # Bildet virker sårt og uferdig, som et minne # Bildet virker glatt og nytt, som et foto|Bildet virker morsomt og lettbeint|Bildet virker som et kart over rommet # Motivet er minnet om søsteren Sophie, som døde da hun var 15 år. Overflaten er med på å fortelle det. # Hvordan ser et utydelig minne ut? # verk:syke_barn
234 # Hvilke virkemidler gjør dette bildet **energisk**? # Skrå flater og sterke farger tett sammen # Én rolig farge på hele flaten|Lik avstand mellom like store figurer|Vannrette linjer fra kant til kant # Popova lot flatene ligge på skrå og dytte på hverandre. # Er linjene vannrette, loddrette eller skrå? # verk:popova
345 # Goya malte en gutt i rødt og tre katter. Hva skaper **spenning** her? # Kattene følger med på en fugl som er bundet # Gutten løper mot et bur med åpen dør|Fargene er like sterke over hele bildet|Bakgrunnen er full av folk som roper # Vi blir sittende og vente på det som kan skje. Det er spenning uten bevegelse. # Hvem ser på hvem? # verk:manuel
345 # Her er det ingen mennesker, bare en myr. Hvordan får Kielland fram **alvoret**? # Med mørk jord, tung himmel og få farger # Med mange små figurer som arbeider hardt|Med klare farger og myke, runde former|Med et ansikt som er gjemt i skyene # Landskap kan også ha stemning. Kielland malte myrene på Jæren da andre helst malte fjell. # Hvor lyst er bildet, og hvor mange farger er det? # verk:torvmyr
345 # Bildet er **nesten** abstrakt. Hva gjør de små kanonene med bildet? # De gir oss en ledetråd om uro og krig # De gjør bildet lettere å måle|De tar bort fargene i resten|De gjør bildet om til et kart # Fargene og strekene gir uro av seg selv. De små kanonene leder tankene våre. Kandinskij selv sammenlignet bildene med musikk. # Hva tenker du på når du oppdager kanonene nede til høyre? # verk:improvisasjon
`);
const utQ = lesQ(`
12 # Hva er **stemning** i et bilde? # Følelsen bildet gir den som ser på det # Hvor mye bildet er verdt|Hvor stort bildet er|Hva bildet heter # Farge, lys, linjer og plassering er med på å lage stemningen. # Hva kjenner du når du ser på det?
12 # To elever får ulike følelser av det samme bildet. Hvem har rett? # Begge, når de kan vise til noe i bildet # Bare den som sa det først|Bare den som kjenner kunstneren|Ingen, for bilder gir ikke følelser # En tolkning trenger en grunn: «fordi himmelen er rød og bølger». # Hva må en god tolkning ha med seg?
123 # Hva betyr det at virkemidlene **drar i samme retning**? # At farge, linje og plassering gir den samme stemningen # At alle strekene peker mot høyre kant|At alle fargene er helt like|At bildet er malt med bare én pensel # Vil du vise ensomhet, kan du bruke kalde farger, mye tomrom og en figur helt i kanten. Alt sier det samme. # Hva skjer når alle sier det samme samtidig?
234 # Du vil vise at noen er **alene i en folkemengde**. Hva er sterkest? # Gi én person en annen farge enn alle de andre # Tegne alle like store og like fargerike|Tegne bare ett ansikt og ingen andre|Skrive «alene» nederst på arket # Kontrasten viser at personen skiller seg ut, selv om det er mange rundt. # Hvordan kan du vise at en er annerledes enn resten?
234 # Du vil at et bilde skal være både **vakkert og litt nifst**. Hva kan du gjøre? # Tegne et pent motiv, og så la én ting være feil # Bruke like mye av alle fargene du har|Tegne ingenting og vise fram arket|Gjøre alt så nifst som mulig # Det rare blir mest synlig når resten er vanlig. Goya og Kittelsen gjorde det slik. # Når legger du merke til noe rart?
234 # Hva er forskjellen på et **symbol** og en vanlig ting i bildet? # Symbolet står for noe mer enn seg selv # Symbolet er alltid tegnet i gull|Symbolet er alltid minst|Symbolet er alltid et dyr # En nøkkel kan være bare en nøkkel. Den kan også stå for en hemmelighet. Resten av bildet hjelper oss å velge. # Hva kan en nøkkel bety, i tillegg til å være en nøkkel?
345 # Rødt betyr fare på et skilt, kjærlighet på et kort og feiring på et kinesisk bryllup. Hva lærer vi av det? # Betydningen kommer av stedet og sammenhengen # Rødt betyr egentlig ingenting for noen|Skiltmakerne har brukt feil farge|Bare én av de tre betydningene er riktig # Farger har ikke én fast betydning. Tid, sted og det som er rundt, bestemmer. # Er det fargen eller stedet som er forskjellig?
345 # Et bilde om sorg er malt i **lyse, glade farger**. Hva kan være grunnen? # Kontrasten får oss til å stoppe og lure # Kunstneren har alltid blandet feil|Lyse farger kan bare bety glede|Sorg kan ikke males # Når virkemidlene ikke stemmer med temaet, oppstår det en spenning. Kanskje handler det om et godt minne. # Hva gjør du når to ting ikke passer sammen?
345 # Du bytter ut en realistisk hånd med tre skarpe trekanter. Hva har du gjort? # Forenklet formen for å gjøre uttrykket sterkere # Ødelagt bildet, for ingen hånd ser slik ut|Laget et kart over hånden|Tegnet av noe uten å se på det # Å forenkle er et valg. Det du tar bort, gjør resten tydeligere. # Hva er igjen når alt unødvendig er borte?
345 # Hvordan finner du best ut hva andre får ut av bildet ditt? # Spør hva de ser og føler, før du sier noe # Fortell hva det betyr, og spør om de forstod|Heng det opp og gå din vei uten å spørre|La dem velge mellom «bra» og «dårlig» # Åpne spørsmål gir ærlige svar. Så kan du styrke virkemidlene som ikke nådde fram. # Hva skjer hvis du sier svaret først?
45 # En kunstner sier: «Bildet mitt handler om uro.» Du får **ro** av det. Hva er mest riktig å si? # At bildet virker annerledes på meg, og si hva i bildet som gjør det # At kunstneren tar feil om sitt eget bilde|At jeg tar feil, for kunstneren bestemmer hva jeg føler|At bildet ikke betyr noe når vi er uenige # Vi kan vite hva kunstneren ville. Det bestemmer ikke hva du kjenner. Begge deler kan sies med grunn. # Kan begge være sanne samtidig?
45 # Du vil lage et bilde om **håp** uten å tegne sol, hjerte, due eller regnbue. Hvorfor er det en god øvelse? # Du må finne ditt eget bilde på følelsen # Du sparer gule fargeblyanter til neste gang|Vanlige symboler er ikke lov i kunst|Da kan ingen forstå hva du mener # Kjente symboler er lette å forstå, men de sier lite om hvem du er. Hva har gitt deg håp? # Hva skjer når de enkleste løsningene er borte?
`);
const utP = lesP(`
123 # Tomrom kan være et virkemiddel # Tomrom betyr at bildet ikke er ferdig
123 # Et bilde uten mennesker kan ha en sterk stemning # Bare ansikter kan vise følelser
12345 # Flere virkemidler kan forsterke hverandre # Du kan bare bruke ett virkemiddel i hvert bilde
2345 # Samme motiv kan få ulik stemning med andre farger # Motivet alene bestemmer stemningen
2345 # En tolkning trenger en grunn i bildet # En tolkning er riktig bare den er lang
2345 # Et symbol kan bety ulike ting på ulike steder # Et symbol betyr det samme over hele verden
345 # Overflaten i malingen kan være en del av uttrykket # Overflaten i malingen har ingenting å si
345 # Å forenkle kan gjøre uttrykket sterkere # Jo flere detaljer, desto sterkere uttrykk
345 # Kunstneren kan mene én ting og du oppleve en annen # Du må alltid oppleve det kunstneren mente
`);
const utBegr = begreper(`
virkemiddel # valg som gjør at bildet virker på oss # 12345
stemning # følelsen som ligger over bildet # 1234
symbol # en ting som står for noe mer enn seg selv # 12345
tolke # å finne mening, og begrunne den # 12345
kontrast # tydelig forskjell, som lyst mot mørkt # 1234
monokrom # laget med bare én farge i ulike lysheter # 2345
valør # hvor lys eller mørk en farge er # 2345
forenkle # ta bort alt som ikke trengs # 12345
abstrakt # viser former og farger i stedet for en ting vi kjenner # 1234
tyngdepunkt # stedet i bildet som veier mest for øyet # 345
metning # hvor klar og sterk en farge er # 345
atmosfære # et annet ord for stemningen i et rom eller bilde # 45
`);
const utFarge = (n, r) => { const T = [
  ["en **kald, dyp natt**", { cyan: 4, magenta: 2, svart: 1 }, "Begynn med mest cyan. Litt magenta gjør den dypere, og en liten klatt svart gjør den mørk."],
  ["en **trist, grålig blåfarge**", { cyan: 2, magenta: 1, hvit: 5, svart: 1 }, "Mest hvitt, så cyan. Litt magenta og svart demper fargen."],
  ["en **varm, gyllen gulfarge**", { gul: 4, magenta: 1 }, "Mye gult og litt magenta."],
  ["en **myk rosa morgenfarge**", { hvit: 6, magenta: 1, gul: 1 }, "Mest hvitt, og bare litt av de to andre."],
  ["en **nifs, mørk lilla**", { magenta: 4, cyan: 1, svart: 1 }, "Mest magenta, litt cyan og en liten klatt svart."],
  ["en **dempet, mosegrønn** farge", { gul: 4, cyan: 2, magenta: 1 }, "Mest gult, så cyan. En klatt magenta demper det grønne."]
], [navn, svar, hint] = r.av(n < 3 ? T.slice(2, 4).concat([T[4]]) : T); return { type: "fargebland", sp: `Du skal male en stemning, og trenger ${navn}. Bland malingen til den blir som prøven.`, svar, tuber: ["gul", "magenta", "cyan", "hvit", "svart"], tol: n > 3 ? 6 : n > 2 ? 7 : 8, hint, losning: `Slik ble prøven laget: ${og(Object.entries(svar).map(([k, v]) => `${v} ${v > 1 ? "deler" : "del"} ${k}`))}. Farger har ikke én fast følelse. Det som ligger rundt, betyr like mye.` }; };
const utRek = rekkene(`
123 # Du skal lage et bilde som viser en følelse. Hva er en god rekkefølge? # Velg følelsen og husk en gang du hadde den|Skriv ned farger, linjer og former du kommer på|Lag tre små skisser|Lag det ferdige bildet av den beste # Du må vite **hva** før du velger **hvordan**. # Fra følelse til ord, til skisser og til det ferdige bildet.
2345 # Du skal gjøre et foto om til et abstrakt bilde. Hva er en god rekkefølge? # Velg et foto med tydelige former|Finn de tre eller fire største formene|Ta bort detaljene|Bytt fargene så de passer til stemningen # Hva må du se før du kan ta bort noe? # Fra bilde til former, til forenkling og til farge.
345 # Klassen skal prøve om bildene virker. Hva er en god rekkefølge? # Heng opp bildet uten tittel|La andre skrive ett ord om hva de føler|Les ordene og sammenlign med det du ville|Endre ett virkemiddel|Prøv igjen på noen nye # Hva må de andre **ikke** få vite først? # Når bare én ting er endret, vet du hva som gjorde forskjellen.
`);
const utLag = tegnsel([
  { g: "123", sp: "Del arket i to. Tegn **den samme enkle tingen** to ganger: én gang så den virker trygg, og én gang så den virker nifs.", o: { format: "liggende", farger: ["svart", "blå", "gul", "rød"], bunn: F.linje(120, 0, 120, 200, { b: 2 }) }, sjekk: ["Det er den samme tingen på begge sider", "Linjene er ulike på de to", "Fargene eller størrelsen er også endret"], hint: "Prøv et tre eller et hus. Runde og myke linjer på den ene, spisse og skjeve på den andre.", los: { t: "Slik kan bare form, linje og farge gi to helt ulike uttrykk:", f: kol(F.uttrykk("rolig", { fro: 3 }), F.uttrykk("redd", { fro: 3 })) } },
  { g: "2345", sp: "Tegn **ordet «ensom»** uten ting, folk eller bokstaver. Bruk bare former, linjer og tomrom.", o: { format: "kvadrat", farger: ["svart", "blå", "gul"] }, sjekk: ["Det er ingen ting eller personer på bildet", "Plasseringen er valgt med vilje", "Minst to virkemidler drar i samme retning"], hint: "Hvor på arket ville du satt én liten form? Hva er rundt den?", los: "Mange velger én liten form langt fra de andre, mye tomrom og få farger. Vis bildet til noen, og be dem gjette ordet." }
]);
sjuende({
  id: "kh7-uttrykk", kap: "Kunst, tid og mennesker", navn: "Følelse og mening", ikon: "💭", om: "La farge, linje og symbol si det samme.",
  forklar: () => [
    { t: "Formene er like, men stemningen er en annen. Bare **fargene** er byttet.", f: FIG.par("morgen", "nifs") },
    { t: "**Linjer og former** virker også. Myke, vannrette linjer gir ofte ro. Spisser og skrå linjer gir ofte uro.", f: kol(F.uttrykk("rolig", { fro: 2 }), F.uttrykk("sint", { fro: 2 })) },
    { t: "**Plassering** forteller. Kvinnen i svart står alene helt ute ved kanten, mens de andre danser.", f: F.bilde("verk_livets_dans", { navn: ["svart"], lys: ["svart"] }) },
    { t: "Et **symbol** står for noe mer enn seg selv. Betydningen kommer av det som er rundt: Rødt på et skilt er noe annet enn rødt på et kort.", f: kol(F.piktogram("bad", { slag: "forbud", maks: 120 }), F.motiv("hjerte")) },
    { t: "Uttrykket blir sterkest når virkemidlene **drar i samme retning**. Her er nesten alt kaldt og stille. Ett varmt punkt lyser.", f: VERK("japansk_lykt") },
    { t: "Det finnes ikke ett riktig svar på hva du føler. Men du skal kunne peke på **hva i bildet** som gir følelsen." },
    { t: "**Lag selv:** Velg et ord, som *uro*, *håp* eller *savn*. Mal det uten ting eller mennesker, på et ark i A4 med maling eller oljepastell. Lag tre små skisser først. Bruk to skoletimer. Du har lyktes når minst **to virkemidler** drar i samme retning, og andre gjetter noe som ligner på ordet ditt.", f: F.uttrykk("trist", { fro: 4 }) }
  ],
  oppgave: blanding(["BBRtvqqpbcLr", "BRSttvqqpbcLr", "BRSVtvvqqpbcrL", "BsVttvvqqpbocrL", "sVVttvvqqqpocrL"], { B: utBytt, R: utRo.s, s: utRo.f, S: flett([utRo, utVirk], "v"), V: flett([utVirk], "s"), t: utTrykk, v: spm(utVerk), q: spm(utQ), p: sanne(utP, "Tenk på bilder du har sett. Stemmer det alltid?"), b: utBegr.p, o: utBegr.o, c: utFarge, r: utRek, L: utLag }),
  rask: raskAv(`
Følelsen i bildet # stemning
Lys mot mørk # kontrast
Står for noe mer # symbol
Bare én farge # monokrom
Hvor lys en farge er # valør
Hvor klar en farge er # metning
Ta bort detaljer # forenkle
Viser ikke ting # abstrakt
Finne mening # tolke
Hvor ting står i bildet # komposisjon
Vannrette linjer gir # ro
Sikksakk gir # uro
`)
});

/* ---------- Kunst gjennom tidene ---------- */
const AAR = id => String(F.KUNST[id].ar), TN = id => F.KUNST[id].n;
const TIDV = ["hatshepsut", "nauny", "parthenon", "colosseum", "baldishol", "borgund", "notre_dame", "ikon", "belles_heures", "ginevra", "neshorn", "ester", "leyster", "nattevakten", "melkepiken", "manuel", "dahl_vinter", "bolgen", "brudeferd", "hoystakker", "sypresser", "skrik", "popova", "keyser", "mondrian_rute"];
// l verk som ligger minst g år fra hverandre
const tiVelg = (n, r, l) => { const g = [350, 200, 120, 60, 25][n - 1]; for (let i = 0; i < 900; i++) { const v = r.trekk(TIDV, l).sort((a, b) => TN(a) - TN(b)); if (v.every((id, j) => !j || TN(id) - TN(v[j - 1]) >= (n < 3 ? g : Math.max(g, 10)))) return v; } return ["nauny", "borgund", "skrik", "popova"].slice(0, l); };
const tiRek = (n, r) => { const v = tiVelg(n, r, n < 3 ? 3 : 4); return { type: "rekke", sp: "Legg verkene fra **eldst** til **yngst**.", svar: v.map(id => LITE(id)), hint: "Se på materialet, klærne og måten det er laget på. Nesten abstrakte bilder hører til 1900-tallet.", losning: { t: v.map(id => `${TITTEL(id)}: ${AAR(id)}`).join("\n"), f: F.kunsttid({ ider: v }) } }; };
const tiHull = (n, r) => { const v = tiVelg(Math.min(n, 4), r, 4), i = r.hel(0, 3), l = v.filter((_, j) => j !== i); const alle = ["Øverst, før alle de andre", "Mellom den første og den andre", "Mellom den andre og den tredje", "Nederst, etter alle de andre"]; return { type: "valg", sp: `Du skal legge til dette verket:\n\n${TITTEL(v[i])}, **${AAR(v[i])}**\n\nHvor på tidslinjen hører det til?`, fig: F.kunsttid({ ider: l }), valg: alle, svar: alle[i], hint: "Husk at «f.Kr.» teller bakover: 1000 f.Kr. er eldre enn 500 f.Kr.", losning: { t: `Det er nummer ${i + 1} på linjen.`, f: F.kunsttid({ ider: v }) } }; };
const PER = [
  ["Middelalderen", ["baldishol", "borgund", "notre_dame", "ikon"], "ca. 500–1500", "I Europa var det mye kunst til kirker, med flate figurer, gull og symboler."],
  ["Renessansen", ["ginevra", "neshorn", "innhostning"], "ca. 1400–1600", "Kunstnerne studerte natur og kropp, brukte perspektiv og hentet ideer fra antikken."],
  ["Barokken", ["ester", "leyster", "nattevakten", "rembrandt", "melkepiken"], "ca. 1600–1750", "Sterkt lys mot mørke, drama og bevegelse var vanlig."],
  ["Romantikken", ["maanen", "dahl_vinter", "brudeferd", "dahl_stalheim"], "første halvdel av 1800-tallet", "Mektig natur og sterke følelser var viktig."],
  ["Impresjonismen", ["hoystakker", "morisot", "vannliljer"], "fra ca. 1870, med felles utstillinger 1874–1886", "Raske strøk, lys og vær ble viktigere enn detaljer."],
  ["Abstrakt kunst", ["popova", "mondrian_rute", "keyser"], "fra ca. 1910", "Farge og form kan være hele innholdet."]
];
const tiPer = (n, r) => { const k = r.trekk(n < 3 ? [0, 1, 3, 4, 5] : [0, 1, 2, 3, 4, 5], 4), i = r.av(k), id = r.av(PER[i][1]); return { type: "valg", sp: `Her er et verk med årstallet: **${AAR(id)}**\n\nHvilken tid eller retning regnes det til?`, fig: VERK(id, { tittel: false, alt: "Et kunstverk" }), svar: PER[i][0], feil: k.filter(x => x !== i).map(x => PER[x][0]), hint: `Kjennetegnet er dette: ${PER[i][3]}`, losning: `${TITTEL(id)}. **${PER[i][0]}** (${PER[i][2]}): ${PER[i][3]}` }; };
const tiSort = (n, r) => { const k = r.trekk(n < 3 ? [0, 3, 4, 5] : [0, 1, 2, 3, 4, 5], n < 3 ? 2 : 3).sort(), t = k.flatMap(i => r.trekk(PER[i][1], 2).map(id => [LITE(id), k.indexOf(i), id])); return { type: "sorter", sp: "Hvilken tid eller retning hører verkene til?", kurver: k.map(i => PER[i][0]), ting: r.bland(t).map(x => [x[0], x[1]]), hint: k.map(i => `${PER[i][0]}: ${liten1(PER[i][3])}`).join("\n"), losning: k.map((i, j) => `**${PER[i][0]}** (${PER[i][2]}): ${og(t.filter(x => x[1] === j).map(x => TITTEL(x[2])))}.`).join("\n") }; };
const tiKjenn = kurvene(["Middelalderen", "Renessansen", "Barokken", "Impresjonismen", "Abstrakt kunst"], `
0 # personene er flate, og de viktigste er størst # Størrelsen viste hvem som var viktig, ikke hvem som var nærmest. # 12345
0 # glassmalerier forteller for folk i kirken # Få kunne lese, og lyset gjorde fortellingene levende. # 12345
0 # munker, nonner og andre skrivere lager bøker for hånd # Trykte bøker ble vanlige først etter at Gutenberg trykte på 1450-tallet. # 2345
1 # kunstnerne lærer seg å tegne rom med forsvinningspunkt # Sentralperspektivet ble utviklet i Firenze tidlig på 1400-tallet. # 12345
1 # kunstneren studerer muskler, planter og dyr for å tegne riktig # Leonardo og Dürer tegnet det de undersøkte. # 12345
1 # antikkens Hellas og Roma blir forbilder på nytt # Ordet betyr gjenfødelse. # 2345
2 # lyset treffer som en lyskaster, og resten er mørkt # Det sterke lyset gir drama. # 12345
2 # kroppene lener seg og vrir seg på skrå # Diagonaler gir bevegelse. # 2345
2 # øyeblikket er valgt midt i det spennende # Bildet stopper tiden rett før eller midt i en handling. # 345
3 # malerne tar med staffeliet ut for å fange lyset # Maling på tube, som kom i 1841, gjorde det lettere. # 12345
3 # samme motiv blir malt i ulikt vær # Monet malte høystakker og en kirke om og om igjen. # 12345
3 # strøkene synes, og skyggene får farge # Skyggene ble blå og lilla i stedet for svarte. # 2345
4 # bildet viser bare linjer, former og farger # Det er ikke noe vi kjenner igjen. # 12345
4 # kunstneren sammenligner maleriet med musikk # Kandinskij tenkte at farger kan virke slik toner gjør. # 345
4 # tittelen er bare «Komposisjon» # Når det ikke er et motiv, kan tittelen si hvordan bildet er bygd. # 2345
`, { sp: "Hvilken tid eller retning passer kjennetegnet til?", en: t => `Hvilken tid eller retning passer dette best til?\n\n«${stor1(t)}.»`, alle: k => `Hva kjennetegner **${k.toLowerCase()}**?`, hint: "Middelalder: kirke og symboler. Renessanse: perspektiv og natur. Barokk: lys og drama. Impresjonisme: lys og raske strøk. Abstrakt: uten motiv." });
const tiRegn = lista([
  { g: "123", f: (n, r) => { for (;;) { const [a, b] = r.trekk(["ginevra", "neshorn", "nattevakten", "bolgen", "skrik", "popova", "keyser", "mondrian_rute"], 2).sort((x, y) => TN(x) - TN(y)); if (/^\d+$/.test(AAR(a)) && /^\d+$/.test(AAR(b)) && TN(b) - TN(a) > 60) { const d = TN(b) - TN(a); return regnut(`${TITTEL(a)} er fra **${AAR(a)}**, og ${TITTEL(b)} er fra **${AAR(b)}**.\n\nHvor mange år er det mellom dem?`, d, "år", "Trekk det minste årstallet fra det største.", `${AAR(b)} − ${AAR(a)} = **${d} år**.`); } } } },
  { g: "2345", f: (n, r) => { const [navn, f, e] = r.av([["Parthenon ble bygd fra **447 f.Kr.**", 447, "Notre-Dame i Paris ble påbegynt i **1163**"], ["Naunys dødebok er fra ca. **1050 f.Kr.**", 1050, "Borgund stavkirke er fra ca. **1180**"], ["Parthenon ble ferdig i **432 f.Kr.**", 432, "Colosseum i Roma ble innviet i år **80**"]]), t = +/\*\*(\d+)\*\*/.exec(e)[1]; return regnut(`${navn} ${e}.\n\nHvor mange år er det omtrent mellom dem?`, f + t, "år", "Tegn en tallinje. Først fram til år null, så videre. (Egentlig finnes ikke år 0, så ett år kan skille.)", `${tall(f)} + ${tall(t)} = **${tall(f + t)}** år. Når det ene er før vår tidsregning, legger du sammen.`, [[Math.abs(t - f), "Det ene er **før** vår tidsregning. Da må du legge sammen."]], { tol: 1 }); } },
  { g: "345", f: (n, r) => { const [a, b, t] = r.av([[1874, 1886, "Impresjonistene hadde den første felles utstillingen i **1874** og den siste i **1886**"], [1919, 1933, "Kunstskolen Bauhaus åpnet i **1919** og stengte i **1933**"], [1901, 2000, "1900-tallet regnes fra **1901** til og med **2000**"]]); return b === 2000 ? regnut("Du tegner en tidslinje der **1 cm** er **10 år**. Den skal gå fra år **1400** til **1900**.\n\nHvor lang blir den?", 50, "cm", "Hvor mange år er det? Hvor mange tiere er det i det?", "1900 − 1400 = 500 år, og 500 : 10 = **50 cm**.", [[500, "Det er antall år."]]) : regnut(`${t}.\n\nHvor mange år gikk det?`, b - a, "år", "Trekk det minste fra det største.", `${b} − ${a} = **${b - a} år**. Så kort tid kan forandre mye.`); } },
  { g: "45", f: (n, r) => { const m = r.av([50, 100, 200]), l = r.av([1500, 1600, 2000]); return regnut(`Tidslinjen din skal vise **${tall(l)} år**. **1 cm** skal være **${m} år**.\n\nHvor mange centimeter lang må den være?`, l / m, "cm", `Hvor mange ganger går ${m} opp i ${tall(l)}?`, `${tall(l)} : ${m} = **${tall(l / m)} cm**.`, [[l / 10, "Se på hvor mange år hver centimeter er."]]); } }
]);
const tiQ = lesQ(`
12 # Hva betyr **f.Kr.**? # Før vår tidsregning begynte # Fra kirkens tid|Femhundre år etter|Funnet av en kjent forsker # Et tall med f.Kr. blir **større** jo lenger tilbake vi går. # Hva kan F og K stå for?
12 # Hvilket årstall hører til **1600-tallet**? # 1642 # 1542|1742|600 # 1600-tallet er årene 1600–1699. Rembrandt malte «Nattevakten» i 1642. # Se på de to første sifrene.
12 # Hvorfor har vi så få malerier av folk fra vikingtiden? # Det meste ble laget av tre og stoff, og det råtner # Vikingene hadde ikke farger|Det var forbudt å lage bilder|Alle bildene ble solgt til Paris # Stein, metall og brent leire varer lenge. Det vi finner, er ikke alt som fantes. # Hvilke materialer varer i tusen år?
123 # Maling på tube kom i 1841. Hva ble **lettere**? # Å male ute # Å lage skulpturer|Å bygge kirker|Å trykke bøker # Før måtte de blande malingen selv. Nå kunne de ta med seg tuber ut i lyset. # Hvor kan du ta med en tube?
123 # Fotografiet ble kjent i 1839. Hva kan det ha betydd for malerne? # De slapp å konkurrere om å være mest nøyaktige # De måtte slutte å male mennesker|De fikk forbud mot å bruke farger|De måtte male alt i svart og hvitt # Kameraet kunne vise hvordan noe så ut. Mange malere begynte å utforske lys, farge og følelse. # Hva er et kamera best til?
234 # Kan en kunstner arbeide i **renessansestil** i dag? # Ja, men bildet er fra vår tid og kan bety noe helt annet nå # Nei, det er ulovlig å bruke gamle teknikker|Nei, malingen finnes ikke mer|Ja, og da er bildet laget i renessansen # Stiler kan brukes på nytt. Bildet er likevel fra vår tid, og det kan bety noe annet nå. # Er stilen det samme som året?
234 # Renessansen begynte i Firenze tidlig på 1400-tallet. Hva skjedde i Norge samtidig? # Her regner vi at det fortsatt var middelalder # Her var impresjonismen på topp|Her malte Munch de første bildene|Her var det ingen mennesker som laget noe # Periodene begynte ikke samtidig overalt. De overlapper, og grensene er satt av folk som kom etterpå. # Kom nye ideer til alle steder samme dag?
234 # Hvem ga periodene navn? # Mest folk som levde lenge etterpå, og så seg tilbake # Kunstnerne ble enige om det på et møte|Kongene bestemte det for hvert århundre|Navnene er like gamle som bildene # Ingen i år 1200 sa «nå er det middelalder». Navnene hjelper oss å rydde. # Visste folk i 1200 hva som skulle komme etterpå?
345 # Tidslinjen i lærebøker viser ofte **mest fra Europa**. Hva er lurt å huske? # At det ble laget kunst over hele verden samtidig # At det bare er laget kunst i Europa|At andre land begynte å lage kunst etter 1900|At kunst fra andre steder ikke har årstall # Da Baldisholteppet ble vevd, laget folk også stor kunst i blant annet Kina, Peru og Nigeria. # Hva skjedde i Japan mens Dahl malte fjorder?
345 # Hokusais bølge er fra ca. 1831. Hva sier det at både **Monet og van Gogh** samlet på slike tresnitt? # At ideer og bilder reiser mellom landene # At de tre kjente hverandre godt|At Japan lå nærmere Frankrike den gang|At tresnitt var det eneste de hadde sett # Store flater, klare omriss og kuttede motiver fra Japan ble med inn i europeisk maleri. # Hvordan kan et bilde påvirke noen langt borte?
345 # Napoleon tapte, togene kom og byene vokste på 1800-tallet. Hvorfor er det nyttig å vite når vi ser på bilder derfra? # Det som skjer rundt kunstneren, setter spor i bildene # Alle bilder fra den tiden viser tog|Kunstnerne fikk bare lov til å male kriger|Da kan vi regne ut nøyaktig hva bildet er verdt # Krohg malte fattigdom i byen, Monet malte jernbanestasjoner, og Dahl malte et land som skulle finne seg selv. # Hva ville du ha tegnet om byen din forandret seg fort?
345 # Du finner et maleri av en mann med **armbåndsur**, og selgeren sier det er fra 1650. Hva er mest sannsynlig? # At bildet er laget mye senere enn selgeren sier # At mannen var rikere enn alle andre i 1650|At maleren kunne se inn i framtiden|At uret viser hva klokka var i 1650 # En ting som ikke fantes ennå, kalles en anakronisme. Den kan avsløre alderen. # Når kom tingen på bildet?
45 # Popkunsten i 1950- og 1960-årene brukte suppebokser og tegneserier som motiv. Hva **svarte** den på? # At folk var omgitt av reklame og varer # At det var mangel på maling i de store byene|At kongene ville ha portretter av seg selv|At kirkene trengte nye glassmalerier til vinduene # Kunst er ofte et svar på tiden den blir til i. # Hva var nytt i hverdagen den gangen?
45 # Hvorfor går mange retninger på 1900-tallet **raskt etter hverandre**? # Kunstnerne ville prøve noe nytt, og ideer spredte seg fort # Det ble vedtatt en ny stil ved hvert nyttår|Malingen tørket raskere enn før, så alle måtte skynde seg|Museene hadde bare plass til én stil av gangen # Fauvisme (1905), kubisme (1907) og abstrakt kunst (ca. 1910) kom i løpet av få år, og de levde side om side. # Hva gjør tog, blader og telefon med ideer?
45 # To verk er fra det samme året, men ser helt ulike ut. Hva forteller det? # Én tid har plass til mange måter å lage kunst på # Ett av årstallene må være feil|Den ene kunstneren har kopiert den andre|Bare det ene kan regnes som kunst # I 1893 malte Munch «Skrik», mens andre malte rolige interiører. En periode er aldri én stil. # Lager alle i klassen din like bilder i dag?
`);
const tiP = lesP(`
12 # 1700-tallet er årene som begynner med 17 # 1700-tallet er årene som begynner med 18
123 # Middelalderen kom før renessansen # Renessansen kom før middelalderen
123 # Impresjonistene var opptatt av lys # Impresjonistene malte bare i svart og hvitt
12345 # Periodene kan overlappe # Én periode slutter på dagen når den neste begynner
2345 # Tresnitt fra Japan inspirerte malere i Europa # Kunst fra Japan ble ikke kjent i Europa før i 2000
2345 # 500 f.Kr. er eldre enn 200 f.Kr. # 200 f.Kr. er eldre enn 500 f.Kr.
345 # Abstrakte malerier fikk sin egen retning rundt 1910 # Ingen malte abstrakt før i 1990-årene
345 # Navnene på periodene er ofte laget etterpå # Kunstnerne visste selv hvilken periode de levde i
345 # Kunst fra Europa er bare en del av kunsthistorien # Kunsthistorien begynte og sluttet i Europa
45 # Geometriske mønstre er mye eldre enn abstrakt maleri # Ingen brukte rene former før Mondrian
`);
const tiBegr = begreper(`
periode # et stykke av historien med et navn # 12345
århundre # hundre år # 1234
antikken # Hellas og Roma i oldtiden # 12345
middelalderen # tiden mellom antikken og renessansen i Europa # 1234
renessanse # ordet betyr gjenfødelse # 12345
barokk # tiden med drama, diagonaler og sterkt lys # 2345
impresjonisme # retning der lyset og øyeblikket er viktigst # 12345
kubisme # tingen vist fra flere sider på en gang # 345
collage # biter fra ulike kilder satt sammen til ett bilde # 1234
installasjon # kunst du kan gå inn i # 345
anakronisme # noe som er plassert i feil tid # 45
samtidskunst # kunst som lages i vår egen tid # 2345
`);
const tiRekT = rekkene(`
2345 # Sett oppfinnelsene som forandret kunsten, i rekkefølge. # Papir i Kina|Trykking med løse typer i Europa|Maling på tube|Generativ KI # Den nyeste er fra vår egen tid. # Papiret er rundt to tusen år gammelt. Gutenberg trykte på 1450-tallet, tuben kom i 1841, og KI som lager bilder, ble vanlig i 2020-årene.
345 # Sett retningene i den rekkefølgen de begynte. # Renessanse|Barokk|Romantikk|Impresjonisme|Popkunst # Hvilken har reklame som motiv? Hvilken har perspektiv som nyhet? # Ca. 1400, ca. 1600, ca. 1800, 1874 og 1950-årene. De overlapper litt.
45 # Sett det nye fra 1900-tallet i rekkefølge. # Kubismen gjør tingene kantete|Dada protesterer mot krigen|Surrealismen viser drømmer|Popkunsten låner fra reklamen # Dada kom under første verdenskrig. # 1907, 1916, 1924 og 1950-årene.
12 # Sett tidene i rekkefølge fra eldst til nyest. # Steinalderen|Antikken|Middelalderen|Renessansen|Vår tid # Hvilken tid hadde ikke metall? # Steinalder, antikk, middelalder, renessanse og så fram til oss.
`);
const tiLag = tegnsel([
  { g: "1234", sp: "Tegn din **egen tidslinje** med fire bilder: noe du laget da du var liten, noe du har laget på skolen, noe du lager nå, og noe du vil lage når du er voksen.", o: { format: "liggende", farger: ["svart", "blå", "rød"], bunn: F.linje(14, 120, 226, 120, { b: 3 }) + [40, 90, 140, 200].map(x => F.linje(x, 112, x, 128, { b: 3 })).join("") }, sjekk: ["Det er fire små tegninger", "De står i riktig rekkefølge", "Hver tegning har årstall eller alder"], hint: "Tegn med få streker, slik som et ikon.", los: "Se om noe går igjen. Mange kunstnere vender tilbake til det samme motivet hele livet, slik Munch og Monet gjorde." },
  { g: "345", sp: "Tegn **en kopp** på to måter: slik en maler i renessansen ville vist den, og slik en kubist kunne ha gjort det.", o: { format: "liggende", farger: ["svart", "blå", "oransje"], bunn: F.linje(120, 0, 120, 200, { b: 2 }) }, sjekk: ["Den ene har lys, skygge og riktig form", "Den andre viser koppen fra flere sider på en gang", "Den andre er bygd av kanter og flater"], hint: "Kubisten kan vise åpningen ovenfra og hanken fra siden i samme tegning.", los: { t: "Her er koppen slik øyet ser den. I den kubistiske deler du den i biter og setter dem sammen fra ulike synsvinkler.", f: F.tegnesteg("kopp", "ferdig") } }
]);
sjuende({
  id: "kh7-tidslinje", kap: "Kunst, tid og mennesker", navn: "Kunst gjennom tidene", ikon: "⏳", om: "Legg verk på en tidslinje, og se hva de sier om tiden.",
  forklar: () => [
    { t: "Kunst er spor etter folk. En tidslinje viser hva som kom først, og hvor lang tid det gikk.", f: F.kunsttid({ ider: ["nauny", "parthenon", "baldishol", "ginevra", "skrik"] }) },
    { t: "I **middelalderen** laget folk mye kunst til kirkene. Figurene er flate, og gull og symboler betyr mer enn likhet.", f: VERK("ikon") },
    { t: "I **renessansen** (ca. 1400–1600) studerte kunstnerne natur, kropp og perspektiv. Ordet betyr *gjenfødelse*, for de hentet ideer fra det gamle Hellas og Roma.", f: VERK("ginevra") },
    { t: "I **barokken** (ca. 1600–1750) kom dramaet: skarpt lys mot mørke og et øyeblikk midt i handlingen.", f: VERK("ester") },
    { t: "**Impresjonistene** stilte ut sammen i Paris 1874–1886. De malte lyset, og strøkene synes. Fra omkring 1910 malte mange helt **abstrakt**.", f: kol(F.kunstverk("hoystakker", { liten: true, maks: 170 }), F.kunstverk("mondrian_rute", { liten: true, maks: 170 })) },
    { t: "Periodene overlapper, og navnene er oftest laget etterpå. De fleste passer best for Europa. Samtidig ble det laget stor kunst i hele verden, som denne fra Japan omkring 1831.", f: VERK("bolgen") },
    { t: "**Lag selv:** Lag en tidslinje på en lang papirstrimmel, der 1 cm er 10 år. Fra år 1000 til i dag trenger du litt over en meter. Fest på minst seks verk (utskrift eller egen skisse) og tre ting som skjedde i verden. Bruk to skoletimer. Du har lyktes når avstandene er **riktig målt**, og du kan si hva ett av verkene forteller om tiden sin." }
  ],
  oppgave: blanding(["RRHPKekqqqpbt", "RRHPSKkeqqqpbtL", "RHPSSKkeqqqpboL", "RHPSKkeeqqqpbotL", "RHPSKeeqqqpbottL"], { R: tiRek, H: tiHull, P: tiPer, S: tiSort, K: tiKjenn.s, k: flett([tiKjenn], "v"), e: tiRegn, q: spm(tiQ), p: sanne(tiP, "Tenk på hva som kom først, og hvordan vi teller år."), b: tiBegr.p, o: tiBegr.o, t: tiRekT, L: tiLag }),
  rask: raskAv(`
Hundre år # århundre
Ordet betyr gjenfødelse # renessansen
Drama og sterkt lys # barokken
Lys og raske strøk # impresjonismen
Uten motiv # abstrakt kunst
Hellas og Roma # antikken
Stavkirkene er fra # middelalderen
Drømmer og det rare # surrealismen
Reklame som motiv # popkunsten
Kunst du kan gå inn i # installasjon
Malte høystakker # Monet
Malte Skrik # Munch
Tegnet bølgen # Hokusai
`)
});

/* ---------- Kunstnerne vi nesten glemte ---------- */
// navn, verket vi har, hva hun gjorde, og en ledetråd til verket
const KVI = [
  ["Judith Leyster", "leyster", "malte seg selv ved staffeliet, og bildene hennes ble lenge regnet som malt av en mann", "Hun snur seg mot oss med penselen i hånden, og på staffeliet står det en felespiller.", "1234"],
  ["Artemisia Gentileschi", "ester", "malte dramatiske fortellinger med sterke kvinner i barokken", "En kvinne i gult er i ferd med å besvime foran en konge.", "12345"],
  ["Maria Sibylla Merian", "merian", "tegnet hvordan larver blir til sommerfugler, og reiste til Surinam for å studere insekter", "Larve, puppe og svermer er tegnet sammen med planten de lever på.", "12345"],
  ["Rosa Bonheur", "hestemarked", "malte store dyrebilder og måtte ha tillatelse for å gå i herreklær", "Kraftige hester blir leid rundt på et marked.", "12345"],
  ["Harriet Backer", "blaatt_interior", "malte lys i rom og drev malerskole i Kristiania", "En kvinne syr ved vinduet, og skyggene er blå.", "12345"],
  ["Kitty Kielland", "torvmyr", "malte myrene på Jæren og skrev om kvinners rettigheter", "Mørk myr under en stor, grå himmel.", "12345"],
  ["Berthe Morisot", "morisot", "var den eneste kvinnen på den første utstillingen til impresjonistene i 1874", "Ei jente i rosa kjole sitter foran et fuglebur.", "2345"],
  ["Käthe Kollwitz", "kollwitz_selv", "tegnet sorg og fattigdom og ble professor i Berlin i 1919", "Et alvorlig ansikt er tegnet med brede, svarte strøk.", "2345"],
  ["Edmonia Lewis", "hiawatha", "hugget i marmor og hadde en svart far og en mor av ojibwefolket", "Et brystbilde i hvit marmor av en ung mann med fjær i håret.", "2345"],
  ["Anna Atkins", "atkins_alge", "lagde fotografier av tang uten kamera og samlet dem i en bok", "Hvite tangplanter på knallblå bunn.", "345"],
  ["Ljubov Popova", "popova", "bygde bilder av skrå flater og tegnet stoffer og scenografi", "Et oransje felt ligger skrått foran kantete flater.", "2345"],
  ["Frida Hansen", "olaf_liljekrans", "vevde store tepper og tok patent på en egen vevemåte", "Et høyt, vevd teppe med mennesker, skyer og en kant av røde blomster.", "345"]
].map(([navn, id, om, se, g]) => ({ navn, id, om, se, g }));
const kvAv = n => KVI.filter(x => x.g.includes(n));
const kvHvem = (n, r) => { const [x, ...f] = r.trekk(kvAv(n), 4); return { type: "valg", sp: "Hvilken kunstner laget dette?", fig: VERK(x.id, { tittel: false, alt: x.se }), svar: x.navn, feil: f.map(y => y.navn), hint: `Hun ${x.om}.`, losning: { t: `**${x.navn}** ${x.om}.`, f: VERK(x.id) }, hvis: Object.fromEntries(f.map(y => [y.navn, `${y.navn} ${y.om}.`])) }; };
const kvPar = (n, r) => { const l = r.trekk(kvAv(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hvem gjorde hva?", par: l.map(x => [x.navn, x.om]), hint: "Tenk på bildene du har sett av dem.", losning: l.map(x => `**${x.navn}** ${x.om}.`).join("\n") }; };
const kvBilde = (n, r) => { const [x, ...f] = r.trekk(kvAv(n), 4); return { type: "valg", sp: `**${x.navn}** ${x.om}.\n\nHvilket verk er hennes?`, svar: LITE(x.id), feil: f.map(y => LITE(y.id)), hint: x.se, losning: { t: `${TITTEL(x.id)}, ${F.KUNST[x.id].ar}. ${x.se}`, f: F.kunstverk(x.id, { liten: true, maks: 200 }) } }; };
const kvSort = kurvene(["Stengte døra", "Vei rundt", "Åpnet døra"], `
0 # kunstakademiet tok bare inn menn # Da fikk ikke kvinner den beste utdanningen. # 12345
0 # kvinner fikk ikke være med når det ble tegnet etter naken modell # Det ble regnet som upassende, men det var slik man lærte å tegne mennesker. # 2345
0 # bilder av kvinner ble solgt under navnet til en mann # Da forsvant kunstneren fra historien. # 2345
0 # reglene i lauget sa hvem som fikk ta betalt for å male # Uten medlemskap kunne du ikke drive verksted. # 345
0 # avisene skrev om klærne til kunstneren i stedet for bildene # Da ble ikke arbeidet tatt på alvor. # 1234
1 # å ta privattimer hos en maler # Backer og Kielland gjorde det i München. # 12345
1 # å lære i verkstedet til faren sin # Gentileschi lærte å male hos faren. # 12345
1 # å søke med bare forbokstaven i fornavnet # Slik kom Laura Herford inn på akademiet i London i 1860. # 2345
1 # å gå på en privat malerskole i Paris # Académie Julian tok imot kvinner lenge før det statlige akademiet gjorde det. # 2345
1 # å reise bort og arbeide der andre slapp dem til # Lewis dro til Roma og bygde opp et eget atelier. # 345
2 # akademiet vedtar at alle kan søke # Regelen er endret for alle som kommer etter. # 12345
2 # tegneskolen starter egne kurs for kvinner # I Kristiania skjedde det i 1870. # 2345
2 # en kunstner starter malerskole og tar inn kvinner # Harriet Backer drev en viktig malerskole rundt 1900. # 2345
2 # museet leter fram verk som har ligget på lager # Da får flere se hva som ble laget. # 12345
2 # en forsker finner signaturen under gammel maling # Da får kunstneren navnet sitt tilbake. # 345
`, { sp: "Hva stengte døra, hva var en vei rundt, og hva åpnet døra for flere?", en: t => `**${stor1(t)}.**\n\nHva er dette?`, alle: k => ({ "Stengte døra": "Hva **stengte døra** for kvinner som ville bli kunstnere?", "Vei rundt": "Hva var en **vei rundt** når døra var stengt?", "Åpnet døra": "Hva **åpnet døra** for flere?" })[k], hint: "En vei rundt hjelper den ene som finner den. Å åpne døra hjelper alle som kommer etter." });
const kvVerk = lesQ(`
12 # Hva viser Leyster at hun er? # Maler # Musiker|Dronning|Danser # Hun har pensler og palett i hendene. Slik presenterte hun seg for verden. # Hva holder hun i hendene? # verk:leyster
12 # Hva er med på tegningen, i tillegg til den ferdige svermeren? # Larven, puppen og planten # Et nett til å fange den i|En fugl som spiser den|Hånden til kunstneren # Merian viste hele livet til dyret, og hvilken plante det lever av. # Let etter flere stadier av det samme dyret. # verk:merian
12 # Hvordan vises det at dette er **hardt arbeid** for menn og hester? # Kroppene er spente, og noen av hestene steiler # Alle hestene ligger stille i gresset|Det står skrevet på et skilt over dem|Mennene sitter ved et bord og hviler # Bonheur gikk på hestemarkedet og tegnet for å få bevegelsen riktig. # Se på beina og nakkene. # verk:hestemarked
123 # Labille-Guiard malte seg selv sammen med to elever. Hva kan hun ha villet si? # At kvinner kan være malere og lære bort # At hun var sliten og ville slutte å male|At elevene hadde malt hele bildet for henne|At kvinner bare burde være modeller # Bildet er fra 1785. Akademiet i Paris tok da bare inn noen få kvinner, og hun arbeidet for at flere skulle slippe til. # Hvem er med, og hva gjør de? # verk:labille_guiard
234 # Lyset gjør rommet blått. Hva var Backer mest opptatt av? # Hvordan lys endrer farger inne # Hvordan man syr en kjole|Hvor mye møblene hadde kostet|Hvordan folk ser ut når de løper # Hun malte ofte rom med lys fra et vindu. Skyggene er ikke svarte, de har farge. # Hvor kommer lyset fra, og hva gjør det? # verk:blaatt_interior
234 # Mange norske malere viste fjell og fjord. Hva gjorde Kielland **annerledes** her? # Hun viste en flat myr der folk hadde skåret torv # Hun malte fjell som var høyere enn alle andre sine|Hun malte bare det som var under vann|Hun lot være å ha med himmelen i det hele tatt # Hun gjorde det flate og værbitte på Jæren til et motiv som var verdt å male. # Er det fjell her? # verk:torvmyr
234 # Slik ser det ut når du legger planter på lysfølsomt papir i sola. Hvorfor er tangen **hvit**? # Den skygget for papiret # Den var malt hvit først|Den var laget av snø|Den lyste av seg selv # Der lyset traff, ble papiret blått. Teknikken heter cyanotypi. Atkins trengte ikke kamera. # Hva skjer med papiret der lyset ikke kommer til? # verk:atkins_alge
345 # Hva er **glatt**, og hva er **ru** i marmoren? # Ansiktet er glatt, og skinnet over skulderen er ru # Alt er like glatt, for marmor kan ikke være ru|Ansiktet er ru, og resten er helt glatt|Bare sokkelen har en overflate # Lewis brukte kontrasten mellom overflatene til å vise ulike materialer i den samme steinen. # Sammenlign kinnet og klærne. # verk:hiawatha
345 # Kollwitz tegnet over hundre selvportretter. Hva er **spesielt** med dette? # Hun viser seg alvorlig og sliten, og ikke pyntet # Hun har kledd seg ut som en konge|Hun har tegnet seg yngre enn hun var|Hun har gjemt ansiktet bak en blomst # Bildet er fra 1915, året etter at sønnen ble drept i krigen. Hun viste sorgen som den var. # Hvordan pleier folk å vise seg på bilder? # verk:kollwitz_selv
345 # Frida Hansens teppe er **3,6 meter** høyt. Hvorfor ble slike arbeider lenge regnet som «mindre fine» enn malerier? # Tekstil ble sett på som kvinnearbeid # Ull er dyrere enn maling og lerret|De var for små til å synes på en vegg|Det tok for kort tid å lage dem # I dag henger teppene på Nasjonalmuseet. Hva som regnes som kunst, har forandret seg. # Hvem gjorde mest av vevingen? # verk:olaf_liljekrans
`);
const kvQ = lesQ(`
12 # Hvorfor vet vi mer om mannlige malere fra 1600-tallet enn om kvinnelige? # Menn fikk oftere lære, selge og bli skrevet om # Kvinner hadde ikke hender som passet til pensler|Det fantes ingen kvinner i byene den gangen|Kvinner brukte bare maling som forsvinner # Det handler om muligheter, ikke om evner. # Hvem fikk gå på skole?
12 # Hva er en **signatur** på et bilde? # Navnet eller merket til kunstneren # Prisen på bildet|Navnet på museet|Tittelen på bildet # Signaturen kan være nøkkelen til å finne ut hvem som har laget noe. Leyster signerte med en stjerne, for navnet betyr ledestjerne. # Hva skriver du nederst på tegningen din?
12 # Hvilket navn bruker vi når vi skriver om Harriet Backer andre gang i en tekst? # Backer # Harriet|Frøken|Fru Backer # Vi skriver «Munch» og «Krohg», og da skriver vi også «Backer» og «Kielland». # Hva kaller vi Edvard Munch?
123 # Judith Leysters bilder ble i lang tid regnet som malt av Frans Hals. Hva førte til at det ble **oppdaget**? # Noen fant signaturen hennes på et bilde # Hun skrev et brev til museet|Hals fortalte det før han døde|Bildet ble tatt opp av en gammel brønn # Det var i 1893, over to hundre år etter at hun døde. # Hva kan stå gjemt nederst på et maleri?
234 # Akademiene brukte tegning etter naken modell. Hvorfor stengte det kvinner ute fra de **mest kjente** maleriene? # De fikk ikke lære å tegne mange mennesker i store bilder # De fikk ikke kjøpe store nok lerreter i butikken|De ville heller male små bilder av hunder og katter|De fikk ikke være ute om kvelden når modellene kom # Store bilder fra historien ga mest ære, og der måtte du kunne kropp. # Hva må du kunne for å male en scene med tjue personer?
234 # Hva har Tegneskolen i Kristiania (1870), akademiet i Paris (1897) og akademiet i Berlin (1919) til felles? # De slapp til kvinner da # De ble bygd av marmor da|De ble revet da|De tok inn de første barna da # Det skjedde til ulik tid i ulike land. Rundt femti år skiller den første og den siste av dem. # Hva har alle disse årstallene handlet om?
234 # Rosa Bonheur måtte ha **tillatelse fra politiet** for å gå i bukser. Hva brukte hun dem til? # Å tegne på hestemarkedet uten å skille seg ut # Å gjemme malingen fra tyver på vei hjem|Å delta i hesteløp i byen hver søndag|Å spille teater for kongen i Paris # Skjørt var upraktisk der, og folk stirret. Hun ble en av de mest berømte malerne i sin tid. # Hvor måtte hun gå for å se hester?
345 # Clara Driscoll og andre kvinner tegnet mange av lampene fra verkstedet Tiffany, men navnene deres var ukjente i omtrent hundre år. Hva **avslørte** det? # Gamle brev hun hadde skrevet hjem # Et foto på internett fra 1905|En signatur på alle glassbitene|En stor reklame i avisen # Brevene ble funnet og lest av forskere. Skriv alltid ned hvem som gjorde hva når dere lager noe sammen. # Hvor kan man fortelle om dagen sin til familien?
345 # Hva kan vi lære av at Morisot, Backer og Kollwitz var **godt kjent mens de levde**, og likevel fikk liten plass i mange bøker etterpå? # Bøkene bestemmer hvem som blir husket # Bildene deres ble dårligere med årene|De hadde bedt om ikke å bli nevnt|Bøkene ble skrevet før de ble født # Den som skriver historien, velger. Derfor bør vi lese flere kilder. # Hvem valgte hva som skulle stå i boka?
345 # I dag sier noen: «Vi bør skrive *kunstner* og ikke *kvinnelig kunstner*.» Andre mener ordet «kvinnelig» trengs. Hva er et godt argument for å **ta det med** noen ganger? # Da ser vi hindringene hun møtte # Da blir setningen lengre og finere|Da skjønner vi at bildet er mykere i formen|Da vet vi hvilke farger hun har brukt # Begge sider har gode grunner. Uten ordet blir hun behandlet likt. Med det kan vi fortelle om det som var urettferdig. # Når betyr det noe for historien hvem hun var?
45 # Et museum har 40 verk på veggen, og 6 er av kvinner. Direktøren sier: «Vi viser det som finnes.» Hva er det **beste** spørsmålet å stille? # Hva har dere på lageret, og hvem valgte? # Hvor mye koster det å komme inn?|Hvilken farge er det på veggene?|Kan dere ta ned alle bildene i dag? # Det som henger, er et valg. Spørsmålet får fram hva som ligger bak tallet. # Hva kan vi ikke se fra salen?
45 # Hilma af Klint i Sverige malte abstrakte bilder fra 1906, og bestemte at de ikke skulle vises før lenge etter at hun døde. Hva gjorde det med kunsthistorien? # Bøkene om abstrakt kunst måtte skrives om # Abstrakt kunst ble forbudt i Sverige|Alle museene måtte kaste sine gamle bilder|Ingen har noen gang sett bildene hennes # Hun er blant de tidligste vi kjenner som malte abstrakt. Historien forandrer seg når vi finner noe nytt. # Hvem hadde bøkene sagt var først?
`);
const kvP = lesP(`
12 # Kvinner har laget kunst til alle tider # Kvinner begynte å lage kunst for hundre år siden
123 # Veving og broderi kan være kunst # Bare maleri er kunst
123 # Vi bruker etternavnet på alle kunstnere # Vi bruker fornavnet på kvinner og etternavnet på menn
12345 # Mange kunstakademier tok ikke inn kvinner før på 1800-tallet # Kvinner har alltid kunnet gå på kunstakademi
2345 # Et bilde kan få feil kunstnernavn # Museene tar aldri feil av hvem som har laget noe
2345 # Merian var både forsker og kunstner # Merian tegnet insekter hun aldri hadde sett
345 # Noen kunstnere ble glemt og funnet igjen # Alle gode kunstnere blir husket
345 # Kunsthistorien kan endres når vi finner nye kilder # Kunsthistorien er ferdig skrevet
345 # Hvem som henger på museet, er noe noen har valgt # Hvem som henger på museet, er tilfeldig
`);
const kvBegr = begreper(`
kunstakademi # skole der man utdanner seg til kunstner # 12345
laug # forening som bestemte hvem som fikk drive et fag # 2345
signatur # kunstnerens navn eller merke på verket # 12345
atelier # arbeidsrommet til en kunstner # 1234
staffeli # stativ som holder lerretet # 123
selvportrett # bilde kunstneren lager av seg selv # 1234
patent # enerett til å bruke noe man har funnet opp # 345
museumslager # der verkene er når de ikke er utstilt # 2345
tilskrive # å si hvem man mener har laget et verk uten signatur # 45
privattimer # undervisning man betaler for selv # 1234
gjenoppdaget # funnet fram igjen etter å ha vært glemt # 345
representert # med i utvalget # 45
`);
const kvRegn = lista([
  { g: "123", f: (n, r) => { const [s, k] = r.av([[20, 5], [30, 6], [40, 10], [50, 10], [25, 5]]); return regnut(`Dere teller **${s}** kunstverk i en bok. **${k}** av dem er laget av kvinner.\n\nHvor mange er laget av andre?`, s - k, "verk", "Trekk fra.", `${s} − ${k} = **${s - k}**. Tallene er laget for oppgaven, men dere kan telle i en ekte bok.`); } },
  { g: "2345", f: (n, r) => { const [s, k] = r.av([[40, 6], [50, 8], [60, 9], [80, 12], [25, 4], [120, 30], [200, 36]]); return regnut(`På en utstilling er det **${s}** verk, og **${k}** av dem er laget av kvinner.\n\nHvor mange **prosent** er det?`, k / s * 100, "%", `Regn ut ${k} : ${s}, og gang med 100.`, `${k} : ${s} = ${tall(k / s)}, altså **${tall(k / s * 100)} %**. Tallene er laget for oppgaven. Kunstnergruppa Guerrilla Girls har telt slik på ekte museer siden 1985.`, [[k, "Det er antallet."], [100 - k / s * 100, "Det er andelen som ikke er laget av kvinner."]]); } },
  { g: "345", f: (n, r) => { return regnut(`«Hestemarkedet» av Bonheur er omtrent **2,4 m** høyt og **5 m** bredt.\n\nHvor mange kvadratmeter er bildet?`, 12, "m²", "Gang høyden med bredden.", { t: "2,4 · 5 = **12 m²**, som et ganske stort soverom. Så store bilder var det uvanlig at kvinner fikk male, for de krevde plass, penger og opplæring.", f: F.kunstmaal(["hestemarked", "merian"]) }, [[7.4, "Areal er høyde ganger bredde, ikke pluss."]]); } },
  { g: "45", f: (n, r) => { const [a, na, b, nb] = r.av([[1860, "London", 1919, "Berlin"], [1870, "Tegneskolen i Kristiania", 1897, "Paris"], [1864, "Stockholm", 1888, "København"]]); return regnut(`Kvinner slapp til i **${a}** (${na}) og i **${b}** (${nb}).\n\nHvor mange års forskjell er det?`, b - a, "år", "Trekk det minste årstallet fra det største.", `${b} − ${a} = **${b - a} år**. En som var 20 år da den første åpnet, var ${20 + b - a} da den siste gjorde det.`); } }
]);
const kvRek = rekkene(`
2345 # Hva skjedde med bildene til Judith Leyster? Sett det i rekkefølge. # Hun blir medlem av malerlauget i Haarlem|Hun dør, og navnet hennes blir borte|Bildene hennes selges som Frans Hals|Noen finner signaturen hennes|Bildene får riktig navn på museet # Når kunne navnet forsvinne? # Hun ble med i lauget i 1633 og døde i 1660. I 1893 ble hun oppdaget igjen.
345 # Dere vil finne ut hvem som har laget et gammelt teppe på skolen. Hva er en god rekkefølge? # Se etter signatur og årstall på baksiden|Spør folk som har arbeidet lenge på skolen|Let i arkiv og gamle aviser|Sammenlign med andre ting av den samme kunstneren|Lag et skilt med navnet # Hva er lettest å sjekke først? # Begynn med tingen selv, så menneskene, så arkivet. Til slutt får kunstneren navnet sitt på veggen.
12 # Hva skjer med en sommerfugl, slik Merian tegnet det? # Egg|Larve|Puppe|Voksen sommerfugl # Hva spiser bladene? # Egg, larve, puppe og sommerfugl. Forandringen heter forvandling, eller metamorfose.
`);
const kvLag = tegnsel([
  { g: "12345", sp: "Tegn et **selvportrett som skaper**, slik Leyster gjorde. Vis deg selv med verktøyet ditt og noe du er i gang med.", o: { format: "staaende", farger: ["svart", "brun", "blå", "rød"] }, sjekk: ["Verktøyet synes tydelig", "Vi ser hva du holder på å lage", "Du har signert med navn eller ditt eget merke"], hint: "Tegn hodet og hendene i store former først. Hva har du i hånden: pensel, nål, sag eller mus?", los: { t: "Leyster snur seg mot oss, som om vi avbryter. Hvordan møter figuren din den som ser?", f: F.kunstverk("leyster", { maks: 230, tittel: true }) } }
]);
sjuende({
  id: "kh7-kvinner", kap: "Kunst, tid og mennesker", navn: "Kunstnerne vi nesten glemte", ikon: "🔍", om: "Kvinner som skapte kunst når døra var stengt.",
  forklar: () => [
    { t: "Judith Leyster var en kjent maler i Haarlem omkring 1630. Etter at hun døde, ble bildene hennes regnet som malt av en mann. I 1893 fant noen signaturen, og hun fikk navnet sitt tilbake.", f: VERK("leyster") },
    { t: "Lenge fikk kvinner ikke gå på kunstakademi. En grunn var at elevene tegnet nakne modeller, og det ble regnet som upassende for kvinner. I Kristiania startet Tegneskolen egne kurs for kvinner i 1870. I Paris åpnet akademiet i 1897." },
    { t: "Mange fant en **vei rundt**. Harriet Backer tok privattimer i München og studerte videre i Paris, og startet senere sin egen malerskole.", f: VERK("blaatt_interior") },
    { t: "Rosa Bonheur malte et bilde på over fem meter. Ved siden av står et barn på 130 cm og en tegning av Merian.", f: F.kunstmaal(["hestemarked", "merian"]) },
    { t: "Veving og broderi ble lenge kalt «håndarbeid», og ikke kunst. Frida Hansen tok patent på sin egen vevemåte. I dag er teppene hennes på Nasjonalmuseet.", f: VERK("olaf_liljekrans", { maks: 190 }) },
    { t: "Spør alltid: Hvem laget det? Hvem er **ikke** med, og hvorfor? Bruk etternavn på alle, slik vi skriver «Munch»." },
    { t: "**Lag selv:** Velg en kunstner fra denne siden. Lag et portrett av henne, der du lar deg inspirere av hennes måte å bruke lys, linje eller farge på. Lag også et museumsskilt med navn, årstall, og hva hun måtte kjempe mot. Bruk to skoletimer. Du har lyktes når en i klassen kan si **to ting om henne** etter å ha sett arbeidet ditt." }
  ],
  oppgave: blanding(["HHBBPSsvvqqpbeL", "HHBPSsvvqqpbeL", "HBPSsvvqqqpberL", "HBPSsvvqqqpoerL", "HBPSsvvqqqpoerL"], { H: kvHvem, B: kvBilde, P: kvPar, S: kvSort.s, s: flett([kvSort], "v"), v: spm(kvVerk), q: spm(kvQ), p: sanne(kvP, "Handler det om evner eller om muligheter?"), b: kvBegr.p, o: kvBegr.o, e: kvRegn, r: kvRek, L: kvLag }),
  rask: raskAv(`
Tegnet insekter # Merian
Malte hester # Bonheur
Malte blå rom # Backer
Malte myrene på Jæren # Kielland
Med på utstillingen i 1874 # Morisot
Vevde store tepper # Hansen
Signerte med en stjerne # Leyster
Hugget i marmor # Lewis
Tegnet sorg i svart # Kollwitz
Foto av tang # Atkins
Kunstnerens merke # signatur
Kunstnerens arbeidsrom # atelier
Enerett til en oppfinnelse # patent
`)
});

/* ---------- Bilder som utfordrer ---------- */
const ufTema = kurvene(["Krig", "Fattigdom og urett", "Kjønnsroller", "Hva kunst er"], `
0 # Picasso malte i 1937 et bilde på nesten åtte meter i svart, grått og hvitt etter at byen Guernica ble bombet # «Guernica» er et av de mest kjente bildene mot krig. # 12345
0 # Hannah Ryggen vevde store tepper mot krig og okkupasjon i 1930- og 1940-årene # Hun farget garnet selv med planter og viste teppene på store utstillinger. # 2345
0 # Kollwitz tegnet en antikrigsplakat i 1924 # Hun hadde selv mistet en sønn i krigen. # 12345
1 # Krohg malte folk i brødkø i Kristiania på et tre meter høyt lerret # Slike store bilder var vanligvis av konger og helter. # 12345
1 # Hine fotograferte barn i fabrikker # Bildene ble brukt i arbeidet mot barnearbeid. # 12345
1 # Máret Ánne Sara hengte opp reinskaller da broren måtte slakte rein # Verket heter «Pile o'Sápmi» og handler om samiske rettigheter. # 345
2 # Guerrilla Girls teller hvor få kvinner museene viser # De bruker gorillamasker, tall og humor på plakater. # 12345
2 # Marie Høeg og Bolette Berg fotograferte seg i lek med klær for menn og kvinner rundt 1900 # Bildene var private, og de ble funnet mange år senere. # 2345
2 # Bonheur kledde seg i bukser og malte bilder på fem meter # Begge deler var uventet av en kvinne på 1850-tallet. # 12345
3 # Duchamp stilte ut en ferdig kjøpt ting i 1917 og kalte den kunst # En slik ting kalles en «readymade». # 2345
3 # Meret Oppenheim kledde en kaffekopp i pels # Koppen kan ikke brukes. Da må vi tenke på hva den er i stedet. # 12345
3 # Banksy lot halve bildet gå i strimler like etter at det var solgt på auksjon # Det skjedde i 2018 og handler om penger og kunst. # 345
`, { sp: "Hva utfordrer kunstnerne først og fremst?", en: t => `${pkt(t)}\n\nHva utfordrer verket først og fremst?`, alle: k => `Hvilke verk handler først og fremst om **${k === "Hva kunst er" ? "hva kunst er" : k.toLowerCase()}**?`, hint: "Hva ville kunstneren ha oss til å tenke på?" });
const ufGrep = kurvene(["Uventet materiale", "Uventet sted", "Uventet størrelse", "Byttede roller"], `
0 # en kopp kledd i pels # Noe hardt og glatt er blitt mykt. # 12345
0 # en skulptur av is som smelter mens vi ser på # Materialet er selve budskapet: noe er i ferd med å bli borte. # 12345
0 # en ridderhjelm strikket i garn # Noe som skal være hardt, er blitt mykt og kan ikke beskytte. # 2345
0 # et kart over byen brodert med rød tråd # Kart er vanligvis trykt. Tråden viser at noen har brukt lang tid på stedet. # 345
1 # et maleri på veggen i en trafikkundergang # Folk som aldri går på museum, ser det. # 12345
1 # dikt skrevet på bunnen av et tomt svømmebasseng # Vi venter oss ikke ord der. # 2345
1 # en utstilling i vinduene til en nedlagt butikk # Hele gata blir et galleri. # 12345
1 # skoene til en hel klasse satt på rekke foran rådhuset # Stedet gjør at de som bestemmer, må gå forbi. # 345
2 # en blyant som er høy som et hus # Det vanlige blir plutselig viktig. # 12345
2 # en edderkopp på ni meter som handler om en mor # Louise Bourgeois laget den i 1999. Moren hennes var vever. # 2345
2 # hundre små senger på størrelse med fyrstikkesker # Vi må bøye oss ned og se nøye. # 345
3 # et maleri der gutten blir trøstet og jenta har sverdet # Rollene er snudd. # 12345
3 # en reklame der bestefar har på seg ballettsko # Alder og kjønn bryter med det vi venter. # 12345
3 # en tegneserie der hunden går tur med eieren # Den som bestemmer, er byttet ut. # 1234
3 # et foto der direktøren serverer og de ansatte sitter ved bordet # Makten har skiftet plass. # 345
`, { sp: "Hva gjør verkene uventede?", en: t => `${stor1(t)}.\n\nHva er det uventede grepet?`, alle: k => `Hvor er grepet **${k.toLowerCase()}**?`, hint: "Er det hva det er laget av, hvor det er, hvor stort det er, eller hvem som gjør hva?" });
FIG.drakt = id => F.drakt(id, { b: 190, alt: "En person i skjørt i ruter" });
const ufQ = lesQ(`
12 # Hva betyr det at kunst **utfordrer**? # Den får oss til å tenke en gang til # Den er vanskelig å henge opp|Den er større enn døra|Den kan bare forstås av voksne # Den kan stille et spørsmål, snu noe på hodet eller vise noe vi pleier å overse. # Hva skjer i hodet ditt når noe ikke er som du venter?
12 # Hvorfor er dette plagget interessant når vi snakker om kjønnsroller? # Det viser at skjørt også kan være et plagg for menn # Det viser at skjørt bare er for jenter|Det viser at alle menn liker ruter|Det viser at skjørt er forbudt i Skottland # En norm er en regel folk er vant til. Den er ikke lik overalt, og den kan endre seg. # Hva kalles plagget, og hvem bruker det? # drakt:kilt
12 # Hatshepsut var kvinne og farao. Her har hun kongens hodeplagg. Hva ville hun vise? # At det var hun som styrte landet # At hun skulle på fest|At hun var en skuespiller|At hun frøs på hodet # Statuene måtte se ut slik en farao «skulle» se ut. Hun brukte bildene til å si: Jeg har makten. # Hvem hadde lov til å bruke det hodeplagget? # verk:hatshepsut
123 # Se på gutten fra 1787–88. Hva sier drakten oss om **regler for klær**? # At det som passer for gutter, har endret seg # At alle gutter i Spania måtte gå i rødt|At klær aldri har betydd noe for noen|At gutten egentlig var en skuespiller # Silke, blonder og sløyfe var fint for gutter i rike familier den gangen. Moten bestemmer mye av det vi tror er naturlig. # Hvordan pleier gutter å være kledd i dag? # verk:manuel
123 # Du vil lage et bilde som får folk til å tenke over hvem som gjør husarbeidet. Hva er **sterkest**? # Å vise mange ulike mennesker som vasker # Å skrive «husk å vaske» med store bokstaver|Å tegne en vaskebøtte helt alene i mørket|Å vise en mor som er sint på alle # Når vi ser noe annet enn vi er vant til, oppdager vi hva vi var vant til. # Hvem pleier å være på bilder av husarbeid?
234 # En reklame sier «Ekte gutter gråter ikke». Hva er et godt svar med et **bilde**? # Et portrett av en gutt som får trøst, vist med respekt # Et bilde av en gutt som ler av en annen som gråter|Et bilde av et lommetørkle uten noen tekst til|Et bilde av den samme reklamen, bare større # Stereotypier rammer gutter også. Bildet kan vise at det er vanlig og greit å gråte. # Hvordan kan du vise det motsatte uten å gjøre narr av noen?
234 # Hva er forskjellen på å **provosere** og å **såre**? # Det ene vil få i gang tanker, det andre vil gjøre vondt # Det er ingen forskjell når det er kunst|Det ene er tegnet, og det andre er skrevet|Det ene er gammelt, og det andre er moderne # Kunst kan være ubehagelig. Men du har ansvar når ekte personer blir rammet. # Hvem blir bildet rettet mot?
234 # En skoleklasse vil lage kunst om at det mangler benker i skolegården. Hvorfor er det smart å sette **tegnede benker** der de mangler? # Da sees problemet akkurat der det er # Da slipper noen å kjøpe ordentlige benker|Da kan ingen se hvem som har laget dem|Da blir skolegården mindre enn før # Stedet blir en del av verket. Spør skolen om lov først, og bruk kritt eller papp. # Hvor er det best å vise at noe mangler?
234 # Krohg malte «Kampen for tilværelsen» **tre meter** høyt. Hvorfor var det uventet i 1888–89? # Så store bilder var gjerne av konger og helter # Ingen hadde så store vegger på den tiden|Det var for lite maling å få kjøpt i Norge|Det var forbudt å male barn i store bilder # Størrelsen sier: Disse menneskene er viktige. # Hvem pleide å få store portretter? # verk:kampen
345 # Duchamp sendte et pissoar til en kunstutstilling i 1917. Hvilket spørsmål stilte han? # Hvem bestemmer hva som er kunst? # Hvor mange toaletter trenger en by?|Hvordan kan porselen males best?|Hvorfor er museer så kalde inne? # Han hadde ikke laget tingen, bare valgt den, signert den og flyttet den. Folk diskuterer det fortsatt. # Hva gjorde han selv med tingen?
345 # Synnøve Persen laget et utkast til samisk flagg i 1977. Hva kan **et flagg** i en kunstutstilling si? # Vi er et folk, og vi vil bli sett # Her er det til salgs stoff i mange farger|Vi trenger noe å dekke vinduet med|Dette landet har de beste idrettslagene # Det felles samiske flagget ble vedtatt i 1986 og ser annerledes ut. Kunst kan være med på å bære fram en sak. # Hva står et flagg for?
345 # Ryggens teppe mot Mussolini ble vist i Paris i 1937, men én del var **gjemt mot veggen**. Hva forteller det? # At bilder kan virke så sterkt at noen vil skjule dem # At teppet var hengt opp av noen som ikke kunne lese|At den delen av teppet ikke var ferdig vevd ennå|At det var for lite lys i den ene enden av rommet # Teppet heter «Etiopia». Å skjule eller stoppe ytringer kalles sensur. # Hvorfor gjemmer noen et bilde?
345 # Mange tror «rosa for jenter og blått for gutter» alltid har vært regelen. Hva vet vi? # Regelen er ganske ny, og den har variert mye # Regelen er fra steinalderen|Regelen er bestemt av øynene våre|Regelen står i Norges grunnlov # For litt over hundre år siden var det ingen fast regel, og mange små barn gikk i hvite kjoler, også gutter. # Hvordan kan du finne ut hva barn hadde på seg i 1900?
345 # Du lager et bilde der en **mann syr og en kvinne sveiser**. En venn sier: «Så rart!» Hva har du oppnådd? # Vennen har oppdaget sin egen forventning # Bildet har mislykkes, for det skulle være vanlig|Vennen har bevist at det er feil å sy|Bildet har vist at ingen gjør slikt i virkeligheten # Spør videre: Hva er det som er rart? Da begynner samtalen. # Hvor kom «rart» fra: bildet eller hodet?
45 # Et kunstverk får mange sinte kommentarer. Betyr det at det er **dårlig**? # Nei, men det betyr heller ikke at det er godt # Ja, god kunst gjør alltid folk glade|Nei, for alle sinte kommentarer er et bevis på god kunst|Ja, for flertallet bestemmer hva som er kunst # Se på hva verket sier, hvordan det er gjort, og hvem det rammer. Sinne alene avgjør ingenting. # Kan både god og dårlig kunst gjøre folk sinte?
45 # En kunstner fra et rikt land lager bilder av fattige i et annet land. Hva bør vi spørre om? # Hvem som fikk være med og bestemme hvordan de ble vist # Hvor mye maling som ble brukt til hvert bilde|Om landet er vakkert på den tiden av året|Om bildene passer til fargen på sofaen vår # Den som lager bildet, har makt. Det handler om respekt og om hvem som får fortelle sin egen historie. # Hvem har makten når et bilde blir laget?
45 # Hvorfor velger noen å lage kunst **uten navn**, slik Banksy gjør? # Da ser vi på det som blir sagt, og ikke på hvem # Da slipper de å lære seg å tegne ordentlig|Da er det lov å male hvor som helst|Da blir maleriene umulige å selge til noen # Det beskytter også kunstneren. Å male på andres vegg uten lov er likevel ulovlig. # Hva ville vært annerledes hvis vi kjente personen?
`);
const ufP = lesP(`
123 # Stereotypier rammer både jenter og gutter # Stereotypier rammer bare jenter
123 # Normer kan forandre seg over tid # Normer er like overalt og til alle tider
123 # Humor kan være et virkemiddel i alvorlig kunst # Alvorlig kunst må være trist
12345 # Du kan si fra med et bilde uten ord # Et bilde må ha tekst for å si fra
2345 # Hvor kunsten er plassert, kan være en del av budskapet # Stedet betyr ingenting for et kunstverk
2345 # Ytringsfrihet gjelder også kunst # Kunst må godkjennes av staten før den vises
2345 # Du har ansvar når ekte personer er med i bildet ditt # I kunst kan du vise hvem du vil, slik du vil
345 # Kunst kan stille spørsmål uten å gi svar # Kunst må alltid gi oss svaret
345 # Å snu rollene kan få oss til å oppdage en norm # Å snu rollene gjør alltid et bilde bedre
`);
const ufBegr = begreper(`
norm # uskreven regel om hva som er vanlig # 12345
stereotypi # forenklet idé om at alle i en gruppe er like # 12345
kjønnsroller # det folk venter av noen fordi de er jente eller gutt # 12345
protest # å vise tydelig at du er uenig # 1234
provosere # å gjøre noe som får folk til å reagere # 2345
ironi # å si det motsatte av det du mener, så andre skjønner det # 345
sensur # når noen stopper det andre vil si eller vise # 345
ytringsfrihet # retten til å si og vise det du mener # 2345
readymade # en ferdig ting som kunstneren velger ut og kaller kunst # 345
performance # kunst der en handling er selve verket # 345
gatekunst # kunst på vegger og steder der folk går # 1234
parodi # å etterligne og overdrive for å få fram et poeng # 2345
`);
const ufTell = (n, r) => { const T = r.av([["bøker på biblioteket", "Hovedpersonen er", ["jente", "gutt", "dyr"]], ["leker i en katalog", "Leken er vist med", ["jente", "gutt", "ingen"]], ["statuer i byen", "Statuen viser", ["kvinne", "mann", "dyr eller annet"]], ["filmer på en liste", "Den som redder dagen, er", ["jente", "gutt", "begge sammen"]]]), s = r.av(n < 3 ? [20, 40] : [40, 50, 60, 80]), d = r.av({ 20: [[5, 11, 4], [4, 12, 4]], 40: [[10, 22, 8], [8, 26, 6], [12, 20, 8]], 50: [[10, 30, 10], [15, 25, 10], [5, 35, 10]], 60: [[15, 36, 9], [12, 39, 9]], 80: [[20, 44, 16], [16, 52, 12]] }[s]), v = r.hel(0, n < 3 ? 1 : 2), fig = F.infografikk({ slag: "soyler", data: T[2].map((x, i) => [stor1(x), d[i]]), tittel: `${T[1]} …` }), L = "Tallene er laget for oppgaven. Tell selv i en ekte katalog eller på biblioteket.";
  if (v === 0) return regnut(`En klasse har undersøkt **${s}** ${T[0]}: ${T[2].map((x, i) => `${x} ${d[i]}`).join(", ")}.\n\nHvor mange prosent er «${T[2][0]}»?`, d[0] / s * 100, "%", `Regn ut ${d[0]} : ${s}, og gang med 100.`, `${d[0]} : ${s} = ${tall(d[0] / s)}, altså **${tall(d[0] / s * 100)} %**. ${L}`, [[d[0], "Det er antallet, ikke prosenten."]], { fig });
  if (v === 1) return regnut(`En klasse har undersøkt **${s}** ${T[0]}: ${T[2].map((x, i) => `${x} ${d[i]}`).join(", ")}.\n\nHvor mange flere må det være av «${T[2][0]}» for at det skal bli **like mange** som av «${T[2][1]}»?`, d[1] - d[0], "", "Finn forskjellen på de to søylene.", `${d[1]} − ${d[0]} = **${d[1] - d[0]}**. ${L}`, [[d[1], "Se på hvor mange det alt er."]], { fig });
  return { type: "valg", sp: `En klasse har undersøkt **${s}** ${T[0]}. Hvilken plakattekst er **sann og sterk**?`, fig, svar: `«${d[0]} av ${s}. Hvem mangler her?»`, feil: [`«Slik er det helt sikkert over hele verden!»`, `«Det er akkurat like mange av hver»`, `«${d[0]} av ${s}, så alt er i orden»`], hint: "Teksten må stemme med det som er talt, og få leseren til å tenke.", losning: `Den bruker tallet riktig og stiller et spørsmål. De andre sier mer enn dere vet, eller svarer for leseren. ${L}` }; };
const ufRek = rekkene(`
2345 # Du skal lage et bilde som utfordrer en norm. Hva er en god rekkefølge? # Finn en norm du har lagt merke til|Se hvordan den vises i reklame og filmer|Bestem hva du vil at folk skal lure på|Velg grep og lag skisser|Test på noen som ikke vet hva du mener # Normen må være funnet før du kan snu den. # Finn, undersøk, bestem, skisser og test. Spør de som tester, hva de tror du vil si.
345 # Klassen vil henge opp kunst utenfor rådhuset for å si fra om noe. Hva er en god rekkefølge? # Bli enige om saken|Sjekk at det dere påstår, stemmer|Spør om lov til å bruke plassen|Lag og heng opp|Vær der og snakk med folk som stopper # Hva må være avklart før dere lager noe stort? # Saken, fakta, tillatelsen, arbeidet og samtalen.
12 # Dere skal snu rollene i et eventyr. Hva er en god rekkefølge? # Les eventyret|Skriv ned hvem som gjør hva|Bytt to av rollene|Tegn den nye utgaven # Hva må du vite før du kan bytte? # Først må du se hvordan rollene er fordelt.
`);
const ufLag = tegnsel([
  { g: "123", sp: "Tegn forsiden på en **eventyrbok** der rollene er snudd. Gi boka en tittel.", o: { format: "staaende", farger: ["svart", "rød", "blå", "gul"] }, sjekk: ["Det er lett å se hvilke roller som er byttet", "Ingen av figurene er dumme eller svake", "Tittelen er på forsiden"], hint: "Hvem pleier å redde, og hvem pleier å bli reddet?", los: "Vis den til en annen uten å forklare. Sier de «Å, men det er jo …», har du fått dem til å oppdage normen." },
  { g: "345", sp: "Tegn en **statue** av noen som sjelden får en. Hvem er det, hva gjør de, og hvor skal den stå?", o: { format: "staaende", farger: ["svart", "brun", "blå"] }, sjekk: ["Vi ser hva personen er viktig for", "Du har tenkt på hvor stor statuen er", "Du har tegnet litt av stedet rundt"], hint: "Se på statuene der du bor. Hvem er de av? Hvem mangler?", los: "Størrelse, sokkel og sted er virkemidler. En statue i øyehøyde sier noe annet enn en på høy sokkel." }
]);
sjuende({
  id: "kh7-utfordre", kap: "Kunst, tid og mennesker", navn: "Bilder som utfordrer", ikon: "❓", om: "Snu på det vante, og få folk til å tenke.",
  forklar: () => [
    { t: "Hatshepsut var kvinne og styrte Egypt for omtrent 3500 år siden. På statuene har hun faraoens hodeplagg. Bilder har alltid vært brukt til å si hvem som har makt.", f: VERK("hatshepsut", { maks: 210 }) },
    { t: "En **norm** er en uskreven regel. Vi legger ofte ikke merke til den før noen bryter den. Mange steder er skjørt et plagg for menn.", f: F.drakt("kilt", { b: 180 }) },
    { t: "Krohg malte folk i brødkø **tre meter** høyt. Så store bilder var vanligvis av konger og helter. Størrelsen sier at disse menneskene er viktige.", f: VERK("kampen", { maks: 250 }) },
    { t: "Kunstnere får oss til å stoppe med noe **uventet**: et materiale, et sted, en størrelse eller roller som er byttet om. Meret Oppenheim kledde en kopp i pels." },
    { t: "Undersøk før du påstår. **Tell**: Hvem er med i katalogen, på bokhylla eller på plassen i byen? Hvem mangler?", f: F.infografikk({ slag: "soyler", data: [["Kvinne", 4], ["Mann", 12], ["Dyr", 4]], tittel: "20 statuer (tenkt eksempel)" }) },
    { t: "Kunst kan være ubehagelig, og du har **ytringsfrihet**. Du har også ansvar: Gjør narr av ideen, ikke av mennesker. Spør alle som er med på et foto." },
    { t: "**Lag selv:** Velg en reklame eller et eventyr med faste roller. Lag en ny utgave med collage, tegning eller foto, der **ett** grep er snudd. Bruk to skoletimer. Du har lyktes når en som ser bildet, oppdager normen selv, og ingen blir gjort dumme." }
  ],
  oppgave: blanding(["GGggqqqqpbeeL", "GGgTqqqqpberL", "GgTtqqqqpoerL", "TtgGqqqqpoerL", "TtGgqqqqpoerL"], { T: ufTema.s, t: flett([ufTema], "v"), G: ufGrep.s, g: flett([ufGrep], "f"), q: spm(ufQ), p: sanne(ufP, "Tenk på eksempler du kjenner."), b: ufBegr.p, o: ufBegr.o, e: ufTell, r: ufRek, L: ufLag }),
  rask: raskAv(`
Uskreven regel # norm
Alle i en gruppe er like # stereotypi
Retten til å si fra # ytringsfrihet
Å stoppe ytringer # sensur
Etterligne og overdrive # parodi
En handling er verket # performance
Ferdig ting som kunst # readymade
Kunst på vegger ute # gatekunst
Si det motsatte # ironi
Vise at du er uenig # protest
Kvinnelig farao # Hatshepsut
Vevde mot krigen # Ryggen
Malte brødkøen # Krohg
`)
});
}
