/* Stjernereisen: skriving, 7. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-7.js. */
{
/* ---------- Hjelpere ---------- */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);            // én ting per linje
const R = t => L(t).map(x => x.split(/\|(?![^[\]]*\])/).map(y => y.trim()));       // én rad per linje, felt skilt med | (ikke inni [a|b])
const stor = s => s[0].toUpperCase() + s.slice(1);
const ulikt = (l, ...ikke) => [...new Set(l)].filter(x => !ikke.includes(x));
const V = (sp, svar, feil, losning, mer) => ({ type: "valg", sp, svar, feil, losning, ...mer });
const andre = (r, liste, svar, n = 3) => r.trekk(ulikt(liste, svar), n);           // n andre fra samme liste som feilsvar
// Trekker n rader, likt fordelt på gruppene i kolonne k. Gir [rad, …]
const jevnt = (r, l, k, grupper, per) => grupper.flatMap(g => r.trekk(l.filter(x => x[k] === g), per));

// Andre former som også er lov (sideformer), godtas når eleven skriver selv. Ordet som *vises* som svar, er det første.
const former = t => Object.fromEntries(R(t).map(([a, b]) => [a, b.split("/")]));
const GODTA = {
  bm: former(`hjem|heim\nhjemme|heime\nglem|gløm\nglemte|glømte\nglemt|glømt\noverrasket|overraska\nbodd|budd\nbodde|budde\ntrodd|trudd\ntrodde|trudde\nhåndskrevne|handskrevne\nhvit|kvit\nhvitt|kvitt\nhvite|kvite\ngammel|gammal\ngammelt|gammalt\nhøy|høg\nlille|vesle\ntrøtt|trett\ntror|trur\nsynes|syns\novenfor|ovafor\nverken|hverken\nstekes|steikes\nmøblene|møbla\ntordnet|tordna\njobbet|jobba\nintervjuet|intervjua\nskolegård|skolegard\ndataspill|dataspell\nvennskapsbånd|vennskapsband\nregnbue|regnboge\nhvis|viss`),
  nn: former(`vere|vera\ngjere|gjera\nseie|seia\nauge|augo\nauga|augo\nvindauge|vindaugo\nvindauga|vindaugo\ntenkjer|tenker\nkvifor|korfor\nfrå|ifrå\nde|dokker\ndykkar|dokkar\nmoglegheiter|mogelegheiter\nvart|blei\ngonger|gongar\nkome|komme\nsteikjer|steiker\nsøstera|systera\nspela|spelt\ngammal|gamal\nsommar|sumar\nhenne|ho\nbilete|bilde\nbileta|bilda`)
};
const orda = s => s.split(/([A-Za-zÆØÅæøåé-]+)/), godta = (o, m) => {
  if (o.deler) return { ...o, deler: o.deler.map(d => godta(d, m)) };
  if (o.type !== "tekst") return o;
  const l = [].concat(o.svar), kjent = new Set(orda(o.start || ""));
  return { ...o, svar: [...new Set([...l, ...l.flatMap(s => orda(s).flatMap((w, i, a) => kjent.has(w) ? [] : (m[w.toLowerCase()] || []).map(y => a.map((z, j) => j === i ? (w[0] === w[0].toUpperCase() ? stor(y) : y) : z).join(""))))])].filter(s => s !== o.start) };
};
const ferdighet = f => globalThis.ferdighet({ ...f, oppgave: (n, r) => godta(f.oppgave(n, r), GODTA[/nynorsk|oversette/.test(f.id) ? "nn" : "bm"]) });

/* ---------- Figurer av tekst (HTML, så linjene brytes på mobil) ---------- */
const hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`;
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:4px 10px;border-radius:11px;border:2.5px solid ${hx(f)};background:${hx(f)}2b;line-height:1.3;vertical-align:top">${T(t)}${under ? `<small style="display:block;font-size:12.5px;font-weight:700;opacity:.85">${T(under)}</small>` : ""}</span>`;
// Setning av biter: "tekst", ["ord", farge, merkelapp], K (komma som faller ned) eller X("feil", "rett")
const K = { k: "," }, X = (feil, rett) => ({ feil, rett });
const fall = (t, d) => `<b ${an("flytt", d, .8)}--fx:0px;--fy:-34px;--tx:0px;--ty:0px;display:inline-block;color:var(--rod);font-size:1.5em;line-height:.7">${escT(t)}</b>`;
const setn = (l, { d = .2, p = .5, s = 20 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:700;line-height:2.1;text-align:center;padding:4px 2px">` + [].concat(l).map(x => typeof x === "string" ? T(x) : Array.isArray(x) ? brik(x[0], x[1], x[2], n += p) : x.k ? fall(x.k, n += p + .3) : `<s style="color:var(--rod);text-decoration-thickness:3px">${T(x.feil)}</s> <span ${an("inn", n += p)}display:inline-block;color:var(--gronn)">${T(x.rett)}</span>`).join(" ").replace(/ (<b class="a-flytt)/g, "$1") + "</div>"; };
// Flere setninger under hverandre, som kommer etter tur
const linjer = (l, { d = .2, p = .7, s = 18 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
// Bokser under hverandre: [[tittel, tekst, farge], …], til oppbygging av tekster
const bokser = (l, { d = .2, p = .7 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:12px;border-left:8px solid ${hx(f)};background:${hx(f)}22;font-size:16px;line-height:1.4"><b>${T(a)}</b>${b ? "<br>" + T(b) : ""}</div>`).join("");
const boble = (e, t, d = .2) => `<div ${an("inn", d)}display:flex;gap:10px;align-items:center;justify-content:center;margin:6px 0"><span style="font-size:40px;line-height:1">${e}</span><span style="border:3px solid var(--ink);border-radius:18px;padding:7px 14px;font-weight:700;font-size:18px;text-align:left">${T(t)}</span></div>`;
const pilord = (a, b, f = "gronn") => F.tabell([[a, "→", b]], { topp: false });

/* ---------- Felles oppgavemaskiner ---------- */
// Bank med rader [tekst, gruppenummer, hvorfor]. Gir valg, sortering og «finn den som er …» med samme innhold.
// navn: gruppene. sp(x): spørsmålet for én rad. alle: tekst foran «finn»-oppgaven. kort: false når tekstene er for lange til å sorteres.
function klass(r, n, bank, navn, { sp, hint, finn = k => `Hvilken er **${navn[k].toLowerCase()}**?`, sort = "Sorter i riktig kurv.", kort = true, grupper, antall = 2 }) {
  const g = grupper || navn.map((_, i) => i), t = r.tall();
  if (kort && n >= 2 && t < .34) { const k = g.length > 4 ? r.trekk(g, 4).sort((a, b) => a - b) : g, l = jevnt(r, bank, 1, k, k.length > 3 ? antall : k.length === 2 ? 3 : 2); return { type: "sorter", sp: sort, kurver: k.map(i => navn[i]), ting: l.map(x => [x[0], k.indexOf(x[1])]), hint, losning: l.slice(0, 5).map(x => ({ t: `*${x[0]}*\n**${navn[x[1]]}:** ${x[2]}` })) }; }
  if (n >= 3 && t < .62) { const k = r.av(g), rett = r.av(bank.filter(x => x[1] === k)), gal = r.trekk(bank.filter(x => x[1] !== k && g.includes(x[1])), 3); return { type: "valg", sp: finn(k), svar: rett[0], feil: ulikt(gal.map(x => x[0]), rett[0]), hint, hvis: Object.fromEntries(gal.map(x => [x[0], `Den hører til *${navn[x[1]]}*. ${x[2]}`])), losning: `${rett[2]}` }; }
  const x = r.av(bank.filter(y => g.includes(y[1]))); return { type: "valg", sp: sp(x[0]), svar: navn[x[1]], feil: r.trekk(g.filter(i => i !== x[1]), 3).map(i => navn[i]), hint, losning: x[2] };
}
// Bank med rader [setning med [riktig|feil], hvorfor]. n >= 4: rett en setning med feil i stedet for å velge.
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), gal = s => s.replace(/\[[^|\]]+\|([^|\]]+)[^\]]*\]/g, "$1");
function fyll1(r, n, x, { sp = "Velg riktig ord.", hint, rett = "Rett feilen i setningen.", fra = 4, f } = {}) {
  const losning = { t: x[1], f: visHel(x[0]) };
  return n >= fra && r.sjanse(n > fra ? 1 : .75) ? { type: "tekst", sp: rett, start: gal(x[0]), svar: hel(x[0]), noye: true, hint, losning } : { type: "fyll", sp, tekst: x[0], hint, losning };
}
// Fri skriving: bank med [oppgave, eksempel, minst antall ord, sjekkliste (nummer i lista eller egne punkter)]
const fri = (r, n, bank) => { const l = bank.filter(x => x.n === undefined || x.n <= n + 1), x = r.av(l); return { type: "fri", sp: x.sp, sjekk: x.sjekk, eksempel: x.eks, min: x.min || 40, start: x.start }; };

