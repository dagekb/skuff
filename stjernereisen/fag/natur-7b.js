/* Stjernereisen: naturfag, 7. trinn, andre del (teknologi, strøm og magnetisme, dilemmaer). Formatet står i OPPSKRIFT.md, og planen i plan/natur-7.js. */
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

/* ============================== TEKNOLOGISKE SYSTEMER ============================== */
/* System: grad # navn # sensor (måler) # styring (bestemmer) # del som gjør jobben # hva det løser */
const SYS7 = R(`1 # gatelyset # lyssensoren # programmet som sjekker om det er mørkt # lampa # at folk ser veien om natta
1 # automatdøra i butikken # bevegelsessensoren # programmet som sjekker om noen kommer # motoren som skyver døra # at alle kommer inn, også med rullestol eller handlevogn
1 # røykvarsleren # røyksensoren # kretsen som sjekker om det er røyk # sirenen # at folk våkner når det brenner
2 # panelovnen # temperatursensoren # termostaten som sammenligner med det du har valgt # varmeelementet # at rommet er passe varmt
2 # vaskemaskinen # sensoren for vannhøyde # programmet du har valgt # pumpa og trommelen # at klærne blir rene uten mye arbeid
2 # vanningssystemet i drivhuset # fuktighetssensoren i jorda # programmet som sjekker om det er tørt # vannpumpa # at plantene får nok vann når ingen er der
3 # robotstøvsugeren # avstandssensoren # programmet som velger vei # hjulene og børstene # at gulvet blir rent mens du gjør noe annet
3 # nødbremsen i en ny bil # kameraet og radaren # datamaskinen som sjekker om noe er for nært # bremsene # at bilen kan stoppe selv om føreren er uoppmerksom
3 # trafikklyset i krysset # sensoren under asfalten # programmet som teller biler # lampene # at bilene slipper fram i tur og orden
4 # insulinpumpa til en med diabetes # sensoren som måler sukkeret i kroppen # programmet som regner ut dosen # den lille pumpa # at blodsukkeret holder seg trygt hele døgnet
4 # flomvarslingen i elva # måleren for vannstand # programmet som sammenligner med faregrensen # meldingen til mobilene # at folk rekker å komme seg unna
5 # frostvarsleren i frukthagen # temperatursensoren nær bakken # programmet som sjekker om det blir under null # vannsprederne som dekker blomstene med is # at blomstene overlever en kald vårnatt
5 # vindturbinen # vindmåleren på toppen # datamaskinen som velger vinkelen på bladene # motorene som vrir bladene # at turbinen lager strøm, men stopper i storm`).map(([n, navn, inn, styr, ut, nytte]) => ({ n: +n, navn, inn, styr, ut, nytte }));
const sysQ = (r, n) => {
  const l = SYS7.filter(y => Math.abs(y.n - n) < 2), x = r.av(l), v = r.des(0, 1, 2), los = `**Måler:** ${x.inn}. **Bestemmer:** ${x.styr}. **Gjør:** ${x.ut}. Systemet sørger for ${x.nytte}.`;
  if (v < .4) { const k = r.av([["inn", "måler"], ["ut", "gjør jobben"], ["styr", "bestemmer"]]); return { type: "valg", sp: `Tenk på **${x.navn}**. Hvilken del **${k[1]}**?`, svar: stor1(x[k[0]]), feil: [...["inn", "styr", "ut"].filter(q => q !== k[0]).map(q => stor1(x[q])), "Folkene som bruker det"], losning: los, hint: "Sensoren måler, programmet bestemmer, og resten gjør jobben." }; }
  if (v < .7) { const y = r.av(l.filter(z => z !== x)); return { type: "sorter", sp: `Hva gjør delene i **${x.navn}** og **${y.navn}**?`, kurver: ["Måler", "Bestemmer", "Gjør jobben"], ting: r.bland([[x.inn, 0], [x.styr, 1], [x.ut, 2], [y.inn, 0], [y.styr, 1], [y.ut, 2]]).map(([t, k]) => [stor1(t), k]), losning: los, hint: "Spør om hver del: Sanser den, tenker den eller gjør den noe?" }; }
  const andre = r.trekk(l.filter(z => z !== x), 3); return { type: "valg", sp: `Hvilket behov løser **${x.navn}**?`, svar: stor1(x.nytte.replace("at ", "at ")), feil: andre.map(z => stor1(z.nytte)), losning: los, hint: "Hva ville vært vanskelig uten systemet?" };
};
/* Program med grense: [sensor, enhet, program-navn, gjør, ellers, min, maks, steg] */
const GR7 = [["lys", "%", "tenn lampa", "slukk lampa", 0, 100, 5, "<"], ["fukt", "%", "start vannpumpa", "stopp vannpumpa", 10, 90, 5, "<"], ["temperatur", "°C", "slå på vifta", "slå av vifta", 10, 40, 1, ">"], ["avstand", "cm", "stopp hjulene", "kjør framover", 2, 100, 2, "<"], ["temperatur", "°C", "slå på ovnen", "slå av ovnen", 5, 28, 1, "<"], ["lyd", "dB", "blink rødt", "lys grønt", 30, 100, 5, ">"]];
const INF7 = { "tenn lampa": "tenne lampa", "start vannpumpa": "starte vannpumpa", "slå på vifta": "slå på vifta", "stopp hjulene": "stoppe hjulene", "slå på ovnen": "slå på ovnen", "blink rødt": "blinke rødt" };
const TEGNORD = { "<": "er mindre enn", ">": "er større enn" };
const grenseQ = (r, n) => {
  const [s, e, ja, nei, lo, hi, st, op] = r.av(GR7), g = lo + st * r.hel(Math.round((hi - lo) / st * .35), Math.round((hi - lo) / st * .65)), sann = r.sjanse(.5), kant = n > 2 && r.sjanse(.3), under = g - st * r.hel(1, 4), over = g + st * r.hel(1, 4), v = kant ? g : (op === "<") === sann ? under : over, ok = op === "<" ? v < g : v > g, kode = [`hvis ${s} ${op} ${g}:`, `    ${ja}`, "ellers:", `    ${nei}`];
  if (n > 2 && r.sjanse(.4)) { const m = Array.from({ length: n > 3 ? 6 : 5 }, () => lo + st * r.hel(0, Math.round((hi - lo) / st))), ant = m.filter(x => op === "<" ? x < g : x > g).length; return { type: "tall", sp: `Sensoren måler: ${m.map(x => `${x} ${e}`).join(", ")}.\n\nHvor mange av gangene vil programmet **${INF7[ja]}**?`, fig: F.kode(kode), svar: ant, enhet: "ganger", losning: `Vilkåret er sant når ${s} ${TEGNORD[op]} ${g}. Det gjelder ${ant === 0 ? "ingen av tallene" : og(m.filter(x => op === "<" ? x < g : x > g).map(String))}.${m.includes(g) ? ` Akkurat ${g} teller ikke, for ${g} ${TEGNORD[op]} ikke ${g}.` : ""}`, hint: `Se på hvert tall: Er det ${op === "<" ? "mindre" : "større"} enn ${g}?` }; }
  return { type: "valg", sp: `Sensoren måler **${s} = ${v} ${e}**.\n\nHva gjør systemet?`, fig: F.kode(kode), valg: [stor1(ja), stor1(nei), "Begge deler samtidig", "Ingenting"], svar: stor1(ok ? ja : nei), losning: `Er ${v} ${TEGNORD[op].replace("er ", "")} ${g}? ${ok ? "Ja. Da kjøres linja rett under «hvis»" : "Nei. Da kjøres linja under «ellers»"}.${kant ? ` ${v} er akkurat lik grensen, og da er ikke vilkåret oppfylt.` : ""}`, hint: "Sett tallet inn i vilkåret, og se om det er sant." };
};
// En løkke som gjentar til målet er nådd
const lokkeQ = (r, n) => {
  const [hva, enh, steg, topp] = r.av([["fukt", "%", [5, 10], 90], ["temperatur", "°C", [1, 2, 3], 28], ["vannstand", "cm", [2, 5, 10, 20], 200], ["batteri", "%", [5, 10], 100]]), st = r.av(steg), k = r.hel(3, n > 3 ? 8 : 6), rest = n > 3 && st > 2 ? r.hel(1, st - 1) : 0, a = r.hel(1, 5) * st, m = a + st * k - rest, slutt = a + st * k, kode = slutt > topp ? null : [`${hva} = ${a}`, `så lenge ${hva} < ${m}:`, `    ${hva} = ${hva} + ${st}`, "si fra med et pip"], sp = r.sjanse(.5); if (!kode) return lokkeQ(r, n);
  return { type: "tall", sp: sp ? `Hver gang løkka kjøres, øker tallet med ${st}.\n\nHvor mange ganger kjøres løkka før det piper?` : `Hva er **${hva}** når det piper?`, fig: F.kode(kode), svar: sp ? k : slutt, enhet: sp ? "ganger" : enh, losning: `${Array.from({ length: k + 1 }, (_, i) => a + i * st).join(" → ")}. ${slutt} er ikke mindre enn ${m}, så løkka stopper etter ${k} ganger.${rest ? ` Den stopper ikke på akkurat ${m}, for den hopper ${st} om gangen.` : ""}`, hint: `Start på ${a}, og legg til ${st} helt til tallet ikke lenger er mindre enn ${m}.` };
};
/* Feilsøking: grad # systemet # det som skjer # årsak # galt|galt|galt # hvorfor */
const FEILS = R(`1 # nattlampa # Den lyser ikke, og batteriet er nytt. # Ledningen har løsnet # Rommet er for stort|Lampa er for gammel til å programmeres|Det er for mørkt for lampa # Uten hel krets går det ikke strøm. Sjekk koblingene først.
1 # vanningssystemet # Pumpa går hele tiden, også når det regner. # Sensoren ligger utenfor potta # Plantene er for tørste|Pumpa liker å gå|Vannet er for kaldt # Sensoren måler lufta, ikke jorda. Da tror programmet at det alltid er tørt.
2 # roboten som følger en strek # Den snurrer rundt på stedet. # Bare det ene hjulet får strøm # Streken er tegnet for tykt|Batteriet er for sterkt|Gulvet er for glatt til å snurre # Når ett hjul står stille, dreier roboten rundt det. Prøv hvert hjul for seg.
2 # nattlampa # Den lyser om dagen og slukker om natta. # Tegnet i vilkåret er snudd # Sola er for svak|Lampa er montert opp ned|Batteriet er snart tomt # Det står nok «hvis lys > 20» i stedet for «hvis lys < 20».
3 # døråpneren # Døra åpner seg når en flue flyr forbi. # Sensoren er stilt inn for følsomt # Flua har trykket på knappen|Motoren er for sterk|Døra er for lett # Grensen for hva som teller som bevegelse, må settes høyere.
3 # termostaten # Rommet blir 27 °C, selv om den står på 21 °C. # Sensoren sitter i trekken fra vinduet # Ovnen er for liten til rommet|Rommet er malt i mørke farger|Den som bor der, er for varm # Sensoren kjenner kald luft og tror at hele rommet er kaldt. Feilen er ikke i ovnen.
4 # robotstøvsugeren # Den stopper midt på et mørkt teppe. # Sensoren som skal finne trappekanter, ser ikke noe lys tilbake # Teppet er for rent til at den vil jobbe|Hjulene er redde for å kjøre på tepper|Den har støvsugd ferdig resten av huset # Den tror at gulvet er borte. Sensoren virker, men den blir lurt av den mørke fargen.
4 # flomvarsleren # Den sender hundre varsler på en time når vannet er akkurat ved grensen. # Målingen hopper litt over og litt under grensen # Folk har slått av mobilene sine|Vannet i elva er for skittent|Det er hundre ulike elver # En løsning er to grenser: slå på ved 200 cm og ikke av igjen før 180 cm.
5 # trafikklyset # Syklister får aldri grønt. # Sensoren er laget for å merke biler # Syklister sykler for sakte|Lampene er for høyt oppe|Sykler kjører bare om dagen # De som lagde systemet, tenkte ikke på alle brukerne. Det er en feil i **utformingen**, ikke i en del.
5 # drivhuset # Alt virker på skolen, men ikke ute i drivhuset. # Forholdene er andre: sol på sensoren og langt til ruteren # Programmet har glemt det det lærte|Deler virker bare inne på skolen|Plantene ødelegger programmet # Test alltid et system der det skal brukes. Der dukker de egentlige problemene opp.`).map(([n, s, skjer, svar, galt, los]) => ({ n: +n, s, skjer, svar, galt: D(galt), los }));
const feilsQ = (r, n) => { const x = r.av(FEILS.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `**${stor1(x.s)}:** ${x.skjer}\n\nHva er den mest sannsynlige årsaken?`, svar: x.svar, feil: x.galt, losning: x.los, hint: "Tenk på hver del for seg: sensor, program, strøm og det som gjør jobben." }; };
const kodefeilQ = (r, n) => { const [s, , ja, nei, lo, hi, st, op] = r.av(GR7), g = lo + st * Math.round((hi - lo) / st / 2), motsatt = op === "<" ? ">" : "<", f = r.av(["tegn", "bytt"]), kode = f === "tegn" ? [`mål ${s}`, `hvis ${s} ${motsatt} ${g}:`, `    ${ja}`, "ellers:", `    ${nei}`] : [`hvis ${s} ${op} ${g}:`, `    ${ja}`, "ellers:", `    ${nei}`, `mål ${s}`], svar = f === "tegn" ? "Linje 2: Tegnet er snudd" : "Linje 5: Målingen må komme først"; return { type: "valg", sp: `Systemet skal **${INF7[ja]}** når ${s} ${TEGNORD[op]} ${g}. Det virker ikke. Hvor er feilen?`, fig: F.kode(kode), svar, feil: ["Linje 3: Den skal stå helt til venstre", `Linje 1: Ordet «${s}» er for kort`, f === "tegn" ? "Linje 5: Den er med to ganger" : "Linje 2: Tegnet er snudd"], losning: f === "tegn" ? `Det skal stå «${s} ${op} ${g}». Nå gjør systemet det motsatte av det vi ville.` : `Programmet kjøres ovenfra og ned. Det må måle **før** det sjekker vilkåret, ellers har det ikke noe tall å sammenligne med.`, hint: "Les linje for linje, og spør: Hva vet systemet akkurat nå?" }; };
const D7T = [
  { n: [2, 5], hva: "En termostat er stilt på 21 °C. Klassen målte temperaturen i rommet hvert tiende minutt.", x: ["Tid", "min"], y: ["Temperatur", "°C"], xs: [0, 10, 20, 30, 40, 50, 60], ys: [15, 18, 21, 22.5, 21, 20, 21.5], vis: "linje", regn: false, q: `2 # Når var ovnen **på** hele tiden? # Fra start til omtrent 20 minutter # Fra 30 til 40 minutter|Aldri, for temperaturen var for lav|Fra 40 til 50 minutter # Temperaturen steg fra 15 til 21 °C. Da må ovnen ha gitt varme.
3 # Hvorfor steg temperaturen til 22,5 °C, selv om termostaten sto på 21 °C? # Ovnen var fortsatt varm etter at den ble slått av # Termostaten hadde glemt tallet den var stilt på|Sensoren målte utetemperaturen i stedet|Rommet lager varme helt av seg selv # Det tar tid før en varm ovn blir kald. Derfor svinger temperaturen litt rundt målet.
4 # Hva slags system er dette? # Et system med tilbakemelding: Målingen styrer ovnen # Et system uten sensor: Ovnen går på faste tider|Et system der mennesker må slå av og på|Et system der temperaturen ikke har noe å si # Ovnen endrer temperaturen, og temperaturen endrer hva ovnen gjør. Det går i ring.
5 # Hvordan kan svingningene bli mindre? # Slå av ovnen litt før temperaturen er nådd # Ha en sterkere ovn som varmer raskere opp|Måle temperaturen bare én gang i timen|Stille termostaten på 30 °C i stedet # Smarte termostater lærer hvor lang tid rommet bruker, og slår av i tide.` },
  { n: [1, 5], hva: "En sensor telte hvor mange som gikk gjennom skoledøra.", x: ["Klokka", ""], y: ["Personer", ""], xs: ["07.30", "08.00", "08.30", "12.00", "14.00"], ys: [24, 186, 31, 95, 172], sl: 4, vis: "soyler", q: `1 # Når kom det flest? # 08.00 # 07.30|08.30|12.00 # Den høyeste søylen er klokka åtte, rett før skolen begynner. # Finn den høyeste søylen.
3 # Hva kan skolen bruke tallene til? # Å bestemme når lyset og varmen skal på # Å finne ut hva hver enkelt elev heter|Å bestemme hva elevene skal lære|Å se hvem som er best i gym # Systemer blir smartere når de har gode data. Her trenger de bare **antall**, ikke hvem.
5 # Noen foreslår å bytte telleren med et kamera som kjenner igjen ansikter. Hva er det viktigste spørsmålet? # Trenger vi egentlig å vite hvem som går inn? # Er kameraet i en fin farge?|Hvor mange dører har skolen?|Kan kameraet også spille musikk? # Teknologi kan løse én ting og lage nye problemer, her for personvernet. Bruk bare så mye data som trengs.` }
];
Object.assign(FIG, {
  tredel: () => F.flyt(["**Måle:** sensoren merker noe", "**Bestemme:** programmet sjekker en regel", "**Gjøre:** motor, lampe eller pumpe"], { farger: ["bla", "lilla", "oransje"] }),
  ringT: () => F.flyt(["Mål temperaturen", "For kaldt? Slå på ovnen", "Rommet blir varmere"], { farger: ["bla", "oransje", "rod"], ring: true }),
  natt: () => F.kode(["mål lys", "hvis lys < 20:", "    tenn lampa", "ellers:", "    slukk lampa"]),
  mobil: () => F.bilde("mobilnett", { navn: true }),
  robot7: () => F.bilde("robot", { utforsk: true })
});
lag({
  id: "nf7-teknologi", kap: "Teknologi og strøm", navn: "Systemer som styrer seg selv", ikon: "🤖", om: "Deler som virker sammen: måle, bestemme og gjøre.",
  forklar: () => [
    { t: "Ingen går rundt og skrur på gatelysene om kvelden. De gjør det selv! Et **teknologisk system** er flere deler som virker sammen for å løse et behov. Tar du bort én del, stopper alt." },
    { t: "Nesten alle slike systemer gjør tre ting i samme rekkefølge.", f: FIG.tredel() },
    { t: "Trykk på delene til roboten. Hvilke **måler**? Hvilken **bestemmer**? Og hvilke **gjør** noe?", f: FIG.robot7() },
    { t: "Programmet er regelen systemet følger. Her er nattlampa. Den måler lyset fra 0 til 100 prosent. Tallet 20 kalles en **grenseverdi**. Er lyset under den, tennes lampa. Hva skjer hvis du bytter 20 med 80?", f: FIG.natt() },
    { t: "En termostat er enda smartere. Den måler, slår på ovnen og måler **igjen**. Det systemet gjør, forandrer det systemet måler. Dette kalles **tilbakemelding**. Kroppen din gjør det samme: Er du for varm, svetter du til du er passe.", f: FIG.ringT() },
    { t: "Virker det ikke? Ikke prøv alt på en gang. Del systemet opp, og test **én del om gangen**: Får den strøm? Viser sensoren riktig tall? Følger programmet regelen? Går motoren når du kobler den rett til batteriet?" },
    { t: "Store systemer består av mange små. Når du sender en melding, må mobilen din, basestasjonen, fiberkabelen og sentralen virke sammen. Alt skjer på under et sekund.", f: FIG.mobil() },
    { t: "Hvert system er laget fordi noen hadde et **behov**. Men løsningen kan gi nye spørsmål. En dørsensor som teller folk, er nyttig. Et kamera som kjenner igjen ansiktet ditt, vet mye mer om deg. Vil vi det?\n\n**Husk:** måle, bestemme, gjøre. Grenseverdien styrer når. Test én del om gangen, og spør alltid hvem systemet er til for." }
  ],
  Q: `1 # Hva er et **teknologisk system**? # Deler som virker sammen for å løse noe # Én enkelt ting laget av plast|Alt som koster mye penger i butikken|Noe som bare forskere kan bruke # Delene har hver sin jobb, og systemet trenger alle.
1 # Hva gjør en **sensor**? # Den måler noe # Den bestemmer hva som skal skje|Den gir strøm til de andre delene|Den gjør jobben til slutt # En sensor kan måle lys, varme, avstand, lyd og mye mer.
1 # Hvilken del av kroppen din ligner mest på en **sensor**? # øyet # armen|beinet|hjertet # Øyet merker lys, som en lyssensor. Hjernen bestemmer, og musklene gjør jobben. # Hvilken del merker noe?
1 # Hva skjer hvis én del av systemet er ødelagt? # Hele systemet kan slutte å virke # Ingenting, for de andre tar over|Systemet blir raskere av det|Bare fargen på systemet forandrer seg # Delene er avhengige av hverandre. Derfor er det lurt å teste dem hver for seg.
2 # Hva er en **grenseverdi**? # Tallet som avgjør når noe skal skje # Det høyeste tallet en maskin kan telle til|Hvor mye systemet koster i butikken|Hvor langt en ledning kan være # «Hvis temperaturen er over 25, slå på vifta.» 25 er grenseverdien.
2 # I programmet står det: *hvis fukt < 30: start pumpa*. Når får plantene vann? # Når jorda er tørrere enn 30 % # Når jorda er våtere enn 30 %|Når pumpa har gått i 30 sekunder|Når det er mer enn 30 planter # Tegnet < betyr «er mindre enn». Lite fukt betyr tørr jord.
2 # Hvilken del er **utgangen** i en røykvarsler, altså delen som gjør noe? # sirenen # røyksensoren|batteriet|skruene i taket # Sensoren merker røyken, og sirenen varsler. Batteriet gir energi til begge.
2 # Hvorfor er det lurt å teste én del om gangen? # Da vet du hvilken del som er feil # Da slipper du å lese programmet|Da blir delene mindre slitne|Da virker resten av seg selv # Endrer du mange ting samtidig, vet du ikke hva som hjalp. Det er som i et forsøk: én endring om gangen.
3 # Hva betyr **tilbakemelding** i et system? # At det systemet gjør, påvirker det det måler # At brukeren skriver en klage på systemet|At programmet må leses baklengs av maskinen|At systemet bare virker én eneste gang # Ovnen varmer rommet, og termostaten måler det og slår av. Slik holder temperaturen seg jevn.
3 # Hvilket eksempel fra **kroppen** ligner mest på en termostat? # Du svetter når du er varm, og skjelver når du er kald # Neglene dine vokser litt hver eneste dag|Du har fem fingre på hver av hendene|Håret ditt får ny farge når du klipper det # Kroppen måler temperaturen og prøver å holde den rundt 37 °C.
3 # Hvorfor har en heis en sensor i døra? # For å merke om noe står i veien # For å telle etasjene i bygningen|For å måle hvor høye folk er|For å gi strøm til motoren # Sensoren sender beskjed til programmet, som åpner døra igjen. Den er der for sikkerheten.
3 # En elev kobler lampa rett til batteriet, og den lyser. I systemet lyser den ikke. Hva vet eleven nå? # At lampa er hel, så feilen er et annet sted # At batteriet er tomt for strøm|At alle delene i systemet er ødelagt|At lampa bare virker i mørket # Én del er sjekket. Nå kan eleven gå videre til sensoren, programmet og ledningene.
4 # Et varsel sendes hver gang vannstanden går over 200 cm. Vannet svinger mellom 199 og 201 cm. Hva er den beste forbedringen? # Ikke slå av varselet før vannet er under 190 cm # Sende varselet bare om natta når folk er hjemme|Ta bort sensoren og se på elva i stedet|Sette grensen til 0 cm, så det alltid varsler # To grenser hindrer at systemet hopper av og på. Termostater bruker det samme trikset.
4 # Hvorfor har fly **to eller tre** av de viktigste sensorene? # Svikter én, kan de andre fortsatt gi riktig svar # Da blir flyet tyngre og ligger stødigere i lufta|Hver av pilotene vil ha sin egen skjerm|En sensor virker bare når den har selskap # Når livet står på spill, må systemet tåle at en del går i stykker. Det kalles **reserveløsninger**.
4 # En robotklipper kjører i ring rundt det samme treet. Programmet: *hvis noe er nærmere enn 30 cm, sving høyre*. Hva er en god løsning? # Svinge litt ulikt hver gang # Sette 30 cm ned til 0 cm|La den svinge venstre hver gang|Felle alle trærne i hagen # Med en tilfeldig sving kommer den seg ut av ringen. Mange robotklippere gjør nettopp det.
4 # Skolen vil spare strøm på lyset. Hvilket system passer best? # Lyset slukkes når ingen har beveget seg på ti minutter # Lyset slukkes hver gang noen setter seg ned|Lyset er alltid på, men får en svakere farge|En vaktmester sitter og passer på bryteren # Sensoren måler bevegelse, og tiden gjør at det ikke blir mørkt med en gang noen sitter stille.
5 # Et system skal velge hvem som får komme på en leir. Det lærte av hvem som ble valgt før, og da ble bare gutter valgt. Hva kan skje? # Systemet kan fortsette å velge bare gutter # Systemet blir helt rettferdig, for det er en maskin|Systemet velger bare jenter for å rette opp|Systemet slutter å virke av gamle data # Programmer lærer av dataene de får. Er dataene skjeve, blir svarene skjeve. Mennesker må passe på.
5 # Hva er den største fordelen med at en bil bremser selv, og hva er en ny utfordring? # Færre ulykker, men hvem har ansvaret hvis den tar feil? # Mindre bensin, men bilen får en ny farge|Mer bråk, men det blir flere parkeringsplasser|Billigere bil, men den kan bare kjøre bakover # Ny teknologi løser ofte ett problem og stiller oss overfor et nytt valg.
5 # En klasse lager et vanningssystem. Etter tre dager har plantene druknet. Sensoren og pumpa virker. Hva bør de undersøke? # Grenseverdien i programmet og hvor sensoren står # Om plantene liker hverandre|Om vannet er for vått|Om pumpa er pen nok # Delene virker hver for seg, så feilen må ligge i regelen eller i hvordan delene er satt sammen. # Hvis delene er hele, hva er da igjen?`,
  P: `1 # Sensorer måler, og programmet bestemmer. # Sensorer bestemmer hva systemet skal gjøre.
1 # Et system består av flere deler. # Et system er alltid bare én del.
2 # Systemet gjør det programmet sier, også når regelen er dum. # Systemet skjønner hva du egentlig mente.
2 # En vaskemaskin er et teknologisk system. # Bare datamaskiner og roboter er teknologiske systemer.
3 # En termostat måler om og om igjen. # En termostat måler bare én gang, når du skrur den på.
3 # Når noe ikke virker, bør du teste én del om gangen. # Når noe ikke virker, bør du bytte alle delene samtidig.
4 # Systemer kan ta feil hvis dataene er skjeve. # Datamaskiner kan aldri være urettferdige.
4 # Viktige systemer bør ha reserveløsninger. # Et godt system trenger aldri noen reserve.
5 # Teknologi kan løse ett problem og lage et nytt. # Ny teknologi har bare fordeler.`,
  B: `1 # sensor # en del som måler noe
1 # program # reglene systemet følger
1 # system # deler som virker sammen
2 # grenseverdi # tallet som avgjør når noe skal skje
2 # termostat # noe som holder temperaturen jevn
2 # utgang # delen som gjør noe, som en lampe eller en motor
3 # tilbakemelding # at det systemet gjør, påvirker det det måler
3 # feilsøking # å finne ut hvilken del som ikke virker
4 # automatisk # at det går av seg selv, uten at noen styrer
4 # personvern # retten til å bestemme over opplysninger om deg selv`,
  K: `1 # Hva skjer når du går mot en automatdør? # Du kommer nær døra|Sensoren merker bevegelse|Programmet gir beskjed til motoren|Døra glir opp # Måle, bestemme, gjøre.
2 # Hva gjør nattlampa når det blir kveld? # Lyset ute blir svakere|Sensoren måler et lavere tall|Tallet er under grensen|Lampa tennes # Programmet sammenligner målingen med grenseverdien.
3 # Et drivhus styrer varmen selv. Sett det i rekkefølge, fra det blir kaldt. # Temperaturen synker til 14 °C|Sensoren sender tallet til programmet|Programmet slår på varmen|Temperaturen stiger til 20 °C|Programmet slår av varmen # Dette er en ring med tilbakemelding. Etterpå begynner det forfra.
4 # Vannpumpa går ikke. Hva er en lur måte å feilsøke på? # Sjekk at batteriet gir strøm|Koble pumpa rett til batteriet|Se hvilket tall sensoren viser|Les gjennom programmet linje for linje # Start med det enkleste, og test én del om gangen.`,
  Y: `1 # En [sensor|motor|lampe] måler, [programmet|batteriet|skruen] bestemmer, og for eksempel en motor gjør jobben.
2 # I «hvis lys < 20» er 20 en [grenseverdi|sensor|feil]. Er lyset 35, er vilkåret [ikke oppfylt|oppfylt].
3 # En termostat måler om og om [igjen|aldri]. Når rommet er varmt nok, slår den ovnen [av|på]. Det kalles [tilbakemelding|gjennomsnitt|friksjon].
4 # Når et system svikter, tester vi [én del|alle delene] om gangen. Da vet vi [hvor feilen er|at alt er ødelagt].`,
  S: [{ n: [1, 5], sp: "Måler delen noe, eller gjør den en jobb?", k: ["Måler (sensor)", "Gjør en jobb"], hint: "Merker den noe, eller får den noe til å skje?", t: `0 # termometer i ovnen
0 # mikrofon
0 # kamera
0 # fuktighetsmåler
0 # røykdetektor
0 # avstandsmåler i støtfangeren
1 # vifte
1 # høyttaler
1 # vannpumpe
1 # lampe
1 # gripearmen på en robot
1 # motor som åpner døra` }],
  I: [{ b: "robot", n: [1, 4], sp: "Her er en robot.", d: `1 # avstand # avstandssensoren # måler hvor langt det er til veggen
1 # motor # motoren # får hjulene til å gå rundt
2 # prosessor # prosessoren # bestemmer hva roboten skal gjøre
1 # batteri # batteriet # gir energi til alle delene
2 # linje # linjesensoren # merker om roboten følger streken på gulvet
2 # arm # gripearmen # tar tak i ting
3 # mik # mikrofonen # merker lyder og gjør dem om til signaler` }],
  V: { Q: 3.6, I: 1.4 },
  X: [[2.2, 1, 5, sysQ], [2.2, 1, 5, grenseQ], [1.5, 2, 5, lokkeQ], [1.8, 1, 5, feilsQ], [1.2, 3, 5, kodefeilQ], [1.6, 1, 5, dataQ(D7T)]]
});

