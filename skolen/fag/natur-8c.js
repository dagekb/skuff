/* Stjernereisen: naturfag, 8. trinn, del 3: økosystem, fotosyntese, karbon, samisk kunnskap og energi. Formatet står i OPPSKRIFT.md, og planen i plan/natur-8.js. */
{
/* ---------- Hjelpere (de samme øverst i alle de tre filene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "vulkan", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering, X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const liten1 = t => t.charAt(0).toLowerCase() + t.slice(1);
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : (() => { throw new Error("mangler figur " + f); })();
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?" };
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const hvis = {}; const fl = D(feil).map(x => { const [a, b] = x.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }); return { n: +n, sp: ny(sp), svar: D(svar), feil: fl, hvis, los: ny(los), hint, fig }; });
const still = (q, r) => ({ ...(q.svar.length > 1 ? { type: "flervalg", riktige: q.svar, feil: r.trekk(q.feil, Math.min(4, q.feil.length)) } : { type: "valg", svar: q.svar[0], feil: r.trekk(q.feil, Math.min(3, q.feil.length)), ...(Object.keys(q.hvis).length ? { hvis: q.hvis } : {}) }), sp: q.sp + (q.svar.length > 1 && !/[Vv]elg/.test(q.sp) ? " Velg alle som passer." : ""), fig: figur(q.fig), losning: q.los, hint: q.hint });
const spm = (l, n, r) => still(r.av(nar(l, n)), r);
// Påstander: velg dem som stemmer, eller sorter dem
const sant = (l, n, r) => {
  const t = r.trekk(nar(l, n, 1), n < 3 ? 4 : 5), k = r.hel(2, t.length - 1), ja = t.slice(0, k), nei = t.slice(k), los = nei.map(x => `«${x.nei}» stemmer ikke. ${x.ja}`).join("\n");
  return r.sjanse(.6) ? { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: ja.map(x => x.ja), feil: nei.map(x => x.nei), losning: los } : { type: "sorter", sp: "Stemmer påstanden, eller stemmer den ikke?", kurver: ["Stemmer", "Stemmer ikke"], ting: r.bland([...ja.map(x => [x.ja, 0]), ...nei.map(x => [x.nei, 1])]), losning: los };
};
// Begreper: par, ordet til forklaringen, eller forklaringen til ordet
const begrep = (l, n, r) => {
  const f = nar(l, n, 1), x = r.av(f), andre = r.trekk(f.filter(y => y !== x), 3), los = `**${stor1(x.ord)}:** ${pkt(x.fork)}`, v = r.hel(1, 10);
  if (v <= 3) { const p = r.trekk(f, Math.min(f.length, n < 3 ? 4 : 5)); return { type: "par", sp: "Hvilken forklaring hører til hvert ord?", par: p.map(y => [stor1(y.ord), y.fork]), losning: p.map(y => `**${stor1(y.ord)}:** ${pkt(y.fork)}`).join("\n") }; }
  if (v <= 7) return { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:«${x.fork}»}`, svar: x.ord, feil: andre.map(y => y.ord), losning: los, hint: "Prøv hvert ord sammen med forklaringen. Hvilket passer helt?" };
  return { type: "valg", sp: `Hva betyr **${x.ord}**?`, svar: x.fork, feil: andre.map(y => y.fork), losning: los, hint: "Tenk på hvor du har hørt ordet før. Ligner det på et annet ord du kan?" };
};
const rekke = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "rekke", sp: x.sp, svar: x.svar, losning: x.los || `Slik blir det: ${x.svar.map((t, i) => `${i + 1}. ${pkt(t)}`).join(" ")}`, hint: x.hint }; };
const fyll = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x.tekst, losning: `${x.tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x.los ? "\n" + x.los : ""}`, hint: x.hint }; };
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
// uten: { trakt: "rest" } = resten teller ikke som en egen del når trakten skal trykkes på (den ligger oppå). ei: { trakt: "rest" } = de to er aldri gale svar for hverandre (merkene kan forveksles)
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...alene]); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 8, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
// Tall med et bestemt antall desimaler (runde(2.345, 1) = 2.3), og et regneoppdrag med tall som svar
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
// Uvanlige svar i «valg»: gale tall som ligner, uten like
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== ØKOSYSTEMET ============================== */
const KJEDER8 = [["gress", "hare", "gaupe"], ["bjork", "larve", "kjottmeis", "hauk"], ["planteplankton", "dyreplankton", "sild", "torsk"], ["gress", "mus", "rev"], ["planteplankton", "dyreplankton", "lodde", "torsk", "sel"]], KNAVN = { gress: "gress", hare: "hare", gaupe: "gaupe", bjork: "bjørk", larve: "larve", kjottmeis: "kjøttmeis", hauk: "hønsehauk", planteplankton: "planteplankton", dyreplankton: "dyreplankton", sild: "sild", torsk: "torsk", mus: "mus", rev: "rev", lodde: "lodde", sel: "sel" };
const LEDD = ["produsent", "førsteforbruker", "andreforbruker", "tredjeforbruker", "fjerdeforbruker"];
const kjedeQ = (r, n) => {
  const k = r.av(KJEDER8.filter(x => KNAVN[x[x.length - 1]] && (n > 2 || x.length < 5))), v = n < 3 ? r.hel(1, 2) : r.hel(1, 3), navn = k.map(x => KNAVN[x]);
  if (v === 1) { const i = r.hel(0, k.length - 1); return { type: "valg", sp: `Hva er **${navn[i]}** i denne næringskjeden?\n\n${navn.join(" → ")}`, svar: stor1(LEDD[i]), feil: LEDD.slice(0, 4).filter(x => x !== LEDD[i]).map(stor1), losning: `Kjeden starter med produsenten. Så teller vi forbrukerne: ${navn.map((x, j) => `${x} er ${LEDD[j]}`).join(", ")}.`, hint: "Produsenten lager maten selv. Den som spiser produsenten, er førsteforbruker." }; }
  if (v === 2) return { type: "rekke", sp: "Sett næringskjeden i rekkefølge. Start med **produsenten**.", svar: navn, losning: `${navn.join(" → ")}. Pilene viser hvor energien går.`, hint: "Hvem av dem lager maten sin med sollys?" };
  const E = r.av([10000, 20000, 50000]), m = r.hel(1, k.length - 1), sv = E / 10 ** m; return { type: "tall", sp: `Omtrent **10 %** av energien går videre fra hvert ledd til det neste.\n\n${navn.join(" → ")}\n\n${stor1(navn[0])} har bundet **${tall(E)} kJ**. Hvor mange kilojoule får **${navn[m]}**?`, svar: sv, enhet: "kJ", losning: `Vi deler på 10 for hvert ledd:\n${navn.slice(0, m + 1).map((x, i) => `${x}: ${tall(E / 10 ** i)} kJ`).join("\n")}\nResten er brukt til å leve og bevege seg, eller er gått videre til nedbryterne.`, hint: "10 % er det samme som å dele på 10. Gjør det én gang for hvert ledd." };
};
/* Fangst og gjenfangst, og ruteanalyse: telle uten å se alle */
const tellQ = (r, n) => {
  if (r.sjanse(.55)) { const A = r.av([20, 25, 40, 50, 100, 200]), a = r.trekk([0, 1, 2, 3, 4, 5, 6, 7, 8], 4), s = a.reduce((x, y) => x + y, 0), m = s / 4; if (s % 2 || m * A % 1) return tellQ(r, n); return { type: "tall", sp: `Du teller løvetann i fire tilfeldige ruter på **1 m²**: **${og(a.map(String))}**. Plenen er **${A} m²**. Omtrent hvor mange løvetann er det på hele plenen?`, svar: m * A, losning: `Gjennomsnitt: ${a.join(" + ")} = ${s}, og ${s} : 4 = ${tall(m)} per m².\n${tall(m)} · ${A} = **${tall(m * A)}** løvetann, omtrent.`, hint: "Finn gjennomsnittet for én rute først. Gang så med arealet." }; }
  const M = r.av([20, 30, 40, 50]), andel = r.av([4, 5, 10]), fang = r.av([2, 3, 4]) * andel, merket = fang / andel; return { type: "tall", sp: `Forskere merker **${M} mus** og slipper dem ut. Noen dager etter fanger de **${fang} mus**, og **${merket}** av dem er merket. Omtrent hvor mange mus er det i skogen?`, svar: M * andel, losning: `${merket} av ${fang} er det samme som 1 av ${andel}. Da er de merkede omtrent en ${{ 4: "firedel", 5: "femdel", 10: "tidel" }[andel]} av alle musene: ${M} · ${andel} = **${tall(M * andel)}**.\nDette forutsetter at de merkede har blandet seg godt med resten.`, hint: "Hvor stor del av fangsten var merket? Samme del av alle musene er merket." };
};
const okoSim = (r, n) => {
  if (r.sjanse(.55)) { const K = r.hel(4, 9) * 50; return { type: "sim", sp: `Bestanden skal ligge på omtrent **${K} harer** etter 20 år. Still inn modellen med bæreevne.`, sim: "populasjon", start: { type: "log", r: .3, K: K > 300 ? 150 : 500 }, vis: ["r", "K"], maal: { slutt: [K - 12, K + 2] }, riktige: { r: 1, K }, losning: `Bestanden flater ut ved **bæreevnen**, så den må være ${K}. Vekstraten bestemmer bare hvor fort det går. Er den for lav, rekker ikke bestanden fram på 20 år.`, hint: "Hvor flater kurven ut? Og rekker den å komme dit på 20 år?" }; }
  const m = r.av([[40, 50], [55, 70]]); return { type: "sim", sp: `Få modellen til å gi mellom **${m[0]} og ${m[1]} gauper** på det meste.`, sim: "rovdyrbytte", start: { harer: 100, gauper: 10 }, maal: { flestGauper: m }, riktige: m[0] === 40 ? { harer: 150, gauper: 10 } : { harer: 200, gauper: 5 }, losning: "Mange harer gir mye mat til gaupene, og da får de mange unger. Toppen for gaupene kommer litt etter toppen for harene.", hint: "Hva trenger gaupene for å bli mange?" };
};
Object.assign(FIG, {
  tol: () => F.bilde("toleranse"), nett8: () => F.bilde("naeringsnett"), pyr8: () => F.energipyramide([["gress", "gress"], ["hare", "hare"], ["gaupe", "gaupe"]], { start: 10000, andel: .1, lett: true }),
  kjede8: () => F.naeringskjede(["planteplankton", "dyreplankton", "sild", "torsk"], { lett: true }),
  tolv: () => F.tabell([["Vannets temperatur", "Ørret per 100 m elv"], ["2 °C", "3"], ["8 °C", "14"], ["14 °C", "22"], ["20 °C", "9"], ["26 °C", "0"]]),
  haregaupe: () => F.tabell([["År", "Harer", "Gauper"], ["1", "120", "10"], ["2", "160", "18"], ["3", "90", "30"], ["4", "40", "22"], ["5", "60", "9"]])
});
lag({
  id: "nf8-okosystem", kap: "Økosystemet", navn: "Livet og miljøet henger sammen", ikon: "🌲", om: "Biotiske og abiotiske faktorer, energi og bestander.",
  forklar: () => [
    { t: "Et tjern ser stille ut. Men under overflaten jakter ryggsvømmeren, algene fanger sollys, og bakteriene på bunnen rydder opp. Alt det levende i et område, sammen med det ikke-levende rundt, er et **økosystem**. Et tjern, en skog, en råtten stubbe og et hav er økosystemer." },
    { t: "To slags forhold bestemmer hvem som kan leve der:\n\n**Abiotiske faktorer** er ikke levende: lys, temperatur, vann, vind, surhet, salt, jord.\n\n**Biotiske faktorer** kommer fra andre levende ting: mat, rovdyr, konkurranse, sykdom og samarbeid.\n\n(*Bio* betyr liv, og *a-* betyr «ikke».)" },
    { t: "Hver art har grenser for hva den tåler. Kurven viser ørreten. Trykk på delene. Hvorfor lever det ikke ørret i et varmt, grunt tjern?", f: F.bilde("toleranse", { utforsk: true }) },
    { t: "Artene er bundet sammen av hvem som spiser hvem. Trykk deg rundt i **næringsnettet**. Pilene viser hvor **energien** går, altså fra maten til den som spiser. Mange tegner pilene feil vei!", f: F.bilde("naeringsnett", { utforsk: true }) },
    { t: "Hvorfor er det tusenvis av harer, men bare noen få gauper? Haren bruker mesteparten av energien den spiser, til å leve og holde varmen. Bare omtrent en tidel går videre. Derfor blir det lite igjen øverst.", f: FIG.pyr8() },
    { t: "**Energien** strømmer gjennom økosystemet og ender som varme. Den må fylles på fra sola hver dag. **Stoffene** går derimot i **kretsløp**: Nedbrytere som sopp og bakterier gjør døde planter og dyr om til næring som planter kan bruke igjen. Uten nedbryterne ville skogen druknet i gamle blader." },
    { t: "En bestand kan ikke vokse for alltid. Til slutt blir det for lite mat eller plass. Grensen heter **bæreevnen**. Sammenlign vekst uten grense og vekst med bæreevne. Hva skjer når du endrer bæreevnen?", f: F.sim("populasjon", { type: "log", r: .5, K: 400 }) },
    { t: "Rovdyr og byttedyr påvirker hverandre. Spill av modellen. Når harene blir mange, får gaupene mer mat og blir flere, men litt **etterpå**. Så spiser de mange harer, og begge går ned. Modellen er forenklet: I virkeligheten spiller også planter, sykdom og vær inn.", f: F.sim("rovdyrbytte", { harer: 100, gauper: 10 }) },
    { t: "Forskere kan ikke telle alt som lever. De teller i noen **tilfeldige prøveruter** og regner ut hvor mye det blir i hele området. Mange ruter gir et sikrere svar enn én.\n\n**Husk:** Abiotisk = ikke levende. Biotisk = levende. Energi strømmer gjennom, stoffer går i kretsløp." }
  ],
  V: { Q: 3, I: 2.4 }, X: [[2, 1, 5, kjedeQ], [1.6, 3, 5, tellQ], [1.3, 2, 5, okoSim]],
  S: [{ n: [1, 4], sp: "Er dette en abiotisk eller en biotisk faktor?", k: ["Abiotisk", "Biotisk"], hint: "Kommer det fra noe som lever?", t: `0 # temperaturen i vannet
0 # hvor mye lys som når bakken
0 # hvor surt vannet er
0 # vind
0 # saltet i havet
0 # snødybden
0 # mineraler i jorda # Mineralene er ikke levende, selv om planter trenger dem.
0 # nedbør
1 # rovdyr som jakter
1 # konkurranse om mat
1 # en parasitt i tarmen
1 # humler som bestøver blomster
1 # sopp som bryter ned løv # Nedbryterne er levende, så de er en biotisk faktor.
1 # trær som gir fuglene reirplass # Trærne lever, så de er biotiske.
1 # bakterier i jorda` }, { n: [2, 5], sp: "Strømmer dette gjennom økosystemet, eller går det i kretsløp?", k: ["Går i kretsløp", "Strømmer gjennom"], antall: 5, hint: "Kan det brukes om igjen, eller må det komme nytt fra sola?", t: `0 # karbonatomer
0 # nitrogenatomer
0 # vann
0 # fosfor
0 # oksygenatomer
1 # energien i sollyset
1 # energien i maten # Til slutt er all energien blitt til varme som sprer seg.
1 # varmen dyrene gir fra seg` }],
  B: `1 # økosystem # alt levende og ikke-levende i et område og hvordan det virker sammen
1 # produsent # lager maten sin selv med sollys
1 # forbruker # må spise andre for å leve
1 # nedbryter # gjør døde planter og dyr om til næring for planter
2 # abiotisk faktor # noe i miljøet som ikke er levende
2 # biotisk faktor # påvirkning fra andre levende ting
2 # bestand # alle av samme art i et område
2 # art # dyr eller planter som kan få fruktbart avkom sammen
3 # bæreevne # hvor mange av en art området kan ha over tid
3 # habitat # stedet der en art lever
4 # nisje # rollen en art har: hva den spiser, når og hvor
4 # toleranse # hvor mye av en faktor en art tåler
4 # konkurranse # to som trenger det samme, og ikke nok til begge
5 # suksesjon # artene i et område avløser hverandre over tid`,
  K: `1 # Sett næringskjeden i rekkefølge fra produsenten. # gress|hare|gaupe # Pilene viser hvor energien går.
2 # Hva skjer når et tre dør i skogen? # Treet faller|Biller og sopp begynner å spise av det|Treverket blir mykt og smuldrer|Mineralene kommer ut i jorda|Nye planter tar dem opp # Slik går stoffene i kretsløp.
3 # Harene får et godt år med mye mat. Hva skjer etterpå? # Harene får mange unger|Gaupene får mye å spise|Gaupene blir flere|Harene blir færre|Gaupene får for lite mat og blir færre # Rovdyrene kommer alltid litt etter byttedyrene.
4 # Slik gjør du en ruteundersøkelse. # Bestem hva du vil finne ut|Trekk tilfeldige steder for rutene|Tell i hver rute|Regn ut gjennomsnittet|Gang opp til hele området|Vurder hvor sikkert svaret er # Velger du rutene selv, tar du lett de fine stedene, og svaret blir skjevt.
5 # En grusvei blir stengt og gror igjen. Hva kommer når? # bar grus|mose og små urter|gress og busker|bjørk og rogn|granskog # Hver gruppe gjør det lettere for den neste. Dette heter suksesjon.`,
  Y: `1 # Temperaturen i vannet er en [abiotisk|biotisk] faktor, og en gjedde som jakter, er en [biotisk|abiotisk] faktor. # Bio betyr liv.
2 # I en næringskjede peker pilene fra [maten til den som spiser|den som spiser, til maten]. De viser hvor [energien|sola|vannet] går. # Energien går fra gresset og inn i haren.
3 # Omtrent [10 %|50 %|90 %] av energien går videre til neste ledd. Resten blir brukt til å leve og ender som [varme|oksygen|sollys]. # Derfor har næringskjeder sjelden mer enn fire eller fem ledd.
4 # Når rovdyrene blir flere, blir byttedyrene [færre|flere]. Etter en stund får rovdyrene [for lite|for mye] mat og blir [færre|flere]. # Slik svinger bestandene.`,
  P: `1 # Et økosystem har både levende og ikke-levende deler. # Et økosystem er bare dyrene i et område.
1 # Pilene i næringskjeden viser hvor energien går. # Pilene i næringskjeden viser hvem som spiser hvem, fra rovdyret til maten.
2 # Nedbryterne gjør at stoffer kan brukes på nytt. # Døde planter forsvinner av seg selv.
2 # Planter er produsenter fordi de lager sin egen mat. # Planter får maten sin fra jorda.
3 # Det er mindre energi igjen for hvert ledd i kjeden. # Topprovdyret har mest energi, for det spiser alle de andre.
3 # Rovdyr kan gjøre at flere arter får plass i et område. # Alle dyr får det bedre om vi fjerner rovdyrene.
4 # Bæreevnen kan endre seg når klimaet eller maten endrer seg. # Bæreevnen er et fast tall for hver art overalt.
5 # Blir én art borte, kan det påvirke arter den aldri møter. # En art påvirker bare dem den spiser.`,
  I: [{ b: "toleranse", n: [1, 5], d: `1 # optimum # optimum # er temperaturen der ørreten har det best
2 # stress1 # området som er for kaldt # gjør ørreten sløv, så den vokser lite
2 # stress2 # området som er for varmt # har for lite oksygen i vannet
2 # grense # tålegrensen # er den høyeste temperaturen ørreten overlever` }, { b: "naeringskjede", n: [1, 3], d: `1 # gress # produsenten # lager sin egen mat med sollys
1 # hare # førsteforbrukeren # spiser planten
1 # rev # andreforbrukeren # spiser planteeteren
1 # sol # energikilden # driver hele næringskjeden
2 # nedbrytere # nedbryterne # gjør døde planter og dyr om til næring i jorda` }, { b: "naeringsnett", n: [2, 5], d: `2 # gress # gresset # er en produsent med lange, smale blader
2 # gaupe # gaupa # er topprovdyr, og ingen andre her spiser den
2 # larve # larven # spiser bjørkeblader og er mat for kjøttmeisen
3 # rev # reven # er alteter og spiser både mus, hare og bær
3 # ugle # ugla # jakter mest på mus om natta` }, { b: "feltarbeid", n: [1, 4], d: `1 # haav # håven # fanger smådyr i vann og luft
1 # lupe # lupen # viser detaljer på små dyr og blader
2 # rute # prøveruta # gjør at du teller på et like stort område hver gang
2 # term # termometeret # måler en abiotisk faktor
2 # bok # feltboka # er stedet for dato, vær og alt du ser
3 # balje # den hvite balja # gjør det lett å se dyrene fra vannet` }],
  Q: `1 # Hvor kommer energien i nesten alle økosystemer fra? # sola # jorda|regnet|rovdyrene # Produsentene fanger sollyset. Alle andre får energien gjennom maten. # Hva trenger plantene?
1 # Hva er alle maurene av samme art i en skog? # en bestand # et økosystem|en næringskjede|en abiotisk faktor # En bestand er alle av én art i et område. # Er det én art eller mange?
2 # Hvilken temperatur passer best for ørreten i tabellen? # omtrent 14 °C # 2 °C|20 °C|26 °C # Der er det flest ørret, 22 per 100 m. # Hvor er tallet i kolonnen til høyre størst? # tolv
2 # Hvorfor er det flere planteetere enn rovdyr i et område? # Det er mindre energi igjen til dem # Rovdyr får nesten aldri unger|Planteetere er alltid mindre~En elg er større enn en gaupe.|Rovdyr sover mer # Bare omtrent en tidel av energien går videre til neste ledd. # Hva skjer med energien på veien?
2 # Hva ville skjedd først om alle nedbryterne ble borte? # Døde planter og dyr ville hope seg opp # Rovdyrene ville bli flere|Sola ville skinne svakere|Plantene ville vokse mye fortere # Uten nedbryting blir næringsstoffene låst fast i det døde. # Hva gjør sopp og bakterier i jorda?
3 # Hvorfor lever det få planter under en tett granskog? # Det kommer for lite lys ned til bakken # Grana spiser de andre plantene|Der er det for mye lys|Planter liker ikke andre planter # Lys er en abiotisk faktor. Her er det grana som bestemmer hvor mye som slipper gjennom. # Hva trenger små planter som er mangelvare der?
3 # Alle musene i næringsnettet blir syke og dør. Hva skjer trolig med ugla? # Den får mindre mat og færre unger # Den blir til planteeter|Den merker ingenting|Den får mer mat # Ugla spiser mest mus. Reven får også mindre, men den har flere slags mat. # Følg pilene fra musa. # nett8
3 # To fuglearter spiser det samme, men den ene jakter om dagen og den andre om natta. Hva oppnår de? # mindre konkurranse # mer konkurranse|større bæreevne for insektene|at de blir samme art # De bruker maten til ulik tid. De har hver sin nisje. # Hva skjer når to trenger det samme samtidig?
3 # Hvorfor blir det færre ørreter når vannet i en elv blir veldig varmt? # Varmt vann holder på mindre oksygen # Varmt vann er tyngre|Maten koker bort|Ørreten smelter # Ørreten puster med gjeller og trenger oksygenrikt vann. # Tenk på hva fisk får ut av vannet i tillegg til mat.
4 # Se på tabellen. Hvorfor topper gaupene seg i år 3 og ikke i år 2? # Det tar tid før mye mat gir flere unger # Harene skremte bort gaupene i år 2|Gauper kan bare leve i tre år|Tallene må være feil # Harene topper seg først. Så får gaupene mange unger som vokser opp. # Hva må skje fra gaupa har spist seg mett, til det er flere gauper? # haregaupe
4 # En plante får nok vann og lys, men det mangler nitrogen i jorda. Du dobler lyset. Hva skjer? # nesten ingenting, for nitrogenet begrenser veksten # planten vokser dobbelt så fort|planten lager nitrogen av lyset|planten dør med en gang # Det det er minst av i forhold til behovet, setter grensen. # Hva er det som mangler?
4 # Hvorfor er det mer energieffektivt at vi spiser korn enn at kornet går til dyr som vi så spiser? # Mye energi blir brukt av dyret på veien # Korn har mer energi enn kjøtt per kilo|Dyr tar ikke opp energi fra korn|Kjøtt mister energi når det blir kaldt # Hvert ledd bruker energi til å leve. Samtidig kan beitedyr spise gress som vi ikke kan spise. # Hvor mange ledd er det i de to kjedene?
4 # Du legger alle prøverutene der det er flest blomster. Hva er galt med resultatet? # Det gir for mange blomster for hele området # Det gir for få blomster|Ingenting, så lenge du teller riktig|Rutene blir for små av det # Rutene må velges tilfeldig for å vise hvordan området er. # Er rutene typiske for hele enga?
5 # Et tjern får mye gjødsel fra en åker. Algene blomstrer, og noen uker senere dør fisken. Hva er den beste forklaringen? # Nedbryterne brukte opp oksygenet da algene døde # Fisken spiste for mange alger|Algene laget for mye oksygen|Gjødselen gjorde vannet for kaldt # Mye døde alger gir mange bakterier, og de bruker oksygen når de bryter ned. # Hva skjer med algene etter at de har blomstret?
5 # Ulven ble borte fra et område. Elgen ble tallrik, og små trær av rogn og osp forsvant. Fuglene som hekket der, ble færre. Hva viser dette? # Et topprovdyr kan påvirke arter det aldri spiser # Ulv spiser trær|Fugler er byttedyr for elg|Elg og fugler spiser hverandre # Virkningen går gjennom flere ledd: ulv, elg, trær, fugler. # Følg virkningen ledd for ledd.
5 # En modell av hare og gaupe gir helt jevne bølger. I naturen er bølgene ujevne. Hva er den beste grunnen? # Modellen har ikke med vær, sykdom og andre arter # Naturen følger ikke lover|Tellingene i naturen er alltid feil|Modellen har for mange harer # En modell er en forenkling. Den er nyttig, men viser bare det vi har lagt inn. # Hva er tatt bort i modellen?`,
  rask: `Lager egen mat av lys # produsent # forbruker|nedbryter|rovdyr
Spiser andre # forbruker # produsent|abiotisk|alge
Bryter ned døde planter # nedbryter # produsent|rovdyr|bytte
Lys og vind er … # abiotiske # biotiske|levende|nedbrytere
Rovdyr er en … faktor # biotisk # abiotisk|kjemisk|konstant
Så mye går videre # ca. 10 % # ca. 50 %|ca. 90 %|alt
Så mange det er plass til # bæreevne # nisje|habitat|optimum
Rollen til en art # nisje # bestand|bæreevne|optimum
Der arten har det best # optimum # nisje|tålegrense|bestand
Alle av en art i et område # bestand # økosystem|nisje|art`
});

/* ============================== FOTOSYNTESE OG CELLEÅNDING ============================== */
const FOTO = "6 CO2 + 6 H2O -> C6H12O6 + 6 O2";
/* Tall i forsøk: bobler per minutt mot lysstyrke. Flater ut når noe annet begrenser. */
const bobleTab = r => { const topp = r.hel(20, 32), st = r.hel(5, 7), L = [0, 20, 40, 60, 80, 100].map((x, i) => [x, Math.min(topp, i * st + (i ? r.hel(0, 1) : 0))]); return { topp, L, flat: L.findIndex(p => p[1] === topp) }; };
const bobleQ = (r, n) => {
  const { topp, L, flat } = bobleTab(r); if (flat < 0 || flat > 4) return bobleQ(r, n); const f = F.tabell([["Lys (%)", ...L.map(p => String(p[0]))], ["Bobler per min", ...L.map(p => String(p[1]))]]), v = n < 3 ? r.hel(1, 2) : n === 3 ? r.hel(2, 3) : r.hel(3, 4), inn = "En vannplante slipper ut oksygenbobler når den driver fotosyntese. ";
  if (v === 1) { const i = r.hel(1, 3); return { type: "tall", sp: `${inn}Hvor mange flere bobler per minutt kom det ved **${L[i][0]} %** lys enn ved **0 %**?`, fig: f, svar: L[i][1] - L[0][1], losning: `${L[i][1]} − ${L[0][1]} = **${L[i][1] - L[0][1]}** flere bobler per minutt.`, hint: "Finn de to tallene i tabellen, og trekk fra." }; }
  if (v === 2) { const i = r.hel(1, 3), min = r.av([2, 3, 5, 10]); return { type: "tall", sp: `${inn}Hvor mange bobler kommer på **${min} minutter** ved **${L[i][0]} %** lys?`, fig: f, svar: L[i][1] * min, losning: `${L[i][1]} bobler per minutt · ${min} minutter = **${L[i][1] * min}**`, hint: "Tabellen viser bobler for ett minutt." }; }
  if (v === 4) { const i = r.hel(1, 4), c = r.hel(2, 5), min = n < 5 ? 1 : r.av([2, 5, 10]); return { type: "tall", sp: `${inn}Samtidig bruker planten selv oksygen til celleånding, like mye som **${c} bobler** per minutt. Hvor mye oksygen **lager** planten ${min > 1 ? `på **${min} minutter**` : "per minutt"} ved **${L[i][0]} %** lys? Svar i bobler.`, fig: f, svar: (L[i][1] + c) * min, losning: `Boblene vi ser, er bare det som er til overs: ${L[i][1]} per minutt. Planten har brukt ${c} til i sin egen celleånding, så den lager ${L[i][1]} + ${c} = ${L[i][1] + c} per minutt.${min > 1 ? `\n${L[i][1] + c} · ${min} = **${(L[i][1] + c) * min}**` : " Svaret er **" + (L[i][1] + c) + "**."}`, hint: "Boblene er det planten ikke brukte selv. Hva må legges til?" }; }
  return { type: "valg", sp: `${inn}Hva forklarer best at tallet står stille fra **${L[flat][0]} %** lys?`, fig: f, ...r.av([{ svar: "Noe annet enn lys begrenser nå", feil: ["Planten er blitt blind av lyset", "Planten har sluttet med fotosyntese", "Boblene veier for mye"] }, { svar: "Det er for lite karbondioksid eller varme til mer", feil: ["Planten er full av oksygen og stopper helt", "Lyset har brukt opp alt vannet i glasset rundt", "Planten går over til å lage karbondioksid av lyset"] }]), losning: `Ved ${L[flat][0]} % lys er farten ${topp} bobler, og mer lys hjelper ikke. Da er det en annen faktor det er for lite av, for eksempel karbondioksid eller varme.`, hint: "Tenk deg at du baker. Hjelper mer mel når det mangler egg?" };
};
/* Regnskap: stoffer inn og ut */
const regnFoto = (r, n) => { const k = r.hel(1, n < 4 ? 4 : 8), v = r.hel(1, 3); if (v === 1) return { type: "tall", sp: `Det går med **6** molekyler karbondioksid til ett molekyl druesukker. Hvor mange trengs til **${k}** ${k === 1 ? "molekyl" : "molekyler"} druesukker?`, fig: undefined, svar: 6 * k, losning: `6 · ${k} = **${6 * k}** CO₂-molekyler. Hvert druesukkermolekyl har 6 karbonatomer.`, hint: "Hvert druesukkermolekyl trenger seks." }; if (v === 2) return { type: "tall", sp: `En plante lager **${k}** ${k === 1 ? "molekyl" : "molekyler"} druesukker, C₆H₁₂O₆. Hvor mange **karbonatomer** er bundet?`, svar: 6 * k, losning: `Hvert molekyl har 6 karbonatomer: 6 · ${k} = **${6 * k}**`, hint: "Se på det lille tallet etter C." }; const g = 30 * k; return { type: "tall", sp: `Et tre lager **${g} g** druesukker. Hvert gram druesukker trenger omtrent **1,5 g** karbondioksid. Hvor mye karbondioksid tar treet opp?`, svar: runde(g * 1.5, 1), enhet: "g", losning: `${g} · 1,5 = **${tall(g * 1.5)} g**. Resten av massen i regnskapet er vann inn og oksygen ut.`, hint: "Gang antall gram druesukker med 1,5." }; };
Object.assign(FIG, {
  fotolig: () => kjem(FOTO), foto8: () => F.bilde("fotosyntese"), snitt8: () => F.bilde("bladsnitt"),
  dogn: () => F.tabell([["Klokka", "Fotosyntese", "Celleånding"], ["kl. 12", "20", "4"], ["kl. 20", "4", "4"], ["kl. 24", "0", "4"]]),
  bokser: () => F.tabell([["Tett boks", "CO₂ etter 1 time"], ["plante i lys", "synker"], ["mus i lys", "øker"], ["plante i mørket", "øker"], ["tom boks i lys", "uendret"]])
});
lag({
  id: "nf8-fotosyntese", kap: "Økosystemet", navn: "Fotosyntese og celleånding", ikon: "🍃", om: "Slik lagres solenergi i sukker, og slik får cellene den ut igjen.",
  forklar: () => [
    { t: "På 1600-tallet plantet Jan van Helmont et lite piletre i en krukke. Han veide jorda og vannet treet i fem år. Treet la på seg over 70 kilo, men jorda var bare blitt omtrent 60 gram lettere! Hvor kom treet fra? Han gjettet på vann. Det var bare halve sannheten." },
    { t: "Resten kom fra **lufta**. Planter tar inn karbondioksid gjennom bladene og vann gjennom røttene. Med energi fra lyset setter de atomene sammen til **druesukker**. Trykk på delene, og følg stoffene inn og ut.", f: F.bilde("fotosyntese", { utforsk: true }) },
    { t: "Reaksjonslikningen ser slik ut. Tell atomene på hver side: 6 C, 12 H og 18 O.\n\n" + "karbondioksid + vann + **lysenergi** → druesukker + oksygen", f: kjem(FOTO) },
    { t: "Bladet er bygd for jobben. Det er flatt, så det fanger mye lys, og tynt, så gassene har kort vei. Finn cellene med flest grønnkorn. Hvorfor ligger de øverst?", f: F.bilde("bladsnitt", { utforsk: true }) },
    { t: "Selve fotosyntesen skjer i **kloroplastene** (grønnkornene). Der sitter det grønne stoffet **klorofyll**, som fanger lyset. Det bruker mest rødt og blått lys og sender en del av det grønne tilbake. Derfor ser bladet grønt ut!" },
    { t: "Nå må energien ut igjen. I **mitokondriene** blir sukkeret brutt ned med oksygen, og cellen får energi den kan bruke. Det heter **celleånding**. Sett likningen ved siden av den forrige. Hva ser du? Stoffene er de samme, men de går motsatt vei!", f: kjem("C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O") },
    { t: "En av de vanligste misforståelsene i naturfag: «Dyr puster, planter driver fotosyntese.» Nei! **Planter har celleånding hele døgnet**, akkurat som oss. Om dagen går fotosyntesen fortere, så planten tar inn mer karbondioksid enn den gir fra seg. Om natta er det bare celleåndingen igjen.", f: FIG.dogn() },
    { t: "Hva bruker planten sukkeret til? Noe går til celleåndingen. Resten blir til **cellulose** i stilk og stamme, eller lagres som **stivelse** i poteter og korn. Når du spiser en potet, får du solenergi som ble fanget i fjor sommer.\n\n**Husk:** Fotosyntese lagrer energi i sukker. Celleånding frigjør den. Planter gjør begge deler." }
  ],
  V: { Q: 3.2, I: 2.4, S: 1.5 }, X: [[2, 1, 5, bobleQ], [1, 2, 5, regnFoto], [.8, 3, 5, (r, n) => r.sjanse(.5) ? { type: "balanser", sp: "Balanser reaksjonslikningen for **fotosyntesen**.", venstre: ["CO2", "H2O"], hoyre: ["C6H12O6", "O2"], svar: [6, 6, 1, 6], tell: true, losning: "Begynn med karbon: 6 CO₂. Så hydrogen: 6 H₂O gir 12 H. Til slutt oksygen: 18 på venstre side, 6 i sukkeret, så 12 igjen, altså 6 O₂.", hint: "Druesukker har 6 C og 12 H. Start med dem, og ta oksygen til slutt." } : { type: "balanser", sp: "Balanser reaksjonslikningen for **celleåndingen**.", venstre: ["C6H12O6", "O2"], hoyre: ["CO2", "H2O"], svar: [1, 6, 6, 6], tell: true, losning: "6 C gir 6 CO₂, og 12 H gir 6 H₂O. Da er det 18 O på høyre side. Sukkeret har 6, så det trengs 12 til: 6 O₂.", hint: "Ta karbon og hydrogen først." }]],
  S: [{ n: [1, 5], sp: "Hører dette til fotosyntesen eller celleåndingen?", k: ["Fotosyntese", "Celleånding"], hint: "Fotosyntesen lager sukker. Celleåndingen bryter det ned.", t: `0 # tar opp karbondioksid
0 # gir fra seg oksygen
0 # trenger lys
0 # skjer i kloroplastene
0 # lager sukker
0 # lagrer energi
1 # bruker oksygen
1 # gir fra seg karbondioksid
1 # skjer i mitokondriene
1 # skjer både dag og natt
1 # frigjør energi
1 # skjer hos både dyr, planter og sopp # Alle som har mitokondrier, bruker celleånding.` }],
  B: `1 # fotosyntese # planten lager sukker av karbondioksid og vann med lysenergi
1 # celleånding # cellen frigjør energi fra sukker med oksygen
1 # klorofyll # det grønne stoffet som fanger lyset
2 # spalteåpning # liten åpning der gasser går inn og ut av bladet
2 # druesukker # sukkeret plantene lager, C₆H₁₂O₆
3 # stivelse # mange sukkermolekyler på rad, som planten lagrer
3 # cellulose # stoffet i celleveggen og treverket
4 # begrensende faktor # det det er for lite av, og som setter farten
4 # ATP # små energipakker cellen bruker til alt arbeid`,
  K: `2 # Følg karbonet fra lufta til muskelen din. # Karbondioksid går inn i bladet|Planten lager sukker|Sukkeret blir lagret som stivelse i en potet|Du spiser poteten|Mitokondriene i muskelen bryter ned sukkeret # Til slutt puster du karbonet ut igjen som karbondioksid.
3 # Hva skjer i bladet når sola står opp? # Lyset treffer bladet|Klorofyllet fanger lyset|Lukkecellene åpner spalteåpningene|Mer karbondioksid går inn|Planten lager mer sukker enn den bruker # Vanndamp går ut samtidig, så planten må også ha nok vann.
1 # Følg vannet gjennom planten. # jorda|roten|stengelen|bladnerven|kloroplasten # I kloroplasten blir vannet brukt i fotosyntesen.`,
  Y: `1 # Planter tar inn [karbondioksid|oksygen] og gir fra seg [oksygen|karbondioksid] når de driver fotosyntese. # Vann er det andre stoffet de trenger.
2 # Fotosyntesen skjer i [kloroplastene|mitokondriene|cellekjernen], og celleåndingen skjer i [mitokondriene|kloroplastene|celleveggen]. # Planteceller har begge.
3 # Om natta har planten [bare celleånding|bare fotosyntese|ingen av delene]. Da tar den inn [oksygen|karbondioksid]. # Uten lys stopper fotosyntesen.
4 # I en tett boks med en plante i sterkt lys vil mengden karbondioksid [synke|øke], fordi [fotosyntesen|celleåndingen] går raskest. # Om natta blir det motsatt.
5 # Energien i sukkeret kom opprinnelig fra [lyset|vannet|jorda]. I celleåndingen blir noe til arbeid og resten til [varme|oksygen|klorofyll]. # Derfor blir du varm når du trener.`,
  P: `1 # Planter har celleånding hele døgnet. # Planter har celleånding bare om natta.
1 # Det meste av massen i et tre kommer fra luft og vann. # Det meste av massen i et tre kommer fra jorda.
2 # Dyr og planter trenger oksygen. # Planter trenger ikke oksygen, for de lager det.
2 # Sukkeret er maten til planten. # Gjødsel er maten til planten.
3 # Celleånding skjer inne i cellene. # Celleånding er det samme som å trekke pusten.
3 # Lyset gir energien i fotosyntesen. # Lyset blir gjort om til sukkeratomer.
4 # Energi blir ikke laget i cellene, den blir frigjort fra sukker. # Mitokondriene lager ny energi av ingenting.
5 # Alger i havet lager omtrent halvparten av oksygenet i verden. # Nesten alt oksygenet kommer fra regnskogen.`,
  I: [{ b: "fotosyntese", n: [1, 3], d: `1 # sol # sollyset # gir energien til fotosyntesen
1 # co2 # karbondioksidet # går inn gjennom små åpninger i bladet
1 # vann # vannet # kommer opp fra røttene
1 # oksygen # oksygenet # slipper ut av bladet
2 # sukker # sukkeret # er energien planten lagrer` }, { b: "bladsnitt", n: [2, 5], ei: { spalte: "lukkecelle" }, d: `2 # palisade # palisadecellene # har flest grønnkorn og fanger mest lys
2 # spalte # spalteåpningen # slipper gassene inn og ut
2 # overhud # overhuden # beskytter og slipper lyset gjennom
3 # kutikula # vokslaget # hindrer at bladet tørker ut
3 # svampvev # svampvevet # har luftrom der gassene kan bevege seg
3 # ledning # ledningsstrengen # frakter vann inn og sukker ut
4 # lukkecelle # lukkecellen # åpner og lukker åpningen under bladet` }],
  Q: `1 # Hvilke to stoffer trenger planten til fotosyntesen? # karbondioksid|vann # oksygen|sukker|nitrogen # Karbondioksid kommer fra lufta og vann fra jorda. # Hva kommer inn gjennom bladet, og hva gjennom roten?
1 # Hvilken gass gir planten fra seg i sollys? # oksygen # karbondioksid|nitrogen|hydrogen # Oksygenet kommer fra vannmolekylene som blir delt. # Hvilken gass trenger vi når vi puster?
2 # Hvorfor er blader ofte flate og tynne? # De fanger mye lys, og gassene har kort vei # Da veier de mindre enn røttene|Da tåler de mer regn og snø|Da får dyrene lettere tak i dem # Stor flate gir mye lys, og tynne blader gir kort vei for karbondioksidet. # Hva skal bladet få tak i?
2 # Hvorfor ser blader grønne ut? # Klorofyllet sender tilbake en del av det grønne lyset # Klorofyllet lager grønt lys|Vannet i bladet er grønt|Bladet bruker bare grønt lys # Rødt og blått lys blir brukt mest. # Hva må komme fra bladet til øyet?
2 # Hvilken gass øker i boksen med **planten i mørket**, og hvorfor? # karbondioksid, fra celleåndingen # oksygen, fra fotosyntesen|karbondioksid, fra fotosyntesen|ingen gass, planten sover # Uten lys er det bare celleåndingen som går. # Hva gjør planten når det ikke er lys? # bokser
3 # Hvorfor er en tom boks med i forsøket? # For å se at det er planten og musa som gir endringen # For å spare plass i drivhuset|For å måle hvor mye boksen veier|For at musa skal få frisk luft # Den tomme boksen er en kontroll. Der skjer det ingenting. # Hva ville du trodd hvis den også endret seg? # bokser
3 # Ved kl. 20 er tallene for fotosyntese og celleånding like. Hva betyr det for planten? # Den verken får eller mister sukker akkurat da # Den er død|Den har dobbelt så mye sukker|Den har sluttet å puste # Den lager like mye sukker som den bruker. # Sammenlign det som blir laget, og det som blir brukt. # dogn
3 # Hvor mange flere enheter karbondioksid tar planten opp enn den gir fra seg klokka 12? # 16 # 20~Husk å trekke fra celleåndingen.|24|4 # 20 − 4 = 16. Dette er overskuddet planten kan vokse på. # Trekk det ene tallet fra det andre. # dogn
3 # Hva er forskjellen på å puste og celleånding? # Pusting flytter gasser, celleånding skjer i cellene # Det er to ord for det samme|Pusting skjer bare hos planter|Celleånding skjer bare i lungene # Pustingen sørger for oksygen til cellene og tar bort karbondioksid. # Hvor i kroppen skjer hver av dem?
4 # En gartner setter opp mengden karbondioksid i et varmt og lyst drivhus. Tomatene vokser bedre. Hva viser det? # Karbondioksid var den begrensende faktoren # Tomater puster bare karbondioksid|Lyset var for sterkt|Vann er ikke viktig for tomater # Når det er nok lys og varme, er det karbondioksidet som setter grensen. # Hva ble endret, og hva var det nok av fra før?
4 # Hvorfor lukker planter spalteåpningene når det er veldig tørt, selv om fotosyntesen da går saktere? # De sparer vann # De sparer lys|De vil ha mer karbondioksid|De vil holde seg varme # Vanndamp går ut av de samme åpningene. Planten må velge mellom vann og karbondioksid. # Hva mister planten gjennom åpningene?
4 # Du pakker inn halve bladet i folie og lar planten stå i sola et par dager. Bare den ene halvdelen har stivelse. Hva viser det? # Det må lys til for å lage stivelse # Folie er giftig for blader|Stivelse kommer fra jorda|Bladet trenger ikke lys # Folien stengte lyset ute, og da ble det ikke laget sukker der. # Hva var forskjellen på de to halvdelene?
5 # Et lukket glass med plante, jord og litt vann kan leve i mange år. Hva gjør det mulig? # Planten og bakteriene bruker det den andre gir fra seg # Planten slutter å vokse og trenger ingenting|Glasset lager nytt karbondioksid av seg selv|Planten får luft gjennom glasset # Oksygen, karbondioksid og vann går i ring. Bare lysenergien må komme utenfra. # Hva må komme inn i glasset, og hva går i ring?
5 # Hvorfor blir en tett kornsilo ofte varm hvis kornet er fuktig? # Kornet og soppen i den har celleånding # Kornet driver fotosyntese i mørket|Stråene gnir mot hverandre hele tiden|Kornet frigjør lys # Celleånding gir varme. Fukt gjør at det går raskere. # Hvilken prosess gir varme og trenger ikke lys?
5 # Hvilken påstand om energi i de to reaksjonene er riktig? # Lysenergi blir kjemisk energi, som så blir arbeid og varme # Kjemisk energi blir til lysenergi i bladet|Energien blir borte når sukkeret brytes ned|Celleånding tar energi fra oksygenet i lufta til å lage lys # Energien skifter form hele veien og ender som varme. # Hvilken form for energi kommer inn i bladet?`,
  rask: `Gass inn i bladet i lys # karbondioksid # oksygen|nitrogen|hydrogen
Gass ut av bladet i lys # oksygen # karbondioksid|nitrogen|helium
Her skjer fotosyntesen # kloroplast # mitokondrie|kjerne|vakuole
Her skjer celleåndingen # mitokondrie # kloroplast|cellevegg|vakuole
Grønt stoff # klorofyll # stivelse|cellulose|glukose
Mer av i lufta du puster ut enn inn # karbondioksid # oksygen|nitrogen|argon
Lagret sukker i poteter # stivelse # klorofyll|kitin|protein
Åpning i bladet # spalteåpning # bladnerve|palisade|vakuole
Celleånding skjer … # hele døgnet # bare om natta|bare i lys|bare hos dyr
Energikilden # lys # jord|vann|gjødsel`
});

/* ============================== KARBONKRETSLØPET ============================== */
/* CO₂ i lufta på Mauna Loa (Hawaii), årsgjennomsnitt i ppm. Kilde: NOAA */
const CO2AAR = [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 427]];
const co2fig = () => F.utvikling(CO2AAR, { enhet: "ppm", navn: "CO₂ i lufta (Mauna Loa, NOAA)" });
const co2Q = (r, n) => {
  const i = r.hel(0, 4), j = r.hel(i + 1, 6), [a, x] = CO2AAR[i], [b, y] = CO2AAR[j], v = n < 3 ? r.hel(1, 2) : r.hel(2, 4);
  const tab = F.tabell([["År", "CO₂ (ppm)"], ...CO2AAR.map(p => p.map(String))]);
  if (v === 1) return { type: "tall", sp: `Hvor mange **ppm** økte mengden karbondioksid fra **${a}** til **${b}**?`, fig: tab, svar: y - x, enhet: "ppm", losning: `${y} − ${x} = **${y - x} ppm**`, hint: "Finn de to årene i tabellen og trekk fra." };
  if (v === 2) { const [c, z] = CO2AAR[r.hel(0, 6)]; return { type: "valg", sp: `Hva var mengden karbondioksid i lufta i **${c}**, omtrent?`, fig: co2fig(), svar: `${z} ppm`, feil: r.trekk(CO2AAR.filter(p => p[0] !== c && Math.abs(p[1] - z) > 34).map(p => `${p[1]} ppm`), 3), losning: `Kurven viser omtrent **${z} ppm** i ${c}. Ppm betyr milliondeler: ${z} av en million molekyler er CO₂.`, hint: "Gå rett opp fra året til kurven, og så rett bort til tallene på siden." }; }
  if (v === 3) return { type: "tall", sp: `Hvor mye økte CO₂ i **gjennomsnitt per år** fra **${a}** til **${b}**? Rund av til én desimal.`, fig: tab, svar: runde((y - x) / (b - a), 1), tol: .051, enhet: "ppm per år", losning: `Økningen er ${y} − ${x} = ${y - x} ppm på ${b - a} år.\n${y - x} : ${b - a} ≈ **${tall(runde((y - x) / (b - a), 1))} ppm per år**`, hint: "Finn hele økningen først. Del så på antall år." };
  const [c, z] = r.av(CO2AAR.slice(3)), p = Math.round((z - 280) / 280 * 100); return { type: "tall", sp: `Før industrien startet, var det omtrent **280 ppm** CO₂ i lufta. I ${c} var det **${z} ppm**. Hvor mange **prosent** høyere er det? Rund av til hele prosent.`, svar: p, tol: .6, enhet: "%", losning: `Økningen er ${z} − 280 = ${z - 280} ppm.\n${z - 280} : 280 ≈ ${tall(runde((z - 280) / 280, 3))} = **${p} %**`, hint: "Del økningen på det det var fra starten av, altså 280." };
};
/* Regnskap for ett år: hvor blir utslippene av? Tall fra Global Carbon Project, 2025, avrundet */
const lagerQ = (r, n) => { const u = r.av([40, 50, 60, 80, 100, 200]), v = r.hel(1, 3), hav = u / 4; if (v === 1) return { type: "tall", sp: `Omtrent **halvparten** av det vi slipper ut, blir igjen i lufta. Resten deler havet og landjorda omtrent likt. Et land slipper ut **${u} millioner tonn** CO₂. Hvor mye tar **havet** opp?`, svar: hav, enhet: "millioner tonn", losning: `Halvparten av ${u} er ${u / 2}. Havet tar halvparten av det igjen: ${u / 2} : 2 = **${tall(hav)} millioner tonn**.`, hint: "Del på to, to ganger." }; if (v === 2) { const inn = r.hel(20, 60) * 10, ut = inn - r.hel(2, 18) * 10; return { type: "valg", sp: `En skog tar opp **${inn} tonn** CO₂ på et år i fotosyntesen. Celleånding, nedbryting og hogst gir fra seg **${ut} tonn**. Hva er skogen dette året?`, svar: `et karbonlager som vokser med ${inn - ut} tonn CO₂`, feil: [`en kilde som slipper ut ${inn - ut} tonn CO₂`, `et karbonlager som vokser med ${inn + ut} tonn CO₂`, `en kilde som slipper ut ${ut} tonn CO₂ i alt`], losning: `${inn} − ${ut} = ${inn - ut} tonn mer inn enn ut. Skogen binder altså karbon, og lageret vokser.`, hint: "Går det mest inn i eller ut av skogen?" }; } const k = r.hel(2, 20); return { type: "tall", sp: `**12 g** karbon blir til **44 g** karbondioksid når det brenner. Hvor mye karbondioksid blir det av **${12 * k} g** karbon?`, svar: 44 * k, enhet: "g", losning: `${12 * k} g er ${k} ganger så mye som 12 g. ${k} · 44 g = **${44 * k} g**. Massen øker fordi oksygen fra lufta blir med.`, hint: "Hvor mange ganger går 12 opp i tallet?" }; };
Object.assign(FIG, {
  co2graf: co2fig, kretsC: () => F.bilde("karbonkretslop"),
  bilC: () => F.tabell([["Utslipp av CO₂ i 2025 (anslag)", "Milliarder tonn"], ["kull, olje, gass og sement", "38"], ["hogst og endret bruk av land", "4"], ["i alt", "42"]]),
  lagre: () => F.tabell([["Lager", "Karbon (milliarder tonn, omtrent)"], ["lufta", "900"], ["planter på land", "450"], ["jord", "1700"], ["havet", "38 000"]])
});
lag({
  id: "nf8-karbon", kap: "Økosystemet", navn: "Karbonkretsløpet", ikon: "♻️", om: "Følg karbonatomene gjennom luft, liv, hav og stein.",
  forklar: () => [
    { t: "Et karbonatom i tommelen din kan ha vært i pusten til en dinosaur. Atomer slites ikke ut. De bytter bare plass, om og om igjen. Reisen karbonet tar mellom luft, liv, jord, hav og berggrunn, heter **karbonkretsløpet**." },
    { t: "Trykk på pilene og finn ut hva som får karbonet til å flytte seg. Hvilke piler går **opp** i lufta, og hvilke går **ned**?", f: F.bilde("karbonkretslop", { utforsk: true }) },
    { t: "Det går på to måter:\n\n**Den raske delen** tar dager til hundreår: fotosyntese ↔ celleånding, nedbryting og brann. Opp og ned er omtrent like mye.\n\n**Den langsomme delen** tar millioner av år: Døde alger og planter blir begravd og presses til kull, olje og gass, eller havner i kalkstein." },
    { t: "Slik ble olje til. Trykk på trinnene. Legg merke til hvor lang tid det tar!", f: F.bilde("olje", { utforsk: true }) },
    { t: "Karbonet er fordelt på noen store **lagre**. Havet er størst av disse. Berggrunnen har enda mye mer, men den er nesten avsondret fra resten.", f: FIG.lagre() },
    { t: "Når vi brenner kull, olje og gass, flytter vi karbon fra det langsomme lageret til lufta på noen få år. Hav og planter rekker ikke å ta opp alt. Derfor stiger mengden CO₂. Målingene startet på Hawaii i 1958. **Ppm** betyr milliondeler.", f: co2fig() },
    { t: "Hvorfor bryr vi oss om en gass det er så lite av? CO₂ slipper sollyset inn, men fanger opp noe av varmestrålingen fra bakken. Mer CO₂ gir en varmere klode. Dette er godt målt og forklart. **Hva** vi bør gjøre med det, er derimot et politisk spørsmål der folk mener ulikt.\n\nNoen tror at CO₂ er noe unaturlig. Det er feil. Uten CO₂ ville det ikke vært planter, og jorda ville vært iskald. Det er *endringen* som skaper problemer." },
    { t: "Forbrenning av **ved** slipper også ut CO₂. Forskjellen er at treet nylig tok karbonet fra lufta. Vokser det opp et nytt tre, tas det opp igjen på noen tiår. Med olje tar det millioner av år.\n\n**Husk:** Fotosyntese tar karbon ut av lufta. Celleånding, nedbryting og forbrenning sender det tilbake." }
  ],
  V: { Q: 3.2, I: 2.4, S: 1.6 }, X: [[2, 1, 5, co2Q], [1.3, 2, 5, lagerQ]],
  S: [{ n: [1, 5], sp: "Tar dette karbon **ut av** lufta, eller sender det karbon **til** lufta?", k: ["Ut av lufta", "Til lufta"], hint: "Tenk på om det blir mer eller mindre karbondioksid i lufta.", t: `0 # skogen vokser
0 # alger driver fotosyntese
0 # karbondioksid løser seg i havet
0 # en åker med korn vokser om sommeren
0 # blåbærlyngen får nye blader
0 # torvmose vokser i en våt myr # Der blir mye av karbonet liggende i tusenvis av år.
1 # du puster ut
1 # en bil kjører på bensin
1 # sopp bryter ned en stubbe
1 # en skogbrann
1 # bakterier spiser døde alger
1 # et fly tar av
1 # en vulkan har utbrudd # Vulkaner slipper ut CO₂, men mye mindre enn vi gjør.
1 # en myr blir drenert og tørker ut # Da får bakteriene oksygen og bryter ned gammel torv.` }],
  B: `1 # karbonkretsløpet # karbonatomenes reise mellom luft, liv, jord, hav og stein
1 # fotosyntese # tar karbon ut av lufta og lager sukker
1 # forbrenning # et stoff reagerer med oksygen og gir karbondioksid
2 # fossilt brensel # kull, olje og gass fra planter og alger som levde for lenge siden
2 # nedbryting # sopp og bakterier bruker det døde som mat
3 # karbonlager # et sted der mye karbon er bundet
3 # ppm # antall deler av en million
3 # drivhusgass # fanger opp varmestråling fra bakken
4 # permafrost # jord som er frossen hele året og har mye gammelt karbon
4 # havforsuring # havet blir litt surere når karbondioksid løser seg i det`,
  K: `1 # Følg et karbonatom. # Det er i karbondioksid i lufta|Et bjørkeblad tar det opp|En larve spiser bladet|En kjøttmeis spiser larven|Kjøttmeisen puster det ut # Så er atomet tilbake der det startet.
2 # Slik blir olje til. # Alger dør og synker til bunnen|Leire og sand legger seg over|Trykk og varme gjør restene til olje|Oljen siver oppover i porøs stein|En tett bergart stopper den # Dette tar mange millioner år.
3 # Sorter etter hvor lenge karbonet er bundet, kortest først. # i et blad som faller til høsten|i en bjørk som blir 100 år|i en myr fra steinalderen|i olje fra juratiden # Jo lenger karbonet er bundet, jo lenger er det ute av lufta.
4 # Sorter lagrene fra **minst** til **størst**. # planter på land|lufta|jord|havet # Omtrent 450, 900, 1700 og 38 000 milliarder tonn.`,
  Y: `1 # Planter tar opp karbon fra [karbondioksidet i lufta|vannet i jorda|gjødselen]. Når de blir brutt ned, går karbonet [tilbake til lufta|ut i verdensrommet]. # Karbonet går i ring.
2 # Kull, olje og gass er rester av [planter og alger|dinosaurer|vulkaner] som levde for [millioner av år|noen hundre år] siden. # Mest alger i oljen, og sumpskog i kullet.
3 # Mengden CO₂ stiger når det går [mer ut i lufta enn inn i lagrene|like mye begge veier]. Omtrent [halvparten|en tidel|alt] av utslippene våre blir igjen i lufta. # Resten tar hav og land opp.
4 # Når CO₂ løser seg i havet, blir havet litt [surere|saltere|kaldere]. Det gjør det vanskeligere for dyr med [kalkskall|pels|gjeller]. # Skjell, koraller og små plankton bygger skall av kalk.`,
  P: `1 # Karbon finnes i alt levende. # Karbon finnes bare i kull og olje.
1 # Karbonatomene blir brukt om igjen. # Karbonatomer blir borte når noe brenner.
2 # Olje er for det meste laget av alger og plankton. # Olje er for det meste laget av dinosaurer.
2 # Karbondioksid er en naturlig del av lufta. # Karbondioksid er et stoff bare mennesker lager.
3 # Havet har mye mer karbon enn lufta. # Det meste av karbonet på jorda er i lufta.
3 # Å brenne ved slipper også ut karbondioksid. # Ved gir ikke karbondioksid, for den er naturlig.
4 # CO₂-nivået går litt opp og ned hvert år fordi plantene vokser om sommeren. # CO₂-nivået er likt hele året.
5 # Hullet i ozonlaget og den økte drivhuseffekten er to ulike saker. # CO₂ varmer jorda ved å lage hull i ozonlaget.`,
  I: [{ b: "karbonkretslop", n: [1, 5], d: `1 # foto # fotosyntesen # tar karbon ut av lufta og lager sukker
1 # brenn # forbrenningen # gjør karbonet i kull, olje og ved til karbondioksid
2 # ande # celleåndingen # gir energi til levende ting og slipper ut karbondioksid
2 # hav # utvekslingen med havet # går begge veier mellom vann og luft
2 # ned # nedbrytingen # er arbeidet til sopp og bakterier
3 # lag # det som blir til kull, olje og gass # tar mange millioner år
3 # opp # olje og kull som hentes opp # flytter karbon fra det langsomme lageret
1 # luft # karbondioksidet i lufta # er omtrent 0,04 prosent av lufta` }],
  Q: `1 # Hvilken prosess tar karbon **ut av** lufta? # fotosyntese # celleånding|forbrenning|nedbryting # De tre andre slipper karbondioksid ut i lufta. # Hvem bruker karbondioksid?
1 # Hvor kommer karbonet i maten din fra til å begynne med? # karbondioksid i lufta # jorda|sola|vannet # Plantene hentet det i fotosyntesen. Dyr får det ved å spise planter eller andre dyr. # Følg maten bakover til en plante.
2 # Hvorfor kalles kull, olje og gass **fossile**? # De er rester av liv fra gammel tid # De finnes bare der det er dinosaurfossiler|De er laget av vanlig stein|De er veldig harde # Fossil betyr noe som er gravd fram og stammer fra liv for lenge siden. # Hva betyr ordet fossil?
2 # Hva skjer med karbonet når en sopp spiser en død stubbe? # Noe blir til karbondioksid, og noe blir en del av soppen # Alt blir liggende i jorda for alltid|Det blir borte|Det blir til oksygen # Soppen bruker sukkeret i treverket både til energi og til å bygge seg selv. # Hva gjør du selv med maten du spiser?
3 # Hvilket lager i tabellen er omtrent 40 ganger så stort som lufta? # havet # planter på land|jord|ingen av dem # 38 000 : 900 ≈ 42. # Del tallene på 900. # lagre
3 # Hvor stor del av utslippene i 2025 kom fra kull, olje, gass og sement? # omtrent 90 % # omtrent 38 %~38 er milliarder tonn, ikke prosent.|omtrent 50 %|omtrent 10 % # 38 : 42 ≈ 0,90. Tallene er anslag fra Global Carbon Project. # Del delen på det hele. # bilC
3 # Hvorfor er det forskjell på å brenne ved og å brenne olje i karbonkretsløpet? # Karbonet i ved var i lufta for kort tid siden # Ved slipper ikke ut karbondioksid~Det gjør den.|Olje har ikke karbon i seg|Ved har aldri vært i lufta # Oljen har karbon som har vært ute av kretsløpet i millioner av år. # Når ble karbonet tatt ut av lufta?
3 # Målingene viser at CO₂ går litt **ned** hver sommer på den nordlige halvkula. Hvorfor? # Plantene vokser og tar opp mye # Folk puster mindre om sommeren|Varmen brenner opp gassen|Havet koker bort # Om høsten blir bladene brutt ned, og nivået stiger igjen. # Hva gjør plantene om sommeren?
4 # Se på kurven. Hva er den beste beskrivelsen? # Den stiger, og den stiger raskere enn før # Den stiger like mye hvert år|Den gikk ned etter 1990|Den svinger tilfeldig opp og ned # Fra 1960 til 1970 var økningen 9 ppm. Fra 2010 til 2020 var den 24 ppm. # Sammenlign økningen på ti år i starten og på slutten. # co2graf
4 # En kommune vil plante trær for å binde karbon. Hva må til for at karbonet skal **holde seg** bundet lenge? # Skogen må få stå, eller treet må brukes i noe varig # Trærne må hogges og brennes hvert år|Bladene må plukkes av|Trærne må stå helt uten vann # Når treet råtner eller brenner, går karbonet tilbake til lufta. # Hva skjer med karbonet når treet dør?
4 # Hvorfor er det viktig for klimaet hva som skjer med permafrosten? # Når den tiner, kan bakterier bryte ned mye gammelt karbon # Den lager kulde av karbondioksid|Den er laget av ren karbondioksid|Planter kan ikke vokse der etterpå # Da slipper det ut karbondioksid og metan, som gir mer varme og mer tining. # Hva ligger frosset i jorda, og hvem spiser det når det tiner?
5 # Forskere finner ut at karbonet som øker i lufta, er svært gammelt. Hva støtter det? # Økningen kommer fra fossilt brensel # Økningen kommer fra menneskers pust|Økningen kommer fra vedfyring|Målingene er feil # Karbon fra planter som levde nylig, har en radioaktiv type (karbon-14) som er borte i olje og kull. # Hva er forskjellen på karbon i en vedkubbe og i olje?
5 # Når havet blir varmere, kan det holde på mindre karbondioksid. Hva fører det til? # Mer karbondioksid blir i lufta, og det kan bli enda varmere # Havet tar opp all karbondioksiden|Temperaturen går ned igjen av seg selv|Det har ingenting å si for lufta # Dette er en selvforsterkende virkning: Resultatet gjør årsaken sterkere. Brus mister også gassen raskere når den er varm. # Hva skjer med gassen i en varm brus?
5 # «Vi puster ut CO₂, så pusten vår er en like stor grunn til økningen som bilene.» Hva er feil her? # Karbonet i pusten kom nylig fra lufta gjennom maten # Vi puster ikke ut CO₂|Biler slipper ikke ut CO₂|Pusten går rett ut i verdensrommet # Pusten er en del av den raske runden. Bilene tilfører karbon fra det langsomme lageret. # Hvor kom karbonet i pusten fra?`,
  rask: `Tar karbon ut av lufta # fotosyntese # forbrenning|celleånding|nedbryting
Størst karbonlager # havet # lufta|plantene|jorda
Olje er laget av # alger # dinosaurer|vulkaner|salt
CO₂ av all luft # 0,04 % # 4 %|21 %|78 %
Ppm betyr # milliondeler # prosent|tusendeler|per minutt
Bryter ned døde planter # sopp # alger|gress|ørret
Havet blir … av CO₂ # surere # saltere|kaldere|lettere
Fossilt brensel # kull # ved|halm|papir
CO₂ i 2025, omtrent # 427 ppm # 280 ppm|317 ppm|900 ppm
CO₂ før industrien # 280 ppm # 427 ppm|100 ppm|600 ppm`
});

