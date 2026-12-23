/* Stjernereisen: naturfag, 5. trinn, del 2: planter, næringsnett, jorda og verdensrommet. Formatet står i OPPSKRIFT.md, og planen i plan/natur-5.js. */
{
/* ---------- Hjelpere (de samme står i alle natur-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅ][a-zæøå ]/.test(s) && !/^(Oslo|Tromsø|Merkur|Venus|Mars|Jupiter|Saturn|Uranus|Neptun|Norge|Tellus)(?![a-zæøå])/.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; if (!FIG[f]) throw new Error("Ukjent figur: " + f); return FIG[f](); };
// Merker figurer med tall fra oppdiktede forsøk, så ingen tror det er ekte målinger
const tenkt = (...l) => { for (const k of l) { const f = FIG[k]; FIG[k] = () => `<div style="width:100%">${f()}<div style="text-align:center;font-size:.8rem;opacity:.75;margin-top:2px">Tenkte tall, laget for øving</div></div>`; } };
const femte = o => ferdighet({ fag: "natur", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1, vis = t => t }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => String(x.t).replace(/^\w+=/, ""), bit = x => vis(x.t);
  return {
    s: (n, r) => { const l = av(n), br = r.bland([...new Set(l.map(x => x.k))]), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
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

/* ---------- Plantens deler og fotosyntesen ---------- */
const plD = delene("planten", `
blomst # blomsten # Her blir frøene laget. Farge og lukt lokker til seg insekter
stengel # stengelen # Holder planten oppe og har rør som frakter vann og sukker
blad # et blad # Fanger sollys og lager sukker
bladnerve # bladnerven # Rør som fører vann inn i bladet og sukker ut # 345
hovedrot # hovedrota # Holder planten fast i jorda og lagrer næring
rothar # rothårene # Bittesmå hår som suger opp vann og mineraler
`, { o: { alt: "En plante med røtter" }, om: "planten" });
const ftD = delene("fotosyntese", `
sol # sollyset # Gir energien som planten trenger for å lage mat
co2 # karbondioksidet # Gassen som går inn i bladet fra lufta
vann # vannet # Kommer opp fra jorda gjennom røttene og stengelen
oksygen # oksygenet # Gassen som går ut i lufta. Vi og dyrene puster den inn
sukker # sukkeret # Maten som planten lager og bruker til å vokse
`, { o: { formel: false, alt: "Fotosyntesen i en plante" }, om: "fotosyntesen", jobb: "Hva er dette?", hva: "Hva viser pila eller delen med spørsmålstegnet?", stem: "Hva stemmer om det som er merket med spørsmålstegnet?", trykk: x => `Trykk på **${x}** i tegningen.`, hint: "Hva går inn i planten, og hva kommer ut?" });
FIG.pl_helmont = () => F.tabell([["", "Start", "Etter 5 år"], ["Treet", "2 kg", "76 kg"], ["Jorda", "90 kg", "bare 57 g mindre"]]);
FIG.pl_lys = () => F.soyler([["Mørkt", 0, "graa"], ["Svakt lys", 6, "gul"], ["Sterkt lys", 21, "oransje"]], { over: true, enhet: "bobler med oksygen på ett minutt" });
FIG.pl_farge = () => F.tabell([["Tid i farget vann", "Farge i stilken"], ["1 time", "4 cm opp"], ["2 timer", "8 cm opp"], ["3 timer", "12 cm opp"]]);
FIG.pl_vann = () => F.soyler([["Mange blader", 26, "gronn"], ["Få blader", 12, "gronn"], ["Ingen blader", 2, "graa"]], { over: true, enhet: "ml vann brukt på ett døgn" });
tenkt("pl_lys", "pl_farge", "pl_vann");
FIG.pl_foto = () => F.bilde("fotosyntese", { formel: false, alt: "Fotosyntesen i en plante" });
const plK = kurvene(["Går inn i planten", "Lages i planten"], `
0 # Vann fra jorda # Røttene suger det opp. # 1234
0 # Karbondioksid fra lufta # Gassen går inn gjennom små åpninger i bladene. # 12345
0 # Lys fra sola # Bladene fanger energien i lyset. # 1234
0 # Mineraler fra jorda # De er løst i vannet og følger med inn gjennom røttene. # 2345
1 # Sukker # Bladene lager sukker av vann og karbondioksid. # 12345
1 # Oksygen # Det blir til overs når planten lager sukker, og går ut i lufta. # 12345
1 # Stivelse i en potet # Planten lagrer sukkeret sitt som stivelse. # 345
1 # Celleveggene i en trestamme # Treet bygger dem av sukkeret det har laget. # 45
`, { sp: "Hva går inn i planten, og hva lager den selv?", en: t => `**${t}**\n\nGår det inn i planten, eller lages det der?`, alle: (navn, k) => k ? "Hva **lager** planten selv?" : "Hva tar planten **inn** utenfra?", hint: "Planten lager sukker og oksygen. Hva trenger den til det?" });
const PL = {
  f: (n, r) => { const [t, h, l] = r.av([["Planten lager [sukker|salt|jord] av vann og [karbondioksid|oksygen|sand]. Energien kommer fra [sola|jorda|røttene].", "Hva kommer inn gjennom bladene, og hva kommer fra sola?", "Vann og karbondioksid blir til sukker ved hjelp av sollys."], ["Røttene tar opp [vann og mineraler|sukker og lys], og bladene fanger [lys|jord].", "Hva finnes i jorda, og hva finnes over den?", "Røttene suger vann og mineraler, bladene fanger lys."], ["I fotosyntesen blir [oksygen|karbondioksid|støv] til overs. Det går ut gjennom [bladene|røttene|blomsten].", "Hvilken gass trenger vi for å puste?", "Oksygenet går ut gjennom de små åpningene i bladene."], ["Vannet går [opp|ned] gjennom stengelen. Sukkeret går fra [bladene|røttene] til resten av planten.", "Hvor er vannet, og hvor blir sukkeret laget?", "Vannet kommer fra røttene og går opp. Sukkeret blir laget i bladene."], ["Planten blir tyngre fordi den bygger seg av [vann og karbondioksid|jord og sand|bare sollys].", "Tenk på forsøket med piletreet.", "Nesten hele planten er bygd av vann og karbondioksid. Fra jorda kommer bare litt mineraler."], ["Uten [lys|blomster|insekter] kan ikke bladene lage sukker, og planten blir [gul og svak|grønn og sterk].", "Hva skjer med gress under et teppe?", "Uten lys stopper fotosyntesen. Da slutter planten også å lage det grønne stoffet."]]); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; },
  h: (n, r) => { const a = r.hel(3, 7), t = r.hel(2, 6), u = r.sjanse(.5); return u ? { type: "tall", sp: `En hvit blomst står i farget vann. Fargen stiger **${a} cm** i stilken hver time. Hvor høyt har den kommet etter **${t} timer**?`, svar: a * t, enhet: "cm", hint: "Fargen stiger like mye hver time.", losning: `${a} · ${t} = **${a * t} cm**. Fargen viser at vannet stiger i små rør i stilken.` } : { type: "tall", sp: `En hvit blomst står i farget vann. Fargen stiger **${a} cm** i stilken hver time. Hvor mange timer tar det før den når blomsten **${a * t} cm** oppe?`, svar: t, enhet: "timer", hint: `Hvor mange ganger går ${a} opp i ${a * t}?`, losning: `${a * t} : ${a} = **${t} timer**. Fargen viser at vannet stiger i små rør i stilken.` }; },
  v: (n, r) => { const s = r.hel(2, 9) * 10, i = r.hel(3, 9) * 10 + s; return { type: "tall", sp: `En potteplante får **${i} ml** vann. Etterpå har **${s} ml** rent ned i skåla under. Resten ble tatt opp av planten eller ble igjen i jorda. Hvor mye er det?`, svar: i - s, enhet: "ml", hint: "Trekk vannet i skåla fra det du ga.", losning: `${i} − ${s} = **${i - s} ml**.` }; },
  r: rekkene(`
123 # Følg vannet gjennom planten. # Jorda|Rothårene|Stengelen|Bladnerven|Lufta # Hvor kommer vannet inn, og hvor slipper det ut? # Rothårene suger vannet opp, stengelen frakter det til bladene, og noe fordamper ut i lufta.
345 # Følg energien fra sola til en potetball. # Sola lyser|Bladet fanger lyset|Bladet lager sukker|Sukkeret fraktes nedover i planten|Poteten lagrer stivelse|Du spiser poteten # Hvor blir sukkeret laget? # Bladene lager sukkeret over jorda, og planten sender det ned og lagrer det i poteten.
2345 # Sorter det som skjer når en hvit blomst blir blå av blått vann. # Blomsten settes i blått vann|Stilken suger opp vann|Det blå når kronbladene|Vannet fordamper, og fargen blir igjen # Hvor er fargen først? # Vannet stiger i stilken og fordamper fra kronbladene. Fargestoffet blir igjen der.
`)
};
const plQ = lesQ(`
12 # Hvor får planter maten sin fra? # De lager den selv i bladene # De spiser jord med røttene ~ Røttene tar opp vann og mineraler. Maten, sukkeret, lager planten selv.|De suger den ut av regnet|De får den av insektene # Bladene lager sukker av vann, karbondioksid og sollys. Det heter fotosyntese. # Hva gjør de grønne delene?
12 # Hva er jobben til røttene? # Holde planten fast og ta opp vann # Fange sollys og lage sukker ~ Det gjør bladene.|Lokke til seg humler og bier ~ Det gjør blomsten.|Slippe ut oksygen i lufta ~ Det gjør bladene. # Rothårene suger opp vann og mineraler, og hele rota holder planten på plass når det blåser. # Hvor er røttene?
12 # Hva heter det når planter lager sukker av vann og karbondioksid? # Fotosyntese # Fordøyelse ~ Det er når vi bryter ned mat.|Fordamping ~ Det er når vann blir til gass.|Faseovergang # «Foto» betyr lys, og «syntese» betyr å sette sammen. Planten setter sammen mat ved hjelp av lys. # Ordet har med lys å gjøre.
12 # Hvilken gass gir plantene fra seg når de lager sukker? # Oksygen # Karbondioksid ~ Den tar de inn.|Vanndamp ~ Planter slipper ut vanndamp også, men det er ikke den som blir laget sammen med sukkeret.|Helium # Oksygenet i lufta kommer fra planter og alger. # Hva må vi puste inn for å leve?
23 # Van Helmont plantet et lite tre i 90 kg jord for 400 år siden. Han ga det bare vann. Hva viser tabellen? # Treet vokste nesten uten å bruke jord # Treet spiste opp 74 kg av jorda ~ Jorda ble bare 57 gram lettere.|Treet ble laget av sollys som ble til tre ~ Lys gir energi, men veier ingenting.|Treet vokste ikke fordi det bare fikk vann # Treet ble omtrent 74 kg tyngre, men jorda ble bare 57 gram lettere. Planter spiser altså ikke jord. # Hvor mye lettere ble jorda? # pl_helmont
23 # Hvorfor er blader ofte flate og brede? # Da fanger de mest mulig lys # Da faller de saktere om høsten|Da kan insektene sitte bedre|Da blir de lettere å tegne # En stor flate fanger mye lys, og det grønne stoffet inni får energi til å lage sukker. # Hva trenger bladet for å gjøre jobben sin?
23 # Du legger en planke på plenen. Etter to uker er gresset under gult. Hvorfor? # Uten lys lager det ikke grønt stoff # Planken har malt gresset gult|Gresset har fått for mye vann|Gresset er blitt modent, som en banan # Det grønne stoffet heter klorofyll. Uten lys lager planten det ikke, og den får heller ikke laget mat. # Hva har gresset manglet?
23 # Hva bruker planten sukkeret til? # Energi og byggestoff når den vokser # Bare til å lage søte bær ~ Noe går dit, men det meste brukes til å leve og vokse.|Til å lokke regnet til seg|Ingenting, det er avfall ~ Det er oksygenet som er til overs. # Sukkeret er plantens mat. Den bygger røtter, stengler og blader av det. # Hva bruker du mat til?
34 # Hva viser søylene om vannplanten? # Mer lys ga raskere fotosyntese # Mer lys ga saktere fotosyntese|Lyset hadde ingenting å si for planten|Planten lagde mest oksygen i mørket ~ I mørket kom det ingen bobler. # Boblene er oksygen fra fotosyntesen. Flere bobler betyr at planten lager mer sukker. # Hva er det boblene viser? # pl_lys
34 # Tre like greiner står i vann. Hva forteller søylene? # Det meste av vannet går ut gjennom bladene # Det meste av vannet blir igjen i stilken ~ Da ville greina uten blader ha brukt like mye.|Greiner uten blader drikker mest|Alle greinene brukte like mye vann # Greina med mange blader brukte 26 ml, og den uten blader bare 2 ml. Vannet fordamper fra bladene, og da suges nytt vann opp. # Hva er forskjellig på greinene? # pl_vann
34 # Hvorfor er det kjøligere i skogen enn på parkeringsplassen på en varm dag? # Bladene gir skygge, og vann fordamper fra dem # Trærne puster ut kald luft fra røttene|Trærne spiser opp varmen|Bladene er laget av is om natta # Vann trenger varme for å fordampe. Den varmen tas fra bladene og lufta rundt. # Tenk på hvordan du blir kald når du er våt.
34 # Tenk deg at alle bladene på et tre blir spist av larver om våren. Hva er det verste for treet? # Det får ikke laget mat # Det får ikke tatt opp mineraler ~ Det gjør røttene.|Det faller fordi det er for lett|Det får ikke oksygen fra jorda # Uten blader stopper fotosyntesen. Treet må bruke av lageret sitt og lage nye blader. # Hva er jobben til bladene?
45 # Hvor kommer det meste av stoffet i en tung trestamme fra? # Lufta og vannet # Jorda ~ Jorda gir bare litt mineraler. Husk piletreet.|Sollyset ~ Lyset gir energi, men ikke noe stoff.|Steiner som røttene løser opp # Treet bygger seg av karbondioksid fra lufta og vann fra jorda. Det høres rart ut, men ved er for det meste laget av luft og vann! # Hva setter planten sammen i fotosyntesen?
45 # Hvor høyt har fargen kommet etter **4 timer** hvis det fortsetter likt? # 16 cm # 12 cm ~ Så høyt var det etter 3 timer.|20 cm|24 cm # Fargen stiger 4 cm hver time. 12 + 4 = 16. # Hvor mye øker det for hver time? # pl_farge
45 # En kaktus har pigger i stedet for flate blader og en tykk, grønn stengel. Hvor skjer fotosyntesen? # I den grønne stengelen # I piggene ~ De er tørre og ikke grønne.|I røttene ~ Der er det mørkt.|Kaktuser har ikke fotosyntese ~ Alle grønne planter har det. # Fotosyntesen skjer der det er grønt stoff og lys. Piggene hindrer at planten mister vann og blir spist. # Hvilken del er grønn?
5 # En elev setter en plante i et tett glass med lokk i sola og en lik plante uten lokk. Han vil vise at planter trenger luft. Hva må være likt? # Lyset, vannet og typen plante # Lokket ~ Det er det han undersøker, så det skal være forskjellig.|Lyset og lokket|Bare vannet, for resten spiller ingen rolle # Bare lufta skal være forskjellig. Alt annet må være likt, ellers er ikke forsøket rettferdig. # Hva undersøker han? Det er det eneste som skal være forskjellig.
5 # En elev påstår: «Planter tar inn karbondioksid og slipper ut oksygen hele døgnet, også om natta.» Hva er feil? # Fotosyntesen trenger lys # Planter tar aldri inn karbondioksid|Planter slipper aldri ut oksygen|Om natta sover plantene og lever ikke # Om natta er det ikke lys, og fotosyntesen stopper. Planten lever videre og bruker litt oksygen selv, slik vi gjør. # Hva mangler om natta?
5 # Hva ville skje med oss hvis alle planter og alger forsvant? # Vi ville miste både mat og nytt oksygen # Vi ville få mer oksygen å puste i ~ Det er planter og alger som lager oksygenet.|Vi måtte bare spise mer kjøtt ~ Dyrene vi spiser, lever av planter.|Vi ville nesten ikke merke noe # All mat starter med planter eller alger, også kjøtt og fisk. Og de fyller på oksygenet i lufta. # Hva gir plantene oss?
`), plP = lesP(`
12 # Bladene lager mat til planten # Røttene spiser jord
12 # Røttene suger opp vann # Bladene suger opp vann fra jorda
123 # Planter trenger lys for å lage sukker # Planter trenger mørke for å lage sukker
123 # Planter gir fra seg oksygen når de lager sukker # Planter gir fra seg sand når de lager sukker
234 # Planter tar karbondioksid fra lufta # Planter tar karbondioksid fra solstrålene
234 # Stengelen har rør som frakter vann opp # Stengelen er massiv, så vannet går utenpå
345 # Det grønne stoffet fanger lyset # Det grønne stoffet er bare til pynt
345 # Mineraler fra jorda er ikke mat, men planten trenger litt av dem # Mineraler fra jorda er all maten planten får
45 # Et tre er for det meste bygd av vann og karbondioksid # Et tre er for det meste bygd av jord
45 # Vann fordamper fra bladene # Vann fordamper bare fra røttene
`);
femte({
  id: "nf5-planter", kap: "Livet i naturen", navn: "Planter og fotosyntese", ikon: "🌿", om: "Plantens deler, og hvordan den lager sin egen mat.",
  forklar: () => [
    { t: "For 400 år siden plantet en forsker et lite piletre i en stor potte og ga det bare vann. Etter fem år var treet omtrent **74 kg tyngre**. Men jorda? Den var bare **57 gram** lettere. Hvor kom treet fra?", f: FIG.pl_helmont() },
    { t: "Mange tror at planter spiser jord. Det gjør de **ikke**. For å forstå hva de gjør, må vi kjenne delene. Trykk på dem, og les hva hver av dem har som jobb.", f: F.bilde("planten", { utforsk: true }) },
    { t: "**Rothårene** suger opp vann. Vannet går gjennom rør i **stengelen**, helt ut i **bladnervene**. Setter du en hvit blomst i farget vann, kan du se det: Fargen klatrer opp!", f: F.bilde("planten", { navn: ["rothar", "stengel", "bladnerve"], lys: ["rothar", "siderot", "hovedrot", "stengel", "blad", "bladnerve"] }) },
    { t: "I bladene skjer det store. Planten tar **karbondioksid** fra lufta og **vann** fra jorda. Med energi fra **sollyset** setter den dem sammen til **sukker**. Det heter **fotosyntese**.", f: F.bilde("fotosyntese", { formel: false, navn: ["sol", "co2", "vann"] }) },
    { t: "Sukkeret er plantens mat. Den bruker det til å leve og til å bygge seg større. **Oksygen** blir til overs og går ut i lufta. Det puster vi inn!", f: F.bilde("fotosyntese", { formel: false, navn: ["sukker", "oksygen"] }) },
    { t: "Nå vet vi hvor piletreet kom fra: fra **lufta og vannet**. Jorda ga bare litt **mineraler**. De er ikke mat, men planten trenger dem for å være frisk, omtrent som vi trenger vitaminer." },
    { t: "Uten lys stopper fotosyntesen. En vannplante viser det: I sterkt lys bobler det av oksygen. I mørket kommer det ingen bobler.", f: FIG.pl_lys() },
    { t: "Husk: **Vann + karbondioksid + sollys gir sukker + oksygen.** Røttene henter vann, stengelen frakter, og de grønne bladene lager maten." }
  ],
  oppgave: blanding(["aabcqqqkt", "abBcCqqkft", "aCjJqqqfkrtA", "qqqqJChrfkKt", "qqqqqhrfkKtj"], { a: plD.t, A: plD.g, b: plD.s, B: plD.j, j: plD.j, c: ftD.t, C: ftD.g, J: ftD.s, k: plK.s, K: plK.f, f: PL.f, h: PL.h, r: PL.r, q: spm(plQ, "Hva gjør røttene, stengelen og bladene?"), t: sanne(plP, "Tenk på piletreet i potta.") }),
  rask: raskAv(`
Suger opp vann # røtter
Fanger sollys # blad
Holder planten oppe # stengel
Her lages frøene # blomst
Plantens mat # sukker
Gass vi puster inn # oksygen
Gass planten tar inn # karbondioksid
Gir energi til bladene # sollys
Grønt stoff i blader # klorofyll
`)
});

/* ---------- Blomster, frø og plantegrupper ---------- */
const blD = delene("blomst", `
kronblad # et kronblad # Har ofte sterke farger som lokker til seg insekter
begerblad # et begerblad # Grønt blad som beskyttet knoppen
stovknapp # en støvknapp # Her lages pollenet
arr # arret # Klebrig topp der pollenet setter seg fast
griffel # griffelen # Stilken mellom arret og fruktknuten # 2345
fruktknute # fruktknuten # Her ligger frøemnene. Den kan bli til en frukt
nektar # nektaren # Søt saft som er lønna til insektene
`, { o: { alt: "En blomst som er skåret opp" }, om: "blomsten" });
const sprD = delene("frospredning", `
vind # med vinden # Frøene er lette og har fallskjerm eller vinge
dyr # i magen på dyr # Fuglen spiser bæret, og frøene kommer ut et annet sted
pels # i pelsen på dyr # Frøene har små kroker som fester seg
sprett # med sprett # Kapselen sprekker og slynger frøene ut
`, { o: { alt: "Fire måter å spre frø på" }, om: "tegningen", jobb: "Hvilket bilde viser dette?", hva: "Hvordan spres frøene i bildet med spørsmålstegnet?", stem: "Hva stemmer om bildet med spørsmålstegnet?", trykk: x => `Trykk på bildet der frøene spres **${x}**.`, hint: "Se på formen til frøet. Er det lett, klebrig, søtt eller spent som en fjær?" });
const PLANT = R(`
bjornemose # Bjørnemose # 0 # Moser har verken blomster eller ekte røtter. De sprer seg med sporer.
torvmose # Torvmose # 0 # Den suger opp vann som en svamp og sprer seg med sporer.
bregne # Bregne # 1 # Bregner har røtter og store blader, men sprer seg med sporer på undersiden av bladene.
gran # Gran # 2 # Frøene sitter i kongler, og bladene er nåler.
furu # Furu # 2 # Frøene sitter i kongler, og bladene er lange nåler.
einer # Einer # 2 # Den har nåler, og «bærene» er egentlig myke kongler.
bjork # Bjørk # 3 # Også bjørka har blomster. De henger som rakler om våren.
rogn # Rogn # 3 # Den får hvite blomster som blir til røde bær.
lovetann # Løvetann # 3 # Den har blomster, og frøene flyr med fallskjerm.
blaklokke # Blåklokke # 3 # Den har blomster og lager frø.
klover # Rødkløver # 3 # Den har blomster og lager frø.
blabaer # Blåbær # 3 # Blomsten blir til et bær med frø i.
gress # Gress # 3 # Også gress har blomster, men de er små og uten sterke farger.
prestekrage # Prestekrage # 3 # Den har blomster og lager frø.
hvitveis # Hvitveis # 3 # Den har blomster og lager frø.
`).map(([id, navn, g, h]) => ({ id, navn, g: +g, h })), PGR = ["Moser", "Bregner", "Bartrær", "Blomsterplanter"], plf = (x, b = 78) => ({ f: F.plante(x.id, { b, alt: x.navn }), t: x.navn });
FIG.bl_ett = () => F.tabell([["Eple i hagen", "Antall epler"], ["Humler kom til blomstene", "42"], ["Tett nett over blomstene", "3"]]);
FIG.bl_fro = () => F.soyler([["Vått og varmt", 9, "gronn"], ["Vått og kaldt", 2, "bla"], ["Tørt og varmt", 0, "gul"], ["Vått, varmt og mørkt", 9, "graa"]], { over: true, enhet: "frø som spirte, av 10" });
tenkt("bl_ett", "bl_fro");
FIG.bl_nokkel = () => F.tabell([["Plante", "Røtter", "Frø", "Blomst"], ["A", "nei", "nei", "nei"], ["B", "ja", "nei", "nei"], ["C", "ja", "ja, i kongle", "nei"], ["D", "ja", "ja", "ja"]]);
const blK = kurvene(["Vinden sprer frøet", "Dyr sprer frøet"], `
0 # Løvetannfrø med fallskjerm # Det er lett og svever langt.
0 # Lønnefrø med vinge # Vingen får frøet til å snurre og falle sakte.
0 # Bittesmå bjørkefrø med tynne kanter # De er så lette at vinden tar dem.
0 # Geitramsfrø med lange, hvite hår # Hårene fanger vinden. # 2345
1 # Røde rognebær # Fugler spiser bærene, og frøene kommer ut igjen.
1 # Eikenøtter som nøtteskrika eller ekornet gjemmer # Noen nøtter blir glemt og kan spire. # 2345
1 # Borrer med små kroker # De setter seg fast i pels og klær.
1 # Modne blåbær # Reven, bjørnen og fuglene bæsjer ut frøene et annet sted. # 345
1 # Saftige markjordbær # De frister dyr til å spise dem, med frøene på.
`, { sp: "Hvem sprer frøene?", en: t => `**${t}**\n\nHvem sprer frøet?`, alle: (navn, k) => k ? "Hvilke frø blir spredt av **dyr**?" : "Hvilke frø blir spredt av **vinden**?", hint: "Er frøet lett og luftig, eller er det gjemt i noe godt eller klebrig?" });
const BL = {
  g: (n, r) => { const x = r.av(PLANT.filter(p => n > 1 || p.g !== 1)); return { type: "valg", sp: `**${x.navn}**\n\nHvilken gruppe hører planten til?`, fig: F.plante(x.id, { b: 150, alt: x.navn }), valg: PGR, svar: PGR[x.g], hint: "Har den blomster? Har den kongler? Har den verken frø eller blomster?", losning: `${x.navn}: ${x.h}` }; },
  s: (n, r) => { const br = n < 3 ? r.trekk([0, 2, 3], 2) : r.trekk([0, 1, 2, 3], 3), l = br.flatMap(b => r.trekk(PLANT.filter(p => p.g === b), b === 1 ? 1 : 2)), ut = l.length < 4 ? [...l, ...r.trekk(PLANT.filter(p => br.includes(p.g) && !l.includes(p)), 1)] : l; return { type: "sorter", sp: "Hvilken gruppe hører plantene til?", kurver: br.map(b => PGR[b]), ting: r.bland(ut).map(x => [plf(x), br.indexOf(x.g)]), hint: "Moser og bregner har ikke frø. Bartrær har frø i kongler. Blomsterplanter har blomster.", losning: ut.map(x => `**${x.navn}:** ${x.h}`).join("\n") }; },
  f: (n, r) => { const b = r.av([0, 2, 3, 3]), ja = r.trekk(PLANT.filter(p => p.g === b), b === 3 ? 3 : 2), nei = r.trekk(PLANT.filter(p => p.g !== b), n < 3 ? 2 : 3); return { type: "flervalg", sp: b === 3 ? "Trykk på alle som har **blomster**." : b === 2 ? "Trykk på alle som har frøene i **kongler**." : "Trykk på alle som er **moser**.", riktige: ja.map(x => plf(x)), feil: nei.map(x => plf(x)), hint: b === 3 ? "Noen blomster er små og lette å overse, særlig på trær." : "Se på bladene: Er det nåler, eller er planten liten og myk?", losning: [...ja, ...nei].map(x => `**${x.navn}:** ${x.h}`).join("\n") }; },
  r: rekkene(`
123 # Sorter fra blomst til ny plante. # Blomsten åpner seg|En humle kommer med pollen|Frøet blir til i fruktknuten|Frøet blir spredt|Frøet spirer i jorda # Hva må skje før det kan bli et frø? # Først blir blomsten pollinert, så blir det frø. Frøet spres og spirer til en ny plante.
234 # Sorter det som skjer når en bønne spirer. # Bønna suger opp vann|Rota vokser ut og ned|Stengelen skyver seg opp|De grønne bladene åpner seg|Planten lager sin egen mat # Hva må planten feste seg med først? # Rota kommer først. Da får planten feste og vann. Så strekker den seg mot lyset.
345 # Følg pollenet fra blomst til frø. # Pollen lages i støvknappen|Pollen fester seg i pelsen på humla|Humla flyr til en ny blomst|Pollen lander på arret|Pollenet vokser et rør ned til frøemnet|Det blir et frø # Hvor blir pollenet laget? # Å føre pollenet til arret heter pollinering. Når det når frøemnet og smelter sammen med eggcellen, skjer befruktningen.
45 # Et kirsebær: Sorter det som skjer. # Kirsebærblomsten åpner seg|Blomsten blir pollinert|Kronbladene faller av|Fruktknuten sveller|Kirsebæret er modent med en stein inni # Kirsebæret kommer etter blomsten. Hva må skje først? # Uten pollinering blir det ikke noe kirsebær. Når frøet er på vei, trenger ikke blomsten kronbladene lenger. Frøet ligger inni steinen.
`)
};
const poD = trykkene("pollinering", `
234 # Hvor **lages** pollenet? Trykk på stedet. # stovknapp # Det er øverst på en tynn tråd i den første blomsten. # Pollenet lages i støvknappen.
234 # Hvor må pollenet **lande** for at blomsten skal bli pollinert? Trykk på stedet. # arr # Stedet er klebrig og sitter øverst i midten av blomsten. # Pollenet må lande på arret. Det er klebrig, så pollenet setter seg fast.
345 # Hvor er **frøemnet**, som kan bli til et frø? Trykk på det. # froemne # Det ligger godt beskyttet nederst i blomsten. # Frøemnet ligger inne i fruktknuten. Når det blir befruktet, vokser det til et frø.
2345 # Hva får bia som **lønn** for jobben? Trykk på det. # nektar # Det er søtt, og det ligger innerst i blomsten. # Bia får nektar. Det lager den honning av.
45 # Pollenet er på arret, men frøemnet er langt nede. Trykk på det som fører hanncellene ned dit. # pollenror # Pollenkornet vokser noe som ligner et langt, tynt sugerør. # Pollenslangen vokser ned gjennom griffelen til frøemnet.
`, { alt: "En bie på vei mellom to blomster" }, ["bie", "stovknapp", "arr", "pollenror", "froemne", "nektar"]);
const blQ = lesQ(`
12 # Hvorfor har mange blomster sterke farger og god lukt? # For å lokke til seg insekter # For å skremme bort insekter ~ Det er motsatt. Blomsten trenger besøk.|For at vi mennesker skal plukke dem|For å fange mer sollys ~ Det er de grønne bladene som fanger lyset. # Insektene kommer for å få nektar og pollen. Samtidig flytter de pollen fra blomst til blomst. # Hvem besøker blomstene?
12 # Hva er **pollinering**? # Pollen kommer fra støvbærer til arr # Frøene faller ned på jorda ~ Det er frøspredning.|Blomsten åpner seg om morgenen|Rota suger opp vann # Når pollenet lander på arret i en blomst av samme art, er blomsten pollinert. # Ordet ligner på pollen.
12 # Hva kan et frø bli til? # En ny plante # Et insekt|En stein|Et blad på den gamle planten # Inni frøet ligger en liten plante med matpakke. # Hva skjer når du sår karse?
12 # Hva må et frø ha for å spire? # Vann, luft og passe varme # Lys, gjødsel og jord ~ De fleste frø spirer fint i mørket og uten jord. Matpakken ligger inni frøet.|Bare lys|Snø og vind # Frøet har mat med seg. Det trenger vann for å våkne, luft og en passe temperatur. # Kan du få karse til å spire på våt bomull?
23 # Hvorfor er det lurt for planten at frøene havner langt unna? # Da slipper de å slåss om lys og vann # Da slipper planten å se dem|Da blir frøene finere på farge|Da kan ingen dyr finne dem # Under en stor plante er det skygge, og røttene tar vannet. Langt unna er sjansen bedre. # Hva mangler det i skyggen under et stort tre?
23 # Har gress blomster? # Ja, små blomster uten sterke farger # Nei, bare planter med farger har blomster ~ Farger er for insekter. Gresset bruker vinden og trenger dem ikke.|Nei, gress sprer seg med sporer ~ Det gjør moser og bregner.|Ja, men bare når det vokser i vann # Vinden fører pollenet til gresset. Derfor trenger det ikke å lokke på insekter. Mange får allergi av det. # Hvor kommer gresspollen fra?
23 # Hva er spesielt med **moser**? # De har ikke blomster og frø # De har store røde blomster|De vokser bare inne i hus|De har frøene i kongler ~ Det har bartrærne. # Moser sprer seg med sporer, små støvkorn som er mye enklere enn frø. De har heller ikke ekte røtter. # Har du sett blomster på mose?
23 # Hvordan er et **frø** forskjellig fra en **spore**? # Frøet har mat med seg # Sporen er alltid større enn frøet ~ Sporer er bittesmå, som støv.|Frøet kan ikke spire|Sporen kommer fra en blomst ~ Blomster lager frø. # Et frø inneholder en liten plante og næring. En spore er bare én celle uten matpakke. # Hvem har matpakke?
34 # Hva forteller tabellen om epletreet? # Humlene er viktige for at det blir epler # Nettet gjorde at det ble flere epler|Humlene spiser opp eplene ~ Det ble flest epler der humlene kom til.|Epler vokser like godt uten besøk # Uten humler ble nesten ingen blomster pollinert, og da ble det få epler. # Hva hindret nettet? # bl_ett
34 # Hva viser forsøket om frø som spirer? # De trenger vann og varme, men ikke lys # De trenger lys, men ikke vann ~ De tørre frøene spirte ikke.|De spirer best når det er tørt|De spirer like godt i kulde som i varme # I mørket spirte det like mange, 9 av 10. Uten vann spirte ingen, og i kulde bare 2. # Sammenlign søylene to og to. # bl_fro
34 # Hvilken plante i tabellen er et **bartre**? # C # A ~ Uten røtter, frø og blomst er det en mose.|B ~ Røtter, men ikke frø, passer på en bregne.|D ~ Blomster har blomsterplantene. # Bartrær har frøene i kongler og ingen blomster. # Hvor har grana frøene sine? # bl_nokkel
34 # Hvilken plante i tabellen er en **bregne**? # B # A ~ Den mangler røtter. Det er en mose.|C ~ Kongler har bartrærne.|D ~ Blomster har blomsterplantene. # Bregner har røtter og rør inni, men verken frø eller blomster. De har sporer. # Bregner har røtter, men ingen frø. # bl_nokkel
45 # Bier og humler blir borte fra et område. Hva skjer trolig først med plantene der? # Det blir færre bær og frukter # Alle plantene dør med en gang ~ Mange planter lever videre, og noen bruker vinden.|Røttene slutter å ta opp vann|Bladene blir blå # Uten pollinering blir det ikke frø, bær og frukt hos planter som trenger insekter. # Hva hjelper biene plantene med?
45 # Et frø er lett og har lange, hvite hår. Hvordan blir det trolig spredt? # Med vinden # Av fugler som spiser det ~ Da ville det ha vært gjemt i noe saftig.|I pelsen på dyr ~ Da ville det ha hatt kroker.|Med sprett fra en kapsel # Hårene virker som en fallskjerm og holder frøet svevende. Formen forteller hvordan det reiser. # Hva ligner det på?
45 # Hvorfor lager planter søte, røde bær når de vil spre frøene sine? # Dyr spiser bærene og tar frøene med seg # Bærene flyr godt i vinden|Rødt holder insektene unna|Dyr får vondt og lar frøene ligge # Frøene tåler turen gjennom magen og havner et nytt sted, med litt gjødsel på kjøpet. # Hva skjer med frøene når trosten spiser rognebær?
5 # En gartner dyrker jordbær inne i et drivhus uten insekter. Blomstene er fine, men det blir få bær. Hva bør han prøve? # Flytte pollen med en pensel eller sette inn humler # Vanne blomstene oftere ~ Plantene er friske. Det er noe annet som mangler.|Plukke av alle blomstene|Male blomstene i en sterkere farge ~ Det er ingen insekter der å lokke på. # Blomstene blir ikke pollinert. Mange gartnere bruker nettopp humler i drivhusene. # Hvilken jobb er det ingen som gjør?
5 # Du finner en grønn plante uten blomster i skogen. Den har røtter, og under bladene er det brune prikker med støv. Hva er det? # En bregne med sporer # En mose med frø ~ Moser har ikke røtter, og de har ikke frø.|Et bartre med pollen ~ Det ville hatt nåler og kongler.|En syk blomsterplante ~ Prikkene er helt vanlige. # De brune prikkene er fulle av sporer. Røtter og sporer passer på bregner. # Støvet er ikke pollen. Hva kan det være?
`), blP = lesP(`
12 # Pollen lages i støvknappene # Pollen lages i røttene
12 # Humler får nektar når de besøker blomster # Humler får frø når de besøker blomster
123 # Et frø har mat med seg # Et frø må lage mat med en gang
123 # Løvetannfrø spres med vinden # Løvetannfrø spres i vannrør
234 # Bartrær har frøene i kongler # Bartrær har frøene i bær
234 # Moser og bregner sprer seg med sporer # Moser og bregner sprer seg med frø
345 # Pollinering og frøspredning er to ulike ting # Pollinering og frøspredning er det samme
345 # Også bjørk og gress har blomster # Trær og gress har aldri blomster
45 # Fruktknuten kan bli til en frukt # Kronbladene blir til en frukt
45 # Planter som bruker vinden, trenger ikke sterke farger # Planter som bruker vinden, har alltid de sterkeste fargene
`);
femte({
  id: "nf5-blomster", kap: "Livet i naturen", navn: "Blomster, frø og plantegrupper", ikon: "🌼", om: "Fra pollen til ny plante, og hvordan vi ordner plantene.",
  forklar: () => [
    { t: "En bie summer rundt i hagen. Den er ute etter søt nektar. Men uten å vite det gjør bia en viktig jobb for blomstene. Trykk på delene, og finn ut hvordan blomsten er bygd.", f: F.bilde("blomst", { utforsk: true }) },
    { t: "**Pollenet** lages i støvknappene. Det fester seg i pelsen på bia og blir med til neste blomst. Der setter det seg på det klebrige **arret**. Nå er blomsten **pollinert**.", f: F.bilde("pollinering", { navn: ["bie", "stovknapp", "arr"] }) },
    { t: "Fra pollenet vokser det et tynt rør, **pollenslangen**, ned til **frøemnet**. Når en celle fra pollenet smelter sammen med eggcellen der, begynner et **frø** å vokse. Fruktknuten rundt kan bli til en frukt, som et kirsebær.", f: F.bilde("pollinering", { navn: ["pollenror", "froemne"], lys: ["pollenror", "froemne", "arr"] }) },
    { t: "Et frø er en liten plante med matpakke. Det trenger **vann, luft og passe varme** for å spire. Lys og jord trenger det først når matpakken er tom.", f: F.bilde("fro", { navn: true }) },
    { t: "Frøene bør bort fra morplanten, for der er det skygge. Trykk på bildene, og se fire måter å reise på. Ikke bland med pollinering: Den kommer **før** det blir frø.", f: F.bilde("frospredning", { utforsk: true, navn: true }) },
    { t: "Ikke alle planter har blomster. **Moser** og **bregner** sprer seg med **sporer**, små støvkorn uten matpakke. **Bartrær** har frø i kongler. **Blomsterplanter** har frøene i en fruktknute.", f: kol(F.plante("bjornemose", { b: 80 }), F.plante("bregne", { b: 80 }), F.plante("gran", { b: 80 }), F.plante("blaklokke", { b: 80 })) },
    { t: "Gress og bjørk har også blomster! De bruker **vinden** til å flytte pollenet og trenger verken farger eller nektar. Derfor er de lette å overse.", f: kol(F.plante("gress", { b: 110 }), F.plante("bjork", { b: 110, del: "frukt" })) },
    { t: "Husk rekkefølgen: **blomst → pollinering → frø → spredning → spiring**. Og de fire gruppene: moser, bregner, bartrær og blomsterplanter." }
  ],
  oppgave: blanding(["aabgsqqqtkS", "aAbgsqqqtkrS", "AjpgsfqqqqtrkK", "ApsfqqqqtrjK", "qqqqqprfsAt"], { a: blD.t, A: blD.g, b: blD.s, j: blD.j, p: poD, S: sprD.t, K: sprD.j, k: blK.s, g: BL.g, s: BL.s, f: BL.f, r: BL.r, q: spm(blQ, "Tenk på veien fra blomst til ny plante."), t: sanne(blP, "Tenk på veien fra blomst til ny plante.") }),
  rask: raskAv(`
Søt saft i blomsten # nektar
Lages i støvknappen # pollen
Klebrig topp i blomsten # arr
Har frøene i kongler # bartre
Suger vann, uten røtter # mose
Sprer bregner # sporer
Liten plante og matpakke # frø
Frøet begynner å vokse # spire
Fargerikt blad # kronblad
`)
});

/* ---------- Næringskjeder og næringsnett ---------- */
const ARTN = { gress: ["gress", "gresset"], blabaer: ["blåbær", "blåbærene"], bjork: ["bjørk", "bjørka"], hare: ["hare", "haren"], mus: ["mus", "musa"], larve: ["larve", "larven"], rev: ["rev", "reven"], ugle: ["ugle", "ugla"], kjottmeis: ["kjøttmeis", "kjøttmeisen"], planteplankton: ["planteplankton", "planteplanktonet"], raudaate: ["dyreplankton", "dyreplanktonet"], sild: ["sild", "silda"], lodde: ["lodde", "lodda"], torsk: ["torsk", "torsken"], lunde: ["lunde", "lunden"], reinlav: ["reinlav", "reinlaven"], rein: ["rein", "reinen"], lemen: ["lemen", "lemenet"], rype: ["rype", "rypa"], jerv: ["jerv", "jerven"], fjellrev: ["fjellrev", "fjellreven"], kongeorn: ["kongeørn", "kongeørna"] };
const NETT = [
  { sted: "skogen", niv: [["gress", "blabaer", "bjork"], ["hare", "mus", "larve"], ["rev", "ugle", "kjottmeis"]], p: [["gress", "hare"], ["gress", "mus"], ["blabaer", "mus"], ["bjork", "larve"], ["hare", "rev"], ["mus", "rev"], ["mus", "ugle"], ["larve", "kjottmeis"]] },
  { sted: "havet", niv: [["planteplankton"], ["raudaate"], ["sild", "lodde"], ["torsk", "lunde"]], p: [["planteplankton", "raudaate"], ["raudaate", "sild"], ["raudaate", "lodde"], ["sild", "torsk"], ["lodde", "torsk"], ["lodde", "lunde"], ["sild", "lunde"]] },
  { sted: "fjellet", niv: [["reinlav", "gress", "bjork"], ["rein", "lemen", "rype"], ["jerv", "fjellrev", "kongeorn"]], p: [["reinlav", "rein"], ["gress", "rein"], ["gress", "lemen"], ["bjork", "rype"], ["rein", "jerv"], ["lemen", "fjellrev"], ["rype", "fjellrev"], ["rype", "kongeorn"]] }
];
const aN = x => ARTN[x][0], aB = x => ARTN[x][1], nettF = (N, o = {}) => F.naeringsnett(N.niv, N.p, { alt: "Næringsnett fra " + N.sted, ...o }), spist = (N, x) => N.p.filter(p => p[0] === x).map(p => p[1]), mat = (N, x) => N.p.filter(p => p[1] === x).map(p => p[0]);
const stiN = (N, r) => { const s = [r.av(N.niv[0])]; for (;;) { const v = spist(N, s[s.length - 1]); if (!v.length) return s; s.push(r.av(v)); } };
FIG.n_pil = () => F.naeringskjede(["gress", "hare", "rev"], {}); FIG.n_skog = () => nettF(NETT[0]); FIG.n_hav = () => nettF(NETT[1]); FIG.n_fjell = () => nettF(NETT[2]);
FIG.n_lemen = () => F.graf({ x: [0, 8], y: [0, 50], steg: 1, stegY: 10, xnavn: "år", ynavn: "", h: 260, linje: [[[1, 5], [2, 20], [3, 45], [4, 8], [5, 4], [6, 22], [7, 42]], [[1, 2], [2, 4], [3, 14], [4, 20], [5, 5], [6, 4], [7, 13]]].flatMap((l, j) => l.slice(1).map(([x, y], i) => ({ x1: l[i][0], y1: l[i][1], x2: x, y2: y, farge: j ? "oransje" : "bla", b: 3.5, stiplet: !!j }))), punkt: [{ x: 3, y: 45, navn: "lemen", farge: "bla" }, { x: 4, y: 20, navn: "fjellrev", farge: "oransje" }] });
FIG.n_bur = () => F.tabell([["Blader i", "Etter 1 måned", "Etter 6 måneder"], ["Fin netting", "95 % igjen", "70 % igjen"], ["Grov netting", "80 % igjen", "20 % igjen"]]);
tenkt("n_lemen", "n_bur");
const rolK = kurvene(["Produsent", "Planteeter", "Rovdyr", "Nedbryter"], `
0 # Gress # Det lager sin egen mat med sollys. # 1234
0 # Bjørk # Treet lager sin egen mat med sollys. # 1234
0 # Blåbærlyng # Lyngen lager sin egen mat med sollys. # 12345
0 # Planteplankton # Det er bittesmå alger i havet som lager mat av sollys. # 2345
0 # Tare # Tare lager mat av sollys, selv om den vokser i havet. # 345
1 # Hare # Haren spiser gress, kvister og bark. # 12345
1 # Elg # Elgen spiser kvister, blader og bærlyng. # 1234
1 # Sau # Sauen spiser gress. # 123
1 # Rein # Reinen spiser lav, gress og urter. # 2345
1 # Sommerfugllarve # Larven spiser blader. # 2345
2 # Gaupe # Gaupa jakter på rådyr, hare og sau. # 12345
2 # Kongeørn # Ørna jakter på hare og rype. # 1234
2 # Ugle # Ugla jakter på mus. # 123
2 # Edderkopp # Edderkoppen fanger fluer og andre insekter. # 2345
2 # Marihøne # Marihøna spiser bladlus i massevis. # 345
2 # Torsk # Torsken spiser fisk, reker og andre dyr. # 2345
3 # Sopp på en død stubbe # Soppen bryter ned dødt tre. # 12345
3 # Bakterier i jorda # De bryter ned rester av planter og dyr. # 12345
3 # Meitemark # Marken spiser dødt løv og lager jord av det. # 12345
3 # Skrukketroll # Det spiser råttent løv og tre. # 345
`, { sp: "Hvilken rolle har de i naturen?", en: t => `**${t}**\n\nHvilken rolle har den i naturen?`, alle: navn => ({ Produsent: "Hvem er **produsenter**?", Planteeter: "Hvem er **planteetere**?", Rovdyr: "Hvem er **rovdyr**?", Nedbryter: "Hvem er **nedbrytere**?" })[navn], hint: "Lager den maten selv, spiser den planter, spiser den dyr, eller lever den av noe dødt?", fler: 0 });
const nbD = delene("nedbrytere", `
sopp # soppen # Den lever av døde planter og har tråder i jorda
meitemark # meitemarken # Drar løv ned i jorda og spiser det
skrukketroll # skrukketrollet # Et krepsdyr på land som biter løvet i mindre biter
bakterier # bakteriene # De minste av alle. De tar det siste, så næringen blir fri
stokk # den døde stokken # Mat og bosted for sopp og insekter
mold # molda # Mørk jord full av næring fra gamle blader
`, { o: { alt: "Jorda i skogen, sett fra siden" }, om: "jorda", jobb: "Hva er dette?", hva: "Hva er merket med spørsmålstegnet?", stem: "Hva stemmer om det som er merket med spørsmålstegnet?" });
const NN = {
  // Hvem spiser hva i nettet?
  e: (n, r) => { const N = r.av(NETT), opp = r.sjanse(.5), alle = N.niv.flat(), x = r.av(alle.filter(a => (opp ? spist(N, a) : mat(N, a)).length)), ja = opp ? spist(N, x) : mat(N, x), nei = r.trekk(alle.filter(a => a !== x && !ja.includes(a)), n < 3 ? 3 : 4); return { type: "flervalg", sp: opp ? `Hvem spiser **${aN(x)}** i dette næringsnettet?` : `Hva spiser **${aB(x)}** i dette næringsnettet?`, fig: nettF(N), riktige: ja.map(a => stor1(aN(a))), feil: nei.map(a => stor1(aN(a))), hint: opp ? `Finn pilene som går **ut fra** ${aB(x)}.` : `Finn pilene som går **inn til** ${aB(x)}.`, losning: { t: opp ? `Pila går fra maten til den som spiser. Fra ${aB(x)} går det ${ja.length === 1 ? "én pil" : ja.length === 2 ? "to piler" : "tre piler"}: til ${og(ja.map(aB))}.` : `Pila går fra maten til den som spiser. Til ${aB(x)} kommer det ${ja.length === 1 ? "én pil" : "to piler"}: fra ${og(ja.map(aB))}.`, f: nettF(N, { lys: [x] }) } }; },
  // Sett kjeden i rekkefølge
  k: (n, r) => { const N = r.av(NETT), s = stiN(N, r); return { type: "rekke", sp: "Sett næringskjeden i riktig rekkefølge. Begynn med **produsenten**.", svar: s.map(a => stor1(aN(a))), hint: "Hvem lager maten sin selv? Hvem spiser den?", losning: { t: `${stor1(aB(s[0]))} lager mat av sollys. ` + s.slice(1).map((a, i) => `${stor1(aB(a))} spiser ${aN(s[i])}.`).join(" "), f: F.naeringskjede(s, {}) } }; },
  // En art blir borte: hvem mister all maten?
  b: (n, r) => { const N = r.av(NETT); let x, tap, noe; do { x = r.av(N.niv.slice(0, -1).flat()); tap = spist(N, x).filter(a => mat(N, a).length === 1); noe = spist(N, x).filter(a => mat(N, a).length > 1); } while (tap.length !== 1); const t = tap[0], feil = [...noe, ...r.bland(N.niv.slice(1).flat().filter(a => a !== x && a !== t && !noe.includes(a)))].slice(0, 3); return { type: "valg", sp: `Tenk deg at all **${aN(x)}** forsvinner fra ${N.sted}. Hvem mister **all** maten sin i dette nettet?`.replace("all **hare**", "hver eneste **hare**").replace(/all \*\*(mus|larve|rein|lemen|rype|bjørk)\*\*/, "hver eneste **$1**").replace("all **blåbær**", "alle **blåbær**").replace("all **gress**", "alt **gress**").replace(/all \*\*(planteplankton|dyreplankton)\*\*/, "alt **$1**"), fig: nettF(N), svar: stor1(aN(t)), feil: feil.map(a => stor1(aN(a))), hint: `Finn dem som spiser ${aN(x)}. Hvem av dem har ingen andre piler inn til seg?`, losning: { t: `${stor1(aB(t))} spiser bare ${aN(x)} i dette nettet. ` + (noe.length ? `${stor1(og(noe.map(aB)))} spiser også ${aN(x)}, men har annen mat: ${og([...new Set(noe.flatMap(a => mat(N, a)).filter(m => m !== x))].map(aN))}.` : "De andre får maten sin fra andre steder."), f: nettF(N, { fjern: [x] }) }, hvis: Object.fromEntries(feil.map(a => [stor1(aN(a)), noe.includes(a) ? `${stor1(aB(a))} spiser det, men har også annen mat.` : `${stor1(aB(a))} spiser ikke ${aN(x)} i dette nettet.`])) }; },
  // Hvilken kjede stemmer med nettet?
  h: (n, r) => { const N = r.av([NETT[0], NETT[2]]), s = stiN(N, r), t = l => l.map(aN).join(" → "), alle = N.niv, f = new Set(); f.add(t([...s].reverse())); while (f.size < 4) { const a = r.av(alle[0]), b = r.av(alle[1]), c = r.av(alle[2]); if (!(spist(N, a).includes(b) && spist(N, b).includes(c))) f.add(t([a, b, c])); } const l = [...f].slice(0, 3); return { type: "valg", sp: "Hvilken næringskjede passer med nettet?", fig: nettF(N), svar: stor1(t(s)), feil: l.map(stor1), hint: "Følg pilene nedenfra og opp, én om gangen.", losning: `${stor1(aB(s[1]))} spiser ${aN(s[0])}, og ${aB(s[2])} spiser ${aN(s[1])}. Pilene går fra maten til den som spiser.`, hvis: { [stor1(t([...s].reverse()))]: "Artene er riktige, men pilene peker feil vei. De skal gå fra maten til den som spiser." } }; },
  // Energien i leddene: omtrent en tidel går videre
  t: (n, r) => { const K = r.av([["gress", "hare", "rev"], ["bjork", "larve", "kjottmeis"], ["gress", "mus", "ugle"], ["gress", "lemen", "fjellrev"]]), a = r.av([1000, 2000, 3000, 5000, 6000, 8000, 10000, 20000]), topp = n > 3 && r.sjanse(.6); return { type: "tall", sp: `Omtrent en **tidel** av energien går videre fra ett ledd til det neste. Hvor mye når fram til **${aB(K[topp ? 2 : 1])}** når det er **${tall(a)}** energienheter i ${aB(K[0])}?`, fig: F.energipyramide(K, { tall: false, tap: false }), svar: topp ? a / 100 : a / 10, hint: topp ? "Ta en tidel to ganger." : "En tidel er det samme som å dele på 10.", losning: topp ? `${tall(a)} : 10 = ${tall(a / 10)} til ${aB(K[1])}.\n${tall(a / 10)} : 10 = **${tall(a / 100)}** til ${aB(K[2])}.\nResten har dyrene brukt til å leve og holde varmen.` : `${tall(a)} : 10 = **${tall(a / 10)}**. Resten har planten brukt selv, eller den ble ikke spist.` }; }
};
const nQ = lesQ(`
12 # Hva betyr pila fra hare til rev? # Haren blir spist av reven # Haren spiser reven ~ Da ville pila ha gått fra rev til hare.|Haren løper fra reven|Haren og reven er i slekt # Pila viser hvor maten og energien går: fra haren og inn i reven. # Hvem får energi av hvem? # n_pil
12 # Hva starter nesten alle næringskjeder med? # En plante eller alge # Et stort rovdyr ~ Rovdyret står ofte til slutt.|En sopp ~ Soppen er en nedbryter.|Vann og jord # Planter og alger lager mat av sollys. De heter produsenter, og alle andre lever av dem. # Hvem kan lage sin egen mat?
12 # Hva kaller vi de som lager sin egen mat? # Produsenter # Forbrukere ~ De må spise andre.|Nedbrytere ~ De lever av det som er dødt.|Rovdyr # Å produsere er å lage noe. Planter og alger produserer sukker av sollys. # Hva betyr det å produsere?
12 # Hva gjør **nedbryterne**? # Bryter ned døde planter og dyr # Bygger demninger i bekken|Spiser bare levende dyr ~ Det gjør rovdyr.|Lager mat av sollys ~ Det gjør produsentene. # Sopp, bakterier og smådyr gjør det døde om til næring i jorda. Den kan plantene bruke på nytt. # Hva skjer med løvet som faller om høsten?
23 # Hva er forskjellen på en næringskjede og et næringsnett? # Nettet viser mange kjeder som henger sammen # Nettet finnes bare i havet|Kjeden viser flere dyr enn nettet ~ Det er motsatt.|Nettet viser bare plantene # De fleste dyr spiser mer enn én ting. Derfor henger kjedene sammen i et nett. # Hvor mange ting spiser en rev?
23 # Hvor får reven energien sin fra, helt fra begynnelsen? # Fra sola # Fra vannet i bekken|Fra haren, og haren lager den selv ~ Haren får energien fra planter.|Fra kulden om vinteren # Sola gir energi til gresset, gresset til haren og haren til reven. # Følg kjeden bakover. # n_pil
23 # Hva ville skje med blader og døde dyr hvis det ikke fantes nedbrytere? # De ville hope seg opp # De ville bli til plast|De ville bli levende igjen|De ville forsvinne fortere ~ Det er nedbryterne som får dem til å forsvinne. # Næringen ville bli låst inne i det døde, og plantene ville til slutt mangle næring. # Hvem rydder i skogen?
34 # Hvor mange ulike ting spiser musa i dette nettet? # To # Én ~ Tell pilene som går inn til musa.|Tre ~ To av pilene går ut fra musa, ikke inn.|Fire # Det går piler inn til musa fra gress og blåbær. De to andre pilene viser hvem som spiser musa. # Tell bare pilene som peker **mot** musa. # n_skog
34 # Lodda blir nesten borte i et par år. Hva skjer trolig med lunden i dette nettet? # Den må spise mer sild # Den dør med en gang ~ Den har også annen mat.|Den begynner å spise planteplankton ~ Lunden spiser fisk.|Den får mer mat enn før # Lunden spiser både lodde og sild. Når den ene blir borte, må den leve mer av den andre. # Har lunden mer enn én slags mat? # n_hav
34 # Hvorfor finnes det flere harer enn gauper? # Det går mindre energi videre for hvert ledd # Harer er flinkere til å gjemme seg|Gauper liker ikke skog|Gauper spiser planter når de er sultne ~ Gaupa er et rovdyr. # Én gaupe trenger svært mange byttedyr. Bare en liten del av energien i gresset når helt fram til gaupa. # Hvor mange harer må en gaupe ha på ett år?
34 # Hva skjer trolig med musene i skogen hvis alle uglene forsvinner? # De blir flere en stund # De blir færre med en gang ~ De har jo mistet en fiende.|De slutter å spise gress|De blir til rovdyr # Færre fiender gir flere mus. Etter en stund kan det bli så mange at de mangler mat, eller at reven får det bedre. # Er ugla en venn eller en fiende for musa? # n_skog
4 # Grafen viser lemen (blå) og fjellrev (oransje, stiplet) i et fjellområde. Når er det flest fjellrev? # Året etter at det var flest lemen # Året før det var flest lemen|Da det var færrest lemen ~ Det var færrest lemen i år 5.|Det er like mange hvert år # Flest lemen er det i år 3, og flest rev i år 4. Reven får mange unger når det er mye mat. # Finn den høyeste toppen på hver av linjene. # n_lemen
4 # Blader ble lagt i poser i jorda. Fin netting slipper bare inn sopp og bakterier. Grov netting slipper også inn meitemark. Hva viser tabellen? # Smådyrene gjør nedbrytingen raskere # Smådyrene gjør nedbrytingen saktere ~ Sammenlign hvor mye som er igjen etter 6 måneder.|Bare meitemark kan bryte ned blader ~ I den fine nettingen ble også noe borte.|Bladene blir ikke brutt ned i jord # Med meitemark var det 20 % igjen, uten var det 70 %. Marken biter opp løvet, så sopp og bakterier lettere får tak. # Sammenlign de to radene. # n_bur
45 # En bonde sprøyter bort alle bladlus. Marihønene i åkeren spiser bare bladlus. Hva skjer trolig neste år hvis det kommer nye bladlus? # Det er få marihøner til å stoppe dem # Marihønene er flere enn før ~ De mistet jo maten sin.|Bladlusene spiser marihønene|Bladlusene blir til marihøner # Uten mat forsvinner marihønene. Da får de nye bladlusene være i fred og kan bli svært mange. # Hva skjer med et rovdyr når maten blir borte?
45 # Hvilket dyr klarer seg best når én slags mat blir borte? # Et dyr som spiser mange slags mat # Et dyr som spiser én ting ~ Det mister alt på en gang.|Det største dyret i nettet|Det raskeste dyret i nettet # Reven spiser mus, harer, fugler, bær og åtsler. Blir det lite mus, finner den noe annet. # Tenk på reven.
45 # En miljøgift blir ikke brutt ned, men følger med maten. Hvem får mest i seg? # Rovdyret øverst i kjeden # Planten nederst i kjeden ~ Den tar bare opp litt.|Nedbryteren, for den er minst|Alle får akkurat like mye # Haren spiser mange planter, og rovdyret spiser mange harer. Giften samler seg opp for hvert ledd. # Hvem har spist flest ledd nedenfor seg?
5 # Hva passer best med grafen? # Lemen styrer hvor mange fjellrev det blir # Fjellrev er mat for lemen ~ Det er motsatt.|Det blir bare flere av begge|Fjellreven trenger ikke lemen # Når lemenbestanden faller fra 45 til 8, faller reven året etter fra 20 til 5. Reven følger maten. # Hvem endrer seg først? # n_lemen
5 # En elev tegner en kjede: sol → sopp → hare → gaupe. Hva er feil? # Soppen lager ikke mat av sollys # Gaupa spiser ikke hare ~ Det gjør den.|Sola gir ikke energi ~ Nesten all energi i naturen kommer fra sola.|Haren er et rovdyr # Produsenten må være en plante eller alge. Sopp må leve av noe andre har laget. # Hvem skal stå rett etter sola?
`), nP = lesP(`
12 # Pila går fra maten til den som spiser # Pila går fra den som spiser, til maten
12 # Planter er produsenter # Rovdyr er produsenter
123 # Sopp og bakterier er nedbrytere # Gress og trær er nedbrytere
123 # Energien i en næringskjede kommer fra sola # Energien i en næringskjede kommer fra rovdyret
234 # De fleste dyr er med i flere næringskjeder # Hvert dyr er bare med i én næringskjede
234 # Et rovdyr er avhengig av plantene # Et rovdyr klarer seg uten planter
345 # Blir en art borte, merker mange andre det # Blir en art borte, merker ingen andre det
345 # Bare en liten del av energien går videre til neste ledd # All energien går videre til neste ledd
45 # Færre byttedyr gir etter hvert færre rovdyr # Færre byttedyr gir etter hvert flere rovdyr
45 # Nedbryterne gir næring tilbake til jorda # Nedbryterne tar all næring ut av jorda
`);
femte({
  id: "nf5-naeringsnett", kap: "Livet i naturen", navn: "Næringskjeder og næringsnett", ikon: "🕸️", om: "Hvem spiser hvem, og hva skjer når en art blir borte?",
  forklar: () => [
    { t: "En hare gnager på et gresstrå. En rev får tak i haren. Energien i gresset er nå i reven! Dette er en **næringskjede**. **Pila går fra maten til den som spiser.** Les den som «blir spist av».", f: F.naeringskjede(["gress", "hare", "rev"], { sol: true }) },
    { t: "Alle i kjeden har en rolle. **Produsenten** lager mat av sollys. Det er nesten alltid en plante eller en alge. **Forbrukerne** må spise andre: planteetere spiser planter, og rovdyr spiser dyr. Noen spiser begge deler. De er **altetere**.", f: F.naeringskjede(["planteplankton", "raudaate", "sild", "torsk"], { roller: true }) },
    { t: "Reven spiser ikke bare hare. Den tar mus også. Og musa blir spist av ugla. Kjedene henger sammen i et **næringsnett**. Følg pilene med fingeren, og finn ut hvem som spiser hva.", f: FIG.n_skog() },
    { t: "Hva skjer om alle musene blir borte? Ugla i dette nettet mister **all** maten sin. Reven klarer seg bedre, for den har haren. Men da får haren det verre! Alt henger sammen.", f: nettF(NETT[0], { fjern: ["mus"] }) },
    { t: "Hvem rydder opp etter alt som dør? **Nedbryterne**: sopp, bakterier og smådyr. De gjør dødt løv om til næring i jorda, og den bruker plantene på nytt. Trykk på dem!", f: F.bilde("nedbrytere", { utforsk: true }) },
    { t: "Hvorfor er det så få rever og så mange harer? Dyrene bruker det meste av energien til å leve og holde varmen. Bare omtrent **en tidel** går videre til neste ledd.", f: F.energipyramide(["gress", "hare", "rev"], { start: 10000, enhet: "", tap: false }) },
    { t: "Trykk på «Spill av». Først blir det mange harer. Da får gaupene mat og blir flere. Så blir det færre harer, og gaupene mangler mat. Prøv å endre antallet ved start.", f: F.sim("rovdyrbytte", {}) },
    { t: "Husk: **Pila går til den som spiser.** Alt begynner med sola og en produsent. Nedbryterne lukker ringen. Blir én art borte, merker mange andre det." }
  ],
  oppgave: blanding(["vvkeqqqtN", "sekqqqtvNh", "sebhqqqktfn", "bhtTqqqqenf", "bqqqqqTtsh"], { v: rolK.v, s: rolK.s, f: rolK.f, e: NN.e, k: NN.k, b: NN.b, h: NN.h, T: NN.t, N: nbD.t, n: nbD.j, q: spm(nQ, "Pila går fra maten til den som spiser."), t: sanne(nP, "Tenk på gress, hare og rev.") }),
  rask: raskAv(`
Lager mat av sollys # produsent
Lever av det døde # nedbryter
Spiser bare planter # planteeter
Spiser andre dyr # rovdyr
Mange kjeder sammen # næringsnett
Spiser både dyr og bær # alteter
Gress # produsent
Hare # planteeter
Gaupe # rovdyr
Sopp på en stubbe # nedbryter
`)
});

/* ---------- Døgnet ---------- */
const doD = delene("dagognatt", `
sola # sola # Sender lys mot jorda hele tiden, både dag og natt
dag # siden der det er dag # Den halvdelen av jorda som vender mot sola
natt # siden der det er natt # Den halvdelen av jorda som vender bort fra sola
akse # jordaksen # En tenkt strek fra pol til pol. Jorda snurrer rundt den
`, { o: { alt: "Jorda sett fra rommet, med sola til venstre" }, om: "tegningen", jobb: "Hva er dette?", hva: "Hva er merket med spørsmålstegnet?", stem: "Hva stemmer om det som er merket med spørsmålstegnet?", hint: "Hvilken side av jorda får lys?" });
const BYER = [["London", -1], ["Kairo", 1], ["Beijing", 7], ["Tokyo", 8], ["New York", -6], ["Los Angeles", -9]];
FIG.d_byer = () => F.tabell([["By", "Klokka i januar"], ["Los Angeles", "03.00"], ["New York", "06.00"], ["London", "11.00"], ["Oslo", "12.00"], ["Kairo", "13.00"], ["Tokyo", "20.00"]]);
FIG.d_skygge = () => F.tabell([["Klokka 20. mars", "Skyggen av en pinne på 1 m i Oslo"], ["8", "3,9 m"], ["10", "2,1 m"], ["12", "1,7 m"], ["14", "2,1 m"], ["16", "3,9 m"]]);
FIG.d_hoyde = () => { const l = [[6, 0], [7, 7.5], [8, 14.5], [9, 20.8], [10, 25.7], [11, 29], [12, 30.1], [13, 29], [14, 25.7], [15, 20.8], [16, 14.5], [17, 7.5], [18, 0]]; return F.graf({ x: [6, 20], y: [0, 40], steg: 2, stegY: 10, xnavn: "klokka", ynavn: "grader", h: 240, linje: l.slice(1).map(([x, y], i) => ({ x1: l[i][0], y1: l[i][1], x2: x, y2: y, farge: "oransje", b: 3.5 })), punkt: [6, 9, 12, 15, 18].map(x => ({ x, y: l.find(q => q[0] === x)[1], farge: "oransje" })) }); };
FIG.d_glob = () => F.bilde("dagognatt", { alt: "Jorda med sola til venstre. Venstre halvdel er lys, høyre halvdel er mørk." });
const kl = t => String(t).padStart(2, "0") + ".00", DG = {
  z: (n, r) => { const [by, d] = r.av(n < 4 ? BYER.slice(0, 4) : BYER), t = r.hel(d < 0 ? -d + 1 : 1, d > 0 ? 23 - d : 23), om = n > 3 && r.sjanse(.5), sier = d > 0 ? `${d} ${d === 1 ? "time" : "timer"} **foran**` : `${-d} ${d === -1 ? "time" : "timer"} **bak**`; return om ? { type: "tall", sp: `I ${by} er klokka ${sier} klokka i Norge om vinteren. I ${by} er den nå **${kl(t + d)}**. Hvilken time er det i **Norge**?`, svar: t, hint: `Skal det bli tidligere eller senere i Norge enn i ${by}?`, losning: `${by} er ${sier} oss. Da må vi gå ${d > 0 ? "tilbake" : "fram"}: ${t + d} ${d > 0 ? "−" : "+"} ${Math.abs(d)} = **${t}**. Klokka er ${kl(t)} i Norge.` } : { type: "tall", sp: `I ${by} er klokka ${sier} klokka i Norge om vinteren. Klokka er **${kl(t)}** i Norge. Hvilken time er det i **${by}**?`, svar: t + d, hint: d > 0 ? "Foran betyr at dagen har kommet lenger der." : "Bak betyr at dagen ikke har kommet så langt der.", losning: `${t} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = **${t + d}**. Klokka er ${kl(t + d)} i ${by}. Jorda snurrer mot øst, så ${d > 0 ? `${by} får morgen før oss` : `vi får morgen før ${by}`}.` }; },
  s: (n, r) => { const v = r.av([
    ["Det er 20. mars i Oslo. Dra i klokka til sola står **høyest** på himmelen.", { kl: r.av([5, 8, 16, 20]), sted: "oslo", dag: "jevn" }, ["kl"], { solhoyde: [29.5, 31] }, { kl: 12 }, "Sola står høyest kl. 12 etter soltiden. Da er Oslo snudd mest mulig mot sola."],
    ["Det er 20. mars i Oslo. Dra i klokka til det er **mørkt**.", { kl: r.av([9, 10, 12, 14]), sted: "oslo", dag: "jevn" }, ["kl"], { dag: [0, 0] }, { kl: 0 }, "Det er mørkt når Oslo har snurret over på siden som vender bort fra sola."],
    ["Det er 20. mars i Oslo. Still klokka til sola er omtrent **21 grader** over horisonten.", { kl: r.av([5, 7, 12, 18]), sted: "oslo", dag: "jevn" }, ["kl"], { solhoyde: [20, 22] }, { kl: 9 }, "Det skjer to ganger: kl. 9 om formiddagen på vei opp, og kl. 15 på vei ned."],
    ["Klokka er 0, midt på natta. Finn et sted og en dag der sola **likevel** er oppe.", { kl: 0, sted: "oslo", dag: r.av(["vinter", "jevn"]) }, ["sted", "dag"], { dag: [1, 1] }, { sted: "tromso", dag: "sommer" }, "I Tromsø er det midnattssol i juni. Nordpolen heller mot sola, og Tromsø er i lyset gjennom hele runden."],
    ["Klokka er 12, midt på dagen. Finn et sted og en dag der sola **ikke** kommer opp.", { kl: 12, sted: "oslo", dag: r.av(["sommer", "jevn"]) }, ["sted", "dag"], { dag: [0, 0] }, { sted: "tromso", dag: "vinter" }, "I Tromsø er det mørketid i desember. Nordpolen heller bort fra sola, og byen er i skyggen gjennom hele runden."]
  ].slice(...(n < 3 ? [0, 2] : n < 5 ? [0, 4] : [2, 5]))); return { type: "sim", sp: v[0], sim: "dogn", start: v[1], vis: v[2], maal: v[3], riktige: v[4], avlesning: n < 4 ? undefined : false, hint: "Følg den gule prikken på jorda. Er den på den lyse eller den mørke siden?", losning: v[5] }; },
  r: rekkene(`
12 # Sorter det som skjer med sola fra morgen til kveld. # Sola står opp i øst|Sola stiger på himmelen|Sola står høyest i sør|Sola synker mot vest|Sola går ned # Hvor står sola opp? # Sola ser ut til å gå fra øst via sør til vest. Egentlig er det jorda som snurrer.
23 # Hvem får morgen først? Begynn i øst. # Tokyo|Kairo|London|New York # Sola står opp i øst. Hvilken by ligger lengst mot øst? # Jorda snurrer mot øst. Derfor kommer Japan inn i lyset lenge før Norge, og Amerika kommer sist av disse.
345 # Du står i Norge. Sorter det som skjer mens jorda snurrer én runde fra midnatt. # Norge peker bort fra sola|Norge snurrer inn i lyset|Norge peker mot sola|Norge snurrer ut av lyset # Når er det mørkest, og når er det lysest? # Midnatt, soloppgang, midt på dagen og solnedgang. Alt på én runde rundt jordaksen.
345 # Sorter skyggene av den samme pinnen fra **lengst** til **kortest**. # Rett etter at sola står opp|Midt på formiddagen|Når sola står høyest # Lav sol gir lange skygger. # Jo høyere sola står, jo kortere blir skyggen.
`),
  k: (n, r) => { const t = r.hel(2, 11), s = r.sjanse(.5); return r.sjanse(.5) ? { type: "tall", sp: `Jorda snurrer én hel runde på 24 timer. Det er 360 grader. Den snurrer altså **15 grader** i timen. Hvor mange grader snurrer den på **${t} timer**?`, svar: 15 * t, enhet: "grader", hint: `Regn ${t} ganger 15.`, losning: `15 · ${t} = **${15 * t} grader**.` } : { type: "tall", sp: `Jorda snurrer **15 grader** hver time. Hvor mange timer bruker den på **${15 * t} grader**?`, svar: t, enhet: "timer", hint: `Hvor mange ganger går 15 opp i ${15 * t}?`, losning: `${15 * t} : 15 = **${t} timer**.` }; }
};
const dQ = lesQ(`
12 # Hvorfor blir det natt? # Vår side av jorda snurrer bort fra sola # Sola slukker om kvelden ~ Sola lyser hele tiden. Når det er natt her, skinner den på andre land.|Månen dekker sola hver kveld ~ Månen dekker sola bare av og til, og da i få minutter.|Skyene stenger for sola ~ Skyer gir grått vær, ikke natt. # Jorda snurrer rundt seg selv. Halve jorda er alltid i lyset og halve i skyggen. # Hvem er det som beveger seg?
12 # Hvor lang tid bruker jorda på å snurre én gang rundt seg selv? # Ett døgn # Ett år ~ Det er tiden jorda bruker rundt **sola**.|Én time|Én måned # Et døgn er 24 timer: én dag og én natt. # Hvor lenge er det fra midnatt til midnatt?
12 # I hvilken retning ser vi at sola står opp? # I øst # I vest ~ Der går den ned.|I nord|Rett over oss # Jorda snurrer mot øst, så vi ser sola først der. # Er det øst eller vest som kommer først inn i lyset?
12 # Det er midt på dagen i Norge. Hvordan er det midt på den andre siden av jorda? # Det er natt # Det er også midt på dagen ~ Sola kan bare lyse på den ene halvdelen om gangen.|Det er sommer der hver dag|Det er alltid natt der ~ Jorda snurrer, så de får dag når vi har natt. # Når vi vender mot sola, vender den andre siden bort. # Hvor mye av jorda kan sola lyse på samtidig? # d_glob
23 # Det ser ut som sola flytter seg over himmelen. Hva skjer egentlig? # Jorda snurrer, og vi snurrer med # Sola går rundt jorda én gang i døgnet ~ Slik trodde mange før. Vi vet nå at det er jorda som snurrer.|Sola hopper fra sky til sky|Himmelen glir forbi, og jorda står stille # Det er som på en karusell: Trærne ser ut til å suse forbi, men det er du som går rundt. # Tenk på hvordan det er å sitte i en karusell.
23 # Hvorfor merker vi ikke at jorda snurrer? # Alt rundt oss følger med # Jorda snurrer bare når vi sover|Jorda snurrer for sakte til å merkes ~ I Oslo går det i over 800 kilometer i timen!|Lufta står stille og holder oss fast ~ Lufta snurrer med jorda. # I et fly merker du heller ikke farten når det flyr jevnt. Du merker bare endringer. # Når merker du at en bil kjører?
23 # Når er skyggen din kortest? # Når sola står høyest # Når sola går ned ~ Da er skyggen svært lang.|Når det er overskyet|Rett etter soloppgang ~ Da står sola lavt, og skyggen er lang. # Når sola står høyt, kommer lyset ovenfra, og det blir bare en kort skygge. # Tenk på en lommelykt som lyser ovenfra eller fra siden.
23 # Er stjernene på himmelen om dagen også? # Ja, men himmelen er for lys til å se dem # Nei, de kommer fram om natta ~ De er der hele tiden.|Nei, de faller ned hver morgen|Ja, men de er slått av # Lyset fra sola gjør himmelen lyseblå og mye lysere enn stjernene. # Hva hindrer deg i å se en svak lampe ute i sola?
34 # Når er skyggen kortest i tabellen, og hva betyr det? # Kl. 12, da står sola høyest # Kl. 8, da står sola lavest ~ Da er skyggen lengst.|Kl. 16, da er det varmest|Skyggen er like lang hele dagen # Skyggen er 1,7 meter kl. 12. Kort skygge betyr høy sol. # Finn det minste tallet. # d_skygge
34 # Hva forteller grafen om sola 20. mars i Oslo? # Den er oppe i omtrent 12 timer # Den er oppe i omtrent 6 timer ~ Den kommer opp kl. 6 og går ned kl. 18.|Den er oppe hele døgnet|Den står høyest kl. 9 # Grafen begynner på 0 grader kl. 6 og er tilbake på 0 kl. 18. Dette er jevndøgn. # Når er høyden 0 grader? # d_hoyde
34 # Hvor høyt står sola omtrent kl. 9 i grafen? # 21 grader # 30 grader ~ Så høyt står den kl. 12.|12 grader|9 grader ~ 9 er klokkeslettet. # Gå opp fra 9 til linjen, og så bort til tallene på siden. Der er det omtrent 21. # Finn 9 på den vannrette linjen først. # d_hoyde
34 # Du skal ringe en venn i Tokyo når klokka er 16 i Oslo i januar. Hvorfor er det dumt? # Der er det midnatt # Der er det tidlig morgen ~ Tokyo er 8 timer foran, ikke bak.|Der er det midt på dagen|Der er klokka også 16 # 16 + 8 = 24. Tabellen viser at Tokyo ligger 8 timer foran Oslo. # Hvor mye er klokka i Tokyo når den er 12 i Oslo? # d_byer
45 # Hvorfor er klokka mer i Tokyo enn i Oslo? # Tokyo ligger lenger øst og får morgen først # Tokyo ligger nærmere sola ~ Hele jorda er omtrent like langt fra sola.|Tiden går fortere i Japan ~ En time er like lang overalt.|Japan har sommer når vi har vinter ~ Japan ligger også på den nordlige halvkula. # Jorda snurrer mot øst. Land i øst kommer først inn i lyset. # Hvem ser sola først?
45 # Hva ville skje hvis jorda sluttet å snurre rundt seg selv? # Én side ville få dag svært lenge # Det ville bli akkurat som nå ~ Da ville ikke dag og natt byttet på hver 24. time.|Sola ville slukne|Alle på jorda ville få evig sommer # Dag og natt bytter fordi jorda snurrer. Uten det ville den ene siden vendt mot sola i måneder og blitt glovarm, mens den andre ble iskald. # Hva er det som gir oss skiftet mellom dag og natt?
45 # Du setter en pinne i bakken og merker skyggen hver time. Skyggen flytter seg. Hvorfor? # Jorda snurrer, så lyset kommer fra en ny kant # Pinnen dreier seg sakte i jorda|Sola går i bane rundt pinnen ~ Det ser slik ut, men det er jorda som snurrer.|Vinden blåser skyggen bortover # Slik virker et solur. Folk brukte det til å lese av tiden lenge før det fantes klokker. # Hva flytter seg egentlig, sola eller jorda?
5 # Du skal vise en venn hvorfor det blir dag og natt. Hva er den beste modellen? # En lampe som lyser på en ball du snurrer # En lampe du slår av og på ~ Da ser det ut som sola slukker. Det gjør den ikke.|En lampe som du fører rundt en ball ~ Da ser det ut som sola går rundt jorda hvert døgn.|En ball du skygger for med et ark ~ Natta kommer ikke av at noe stenger for sola. # Lampen er sola og står i ro. Ballen er jorda. Sett et merke på ballen, og se det gå fra lys til skygge. # Hva skal stå stille, og hva skal snurre?
5 # To elever måler skyggen av en pinne kl. 10. Den ene får 2,1 m, den andre 1,1 m. Hva er den beste forklaringen? # Pinnene var ikke like lange # Sola skinte bare på den ene ~ Da hadde den andre ikke fått skygge.|Klokka gikk fortere hos den ene|Skygger er tilfeldige og kan ikke måles # Er pinnen halvparten så lang, blir skyggen også omtrent halvparten. I et rettferdig forsøk må pinnene være like. # Hva må være likt når dere skal sammenligne?
5 # Rett før soloppgang ser du at toppen av fjellet er opplyst, mens dalen er mørk. Hvorfor? # Fjelltoppen kommer først inn i sollyset # Fjellet er så varmt at det lyser|Fjelltoppen er mye nærmere sola ~ Noen kilometer betyr ingenting når sola er 150 millioner kilometer unna.|Det er allerede kveld på toppen # Jorda er rund. Fra toppen ser du lenger over kanten, og derfor treffer lyset toppen først. # Hvem ser lengst: den på toppen eller den i dalen?
`), dP = lesP(`
12 # Jorda snurrer rundt seg selv på ett døgn # Sola går rundt jorda på ett døgn
12 # Sola lyser også når det er natt hos oss # Sola er slukket når det er natt hos oss
123 # Halve jorda har dag mens resten har natt # Hele jorda har natt samtidig
123 # Sola står opp i øst og går ned i vest # Sola står opp i vest og går ned i øst
234 # Lav sol gir lange skygger # Lav sol gir korte skygger
234 # Jorda snurrer mot øst # Jorda snurrer mot vest
345 # Klokka er ikke like mye overalt på jorda # Klokka er like mye overalt på jorda
45 # Vi snurrer med jorda uten å merke det # Vi ville falt av jorda hvis den snurret
45 # I Tromsø er sola oppe hele natta midt i juni # I Tromsø er sola oppe hele natta midt i desember
`);
femte({
  id: "nf5-dogn", kap: "Jorda og verdensrommet", navn: "Døgnet: jorda snurrer", ikon: "🌍", om: "Hvorfor vi får dag og natt, og hvorfor klokka er ulik i verden.",
  forklar: () => [
    { t: "Det ser ut som sola går over himmelen hver dag. Den kommer opp i **øst**, står høyest i **sør** og går ned i **vest**. I gamle dager trodde folk at sola gikk rundt jorda. Men er det egentlig den som flytter seg?", f: F.bilde("solbane", { navn: ["hostvar", "ost", "vest"], lys: ["hostvar"] }) },
    { t: "Nei, det er **jorda som snurrer** rundt seg selv! Det er som på en karusell: Trærne ser ut til å suse forbi, men det er du som går rundt. Jorda snurrer rundt **jordaksen**.", f: F.bilde("dagognatt", { navn: ["akse", "sola"] }) },
    { t: "Sola lyser hele tiden. Men den kan bare lyse på **halve** jorda om gangen. Siden som vender mot sola, har **dag**. Siden som vender bort, har **natt**.", f: F.bilde("dagognatt", { navn: ["dag", "natt"] }) },
    { t: "Trykk på «Spill av», og følg den gule prikken. Når snurrer Oslo inn i lyset? Når står sola høyest? Se hva som skjer på himmelen i bildet under.", f: F.sim("dogn", { kl: 3, sted: "oslo", dag: "jevn" }, { vis: ["kl"] }) },
    { t: "Én runde tar **24 timer**. Det kaller vi et **døgn**. I Oslo suser vi av gårde i over 800 kilometer i timen! Vi merker det ikke, fordi alt rundt oss følger med i samme jevne fart." },
    { t: "Jorda snurrer mot øst. Derfor får Japan morgen før oss, og Amerika etter oss. Når det er lunsj i Oslo, er det kveld i Tokyo og natt i Los Angeles.", f: FIG.d_byer() },
    { t: "Skyggene viser også at jorda snurrer. Om morgenen står sola lavt, og skyggen er lang. Midt på dagen står sola høyt, og skyggen er kort. Sett en pinne i bakken og prøv!", f: FIG.d_skygge() },
    { t: "Husk: **Jorda snurrer rundt seg selv på ett døgn.** Sola slukker aldri. Det er vi som snurrer bort fra den om kvelden og tilbake om morgenen." }
  ],
  oppgave: blanding(["aabqqqqrts", "sabjqqqrtzk", "szjqqqrtk", "szjqqqqrtk", "szkqqqqqrt"], { a: doD.t, b: doD.g, j: doD.j, z: DG.z, s: DG.s, r: DG.r, k: DG.k, q: spm(dQ, "Det er jorda som snurrer. Sola lyser hele tiden."), t: sanne(dP, "Tenk på en lampe og en ball som snurrer.") }),
  rask: raskAv(`
Tid jorda bruker rundt seg selv # ett døgn
Her står sola opp # øst
Her går sola ned # vest
Sola står høyest i # sør
Timer i et døgn # 24
Siden som vender mot sola # dag
Siden som vender bort fra sola # natt
Strek fra pol til pol # jordaksen
Lav sol gir … skygge # lang
Høy sol gir … skygge # kort
`)
});

/* ---------- Året og årstidene ---------- */
const arD = delene("jordbanen", `
sommer # stedet der det er sommer i Norge # Her heller Nordpolen mot sola, og dagene er lange hos oss
vinter # stedet der det er vinter i Norge # Her heller Nordpolen bort fra sola, og sola står lavt hos oss
host # stedet der det er høst i Norge # Her er dag og natt like lange, og dagene hos oss blir kortere
var # stedet der det er vår i Norge # Her er dag og natt like lange, og dagene hos oss blir lengre
`, { o: { alt: "Jorda på fire steder i banen rundt sola" }, om: "banen", jobb: "Hvilket sted i banen er dette?", hva: "Hvilken årstid har Norge når jorda er ved spørsmålstegnet?", stem: "Hva stemmer om stedet med spørsmålstegnet?", trykk: x => `Trykk på **${x}**.`, hint: "Se på hvilken vei jordaksen heller. Heller Nordpolen mot sola eller bort fra den? Pilene viser hvilken vei jorda går." });
const arNavn = { sommer: "Sommer", vinter: "Vinter", host: "Høst", var: "Vår" };
const MND = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"], LYS = [7, 9.5, 12, 15, 17.5, 19, 17.5, 15, 12, 9.5, 7, 6];
FIG.a_lys = () => F.soyler(LYS.map((v, i) => [MND[i].slice(0, 3), v, i > 1 && i < 5 ? "gronn" : i > 4 && i < 8 ? "gul" : i > 7 && i < 11 ? "oransje" : "bla"]), { over: true, enhet: "timer dagslys den 21." });
FIG.a_avst = () => F.tabell([["Måned", "Avstand til sola", "Årstid i Norge"], ["Januar", "147 millioner km", "vinter"], ["Juli", "152 millioner km", "sommer"]]);
FIG.a_ster = () => F.tabell([["Sted", "Dagslys 21. juni", "Dagslys 21. desember"], ["Tromsø", "24 timer", "0 timer"], ["Oslo", "19 timer", "6 timer"], ["Ved ekvator", "12 timer", "12 timer"]]);
FIG.a_bane = () => F.bilde("jordbanen", { alt: "Jorda på fire steder i banen rundt sola. Jordaksen heller samme vei hele tiden." });
FIG.a_sol = () => F.bilde("solbane", { alt: "Tre solbaner over himmelen: en høy, en middels og en lav" });
FIG.a_lommelykt = () => { const lykt = (x, y, v) => `<g transform="translate(${x} ${y}) rotate(${v})"><rect x="-54" y="-11" width="32" height="22" rx="5" fill="#5b6475"/><path d="M-24 -11 L-6 -20 L0 -20 L0 20 L-6 20 L-24 11Z" fill="#8a94a6"/><rect x="-46" y="-5" width="10" height="6" rx="3" fill="#d94f4f"/></g>`; return F.svg(360, 178, `<path d="M34 62 L74 62 L74 140 L34 140Z" fill="#ffcf33" opacity=".85"/><path d="M147.5 95.3 L163.5 58.7 L340 140 L240 140Z" fill="#ffcf33" opacity=".4"/>` + lykt(54, 62, 90) + lykt(155.5, 77, 24.6) + F.linje(12, 142, 350, 142) + `<path d="M34 141H74" stroke="#e09a00" stroke-width="7"/><path d="M240 141H340" stroke="#e09a00" stroke-width="7" opacity=".55"/>` + F.tx(54, 168, "A", { s: 18 }) + F.tx(290, 168, "B", { s: 18 })); };
const TEGN5 = kurvene(["Sommer i Norge", "Vinter i Norge"], `
0 # Nordpolen heller mot sola # Da får vi lyset brattest og lengst. # 12345
0 # Sola står høyt på himmelen # Bratt lys varmer godt. # 1234
0 # Dagene er lange # Sola rekker å varme i mange timer. # 1234
0 # Skyggene midt på dagen er korte # Høy sol gir korte skygger. # 2345
0 # Det er midnattssol i Tromsø # Nord i landet er sola oppe hele døgnet i juni. # 2345
0 # Australia har vinter # Når Nordpolen heller mot sola, heller Sørpolen bort. # 345
1 # Nordpolen heller bort fra sola # Da kommer lyset på skrå, og dagen er kort. # 12345
1 # Sola står lavt på himmelen # Lyset kommer på skrå og sprer seg over et stort område. # 1234
1 # Nettene er lange # Sola er oppe bare noen få timer. # 1234
1 # Skyggene midt på dagen er lange # Lav sol gir lange skygger. # 2345
1 # Det er mørketid i Tromsø # Nord i landet kommer ikke sola opp i desember. # 2345
1 # Australia har sommer # Når Nordpolen heller bort fra sola, heller Sørpolen mot den. # 345
1 # Jorda er litt nærmere sola enn ellers i året # Det er den i januar! Avstanden er altså ikke grunnen til årstidene. # 45
`, { sp: "Hører det til sommeren eller vinteren i Norge?", en: t => `**${t}**\n\nNår er det slik?`, alle: navn => `Hva hører til **${navn.toLowerCase().replace("norge", "Norge")}**?`, hint: "Heller Nordpolen mot sola eller bort fra den?" });
const AR = {
  s: (n, r) => { const v = r.av([
    ["Dra i dagen til det er **sommer** i Norge og sola står høyere enn 50 grader kl. 12.", { solhoyde: [50, 60] }, 172, "Rundt 21. juni står sola 54 grader høyt i Oslo. Da heller Nordpolen mot sola."],
    ["Dra i dagen til sola står **lavere enn 8 grader** kl. 12 i Oslo.", { solhoyde: [0, 8] }, 355, "Rundt 21. desember står sola bare 7 grader høyt i Oslo. Da heller Nordpolen bort fra sola."],
    ["Finn en dag da dag og natt er omtrent **like lange**.", { dagslengde: [11.8, 12.5] }, 80, "Det er jevndøgn rundt 20. mars og 22. september. Da heller aksen verken mot sola eller bort fra den."],
    ["Finn en dag da det er lyst i Oslo i omtrent **15 timer**.", { dagslengde: [14.6, 15.4] }, 111, "Det er slik to ganger i året: rundt 21. april på vei mot sommeren, og rundt 20. august på vei mot høsten."],
    ["Finn en dag da sola er oppe i **mindre enn 7 timer** i Oslo.", { dagslengde: [0, 6.95] }, 355, "Fra slutten av november til midten av januar er dagen kortere enn 7 timer i Oslo."]
  ].slice(0, n < 3 ? 3 : 5)), st = r.av([140, 230, 260].filter(d => d !== v[2])), start = v[2] === 80 || v[2] === 111 ? r.av([172, 340, 20]) : v[2] === 355 ? r.av([172, 120, 230]) : r.av([20, 300, 340]); return { type: "sim", sp: v[0], sim: "arstidsbane", start: { dag: start }, maal: v[1], riktige: { dag: v[2] }, avlesning: n < 4 ? undefined : false, hint: "Se på jorda i boksen til venstre. Heller Nordpolen mot sola eller bort?", losning: v[3] }; },
  l: (n, r) => { const [a, b] = r.trekk([0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11], 2).sort((x, y) => LYS[y] - LYS[x]); if (LYS[a] === LYS[b]) return AR.l(n, r); return { type: "tall", sp: `Hvor mange **flere** timer dagslys er det i Oslo den 21. ${MND[a]} enn den 21. ${MND[b]}?`, fig: FIG.a_lys(), svar: LYS[a] - LYS[b], enhet: "timer", hint: `Les av ${MND[a]} og ${MND[b]}, og trekk fra.`, losning: `${tall(LYS[a])} − ${tall(LYS[b])} = **${tall(LYS[a] - LYS[b])} timer**.` }; },
  f: (n, r) => { const [t, h, l] = r.av([["Vi har årstider fordi jordaksen [heller|snurrer|smelter]. Om sommeren heller Nordpolen [mot|bort fra] sola.", "Hva er spesielt med jordaksen?", "Aksen heller 23 grader og peker samme vei hele året. Derfor heller vi mot sola om sommeren og bort om vinteren."], ["Om vinteren står sola [lavt|høyt] på himmelen i Norge. Lyset treffer bakken [på skrå|rett ovenfra] og varmer [dårlig|godt].", "Tenk på skyggene i desember.", "Lav sol gir lys på skrå. Det sprer seg over et stort område og varmer lite."], ["Når det er sommer i Norge, er det [vinter|sommer|vår] i Australia.", "Hvilken halvkule ligger Australia på?", "Når nord heller mot sola, heller sør bort fra den."], ["Jorda bruker ett [år|døgn] rundt sola og ett [døgn|år] rundt seg selv.", "Hva tar lengst tid?", "Rundt sola: ett år. Rundt seg selv: ett døgn."], ["I januar er jorda litt [nærmere|lenger fra] sola enn i juli. Likevel har vi [vinter|sommer] da.", "Husk tabellen med avstandene.", "Jorda er nærmest sola i januar. Avstanden er altså ikke grunnen til årstidene."], ["Ved [jevndøgn|midnattssol] er dag og natt like lange. Det skjer [to ganger|én gang] i året.", "Hva ligger i ordet «jevn»?", "Det er jevndøgn rundt 20. mars og 22. september."]].slice(0, n < 3 ? 4 : 6)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; },
  r: rekkene(`
12 # Sett dagene i rekkefølge gjennom året. Begynn i januar. # Vårjevndøgn|Sommersolverv|Høstjevndøgn|Vintersolverv # Solverv er når dagen er lengst eller kortest. Når skjer det? # 20. mars, 21. juni, 22. september og 21. desember er omtrent datoene.
234 # Sorter etter hvor lenge det er lyst i Oslo. Begynn med **lengst** dag. # 21. juni|21. mai|21. april|20. mars|21. desember # Hvilken måned har de lyseste kveldene? # Dagen er lengst ved sommersolverv i juni og kortest ved vintersolverv i desember.
345 # Hvorfor blir det varmt om sommeren? Sett forklaringen i rekkefølge. # Nordpolen heller mot sola|Sola står høyt og er oppe lenge|Lyset treffer bakken brattere|Bakken blir varmere|Bakken varmer opp lufta # Hva er det som starter det hele? # Hellingen gir høy sol og lange dager. Sola varmer bakken, og bakken varmer lufta.
`)
};
const arQ = lesQ(`
12 # Hvor lang tid bruker jorda på én runde rundt sola? # Ett år # Ett døgn ~ Det er tiden jorda bruker rundt seg selv.|Én måned|Én uke # Etter 365 døgn og omtrent 6 timer er jorda tilbake der den startet. # Hvor lenge er det fra en bursdag til den neste?
12 # Når er dagen lengst i Norge? # Rundt 21. juni # Rundt 21. desember ~ Da er den kortest.|Rundt 1. august|Rundt 20. mars ~ Da er dag og natt like lange. # Det heter sommersolverv. Etterpå blir dagene kortere igjen, dag for dag. # Når er kveldene lysest?
12 # Når er dagen kortest i Norge? # Rundt 21. desember # Rundt 21. juni ~ Da er den lengst.|Rundt 1. februar|Rundt 22. september ~ Da er dag og natt like lange. # Det heter vintersolverv. I Oslo er sola oppe i bare 6 timer da. # Er det før eller etter jul?
12 # Hva er grunnen til at vi har årstider? # Jordaksen heller # Jorda er nærmere sola om sommeren ~ Det er motsatt! Jorda er litt nærmere sola i januar.|Sola brenner sterkere om sommeren ~ Sola lyser omtrent like sterkt hele året.|Jorda snurrer fortere om vinteren # Aksen heller samme vei hele året. Derfor heller vi mot sola i juni og bort fra den i desember. # Se på streken gjennom jorda. # a_bane
23 # Tabellen viser avstanden til sola. Hva kan vi slutte? # Årstidene kommer ikke av avstanden # Vi har sommer når vi er nærmest sola ~ Se på januar: nærmest sola, men vinter.|Vi er like langt fra sola hele året ~ Avstanden endrer seg litt.|Sola flytter seg bort om sommeren # Jorda er nærmest sola i januar, og da har vi vinter. Avstanden kan altså ikke være grunnen. # Hvilken årstid har vi når vi er nærmest? # a_avst
23 # Hvorfor varmer sola bedre når den står høyt? # Lyset treffer bakken brattere og samles # Da er sola mye nærmere jorda ~ Avstanden er den samme morgen og middag.|Da brenner sola sterkere ~ Sola er like sterk hele dagen.|Da er det færre skyer # Når lyset kommer på skrå, sprer det seg over et større område. Da blir det mindre varme på hver flekk. # Lys med en lommelykt rett ned og så på skrå. Hva skjer med flekken?
23 # Hva er årstiden i Australia når vi har jul i Norge? # Sommer # Vinter ~ De bor på den andre halvkula. Der er det motsatt.|Vår|Høst # Når Nordpolen heller bort fra sola, heller Sørpolen mot den. I Australia feirer mange jul på stranda. # Hvilken halvkule heller mot sola i desember?
23 # Hva betyr **jevndøgn**? # Dag og natt er like lange # Sola er oppe hele døgnet ~ Det heter midnattssol.|Det er like varmt dag og natt|Alle døgn er 24 timer lange # Det skjer to ganger i året, rundt 20. mars og 22. september. # Hva er «jevnt» i døgnet?
34 # Begge lyktene lyser like sterkt. Hvor blir det varmest på hver liten flekk av bakken? # Ved A, for lyset er samlet # Ved B, for lyset dekker mer ~ Lyset må deles på et større område, så hver flekk får mindre.|Like varmt, for lyktene er like|Ved B, for lyset har gått lengst # Ved B kommer lyset på skrå og spres utover. Slik er det med sola om vinteren. # Hvor er flekken minst? # a_lommelykt
34 # Hva forteller tabellen om stedene? # Jo lenger nord, jo større forskjell på dagene # Jo lenger nord, jo mindre forskjell på dagene ~ Sammenlign Tromsø og ekvator.|Det er like mye dagslys overalt i juni|Ved ekvator er det mørkt i desember # Ved ekvator er dagen 12 timer hele året. I Tromsø går den fra 0 til 24 timer. # Regn ut forskjellen mellom juni og desember for hvert sted. # a_ster
34 # I hvilken måned er det omtrent like mye dagslys som i april? # August # Oktober|Mai ~ Mai har 17,5 timer, april har 15.|Februar ~ Februar har bare 9,5 timer. # Begge har omtrent 15 timer. Året er nesten likt på hver side av juni. # Les av søylen for april, og let etter en like høy. # a_lys
34 # Hvilken bane følger sola 21. desember i Oslo? # Den laveste # Den høyeste ~ Den er for 21. juni.|Den midterste ~ Den er for jevndøgn.|Ingen, sola kommer ikke opp ~ I Oslo kommer den opp. I Tromsø er det mørketid. # Om vinteren tar sola en kort og lav tur over himmelen i sør. # Hvor høyt står sola midt på dagen rundt jul? # a_sol
45 # Sola står høyest i juni. Hvorfor er det likevel ofte varmest i juli? # Hav og land trenger tid på å bli varme # Jorda er nærmest sola i juli ~ Jorda er lengst fra sola i juli.|Jordaksen heller mest i juli ~ Aksen heller like mye hele året.|Dagene blir lengre etter juni ~ De blir kortere etter 21. juni. # Også etter 21. juni får vi mer varme enn vi mister. Derfor fortsetter havet og bakken å bli varmere en stund til. # En kjele blir ikke varm med en gang du skrur på plata.
45 # Hva ville skje hvis jordaksen sto helt rett og ikke hellet? # Vi ville ikke fått årstider # Vi ville fått dobbelt så varme somrer ~ Uten helling kommer det ingen sommer.|Det ville aldri blitt natt ~ Natt kommer av at jorda snurrer.|Jorda ville falle inn i sola # Da ville sola stått like høyt hver dag, og dagen ville vært 12 timer overalt hele året. # Hva er det hellingen gjør?
45 # I Tromsø er det midnattssol i juni, men likevel ikke like varmt som i Spania. Hvorfor? # Sola står lavere i Tromsø # Tromsø er mye lenger fra sola ~ Forskjellen er helt uten betydning.|Sola er oppe kortere i Tromsø ~ Den er oppe hele døgnet!|Det er vinter i Tromsø i juni # Lyset kommer mer på skrå og sprer seg. Det hjelper at sola er oppe lenge, men høy sol varmer mest. # Hvor bratt treffer lyset?
45 # Hvorfor har vi skuddår hvert fjerde år? # Jorda bruker 365 døgn og omtrent 6 timer rundt sola # Jorda snurrer saktere hvert fjerde år|Månen trenger en ekstra dag|Februar er for kort til å telle # 6 timer fire ganger blir 24 timer, altså ett ekstra døgn. Det legger vi til som 29. februar. # Hva blir 6 timer ganger 4?
5 # En elev sier: «Det er varmest om sommeren fordi jorda er nærmest sola da.» Hvilket argument viser best at det er feil? # Australia har vinter når vi har sommer # Sola er gul både sommer og vinter|Det kan regne om sommeren også|Sommerferien varer i åtte uker # Var det avstanden, måtte hele jorda ha hatt sommer samtidig. Men nord og sør har motsatte årstider. # Hva ville avstanden bety for Australia?
5 # Søylene viser dagslyset i Oslo den 21. i hver måned. Omtrent hvor mye er det den **5. mai**? # Mellom 15 og 17,5 timer # Under 12 timer ~ 5. mai er etter jevndøgn, så dagen er lengre enn 12 timer.|Nøyaktig 19 timer ~ Det er på det lengste, i juni.|Over 20 timer # 5. mai ligger mellom 21. april (15 timer) og 21. mai (17,5 timer). # Mellom hvilke to søyler ligger datoen? # a_lys
5 # Du skal teste om skrått lys varmer dårligere. Du har to like, svarte papirbiter, to termometre og én lampe. Hva må være likt? # Avstanden til lampen og tiden # Vinkelen på papirbitene ~ Det er den du undersøker. Den skal være forskjellig.|Bare fargen på bordet|Temperaturen til slutt ~ Det er den du måler. # Bare vinkelen skal være forskjellig. Avstand, tid, lampe og papir må være likt. # Hva er det eneste som skal være forskjellig?
`), arP = lesP(`
12 # Jorda går rundt sola på ett år # Jorda går rundt sola på ett døgn
12 # Om sommeren står sola høyt på himmelen # Om sommeren står sola lavt på himmelen
123 # Jordaksen heller samme vei hele året # Jordaksen bytter retning hver årstid
123 # Årstidene kommer av at jordaksen heller # Årstidene kommer av avstanden til sola
234 # Jorda er litt nærmere sola i januar enn i juli # Jorda er mye nærmere sola i juli enn i januar
234 # Australia har sommer når vi har vinter # Australia har sommer når vi har sommer
345 # Skrått lys sprer seg over et større område # Skrått lys samler seg på et mindre område
345 # Ved ekvator er dagen omtrent 12 timer hele året # Ved ekvator er det midnattssol i juni
45 # Uten helling hadde vi ikke hatt årstider # Uten helling hadde vi hatt kortere år
45 # Om sommeren får vi både brattere lys og lengre dager # Om sommeren får vi sterkere lys fordi sola vokser
`);
femte({
  id: "nf5-arstider", kap: "Jorda og verdensrommet", navn: "Året og årstidene", ikon: "🍂", om: "Hvorfor vi har sommer og vinter. Svaret overrasker mange!",
  forklar: () => [
    { t: "I juni kan du lese ute om kvelden. I desember er det mørkt når du går hjem fra skolen. Hvorfor? Mange tror at jorda er nærmest sola om sommeren. Se på tabellen. Stemmer det?", f: FIG.a_avst() },
    { t: "Nei! Jorda er faktisk **nærmest** sola i januar, midt på vinteren. Avstanden er altså **ikke** grunnen til årstidene. Vi må lete etter noe annet." },
    { t: "Her er svaret: **Jordaksen heller.** Og den heller **samme vei hele året**, mens jorda går rundt sola. Se på streken gjennom jorda i alle de fire bildene.", f: F.bilde("jordbanen", { navn: ["akse", "sola", "bane"] }) },
    { t: "I juni heller Nordpolen **mot** sola. Da har vi sommer. I desember er jorda på den andre siden, og Nordpolen heller **bort** fra sola. Da har vi vinter.", f: F.bilde("jordbanen", { navn: ["sommer", "host", "vinter", "var"] }) },
    { t: "Hellingen gjør to ting. For det første får vi **lengre dager** om sommeren. For det andre står sola **høyere**. Sammenlign de tre banene over himmelen.", f: F.bilde("solbane", { navn: ["sommer", "hostvar", "vinter"] }) },
    { t: "Hvorfor varmer høy sol best? Lys med en lommelykt rett ned (A). Flekken er liten, og lyset er samlet. Lys på skrå (B). Flekken blir stor, og hver bit får **mindre lys**.", f: FIG.a_lommelykt() },
    { t: "Dra i dagen, og følg jorda rundt sola. Se på hellingen, solhøyden i Oslo og hvor lenge det er lyst. Finn dagen med lengst og kortest dag!", f: F.sim("arstidsbane", { dag: 60 }) },
    { t: "Når nord heller mot sola, heller sør bort. Derfor har Australia **vinter** når vi har **sommer**. Var avstanden grunnen, måtte hele jorda hatt sommer samtidig." },
    { t: "Husk: **Jorda bruker ett år rundt sola. Årstidene kommer av at jordaksen heller, ikke av avstanden.** Om sommeren får vi lengre dager og brattere lys." }
  ],
  oppgave: blanding(["avqqqqfrgs", "abvksqqqfrt", "sbvkqqqlfrt", "sbkqqqqlfrt", "skqqqqqlfvt"], { a: arD.t, b: arD.s, g: arD.g, v: TEGN5.v, k: TEGN5.s, s: AR.s, l: AR.l, f: AR.f, r: AR.r, q: spm(arQ, "Jordaksen heller samme vei hele året."), t: sanne(arP, "Tenk på hellingen, ikke på avstanden.") }),
  rask: raskAv(`
Tid rundt sola # ett år
Lengste dag i Norge # 21. juni
Korteste dag i Norge # 21. desember
Dag og natt like lange # jevndøgn
Grunnen til årstidene # aksen heller
Sol hele døgnet # midnattssol
Sola kommer ikke opp # mørketid
Jul i Australia # sommer
Ekstra dag hvert fjerde år # skuddår
`)
});

/* ---------- Solsystemet ---------- */
const soD = delene("solsystemet", `
sola # sola # En stjerne. Den lager lys og varme selv
merkur # Merkur # Den minste planeten, og den nærmest sola
venus # Venus # Den varmeste planeten, med en tykk atmosfære
jorda # jorda # Den eneste planeten vi vet at det er liv på
mars # Mars # Den røde planeten, med rust i sanden
asteroidebelte # asteroidebeltet # Et belte av steiner mellom Mars og Jupiter # 2345
jupiter # Jupiter # Den største planeten av alle
saturn # Saturn # Planeten med de store, lyse ringene
uranus # Uranus # Iskjempen som ligger på siden når den snurrer
neptun # Neptun # Planeten lengst fra sola
`, { o: { alt: "Solsystemet med sola til venstre" }, om: "solsystemet", jobb: "Hva er dette?", hva: "Hva er merket med spørsmålstegnet?", stem: "Hva stemmer om det som er merket med spørsmålstegnet?", trykk: x => `Trykk på **${x}**.`, hint: "Merkur, Venus, jorda, Mars, Jupiter, Saturn, Uranus, Neptun. Tell utover fra sola!" });
// Navn, diameter (km), avstand (mill. km), omløpstid, middeltemperatur, type
const PLN = R(`
merkur # Merkur # 4900 # 58 # 88 døgn # 167 # stein
venus # Venus # 12100 # 108 # 225 døgn # 464 # stein
jorda # jorda # 12800 # 150 # 1 år # 15 # stein
mars # Mars # 6800 # 228 # 1,9 år # −65 # stein
jupiter # Jupiter # 143000 # 779 # 12 år # −110 # gass
saturn # Saturn # 120500 # 1430 # 29,5 år # −140 # gass
uranus # Uranus # 51100 # 2870 # 84 år # −195 # is
neptun # Neptun # 49500 # 4500 # 165 år # −200 # is
`).map(([id, navn, d, a, aar, t, type], i) => ({ id, navn, d: +d, a: +a, aar, t, type, i })), PNR = ["første", "andre", "tredje", "fjerde", "femte", "sjette", "sjuende", "åttende"], pf = (p, b = 78) => ({ f: F.planet(p.id, { b, alt: p.navn }), t: stor1(p.navn) });
FIG.s_tab = () => F.tabell([["Planet", "Avstand til sola", "Ett år varer"], ...PLN.slice(0, 6).map(p => [stor1(p.navn), tall(p.a) + " mill. km", p.aar])]);
FIG.s_temp = () => F.tabell([["Planet", "Avstand til sola", "Temperatur"], ["Merkur", "58 mill. km", "167 °C"], ["Venus", "108 mill. km", "464 °C"], ["Jorda", "150 mill. km", "15 °C"], ["Mars", "228 mill. km", "−65 °C"]]);
FIG.s_x = () => F.tabell([["Planet X", "Verdi"], ["Avstand fra sola", "større enn jordas"], ["Overflate", "ingen fast"], ["Tvers over", "143 000 km"]]);
FIG.s_str = () => F.bilde("storrelse", { alt: "Sola og de åtte planetene i riktig størrelse" });
FIG.s_sys = () => F.bilde("solsystemet", { alt: "Solsystemet med sola til venstre" });
const STJ = kurvene(["Stjerne", "Planet", "Måne"], `
0 # Sola # Sola er en stjerne. Den lager lys selv. # 12345
0 # En enorm kule av glødende gass # Slik er stjerner. # 123
0 # Lager sitt eget lys # Det gjør bare stjerner. Planeter og måner skinner fordi de får lys fra en stjerne. # 2345
0 # Polarstjernen # Den er en stjerne langt utenfor vårt solsystem. # 1234
1 # Venus # Venus går i bane rundt sola. # 12345
1 # Jorda # Jorda går i bane rundt sola. # 1234
1 # Mars # Mars går i bane rundt sola. # 123
1 # Neptun # Neptun går i bane rundt sola. # 12345
1 # Går i egen bane rundt sola, og er stor og rund # Slik er planetene. # 345
2 # Går i bane rundt en planet # Slik er månene. # 2345
2 # Månen vår # Den går i bane rundt jorda. # 1234
2 # Titan, som går rundt Saturn # Titan er større enn Merkur, men er en måne fordi den går rundt en planet. # 345
2 # Europa, som går rundt Jupiter # Alt som går rundt en planet, er måner. # 2345
`, { sp: "Stjerne, planet eller måne?", en: t => `**${t}**\n\nHva passer det på?`, hint: "Stjerner lager lys selv. Planeter går rundt en stjerne. Måner går rundt en planet." });
const SO = {
  n: (n, r) => { const i = r.hel(0, 7), p = PLN[i], fra = r.sjanse(.5); return fra || n < 3 ? { type: "valg", sp: `Hvilken planet er nummer **${i + 1}** fra sola?`, valg: r.bland([p, ...r.trekk(PLN.filter(q => q !== p), 3)]).map(q => stor1(q.navn)), svar: stor1(p.navn), hint: "Si navnene i rekkefølge fra sola og utover.", losning: { t: `Merkur, Venus, jorda, Mars, Jupiter, Saturn, Uranus, Neptun. Nummer ${i + 1} er **${p.navn}**.`, f: F.bilde("solsystemet", { navn: [p.id], lys: [p.id] }) } } : { type: "tall", sp: `Hvilket nummer fra sola er **${p.navn}**?`, svar: i + 1, hint: "Begynn med Merkur, som er nummer 1.", losning: `${stor1(p.navn)} er den **${PNR[i]}** planeten fra sola.` }; },
  r: (n, r) => { const k = r.av(n < 3 ? ["a"] : n < 4 ? ["a", "s"] : ["a", "s", "t"]), l = r.trekk(PLN, n < 2 ? 4 : n < 4 ? 5 : 6); if (k === "s") { const m = r.trekk(PLN.filter(p => !["venus", "neptun"].includes(p.id)), n < 4 ? 4 : 5).sort((x, y) => y.d - x.d); return { type: "rekke", sp: "Sorter planetene fra **størst** til **minst**.", svar: m.map(p => pf(p, 54)), hint: "De store gasskjempene er langt ute. Merkur er minst av alle.", losning: { t: m.map(p => `${stor1(p.navn)}: ${tall(p.d)} km tvers over`).join("\n"), f: FIG.s_str() } }; } l.sort((x, y) => x.a - y.a); return { type: "rekke", sp: k === "a" ? "Sorter planetene fra **nærmest** til **lengst** fra sola." : "Sorter planetene etter hvor lenge ett år varer. Begynn med **kortest** år.", svar: l.map(p => pf(p, 54)), hint: k === "a" ? "Merkur er nærmest, og Neptun er lengst unna." : "Jo lenger ut, jo lengre bane og jo saktere går planeten.", losning: l.map(p => `**${stor1(p.navn)}:** ${tall(p.a)} millioner km fra sola, ett år varer ${p.aar.replace("1 år", "ett jordår")}`.replace("ett år varer ett jordår", "ett år")).join("\n") }; },
  t: (n, r) => { const [a, b] = r.trekk(PLN.slice(0, 6), 2).sort((x, y) => y.a - x.a); return { type: "tall", sp: `Hvor mye **lenger** fra sola er ${b === a ? "" : a.navn} enn ${b.navn}?`, fig: FIG.s_tab(), svar: a.a - b.a, enhet: "millioner km", hint: "Finn de to avstandene i tabellen, og trekk fra.", losning: `${tall(a.a)} − ${tall(b.a)} = **${tall(a.a - b.a)}** millioner km.` }; },
  s: (n, r) => { const v = r.av([
    ["Velg en planet som bruker **mer enn 100 år** på én runde rundt sola.", { aar: [100, 200] }, "neptun", "Neptun er lengst ute og bruker 165 år."],
    ["Velg en planet som bruker **kortere tid enn jorda** på én runde rundt sola.", { aar: [.1, .9] }, "venus", "Merkur og Venus er nærmere sola. Banen er kortere, og de går fortere."],
    ["Velg den planeten som går **aller fortest** i banen sin.", { fart: [40, 60] }, "merkur", "Merkur er nærmest sola og suser av gårde i omtrent 47 km i sekundet."],
    ["Velg planeten som bruker omtrent **12 år** på én runde rundt sola.", { aar: [11, 13] }, "jupiter", "Jupiter bruker omtrent 12 år. En på 12 år har altså bare vært med på én Jupiter-runde."],
    ["Velg en planet som er **lenger unna sola enn jorda**, men som bruker mindre enn 3 år på en runde.", { aar: [1.5, 3] }, "mars", "Mars er naboen vår utover. Den bruker 1,9 år."]
  ]); return { type: "sim", sp: v[0], sim: "solsystem", start: { planet: "jorda" }, maal: v[1], riktige: { planet: v[2] }, hint: "Prøv flere planeter, og les av tallene. Hva skjer med tiden når du går utover?", losning: v[3] }; },
  a: (n, r) => { const [p, aar] = r.av([["Mars", 1.9], ["Jupiter", 12], ["Saturn", 29.5]]), k = r.hel(2, 5); return { type: "tall", sp: `${p} bruker **${tall(aar)} jordår** på én runde rundt sola. Hvor mange jordår tar **${k} runder**?`, svar: Math.round(aar * k * 10) / 10, enhet: "år", hint: `Regn ${k} ganger ${tall(aar)}.`, losning: `${tall(aar)} · ${k} = **${tall(Math.round(aar * k * 10) / 10)} jordår**.` }; },
  g: (n, r) => { const st = r.sjanse(.5), l = r.bland(PLN); const ja = l.filter(p => (p.type === "stein") === st).slice(0, n < 3 ? 2 : 3), nei = l.filter(p => (p.type === "stein") !== st).slice(0, n < 3 ? 2 : 3); return { type: "flervalg", sp: st ? "Trykk på alle som er **steinplaneter**, med fast bakke å stå på." : "Trykk på alle de fire store **kjempene** du finner. De har ingen fast bakke.".replace("alle de fire store **kjempene** du finner", "alle som er store **kjemper** av gass eller is"), riktige: ja.map(p => pf(p)), feil: nei.map(p => pf(p)), hint: "Steinplanetene er de fire innerste. Kjempene er de fire ytterste.", losning: "**Steinplaneter:** Merkur, Venus, jorda og Mars.\n**Kjemper:** Jupiter, Saturn, Uranus og Neptun." }; }
};
const soQ = lesQ(`
12 # Hva er sola? # En stjerne # En planet ~ Planeter lager ikke lys selv.|En måne ~ En måne går rundt en planet.|Et stort bål ~ Sola brenner ikke som ved. Den lager energi på en helt annen måte, inne i kjernen. # Sola er en stjerne som mange andre. Den ser stor ut fordi den er så nær oss. # Hva er alle prikkene på nattehimmelen?
12 # Hva er i midten av solsystemet? # Sola # Jorda ~ Det trodde folk i gamle dager.|Månen|Jupiter ~ Den er størst av planetene, men går rundt sola. # Sola er så tung at tyngdekraften dens holder alle planetene i bane. # Hva går planetene rundt? # s_sys
12 # Hvor mange planeter er det i solsystemet vårt? # 8 # 9 ~ Pluto ble regnet med til 2006. Nå kalles den en dvergplanet.|7|10 # Merkur, Venus, jorda, Mars, Jupiter, Saturn, Uranus og Neptun. # Tell navnene på fingrene.
12 # Hvilken planet er størst? # Jupiter # Saturn ~ Den er nest størst.|Jorda|Neptun # Jupiter er elleve ganger så bred som jorda. Den er større enn alle de andre planetene til sammen. # Hvilken er størst på bildet? # s_str
23 # Hvorfor kan vi se Venus og Jupiter på himmelen når det er mørkt? # De blir lyst opp av sola # De lager lys selv ~ Det er det bare stjerner som gjør.|De blir lyst opp av månen ~ Månen får også lyset sitt fra sola.|De brenner sakte opp # Planetene er mørke kuler som kaster sollyset videre til oss, akkurat som månen. # Hvor kommer lyset på månen fra?
23 # Hva holder planetene i bane rundt sola? # Tyngdekraften # Vinden i rommet ~ Det er ikke luft der ute.|Usynlige tråder|Lyset fra sola # Sola trekker på planetene. Samtidig har de stor fart bortover. Derfor går de rundt i stedet for å falle inn. # Hvilken kraft trekker deg mot bakken?
23 # Hva er forskjellen på en planet og en måne? # Månen går i bane rundt en planet # Månen lager lys selv ~ Ingen av dem lager lys selv.|Planeter er alltid kalde|Måner finnes bare rundt jorda ~ Mange andre planeter har også måner. # Planeter går rundt en stjerne. Måner går rundt en planet. # Hva går månen vår rundt?
23 # Hvilke planeter har fast bakke av stein? # De fire innerste # De fire ytterste ~ De er kjemper av gass og is.|Alle åtte|Bare jorda # Merkur, Venus, jorda og Mars er steinplaneter. Du kunne ikke ha stått på Jupiter! # Tenk på hvor romsonder kan kjøre med hjul.
34 # Hva viser tabellen om planetenes år? # Jo lenger fra sola, jo lengre er året # Jo lenger fra sola, jo kortere er året ~ Sammenlign Merkur og Saturn.|Alle planeter har like langt år|Avstanden har ingenting å si # Banen er lengre, og planeten går saktere. Merkur bruker 88 døgn, Saturn nesten 30 år. # Les tabellen ovenfra og ned. # s_tab
34 # Venus er varmere enn Merkur, enda Merkur er nærmest sola. Hvorfor? # Venus har en tykk atmosfære som holder på varmen # Venus er større, og store ting er varme|Venus er egentlig nærmere sola ~ Se på avstandene i tabellen.|Merkur har for mange skyer ~ Merkur har nesten ingen atmosfære. # Atmosfæren til Venus virker som et tykt teppe. Merkur har nesten ingen, så varmen forsvinner. # Hva har Venus rundt seg som Merkur mangler? # s_temp
34 # Hvilken planet er **X** i tabellen? # Jupiter # Mars ~ Mars har fast overflate og er liten.|Venus ~ Venus er nærmere sola enn jorda.|Merkur # 143 000 km tvers over er størst av alle. Ingen fast overflate betyr at det er en gasskjempe. # Hvilken planet er aller størst? # s_x
34 # Hvorfor er tegninger av solsystemet nesten alltid «feil»? # Avstandene er så store at de ikke får plass # Ingen vet hvor planetene er ~ Det vet forskerne svært nøyaktig.|Planetene bytter plass hvert år|Tegnerne har aldri sett rommet # Er jorda så stor som en ert, er sola en ball på over én meter, og den ligger mer enn hundre meter unna. Neptun er flere kilometer borte! # Se på teksten nederst i bildet. # s_sys
45 # Hvorfor finnes det liv på jorda og ikke på Merkur? # Jorda har passe varme, flytende vann og luft # Jorda er størst av planetene ~ Fire planeter er større enn jorda.|Jorda ligger midt i solsystemet ~ Det er sola som er i midten.|Jorda har en måne ~ Også andre planeter har måner. # Vi vet ikke om liv uten flytende vann. Merkur er glovarm om dagen, iskald om natta og har nesten ingen luft. # Hva trenger alt liv?
45 # Planet A bruker 2 år rundt sola, planet B bruker 30 år. Hva kan du si helt sikkert? # B er lengst fra sola # B er størst ~ Omløpstiden sier ingenting om størrelsen.|A er varmest på overflaten ~ Ofte, men ikke alltid. Husk Venus.|A har flest måner # Jo lenger ut, jo lengre tid tar runden. Resten kan vi ikke vite av disse tallene. # Hva henger omløpstiden sammen med?
45 # Hvorfor ser sola så mye større ut enn de andre stjernene? # Den er mye nærmere # Den er den største stjernen som finnes ~ Mange stjerner er mye større.|De andre stjernene er planeter|Den er den eneste som lyser # Mange stjerner er større enn sola, men de er så langt unna at de blir til små prikker. # Hvordan ser en bil ut når den er langt borte?
5 # Forskerne finner en ny planet langt utenfor Neptun. Hva vil du tro om den? # Den er kald og bruker lang tid rundt sola # Den er varm og bruker kort tid rundt sola ~ Langt ute er det lite sollys, og banen er lang.|Den er kald og bruker kort tid rundt sola|Den lyser sterkere enn sola # Mønsteret er at det blir kaldere, og at årene blir lengre, jo lenger ut vi kommer. # Hva skjer med årene og varmen når du går utover?
5 # Dere skal lage solsystemet på skolegården. Jorda er en ert på 1 cm. Hvor bred må sola være? # Litt over 1 meter # 2 cm ~ Sola er mye større enn det.|10 cm ~ Det er omtrent Jupiter!|100 meter # Sola er 109 ganger så bred som jorda. 109 · 1 cm = 109 cm. # Hvor mange jordkloder får plass ved siden av hverandre tvers over sola? Litt over hundre.
5 # En elev sier: «Mars er rød fordi den er glovarm.» Hva sier dataene? # Mars er kald, omtrent 65 minusgrader # Mars er 464 grader varm ~ Det er Venus.|Mars er like varm som jorda|Det går ikke an å måle på Mars ~ Romsonder har målt der i mange år. # Det røde er rust i sanden. Fargen forteller altså ikke at det er varmt. # Finn Mars i tabellen. # s_temp
`), soP = lesP(`
12 # Sola er en stjerne # Sola er en planet
12 # Jorda er den tredje planeten fra sola # Jorda er den første planeten fra sola
123 # Planetene går i bane rundt sola # Planetene går i bane rundt jorda
123 # Månen går rundt jorda # Månen går rundt Mars
234 # Planeter får lyset sitt fra en stjerne # Planeter lager lyset sitt selv
234 # Venus er varmere enn Merkur # Merkur er den varmeste planeten
345 # Et år på Mars er lengre enn et år på jorda # Et år på Mars er kortere enn et år på jorda
345 # Jupiter har ingen fast bakke å stå på # Jupiter er den største steinplaneten
45 # Tyngdekraften fra sola holder planetene i bane # Uten sola ville planetene fortsatt gått i ring
45 # Stjernene på nattehimmelen er soler langt borte # Stjernene på nattehimmelen er små biter av månen
`);
femte({
  id: "nf5-solsystemet", kap: "Jorda og verdensrommet", navn: "Solsystemet", ikon: "🪐", om: "Sola, de åtte planetene og alt som går i bane.",
  forklar: () => [
    { t: "Du bor på en kule som suser rundt sola i 30 kilometer i **sekundet**. Rundt oss går sju andre planeter. Alt dette kaller vi **solsystemet**. Trykk på planetene, og bli kjent med naboene.", f: F.bilde("solsystemet", { utforsk: true }) },
    { t: "**Sola er en stjerne.** Den lager lys og varme selv. Stjernene du ser om natta, er også soler. De ser ut som små prikker fordi de er så ufattelig langt borte." },
    { t: "**Planeter** går i bane rundt en stjerne. **Måner** går i bane rundt en planet. Ingen av dem lager lys. Vi ser dem fordi de blir lyst opp av sola." },
    { t: "De fire innerste er små **steinplaneter**: Merkur, Venus, jorda og Mars. De fire ytterste er **kjemper** av gass og is, uten bakke å stå på: Jupiter, Saturn, Uranus og Neptun.", f: F.bilde("solsystemet", { navn: ["merkur", "venus", "jorda", "mars", "jupiter", "saturn", "uranus", "neptun"] }) },
    { t: "Slik er størrelsene i forhold til hverandre. Det er plass til 109 jordkloder ved siden av hverandre tvers over sola! Avstandene er så store at de aldri får plass i en bok.", f: F.bilde("storrelse", { navn: true }) },
    { t: "Hvorfor faller ikke planetene inn i sola? **Tyngdekraften** trekker dem innover, men de har stor fart bortover. Til sammen blir det en runde. Uten sola ville de ha fart rett ut i rommet." },
    { t: "Trykk på planetene, og les av hvor lang tid én runde tar. Hva skjer med tiden jo lenger ut du går? Trykk «Spill av» og se hvem som går fortest.", f: F.sim("solsystem", { planet: "mars" }) },
    { t: "Er det alltid kaldere lenger ut? Nesten! Men Venus er varmere enn Merkur. Den har en **tykk atmosfære** som holder på varmen, som et teppe.", f: FIG.s_temp() },
    { t: "Husk rekkefølgen: **Merkur, Venus, jorda, Mars, Jupiter, Saturn, Uranus, Neptun.** Jo lenger ut, jo lengre tid tar en runde rundt sola." }
  ],
  oppgave: blanding(["aanrqqqgtv", "abnrgqqqstv", "bjnrgqqqskt", "ajrTqqqskgt", "rsTAqqqqqkt"], { a: soD.t, b: soD.g, j: soD.j, n: SO.n, r: SO.r, T: SO.t, s: SO.s, A: SO.a, g: SO.g, v: STJ.v, k: STJ.s, q: spm(soQ, "Tenk på hvor langt fra sola planeten er."), t: sanne(soP, "Hva går rundt hva?") }),
  rask: raskAv(`
Nærmest sola # Merkur
Varmest av planetene # Venus
Den røde planeten # Mars
Størst av planetene # Jupiter
Planeten med store ringer # Saturn
Lengst fra sola # Neptun
Planeten som ligger på siden # Uranus
Tredje planet fra sola # jorda
Stjernen vår # sola
Går rundt jorda # månen
`)
});
}