/* ============================== FRA BEHOV TIL PRODUKT ============================== */
/* Bruker og behov: grad # brukeren # det de sier # det egentlige behovet # galt|galt|galt # hvorfor */
const BEH7 = R(`1 # en klasse på tur # «Vi blir våte på rumpa når vi sitter ute.» # Noe tørt og lett å sitte på # En ny skolebuss med mykere seter|En større matboks med lokk|En sterkere lommelykt # Behovet er å sitte tørt. Vekta betyr mye når alle skal bære selv.
1 # en gutt på fire år # «Jeg når ikke opp til vasken.» # Et trygt sted å stå, så han når opp # En såpe som lukter bedre|Et håndkle med bilde av en bil|En større dusj med to kraner # Problemet er høyden. En krakk som ikke tipper, løser det.
1 # en eldre kvinne # «Jeg får ikke opp syltetøylokket.» # Noe som gir bedre grep på lokket # Syltetøy med mindre sukker|Et glass som er lettere å vaske|En større kjøleskapshylle # Hendene mister kraft når vi blir gamle. Bedre grep hjelper mer enn mer kraft.
2 # en jente med brukket arm # «Jeg klarer ikke å åpne matboksen.» # En boks som kan åpnes med én hånd # En matboks som er dobbelt så stor|En matboks som er penere enn den hun har|En matboks av stål, så den varer lenger # Når armen er i gips, er det **åpningen** som er problemet.
2 # noen elever på bussen # «Vi finner aldri igjen nøklene i sekken.» # En fast plass til nøklene # En ny sekk hver eneste høst|Nøkler som er laget av gull|En buss med flere seter # Det egentlige behovet er å slippe å lete. En krok med farget snor kan være nok.
2 # en familie # «Potteplantene dør hver gang vi er på ferie.» # Jevn vanning når ingen er hjemme # Planter i sterkere farger enn før|En dyrere potte med gullkant|En feriebolig med flere vinduer # Behovet er vann til riktig tid. Et system kan ta jobben.
3 # en gutt som bruker rullestol # «Jeg kommer inn, men jeg får ikke pulten under armlenene.» # En pult som kan heves og senkes # En rullestol i en annen farge|En pult med flere skuffer under|Et klasserom med flere vinduer # Løsningen må passe med det brukeren har. Skuffer under pulten ville gjort det verre.
3 # en elev med lese- og skrivevansker # «Teksten danser når den er tett.» # Større mellomrom, eller å få høre teksten # Kortere skoledag og ingen bøker å lese i|Tekst med mange flere bilder og farger rundt|En blyant som er lettere å spisse # Behovet er å få tak i innholdet. Flere bilder rundt kan gjøre siden enda travlere.
3 # noen som jobber på sykehjem # «Beboerne tør ikke gå til toalettet om natta.» # Et svakt lys langs gulvet # Et sterkt lys i taket som alltid er på|Et skilt med teksten «Toalett»|En ny farge på døra til badet # Sterkt lys vekker folk, og et skilt ser ingen i mørket. Lys langs gulvet viser veien.
4 # en fisker på kysten # «Hansker som er varme, gjør at jeg mister grepet.» # Varme, men fortsatt god følelse # Hansker som er enda tykkere enn dagens|Fisk som er lettere å holde fast|En båt med større motor # To behov trekker i hver sin retning. God design finner et kompromiss, som en tynn hanske med varmetråd.
4 # en familie i et land uten stabil strøm # «Barna får ikke gjort lekser når det blir mørkt.» # Lys som får energi fra sola # En sterkere pære som krever mye strøm|Lekser som bare kan gjøres på nett|En stikkontakt til på kjøkkenet # Løsningen må passe der den skal brukes. Mer utstyr som trenger strøm, hjelper ikke.
4 # en skole # «Elevene drikker nesten ikke vann.» # Vann som er lett å få tak i der elevene er # En plakat som sier at vann er sunt|En regel om å drikke tre glass før gym|En vannkran i kjelleren # Mange vet at vann er bra. Problemet er at krana er langt unna og flaska glemt.
5 # en elev som ikke vil bruke hjelpemiddelet sitt # «Det ser ut som noe fra sykehuset.» # Noe hen kan være stolt av å bruke # Et hjelpemiddel som er enda større|En regel som sier at det må brukes|Ingenting, for utseende er ikke et behov # Følelser er også et behov. Et produkt som blir liggende i skuffen, hjelper ingen.
5 # noen som skal bruke en app # «Jeg forstår ikke hvor jeg skal trykke.» # Færre valg og tydeligere knapper # Flere forklaringer som må leses først|Enda flere funksjoner å velge blant|En video på 20 minutter om appen # Forstår ikke brukeren det, er det **produktet** som må endres, ikke brukeren.`).map(([n, hvem, sier, svar, galt, los]) => ({ n: +n, hvem, sier, svar, galt: D(galt), los }));
const behovQ = (r, n) => { const x = r.av(BEH7.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `Dere skal lage noe for **${x.hvem}**. Det de sier, er:\n\n*${x.sier}*\n\nHva er det egentlige behovet?`, svar: x.svar, feil: x.galt, losning: x.los, hint: "Hva er det som gjør det vanskelig? Løsningen må treffe akkurat det." }; };
/* Krav til et produkt: kan det testes? */
const KRAVPAR = R(`1 # Den må tåle å falle fra bordet uten å gå i stykker. # Den må være bra nok til det meste vi skal bruke den til.
1 # Den må veie under 300 gram. # Den må være passe lett å bære på en lang tur.
2 # Den skal kunne åpnes med én hånd på under tre sekunder. # Den skal være enkel og grei for alle som bruker den.
2 # Den må holde drikken over 50 °C i to timer. # Den må holde drikken skikkelig varm hele turen.
3 # Den må koste under 80 kroner å lage. # Den må ikke være altfor dyr for vanlige folk.
3 # Åtte av ti prøvepersoner skal finne knappen uten hjelp. # Knappen skal være lett å forstå for de fleste.
4 # Den må kunne vaskes 50 ganger uten at fargen forsvinner. # Den må tåle vanlig bruk i ganske lang tid.
4 # Minst 80 % av materialet skal kunne gjenvinnes. # Den skal være ganske miljøvennlig og bra for naturen.
5 # Lyden må høres over 60 dB støy på fem meters avstand. # Lyden må være høy nok til at folk hører den.`).map(([n, god, vag]) => ({ n: +n, god, vag }));
const kravQ = (r, n) => { const l = KRAVPAR.filter(y => Math.abs(y.n - n) < 2), t = r.trekk(l, 3), test = r.sjanse(.5), x = t[0]; return test ? { type: "valg", sp: "Hvilket av disse kravene er laget slik at dere kan **teste** om produktet klarer det?", svar: x.god, feil: r.trekk(KRAVPAR.filter(y => y !== x), 3).map(y => y.vag), losning: `**${x.god}** kan måles, så alle er enige om svaret. «${x.vag}» kan bety mye rart.`, hint: "Hvilket krav kan to personer ikke være uenige om?" } : { type: "par", sp: "Gjør det vage kravet om til noe som kan testes. Hva hører sammen?", par: t.map(y => [y.vag, y.god]), losning: t.map(y => `${y.vag} → ${y.god}`).join("\n"), hint: "Det gode kravet har alltid et tall eller en tydelig grense." }; };
/* Velg den beste prototypen ut fra kravene. [ting, krav: [navn, retning, enhet, min, maks]] */
const PROTO = [
  { ting: "en vannflaske til skolen", krav: [["Volum", ">", "mL", 500, [350, 450, 550, 600, 750]], ["Masse", "<", "g", 200, [120, 160, 190, 240, 310]], ["Pris", "<", "kr", 150, [79, 120, 145, 180, 230]]] },
  { ting: "en sittepute til turen", krav: [["Masse", "<", "g", 100, [40, 60, 90, 130, 210]], ["Isolerer", ">", "°C varmere enn bakken", 5, [2, 4, 6, 8, 11]], ["Pris", "<", "kr", 80, [30, 55, 75, 110, 160]]] },
  { ting: "en refleks til sekken", krav: [["Synlig på", ">", "m", 100, [40, 80, 120, 150, 180]], ["Masse", "<", "g", 25, [8, 14, 22, 35, 50]], ["Pris", "<", "kr", 40, [10, 25, 35, 60, 90]]] },
  { ting: "en nattlampe til en toåring", krav: [["Overflate", "<", "°C når den er på", 35, [24, 28, 33, 45, 60]], ["Lyser i", ">", "timer på batteri", 8, [4, 6, 9, 12, 20]], ["Pris", "<", "kr", 200, [90, 150, 190, 250, 340]]] }
];
const protoQ = (r, n) => { const P = r.av(PROTO), K = n < 3 ? P.krav.slice(0, 2) : P.krav, ok = (k, v) => k[1] === ">" ? v > k[3] : v < k[3], gyldig = k => k[4].filter(v => ok(k, v)), ugyldig = k => k[4].filter(v => !ok(k, v)); const antall = n < 3 ? 3 : 4, i = r.hel(0, antall - 1), rader = Array.from({ length: antall }, (_, j) => { if (j === i) return K.map(k => r.av(gyldig(k))); const svikt = r.hel(0, K.length - 1); return K.map((k, m) => m === svikt ? r.av(ugyldig(k)) : r.av(gyldig(k))); });
  const navn = "ABCD".split("").slice(0, antall), fig = F.tabell([["Prototype", ...K.map(k => `${k[0]} (${k[2]})`)], ...rader.map((x, j) => [navn[j], ...x.map(tall)])]), kt = K.map(k => `${k[0].toLowerCase()} ${k[1] === ">" ? "mer enn" : "mindre enn"} ${tall(k[3])} ${k[2]}`);
  return { type: "valg", sp: `En klasse lager ${P.ting}. Kravene er: ${og(kt)}.\n\nHvilken prototype oppfyller **alle** kravene?`, fig, valg: navn.map(x => "Prototype " + x), svar: "Prototype " + navn[i], losning: rader.map((x, j) => { const f = K.filter((k, m) => !ok(k, x[m])); return `${navn[j]}: ${f.length ? `faller på ${og(f.map(k => k[0].toLowerCase()))}` : "oppfyller alt"}.`; }).join("\n"), hint: "Sjekk ett krav om gangen, og stryk dem som ikke klarer det." }; };
