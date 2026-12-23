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
FIG.pl_vann = () => F.soyler([["Mange blader", 30, "gronn"], ["Få blader", 12, "gronn"], ["Ingen blader", 2, "graa"]], { over: true, enhet: "ml vann brukt på ett døgn" });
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
345 # Følg energien fra sola til en potetball. # Sola lyser|Bladet fanger lyset|Bladet lager sukker|Sukkeret går ned i jorda|Poteten lagrer stivelse|Du spiser poteten # Hvor blir sukkeret laget? # Bladene lager sukkeret over jorda, og planten sender det ned og lagrer det i poteten.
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
34 # Tre like greiner står i vann. Hva forteller søylene? # Det meste av vannet går ut gjennom bladene # Det meste av vannet blir igjen i stilken ~ Da ville greina uten blader ha brukt like mye.|Greiner uten blader drikker mest|Alle greinene brukte like mye vann # Greina med mange blader brukte 30 ml, og den uten blader bare 2 ml. Vannet fordamper fra bladene, og da suges nytt vann opp. # Hva er forskjellig på greinene? # pl_vann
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
FIG.bl_nokkel = () => F.tabell([["Plante", "Røtter", "Frø", "Blomst"], ["A", "nei", "nei", "nei"], ["B", "ja", "nei", "nei"], ["C", "ja", "ja, i kongle", "nei"], ["D", "ja", "ja", "ja"]]);
const blK = kurvene(["Vinden sprer frøet", "Dyr sprer frøet"], `
0 # Løvetannfrø med fallskjerm # Det er lett og svever langt.
0 # Lønnefrø med vinge # Vingen får frøet til å snurre og falle sakte.
0 # Bittesmå bjørkefrø med tynne kanter # De er så lette at vinden tar dem.
0 # Geitramsfrø med lange, hvite hår # Hårene fanger vinden. # 2345
1 # Røde rognebær # Fugler spiser bærene, og frøene kommer ut igjen.
1 # Eikenøtter som skjæra eller ekornet gjemmer # Noen nøtter blir glemt og kan spire. # 2345
1 # Borrer med små kroker # De setter seg fast i pels og klær.
1 # Blåbær i et magasug # Reven, bjørnen og fuglene bæsjer ut frøene et annet sted. # 345
1 # Saftige markjordbær # De frister dyr til å spise dem, med frøene på.
`.replace("Blåbær i et magasug", "Modne blåbær"), { sp: "Hvem sprer frøene?", en: t => `**${t}**\n\nHvem sprer frøet?`, alle: (navn, k) => k ? "Hvilke frø blir spredt av **dyr**?" : "Hvilke frø blir spredt av **vinden**?", hint: "Er frøet lett og luftig, eller er det gjemt i noe godt eller klebrig?" });
const BL = {
  g: (n, r) => { const x = r.av(PLANT.filter(p => n > 1 || p.g !== 1)); return { type: "valg", sp: `**${x.navn}**\n\nHvilken gruppe hører planten til?`, fig: F.plante(x.id, { b: 150, alt: x.navn }), valg: PGR, svar: PGR[x.g], hint: "Har den blomster? Har den kongler? Har den verken frø eller blomster?", losning: `${x.navn}: ${x.h}` }; },
  s: (n, r) => { const br = n < 3 ? r.trekk([0, 2, 3], 2) : r.trekk([0, 1, 2, 3], 3), l = br.flatMap(b => r.trekk(PLANT.filter(p => p.g === b), b === 1 ? 1 : 2)), ut = l.length < 4 ? [...l, ...r.trekk(PLANT.filter(p => br.includes(p.g) && !l.includes(p)), 1)] : l; return { type: "sorter", sp: "Hvilken gruppe hører plantene til?", kurver: br.map(b => PGR[b]), ting: r.bland(ut).map(x => [plf(x), br.indexOf(x.g)]), hint: "Moser og bregner har ikke frø. Bartrær har frø i kongler. Blomsterplanter har blomster.", losning: ut.map(x => `**${x.navn}:** ${x.h}`).join("\n") }; },
  f: (n, r) => { const b = r.av([0, 2, 3, 3]), ja = r.trekk(PLANT.filter(p => p.g === b), b === 3 ? 3 : 2), nei = r.trekk(PLANT.filter(p => p.g !== b), n < 3 ? 2 : 3); return { type: "flervalg", sp: b === 3 ? "Trykk på alle som har **blomster**." : b === 2 ? "Trykk på alle som har frøene i **kongler**." : "Trykk på alle som er **moser**.", riktige: ja.map(x => plf(x)), feil: nei.map(x => plf(x)), hint: b === 3 ? "Noen blomster er små og lette å overse, særlig på trær." : "Se på bladene: Er det nåler, eller er planten liten og myk?", losning: [...ja, ...nei].map(x => `**${x.navn}:** ${x.h}`).join("\n") }; },
  r: rekkene(`
123 # Sorter fra blomst til ny plante. # Blomsten åpner seg|En humle kommer med pollen|Frøet blir til i fruktknuten|Frøet blir spredt|Frøet spirer i jorda # Hva må skje før det kan bli et frø? # Først blir blomsten pollinert, så blir det frø. Frøet spres og spirer til en ny plante.
234 # Sorter det som skjer når en bønne spirer. # Bønna suger opp vann|Rota vokser ut og ned|Stengelen skyver seg opp|De grønne bladene åpner seg|Planten lager sin egen mat # Hva må planten feste seg med først? # Rota kommer først. Da får planten feste og vann. Så strekker den seg mot lyset.
345 # Følg pollenet fra blomst til frø. # Pollen lages i støvknappen|Pollen fester seg i pelsen på humla|Humla flyr til en ny blomst|Pollen lander på arret|Pollenet vokser et rør ned til frøemnet|Det blir et frø # Hvor blir pollenet laget? # Å føre pollenet til arret heter pollinering. Når det når frøemnet og smelter sammen med eggcellen, skjer befruktningen.
45 # Et eple: Sorter det som skjer. # Epleblomsten åpner seg|Blomsten blir pollinert|Kronbladene faller av|Fruktknuten sveller|Eplet er modent med frø inni # Eplet kommer etter blomsten. Hva må skje først? # Uten pollinering blir det ikke noe eple. Når frøene er på vei, trenger ikke blomsten kronbladene lenger.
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
    { t: "En humle summer rundt i hagen. Den er ute etter søt nektar. Men uten å vite det gjør den en viktig jobb for blomstene. Trykk på delene, og finn ut hvordan blomsten er bygd.", f: F.bilde("blomst", { utforsk: true }) },
    { t: "**Pollenet** lages i støvknappene. Det fester seg i pelsen på humla og blir med til neste blomst. Der setter det seg på det klebrige **arret**. Nå er blomsten **pollinert**.", f: F.bilde("pollinering", { navn: ["bie", "stovknapp", "arr"] }) },
    { t: "Pollenet vokser et tynt rør ned til **frøemnet**. Når de to cellene smelter sammen, begynner et **frø** å vokse. Fruktknuten rundt kan bli til en frukt, som et eple.", f: F.bilde("pollinering", { navn: ["pollenror", "froemne"], lys: ["pollenror", "froemne", "arr"] }) },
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
}
