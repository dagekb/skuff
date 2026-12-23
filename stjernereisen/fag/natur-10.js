/* Stjernereisen: naturfag, 10. trinn, første del (forskning, stoffer, energi, klima og kretsløp). Resten ligger i natur-10b.js og natur-10c.js. Formatet står i OPPSKRIFT.md, og planen i plan/natur-10.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 10. trinn) ----------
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv opp tallene med enhet. Hvilken formel har akkurat de størrelsene?", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?" };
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
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 10, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Regneoppgave: svaret er et tall med enhet. rund(3.456, 1) gir 3.5, og sif(0.04567, 2) gir 0.046 (gjeldende siffer)
const regn1 = (sp, svar, enhet, losning, mer = {}) => ({ type: "tall", sp, svar, enhet, losning, ...mer });
const rund = (v, d = 1) => +(Math.round(+(v + "e" + d)) + "e-" + d), sif = (v, n = 2) => +v.toPrecision(n);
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
  if (D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (n < 2 || k > .86) return { type: "tall", sp: hode + `Hva var **${D.y[0].toLowerCase()}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
// Regneoppgave med utregningen linje for linje: rt({ sp, svar, enhet, l: [linjer i F.steg], t: "tekst over", etter: "tekst etter", tol, hint })
const rt = ({ l, t, etter, ...o }) => ({ type: "tall", ...o, losning: [{ t, f: F.steg(l) }, ...(etter ? [etter] : [])] });
const tx = s => `\\text{${s}}`, e10 = (v, e) => `${tall(v)}${e ? tx((/^[°%]/.test(e) && e !== "%" ? "" : " ") + e) : ""}`;   // tall med enhet inni en formel
// Et utvalg av spørsmål der tallene trekkes: valgMed([[vekt, fra, til, (r, n) => oppgave], …])
const valgMed = l => (r, n) => velg(r, l.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]]))(r, n);
/* ---------- slutt på hjelperne ---------- */