/* ============================== SAMISK KUNNSKAP OM NATUREN ============================== */
/* De åtte årstidene i samisk tradisjon (nordsamisk # norsk # omtrent når # hva reinen og folk gjør) */
const AR8 = R(`dálvi # vinter # desember til februar # Reinen graver fram lav under snøen
giđđadálvi # vårvinter # mars og april # Skaren bærer, og flokken flytter mot kalvingslandet
giđđa # vår # april og mai # Kalvene blir født, og flokken må ha ro
giđđageassi # vårsommer # juni # Det blir grønt, og reinen spiser seg opp etter vinteren
geassi # sommer # juli # Kalvene får merke i øret
čakčageassi # høstsommer # august # Reinen spiser urter, løv og sopp og legger på seg
čakča # høst # september og oktober # Reinen parer seg
čakčadálvi # høstvinter # november # Flokken samles og flytter mot vinterbeitet`).map(([s, no, naar, hva], i) => ({ s, no, naar, hva, i }));
const arQ = (r, n) => {
  const x = r.av(AR8), a = r.trekk(AR8.filter(y => y !== x), 3), v = r.hel(1, n < 3 ? 3 : 4);
  if (v === 1) return { type: "valg", sp: `Hva heter **${x.no}** på nordsamisk?`, svar: x.s, feil: a.map(y => y.s), losning: `${stor1(x.no)} heter **${x.s}**. Giđđa er vår, geassi er sommer, čakča er høst og dálvi er vinter. De fire andre er satt sammen av to av dem.`, hint: "De fire årstidene imellom er satt sammen av to av de andre ordene, akkurat som på norsk." };
  if (v === 2) return { type: "valg", sp: `Hva er typisk for reindriften i **${x.s}** (${x.no})?`, svar: x.hva, feil: r.trekk(AR8.filter(y => ![0, 1, 7].includes((y.i - x.i + 8) % 8)), 3).map(y => y.hva), losning: `**${stor1(x.s)}**, ${x.naar}: ${pkt(x.hva)} Tidene varierer med hvor i landet det er, og med været.`, hint: "Hva trenger reinen på denne tiden av året?" };
  if (v === 3) { const st = r.hel(0, 7), l = [0, 1, 2, 3].map(i => AR8[(st + i) % 8]); return { type: "rekke", sp: `Sett årstidene i rekkefølge. Start med **${l[0].no}**.`, svar: l.map(y => y.no), losning: l.map(y => `${stor1(y.no)} (${y.s}): ${y.naar}`).join("\n"), hint: "De åtte årstidene er de fire vanlige med én mellom hver." }; }
  const l = r.trekk(AR8, 4); return { type: "par", sp: "Hva skjer i hvilken årstid?", par: l.map(y => [stor1(y.no), y.hva]), losning: l.map(y => `**${stor1(y.no)} (${y.s}):** ${pkt(y.hva)}`).join("\n") };
};
const SNO = R(`guohtun # hvor lett reinen kommer til beitet under snøen
čearga # snø som vinden har pakket hard
cuoŋu # hard skare om våren som bærer folk og dyr
seaŋáš # løs, kornete snø nederst mot bakken
muohta # snø`).map(([s, f]) => ({ s, f }));
const snoQ = (r, n) => { const x = r.av(SNO), a = r.trekk(SNO.filter(y => y !== x), 3); if (r.sjanse(.35)) { const l = r.trekk(SNO, 4); return { type: "par", sp: "Hva betyr de nordsamiske ordene?", par: l.map(y => [y.s, y.f]), losning: l.map(y => `**${y.s}:** ${pkt(y.f)}`).join("\n") }; } return r.sjanse(.5) ? { type: "valg", sp: `Hva betyr det nordsamiske ordet **${x.s}**?`, svar: x.f, feil: a.map(y => y.f), losning: `**${x.s}** betyr: ${pkt(x.f)}${x.s === "muohta" ? " Det er det vanlige ordet. De andre forteller mer om snøen." : " Ett kort ord sier det vi må bruke mange ord på norsk til å forklare."}`, hint: x.s === "muohta" ? "Dette er det vanligste av ordene." : "Muohta er det vanlige ordet for snø. De andre forteller noe mer." } : { type: "valg", sp: `Hvilket nordsamisk ord betyr «${x.f}»?`, svar: x.s, feil: a.map(y => y.s), losning: `**${x.s}** betyr: ${pkt(x.f)}`, hint: "Se på tabellen i forklaringen. Der står ordene med betydning." }; };
/* Bæreevne på beite med enkle tall */
const beiteQ = (r, n) => { const v = r.hel(1, 3); if (v === 1) { const d = r.av([2, 2.5, 3]), f = r.hel(2, 9) * 100, dag = r.av([10, 20, 30]); return { type: "tall", sp: `Regn med at en rein spiser omtrent **${tall(d)} kg** tørr lav om dagen om vinteren. Hvor mange **tonn** trenger en flokk på **${f} rein** i **${dag} dager**?`, svar: runde(d * f * dag / 1000, 1), enhet: "tonn", losning: `${tall(d)} · ${f} · ${dag} = ${tall(d * f * dag)} kg = **${tall(d * f * dag / 1000)} tonn**`, hint: "Regn ut for én dag først. 1000 kg er 1 tonn." }; } if (v === 2) { const a = r.av([20, 25]), dekke = r.hel(2, 4) * 10; return { type: "tall", sp: `Lav vokser sakte. Et hardt nedslitt lavbeite kan trenge **${a} år** på å ta seg opp igjen. Hvor mange år har det igjen hvis **${dekke} %** av tiden er gått?`, svar: runde(a * (100 - dekke) / 100, 1), enhet: "år", losning: `${100 - dekke} % av ${a} år er ${tall((100 - dekke) / 100)} · ${a} = **${tall(runde(a * (100 - dekke) / 100, 1))} år**. Derfor er det viktig å flytte flokken før beitet er slitt ned.`, hint: "Hvor mange prosent er igjen?" }; } const tot = r.hel(3, 9) * 100, pr = r.av([5, 10, 20, 25]); return { type: "tall", sp: `En siida har **${tot} rein**. **${pr} %** av dem er okser. Hvor mange okser er det?`, svar: tot * pr / 100, losning: `${pr} % av ${tot} = ${tot} : 100 · ${pr} = **${tot * pr / 100}** okser.`, hint: "Finn 1 % først ved å dele på 100." }; };
lag({
  id: "nf8-samisk", kap: "Økosystemet", navn: "Samisk kunnskap om naturen", ikon: "🦌", om: "Åtte årstider, snøens språk og naturen som skal vare.",
  forklar: () => [
    { t: "Hvordan vet du om isen er trygg, eller om reinen finner mat under snøen? Samene har levd av naturen i Sápmi i flere tusen år og har samlet svært nøyaktig kunnskap om vær, dyr og planter. På nordsamisk heter denne overførte kunnskapen **árbediehtu**. Den er levende: Den brukes, prøves og fornyes hver dag." },
    { t: "Kunnskapen blir lært ved å **være med**. Barn og unge er med på vidda, fjorden og elva, og de voksne forteller. Språket er en del av kunnskapen. Det finnes flere samiske språk, blant annet nordsamisk, lulesamisk og sørsamisk. Her bruker vi mest nordsamiske ord. Mange samer driver ikke med rein. De kan være fiskere, bønder, lærere, leger eller programmerere." },
    { t: "I reindriften deles året tradisjonelt i **åtte** årstider, ikke fire. Trykk på dem. Hva er det som bestemmer når en ny årstid begynner: kalenderen eller naturen?", f: F.bilde("arstider8", { utforsk: true }) },
    { t: "Hvorfor åtte? Fordi reinen trenger forskjellig **beite** gjennom året: lav om vinteren, spirer om våren og gress, urter og sopp om sommeren og høsten. Flokken flytter seg etter maten. Da får beitet hvile og kan vokse opp igjen. Her er et år i reindriften.", f: F.bilde("reindrift", { utforsk: true }) },
    { t: "**Snø** er ikke bare snø. Et eget ord for hver type er like nyttig som fagord i kjemien:", f: F.tabell([["Ord", "Betydning"], ["čearga", "vindpakket, hard snø"], ["cuoŋu", "skare som bærer"], ["seaŋáš", "løs, kornete snø mot bakken"], ["guohtun", "hvor lett reinen når beitet"]]) },
    { t: "**Guohtun** er et ord som rommer et helt økosystem: snølagene, isen, laven og reinen. Regner det på snøen om vinteren og så fryser, kan det legge seg is over laven. Da kommer ikke reinen fram til maten, selv om det er nok av den. I 2010-årene sammenlignet forskere og reindriftsutøvere samiske snøord med den internasjonale klassifiseringen av snø. De fant at begge måtene å vite på utfyller hverandre." },
    { t: "Å bruke naturen uten å bruke den opp heter **bærekraftig forvaltning**. Slike regler finnes i samisk tradisjon: Ikke ta mer enn du trenger. La de beste dyrene formere seg. Flytt før beitet er slitt. Se etter spor og tegn i god tid. **Meahcci** er utmarka der man høster: bær, fisk, vilt, ved og sennegress." },
    { t: "I dag er det også uenighet om hvordan områdene skal brukes. Vindkraft, veier, hytter, turisme, gruver, rovdyr og reindrift kan alle ha interesser i det samme stedet. Loven sier at samiske interesser skal høres. Hva som skal veie tyngst, er et politisk spørsmål der folk mener ulikt.\n\n**Husk:** Árbediehtu er overført, prøvd kunnskap. Ordene er presise fordi de trengs. Forskning og árbediehtu kan utfylle hverandre." }
  ],
  V: { Q: 3.2, I: 2, B: 1.1 }, X: [[2.6, 1, 5, arQ], [1.5, 1, 5, snoQ], [1.2, 3, 5, beiteQ]],
  B: `1 # árbediehtu # kunnskap som er overført og prøvd gjennom generasjoner
1 # siida # en gruppe som samarbeider om reinflokken og beitet
1 # Sápmi # området der samene tradisjonelt har levd, i Norge, Sverige, Finland og Russland
2 # meahcci # utmarka der man høster bær, fisk, vilt og ved
2 # guohtun # hvor lett reinen kommer til maten under snøen
3 # bærekraft # å bruke noe slik at det er nok til dem som kommer etter
3 # simle # en voksen hunnrein
4 # sennegress # tørkede strå fra en våtmarksplante, som isolerer i skaller og holder føttene varme`,
  K: `1 # Sett årstidene i rekkefølge. Start med vinter. # vinter|vårvinter|vår|vårsommer|sommer # Mellom hver av de fire vanlige årstidene er det én til.
2 # Slik blir det vanskelig vinterbeite. # Det legger seg snø på laven|Det blir mildt og regner|Vannet trekker ned i snøen|Det blir kaldt, og vannet fryser til is|Reinen kommer ikke gjennom til laven # Oftere vekslinger mellom mildt og kaldt gir oftere slike vintre.
3 # Slik tar man vare på et lavbeite. # Flokken beiter vinterlaven|Flokken flytter i god tid|Laven får ligge i fred|Laven vokser sakte opp igjen|Flokken kan komme tilbake en senere vinter # Lav vokser bare noen få millimeter i året.`,
  Y: `1 # I samisk tradisjon deles året ofte i [åtte|fire|tolv] årstider, som følger [naturen|kalenderen|månen]. # Naturen avgjør når årstiden skifter, ikke en fast dato.
2 # Når regn fryser til is over laven, blir [guohtun|dálvi|siida] dårlig, og reinen får [ikke tak i maten|mer mat]. # Da må reinen ofte få fôr.
3 # Lav vokser [svært sakte|svært fort]. Derfor er det viktig å [flytte flokken i tide|beite helt ned]. # Et nedslitt lavbeite kan trenge flere tiår.
4 # Forskere som sammenlignet, fant at de samiske snøordene ofte beskriver [både snøen og hvordan den ble til|bare fargen på snøen]. # Mange av ordene passer også godt med de internasjonale fagordene.`,
  P: `1 # Samisk kunnskap om naturen er levende og brukes i dag. # Samisk kunnskap hører bare til fortiden.
1 # Det finnes flere samiske språk. # Alle samer snakker det samme språket.
2 # Årstidene følger det som skjer i naturen. # Årstidene i samisk tradisjon starter på faste datoer.
2 # Mange samer har andre yrker enn reindrift. # Alle samer driver med rein.
3 # Fagord for snø gjør det lettere å beskrive farer nøyaktig. # Mange ord for snø er bare til pynt.
4 # Forskere og reindriftsutøvere kan lære av hverandre. # Tradisjonell kunnskap kan ikke testes.
5 # Bruk og vern må ofte veies mot hverandre. # Bærekraftig betyr at ingen får bruke naturen.`,
  I: [{ b: "arstider8", n: [2, 5], sp: "Hvilken årstid er dette?", d: `2 # dalvi # dálvi (vinter) # er når reinen graver etter lav under snøen
2 # giddadalvi # giđđadálvi (vårvinter) # er når skaren bærer og flokken flytter
2 # gidda # giđđa (vår) # er når kalvene blir født
2 # giddageassi # giđđageassi (vårsommer) # er når alt spirer og blir grønt
2 # geassi # geassi (sommer) # er når kalvene får merke i øret
2 # cakcageassi # čakčageassi (høstsommer) # er når bær og sopp er modne
2 # cakca # čakča (høst) # er når reinen er i brunst
2 # cakcadalvi # čakčadálvi (høstvinter) # er når den første snøen kommer` }],
  Q: `1 # Hva er **árbediehtu**? # overført kunnskap som brukes og prøves # en samisk rett med reinkjøtt|en årstid mellom vår og sommer|en lov fra 1800-tallet # Ordet er nordsamisk og kan oversettes med «arvet kunnskap». # Ordet er satt sammen av árbi (arv) og diehtu (viten).
1 # Hva spiser reinen mest av om vinteren? # lav # bark|korn|mose # Laven ligger under snøen, og reinen graver den fram. # Hva vokser på bakken på vidda og tåler frost?
2 # Hvorfor er det nyttig å vite om snøen er **čearga** eller **cuoŋu** før du skal på tur? # Det forteller hvor hard snøen er og om den bærer # Det forteller hvor varmt det er i lufta|Det forteller hvor mange rein det er|Det forteller hvilken dato det er # Čearga er vindpakket, og cuoŋu er skare. Begge er harde, men de blir til på ulik måte. # Hva er forskjellen på vindpakket snø og skare?
2 # Hvorfor flytter flokken til nye beiter gjennom året? # Reinen trenger ulik mat, og beitet får hvile # Reinen liker ikke å se de samme fjellene|Beitet blir borte av regn|Reinen vil være der det er varmest # Slik kan samme land brukes år etter år. # Hva skjer med planter som blir beitet hele tiden?
3 # En vinter regner det i januar, og så blir det 20 minusgrader. Hva er det største problemet for reinen? # is over laven # for mye lys|for dyp snø|for lite å drikke # Reinen kommer ikke gjennom islaget. Derfor kan den sulte selv om det er mat under. # Hva skjer med vannet i snøen når det blir kaldt?
3 # Hvorfor er kalvingstiden en tid da folk skal holde seg unna? # Simler som blir skremt, kan miste kalven # Kalvene er farlige for mennesker|Simlene er for trøtte til å løpe|Reinen er redd for ski # Om våren er simlene slitne, og kalvene er små. Hundene skal i bånd, og mange viser hensyn ved å gå andre steder. # Hva skjer hvis moren løper fra kalven?
3 # Hvorfor er lav et beite man må være forsiktig med? # Det tar tiår før det vokser opp igjen # Den er giftig for reinen|Den vokser bare om vinteren|Den spises av andre dyr først # Lav vokser noen få millimeter i året. # Hvor fort vokser lav?
4 # Hva er den beste måten å bruke **både** árbediehtu og målinger fra en forsker på? # Sammenligne dem og se hva som stemmer og hva som utfyller # Alltid velge måleinstrumentet|Alltid velge det som er eldst|La være å bruke noen av dem # Målinger gir tall fra noen steder. Árbediehtu gir lang erfaring fra mange steder og år. # Hva kan den ene gi som den andre mangler?
4 # Hvilket spørsmål kan naturfag svare på? # Hvor mye mindre beitet reinen nær en ny vei? # Er veien viktigere enn beitet?|Hvem fortjener området mest?|Er det pent med vei på vidda? # De andre er spørsmål om verdier. Fakta fra naturfag kan hjelpe dem som skal bestemme, men avgjør ikke alene. # Hvilket spørsmål kan måles eller telles?
4 # Hvorfor følger årstidene i samisk tradisjon ikke faste datoer? # Naturen er ikke lik hvert år # Kalenderen fantes ikke|Det er for lett å glemme datoen|Datoene er hemmelige # Når skaren bærer, begynner arbeidet for vårvinteren, enten det er februar eller april. # Kommer våren på samme dag hvert år?
5 # En ny vindpark blir foreslått på et vinterbeite. Hvilke to slags kunnskap bør være med i vurderingen? # årelang bruk av området|målinger av hvordan rein reagerer på turbiner # hvem som roper høyest|hvilken farge turbinene har # Beslutningen er politisk. Men den blir bedre med gode fakta fra begge. # Hva hjelper oss å vite hva som kan skje med reinen?
5 # Vintrene blir mildere med oftere regn. Hva blir trolig viktigere for reindriften? # å kunne flytte raskt og ha reservebeite # å holde flokken på ett sted hele året|å ha flere snøord for sommeren|å la reinen klare seg helt uten beite # Når isen legger seg ett sted, kan et annet sted være bedre. Da trengs det plass å velge mellom. # Hva gjør du når maten er stengt inne på ett sted?`,
  rask: `giđđa # vår # vinter|sommer|høst
geassi # sommer # vinter|vår|høst
čakča # høst # sommer|vår|vinter
dálvi # vinter # sommer|høst|vår
muohta # snø # is|regn|vind
cuoŋu # skare som bærer # løs snø|regn|slush
čearga # vindpakket snø # våt snø|løs snø|is på vann
Samiske årstider i året # åtte # fire|seks|tolv
Vintermat for rein # lav # gress|bær|sopp
Samarbeid om flokken # siida # meahcci|geassi|muohta`
});

