/* Kunst og håndverk, 6. trinn, del 2: stereotypier, skrift, infografikk og reklame. Hjelperne er de samme som i kunst-6.js. */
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

/* ---------- Kunstverk ---------- */
const VERK = (id, o = {}) => F.kunstverk(id, { maks: 330, tittel: true, ...o }), LITE = (id, alt) => ({ f: F.kunstverk(id, { liten: true, maks: 170, alt: alt || F.KUNST[id].alt }) });
FIG.verk = id => VERK(id);

/* ---------- Bryte stereotypier ---------- */
const stUts = kurvene(["Stereotypi", "Om én bestemt person", "Noe vi kan telle"], `
0 # «Gutter er ikke glad i å tegne» # Påstanden gjelder alle gutter, og den stemmer ikke. # 12345
0 # «Jenter kan ikke bruke sag» # Hva du kan, kommer an på hva du har øvd på. # 12345
0 # «Gamle mennesker forstår ikke datamaskiner» # Mange gamle programmerer, og alle er ulike. # 12345
0 # «Folk som bor på landet, kjører traktor» # Noen gjør det, de fleste ikke. # 2345
0 # «Kunstnere er alltid rotete og lever av luft» # Kunstnere er like forskjellige som andre. # 345
0 # «Alle nordmenn er født med ski på beina» # Det sies ofte for moro skyld, men det er en forenkling av en hel gruppe. # 2345
0 # «Menn vil ikke ha rosa klær» # Farger er for alle, og motene skifter. # 345
1 # «Yusuf liker å brodere» # Setningen gjelder bare Yusuf. # 12345
1 # «Bestemoren til Thea spiller dataspill» # Vi får vite noe om én person. # 12345
1 # «Læreren vår har malt bildet på veggen» # Det er én person og ett bilde. # 1234
1 # «Ingrid vil heller sage enn sy» # Det sier noe om Ingrid, og ikke om jenter. # 2345
1 # «Broren min danser ballett» # Det gjelder broren. # 12345
2 # «I denne reklamen er det sju menn og to kvinner» # Det kan alle som ser reklamen, telle selv. # 12345
2 # «I filmen snakker jenta i 20 av 90 minutter» # Det kan måles med klokke. # 2345
2 # «Halvparten av bildene i boka viser barn» # Tell bildene og se. # 1234
2 # «På forsiden er det bare unge mennesker» # Det kan du se etter. # 345
`, { sp: "Hva slags utsagn er dette?", en: t => `${t}\n\nHva slags utsagn er det?`, alle: k => k === "Stereotypi" ? "Hvilke er **stereotypier**?" : k === "Noe vi kan telle" ? "Hvilke kan vi **telle eller måle** oss fram til?" : "Hvilke gjelder **én bestemt person**?", hint: "Hvem gjelder setningen for: alle i en gruppe, eller én? Kan den sjekkes?" });
const stGrep = kurvene(["Bytte om", "Utvide", "Overdrive", "Ta bort"], `
0 # Gutten er prinsessen som blir reddet, og jenta er ridderen # Rollene har skiftet plass. # 12345
0 # I vaskemiddelreklamen vasker far, mens mor sover på sofaen # Det vanlige er snudd rundt. # 12345
0 # Bestemor står på rullebrettet, og barnebarnet strikker # Alder og aktivitet har skiftet plass. # 12345
0 # På plakaten bærer hun kofferten, og han holder blomsten # De to har fått hverandres oppgave. # 2345
1 # Brannbilen kjøres av folk med ulik alder, kropp og kjønn # Flere får plass i bildet. # 12345
1 # Verkstedplakaten viser ti ulike hender med verktøy # Ingen bestemt type menneske er «den vanlige». # 12345
1 # Lekekatalogen har alle slags barn på alle sidene # Ingen side er bare for noen. # 2345
2 # En kjempestor muskelmann løfter en bitte liten tekopp # Det blir så mye at vi ler, og oppdager mønsteret. # 2345
2 # Alt på bildet er rosa: hunden, maten, veien og månen # Overdrivelsen gjør at vi spør: Hvorfor er alt til jenter rosa? # 2345
2 # Superhelten har så stor kappe at hun snubler i den # Det overdrevne gjør det kjente rart. # 345
3 # Figurene er enkle former uten hår, klær og kjønn # Da må vi selv tenke oss hvem de er. # 345
3 # Leketøyet står på hvit bunn, uten jente eller gutt # Ingen får beskjed om at leken ikke er for dem. # 2345
3 # Yrkesplakaten viser bare hendene og arbeidet # Vi ser hva som gjøres, og ikke hvem som «skal» gjøre det. # 345
`, { sp: "Kunstnere kan bryte en stereotypi på ulike måter. Sorter grepene.", en: t => `**${pkt(t)}**\n\nHvilket grep er brukt for å bryte stereotypien?`, alle: k => `Hvor er grepet **«${k.toLowerCase()}»** brukt?`, hint: "Bytte om: rollene skifter plass. Utvide: flere får være med. Overdrive: så mye at det blir rart. Ta bort: ingen er vist." });
const stBegr = begreper(`
stereotypi # en forenklet idé om hvordan alle i en gruppe er # 12345
kjønnsroller # det folk venter av jenter og gutter # 12345
fordom # å dømme noen før du kjenner dem # 2345
norm # en regel mange følger uten at den er skrevet ned # 345
parodi # å herme og overdrive for å få folk til å le eller tenke # 345
å representere # å være med og bli vist fram # 45
målgruppe # dem et bilde eller en reklame er laget for # 2345
rolle # den oppgaven noen har i et bilde eller en fortelling # 12345
mønster # noe som går igjen når du teller mange bilder # 1234
`);
const stTelle = (n, r) => { const T = [["snakker mest i ti barnefilmer", "Hvem har flest replikker?", "replikker"], ["er på forsiden av tjue ukeblader", "Hvem er på forsiden?", "forsider"], ["har verktøy i hendene i en bok om yrker", "Hvem har verktøy i hendene?", "bilder"], ["er helter i femten tegneserier", "Hvem er helten?", "helter"]], [om, tit, enh] = r.av(T), a = r.hel(n < 3 ? 4 : 11, n < 3 ? 12 : 28), b = r.hel(1, a - 2), c = r.hel(1, 4), l = r.bland(["Menn", "Kvinner"]), D = [[l[0], a], [l[1], b], ["Andre figurer", c]], fig = F.infografikk({ slag: "soyler", data: D, tittel: tit }), sum = a + b + c, S = r.av(n < 3 ? [0, 1] : n < 5 ? [0, 1, 2] : [1, 2, 3]);
  const O = "Tallene er laget for oppgaven. ";
  if (S === 1) return regnut(`En klasse har undersøkt hvem som ${om}. De to høyeste søylene er ${a} og ${Math.max(b, c)}. Hvor stor er **forskjellen**?`, a - Math.max(b, c), "", "Trekk det minste tallet fra det største.", `${a} − ${Math.max(b, c)} = **${a - Math.max(b, c)}**. ${O}Når du teller, kan du vise et mønster som ellers er lett å overse.`, [[a + Math.max(b, c), "Da har du lagt sammen."]], { fig });
  if (S === 0) return { type: "valg", sp: `En klasse har undersøkt hvem som ${om}. Hva kan de si?`, fig, svar: `Det er flest ${l[0].toLowerCase()} i det vi har telt`, feil: [`${l[1]} kan ikke ${enh === "bilder" ? "bruke verktøy" : "være helter"}`, `Det er slik i alle bøker, blader og filmer`, `Det er flest ${l[1].toLowerCase()} i det vi har telt`], hint: "Hva viser søylene, og hva viser de ikke?", losning: `${O}De har bare undersøkt et utvalg. De kan si hva de fant der, men ikke hvordan alt er.` };
  if (S === 2) return regnut(`En klasse har undersøkt hvem som ${om}. De telte ${sum} ${enh === "helter" ? "helter" : enh === "replikker" ? "stemmer" : "figurer"} i alt. ${b} av dem var ${l[1].toLowerCase()}. Hvor mange var **ikke** ${l[1].toLowerCase()}?`, sum - b, "", "Trekk fra det du vet.", `${sum} − ${b} = **${sum - b}**. ${O}`, [[a, `Du har glemt «andre figurer».`]], { fig });
  return { type: "valg", sp: "Klassen vil vite **hvorfor** det er slik. Hva må de gjøre?", fig, svar: "Undersøke mer, for eksempel spørre dem som laget det", feil: ["Telle de samme bildene én gang til på samme måte", "Gjøre den høyeste søylen enda høyere i diagrammet", "Se på fargene i diagrammet og gjette ut fra dem"], hint: "Kan en søyle fortelle om årsaken?", losning: "Telling viser **at** det er en forskjell. For å finne ut hvorfor, må du bruke andre kilder." }; };