/* ============================== PLANLEGGE FORSØK ============================== */
FIG.pendelgraf = () => F.forsoksgraf({ punkter: [[.2, .9], [.4, 1.27], [.6, 1.55], [.8, 1.8], [1, 2]], feil: .06, xn: "lengde (m)", yn: "svingetid (s)", linje: false });
FIG.verneutstyr = () => F.bilde("verneutstyr", { navn: true });
FIG.risiko = () => F.tabell([["", "Lite alvorlig", "Alvorlig"], ["**Lite sannsynlig**", "{gronn:Lav risiko}", "{oransje:Middels risiko}"], ["**Sannsynlig**", "{oransje:Middels risiko}", "{rod:Høy risiko}"]]);
FIG.etsf = () => F.fare("etsende", { alt: "Faremerke der væske drypper på en hånd og på en metallplate." });
FIG.gjodsel = () => F.tabell([["Potte", "Gjødsel (g)", "Vann (dL)", "Sted"], ["A", "0", "2", "vinduskarmen"], ["B", "2", "2", "vinduskarmen"], ["C", "4", "4", "et mørkt skap"]]);
lag({
  id: "nf10-forsok", kap: "Slik blir kunnskap til", navn: "Planlegge forsøk", ikon: "🧪", om: "Fra et løst spørsmål til et forsøk som virkelig kan gi svar, og som er trygt.",
  forklar: () => [
    { t: "«Er kaffe bra for konsentrasjonen?» Det høres ut som et godt spørsmål, men det kan ikke testes slik det står. *Hvor mye* kaffe? *Hva* mener vi med konsentrasjon, og hvordan måler vi det? Å planlegge et forsøk er å gjøre spørsmålet så presist at naturen kan svare ja eller nei." },
    { t: "Begynn med **variablene**. Den **uavhengige** variabelen er den du bestemmer og endrer. Den **avhengige** er den du måler. Alt annet som kan påvirke resultatet, må du **holde likt**: det er kontrollvariablene.\n\nTest det selv: Hva bestemmer hvor lang tid en pendel bruker på en svingning? Endre **én** ting om gangen.", f: F.sim("pendel") },
    { t: "Så du det? Massen betyr ingenting, og utslaget nesten ingenting. Det er **lengden** som bestemmer. Hadde du endret lengde og masse samtidig, kunne du ikke visst hvilken av dem som gjorde utslaget.", f: FIG.pendelgraf() },
    { t: "En **hypotese** er et mulig svar som kan vise seg å være galt. Gi den en begrunnelse: «Jo lengre pendelen er, desto lengre blir svingetiden, *fordi* kula får en lengre vei å gå.» Kan ingen tenkelig måling motbevise påstanden, er den ikke en vitenskapelig hypotese." },
    { t: "Velg så **hvordan** du måler:\n• minst fem ulike verdier av det du endrer, med god spredning\n• flere målinger av hver verdi, så du kan regne gjennomsnitt\n• en **kontroll** å sammenligne med, for eksempel en plante uten gjødsel\n\nTa gjerne et lite prøveforsøk først. Da oppdager du problemene før de ødelegger alt." },
    { t: "Før du starter, gjør du en **risikovurdering**. Spør: Hva kan gå galt? Hvor **sannsynlig** er det? Hvor **alvorlig** blir det? Risikoen er de to til sammen. Papirkutt er sannsynlig, men lite alvorlig. Etsende stoff i øyet er sjelden, men svært alvorlig.", f: FIG.risiko() },
    { t: "Tiltakene har en rekkefølge. Best er å **fjerne faren**: Kan du bruke et ufarlig stoff i stedet? Så kommer å **begrense** den, med mindre mengder, avtrekk og god avstand. **Verneutstyr** kommer til slutt, for det hjelper bare når alt annet svikter. Les faremerkene, og avtal hvor avfallet skal, *før* du begynner.", f: FIG.verneutstyr() },
    { t: "**Husk:** endre én ting, mål én ting, hold resten likt. Lag en hypotese som kan felles, gjenta målingene, og vurder risikoen først. Et forsøk som gir et annet svar enn du trodde, er ikke mislykket. Det er da du lærer mest." }
  ],
  B: `1 # uavhengig variabel # det du selv bestemmer og endrer i forsøket
1 # avhengig variabel # det du måler for å se om noe skjer
1 # hypotese # et begrunnet forslag til svar som kan testes
2 # kontrollvariabel # noe du holder likt hele veien, så det ikke forstyrrer
2 # kontrollgruppe # en gruppe som ikke får behandlingen du tester
2 # risiko # hvor sannsynlig og hvor alvorlig noe er
3 # tiltak # det du gjør for å fjerne eller minske en fare
3 # parallelle målinger # flere målinger av det samme, så tilfeldigheter jevnes ut
3 # prøveforsøk # en liten test der du sjekker om planen virker
4 # sikkerhetsdatablad # papirene som forteller om farene ved et stoff og hva du gjør ved uhell
4 # blindtest # et forsøk der deltakerne ikke vet hva de får
4 # måleområde # avstanden mellom den minste og den største verdien du prøver`,
  P: `1 # Du bør bare endre én variabel om gangen # Du sparer tid og får et klarere svar hvis du endrer alt på en gang
1 # En hypotese kan være gal og likevel nyttig # Et forsøk er mislykket når hypotesen ikke stemmer
2 # Kontrollvariablene skal holdes like gjennom hele forsøket # Kontrollvariablene er de du måler til slutt
2 # Flere målinger av det samme gjør resultatet sikrere # Én nøyaktig måling er alltid nok
3 # Det beste sikkerhetstiltaket er å fjerne faren helt # Vernebriller gjør alle forsøk trygge
3 # En hypotese må kunne motbevises av en måling # En god hypotese er formulert så ingen måling kan felle den
4 # Risiko avhenger både av sannsynlighet og av konsekvens # Noe som sjelden skjer, trenger du ikke vurdere risikoen for
4 # Avfallet er en del av planen for forsøket # Avfall fra forsøk kan alltid helles i vasken når det er tynnet ut
5 # Prøver du bare to verdier, kan du ikke se formen på sammenhengen # To målepunkter er nok til å vise at en sammenheng er en rett linje`,
  K: `2 # Sett stegene i et forsøk i rekkefølge. # Still et spørsmål som kan testes|Lag en hypotese med begrunnelse|Planlegg variabler og sikkerhet|Gjennomfør og noter målingene|Sammenlign resultatet med hypotesen # Hypotesen kommer før målingene, ellers er det lett å tilpasse den til resultatet.
3 # Sett tiltakene i rekkefølge. Det som bør prøves først, skal øverst. # Bytt ut det farlige stoffet med et ufarlig|Bruk en mindre mengde av stoffet|Arbeid i avtrekksskap|Ta på vernebriller og hansker # Jo nærmere faren tiltaket virker, desto bedre er det. Verneutstyret er siste skanse.
4 # En gruppe vil finne ut om lys påvirker veksten til karse. Sett planen i rekkefølge. # Så like mange frø i ti like skåler|Sett skålene ved fem ulike lysstyrker, to av hver|Gi alle like mye vann hver dag|Mål høyden på alle spirene etter ti dager|Regn gjennomsnitt for hver lysstyrke # Alt er likt unntatt lyset. To skåler av hver gir en kontroll på tilfeldige forskjeller.
5 # Sett forskerens arbeid i rekkefølge. # Et prøveforsøk viser at termometeret er for unøyaktig|Forskeren bytter til en digital måler|De samme målingene gjøres fem ganger|Gjennomsnitt og spredning regnes ut|Andre får planen og gjentar forsøket # Først rettes planen, så måles det på ordentlig, og til slutt må andre kunne få samme svar.`,
  Y: `2 # Du undersøker om temperaturen påvirker hvor fort sukker løser seg. Temperaturen er den [uavhengige|avhengige|konstante] variabelen, tiden er den [avhengige|uavhengige|konstante], og mengden sukker må være [lik|tilfeldig|størst] hver gang. # Du bestemmer temperaturen og måler tiden.
3 # Risiko er [sannsynlighet|temperatur|hypotese] og [konsekvens|kontroll|gjennomsnitt] sett sammen. Det beste tiltaket er å [fjerne|måle|gjemme] faren.
4 # En gruppe som får [en juksepille uten virkestoff|dobbel dose av medisinen|en helt annen medisin], viser hvor mye av virkningen som skyldes [forventning|medisinen|målefeil]. # Folk kan føle seg bedre bare fordi de tror de har fått medisin. Det kalles placeboeffekt.`,
  S: [
    { n: [1, 3], sp: "Karin undersøker hvor høyt en ball spretter når den slippes fra ulike høyder. Hva slags variabel er dette?", k: ["Endres", "Måles", "Holdes likt"], t: `0 # høyden ballen slippes fra # Den bestemmer Karin selv.
1 # hvor høyt ballen spretter # Det er resultatet.
2 # hvilken ball hun bruker
2 # underlaget
2 # lufttrykket i ballen
2 # temperaturen i rommet
2 # hvem som slipper ballen # Slippes den alltid likt, blir forsøket rettferdig.`, hint: "Hva bestemmer Karin, og hva venter hun på å få vite?" },
    { n: [2, 4], sp: "Kan påstanden testes som en vitenskapelig hypotese?", k: ["Kan testes", "Kan ikke testes"], t: `0 # Planter vokser fortere med mer lys
0 # Musikk gjør at elever husker færre ord fra en liste
0 # Varmt vann løser mer salt enn kaldt vann
0 # Tunge baller faller like fort som lette
0 # Bananer modnes raskere sammen med epler
1 # Blått er en finere farge enn rødt # Det er smak, og kan ikke måles som riktig eller galt.
1 # Alt som skjer, har en mening vi aldri kan oppdage # Den sier selv at den ikke kan undersøkes.
1 # Matematikk er kjedelig # Det er en mening.
1 # Kanskje regner det i morgen, kanskje ikke # Den stemmer uansett hva som skjer.
1 # Det burde vært flere parker i byen # Det er et ønske om hvordan noe bør være.`, hint: "Finnes det en måling som kunne vist at påstanden er gal?" },
    { n: [3, 5], sp: "Hvor høy er risikoen? Bruk både sannsynlighet og alvor.", k: ["Lav", "Høy"], t: `0 # Et plastbeger med vann velter på pulten
0 # En blyant ruller ned på gulvet under forsøket
0 # En fyller saltvann i en skål med bare hendene
0 # Papiret med måleresultatene blir litt vått
1 # En elev uten briller heller sterk syre i et trangt glass # Sprut er sannsynlig, og øyeskader er alvorlige.
1 # Langt, løst hår rett over en tent gassbrenner # Hår tar lett fyr.
1 # Et lukket glass blir varmet over en flamme # Trykket øker, og glasset kan sprekke med stor kraft.
1 # Ukjente stoffer blir blandet for å se hva som skjer # Ingen vet hva som kan dannes.`, hint: "Hva er det verste som kan skje, og hvor lett kan det skje?" }
  ],
  I: [{ b: "faremerker", n: [1, 4], sp: "Hvilket merke har fått et spørsmålstegn?", d: `1 # brannfarlig # merket for brannfarlig # tar lett fyr og må holdes unna flammer
1 # etsende # merket for etsende # kan skade hud og øyne
1 # giftig # merket for akutt giftig # kan være livsfarlig selv i små mengder
2 # miljofare # merket for miljøfare # skader livet i vannet og skal aldri i vasken
2 # gass # merket for gass under trykk # kan eksplodere når beholderen blir varm
3 # kronisk # merket for kronisk helsefare # kan gi sykdom etter lang tid
3 # oksiderende # merket for oksiderende # får andre stoffer til å brenne kraftigere
4 # helsefare # merket for helsefare # kan irritere hud og øyne eller gjøre deg syk` }],
  Q: `1 # En elev undersøker om mengden vann påvirker hvor høy en bønneplante blir. Hva er den **uavhengige** variabelen? # mengden vann # høyden på planten|typen bønne|hvor mye lys planten får # Det er vannet eleven selv bestemmer og endrer. # Hva velger eleven?
1 # En elev undersøker om mengden vann påvirker hvor høy en bønneplante blir. Hva er den **avhengige** variabelen? # høyden på planten # mengden vann|størrelsen på potta|temperaturen i rommet # Høyden måles til slutt. Den *avhenger* av det eleven endrer. # Hva måles?
1 # Hvorfor skal alt annet være likt når du endrer én variabel? # Da vet du hva som ga forskjellen # Da går forsøket mye fortere å gjennomføre|Da slipper du å måle så mange ganger|Da blir hypotesen alltid riktig # Endrer du to ting, kan begge være grunnen. # Hva vil du vite når forsøket er ferdig?
1 # Hva er en **hypotese**? # et forslag til svar som kan testes # et resultat som er bevist for alltid|en tabell med alle målingene|en liste over utstyret som trengs # Hypotesen lages før forsøket og prøves mot målingene. # Når i forsøket lager du den?
1 # Hvilket spørsmål kan du teste med et forsøk hjemme? # Smelter en isbit fortere i saltvann enn i ferskvann? # Er is bedre enn snø?|Hvorfor finnes det is i det hele tatt?|Burde det vært mer is om vinteren? # Du kan måle smeltetiden. De andre handler om meninger eller er altfor store. # Hva kan måles med en klokke?
1 # Hva bør du gjøre **før** du begynner på et forsøk med kjemikalier? # lese faremerkene og vurdere risikoen # lukte på stoffene for å kjenne dem igjen|blande litt av alt for å se hva som skjer|vente med vernebrillene til noe går galt # Sikkerheten er en del av planen, ikke noe du ordner etterpå. # Når er det for sent å tenke på sikkerhet?
2 # Hva er feil med dette forsøket med gjødsel? # Både vann, lys og gjødsel er ulikt i potte C # Det er brukt for mange potter|Gjødselen er den uavhengige variabelen|Pottene er merket med bokstaver # Vokser C dårlig, vet vi ikke om det skyldes gjødselen, vannet eller mørket. # Sammenlign rad for rad. Hva er forskjellig? # gjodsel
2 # Hvorfor er det lurt å måle det samme flere ganger? # tilfeldige feil jevnes ut i gjennomsnittet # da kan du velge den målingen som passer best|da trenger du ikke skrive ned tallene|da blir alle feil i utstyret borte # Et måleinstrument som viser feil, viser feil hver gang. Gjentakelse hjelper bare mot tilfeldige feil. # Hva skjer når noen målinger blir litt for høye og andre litt for lave?
2 # Hvilken hypotese er best formulert? # Karse blir høyere med mer lys, fordi lyset gir energi til veksten # Jeg tror at karse er en plante som mange liker å spise|Karse vokser kanskje litt, eller kanskje ikke|Lys er viktig for alt som lever på jorda vår # Den sier hva som skal skje, hva som er årsaken, og den kan vise seg å være gal. # Se etter både en påstand og en begrunnelse.
2 # En gruppe skal teste om kaldt vann gjør at brusetabletter løses saktere. Hva må være **likt** hver gang? # mengden vann|typen tablett|formen på glasset # temperaturen i vannet|tiden det tar # Temperaturen skal endres, og tiden skal måles. Resten holdes likt. # Stryk det som endres, og det som måles.
2 # Hva er en **kontrollgruppe**? # en gruppe som ikke får det du tester # en gruppe som passer på at reglene følges|lærerne som retter rapporten til slutt|den gruppa som får høyest resultat # Uten noe å sammenligne med vet du ikke om det ville skjedd uansett. # Hva sammenligner du med?
2 # Hva betyr dette merket på en flaske?¤¤Se på tegningen. # etsende # brannfarlig|miljøfare|gass under trykk # Merket viser at stoffet spiser seg inn i hud og materialer. Bruk briller og hansker. # Hva skjer med hånden på merket? # etsf
3 # Du vil vite hvordan temperaturen påvirker gjær. Hvilke temperaturer bør du prøve? # 10, 20, 30, 40 og 50 °C # 30, 31, 32, 33 og 34 °C|20 og 60 °C|bare 37 °C, men fem ganger # Fem verdier med god spredning viser formen på sammenhengen, og også hvor det blir for varmt. # Hvor mange punkter trenger du for å tegne en kurve?
3 # En elev er redd for å få varm væske på hendene. Hva er det **beste** tiltaket? # bruke vann med romtemperatur hvis forsøket tillater det # ta på seg tykke hansker og fortsette som før|ha en klut klar, i tilfelle noe skulle skje|be en venn om å holde glasset i stedet # Det beste er å fjerne faren. Hansker og kluter hjelper bare når noe først har gått galt. # Hvilket tiltak gjør at uhellet ikke kan skje?
3 # Halvparten av en gruppe får en tablett med virkestoff, resten får en juksetablett. Ingen vet hvem som får hva. Hvorfor? # forventningen kan påvirke hvordan de føler seg # det sparer penger på medisin|det gjør forsøket mer spennende for deltakerne|juksetabletten er sunnere enn ingen tablett # Dette kalles en blindtest. Da er det bare virkestoffet som skiller gruppene. # Hva skjer når du *tror* du har fått medisin?
3 # Hva er forskjellen på **fare** og **risiko**? # Fare er det som kan skade, risiko er sjansen og alvoret # Fare gjelder kjemikalier, risiko gjelder bare strøm og ild|Fare kan måles med instrumenter, risiko er bare en følelse|Det er to ord for akkurat det samme, og de kan byttes om # En løve er en fare. Er den bak glass i en dyrehage, er risikoen liten. # Tenk på en løve ute og en løve bak glass.
3 # Hvilken påstand kan **ikke** motbevises av noen måling? # Usynlige krefter vi aldri kan merke, styrer alt # Alle svaner er hvite|Vann koker ved lavere temperatur på fjelltopper|Planter vokser fortere når de får høre musikk # En påstand som passer med alle tenkelige resultater, sier egentlig ingenting. # Prøv å tenke ut et resultat som feller hver påstand.
3 # Fire grupper tester papirfly. Hvem har det mest rettferdige forsøket? # De som endrer vingebredden og kaster likt hver gang # De som lager et nytt fly med nytt papir til hvert eneste kast|De som lar fire elever kaste hvert sitt fly én gang ute i vinden|De som endrer både vingene og tyngden for å finne det beste flyet # Bare én ting er endret, og kastet er likt. # Hvor mange ting er forskjellige i hvert forsøk?
4 # Et forsøk viser at planter ved vinduet vokser best. Vinduet har mer lys, men også kaldere luft. Hvordan bør neste forsøk være? # Gi plantene ulikt lys, men samme temperatur # Flytt alle plantene til vinduet og mål en gang til|Bruk dobbelt så mange planter ved det samme vinduet|Mål temperaturen ved vinduet, og regn den som årsaken # Lys og temperatur var blandet sammen. De må skilles fra hverandre. # Hvor mange ting var ulike ved vinduet?
4 # Et stoff er merket miljøfarlig. Du har 5 mL igjen etter forsøket. Hva gjør du? # samler det i beholderen læreren har satt fram # heller det i vasken og skyller med mye vann|lar det tørke inn på papir og kaster det i restavfallet|tar det med hjem og leverer det en annen gang # Miljøfarlig avfall leveres samlet. Å tynne det ut endrer ikke hvor mye som havner i naturen. # Blir stoffet borte når det blir blandet med vann?
4 # Elevene får svært ulike svar hver gang de måler det samme. Hva bør de gjøre **først**? # finne ut hva som varierer i målingen # stryke de verdiene som er lengst fra hypotesen|regne ut gjennomsnittet og gå videre|endre hypotesen slik at den passer til tallene # Stor spredning tyder på noe som ikke er holdt likt, eller på en unøyaktig metode. Et gjennomsnitt skjuler problemet. # Hva forteller stor spredning om metoden?
4 # Hvorfor bør hypotesen skrives ned **før** målingene? # ellers er det lett å tilpasse den til resultatet # ellers får du ikke lov til å måle|da blir målingene mer nøyaktige|da er det sikkert at den stemmer # Etterpå er alt opplagt. En hypotese som er laget på forhånd, kan virkelig bli prøvd. # Hva er fristende å gjøre når du allerede kjenner svaret?
4 # Du skal undersøke om søvn påvirker reaksjonstid hos elever. Hva er etisk riktig? # la frivillige skrive ned hvor mye de har sovet # holde halve klassen våken en hel natt|måle uten å si hva dataene skal brukes til|dele navn og søvnvaner med hele skolen # Forsøk med mennesker må være frivillige, trygge og ta vare på personvernet. # Hvilket forsøk kan ingen ta skade av?
5 # En klasse finner at karse som får **hviskede komplimenter**, blir 3 % høyere enn annen karse. Hva er den beste neste testen? # gjenta med flere skåler, der den som måler, ikke vet hvilken som er hvilken # gi komplimentene høyere og se om karsen vokser enda mer|skrive en artikkel om funnet med en gang, før noen andre gjør det|måle bare de høyeste spirene i hver skål for å få tydeligere tall # En så liten forskjell kan være tilfeldig eller komme av at den som måler, håper på noe. Flere skåler og blind måling viser om den holder. # Hva kan ellers gi 3 % forskjell?
5 # To grupper måler hvor lenge en brusetablett bruser i varmt vann. Den ene får 21 s, den andre 34 s. Begge skrev bare «varmt vann» i planen. Hva mangler? # hvor varmt vannet skal være, i grader # en hypotese om hvem som får kortest tid|flere elever på hver av gruppene|et bilde av tabletten som løser seg opp # En plan må være så presis at andre kan gjøre det samme. «Varmt» kan være 40 °C eller 70 °C. # Kunne du gjentatt forsøket bare ved å lese planen?
5 # En forsker vil undersøke om skjermtid gir dårligere søvn. Hun sammenligner elever som bruker mye skjerm, med elever som bruker lite. Hva kan hun **ikke** slutte? # at skjermen er årsaken til dårligere søvn # at de to gruppene sover ulikt i denne undersøkelsen|at skjermtid og søvn henger sammen her|at spørsmålet bør undersøkes videre # Kanskje de som sover dårlig, bruker mer skjerm *fordi* de ikke får sove. For å vise årsak må hun selv bestemme skjermtiden, tilfeldig fordelt. # Kan rekkefølgen være motsatt?
5 # Et forsøk måler hvor langt en bil ruller etter en rampe. Høyden på rampen er 5, 10, 15 og 20 cm. Kan du bruke resultatet til å si hvor langt bilen ruller fra 100 cm? # Nei, det er langt utenfor det som er målt # Ja, for sammenhengen vil alltid være en rett linje|Ja, fordi fire målinger er nok til å vite alt|Nei, fordi en rampe ikke kan være så høy # Utenfor måleområdet kan noe nytt skje: Bilen kan velte eller sprette. Da må du måle på nytt. # Hva vet du om det som skjer mellom 20 og 100 cm?`,
  X: [
    [1.6, 1, 4, (r, n) => { const m = r.av([["Hvor lenge varer en brusetablett i vann med ulik temperatur?", "temperaturen", "tiden", ["mengden vann", "typen tablett"]], ["Hvor langt triller en ball ned ramper med ulik høyde?", "høyden på rampa", "hvor langt ballen triller", ["hvilken ball det er", "underlaget"]], ["Hvor mye strekker en strikk seg med ulike lodd?", "tyngden på loddet", "hvor langt strikken strekkes", ["hvilken strikk det er", "hvor strikken er festet"]], ["Hvor mange frø spirer i jord med ulikt saltinnhold?", "saltinnholdet", "antall frø som spirer", ["antall frø i hver skål", "temperaturen"]], ["Hvor fort kjølner te i kopper av ulikt materiale?", "materialet i koppen", "temperaturen etter ti minutter", ["mengden te", "starttemperaturen"]], ["Hvor god er hukommelsen etter ulik mengde søvn?", "timer med søvn", "antall ord de husker", ["hvilken ordliste de får", "tiden de får til å pugge"]], ["Hvor mye skygger ulike solbriller for sollys?", "typen solbriller", "lysstyrken bak glasset", ["lampen", "avstanden til lampen"]], ["Hvor høyt spretter en basketball med ulikt lufttrykk?", "lufttrykket i ballen", "hvor høyt den spretter", ["høyden den slippes fra", "gulvet"]]]), [q, u, a, k] = m, hva = r.av(n < 2 ? [0, 1] : [0, 1, 2]), los = `Du bestemmer **${u}** (uavhengig), og du måler **${a}** (avhengig). **${stor1(k[0])}** og **${k[1]}** holdes like.`; return hva < 2 ? { type: "valg", sp: `${q}\n\nHva er den **${hva ? "avhengige" : "uavhengige"}** variabelen?`, svar: hva ? a : u, feil: r.bland([hva ? u : a, ...k]), losning: los, hint: hva ? "Hva måler du?" : "Hva bestemmer du selv?" } : { type: "sorter", sp: `${q}\n\nSorter variablene.`, kurver: ["Endres", "Måles", "Holdes likt"], ting: r.bland([[u, 0], [a, 1], [k[0], 2], [k[1], 2]]), losning: los }; }],
    [1.4, 2, 5, (r, n) => { const T = r.av([4, 5, 6, 8, 10, 12, 15, 20]), p = r.av([10, 20]), t = r.des(.8, 2.4, 1), tid = rund(t * p, 1); return n < 4 ? rt({ sp: `Det er vanskelig å stoppe klokka akkurat riktig når noe går fort. Elevene måler derfor tiden for ${p} svingninger av en pendel og får ${tall(tid)} s.\n\nHvor lang tid tar **én** svingning?`, svar: t, enhet: "s", t: "Del tiden på antall svingninger.", l: [`\\frac{${e10(tid, "s")}}{${p}}=${e10(t, "s")}`], etter: `Feilen ved å trykke for sent blir også delt på ${p}. Derfor er dette mye mer nøyaktig enn å måle én svingning.`, hint: `Tiden gjelder ${p} svingninger til sammen.` }) : rt({ sp: `En elev trykker på stoppeklokka med en feil på opptil 0,${T < 10 ? 2 : 3} s. Hun måler ${T} svingninger under ett og deler på ${T}.\n\nHvor stor kan feilen bli **per svingning**? Svar i sekunder med tre desimaler.`, svar: rund((T < 10 ? .2 : .3) / T, 3), enhet: "s", tol: .0006, t: "Feilen blir delt på antall svingninger, akkurat som tiden.", l: [`\\frac{${e10(T < 10 ? .2 : .3, "s")}}{${T}}\\approx${e10(rund((T < 10 ? .2 : .3) / T, 3), "s")}`], etter: "Å måle mange og dele er en enkel måte å få et mye bedre svar på med det samme utstyret.", hint: "Hele feilen fordeles på alle svingningene." }); }],
    [1.5, 1, 4, r => { const L = r.av([.3, .4, .5, .6, .7, .8, 1, 1.2, 1.4, 1.6, 1.8, 2]), T = SIM.pendel.verdi({ L, m: 1, a: 10 }).periode; return { type: "sim", sp: `Still inn pendelen så svingetiden (perioden) blir omtrent **${tall(rund(T, 1))} s**.`, sim: "pendel", start: { L: L < 1 ? 1.7 : .3, m: .5, a: 20 }, maal: { periode: [T - .06, T + .06] }, riktige: { L, m: 1, a: 10 }, hint: "Hvilken av de tre variablene var det som betydde noe?", losning: `Bare lengden påvirker svingetiden merkbart. Med en lengde på ${tall(L)} m blir den omtrent ${tall(rund(T, 1))} s. Massen spiller ingen rolle.` }; }]
  ]
});