/* ============================== ENERGI ============================== */
/* Energikjeder: [ting, energien, navnet] */
const EKJ = [
  { n: 1, sp: "en sykkeltur etter frokost", l: [["sol", "strålingsenergi"], ["plante", "kjemisk energi"], ["mat", "kjemisk energi"], ["syklist", "bevegelsesenergi"]] },
  { n: 1, sp: "en lampe med batteri", l: [["batteri", "kjemisk energi"], ["lampe", "strålingsenergi"]], mid: "elektrisk energi" },
  { n: 2, sp: "strøm fra et vannkraftverk", l: [["sol", "strålingsenergi"], ["vann", "stillingsenergi"], ["turbin", "bevegelsesenergi"], ["generator", "elektrisk energi"]] },
  { n: 2, sp: "en ball som slippes", l: [["ball", "stillingsenergi", "høyt oppe"], ["ball", "bevegelsesenergi", "på vei ned"]] },
  { n: 3, sp: "strøm fra en vindmølle", l: [["sol", "strålingsenergi"], ["vind", "bevegelsesenergi"], ["generator", "elektrisk energi"], ["ovn", "termisk energi"]] },
  { n: 3, sp: "en bil som kjører på bensin", l: [["bensin", "kjemisk energi"], ["motor", "termisk energi"], ["bil", "bevegelsesenergi"]] }];
