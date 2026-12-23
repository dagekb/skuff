/* Stjernereisen: naturfag, 7. trinn, tredje del (livet i naturen og nordområdet). Formatet står i OPPSKRIFT.md, og planen i plan/natur-7.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 7. trinn) ----------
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
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: pkt(d.om), feil: andre.map(y => pkt(y.om)), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 4.4, P: 1.5, B: 1.6, K: 1.3, Y: 1.4, S: 2, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 7, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
/* Datasett eleven skal finne sammenhengen i selv:
   { n: [fra, til], hva: "En klasse målte …", x: ["Temperatur", "°C"], y: ["Tid", "s"], xs: [tall eller navn], ys: […], sl: slingring, vis: "tabell" | "linje" | "soyler",
     q: "grad # spørsmål # svar # galt|galt # forklaring # hint", ut: true (kan få en måling som skiller seg ut), regn: false (ingen avlesning og forskjell) } */
const pent = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 2.5, 5, 10].map(q => q * p).find(q => q >= v - 1e-9); };
const enh = ([t, e]) => e ? `${t} (${e})` : t;
const punktgraf = (D, m) => {
  const Y1 = Math.max(...m), sy = pent(Y1 / 5), y1 = Math.ceil(Y1 / sy + .2) * sy, X1 = Math.max(...D.xs), sx = pent(X1 / 6);
  // Ender kurven nær x-aksen, gjøres aksen lengre, så navnet på den ikke havner oppå det siste punktet
  const x1 = Math.ceil(X1 / (m[m.length - 1] < .2 * y1 ? 1 - enh(D.x).length * .023 : 1) / sx - 1e-9) * sx;
  return F.graf({ x: [0, x1], y: [0, y1], steg: sx, stegY: sy, h: 250, xnavn: enh(D.x), ynavn: enh(D.y), linje: D.xs.slice(1).map((v, i) => ({ x1: D.xs[i], y1: m[i], x2: v, y2: m[i + 1], farge: "bla" })), punkt: D.xs.map((v, i) => ({ x: v, y: m[i], farge: "bla", d: 0 })) });
};
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true, enhet: enh(D.y) }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? tall(v) : v, tall(m[i])])]);
const dataQ = L => (r, n) => {
  const D = r.av(L.filter(x => n >= x.n[0] && n <= x.n[1])), Q = D.Q || (D.Q = lesQ(D.q)), d = (String(D.ys.find(v => v % 1) || "").split(".")[1] || "").length, rund = v => +v.toFixed(d), m = D.ys.map(v => rund(v + (D.sl ? r.des(-D.sl, D.sl, d) : 0)));
  const kan = Q.filter(q => q.n <= n && q.n >= n - 1), mer = kan.length ? kan : Q.filter(q => q.n <= n), hode = `${D.hva}\n\n`, e = D.y[1] || undefined, nv = v => typeof v === "number" ? `${tall(v)}${D.x[1] ? " " + D.x[1] : ""}` : /^[\d.]+$/.test(v) ? v : `«${v}»`, k = r.des(0, 1, 3);
  if (D.ut && n > 2 && k < .22) { const i = r.hel(1, m.length - 2), a = [...m], opp = r.sjanse(.5), sp = Math.max(...m) - Math.min(...m); a[i] = rund(m[i] + (opp || m[i] < sp * .7 ? 1 : -1) * sp * r.des(.55, .75, 2)); return { type: "valg", sp: hode + "Hvilken måling bør de sjekke på nytt?", fig: visData(D, a, "tabell"), svar: nv(D.xs[i]), feil: r.trekk(D.xs.filter((_, j) => j !== i), 3).map(nv), losning: `Målingen ved ${nv(D.xs[i])} er ${tall(a[i])}${e ? " " + e : ""}. Den passer ikke inn mellom de andre. Kanskje noe gikk galt? De bør måle på nytt og fortelle om det, ikke bare stryke tallet.`, hint: "Se om tallene følger et mønster. Hvilket tall bryter det?" }; }
  if (!mer.length || D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (!mer.length || n < 2 || k > .86) return { type: "tall", sp: hode + `Hvilket tall står i kolonnen **${D.y[0]}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
/* ---------- slutt på hjelperne ---------- */

/* ============================== LIVETS GRUPPER OG SÆRTREKK ============================== */
// Slektskapet som vei fra roten. Jo lenger to veier er like, jo nærmere i slekt.
const VEI = Object.fromEntries(Object.entries({
  "dyr virv amn patt": "hare elg ekorn mus sjiraff nise flaggermus elefant", "dyr virv amn patt rov": "rev ulv isbjorn gaupe oter", "dyr virv amn kryp ark fugl": "skjaere kongeorn pingvin stokkand lunde", "dyr virv amn kryp ark": "krokodille", "dyr virv amn kryp skjell": "hoggorm firfisle staalorm", "dyr virv amf": "frosk padde salamander", "dyr virv bein": "torsk laks sild gjedde", "dyr virv": "hai", "dyr ledd pan ins": "bie maur flue sommerfugl marihone", "dyr ledd pan krep": "krabbe hummer reke", "dyr ledd edd": "edderkopp flaatt", "dyr blot": "snegle blaaskjell blekksprut", "dyr pigg": "sjostjerne kraakebolle"
}).flatMap(([v, l]) => l.split(" ").map(a => [a, v.replace("virv amn", "virv fire amn").replace("virv amf", "virv fire amf").split(" ")])));
Object.assign(VEI, { steinsopp: ["sopp"], kantarell: ["sopp"], gran: ["plante", "fro", "bar"], furu: ["plante", "fro", "bar"], bjork: ["plante", "fro", "blomst"], blaklokke: ["plante", "fro", "blomst"], prestekrage: ["plante", "fro", "blomst"], bregne: ["plante"] });
const artNavn = k => (F.dyrinfo[k] ? F.dyrinfo[k].navn : F.plante.navn(k)).toLowerCase();
const likVei = (a, b) => { let i = 0; const x = VEI[a], y = VEI[b]; while (i < x.length && x[i] === y[i]) i++; return i; };
const lagTre = l => { const g = (l, i) => { if (l.length === 1) return l[0]; const k = new Map(); for (const a of l) { const n = VEI[a][i] || "-" + a; if (!k.has(n)) k.set(n, []); k.get(n).push(a); } if (k.size === 1) return g(l, i + 1); return [...k.values()].map(x => g(x, i + 1)); }; return g(l, 0); };
const TREFF = { patt: "pattedyr", rov: "rovdyr blant pattedyrene", fugl: "fugler", ark: "på greina med krokodiller og fugler", kryp: "på greina med krypdyr og fugler", skjell: "øgler og slanger", amn: "på greina med krypdyr, fugler og pattedyr", fire: "på greina til dyr med fire bein", virv: "virveldyr", bein: "beinfisker", ins: "insekter", krep: "krepsdyr", pan: "på greina med insekter og krepsdyr", ledd: "leddyr", blot: "bløtdyr", amf: "amfibier", pigg: "pigghuder", dyr: "dyr", edd: "edderkoppdyr", plante: "planter", fro: "planter med frø", bar: "bartrær", blomst: "blomsterplanter", sopp: "sopp" };
const treQ = (r, n) => {
  const alle = Object.keys(VEI), dyr = alle.filter(a => VEI[a][0] === "dyr" && (n > 2 || VEI[a][1] === "virv")), utv = n < 3 ? dyr : alle;
  for (let f = 0; f < 80; f++) {
    const x = r.av(utv), l = [x, ...r.trekk(utv.filter(a => a !== x), n < 3 ? 3 : 4)], m = l.slice(1).map(a => likVei(x, a)), maks = Math.max(...m);
    if (m.filter(v => v === maks).length !== 1 || maks < (n > 3 ? 1 : 2)) continue;
    const venn = l[1 + m.indexOf(maks)], felles = TREFF[VEI[x][maks - 1]], fig = F.artstre(lagTre(r.bland(l)), { egenskaper: false }), vis = n < 5 || r.sjanse(.4);
    return { type: "valg", sp: vis ? `Se på slektstreet. Hvem er nærmest i slekt med **${artNavn(x)}**?` : `Hvem av disse er nærmest i slekt med **${artNavn(x)}**? Tenk på kroppen, ikke på hvor den bor.`, ...(vis ? { fig } : {}), svar: artNavn(venn), feil: l.slice(1).filter(a => a !== venn).slice(0, 3).map(artNavn), losning: { t: `Begge er ${felles}. Det punktet der greinene deres møtes, ligger nærmest **nå**. Det er slik du leser et slektstre: Følg greinene bakover til de møtes.`, f: F.artstre(lagTre(l), { egenskaper: false, felles: [x, venn] }) }, hint: "Følg greina bakover fra den ene. Hvem møter du først?" };
  }
  return spm(nar(ARTQ, n), n, r);
};
/* Tabell med kjennetegn: hvem er det? */
const KT = [
  { n: 1, hode: ["", "Hud", "Puster med", "Formering"], r: [["fugl", "fjær", "lunger", "egg med hardt skall"], ["pattedyr", "hår eller pels", "lunger", "ungen drikker melk"], ["fisk", "som oftest skjell", "gjeller", "de fleste legger egg i vann"], ["amfibium", "fuktig og bar", "lunger og hud", "egg i vann uten skall"], ["krypdyr", "tørr med skjell", "lunger", "de fleste legger egg på land"]] },
  { n: 2, hode: ["", "Bein", "Antenner", "Vinger"], r: [["insekt", "6", "ett par", "de fleste har"], ["edderkoppdyr", "8", "ingen", "aldri"], ["krepsdyr", "10 eller flere hos mange", "to par", "aldri"], ["mangefoting", "svært mange", "ett par", "aldri"]] },
  { n: 3, hode: ["", "Cellekjerne", "Celler", "Lager egen mat"], r: [["bakterie", "nei", "én", "bare noen få"], ["dyr", "ja", "mange", "nei, spiser andre"], ["plante", "ja", "mange", "ja"], ["sopp", "ja", "som oftest mange", "nei, suger opp næring"], ["encellet alge", "ja", "én", "ja"]] },
  { n: 3, hode: ["", "Ekte røtter", "Sprer seg med", "Eksempel"], r: [["mose", "nei", "sporer", "bjørnemose"], ["bregne", "ja", "sporer", "einstape"], ["bartre", "ja", "frø i kongler", "furu"], ["blomsterplante", "ja", "frø i frukt eller nøtt", "eik"]] },
  { n: 4, hode: ["", "Skjelett", "Kropp", "Eksempel"], r: [["leddyr", "skall utenpå", "delt i ledd, bein med ledd", "krabbe"], ["bløtdyr", "ingen, men ofte skall", "myk", "blekksprut"], ["pigghud", "plater under huden", "fem like deler", "sjøstjerne"], ["nesledyr", "ingen", "to hudlag med nesleceller", "manet"], ["virveldyr", "ryggrad inni", "som oftest fire lemmer", "frosk"]] }
];
const kjennQ = (r, n) => { const T = r.av(KT.filter(t => t.n <= n + 1 && t.n >= Math.min(n - 2, 2))), x = r.av(T.r), i = T.r.indexOf(x), kol = r.trekk([1, 2, 3], n > 3 && T !== KT[2] ? 2 : 3).sort(), uteks = T.hode[3] === "Eksempel" ? [1, 2] : kol, fig = F.tabell([["Kjennetegn", "Hos den ukjente"], ...uteks.map(k => [T.hode[k], x[k]])]); if (r.sjanse(.55)) return { type: "valg", sp: "En forsker har funnet noe ukjent og fylt ut skjemaet. Hvilken gruppe hører det til?", fig, svar: stor1(x[0]), feil: r.trekk(T.r.filter(y => y !== x), 3).map(y => stor1(y[0])), losning: `**${stor1(x[0])}.** ${T.hode.slice(1).map((h, j) => `${h}: ${x[j + 1]}.`).join(" ")}`, hint: `Se på ${T.hode[uteks[0]].toLowerCase()} først.` }; const k = T === KT[2] ? 3 : r.av([1, 2]), andre = [...new Set(T.r.filter(y => y !== x).map(y => y[k]))].filter(v => v !== x[k]); if (andre.length < 2) return kjennQ(r, n); return { type: "valg", sp: `Hva passer i ruta for **${x[0]}**?`, fig: F.tabell([["Kjennetegn", stor1(x[0])], ...[1, 2, 3].map(j => [T.hode[j], j === k ? "**?**" : x[j]])]), svar: stor1(x[k]), feil: r.trekk(andre, Math.min(3, andre.length)).map(stor1), losning: `**${stor1(x[0])}.** ${T.hode.slice(1).map((h, j) => `${h}: ${x[j + 1]}.`).join(" ")}`, hint: "Tenk på et eksempel fra den gruppa." }; };
/* Særtrekk: grad # art # gruppe # særtrekk # hva det hjelper med # galt|galt (andre særtrekk som er tull for denne) */
const SERT = R(`1 # flaggermusa # pattedyr # finner insekter med ekko
1 # humla # insekt # fyller kurver på beina med pollen
1 # soldoggen # plante # fanger insekter på klissete blader
2 # hoggormen # krypdyr # lammer musa med gifttenner
2 # stålormen # krypdyr # kan slippe halen når noe griper den
2 # isbjørnen # pattedyr # har svart hud under den lyse pelsen
2 # rypa # fugl # blir hvit om vinteren, med tette fjær på føttene
3 # blekkspruten # bløtdyr # har tre hjerter og kan forandre farge
3 # torvmosen # plante # suger opp mange ganger sin egen vekt i vann
3 # sjøstjernen # pigghud # går på hundrevis av små sugeføtter
3 # reinen # pattedyr # har øyne som blir blå om vinteren
4 # laven # sopp og alge i samarbeid # kan leve på bare steinen
4 # meitemarken # leddorm # er både hunn og hann på en gang
4 # nebbdyret # pattedyr # legger egg, men gir ungene melk
5 # bjørnedyret # sin egen dyregruppe # tåler å tørke helt ut og våkne til liv igjen
5 # grønlandshaien # fisk # vokser så sakte at den trolig kan bli over 250 år
5 # korallen # nesledyr # bygger rev av kalk som mange andre arter bor i`).map(([n, a, g, s]) => ({ n: +n, a, g, s }));
const sertQ = (r, n) => { const l = SERT.filter(x => Math.abs(x.n - n) < 2), x = r.av(l), v = r.des(0, 1, 2); if (v < .4) { const feil = [...new Set(l.filter(y => y.g !== x.g).map(y => y.g))]; if (feil.length >= 3) return { type: "valg", sp: `**${stor1(x.a)}** ${x.s}. Hvilken gruppe hører den til?`, svar: stor1(x.g), feil: r.trekk(feil, 3).map(stor1), losning: `${stor1(x.a)}: ${x.g}. Et særtrekk kan være rart, men det er kroppen og slektskapet som bestemmer gruppa.`, hint: "Tenk på hvordan kroppen er bygd." }; } if (v < .7) return { type: "valg", sp: `Hva er et særtrekk hos **${x.a}**? ${/^sin egen/.test(x.g) ? "Den er i sin egen dyregruppe." : /samarbeid/.test(x.g) ? "Den er en sopp og en alge i samarbeid." : `Den hører til gruppa ${x.g}.`}`, svar: stor1(x.s), feil: r.trekk(l.filter(y => y !== x), 3).map(y => stor1(y.s)), losning: `${stor1(x.a)} ${x.s}. Slike særtrekk er tilpasninger til måten arten lever på.`, hint: "Hvor lever den, og hva trenger den der?" }; const t = r.trekk(l, 3); return { type: "par", sp: "Hvilket særtrekk hører til hvilken art?", par: t.map(y => [stor1(y.a), y.s]), losning: t.map(y => `${stor1(y.a)} ${y.s}.`).join("\n"), hint: "Begynn med den du er sikrest på." }; };
/* Latinske navn: samme slekt = samme første ord */
const LATIN = R(`kjøttmeis # Parus major
granmeis # Poecile montanus
løvmeis # Poecile palustris
rødrev # Vulpes vulpes
fjellrev # Vulpes lagopus
ulv # Canis lupus
isbjørn # Ursus maritimus
brunbjørn # Ursus arctos
lirype # Lagopus lagopus
fjellrype # Lagopus muta
storskarv # Phalacrocorax carbo
ravn # Corvus corax
kråke # Corvus cornix
skjære # Pica pica
laks # Salmo salar
ørret # Salmo trutta
røye # Salvelinus alpinus
hare # Lepus timidus
sørhare # Lepus europaeus
blåbær # Vaccinium myrtillus
tyttebær # Vaccinium vitis-idaea
bringebær # Rubus idaeus
molte # Rubus chamaemorus
hengebjørk # Betula pendula
vanlig bjørk # Betula pubescens
furu # Pinus sylvestris
hvitveis # Anemone nemorosa
gulveis # Anemone ranunculoides
blåveis # Hepatica nobilis`);
const latinQ = (r, n) => { const sl = x => x[1].split(" ")[0], par = r.trekk([...new Set(LATIN.map(sl))].filter(s => LATIN.filter(x => sl(x) === s).length > 1), 1)[0], to = r.trekk(LATIN.filter(x => sl(x) === par), 2), andre = r.trekk(LATIN.filter(x => sl(x) !== par), 6).filter((x, i, l) => l.findIndex(y => sl(y) === sl(x)) === i).slice(0, 3), alle = r.bland([to[1], ...andre]); return { type: "valg", sp: `**${stor1(to[0][0])}** heter *${to[0][1]}* på latin. Hvem av disse er i samme **slekt**?`, fig: F.tabell([["Art", "Latinsk navn"], ...alle.map(([a, b]) => [stor1(a), `*${b}*`])]), svar: stor1(to[1][0]), feil: andre.map(x => stor1(x[0])), losning: `Det første ordet er slekta. Både ${to[0][0]} og ${to[1][0]} heter *${par}*. ${stor1(andre[0][0])} heter *${andre[0][1]}* og er i en annen slekt.${andre.some(x => x[0].slice(-4) === to[0][0].slice(-4)) ? " Like norske navn betyr ikke alltid samme slekt." : ""}`, hint: "Se etter det samme første ordet." }; };
const ARTQ = lesQ(`1 # Hva er en **organisme**? # noe som lever # en maskin med motor|en stein i fjæra|en by med mange hus # En bakterie, et tre og et menneske er alle organismer.
1 # Hvem av disse er en **plante**? # torvmose # kantarell|reinlav|korall # Mosen lager egen mat med sollys. Kantarellen er en sopp, laven er sopp og alge sammen, og korallen er et dyr.`);
Object.assign(FIG, {
  dom: () => F.bilde("systematikk", { utforsk: true }), nest: () => F.artstre(lagTre(["torsk", "frosk", "hoggorm", "skjaere", "krokodille", "hare"]), { egenskaper: false, felles: ["skjaere", "krokodille"] }),
  bakt: () => F.bilde("bakterie", { navn: ["dna", "membran", "vegg"] }), lavB: () => F.plante("reinlav", { b: 170 }), sold: () => F.plante("soldogg", { b: 170 }), sjimp: () => rad([[F.dyr("hai", { b: 130 }), "hai (fisk)"], [F.dyr("spekkhogger", { b: 130 }), "spekkhogger (pattedyr)"]], 140),
  utenRygg: () => rad([[F.dyr("krabbe", { b: 100 }), "leddyr"], [F.dyr("blekksprut", { b: 100 }), "bløtdyr"], [F.dyr("sjostjerne", { b: 100 }), "pigghud"]], 100),
  gran7: () => rad([[F.plante("bjornemose", { b: 80 }), "sporer"], [F.plante("bregne", { b: 80 }), "sporer"], [F.plante("furu", { b: 80, del: "frukt" }), "frø i kongle"], [F.plante("eik", { b: 80, del: "frukt" }), "frø i nøtt"]], 80)
});
lag({
  id: "nf7-artsgrupper", kap: "Livet på jorda", navn: "Livets grupper og særtrekk", ikon: "🧬", om: "Fra bakterier til blekkspruter: hvem hører sammen, og hva gjør dem spesielle?",
  forklar: () => [
    { t: "Et menneske, ei bjørk og bakteriene i yoghurten har noe felles. Alle stammer fra det samme livet, som oppsto for over 3,5 milliarder år siden. Alt som lever, er én svær familie. Trykk på greinene.", f: FIG.dom() },
    { t: "Det første store skillet er inni cellene. **Bakterier** har ingen cellekjerne. Arvestoffet ligger fritt. Dyr, planter, sopp og alger har celler **med** kjerne.", f: FIG.bakt() },
    { t: "Gruppene ligger inni hverandre som esker. Haren er et pattedyr. Pattedyrene ligger i esken *virveldyr*, som ligger i esken *dyr*. Derfor har haren kjennetegn fra **alle** eskene: celler med kjerne, ryggrad og pels. En av de minste eskene heter **slekt**. Den er det første ordet i det latinske navnet. Blåbær og tyttebær er i samme slekt.", f: F.tabell([["Art", "Latinsk navn"], ["Blåbær", "*Vaccinium myrtillus*"], ["Tyttebær", "*Vaccinium vitis-idaea*"], ["Bringebær", "*Rubus idaeus*"]]) },
    { t: "De fleste dyr har **ikke** ryggrad. **Leddyr** har skall utenpå og bein med ledd: insekter, edderkoppdyr, krepsdyr og mangefotinger. **Bløtdyr** er myke, som snegler, skjell og blekkspruter. **Pigghuder** er bygd av fem like deler, som sjøstjernen.", f: FIG.utenRygg() },
    { t: "Slik leser du et slektstre: Følg to greiner **bakover** til de møtes. Der levde den siste felles stamfaren. Krokodillen er nærmere i slekt med skjæra enn med hoggormen! Det ser du på greinene, ikke på skjellene.", f: FIG.nest() },
    { t: "Likt utseende kan altså lure deg. En hai og en spekkhogger har finner og samme form, fordi begge må svømme fort. Men spekkhoggeren er i slekt med deg. Samme **løsning**, ulik familie.", f: FIG.sjimp() },
    { t: "Plantene er delt i grupper også. Moser og bregner sprer seg med **sporer**. Bartrær har **frø i kongler**, og blomsterplantene gjemmer frøene i en frukt eller en nøtt. Hver oppfinnelse gjorde det lettere å leve på tørre steder.", f: FIG.gran7() },
    { t: "Hver art har sine **særtrekk**. Soldoggen vokser på myra, der det er lite næring i jorda. Løsningen? Klissete blader som fanger insekter. Spør alltid: Hva hjelper dette særtrekket med?", f: FIG.sold() },
    { t: "Noen passer ikke helt i eskene. **Lav** er en sopp og en alge som lever sammen. **Virus** har ikke celler i det hele tatt, og de fleste biologer regner dem ikke som levende.\n\n**Husk:** celler først, så kroppen, så slektskapet. Utseende og bosted kan lure deg, men greinene på slektstreet gjør det ikke.", f: FIG.lavB() }
  ],
  rask: `Hvor mange bein har en edderkopp? # åtte # seks|ti|fire
Hvor mange bein har et insekt? # seks # åtte|ti|fire
Hvilken gruppe er frosken i? # amfibier # krypdyr|fisker|pattedyr
Hvilken gruppe er hoggormen i? # krypdyr # amfibier|fisker|leddyr
Hvilken gruppe er blekkspruten i? # bløtdyr # fisker|leddyr|pigghuder
Hvilken gruppe er krabben i? # krepsdyr # insekter|bløtdyr|fisker
Hvilken gruppe er flaggermusa i? # pattedyr # fugler|insekter|krypdyr
Hvilken gruppe er pingvinen i? # fugler # fisker|pattedyr|amfibier
Hva er en korall? # et dyr # en plante|en stein|en sopp
Hva er lav? # sopp og alge sammen # en mose|et dyr|en bakterie
Hva mangler bakterier? # cellekjerne # arvestoff|cellevegg|membran
Hva sprer mosen seg med? # sporer # frø|egg|kongler
Hvor sitter frøene til furua? # i kongler # i bær|i blomster|i nøtter
Hva har alle virveldyr? # ryggrad # pels|vinger|fire bein
Hva sier det første ordet i et latinsk navn? # slekta # arten|landet|størrelsen
Hvem er nærmest i slekt med fugler? # krokodiller # flaggermus|fluer|hoggormer`,
  Q: `1 # Hva er en **organisme**? # noe som lever # en maskin med motor|en stein i fjæra|en by med mange hus # En bakterie, et tre og et menneske er alle organismer.
1 # Hvem av disse er en **plante**? # torvmose # kantarell|reinlav|korall # Mosen lager egen mat med sollys. Kantarellen er en sopp, laven er sopp og alge sammen, og korallen er et dyr. # Hvem lager maten sin av sollys helt på egen hånd?
1 # Hvilke av disse er **dyr**? # korall|sjøstjerne|meitemark # kantarell|torvmose # Dyr må få mat ved å spise andre. Korallen sitter fast, men den fanger små dyr i vannet med armene sine. # Hvem må spise noe for å leve?
1 # Hva har en **bakterie** ikke? # en cellekjerne # arvestoff|en hinne rundt seg|noe som gir den energi # Arvestoffet ligger fritt inni cellen. Det er det viktigste skillet mot dyr og planter.
2 # Hvor finner vi **bakterier**? # nesten overalt # bare på syke mennesker|bare i skitt og søppel|bare i gammel mat # I jorda, i havet, i lufta og inni deg. De fleste gjør ingen skade, og mange er nyttige.
2 # Hva har alle **leddyr**? # skall utenpå og bein med ledd # fjær, nebb og to føtter|ryggrad og fire bein|finner, gjeller og skjell på kroppen # Insekter, edderkoppdyr, krepsdyr og mangefotinger er alle leddyr.
2 # Hva sprer en **bregne** seg med? # sporer # frø|kongler|nøtter # Sporene sitter som brune prikker under bladet. Bregnen er eldre enn blomstene på slektstreet.
2 # Hvorfor er en **korall** et dyr? # Den fanger mat og spiser den # Den kan svømme rundt i havet|Den har grønne blader|Den har røtter i bunnen # Hver korall består av mange små dyr med armer. I Norge finnes noen av verdens største korallrev i kaldt vann.
2 # Hva betyr det at gruppene ligger **inni hverandre**? # Alle pattedyr er også virveldyr # Alle virveldyr er også pattedyr|Ingen arter kan være i to grupper|Bare de største artene har grupper # Tenk på esker: en liten eske inni en større. Et pattedyr er i begge.
3 # Hvem er nærmest i slekt med en **hval**? # en flodhest # en hai|en laks|en sel # Det høres rart ut, men både DNA og fossiler viser det. Hvaler stammer fra dyr som levde på land. # Kan DNA fortelle mer enn formen på kroppen?
3 # Hvorfor er en **hai** en fisk, men ikke en spekkhogger? # Haien puster med gjeller, spekkhoggeren med lunger # Haien er grå, spekkhoggeren er svart og hvit|Haien er farlig, og spekkhoggeren er snill|Haien lever i sørlige hav, spekkhoggeren i nord # Spekkhoggeren gir dessuten ungen melk. Den er et pattedyr.
3 # Hva er **lav**? # en sopp og en alge som lever sammen # en slags mose som er helt tørr|en plante uten blader|en bakterie i store klumper # Algen lager sukker av sollys, og soppen gir feste og tar opp vann. Begge har nytte av det.
3 # Hvorfor er det flest **insekter** i verden av alle dyregruppene? # De er små og trenger lite mat og plass # De er de smarteste dyra som finnes|De lever lenger enn alle andre|De er de eneste som kan fly # Små dyr kan leve på steder der store ikke finner nok mat. Mange kan også fly, og de får mange unger på kort tid.
4 # Hvilket bevis er **sterkest** for at to arter er nær slekt? # likt DNA # at de har samme farge|at de spiser det samme|at de bor på samme sted # Farge og levemåte kan bli like uten slektskap. DNA avslører det.
4 # Hva gjør en **sopp** til en sopp og ikke en plante? # Den suger opp mat fra andre # Den vokser opp av bakken|Den kan bli svært stor|Den er ofte hvit eller brun # Soppen har ikke fotosyntese. Den må få næring fra dødt eller levende materiale.
4 # Pingviner har svømmeføtter, tett fjærdrakt og flate vinger. Hva forteller det? # Fugler kan ha særtrekk som passer til havet # Pingviner er i slekt med fiskene|Pingviner er halvt fisk og halvt fugl|Alle fugler stammer fra havet # Fjærene avslører at de er fugler. Vingene brukes til å svømme.
4 # Et ukjent dyr er mykt og har skall på ryggen og én fot. Hvilken gruppe er det i? # bløtdyr # leddyr|pigghuder|virveldyr # Snegler, skjell og blekksprut er bløtdyr. Blekkspruten har mistet skallet, men gruppa er den samme.
5 # Hvor kom oksygenet i lufta **først** fra? # bakterier i havet som brukte sollys # de første trærne på land|vulkaner som spydde ut oksygen|fisk som pustet det ut # De levde for over 2,5 milliarder år siden. I dag lager alger og planter det meste, omtrent halvparten av det i havet.
5 # Et dyr har ryggrad, legger egg og har tørre skjell. Et annet har ryggrad, legger egg og har fjær. Hvilken opplysning skiller dem **best**? # hudens overflate # at de har ryggrad|at de legger egg|at de lever på land # Fellestrekk kan ikke skille gruppene. Du må finne det som er **ulikt**.
5 # Forskere fant en art som legger egg **og** gir melk. Hva gjorde de? # Beholdt den blant pattedyrene, for melk og hår er viktigst # Lagde en ny gruppe for alle dyr med egg|Bestemte at melk er uviktig|Flyttet den til fuglene # Nebbdyret i Australia er et slikt dyr. Ingen kjennetegn er perfekte, men slektskapet er det samme.
5 # Hvorfor er **virus** et problem i systematikken? # De har ikke celler, og de kan ikke formere seg alene # De er for små til å bli tegnet|De finnes bare hos dyr|De har for mange bein # Et virus må inn i en celle for å lage flere av seg selv. De fleste biologer regner det derfor ikke som en organisme.`,
  P: `1 # En sopp er ikke en plante. # Sopp er planter uten blader.
1 # Bakterier er organismer. # Bakterier er bare døde partikler.
2 # Et pattedyr er alltid også et virveldyr. # Et pattedyr kan ikke være et virveldyr samtidig.
2 # Moser og bregner har ingen frø. # Alle planter har frø.
3 # En hval er nærmere i slekt med en flodhest enn med en hai. # En hval er nærmest i slekt med haien.
3 # Lav er to organismer som samarbeider. # Lav er en plante uten røtter.
4 # Fugler og krokodiller er nære slektninger. # Krokodiller er nærmere i slekt med hoggormer enn med fugler.
4 # Like tilpasninger kan komme uten slektskap. # To arter som ligner, er alltid nære slektninger.
5 # Virus har ikke celler. # Virus er de minste bakteriene.`,
  B: `1 # organisme # noe som lever
1 # særtrekk # noe som er spesielt for en art eller en gruppe
2 # leddyr # dyr med skall utenpå og bein med ledd
2 # bløtdyr # myke dyr som snegler og blekkspruter
2 # sporer # små celler moser og sopp sprer seg med
3 # cellekjerne # stedet i cellen der arvestoffet ligger
3 # pigghuder # dyr som sjøstjerner og kråkeboller
3 # lav # sopp og alge som lever sammen
4 # tilpasning # et særtrekk som hjelper arten der den lever
4 # stamfar # en art som andre arter har utviklet seg fra
5 # hovedgruppe # et stort kapittel i livets slektstre, som dyr eller planter`,
  K: `2 # Du finner et dyr du ikke kjenner. Hva er en god rekkefølge? # Se om det har ryggrad|Se på hud, bein og hvordan det puster|Finn riktig gruppe|Slå opp arten i en feltbok # Start med det store spørsmålet, og gå til det lille.
3 # Sett gruppene i rekkefølge, fra den største esken til den minste. # Dyr|Virveldyr|Pattedyr|Rovdyr|Rødrev # Hver eske ligger inni den forrige.
4 # Sett det i den rekkefølgen det kom i jordas historie, eldst først. # Bakterier|Alger i havet|Planter på land|Fisker får bein og går på land|Pattedyr # Livet begynte i havet. Dinosaurene kom før de fleste pattedyrene.`,
  Y: `1 # Dyr med ryggrad kalles [virveldyr|leddyr]. En [frosk|flue|krabbe] er et virveldyr.
2 # Moser og bregner sprer seg med [sporer|frø|kongler]. Furua har [frø i kongler|sporer under bladet].
3 # En bakterie har ingen [cellekjerne|arvestoff]. En sopp har [cellekjerne|fotosyntese], men lager ikke sin egen [mat|rot].
4 # Gruppene ligger inni [hverandre|havet]. Haren er et [pattedyr|fugl], og derfor også et [virveldyr|leddyr].`,
  S: [
    { n: [1, 3], sp: "Hvilken gruppe hører de til?", k: ["Dyr", "Planter", "Sopp"], hint: "Spiser den, lager den mat av sollys, eller suger den opp næring?", t: `0 # korall
0 # meitemark
0 # sjøstjerne
0 # humle
0 # blåskjell
1 # torvmose
1 # bregne
1 # soldogg
1 # furu
2 # kantarell
2 # gjær
2 # muggen på gammelt brød` },
    { n: [2, 5], sp: "Hvilken gruppe av dyr uten ryggrad?", k: ["Leddyr", "Bløtdyr", "Pigghuder"], hint: "Har den bein med ledd, er den myk, eller har den fem like deler?", t: `0 # krabbe
0 # maur
0 # edderkopp
0 # skolopender
0 # reke
1 # snegl
1 # blåskjell
1 # blekksprut
1 # kamskjell
2 # sjøstjerne
2 # kråkebolle
2 # slangestjerne` }
  ],
  I: [{ b: "systematikk", n: [1, 4], sp: "Hvilken gruppe er dette?", d: `1 # sopp # sopp # lager ikke egen mat og sprer seg med sporer
1 # planter # planter # lager mat av sollys
2 # dyr # dyr # må spise andre organismer
2 # bakterier # bakterier # er encellede og har ingen cellekjerne
4 # protister # protister # er en blandet gruppe med mange alger` }],
  V: { Q: 4 },
  X: [[2.2, 1, 5, treQ], [2.2, 1, 5, kjennQ], [2, 1, 5, sertQ], [1.4, 3, 5, latinQ]]
});

/* ============================== SAMSPILL I NATUREN ============================== */
const NETT7 = [
  { n: 1, navn: "skogen", niv: [["gress", "blabaer", "bjork"], ["mus", "hare", "larve"], ["rev", "kjottmeis"], ["gaupe", "hubro"]], pil: "gress>mus gress>hare blabaer>mus bjork>larve bjork>hare larve>kjottmeis mus>rev hare>rev mus>hubro hare>gaupe rev>gaupe" },
  { n: 1, navn: "fjellet", niv: [["gress", "blabaer", "reinlav"], ["lemen", "rype", "rein"], ["fjellrev", "kongeorn", "jerv"]], pil: "gress>lemen blabaer>rype gress>rein reinlav>rein lemen>fjellrev rype>fjellrev rype>kongeorn rein>jerv" },
  { n: 2, navn: "havet", niv: [["planteplankton"], ["dyreplankton"], ["lodde", "sild"], ["torsk", "lunde"], ["sel"], ["spekkhogger"]], pil: "planteplankton>dyreplankton dyreplankton>lodde dyreplankton>sild lodde>torsk sild>torsk lodde>lunde sild>lunde torsk>sel sild>spekkhogger sel>spekkhogger" },
  { n: 2, navn: "tareskogen", niv: [["sukkertare", "alger"], ["kraakebolle", "snegle"], ["krabbe", "torsk"], ["oter"]], pil: "sukkertare>kraakebolle sukkertare>snegle alger>snegle kraakebolle>krabbe snegle>krabbe krabbe>torsk krabbe>oter torsk>oter" }
].map(x => ({ ...x, pil: x.pil.split(" ").map(p => p.split(">")) }));
const VN7 = { gress: "gresset", blabaer: "blåbærlyngen", bjork: "bjørka", mus: "musa", hare: "haren", larve: "larvene", rev: "reven", kjottmeis: "kjøttmeisen", gaupe: "gaupa", hubro: "hubroen", reinlav: "reinlaven", lemen: "lemenet", rype: "rypa", rein: "reinen", fjellrev: "fjellreven", kongeorn: "kongeørna", jerv: "jerven", planteplankton: "planteplanktonet", dyreplankton: "dyreplanktonet", lodde: "lodda", sild: "silda", torsk: "torsken", lunde: "lunden", sel: "selen", spekkhogger: "spekkhoggeren", sukkertare: "sukkertaren", alger: "algene", kraakebolle: "kråkebollene", snegle: "sneglene", krabbe: "krabbene", oter: "oteren" };
const spiser = (N, x) => N.pil.filter(p => p[1] === x).map(p => p[0]), spisesAv = (N, x) => N.pil.filter(p => p[0] === x).map(p => p[1]), alleI = N => N.niv.flat().filter(Boolean);
const nettQ = (r, n) => {
  const N = r.av(NETT7.filter(x => x.n <= Math.max(1, n - 1) && (n < 3 || r.sjanse(.9)))), A = alleI(N), tegn = o => F.naeringsnett(N.niv, N.pil, o || {}), v = n < 2 ? r.av(["spiser", "teller"]) : n < 4 ? r.av(["spiser", "teller", "borte", "konk", "forst"]) : r.av(["borte", "konk", "forst", "kaskade", "borte"]);
  if (v === "spiser") { const x = r.av(A.filter(a => spiser(N, a).length)), s = spiser(N, x), feil = r.trekk(A.filter(a => !s.includes(a) && a !== x), 3); return s.length > 1 ? { type: "flervalg", sp: `Hva spiser **${VN7[x]}** i dette nettet?`, fig: tegn(), riktige: s.map(a => stor1(VN7[a])), feil: feil.map(a => stor1(VN7[a])), losning: { t: `Følg pilene bakover. De peker **til** den som spiser. ${stor1(VN7[x])} får energi fra ${og(s.map(a => VN7[a]))}.`, f: tegn({ lys: [x] }) }, hint: "Pilene går fra maten til den som spiser." } : { type: "valg", sp: `Hva spiser **${VN7[x]}** i dette nettet?`, fig: tegn(), svar: stor1(VN7[s[0]]), feil: feil.map(a => stor1(VN7[a])), losning: { t: `Pila går fra ${VN7[s[0]]} til ${VN7[x]}. ${stor1(VN7[x])} er avhengig av bare denne maten. Slike arter er ekstra sårbare.`, f: tegn({ lys: [x] }) }, hint: "Følg pilene bakover fra den som spiser." }; }
  if (v === "teller") { const x = r.av(A.filter(a => spisesAv(N, a).length > (n < 2 ? 0 : 1)) ), s = spisesAv(N, x); return { type: "tall", sp: `Hvor mange arter i nettet spiser **${VN7[x]}**?`, fig: tegn(), svar: s.length, enhet: s.length === 1 ? "art" : "arter", losning: { t: `Det går ${s.length === 1 ? "én pil" : `${tallord(s.length)} piler`} ut fra ${VN7[x]}: til ${og(s.map(a => VN7[a]))}.`, f: tegn({ lys: [x] }) }, hint: "Tell pilene som går ut fra den." }; }
  if (v === "konk") { const par = []; for (const a of A) for (const b of A) if (a < b && spiser(N, a).some(x => spiser(N, b).includes(x))) par.push([a, b]); if (par.length) { const [a, b] = r.bland(r.av(par)), felles = spiser(N, a).filter(x => spiser(N, b).includes(x)), feil = A.filter(x => x !== a && x !== b && spiser(N, x).length && !spiser(N, x).some(y => spiser(N, a).includes(y))); if (feil.length >= 2) return { type: "valg", sp: `Hvem **konkurrerer** med ${VN7[a]} om den samme maten?`, fig: tegn(), svar: stor1(VN7[b]), feil: r.trekk(feil, Math.min(3, feil.length)).map(x => stor1(VN7[x])), losning: { t: `Begge spiser ${og(felles.map(x => VN7[x]))}. Blir det lite av den maten, går det ut over begge.`, f: tegn({ lys: [felles[0]] }) }, hint: "Finn to piler som starter på samme sted." }; } }
  if (v === "kaskade") { const kj = []; for (const c of A) for (const b of spiser(N, c)) for (const a of spiser(N, b)) if (spisesAv(N, b).length === 1 && spiser(N, b).length === 1 && !spiser(N, c).includes(a)) kj.push([a, b, c]); if (kj.length) { const [a, b, c] = r.av(kj); return { type: "valg", sp: `Tenk deg at **${VN7[c]}** blir helt borte. Hva skjer trolig med **${VN7[a]}** etter en stund?`, fig: tegn({ fjern: [c] }), valg: ["Det blir mindre", "Det blir mer", "Ingenting skjer", "Fargen forandrer seg"], svar: "Det blir mindre", losning: `Uten ${VN7[c]} er det ingen som holder ${VN7[b]} nede, og da blir det flere. De spiser mer av ${VN7[a]}. Virkningen går gjennom **to** ledd, og derfor er den lett å overse.`, hint: `Hvem holdt ${VN7[b]} nede?` }; } }
  if (v === "borte") { const muligheter = A.filter(x => spisesAv(N, x).length); const x = r.av(muligheter), mister = A.filter(y => spiser(N, y).length && spiser(N, y).every(z => z === x)); const feil = A.filter(y => y !== x && !mister.includes(y) && spiser(N, y).length); if (mister.length === 1 && feil.length > 1) return { type: "valg", sp: `Hvem mister **all** maten sin hvis ${VN7[x]} blir borte?`, fig: tegn(), svar: stor1(VN7[mister[0]]), feil: r.trekk(feil, Math.min(3, feil.length)).map(y => stor1(VN7[y])), losning: { t: `${stor1(VN7[mister[0]])} har bare denne maten i nettet. De andre har noe annet å spise.`, f: tegn({ fjern: [x] }) }, hint: "Se etter en art med bare én pil inn." }; if (!mister.length && r.sjanse(.6)) return { type: "valg", sp: `Hva skjer hvis **${VN7[x]}** blir borte?`, fig: tegn({ fjern: [x] }), svar: "Ingen mister all maten sin", feil: [`${stor1(VN7[r.av(spisesAv(N, x))])} dør ut`, "Alle dyrene i nettet får mer mat", "Nettet forandrer seg ikke i det hele tatt"], losning: `Alle som spiste ${VN7[x]}, har også noe annet. Men de må leve av mindre, og de som konkurrerte om maten, får det lettere.`, hint: "Sjekk hver art som hadde pil fra den." }; }
  const x = r.av(A.filter(a => spisesAv(N, a).length && spiser(N, a).length)), y = r.av(spisesAv(N, x)), opp = r.sjanse(.5); return { type: "valg", sp: opp ? `**${stor1(VN7[y])}** blir borte fra ${N.navn}. Hva skjer trolig **først** med ${VN7[x]}?` : `**${stor1(VN7[x])}** blir borte fra ${N.navn}. Hva skjer trolig **først** med ${VN7[y]}?`, fig: tegn({ fjern: [opp ? y : x] }), valg: opp ? ["Det blir flere", "Det blir færre", "Hvert dyr blir større", "Ingenting"] : ["Mindre mat", "Mer mat", "Slutter å spise", "Ingenting"], svar: opp ? "Det blir flere" : "Mindre mat", losning: opp ? `${stor1(VN7[y])} spiste ${VN7[x]}. Nå er det færre som jakter på ${VN7[x]}, og bestanden kan vokse.${spisesAv(N, x).length > 1 ? " Men her er det flere som spiser det samme, så virkningen blir mindre." : ""}` : `${stor1(VN7[y])} spiste ${VN7[x]} og må klare seg med ${og(spiser(N, y).filter(z => z !== x).map(z => VN7[z])) || "noe annet"}.`, hint: "Spiser den, eller blir den spist?" };
};
/* Samliv: grad # A # B # type # hvorfor */
const SAMLIV = R(`1 # humla # blomsten # begge har nytte # Humla får nektar, og blomsten får spredt pollen.
1 # flåtten # elgen # den ene utnytter og skader den andre # Flåtten suger blod, og elgen får ingenting igjen.
1 # haren # reven # den ene jakter på og spiser den andre # Reven spiser haren for å leve.
2 # algen # soppen i en lav # begge har nytte # Algen lager sukker, og soppen gir vann og feste.
2 # maurene # bladlusene # begge har nytte # Maurene får søtt sukkervann og passer på bladlusene.
2 # lakselusa # laksen # den ene utnytter og skader den andre # Lakselusa spiser skinnet på laksen.
3 # sopptrådene i jorda # grana # begge har nytte # Soppen gir treet vann og mineraler, og treet gir soppen sukker.
3 # bakteriene i tarmen # deg # begge har nytte # De hjelper deg å fordøye maten og får et varmt sted å bo.
3 # kjøttmeisen # hakkespetten som laget reirhullet # den ene har nytte, den andre merker lite # Kjøttmeisen får et ferdig reirhull, og hakkespetten har alt flyttet ut.
4 # gjøken # heipiplerka # den ene utnytter og skader den andre # Gjøken legger egget sitt i reiret, og ungen dytter ut de andre.
4 # laven som vokser på barken # treet # den ene har nytte, den andre merker lite # Laven får lys og feste. Treet får verken skade eller hjelp.
4 # rødreven # fjellreven # de konkurrerer om det samme # Begge vil ha de samme hiene og maten.
5 # ulven # beveren # den ene jakter på og spiser den andre # Der ulven tar bever, blir det færre demninger og mindre våt skog.
5 # granskogen # bjørka # de konkurrerer om det samme # Begge vil ha lyset og plassen. Når grana blir høy, får bjørka for lite lys.`).map(([n, a, b, t, h]) => ({ n: +n, a, b, t, h }));
const TYPER7 = ["Begge har nytte", "Den ene utnytter og skader den andre", "Den ene jakter på og spiser den andre", "Den ene har nytte, den andre merker lite", "De konkurrerer om det samme"];
const samQ = (r, n) => { const l = SAMLIV.filter(x => Math.abs(x.n - n) < 2), x = r.av(l); if (r.sjanse(.35) && l.length > 4) { const t = r.trekk(l, 5), k = [...new Set(t.map(y => y.t))]; if (k.length > 1 && k.length < 5) return { type: "sorter", sp: "Hva slags samliv er dette? Velg det som passer best.", kurver: k.map(stor1), ting: t.map(y => [`${stor1(y.a)} og ${y.b}`, k.indexOf(y.t)]), losning: t.map(y => `**${stor1(y.a)}:** ${y.h}`).join("\n"), hint: "Hvem får noe ut av det?" }; } return { type: "valg", sp: `Hva slags samliv er det mellom **${x.a}** og **${x.b}**?`, svar: stor1(x.t), feil: r.trekk(TYPER7.filter(t => t.toLowerCase() !== x.t && !(/spiser/.test(x.t) && /skader/.test(t))), 3), losning: `${pkt(x.h)}${x.t === "begge har nytte" ? " Slikt samarbeid kalles **symbiose**." : x.t === "den ene utnytter og skader den andre" ? " Den som skader, kalles en **parasitt**." : ""}`, hint: "Hva får den ene, og hva får den andre?" }; };
/* Energi og miljøgift i en kjede */
const KJ7 = [["gress", "hare", "gaupe"], ["planteplankton", "dyreplankton", "sild", "torsk"], ["planteplankton", "dyreplankton", "lodde", "sel"], ["bjork", "larve", "kjottmeis", "hubro"].slice(0, 3)];
const energiQ = (r, n) => {
  const k = r.av(KJ7).slice(0, n < 3 ? 3 : 4), start = r.av([10000, 20000, 50000, 80000]), gift = n > 2 && r.sjanse(.45); if (gift) { const g0 = r.av([1, 2, 3, 5]), i = r.hel(1, k.length - 1); return { type: "tall", sp: `En miljøgift hoper seg opp i kjeden og blir **ti ganger** sterkere for hvert ledd. ${stor1(VN7[k[0]])} har ${g0} enhet${g0 > 1 ? "er" : ""}. Hvor mye får **${VN7[k[i]]}**?`, fig: F.naeringskjede(k), svar: g0 * 10 ** i, enhet: "enheter", losning: `$${g0}\\cdot 10${"\\cdot 10".repeat(i - 1)}=${tall(g0 * 10 ** i)}$. Dyra spiser mange av dem under seg, men giften blir værende i kroppen. Derfor er det topprovdyrene det går verst med.`, hint: "Gang med 10 for hvert steg oppover." }; }
  const i = r.hel(1, k.length - 1); return { type: "tall", sp: `Bare omtrent **en tidel** av energien går videre til neste ledd. ${stor1(VN7[k[0]])} har ${tall(start)} enheter energi. Hvor mye når **${VN7[k[i]]}**?`, fig: F.naeringskjede(k), svar: start / 10 ** i, enhet: "enheter", losning: { t: `Del på 10 for hvert ledd. $${tall(start)}:10${":10".repeat(i - 1)}=${tall(start / 10 ** i)}$. Resten er brukt til å leve og blir varme. Derfor er det plass til færrest øverst i kjeden.`, f: F.energipyramide(k, { start, andel: .1, enhet: "" }) }, hint: `Du må dele på 10 ${i === 1 ? "én gang" : `${tallord(i)} ganger`}.` };
};
const rovQ = (r, n) => { const x = r.sjanse(.5), m = r.av([45, 50, 55]), t = r.av([24, 25, 26, 28]), h = x ? r.av([80, 90, 100, 110]) : r.av([140, 160, 180, 200]), g = x ? r.av([15, 20]) : r.av([5, 10, 15, 30]); return { type: "sim", sp: x ? `Still inn så det blir **minst ${m} gauper** på det meste. Se hva som skjer med harene etterpå.` : `Finn en start der det svinger lite, så det aldri er flere enn **${t} gauper**.`, sim: "rovdyrbytte", start: { harer: h, gauper: g }, maal: { flestGauper: x ? [m, 999] : [0, t] }, riktige: x ? { harer: 200, gauper: 30 } : { harer: 60, gauper: 20 }, losning: x ? "Mange harer ved start gir mye mat, og da blir det mange gauper. Etterpå mangler gaupene mat, og da går det bratt nedover med dem også." : "Med omtrent 60 harer og 20 gauper er det akkurat passe med mat. Da holder begge seg nesten like. Naturen er sjelden så rolig, for været og andre arter spiller også inn.", hint: x ? "Hva trenger gaupene for å bli mange?" : "Prøv færre harer og omtrent 20 gauper." }; };
const D7S = [
  { n: [1, 5], hva: "Tallene er fra en tenkt fjellbygd. Lemen er små gnagere som mange rovdyr lever av.", x: ["År", ""], y: ["Lemen per rute", ""], xs: ["1", "2", "3", "4", "5", "6"], ys: [4, 60, 5, 8, 70, 6], vis: "soyler", sl: 2, q: `1 # Hvilket år var det flest lemen? # år 5 # år 1|år 3|år 6 # Søylen for år 5 er høyest. Lemenår kommer ofte med noen års mellomrom.
2 # Fjellreven fikk 1 unge i år 1 og 9 unger i år 2. Hva er forklaringen? # Den fikk mye mat i år 2 # Den ble større i år 2|Den hadde bodd der lenger da|Det kom flere fjellrever flyttende # Fjellrev lager store kull når det er mye lemen, og ingen unger når det er lite.
3 # Rypene klarer seg ofte bedre når det er mange lemen. Hvordan kan det henge sammen? # Rovdyrene spiser lemen i stedet for rypeegg # Rypene spiser lemen når det er mange|Lemen og ryper er i nær slekt|Rypene blir redde og gjemmer seg # En art kan hjelpe en annen uten å møte den. Det kalles en indirekte virkning.
5 # Lemenårene har blitt sjeldnere noen steder. Hva kan skje med fjellreven? # Den kan bli borte, for den trenger topper for å få nok unger # Den får det lettere, for da er det mindre konkurranse|Den begynner å spise gress i stedet|Den blir raskere og fanger lemen lenger unna # Snøen er annerledes når vintrene er mildere, og da får lemenet det vanskelig under snøen.` },
  { n: [2, 5], hva: "Forskerne talte kråkeboller og målte taren på fire steder. Tallene er laget til oppgaven, men mønsteret er ekte.", x: ["Kråkeboller per rute", ""], y: ["Tare", "kg"], xs: ["0", "5", "15", "30"], ys: [18, 11, 4, 0], vis: "tabell", ut: false, q: `2 # Hva viser tabellen? # Flere kråkeboller henger sammen med mindre tare # Kråkebollene lever av tare og gir den næring|Det er like mye tare overalt|Tare gjør at kråkebollene dør # Kråkebollene gnager på tarestilkene. Langs store deler av kysten i nord ble tareskogen beitet ned på 1970-tallet.
3 # Krabber spiser kråkeboller. Hva skjer trolig med taren når det kommer flere krabber? # Det blir mer tare # Det blir mindre tare|Taren blir til kråkeboller|Taren påvirkes ikke # Flere krabber gir færre kråkeboller, og da får taren vokse. Virkningen går gjennom ett ledd til.
4 # Tareskogen er barnehage for fisk. Hvem taper når taren blir borte? # Fiskeyngelen, og de som spiser den # Bare kråkebollene, for de mister maten|Ingen, for fisken svømmer til en annen skog|Bare de som driver med tare # Når skogen under vann forsvinner, mister mange arter både mat og skjulested. Kråkebollene kan bli stående på bar bunn i årevis.
5 # Noen steder rydder dykkere bort kråkeboller for å få taren tilbake. Hva er en god innvending? # Det koster mye, og de kan komme tilbake # Kråkeboller er fredet i hele Norge|Tare er ikke en plante, så det gjelder ikke|Taren vokser like fort som kråkebollene spiser # Slik restaurering virker noen steder. Spørsmålet er hva som er verdt pengene, og om årsaken er borte.` }
];
Object.assign(FIG, {
  tare: () => F.naeringsnett(NETT7[3].niv, NETT7[3].pil), pyr: () => F.energipyramide(["planteplankton", "dyreplankton", "sild", "torsk"], { start: 10000, andel: .1, enhet: "" }), gift: () => F.bilde("miljogift", { utforsk: true }), mykB: () => F.bilde("soppen", { navn: ["mycel", "hatt"] }), konk: () => rad([[F.dyr("rev", { b: 120 }), "rødrev"], [F.dyr("fjellrev", { b: 120 }), "fjellrev"]], 130)
});
lag({
  id: "nf7-samspill", kap: "Livet på jorda", navn: "Samspillet i naturen", ikon: "🕸️", om: "Hvem lever av hvem, hvem hjelper hvem, og hva skjer når én blir borte?",
  forklar: () => [
    { t: "Kråkeboller gnager på tare. Krabber spiser kråkeboller. Forsvinner krabbene, blir det mange kråkeboller, og da forsvinner **taren**. Ingen har rørt taren direkte. Slike virkninger går gjennom flere ledd, og de er vanskelige å se.", f: FIG.tare() },
    { t: "Et næringsnett viser hvem som **lever av** hvem. Trykk på artene, og let etter en som har bare **én** pil inn. Den er ekstra sårbar.", f: F.bilde("naeringsnett", { utforsk: true }) },
    { t: "Noen ganger har begge nytte av hverandre. Sopptråder under bakken gir treet vann og mineraler, og treet gir soppen sukker. Slikt samarbeid kalles **symbiose**. En **parasitt** er det motsatte: den ene tar, den andre taper.", f: FIG.mykB() },
    { t: "Andre slåss om det samme. Rødreven har trukket høyere opp i fjellet når vintrene er blitt mildere, og der tar den hi og mat fra fjellreven. Det kalles **konkurranse**. Den som er best tilpasset akkurat der, klarer seg best. To arter kan leve side om side hvis de har ulik **nisje**, altså hver sin rolle med egen mat, tid og plass.", f: FIG.konk() },
    { t: "Energien siver ut underveis. Et rovdyr får bare omtrent **en tidel** av energien i leddet under seg. Resten har dyret brukt på å holde varmen og bevege seg. Derfor er det få topprovdyr, og de trenger store områder. Hvor mange av en art et område har mat og plass til, kalles **bæreevnen**.", f: FIG.pyr() },
    { t: "Andre ting blir **ikke** brukt opp på veien. Noen miljøgifter blir værende i kroppen og hoper seg opp for hvert ledd. Trykk på dyra i kjeden, og se hvem som får mest.", f: FIG.gift() },
    { t: "Se på harer og gauper. Bestandene svinger, men ikke i takt. Hvilken kurve kommer først? Endre antallet gauper ved starten, og se hva som skjer.", f: F.sim("rovdyrbytte", { harer: 100, gauper: 10 }) },
    { t: "Noen arter betyr mer enn antallet tilsier. Uten bier får du færre bær. Uten rovdyr kan beitedyr spise opp skogen de lever i. En slik art kalles en **nøkkelart**.\n\n**Husk:** se etter hvem som lever av hvem, hvem som samarbeider, og hva som skjer to ledd unna. Tar du bort én brikke, beveger hele nettet seg." }
  ],
  Q: `1 # Hva viser pilene i et **næringsnett**? # Hvem maten går til # Hvem som er sterkest|Hvor dyrene bor|Hvor gamle dyrene er # Pila går fra den som blir spist, til den som spiser.
1 # Hva kaller vi det når begge har nytte av hverandre? # symbiose # konkurranse|jakt|flukt # Humla og blomsten er et godt eksempel.
1 # Hva er en **parasitt**? # En som lever av en annen og skader den # En som hjelper alle andre i skogen|Et dyr som bor alene hele livet|En plante som vokser svært sakte # Flåtten og lakselusa er parasitter.
1 # Hva skjer trolig med musene hvis reven blir borte? # Det blir flere av dem # Det blir færre av dem|De flytter til en annen skog|De begynner å jakte på fugler # Færre fiender betyr at flere mus overlever.
2 # Hva konkurrerer trærne i en tett skog mest om? # lys og plass # varme fra bakken|dyr som sprer frøene|oksygen fra lufta # Den som blir høyest, får mest lys. De andre må klare seg i skyggen.
2 # Hvorfor er det færre gauper enn harer? # Bare en liten del av energien går videre # Gaupa bruker energien på å løpe seg sliten|Harene er flinkere til å gjemme seg enn før|Gaupa får bare én unge hver gang # Omtrent en tidel når neste ledd. Derfor kan ikke skogen fø mange store rovdyr.
2 # En art spiser bare **én** bestemt plante. Hva er risikoen? # Forsvinner planta, forsvinner arten # Arten må konkurrere med alle andre arter|Planta blir giftig for arten etter en stund|Arten får for mye mat om sommeren # Å ha flere matkilder er som å ha reservehjul. Det gir trygghet.
3 # Bier og humler dør på et sted. Hvem merker det **sist**? # et topprovdyr som gaupa # de ville blomstene|bærene på buskene|fuglene som spiser bær # Virkningen må gå gjennom blomster, bær, fugler og smådyr før den når rovdyret øverst.
3 # Hvorfor svinger kurven til gaupa litt **etter** kurven til harene? # Gaupa får flere unger når det er mye mat # Gaupa jakter bare på harer om vinteren|Gaupa spiser andre dyr når det er mange harer|Harene flytter til et annet sted først # Først må det bli mye hare. Deretter overlever flere gaupeunger, og det tar tid.
3 # Mattilsynet fraråder å spise kveite som er lengre enn to meter. Hva er grunnen? # Den har samlet mest miljøgift # Den er full av små, skarpe bein|Den har lite næring i kjøttet|Den spiser bare døde dyr på bunnen # Kveita er et rovdyr høyt i kjeden, og den kan bli svært gammel. Da rekker giften å hope seg opp. Det finnes også råd om stor fisk fra innsjøer.
3 # Hva er en **nøkkelart**? # en art mange andre er avhengige av # den arten som kom først til området|den arten det finnes flest av|den største arten i området # Beveren er ett eksempel. Dammen den lager, blir hjem for frosker, insekter og fugler.
4 # Beveren feller trær og lager dam. Hvorfor kan det hjelpe **andre** arter? # Dammen blir et nytt våtmarksområde # Trærne vokser fortere når de er felt|Beveren skremmer bort alle rovdyr|Alle trær bør felles før de blir gamle # En art kan endre stedet den bor på, og lage hjem for andre. Slike arter kalles økosystemingeniører.
4 # En ny art kommer til et vann der den ikke hører til. Hva er mest avgjørende for om det går galt? # Om noen spiser den der # Hvor langt den har reist|Om den kommer om sommeren eller vinteren|Om den er større enn de andre artene # Uten fiender kan den bli svært mange og ta maten fra de andre. Derfor skal vi aldri sette ut fisk eller planter i naturen.
4 # Hva er forskjellen på en **indirekte** og en **direkte** virkning? # Den indirekte går gjennom en tredje art # Den indirekte er alltid mindre viktig|Den direkte tar mye lengre tid|Den direkte skjer bare i havet # Krabben spiser kråkeboller. Taren vokser. Krabben har aldri rørt taren.
4 # To planter bruker de samme næringsstoffene i jorda. Den ene har dype røtter. Hva er fordelen? # De henter vann og næring fra ulik dybde # Den ene spiser den andre til slutt|Røttene lager mat til begge|Den med dype røtter trenger ikke vann # Å dele på plassen gjør at begge kan leve der. Det kalles å ha ulik **nisje**.
5 # Kyr på beite gir flere blomsterarter enn når enga får stå. Hvordan kan det gå an? # Kyrne spiser de høyeste plantene, så de små får lys # Kyrne spiser insektene som skader blomstene|Kyrne gir skygge til de små plantene|Kyrne spiser bare ugress i enga # Uten beiting vokser det busker som tar alt lyset. Derfor er gammel slåtteeng blant de mest truede naturtypene i Norge.
5 # Hvorfor er det vanskelig å forutsi hva som skjer når en art forsvinner? # Virkningen kan gå gjennom mange ledd # Ingen har studert næringsnett før|Naturen følger ingen regler i det hele tatt|Alle arter reagerer på akkurat samme måte # Forskere kan likevel si noe om hva som er sannsynlig. Med mer data blir de flinkere.
5 # Bønder i en dal sprøyter mot insekter for å redde avlingen. Neste år er det enda flere skadeinsekter. Hvordan er det mulig? # Sprøyten tok også dem som spiste skadeinsektene # Sprøyten virker bare om vinteren|Sprøyten er næring for skadeinsektene|Skadeinsektene er i slekt med planten # Fiendene forsvant sammen med skadedyrene. Skadedyrene kom fort tilbake, for det er alltid nok mat til dem.`,
  P: `1 # I et næringsnett går pila til den som spiser. # Pila går til den som blir spist.
1 # Humla og blomsten har nytte av hverandre. # Humla er en parasitt på blomsten.
2 # Konkurranse kan være om lys, plass eller mat. # Bare dyr konkurrerer med hverandre.
2 # Den arten som har mange matkilder, tåler mer. # En art som spiser bare én ting, tåler mest.
3 # Topprovdyr får minst av energien, men mest av miljøgiften. # Topprovdyr får mest energi og minst miljøgift.
3 # En art kan påvirke en annen uten å møte den. # Arter påvirker bare dem de rører ved.
4 # Tar du bort en nøkkelart, kan mange andre bli påvirket. # Alle arter er like viktige for hvordan nettet virker.
5 # Forskere kan si hva som er sannsynlig, men ikke være helt sikre. # Forskere kan alltid regne nøyaktig ut hva som skjer.`,
  B: `1 # symbiose # samliv der begge har nytte av hverandre
1 # parasitt # en som lever av en annen og skader den
2 # konkurranse # at flere trenger det samme, og det ikke er nok
2 # rovdyr # dyr som lever av å spise andre dyr
3 # nøkkelart # en art mange andre er avhengige av
3 # miljøgift # giftig stoff som blir værende lenge i naturen
4 # bæreevne # hvor mange det er mat og plass til
4 # indirekte virkning # når en art påvirker en annen gjennom en tredje
5 # nisje # rollen en art har, med mat, sted og tid`,
  K: `2 # Sett det i rekkefølge når det blir mange harer. # Det blir mye hare|Gaupa får mye mat|Gaupa får flere unger|Harene blir færre|Gaupa mangler mat # Slik svinger to bestander som henger sammen.
3 # Kråkebollene tar over i en fjord. Sett det i rekkefølge. # Kråkebollene blir mange|De gnager på tarestilkene|Tareskogen forsvinner|Fiskeyngelen mister gjemmestedet # En virkning kan flytte seg oppover i nettet.
4 # En giftig sprøyte brukes mot insekter. Hva kan skje? # Insektene dør|Fuglene som spiste dem, mister mat|Rovfuglene får færre småfugler å jage|Skogen får færre fugler i det hele tatt # Virkningene går oppover og kommer senere.`,
  Y: `1 # Når begge har nytte av hverandre, kalles det [symbiose|konkurranse]. Flåtten er en [parasitt|nøkkelart].
2 # Forsvinner rovdyret, blir det trolig [flere|færre] av dyret det spiste. Da blir det [mindre|mer] av det dyret levde av.
3 # Miljøgift hoper seg opp [oppover|nedover] i kjeden, mens energien blir [mindre|større] for hvert ledd.
4 # En art mange er avhengige av, kalles [nøkkelart|parasitt]. Beveren er et eksempel, for dammen den lager, gir [hjem til andre|vind i trærne].`,
  S: [{ n: [1, 5], sp: "Hvem har nytte av dette samlivet?", k: ["Begge", "Bare den ene"], hint: "Får den andre noe igjen?", t: `0 # humla og kløveren
0 # maurene og bladlusene
0 # soppen og treet
0 # algen og soppen i laven
0 # bakteriene i tarmen og deg
0 # fuglen som spiser bær, og busken som får spredt frøene
1 # flåtten og hunden
1 # lakselusa og laksen
1 # gjøken og fuglen som må mate ungen
1 # bendelormen og verten
1 # kjøttmeisen i hakkespettens gamle hull
1 # misteltein på en grein (den tar litt vann)` }],
  I: [{ b: "miljogift", n: [2, 5], sp: "Miljøgiften går oppover i kjeden.", d: `2 # plankton # dyreplanktonet # har minst gift i seg
3 # sel # selen # har mest gift i seg
3 # torsk # torsken # får giften fra lodda den spiser` }],
  V: { Q: 3.4, S: 1.6 },
  X: [[3.4, 1, 5, nettQ], [2, 1, 5, samQ], [1.6, 1, 5, energiQ], [1.2, 3, 5, rovQ], [1.6, 1, 5, dataQ(D7S)]]
});

/* ============================== TA VARE PÅ MANGFOLDET ============================== */
/* Tiltak: grad # problemet # det beste tiltaket # galt|galt|galt # hvorfor */
const TILT = R(`1 # Humlene finner nesten ikke blomster i nabolaget. # La blomster vokse i plenen # Klippe plenen oftere og kortere|Sette opp en lampe om natta|Male husveggen i flere farger # Ville blomster gir nektar fra vår til høst. Kort plen er nesten som ørken for ei humle.
1 # Pinnsvinet finner ikke noe sted å sove om vinteren. # La en løvhaug ligge # Rake bort alt løvet i hagen|Sette ut en skål med melk|Lyse opp hagen hele natta # Pinnsvin sover i tørt løv hele vinteren. De tåler ikke melk, bare vann.
1 # Søppel fra stranda havner i magen til fuglene. # Rydde stranda # Grave søpla ned i sanden|Mate fuglene med brød i stedet|Vente til flo tar det med seg # Plast blir ikke borte. Den blir bare til mindre biter.
2 # Bekken har fått betongrør, og ørreten kommer ikke opp for å gyte. # Fjerne røret og åpne bekken igjen # Sette ut større ørret nedenfor røret|Bygge et høyere gjerde ved bekken|Lede vannet et annet sted # Slike tiltak heter restaurering. Vannplanter og steiner gir skygge og skjul.
2 # Hagelupin sprer seg inn i blomsterenga. # Fjerne den før den får frø # Vanne den så den blir sterkere|Plante flere av dem langs veien|La den være, siden den er pen # Hagelupinen er en fremmed art. Den gir næring til jorda, og da taper de små blomstene. Spør en voksen om lov først.
2 # Fuglene krasjer i de store vinduene på skolen. # Sette prikker på hele glasset # Pusse vinduene enda blankere|Skremme fuglene vekk med lyd|Sette opp flere vinduer # Fuglene ser himmelen speile seg i glasset. Prikker på hele ruta hjelper mer enn én enkelt rovfugl av papir.
3 # En ny vei deler leveområdet til froskene i to. # Lage tunneler under veien # Flytte alle froskene til et annet land|Sette opp et skilt med tegning av en frosk|La dem krysse veien slik de alltid har gjort # Uten tunnel blir bestanden delt i to små grupper. Små bestander dør lettere ut.
3 # Den gamle slåtteenga gror igjen med busker. # Slå gresset sent på sommeren # Gjødsle enga så gresset blir høyere|Plante gran i hele enga|Vente til det ordner seg av seg selv # Blomstene trenger lys. De har levd i eng som ble slått i flere hundre år.
3 # En sjelden orkidé vokser på en tomt der noen vil bygge. # Undersøke området før de bestemmer # Grave den opp og ta den med hjem|Tegne den på kartet etterpå|Bygge raskt før noen oppdager flere # Fredete planter skal ikke røres. Kunnskap om hva som lever der, må komme før avgjørelsen.
4 # Fiskebestanden er blitt mye mindre enn før. # Fiske mindre i noen år # Bruke garn med tettere masker|Fiske mest når fisken gyter|Fiske mer for å se hvor mange det er # Bestander kan komme tilbake hvis nok fisk får gyte. Slik kom silda i Norskehavet tilbake etter at den nesten ble borte rundt 1970.
4 # En fremmed art har tatt over et vann. # Finne ut hvordan den kom dit # Sette ut et annet fremmed dyr som kan spise den|Mate de andre artene så de klarer seg|Vente i noen år og se # Uten å stoppe årsaken kommer den bare tilbake. Å sette ut enda en art har gått galt mange ganger.
5 # Klimaet gjør at en fjellplante får for varmt der den vokser. # Verne områder høyere opp # Vanne planten hver dag hele sommeren|Bygge tak over alle fjellplanter|Plante den i drivhus og glemme fjellet # En art må ha et sted å flytte **til**. Er det bebygd eller for bratt, blir den borte.
5 # To små bestander av samme art lever hver for seg. # Lage grønne veier mellom dem # Flytte alle dyra til den ene bestanden|Gjerde inne begge bestandene|Dele den ene i enda mindre grupper # Når dyra kan møtes, blir ungene mer ulike, og bestanden tåler mer. Slike veier kalles **korridorer**.`).map(([n, p, svar, galt, los]) => ({ n: +n, p, svar, galt: D(galt), los }));
const tiltQ = (r, n) => { const x = r.av(TILT.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `**Problemet:** ${x.p}\n\nHva er det beste tiltaket?`, svar: x.svar, feil: x.galt, losning: x.los, hint: "Hva er årsaken? Tiltaket må treffe akkurat den." }; };
/* Trussel mot artene: grad # hendelse # type */
const TRU7 = R(`1 # Skogen blir til parkeringsplass # Artene mister leveområdet
1 # En myr blir drenert så den kan dyrkes # Artene mister leveområdet
1 # Kjæledyr settes ut og sprer seg # Fremmede arter sprer seg
1 # Kjemikalier lekker ut i elva # Forurensning
2 # Brunskogsnegl spiser grønnsakene i hagen # Fremmede arter sprer seg
2 # Kunstgjødsel renner ut og gir mye alger i vannet # Forurensning
2 # For mange fisk blir tatt opp på en gang # Vi fanger for mye
3 # Snøfonner smelter før fjellplantene er ferdige # Klimaet endrer seg
3 # Kongekrabben sprer seg langs kysten i nord # Fremmede arter sprer seg
3 # Gamle trær blir hogd, og hvitryggspetten mister reirplassen # Artene mister leveområdet
4 # Havet blir varmere, og fisken flytter nordover # Klimaet endrer seg
4 # En fugleart blir jaktet mer enn bestanden tåler # Vi fanger for mye
4 # Mikroplast fra dekk havner i elva # Forurensning
5 # Slåtteenga blir til skog fordi ingen slår den lenger # Artene mister leveområdet
5 # Varmere vintre gjør at en skadesopp overlever # Klimaet endrer seg`).map(([n, h, t]) => ({ n: +n, h, t }));
const TT7 = [...new Set(TRU7.map(x => x.t))];
const truQ = (r, n) => { const l = TRU7.filter(x => Math.abs(x.n - n) < 2); if (r.sjanse(.45)) { const t = r.trekk(l, 5), k = [...new Set(t.map(x => x.t))]; if (k.length > 1 && k.length < 5) return { type: "sorter", sp: "Hva er det som truer artene her?", kurver: k, ting: t.map(x => [x.h, k.indexOf(x.t)]), losning: t.map(x => `${x.h}: ${x.t.toLowerCase()}.`).join("\n"), hint: "Finn årsaken, ikke bare det som skjer til slutt." }; } const x = r.av(l); return { type: "valg", sp: `**${x.h}.** Hva slags trussel er dette?`, svar: x.t, feil: r.trekk(TT7.filter(t => t !== x.t), 3), losning: `${x.h}: ${x.t.toLowerCase()}. Den største trusselen i Norge er at leveområdene blir brukt til noe annet. Det gjelder for ni av ti truede arter (Artsdatabanken, 2021).`, hint: "Hva er selve årsaken?" }; };
/* Telling i felt: gjennomsnitt per rute, og hva funnene betyr */
const ruteQ = (r, n) => {
  const A = ["prestekrage", "blåklokke", "rødkløver", "engsoleie", "tiriltunge"], to = n > 2 && r.sjanse(.5); if (!to) { const a = r.av(A), k = r.hel(3, n < 3 ? 4 : 6), t = Array.from({ length: k }, () => r.hel(0, 12)); const sum = t.reduce((x, y) => x + y, 0); if (sum % k) { const d = k - (sum % k); t[k - 1] += d; } const s = t.reduce((x, y) => x + y, 0); return { type: "tall", sp: `En klasse talte **${a}** i ${tallord(k)} ruter på 1 m²: ${t.map(String).join(", ")}.\n\nHvor mange var det **i snitt** per rute?`, svar: s / k, enhet: "per rute", losning: `$${t.join("+")}=${s}$ og $${s}:${k}=${s / k}$. Ta alltid flere ruter. Med bare én kan du ha havnet på et godt eller et dårlig sted.`, hint: `Legg sammen, og del på ${k}.` }; }
  const steder = ["skolegården", "enga bak skolen", "grøfta ved veien"], tr = r.trekk(A, 3), m = tr.map(() => steder.map(() => r.hel(0, 9))); m[0][2] = 0; const art = steder.map((_, j) => m.filter(x => x[j] > 0).length), sum = steder.map((_, j) => m.reduce((s, x) => s + x[j], 0)); const flest = art.indexOf(Math.max(...art)); if (art.filter(x => x === art[flest]).length > 1) m[tr.length - 1][flest] = 1; const a2 = steder.map((_, j) => m.filter(x => x[j] > 0).length); if (a2.filter(x => x === Math.max(...a2)).length > 1) return ruteQ(r, n); const i = a2.indexOf(Math.max(...a2)), f = r.sjanse(.6); return f ? { type: "valg", sp: `Klassen talte tre ulike blomster på tre steder. Hvor er det **flest ulike arter**?`, fig: F.tabell([["Art", ...steder], ...tr.map((a, j) => [a, ...m[j].map(String)])]), svar: stor1(steder[i]), feil: steder.filter((_, j) => j !== i).map(stor1), losning: `Tell radene der tallet er større enn null: ${steder.map((s, j) => `${s} har ${a2[j]}`).join(", ")}. Antall blomster og antall **arter** er to ulike ting.`, hint: "Tell hvor mange av artene som finnes der, ikke hvor mange blomster det er." } : { type: "tall", sp: `Hvor mange blomster ble talt på **${steder[1]}** til sammen?`, fig: F.tabell([["Art", ...steder], ...tr.map((a, j) => [a, ...m[j].map(String)])]), svar: sum[1], enhet: "blomster", losning: `$${tr.map((_, j) => m[j][1]).join("+")}=${sum[1]}$. Men husk: mange blomster er ikke det samme som mange arter.`, hint: "Legg sammen tallene i den kolonnen." };
};
const D7M = [
  { n: [1, 5], hva: "En klasse sådde ville blomster på en liten del av skoleplenen. De telte humler samme uke hvert år.", x: ["År", ""], y: ["Humler på en time", ""], xs: [2023, 2024, 2025, 2026], ys: [6, 19, 34, 38], sl: 2, vis: "soyler", q: `2 # Hva viser tallene? # Det er blitt flere humler etter at de sådde # Humlene liker seg dårligere for hvert år|Blomstene ble spist av humlene|Tallene er like hvert år # De telte på samme sted, i samme uke og like lenge. Da kan tallene sammenlignes.
3 # Hvorfor måtte de telle **samme uke** hvert år? # Antall humler varierer mye gjennom sommeren # Da er det alltid sol den uka|Humlene har ferie resten av året|Da slipper de å notere datoen # Sammenlign bare det som kan sammenlignes. Ellers vet du ikke om det er tiltaket eller årstiden som virker.
4 # Naboen sier: «Det kom flere humler på grunn av været.» Hvordan kan klassen undersøke det? # Telle på en vanlig plen også # Be naboen telle i stedet|Så enda flere blomster neste år|Vente i ti år og se # Et kontrollsted uten tiltaket viser hva som ville skjedd uansett.
5 # Skolen vil bruke plenen til fotball. Hva er et godt svar fra klassen? # Vi kan beholde en kant med blomster # Blomster er alltid viktigere enn fotball|Vi kan spille fotball et annet sted for alltid|Ingen kan bestemme over plenen # Å verne og å bruke er ikke alltid motsetninger. Ofte går det an å dele på plassen.` },
  { n: [2, 5], hva: "Fire kommuner skrev opp hva de brukte av naturen i fjor. Tallene er laget til oppgaven.", x: ["Kommune", ""], y: ["Fotballbaner nedbygd", ""], xs: ["A", "B", "C", "D"], ys: [40, 12, 27, 3], sl: 1, vis: "tabell", q: `2 # Hvilken kommune brukte mest natur? # kommune A # kommune B|kommune C|kommune D # En fotballbane er omtrent 7000 kvadratmeter. Slik gjør vi store tall enklere å se for seg.
4 # Kommune A har også fått 200 nye arbeidsplasser og boliger. Hva er en rettferdig måte å beskrive det på? # De vant noe og tapte noe # De gjorde alt galt, for natur er viktigst|De gjorde alt riktig, for folk er viktigst|Det betyr ikke noe hva de fikk # I en avveining nevner du begge sidene. Hva som veier tyngst, er et spørsmål folk er uenige om.
5 # Kommune D sier at de er best. Hva mangler for at vi skal kunne si det? # Hvor mye natur kommunen hadde fra før # Hva kommunen heter på nynorsk|Hvem som er ordfører der|Hvor lenge de har vært en kommune # Tre fotballbaner av mye er lite. Tre av nesten ingenting er mye.` }
];
Object.assign(FIG, {
  engB: () => F.bilde("eng", { utforsk: true }), slaatt: () => rad([[F.emoji("🌼"), "eng som slås"], [F.emoji("🌲"), "eng som gror igjen"]], 150), ring7: () => F.flyt(["Undersøk: Hva lever her?", "Finn årsaken til problemet", "Gjør ett tiltak", "Mål igjen, og sammenlign", "Gjør det bedre, og del det dere fant"], { farger: ["bla", "oransje", "gronn", "lilla", "turkis"], ring: true }), rodl: () => F.bilde("rodliste", { navn: true })
});
lag({
  id: "nf7-tiltak", kap: "Livet på jorda", navn: "Ta vare på mangfoldet", ikon: "🌱", om: "Finn problemet, gjør et tiltak, og se om det virker.",
  forklar: () => [
    { t: "I en grøft der du bor, kan det leve femti ulike arter. Du går forbi dem hver dag. For å ta vare på noe må du vite at det er der. Trykk på enga, og se hvem som gjemmer seg.", f: FIG.engB() },
    { t: "Når et leveområde blir delt opp, får hver art mindre plass, og noen blir borte. I Norge var **2752 arter truet** i 2021 (Artsdatabanken). Ni av ti av dem er truet blant annet fordi vi bruker arealet til noe annet.", f: FIG.rodl() },
    { t: "Et godt tiltak treffer **årsaken**. Mangler humlene mat? Da hjelper det ikke å sette opp fuglekasser. Spør først: Hvem trenger hjelp, og hva mangler de? Mat, vann, skjul eller et sted å få unger?" },
    { t: "En eng uten slått gror igjen, og da forsvinner lyset til de små blomstene. Noen arter trenger altså at vi **bruker** naturen, bare på den gamle måten. I 2025 sto slåttemyr og gammel slåtteeng på lista over truede naturtyper.", f: FIG.slaatt() },
    { t: "Dette kan dere gjøre på skolen: sette opp fuglekasser, la en kant stå uslått, bygge en haug av kvister, rydde søppel, fjerne fremmede arter og plante busker med bær. Alt kan måles." },
    { t: "Så må dere **måle**. Tell før, og tell igjen året etter, på samme sted og samme tid. Uten tall vet dere ikke om det virket. Å se at noe **ikke** virket, er også nyttig.", f: FIG.ring7() },
    { t: "Noen tiltak er for store for én skole. Da trengs kommunen, staten eller mange land sammen. En myr som blir stående, holder på karbon i tusenvis av år. Hvem som skal betale, og hva plassen skal brukes til, er noe folk må bli enige om." },
    { t: "Meld fra om det dere finner. På **Artsobservasjoner** kan alle registrere arter, og forskere bruker opplysningene. Finner dere en syk eller fredet art, skal den ikke røres.\n\n**Husk:** finn årsaken, gjør ett tiltak, og mål. Små steder med riktig vern kan bety mye.", f: emo("🐝", "🌼", "🦔") }
  ],
  Q: `1 # Hva trenger en humle mest av alt? # blomster hele sommeren # en hage uten andre insekter|en stor og kortklipt plen|en kopp med vann om natta # Den lever av nektar og pollen. Blir det en uke uten blomster, kan dronninga sulte.
1 # Hvorfor lar vi løv ligge i en del av hagen? # Smådyr bor i det om vinteren # Løv er pynt om vinteren|Det gjør at gresset vokser fortere|Fugler spiser bladene om våren # Under løvet er det lunere og mindre frost. Insektene som bor der, er mat for fuglene om våren.
1 # Hva skal du gjøre med et sjeldent dyr du finner? # Se på det, ta bilde og la det være # Ta det med hjem og mate det|Flytte det til en tryggere skog|Fange det og vise det i klassen # Fotografer og skriv ned hvor du så det. Mange arter er fredet, og alle blir stresset av å bli flyttet.
1 # Hvor kan dere melde fra om arter dere har sett? # Artsobservasjoner # Yr|Nødnummeret 113|Kartverket # Alle kan registrere funn. Forskere bruker dem til å finne ut hvor artene lever.
2 # Hva betyr det at en art er **truet**? # Den står i fare for å bli borte fra landet # Den er farlig for mennesker|Den er ny i landet|Den finnes bare i dyreparker # Rødlista viser hvor utsatt arter er. I 2021 var 2752 arter truet i Norge.
2 # Hvorfor er gammel slåtteeng så rik på blomster? # Den er slått hvert år uten mye gjødsel # Den er gjødslet mer enn andre enger|Den er sådd av bønder på 1800-tallet|Den ligger alltid ved sjøen # Mager jord og mye lys gir plass til mange små planter. Når ingen slår, tar busker og trær over.
2 # Hvorfor er **fremmede arter** et problem? # De kan ta over for arter som hører til her # De fryser alltid i hjel om vinteren|De er alltid større enn våre arter|De får færre unger enn våre arter # Uten sine vanlige fiender kan de spre seg svært fort.
3 # Klassen satte opp fem fuglekasser. Ingen ble brukt. Hva bør de undersøke først? # Om hullet har riktig størrelse # Om det er nok mat inni kassene|Om kassene bør males i sterke farger|Om det er for mange fugler i området # Kjøttmeis trenger et hull på omtrent 32 mm. Kassene bør henge med ryggen mot været.
3 # Dere vil vite om tiltaket virket. Hva er viktigst? # Å telle på samme sted og samme tid som før # Å telle på et nytt sted hver gang|Å telle bare når det er mange|Å telle så fort som mulig # Ellers sammenligner dere to ulike ting. Det gjelder i naturen akkurat som i klasserommet.
3 # Kommunen vil bygge i et område. Hva må gjøres **før** de bestemmer seg? # Undersøke hva som lever der # Vente til bygget er ferdig|Regne ut hva bygget koster å vaske|Fjerne alle dyr fra området # I Norge skal kommunen ta naturen med i vurderingen. Uten kunnskap blir avgjørelsen dårlig.
3 # Hvorfor er en stor sammenhengende skog bedre enn ti små flekker? # Dyra kan bevege seg og finne maker # Trærne vokser fortere i store skoger|Det regner mindre i store skoger|Folk finner lettere fram der # Små grupper dør lettere ut. De har også mye kant, der det er mer vind og færre skjulesteder.
4 # En elev sier: «Vi verner jo områder, så da er alt i orden.» Hva er en god innvending? # Forurensning stopper ikke ved grensen # Vernede områder har egne dyrevakter|Vern gjelder bare om sommeren|Vern betyr at ingen kan gå der # Vern hjelper mye, men noen trusler kommer inn utenfra.
4 # Et tiltak virker på én art, men skader en annen. Hva er et klokt valg? # Finne ut hvem som trenger det mest # Alltid velge den største av dem|Alltid velge den mest kjente av dem|La begge klare seg selv # Å fjerne busker hjelper engblomster, men tar skjulestedet fra noen fugler. Kunnskap om hele området gir bedre valg.
4 # Hvorfor teller forskere de samme fuglene hvert år i tretti år? # Da ser de om det blir flere eller færre # Da får de betalt for lengre tid|Fuglene blir vant til å bli talt|Det er bare tradisjon og ingen vet hvorfor # Naturen varierer fra år til år. Først etter mange år blir mønsteret tydelig.
4 # En bonde får penger for å la noe av jorda være eng i stedet for åker. Hva er tanken bak? # Vi betaler for det naturen gir oss # Bonden har ikke lov til å dyrke noe|Jorda blir solgt til staten|Bonden slipper å arbeide mer # Bonden taper inntekt, og alle får nytte av pollinering og renere vann.
5 # Et vindkraftverk gir ren strøm, men ligger i et område med sjeldne fugler. Hva er selve dilemmaet? # To gode mål som står mot hverandre # En dum idé mot en god idé|Folk som bryr seg, mot folk som ikke gjør det|Billig strøm mot dyr strøm # Klima og natur kan dra i hver sin retning. Fakta hjelper, men løsningen er et valg mennesker må ta.
5 # Etter et tiltak ble det flere arter, men færre av hver. Hva er en rimelig tolkning? # Flere arter deler nå på plassen # Tiltaket var en katastrofe for alle|Tiltaket var perfekt og kan avsluttes|Tallene må være feil # Når det kommer flere arter, blir det ofte færre av de vanligste. Først etter noen år ser vi om alle holder ut.
5 # Et land betaler et annet for å la regnskogen stå. Hvorfor kan det være lurt for begge? # Skogen lagrer karbon og har arter som angår alle # Da kan det ene landet hogge resten|Regnskog trenger ingen penger|Da må ingen reise dit lenger # Regnskogen lagrer karbon og har flere arter enn noe annet sted. Norge betaler land som Brasil for å ta vare på skogen.`,
  P: `1 # Et tiltak må treffe årsaken til problemet. # Alle tiltak er like gode for alle arter.
1 # Du bør la ville dyr være og heller se på dem. # Du bør ta med sjeldne dyr hjem, så de er trygge.
2 # Noen arter trenger at vi slår gresset. # Naturen klarer seg alltid best når vi aldri gjør noe.
2 # Fremmede arter kan ta over der de ikke hører hjemme. # Jo flere arter vi setter ut, jo bedre for naturen.
3 # Uten å telle vet du ikke om tiltaket virket. # Du merker alltid med en gang om et tiltak virker.
3 # Store sammenhengende områder hjelper mange arter. # Ti små flekker er like bra som én stor skog.
4 # Å verne og å bruke et område kan noen ganger gå sammen. # Natur kan bare vernes hvis ingen får gå der.
5 # Bestander må følges i mange år før vi ser mønsteret. # Ett år er nok til å se om en art er på vei bort.`,
  B: `1 # leveområde # stedet der en art har mat, vann og skjul
1 # tiltak # noe vi gjør for å løse et problem
2 # fremmed art # art mennesker har flyttet til et nytt sted
2 # truet # i fare for å bli borte
2 # restaurering # å gjøre et ødelagt område levende igjen
3 # bestand # alle av samme art på ett sted
3 # korridor # en grønn vei mellom to leveområder
4 # vern # regler som beskytter et område eller en art
4 # overvåking # å telle eller måle det samme mange år på rad
5 # bærekraftig # å bruke noe uten at det blir mindre av det`,
  K: `1 # Dere vil hjelpe pinnsvinet på skolen. Hva kommer først? # Finn ut hva pinnsvinet trenger|Legg en haug av løv og kvister|Se etter spor neste vinter # Kunnskap før handling.
2 # Lag et tiltak for humlene. Sett det i rekkefølge. # Tell humler en uke i juni|Så ville blomster i kanten|Vent til neste sommer|Tell humler i samme uke igjen # Tell før tiltaket også. Ellers har dere ingenting å sammenligne med.
3 # Kommunen vil bygge en vei. Hva er en god rekkefølge? # Undersøk hva som lever der|Finn flere mulige steder|La folk si hva de mener|Bestem hvor veien skal gå # Naturen kan ikke si fra selv.
4 # En bekk skal bli levende igjen. # Undersøk hva som er galt|Fjern rørene og legg steiner|Plant busker langs kanten|Tell ørret året etter|Fortell andre hva dere lærte # Restaurering tar tid, men ørreten kan komme tilbake på få år.`,
  Y: `1 # En humle trenger [blomster|asfalt|glass]. Kort [plen|løvhaug] har få av dem.
2 # Er årsaken at leveområdet er borte, er det beste tiltaket å [skape et nytt|skremme bort dyra|kjøpe mat].
3 # Vi må telle før og etter, på [samme sted|et nytt sted] og [samme tid på året|når som helst]. Ellers kan vi ikke [sammenligne|gå hjem].
4 # Vernede områder stopper ikke [klimaendringer|gjerder]. Derfor må vi også gjøre noe med [årsaken|navnet på området].`,
  S: [{ n: [1, 5], sp: "Hjelper dette artene som hører til her, eller gjør det vondt verre?", k: ["Hjelper", "Gjør det verre"], hint: "Får artene mer mat og plass, eller mindre?", t: `0 # La en kant av plenen vokse til juli
0 # Sette opp fuglekasser med riktig hullstørrelse
0 # Rydde søppel i bekken
0 # Så ville blomster som hører til her
0 # La døde trær stå i skogen
0 # Lage en haug av stein og kvister
1 # Sette akvariefisk ut i et vann
1 # Plante hagelupin i grøfta
1 # Kjøre moped i myra
1 # Male et tre med spray
1 # Kaste hageavfall i skogkanten
1 # Bruke sprøyte mot alle insekter i hagen` }],
  I: [{ b: "eng", n: [1, 4], sp: "Hvem bor i enga?", d: `1 # humle # humla # bestøver blomstene
2 # klover # rødkløveren # gir mye nektar til humler
2 # prestekrage # prestekragen # er en blomst som trenger mye lys
3 # gress # gresset # tar lyset fra blomstene når enga ikke blir slått` }],
  V: { Q: 3.6 },
  X: [[2.6, 1, 5, tiltQ], [1.8, 1, 5, truQ], [2, 1, 5, ruteQ], [1.6, 1, 5, dataQ(D7M)]]
});

/* ============================== TILTAK I NORDOMRÅDENE ============================== */
/* Saker: grad # art # problem # tiltak # galt|galt|galt # hvorfor */
const NORD7 = R(`1 # hvalrossen på Svalbard # Den ble jaktet på til det nesten ikke var noen igjen. # Frede den # Mate den med fisk fra båter|Flytte den til fastlandet|Male isen hvit # Hvalrossen ble fredet i 1952. I 2018 telte forskerne over 5000 (MOSJ). Vern virker, men det tar tid.
1 # isbjørnen # Folk forstyrrer den når den hviler og jakter. # Holde god avstand # Legge ut mat til den|Lage bål nær hiet|Kjøre etter den med snøscooter # På Svalbard er det forbudt å oppsøke isbjørn. Et dyr som må flykte, taper energi det trenger.
2 # torsken i Barentshavet # Mange land og båter vil fiske den. # Bli enige om hvor mye som kan fiskes hvert år # La hver båt ta så mye den vil|Fiske bare de største, for de har flest egg|Stenge hele havet for alltid # Norge og Russland har blitt enige om en grense hvert år siden 1970-tallet. Den største torsken er viktig, for den legger flest egg.
2 # fjellreven # Bestandene er små og ligger langt fra hverandre. # Avle opp rever og slippe dem ut # Flytte alle til samme fjell|Vente til de finner hverandre|Så gress på fjellet # Mellom 2006 og 2025 ble over 500 fjellrever satt ut i Norge. Nå finnes det rundt 300 voksne (Miljødirektoratet, 2025).
2 # krykkja, en måke som hekker i bratte fjell # Den slår seg ned på vinduskarmene i byene i nord. # Bygge egne hyller til den # Fjerne eggene hvert år|Spyle husene med vann daglig|Skremme den med ballonger # Krykkja er sterkt truet. I flere byer i nord har folk bygd egne krykkjehoteller, så fuglene og menneskene kan bo tett.
3 # reinen # Regn på snø gir et islokk over laven. # Ha flere vinterbeiter å velge mellom # Hogge hull i all isen med øks|Slippe reinen løs i byene|Bruke bare ett stort beite # Når ett sted er låst av is, må flokken kunne flytte. Derfor betyr det mye at beiteområdene ikke blir delt opp.
3 # sjøfuglene # Garn og liner fanger fugler som dykker etter fisk. # Bruke garn som fuglene lettere ser # Fiske bare om natta med lys på|Sette flere garn i sjøen|Fôre fuglene med garnrester # Små endringer i redskap kan redde mange fugler, uten at fiskerne mister fangsten.
4 # laksen i Tana # Det kommer altfor få voksne laks tilbake fra havet. # Fiske mindre til bestanden øker igjen # Fiske mer mens det finnes noe igjen|Stenge elva for båter for alltid|Bytte ut laksen med en annen art # Laksefisket i Tana har vært stengt hvert år siden 2021 (regjeringen, 2026). For samene langs elva er fisket også språk, mat og kunnskap. Derfor er det viktig at de er med når det skal åpnes igjen.
4 # vågehvalen og fisken i samme område # Forskerne er ikke sikre på hvor mye hvalen spiser. # Undersøke mer før kvoten blir satt # Velge det svaret som passer best|Slutte å forske på hval|Doble kvoten med en gang # Er vi usikre, bør vi være forsiktige. Det kalles å være **føre var**.
5 # vindkraft i et reinbeiteområde # Landet trenger ren strøm, og reineierne trenger beiteland. # Kartlegge og snakke sammen før noe blir bestemt # Bygge først og undersøke etterpå|La være å tenke på reinen i det hele tatt|Spørre bare dem som bor lengst unna # Reineiere vet hvor flokken går om våren og i dårlig vær. Den kunnskapen finnes ikke alltid på kartet.
5 # isbjørnen # Isen den jakter på, smelter tidligere hvert år. # Kutte utslipp i alle land # Flytte bjørnen til Finnmark|Lage kunstig is med fryseskap|Gi den tran om sommeren # Fredning stopper jakten, men ikke varmen. Den største trusselen kan ikke løses der bjørnen bor.`).map(([n, a, p, svar, galt, los]) => ({ n: +n, a, p, svar, galt: D(galt), los }));
const nordQ = (r, n) => { const x = r.av(NORD7.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `**${stor1(x.a)}:** ${x.p}\n\nHvilket tiltak passer best?`, svar: x.svar, feil: x.galt, losning: x.los, hint: "Hva er det som faktisk er galt? Løsningen må treffe det." }; };
/* Hvem vet hva: grad # person # hva de vet mest om */
const KUNN = R(`1 # reineieren # hvor snøen er trygg, og hvor reinen finner mat
1 # fiskeren # når torsken kommer inn i fjorden
2 # sjøfuglforskeren # hvor mange fugler som hekker i fjellet hvert år
2 # den eldre i bygda # hvor tidlig isen la seg for femti år siden
3 # satellitten # hvor mye av havet som er dekket av is
3 # genforskeren # om to laksebestander er i slekt
3 # jegeren på Grønland # hvor selen kommer opp for å puste
4 # målestasjonen # temperaturen hver time gjennom tretti år
4 # fuglevokteren på Vega # hvordan ærfuglen vil ha huset sitt
5 # datamodellen # hvordan isen kan bli om femti år`).map(([n, h, v]) => ({ n: +n, h, v }));
const TRAD7 = ["reineieren", "fiskeren", "den eldre i bygda", "jegeren på Grønland", "fuglevokteren på Vega"];
const kunnQ = (r, n) => { const l = KUNN.filter(x => Math.abs(x.n - n) < 2), x = r.av(l); if (r.sjanse(.4)) { const t = r.trekk(KUNN, 5), k = ["Tradisjonell kunnskap", "Målinger og forskning"], s = t.map(y => [stor1(y.h), TRAD7.includes(y.h) ? 0 : 1]); if (new Set(s.map(y => y[1])).size > 1) return { type: "sorter", sp: "Hvor kommer kunnskapen fra?", kurver: k, ting: s, losning: t.map(y => `${stor1(y.h)} vet ${y.v}.`).join("\n") + "\nBegge deler er verdifulle, og sammen gir de et mye bedre bilde.", hint: "Er det lært av å leve der, eller av å måle?" }; } const f = r.trekk(KUNN.filter(y => y !== x), 3); return { type: "valg", sp: `Hvem vet mest om **${x.v}**?`, svar: stor1(x.h), feil: f.map(y => stor1(y.h)), losning: `${stor1(x.h)} vet ${x.v}. Ulike mennesker og målere ser ulike ting. Setter vi det sammen, blir valgene bedre.`, hint: "Hvem bruker mest tid på akkurat det?" }; };
/* Sant fra tall om nord */
const D7N = [
  { n: [1, 5], hva: "Hvalrossen på Svalbard ble fredet i 1952. Da var det bare noen få igjen. Forskerne teller dem fra fly (MOSJ, Norsk Polarinstitutt).", x: ["År", ""], y: ["Hvalrosser", ""], xs: [2006, 2012, 2018], ys: [2629, 3886, 5503], vis: "soyler", ut: false, q: `1 # Hva har skjedd med hvalrossene? # De har blitt mange flere # De er nesten borte igjen|Antallet er helt likt|De har flyttet til Finnmark # Søylen for 2018 er over dobbelt så høy som den for 2006.
2 # Hvorfor tok det så lang tid etter fredningen? # Hvalrossen får få unger # Hvalrossen flytter om vinteren|Hvalrossen glemte at den var fredet|Forskerne telte feil i femti år # En hunn får som oftest én unge omtrent hvert tredje år. Da vokser bestanden sakte.
4 # Noen sier: «Da kan vi begynne å jakte igjen.» Hva må vi vite før vi kan mene noe om det? # Om bestanden tåler det # Om hvalrossen smaker godt|Hvor mye en hvalrosstann er verdt|Hvem som eide båtene i 1952 # Mindre is og mer båttrafikk kan også påvirke hvalrossen. Tallene er et godt utgangspunkt, men de avgjør ikke alene.
5 # Forskerne teller fra fly og bruker tall for hvor mange som er i vannet. Hvorfor trengs det? # Noen ligger under vann og blir ikke sett # Hvalrossene er redde for båter|Det er morsommere med tall|Flyet teller altfor mange # Da blir svaret et anslag. Derfor oppgir forskere også hvor usikkert tallet er.` },
  { n: [2, 5], hva: "Havisen i Arktis er minst i september. Tallene er fra satellitter (NSIDC og NASA, 2026).", x: ["År", ""], y: ["Havis", "millioner km²"], xs: [2012, 2020, 2024, 2025, 2026], ys: [3.4, 3.8, 4.3, 4.6, 4.6], vis: "linje", ut: false, regn: false, q: `2 # Når var det minst is? # i 2012 # i 2020|i 2024|i 2026 # 2012 er rekorden for minst is siden målingene startet i 1978.
3 # Betyr tallene at isen er i ferd med å komme tilbake? # Nei, fem år er for få til å si det # Ja, for tallet går opp hvert år|Ja, for 2026 er høyere enn 2012|Nei, for isen er borte allerede # Året 2012 var uvanlig lavt. Alle somrene siden 2007 er blant de tjue med minst is. For å se en trend må vi se på mange tiår.
4 # Hvorfor er dette et problem for isbjørnen? # Den jakter på sel fra isen # Den drikker havvann og trenger det kaldt|Den kan ikke svømme i åpent vann|Den bor på isen hele året uten å spise # Mindre is betyr kortere jaktsesong. Isbjørnen kan svømme langt, men den fanger selen ved hullene i isen.
5 # Hva er det beste argumentet for å måle isen hvert år i stedet for hvert tiende? # Da ser vi både utviklingen og de rare årene # Da får satellitten mer å gjøre|Da blir isen vant til å bli målt|Da kan vi gjette resten # Med få målinger kan ett spesielt år, som 2012, lure oss.` }
];
Object.assign(FIG, {
  fjellN: () => F.bilde("fjell", { utforsk: true }), reinB: () => F.bilde("reindrift", { utforsk: true }), nordkjede: () => F.naeringskjede(["planteplankton", "krill", "torsk", "sel", "isbjorn"]),
  tiltN: () => F.flyt(["Hva vet vi? Hva sier de som bor der?", "Hva vil vi oppnå?", "Velg tiltak sammen", "Gjennomfør", "Tell og lytt på nytt"], { farger: ["bla", "gronn", "oransje", "lilla", "turkis"], ring: true }), hvalr: () => F.soyler([["2006", 2629], ["2012", 3886], ["2018", 5503]], { over: true })
});
lag({
  id: "nf7-nordomraadet", kap: "Livet på jorda", navn: "Ta vare på naturen i nord", ikon: "🐻‍❄️", om: "Tiltak som virker, og kunnskap fra dem som bor der.",
  forklar: () => [
    { t: "I 1952 var det nesten ingen hvalrosser igjen på Svalbard. De ble **fredet**. I 2018 telte forskerne over 5000. Vern kan altså virke, men det tar tiår (tall fra MOSJ, Norsk Polarinstitutt).", f: FIG.hvalr() },
    { t: "Nordområdene er landet og havet lengst nord, fra Nord-Norge til Nordpolen. Artene her er bygd for kulde. Mange lever lenge og får få unger, så det tar tid før en bestand kommer seg igjen. Trykk og bli kjent med fjellet.", f: FIG.fjellN() },
    { t: "Et tiltak som løser ett problem, kan være helt feil for et annet. **Fredning** stopper jakt. **Kvoter** passer på fisken. **Verneområder** redder leveområder. Men ingen av dem stopper varmere klima. Det må alle landene gjøre sammen." },
    { t: "I havet henger alt sammen. Under isen og i iskanten vokser små alger, **planteplankton**. Får de mindre is, merkes det hele veien opp til selen og isbjørnen. Derfor nytter det lite å verne bare én art.", f: FIG.nordkjede() },
    { t: "Hvem vet hvor snøen er trygg? **Samene** har drevet med rein, fiske og jakt i nord i uminnelige tider. Kunnskapen heter **árbediehtu** på nordsamisk, og den er i bruk hver dag. Trykk på årstidene i reindriften.", f: FIG.reinB() },
    { t: "Etter regn på snø kan laven ligge under is. Da må flokken flytte til et annet beite, og det krever at det **finnes** et annet beite. Slik kunnskap sier noe om hvor veier, kraftlinjer og hytter kan ligge. Derfor skal samene bli spurt før det bestemmes noe i områdene de bruker." },
    { t: "Torsken i Barentshavet blir forvaltet av Norge og Russland sammen. Forskerne regner ut hvor mye fisk det er, og landene blir enige om hvor mye som kan fiskes. Slike avtaler er vanskelige, særlig når landene er uenige om andre ting." },
    { t: "Et godt tiltak begynner med kunnskap fra alle som har den, og slutter med å måle på nytt.\n\n**Husk:** finn årsaken, spør dem som lever der, gjør noe som treffer, og følg med. Natur og mennesker i nord hører sammen.", f: FIG.tiltN() }
  ],
  Q: `1 # Hvor er **nordområdene**? # landet og havet lengst nord # bare Nordpolen uten land|alt land nord for Oslo|havet rundt Sørpolen # Finnmark, Svalbard, Barentshavet og Grønland hører med.
1 # Hvorfor ble hvalrossen nesten borte? # Folk jaktet på den # Isen ble for kald|Den flyttet til Afrika|Den sluttet å spise skjell # Tennene og spekket var verdt mye. Den ble fredet i 1952.
1 # Hva betyr det at et dyr er **fredet**? # Det er forbudt å jakte på det # Det blir passet på av dyrleger|Det er tamt og kan klappes|Det må bo i en park # Fredning er en regel som beskytter arten der den lever.
1 # Hva er **tradisjonell kunnskap**? # det folk har lært gjennom generasjoner # det som står i den nyeste læreboka|det barn finner på når de leker|det alle mennesker vet om alt # Kunnskapen er i bruk i dag, og den forandrer seg når forholdene gjør det.
2 # Hvorfor er det lurt å ha **få unger** når kulden er hard? # Hver unge får mer hjelp # Da slipper de å være sammen|Da vokser bestanden fortere|Da blir det flere rovdyr # Mange dyr i nord får få unger og passer godt på dem. Baksiden er at bestanden bruker lang tid på å komme seg igjen.
2 # Hva kan **satellitter** fortelle oss om havisen? # Hvor stort område isen dekker # Hvor hard isen er å gå på|Hvor gammel hver isbjørn er|Hvor mange fisk som er under isen # Satellitten ser utbredelsen, men ikke alt. De som ferdes der, vet mer om hvordan isen er å gå på.
2 # Hva kan skje når det regner på snøen om vinteren? # Laven blir låst under is # Laven vokser raskere under isen|Snøen blir mykere å grave i|Reinen får mer vann å drikke # Islokket gjør at reinen ikke får gravd seg ned. På nordsamisk er **goavvi** et år med svært dårlige beiter.
3 # Hvorfor er det mange land som må bli enige om havet i nord? # Fisken svømmer på tvers av grensene # Havet tilhører ingen i det hele tatt|Bare store land kan bruke havet|Fisken følger flagget på båten # Er det ett land som fisker for mye, går det ut over alle. Derfor lager landene avtaler om kvoter.
3 # Hvorfor er **åtte** årstider nyttig i reindriften? # De forteller når reinen trenger noe nytt # De gjør året lengre enn tolv måneder|De brukes bare i gamle fortellinger|De gjør at reinen får mer pels # Hver tid har sitt: kalving, flytting, merking og vinterbeite. Kalenderen er laget for arbeidet.
3 # Kongekrabben kom til norskekysten etter at russiske forskere satte den ut på 1960-tallet. Hva er en **god og en dårlig** side? # Den gir inntekt, men spiser mye av bunnlivet # Den er pen, men tar opp mye plass i havet|Den er lett å fange, men har for mange bein|Den er god mat, men kan ikke leve lenge # I øst fiskes den med kvote. Vest for en grense er det fritt fiske, så den ikke skal spre seg lenger.
3 # Hvorfor hjelper det å bygge **krykkjehoteller**? # Fuglene får reirplass uten å forstyrre folk # Fuglene betaler for å bo der|Turistene kan sove sammen med fuglene|Fuglene slutter å spise fisk # Krykkja er sterkt truet, og i byene er det færre rovdyr. En hylle på et stille sted løser to problemer på en gang.
4 # Hva er **føre var**? # Å være forsiktig når vi ikke vet nok # Å gjøre noe raskt før andre rekker det|Å vente til alt er helt sikkert|Å gjøre det samme som året før # Er skaden stor og vanskelig å rette opp, er det klokt å være forsiktig fra starten.
4 # En kommune i nord vil verne et fjell. Hvem bør være med i samtalen? # De som bruker fjellet i dag # Bare forskerne|Bare de som bor i Oslo|Bare de som er mot vern # Reineiere, jegere, turgåere og forskere kjenner hver sin del. Slike valg får ofte bedre støtte når folk er med.
4 # Kartet viser ingen hytter i området, men reineieren sier at det er viktig. Hva kan kartet mangle? # Hvor flokken går i dårlig vær # Hvor høyt fjellet er|Hva fjellet heter på tysk|Hvilken farge steinen har # Kart viser det som er tegnet inn. Kunnskap om flytting, vær og beite må ofte hentes hos dem som er der.
4 # Hva er en **kvote**? # hvor mye det er lov å fiske # hvor stor fisken må være|hvem som eier en båt|når på dagen fisket skjer # Kvoten blir satt etter at forskerne har regnet ut hvor stor bestanden er.
5 # Hvorfor er det ikke nok å verne **ett** område for å redde en art som trekker? # Den trenger trygge steder langs hele ruta # Den kan bare fly i én retning|Den liker best områder som ikke er vernet|Vernet gjelder ikke for fugler # Mange gjess og vadere hekker i nord og overvintrer i sør. Går ett stoppested tapt, merkes det på bestanden.
5 # Fjellreven får mat og ble avlet opp i årevis, og nå er den flere. Hva er et godt spørsmål til slutt? # Klarer den seg uten hjelp etterpå? # Kan vi avle opp en i stua hjemme?|Hvorfor er den hvit om vinteren?|Skal den få navn når den er stor? # Et tiltak er best når målet er at arten til slutt klarer seg selv.
5 # Reindriften, laksefisket og forskerne er uenige om et vassdrag. Hva er den beste måten å løse det på? # Møtes og legge fram det hver av dem vet # Stemme uten å snakke sammen|La den som roper høyest, få viljen sin|Bestemme noe tilfeldig så alle blir like misfornøyde # Uenighet betyr ikke at noen tar feil. Ofte kan løsningen bli bedre når kunnskapen legges sammen.`,
  P: `1 # Hvalrossen på Svalbard er blitt flere etter fredningen. # Fredning hjelper aldri.
1 # Tradisjonell kunnskap er i bruk i dag. # Tradisjonell kunnskap er bare gamle fortellinger.
2 # Ett tiltak passer ikke for alle problemer. # Fredning løser alle problemer for en art.
2 # Kvoter skal sikre at det finnes fisk neste år også. # Kvoter betyr at alle kan fiske så mye de vil.
3 # Reineiere kan vite ting som ikke står på kartet. # Alt som er viktig, står allerede på kartet.
3 # Noen problemer må løses av mange land sammen. # Hvert land kan løse alle problemene i nord alene.
4 # Når vi er usikre og skaden kan bli stor, bør vi være forsiktige. # Når vi er usikre, bør vi gjøre det vi har lyst til.
5 # Et tiltak må følges opp med nye målinger. # Etter et tiltak er saken ferdig.`,
  B: `1 # fredning # regel som gjør at en art ikke kan jaktes på
1 # bestand # alle av en art på ett sted
2 # kvote # grense for hvor mye som kan fiskes eller felles
2 # reindrift # å leve av og med rein
3 # árbediehtu # samisk ord for kunnskap arvet gjennom generasjoner
3 # leveområde # stedet der en art har mat og plass
3 # goavvi # år med svært dårlige beiter
4 # føre var # å være forsiktig når vi vet for lite
4 # forvaltning # å styre hvordan naturen brukes og vernes
5 # verneområde # sted med egne regler for hva folk kan gjøre`,
  K: `1 # Slik kom hvalrossen tilbake på Svalbard. # Folk jaktet på hvalrossen|Det ble nesten ingen igjen|Den ble fredet i 1952|Bestanden vokste sakte # Vernet kom i siste liten.
2 # Slik bestemmes hvor mye torsk som kan fiskes. # Forskere er ute på havet og teller|De regner ut hvor stor bestanden er|Norge og Russland møtes|De blir enige om en kvote # Kunnskapen må komme før avgjørelsen.
3 # Reineieren får melding om regn på snø. Hva skjer? # Det regner på snøen|Vannet fryser til is|Reinen får ikke gravd fram laven|Flokken må flyttes til et annet beite # Derfor betyr det mye å ha flere vinterbeiter.
4 # Et samfunn i nord vil verne en fjord. Sett det i rekkefølge. # Forskere og folk i bygda deler det de vet|De blir enige om hva de vil oppnå|De velger tiltak|De teller på nytt etter noen år # Begge kunnskapene trengs fra starten.`,
  Y: `1 # Hvalrossen ble [fredet|matet|flyttet] i 1952. Nå er det [mange flere|ingen] av dem.
2 # Tradisjonell kunnskap er [i bruk i dag|borte for lenge siden]. Reindriften har [åtte|fire|tolv] årstider.
3 # Regn på snø gir et [islokk|sandlag] over laven. Da må reinen ha [flere beiter|mer vann] å velge mellom.
4 # Fredning stopper [jakt|varme], men ikke [klimaendringer|jakt]. Derfor må landene [samarbeide|vente].`,
  S: [{ n: [1, 5], sp: "Er dette et tiltak for naturen i nord, eller en trussel mot den?", k: ["Tiltak", "Trussel"], hint: "Gjør det situasjonen bedre eller verre for artene?", t: `0 # Frede en art som er truet
0 # Bli enige om en fiskekvote
0 # Sette opp hyller til krykkja
0 # Avle opp og slippe ut fjellrev
0 # La reineiere være med og bestemme
0 # Telle bestanden hvert femte år
1 # Regn som fryser på snøen
1 # Havis som smelter tidligere
1 # Jakt uten grenser
1 # Fremmede arter i fjorden
1 # Miljøgift som kommer med havstrømmene
1 # Beiteområder som deles opp av veier` }],
  I: [{ b: "reindrift", n: [2, 5], sp: "Reindriften følger året.", d: `2 # vinter # vinteren # er tiden da reinen graver fram lav under snøen
3 # var # våren # er tiden da kalvene blir født
3 # sommer # sommeren # er tiden da reinen beiter på fjellet og ved kysten` }, { b: "fjell", n: [1, 4], sp: "Livet på fjellet i nord.", d: `1 # rype # rypa # blir hvit om vinteren
2 # reinlav # reinlaven # er vintermat for reinen
2 # fjellrev # fjellreven # er truet og har fått hjelp med avl og fôring` }],
  V: { Q: 3.6 },
  X: [[2.6, 1, 5, nordQ], [2, 1, 5, kunnQ], [1.8, 1, 5, dataQ(D7N)]]
});

/* ============================== TRADISJONELL KUNNSKAP OG VITENSKAP ============================== */
/* Bidrag: grad # hvem # hva de visste # hva forskningen fikk ut av det # galt|galt|galt */
const BID = R(`1 # folk i mange land # at te av barken på piletreet dempet feber # Et stoff i barken førte til smertestillende tabletter # Forskerne fant ut at også trær kan få feber om vinteren|Barken blir brukt til å lage papir til medisinesker|Piletrær ble forbudt i alle hager og parker
1 # båtbyggere langs norskekysten # hvordan man lager lette båter av planker som ligger over hverandre # Forskere kan bygge kopier av vikingskip # Forskerne fant ut at tunge båter ikke kan flyte|Alle store skip i dag er laget av tre på samme måte|Ingen har lov til å bygge slike båter lenger
2 # inuittene i Canada # hva som hendte med to skip som forsvant for 180 år siden # Skipene ble funnet på havbunnen # Skipene ble bygd på nytt og seilte hjem til England|Fortellingene viste at skipene aldri hadde fantes|Forskerne fant et kart i en flaske på stranda
2 # reineiere i Sápmi # hvordan ulike lag av snø og is ser ut og kjennes ut # Forskere lærer ordene og bruker dem om snø # Forskerne laget en helt ny type snø til reinen|Snøen ble delt i bare to typer, hvit og grå|Reineierne sluttet å snakke om snø
3 # folk i Andesfjellene # at barken på et bestemt tre hjalp mot feberanfall # Barken ga oss kinin mot malaria # Barken ble brukt til å brygge en ny slags kaffe|Malaria ble borte fra hele verden på ett år|Treet ble flyttet til Norge og plantet i byene
3 # inuittene i det nordlige Canada # hvordan man kler seg og reiser i sterk kulde # Roald Amundsen klarte turen til Sørpolen # Amundsen lærte dem å gå på ski over isen|De fant Nordpolen sammen med Amundsen|Amundsen fant ut at bomullsklær er varmest
3 # sjøfolk på øyene i Stillehavet # hvordan bølger, stjerner og fugler viser vei over havet # Vi forstår hvordan folk fant fram til øyene # Forskerne laget et kompass av kokosnøtter|Vi vet nå at øyene ble funnet ved flaks|Bølgene blir i dag styrt av satellitter
4 # urfolk i Australia # hvordan små branner i den kjølige årstiden kan hindre de store # Brannvesen flere steder lærer metoden # All skog i Australia er blitt gjort om til åker|All slags brenning er nå forbudt i hele landet|Forskerne fant ut at skogen der ikke kan brenne
4 # bønder i Mellom-Amerika # at mais, bønner og gresskar vokser godt sammen # Forskere ser hvordan plantene hjelper hverandre # Forskerne laget én ny plante av alle de tre slagene|Bønder over hele verden dyrker nå bare én av dem|Forskerne fant ut at mais bare vokser i tørr sand
5 # vokterne på Vega # hvor og hvordan ærfuglen vil ha det når den ruger # Forskere og voktere passer på fuglene sammen # Ærfuglene er flyttet til trygge hus inne i byene|Forskerne lar roboter bygge alle husene til fuglene|Ærfuglen er blitt et vanlig husdyr på gårdene
5 # tørrfiskarbeidere i Lofoten # når vær og vind er riktig for å henge opp fisken # Forskere kan måle hva klimaet gjør med tørkingen # Forskerne har funnet ut at fisk ikke kan tørke ute|Fisken blir nå tørket i store mikrobølgeovner i byen|Værmeldingene i Lofoten blir ikke lenger laget av meteorologer`).map(([n, hvem, hva, res, galt]) => ({ n: +n, hvem, hva, res, galt: D(galt) }));
const ligner7 = (a, b) => [[/barken/, "hva"], [/snø|kulde/, "hva"], [/inuitt/, "hvem"]].some(([m, f]) => m.test(a[f]) && m.test(b[f])); // to som begge kan være riktig svar
const bidQ = (r, n) => { const l = BID.filter(x => Math.abs(x.n - n) < 2), x = r.av(l), v = r.des(0, 1, 2); if (v < .5) return { type: "valg", sp: `**${stor1(x.hvem)}** visste ${x.hva}. Hva har det ført til?`, svar: x.res, feil: x.galt, losning: `${stor1(x.hvem)} visste ${x.hva}. ${pkt(x.res)}`, hint: "Hvordan kan det folk visste, komme til nytte for andre?" }; if (v < .75) { const f = r.trekk(BID.filter(y => y !== x && !ligner7(x, y) && !/inuitt|mange land/.test(y.hvem)), 3); return { type: "valg", sp: `Hvem visste ${x.hva}?`, svar: stor1(x.hvem), feil: f.map(y => stor1(y.hvem)), losning: `${stor1(x.hvem)}. ${pkt(x.res)}`, hint: "Hvor i verden er dette viktig i hverdagen?" }; } const t = r.bland(l).reduce((q, y) => q.length < 3 && !q.some(z => ligner7(z, y)) ? [...q, y] : q, []); return { type: "par", sp: "Hvem visste hva?", par: t.map(y => [stor1(y.hvem), y.hva]), losning: t.map(y => `${stor1(y.hvem)} visste ${y.hva}.`).join("\n"), hint: "Tenk på hvor de bor, og hva de trenger der." }; };
/* Samiske stedsnavn: første ledd + siste ledd */
const LEDD1 = [["Stuora", "stor"], ["Guhkes", "lang"], ["Čáhppes", "svart"], ["Guolle", "fisk"], ["Rukses", "rød"]], LEDD2 = [["jávri", "vann", "Vannet"], ["johka", "elv", "Elva"], ["várri", "fjell", "Fjellet"], ["vággi", "dal", "Dalen"], ["jeaggi", "myr", "Myra"], ["njárga", "nes", "Neset"], ["vuotna", "fjord", "Fjorden"], ["suolu", "øy", "Øya"]], MER = (a, b) => a[1] === "fisk" ? `Det er mye fisk der` : `${b[2]} er ${a[1]}${/et$/.test(b[2]) && !/t$/.test(a[1]) ? "t" : ""}`;
// Bare navn som står i Kartverkets stedsnavnregister (sjekket desember 2026). Disse sammensetningene finnes ikke der
const IKKENAVN = ["Čáhppesjeaggi", "Čáhppesvuotna", "Ruksesnjárga", "Ruksessuolu"], finnesNavn = (a, b) => a[0] === "Guolle" ? ["jávri", "johka"].includes(b[0]) : !IKKENAVN.includes(a[0] + b[0]);
const HELT = (a, b) => { const et = /et$/.test(b[2]); return a[1] === "fisk" ? `${et ? "Et" : "En"} ${b[1]} med fisk` : `${et ? "Et" : "En"} ${a[1]}${et && !/t$/.test(a[1]) ? "t" : ""} ${b[1]}`; };
const navnQ = (r, n) => {
  const L2 = LEDD2.slice(0, n < 3 ? 5 : 8), [a, b] = r.av(LEDD1.flatMap(x => L2.filter(y => finnesNavn(x, y)).map(y => [x, y]))), ord = a[0] + b[0], v = r.des(0, 1, 2);
  if (n < 4 && v < .5) return { type: "valg", sp: `Navnet **${ord}** står på kartet i nord. Hva slags sted er det?`, fig: F.tabell([["Nordsamisk", "Norsk"], ...L2.map(x => [`…${x[0]}`, x[1]])]), svar: stor1(b[1]), feil: r.trekk(L2.filter(x => x !== b), 3).map(x => stor1(x[1])), losning: `Endelsen **${b[0]}** betyr ${b[1]}. Første delen, *${a[0]}*, betyr «${a[1]}». Samiske stedsnavn beskriver ofte landskapet.`, hint: "Se på slutten av ordet." };
  if (n < 4) { const feil = r.trekk(LEDD1.filter(x => x !== a && x[0] !== "Guolle"), 3); return { type: "valg", sp: `*${stor1(b[0])}* betyr ${b[1]}. Hva forteller navnet **${ord}** mer?`, fig: F.tabell([["Første del", "Betyr"], ...LEDD1.map(x => [x[0] + "…", x[1]])]), svar: MER(a, b), feil: feil.map(x => MER(x, b)), losning: `*${a[0]}* betyr «${a[1]}». Navnet er en liten beskrivelse som er lett å huske og fortelle videre.`, hint: "Slå opp den første delen i tabellen." }; }
  const a2 = r.av(LEDD1.filter(x => x !== a && x[0] !== "Guolle")), b2 = r.av(L2.filter(x => x !== b)), a3 = r.av(LEDD1.filter(x => x !== a && x !== a2 && x[0] !== "Guolle")), rader = r.bland([a, a2, a3, b, b2]);
  return { type: "valg", sp: `Navnet **${ord}** står på kartet i nord. Sett sammen de to delene. Hva forteller navnet?`, fig: F.tabell([["Nordsamisk", "Norsk"], ...rader.map(x => [x[0].toLowerCase(), x[1]])]), svar: HELT(a, b), feil: [HELT(a2, b), HELT(a, b2), HELT(a3, b2)], losning: `*${a[0]}* betyr «${a[1]}», og *${b[0]}* betyr «${b[1]}». Samiske stedsnavn beskriver ofte landskapet.`, hint: "Finn hvor den første delen av ordet slutter." };
};
/* Teste et værtegn: treff, og hva det betyr */
const TEGNV = [["Rød himmel om kvelden gir fint vær", "det ble fint vær"], ["Lave svaler gir regn", "det kom regn"], ["Ring rundt månen gir uvær", "det ble uvær"], ["Kuene legger seg før regn", "det kom regn"]];
const tegnQ = (r, n) => { const [t, hva] = r.av(TEGNV), dager = r.av([10, 20, 20, 25, 50]), treff = Math.round(dager * r.des(.35, .9, 2)), p = treff / dager * 100, v = r.sjanse(.5); if (v || n < 3) return { type: "tall", sp: `Klassen testet værtegnet «${t}» i ${dager} dager. I **${treff}** av dem stemte det at ${hva}.\n\nHvor mange prosent er det?`, svar: +p.toFixed(1), enhet: "%", losning: `$${treff}:${dager}\\cdot 100=${tall(+p.toFixed(1))}$ prosent. ${p >= 60 ? "Det er mer enn halvparten. Kanskje har tegnet en forklaring. De bør teste flere dager for å være sikre." : p <= 45 ? "Det er mindre enn halvparten. Tegnet hjelper ikke mye." : "Det er rundt halvparten. Fra dette kan vi ikke si om tegnet virker."}`, hint: `Del ${treff} på ${dager}, og gang med 100.` }; const best = r.sjanse(.5); return { type: "valg", sp: `Klassen testet «${t}» i ${dager} dager. Det stemte ${treff} ganger. Hva er den ærligste konklusjonen?`, svar: "Tegnet stemmer noen ganger, men vi trenger flere dager", feil: ["Tegnet er sant, for folk har sagt det i flere hundre år", "Tegnet er bare tull, for det bommet minst én gang", "Tegnet virker bare for dem som tror på det"], losning: `Noe som er gammelt, er verken riktig eller galt av den grunn. Det må testes. Noen værtegn har en forklaring: ${/svaler/.test(t) ? "Insektene svever lavere når lufta er fuktig, og svalene følger etter." : /måne/.test(t) ? "Ringen kommer av iskrystaller i høye skyer, som ofte kommer før et lavtrykk." : /kvelden/.test(t) ? "Fint vær med høytrykk kommer ofte fra vest hos oss, og da er kveldshimmelen rød." : "Ingen har funnet noen sikker forklaring på akkurat det tegnet."}`, hint: "Hvem har mest rett: den gamle boka, eller målingene?" }; };
/* Fra erfaring til kunnskap: rekkefølge og tørking */
const D7R = [
  { n: [1, 5], hva: "Å tørke mat har holdt folk i live om vinteren i tusenvis av år. Klassen hang eplebiter til tørk ved vinduet og veide dem hver dag.", x: ["Dag", ""], y: ["Masse", "g"], xs: ["0", "1", "2", "3", "4"], ys: [100, 58, 34, 22, 18], sl: 1, vis: "linje", q: `2 # Hva forsvant fra eplebitene? # vann # sukker|farge|skall # Vannet fordampet ut i lufta. Smaken og sukkeret ble igjen, og derfor blir tørket frukt søt.
3 # Hvorfor holder tørket mat seg så lenge? # Bakterier og sopp trenger vann for å vokse # Tørking gjør maten giftig for bakterier|Tørr mat er alltid iskald inni|Maten er for hard til at de får tak # Uten vann stopper de opp. Det samme gjelder tørrfisk, spekemat og rugmel.
4 # Massen gikk ned mye de første dagene, og så nesten ikke. Hvorfor? # Det var mest vann å miste i starten # Eplene ble varmere og varmere til slutt|Vekta virket bare de første dagene|Vinden blåste sterkere den første dagen # Når det er lite vann igjen, går fordampingen saktere.
5 # Folk hang fisken ute når det var kaldt og tørt. Hvorfor ikke om sommeren? # Da kunne den råtne før den tørket # Da var fisken for tung til å henges opp|Da blåste det for mye til å henge noe|Da hadde ingen tid til å tørke fisk # Varme og fukt gir bakteriene fest før tørkingen er ferdig. Årstiden var en del av oppskriften.` }
];
Object.assign(FIG, {
  kjedeT: () => F.flyt(["Folk ser noe mange ganger", "De forteller det videre", "Noen undersøker og måler", "Vi forstår **hvorfor** det virker"], { farger: ["gronn", "gronn", "bla", "lilla"] }),
  tors: () => rad([[F.emoji("🐟"), "tørrfisk"], [F.emoji("🧶"), "ull"], [F.emoji("⛵"), "klinkbåt"]], 80), navnT: () => F.tabell([["Nordsamisk", "Norsk"], ["jávri", "vann"], ["johka", "elv"], ["várri", "fjell"], ["vággi", "dal"], ["jeaggi", "myr"]]),
  torvtak: () => F.svg(330, 196, `<path d="M58 178V112L165 52L272 112V178Z" fill="${fv("oransje")}" opacity=".5"/><path d="M200 178V140H234V178Z" fill="${fv("brun")}"/><path d="M34 122L165 48L296 122" fill="none" stroke="#e9d6ad" stroke-width="7"/><path d="M34 122L165 48L296 122" fill="none" stroke="${fv("brun")}" stroke-width="1.5" transform="translate(0,4)"/><path d="M28 113L165 36L302 113" fill="none" stroke="${fv("gronn")}" stroke-width="17"/>` + F.tx(8, 24, "torv: holder på varmen", { s: 13, a: "start" }) + F.linje(84, 32, 100, 66, { b: 2 }) + F.tx(165, 112, "never: vanntett", { s: 13 }) + F.linje(182, 98, 198, 72, { b: 2 }) + F.tx(128, 152, "laftet tømmer", { s: 13 }), { alt: "Et hus sett fra gavlen: torv øverst på taket, never under torven og vegger av tømmer" })
});
lag({
  id: "nf7-tradisjon", kap: "Livet på jorda", navn: "Kunnskap gjennom generasjoner", ikon: "🧭", om: "Hvordan det folk har lært av naturen, har gjort vitenskapen bedre.",
  forklar: () => [
    { t: "I 1845 seilte to engelske skip nordover for å finne en vei gjennom isen i Canada. De forsvant. I over 150 år lette folk etter dem. Inuittene hadde hele tiden fortalt hva som hendte og hvor. Da letemannskapene **hørte ordentlig etter**, fant de vrakene i 2014 og 2016.", f: rad([[F.emoji("🚢"), "forsvant etter 1845"], [F.emoji("🗣️"), "fortalt videre"], [F.emoji("🗺️"), "funnet 2014 og 2016"]], 100) },
    { t: "**Tradisjonell kunnskap** er det folk har lært av å leve i et område og gitt videre i generasjoner. Den ligger i ferdigheter, ord, historier og steder. Den er ikke gammeldags. Den endrer seg når forholdene gjør det.", f: FIG.kjedeT() },
    { t: "Slik kunnskap har gitt oss medisiner. I uminnelige tider drakk folk te av pilebark mot feber. Rundt 1830 fant kjemikerne stoffet i barken, og det ble starten på smertestillende tabletter. Ikke prøv dette selv. Naturstoffer kan være farlige i feil dose." },
    { t: "Et gammelt norsk hus er fullt av kunnskap. Under torvtaket ligger **never** fra bjørka. Den er vanntett. Torven holder på varmen og holder neveren på plass. I dag bygges grønne tak i byer, blant annet for å dempe regnvann.", f: FIG.torvtak() },
    { t: "Stedsnavn er også kunnskap. Et samisk navn som ender på *jeaggi*, forteller at her er det myr. Den som kjenner navnene, vet hvor det er lett å gå, uten å ha vært der før.", f: FIG.navnT() },
    { t: "Kunnskap kan være riktig uten at noen kan forklare hvorfor. Vitenskapen spør: Stemmer det? Hvor ofte? Og hvorfor? Noen gamle råd holder, som å tørke fisk. Andre gjør ikke det. Før tappet leger blod av syke, og det gjorde mange sykere." },
    { t: "I dag arbeider mange sammen. Reineiere og forskere undersøker snø. Brannvesen i Australia lærer av urfolk hvordan små branner kan stoppe store. I Norge er klinkbåtene og seterkulturen med på UNESCOs liste over levende kulturarv.", f: FIG.tors() },
    { t: "Kunnskapen tilhører dem som har båret den videre. Derfor må forskere spørre om lov, fortelle hvem de lærte av, og dele det de finner ut.\n\n**Husk:** lytt til dem som har levd der, test det som kan testes, og forklar hvorfor. Da blir kunnskapen sterkere enn hver del alene." }
  ],
  Q: `1 # Hva er **tradisjonell kunnskap**? # det folk har lært gjennom generasjoner # alt som er eldre enn hundre år|det som står i gamle eventyr og sagn|det som bare gamle mennesker får vite # Den er i bruk i dag, og den kan endre seg.
1 # Hvordan blir tradisjonell kunnskap som regel gitt videre? # Eldre viser og forteller # Den sendes som brev i posten|Den står i lover fra Stortinget|Den kommer av seg selv når man blir voksen # Du lærer å lese snøen ved å gå på den sammen med noen som kan det.
1 # Hvorfor er **tørrfisk** et godt eksempel på gammel kunnskap? # Den holder seg fordi vannet er borte # Den holder seg fordi den er stekt|Den ble funnet opp i en fabrikk|Den må ligge i kjøleskap # Bakterier trenger vann. Uten det råtner ikke fisken.
1 # Hva brukte folk piletreets bark til? # å dempe feber # å sove lenger|å bli sterkere|å stoppe hoste # Kjemikerne fant ut hvorfor det virket flere hundre år senere.
2 # Hva er forskjellen på en **myte** og tradisjonell kunnskap? # Kunnskapen er prøvd ut mange ganger # Myten er alltid lengre|Kunnskapen er alltid på latin|Myten er bare for barn # Begge kan fortelles videre. Forskjellen er om den hjelper når du bruker den.
2 # Hvorfor er et gammelt stedsnavn nyttig i naturfag? # Det kan fortelle hvordan stedet er eller var # Det viser hvem som eier stedet|Det er alltid på engelsk|Det bestemmer hvilke planter som vokser der # Heter en bakke «Myrlia», var det kanskje en gang vått der.
2 # Hva lærte **Roald Amundsen** av inuittene i nord? # Å klare seg i kulde # Å seile uten kart og kompass|Å jakte på pingviner|Å bygge store hus av stein # Han lå med skipet Gjøa hos netsilik-inuittene i nesten to år og skrev ned det han lærte. Skinnklær og hundespann hjalp ham til Sørpolen i 1911.
2 # Hvorfor er samiske ord for snø viktige for **forskere**? # Ordene skiller mellom mange slags snø # Ordene gjør at snøen smelter mye saktere|Forskere har ingen egne ord for snø fra før|Ordene er lettere å skrive på maskin enn norsk # Noen ord sier at snøen bærer, andre at reinen får tak i mat. Det måler ikke et termometer.
3 # Hva mener vi når vi sier at kunnskapen er **testet av tiden**? # Mange har brukt den lenge og sett at den virker # Den er så gammel at ingen har lov til å si imot|Den er skrevet ned i en bok for lenge siden|Den virker bare så lenge folk tror på den # Å prøve noe i generasjoner er også en slags test. Men vitenskapen måler nøyere og leter etter forklaringen.
3 # Hvorfor er det lurt at reineiere og snøforskere jobber sammen? # De vet ulike ting om snøen # Da slipper forskerne å gå på ski|Da blir snøen lettere å måke|Da må ikke reinen flyttes # Den ene vet hvordan snøen føles for dyra, den andre måler temperatur og vekt. Sammen forstår de mer.
3 # Hva var det nyttige med **sennegress** i gamle skaller og komager? # Det holdt føttene tørre # Det gjorde at skoene luktet godt|Det gjorde skoene lettere å selge|Det lyste svakt i mørket # Gresset suger opp svette og har luft inni, så det isolerer. Det kunne tas ut og tørkes hver kveld.
3 # En forsker lærer et hemmelig råd av et folk og lager en medisin som selger for millioner. Hva er rett å gjøre? # Fortelle hvem de lærte av, og dele # Beholde pengene, for forskerne skrev det ned|Si at de kom på ideen helt på egen hånd|Skrive rapporten på et språk ingen der kan lese # I dag finnes det internasjonale regler for dette. Kunnskapen kommer fra noen, og de skal ha igjen for det.
4 # Folk har sagt «ring rundt månen gir uvær». Hvorfor kan det stemme noen ganger? # Skyene som lager ringen, kan varsle uvær # Månen blir varmere når det skal bli regn|Ringen lager vinden som så gir uværet|Månen flytter seg nærmere jorda før uvær # Iskrystaller i høye, tynne skyer lager ringen. Slike skyer kommer ofte foran et lavtrykk.
4 # En gammel resept sier at en plante «renser blodet». Hvordan kan man undersøke det? # Teste den på en trygg måte i laboratoriet # Spise mye av den og se hva som skjer|Spørre folk om den smaker veldig bittert|Se om den vokser godt i hagen til naboen # Medisiner blir testet grundig før mennesker får dem. Mange planter er giftige, så dette er arbeid for forskere.
4 # Hvorfor kan tradisjonell kunnskap bli **feil** når klimaet endrer seg? # Isen og været er ikke som før # Kunnskapen har alltid vært feil|Folk glemmer alt de har lært|Ordene mister meningen når det er varmt # Regelen «isen er trygg i november» gjelder ikke lenger alle steder. Folk som ferdes ute, merker det først, og de lærer nytt.
4 # Et barn sier: «Bestemor sier at det blir regn når det lukter jord.» Hva er en lur måte å svare på? # «Vi noterer og ser om det stemmer.» # «Det er sant fordi hun er eldre enn oss.»|«Det er tull, for det står ikke i boka.»|«Vi må spørre på internett før vi lukter.» # Å teste er respekt. Lukten kommer faktisk når lufta blir fuktig, så hun kan ha rett.
5 # Den gamle bondekunnskapen sa at jorda måtte hvile hvert tredje år. Hvordan forklarer vi det i dag? # Næringen i jorda må få tid til å komme tilbake # Jorda blir for varm når det vokser noe på den|Det regner bare nok hvert tredje år|Plantene liker best jord som er helt hard # Bønder så virkningen lenge før noen forsto hvorfor. I dag kan man også dyrke kløver, som gir næring tilbake.
5 # Hvordan er forholdet mellom tradisjonell kunnskap og vitenskap, sett rettferdig? # De kan styrke hverandre, og begge kan ta feil # Vitenskapen er alltid best, så den andre trengs ikke lenger|Tradisjonell kunnskap er alltid best, for den er eldst|De handler om helt ulike ting og har ingenting med hverandre å gjøre # Begge bygger på erfaring fra naturen. De bruker ulike måter å samle og sjekke den på.
5 # Et firma vil selge et «urgammelt middel som kurerer alt». Hva er grunnen til å være skeptisk? # Ett middel kan ikke kurere alt # Alt som er gammelt, er farlig å ta i|Firmaer har ikke lov til å selge planter|Midler som virker, har alltid en dyr eske # «Gammelt» blir brukt som lokkemiddel i reklame. Ekte tradisjonell kunnskap handler om bestemte ting, og den sier også når noe ikke virker.`,
  P: `1 # Tradisjonell kunnskap er i bruk i dag. # Tradisjonell kunnskap hører bare til på museum.
1 # Mange medisiner har røtter i gammel kunnskap om planter. # Medisiner har aldri noe med gammel kunnskap å gjøre.
2 # Et stedsnavn kan fortelle om landskapet. # Stedsnavn er bare tilfeldige ord.
2 # Vitenskap og tradisjonell kunnskap kan samarbeide. # Vitenskap og tradisjonell kunnskap er fiender.
3 # Gammel kunnskap må også testes. # Gammel kunnskap er sann fordi den er gammel.
3 # Den som lærer noe av andre, bør si hvem de lærte av. # Kunnskap er gratis, så ingen trenger å nevnes.
4 # Kunnskapen må endres når naturen endrer seg. # Et råd som virket i 1950, virker alltid.
5 # Det finnes både gode og dårlige gamle råd. # Gamle råd er enten alle riktige eller alle gale.`,
  B: `1 # tradisjonell kunnskap # det folk har lært gjennom mange generasjoner
1 # never # ytterbarken på bjørka, brukt til tak og kar
2 # myte # en gammel fortelling som ikke trenger å være sann
2 # generasjon # alle som er omtrent like gamle
2 # árbediehtu # tradisjonell kunnskap på nordsamisk
3 # urfolk # folk som bodde i et område før staten der ble til
3 # kildehenvisning # å si hvor du har kunnskapen fra
4 # patent # enerett til å bruke en oppfinnelse
4 # værtegn # noe i naturen som skal varsle været`,
  K: `1 # Slik ble pilebark til medisin. # Folk drakk te av barken mot feber|Kjemikere fant stoffet i barken|En fabrikk lagde tabletter av et lignende stoff # Erfaringen kom først, forklaringen etterpå.
2 # Slik ble de forsvunne skipene funnet. # Skipene ble sittende fast i isen|Inuittene så dem og fortalte om det|Fortellingene gikk videre i generasjoner|Forskerne lyttet og lette på rett sted # Svaret hadde ligget i fortellingene hele tiden.
3 # Sett arbeidet i rekkefølge når forskere og folk som bor der, undersøker noe sammen. # De blir enige om hva de vil vite|De samler det folk allerede vet|De måler og noterter i ett år|De sammenligner svarene|De forteller alle hva de fant ut # Å gi svaret tilbake er en del av avtalen.
4 # Klassen vil teste et værtegn. Hva er en god rekkefølge? # Bestem hva tegnet sier|Noter tegnet og været hver dag|Tell hvor ofte det stemte|Sammenlign med å gjette hver dag # Uten å sammenligne med gjetning kan du bli lurt.`,
  Y: `1 # Kunnskap som gis videre fra eldre til yngre, er [tradisjonell|digital|hemmelig] kunnskap. Den er [i bruk i dag|borte].
2 # Bark mot [feber|kvalme|sult] ble til tabletter. Folk visste at den virket [før|etter] forskerne visste hvorfor.
3 # Et samisk navn som slutter på *jávri*, er et [vann|fjell|nes]. Slutter det på *johka*, er det en [elv|myr|øy].
4 # Et gammelt råd kan [testes|glemmes|gjettes]. Stemmer det omtrent halve gangene, er det som å [gjette|bevise].`,
  S: [{ n: [1, 5], sp: "Er dette tradisjonell kunnskap eller en moderne måling?", k: ["Tradisjonell kunnskap", "Måling med utstyr"], hint: "Er det erfaring gjennom generasjoner, eller tall fra et instrument?", t: `0 # Når og hvor fisken kommer inn til land
0 # Hvordan man legger never under torv på taket
0 # Hvilke planter som farger garn gult
0 # Hvordan man finner vei etter bølger og stjerner
0 # Når torvmosen er tørr nok til å isolere
1 # Temperaturen hver time fra en værstasjon
1 # Bilder av skogen fra satellitt
1 # pH-verdien i innsjøen
1 # Vekta på snøen i gram per liter
1 # DNA fra to laksebestander` }],
  V: { Q: 4 },
  X: [[2.4, 1, 5, bidQ], [1.8, 1, 5, navnQ], [1.6, 2, 5, tegnQ], [1.4, 1, 5, dataQ(D7R)]]
});
}