/* ============================== VURDERE KVALITETEN PÅ UNDERSØKELSER ============================== */
FIG.blink = () => F.bilde("usikkerhet", { navn: true });
FIG.blinks = () => F.bilde("usikkerhet", { spor: "pres" });
FIG.blinkn = () => F.bilde("usikkerhet", { spor: "noy" });
FIG.kutt = () => F.svg(360, 215, [["A", 92, "bla"], ["B", 95, "oransje"]].map(([n, v, f], i) => `<rect x="${40 + i * 60}" y="${180 - v * 1.4}" width="38" height="${v * 1.4}" fill="${FARGE[f]}"/>` + F.tx(59 + i * 60, 198, n, { s: 15 }) + `<rect x="${220 + i * 60}" y="${180 - (v - 91) * 32}" width="38" height="${(v - 91) * 32}" fill="${FARGE[f]}"/>` + F.tx(239 + i * 60, 198, n, { s: 15 })).join("") + F.linje(30, 180, 150, 180, { b: 2 }) + F.linje(210, 180, 330, 180, { b: 2 }) + F.linje(30, 36, 30, 180, { b: 2 }) + F.linje(210, 36, 210, 180, { b: 2 }) + F.tx(26, 185, "0", { s: 13, a: "end" }) + F.tx(26, 45, "100", { s: 13, a: "end" }) + F.tx(206, 185, "91", { s: 13, a: "end" }) + F.tx(206, 45, "95", { s: 13, a: "end" }) + F.tx(90, 20, "aksen starter på 0", { s: 14 }) + F.tx(270, 20, "aksen starter på 91", { s: 14 }), { alt: "To søylediagrammer med de samme tallene, 92 og 95. Til venstre starter aksen på 0, og søylene ser nesten like ut. Til høyre starter aksen på 91, og forskjellen ser stor ut." });
FIG.is = () => F.forsoksgraf({ punkter: [[10, 12], [14, 21], [18, 29], [22, 41], [26, 48], [30, 61]], xn: "solgt is (hundre)", yn: "drukningsulykker", linje: true });
FIG.kaffe = () => F.tabell([["Studie", "Deltakere", "Hvordan"], ["A", "12 venner", "spurte på en fest"], ["B", "2 400 tilfeldig valgte", "målte over fem år"], ["C", "90 000 lesere", "frivillig nettskjema"]]);
FIG.usik1 = () => F.usikkerhet({ data: [21, 24, 22, 23, 25], enhet: "cm" });
lag({
  id: "nf10-kvalitet", kap: "Slik blir kunnskap til", navn: "Kan vi stole på tallene?", ikon: "🔍", om: "Usikkerhet, utvalg, årsak og sammenheng: slik vurderer du andres undersøkelser og dine egne.",
  forklar: () => [
    { t: "«Elever som spiser frokost, får bedre karakterer.» «Ny studie viser at sjokolade gir god hukommelse.» Slike påstander møter du hver dag. Noen bygger på solid arbeid, andre på tolv personer på en fest. Her lærer du å se forskjellen." },
    { t: "Først: **presis** betyr at målingene ligger tett sammen. **Nøyaktig** betyr at de ligger rundt den riktige verdien. En badevekt som alltid viser 2 kg for mye, er presis, men ikke nøyaktig. Trykk på blinkene.", f: F.bilde("usikkerhet", { utforsk: true }) },
    { t: "Det gir to slags feil. **Tilfeldige feil** gjør noen målinger for høye og andre for lave. De jevnes ut når du måler mange ganger. **Systematiske feil** drar alle målingene samme vei, som badevekta. Dem hjelper det ikke å gjenta: du må finne og rette årsaken." },
    { t: "Hvor sikre er vi? Mål flere ganger, regn ut **gjennomsnittet**, og finn **usikkerheten** som halve avstanden mellom største og minste måling. Fem hopp på 21, 24, 22, 23 og 25 cm gir:", f: F.steg([["\\frac{21+24+22+23+25}{5}=23", "gjennomsnittet i cm"], ["\\frac{25-21}{2}=2", "halve avstanden mellom størst og minst"], ["23\\pm2\\text{ cm}", "den riktige verdien ligger trolig mellom 21 og 25"]]) },
    { t: "Nå kan du sammenligne. Er A $23\\pm2$ cm og B $24\\pm2$ cm, **overlapper** de. Forskjellen kan være tilfeldig. Er B $31\\pm2$ cm, er det lite overlapp og god grunn til å tro på forskjellen. Et gjennomsnitt uten usikkerhet forteller bare halve historien.", f: FIG.usik1() },
    { t: "Så **sammenheng og årsak**. Når det selges mye is, drukner flere. Is er ikke farlig! Begge deler øker når det er varmt og mange bader. Varmen er en **bakenforliggende faktor**. Når to ting følger hverandre, finnes det alltid fire muligheter: A gir B, B gir A, noe tredje gir begge, eller det er tilfeldig.", f: FIG.is() },
    { t: "Hvem er spurt? Et godt **utvalg** er stort nok og **tilfeldig** trukket fra dem man vil si noe om. Frivillige på nett er ikke tilfeldige: de som svarer, bryr seg ofte ekstra mye. Et stort, skjevt utvalg er fortsatt skjevt." },
    { t: "Til slutt figurene. Her er de samme tallene, 92 og 95, vist på to måter. Når aksen ikke starter på null, ser en liten forskjell enorm ut. Les **alltid** tallene på aksene.", f: FIG.kutt() },
    { t: "**Husk spørsmålene:** Hvor mange er målt? Hvordan er de valgt? Hva er det sammenlignet med? Hvor stor er usikkerheten? Kan noe annet forklare det? Hvem betalte? Har andre fått samme svar? Gjør det samme med dine egne forsøk. En ærlig liste over svakheter er et tegn på kvalitet." }
  ],
  B: `1 # gjennomsnitt # summen av verdiene delt på antallet
1 # feilkilde # noe som kan gjøre målingen gal
2 # utvalg # de som er med i undersøkelsen
2 # presis # når gjentatte målinger ligger tett sammen
2 # nøyaktig # når målingene ligger rundt den riktige verdien
3 # systematisk feil # en feil som drar alle målingene samme vei
3 # tilfeldig feil # en feil som gjør noen målinger for høye og andre for lave
3 # usikkerhet # hvor mye den riktige verdien kan ligge unna det du har funnet
4 # korrelasjon # at to ting øker eller minker sammen
4 # bakenforliggende faktor # en tredje ting som forklarer hvorfor to andre følger hverandre
4 # representativt # et utvalg som ligner på hele gruppen man vil si noe om
4 # gyldig # at du måler det du faktisk sier at du måler`,
  P: `1 # Alle målinger har litt usikkerhet # Et digitalt instrument viser alltid den helt riktige verdien
2 # Tilfeldige feil jevnes ut når du måler mange ganger # Alle slags feil forsvinner når du måler mange nok ganger
2 # Målinger kan være presise og likevel gale # Ligger målingene tett sammen, må de være riktige
3 # At to ting øker samtidig, viser ikke at den ene er årsaken til den andre # Følger to kurver hverandre, er den ene årsaken til den andre
3 # Et lite, tilfeldig utvalg kan være bedre enn et stort og skjevt # Et stort utvalg er alltid riktig, uansett hvem som svarer
4 # Når usikkerheten til to resultater overlapper mye, kan forskjellen være tilfeldig # Er gjennomsnittet høyere, er forskjellen sikker
4 # Å fortelle om svakheter gjør en rapport mer troverdig # Svakheter bør skjules, ellers mister leserne tilliten
5 # En studie som viser at noe ikke virker, er også viktig kunnskap # Studier uten effekt er bortkastet og trenger ikke publiseres
5 # Hvem som betaler, er et spørsmål å stille, men ikke et bevis på at studien er gal # En studie betalt av en bedrift er alltid feil`,
  K: `2 # Sett stegene for å finne et resultat med usikkerhet i rekkefølge. # Mål det samme fem ganger|Finn gjennomsnittet av målingene|Trekk den minste målingen fra den største|Del forskjellen på to|Skriv svaret som gjennomsnitt ± usikkerhet # Gjennomsnittet er det beste anslaget, og halve spredningen sier hvor sikkert det er.
4 # Ranger undersøkelsene. Den som gir **svakest** grunnlag for å si noe om alle norske 15-åringer, skal først. # En elev spør to venner i friminuttet|En klasse på 28 svarer på et skjema|500 tilfeldig valgte 15-åringer fra ett fylke svarer|5 000 tilfeldig valgte 15-åringer fra hele landet svarer # Både størrelsen og hvordan utvalget er trukket, betyr noe.`,
  Y: `2 # En vekt som alltid viser 100 g for mye, har en [systematisk|tilfeldig|presis] feil. Den kan rettes ved å [justere vekta|måle flere ganger|bytte det du veier]. # Å måle mange ganger hjelper ikke når alle målingene bommer likt.
3 # Bygder med flere storker kan ha flere fødsler, fordi store bygder har både flere hus og flere mennesker. Storkene er da [ikke årsaken|årsaken|en målefeil], men antall innbyggere er en [bakenforliggende faktor|systematisk feil|hypotese]. # Størrelsen på bygda forklarer begge deler.
4 # Tiltak A ga $12\\pm3$ og tiltak B $14\\pm3$. Verdiene [overlapper|er helt ulike|er målt feil], så forskjellen [kan være tilfeldig|er bevist|må være en regnefeil]. # A kan være alt fra 9 til 15, og B fra 11 til 17.`,
  S: [
    { n: [1, 3], sp: "Er dette en tilfeldig feil eller en systematisk feil?", k: ["Tilfeldig feil", "Systematisk feil"], t: `0 # Du trykker litt for sent på stoppeklokka noen ganger, og litt for tidlig andre ganger
0 # Et vindkast flytter papirflyet litt i noen av kastene
0 # Øyet ditt treffer litt ulikt på linjalen hver gang
0 # Vekta blafrer mellom 2,3 og 2,5 g når noen går forbi
1 # Målebåndet er strukket, så alt blir målt for kort
1 # Termometeret viser 1,5 grader for mye hele tiden
1 # Vekta ble ikke nullstilt med det tomme glasset på # Da er vekten av glasset med hver gang.
1 # Alle spirene måles fra bordet i stedet for fra jorda # Alle får med høyden på potta.`, hint: "Drar feilen alltid samme vei?" },
    { n: [2, 4], sp: "Styrker eller svekker dette tilliten til en undersøkelse?", k: ["Styrker", "Svekker"], t: `0 # Deltakerne er trukket tilfeldig fra hele befolkningen
0 # To andre grupper har gjentatt forsøket med samme svar
0 # Rapporten forteller åpent om svakheter ved metoden
0 # Resultatene er oppgitt med usikkerhet
0 # Tallene og metoden er lagt ut så alle kan sjekke
1 # Bare de som ble friske, er tatt med i tallene # Da vet vi ikke hvor mange det ikke virket for.
1 # Det finnes ingen gruppe å sammenligne med
1 # Målingene som ikke passet, er strøket uten forklaring
1 # Overskriften lover mer enn tallene viser
1 # Åtte personer deltok, og alle var i samme familie`, hint: "Ville du ha stolt mer eller mindre på svaret?" },
    { n: [3, 5], sp: "Hva er den mest fornuftige forklaringen på sammenhengen?", k: ["Det ene gir det andre", "Noe tredje forklarer begge"], t: `0 # Mer regn, og høyere vannstand i elva
0 # Høyere fart, og lengre bremselengde
0 # Flere timer i solsteken, og flere tilfeller av solbrenthet
0 # Mer salt på veien, og lavere frysepunkt for vannet der
1 # Mer issalg, og flere drukningsulykker # Varmt vær gir begge deler.
1 # Større skonummer, og bedre leseferdighet hos barn # Barna blir eldre: da vokser både føttene og ferdighetene.
1 # Flere paraplyer i gata, og flere biler med vindusviskere på # Regnet gir begge deler.
1 # Flere brannbiler ved en brann, og større skader # Store branner gir både mange brannbiler og store skader.`, hint: "Kan du tenke deg noe som ville endret begge to?" }
  ],
  I: [{ b: "usikkerhet", n: [1, 4], sp: "Hva viser blinken med spørsmålstegnet?", d: `1 # begge # nøyaktige og presise målinger # skuddene ligger tett, og midt i blinken
1 # ingen # verken nøyaktige eller presise målinger # skuddene er spredt og bommer på midten
2 # pres # presise, men ikke nøyaktige målinger # skuddene ligger tett, men på feil sted
2 # noy # nøyaktige, men ikke presise målinger # skuddene er spredt, men midt på er de riktige i gjennomsnitt` }],
  Q: `1 # Hvorfor måler vi ofte det samme flere ganger? # for å få et sikrere svar og se spredningen # for å få det svaret vi håpet på til slutt|for å gjøre rapporten lengre og bedre|for å fjerne alle feil i instrumentet # Gjennomsnittet av mange målinger påvirkes mindre av tilfeldigheter. # Hva vet du etter én måling, og hva vet du etter ti?
1 # Hvilket utvalg er best hvis du vil vite hva elevene på hele skolen mener? # 60 elever trukket tilfeldig fra alle klassene # de 60 som først kommer til kantina|alle i klassen din og to parallellklasser|de 200 som følger skolens side på nett # Alle på skolen må ha like stor sjanse for å bli spurt. # Hvem blir utelatt i hvert av forslagene?
1 # En elev får tidene 4,1 s, 4,3 s, 9,8 s og 4,2 s. Hva bør hun gjøre med 9,8 s? # sjekke hva som skjedde, og måle på nytt # stryke den uten å si noe om det|bytte den ut med 4,2 s fordi det passer|bruke bare den, siden den er størst # En måling som skiller seg ut, kan være en feil eller noe spennende. Fortell om den uansett. # Er det greit å bare fjerne tall som ikke passer?
1 # Hva er en **feilkilde**? # noe som kan gjøre målingen gal # et nettsted som sprer løgner|en person som regner dårlig|en hypotese som ikke stemmer # Det kan være trekk fra et vindu, unøyaktig utstyr eller ujevn blanding. # Tenk på noe som forstyrrer et forsøk.
1 # Hva forteller det at en søyle er oppgitt som $23\\pm2$ cm? # at den riktige verdien trolig er mellom 21 og 25 cm # at 2 av de 23 målingene var gale|at verdien er nøyaktig 23 cm hver gang|at det er målt 2 ganger # Tallet etter ± er usikkerheten. # Hva får du når du legger til 2, og når du trekker fra 2?
2 # En vekt viser 502 g, 502 g og 501 g for et lodd på 500 g. Hva er riktig? # Målingene er presise, men litt unøyaktige # Målingene er nøyaktige, men lite presise|Målingene er både spredt og gale|Målingene er perfekte, siden de er like # De ligger tett, men alle er for høye. Det tyder på en systematisk feil. # Ligger de tett? Ligger de riktig?
2 # Hvilken av studiene sier mest om hele befolkningen? # B # A|C # A er for liten. C er stor, men bare de som ville svare, er med. B har mange, og de er tilfeldig valgt. # Hvordan er deltakerne valgt? # kaffe
2 # Hva viser blinken med spørsmålstegnet? # presise målinger på feil sted # nøyaktige målinger med stor spredning|perfekte målinger|målinger uten noen feil # Skuddene ligger tett sammen, men ikke i midten. # Ligger skuddene tett? Ligger de i midten? # blinks
2 # De to diagrammene viser de samme tallene. Hvorfor ser de så ulike ut? # Den ene aksen starter ikke på null # Tallene er endret i det ene|Søylene har ulik bredde|Fargene lurer øyet til å se feil # Fra 91 til 95 blir en forskjell på 3 kjempestor på papiret. # Se på tallene nederst på aksene. # kutt
2 # En avis skriver: «8 av 10 likte det nye tyggegummiet.» Hva bør du spørre om først? # hvor mange de spurte, og hvem # hvilken smak tyggegummiet har|hva de to siste heter|hvor lenge avisen har eksistert # «8 av 10» kan være ti personer som fikk den gratis. # Hva kan skjule seg bak «8 av 10»?
2 # Når hjelper det **ikke** å måle flere ganger? # når instrumentet viser feil hver gang # når målingene er litt ulike hver gang|når du leser av litt skjevt noen ganger|når det blåser litt av og til # En systematisk feil blir med i hver eneste måling. # Hvilken feil jevner seg ikke ut?
3 # Antall solgte is og antall drukningsulykker følger hverandre. Hva er den beste forklaringen? # Varmt vær gir både mer is og mer bading # Is gjør at folk får krampe og drukner|De som ser en ulykke, trøster seg med is|Tallene er tilfeldige, for de har ingenting med hverandre å gjøre # Varmen er den bakenforliggende faktoren. # Hva gjør folk når det er varmt? # is
3 # Metode A tok $52\\pm6$ s, og metode B $47\\pm5$ s. Hva kan vi si? # Vi kan ikke være sikre på at B er raskere # B er bevist raskere, for 47 er mindre enn 52|A er raskest, for den har størst usikkerhet|Metodene tar nøyaktig like lang tid # A kan være ned mot 46, og B opp mot 52. Verdiene overlapper mye. # Hva er de laveste og høyeste verdiene for hver?
3 # Elever som spiser frokost, får litt bedre karakterer. Hvorfor viser ikke det at frokosten er årsaken? # Elever med frokost kan være ulike på andre måter også # Karakterer kan ikke måles med tall|Det er umulig å forske på mat|Frokost har ingenting å si for kroppen # Søvn, hjemmeforhold og stress kan henge sammen med begge deler. Et forsøk med tilfeldig fordeling kunne vist mer. # Hva annet kan skille dem som spiser, fra dem som ikke gjør det?
3 # Hva betyr det at et utvalg er **representativt**? # Det ligner på hele gruppen det skal si noe om # Alle i utvalget er enige med hverandre|Det er satt sammen av valgte tillitselever|Det inneholder så mange som mulig # Da kan vi si noe om alle, selv om vi bare har spurt noen. # Tenk på en god smaksprøve av en suppe som er rørt godt om.
3 # En elev skal måle hvor «fornuftig» folk er, og teller hvor fort de løper 60 meter. Hva er galt? # Målingen er ikke gyldig # Målingen er ikke presis|Utvalget er for lite|Det er en tilfeldig feil # Tiden kan måles svært nøyaktig, men den sier ingenting om fornuft. # Måler hun det hun sier at hun måler?
3 # Hvorfor er det en styrke at andre har gjentatt et forsøk med samme resultat? # Da er det mindre sjanse for tilfeldigheter og feil # Da er resultatet riktig for alltid|Da trenger ingen lese den første rapporten|Da blir usikkerheten nøyaktig null # Særlig når andre bruker annet utstyr og andre deltakere. # Hva kunne ha gått galt hos den første gruppen?
4 # En studie viser at de som drikker rødvin, lever lenger. De som drakk rødvin, hadde også høyere inntekt. Hva er mest fornuftig å tenke? # Inntekten kan forklare hele eller deler av forskjellen # Rødvin er en medisin som burde gis gratis|Høy inntekt får man av å drikke rødvin|Studien er løgn fra ende til annen # God råd henger sammen med bedre helse på mange måter. Forskerne må sammenligne folk med lik inntekt. # Er det flere ting som skiller gruppene?
4 # Forskere tester en hodepinetablett på 200 personer. Halvparten får juksetablett. Etter en time er 70 % bedre med medisin og 55 % med juksetablett. Hva viser det? # Medisinen virker for noen, men mye går over uansett # Medisinen er ubrukelig, siden juksetabletten også hjalp|Medisinen virker for 70 % av alle som får vondt i hodet|Juksetabletten inneholdt nok litt medisin # Forskjellen på 15 prosentpoeng er det medisinen gjør. Resten er forventning og tid. # Hva ville skjedd uten medisin?
4 # Et firma tester sin egen hudkrem på 20 ansatte og skriver «klinisk testet». Hvilke svakheter ser du? # utvalget er lite|de ansatte kan ønske et godt resultat|ingen gruppe uten krem å sammenligne med # kremen er testet på mennesker|resultatet er skrevet ned # Uttrykket «klinisk testet» sier ikke hva testen viste. # Tenk på hvem, hvor mange og sammenlignet med hva.
4 # En forsker får en verdi langt utenfor de andre. Hva er den beste praksisen? # Oppgi den, undersøk årsaken og vis resultatet med og uten # Slett den, for den ødelegger gjennomsnittet for alle de andre tallene|Behold den, men skriv ikke noe om at den skiller seg ut fra resten|Rett den til gjennomsnittet, så blir grafen penere og lettere å lese # Åpenhet gjør at andre kan vurdere valget. Noen store oppdagelser startet med et tall som ikke passet. # Hva ville du likt å vite hvis du leste rapporten?
4 # Hvorfor sier forskere sjelden at noe er «bevist»? # Nye data kan alltid gi en bedre forklaring # De er redde for å bli saksøkt av andre|De vet egentlig ikke hva de holder på med|Ordet er forbudt i vitenskapelige rapporter # Kunnskap kan likevel være svært sikker, som at jorda går rundt sola. # Kan noen ha undersøkt alle tenkelige tilfeller?
5 # En app hevder at brukerne øker konsentrasjonen med 40 % på en måned. Bare de som fullførte måneden, er med i tallene. Halvparten sluttet. Hva er problemet? # De som ikke hadde nytte av den, falt trolig fra # En måned er for lenge til å måle konsentrasjon|Tallet 40 er for rundt til å være ekte|Apper kan ikke brukes i forskning # Når de misfornøyde forsvinner, ser snittet av resten kunstig bra ut. # Hvem slutter å bruke en app?
5 # En studie tester 20 ulike matvarer mot kviser. Én av dem, tomat, ser ut til å hjelpe. Hvorfor bør vi vente med å tro på det? # Tester du mange ting, slår noen til ved en tilfeldighet # Tomater inneholder ikke noe som påvirker huden|Det er for få matvarer til å si noe|Kviser kan ikke måles # Kaster du 20 terninger, får du nok noen seksere. Funnet må testes på nytt, bare med tomat. # Hva skjer hvis du prøver lykken 20 ganger?
5 # Gjennomsnittet i to klasser er det samme på en prøve. Klasse A har fra 38 til 42 poeng, klasse B fra 12 til 60. Hva forteller det? # Spredningen gir viktig informasjon som snittet skjuler # Klassene er like, siden snittet er det samme|Klasse B er flinkest, for den har den beste eleven|Det må være regnet feil i en av klassene # Læreren i B trenger både ekstra hjelp til noen og større utfordringer til andre. # Hva ser du ikke når du bare får gjennomsnittet?
5 # To forskergrupper får ulikt svar på det samme spørsmålet. Hva er det **første** de bør gjøre? # sammenligne metodene for å finne forskjeller # stemme over hvilket svar som er riktig|velge svaret fra den mest kjente gruppen|regne snittet av de to svarene og stoppe der # Ofte er det en detalj i metoden eller utvalget som forklarer uenigheten. Da lærer alle noe nytt. # Hva kan være ulikt når svarene er ulike?`,
  X: [
    [2.4, 1, 5, (r, n) => {
      const M = r.av([["hvor langt papirflyet flyr", "cm", 380, 520, 20], ["svingetiden til pendelen", "ms", 1400, 1900, 20], ["pulsen etter trappeløp", "slag i minuttet", 120, 160, 4], ["høyden på karsen", "mm", 48, 84, 2], ["hvor høyt ballen spretter", "cm", 60, 98, 2]]), m = r.hel(M[2] / M[4], M[3] / M[4]) * M[4], u = r.hel(1, 4) * M[4], a = r.bland([-u, u, 0, ...r.av([[-1, 1], [0, 0]]).map(x => x * M[4] * (u > M[4] ? 1 : 0))]), d = a.map(x => m + x), S = d.reduce((x, y) => x + y, 0);
      const fig = F.tabell([["Måling", ...d.map((_, i) => String(i + 1))], [M[1] === "slag i minuttet" ? "puls" : M[1], ...d.map(x => tall(x))]]), hode = `Elevene måler ${M[0]} fem ganger.\n\n`;
      if (n < 3 && r.sjanse(.55)) return rt({ sp: hode + "Hva er **gjennomsnittet**?", fig, svar: m, enhet: M[1], t: "Legg sammen alle målingene og del på antallet.", l: [`\\frac{${d.join("+")}}{5}`, `=\\frac{${S}}{5}=${m}`], hint: "Summen delt på antall målinger." });
      if (n < 4) return rt({ sp: hode + "Hva er **usikkerheten**, regnet som halve avstanden mellom største og minste måling?", fig, svar: u, enhet: M[1], t: "Finn den største og den minste målingen, og del forskjellen på to.", l: [`\\frac{${m + u}-${m - u}}{2}=${u}`], etter: `Resultatet skrives ${tall(m)} ± ${tall(u)} ${M[1]}.`, hint: "Største minus minste, delt på to." });
      const pr = rund(u / m * 100, 1); if (r.sjanse(.5)) return rt({ sp: hode + "Hvor stor er usikkerheten i **prosent** av gjennomsnittet? Rund av til én desimal.", fig, svar: pr, tol: .06, enhet: "%", t: "Finn gjennomsnitt og usikkerhet først. Del så usikkerheten på gjennomsnittet.", l: [`\\frac{${S}}{5}=${m}`, `\\frac{${m + u}-${m - u}}{2}=${u}`, `\\frac{${u}}{${m}}\\cdot100\\,\\%\\approx${tall(pr)}\\,\\%`], hint: "Du trenger både gjennomsnittet og usikkerheten." });
      const s = `${tall(m)} ± ${tall(u)}`; return { type: "valg", sp: hode + `Hvordan bør resultatet skrives? Svaret er i ${M[1]}.`, fig, svar: s, feil: [`${tall(m)} ± ${tall(2 * u)}`, `${tall(m + u)} ± ${tall(u)}`, `${tall(d[0])} ± ${tall(u)}`].filter((x, i, l) => x !== s && l.indexOf(x) === i), losning: `Gjennomsnittet er ${tall(m)}, og halve avstanden mellom ${tall(m + u)} og ${tall(m - u)} er ${tall(u)}.`, hint: "Først gjennomsnittet, så halve spredningen." };
    }],
    [1.3, 3, 5, (r, n) => { const a = r.hel(20, 60), u = r.hel(2, 5), v = r.hel(2, 5), over = r.sjanse(.5), b = a + (over ? r.hel(1, u + v - 2) : u + v + r.hel(2, 9)), hv = r.av([["Gjødsel A", "Gjødsel B", "cm"], ["Såpe A", "Såpe B", "% av flekken borte"], ["Batteri A", "Batteri B", "timer"], ["Sovemiljø A", "Sovemiljø B", "minutter før de sovnet"]]), [A, B] = [[a - u, a + u], [b - v, b + v]], svar = over ? "Forskjellen kan være tilfeldig" : "Det er trolig en ekte forskjell"; return { type: "valg", sp: `${hv[0]} ga ${a} ± ${u}, og ${hv[1].toLowerCase()} ga ${b} ± ${v} (${hv[2]}).\n\nHva er den beste konklusjonen?`, valg: ["Forskjellen kan være tilfeldig", "Det er trolig en ekte forskjell", "Målingene må være gale"], svar, losning: [{ t: `${hv[0]} går fra ${A[0]} til ${A[1]}, og ${hv[1].toLowerCase()} går fra ${B[0]} til ${B[1]}. ${over ? "Områdene overlapper, så vi kan ikke være sikre på hvem som er best." : "Områdene overlapper ikke, så forskjellen er større enn usikkerheten."}`, f: F.tallinje({ fra: Math.floor((A[0] - 2) / 5) * 5, til: Math.ceil((B[1] + 2) / 5) * 5, steg: 1, vis: 5, hopp: [[A[0], A[1], "A", "bla"], [B[0], B[1], "B", "oransje"]] }) }], hint: "Regn ut den laveste og den høyeste verdien for begge. Møtes de?" }; }]
  ]
});

