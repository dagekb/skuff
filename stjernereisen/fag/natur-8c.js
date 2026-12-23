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
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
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
  if (r.sjanse(.55)) { const A = r.av([20, 25, 40, 50, 100, 200]), a = r.trekk([0, 1, 2, 3, 4, 5, 6, 7, 8], 4), s = a.reduce((x, y) => x + y, 0), m = s / 4; if (s % 2) return tellQ(r, n); return { type: "tall", sp: `Du teller løvetann i fire tilfeldige ruter på **1 m²**: **${og(a.map(String))}**. Plenen er **${A} m²**. Omtrent hvor mange løvetann er det på hele plenen?`, svar: m * A, losning: `Gjennomsnitt: ${a.join(" + ")} = ${s}, og ${s} : 4 = ${tall(m)} per m².\n${tall(m)} · ${A} = **${tall(m * A)}** løvetann, omtrent.`, hint: "Finn gjennomsnittet for én rute først. Gang så med arealet." }; }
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
1 # trær som gir skygge og ly # Skyggen kommer fra noe levende. Selve lysmengden måles som en abiotisk faktor.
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
2 # I en næringskjede peker pilene fra [maten til den som spiser|den som spiser, til maten]. De viser hvor [energien|solen|vannet] går. # Energien går fra gresset og inn i haren.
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
2 # nedbrytere # nedbryterne # gjør døde planter og dyr om til næring i jorda` }, { b: "naeringsnett", n: [2, 5], d: `2 # gress # gresset # er produsent og blir spist av hare og mus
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
3 # Hvorfor har varmt vann færre ørreter, når ørret liker å spise mye? # Varmt vann holder på mindre oksygen # Varmt vann er tyngre|Maten koker bort|Ørreten smelter # Ørreten puster med gjeller og trenger oksygenrikt vann. # Tenk på hva fisk får ut av vannet i tillegg til mat.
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
  bokser: () => F.tabell([["Tett boks i lys", "CO₂ etter 1 time"], ["plante", "synker"], ["mus", "øker"], ["plante i mørket", "øker"], ["tom boks", "uendret"]])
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
4 # begrensende faktor # det det er minst av, og som setter farten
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
2 # sukker # sukkeret # er energien planten lagrer` }, { b: "bladsnitt", n: [2, 5], d: `2 # palisade # palisadecellene # har flest grønnkorn og fanger mest lys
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
Gass du puster ut mer av # karbondioksid # oksygen|nitrogen|argon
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
  if (v === 2) { const l = [...new Set([1, 2, 3].map(k => r.hel(0, 5)))], [c, z] = CO2AAR[r.hel(0, 6)]; return { type: "valg", sp: `Hva var mengden karbondioksid i lufta i **${c}**, omtrent?`, fig: co2fig(), svar: `${z} ppm`, feil: r.trekk(CO2AAR.filter(p => p[0] !== c && Math.abs(p[1] - z) > 20).map(p => `${p[1]} ppm`), 3), losning: `Kurven viser omtrent **${z} ppm** i ${c}. Ppm betyr milliondeler: ${z} av en million molekyler er CO₂.`, hint: "Gå rett opp fra året til kurven, og så rett bort til tallene på siden." }; }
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
0 # karbondioksid blir pumpet ned i en gammel brønn under havbunnen # Der kan det lagres i tett stein.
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
  if (v === 1) return { type: "valg", sp: `Hva heter **${x.no}** på nordsamisk?`, svar: x.s, feil: a.map(y => y.s), losning: `${stor1(x.no)} heter **${x.s}**. Giđđa er vår, geassi er sommer, čakča er høst og dálvi er vinter. De fire andre er satt sammen av to av dem.`, hint: "De fire årstidene imellom er satt sammen av to ord: først den som går, eller den som kommer." };
  if (v === 2) return { type: "valg", sp: `Hva er typisk for reindriften i **${x.s}** (${x.no})?`, svar: x.hva, feil: a.map(y => y.hva), losning: `**${stor1(x.s)}**, ${x.naar}: ${pkt(x.hva)} Tidene varierer med hvor i landet det er, og med været.`, hint: "Hva trenger reinen på denne tiden av året?" };
  if (v === 3) { const st = r.hel(0, 7), l = [0, 1, 2, 3].map(i => AR8[(st + i) % 8]); return { type: "rekke", sp: `Sett årstidene i rekkefølge. Start med **${l[0].no}**.`, svar: l.map(y => y.no), losning: l.map(y => `${stor1(y.no)} (${y.s}): ${y.naar}`).join("\n"), hint: "De åtte årstidene er de fire vanlige med én mellom hver." }; }
  const l = r.trekk(AR8, 4); return { type: "par", sp: "Hva skjer i hvilken årstid?", par: l.map(y => [stor1(y.no), y.hva]), losning: l.map(y => `**${stor1(y.no)} (${y.s}):** ${pkt(y.hva)}`).join("\n") };
};
const SNO = R(`guohtun # hvor lett reinen kommer til beitet under snøen
čearga # snø som vinden har pakket hard
cuoŋu # hard skare om våren som bærer folk og dyr
seaŋáš # løs, kornete snø nederst mot bakken
muohta # snø`).map(([s, f]) => ({ s, f }));
const snoQ = (r, n) => { const x = r.av(SNO), a = r.trekk(SNO.filter(y => y !== x), 3); if (r.sjanse(.35)) { const l = r.trekk(SNO, 4); return { type: "par", sp: "Hva betyr de nordsamiske ordene?", par: l.map(y => [y.s, y.f]), losning: l.map(y => `**${y.s}:** ${pkt(y.f)}`).join("\n") }; } return r.sjanse(.5) ? { type: "valg", sp: `Hva betyr det nordsamiske ordet **${x.s}**?`, svar: x.f, feil: a.map(y => y.f), losning: `**${x.s}** betyr: ${pkt(x.f)} Ett kort ord sier det vi må bruke en hel setning på norsk til å forklare.`, hint: "Muohta er det vanlige ordet for snø. De andre forteller noe mer." } : { type: "valg", sp: `Hvilket nordsamisk ord betyr «${x.f}»?`, svar: x.s, feil: a.map(y => y.s), losning: `**${x.s}** er riktig.`, hint: "Husk forklaringen: Cuoŋu bærer deg, čearga er laget av vind." }; };
/* Bæreevne på beite med enkle tall */
const beiteQ = (r, n) => { const v = r.hel(1, 3); if (v === 1) { const d = r.av([2, 3, 4]), f = r.hel(2, 9) * 100, dag = r.av([10, 20, 30]); return { type: "tall", sp: `En rein spiser omtrent **${d} kg** tørr lav om dagen om vinteren. Hvor mange **tonn** trenger en flokk på **${f} rein** i **${dag} dager**?`, svar: runde(d * f * dag / 1000, 1), enhet: "tonn", losning: `${d} · ${f} · ${dag} = ${tall(d * f * dag)} kg = **${tall(d * f * dag / 1000)} tonn**`, hint: "Regn ut for én dag først. 1000 kg er 1 tonn." }; } if (v === 2) { const a = r.av([25, 30]), dekke = r.hel(2, 4) * 10; return { type: "tall", sp: `Lav vokser sakte. Et nedslitt lavbeite trenger omtrent **${a} år** på å ta seg opp igjen. Hvor mange år har det igjen hvis **${dekke} %** av tiden er gått?`, svar: runde(a * (100 - dekke) / 100, 1), enhet: "år", losning: `${100 - dekke} % av ${a} år er ${tall((100 - dekke) / 100)} · ${a} = **${tall(runde(a * (100 - dekke) / 100, 1))} år**. Derfor er det viktig å flytte flokken før beitet er slitt ned.`, hint: "Hvor mange prosent er igjen?" }; } const tot = r.hel(3, 9) * 100, pr = r.av([5, 10, 20, 25]); return { type: "tall", sp: `En siida har **${tot} rein**. **${pr} %** av dem er okser. Hvor mange okser er det?`, svar: tot * pr / 100, losning: `${pr} % av ${tot} = ${tot} : 100 · ${pr} = **${tot * pr / 100}** okser.`, hint: "Finn 1 % først ved å dele på 100." }; };
lag({
  id: "nf8-samisk", kap: "Økosystemet", navn: "Samisk kunnskap om naturen", ikon: "🦌", om: "Åtte årstider, snøens språk og naturen som skal vare.",
  forklar: () => [
    { t: "Hvordan vet du om isen er trygg, eller om reinen finner mat under snøen? Samene har levd av naturen i Sápmi i flere tusen år og har samlet svært nøyaktig kunnskap om vær, dyr og planter. På nordsamisk heter denne overførte kunnskapen **árbediehtu**. Den er levende: Den brukes, prøves og fornyes hver dag." },
    { t: "Kunnskapen blir lært ved å **være med**. Barn og unge er med på vidda, fjorden og elva, og de voksne forteller. Språket er en del av kunnskapen. Det finnes flere samiske språk, blant annet nordsamisk, lulesamisk og sørsamisk. Her bruker vi mest nordsamiske ord. Mange samer driver ikke med rein. De kan være fiskere, bønder, lærere, leger eller programmerere." },
    { t: "I reindriften deles året tradisjonelt i **åtte** årstider, ikke fire. Trykk på dem. Hva er det som bestemmer når en ny årstid begynner: kalenderen eller naturen?", f: F.bilde("arstider8", { utforsk: true }) },
    { t: "Hvorfor åtte? Fordi reinen trenger forskjellig **beite** gjennom året: lav om vinteren, spirer om våren og gress, urter og sopp om sommeren og høsten. Flokken flytter seg etter maten. Da får beitet hvile og kan vokse opp igjen. Her er et år i reindriften.", f: F.bilde("reindrift", { utforsk: true }) },
    { t: "**Snø** er ikke bare snø. Et eget ord for hver type er like nyttig som fagord i kjemien:", f: F.tabell([["Ord", "Betydning"], ["čearga", "vindpakket, hard snø"], ["cuoŋu", "skare som bærer"], ["seaŋáš", "løs, kornete snø mot bakken"], ["guohtun", "hvor lett reinen når beitet"]]) },
    { t: "**Guohtun** er et ord som rommer et helt økosystem: snølagene, isen, laven og reinen. Regner det på snøen om vinteren og så fryser, kan det legge seg is over laven. Da kommer ikke reinen fram til maten, selv om det er nok av den. I 2010-årene begynte forskere og reindriftsutøvere å sammenligne samiske snøord med den internasjonale klassifiseringen av snø. De fant at begge måtene å vite på utfyller hverandre." },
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
4 # sennegress # tørket gress som isolerer i skaller og holder føttene varme`,
  K: `1 # Sett årstidene i rekkefølge. Start med vinter. # vinter|vårvinter|vår|vårsommer|sommer # Mellom hver av de fire vanlige årstidene er det én til.
2 # Slik blir det vanskelig vinterbeite. # Det legger seg snø på laven|Det blir mildt og regner|Vannet trekker ned i snøen|Det blir kaldt, og vannet fryser til is|Reinen kommer ikke gjennom til laven # Oftere vekslinger mellom mildt og kaldt gir oftere slike vintre.
3 # Slik tar man vare på et lavbeite. # Flokken beiter vinterlaven|Flokken flytter i god tid|Laven får ligge i fred|Laven vokser sakte opp igjen|Flokken kan komme tilbake en senere vinter # Lav vokser bare noen få millimeter i året.`,
  Y: `1 # I samisk tradisjon deles året ofte i [åtte|fire|tolv] årstider, som følger [naturen|kalenderen|månen]. # Når snøen bærer, er det vårvinter, uansett dato.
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
  Q: `1 # Hva er **árbediehtu**? # overført kunnskap som brukes og prøves # en samisk rett med reinkjøtt|en årstid mellom vår og sommer|en lov fra 1800-tallet # Ordet er nordsamisk og kan oversettes med «arvet kunnskap». # Bediehtu ligner på et ord for viten.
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
Antall årstider # åtte # fire|seks|tolv
Vintermat for rein # lav # gress|bær|sopp
Samarbeid om flokken # siida # meahcci|geassi|muohta`
});

}
