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
  const X1 = Math.max(...D.xs), sx = pent(X1 / 6), x1 = Math.ceil(X1 / sx - 1e-9) * sx, Y1 = Math.max(...m), sy = pent(Y1 / 5), y1 = Math.ceil(Y1 / sy + .2) * sy;
  return F.graf({ x: [0, x1], y: [0, y1], steg: sx, stegY: sy, h: 250, xnavn: enh(D.x), ynavn: enh(D.y), linje: D.xs.slice(1).map((v, i) => ({ x1: D.xs[i], y1: m[i], x2: v, y2: m[i + 1], farge: "bla" })), punkt: D.xs.map((v, i) => ({ x: v, y: m[i], farge: "bla", d: 0 })) });
};
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? tall(v) : v, tall(m[i])])]);
const dataQ = L => (r, n) => {
  const D = r.av(L.filter(x => n >= x.n[0] && n <= x.n[1])), Q = D.Q || (D.Q = lesQ(D.q)), d = (String(D.ys.find(v => v % 1) || "").split(".")[1] || "").length, rund = v => +v.toFixed(d), m = D.ys.map(v => rund(v + (D.sl ? r.des(-D.sl, D.sl, d) : 0)));
  const kan = Q.filter(q => q.n <= n && q.n >= n - 1), mer = kan.length ? kan : Q.filter(q => q.n <= n), hode = `${D.hva}\n\n`, e = D.y[1] || undefined, nv = v => typeof v === "number" ? `${tall(v)}${D.x[1] ? " " + D.x[1] : ""}` : `«${v}»`, k = r.des(0, 1, 3);
  if (D.ut && n > 2 && k < .22) { const i = r.hel(1, m.length - 2), a = [...m], opp = r.sjanse(.5), sp = Math.max(...m) - Math.min(...m); a[i] = rund(m[i] + (opp || m[i] < sp * .7 ? 1 : -1) * sp * r.des(.55, .75, 2)); return { type: "valg", sp: hode + "Hvilken måling bør de sjekke på nytt?", fig: visData(D, a, "tabell"), svar: nv(D.xs[i]), feil: r.trekk(D.xs.filter((_, j) => j !== i), 3).map(nv), losning: `Målingen ved ${nv(D.xs[i])} er ${tall(a[i])}${e ? " " + e : ""}. Den passer ikke inn mellom de andre. Kanskje noe gikk galt? De bør måle på nytt og fortelle om det, ikke bare stryke tallet.`, hint: "Se om tallene følger et mønster. Hvilket tall bryter det?" }; }
  if (!mer.length || D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (!mer.length || n < 2 || k > .86) return { type: "tall", sp: hode + `Hva var **${D.y[0].toLowerCase()}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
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
  { n: 3, hode: ["", "Cellekjerne", "Celler", "Lager egen mat"], r: [["bakterie", "nei", "én", "bare noen få"], ["dyr", "ja", "mange", "nei"], ["plante", "ja", "mange", "ja"], ["sopp", "ja", "som oftest mange", "nei, suger opp næring"], ["encellet alge", "ja", "én", "ja"]] },
  { n: 3, hode: ["", "Ekte røtter", "Sprer seg med", "Eksempel"], r: [["mose", "nei", "sporer", "bjørnemose"], ["bregne", "ja", "sporer", "einstape"], ["bartre", "ja", "frø i kongler", "furu"], ["blomsterplante", "ja", "frø i frukt eller nøtt", "eik"]] },
  { n: 4, hode: ["", "Skjelett", "Kropp", "Eksempel"], r: [["leddyr", "skall utenpå", "delt i ledd, bein med ledd", "krabbe"], ["bløtdyr", "ingen, men ofte skall", "myk", "blekksprut"], ["pigghud", "plater under huden", "fem like deler", "sjøstjerne"], ["nesledyr", "ingen", "to hudlag med nesleceller", "manet"], ["virveldyr", "ryggrad inni", "som oftest fire lemmer", "frosk"]] }
];
const kjennQ = (r, n) => { const T = r.av(KT.filter(t => t.n <= n + 1 && t.n >= Math.min(n - 2, 2))), x = r.av(T.r), i = T.r.indexOf(x), kol = r.trekk([1, 2, 3], n > 3 ? 2 : 3).sort(), uteks = n > 3 && T.hode[3] === "Eksempel" ? [1, 2] : kol, fig = F.tabell([["Kjennetegn", "Hos den ukjente"], ...uteks.map(k => [T.hode[k], x[k]])]); if (r.sjanse(.55)) return { type: "valg", sp: "En forsker har funnet noe ukjent og fylt ut skjemaet. Hvilken gruppe hører det til?", fig, svar: stor1(x[0]), feil: r.trekk(T.r.filter(y => y !== x), 3).map(y => stor1(y[0])), losning: `**${stor1(x[0])}:** ${T.hode.slice(1).map((h, j) => `${h.toLowerCase()} ${x[j + 1]}`).join("; ")}.`, hint: `Se på ${T.hode[uteks[0]].toLowerCase()} først.` }; const k = r.av([1, 2]), andre = [...new Set(T.r.filter(y => y !== x).map(y => y[k]))].filter(v => v !== x[k]); if (andre.length < 2) return kjennQ(r, n); return { type: "valg", sp: `Hva passer i ruta for **${x[0]}**?`, fig: F.tabell([[T.hode[0] || "Gruppe", T.hode[k]], ...T.r.map(y => [stor1(y[0]), y === x ? "**?**" : y[k]])]), svar: stor1(x[k]), feil: r.trekk(andre, Math.min(3, andre.length)).map(stor1), losning: `Hos ${x[0]} er det ${x[k]}.`, hint: "Tenk på et eksempel fra den gruppa." }; };
/* Særtrekk: grad # art # gruppe # særtrekk # hva det hjelper med # galt|galt (andre særtrekk som er tull for denne) */
const SERT = R(`1 # flaggermusa # pattedyr # finner insekter med ekko
1 # humla # insekt # fyller kurver på beina med pollen
1 # soldoggen # plante # fanger insekter på klissete blader
2 # hoggormen # krypdyr # føder levende unger
2 # stålormen # krypdyr # kan slippe halen når noe griper den
2 # isbjørnen # pattedyr # har svart hud under den lyse pelsen
2 # rypa # fugl # får fjær på beina og hvit drakt om vinteren
3 # blekkspruten # bløtdyr # har tre hjerter og kan forandre farge
3 # torvmosen # plante # suger opp mange ganger sin egen vekt i vann
3 # sjøstjernen # pigghud # kan vokse ut nye armer
3 # reinen # pattedyr # har øyne som blir blå om vinteren
4 # laven # sopp og alge i samarbeid # kan leve på bare steinen
4 # meitemarken # leddorm # er både hunn og hann på en gang
4 # nebbdyret # pattedyr # legger egg, men gir ungene melk
5 # bjørnedyret # sin egen dyregruppe # tåler å tørke helt ut og våkne til liv igjen
5 # grønlandshaien # fisk # vokser så sakte at den trolig kan bli over 250 år
5 # korallen # nesledyr # bygger rev av kalk som mange andre arter bor i`).map(([n, a, g, s]) => ({ n: +n, a, g, s }));
const sertQ = (r, n) => { const l = SERT.filter(x => Math.abs(x.n - n) < 2), x = r.av(l), v = r.des(0, 1, 2); if (v < .4) { const feil = [...new Set(l.filter(y => y.g !== x.g).map(y => y.g))]; if (feil.length >= 3) return { type: "valg", sp: `**${stor1(x.a)}** ${x.s}. Hvilken gruppe hører den til?`, svar: stor1(x.g), feil: r.trekk(feil, 3).map(stor1), losning: `${stor1(x.a)}: ${x.g}. Et særtrekk kan være rart, men det er kroppen og slektskapet som bestemmer gruppa.`, hint: "Tenk på hvordan kroppen er bygd." }; } if (v < .7) return { type: "valg", sp: `Hva er et særtrekk hos **${x.a}**? Den ${r.sjanse(.5) ? "hører til" : "er i"} gruppa ${x.g}.`, svar: stor1(x.s), feil: r.trekk(l.filter(y => y !== x), 3).map(y => stor1(y.s)), losning: `${stor1(x.a)} ${x.s}. Slike særtrekk er tilpasninger til måten arten lever på.`, hint: "Hvor lever den, og hva trenger den der?" }; const t = r.trekk(l, 3); return { type: "par", sp: "Hvilket særtrekk hører til hvilken art?", par: t.map(y => [stor1(y.a), y.s]), losning: t.map(y => `${stor1(y.a)} ${y.s}.`).join("\n"), hint: "Begynn med den du er sikrest på." }; };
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
  gran7: () => rad([[F.plante("bjornemose", { b: 80 }), "sporer"], [F.plante("bregne", { b: 80 }), "sporer"], [F.plante("furu", { b: 80, del: "frukt" }), "frø i kongle"], [F.plante("eik", { b: 80, del: "frukt" }), "frø i nøtt"]], 80)
});
lag({
  id: "nf7-artsgrupper", kap: "Livet på jorda", navn: "Livets grupper og særtrekk", ikon: "🧬", om: "Fra bakterier til blekkspruter: hvem hører sammen, og hva gjør dem spesielle?",
  forklar: () => [
    { t: "Et menneske, ei bjørk og bakteriene i yoghurten har noe felles. Alle stammer fra det samme livet, som oppsto for over 3,5 milliarder år siden. Alt som lever, er én svær familie. Trykk på greinene.", f: FIG.dom() },
    { t: "Det første store skillet er inni cellene. **Bakterier** har ingen cellekjerne. Arvestoffet ligger fritt. Dyr, planter, sopp og alger har celler **med** kjerne.", f: FIG.bakt() },
    { t: "Gruppene ligger inni hverandre som esker. Haren er et pattedyr. Pattedyrene ligger i esken *virveldyr*, som ligger i esken *dyr*. Derfor har haren kjennetegn fra **alle** eskene: celler med kjerne, ryggrad og pels." },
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
const VN7 = { gress: "gresset", blabaer: "blåbærlyngen", bjork: "bjørka", mus: "musa", hare: "haren", larve: "larvene", rev: "reven", kjottmeis: "kjøttmeisen", gaupe: "gaupa", hubro: "hubroen", reinlav: "reinlaven", lemen: "lemenet", rype: "rypa", rein: "reinen", fjellrev: "fjellreven", kongeorn: "kongeørna", jerv: "jerven", planteplankton: "planteplanktonet", dyreplankton: "dyreplanktonet", lodde: "lodda", sild: "silda", torsk: "torsken", lunde: "lunden", sel: "selen", spekkhogger: "spekkhoggeren", sukkertare: "tareplantene", alger: "algene", kraakebolle: "kråkebollene", snegle: "sneglene", krabbe: "krabbene", oter: "oteren" };
const spiser = (N, x) => N.pil.filter(p => p[1] === x).map(p => p[0]), spisesAv = (N, x) => N.pil.filter(p => p[0] === x).map(p => p[1]), alleI = N => N.niv.flat().filter(Boolean);
const nettQ = (r, n) => {
  const N = r.av(NETT7.filter(x => x.n <= Math.max(1, n - 1) && (n < 3 || r.sjanse(.9)))), A = alleI(N), tegn = o => F.naeringsnett(N.niv, N.pil, o || {}), v = n < 2 ? r.av(["spiser", "teller"]) : n < 4 ? r.av(["spiser", "teller", "borte", "konk", "forst"]) : r.av(["borte", "konk", "forst", "kaskade", "borte"]);
  if (v === "spiser") { const x = r.av(A.filter(a => spiser(N, a).length)), s = spiser(N, x), feil = r.trekk(A.filter(a => !s.includes(a) && a !== x), 3); return s.length > 1 ? { type: "flervalg", sp: `Hva spiser **${VN7[x]}** i dette nettet?`, fig: tegn(), riktige: s.map(a => stor1(VN7[a])), feil: feil.map(a => stor1(VN7[a])), losning: { t: `Følg pilene bakover. De peker **til** den som spiser. ${stor1(VN7[x])} får energi fra ${og(s.map(a => VN7[a]))}.`, f: tegn({ lys: [x] }) }, hint: "Pilene går fra maten til den som spiser." } : { type: "valg", sp: `Hva spiser **${VN7[x]}** i dette nettet?`, fig: tegn(), svar: stor1(VN7[s[0]]), feil: feil.map(a => stor1(VN7[a])), losning: { t: `Pila går fra ${VN7[s[0]]} til ${VN7[x]}. ${stor1(VN7[x])} er avhengig av bare denne maten. Slike arter er ekstra sårbare.`, f: tegn({ lys: [x] }) }, hint: "Følg pilene bakover fra den som spiser." }; }
  if (v === "teller") { const x = r.av(A.filter(a => spisesAv(N, a).length > (n < 2 ? 0 : 1)) ), s = spisesAv(N, x); return { type: "tall", sp: `Hvor mange arter i nettet spiser **${VN7[x]}**?`, fig: tegn(), svar: s.length, enhet: s.length === 1 ? "art" : "arter", losning: { t: `Det går ${s.length === 1 ? "én pil" : `${tallord(s.length)} piler`} ut fra ${VN7[x]}: til ${og(s.map(a => VN7[a]))}.`, f: tegn({ lys: [x] }) }, hint: "Tell pilene som går ut fra den." }; }
  if (v === "konk") { const par = []; for (const a of A) for (const b of A) if (a < b && spiser(N, a).some(x => spiser(N, b).includes(x))) par.push([a, b]); if (par.length) { const [a, b] = r.bland(r.av(par)), felles = spiser(N, a).filter(x => spiser(N, b).includes(x)), feil = A.filter(x => x !== a && x !== b && spiser(N, x).length && !spiser(N, x).some(y => spiser(N, a).includes(y))); if (feil.length >= 2) return { type: "valg", sp: `Hvem **konkurrerer** med ${VN7[a]} om den samme maten?`, fig: tegn(), svar: stor1(VN7[b]), feil: r.trekk(feil, Math.min(3, feil.length)).map(x => stor1(VN7[x])), losning: { t: `Begge spiser ${og(felles.map(x => VN7[x]))}. Blir det lite av den maten, går det ut over begge.`, f: tegn({ lys: [felles[0]] }) }, hint: "Finn to piler som starter på samme sted." }; } }
  if (v === "kaskade") { const kj = []; for (const c of A) for (const b of spiser(N, c)) for (const a of spiser(N, b)) if (spisesAv(N, b).length === 1 && spiser(N, b).length === 1 && !spiser(N, c).includes(a)) kj.push([a, b, c]); if (kj.length) { const [a, b, c] = r.av(kj); return { type: "valg", sp: `Tenk deg at **${VN7[c]}** blir helt borte. Hva skjer trolig med **${VN7[a]}** etter en stund?`, fig: tegn({ fjern: [c] }), valg: ["Det blir mindre av den", "Det blir mer av den", "Ingenting skjer", "Den begynner å spise kjøtt"], svar: "Det blir mindre av den", losning: `Uten ${VN7[c]} blir det flere som ${VN7[b]}. De spiser mer av ${VN7[a]}. Virkningen går gjennom **to** ledd, og derfor er den lett å overse.`, hint: `Hvem holdt ${VN7[b]} nede?` }; } }
  if (v === "borte") { const muligheter = A.filter(x => spisesAv(N, x).length); const x = r.av(muligheter), mister = A.filter(y => spiser(N, y).length && spiser(N, y).every(z => z === x)); const feil = A.filter(y => y !== x && !mister.includes(y) && spiser(N, y).length); if (mister.length === 1 && feil.length > 1) return { type: "valg", sp: `Hvem mister **all** maten sin hvis ${VN7[x]} blir borte?`, fig: tegn(), svar: stor1(VN7[mister[0]]), feil: r.trekk(feil, Math.min(3, feil.length)).map(y => stor1(VN7[y])), losning: { t: `${stor1(VN7[mister[0]])} har bare denne maten i nettet. De andre har noe annet å spise.`, f: tegn({ fjern: [x] }) }, hint: "Se etter en art med bare én pil inn." }; if (!mister.length && r.sjanse(.6)) return { type: "valg", sp: `Hva skjer hvis **${VN7[x]}** blir borte?`, fig: tegn({ fjern: [x] }), svar: "Ingen mister all maten sin", feil: [`${stor1(VN7[r.av(spisesAv(N, x))])} dør ut`, "Alle dyrene i nettet får mer mat", "Nettet forandrer seg ikke i det hele tatt"], losning: `Alle som spiste ${VN7[x]}, har også noe annet. Men de må leve av mindre, og de som konkurrerte om maten, får det lettere.`, hint: "Sjekk hver art som hadde pil fra den." }; }
  const x = r.av(A.filter(a => spisesAv(N, a).length && spiser(N, a).length)), y = r.av(spisesAv(N, x)), opp = r.sjanse(.5); return { type: "valg", sp: opp ? `**${stor1(VN7[y])}** blir borte fra ${N.navn}. Hva skjer trolig **først** med ${VN7[x]}?` : `**${stor1(VN7[x])}** blir borte fra ${N.navn}. Hva skjer trolig **først** med ${VN7[y]}?`, fig: tegn({ fjern: [opp ? y : x] }), valg: opp ? ["Det blir flere av den", "Det blir færre av den", "Den blir større", "Ingenting"] : ["Den får mindre mat", "Den får mer mat", "Den slutter å spise", "Ingenting"], svar: opp ? "Det blir flere av den" : "Den får mindre mat", losning: opp ? `${stor1(VN7[y])} spiste ${VN7[x]}. Uten den er det færre som jakter på den, og bestanden kan vokse.${spisesAv(N, x).length > 1 ? " Men her er det flere som spiser den, så virkningen blir mindre." : ""}` : `${stor1(VN7[y])} spiste ${VN7[x]} og må klare seg med ${og(spiser(N, y).filter(z => z !== x).map(z => VN7[z])) || "noe annet"}.`, hint: "Spiser den, eller blir den spist?" };
};
/* Samliv: grad # A # B # type # hvorfor */
const SAMLIV = R(`1 # humla # blomsten # begge har nytte # Humla får nektar, og blomsten får spredt pollen.
1 # flåtten # elgen # den ene skader den andre # Flåtten suger blod, og elgen får ingenting igjen.
1 # haren # reven # den ene spiser den andre # Reven spiser haren for å leve.
2 # algen # soppen i en lav # begge har nytte # Algen lager sukker, og soppen gir vann og feste.
2 # maurene # bladlusene # begge har nytte # Maurene får søtt sukkervann og passer på bladlusene.
2 # lakselusa # laksen # den ene skader den andre # Lakselusa spiser skinnet på laksen.
3 # sopptrådene i jorda # grana # begge har nytte # Soppen gir treet vann og mineraler, og treet gir soppen sukker.
3 # bakteriene i tarmen # deg # begge har nytte # De hjelper deg å fordøye maten og får et varmt sted å bo.
3 # kjøttmeisen # hakkespettens gamle hull # bare den ene har nytte # Kjøttmeisen får et reir, og hakkespetten har flyttet ut.
4 # gjøken # heipiplerka # den ene skader den andre # Gjøken legger egget sitt i reiret, og ungen dytter ut de andre.
4 # laven som vokser på barken # treet # bare den ene har nytte # Laven får lys og feste. Treet får verken skade eller hjelp.
4 # rødreven # fjellreven # de konkurrerer om det samme # Begge vil ha de samme hiene og maten.
5 # ulven # beveren # den ene spiser den andre # Der ulven tar bever, blir det færre demninger og mindre våt skog.
5 # granskogen # bjørka # de konkurrerer om det samme # Begge vil ha lyset og plassen. Når grana blir høy, får bjørka for lite lys.`).map(([n, a, b, t, h]) => ({ n: +n, a, b, t, h }));
const TYPER7 = ["Begge har nytte", "Den ene skader den andre", "Den ene spiser den andre", "Bare den ene har nytte", "De konkurrerer om det samme"];
const samQ = (r, n) => { const l = SAMLIV.filter(x => Math.abs(x.n - n) < 2), x = r.av(l); if (r.sjanse(.35) && l.length > 4) { const t = r.trekk(l, 5), k = [...new Set(t.map(y => y.t))]; if (k.length > 1 && k.length < 5) return { type: "sorter", sp: "Hva slags samliv er dette?", kurver: k.map(stor1), ting: t.map(y => [`${stor1(y.a)} og ${y.b}`, k.indexOf(y.t)]), losning: t.map(y => `**${stor1(y.a)}:** ${y.h}`).join("\n"), hint: "Hvem får noe ut av det?" }; } return { type: "valg", sp: `Hva slags samliv er det mellom **${x.a}** og **${x.b}**?`, svar: stor1(x.t), feil: r.trekk(TYPER7.filter(t => t.toLowerCase() !== x.t), 3), losning: `${pkt(x.h)}${x.t === "begge har nytte" ? " Slikt samarbeid kalles **symbiose**." : x.t === "den ene skader den andre" ? " Den som skader, kalles en **parasitt**." : ""}`, hint: "Hva får den ene, og hva får den andre?" }; };
/* Energi og miljøgift i en kjede */
const KJ7 = [["gress", "hare", "gaupe"], ["planteplankton", "dyreplankton", "sild", "torsk"], ["planteplankton", "dyreplankton", "lodde", "sel"], ["bjork", "larve", "kjottmeis", "hubro"].slice(0, 3)];
const energiQ = (r, n) => {
  const k = r.av(KJ7).slice(0, n < 3 ? 3 : 4), start = r.av([10000, 20000, 50000, 80000]), gift = n > 2 && r.sjanse(.45); if (gift) { const g0 = r.av([1, 2, 3, 5]), i = r.hel(1, k.length - 1); return { type: "tall", sp: `En miljøgift hoper seg opp i kjeden og blir **ti ganger** sterkere for hvert ledd. ${stor1(VN7[k[0]])} har ${g0} enhet${g0 > 1 ? "er" : ""}. Hvor mye får **${VN7[k[i]]}**?`, fig: F.naeringskjede(k), svar: g0 * 10 ** i, enhet: "enheter", losning: `$${g0}\\cdot 10${"\\cdot 10".repeat(i - 1)}=${tall(g0 * 10 ** i)}$. Dyra spiser mange av dem under seg, men giften blir værende i kroppen. Derfor er det topprovdyrene det går verst med.`, hint: "Gang med 10 for hvert steg oppover." }; }
  const i = r.hel(1, k.length - 1); return { type: "tall", sp: `Bare omtrent **en tidel** av energien går videre til neste ledd. ${stor1(VN7[k[0]])} har ${tall(start)} enheter energi. Hvor mye når **${VN7[k[i]]}**?`, fig: F.naeringskjede(k), svar: start / 10 ** i, enhet: "enheter", losning: { t: `Del på 10 for hvert ledd. $${tall(start)}:10${":10".repeat(i - 1)}=${tall(start / 10 ** i)}$. Resten er brukt til å leve og blir varme. Derfor finnes det mange harer og få gauper.`, f: F.energipyramide(k, { start, andel: .1, enhet: "" }) }, hint: `Du må dele på 10 ${i === 1 ? "én gang" : `${tallord(i)} ganger`}.` };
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
    { t: "Kråkeboller gnager på tareplanter. Krabber spiser kråkeboller. Forsvinner krabbene, blir det mange kråkeboller, og da forsvinner **taren**. Ingen har rørt taren direkte. Slike virkninger går gjennom flere ledd, og de er vanskelige å se.", f: FIG.tare() },
    { t: "Et næringsnett viser hvem som **lever av** hvem. Trykk på artene, og let etter en som har bare **én** pil inn. Den er ekstra sårbar.", f: F.bilde("naeringsnett", { utforsk: true }) },
    { t: "Noen ganger har begge nytte av hverandre. Sopptråder under bakken gir treet vann og mineraler, og treet gir soppen sukker. Slikt samarbeid kalles **symbiose**. En **parasitt** er det motsatte: den ene tar, den andre taper.", f: FIG.mykB() },
    { t: "Andre slåss om det samme. Rødreven har trukket høyere opp i fjellet når vintrene er blitt mildere, og der tar den hi og mat fra fjellreven. Det kalles **konkurranse**. Den som er best tilpasset akkurat der, klarer seg best.", f: FIG.konk() },
    { t: "Energien siver ut underveis. Et rovdyr får bare omtrent **en tidel** av energien i leddet under seg. Resten har dyret brukt på å holde varmen og bevege seg. Derfor er det få topprovdyr, og de trenger store områder.", f: FIG.pyr() },
    { t: "Andre ting blir **ikke** brukt opp på veien. Noen miljøgifter blir værende i kroppen og hoper seg opp for hvert ledd. Trykk på dyra i kjeden, og se hvem som får mest.", f: FIG.gift() },
    { t: "Se på harer og gauper. Bestandene svinger, men ikke i takt. Hvilken kurve kommer først? Endre antallet gauper ved starten, og se hva som skjer.", f: F.sim("rovdyrbytte", { harer: 100, gauper: 10 }) },
    { t: "Noen arter betyr mer enn antallet tilsier. Uten bier får du færre bær. Uten rovdyr kan beitedyr spise opp skogen de lever i. En slik art kalles en **nøkkelart**.\n\n**Husk:** se etter hvem som lever av hvem, hvem som samarbeider, og hva som skjer to ledd unna. Tar du bort én brikke, beveger hele nettet seg." }
  ],
  Q: `1 # Hva viser pilene i et **næringsnett**? # Hvem maten går til # Hvem som er sterkest|Hvor dyrene bor|Hvor gamle dyrene er # Pila går fra den som blir spist, til den som spiser.
1 # Hva kaller vi det når begge har nytte av hverandre? # symbiose # konkurranse|jakt|flukt # Humla og blomsten er et godt eksempel.
1 # Hva er en **parasitt**? # En som lever av en annen og skader den # En som hjelper alle andre i skogen|Et dyr som bor alene hele livet|En plante som vokser svært sakte # Flåtten og lakselusa er parasitter.
1 # Hva skjer trolig med musene hvis reven blir borte? # Det blir flere av dem # Det blir færre av dem|De flytter til en annen skog|De begynner å jakte på fugler # Færre fiender betyr at flere mus overlever.
2 # Hva konkurrerer trærne i en tett skog mest om? # lys og plass # mus og rev|lyder om natta|hvem som blir eldst # Den som blir høyest, får mest lys. De andre må klare seg i skyggen.
2 # Hvorfor er det færre gauper enn harer? # Bare en liten del av energien går videre # Gaupa bruker energien på å løpe seg sliten|Harene er flinkere til å gjemme seg enn før|Gaupa får bare én unge hver gang # Omtrent en tidel når neste ledd. Derfor kan ikke skogen fø mange store rovdyr.
2 # En art spiser bare **én** bestemt plante. Hva er risikoen? # Forsvinner planta, forsvinner arten # Arten blir raskt smartere enn de andre|Planta får ingen frø lenger|Arten vil spise andre arter i stedet # Å ha flere matkilder er som å ha reservehjul. Det gir trygghet.
3 # Bier og humler dør på et sted. Hvem merker det **sist**? # et topprovdyr som gaupa # de ville blomstene|bærene på buskene|fuglene som spiser bær # Virkningen må gå gjennom blomster, bær, fugler og smådyr før den når rovdyret øverst.
3 # Hvorfor svinger kurven til gaupa litt **etter** kurven til harene? # Gaupa får flere unger når det er mye mat # Gaupa må vente på vinteren|Harene varsler gaupa om faren|Gaupa liker best å leve i små flokker # Først må det bli mye hare. Deretter overlever flere gaupeunger, og det tar tid.
3 # Hvorfor spiser vi helst små torsker og sjelden store haier? # Miljøgift hoper seg opp høyt i kjeden # Haier smaker alltid salt og søtt|Haien har for mange bein i kroppen|Torsk er lettere å vaske # Store og gamle rovdyr kan ha samlet gift i mange år. I Norge gjelder det råd for hvor mye stor kveite og innlandsfisk gravide bør spise.
3 # Hva er en **nøkkelart**? # en art mange andre er avhengige av # en art med en nøkkelformet hale|den arten det finnes flest av|den største arten i området # Beveren er ett eksempel. Dammen den lager, blir hjem for frosker, insekter og fugler.
4 # Beveren feller trær og lager dam. Hvorfor kan det hjelpe **andre** arter? # Dammen blir et nytt våtmarksområde # Trærne vokser fortere når de er felt|Beveren skremmer bort alle rovdyr|Alle trær bør felles før de blir gamle # En art kan endre stedet den bor på, og lage hjem for andre. Slike arter kalles økosystemingeniører.
4 # En ny art kommer til et vann der den ikke hører til. Hva er mest avgjørende for om det går galt? # Om noen spiser den der # Om den har et navn på norsk|Hvor stor den er på bilder|Om den er pen å se på # Uten fiender kan den bli svært mange og ta maten fra de andre. Derfor skal vi aldri sette ut fisk eller planter i naturen.
4 # Hva er forskjellen på en **indirekte** og en **direkte** virkning? # Den indirekte går gjennom en tredje art # Den indirekte er alltid mindre viktig|Den direkte tar mye lengre tid|Den direkte skjer bare i havet # Krabben spiser kråkeboller. Taren vokser. Krabben har aldri rørt taren.
4 # To planter bruker de samme næringsstoffene i jorda. Den ene har dype røtter. Hva er fordelen? # De henter vann og næring fra ulik dybde # Den ene spiser den andre til slutt|Røttene lager mat til begge|Den ene kan flytte seg om natta # Å dele på plassen gjør at begge kan leve der. Det kalles å ha ulik **nisje**.
5 # Kyr på beite gir flere blomsterarter enn når enga får stå. Hvordan kan det gå an? # Kyrne spiser de høyeste plantene, så de små får lys # Kyrne planter frø med mulen sin|Blomstene liker best å bli tråkket på|Kyrne spiser bare ugress i enga # Uten beiting vokser det busker som tar alt lyset. Derfor er gammel slåtteeng blant de mest truede naturtypene i Norge.
5 # Hvorfor er det vanskelig å forutsi hva som skjer når en art forsvinner? # Virkningen kan gå gjennom mange ledd # Ingen har studert næringsnett før|Naturen følger ingen regler i det hele tatt|Dyrene bestemmer seg først etterpå # Forskere kan likevel si noe om hva som er sannsynlig. Med mer data blir de flinkere.
5 # Bønder i en dal sprøyter mot insekter for å redde avlingen. Neste år er det enda flere skadeinsekter. Hvordan er det mulig? # Sprøyten tok også dem som spiste skadeinsektene # Insektene ble sure og lærte seg å gjemme seg|Avlingen ble større av sprøyten|Skadeinsektene er i slekt med planten # Fiendene forsvant sammen med skadedyrene. Skadedyrene kom fort tilbake, for det er alltid nok mat til dem.`,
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
3 # Gamle trær blir hogd, og flaggspetten mister reirplassen # Artene mister leveområdet
4 # Havet blir varmere, og fisken flytter nordover # Klimaet endrer seg
4 # Storfugl blir jaktet mer enn bestanden tåler # Vi fanger for mye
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
    { t: "Når et leveområde blir delt opp, får hver art mindre plass, og noen blir borte. I Norge var **2752 arter truet** i 2021 (Artsdatabanken). For ni av ti av dem er årsaken at arealet brukes til noe annet.", f: FIG.rodl() },
    { t: "Et godt tiltak treffer **årsaken**. Mangler humlene mat? Da hjelper det ikke å sette opp fuglekasser. Spør først: Hvem trenger hjelp, og hva mangler de? Mat, vann, skjul eller et sted å få unger?" },
    { t: "En eng uten slått gror igjen, og da forsvinner lyset til de små blomstene. Noen arter trenger altså at vi **bruker** naturen, bare på den gamle måten. I 2025 sto slåttemyr og gammel slåtteeng på lista over truede naturtyper.", f: FIG.slaatt() },
    { t: "Dette kan dere gjøre på skolen: sette opp fuglekasser, la en kant stå uslått, bygge en haug av kvister, rydde søppel, fjerne fremmede arter og plante busker med bær. Alt kan måles." },
    { t: "Så må dere **måle**. Tell før, og tell igjen året etter, på samme sted og samme tid. Uten tall vet dere ikke om det virket. Å se at noe **ikke** virket, er også nyttig.", f: FIG.ring7() },
    { t: "Noen tiltak er for store for én skole. Da trengs kommunen, staten eller mange land sammen. En myr som blir stående, holder på karbon i tusenvis av år. Hvem som skal betale, og hva plassen skal brukes til, er noe folk må bli enige om." },
    { t: "Meld fra om det dere finner. På **Artsobservasjoner** kan alle registrere arter, og forskere bruker opplysningene. Finner dere en syk eller fredet art, skal den ikke røres.\n\n**Husk:** finn årsaken, gjør ett tiltak, og mål. Små steder med riktig vern kan bety mye.", f: emo("🐝", "🌼", "🦔") }
  ],
  Q: `1 # Hva trenger en humle mest av alt? # blomster hele sommeren # et kart over hele hagen|en stor og kortklipt plen|en kopp med vann om natta # Den lever av nektar og pollen. Blir det en uke uten blomster, kan dronninga sulte.
1 # Hvorfor lar vi løv ligge i en del av hagen? # Smådyr bor i det om vinteren # Løv er pynt om vinteren|Det gjør at gresset vokser fortere|Fugler spiser bladene om våren # Under løvet er det tørrere og varmere. Insektene som bor der, er mat for fuglene om våren.
1 # Hva skal du gjøre med et sjeldent dyr du finner? # Se på det, ta bilde og la det være # Ta det med hjem og mate det|Flytte det til en tryggere skog|Fange det og vise det i klassen # Fotografer og skriv ned hvor du så det. Mange arter er fredet, og alle blir stresset av å bli flyttet.
1 # Hvor kan dere melde fra om arter dere har sett? # Artsobservasjoner # Yr|Nødnummeret 113|Skolens vaskeri # Alle kan registrere funn. Forskere bruker dem til å finne ut hvor artene lever.
2 # Hva betyr det at en art er **truet**? # Den står i fare for å bli borte fra landet # Den er farlig for mennesker|Den er forbudt å snakke om|Den bor bare i dyreparker # Rødlista viser hvor utsatt arter er. I 2021 var 2752 arter truet i Norge.
2 # Hvorfor er gammel slåtteeng så rik på blomster? # Den er slått hvert år uten mye gjødsel # Den er gjødslet mer enn andre enger|Den er sådd av bønder på 1800-tallet|Den ligger alltid ved sjøen # Mager jord og mye lys gir plass til mange små planter. Når ingen slår, tar busker og trær over.
2 # Hvorfor er **fremmede arter** et problem? # De kan ta over for arter som hører til her # De snakker et annet språk|De er alltid større enn våre arter|De kan bare leve i utlandet # Uten sine vanlige fiender kan de spre seg svært fort.
3 # Klassen satte opp fem fuglekasser. Ingen ble brukt. Hva bør de undersøke først? # Om hullet har riktig størrelse # Om fuglene kan lese hva som står på kassene|Om kassene bør males i sterke farger|Om det er for mange fugler i området # Kjøttmeis trenger et hull på omtrent 32 mm. Kassene bør henge med ryggen mot været.
3 # Dere vil vite om tiltaket virket. Hva er viktigst? # Å telle på samme sted og samme tid som før # Å telle på et nytt sted hver gang|Å telle bare når det er mange|Å telle så fort som mulig # Ellers sammenligner dere to ulike ting. Det gjelder i naturen akkurat som i klasserommet.
3 # Kommunen vil bygge i et område. Hva må gjøres **før** de bestemmer seg? # Undersøke hva som lever der # Vente til bygget er ferdig|Bestemme fargen på fasaden|Fjerne alle dyr fra området # I Norge skal kommunen ta naturen med i vurderingen. Uten kunnskap blir avgjørelsen dårlig.
3 # Hvorfor er en stor sammenhengende skog bedre enn ti små flekker? # Dyra kan bevege seg og finne maker # Trærne vokser fortere i store skoger|Det regner mindre i store skoger|Folk finner lettere fram der # Små grupper dør lettere ut. De har også mye kant, der det er mer vind og færre skjulesteder.
4 # En elev sier: «Vi verner jo områder, så da er alt i orden.» Hva er en god innvending? # Forurensning stopper ikke ved grensen # Vernede områder har egne dyrevakter|Vern gjelder bare om sommeren|Vern betyr at ingen kan gå der # Vern hjelper mye, men noen trusler kommer inn utenfra.
4 # Et tiltak virker på én art, men skader en annen. Hva er et klokt valg? # Finne ut hvem som trenger det mest # Alltid velge den største av dem|Alltid velge den mest kjente av dem|La begge klare seg selv # Å fjerne busker hjelper engblomster, men tar skjulestedet fra noen fugler. Kunnskap om hele området gir bedre valg.
4 # Hvorfor teller forskere de samme fuglene hvert år i tretti år? # Da ser de om det blir flere eller færre # Da får de betalt for lengre tid|Fuglene blir vant til å bli talt|Det er bare tradisjon og ingen vet hvorfor # Naturen varierer fra år til år. Først etter mange år blir mønsteret tydelig.
4 # En bonde får penger for å la noe av jorda være eng i stedet for åker. Hva er tanken bak? # Vi betaler for det naturen gir oss # Bonden har ikke lov til å dyrke noe|Jorda blir solgt til staten|Bonden slipper å arbeide mer # Bonden taper inntekt, og alle får nytte av pollinering og renere vann.
5 # Et vindkraftverk gir ren strøm, men ligger i et område med sjeldne fugler. Hva er selve dilemmaet? # To gode mål som står mot hverandre # En dum idé mot en god idé|Natur mot folk som hater natur|Fugler mot vindmøller i lufta # Klima og natur kan dra i hver sin retning. Fakta hjelper, men løsningen er et valg mennesker må ta.
5 # Etter et tiltak ble det flere arter, men færre av hver. Hva er en rimelig tolkning? # Flere arter deler nå på plassen # Tiltaket var en katastrofe for alle|Tiltaket var perfekt og kan avsluttes|Tallene må være feil # Når det kommer flere arter, blir det ofte færre av de vanligste. Først etter noen år ser vi om alle holder ut.
5 # Et land betaler et annet for å la regnskogen stå. Hvorfor kan det være lurt for begge? # Skogen gir karbon og arter som angår alle # Da kan det ene landet hogge resten|Regnskog trenger ingen penger|Da må ingen reise dit lenger # Regnskogen lagrer karbon og har flere arter enn noe annet sted. Norge betaler land som Brasil for å ta vare på skogen.`,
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
}