const EFORM = ["strålingsenergi", "kjemisk energi", "elektrisk energi", "bevegelsesenergi", "stillingsenergi", "termisk energi", "elastisk energi", "kjerneenergi"];
/* Former som også kan forsvares for tingen, og som derfor ikke er gale svar */
const EKAN = { sol: ["kjerneenergi", "termisk energi"], lampe: ["termisk energi"], ovn: ["strålingsenergi", "elektrisk energi"], motor: ["bevegelsesenergi", "kjemisk energi"], vann: ["bevegelsesenergi"], generator: ["bevegelsesenergi"], syklist: ["kjemisk energi", "termisk energi"], ball: ["stillingsenergi", "bevegelsesenergi"] };
const ekjQ = (r, n) => {
  const x = r.av(EKJ.filter(k => k.n <= Math.max(1, n) && k.l.length > (n > 3 ? 2 : 1))), i = r.hel(0, x.l.length - 1), rett = x.l[i][1];
  return { type: "valg", sp: `Energikjeden viser **${x.sp}**. Hvilken energiform skal stå ved spørsmålstegnet?`, fig: F.energikjede(x.l.map((l, j) => j === i ? [l[0], "?", l[2]] : l)), svar: rett, feil: r.trekk(EFORM.filter(f => f !== rett && f !== x.mid && !(EKAN[x.l[i][0]] || []).includes(f)), 3), losning: [{ t: `Det er **${rett}**. Energien skifter form, men den samlede mengden er den samme.`, f: F.energikjede(x.l) }], hint: "Hva er det i tingen som kan gjøre et arbeid: fart, høyde, varme, lys eller stoffer som kan reagere?" };
};
/* Virkningsgrad og regnskap */
const APP = R(`en bensinbil # bensinen # bevegelse # 20 # 30 # bil
en elbil # batteriet # bevegelse # 70 # 85 # bil
en LED-pære # strømmen # lys # 30 # 45 # lampe
en gammel glødepære # strømmen # lys # 5 # 5 # lampe
en vannkoker # strømmen # varme i vannet # 80 # 90 # ovn
et vannkraftverk # vannet # elektrisk energi # 85 # 95 # generator
en solcelle # sollyset # elektrisk energi # 18 # 24 # solcelle`).map(([ting, inn, ut, a, b, ik]) => ({ ting, inn, ut, a: +a, b: +b, ik }));
const virkQ = (r, n) => {
  const x = r.av(APP), v = n < 3 ? r.hel(1, 2) : n === 3 ? r.hel(2, 3) : r.hel(3, 5), p = r.hel(Math.ceil(x.a / 5), Math.floor(x.b / 5)) * 5 || x.a, W = r.av([100, 200, 400, 500, 1000, 2000]), nyt = W * p / 100;
  if (v === 1) return { type: "tall", sp: `${stor1(x.ting)} får **${tall(W)} J** energi. **${tall(nyt)} J** blir til ${x.ut}. Hvor mange joule blir til noe annet?`, svar: W - nyt, enhet: "J", losning: `Energi blir ikke borte: ${tall(W)} J − ${tall(nyt)} J = **${tall(W - nyt)} J**. Det meste av dette blir til varme i omgivelsene.`, hint: "Summen av alt som kommer ut, er lik det som gikk inn." };
  if (v === 2) return { type: "tall", sp: `Figuren viser hvor energien i ${x.ting} går. Hvor mange prosent går **ikke** til ${x.ut}?`, fig: F.sankey({ inn: ["energi inn", 100], ut: [[x.ut === "elektrisk energi" ? "strøm" : x.ut, p, true], ["resten", 0 + (100 - p)]] }).replace(new RegExp(`(\\D)${100 - p}\\s?%`, "g"), "$1? %"), svar: 100 - p, enhet: "%", losning: `100 % − ${p} % = **${100 - p} %**. Til sammen må det alltid bli 100 %.`, hint: "Alt som kommer ut, er 100 % til sammen." };
  if (v === 3) return { type: "tall", sp: `${stor1(x.ting)} får **${tall(W)} J** og gir **${tall(nyt)} J** ${x.ut}. Hva er **virkningsgraden**? Svar i prosent.`, svar: p, enhet: "%", losning: `Virkningsgrad = nyttig energi : energi inn\n= ${tall(nyt)} : ${tall(W)} = ${tall(p / 100)} = **${p} %**`, hint: "Del det nyttige på det som gikk inn, og gang med 100." };
  if (v === 5) { const a = r.av([90, 80, 70, 50]), b = r.av([90, 80, 60, 50, 40, 20]), inn = r.av([1000, 2000, 5000]); return { type: "tall", sp: `Energien går gjennom **to ledd**. Det første har virkningsgrad **${a} %**, og det andre **${b} %**. Det går inn **${tall(inn)} J**. Hvor mye nyttig energi kommer ut til slutt?`, svar: inn * a * b / 1e4, enhet: "J", losning: `Første ledd: ${tall(a / 100)} · ${tall(inn)} = ${tall(inn * a / 100)} J.\nAndre ledd: ${tall(b / 100)} · ${tall(inn * a / 100)} = **${tall(inn * a * b / 1e4)} J**.\nI alt er virkningsgraden ${tall(runde(a * b / 100, 1))} %. Jo flere ledd, jo mer blir til varme.`, hint: "Ta ett ledd om gangen. Det som kommer ut av det første, går inn i det andre." }; }
  return { type: "tall", sp: `${stor1(x.ting)} har en virkningsgrad på **${p} %** og får **${tall(W)} J**. Hvor mye blir til ${x.ut}?`, svar: nyt, enhet: "J", losning: `${p} % av ${tall(W)} J = ${tall(p / 100)} · ${tall(W)} = **${tall(nyt)} J**. Resten, ${tall(W - nyt)} J, blir til varme.`, hint: "Finn 1 % først, eller gang med desimaltallet." };
};
/* Stillingsenergi: E = m · g · h med g ≈ 10 N/kg */
const stillQ = (r, n) => {
  if (r.sjanse(.4)) { const H = r.av([1.5, 2.5, 3, 3.5, 4]), m = r.av([40, 50, 60, 70, 80]), v0 = runde(Math.sqrt(2 * 9.81 * H), 1); return { type: "sim", sp: `Skateren skal få en toppfart på mellom **${tall(runde(v0 - .25, 1))} og ${tall(runde(v0 + .25, 1))} m/s**. Still inn starthøyden.`, sim: "energiskate", start: { H: H > 2.5 ? 1 : 4, m, f: "nei" }, vis: ["H", "m"], maal: { toppfart: [runde(v0 - .25, 1), runde(v0 + .25, 1)] }, riktige: { H }, losning: `Med ${tall(H)} m høyde blir toppfarten omtrent ${tall(v0)} m/s. Massen betyr ingenting for farten! En tyngre skater har mer energi, men trenger også mer energi for å få samme fart.`, hint: "Prøv begge gliderne. Hvilken av dem endrer toppfarten?" }; }
  const m = r.av([2, 5, 10, 20, 40, 50, 60]), h = r.av([2, 3, 4, 5, 10]), E = m * 10 * h; if (r.sjanse(.5)) return { type: "tall", sp: `Stillingsenergi = masse · 10 · høyde\n\nHvor mye stillingsenergi får en ${m > 30 ? "person" : "kasse"} på **${m} kg** som løftes **${h} m** opp?`, svar: E, enhet: "J", losning: `${m} · 10 · ${h} = **${tall(E)} J**. Tallet 10 er en avrunding: Jorda drar i hvert kilogram med omtrent 10 newton.`, hint: "Sett tallene inn i regelen og gang." }; return { type: "tall", sp: `En ball med **${tall(E)} J** stillingsenergi slippes. Vi ser bort fra luftmotstand. Hvor mye **bevegelsesenergi** har den når **${tall(E / 4)} J** stillingsenergi er igjen?`, svar: E * 3 / 4, enhet: "J", losning: `Summen er hele tiden ${tall(E)} J. ${tall(E)} − ${tall(E / 4)} = **${tall(E * 3 / 4)} J** bevegelsesenergi.`, hint: "Stillingsenergi + bevegelsesenergi er det samme hele veien ned." };
};
Object.assign(FIG, {
  ledglo: () => F.bilde("virkningsgrad"), vkv: () => F.bilde("vannkraftverk"), ekj1: () => F.energikjede([["bensin", "kjemisk energi"], ["motor", "termisk energi"], ["bil", "bevegelsesenergi"]], { tap: true }),
  bilsankey: () => F.sankey({ inn: ["bensin", 100], ut: [["bevegelse", 25, true], ["varme", 75]], ting: "bil" }),
  ballhopp: () => F.tabell([["Sprett nr.", "Høyde"], ["slippes fra", "100 cm"], ["1", "64 cm"], ["2", "41 cm"], ["3", "26 cm"]])
});
lag({
  id: "nf8-energi", kap: "Energi og krefter", navn: "Energien er bevart", ikon: "⚡", om: "Energi skifter form, og noen former er mer nyttige enn andre.",
  forklar: () => [
    { t: "Du sykler opp en lang bakke og blir helt utslitt. Så ruller du ned uten å tråkke, raskere og raskere. Hvor kom farten fra? Fra frokosten din! Energien i maten ble til høyde, og høyden ble til fart. **Energi** er det som gjør at noe kan skje." },
    { t: "Energi finnes i mange former. Trykk på dem, og finn minst tre som du har brukt i dag. Energi måles i **joule** (J). Det går med omtrent 1 joule for å løfte et lite eple én meter.", f: F.bilde("energiformer", { utforsk: true }) },
    { t: "Energi kan ikke lages, og den kan ikke bli borte. Den går bare fra én form til en annen. Dette er **loven om energibevaring**. Vi viser det med en **energikjede**:", f: F.energikjede([["sol", "strålingsenergi"], ["plante", "kjemisk energi"], ["mat", "kjemisk energi"], ["syklist", "bevegelsesenergi"]], { tap: true }) },
    { t: "Prøv skateren uten friksjon. Se på søylene. Når går stillingsenergien ned, og hva øker da? Slå så på friksjon. Hvor blir det av energien?", f: F.sim("energiskate", { H: 3, m: 60, f: "nei" }) },
    { t: "Skateren stopper til slutt. Mange sier at energien er «brukt opp». Men den er blitt til **varme** i hjulene, banen og lufta. Der er den spredt så tynt utover at vi ikke kan bruke den til noe særlig.\n\nVi sier at energien har fått lavere **kvalitet**. Elektrisk energi har høy kvalitet, for den kan bli til nesten alt. Lunken luft har lav kvalitet." },
    { t: "**Virkningsgraden** forteller hvor stor del av energien som blir til det vi vil ha:\n\nvirkningsgrad = nyttig energi : energi inn\n\nI en vanlig bensinbil går omtrent en firedel til bevegelse. Resten blir til varme.", f: FIG.bilsankey() },
    { t: "Strøm må lages i samme øyeblikk som den brukes. Derfor er det viktig å kunne **lagre** energi. Et vannmagasin lagrer energien som stillingsenergi, et batteri som kjemisk energi. Trykk deg fra magasinet til huset, og nevn energiformen på hvert sted.", f: F.bilde("vannkraftverk", { utforsk: true }) },
    { t: "Energi blir også **transportert**: som strøm i ledninger, som drivstoff i tankbiler og som varmt vann i rør til fjernvarme. Hver gang energien skifter form eller sted, blir litt til varme på veien.\n\n**Husk:** Mengden energi er alltid den samme, men kvaliteten synker. Energi blir aldri «brukt opp», den blir spredt." }
  ],
  V: { Q: 3, I: 2 }, X: [[1.8, 1, 5, ekjQ], [2, 1, 5, virkQ], [1.6, 3, 5, stillQ]],
  S: [{ n: [1, 4], sp: "Hvilken energiform er viktigst her?", k: ["Kjemisk", "Bevegelse", "Stilling"], hint: "Er det stoffer som kan reagere, fart eller høyde?", t: `0 # en sjokolade
0 # et ladet batteri
0 # bensin på en tank
0 # en vedkubbe
0 # hvetekorn
1 # en ball som triller
1 # vinden
1 # en løper i sprint
1 # vannet i en foss, rett før det treffer bunnen
1 # en turbin som snurrer
2 # vannet bak en demning
2 # en bok på øverste hylle
2 # en skihopper som venter på toppen
2 # et eple i toppen av treet
2 # snøen på et bratt tak` }, { n: [2, 5], sp: "Har energien **høy** eller **lav** kvalitet?", k: ["Høy kvalitet", "Lav kvalitet"], antall: 5, hint: "Kan den lett gjøres om til mange andre former?", t: `0 # strømmen i en ledning
0 # vannet i et høyt magasin
0 # bensin på en kanne
0 # energien i et ladet batteri
0 # kraftig sollys
1 # lunken luft i et rom
1 # varmen fra bremsene etter at bilen har stått en stund
1 # varmen fra en pc som sprer seg i rommet
1 # vannet i en badebalje med 25 grader` }],
  B: `1 # energi # det som gjør at noe kan skje
1 # joule # enheten vi måler energi i
1 # stillingsenergi # energien noe har fordi det er høyt oppe
1 # bevegelsesenergi # energien noe har fordi det er i fart
2 # kjemisk energi # lagret i stoffer som mat, bensin og batterier
2 # termisk energi # partiklene beveger seg tilfeldig, vi merker det som varme
2 # energikjede # viser hvordan energien går fra én form til en annen
3 # virkningsgrad # hvor stor del av energien som blir nyttig
3 # energikvalitet # hvor lett energien kan brukes til noe annet
3 # generator # gjør bevegelsesenergi om til elektrisk energi
4 # energibevaring # mengden energi er alltid den samme
4 # effekt # hvor mye energi som blir omdannet per sekund`,
  K: `1 # Fra vannmagasin til lampe. # vannet i magasinet|vannet raser ned i røret|turbinen går rundt|generatoren lager strøm|lampa lyser # Stillingsenergi, bevegelsesenergi, elektrisk energi og stråling.
2 # Følg energien fra sola til vannkraftverket. # Sola varmer havet|Vann fordamper og stiger|Det regner over fjellet|Vannet samles i et magasin|Vannet driver turbinen # All vannkraft er egentlig solenergi!
3 # Sorter etter **energikvalitet**, høyest først. # elektrisk energi|varm damp på 500 °C|varmt vann på 80 °C|luft på 22 °C i et rom # Jo mer spredt og kald varmen er, jo mindre kan den brukes til.
4 # En ball slippes og spretter. Sorter høydene fra **høyest** til **lavest**. # der ballen ble sluppet|toppen etter første sprett|toppen etter andre sprett|der ballen til slutt ligger # I hvert sprett blir noe av energien til varme i ballen og gulvet.`,
  Y: `1 # Når en ball faller, går [stillingsenergi|kjemisk energi|lyd] over til [bevegelsesenergi|stillingsenergi|kjerneenergi]. # Summen er den samme på veien ned.
2 # I et batteri er energien lagret som [kjemisk|elastisk|termisk] energi. I en spent bue er den lagret som [elastisk|kjemisk|elektrisk] energi. # Lagret energi kan brukes når vi trenger den.
3 # En lampe får 10 J og gir 4 J lys. Virkningsgraden er [40 %|4 %|60 %], og [6|4|14] J blir til varme. # 4 : 10 = 0,40.
4 # Når bilen bremser, blir [bevegelsesenergien|stillingsenergien|massen] til varme i bremsene. En elbil kan i stedet sende noe tilbake til [batteriet|veien|lufta]. # Motoren virker da som generator.`,
  P: `1 # Energi kan gå fra én form til en annen. # Energi blir borte når noe stopper.
1 # Et eple på en høy grein har energi selv om det henger i ro. # Bare ting som beveger seg, har energi.
2 # En del av energien blir nesten alltid til varme. # En maskin kan gi ut mer energi enn den får inn.
2 # Lufta i rommet får energien når kaffen blir kald. # Energien i kaffen forsvinner når den blir kald.
3 # Å «spare energi» betyr å bruke mindre av energi med høy kvalitet. # Vi må spare energi fordi den blir brukt opp og borte.
3 # Et batteri lagrer kjemisk energi. # Et batteri er fullt av strøm som renner ut.
4 # En evighetsmaskin er umulig fordi noe alltid blir til varme. # Med gode nok hjul kan en maskin gå for alltid og samtidig drive en lampe.
5 # En varmepumpe flytter varme og kan derfor gi mer varme enn strømmen den bruker. # En varmepumpe lager energi av ingenting.`,
  I: [{ b: "energiformer", n: [1, 3], sp: "Hvilken energiform er dette?", d: `1 # str # strålingsenergien # er lyset og varmestrålingen som sola sender ut
1 # bev # bevegelsesenergien # finnes i alt som er i fart
1 # still # stillingsenergien # finnes i noe som er løftet høyt opp, som vannet bak en demning
1 # kjem # den kjemiske energien # er lagret i mat, bensin og batterier
2 # elast # den elastiske energien # finnes i noe som er spent
2 # lyd # lydenergien # er svingninger i lufta` }, { b: "vannkraftverk", n: [2, 5], d: `2 # magasin # magasinet # lagrer vannet som stillingsenergi
2 # turbin # turbinen # blir satt i bevegelse av vannet
2 # gen # generatoren # gjør bevegelse om til elektrisk energi
2 # dam # demningen # holder vannet tilbake
3 # ror # røret # er der vannet får stor fart og stort trykk
3 # trafo # transformatoren # hever spenningen, så mindre går tapt i ledningene
3 # nett # kraftnettet # transporterer den elektriske energien dit den trengs` }],
  Q: `1 # Hvilken energiform har maten du spiser? # kjemisk energi # stillingsenergi|kjerneenergi|elastisk energi # Energien blir frigjort når maten reagerer med oksygen i celleåndingen. # Hva skjer med maten i cellene?
1 # En gynge er på vei ned mot bunnen. Hvilken energiform **øker**? # bevegelsesenergi # stillingsenergi|kjemisk energi|strålingsenergi # Høyden blir mindre og farten større. # Går det fortere eller saktere?
2 # Hvorfor blir hendene varme når du gnir dem mot hverandre? # Bevegelsesenergi blir til termisk energi # Kulden blir gnidd bort|Huden lager ny energi|Stillingsenergi blir til lyd # Friksjonen får partiklene i huden til å bevege seg mer. # Hva hadde hendene fra før, og hva fikk de?
2 # Begge lampene gir like mye lys. Hvorfor er LED-pæra bedre? # Mindre av energien blir til varme # Den lager energi selv|Den er tyngre|Den lyser uten strøm # LED-pæra bruker 8 J hvert sekund, glødepæra 60 J. # Sammenlign hvor mye som går inn. # ledglo
2 # Hva skjer med stillingsenergien til vannet på vei ned fra magasinet? # Den blir til bevegelsesenergi # Den blir til kjemisk energi|Den blir borte|Den øker # Vannet får stor fart og kan drive turbinen. # Hva endrer seg når vannet faller? # vkv
3 # Hvor mye av energien i ballen er igjen etter **første** sprett? # 64 % # 36 %~Det er det som er blitt til varme.|100 %|41 % # Stillingsenergien følger høyden: 64 cm av 100 cm er 64 %. # Sammenlign høydene. # ballhopp
3 # Hvorfor spretter ikke ballen like høyt som den ble sluppet fra? # Noe av energien ble til varme og lyd # Energien ble borte i gulvet|Ballen ble tyngre|Tyngdekraften ble sterkere # Ballen og gulvet blir litt varmere for hvert sprett. # Hvor kan energien ha tatt veien? # ballhopp
3 # En bil i 60 km/t bremser til den står stille. Hvor er bevegelsesenergien nå? # i varme bremser, dekk og luft # i bensintanken|den finnes ikke lenger|i motoren som kjemisk energi # Bremsene på en bil kan bli flere hundre grader varme i en lang nedoverbakke. # Hva blir varmt når du bremser?
3 # Hvorfor er strøm en nyttig måte å **transportere** energi på? # Den går langt på kort tid og kan bli til nesten alt # Den veier mest|Den mister aldri noe på veien~Litt blir alltid til varme i ledningene.|Den kan lagres i ledningen # Elektrisk energi har høy kvalitet. # Hva kan du gjøre med strømmen når den kommer fram?
4 # En venn har tegnet en maskin der en motor driver en generator, som gir strøm til den samme motoren. Hva skjer når den settes i gang? # Den stopper, for noe blir til varme # Den går for alltid|Den går fortere og fortere|Den lager strøm til hele huset # Ingen maskin har 100 % virkningsgrad i alle ledd. # Hva skjer i lagrene og ledningene?
4 # Når er det nyttig å pumpe vann **opp** i et magasin med strøm? # når det er mer strøm enn vi trenger # når alle trenger strøm samtidig|når magasinet er fullt|aldri, for vi får igjen mer enn vi bruker # Da lagres overskuddet som stillingsenergi. Vi får igjen omtrent tre firedeler. # Når har vi for mye strøm, for eksempel fra vind?
4 # Et rom har en elektrisk ovn med tilnærmet 100 % virkningsgrad. Hvorfor kan en varmepumpe likevel være bedre? # Den flytter varme utenfra i tillegg til strømmen # Den lager mer energi enn den får|Den bruker ikke strøm|Den gir kald luft # Av 1 kWh strøm kan den gi omtrent 3 kWh varme, fordi resten hentes ute. # Hvor får varmepumpa varmen fra?
4 # Hvorfor sier vi at elektrisk energi har høyere kvalitet enn varmen i et badekar? # Den kan gjøres om til mye mer # Den veier mindre|Den er alltid billigere|Den har flere joule # Du kan drive en pc med strøm, men ikke med lunkent vann, selv om vannet har mange flere joule. # Hva kan du bruke hver av dem til?
5 # En strikkhopper har mest stillingsenergi på toppen. Hvor er energien i det **laveste** punktet, der hopperen står stille et øyeblikk? # i den spente strikken # i farten|den er borte|i hodet på hopperen # Farten er null og høyden er lavest. Da er energien elastisk energi, og litt varme. # Hva er spent akkurat da?
5 # To biler er like, men den ene kjører dobbelt så fort. Bevegelsesenergien blir fire ganger så stor. Hva betyr det i trafikken? # Bremselengden blir omtrent fire ganger så lang # Bremselengden blir omtrent halvparten|Bremselengden er den samme|Bremselengden blir omtrent dobbelt så lang~Da ville energien også bare vært doblet. # Bremsene må gjøre om fire ganger så mye energi til varme. # Hva må skje med energien før bilen står?
5 # En familie bytter fra glødepærer til LED i et hus som varmes med strøm. Hvorfor sparer de **mindre** om vinteren enn de trodde? # Varmen fra de gamle pærene varmet også huset # LED virker ikke i kulde|Strømmen er svakere om vinteren|De gamle pærene ga mer lys om vinteren # Nå må ovnen gi litt mer varme. Om sommeren er sparingen hele forskjellen. # Hva ble det av de 95 prosentene som ikke ble til lys?`,
  rask: `Energi i mat # kjemisk # termisk|elastisk|kjerne
Energi i fart # bevegelse # stilling|kjemisk|elastisk
Energi i høyden # stilling # bevegelse|stråling|kjemisk
Energi i en spent strikk # elastisk # termisk|elektrisk|kjemisk
Energi i sollys # stråling # lyd|kjemisk|stilling
Enhet for energi # joule # newton|volt|kelvin
Lager strøm av bevegelse # generator # motor|ovn|batteri
Nyttig del av energien # virkningsgrad # effekt|spenning|masse
Lagrer kjemisk energi # batteri # turbin|demning|lampe
Nesten all energi ender som # varme # lys|lyd|strøm`
});