const stTidL = [["Laura Herford blir tatt opp på akademiet i London", 1860], ["Kunstakademiet i Stockholm får egen avdeling for kvinner", 1864], ["Tegneskolen i Kristiania får egne kurs for kvinner", 1870], ["Kunstskolen for Kvinder åpner i København", 1888], ["Kunstakademiet i Paris åpner for kvinner", 1897], ["Kunstakademiet i Berlin tar inn kvinner", 1919], ["Linda Nochlin spør hvorfor så få kvinner er kjent som store kunstnere", 1971]];
const stTid = (n, r) => { const l = r.trekk(stTidL, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); if (n > 2 && r.av([0, 1])) { const [a, b] = [l[0], l[l.length - 1]]; return regnut(`${a[0]} i ${a[1]}. ${b[0]} i ${b[1]}.\n\nHvor mange år er det mellom?`, b[1] - a[1], "år", "Trekk det minste årstallet fra det største.", `${b[1]} − ${a[1]} = **${b[1] - a[1]} år**. Reglene ble ikke forandret samtidig overalt.`); } return { type: "rekke", sp: "Sett i rekkefølge fra **først** til **sist**.", svar: l.map(x => x[0]), hint: "London var først av akademiene her. Berlin kom etter første verdenskrig.", losning: l.map(x => `${x[1]}: ${x[0]}.`).join("\n") }; };
const stQ = lesQ(`
12 # Hvorfor kan en stereotypi være et problem? # Den kan få noen til å tro at noe ikke er for dem # Den gjør at bildet får for mange farger og former|Den gjør at alle får de samme lekene til jul|Den gjør at bildene blir for dyre å trykke # Ser du aldri noen som ligner deg gjøre en ting, kan du begynne å tro at du ikke kan. # Hva skjer hvis bare én type mennesker er på plakaten?
12 # Klassen skal lage plakat for sløydklubben. Hvem bør være med på bildet? # Ulike elever som arbeider med verktøy # Bare de tre guttene som er best til å sage|Bare lærere, for elever kan bli distrahert|Ingen elever, bare en lang liste med regler # Bildet forteller hvem som er velkommen. # Hvem er klubben for?
12 # En lekebutikk har én hylle merket «for jenter» og én «for gutter». Hva kan butikken gjøre for å bryte mønsteret? # Sortere lekene etter hva de er, som «bygge» og «tegne» # Male begge hyllene i den samme lyse fargen|Bytte plass på de to hyllene hver mandag|Skrive skiltene med større bokstaver # Da velger du etter hva du liker, og ikke etter hvem du er. # Hva handler leken om?
123 # Da Laura Herford søkte på kunstakademiet i London, skrev hun bare forbokstavene foran etternavnet. Hvorfor hjalp det? # De så ikke at det var en kvinne som søkte # De trodde hun kom fra et annet land|Lange navn ble strøket fra søknaden|Skjemaet hadde bare plass til få bokstaver # Hun ble tatt opp i 1860 fordi arbeidene hennes var gode nok. Stereotypien stoppet andre, men ikke henne. # Hva kunne de ha gjettet av fornavnet?
234 # Se på bildet av Christian Krohg fra 1880-årene. Hva har kunstneren valgt å gjøre **viktig**? # En stille stund med hverdagsarbeid hjemme # En stor seier i en krig ute på havet|En rik familie som viser fram huset sitt|En fest der alle ser på oss og smiler # Arbeid hjemme ble sett på som lite viktig, men her fyller det hele bildet. # Hva gjør de to med hendene? # verk:haaret_flettes
234 # Marie Høeg og Bolette Berg i Horten fotograferte seg selv i lek med klær og roller rundt år 1900. Hva utfordret de? # Hva folk ventet av kvinner # Hvor lenge et bilde måtte belyses|Hvordan et kamera måtte bygges|Hva det kostet å gå til fotografen # Bildene var private og ble kjent lenge etter at de døde. # Hvordan skulle en «ordentlig dame» se ut den gangen?
234 # Cindy Sherman tar bilder av seg selv forkledd som mange ulike typer mennesker. Hva får bildene oss til å tenke på? # Hvor fort vi bestemmer hvem noen er ut fra klær og sminke # Hvor viktig det er å ha et dyrt kamera med god linse|Hvor mange klesplagg det er plass til i et vanlig skap|Hvor vanskelig det er å ta et skarpt bilde av seg selv # Hun er den samme personen hele tiden, men vi leser henne ulikt. # Er det personen eller klærne som forandrer seg?
234 # Du vil lage en tegneserie uten stereotypier. Hva er lurt? # La hver figur få noe eget, som en vane eller en drøm # Gi alle figurene akkurat samme hår, klær og ansikt|Bare tegne dyr, for dyr kan aldri være stereotype|La den ene figuren forklare de andre hvem de er # En stereotyp figur er bare «gutten» eller «gamlingen». En ekte figur har flere sider. # Hva gjør en person til mer enn «en av dem»?
345 # Linda Nochlin spurte i 1971 hvorfor ingen kvinner var kjent som «store kunstnere». Hva var svaret hennes? # Skolene og reglene hadde stengt dem ute # Kvinner hadde ikke hatt lyst til å male|Kvinner hadde bare laget bilder av blomster|Museene hadde glemt nøkkelen til lageret # Hun så ikke etter feil hos kunstnerne, men på hvem som fikk lære, stille ut og selge. # Hva måtte man gjennom for å bli kjent?
345 # Gruppa Guerrilla Girls i New York bruker gorillamasker og teller hvem museene viser. Hvorfor passer det å **telle**? # Tall er vanskelige å bortforklare # Tall er finere enn bilder på en vegg|Tall trenger ingen kilde eller årstall|Tall gjør at ingen trenger å tenke mer # Maskene gjør at folk ser på tallene og ikke på hvem de er. # Hva kan motparten si hvis du bare sier «det er for få»?
345 # Far lager middag i en reklame, brenner alt og må reddes av mor. Bryter reklamen en stereotypi? # Nei, den gjentar at menn ikke kan lage mat # Ja, for en mann står foran komfyren|Ja, for alle reklamer med mat er nye|Nei, for det er ikke lov å vise middag # Det er ikke nok å bytte plass. Se også på hvordan personen blir vist. # Hva får vi vite om far?
345 # To figurer er på en filmplakat: Han står foran og ser rett på oss. Hun står liten bak og ser på ham. Hvilke virkemidler gjør ham viktigst? # Plassering, størrelse og blikk # Papir, ramme og trykkfarge|Årstall, tittel og pris|Lyd, bevegelse og musikk # Slike virkemidler kan fortelle hvem som bestemmer, uten et eneste ord. # Hva er ulikt i måten de er tegnet på?
45 # En elev vil bryte en stereotypi ved å overdrive den. Hva må eleven passe på? # At ingen blir ledd av, men at det er ideen vi ler av # At bildet blir så stort at det ikke får plass på veggen|At alle fargene i bildet blir brukt like mange ganger|At det ikke er noen tekst, for tekst ødelegger parodien # Parodi som tråkker på folk, gjør stereotypien sterkere i stedet for svakere. # Hvem ler, og av hva?
45 # Broderi og veving ble lenge kalt «håndarbeid», mens maleri ble kalt «kunst». Hva sier det oss? # Det folk mener er kunst, påvirkes av hvem som lager det # Veving er lettere å lære enn å male med oljefarger|Maling varer lenger enn tråd i alle museer|Broderi ble oppfunnet lenge etter maleriet # I dag viser kunstmuseer store arbeider i tekstil. # Hvem gjorde mest av hver ting?
5 # Hvordan kan du best **prøve** om bildet ditt bryter stereotypien? # Spørre noen hva de ser, før du forklarer # Forklare det grundig og spørre om de er enige|Henge det høyt, så ingen kan ta på det|Sammenligne det med ditt eget forrige bilde # Sier de noe annet enn du ventet, har du lært noe om bildet. # Når får du et ærlig svar?
5 # Et kunstmuseum vil vise flere sider av historien. Hvilket tiltak endrer **mest**? # Lete i lageret etter kunst som har vært lite vist # Male veggene i utstillingen i en ny farge|Flytte de mest kjente bildene til en annen sal|Trykke de samme bildene på flere postkort # Mange verk av kvinner og av folk utenfor de store byene har ligget på lager. # Hva får vi se som vi ikke har sett før?
`);
const stP = lesP(`
12 # En stereotypi gjelder en hel gruppe. # En stereotypi gjelder bare én person.
12 # Alle kan like både sløyd og søm. # Sløyd passer bare for noen.
12 # Farger er for alle. # Noen farger er bare for jenter.
123 # Et bilde kan være med på å bryte en stereotypi. # Et bilde kan aldri forandre hva folk tenker.
234 # Vi kan telle for å finne mønstre i bilder. # Et mønster i bilder kan ikke undersøkes.
234 # Den som er størst i bildet, virker ofte viktigst. # Størrelsen i et bilde sier aldri noe om hvem som er viktig.
345 # Å bytte roller er ikke alltid nok. # Å bytte roller bryter alltid en stereotypi.
345 # Reglene for hvem som fikk gå på akademi, ble endret til ulik tid i ulike land. # Alle akademier åpnet for kvinner samme år.
45 # Tellingen din gjelder bare det du har telt. # Teller du ti bøker, vet du hvordan alle bøker er.
`);
const stRek = rekkene(`
234 # Du skal lage et bilde som bryter en stereotypi. Hva er rekkefølgen? # Finn et bilde med faste roller|Skriv ned hva bildet får deg til å tro|Velg et grep: bytte, utvide, overdrive eller ta bort|Lag det nye bildet|Vis det til noen og spør hva de ser # Hva må du vite før du kan velge grep? # Finne → beskrive → velge grep → lage → prøve.
345 # Klassen vil undersøke om skolens plakater viser ulike mennesker. Hva er rekkefølgen? # Bli enige om hva dere skal telle|Gå rundt og sett streker i en tabell|Regn sammen|Lag et diagram|Foreslå hva som kan bli bedre # Hva skjer hvis dere begynner å telle uten å være enige? # Når alle teller det samme på samme måte, kan dere stole på tallene.
`);
const stLag = tegnsel([
  { g: "1234", sp: "Tegn en **superhelt som ikke ligner** på dem du har sett før. Hvilken kraft har helten?", o: { format: "staaende", farger: ["svart", "rød", "blå", "grønn", "gul"] }, sjekk: ["Helten er ikke lik en kjent figur", "Kraften kan sees i tegningen", "En annen kan si noe om hvem helten er som person"], hint: "Hvor gammel er helten? Hva er helten redd for? Hva har helten i lomma?", los: "Se på de andre sine helter også. Hva har de felles, og hva var ingen kommet på?" },
  { g: "345", sp: "Tegn **hendene** til en som gjør et arbeid. Ikke vis ansikt eller klær som røper hvem det er.", o: { format: "liggende", farger: ["svart", "brun", "oransje"] }, sjekk: ["Vi ser hva hendene gjør", "Ingenting sier om det er en dame eller en mann", "Verktøyet eller materialet er tydelig"], hint: "Bruk din egen hånd som modell. Tegn formene i store trekk først.", los: "Vis tegningen og spør: «Hvem ser du for deg?» Svaret kan fortelle hvilke forestillinger vi bærer på." }
]);
sjette({
  id: "kh6-stereotypier", kap: "Kunst som sier noe", navn: "Bryte stereotypier", ikon: "🎭", om: "Bilder som får oss til å tenke nytt om hvem som kan hva.",
  forklar: () => [
    { t: "En **stereotypi** er en forenklet idé om at alle i en gruppe er like. «Gutter er ikke glad i å tegne» er en. Kjenner du noen den ikke stemmer for?" },
    { t: "Bilder kan gjenta en stereotypi så ofte at vi slutter å legge merke til den. Da hjelper det å **telle**: Hvem er med, og hva gjør de?", f: F.infografikk({ slag: "soyler", data: [["Handler", 14], ["Ser på", 5], ["Er borte", 9]], tittel: "Kvinner i ti filmer (oppdiktede tall)" }) },
    { t: "Stereotypier har vært **regler** også. Laura Herford søkte på kunstakademiet i London med bare forbokstavene foran etternavnet. Hun kom inn i 1860. Paris åpnet først i 1897.", f: F.infografikk({ slag: "tidslinje", data: [["London", 1860], ["Kristiania", 1870], ["København", 1888], ["Berlin", 1919]], tittel: "Kvinner får undervisning på kunstskolene" }) },
    { t: "Størrelse, plassering og blikk forteller hvem som er viktig. Christian Krohg lot en **stille stund hjemme** fylle hele lerretet.", f: VERK("haaret_flettes") },
    { t: "Fire grep kan bryte en stereotypi: **bytte om** rollene, **utvide** så flere er med, **overdrive** til det blir rart, eller **ta bort** det som røper hvem det er." },
    { t: "Pass på: En far som brenner middagen i en reklame, bryter ikke stereotypien. Han **gjentar** den. Se alltid på *hvordan* personen blir vist." },
    { t: "**Lag selv:** Finn en reklame eller et bokomslag med faste roller. Skriv ned hva det får deg til å tro. Velg ett av de fire grepene, og lag bildet på nytt som collage eller foto på 90 minutter. Spør om lov før du tar bilde av noen. Du har lyktes når en annen kan si **hva du har forandret**." }
  ],
  oppgave: blanding(["uuvgGboqqpL", "uvgGbotqqpL", "ugGfotTrqqqpL", "ugGftTTrqqqpL", "ugfFtTTrqqqpL"], { u: stUts.s, v: stUts.v, F: stUts.f, g: stGrep.v, G: stGrep.s, f: stGrep.f, b: stBegr.p, o: stBegr.o, t: stTid, T: stTelle, q: spm(stQ), p: sanne(stP, "Skill mellom alle i en gruppe og én person."), r: stRek, L: stLag }),
  rask: raskAv(`
Alle i gruppa er like # stereotypi
Det folk venter av deg # rolle
Herme og overdrive # parodi
Å dømme på forhånd # fordom
Uskrevet regel # norm
Den reklamen er for # målgruppe
Rollene skifter plass # bytte om
Flere får være med # utvide
Så mye at det blir rart # overdrive
Sette strek for hver # telle
`)
});