const EGET = /^(Maryam|Jonas|Ida)\b/, liten = s => EGET.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const utenKomma = s => s.replace(/,/g, ""), kommaMerk = s => s.replace(/(\S+),/g, "[$1]").replace(/(\S+)\] /g, "$1] ");
// Feilplassert komma: først de vanligste feilene (etter bindeordet, ingen komma), så andre steder i setningen
function kommaFeil(r, s, n = 3) {
  const ord = utenKomma(s).split(" "), med = s.split(" "), rett = med.map((o, i) => /,$/.test(o) ? i : -1).filter(i => i >= 0), sett = l => ord.map((o, i) => l.includes(i) ? o + "," : o).join(" ");
  const bind = med.findIndex((o, i) => i && /^(og|men|så|for|eller)$/.test(o)), ut = [sett([])];
  if (bind > 0 && bind < ord.length - 1) { ut.push(sett([...rett.filter(i => i !== bind - 1), bind])); if (!rett.includes(bind - 1)) ut.push(sett([...rett, bind - 1])); }
  const and = r.bland(ord.map((_, i) => i).filter(i => i < ord.length - 1 && !rett.includes(i) && i !== bind && i !== bind - 1)); for (const i of and) ut.push(sett([i]));
  return ulikt(ut, s).slice(0, n);
}
const visKomma = (s, d = .2) => setn(s.split(/(, )/).map(x => x === ", " ? K : x), { d, s: 19 });
const kommaOppg = (r, n, x, los, hint, tell) => {
  if (n === "merk") { const m = kommaMerk(x), a = (m.match(/\[/g) || []).length; return { type: "merk", sp: a > 1 ? "Trykk på ordene som skal ha **komma** etter seg." : "Det mangler ett komma. Trykk på ordet **foran** kommaet.", tekst: m, hint, losning: los }; }
  if (n === "valg") return V("Hvilken setning har riktig komma?", x, kommaFeil(r, x), los, { hint });
  const k = (x.match(/,/g) || []).length; return { type: "tekst", sp: tell ? `Det mangler **${["", "ett", "to", "tre"][k]}** komma i setningen. Sett ${k > 1 ? "dem" : "det"} inn.` : "Sett inn komma der det mangler.", start: utenKomma(x), svar: x, noye: true, tegn: [","], hint, losning: los };
};

/* ---------- Leddsetning først ----------  leddsetning | resten med verbalet først | resten med subjektet først */
const LEDDS = R(`
Når jeg blir stor|skal jeg kjøre lastebil|Jeg skal kjøre lastebil\nHvis det regner i morgen|blir vi hjemme|Vi blir hjemme\nDa klokka ringte|løp alle ut|Alle løp ut\nFordi bussen var full|måtte vi gå|Vi måtte gå\nMens far lagde mat|dekket vi bordet|Vi dekket bordet\nFør du går ut|må du kle på deg|Du må kle på deg\nEtter at vi hadde spist|spilte vi kort|Vi spilte kort
Selv om det var kaldt|badet hun i sjøen|Hun badet i sjøen\nNår du er ferdig|kan du lese litt|Du kan lese litt\nHvis du vil|kan du få låne boka mi|Du kan få låne boka mi\nSiden det er fredag|skal vi lage pizza|Vi skal lage pizza\nDa månen kom fram|så vi stien|Vi så stien\nNår postbilen kommer|bjeffer hunden|Hunden bjeffer\nMens barna sov|pakket vi gavene|Vi pakket gavene
Før sola sto opp|var fiskerne på sjøen|Fiskerne var på sjøen\nHvis alle hjelper til|blir vi fort ferdige|Vi blir fort ferdige\nSelv om han var redd|hoppet han fra tieren|Han hoppet fra tieren\nDa vi åpnet døra|sprang katten ut|Katten sprang ut\nSiden læreren var syk|fikk vi vikar|Vi fikk vikar\nNår snøen smelter|kommer hestehoven fram|Hestehoven kommer fram
Etter at toget hadde gått|ble stasjonen helt stille|Stasjonen ble helt stille\nHvis du roper høyt|får du ekko|Du får ekko\nFordi hun trente hver dag|ble hun veldig sterk|Hun ble veldig sterk\nMens vi ventet på bussen|begynte det å snø|Det begynte å snø\nDa lyset gikk|fant mor en lommelykt|Mor fant en lommelykt\nDersom isen er tynn|må vi holde oss på land|Vi må holde oss på land
Hvis telefonen ringer|må du svare|Du må svare\nFør filmen begynner|kjøper vi popkorn|Vi kjøper popkorn\nNår høsten kommer|blir bladene gule|Bladene blir gule\nDa ulven ulte|la hesten på sprang|Hesten la på sprang\nSiden vi har god tid|kan vi ta en omvei|Vi kan ta en omvei\nEtter at regnet ga seg|kom sola fram|Sola kom fram`).map(([a, b, c]) => ({ a, b, c, s: `${a}, ${b}.`, bak: `${c} ${liten(a)}.`, sub: /^(Etter at|Selv om|\S+)/.exec(a)[1] }));

/* ---------- Flere oppgavemaskiner ---------- */
const rettOrd = s => /\[([^|\]]+)/.exec(s)[1], galOrd = s => /\[[^|\]]+\|([^|\]]+)/.exec(s)[1];
const visHel = s => setn(hel(s) === s ? [s] : s.split(/(\[[^\]]+\])/).filter(x => x.trim()).map(x => x[0] === "[" ? [rettOrd(x), "gronn"] : x.trim()), { s: 18, p: .3 });
// Flere setninger på en gang: hvilke er riktige?
const flere = (r, bank, sp, hint, a = 2, b = 2) => { const l = r.trekk(bank, a + b); return { type: "flervalg", sp, riktige: l.slice(0, a).map(x => hel(x[0])), feil: l.slice(a).map(x => gal(x[0])), hint, losning: l.slice(a).map(x => ({ t: `${hel(x[0])}\n${x[1]}` })) }; };
// To eller tre setninger etter hverandre: finn ordene som er skrevet feil. Noen av setningene er riktige.
const finnFeil = (r, bank, a, b, { sp = "Trykk på alle ordene som er skrevet feil.", hint, bare } = {}) => { const e = bank.filter(x => !/ /.test(galOrd(x[0])) && !/ /.test(rettOrd(x[0]))), g = r.trekk(bare ? e.filter(bare) : e, a), l = [...g, ...r.trekk(e.filter(x => !g.includes(x)), b)], f = l.slice(0, a); return { type: "merk", sp, tekst: r.bland(l.map((x, i) => i < a ? x[0].replace(/\[[^|\]]+\|([^|\]]+)[^\]]*\]/, "[$1]") : hel(x[0]))).join(" "), hint, losning: f.map(x => ({ t: `Det skal stå **${rettOrd(x[0])}**, ikke «${galOrd(x[0])}». ${x[1]}` })) }; };
/* ---------- Skriv selv i fem grader ----------  1: bare åpningen eller slutten, 2: skriv videre, 3: hele teksten, 4: rett og bearbeid, 5: hele teksten med krav */
const antOrd = s => (s.match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length, TEGNP = "Stor bokstav, punktum og komma er på plass";
function friG(r, n, bank, { hel = "teksten", krav, sjekk1 = "Leseren skjønner hva teksten handler om" }) {
  const l = n === 5 && krav ? bank.filter(krav.kan) : bank, x = r.av(l), a = x.eks.split("\n\n"), lang = s => antOrd(s) >= 9, foran = lang(a[0]) ? 1 : 2, bak = lang(a[a.length - 1]) ? 1 : 2, oppdrag = x.sp.replace(/ Skriv en argumenterende tekst\.$/, "");
  if (n === 1 && r.sjanse(.5)) { const e = a.slice(0, foran).join("\n\n"); return { type: "fri", sp: `Tenk deg denne oppgaven: *${oppdrag.replace(/\*/g, "")}*\nSkriv bare **åpningen**, én til tre setninger.`, sjekk: [sjekk1, "Den første setningen gir lyst til å lese mer", TEGNP], eksempel: e, min: 8 }; }
  if (n === 1) { const e = a.slice(-bak).join("\n\n"); return { type: "fri", sp: `Denne teksten mangler slutten:\n*${a.slice(0, -bak).join("\n").replace(/\*/g, "")}*\nSkriv **avslutningen**, én til tre setninger.`, sjekk: ["Slutten passer til resten av teksten", "Leseren merker at teksten er ferdig", TEGNP], eksempel: e, min: 8 }; }
  if (n === 2) { const s = a.slice(0, foran).join("\n\n"); return { type: "fri", sp: `${x.sp}\nBegynnelsen er ferdig. **Skriv videre** med minst to avsnitt til.`, sjekk: x.sjekk, eksempel: x.eks, start: s + "\n\n", min: antOrd(s) + 20 }; }
  if (n === 3) return { type: "fri", sp: x.sp, sjekk: x.sjekk, eksempel: x.eks, min: x.min };
  if (n === 4) return { type: "fri", sp: `Her er et **utkast** til denne oppgaven: *${oppdrag.replace(/\*/g, "")}*\nUtkastet mangler avsnitt, komma, punktum og stor bokstav. **Rett det**, og gjør minst én setning bedre.`, sjekk: ["Hver setning har stor bokstav og punktum", "Teksten er delt i avsnitt", "Komma er på plass", `Minst én setning i ${hel} er blitt bedre enn før`], eksempel: x.eks, start: a.join(" ").replace(/[.,]/g, "").replace(/([a-zæøå!?»]) ([A-ZÆØÅ])(?=[a-zæøå]* )/g, (_, p, b) => `${p} ${b.toLowerCase()}`).replace(/^./, b => b.toLowerCase()), min: Math.floor(antOrd(x.eks) * .85) };
  const k = krav.lag(x); return { type: "fri", sp: `${x.sp}\n**Ekstra krav:** ${k.sp}`, sjekk: [...x.sjekk.slice(0, 4), k.sjekk], eksempel: x.eks, min: Math.floor(antOrd(x.eks) * .85) };
}
// Tidslinje: [[plass 0–100, tekst, farge, "over"/"under"], …]
const tidslinje = (l, { naa = 70, d = .3 } = {}) => F.svg(440, 132, F.linje(10, 66, 430, 66, { pil: true }) + F.linje(20 + naa * 4, 52, 20 + naa * 4, 80, { b: 4 }) + F.tx(20 + naa * 4, 100, "nå", { s: 16 }) + l.map(([x, t, f, o], i) => A.inn(`<circle cx="${20 + x * 4}" cy="66" r="9" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>` + F.tx(20 + x * 4, o === "under" ? 124 : 40, t, { s: 17, f, a: x > 85 ? "end" : x < 15 ? "start" : "middle" }), d + i * .7)).join(""), { alt: "Tidslinje", maks: 520 });
const valgene = s => s.replace(/([.!?]),(?=\S)/g, "$1¤").split("¤");   // feilsvar som er hele setninger, skilt med komma etter punktum

/* ==================== 7. trinn ==================== */
const HLNAVN = ["Helsetning", "Leddsetning", "Ikke en setning"];
const HLBANK = [...LEDDS.flatMap(x => [[x.a, 1, `Den begynner med *${liten(x.sub)}* og kan ikke stå alene.`], [x.c, 0, "Den har subjekt og verbal og kan stå alene med punktum etter."]]), ...L(`en varm sommerdag i juli\nden gamle båten nede ved brygga\nmed hendene i lomma\netter en lang dag på jobb\nmange glade unger på torget\nhver eneste morgen klokka sju\nbak det røde huset\nen by full av liv\nuten sekk og matpakke\nmin aller beste venn`).map(x => [stor(x), 2, "Det mangler et verbal. Uten verbal er det ingen setning."])];
// hvor «ikke» skal stå: foran verbet i leddsetninger, etter verbet i helsetninger
const IKKE = R(`
Jeg vet at han [ikke kommer|kommer ikke] i dag.|1\nHan [kommer ikke|ikke kommer] i dag.|0\nHun ble hjemme fordi hun [ikke var|var ikke] frisk.|1\nHun [var ikke|ikke var] frisk.|0\nHvis du [ikke spiser|spiser ikke], blir du sulten.|1\nVi [spiser ikke|ikke spiser] kjøtt.|0\nBoka som jeg [ikke fant|fant ikke], lå i sekken.|1\nJeg [fant ikke|ikke fant] boka.|0
Selv om det [ikke regner|regner ikke], tar jeg paraply.|1\nI dag [regner det ikke|ikke regner det].|0\nDe spør om vi [ikke vil|vil ikke] være med.|1\nVi [vil ikke|ikke vil] være med.|0\nNår bussen [ikke går|går ikke], må vi sykle.|1\nBussen [går ikke|ikke går] på søndager.|0`).map(([a, b]) => [a, b === "1" ? "Dette er inne i en **leddsetning**. Der står *ikke* foran verbet." : "Dette er en **helsetning**. Der står *ikke* etter verbet."]);
ferdighet({
  id: "s7-helsetning-leddsetning", fag: "skriving", trinn: 7, kap: "Grammatikk", navn: "Helsetning og leddsetning", ikon: "🧬", om: "Hvilke setninger kan stå alene?",
  forklar: () => [
    { t: "En setning må ha et **verbal**, og som regel et **subjekt**. *En varm sommerdag* er ikke en setning, for ingenting skjer.", f: setn([["Barna", "bla", "subjekt"], ["badet", "rod", "verbal"], "= en setning"]) },
    { t: "En {bla:helsetning} kan stå **alene** med punktum etter. En {oransje:leddsetning} er en *del* av en helsetning, akkurat som et adverbial eller et objekt er det.", f: setn([["Vi blir hjemme", "bla", "kan stå alene"], ["hvis det regner", "oransje", "kan ikke stå alene"], "."]) },
    { t: "Leddsetninger begynner som regel med en **subjunksjon** (*at, om, når, da, hvis, fordi*) eller med *som*.", f: F.brikker(["at", "som", "når", "fordi"], { s: 26 }) },
    { t: "**Ikke-prøven:** Sett inn *ikke*. I en helsetning står *ikke* **etter** verbet. I en leddsetning står det **foran**.", f: linjer([[["Han", "bla"], ["kommer", "rod"], ["ikke", "gronn"], "→ helsetning"], ["… at", ["han", "bla"], ["ikke", "gronn"], ["kommer", "rod"], "→ leddsetning"]], { p: 1 }) },
    { t: "**Vanlig feil:** å sette punktum etter en leddsetning, som i «Vi ble hjemme. Fordi det regnet.» I sakprosa skal de to henge sammen.", f: setn([X("Vi ble hjemme. Fordi det regnet.", "Vi ble hjemme fordi det regnet.")]) }
  ],
  oppgave(n, r) {
    if (n >= 3 && r.sjanse(.35)) return { ...fyll1(r, 1, r.av(IKKE), { sp: "Hvor skal **ikke** stå?", hint: "Er du inne i en leddsetning? Se etter *at, fordi, hvis, som*." }) };
    if (n >= 2 && r.sjanse(.3)) { const x = r.av(LEDDS), f = r.sjanse(.5), h = r.sjanse(.4); return { type: "merk", sp: h ? "Trykk på den delen som kunne stått **alene** som en egen setning (med leddene byttet om)." : "Trykk på **leddsetningen**.", biter: f ? [x.a + ",", x.b + "."] : [x.c, liten(x.a) + "."], svar: [(f ? 0 : 1) ^ (h ? 1 : 0)], hint: "Leddsetningen begynner med en subjunksjon.", losning: `**${x.a}** begynner med *${liten(x.sub)}* og er en leddsetning. Resten, **${x.c}**, kan stå alene.` }; }
    return klass(r, n, HLBANK, HLNAVN, { grupper: n < 3 ? [0, 1] : [0, 1, 2], sp: x => `Hva er dette?\n*${x}*`, hint: "Kan den stå alene med punktum etter? Har den et verbal?" });
  }
});

/* Innskutte leddsetninger (som-setninger) og leddsetninger først. Kommaet står etter leddsetningen. */
const KOMMA2 = R(`
n|Boka som lå på bordet, var min.\nn|Den som kommer først, får velge.\nn|Jenta som vant løpet, heter Amina.\nn|Alt du sier, er sant.\nn|Filmen vi så i går, var skummel.\nn|De som vil være med, må melde seg på.\nn|Hunden som bjeffet i natt, bor i nabohuset.\nn|Bussen som går til sentrum, er forsinket.\nn|Huset der jeg vokste opp, er revet.\nn|Læreren vi hadde i fjor, har flyttet.\nn|Eplene som falt ned, ble til saft.\nn|Den dagen vi flyttet, regnet det.\nn|Alle som har billett, kan gå inn.\nn|Det jeg liker best, er å lese.\nn|Mannen som eier båten, er fisker.\nn|Skoene jeg kjøpte på salg, er for små.
u|Farmor, som er nitti år, går tur hver dag.\nu|Galdhøpiggen, som er Norges høyeste fjell, ligger i Jotunheimen.\nu|Faren min, som er pilot, er sjelden hjemme.\nu|Tromsø, som ligger i nord, har mørketid.\nu|Mora mi, som elsker blåbær, plukker ti liter hvert år.\nu|Rektor, som heter Ingrid, spiller trombone.
a|At du kom, gjorde meg glad.\na|Om vi vinner, er ikke så viktig.\na|At isen smelter, bekymrer mange.`).map(([k, s]) => ({ k, s }));
const K2REGEL = { n: "Leddsetningen er skutt inn, og meningen trenger den. Da skal det være **komma etter**, men ikke foran.", u: "Leddsetningen er bare en ekstra opplysning og kan tas bort. Da skal det være **komma foran og etter**.", a: "Leddsetningen står først. Da skal det være **komma etter** den.", f: "Leddsetningen står først. Da skal det være **komma etter** den." };
ferdighet({
  id: "s7-komma-2", fag: "skriving", trinn: 7, kap: "Rettskriving", navn: "Kommaregler 2", ikon: ",,", om: "Komma etter leddsetninger inni setningen.",
  forklar: () => [
    { t: "Du vet at det skal være komma etter en leddsetning som står **først**. Nå skal vi se på leddsetninger som er **skutt inn** midt i setningen.", f: visKomma("Når jeg blir stor, skal jeg reise.") },
    { t: "*Som lå på bordet* er en leddsetning. Den forteller hvilken bok det er. Når den er slutt, kommer **kommaet**.", f: setn(["Boka", ["som lå på bordet", "oransje", "leddsetning"], K, "var min."]) },
    { t: "**Triks:** Se etter to verb som nesten møtes. Kommaet skal stå mellom dem: *… vi **så** i går, **var** skummel.*", f: setn(["Filmen vi", ["så", "rod"], "i går", K, ["var", "rod"], "skummel."]) },
    { t: "Noen ganger er ordet *som* utelatt. Kommaet skal være der likevel: *Filmen (som) vi så i går, var skummel.*", f: setn(["Skoene", ["(som)", "graa"], "jeg kjøpte på salg", K, "er for små."]) },
    { t: "Er leddsetningen bare en **ekstra opplysning** som kan tas bort, skal det være komma på *begge* sider. Vi vet hvem farmor er, uansett alder.", f: setn(["Farmor", K, ["som er nitti år", "oransje", "kan tas bort"], K, "går tur hver dag."]) },
    { t: "**Vanlig feil:** å sette komma etter et langt subjekt uten leddsetning. *Den gamle mannen med hatten smilte.* Her er det ingen leddsetning og ikke noe komma.", f: setn([["Den gamle mannen med hatten", "bla", "bare subjektet"], ["smilte", "rod"], "."]) }
  ],
  oppgave(n, r) {
    const p = [...KOMMA2.filter(x => n > 2 || x.k !== "u"), ...r.trekk(LEDDS, n < 3 ? 12 : 6).map(x => ({ k: "f", s: x.s }))], x = r.av(p), los = { t: K2REGEL[x.k], f: visKomma(x.s) }, hint = "Finn leddsetningen. Hvor slutter den?";
    if (n >= 4 && r.sjanse(.3)) { const m = r.trekk(KOMMA2.filter(y => y.k !== "u"), 2); return { type: "flervalg", sp: "Hvilke setninger **mangler** komma?", riktige: m.map(y => utenKomma(y.s)), feil: r.trekk(["Den gamle mannen med hatten smilte.", "Vi blir hjemme hvis det regner.", "Etter den lange turen var alle slitne.", "På toppen av fjellet lå det snø.", "Jeg kjenner en gutt som samler på mynter.", "Hun sa at hun ville komme.", "For å rekke toget måtte vi løpe."], 3), hint: "Bare setninger med en leddsetning først eller i midten trenger komma.", losning: m.map(y => ({ t: K2REGEL[y.k], f: visKomma(y.s) })) }; }
    if (n === 5 && r.sjanse(.3)) return V("Når skal en *som*-setning ha komma **både foran og etter**?", "Når den bare er en ekstra opplysning og kan tas bort", ["Når den er lengre enn fem ord", "Når den forteller hvilken av flere det gjelder", "Alltid, uansett hva den forteller"], { t: "Passasjerene, som skulle til Bergen, ble forsinket: *alle* skulle til Bergen. Uten det første kommaet gjelder det bare *noen* av passasjerene." }, { fig: linjer([[r.av(KOMMA2.filter(y => y.k === "u")).s]]) });
    return kommaOppg(r, r.av(n === 1 ? ["merk", "valg"] : n < 4 ? ["merk", "valg", "tekst"] : ["valg", "tekst", "tekst"]), x.s, los, hint, true);
  }
});

/* ---------- Aktiv og passiv ----------  den som gjør | presens | preteritum | den det går ut over | s-passiv | partisipp */
const AKT = R(`
hunden|jager|jaget|katten|jages|jaget\nkokken|steker|stekte|fisken|stekes|stekt\nlæreren|retter|rettet|prøven|rettes|rettet\npolitiet|stopper|stoppet|bilen|stoppes|stoppet\nkoret|synger|sang|sangen|synges|sunget\nlegen|undersøker|undersøkte|pasienten|undersøkes|undersøkt\nkommunen|bygger|bygde|skolen|bygges|bygd\nnaboen|maler|malte|huset|males|malt
reven|tar|tok|høna|tas|tatt\npublikum|roser|roste|skuespilleren|roses|rost\nsnekkeren|reparerer|reparerte|taket|repareres|reparert\nmekanikeren|sjekker|sjekket|motoren|sjekkes|sjekket\nbonden|melker|melket|kua|melkes|melket\nforfatteren|skriver|skrev|boka|skrives|skrevet\npostbudet|leverer|leverte|pakken|leveres|levert\njournalisten|intervjuer|intervjuet|ordføreren|intervjues|intervjuet`)
  .flatMap(([s, pr, pt, o, ps, pp]) => [0, 1].map(t => ({ s, o, t, v: t ? pt : pr, pp, akt: `${stor(s)} ${t ? pt : pr} ${o}.`, pas: `${stor(o)} ${t ? "ble" : "blir"} ${pp} av ${s}.`, sp: t ? null : `${stor(o)} ${ps} av ${s}.`, feil: [`${stor(s)} ${t ? "ble" : "blir"} ${pp} av ${o}.`, `${stor(o)} ${t ? pt : pr} ${s}.`, `${stor(o)} har ${pp} ${s}.`] })));
const visAkt = x => linjer([[[stor(x.s), "bla", "den som gjør det"], [x.v, "rod"], [x.o, "gronn"], "."], [[stor(x.o), "gronn", "subjekt nå"], [`${x.t ? "ble" : "blir"} ${x.pp}`, "rod"], ["av " + x.s, "bla"], "."]], { p: 1 });
ferdighet({
  id: "s7-aktiv-passiv", fag: "skriving", trinn: 7, kap: "Grammatikk", navn: "Aktiv og passiv", ikon: "🔄", om: "Hunden jager katten, eller katten blir jaget.",
  forklar: () => [
    { t: "I en **aktiv** setning er subjektet den som *gjør* noe. I en **passiv** setning er subjektet den som noe *blir gjort med*.", f: visAkt(AKT[0]) },
    { t: "**Slik lager du passiv:** Flytt objektet fram, bruk *blir* eller *ble* + partisipp, og sett *av* foran den som gjør det.", f: F.tabell([["Aktiv", "Passiv"], ["Kokken steker fisken.", "Fisken **blir stekt** av kokken."], ["Kokken stekte fisken.", "Fisken **ble stekt** av kokken."]]) },
    { t: "I presens kan du også bruke **s-passiv**: *Fisken stekes*. Den er vanlig i oppskrifter og regler: *Døra lukkes etter bruk.*", f: setn(["Fisken", ["stek{rod:es}", "rod", "s-passiv"], "i smør."]) },
    { t: "**Når passer passiv?** Når vi ikke vet hvem som gjorde det, eller når det ikke er viktig: *Sykkelen ble stjålet.*", f: setn(["Sykkelen", ["ble stjålet", "rod", "av hvem?"], "."]) },
    { t: "**Pass på:** Mye passiv gjør teksten tung, og den kan skjule hvem som har ansvaret. «Det ble gjort feil.» Av hvem da?", f: setn([X("Det ble gjort feil.", "Vi gjorde feil.")]) }
  ],
  oppgave(n, r) {
    const x = r.av(AKT), los = { t: `Den som gjør noe, er **${x.s}**. I den passive setningen har **${x.o}** blitt subjekt.`, f: visAkt(x) };
    if (n === 1 || n === 2 && r.sjanse(.4)) { const p = r.sjanse(.5), s = p ? (x.sp && r.sjanse(.4) ? x.sp : x.pas) : x.akt; return V(`Er setningen aktiv eller passiv?\n*${s}*`, p ? "Passiv" : "Aktiv", [p ? "Aktiv" : "Passiv"], los, { valg: ["Aktiv", "Passiv"], hint: "Er subjektet den som gjør noe, eller den det blir gjort noe med?" }); }
    if (n === 3 && r.sjanse(.4)) { const l = r.trekk(AKT.filter(y => y.t === 0), 6); return { type: "sorter", sp: "Aktiv eller passiv?", kurver: ["Aktiv", "Passiv"], ting: l.map((y, i) => i % 2 ? [i % 4 === 1 ? y.sp : y.pas, 1] : [y.akt, 0]), hint: "Se etter *blir* + partisipp, eller et verb som ender på *-es*.", losning: "Passiv kjenner du igjen på *blir/ble* + partisipp eller på *-es*. I aktiv gjør subjektet noe selv." }; }
    if (n <= 3 || r.sjanse(.4)) return r.sjanse(.6) ? V(`Hvilken setning er **passiv** og betyr det samme?\n*${x.akt}*`, x.pas, x.feil, los, { hint: `Hvem gjør noe? Det er fortsatt ${x.s}.` }) : V(`Hvem gjør noe her?\n*${x.sp || x.pas}*`, stor(x.s), [stor(x.o), "Vi får ikke vite det"], los, { hint: "Se etter ordet *av*." });
    const til = r.sjanse(.6), sv = til ? x.pas : x.akt; return { type: "bygg", sp: `Skriv om til **${til ? "passiv" : "aktiv"}**: *${til ? x.akt : x.pas}*`, svar: til ? [stor(x.o), x.t ? "ble" : "blir", x.pp, "av", x.s + "."] : [stor(x.s), x.v, x.o + "."], ekstra: til ? [x.t ? "blir" : "ble", "har"] : [x.t ? "ble" : "blir", "av"], skille: " ", hint: til ? `Begynn med *${stor(x.o)}*. Er det nåtid eller fortid?` : "Begynn med den som gjør noe.", losning: [los, { t: `Svaret blir: **${sv}**` }] };
  }
});

/* ---------- Bindeord ----------  0 tid, 1 årsak og følge, 2 motsetning, 3 tillegg, 4 oppsummering */
const BINDN = ["Tid", "Årsak og følge", "Motsetning", "Tillegg", "Oppsummering"], BHV = ["Det forteller om rekkefølge eller tid.", "Det viser hvorfor noe skjer, eller hva det fører til.", "Det viser at noe går imot det som er sagt.", "Det legger til noe nytt i samme retning.", "Det samler det som er sagt."];
const BIND = R(`deretter|0\netterpå|0\nsamtidig|0\ni mellomtiden|0\nsenere|0\nførst|0\nfordi|1\nderfor|1\ndermed|1\npå grunn av|1\nfølgelig|1\nsom følge av|1\nlikevel|2\nderimot|2\nimidlertid|2\nselv om|2\ntil tross for|2\npå den andre siden|2\ndessuten|3\ni tillegg|3\nikke minst|3\nattpåtil|3\nogså|3\nkort sagt|4\nalt i alt|4\nmed andre ord|4\nfor å oppsummere|4`).map(x => [x[0], +x[1], BHV[x[1]]]);
const BINDS = R(`
Det regnet hele dagen. [Likevel|Derfor|Dessuten] gikk vi på tur uten paraply.|Regnet skulle stoppet dem, men det gjorde det ikke. Det er en **motsetning**.
Hun hadde ikke trent. [Derfor|Likevel|Dessuten] ble hun fort sliten.|At hun ikke trente, er **årsaken** til at hun ble sliten.
Sykling er billig. [Dessuten|Derimot|Deretter] er det bra for helsa.|Det kommer én fordel **til**.
Vi kokte pasta. [Deretter|Likevel|Derimot] laget vi sausen.|Det ene skjer etter det andre: **tid**.
Broren min liker fisk. Jeg, [derimot|dessuten|derfor], liker bare kjøtt.|Broren og jeg er ulike: **motsetning**.
Toget sto stille i tre timer. [Dermed|Likevel|Dessuten] kom alle for sent.|Forsinkelsen **førte til** at de kom for sent.
Han leste i to timer, trente i én og ryddet hele huset. [Kort sagt|Derimot|Likevel] hadde han en travel dag.|Alt samles i én setning: **oppsummering**.
Planen var god. Den ble [imidlertid|dessuten|dermed] aldri brukt.|Man skulle tro at en god plan ble brukt. Det er en **motsetning**.
Vi vant [selv om|fordi|dersom] keeperen vår var skadet.|Det er overraskende at de vant: **motsetning**.
Skolen var stengt [på grunn av|til tross for|i tillegg til] storm.|Stormen er **årsaken**.
De spilte kamp [til tross for|på grunn av|som følge av] at banen var full av vann.|Vannet burde stoppet kampen: **motsetning**.
Laura vasket opp. [I mellomtiden|Derfor|Likevel] støvsugde Ali stua.|To ting skjer på samme **tid**.
Nettbrett er dyre. [I tillegg|Derfor|Deretter] går de lett i stykker.|Det kommer én ulempe **til**.
Alle hadde glemt nøkkelen. Vi kom [altså|derimot|likevel] ikke inn.|Vi trekker en **konklusjon** av det som er sagt.
Butikken var tom for mel. [Følgelig|Dessuten|Likevel] ble det ingen kake.|Tomt for mel **førte til** at det ikke ble kake.
Hun er flink i matte. [Dessuten|Derimot|Deretter] er hun flink til å forklare for andre.|Det kommer en ting **til** hun er flink til.`);
ferdighet({
  id: "s7-bindeord", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Bindeord og sammenheng", ikon: "🌉", om: "Derfor, likevel, dessuten: vis hvordan tankene henger sammen.",
  forklar: () => [
    { t: "**Bindeord** er broer mellom setninger og avsnitt. De forteller leseren *hvordan* tankene henger sammen.", f: setn([["Det regnet.", "bla"], ["Derfor", "rod", "bro"], ["ble vi inne.", "bla"]]) },
    { t: "Bytter du bindeord, bytter du **mening**. *Derfor* viser en følge, og *likevel* viser en motsetning.", f: linjer([["Det regnet.", ["Derfor", "rod", "følge"], "tok vi på støvler."], ["Det regnet.", ["Likevel", "lilla", "motsetning"], "gikk vi barbeint."]], { p: 1 }) },
    { t: "Lær noen fra hver gruppe. Da slipper du å bruke *og så* hele tida.", f: F.tabell([["Jobb", "Bindeord"], ["Tid", "deretter, samtidig"], ["Årsak og følge", "derfor, dermed"], ["Motsetning", "likevel, derimot"], ["Tillegg", "dessuten, i tillegg"], ["Oppsummering", "kort sagt, alt i alt"]]) },
    { t: "Du kan også binde sammen ved å **peke tilbake** med *den, det, dette* eller et ord som betyr det samme. Da slipper du å gjenta deg selv.", f: setn([["Hunden", "bla"], "bjeffet.", ["Dyret", "bla", "= hunden"], "hadde hørt noe."]) },
    { t: "**Vanlig feil:** å bruke *derfor* når det egentlig er en motsetning. Spør: Er dette en *følge* av det jeg sa, eller går det *imot*?", f: setn(["Han var syk.", X("Derfor", "Likevel"), "spilte han hele kampen."]) }
  ],
  oppgave(n, r) {
    if (n > 1 && r.sjanse(.5)) { const x = r.av(BINDS); return { type: "fyll", sp: "Hvilket bindeord passer?", tekst: x[0], hint: "Er det en følge, en motsetning, et tillegg eller tid?", losning: { t: x[1], f: setn([hel(x[0])], { s: 17 }) } }; }
    return klass(r, n, BIND, BINDN, { grupper: n < 3 ? [0, 1, 2] : undefined, sp: x => `Hva viser bindeordet **${x}**?`, finn: k => `Hvilket bindeord viser **${BINDN[k].toLowerCase()}**?`, sort: "Hva viser bindeordene?", hint: "Prøv å bruke ordet i en setning. Hva sier det om sammenhengen?" });
  },
  rask: r => { const x = r.av(BIND.filter(y => y[1] !== 1 && y[1] !== 4)); return { q: x[0], svar: BINDN[x[1]], feil: ["Tid", "Motsetning", "Tillegg", "Årsak"].filter(y => y !== BINDN[x[1]]) }; }
});

/* ---------- Argumentasjon ----------  sak | påstand | begrunnelse | motargument | svar på motargumentet */
const ARGN = ["Påstand", "Begrunnelse", "Motargument", "Tilsvar"], ARGF = ["rosa", "gronn", "rod", "bla"], ARGH = ["Den sier hva skribenten mener.", "Den gir en grunn til at påstanden er riktig.", "Den viser hva en som er uenig, kan si.", "Den svarer på motargumentet og viser hvorfor påstanden likevel holder."];
const ARG = R(`
leksefri|Skolen bør bli leksefri.|Lekser gir mindre tid til lek, trening og hvile.|Noen vil si at man lærer mer med lekser.|Men elevene kan øve like mye i en leksetime på skolen, der de får hjelp.
skoleuniform|Skolen bør ha skoleuniform.|Da slipper elevene press om å ha dyre klær.|Noen mener at uniform tar fra oss friheten til å være oss selv.|Vi kan likevel vise hvem vi er gjennom det vi sier og gjør.
bilfritt sentrum|Sentrum bør være bilfritt.|Uten biler blir lufta renere og gatene tryggere.|Butikkeierne frykter at kundene blir borte.|Mange byer har imidlertid sett at flere går og handler når bilene er borte.
fysisk aktivitet|Alle elever bør ha fysisk aktivitet hver dag.|Bevegelse gjør det lettere å konsentrere seg.|Det kan hevdes at det tar tid fra andre fag.|Tida er godt brukt når elevene lærer mer i timene etterpå.
senere skolestart|Skoledagen bør starte klokka ni.|Ungdom trenger mye søvn, og kroppen deres blir trøtt sent.|En innvending er at foreldre må på jobb før det.|Det kan løses ved at skolen åpner tidlig for dem som trenger det.
flere fartsdumper|Det bør komme fartsdumper i skoleveien.|Lavere fart gir færre og mindre alvorlige ulykker.|Bilister klager over at dumpene er ubehagelige.|Litt ubehag er en liten pris å betale for trygge barn.
gratis buss|Bussen bør være gratis for alle under 18 år.|Da kan alle komme seg til trening og venner, uansett råd.|Motstanderne sier at det blir dyrt for fylket.|Til gjengjeld blir det mindre biltrafikk og mindre slitasje på veiene.
plast|Butikkene bør slutte med plastposer.|Mye plast havner i naturen og skader dyr.|Noen vil hevde at poser er praktiske.|En handlepose av stoff er like praktisk og kan brukes i flere år.
kjæledyr|Skolen bør ha en klassehund.|En rolig hund kan gjøre elevene tryggere.|Noen elever er allergiske mot hunder.|Hunden kan derfor være i klasser der ingen er allergiske.
bibliotek|Biblioteket bør ha åpent på søndager.|Da får familier et sted å være uten å bruke penger.|En innvending er at det koster mer i lønn.|Med selvbetjening kan det holdes åpent uten mange ansatte.`);
const SAKLIG = R(`
En undersøkelse viser at elevene sover for lite.|0|Den bygger på noe som kan sjekkes.\nAlle som er uenige med meg, er dumme.|1|Den angriper personer, ikke saken.\nHvis vi bygger gangvei, kan flere gå trygt til skolen.|0|Den gir en grunn som handler om saken.\nDette vet jo alle, så det er ikke noe å diskutere.|1|Den nekter diskusjon i stedet for å gi en grunn.\nForslaget koster to millioner kroner, og det er mer enn budsjettet.|0|Den bruker tall som gjelder saken.\nHun som foreslo det, kler seg rart.|1|Klærne hennes har ingenting med saken å gjøre.
Lærerne forteller at det er blitt roligere i timene.|0|Den viser til erfaring fra dem det gjelder.\nDu er for ung til å mene noe om dette.|1|Den angriper alderen, ikke argumentet.\nSykkelhjelm kan hindre alvorlige hodeskader.|0|Den gir en grunn som handler om saken.\nBare latsabber vil ha lengre pauser.|1|Den setter merkelapp på folk i stedet for å svare.\nAndre kommuner har prøvd det, og der ble det færre ulykker.|0|Den viser til erfaringer som kan sjekkes.\nSånn har det alltid vært, så da må det være riktig.|1|At noe er gammelt, viser ikke at det er riktig.`).map(x => [x[0], +x[1], x[2]]);
const visArg = (x, d) => bokser(x.slice(1).map((t, i) => [ARGN[i], t, ARGF[i]]), { d });
ferdighet({
  id: "s7-argumentasjon", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Påstand og argument", ikon: "⚖️", om: "Påstand, begrunnelse, motargument og tilsvar.",
  forklar: () => [
    { t: "Når du vil overbevise noen, trenger du en {rosa:påstand}: en tydelig setning om hva du mener.", f: bokser([["Påstand", ARG[0][1], "rosa"]]) },
    { t: "En påstand alene overbeviser ingen. Du må ha en {gronn:begrunnelse}. Prøv å si *fordi*.", f: bokser([["Påstand", ARG[0][1], "rosa"], ["Begrunnelse (fordi …)", ARG[0][2], "gronn"]]) },
    { t: "Et {rod:motargument} er det en som er uenig, kan si. Tar du det med selv, viser du at du har tenkt på begge sider.", f: F.vekt(["ja"], ["nei"], { helling: -1 }) },
    { t: "Så svarer du på motargumentet. Det kalles et {bla:tilsvar}. Nå står påstanden sterkere enn før.", f: visArg(ARG[0]) },
    { t: "**Pass på:** Hold deg til *saken*, ikke personen. «Du er dum» er ikke et argument. Slike utsagn er **usaklige**.", f: linjer([[X("Bare latsabber vil ha pause.", "Pauser gjør at vi følger bedre med.")]]) }
  ],
  oppgave(n, r) {
    const x = r.av(ARG), t = r.tall(), los = { t: `Slik henger argumentene om ${x[0]} sammen:`, f: visArg(x) };
    if (n >= 2 && t < .25) return klass(r, n, SAKLIG, ["Saklig", "Usaklig"], { sp: y => `Er argumentet saklig eller usaklig?\n*${y}*`, hint: "Handler det om saken, eller angriper det en person?" });
    if (n >= 3 && t < .45) return { type: "rekke", sp: "Sett sammen til et godt avsnitt: påstand, begrunnelse, motargument og tilsvar.", svar: x.slice(1), hint: "Begynn med det skribenten mener.", losning: los };
    if (t < .65) { const k = r.hel(1, n < 3 ? 2 : 3), a = r.trekk(ARG.filter(y => y !== x), 2); return V(`Påstand: *${x[1]}*\nHva er ${["", "en **begrunnelse** for påstanden", "et **motargument**", `et godt **tilsvar** på motargumentet «${x[3]}»`][k]}?`, x[k + 1], ulikt([x[k === 1 ? 3 : 2], a[0][2], a[1][k + 1]], x[k + 1]), los, { hint: ["", "Prøv å sette *fordi* foran.", "Hva ville en som er uenig, ha sagt?", "Hva svarer på akkurat den innvendingen?"][k] }); }
    if (n >= 4 && t < .8) return { type: "sorter", sp: `Hvilken jobb gjør setningene om ${x[0]}?`, kurver: ARGN, ting: x.slice(1).map((y, i) => [y, i]), hint: "Hvem ville sagt dette, og hvorfor?", losning: los };
    const k = r.hel(0, 2), EN = ["En påstand", "En begrunnelse", "Et motargument"]; return V(`Hva slags setning er dette i en tekst om ${x[0]}?\n*${x[k + 1]}*`, EN[k], ulikt(EN, EN[k]), [{ t: ARGH[k] }, los], { hint: "Sier den hva noen mener, hvorfor, eller hva en motstander kan si?" });
  }
});

/* ---------- Kilder ---------- */
const KILDE = R(`
Et bilde du har funnet på nettet|1|Noen andre har laget bildet, og de har krav på å bli nevnt.\nTallet på innbyggere i Norge|1|Leseren må kunne sjekke hvor tallet kommer fra.\nEn setning du har skrevet av fra en bok|1|Det er et sitat. Da trengs både hermetegn og kilde.\nEn forklaring fra et leksikon, skrevet med dine egne ord|1|Tankene er hentet fra andre, selv om ordene er dine.\nNoe en forsker sier i et intervju|1|Leseren må få vite hvem som har sagt det.\nResultatet av en undersøkelse|1|Leseren må kunne finne undersøkelsen.\nDin egen mening om skolemat|0|Dette har du tenkt selv.\nDet du selv så på en ekskursjon|0|Dette er din egen erfaring. Fortell gjerne når og hvor.\nEt bilde du har tatt selv|0|Du er opphavspersonen selv.\nEn sammenligning du har kommet på|0|Dette er din egen tanke.\nDin egen oppsummering av teksten du har skrevet|0|Den bygger på din egen tekst.\nEn tegning du har laget til oppgaven|0|Du har laget den selv.`).map(x => [x[0], +x[1], x[2]]);
const STOLE = R(`
En artikkel i et leksikon, skrevet av en navngitt fagperson|0|Vi vet hvem som har skrevet den, og at personen kan faget.\nTall fra Statistisk sentralbyrå|0|De har som jobb å samle og kontrollere tall.\nEn nettside uten forfatter eller dato|1|Vi vet ikke hvem som står bak, eller om det er gammelt.\nEn reklame for vitaminpiller|1|Avsenderen vil selge deg noe.\nEn lærebok i naturfag|0|Den er skrevet og kontrollert av fagfolk.\nEt anonymt innlegg i et kommentarfelt|1|Hvem som helst kan skrive hva som helst der.\nMeteorologisk institutt sin side om klima|0|Fagfolk står bak, og de forteller hvordan de har målt.\nEt bilde uten opplysninger om hvor det er tatt|1|Bildet kan være redigert eller vise noe helt annet.\nEn museumsside om en gjenstand de har undersøkt|0|Fagfolk har undersøkt gjenstanden.\nEt svar fra en KI-tjeneste som ikke oppgir kilder|1|Svaret kan være galt, og du kan ikke se hvor det kommer fra.`).map(x => [x[0], +x[1], x[2]]);
const KLISTE = (r) => { const [e, f] = r.av([["Solheim", "Anna"], ["Haugen", "Per"], ["Ahmed", "Yasmin"], ["Lie", "Torunn"], ["Nguyen", "Minh"], ["Utsi", "Elle"], ["Berg", "Jonas"], ["Kowalska", "Ewa"]]), t = r.av(["Livet i fjæra", "Vikinger og veier", "Hvorfor vi drømmer", "Fjellets planter", "Byen under jorda", "Slik flyr fuglene", "Isbreer i endring", "Kunsten å lytte"]), a = r.hel(2008, 2025), g = r.av(["Fjordlys forlag", "Nordvind forlag", "Granbar forlag", "Kompass forlag"]); return { e, f, t, a, g, s: `${e}, ${f} (${a}). *${t}*. ${g}.` }; };
ferdighet({
  id: "s7-kilder", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Kilder og kildeliste", ikon: "📚", om: "Vis hvor kunnskapen kommer fra.",
  forklar: () => [
    { t: "En **kilde** er stedet du har kunnskapen fra: en bok, en nettside eller en person. Du oppgir kilder av to grunner: Leseren kan **sjekke** om det stemmer, og den som laget det, får **æren**.", f: bokser([["Kan sjekkes", "Hvor står det?", "bla"], ["Rettferdig", "Hvem fant det ut?", "gronn"]]) },
    { t: "Skriver du **ordrett** av, må du bruke hermetegn. Skriver du det **med egne ord**, slipper du hermetegn, men du må *fortsatt* si hvor det kommer fra.", f: linjer([["«Isen er tynn», skriver Solheim (2021)."], ["Solheim (2021) forklarer at isen ikke er trygg."]]) },
    { t: "Til slutt i teksten kommer **kildelista**. En vanlig måte å skrive en bok på er: etternavn, fornavn (årstall). *Tittel*. Forlag.", f: F.tabell([["Rekkefølge", "Eksempel"], ["Etternavn, fornavn", "Solheim, Anna"], ["(årstall).", "(2021)."], ["Tittel.", "*Livet i fjæra*."], ["Forlag.", "Fjordlys forlag."]]) },
    { t: "Kildene står i **alfabetisk rekkefølge** etter etternavn. For nettsider tar du også med adressen og datoen du leste siden.", f: linjer([["{rod:B}erg, Jonas (2019) …"], ["{rod:L}ie, Torunn (2022) …"], ["{rod:S}olheim, Anna (2021) …"]]) },
    { t: "**Vær kritisk.** Spør: *Hvem* har skrevet det? *Hvorfor*? *Når*? Vil noen selge deg noe eller få deg til å mene noe?", f: F.brikker(["Hvem?", "Hvorfor?", "Når?"], { s: 24 }) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (n === 1 && t < .6 || t < .25) return klass(r, n, KILDE, ["Trenger ikke kilde", "Må ha kilde"], { sp: x => `Må du oppgi kilde for dette?\n*${x}*`, finn: k => k ? "Hva av dette **må** du oppgi kilde for?" : "Hva av dette trenger du **ikke** å oppgi kilde for?", hint: "Har du funnet det ut selv, eller har du det fra noen andre?" });
    if (n <= 2 || t < .45) return klass(r, n, STOLE, ["Mest å stole på", "Vær ekstra kritisk"], { sp: x => `Hvordan bør du se på denne kilden?\n*${x}*`, finn: k => k ? "Hvilken kilde bør du være **ekstra kritisk** til?" : "Hvilken kilde er **mest å stole på**?", hint: "Vet du hvem som står bak, og hvorfor de har laget det?" });
    const k = KLISTE(r), los = { t: "Rekkefølgen er etternavn, fornavn (årstall). Tittel. Forlag.", f: F.tabell([["Etternavn, fornavn", `${k.e}, ${k.f}`], ["År", `(${k.a}).`], ["Tittel", `*${k.t}*.`], ["Forlag", k.g + "."]], { topp: false }) };
    if (t < .65) return { type: "bygg", sp: `Skriv boka i kildelista. **${k.f} ${k.e}** ga ut *${k.t}* på ${k.g} i ${k.a}.`, svar: [`${k.e},`, k.f, `(${k.a}).`, `${k.t}.`, `${k.g}.`], skille: " ", hint: "Begynn med etternavnet.", losning: los };
    if (t < .82) return V(`Hvilken linje er riktig satt opp i kildelista?\n(Forfatter: ${k.f} ${k.e})`, k.s, [`${k.f} ${k.e} (${k.a}). *${k.t}*. ${k.g}.`, `*${k.t}*. ${k.g}, ${k.a}. ${k.f}.`, `${k.g} (${k.a}). ${k.e}, ${k.f}. *${k.t}*.`], los, { hint: "Hva skal stå først: fornavn, etternavn eller tittel?" });
    const l = []; while (l.length < 4) { const y = KLISTE(r); if (!l.some(z => z.e === y.e)) l.push(y); } l.sort((a, b) => a.e.localeCompare(b.e, "nb")); return { type: "rekke", sp: "Sett bøkene i riktig rekkefølge i kildelista.", svar: l.map(y => y.s.replace(/\*/g, "")), hint: "Kildelista er alfabetisk etter etternavn.", losning: `Alfabetisk etter etternavn: **${l.map(y => y.e).join(", ")}**.` };
  }
});

/* ---------- Formelt og uformelt ----------  uformelt | formelt */
const STILP = R(`
kjempebra|svært godt\nsjekke ut|undersøke\nfå tak i|skaffe\nmasse folk|mange mennesker\nskikkelig dumt|lite gjennomtenkt\nunger|barn\nkjapt|raskt\ngreier|gjenstander\ndigg|behagelig\nfikse|ordne\nHei hei!|Til den det gjelder\nKlem fra meg|Med vennlig hilsen\nrote det til|gjøre en feil\nhele greia|hele saken\nfunker|fungerer\njobbe med|arbeide med
kjempekaldt|svært kaldt\nkompis|venn\nfolk flest syns|de fleste mener\ngjengen|gruppa\nnoe tull|ikke riktig\nlitt sånn halvveis|ufullstendig`);
const STILS = R(`
Hei! Kan dere fikse lampa på do? Den er helt på trynet.|0|Ord som *do* og *helt på trynet* hører til muntlig språk.\nVi ber om at lampen på toalettet blir reparert.|1|Høflig, tydelig og uten slang.\nYo, blir du med på kino?|0|*Yo* er slang mellom venner.\nVi ønsker å invitere deg til åpen dag den 4. mai.|1|En hel, høflig setning med tydelig informasjon.\nSorry, glemte helt å svare, jeg!|0|*Sorry* og setningsbygningen er muntlig.\nJeg beklager at svaret kommer sent.|1|*Beklager* og hel setning passer i formell tekst.
Sees!|0|En kort hilsen mellom venner.\nMed vennlig hilsen Emma Olsen|1|Vanlig avslutning i brev og e-post til folk du ikke kjenner.\nDet møtet var jo skikkelig kjedelig, ass.|0|*ass* og *jo* er muntlig språk.\nMøtet varte lenger enn planlagt.|1|Nøytralt og saklig.\nKan du spørre sjefen om greia på fredag?|0|*greia* er upresist og muntlig.\nJeg søker på stillingen som avisbud.|1|Slik begynner en formell søknad.`).map(x => [x[0], +x[1], x[2]]);
ferdighet({
  id: "s7-formelt-uformelt", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Formelt og uformelt språk", ikon: "🎩", om: "Skriv slik at det passer til mottakeren.",
  forklar: () => [
    { t: "Du snakker ikke likt til bestevennen din og til rektor. Slik er det i skrift også. **Uformelt** språk passer til venner. **Formelt** språk passer til folk du ikke kjenner, og til søknader, klager og fagtekster.", f: boble("🧢", "Hei! Blir du med ut?") + boble("🎩", "Vi har gleden av å invitere deg.", 1) },
    { t: "**Tre spørsmål** før du skriver: *Hvem* skal lese det? *Hvorfor* skriver jeg? *Hvor* skal teksten stå?", f: F.brikker(["Hvem?", "Hvorfor?", "Hvor?"], { s: 24 }) },
    { t: "Formelt språk har **hele setninger**, nøyaktige ord og ingen slang, smilefjes eller utropstegn på rekke.", f: F.tabell([["Uformelt", "Formelt"], ...STILP.slice(0, 1), STILP[8], STILP[14]]) },
    { t: "En formell e-post har **emne**, hilsen, hva saken gjelder, og en høflig avslutning.", f: bokser([["Emne: Gjenglemt jakke", "", "graa"], ["Hei!", "Jeg glemte en blå jakke i garderoben tirsdag 3. mars. Er den funnet?", "bla"], ["Med vennlig hilsen", "Emma Olsen", "gronn"]]) },
    { t: "**Vanlig feil:** å tro at formelt betyr vanskelig. God formell stil er *enkel, høflig og presis*.", f: setn([X("Det anmodes herved om svar.", "Vi ønsker svar innen fredag.")]) }
  ],
  oppgave(n, r) {
    const x = r.av(STILP), t = r.tall();
    if (n < 3 && t < .3 || n >= 3 && t < .2) { const l = r.trekk(STILP, n < 3 ? 4 : 5); return { type: "par", sp: "Finn det **formelle** uttrykket som passer til det uformelle.", par: l, hint: "Hva betyr uttrykket egentlig?", losning: { t: "Slik hører de sammen:", f: F.tabell([["Uformelt", "Formelt"], ...l]) } }; }
    if (t < .45) return V(`Du skriver til rektor. Hva passer best i stedet for **«${x[0]}»**?`, x[1], [...andre(r, STILP.map(y => y[1]), x[1], 1), ...andre(r, STILP.map(y => y[0]), x[0], 2)], `«${x[0]}» er muntlig. **${stor(x[1])}** betyr det samme, men passer i en formell tekst.`, { hint: "Ordet skal bety det samme, men høres mer høflig og nøyaktig ut." });
    if (n >= 4 && t < .65) { const s = r.trekk(STILP, 1)[0], b = r.av([["Emnefelt", "Søknad om sommerjobb", ["heihei!!", "les dette da", "(uten emne)"]], ["Hilsen først", "Hei!", ["Halla sjef!", "Yo!", "Hva skjer?"]], ["Avslutning", "Med vennlig hilsen Samir Holm", ["Snakkes!", "Klem Samir", "Peace out"]], ["Første setning", "Jeg søker på sommerjobben i butikken deres.", ["Jeg trenger liksom penger.", "Dere må gi meg jobb, ass.", "Jobb hos dere = drømmen!!"]], ["Begrunnelse", "Jeg er pålitelig og kommer alltid presis.", ["Jeg er best, bare spør mora mi.", "Jeg gidder sånn passe.", "Alle andre er elendige."]], ["Spørsmål", "Kan dere si noe om når jeg kan få svar?", ["Når svarer dere, a?", "Svar fort, plis!!!", "Hører jeg noe, eller?"]]]); return V(`Du skriver en e-post for å **søke sommerjobb**. Hva passer best?\n${b[0]}:`, b[1], b[2], `**${b[1]}** er høflig, tydelig og passer til en du ikke kjenner.`, { hint: "Tenk på hvem som skal lese det." }); }
    return klass(r, n, STILS, ["Uformelt", "Formelt"], { sp: y => `Er dette formelt eller uformelt språk?\n*${y}*`, hint: "Kunne du skrevet dette til en du ikke kjenner?" });
  }
});

/* ---------- Nynorsk 2 ----------  substantiv: ubestemt og bestemt entall, ubestemt og bestemt flertall, kjønn */
const NNOM = R(`
gut|guten|gutar|gutane|m\nbil|bilen|bilar|bilane|m\nhest|hesten|hestar|hestane|m\nstol|stolen|stolar|stolane|m\nhund|hunden|hundar|hundane|m\nbåt|båten|båtar|båtane|m\nfugl|fuglen|fuglar|fuglane|m\ndag|dagen|dagar|dagane|m\nskog|skogen|skogar|skogane|m\nby|byen|byar|byane|m\nblome|blomen|blomar|blomane|m\nstein|steinen|steinar|steinane|m
jente|jenta|jenter|jentene|f\nveke|veka|veker|vekene|f\nkake|kaka|kaker|kakene|f\nhytte|hytta|hytter|hyttene|f\ndør|døra|dører|dørene|f\nbygd|bygda|bygder|bygdene|f\npære|pæra|pærer|pærene|f\nkanne|kanna|kanner|kannene|f\njakke|jakka|jakker|jakkene|f\nbukse|buksa|bukser|buksene|f\nbru|brua|bruer|bruene|f\ngeit|geita|geiter|geitene|f
hus|huset|hus|husa|n\neple|eplet|eple|epla|n\nfjell|fjellet|fjell|fjella|n\nbilete|biletet|bilete|bileta|n\nvindauge|vindauget|vindauge|vindauga|n\nbrev|brevet|brev|breva|n\nauge|auget|auge|auga|n\nord|ordet|ord|orda|n\nproblem|problemet|problem|problema|n\nglas|glaset|glas|glasa|n\nland|landet|land|landa|n\ntre|treet|tre|trea|n`);
const KJN = { m: "hankjønn", f: "hunkjønn", n: "intetkjønn" }, ART = { m: "ein", f: "ei", n: "eit" }, FORMN = ["ubestemt entall", "bestemt entall", "ubestemt flertall", "bestemt flertall"];
const nomTab = x => F.tabell([[KJN[x[4]], "entall", "flertall"], ["ubestemt", `${ART[x[4]]} ${x[0]}`, `mange ${x[2]}`], ["bestemt", x[1], `alle ${x[3]}`]]);
const nomFeil = (x, i) => { const s = x[0].replace(/e$/, ""), f = i === 2 ? [s + "er", s + "ar", s + "or", x[3]] : i === 3 ? [s + "ene", s + "ane", s + "a", s + "ena"] : [s + "a", s + "en", s + "et"]; return ulikt(f, x[i]); };
// verb i presens på nynorsk: infinitiv | presens (alle lovlige) | a: -ar, e: -er, s: sterkt, uten endelse
const NVP = R(`
kaste|kastar|a\nhoppe|hoppar|a\nvente|ventar|a\nsnakke|snakkar|a\nklatre|klatrar|a\ndanse|dansar|a\nvakne|vaknar|a\nsykle|syklar|a\nlage|lagar|a\nhente|hentar|a\nhøyre|høyrer|e\nkjøpe|kjøper|e\nkøyre|køyrer|e\nmeine|meiner|e\nlære|lærer|e\nvise|viser|e\ntenkje|tenkjer|e\nsmile|smiler|e
kome|kjem|s\nlese|les|s\nskrive|skriv|s\nfinne|finn|s\ndrikke|drikk|s\nsyngje|syng|s\nsove|søv|s\nliggje|ligg|s\nsitje|sit|s\nete|et|s`);
const VREGEL = { a: "Dette er et **a-verb** (kasta-klassen). Presens ender på **-ar**.", e: "Dette er et **e-verb** (*-te/-de* i preteritum). Presens ender på **-er**.", s: "Dette er et **sterkt verb**. Presens har **ingen endelse** på nynorsk." };
ferdighet({
  id: "s7-nynorsk-2", fag: "skriving", trinn: 7, kap: "Nynorsk", navn: "Nynorsk 2: bøying", ikon: "-ar", om: "Tre kjønn, og verb i presens.",
  forklar: () => [
    { t: "Nynorsk har **tre kjønn**: *ein* (hankjønn), *ei* (hunkjønn) og *eit* (intetkjønn). Kjønnet bestemmer hvordan ordet bøyes.", f: F.tabell([["hankjønn", "hunkjønn", "intetkjønn"], ["{bla:ein} gut", "{rod:ei} jente", "{gronn:eit} hus"]]) },
    { t: "{bla:Hankjønn} har som regel **-ar, -ane**: *gutar, gutane*.\n{rod:Hunkjønn} har som regel **-er, -ene**: *jenter, jentene*.", f: F.tabell([["ein / ei", "", "mange", "alle"], ["gut", "gut{bla:en}", "gut{bla:ar}", "gut{bla:ane}"], ["jente", "jent{rod:a}", "jent{rod:er}", "jent{rod:ene}"]]) },
    { t: "{gronn:Intetkjønn} har **ingen endelse** i ubestemt flertall, og **-a** i bestemt flertall: *mange hus, alle husa*.", f: F.tabell([["eit", "", "mange", "alle"], ["hus", "hus{gronn:et}", "hus", "hus{gronn:a}"], ["eple", "epl{gronn:et}", "eple", "epl{gronn:a}"]]) },
    { t: "**Verb i presens:** a-verb får *-ar* (*kastar*), e-verb får *-er* (*kjøper*), og sterke verb får **ingen endelse** (*eg skriv, ho kjem*).", f: linjer([[["å kaste", "bla"], "→", ["eg kast{bla:ar}", "bla"]], [["å kjøpe", "gronn"], "→", ["eg kjøp{gronn:er}", "gronn"]], [["å skrive", "rod"], "→", ["eg skriv", "rod"]]]) },
    { t: "**Vanlig feil:** å skrive *skriver, kommer* og *finner* slik som på bokmål. På nynorsk heter det *skriv, kjem* og *finn*.", f: linjer([[X("Ho skriver", "Ho skriv"), "brev."], [X("Dei kommer", "Dei kjem"), "snart."]]) }
  ],
  oppgave(n, r) {
    const nom = r.sjanse(n === 1 ? 1 : .6), x = r.av(NNOM), v = r.av(NVP);
    if (n === 1 && r.sjanse(.4)) { const l = ["m", "f", "n"].flatMap(k => r.trekk(NNOM.filter(y => y[4] === k), 2)); return { type: "sorter", sp: "Hvilket kjønn har ordene på nynorsk?", kurver: ["ein", "ei", "eit"], ting: l.map(y => [y[0], "mfn".indexOf(y[4])]), hint: "Prøv bestemt form: *guten, jenta, huset*.", losning: l.map(y => ({ t: `**${ART[y[4]]} ${y[0]}** – ${y[1]}` })).slice(0, 6) }; }
    if (nom) {
      const i = r.hel(n === 1 ? 1 : 2, 3), los = { t: `*${x[0]}* er ${KJN[x[4]]}. ${{ m: "Da er endelsene *-en, -ar, -ane*.", f: "Da er endelsene *-a, -er, -ene*.", n: "Da er det ingen endelse i ubestemt flertall, og *-a* i bestemt flertall." }[x[4]]}`, f: nomTab(x) };
      if (n === 2 && r.sjanse(.4)) return { type: "par", sp: `Finn riktig form av **${ART[x[4]]} ${x[0]}**.`, par: x[4] === "n" ? [["bestemt entall", x[1]], ["ubestemt flertall", x[2]], ["bestemt flertall", x[3]]] : [["ubestemt entall", x[0]], ["bestemt entall", x[1]], ["ubestemt flertall", x[2]], ["bestemt flertall", x[3]]], hint: "Hvilket kjønn har ordet?", losning: los };
      const q = [``, `${ART[x[4]]} ${x[0]} → ___ (bestemt entall)`, `mange ___`, `alle ___`][i];
      if (n < 4) return V(`**${ART[x[4]]} ${x[0]}**. Hva er ${FORMN[i]} på nynorsk?\n${q}`, x[i], nomFeil(x, i).slice(0, 3), los, { hint: `Ordet er ${KJN[x[4]]}.` });
      return { type: "tekst", sp: `Skriv **${ART[x[4]]} ${x[0]}** i ${FORMN[i]} på nynorsk.\n${q}`, svar: x[i], haand: false, hint: `Ordet er ${KJN[x[4]]}. Hvilken endelse skal det ha?`, losning: los };
    }
    const los = { t: VREGEL[v[2]], f: pilord("å " + v[0], `eg {gronn:${v[1]}}`) }, s = v[0].replace(/e$/, "");
    if (n >= 3 && r.sjanse(.35)) { const l = ["a", "e", "s"].flatMap(k => r.trekk(NVP.filter(y => y[2] === k), 2)); return { type: "sorter", sp: "Hva slags endelse får verbet i presens på nynorsk?", kurver: ["-ar", "-er", "ingen endelse"], ting: l.map(y => ["å " + y[0], "aes".indexOf(y[2])]), hint: "Sterke verb skifter vokal i preteritum, og de får ingen endelse.", losning: l.map(y => ({ t: `å ${y[0]} → **${y[1]}**. ${VREGEL[y[2]]}` })) }; }
    if (n < 4) return V(`Å **${v[0]}**: Hva er presens på nynorsk?\nEg ___ no.`, v[1], ulikt([s + "er", s + "ar", s, v[0]], v[1]).slice(0, 3), los, { hint: "Er verbet svakt eller sterkt?" });
    return { type: "tekst", sp: `Skriv verbet i presens på nynorsk.\n*å ${v[0]}* → eg ___`, svar: v[1], haand: false, hint: "A-verb: *-ar*. E-verb: *-er*. Sterke verb: ingen endelse.", losning: los };
  },
  rask: r => { if (r.sjanse(.6)) { const x = r.av(NNOM), i = r.hel(2, 3); return { q: `${i === 2 ? "mange" : "alle"} (${ART[x[4]]} ${x[0]})`, svar: x[i], feil: nomFeil(x, i).slice(0, 3) }; } const v = r.av(NVP), s = v[0].replace(/e$/, ""); return { q: `eg … (å ${v[0]})`, svar: v[1], feil: ulikt([s + "er", s + "ar", s, v[0]], v[1]).slice(0, 3) }; }
});

const SJ7 = ["Påstanden min er tydelig fra starten", "Jeg har minst to begrunnelser", "Jeg tar med et motargument og svarer på det", "Bindeord viser sammenhengen: *derfor, dessuten, likevel*", "Tonen er saklig, og avslutningen gjentar hva jeg mener"];
const FRI7 = R(`
Bør skolen ha **mobilfrie friminutt**? Skriv en argumenterende tekst.|Jeg mener at friminuttene bør være uten mobil.\\n\\nFor det første blir det mer kontakt mellom elevene. Når alle ser på hver sin skjerm, er det lett å bli stående alene. For det andre trenger øynene og hodet en pause mellom timene.\\n\\nNoen vil si at det er elevenes egen tid, og at de selv bør få bestemme. Det forstår jeg. Likevel er skolen et fellesskap, og da må vi av og til ha regler som er bra for alle.\\n\\nMobilen løper ikke fra oss. Det gjør friminuttet.
Bør alle barn lære å **lage mat** på skolen hver uke?|Alle barn bør lage mat på skolen hver uke.\\n\\nMat er noe vi trenger hele livet, akkurat som å lese og regne. De som kan lage mat, sparer penger og spiser ofte sunnere. Dessuten får vi bruk for matte når vi måler og regner om oppskrifter.\\n\\nEn innvending er at råvarer koster penger. Men enkle retter som suppe og brød er billige, og ingenting trenger å gå til spille.\\n\\nDerfor bør skolekjøkkenet være i bruk hver dag, ikke bare av noen få klasser.
Siden 2026 har det vært forbudt å selge energidrikk til barn under 16 år. Er **aldersgrense på energidrikk** en god regel?|Det er riktig at butikkene ikke får selge energidrikk til barn.\\n\\nEnergidrikk inneholder mye koffein. Det kan gi hjertebank og dårlig søvn, særlig for dem som er små. Når man sover dårlig, blir det også vanskeligere å følge med på skolen.\\n\\nMotstanderne sier at foreldrene må ta ansvar. Det er jeg enig i, men foreldre er ikke med i butikken i hvert friminutt.\\n\\nAldersgrensen er derfor en enkel hjelp til både barn og foreldre.
Bør dyr få være i **dyrehage**?|Dyrehager bør få finnes, men bare hvis dyra har det godt.\\n\\nMange arter er truet i naturen. Noen dyrehager avler fram unger og hjelper artene med å overleve. I tillegg lærer besøkende om dyr de ellers aldri ville brydd seg om.\\n\\nMange mener likevel at det er galt å stenge dyr inne. Det argumentet er viktig. Derfor bør det være strenge krav til plass, og dyr som trenger store områder, bør ikke holdes der.\\n\\nMed gode regler kan dyrehager være til hjelp for dyra, og ikke bare til glede for oss.
Er det best å bo **i by eller på landet**? Velg side og argumenter.|Det er best å vokse opp på landet.\\n\\nPå landet er naturen rett utenfor døra. Vi kan bade, gå på ski og bygge hytter uten å spørre noen. Dessuten kjenner alle hverandre, så det er alltid noen som hjelper til.\\n\\nByfolk vil kanskje innvende at det skjer mer i byen. Det stemmer at vi har færre kinoer. Til gjengjeld lager vi mer selv, som revy, dugnad og bygdefest.\\n\\nFor meg er plass, ro og naboer jeg kjenner, viktigere enn mange butikker.
Bør elever få **bestemme mer** på skolen?|Elever bør få bestemme mer over sin egen skoledag.\\n\\nVi er på skolen over seks timer hver dag. Da er det rimelig at vi blir hørt. Når elever får velge tema eller måte å jobbe på, blir de også mer motiverte.\\n\\nNoen er redde for at vi bare ville valgt det som er lett. Men å velge er noe man må øve på, og lærerne kan gi oss gode valg å velge mellom.\\n\\nLa oss begynne med én time i uka, og se hva som skjer.
Bør familier ha en **skjermfri dag** hver uke?|Jeg foreslår at alle familier prøver en skjermfri dag i uka.\\n\\nUten skjermer får vi tid til ting vi ellers utsetter: spille kort, gå tur eller bare prate. Mange sover også bedre når de slipper skjerm om kvelden.\\n\\nDet kan innvendes at vi trenger mobilen til beskjeder og kart. Da kan den ligge i en skuff og brukes bare til det viktigste.\\n\\nEn dag uten skjerm er altså ikke et tap. Det er en dag vi får tilbake.
Bør det være **gratis å leie idrettsutstyr** i alle kommuner?|Alle kommuner bør låne ut idrettsutstyr gratis.\\n\\nSki, skøyter og sykler er dyrt, og barn vokser fort ut av dem. Med utlån kan alle være med på skidag, uansett hvor mye penger familien har. Dessuten er det bra for miljøet at mange bruker de samme tingene.\\n\\nNoen vil si at utstyret blir ødelagt. Det skjer nok av og til, men frivillige kan reparere det meste.\\n\\nÅ låne er derfor både rettferdig og lurt.
Bør **all reklame** rettet mot barn være forbudt?|All reklame rettet mot barn bør være forbudt.\\n\\nSmå barn klarer ikke alltid å skille reklame fra annet innhold. De tror på det de ser, og det utnytter selgerne. I tillegg skaper reklamen mas og krangling hjemme.\\n\\nBedriftene hevder at de bare gir informasjon. Men informasjon trenger verken glitter, konkurranser eller kjente figurer.\\n\\nBarn skal få være barn, og ikke kunder. Derfor trenger vi en klar regel.`).map(x => ({ sp: x[0], eks: x[1].replace(/\\n/g, "\n"), min: 60, sjekk: SJ7 }));
ferdighet({
  id: "s7-skriv", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Skriv en argumenterende tekst", ikon: "✍️", om: "Si hva du mener, og vis hvorfor.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Nå skal du bruke alt du kan om argumenter. Skriv ned **to grunner** og **ett motargument** før du begynner.", f: visArg(ARG[5]) },
    { t: "**Første avsnitt:** påstanden, gjerne i første setning. **Midten:** én begrunnelse i hvert avsnitt. **Så:** motargument og tilsvar. **Til slutt:** en setning leseren husker.", f: bokser([["1. Påstand", "", "rosa"], ["2. Begrunnelser", "én i hvert avsnitt", "gronn"], ["3. Motargument og tilsvar", "", "rod"], ["4. Avslutning", "gjenta det viktigste med nye ord", "oransje"]]) },
    { t: "Bruk bindeord som veiskilt: *for det første, dessuten, noen vil innvende, likevel, derfor*.", f: F.brikker(["dessuten", "likevel", "derfor"], { s: 24 }) },
    { t: "Les til slutt teksten som om du er *uenig*. Blir du overbevist?", f: boble("🤨", "Hvorfor skal jeg tro på det?") }
  ],
  oppgave: (n, r) => fri(r, n, FRI7)
});

/* ---------- Alle ordklassene ----------  ord/klasse, der s v a p d b r k u i er de ti ordklassene */
const OK7 = { s: "Substantiv", v: "Verb", a: "Adjektiv", p: "Pronomen", d: "Determinativ", b: "Adverb", r: "Preposisjon", k: "Konjunksjon", u: "Subjunksjon", i: "Interjeksjon" };
const OK7F = { s: "bla", v: "rod", a: "gronn", p: "lilla", d: "oransje", b: "turkis", r: "rosa", k: "gul", u: "bla", i: "rod" };
const OK7H = { s: "er navnet på noe eller noen", v: "forteller hva som skjer eller er", a: "beskriver noe", p: "står alene, i stedet for et navn", d: "står til et substantiv og peker det ut", b: "sier når, hvor, hvor ofte, hvor mye eller *ikke*", r: "viser plass, tid eller retning foran et substantiv", k: "binder sammen to like deler", u: "åpner en leddsetning", i: "er et utrop" };
const OKSETN = L(`
Au!/i Denne/d steinen/s er/v skarp/a.\nHun/p trener/v alltid/b før/r frokost/s.\nMin/d gamle/a sykkel/s ruster/v.\nVi/p vant/v ikke/b kampen/s.\nHuff,/i nå/b regner/v det/p.\nTre/d piloter/s ventet/v i/r hangaren/s.\nHan/p spiller/v trommer/s og/k piano/s.\nJeg/p vet/v at/u du/p øver/v.\nDette/d spillet/s er/v veldig/b vanskelig/a.\nDe/p bygger/v en/d robot/s.
Kanskje/b kommer/v hun/p snart/b.\nFire/d maur/s bærer/v tunge/a blader/s.\nWow,/i hun/p scoret/v igjen!/b\nTreneren/s roper/v fordi/u vi/p somler/v.\nIngen/d fugler/s sang/v under/r stormen/s.\nHvem/p tok/v kartet?/s\nDin/d hund/s elsker/v meg/p.\nHver/d kveld/s lyser/v månen/s over/r fjellet/s.\nVi/p sparer/v til/r et/d nytt/a telt/s.\nRaketten/s steg/v og/k forsvant/v.
Astronauten/s sover/v aldri/b lenge/b.\nHysj!/i Reven/s sover/v der/b.\nBåten/s gynger/v når/u det/p blåser/v.\nHun/p ga/v oss/p sitt/d beste/a råd/s.\nDu/p eller/k jeg/p vinner/v.\nHurra!/i Vår/d klasse/s vant/v.\nJeg/p spør/v om/u de/p er/v klare/a.\nSuppa/s var/v ganske/b varm/a.\nHei,/i hva/p gjør/v dere?/p\nVennene/s hjelper/v hverandre/p.`).map(s => s.replace(/([/][a-z])[.]$/, "$1").split(" ").map(x => { const [o, k] = x.split("/"); return { o, k, n: o.replace(/[.,!?]/g, "") }; }));
const okHel = x => { const s = x.map(y => y.o).join(" "); return /[!?]$/.test(s) ? s : s + "."; }, okLos = (x, k) => ({ t: k ? `**${[...new Set(x.filter(y => y.k === k).map(y => y.n))].join("** og **")}** ${OK7H[k]}. Det er ${OK7[k].toLowerCase()}.` : "Slik er setningen bygd:", f: setn(x.map(y => !k || y.k === k ? [y.o, OK7F[y.k], OK7[y.k].toLowerCase()] : y.o), { s: 18, p: .25 }) });
const okUt = (s, w) => s.replace(new RegExp(`(^|[^\\wæøåÆØÅ])(${w})(?![\\wæøåÆØÅ])`, "i"), "$1**$2**");
// samme ord i to roller: ord | klasse | setning | klasse | setning
const OKDOB = R(`
den|p|Den bjeffer hele natta.|d|Den hunden bjeffer hele natta.\ndet|p|Det var iskaldt.|d|Det vannet var iskaldt.\nde|p|De roper høyt.|d|De naboene roper høyt.\nfør|r|Vi spiste før kampen.|u|Vi spiste før kampen begynte.\nsiden|r|Siden mandag har det snødd.|u|Siden det snør, tar vi skiene.\nom|r|Vi bader om sommeren.|u|Jeg lurer på om vi skal bade.\nså|v|Vi så en elg.|k|Det regnet, så vi ble inne.\nså|v|Hun så stjernene.|b|Elgen var så stor.
for|r|Gaven er for deg.|k|Vi løp, for bussen kom.\nfor|r|Hun jobber for kommunen.|b|Skoene er for små.\nda|u|Da bussen kom, løp vi.|b|Alle ropte, og da løp vi.\nløp|v|Han løp hele veien.|s|Det var et langt løp.\nfisker|v|Han fisker i elva.|s|Han er en dyktig fisker.\nlyse|a|Nettene er lyse.|v|Lampa må lyse hele natta.\nbygg|v|Bygg en bro av papir!|s|Det høye bygget er et stygt bygg.\nstille|a|Skogen var helt stille.|v|Du må stille klokka.`).map(([o, k1, s1, k2, s2]) => ({ o, l: [[k1, s1], [k2, s2]] }));
OKDOB.find(x => x.o === "bygg").l[1][1] = "Museet er et moderne bygg.";
const dobLos = x => ({ t: `Se på hva **${x.o}** gjør i hver setning.`, f: linjer(x.l.map(([k, s]) => [okUt(s, x.o).split(/\*\*/).map((t, i) => i === 1 ? [t, OK7F[k], OK7[k].toLowerCase()] : t).filter(Boolean)].flat())) });
ferdighet({
  id: "s7-ordklasser", fag: "skriving", trinn: 7, kap: "Grammatikk", navn: "Alle de ti ordklassene", ikon: "10", om: "Også determinativ, adverb og interjeksjon.",
  forklar: () => [
    { t: "Alle ord i norsk hører til én av **ti ordklasser**. Du kan de fleste fra før. Nå tar vi resten: determinativ, adverb og interjeksjon.", f: F.tabell([["Kan du fra før", "Nye"], ["substantiv, verb, adjektiv", "determinativ"], ["pronomen, preposisjon", "adverb"], ["konjunksjon, subjunksjon", "interjeksjon"]]) },
    { t: "Et {oransje:determinativ} står til et **substantiv** og peker det ut: *min, denne, tre, hver, ingen*.", f: linjer([[["min", "oransje"], ["sykkel", "bla"]], [["denne", "oransje"], ["steinen", "bla"]], [["tre", "oransje"], ["piloter", "bla"]]]) },
    { t: "Et {turkis:adverb} sier *når, hvor, hvor ofte* eller *hvor mye*. **Ikke** er også et adverb.", f: setn(["Astronauten sover", ["aldri", "turkis", "hvor ofte"], ["veldig", "turkis", "hvor mye"], "tungt", ["der", "turkis", "hvor"], "."]) },
    { t: "En {rod:interjeksjon} er et utrop. Den er som en liten setning helt alene: *au, wow, hysj, hurra*.", f: boble("🤫", "Hysj!") },
    { t: "**Vanlig feil:** å blande pronomen og determinativ. Står ordet **alene**, er det pronomen. Står det **til et substantiv**, er det determinativ.", f: linjer([[["Den", "lilla", "pronomen"], "bjeffer."], [["Den", "oransje", "determinativ"], ["hunden", "bla"], "bjeffer."]], { p: 1 }) }
  ],
  oppgave(n, r) {
    const kl = n === 1 ? ["p", "d", "i", "b"] : Object.keys(OK7), t = r.tall(), hint = "Hva gjør ordet i setningen? Se på ordet som står etter.";
    const finn = k => r.av(OKSETN.filter(x => x.some(y => y.k === k))), navn = (k, m) => r.trekk((n === 1 ? ["s", "v", "a", "p", "d", "b", "i"] : Object.keys(OK7)).filter(y => y !== k), m).map(y => OK7[y]);
    if (n === 1 && t < .55 || n === 2 && t < .4 || n === 3 && t < .2) { const k = r.av(kl), x = finn(k), y = r.av(x.filter(z => z.k === k)); return V(`Hvilken ordklasse er **${y.n.toLowerCase()}** her?\n*${okHel(x)}*`, OK7[k], navn(k, n === 1 ? 2 : 3), okLos(x, k), { hint }); }
    if (n === 1 && t < .8) { const k = r.trekk(["s", "v", "a", "p", "d", "b", "i"], 3); return { type: "par", sp: "Hva er jobben til hver ordklasse?", par: k.map(y => [OK7[y], stor(OK7H[y]).replace(/\*/g, "")]), hint: "Tenk på et ord fra hver klasse.", losning: k.map(y => ({ t: `**${OK7[y]}** ${OK7H[y]}: *${r.trekk(ulikt(OKSETN.flat().filter(z => z.k === y).map(z => z.n.toLowerCase())), 3).join(", ")}*` })) }; }
    if (n <= 3 && t < (n === 1 ? 1 : n === 2 ? .7 : .45)) { const k = n === 1 ? r.trekk(["p", "d", "i", "b"], 2) : n === 2 ? r.av([["p", "d"], ["d", "a"], ["b", "r"], ["k", "u"], ["i", "b"], ["p", "b"]]) : r.trekk(["p", "d", "b", "r", "a", "i"], 3), l = k.flatMap((y, i) => r.trekk(ulikt(OKSETN.flat().filter(z => z.k === y).map(z => z.n.toLowerCase()), "det", "de", "før", "om", "hverandre"), k.length > 2 ? 2 : 3).map(w => [w, i])); return { type: "sorter", sp: "Hvilken ordklasse hører ordene til?", kurver: k.map(y => OK7[y]), ting: l, hint: "Lag en kort setning med ordet.", losning: k.map((y, i) => ({ t: `**${OK7[y]}** ${OK7H[y]}: *${l.filter(z => z[1] === i).map(z => z[0]).join(", ")}*` })) }; }
    if (n <= 3 || n === 4 && t < .3) { const k = r.av(kl.filter(y => n > 2 || y !== "v")), x = finn(k), a = x.filter(y => y.k === k).length, navnE = { s: "substantivet", v: "verbet", a: "adjektivet", p: "pronomenet", d: "determinativet", b: "adverbet", r: "preposisjonen", k: "konjunksjonen", u: "subjunksjonen", i: "interjeksjonen" }[k]; return { type: "merk", sp: a > 1 ? `Trykk på de ${["", "", "to", "tre"][a]} ordene som er **${OK7[k].toLowerCase()}**.` : `Trykk på **${navnE}**.`, biter: x.map(y => y.o), svar: x.flatMap((y, i) => y.k === k ? [i] : []), hint: `Et ord av denne typen ${OK7H[k].replace(/\*/g, "")}.`, losning: okLos(x, k) }; }
    if (n === 4 && t < .65 || n === 5 && t < .3) { const x = r.av(OKDOB), i = r.hel(0, 1), [k, s] = x.l[i]; return r.sjanse(.5) ? V(`Hvilken ordklasse er **${x.o}** her?\n*${s}*`, OK7[k], [OK7[x.l[1 - i][0]], ...r.trekk(ulikt(Object.keys(OK7), k, x.l[1 - i][0]), 1).map(y => OK7[y])], dobLos(x), { hint: "Det samme ordet kan ha to ulike jobber." }) : V(`I hvilken setning er **${x.o}** ${OK7[k].toLowerCase()}?`, s, [x.l[1 - i][1]], dobLos(x), { hint: `Et ord av den typen ${OK7H[k].replace(/\*/g, "")}.` }); }
    if (n === 4) { const l = r.trekk(OKDOB.filter((y, i, a) => a.findIndex(z => z.o === y.o) === i), 2), p = l.flatMap(x => x.l); if (new Set(p.map(y => y[0])).size === 4) return { type: "par", sp: `Finn ordklassen til **${l[0].o}** og **${l[1].o}** i hver setning.`, par: l.flatMap(x => x.l.map(([k, s]) => [okUt(s, x.o), OK7[k]])), hint: "Står ordet alene, eller hører det til et annet ord?", losning: l.map(dobLos) }; const k = r.av(["b", "d", "p"]), a = r.trekk(OKSETN.filter(x => x.filter(y => y.k === k).length === 1), 2), g = a.flatMap(x => x.filter(y => y.k === k).map(y => y.n.toLowerCase())); if (g[0] !== g[1]) return { type: "flervalg", sp: `Hvilke av disse ordene er **${OK7[k].toLowerCase()}**?\n*${a.map(okHel).join(" ")}*`, riktige: g, feil: r.trekk(ulikt(a.flat().filter(y => y.k !== k).map(y => y.n.toLowerCase()), ...g), 4), hint, losning: a.map(x => okLos(x, k)) }; return this.oppgave(5, r); }
    if (t < .65) { const k = r.av(["p", "d", "b", "a", "r"]), l = r.trekk(OKSETN.filter(x => x.some(y => y.k === k)), 2), b = l.flatMap(x => x.map((y, i) => ({ ...y, o: i === x.length - 1 && !/[!?]$/.test(y.o) ? y.o + "." : y.o }))), a = b.filter(y => y.k === k).length; return { type: "merk", sp: `Trykk på **alle** ordene som er **${OK7[k].toLowerCase()}** (${a} stykker).`, biter: b.map(y => y.o), svar: b.flatMap((y, i) => y.k === k ? [i] : []), hint: `Et ord av denne typen ${OK7H[k].replace(/\*/g, "")}.`, losning: l.map(x => okLos(x, k)) }; }
    const x = r.av(OKSETN), m = y => y.map(z => OK7[z.k].toLowerCase()).join(" + "); return V(`Hvilken setning har dette mønsteret?\n${m(x)}`, okHel(x), r.trekk(OKSETN.filter(y => m(y) !== m(x)).sort((a, b) => Math.abs(a.length - x.length) - Math.abs(b.length - x.length)).slice(0, 8), 2).map(okHel), okLos(x), { hint: "Begynn med det første ordet, og stryk setningene som ikke passer." });
  },
  rask: r => { const y = r.av(OKSETN.flat().filter(z => !["før", "om", "det", "de", "at", "til", "når", "hva"].includes(z.n.toLowerCase()))); return { q: y.n.toLowerCase(), svar: OK7[y.k], feil: r.trekk(Object.values(OK7).filter(z => z !== OK7[y.k]), 3) }; }
});

/* ---------- Indirekte objekt og predikativ ----------  del=ledd: S subjekt, V verbal, I indirekte objekt, D direkte objekt, P predikativ, A adverbial */
const LD = { S: "Subjekt", V: "Verbal", I: "Indirekte objekt", D: "Direkte objekt", P: "Predikativ", A: "Adverbial" }, LDF = { S: "bla", V: "rod", I: "lilla", D: "gronn", P: "oransje", A: "turkis" };
const LDH = { S: "Det er den som gjør eller er noe.", V: "Det er verbet i setningen.", I: "Det er den som **får** noe.", D: "Det er det som blir gjort noe med: **hva?**", P: "Det beskriver subjektet etter *være, bli* eller *hete*.", A: "Det forteller **når, hvor** eller **hvordan**." };
const LEDDS7 = L(`
Mormor=S ga=V meg=I en gammel klokke=D\nTreneren=S ga=V laget=I en ny sjanse=D\nForskeren=S viste=V oss=I et fossil=D\nBanken=S lånte=V familien=I penger=D\nRoboten=S rakte=V henne=I en skrutrekker=D\nPostbudet=S ga=V naboen=I pakken=D\nGuiden=S fortalte=V turistene=I en historie=D\nDommeren=S ga=V spilleren=I gult kort=D\nButikken=S solgte=V dem=I to billetter=D\nBandet=S sendte=V fansen=I en hilsen=D\nKapteinen=S viste=V mannskapet=I kartet=D\nJeg=S ga=V broren min=I en bok=D
Suppa=S er=V kald=P\nElva=S ble=V farlig=P\nHun=S er=V pilot=P\nVinneren=S heter=V Omar=P\nRaketten=S var=V enorm=P\nBroren min=S blir=V snekker=P\nSpillet=S ble=V en suksess=P\nHunden=S heter=V Balder=P\nKlatreren=S ble=V sliten=P\nLøsningen=S var=V enkel=P\nLinn=S er=V keeper=P\nMusikken=S var=V vakker=P
I går=A ble=V elva=S farlig=P\nOm vinteren=A er=V vannet=S iskaldt=P\nEtter kampen=A ga=V dommeren=S oss=I medaljer=D\nHver jul=A sender=V tante=S meg=I et kart=D\nTil slutt=A ble=V hun=S kaptein=P\nNå=A er=V porten=S åpen=P\nI fjor=A lånte=V onkel=S oss=I hytta=D\nPå scenen=A var=V han=S modig=P
Vi=S fant=V et vrak=D i sjøen=A\nDe=S bygger=V en rampe=D i hagen=A\nHun=S kjøpte=V en sag=D\nJonas=S reparerte=V motoren=D i går=A\nMaurene=S bærer=V store blader=D`).map(s => s.split(/(?<==[SVIDPA]) /).map(x => { const [o, k] = x.split("="); return { o, k }; }));
const ldHel = x => x.map(y => y.o).join(" ") + ".", ldLos = (x, k) => ({ t: k ? `**${x.find(y => y.k === k).o}** er **${LD[k].toLowerCase()}**. ${LDH[k]}` : "Slik er setningen bygd:", f: setn([...x.map(y => !k || y.k === k || y.k === "V" ? [y.o, LDF[y.k], LD[y.k].toLowerCase()] : y.o), "."], { s: 18, p: .3 }) });
const ldTil = x => `${x[0].o} ${x[1].o} ${x[3].o} til ${x[2].o}.`;
ferdighet({
  id: "s7-ledd-2", fag: "skriving", trinn: 7, kap: "Grammatikk", navn: "Indirekte objekt og predikativ", ikon: "S V I D", om: "To nye setningsledd: den som får noe, og det som beskriver.",
  forklar: () => [
    { t: "Du kan finne subjekt, verbal, objekt og adverbial. Nå kommer to til. Begynn alltid med **verbalet**.", f: ldLos(LEDDS7.find(x => x[0].o === "Jonas")).f },
    { t: "Et {lilla:indirekte objekt} er den som **får** noe, eller som noe gjøres *for*. Det står rett foran det direkte objektet.", f: ldLos(LEDDS7[0]).f },
    { t: "**Prøv med *til*:** Kan du flytte leddet bakerst og sette *til* foran? *Mormor ga en gammel klokke **til meg**.* Da var *meg* indirekte objekt.", f: linjer([["Mormor ga", ["meg", "lilla"], "en gammel klokke."], ["Mormor ga en gammel klokke", ["til meg", "lilla"], "."]], { p: 1 }) },
    { t: "Et {oransje:predikativ} **beskriver subjektet**. Det kommer etter verb som *være, bli* og *hete*. *Hun* og *pilot* er samme person.", f: setn([["Hun", "bla", "subjekt"], ["er", "rod", "="], ["pilot", "oransje", "predikativ"], "."]) },
    { t: "**Vanlig feil:** å kalle *pilot* et objekt i *Hun er pilot*. Men hun gjør ikke noe *med* en pilot. I *Hun kjenner en pilot* er det to personer, og da er det objekt.", f: linjer([["Hun er", ["pilot", "oransje", "predikativ"], "."], ["Hun kjenner", ["en pilot", "gronn", "objekt"], "."]], { p: 1 }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), har = k => LEDDS7.filter(x => x.some(y => y.k === k)), ie = LEDDS7.slice(0, 12), hint = "Finn verbalet først. Spør så: *Hvem?* og *hva?*";
    const g = n === 1 ? LEDDS7.slice(0, 24) : n < 4 ? LEDDS7.filter(x => x[0].k === "S") : LEDDS7, x = r.av(g);
    if (n === 1 && t < .35) { const y = r.av(ie); return V(`Hvem **får** noe i denne setningen?\n*${ldHel(y)}*`, stor(y[2].o), [y[0].o, stor(y[3].o)], ldLos(y, "I"), { hint: "Hvem ender opp med tingen?" }); }
    if (n === 1 && t < .7) { const y = r.av(LEDDS7.slice(12, 24)); return V(`Hvilket ord **beskriver** subjektet?\n*${ldHel(y)}*`, stor(y[2].o), [y[0].o, stor(y[1].o)], ldLos(y, "P"), { hint: "Hva får vi vite om subjektet?" }); }
    if (n <= 3 && t < (n === 1 ? 1 : n === 2 ? .45 : .3)) { const l = [...r.trekk(ie, 2).map(y => [y, 0]), ...r.trekk(LEDDS7.slice(12, 24), 2).map(y => [y, 1]), ...(n > 1 ? r.trekk(LEDDS7.slice(32), 2).map(y => [y, 2]) : [])]; return { type: "sorter", sp: "Hva har setningene?", kurver: ["Indirekte objekt", "Predikativ", "Ingen av delene"].slice(0, n > 1 ? 3 : 2), ting: l.map(([y, i]) => [ldHel(y), i]), hint: "Er det noen som får noe? Eller blir subjektet beskrevet?", losning: l.slice(0, 5).map(([y]) => ldLos(y, ["I", "P", "D"].find(k => y.some(z => z.k === k)))) }; }
    if (n <= 3 && t < .7 || n === 4 && t < .25) { const y = r.av(n === 2 ? x : x.filter(z => z.k !== "V")); const yy = Array.isArray(y) ? r.av(x) : y; return V(`Hvilket ledd er **${yy.o}**?\n*${ldHel(x)}*`, LD[yy.k], r.trekk(Object.keys(LD).filter(k => k !== yy.k && (n > 2 || k !== "A")), 3).map(k => LD[k]), ldLos(x, yy.k), { hint }); }
    if (n <= 3 || n === 4 && t < .5) { const k = r.av(n === 2 ? ["I", "P", "D", "S"] : ["I", "P", "D"]), y = r.av(har(k).filter(z => n > 3 || z[0].k === "S")); return { type: "merk", sp: `Trykk på **${{ I: "det indirekte objektet", P: "predikativet", D: "det direkte objektet", S: "subjektet" }[k]}**.`, biter: y.map((z, i) => i === y.length - 1 ? z.o + "." : z.o), svar: [y.findIndex(z => z.k === k)], hint: LDH[k].replace(/\*/g, ""), losning: ldLos(y, k) }; }
    if (n === 4 && t < .75 || n === 5 && t < .3) { const y = r.av(ie); return { type: "tekst", sp: `Skriv om, så setningen får et **indirekte objekt** (uten *til*).\n*${ldTil(y)}*`, svar: ldHel(y), noye: true, haand: false, hint: "Den som får noe, skal stå rett etter verbet.", losning: { t: `Den som får noe, er **${y[2].o}**.`, f: linjer([[ldTil(y)], [y[0].o, y[1].o, [y[2].o, "lilla", "indirekte objekt"], y[3].o, "."]]) } }; }
    if (n === 4) { return { type: "par", sp: `Finn leddene i setningen.\n*${ldHel(x)}*`, par: x.map(y => [y.o, LD[y.k]]), hint, losning: ldLos(x) }; }
    if (t < .65) { const m = y => y.map(z => LD[z.k].toLowerCase()).join(" + "), l = LEDDS7.filter(y => m(y) !== m(x)), u = []; r.bland(l).forEach(y => { if (u.length < 3 && !u.some(z => m(z) === m(y))) u.push(y); }); return V(`Hvilken setning har dette mønsteret?\n**${stor(m(x))}**`, ldHel(x), u.map(ldHel), ldLos(x), { hint: "Hva kommer først: subjektet eller et adverbial?" }); }
    const y = r.av([...ie, ...LEDDS7.filter(z => z[0].k === "A" && z.some(q => q.k === "I"))]), z = r.av(LEDDS7.filter(q => q.some(w => w.k === "P"))), b = [...y.map((q, i) => ({ ...q, o: i === y.length - 1 ? q.o + "." : q.o })), ...z.map((q, i) => ({ ...q, o: i === z.length - 1 ? q.o + "." : q.o }))]; return { type: "merk", sp: "Trykk på det **indirekte objektet** i den ene setningen og **predikativet** i den andre.", biter: b.map(q => q.o), svar: b.flatMap((q, i) => "IP".includes(q.k) ? [i] : []), hint: "Hvem får noe? Og hvem eller hva blir beskrevet?", losning: [ldLos(y, "I"), ldLos(z, "P")] };
  }
});

/* ---------- Fremmedord ----------  setning med [riktig|feil] | hvorfor */
const FREM7 = R(`
Toget sto på [stasjonen|stationen] i en time.|Engelsk *-tion* blir **-sjon** på norsk.\nBandet ga oss mer [informasjon|information].|Engelsk *-tion* blir **-sjon** på norsk.\nVi havnet i en vanskelig [situasjon|situation].|Engelsk *-tion* blir **-sjon** på norsk.\nBoka var veldig [interessant|interesant].|*Interessant* har én **r** og to **s**-er.\nHusk å skrive [adressen|addressen] på pakken.|*Adresse* har én **d** på norsk. På engelsk er det to.\nPappa spiste på [restaurant|resturant].|Ordet er fransk og har **au**: rest**au**rant.
[Sjåføren|Skjåføren] stoppet bussen.|*Sjåfør* skrives med **sj**. Ordet kommer fra det franske *chauffeur*.\nBilen står i [garasjen|garagen].|Den franske *g*-lyden skrives **sj** på norsk: gara**sj**e.\nHun vant [konkurransen|konkuransen].|*Konkurranse* har to **r**-er.\n[Temperaturen|Tempraturen] falt til minus tjue.|Det er lett å hoppe over en **e**: temp**e**ratur.\nMotoren går på [bensin|bennsin].|*Bensin* har én **n** før s-en.\nLegen skrev ut [medisin|medicin].|På norsk skriver vi **s**: medi**s**in.
Ingeniøren bygde en ny [maskin|maskinn].|*Maskin* har bare én **n** til slutt.\nJeg har god [appetitt|apetitt].|*Appetitt* har to **p**-er og to **t**-er.\nLinjene er [parallelle|paralelle].|*Parallell* har to **l**-er på begge plassene.\nHun ble intervjuet av en [journalist|jornalist].|*Journalist* har **ou** fra fransk: j**ou**rnalist.\nKorpset spiller i [paraden|parraden].|*Parade* har én **r**.\n[Komiteen|Kommiteen] valgte et nytt navn.|*Komité* har én **m** og én **t**.
Vi leste om norsk [litteratur|literatur].|*Litteratur* har to **t**-er etter i-en.\nHan er en flink [mekaniker|mekanikker].|*Mekaniker* har én **k** før e-en.\nDet var en fin [atmosfære|atmosfere].|*Atmosfære* skrives med **æ**.\nVi feiret [jubileet|jubileumet].|*Jubileum* mister **-um** når det blir bestemt form: jubile**et**.\nHun studerer [psykologi|sykologi].|*Psykologi* har en stum **p** først. Den kommer fra gresk.\nTelefonen har dårlig [batteri|baterri].|*Batteri* har to **t**-er og én **r**.`);
const FREMSJ = R(`produsere|produksjon\ninformere|informasjon\nreagere|reaksjon\nkonstruere|konstruksjon\ndemonstrere|demonstrasjon\nkommunisere|kommunikasjon\npresentere|presentasjon\norganisere|organisasjon\nmotivere|motivasjon\noperere|operasjon\nillustrere|illustrasjon\ndiskutere|diskusjon\nkombinere|kombinasjon\ninspirere|inspirasjon\ninvitere|invitasjon\neksplodere|eksplosjon\ndekorere|dekorasjon\nkonsentrere|konsentrasjon\nreparere|reparasjon\ninstallere|installasjon`);
const FREMMEN = R(`argument|grunn\ndiskutere|snakke om og veie for og imot\nreparere|gjøre i stand\nkonsekvens|følge\nalternativ|annen mulighet\nprodusere|lage\naktuell|viktig akkurat nå\nmaksimum|det meste som går an\nminimum|det minste som går an\ndemonstrere|vise fram\nkollega|en du jobber sammen med\noriginal|den første utgaven\neffektiv|som virker raskt og godt\nekspert|en som kan svært mye\nkonkurrere|kjempe om å vinne\ntransportere|frakte\nkommentere|si noe om\ntradisjon|noe man pleier å gjøre\nillustrasjon|bilde til en tekst\nautomatisk|som går av seg selv`);
const FREMNY = R(`e-mail|e-post\nstreaming|strømming\nscreenshot|skjermbilde\npassword|passord\nkeyboard|tastatur\ndownload|laste ned\nstrike|streik\ntough|tøff\ncool|kul\ncheck|sjekke\njob|jobb\nclick|klikke\nclown|klovn\nscan|skanne\nupdate|oppdatere\nlink|lenke`);
ferdighet({
  id: "s7-fremmedord", fag: "skriving", trinn: 7, kap: "Rettskriving", navn: "Fremmedord", ikon: "🌐", om: "Lånte ord: slik skrives de, og dette betyr de.",
  forklar: () => [
    { t: "Norsk har alltid **lånt ord** fra andre språk. Noen ser norske ut nå. Andre har beholdt litt av den gamle skrivemåten, og de lurer oss.", f: F.tabell([["Fra", "Ord"], ["fransk", "restaurant, sjåfør, garasje"], ["gresk", "psykologi, atmosfære"], ["engelsk", "jobb, streik, tøff"]]) },
    { t: "**Mønster 1:** Engelsk *-tion* blir **-sjon** på norsk.", f: linjer([[["{en:station}", "graa"], "→", ["sta{rod:sjon}", "gronn"]], [["{en:information}", "graa"], "→", ["informa{rod:sjon}", "gronn"]]]) },
    { t: "**Mønster 2:** Verb på **-ere** får ofte et substantiv på **-sjon**. Kan du det ene, kan du det andre.", f: F.tabell([["Verb", "Substantiv"], ...FREMSJ.slice(1, 4).map(([a, b]) => ["å " + a, "en {gronn:" + b + "}"])]) },
    { t: "**Finnes det et godt norsk ord?** Bruk gjerne det: *skjermbilde* i stedet for *screenshot*. Da forstår alle deg.", f: linjer([[["{en:screenshot}", "graa"], "→", ["skjermbilde", "gronn"]], [["{en:streaming}", "graa"], "→", ["strømming", "gronn"]]]) },
    { t: "**Vanlig feil:** å gjette på dobbel konsonant. Lag en huskeregel: *Interessant* har én r og **to** s-er. Slå opp når du er usikker.", f: setn([X("interresant", "interessant")]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), x = r.av(FREM7), hint = "Se for deg ordet. Hvilken skrivemåte kjenner du igjen?";
    if (n === 1 && t < .35 || n === 2 && t < .25) { const l = r.trekk(n === 1 ? FREMNY : FREMMEN, n === 1 ? 4 : 3); return { type: "par", sp: n === 1 ? "Finn det norske ordet." : "Hva betyr ordene?", par: l.map(y => n === 1 ? [`{en:${y[0]}}`, y[1]] : y), hint: "Ta den du er sikrest på først.", losning: l.map(y => ({ t: `*${n === 1 ? `{en:${y[0]}}` : y[0]}*: **${y[1]}**` })) }; }
    if (n <= 2 && t < (n === 1 ? .6 : .5)) { const y = r.av(FREMMEN), a = r.trekk(FREMMEN.filter(z => z !== y), n === 1 ? 2 : 3); return V(`Hva betyr **${y[0]}**?`, y[1], a.map(z => z[1]), `**${stor(y[0])}** betyr *${y[1]}*.`, { hint: "Har du hørt ordet på nyhetene eller i en time?" }); }
    if (n <= 2) return fyll1(r, 1, x, { hint });
    if (n === 3 && t < .35 || n === 4 && t < .3 || n === 5 && t < .25) { const [a, b] = r.av(FREMSJ); return n === 3 ? V(`Hvilket substantiv hører til verbet **å ${a}**?`, "en " + b, ["en " + b.replace(/sjon$/, "tion"), "en " + a.replace(/ere$/, "ering") + "sjon"], `*Å ${a}* blir **en ${b}**. Endelsen er **-sjon**.`, { hint: "Tenk på endelsen i *stasjon*." }) : { type: "tekst", sp: `Skriv substantivet på **-sjon**.\nå ${a} → en …`, svar: b, noye: true, hint: "Si det høyt først. Endelsen er den samme som i *stasjon*.", losning: { t: `*Å ${a}* blir **en ${b}**.`, f: linjer([[["å " + a, "bla"], "→", ["en " + b, "gronn"]]]) } }; }
    if (n === 3 && t < .6) return finnFeil(r, FREM7, 1, 1, { sp: "Trykk på fremmedordet som er skrevet **feil**.", hint });
    if (n === 4 && t < .5) return flere(r, FREM7, "Hvilke setninger er riktig skrevet?", "To av setningene har et fremmedord med feil.");
    if (n === 5 && t < .5) return finnFeil(r, FREM7, 2, 1, { sp: "Trykk på de to ordene som er skrevet **feil**.", hint });
    return fyll1(r, n, x, { hint, rett: "Ett fremmedord er skrevet feil. Rett det." });
  },
  rask: r => { const [a, b] = r.av(FREMMEN); return { q: a, svar: b, feil: r.trekk(FREMMEN.filter(y => y[1] !== b).map(y => y[1]), 3) }; }
});

/* ---------- Sjangre ----------  hendelse skrevet i fem sjangre */
const SJN = ["Fortelling", "Nyhetssak", "Leserinnlegg", "Dagbok", "Fagtekst", "Instruks", "Anmeldelse"], SJF = ["lilla", "bla", "rod", "oransje", "gronn", "turkis", "rosa"];
const SJFORM = ["Å underholde og skape spenning", "Å informere om noe som nettopp har skjedd", "Å overbevise leserne om en mening", "Å samle tanker for seg selv", "Å forklare hvordan noe er eller virker", "Å vise hvordan man gjør noe, steg for steg", "Å vurdere en bok, en film eller et spill"];
const SJKJ = ["Den har personer, et sted og noe som skjer.", "Den svarer på hvem, hva, hvor og når, uten å si hva skribenten mener.", "Den har en påstand og argumenter, og skribenten sier hva som bør gjøres.", "Den er skrevet i jeg-form, med dato og private tanker.", "Den forklarer med fagord og fakta, og den gjelder hele tida.", "Den har korte steg som sier hva du skal gjøre.", "Den sier hva som er bra og dårlig, og begrunner det."];
const SJHEND = R(`
strømbruddet|Lyset blafret to ganger. Så ble alt svart, og et sted i huset gikk en dør igjen.|Over fire hundre hus var uten strøm i natt etter at et tre falt over en ledning.|Kommunen må felle trærne langs strømledningen før neste storm.|Kjære bok. I kveld satt vi med stearinlys og spilte kort. Jeg håper strømmen blir borte i morgen også!|Strøm går fra kraftverket til husene gjennom ledninger. Brytes kretsen, stopper strømmen.
elgen|Den sto midt på fotballbanen og så på dem, som om det var de som hadde gått feil.|En elgkalv stoppet lørdagens kamp på Nes i tjue minutter.|Vi trenger viltgjerde langs banen, før noen blir skadet.|I dag spilte vi uavgjort mot en elg. Jeg ler fortsatt når jeg tenker på det.|Elgen er det største hjortedyret i verden og kan veie over fem hundre kilo.
snøen|Snøen hadde spist hele veien. Bare toppen av postkassene stakk opp, som en rekke små hatter.|Fem skoler holder stengt i dag på grunn av det kraftige snøfallet.|Fortauene må brøytes først, for det er barna som går.|Fri fra skolen! Vi bygde en tunnel så lang at beina mine stakk ut i begge ender.|Snøkrystaller blir til når vanndamp fryser til is rundt et lite støvkorn.
skatten|Spaden traff noe hardt. Mina holdt pusten og børstet bort jorda med fingrene.|En skoleklasse fant torsdag en mynt fra vikingtida på en åker.|Alle barn burde få være med på en utgravning minst én gang.|Tenk at jeg har holdt noe som er tusen år gammelt! Jeg får ikke sove.|Arkeologer graver i tynne lag. De dypeste lagene er som regel eldst.
skateparken|Rampa så dobbelt så høy ut ovenfra. Omar lukket øynene, åpnet dem igjen og lente seg fram.|Den nye skateparken åpnet fredag med over to hundre besøkende.|Skateparken bør ha lys, slik at vi kan bruke den hele vinteren.|I dag falt jeg elleve ganger. Den tolvte gangen klarte jeg det!|En rampe har en krum flate. Den gjør om fart til høyde.`);
const SJEKS = [...SJHEND.flatMap(x => x.slice(1).map((s, i) => [s, i, SJKJ[i]])), ...R(`
Skru av strømmen. Løsne skruen. Ta ut den gamle pæra.|5\nLegg brettet flatt. Sett bakfoten på halen og forfoten på midten.|5\nBland mel og vann. Elt deigen i ti minutter. La den heve.|5\nFest snora i spissen. Hold draken mot vinden, og slipp ut litt og litt.|5
Musikken er strålende, men historien går altfor sakte i midten.|6\nSpillet har flotte brett. Dessverre er det over på to timer.|6\nBoka passer for deg som liker mysterier. Slutten overrasket meg helt.|6\nSkuespillerne er morsomme, men filmen er en halvtime for lang. Terningkast fire.|6`).map(x => [x[0], +x[1], SJKJ[+x[1]]])];
const SJVALG = R(`
Du vil at kommunen skal lage en sykkelvei.|2\nDu har funnet en oppskrift på hjemmelaget lim og vil dele den.|5\nDu vil fortelle hvem som vant skolens sjakkturnering i går.|1\nDu har spilt et nytt spill og vil si om det er verdt pengene.|6\nDu skal forklare klassen hvordan øret virker.|4\nDu vil få leserne til å gyse litt.|0\nDu vil huske hvordan det var den første dagen på ny skole.|3\nDu synes skolebiblioteket bør være åpent i friminuttene.|2\nDu vil vise lillesøster hvordan man knyter skolisser.|5\nDu vil finne på en historie om et skip som forsvinner.|0`).map(x => [x[0], +x[1]]);
const SJTREKK = R(`Jeg-form og private tanker|3\nTerningkast eller en samlet dom|6\nOverskrift, ingress og det viktigste først|1\nPåstand og argumenter|2\nFagord som blir forklart|4\nVerb som gir beskjed: *skru, bland, fest*|5\nReplikker og et vendepunkt|0\nSitater fra folk som var der|1\nNummererte steg|5\nEn oppfordring til slutt: *Vi må …*|2\nPersoner som har et problem|0\nBegrunnelser for hva som er bra og dårlig|6`).map(x => [x[0].replace(/\*/g, ""), +x[1]]);
ferdighet({
  id: "s7-sjanger", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Velg riktig sjanger", ikon: "🗂️", om: "Den samme saken kan bli en nyhet, en fortelling eller et innlegg.",
  forklar: () => [
    { t: "En **sjanger** er en type tekst. Leseren kjenner den igjen og vet hva som venter. Velg sjanger etter hva du **vil** med teksten.", f: F.tabell([["Formål", "Sjanger"], ["underholde", "fortelling"], ["informere", "nyhetssak, fagtekst"], ["overbevise", "leserinnlegg"], ["vurdere", "anmeldelse"]]) },
    { t: "Her er **den samme hendelsen** i fire sjangre. Legg merke til hvor ulike de er.", f: bokser(SJHEND[1].slice(1, 5).map((s, i) => [SJN[i], s, SJF[i]]), { p: 1 }) },
    { t: "En {bla:nyhetssak} sier hva som har skjedd, uten skribentens mening. Et {rod:leserinnlegg} er omvendt: Der er meningen hele poenget.", f: linjer([[["Fem skoler holder stengt.", "bla", "nyhet"]], [["Fortauene må brøytes først!", "rod", "mening"]]]) },
    { t: "En {gronn:fagtekst} gjelder *hele tida*: slik er elgen. En {bla:nyhet} gjelder *én gang*: dette gjorde elgen på lørdag.", f: linjer([[["Elgen kan veie fem hundre kilo.", "gronn", "alltid"]], [["En elg stoppet kampen lørdag.", "bla", "én gang"]]]) },
    { t: "**Vanlig feil:** å blande. Midt i en fagtekst om elg passer det ikke med *Jeg synes elger er kjempesøte*.", f: setn(["Elgen lever av blader og kvister.", X("Jeg synes elger er kjempesøte.", "Om vinteren spiser den furu.")], { s: 17 }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hva vil teksten med leseren?", g = n === 1 ? [0, 2, 5] : n === 2 ? [0, 1, 2, 3, 5] : undefined;
    if (n <= 3 && t < (n === 3 ? .4 : .65)) return klass(r, n, SJEKS, SJN, { grupper: g, sp: x => `Hvilken sjanger er dette?\n*${x}*`, finn: k => `Hvilken tekst er ${["en", "en", "et", "en", "en", "en", "en"][k]} **${SJN[k].toLowerCase()}**?`, sort: "Hvilken sjanger hører tekstene til?", hint });
    if (n === 1) { const x = r.av(SJVALG.filter(y => [0, 2, 5, 6].includes(y[1]))); return V(`Hva skriver du?\n*${x[0]}*`, SJN[x[1]], r.trekk([0, 2, 5, 6].filter(k => k !== x[1]), 2).map(k => SJN[k]), `**${SJN[x[1]]}** passer. Formålet er: ${SJFORM[x[1]].toLowerCase()}.`, { hint }); }
    if (n === 2) { const k = r.trekk(SJN.map((_, i) => i), 3); return { type: "par", sp: "Hva er formålet med hver sjanger?", par: k.map(i => [SJN[i], SJFORM[i]]), hint: "Tenk på et eksempel du har lest.", losning: k.map(i => ({ t: `**${SJN[i]}:** ${SJKJ[i]}` })) }; }
    if (n === 3 && t < .7 || n === 4 && t < .3) { const x = r.av(n === 3 ? SJVALG : SJTREKK); return V(n === 3 ? `Hva skriver du?\n*${x[0]}*` : `Hvilken sjanger har dette kjennetegnet?\n*${x[0]}*`, SJN[x[1]], r.trekk(SJN.map((_, i) => i).filter(k => k !== x[1]), 3).map(k => SJN[k]), `**${SJN[x[1]]}.** ${SJKJ[x[1]]}`, { hint }); }
    if (n === 3 || n === 4 && t < .6) { const x = r.av(SJHEND), k = r.trekk([0, 1, 2, 3, 4], n === 3 ? 3 : 4); return { type: "par", sp: `Alle tekstene handler om **${x[0]}**. Finn sjangeren.`, par: k.map(i => [x[i + 1], SJN[i]]), hint, losning: k.map(i => ({ t: `*${x[i + 1]}*\n**${SJN[i]}:** ${SJKJ[i]}` })) }; }
    if (n === 4 || t < .4) { const k = r.trekk(r.av([[4, 1], [4, 2], [4, 3], [4, 6], [1, 2], [1, 3], [1, 6], [5, 0], [5, 3]]), 2), h = SJEKS.filter(y => y[1] === k[0]), a = r.trekk(h, 3), b = r.av(SJEKS.filter(y => y[1] === k[1])), l = a.map(y => y[0]), i = r.hel(1, 2); l.splice(i, 0, b[0]); return { type: "merk", sp: `Tre av tekstene er **${SJN[k[0]].toLowerCase()}**. Hvilken er det ikke?`, biter: l, svar: [i], hint: SJKJ[k[0]], losning: `*${b[0]}*\nDette er **${SJN[k[1]].toLowerCase()}**. ${SJKJ[k[1]]}` }; }
    if (t < .7) { const k = r.trekk(SJN.map((_, i) => i).filter(i => SJTREKK.filter(y => y[1] === i).length > 1), 1)[0], a = SJTREKK.filter(y => y[1] === k), b = r.trekk(SJTREKK.filter(y => y[1] !== k), 3); return { type: "flervalg", sp: `Hvilke kjennetegn passer til **${SJN[k].toLowerCase()}**?`, riktige: a.map(y => y[0]), feil: b.map(y => y[0]), hint: `Formålet er: ${SJFORM[k].toLowerCase()}.`, losning: `**${SJN[k]}:** ${SJKJ[k]}` }; }
    const x = r.av(SJHEND), k = r.trekk([0, 1, 2, 3, 4], 2); return V(`Denne teksten er **${SJN[k[0]].toLowerCase()}**:\n*${x[k[0] + 1]}*\nHvordan blir den samme saken som **${SJN[k[1]].toLowerCase()}**?`, x[k[1] + 1], [r.av([0, 1, 2, 3, 4].filter(i => !k.includes(i)).map(i => x[i + 1])), r.av(SJHEND.filter(y => y !== x))[k[1] + 1]], [{ t: `**${SJN[k[1]]}:** ${SJKJ[k[1]]}` }, { t: "Saken må også være den samme." }], { hint: "Både saken og sjangeren må stemme." });
  }
});

/* ---------- Virkemidler ----------  tekst | type | forklaring */
const VMN = ["Sammenligning", "Metafor", "Gjentakelse", "Bokstavrim", "Overdrivelse", "Kontrast"], VMF = ["bla", "lilla", "turkis", "oransje", "rod", "gronn"];
const VMH = ["To ting blir lignet med hverandre, ofte med ordet *som*.", "Noe blir kalt noe annet, **uten** ordet *som*.", "Samme ord eller mønster kommer flere ganger, så det sitter.", "Flere ord nær hverandre begynner med samme lyd.", "Det blir sagt mye sterkere enn det egentlig er.", "To motsetninger blir satt opp mot hverandre."];
const VMB = R(`
Stemmen hans var som grus i en betongblander.|0\nBussen snek seg fram som en trøtt snegl.|0\nBørsta sto rett opp, som på et pinnsvin.|0\nHun er rask som en svale.|0\nByen lå der som et teppe av lys.|0
Romstasjonen er en myrkube.|1\nLatteren hennes var en foss.|1\nTida er en tyv.|1\nMidtbanen vår er en mur.|1\nBiblioteket er et skattkammer.|1
Vi øvde. Vi øvde i regn. Vi øvde til lyset gikk.|2\nAldri igjen skulle han lyve. Aldri igjen skulle han stikke av.|2\nLøp, sa hodet. Løp, sa hjertet. Løp, sa beina.|2\nEn dag til. En runde til. En sjanse til.|2\nHer lekte vi. Her sloss vi. Her ble vi venner.|2
Bølgene brøt mot brygga.|3\nSmå sleipe slanger sov i sola.|3\nRåtten reke, rakk hun å rope.|3\nMotoren murret, mumlet og måtte gi seg.|3\nTrommene trampet i takt.|3
Sekken veide minst tusen tonn.|4\nJeg har ventet på bussen i hundre år.|4\nHan spiste et helt fjell av poteter.|4\nDet var så stille at du kunne høre gresset gro.|4\nHun var så sulten at hun kunne spist opp hele kjøkkenet.|4
Ute raste stormen. Inne sov katta.|5\nHan var stor som et hus, men redd for edderkopper.|5\nSmå hender, store drømmer.|5\nAlle ropte. Bare hun tidde.|5\nI går var vi motstandere. I dag er vi et lag.|5`).map(x => [x[0], +x[1], stor(VMH[+x[1]])]);
VMB.find(x => /stor som et hus/.test(x[0]))[0] = "Den største hunden i gata var redd for edderkopper.";
// sammenligning → metafor
const SAMMET = R(`Latteren hans var som en foss.|Latteren hans var en foss.\nTavla er som et vindu.|Tavla er et vindu.\nKeeperen vår er som en mur.|Keeperen vår er en mur.\nRommet mitt er som en jungel.|Rommet mitt er en jungel.\nHjernen er som en muskel.|Hjernen er en muskel.\nByen var som en maurtue.|Byen var en maurtue.\nBoka er som en dør til en annen verden.|Boka er en dør til en annen verden.\nMånen var som en lampe over fjellet.|Månen var en lampe over fjellet.\nOrdene hennes var som et varmt teppe.|Ordene hennes var et varmt teppe.\nSykkelen er som en rakett.|Sykkelen er en rakett.`);
// bokstavrim: setning med [riktig|feil|feil]
const RIMB = R(`Små [steiner|grener|biter] skrek under skiene.\nVinden [visket|blåste|suste] varsomt i vassrøret.\nKaptein Karl [klatret|gikk|hoppet] opp på klippen.\nMange [mygg|fluer|biller] møtte meg i myra.\nTi [tause|stille|rare] troll tuslet i tåka.\nFire [fremmede|ukjente|rare] fugler fløy forbi.\nBak [bua|huset|låven] brummet en bjørn.\nHesten [hoppet|løp|sprang] høyt over hekken.\nPer [pakket|la|bar] potetene pent på plass.\nLille [Lise|Anna|Karin] lo lenge.`).map(([s]) => s.replace("visket", "virvlet"));
const VMEFF = R(`Midtbanen vår er en mur.|Vi skjønner at ingen kommer forbi.\nEn dag til. En runde til. En sjanse til.|Vi hører at noen ikke gir seg.\nUte raste stormen. Inne sov katta.|Det føles ekstra trygt inne.\nJeg har ventet på bussen i hundre år.|Vi forstår at det har føltes veldig lenge.\nTida er en tyv.|Vi skjønner at tida blir borte uten at vi merker det.\nBølgene brøt mot brygga.|Vi hører nesten lyden av sjøen.`);
ferdighet({
  id: "s7-virkemidler", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Lek med språklige virkemidler", ikon: "🎭", om: "Metafor, gjentakelse, bokstavrim, overdrivelse og kontrast.",
  forklar: () => [
    { t: "Et **virkemiddel** er noe du gjør med språket for at leseren skal *merke* det du sier. Sammenligninger kan du fra før.", f: bokser([["Vanlig", "Laget forsvarte seg godt.", "graa"], ["Med virkemiddel", "Midtbanen vår er en mur.", "lilla"]]) },
    { t: "En {lilla:metafor} er en sammenligning uten *som*. Du sier rett ut at noe **er** noe annet.", f: linjer([[["Latteren hans var", "bla"], ["som", "rod"], ["en foss.", "bla"]], [["Latteren hans var", "lilla"], ["en foss.", "lilla"]]], { p: 1 }) },
    { t: "{turkis:Gjentakelse} gir rytme og gjør at det sitter. {oransje:Bokstavrim} er ord som begynner med samme lyd.", f: linjer([[["{turkis:En} dag {turkis:til}.", "turkis"], ["{turkis:En} runde {turkis:til}.", "turkis"]], [["{oransje:B}ølgene {oransje:b}røt mot {oransje:b}rygga.", "oransje"]]]) },
    { t: "{gronn:Kontrast} setter to motsetninger ved siden av hverandre. {rod:Overdrivelse} sier det mye sterkere enn det er.", f: linjer([[["Ute raste stormen.", "bla"], ["Inne sov katta.", "gronn"]], [["Sekken veide tusen tonn.", "rod"]]]) },
    { t: "**Vanlig feil:** å bruke for mange på en gang. Velg *ett* virkemiddel der det er viktigst. Resten av teksten kan være helt enkel.", f: bokser([["For mye", "Den ville, vakre, veldige vinden var en ulv, en tyv og en trompet.", "rod"], ["Passe", "Vinden var en ulv utenfor døra.", "gronn"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Finnes ordet som? Er noe kalt noe annet? Gjentar noe seg? Hører du samme lyd?", g = n === 1 ? [0, 3, 4] : n === 2 ? [0, 1, 2, 3, 4] : undefined;
    if (n <= 3 && t < (n === 3 ? .4 : .6)) return klass(r, n, VMB, VMN, { grupper: g, sp: x => `Hvilket virkemiddel er brukt?\n*${x}*`, finn: k => `Hvilken tekst bruker **${VMN[k].toLowerCase()}**?`, sort: "Hvilket virkemiddel er brukt?", hint });
    if (n <= 2 || n === 3 && t < .55) { const s = r.av(RIMB); return { type: "fyll", sp: "Velg ordet som gir **bokstavrim**.", tekst: s, hint: "Hvilken lyd begynner de andre ordene med?", losning: { t: `**${stor(rettOrd(s))}** begynner med samme lyd som flere av de andre ordene.`, f: visHel(s) } }; }
    if (n === 3 && t < .75 || n === 4 && t < .3) { const x = r.av(SAMMET); return { type: "tekst", sp: "Gjør **sammenligningen** om til en **metafor**.", start: x[0], svar: x[1], noye: true, hint: "Hvilket lite ord må bort?", losning: { t: "En metafor er en sammenligning uten *som*.", f: setn([[x[1], "lilla", "metafor"]]) } }; }
    if (n === 3 || n === 4 && t < .55) { const x = r.av(VMEFF); return V(`Hvordan virker dette på leseren?\n*${x[0]}*`, x[1], r.trekk(VMEFF.filter(y => y !== x), 2).map(y => y[1]), [x[1], VMB.find(y => y[0] === x[0])[2]], { hint: "Hva ser, hører eller føler du når du leser det?" }); }
    if (n === 4 && t < .8 || n === 5 && t < .35) { const k = r.trekk(VMN.map((_, i) => i), n === 4 ? 3 : 4), l = k.map(i => r.av(VMB.filter(y => y[1] === i))); return { type: "par", sp: "Finn virkemiddelet i hver tekst.", par: l.map(y => [y[0], VMN[y[1]]]), hint, losning: l.map(y => ({ t: `*${y[0]}*\n**${VMN[y[1]]}:** ${y[2]}` })) }; }
    if (n === 4 || t < .7) { const k = r.hel(0, 5), a = r.trekk(VMB.filter(y => y[1] === k), 2), b = r.trekk(VMB.filter(y => y[1] !== k), n === 4 ? 2 : 3); return { type: "flervalg", sp: `Hvilke tekster bruker **${VMN[k].toLowerCase()}**?`, riktige: a.map(y => y[0]), feil: b.map(y => y[0]), hint: VMH[k].replace(/\*/g, ""), losning: b.map(y => ({ t: `*${y[0]}* er **${VMN[y[1]].toLowerCase()}**. ${y[2]}` })) }; }
    const x = r.av(VMB.filter(y => y[1] === 1)), s = r.av(VMB.filter(y => y[1] === 0)), a = r.trekk(L(`Hun lukket vinduet.\nBussen kom klokka fem.\nDet sto en stol i hjørnet.\nHan drakk et glass vann.\nToget var halvfullt.`), 2), o = r.bland([[x[0], 1], [s[0], 2], ...a.map(y => [y, 0])]), q = r.sjanse(.5) ? 1 : 2; return { type: "merk", sp: `Trykk på setningen med en **${q === 1 ? "metafor" : "sammenligning"}**.`, biter: o.map(y => y[0]), svar: [o.findIndex(y => y[1] === q)], hint: "Den ene har ordet som. Den andre har det ikke.", losning: [{ t: `*${x[0]}* er en **metafor**. ${x[2]}` }, { t: `*${s[0]}* er en **sammenligning**. ${s[2]}` }] };
  }
});

/* ---------- Samtale og diskusjon ----------  sak | Ali sier | bygger videre | uenig på en god måte | spør | usaklig | oppsummering av Ali */
const DSN = ["Bygger videre", "Er saklig uenig", "Stiller et spørsmål", "Er usaklig"], DSF = ["gronn", "oransje", "bla", "rod"], DSH = ["Den tar tak i det den andre sa, og legger til noe.", "Den viser respekt og gir en grunn for å mene noe annet.", "Den prøver å forstå mer før den svarer.", "Den går på personen eller gjør narr, i stedet for å snakke om saken."];
const DISK = R(`
klassetur|Jeg mener vi bør dra til fjells, for da får vi gjort noe sammen hele dagen.|Ja, og på fjellet kan vi også prøve å sove i telt.|Jeg er uenig, for ikke alle har klær til fjellet.|Tenker du på en dagstur eller på en hel uke?|Det sier du bare fordi du er dårlig i fotball.|Fjelltur er best fordi klassen får gjøre noe sammen.
skolelunsj|Jeg synes skolen bør servere varm mat, for mange er sultne etter lunsj.|Enig, og da lærer vi å smake på nye ting også.|Jeg ser poenget, men jeg tror det blir mye matsvinn.|Hvem skulle ha laget maten, tenker du?|Du tenker jo bare på mat hele tida.|Varm mat gjør at færre er sultne resten av dagen.
garderobe|Vi bør ha faste plasser i garderoben, så ingen må lete etter en krok.|Godt forslag, og da finner læreren glemte klær lettere.|Jeg vil heller velge selv, for av og til trenger jeg å sitte i fred.|Hvem skal bestemme plassene?|Typisk deg å mase om sånt.|Faste plasser gjør at ingen må lete.
bibliotek|Biblioteket bør kjøpe flere tegneserier, for de blir lånt ut hele tida.|Ja, og da kan de som leser lite, få lyst til å lese mer.|Jeg er ikke enig, for vi trenger flere fagbøker til prosjektene.|Vet du hvor mange tegneserier vi har nå?|Tegneserier er for småunger som deg.|Tegneserier bør kjøpes inn fordi mange låner dem.
leksetid|Vi burde gjøre leksene på skolen, for der kan vi få hjelp.|Det er sant, og da har alle det like rolig rundt seg.|Jeg gjør dem heller hjemme, for der konsentrerer jeg meg bedre.|Mener du før eller etter siste time?|Du får jo aldri gjort noe uansett.|På skolen kan alle få hjelp med leksene.
kjæledyr i klassen|Klassen bør ha akvarium, for det er rolig å se på fisk.|Fin idé, og så kan vi bytte på å ha ansvar for dem.|Jeg er i tvil, for hvem passer fiskene i sommerferien?|Hvor mange fisk ser du for deg?|For et teit forslag, det skjønner alle.|Et akvarium kan gjøre klasserommet roligere.`).map(([sak, sa, ...x]) => ({ sak, sa, s: x.slice(0, 4), o: x[4] }));
const DSB = DISK.flatMap(x => x.s.map((s, i) => [s, i, DSH[i]]));
const DSGR = R(`Vi bør ha lengre friminutt.|Da rekker vi både å spise og å bevege oss.|Fordi det er best sånn.\nSkolegården trenger flere benker.|I dag må mange stå mens de spiser.|Alle vet jo det.\nVi bør starte dagen med lesing.|Det er stille tidlig om morgenen, og da er det lett å konsentrere seg.|Jeg bare mener det.\nKlassen bør lage egen avis.|Da får vi øve på å skrive til ekte lesere.|Fordi jeg sier det.\nVi bør bruke hjelm i akebakken.|Hodet er det farligste stedet å slå seg.|Det er bare sånn det er.\nBallene bør ligge i en kasse.|Da slipper vi å lete etter dem hvert friminutt.|Hvorfor ikke?\nVi bør lufte i hvert friminutt.|Frisk luft gjør at vi holder oss våkne.|Sånn har jeg alltid ment.`);
const visDis = (x, l) => bokser([["Ali", x.sa, "lilla"], ...l.map(i => [DSN[i], x.s[i], DSF[i]])], { p: .8 });
const DSTR = R(`Jeg forstår hva du mener, men …|1\nJeg har en grunn til å mene noe annet: …|1\nPå den ene siden har du rett. På den andre siden …|1\nDet du sa om …, fikk meg til å tenke på …|0\nJeg vil legge til at …|0\nEnig, og i tillegg …|0\nKan du forklare hva du mener med …?|2\nHvordan kom du fram til det?|2\nHar jeg forstått deg riktig hvis …?|2\nDu skjønner jo ingenting.|3\nDet var det dummeste jeg har hørt.|3\nIngen bryr seg om hva du mener.|3`).map(x => [x[0], +x[1], DSH[+x[1]]]);
ferdighet({
  id: "s7-diskusjon", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Diskuter så andre vil lytte", ikon: "💬", om: "Bygg videre, spør, og vær uenig på en god måte.",
  forklar: () => [
    { t: "I en god diskusjon **bygger** dere noe sammen. Da må du først høre hva den andre faktisk sier.", f: visDis(DISK[0], [0]) },
    { t: "Du kan svare på **tre gode måter**: bygge videre, stille et spørsmål eller være saklig uenig.", f: visDis(DISK[1], [0, 2, 1]) },
    { t: "**Saklig uenig** betyr at du snakker om *saken* og gir en grunn. Går du løs på *personen*, er det usaklig, og da stopper samtalen.", f: bokser([["Saklig", DISK[3].s[1], "gronn"], ["Usaklig", DISK[3].s[3], "rod"]]) },
    { t: "**Grunnen** er det viktigste. *Fordi det er best sånn* er ingen grunn, for det sier bare det samme en gang til.", f: linjer([[DSGR[0][0], X(DSGR[0][2], DSGR[0][1])]], { s: 17 }) },
    { t: "**Prøv dette:** Si med egne ord hva den andre mente, før du svarer. *Så du mener at …?* Da merker den andre at du har lyttet.", f: boble("👂", "Så du mener at vi bør …?") }
  ],
  oppgave(n, r) {
    const x = r.av(DISK), t = r.tall(), sagt = `Ali sier:\n*${x.sa}*\n`, hint = "Snakker svaret om saken, og viser det at noen har lyttet?";
    if (n === 1 && t < .4) { const y = r.av(DSGR); return V(`Hva er en god **begrunnelse**?\n*${y[0]}*`, y[1], [y[2], r.av(DSGR.filter(z => z !== y))[2]], `*${y[1]}* sier **hvorfor**. De andre gir ingen grunn.`, { hint: "Hvilken setning svarer på hvorfor?" }); }
    if (n === 1 && t < .7 || n === 2 && t < .25) { const k = r.av([0, 1, 2]); return V(`${sagt}Hvilket svar er **saklig**?`, x.s[k], [x.s[3], ...(n > 1 ? [r.av(DISK.filter(y => y !== x)).s[3]] : [])], { t: `${DSN[k]}: ${DSH[k]}`, f: visDis(x, [k]) }, { hint }); }
    if (n <= 2) return klass(r, n, n === 1 ? DSB.filter(y => y[1] !== 1) : [...DSB, ...DSTR], DSN, { grupper: n === 1 ? [0, 2, 3] : undefined, sp: s => `Hva gjør den som sier dette?\n*${s}*`, finn: k => `Hvilket svar **${DSN[k].toLowerCase()}**?`, sort: "Hva gjør den som sier dette?", hint });
    if (n === 3 && t < .4 || n === 4 && t < .3) { const k = r.hel(0, 2); return V(`${sagt}Hvilket svar **${DSN[k].toLowerCase()}**?`, x.s[k], [0, 1, 2, 3].filter(i => i !== k).map(i => x.s[i]), { t: DSH[k], f: visDis(x, [k]) }, { hint: DSH[k] }); }
    if (n === 3 && t < .7 || n === 4 && t < .55) { const y = r.trekk(DISK.filter(z => z !== x), 2); return V(`${sagt}Hvilken setning sier **det samme** som Ali, bare kortere?`, x.o, [x.s[0], x.s[1]].map(s => s.replace(/^(Ja|Enig|Godt forslag|Det er sant|Fin idé), og /, "").replace(/^./, c => c.toUpperCase())).slice(0, 1).concat(y[0].o), [{ t: "Når du gjentar det den andre sa med egne ord, viser du at du har lyttet." }, { t: `Ali mente: **${x.o}**` }], { hint: "Ikke ta med noe Ali ikke sa." }); }
    if (n <= 4 && t < .85) return { type: "par", sp: `${sagt}Hva gjør hvert av svarene?`, par: r.trekk([0, 1, 2, 3], n === 3 ? 3 : 4).map(i => [x.s[i], DSN[i]]), hint, losning: { t: "Slik henger svarene sammen med det Ali sa:", f: visDis(x, [0, 1, 2, 3]) } };
    if (n <= 4 || t < .35) { const l = r.trekk(DSTR.filter(y => y[1] < 3), 2), b = r.trekk(DSTR.filter(y => y[1] === 3), 1), e = r.trekk(DSB.filter(y => y[1] === 3), 1); return { type: "flervalg", sp: "Hvilke setninger hjelper en diskusjon **videre**?", riktige: l.map(y => y[0]), feil: [...b, ...e].map(y => y[0]), hint: "Hvilke ville fått deg til å fortsette å snakke?", losning: l.map(y => ({ t: `*${y[0]}* ${y[2]}` })) }; }
    if (t < .65) { const k = r.hel(1, 3); const l = [["Ali", x.sa], ["Mina", x.s[0]], ["Jonas", x.s[1]], ["Tiril", x.s[2]]]; l.splice(k, 1, [l[k][0], x.s[3]]); return { type: "merk", sp: `Klassen diskuterer **${x.sak}**. Trykk på innlegget som er **usaklig**.`, biter: l.map(y => `${y[0]}: ${y[1]}`), svar: [k], hint: "Hvem snakker om personen i stedet for saken?", losning: `*${x.s[3]}* ${DSH[3]}` }; }
    return { type: "rekke", sp: "Bygg et godt, uenig svar. Sett delene i rekkefølge.", svar: [`Så du mener dette: ${x.o}`, "Det kan jeg forstå.", x.s[1].replace(/^(Jeg er uenig|Jeg ser poenget|Jeg er ikke enig|Jeg er i tvil), (for|men) /, "Likevel er jeg i tvil, for ").replace(/^Jeg vil heller velge selv, for/, "Likevel vil jeg heller velge selv, for").replace(/^Jeg gjør dem heller hjemme, for/, "Likevel gjør jeg dem heller hjemme, for"), "Hva tenker du om det?"], hint: "Vis først at du har hørt etter. Spør til slutt.", losning: "Først viser du at du har lyttet. Så sier du hva du mener, med en grunn. Til slutt slipper du den andre til." };
  }
});

/* ---------- Bearbeiding ----------  råd | før | etter | feil retting | feil retting | kriterium */
const BKR = ["Innhold", "Oppbygging", "Språk", "Rettskriving"];
const BEAR = R(`
Vis det i stedet for å fortelle det.|Hun var sint.|Hun slo igjen døra så bildene hoppet på veggen.|Hun var veldig, veldig sint.|Hun var ikke glad.|0
Vær mer nøyaktig.|Mange mennesker kom.|Nesten tre hundre mennesker kom.|Ganske mange mennesker kom.|Det kom folk.|0
Forklar fagordet første gang du bruker det.|Beveren er en gnager.|Beveren er en gnager, et dyr med fortenner som vokser hele livet.|Beveren er en gnager!|Beveren er altså en gnager.|0
Gi en grunn for påstanden.|Vi bør ha flere trær i skolegården.|Vi bør ha flere trær i skolegården, for da får vi skygge om sommeren.|Vi bør absolutt ha flere trær i skolegården.|Flere trær i skolegården bør vi ha.|0
Bind setningene sammen.|Det snødde. Vi tok bussen.|Fordi det snødde, tok vi bussen.|Det snødde! Vi tok bussen!|Snø. Buss.|1
Begynn med noe som fanger leseren.|Denne teksten handler om blekkspruter.|Tre hjerter og blått blod: Møt blekkspruten.|I denne teksten skal jeg skrive om blekkspruter.|Blekkspruter heter blekkspruter.|1
Varier starten på setningene.|Vi rodde ut. Vi kastet garnet. Vi ventet.|Vi rodde ut. Så kastet vi garnet. Lenge ventet vi.|Vi rodde ut, vi kastet garnet, vi ventet.|Vi rodde og vi kastet og vi ventet.|1
Velg et mer presist verb.|Han gikk raskt over gata.|Han spurtet over gata.|Han gikk veldig raskt over gata.|Han gikk ganske fort over gata.|2
Stryk ordene du ikke trenger.|Jeg synes liksom på en måte at det var bra.|Jeg synes at det var bra.|Jeg synes liksom at det var ganske bra.|Jeg synes faktisk liksom at det var bra.|2
Finn et annet ord, så du ikke gjentar deg.|Hunden så katta. Hunden bjeffet.|Hunden så katta. Den bjeffet.|Hunden så katta. Hunden bjeffet høyt.|Hunden så hunden. Hunden bjeffet.|2
Hold deg til fortid.|Vi gikk inn, og så ser vi en skygge.|Vi gikk inn, og så så vi en skygge.|Vi går inn, og så så vi en skygge.|Vi gikk inn, og så skal vi se en skygge.|3
Sett komma etter leddsetningen.|Da lyset gikk ble det helt stille.|Da lyset gikk, ble det helt stille.|Da, lyset gikk ble det helt stille.|Da lyset gikk ble det, helt stille.|3
Sjekk om ordet skal skrives i ett.|De spiste sjokolade kake.|De spiste sjokoladekake.|De spiste Sjokolade Kake.|De spiste sjokolade-kake.|3`).map(x => ({ rad: x[0], f: x[1], e: x[2], g: x.slice(3, 5), k: +x[5] }));
const BTILB = [...BEAR.map(x => [x.rad, x.k, `Rådet handler om **${["hva teksten sier", "hvordan teksten er bygd", "hvordan setningene høres ut", "om det er skrevet riktig"][x.k]}**.`]), ...R(`Slutten kommer litt brått.|1\nBytt om på avsnitt to og tre.|1\nHvorfor ble hun redd? Det får vi ikke vite.|0\nTallet må ha en kilde.|0\nReplikkene høres ekte ut. Mer av det!|2\nDu bruker ordet «fin» fem ganger.|2\nDet mangler et punktum her.|3\n*Interessant* har to s-er.|3`).map(x => [x[0], +x[1], `Rådet handler om **${["hva teksten sier", "hvordan teksten er bygd", "hvordan setningene høres ut", "om det er skrevet riktig"][+x[1]]}**.`])];
// fyllord i [ ] kan strykes
const BKUTT = R(`Det var [liksom] ganske mørkt inne i grotta.\nJeg så [på en måte] en skygge bak døra.\nVi måtte [bare sånn] løpe hele veien.\nHun fikk [altså] endelig svar på brevet.\nMaskinen begynte [liksom] å riste.\nDe fant [jo] en gammel nøkkel i veggen.\nHan ville [på en måte] ikke gi opp.\nVi vant [faktisk] hele turneringen til slutt.\nHavet var [liksom] helt stille den kvelden.\nRobotarmen løftet [sånn] en tung stein.\nToget kom [egentlig] ti minutter for sent.\nPlaneten har [altså] over nitti måner.`).map(([s]) => s);
ferdighet({
  id: "s7-bearbeiding", fag: "skriving", trinn: 7, kap: "Tekst", navn: "Gjør teksten bedre", ikon: "✂️", om: "Bruk tilbakemeldinger: stryk, bytt ut, flytt og utdyp.",
  forklar: () => [
    { t: "Ingen gode tekster er ferdige på første forsøk. Å **bearbeide** er mer enn å rette skrivefeil. Du kan *stryke, bytte ut, flytte* og *utdype*.", f: F.brikker(["stryk", "bytt", "flytt", "utdyp"], { farger: ["rod", "bla", "oransje", "gronn"], s: 20 }) },
    { t: "En tilbakemelding kan handle om **innhold, oppbygging, språk** eller **rettskriving**. Ta dem i den rekkefølgen. Det er dumt å rette komma i et avsnitt du skal stryke!", f: bokser([["1. Innhold", "Hvorfor ble hun redd?", "bla"], ["2. Oppbygging", "Slutten kommer brått.", "gronn"], ["3. Språk", "Du bruker «fin» fem ganger.", "oransje"], ["4. Rettskriving", "Her mangler et komma.", "rosa"]]) },
    { t: "**Stryk først.** Ord som *liksom, på en måte* og *egentlig* gjør ofte setningen svakere.", f: setn(["Jeg synes", X("liksom på en måte", ""), "at det var bra."]) },
    { t: "**Vis i stedet for å fortelle.** *Hun var sint* sier det. *Hun slo igjen døra* lar oss se det.", f: bokser([["Før", BEAR[0].f, "graa"], ["Etter", BEAR[0].e, "gronn"]]) },
    { t: "**Vanlig feil:** å bare legge til *veldig* når noen ber deg skrive det sterkere. Bytt heller verbet.", f: setn(["Han", X("gikk veldig raskt", "spurtet"), "over gata."]) }
  ],
  oppgave(n, r) {
    const x = r.av(n === 1 ? BEAR.filter(y => y.k !== 1) : BEAR), t = r.tall(), los = [{ t: `Rådet var: **${x.rad}**`, f: bokser([["Før", x.f, "graa"], ["Etter", x.e, "gronn"]]) }];
    if (n <= 2 && t < .4) return klass(r, n, BTILB, BKR, { grupper: n === 1 ? [0, 3] : undefined, sp: s => `Hva handler denne tilbakemeldingen om?\n«${s}»`, finn: k => `Hvilken tilbakemelding handler om **${BKR[k].toLowerCase()}**?`, sort: "Hva handler tilbakemeldingene om?", hint: "Handler det om hva du sier, hvordan teksten er bygd, hvordan den låter, eller hvordan ordene skrives?" });
    if (n <= 2 && t < .7 || n === 3 && t < .3) { const s = r.av(BKUTT); return { type: "merk", sp: /\[[^\] ]+ /.test(s) ? "Trykk på ordene som kan **strykes**." : "Trykk på ordet som kan **strykes** uten at noe blir borte.", tekst: s.replace(/\[([^\]]+)\]/g, (_, y) => y.split(" ").map(z => `[${z}]`).join(" ")), hint: "Les setningen uten ordet. Blir den like god?", losning: { t: "Setningen sier det samme uten.", f: setn(s.split(/(\[[^\]]+\])/).filter(Boolean).map(y => y[0] === "[" ? X(y.slice(1, -1), "") : y.trim())) } }; }
    if (n <= 3 && t < (n === 3 ? .75 : 1)) return V(`Du har skrevet:\n*${x.f}*\nTilbakemelding: «${x.rad}»\nHvilken ny versjon **følger rådet**?`, x.e, n === 1 ? [x.g[0]] : x.g, los, { hint: "Les rådet en gang til. Hva ber det om?" });
    if (n === 3 || n === 4 && t < .3) { const y = r.trekk(ulikt(BEAR, x), 3); return V(`Hvilken tilbakemelding førte til denne endringen?\nFør: *${x.f}*\nEtter: *${x.e}*`, x.rad, y.map(z => z.rad), los, { hint: "Hva er forskjellen på de to versjonene?" }); }
    if (n === 4 && t < .6) { const l = r.trekk(BEAR, 3); return { type: "par", sp: "Hvilket råd passer til hvert utkast?", par: l.map(y => [y.f, y.rad]), hint: "Finn det som mangler eller skurrer i hvert utkast.", losning: l.map(y => ({ t: `*${y.f}*\n**${y.rad}** → ${y.e}` })) }; }
    if (n === 4 || t < .4) { const a = r.trekk(BKUTT, 1)[0], u = s => s.replace(/\[[^\]]+\] /, ""), m = s => s.replace(/[[\]]/g, ""); if (n === 4) return { type: "tekst", sp: "Stryk **fyllordet** (eller fyllordene), og skriv setningen på nytt.", start: m(a), svar: u(a), noye: true, hint: "Hvilket ord gjør ingen jobb?", losning: `Uten fyllord: **${u(a)}**` }; const b = r.av(BKUTT.filter(y => y !== a)); return { type: "tekst", sp: "Stryk fyllordene i **begge** setningene.", start: `${m(a)} ${m(b)}`, svar: `${u(a)} ${u(b)}`, noye: true, hint: "Let etter ord som liksom, altså, faktisk og på en måte.", losning: `Uten fyllord: **${u(a)} ${u(b)}**` }; }
    if (t < .7) { const l = BKR.map((_, i) => r.av(BTILB.filter(y => y[1] === i))); return { type: "rekke", sp: "Du har fått fire tilbakemeldinger. I hvilken rekkefølge er det lurest å bruke dem?", svar: l.map(y => `«${y[0].replace(/\*/g, "")}»`), hint: "Begynn med det som kan endre mest i teksten.", losning: { t: "Ta de store tingene først. Komma og skrivefeil kommer til slutt, for kanskje blir setningen strøket.", f: bokser(l.map((y, i) => [BKR[i], y[0], ["bla", "gronn", "oransje", "rosa"][i]])) } }; }
    const l = r.trekk(BEAR, 4); return { type: "flervalg", sp: "Hvilke endringer gjorde teksten **bedre**?", riktige: l.slice(0, 2).map(y => `${y.f} → ${y.e}`), feil: l.slice(2).map(y => `${y.f} → ${y.g[0]}`), hint: "Ble setningen klarere, mer nøyaktig eller mer levende?", losning: l.slice(2).map(y => ({ t: `*${y.f}* Bedre: **${y.e}**\nRådet kunne vært: ${y.rad}` })) };
  }
});
}