/* Tilbakemelding fra brukere: grad # produkt # det brukerne gjør eller sier # den beste endringen # galt|galt|galt # hvorfor */
const TILB = R(`1 # matboksen # Lokket spretter av når den ligger i sekken. # Lag en lås på lokket # Skriv «ikke rist» på boksen|Gi boksen en ny farge|Gjør boksen større # Endre det som svikter. Et skilt flytter jobben over på brukeren.
1 # tegneserieboka # Små barn klarer ikke å bla. # Bruk tykkere sider # Ha flere sider i boka|Skriv med finere bokstaver|Gjør boka mye tyngre # Tykke sider er lettere for små fingre.
2 # nattlampa # Bestemor finner ikke bryteren i mørket. # La bryteren lyse svakt # Be henne øve på dagtid|Lag en lengre bruksanvisning|Flytte bryteren til undersiden # Brukeren skal ikke måtte huske hvor den er.
2 # regnjakka # Hetta faller ned i øynene når de sykler. # Lag en strammesnor bak på hetta # Lag en større hette|Si at de ikke bør sykle i regn|Sy hetta i tynnere stoff # Syklister må se. En større hette gjør problemet verre.
3 # skolens nye søppelstasjon # Mye havner i feil bøtte. # Sett bilder på hver bøtte # Kjøp dobbelt så mange like bøtter|Gi en anmerkning til dem som tar feil|Sett bøttene i et annet rom # Når mange gjør samme feil, er det som regel løsningen som er uklar, ikke folk som er dumme.
3 # en app for bussbilletter # Mange avbryter på den siste siden. # Se på mens noen bruker den siden # Lag flere sider før den siste|Bytt navn på appen|Send en påminnelse hver time # Først må vi forstå **hvorfor**. Å se på noen som bruker det, gir de beste svarene.
4 # en stol til kantina # Alle sier at den er fin, men ingen velger den. # Finn ut hva de gjør med den # Lag den i flere fine farger|Sett opp et skilt om at den er fin|Stol på det de sier, og lag flere # Folk er ofte høflige. Det de **gjør**, forteller mer enn det de sier.
4 # en pilleeske # Den er trygg for barn, men de gamle får den ikke opp. # Prøv en lås med to lette grep # Ta bort låsen helt|La de gamle spørre naboen hver dag|Gjør låsen dobbelt så hard # Her er det to brukergrupper med ulike behov. Målet er en løsning som virker for begge.
5 # en lekeplass # Barna klatrer på taket i stedet for i klatrestativet. # Finn ut hva taket gir dem # Sett opp et gjerde rundt hele lekeplassen|Fjern taket og la resten være|Skriv en regel om at taket er forbudt # Kanskje de vil høyt, eller ha oversikt. Uventet bruk viser behov ingen fortalte om.
5 # en digital tavle # Lærerne bruker bare én av de tjue funksjonene. # Gjør den ene enda bedre # Legg til tjue nye funksjoner|Lag et kurs på tre dager om alle tjue|Bestem at alle må bruke alle tjue # Flere muligheter er ikke alltid bedre. Å ta bort kan være god design.`).map(([n, p, b, svar, galt, los]) => ({ n: +n, p, b, svar, galt: D(galt), los }));
const tilbQ = (r, n) => { const x = r.av(TILB.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `**${stor1(x.p)}** er testet av brukere:\n\n*${x.b}*\n\nHva bør dere gjøre i neste runde?`, svar: x.svar, feil: x.galt, losning: x.los, hint: "Hva er det som gjør at det går galt? Endre det." }; };
const D7B = [
  { n: [1, 5], hva: "En klasse testet fire materialer til en sittepute. De målte hvor kaldt det ble under puta etter ti minutter på snø.", x: ["Materiale", ""], y: ["Temperatur", "°C"], xs: ["papp", "skum", "ull", "plastpose"], ys: [6, 17, 14, 3], sl: 1, vis: "soyler", q: `1 # Hvilket materiale isolerte best? # skum # papp|ull|plastpose # Høy temperatur under puta betyr at varmen din ble der. # Hvor var det varmest?
2 # Hva mangler de fortsatt å teste før de velger? # Om det er lett og tåler vann # Om materialet har et fint navn|Hvor mange som liker snø|Om skum er et norsk ord # Ett krav er ikke nok. Puta skal også tåle å bli våt og være lett.
4 # Ull isolerte nesten like godt, men tok lengre tid å tørke. Hva er et godt valg for en klassetur? # Skum, for turen er lang og alle sitter ofte # Ull, for den er varm også når den er våt|Papp, for den var billigst å kjøpe|Plastpose, for den tar minst plass # Her finnes det gode grunner for flere valg. Viktig er at valget begrunnes med kravene.
5 # Målingene ble gjort på én snøflekk én dag. Hva bør de gjøre før de lager 25 puter? # Teste flere steder og dager # Lage alle 25 putene med en gang|Spørre hvilket materiale de liker navnet på|Måle temperaturen i klasserommet i stedet # Et produkt må prøves slik det skal brukes, og flere ganger.` },
  { n: [2, 5], hva: "Fem brukere prøvde to utgaver av en app. Tallene viser hvor mange sekunder de brukte på å finne knappen.", x: ["Bruker", ""], y: ["Utgave B", "s"], xs: ["1", "2", "3", "4", "5"], ys: [4, 6, 5, 4, 6], vis: "tabell", regn: false, q: `2 # Utgave A tok 12 sekunder i snitt. Hvor lang tid tok utgave B i snitt? # 5 sekunder # 12 sekunder|25 sekunder|4 sekunder # $4+6+5+4+6=25$ og $25:5=5$. # Legg sammen og del på 5.
3 # Hva er den beste konklusjonen? # Utgave B gjør det raskere å finne knappen # Utgave A er best, for den tok lengst tid|Brukerne i B var smartere enn de i A|Appen er ferdig og trenger ikke flere tester # Kortere tid betyr at knappen er lettere å finne. Men flere brukere ville gjort svaret sikrere.
4 # De fem brukerne prøvde utgave A først. Hvorfor er det en svakhet? # De hadde lært seg appen da de prøvde B # Utgave A blir slitt når den brukes|Fem er et oddetall, så snittet blir feil|Brukerne burde ha fått betalt for det # Halvparten burde ha prøvd B først. Da jevner læringen seg ut.` }
];
Object.assign(FIG, {
  runden: () => F.flyt(["Finn behovet: se og spør", "Skriv krav som kan testes", "Lag en rask prototype", "La brukere prøve", "Forbedre"], { farger: ["bla", "lilla", "oransje", "gronn", "turkis"], ring: true }),
  kravT: () => F.tabell([["Vagt", "Kan testes"], ["lett å bære", "under 300 g"], ["billig", "under 80 kr å lage"], ["enkel å bruke", "8 av 10 finner knappen uten hjelp"]]),
  flask: () => F.tabell([["Flaske", "Volum", "Masse", "Pris"], ["A", "600 mL", "**310 g**", "79 kr"], ["B", "550 mL", "160 g", "120 kr"], ["C", "**350 mL**", "120 g", "79 kr"]]),
  fortau: () => rad([[F.emoji("🧑‍🦽"), "rullestol"], [F.emoji("🧳"), "koffert"], [F.emoji("🚲"), "sykkel"]], 90)
});
lag({
  id: "nf7-brukerbehov", kap: "Teknologi og strøm", navn: "Lag noe folk trenger", ikon: "🛠️", om: "Finn behovet, lag en prototype, test og forbedre.",
  forklar: () => [
    { t: "Verden er full av smarte ting ingen bruker. De ble laget av noen som likte sin egen idé, men glemte å spørre: **Hvem trenger dette, og hvorfor?** God design begynner ikke med tingen. Den begynner med mennesket." },
    { t: "«Jeg vil ha en større matboks», sier noen. Men *hvorfor*? Kanskje blir maten most. Da er det ikke størrelsen som er behovet, men å beskytte maten. Spør «hvorfor» flere ganger, og se på hva folk **gjør**, ikke bare på hva de sier." },
    { t: "Det du lærer, gjør du om til **krav**. Et krav er bare nyttig hvis du kan teste det. Se forskjellen:", f: FIG.kravT() },
    { t: "Så lager du en **prototype**: en første utgave av papp og teip. Den skal ikke være pen. Den skal svare på et spørsmål. Å finne en feil i papp er billig. Å finne den i 10 000 ferdige produkter er dyrt." },
    { t: "Når du har målt, kan du sammenligne med kravene. Kravene her er minst 500 mL, under 200 gram og under 150 kroner. Hvilken flaske klarer alle tre?", f: FIG.flask() },
    { t: "Flaske B! Ofte finnes det ikke noe som er best på alt. Da må du velge hva som er viktigst. Det kalles et **kompromiss**. Lett *og* billig *og* sterkt går sjelden på en gang.", f: F.sim("materialtest", { test: "vann", ting: "korkpropp" }, { bare: { ting: ["korkpropp", "trepinne", "stein", "glasskule", "badeand"] } }) },
    { t: "Tenk på **alle** som skal bruke det. En rampe er laget for rullestoler, men den hjelper også den med koffert og den med sykkel. Når noe er laget så flest mulig kan bruke det, heter det **universell utforming**.", f: FIG.fortau() },
    { t: "Første utgave blir aldri helt riktig. La brukerne prøve, se hva som skjer, og endre. Så prøver du igjen.\n\n**Husk:** behov, krav, prototype, test, forbedre. Klarer ikke brukeren å bruke det, er det produktet som må endres, ikke brukeren.", f: FIG.runden() }
  ],
  Q: `1 # Hva bør du finne ut **først** når du skal lage noe for noen? # Hva de trenger det til # Hvilken farge du liker best selv|Hvor mye reklamen kommer til å koste|Hva produktet skal hete på nettet # Uten et behov vet du ikke om løsningen er god.
1 # Hva er en **prototype**? # En første utgave du kan prøve ut # Det ferdige produktet i butikken|En tegning du aldri skal lage|Prisen på materialet du bruker # Den kan være av papp og teip. Den skal svare på et spørsmål.
1 # Hvem kan best fortelle om produktet virker? # De som skal bruke det # Bare den som har laget det|Den som roper høyest i klassen|Den som har lagd reklamen for det # Brukeren opplever produktet på ordentlig. Da oppdager du feilene.
1 # Hvorfor lager vi ofte prototypen av **papp**? # Det er billig og raskt å endre # Papp er det sterkeste materialet|Papp varer lenger enn metall|Alle produkter skal være av papp # Poenget er å lære fort. Finner du en feil, klipper du en ny.
2 # Hva er forskjellen på et **behov** og en **løsning**? # Behovet er problemet, løsningen er svaret på det # Behovet er dyrt, løsningen er alltid gratis|Behovet kommer etter at løsningen er laget|Det er to ord for akkurat det samme # «Jeg blir våt» er behovet. Regnjakka er én løsning, og paraplyen er en annen.
2 # Et krav er «Den må være bra». Hva er galt med det? # Ingen kan måle om det er oppfylt # Det er for kort til å stå på et ark|Krav må alltid handle om pris|Bra er et ord som ikke finnes # Hva er bra? Skriv et tall eller en tydelig grense.
2 # Hvorfor spør vi ofte **«hvorfor»** flere ganger? # For å finne det egentlige behovet # For å se om brukeren gir opp til slutt|For at samtalen skal bli lang nok|For å få brukeren til å bytte mening # Under det folk sier, ligger det ofte noe viktigere.
2 # Hva betyr **universell utforming**? # At flest mulig kan bruke det uten hjelp # At det kan brukes i hele universet|At alle produkter ser helt like ut|At det bare er laget for dem med rullestol # Ramper, tydelige skilt og tekst på film hjelper mange, ikke bare dem de først ble laget for.
3 # Fire av fem brukere trykker på feil knapp. Hva er mest sannsynlig? # Knappene er plassert forvirrende # De fire er dårlige brukere|Den femte jukset|Appen er for enkel å bruke # Når mange gjør samme feil, ligger feilen i produktet.
3 # Du viser prototypen din, og brukeren sier «den er fin». Hva bør du gjøre? # Be dem prøve den mens du ser på # Takke og begynne å selge den i butikken|Lage 1000 stykker med en gang|Spørre om de vil ha den gratis # Folk er høflige. Du lærer mest av å se hvor de stopper og nøler.
3 # Dere har for lite penger til både lang levetid og lav pris. Hva kalles valget dere må ta? # et kompromiss # en feilkilde|en hypotese|en prototype # Et kompromiss betyr å gi litt på det ene for å få mer av det andre.
3 # Hvorfor bør dere teste produktet **der** det skal brukes? # Der dukker de virkelige problemene opp # Der er det alltid best lys å jobbe i|Der er brukerne alltid blidere|Der koster det mer, så testen blir bedre # Regnjakka må testes i regn og på sykkel, ikke bare på en benk inne.
4 # En lampe er lett å tenne, men folk sier den er «kald». Batteriet varer lenge. Hvilket krav er ikke møtt? # At den skal gi et koselig lys # At den skal være lett å bruke|At den skal vare lenge|At den skal kunne slås på # Et produkt kan virke teknisk og likevel ikke gi det brukeren ønsker. Følelser er også behov.
4 # Et hjelpemiddel er laget for folk med svake hender, men nesten alle kjøper det. Hvorfor? # Det som hjelper noen, hjelper ofte mange # Folk kjøper alltid det som er laget for andre|De fleste har egentlig svake hender|Reklamen sier at det er forbudt for andre # Slik er det med mange ting. Kjøkkenredskaper med tykt håndtak er et godt eksempel.
4 # To grupper har ulike krav til samme produkt. Hva er lurest? # Finne ut hva begge trenger mest # Velge den gruppa som har flest medlemmer|Lage noe midt imellom uten å spørre dem|La den som er høyest i stemmen, bestemme # Noen ganger må man lage to utgaver. Men først må man vite hva som er viktigst for hver.
5 # Et firma lager en flaske som måler hvor mye du drikker, og sender tallene til dem. Hva bør brukeren få vite? # Hvem som ser tallene, og hvorfor # Hvor mange andre som har kjøpt flaska|Hvilken fabrikk flaska er laget i|Hvor mye vann havet inneholder # Produktet dekker et behov, men det samler også opplysninger. Design handler om det også.
5 # En plastfri engangskopp koster litt mer og blir myk etter ti minutter. Hvordan bør dere vurdere den? # Veie miljøet, prisen og bruken mot hverandre # Forkaste den, siden den ikke er perfekt|Velge den, siden miljø alltid slår alt annet|Kaste mynt og kron om hele saken # For en rask kopp på et stevne kan den være bra. Til en lang tur er den dårlig. Behovet avgjør.
5 # Hvorfor lager bedrifter noen ganger produkter som **ikke** kan repareres? # Det kan være billigere å lage og gi flere salg # Loven sier at ingenting skal repareres|Ingen vet hvordan man skrur på en skrue|Reparerte ting veier for mye # For kunden og miljøet er det ofte dårlig. Derfor er det kommet regler om at flere varer skal kunne repareres. Her er det flere interesser på en gang.`,
  P: `1 # Et godt produkt løser et behov. # Et godt produkt er det som har flest funksjoner.
1 # En prototype skal testes og endres. # En prototype skal være helt ferdig og pen.
2 # Kravene må kunne testes. # Krav bør være vage, så alle blir enige.
2 # Brukerne vet mest om hvordan det er å bruke noe. # Den som laget det, vet best hvordan det er å bruke.
3 # Når mange gjør samme feil, bør produktet endres. # Når mange gjør samme feil, bør brukerne skjerpe seg.
3 # Universell utforming hjelper mange, ikke bare noen få. # Universell utforming er bare for dem som bruker rullestol.
4 # Et kompromiss er å velge hva som er viktigst. # Et godt produkt er alltid best på alt samtidig.
5 # Følelser og utseende kan være ekte behov. # Utseende har aldri noe å si for om et produkt er godt.`,
  B: `1 # behov # det noen trenger for å løse et problem
1 # bruker # den som skal bruke produktet
1 # prototype # en første utgave som kan prøves
2 # krav # noe produktet må klare
2 # test # å prøve om produktet klarer kravene
3 # kompromiss # å gi litt på det ene for å få mer av det andre
3 # universell utforming # laget så flest mulig kan bruke det
4 # materialvalg # å bestemme hva produktet skal lages av
4 # bærekraft # å bruke ting uten å ødelegge for dem som kommer etter`,
  K: `1 # Du skal lage noe til en venn. Hva kommer først? # Spør hva vennen trenger|Tegn noen ideer|Lag en utgave av papp|La vennen prøve den # Begynn med mennesket, ikke med tingen.
2 # Sett designprosessen i rekkefølge. # Finn behovet|Skriv krav som kan testes|Lag en prototype|Test med brukere|Gjør den bedre # Etterpå begynner du ofte på nytt med det du lærte.
3 # Klassen skal lage en refleks folk faktisk bruker. Hva er en god rekkefølge? # Spør folk hvorfor de ikke bruker refleks|Finn ut hva som er viktigst for dem|Lag tre ulike modeller|Se hvem som blir brukt i to uker|Lag flere av den som virket # De som ikke bruker refleks i dag, vet mest om hva som må til.
4 # En app får dårlige tilbakemeldinger. Hva er lurt å gjøre først og sist? # Se på noen som bruker appen|Finn stedet der de stopper|Endre bare det ene stedet|Se om det hjelper # Endre én ting om gangen, akkurat som i et forsøk.`,
  Y: `1 # Før du lager noe, må du finne [behovet|fargen|navnet]. En [prototype|konklusjon|reklame] er en første utgave du kan prøve.
2 # Et krav må kunne [testes|gjettes|glemmes]. «Under 300 gram» er [bedre|dårligere] enn «passe lett».
3 # Når du gir litt på det ene for å få mer av det andre, tar du et [kompromiss|eksperiment]. Klarer mange ikke å bruke produktet, er det [produktet|brukeren|butikken] som må endres.
4 # Universell utforming betyr at [flest mulig|noen få|bare voksne] kan bruke det. En rampe hjelper [både rullestoler og sykler|bare rullestoler].`,
  S: [{ n: [1, 5], sp: "Er dette et behov eller en løsning?", k: ["Behov", "Løsning"], hint: "Er det problemet, eller er det noe som fikser problemet?", t: `0 # Det er mørkt på veien hjem
0 # Hendene fryser på sykkelen
0 # Bestemor ser dårlig og snubler i dørstokken
0 # Maten blir most i sekken
0 # Plantene tørker ut i ferien
0 # Jeg finner aldri igjen nøklene
1 # En refleksvest
1 # Votter med vindtett stoff
1 # En matboks med fast form
1 # En lampe som tennes når noen går forbi
1 # Et vanningssystem med sensor
1 # En krok med en rød snor` }],
  V: { Q: 3.8 },
  X: [[2.6, 1, 5, behovQ], [1.8, 1, 5, kravQ], [2.4, 1, 5, protoQ], [2, 1, 5, tilbQ], [1.6, 1, 5, dataQ(D7B)]]
});
}