/* ---------- Skrift ---------- */
const SATS = F.skrift.sats, SFLERE = { grotesk: "Grotesk", antikva: "Antikva", blokk: "Antikva med brede seriffer", hand: "Håndskrift", plakat: "Smal, fet grotesk", pynt: "Pyntet skrift" };
const TEKSTER = [["Verkstedet er åpent hver", "onsdag klokka fem. Ta med", "noe som er gått i stykker,", "så hjelper vi deg med å", "reparere det."], ["Regnet hadde stoppet da vi", "kom fram til hytta. Døra", "sto åpen, og på bordet lå", "det et brev med navnet", "mitt på."], ["Bland mel, salt og vann til", "en myk deig. La den hvile", "under et klede i en halv", "time før du kjevler den", "ut."], ["Museet har åpent hele", "sommeren. Barn går gratis,", "og hver lørdag kan du", "prøve å trykke din egen", "plakat."]];
const BSTR = (slag, k) => { const stil = slag === "pynt" ? "pynt" : slag === "hand" ? "hand" : "grotesk"; return Math.min(...TEKSTER[k].map(t => 282 / F.skrift.bredde(slag === "versal" ? t.toUpperCase() : t, stil) * 100), 20); };
const BLOKK = (slag, k = 0, o = {}) => F.svg(330, 176, `<rect x="1" y="1" width="328" height="174" rx="6" fill="#fffdf6" stroke="#8889"/>` + (slag === "bunn" ? [...Array(40)].map((_, i) => `<circle cx="${24 + (i * 71) % 282}" cy="${24 + (i * 43) % 128}" r="${10 + i * 7 % 13}" fill="${["#e4572e", "#2f7fc1", "#f2c230", "#3a9d6a"][i % 4]}" opacity=".75"/>`).join("") : "") + TEKSTER[k].map((t, i) => SATS(slag === "versal" ? t.toUpperCase() : t, slag === "midt" ? 165 : 24, slag === "tett" ? 58 + i * 15 : 40 + i * 27, BSTR(slag, k), slag === "pynt" ? "pynt" : slag === "hand" ? "hand" : "grotesk", slag === "blek" ? "#d9d4c4" : "#1d1a2f", { a: slag === "midt" ? "middle" : "start" })).join(""), { alt: "En tekst på et ark", maks: 330, ...o });
const SFEIL = { tett: ["Linjene står for tett", "Da finner ikke øyet starten på neste linje. Litt luft mellom linjene hjelper."], blek: ["For liten kontrast til bunnen", "Lys grå bokstaver på lyst papir er vanskelige å se. Gjør teksten mørkere."], versal: ["Alt er skrevet med store bokstaver", "Store bokstaver danner like høye blokker. I lengre tekster er små bokstaver lettere å lese."], pynt: ["Skriften er for pyntet til en lang tekst", "Pyntet skrift kan passe i en kort tittel, men ikke i hele avsnitt."], bunn: ["Bakgrunnen er for urolig", "Mønsteret bråker bak bokstavene. Legg en rolig flate under teksten."] };
const skFeil = (n, r) => { const k = r.av(Object.keys(SFEIL)), f = r.trekk(Object.keys(SFEIL).filter(x => x !== k), 3); return { type: "valg", sp: "Hva gjør denne teksten vanskelig å lese?", fig: BLOKK(k, r.hel(0, 3)), svar: SFEIL[k][0], feil: f.map(x => SFEIL[x][0]), hint: "Sammenlign med en side i en bok du liker å lese. Hva er annerledes?", losning: { t: SFEIL[k][1], f: BLOKK("god", 0) } }; };
const skBest = (n, r) => { const f = r.trekk(Object.keys(SFEIL), 2 + (n > 2)), k = r.hel(0, 3); return { type: "valg", sp: "Hvilken utgave er **lettest** å lese for flest mulig?", svar: { f: BLOKK("god", k) }, feil: f.map(x => ({ f: BLOKK(x, k) })), liten: true, hint: "Se etter god kontrast, enkel skrift, luft og rolig bunn.", losning: f.map(x => `**${SFEIL[x][0]}:** ${SFEIL[x][1]}`).join("\n") }; };
const skDel = delene("skriftdeler", `
stamme # stammen # Den loddrette hovedstreken i bokstaven. # 12345
seriff # seriffen # Den lille foten på enden av en strek. # 12345
under # underlengden # Delen som går under linjen, som på g, p og y. # 345
over # overlengden # Delen som stikker opp over de lave bokstavene, som på h og d. # 345
grunnlinje # grunnlinjen # Linjen bokstavene står på. # 12345
xhoyde # x-høyden # Høyden på lave bokstaver, som x og o. # 2345
`, { om: "et ord i skriften antikva", jobb: "Hvilken del av skriften er dette?", hint: "Følg den blå og den røde linjen først." });
const SORD = ["Hest", "Fisk", "Kino", "Bokstav", "Trykk", "Marked", "Pil", "Regn", "Hilsen", "Tur"];
const skSort = (n, r) => { const w = r.trekk(SORD, 6), S = ["antikva", "blokk", "grotesk", "plakat"], l = [["antikva", 0], ["blokk", 0], ["grotesk", 1], ["plakat", 1]].concat(n > 2 ? [["antikva", 0], ["grotesk", 1]] : []); return { type: "sorter", sp: "Har bokstavene **seriffer** (små føtter), eller er de uten?", kurver: ["Med seriffer", "Uten seriffer"], ting: r.bland(l.map(([s, k], i) => [{ f: F.skrift(s, w[i], { storrelse: 54, maks: 190 }) }, k])), hint: "Se nederst på de loddrette strekene. Står bokstaven på en liten fot?", losning: "Skrift med seriffer og ulik strektykkelse kalles **antikva**. Skrift uten seriffer kalles **grotesk**. Begge kan være lette å lese." }; };
const skNavn = (n, r) => { const w = r.av(SORD), a = r.av([0, 1]), f = r.trekk(["hand", "pynt"], n < 3 ? 1 : 2); return { type: "valg", sp: `Hvilken er en **${a ? "antikva" : "grotesk"}**?`, svar: { f: F.skrift(a ? "antikva" : "grotesk", w, { maks: 230 }) }, feil: [a ? "grotesk" : "antikva", ...f].map(s => ({ f: F.skrift(s, w, { maks: 230 }) })), liten: true, hint: a ? "Antikva har seriffer og både tykke og tynne streker." : "Grotesk har ingen seriffer, og strekene er jevntykke.", losning: a ? "Antikva har små føtter (seriffer) og veksler mellom tykke og tynne streker." : "Grotesk er uten seriffer. Strekene er omtrent like tykke." }; };
const FORMAAL = [["et skilt mot nødutgangen", "grotesk", "UT"], ["overskriften på en stor plakat", "plakat", "MARKED"], ["et varselskilt ved bandsagen", "grotesk", "FARE"]];
const skFor = (n, r) => { const [hva, s, w] = r.av(FORMAAL), f = ["pynt", "hand"]; return { type: "valg", sp: `Du skal lage ${hva}. Det må leses **raskt og på avstand**. Hvilken skrift virker best?`, svar: { f: F.skrift(s, w, { maks: 230 }) }, feil: f.map(x => ({ f: F.skrift(x, w, { maks: 230 }) })), liten: true, hint: "Knip øynene nesten igjen. Hvilket ord kan du fortsatt lese?", losning: "Enkle, tydelige bokstaver uten pynt kan leses raskt. Pyntet skrift og håndskrift passer bedre der folk har god tid." }; };
const skRegn = lista([
  { g: "123", f: (n, r) => { const a = r.hel(4, 9), b = r.hel(2, 4), l = 1, ord = ["KINO", "KUNST", "MARKED", "KONSERT", "VERKSTED", "BOKSTAVER"][a - 4]; return regnut(`Du klipper ut ordet **${ord}**. Hver bokstav er ${b} cm bred, og det skal være ${l} cm luft mellom bokstavene.\n\nHvor bredt blir ordet?`, a * b + (a - 1) * l, "cm", `Hvor mange bokstaver er det, og hvor mange mellomrom?`, `${a} bokstaver: ${a} · ${b} = ${a * b} cm. ${a - 1} mellomrom: ${a - 1} cm. Til sammen **${a * b + a - 1} cm**.`, [[a * b, "Du har glemt luften mellom bokstavene."], [a * b + a, "Det er ett mellomrom mindre enn det er bokstaver."]]); } },
  { g: "2345", f: (n, r) => { const w = r.av([30, 42, 60]), o = w - 2 * r.hel(3, 9); return regnut(`Arket er ${w} cm bredt, og overskriften er ${o} cm bred. Den skal stå **midt på**.\n\nHvor stor blir margen på hver side?`, (w - o) / 2, "cm", "Finn først hvor mye plass som er igjen.", `${w} − ${o} = ${w - o} cm igjen. Halvparten på hver side: **${(w - o) / 2} cm**.`, [[w - o, "Plassen skal deles på to sider."]]); } },
  { g: "345", f: (n, r) => { const l = r.av([50, 60]), a = r.hel(6, 14); return regnut(`En tekst har ${l * a} tegn. Du vil ha omtrent **${l} tegn** på hver linje.\n\nHvor mange linjer blir det?`, a, "linjer", "Del antall tegn på tegn per linje.", `${l * a} : ${l} = **${a} linjer**. Et vanlig råd er høyst 60–65 tegn på en linje, så øyet finner tilbake.`); } }
]);
const skBegr = begreper(`
seriff # liten fot på enden av en strek i en bokstav # 12345
antikva # skrift med seriffer og ulik strektykkelse # 12345
grotesk # skrift uten seriffer # 12345
kursiv # skråstilt skrift # 12345
versaler # store bokstaver # 2345
kontrast # forskjellen mellom tekst og bakgrunn # 1234
marg # den tomme kanten rundt teksten # 12345
linjeavstand # luften mellom linjene # 2345
kalligrafi # kunsten å skrive vakkert for hånd # 12345
typografi # arbeidet med å velge og ordne skrift # 345
initial # stor, ofte pyntet bokstav først i et avsnitt # 345
`);
const skQ = lesQ(`
12 # Du skal lage en invitasjon. Hvor mange ulike skrifttyper er det lurt å bruke? # Én eller to # Seks eller sju|En ny for hver linje|Alle som finnes på maskinen # Med få skrifttyper ser vi hva som hører sammen. Du kan lage forskjell med størrelse i stedet. # Tenk på hvor mange ting øyet skal holde styr på.
12 # Hva skal være **størst** på et oppslag om en konsert? # Det folk må få med seg først # Navnet på den som tegnet oppslaget|Det siste ordet i teksten|Bokstaven som er finest # Størrelsen viser hva som er viktigst. # Hva vil du at folk skal se når de går forbi?
12 # Hvilke fargevalg gir **best kontrast** mellom tekst og bunn? # Svart på hvitt # Gult på hvitt|Lyseblått på hvitt|Mørkeblått på svart # Jo større forskjell det er i lyst og mørkt, jo lettere er teksten å lese. # Tenk på lyst og mørkt, ikke på hvilken farge du liker.
123 # Hvordan finner du ut om et skilt kan leses på avstand? # Henger det opp og går bakover # Leser det med ansiktet helt inntil|Teller hvor mange ord det har|Spør den som laget det # Prøv alltid der skiltet skal stå, og med noen som ikke kjenner teksten. # Hvor er de som skal lese det?
234 # Se på siden fra Koranen. Hva heter kunsten å skrive vakkert for hånd? # Kalligrafi # Fotografi|Geografi|Koreografi # Arabisk skrives fra høyre mot venstre. De høye strekene lager en rytme over hele siden. # Ordet slutter på «-grafi», som betyr å skrive eller tegne. # verk:koranside
234 # Denne siden er laget for hånd, før trykte bøker ble vanlige. Hvorfor var slike bøker så dyre? # Hver side ble skrevet og malt for hånd med kostbare farger # Hver bok måtte tørke ute i sola i mange år før den kunne åpnes|De måtte leses opp av en konge før de kunne selges|Det var forbudt å lage mer enn én bok i hvert land # Den blå fargen og gullet var svært dyrt. En initial er den store bokstaven som innleder teksten. # Hvor lang tid ville du ha brukt på én side? # verk:belles_heures
234 # Er det bevist at skrift med seriffer er lettere å lese enn skrift uten? # Nei, begge kan være lette å lese # Ja, seriffer er alltid best|Ja, men bare i svarte bøker|Nei, seriffer kan ingen lese # Størrelse, kontrast, luft og linjelengde betyr mer. # Hvilken skrift har denne siden?
234 # Du skriver bokstavene i et ord, men O og A ser for smale ut ved siden av H. Hva gjør en god skriftmaler? # Stoler på øyet og justerer litt # Lar alle være nøyaktig like brede|Bytter ut O og A med tall|Gjør bare H mye mindre # Bokstaver skal **se** like store ut. Runde bokstaver tegnes ofte bitte litt større. # Måler vi med linjal eller med øyet når vi leser?
345 # Teksten er midtstilt over ti linjer. Hvorfor blir den tyngre å lese enn venstrestilt tekst? # Øyet må lete etter starten på hver linje # Bokstavene blir mindre når de står på midten|Det blir for få ord på arket|Midtstilt tekst må ha store bokstaver # I korte titler går det fint. I lengre tekst er venstrestilt best. # Hvor hopper øyet når en linje er slutt?
345 # Linjene på plakaten har 110 tegn hver. Hva er et godt råd? # Dele teksten i to smalere spalter # Skrive teksten med enda mindre bokstaver|Ta bort alle mellomrommene|Snu arket så linjene blir enda lengre # Høyst 60–65 tegn på en linje gjør det lett å finne neste linje. # Hva skjer med blikket på veldig lange linjer?
345 # Ordet **ISKALD** skal se kaldt ut. Hvilken løsning lar **formen på bokstavene** si det samme som ordet? # Spisse, kantete bokstaver som ligner istapper # Runde, myke bokstaver som ligner boller|Vanlig håndskrift i en varm rød farge|Store bokstaver i svart med mye luft # Når ordet og formen sier det samme, blir virkningen sterkere. # Hva er kaldt og spisst?
45 # Du setter sammen to skrifttyper på en plakat. Hva gir den tydeligste forskjellen? # En fet grotesk til tittelen og en rolig antikva til teksten # To nesten like antikvaer i samme størrelse|To pyntede skrifter ved siden av hverandre|Samme skrift i samme størrelse overalt # Er de nesten like, ser det ut som en feil. Er de tydelig ulike, ser det ut som et valg. # Når ser vi at noe er gjort med vilje?
45 # Hvorfor bør du alltid lese gjennom teksten **høyt** før du trykker plakaten? # Det er lettere å oppdage feil # Fargene blir sterkere av det|Bokstavene flytter seg på plass|Trykkfargen tørker raskere # En skrivefeil i en overskrift er dyr når den er trykt i hundre eksemplarer. Få en annen til å lese også. # Hva kan ikke rettes etterpå?
5 # Noen elever har dysleksi eller ser dårlig. Hva hjelper **flest** på samme oppslag? # Stor, enkel skrift, korte linjer og god luft # Mange farger, så hver bokstav er ulik|Bare store bokstaver i kursiv|Små bokstaver, så alt får plass på én linje # Det som hjelper noen, gjør ofte teksten bedre for alle. # Hva plager øyet minst?
`);
const skP = lesP(`
12 # Antikva har seriffer. # Grotesk har seriffer.
12 # Det viktigste skal være størst. # Alt på en plakat skal være like stort.
12 # Svart på hvitt gir god kontrast. # Lysegult på hvitt gir god kontrast.
123 # Pyntet skrift passer best i korte titler. # Pyntet skrift passer best i lange tekster.
234 # Kalligrafi er å skrive vakkert for hånd. # Kalligrafi er å ta bilder av bokstaver.
234 # Lange tekster er lettest å lese med små bokstaver. # Lange tekster er lettest å lese med bare store bokstaver.
345 # Høyst 60–65 tegn på en linje er et godt råd. # En linje bør ha minst 150 tegn.
345 # Luft rundt teksten gjør den lettere å lese. # Tom plass på et ark er alltid en feil.
45 # Venstrestilt tekst er lett å følge. # Midtstilt tekst er best i lange avsnitt.
`);
const skRek = rekkene(`
123 # Du skal tegne en overskrift for hånd. Hva er rekkefølgen? # Trekk to lette hjelpelinjer|Skissér bokstavene med blyant|Juster luften mellom dem|Trekk opp med tusj|Visk bort hjelpelinjene når tusjen er tørr # Hva må være på plass før tusjen? # Lett strek først, så kan du flytte på bokstavene.
345 # Du skal lage en trykksak med overskrift og tekst. Hva er rekkefølgen? # Skriv teksten ferdig|Strek under det viktigste i teksten|Velg skrift og størrelser|Plasser alt med luft rundt|La en annen lese korrektur|Trykk # Kan du velge størrelse før du vet hva som er viktig? # Tekst → viktigst → skrift → oppsett → korrektur → trykk.
`);
const skLag = tegnsel([
  { g: "123", sp: "Skriv **et ord som ser ut som det betyr**. Velg for eksempel TUNG, HOPP, SMAL eller VÅT.", o: { format: "liggende", farger: ["svart", "blå", "rød"], bunn: `<path d="M12 55H228M12 130H228" stroke="#b9b2a4" stroke-width="1.4" stroke-dasharray="5 4"/>` }, sjekk: ["Ordet kan leses", "Formen på bokstavene viser hva ordet betyr", "Du har ikke tegnet et bilde ved siden av"], hint: "Skal bokstavene synke, sprette, klemmes sammen eller dryppe?", los: "TUNG kan sige ned under hjelpelinjen. HOPP kan ha bokstaver i ulik høyde. Vis ordet til en annen: Kan de kjenne betydningen før de har lest ferdig?" },
  { g: "2345", sp: "Tegn en **initial**: den første bokstaven i navnet ditt, stor og pyntet med noe du er glad i.", o: { format: "kvadrat", farger: ["blå", "rød", "gul", "svart"] }, sjekk: ["Bokstaven er lett å kjenne igjen", "Pynten følger formen på bokstaven", "Få farger går igjen flere steder"], hint: "Tegn bokstaven med tykke streker først. Så kan pynten vokse inni eller rundt.", los: { t: "I gamle bøker ble slike bokstaver malt for hånd. Finner du initialen på denne siden?", f: VERK("belles_heures") } }
]);
sjette({
  id: "kh6-skrift", kap: "Skrift, tall og reklame", navn: "Skrift som virkemiddel", ikon: "🔤", om: "Velg skrift som er lett å lese og passer til det du vil si.",
  forklar: () => [
    { t: "Samme ord, men ulik følelse. **Skriften** snakker før vi har lest ferdig. Hvilken av dem ville du satt på et brannskap?", f: kol(F.skrift("grotesk", "Hjelp", { maks: 200 }), F.skrift("pynt", "Hjelp", { maks: 200 })) },
    { t: "Noen bokstaver har små føtter. De heter **seriffer**. Skrift med seriffer kalles *antikva*, og skrift uten kalles *grotesk*.", f: kol(F.skrift("antikva", "Hest", { navn: true, maks: 200 }), F.skrift("grotesk", "Hest", { navn: true, maks: 200 })) },
    { t: "Bokstavene står på en **grunnlinje**. Trykk på delene og se hva de heter.", f: F.bilde("skriftdeler", { utforsk: true }) },
    { t: "Fem ting gjør tekst lett å lese: nok **størrelse**, god **kontrast**, enkel skrift, luft mellom linjene og rolig bunn.", f: BLOKK("god") },
    { t: "Her er bunnen urolig. Prøv å lese det samme.", f: BLOKK("bunn") },
    { t: "Skrift kan være **kunst**. Å skrive vakkert for hånd heter *kalligrafi*. Her lager de høye strekene en rytme.", f: VERK("koranside") },
    { t: "**Lag selv:** Lag et skilt til en dør på skolen, 45 minutter. Trekk lette hjelpelinjer, skissér med blyant, og juster luften mellom bokstavene før du bruker tusj. Heng det opp og gå **ti skritt** bakover. Du har lyktes når en som ikke kjenner teksten, kan lese den derfra." }
  ],
  oppgave: blanding(["FFBttSNfebqqpL", "FBtgSNfebqqpL", "FBgmSNfebrqqqpL", "FBgsSNeoqqqrpL", "FBgsSeeoqqqrpL"], { F: skFeil, B: skBest, t: skDel.t, g: skDel.g, s: skDel.s, m: skDel.m, S: skSort, N: skNavn, f: skFor, e: skRegn, b: skBegr.p, o: skBegr.o, q: spm(skQ), p: sanne(skP, "Tenk på en side du syntes var lett å lese."), r: skRek, L: skLag }),
  rask: raskAv(`
Liten fot på bokstaven # seriff
Skrift med seriffer # antikva
Skrift uten seriffer # grotesk
Skrå skrift # kursiv
Store bokstaver # versaler
Å skrive vakkert # kalligrafi
Tom kant rundt teksten # marg
Bokstavene står på den # grunnlinjen
Stor bokstav først # initial
Velge og ordne skrift # typografi
`)
});

