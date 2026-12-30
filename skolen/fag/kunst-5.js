/* Kunst og håndverk, 5. trinn, del 1: verktøy, materialer og reparasjon. Formatet står i OPPSKRIFT.md, og planen i plan/kunst-5.js.
   Del 2 (kunst-5b.js) er konstruksjon, ideer, tegning og kropp, del 3 (kunst-5c.js) farge, følelser, foto og kode, og del 4 (kunst-5d.js) klær, gjenstander, roller og utstilling. */
{
/* ---------- Hjelpere (de samme står i alle kunst-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Sofonisba|Kitty|Edvard|Bak-)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const femte = o => ferdighet({ fag: "kunst", trinn: 5, ...o });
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
/* ---------- Drill, limpistol og løvsag ---------- */
FIG.v = (k, b = 150) => F.verktoy(k, { b: +b, alt: "Et verktøy" });
FIG.gal = k => F.trygg(k, false);
FIG.rett = k => F.trygg(k, true);
FIG.tek = (k, i) => F.teknikk(k, +i, { b: 260, nr: false });
// To bord oppå hverandre, sett fra siden, med skrue eller bor. a og b er tykkelsen i mm
const TOBORD = (a, b, { skrue = 0, hull = 0, sp = "" } = {}) => { const k = 2.6, x = 70, y = 34, w = 190, bord = (y0, t, f) => `<rect x="${x}" y="${y0}" width="${w}" height="${t * k}" rx="3" fill="${f}" stroke="#7a5326" stroke-width="2"/>` + [.3, .6].map(q => `<path d="M${x + 8} ${y0 + t * k * q}q40 -4 80 0t${w - 100} 0" fill="none" stroke="#b98a4e" stroke-width="1.2" opacity=".8"/>`).join(""), H = y + (a + b) * k + 26; return F.svg(330, H, bord(y, a, "#efcf98") + bord(y + a * k, b, "#e3b877") + (skrue ? `<path d="M156 ${y}h18l-5 5v${skrue * k - 14}l-4 9l-4 -9v${-(skrue * k - 14)}z" fill="#9aa3b2" stroke="#3c4454" stroke-width="1.6"/>` : "") + (hull ? `<rect x="160" y="${y}" width="10" height="${hull * k}" fill="#5b3c1c"/>` : "") + STREK(60, y, 60, y + a * k) + STREK(60, y + a * k + 2, 60, y + (a + b) * k) + F.tx(26, y + a * k / 2 + 5, a + " mm", { s: 15 }) + F.tx(26, y + (a + b / 2) * k + 7, b + " mm", { s: 15 }), { alt: `To bord oppå hverandre, ${a} mm og ${b} mm tykke${sp}` }); };
const elDel = delene("drill_deler", `
bor # boret # Det skjærer hullet, og det kan byttes. # 1234
chuck # chucken # Holder boret fast. Sjekk alltid at boret sitter midt i. # 12345
moment # momentringen # Bestemmer hvor hardt drillen skrur før den gir etter. # 2345
bryter # bryteren # Trykk lett for sakte og hardere for fort. # 1234
retning # retningsvelgeren # Skifter mellom å skru inn og å skru ut. # 12345
grep # håndtaket # Her holder du fast med den sterkeste hånda. # 12
batteri # batteriet # Tas ut før du bytter bor. # 12345
motor # motoren # Får chucken til å gå rundt. # 345
`, { om: "drillen", jobb: "Hvilken del av drillen er dette?" });
const elK = kurvene(["Trygt", "Stopp!"], `
0 # Håret er satt opp før drillen startes. # Løst hår kan bli dratt inn av det som går rundt. # 12
0 # Trestykket er spent fast med to tvinger. # Da kan det ikke spinne rundt med boret. # 123
0 # Vernebrillene er på, også hos den som ser på. # Fliser kan sprette lenger enn du tror. # 1234
0 # Batteriet tas ut før boret byttes. # Da kan ikke drillen starte av seg selv i hendene dine. # 1234
0 # En trebit ligger under der boret skal ut. # Den beskytter benken, og undersiden fliser seg mindre. # 2345
0 # Eleven venter til boret står helt stille før flisene tas bort. # Et bor som går rundt, griper tak i alt. # 1234
0 # Limpistolen står på foten sin mellom hver gang den brukes. # Da ligger ikke den varme spissen mot bordet. # 123
0 # Læreren har vist drillen og sagt ja. # På skolen må du ha fått opplæring først. # 123
0 # Løvsagbladet er stramt før sagingen begynner. # Et slakt blad bøyer seg og ryker lettere. # 345
0 # Den nylimte skjøten får kjølne i ro før noen tar på den. # Limet er varmt lenge etter at det ser fast ut. # 2345
0 # Drillen starter sakte og øker når boret har fått tak. # Da glir ikke boret bort fra merket. # 345
0 # Støvet støvsuges opp etterpå. # Feier eller blåser du, virvler støvet opp i lufta. # 345
1 # Eleven holder trebiten i hånda mens det bores. # Biten kan spinne rundt, og boret kan gå i hånda. # 1234
1 # Skjerfet henger løst foran drillen. # Stoffet kan vikle seg rundt boret. # 123
1 # Fingeren tester om limet er varmt nok. # Både lavtemperatur- og høytemperaturlim kan gi brannsår. # 1234
1 # Arbeidshansker brukes ved drillen. # Hansker kan sette seg fast i det som går rundt, og dra hånda med. # 2345
1 # Drillen legges fra seg mens boret fortsatt snurrer. # Den kan hoppe eller gripe tak i noe på bordet. # 1234
1 # Limpistolen ligger på siden rett på papiret. # Spissen er varm, og limet renner ut. # 123
1 # Boret byttes mens batteriet sitter i og fingeren er på bryteren. # Drillen kan starte. # 2345
1 # En elev låner stikksaga fordi læreren er opptatt. # Den elektriske stikksaga er det en voksen som bruker. # 2345
1 # Støvet blåses bort så benken blir ren. # Da havner støvet i øyne og lunger. # 2345
1 # Eleven presser hardt på et bor som ikke vil inn. # Boret kan knekke. Stopp, og sjekk retningen og boret i stedet. # 345
1 # Kortermet genser, men tre lange halskjeder. # Smykker skal av før noe som går rundt, startes. # 234
1 # To elever står tett inntil den som borer. # Den som borer, trenger plass til å stå støtt. # 234
`, { sp: "Hva er trygt, og hva må stoppes? Sorter.", en: t => `Dette skjer i verkstedet:\n\n«${t}»\n\nHva sier du?`, alle: (k, i) => i ? "Velg alt som må stoppes." : "Velg alt som er trygt.", hint: "Tenk på tre ting: noe som går rundt, noe som er varmt, og noe som kan sprette." });
const elQ = lesQ(`
12 # Hva må du ha gjort før du bruker drillen på skolen? # Fått opplæring og et ja fra læreren # Sett på en venn som bruker den hjemme|Fylt ti år, for da er det alltid lov ~ Det finnes ingen slik felles aldersgrense. Skolen bestemmer.|Prøvd den litt på egen hånd først # Læreren må vite at du kan reglene, og at det er trygt akkurat nå. # Hvem har ansvaret i verkstedet?
12 # Hvorfor lager du en liten grop med en syl før du borer? # Så boret ikke sklir bort fra merket # Så hullet blir større enn boret|Så treet blir mykere å bore i|Så du slipper å spenne fast trestykket # Spissen på boret legger seg i gropa og blir der. # Tenk på hva et spisst bor gjør på en glatt flate. # tek:bore:1
12 # Hva er dette verktøyet best til? # Sage buer og figurer i tynn plate # Sage tykke planker av i to|Skjære stoff og filt etter mønster|Sage metallrør # Løvsaga har et blad som er tynt som en tråd. Derfor kan den svinge. # Se hvor tynt bladet er. # v:lovsag
12 # Hvorfor skal spissen på limpistolen ha tid til å bli varm? # Limet må smelte for å komme ut og feste seg # Treet må varmes opp for å bli mykt|Batteriet må rekke å lade seg helt opp|Spissen må rense seg selv # Limstangen er fast når den er kald. Varmen gjør den flytende. # Hva er limstangen før og etter at den er varm?
123 # Noen har brent seg på varmt lim. Hva gjør dere først? # Lunkent, rennende vann i 20 minutter # En isbit rett på såret ~ Is kan skade huden mer.|Smør eller krem på såret ~ Fett holder på varmen og skal ikke på en brannskade.|Plaster med en gang, så får det hvile # Rennende vann på omtrent 20 grader kjøler huden ned. Si fra til en voksen med en gang. # Huden må kjøles, men ikke fryses.
123 # Hva er **farlig** på bildet? # Håret kan bli dratt inn av boret # Boret kan bli sløvt av håret|Hun står for langt unna drillen|Lampa over arbeidet er slått av # Et bor går rundt mange ganger i sekundet. Sett opp håret, og ta av skjerf og smykker. # Hva er tegnet i den røde ringen? # gal:har
123 # Hva er **farlig** på bildet? # Ermet kan vikle seg rundt boret # Ermet kan bli skittent av støvet|Boret går for sakte til å lage hull|Boret kommer til å bli for varmt # Brett opp ermene, og ta av alt som henger løst. # Hva henger løst? # gal:erme
12 # Hva er **farlig** på bildet? # Fingeren er under den varme spissen # Limet er for kaldt til å feste|Pistolen har feil farge på limet|Trebiten er for liten til å limes # Lim drypper nedover. Hold hånda ved siden av, aldri under. # Hvor havner en dråpe som faller? # gal:limpistol
234 # Du skal skru sammen to bord. Hvorfor borer du et hull først? # Da sprekker ikke treet når skruen går inn # Da trenger du ikke å velge riktig skrue|Da sitter skruen like godt uten gjenger|Da blir bordene tykkere der skruen sitter # Skruen trenger plass. Er hullet litt tynnere enn skruen, får gjengene fortsatt tak i treet. # Hva skjer med fibrene når noe tykt presses inn? # tek:skru_tre:1
234 # Boret går rundt, men det blir ikke noe hull. Hva sjekker du først? # Om drillen står på riktig retning # Om treet er pusset godt nok|Om batteriet er satt inn opp ned ~ Da ville ikke drillen gått rundt i det hele tatt.|Om vernebrillene sitter godt nok # Går boret baklengs, skraper det bare. Skyv retningsvelgeren over og prøv igjen. # Boret kan gå to veier.
234 # Du har en skrue med kryss i hodet. Skrujernet hopper ut hele tiden. Hva er den vanligste grunnen? # Bitsen har feil størrelse, eller du trykker for lett # Skruen er for ny til å brukes|Treet er av bjørk i stedet for furu|Du har skrudd med klokka ~ Med klokka er riktig vei inn. # Bitsen må fylle krysset helt, og du må trykke rett nedover mens du skrur. # Hva må passe sammen?
234 # Hvorfor er det lurt å bruke drillen på lav fart når du skrur? # Du rekker å stoppe når hodet er i flukt # Skruen blir varmere og sitter bedre|Batteriet lades mens drillen går sakte|Lav fart lager et større hull # I høy fart går skruen fort for dypt, eller sporet i hodet blir ødelagt. # Hva må du passe på helt på slutten?
234 # Hvordan skal tennene på løvsagbladet peke? # Ned mot håndtaket # Opp mot buen|Inn mot deg selv|Bort fra platen på begge sider # Da skjærer saga når du drar ned, og platen holdes nede mot bordet. # Når bruker du mest kraft: når du drar ned eller skyver opp?
2345 # Hvem skal bruke den elektriske stikksaga på 5. trinn? # En voksen # Den eleven som er sterkest i armene|Alle som har på seg vernebriller|To elever sammen, så de kan passe på hverandre # Merk opp streken selv, og la en voksen sage. Selv kan du bruke løvsag. # Det er en av verktøyene du bare skal se på. # v:stikksag
345 # Du skal sage ut et hjerte **inne i** en plate med løvsag. Hvordan får du bladet inn? # Bore et hull og tre bladet gjennom det # Sage inn fra kanten og lime sporet igjen ~ Da synes snittet, og platen blir svakere.|Slå bladet gjennom platen med en hammer|Bøye platen til den sprekker i midten # Løsne bladet i den ene enden, tre det gjennom hullet og fest det igjen. # Bladet kan løsnes i den ene enden.
345 # Limet på limpistolen fester dårlig på en glatt metallboks. Hva er den beste forklaringen? # Limet kjølner før det får tak i flaten # Metallet suger opp limet for fort|Metallet er for lett til å limes|Limet blir varmere av metallet # Metall leder varmen bort fort, og en glatt flate gir lite å gripe i. # Hva skjer med varmen når den treffer metall?
345 # Hvorfor er smeltelim et dårlig valg til en hylle som skal bære bøker? # Limet er mykt og slipper når det drar mye # Limet er for sterkt og ødelegger treet|Limet gjør at treet råtner etter en uke|Limet tørker aldri på innsiden # Smeltelim er raskt og fint til papp og modeller. Skruer og trelim passer bedre til noe som skal bære. # Tenk på hva som skjer når noe tungt henger der hver dag.
345 # Hva er det beste stedet å sette to skruer når du fester en list? # Litt fra endene, så treet ikke sprekker # Helt ytterst i hver ende av lista|Rett ved siden av hverandre i midten|Samme sted, den ene oppå den andre # Nær enden er det lite tre å holde på, og det sprekker lett langs fibrene. # Hvor sprekker et trestykke lettest?
45 # En bruksanvisning sier: «Skru inn skruen, og bor hullet etterpå.» Hva er galt? # Hullet må bores før skruen går inn # Skruen må limes fast før den skrus inn|Hullet skal alltid være tykkere enn skruen|Det skal ikke bores når man bruker skruer # Hullet skal gi skruen plass, så det må komme først. # Hva skal hullet være godt for?
45 # Hullet på undersiden av platen ble ru og fliset. Hva gjør du annerledes neste gang? # Legger en trebit tett under platen # Borer fortere på slutten|Pusser platen før jeg begynner|Bruker et tykkere bor med mer kraft # Når boret kommer ut, river det med seg fibre som ikke har noe å støtte seg mot. # Hva støtter fibrene der boret kommer ut?
45 # Drillen gir fra seg en knatrende lyd, og skruen går ikke lenger inn. Hva betyr det? # Momentringen har gitt etter # Batteriet er i ferd med å ta fyr|Chucken har mistet taket i boret|Skruen har fått feil gjenger av varmen # Momentringen stopper kraften når det blir tungt. Så hopper ikke skruhodet for dypt. Trengs det mer, stilles den på et høyere tall. # En av delene på drillen skal si stopp.
45 # Hvorfor er det dumt å stramme løvsagbladet for lite? # Bladet bøyer seg, og snittet blir skjevt # Bladet blir varmt og limer seg fast|Tennene snur seg den andre veien|Platen blir tyngre å holde fast # Et stramt blad holder seg rett. Når du knipser i det, skal det gi en lys tone. # Tenk på en slakk og en stram snor.
5 # Du skal lage 30 like hull på samme avstand fra kanten. Hva sparer mest tid uten å bli unøyaktig? # En mal med hull, som flyttes bortover # Å måle bare det første og gjette på resten|Å bore med det tykkeste boret|Å la fem elever bore samtidig på samme list # En mal av en trebit gjør at alle hullene havner likt. Slik jobber snekkere også. # Kan du måle én gang og bruke målet om igjen?
5 # Du kan velge mellom spiker, skrue og smeltelim til en fuglekasse som må kunne åpnes og vaskes. Hva velger du til lokket? # Skruer, for de kan skrus ut igjen # Smeltelim, for det går raskest|Spiker, for den synes minst|Lim og spiker sammen, så det aldri løsner # Skal noe åpnes igjen, må festet kunne tas opp uten å ødelegge treet. # Tenk på det som skal skje om et år.
`);
const elP = lesP(`
12 # Boret er det som skjærer hullet. # Batteriet er det som skjærer hullet.
12 # Vernebriller skal på før drillen startes. # Vernebriller trengs bare når du skrur.
12 # Løvsaga har et svært tynt blad. # Løvsaga har et tykt og bredt blad.
123 # Lim fra en limpistol er varmt nok til å gi brannsår. # Lim fra en limpistol for barn er aldri varmt nok til å brenne.
123 # Skruer kan skrus ut igjen, så tingen kan repareres. # Skruer sitter fast for alltid når de først er inne.
234 # Et bor til skruehull skal være litt tynnere enn skruen. # Et bor til skruehull skal være litt tykkere enn skruen.
234 # Skruen går inn når du skrur med klokka. # Skruen går inn når du skrur mot klokka.
2345 # En trebit under platen gir mindre fliser på baksiden. # En trebit under platen gjør at boret går skjevt.
345 # Teip rundt boret kan vise hvor dypt du skal bore. # Teip rundt boret gjør hullet jevnere inni.
345 # Løvsagbladet skal være stramt. # Løvsagbladet skal henge litt løst, så det svinger bedre.
345 # Når du svinger med løvsag, dreier du platen og sager på stedet. # Når du svinger med løvsag, vrir du buen hardt til siden.
2345 # Limpistol passer godt til papp og modeller. # Limpistol passer godt til det som skal bære mye vekt.
45 # Hansker skal av ved verktøy som går rundt. # Hansker beskytter hendene best ved verktøy som går rundt.
45 # Støv fra tre bør suges opp, ikke blåses bort. # Støv fra tre er helt ufarlig når det er fra norsk skog.
12345 # En voksen bruker den elektriske stikksaga. # Elever på 5. trinn bruker den elektriske stikksaga selv.
`);
const elRek = rekkene(`
12 # Du skal bore et hull. Hva er rekkefølgen? # Merk stedet med et kryss|Lag en grop midt i krysset med sylen|Sett boret i gropa og bor rett ned|Vent til boret står stille|Støvsug bort flisene # Merket kommer først. # Krysset viser stedet, og gropa holder boret på plass. Flisene tas først når ingenting går rundt.
123 # Du skal lime med limpistol. Hva er rekkefølgen? # Legg et underlag på bordet|Sett i støpselet og vent til den er varm|Legg en stripe lim|Trykk delene sammen med en gang|Dra ut støpselet # Limet stivner fort, så delene må være klare. # Underlag først, og strømmen av til slutt. Limet stivner på noen sekunder.
234 # Du skal skru sammen to bord. Hva er rekkefølgen? # Spenn bordene sammen|Bor et hull som er litt tynnere enn skruen|Lag en liten senkning til skruhodet|Skru inn til hodet er i flukt # Bordene må ligge i ro før noe annet skjer. # Spenn → bor → senk → skru. Da sprekker ikke treet, og skruhodet stikker ikke opp.
345 # Du skal sage ut en stjerne **inne i** en plate med løvsag. Hva er rekkefølgen? # Tegn stjernen på platen|Bor et hull inni stjernen|Løsne bladet i den ene enden, og tre det gjennom hullet|Fest og stram bladet|Sag langs streken # Bladet må gjennom platen før du kan sage. # Hullet gir bladet en vei inn. Etterpå løsner du bladet igjen og tar det ut.
345 # Du skal bytte bor i drillen. Hva er rekkefølgen? # Slipp bryteren og vent til boret står stille|Ta ut batteriet|Åpne chucken og ta ut boret|Sett det nye boret midt i chucken|Stram chucken godt|Sett batteriet i igjen # Strømmen skal være borte før fingrene er nær boret. # Stille → batteriet ut → bytt → stram → batteriet i.
45 # Skruen ble skjev, og treet begynte å sprekke. Hva gjør du? # Stopp med en gang|Snu retningen og skru ut|Flytt litt vekk fra sprekken|Bor et nytt, tynnere hull|Skru inn på nytt # Den skjeve skruen må ut før du kan begynne på nytt. # Stopp, skru ut, flytt, bor og prøv igjen. En skrue som er skjev fra start, blir aldri rett av mer kraft.
`);
const JOBB = R(`
Lage et rundt hull i en planke # drill # lovsag|fil|hammer
Sage ut en sommerfugl i tynn finer # lovsag # fuksvans|drill|hovel
Lime en modell av papp på et par minutter # limpistol # hammer|loddebolt|drill
Sage en tykk planke av på tvers # fuksvans # lovsag|papirkniv|fil
Holde treet fast til benken # tvinge # hammer|vinkel|syl
Lage en liten grop før du borer # syl # skrutrekker|passer|nebbtang
Skru inn en skrue med kryss i hodet # stjerneskrutrekker # skrutrekker|syl|nebbtang
Beskytte øynene mot fliser # vernebriller # stovmaske|forkle|horselsvern
Hindre at støv kommer ned i lungene # stovmaske # vernebriller|horselsvern|forkle
Sjekke om hjørnet er 90 grader # vinkel # vater|passer|maalebaand
Dra ut en skjev spiker # knipetang # stjerneskrutrekker|syl|fil
Gjøre en rund trefigur helt glatt til slutt # sandpapir # drill|syl|knipetang
Sage en tynn list helt rett # ryggsag # lovsag|papirkniv|saks
`).map(([t, k, f]) => ({ t, k, f: D(f) }));
const elJobb = (n, r) => { const x = r.av(JOBB), v = k => ({ f: F.verktoy(k, { b: 100, alt: n < 3 ? F.VERKTOY[k].navn : "Et verktøy" }), ...(n < 3 && { t: F.VERKTOY[k].navn }) }), V = F.VERKTOY[x.k]; return { type: "valg", sp: `**Jobben:** ${x.t}.\n\nHvilket verktøy velger du?`, svar: v(x.k), feil: r.trekk(x.f, 3).map(v), hint: "Se for deg jobben. Hva skal verktøyet gjøre med materialet?", losning: `${stor1(V.navn)}: ${liten1(V.til)} ${V.husk}` }; };
const elRegn = lista([
  { g: "123", f: (n, r) => { const [a, b] = [r.av([12, 15, 18, 22]), r.av([18, 22, 28, 36])], d = r.av([8, 10, 12]); return regnut(`Hullet skal gå tvers gjennom det øverste bordet og ${d} mm ned i det nederste. Du setter en teipbit på boret for å se hvor dypt du er.\n\nHvor langt fra spissen skal teipen sitte?`, a + d, "mm", "Hele det øverste bordet pluss den biten du skal ned i det nederste.", `${a} mm gjennom det øverste bordet + ${d} mm ned i det nederste = **${a + d} mm**.`, [[a + b, "Da går hullet gjennom begge bordene."], [d, "Du må også gjennom hele det øverste bordet."], [a, "Da stopper boret mellom bordene."]], { fig: TOBORD(a, b) }); } },
  { g: "234", f: (n, r) => { const a = r.av([12, 15, 18]), b = r.av([18, 22, 28, 36]), M = [20, 25, 30, 35, 40, 45, 50, 60], maks = a + b - 3, s = Math.max(...M.filter(x => x <= maks)), l = r.trekk(M.filter(x => x !== s && x > a + 2), 3); return { type: "valg", sp: `Du skal skru sammen de to bordene. Spissen skal stoppe **minst 3 mm** før undersiden.\n\nHva er den lengste skruen du kan bruke?`, fig: TOBORD(a, b), svar: s + " mm", feil: l.map(x => x + " mm"), hint: "Finn først hvor tykke bordene er til sammen.", losning: `Til sammen: ${a} + ${b} = ${a + b} mm. Trekk fra 3 mm: ${maks} mm. Den lengste skruen som er ${maks} mm eller kortere, er **${s} mm**.`, hvis: Object.fromEntries(l.map(x => [x + " mm", x > a + b ? "Den stikker ut på undersiden." : x > maks ? "Da er det mindre enn 3 mm igjen til undersiden." : "Den går klar, men det finnes en lengre som også gjør det."])) }; } },
  { g: "345", f: (n, r) => { const e = r.av([3, 4, 5, 6]), m = r.hel(3, 3 + (n > 3) * 3), a = r.av([8, 9, 12, 15]), L = a * (m - 1) + 2 * e; return regnut(`En knaggrekke er ${L} cm lang. De ytterste hullene skal være ${e} cm fra hver ende, og det skal være ${tallord(m)} hull med lik avstand.\n\nHvor langt er det mellom hvert hull?`, a, "cm", "Trekk først fra endene. Tell så mellomrommene, ikke hullene.", `Fra første til siste hull: ${L} − ${e} − ${e} = ${L - 2 * e} cm. ${stor1(tallord(m))} hull har ${tallord(m - 1)} mellomrom: ${L - 2 * e} : ${m - 1} = **${a} cm**.`, [[(L - 2 * e) / m, "Du delte på antall hull. Det er ett mellomrom mindre enn det er hull."], [L / (m - 1), "Du glemte å trekke fra endene."]], { fig: F.svg(330, 84, `<rect x="15" y="22" width="300" height="34" rx="5" fill="#e8c085" stroke="#7a5326" stroke-width="2"/>` + [...Array(m).keys()].map(i => `<circle cx="${15 + 300 * (e + a * i) / L}" cy="39" r="5" fill="#4b3015"/>`).join("") + F.tx(165, 78, `${L} cm`, { s: 15 }), { alt: `En list på ${L} cm med ${m} hull` }) }); } },
  { g: "45", f: (n, r) => { const k = r.hel(3, 5), l = r.av([12, 15, 18, 20, 25]), s = r.av([1, 2]), t = k * l * 10 + (k - 1) * s; return regnut(`Du skal ha ${tallord(k)} biter på ${l} cm fra én list. Hvert sagsnitt spiser opp ${s} mm av treet.\n\nHvor mange **millimeter** list trengs til bitene og snittene mellom dem?`, t, "mm", "Gjør om til millimeter først. Hvor mange snitt er det mellom bitene?", `Bitene: ${k} · ${l * 10} mm = ${k * l * 10} mm. Mellom ${tallord(k)} biter er det ${tallord(k - 1)} snitt: ${k - 1} · ${s} mm = ${(k - 1) * s} mm. Til sammen **${tall(t)} mm**.`, [[k * l * 10, "Du glemte treet som blir til sagspon."], [k * l * 10 + k * s, "Mellom bitene er det ett snitt mindre enn det er biter."], [k * l + (k - 1) * s, "Husk å gjøre centimeter om til millimeter først."]]); } },
  { g: "2345", f: (n, r) => { const d = r.av([3, 4, 5, 6]), l = [d - 1, d, d + 1, d + 3]; return { type: "valg", sp: `Skruen er ${d} mm tykk. Hvilket bor velger du til hullet i det nederste bordet, der gjengene skal feste seg?`, svar: d - 1 + " mm", feil: l.slice(1).map(x => x + " mm"), hint: "Gjengene skal ha noe å bite i.", losning: `Hullet skal være litt tynnere enn skruen, altså **${d - 1} mm**. Da får skruen plass, men gjengene griper i treet.`, hvis: { [d + " mm"]: "Da blir det lite igjen til gjengene.", [d + 1 + " mm"]: "Skruen faller løst ned i hullet.", [d + 3 + " mm"]: "Skruen faller løst ned i hullet." } }; } }
]);
const elS = stegene(["bore", "skru_tre", "sage", "maale_merke"]);
femte({
  id: "kh5-elverktoy", kap: "I verkstedet", navn: "Drill, limpistol og løvsag", ikon: "🔩", om: "Bor, skru, lim og sag buer trygt.",
  forklar: () => [
    { t: "Dette er en **batteridrill**. Trykk på delene, og finn ut hva de gjør. Se særlig etter **bryteren**: lett trykk er sakte, hardt trykk er fort.", f: F.bilde("drill_deler", { utforsk: true }) },
    { t: "Slik borer du: **merk, spenn fast, bor rett**. Gropa fra sylen holder boret på plass, og trebiten under hindrer at det fliser seg.", f: kol(F.teknikk("bore", 1), F.teknikk("bore", 3)) },
    { t: "Noe som går rundt, griper tak i alt som henger løst. Derfor: **håret opp, skjerf og smykker av, briller på**. Hansker skal av. Ta ut batteriet før du bytter bor.", f: kol(F.trygg("har", false), F.trygg("har", true)) },
    { t: "Skal to bord skrus sammen, borer du et hull først, **litt tynnere enn skruen**. Da sprekker ikke treet. En teipbit på boret viser når du er dypt nok.\n\n18 mm + 10 mm = teip på 28 mm", f: TOBORD(18, 22, { hull: 28 }) },
    { t: "En **limpistol** smelter lim. Det er raskt og fint til papp og modeller, men ikke sterkt nok til noe som skal bære. Både spissen og limet **brenner**. Sett den på foten, og ta aldri på limet før det er kaldt.", f: kol(F.trygg("limpistol", true), F.trygg("limpistol", false)) },
    { t: "Til buer bruker du **løvsag** (til venstre). Tennene peker ned mot håndtaket. Sag rett opp og ned, og drei platen, ikke saga. Den elektriske **stikksaga** (til høyre) er det en voksen som bruker.", f: kol(F.verktoy("lovsag", { b: 150, alt: "Løvsag" }), F.verktoy("stikksag", { b: 150, alt: "Elektrisk stikksag" })) },
    { t: "**Prøv selv, der du har fått opplæring og læreren sier ja:** Merk tre punkter på en restebit, 5 cm fra hverandre. Lag grop, spenn fast og bor. Du trenger restebit, syl, tvinge, briller og drill, og omtrent 20 minutter. Du har fått det til når en spikkepinne står rett opp i hvert hull.", f: F.teknikk("bore", 4) }
  ],
  oppgave: blanding(["tvjsrqpbk", "tgjqpkbrRk", "gmqnrRkqpj", "gjqqnrRRkm", "jqqqRRrkpn"], { t: elDel.t, g: elDel.g, m: elDel.m, v: elK.v, k: elK.s, s: elDel.s, j: elJobb, q: spm(elQ), p: sanne(elP, "Se for deg at du står ved benken og gjør det."), r: elRek, b: elS.b, n: elS.n, R: elRegn }),
  rask: raskAv(`
Holder boret fast # chuck
Merker før du borer # syl
Holder treet i ro # tvinge
Sager buer # løvsag
Smelter lim # limpistol
Beskytter øynene # briller
Sier stopp i skruen # momentring
Tas ut før bytte av bor # batteri
Sager planker # fuksvans
Sjekker 90 grader # vinkel
Trekker ut spiker # knipetang
Gjør treet glatt # sandpapir
`)
});
/* ---------- Symaskin ---------- */
const syDel = delene("symaskin_deler", `
spoletapp # snelleholderen # Her står snella med overtråden. # 123
tradgiver # trådgiveren # Går opp og ned og gir ut passe mye tråd. # 12345
tradstrammer # trådstrammeren # Bestemmer hvor stramt overtråden sitter. # 2345
hjul # håndhjulet # Vri det mot deg når du vil flytte nåla sakte. # 12345
velger # stingvelgeren # Her velger du mellom rett søm, sikksakk og andre sting. # 1234
lengde # stinglengden # Høyt tall gir lange sting, og lavt tall gir korte. # 2345
tilbake # tilbakeknappen # Hold den inne for å sy noen sting bakover og feste sømmen. # 12345
nal # nåla # Fører overtråden ned gjennom stoffet. # 123
fot # trykkfoten # Holder stoffet flatt. Senk den før du syr. # 12345
undertrad # undertråden # Ligger på en liten spole under stoffet. # 12345
`, { om: "symaskinen", jobb: "Hvilken del av symaskinen er dette?" });
const syK = kurvene(["Før du syr", "Mens du syr", "Når sømmen er ferdig"], `
0 # Legg stoffet rett mot rett. # Da havner sømrommet på innsiden når du bretter ut.
0 # Løft trykkfoten og træ overtråden. # Med foten oppe er sporet åpent, så tråden glir inn på plass.
0 # Tegn sømlinjen 1 cm fra kanten. # Da har du en strek å følge.
0 # Sett knappenålene på tvers av sømlinjen. # Da er de lette å dra ut etter hvert.
0 # Senk trykkfoten ned på stoffet. # Er foten oppe, blir det en floke under stoffet.
0 # Prøv stinget på en restebit. # Da ser du om tråden og lengden passer. # 2345
1 # Hold fingrene flatt på hver side av foten. # Da er de aldri i veien for nåla.
1 # La maskinen dra stoffet framover selv. # Drar du, kan nåla bøye seg og knekke.
1 # Ta ut nålene før de kommer til foten. # Treffer maskinnåla en knappenål, kan den knekke.
1 # Snu stoffet i hjørnet med nåla nede. # Nåla holder stoffet på plass mens du snur.
1 # Trykk rolig på pedalen. # Pedalen styrer farten.
2 # Klipp av trådene. # Løse tråder setter seg fast i neste søm.
2 # Press sømrommet flatt til hver side. # En voksen er med ved strykejernet. Da blir sømmen glatt.
2 # Sy sikksakk utenfor den ferdige sømmen, så kanten ikke rakner. # Sikksakk holder de løse trådene på plass. # 2345
2 # Brett ut, og se på sømmen fra retten. # Fra retten skal du bare se en fin linje.
`, { sp: "Når gjør du dette? Sorter.", en: t => `«${t}»\n\nNår gjør du dette?`, alle: (k, i) => `Velg alt du gjør **${["før du syr", "mens du syr", "når sømmen er ferdig"][i]}**.`, hint: "Se for deg hele arbeidet fra stoffbit til ferdig søm." });
FIG.sytrygg = b => F.trygg("symaskin", b === "ja");
FIG.jern = b => F.trygg("strykejern", b === "ja");
FIG.somrom = i => F.teknikk("somrom", +i, { b: 260, nr: false });
FIG.sy = i => F.teknikk("symaskin_sy", +i, { b: 260, nr: false });
// To stoffbiter som skal sys sammen: bredde ferdig, bredde klippet
const SYBIT = (f, r) => F.svg(320, 150, `<rect x="40" y="22" width="240" height="84" fill="#f6d9c3" stroke="#a3603c" stroke-width="2"/><rect x="64" y="22" width="192" height="84" fill="#bcd6ef" stroke="#34506e" stroke-width="2" stroke-dasharray="7 5"/>` + F.tx(160, 70, "ferdig: " + f + " cm", { s: 16, f: "#1d2b3a" }) + STREK(40, 120, 280, 120) + F.tx(160, 142, "klipp: ?", { s: 16 }), { alt: `Et stoffstykke. Innenfor den stiplede sømlinjen er det ${f} cm bredt, og det er ${r} cm sømrom på hver side` });
const syQ = lesQ(`
12 # Hvor skal fingrene være når maskinen syr? # Flatt på hver side av foten # Rett foran nåla, så stoffet ikke sklir|Oppå trykkfoten så den ligger stille|På nåla så den ikke hopper ut # Da styrer du stoffet uten at fingrene kommer nær nåla. # Hva på maskinen er spisst og går fort? # sytrygg:ja
12 # Hvem skal trykke på pedalen? # Den som syr, og ingen andre # Den som sitter nærmest gulvet|En venn, så den som syr kan se bedre etter|To stykker, så farten blir jevn # Den som holder i stoffet, må også styre farten. Ellers kan nåla starte når du ikke venter det. # Hvem har fingrene nær nåla?
12 # Hva betyr «rett mot rett»? # De fine sidene av stoffet ligger mot hverandre # Kantene på stoffet er klippet helt rette|Sømmen går rett fram uten svinger|Baksidene av stoffet ligger mot hverandre # Når du bretter ut etterpå, havner sømrommet på baksiden. # «Retten» er navnet på en av sidene på stoffet. # somrom:1
12 # Hvor mange tråder trenger symaskinen for å lage sting? # To: en over og en under # Én lang tråd fra snella|Tre: en over, en under og en i midten|Så mange tråder som nåla har hull # Overtråden kommer fra snella, og undertråden fra spolen. De fanger hverandre i hvert sting. # Den ene tråden ligger gjemt.
12 # Hva gjør du **aller først** når du skal træ nåla? # Tar foten av pedalen # Trykker lett på pedalen|Senker trykkfoten og holder den nede|Vrir håndhjulet så fort du kan # Slå av maskinen eller ta foten helt bort. Da kan ikke nåla starte. # Hva kan få nåla til å bevege seg?
123 # Hvorfor syr du noen sting bakover i starten og på slutten? # Så sømmen ikke går opp # Så sømmen blir lengre enn stoffet|Så nåla blir skarpere|Så stoffet blir mykere i kanten # Trådene låser seg når de ligger dobbelt. # Hva skjer med en tråd som ikke er festet?
123 # Hva gjør trykkfoten? # Holder stoffet flatt mens du syr # Bestemmer hvor fort nåla går ~ Det gjør pedalen.|Klipper tråden når du er ferdig|Lager hull som nåla kan gå i # Under foten sitter det små tenner som flytter stoffet framover. # Den presser ned mot noe.
234 # Du skal sy et hjørne. Hvordan snur du stoffet? # Nåla nede, løft foten, snu og senk foten # Dra stoffet hardt rundt mens maskinen går|Løft både nåla og foten, og finn stedet igjen|Snu hele maskinen mens stoffet ligger i ro # Nåla holder stoffet fast i akkurat det punktet der hjørnet skal være. # Hva kan holde stoffet på plass når foten er oppe? # sy:4
234 # Det blir en stor floke av løse løkker **under** stoffet. Hva er den vanligste grunnen? # Overtråden er trædd feil # Stoffet er for tynt til å sys|Nåla er helt ny|Undertråden har feil farge # Træ på nytt med trykkfoten **oppe**. Løkker under stoffet kommer nesten alltid av overtråden. # Hvilken tråd er det for mye av?
234 # Hvorfor skal trykkfoten være oppe når du trær overtråden? # Da åpner trådstrammeren seg, så tråden glir inn # Da har du plass til å klippe tråden kort|Da kan nåla bevege seg fritt opp og ned|Da ruller snella litt raskere rundt # Er foten nede, er strammeren klemt igjen, og tråden legger seg utenpå. # Hva må tråden inn mellom?
234 # Hvilken stinglengde passer til en vanlig søm i bomull? # Omtrent 2,5 mm # Omtrent 0,5 mm ~ Da ligger stingene så tett at de er vanskelige å sprette.|Omtrent 8 mm ~ Så lange sting holder ikke, og mange maskiner kan ikke lage dem.|Omtrent 25 mm # 2,5–3 mm er vanlig. Til tråkling kan du velge det lengste stinget. # Se på en søm i genseren din.
345 # Nåla knekker når du syr gjennom fire lag denim. Hva er det beste rådet? # Bytte til en tykkere nål og sy saktere # Dra stoffet hardere gjennom maskinen|Bruke en tynnere nål, så den går lettere ned|Sy fortere, så nåla rekker gjennom # Nål nummer 90 eller 100 er kraftigere enn 80. På de tykkeste stedene kan du vri håndhjulet for hånd. # Hva må nåla tåle?
345 # Det står **80** på nåla. Hva betyr tallet? # Nåla er 0,8 mm tykk # Nåla er 80 mm lang|Nåla tåler 80 sting før den må byttes|Nåla passer til 80 grader i vask # Tallet er tykkelsen i hundredels millimeter. 70 er tynnere og 90 er tykkere. # Tallet er en tykkelse, men i svært små deler.
345 # Hvorfor skal du ikke dra i stoffet mens maskinen syr? # Nåla kan bøye seg og treffe metallet # Stoffet kan skifte farge av det|Tråden på snella tar slutt før tiden|Sikksakken blir til en rett søm # Tennene under foten flytter stoffet. Drar du i tillegg, havner nåla skjevt. # Hva sitter fast i stoffet mens du drar?
345 # Sømmen er sydd feil. Hva er den beste måten å ta den opp på? # Klippe noen sting og dra ut tråden # Dra stoffene fra hverandre til tråden ryker|Klippe bort hele sømmen med stoffet rundt|Sy en ny søm oppå, så den gamle ikke synes # Bruk sprettekniv eller liten saks, klipp hvert tredje eller fjerde sting, og dra ut den andre tråden. # Stoffet skal kunne brukes igjen.
45 # Du klippet stoffet nøyaktig like bredt som posen skulle bli. Hva skjer? # Posen blir for smal # Posen blir for bred|Posen blir akkurat passe|Posen blir lengre i stedet for smalere # Sømrommet tar 1 cm på hver side. Det må legges til før du klipper. # Hvor blir det av stoffet utenfor sømmen?
45 # Hvorfor velger du sikksakk, og ikke rett søm, når du syr i strikket stoff? # Sikksakk kan strekke seg med stoffet # Sikksakk bruker mindre tråd|Strikket stoff har ingen rettside|Rett søm er bare lov i ull # En rett søm er stram og kan ryke når du drar i stoffet. # Hva skjer når du drar i en genser?
45 # Pilen på et mønster skal ligge parallelt med jarekanten. Hva kan skje hvis den ligger skjevt? # Plagget kan vri seg når det brukes # Fargen vaskes ut på den ene siden|Nåla klarer ikke å gå gjennom|Stoffet krymper til det halve # Trådene på langs strekker seg minst. Ligger delen skjevt, drar trådene i feil retning. # Hvilken vei strekker et vevd stoff seg minst?
5 # Du skal lage en pute med trykk på. Når er det lurest å trykke mønsteret? # Før putetrekket sys sammen # Når puta er sydd og fylt|Når bare tre av sidene er sydd|Etter at puta er vasket første gang # Da ligger stoffet flatt, og du kan begynne på nytt med én bit hvis noe blir feil. # Når ligger stoffet flatt?
5 # To elever syr hver sin pose. Den ene har sydd rundt med stinglengde 1, den andre med 5. Hvem får mest arbeid hvis sømmen må sprettes? # Den med stinglengde 1 # Den med stinglengde 5|De får nøyaktig like mye arbeid|Ingen, for sømmer kan ikke tas opp # Korte sting ligger tett. På 10 cm blir det rundt 100 sting med lengde 1, og rundt 20 med lengde 5. # Hvor mange sting er det på samme lengde?
`);
const syP = lesP(`
12 # Trykkfoten skal være nede når du syr. # Trykkfoten skal være oppe når du syr.
12 # Håndhjulet skal vris mot deg. # Håndhjulet skal vris bort fra deg.
12 # Vranga er baksiden av stoffet. # Vranga er den siden som skal vises.
123 # Knappenåler tas ut før de når trykkfoten. # Det er trygt å sy rett over knappenåler i full fart.
123 # Undertråden ligger på en spole under stoffet. # Undertråden kommer fra snella på toppen.
123 # Pedalen styrer farten. # Pedalen styrer hvor lange stingene blir.
234 # Sikksakk i kanten hindrer at stoffet rakner. # Sikksakk i kanten får stoffet til å rakne raskere.
234 # Løkker under stoffet kommer som regel av overtråden. # Løkker under stoffet kommer av at stoffet er skittent.
345 # En nål med tallet 90 er tykkere enn en med 70. # En nål med tallet 90 er kortere enn en med 70.
345 # Trådretningen følger jarekanten. # Trådretningen går alltid på skrå av jarekanten.
345 # Trådgiveren skal stå øverst når du begynner og slutter. # Trådgiveren skal stå nederst når du begynner og slutter.
45 # Et sømrom som presses flatt, gir en jevnere søm. # Et sømrom skal alltid klippes helt bort.
45 # Strekkstoff trenger et sting som gir etter. # Strekkstoff må sys med det korteste rette stinget.
12345 # Fingrene skal ligge på hver side av foten. # Fingrene skal skyve stoffet inn under nåla.
`);
const syRek = rekkene(`
123 # Du skal sy sammen to stoffbiter. Hva er rekkefølgen? # Legg stoffene rett mot rett|Fest med knappenåler|Sy langs sømlinjen|Klipp av trådene|Brett ut og press sømmen # Stoffene må ligge riktig før de festes. # Rett mot rett, nåler, sy, klipp og press.
234 # Du skal træ overtråden. Hva er rekkefølgen? # Løft trykkfoten|Sett snella på holderen|Før tråden ned og opp i sporet foran|Hekt tråden i trådgiveren|Stikk tråden gjennom nåla # Tråden følger veien fra snella til nåla. Foten løftes først. # Følg tallene på maskinen. Glemmer du trådgiveren, løper tråden fort ut av nåla.
345 # Du skal sy rundt et hjørne. Hva er rekkefølgen? # Stopp med nåla nede i stoffet|Løft trykkfoten|Snu stoffet|Senk trykkfoten|Sy videre # Hva holder stoffet mens foten er oppe? # Nåla er festepunktet. Derfor må den være nede før foten løftes.
45 # Du skal sy en enkel handlepose. Hva er rekkefølgen? # Tegn delene og legg til sømrom|Klipp ut|Sy brettet i åpningen|Sy sammen sidene og bunnen|Vreng posen # Åpningen er lettest å sy mens stoffet ligger flatt. # Brettekanten øverst sys før posen lukkes. Etterpå er det trangt å komme til.
`);
const syFeil = (n, r) => { const L = [["Det henger løse løkker under stoffet", "Træ overtråden på nytt med foten oppe"], ["Sømmen går opp i starten", "Sy noen sting bakover først"], ["Stoffet flytter seg ikke", "Sjekk at trykkfoten er nede"], ["Det kommer ingen ny undertråd", "Se etter om spolen er tom"], ["Nåla er bøyd", "Bytt nåla før du syr videre"], ["Kanten på stoffet rakner", "Sy sikksakk langs kanten"], ["Sømmen svinger ut og inn", "Tegn en strek og sy saktere"]], l = r.trekk(L, n < 4 ? 4 : 5); return { type: "par", sp: "Noe er galt. Hva gjør du? Koble problem og løsning.", par: l, hint: "Spør deg selv hvilken del av maskinen problemet handler om.", losning: l.map(x => `**${x[0]}:** ${x[1][0].toLowerCase() + x[1].slice(1)}.`).join("\n") }; };
const syRegn = lista([
  { g: "123", f: (n, r) => { const f = r.hel(10, 32), s = n > 1 && r.av([0, 1]) ? 1.5 : 1; return regnut(`En pute skal bli **${f} cm** bred når den er ferdig. Du bruker ${tall(s)} cm sømrom på hver side.\n\nHvor bredt skal du klippe stoffet?`, f + 2 * s, "cm", "Det er to sider. Begge trenger sømrom.", `${f} cm + ${tall(s)} cm + ${tall(s)} cm = **${tall(f + 2 * s)} cm**.`, [[f + s, "Du la til sømrom på bare den ene siden."], [f - 2 * s, "Sømrommet skal legges til, ikke trekkes fra."], [f, "Da blir puta for smal når den er sydd."]], { fig: SYBIT(f, tall(s)) }); } },
  { g: "345", f: (n, r) => { const b = r.av([18, 20, 24, 28]), h = r.av([25, 30, 35]), t = r.av([3, 4]); return regnut(`En pose av ett langt stoffstykke brettes dobbelt i bunnen, så det er bare søm på sidene. Posen skal bli ${h} cm høy, og du trenger ${t} cm til bretten i åpningen på hver side.\n\nHvor **langt** må stoffet være?`, 2 * (h + t), "cm", "Stoffet går ned på den ene siden og opp på den andre.", `Én side: ${h} + ${t} = ${h + t} cm. To sider: 2 · ${h + t} = **${2 * (h + t)} cm**. Bunnen er en brett, så der trengs det ikke sømrom.`, [[h + t, "Stoffet skal rekke både ned og opp igjen."], [2 * h + t, "Begge sidene trenger stoff til bretten i åpningen."], [2 * h, "Husk bretten i åpningen."]]); } },
  { g: "2345", f: (n, r) => { const l = r.av([2, 2.5, 4, 5]), cm = r.av([10, 20, 30]); return regnut(`Stinglengden er ${tall(l)} mm. Sømmen er ${cm} cm lang.\n\nOmtrent hvor mange sting blir det?`, cm * 10 / l, "sting", "Gjør om til millimeter først.", `${cm} cm = ${cm * 10} mm. ${cm * 10} : ${tall(l)} = **${tall(cm * 10 / l)} sting**.`, [[cm / l, "Husk å gjøre centimeter om til millimeter."], [cm * l, "Her må du dele. Hvor mange ganger får stinget plass?"]]); } },
  { g: "45", f: (n, r) => { const [b, h] = [r.av([12, 14, 16, 18]), r.av([10, 12, 13])], a = r.av([2, 3]), k = r.av([2, 3]), B = (b + 2) * a, H = (h + 2) * k; return regnut(`Du klipper lapper som er ${b} cm · ${h} cm ferdig, med 1 cm sømrom på alle sider. Stoffet er ${B} cm bredt og ${H} cm høyt. Lappene ligger alle samme vei.\n\nHvor mange lapper får du?`, a * k, "lapper", "Regn ut hvor stor hver lapp er før den sys.", `Hver lapp klippes ${b + 2} cm · ${h + 2} cm. Bortover: ${B} : ${b + 2} = ${a}. Nedover: ${H} : ${h + 2} = ${k}. Til sammen ${a} · ${k} = **${a * k} lapper**.`, [[a + k, "Gang antall bortover med antall nedover."]]); } }
]);
const syS = stegene(["somrom", "symaskin_tre", "symaskin_sy"]);
femte({
  id: "kh5-symaskin", kap: "I verkstedet", navn: "Sy på symaskin", ikon: "🧵", om: "Træ maskinen, sy rett og regn med sømrom.",
  forklar: () => [
    { t: "En symaskin syr med **to tråder**: overtråden fra snella og undertråden fra en spole under stoffet. Trykk på delene, og finn begge.", f: F.bilde("symaskin_deler", { utforsk: true }) },
    { t: "Ta foten av pedalen når du trær. **Løft trykkfoten**, og følg tallene: over toppen, ned og opp i sporet, gjennom trådgiveren og ned til nåla.", f: F.teknikk("symaskin_tre", 3) },
    { t: "Hendene **styrer**, og maskinen flytter stoffet. Legg dem flatt på hver side av foten, aldri foran nåla. Bare du styrer pedalen når du syr.", f: kol(F.trygg("symaskin", true), F.trygg("symaskin", false)) },
    { t: "Legg stoffene **rett mot rett**, altså med de fine sidene mot hverandre. Sett nålene på tvers, og ta dem ut før de når foten.", f: kol(F.teknikk("somrom", 1), F.teknikk("somrom", 2)) },
    { t: "Sy noen sting fram, noen bakover og så videre. Da er tråden festet. I hjørner: **nåla nede, foten opp, snu, foten ned**.", f: kol(F.teknikk("somrom", 3), F.teknikk("symaskin_sy", 4)) },
    { t: "**Sømrommet** er stoffet utenfor sømmen. Det må legges til på begge sider før du klipper.\n\nFerdig 20 cm, sømrom 1 cm: 20 + 1 + 1 = 22 cm", f: SYBIT(20, 1) },
    { t: "**Lag selv, sammen med en voksen som kan maskinen:** en liten pose. Klipp to biter på 17 cm · 22 cm. Sy en brett øverst på hver, legg dem rett mot rett og sy tre sider med 1 cm sømrom. Bruk 45–60 minutter. Du har lyktes når posen er 15 cm bred, og du ikke får en finger gjennom sømmen.", f: F.teknikk("somrom", 4) }
  ],
  oppgave: blanding(["tvjqpbk", "tgjqpkrbR", "gmsqnrRkqF", "sjqqnrRRkF", "jqqRRrkpFq"], { t: syDel.t, g: syDel.g, m: syDel.m, v: syK.v, k: syK.s, s: syDel.s, j: syDel.j, q: spm(syQ), p: sanne(syP, "Tenk på hva hver del av maskinen gjør."), r: syRek, b: syS.b, n: syS.n, R: syRegn, F: syFeil }),
  rask: raskAv(`
Holder stoffet flatt # trykkfoten
Styrer farten # pedalen
Flytter nåla for hånd # håndhjulet
Baksiden av stoffet # vranga
Den fine siden # retten
Stoffet utenfor sømmen # sømrom
Hindrer rakning # sikksakk
Tråden på spolen # undertråd
Tråden fra snella # overtråd
Tar opp en feil søm # sprettekniv
Tett kant på stoffet # jarekant
`)
});

/* ---------- Treskjøter ---------- */
FIG.sk = (k, v = "begge") => F.treskjot(k, { vis: v });
const SKJ = R(`
butt # butt i butt # Endene settes rett mot hverandre med lim og skruer. # Den er rask å lage, men svakest.
plugg # pluggskjøt # Runde pinner limes inn i hull i begge delene. # Pinnene hindrer at delene vrir seg.
tapp # tappskjøt # En tapp på den ene delen passer i et hull i den andre. # Den brukes i stoler og dører.
blad # bladskjøt # Halve tykkelsen tas bort i endene, så delene ligger jevnt. # Den gir stor limflate.
kryss # halvt i halvt # To hakk griper i hverandre der delene krysser. # Delene ligger i samme høyde.
gjaering # gjæring # To endekutt på 45 grader blir til et rett hjørne. # Den er pen på rammer, men må forsterkes.
finger # fingerskjøt # Mange like brede tenner griper i hverandre. # Alle tennene gir mye limflate.
sink # sinking # Tennene er bredest ytterst, så delene ikke kan dras fra hverandre. # Den holder selv når noen drar hardt i skuffen.
`).map(([k, navn, om, mer]) => ({ k, navn, om, mer }));
const skNavn = (n, r) => { const [x, ...f] = r.trekk(SKJ.filter(y => n > 1 || y.k !== "blad"), 4), v = r.av(["sammen", "fra", "begge"]); return { type: "valg", sp: "Hva heter denne skjøten?", fig: F.treskjot(x.k, { vis: v, alt: "En treskjøt" }), svar: x.navn, feil: f.map(y => y.navn), hint: "Se på endene: er de rette, på skrå, med pinner, med ett hull eller med mange tenner?", losning: `${stor1(x.navn)}. ${x.om} ${x.mer}`, hvis: Object.fromEntries(f.map(y => [y.navn, y.om])) }; };
const skBilde = (n, r) => { const [x, ...f] = r.trekk(SKJ, n < 3 ? 3 : 4), b = y => ({ f: F.treskjot(y.k, { vis: "fra", b: 150, alt: "En treskjøt" }) }); return { type: "valg", sp: `Hvilken skjøt er dette?\n\n«${x.om}»`, svar: b(x), feil: f.map(b), hint: "Se på hvordan delene er kuttet.", losning: `Det er **${x.navn}**. ${x.mer}` }; };
const skPar = (n, r) => { const l = r.trekk(SKJ, 3 + (n > 3)); return { type: "par", sp: "Koble hver skjøt med navnet.", par: l.map(x => [{ f: F.treskjot(x.k, { vis: "fra", b: 130, alt: "En treskjøt" }) }, x.navn]), hint: "Ta den enkleste først.", losning: l.map(x => `**${stor1(x.navn)}:** ${x.om}`).join("\n") }; };
const skTing = (n, r) => { const [sp, k, feil, los] = r.av(R(`
En skuff som skal åpnes og lukkes tusen ganger # sink # butt|gjaering|blad # Fingrene er bredest ytterst. Når noen drar i skuffen, låser de seg fast.
En bilderamme der hjørnene skal se like ut på begge sider # gjaering # butt|tapp|kryss # To kutt på 45 grader møtes i hjørnet. Skjøten må ofte forsterkes.
Et beltekryss under et bord, der begge listene skal ligge i samme høyde # kryss # butt|sink|finger # Halve tykkelsen er borte på hver list, så de fyller ut hverandre.
En pinnestol der beina skal tåle at noen sitter og vipper # tapp # butt|gjaering|blad # Tappen går inn i treet og blir holdt på alle sider.
En kasse du skal lage raskt med lim og skruer # butt # sink|tapp|plugg # Endene settes rett mot hverandre. Skruene gjør jobben.
Et rett hjørne der du borer hull og bruker små, runde pinner # plugg # gjaering|sink|kryss # Pinnene limes inn i begge delene.
En eske med mange like brede tenner i hjørnet # finger # gjaering|plugg|butt # Tennene er like brede hele veien. I sinking er de bredest ytterst.
To lister som skal skjøtes til én lengre, like tykk list # blad # sink|gjaering|finger # Halve tykkelsen er borte på hver, og de legges over hverandre.
`)), S = q => SKJ.find(x => x.k === q).navn; return { type: "valg", sp: `**Du skal lage:** ${sp[0].toLowerCase() + sp.slice(1)}.\n\nHvilken skjøt passer best?`, svar: S(k), feil: D(feil).map(S), hint: "Hva må skjøten tåle, og hvordan skal den se ut?", losning: { t: `**${stor1(S(k))}.** ${los}`, f: F.treskjot(k, { vis: "fra" }) } }; };
const limDel = kurvene(["Gjør limskjøten sterk", "Gjør limskjøten svak"], `
0 # Flatene er rene og uten støv. # Støv legger seg mellom limet og treet.
0 # Limet er strøket tynt utover hele flaten. # Et tynt lag er sterkere enn et tykt.
0 # Tvinger presser delene sammen. # Limet må ha press for å trenge inn i treet.
0 # Delene passer tett uten lim først. # Er det glipper, må limet fylle dem, og det er svakt.
0 # Skjøten har mange tenner som griper i hverandre. # Det gir større limflate. # 2345
0 # Delene får stå i ro så lenge det står på flaska. # Rører du dem for tidlig, slipper limet.
0 # Limet ligger mellom flater der fibrene går på langs. # På langs får limet mye bedre tak enn i endeveden. # 345
1 # Limet ligger i en tykk klump på midten. # Resten av flaten får ikke lim.
1 # Flatene er malt før de limes. # Da fester limet seg i malingen og ikke i treet.
1 # Delene blir løftet etter to minutter. # Trelim må ha tid til å tørke.
1 # Det er en glippe på 3 mm mellom delene. # Lim er dårlig til å fylle store glipper.
1 # Bare endeveden på den ene biten er limt. # Endeveden suger opp limet, og fibrene gir dårlig tak. # 345
1 # Støvet fra sagingen ligger igjen. # Limet fester seg i støvet.
1 # Det er lagt på lim, men ingen tvinger. # Uten press blir kontakten dårlig. # 234
`, { sp: "Hva gjør en limskjøt sterk eller svak? Sorter.", en: t => `«${t}»\n\nHva gjør dette med skjøten?`, alle: (k, i) => `Velg alt som gjør limskjøten **${i ? "svak" : "sterk"}**.`, hint: "Lim trenger ren flate, tett kontakt, press og tid." });
const skQ = lesQ(`
12 # Hva er en treskjøt? # Stedet der to tredeler er satt sammen # Et verktøy som strammer treet|En sprekk som kommer når treet tørker|En type tre som er lett å bøye # Skjøten holder delene sammen, ofte med en form som griper. # Hva gjør en skjøteledning?
12 # Hva gjør en tvinge når du limer? # Presser delene sammen # Tørker limet med varme|Kutter bort for mye lim|Måler om hjørnet er rett # Trelim trenger press mens det tørker. # Tenk på ordet «tvinge». # v:tvinge
12 # Lim tyter ut av skjøten når du strammer. Hva gjør du? # Tørker det bort med fuktig klut med en gang # Lar det tørke og maler over|Drar delene fra hverandre og begynner på nytt|Strør sagspon på så det ikke synes # Tørt lim lager glatte flekker som verken olje eller beis trenger inn i. # Er det lettest å ta bort før eller etter at det har tørket?
12 # Hva gjør du **før** du smører på lim? # Prøver om delene passer uten lim # Maler flatene med dekkende maling|Setter på tvingene så hardt du kan|Lar delene ligge i vann over natten # Når limet er på, har du dårlig tid. Da må alt passe. # Når har du best tid til å rette en feil?
123 # Hvilket verktøy viser om hjørnet er nøyaktig 90 grader? # Vinkel # Tvinge|Syl|Pussekloss # Legg vinkelen inn i hjørnet. Er det ingen lysglippe, er hjørnet rett. # Hva heter 90 grader i matte?
234 # Hvorfor er butt i butt den svakeste skjøten? # Liten flate, og endeved gir limet dårlig tak # Delene har for mange tenner som ryker|Den kan bare lages av myke treslag|Limet må være varmt, og det er det aldri # Fibrene i enden er som en bunt sugerør. Limet forsvinner inn i dem. # Hvordan ser enden av en planke ut? # sk:butt:fra
234 # Hva har fingerskjøt, sinking og bladskjøt til felles? # De gir større limflate enn butt i butt # De kan bare lages med maskin|De holder uten at delene passer sammen|De består av runde pinner i hull # Jo mer tre som møter tre, jo mer lim kan holde. # Tenk på hvor mye av delene som berører hverandre.
234 # Hvordan skal fibrene gå i en tapp? # På langs av tappen # På tvers av tappen|I sirkel rundt tappen|Det har ingenting å si # Tre er sterkest på langs. Går fibrene på tvers, knekker tappen lett. # Prøv å knekke en fyrstikk på langs og på tvers i tankene. # sk:tapp:fra
345 # Hvorfor er sinking sterkere enn fingerskjøt når du drar i skuffen? # Tennene er bredest ytterst og låser seg # Tennene er lengre og går gjennom hele skuffen|Den er limt med sterkere lim enn fingerskjøt|Den er laget av hardere tre enn fingerskjøt # Skråkantene gjør at delene bare kan komme fra hverandre den ene veien. # Se på formen til tennene. # sk:sink:fra
345 # Hvordan kan du gjøre et gjæret hjørne på en ramme sterkere? # Lime inn en liten trebit på tvers i hjørnet # Pusse kuttene til de er helt blanke|Bruke dobbelt så mye lim i hjørnet|Male hjørnet før det limes sammen # Biten i et spor på tvers av hjørnet gir ny limflate på langs av fibrene. # Hva mangler et kutt på 45 grader: form som griper, eller farge? # sk:gjaering:begge
345 # Møbelsnekkere legger gjerne små trebiter mellom tvingen og arbeidet. Hvorfor? # Så tvingen ikke lager merker # Så limet tørker fortere|Så tvingen blir lengre|Så skjøten ikke blir for sterk # Metallet presser hardt på et lite sted. Trebiten fordeler trykket. # Hva skjer når noe hardt presses mot noe mykt?
45 # Du skal lage en eske som skal kunne tas fra hverandre og pakkes flat. Hva velger du? # Hakk som skyves i hverandre, uten lim # Sinking med trelim|Butt i butt med smeltelim|Pluggskjøt med trelim # Skal noe tas fra hverandre, må skjøten holde på form alene. Slik er flere flatpakkede hyller laget. # Hva må du la være å bruke?
45 # Et bord i en skuff sprakk om vinteren. Skuffen sto trangt og kunne ikke gi etter. Hva er den beste forklaringen? # Treet krympet på tvers i den tørre lufta # Limet ble for sterkt i kulda|Treet ble lengre på langs i den tørre lufta|Skuffen var pusset med for fint papir # Tre krymper og sveller mest på tvers av fibrene. Derfor lar snekkere brede bord få litt plass. # Hva skjer med tre når lufta er tørr, og hvilken vei?
45 # En elev vil spare tid og hopper over prøvemonteringen. Hva kan gå galt? # Skjøten passer ikke, og limet er alt på # Limet blir hvitt i stedet for gjennomsiktig|Treet mister fargen sin|Tvingene kan ikke skrus til # Med lim på flatene er det for sent å file til. # Når oppdager du at en tapp er for tykk?
5 # Påstand: «En skjøt som er vanskelig å lage, er alltid den beste.» Hva er den beste kommentaren? # Nei, det kommer an på hva den skal tåle # Ja, for da har man brukt mest tid|Nei, for butt i butt er sterkest av alle|Ja, for enkle skjøter faller alltid fra hverandre # En kasse til vedkubber klarer seg med skruer. En skuff som dras i hver dag, trenger mer. # Finnes det oppgaver der en enkel skjøt er nok?
5 # Du lager et skrin av fire bord med fingerskjøt. Hvert felt (tann eller hull) er 10 mm bredt, og bordet er 90 mm høyt. Hvorfor er 90 mm et lurt mål? # Det blir 9 felt, så ett bord får tann både øverst og nederst # Det blir 9 felt, og da trengs det ikke lim i skjøten|Fordi 90 grader og 90 mm hører sammen|Fordi bordet da veier akkurat passe # Med et oddetall av felt blir skjøten lik øverst og nederst. # Del høyden på bredden av et felt, og tenk på hva som er øverst og nederst. # sk:finger:fra
`);
const skP = lesP(`
12 # En tvinge holder delene sammen mens limet tørker. # En tvinge varmer opp limet så det tørker.
12 # Butt i butt er den enkleste skjøten å lage. # Butt i butt er den vanskeligste skjøten å lage.
12 # Du bør prøve delene sammen før du limer. # Du bør lime først og se etterpå om delene passer.
123 # Trelim skal ligge i et tynt lag. # Trelim skal ligge i et tykt lag.
123 # To kutt på 45 grader blir et hjørne på 90 grader. # To kutt på 90 grader blir et hjørne på 45 grader.
234 # Stor limflate gjør skjøten sterkere. # Stor limflate gjør skjøten svakere.
234 # I halvt i halvt tas halve tykkelsen bort på hver del. # I halvt i halvt tas hele tykkelsen bort på den ene delen.
2345 # Plugger er runde pinner av tre. # Plugger er skruer uten hode.
345 # Endeved gir limet dårligere tak enn flaten på langs. # Endeved gir limet det beste taket av alle flater.
345 # Tre er sterkest på langs av fibrene. # Tre er sterkest på tvers av fibrene.
345 # Tennene i sinking er bredest ytterst. # Tennene i sinking er spisse ytterst.
45 # Tre krymper mest på tvers av fibrene. # Tre krymper mest på langs av fibrene.
45 # Et gjæret hjørne bør ofte forsterkes. # Et gjæret hjørne er sterkere enn alle andre skjøter.
`);
const skRek = rekkene(`
123 # Du skal lime to lister sammen. Hva er rekkefølgen? # Prøv delene uten lim|Stryk på et tynt lag lim|Sett på tvinger|Tørk bort limet som tyter ut|La det stå i ro # Sjekk først, lim etterpå. # Limet tyter først ut når du strammer. Derfor tørker du etter at tvingene er på.
234 # Du skal lage halvt i halvt. Hva er rekkefølgen? # Legg delene i kryss og merk bredden|Merk halve tykkelsen på siden|Sag langs merkene ned til halve dybden|Ta bort treet mellom snittene|Prøv delene, og fil til de passer # Merkene må være på før saga. # Sag på innsiden av streken. Det er lettere å file bort litt til enn å legge til tre.
345 # Du skal lage en pluggskjøt. Hva er rekkefølgen? # Merk hvor pluggene skal sitte på begge delene|Bor hull i begge delene|Prøv pluggene uten lim|Ha lim i hullene og på flatene|Press sammen med tvinger # Hullene må treffe hverandre. # Er merkene ulike på de to delene, blir skjøten skjev. Derfor merker du begge mot hverandre.
`);
const skRegn = lista([
  { g: "123", f: (n, r) => { const t = r.av([10, 12, 16, 18, 20, 22, 24, 28, 30, 36]); return regnut(`Du skal lage en halvt i halvt-skjøt av to lister som er **${t} mm** tykke.\n\nHvor dypt skal hakket være i hver list?`, t / 2, "mm", "Listene skal ligge i samme høyde. Hvor mye må hver gi fra seg?", `Halve tykkelsen: ${t} : 2 = **${t / 2} mm**. Da er listene ${t} mm tykke også der de krysser.`, [[t, "Da sager du listen helt av."], [2 * t, "Hakket kan ikke være dypere enn listen er tykk."]], { fig: F.treskjot("kryss", { vis: "fra" }) }); } },
  { g: "2345", f: (n, r) => { const t = r.av([8, 10, 12, 15]), m = r.av([5, 7, 9, 11]); return regnut(`Siden på et skrin er ${t * m} mm høy. Du lager fingerskjøt der hvert felt er ${t} mm bredt. Et felt er en tann eller et hull.\n\nHvor mange felt får du plass til?`, m, "felt", "Hvor mange ganger går bredden opp i høyden?", `${t * m} : ${t} = **${m} felt**. Oddetall gjør at det er likt øverst og nederst.`, [[t * m - t, "Her skal du dele, ikke trekke fra."]], { fig: F.treskjot("finger", { vis: "fra" }) }); } },
  { g: "345", f: (n, r) => { const b = r.av([20, 25, 30, 40]), l = r.av([30, 40, 50, 60]), k = b * l; return regnut(`I en bladskjøt ligger to flater på ${b} mm · ${l} mm mot hverandre. En butt i butt av samme list har en flate på ${b} mm · 20 mm.\n\nHvor mange ganger større er limflaten i bladskjøten?`, l / 20, "ganger", "Regn ut begge flatene, eller se hva som er forskjellig.", `Bladskjøt: ${b} · ${l} = ${tall(k)} mm². Butt i butt: ${b} · 20 = ${b * 20} mm². ${tall(k)} : ${b * 20} = **${tall(l / 20)} ganger** så stor.`, [[k - b * 20, "Du fant forskjellen. Spørsmålet er hvor mange ganger større."]], { fig: F.treskjot("blad", { vis: "fra" }) }); } },
  { g: "45", f: (n, r) => { const B = r.av([200, 240, 300, 360]), H = r.av([120, 150, 180]), t = r.av([12, 15, 18]); return regnut(`En kasse skal være **${B} mm** bred utvendig. Bordene er ${t} mm tykke. Bunnen skal ligge **mellom** de to sidene.\n\nHvor lang må bunnen være?`, B - 2 * t, "mm", "De to sidene tar plass. Hvor tykke er de til sammen?", `${B} − ${t} − ${t} = **${B - 2 * t} mm**.`, [[B, "Da blir kassen for bred når sidene kommer på."], [B - t, "Det er to sider."], [B + 2 * t, "Sidene er en del av bredden. Trekk dem fra."]], { fig: F.svg(320, 150, `<rect x="40" y="18" width="16" height="88" fill="#e3b877" stroke="#7a5326" stroke-width="2"/><rect x="264" y="18" width="16" height="88" fill="#e3b877" stroke="#7a5326" stroke-width="2"/><rect x="56" y="90" width="208" height="16" fill="#efcf98" stroke="#7a5326" stroke-width="2"/>` + F.tx(160, 82, "bunn: ?", { s: 16 }) + STREK(40, 122, 280, 122) + F.tx(160, 144, B + " mm", { s: 16 }), { alt: `En kasse sett forfra, ${B} mm bred. Bunnen ligger mellom sidene, som er ${t} mm tykke` }) }); } }
]);
femte({
  id: "kh5-treskjoter", kap: "I verkstedet", navn: "Skjøter i tre", ikon: "🪵", om: "Finn skjøten som passer, og få limet til å holde.",
  forklar: () => [
    { t: "Den enkleste skjøten er **butt i butt**: to ender rett mot hverandre. Den er rask, men svak. Limet får dårlig tak i endeveden, så du må bruke skruer i tillegg.", f: F.treskjot("butt") },
    { t: "Sterke skjøter har to ting: **stor limflate** og **en form som griper**. I halvt i halvt er halve tykkelsen borte på hver del.\n\n20 mm list: hakk på 10 mm", f: F.treskjot("kryss") },
    { t: "En **tapp** går inn i et hull og blir holdt på alle sider. Slik lages stoler og dører. En **pluggskjøt** ligner, men her er det løse pinner i begge delene.", f: kol(F.treskjot("tapp", { vis: "fra", b: 160 }), F.treskjot("plugg", { vis: "fra", b: 160 })) },
    { t: "Se på tennene. I **fingerskjøt** (til venstre) er de like brede hele veien. I **sinking** (til høyre) er de bredest ytterst, så en skuff ikke kan dras fra hverandre.", f: kol(F.treskjot("finger", { vis: "fra", b: 160 }), F.treskjot("sink", { vis: "fra", b: 160 })) },
    { t: "**Gjæring** er to kutt på 45 grader. Den er pen på bilderammer, fordi endeveden blir gjemt. Men den griper ikke, så den må ofte forsterkes.\n\n45° + 45° = 90°", f: F.treskjot("gjaering") },
    { t: "Slik limer du: **prøv først uten lim**. Stryk på et tynt lag, sett på tvinger med trebiter mellom, tørk bort det som tyter ut, og la det stå i ro.", f: kol(F.teknikk("lime", 2), F.teknikk("lime", 3)) },
    { t: "**Lag selv, der du har fått opplæring og læreren sier ja:** en bordskåner av to lister med halvt i halvt. Du trenger to lister på 20 cm, ryggsag, tvinge, fil og trelim, og omtrent en time. Du har lyktes når listene ligger helt flatt på bordet og ikke vipper.", f: F.treskjot("kryss", { vis: "sammen" }) }
  ],
  oppgave: blanding(["NBqpvPb", "NBTqpvrRP", "BTPqrRksqn", "TNqqrRRskP", "TqqRRskprq"], { N: skNavn, B: skBilde, P: skPar, T: skTing, v: limDel.v, k: limDel.f, s: limDel.s, q: spm(skQ), p: sanne(skP, "Se for deg de to delene. Hvor møtes de, og hva holder dem?"), r: skRek, R: skRegn, b: stegene(["lime", "sage", "maale_merke", "pusse"]).b, n: stegene(["lime", "sage", "maale_merke"]).n }),
  rask: raskAv(`
To kutt på 45 grader # gjæring
Runde pinner i hull # pluggskjøt
Like brede tenner # fingerskjøt
Tenner som er bredest ytterst # sinking
To hakk i kryss # halvt i halvt
En tapp i et hull # tappskjøt
Rett mot rett med skruer # butt i butt
Presser mens limet tørker # tvinge
Viser 90 grader # vinkel
`)
});
/* ---------- Leire ---------- */
FIG.leire = i => F.teknikk("skjote_leire", +i, { b: 260, nr: false });
FIG.skaal = i => F.teknikk("klypekopp", +i, { b: 260, nr: false });
FIG.plate = i => F.teknikk("plate", +i, { b: 260, nr: false });
FIG.glasur = i => F.teknikk("glasere", +i, { b: 260, nr: false });
const leTrinn = kurvene(["Myk", "Lærhard", "Helt tørr", "Råbrent"], `
0 # Du kan rulle den til en ny ball. # Leira er full av vann og lett å forme.
0 # Den synker sammen hvis veggen blir for høy. # Våt leire bærer ikke mye vekt.
0 # Nå kan du klype, trille og kjevle. # Bare myk leire kan formes slik uten å sprekke.
1 # Den er fast og kjølig som en hard ost. # Noe av vannet er borte, men ikke alt.
1 # Nå er det best å sette på en hank. # Koppen holder formen, og det er fortsatt nok vann til at delene kan vokse sammen.
1 # Du kan skjære tydelige mønstre uten at leira klistrer. # Snittet blir rent når leira er fast.
1 # Platene kan reises til en boks uten å bøye seg. # Lærharde plater bærer seg selv.
2 # Den er lys og kjennes ikke kald. # Når alt vannet er ute, blir leira lysere og ikke lenger kjølig.
2 # Den knekker for et lite dunk, men kan løses opp i vann igjen. # Uten brenning er det bare vannet som mangler.
2 # Nå kan den settes i ovnen for første gang. # Er det vann igjen, blir det til damp og kan sprenge leira.
3 # Den suger opp vann, men blir aldri myk igjen. # Varmen har forandret leira for alltid.
3 # Nå er den klar for glasur. # Den porøse leira suger til seg glasuren.
3 # Den har vært i ovnen på omtrent 1000 grader. # Råbrenning skjer på rundt 900–1000 grader.
`, { sp: "Hvilket stadium er leira på? Sorter.", en: t => `«${t}»\n\nHvordan er leira nå?`, alle: k => `Velg alt som passer til leire som er **${k.toLowerCase()}**.`, hint: "Tenk på hvor mye vann som er igjen, og om leira har vært i ovnen." });
const leQ = lesQ(`
12 # Hva skal du gjøre på begge delene før du fester en hank? # Risse og ta på slikker # Pusse og ta på trelim|Tørke dem helt og ta på glasur|Brenne dem og ta på maling # Ripene gir feste, og slikkeren fyller mellomrommene. # Tre ord: riss, slikker, … # leire:1
12 # Hva er slikker? # Leire rørt ut med vann # Lim fra en tube|Blank farge som brennes fast|Støv av tørr leire # Slikker er limet til leire. Bruk samme leire som i koppen. # Det er samme stoff som koppen er laget av. # leire:2
12 # Hvor tykk bør veggen i en klypekopp være? # Jevn, omtrent som en finger # Tynn som papir hele veien|Tykk nederst og tynn som papir øverst|Så tykk at koppen ikke kan veltes # Er tykkelsen jevn, tørker leira jevnt og sprekker sjeldnere. # Du kan bruke hånda som mål. # skaal:3
12 # Hvorfor skal leira tørke sakte? # Så den tørker jevnt og ikke sprekker # Så den blir tyngre og mer solid|Så fargen blir sterkere|Så den ikke trenger å brennes # Tørker en kant fortere enn resten, krymper den først. Da sprekker det. Legg plast løst over. # Hva skjer når en del krymper og resten ikke gjør det?
123 # Du vil sette hank på en kopp. Når er leira best? # Når den er lærhard # Når den er helt våt|Når den er helt tørr|Når den er ferdig brent # Lærhard leire holder formen, men kan fortsatt skjøtes. # Den skal kjennes som et stykke hard ost.
123 # Hvorfor bruker du to like tykke lister når du kjevler leire? # Så plata blir jevnt tykk # Så leira ikke tørker|Så kjevlen ruller fortere|Så plata får rette kanter # Kjevlen ruller på listene og kan ikke gå dypere enn dem. # Hva stopper kjevlen? # plate:1
123 # En figur av leire er 6 cm tykk og helt fylt. Hva bør du gjøre før den brennes? # Hule den ut til veggene er 1–1,5 cm # Male den, så vannet ikke slipper ut|Brenne den med en gang mens den er våt|Pakke den i plast og sette den i ovnen # Tykk leire holder på vann inni. Vannet blir til damp i ovnen og kan sprenge figuren. # Hva skjer med vann som blir veldig varmt?
234 # Hvorfor må leira være helt tørr før den brennes? # Vann blir til damp og kan sprenge den # Våt leire tar for stor plass i ovnen|Våt leire blir myk som deig av varmen|Våt leire farger av på ovnen # Dampen trenger mye mer plass enn vannet. # Tenk på lokket på en gryte som koker.
234 # Hanken falt av da koppen tørket. Hva er den mest sannsynlige grunnen? # Den ble satt på uten riss og slikker # Hanken var laget av samme leire som koppen|Koppen var for lett|Hanken var for jevn i tykkelsen # Trykker du bare delene mot hverandre, blir de aldri ett stykke. # Hvilket av de tre trinnene kan ha manglet?
234 # Hvorfor skal foten på koppen være ren for glasur? # Ellers smelter koppen fast i ovnshylla # Ellers blir koppen for tung|Ellers smaker maten av glasur|Ellers blir fargen på koppen for mørk # Glasur blir flytende glass i ovnen. # Hva berører bunnen når koppen står i ovnen? # glasur:3
234 # Hva er glasur etter at den er brent? # Et tynt lag glass # Et tynt lag maling|Et lag med plast|Leire med lysere farge # Glasuren smelter og stivner til et blankt lag som er lett å vaske. # Hva kan smelte og bli blankt?
234 # Koppen skal brukes til kakao. Hvorfor er brent leire uten glasur ikke så lurt? # Leira suger til seg væsken # Leira blir myk som deig igjen|Kakaoen blir kald med en gang|Koppen smelter av varm drikke # Råbrent leire er porøs. Glasur tetter overflaten. # Hva gjør en porøs ting med vann?
345 # Hvorfor blir en kopp mindre når den tørker og brennes? # Vannet forsvinner, og kornene kommer tettere # Ovnen presser koppen sammen med stor kraft|Leira brenner opp litt etter litt utenfra|Koppen ser bare mindre ut på grunn av fargen # Først går vannet ut, så smelter kornene litt sammen. Leire kan krympe rundt en tidel. # Hva fylte plassen mellom de små kornene?
345 # Hvorfor er plateteknikk bedre enn klypeteknikk til en firkantet eske? # Platene gir flate sider og skarpe hjørner # Plater trenger ikke å tørke|Plater kan skjøtes uten slikker|Plater krymper ikke i ovnen # Klype passer til runde former, pølser til høye krukker og plater til det som er kantet. # Hvilken form får du av å kjevle? # plate:4
345 # Du har en rund skål og setter på en tung hals med pølser mens skålen er helt våt. Hva skjer lett? # Skålen synker sammen under vekten # Pølsene brenner seg fast av seg selv|Skålen blir hardere av å bære noe|Leira blir til glasur i skjøten # La skålen bli lærhard først. Da kan den bære mer. # Hvor mye tåler våt leire?
345 # Hvorfor tørker du støv av leirgods med fuktig svamp og ikke ved å pusse det tørt? # Leirstøv er skadelig å puste inn # Leira blir til slikker av å pusses|Svampen gir leira en ny farge|Tørr leire er for hard til å pusses # Støvet er svært fint og havner i lungene. Fuktig svamp binder det. # Hvor blir det av støv som virvler opp?
45 # Du skal lage et lokk til en krukke. Når er det lurest å lage det? # Samtidig, av samme leire # Når krukka er brent, så du kan måle nøyaktig ~ Lokket krymper etterpå og blir for lite.|Uken før, så lokket er helt tørt|Av en annen leire, så de ikke fester seg # Da krymper krukka og lokket like mye og passer fortsatt sammen. # Hva skjer med lokket i ovnen?
45 # To like fat er laget av samme leire. Det ene fikk en sprekk i kanten. Det sto i sola ved et vindu. Hva er den beste forklaringen? # Kanten tørket og krympet før midten # Sola gjorde leira mykere|Leira i det fatet var tyngre|Sollyset bleket kanten # Når kanten krymper før resten, blir den strukket til den sprekker. Dekk kanten med plast. # Hvilken del av fatet får mest varme og luft?
45 # Hvorfor må leire med glasur brennes **etter** at den er glasert, og ikke bare få tørke? # Glasuren må smelte for å bli glass # Glasuren må bli mørk før den tåler lys|Leira trenger varme for å bli våt igjen|Tørking tar flere år for glasur # Før brenning er glasuren bare et pulver på overflaten. Det kan gnis av. # Hva kreves for at pulver skal bli til ett sammenhengende lag?
5 # Du vil at en ferdig brent mugge skal ta nøyaktig 5 dl. Hvor stor bør den våte muggen være? # Litt større enn 5 dl # Nøyaktig 5 dl|Litt mindre enn 5 dl|Dobbelt så stor, alltid # Leira krymper både i bredden og høyden. Keramikere lager prøver og regner ut hvor mye. # Blir muggen større eller mindre i ovnen?
5 # Påstand: «Selvherdende leire er like bra som brent leire til kopper.» Hva er den beste kommentaren? # Nei, den tåler ikke vann og er ikke laget for mat # Ja, for begge blir harde og fine|Ja, bare den er malt med tykk maling|Nei, for den blir aldri hard i det hele tatt # Selvherdende leire er fin til figurer og pynt, men ikke til noe du skal drikke av. # Hva skjer hvis den blir våt?
`);
const leP = lesP(`
12 # Slikker er leire og vann. # Slikker er leire og lim.
12 # Leira skal risses på begge delene før de skjøtes. # Leira skal være blank og glatt der delene skjøtes.
12 # En kopp bør ha jevn tykkelse. # En kopp bør være tykkest på den ene siden.
123 # Myk leire kan rulles sammen og brukes på nytt. # Leire må kastes hvis koppen blir mislykket.
123 # Brent leire kan aldri bli myk igjen. # Brent leire blir myk hvis den ligger lenge i vann.
123 # En voksen styrer keramikkovnen. # Alle kan åpne keramikkovnen når lampen slukker.
234 # Leire krymper når den tørker og brennes. # Leire vokser når den tørker og brennes.
234 # Glasur blir til glass i ovnen. # Glasur blir til plast i ovnen.
234 # Porselen brennes varmere enn leirgods. # Porselen brennes kaldere enn leirgods.
345 # Leirstøv skal tørkes opp med noe fuktig. # Leirstøv skal kostes opp mens det er tørt.
345 # Lokk og krukke bør krympe sammen. # Lokket bør lages når krukka er ferdig brent.
345 # Tykke figurer må hules ut. # Tykke figurer holder best når de er massive.
45 # Plast løst over leira gjør at den tørker jevnere. # Et varmt ovnsrør er det beste stedet å tørke leire.
`);
const leRek = rekkene(`
123 # Hva er rekkefølgen fra leire til ferdig kopp? # Form koppen av myk leire|Sett på hank når leira er lærhard|La den tørke helt|Råbrenn|Glaser|Brenn en gang til # Hanken må på mens det fortsatt er litt vann i leira. # Leira formes, tørker, brennes, glaseres og brennes på nytt.
12 # Du skal feste en hank. Hva er rekkefølgen? # Riss begge delene|Ta på slikker|Trykk hanken på plass|Glatt skjøten # Ripene kommer før «limet». # Riss, slikker, trykk og glatt. Da blir de to delene til én.
234 # Du skal lage en eske med plateteknikk. Hva er rekkefølgen? # Kjevl leira mellom to lister|Skjær ut delene etter en mal|La delene bli lærharde|Riss kantene og ta på slikker|Sett sammen og glatt hjørnene # Platene må kunne stå før du setter dem sammen. # Myke plater faller sammen. Derfor venter du til de er lærharde.
345 # Du skal glasere en råbrent kopp. Hva er rekkefølgen? # Tørk av støvet med fuktig svamp|Stryk på glasur i flere tynne lag|Tørk foten helt ren|Sett koppen i ovnen sammen med en voksen # Støv først, foten til slutt. # Støv gjør at glasuren slipper, og glasur på foten limer koppen til hylla.
`);
const leTek = (n, r) => { const [t, s, los] = r.av(R(`
En liten, rund skål # klype # Trykk tommelen ned i en ball, og klyp veggen jevn.
En høy, rund vase # pølser # Da kan du bygge så høyt du vil, og la formen bue ut og inn.
En firkantet blyantboks # plater # Plater gir flate sider og skarpe hjørner.
Et husskilt med bokstaver # plater # En flat, jevn plate er lett å skjære og stemple i.
En krukke med bulkete, rund mage og smal hals # pølser # Legg pølsa litt utover for å gjøre krukka videre, og innover for å gjøre den smalere.
En kopp til et telys, som passer i hånda # klype # Liten og rund form er lettest å klype.
Små fat som alle er like store # plater # Skjær rundt den samme malen hver gang.
Et kakefat med rett kant # plater # Kjevl en plate, og sett en stripe rundt kanten.
Et tårn av ringer som ligger oppå hverandre # pølser # Hver ring er en pølse.
`)), V = { klype: ["klypekopp", 3], pølser: ["polse", 3], plater: ["plate", 4] }, v = k => ({ t: k === "klype" ? "Klypeteknikk" : k === "pølser" ? "Pølseteknikk" : "Plateteknikk", f: F.teknikk(...V[k], { b: 150, nr: false, alt: "" }) }); return { type: "valg", sp: `**Du skal lage:** ${t[0].toLowerCase() + t.slice(1)}.\n\nHvilken teknikk passer best?`, svar: v(s), feil: Object.keys(V).filter(k => k !== s).map(v), hint: "Er formen rund og liten, rund og høy, eller flat og kantet?", losning: los }; };
const LEIRER = { leirgods: ["Leirgods", 8], steingods: ["Steingods", 12], porselen: ["Porselen", 15] };
const leSim = (n, r) => { const k = r.av(n < 3 ? ["leirgods", "steingods"] : Object.keys(LEIRER)), [navn, p] = LEIRER[k], cm = r.hel(8, 19), f = Math.round(cm * (100 - p)) / 100, andre = r.av(Object.keys(LEIRER).filter(x => x !== k)); return n < 4 ? { type: "sim", sim: "krymp", sp: `En kopp av **${navn.toLowerCase()}** skal være omtrent **${tall(Math.round(f * 10) / 10)} cm** bred når den er ferdig brent.\n\nStill inn leira og bredden.`, start: { leire: andre, cm: cm > 13 ? 7 : 18 }, maal: { ferdig: [f - .35, f + .35], krymp: [p - .5, p + .5] }, riktige: { leire: k, cm }, hint: "Velg leire først. Så prøver du deg fram med bredden. Den myke koppen må være større enn den ferdige.", losning: `Med ${navn.toLowerCase()} krymper koppen omtrent ${p} %. Starter du på ${cm} cm, blir den ca. ${tall(Math.round(f * 10) / 10)} cm. Tallene er fra en enkel modell. Hver leire krymper litt ulikt.` } : leRegn(n, r); };
const leRegn = lista([
  { g: "123", f: (n, r) => { const a = r.av([10, 20, 30]); return regnut(`Leira krymper omtrent **en tidel** fra myk til ferdig brent. Et fat er ${a} cm bredt når det er mykt.\n\nOmtrent hvor bredt blir det?`, a * .9, "cm", "Finn en tidel av bredden. Trekk den fra.", `En tidel av ${a} cm er ${a / 10} cm. ${a} − ${a / 10} = **${a * .9} cm**.`, [[a / 10, "Det er så mye fatet krymper. Hvor mye er igjen?"], [a * 1.1, "Fatet blir mindre, ikke større."]]); } },
  { g: "234", f: (n, r) => { const a = r.av([100, 150, 200, 50]), p = r.av([8, 10, 12]); return regnut(`Et skilt av leire er ${a} mm langt når det er vått. Leira krymper **${p} %**.\n\nHvor langt er det ferdig?`, a - a * p / 100, "mm", `${p} % betyr ${p} mm for hver 100 mm.`, `${p} % av ${a} mm er ${tall(a * p / 100)} mm. ${a} − ${tall(a * p / 100)} = **${tall(a - a * p / 100)} mm**.`, [[a * p / 100, "Det er så mye skiltet krymper."], [a - p, `${p} % er ikke det samme som ${p} mm når skiltet er ${a} mm.`]].filter(x => a !== 100 || x[0] !== a - p)); } },
  { g: "345", f: (n, r) => { const f = r.av([9, 18, 27, 36]); return regnut(`Leira krymper **10 %**. Fatet skal være **${f} cm** bredt når det er ferdig.\n\nHvor bredt må du lage det av myk leire?`, f / .9, "cm", "Det ferdige fatet er 90 % av det myke. Hva er 10 %?", `${f} cm er 90 %. Da er 10 %: ${f} : 9 = ${f / 9} cm, og 100 % er 10 · ${f / 9} = **${f / 9 * 10} cm**.`, [[Math.round(f * 1.1 * 10) / 10, "Nesten. Du la til 10 % av det ferdige målet, men det er 10 % av det **myke** målet som forsvinner."], [Math.round(f * .9 * 10) / 10, "Da blir det enda mindre. Det myke fatet må være størst."]]); } },
  { g: "2345", f: (n, r) => { const kg = r.av([10, 12.5]), g = r.av([250, 500]), k = kg * 1000 / g; return regnut(`En pakke leire veier ${tall(kg)} kg. Hver elev trenger ${g} g.\n\nHvor mange elever er det nok til?`, k, "elever", "Gjør om kilo til gram.", `${tall(kg)} kg = ${tall(kg * 1000)} g. ${tall(kg * 1000)} : ${g} = **${k} elever**.`, [[k * 10, "Sjekk hvor mange gram det er i ett kilo."]]); } }
]);
const leLag = tegnsel([
  { g: "123", sp: "Tegn en kopp med hank **sett fra siden**. Skriv tallene 1, 2 og 3 der du må risse, ta på slikker og trykke.", o: { format: "liggende" }, sjekk: ["Koppen har en bunn som kan stå støtt", "Hanken er festet på to steder", "Tallene viser hvor delene skal skjøtes"], hint: "En hank treffer koppen oppe og nede.", los: "Koppen har to skjøter: en oppe og en nede. Begge stedene trenger riss, slikker og trykk." },
  { g: "345", sp: "Tegn en krukke **i snitt**, som om du har delt den i to med en kniv. Vis hvor tykk veggen er.", o: { format: "staaende", rute: true }, sjekk: ["Du ser både innsiden og veggen", "Veggen er omtrent like tykk overalt", "Det er ingen tykke klumper der veggen møter bunnen"], hint: "Tegn omrisset først. Så tegner du en strek til innenfor, med samme avstand hele veien.", los: "I et snitt blir veggen til to streker med lik avstand. Er den tykkere ett sted, tørker det stedet saktere." }
]);
const leS = stegene(["klypekopp", "polse", "plate", "skjote_leire", "glasere"]);
femte({
  id: "kh5-leireform", kap: "I verkstedet", navn: "Kopper og esker av leire", ikon: "🏺", om: "Klyp, bygg og skjøt leire som holder i ovnen.",
  forklar: () => [
    { t: "Det finnes tre måter å bygge på. **Klype** gir små, runde skåler. **Pølser** gir høye krukker. **Plater** gir esker med flate sider.", f: kol(F.teknikk("klypekopp", 3, { nr: false }), F.teknikk("polse", 3, { nr: false }), F.teknikk("plate", 4, { nr: false })) },
    { t: "Leira går gjennom flere stadier. Trykk på dem. Når den er **lærhard**, er den fast som hard ost. Da er det best å skjære mønster og sette på hank.", f: F.bilde("leire_brent", { utforsk: true }) },
    { t: "Slik skjøter du: **riss, slikker, trykk**. Riss kryss på begge delene, stryk på slikker (leire og vann), og trykk dem sammen.", f: kol(F.teknikk("skjote_leire", 1), F.teknikk("skjote_leire", 3)) },
    { t: "Hold tykkelsen **jevn**, og la leira tørke sakte med plast løst over. Tørker kanten først, krymper den først, og da sprekker det. Tykke figurer må hules ut.", f: F.teknikk("klypekopp", 4) },
    { t: "Leira **krymper** når vannet går ut og når den brennes. Prøv modellen. Et fat på 20 cm av leire som krymper 10 %, blir 18 cm.\n\n20 − 2 = 18", f: F.sim("krymp", { leire: "steingods", cm: 15 }) },
    { t: "**Glasur** er pulver i vann. I ovnen smelter det til glass. Tørk foten ren, ellers sitter koppen fast i ovnshylla. Det er en voksen som blander glasur og styrer ovnen.", f: kol(F.teknikk("glasere", 2), F.teknikk("glasere", 3)) },
    { t: "**Lag selv:** en liten eske med lokk. Kjevl leira mellom to lister, skjær ut bunn, fire sider og et lokk, og vent til platene er lærharde. Riss, slikker, trykk. Du trenger 500 g leire, kjevle, lister, pappmal og to økter på 45 minutter. Du har lyktes når esken står støtt, lokket dekker hele åpningen og ingen skjøt har sprukket når den er tørr.", f: F.teknikk("plate", 4) }
  ],
  oppgave: blanding(["vqpbTDo", "vsqpbTrRSD", "sqqnrRSTfpL", "fqqnrRSpL", "qqqRRSrpL"], { v: leTrinn.v, s: leTrinn.s, f: leTrinn.f, q: spm(leQ), p: sanne(leP, "Tenk på vannet i leira. Hvor er det, og hvor blir det av?"), r: leRek, b: leS.b, n: leS.n, T: leTek, S: leSim, R: leRegn, D: leTek, o: leTrinn.f, L: leLag }),
  rask: raskAv(`
Leire og vann # slikker
Fast som hard ost # lærhard
Blankt lag av glass # glasur
Første gang i ovnen # råbrenning
Små, runde skåler # klype
Høye krukker # pølser
Esker med flate sider # plater
Ripene i skjøten # riss
Blir mindre # krymper
Suger opp vann # porøs
`)
});
/* ---------- Teste materialer ---------- */
FIG.st = k => F.stoffprove(k, { b: 150, alt: F.STOFF[k].navn });
FIG.stoffnavn = k => F.stoffprove(k, { b: 150, alt: "Et materiale" });
FIG.tab = k => TABELL[k]();
// Søyler for en test: [navn, verdi], enhet
const SOYLE = (l, enhet, alt) => { const m = Math.max(...l.map(x => x[1])), H = 170, b = 300 / l.length; return F.svg(330, 226, STREK(18, H + 8, 316, H + 8) + l.map(([t, v], i) => { const h = 120 * v / m, x = 24 + i * b; return `<rect x="${x}" y="${H + 8 - h}" width="${b - 18}" height="${h}" rx="4" fill="${["#3b7dd8", "#e08a2e", "#3f9d6b", "#8a5fc7"][i]}"/>` + F.tx(x + (b - 18) / 2, H - h, tall(v), { s: 16 }) + F.tx(x + (b - 18) / 2, H + 30, t, { s: 14 }); }).join("") + F.tx(165, 18, enhet, { s: 15 }), { alt }); };
const TABELL = {
  drypp: () => SOYLE([["bomull", 9], ["ull", 5], ["polyester", 2], ["filt", 3]], "Vann sugd opp på 1 min (ml)", "Søyler: bomull 9 ml, ull 5 ml, polyester 2 ml og filt 3 ml"),
  bryt: () => SOYLE([["på langs", 24], ["på tvers", 6]], "Lodd før pinnen knakk (stk.)", "Søyler: på langs 24 lodd, på tvers 6 lodd")
};
const maG = kurvene(["Tre", "Tekstil", "Metall", "Leire"], `
0 # !bjork=bjørk # Bjørk er hardt og seigt og kommer fra norsk skog.
0 # !furu=furu # Furu har tydelige årringer og kjerneved med harpiks.
0 # !finer=kryssfiner # Kryssfiner er tynne treplater limt på kryss.
0 # !osp=osp # Osp er lyst og lett.
1 # !denim=denim # Denim er tykk, vevd bomull.
1 # !lin=lin # Lin lages av stenglene på linplanten.
1 # !silke=silke # Silke er tråd fra silkelarven.
1 # !polyester=polyester # Polyester er en tekstil laget av plast.
2 # !kobber=kobber # Kobber er et rødbrunt og mykt metall.
2 # !aluminium=aluminium # Aluminium er lett og ruster ikke.
2 # !staal=stål # Stål er jern med litt karbon.
3 # !leirelaer=lærhard leire # Leire som har tørket litt.
3 # !leirebrent=råbrent leire # Leire som er brent én gang.
3 # !leireglasert=glasert keramikk # Leire med et lag glass på.
`, { sp: "Hva slags materiale er dette? Sorter.", en: t => `Hvilken gruppe hører **${t}** til?`, alle: k => `Velg alt som er **${k.toLowerCase()}**.`, hint: "Se på overflaten: årer, tråder, blank glans eller jord?" });
const maFast = kurvene(["Rettferdig test", "Urettferdig test"], `
0 # Alle stoffbitene er like store. # Bare materialet er forskjellig.
0 # Det dryppes like mange dråper på hver bit. # Da kan resultatene sammenlignes.
0 # Hver prøve gjøres tre ganger. # Da ser du om ett av svarene var uflaks.
0 # Loddet henger midt på begge pinnene. # Samme plass gir samme belastning.
0 # Alle bitene pusses like mange ganger med samme papir. # Bare treslaget er forskjellig.
0 # Tiden måles med klokke for alle. # Like lang tid gjør testen rettferdig.
1 # Den ene stoffbiten er dobbelt så stor som den andre. # Da vet du ikke om det er størrelsen eller stoffet som avgjør.
1 # Bomull får vann i ett minutt og ull i fem. # Tiden må være lik.
1 # Den tykke pinnen er av gran og den tynne av bjørk. # Tykkelsen avgjør mye. Pinnene må være like tykke.
1 # Bare den prøven du liker best, blir testet to ganger. # Alle må få like mange forsøk.
1 # Én elev drar forsiktig, og en annen drar hardt. # Bruk lodd i stedet, så kraften blir lik.
1 # Resultatet blir gjettet på etterpå. # Skriv ned målingene med en gang.
`, { sp: "Er testen rettferdig? Sorter.", en: t => `«${t}»\n\nEr dette rettferdig?`, alle: k => `Velg alt som gir en **${k.toLowerCase()}**.`, hint: "I en rettferdig test er bare én ting forskjellig: materialet du tester." });
const maQ = lesQ(`
12 # Hva betyr det at et materiale er **fornybart**? # Det kan vokse fram igjen # Det kan aldri gå i stykker|Det er laget av noe gammelt|Det er dyrere enn andre materialer # Trær, ull og bomull vokser igjen. Olje og malm gjør det ikke. # Se på ordet: ny …
12 # Hvilket materiale bør du velge til en gryteklut? # !tovet=tovet ull # !silke=silke|!polyester=polyester|!papir=papir # Tovet ull er tykk og holder varmen unna hånda. Polyester kan smelte, og silke er for tynt. # Hva stopper varmen og tåler den?
12 # Hvilket materiale passer best til en regnkappe? # Et tettvevd stoff med belegg # Løst strikket ull|Tynt papir|Hobbyfilt # Vannet må stoppes av noe tett. Løse masker og filt slipper vannet gjennom. # Hvor kan en dråpe slippe inn?
12 # Hvorfor er ullgenseren varm? # Krøllene i fibrene holder på luft # Ull lager sin egen varme|Ull er tyngre enn andre stoffer|Ull slipper ut kulden på baksiden # Luft som står stille, holder godt på varmen. # Hva er det mellom fibrene?
123 # Hvilken vei er en trelist sterkest? # Langs fibrene # På tvers av fibrene|Like sterk alle veier|Det kommer an på fargen # Fibrene er som en bunt sugerør. De er vanskelige å rive av på tvers, men lette å skille fra hverandre. # Tenk på hvordan du hogger ved. # tab:bryt
234 # Hva viser testen? # Bomull sugde opp mest vann # Polyester sugde opp mest vann|Filt og ull sugde opp like mye|Ull sugde opp minst vann # Bomull sugde opp 9 ml, mest av alle. Tallene er et eksempel, så prøv gjerne selv. # Den høyeste søylen er størst. # tab:drypp
234 # Du skal lage et treningshåndkle som tørker fort. Hva sier testen at du bør undersøke videre? # Polyester, for den holdt på minst vann # Bomull, for den hadde den høyeste søylen|Ull, for den er i midten|Filt, for den er billigst å kjøpe inn # Lite vann i stoffet gir kort tørketid. Men et håndkle må også suge litt, så du må teste mer. # Hva har minst vann å bli kvitt? # tab:drypp
234 # Hvorfor er kryssfiner sterk i alle retninger? # Lagene ligger på kryss av hverandre # Lagene er limt med ekstra tykt lim|Platen er laget av bare harde treslag|Platen er kokt og presset flat # Der ett lag er svakt, er det neste sterkt. # Se på navnet: **kryss**finer. # st:finer
234 # Hvorfor blir sagflis og trestøv støvsugd i stedet for blåst bort? # Fint støv er skadelig å puste inn # Støvet er verdt mye penger|Trestøv blir til lim når det blåses på|Blåsing gjør treet vått # Støvet er så fint at det kommer langt ned i lungene. # Hvor havner støv som virvler opp?
345 # Du bretter bølgepapp og vil ha en stiv vegg. Hvordan skal bølgene gå? # Loddrett, fra bunn til topp # Vannrett, rundt esken|På skrå begge veier|Bølgene må flates ut først # Bølgene virker som mange små søyler som bærer på langs. # Hvilken vei bærer et rør best? # st:bolgepapp
345 # Hvorfor strekker en strikket genser seg mer enn en vevd skjorte? # Tråden ligger i løkker som kan rettes ut # Tråden er alltid laget av gummi|Vevd stoff er limt sammen i kryssene|Strikkede plagg er tykkere enn vevde # I vevd stoff ligger trådene rett på kryss, og de har lite å gi av. # Hva skjer når du drar i en løkke? # st:strikket
345 # En skje skal brukes i kokende suppe. Hvorfor er bjørk bedre enn kobber? # Tre leder varmen dårlig # Tre blir hardere av kokende vann|Kobber smelter i kokende vann|Bjørk er tyngre, så skjeen ligger stille # Kobber leder varmen svært godt, så skaftet blir varmt å holde i. # Hva merker du hvis du holder i skaftet?
345 # Hvorfor er osp et godt valg til benker i en badstue? # Osp er lett og blir ikke så varm å sitte på # Osp er hardere enn stein når den varmes|Osp lukter sterkere enn alle andre treslag|Osp trekker til seg mer varme enn metall # Lett tre inneholder mye luft og leder varmen dårlig. Osp fliser seg dessuten lite. # Hva kjennes varmest mot huden: noe tungt og tett eller noe lett? # st:osp
45 # En plate av heltre sprakk da lufta ble tørr, men kryssfineren holdt formen. Hvorfor? # Lagene i fineren holder hverandre på plass # Fineren er for tynn til å merke tørr luft|Heltre har ikke fibre som kan holde sammen|Lufta kommer ikke fram til fineren # Hvert lag vil krympe på tvers, men naboen er sterk den veien og stopper det. # Hvilken vei krymper tre mest?
45 # Hvorfor bør et gammelt lommetørkle av bomull brukes som pussefille, og ikke kastes med en gang? # Materialet er alt laget, så det er bra å bruke det lenger # Bomull blir farlig hvis den kastes|Gammel bomull suger ikke lenger|Pussefiller må være helt nye for å virke # Det går med vann, jord og arbeid til å lage bomull. Jo lenger stoffet brukes, desto mer får vi igjen for det. # Hva har det kostet å lage stoffet?
45 # En klut med linolje kan ta fyr av seg selv. Hvor skal den etter bruk? # I en tett metallboks eller i vann # I papirkurven under et bord|Krøllet sammen i forkleet ditt|I en plastpose ved ovnen # Oljen blir varm når den tørker. Uten luft eller med vann kan den ikke ta fyr. # Hva trenger en brann?
45 # Elevene testet tre pinner. Bjørk tålte 24 lodd og osp 14, men gran knakk alt på 3. Granpinnen hadde en stor kvist på midten. Hva bør de gjøre? # Teste en ny granpinne uten kvist # Skrive at gran er det svakeste treslaget|Kutte bort de andre resultatene|Teste bjørk på nytt til den også får 3 # Kvisten gjør pinnen svak akkurat der. Da var ikke testen rettferdig. # Hva var forskjellig, i tillegg til treslaget?
5 # Påstand: «Naturlige materialer er alltid bedre for miljøet enn kunstige.» Hva er den beste kommentaren? # Det kommer an på hvordan det lages og hvor lenge det brukes # Riktig, for alt fra naturen er gratis å lage|Feil, for kunstige materialer er alltid best|Riktig, for naturlige materialer kan ikke bli søppel # En jakke av polyester som brukes i femten år, kan være et bedre valg enn fem jakker som brukes lite. Du må se på hele livet til tingen. # Finnes det bare ett svar på alle ting?
5 # Du skal velge materiale til en bærepose som skal vaskes ofte og tåle tunge bøker. Hvilke egenskaper er viktigst? # Slitesterk og tåler vask # Blank og lett|Myk og varm|Stiv og vanntett # Start med hva tingen skal gjøre. Så finner du materialet som passer, for eksempel denim. # Hva skjer med posen når den er i bruk?
`.replace(/# !(\w+)=([^#]+?) # ((?:!\w+=[^|#]+\|?)+)#/g, (m, a, b, c) => `# ${b} # ${c.trim().replace(/!\w+=/g, "")} #`));
const maP = lesP(`
12 # Ull kommer fra sauen. # Ull kommer fra bomullsplanten.
12 # Polyester er en slags plast. # Polyester vokser på busker.
12 # Bjørk er et norsk treslag. # Bjørk er et slags metall.
123 # Vevd stoff har tråder på langs og på tvers. # Vevd stoff er én lang tråd i løkker.
123 # Tre er sterkest langs fibrene. # Tre er sterkest på tvers av fibrene.
234 # Stål ruster hvis det ikke er behandlet. # Aluminium ruster lettere enn stål.
234 # MDF støver mye og krever maske og avsug. # MDF er heltre som er skåret i plater.
234 # I en rettferdig test er bare én ting forskjellig. # I en rettferdig test må alt være forskjellig.
345 # Bølgepapp er stivest langs bølgene. # Bølgepapp er stivest på tvers av bølgene.
345 # Tovet ull rakner ikke når du klipper i den. # Tovet ull rakner straks du klipper i den.
345 # Eik er tyngre enn gran når bitene er like store. # Gran er tyngre enn eik når bitene er like store.
345 # Vevd stoff strekker seg mest på skrå. # Vevd stoff strekker seg mest langs jarekanten.
45 # Tre krymper mest på tvers av fibrene. # Tre krymper like mye i alle retninger.
45 # Kvister gjør en list svakere der de sitter. # Kvister gjør en list sterkere der de sitter.
`);
const maRek = rekkene(`
123 # Du skal teste hvilket stoff som suger best. Hva er rekkefølgen? # Klipp like store biter, og skriv ned hva du tror|Drypp like mye vann på hver bit|Mål hvor mye som er sugd opp|Sammenlign resultatene # Du må ha bitene klare før vannet. # Gjett først, test så. Da ser du om du tok feil, og det er nyttig.
234 # Du skal pusse en smørkniv av bjørk. Hva er rekkefølgen? # Puss med papir nummer 80|Puss med nummer 120|Puss med nummer 180|Smør inn med matolje # Lavt tall er grovt. # Grovt papir tar bort mye, fint papir tar bort ripene. Fjern støvet mellom hver runde, ellers riper det videre.
345 # Du skal velge materiale til en lampe. Hva er rekkefølgen? # Skriv hva lampen må tåle|Finn tre materialer som kan passe|Test prøver av dem|Velg og begrunn valget|Lag lampen # Begynn med kravene. # Krav → forslag → test → valg. Da velger du ikke bare det som ligger nærmest.
`);
const TETT = [["gran", 0.47], ["furu", 0.52], ["bjørk", 0.63], ["ask", 0.69], ["einer", 0.64], ["osp", 0.49]];
const maRegn = lista([
  { g: "1234", f: (n, r) => { const [a, b, c] = r.trekk(TETT, 3), l = [a, b, c].sort((x, y) => y[1] - x[1]); if (l[0][1] - l[1][1] < .03) return maRegn(n, r); const v = r.av([100, 200, 1000]); return { type: "valg", sp: `Tre klosser er like store. De veier:\n\n${[a, b, c].map(x => `- ${x[0]}: ${tall(x[1] * v)} g`).join("\n")}\n\nHvilket treslag er **tettest**?`, svar: stor1(l[0][0]), feil: l.slice(1).map(x => stor1(x[0])), hint: "Klossene er like store. Da er den tyngste tettest.", losning: `${stor1(l[0][0])} veier mest, ${tall(l[0][1] * v)} g, og er tettest. Tallene er gjennomsnitt for tørt tre.` }; } },
  { g: "2345", f: (n, r) => { const [t, d] = r.av([["gran", 0.47], ["furu", 0.52], ["bjørk", 0.63], ["eik", 0.69]]), v = r.av([100, 200, 300, 1000]); return regnut(`En kubikkcentimeter ${t} veier ${tall(d)} g. En kloss er ${v} cm³.\n\nHvor mye veier klossen?`, Math.round(d * v), "g", "Hver kubikkcentimeter veier like mye. Hvor mange er det?", `${tall(d)} · ${v} = **${tall(Math.round(d * v * 100) / 100)} g**.`, [[v / d, "Her skal du gange."]]); } },
  { g: "234", f: (n, r) => { const a = r.hel(4, 9), b = a + r.hel(-1, 2), c = 3 * r.hel(5, 8) - a - b, m = (a + b + c) / 3; return regnut(`Du tester den samme listen tre ganger. Den tåler ${a}, ${b} og ${c} lodd.\n\nHva er gjennomsnittet?`, m, "lodd", "Legg sammen de tre tallene og del på tre.", `${a} + ${b} + ${c} = ${a + b + c}. ${a + b + c} : 3 = **${m} lodd**.`, [[a + b + c, "Det er summen. Del på antall forsøk."]]); } },
  { g: "345", f: (n, r) => { const bruk = r.av([3, 4, 5]), L = r.av([2, 3, 4]) * 10, pr = r.av([18, 24, 30, 36]); return regnut(`En list koster ${pr} kr per meter. Klassen skal ha ${L} biter på ${bruk * 10} cm.\n\nHva koster listene?`, L * bruk / 10 * pr, "kr", "Finn først hvor mange meter dere trenger.", `${L} · ${bruk * 10} cm = ${tall(L * bruk * 10)} cm = ${L * bruk / 10} m. ${L * bruk / 10} · ${pr} kr = **${tall(L * bruk / 10 * pr)} kr**.`, [[L * pr, "Bitene er kortere enn en meter."], [L * bruk * pr, "Sjekk hvor mange meter det blir til sammen."]]); } }
]);
const maEgen = (n, r) => { const V = "bjork furu eik osp einer finer never tovet bomull lin silke polyester denim strikket bolgepapp metalltraad kobber aluminium skinn".split(" "), [k, ...f] = r.trekk(V, 4), S = F.STOFF[k], e = S.egenskaper.filter(x => !/vann å dyrke|lite vann/.test(x)), b = x => ({ f: F.stoffprove(x, { b: 110, alt: F.STOFF[x].navn }), t: stor1(F.STOFF[x].navn) }); const l = f.filter(x => !F.STOFF[x].egenskaper.some(y => e.some(z => z.split(/[ ,:;]/)[0] === y.split(/[ ,:;]/)[0]))); return { type: "valg", sp: `Hvilket materiale beskrives her?\n\n${e.map(x => "- " + x).join("\n")}`, svar: b(k), feil: (l.length > 1 ? l : f).slice(0, n < 3 ? 2 : 3).map(b), hint: "Finn den egenskapen som er mest spesiell, og se på bildene.", losning: `Det er **${S.navn}**. ${pkt(stor1("fra " + S.fra))}` }; };
const maOrd = begreper(`
egenskap # noe som er typisk for et materiale, som hardt eller mykt # 12345
fibre # lange, tynne tråder som tre og ull er bygd av # 12345
elastisk # strekker seg og trekker seg tilbake # 1234
sprø # knekker brått uten å bøye seg # 2345
sugende # trekker til seg vann # 123
rettferdig test # bare én ting er forskjellig fra prøve til prøve # 2345
skråtråd # retningen på skrå over trådene, der vevd stoff gir mest etter # 345
kryssfiner # tynne plater av tre limt sammen på kryss # 1234
`);
femte({
  id: "kh5-materialtest", kap: "Materialer og reparasjon", navn: "Test materialene", ikon: "🔬", om: "Finn ut hva materialer tåler, og velg det rette.",
  forklar: () => [
    { t: "Alle materialer har **egenskaper**: noe er hardt, noe strekker seg, noe suger vann. Når du kjenner egenskapene, vet du hva materialet passer til.", f: kol(F.stoffprove("bjork"), F.stoffprove("denim"), F.stoffprove("bolgepapp")) },
    { t: "Tre er bygd av lange **fibre**. Det er mye sterkere **langs** fibrene enn på tvers. Søylene viser et eksempel fra en test med to like pinner.", f: TABELL.bryt() },
    { t: "Vevd stoff har tråder på kryss, og strekker seg mest **på skrå**. Strikket stoff er løkker, og strekker seg alle veier. Trykk på delene i veven.", f: F.bilde("tradretning", { utforsk: true }) },
    { t: "I en **rettferdig test** er bare én ting forskjellig: materialet. Bitene er like store, det er like mye vann, og tiden er lik.", f: TABELL.drypp() },
    { t: "Sandpapir har nummer. **Lavt tall er grovt**, høyt tall er fint. Puss langs fibrene: først 80, så 120 og til slutt 180. Støvet skal suges opp, ikke blåses.", f: F.teknikk("pusse", 2) },
    { t: "Velg ikke materiale etter hva som ligger nærmest. Spør: **Hva skal tingen tåle? Hvor lenge skal den brukes? Kan jeg bruke noe som finnes fra før?**", f: F.stoffprove("finer") },
    { t: "**Prøv selv:** Test tre stoffer hjemme. Klipp like store biter (5 cm · 5 cm), og fest hver over et glass med strikk. Drypp én og én dråpe vann midt på, og tell hvor mange stoffet tar imot før det drypper ned i glasset. Du trenger filler, tre glass, strikk og en dråpeteller eller teskje, og omtrent 20 minutter. Du har lyktes når du kan si hvilket stoff du ville valgt til oppvaskklut, **og** peke på tallene som viser det.", f: F.stoffprove("bomull") }
  ],
  oppgave: blanding(["gvqpEtTo", "sqpEtrTRfo", "sqqTREprfo", "qqqRTprsEh", "qqRRprsqTh"], { g: maG.s, v: maG.v, f: maG.f, t: maFast.v, T: maFast.s, s: maFast.f, q: spm(maQ), p: sanne(maP, "Tenk på en ting du kjenner som er laget av materialet."), r: maRek, R: maRegn, E: maEgen, o: maOrd.p, h: maOrd.o }),
  rask: raskAv(`
Kommer fra sauen # ull
Kommer fra silkelarven # silke
Plast som er tekstil # polyester
Plater limt på kryss # kryssfiner
Stivest langs bølgene # bølgepapp
Rødbrunt metall # kobber
Bark fra bjørk # never
Tykk, vevd bomull # denim
Ull gnidd med såpe og vann # tovet ull
Jern med litt karbon # stål
`)
});

/* ---------- Reparere ---------- */
FIG.lapp = i => F.teknikk("lapp", +i, { b: 260, nr: false });
FIG.stopp = i => F.teknikk("stoppe", +i, { b: 260, nr: false });
FIG.rep = (k, v = "for") => F.reparasjon(k, v);
FIG.knapp = i => F.teknikk("knapphals", +i, { b: 260, nr: false });
FIG.hull = (a, b) => HULL(+a, +b);
const HULL = (a, b, k = 11) => F.svg(320, 190, `<rect x="20" y="8" width="280" height="150" rx="6" fill="#6f92bd"/><path d="M20 30h280M20 52h280M20 74h280M20 96h280M20 118h280M20 140h280" stroke="#5a7ca6" stroke-width="1.4"/><ellipse cx="160" cy="82" rx="${a * k / 2}" ry="${b * k / 2}" fill="#efd2b8" stroke="#33506f" stroke-width="2" stroke-dasharray="4 2"/>` + STREK(160 - a * k / 2, 172, 160 + a * k / 2, 172) + F.tx(160 + a * k / 2 + 26, 177, a + " cm", { s: 15 }) + STREK(312, 82 - b * k / 2, 312, 82 + b * k / 2) + F.tx(278, 87, b + " cm", { s: 15, f: "#fff" }), { alt: `Et hull i et stoff. Hullet er ${a} cm bredt og ${b} cm høyt` });
const rePaa = kurvene(["Lappe", "Stoppe", "Sy", "Lime"], `
0 # Et stort hull på kneet på buksa # En lapp dekker hullet og gjør stedet sterkere.
0 # En albue som er helt tynnslitt på en vevd skjorte # Legg en lapp over før det blir hull.
0 # Bunnen på et stoffnett har revnet på midten # En lapp på begge sider holder vekten.
0 # En rift i et telt av tett stoff # Lappen må være større enn riften på alle sider.
1 # Et lite hull i en strikket sokk # Stopping lager en liten vev over hullet.
1 # En strikket vott med hull på tommelen # Stopp med ullgarn som ligner.
1 # En strikket genser med et lite møllhull # Fang løse masker først, så de ikke rakner videre.
2 # En knapp som henger i en tråd # Sy den på med fire runder og lag en hals.
2 # Sømmen på siden av T-skjorta har gått opp # Sy den på nytt med attersting eller symaskin.
2 # Falden på skjørtet henger ned # Brett den opp igjen og sy den fast.
2 # Glidelåsen har løsnet fra stoffet i kanten # Sy den fast igjen gjennom båndet på siden.
3 # Hanken på et pyntekrus er brukket av # Rene, tørre flater og riktig lim. Vanlig lim er ikke laget for mat.
3 # En stol der en plugg har løsnet # Skrap bort gammelt lim, lim på nytt og bruk tvinge.
3 # Ryggen på en bok har løsnet # Tynt lag lim og press under noe tungt.
3 # En bilderamme som har åpnet seg i hjørnet # Lim hjørnet, og hold det i ro til det er tørt.
`, { sp: "Hvilken reparasjon passer best? Sorter.", en: t => `**${stor1(t)}.**\n\nHvordan reparerer du det?`, alle: k => `Velg alt som du helst bør **${k.toLowerCase()}**.`, hint: "Er det et hull, en søm eller noe hardt som har brukket? Er stoffet vevd eller strikket?" });
const reSort = kurvene(["Repareres", "Gis videre", "Sorteres som avfall"], `
0 # En jakke du liker, men glidelåsen har løsnet # Da får du bruke den lenger.
0 # En sykkel med flat slange # Lapp slangen, så er sykkelen klar igjen.
0 # En stol med et løst bein # Lim og tvinge er nok.
0 # En sekk der sømmen har gått opp # En ny søm tar noen minutter.
1 # Et par hele støvler som er blitt for små # Noen andre kan bruke dem med en gang.
1 # En vinterdress du har vokst ut av # Hele klær kan brukes av andre.
1 # En bok du har lest og ikke skal lese igjen # Gi den bort, bytt eller selg.
1 # Et spill med alle brikkene som ingen bruker # Hele ting er mest verdt når de blir brukt.
2 # En ren T-skjorte som er full av hull og ikke kan brukes til noe # Rene og tørre, utslitte klær skal i tekstilavfallet.
2 # Et papirark som er brukt på begge sider # Papir kan bli til nytt papir.
2 # En knust plastboks # Den kan ikke gis videre, men sorteres.
2 # En malingsflekkete avis fra gulvet # Den er brukt opp.
`, { sp: "Hva er det beste for tingen? Sorter.", en: t => `**${stor1(t)}.**\n\nHva er det beste?`, alle: (k, i) => `Velg alt som bør ${["repareres", "gis videre", "sorteres som avfall"][i]}.`, hint: "Kan tingen brukes igjen, av deg eller av andre? Da er den ikke avfall." });
const reQ = lesQ(`
12 # Hva er å **stoppe** en sokk? # Å veve et lite stoffstykke over hullet # Å slutte å bruke sokken|Å lime igjen hullet fra innsiden|Å brette sokken dobbelt # Først rette tråder den ene veien, så over og under på tvers. # Det ligner på noe du gjør på en vevramme. # stopp:3
12 # Hvor stor skal lappen være? # Større enn hullet på alle sider # Akkurat like stor som hullet|Litt mindre enn hullet|Like stor som hele buksa # Kanten på lappen må festes i stoff som er helt, minst 2 cm utenfor hullet. # Hvor skal stingene feste seg? # lapp:3
12 # Hvorfor bretter du inn kanten på lappen? # Så den ikke rakner # Så lappen blir mindre synlig i mørket|Så lappen blir varmere|Så lappen ikke krymper # Vevd stoff rakner der det er klippet. Bretten gjemmer den rå kanten. # Hva skjer med en klippet stoffkant i vask? # lapp:2
12 # Hvorfor er det lurt å reparere **før** hullet blir stort? # Det går fortere og holder bedre # Det er bare små hull som er stygge|Store hull kan ikke måles|Da slipper du å vaske plagget # Et lite hull rakner videre for hver gang plagget brukes. # «Et sting i tide …»
123 # Hva er det **første** du gjør med et krus som har mistet hanken? # Ser om delene passer og er rene # Smører lim på hele kruset|Maler hanken i en ny farge|Setter kruset i oppvaskmaskinen # Rene, tørre flater gir godt feste. Prøv uten lim først. # Lim fester seg ikke i smuss. # rep:krus
123 # Hvorfor legger du en stein eller en stoppesopp inni sokken når du stopper den? # Så hullet ligger utspent mens du syr # Så sokken blir varm å ta på|Så nåla blir skarpere|Så garnet ikke bytter farge # Da drar du ikke hullet sammen, og du syr ikke fast den andre siden. # Hva kan lett bli med i sømmen? # stopp:1
234 # Hva kaller vi reparasjoner som får lov til å synes, med kontrast og pynt? # Synlig reparasjon # Uferdig reparasjon|Falsk reparasjon|Midlertidig reparasjon # En lapp i en annen farge viser at tingen er tatt vare på. # Navnet sier akkurat hva det er. # rep:krus:etter
234 # I Japan finnes en gammel måte å reparere keramikk på, der sprekkene limes med lakk og pudres med gull. Hva heter den? # Kintsugi # Origami ~ Origami er papirbretting.|Sashiko ~ Sashiko er pyntesøm på stoff.|Batikk ~ Batikk er farging av stoff med voks. # Sprekken blir en del av historien til skålen. # Tre av ordene er teknikker for stoff og papir.
234 # **Sashiko** er en japansk søm med små, hvite forsting på mørkeblått stoff. Hva ble den brukt til? # Å gjøre arbeidsklær sterkere og varmere # Å merke hvem som eide klærne|Å gjøre tøyet vanntett til fiske|Å lime sammen papir til skjermer # Flere lag stoff ble sydd sammen med tette rader. Etter hvert ble mønstrene også til pynt. # Hva blir sterkere av mange sting gjennom flere lag?
234 # Hvorfor lager du **hals** på knappen til en tykk jakke? # Så det blir plass til stoffet mellom # Så knappen blir lettere å se|Så knappen ikke ruster|Så tråden kan være tynnere # Halsen er tråd surret rundt under knappen. # Hva skal ligge under knappen når den er knappet? # knapp:2
345 # Hva er det lureste stedet å begynne og slutte trådene når du stopper? # I det hele stoffet utenfor hullet # Akkurat i kanten av hullet|Midt i hullet|I sømmen på den andre siden # Kanten er tynnslitt. Trådene må feste seg i noe som holder. # Hvor er stoffet sterkest? # stopp:2
345 # Hva slags garn velger du til å stoppe en ullsokk? # Ullgarn som er omtrent like tykt # Tynn sytråd av polyester|Tykt bomullstau|Metalltråd # Like tykt garn gir et stopp som er mykt å gå på og oppfører seg som resten av sokken i vask. # Hvordan kjennes det under hælen?
345 # Du har limt en stol, og den løsnet igjen etter en uke. Hva glemte du mest sannsynlig? # Å skrape bort det gamle limet # Å male stolen i en lys farge|Å bruke et tykt nok lag med lim|Å sette stolen ute i sola # Nytt lim får ikke tak i gammelt, blankt lim. Flaten må være ren tre. # Hva må limet få tak i?
345 # Hvorfor er det viktig at ting kan tas fra hverandre? # Da kan du bytte bare den delen som er ødelagt # Da blir tingen billigere å frakte rundt i huset|Da trenger du aldri å vaske den|Da kan du kaste en del av gangen # Skruer og løse deler gjør det lettere å reparere enn lim gjør. # Hva må du gjøre hvis bare én liten del er ødelagt?
345 # Hva skal skje med rene, utslitte klær som ingen kan bruke? # De skal i tekstilavfallet # De skal i restavfallet|De skal i papiravfallet|De skal graves ned i hagen # Siden 2025 skal alle kommuner samle inn tekstilavfall for seg. Hele klær bør gis videre. Våte og mugne klær skal i restavfallet. # Klær er laget av tekstil.
45 # Hva er best for miljøet når jakka har et lite hull? # Lappe den og bruke den videre # Levere den til materialgjenvinning|Kjøpe en ny av naturlige fibre|Legge den bakerst i skapet # Jakka er alt laget. Gjenvinning og nye jakker krever mer energi og materialer. # Hva krever minst nytt?
45 # Hvorfor er «gi videre» bedre enn «materialgjenvinning» for et helt par sko? # Skoene kan brukes som de er # Sko er ulovlig å gjenvinne|Gjenvinning gjør skoene for små|Sko får høyere pris som avfall # Gjenvinning betyr å ta tingen fra hverandre og lage materiale av den. Det krever energi. # Hva må gjøres med skoene i hvert av tilfellene?
5 # En skjorte koster 200 kr. En ny knapp koster 5 kr. Eieren sier: «Det lønner seg ikke å reparere, for jeg må bruke ti minutter.» Hva er det beste svaret? # Ti minutter og 5 kr sparer en hel skjorte # Riktig, tid er alltid dyrere enn klær|Knappen er billig, så da er skjorta også det|Skjorta blir uansett dårligere med ny knapp # Se på det du slipper: å kjøpe nytt, å lage nytt og å kaste. # Hva må til hvis du ikke syr i knappen?
5 # Du skal bytte ut en knapp, men finner ingen som er lik. Hva er en god løsning som ser gjennomtenkt ut? # Bytte alle knappene til et nytt sett som passer # La plassen stå tom, så ingen merker det|Sy igjen hele åpningen for godt|Klippe bort de andre knappene også # Da kan den gamle knappen spares til neste gang. Du kan også velge én knapp i sterk kontrast, så det ser bestemt ut. # Hvordan kan det se ut som du mente det?
`);
const reP = lesP(`
12 # En lapp skal festes i stoff som er helt. # En lapp skal festes midt i hullet.
12 # Rene, utslitte klær skal i tekstilavfallet. # Utslitte klær skal i matavfallet.
12 # Løse tråder klippes bort før du lapper. # Løse tråder skal dras lenger ut før du lapper.
123 # Stopping ligner på veving. # Stopping ligner på hekling.
123 # En reparasjon kan godt være synlig. # En reparasjon er bare god hvis ingen ser den.
234 # Limflater må være rene og tørre. # Limflater bør være litt våte og støvete.
234 # Kintsugi viser fram sprekken. # Kintsugi gjemmer sprekken med hvit maling.
2345 # Å bruke ting lenger er bedre enn å gjenvinne dem tidlig. # Å gjenvinne en hel ting er bedre enn å bruke den videre.
345 # En lapp under hullet kan gi ekstra støtte. # En lapp må alltid ligge på utsiden.
345 # Strikket stoff må stoppes før maskene rakner videre. # Strikket stoff slutter å rakne av seg selv.
45 # Skruer gjør en ting lettere å reparere enn lim. # Lim gjør en ting lettere å ta fra hverandre enn skruer.
45 # Vanlig lim på et krus er ikke laget for mat og drikke. # Alt lim er trygt å drikke av når det er tørt.
`);
const reRek = rekkene(`
123 # Du skal sy på en lapp. Hva er rekkefølgen? # Klipp bort løse tråder rundt hullet|Klipp en lapp som er større enn hullet|Brett inn kantene på lappen|Fest lappen med nåler|Sy rundt kanten # Hullet må være klart før du måler lappen. # Rens, klipp, brett, fest, sy.
234 # Du skal stoppe en sokk. Hva er rekkefølgen? # Legg en stoppesopp under hullet|Sy forsting rundt hullet|Sy rette tråder over hullet|Vev på tvers, over og under|Fest tråden på vranga # Først må hullet slutte å rakne. # Forstingene stopper raknet. Så legger du trådene den ene veien, og vever den andre.
234 # Du skal sy i en knapp med hals. Hva er rekkefølgen? # Fest tråden med to små sting|Sy gjennom hullene med en fyrstikk under|Ta bort fyrstikken og løft knappen|Surr tråden rundt under knappen|Fest tråden på vranga # Fyrstikken lager plassen som halsen trenger. # Fyrstikken holder avstanden. Når den er borte, surrer du tråden rundt, og halsen er ferdig.
345 # Hva bør du gjøre først, nest først og så videre med et plagg? # Bruk det lenge|Reparer det når det går i stykker|Gi det videre når du ikke trenger det|Lever det som tekstilavfall når det er utslitt # Det som krever minst nytt, kommer først. # Bruk → reparer → gi videre → avfall til gjenvinning. Jo lenger opp, desto mindre må lages på nytt.
`);
const reRegn = lista([
  { g: "123", f: (n, r) => { const a = r.hel(3, 9), b = r.hel(3, 9); return regnut(`Hullet er ${a} cm bredt. Lappen skal være **2 cm større på hver side**.\n\nHvor bred må lappen være når den er ferdig brettet?`, a + 4, "cm", "Det er to sider.", `${a} + 2 + 2 = **${a + 4} cm**.`, [[a + 2, "Du la til på bare den ene siden."], [a, "Da er det ikke noe helt stoff å sy i."]], { fig: HULL(a, b) }); } },
  { g: "345", f: (n, r) => { const a = r.hel(3, 9), b = r.hel(3, 9), x = a + 6, y = b + 6; return regnut(`Lappen skal gå **2 cm** utenfor hullet på alle sider, og du skal brette inn **1 cm** hele veien rundt.\n\nHvor mange **cm²** stoff går med når du klipper et rektangel?`, x * y, "cm²", "Finn bredden og høyden på det du klipper først.", `Bredde: ${a} + 2 · 2 + 2 · 1 = ${x} cm. Høyde: ${b} + 6 = ${y} cm. ${x} · ${y} = **${x * y} cm²**.`, [[(a + 4) * (b + 4), "Du glemte bretten på 1 cm."], [a * b, "Det er bare hullet."], [(a + 3) * (b + 3), "Husk begge sidene."]], { fig: HULL(a, b) }); } },
  { g: "234", f: (n, r) => { const p = r.av([400, 600, 800, 900, 1200]), g = r.av([20, 40, 50, 60].filter(x => p % x === 0)); return regnut(`En jakke kostet ${p} kr og er brukt ${g} ganger.\n\nHva har hver gangs bruk kostet?`, Math.round(p / g * 100) / 100, "kr", "Del prisen på antall ganger.", `${p} : ${g} = **${tall(Math.round(p / g * 100) / 100)} kr** per gang. Bruker du den dobbelt så mange ganger, blir det halvparten.`, [[p * g, "Her skal du dele."]]); } },
  { g: "45", f: (n, r) => { const p = r.av([600, 800, 900, 1200]), rep = r.av([60, 90, 120]), G = r.av([50, 100, 200]), t = p + rep; return regnut(`En jakke kostet ${p} kr. Du får byttet glidelåsen for ${rep} kr. Til sammen blir den brukt ${G} ganger.\n\nHva koster hver gangs bruk, med reparasjonen?`, Math.round(t / G * 100) / 100, "kr", "Legg sammen alt jakka har kostet først.", `${p} + ${rep} = ${tall(t)} kr. ${tall(t)} : ${G} = **${tall(Math.round(t / G * 100) / 100)} kr**.`, [[p / G, "Du glemte reparasjonen."]]); } }
]);
const reBilde = (n, r) => { const V = { jakke: ["Hull på albuen på en jakke", "Sy på en lapp", "Lime på en ny hank|Slipe og olje flaten|Sy i en ny knapp"], krus: ["Et krus som har gått i to", "Lime delene sammen", "Sy på en lapp|Stoppe med ullgarn|Slipe med grovt sandpapir"], knapp: ["En skjorte som mangler noe", "Sy i en ny knapp", "Stoppe med ullgarn|Lime på et tynt lag maling|Sy på en stor lapp"], sokk: ["Hull på hælen i en strikket sokk", "Stoppe hullet med garn", "Lime igjen hullet|Sy i en knapp|Slipe og olje hælen"], fjol: ["En skjærefjøl med riper og tørt tre", "Slipe og olje den", "Male den med blank maling|Lime på en lapp|Legge den i vann over natten"] }, k = r.av(Object.keys(V)), [alt, svar, feil] = V[k], S = F.REPARASJON[k]; return { type: "valg", sp: "Hvordan får du denne i orden?", fig: F.reparasjon(k, "for", { alt }), svar, feil: D(feil), hint: "Se først hva tingen er laget av, og hva som er galt.", losning: { t: `${svar}. Slik kan det bli.`, f: F.reparasjon(k, "etter") } }; };
const reNytt = (n, r) => { const O = F.OPPSIRKULERT, k = r.trekk(Object.keys(O), n < 3 ? 3 : 4); return { type: "par", sp: "Hva kan de gamle tingene bli til?", par: k.map(x => [O[x].fra, stor1(O[x].til)]), hint: "Se på formen og materialet. Hva kan det brukes til nå?", losning: { t: k.map(x => `**${O[x].fra}** kan bli ${O[x].til}.`).join(" ") + " Det kalles **oppsirkulering**: det gamle blir til noe nytt som er verdt mer for deg.", f: F.oppsirkulert(k[0]) } }; };
const reSting = (n, r) => { const [t, sting, los] = r.av([["Sømmen på siden av en bukse har gått opp og må tåle drag", "attersting", "Attersting ligger tett i tett og er et sterkt håndsting. Derfor passer det til sømmer som må tåle drag."], ["Du skal holde lappen på plass før du syr den ordentlig", "forsting", "Lange forsting er raske å sy og lette å ta ut. Det kalles å tråkle."], ["Du vil sy en tydelig stilk til en brodert blomst over en flekk", "stilkesting", "Stilkesting ser ut som et tvunnet tau og passer til streker."], ["Du vil pynte en lapp med små kryss", "korssting", "To skrå sting blir til et kryss."]].filter((_, i) => n > 2 || i < 3)); const ant = { attersting: r.hel(4, 7), forsting: r.hel(3, 5), stilkesting: r.hel(4, 7), korssting: r.hel(4, 8) }[sting]; return { type: "mask", sting, sydd: ant, sp: `**${t}.**\n\nDa passer **${sting}**. Hvor er neste sting?`, hint: "Se på mønsteret i det som alt er sydd.", losning: los }; };
femte({
  id: "kh5-reparere", kap: "Materialer og reparasjon", navn: "Lappe, stoppe og lime", ikon: "🧦", om: "Få klær og ting til å vare lenger.",
  forklar: () => [
    { t: "Mye av det som blir kastet, kan repareres. Spør i denne rekkefølgen: **Kan jeg bruke det videre? Reparere det? Gi det til noen? Eller er det avfall?**", f: F.reparasjon("jakke", "begge") },
    { t: "**Lappe** passer til vevd stoff. Lappen skal være minst 2 cm større enn hullet på alle sider, for stingene må få tak i stoff som er helt.\n\n5 cm hull: 5 + 2 + 2 = 9 cm lapp", f: kol(F.teknikk("lapp", 2), F.teknikk("lapp", 3)) },
    { t: "**Stoppe** passer til strikket stoff. Du sender tråder den ene veien over hullet, og vever over og under den andre veien. Bruk garn som er like tykt som sokken.", f: kol(F.teknikk("stoppe", 2), F.teknikk("stoppe", 3)) },
    { t: "En **knapp** på et tykt plagg trenger hals. Legg en fyrstikk under mens du syr. Ta den bort etterpå, og surr tråden rundt.", f: F.teknikk("knapphals", 2) },
    { t: "**Lime** passer til harde ting. Skrap bort gammelt lim, prøv delene uten lim, og hold dem i ro til de er tørre. Et limt krus er fint til blyanter, ikke til å drikke av.", f: F.reparasjon("krus", "begge") },
    { t: "En reparasjon trenger ikke å gjemmes. I Japan kan en sprekk i en skål bli reparert med lakk og gullpulver. Det heter **kintsugi**. En lapp i en sterk farge viser at noen har tatt vare på plagget.", f: F.reparasjon("jakke", "etter") },
    { t: "**Lag selv:** Finn et plagg med hull, og spør den som eier det. Klipp en lapp, brett inn 1 cm, fest med nåler og sy med tette sting. Du trenger stoffrest, nål, tråd og saks, og 30–45 minutter. Du har lyktes når du kan dra i plagget uten at lappen flytter seg, og det ikke er noen løse kanter.", f: F.teknikk("lapp", 4) }
  ],
  oppgave: blanding(["vBqpbMN", "sBqpvRNMr", "sqqMnrRkNp", "kqqMRRnrp", "qqkRRprfq"], { v: rePaa.v, s: rePaa.s, f: rePaa.f, k: reSort.s, q: spm(reQ), p: sanne(reP, "Hva skal reparasjonen tåle etterpå?"), r: reRek, B: reBilde, N: reNytt, M: reSting, R: reRegn, b: stegene(["lapp", "stoppe", "knapp", "knapphals"]).b, n: stegene(["lapp", "stoppe", "knapphals"]).n }),
  rask: raskAv(`
Hull i strikket sokk # stoppe
Stort hull i dongeri # lappe
Brukket krus # lime
Løs knapp # sy i
Gull i sprekken # kintsugi
Hvite sting på blått # sashiko
Tråd surret under knappen # hals
Holder sokken utspent # stoppesopp
Rene, utslitte klær # tekstilavfall
Hele klær som er for små # gi videre
`)
});
}
