/* Mat og helse 10. trinn, del 1 av 4: planlegge og lage, og smak. Laget etter OPPSKRIFT.md. Alle tekster er egne. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 10. trinn) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   M merk:      { n: [fra, til], sp, l: "1 # setning som skal trykkes på # hvorfor" / "0 # setning som er i orden", hint }
   I bilder:    { b: "temperaturer", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv opp tallene med enhet. Hva skal ganges, og hva skal deles?", sim: "Flytt litt om gangen, og se hva som endrer seg.", merk: "Les ett punkt om gangen, og spør: Kan dette gå galt?", klokke: "Regn baklengs fra det siste som skal skje.", bygg: "Hva må skje aller først?" };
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
// Finn feilene: noen linjer skal trykkes på, resten er i orden. Hvilke linjer som er med, trekkes
const merk = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.linjer || (x.linjer = R(x.l).map(([k, t, h], i) => ({ i, k: +k, t, h }))), gal = T0.filter(t => t.k), ok = T0.filter(t => !t.k), g = r.trekk(gal, Math.min(gal.length, n < 3 ? 1 : n < 5 ? 2 : r.hel(2, 3))), o = r.trekk(ok, Math.min(ok.length, 5 - g.length + (n > 3 ? 1 : 0))), ut = [...g, ...o].sort((a, b) => a.i - b.i);
  return { type: "merk", sp: x.sp + (g.length > 1 ? ` Det er ${tallord(g.length)}.` : " Det er én."), biter: ut.map(t => t.t), svar: ut.map((t, i) => t.k ? i : -1).filter(i => i >= 0), hint: x.hint, losning: g.map(t => `«${t.t}» ${t.h}`).join("\n") };
};
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
// uten: { a: "b" } = b teller ikke som en egen del når a skal trykkes på. ei: { a: "b" } = de to er aldri gale svar for hverandre. bare: { a: "trykk" } = delen brukes bare til å trykke på («spor»: bare med spørsmålstegn). utall: ingen tall på tegningen. tr: spørsmålet når man skal trykke (@ er navnet)
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), kan = (y, m) => !(B.bare || {})[y.k] || B.bare[y.k] === m, andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => kan(y, "spor") && !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), T = kan(d, "trykk"), M = kan(d, "spor"), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[T && n < 4 ? 3 : 0, "navn"], [M ? n < 5 ? 3 : 1 : 0, "spor"], [M && !B.utall && n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [T && n > 1 ? 3 : 0, "ledd"], [M && n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: (B.tr || "Hvor er @? Trykk på tegningen.").replace("@", `**${d.navn}**`), bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva viser delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...alene]); return { type: "par", sp: "Hva hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(stor1(d.om))}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], M = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.3, K: .9, Y: 1, S: 1.5, M: 1.5, I: 2.2, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 3 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.M, M.some(s => har(s)(n)) && ((r, n) => merk(M, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "mathelse", trinn: 10, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// rund(3.456, 1) gir 3.5. Regneoppgave med utregningen linje for linje: rt({ sp, svar, enhet, l: [linjer i F.steg], t: "tekst over", etter: "tekst etter", tol, hint })
const rund = (v, d = 1) => +(Math.round(+(+(+v).toPrecision(12) + "e" + d)) + "e-" + d);
const rt = ({ l, t, etter, ...o }) => ({ type: "tall", ...o, losning: [{ t: t || "Regn steg for steg.", f: F.steg(l) }, ...(etter ? [etter] : [])] });
const tx = s => `\\text{${s}}`, e10 = (v, e) => `${tall(v)}${e ? tx((/^°/.test(e) ? "" : " ") + e) : ""}`;   // tall med enhet inni en formel
const kr = v => `${v % 1 ? tall(Math.floor(v)) + "," + String(Math.round(v % 1 * 100)).padStart(2, "0") : tall(v)} kr`;   // 24.9 gir «24,90 kr»
const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, varer = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} t${m % 60 ? ` ${m % 60} min` : ""}`;   // 1005 gir «16.45», 95 gir «1 t 35 min»
/* ---------- slutt på hjelperne ---------- */
const lik = (a, b) => Math.abs(a - b) < 1e-9 ? "=" : "\\approx";   // likhetstegn når svaret går opp nøyaktig

/* ============================== MAT TIL MANGE ============================== */
FIG.stplan = () => F.bilde("rekkefolge", { navn: true });
FIG.stmengde = () => F.tabell([["Til middag", "Per person"], ["poteter", "200 g"], ["tørr pasta", "80–100 g"], ["ris (ukokt)", "¾–1 dl"], ["fisk eller kjøtt", "125–150 g"], ["suppe som hovedrett", "ca. 4 dl"], ["saus", "ca. 1 dl"]]);
FIG.stlinse = () => F.oppskrift({ tittel: "Linsegryte til mange", porsjoner: 4, til: 24, tid: "ca. 1 t 15 min", bilde: F.rett("dal"), ting: [[4, "dl", "røde linser"], [6, "dl", "vann"], [2, "bokser", "hakkede tomater"], [1, "bokser", "kokosmelk"], [2, "stk.", "løk"], [3, "stk.", "gulrøtter"], [2, "ss", "rapsolje"], [1, "ss", "mild karri"], [1, "ts", "salt"], [0.5, "stk.", "sitron, saften"]], utstyr: ["to store gryter", "sil", "skjærefjøl og kniv", "rivjern", "sleiv", "litermål"], steg: ["Skyll linsene i en sil. Hakk løk og riv gulrot. Fordel alt på to gryter.", "Fres løk og karri i oljen til løken er blank.", "Ha i gulrot, linser, vann og tomat. Kok opp mens du rører i bunnen.", "Skru ned og småkok i 20–25 minutter. Rør ofte, for linser setter seg fast.", "Rør inn kokosmelken. Varm til det småkoker igjen.", "Smak til med salt og litt sitron, og hold gryta over 60 °C fram til servering."], tips: "Retten er uten gluten, melk og egg. Rester kjøles raskt i flate former og kan fryses." });
const STOPP = [["røde linser", 4, "dl", .5], ["vann", 6, "dl", .5], ["poteter", 800, "g", 50], ["ukokt ris", 3, "dl", .25], ["tørr pasta", 360, "g", 10], ["fiskefilet", 600, "g", 50], ["løk", 2, "stk.", 1], ["hakkede tomater", 2, "bokser", 1], ["yoghurt til saus", 2, "dl", .5], ["revet gulrot", 300, "g", 25], ["hvetemel", 7, "dl", .5]];
lag({
  id: "mh10-stort", kap: "Planlegge og lage", navn: "Mat til mange", ikon: "🍲", om: "Skaler oppskriften, finn flaskehalsen og bli ferdig til riktig tid.",
  forklar: () => [
    { t: "Klassen skal servere lunsj til 24 gjester. Du har laget linsegryte til fire mange ganger. Er det bare å gjøre det samme seks ganger? Nesten. Mengdene kan ganges opp, men **tiden**, **utstyret** og **temperaturen** oppfører seg annerledes. Å lage mat til mange er mest planlegging.", f: F.rett("dal", { alt: "En stor skål linsegryte" }) },
    { t: "Begynn med **hvor mye**. Dette er tommelfingerregler, ikke en fasit: Serverer du to retter og brød, trenger du mindre av hver. Spør også hvem som kommer, og hva de ikke kan spise.", f: FIG.stmengde() },
    { t: "Så finner du **omregningsfaktoren**: antall gjester delt på antall porsjoner i oppskriften. Gang alle mengdene med den. Vei i stedet for å måle når mengdene blir store. Det går fortere, og det blir riktigere.", f: F.steg([["\\frac{24}{4}=6", "faktoren"], ["6\\cdot4=24" + tx(" dl linser"), "eller 24 · 80 g = 1,9 kg"], ["6\\cdot6=36" + tx(" dl vann"), "altså 3,6 liter"]]) },
    { t: "Noe følger ikke faktoren:\n• **Sterkt krydder:** Ta tre firedeler først, smak, og ha i mer.\n• **Koketiden** er den samme, for hver linse er like stor som før. Men **oppkoket** tar mye lengre tid, fordi det er mer vann som skal varmes.\n• **Væsken:** Mindre koker bort i en dyp, full gryte. Hold igjen litt vann." },
    { t: "Finn **flaskehalsen**, det ene stedet alt må vente på. Har du én stekepanne med plass til fire, blir 24 karbonader seks omganger. Med åtte minutter på hver omgang står de siste gjestene og venter i 48 minutter. Legger du karbonadene på to stekebrett i ovnen, blir alle ferdige samtidig. **Velg metoder som tåler mange:** gryte, ovn, salat og kald saus.", f: F.ovn({ grader: 200, program: "varmluft", hylle: "midten" }) },
    { t: "Planlegg **baklengs** fra serveringen. Hva må være ferdig sist? Dra i gliderne til alt er klart klokka fem, uten at noe blir kaldt.", f: F.sim("arbeidsplan") },
    { t: "Del arbeidet i **stasjoner** med én ansvarlig på hver: skjæring, gryte, bord, oppvask. De grønne feltene er tid du arbeider, og de stripete er tid maten passer seg selv. Legg nytt arbeid inn i de stripete feltene. Og avtal hvem som følger klokka.", f: FIG.stplan() },
    { t: "**Trygt i stor skala:** Ti liter gryterett holder seg lunken i timevis. Bakteriene vokser fort mellom 8 og 60 °C. Derfor:\n• Hold maten **over 60 °C** til den serveres.\n• Rester skal fra 60 til 10 °C på **høyst to timer**: fordel i lave former, sett dem i kaldt vannbad uten lokk, og så i kjøleskapet.", f: F.bilde("temperaturer", { navn: true }) },
    { t: "Her er gryta regnet om til 24. Prøv den til fire hjemme først. Da vet du hvordan den skal smake når du står med den store sleiva.", f: FIG.stlinse() }
  ],
  B: `1 # porsjon # det én person får servert
1 # omregningsfaktor # tallet alle mengdene i oppskriften ganges med
2 # flaskehals # det ene stedet i arbeidet som alt annet må vente på
2 # tidsplan # en liste over hva som skal gjøres, når og av hvem
2 # varmholding # å holde ferdig mat over 60 °C til den serveres
3 # vannbad # å sette formen eller kjelen i kaldt eller varmt vann
3 # svinn ved rensing # skall, stilk og bein som ikke blir med i retten
3 # stasjon # et fast sted på kjøkkenet med én oppgave og en ansvarlig
4 # kapasitet # hvor mye utstyret klarer på en gang
4 # buffer # ekstra tid i planen til det som tar lengre tid enn du tror
4 # mise en place # at alt er målt, kuttet og satt fram før du starter`,
  P: `1 # Mengden i oppskriften ganges med gjester delt på porsjoner # Mengden i oppskriften ganges med antall gjester
1 # Du planlegger tiden baklengs fra serveringen # Du begynner med det som er morsomst å lage
2 # Sterkt krydder smakes til underveis når du lager mye # Seks ganger så mye mat krever alltid seks ganger så mye chili
2 # Dobbelt så mye pasta trenger like lang koketid når vannet koker # Dobbelt så mye pasta må koke dobbelt så lenge
3 # En stor gryte blir saktere kald enn en liten # Mye mat blir fortere kald, fordi gryta er større
3 # Rester fordeles i lave former før de kjøles ned # En full gryte settes rett i kjøleskapet med lokk på
4 # En stekeovn med to brett kan være bedre enn fire stekepanner # Stekepanne er alltid den raskeste metoden, uansett antall
4 # En buffer på 15 minutter gjør planen sikrere # En god plan har ingen ledig tid
5 # Det er smart å prøve oppskriften i liten skala først # En oppskrift som er ny for alle, passer best når gjestene er mange`,
  K: `1 # Du skal gjøre om en oppskrift til flere. Sett stegene i rekkefølge. # Finn ut hvor mange som kommer|Del gjestene på porsjonene i oppskriften|Gang alle mengdene med faktoren|Skriv handlelisten # Uten antallet kan du ikke regne ut faktoren, og uten mengdene kan du ikke handle.
2 # Sett arbeidet med kjøttkaker til 30 i en fornuftig rekkefølge. # Vask hendene og sett fram utstyret|Bland og smak til farsen etter at en prøve er stekt|Form alle kakene og legg dem på brett|Stek i ovnen til de er 75 °C inni|Hold dem varme i saus til servering # Rå farse skal aldri smakes på. Stek en liten prøve først.
3 # Middagen er klokka 18. Sett det som må startes tidligst, øverst. # Poteter i ovnen, 50 minutter|Kylling i ovnen, 45 minutter|Ris på plata, 20 minutter|Fisk i ovnen, 15 minutter|Dressing på salaten rett før servering # Det som tar lengst tid, må begynne først.
4 # Åtte liter suppe er til overs. Sett stegene i rekkefølge. # Fordel suppa i lave former|Sett formene i kaldt vannbad uten lokk|Rør til den er under 10 °C, innen to timer|Legg på lokk, merk med dato og sett i kjøleskap|Varm opp til over 70 °C neste dag # Lave former gir stor overflate, og da slipper varmen fort ut.`,
  Y: `1 # Oppskriften er til 4, og dere er 12. Faktoren er [3|8|48]. # 12 : 4 = 3.
2 # Når det lages mye mat, tar oppkoket [lengre|kortere] tid, mens tiden etter at det koker, er [omtrent den samme|dobbelt så lang]. # Det er tykkelsen på bitene som bestemmer hvor lenge de koker.
3 # Maten skal holdes varmere enn [60 °C|40 °C|20 °C] til den serveres. Rester skal kjøles til 10 °C på høyst [to timer|ti timer|et døgn]. # Mellom 8 og 60 °C vokser bakteriene fort.
4 # Én ovn tar to brett, og du trenger fem brett. Da er ovnen [en flaskehals|en buffer|en faktor], og du må steke i [tre|to|fem] omganger. # To brett, to brett og ett brett blir tre omganger.`,
  S: [
    { n: [1, 3], sp: "Følger dette faktoren, eller må det vurderes for seg når du lager seks ganger så mye?", k: ["Ganges med faktoren", "Vurderes for seg"], t: `0 # mengden linser
0 # antall poteter
0 # gram fisk
0 # mengden pasta
0 # antall servietter
0 # mengden mel i brøddeigen
1 # mengden chili # Sterkt krydder: Begynn med tre firedeler og smak til.
1 # koketiden for potetene # Koketiden følger størrelsen på bitene, ikke antallet.
1 # temperaturen i ovnen
1 # tiden det tar å koke opp`, hint: "Handler det om hvor mye mat det er, eller om hvordan varmen virker?" },
    { n: [2, 5], sp: "Passer metoden godt når du skal servere 40 samtidig?", k: ["Passer godt", "Blir en flaskehals"], t: `0 # gryterett i store gryter
0 # kylling og grønnsaker på brett i ovnen
0 # pastasalat laget på forhånd
0 # suppe med brød
0 # ovnsbakt fisk i langpanne
1 # speilegg i én stekepanne # Fire egg om gangen blir ti omganger.
1 # omelett bestilt av hver gjest
1 # wok i én panne # En full wok gir kokte grønnsaker, så det må lages i små omganger.
1 # vafler i ett vaffeljern, stekt på bestilling
1 # pannekaker i én panne, stekt mens gjestene venter`, hint: "Hvor mange porsjoner blir ferdige på en gang?" }
  ],
  M: [{ n: [2, 5], sp: "Trykk på det som bør endres i planen for middag til 40.", l: `0 # Spør om allergier når invitasjonen sendes.
1 # Sett den fulle gryta rett i kjøleskapet etterpå. # Den holder seg lunken i timevis og varmer opp resten av kjøleskapet. Fordel i lave former og kjøl i vannbad først.
0 # Prøv oppskriften til fire uka før.
1 # Stek 40 karbonader i én stekepanne mens gjestene venter. # Da blir det ti omganger. Bruk ovnen.
0 # Sett én ansvarlig på hver stasjon.
1 # Hold gryteretten på 45 °C fra klokka 15 til 18. # 45 °C er midt i faresonen. Den må være over 60 °C.
0 # Legg inn 15 minutter ekstra før servering.
1 # La alle begynne med å dekke bordet, og sett på potetene til slutt. # Potetene tar lengst tid og må begynne tidlig.
0 # Vask og kutt grønnsakene mens gryta småkoker.`, hint: "Se etter tid, temperatur og plass på utstyret." }],
  Q: `1 # En oppskrift er til 4. Dere er 20. Hva er faktoren? # 5 # 4|16|80 # $20:4=5$. Alle mengdene skal ganges med 5. # Hvor mange ganger går 4 opp i 20?
1 # Hva bør du finne ut **først** når du skal lage mat til mange? # hvor mange som kommer, og hva de ikke kan spise # hvilken farge duken skal ha, og om du trenger blomster|hvor lenge oppvasken tar, og hvem som skal ta den|hvilken musikk som passer, og hvor høyt den skal stå # Antallet bestemmer mengdene, og allergier bestemmer hvilke retter du kan velge. # Hva bygger resten av planen på?
1 # Hvorfor er en gryterett et godt valg til 40 gjester? # Alt blir ferdig samtidig # Den trenger ingen planlegging i det hele tatt|Den kan stå lunken på benken hele dagen|Den blir best når den lages i siste liten # Én stor gryte passer seg selv, og alle får varm mat på samme tid. # Hvor mange porsjoner lages på en gang?
1 # Hvor varm skal ferdig mat holdes fram til servering? # over 60 °C # omtrent 20 °C|omtrent 40 °C|rundt 50 °C # Under 60 °C kan bakterier begynne å vokse. # Hvor slutter faresonen?
2 # Du skal koke tre ganger så mye pasta som vanlig i en stor kjele. Hvor lenge skal pastaen koke? # like lenge som det står på pakka # tre ganger så lenge som det står på pakka~Hver pastabit er like tykk som før. Det er tiden til vannet koker, som blir lengre.|en tredel av tiden på pakka|til alt vannet er kokt bort # Varmen skal inn til midten av hver bit, og bitene er ikke blitt større. # Er hver pastabit blitt tykkere?
2 # Hvorfor er det lurt å veie melet når du baker til 60? # Det blir mer nøyaktig og går fortere # Mel blir lettere når det er mye av det|Desilitermål kan ikke brukes til tørre varer|Vekta blander melet bedre enn hendene # 42 desiliter er lett å telle feil. 2,5 kg veier du på et øyeblikk. # Hvor mange ganger måtte du fylt desilitermålet?
2 # Hva er **flaskehalsen** når 30 gjester skal ha vafler fra ett jern? # vaffeljernet # røra|syltetøyet|tallerkenene # Alt annet kan gjøres klart på forhånd, men jernet lager én vaffel om gangen. # Hva må alle vente på?
2 # Hvorfor planlegger kokker baklengs? # Fordi tidspunktet for servering er fast # Fordi det er lettere å regne med minus|Fordi oppvasken alltid skal tas først|Fordi oppskriftene er skrevet nedenfra og opp # Du vet når maten skal stå på bordet. Da trekker du fra tidene og finner når du må begynne. # Hvilket tidspunkt kan ikke flyttes?
3 # Gryta er seksdoblet, men smaker altfor sterkt av chili. Hva skulle dere ha gjort? # begynt med mindre og smakt til # kokt den mye kortere for å spare smaken|hatt i all chilien helt til slutt|byttet ut chilien med seks ganger så mye salt # Sterkt krydder kan alltid økes, men det er vanskelig å ta bort. # Hva er lettest å rette: for lite eller for mye?
3 # Åtte liter suppe skal spares til i morgen. Hva kjøler den raskest? # lave former i kaldt vannbad # én dyp gryte på benken med lokk|én dyp gryte rett i kjøleskapet|en stor isboks med lokk i fryseren # Stor overflate og kaldt vann rundt tar bort varmen fort. Kjøleskapet klarer ikke åtte varme liter alene. # Hvordan får du størst overflate?
3 # Dere har to ovnsbrett og skal bake 48 rundstykker. Det er plass til 12 på hvert brett. Hvor mange omganger blir det? # 2 # 4~Du kan ha begge brettene inne på en gang.|3|6 # To brett gir 24 om gangen, og $48:24=2$. # Hvor mange får du inn på en gang?
3 # Hvorfor bør potetene til 40 kuttes like store? # Da blir de møre samtidig # Da trenger de ikke skrelles eller skylles|Da tar de mindre plass på tallerkenen|Da suger de opp mindre salt fra vannet # Små biter koker i stykker før de store er ferdige. # Hva bestemmer koketiden?
4 # Klokka er 16.40, og potetene er ikke satt på. Middagen er 17.00. Hva er den beste løsningen? # Kutt dem i små terninger før koking # Kok dem hele på høyeste varme|Server dem halvrå med mye saus over|Hold den andre maten på 40 °C til de er klare # Små biter blir møre på rundt ti minutter. Varmen har kortere vei inn. # Hva gjør varmens vei kortere?
4 # Du har én ovn på 200 °C. Laksen trenger 15 minutter på 180 °C, og grønnsakene 40 minutter på 210 °C. Hva gjør du? # stiller inn 200 °C og setter laksen inn sent # steker laksen først og lar den stå i en time|steker alt i 40 minutter på 180 °C|setter begge inn samtidig og tar dem ut etter 15 minutter # Små avvik i temperatur går bra når du følger med. Grønnsakene får starte, og laksen kommer inn til slutt. # Kan rettene dele temperatur, men ha ulik start?
4 # Planen har fem oppgaver som alle må gjøres klokka 16.45. Hva er det et tegn på? # at noe må flyttes til tidligere på dagen # at dere trenger en større stekeovn og flere kjeler|at oppskriften er feil og må byttes ut|at gjestene bør komme en time senere # Salat kan skylles, saus kan røres og bord kan dekkes på forhånd. Bare det som må være ferskt, hører hjemme på slutten. # Hva tåler å stå klart?
4 # Hvorfor er det risikabelt å servere en helt ny rett til 60? # Feilene dukker opp når det er for sent å rette dem # Nye retter tar alltid lengre tid enn gamle|Gjester liker aldri mat de ikke har smakt før|Ingen kan regne ut mengdene til en ny oppskrift # En prøverunde til fire koster lite og viser hvor lang tid det tar, og hvordan det smaker. # Hva lærer du av en prøverunde?
5 # Du lager suppe i en dyp gryte på 15 liter etter en oppskrift til 1 liter. Hvorfor kan den bli for tynn? # Det koker bort mindre væske per liter # Vannet blir tynnere når det er mye av det|Grønnsakene gir fra seg mer salt i en stor gryte|Store gryter når ikke kokepunktet # Overflaten er liten sammenlignet med mengden, så forholdsvis lite damper av. Hold igjen litt av væsken. # Hvor stor er overflaten sammenlignet med mengden?
5 # To grupper lager samme lunsj til 30. Gruppe A har alt klart 30 minutter før. Gruppe B blir ferdig på minuttet. Hva bør du spørre om for å vurdere planene? # Hvordan holdt maten seg, og hva skjedde hvis noe gikk galt? # Hvilken gruppe hadde de fineste forklærne og det beste kjøkkenet?|Hvem av dem brukte flest redskaper og gryter?|Hvor mange sider var planen til hver gruppe på? # For tidlig kan gi tørr og kald mat. På minuttet er sårbart. Den beste planen har litt buffer og mat som tåler å vente. # Hva kan være problemet med å bli ferdig for tidlig?
5 # Dere skal velge mellom tre menyer til 50. Kjøkkenet har fire plater og én ovn. Hva er lurest? # gryte på platene, brød i ovnen og kald salat # stekt fisk, stekte poteter og speilegg i panner|gratinert laks, ovnspoteter og ovnsbakte grønnsaker|pannekaker, bacon og eggerøre til alle på en gang # Da brukes plater, ovn og kald benk samtidig, og ingen del av kjøkkenet blir flaskehals. # Hvilken meny fordeler arbeidet på alt utstyret?
5 # Gjestelisten øker fra 24 til 30 samme morgen. Hva er den enkleste måten å løse det på? # mer brød og salat, og litt mer kraft i suppa # en helt ny hovedrett til de seks siste|litt kortere koketid, så maten rekker lenger|be seks av gjestene om å vente til dagen etter # Tilbehør og væske kan økes på få minutter. En ny hovedrett rekker dere neppe samme dag. # Hva kan økes uten å starte forfra?`,
  X: [
    [2.4, 1, 5, (r, n) => { let v, q, N, x, i = 0; do { v = r.av(STOPP); N = n < 3 ? 4 * r.hel(2, 7) : n < 4 ? 2 * r.hel(5, 15) : r.hel(9, 34); x = v[1] * N / 4; } while (i++ < 200 && Math.abs(x / v[3] - Math.round(x / v[3])) > 1e-9 || N === 4); q = N / 4; return rt({ sp: `Oppskriften er til **4** og bruker **${tall(v[1])} ${v[2]} ${v[0]}**.\n\nHvor mye trenger du til **${N}**?`, svar: x, enhet: v[2], l: [[`\\frac{${N}}{4}=${tall(q)}`, "faktoren"], [`${tall(q)}\\cdot${tall(v[1])}=${e10(x, v[2].replace(".", ""))}`, v[0]]], hint: "Finn faktoren først: gjester delt på porsjoner." }); }],
    [1.4, 2, 5, (r, n) => { const [ting, plass, min, sted, en] = r.av([["karbonader", 6, 8, "stekepanna"], ["fiskekaker", 8, 6, "stekepanna"], ["pannekaker", 1, 3, "panna", "pannekake"], ["vafler", 1, 4, "vaffeljernet", "vaffelplate"], ["rundstykker", 12, 12, "brettet"], ["kyllinglår", 10, 45, "langpanna"]]), g = r.hel(3, plass === 1 ? 9 : 5), N = plass === 1 ? g : g * plass - (n > 2 ? r.hel(0, plass - 1) : 0), t = g * min; return n < 4 ? rt({ sp: `Det er plass til **${plass}** ${en || ting} i ${sted} om gangen, og hver omgang tar **${min} minutter**.\n\nHvor lang tid tar det å steke ${N}?`, svar: t, enhet: "min", l: [[`${N}:${plass}${lik(N / plass, rund(N / plass)) + tall(rund(N / plass))}`, `${g} omganger`], [`${g}\\cdot${min}=${t}${tx(" min")}`, "i alt"]], hint: "Hvor mange omganger blir det? Rund opp." }) : rt({ sp: `${stor1(sted)} tar **${plass}** ${en || ting} om gangen, og hver omgang tar ${min} minutter. Dere får låne **ett til** av samme slag.\n\nHvor mange minutter **sparer** dere på å steke ${N}?`, svar: t - Math.ceil(g / 2) * min, enhet: "min", l: [[`${g}\\cdot${min}=${t}${tx(" min")}`, "med ett"], [`${Math.ceil(g / 2)}\\cdot${min}=${Math.ceil(g / 2) * min}${tx(" min")}`, "med to"], [`${t}-${Math.ceil(g / 2) * min}=${t - Math.ceil(g / 2) * min}${tx(" min")}`, "spart"]], hint: "Finn antall omganger med ett og med to. En halv omgang tar like lang tid som en hel." }); }],
    [1.4, 2, 5, (r, n) => { const [ting, per, sv] = r.av([["poteter", 200, 20], ["gulrøtter", 80, 20], ["hel torsk", 150, 50], ["brokkoli", 90, 25], ["kålrot", 120, 20], ["hel laks", 150, 25]]), N = 10 * r.hel(1, 6), kg = rund(per * N / (1 - sv / 100) / 1000, 3); return rt({ sp: `Du regner med ${per} g ferdig renset **${ting.replace("hel ", "")}** per person til **${N}** gjester. Når du renser, blir ${sv} % av varen borte.\n\nHvor mange kilo **${ting}** må du kjøpe? Rund av til én desimal.`, svar: rund(kg, 1), enhet: "kg", tol: .051, l: [[`${N}\\cdot${per}=${e10(N * per, "g")}`, "ferdig renset"], [`100\\,\\%-${sv}\\,\\%=${100 - sv}\\,\\%`, "så mye blir igjen"], [`\\frac{${tall(N * per)}}{${tall(1 - sv / 100)}}${lik(kg * 1000, rund(kg * 1000, 0))}${e10(rund(kg * 1000, 0), "g")}`, "må kjøpes"]], etter: `Det blir omtrent ${tall(rund(kg, 1))} kg. **Vanlig feil:** å legge til ${sv} % i stedet for å dele. Da blir det litt for lite.`, hint: "Det som er igjen etter rensing, er en viss prosent av det du kjøpte. Del på den." }); }],
    [1.4, 1, 5, (r, n) => { const S = 60 * r.hel(12, 18) + r.av([0, 30]), d = r.trekk([["skrelle og kutte", 25], ["koke opp gryta", 20], ["la gryta småkoke", 25], ["steke brød", 15], ["anrette og bære ut", 10], ["dekke bordet", 15], ["buffer", 15]], n < 2 ? 2 : n < 4 ? 3 : 4), sum = d.reduce((a, x) => a + x[1], 0), st = S - sum; return { type: "klokke", sp: `Maten skal serveres klokka **${kl(S)}**. Én person gjør alt etter hverandre:\n\n${d.map(x => `• ${x[0]}: ${x[1]} min`).join("\n")}\n\nNår må arbeidet senest begynne?`, svar: [Math.floor(st / 60), st % 60], steg: 5, losning: `Til sammen tar det ${d.map(x => x[1]).join(" + ")} = ${sum} minutter${sum > 59 ? `, altså ${varer(sum)}` : ""}. ${kl(S)} minus ${varer(sum)} er **${kl(st)}**.`, hint: "Legg sammen minuttene, og gå bakover fra serveringen." }; }],
    [.9, 1, 4, (r, n) => { const s0 = { potet: r.av([15, 20, 50, 55]), fisk: r.av([5, 10, 45, 50]), salat: r.av([5, 35, 40, 50]) }; return { type: "sim", sp: "Potetene trenger 35 minutter, laksen 20 og salaten 15. Still inn planen slik at **alt** er klart til klokka 17, og ingenting må vente mer enn fem minutter.", sim: "arbeidsplan", start: s0, maal: { passer: 3 }, riktige: { potet: 35, fisk: 20, salat: 15 }, losning: "Start potetene 35 minutter før, laksen 20 minutter før og salaten 15 minutter før. Det som tar lengst tid, begynner først.", hint: "Starttiden må være like lang som arbeidet, eller høyst fem minutter mer." }; }]
  ],
  rask: `Til 4 → til 12: faktor? # 3 # 4|8|12
Til 4 → til 10: faktor? # 2,5 # 2|3|6
Til 6 → til 15: faktor? # 2,5 # 9|3|1,5
Hold maten varm over … # 60 °C # 20 °C|40 °C|50 °C
Kjøl ned til 10 °C på # 2 timer # 6 timer|12 timer|et døgn
Det alt må vente på # flaskehals # buffer|faktor|porsjon
Poteter per person # 200 g # 20 g|600 g|1 kg
Ekstra tid i planen # buffer # faktor|svinn|stasjon`
});