/* ---------- Infografikk ---------- */
const IG = F.infografikk;
const TEMA = [["bøker", "bok", "Bøker lånt", ["4. trinn", "5. trinn", "6. trinn", "7. trinn"]], ["sykler", "sykkel", "Sykler i skolegården", ["mandag", "tirsdag", "onsdag", "torsdag"]], ["epler", "eple", "Epler spist", ["4. trinn", "5. trinn", "6. trinn", "7. trinn"]], ["fisk", "fisk", "Fisk fanget", ["mai", "juni", "juli", "august"]]];
const igLes = (n, r) => { const [enh, ting, tit, navn] = r.av(TEMA), per = n < 2 ? r.av([2, 5]) : r.av([5, 10, 20]), m = n < 3 ? 3 : 4, half = n > 2, d = navn.slice(0, m).map(t => [t, per * r.hel(1, 5) + (half && r.av([0, 1]) ? per / 2 : 0)]).map(([t, v]) => [t, per === 5 ? Math.floor(v / 5) * 5 : v]), fig = IG({ slag: "bilder", data: d, ting, per, enhet: enh, tittel: tit }), i = r.hel(0, m - 1), sum = d.reduce((s, x) => s + x[1], 0); return n < 3 || r.av([0, 1]) ? regnut(`Les av infografikken. Hvor mange ${enh} hører til **${d[i][0]}**?`, d[i][1], enh, `Hvor mange ${enh} er ett bilde verdt? Se nederst.`, `Hvert bilde er ${per} ${enh}. ${tall(d[i][1] / per)} · ${per} = **${d[i][1]}**.`, [[d[i][1] / per, `Du har talt bildene, men hvert bilde er verdt ${per}.`]], { fig }) : regnut(`Hvor mange ${enh} er det **til sammen**?`, sum, enh, `Legg sammen bildene først, og husk hva hvert bilde er verdt.`, `${d.map(x => x[1]).join(" + ")} = **${sum}**.`, [[sum / per, `Du har talt bildene, men hvert bilde er verdt ${per}.`]], { fig }); };
const IFEIL = {
  akse: ["Aksen starter ikke på null", "Da ser små forskjeller ut som svære. Søyler skal starte på null.", r => { const a = 5 * r.hel(9, 15); return { slag: "soyler", data: [["A-laget", a], ["B-laget", a + 4], ["C-laget", a + 9]], tittel: "Poeng i turneringen" }; }],
  utenakse: ["Tallene ved aksen mangler", "Uten tall vet vi ikke om forskjellen er på tre eller tre tusen.", r => ({ slag: "soyler", data: [["4. trinn", r.hel(10, 16)], ["5. trinn", r.hel(18, 24)], ["6. trinn", r.hel(8, 14)]], tittel: "Bøker lest" })],
  areal: ["Tegningen vokser både i høyden og i bredden", "Dobbelt så høy og dobbelt så bred gir fire ganger så stor flate. Da ser forskjellen altfor stor ut.", r => { const [k, t] = r.av([["eple", "Epler spist"], ["bok", "Bøker lånt"], ["fisk", "Fisk fanget"]]), a = r.hel(3, 8) * 10; return { slag: "stor", ting: k, data: [["i fjor", a], ["i år", 2 * a]], tittel: t }; }],
  ulik: ["Symbolene er ikke like store", "Rekken blir lang fordi tegningene er store, og ikke fordi det er flest. Alle symboler skal være like.", r => ({ slag: "bilder", ting: r.av(["eple", "bok", "fisk"]), data: [["mandag", r.hel(3, 4)], ["tirsdag", r.hel(5, 6)], ["onsdag", r.hel(2, 4)]], tittel: "Hvor mange?" })],
  tilfeldig: ["Fargene på kartet sier ikke noe om mengden", "Bruk én farge fra lys til mørk, så ser vi med en gang hvor det er mye og lite.", r => ({ slag: "kart", data: [["Vik", r.hel(5, 12)], ["Nes", r.hel(20, 32)], ["Dal", r.hel(35, 44)], ["Berg", r.hel(12, 20)], ["Sund", r.hel(24, 34)]], tittel: "Hekkende måker" })],
  avstand: ["Avstandene på tidslinjen passer ikke med årene", "Ti år skal ta like mye plass overalt på linjen.", r => { const a = r.av([1900, 1910, 1920]); return { slag: "tidslinje", data: [["skole", a], ["kai", a + 6], ["bru", a + 14], ["tunnel", a + 92]], tittel: "Bygd på øya" }; }],
  "3d": ["Kaken ligger på skrå, så biten foran ser størst ut", "I et kakediagram i 3D kan to like biter se helt ulike ut. Bruk en flat tegning.", r => ({ slag: "andeler", data: [["går", 30], ["sykler", 35], ["buss", 35]], tittel: "Slik kommer vi til skolen" })]
};
const IFG = { 1: ["ulik", "utenakse", "areal"], 2: ["ulik", "utenakse", "areal", "akse"], 3: ["ulik", "areal", "akse", "tilfeldig", "avstand"], 4: Object.keys(IFEIL), 5: ["areal", "akse", "tilfeldig", "avstand", "3d"] };
const igFeil = (n, r) => { const k = r.av(IFG[n]), f = r.trekk(Object.keys(IFEIL).filter(x => x !== k && !(k === "akse" && x === "utenakse") && !(k === "areal" && x === "ulik") && !(k === "ulik" && x === "areal")), 3), d = IFEIL[k][2](r); return { type: "valg", sp: "Denne infografikken kan **lure** oss. Hva er galt?", fig: IG({ ...d, feil: k, alt: "En infografikk med en feil" }), svar: IFEIL[k][0], feil: f.map(x => IFEIL[x][0]), hint: "Les tallene først. Passer det du ser, med tallene?", losning: { t: IFEIL[k][1] + " Slik blir det riktigere:", f: IG(d) } }; };
const igAerlig = (n, r) => { const k = r.av(IFG[n].filter(x => x !== "3d")), d = IFEIL[k][2](r); return { type: "valg", sp: "De to infografikkene har de **samme tallene**. Hvilken er ærligst?", svar: { f: IG({ ...d, maks: 300 }) }, feil: [{ f: IG({ ...d, feil: k, maks: 300 }) }], liten: true, hint: "Dekk til tallene. Hvilken gir riktig inntrykk da?", losning: `Den andre: ${liten1(IFEIL[k][0])}. ${IFEIL[k][1]}` }; };
const igAreal = lista([
  { g: "2345", f: (n, r) => { const k = r.av(n < 4 ? [2, 3] : [2, 3, 4]), [t, a] = r.av([["et eple", "Eplet"], ["en bok", "Boka"], ["en fisk", "Fisken"], ["et hus", "Huset"]]); return regnut(`Du tegner ${t} som er **${k} ganger så høyt og ${k} ganger så bredt** som før.\n\nHvor mange ganger så stor blir flaten?`.replace(/så høyt og (\d) ganger så bredt/, t.startsWith("et") ? "så høyt og $1 ganger så bredt" : "så høy og $1 ganger så bred"), k * k, "ganger", "Tegn en rute. Hvor mange slike ruter får plass i den store?", `${k} · ${k} = **${k * k}** ganger. ${a} ser altså mye større ut enn tallet er. Tegn heller ${tallord(k)} like store ved siden av hverandre.`, [[k, "Det gjelder bare høyden. Bredden vokser også."], [2 * k, "Du har lagt sammen. Flaten er høyde ganger bredde."]]); } },
  { g: "123", f: (n, r) => { const p = r.av([2, 5, 10]), a = r.hel(3, 9); return regnut(`Du lager en infografikk der ett symbol betyr **${p} barn**. ${p * a} barn sykler til skolen.\n\nHvor mange symboler tegner du?`, a, "symboler", `Hvor mange grupper på ${p} er det i ${p * a}?`, `${p * a} : ${p} = **${a} symboler**. Skriv under hva ett symbol er verdt.`, [[p * a, "Da er hvert symbol bare verdt ett barn."]]); } },
  { g: "345", f: (n, r) => { const c = r.av([1, 2, 3]), p = r.av([5, 10]), a = r.hel(3, 9); return regnut(`Du tegner søyler på et stort ark. **${c} cm** skal bety **${p} barn**. ${a * p} barn går til skolen.\n\nHvor høy skal søylen være?`, a * c, "cm", `Hvor mange ganger går ${p} opp i ${a * p}?`, `${a * p} : ${p} = ${a}, og ${a} · ${c} cm = **${a * c} cm**.`, [[a, `Husk at hver gruppe på ${p} skal være ${c} cm høy.`]]); } },
  { g: "45", f: (n, r) => { const a = r.av([20, 25, 50]), b = r.hel(3, a / 5 * 2); return regnut(`${b} av ${a} elever i en undersøkelse sier at de har sett en ulovlig fylling i skogen. Du vil vise det med **100 prikker**.\n\nHvor mange prikker skal ha farge?`, b * 100 / a, "prikker", `Hva må ${a} ganges med for å bli 100?`, `${a} · ${100 / a} = 100, så ${b} · ${100 / a} = **${b * 100 / a} prikker**.`, [[b, `Det er ${b} av ${a}, ikke av 100.`]]); } }
]);
const igSlag = [["utviklingen av skolen fra 1900 til i dag", "Tidslinje", "tidslinje", [["skole", 1900], ["bibliotek", 1950], ["sløydsal", 1978], ["ny fløy", 2020]]], ["hvor på øya det er mest måker", "Kart med farger", "kart", [["Vik", 8], ["Nes", 25], ["Dal", 40], ["Berg", 15], ["Sund", 30]]], ["hvor stor del av elevene som går, sykler og tar buss", "Hundre prikker i ulike farger", "andeler", [["går", 45], ["sykler", 30], ["buss", 25]]], ["hvor mange bøker hvert trinn har lest", "Søyler ved siden av hverandre", "soyler", [["4.", 32], ["5.", 41], ["6.", 38], ["7.", 27]]]];
const igVelg = (n, r) => { const [hva, navn, slag, data] = r.av(igSlag); const f = igSlag.filter(x => x[2] !== slag); return n < 3 || r.av([0, 1]) ? { type: "valg", sp: `Du vil vise **${hva}**.\n\nHva passer best?`, svar: navn, feil: f.map(x => x[1]), hint: "Er det tid, sted, deler av en helhet eller mengder som skal sammenlignes?", losning: { t: "Tid: tidslinje. Sted: kart. Deler av en helhet: prikker eller kake. Mengder: søyler.", f: IG({ slag, data }) } } : { type: "valg", sp: `Hvilken infografikk viser **${hva}**?`, svar: { f: IG({ slag, data, alt: "En infografikk" }) }, feil: f.map(x => ({ f: IG({ slag: x[2], data: x[3], alt: "En infografikk" }) })), liten: true, hint: "Er det tid, sted, deler av en helhet eller mengder?", losning: `${navn} passer her. Skriv alltid en tittel, så slipper andre å gjette.` }; };
const igKurv = kurvene(["Tid", "Sted", "Deler av en helhet", "Mengder å sammenligne"], `
0 # Når de ulike husene på skolen ble bygd # Her passer en tidslinje. # 12345
0 # Hva som skjer med et eple fra blomst til matpakke # Stegene kommer etter hverandre. # 2345
0 # Viktige år i historien om fotografiet # Her passer en tidslinje. # 12345
1 # Hvor det er søppelkasser i nærmiljøet # Her passer et kart. # 12345
1 # Hvor i landet det regner mest # Her passer et kart med farger. # 12345
1 # Hvor elevene bor # Her passer et kart, men uten navn og adresser. # 2345
2 # Hvor stor del av dagen vi sover # Døgnet er helheten. # 12345
2 # Hvor mange av hundre som liker regn # Her passer hundre prikker. # 12345
2 # Hva ukepengene går til # Alle pengene er helheten. # 2345
3 # Hvor mange bøker hver klasse har lest # Her passer søyler. # 12345
3 # Hvor høye fem ulike tårn er # Her passer søyler eller tegninger i samme målestokk. # 12345
3 # Hvor mye søppel hvert trinn plukket # Her passer søyler eller like store symboler. # 2345
`, { sp: "Hva skal infografikken vise? Sorter.", en: t => `**${pkt(t)}**\n\nHva slags opplysning er dette?`, alle: k => `Hvilke handler om **${k.toLowerCase()}**?`, hint: "Spør: når, hvor, hvor stor del eller hvor mange?" });
const igBegr = begreper(`
infografikk # fakta og tall vist med bilder # 12345
kilde # der opplysningen kommer fra # 12345
akse # linjen med tall ved siden av søylene # 2345
symbol # en liten tegning som står for noe # 1234
overskrift # sier hva infografikken handler om # 1234
tegnforklaring # forteller hva farger og symboler betyr # 12345
tidslinje # viser hendelser i rekkefølge etter år # 12345
andel # en del av en helhet # 2345
villedende # noe som får oss til å tro feil # 345
søylediagram # sammenligner mengder med høyden på søyler # 12345
`);
const igQ = lesQ(`
12 # Hva må **alltid** stå på en infografikk med tall? # Hvor tallene kommer fra, og fra hvilket år # Hvor lang tid det tok å tegne den ferdig|Hvilken tusj og hvilket papir du har brukt|Hva du selv synes om temaet i oppgaven # Da kan andre sjekke tallene. Tall kan bli gamle. # Hva må du vite for å stole på et tall?
12 # Hvorfor bruker vi tegninger og ikke bare tall? # Vi ser sammenhengen raskere # Tall er forbudt på plakater|Tegninger er alltid riktige|Da slipper vi å lese overskriften # Et godt bilde lar oss sammenligne med ett blikk. # Hva ser du først på en plakat full av tall?
12 # Du vil vise at 30 barn sykler og 10 går. Hvordan bør symbolene være? # Alle like store # De som sykler, er tegnet størst|De som går, er tegnet størst|Alle i helt ulik størrelse # Like store symboler gjør at lengden på rekken viser antallet. # Hva skal vise forskjellen: antallet eller størrelsen?
123 # En infografikk har åtte farger, men ingen tegnforklaring. Hva er problemet? # Vi vet ikke hva fargene betyr # Bildet blir for tungt å henge opp|Fargene smitter over på tallene|Vi kan ikke se hvor arket slutter # Tegnforklaringen sier hva hver farge og hvert symbol står for. # Hva må du spørre om når du ser den?
234 # Du skal lage infografikk om noe som angår klassen. Hvilket spørsmål er **best** å begynne med? # Hvor mye mat kastet vi i kantina denne uka? # Er mat godt eller ikke godt å spise?|Hva er det beste som finnes i verden?|Hvorfor er alt sånn som det er på skolen? # Et godt spørsmål kan undersøkes, og svaret kan telles eller måles. # Hvilket av spørsmålene kan dere finne svar på selv?
234 # Hvor mange budskap bør én infografikk ha? # Ett hovedbudskap som støttes av tallene # Så mange som det er plass til på arket|Minst ett for hver farge du bruker|Ingen, for folk skal gjette seg fram # Hvis alt er like viktig, husker vi ingenting. # Hva skal en som går forbi, huske?
234 # Søylen for «Rød» er dobbelt så høy som «Blå», men tallene er 102 og 98. Hva har noen trolig gjort? # Startet aksen langt over null # Talt feil på alle søylene|Byttet navn på fargene|Glemt å skrive overskrift # Når aksen starter på 94, blir forskjellen svær. Fra null ser søylene nesten like ut. # Hvor mange flere er det egentlig?
234 # Hva er forskjellen på «Mange kaster mat» og «Klassen kastet 4 kg mat denne uka»? # Den siste kan sjekkes # Den første er mer nøyaktig|Den siste er bare en mening|Det er ingen forskjell på dem # Tall med tid og sted kan kontrolleres av andre. # Hvilken av dem kunne du ha veid?
345 # Du lager kart over hvor det er mest søppel i nærmiljøet. Hvilke farger er lettest å lese? # Én farge fra lys til mørk # En ny farge på hvert område|Bare rødt på alle områdene|Den samme gråfargen overalt # Mørkere betyr mer. Da trenger vi nesten ikke tegnforklaring. # Hvordan kan en farge vise «mer»?
345 # Hvorfor bør du bruke mer enn bare farge for å skille ting i en infografikk? # Noen har vansker med å skille farger # Farger er dyrere enn svart på alle skrivere|Farger forsvinner når du ser på dem lenge|Det er ikke lov med flere enn to farger # Skriv navn, bruk mønster eller ulik form i tillegg. # Hva hvis noen ser rødt og grønt likt?
345 # Elevene teller biler ved skolen én morgen. Hva kan de **ikke** si etterpå? # Hvor mange biler som kjører der hele året # Hvor mange biler de telte den morgenen|Når de begynte og når de sluttet å telle|Hvilken vei bilene de telte, kjørte # Én morgen kan være spesiell. Skriv når og hvor dere telte. # Hva vet de, og hva gjetter de?
45 # To aviser viser de samme tallene. Den ene skriver «Fallet fortsetter!», den andre «Nesten uendret». Hvordan kan begge være mulig? # Overskriften og aksen kan styre inntrykket # Den ene har helt sikkert funnet på tallene|Tall betyr ingenting når de er i aviser|Avisene er trykt på ulikt papir # Se på selve tallene før du leser overskriften. # Hva er fakta, og hva er tolkning?
45 # Du viser at en by har fått **dobbelt** så mange trær. Hvilken tegning er ærligst? # To like trær der det før var ett # Et tre som er dobbelt så høyt og dobbelt så bredt|Et tre som er mørkere enn det forrige|Et tre som er fire ganger så høyt # Dobler du både høyde og bredde, blir flaten fire ganger så stor. # Hvor mye mer papir dekker tegningen?
5 # Hva er den beste testen før du henger opp infografikken? # La noen fortelle hva de leste ut av den på ti sekunder # La noen telle hvor mange farger du har brukt|Spørre om de synes at den er fin|Se på den selv én gang til før du går hjem # Sier de noe annet enn hovedbudskapet, må du gjøre det tydeligere. # Hvordan vet du at budskapet kom fram?
`);
const igP = lesP(`
12 # En infografikk skal ha en overskrift. # En infografikk skal aldri ha tekst.
12 # Like store symboler gjør det lett å sammenligne. # Symbolene bør ha ulik størrelse.
123 # Du skal skrive hvor tallene kommer fra. # Kilden er hemmelig og skal ikke skrives.
234 # Søyler bør starte på null. # Søyler bør starte rett under det minste tallet.
234 # Et kart passer når du skal vise hvor. # Et kart passer når du skal vise når.
345 # Dobbelt så høy og dobbelt så bred gir fire ganger så stor flate. # Dobbelt så høy og dobbelt så bred gir dobbelt så stor flate.
345 # Riktige tall kan vises på en villedende måte. # Er tallene riktige, er figuren alltid ærlig.
45 # Mørkere farge kan vise mer av noe. # Farger på et kart bør alltid velges tilfeldig.
`);
const igRek = rekkene(`
123 # Klassen skal lage infografikk om hvordan elevene kommer til skolen. Hva er rekkefølgen? # Lag et spørsmål|Samle inn svar|Tell opp|Velg tegning eller diagram|Tegn og skriv overskrift # Hva må dere ha før dere kan tegne? # Spørsmål → svar → telling → form → tegning.
345 # Du skal lage en infografikk som er til å stole på. Hva er rekkefølgen? # Bestem ett hovedbudskap|Finn tall fra en sikker kilde|Skissér tre ulike oppsett|Tegn det beste med riktig akse|Skriv kilde og årstall|Test den på noen i ti sekunder # Hva må du vite før du skisserer? # Budskap → tall → skisser → ferdig figur → kilde → test.
`);
const igLag = tegnsel([
  { g: "1234", sp: "Vis dette med **symboler**: 6 elever liker regn best, 9 liker snø, og 3 liker vind. Ett symbol er 3 elever.", o: { format: "liggende", farger: ["blå", "svart", "oransje"], bunn: `<path d="M12 60H228M12 120H228" stroke="#b9b2a4" stroke-width="1.4" stroke-dasharray="5 4"/>` }, sjekk: ["Regn har 2 symboler, snø har 3, og vind har 1", "Alle symbolene er like store", "Det står hva ett symbol er verdt"], hint: "Del antall elever på tre for hver rad.", los: "Regn: 6 : 3 = 2. Snø: 9 : 3 = 3. Vind: 3 : 3 = 1. Rekkene er like lange per symbol, så vi ser forskjellen med en gang." },
  { g: "345", sp: "Tegn **døgnet ditt** som en stripe eller en sirkel. Vis hvor stor del du sover, er på skolen og har fri.", o: { format: "liggende", farger: ["blå", "grønn", "gul", "rød", "svart"] }, sjekk: ["Delene er til sammen 24 timer", "Den største delen ser størst ut", "Det er en overskrift og en tegnforklaring"], hint: "Del stripa i 24 like biter først. Fire biter er en seksdel.", los: "Sammenlign med en annen. Ser dere forskjellen uten å lese tallene?" }
]);
sjette({
  id: "kh6-infografikk", kap: "Skrift, tall og reklame", navn: "Infografikk", ikon: "📊", om: "Fortell med tall og bilder, uten å lure noen.",
  forklar: () => [
    { t: "**Infografikk** er fakta og tall vist som bilde. Her er ett symbol verdt fem sykler. Hvilken dag var det flest?", f: IG({ slag: "bilder", ting: "sykkel", per: 5, enhet: "sykler", data: [["mandag", 20], ["tirsdag", 30], ["onsdag", 15]], tittel: "Sykler i skolegården" }) },
    { t: "Velg form etter hva du vil vise: **når** (tidslinje), **hvor** (kart), **hvor stor del** (prikker) eller **hvor mange** (søyler).", f: IG({ slag: "andeler", data: [["går", 45], ["sykler", 30], ["buss", 25]], tittel: "Slik kommer vi til skolen" }) },
    { t: "Riktige tall kan vises på en måte som **lurer**. Her starter ikke aksen på null, og forskjellen ser enorm ut.", f: IG({ slag: "soyler", data: [["A-laget", 60], ["B-laget", 64], ["C-laget", 69]], feil: "akse", tittel: "Poeng i turneringen" }) },
    { t: "De samme tallene, men nå starter aksen på **null**. Plutselig er lagene nesten like gode.", f: IG({ slag: "soyler", data: [["A-laget", 60], ["B-laget", 64], ["C-laget", 69]], tittel: "Poeng i turneringen" }) },
    { t: "Dobbelt så mange, sier tallene. Men eplet er tegnet dobbelt så høyt **og** dobbelt så bredt. Da blir det fire ganger så stort.", f: IG({ slag: "stor", ting: "eple", data: [["i fjor", 40], ["i år", 80]], feil: "areal", tittel: "Epler spist" }) },
    { t: "En ærlig infografikk har **overskrift**, **tegnforklaring**, **kilde** og **årstall**. Da kan andre sjekke deg." },
    { t: "**Lag selv:** Velg et tema som angår dere, som matsvinn, skolevei eller lekeplassen. Tell eller mål i én uke. Lag infografikken på A3 eller digitalt på 90 minutter. Du har lyktes når en annen kan si **hovedbudskapet etter ti sekunder**, og finner kilden." }
  ],
  oppgave: blanding(["LLFEaVksbqqpt", "LLFFEaVksbqqpt", "LFFEEaVkfsbqqqprt", "LFFFEaaVfsoqqqprt", "LFFFEaaVfsoqqqprt"], { L: igLes, F: igFeil, E: igAerlig, a: igAreal, V: igVelg, k: igKurv.v, s: igKurv.s, f: igKurv.f, b: igBegr.p, o: igBegr.o, q: spm(igQ), p: sanne(igP, "Tenk på en figur du har sett i en avis."), r: igRek, t: igLag }),
  rask: raskAv(`
Tall vist som bilde # infografikk
Der tallene kommer fra # kilde
Linjen med tallene # akse
Viser når # tidslinje
Viser hvor # kart
Viser hvor mange # søyler
En del av en helhet # andel
Får oss til å tro feil # villedende
Sier hva fargene betyr # tegnforklaring
Søylene starter her # null
`)
});