/* ============================== BRUKE OG VURDERE MODELLER ============================== */
// Smittemodell: s mottakelige, i smittede, r friske. R0 er hvor mange én smitter i starten
const smitteRad = (R0, dager = 100, g = .1) => { let s = .99, i = .01, l = []; for (let d = 0; d <= dager; d++) { l.push(i * 100); for (let k = 0; k < 10; k++) { const ny1 = R0 * g * s * i / 10, ut = g * i / 10; s -= ny1; i += ny1 - ut; } } return l; };
const smitteF = R0 => { const l = smitteRad(R0); return x => { const a = Math.max(0, Math.min(99, Math.floor(x))); return l[a] + (l[a + 1] - l[a]) * Math.min(1, Math.max(0, x - a)); }; };
FIG.m10vekst = () => F.graf({ x: [0, 8], y: [0, 300], steg: 1, stegY: 50, h: 260, xnavn: "dager", ynavn: "antall", f: [{ f: x => 1 + 20 * x, farge: "bla", navn: "A", navnX: 7 }, { f: x => 2 ** x, farge: "oransje", navn: "B", navnX: 6.8 }] });
FIG.m10smitte = () => F.graf({ x: [0, 100], y: [0, 40], steg: 10, stegY: 10, h: 250, xnavn: "dager", ynavn: "% syke", f: [{ f: smitteF(3), farge: "rod", navn: "A", navnX: 38 }, { f: smitteF(1.6), farge: "bla", navn: "B", navnX: 66 }] });
FIG.m10halv = () => F.graf({ x: [0, 25], y: [0, 100], steg: 5, stegY: 25, h: 240, xnavn: "timer", ynavn: "mg", f: [{ f: x => 100 * .5 ** (x / 5), farge: "lilla" }], punkt: [[0, 100], [5, 50], [10, 25], [15, 12.5], [20, 6.25]].map(([x, y]) => ({ x, y, farge: "lilla" })) });
FIG.m10ring = () => F.flyt(["Still et spørsmål til modellen", "La modellen forutsi et tall", "Mål i virkeligheten", "Sammenlign, og forbedre modellen"], { ring: true });
FIG.m10kasse = () => F.graf({ x: [0, 10], y: [0, 60], steg: 1, stegY: 10, h: 250, xnavn: "uker", ynavn: "cm", f: [{ f: x => 5 + 5 * x, farge: "bla" }], punkt: [[1, 9.6], [2, 15.3], [3, 20.2], [4, 24.7], [5, 29.4], [6, 32.5], [7, 34], [8, 34.6]].map(([x, y]) => ({ x, y, farge: "oransje" })) });
lag({
  id: "nf10-modellbruk", kap: "Slik blir kunnskap til", navn: "Bruke og bedømme modeller", ikon: "🧮", om: "Vekst, halvering, smitte og rovdyr: regn med modeller, og vær ærlig om hva de ikke kan.",
  forklar: () => [
    { t: "Hvor mange blir syke neste uke? Hvor mye medisin er igjen i kroppen etter ti timer? Hvor mange harer tåler en øy? Ingen kan måle framtida, men vi kan **regne med en modell**: en forenkling som tar med det viktigste og lar resten ligge." },
    { t: "To modeller går igjen overalt. I **lineær** vekst legges det til *like mye* hver gang. I **eksponentiell** vekst ganges det med *det samme tallet* hver gang. A øker med 20 om dagen, B dobles. Se hvem som vinner til slutt!", f: FIG.m10vekst() },
    { t: "Doblingen på åtte dager, steg for steg. Merk at den siste dagen alene gir like mye som alle de andre til sammen.", f: F.steg([["1\\cdot2=2", "dag 1"], ["1\\cdot2\\cdot2=2^2=4", "dag 2"], ["2^8=256", "dag 8"], ["256-128=128", "så mange kom bare på dag 8"]]) },
    { t: "Det går også andre veien. **Halveringstid** er tiden til halvparten er igjen. Er halveringstiden 5 timer, blir 100 mg til 50 mg, så 25 mg, så 12,5 mg. Det blir aldri helt null, men til slutt er det så lite at det ikke betyr noe.", f: FIG.m10halv() },
    { t: "Ingen vekst varer evig. Her er en modell av harer og gauper. Prøv: Start med mange gauper, så med få. Hvem når toppen først? Når harene blir færre, får gaupene mindre mat, og da kan harene øke igjen. Slike **tilbakekoblinger** gjør at systemer svinger.", f: F.sim("rovdyrbytte") },
    { t: "En **smittemodell** deler folk i tre: de som kan bli smittet, de som er syke, og de som er friske igjen. Uten tiltak (A) blir toppen høy og kommer tidlig. Halveres smitten (B), blir den lavere og kommer senere, så sykehusene får tid. Modellen hjelper folk å velge, men den velger ikke for dem.", f: FIG.m10smitte() },
    { t: "Hva er **styrken** og hva er **begrensningen**? Smittemodellen viser formen på kurven godt. Men den regner som om alle møter hverandre like mye, og det gjør vi ikke. Si alltid begge deler, og hvor modellen gjelder." },
    { t: "Her følger planten linja de første ukene. Så flater den ut, for potta er full av røtter. Modellen er god *der den er prøvd*, og dårlig utenfor. Avviket er ikke en skam, men et spor: Hva har vi ikke tatt med?", f: FIG.m10kasse() },
    { t: "**Husk:** En modell skal ikke være lik virkeligheten, den skal være *nyttig*. Bruk den til å forutsi, mål etterpå, og forbedre. Uenighet mellom modell og måling er der ny kunnskap begynner.", f: FIG.m10ring() }
  ],
  B: `1 # modell # en forenkling som tar med det viktigste
1 # lineær vekst # det legges til like mye hver gang
1 # simulering # en datamaskin regner ut hva modellen sier, steg for steg
2 # eksponentiell vekst # det ganges med det samme tallet hver gang
2 # halveringstid # tiden til halvparten er igjen
2 # bæreevne # så mange dyr et område kan fø over tid
3 # tilbakekobling # når resultatet av noe virker tilbake på årsaken
3 # gyldighetsområde # der modellen er prøvd og passer
3 # parameter # et tall i modellen som du kan stille på
4 # avvik # forskjellen mellom det modellen sier og det du måler
4 # antakelse # noe modellen regner som sant uten å undersøke det
4 # ekstrapolere # å bruke modellen utenfor det som er målt`,
  P: `1 # En modell er en forenkling # En modell må være helt lik virkeligheten for å være nyttig
2 # Eksponentiell vekst kan starte sakte og likevel bli enorm # Lineær vekst tar alltid igjen eksponentiell vekst til slutt
2 # Etter to halveringstider er en firedel igjen # Etter to halveringstider er alt borte
3 # Avvik mellom modell og måling kan gi ny kunnskap # Når målingene avviker, må målingene endres så de passer
3 # Den samme modellen kan være god til én ting og dårlig til en annen # En modell er enten riktig eller gal
4 # Alle modeller bygger på antakelser som bør nevnes # En datamodell er uten antakelser fordi den er regnet på en maskin
4 # En modell bør prøves på data den ikke er laget av # En modell som passer med gamle tall, passer sikkert i framtida også
5 # Usikkerheten øker jo lenger utenfor målingene du bruker modellen # Modellen er like sikker om hundre år som i morgen
5 # Når mange ulike modeller gir samme svar, blir vi tryggere på det # Spriker modellene, er alle sammen verdiløse`,
  K: `2 # Sett stegene i arbeidet med en modell i rekkefølge. # Bestem hva modellen skal brukes til|Velg det viktigste som må være med|La modellen forutsi et resultat|Mål det samme i virkeligheten|Endre modellen ut fra avviket # Modellen skal prøves mot noe nytt, ikke bare passe med det du visste.
3 # Et tilfelle blir til mange. Sett dagene i riktig rekkefølge når antallet dobles hver dag. # 1 syk|2 syke|4 syke|8 syke|16 syke # Hver dag ganges antallet med to.
4 # Følg svingningen i modellen med harer og gauper. # Det er få gauper, og harene blir flere|Gaupene får mye mat og blir flere|Så mange gauper spiser at harene blir færre|Gaupene får lite mat og blir færre|Med få gauper kan harene øke igjen # Toppen for gaupene kommer etter toppen for harene.`,
  Y: `2 # Øker noe med 5 cm hver uke, er veksten [lineær|eksponentiell|negativ]. Blir det 1,5 ganger så stort hver uke, er den [eksponentiell|lineær|konstant]. # Legge til er lineært. Gange er eksponentielt.
3 # Er halveringstiden 6 timer, er det etter 12 timer igjen [en firedel|halvparten|ingenting], og etter 18 timer [en åttedel|en seksdel|en tredel]. # Halver én gang for hver halveringstid.
4 # En værmodell er best på [kort|lang|uendelig] sikt, fordi små [feil i målingene|skyer|byer] vokser for hvert steg i utregningen. # Derfor oppgis langtidsvarsel med stor usikkerhet.`,
  S: [
    { n: [1, 3], sp: "Passer en lineær eller en eksponentiell modell best?", k: ["Lineær", "Eksponentiell"], t: `0 # Du sparer 200 kr hver måned
0 # Et stearinlys blir 2 cm kortere hver time
0 # Regnmåleren stiger 3 mm hver time i jevnt regn
0 # En bil kjører 80 km hver time
1 # Bakterier som deler seg i to hver halvtime
1 # En video der hver seer sender den til tre nye
1 # Medisin i kroppen der halvparten forsvinner hver sjette time # Halvering er også eksponentielt, bare nedover.
1 # Alger som dekker dobbelt så mye av vannet hver uke`, hint: "Legges det til like mye, eller ganges det med det samme tallet?" },
    { n: [2, 5], sp: "En modell viser hvordan smitte sprer seg. Er dette en styrke eller en begrensning?", k: ["Styrke", "Begrensning"], t: `0 # Den viser at små endringer i smitten gir store utslag
0 # Vi kan prøve tiltak på skjermen uten å skade noen
0 # Den gir et anslag på når toppen kommer
0 # Vi kan sammenligne ulike valg før vi bestemmer oss
1 # Den regner som om alle møter like mange mennesker
1 # Den vet ikke om folk endrer oppførsel når de leser nyhetene
1 # Et lite avvik i starttallet blir stort etter mange uker
1 # Den skiller ikke mellom unge og gamle
1 # Den sier ikke hvilket tiltak som er riktig å velge # Det må folk avgjøre, ut fra både tall og verdier.`, hint: "Hjelper det oss å forstå, eller er det noe modellen ikke får med seg?" }
  ],
  I: [{ b: "modeller", n: [2, 5], sp: "Hvilken atommodell har fått et spørsmålstegn?", d: `2 # dalton # Daltons kulemodell # viser atomer som massive kuler uten deler inni
2 # thomson # Thomsons modell # har elektroner spredt inni en positiv masse
3 # rutherford # Rutherfords modell # har en liten, tung kjerne med elektroner rundt
3 # bohr # Bohrs skallmodell # har elektroner i bestemte skall rundt kjernen
4 # sky # elektronskymodellen # viser hvor det er mest sannsynlig å finne elektronene` }],
  Q: `1 # Hvorfor bruker vi modeller når virkeligheten finnes? # Vi kan prøve ting som er for store, for farlige eller for langsomme # Virkeligheten kan ikke måles eller observeres av mennesker|Modeller er mer nøyaktige enn målinger|Det er lettere enn å tenke selv # Ingen kan prøve ut en flom i en ekte by for å se hva som skjer. # Kan du teste en flom på ordentlig?
1 # Antall alger dobles hver uke. Det er 3 kg nå. Hvor mye er det om **to** uker? # 12 kg # 6 kg|9 kg|5 kg # Etter én uke 6 kg, etter to uker 12 kg. # Doble to ganger.
1 # Hvilken graf viser det som øker med **like mye** hver dag? # A # B|begge to|ingen av dem # A er en rett linje. Den legger til 20 hver dag. # Hvilken er en rett linje? # m10vekst
1 # Hva er riktig om en god modell? # Den tar med det viktigste for spørsmålet # Den er lik virkeligheten i alle detaljer|Den er alltid laget på en datamaskin|Den gir alltid det svaret vi ønsker # Et T-banekart er nyttig, enda det ikke viser avstandene riktig. # Hva ville skjedd om modellen tok med alt?
2 # Hvor lang er halveringstiden i grafen? # 5 timer # 10 timer|25 timer|2,5 timer # Etter 5 timer er 100 mg blitt 50 mg. # Når er mengden halvert? # m10halv
2 # Hvor mye medisin er igjen etter **15 timer** ifølge grafen? # 12,5 mg # 25 mg|33 mg|0 mg # Det er tre halveringer: 100, 50, 25, 12,5. # Hvor mange halveringer er det på 15 timer? # m10halv
2 # Hva viser kurve B sammenlignet med A? # Toppen er lavere og kommer senere # Alle blir friske med en gang|Flere er syke på det verste|Smitten starter på nytt hver dag # Mindre smitte sprer sykdommen over lengre tid. # Hvor høy er toppen, og når kommer den? # m10smitte
2 # Hva betyr **bæreevne**? # hvor mange dyr området kan fø over tid # hvor mye vekt et dyr kan bære|hvor mange unger et dyr får|hvor langt dyret kan gå på en dag # Når bestanden er nær bæreevnen, blir det trangt om mat og plass. # Hva begrenser antallet harer på en øy?
3 # Hvorfor følger ikke målingene linja etter uke 5? # Noe modellen ikke har med, bremser veksten # Målingene er slurvete mot slutten|Planten har begynt å krympe|En linje kan aldri passe til planter # Plass, næring eller lys kan være brukt opp. Modellen gjelder bare den første tiden. # Hva kan bli for lite av i en potte? # m10kasse
3 # Hva er den beste testen på om en modell er god? # Den forutsier riktig noe som ikke er målt ennå # Den passer med tallene den ble laget av|Den har mange parametre og lange formler|Den er laget av en kjent forsker # Hvem som helst kan tilpasse en kurve til tall som alt er kjent. # Hva er vanskeligst å jukse til?
3 # En modell sier at bestanden av harer blir 800. Tellingen viser 640. Hva bør forskerne gjøre? # lete etter det modellen ikke har med # endre tellingen til 800|si at naturen tok feil|slutte å bruke modeller for alltid # Kanskje sykdom, en hard vinter eller mer jakt. Avviket peker på noe viktig. # Er avviket en feil eller et spor?
3 # Hvorfor svinger antallet gauper *etter* antallet harer i modellen? # Gaupene trenger tid på å få unger når maten øker # Gaupene ser ikke harene før de er mange|Harene bestemmer når gaupene skal pare seg|Det er en feil i modellen # Mer mat i år gir flere unger neste år. Derfor kommer gaupetoppen senere. # Hva må skje før det blir flere gauper?
3 # En modell av solsystemet i klasserommet viser planetene som baller i riktig rekkefølge. Hva er en **begrensning**? # Avstandene er ikke riktige i forhold til størrelsene # Den viser hvilken planet som er nærmest sola|Den viser at planetene er runde|Den kan stå i et klasserom # Var jorda en ball på 10 cm, måtte Neptun ligget flere titalls kilometer unna. # Hva er umulig å få riktig samtidig?
4 # En modell passer perfekt med ti år gamle målinger. Hva bør du likevel spørre om? # Passer den også med nye målinger den ikke er laget av? # Hvor mange farger er det i grafen?|Er den laget på en rask datamaskin?|Har den et kort og fint navn? # Med nok parametre kan man treffe alle gamle tall og likevel ta feil om framtida. # Hva skjer hvis modellen bare er tilpasset?
4 # Klimaforskere kjører mange modeller med ulike antakelser. Hva forteller **spredningen** i svarene? # hvor usikkert svaret er # at alle modellene er feil|hvilken modell som er riktig|at vi ikke vet noe om klimaet # Når modellene spriker, vet vi at en antakelse betyr mye. Når de er enige, er vi tryggere. # Hva betyr det når ti ulike svar ligger nær hverandre?
4 # Hva er forskjellen på en **antakelse** og et **resultat**? # Antakelsen legges inn, resultatet kommer ut # Antakelsen er gal, resultatet er riktig|Resultatet legges inn før antakelsen|Det er to navn på det samme # Er antakelsen gal, blir resultatet galt, selv om regningen er riktig. # Hva kommer først inn i modellen?
4 # Et modellkart over en by viser ikke høydeforskjeller. Når er det **verst**? # når du skal planlegge vannrør # når du skal finne nærmeste kino|når du skal vise hvor skolen ligger|når du skal telle antall broer # Vann renner nedover. Da må høydene være med. # Hva trenger høyden for å virke?
4 # En kommune skal bruke en modell til å avgjøre om en bru er trygg. Hva er det viktigste kravet? # at usikkerheten er oppgitt og tatt hensyn til # at modellen er den nyeste som finnes|at modellen er enklest mulig å forstå|at modellen gir det rimeligste svaret # Er svaret 90 ± 20 tonn, må brua tåle at den er 70. # Hva skjer hvis modellen bommer litt?
5 # En smittemodell sier at 1 av 100 blir innlagt. I virkeligheten ble 1 av 200 innlagt. Hvorfor kan begge tallene være riktige? # Folk tok forholdsregler fordi de hørte om modellen # Modellen regnet i en annen valuta|Virkeligheten var kortere enn modellen|Målingene var hemmelige # En modell om mennesker kan endre det den handler om. Da er den ikke feil, den har virket. # Hva gjør folk når de får høre hva som kan skje?
5 # To modeller forklarer de samme målingene like godt. Den ene har 3 parametre, den andre 14. Hvilken bør du velge først? # den med 3, for den er lettere å motbevise # den med 14, for den er mer nøyaktig|den som er laget sist|begge er like dårlige # Færre deler betyr færre måter å tilpasse seg på. Får du senere bruk for flere, kan du legge dem til. # Hvilken er det lettest å vise at er gal?
5 # Modellen «alle elever går 1,2 m/s» forutsier når skolen er tom ved brannøvelse. Hva er den viktigste svakheten? # Trengsel i dører er ikke med # Elever går ikke nøyaktig 1,2 m/s|Klokka kan vise litt feil|Skolen har flere etasjer enn modellen # Den største forsinkelsen er køen, og den kommer ikke fram i det hele tatt. # Hva tar egentlig tid når mange skal ut samtidig?
5 # En nettside lover at modellen deres vet hvordan været blir på dagen om 14 måneder. Hva er den beste innvendingen? # Små feil i starten vokser for hvert steg # Datamaskinene er ikke raske nok ennå|Været følger ingen lover i naturen|Ingen har prøvd å varsle så langt fram # Selv svært gode målinger har små feil, og etter ti til femten dager har de tatt over. # Hva skjer med en liten feil som regnes videre tusen ganger?`,
  X: [
    [2, 1, 5, (r, n) => {
      if (n < 3 && r.sjanse(.5)) { const a = r.hel(2, 20) * 5, k = r.av([2, 3, 4, 5, 10]), t = r.hel(3, 9), x = r.av([["Et tre er", "cm høyt og vokser", "cm hver uke", "uker", "cm"], ["En snøfonn er", "cm tykk og øker med", "cm hver time", "timer", "cm"], ["En sparegris har", "kr og får", "kr hver uke", "uker", "kr"]]); return rt({ sp: `${x[0]} ${a} ${x[1]} ${k} ${x[2]}.\n\nHva sier den lineære modellen etter **${t} ${x[3]}**?`, svar: a + k * t, enhet: x[4], t: "Start, og legg til like mye hver gang.", l: [`${a}+${k}\\cdot${t}=${a + k * t}`], hint: "Legg til det samme tallet for hver gang." }); }
      if (r.sjanse(.5)) { const a = r.av([3, 5, 10, 20, 50, 100]), t = r.hel(2, n < 4 ? 4 : 6), s = a * 2 ** t, x = r.av([["bakterier", "hver halvtime", t => `${tall(t / 2)} timer`], ["seere", "hver dag", t => `${t} dager`], ["kaniner", "hvert år", t => `${t} år`]]); return rt({ sp: `En modell sier at antallet ${x[0]} **dobles** ${x[1]}. Nå er det ${a}.\n\nHvor mange sier modellen det er om ${x[2](t)}?`, svar: s, t: "Gang med 2 for hver dobling.", l: [`${a}\\cdot2^{${t}}`, `=${a}\\cdot${2 ** t}=${tall(s)}`], hint: `Hvor mange doblinger blir det på ${x[2](t)}?` }); }
      const T = r.av([2, 3, 4, 6, 8, 12, 24]), g = r.hel(1, n < 4 ? 3 : 5), m0 = r.av([80, 160, 240, 320, 400, 640]), s = m0 / 2 ** g; return rt({ sp: `En medisin har en halveringstid på **${T} timer**. Det er ${m0} mg i kroppen.\n\nHvor mye sier modellen er igjen etter **${T * g} timer**?`, svar: s, enhet: "mg", tol: .06, t: `På ${T * g} timer blir det $${T * g}:${T}=${g}$ halveringer. Mengden halveres hver gang.`, l: [`${m0}\\cdot\\frac{1}{2}^{${g}}`.replace("\\frac{1}{2}^", "\\left(\\frac{1}{2}\\right)^"), `=${tall(s)}\\text{ mg}`], hint: "Hvor mange halveringstider går det på den tiden?" });
    }],
    [1.3, 3, 5, (r, n) => {
      const mod = r.av([80, 120, 150, 200, 240, 400]), p = r.av([-20, -15, -10, -5, 5, 10, 15, 20, 25]), maal = mod * (1 + p / 100), hva = r.av([["Bestanden av harer", "harer"], ["Antall besøkende", "personer"], ["Avlingen", "tonn"]]), stor = Math.abs(p);
      return rt({ sp: `${hva[0]} ble ${tall(mod)} ${hva[1]} ifølge modellen. Målingen viste ${tall(maal)} ${hva[1]}.\n\nHvor stort er **avviket i prosent** av det modellen sa?`, svar: stor, enhet: "%", t: "Finn forskjellen, og del på det modellen sa.", l: [`${tall(Math.max(maal, mod))}-${tall(Math.min(maal, mod))}=${tall(Math.abs(maal - mod))}`, `\\frac{${tall(Math.abs(maal - mod))}}{${tall(mod)}}\\cdot100\\,\\%=${stor}\\,\\%`], etter: p > 0 ? "Modellen sa for lite. Hva kan ha gitt mer enn ventet?" : "Modellen sa for mye. Hva kan ha bremset?", hint: "Forskjellen delt på det modellen sa, ganger hundre." });
    }],
    [1.2, 2, 5, r => { const G = [5, 10, 15, 20, 25, 30, 35, 40], g = r.av(G), start = r.av(G.filter(x => Math.abs(x - g) > 9)), v = SIM.rovdyrbytte.verdi({ harer: 100, gauper: g }), kan = []; for (let h = 20; h <= 200; h += 10) if (SIM.rovdyrbytte.verdi({ harer: h, gauper: g }).flestHarer >= 150) kan.push(h); if (!kan.length) kan.push(200); const m = kan[0], ser = SIM.rovdyrbytte.verdi({ harer: m, gauper: g }).flestHarer; return { type: "sim", sp: `Still inn modellen med ${g} gauper ved start, og finn et antall harer som gir **minst 150 harer** på det meste.`, sim: "rovdyrbytte", start: { harer: 60, gauper: start }, maal: { gauper: [g, g], flestHarer: [150, 1e4] }, riktige: { harer: m, gauper: g }, hint: "Still inn gaupene først. Prøv deg så fram med harene.", losning: `Med ${g} gauper må det være omtrent ${m} harer ved start. Da blir det på det meste ${tall(ser)} harer. Modellen lar deg prøve ut noe som ville tatt mange år i skogen.` }; }]
  ]
});