/* ============================== VARME OG TEMPERATUR ============================== */
const CV = { vann: [4.2, "vann"], olje: [2, "matolje"], alu: [.9, "aluminium"], jern: [.45, "jern"], kobber: [.39, "kobber"] };
const varmQ = (r, n) => {
  const v = n < 3 ? r.hel(1, 2) : n === 3 ? r.hel(2, 3) : r.hel(3, 5);
  if (v === 1) { const c = r.av([-20, -10, 0, 10, 20, 25, 37, 80, 100]); return r.sjanse(.5) ? { type: "tall", sp: `Kelvinskalaen starter ved det kaldeste som er mulig: 0 K er omtrent −273 °C. Hva er **${c < 0 ? "−" + -c : c} °C** i kelvin?`, svar: c + 273, enhet: "K", losning: `${c < 0 ? "−" + -c : c} + 273 = **${c + 273} K**`, hint: "Legg til 273." } : { type: "tall", sp: `Hva er **${c + 273} K** i grader celsius? (0 °C er 273 K.)`, svar: c, enhet: "°C", losning: `${c + 273} − 273 = **${c < 0 ? "−" + -c : c} °C**`, hint: "Trekk fra 273." }; }
  if (v === 2) { const s = r.av([[80, 20], [60, 20], [90, 10], [70, 30], [50, 10]]), m = r.av([100, 200, 300]); return { type: "tall", sp: `Du blander **${m} g** vann på **${s[0]} °C** med **${m} g** vann på **${s[1]} °C**. Hvilken temperatur får blandingen, omtrent?`, svar: (s[0] + s[1]) / 2, enhet: "°C", losning: `Like mye av hver gir midt imellom: (${s[0]} + ${s[1]}) : 2 = **${(s[0] + s[1]) / 2} °C**. Det varme vannet gir fra seg like mye varme som det kalde tar imot.`, hint: "Det er like mye av hver, så svaret ligger midt imellom." }; }
  if (v === 3) { const m = r.hel(1, 4), d = r.av([5, 10, 20, 50]); return { type: "tall", sp: `Det trengs **4,2 kJ** for å varme **1 kg** vann **1 grad**. Hvor mye varme trengs for å varme **${m} kg** vann **${d} grader**?`, svar: runde(4.2 * m * d, 1), enhet: "kJ", losning: `4,2 · ${m} · ${d} = **${tall(runde(4.2 * m * d, 1))} kJ**`, hint: "Gang med massen, og så med antall grader." }; }
  if (v === 4) { const k = r.av(["vann", "alu", "jern", "kobber"]), Q = r.av([20, 30, 40]), m = r.hel(1, 2), e = SIM.varmekapasitet.verdi({ stoff: k, m, Q }).endring, andre = ["vann", "alu", "jern", "kobber"].filter(x => x !== k); return { type: "sim", sp: `Gi **${CV[k][1]}** så mye varme at temperaturen stiger med mellom **${Math.floor(e - (e > 20 ? 3 : 1))} og ${Math.ceil(e + (e > 20 ? 3 : 1))} grader**.`, sim: "varmekapasitet", start: { stoff: r.av(andre), m, Q: 0 }, maal: { endring: [Math.floor(e - (e > 20 ? 3 : 1)), Math.ceil(e + (e > 20 ? 3 : 1))], kapasitet: [SIM.varmekapasitet.verdi({ stoff: k, m, Q }).kapasitet - 1, SIM.varmekapasitet.verdi({ stoff: k, m, Q }).kapasitet + 1] }, riktige: { stoff: k, Q }, losning: `Med ${m} kg ${CV[k][1]} og ${Q} kJ stiger temperaturen med omtrent ${tall(runde(e, 0))} grader. Vann trenger mye varme for hver grad. Metallene trenger lite.`, hint: "Velg stoffet først. Skru så opp varmen til tallet passer." }; }
  const a = r.av(["vann", "olje", "alu", "jern", "kobber"]), b = r.av(["vann", "olje", "alu", "jern", "kobber"].filter(x => x !== a)), h = CV[a][0] < CV[b][0] ? a : b, l = h === a ? b : a; return { type: "valg", sp: `1 kg **${CV[a][1]}** og 1 kg **${CV[b][1]}** har samme temperatur og får like mye varme. Hvilket stoff blir varmest?\n\n${stor1(CV[a][1])} trenger ${tall(CV[a][0])} kJ per kg og grad, ${CV[b][1]} trenger ${tall(CV[b][0])} kJ.`, valg: [stor1(CV[a][1]), stor1(CV[b][1]), "De blir like varme"], svar: stor1(CV[h][1]), losning: `**${stor1(CV[h][1])}** trenger minst varme for hver grad, så temperaturen stiger mest. ${stor1(CV[l][1])} trenger mer.`, hint: "Lite varme per grad betyr at det går fort å bli varm." };
};
/* Avkjøling: to kopper */
const kjolQ = (r, n) => { const s = r.hel(80, 90), a = [s], b = [s]; for (let i = 1; i < 5; i++) { a.push(Math.round(20 + (a[i - 1] - 20) * .72)); b.push(Math.round(20 + (b[i - 1] - 20) * .88)); } const f = F.tabell([["Minutter", "0", "10", "20", "30", "40"], ["Kopp A (°C)", ...a.map(String)], ["Kopp B (°C)", ...b.map(String)]]), v = n < 3 ? r.hel(1, 2) : n === 3 ? r.hel(1, 3) : r.hel(3, 4); if (v === 1) return { type: "valg", sp: "To like kopper kakao står i et rom. Den ene har ull rundt seg. Hvilken?", fig: f, valg: ["Kopp A", "Kopp B", "Det kan vi ikke si noe om"], svar: "Kopp B", losning: `Kopp B har kjølnet minst: fra ${b[0]} til ${b[4]} °C. Ulla holder på stillestående luft, som leder varme dårlig.`, hint: "Hvilken kopp mister varmen saktest?" }; if (v === 2) { const k = r.av(["A", "B"]), l = k === "A" ? a : b; return { type: "tall", sp: `Hvor mange grader kjølnet **kopp ${k}** på 40 minutter?`, fig: f, svar: l[0] - l[4], enhet: "grader", losning: `${l[0]} − ${l[4]} = **${l[0] - l[4]} grader**`, hint: "Første tall minus siste tall." }; } if (v === 4) { const k = r.av(["A", "B"]), l = k === "A" ? a : b, q = k === "A" ? .72 : .88, sv = Math.round(20 + (l[4] - 20) * q), lin = l[4] - (l[0] - l[1]), g = [...new Set([lin < sv - 3 ? lin : sv - 12, l[4] + 6, 20 - r.hel(2, 6)])].filter(x => Math.abs(x - sv) > 1); return { type: "valg", sp: `Rommet er **20 °C**. Hva er den beste gjetningen for **kopp ${k}** etter **50 minutter**?`, fig: f, svar: `${sv} °C`, feil: g.map(x => `${x} °C`), losning: `Kopp ${k} går fra ${l[3]} til ${l[4]} °C på de siste ti minuttene. Den kjølner litt saktere for hver gang, så **${sv} °C** passer best. Den kan aldri bli kaldere enn rommet.`, hint: "Hvor mye kjølnet den de siste ti minuttene? Går det fortere eller saktere etter hvert?" }; } return { type: "valg", sp: "Begge koppene kjølner **raskest i starten**. Hvorfor?", fig: f, svar: "Forskjellen til lufta er størst da", feil: r.trekk(["Kakaoen har mest vann i starten", "Koppen er tyngst i starten", "Varmen blir brukt opp etter hvert", "Lufta er kaldest i starten"], 3), losning: "Jo større forskjell det er i temperatur, jo raskere går varmen. Når koppen nærmer seg romtemperaturen, går det nesten ikke varme lenger.", hint: "Sammenlign temperaturen i koppen og i rommet i starten og på slutten." }; };
Object.assign(FIG, {
  termo8: () => F.bilde("termos"), leder: () => F.tabell([["Stoff", "Leder varme (W/m per grad, omtrent)"], ["kobber", "400"], ["stål", "50"], ["glass", "1"], ["vann", "0,6"], ["tre", "0,15"], ["ull", "0,04"], ["luft som står stille", "0,025"]]),
  kelvinT: () => F.termometer(-18, { min: -30, maks: 30 })
});
lag({
  id: "nf8-varme", kap: "Energi og krefter", navn: "Varme og temperatur", ikon: "🌡️", om: "Hvorfor ull varmer, metall kjennes kaldt, og termosen virker.",
  forklar: () => [
    { t: "Ta på et bordbein av metall og en treplate i samme rom. Metallet kjennes mye kaldere. Men mål dem, og du får **samme temperatur**! Hvordan kan det ha seg? Svaret handler om forskjellen på varme og temperatur." },
    { t: "**Temperatur** forteller hvor mye partiklene beveger seg i gjennomsnitt. **Varme** er energi som flytter seg fra noe varmt til noe kaldere. Still på temperaturen, og se på partiklene. Hva skjer når du går helt ned til null kelvin?", f: F.sim("kelvin", { T: 290 }) },
    { t: "En bitteliten gnist kan ha over 1000 grader, men den klarer ikke å varme opp en kopp vann. Et badekar på 40 grader kan varme deg i en time. Gnisten har høy temperatur, men få partikler. Badekaret har lavere temperatur, men mye mer **energi** til sammen." },
    { t: "Varme sprer seg på tre måter. Den første er **varmeledning**: Partiklene dytter på naboene sine. Metaller leder godt, og tre, ull og stillestående luft leder dårlig. Metallet kjennes kaldt fordi det leder varmen **bort fra hånda di** så fort!", f: F.bilde("varmeledning", { utforsk: true }) },
    { t: "Den andre er **konveksjon** (varmestrøm). Varm luft eller varmt vann utvider seg, får mindre tetthet og stiger. Kaldt synker og tar plassen. Mange sier at «varme stiger», men det er den varme *lufta* som stiger. I faste stoffer er det ingen konveksjon.", f: F.bilde("konveksjon", { utforsk: true }) },
    { t: "Den tredje er **varmestråling**. Den trenger ikke noe stoff å gå gjennom. Slik får vi varme fra sola, tvers gjennom et tomt verdensrom. Mørke, matte flater tar opp mye stråling, og blanke flater speiler den tilbake.", f: F.bilde("varmestraling", { utforsk: true }) },
    { t: "Termosen stopper alle tre. Finn ut hvilken del som stopper hva. Virker den også for kald saft?", f: F.bilde("termos", { utforsk: true }) },
    { t: "Ulike stoffer trenger ulik mengde varme for å bli én grad varmere. Gi det samme til vann og jern. Hva ser du? Vann har stor **varmekapasitet**. Derfor er det mildere vintre ved kysten enn i innlandet: Havet gir fra seg varme hele vinteren.", f: F.sim("varmekapasitet", { stoff: "vann", m: 1, Q: 20 }) },
    { t: "Ull og dun lager ikke varme. De holder på **luft som står stille**, og bremser varmen fra kroppen. En ulldott rundt en snøball gjør derfor at den smelter *saktere*!\n\n**Husk:** Varme går fra varmt til kaldt, aldri motsatt av seg selv. Tre måter: ledning, konveksjon og stråling. «Kulde» som kommer inn, er egentlig varme som går ut." }
  ],
  V: { Q: 3, I: 2.4, S: 1.6 }, X: [[2.4, 1, 5, varmQ], [1.4, 1, 5, kjolQ]],
  S: [{ n: [1, 5], sp: "Hvordan sprer varmen seg her?", k: ["Ledning", "Konveksjon", "Stråling"], hint: "Partikler som dytter, stoff som strømmer, eller stråling som ikke trenger noe stoff?", t: `0 # skaftet på en metallskje i varm suppe blir varmt
0 # du brenner hånda på en varm stekepanne
0 # du blir kald i rumpa av å sitte på en stein
0 # en isbit smelter på en metallplate
1 # varm luft stiger over en panelovn
1 # vannet i en gryte går rundt og rundt
1 # det trekker kaldt ned fra et gammelt vindu
1 # en varmluftsballong stiger
1 # havstrømmer frakter varmt vann nordover
2 # sola varmer ansiktet ditt en kald dag
2 # du blir varm foran bålet, men kald på ryggen
2 # en svart bil blir varmere enn en hvit i sola
2 # et kamera som ser varme, viser folk i mørket` }, { n: [2, 5], sp: "Leder dette varme **godt** eller **dårlig**?", k: ["Godt", "Dårlig"], antall: 5, hint: "Metaller har elektroner som kan bevege seg fritt.", t: `0 # kobber
0 # aluminium
0 # jern
0 # sølv
1 # ull
1 # tre
1 # luft som står stille
1 # isopor
1 # kork
1 # dun` }],
  B: `1 # temperatur # hvor mye partiklene beveger seg i gjennomsnitt
1 # varme # energi som går fra noe varmt til noe kaldere
1 # isolasjon # noe som bremser varmen
2 # varmeledning # partikler dytter på naboene og sender energien videre
2 # konveksjon # varm luft eller væske strømmer og tar varmen med seg
2 # varmestråling # varme som går uten noe stoff imellom
3 # det absolutte nullpunkt # den laveste temperaturen som er mulig, −273 °C
3 # kelvin # temperaturskala som starter ved det kaldeste som er mulig
4 # varmekapasitet # hvor mye varme et stoff trenger for å bli én grad varmere
4 # likevekt # to ting har fått samme temperatur, og varmen har sluttet å gå`,
  K: `1 # Sorter fra **kaldest** til **varmest**. # flytende nitrogen|en fryser|kroppen din|kokende vann|glødende lava # Omtrent −196, −18, 37, 100 og 1100 °C.
2 # Slik går konveksjonen i en gryte. # Plata varmer bunnen av gryta|Vannet nederst blir varmt|Vannet utvider seg og stiger|Vannet kjøles øverst|Vannet synker ned igjen # Slik går det rundt til alt er varmt.
3 # Sorter fra **kaldest** til **varmest**. # 0 K|−100 °C|200 K|0 °C|300 K # I celsius: −273, −100, −73, 0 og 27.
4 # Sorter stoffene etter hvor godt de leder varme, **dårligst** først. # luft som står stille|tre|glass|stål|kobber # Derfor er vinduer med to glass og luft eller gass mellom mye bedre enn ett.`,
  Y: `1 # Varme går alltid av seg selv fra det [varme|kalde] til det [kalde|varme]. # Isbiten gir ikke kulde til saften. Saften gir varme til isen.
2 # Når lufta over ovnen blir varm, tar den [større|mindre] plass, får mindre [tetthet|temperatur] og stiger. # Kald luft synker og tar plassen.
3 # Ull holder deg varm fordi den holder på [stillestående luft|varme fra sauen|vann], som leder varme [dårlig|godt]. # Våt ull varmer dårligere, men bedre enn våt bomull.
4 # Metall og tre i samme rom har [samme|ulik] temperatur, men metallet kjennes kaldere fordi det [leder varme bort fra hånda|gir fra seg kulde|er tyngre]. # Hånda er ikke et termometer. Den merker hvor fort den mister varme.`,
  P: `1 # Varme og temperatur er to ulike ting. # Varme og temperatur betyr det samme.
1 # Når du åpner døra om vinteren, går varmen ut. # Når du åpner døra om vinteren, går kulden inn og jager varmen.
2 # En ulljakke bremser varmen fra kroppen. # En ulljakke lager varme.
2 # Varm luft stiger fordi den har mindre tetthet. # Varme veier mindre enn kulde.
3 # Varmestråling kan gå gjennom tomt rom. # All varme trenger luft for å spre seg.
4 # En stor isblokk kan ha mer termisk energi enn en kopp kokende vann. # Det som har høyest temperatur, har alltid mest energi.
5 # Det finnes ingen temperatur under 0 K. # Det går an å kjøle noe ned så mye man vil.`,
  I: [{ b: "termos", n: [1, 5], ei: { blank: "vakuum" }, d: `1 # kork # korken # hindrer varm luft og damp i å slippe ut
1 # drikke # den varme drikken # holder seg varm i mange timer
2 # vakuum # tomrommet # stopper ledning og konveksjon, for der er det nesten ingen partikler
2 # blank # den blanke veggen # speiler varmestrålingen tilbake` }, { b: "varmeledning", n: [1, 4], d: `1 # varm # den varme enden # har partikler som vibrerer kraftig
1 # kald # den kalde enden # har partikler som vibrerer lite
2 # tre # trehåndtaket # leder varme dårlig, så du ikke brenner deg
2 # voks # voksen # smelter etter hvert som varmen kommer fram` }, { b: "konveksjon", n: [2, 4], d: `2 # opp # det varme vannet # har mindre tetthet og flyter opp
2 # ned # det kalde vannet # har større tetthet og synker
2 # plate # den varme plata # varmer vannet nærmest bunnen
3 # avkjol # vannet øverst # gir fra seg varme til lufta` }],
  Q: `1 # Hvilken vei går varmen når du holder en isbit? # fra hånda til isbiten # fra isbiten til hånda|begge veier like mye|den står stille # Hånda mister varme, og derfor kjennes det kaldt. # Hva er varmest?
1 # Hva skjer med partiklene i et stoff når temperaturen stiger? # De beveger seg mer # De blir større|De blir flere|De blir varme og røde # Det er selve betydningen av høyere temperatur. Hver partikkel er like stor som før. # Hva er temperatur et mål på?
2 # Hvorfor står en panelovn vanligvis lavt på veggen? # Varm luft stiger og blander seg i rommet # Den blir penere der|Kald luft stiger|Strømmen renner nedover # Under et vindu møter den dessuten den kalde lufta som synker. # Hvilken vei går varm luft?
2 # Hvorfor er kjøledelen i et gammelt kjøleskap øverst? # Kald luft synker og kjøler alt under # Varm luft synker|Maten på toppen er viktigst|Kulden stiger # Kald luft har større tetthet enn varm. # Hvilken vei går kald luft?
2 # Hvilken del av termosen stopper **varmestrålingen**? # de blanke veggene # korken|tomrommet~Stråling går fint gjennom tomt rom.|drikken # Blanke flater speiler strålingen tilbake. # Hva gjør et speil med lys? # termo8
3 # Du pakker en snøball i ull og legger den i stua ved siden av en uten ull. Hvilken smelter først? # den uten ull # den i ull~Ulla lager ikke varme.|de smelter likt|ingen av dem # Ulla bremser varmen som er på vei **inn** til snøballen. # Hvilken vei går varmen her?
3 # Hvor mange ganger bedre leder kobber varme enn stål? # omtrent 8 ganger # omtrent 350 ganger|omtrent 2 ganger|omtrent 80 ganger # 400 : 50 = 8. # Del det største tallet på det minste. # leder
3 # Hvorfor blir gjenstander i samme rom til slutt like varme? # Varmen går til forskjellen er borte # De er laget av de samme stoffene|Rommet lager varme til hver av dem|Temperaturen kan ikke endres inne # Når alt har samme temperatur, er det likevekt. # Når slutter varmen å gå fra det ene til det andre?
3 # Hvorfor varmer en tykk genser mindre når det blåser rett gjennom den? # Vinden bytter ut den varme lufta i den # Vinden gjør ulla tyngre|Vinden er alltid kaldere enn lufta|Ulla slutter å virke ute # Det er den stillestående lufta som isolerer. En vindjakke utenpå holder den på plass. # Hva er det i genseren som isolerer?
4 # Hvorfor er vintrene mildere i Bergen enn i innlandet på samme breddegrad? # Havet lagrer mye varme og gir den fra seg sakte # Havet er salt og fryser ikke|Det er kortere vei til sola|Fjellene lager varme # Vann har stor varmekapasitet. Vind og havstrømmer frakter varmen inn over kysten. # Hvem av vann og stein trenger mest varme per grad?
4 # Et vindu med to glass isolerer mye bedre enn ett. Hva er den viktigste grunnen? # Gassen mellom glassene står stille og leder dårlig # Glasset er dobbelt så tungt|Lyset kommer ikke gjennom|Glass leder varme godt # Er mellomrommet for stort, begynner gassen å strømme, og da virker det dårligere. # Hva er det mellom glassene? # leder
4 # 200 g vann på 80 °C blandes med 100 g på 20 °C. Hva blir temperaturen? # 60 °C # 50 °C~Det hadde vært riktig med like mye av hver.|100 °C|40 °C # Det er dobbelt så mye varmt vann, så temperaturen havner nærmest 80. (200 · 80 + 100 · 20) : 300 = 60. # Vil svaret ligge nærmest 80 eller 20?
4 # En skje av metall og en av tre står i varm suppe. Etter litt er metallskaftet varmt og treskaftet kaldt. Hva viser det? # Metall leder varme bedre enn tre # Metall lager varme|Tre har ingen partikler|Suppa er varmest ved metallskjeen # I metallet kan også elektronene frakte energien. # Hvordan kom varmen opp til skaftet?
5 # På månen er det ikke luft. En varm stein ligger på bakken i skyggen. Hvordan mister den varme? # ved stråling og litt ledning til bakken # bare ved konveksjon|den mister ikke varme|ved at varmen stiger opp # Uten luft er det ingen konveksjon. # Hvilke av de tre måtene trenger ikke luft?
5 # Vann på 0 °C og is på 0 °C har samme temperatur. Likevel kjøler isen saften bedre. Hvorfor? # Det går mye varme med til å smelte isen # Isen er alltid mye kaldere|Isen er lettere|Isen gir fra seg kulde # Partiklene må løsnes fra hverandre, og det krever energi uten at temperaturen stiger. # Hva må skje med isen før den kan bli varmere?
5 # I et forsøk smelter en isbit raskere på en metallplate enn på en treplate, men metallplata kjennes kaldest. Hva er forklaringen? # Metallet leder varme raskt til isen, og fra hånda # Metallplata er varmest|Treplata er kaldest|Isen liker metall best # Begge platene har romtemperatur. Metallet leder varme raskt, uansett om det er til isen eller fra hånda di. # Hvilken vei går varmen i hvert av tilfellene?`,
  rask: `Varme går fra … # varmt til kaldt # kaldt til varmt|lett til tungt|lavt til høyt
0 °C i kelvin # 273 K # 0 K|100 K|−273 K
Varme uten stoff imellom # stråling # ledning|konveksjon|friksjon
Varm luft … # stiger # synker|står stille|fryser
Leder varme best # kobber # tre|ull|luft
Isolerer best # stillestående luft # jern|vann|glass
Partikler som dytter # ledning # stråling|konveksjon|fordamping
Stoff som strømmer # konveksjon # ledning|stråling|isolasjon
Kaldest mulig # −273 °C # −100 °C|−1000 °C|−40 °C
Stor varmekapasitet # vann # jern|kobber|luft`
});

}