/* ---------- Reklame ---------- */
const rkDel = delene("plakatdeler", `
tittel # overskriften # Den største teksten, som du leser først. # 12345
ingress # undertittelen # Forklarer overskriften med få ord. # 345
bilde # blikkfanget # Bildet som får deg til å stoppe. # 12345
fakta # dato og klokkeslett # Her får du vite når det skjer. # 1234
liten # den minste teksten # Greit å vite, men ikke det viktigste. # 12345
`, { om: "en plakat", jobb: "Hvilken del av plakaten er dette?", hint: "Følg øyet ditt: Hva ser du først, og hva ser du sist?" });
const PSLAG = { kontrast: ["Teksten har nesten samme farge som bunnen", "Uten kontrast ser vi ikke budskapet på avstand."], hierarki: ["All teksten er like stor", "Når alt er like stort, vet vi ikke hvor vi skal begynne."], trang: ["Alt er stort, og det er ikke luft noe sted", "Litt tom plass rundt gjør at det viktige synes."], rotete: ["Det er brukt for mange skrifter og farger", "Én eller to skrifter og få farger holder plakaten samlet."], bunnrot: ["Teksten står oppå et urolig bilde", "Legg teksten på en rolig flate."] };
const rkPlak = (n, r) => { const t = r.av(["konsert", "loppemarked", "rydding"]), k = r.av(Object.keys(PSLAG)); return n < 3 || r.av([0, 1]) ? { type: "valg", sp: "Denne plakaten virker dårlig. Hva er **hovedproblemet**?", fig: F.plakat(t, k, { maks: 230 }), svar: PSLAG[k][0], feil: r.trekk(Object.keys(PSLAG).filter(x => x !== k && !(k === "rotete" && x === "bunnrot") && !(k === "trang" && x === "rotete") && !(k === "trang" && x === "hierarki") && !(k === "hierarki" && x === "trang")), 3).map(x => PSLAG[x][0]), hint: "Se på den i to sekunder, og se bort. Hva husker du?", losning: { t: PSLAG[k][1] + " Slik er plakaten når den virker:", f: F.plakat(t, "god", { maks: 230 }) } } : { type: "valg", sp: "Hvilken plakat får fram **budskapet** raskest?", svar: { f: F.plakat(t, "god") }, feil: [{ f: F.plakat(t, k) }], liten: true, hint: "Knip øynene nesten igjen. Hva ser du fortsatt?", losning: `På den andre er dette problemet: ${liten1(PSLAG[k][0])}. ${PSLAG[k][1]}` }; };
// En oppdiktet annonse. merke: hjørnet der «Retusjert person» står
const ANN = (merke, f = 0, o = {}) => { const [bak, klar, m] = [["#bfe3ee", "#13506b", "#e4572e"], ["#f9dfa8", "#7a2f5b", "#1d8a7c"], ["#d8cdf0", "#35246b", "#f08a2b"]][f], P = { ov: [8, 8], oh: [148, 8], nv: [8, 262], nh: [148, 262], midt: [82, 236] }[merke]; return F.svg(244, 300, `<rect width="244" height="300" rx="5" fill="${bak}"/><path d="M52 236q4-66 70-66t70 66z" fill="${m}"/><rect x="106" y="146" width="32" height="34" rx="12" fill="#e0a27c"/><ellipse cx="122" cy="116" rx="35" ry="43" fill="#edb38d"/><path d="M84 116q-6-62 38-62t38 62q-6-32-38-32t-38 32z" fill="#4a2f22"/><path d="M89 108h29v11q-2 13-15 13t-14-13zM126 108h29v11q-1 13-14 13t-15-13z" fill="#1d1a2f"/><path d="M118 111h8" stroke="#1d1a2f" stroke-width="4"/><path d="M109 142q13 9 26 0" fill="none" stroke="#8a4a3a" stroke-width="3" stroke-linecap="round"/><rect y="236" width="244" height="64" fill="${klar}"/>` + SATS("SOLBRILLER", 122, merke === "nv" || merke === "nh" ? 258 : 270, merke === "nv" || merke === "nh" ? 20 : 28, "plakat", "#ffffff", { a: "middle" }) + (merke === "nv" || merke === "nh" ? "" : SATS("i ny farge", 122, 289, 14, "grotesk", "#ffffff", { a: "middle" })) + (P ? `<rect x="${P[0]}" y="${P[1]}" width="88" height="34" rx="5" fill="#fff" stroke="#1d1a2f" stroke-width="2"/>` + SATS("Retusjert", P[0] + 44, P[1] + 15, 12.5 * 80 / 88, "grotesk", "#1d1a2f", { a: "middle" }) + SATS("person", P[0] + 44, P[1] + 28, 12.5 * 80 / 88, "grotesk", "#1d1a2f", { a: "middle" }) : ""), { alt: "En oppdiktet annonse for solbriller", maks: 244, ...o }); };
const rkMerke = (n, r) => { const f = r.hel(0, 2); return { type: "valg", sp: "Kroppen til modellen er endret på datamaskinen. Hvor skal merket **«Retusjert person»** stå?", svar: { f: ANN("ov", f) }, feil: ["oh", "nv", "nh"].map(h => ({ f: ANN(h, f) })), liten: true, hint: "Der de fleste begynner å lese.", losning: "Merket skal stå **øverst til venstre**, dekke omtrent 7 % av bildet og synes godt mot bakgrunnen. (Merket er tegnet enklere her enn det ordentlige.)" }; };
const rkRet = kurvene(["Må merkes", "Trenger ikke merkes"], `
0 # Midjen er gjort smalere på datamaskinen # Kroppens fasong er endret. # 12345
0 # Armene er gjort mer muskuløse med redigering # Kroppens størrelse er endret. # 12345
0 # En kvise er fjernet fra haka i et redigeringsprogram # Også små endringer i huden teller. # 12345
0 # Huden er gjort helt glatt med et filter # Et filter som endrer huden, er også retusj. # 12345
0 # Beina er gjort lengre i en reklamefilm # Da skal merket vises hele tiden i filmen. # 2345
0 # En influenser får betalt og bruker et filter som gjør ansiktet smalere # Regelen gjelder også influensere. # 2345
1 # Modellen er sminket før bildet blir tatt # Sminke før bildet tas er ikke retusj. # 12345
1 # Himmelen i bakgrunnen er byttet ut # Regelen gjelder kroppen, ikke bakgrunnen. # 12345
1 # Bildet er gjort litt lysere # Vanlig justering av lys er greit. # 1234
1 # Håret har fått en annen farge på datamaskinen # Hårfarge er ikke med i regelen. # 345
1 # Fotografen har brukt lamper så ansiktet får pene skygger # Lyset er satt før bildet blir tatt. # 2345
1 # En flekk på genseren er fjernet # Genseren er ikke kroppen. # 2345
`, { sp: "Reklame i Norge skal merkes når **kroppen** er endret på bildet. Hva må merkes?", en: t => `**${pkt(t)}**\n\nMå reklamen ha merket «Retusjert person»?`, alle: k => `Hvilke ${k === "Må merkes" ? "**må** ha merket" : "trenger **ikke** merket"} «Retusjert person»?`, hint: "Er det fasongen, størrelsen eller huden på kroppen som er endret, og skjedde det etter at bildet ble tatt?" });
const rkEr = kurvene(["Reklame", "Ikke reklame"], `
0 # En youtuber får gratis sko for å vise dem fram # Hun får noe igjen, og da er det reklame. # 12345
0 # En plakat på busskuret om en ny brus # Noen har betalt for plassen. # 12345
0 # Et spill der figurene drikker et bestemt merke, og firmaet har betalt # Reklame kan ligge inni spill. # 2345
0 # Skolelaget har navnet på en butikk på draktene, og butikken har betalt # Det heter sponsing og er en slags reklame. # 2345
0 # En film om en leke, laget av firmaet som selger leken # Firmaet vil at du skal ønske deg den. # 1234
0 # En artikkel med «annonsørinnhold» øverst # Ordet betyr at noen har betalt for teksten. # 345
1 # Et veiskilt som viser vei til biblioteket # Det informerer. # 12345
1 # En venn forteller at boka var spennende # Vennen får ikke noe for å si det. # 12345
1 # En avis skriver om at brua er stengt # Det er en nyhet. # 1234
1 # Et oppslag på skolen om at noen har mistet en jakke # Ingen har betalt, og ingen vil selge. # 1234
1 # En journalist tester fem sykler og betaler for dem selv # Da kan hun si hva hun mener. # 345
`, { sp: "Er dette reklame?", en: t => `**${pkt(t)}**\n\nEr dette reklame?`, alle: k => `Hvilke er **${k.toLowerCase()}**?`, hint: "Hvem har betalt, og hva får de igjen?" });
const AIDA = [["Oppmerksomhet", ["Et kjempestort øye på plakaten får deg til å snu deg", "En høy lyd starter filmen", "Plakaten er skrikende gul på en grå vegg"]], ["Interesse", ["Du leser videre for å finne ut hva det handler om", "«Visste du at sekken kan bli til en stol?»", "Du får vite noe nytt om produktet"]], ["Ønske", ["Folk på bildet ler og har det gøy med produktet", "«Tenk deg en sommer med denne båten»", "Du begynner å tenke at du vil ha den"]], ["Handling", ["«Kjøp i dag!»", "En knapp der det står «Bestill her»", "«Billetter i luka fra klokka fem»"]]];
const rkAida = (n, r) => { if (n < 3 || r.av([0, 1])) { const i = r.hel(0, 3), t = r.av(AIDA[i][1]); return { type: "valg", sp: `Reklame kan virke i fire steg: oppmerksomhet, interesse, ønske og handling.\n\nHvilket steg er dette?\n\n**${pkt(t)}**`, valg: AIDA.map(x => x[0]), svar: AIDA[i][0], hint: "Får det deg til å se, lese videre, ville ha eller gjøre noe?", losning: `${AIDA[i][0]}. Modellen kalles **AIDA** etter de engelske ordene attention, interest, desire og action.` }; } return { type: "rekke", sp: "Sett reklamen i rekkefølge etter modellen **AIDA**: fra første blikk til kjøp.", svar: AIDA.map(x => r.av(x[1])), hint: "Først må du se den. Hva må skje før du kjøper?", losning: AIDA.map((x, i) => `${i + 1}. ${x[0]}`).join("\n") }; };
const rkRegn = lista([
  { g: "123", f: (n, r) => { const f = 50 * r.hel(4, 12), s = 50 * r.hel(1, 3); return regnut(`Reklamen sier: «Før ${f} kr, nå bare ${f - s} kr!»\n\nHvor mye sparer du hvis du kjøper?`, s, "kr", "Finn forskjellen på de to prisene.", `${f} − ${f - s} = **${s} kr**. Men trenger du det ikke, sparer du hele ${f - s} kr på å la være.`); } },
  { g: "345", f: (n, r) => { const b = 10 * r.hel(2, 6), h = 10 * r.hel(3, 7), a = b * h * 7 / 100; return regnut(`En plakat er ${b} cm bred og ${h} cm høy. Merket «Retusjert person» skal dekke omtrent **7 %** av bildet.\n\nHvor stor flate skal merket ha?`, a, "cm²", "Regn ut arealet av plakaten. Finn 1 %, og gang med 7.", `${b} · ${h} = ${tall(b * h)} cm². 1 % er ${tall(b * h / 100)} cm², så 7 % er **${tall(a)} cm²**.`, [[b * h / 100, "Det er 1 %."], [b * h, "Det er hele plakaten."]]); } },
  { g: "2345", f: (n, r) => { const m = r.hel(3, 9), d = r.av([5, 10, 15, 20]); return regnut(`Du går forbi ${m} reklameskilt på vei til skolen, og like mange på vei hjem.\n\nHvor mange ganger går du forbi et reklameskilt på **${d} skoledager**?`, 2 * m * d, "ganger", "Hvor mange blir det på én dag, tur og retur?", `2 · ${m} = ${2 * m} om dagen. ${2 * m} · ${d} = **${2 * m * d}**. Gjentakelse er et virkemiddel: Det vi ser ofte, husker vi.`, [[m * d, "Du har glemt veien hjem."]]); } }
]);
const rkBegr = begreper(`
reklame # betalt budskap som skal vekke oppmerksomhet eller selge # 12345
målgruppe # dem reklamen er laget for # 12345
stoppeffekt # det som fanger blikket først # 12345
slagord # kort setning som er lett å huske # 1234
logo # tegnet til en bedrift # 1234
budskap # det avsenderen vil si # 12345
avsender # den som står bak reklamen # 2345
retusjere # å endre på et bilde etter at det er tatt # 12345
sponsing # å gi penger mot å få vise navnet sitt # 345
influenser # en som mange følger, og som kan få betalt for å påvirke # 2345
`);
const rkQ = lesQ(`
12 # Hva er **reklame**? # Et budskap noen har betalt for, som skal få deg til å ville noe # Et bilde som henger ute på en vegg, uansett hva det handler om|En tekst uten bilder som du må lese to ganger|Et skilt fra kommunen som viser vei til badeplassen # Spør alltid: Hvem står bak, og hva vil de at jeg skal gjøre? # Hvem betaler, og hvorfor?
12 # Hvorfor er en banan i romdrakt lurt på en plakat? # Den får folk til å stoppe og se # Den gjør plakaten billigere å trykke|Den viser hvor bananer kommer fra|Den passer best i mørket # Noe uventet fanger blikket. Det kalles **stoppeffekt**. # Ville du gått rett forbi?
12 # Hva er et godt **slagord**? # Kort og lett å huske # Langt og fullt av tall|Skrevet bak på plakaten|Likt navnet på gata # Rytme, rim og få ord gjør at det setter seg. # Hvilke slagord husker du selv?
123 # Reklamen er laget for **småbarnsforeldre**. Hva kaller vi dem? # Målgruppen # Stoppeffekten|Avsenderen|Slagordet # Målgruppen bestemmer farger, ord, bilder og hvor plakaten henger. # Hvem sikter reklamen mot?
234 # Hvorfor er det en regel om at reklame skal være **lett å kjenne igjen** som reklame? # Så vi vet at noen prøver å påvirke oss # Så reklamene kan bli større enn andre bilder|Så vi slipper å se på dem en gang til|Så de som lager dem, kan få betalt # Det gjelder også når en influenser viser fram noe hun er betalt for. # Hører du annerledes på et råd når du vet at det er betalt?
234 # På bildet er sjokoladen fotografert **nedenfra**, og den fyller hele plakaten. Hva er virkningen? # Den virker stor og mektig # Den virker liten og billig|Den virker gammel og tørr|Den virker langt unna # Froskeperspektiv og nært utsnitt gjør ting større enn de er. # Hvordan ser et hus ut når du står helt inntil?
234 # Det regnes som retusj når huden glattes ut på et bilde. Hvorfor har Norge en merkeregel for det? # Så vi husker at kroppen ikke ser slik ut i virkeligheten # Så fotografen kan få igjen pengene for filteret|Så bildet blir skarpere når det trykkes i avisen|Så modellen kan bruke bildet i passet sitt # Regelen har vært i bruk siden 1. juli 2022. # Hva kan skje med oss når vi bare ser «perfekte» kropper?
345 # En annonse viser en **ekte person** der kroppen er endret med kunstig intelligens. Hva gjelder? # Den skal merkes på samme måte som annen retusj # Den er forbudt å vise fram på skjerm|Den trenger ikke merke, for maskinen gjorde det|Den skal merkes bare hvis noen klager på den # Det er ikke verktøyet som avgjør, men at en ekte kropp er endret. # Er det kroppen eller verktøyet regelen handler om?
345 # Reklamen sier «**Opptil** 70 % rabatt». Hva kan det bety? # At bare én av varene har 70 % # At alle varene har minst 70 %|At prisen alltid er 70 kroner|At alt er gratis etter klokka sju # Små ord som «opptil», «fra» og «nesten» forandrer hele løftet. # Hva er det minste rabatten kan være?
345 # Hva kan reklame **ikke** gjøre når den er rettet mot barn? # Be barn rett ut om å kjøpe # Vise farger som barn liker|Ha tegninger av dyr|Bruke korte setninger # Loven beskytter barn ekstra. Reklame skal heller ikke utnytte at noen er usikre på kroppen sin. # Hvem er lettest å lure?
345 # Den **franske** kunstneren Jules Chéret laget plakater i farger i Paris fra 1860-årene. Hvorfor forandret det byen? # Gatene ble fulle av store, fargerike bilder # Alle museene måtte flytte ut av sentrum|Folk sluttet å gå på teater og konsert|Husene måtte males i svart og hvitt # Plakatene var trykt med stein, i en teknikk som heter litografi. # Hvordan så gatene ut før fargetrykk?
45 # Du skal lage en **antireklame**, altså en reklame som får folk til å tenke. Hva er en god idé? # Bruke samme stil som reklamen, men snu budskapet # Skrive at alle som kjøper noe, er dumme|Kopiere en ekte logo og selge plakaten videre|Lage et bilde som ingen kan forstå # Når vi tror at vi ser en vanlig reklame, blir overraskelsen større. Lag din egen logo. # Hvor sitter overraskelsen?
45 # To reklamer selger samme sekk. Den ene viser en fjelltopp, den andre en skolegård. Hva er ulikt? # Målgruppen og drømmen de selger # Hvor mye sekken egentlig rommer|Hva sekken er sydd av|Hvem som eier fjellet # Reklame selger ofte en følelse sammen med tingen. # Hvem ser for seg hva?
5 # Hva er det **beste** spørsmålet å stille når du har lyst på noe etter en reklame? # Ville jeg ha ønsket meg dette i går? # Er fargen på bildet blå eller grønn?|Hvor mange ganger ble reklamen vist?|Hvem i klassen har sett reklamen først? # Reklame skaper ønsker vi ikke visste om. Vent et døgn, og kjenn etter igjen. # Kom ønsket fra deg eller fra reklamen?
`);
const rkP = lesP(`
12 # Reklame er laget for å påvirke deg. # Reklame er bare til pynt.
12 # Et slagord skal være kort. # Et slagord skal være så langt som mulig.
123 # En influenser kan få betalt for å vise fram ting. # Det en influenser viser, er aldri reklame.
234 # Er kroppen endret på bildet, skal reklamen merkes. # Kroppen kan endres fritt i reklame uten merke.
234 # Merket «Retusjert person» skal stå øverst til venstre. # Merket «Retusjert person» skal stå på baksiden.
345 # Å fjerne en kvise på bildet er retusj. # Å fjerne en kvise er for lite til å regnes som retusj.
345 # Reklame kan selge en følelse sammen med en ting. # Reklame inneholder bare fakta om varen.
45 # Reklame mot barn har egne regler. # Barn er ikke beskyttet av noen regler om reklame.
`);
const rkRek = rekkene(`
234 # Klassen skal lage plakat for en forestilling. Hva er rekkefølgen? # Finn ut hvem som skal komme|Velg det viktigste budskapet|Lag små skisser|Tegn den beste i stort|Heng den der målgruppen går # Hva bestemmer hva som skal stå på plakaten? # Målgruppe → budskap → skisser → plakat → riktig sted.
345 # Du skal analysere en reklame. Hva er rekkefølgen? # Beskriv det du ser|Finn virkemidlene, som farge, skrift og utsnitt|Finn ut hvem målgruppen er|Si hva reklamen vil at du skal tro|Vurder om den er ærlig # Begynn med det du kan peke på. # Se → virkemidler → målgruppe → budskap → vurdering.
`);
const rkLag = tegnsel([
  { g: "1234", sp: "Tegn en reklame for **noe som er gratis**: regn, en klem, stillhet eller en tur. Få folk til å ville ha det!", o: { format: "staaende", farger: ["rød", "blå", "gul", "svart", "grønn"] }, sjekk: ["Det er ett tydelig blikkfang", "Slagordet har høyst fem ord", "Du kan si hvem målgruppen er"], hint: "Hvilken følelse gir det? Tegn følelsen, og ikke bare tingen.", los: "Bytt med en annen: Hva stoppet blikket først? Fikk dere lyst på det?" },
  { g: "345", sp: "Tegn en **logo** til en oppdiktet butikk som reparerer sykler, klær eller leker.", o: { format: "kvadrat", farger: ["svart", "blå", "oransje"] }, sjekk: ["Den ligner ikke på en ekte logo", "Den virker også når den er liten som et frimerke", "Den virker i bare én farge"], hint: "Kan to ting slås sammen, som en skiftenøkkel og et hjerte?", los: "Tegn den på nytt så liten som en tommelnegl. Alt som forsvinner da, kan du ta bort." }
]);
sjette({
  id: "kh6-reklame", kap: "Skrift, tall og reklame", navn: "Reklame og retusjering", ikon: "📣", om: "Se hvordan reklame virker, og når et bilde er endret.",
  forklar: () => [
    { t: "**Reklame** er et budskap noen har betalt for. Den skal få deg til å stoppe, huske og ville noe. Trykk på delene i plakaten.", f: F.bilde("plakatdeler", { utforsk: true }) },
    { t: "Reklame virker ofte i **fire steg**: Du ser den, blir nysgjerrig, får lyst på noe og gjør noe. Modellen heter AIDA.", f: F.tabell([["Steg", "Hva skjer?"], ["Oppmerksomhet", "«Hva er det der?»"], ["Interesse", "«Det må jeg lese mer om.»"], ["Ønske", "«Jeg vil ha!»"], ["Handling", "«Jeg kjøper.»"]]) },
    { t: "En plakat må virke på **to sekunder**. Her får vi med oss navnet, bildet og når det skjer, i riktig rekkefølge.", f: F.plakat("loppemarked", "god", { linjer: true }) },
    { t: "Her er den samme plakaten når **alt roper** samtidig. Da hører vi ingenting.", f: F.plakat("loppemarked", "trang") },
    { t: "Er **kroppen** til en person endret på bildet, skal reklame i Norge merkes med «Retusjert person» øverst til venstre. Slik har det vært siden juli 2022.", f: ANN("ov") },
    { t: "Sminke, lys og ny bakgrunn trenger ikke merke. Å gjøre midjen smalere eller fjerne en kvise må merkes. Regelen gjelder **influensere** også." },
    { t: "**Lag selv:** Lag en antireklame på 90 minutter: Den ser ut som en ekte reklame, men får folk til å tenke. Finn på ditt eget merke. Bruk ett blikkfang, ett slagord og få farger. Du har lyktes når noen først tror at den er ekte, og så **stopper opp**.", f: F.plakat("rydding", "god") }
  ],
  oppgave: blanding(["tgPPRReKAbqqpL", "tgPPMRKvAbqqepL", "tgPPMRKvAAbqqqepkL", "gPMRFKfAoqqqeprL", "gPMRFFfAoqqqeprL"], { t: rkDel.t, g: rkDel.g, P: rkPlak, M: rkMerke, R: rkRet.s, F: rkRet.f, k: rkRet.v, K: rkEr.s, v: rkEr.v, f: rkEr.f, A: rkAida, e: rkRegn, b: rkBegr.p, o: rkBegr.o, q: spm(rkQ), p: sanne(rkP, "Spør: Hvem har betalt, og hva vil de?"), r: rkRek, L: rkLag }),
  rask: raskAv(`
Dem reklamen er for # målgruppe
Får deg til å stoppe # stoppeffekt
Kort setning å huske # slagord
Tegnet til en bedrift # logo
Å endre på et bilde # retusjere
Den som står bak # avsender
Det reklamen vil si # budskap
Penger for å vise navnet # sponsing
Fire steg i reklame # AIDA
Kjent for å ha følgere # influenser
`)
});
}
