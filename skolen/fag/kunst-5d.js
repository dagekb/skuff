/* Kunst og håndverk, 5. trinn, del 4: klær, gjenstander, roller og utstilling. Hjelperne er de samme som i kunst-5.js. */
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
// Et verk i et spørsmål (stort, med tittel) og som svar å velge i (lite, uten tittel)
const VERK = (id, o = {}) => F.kunstverk(id, { maks: 330, tittel: true, ...o }), LITE = id => ({ f: F.kunstverk(id, { liten: true, maks: 170, alt: F.KUNST[id].alt }) });
const TITTEL = id => `«${F.KUNST[id].t}»${F.KUNST[id].k ? " av " + F.KUNST[id].k : ""}`;
FIG.verk = id => VERK(id);
/* ---------- Klær som forteller: bunad, gákti og klær fra flere steder ---------- */
FIG.drakt = (id, navn) => F.drakt(id, { b: 190, navn: navn === "navn", alt: navn === "navn" ? F.DRAKT[id].navn : "En person i festklær" });
FIG.gjenst = id => F.gjenstand(id, { b: 210 });
const DRV = [
  ["sari", "Ett langt stoff som brettes og legges rundt kroppen", "Sari", "En sari er et langt stoff uten søm. Den brukes blant annet i India og Bangladesh.", "123"],
  ["kimono", "Venstre side over høyre, og et bredt belte som heter obi", "Kimono", "Kimonoen er fra Japan og er sydd av rette stoffstykker.", "12345"],
  ["kilt", "Folder i rutet ullstoff, som kalles tartan", "Kilt", "Kilten er fra Skottland. Foran henger en liten veske.", "123"],
  ["kente", "Smale vevde bånd som er sydd sammen til et stort stoff", "Kente", "Kente veves blant annet i Ghana. I 2024 kom håndverket på en av listene til UNESCO.", "12345"],
  ["salwar", "Vid bukse, lang tunika og sjal", "Salwar kameez", "Salwar er buksa, og kameez er tunikaen. Den brukes i flere land i Sør-Asia, til hverdag og fest.", "2345"],
  ["hardanger", "Rødt liv, perlebrodert bringeklut og hvitt forkle", "Bunad fra Hardanger", "Forkleet har hardangersøm. Der sys det rundt små firkanter, og så klippes tråder bort i midten.", "2345"],
  ["beltestakk", "Lang, svart stakk og et bredt vevd belte", "Beltestakk", "Beltestakken er fra Øst-Telemark. Beltet går flere ganger rundt livet.", "345"],
  ["setesdal", "Svart kofte med hvite «lus» og sølv i halsen", "Mannsbunad fra Setesdal", "De små, hvite prikkene kalles lus. Prikkene er strikket inn med eget garn.", "2345"],
  ["kautokeino", "Blå kofte med bånd på ermene og en bred bølgekant nederst", "Gákti fra Kautokeino", "Snittet og båndene viser hvor en gákti hører til. Den brede kanten er et kjennetegn på kvinnekofta fra Kautokeino.", "2345"]
];
const drVelg = (n, r) => { const x = r.trekk(DRV.filter(d => d[4].includes(n)), 4), [id, t, , l] = x[0]; return { type: "valg", sp: `Hvilket plagg passer til beskrivelsen?\n\n«${t}»`, svar: { f: F.drakt(id, { b: 130, alt: F.DRAKT[id].navn }) }, feil: x.slice(1).map(d => ({ f: F.drakt(d[0], { b: 130, alt: F.DRAKT[d[0]].navn }) })), hint: "Se på hvordan plagget er satt sammen, ikke bare på fargen.", losning: l }; };
const drPar = (n, r) => { const l = r.trekk(DRV.filter(d => d[4].includes(n)), n < 3 ? 3 : 4); return { type: "par", sp: "Koble plagget og beskrivelsen.", par: l.map(d => [{ f: F.drakt(d[0], { b: 92, alt: d[2] }), t: d[2] }, d[1]]), hint: "Se etter belte, folder, bånd og prikker.", losning: l.map(d => `**${d[2]}**: ${d[3]}`).join("\n") }; };
const drMat = kurvene(["Ull", "Skinn", "Sølv eller annet metall"], `
0 # Tykk stakk som holder på varmen # Ull varmer også når den er litt fuktig.
0 # Garnet i en lusekofte # Kofta er strikket av ullgarn.
0 # Vevd belte # Belter og bånd veves ofte av ullgarn.
0 # Vadmel til en jakke # Vadmel er vevd ullstoff som er tovet, så det blir tett.
1 # %komager=Komager # Komager lages av reinskinn uten hår.
1 # Skaller, vintersko med pels på utsiden # De lages av reinskinn der håret er på.
1 # Reimen på en gammel ryggsekk av never # Skinn er sterkt og mykt nok til reimer.
2 # %solje=Sølje # En sølje er en brystnål av sølv.
2 # Spenner på sko og belte # Spenner må være harde og holde formen.
2 # Blanke ringer som klirrer på en brystnål # De er av tynt sølv og beveger seg når du går.
`, { sp: "Hva er delene på festklærne laget av? Sorter etter materiale.", en: t => `**${t}**\n\nHva er dette laget av?`, alle: k => `Velg alt som er laget av **${k.toLowerCase()}**.`, hint: "Må delen være varm, myk og sterk, eller hard og blank?" });
const drOrd = begreper(`
bunad # festdrakt som bygger på gamle folkedrakter fra et område # 12345
folkedrakt # klær som folk faktisk gikk i på et sted før # 2345
gákti # samisk kofte på nordsamisk # 12345
gáppte # samisk kofte på lulesamisk # 345
vuoddagat # vevde bånd som surres rundt sko og legg # 2345
duojár # en som lager samisk håndverk # 345
sølje # brystnål av sølv # 123
obi # bredt belte til en kimono # 123
tartan # rutet ullstoff # 123
rekonstruere # lage noe på nytt ut fra spor og kilder # 45
`);
const drRute = (n, r) => { const f = r.trekk(["r", "b", "g", "n", "h"], n < 3 ? 2 : 3), H = n < 3 ? 5 : 5, B = 8; const [bg, a, c = a] = f, mal = r.av([["a..a", ".aa.", "a..a", ".aa.", "a..a"], ["...a", "..ac", ".ac.", "..ac", "...a"], ["a...", "ac..", "aca.", "ac..", "a..."], ["aaaa", ".c.c", "c.c.", ".c.c", "aaaa"]]); const svar = mal.map(q => { const v = [...q].map(k => k === "a" ? a : k === "c" ? c : bg).join(""); return v + [...v].reverse().join(""); }); return { type: "monsterrute", sp: "Et vevd bånd med **eget mønster** skal være likt på begge sider av streken. Fyll ut den høyre siden.", svar, start: svar.map(q => q.slice(0, 4) + "...."), akse: "loddrett", hint: "Begynn ved streken og gå utover, rute for rute.", losning: "Speilingen gjør båndet rolig og ordnet. Lag alltid ditt eget mønster. Noen bånd hører til en slekt eller et sted, og dem kopierer vi ikke." }; };
const drRegn = lista([
  { g: "123", f: (n, r) => { const o = r.av([32, 36, 40, 45]), g = r.av([2, 3, 4]), k = r.av([20, 30, 40]); return regnut(`Et vevd belte skal gå **${g} ganger** rundt livet. En gang rundt er ${o * 2} cm. I tillegg trengs ${k} cm til å feste det.\n\nHvor langt må beltet være?`, g * o * 2 + k, "cm", "Regn ut alle rundene først.", `${g} · ${o * 2} = ${g * o * 2} cm. ${g * o * 2} + ${k} = **${g * o * 2 + k} cm**.`, [[g * o * 2, "Husk det som trengs for å feste beltet."]]); } },
  { g: "234", f: (n, r) => { const b = r.av([8, 10, 12]), a = r.av([12, 15, 18, 20, 24]); return regnut(`Et stoff sys sammen av smale vevde bånd. Hvert bånd er ${b} cm bredt. Stoffet blir ${a * b} cm bredt.\n\nHvor mange bånd er det?`, a, "bånd", "Hvor mange ganger får båndet plass i bredden?", `${a * b} : ${b} = **${a}**. Slik kan en smal vev bli til et stort stoff.`, [[a - 1, "Det er antall sømmer."]]); } },
  { g: "345", f: (n, r) => { const r0 = r.av([8, 10, 12, 16]), m = r.av([5, 6, 8, 9]), u = r.av([0, 1]) ? 2 : 4; return regnut(`Mønsteret ditt er ${r0} masker bredt og gjentas ${m} ganger rundt et pannebånd. Mellom hver gjentakelse er det ${u} masker i bunnfargen.\n\nHvor mange masker er det rundt?`, (r0 + u) * m, "masker", "Hvor mange masker er mønster og mellomrom til sammen?", `${r0} + ${u} = ${r0 + u}. ${m} · ${r0 + u} = **${(r0 + u) * m}**. Når båndet går rundt, er det like mange mellomrom som mønstre.`, [[r0 * m, "Du har glemt mellomrommene."], [r0 * m + u * (m - 1), "Båndet går rundt, så det er et mellomrom etter det siste mønsteret også."]]); } }
]);
const drQ = lesQ(`
12 # Hva heter den samiske kofta på **nordsamisk**? # Gákti # Komse|Guksi|Obi # På lulesamisk heter den gáppte, og på sørsamisk gaeptie eller gapta. # Guksi er en kopp, og obi er et belte. # drakt:kautokeino
12 # Hva er riktig om gákti? # Den blir laget og brukt i dag # Den er et kostyme til karneval|Den finnes bare på museum|Den er lik over hele Sápmi # Snitt, farger og bånd varierer fra sted til sted. # Har du sett bilder fra 6. februar?
12 # Hvorfor er det flere **bånd og kanter** på festklær enn på en treningsjakke? # De pynter og forteller noe # Klærne skal tåle regn|Stoffet er for kort uten bånd|Båndene gjør klærne billigere # Pynt kan vise fest, sted, håndverk og hvem du er. # Hva er klærne laget for?
123 # Hva er forskjellen på en **folkedrakt** og en **bunad**? # Folk gikk i folkedrakta, og bunaden bygger på den # Folkedrakta er ny, og bunaden er mye eldre|Folkedrakta er for menn, og bunaden er for kvinner|Det er ingen forskjell, for ordene betyr det samme # Bunaden er en festdrakt i dag. Hvor mye som er gammelt og nytt, varierer. # Hvilken av dem var hverdagsklær? # drakt:hardanger
234 # Hva kan en gákti vise? # Hvor man hører til # Hvor gammel man er på dagen|Hva man skal ha til middag|Hvor mye man har på kontoen # Snitt, farger og bånd varierer mellom områder, og noen steder viser de også slekt. # Tenk på hvordan kofter fra ulike steder ser ut. # drakt:karasjok
234 # Hvorfor surres det **vevde bånd** rundt skoene og leggen? # For å holde snøen ute # For å gjøre skoene tyngre|For å måle hvor langt man går|For å vise klokka # Båndene heter vuoddagat på nordsamisk. De er både nyttige og fine. # Hva skjer når du går i dyp snø med åpne sko? # gjenst:komager
234 # Nordlandsbunaden ble tegnet på nytt i 1928. Hva kan vi si om den? # Den er en bunad med inspirasjon fra eldre ting # Den er ikke en bunad fordi den er for ny|Den er den eldste drakta i Norge|Den er kopiert strek for strek fra et plagg fra 1500-tallet # Bunader er laget på flere måter. Noen har vært i bruk hele tiden, og andre er tegnet på nytt. # Må tradisjon være helt uforandret? # drakt:nordland
234 # Hva kjennetegner **kente**? # Smale vevde bånd sydd sammen # Ett stort bilde trykket på stoff|Strikkede masker med lus|Pels på innsiden # Mange av mønstrene har navn. Kente veves blant annet i Ghana. # Se etter striper som går hele veien ned. # drakt:kente
345 # Noen steder ble gákti mindre brukt i en periode. Hva hang det sammen med? # Fornorskingen # At ullgarn ble forbudt|At alle flyttet til byen|At museene ville ha koftene # Staten ville at samer skulle legge bort språket og kulturen sin. Langs kysten sluttet mange å bruke kofta. Nå er den tatt i bruk igjen mange steder. # Hva kalles det at staten ville gjøre samer norske?
345 # Du blir inspirert av et bånd fra en gákti. Hva er en god måte å bruke det på? # Lage et eget mønster med egne farger # Kopiere båndet nøyaktig og selge det|Skrive at mønsteret er ditt eget påfunn|Kopiere det uten å si hvor det er fra # Båndene kan høre til en slekt eller et sted. Du kan lære teknikken og lage ditt eget. # Hva kan du låne uten å ta?
345 # Hva viser merket **Sámi Duodji**? # At varen er ekte samisk håndverk # At varen er laget på fabrikk|At varen er på salg|At varen må vaskes for hånd # Merket hjelper kunder å skille ekte duodji fra kopier. # Hvem trenger å vite forskjellen på ekte og kopi?
345 # Hvorfor er drakta på et museum ofte vist i **svakt lys**? # Sterkt lys bleker fargene # Folk skal gå fortere forbi|Stoffet lyser av seg selv|Strøm er for dyrt på museum # Farger i stoff blekner over tid. Derfor vises gamle tekstiler i svakt lys. # Hva skjer med en plakat som henger i sola?
45 # Vi har bare noen få spor av hvordan en gammel drakt så ut. Hva gjør en som **rekonstruerer** den? # Bruker bilder, rester og tekster som kilder # Finner på alt selv og sier at det er gammelt|Lar være å fortelle hva som er usikkert|Kjøper en ferdig drakt fra et annet land # Et godt arbeid sier hva vi vet, og hva vi har gjettet. # Hvordan finner historikere ut av ting?
45 # Kimono, kilt og bunad brukes i dag mest ved fest. Hva har de til felles? # De knytter folk til et sted # De er sydd etter samme mønster|De er laget av samme stoff|De er tegnet av samme person # Klær kan si noe om hvor vi kommer fra. Hverdagsklærne forandrer seg fortere. # Hvorfor velger folk dem på store dager?
5 # Noen sier: «En bunad må være helt lik de gamle klærne, ellers er den ikke riktig.» Hva er et godt svar? # Nei, for bunader er laget på flere måter # Det stemmer, for det står i loven|Det stemmer, og derfor er alle bunader fra før 1700|Nei, for det finnes ikke gamle spor av noen drakt # Noen er tegnet på nytt, noen rekonstruert og noen har vært i bruk hele tiden. # Tenk på Nordlandsbunaden fra 1928.
5 # Du skal lage et plagg med inspirasjon fra flere steder. Hva bør stå på merkelappen? # Hva du har lånt, og hva som er ditt # Bare hvor mye stoffet kostet i butikken|At alt er din egen idé|At det er en ekte bunad # Da viser du respekt for dem du har lært av. # Hva ville du likt at noen skrev hvis de brukte din idé?
`);
const drP = lesP(`
12 # Gákti brukes av alle kjønn. # Gákti brukes bare av menn.
12 # Klær kan vise hvor noen hører til. # Klær kan ikke fortelle noe.
12 # En bunad er en festdrakt. # En bunad er en arbeidsdrakt til fjøset.
123 # Kofta har ulike navn på de samiske språkene. # Alle samiske språk har samme ord for kofte.
234 # Nye bunader blir også til. # Alle bunader er over 200 år gamle.
234 # En sari er ett langt stoff som legges rundt kroppen. # En sari er sydd som en jakke med knapper.
345 # Du kan lære en teknikk og lage ditt eget mønster. # Du må kopiere mønsteret for å bruke en teknikk.
345 # Bånd på en gákti kan høre til en slekt eller et sted. # Bånd på en gákti er alltid tilfeldig pynt.
45 # UNESCO har bunad på en liste over levende kulturarv. # UNESCO bestemmer hvilken bunad du må bruke.
`);
const drRek = rekkene(`
123 # Du skal lage et vevd armbånd med eget mønster. Hva er rekkefølgen? # Se på bånd fra flere steder|Tegn ditt eget mønster i farger|Sett opp trådene etter tegningen|Vev båndet|Fest endene # Hva må du ha klart før du setter opp trådene? # Lær av andre, tegn ditt eget, sett opp, vev og fest.
345 # Du skal undersøke et festplagg. Hva er en god rekkefølge? # Beskriv det du ser|Skriv ned det du lurer på|Let etter svar i bøker og hos museet|Fortell hva du fant ut, og hvor # Begynn med det du kan peke på. # Se først, så spør du, leter og forteller. Ta alltid med kildene.
`);
femte({
  id: "kh5-drakter", kap: "Klær, ting og roller", navn: "Klær som forteller", ikon: "🧵", om: "Bunad, gákti og festklær fra flere steder.",
  forklar: () => [
    { t: "Klær holder oss varme. De kan også fortelle om fest, sted, slekt og håndverk. Se hvor ulikt festklær kan være satt sammen.", f: kol(F.drakt("hardanger", { b: 150, navn: true }), F.drakt("kautokeino", { b: 150, navn: true })) },
    { t: "En **bunad** er en festdrakt som bygger på gamle folkedrakter. Noen bunader har vært i bruk hele tiden. Andre er laget på nytt ut fra bilder og rester, og noen er tegnet på nytt.", f: kol(F.drakt("beltestakk", { b: 150, navn: true }), F.drakt("nordland", { b: 150, navn: true })) },
    { t: "Samisk kofte heter **gákti** på nordsamisk, **gáppte** på lulesamisk og **gapta** eller gaeptie på sørsamisk. Snitt, farger og bånd viser hvor man hører til. Den brukes av alle kjønn og lages på nytt i dag.", f: kol(F.drakt("karasjok", { b: 150, navn: true }), F.drakt("lulesamisk", { b: 150, navn: true })) },
    { t: "Pynt kan også være nyttig. **Vuoddagat** er vevde bånd som surres rundt sko og legg. De holder snøen ute.", f: F.gjenstand("komager", { b: 220 }) },
    { t: "Klær kan bygges på flere måter. En sari er ett langt stoff. En kimono er sydd av rette stykker. Kente er smale bånd som er sydd sammen.", f: kol(F.drakt("sari", { b: 130, navn: true }), F.drakt("kimono", { b: 130, navn: true }), F.drakt("kente", { b: 130, navn: true })) },
    { t: "Du kan lære av andre uten å kopiere. Bånd på en gákti kan høre til en slekt eller et sted. Bruk teknikken, men tegn **ditt eget mønster**.", f: F.monsterrute(["hhrhhhhrhh", "hrbrhhrbrh", "rbgbrrbgbr", "hrbrhhrbrh", "hhrhhhhrhh"]) },
    { t: "**Lag selv:** et bånd til et bokmerke, en veske eller et armbånd. Tegn mønsteret på ruteark. Vev eller broder det i to eller tre farger. Bruk to økter på 60 minutter. Du har lyktes når mønsteret kommer igjen **minst tre ganger** uten feil, og du kan fortelle hva du er inspirert av.", f: F.monsterrute(["ggbggggbgggg", "gbnbggbnbggg", "bnnnbbnnnbgg", "gbnbggbnbggg", "ggbggggbgggg"].map(x => x.slice(0, 5) + x.slice(0, 5) + x.slice(0, 5))) }
  ],
  oppgave: blanding(["VRPqqprnv", "VRPqopqprn", "VRjqqonpPs", "RVhqqonprv", "qqqhnpRrV"], { V: drVelg, P: drPar, R: drRute, v: drMat.v, j: drMat.f, s: drMat.s, o: drOrd.p, h: drOrd.o, q: spm(drQ), p: sanne(drP, "Tenk på hvem som bruker klærne, og når."), n: drRegn, r: drRek }),
  rask: raskAv(`
Samisk kofte på nordsamisk # gákti
Samisk kofte på lulesamisk # gáppte
Samisk håndverk på nordsamisk # duodji
Den som lager duodji # duojár
Brystnål av sølv # sølje
Belte til kimono # obi
Rutet ullstoff # tartan
Bånd rundt sko og legg # vuoddagat
Festdrakt fra et område i Norge # bunad
Smale vevde bånd sydd sammen # kente
Ett langt stoff rundt kroppen # sari
`)
});
/* ---------- Ting som ble brukt: form, materiale og pynt ---------- */
const GJB = {
  guksi: ["Drikke av på tur", "Koppen skjæres av en rirkule på bjørk og kan henge i beltet."], nahppi: ["Melke rein i", "Náhppi er en bolle med håndtak, så den kan holdes med én hånd."], niibi: ["Skjære og spikke med", "Niibi betyr kniv på nordsamisk. Slira beskytter både eggen og den som bærer kniven."], kiste: ["Ta vare på klær og fine ting", "Kister var skap og koffert på en gang. Navn og årstall ble ofte malt på."], tine: ["Bære mat i", "En tine er en eske av tynt, bøyd tre med lokk."], mangletre: ["Glatte tøy", "Tøyet ble rullet på en kjevle, og mangletreet ble skjøvet over."], tvare: ["Røre i gryta", "En tvare lages av toppen på ei lita gran eller furu. Greinene blir en visp."], rokk: ["Spinne ull til garn", "Foten tråkker, og hjulet får snella til å gå rundt."], primstav: ["Holde styr på dagene", "Primstaven var en kalender av tre med én strek for hver dag."], neverkont: ["Bære ting på ryggen", "Never er lett og holder vann ute."]
};
const gjFig = (id, b = 120) => ({ f: F.gjenstand(id, { b, alt: F.GJENSTAND[id].navn }) }), GJLETT = ["guksi", "niibi", "kiste", "rokk", "neverkont", "tvare"];
// To boller og to ting til å bære mat i kan forveksles, så de står aldri i samme oppgave
const gjTrekk = (n, r, k) => { const uten = [r.av(["guksi", "nahppi"]), r.av(["tine", "neverkont"])]; return r.trekk(n < 3 ? GJLETT : Object.keys(GJB).filter(x => !uten.includes(x)), k); };
const gjBruk = (n, r) => { const [id, ...f] = gjTrekk(n, r, 4); return r.av([0, 1]) ? { type: "valg", sp: "Hva ble denne tingen brukt til?", fig: F.gjenstand(id, { b: 240, alt: `En gammel bruksting av ${F.GJENSTAND[id].materialer}` }), svar: GJB[id][0], feil: f.map(x => GJB[x][0]), hint: "Se på formen. Hvor holder du, og hva kan den romme eller treffe?", losning: `**${F.GJENSTAND[id].navn}:** ${GJB[id][1]}` } : { type: "valg", sp: `Hvilken ting brukte folk til dette?\n\n**${GJB[id][0]}**`, svar: gjFig(id), feil: f.map(x => gjFig(x)), hint: "Prøv å se for deg bevegelsen hånden gjør.", losning: `**${F.GJENSTAND[id].navn}:** ${GJB[id][1]}` }; };
const gjPar = (n, r) => { const l = gjTrekk(n, r, n < 3 ? 3 : 4); return { type: "par", sp: "Koble tingen og bruken.", par: l.map(id => [{ ...gjFig(id, 96), t: F.GJENSTAND[id].navn }, GJB[id][0]]), hint: "Ta først den du er sikker på.", losning: l.map(id => `**${F.GJENSTAND[id].navn}:** ${GJB[id][1]}`).join("\n") }; };
const gjFP = kurvene(["Gjør den nyttig", "Gjør den pen eller personlig"], `
0 # Skaftet på skjea er tykt nok til å holde godt # Et tynt skaft knekker og er vondt å holde.
0 # Lokket på tina klemmes fast # Da faller ikke maten ut.
0 # Slira dekker hele knivbladet # Den beskytter eggen og den som bærer kniven.
0 # Kista har håndtak på begge sider # To personer kan løfte den.
0 # Koppen har hull i øret til en reim # Da kan den henge i beltet.
0 # Never på utsiden av ryggsekken # Never slipper nesten ikke vann gjennom.
1 # Malte roser på lokket # Kista virker like godt uten.
1 # Forbokstaver og årstall # De forteller hvem som eide kista, og når den ble laget.
1 # En hest skåret ut som håndtak # Et rett håndtak hadde også virket.
1 # Mønster risset inn i hornet # Mønsteret forteller om den som har laget tingen.
1 # En bord av trekanter rundt kanten # Borden er pynt og viser at noen har brukt tid.
`, { sp: "**Funksjon** er det tingen må klare. **Pynt** gjør den vakker eller personlig. Sorter.", en: t => `«${t}»\n\nHva gjør dette mest med tingen?`, alle: (k, i) => i ? "Hva er mest **pynt** eller personlig merking?" : "Hva er mest til **nytte**?", hint: "Ville tingen virket like godt uten?" });
const gjMat = begreper(`
rirkule # hard utvekst på bjørk, god til kopper # 12345
never # det ytterste laget på bjørka, som holder vann ute # 1234
horn # hardt, tett materiale fra reinen, god til skaft og pynt # 1234
tinntråd # tynn metalltråd som sys på skinn og klede # 345
karveskurd # geometrisk mønster skåret med kniv, tegnet med passer # 2345
rosemaling # malte ranker og blomster på kister og skap # 1234
duodji # samisk håndverk på nordsamisk # 12345
funksjon # det en ting skal brukes til og må klare # 12345
ornament # et mønster som pynter en ting # 2345
`);
const GJO = { rosemaling: "Rosemaling", karveskurd: "Karveskurd", flettebaand: "Flettebånd", sikksakk: "Sikksakk", islamsk: "Islamsk stjernemønster" }, GJOH = { rosemaling: "Ranker og blomster males med myke, buede strøk.", karveskurd: "Mønsteret tegnes med passer og linjal og skjæres med kniv i tre.", flettebaand: "Båndene går over og under hverandre.", sikksakk: "En skrå linje snur om og om igjen.", islamsk: "Stjerner og kryss i flere farger passer tett inntil hverandre uten mellomrom." };
const gjOrn = (n, r) => { const [k, ...f] = r.trekk(Object.keys(GJO), n < 3 ? 3 : 4); return r.av([0, 1]) ? { type: "valg", sp: "Hva slags pynt er dette?", fig: F.ornament(k, { b: 260, alt: "Et mønster" }), svar: GJO[k], feil: f.map(x => GJO[x]), hint: "Er formene malt, flettet eller tegnet med passer?", losning: GJOH[k] } : { type: "valg", sp: `Hvilket mønster passer til beskrivelsen?\n\n«${GJOH[k]}»`, svar: { f: F.ornament(k, { b: 170, alt: GJO[k] }) }, feil: f.map(x => ({ f: F.ornament(x, { b: 170, alt: GJO[x] }) })), hint: "Se på linjene: Er de buede, rette eller flettet?", losning: `Dette er **${GJO[k].toLowerCase()}**. ${GJOH[k]}` }; };
const gjRute = (n, r) => { const [a, b] = r.trekk(["r", "b", "g", "n", "o"], 2), mal = r.av([["..a", ".ab", "abb"], ["a.a", ".b.", "a.b"], [".a.", "aab", ".bb"], ["a..", "ab.", "aba"]]), kv = mal.map(q => [...q].map(k => k === "a" ? a : k === "b" ? b : "h").join("")), topp = kv.map(q => q + [...q].reverse().join("")), svar = topp.concat([...topp].reverse()); return { type: "monsterrute", sp: "Du planlegger pynten på et lokk. Mønsteret skal **speiles begge veier**. Fyll ut resten.", svar, start: svar.map((q, y) => [...q].map((k, x) => y < 3 && x < 3 || n < 3 && y < 3 ? k : ".").join("")), akse: "begge", hint: "Speil først til høyre. Så speiler du hele den øverste halvdelen nedover.", losning: "Du trenger bare å finne på en firedel. Speilingen lager resten. Slik er mange lokk, fat og duker bygd opp." }; };
const gjRegn = lista([
  { g: "123", f: (n, r) => { const e = r.av([24, 28, 30, 32]), s = r.av([2, 3, 4]); return regnut(`Emnet til en skje er ${e} cm langt. Du sager av ${s} cm i **hver** ende til slutt.\n\nHvor lang blir skjea?`, e - 2 * s, "cm", "Du sager i begge ender.", `${e} − ${s} − ${s} = **${e - 2 * s} cm**.`, [[e - s, "Husk den andre enden også."]]); } },
  { g: "234", f: (n, r) => { const d = r.av([12, 14, 16, 18, 20]), k = r.av([1, 2]); return regnut(`Lokket er en sirkel som er ${d} cm bred. Du vil ha en rand på ${k} cm hele veien rundt uten pynt.\n\nHvor **bred** blir sirkelen du kan pynte?`, d - 2 * k, "cm", "Randen er på begge sider av sirkelen.", `${d} − 2 · ${k} = **${d - 2 * k} cm**. Passeren skal da stå på ${(d - 2 * k) / 2} cm.`, [[d - k, "Randen er på begge sider."], [(d - 2 * k) / 2, "Det er radien, altså hvor langt passeren skal åpnes."]]); } },
  { g: "345", f: (n, r) => { const m = r.av([6, 8, 9, 12]), v = 360 / m; return regnut(`Rundt lokket skal det være **${m} like blader** i karveskurd. En hel runde er 360 grader.\n\nHvor mange grader er det fra ett blad til det neste?`, v, "°", "Del hele runden på antall blader.", `360 : ${m} = **${v}°**.`, [[v / 2, "En hel runde er 360°, ikke 180°."]]); } }
]);
const gjQ = lesQ(`
12 # Hvorfor lagde folk mange ting **selv** før? # Ting var dyre å kjøpe # De hadde ingen tid til å handle|Det var forbudt å kjøpe ting|De visste ikke hva penger var # Folk brukte det de hadde rundt seg: tre, ull, skinn, never og horn. # Hvordan fikk en familie på en gård tak i en skje?
12 # Hva er **duodji**? # Samisk håndverk # En samisk dans|En type rein|Et samisk fjell # Ordet er nordsamisk. På lulesamisk heter det duodje, og på sørsamisk duedtie. # En duojár lager duodji. # gjenst:guksi
12 # Hvorfor er slira viktig på en kniv? # Den beskytter eggen og den som bærer kniven # Den gjør kniven lettere å se i mørket|Den gjør bladet lengre|Den er bare pynt # Når du er ferdig, skal kniven tilbake i slira. # Hva kan skje med en åpen kniv i en sekk? # gjenst:niibi
123 # Hvorfor er koppen skåret av en **rirkule**? # Veden er tett og sprekker lite # Den lukter bedre enn annen ved|Den er myk som leire|Den er hul fra før # Fibrene i en rirkule går om hverandre, så koppen holder seg hel. # Hva skjer med en kopp der alle fibrene går samme vei? # gjenst:guksi
234 # Kista har årstallet 1796 malt på. Hva kan det fortelle? # Når den ble laget eller malt # Hvor mye den kostet|Hvor mange klær den rommer|Hvilket nummer i rekken den er # Navn og årstall ble ofte malt på. Slik blir en ting også en historisk kilde. # Hva betyr et årstall på en ting? # verk:rosekiste
234 # Hvorfor er skjea tykkest der bladet møter **skaftet**? # Det er der den lettest knekker # Det er der den er penest|Det gjør den raskere å vaske|Det er tilfeldig # Når du løfter, bøyes skjea mest akkurat der. Ta bort lite ved av gangen. # Hvor knekker en gren når du bøyer den?
234 # Hvordan bør fibrene i treet gå i en skje? # På langs av skaftet # På tvers av skaftet|I sirkel rundt bladet|Det spiller ingen rolle # Tre er sterkest på langs av fibrene. Går de på tvers, knekker skaftet lett. # Hvordan sprekker en vedkubbe?
234 # Hva er lurt når du skal spikke? # Spikke bort fra deg, mens du sitter i ro # Spikke mot tommelen for å se bedre|Gå rundt mens du spikker|Bruke en sløv kniv, for den er tryggere # En sløv kniv krever mer kraft og glipper lettere. Bruk kniv der du har fått opplæring og læreren sier ja. # Hvor går bladet hvis det glipper?
345 # En waka huia er en eske for dyrebare ting hos maoriene. Den hang i taket. Hvorfor er den pyntet på **undersiden** også? # Folk så den nedenfra # Undersiden var lettest å skjære|Den ble snudd hver kveld|Det var en feil # Pynten passer til måten esken ble brukt på. Mønstrene har egne betydninger og skal ikke kopieres som pynt. # Hvor er øynene dine når noe henger i taket? # verk:waka_huia
345 # Hva er forskjellen på **å la seg inspirere** og **å kopiere**? # Du lærer av noe og lager ditt eget # Du bytter bare farge på det andre har laget|Du tegner gjennom på matpapir|Du bruker det samme, men sier det er ditt # Fortell gjerne hva du har lært av, og hvem som har laget det. # Hva er nytt i det du lager?
345 # Sølja har mange blanke, løse deler. Hvilken virkning gir det? # Den glitrer når du går # Den blir lettere å bære|Den tåler mer vann|Den virker matt og mørk # Lyset treffer delene på nye måter hver gang de beveger seg. # Hva skjer med lyset på noe blankt som henger løst? # verk:solje
45 # Et museum og et verksted i dag har hver sin guksi. Hva er forskjellen på det de forteller? # Den nye viser at håndverket lever # Bare den gamle er samisk|Bare den nye kan brukes til å lære noe|Det er ingen forskjell, for alle kopper er like # Duodji er både historie og nåtid. # Hva kan du spørre den som lager koppen om i dag?
45 # Hvorfor finnes det nesten bare **pyntede** kister på museum, men få slitte grøtsleiver? # Folk tok best vare på det fine # Folk spiste ikke grøt før|Sleiver ble funnet opp senere|Museer har ikke lov til å ha sleiver # Vanlige ting ble brukt opp og kastet. Derfor gir museet ikke hele bildet av hverdagen. # Hvilke ting blir kastet når de er slitt?
5 # Du skal lage en eske med inspirasjon fra en gammel tine. Hva er den beste planen? # Lære av lokket og lage ditt eget mønster # Kopiere både form og mønster nøyaktig|Male den så ingen ser at den er av tre|Bruke dyrest mulig materiale # Du låner en god løsning og gir den din egen pynt. # Hva virker bra med den gamle, og hva er nytt hos deg? # gjenst:tine
5 # Skjea di er pen, men vond å spise med. Hva er det beste neste steget? # Prøve den og fikse formen først # Male den i en fin farge|Skjære mer mønster i skaftet|Kalle den pynt og gå videre # Form og funksjon må virke før pynten har noe å si. # Hva skal en skje klare?
`);
const gjP = lesP(`
12 # Never holder vann ute. # Never suger opp vann som et håndkle.
12 # Kniven skal i slira når du er ferdig. # Kniven kan ligge åpen på benken når du er ferdig.
12 # Duodji lages også i dag. # Ingen lager duodji lenger.
123 # Rekk kniven med skaftet mot den som skal ha den. # Rekk kniven med spissen mot den som skal ha den.
234 # Tre er sterkest på langs av fibrene. # Tre er sterkest på tvers av fibrene.
234 # Karveskurd tegnes ofte med passer. # Karveskurd males med pensel.
345 # Pynt kan fortelle hvem som eide tingen. # Pynt har aldri noe å fortelle.
345 # Museer har ikke alt folk brukte før. # Museer har tatt vare på alt folk brukte før.
45 # God form gjør en ting lett å bruke. # Pynt er viktigere enn at tingen virker.
`);
const gjRek = rekkene(`
123 # Du skal spikke en smørkniv. Hva er rekkefølgen? # Velg et emne uten kvist|Tegn formen på emnet|Spikk grovformen|Puss med sandpapir|Smør inn med matolje # Hva må du vite før du spikker bort noe? # Emne → tegning → grovform → puss → olje. Pusser du for tidlig, må du gjøre det på nytt.
345 # Du skal pynte et rundt lokk med karveskurd. Hva er rekkefølgen? # Finn midten av lokket|Tegn mønsteret med passer|Spenn lokket fast og skjær mønsteret|Børst bort spon og olje lokket # Hvor setter du passeren? # Midten først. Ha alltid emnet spent fast når du skjærer, og prøv gjerne på en restebit først.
`);
const gjLag = tegnsel([
  { g: "2345", sp: "Tegn din egen **skje eller smørkniv** ovenfra. Velg hvor du vil ha pynt.", o: { format: "liggende", farger: ["brun", "svart", "rød"] }, sjekk: ["Formen er lett å holde i", "Skaftet er tykkest der det møter bladet", "Pynten er ikke der maten skal være", "Mønsteret er ditt eget"], hint: "Tegn en midtlinje først. Da blir de to sidene like.", los: "Pynten passer best ytterst på skaftet. Der er den ikke i veien, og den er lett å vaske." },
  { g: "45", sp: "Tegn en **rund bord** til et lokk. Bruk en form som gjentas minst seks ganger.", o: { format: "kvadrat", rute: true, farger: ["brun", "rød", "blå"] }, sjekk: ["Avstanden mellom formene er lik", "Mønsteret går helt rundt", "Mønsteret er ditt eget"], hint: "Del sirkelen i fire først, og del så opp videre.", los: "Når du deler sirkelen likt, møtes begynnelsen og slutten." }
]);
femte({
  id: "kh5-gjenstander", kap: "Klær, ting og roller", navn: "Skje, kiste og kniv", ikon: "🥄", om: "Ting med historie: hva de ble brukt til, og hvorfor de ble pyntet.",
  forklar: () => [
    { t: "Før lagde folk mye av det de trengte selv. De brukte det de hadde rundt seg: tre, never, horn, ull og skinn. Se på formen, så kan du ofte gjette bruken.", f: kol(F.gjenstand("tvare", { b: 150, navn: true }), F.gjenstand("tine", { b: 150, navn: true })) },
    { t: "**Funksjon** er det tingen må klare. En neverkont må være lett og holde vann ute. En skje må ha fibrene på langs og være tykkest der bladet møter skaftet. Ellers knekker den.", f: F.gjenstand("neverkont", { b: 200, navn: true }) },
    { t: "**Pynt** gjør tingen vakker og personlig. Kister fikk roser, navn og årstall. Denne er fra 1796.", f: VERK("rosekiste") },
    { t: "**Duodji** er samisk håndverk på nordsamisk. En guksi er en kopp av rirkule fra bjørk. En niibi er en kniv. Begge blir laget og brukt i dag.", f: kol(F.gjenstand("guksi", { b: 160, navn: true }), F.gjenstand("niibi", { b: 160, navn: true })) },
    { t: "**Karveskurd** er geometriske mønstre som skjæres med kniv. De tegnes med passer og linjal først.", f: F.ornament("karveskurd", { regel: true, b: 380, alt: "Karveskurd: en form tegnet med passer gjentas rundt en sirkel" }) },
    { t: "Bruk kniv der du har fått opplæring og læreren sier ja. Sitt i ro, og spikk **bort fra deg**. Rekk kniven med skaftet først, og legg den i slira når du er ferdig." },
    { t: "**Lag selv:** en smørkniv eller en skje av bjørk eller lind. Se på en gammel ting først, og velg én løsning du vil lære av. Bruk tre økter på 60 minutter. Lag ditt eget mønster ytterst på skaftet. Du har lyktes når den er god å holde i, glatt overalt og **virker til jobben sin**.", f: F.ornament("sikksakk", { b: 280, alt: "Et eksempel på en enkel bord med sikksakk" }) }
  ],
  oppgave: blanding(["BPRqqpfnr", "BPRfqoqpnL", "BORsqqhpnrL", "BORfqqhpnrPL", "qqqORnphrL"], { B: gjBruk, P: gjPar, O: gjOrn, R: gjRute, f: gjFP.v, s: gjFP.s, o: gjMat.p, h: gjMat.o, q: spm(gjQ), p: sanne(gjP, "Tenk på hva tingen skal klare."), n: gjRegn, r: gjRek, L: gjLag }),
  rask: raskAv(`
Kopp på nordsamisk # guksi
Kniv på nordsamisk # niibi
Samisk håndverk på nordsamisk # duodji
Holder vann ute # never
Kopp skjæres av # rirkule
Malte ranker på kister # rosemaling
Skåret med kniv og tegnet med passer # karveskurd
Rører i gryta # tvare
Eske av tynt, bøyd tre # tine
Kalender av tre # primstav
Beskytter knivbladet # slire
`)
});
/* ---------- Roller: jenter og gutter i bilder før og nå ---------- */
const ROV = `leyster # Hun holder en pensel # Bildene hennes ble lenge trodd å være malt av andre
hestemarked # Hestene går i en bue # Bonheur måtte ha tillatelse for å gå i bukser
hatshepsut # Figuren har kongens hodeplagg # Hun styrte Egypt som farao
blaatt_interior # Kvinnen har et håndarbeid i hendene # Kvinnen som satt modell, var også maler
hine # Jenta står ved en stor maskin # Bildet ble brukt i kampen mot barnearbeid
labille_guiard # To kvinner står bak den som maler # Kunstneren arbeidet for at flere kvinner skulle slippe inn på akademiet
manuel # Gutten har rød drakt # Familien til gutten bestilte bildet`.split("\n").map(l => l.split(" # "));
const roSe = (n, r) => { const [id, ser, vet] = r.av(ROV), a = r.trekk(ROV.filter(x => x[0] !== id), 2), omv = r.av([0, 1]); return omv ? { type: "valg", sp: "Hva kan vi **se** i dette verket?", fig: VERK(id), svar: ser, feil: [vet, ...a.map(x => x[2])], hint: "Let etter noe du kan peke på.", losning: `Vi kan peke på dette i verket: ${liten1(ser)}. Resten må vi ha en kilde til.` } : { type: "valg", sp: "Alle disse setningene er sanne. Hvilken må vi ha en **kilde** til?", fig: VERK(id), svar: vet, feil: { leyster: ["Hun holder en pensel", "Kragen er stor og hvit", "Hun ser rett på oss"], hestemarked: ["Hestene går i en bue", "Noen hester steiler", "Det er mange hester"], hatshepsut: ["Figuren sitter rett opp og ned", "Hendene ligger på lårene", "Figuren er av stein"], blaatt_interior: ["Rommet er fullt av blå skygger", "Det står en grønn plante der", "Lyset kommer fra høyre"], hine: ["Jenta står ved en stor maskin", "Maskinen er mye lengre enn jenta", "Bildet er i svart og hvitt"], labille_guiard: ["Tre kvinner er med i bildet", "Den ene har lyseblå silkekjole", "Hun holder pensler"], manuel: ["Gutten har rød drakt", "Tre katter følger med på fuglen", "Det står et bur på gulvet"] }[id], hint: "Prøv å peke på hver setning i bildet.", losning: `**${vet}.** Det kan vi ikke se. Slikt må vi slå opp, for eksempel hos museet.` }; };
const roHvem = (n, r) => { const L = [["leyster", "Hun viser seg fram som maler", "Hun har pensler og palett, og et bilde på staffeliet."], ["labille_guiard", "Hun viser fram elevene sine", "To unge kvinner står bak stolen hennes og lærer."], ["hatshepsut", "Hun viser makt med kongens hodeplagg", "Hodeplagget var tegnet på at noen var farao."], ["mada", "Hun står bestemt med beina litt fra hverandre", "Mäda var ni år. Måten hun står på, gjør at hun virker trygg."], ["jernbanen", "Hun ser rett på oss fra boka", "Blikket hennes møter vårt."], ["danseklassen", "Dansere øver og venter i en sal", "Degas viste arbeidet før forestillingen."], ["melkepiken", "Hun gjør et vanlig arbeid på kjøkkenet", "Vermeer gjorde en hverdagsting viktig."]], y = r.trekk(L, 5), x = y[0], maler = ["leyster", "labille_guiard"], f = y.slice(1).filter(z => !(maler.includes(x[0]) && maler.includes(z[0]))).slice(0, 3); return r.av([0, 1]) ? { type: "valg", sp: `Hvilket verk passer til setningen?\n\n«${x[1]}»`, svar: LITE(x[0]), feil: f.map(z => LITE(z[0])), hint: "Se på hendene, klærne og det som er rundt.", losning: `${TITTEL(x[0])}. ${x[2]}` } : { type: "valg", sp: "Hvilken setning passer best til verket?", fig: VERK(x[0], { tittel: false }), svar: x[1], feil: f.map(z => z[1]), hint: "Se på hendene, klærne og det som er rundt.", losning: `Dette er ${TITTEL(x[0])}. ${x[2]}` }; };
const roTid = (n, r) => { const L = [["Hatshepsut styrer Egypt som farao", -1470], ["Judith Leyster maler seg selv ved staffeliet", 1630], ["Labille-Guiard maler seg selv med to elever", 1785], ["Akademiet i Stockholm åpner for kvinner", 1864], ["Akademiet i København åpner for kvinner", 1888], ["Akademiet i Paris åpner for kvinner", 1897]], l = r.trekk(L, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sorter fra **eldst** til **nyest**.", svar: l.map(x => x[0]), hint: "Akademiene åpnet for kvinner på 1800-tallet.", losning: l.map(x => `${x[1] < 0 ? "Rundt " + -x[1] + " f.Kr." : x[1] === 1630 ? "Rundt 1630" : x[1]}: ${x[0]}`).join("\n") }; };
const roBilde = kurvene(["Gjentar et fast mønster", "Bryter mønsteret"], `
0 # Alle legene på plakaten er menn # Plakaten kan få oss til å tro at det alltid er slik.
0 # Lekekatalogen viser bare jenter ved kjøkkenet # Bildet gjentar at kjøkken er for jenter.
0 # I tegneserien er det alltid gutten som redder jenta # Historien gjentar de samme rollene.
0 # Bare gutter er med på bildet om fotball # Mange jenter spiller fotball, men de vises ikke.
0 # Boka om håndarbeid har bare bilder av jenter # Alle kan strikke og sy.
1 # En pappa fletter håret til barnet sitt # Bildet viser noe mange ikke er vant til å se på plakater.
1 # En kvinne sveiser, og en mann syr gardiner # Rollene er byttet om i forhold til det gamle mønsteret.
1 # Både jenter og gutter danser ballett # Bildet viser at dans er for alle.
1 # Jenta i tegneserien bygger roboten # Hun er den som løser problemet.
1 # Gutter strikker votter sammen # Bildet viser håndarbeid som noe for alle.
`, { sp: "En **stereotypi** er en forenklet forestilling om hvordan alle i en gruppe er. Sorter bildene.", en: t => `«${t}»\n\nHva gjør dette bildet med de gamle forestillingene om jenter og gutter?`, alle: (k, i) => i ? "Hvilke bilder **bryter** gamle forestillinger om jenter og gutter?" : "Hvilke bilder **gjentar** gamle forestillinger om jenter og gutter?", hint: "Hvem får være med, og hva får de gjøre?" });
const roRegn = lista([
  { g: "123", f: (n, r) => { const j = r.hel(4, 15), g = r.hel(16, 30); return regnut(`Dere teller mennesker i en gammel bok. ${g} av bildene viser menn, og ${j} viser kvinner.\n\nHvor mange **flere** bilder er det av menn?`, g - j, "bilder", "Finn forskjellen.", `${g} − ${j} = **${g - j}**. Å telle er en god måte å undersøke bilder på.`, [[g + j, "Det er alle bildene til sammen."]]); } },
  { g: "234", f: (n, r) => { const t = r.av([20, 25, 50]), a = r.av([1, 2, 3, 4]) * (t / (t === 25 ? 25 : 10)) * (t === 25 ? 5 : 1), p = a * 100 / t; return regnut(`I en avis er det ${t} bilder av idrett. ${a} av dem viser kvinner.\n\nHvor mange **prosent** er det?`, p, "%", `Hvor mange av 100 blir det? Gjør om ${t} til 100.`, `${t} · ${100 / t} = 100, og ${a} · ${100 / t} = ${p}. Det er **${p} %**.`, [[a, "Det er antallet. Regn ut hvor mange det blir av 100."], [100 - p, "Det er andelen som ikke viser kvinner."]]); } },
  { g: "45", f: (n, r) => { const [navn, aar] = r.av([["London", 1860], ["Stockholm", 1864], ["København", 1888]]), t = 1897; return regnut(`Kunstakademiet i ${navn} tok inn kvinner i ${aar}. Paris fulgte etter i ${t}.\n\nHvor mange år senere var det?`, t - aar, "år", "Regn fra det første årstallet til det siste.", `${t} − ${aar} = **${t - aar} år**.`); } }
]);
const roQ = lesQ(`
12 # Hvem kan bli kunstner? # Alle som lager kunst # Bare gutter|Bare jenter|Bare voksne som har gått på akademi # Før var det regler som stengte kvinner ute fra mange skoler. Slik er det ikke lenger. # Hvem lager bilder i klassen din?
12 # Vi ser penselen, paletten og bildet hun maler. Hva vil Judith Leyster vise oss? # At hun er maler # At hun er baker|At hun er dronning|At hun er musiker # Hun kunne ha vist hva som helst. Verktøyene forteller om yrket hennes. # Hva holder hun i hendene? # verk:leyster
123 # Hva er en **stereotypi**? # En forenklet idé om en gruppe # En høyttaler som gir lyd fra to sider|En gammel type kamera|Et bilde med to like sider # «Gutter liker ikke å sy» er et eksempel. Det stemmer ikke for alle, og det kan stenge folk ute. # Kan alle i en gruppe være like?
123 # Hvordan kan du undersøke om en lekekatalog viser jenter og gutter ulikt? # Telle hvem som gjør hva # Se på hvor tykk den er|Lese prisene|Finne ut hvem som trykte den # Lag en tabell med streker. Da ser du mønsteret, og ikke bare det du trodde. # Hva kan du sette streker for?
234 # På 1800-tallet fikk få kvinner male store bilder med mange mennesker. En viktig grunn var at … # de ikke fikk gå på akademiene # de ikke likte store bilder|de ikke hadde lov til å eie maling|store bilder ikke fantes # Akademiene underviste med nakne modeller, og det mente mange var upassende for kvinner. De store bildene ga mest ære. # Hvor lærte man å tegne mennesker?
234 # Harriet Backer og Kitty Kielland fikk ikke gå på akademiet i München. Hva gjorde de? # Tok privattimer # Sluttet å male for godt|Åpnet et eget akademi der|Begynte å lage møbler # Begge ble kjente malere. Mange kvinner måtte betale mer for å lære det samme. # Hvor kan man lære hvis skolen er stengt?
234 # Bildet er over fem meter bredt. Rosa Bonheur gikk på hestemarkedet i **herreklær** for å tegne. Hva måtte hun ha? # Tillatelse fra politiet # Egen hest|Brev fra kongen|Billett til toget # Kvinner i Paris måtte ha tillatelse for å gå i herreklær. Det sier mye om reglene den gangen. # Hvem passet på reglene i byen? # verk:hestemarked
234 # Gutten har rød silkedrakt med blondekrage og bånd. Hva forteller det? # At moten for gutter forandrer seg # At han skal være med i et skuespill|At han skal på karneval|At bildet er fra i fjor # I rike familier hadde gutter silke, blonder og sterke farger. Hva som er «gutteklær», har ikke alltid vært det samme. # Ville du kalt dette gutteklær i dag? # verk:manuel
345 # Hatshepsut var kvinne og farao. Hvorfor har statuen kongens hodeplagg? # Slik skulle en farao se ut # Alle kvinner gikk med det|Statuen er av en annen|Det beskyttet mot sola # Hodeplagget var et tegn på makt, omtrent som en krone. # Hva viser at noen er konge i bilder? # verk:hatshepsut
345 # Bilder av Leyster ble lenge trodd å være malt av andre. Hva kan det føre til? # At vi tror få kvinner malte # At bildene blir mindre på veggen|At fargene blekner|At flere lærer å male # I 1893 ble det oppdaget at hun hadde signert bildene. Historien forandrer seg når noen undersøker på nytt. # Hvem får æren når navnet blir borte?
345 # Marie Høeg og Bolette Berg drev et fotoatelier i Horten. De tok også private, lekne bilder som brøt med det folk ventet av kvinner. Hva kan vi si at bildene gjør? # Leker med kjønnsrollene # Viser hvordan alle kvinner gikk kledd|Viser at fotografering var forbudt|Reklamerer for atelieret i avisen # Bildene ble kjent lenge etter at de døde. De viser at noen utfordret rollene også før. # Hva betyr det å bryte med noe?
345 # I 2017 strikket 48 av 100 kvinner og 3 av 100 menn i Norge. Hva kan vi slutte av tallene? # Flere kvinner enn menn strikket # Menn kan ikke strikke|Alle kvinner strikker|Strikking er bare for kvinner # Tallene sier hva folk **gjorde**. De sier ikke hva folk kan eller får lov til. # Hva er forskjellen på «gjør» og «kan»?
345 # Både Backer og Krohg var malere i Norge på 1800-tallet. Hvordan bør du skrive om dem? # Med etternavn på begge # Harriet og Krohg|Fru Backer og Krohg|Backer og Christian # Når vi bruker etternavn på alle, viser vi at arbeidet er like viktig. # Hvordan skrives det om idrettsfolk?
45 # En reklame for sløyd viser fire gutter. Hva er den enkleste måten å gjøre den mer riktig på? # Vise flere slags elever som sløyder # Fjerne alle menneskene og verktøyet|Gjøre bildet svart-hvitt|Skrive «også for jenter» med rosa skrift # Når flere kan kjenne seg igjen, forstår flere at faget er for dem. En egen rosa tekst kan gjenta stereotypien. # Hvem mangler på bildet?
45 # I en klasse teller elevene 40 bilder i en lærebok. 30 viser menn. Hva er en god konklusjon? # «Denne boka har flest bilder av menn» # «Alle bøker har flest bilder av menn»|«Forfatteren hater kvinner»|«Menn er viktigere enn kvinner» # Du kan bare si noe om det du har undersøkt. Hvorfor det er slik, må du finne ut etterpå. # Hva har elevene faktisk telt?
5 # Du skal lage en plakat som viser at **alle kan sy**. Hvilken idé er sterkest? # Mange slags hender med nål og tråd # En jente med rosa sløyfe foran symaskinen|En gutt som ser flau ut|Bare teksten «Sy!» # Hender kan være hvem sine som helst, og de viser hva det handler om. # Hvilket bilde stenger ingen ute?
5 # Noen sier: «Før fantes det ingen kvinner som var kunstnere.» Hva er det beste svaret? # Det gjorde det, men mange ble holdt ute og glemt # Det er sant, for ingen har funnet noen|Det er sant, for kvinner ville ikke|Det fantes like mange, og alle ble like kjente # Leyster, Labille-Guiard, Bonheur, Backer og mange flere viser at det fantes. Regler og glemsel gjorde dem mindre synlige. # Hvilke navn har du møtt her?
`);
const roP = lesP(`
12 # Alle kan sy, sage og strikke. # Bare jenter kan lære å sy.
12 # Moten for gutter og jenter har forandret seg. # Gutter har alltid hatt de samme klærne som i dag.
12 # Bilder kan påvirke hva vi tror folk kan bli. # Bilder har ingenting å si for hva vi tror.
123 # Hatshepsut var kvinne og farao. # Bare menn har vært farao.
234 # Kvinner ble lenge holdt utenfor kunstakademiene. # Kvinner har alltid fått gå på kunstakademi.
234 # Du kan telle bilder for å finne et mønster. # Å telle bilder kan ikke vise noe.
345 # Tall om hva folk gjør, sier ikke hva de kan. # Når få menn strikker, betyr det at menn ikke kan strikke.
345 # Et bilde kan bryte en stereotypi. # Bilder kan bare gjenta stereotypier.
45 # Kunsthistorien forandres når noen undersøker på nytt. # Kunsthistorien er ferdig skrevet.
`);
const roOrd = begreper(`
stereotypi # en forenklet idé om hvordan alle i en gruppe er # 12345
kjønnsroller # forventninger til hvordan jenter og gutter skal være # 12345
selvportrett # bilde kunstneren har laget av seg selv # 1234
akademi # skole der kunstnere ble utdannet # 234
modell # person som blir tegnet, malt eller fotografert # 1234
kilde # noe som gir oss opplysninger # 12345
`);
const roLag = tegnsel([
  { g: "2345", sp: "Tegn et **skilt til verkstedet** som viser at alle er velkomne. Ikke bruk ord.", o: { format: "kvadrat", farger: ["svart", "blå", "oransje", "grønn"] }, sjekk: ["Skiltet viser hva rommet brukes til", "Ingen blir stengt ute av bildet", "Det er lett å forstå på avstand"], hint: "Hender og verktøy kan si mye.", los: "Et bilde av hender eller verktøy sier hva som skjer i rommet, uten å si hvem det er for." }
]);
femte({
  id: "kh5-roller", kap: "Klær, ting og roller", navn: "Roller i bilder", ikon: "🖼️", om: "Jenter og gutter i bilder før og nå.",
  forklar: () => [
    { t: "Bilder forteller hva folk **ventet** av jenter og gutter. Slike forventninger kalles **kjønnsroller**. De forandrer seg med tid og sted.", f: F.sammenlign("manuel", "mada", { tittel: true }) },
    { t: "Judith Leyster malte seg selv som maler rundt 1630. Etter at hun døde, trodde folk at bildene hennes var malt av andre. I 1893 ble hun oppdaget igjen.", f: VERK("leyster") },
    { t: "Kvinner fikk lenge ikke gå på kunstakademiene. Stockholm åpnet i 1864 og Paris først i 1897. Labille-Guiard viste seg fram med to elever alt i 1785.", f: VERK("labille_guiard") },
    { t: "Noen brøt reglene. Hatshepsut var farao og ble vist med kongens hodeplagg. Rosa Bonheur måtte ha tillatelse fra politiet for å gå i herreklær.", f: kol(LITE("hatshepsut").f, LITE("hestemarked").f) },
    { t: "En **stereotypi** er en forenklet idé om hvordan alle i en gruppe er. Bilder kan **gjenta** den, som når bare gutter vises med verktøy, eller **bryte** den." },
    { t: "Vil du vite om en bok eller en reklame viser jenter og gutter ulikt? **Tell.** Hvem er med? Hva gjør de? Hvem ser på, og hvem handler?", f: F.tabell([["", "Jenter", "Gutter"], ["Lager noe", "3", "11"], ["Ser på", "8", "2"]]) },
    { t: "**Lag selv:** Finn et bilde i en avis eller reklame der rollene er faste. Lag en ny utgave som collage eller tegning, der rollene er byttet om eller åpnet for alle. Bruk 60 minutter. Heng dem ved siden av hverandre. Du har lyktes når andre ser **hva du har forandret**, og kan si hvorfor." }
  ],
  oppgave: blanding(["HSoqqpnt", "HSoqqpnbL", "HSbqqoptnL", "HSfqqjpntL", "qqqSfpjtnL"], { H: roHvem, S: roSe, t: roTid, b: roBilde.v, f: roBilde.f, j: roBilde.s, o: roOrd.p, q: spm(roQ), p: sanne(roP, "Skill mellom det folk gjorde før, og det folk kan."), n: roRegn, L: roLag }),
  rask: raskAv(`
Forenklet idé om en gruppe # stereotypi
Forventninger til jenter og gutter # kjønnsroller
Bilde av en selv # selvportrett
Kvinne og farao # Hatshepsut
Malte «Hestemarkedet» # Rosa Bonheur
Oppdaget igjen i 1893 # Judith Leyster
Malte «Blått interiør» # Harriet Backer
Fotograferte barn i arbeid # Lewis Hine
Skole for kunstnere # akademi
`)
});
/* ---------- Lage en utstilling ---------- */
const utGal = delene("galleri", `
verk # kunstverket # Det henger med luft rundt, så det får være i fred. # 123
lys # lyskasteren # Den peker på verket og ikke i øynene til folk. # 12345
merke # merkelappen # Den forteller hvem som har laget verket, og når. # 12345
skulptur # skulpturen på sokkel # Du kan gå rundt den og se den fra alle kanter. # 1234
publikum # publikum # De ser verket fra litt avstand først. # 123
`, { om: "Et galleri", jobb: "Dette er et galleri. Hva peker du på?", hint: "Hva hjelper den som ser?" });
const utMus = delene("museum", `
monter # monteren # Et glasskap beskytter mot støv, fukt og fingre. # 2345
tekst # skiltet # Det forteller hva tingen er, og hvem som brukte den. # 12345
maaler # måleren # Den viser varme og fukt i lufta. # 345
drakt # drakta # Den står i svakt lys, så fargene ikke blekner. # 2345
guide # formidleren # Viser rundt og svarer på spørsmål. # 123
`, { om: "Et museum", jobb: "Dette er et museum. Hva peker du på?", hint: "Hva beskytter tingene, og hva hjelper publikum?" });
const utD = k => (n, r) => r.av([utGal, utMus])[k](n, r);
const UTF = [["hoyde", "hoy", "Bildene henger for høyt", "Midten av bildet bør være omtrent i øyehøyde."], ["lys", false, "Det mangler lys på bildene", "Lyset gjør fargene tydelige og viser hvor vi skal se."], ["merkelapp", false, "Merkelappene mangler", "Uten merkelapp vet ingen hvem som har laget bildet."], ["jevnt", false, "Bildene henger skjevt", "Bruk vater, eller mål like langt fra gulvet i begge hjørnene."], ["luft", false, "Bildene henger for tett", "Med luft rundt får hvert bilde være i fred."], ["hoyde", "lav", "Bildene henger for lavt", "Midten av bildet bør være omtrent i øyehøyde."]];
const utFeil = (n, r) => { const [k, v, t, l] = r.av(UTF), f = r.trekk(UTF.filter(x => x[0] !== k), 3).map(x => x[2]); return k === "merkelapp" || r.av([0, 1]) ? { type: "valg", sp: "Hva bør rettes på denne utstillingen?", fig: F.utstilling({ [k]: v, alt: "En vegg med tre bilder" }), svar: t, feil: f, hint: "Sjekk én ting om gangen: høyde, lys, merkelapp, avstand og rett linje.", losning: l } : { type: "valg", sp: `På hvilken vegg er dette feilen?\n\n**${t}**`, svar: { f: F.utstilling({ [k]: v, maks: 280, alt: "En vegg med tre bilder" }) }, feil: r.trekk(UTF.filter(x => x[0] !== k), 2).map(x => ({ f: F.utstilling({ [x[0]]: x[1], maks: 280, alt: "En vegg med tre bilder" }) })), hint: "Se på en vegg om gangen.", losning: l }; };
const utSim = (n, r) => { const [hvem, navn, h] = r.av(n < 3 ? [["voksen", "en voksen", 160], ["barn", "et barn", 110]] : [["voksen", "en voksen", 160], ["barn", "et barn", 110], ["rullestol", "en som sitter i rullestol", 118]]); return { type: "sim", sim: "utstillingsrom", sp: `Heng bildet så **${navn}** ser rett fram på midten av det. Avstanden er 2 meter.`, start: { hoyde: r.av([90, 200, 220].filter(x => Math.abs(x - h) > 35)), avstand: 200, hvem }, vis: ["hoyde"], avlesning: n < 3, maal: { vinkel: [-6, 6] }, riktige: { hoyde: Math.round(h / 10) * 10 }, hint: "Følg den stiplede linjen fra øynene.", losning: `Øynene er omtrent ${h} cm over gulvet i modellen. Midten av bildet bør være i samme høyde. Folk er ulike, så tallet er et eksempel.` }; };
const utLapp = kurvene(["Bør stå på merkelappen", "Hører ikke hjemme der"], `
0 # Navnet på den som har laget verket # Publikum vil vite hvem det er. Spør eleven først om fullt navn eller fornavn.
0 # Tittel # Tittelen kan gi et hint om ideen.
0 # Teknikk og materiale, for eksempel «linoleumstrykk» # Da forstår vi hvordan det er laget.
0 # Året verket ble laget # Det plasserer verket i tid.
0 # Én setning om ideen # Kort tekst blir lest. Lang tekst blir hoppet over.
1 # Hvor mange ganger du viste det til vennene dine # Det hjelper ikke den som ser.
1 # Adressen din # Slikt skal ikke henge åpent.
1 # «Beklager at det ikke ble bra» # Vis fram arbeidet ditt uten å unnskylde det.
1 # Hva naboen synes om bildet # Lappen skal fortelle om verket.
1 # Telefonnummeret ditt # Private opplysninger hører ikke hjemme på veggen.
`, { sp: "Hva skal stå på en **merkelapp** ved siden av et verk? Sorter.", en: t => `**${t}**\n\nBør det stå på merkelappen?`, alle: (k, i) => i ? "Hva hører **ikke** hjemme på merkelappen?" : "Hva bør stå på merkelappen?", hint: "Hva vil den som ser på, vite?" });
const utPros = kurvene(["Prosess", "Produkt"], `
0 # Skissene du lagde først # De viser hvordan ideen begynte.
0 # Et bilde av formen før den ble brent # Det viser et steg på veien.
0 # En prøvelapp med tre sømmer # Prøven viser hva du testet.
0 # En modell i papp i liten størrelse # Modellen hjalp deg å se om ideen virket.
0 # Lappen med «dette endret jeg» # Den forteller hvordan du tenkte.
1 # Den ferdige veska # Dette er resultatet.
1 # Skåla med glasur, klar til bruk # Dette er det ferdige arbeidet.
1 # Maleriet i ramme på veggen # Dette er det du vil vise fram.
1 # Krakken folk kan sette seg på # Den er ferdig og kan brukes.
`, { sp: "**Prosess** er veien dit. **Produkt** er det ferdige. Sorter det dere kan stille ut.", en: t => `«${t}»\n\nViser det prosessen eller produktet?`, alle: (k, i) => i ? "Hva viser det **ferdige produktet**?" : "Hva viser **prosessen**?", hint: "Ble det laget underveis eller til slutt?" });
const utRegn = lista([
  { g: "123", f: (n, r) => { const b = r.av([30, 40, 50]), a = r.av([3, 4]), l = r.av([20, 25, 30]), V = a * b + (a + 1) * l; return regnut(`Veggen er **${V} cm** lang. Dere skal henge opp ${a} bilder som er ${b} cm brede. Avstanden skal være lik mellom bildene og ut til kantene.\n\nHvor stor blir hver avstand?`, l, "cm", `Hvor mye vegg er igjen når bildene har fått plass? Hvor mange mellomrom er det?`, `Bildene tar ${a} · ${b} = ${a * b} cm. Igjen: ${V} − ${a * b} = ${V - a * b} cm. Det er ${a + 1} mellomrom: ${V - a * b} : ${a + 1} = **${l} cm**.`, Number.isInteger((V - a * b) / a) ? [[(V - a * b) / a, "Det er ett mellomrom mer enn det er bilder."]] : [[V - a * b, "Det er alt som er igjen. Del det på antall mellomrom."]]); } },
  { g: "345", f: (n, r) => { const m = r.av([130, 135, 140, 145]), h = r.av([40, 50, 60, 70]), s = r.av([4, 5, 6, 8]); return regnut(`Midten av bildet skal være **${m} cm** over gulvet. Bildet er ${h} cm høyt. Snora på baksiden når ${s} cm **under** toppen av bildet.\n\nHvor høyt over gulvet må kroken sitte?`, m + h / 2 - s, "cm", "Finn toppen av bildet først. Så går du ned til snora.", `Toppen: ${m} + ${h / 2} = ${m + h / 2} cm. Kroken: ${m + h / 2} − ${s} = **${m + h / 2 - s} cm**.`, [[m + h / 2, "Det er toppen av bildet. Snora ligger litt lavere."], [m, "Det er midten av bildet."], [m + h - s, "Fra midten til toppen er det bare halve høyden."]]); } },
  { g: "2345", f: (n, r) => { const b = r.av([12, 15, 18, 20, 24]), t = r.av([2, 3, 4]); return regnut(`${b} grupper skal vise fram arbeidet sitt. Hver gruppe får ${t} minutter, og ${b / 3 === Math.floor(b / 3) ? 3 : 2} grupper viser fram samtidig, hver på sin plass.\n\nHvor mange minutter tar det?`, b / (b % 3 ? 2 : 3) * t, "minutter", "Hvor mange runder blir det?", `${b} : ${b % 3 ? 2 : 3} = ${b / (b % 3 ? 2 : 3)} runder. ${b / (b % 3 ? 2 : 3)} · ${t} = **${b / (b % 3 ? 2 : 3) * t} minutter**.`, [[b * t, "Flere grupper viser fram samtidig."]]); } }
]);
const utQ = lesQ(`
12 # Hvor høyt bør et bilde vanligvis henge? # Midten i øyehøyde # Toppen helt opp under taket|Bunnen helt nede ved gulvet|Akkurat to meter over døra # Da slipper folk å bøye nakken. Har dere mange små besøkende, kan dere henge litt lavere. # Hvor ser du når du står rett opp og ned?
12 # Hvorfor er det lurt med **luft** mellom bildene? # Da kan vi se på ett om gangen # Da blir fargene på bildene tørre|Da slipper vi å lage merkelapper|Da ser bildene større ut enn de er # Når bilder henger for tett, forstyrrer de hverandre. # Hvordan er det å høre på tre som snakker samtidig?
12 # Hva må dere spørre om **før** dere stiller ut noe en medelev har laget? # Om det er greit for eleven # Hvor lang tid det tok å lage det|Hvem som lærte dem å tegne|Om det er det beste i klassen # Det er den som har laget verket, som bestemmer over det. # Hvem eier arbeidet?
123 # Hva er **tema** i en utstilling? # Det som binder verkene sammen # Fargen på veggen bak bildene|Prisen på billetten|Navnet på rommet # Et tema kan være «hav», «reparert» eller «lyset om vinteren». # Hvorfor henger akkurat disse sammen?
234 # Hvorfor stille ut **skisser** ved siden av det ferdige? # Da ser folk hvordan du har tenkt # Da slipper du å gjøre arbeidet ferdig|Da ser det ut som du har laget mer|Da blir det plass til færre verk # Mange synes prosessen er like spennende som resultatet. # Hva lærer du av å se en skisse?
234 # Lyset treffer glasset, og du ser deg selv i bildet. Hva gjør du? # Flytter lampa litt til siden # Skrur opp lyset enda mer|Henger bildet opp ned|Maler glasset # Lys på skrå gir mindre speiling. # Hvor kommer speilingen fra?
234 # Hvordan sørger dere for at **alle** kan se utstillingen? # God plass og lettlest tekst # Høye bord og små bokstaver|Trapp fram til de fineste verkene|Mørkt rom og lang tekst # Tenk på folk i rullestol, små barn og dem som ser dårlig. # Hvem kommer? Hva trenger de?
345 # Hvilken plassering av det **viktigste** verket er best? # Der folk ser det når de kommer inn # Bak døra, som en overraskelse|I et hjørne uten lys|Så høyt at ingen kan ta på det # Det første vi ser, setter tonen for resten. # Hvor går blikket ditt når du kommer inn i et rom?
345 # Hvilken tekst er best på en vegg? # Kort, med store bokstaver # Lang, med alt dere vet|Kort, i lys grå på hvit vegg|Lang, i snirklete skrift # Folk står og leser. De gir seg fort hvis teksten er lang eller vanskelig å se. # Hvor mye gidder du å lese stående?
345 # Dere har 20 bilder, men veggen har plass til 12. Hva er en god måte å velge på? # Velge dem som passer til temaet # La den som roper høyest, bestemme|Henge alle over hverandre|Ta de 12 største, uansett tema # Lag regler for valget før dere begynner. Sørg for at alle får vist fram noe. # Hva skal utstillingen fortelle?
45 # Hvordan finner dere ut om utstillingen **virker**? # Se hvor folk stopper, og spørre dem # Telle hvor mange spiker dere brukte|Spørre bare den som laget den|Vente til den er tatt ned # Kanskje går alle forbi det ene hjørnet. Da kan dere flytte noe. # Hvem er utstillingen for?
45 # Foreldrene skal komme, og én medelev vil ikke ha navnet sitt på lappen. Hva gjør dere? # Lar eleven bestemme # Skriver navnet likevel|Tar bort bildet uten å si fra|Skriver et annet navn på lappen # Du kan skrive «Elev, 5. trinn» eller bare tittelen. # Hvem bestemmer over navnet sitt?
5 # Dere vil lede folk gjennom utstillingen i riktig rekkefølge uten skilt. Hva kan virke? # La et stort verk vises fra forrige rom # Gjøre alle rom helt like|Slukke lyset i det rommet de skal til|Sette en stol foran åpningen # Noe spennende i enden av synslinjen trekker folk videre. # Hva får deg til å gå videre på et museum?
5 # Hva er den beste tilbakemeldingen til en utsteller? # «Jeg stoppet ved skissene fordi jeg så hvordan ideen forandret seg.» # «Fint.»|«Jeg liker mitt eget bedre, for det har flere farger og er større enn alle de andre.»|«Du burde lagd noe helt annet.» # Den sier hva du la merke til, og hvorfor. # Hvilken setning kan utstilleren bruke til noe?
`);
const utP = lesP(`
12 # En merkelapp forteller hvem som har laget verket. # En merkelapp skal ha prisen på alt utstyret.
12 # En skulptur bør stå slik at folk kan gå rundt den. # En skulptur bør alltid stå inntil veggen i et hjørne.
12 # Skisser kan være med på en utstilling. # Bare ferdige verk kan være med på en utstilling.
123 # Mellomrom gjør det lettere å se hvert bilde. # Jo tettere bildene henger, desto lettere er de å se.
234 # Sterkt lys kan bleke farger over tid. # Sterkt lys gjør farger friskere over tid.
234 # Et tema binder verkene sammen. # Alle verkene må være laget med samme teknikk.
345 # Den som har laget verket, bestemmer om det skal vises. # Klassen kan stille ut alt som ligger på bordet uten å spørre.
345 # Publikum er ulike og har ulik øyehøyde. # Alle som kommer, har samme øyehøyde.
45 # Det er lurt å prøve plasseringen på gulvet først. # Du må slå inn spikrene før du vet hvor bildene skal være.
`);
const utRek = rekkene(`
123 # Du skal henge opp et bilde. Hva er rekkefølgen? # Bestem hvor bildet skal være|Mål høyden og sett et blyantmerke|Fest kroken|Heng opp bildet|Sjekk at det henger rett # Hva gjør du før du lager merke i veggen? # Bestem → mål → fest → heng → sjekk.
2345 # Klassen skal lage en utstilling. Hva er en god rekkefølge? # Velg tema og publikum|Velg ut verkene|Tegn en plan over rommet|Prøv plasseringen på gulvet|Heng opp og sett på merkelapper|Åpne for publikum # Dere kan ikke tegne planen før dere vet hva som skal være med. # Tema → utvalg → plan → prøve → henge opp → åpne. Det er lett å flytte på et bilde som ligger på gulvet.
`);
femte({
  id: "kh5-utstilling", kap: "Kode og vise fram", navn: "Lage en utstilling", ikon: "🏛️", om: "Vis fram både veien og resultatet.",
  forklar: () => [
    { t: "Et verk får mer å si når noen ser det. I et galleri er alt gjennomtenkt: hvor verket henger, lyset, lappen og plassen rundt.", f: F.bilde("galleri", { navn: true }) },
    { t: "Heng bildet så **midten er i øyehøyde**. Folk er ulike. Prøv med en voksen, et barn og en som sitter i rullestol. Hvilken høyde passer best for alle?", f: F.sim("utstillingsrom", { hoyde: 200, avstand: 200, hvem: "barn" }) },
    { t: "Se på denne veggen. Bildene henger skjevt og for tett. Hva ville du gjort først?", f: F.utstilling({ jevnt: false, luft: false, alt: "Tre bilder som henger skjevt og tett" }) },
    { t: "**Merkelappen** er kort: hvem som har laget verket, tittel, år og teknikk. Legg gjerne til én setning om ideen. Den som har laget verket, bestemmer om navnet skal stå der." },
    { t: "Vis **prosessen** også. Skisser, prøvelapper og «dette endret jeg» forteller hvordan du tenkte. Sett dem ved siden av det ferdige produktet." },
    { t: "Et museum må også **beskytte** tingene. Glass holder fingre og støv unna. Svakt lys gjør at fargene varer lenger.", f: F.bilde("museum", { navn: true }) },
    { t: "**Lag selv:** en utstilling på to vegger med ett tema. Prøv plasseringen på gulvet først. Bruk to økter på 60 minutter. Hvert verk får én skisse eller prøve ved siden av seg og en merkelapp. Dere har lyktes når en gjest kan si **hva temaet er**, og hvordan minst ett av verkene ble til.", f: F.utstilling({}) }
  ],
  oppgave: blanding(["FUtlqqpnR", "FUglqqpPnR", "FUtLqqPpnR", "FUgLqqjpnR", "qqqUjFpnR"], { F: utFeil, U: utSim, t: utD("t"), g: utD("g"), j: utD("j"), l: utLapp.v, L: utLapp.s, P: utPros.v, q: spm(utQ), p: sanne(utP, "Tenk deg at du er gjest på utstillingen."), n: utRegn, R: utRek }),
  rask: raskAv(`
Forteller hvem som har laget verket # merkelapp
Høyden til midten av bildet # øyehøyde
Glasskap på museum # monter
Skulpturen står på # sokkel
Veien fram til resultatet # prosess
Det ferdige resultatet # produkt
Binder verkene sammen # tema
De som kommer og ser # publikum
Kan bleke farger # sterkt lys
Tidlig tegning av ideen # skisse
`)
});
}