/* ============================== FARENE I EN OPPSKRIFT ============================== */
FIG.riopp = () => F.oppskrift({ tittel: "Kyllingwok med ris", porsjoner: 4, tid: "35 min", bilde: F.rett("wok"), ting: [[400, "g", "kyllingfilet"], [4, "dl", "ris"], [8, "dl", "vann"], [1, "stk.", "brokkoli"], [2, "stk.", "gulrøtter"], [2, "ss", "rapsolje"], [2, "ss", "soyasaus"], [1, "ts", "revet ingefær"]], utstyr: ["kjele med lokk", "to skjærefjøler", "to kniver", "wok eller stor panne", "steketermometer"], steg: ["Vask hendene. Sett risen på kok med vann og lokk, ca. 20 minutter.", "Skjær grønnsakene i tynne biter på den ene fjøla.", "Skjær kyllingen i strimler på den andre fjøla. Vask hender, kniv og benk etterpå.", "Stek kyllingen i olje på sterk varme. Mål: minst 75 °C i den tykkeste biten. Legg den på en ren tallerken.", "Stek grønnsakene i to omganger. Ha i kylling, soyasaus og ingefær, og varm alt helt gjennom.", "Server med en gang. Rester kjøles ned innen to timer."], tips: "Ved cøliaki: Bruk soyasaus merket glutenfri, for vanlig soyasaus lages ofte med hvete. Ved soyaallergi: Bruk litt salt, lime og mer ingefær." });
FIG.rifarer = () => F.tabell([["Slag fare", "Eksempel", "Tiltak"], ["biologisk", "bakterier, virus", "vask, kulde, varme, kort tid"], ["allergen", "nøtter, melk, gluten", "les på pakka, hold atskilt"], ["kjemisk", "vaskemiddel, solanin", "egen plass, skjær bort"], ["fysisk", "glass, bein, plaster", "se etter, sil, kast"]]);
FIG.rivarer = () => rad([[F.mat("kyllingfilet"), "rå kylling"], [F.mat("ris"), "ris"], [F.mat("salat"), "salat"]], 100);
const RIV = [
  ["Musli «Morgensprø»", "havregryn", "eske", [["havregryn", 58], "hvetekli", ["honning", 9], ["hasselnøtter", 6], "rosiner", "salt"], ["havre", "hvete", "hasselnøtter"], ["gluten", "nøtter"]],
  ["Tomatsuppe «Rød kopp»", "tomat", "pose", [["tomatpulver", 41], "maisstivelse", "melkepulver", "sukker", "salt", "selleri"], ["melk", "selleri"], ["melk", "selleri"]],
  ["Pesto «Grønn time»", "basilikum", "boks", [["rapsolje", 44], ["basilikum", 30], "ost (av melk)", ["cashewnøtter", 6], "salt"], ["melk", "cashewnøtter"], ["melk", "nøtter"]],
  ["Woksaus «Rask panne»", "soyasaus", "boks", [["vann", 40], "soyasaus (soyabønner, hvete, salt)", "sukker", "sesamolje", "ingefær"], ["soya", "hvete", "sesam"], ["soya", "gluten", "sesam"]],
  ["Fiskekaker «Kaikanten»", "fiskekake", "pose", [["hyse (fisk)", 52], "melk", "potetmel", "rapsolje", "salt"], ["fisk", "melk"], ["fisk", "melk"]],
  ["Hummus «Klar til dypp»", "hummus", "beger", [["kikerter", 55], "rapsolje", ["tahini (sesamfrø)", 11], "sitronsaft", "salt"], ["sesam"], ["sesam"]],
  ["Salatdressing «Gyllen»", "sennep", "boks", [["rapsolje", 48], "vann", "eddik", ["sennep", 6], "eggeplomme", "salt"], ["sennep", "egg"], ["sennep", "egg"]],
  ["Lompe «Myk og rund»", "lompe", "pose", [["potet", 60], "hvetemel", "vann", "salt"], ["hvete"], ["gluten"]]
];
lag({
  id: "mh10-risiko", kap: "Planlegge og lage", navn: "Farene i en oppskrift", ikon: "🧤", om: "Finn det som kan gå galt, før det går galt: bakterier, allergi og kutt.",
  forklar: () => [
    { t: "En oppskrift forteller hva du skal gjøre. Den forteller sjelden hva som kan gå galt. Profesjonelle kjøkken går derfor gjennom hver rett på forhånd og spør: **Hvor er faren, og hvor stopper vi den?** Det samme kan du gjøre på to minutter hjemme.", f: FIG.rivarer() },
    { t: "Det finnes fire slags farer. Bakterier og allergener kan du verken se eller lukte, og derfor er det de som oftest overrasker.", f: FIG.rifarer() },
    { t: "**Følg råvaren fra kjøleskap til tallerken.** Rå kylling har ofte bakterier på seg. De dør av varme, men bare de som blir varmet opp. Saft på fjøla, kniven eller kranen overlever. Da kan de havne i salaten, som aldri skal varmes. Det er **kryssmitte**.", f: F.bilde("korshygiene", { navn: true }) },
    { t: "Et **kritisk punkt** er det siste stedet der faren kan stoppes. For kyllingen er det stekingen: Blir den ikke 75 °C her, kommer det ingen ny sjanse. For salaten er det den rene fjøla, for den blir aldri varmet opp.", f: F.bilde("temperaturer", { navn: ["kjerne", "varmhold", "fare", "kjol"] }) },
    { t: "**Tid og temperatur hører sammen.** Prøv selv: La maten stå på 20 grader i seks timer. Hva skjer på 4 grader?", f: F.sim("matogtid", { temp: 20, timer: 6 }) },
    { t: "Ris og pasta overrasker mange. Bakterien *Bacillus cereus* lager sporer som overlever koking. Står risen lunken, våkner de og kan lage en gift som **tåler ny oppvarming**. Derfor holder det ikke å koke gårsdagens ris godt. Den må kjøles fort ned med en gang.", f: F.rett("stektris") },
    { t: "**Allergi:** Svært små mengder kan være nok. Spør gjesten, les ingredienslisten hver gang, og lag den allergifrie maten **først**, med rent utstyr. De 14 allergenene skal være framhevet på pakka, for eksempel med fet skrift. Får noen tung pust eller hevelse i halsen: Ring 113 med en gang.", f: F.bilde("allergener", { navn: true }) },
    { t: "Prøv metoden på denne oppskriften. Finn råvarene som må holdes atskilt, det kritiske punktet og allergenene **før** du tar fram kniven.", f: FIG.riopp() }
  ],
  B: `1 # kryssmitte # at bakterier flyttes fra én matvare til en annen, for eksempel via fjøla
1 # allergen # stoff i maten som kan gi en allergisk reaksjon
1 # kjernetemperatur # temperaturen inni den tykkeste delen av maten
2 # faresonen # temperaturene mellom 8 og 60 °C, der bakterier vokser fort
2 # ingrediensliste # listen på pakka med det det er mest av først
3 # kritisk punkt # det siste stedet i arbeidet der faren kan stoppes
3 # sporer # hvilende bakterier som kan overleve koking
3 # risikovurdering # å finne hva som kan gå galt, og hva du gjør med det
4 # gjenoppvarming # å varme rester til over 70 °C helt gjennom
4 # anafylaksi # en alvorlig allergisk reaksjon som er livstruende
4 # egenkontroll # at kjøkkenet sjekker og skriver ned sine egne rutiner`,
  P: `1 # Rå kylling skal ikke skylles, fordi sprut sprer bakterier # Rå kylling blir trygg når den skylles i kaldt vann
1 # Allergener kan ikke sees eller luktes i ferdig mat # Du merker på lukten om det er nøtter i en saus
2 # Rå og ferdig mat skal ha hver sin fjøl, eller fjøla vaskes godt imellom # Det holder å tørke av fjøla med en tørr klut
2 # Fersk salat er sårbar fordi den aldri blir varmet opp # Salat er alltid trygg, for bakterier lever bare i kjøtt
3 # Ris som har stått lunken lenge, kan gjøre deg syk selv om den kokes på nytt # Alt blir trygt så lenge det kokes en gang til
3 # Allergifri mat lages først, med rent utstyr # Allergifri mat lages sist, når det er god plass
4 # En hel biff har bakteriene utenpå, mens kjøttdeig har dem blandet inn # Kjøttdeig og hel biff kan stekes like lite
4 # Du måler temperaturen midt i den tykkeste delen # Er skorpa brun, er maten alltid varm nok inni
5 # Å plukke nøttene av en kake gjør den ikke trygg for en som er allergisk # Tar du bort nøttene du ser, er kaka trygg`,
  K: `1 # Du skal lage kylling og salat med bare én fjøl. Sett stegene i rekkefølge. # Kutt salaten, og sett den i kjøleskapet|Skjær kyllingen på den samme fjøla|Vask fjøl, kniv og hender med såpe|Stek kyllingen til 75 °C # Det som ikke skal varmes, kuttes først. Da er fjøla ren.
2 # Tenk gjennom risikoen i en ny rett. Sett stegene i rekkefølge. # Spør om noen har allergi|Les hele oppskriften|Finn råvarene som kan ha farlige bakterier|Bestem hvor faren skal stoppes|Lag maten og mål temperaturen # Allergi først, for den kan bety at du må velge en annen rett.
3 # Ris er til overs. Sett stegene i rekkefølge. # Fordel risen i en lav form|Kjøl den til under 10 °C innen to timer|Sett den i kjøleskapet med lokk og dato|Bruk den innen et par dager|Stek den til den er rykende varm # Det avgjørende skjer rett etter koking: Risen må ikke stå lunken.
4 # Hva gjør du når en gjest med nøtteallergi får hevelse i halsen og puster tungt? # Ring 113, og bruk adrenalinpennen med en gang hvis gjesten har en|Bli hos gjesten, og følg rådene på telefonen|Fortell helsepersonellet hva gjesten har spist|Finn ut etterpå hva som gikk galt på kjøkkenet # Det haster. Er dere to, ringer den ene mens den andre hjelper med pennen.`,
  Y: `1 # Kylling skal være minst [75 °C|45 °C|55 °C] inni før den serveres. # Da er bakteriene drept.
2 # Bakterier vokser fort mellom [8 og 60 °C|−18 og 4 °C|75 og 100 °C]. Derfor skal kjøleskapet holde [4 °C|12 °C|0 til 15 °C]. # Kulde stopper ikke alle bakterier, men de vokser svært sakte.
3 # Stekingen er et [kritisk punkt|allergen|tilbehør] for kyllingen, for ingen [senere steg|tidligere steg|andre råvarer] kan stoppe bakteriene. # Etter stekingen blir maten servert.
4 # Vanlig soyasaus inneholder ofte [hvete|melk|egg]. En gjest med cøliaki trenger derfor soyasaus merket [glutenfri|laktosefri|økologisk]. # Cøliaki er en sykdom der gluten skader tynntarmen.`,
  S: [
    { n: [1, 4], sp: "Hva slags fare er dette?", k: ["Bakterier og virus", "Allergen", "Ting eller kjemikalier"], t: `0 # kjøttsaft på salatfjøla
0 # ris som har stått på benken siden i går
0 # en kokk som er magesyk # Vent til 48 timer etter at du er frisk.
0 # kyllingsalat som har stått tre timer i sola
0 # en klut som er brukt i hele uka
1 # sesamfrø i en dressing uten merking
1 # mel fra naboens bakst i den glutenfrie deigen
1 # samme sleiv i melkesausen og den melkefrie sausen
1 # peanøtter knust på samme fjøl som frukten
2 # en glassbit fra et knust glass
2 # oppvaskmiddel som ikke er skylt av
2 # et plaster som har falt av
2 # en beinsplint i en farse`, hint: "Er det noe levende, noe noen kan reagere på, eller en gjenstand?" },
    { n: [2, 5], sp: "Hvor alvorlig er dette når maten skal serveres til en gruppe?", k: ["Må stoppes før servering", "Går ut over smak eller utseende"], t: `0 # Burgeren er 58 °C inni. # Farse skal til 75 °C, for bakteriene er blandet inn i kjøttet.
0 # Ingen vet hva som er i sausen, og én gjest har allergi.
0 # Gryteretten har stått på 40 °C i tre timer.
0 # Kniven til rå kylling er brukt til brødet.
0 # Du fant en glassbit på benken ved siden av salatbollen.
1 # Sausen er litt for tynn.
1 # Gulrøttene er kuttet i ulik størrelse.
1 # Brødet ble mørkere enn på bildet.
1 # Pastaen er kokt to minutter for lenge.
1 # Koriander er byttet ut med persille.`, hint: "Kan noen bli syke eller skadet, eller er maten bare ikke perfekt?" }
  ],
  M: [
    { n: [1, 5], sp: "Trykk på det som er farlig i denne oppskriften på kyllingsalat.", l: `1 # Skyll kyllingfiletene godt under kranen. # Vannet spruter bakterier utover vask og benk. Varmen i panna dreper dem.
0 # Vask hendene før du begynner.
1 # Stek kyllingen til den er brun utenpå. # Brun skorpe sier ikke noe om midten. Mål 75 °C inni.
0 # Riv salaten på en ren fjøl.
1 # Legg den stekte kyllingen tilbake på fjøla der den lå rå. # Da kommer bakteriene fra den rå kyllingen over på den ferdige.
0 # Rør sammen yoghurt, sitron og urter.
1 # La salaten stå framme på bordet hele kvelden. # Høyst to timer framme. Etterpå skal den i kjøleskapet.
0 # Kjøl kyllingen før du blander den med salaten.
0 # Skriv dato på boksen med rester.`, hint: "Følg den rå kyllingen. Hva kommer den i kontakt med?" },
    { n: [2, 5], sp: "En gjest har melkeallergi. Trykk på det som ikke går bra.", l: `0 # Les ingredienslisten på kjøttkakene.
1 # Bytt til laktosefri melk i sausen. # Laktosefri melk har fortsatt melkeprotein, og det er proteinet hen reagerer på.
0 # Lag gjestens porsjon først, i en ren kjele.
1 # Bruk samme sleiv i begge sausene. # Små mengder kan være nok. Bruk en egen sleiv.
0 # Bytt smøret i sausen med rapsolje.
1 # Ta av osten før du serverer. # Da ligger det igjen rester av melkeprotein. Lag en porsjon uten.
0 # Spør gjesten hva hen pleier å bruke.
0 # Bruk havredrikk merket melkefri.`, hint: "Melkeallergi handler om proteinet i melka, ikke om melkesukkeret." }
  ],
  I: [{ b: "korshygiene", n: [1, 4], d: `1 # kjott # rått kjøtt # kan ha bakterier som først dør når det varmes opp
1 # salat # salat med kjøttsaft # er forurenset og blir aldri varmet opp
2 # rodfjol # egen fjøl til rått kjøtt # holder bakteriene unna maten som er klar til å spises
2 # vask # vask mellom oppgavene # fjerner det du ikke kan se på hendene
3 # gronnfjol # egen fjøl til grønt # brukes til mat som skal spises rå` }],
  Q: `1 # Hva er farligst å gjøre med en fjøl du har skåret rå kylling på? # å kutte salat på den etterpå # å vaske den med varmt vann og såpe|å sette den til tørk stående|å legge den i oppvaskmaskinen # Salaten blir aldri varmet opp, så bakteriene lever videre. # Hvilken mat blir ikke varmet etterpå?
1 # Hvordan vet du **sikkert** at kyllingen er ferdig stekt? # Den er minst 75 °C på det tykkeste # Den er brun og sprø på begge sider|Den har stekt i nøyaktig ti minutter|Den lukter godt og sitter ikke fast # Farge, tid og lukt lurer deg. Termometeret gjør det ikke. # Hva kan måles?
1 # Hvilket telefonnummer ringer du når noen får pustevansker etter mat? # 113 # 110|112|116 117 # 113 er medisinsk nødhjelp. 110 er brann, 112 er politi, og 116 117 er legevakt. # Dette er akutt og farlig.
1 # Hvor leser du om det er melk i en saus? # i ingredienslisten # i kundeavisen|på prislappen|i oppskriften på baksiden # Allergener skal være framhevet der, for eksempel med fet skrift. # Hvor står det hva sausen er laget av?
2 # Hvorfor skal den allergifrie maten lages **først**? # Da er kniver, fjøl og sleiver helt rene # Da rekker den å bli kald før de andre spiser|Da slipper du å lese på pakkene etterpå|Da kan restene brukes i den andre maten # Jo lenger du har arbeidet, desto flere rester finnes det på utstyret. # Når er utstyret renest?
2 # Hvilken råvare trenger **ikke** egen fjøl eller vask før salaten kuttes? # agurk # kyllingfilet|kjøttdeig|rå laks # Agurk og salat skal begge spises rå og skylles før bruk. # Hvilken av dem spiser du rå?
2 # Hva er et **kritisk punkt** for en burger? # stekingen til 75 °C # at brødet er ferskt|at osten smelter jevnt|at løken er tynn nok # Etter stekingen kommer det ikke noe nytt steg som kan drepe bakteriene. # Hvor stoppes faren?
2 # Hva betyr det når det står **melk** med fet skrift i ingredienslisten? # at det er et allergen som skal framheves # at det er mest av den ingrediensen i varen|at melka kommer fra norske gårder|at varen må stå kaldt etter åpning # De 14 allergenene skal skille seg ut i listen. # Hvem trenger å finne ordet fort?
3 # Hvorfor er kokt ris som har stått lunken, et problem selv om du steker den godt? # Bakteriene kan ha laget en gift som tåler varme # Risen suger til seg så mye olje at bakteriene ikke dør|Steking lager nye bakterier inne i riskornene|Stivelsen gjør at panna aldri blir varm nok # *Bacillus cereus* kan lage gift mens risen er lunken. Varme dreper bakteriene, men ikke giften. # Hva kan bli igjen etter at bakteriene er døde?
3 # En hel biff kan stekes rosa inni, men ikke en karbonade. Hvorfor? # I kvernet kjøtt er bakteriene blandet inn # Karbonader har mer fett, og fett leder varme dårligere|Kjøttdeig er alltid eldre enn hele stykker|En biff er tynnere, så den blir fortere varm # På en hel biff sitter bakteriene utenpå, og der blir det svært varmt. Når kjøttet kvernes, kommer de inn i midten. # Hva skjer med overflaten når kjøttet kvernes?
3 # Du skal lage taco til fem. Én har cøliaki. Hva må du sjekke **i tillegg til** tortillaene? # krydderblandingen # tomatene|maisen|salaten # Ferdige blandinger kan være tilsatt hvete. Rene grønnsaker er glutenfrie. # Hvilken vare er satt sammen av flere ting?
3 # Hvem bør **ikke** lage mat til andre? # en som har hatt omgangssyke i natt # en som har et lite kutt under plaster og hanske|en som er forkjølet, men vasker hendene|en som har allergi mot nøtter # Norovirus smitter svært lett. Serveringssteder venter 48 timer etter at man er frisk. # Hva smitter lettest gjennom mat?
4 # Du mangler termometer. Hva er tryggest å lage til en stor gruppe? # suppe som får koke godt gjennom # burgere stekt på høy varme|kyllinglår på grillen|farsert biff med rød kjerne # Når det koker, er det nær 100 °C i hele gryta. De andre rettene kan være rå inni uten at du ser det. # I hvilken rett vet du at alt er blitt varmt?
4 # En kake er «uten nøtter», men er skåret med samme kniv som nøttekaka. Hva sier du til gjesten med nøtteallergi? # Den er ikke trygg for deg, for kniven har vært i nøttekaka # Den er trygg, for det er ingen nøtter i oppskriften|Du kan spise den hvis du tar det innerste stykket|Du kan smake litt først og se hvordan det går # Vær ærlig. Bittesmå rester kan være nok, og prøving er farlig. # Hvor kan nøttene ha kommet fra?
4 # Kjøleskapet har stått på 12 °C i natt. Hva bør du være **mest** nøye med å kaste? # rå kjøttdeig og kokt ris # smør og hard ost|syltetøy og ketchup|hele gulrøtter og epler # Bakterier vokser fort i fuktig mat med mye næring. Syre, salt, sukker og lite vann bremser dem. # Hvor har bakteriene det best?
4 # Hvorfor bør du skrive ned temperaturen når dere lager mat for andre? # Da kan dere vise og sjekke at maten var trygg # Da steker maten jevnere neste gang|Da slipper dere å måle flere enn én gang|Da blir gjestene mer imponert over kjøkkenet # Å skrive ned er en del av egenkontrollen. Feil blir oppdaget, og rutinene blir bedre. # Hva kan dere bruke tallene til hvis noen blir syke?
5 # En oppskrift sier: «Mariner kyllingen, stek den, og hell resten av marinaden over før servering.» Hva er feil? # Marinaden har ligget sammen med rå kylling # Marinade kan bare brukes til fisk|Kylling skal aldri marineres før steking|Marinaden gjør at kyllingen ikke blir varm nok # Kok marinaden opp først, eller hold av litt før kyllingen legges i. # Hva har marinaden vært i kontakt med?
5 # Pastasalat skal lages hjemme klokka 9 og spises på tur klokka 14. Hva er den beste planen? # Kjøl ned pastaen fort, og ha salaten i kjølebag med isposer # La pastaen stå lunken til dere drar, så den ikke stivner|Ha den i en termos, så den holder seg lunken hele veien|Pakk den varm i boks med lokk, så bakteriene ikke kommer inn # Fem timer lunkent er midt i faresonen. Kald mat må holdes kald hele veien. # Hvor lenge er maten i faresonen i hver plan?
5 # To løsninger når én av 20 gjester har eggallergi: lage én egen porsjon, eller lage alt uten egg. Hva er et godt argument for å lage **alt** uten egg? # Da kan ingen forveksle fatene, og alle spiser det samme # Mat uten egg holder seg i flere uker|Egg er farlig for alle som er på samme sted|Da trenger dere ikke lese på pakkene lenger # Én felles rett fjerner faren for forveksling. Men du må fortsatt lese ingredienslistene. # Hva kan gå galt når to fat ser like ut?
5 # Dere har én stekeovn og skal lage kyllinglår og glutenfrie rundstykker til en gjest med cøliaki. Hva er den største risikoen? # mel og smuler fra annen bakst på brettet # at rundstykkene smaker litt av kylling|at ovnen blir for varm til begge deler|at kyllingen blir glutenfri # Kylling har ikke gluten, men et gammelt brett med melrester har det. Bruk nytt bakepapir. # Hvor kan det ligge igjen gluten?`,
  X: [
    [2, 1, 5, (r, n) => { const [navn, bilde, slag, ing, all, treff] = r.av(RIV), G = [["gluten", "cøliaki"], ["melk", "melkeallergi"], ["nøtter", "nøtteallergi"], ["egg", "eggallergi"], ["fisk", "fiskeallergi"], ["soya", "soyaallergi"], ["sesam", "allergi mot sesam"], ["selleri", "selleriallergi"], ["sennep", "allergi mot sennep"]], fig = F.vare({ navn, bilde, slag, farge: "#3f7f8f", ingredienser: ing, allergener: all, side: "bak", vekt: "250 g", vis: "ingredienser" }), ja = r.bland(G.filter(g => treff.includes(g[0]))), nei = r.trekk(G.filter(g => !treff.includes(g[0])), 4), los = `I listen står ${og(all.map(a => `**${a}**`))}. ${treff.includes("gluten") ? "Hvete og havre er kornslag. Den som har cøliaki, må bruke varer merket glutenfri." : ""}`; if (n < 3) return { type: "valg", sp: "Én av gjestene kan **ikke** spise denne varen. Hvem?", fig, svar: `en med ${ja[0][1]}`, feil: nei.slice(0, 3).map(g => `en med ${g[1]}`), losning: los, hint: "Se etter ordene med fet skrift." }; if (ja.length > 1 && r.sjanse(.6)) return { type: "flervalg", sp: "Hvilke av gjestene kan **ikke** spise denne varen? Velg alle som passer.", fig, riktige: ja.map(g => `en med ${g[1]}`), feil: nei.slice(0, 3).map(g => `en med ${g[1]}`), losning: los, hint: "Se etter ordene med fet skrift. Husk at gluten finnes i flere kornslag." }; return { type: "valg", sp: "Bare én av disse gjestene kan spise varen uten problemer. Hvem?", fig, svar: `en med ${nei[0][1]}`, feil: (ja.length > 2 ? ja : [...ja, ["", ""]]).filter(g => g[1]).slice(0, 3).map(g => `en med ${g[1]}`).concat(ja.length < 3 ? ["ingen av dem"] : []).slice(0, 3), losning: `${los} ${stor1(nei[0][0])} står ikke i listen.`, hint: "Stryk gjestene som reagerer på noe i listen." }; }],
    [1.5, 1, 4, (r, n) => { const [navn, d] = r.av([["Kyllingsalaten", ["kutting ved benken", "på buffeten", "i sekken hjem"]], ["Fiskesuppa", ["på benken før servering", "på bordet", "mens dere rydder"]], ["Eggesmørbrødet", ["smøring på benken", "i skolesekken", "på pulten"]], ["Pastasalaten med skinke", ["blanding på benken", "på piknikbordet", "i bilen hjem"]]]), k = n < 3 ? 2 : 3, t = Array.from({ length: k }, () => 5 * r.hel(2, 7)), s = t.reduce((a, b) => a + b, 0); return rt({ sp: `${navn} har stått utenfor kjøleskapet slik:\n\n${t.map((m, i) => `• ${d[i]}: ${m} min`).join("\n")}\n\nHvor mange minutter er det igjen til den har stått framme i **to timer**?`, svar: 120 - s, enhet: "min", l: [[`${t.join("+")}=${s}`, "minutter framme"], [`120-${s}=${120 - s}`, "igjen"]], etter: "Tiden framme legges sammen. En kort tur innom kjøleskapet nullstiller ikke klokka.", hint: "Legg sammen all tiden framme. To timer er 120 minutter." }); }],
    [1.3, 3, 5, (r, n) => { const a = 60 * r.hel(17, 20) + 5 * r.hel(0, 9), ok = r.sjanse(.5), t = ok ? 5 * r.hel(12, 23) : 5 * r.hel(26, 46), b = a + t; return { type: "valg", sp: "Dere kjøler ned en stor gryte suppe og måler underveis. Er nedkjølingen god nok?", fig: F.tabell([["Klokka", "Suppa er"], [kl(a), "60 °C"], [kl(a + 5 * Math.round(t / 10)), "31 °C"], [kl(b), "10 °C"]]), svar: ok ? `Ja, den tok ${varer(t)}` : `Nei, den tok ${varer(t)}`, feil: [ok ? `Nei, den tok ${varer(t)}` : `Ja, den tok ${varer(t)}`, `Ja, den tok ${varer(Math.abs(t - 60) || 30)}`, "Det går ikke an å vite"], losning: `Fra ${kl(a)} til ${kl(b)} er det ${varer(t)}. Grensen er to timer fra 60 til 10 °C, så dette er ${ok ? "godt nok" : "for sakte. Bruk lavere former og kaldt vannbad neste gang"}.`, hint: "Regn ut tiden fra 60 til 10 °C. Grensen er to timer." }; }]
  ],
  V: { M: 2 },
  rask: `Kylling minst … inni # 75 °C # 55 °C|65 °C|100 °C
Kjøleskapet skal holde # 4 °C # 10 °C|−4 °C|15 °C
Medisinsk nødnummer # 113 # 110|112|911
Faresonen slutter ved # 60 °C # 20 °C|40 °C|100 °C
Rå til ferdig via fjøla # kryssmitte # allergi|gjæring|mørning
Stoff noen reagerer på # allergen # enzym|sporer|emulgator
Fryseren skal holde # −18 °C # −4 °C|0 °C|−40 °C
Framme på bordet, høyst # 2 timer # 6 timer|12 timer|et døgn`
});

