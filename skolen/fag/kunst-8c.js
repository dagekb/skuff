/* Skolen: kunst og håndverk, 8. trinn, del 3: tegning, farge, komposisjon, foto og grafikk. Formatet står i OPPSKRIFT.md, og planen i plan/kunst-8.js. */
{
/* ---------- Hjelpere (de samme øverst i alle delfilene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur. «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   T tegne selv: grad # oppgave # ting å se etter|… # råd # forlegg (figur, «steg:kopp» eller tomt) # format
   N kjenne igjen: { l: "grad # id # navn # hva det er eller gjør", f: id => figur, navn: "Hva heter …?", vis: navn => "Hvilket bilde …?", om: "Hvilken beskrivelse …?" }
   I bilder med deler: { b: "hovel_deler", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering, X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Figur på en linje: «v:hovel» (verktøy), «s:bjork» (stoffprøve), «t:bore.2» (steg 2 i en teknikk), «k:tapp» (treskjøt), «g:lavvo» (bygg), «d:karasjok» (drakt), «j:guksi» (gjenstand), «o:ranke» (ornament),
// «x:vask30» (vaskemerke), «p:krakk» (stol), «b:hovel_deler» (bilde), «a:skrik» (kunstverk), eller et navn i FIG. Flere skilles med +. Teksten for skjermlesere røper aldri svaret
const FIG = {};
const FIGURSLAG = { v: (id, b) => F.verktoy(id, { b: b || 130 }), s: (id, b) => F.stoffprove(id, { b: b || 130 }), t: (id, b, s) => F.teknikk(id, +s, { b: b || 300, alt: "En arbeidstegning som viser hender, verktøy og materiale" }), k: (id, b, s) => F.treskjot(id, { b: b || (s ? 200 : 340), vis: s || "begge", alt: "Tegning av en treskjøt" }), g: (id, b) => F.bygg(id, { b: b || 230, alt: "Tegning av et bygg" }), d: (id, b) => F.drakt(id, { b: b || 150, alt: "Tegning av et menneske i en drakt" }), j: (id, b) => F.gjenstand(id, { b: b || 170, alt: "Tegning av en gjenstand" }), o: (id, b) => F.ornament(id, { alt: "Et mønster" }), x: (id, b) => F.vaskemerke(id, { b: b || 90, alt: "Et vaskemerke" }), p: (id, b) => F.stol(id, { b: b || 130, alt: "Tegning av et sittemøbel" }), b: id => F.bilde(id), a: (id, b) => F.kunstverk(id, { alt: "Et kunstverk", ...(b ? { liten: true } : { maks: 330 }) }) };
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const l = f.split("+"), en = (x, b) => { const [a, q] = x.trim().split(":"), [id, s] = (q || "").split("."); if (!FIGURSLAG[a]) throw new Error("mangler figur " + f); return FIGURSLAG[a](id, b, s); }; return l.length > 1 ? rad(l.map(x => [en(x, l.length > 3 ? 78 : 110)]), l.length > 3 ? 80 : l.length < 3 ? 150 : 112) : en(l[0]); };
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", tegnfelt: "Tegn lette hjelpestreker først. De kan viskes bort.", mask: "Følg tråden fra det siste stedet nåla gikk gjennom stoffet.", fargebland: "Begynn med fargen det er mest av, og juster litt om gangen.", monsterrute: "Tell ruter fra midten eller fra kanten." };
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
// Tegne selv: eleven krysser av for det som synes i tegningen
const tegne = (l, n, r) => { const x = r.av(nar(l, n)), steg = /^steg:/.test(x.forlegg || "") ? x.forlegg.slice(5) : ""; return { type: "tegnfelt", sp: x.sp, sjekk: x.sjekk, ...(steg ? { steg, forlegg: steg } : x.forlegg ? { forlegg: figur(x.forlegg) } : {}), ...(x.format ? { format: x.format } : {}), losning: x.los }; };
// Kjenne igjen: navnet til bildet, bildet til navnet, beskrivelsen til bildet, eller bilder og navn i par
const kjenn = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.l).map(([g, id, navn, om, ei]) => ({ n: +g, id, navn, om, ei: (ei || "").split(" ") }))), f = B.f, mulig = L.filter(x => x.n <= n), nye = mulig.filter(x => x.n >= n - 1), x = r.av(nye.length > 3 ? nye : mulig), andre = r.trekk(L.filter(y => y !== x && y.n <= n + 1 && !y.ei.includes(x.id) && !x.ei.includes(y.id)), 3), los = [{ t: `**${stor1(x.navn)}:** ${pkt(x.om)}`, f: f(x.id) }];
  const slag = velg(r, [[n < 4 && B.navn ? 3 : B.navn ? 1 : 0, "navn"], [B.vis ? 3 : 0, "vis"], [B.om ? n < 2 ? 1 : 3 : 0, "om"], [B.hva ? n < 3 ? 1 : 2.5 : 0, "hva"]].filter(z => z[0]));
  if (slag === "navn") return { type: "valg", sp: B.navn, fig: f(x.id), svar: x.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "vis") return { type: "valg", sp: B.vis(x.navn), svar: { f: f(x.id, B.b || 130) }, feil: andre.map(y => ({ f: f(y.id, B.b || 130) })), losning: los };
  if (slag === "hva") return { type: "valg", sp: `${B.hva}\n\n{lilla:«${pkt(stor1(x.om))}»}`, svar: x.navn, feil: andre.map(y => y.navn), losning: los };
  return { type: "valg", sp: B.om, fig: f(x.id), svar: stor1(pkt(x.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen. uten: deler som ikke skal kunne trykkes på
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 && andre.length > 1 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(stor1(d.om))}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", T: TG = "", S = [], N = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h })), t = R(TG).map(([n, sp, sjekk, los, forlegg, format]) => ({ n: +n, sp: ny(sp), sjekk: D(sjekk), los: ny(los), forlegg, format }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, T: 1.2, N: 2, I: 2, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.T, nar(t, n).length && ((r, n) => tegne(t, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.N, N.some(x => har(x)(n)) && ((r, n) => kjenn(N, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "kunst", trinn: 8, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Regneoppdrag: gale svar uten like, og avrunding
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.filter(x => x > 0).map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 10. FRIHÅND ============================== */
const SKYGGEBLYANT = ["parallell", "kryss", "prikker", "krøll", "form", "utgnidd"];
const sikteQ = (r, n) => { const [ting, a, b, x, y] = r.av([["en vase", "bredden", "høyden", 3, 5], ["en kopp", "bredden", "høyden", 4, 5], ["en stol", "bredden", "høyden", 2, 4], ["ei flaske", "bredden", "høyden", 2, 6], ["et hus", "høyden", "bredden", 3, 4], ["en sykkel", "høyden", "bredden", 4, 6], ["en benk", "høyden", "bredden", 2, 5]]), k = r.av([2, 3, 4, 5]), sv = y * k; return { type: "tall", sp: `Du sikter på ${ting} med strak arm. ${stor1(a)} er **${x} cm** på blyanten, og ${b} er **${y} cm**. På arket tegner du ${a} **${x * k} cm**. Hvor lang må ${b} bli?`, svar: sv, enhet: "cm", hvis: { [String(x * k + y - x)]: "Du har lagt til forskjellen. Forholdet må være det samme, så du må gange." }, losning: `${stor1(a)} ble ${x * k} : ${x} = ${k} ganger så stor. Da må ${b} også ganges med ${k}: ${y} · ${k} = **${sv} cm**.`, hint: "Hvor mange ganger større er tegningen enn målet på blyanten?" }; };
const hodeQ = (r, n) => { const h = r.av([12, 16, 20, 24, 30, 36, 40]), [hvem, m] = r.av([["en voksen", 7.5], ["en voksen", 7.5], ["en figur i en tegnebok", 8], ["en nyfødt", 4]]); return r.sjanse(.5) ? { type: "tall", sp: `Du tegner ${hvem} som er **${tall(m)} hoder** høy. Hodet på tegningen er **${h} mm**. Hvor høy blir hele figuren?`, svar: runde(m * h), enhet: "mm", losning: `${tall(m)} · ${h} = **${runde(m * h)} mm**. Tallet er et gjennomsnitt til hjelp. Har du en modell, går det du ser, foran regelen.`, hint: "Hele høyden er hodet ganget med antall hoder." } : { type: "tall", sp: `Figuren på arket skal være **${runde(m * h)} mm** høy og måle **${tall(m)} hoder**. Hvor høyt tegner du hodet?`, svar: h, enhet: "mm", losning: `${runde(m * h)} : ${tall(m)} = **${h} mm**. Merk av hodelengdene med lette streker før du tegner kroppen.`, hint: "Del hele høyden på antall hoder." }; };
const lysQ = (r, n) => { const [t, m, x] = r.av([["**bakover**", { retning: [75, 105] }, { ret: 90 }], ["rett **framover**, mot deg", { retning: [255, 285] }, { ret: 270 }], ["mot **høyre**", { retning: [165, 195] }, { ret: 180 }], ["**bakover og til venstre**", { retning: [30, 60] }, { ret: 45 }], ["**framover og til høyre**", { retning: [210, 240] }, { ret: 225 }]]), kort = n > 2 && r.sjanse(.6), form = r.av(["kule", "terning", "sylinder", "kjegle"]); return { type: "sim", sp: `Flytt lyset så slagskyggen faller ${t}${kort ? ", og gjør skyggen **kort** (som midt på dagen)" : ""}.`, sim: "lyskilde", start: { form, ret: 135, hoy: 35, stil: "blyant" }, bare: ["ret", "hoy"], maal: { ...m, ...(kort ? { skyggelengde: [0, 50] } : {}) }, riktige: { form, stil: "blyant", hoy: kort ? 75 : 35, ...x }, losning: `Skyggen faller alltid **bort fra** lyset. ${kort ? "Står lyset høyt, blir skyggen kort. Står det lavt, blir den lang." : "Skal skyggen snu, må lyset til motsatt side."}`, hint: "Lyset og skyggen står på hver sin side av tingen." }; };
const toneQ = (r, n) => { const s = r.av(SKYGGEBLYANT.filter(x => x !== "utgnidd")), l = r.bland([.15, .4, .65, .92]), [hva, m] = r.av([["høylyset, der arket nesten er tomt", .15], ["kjerneskyggen, det mørkeste på formen", .92]]); return { type: "valg", sp: `Hvilken rute passer til **${hva}**?`, svar: { f: F.skravering(s, m, { alt: "En skravert rute" }) }, feil: l.filter(x => x !== m).map(x => ({ f: F.skravering(s, x, { alt: "En skravert rute" }) })), losning: "Tettere streker, flere lag og hardere trykk gir mørkere valør. I høylyset lar du papiret stå.", hint: "Sammenlign hvor mye hvitt papir du ser i rutene." }; };
Object.assign(FIG, { trapp: () => F.skravering("kryss", .6, { trapp: 6, alt: "En trapp fra lyst til mørkt" }), kulebl: () => F.kroppsform("kule", { lys: "venstre", stil: "blyant", alt: "En kule tegnet med blyant" }), kroppmaal: () => F.kroppmaal({ alder: "voksen", linjer: true }), ansiktmaal: () => F.ansiktmaal({ vis: "ingen", navn: false }), oyebredde: () => F.ansiktmaal({ vis: "ingen", navn: false }) });
lag({
  id: "kh8-frihand", kap: "Se og tegne", navn: "Tegne det du ser", ikon: "✎", om: "Mål med øyet, følg konturen, og bygg form med lys og skygge.",
  forklar: () => [
    { t: "Se på bjørnen. Leonardo da Vinci tegnet den for over fem hundre år siden. Noen streker er svake og leter. De som sitter, er sterkere.\n\nÅ tegne etter det du ser, er mest å **se**. Hånda kommer etter.", f: F.kunstverk("bjorn", { tittel: true }) },
    { t: "**Siktemåling:**\n1. Strekk armen helt ut, og lukk ett øye.\n2. Legg blyanten langs det du måler, og merk av med tommelen.\n3. Behold armen strak, og tell hvor mange ganger målet går i høyden.\n\nBøyer du armen, endrer målet seg.", f: F.verktoy("blyant", { b: 190 }) },
    { t: "Tegn **mellomrommene**. Det tomme rommet mellom hanken og koppen er en egen form, en **negativ form**. Hjernen vet hvordan en kopp «skal» se ut, men den vet ingenting om hullet. Derfor blir hullet ofte riktigere.", f: F.tegnesteg("kopp", "ferdig") },
    { t: "En **kontur** er linja rundt formen. Tykk linje der formen er tung eller i skygge, tynn der den er lett eller får lys. Da blir selv en enkel strek levende.", f: F.kunstverk("neshorn", { tittel: true }) },
    { t: "Lyset lager formen. Trykk på delene. **Høylys** er papiret du lar stå. **Kjerneskyggen** er mørkest på selve kula. **Slagskyggen** ligger på bordet.", f: F.bilde("lysogskygge", { utforsk: true }) },
    { t: "Med **skravering** lager du grått av svarte streker. Tettere streker eller et nytt lag på tvers gir mørkere tone. La strekene følge formen, så ser den rundere ut.", f: rad([["parallell", "parallell"], ["kryss", "kryss"], ["form", "følger formen"], ["utgnidd", "gnidd ut"]].map(([s, t]) => [F.skravering(s, .6), t]), 120) },
    { t: "Skal du tegne et menneske, kan du måle i **hoder**. En voksen er omtrent 7½ hoder høy. Øynene sitter omtrent midt i hodet, ikke oppe i panna.\n\nTallene er gjennomsnitt til hjelp. Ingen kropp er feil, og det du ser, går foran regelen.", f: F.kroppmaal({ alder: "voksen", linjer: true }) },
    { t: "**Prøv selv (25 minutter):** Sett en kopp på et hvitt ark, med én lampe fra siden.\n1. Mål bredde mot høyde med blyanten.\n2. Tegn lette linjer, og mellomrommet i hanken.\n3. Mys, så du bare ser lyst og mørkt.\n4. Legg inn tre toner: papirhvit, grå og mørk.\n\n**Slik vet du at det virker:** Snu tegningen opp ned ved siden av koppen. Er bredden, høyden og skyggen på rett plass, har du sett godt.", f: F.kroppsform("sylinder", { lys: "venstre", stil: "blyant" }) }
  ],
  N: [{ f: (id, b) => F.skravering(id, .55, { alt: "En skravert rute" }), b: 130, navn: "Hva heter denne måten å skravere på?", vis: x => `Hvilken rute viser **${x}**?`, om: "Hva er riktig om denne måten å skravere på?", hva: "Hvilken måte å skravere på passer til beskrivelsen?", l: `1 # parallell # parallellskravering # streker som går samme vei
1 # kryss # krysskravering # et nytt lag streker går på tvers av det første
1 # prikker # prikker # tonen blir mørkere når punktene står tettere
2 # krøll # krøllskravering # små løkker som går i hverandre
2 # form # strekene følger formen # buede streker som får flaten til å se rund ut
2 # utgnidd # utgnidde toner # grafitten er gnidd til jevne overganger uten synlige streker` }],
  I: [{ b: "lysogskygge", d: `1 # hoylys # høylyset # er det lyseste stedet, der lyset treffer rett på
1 # slagskygge # slagskyggen # er skyggen kula kaster på bordet
1 # lyskilde # lyskilden # er der lyset kommer fra
2 # kjerneskygge # kjerneskyggen # er det mørkeste på selve kula
2 # lysside # lyssiden # er delen som vender mot lyset
3 # halvtone # halvtonen # er overgangen mellom lys og skygge
3 # refleks # reflekslyset # er litt lys som kastes tilbake fra bordet` }, { b: "ansiktdeler", n: [2, 5], sp: "Hva viser linja med spørsmålstegnet?", d: `2 # oye # øyelinja # ligger omtrent midt mellom toppen av hodet og haken
2 # hake # haken # er den nederste delen av ansiktet
2 # topp # toppen av hodet # er stedet tegnere ofte glemmer å gi nok plass til
3 # nese # neselinja # ligger omtrent midt mellom øynene og haken
3 # munn # munnlinja # ligger omtrent en tredel ned fra nesa mot haken` }],
  V: { I: 2.4, N: 1.8, T: 1.6 }, X: [[1.4, 2, 5, sikteQ], [1, 2, 4, hodeQ], [1.4, 1, 5, lysQ], [1, 1, 3, toneQ]],
  T: `1 # Tegn en kule med lys fra venstre. # Høylyset er papirhvitt|Den mørkeste tonen er på høyre side|Slagskyggen faller bort fra lyset # Lys, halvtone og mørk skygge er nok til at en sirkel blir en kule. # steg:kule #
2 # Tegn koppen. Se spesielt på mellomrommet inni hanken. # Åpningen øverst er en ellipse|Mellomrommet i hanken har riktig form|Sidene er like lange # Ellipsen øverst blir smal når du ser koppen fra siden, og rundere når du ser ned i den. # steg:kopp #
3 # Tegn en vase, og kontroller at sidene er like. # Midtlinja står loddrett|Sidene er like langt fra midtlinja|Skyggen ligger bare på den ene siden # Mål avstanden fra midtlinja til kanten på begge sider, i flere høyder. # steg:vase #
4 # Tegn hånda di uten å løfte blyanten og uten å se på arket. # Linja henger sammen|Du ser spor av folder og ledd|Øyet fulgte konturen sakte # Øvelsen heter blindkontur. Resultatet blir skjevt, men øyet lærer å følge kanten i stedet for å gjette. # # kvadrat
5 # Tegn tre ting på bordet, men tegn bare mellomrommene rundt dem. # Mellomrommene er fylt med tone|Tingene er hvite|Du kjenner igjen formene uten kontur # Når de negative formene er riktige, blir tingene riktige av seg selv. # # liggende`,
  Q: `1 # Hva er en **kontur**? # linja rundt en form # skyggen på bordet|fargen i bakgrunnen|midten av et bilde # Konturen avgrenser formen. En god kontur kan være både tykk og tynn. # Hva tegner du når du følger kanten av hånda di?
1 # Lyset kommer fra venstre. Hvor faller slagskyggen? # til høyre # til venstre|oppover i lufta|ingen steder # Skyggen faller alltid bort fra lyset. # Hold hånda foran en lampe, og se.
1 # Hva gjør du med **høylyset** når du tegner med blyant på hvitt papir? # lar papiret stå # trykker hardest der|setter en kontur rundt|skraverer på kryss # Papiret er det lyseste du har. Du kan også løfte fram lyset med et viskelær. # Hva er det lyseste du har på et hvitt ark?
1 # Hvorfor lager man lette streker først? # De er lette å rette. # De er lettere å se.|Da varer blyanten evig.|Da blir arket mørkere. # Lette hjelpestreker kan tegnes over eller viskes bort uten å lage spor. # Hva skjer med papiret når du trykker hardt?
2 # Hvorfor må armen være **strak** når du sikter med blyanten? # Avstanden til øyet må være lik hver gang. # Ellers ser man bare halve tingen.|Da blir blyanten tyngre å holde.|Ellers blir skyggen på arket feil. # Bøyer du armen, virker blyanten større, og målene kan ikke sammenlignes. # Hva skjer med størrelsen når noe kommer nærmere øyet?
2 # Hva er en **negativ form**? # mellomrommet rundt og mellom tingene # en tegning som ble feil|den mørkeste delen av skyggen|en form med minus foran # Rommet mellom stolbeina er en form du kan tegne. # Tenk på hullet i en hank.
2 # Hvilken blyant er best til å lage **mørke**, myke toner? # 4B # 4H|2H|H # B betyr myk og mørk, H betyr hard og lys. Høyere tall gir mer av det samme. # Hvilken bokstav står for de myke blyantene?
2 # Hvor i hodet sitter øynene omtrent, sett forfra? # midt mellom issen og haken # øverst ved hårfestet|en fjerdedel ned fra issen|rett over munnen # Mange tegner dem for høyt, fordi panna virker tom. # Mål på deg selv foran et speil. # ansiktmaal
3 # Hvorfor **myser** tegnere når de ser på motivet? # Da ser de lyst og mørkt uten detaljer. # Da blir fargene sterkere og klarere.|Da kommer motivet nærmere og blir større.|Da hviler de hånda før neste strek. # Detaljene forsvinner, og de store flatene av lys og skygge blir tydelige. # Mys mot vinduet. Hva forsvinner?
3 # Hvilket grep får en skravert sylinder til å se **rund** ut? # buede streker på tvers av formen # tykk, jevn kontur rundt hele formen|loddrette streker med lik avstand overalt|like mørk tone på begge sider # Streker som følger formen, viser øyet hvordan flaten bøyer seg. # Hvordan går en strikk rundt en flaske?
3 # Du har tegnet koppen like bred øverst som du målte, men åpningen er en **strek**. Hva er feil? # Åpningen skal være en ellipse når du ser litt ned i den. # Åpningen skal være en hel sirkel uansett hvor du står.|Åpningen skal være en trekant når koppen er rund.|Åpningen skal være mørkere enn slagskyggen. # Sirkler sett på skrå blir til ellipser. Jo mer du ser ned, jo rundere blir de. # Se på et glass i øyehøyde, og løft deg så litt.
3 # Hvor mange øyebredder er det omtrent **mellom** øynene, som et gjennomsnitt? # én # ingen|to|tre # Se på modellen likevel, for ansikter er ulike. # Ville et tredje øye fått plass? # oyebredde
3 # Se på bjørnen. Hvilket virkemiddel bygger formen på kroppen? # korte, tette skrå streker # store flater av sterk farge|en jevn, svart bakgrunn|prikker i flere farger # Leonardo brukte **skravering** av tynne streker til å vise skygge på kroppen. # Se på siden og beina til dyret. # a:bjorn
4 # Du tegner en flaske, og den blir for kort. Hvilket mål bør du kontrollere først? # bredden mot høyden # skyggen mot lyset|etiketten mot korken|konturen mot bakgrunnen # Er forholdet mellom bredde og høyde feil, hjelper det ikke å rette detaljene. # Hvilke to mål bestemmer hele formen?
4 # Skyggen under en ball er **mørkest** rett inntil ballen. Hvorfor? # Dit når nesten ikke noe lys. # Ballen farger av på bordet.|Bordet er alltid mørkest på midten.|Der er ballen nærmest lyset. # Lenger ut slipper det inn lys fra sidene, og skyggen blir lysere og mykere. # Hvor kan lyset snike seg inn?
4 # Kollwitz tegnet seg selv i 1915. Hvordan får hun ansiktet til å tre fram? # Mørke streker rundt øynene står mot lyst papir. # Sterke farger skiller huden fra bakgrunnen.|En tykk, svart ramme er tegnet rundt hodet.|Hele arket er fylt med like mørk tone. # Kontrasten mellom mørke skygger og papirhvite flater drar blikket til øynene. # Hvor er det mørkest, og hvor er papiret tomt? # a:kollwitz_selv
4 # En figur er 7½ hoder høy. Du har tegnet hodet dobbelt så stort som du skulle, men beholdt høyden. Hvordan ser figuren ut? # som et lite barn # som en svært høy voksen|som en person sett bakfra|som før, bare mørkere # Nå er den bare 3¾ hoder høy. Små barn har store hoder i forhold til kroppen. # Regn ut hvor mange hoder figuren er nå.
5 # Dürer hadde aldri sett et neshorn da han laget dette. Hva kan du lære av bildet? # At en overbevisende tegning likevel kan være feil. # At detaljer alltid viser at tegneren var der.|At man må se dyret for å kunne tegne noe som helst.|At skravering bare kan brukes på dyr med horn. # Han brukte en skisse og en beskrivelse. Platene og det lille hornet på nakken finnes ikke på ekte neshorn. # Hva ser riktig ut, men er oppdiktet? # a:neshorn
5 # Du skal tegne en hvit kopp på et hvitt ark mot en hvit vegg. Hvordan får du den fram? # med toner i bakgrunn og skygge # med tykk svart kontur rundt alt|med gult på hele koppen|med mindre lys i rommet # Lyset skiller de hvite flatene fra hverandre. Litt tone bak den lyse siden gjør at den trer fram. # Er alt det hvite du ser, egentlig like lyst?
5 # To elever tegner samme stol fra hver sin plass. Tegningene er ulike. Hvem har rett? # Begge kan ha rett, for de ser den fra ulike steder. # Den som tegnet flest detaljer på stolen.|Den som satt nærmest læreren da de tegnet.|Ingen, for en stol har bare ett riktig utseende. # Formen på flatene endrer seg med synsvinkelen. Be dem bytte plass og kontrollere. # Hva skjer når du flytter hodet?
5 # Du har mørk skygge på **begge** sider av en vase, og lampa står til venstre. Hva er mest sannsynlig? # Det er en feil, eller det er mer enn én lyskilde. # Vasen må være laget av gjennomsiktig glass.|Slagskyggen har flyttet seg opp på vasen.|Lampa er for sterk til å gi skygge. # Én lampe gir én lys og én mørk side. Se om et vindu også gir lys. # Hvor mange skygger gir én lampe?`,
  P: `1 # Skyggen faller bort fra lyset. # Skyggen faller mot lyset.
1 # Alle kan øve opp blikket for å tegne. # Bare noen få kan lære å tegne.
2 # Negative former er mellomrommene. # Negative former er de mislykkede tegningene.
2 # Høyt B-tall betyr myk og mørk blyant. # Høyt H-tall betyr myk og mørk blyant.
3 # En sirkel sett på skrå blir en ellipse. # En sirkel ser lik ut fra alle vinkler.
3 # Sikt med strak arm og ett øye. # Det er best å bøye armen når du sikter.
4 # Hodelengder er et gjennomsnitt til hjelp. # Alle voksne er nøyaktig 7½ hoder høye.
4 # Skygger er sjelden helt svarte. # Skygger skal alltid fargelegges svarte.
5 # Det du ser, går foran regelen. # Passer ikke modellen med regelen, er det modellen som er feil.
5 # En tegning kan se ekte ut og likevel være feil. # Mange detaljer beviser at tegningen er riktig.`,
  B: `1 # kontur # linja rundt en form
1 # skravering # streker som lager grå toner
1 # skisse # rask, lett tegning
2 # siktemåling # måle med blyant og strak arm
2 # negativ form # mellomrommet rundt og mellom ting
2 # proporsjoner # størrelsen på deler i forhold til hverandre
3 # valør # hvor lys eller mørk en tone er
3 # egenskygge # skyggen på selve tingen
3 # slagskygge # skyggen tingen kaster på noe annet
4 # blindkontur # tegne uten å se på arket
4 # ellipse # en sirkel sett på skrå
5 # reflekslys # lys som kastes tilbake inn i skyggen
5 # clair-obscur # sterk kontrast mellom lys og mørke`,
  K: `1 # Du skal tegne et eple. Hva er en god rekkefølge? # se etter hvor lyset kommer fra|tegn lett omriss|juster formen|legg på skygge|forsterk det mørkeste # # Fra lett til mørkt.
2 # Hvordan sikter du med blyanten? # strekk armen ut og lukk ett øye|legg blyanten langs bredden|merk av med tommelen|tell hvor mange ganger den går i høyden # # Armen må være klar før du måler.
4 # Legg tonene fra lysest til mørkest på en kule. # høylys|lysside|halvtone|kjerneskygge # # Begynn der lyset treffer rett på.`,
  Y: `1 # Lyset kommer fra høyre. Da faller skyggen mot [venstre|høyre], altså [bort fra|inn mot] lyset. #
2 # Blyanten [6B|6H] er myk og mørk, og [6H|6B] er hard og lys. #
3 # [Egenskyggen|Slagskyggen] ligger på tingen selv. [Slagskyggen|Egenskyggen] ligger på bordet. #
4 # Når lyset står [lavt|høyt], blir skyggen lang. Når det står [høyt|lavt], blir den kort. #
5 # Blir hodet større mens høyden er lik, virker figuren [yngre|eldre]. Et lite barn har et [stort|lite] hode i forhold til kroppen. #`,
  S: [{ n: [1, 5], sp: "Gir det lysere eller mørkere tone?", k: ["Lysere", "Mørkere"], hint: "Hvor mye hvitt papir synes?", t: `0 # større avstand mellom strekene
0 # hard blyant, 4H
0 # lette strøk
0 # trykke med knetgummi
0 # la papiret stå
1 # tettere streker
1 # myk blyant, 6B
1 # et lag på tvers
1 # trykke hardere
1 # flere lag oppå hverandre` }],
  rask: `Linja rundt formen # kontur # valør|tone|refleks
Mellomrom som form # negativ form # slagskygge|kontur|kjerneform
Skygge på bordet # slagskygge # egenskygge|halvtone|høylys
Lyseste stedet # høylys # halvtone|refleks|kontur
Streker på kryss # krysskravering # kontur|prikker|utgniing
Myk, mørk blyant # 6B # 6H|H|2H
Hard, lys blyant # 4H # 4B|6B|B
Lys fra høyre gir skygge mot # venstre # høyre|lyset|taket
Sirkel sett på skrå # ellipse # kvadrat|trapes|spiral
Lys eller mørk tone # valør # kulør|rytme|struktur`
});

/* ============================== 11. FARGE ============================== */
const MOTFARGE = [["gul", "fiolett"], ["guloransje", "blåfiolett"], ["oransje", "blå"], ["rødoransje", "blågrønn"], ["rød", "grønn"], ["rødfiolett", "gulgrønn"]];
const SIRKELFARGER = MOTFARGE.flat();
const motQ = (r, n) => { const p = r.av(n < 2 ? MOTFARGE.filter((_, i) => i % 2 === 0) : MOTFARGE), [a, b] = r.bland(p); return { type: "valg", sp: `Hvilken farge står **rett overfor ${a}** i malerens fargesirkel?`, fig: F.fargesirkel({ deler: 12, navn: n < 3, merk: [a], alt: "Malerens fargesirkel med tolv farger" }), svar: b, feil: r.trekk(SIRKELFARGER.filter(x => x !== a && x !== b && (n > 1 || !/.+(oransje|fiolett|grønn)$/.test(x))), 3), losning: [{ t: `**${stor1(a)}** og **${b}** er komplementærfarger i malerens fargesirkel. Ved siden av hverandre framhever de hverandre. Blander du dem, blir fargen gråaktig.`, f: F.fargesirkel({ deler: 12, navn: true, merk: [a, b] }) }], hint: "Gå rett over sirkelen, gjennom midten." }; };
const BLAND = [[2, { gul: 3, cyan: 1 }, ["gul", "magenta", "cyan"], "lys grønn"], [2, { gul: 3, magenta: 1 }, ["gul", "magenta", "cyan"], "oransje"], [2, { magenta: 2, cyan: 1 }, ["gul", "magenta", "cyan"], "rødfiolett"], [2, { cyan: 1, hvit: 3 }, ["cyan", "hvit", "svart"], "lyseblå"], [3, { magenta: 1, hvit: 4 }, ["magenta", "gul", "hvit", "svart"], "rosa"], [3, { gul: 2, magenta: 2 }, ["gul", "magenta", "cyan", "hvit"], "rød"], [3, { cyan: 2, magenta: 2 }, ["gul", "magenta", "cyan", "hvit"], "blå"], [4, { gul: 3, magenta: 1, cyan: 1 }, ["gul", "magenta", "cyan", "hvit"], "dempet olivengul"], [4, { cyan: 2, magenta: 2, hvit: 3 }, ["gul", "magenta", "cyan", "hvit"], "lys blåfiolett"], [4, { gul: 2, cyan: 2, svart: 1 }, ["gul", "magenta", "cyan", "svart"], "mørkegrønn"], [5, { gul: 2, magenta: 2, cyan: 1, hvit: 2 }, ["gul", "magenta", "cyan", "hvit", "svart"], "varm brunrosa"], [5, { gul: 4, magenta: 2, cyan: 1 }, ["gul", "magenta", "cyan", "hvit", "svart"], "brent oransje"], [5, { magenta: 2, cyan: 2, hvit: 2, gul: 1 }, ["gul", "magenta", "cyan", "hvit", "svart"], "dempet lilla"]];
const blandQ = (r, n) => { const [, svar, tuber, navn] = r.av(BLAND.filter(x => x[0] === Math.max(2, n) || (n > 2 && x[0] === n - 1))); return { type: "fargebland", sp: `Bland maling så den blir lik prøven${n < 4 ? ` (${navn})` : ""}.`, svar, tuber, tol: n < 3 ? 9 : 7, losning: `Én oppskrift: ${og(Object.entries(svar).map(([k, v]) => `${v} ${v > 1 ? "deler" : "del"} ${k}`))}. Blandingen her er en forenklet modell. Ekte tuber kan gi litt andre farger, så bland alltid en liten prøve først.`, hint: Object.keys(svar).length > 2 ? "Finn hovedfargen først. Juster så lysheten eller demp med litt av motfargen." : "Begynn med den lyseste fargen, og tilsett litt av den sterke." }; };
const ncsQ = (r, n) => { const s = r.av([10, 20, 30, 40, 50]), c = r.av([20, 30, 40].concat(s < 40 ? [50, 60] : [])), t = r.av([10, 20, 30, 40, 60, 70, 80, 90]), [a, b, x, y] = r.av([["Y", "R", "gul", "rødt"], ["R", "B", "rød", "blått"], ["B", "G", "blå", "grønt"], ["G", "Y", "grønn", "gult"]]), kode = `${s}${c}-${a}${t}${b}`, v = r.hel(1, n < 5 ? 3 : 4);
  if (v === 1) return { type: "tall", sp: `Et malingsspann er merket **${kode}**. Hvor mange prosent **svarthet** har fargen?`, svar: s, enhet: "%", hvis: { [String(c)]: "Det er kulørtheten. Svartheten står først." }, losning: `De to første sifrene er svartheten: **${s} %**. De to neste er kulørtheten: ${c} %.`, hint: "Svartheten står først i koden." };
  if (v === 2) return { type: "tall", sp: `NCS-koden er **${kode}**. Svarthet, kulørthet og **hvithet** blir 100 % til sammen. Hvor stor er hvitheten?`, svar: 100 - s - c, enhet: "%", losning: `100 − ${s} − ${c} = **${100 - s - c} %**.`, hint: "Trekk både svarthet og kulørthet fra 100." };
  if (v === 3) return { type: "valg", sp: `Hva betyr **${a}${t}${b}** i NCS-koden ${kode}?`, svar: `${x} med ${t} % ${y}`, feil: [`${x} med ${100 - t} % ${y}`, `${x} med ${t} % svart`, `${t} % lyshet i ${x}`], losning: `Bokstavene er elementærfargene: Y gul, R rød, B blå og G grønn. ${a}${t}${b} er **${x} med ${t} % ${y}**.`, hint: "Bokstavene er engelske forkortelser for farger." };
  const s2 = s > 20 ? s - 20 : s + 20, c2 = c; return { type: "valg", sp: `To prøver har kodene **${s}${c}-${a}${t}${b}** og **${s2}${c2}-${a}${t}${b}**. Hva skiller dem?`, svar: `Den andre er ${s2 > s ? "mørkere" : "lysere"}.`, feil: [`Den andre er ${s2 > s ? "lysere" : "mørkere"}.`, "De har ulik fargetone.", "De har ulik kulørthet."], losning: `Bare svartheten er endret, fra ${s} til ${s2} %. Kulørtheten (${c}) og fargetonen (${a}${t}${b}) er de samme.`, hint: "Sammenlign sifrene to og to." }; };
const TRAPP = { lyshet: ["lysheten", "Fargetonen er den samme, men den går fra mørk til lys."], metning: ["metningen", "Fargen går fra grå til ren, uten at den skifter fargetone."], kulør: ["fargetonen", "Du går bortover i fargesirkelen, fra én farge til en annen."] };
const trappQ = (r, n) => { const k = r.av(Object.keys(TRAPP)), f = r.av(["blå", "rød", "grønn", "oransje", "fiolett"]); return { type: "valg", sp: "Hvilken egenskap ved fargen endrer seg i denne trappa?", fig: F.fargetrapp(f, { slag: k, n: 7, tekst: n < 3, alt: "En rekke fargeprøver" }), svar: TRAPP[k][0], feil: [...Object.keys(TRAPP).filter(x => x !== k).map(x => TRAPP[x][0]), "strukturen"], losning: `**${stor1(TRAPP[k][0])}**: ${TRAPP[k][1]}`, hint: "Blir fargen lysere, gråere eller en helt annen farge?" }; };
const lysblandQ = (r, n) => { const [t, m, x] = r.av([["**gult**", { rod: [90, 100], gronn: [90, 100], bla: [0, 15] }, { r: 100, g: 100, bl: 0 }], ["**cyan**", { rod: [0, 15], gronn: [90, 100], bla: [90, 100] }, { r: 0, g: 100, bl: 100 }], ["**magenta**", { rod: [90, 100], gronn: [0, 15], bla: [90, 100] }, { r: 100, g: 0, bl: 100 }], ["**hvitt**", { rod: [90, 100], gronn: [90, 100], bla: [90, 100] }, { r: 100, g: 100, bl: 100 }], ["**oransje**", { rod: [90, 100], gronn: [40, 65], bla: [0, 15] }, { r: 100, g: 50, bl: 0 }]]); return { type: "sim", sp: `Tre lyskastere møtes på en vegg. Still dem så midten blir ${t}.`, sim: "lysbland", start: { r: 30, g: 30, bl: 30 }, maal: m, riktige: x, losning: `Rødt ${x.r} %, grønt ${x.g} % og blått ${x.bl} %. Lys **legges til** hverandre, så mer lys gir lysere farge. Med maling er det omvendt.`, hint: "I lys gir rødt og grønt gult. Blått og grønt gir cyan." }; };
const delQ = (r, n) => { const [a, b, x, y] = r.av([["gul", "blå", 3, 1], ["hvit", "rød", 4, 1], ["gul", "rød", 2, 1], ["hvit", "blå", 5, 1], ["blå", "rød", 3, 2]]), k = r.av([5, 10, 15, 20, 30]), tot = (x + y) * k, f = r.sjanse(.5); return { type: "tall", sp: `Dere trenger **${tot} ml** maling, blandet av **${x} deler ${a}** og **${y} ${y > 1 ? "deler" : "del"} ${b}**. Hvor mye ${f ? a : b} må dere ha?`, svar: (f ? x : y) * k, enhet: "ml", losning: `Til sammen er det ${x + y} deler. Én del er ${tot} : ${x + y} = ${k} ml. ${f ? x : y} · ${k} = **${(f ? x : y) * k} ml**.`, hint: "Finn først hvor mye én del er." }; };
const HARM = { monokrom: [["#1c2f66", "#1d61bd", "#5b8fd6", "#8cc6ec"], "én fargetone i flere lysheter"], analog: [["#ffdf1f", "#9dc72f", "#2b9a48", "#0f8d96"], "naboer i fargesirkelen"], komplementær: [["#1d61bd", "#f5861f"], "to farger rett overfor hverandre"], "gråskala": [["#1f1d24", "#55545c", "#8e8d93", "#cfced3"], "bare lyst og mørkt, uten fargetone"] };
const palettQ = (r, n) => { const varianter = { monokrom: [["#1c2f66", "#1d61bd", "#5b8fd6", "#a9ccf0"], ["#5a1420", "#a01c2b", "#d9545f", "#f2a8ae"], ["#123d22", "#1f6b39", "#4fa368", "#a8d5b4"]], analog: [["#ffdf1f", "#9dc72f", "#2b9a48", "#0f8d96"], ["#d92332", "#ea5626", "#f5861f", "#fdb31c"], ["#1d61bd", "#43409f", "#6a2f93", "#a42472"]], komplementær: [["#1d61bd", "#f5861f"], ["#d92332", "#2b9a48"], ["#ffdf1f", "#6a2f93"]], "gråskala": [["#1f1d24", "#55545c", "#8e8d93", "#cfced3"]] }, k = r.av(Object.keys(HARM)); return { type: "valg", sp: "Hva slags fargevalg er dette?", fig: F.farge(r.av(varianter[k]).map((h, i) => [String(i + 1), h]), { navn: false, alt: "Fargeprøver ved siden av hverandre" }), svar: k, feil: Object.keys(HARM).filter(x => x !== k), losning: `**${stor1(k)}** betyr ${HARM[k][1]}.`, hint: "Hvor i fargesirkelen ligger fargene?" }; };
const KALDE = ["vinternatt", "katedral_blaa", "vannliljer", "atkins_alge"], VARME = ["innhostning", "boscoreale", "revue_blanche", "rosekiste"];
const varmQ = (r, n) => { const v = r.sjanse(.5), [a, b] = v ? [VARME, KALDE] : [KALDE, VARME], x = r.av(a), f = i => ({ f: F.kunstverk(i, { liten: true, alt: "Et kunstverk" }) }); return { type: "valg", sp: `Hvilket verk er **mest** preget av ${v ? "varme" : "kalde"} farger?`, svar: f(x), feil: r.trekk(b, 3).map(f), losning: [{ t: `Dette er «${F.KUNST[x].t}». Fargene ligger mest på den ${v ? "varme siden: gult, oransje, rødt og brunt" : "kalde siden: blått, blågrønt og blåfiolett"}.`, f: F.kunstverk(x, { tittel: true, maks: 300 }) }], hint: v ? "Se etter gult, oransje og rødt." : "Se etter blått og blågrønt." }; };
Object.assign(FIG, { rouen: () => F.sammenlign("katedral_blaa", "katedral_sol", { alt: "To malerier av samme kirke" }), hundgraa: () => F.kunstverk("gogh_selv", { graa: true, maks: 260, alt: "Et portrett i gråtoner" }), kontrast: () => F.sim("fargekontrast"), kompland: () => F.fargemotiv("landskap", "komplementær", { alt: "Et landskap i blått og oransje" }) });
lag({
  id: "kh8-farge", kap: "Se og tegne", navn: "Farge: tone, lyshet og metning", ikon: "◐", om: "Beskriv, bland og velg farger med tre egenskaper.",
  forklar: () => [
    { t: "Claude Monet malte den samme kirken over tretti ganger. Veggen er grå stein. Likevel er det ene bildet nesten blått og det andre gult.\n\nFarge er ikke noe tingen har. Den blir til i **lyset**, og ved siden av andre farger.", f: F.sammenlign("katedral_blaa", "katedral_sol", { tittel: true }) },
    { t: "Alle farger kan beskrives med tre egenskaper:\n1. **Fargetone:** rød, gul, blågrønn.\n2. **Lyshet:** hvor lys eller mørk den er.\n3. **Metning:** hvor ren den er. Lite metning er nær grått.\n\nHer er tonen den samme, men lysheten endrer seg.", f: F.fargetrapp("blå", { slag: "lyshet", n: 7 }) },
    { t: "Her er tonen den samme, men **metningen** går ned mot grått. Vil du dempe en farge, kan du blande inn litt av motfargen. Da blir den roligere uten å bli hvitere.", f: F.fargetrapp("oransje", { slag: "metning", n: 7 }) },
    { t: "I malerens fargesirkel står **komplementærfargene** rett overfor hverandre: gul og fiolett, blå og oransje, rød og grønn. Side om side får de hverandre til å lyse.", f: F.fargesirkel({ deler: 12, merk: ["blå", "oransje"] }) },
    { t: "**Maling og lys blandes ulikt.** Maling tar bort lys, så jo mer du blander, jo mørkere blir det. Lys legges til hverandre, så rødt, grønt og blått lys gir hvitt. Slik virker skjermen din. Prøv å lage gult.", f: F.sim("lysbland", { r: 100, g: 40, bl: 20 }) },
    { t: "De to små firkantene har **nøyaktig samme farge**. Slå på broen og se. En farge ser ulik ut etter hva som ligger rundt den. Prøv derfor alltid farger ved siden av hverandre.", f: F.sim("fargekontrast") },
    { t: "En trygg måte å velge på: én **hovedfarge** på det meste, én **støttefarge**, og litt av en **kontrastfarge** der blikket skal. Hos oss forbinder mange rødt med fare eller kjærlighet, men farger betyr ikke det samme overalt.", f: F.fargemotiv("landskap", "komplementær") },
    { t: "**Prøv selv (40 minutter):** Mal samme lille motiv tre ganger: én gang i én farge med ulik lyshet, én gang i tre nabofarger, og én gang i to motfarger.\n\n**Slik vet du at det virker:** Ta et bilde og gjør det grått. Er motivet fortsatt tydelig, har du nok forskjell i lyshet.", f: rad([["#1d61bd", "monokrom"], ["#2b9a48", "naboer"], ["#f5861f", "motfarger"]].map((_, i) => [F.fargemotiv("stilleben", [["#1c2f66", "#1d61bd", "#5b8fd6", "#8cc6ec", "#d6ecf5"], ["#0f8d96", "#2b9a48", "#9dc72f", "#ffdf1f", "#fdf0a0"], ["#1d61bd", "#8cc6ec", "#f5861f", "#fdb31c", "#1c2f66"]][i]), _[1]]), 118) }
  ],
  V: { Q: 4 }, X: [[1.6, 1, 4, motQ], [2.2, 2, 5, blandQ], [1.6, 4, 5, ncsQ], [1.4, 1, 3, trappQ], [1, 2, 5, lysblandQ], [1.1, 3, 5, delQ], [1.2, 2, 4, palettQ], [1.2, 1, 3, varmQ], [.9, 1, 1, (r, n) => { const [svar, navn] = r.av([[["gul", "blå"], "grønn"], [["rød", "gul"], "oransje"], [["rød", "blå"], "fiolett"]]); return { type: "fargebland", enkel: true, sp: `Velg de to malingsfargene som gir **${navn}**.`, svar, tuber: ["rød", "gul", "blå"], losning: `I malerens modell gir ${svar.join(" og ")} **${navn}**.`, hint: "Se på fargesirkelen for deg: Hvilke to ligger på hver side?" }; }]],
  T: `2 # Mal eller tegn en trapp på fem trinn med én farge, fra mørk til lys. # Alle trinnene har samme fargetone|Forskjellen mellom trinnene er omtrent lik|Det lyseste er tydelig lysere enn det mørkeste # Begynn med det lyseste og det mørkeste trinnet. Da er det lettere å finne det midterste. # # liggende
4 # Tegn et enkelt landskap der bare ett lite felt har en sterk motfarge. # Hovedfargen dekker det meste|Motfargen er brukt ett sted|Blikket går dit først # Lite av en sterk farge kan veie like mye som en stor, dempet flate. # # liggende`,
  Q: `1 # Hvilke tre farger er grunnfarger i **malerens** modell? # rød, gul og blå # rød, grønn og blå|cyan, svart og hvit|oransje, grønn og fiolett # Rød, grønn og blå er grunnfargene i lys. Pass på hvilket system det er snakk om. # Tenk på de tre tubene du trenger for å blande resten.
1 # Hva skjer med blå maling når du blander inn **hvitt**? # Den blir lysere. # Den blir grønn.|Den blir renere og sterkere.|Den blir varmere. # Hvitt øker lysheten, men senker samtidig metningen. # Tenk på himmelen nær horisonten.
1 # Hvilke farger kalles gjerne **varme**? # gult, oransje og rødt # blått, turkis og blåfiolett|grått, svart og hvitt|bare de lyse fargene # Varme farger ser ofte ut til å komme nærmere, og kalde trekker seg bakover. # Tenk på bål og is.
1 # Hvilken bakgrunn gjør en **gul** figur tydeligst? # svart # hvit|lysegul|beige # Gult er en lys farge. Mot svart blir forskjellen i lyshet stor. # Hvilken bakgrunn er mest ulik i lyshet?
2 # Hva betyr **metning**? # hvor ren og sterk en farge er # hvor lys eller mørk en farge er|hvor mye maling det er i tuben|hvor lang tid malingen bruker på å tørke # Lav metning ligger nær grått. Høy metning er en ren, klar farge. # Hva mister en farge når den blir gråere?
2 # Hva er en **monokrom** palett? # én fargetone i flere lysheter # to farger rett overfor hverandre|alle fargene i sirkelen|bare svart og hvitt papir # Mono betyr én. # Hva betyr «mono»?
2 # Hva blir rødt og grønt **lys** til sammen? # gult # brunt|grønt|svart # Lys legges til hverandre. Rød og grønn maling gir derimot noe gråbrunt. # Tenk på skjermer, ikke på maling.
2 # Hvilke farger bruker en printer? # cyan, magenta, gul og svart # rød, grønn, blå og hvit|rød, gul, blå og grå|oransje, fiolett og grønn # De kalles CMYK. Hvitt er papiret. # Se på navnene på blekkpatronene.
3 # Den grønne malingen din er for skrikende. Hvordan **demper** du den uten å gjøre den mye lysere? # blander inn litt rødt # blander inn mye hvitt|blander inn mer gult|legger et lag til av den samme # Rødt er motfargen til grønt i malerens sirkel. Sammen trekker de mot grått. # Hvilken farge står rett overfor grønt?
3 # Hvorfor er kirken nesten blå på det ene bildet og gul på det andre? # Lyset var ulikt da de ble malt. # Kirken ble malt om mellom bildene.|Det er to forskjellige kirker.|Fargene har falmet på det ene. # Monet malte det samme motivet i skygge og i sol. Det var lyset han var ute etter. # Er formen på bygningen den samme? # rouen
3 # Franz Marc har malt skyggene i snøen **blå**. Hva gjør det med hunden? # Den gule hunden virker varm. # Hunden ser mindre ut.|Hunden forsvinner i snøen.|Hunden ser våt ut. # Varmt mot kaldt er en kontrast. Hver farge forsterker den andre. # Hva slags farger er gult og blått: varme eller kalde? # a:marc_hund
3 # To farger har samme lyshet, men ulik fargetone. Hva skjer når du gjør bildet **grått**? # De blir vanskelige å skille. # De blir tydeligere enn før.|Den ene blir helt svart.|Fargetonene kommer fram. # Gråtoner viser bare lyshet. Derfor bør tekst og bakgrunn ha ulik lyshet, ikke bare ulik farge. # Hvilken egenskap er igjen når fargen er borte?
4 # Rød tekst på grønn bakgrunn kan være svært vanskelig å lese. Hvorfor? # Fargene kan ha nesten lik lyshet. # Rødt og grønt er begge kalde farger.|Fargene er naboer i fargesirkelen.|Teksten blir for liten på grønt. # I tillegg er det mange som ikke ser forskjell på rødt og grønt. Sørg for tydelig forskjell i lyshet. # Hvordan ville det sett ut i gråtoner?
4 # Mondrian brukte bare rødt, gult og blått i tillegg til svart, hvitt og grått. Hva slags farger er de tre? # grunnfargene i malerens modell # komplementærfargene til hverandre|grunnfargene på en skjerm|farger med lav metning # Han ville bruke bare det enkleste: rette linjer og grunnfarger. # Kan de tre blandes av andre malingsfarger? # a:mondrian_rute
4 # En vegg ser grønnaktig ut hjemme, men var grå i butikken. Hva er en god forklaring? # Lyset og fargene rundt er annerledes hjemme. # Malingen skifter alltid farge når den fraktes.|Grå maling blir alltid grønn når den tørker.|Øynene ser ikke grønt inne i butikker. # Lamper, vindu, gulv og møbler påvirker det vi ser. Mal en stor prøve hjemme før du bestemmer deg. # Hva er forskjellig mellom de to rommene?
4 # Cyan, magenta og gult på trykk skal gi svart, men blir ofte mørkebrunt. Hva gjør trykkeriene? # bruker svart i tillegg # bruker dobbelt så mye gult|trykker på svart papir|bytter magenta med grønt # K-en i CMYK er den svarte fargen. Da blir skriften skarp og mørk. # Hvor mange bokstaver er det i CMYK?
5 # Du skal lage et skilt som også skal virke for folk som ikke skiller rødt og grønt. Hva er det sikreste? # stor forskjell i lyshet, og et tegn i tillegg # rødt og grønt med samme lyshet|sterkere metning i både det røde og det grønne|en tynn kontur i gult rundt den røde teksten # Farge bør aldri være det eneste som bærer beskjeden. # Hva står igjen når fargetonen er borte?
5 # Bildet er vist i gråtoner. Hva kan maleren **undersøke** på denne måten? # om lys og mørke holder formen sammen # om fargene er varme eller kalde|om malingen er tykk nok|om motivet er komplementært # Uten fargetone ser vi bare valørene. Virker ansiktet romlig nå, er de riktig fordelt. # Hva er det eneste som er igjen av fargen? # hundgraa
5 # En klasse vil male et rom i sterk oransje «fordi oransje gjør alle glade». Hva er den beste innvendingen? # Virkningen av en farge er ulik fra person til person. # Oransje er en kald farge og gjør folk triste.|Oransje kan bare brukes utendørs.|Farger påvirker ingen på noen måte. # Kultur, minner og lys spiller inn. Prøv et stort ark først, og spør dem som skal være der. # Er «alle» et sikkert ord?
5 # Logoen er lyseblå på skjermen, men blir gråere på papir. Hva er årsaken? # Skjermen lager farger med lys, papiret med trykkfarge. # Papiret er alltid gulere enn skjermen er.|Printeren har for lite svart i patronen.|Lyseblått finnes ikke som farge i trykk. # RGB har noen sterke farger som CMYK ikke når. Skriv ut en prøve før du trykker hundre. # Hvilke to fargesystemer er i bruk?`,
  P: `1 # Hvitt gjør en farge lysere. # Hvitt gjør en farge renere og sterkere.
1 # Gult og blått gir grønt i maling. # Gult og blått gir grønt når lys blandes.
2 # Komplementærfarger framhever hverandre side om side. # Komplementærfarger er naboer i fargesirkelen.
2 # Rødt, grønt og blått lys gir hvitt til sammen. # Rød, grønn og blå maling gir hvitt til sammen.
3 # Motfargen kan dempe en farge. # Svart er den eneste måten å dempe en farge på.
3 # En farge ser ulik ut på ulike bakgrunner. # En farge ser alltid lik ut.
4 # Hvilke farger som er komplementære, avhenger av systemet. # Det finnes bare ett riktig sett med komplementærfarger.
4 # Kontrast i lyshet hjelper lesbarheten mest. # Tekst er lett å lese så lenge fargene er ulike.
5 # Farger kan bety ulike ting i ulike kulturer. # Rødt betyr det samme over hele verden.
5 # Skjerm og trykk viser farger på ulike måter. # Det du ser på skjermen, blir alltid likt på papir.`,
  B: `1 # fargetone # om fargen er rød, gul, blå eller noe imellom
1 # lyshet # hvor lys eller mørk en farge er
1 # motfarge # fargen rett overfor i fargesirkelen
2 # metning # hvor ren og sterk en farge er
2 # komplementærfarger # par som står rett overfor hverandre
2 # monokrom # én fargetone i flere lysheter
3 # analoge farger # naboer i fargesirkelen
3 # valør # lysheten i en tone
3 # palett # utvalget av farger i et bilde
4 # RGB # grunnfargene på en skjerm
4 # CMYK # fargene i en printer
5 # NCS # system med koder for farger slik vi ser dem
5 # kulørthet # et annet ord for metning i NCS`,
  K: `1 # Du skal blande en lys grønn. Finn grønnfargen først, og gjør den lys til slutt. # legg gult på paletten|bland inn litt blått|juster til grønnfargen er riktig|bland inn hvitt # # Begynn med den lyseste av de to fargene.
3 # Sett dem fra lite til mye metning. # grå|støvete blå|vanlig blå|klar, ren blå # # Hvilken har minst farge i seg?
4 # Du skal velge farger til en plakat. Hva er en god rekkefølge? # bestem hva som skal ses først|velg en hovedfarge|velg en kontrastfarge|prøv dem sammen i gråtoner # # Kontrollen kommer sist.`,
  Y: `1 # I maling gir rødt og gult [oransje|grønt], og rødt og blått gir [fiolett|brunt]. #
2 # [Lys|Maling] legges til og blir lysere. [Maling|Lys] tar bort lys og blir mørkere. #
3 # Litt av [motfargen|hovedfargen] gir lavere [metning|lyshet] og en roligere farge. #
4 # Skjermen bruker [RGB|CMYK], og printeren bruker [CMYK|RGB]. #
5 # I NCS-koden 2050-B er [svartheten|lysheten] 20 % og [kulørtheten|hvitheten] 50 %. #`,
  S: [{ n: [1, 2], sp: "Varm eller kald farge?", k: ["Varm", "Kald"], t: `0 # oransje
0 # rød
0 # gul
0 # guloransje
0 # rødoransje
1 # blå
1 # turkis
1 # blågrønn
1 # blåfiolett
1 # isblå` }, { n: [2, 5], sp: "Hører det til lys eller til maling og trykk?", k: ["Lys", "Maling og trykk"], hint: "Blir det lysere eller mørkere når mer blandes inn?", t: `0 # RGB
0 # skjermen på en mobil
0 # alt sammen gir hvitt
0 # rødt og grønt gir gult
0 # scenelys
1 # CMYK
1 # en printer
1 # gult og blått gir grønt
1 # alt sammen gir noe mørkt
1 # vannfarger` }],
  rask: `Motfarge til gul (maling) # fiolett # rød|grønn|oransje
Motfarge til blå (maling) # oransje # grønn|gul|fiolett
Motfarge til rød (maling) # grønn # blå|gul|fiolett
Gul + blå maling # grønn # oransje|brun|fiolett
Rødt + grønt lys # gult # brunt|blått|svart
Lys eller mørk # lyshet # metning|fargetone|struktur
Ren eller grå # metning # lyshet|fargetone|rytme
Skjermens farger # RGB # CMYK|RYB|NCS
Printerens farger # CMYK # RGB|RYB|NCS
Naboer i sirkelen # analoge # komplementære|monokrome|nøytrale
Én tone, flere lysheter # monokrom # analog|komplementær|tertiær`
});

/* ============================== 12. KOMPOSISJON ============================== */
const KOMPMOT = { tredel: ["fyr", "tre", "person", "båt"], symmetri: ["tre", "fyr"], diagonal: ["person"], ramme: ["båt", "fyr", "tre"], linjer: ["person", "tre"], tomrom: ["person", "tre", "båt"] };
const kompF = (id, o = {}) => F.komposisjon(id, KOMPMOT[id][o.i || 0], { linjer: !!o.linjer, alt: "Et bilde" });
const tredelQ = (r, n) => { const b = r.av([240, 300, 360, 420, 480, 600, 900]), h = r.av([150, 180, 210, 270, 330, 390]), v = r.sjanse(.5), s = v ? b : h, to = r.sjanse(.5); return { type: "tall", sp: `Et ark er **${b} mm bredt** og **${h} mm høyt**. Du skal tegne linjene for tredeling. Hvor langt fra ${v ? "venstre kant" : "overkanten"} ligger den **${to ? "andre" : "første"}** ${v ? "loddrette" : "vannrette"} linja?`, svar: s / 3 * (to ? 2 : 1), enhet: "mm", hvis: { [String(s / 2)]: "Det er midten. Tredeling deler arket i tre like deler." }, losning: `${s} : 3 = ${s / 3} mm.${to ? ` Den andre linja ligger på 2 · ${s / 3} = **${s / 3 * 2} mm**.` : ` Den første linja ligger **${s / 3} mm** inn.`}`, hint: `Bruk ${v ? "bredden" : "høyden"}, og del den på tre.` }; };
const snittQ = (r, n) => { const k = r.av([10, 15, 20, 25, 30, 40, 50]), s = 8 * k, f = r.sjanse(.6); return { type: "tall", sp: `Det gylne snitt er nær delingen 5 av 8. Du deler en linje på **${s} mm** på den måten. Hvor lang er den **${f ? "lengste" : "korteste"}** delen?`, svar: (f ? 5 : 3) * k, enhet: "mm", losning: `${s} : 8 = ${k} mm. ${f ? "5" : "3"} · ${k} = **${(f ? 5 : 3) * k} mm**. Det nøyaktige forholdet er ca. 1 : 1,618, så dette er en tilnærming.`, hint: "Del først linja i åtte like deler." }; };
const klippQ = (r, n) => { const [nm, x, y, a] = r.av([["måka", 84, 36, "et utsnitt i luftrommet til høyre"], ["hunden", 40, 98, "et utsnitt nede på gulvet"], ["den som leser", 0, 80, "et utsnitt helt til venstre"]]); return { type: "sim", sp: `Beskjær bildet så **${nm}** blir hovedmotivet. Rammen skal være **høyst 40 %** av bredden.`, sim: "utsnitt", start: { x: 50, y: 50, z: 100, linjer: "nei" }, maal: { storrelse: [24, 40] }, riktige: { x, y, z: 36, linjer: "ja" }, losning: `Velg ${a}. Et stramt utsnitt tar bort det som ikke er viktig. Siden kan bare måle rammen, så se selv: Er det tydelig hva bildet handler om nå?`, hint: "Gjør rammen mindre først, og flytt den etterpå." }; };
const verkKomp = [["regnbro", "diagonal", "Brua går på skrå gjennom bildet, og regnet faller i rette streker."], ["pikene_broen", "diagonal", "Broa går på skrå fra forgrunnen og innover."], ["taj_mahal", "symmetri", "Bygningen er lik på begge sider av midten."], ["vinternatt", "ramme", "De mørke trærne står som en ramme rundt fjellet."], ["iriser", "rytme", "Blomstene kommer igjen med ulik avstand, nesten som slag i musikk."], ["bolgen", "stor mot liten", "Den store bølgen nær oss får fjellet til å se lite ut."]];
const KOMPORD = { diagonal: "en skrå hovedlinje", symmetri: "likt på begge sider av midten", ramme: "noe mørkt i forgrunnen rammer inn", rytme: "en form som gjentas", "stor mot liten": "sterk kontrast i størrelse" };
const verkKompQ = (r, n) => { const [id, k, hvorfor] = r.av(verkKomp), ei = { bolgen: ["diagonal", "rytme"], vinternatt: ["symmetri", "rytme"], regnbro: ["rytme", "stor mot liten"], pikene_broen: ["stor mot liten"], iriser: ["diagonal"], taj_mahal: ["ramme"] }[id]; return { type: "valg", sp: "Hvilket grep er **tydeligst** i dette bildet?", fig: F.kunstverk(id, { maks: 330, alt: "Et kunstverk" }), svar: KOMPORD[k], feil: Object.keys(KOMPORD).filter(x => x !== k && !ei.includes(x)).map(x => KOMPORD[x]).slice(0, 3), losning: [{ t: `${hvorfor}`, f: F.kunstverk(id, { tittel: true, maks: 320 }) }], hint: "Mys, og se etter de største formene og retningene." }; };
Object.assign(FIG, { bolgerute: () => F.kunstverk("bolgen", { rute: "tredel", maks: 330, alt: "Et tresnitt av en stor bølge, delt i ni like ruter" }), stranda: () => F.utsnitt("hele"), mekuttet: () => F.kunstverk("baatturen", { maks: 330, alt: "Et maleri av tre personer i en båt" }), skuttet: () => rad([[F.utsnitt("måke", {}), "A"], [F.utsnitt("stille", {}), "B"]], 150), revue: () => F.kunstverk("revue_blanche", { maks: 230, alt: "En plakat med en person på skøyter" }) });
lag({
  id: "kh8-komposisjon", kap: "Se og tegne", navn: "Komposisjon", ikon: "⊞", om: "Plasser delene i bildet så blikket går dit du vil.",
  forklar: () => [
    { t: "Se på bølgen. Hvor går blikket først, og hvor går det etterpå? Mange havner ved det lille fjellet til slutt.\n\nDet er ikke tilfeldig. Hvordan delene er ordnet til en helhet, heter **komposisjon**.", f: F.kunstverk("bolgen", { tittel: true }) },
    { t: "**Tredeling:** Del bildet i tre bortover og tre nedover. Legg det viktigste nær en linje eller et kryss, ikke midt på. Da får motivet plass å se eller bevege seg inn i.\n\nDet er et hjelpemiddel, ikke en lov.", f: F.komposisjon("tredel", "fyr", { linjer: true }) },
    { t: "**Symmetri** er likt på begge sider og virker rolig og høytidelig. **Asymmetri** er ulikt, men kan likevel være i **balanse**: En liten, mørk form kan veie opp en stor, lys flate.", f: rad([[F.komposisjon("symmetri", "tre"), "symmetri"], [F.kunstverk("rod_fuji", { liten: true }), "asymmetri i balanse"]], 150) },
    { t: "**Linjer leder blikket.** En vei, et gjerde eller en arm peker mot det viktige. Skrå linjer gir fart og uro. Vannrette gir ro, og loddrette gir høyde.", f: F.komposisjon("linjer", "person", { linjer: true }) },
    { t: "**Tomrom** er ikke bortkastet plass. Mye luft rundt et lite motiv kan gi stillhet eller ensomhet, og gjør at vi ser det med en gang.", f: F.komposisjon("tomrom", "person") },
    { t: "**Utsnittet** bestemmer hva historien handler om. Begge bildene er fra samme strand. I A er måka på vei mot isen nede i hjørnet. I B er det bare en rolig dag.", f: FIG.skuttet() },
    { t: "Slik undersøker du et bilde:\n1. Mys. Hvilke tre store former ser du?\n2. Hvor er kontrasten sterkest?\n3. Hvilke linjer peker mot noe?\n4. Hva ville skjedd om du flyttet hovedmotivet til midten?", f: F.kunstverk("pikene_broen", { tittel: true, rute: "tredel" }) },
    { t: "**Prøv selv (15 minutter):** Klipp et vindu på 4 x 6 cm i et stykke papp. Hold det foran øyet, og finn fire utsnitt av samme sted: symmetri, diagonal, ramme og tomrom. Skisser hvert på et frimerkestort felt.\n\n**Slik vet du at det virker:** En annen skal kunne si hvilket grep du brukte, bare ved å se på skissen.", f: rad(["symmetri", "diagonal", "ramme", "tomrom"].map(k => [kompF(k), k]), 128) }
  ],
  N: [{ b: 150, f: (id, b) => kompF(id), navn: "Hvilket komposisjonsgrep er brukt?", vis: x => `Hvilket bilde bruker **${x}**?`, om: "Hvilken virkning har grepet i dette bildet?", hva: "Hvilket grep beskrives her?", l: `1 # symmetri # symmetri # likt på begge sider av midten, så bildet virker rolig # linjer ramme
1 # tredel # tredeling # hovedmotivet står en tredel inn i bildet
1 # diagonal # diagonal # en skrå hovedlinje gir fart
2 # ramme # innramming # noe mørkt nær oss holder blikket inne i bildet
2 # linjer # ledelinjer # linjene i bakken peker mot hovedmotivet
2 # tomrom # tomrom # mye luft får det lille motivet til å virke alene # tredel` }],
  V: { N: 2.2, Q: 4.6 }, X: [[1.4, 2, 4, tredelQ], [1, 4, 5, snittQ], [1, 2, 4, klippQ], [1.9, 2, 5, verkKompQ]],
  T: `1 # Tegn et landskap der hovedmotivet står en tredel inn, ikke midt på. # Hovedmotivet er nær en av hjelpelinjene|Horisonten ligger ikke midt i bildet|Det er mest luft på den siden motivet vender mot # Horisonten kan også ligge på en tredel. Velg hva som skal få plass: himmelen eller bakken. # # liggende
3 # Tegn det samme motivet to ganger på arket: én gang i ro og én gang i fart. # Det rolige bildet har mest vannrette linjer|Det raske har skrå linjer|Motivet er det samme # Del arket på midten. Retningen på linjene gjør mesteparten av jobben. # # liggende
5 # Lag en asymmetrisk komposisjon av bare tre firkanter og én sirkel. # Formene er ulikt store|Bildet kjennes i balanse|Ett sted trekker blikket først # En liten form langt ute mot kanten kan veie like mye som en stor nær midten. # # kvadrat`,
  Q: `1 # Hva betyr **komposisjon** i et bilde? # hvordan delene er ordnet til en helhet # hvilke farger som er kjøpt inn|hvor mye bildet er verdt|hvem som har malt det # Ordet betyr sammensetning og brukes også i musikk. # Hva gjør en komponist med toner?
1 # Hva er **symmetri**? # Begge sider av en akse er like. # Alt i bildet er skrått.|Fargene er like sterke.|Motivet står helt nede. # Du kan tenke deg at du bretter bildet på midten. # Tenk på en sommerfugl sett ovenfra.
1 # Hvilke linjer gir mest **fart** i et bilde? # skrå # vannrette|loddrette|stiplede # Noe som står på skrå, ser ut til å falle eller være på vei. # Hvordan heller kroppen når du løper fort?
1 # Hva kalles det tomme området rundt motivet? # tomrom # kontur|slagskygge|valør # Tomrommet er en del av komposisjonen og må planlegges. # Ordet sier nesten alt.
2 # Hva sier **tredelingsregelen**? # Legg det viktige nær en linje eller et kryss. # Bruk aldri mer enn tre farger i et bilde.|Del bildet i tre ulike motiver.|Tegn motivet tre ganger etter hverandre. # Bildet deles i tre like deler begge veier. Der linjene møtes, er det fire kryss. # Hvor mange kryss får du med to linjer hver vei?
2 # Fotografen lar en syklist sykle **inn** i det tomme rommet, ikke ut av bildet. Hvorfor? # Da ser vi hvor syklisten er på vei. # Da blir sykkelen større i bildet.|Da blir fargene på sykkelen varmere.|Da trenger ikke bildet en bakgrunn. # Rom i bevegelsesretningen gir plass til blikket. # Hva skjer om forhjulet nesten treffer bildekanten?
2 # Hva kan du gjøre for at et lite, viktig motiv skal bli lagt merke til? # gi det sterk kontrast til resten # gi det samme farge som bakgrunnen|legge mange like ting rundt|tegne det i et hjørne med svake streker # Øyet går dit forskjellen er størst: lys mot mørk, varm mot kald, rund mot kantet. # Hvor går blikket på en vegg med én rød prikk?
2 # Hva er **rytme** i et bilde? # former, linjer eller farger som gjentas # lyden av penselen mot lerretet|avstanden fra bildet til den som ser|rekkefølgen bildene henger i # Rytmen kan være jevn som et gjerde eller ujevn som trær i en skog. # Tenk på et stakittgjerde.
3 # Bildet er delt i tre. Hvor omtrent ligger **fjelltoppen**? # nær den nederste vannrette linja # nær den øverste vannrette linja|helt oppe ved kanten|nær krysset øverst til høyre # Fjellet er lite og ligger lavt. Derfor virker bølgen enda større. # Finn det lille, hvite fjellet mellom bølgene. # bolgerute
3 # Hvorfor er båten kuttet av bildekanten i dette maleriet av Mary Cassatt? # Det får oss til å føle at vi sitter i båten. # Lerretet var for lite til hele båten.|Båten var ikke ferdig malt da den ble solgt.|Det gjør at båten ser ut til å stå på land. # Et stramt utsnitt trekker den som ser, inn i situasjonen. Cassatt var glad i japanske tresnitt, som ofte er kuttet slik. # Hvor måtte du ha vært for å se det slik? # mekuttet
3 # Hvor bør horisonten ligge hvis bildet skal handle om en dramatisk **himmel**? # lavt i bildet # høyt i bildet|nøyaktig på midten|utenfor bildet øverst # Da får himmelen mest plass. # Hvilken del skal være størst?
3 # Et portrett er symmetrisk og tatt rett forfra. Hvilken virkning gir det ofte? # rolig og høytidelig # rotete og tilfeldig|raskt og urolig|fjernt og uklart # Derfor er mange passbilder, ikoner og offisielle portretter laget slik. # Tenk på et kongeportrett eller et pass.
3 # A og B er to utsnitt av den samme stranda. Hva forteller A som B ikke viser? # at måka er på vei mot isen # at det er åser bak vannet|at det finnes en båt på sjøen|at måka har svarte vingespisser # Isen kommer med i hjørnet. Utsnittet bestemmer hvilken historie vi får. # Se nederst til venstre i A. # skuttet
4 # En stor, lys flate til venstre skal **balanseres** av noe til høyre. Hva kan være nok? # en liten, mørk form nær kanten # en like stor flate i samme farge|en tynn, lys linje i midten|ingenting, for lyse flater veier ikke # Mørke, sterke og kantete former veier ofte mer for øyet. Avstanden fra midten teller også, som på en vippe. # Tenk på en vippehuske med en stor og en liten.
4 # Alle på bildet ser mot venstre utenfor rammen. Hva gjør det med den som ser? # Vi lurer på hva som skjer utenfor. # Vi ser ikke lenger på ansiktene.|Bildet virker ferdig og avsluttet.|Bildet får sterkere farger. # Blikkretning er også en ledelinje. Det vi ikke får se, skaper spenning. # Hva gjør du når alle rundt deg ser samme vei?
4 # Hvorfor er lyktestolpen så viktig i dette bildet av Gustave Caillebotte? # Den deler bildet i to deler. # Den er det eneste som har farge.|Den skjuler at gata er tom.|Den er lyskilden i hele bildet. # Til venstre ser vi langt innover, til høyre er menneskene tett på. Stolpen skiller og holder sammen. # Hva er forskjellen på venstre og høyre side? # a:paris_regn
4 # Du legger hovedmotivet midt i et kryss i tredelingen, men bildet virker likevel rotete. Hva bør du prøve først? # ta bort det som konkurrerer # legge til flere detaljer i hvert kryss|gjøre alle formene like store|bruke samme kontrast overalt # Én ting bør vinne. Resten kan være roligere, mindre eller uskarpt. # Hva kan du fjerne uten å miste historien?
5 # Hvorfor er det **galt** å si at gode bilder må følge tredelingsregelen? # Den er et hjelpemiddel, og mange sterke bilder bryter den. # Den gjelder bare for bilder som er tatt med mobil.|Den ble forbudt i kunstskolene for lenge siden.|Den virker bare når bildet er symmetrisk. # Symmetriske bilder har motivet midt på. Velg det som passer til det du vil si. # Hvor står motivet i et symmetrisk bilde?
5 # I plakaten til Toulouse-Lautrec er føttene kuttet bort, og kjolen er én stor flate. Hva er en god grunn på en plakat? # Den skal kunne leses raskt og på avstand. # Den skal vise hvordan skøyter er laget.|Den skal ha så mange detaljer som mulig.|Den skal se ut som et fotografi. # Store flater og få former fanger blikket på gata. # Hvor lenge ser folk på en plakat? # revue
5 # Du skal vise at en person er ensom i en full skolegård. Hvilket grep passer best? # avstand mellom personen og gruppa # personen midt i klynga, like stor som alle|personen i samme farge som de andre|et utsnitt der bare gruppa er med # Tomrom og ulikhet skiller personen ut. Fargekontrast kan forsterke det. # Hva kan rommet mellom folk fortelle?
5 # To elever er uenige om et bilde er i balanse. Hva er den beste måten å undersøke det på? # snu bildet opp ned og se hvor det tynger # måle hvor mange farger det har|spørre hvem som brukte lengst tid|veie arket på en vekt # Når motivet blir vanskelig å kjenne igjen, ser vi formene og tyngden bedre. Et speil virker også. # Hvordan kan du slippe å bli distrahert av motivet?`,
  P: `1 # Komposisjon er å velge hvor ting skal stå. # Komposisjon er noe som bare finnes i musikk.
1 # Skrå linjer kan gi fart. # Skrå linjer gir alltid ro.
2 # Tomrom kan være et virkemiddel. # Tomrom betyr at bildet ikke er ferdig.
2 # Øyet trekkes mot kontrast. # Øyet trekkes mot det som ligner mest på bakgrunnen.
3 # Utsnittet kan endre historien. # Utsnittet endrer bare størrelsen på bildet.
3 # Et asymmetrisk bilde kan være i balanse. # Bare symmetriske bilder er i balanse.
4 # Blikket til en person i bildet kan lede oss. # Bare tegnede linjer kan lede blikket.
4 # En liten mørk form kan veie opp en stor lys. # Den største formen veier alltid mest for øyet.
5 # Tredeling og gyllent snitt er hjelpemidler. # Et bilde uten gyllent snitt er mislykket.
5 # Samme grep kan virke ulikt på ulike mennesker. # Et grep har samme virkning på alle.`,
  B: `1 # komposisjon # hvordan delene er ordnet til en helhet
1 # symmetri # likt på begge sider av en akse
1 # diagonal # skrå hovedlinje
2 # tredeling # rutenett med to linjer hver vei
2 # ledelinje # linje som fører blikket mot noe
2 # rytme # noe som gjentas
3 # asymmetri # ulikt på hver side
3 # utsnitt # den delen av motivet vi får se
3 # balanse # delene veier opp for hverandre
4 # blikkfang # det øyet går til først
4 # forgrunn # det som er nærmest den som ser
5 # gyllent snitt # deling på ca. 1 : 1,618
5 # visuell tyngde # hvor sterkt en form trekker på øyet`,
  K: `2 # Du skal komponere et bilde. Hva er en god rekkefølge? # bestem hva bildet skal si|lag små skisser|velg den beste|tegn den stort|mal ferdig # # Små skisser er raske å forkaste.
4 # Hvordan undersøker du komposisjonen i et maleri? # se på hele bildet|finn former, linjer og kontraster|forklar hvordan de virker sammen|vurder om de passer til motivet # # Se før du tolker.`,
  Y: `1 # [Vannrette|Skrå] linjer gir ro, og [skrå|vannrette] linjer gir fart. #
2 # I tredeling har rutenettet [to|tre] linjer hver vei og [fire|ni] kryss. #
3 # En høy horisont gir mest plass til [bakken|himmelen]. En lav horisont gir mest plass til [himmelen|bakken]. #
4 # På en lys bakgrunn veier [mørke|lyse] former ofte mest for øyet, og de veier mer jo [lenger ut|nærmere midten] de står. #
5 # Et stramt [utsnitt|omriss] tar bort det uviktige, men kan også [skjule|farge] deler av historien. #`,
  S: [{ n: [1, 5], sp: "Gir det helst ro eller fart?", k: ["Ro", "Fart"], hint: "Tenk på retning, avstand og gjentakelse.", t: `0 # vannrett horisont
0 # symmetri
0 # mye tomrom
0 # jevn avstand mellom formene
0 # myke overganger i lyshet
1 # skrå linjer
1 # motiv som er på vei ut av bildet
1 # korte, brutte streker
1 # sterke kontraster tett i tett
1 # en form som er i ferd med å velte` }],
  rask: `Likt på begge sider # symmetri # rytme|kontrast|tomrom
Skrå hovedlinje # diagonal # horisont|akse|kontur
Linjer hver vei i tredeling # to # tre|fire|ni
Kryss i tredeling # fire # ni|to|seks
Noe som gjentas # rytme # balanse|tyngde|dybde
Det øyet ser først # blikkfang # horisont|bakgrunn|tomrom
Luft rundt motivet # tomrom # ramme|rytme|valør
Gir ro # vannrette linjer # skrå linjer|sikksakk|hard kontrast
Gir fart # skrå linjer # vannrette linjer|symmetri|tomrom
Peker mot motivet # ledelinje # kontur|slagskygge|horisont`
});

/* ============================== 13. FOTO ============================== */
const BLEND = ["f/2", "f/2,8", "f/4", "f/5,6", "f/8", "f/11", "f/16"], LUKK = ["1/1000", "1/500", "1/250", "1/125", "1/60", "1/30", "1/15"], ISOV = [100, 200, 400, 800, 1600];
const kameraQ = (r, n) => {
  const v = r.av(n < 3 ? [0, 1, 2] : n < 5 ? [1, 2, 3, 4] : [3, 4, 5]);
  const L = [["Still kameraet så bildet blir **passe lyst**. ISO skal stå på 100.", { bl: r.av(["0", "2"]), ti: "7", iso: "1" }, { lys: [0, 0], iso: [1, 1] }, { bl: "4", ti: "3", iso: "1" }, "f/8, 1/250 og ISO 100 passer til lyset her. Det gjør også f/4 med 1/1000 og f/16 med 1/60. Stor åpning må ha kort tid."],
    ["Den som løper, skal bli **skarp**, og bildet skal være passe lyst.", { bl: "6", ti: "7", iso: "1" }, { tid: [1, 3], lys: [0, 0] }, { bl: "2", ti: "1", iso: "1" }, "1/1000 sekund fryser bevegelsen. Da kommer det lite lys inn, så blenderen må åpnes, for eksempel til f/4."],
    ["Bakgrunnen skal bli **litt uskarp**, mens bildet er passe lyst.", { bl: "6", ti: "5", iso: "3" }, { blender: [0, 2], lys: [0, 0] }, { bl: "2", ti: "1", iso: "1" }, "Lavt f-tall gir stor åpning og liten dybdeskarphet. Med f/4 må tiden være kort, 1/1000, for at det ikke skal komme for mye lys. Med f/2 blir dette bildet for lyst uansett."],
    ["Vis litt **bevegelse**: Den som løper, skal bli litt utydelig, mens bildet er passe lyst.", { bl: "0", ti: "1", iso: "1" }, { tid: [5, 7], lys: [0, 0] }, { bl: "6", ti: "5", iso: "1" }, "1/60 sekund er for lenge til å fryse en som løper. Den lange tiden slipper inn mer lys, og f/16 veier opp. Bruk stativ, så står resten stille."],
    ["Bruk **f/16**, så alt fra blomstene til trærne blir skarpt, og gjør bildet passe lyst med **ISO 100**.", { bl: "0", ti: "1", iso: "3" }, { blender: [6, 6], iso: [1, 1], lys: [0, 0] }, { bl: "6", ti: "5", iso: "1" }, "f/16 slipper inn lite lys. Når ISO er låst til 100, må tiden bli lengre: 1/60. Prisen er at den som løper, blir litt utydelig."],
    ["Bruk **f/16**, og la likevel den som løper, bli **skarp**. Bildet skal være passe lyst.", { bl: "6", ti: "5", iso: "1" }, { blender: [6, 6], tid: [1, 3], lys: [0, 0] }, { bl: "6", ti: "3", iso: "3" }, "Både liten åpning og kort tid tar bort lys. Da er det bare ISO igjen: 1/250 med ISO 400 går. Prisen er mer støy."]][v];
  return { type: "sim", sp: L[0], sim: "kamera", start: L[1], maal: L[2], riktige: L[3], losning: L[4], hint: ["Se på viseren nederst: Den skal stå på midten.", "Hvilken knapp bestemmer hvor lenge lyset slipper inn?", "Hvilken knapp bestemmer hvor stor åpningen er?", "Lengre tid gir mer lys. Hva kan du gjøre med åpningen?", "Liten åpning gir lite lys. Hva kan du gjøre med tiden?", "Blenderen er låst, og tiden må være kort. Hva er igjen å skru på?"][v] };
};
const byttQ = (r, n) => { const d = r.av([1, 2, 3]), b = r.hel(0, 6 - d), t = r.hel(d, 6), opp = r.sjanse(.5), [b1, b2, t1, t2] = opp ? [b + d, b, t, t - d] : [b, b + d, t - d, t]; return { type: "valg", sp: `Bildet er passe lyst med **${BLEND[b1]}** og **${LUKK[t1]} s**. Du skifter blender til **${BLEND[b2]}** og lar ISO stå. Hvilken lukkertid gir like mye lys?`, svar: LUKK[t2] + " s", feil: r.trekk(LUKK.filter(x => x !== LUKK[t2]), 3).map(x => x + " s"), losning: `Fra ${BLEND[b1]} til ${BLEND[b2]} er det ${d} trinn med ${opp ? "mer" : "mindre"} lys. Da må tiden bli ${d} trinn ${opp ? "kortere" : "lengre"}: **${LUKK[t2]} s**.\n\nTrinnene er ${BLEND.join(" – ")}.`, hint: "Tell trinnene i rekka 2 – 2,8 – 4 – 5,6 – 8 – 11 – 16. Hvert trinn halverer lyset." }; };
const isoQ = (r, n) => { const i = r.hel(0, 2), d = r.hel(1, Math.min(n < 3 ? 1 : 3, 4 - i)), opp = r.sjanse(.6), [a, b] = opp ? [ISOV[i], ISOV[i + d]] : [ISOV[i + d], ISOV[i]]; return opp ? { type: "tall", sp: `Du skrur ISO fra **${a}** til **${b}**. Hvor mange ganger så lysfølsomt blir kameraet?`, svar: 2 ** d, enhet: "ganger", losning: `${b} : ${a} = **${2 ** d}**. Hver dobling av ISO er ett trinn. Mer følsomhet gir også mer støy.`, hint: "Del det nye tallet på det gamle." } : { type: "valg", sp: `Du skrur ISO fra **${a}** til **${b}**. Hva må du gjøre for at bildet skal bli like lyst?`, svar: `slippe inn ${2 ** d} ganger så mye lys`, feil: [`slippe inn ${2 ** d === 2 ? "fire ganger" : "dobbelt"} så mye lys`, "slippe inn mindre lys", "ingenting, for ISO påvirker bare fargene"], losning: `${a} : ${b} = ${2 ** d}. Kameraet er blitt mindre følsomt, så det trenger **${2 ** d} ganger** så mye lys, for eksempel med lengre lukkertid.`, hint: "Lavere ISO betyr mindre følsomt." }; };
const tidQ = (r, n) => { const [a, b] = r.av([[1000, 500], [500, 250], [1000, 250], [500, 125], [60, 30], [60, 15], [1000, 125], [250, 125], [120, 15]]), k = a / b; return { type: "tall", sp: `Hvor mange ganger så lenge er lukkeren åpen ved **1/${b} s** som ved **1/${a} s**?`, svar: k, enhet: "ganger", losning: `${a} : ${b} = **${k}**. Jo større tall under brøkstreken, jo kortere tid. ${k} ganger så lang tid gir ${k} ganger så mye lys.`, hint: "Hvilken av brøkene er størst?" }; };
// Alle er like lyse i modellen (F.foto tåler verdier mellom og utenfor knappene), så lysheten røper ikke svaret
const fotoFeil = [[{ blender: 0, tid: -1, iso: 1 }, "stor åpning, f/2", "Bakgrunnen er uskarp. Det kommer av stor åpning, altså lavt f-tall."], [{ blender: 5, tid: 3, iso: 2 }, "liten åpning, f/16", "Alt er skarpt fra blomstene til trærne. Det kommer av liten åpning."], [{ blender: 8, tid: 7, iso: 1 }, "lang lukkertid, 1/15 s", "Den som løper, er dratt utover, mens den som står, er skarp. Da var lukkeren åpen lenge."], [{ blender: 6, tid: 1, iso: 5 }, "høy ISO, 1600", "Du ser korn og prikker i de jevne flatene. Det er støy fra høy ISO."]];
const fotoQ = (r, n) => { const x = r.av(fotoFeil), a = i => ({ f: F.foto(i[0]) }); return n < 4 && r.sjanse(.5) ? { type: "valg", sp: `Hvilket bilde er tatt med **${x[1]}**?`, svar: a(x), feil: fotoFeil.filter(y => y !== x && !(x === fotoFeil[1] && y === fotoFeil[2]) && !(x === fotoFeil[2] && y === fotoFeil[1])).map(a), losning: x[2], hint: "Se på bakgrunnen, på den som løper, og på de jevne flatene." } : { type: "valg", sp: "Hvilken innstilling ser du **tydeligst** virkningen av?", fig: F.foto(x[0]), svar: x[1], feil: fotoFeil.filter(y => y !== x && !(x === fotoFeil[2] && y === fotoFeil[1])).map(y => y[1]), losning: x[2], hint: "Er bakgrunnen uskarp? Er bevegelsen dratt ut? Ser du korn?" }; };
const vinkelQ = (r, n) => { const [t, m, h] = r.av([["**stor og mektig**", [.1, .7], .3], ["**liten**, sett ovenfra", [2.2, 4], 3.4], ["**på høyde med oss**", [.8, 2], 1.4]]); return { type: "sim", sp: `Flytt kameraet så personen virker ${t}.`, sim: "kameravinkel", start: { hoy: r.av([1.4, .3, 3.4].filter(x => x !== h)) }, maal: { hoyde: m }, riktige: { hoy: h }, losning: "Froskeperspektiv (nedenfra) kan gjøre personen mektig. Fugleperspektiv (ovenfra) kan gjøre personen liten eller gi oversikt. Normalperspektiv er i øyehøyde.", hint: "Hvordan ser en voksen ut for den som ligger på gulvet?" }; };
Object.assign(FIG, { fotoB: () => F.foto({ blender: 0, tid: -1, iso: 1 }), kamnaa: () => F.kameravinkel("frosk"), fugl: () => F.kameravinkel("fugl") });
lag({
  id: "kh8-foto", kap: "Se og tegne", navn: "Foto: lys og eksponering", ikon: "◉", om: "Styr lys, skarphet og bevegelse med tre innstillinger.",
  forklar: () => [
    { t: "Fotografi betyr «å skrive med lys». Anna Atkins trengte ikke engang et kamera: Hun la tang rett på lysfølsomt papir og satte det i sola. Der planten lå, ble papiret hvitt.", f: F.kunstverk("atkins_alge", { tittel: true }) },
    { t: "Kameraet har tre måter å styre lyset på. Sammen heter de **eksponeringen**:\n1. **Blender:** hvor stor åpningen er.\n2. **Lukkertid:** hvor lenge lyset slipper inn.\n3. **ISO:** hvor følsomt kameraet er.\n\nPrøv, og se på viseren nederst.", f: F.sim("kamera") },
    { t: "**Blender:** Lavt f-tall (f/2) er stor åpning. Da blir bakgrunnen uskarp og motivet trer fram. Høyt f-tall (f/16) er liten åpning. Da er nesten alt skarpt. Samtidig ser du at f/2 slipper inn mer lys. Hvor mye som er skarpt innover i bildet, heter **dybdeskarphet**.", f: rad([[F.foto({ blender: 0, tid: 1 }), "f/2"], [F.foto({ blender: 6, tid: 5 }), "f/16"]], 150) },
    { t: "**Lukkertid:** 1/1000 sekund fryser bevegelsen. 1/15 sekund drar den ut. Er tiden lengre enn omtrent 1/60, kan din egen skjelving gjøre alt uskarpt. Støtt kameraet eller bruk stativ.", f: rad([[F.foto({ blender: 2, tid: 1 }), "1/1000 s"], [F.foto({ blender: 8, tid: 7 }), "1/15 s"]], 150) },
    { t: "Alt er en **byttehandel**. Hvert trinn dobler eller halverer lyset:\nf/2 – 2,8 – 4 – 5,6 – 8 – 11 – 16\nISO 100 – 200 – 400 – 800 – 1600\n\nÅpner du blenderen ett trinn, må tiden bli halvparten så lang. Høy ISO gir korn i bildet, som kalles **støy**.", f: F.tabell([["Vil du ha", "Velg", "Ulempe"], ["uskarp bakgrunn", "lavt f-tall", "lett å bomme på fokus"], ["frosset bevegelse", "kort tid", "mindre lys"], ["bilder i mørket", "høy ISO", "støy"]]) },
    { t: "I 1870-årene satte Eadweard Muybridge mange kameraer på rekke og fotograferte en hest i fart. Korte lukkertider viste det øyet er for tregt til å se.", f: F.kunstverk("muybridge", { tittel: true }) },
    { t: "**Hvor** du står, forteller også noe. Nedenfra virker folk mektige, ovenfra mindre. Husk regelen: Spør **før** du tar bildet, og spør igjen **før** du deler det.", f: rad([[F.kameravinkel("frosk"), "froskeperspektiv"], [F.kameravinkel("fugl"), "fugleperspektiv"]], 150) },
    { t: "**Prøv selv (20 minutter):** Sett en ting ved et vindu. Ta fire bilder: lys forfra, fra siden, bakfra og ovenfra. Trykk på motivet på skjermen, og dra lysstyrken opp og ned.\n\n**Slik vet du at det virker:** Legg bildene ved siden av hverandre. På bildet med sidelys skal du se formen og overflaten tydeligst.", f: rad([["foran", "forfra"], ["venstre", "fra siden"], ["bak", "bakfra"], ["over", "ovenfra"]].map(([l, t]) => [F.kroppsform("kule", { lys: l }), t]), 120) }
  ],
  N: [{ n: [2, 5], b: 150, f: (id, b) => F.kameravinkel(id), navn: "Hvilket perspektiv er bildet tatt fra?", vis: x => `Hvilket bilde er tatt i **${x}**?`, om: "Hvilken beskrivelse passer til denne kameravinkelen?", l: `1 # frosk # froskeperspektiv # kameraet er lavt og ser opp, så personen kan virke mektig
1 # normal # normalperspektiv # kameraet er i øyehøyde, så vi møter personen som likemann
1 # fugl # fugleperspektiv # kameraet er høyt og ser ned, så personen kan virke liten` }],
  V: { Q: 4.4, N: .9 }, X: [[2, 1, 5, kameraQ], [1.5, 3, 5, byttQ], [1, 2, 5, isoQ], [1, 1, 4, tidQ], [1.7, 1, 5, fotoQ], [.8, 1, 2, vinkelQ]],
  T: `3 # Tegn bildemanus til tre fotografier av samme person: ett oversiktsbilde, ett fra livet og opp, og ett av hendene. # De tre rutene har ulikt utsnitt|Du ser hvor lyset kommer fra|Hvert bilde forteller noe nytt # Enkle strekfigurer holder. Merk lysretningen med en pil. # # liggende`,
  Q: `1 # Hva betyr ordet **fotografi**? # å skrive med lys # å male med farger|å kopiere et bilde|å se på avstand # Ordet er satt sammen av de greske ordene for lys og for å skrive. # Hva trenger kameraet for å virke?
1 # Hva er **lukkertid**? # hvor lenge lyset slipper inn # hvor mange bilder du kan ta|hvor lenge batteriet varer|hvor stor åpningen er # Den måles i sekunder, ofte brøkdeler som 1/250. # Ordet handler om noe som åpnes og lukkes.
1 # Lyset kommer bakfra, rett mot kameraet. Hvordan blir en person i bildet lett? # mørk som en silhuett # sterkt opplyst i ansiktet|helt uten kontur|dobbelt så stor # Ansiktet er i skygge. Snu dere, eller dra opp lysstyrken på ansiktet. # Hvilken side av personen får lys?
1 # Du vil fotografere en medelev og legge ut bildet. Hva gjør du? # spør før du tar det, og før du deler # deler det hvis bildet er fint|sletter det hvis noen klager|spør bare dersom ansiktet er stort # En person som er hovedmotivet, må si ja før bildet vises offentlig. For barn bestemmer også de foresatte. # Når er det for sent å spørre?
2 # Hva betyr et **lavt** f-tall, som f/2? # stor åpning # liten åpning|kort lukkertid|lite støy # Tallet er omvendt av det man skulle tro: Lavt tall gir stor åpning og mye lys. # f/2 og f/16 er brøker. Hvilken er størst?
2 # Hva er **dybdeskarphet**? # hvor stor del av dybden i bildet som er skarp # hvor langt unna motivet kameraet står|hvor mange piksler bildet har|hvor mørke skyggene er # Liten dybdeskarphet: Bare motivet er skarpt. Stor: Nesten alt er skarpt. # Tenk på forgrunn, motiv og bakgrunn.
2 # Hva blir ulempen med svært **høy ISO**? # støy, altså korn i bildet # at fargene blir svart-hvite|at bevegelser alltid blir uskarpe|at blenderen låser seg # Kameraet forsterker signalet, og da blir forstyrrelsene også sterkere. # Se på et mobilbilde tatt i mørket.
2 # Skarpt middagslys gir harde skygger i ansiktet. Hva er en enkel løsning? # flytte personen inn i skyggen # ta bildet rett mot sola|gå lenger unna og zoome|skru ISO helt opp # I skyggen kommer lyset fra hele himmelen og blir mykere. # Hvor er lyset jevnt på en solskinnsdag?
3 # Hvorfor er bakgrunnen uskarp på dette bildet? # Blenderåpningen er stor. # Lukkertiden er lang.|Kameraet beveget seg.|ISO er for høy. # Hadde kameraet beveget seg, ville alt vært uskarpt. Her er begge personene skarpe. # Er det bevegelse eller avstand som gjør forskjellen? # fotoB
3 # Fossen skal se ut som mykt silkepapir. Hva trenger du? # lang lukkertid og stativ # kort lukkertid og høy ISO|stor åpning og blits|froskeperspektiv og kort tid # Vannet flytter seg mens lukkeren er åpen. Fjellet må stå stille, derfor stativ. # Skal vannet fryses eller dras ut?
3 # Julia Margaret Cameron lot bilder være litt uskarpe. Hva ser du at hun har brukt som virkemiddel her? # et nært utsnitt og lys fra siden # et bredt landskap og mye himmel|fugleperspektiv og små figurer|mange farger og hard blits # Den ene siden av ansiktet ligger i mørke. Da kommer formen fram. # Hvor kommer lyset fra? # a:cameron
3 # Kameraet velger selv og gjør **snøen** grå. Hva må du gjøre? # øke eksponeringen litt # senke eksponeringen litt|fotografere i svart-hvitt|bruke lengre brennvidde # Automatikken prøver å få det meste middels lyst. Med mye hvitt må du slippe inn mer lys. # Er snøen blitt for mørk eller for lys?
4 # Lewis Hine fotograferte barn i fabrikker i 1908. Hvordan bruker han **linjene** i bildet? # Maskinen strekker seg langt bakover og gjør jenta liten. # De skjuler jenta, så vi bare ser gulvet.|De peker ut av bildet, så vi ser bort fra jenta.|De danner en sirkel, så bildet virker trygt. # Bildene ble brukt i kampen for lover mot barnearbeid. Virkemidler kan gjøre fakta sterkere. # Sammenlign jenta med maskinen. # a:hine
4 # Portrettet er riktig eksponert, men ansiktet er uskarpt og **øret** er skarpt. Du brukte f/2. Hva er lurest? # sette fokus på øyet eller velge f/4 # øke ISO og beholde fokus på øret|gå over til enda større åpning|ta bildet med lengre lukkertid # Ved f/2 er det skarpe området svært smalt. # Hvor mye av dybden er skarp ved f/2?
4 # Hva er forskjellen på **bevegelsesuskarphet** og feil fokus? # Ved bevegelse er det dratt ut i én retning. # Ved bevegelse blir bildet alltid mørkere.|Feil fokus kommer bare av høy ISO.|Det er to ord for nøyaktig samme feil. # Feil fokus er mykt i alle retninger, og noe annet i bildet er ofte skarpt. # Se etter spor eller striper.
4 # Hvorfor legger man ofte **mykt** lys på et ansikt i et portrett? # Overgangene blir jevne. # Det gir kortere lukkertid.|Bakgrunnen blir skarpere.|Skyggene blir svarte. # En stor lyskilde, som et vindu mot nord, gir mykt lys. En liten, naken pære gir hardt lys. # Tenk på skygger på en overskyet dag.
5 # Du skal ta bilde av håndball i en mørk hall. Hvilken byttehandel er klokest? # høy ISO og kort tid, og godta litt støy # lav ISO og lang tid, og godta mørke skygger|høyt f-tall og kort tid, og godta mye støy|lav ISO og høyt f-tall, og godta uskarpe spillere # Litt korn ødelegger mindre enn spillere som er visket ut. # Hva er verst: korn eller et uskarpt hovedmotiv?
5 # Et avisbilde viser en demonstrasjon **tett på**, så gata ser full ut. Et bilde ovenfra viser at det er få folk. Hva kan vi si? # Begge kan være ekte, men utsnittet påvirker. # Ett av bildene må være manipulert.|Bildet ovenfra er alltid mest pålitelig.|Fotografier kan aldri brukes som kilde. # Spør hvem som tok bildet, hvor de sto, og hva som er utenfor rammen. # Kan to sanne bilder gi ulikt inntrykk?
5 # Alfred Stieglitz ble fanget av **formene** da han tok dette bildet. Hvilken form deler bildet i to? # landgangen på skrå # en rund sol i midten|et tre til venstre|en loddrett husvegg # Landgangen skiller dem oppe fra dem nede. Form og innhold virker sammen. # Se etter den lyse, skrå broa. # a:stieglitz
5 # To bilder får like mye lys: f/4 på 1/250 s og f/8 på 1/60 s. Hva er likevel forskjellig? # dybdeskarpheten og hvordan bevegelse vises # lysheten i hele bildet|fargen på lyset og størrelsen på motivet|mengden støy, fordi ISO må endres # f/8 gir mer skarphet innover, men 1/60 fryser bevegelse dårligere. # Hva gjør blenderen og lukkeren i tillegg til å styre lys?`,
  P: `1 # Uten lys blir det ikke noe bilde. # Blits er alltid bedre enn dagslys.
1 # Kort lukkertid fryser bevegelse. # Kort lukkertid gjør bevegelse uskarp.
2 # Lavt f-tall gir stor åpning. # Lavt f-tall gir liten åpning.
2 # Du må spørre før du deler bilde av andre. # Det er nok å spørre etter at bildet er delt.
3 # Hvert blendertrinn halverer eller dobler lyset. # Hvert blendertrinn gir ti prosent mer lys.
3 # Overskyet vær gir mykt lys. # Gode bilder krever sterk sol.
4 # Utsnitt og vinkel er valg fotografen tar. # Et fotografi viser alltid hele sannheten.
4 # Høy ISO kan gi støy. # Høy ISO gir renere bilder i mørket.
5 # Ulike innstillinger kan gi like lyse bilder. # Det finnes bare én riktig innstilling til hvert motiv.
5 # En som har sagt ja til et bilde, kan ombestemme seg. # Et ja til et bilde gjelder for alltid.`,
  B: `1 # blender # åpningen i objektivet
1 # lukkertid # hvor lenge lyset slipper inn
1 # motlys # lyset kommer bakfra, mot kameraet
2 # ISO # hvor lysfølsomt kameraet er
2 # eksponering # hvor mye lys bildet får til sammen
2 # støy # korn og prikker i bildet
3 # dybdeskarphet # hvor mye som er skarpt innover i bildet
3 # overeksponert # for lyst, så detaljer forsvinner i hvitt
3 # undereksponert # for mørkt, så detaljer forsvinner i svart
4 # bevegelsesuskarphet # noe flyttet seg mens lukkeren var åpen
4 # silhuett # mørk form mot lys bakgrunn
5 # cyanotypi # blått fotografi laget med sollys på papir
5 # blendertrinn # steg som dobler eller halverer lyset`,
  K: `1 # Du skal ta et portrett. Hva er en god rekkefølge? # spør om lov|finn et sted med godt lys|velg utsnitt|sett fokus på øyet|ta bildet # # Hva må du gjøre før du løfter kameraet?
3 # Sett blenderne fra størst til minst åpning. # f/2|f/4|f/8|f/16 # # Lavt tall er stor åpning.
4 # Sett lukkertidene fra kortest til lengst. # 1/1000 s|1/250 s|1/60 s|1/15 s # # Stort tall under brøkstreken betyr kort tid.`,
  Y: `1 # Kort lukkertid [fryser|drar ut] bevegelsen. Lang lukkertid [drar ut|fryser] den. #
2 # f/2 er en [stor|liten] åpning og gir [uskarp|skarp] bakgrunn. #
3 # Fra f/4 til f/5,6 blir lyset [halvert|doblet]. Fra ISO 200 til 400 blir følsomheten [doblet|halvert]. #
4 # Et [overeksponert|undereksponert] bilde er for lyst, og et [undereksponert|overeksponert] er for mørkt. #
5 # Når du går fra f/2,8 til f/4, må lukkertiden bli [dobbelt|halvparten] så lang for at bildet skal bli like lyst. Den nye åpningen er [mindre|større]. #`,
  S: [{ n: [2, 5], sp: "Gir endringen mer eller mindre lys i bildet?", k: ["Lysere", "Mørkere"], hint: "Tenk på stor åpning, lang tid og høy følsomhet.", t: `0 # fra f/8 til f/4
0 # fra 1/250 s til 1/60 s
0 # fra ISO 100 til 400
0 # fra f/16 til f/11
0 # fra 1/60 s til 1/30 s
1 # fra f/2 til f/8
1 # fra 1/60 s til 1/500 s
1 # fra ISO 1600 til 200
1 # fra f/4 til f/5,6
1 # fra 1/125 s til 1/1000 s` }, { n: [1, 2], sp: "Mykt eller hardt lys?", k: ["Mykt", "Hardt"], hint: "Se for deg skyggene. Har de skarp kant?", t: `0 # overskyet himmel
0 # i skyggen av et hus
0 # lys gjennom en tynn, hvit gardin
0 # lys kastet tilbake fra en hvit vegg
1 # sol fra klar himmel
1 # naken lyspære tett på
1 # lommelykt rett mot ansiktet
1 # blits rett forfra` }],
  rask: `Stor åpning # f/2 # f/8|f/11|f/16
Fryser bevegelse # 1/1000 s # 1/15 s|1/8 s|1/30 s
Gir mest støy # ISO 1600 # ISO 100|ISO 200|ISO 400
Ett trinn etter f/4 # f/5,6 # f/6|f/8|f/4,5
Ett trinn etter f/8 # f/11 # f/9|f/16|f/12
Dobbelt så følsomt som ISO 400 # ISO 800 # ISO 500|ISO 1600|ISO 200
Sett nedenfra # froskeperspektiv # fugleperspektiv|normalperspektiv|sentralperspektiv
Sett ovenfra # fugleperspektiv # froskeperspektiv|normalperspektiv|vinkelperspektiv
For lyst bilde # overeksponert # undereksponert|komprimert|beskåret
Mørk form mot lys # silhuett # refleks|støy|mosaikk`
});

/* ============================== 14. GRAFIKK ============================== */
const SPB = "RFGJLP47";
const bokst = (t, m) => F.svg(110, 100, `<rect x="4" y="4" width="102" height="92" rx="8" fill="#f6ecd8" stroke="#8a5f33" stroke-width="2"/><text x="55" y="76" text-anchor="middle" font-size="74" font-weight="800" font-family="Inter,Arial,sans-serif" fill="#2a2733" transform="${{ rett: "", speil: "translate(110 0) scale(-1 1)", opp: "translate(0 100) scale(1 -1)", snu: "rotate(180 55 50)" }[m]}">${t}</text>`, { alt: "En bokstav på en plate", maks: 130 });
const speilQ = (r, n) => { const t = r.av([...SPB]), m = r.av(n < 3 ? ["lino"] : ["lino", "silke"]), sv = m === "lino" ? "speil" : "rett"; return { type: "valg", sp: m === "lino" ? `**${t}** skal stå riktig vei på trykket. Hvordan må ${t}-en se ut på **linoleumsplata**?` : `**${t}** skal stå riktig vei på trykket. Hvordan må ${t}-en se ut på **silkerammen**, sett fra siden du trykker fra?`, svar: { f: bokst(t, sv) }, feil: ["rett", "speil", "opp", "snu"].filter(x => x !== sv).map(x => ({ f: bokst(t, x) })), losning: m === "lino" ? "Papiret ligger med forsiden mot plata og snus når du løfter det av. Derfor blir venstre til høyre, og bokstaven må skjæres **speilvendt**." : "Fargen presses rett gjennom duken og ned på papiret. Ingenting snus, så sjablongen skal være **rettvendt**.", hint: m === "lino" ? "Tenk på et stempel. Hvordan står bokstavene på det?" : "Snus papiret i silketrykk?" }; };
const ordQ = (r, n) => { const o = r.av(["LEK", "FRED", "JUL", "BY", "SKOG", "FJELL", "HAV", "NORD", "FEST", "KRAFT", "PLAKAT", "LYS", "REGN", "DRØM"]), v = r.sjanse(.5), s = v ? o[o.length - 1] : o[0]; return { type: "valg", sp: `Ordet **${o}** skal trykkes med linosnitt. Hvilken bokstav står lengst til **${v ? "venstre" : "høyre"}** på plata?`, svar: s, feil: r.trekk([...new Set([...o, ..."MTIA"])].filter(x => x !== s), 3), losning: `Plata er speilvendt. Leser du den fra venstre, står det **${[...o].reverse().join("")}**, og hver bokstav er speilvendt også. Hold den foran et speil, så ser du trykket.`, hint: "Skriv ordet på et ark, og hold det mot et speil." }; };
const MONSTER = { 4: ["sshh", "shhh", "ssss", "hhsh", "shsh", "hsss", "shhs", "sshs"], 5: ["sssss", "shhhh", "sshhh", "hhssh", "shshh", "hssss", "hhhss", "shssh", "ssshs"] };
const plateQ = (r, n) => { const b = n < 4 ? 4 : 5, h = n < 4 ? 4 : 5, p = Array.from({ length: h }, () => r.av(MONSTER[b])); if (p.every(x => x === [...x].reverse().join(""))) p[0] = MONSTER[b][1]; const t = p.map(x => [...x].reverse().join("")); return { type: "monsterrute", sp: "Slik ser linoleumsplata ut. Svart står igjen, og hvitt er skåret bort. Lag **trykket**.", fig: F.monsterrute(p, { maks: 190 }), svar: t, start: t.map(x => ".".repeat(x.length)), losning: "Hver rad står i samme høyde, men venstre og høyre bytter plass. Det som står igjen, får farge. Det du har skåret bort, blir papirhvitt.", hint: "Ta én rad om gangen, og les den baklengs." }; };
const spQ = (r, n) => { const j = r.sjanse(.5); return { type: "sim", sp: `Velg en teknikk der motivet på trykket blir **${j ? "speilvendt" : "rettvendt"}**${j ? "" : " (samme vei som på rammen eller sjablongen)"}.`, sim: "trykkspeil", start: { motiv: r.av(["r", "pil", "fugl"]), maate: j ? r.av(["silke", "sjablong"]) : r.av(["lino", "mono"]), vri: 0 }, bare: ["maate", "motiv"], maal: { speilvendt: j ? [1, 1] : [0, 0] }, riktige: { motiv: "r", maate: j ? "lino" : "silke", vri: 0 }, losning: "Linotrykk og monotypi speilvender, fordi papiret snus når du løfter det av plata. Silketrykk og sjablong gjør det ikke, fordi fargen går rett gjennom.", hint: "Prøv teknikkene med bokstaven R. Da er det lett å se." }; };
const antallQ = (r, n) => { const f = r.hel(2, 5), k = r.av([12, 15, 18, 20, 24, 25, 30]), v = r.hel(0, 2); if (v === 0) return { type: "tall", sp: `Dere skal lage **${k} T-skjorter** med **${f} farger** i silketrykk, og hver farge må ha sin egen ramme. Hvor mange ganger skal det trykkes til sammen?`, svar: f * k, enhet: "ganger", losning: `Hver skjorte trykkes ${f} ganger, én gang per farge. ${k} · ${f} = **${f * k}**. Derfor er få farger billigere.`, hint: "Hvor mange ganger må hver skjorte under en ramme?" }; if (v === 1) { const s = r.av([5, 10, 15, 20]); return { type: "tall", sp: `Dere trykker **${k + s} ark**. Regn med at **${s} %** blir mislykket (svinn). Hvor mange ark er det? Rund av til nærmeste hele.`, svar: Math.round((k + s) * s / 100), enhet: "ark", tol: 0, losning: `${k + s} · ${tall(s / 100)} = ${tall(runde((k + s) * s / 100, 2))}, altså ca. **${Math.round((k + s) * s / 100)}**. Legg alltid fram noen ark ekstra.`, hint: "Gjør prosenten om til desimaltall først." }; } const a = r.hel(2, k - 2); return { type: "valg", sp: `Under et linosnitt står det **${a}/${k}**, og så en signatur. Hva betyr tallene?`, svar: `trykk nummer ${a} av ${k}`, feil: [`trykk nummer ${k} av ${a}`, `${a} farger og ${k} plater`, `laget dag ${a} i uke ${k}`], losning: `Første tall er nummeret på trykket, og det andre er **opplaget**: hvor mange som er trykt. Dette er trykk nummer ${a} av ${k}.`, hint: "Hvilket av tallene er størst?" }; };
const LAGF = [["gul", "oransje", "rødbrun", "svart"], ["lyseblå", "blå", "mørkeblå", "svart"], ["lysegrønn", "grønn", "mørkegrønn", "svart"], ["rosa", "rød", "mørkerød", "svart"]];
const reduksjonQ = (r, n) => { const l = r.av(LAGF); return { type: "rekke", sp: "Du bruker **én plate** og skjærer bort mer mellom hver farge (reduksjonstrykk). I hvilken rekkefølge trykker du?", svar: l, losning: `Lyst først: ${l.join(" → ")}. Hver ny farge legges oppå og skal dekke. Det du skjærer bort før neste farge, blir stående i den forrige.`, hint: "Kan en lys farge dekke en mørk?" }; };
const tresnitt = [["savio_reinokser", 1], ["marc_tiger", 1], ["savio_sarvvis", 1]], fargesnitt = ["bolgen", "rod_fuji", "regnbro", "regn_shono"], litografi = ["kollwitz_selv", "revue_blanche", "klee_line"];
const teknikkQ = (r, n) => { const [id, sv, om] = r.av([...tresnitt.map(x => [x[0], "tresnitt i svart-hvitt", "Du ser kutt fra kniven som hvite streker, og de svarte flatene er jevne. Det er trykt fra én plate."]), ...fargesnitt.map(x => [x, "tresnitt i flere farger", "Hver farge er en jevn flate og har sin egen treplate. Linjene er trykt fra en egen plate."]), ["atkins_alge", "blåkopi med sollys", "Papiret ble blått der sola traff, og hvitt der planten lå."], ["kollwitz_selv", "litografi", "Hun tegnet på stein med fettstift. Derfor ser strekene ut som en vanlig tegning."]]); return { type: "valg", sp: "Hvilken teknikk er brukt?", fig: F.kunstverk(id, { maks: 320, alt: "Et kunstverk på papir" }), svar: sv, feil: ["tresnitt i svart-hvitt", "tresnitt i flere farger", "blåkopi med sollys", "litografi"].filter(x => x !== sv), losning: [{ t: om, f: F.kunstverk(id, { tittel: true, maks: 300 }) }], hint: "Ser du kutt, jevne fargeflater, eller myke streker som fra en stift?" }; };
Object.assign(FIG, { savio: () => F.kunstverk("savio_sarvvis", { maks: 340, alt: "Et tresnitt av et dyr og et menneske" }), bolgedet: () => F.kunstverk("bolgen", { maks: 340, alt: "Et tresnitt av en stor bølge" }), kornstaur: () => F.kunstverk("kornstaur", { maks: 300, alt: "Et tresnitt i farger" }) });
lag({
  id: "kh8-grafikk", kap: "Trykk og kunst", navn: "Linosnitt og silketrykk", ikon: "▦", om: "Lag en trykkplate eller en sjablong, og trykk samme bilde mange ganger.",
  forklar: () => [
    { t: "John Savio skar dette i tre på 1920-tallet. Alt som er lyst, har han skåret **bort**. Det som sto igjen, fikk farge.\n\nSlik trykk heter **høytrykk**. Linosnitt virker på samme måte, men linoleum er mykere enn tre.", f: F.kunstverk("savio_sarvvis", { tittel: true }) },
    { t: "Trykket blir **speilvendt**, fordi papiret snus når du løfter det av plata. Prøv med R. Bytt så til silketrykk. Der går fargen rett gjennom duken, og bildet står samme vei.", f: F.sim("trykkspeil", { motiv: "r", maate: "lino" }) },
    { t: "Slik lager du et linosnitt. I det fjerde steget må du gni **hele** flaten, ellers mangler det farge på trykket.", f: F.teknikkark("linotrykk") },
    { t: "**Trygt arbeid:** Plata ligger mot en benkehake eller på sklimatte. **Begge hendene er bak eggen**, og du skjærer bort fra deg. Snu plata, ikke kroppen, når linja svinger. Varm linoleum er lettere å skjære, så legg den litt i sola eller på en lunken radiator.", f: F.verktoy("linokniv", { b: 200 }) },
    { t: "Tenk i **flater**, ikke i streker. Hvor er det svart, hvor er det hvitt, og hvor går sporene fra kniven? I denne tigeren blir dyret og skogen nesten til ett, fordi begge er skåret med de samme kantete kuttene.", f: F.kunstverk("marc_tiger", { tittel: true }) },
    { t: "Vil du ha flere farger, må du ha **én plate per farge**, eller skjære bort mer av den samme plata mellom hvert trykk. Merker i hjørnet av arket sørger for at fargene treffer. Det kalles **passmerker**.", f: F.kunstverk("regn_shono", { tittel: true }) },
    { t: "**Silketrykk:** En duk er spent på en ramme. Sjablongen tetter der det ikke skal være farge. Du drar fargen over med en **rakel**. Det passer til T-skjorter og plakater. Skyll rammen med en gang, ellers tetter fargen hullene.", f: F.verktoy("silkeramme", { b: 200 }) },
    { t: "**Prøv selv (60 minutter, på verkstedet):** Skjær et motiv på 10 x 10 cm med bare to toner. Tegn på papir, og overfør det **speilvendt**. Trykk minst fem like.\n\n**Slik vet du at det virker:** De svarte flatene er jevne, ikke prikkete. Bokstavene står riktig vei. Skriv nummer og opplag under, for eksempel 2/5.", f: rad([[F.monsterrute(["sssh", "shhh", "sshh", "shhh"], { maks: 110 }), "plata"], [F.monsterrute(["hsss", "hhhs", "hhss", "hhhs"], { maks: 110 }), "trykket"]], 130) }
  ],
  N: [{ b: 130, f: id => F.verktoy(id, { b: 130 }), navn: "Hva heter dette redskapet?", vis: x => `Hva ser ut som **${x}**?`, om: "Hva brukes dette til?", hva: "Hvilket redskap passer beskrivelsen til?", l: `1 # linokniv # en linokniv # skjærer bort det som skal bli hvitt på trykket
1 # valse # en valse # ruller ut trykkfargen i et tynt lag på plata
1 # presse # ei trykkpresse # presser papiret jevnt mot plata
2 # silkeramme # en silketrykkramme # har en duk som fargen presses gjennom
2 # penselflat # en flat pensel # legger maling i brede strøk, men gir striper på en trykkplate` }],
  V: { N: 1.3, Q: 4.6 }, X: [[1.5, 1, 4, speilQ], [1, 2, 4, ordQ], [1.5, 2, 5, plateQ], [.9, 1, 3, spQ], [1.3, 3, 5, antallQ], [1, 3, 5, reduksjonQ], [1.5, 2, 5, teknikkQ]],
  T: `3 # Tegn et utkast til et linosnitt: et blad, bare i svart og hvitt. # Tegningen har ingen grå toner|Nervene er hvite linjer i en svart flate|Motivet fyller det meste av arket # Fyll de svarte flatene helt. Da ser du om motivet henger sammen. # # kvadrat
4 # Skriv initialene dine slik de må skjæres på plata. # Bokstavene er speilvendte|Rekkefølgen er snudd|Strekene er tykke nok til å skjæres # Hold arket foran et speil. Der skal du kunne lese dem riktig. # # liggende`,
  Q: `1 # Hva skjer med det du skjærer **bort** på en linoleumsplate? # Det blir hvitt på trykket. # Det blir svart på trykket.|Det blir speilvendt to ganger.|Det får dobbelt så mye farge. # Valsen når bare det som står igjen. Papiret forblir rent der du har skåret. # Hvor treffer valsen?
1 # Hvor skal hendene være når du skjærer i linoleum? # begge bak eggen # én foran og én bak|én på hver side av eggen|begge foran eggen # Glipper kniven, går den framover. Da må det ikke være en hånd der. # Hvilken vei går kniven hvis den glipper?
1 # Hvorfor heter det **høytrykk**? # Det som står høyest på plata, trykkes. # Plata legges høyt over papiret.|Du må trykke med svært mye kraft.|Fargen ligger nede i sporene. # I dyptrykk er det omvendt: Der ligger fargen i risset. # Hvilken del av et stempel får farge?
1 # Hva er fordelen med å trykke et bilde i stedet for å male det? # Du kan lage mange like. # Du trenger ikke planlegge.|Bildet blir alltid større.|Fargene blir aldri borte. # Trykk gjorde at bilder kunne nå mange. Derfor passer det til plakater. # Hva kan du gjøre når plata er ferdig?
2 # Trykket ditt er **prikkete** og grått i de svarte feltene. Hva er mest sannsynlig? # for lite farge eller for lite trykk # for dype kutt i plata|for mye farge på valsen|for tykk linoleum # Rull i flere retninger, og gni hele baksiden av papiret. # Har fargen fått kontakt overalt?
2 # De tynne, hvite linjene er **gått tett** av farge. Hva gjør du neste gang? # bruker mindre farge og ruller tynt # bruker mer farge og trykker hardere|legger på to ark samtidig|skjærer grunnere linjer enn før # Lyden hjelper: Et passe lag gir en svak, klissete lyd når du ruller. # Hvor kommer den ekstra fargen fra?
2 # Hva heter redskapet som drar fargen over duken i **silketrykk**? # rakel # valse|passer|spatel # Rakelen har en gummikant. Dra den med jevnt trykk i én bevegelse. # Det begynner på R.
2 # Hvor mange like trykk kan du få av en **monotypi**? # ett # fem|tjue|så mange du vil # Mono betyr én. Bildet males på en glatt plate, og nesten all fargen følger med det første arket. # Hva betyr «mono»?
3 # Hva har Savio gjort for å få fram tauet mellom mannen og reinen? # latt en tynn, mørk linje stå igjen # malt tauet på med pensel etterpå|skåret tauet dypere enn resten|trykt tauet fra en egen rød plate # Han skar bort treet på begge sider av linja. Det krever stø hånd. # Er tauet lyst eller mørkt? # savio
3 # Hvorfor må en plakat i silketrykk med fire farger ha **fire rammer**? # Hver farge må ha sin egen sjablong. # Rammen må tørke i fire dager.|Hver ramme gir bare ett trykk.|Duken tåler bare én farge i året. # Derfor er mange trykte plakater laget med få, sterke farger. # Kan samme sjablong slippe gjennom to ulike motiver?
3 # Rødfargen havner litt ved siden av den svarte konturen på alle arkene. Hva manglet? # passmerker # mer farge|en tyngre presse|glattere papir # Merkene viser hvor arket skal ligge hver gang, så fargene treffer. # Hvordan kan arket ligge likt hver gang?
3 # Hvorfor bruker tresnitt og linosnitt ofte store, enkle flater? # Tynne, tette detaljer er vanskelige å skjære og trykke. # Kunstnerne hadde ikke lov til å bruke detaljer.|Papiret tåler ikke mer enn tre former.|Store flater trenger ikke farge. # Teknikken påvirker uttrykket. Det er en styrke, ikke en feil. # Hva skjer med tynne kanter i et mykt materiale?
4 # Dette er et trykk, men eksemplarene av det er litt ulike. Hvordan har Nikolai Astrup fått det til? # Han malte på trykkene for hånd. # Han skar en ny plate til hvert ark.|Han fotograferte dem i ulikt lys.|Han lot arkene ligge ute i regnet. # Han brukte flere plater og malte på etterpå. Da ligger bildet mellom trykk og maleri. # Hva kan gjøres etter at trykket er tørt? # kornstaur
4 # Hokusais bølge er trykt fra flere treplater. Hva måtte trykkerne passe på? # at hver farge havnet nøyaktig på plass # at alle fargene ble rullet på samme plate|at papiret var helt tørt mellom hver strek|at bølgen ble større for hver farge # Ett ark måtte legges likt på plate etter plate. # Hva skjer hvis arket flytter seg noen millimeter? # bolgedet
4 # Hva er forskjellen på **høytrykk** og **dyptrykk**? # hvor på plata fargen ligger # hvor hardt pressa trykker|hvor mange farger som er med|hvor stort papiret er # I høytrykk er fargen på det som står igjen, i dyptrykk i sporene. Radering og kobberstikk er dyptrykk. # Høyt eller dypt: Hva er høyt og dypt?
4 # Du skal trykke hvit skrift på svart bunn i linosnitt med svart farge. Hva skjærer du? # bokstavene, speilvendt # bakgrunnen, speilvendt|bokstavene, rettvendt|bakgrunnen, rettvendt # Det du skjærer bort, blir papirhvitt. Alt på plata må være speilvendt. # Hva skal ikke få farge?
5 # Et opplag på 30 trykk er solgt ut. Kunstneren ødelegger plata. Hvorfor? # Da kan ingen lage flere enn de har lovet. # Da blir de 30 trykkene lettere å vaske.|Plata er alltid ødelagt etter 30 trykk.|Loven sier at alle plater må brennes. # Opplaget sier hvor sjeldent trykket er. Tallet må være til å stole på. # Hva lover «12/30» den som kjøper?
5 # Et linosnitt og en fotokopi av det ser nesten like ut. Hva regnes linosnittet som? # et originalt trykk # en kopi uten verdi|et fotografi i to toner|en skisse til et maleri # Kunstneren har laget plata for at den skal trykkes. Trykket er selve verket. Fotokopien er en gjengivelse. # Finnes det et «egentlig» bilde som linosnittet er kopiert fra?
5 # Popkunstnere på 1960-tallet valgte silketrykk til bilder av varer og kjendiser. Hva passet teknikken godt til? # å gjenta det samme motivet mange ganger # å vise penselstrøkene tydelig|å lage ett eneste eksemplar|å blande myke overganger for hånd # Gjentakelsen ligner på butikkhyller og aviser. Teknikken ble en del av innholdet. # Hva er silketrykk best til?
5 # Du har skåret bort for mye av plata. Hva er en god løsning? # la feilen bli en del av motivet # lime på papir og trykke som før|gni hardere, så kommer linja tilbake|bruke mer farge over hullet # Linoleum kan ikke legges på igjen. Skjær mer bort så formen gir mening, eller skift komposisjon. # Kan du få tilbake det som er borte?`,
  P: `1 # Det som står igjen på plata, får farge. # Det du skjærer bort, får farge.
1 # Du skal skjære bort fra deg. # Du får best kontroll når du skjærer mot hånda.
2 # Linosnitt blir speilvendt. # Silketrykk blir speilvendt.
2 # Et tynt fargelag gir skarpest trykk. # Jo mer farge, jo skarpere blir trykket.
3 # Hver farge i silketrykk trenger sin egen sjablong. # Alle fargene kan trykkes gjennom samme sjablong.
3 # Et trykk kan være et originalt kunstverk. # Et trykk er alltid bare en kopi.
4 # I dyptrykk ligger fargen i sporene. # I dyptrykk ligger fargen på det som står igjen.
4 # I reduksjonstrykk begynner du med det lyseste. # I reduksjonstrykk begynner du med det svarte.
5 # Etter reduksjonstrykk kan du ikke trykke flere av den første fargen. # Etter reduksjonstrykk kan plata brukes helt på nytt.
5 # Valget av teknikk påvirker uttrykket. # Alle trykkteknikker gir samme uttrykk.`,
  B: `1 # valse # ruller ut farge i et jevnt lag
1 # speilvendt # venstre og høyre har byttet plass
1 # sjablong # mal med hull som fargen går gjennom
2 # høytrykk # det som står igjen på plata, får farge
2 # rakel # drar fargen over duken i silketrykk
2 # monotypi # trykk som bare blir til ett eksemplar
3 # opplag # hvor mange trykk som er laget
3 # passmerker # viser hvor arket skal ligge
3 # tresnitt # trykk fra en skåret treplate
4 # litografi # trykk fra flat stein med fett og vann
4 # dyptrykk # fargen ligger i risset på plata
5 # reduksjonstrykk # samme plate skjæres videre mellom fargene
5 # radering # dyptrykk der sporene er etset`,
  K: `1 # Hvordan lager du et linosnitt? # tegn motivet speilvendt|skjær bort det hvite|rull på farge|legg på papiret og gni|løft av arket # # Hva må være klart før du ruller på farge?
2 # Hvordan trykker du med silkeramme? # legg stoffet flatt|legg rammen på plass|hell farge i overkant|dra rakelen over|løft rammen forsiktig # # Rammen må ligge før fargen kommer på.
4 # Hvordan trykker du med to plater? # trykk den lyse plata|la fargen tørke|legg arket etter passmerkene|trykk den mørke plata|skriv nummer og signer # # Lyst før mørkt.`,
  Y: `1 # Du skjærer [bort fra|mot] deg, med begge hender [bak|foran] eggen. #
2 # Linosnitt blir [speilvendt|rettvendt], mens silketrykk blir [rettvendt|speilvendt]. #
3 # To farger krever [to|én] rammer i silketrykk, og [passmerker|rakler] viser hvor arket skal ligge. #
4 # I [høytrykk|dyptrykk] er fargen på det som står igjen. I [dyptrykk|høytrykk] ligger den i sporene. #
5 # 7/20 betyr trykk nummer [7|20] i et [opplag|format] på 20. #`,
  S: [{ n: [1, 3], sp: "Hva blir hvitt, og hva får farge på et linosnitt?", k: ["Blir hvitt", "Får farge"], hint: "Valsen når bare det som ligger høyest.", t: `0 # spor etter kniven
0 # felt du har skåret bort
0 # en smal renne i plata
0 # et hull du laget ved et uhell
1 # flater du ikke har rørt
1 # kanten som står igjen mellom to spor
1 # en linje du har skåret rundt på begge sider
1 # en bakgrunn som står igjen` }, { n: [3, 5], sp: "Høytrykk, dyptrykk eller silketrykk?", k: ["Høytrykk", "Dyptrykk", "Silketrykk"], t: `0 # linosnitt
0 # tresnitt
0 # et gummistempel
1 # radering
1 # kobberstikk
1 # fargen tørkes av, men blir igjen i risset
2 # fargen presses gjennom en duk
2 # bruker rakel
2 # sjablong på en ramme` }],
  rask: `Det som skjæres bort, blir # hvitt # svart|dobbelt|blankt
Bildet på et linosnitt blir # speilvendt # rettvendt|opp ned|forstørret
Bildet i silketrykk blir # rettvendt # speilvendt|opp ned|forminsket
Ruller ut farge # valse # rakel|passer|linokniv
Drar farge over duk # rakel # valse|linokniv|presse
Bare ett trykk # monotypi # silketrykk|linosnitt|tresnitt
Trykk nummer 3 av 10 # 3/10 # 10/3|3 x 10|10−3
Tre farger i silketrykk # tre rammer # én ramme|to rammer|seks rammer
Farge i risset # dyptrykk # høytrykk|silketrykk|sjablong
Trykk fra tre # tresnitt # litografi|radering|monotypi`
});
}