/* ============================== DAGSAKTUELL FORSKNING ============================== */
FIG.fsirkel = () => F.flyt(["Spørsmål", "Metode og data", "Tolkning", "Fagfellevurdering", "Publisering", "Andre prøver å gjenta"], { ring: true });
FIG.fark = () => F.tabell([["Kilde", "Hvem skriver?", "Styrke", "Svakhet"], ["Fagtidsskrift", "forskerne selv", "kontrollert av andre", "vanskelig språk"], ["Forskningsside", "journalister", "lett å lese", "forenkler"], ["Nyhetsoverskrift", "redaksjonen", "raskt ute", "kan overdrive"], ["Sosiale medier", "hvem som helst", "når mange", "ingen kontroll"]]);
FIG.fkryss = () => F.sankey ? F.soyler([["Feil", 10], ["Usikkert", 30], ["Bekreftet", 60]], { over: true, enhet: "%" }) : "";
lag({
  id: "nf10-forskning", kap: "Slik blir kunnskap til", navn: "Forskning akkurat nå", ikon: "🔬", om: "Slik blir ny kunnskap til: samarbeid, tvil, kontroll og funn fra 2020-tallet.",
  forklar: () => [
    { t: "I 2025 begynte leger å behandle en alvorlig sykdom ved å redigere gener i kroppen. Dypt nede i isen på Sydpolen fanger et teleskop partikler fra fjerne galakser. Vaksiner mot livmorhalskreft gjør nå at unge kvinner nesten ikke får sykdommen lenger. Hvordan blir slike funn til?" },
    { t: "Forskning går i **ring**, ikke i en rett linje. Et funn blir gransket av andre eksperter før det blir publisert. Det kalles **fagfellevurdering**. Så prøver andre å gjenta det. Holder det stand, blir det en del av det vi vet. Gjør det ikke det, må vi tenke på nytt.", f: FIG.fsirkel() },
    { t: "Nesten alt gjøres sammen. IceCube-observatoriet på Sydpolen har hundrevis av forskere fra mange land. De fikk **Nobelprisen i fysikk 2026** for å ha funnet svært energirike nøytrinoer, partikler som flyr gjennom nesten alt. Trykk deg rundt i spekteret forskere bruker til å studere himmelen.", f: F.bilde("romteleskop", { utforsk: true }) },
    { t: "Ny kunnskap bygger på gammel, også på ting som virket ubrukelige. Forskere fant på 2000-tallet et forsvar hos **bakterier** som klipper i DNA fra virus. Det ble til genverktøyet **CRISPR**, som fikk Nobelprisen i kjemi i 2020. Ingen visste på forhånd at bakterieforskning skulle bli til medisin.", f: F.bilde("crispr", { navn: true }) },
    { t: "**Tvil er en styrke.** Forskere leter etter feil i hverandres arbeid. Det betyr ikke at alt er like usikkert. Forskjellen er *hvor mange som har testet det*: at jorda går rundt sola, er prøvd tusenvis av ganger. Et ferskt funn fra ett laboratorium er et spennende spørsmål, ikke et svar." },
    { t: "**Kunstig intelligens** er blitt et verktøy. Nobelprisen i kjemi 2024 gikk blant annet til AlphaFold, som forutsier hvordan proteiner folder seg. Datamaskinen foreslår, men mennesker må fortsatt måle om forslaget stemmer, og stå for det som blir publisert." },
    { t: "**Vær kritisk som en forsker.** Les ikke bare overskriften. Finn den opprinnelige kilden, se etter hvor mange som er undersøkt, hvem som betaler, og om andre har funnet det samme. Er noe «bevist» i én artikkel, har journalisten gjort en liten jobb for dårlig.", f: FIG.fark() },
    { t: "**Husk:** Kunnskap vokser når mennesker samarbeider, tviler og prøver igjen. Hver oppdagelse åpner nye spørsmål. Forskningen er ikke ferdig, og ditt spørsmål kan bli det neste." }
  ],
  B: `1 # fagfellevurdering # andre eksperter gransker arbeidet før det blir publisert
1 # samarbeid # at mange forskere deler på arbeidet og ideene
2 # hypotese # et forslag til svar som kan prøves
2 # reproduserbar # at andre får det samme når de gjør det samme
2 # forskningsetikk # reglene som beskytter mennesker, dyr og sannhet i forskning
3 # interessekonflikt # når noen tjener på at svaret blir et bestemt
3 # fagtidsskrift # et blad der forskere publiserer arbeidet sitt
3 # forhåndspublisering # et utkast som er lagt ut før andre har vurdert det
4 # paradigmeskifte # når hele måten å forstå noe på, blir byttet ut
4 # metaanalyse # en undersøkelse som slår sammen mange andre undersøkelser
4 # grunnforskning # å søke kunnskap uten å vite hva den kan brukes til`,
  P: `1 # Forskere sjekker arbeidet til hverandre # Et funn er sikkert når det står på trykk første gang
2 # Et ferskt funn må gjentas av andre før vi kan stole godt på det # Nye funn er alltid riktigere enn gamle
2 # Forskere som finner en feil, hjelper kunnskapen framover # Å finne feil i andres arbeid er uhøflig og bør unngås
3 # At noe er usikkert, betyr ikke at alt er like usikkert # Siden forskere kan ta feil, er én mening like god som en annen
3 # En forklaring med mange tester bak seg veier tyngre # En lovende idé uten målinger veier like tungt som en testet
4 # Grunnforskning kan få stor nytte lenge etterpå # Forskning uten kjent nytteverdi bør ikke støttes
4 # Hvem som betaler for forskningen, skal stå i rapporten # Forskning betalt av en bedrift er ulovlig
5 # Kunstig intelligens kan foreslå svar, men noen må kontrollere dem # Funn som en maskin har gjort, trenger ingen kontroll
5 # Enighet blant forskere bygger på bevis som holder mot kritikk # Enighet blant forskere er en avtale om hva de skal mene`,
  K: `2 # Følg et funn fra idé til kunnskap. # Noen stiller et nytt spørsmål|De samler inn og tolker data|Andre eksperter vurderer arbeidet|Det blir publisert i et fagtidsskrift|Forskere i andre land prøver å gjenta det # Fagfellene kommer *før* publiseringen, gjentakelsen etter.
3 # Sett hendelsene bak dagens vaksiner mot livmorhalskreft i rekkefølge. # Forskere finner ut at et virus kan gi kreft|En vaksine mot viruset blir utviklet|Den blir testet på frivillige|Den blir innført i vaksinasjonsprogrammet|Land ser nesten ingen tilfeller hos de vaksinerte # Fra første mistanke til godt resultat gikk det flere tiår.
4 # En forsker får et overraskende resultat. Sett det fornuftige i rekkefølge. # Kontroller at utstyret virker som det skal|Gjenta målingen flere ganger selv|La en annen gruppe måle det samme|Publiser og beskriv metoden nøye|Lag en ny forklaring som passer med alt # Overraskelser er oftest feil, men av og til begynner noe stort der.`,
  Y: `2 # Når andre forskere gransker en artikkel før den kommer på trykk, heter det [fagfellevurdering|høring|gjentakelse]. Etterpå må andre kunne [gjenta|slette|godta] forsøket. # Granskingen finner mange feil, men ikke alle.
3 # En artikkel som er lagt ut som [forhåndspublisering|metaanalyse|fagtidsskrift], er ikke vurdert av andre ennå. Slike funn bør omtales som [foreløpige|beviste|ugyldige]. # De kan være riktige, men de er ikke kontrollert.
4 # Genverktøyet CRISPR kom fra [grunnforskning|markedsføring|gjetting] på bakterier. Ingen visste da at det skulle bli brukt til [medisin|klimamåling|romfart]. # Slik forskning gir ofte nytte lang tid etterpå.`,
  S: [
    { n: [1, 3], sp: "Hvor mye bør du stole på dette, ut fra hvor godt det er testet?", k: ["Mye", "Vent og se"], t: `0 # At jorda går rundt sola
0 # At bakterier kan gjøre oss syke
0 # At planter tar opp karbondioksid når de lager sukker
0 # At vaksiner har hindret mange millioner dødsfall
0 # At DNA bærer arvestoffet
1 # At et fruktekstrakt gjør mus smartere, i én studie med ti mus
1 # At en ny app gir bedre konsentrasjon, ifølge firmaet
1 # At et ukjent stoff på Venus kommer fra liv, i én måling
1 # At en ny pære gjør kaffe sunnere, i en artikkel fra i går`, hint: "Hvor mange ganger er det testet, og av hvem?" },
    { n: [2, 5], sp: "Hva gjør en forsker som er kritisk til eget og andres arbeid?", k: ["Gjør dette", "Gjør ikke dette"], t: `0 # Forteller åpent om svakhetene i metoden
0 # Deler data så andre kan kontrollere
0 # Leter etter forklaringer som kan motsi egen teori
0 # Endrer mening når nye målinger krever det
0 # Oppgir hvem som har betalt for arbeidet
1 # Stryker målinger som ikke passer med hypotesen
1 # Trekker konklusjonen før forsøket er ferdig
1 # Lar være å nevne at oppdragsgiveren selger produktet
1 # Kaller en foreløpig studie for et bevis`, hint: "Gjør dette det lettere eller vanskeligere å finne feil?" }
  ],
  Q: `1 # Hva er **fagfellevurdering**? # at andre eksperter gransker arbeidet før det publiseres # at forskeren leser gjennom sin egen artikkel|at elever stemmer over det beste funnet|at en maskin retter skrivefeil i teksten # Fagfellene ser etter feil og mangler. Etterpå må likevel andre prøve å gjenta det. # Hvem sjekker, og når?
1 # Hvorfor samarbeider forskere på tvers av land? # Ulike erfaringer og stort utstyr gir bedre svar # Det er forbudt å forske alene|Da slipper de å skrive rapport|Resultatene blir hemmelige da # Et romteleskop eller et observatorium på Sydpolen er for dyrt for ett land alene. # Hva kan mange klare som én ikke klarer?
1 # Hva bør du gjøre når du leser «Ny studie viser at appelsin hindrer forkjølelse»? # finne ut hvem som er undersøkt, og hvor mange # dele den med en gang, siden den er ny|kaste alt annet du har lært om vitaminer|slutte å spise annet enn appelsin # En liten studie er en antydning, ikke et svar. # Hva vet du ennå ikke om studien?
1 # Hvorfor er det bra at forskere tviler? # Da blir feil funnet og rettet # Da slipper de å publisere noe|Da kan alle svar være like gode|Da blir forskningen fortere ferdig # Tvilen handler om å teste, ikke om å la være å tro på noe. # Hva skjer med en feil som ingen leter etter?
2 # Hva betyr det at et funn er **reproduserbart**? # Andre får det samme svaret når de gjør det samme # Det kan brukes i mange produkter|Det er oversatt til flere språk|Det kan kopieres på en skriver # Reproduserbarhet er det beste tegnet på at funnet ikke var tilfeldig. # Hva må skje flere ganger?
2 # Hva er riktig om vaksiner mot HPV, viruset som kan gi livmorhalskreft? # Unge vaksinerte kvinner får nesten ikke denne kreften # Vaksinen virker bare på dem som allerede er syke|Vaksinen fjerner kreft som har spredt seg|Den er bare for voksne over femti # FHI meldte i 2026 at de farligste virustypene nesten er borte hos unge vaksinerte. # Hva skjer når kroppen kjenner viruset på forhånd?
2 # Hvilken kilde er vanligvis mest kontrollert? # en artikkel i et fagtidsskrift # et innlegg med mange delinger|en reklame med en lege i|et forum der alle kan svare # Den er lest av eksperter, og metoden står der. Men heller ikke den er feilfri. # Hvem har sjekket innholdet? # fark
2 # Hvorfor bør artikkelen fortelle hvem som har betalt for forskningen? # Da kan leseren vurdere om noen tjener på svaret # Da vet leseren at svaret er galt|Da kan leseren få pengene tilbake|Da blir artikkelen lengre # En interessekonflikt gjør ikke studien gal, men den må være synlig. # Hva kan påvirke hva man leter etter?
3 # I 2020-årene er **CRISPR** blitt brukt til å behandle en alvorlig blodsykdom. Hvor kom verktøyet fra? # forsvaret til bakterier mot virus # et stoff i saltvann som ble oppfunnet|en tilfeldig feil i en datamaskin|genene til mennesker som aldri er syke # Bakterier lagrer biter av virus-DNA og klipper dem opp når viruset kommer igjen. # Hvem har kjempet mot virus lengst?
3 # Hva er **grunnforskning**? # å søke kunnskap uten å vite hva den skal brukes til # å forske på jord, stein og grunnvann|å prøve ut et ferdig produkt på kunder|å samle inn tall uten å tolke dem # Laser, internett og CRISPR kom fra spørsmål ingen kunne tjene penger på. # Kan man alltid vite nytten på forhånd?
3 # Nobelprisen i kjemi 2024 gikk blant annet til et program som forutsier hvordan proteiner folder seg. Hvorfor må forskere fortsatt måle? # Programmet kan foreslå noe som ikke stemmer # Målinger er alltid billigere enn data|Proteiner finnes ikke utenfor datamaskinen|Programmet er bare laget for skolen # KI er raskt og ofte riktig, men det er virkeligheten som avgjør. # Hva skjer hvis forslaget aldri blir kontrollert?
3 # IceCube på Sydpolen fikk Nobelprisen i fysikk 2026. Hva leter anlegget etter? # nøytrinoer fra fjerne steder i verdensrommet # gammelt vann med spor av liv|nye øyer under isen|bakterier fra andre planeter # Nøytrinoer treffer nesten aldri noe. Derfor trengs en kubikkilometer is som felle. # Hvilken partikkel går tvers gjennom jorda?
3 # En forsker finner noe som motsier det alle tror. Hva er mest fornuftig av kollegene? # be om metoden og prøve å gjenta det # tie om det for å unngå bråk|godta det med en gang fordi det er nytt|slå fast at vedkommende lyver # Nye funn er som oftest feil, men av og til endrer de alt. Bare gjentakelse avgjør. # Hvordan finner man ut om det er riktig?
4 # Hvorfor tok det over 30 år fra man forsto at et virus kunne gi livmorhalskreft til nesten ingen vaksinerte fikk den? # Vaksinen måtte utvikles, testes og innføres, og sykdommen utvikler seg sakte # Forskerne hadde glemt funnet i mellomtiden|Viruset forsvant av seg selv etter hvert|Vaksinen ble bare gitt til dem som var syke # Trygghet krever mange steg, og kreft bruker lang tid på å utvikle seg. # Hvor mange ledd er det fra en idé til et resultat i befolkningen?
4 # En artikkel er lagt ut som **forhåndspublisering**. Hva er riktig å si om den? # Den er ikke vurdert av fagfeller ennå # Den er vurdert av fagfeller og godkjent|Den er bevist, men ikke trykt|Den handler alltid om framtida # Foreløpige funn kan være riktige. De bør bare omtales som foreløpige. # Hvem har ikke sett på den ennå?
4 # Hva er en **metaanalyse**? # en undersøkelse som slår sammen mange undersøkelser # en undersøkelse av hvordan forskere tenker|en analyse av det nyeste forsøket|en undersøkelse uten deltakere # Mange små studier kan til sammen gi et sikrere svar enn hver av dem. # Hva får du når du legger sammen mange små tall?
4 # Hva er den **viktigste** grunnen til at funn må kunne gjentas? # Ett forsøk kan bli rammet av en tilfeldighet eller en feil # Da får flere forskere lønn for det samme arbeidet|Da blir artikkelen lengre og grundigere|Ellers ville tidsskriftene stått tomme # Å gjenta er å spørre: Var det virkelig slik, eller bare den ene gangen? # Hva kunne gått galt den første gangen?
5 # «Forskerne er uenige, så jeg kan tro det jeg vil.» Hva er det beste svaret? # Uenigheten gjelder detaljene, mens hovedsaken kan være godt dokumentert # Riktig, for uten full enighet vet vi ingenting sikkert om temaet|Forskere er aldri uenige om noe som helst|Uenighet betyr at forskningen er kjøpt og betalt # At forskere er uenige om hvor raskt noe skjer, betyr ikke at de er uenige om at det skjer. # Er de uenige om *at* eller om *hvor mye*?
5 # Et nytt funn strider mot en teori som er testet i hundre år. Hva er mest fornuftig? # kreve svært gode bevis, men ikke avvise det # avvise det, for gamle teorier er alltid riktige|bytte ut teorien samme dag|la folket stemme over hva som er riktig # Uvanlige påstander trenger sterke bevis. Men teorier er blitt byttet ut før. # Hvor godt er den gamle teorien testet?
5 # Forskere oppdaget et nytt stoff som kan bli både medisin og våpen. Hva er mest riktig? # Kunnskapen er ikke farlig i seg selv, men bruken må styres # Forskning på slikt må alltid holdes hemmelig|Ansvaret er bare politikernes, ikke forskernes|Naturen avgjør hvordan funnet brukes # Derfor har forskere etiske komiteer og regler. Samfunnet må bestemme bruken sammen. # Hvem bør være med på å bestemme?`
});
}