/* ============================== METODER OG REDNINGSAKSJONER ============================== */
FIG.mebrun = () => F.bilde("bruning", { navn: true });
FIG.meemul = () => F.bilde("emulsjon", { navn: true });
FIG.mesaus = () => F.oppskrift({ tittel: "Soppsaus fra bunnen", porsjoner: 4, tid: "25 min", ting: [[250, "g", "sopp"], [1, "stk.", "løk"], [1, "ss", "rapsolje"], [1, "ss", "smør"], [2, "ss", "hvetemel"], [4, "dl", "grønnsakskraft"], [1, "dl", "matfløte"], [2, "ts", "sitronsaft"], ["", "", "salt og pepper"]], utstyr: ["vid stekepanne", "sleiv av tre", "visp"], steg: ["Del soppen i skiver. Finhakk løken.", "Varm olje og smør til det slutter å bruse. Brun halve soppen om gangen, uten å røre det første minuttet.", "Ha all soppen og løken i panna. Fres på middels varme til løken er blank.", "Strø over melet, rør, og la det frese i ett minutt.", "Hell i litt av kraften, og skrap løs det brune i bunnen. Spe med resten mens du rører.", "La sausen småkoke i fem minutter. Rør inn fløten.", "Smak til med sitron, salt og pepper."], tips: "Uten gluten: Dropp melet, og rør ut 1 ss maisstivelse i litt kaldt vann til slutt. Uten melk: Bruk bare olje, og havrebasert matfløte i stedet for vanlig fløte. Les på krafta også." });
const MEF = [
  ["Sausen har klumper", "Press den gjennom en sil", "Melet møtte varm væske før det var rørt ut."],
  ["Sausen er for tynn", "La den småkoke uten lokk", "Vannet damper bort, og smaken blir sterkere."],
  ["Suppa er for salt", "Spe med usaltet væske, og ha i mer grønnsaker", "Saltet blir ikke borte, men det fordeles på mer mat."],
  ["Gryta er passe tykk og passe salt, men smaker flatt", "Ha i litt syre, for eksempel sitron", "Syre får fram de andre smakene."],
  ["Soppen koker i sin egen saft", "Ta ut halvparten, og øk varmen", "Panna var for full, så vannet rakk ikke å dampe bort."],
  ["Majonesen har skilt seg", "Visp den dråpe for dråpe inn i en ny eggeplomme", "Oljen kom for fort, så dråpene fløt sammen."],
  ["Brødet er lyst og mykt i bunnen", "Sett det tilbake i ovnen uten form", "Da slipper dampen ut, og skorpa blir sprø."],
  ["Kjøttet er seigt i gryta", "Legg på lokk, og la det trekke en time til", "Bindevev trenger lang tid for å bli mykt."],
  ["Biffen er brent utenpå og kald inni", "Skru ned, eller gjør den ferdig i ovnen", "Varmen utenpå gikk fortere enn varmen inn til midten."]
];
lag({
  id: "mh10-mestre", kap: "Planlegge og lage", navn: "Metoder og redningsaksjoner", ikon: "🍳", om: "Velg riktig varme, forstå hva som skjer, og redd det som går galt.",
  forklar: () => [
    { t: "Hvorfor blir maten bedre hos noen, selv med samme oppskrift? Sjelden på grunn av hemmelige ingredienser. De vet hva som **skjer** i panna, og de retter opp underveis. Det kan læres.", f: F.redskap("stekepanne", { b: 170 }) },
    { t: "Første spørsmål: **Vil du ha brun eller myk?** Bruning begynner rundt 140 °C, når protein og sukker reagerer i tørr varme. Vann blir ikke varmere enn 100 °C. Så lenge det ligger vann i panna, blir ingenting brunt.", f: FIG.mebrun() },
    { t: "Derfor er **en full panne** den vanligste feilen. Kald, fuktig mat slipper vann, temperaturen faller, og maten koker i sin egen saft. Tørk av maten, varm panna først, og stek halvparten om gangen.", f: rad([[F.mat("sopp"), "brunes i to omganger"], [F.mat("torsk"), "tørkes før steking"]]) },
    { t: "Andre spørsmål: **Hvor kraftig skal det koke?** Fisk faller fra hverandre i fosskok og skal bare trekke. Pasta trenger bevegelse. Gryteretter vil småkoke lenge: Seigt bindevev blir til myk gelatin, men det tar timer.", f: F.bilde("koking", { navn: true }) },
    { t: "**Saus:** Stivelse i mel sveller og tykner i varm væske. Kommer melet rett i det varme, stivner utsiden av hver klump, og midten blir tørt mel. Rør det ut i kaldt først, eller i smør. Er det blitt klumper? Sil den, eller bruk stavmikser.", f: F.bilde("jevning", { navn: true }) },
    { t: "**Olje og vann** skiller seg, men eggeplomme holder små dråper fra hverandre. Kommer oljen for fort, flyter dråpene sammen, og majonesen «sprekker». Redning: ny eggeplomme i ren bolle, og visp den sprukne inn dråpe for dråpe.", f: FIG.meemul() },
    { t: "**For salt?** Salt forsvinner ikke. En rå potet suger bare opp salt vann, akkurat som den tar til seg vann ellers, så gryta blir like salt som før. Det som hjelper, er mer av alt det andre: usaltet væske, grønnsaker, bønner eller fløte. Smaker det **flatt**, er det ofte syre som mangler, ikke mer salt.", f: rad([[F.mat("sitron"), "syre løfter"], [F.mat("potet"), "ingen saltfjerner"]]) },
    { t: "Her får du brukt alt på 25 minutter: bruning i omganger, jevning, koking av bunnfallet og balanse til slutt. Smak **før** og **etter** sitronen. Det er den raskeste smaksleksjonen som finnes.", f: FIG.mesaus() }
  ],
  B: `1 # brune # å steke i tørr varme til maten får farge og ny smak
1 # småkoke # å la det boble så vidt, rett under full koking
1 # jevne # å gjøre en saus tykkere, for eksempel med mel
2 # emulsjon # små dråper av fett blandet i vann, eller omvendt
2 # trekke # å gjøre maten ferdig i væske som ikke bobler
2 # spe # å ha i væske litt om gangen mens du rører
3 # redusere # å koke bort vann så smaken blir sterkere
3 # koke ut panna # å løse opp det brune i bunnen med litt væske
3 # emulgator # stoff som holder fett og vann sammen, som i eggeplomme
4 # maillardreaksjonen # protein og sukker som blir brunt og smaksrikt i tørr varme
4 # denaturering # at proteiner endrer form av varme, syre eller pisking
4 # ettersteking # at temperaturen stiger litt etter at maten er tatt av varmen`,
  P: `1 # Maten blir ikke brun så lenge den ligger i vann # Alt blir brunt bare det koker lenge nok
1 # Panna skal være varm før maten legges i # Maten blir best når den legges i kald panne og kokes opp
2 # En overfylt panne gir kokt mat i stedet for stekt # Jo fullere panne, desto fortere blir alt brunt
2 # Mel røres ut i kald væske eller smør før det blir varmt # Mel klumper seg minst når det drysses rett i kokende væske
3 # Salt som er i suppa, må fordeles på mer mat # En rå potet trekker saltet ut av suppa
3 # Litt syre kan redde en rett som smaker flatt # Smaker det flatt, mangler det alltid salt
4 # Seigt kjøtt blir mørt av lang tid på svak varme # Seigt kjøtt blir mørt når du skrur opp til fosskok
4 # Kjøtt fortsetter å bli varmere en stund etter at det er tatt ut av ovnen # Temperaturen faller med en gang steken tas ut av ovnen
5 # Biffen brunes for smakens skyld, ikke for å stenge saften inne # Bruning lager et lokk som holder all kjøttsaften inne`,
  K: `1 # Sett stegene for å brune grønnsaker i riktig rekkefølge. # Tørk grønnsakene godt|Varm panna med olje|Legg i halvparten uten å røre|Snu når undersiden er brun|Ta dem ut, og stek resten # Tørr mat, varm panne og god plass gir farge.
2 # Lag en hvit saus. Sett stegene i rekkefølge. # Smelt smøret|Rør inn melet|Spe med melk litt om gangen|La sausen småkoke i fem minutter|Smak til med salt og muskat # Fettet legger seg rundt melkornene, så de ikke klumper seg.
3 # Majonesen har sprukket. Hvordan redder du den? # Ha en ny eggeplomme i en ren bolle|Visp inn den sprukne blandingen dråpe for dråpe|Øk til en tynn stråle når den tykner|Smak til med sitron # Den nye plommen gir mer emulgator, og små dråper kan holdes fra hverandre.
4 # En stek skal ut av ovnen til middag. Sett det siste arbeidet i rekkefølge. # Mål temperaturen midt i steken|Ta den ut litt før den er helt ferdig|La den hvile i 15 minutter|Kok ut langpanna og lag saus av sjyen|Skjær steken på tvers av fibrene # Mens steken hviler, jevner temperaturen seg ut, og du får tid til sausen.`,
  Y: `1 # Når vann koker, er det [100 °C|140 °C|200 °C]. Bruning begynner først rundt [140 °C|60 °C|100 °C]. # Derfor blir kokt mat aldri brun.
2 # Fisk skal [trekke|fosskoke|friteres] i suppa. Ellers faller den fra hverandre. # Fisk har lite bindevev, og kraftige bobler river den i stykker.
3 # Sausen er for tynn. Du kan [redusere den uten lokk|sette på lokk|ha i mer kraft], for da [damper vann bort|kommer det mer væske|fordamper saltet]. # Husk at en saus som kokes inn, også blir saltere.
4 # Eggeplomme inneholder [lecitin|gluten|stivelse], som er en [emulgator|syre|gjær]. # Den ene enden av stoffet trives i fett, og den andre i vann.`,
  S: [
    { n: [1, 4], sp: "Skal dette ha kraftig varme i kort tid eller svak varme i lang tid?", k: ["Kraftig og kort", "Svak og lang"], t: `0 # tynne strimler i wok
0 # en tynn biff
0 # sopp som skal bli brun
0 # tortillaer i tørr panne
0 # pizza i ovnen
1 # lammekjøtt i fårikål # Lam på bein har mye bindevev, som trenger tid.
1 # høyrygg i gryte
1 # tørkede bønner
1 # risgrøt
1 # løk som skal bli søt og gyllen`, hint: "Er biten tynn og mør, eller tykk og seig?" },
    { n: [2, 5], sp: "Hva er feilen: for mye varme, for lite varme eller for mye vann?", k: ["For mye varme", "For lite varme", "For mye vann"], t: `0 # Løken er svart i kantene og rå inni.
0 # Melkesausen har svidd seg i bunnen.
0 # Fisken i suppa er kokt i filler.
0 # Skorpa på brødet er svart, men midten er deigete.
1 # Pannekakene er bleke og seige.
1 # Vaflene setter seg fast og blir ikke sprø.
1 # Oljen brer seg ut, men løken freser ikke.
2 # Soppen ligger og putrer i brun saft. # Stek halvparten om gangen, så dampen slipper unna.
2 # Ovnspotetene er myke uten skorpe, for de ble ikke tørket.
2 # Den stekte risen er klissete, for den ble laget av dampende fersk ris.`, hint: "Hva ser du på maten: svidd, blekt eller vått?" }
  ],
  I: [
    { b: "koking", n: [1, 4], tr: "Hvilken gryte viser @? Trykk på den.", o: { nr: false }, ei: { trekke: "posjere" }, d: `1 # trekke # å trekke # væsken er varm og urolig, men bobler nesten ikke; passer til fisk
1 # smaakoke # å småkoke # små bobler stiger rolig; passer til gryteretter og saus
2 # fosskoke # å fosskoke # store bobler og mye bevegelse; passer til pasta
3 # posjere # å posjere # den forsiktigste varmen av de fire; brukes til egg uten skall` },
    { b: "bruning", n: [2, 5], tr: "Hvilken skive er @? Trykk på den.", o: { nr: false }, sp: "Hvor langt er bruningen kommet der spørsmålstegnet står?", d: `1 # blek # ikke brunet # her har det vært for lav varme eller for mye vann
2 # lys # så vidt gyllen # her har bruningen nettopp begynt
2 # brun # gyllenbrun # her er det mest smak, uten at noe er bittert
3 # svidd # svidd # her er det bittert og svart, og det skjæres bort` }
  ],
  Q: `1 # Soppen din blir grå og bløt i stedet for brun. Hva er den vanligste årsaken? # Det er for mye i panna # Det er for lite salt i panna|Soppen er kuttet for tynt|Panna er for stor # Soppen slipper vann. Med god plass damper det bort. # Hva skjer med alt vannet i soppen?
1 # Hva gjør du før du legger fiskefileten i panna? # tørker den med papir # legger den i vann|strør på sukker|varmer den i mikroen # Vannet på overflaten må dampe bort før fisken kan bli brun. # Hva hindrer bruning?
1 # Hvilken metode passer best til fisk i suppe? # trekke rett under kokepunktet # fosskoke uten lokk i ti minutter|småkoke i en time|steke den mørk i smør først # Fisk er ferdig når den flaker seg, ofte på 3–4 minutter. # Tåler fisk kraftige bobler?
1 # Hvorfor rører du melet ut i kaldt vann før det skal i sausen? # for at det ikke skal klumpe seg # for at sausen skal bli brunere|for at melet skal heve seg|for å vaske bort melsmaken # I kaldt vann skiller kornene lag. I varmt vann stivner de sammen med en gang. # Hva skjer med stivelse i varm væske?
2 # Suppa er blitt for salt. Hva hjelper **best**? # mer usaltet væske og grønnsaker # en rå potet som tas ut etterpå~Poteten tar opp salt vann, men den gjør ikke resten av suppa mindre salt.|mer pepper og litt chili|å koke den lenger uten lokk~Da damper vannet bort, og suppa blir enda saltere. # Saltet må fordeles på mer mat. # Blir det mindre salt, eller mer av alt annet?
2 # Gryteretten smaker tamt, men er salt nok. Hva prøver du først? # litt sitron eller eddik # mer mel|mer vann|et kvarter til på full varme # Syre framhever de andre smakene. Ha i litt om gangen. # Hvilken grunnsmak mangler ofte?
2 # Hva skjer når du skraper løs det brune i panna med litt vann? # Du får smak til sausen # Du fjerner det som er giftig|Du kjøler ned panna så den ikke slår seg|Du gjør panna ren for bakterier # Det brune er smaksstoffer fra steking. Å løse dem i væske kalles å koke ut panna. # Hva er det brune belegget?
2 # Hvorfor blir potetene i ovnen sprøere når de ligger spredt utover brettet? # Dampen slipper lettere unna # Oljen blir varmere av bakepapiret|Potetene tar til seg mindre salt|Ovnen bruker mindre strøm # Ligger de tett, blir de dampet i stedet for stekt. # Hva må bort før skorpa kan bli sprø?
3 # Hvorfor blir høyrygg mør etter to timer i gryta, mens ytrefilet blir tørr? # Høyrygg har mye bindevev som blir til gelatin # Høyrygg er kuttet i mindre biter|Ytrefilet har for mye fett til å kokes|Ytrefilet tar til seg vann fra gryta og sprekker # Møre stykker har lite bindevev og bare mister saft. # Hva finnes i seige stykker som kan smelte?
3 # Du rører maisstivelse rett i kokende gryte, og det blir klumper. Hvorfor? # Utsiden av klumpene stivner før vannet når midten # Maisstivelse kan bare brukes i kald mat|Gryta var for liten til så mye stivelse|Maisstivelse inneholder gluten som binder seg # Rør den ut i litt kaldt vann først. # Hva skjer på utsiden av klumpen med en gang?
3 # Hvorfor skal en stek hvile i 10–15 minutter før den skjæres? # Temperaturen jevner seg ut, og mindre saft renner ut # Da rekker den å bli kald nok til å spises|Da trekker saltet ut av kjøttet igjen|Da stopper stekingen med en gang # Kjøttsaften blir tykkere når den kjølner litt, og da renner mindre ut på fjøla. # Hva skjer med saften?
3 # Hva er forskjellen på karamellisering og maillardreaksjonen? # Karamellisering trenger bare sukker # Karamellisering skjer i vann på 100 °C|Maillardreaksjonen skjer bare i sjokolade|Det er to ord for det samme # Maillardreaksjonen trenger både protein og sukker og begynner rundt 140 °C. Sukker alene brunes fra rundt 160 °C. # Hvilke stoffer må være til stede?
4 # Vinaigretten skiller seg etter to minutter. Hva kan holde den sammen lenger? # en teskje sennep # litt mer eddik|et par isbiter|en klype sukker # Sennep har stoffer som virker som emulgator. # Hva trenger olje og vann for å holde sammen?
4 # Du doblet væsken ved en feil. Hvordan redder du smaken på sausen uten å starte på nytt? # koker den inn før den saltes # setter på lokk og koker lenge|har i dobbelt så mye mel med en gang|heller den over i en mindre kjele # Kok bort vannet i en vid kjele uten lokk. Vent med saltet, for det blir igjen. # Hva må ut av kjelen igjen?
4 # Hvorfor blir stekt ris best av gårsdagens ris? # Den er tørrere, så kornene steker i stedet for å dampe # Den har tatt opp mer salt i kjøleskapet|Den er myk og klistrer bedre sammen|Den har gjæret litt, og det gir smak # Husk at den må være kjølt fort ned og stått kaldt. # Hva er forskjellen på overflaten?
4 # En oppskrift sier «brun kjøttet for å stenge saften inne». Hva er riktig? # Bruning gir smak, men stenger ikke saften inne # Bruning gjør kjøttet vanntett i flere timer|Bruning gir farge, men ingen smak|Bruning må alltid gjøres i vann først # Brunet kjøtt mister omtrent like mye saft som ubrunet. Vi bruner fordi det smaker mer. # Freser det i panna også etter at skorpa er dannet?
5 # Pannekakene ble seige. Røra ble vispet kraftig i ti minutter og stekt med en gang. Hva endrer du? # visper kortere og lar røra hvile # har i mer mel og visper lenger|steker dem på lavere varme med lokk|bytter ut melka med kokende vann # Mye visping lager et sterkt glutennett. Hvile lar melet svelle, og nettet slapper av. # Hva dannes når mel og vann bearbeides?
5 # Du skal lage saus uten gluten og uten melk som likevel er rund og blank. Hvilken plan holder? # maisstivelse i kaldt vann, kraft og litt olje på slutten # hvetemel og margarin, spedd med laktosefri melk~Hvetemel har gluten, og laktosefri melk har fortsatt melkeprotein.|smør og potetmel, spedd med havrefløte~Smør er laget av melk.|byggmel og rapsolje, spedd med vann~Bygg inneholder gluten. # Sjekk begge kravene for hver ingrediens. Les også på krafta. # Ta ett krav om gangen: gluten først, så melk.
5 # Laksen er perfekt på kanten, men glassaktig i midten, og gjestene sitter til bords. Hva er lurest? # sette den i ovnen på 120 °C i noen minutter # steke den videre på full varme|servere den og si at den skal være slik|legge den i kokende vann # Mild varme rundt hele biten rekker inn til midten uten å tørke ut kantene. # Hvordan får du varmen inn uten å brenne utsiden?
5 # To grupper lager samme tomatsaus. Den ene smaker surt og skarpt, den andre rundt. Hva er den mest sannsynlige forskjellen? # Den ene har kokt lenger og fått litt sødme fra løk # Den ene brukte en rød gryte|Den ene rørte alltid med klokka|Den ene saltet før de kuttet løken # Tid og søt, mykstekt løk demper syren. Et lite stykke smør eller en klype sukker kan også hjelpe. # Hva kan balansere syre?`,
  X: [
    [1.8, 1, 5, (r, n) => { const l = r.trekk(MEF, 4), x = l[0]; return n < 3 || r.sjanse(.4) ? { type: "valg", sp: `**${x[0]}.** Hva gjør du?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `${x[1]}. ${x[2]}` , hint: "Hva er det for mye eller for lite av?" } : n < 5 && r.sjanse(.5) ? { type: "par", sp: "Hvilken redning passer til hvert problem?", par: l.map(y => [y[0], y[1]]), losning: l.map(y => `**${y[0]}:** ${y[1]}.`).join("\n") } : { type: "valg", sp: `**${x[0]}.** Hva er grunnen?`, svar: x[2], feil: l.slice(1).map(y => y[2]), losning: `${x[2]} Løsning: ${x[1].toLowerCase()}.`, hint: "Forestill deg hva som skjer i gryta eller panna." }; }],
    [1.2, 2, 5, (r, n) => { const L = r.av([1, 1.5, 2, 2.5, 3]), g = r.av([1.2, 1.4, 1.5, 1.6]), maal = r.av([.8, 1]), tot = rund(L * 10 * g, 1), nd = rund(tot / maal, 3), md = rund(nd - L * 10, 3), mer = md / 10, lk = Math.abs(mer - rund(mer, 1)) < 1e-9 ? "=" : "\\approx"; return rt({ sp: `Suppa er på **${tall(L)} liter** og har **${tall(g)} g salt per desiliter**. Det er for mye. Du vil ned til **${tall(maal)} g per desiliter**.\n\nHvor mange liter usaltet væske må du ha i? Rund av til én desimal.`, svar: rund(mer, 1), enhet: "liter", tol: .051, l: [[`${tall(L * 10)}\\cdot${tall(g)}=${e10(tot, "g")}`, "salt i gryta"], [`${tall(tot)}:${tall(maal)}=${e10(nd, "dl")}`, "så mye suppe trengs"], [`${tall(nd)}-${tall(L * 10)}=${e10(md, "dl")}`, "mer væske"], [`${tall(md)}:10${lk}${e10(rund(mer, 1), "liter")}`, "gjort om til liter"]], etter: "Saltmengden er den samme hele tiden. Det er bare væsken som øker.", hint: "Hvor mange gram salt er det i hele gryta? Det tallet endrer seg ikke." }); }],
    [1.1, 1, 4, (r, n) => { const f = r.av([[2, 5, "tynn"], [3, 5, "vanlig"], [4, 5, "tykk"]]), dl = 5 * r.hel(2, n < 3 ? 6 : 8) - (n > 2 ? r.av([0, 2.5]) : 0), ss = rund(dl * f[0] / 5, 1); return rt({ sp: `Til en ${f[2]} saus bruker du ${f[0]} ss mel til 5 dl væske.\n\nHvor mange spiseskjeer mel trenger du til **${tall(dl)} dl**?`, svar: ss, enhet: "ss", l: [[`${tall(dl)}:5=${tall(rund(dl / 5, 2))}`, "faktoren"], [`${tall(rund(dl / 5, 2))}\\cdot${f[0]}=${e10(ss, "ss")}`, "mel"]], hint: "Hvor mange ganger går 5 dl opp i væsken?" }); }]
  ],
  rask: `Koke bort vann # redusere # jevne|spe|trekke
Vann koker ved # 100 °C # 75 °C|140 °C|200 °C
Bruning fra ca. # 140 °C # 60 °C|100 °C|37 °C
Tykne saus med mel # jevne # panere|spe|sile
Fett og vann sammen # emulsjon # gelé|deig|lake
Lecitin finnes i # eggeplomme # eggehvite|sukker|salt
Litt væske om gangen # spe # sile|heve|mose
Fisk i suppe skal # trekke # fosskoke|heve|gjære`
});

/* ============================== BÆREKRAFTIG HVERDAGSMAT ============================== */
FIG.mibygg = () => F.oppskrift({ tittel: "Byggotto med rotgrønnsaker og bønner", porsjoner: 4, tid: "50 min", bilde: F.mat("byggryn"), ting: [[3, "dl", "byggryn"], [1, "stk.", "løk"], [2, "stk.", "gulrøtter"], [200, "g", "kålrot"], [2, "ss", "rapsolje"], [1, "l", "varm grønnsakskraft"], [1, "boks", "hvite bønner"], [100, "g", "grønnkål"], [50, "g", "revet lagret ost"], [1, "stk.", "sitron"]], utstyr: ["vid gryte", "sleiv", "skjærefjøl og kniv", "rivjern"], steg: ["Hakk løken. Skjær gulrot og kålrot i små terninger, og strimle grønnkålen.", "Fres løk og rotgrønnsaker i oljen i fem minutter. Rør inn byggrynene.", "Hell i en tredel av kraften. La det småkoke, og rør av og til.", "Spe med resten av kraften etter hvert som den kokes inn, i alt 30–35 minutter. Smak: Grynene skal være møre med litt tygg.", "Skyll bønnene, og varm dem i gryta sammen med grønnkålen de siste fem minuttene.", "Ta gryta av plata. Rør inn osten, og smak til med sitron, salt og pepper."], tips: "Uten gluten: Bruk rundkornet ris i stedet for bygg, og regn 20 minutter. Uten melk: Dropp osten, og rør inn 1 ss olje og litt ekstra sitron. Les alltid på krafta." });
const MIK = [["storfe", "storfekjøtt"], ["lam", "lammekjøtt"], ["svin", "svinekjøtt"], ["kylling", "kylling"], ["laks", "laks"], ["fisk", "torsk"], ["belg", "linser"], ["egg", "egg"]];
FIG.miklima = () => F.soyler(MIK.filter(x => x[0] !== "lam").sort((a, b) => F.MATTALL.klima[b[0]] - F.MATTALL.klima[a[0]]).map(x => [x[0] === "svin" ? "svin" : x[1].replace("kjøtt", ""), F.MATTALL.klima[x[0]]]), { over: true, enhet: "kg CO₂-ekv. per kg" });
FIG.mirester = () => F.bilde("rester", { navn: true });
// Måneder i butikk, norsk vare: [første, siste] (kan gå over nyttår)
const MISES = [["asparges", 5, 6], ["brokkoli", 6, 10], ["squash", 6, 9], ["sukkererter", 7, 9], ["mais", 8, 9], ["gresskar", 9, 11], ["rosenkål", 9, 1], ["grønnkål", 9, 3], ["purre", 7, 2], ["blomkål", 6, 10], ["rabarbra", 5, 9], ["reddik", 5, 10]], MND = "januar februar mars april mai juni juli august september oktober november desember".split(" "), iSes = (x, m) => x[1] <= x[2] ? m >= x[1] && m <= x[2] : m >= x[1] || m <= x[2];
FIG.misesong = () => F.tabell([["Norsk vare", "I butikk (ca.)"], ...MISES.slice(0, 9).map(x => [x[0], `${MND[x[1] - 1]}–${MND[x[2] - 1]}`])]);
const MIR = [
  ["en halv boks kikerter", "hummus"], ["kokte poteter", "pytt i panne"], ["tørt brød", "krutonger"], ["slappe gulrøtter", "glatt gulrotsuppe"], ["brune bananer", "bananbrød"], ["kokt ris fra i går, godt kjølt", "stekt ris"], ["skrotten av en stekt kylling", "kyllingkraft"], ["yoghurt som er blitt ekstra syrlig", "marinade eller scones"]
];
lag({
  id: "mh10-middag", kap: "Planlegge og lage", navn: "Bærekraftig hverdagsmat", ikon: "🥘", om: "Sett sammen en middag som er god for kroppen, lommeboka og kloden.",
  forklar: () => [
    { t: "Klokka er halv fem, alle er sultne, og du skal lage middag. Kan den være god, billig, sunn og bærekraftig på samme tid? Sjelden perfekt på alle fire, men ganske bra på alle. Det handler om å vite **hvilke valg som betyr mest**.", f: F.bilde("tallerkener", { navn: true }) },
    { t: "Det største valget for klimaet er **hva** du spiser, ikke hvor langt det har reist. Her er tall for mat som spises i Norge (2021). Merk hvor stor forskjellen er mellom storfe og belgvekster.", f: FIG.miklima() },
    { t: "Men ingen spiser et kilo. Regn **per porsjon**, og se på hele retten. Å blande halvparten linser i kjøttsausen gir nesten like stor virkning som å la være hver andre gang, og smaken av kjøttsaus er der fortsatt.", f: F.steg([["0,125\\cdot23,7\\approx3,0", "kg CO₂-ekv. for 125 g storfekjøtt"], ["0,0625\\cdot23,7+0,0625\\cdot2,0\\approx1,6", "kg når halvparten er linser"]]) },
    { t: "Prøv selv: Finn to porsjoner som gir omtrent like stort avtrykk.", f: F.sim("klimamat", { vare: "kylling", g: 150 }) },
    { t: "**Sesong** gjør maten billigere og bedre. Mye norsk grønt finnes hele året fra lager: gulrot, kål, kålrot og løk. Annet er på sitt beste bare noen uker.", f: FIG.misesong() },
    { t: "**Mat du kaster, er det dårligste kjøpet.** I 2024 ble det kastet 73 kg mat per innbygger i Norge, og nesten halvparten av det hjemme. Lag derfor «plan B» før du handler: Hva kan bli til noe nytt i morgen?", f: FIG.mirester() },
    { t: "Bærekraft har flere sider enn klima. Sild, sei, grovt korn, belgvekster og grønnsaker er både sunt og lett for klimaet. Kjøtt fra sau og ku som beiter i utmarka, bruker areal vi ikke kan dyrke mat på, men gir høye utslipp av metan. Prisen avgjør også hva folk kan velge. Gode valg er **avveininger**, og det er lov å lande på ulike svar." },
    { t: "Her er en middag som treffer på mye: norsk korn, rotgrønnsaker som finnes hele vinteren, og bønner som gir protein. Den koster lite og tåler å stå til i morgen.", f: FIG.mibygg() }
  ],
  B: `1 # sesong # tiden på året da en råvare er moden der du bor
1 # belgvekster # bønner, linser, kikerter og erter
1 # matsvinn # mat som kunne vært spist, men som blir kastet
2 # klimaavtrykk # klimagassene som slippes ut når maten blir til
2 # utmark # fjell og skog der dyr kan beite, men der vi ikke dyrker korn
3 # bærekraft # å dekke behovene våre uten å ødelegge for dem som kommer etter
3 # drøvtygger # dyr som ku, sau og rein, som kan leve av gress
3 # metan # klimagass som dannes når drøvtyggere fordøyer gress
4 # CO₂-ekvivalent # felles mål som gjør at ulike klimagasser kan legges sammen
4 # avveining # å veie fordeler og ulemper mot hverandre`,
  P: `1 # Hva du spiser, betyr som regel mer for klimaet enn hvor langt maten har reist # Kortreist mat har alltid lavest klimaavtrykk
1 # Belgvekster gir både protein og fiber # Du får bare protein av kjøtt og egg
2 # Å bruke opp restene er både billig og bra for miljøet # Matsvinn gjør ingen forskjell når maten er billig
2 # Gulrot og kål fra lager kan være norske også i mars # Alle norske grønnsaker er borte om vinteren
3 # Du kan kutte mye ved å bytte ut en del av kjøttet # Det hjelper bare hvis alle slutter helt med kjøtt
3 # Et tall per kilo sier ikke alt, fordi porsjonene er ulike # Tall per kilo er alltid det samme som tall per porsjon
4 # Beitedyr kan bruke gress fra steder der vi ikke kan dyrke korn # Kjøtt fra beite har ingen klimautslipp
4 # En bærekraftig middag må også være noe folk har råd til og liker # Bærekraft handler bare om utslipp av CO₂
5 # To personer kan veie hensynene ulikt og begge ha gode argumenter # Det finnes alltid ett valg som er best på alle måter`,
  K: `1 # Du skal lage middag av det du har. Sett stegene i rekkefølge. # Se hva som må brukes først|Velg en rett som passer til det|Skriv opp det som mangler|Handle bare det på listen # Da bestemmer maten i kjøleskapet retten, ikke omvendt.
2 # Sett middagene etter klimaavtrykk for proteinet, høyest først (samme mengde). # biff av storfe|laksefilet|kyllingfilet|torskefilet|linser # Omtrent 24, 8, 5,5, 3 og 2 kg CO₂-ekvivalenter per kilo (norske tall, 2021). # Drøvtygger øverst, belgvekster nederst.
3 # Sett endringene etter hvor mye de vanligvis betyr for klimaavtrykket til en kjøttgryte, størst først. # Bytte storfekjøttet med bønner|Bytte halvparten av kjøttet med bønner|Bytte til løk fra en gård i nærheten # Råvaren betyr mest. Frakten av løk er en svært liten del.`,
  Y: `1 # Linser, bønner og kikerter er [belgvekster|korn|rotgrønnsaker] og gir mye [protein og fiber|vitamin B12|mettet fett]. # B12 finnes naturlig bare i mat fra dyr.
2 # Storfe er [drøvtyggere|enmagede dyr] og slipper ut [metan|oksygen|nitrogen]. Derfor er klimaavtrykket høyt. # Metan er en sterk klimagass.
3 # Av matsvinnet i Norge skjer [nesten halvparten|en tidel|alt] i [husholdningene|fiskeindustrien|butikkene]. # 35 av 73 kg per innbygger i 2024.
4 # Et argument for norsk beite er at dyra bruker [utmark|kornåkre|drivhus] vi ikke kan dyrke mat på. Et argument mot er utslippet av [metan|vanndamp|salt]. # Begge argumentene stemmer. Derfor blir folk uenige om hvor mye de skal veie.`,
  S: [
    { n: [1, 3], sp: "Hvilken gruppe hører råvaren til?", k: ["Belgvekst", "Korn", "Rotgrønnsak"], t: `0 # røde linser
0 # kikerter
0 # hvite bønner
0 # erter
1 # byggryn
1 # havre
1 # rug
1 # hvete
2 # kålrot
2 # gulrot
2 # rødbete
2 # pastinakk`, antall: 6, hint: "Vokser den i belg, på strå eller under jorda?" },
    { n: [3, 5], sp: "Hva slags argument er dette?", k: ["Klima og natur", "Økonomi", "Helse"], t: `0 # Drøvtyggere slipper ut metan.
0 # Beite kan hindre at landskapet gror igjen.
0 # Mindre svinn betyr at mindre må produseres.
1 # En boks bønner koster mindre enn en pakke kjøttdeig.
1 # Norske bønder trenger inntekt for å drive videre.
1 # Sesongvarer er ofte på tilbud.
2 # Belgvekster gir mye fiber.
2 # Fet fisk har omega-3.
2 # Fullkorn hører hjemme i flere måltider hver dag.`, hint: "Handler det om natur, penger eller kropp?" }
  ],
  I: [{ b: "rester", n: [1, 3], sp: "Hvilken rest er det spørsmålstegnet viser til?", d: `1 # brod # tørt brød # kan bli til krutonger, strøbrød eller varme smørbrød
1 # potet # kokte poteter # kan bli til potetsalat, lapskaus eller stekte skiver
1 # banan # brune bananer # er søte og passer i bananbrød eller smoothie
1 # gront # slappe grønnsaker # kan kokes til suppe og kjøres glatt` }],
  Q: `1 # Hvilket bytte senker klimaavtrykket til en kjøttsaus **mest**? # halve kjøttmengden mot linser # utenlandsk løk mot norsk løk|tomat på glass mot tomat på boks|spagetti mot makaroni # Kjøttet står for det meste av utslippet i retten. # Hvilken ingrediens har høyest avtrykk?
1 # Hva er byggotto? # en rett der byggryn kokes som i risotto # en suppe som er bygd i flere lag|et flatbrød av byggmel|en salat med rå byggryn # Bygg er et av kornslagene vi dyrker mye av i Norge. # Kjenner du igjen begge delene av ordet?
1 # Hva er lurest å gjøre **før** du handler til middag? # se hva som må brukes opp # finne den dyreste oppskriften|kjøpe det som er på tilbud, og så bestemme|vaske kjøleskapet tomt # Da unngår du svinn og bruker mindre penger. # Hva vet du ikke før du åpner kjøleskapet?
1 # Hvilken av disse gir både mye protein og lavt klimaavtrykk? # linser # storfekjøtt|agurk|smør # Agurk har lavt avtrykk, men lite protein. # Stryk først de som ikke har mye protein.
2 # Det er mars, og du vil bruke norske grønnsaker. Hva passer? # kålrot, gulrot og hodekål # asparges, mais og squash|sukkererter, reddik og brokkoli|jordbær, tomat og gresskar # Rotgrønnsaker og hodekål holder seg på lager hele vinteren. # Hva kan ligge lenge på et kjølig lager?
2 # Hvorfor er tall per **porsjon** ofte mer nyttige enn tall per **kilo**? # Vi spiser ulike mengder av ulike varer # Kilotallene er alltid målt feil|Porsjoner veier alltid like mye|Klimagasser kan ikke måles per kilo # Vi spiser kanskje 125 g kjøtt og 20 g ost. Da må mengden tas med. # Hvor mye ost ligger det på en brødskive?
2 # En familie bytter kjøttdeig med bønner én dag i uka. Hva annet enn klimaet kan de tjene på? # mer fiber og lavere matutgifter # mer vitamin B12 og mindre salt|kortere koketid på all annen mat|mat som ikke trenger kjøleskap etterpå # Belgvekster er blant de billigste proteinkildene og har mye fiber. # Hva inneholder bønner som kjøtt mangler?
2 # Hvor i Norge kastes det mest mat? # hjemme hos folk # i butikkene|på restauranter|på gårdene # 35 av 73 kg per innbygger i 2024 ble kastet i husholdningene. # Tenk på hvor maten er til slutt.
3 # Klassen skal lage «klimavennlig taco» uten å miste tacofølelsen. Hvilken plan er best? # halvparten bønner, halvparten kjøttdeig, og mye grønt # vanlig taco, men lefser fra et bakeri i nærheten|bare grønnsaker, uten krydder og saus|dobbelt så mye ost i stedet for kjøtt # Smak og krydder er der, og den største utslippskilden halveres. Ost har høyt klimaavtrykk per kilo. # Hvilken ingrediens betyr mest, og hva skaper smaken?
3 # «Jeg kjøper bare kortreist, så da er maten min klimavennlig.» Hva er det beste svaret? # Frakt er oftest en liten del, så det betyr mer hva du kjøper # Kortreist mat har alltid høyere utslipp enn importert mat|Det stemmer for alt unntatt frukt og grønnsaker|Frakt betyr ingenting for noen matvarer # For de fleste matvarer er frakten under en tidel av utslippet. Fly er unntaket. # Hvor stor del er frakten av det hele?
3 # Hvilken matvare gir jern, protein og fiber i samme rett uten kjøtt? # linser # ris|potetmel|kokosmelk # Ha i paprika eller sitron, for vitamin C øker opptaket av jern. # Hvilken er en belgvekst?
3 # Fisken i fryseren skal tines til i morgen. Hva er det beste? # i kjøleskapet over natta # på benken til i morgen tidlig|i varmt vann i en time|på varmeovnen under en klut # I kjøleskapet blir overflaten aldri så varm at bakteriene trives. # Hvor er det kaldt hele tiden?
4 # Hva er det beste argumentet **for** å spise noe norsk lammekjøtt, selv om utslippet per kilo er høyt? # Sauen kan gjøre gress i utmarka om til mat # Lam har lavere utslipp enn linser|Metan fra sau er ikke en klimagass|Sauen trenger ikke noe areal # Bare omtrent 3 % av Norge er jordbruksareal. Fjellbeite gir mat der vi ikke kan dyrke korn. # Hva spiser sauen, og hvor?
4 # Hva er det beste argumentet **mot** å bruke beite som grunn til å spise mye storfe? # Utslippet av metan er høyt, og dyra får også kraftfôr # Kyr kan ikke fordøye gress|Beitedyr finnes ikke i Norge lenger|Alt gress i Norge er importert # Et valg kan ha en god side og likevel være dyrt for klimaet når mengden blir stor. # Hva kommer ut av fordøyelsen til en drøvtygger?
4 # En gryte har 500 g kjøttdeig, og avtrykket er høyt. Du bytter 250 g mot 250 g kokte linser. Hva skjer med avtrykket fra disse to ingrediensene? # Det blir omtrent halvert # Det forsvinner nesten helt|Det blir det samme, for vekten er lik|Det synker med en tidel # Halvparten av kjøttet er igjen, og linsene legger til svært lite. # Hvor mye av kjøttet er igjen?
4 # Du skal lage middag for 30 kroner per person. Hva tar du bort eller bytter **først** i en laksemiddag med asparges i februar? # aspargesen, som er importert og utenfor sesong # potetene, som er det billigste på tallerkenen|gulrøttene, som finnes på norsk lager|vannet på bordet, som er gratis # Asparges i februar har reist langt, noen ganger med fly, og er dyr. # Hva er dyrest i forhold til det du får?
5 # Tre venner er uenige: Aksel vil ha billigst, Hedda vil ha lavest utslipp, og Jonas vil ha mest norsk. Hvilken middag kommer best ut for alle tre? # byggryn med kålrot, erter og løk # biff med norske poteter|risgryn med reker og avokado|importert kikertburger med asparges # Bygg, kålrot, erter og løk dyrkes i Norge, koster lite og har lavt utslipp. # Stryk rettene som taper klart på ett av kravene.
5 # En rapport sier at en matvare har dobbelt så høyt avtrykk som i en annen rapport. Hva er den **mest nyttige** reaksjonen? # sjekke hva som er regnet med, og hvor maten kommer fra # velge den rapporten som passer best til det du liker|slå fast at en av rapportene må være juks|la være å bruke tall når du velger mat # Dyrehold, avskoging og regnemåte varierer. Begge kan ha rett for hvert sitt sted. # Hva kan være ulikt i to beregninger?
5 # Hvilken av disse «grønne» middagene er minst gjennomtenkt? # flyfraktede bær og bønner fra et annet verdenshjørne # linsesuppe med brød fra i går|sei med norske poteter og kål|omelett med rester av grønnsaker # Plantemat har som regel lavt avtrykk, men flyfrakt kan snu regnestykket. # Hva slags frakt gir klart mest utslipp?
5 # Du skal begrunne middagen din for en sensor. Hvilken setning er sterkest? # «Jeg byttet halve kjøttet med linser. Det halverer nesten avtrykket fra kjøttet og gir mer fiber.» # «Jeg valgte denne retten fordi den er kjempesunn og veldig bra for miljøet.»|«Alle vet at linser er best, så da ble det linser.»|«Retten er bærekraftig, for oppskriften lå på en fin nettside.» # Et godt valg begrunnes med hva du gjorde, hva det førte til, og hvor mye. # Hvilken setning kan kontrolleres?`,
  X: [
    [2, 2, 5, (r, n) => { const K = F.MATTALL.klima, [a, b] = r.trekk(MIK, 2), g = 25 * r.hel(4, 7), p = r.av([2, 4, 5]), ut = g * p / 1000 * K[a[0]], tab = F.tabell([["Matvare", "kg CO₂-ekv. per kg"], ...r.bland([a, b]).map(x => [x[1], tall(K[x[0]])])]); if (n < 4) return rt({ sp: `Du lager middag til **${p}** med ${g} g **${a[1]}** til hver.\n\nHvor mange kilo CO₂-ekvivalenter gir det? Rund av til én desimal.`, fig: tab, svar: rund(ut, 1), enhet: "kg", tol: .051, l: [[`${p}\\cdot${g}=${e10(p * g, "g")}=${e10(p * g / 1000, "kg")}`, a[1]], [`${tall(p * g / 1000)}\\cdot${tall(K[a[0]])}${lik(ut, rund(ut, 1))}${e10(rund(ut, 1), "kg")}`, "CO₂-ekvivalenter"]], hint: "Finn vekten i kilo først." }); const [h, l] = K[a[0]] > K[b[0]] ? [a, b] : [b, a], d = rund(g * p / 1000 * (K[h[0]] - K[l[0]]), 6); return rt({ sp: `En rett til **${p}** har ${g} g **${h[1]}** til hver. Du bytter det med like mye **${l[1]}**.\n\nHvor mange kilo CO₂-ekvivalenter sparer du? Rund av til én desimal.`, fig: tab, svar: rund(d, 1), enhet: "kg", tol: .051, l: [[`${p}\\cdot${g}=${e10(p * g, "g")}=${e10(p * g / 1000, "kg")}`, "så mye byttes"], [`${tall(K[h[0]])}-${tall(K[l[0]])}=${tall(rund(K[h[0]] - K[l[0]], 1))}`, "forskjell per kilo"], [`${tall(p * g / 1000)}\\cdot${tall(rund(K[h[0]] - K[l[0]], 1))}${lik(d, rund(d, 1))}${e10(rund(d, 1), "kg")}`, "spart"]], hint: "Finn forskjellen per kilo, og gang med vekten i kilo." }); }],
    [1.5, 1, 4, (r, n) => { const m = r.hel(1, 12), ja = MISES.filter(x => iSes(x, m)), nei = MISES.filter(x => !iSes(x, m)); if (!ja.length || nei.length < 3 || r.sjanse(.35)) { const x = r.av(ja.length ? ja : MISES); return { type: "valg", sp: `Når er norsk **${x[0]}** i butikkene?`, svar: `${MND[x[1] - 1]}–${MND[x[2] - 1]}`, feil: r.trekk(["desember–februar", "januar–mars", "mars–april", "mai–juni", "juli–august", "oktober–desember", "april–mai"].filter(t => { const [p, q] = t.split("–").map(z => MND.indexOf(z) + 1); return ![p, q].some(z => iSes(x, z)); }), 3), losning: `Norsk ${x[0]} selges fra omtrent ${MND[x[1] - 1]} til ${MND[x[2] - 1]}. Tidene varierer litt fra år til år.`, hint: "Hvor lenge må planten vokse før den er klar?" }; } const x = r.av(ja), f = r.trekk(nei, 3); return { type: "valg", sp: `Det er **${MND[m - 1]}**. Hvilken av disse kan være norsk og i sesong?`, svar: x[0], feil: f.map(y => y[0]), losning: `Norsk ${x[0]} selges fra omtrent ${MND[x[1] - 1]} til ${MND[x[2] - 1]}. ${f.map(y => `${stor1(y[0])}: ${MND[y[1] - 1]}–${MND[y[2] - 1]}`).join(". ")}.`, hint: "Vokser den ute nå, eller er den nettopp høstet?" }; }],
    [1.2, 1, 5, (r, n) => { const D = [["linser", 200, 32, 500], ["løk", 200, 18, 1000], ["gulrot", 400, 22, 1000], ["ris", 300, 30, 1000], ["byggryn", 250, 16, 500], ["poteter", 800, 20, 1000], ["hermetiske tomater", 400, 12, 400], ["kjøttdeig", 400, 72, 400], ["torskefilet", 600, 80, 400], ["egg", 6, 42, 12], ["yoghurt", 200, 26, 500], ["hodekål", 500, 24, 1000]], v = r.trekk(D, n < 3 ? 2 : n < 5 ? 3 : 4), k = v.map(x => rund(x[1] / x[3] * x[2], 2)), s = rund(k.reduce((a, b) => a + b, 0), 2), pp = rund(s / 4, 2), en = x => x[0] === "egg" ? "stk." : "g"; return rt({ sp: `Middagen er til **4**. Hva koster den **per person**? Rund av til hele kroner.`, fig: F.tabell([["Vare", "Du bruker", "Pris"], ...v.map(x => [x[0], `${x[1]} ${en(x)}`, `${x[2]} kr for ${x[3]} ${en(x)}`])]), svar: Math.round(pp), enhet: "kr", tol: 1, l: [...v.map((x, i) => [`\\frac{${x[1]}}{${x[3]}}\\cdot${x[2]}${Math.abs(x[1] / x[3] * x[2] - k[i]) < 1e-9 ? "=" : "\\approx"}${tall(k[i])}`, x[0]]), [`${tall(s)}:4${lik(s / 4, rund(pp, 1))}${tall(rund(pp, 1))}`, "per person"]], etter: "Prisene er tenkt.", hint: "Regn ut hva du bruker av hver pakke. Legg sammen, og del på 4." }); }],
    [1.1, 1, 3, (r, n) => { const l = r.trekk(MIR, 4), x = l[0]; return r.sjanse(.5) ? { type: "par", sp: "Hva kan restene bli til?", par: l.map(y => [y[0], y[1]]), losning: l.map(y => `**${stor1(y[0])}:** ${y[1]}.`).join("\n") } : { type: "valg", sp: `Du har ${x[0]}. Hva er den beste planen?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `${stor1(x[0])} passer til ${x[1]}.`, hint: "Hvilken rett bygger på akkurat denne råvaren?" }; }]
  ],
  V: { B: 1.2, I: 1.2 },
  rask: `Linser og kikerter er # belgvekster # korn|rotfrukter|nøtter
Klimagass fra drøvtyggere # metan # oksygen|helium|nitrogen
Mest matsvinn skjer # hjemme # i butikken|på gården|på skolen
Norsk asparges # mai–juni # desember|februar|oktober
Norsk mais # august–sept. # mars–april|mai–juni|januar
Kornslag i byggotto # bygg # hvete|ris|havre
Holder på vinterlager # kålrot # salat|asparges|bringebær
Kastet mat som kunne spises # matsvinn # kompost|fôr|pant`
});

/* ============================== KVALITET OG SENSORISK VURDERING ============================== */
FIG.kvskala = () => F.tabell([["Egenskap", "1", "3", "5"], ["skorpe", "myk", "litt sprø", "sprø"], ["krumme", "tett", "ujevn", "luftig og jevn"], ["smak", "flat", "god", "rund og tydelig"]]);
FIG.kvegg = () => F.bilde("eggtest", { navn: true });
FIG.kvsanser = () => F.bilde("sansene", { navn: true });
const KVFISK = [["øyne", "blanke og utstående", "matte og innsunkne"], ["gjeller", "røde", "brune og slimete"], ["lukt", "frisk, som sjø", "sterk og ram"], ["kjøtt", "fast, spretter tilbake", "bløtt, merket blir stående"], ["skinn", "blankt og spent", "matt og tørt"]];
FIG.kvfisk = () => F.tabell([["Se på", "Fersk fisk", "Gammel fisk"], ...KVFISK]);
const KVV = [
  ["brød", ["sprø skorpe", "jevn krumme", "fyldig kornsmak"], ["tett, rå stripe nederst", "flat smak", "smuldrer når det skjæres"]],
  ["eple", ["fast og saftig", "balanse mellom søtt og surt", "tydelig duft"], ["melent", "tørt", "nesten uten smak"]],
  ["tomatsaus", ["rund smak", "tykk nok til å henge på pastaen", "klar rød farge"], ["vannete", "bitter av svidd hvitløk", "skarp og ubalansert"]],
  ["fiskesuppe", ["fisk som flaker seg", "møre grønnsaker med litt motstand", "glatt og blank"], ["fisk som er tørr og trådete", "klumper av mel", "grønnsaker kokt til mos"]],
  ["yoghurt", ["jevn og kremet", "frisk syre", "holder formen på skjeen"], ["kornete", "bismak av kjøleskap", "tynn og rennende"]]
];
lag({
  id: "mh10-kvalitet", kap: "Smak og kvalitet", navn: "Smak som et testpanel", ikon: "👃", om: "Vurder råvarer og mat med sansene, uten å bli lurt av pris og pakke.",
  forklar: () => [
    { t: "«Godt» er en mening. «Sprø skorpe, jevn krumme og litt for salt» er en **vurdering** som andre kan sjekke og bruke. Matbedrifter har egne smakspaneler som trener på akkurat dette. Du kan lære metoden deres.", f: F.rett("brod") },
    { t: "**Kvalitet** er flere ting på en gang: Er råvaren fersk? Er den riktig behandlet? Er den laget slik det var meningen? Og passer den til bruken? Slappe gulrøtter er dårlige til råkost, men helt fine i en suppe.", f: rad([[F.mat("gulrot"), "til råkost: sprø"], [F.rett("suppe"), "til suppe: litt slapp går bra"]]) },
    { t: "Gå gjennom **sansene** i fast rekkefølge: se, lukt, kjenn, smak, og lytt etter knasingen. Lukt før du smaker. Det meste vi kaller smak, er egentlig lukt.", f: FIG.kvsanser() },
    { t: "På **fersk fisk** kan du se og kjenne kvaliteten før du kjøper. Er den pakket, må du stole på datoen, temperaturen i disken og lukten når du åpner.", f: FIG.kvfisk() },
    { t: "**Egg** kan testes i et glass vann. Luftrommet inni vokser etter hvert som vann slipper ut gjennom skallet, så gamle egg reiser seg og flyter til slutt. Knekk alltid egget i en kopp og lukt før du bruker det.", f: FIG.kvegg() },
    { t: "Hjernen er lett å lure. Vi synes ofte at dyre varer smaker bedre når vi **vet** at de er dyre. Løsningen er **blindtest**: like glass, tilfeldige tall i stedet for navn, og ingen som snakker sammen underveis. Drikk vann mellom prøvene.", f: rad([[F.redskap("glass", { b: 80 }), "417"], [F.redskap("glass", { b: 80 }), "052"], [F.redskap("glass", { b: 80 }), "836"]], 90) },
    { t: "**Trekanttesten** avslører om det virkelig er forskjell: To prøver er like, én er ulik. Finn den ulike. Gjetter alle, treffer omtrent én av tre. Treffer langt flere, er forskjellen ekte.\n\nTrekanttesten sier *om* det er forskjell. Vil du vite *hva* folk liker best, må du spørre om det etterpå." },
    { t: "Bruk en **skala med ord** på hvert trinn, så mener alle det samme med tallene. Prøv den på neste brød du baker, og skriv én ting du vil gjøre annerledes.", f: FIG.kvskala() }
  ],
  B: `1 # sensorisk # som har med sansene å gjøre
1 # konsistens # hvordan maten kjennes: tynn, tykk, seig eller sprø
1 # aroma # lukten og smaken som kommer gjennom nesa
2 # blindtest # test der de som smaker, ikke vet hva som er hva
2 # krumme # det myke inni brødet
2 # tekstur # hvordan overflaten og bitene kjennes i munnen
3 # trekanttest # tre prøver der to er like og én er ulik
3 # smakspanel # en gruppe som er trent i å beskrive mat
3 # bismak # en smak som ikke hører hjemme i maten
4 # kontrollprøve # en prøve du kjenner fra før og sammenligner med
4 # objektiv # som kan sjekkes og er likt uansett hvem som måler
4 # subjektiv # som handler om hva én person synes`,
  P: `1 # Det meste av det vi kaller smak, kommer gjennom nesa # Tunga kjenner alt, også forskjellen på eple og pære
1 # Alle fem grunnsmakene kan kjennes over hele tunga # Du kjenner søtt bare på tungespissen
2 # I en blindtest skal ingen vite hvilken prøve som er hvilken # En blindtest betyr at alle lukker øynene mens de lager maten
2 # Fersk fisk lukter lite og frisk, som sjø # Fersk fisk skal lukte sterkt av fisk
3 # En høy pris kan gjøre at vi tror maten smaker bedre # Prisen forteller alltid sikkert hvor god maten er
3 # Testerne skal svare hver for seg # Testen blir bedre når alle blir enige høyt underveis
4 # «Brødet er 3 cm lavere enn i går» er en måling, ikke en mening # «Brødet er bedre enn i går» er en måling
4 # Prøvene bør ha samme temperatur og størrelse # Temperaturen har ingenting å si for smaken
5 # Når en tredel finner den ulike prøven i en trekanttest, kan det være ren gjetting # Når en tredel finner den ulike prøven, er forskjellen bevist`,
  K: `1 # Vurder et eple med sansene. Sett stegene i en fornuftig rekkefølge. # Se på farge og overflate|Lukt på det|Kjenn om det er fast|Smak, og lytt etter om det er sprøtt|Skriv ned det du fant # Smaker du først, blir øyne og nese lett glemt.
2 # Dere skal blindteste tre slags yoghurt. Sett stegene i rekkefølge. # Hell opp i like glass i et annet rom|Merk glassene med tilfeldige tall|Server i ulik rekkefølge til hver tester|La alle skrive svarene hver for seg|Avslør hva som var hva # Avsløringen må komme til slutt, ellers styrer den svarene.
4 # Klassen skal finne ut om et billigere mel gir like godt brød. Sett stegene i rekkefølge. # Bestem hva dere vil finne ut|Bak to brød der bare melet er ulikt|Gjør en trekanttest med mange testere|Tell hvor mange som fant den ulike prøven|Trekk en konklusjon og si hvor sikker den er # Bare én ting får være ulik. Ellers vet du ikke hva som ga forskjellen.`,
  Y: `1 # Et egg som flyter i vann, har et [stort|lite] luftrom og er [gammelt|helt ferskt]. # Lukt alltid på det i en kopp før du kaster eller bruker det.
2 # I en blindtest merkes prøvene med [tilfeldige tall|prisen|produsenten] for at ingen skal bli [påvirket|mette|tørste]. # 1, 2 og 3 er heller ikke bra, for mange tror at 1 er best.
3 # «Suppa er 62 °C» er [objektivt|subjektivt]. «Suppa er deilig» er [subjektivt|objektivt]. # Begge kan være nyttige, men bare den første kan måles.
4 # I en trekanttest er sjansen for å gjette riktig [én av tre|én av to|én av fire]. # Det er tre prøver, og én av dem er ulik.`,
  S: [
    { n: [1, 3], sp: "Tyder dette på god eller dårlig kvalitet?", k: ["God kvalitet", "Dårlig kvalitet"], t: KVFISK.map(x => `0 # Fisken: ${x[0]} – ${x[1]}\n1 # Fisken: ${x[0]} – ${x[2]}`).join("\n") + `
0 # Brødet: sprø skorpe og jevn krumme
1 # Brødet: rå, klissen stripe nederst
0 # Salaten: stive blader uten brune kanter
1 # Yoghurten: mugg på innsiden av lokket # Yoghurt med mugg skal kastes. Muggen kan ha spredt seg i det som er mykt og vått.`, hint: "Ville du brukt varen slik den er i dag?" },
    { n: [2, 5], sp: "Er setningen en måling eller en mening?", k: ["Kan måles eller telles", "Er en mening"], t: `0 # Brødet veier 740 gram.
0 # Sausen renner av skjeen på fire sekunder.
0 # Suppa er 62 °C.
0 # Sju av tolv fant den ulike prøven.
0 # Kaka er 5 cm høy på midten.
1 # Brødet smaker som hos bestemor.
1 # Sausen er litt kjedelig.
1 # Fargen på suppa er vakker.
1 # Dette er den beste osten jeg har smakt.
1 # Kaka er for søt for meg.`, hint: "Ville to personer med samme måleutstyr fått samme svar?" }
  ],
  M: [{ n: [2, 5], sp: "En gruppe skal blindteste fire slags sjokolade. Trykk på det som ødelegger testen.", l: `0 # Alle bitene er like store.
1 # Den dyreste ligger på et fint fat. # Fatet røper at den er spesiell. Alt skal serveres likt.
0 # Hver prøve har et tilfeldig tresifret tall.
1 # Alle sier høyt hva de synes etter hver bit. # Da påvirker de hverandre. Svar skriftlig, hver for seg.
1 # Alle får prøvene i samme rekkefølge. # Den første får ofte bedre karakter. Bytt rekkefølge mellom testerne.
0 # Testerne drikker vann mellom bitene.
1 # Den som serverer, forteller hvilken hen liker best. # Da blir testerne påvirket før de smaker.
0 # Skjemaet har samme spørsmål til alle prøvene.`, hint: "Hva kan gi testerne et hint om hva de smaker på?" }],
  I: [
    { b: "eggtest", n: [1, 4], d: `1 # fersk # et ferskt egg # ligger flatt på bunnen fordi luftrommet er lite
1 # gammelt # et gammelt egg # flyter opp fordi luftrommet er blitt stort
2 # eldre # et egg som er noen uker # reiser seg på spissen, men ligger på bunnen
3 # luft # luftrommet # vokser når vann fordamper gjennom skallet` },
    { b: "tekstur", n: [1, 3], tr: "Hvilket bilde viser noe som er @? Trykk på det.", sp: "Hvilken tekstur viser spørsmålstegnet?", d: `1 # spro # sprø # knekker med en lyd når du biter
1 # kremet # kremet # er glatt og jevn og legger seg rundt tunga
2 # seig # seig # må tygges lenge og strekker seg
2 # saftig # saftig # slipper ut væske når du biter
2 # hard # hard # gir mye motstand før den knekker` }
  ],
  Q: `1 # Hvorfor smaker maten lite når du er tett i nesa? # Aromaen når ikke opp til luktesansen # Smaksløkene slutter å virke ved forkjølelse|Spyttet blir for surt til å smake noe|Tunga blir kaldere når du er syk # Tunga kjenner fortsatt søtt, surt, salt, bittert og umami, men resten er lukt. # Hvor kjenner du aromaen?
1 # Hva er den beste beskrivelsen av et brød? # sprø skorpe, litt tett krumme, tydelig rugsmak # veldig godt og kjempefint|helt greit, egentlig|akkurat slik jeg liker det # Ordene forteller hva som er bra, og hva som kan endres. # Hvilken beskrivelse kan bakeren bruke til noe?
1 # Egget ligger flatt på bunnen av glasset. Hva betyr det? # Det er ganske ferskt # Det er kokt|Det er for gammelt|Det har en unge inni # Luftrommet er lite, så egget synker. # Hvor stort er luftrommet?
1 # Hvilken sans bruker du når du legger merke til at kjeksen knaser? # hørselen # lukten|smaken|synet # Lyden betyr mye for at noe virker sprøtt og ferskt. # Hva sender kjeksen ut når den knekker?
2 # Hvorfor bør prøvene i en smakstest ha samme temperatur? # Kald mat smaker svakere enn varm # Testerne blir mette av kald mat|Kald mat endrer farge i lys|Temperaturen bestemmer hvilken prøve som er dyrest # Ellers vet du ikke om forskjellen skyldes varen eller varmen. # Sammenlign lunken og iskald is.
2 # Slappe gulrøtter er «dårlige» til råkost, men gode nok i suppe. Hva viser det? # Kvalitet avhenger av hva råvaren skal brukes til # Alle grønnsaker blir bedre av å ligge|Suppe er mindre viktig enn råkost|Det finnes ingen måte å vurdere gulrøtter på # De har mistet vann, men smaken og næringen er i stor grad der. # Hva har teksturen å si i en suppe?
2 # Hva er poenget med å gi prøvene tall som 417 og 052 i stedet for 1 og 2? # Tallene sier ikke noe om rekkefølge eller verdi # Store tall er lettere å huske enn små|Da kan ingen se hvor mange prøver det er|Da kan prøvene serveres varme # Mange tror ubevisst at nummer 1 er best. # Hva tenker du når noe er «nummer 1»?
2 # Hva skal du gjøre med yoghurt som er én dag over «best før», men lukter og smaker friskt? # spise den # kaste den med en gang|koke den i ti minutter|fryse den i et døgn først # «Best før» handler om kvalitet. Se, lukt og smak. «Siste forbruksdag» er noe annet. # Hva er forskjellen på de to datoene?
3 # Ni av tolv testere finner den ulike prøven i en trekanttest. Hva tyder det på? # at det er en forskjell man kan smake # at den ene prøven er bedre enn den andre|at testerne gjettet|at prøvene var helt like # Ved ren gjetting ville bare omtrent fire av tolv truffet. Men testen sier ikke hvilken folk liker. # Hvor mange ville truffet ved gjetting?
3 # Hvorfor er det dumt at samme person både serverer og vet hva som er hva? # Hen kan røpe noe med ansikt og tonefall # Hen blir for sliten til å smake selv|Hen har dårligere luktesans enn de andre|Hen må spise opp det som blir igjen # I grundige tester vet ikke serveringspersonen det heller. Det kalles dobbeltblind test. # Hva kan testerne lese ut av den som serverer?
3 # Hva er et tegn på at en pakket fisk er blitt behandlet dårlig? # Pakka er full av væske, og fisken er bløt # Fisken er kald å ta på|Fisken er fast og blank|Det står fangstområde på pakka # Væsken kommer fra ødelagte celler, for eksempel når fisken er frosset sakte eller har ligget lenge. # Hvor kommer væsken fra?
3 # Hvorfor smaker en tomat fra kjøleskapet ofte mindre enn en på benken? # Kulde demper aromaen # Kjøleskapet suger ut alt sukkeret|Lyset i kjøleskapet bleker smaken|Tomaten begynner å gjære i kulden # Ta den ut en stund før du spiser den. # Hva skjer med lukten når maten er kald?
4 # To elever gir samme suppe 2 og 5 på en skala uten forklaring. Hva bør endres først? # Hvert tall på skalaen må forklares med ord # Eleven som ga 2, bør ikke få være med|Skalaen bør gå fra 1 til 100|Suppa bør serveres kaldere # Uten felles forklaring betyr tallene ulike ting. # Betyr 5 det samme for begge?
4 # En dyr og en billig olivenolje får like god vurdering i en blindtest. Når flaskene vises, foretrekker alle den dyre. Hva er skjedd? # Forventningen virket inn # Oljen er blitt bedre av å stå i lyset|Smaksløkene ble trøtte av den første testen|Blindtesten må ha vært feil # Merke og pris påvirker det vi tror vi smaker. # Hva var ulikt i de to testene?
4 # Dere vil vite om gjestene kan smake at saltet er redusert med 20 %. Hvilken test passer? # trekanttest med gammel og ny oppskrift # spørreskjema om hvor sunt folk vil spise|måling av hvor varm suppa er|en avstemning om hvilken suppe som er penest # Spørsmålet er **om** det er forskjell, og det er det trekanttesten svarer på. # Vil dere vite om det er forskjell, eller hva som er best?
4 # Hvilken faktor er det vanskeligst å holde lik når to brød bakes på ulike dager? # temperaturen og fukten i rommet # mengden mel|størrelsen på formen|steketiden # Deigen hever raskere i et varmt rom. Bak helst begge samtidig. # Hva styrer du ikke selv?
5 # 30 elever tar en trekanttest. 11 finner den ulike prøven. Hva er den beste konklusjonen? # Det viser ingen sikker forskjell # 11 har bedre smak enn resten av klassen|Forskjellen er bevist, for flere enn ti traff|Prøvene var ulike, men bare for de elleve # Ren gjetting gir omtrent 10 av 30. 11 er ikke nok til å si noe sikkert. # Regn ut hva gjetting ville gitt.
5 # Du dømmer to pastaretter. Den ene er enkel og perfekt laget. Den andre er vågal, men sausen er for salt. Hva er en ryddig måte å bedømme dem på? # poeng for hvert kriterium, og en kort begrunnelse # den du ville spist helst i dag|den som ser dyrest ut|et gjennomsnitt av hva de andre roper # Med kriterier som er bestemt på forhånd, kan kokkene forstå og bruke vurderingen. # Hva kan kokkene lære noe av?
5 # Noen sier: «Vår testgruppe på fem ansatte foretrakk vår egen saft framfor konkurrentens.» Hva er den største svakheten? # De er ikke uavhengige # Saft kan ikke testes sensorisk|Fem personer er for mange til en test|Konkurrenten fikk ikke smake sin egen saft # Gruppa er liten, den har grunn til å svare på en bestemt måte, og ingenting sies om blindtest. # Hvem spurte de, og hva visste de?
5 # Hvordan kan du forbedre din egen evne til å beskrive smak? # smake to ting ved siden av hverandre og sette ord på forskjellen # spise det samme hver dag i en uke|unngå mat med tydelig smak|lese anmeldelsen først og skrive det samme # Sammenligning gjør forskjellene tydelige, og med ord husker du dem. # Når merker du lettest at to ting er ulike?`,
  X: [
    [1.7, 1, 4, (r, n) => { const [v, god, darlig] = r.av(KVV), ja = r.sjanse(.6), x = r.av(ja ? god : darlig), and = r.trekk(ja ? darlig : god, 3); return { type: "valg", sp: ja ? `Dere vurderer ${v}. Hvilken beskrivelse er **positiv** for kvaliteten?` : `Dere vurderer ${v}. Hvilken beskrivelse peker på en **svakhet**?`, svar: x, feil: and, losning: `God kvalitet på ${v}: ${og(god)}.\nSvakheter: ${og(darlig)}.`, hint: "Se for deg at du smaker. Hva ville du ønsket deg?" }; }],
    [1.6, 2, 5, (r, n) => { const N = 3 * r.hel(4, 20), gj = N / 3; if (n < 4 || r.sjanse(.4)) return rt({ sp: `**${N}** personer tar en trekanttest: to like prøver og én ulik.\n\nHvor mange finner den ulike i snitt hvis **alle bare gjetter**?`, svar: gj, enhet: "personer", l: [[`${N}:3=${gj}`, "én av tre treffer"]], hint: "Tre prøver, én er ulik. Hvor stor er sjansen?" }); const hoy = r.sjanse(.5), t = hoy ? gj + Math.round(N * r.av([.3, .35, .4])) : gj + r.av([-1, 0, 1]); return { type: "valg", sp: `**${N}** personer tar en trekanttest med gammel og ny oppskrift. **${t}** finner den ulike prøven. Hva kan du si?`, svar: hoy ? "Folk kan smake forskjell" : "Testen viser ingen sikker forskjell", feil: [hoy ? "Testen viser ingen sikker forskjell" : "Folk kan smake forskjell", "Den nye oppskriften er best", "Den gamle oppskriften er best"], losning: `Ren gjetting gir omtrent ${N} : 3 = ${gj} treff. ${t} er ${hoy ? "langt flere, så forskjellen er trolig ekte" : "omtrent det samme"}. Trekanttesten sier aldri hvilken oppskrift som er best.`, hint: `Hvor mange ville truffet ved gjetting? Sammenlign med ${t}.` }; }],
    [1.3, 2, 5, (r, n) => { const nv = ["smak", "tekstur", "utseende"], v = r.av([[2, 1, 1], [3, 1, 1], [2, 2, 1], [3, 2, 1]]), A = nv.map(() => r.hel(2, 5)), sum = v.reduce((a, b) => a + b, 0), s = A.reduce((a, x, i) => a + x * v[i], 0), sn = rund(s / sum, 2); return n < 4 ? rt({ sp: "Smak teller mest i vurderingen. Gang hver karakter med vekten, og legg sammen. Hvor mange poeng blir det?", fig: F.tabell([["", "Karakter", "Vekt"], ...nv.map((x, i) => [x, String(A[i]), String(v[i])])]), svar: s, enhet: "poeng", l: [[nv.map((x, i) => `${A[i]}\\cdot${v[i]}`).join("+") + `=${s}`, "poeng"]], hint: "Karakter ganger vekt på hver linje." }) : rt({ sp: "Smak teller mest i vurderingen. Hva blir **snittet** når du tar hensyn til vekten? Rund av til én desimal.", fig: F.tabell([["", "Karakter", "Vekt"], ...nv.map((x, i) => [x, String(A[i]), String(v[i])])]), svar: rund(sn, 1), tol: .051, l: [[nv.map((x, i) => `${A[i]}\\cdot${v[i]}`).join("+") + `=${s}`, "poeng i alt"], [`${v.join("+")}=${sum}`, "vektene"], [`${s}:${sum}${lik(s / sum, rund(sn, 1))}${tall(rund(sn, 1))}`, "snittet"]], etter: "**Vanlig feil:** å dele på 3. Du må dele på summen av vektene.", hint: "Del poengsummen på summen av vektene, ikke på 3." }); }]
  ],
  rask: `Egg som flyter, er # gammelt # ferskt|kokt|frosset
Fersk fisk har øyne som er # blanke # matte|grå|røde
To like og én ulik # trekanttest # blindtest|kvittering|smakskart
Det myke inni brødet # krumme # skorpe|kli|deig
Gjettesjanse i trekanttest # 1 av 3 # 1 av 2|1 av 4|1 av 10
Smak uten å vite hva # blindtest # reklame|oppskrift|fasit
Har med sansene å gjøre # sensorisk # sensitiv|sentral|sesong
Smak som ikke hører hjemme # bismak # aroma|umami|tekstur`
});

/* ============================== SMAKSKOMBINASJONER ============================== */
FIG.smgrunn = () => F.bilde("grunnsmaker", { navn: true });
FIG.smsalat = () => F.oppskrift({ tittel: "Varm betesalat med ost og nøtter", porsjoner: 4, tid: "50 min", bilde: F.mat("bete"), ting: ["Salaten", [600, "g", "rødbeter"], [2, "ss", "rapsolje"], [100, "g", "fetaost"], [50, "g", "valnøtter"], [2, "never", "ruccola"], "Dressingen", [1, "ss", "sitronsaft"], [1, "ts", "honning"], [1, "ts", "sennep"], [3, "ss", "rapsolje"]], utstyr: ["langpanne", "liten panne", "liten bolle og visp", "skjærefjøl og kniv"], steg: ["Sett ovnen på 210 °C. Skrell betene og skjær dem i tynne båter.", "Vend betene i olje og litt salt. Bak dem i 35–40 minutter til de er møre og litt brune i kantene.", "Rist nøttene i tørr panne til de dufter. Grovhakk dem.", "Visp sitron, honning og sennep. Spe med oljen mens du visper.", "Smak på en varm bete med dressing. Mangler det noe surt, søtt eller salt?", "Legg ruccola på et fat, så betene, osten og nøttene. Drypp over dressingen."], tips: "Ved nøtteallergi: Bruk ristede gresskarkjerner. Ved melkeallergi: Bytt fetaost med hvite bønner i sitron og salt. Ved sennepsallergi: Dropp sennepen og visp rett før servering." });
const SMR = [
  ["Gryta er for søt.", "litt syre, som sitron eller eddik", ["mer salt og sukker", "mer sirup", "mer vann og mel"], "Syre balanserer søtt."],
  ["Suppa er for sterk av chili.", "yoghurt eller kokosmelk", ["kaldt vann ved siden av", "mer pepper", "isbiter i skåla"], "Det sterke stoffet i chili løses i fett, ikke i vann."],
  ["Ruccolasalaten er for bitter.", "litt salt og noe søtt, som pære", ["enda mer ruccola", "kaffe i dressingen", "svart pepper alene"], "Salt demper bitterhet, og noe søtt gir balanse."],
  ["Gryta er tung og fet.", "sitronsaft og friske urter", ["en klatt smør", "mer ost", "mer fløte"], "Syre og friske urter gjør at det fete kjennes lettere."],
  ["Tomatsausen er skarp og sur.", "søt, langsomt stekt løk", ["mer sitron", "en skje eddik", "mer tomatpuré"], "Sødmen fra løk runder av syren."],
  ["Linsesuppa er god, men smaker «tynt».", "noe med umami, som sopp eller soyasaus", ["mer varmt vann", "en sukkerbit", "en potet til"], "Umami gir dybde og fylde."]
];
const SMK = [["fiskesuppe", "sitron", "syre mot fett og fløte"], ["dal", "yoghurt", "kjølig og syrlig mot krydder"], ["pizza", "ruccola", "bittert mot salt og fett"], ["laks", "agurk", "sprøtt og friskt mot fet fisk"], ["fårikål", "hel pepper", "varme mot mild kål"], ["havregrøt", "syrlige bær", "surt mot mild grøt"], ["sjokoladekake", "havsalt", "salt mot søtt"], ["suppe", "ristede frø", "knas mot noe glatt"]];
lag({
  id: "mh10-smakskombinasjoner", kap: "Smak og kvalitet", navn: "Smakskombinasjoner", ikon: "🍋", om: "Bygg en rett som er i balanse, og finn ut hva den mangler.",
  forklar: () => [
    { t: "Hvorfor tar mange sitron på fisk og salt i sjokoladekaka? Ikke fordi det står i oppskriften, men fordi smaker **påvirker hverandre**. Når du kjenner mønstrene, kan du lage noe godt uten oppskrift.", f: rad([[F.rett("laks"), "og sitron"], [F.mat("sjokolade"), "og havsalt"]]) },
    { t: "Tunga kjenner fem **grunnsmaker**. Resten er aroma i nesa, og følelsen i munnen: varme fra chili, kulde fra mynte, knas og krem. Chili er altså ingen smak. Den virker på nerver som kjenner varme og smerte.", f: FIG.smgrunn() },
    { t: "**Slik balanserer du:**\n• {gronn:surt} demper søtt og letter fett\n• {bla:salt} demper bittert og løfter det meste\n• {oransje:søtt} runder av surt og bittert\n• {lilla:umami} gir dybde\n\nSmak, tenk hva som er **for mye**, og velg motvekten." },
    { t: "Test salt mot bittert selv: Smak på en bit grapefrukt. Strø et par saltkorn på neste bit. De fleste synes den blir **søtere**, selv om det ikke er tilsatt sukker. Saltet demper det bitre, og da kommer sødmen fram." },
    { t: "**Umami forsterker umami.** Tomat og parmesan, sopp og soyasaus, kraft av fisk og tørket tang: Stoffene virker sammen, så smaken blir sterkere enn summen. Det er god hjelp når du vil bruke mindre kjøtt eller salt.", f: rad([[F.mat("tomat")], [F.mat("parmesan")], [F.mat("sopp")], [F.mat("soyasaus")]], 80) },
    { t: "**Tekstur og temperatur** teller like mye. En glatt suppe blir kjedelig etter åtte skjeer. Med ristede frø og en klatt kald yoghurt er hver skje litt ulik.", f: F.bilde("tekstur", { navn: true }) },
    { t: "Spør til slutt: **Har retten noe friskt, noe fyldig, noe sprøtt og én hovedperson?** Fire krydder på en gang gir ofte grums. To som passer sammen, gir retning, for eksempel spisskummen og koriander, eller dill og sitron." },
    { t: "Denne salaten har alt: søte beter, salt ost, bitter ruccola, sur dressing og sprø nøtter. Smak på hver del alene, og så sammen. Ta så bort én del. Hva blir borte?", f: FIG.smsalat() }
  ],
  B: `1 # grunnsmak # en av de fem smakene tunga kjenner
1 # umami # den fyldige smaken i kjøttkraft, sopp og moden ost
1 # aroma # duftstoffer du kjenner i nesa mens du spiser
2 # balanse # at ingen smak er så sterk at den dekker de andre
2 # syre # det som gjør sitron, eddik og yoghurt surt
3 # kontrast # to ulike ting ved siden av hverandre, som sprøtt og kremet
3 # ettersmak # smaken som blir igjen når du har svelget
3 # kapsaicin # stoffet som gjør chili sterk
4 # smaksforsterker # noe som gjør at andre smaker kjennes tydeligere
4 # marinade # blanding med syre, olje og krydder som maten ligger i
4 # smaksprofil # smakene som til sammen gjør at du kjenner igjen en rett`,
  P: `1 # Det finnes fem grunnsmaker: søtt, surt, salt, bittert og umami # Sterkt er en av de fem grunnsmakene
1 # Litt sitron kan gjøre en fet rett lettere å spise # Fet mat må alltid ha mer salt
2 # Salt demper bittert # Salt gjør bitre ting enda mer bitre
2 # Melk hjelper bedre enn vann mot sterk chili # Kaldt vann skyller bort det sterke i chili
3 # Kald mat smaker svakere enn varm, så is trenger mer sukker # Kulde gjør at søtt smaker sterkere
3 # Tomat, sopp og moden ost har mye umami # Umami finnes bare i kjøtt og fisk
4 # Mange kan trene seg til å like bitre smaker ved å smake flere ganger # Det du ikke liker som barn, liker du aldri
4 # Friske urter tåler lite koking og has i til slutt # Basilikum bør koke med fra starten for å smake mest
5 # Smak til et par ganger underveis og til slutt, for smaken endrer seg når vann koker bort # Smaker det bra etter fem minutter, smaker det likt etter en time`,
  K: `1 # Du smaker til en suppe. Sett stegene i rekkefølge. # Smak med en ren skje|Finn ut hva som er for mye eller mangler|Ha i litt av motvekten|Rør og vent litt|Smak på nytt med ny skje # Små mengder om gangen. Du kan alltid ha i mer.
2 # Når skal krydderet i linsegryta? Sett arbeidet i rekkefølge. # Varm oljen|Fres hele frø og tørt krydder kort|Ha i løk, linser og væske|La det småkoke|Strø over friske urter # Mange aromastoffer løses i fett, så tørt krydder våkner i varm olje. Friske urter mister aroma når de kokes.
4 # Sett sammen en egen rett. Sett stegene i en fornuftig rekkefølge. # Velg én hovedråvare|Finn ut hvordan den smaker alene|Velg noe som gir kontrast|Lag en liten prøve|Juster, og skriv ned hva du endret # Begynner du med ti ingredienser, vet du ikke hva som gjør hva.`,
  Y: `1 # Er retten for søt, prøver du noe [surt|søtere|kaldt]. Er den tung og fet, hjelper [syre|smør|mel]. # Syre er motvekt til både søtt og fett.
2 # Det sterke stoffet i chili heter [kapsaicin|lecitin|umami], og det løses i [fett|vann|salt]. # Derfor demper melk og yoghurt mer enn vann.
3 # Iskrem må ha [mer|mindre] sukker enn en varm vaniljesaus, fordi [kulde demper søtsmaken|kulde gjør alt søtere|is ikke har fett]. # Smak på smeltet is: Den er veldig søt.
4 # Tørt krydder freses ofte i [olje|vann], fordi mange aromastoffer løses i [fett|vann]. Ferske urter has i [til slutt|først]. # Slik får du mest ut av begge.`,
  S: [
    { n: [1, 3], sp: "Hvilken grunnsmak er tydeligst?", k: ["Surt", "Bittert", "Umami"], t: `0 # sitron
0 # eddik
0 # yoghurt naturell
0 # rabarbra
1 # ruccola
1 # mørk kakao
1 # grapefruktskall
1 # rosenkål
2 # soyasaus
2 # parmesan
2 # tørket sopp
2 # kjøttkraft`, antall: 6, hint: "Tenk på hva munnen gjør: trekker seg sammen, rynker på nesa eller vil ha mer?" },
    { n: [2, 5], sp: "Hva tilfører ingrediensen mest av i retten?", k: ["Syre", "Knas", "Fylde"], t: `0 # et skvis lime på taco
0 # rørte tyttebær til gryta
0 # syltet rødløk på burgeren
0 # rømme i borsj
1 # ristede solsikkefrø i suppa
1 # rå reddik i tacoen
1 # krutonger i salaten
1 # hakkede nøtter på grønnsakene
2 # kokosmelk i karrien
2 # smeltet smør i mosen
2 # parmesan i pastaen
2 # tahini i hummusen`, antall: 6, hint: "Blir retten friskere, sprøere eller rundere?" }
  ],
  I: [{ b: "grunnsmaker", n: [1, 3], tr: "Hvilket bilde viser mat med grunnsmaken @? Trykk på det.", sp: "Hvilken grunnsmak er det der spørsmålstegnet står?", d: `1 # salt # salt # løfter andre smaker og demper bittert
1 # sott # søtt # runder av både surt og bittert
1 # surt # surt # gjør fet mat lettere og demper søtt
1 # bittert # bittert # finnes i kaffe, grapefrukt og ruccola
2 # umami # umami # gir fylde og finnes i sopp, tomat og moden ost` }],
  Q: `1 # Hvilken mat smaker tydeligst **bittert**? # grapefrukt og ruccola # banan og honning|brød og potet|melk og smør # Barn er ofte ekstra vare for bittert. Mange liker det bedre etter hvert. # Hva får deg til å rynke på nesa?
1 # Fiskesuppa er god, men litt tung. Hva prøver du? # litt sitronsaft # mer fløte|mer smør|en teskje sukker # Syre gjør at fett kjennes lettere. # Hva er motvekten til fett?
1 # Hvorfor passer sprø nøtter i en myk salat? # De gir kontrast # De gjør salaten kaldere|De tar bort det sure|De hindrer at bladene visner # Ulik tekstur gjør hver bit mer interessant. # Hva er annerledes i munnen?
1 # Hva hjelper best når maten er for sterk av chili? # yoghurt # vann|isbiter|te # Kapsaicin løses i fett, ikke i vann. # Hvilken av dem inneholder fett?
2 # Hvorfor drysser kokker litt salt på melon? # Saltet får sødmen tydeligere fram # Melonen holder seg i flere uker|Saltet gjør melonen mindre våt|Uten salt er melon giftig # Salt demper svake, bitre smaker, og da kommer det søte fram. # Hva skjer med det bitre?
2 # Hvilken blanding gir en god vinaigrette for de fleste? # tre deler olje og én del syre # én del olje og tre deler syre|like mye olje og salt|bare olje og pepper # Forholdet 3 til 1 er et vanlig utgangspunkt. Sitron er skarpere enn mild eddik, så smak til. # Hva skjer hvis det er mest eddik?
2 # Hva gir grønnsakssuppa mer umami **uten** kjøtt? # sopp og tomatpuré # agurk og salat|sukker og kanel|melis og smør # Sopp og tomat har mye av stoffene som gir umami. # Hvilke grønnsaker smaker mest fyldig?
2 # Hvorfor smaker en kald saus svakere enn da den var varm? # Mindre aroma slipper opp til nesa # Saltet fordamper når sausen kjølner|Kulde ødelegger krydderet for alltid|Sausen blir tynnere av kulde # Smak derfor til maten ved den temperaturen den skal serveres. # Når dufter maten mest?
3 # En gryte har tomat, linser, løk og gulrot. Den er salt nok, men kjennes ensformig. Hva tilfører **mest** nytt? # sitron og fersk koriander på toppen # mer gulrot|mer kokte linser|mer vann # Alt i gryta er mykt og søtt. Noe surt og friskt gir kontrast. # Hvilken smak er ikke der fra før?
3 # Hvorfor blir en rett med åtte krydder ofte dårligere enn en med to? # Smakene dekker hverandre # Krydder mister smaken når de er mange|Mange krydder gjør maten salt|Krydder gjør maten kald # Noen krydderblandinger har mange deler, men da er mengdene prøvd ut nøye. # Hva skjer når alle snakker på en gang?
3 # Du skal lage en god suppe med mindre salt. Hva er det beste trikset? # brune grønnsakene og bruke sopp og sitron # servere den kald|bytte salt mot mer sukker|koke den uten lokk i to timer # Bruning, umami og syre gir mye smak uten salt. # Hvordan kan du få mer smak uten mer salt?
3 # Hva beskriver kontrasten i **pizza med ruccola**? # bittert og friskt mot salt og fett # søtt mot søtt|umami mot umami|kaldt mot frossent # Bladene legges på etter steking, så de er friske. # Hvordan smaker ruccola alene?
4 # En kake med mørk sjokolade smaker flatt. Hva kan løfte den uten å gjøre den søtere? # et par klyper salt # en halv desiliter olje|mer mel|en ekstra eggehvite # Salt framhever sjokoladen og demper det bitre. # Hva gjør salt med bittert?
4 # Hvorfor har sitronen i marinaden også betydning for teksturen på fisk? # Syren får proteinene til å stivne # Syren gjør fisken sprø som ved steking|Syren tar bort alle bakterier~Syre gir fisken et kokt utseende, men den blir ikke trygg som varmebehandlet mat.|Syren løser opp beina # Fisken blir hvit og fast, omtrent som når den varmes. Det kalles denaturering. # Hva skjer også når egg stekes?
4 # Et menykort tilbyr «laks med appelsin, blåmuggost, chili, kanel og rosiner». Hva er det beste rådet til kokken? # velg én hovedretning og ta bort resten # legg til mynte, så blir det friskere|server laksen kald, så merkes det mindre|øk mengden av alt sammen likt # For mange sterke smaker konkurrerer om oppmerksomheten. # Hvem er hovedpersonen på tallerkenen?
4 # Hvilken av rettene mangler **syre** for å være i balanse? # stekt svinekjøtt med fløtesaus og potetmos # fisketaco med lime og kål|gresk salat med sitron|surkål og pølser # Rørte tyttebær eller syltet agurk er gammel, god motvekt til fet mat. # I hvilken rett er alt mildt, salt og fett?
5 # Du skal gjøre en klassisk lapskaus mer spennende uten å miste preget. Hva er den beste ideen? # sitron og hakkede urter på toppen, og sprøstekt løk # soyasaus, kokosmelk og mango i gryta|bytte alle grønnsakene med pasta|servere den iskald i glass # Grunnsmaken er den samme, men du tilfører syre, friskhet og knas. # Hva mangler retten, og hva gjør den til lapskaus?
5 # To elever er uenige: «Smak er bare smak og behag» og «Det finnes regler for hva som passer». Hvilket svar er best begrunnet? # Noen mønstre går igjen, men vaner og kultur bestemmer mye # Det finnes én riktig kombinasjon for hver råvare|Alle i verden liker nøyaktig det samme|Ingenting kan sies om smak, så ingen kan lære det # At syre letter fett, merker de fleste. Men om lakris eller blåmuggost er godt, avhenger mye av hva vi er vant til. # Kan begge ha litt rett?
5 # Du smaker på en suppe: litt søt av gulrot, salt nok, kremet av kokosmelk. Den kjennes likevel uferdig. Hva er det mest sannsynlige svaret? # Den mangler syre og noe sprøtt # Den mangler sukker og mer kokosmelk|Den har kokt for kort til å bli salt|Den bør få mer gulrot og fløte # Gå gjennom listen: søtt, salt og fylde er der. Surt og knas er ikke. # Stryk det som alt er der.
5 # En oppskrift på dressing bruker 1 dl sitronsaft og 3 ss olje til 4 personer. Hva tenker du? # Den blir svært sur; byttes mengdene om, blir den bedre # Den blir for fet og bør få mer sitron|Mengdene er vanlige for en dressing|Den blir god hvis den kokes lenge # 1 dl er nesten sju spiseskjeer syre mot tre olje. Vanlig er én del syre til tre deler olje. # Gjør om alt til spiseskjeer og sammenlign.`,
  X: [
    [1.7, 1, 5, (r, n) => { const x = r.av(SMR); return { type: "valg", sp: `${x[0]} Hva er den beste motvekten?`, svar: x[1], feil: x[2], losning: `${stor1(x[1])}. ${x[3]}`, hint: "Hva er det for mye av? Hvilken smak eller tekstur er motsatt?" }; }],
    [1.4, 2, 5, (r, n) => { const l = r.trekk(SMK, 4), x = l[0]; return r.sjanse(.5) ? { type: "par", sp: "Hva gjør tilbehøret med retten?", par: l.map(y => [`${y[1]} til ${y[0]}`, y[2]]), losning: l.map(y => `**${stor1(y[1])} til ${y[0]}:** ${y[2]}.`).join("\n") } : { type: "valg", sp: `Hvorfor passer **${x[1]}** til **${x[0]}**?`, svar: x[2], feil: l.slice(1).map(y => y[2]), losning: `**${stor1(x[1])} til ${x[0]}:** ${x[2]}.`, hint: "Hvordan smaker og kjennes hver av dem alene?" }; }],
    [1.4, 1, 5, (r, n) => { const [navn, a, b, x, y, e] = r.av([["vinaigrette", 3, 1, "olje", "eddik", "ss"], ["marinade", 2, 1, "olje", "sitronsaft", "ss"], ["krydderblanding", 2, 1, "spisskummen", "koriander", "ts"], ["krydderblanding", 3, 1, "paprika", "chili", "ts"], ["soyamarinade", 3, 2, "soyasaus", "honning", "ss"], ["dypp", 4, 1, "yoghurt", "majones", "ss"]]), k = r.hel(2, n < 3 ? 4 : 9), v = r.hel(0, 2); if (v === 0) return rt({ sp: `En ${navn} har **${a} deler ${x}** og **${b} ${b > 1 ? "deler" : "del"} ${y}**. Du bruker **${k * a} ${e}** ${x}.\n\nHvor mye ${y} skal du ha?`, svar: k * b, enhet: e, l: [[`${k * a}:${a}=${k}`, "én del"], [b > 1 ? `${k}\\cdot${b}=${k * b}` : `${k}\\cdot1=${k}`, y]], hint: "Finn ut hvor stor én del er." }); if (v === 1) return rt({ sp: `En ${navn} har **${a} deler ${x}** og **${b} ${b > 1 ? "deler" : "del"} ${y}**. Du vil ha **${k * (a + b)} ${e}** i alt.\n\nHvor mye ${x} trenger du?`, svar: k * a, enhet: e, l: [[`${a}+${b}=${a + b}`, "deler i alt"], [`${k * (a + b)}:${a + b}=${k}`, "én del"], [`${k}\\cdot${a}=${k * a}`, x]], hint: "Legg sammen delene først." }); return { type: "valg", sp: `En ${navn} skal ha **${a} deler ${x}** til **${b} ${b > 1 ? "deler" : "del"} ${y}**. Hvilken blanding har riktig forhold?`, svar: `${k * a} ${e} ${x} og ${k * b} ${e} ${y}`, feil: [`${k * b} ${e} ${x} og ${k * a} ${e} ${y}`, `${k * a + b} ${e} ${x} og ${k * b + a} ${e} ${y}`, `${k * a} ${e} ${x} og ${k * b + (b > 1 ? 1 : 2)} ${e} ${y}`], losning: `${k} · ${a} = ${k * a} og ${k} · ${b} = ${k * b}. Forholdet er ${a} til ${b}.`, hint: "Gang begge tallene med det samme." }; }]
  ],
  rask: `Motvekt til søtt # surt # mer søtt|varmt|mel
Salt demper # bittert # surt|umami|fett
Sterkt stoff i chili # kapsaicin # lecitin|gluten|koffein
Soyasaus smaker mest # umami # bittert|søtt|surt
Demper chili best # yoghurt # vann|brus|salt
Olje : eddik i dressing # 3 : 1 # 1 : 3|1 : 1|10 : 1
Friske urter has i # til slutt # først|dagen før|i ovnen
Ruccola smaker # bittert # umami|søtt|salt`
});

}
