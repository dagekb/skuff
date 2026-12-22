/* Stjernereisen: skriving, 6. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-6.js. */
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
// Tidslinje: [[plass 0–100, tekst, farge, "over"/"under"], …]
const tidslinje = (l, { naa = 70, d = .3 } = {}) => F.svg(440, 132, F.linje(10, 66, 430, 66, { pil: true }) + F.linje(20 + naa * 4, 52, 20 + naa * 4, 80, { b: 4 }) + F.tx(20 + naa * 4, 100, "nå", { s: 16 }) + l.map(([x, t, f, o], i) => A.inn(`<circle cx="${20 + x * 4}" cy="66" r="9" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>` + F.tx(20 + x * 4, o === "under" ? 124 : 40, t, { s: 17, f, a: x > 85 ? "end" : x < 15 ? "start" : "middle" }), d + i * .7)).join(""), { alt: "Tidslinje", maks: 520 });
const pilord = (a, b, f = "gronn") => F.tabell([[a, "→", b]], { topp: false });

/* ---------- Setninger der ordklassene er merket: s substantiv, v verb, a adjektiv, r pronomen, p preposisjon, k konjunksjon ---------- */
const KLASSE = { s: "substantiv", v: "verb", a: "adjektiv", r: "pronomen", p: "preposisjon", k: "konjunksjon" }, KFARGE = { s: "bla", v: "rod", a: "gronn", r: "lilla", p: "oransje", k: "rosa" };
const FLERT = { s: "substantivene", v: "verbene", a: "adjektivene", r: "pronomenene", p: "preposisjonene", k: "konjunksjonene" };
const MERKET = L(`
Den gamle/a katten/s sover/v under/p sofaen/s.
Hun/r kastet/v den røde/a ballen/s over/p gjerdet/s.
Vi/r spiser/v varm/a suppe/s på/p hytta/s.
Jeg/r liker/v epler/s og/k pærer/s.
Han/r leste/v ei spennende/a bok/s i/p senga/s.
Bestemor/s strikker/v tykke/a sokker/s til/p meg/r.
De/r bygger/v en høy/a snømann/s i/p hagen/s.
Toget/s kom/v til/p den travle/a stasjonen/s.
Læreren/s fortalte/v oss/r om/p ville/a dyr/s.
Du/r må/v vaske/v koppen/s og/k fatet/s.
Den lille/a gutten/s gråt/v, men/k moren/s trøstet/v ham/r.
Fuglene/s synger/v i/p de grønne/a trærne/s.
Jeg/r fant/v en blank/a stein/s på/p stranda/s.
Hesten/s løp/v gjennom/p den mørke/a skogen/s.
Vi/r venter/v på/p bussen/s i/p regnet/s.
Kokken/s lager/v god/a mat/s til/p gjestene/s.
Hun/r har/v lånt/v en ny/a sykkel/s.
Hunden/s var/v sulten/a og/k trøtt/a.
Elevene/s skriver/v brev/s til/p en snill/a forfatter/s.
Månen/s lyser/v over/p den stille/a fjorden/s.
Dere/r kan/v sitte/v ved/p det runde/a bordet/s.
Jeg/r ser/v en stor/a båt/s på/p havet/s.
Mekanikeren/s reparerte/v den gule/a bilen/s.
Vi/r plukket/v blåbær/s og/k tyttebær/s i/p skogen/s.
Katten/s ligger/v mellom/p to myke/a puter/s.
Han/r ga/v henne/r en fin/a gave/s.
Den modige/a jenta/s klatret/v til/p toppen/s av/p treet/s.
Været/s var/v kaldt/a, men/k vi/r badet/v i/p elva/s.
Oldefar/s husker/v gamle/a eventyr/s og/k sanger/s.
Hunden/s gravde/v et dypt/a hull/s bak/p huset/s.
Vil/v du/r ha/v te/s eller/k kakao/s?
Snekkeren/s bruker/v en tung/a hammer/s.
Barna/s lekte/v på/p den tomme/a parkeringsplassen/s.
Jeg/r glemte/v den våte/a jakka/s på/p skolen/s.
Reven/s så/v på/p oss/r med/p gule/a øyne/s.
De/r seilte/v fra/p Bergen/s til/p Stavanger/s.
Den nye/a eleven/s smilte/v til/p meg/r.
Suppa/s er/v salt/a, men/k brødet/s er/v godt/a.
Hun/r drikker/v kald/a melk/s til/p frokost/s.
Piloten/s landet/v flyet/s på/p en smal/a rullebane/s.
Vil/v dere/r danse/v med/p oss/r?
Bonden/s melker/v kuene/s i/p det røde/a fjøset/s.`).map(s => ({ s: s.replace(/\/[a-z]/g, ""), o: s.split(" ").filter(w => /\//.test(w)).map(w => { const m = /^(.+?)\/([a-z])/.exec(w); return [m[1], m[2]]; }), b: s.split(" ").map(w => { const m = /^(.+?)\/([a-z])(\W*)$/.exec(w); return m ? { o: m[1], k: m[2], e: m[3] } : { o: w, e: "" }; }) }));
// «Den» og «det» foran adjektiv ligner på pronomen, så da spør vi ikke etter pronomen i den setningen
const kanSporre = (m, k) => m.o.some(x => x[1] === k) && !(k === "r" && /\b(den|det|de) /i.test(m.s.replace(/^De (bygger|seilte)/, "")));
const merkSetn = (r, klasser, min = 1) => { for (;;) { const m = r.av(MERKET), k = r.av(klasser); if (kanSporre(m, k) && m.o.filter(x => x[1] === k).length >= min) return { m, k, tekst: m.b.map(x => (x.k === k ? `[${x.o}]` : x.o) + x.e).join(" ") }; } };
const visMerket = (m, bare) => setn(m.b.map(x => x.k && (!bare || bare.includes(x.k)) ? [x.o + x.e, KFARGE[x.k], KLASSE[x.k]] : x.o + x.e), { p: .25, s: 17 });

/* ---------- Setninger delt i ledd: S subjekt, V verbal, O objekt, I indirekte objekt, A adverbial, P predikativ ---------- */
const LNAVN = { S: "subjekt", V: "verbal", O: "objekt", I: "indirekte objekt", A: "adverbial", P: "predikativ" }, LFARGE = { S: "bla", V: "rod", O: "gronn", I: "turkis", A: "oransje", P: "graa" };
const LEDD = L(`
Den lille katten=S/sover=V/i kurven=A
Hunden=S/spiste=V/pølsa=O
I går=A/bakte=V/bestefar=S/en kake=O
Naboen vår=S/maler=V/huset=O/hver sommer=A
Elevene=S/har skrevet=V/en lang fortelling=O
Etter skolen=A/spiller=V/vi=S/fotball=O
Toget=S/kommer=V/klokka åtte=A
Den gamle læreren=S/forklarte=V/oppgaven=O
På søndag=A/skal=V/Maryam=S/besøke=V/tante=O
Snøen=S/smelter=V/om våren=A
Storesøsteren min=S/kjører=V/bussen=O
Hver morgen=A/drikker=V/Jonas=S/et glass melk=O
Fuglene=S/bygger=V/reir=O/i treet=A
Politiet=S/fant=V/den stjålne sykkelen=O/i skogen=A
I ferien=A/leste=V/Ida=S/tre bøker=O
Den blå bilen=S/stoppet=V/ved lyskrysset=A
Legen=S/undersøkte=V/kneet=O/grundig=A
Plutselig=A/bjeffet=V/hunden=S
Reven=S/stjal=V/en høne=O/om natta=A
Nå=A/må=V/dere=S/rydde=V/rommet=O
Kokken=S/steker=V/fisken=O/i smør=A
Månen=S/skinner=V/over fjorden=A
To fiskere=S/reparerte=V/garnet=O
Om kvelden=A/tente=V/far=S/peisen=O
Mannen med den store hatten=S/kjøpte=V/avisa=O
Laget=S/vant=V/kampen=O/til slutt=A
Hjemme=A/venter=V/katten=S
Kusina mi=S/samler=V/gamle mynter=O
Flyet=S/landet=V/trygt=A
Hele klassen=S/sang=V/bursdagssangen=O
Bak låven=A/fant=V/vi=S/en gammel sykkel=O
Regnet=S/trommer=V/mot vinduet=A
Snekkeren=S/bygde=V/en trapp=O/i fjor=A
De to brødrene=S/krangler=V/ofte=A
I morgen=A/skal=V/jeg=S/vaske=V/bilen=O
Ulven=S/ulte=V/mot månen=A
Den sure trollmannen=S/gjemte=V/skatten=O/under broen=A
Faren til Elif=S/lager=V/middag=O/i dag=A
Om vinteren=A/lager=V/barna=S/snøhuler=O
Katten=S/har drukket=V/melka=O
Postbudet=S/leverte=V/pakken=O/tidlig=A
På hytta=A/har=V/vi=S/en robåt=O
Læreren=S/ga=V/meg=I/en blyant=O
Bestemor=S/sendte=V/oss=I/et kort=O
Kelneren=S/serverte=V/gjestene=I/suppe=O
Mora til Omar=S/fortalte=V/oss=I/en historie=O`).map(x => x.split("/").map(y => y.split("=")));
const lsetn = l => { const s = l.map(x => x[0]).join(" "); return s + "."; };
const visLedd = (l, bare) => setn(l.map(([t, k], i) => !bare || bare.includes(k) ? [t, LFARGE[k], LNAVN[k]] : t), { p: .45, s: 17 });
const leddMerk = (r, k, l) => { l = l || r.av(LEDD.filter(x => x.some(y => y[1] === k))); return { l, biter: l.map((x, i) => x[0] + (i === l.length - 1 ? "." : "")), svar: l.flatMap((x, i) => x[1] === k ? [i] : []) }; };

/* ---------- Verb på bokmål: infinitiv | presens | preteritum | perfektum partisipp | s sterkt, u svakt. Med / der flere former er lov. ---------- */
const VERB = R(`
drikke|drikker|drakk|drukket|s
finne|finner|fant|funnet|s
synge|synger|sang|sunget|s
skrive|skriver|skrev/skreiv|skrevet|s
gå|går|gikk|gått|s
komme|kommer|kom|kommet|s
ta|tar|tok|tatt|s
få|får|fikk|fått|s
sitte|sitter|satt|sittet|s
ligge|ligger|lå|ligget|s
sove|sover|sov|sovet|s
bære|bærer|bar|båret|s
stjele|stjeler|stjal|stjålet|s
hjelpe|hjelper|hjalp|hjulpet|s
springe|springer|sprang|sprunget|s
bryte|bryter|brøt/brøyt|brutt|s
bite|biter|bet/beit|bitt|s
gripe|griper|grep/greip|grepet|s
slå|slår|slo|slått|s
le|ler|lo|ledd|s
binde|binder|bandt|bundet|s
treffe|treffer|traff|truffet|s
trekke|trekker|trakk|trukket|s
forsvinne|forsvinner|forsvant|forsvunnet|s
lese|leser|leste|lest|u
kjøre|kjører|kjørte|kjørt|u
bo|bor|bodde|bodd|u
tro|tror|trodde|trodd|u
leve|lever|levde|levd|u
spise|spiser|spiste|spist|u
glemme|glemmer|glemte|glemt|u
prøve|prøver|prøvde|prøvd|u
sy|syr|sydde|sydd|u
kjøpe|kjøper|kjøpte|kjøpt|u
sende|sender|sendte|sendt|u
høre|hører|hørte|hørt|u
lære|lærer|lærte|lært|u
smile|smiler|smilte|smilt|u
bruke|bruker|brukte|brukt|u
svare|svarer|svarte|svart|u
kaste|kaster|kastet/kasta|kastet/kasta|u
snakke|snakker|snakket/snakka|snakket/snakka|u
danse|danser|danset/dansa|danset/dansa|u
hente|henter|hentet/henta|hentet/henta|u
vente|venter|ventet/venta|ventet/venta|u
klatre|klatrer|klatret/klatra|klatret/klatra|u
hoppe|hopper|hoppet/hoppa|hoppet/hoppa|u
følge|følger|fulgte|fulgt|u`).map(([inf, pres, pret, perf, t]) => ({ inf, pres, pret: pret.split("/"), perf: perf.split("/"), t }));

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
// Flere setninger på en gang: hvilke er riktige?
const flere = (r, bank, sp, hint, a = 2, b = 2) => { const l = r.trekk(bank, a + b); return { type: "flervalg", sp, riktige: l.slice(0, a).map(x => hel(x[0])), feil: l.slice(a).map(x => gal(x[0])), hint, losning: l.slice(a).map(x => ({ t: `${hel(x[0])}\n${x[1]}` })) }; };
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
const kommaOppg = (r, n, x, los, hint, tell) => {
  if (n === "merk") { const m = kommaMerk(x), a = (m.match(/\[/g) || []).length; return { type: "merk", sp: a > 1 ? "Trykk på ordene som skal ha **komma** etter seg." : "Det mangler ett komma. Trykk på ordet **foran** kommaet.", tekst: m, hint, losning: los }; }
  if (n === "valg") return V("Hvilken setning har riktig komma?", x, kommaFeil(r, x), los, { hint });
  const k = (x.match(/,/g) || []).length; return { type: "tekst", sp: tell ? `Det mangler **${["", "ett", "to", "tre"][k]}** komma i setningen. Sett ${k > 1 ? "dem" : "det"} inn.` : "Sett inn komma der det mangler.", start: utenKomma(x), svar: x, noye: true, tegn: [","], hint, losning: los };
};

/* ---------- Flere oppgavemaskiner ---------- */
const rettOrd = s => /\[([^|\]]+)/.exec(s)[1], galOrd = s => /\[[^|\]]+\|([^|\]]+)/.exec(s)[1];
const visHel = s => setn(hel(s) === s ? [s] : s.split(/(\[[^\]]+\])/).filter(x => x.trim()).map(x => x[0] === "[" ? [rettOrd(x), "gronn"] : x.trim()), { s: 18, p: .3 });
// To eller tre setninger etter hverandre: finn ordene som er skrevet feil. Noen av setningene er riktige.
const finnFeil = (r, bank, a, b, { sp = "Trykk på alle ordene som er skrevet feil.", hint } = {}) => { const l = r.trekk(bank.filter(x => !/ /.test(galOrd(x[0])) && !/ /.test(rettOrd(x[0]))), a + b), f = l.slice(0, a); return { type: "merk", sp, tekst: r.bland(l.map((x, i) => i < a ? x[0].replace(/\[[^|\]]+\|([^|\]]+)[^\]]*\]/, "[$1]") : hel(x[0]))).join(" "), hint, losning: f.map(x => ({ t: `Det skal stå **${rettOrd(x[0])}**, ikke «${galOrd(x[0])}». ${x[1]}` })) }; };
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

/* ==================== 6. trinn ==================== */
// Adverbialer etter hva de svarer på
const ADV = R(`i går|0\nom kvelden|0\nklokka åtte|0\nhver tirsdag|0\netter middag|0\nsnart|0\ni 1814|0\ntil jul|0\npå taket|1\ni Tromsø|1\nbak låven|1\nhjemme|1\nved elva|1\nunder senga|1\nover brua|1\nute i skogen|1\nveldig fort|2\nmed stor kraft|2\nstille og rolig|2\npå en morsom måte|2\nmed høy stemme|2\nforsiktig|2\npå grunn av snøen|3\nav nysgjerrighet|3\nfor moro skyld|3\ntakket være deg|3`).map(x => [x[0], +x[1]]);
const ANAVN = ["Når?", "Hvor?", "Hvordan?", "Hvorfor?"];
ferdighet({
  id: "s6-objekt-adverbial", fag: "skriving", trinn: 6, kap: "Grammatikk", navn: "Objekt og adverbial", ikon: "🧱", om: "Hva gjør noen noe med, og når, hvor og hvordan?",
  forklar: () => [
    { t: "Du kan finne **subjekt** og **verbal**. Nå kommer to ledd til. {gronn:Objektet} er den eller det handlingen går ut over. {oransje:Adverbialet} forteller når, hvor, hvordan eller hvorfor.", f: visLedd(LEDD[3]) },
    { t: "**Finn objektet:** Spør *Hvem* eller *hva* + verbal + subjekt? Hva fant politiet? *Den stjålne sykkelen*. Det er objektet.", f: boble("🤔", "Hva fant politiet?") + visLedd(LEDD[13], ["O"]) },
    { t: "**Finn adverbialet:** Spør *Når? Hvor? Hvordan? Hvorfor?* Hvor fant politiet sykkelen? *I skogen*.", f: F.tabell([["Spørsmål", "Adverbial"], ["Når?", "i går, om kvelden"], ["Hvor?", "i skogen, hjemme"], ["Hvordan?", "forsiktig, veldig fort"], ["Hvorfor?", "på grunn av snøen"]]) },
    { t: "Gjør det alltid i samme rekkefølge: verbal, subjekt, objekt, adverbial. Da mister du ikke oversikten.", f: visLedd(LEDD[14]) },
    { t: "**Vanlig feil:** å tro at alle setninger har objekt. *Månen skinner over fjorden* har ikke noe objekt. *Over fjorden* svarer på *hvor*, så det er et adverbial.", f: visLedd(LEDD[21]) }
  ],
  oppgave(n, r) {
    const uI = LEDD.filter(l => !l.some(x => "IP".includes(x[1])));
    if ((n === 2 || n === 3) && r.sjanse(.35)) { const g = n === 2 ? [0, 1] : [0, 1, 2], l = jevnt(r, ADV, 1, g, n === 2 ? 3 : 2); return { type: "sorter", sp: "Hvilket spørsmål svarer adverbialet på?", kurver: g.map(i => ANAVN[i]), ting: l, hint: "Prøv å stille spørsmålene ett for ett.", losning: l.map(x => ({ t: `*${stor(x[0])}* svarer på **${ANAVN[x[1]].toLowerCase()}**` })).slice(0, 4) }; }
    const k = r.av(["O", "A"]), l = r.av(uI.filter(x => x.some(y => y[1] === k) && (n > 2 || x[0][1] === "S") && (n < 4 || x.length > 3))), v = l.filter(x => x[1] === "V").map(x => x[0]).join(" "), s = l.find(x => x[1] === "S")[0], o = l.find(x => x[1] === "O"), a = l.find(x => x[1] === "A");
    const los = [{ t: `Verbalet er **${v}**, og subjektet er **${liten(s)}**.`, f: visLedd(l, ["V", "S"]) }, ...(o ? [{ t: `Hva + *${v}* + *${liten(s)}*? **${stor(o[0])}** er objektet.` }] : []), ...(a ? [{ t: `**${stor(a[0])}** forteller når, hvor eller hvordan. Det er adverbialet.`, f: visLedd(l) }] : [{ t: "Slik er hele setningen:", f: visLedd(l) }])];
    if (n === 1 || r.sjanse(.4)) { const x = n < 4 ? l.find(y => y[1] === k) : r.av(l.filter(y => y[1] !== "V")); return V(`Hvilket setningsledd er **${liten(x[0])}** her?\n*${lsetn(l)}*`, LNAVN[x[1]], ulikt(["subjekt", "objekt", "adverbial", "verbal"], LNAVN[x[1]]), los, { hint: "Finn verbalet og subjektet først. Hvilket spørsmål svarer leddet på?" }); }
    const m = leddMerk(r, k, l); return { type: "merk", sp: m.svar.length > 1 ? "Trykk på adverbialene (det er to)." : `Trykk på ${k === "O" ? "objektet" : "adverbialet"}.`, biter: m.biter, svar: m.svar, hint: k === "O" ? "Spør: Hvem eller hva + verbalet + subjektet?" : "Hvilket ledd svarer på når, hvor eller hvordan?", losning: los };
  }
});

const KONJ = R(`
Vil du ha saft [eller|for|så] vann?|*eller* brukes når vi kan velge.
Jeg ville løpe, [men|eller|så] foten gjorde vondt.|*men* viser en motsetning.
Det regnet, [så|for|eller] vi gikk inn.|*så* viser hva som ble følgen.
Hun er trøtt, [for|eller|så] hun la seg sent.|*for* gir grunnen: Hvorfor er hun trøtt?
Katten [og|men|for] hunden er venner.|*og* legger sammen to ting.
Boka var tykk, [men|eller|så] lettlest.|*men* viser en motsetning.
Skal vi gå, [eller|for|så] skal vi ta bussen?|*eller* brukes når vi kan velge.
Bussen var full, [så|eller|for] vi måtte stå.|*så* viser hva som ble følgen.
Han smilte, [for|eller|så] han hadde fått et brev.|*for* gir grunnen: Hvorfor smilte han?
Vi kjøpte brød [og|for|så] melk.|*og* legger sammen to ting.
Trollet var stort, [men|eller|for] snilt.|*men* viser en motsetning.
Isen var tynn, [så|for|eller] ingen fikk gå utpå.|*så* viser hva som ble følgen.
Ta på deg lue, [for|eller|så] det er kaldt ute.|*for* gir grunnen: Hvorfor lue?
Hun kan både synge [og|men|eller] danse.|*både … og* hører sammen.
Enten du [eller|og|men] jeg må gå først.|*enten … eller* hører sammen.
Jeg lette lenge, [men|eller|for] fant den ikke.|*men* viser en motsetning.`);
const PREP = R(`
Klokka henger [på|til|gjennom] veggen.|Noe som henger, er *på* veggen.
Toget kjørte [gjennom|hos|blant] tunnelen.|Fra den ene siden til den andre: *gjennom*.
Jeg skal [til|under|mellom] tannlegen klokka ti.|*til* viser hvor du skal.
Hun bor [hos|gjennom|langs] tanta si.|*hos* brukes om å være i en annens hjem.
Muldvarpen graver [under|hos|til] plenen.|Den er nede i jorda: *under*.
Stien går [langs|hos|av] elva.|Den følger elva: *langs*.
Vi ventet [på|av|hos] bussen.|Det heter å vente *på* noen.
Han er flink [til|på|av] å tegne.|Det heter flink *til* noe.
Er du redd [for|av|til] edderkopper?|Det heter redd *for* noe.
Hun er glad [i|på|av] katten sin.|Det heter glad *i* noen.
Kaffe [uten|gjennom|hos] melk, takk.|*uten* er det motsatte av *med*.
Broen går [over|blant|hos] fjorden.|Fra side til side, høyt oppe: *over*.
Han satt [mellom|gjennom|til] to venner.|Én på hver side: *mellom*.
Brevet kom [fra|gjennom|under] bestefar.|*fra* viser hvem som sendte det.
Jeg er lei [av|på|i] å vente.|Det heter lei *av* noe.
Hun lo [av|på|i] vitsen.|Det heter å le *av* noe.`);
// Småord: 0 preposisjon, 1 konjunksjon, 2 subjunksjon
const SMAA = R(`på|0\ni|0\nunder|0\nmellom|0\nhos|0\ngjennom|0\nuten|0\nblant|0\nlangs|0\nbak|0\nog|1\nmen|1\neller|1\nsamt|1\nat|2\nfordi|2\nhvis|2\ndersom|2\nnår|2\nselv om|2`).map(x => [x[0], +x[1], ["Det forteller om sted, retning eller tid, og står foran et substantiv eller pronomen.", "Det binder sammen to like ledd eller setninger.", "Det innleder en leddsetning, for eksempel *… fordi jeg er trøtt*."][+x[1]]]);
ferdighet({
  id: "s6-preposisjon-konjunksjon", fag: "skriving", trinn: 6, kap: "Grammatikk", navn: "Småordene som binder", ikon: "🪢", om: "Preposisjoner, konjunksjoner og subjunksjoner.",
  forklar: () => [
    { t: "Noen ord er små, men setningen faller fra hverandre uten dem. {oransje:Preposisjoner} forteller om sted, retning eller tid: *på, i, under, gjennom, hos*.", f: setn(["Boka ligger", ["under", "oransje", "preposisjon"], "senga."]) },
    { t: "{rosa:Konjunksjoner} binder sammen ting som er **like viktige**: *og, men, eller, for, så*.", f: setn([["Sola skinte", "bla"], [", men", "rosa", "konjunksjon"], ["det var kaldt", "bla"]]) },
    { t: "Hver konjunksjon har sin egen jobb. Velger du feil, sier setningen noe annet.", f: F.tabell([["Ord", "Jobb"], ["og", "legger sammen"], ["men", "viser motsetning"], ["eller", "gir et valg"], ["for", "gir grunnen"], ["så", "viser følgen"]]) },
    { t: "{gronn:Subjunksjoner} starter en **leddsetning**, en setning som ikke kan stå alene: *at, fordi, hvis, når, selv om*.", f: setn(["Vi går inn", ["fordi", "gronn", "subjunksjon"], "det regner."]) },
    { t: "**Pass på:** *for* og *fordi* betyr nesten det samme, men *for* er en konjunksjon og trenger komma foran. Preposisjoner etter verb og adjektiv må du ofte bare lære: *redd for, glad i, flink til*.", f: linjer([[["redd for", "oransje"], ["glad i", "oransje"], ["flink til", "oransje"], ["lei av", "oransje"]]]) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (n === 1 || t < .4) { const x = r.av(n === 1 ? PREP.concat(KONJ.slice(0, 8)) : KONJ.concat(PREP)); return { type: "fyll", sp: "Hvilket ord passer?", tekst: x[0], hint: "Hva er sammenhengen: sted, valg, motsetning, grunn eller følge?", losning: { t: x[1], f: setn([hel(x[0])], { s: 18 }) } }; }
    if (t < .7) return klass(r, n, SMAA.filter(x => n > 2 || x[1] < 2), ["Preposisjon", "Konjunksjon", "Subjunksjon"], { grupper: n > 2 ? [0, 1, 2] : [0, 1], sp: x => `Hva slags ord er **${x}**?`, finn: k => `Hvilket ord er en **${["preposisjon", "konjunksjon", "subjunksjon"][k]}**?`, sort: "Sorter småordene.", hint: "Preposisjon: sted og retning. Konjunksjon: binder like ting. Subjunksjon: starter en leddsetning." });
    const { m, k, tekst } = merkSetn(r, ["p", "k"], n > 4 ? 2 : 1); return { type: "merk", sp: `Trykk på ${FLERT[k]} i setningen.`, tekst, hint: k === "p" ? "Se etter småord som sier noe om sted eller retning." : "Hvilket ord binder sammen to like ting?", losning: { t: `Her er ${FLERT[k]}:`, f: visMerket(m, [k]) } };
  }
});

/* ---------- Verbtider ---------- */
const TIDER = ["presens", "preteritum", "presens perfektum", "preteritum perfektum"];
const iTid = (v, t) => t === 0 ? [v.pres] : t === 1 ? v.pret : v.perf.map(x => ["har ", "hadde "][t - 2] + x);
const tidRad = v => F.tabell([["Tid", "Verb"], ["infinitiv", "å " + v.inf], ["presens (nå)", v.pres], ["preteritum (i går)", v.pret.join(" / ")], ["presens perfektum", "har " + v.perf.join(" / ")], ["preteritum perfektum", "hadde " + v.perf.join(" / ")]]);
// Former som ligner, men som ikke finnes: «drikket», «gådde»
const falske = (v, ...ikke) => { const s = v.inf.replace(/e$/, ""), kort = !/e$/.test(v.inf) || v.inf.length < 3; return ulikt(kort ? [v.inf + "dd", v.inf + "dde", v.inf + "et"] : [s + "et", s.replace(/(.)\1$/, "$1") + "te", s + "a"], v.inf, v.pres, ...v.pret, ...v.perf, ...ikke); };
const TIDSETN = R(`
I går [spiste|spiser|har spist] vi vafler.|*I går* er et bestemt punkt i fortida. Da bruker vi **preteritum**.
Da vi kom fram, [hadde|har] toget allerede gått.|Toget gikk *før* noe annet i fortida. Da bruker vi **preteritum perfektum**.
Jeg [har|hadde] aldri vært i Italia, men jeg vil gjerne dit.|Det gjelder fram til *nå*. Da bruker vi **presens perfektum**.
Hver dag [sykler|syklet|har syklet] hun til jobben sin, også i dag.|Noe som skjer fast nå, står i **presens**.
Han var trøtt fordi han [hadde|har] sovet dårlig.|Han sov dårlig *før* han var trøtt. Da bruker vi **preteritum perfektum**.
Nå [har|hadde] jeg endelig gjort leksene.|Det er ferdig *nå*. Da bruker vi **presens perfektum**.
Forrige uke [besøkte|besøker|har besøkt] vi farmor.|*Forrige uke* er et bestemt punkt i fortida. Da bruker vi **preteritum**.
Hun gråt fordi hun [hadde|har] mistet mobilen.|Hun mistet den *før* hun gråt. Da bruker vi **preteritum perfektum**.
Vi [har|hadde] bodd her siden 2019, og vi trives godt.|Det gjelder fra den gang og fram til *nå*: **presens perfektum**.
I fjor sommer [var|er|har vært] vi på Senja.|*I fjor sommer* er et bestemt tidspunkt. Da bruker vi **preteritum**.
Da jeg åpnet kjøleskapet, [hadde|har] noen spist opp kaka.|Kaka ble spist *før* jeg åpnet: **preteritum perfektum**.
Se, det [har|hadde] snødd i natt!|Vi ser resultatet *nå*. Da bruker vi **presens perfektum**.
Ola [leste|leser|har lest] avisa da telefonen ringte.|Begge deler skjedde samtidig i fortida: **preteritum**.
Først gikk vi hjem, og så [lagde|lager|har laget] vi mat.|Fortellingen er i preteritum, og da må vi holde oss der.`);
ferdighet({
  id: "s6-verbtider", fag: "skriving", trinn: 6, kap: "Grammatikk", navn: "Verbtidene", ikon: "⏳", om: "Nå, i går, har gjort og hadde gjort.",
  forklar: () => [
    { t: "Verbet forteller **når** noe skjer. **Presens** er nåtid, og **preteritum** er fortid. Prøv med *nå* og *i går* foran.", f: tidslinje([[22, "leste", "bla", "over"], [70, "leser", "rod", "over"]]) + pilord("i går leste jeg", "nå leser jeg") },
    { t: "**Presens perfektum** lager vi med *har*. Det skjedde før, men er viktig nå: *Jeg har lest boka* (så nå kan jeg den).", f: tidslinje([[45, "har lest", "gronn", "over"]]) },
    { t: "**Preteritum perfektum** lager vi med *hadde*. Det skjedde *før* noe annet i fortida: *Da han kom, hadde jeg lest boka.*", f: tidslinje([[18, "hadde lest", "lilla", "over"], [48, "kom", "bla", "over"]]) },
    { t: "**Svake verb** får en endelse i preteritum: *leste, bodde, kastet*. **Sterke verb** skifter ofte vokal og får ingen endelse: *drikke – drakk*.", f: F.tabell([["å …", "i går", "har …"], ["lese", "les{bla:te}", "les{bla:t}"], ["bo", "bo{bla:dde}", "bo{bla:dd}"], ["drikke", "dr{rod:a}kk", "dr{rod:u}kket"], ["skrive", "skr{rod:e}v", "skr{rod:e}vet"]]) },
    { t: "**Vanlig feil:** å hoppe mellom nåtid og fortid i samme fortelling. Velg én tid, og hold deg til den.", f: setn(["Vi gikk ut, og så", X("ser", "så"), "vi en rev."]) }
  ],
  oppgave(n, r) {
    const v = r.av(VERB.filter(x => n > 1 || x.t === "u")), los = v => ({ t: `Slik bøyes **å ${v.inf}**:`, f: tidRad(v) });
    if (n === 1 || n === 2 && r.sjanse(.4)) { const t = r.hel(0, n === 1 ? 1 : 3), vv = r.av(VERB.filter(x => x.pret[0] !== x.perf[0])); return V(`Hvilken tid står verbet i?\n**${iTid(vv, t)[0]}**`, TIDER[t], ulikt(TIDER, TIDER[t]).slice(0, 3), [{ t: t === 0 ? "Vi kan si *nå* foran. Det er presens." : t === 1 ? "Vi kan si *i går* foran. Det er preteritum." : `*${t === 2 ? "har" : "hadde"}* foran verbet viser at det er ${TIDER[t]}.` }, los(vv)], { hint: "Prøv med *nå* og *i går*. Står det *har* eller *hadde*?" }); }
    if (n === 2) { const l = r.trekk(VERB.filter(x => x.pret[0] !== x.perf[0]), 8); return { type: "sorter", sp: "Sorter verbene etter tid.", kurver: ["Presens", "Preteritum", "Pres. perfektum", "Pret. perfektum"], ting: l.map((x, i) => [iTid(x, i % 4)[0], i % 4]), hint: "*Har* gir presens perfektum. *Hadde* gir preteritum perfektum.", losning: [{ t: "Presens passer etter *nå*, preteritum etter *i går*. *Har* og *hadde* viser de to perfektumstidene." }, los(l[1])] }; }
    if (n >= 3 && r.sjanse(.35)) { const x = r.av(TIDSETN); return { type: "fyll", sp: "Hvilken verbform passer?", tekst: x[0], hint: "Skjer det nå, på et bestemt tidspunkt i fortida, eller før noe annet?", losning: x[1] }; }
    const t = r.hel(1, n > 3 ? 3 : 2), s = iTid(v, t);
    if (n < 5 && r.sjanse(.5)) { const f = t === 1 ? ulikt([...(v.perf.some(x => v.pret.includes(x)) ? [] : [v.perf[0]]), ...falske(v), v.pres], ...v.pret) : falske(v).concat(v.pret[0] !== v.perf[0] ? [v.pret[0]] : [], v.pres).map(x => ["har ", "hadde "][t - 2] + x); return V(`Hva er **å ${v.inf}** i ${TIDER[t]}?`, s[0], ulikt(f, ...s).slice(0, 3), los(v), { hint: t === 1 ? "Si *i går* foran." : `Si *jeg ${t === 2 ? "har" : "hadde"}* foran.` }); }
    return { type: "tekst", sp: `Skriv **å ${v.inf}** i **${TIDER[t]}**.${t > 1 ? ` Ta med *${t === 2 ? "har" : "hadde"}*.` : ""}`, svar: s, haand: false, hint: t === 1 ? "I går … jeg." : `Jeg ${t === 2 ? "har" : "hadde"} …`, losning: los(v) };
  },
  rask: r => { const v = r.av(VERB.filter(x => x.pret[0] !== x.perf[0])); return { q: `å ${v.inf}: i går …`, svar: v.pret[0], feil: ulikt([v.perf[0], ...falske(v), v.pres], ...v.pret).slice(0, 3) }; }
});

/* ---------- og / å ----------  setning | prøven (infinitiv, eller begge verbene i fortid) */
const OGAA = R(`
Jeg liker [å|og] lese.|å lese\nHusk [å|og] pusse tennene.|å pusse\nDet begynte [å|og] regne.|å regne\nHun prøver [å|og] stå på hendene.|å stå\nVi gleder oss til [å|og] reise.|å reise\nHan er flink til [å|og] tegne.|å tegne\nDet er gøy [å|og] spille kort.|å spille\nJeg glemte [å|og] ta med matpakka.|å ta
De sluttet [å|og] krangle.|å krangle\nEr du redd for [å|og] fly?|å fly\nHun lærte [å|og] svømme i fjor.|å svømme\nVi løp for [å|og] rekke bussen.|å rekke\nDet er lov [å|og] spørre.|å spørre\nHan pleier [å|og] sykle til skolen.|å sykle\nJeg har lyst til [å|og] bade.|å bade\nUngene klarte ikke [å|og] sove.|å sove
Hun lovet [å|og] ringe.|å ringe\n[Å|Og] lære et nytt språk tar tid.|å lære\nDet er farlig [å|og] gå på tynn is.|å gå\nHan bestemte seg for [å|og] bli.|å bli\nVi trenger ikke [å|og] kjøpe melk.|å kjøpe\nHun gikk uten [å|og] si noe.|å si\nJeg er lei av [å|og] vente.|å vente\nDet er vanskelig [å|og] velge.|å velge
Vi spiste brød [og|å] ost.|brød + ost\nHun sitter [og|å] leser.|satt og leste\nHan står [og|å] venter på bussen.|sto og ventet\nBarna hoppet [og|å] danset.|hoppet og danset\nKatten ligger [og|å] sover.|lå og sov\nVi går ut [og|å] leker.|gikk ut og lekte\nKom [og|å] hjelp meg!|kom og hjalp\nJeg skal dra [og|å] handle.|dro og handlet
Gå [og|å] legg deg!|gikk og la seg\nHun liker å synge [og|å] danse.|sang og danset\nFar [og|å] mor lager middag.|far + mor\nSett deg ned [og|å] spis!|satte seg og spiste\nDe ble sittende [og|å] prate.|satt og pratet\nBussen er stor [og|å] rød.|stor + rød\nVi skal ut [og|å] spise.|gikk ut og spiste\nOldemor satt [og|å] strikket.|satt og strikket
Ta jakka di [og|å] kom!|tok jakka og kom\nHan gikk [og|å] la seg.|gikk og la seg\nVi må rydde [og|å] vaske.|ryddet og vasket\nHunden står [og|å] bjeffer.|sto og bjeffet\nKan du løpe [og|å] hente ballen?|løp og hentet\nHun leste boka [og|å] så filmen.|leste og så\nHan tok en kost [og|å] feide gulvet.|tok og feide\nBli med [og|å] spill fotball!|ble med og spilte`);
const ogLos = x => { const aa = /^å /.test(x[1]); return { t: aa ? `Rett etter står et verb i infinitiv: **${x[1]}**. De to ordene hører sammen.` : / \+ /.test(x[1]) ? `Her legger vi sammen to like ting: **${x[1]}**. Da skriver vi *og*.` : `Sett begge verbene i fortid: **${x[1]}**. Det går fint, og da skal det være *og*.`, f: setn([hel(x[0])], { s: 18 }) }; };
ferdighet({
  id: "s6-og-aa", fag: "skriving", trinn: 6, kap: "Rettskriving", navn: "Og eller å", ikon: "og/å", om: "To småord som høres like ut.",
  forklar: () => [
    { t: "*Og* og *å* høres ofte like ut, men de har helt ulike jobber.\n{rosa:og} betyr **pluss**. Det binder sammen to like ting.\n{gronn:å} hører til et **verb i infinitiv**.", f: linjer([["brød", ["og", "rosa", "pluss"], "ost"], [["å", "gronn", "infinitiv"], "lese"]]) },
    { t: "**Fortidsprøven:** Er du i tvil mellom to verb? Sett setningen i fortid. Får *begge* verbene fortidsform, skal det være **og**.", f: linjer([["Hun sitter", ["?", "graa"], "leser."], ["Hun ", ["satt", "bla"], ["og", "rosa"], ["leste", "bla"], "."]], { p: 1.2 }) },
    { t: "Blir det siste verbet stående i infinitiv, skal det være **å**.", f: linjer([["Hun prøver", ["?", "graa"], "lese."], ["Hun prøvde", ["å", "gronn"], ["lese", "bla"], "."]], { p: 1.2 }) },
    { t: "**Huskeregel:** Etter *til, for, uten, av* og etter verb som *begynne, prøve, huske, like, pleie* kommer det nesten alltid **å**.", f: F.brikker(["til å", "for å", "uten å"], { farger: ["gronn", "gronn", "gronn"], s: 26 }) },
    { t: "**Pass på:** Når to infinitiver står etter hverandre, er det *og* mellom dem: *Jeg liker å synge og danse*. Du liker to ting: synge + danse.", f: setn(["Jeg liker", ["å synge", "gronn"], ["og", "rosa", "pluss"], ["danse", "gronn"], "."]) }
  ],
  oppgave(n, r) {
    const x = r.av(n === 1 ? OGAA.filter(y => !/ble sittende|liker å|skal ut|skal dra/.test(y[0])) : OGAA), hint = "Sett verbene i fortid. Får begge fortidsform, er det *og*.";
    if (n >= 3 && r.sjanse(.3)) { const l = r.trekk(OGAA.filter(y => /\[(å|og)\|/.test(y[0])), 3); return { type: "fyll", sp: "Velg **og** eller **å**.", tekst: l.map(y => y[0]).join("\n"), hint, losning: l.map(ogLos) }; }
    if (n === 5 && r.sjanse(.5)) return flere(r, OGAA, "Hvilke setninger er riktige?", hint);
    return { ...fyll1(r, n, x, { sp: "Skal det være **og** eller **å**?", hint, rett: "Rett feilen i setningen. Tenk på **og** og **å**.", fra: 3 }), losning: ogLos(x) };
  },
  rask: r => { const x = r.av(OGAA.filter(y => hel(y[0]).length < 27 && !/^\[/.test(y[0]))), s = /\[(å|og)/.exec(x[0])[1]; return { q: x[0].replace(/\[[^\]]+\]/, "__"), svar: s, feil: [s === "og" ? "å" : "og", "også"] }; }
});

/* ---------- da / når ----------  1 én gang i fortid, p periode i fortid, g gjentatt i fortid, n nåtid og vane, f framtid */
const DANAAR = R(`
[Da|Når] jeg våknet i dag tidlig, snødde det.|1\n[Da|Når] jeg var sju år, mistet jeg en tann.|p\n[Da|Når] vi kom fram i går kveld, var det mørkt.|1\nJeg ble så glad [da|når] du ringte i går.|1\n[Da|Når] krigen sluttet i 1945, danset folk i gatene.|1\nHun lo høyt [da|når] hun fikk se gaven.|1\n[Da|Når] bestefar var liten, fantes det ikke mobiler.|p
Husker du [da|når] vi møttes første gang?|1\nVi bodde i Bodø [da|når] søsteren min ble født.|1\n[Da|Når] strømmen gikk på mandag, tente vi lys.|1\nHan falt [da|når] han svingte inn i gata i går.|1\n[Da|Når] filmen var slutt i går, gikk vi hjem.|1\n[Da|Når] jeg begynte i første klasse, kunne jeg ikke lese.|1
I natt ringte telefonen [da|når] jeg nettopp hadde sovnet.|1\n[Da|Når] laget vant finalen i fjor, gråt treneren.|1\n[Da|Når] vi flyttet hit for to år siden, kjente jeg ingen.|1\nValpen var åtte uker [da|når] vi hentet den.|1\n[Da|Når] mor var ung, bodde hun i Vadsø.|p\n[Da|Når] skipet gikk ned i 1912, var natta iskald.|1\nI går satt vi i bilen [da|når] det begynte å hagle.|1
[Når|Da] jeg blir stor, vil jeg bli pilot.|f\nRing meg [når|da] du kommer fram!|f\n[Når|Da] det regner, blir gresset vått.|n\nVi drar [når|da] alle er klare.|f\n[Når|Da] ferien begynner, skal vi til Kragerø.|f\nVi fikk alltid vafler [når|da] vi besøkte farmor.|g\n[Når|Da] klokka ringer, må dere gå inn.|n
Jeg pleier å lese [når|da] jeg har lagt meg.|n\n[Når|Da] hunden er sulten, henter den matskåla.|n\nKan du si fra [når|da] du er ferdig?|f\n[Når|Da] isen er trygg, går vi på skøyter.|n\nBestefar sang alltid [når|da] han vasket opp.|g\nHva skal du gjøre [når|da] skoleåret er over?|f\n[Når|Da] vannet koker, har du i pastaen.|n
Vi ringte ofte hverandre [når|da] vi kjedet oss.|g\n[Når|Da] jeg er syk, får jeg te med honning.|n\nLyset slår seg på [når|da] du åpner døra.|n\n[Når|Da] du har spist, kan du gå ut.|f\n[Når|Da] det snør, blir alt så stille.|n\nHver morgen [når|da] bussen kom, vinket sjåføren.|g\nHun var alltid nervøs [når|da] hun skulle fly.|g`);
const DNREGEL = { 1: "Det skjedde **én gang** i fortida. *Den gang da.*", p: "Det var **én sammenhengende periode** i fortida. *Den gang da.*", g: "Det skjedde **mange ganger** i fortida. *Hver gang når.*", n: "Det skjer nå, eller hver gang. Da bruker vi alltid *når*.", f: "Det har ikke skjedd ennå. Om framtida bruker vi alltid *når*." };
ferdighet({
  id: "s6-da-naar", fag: "skriving", trinn: 6, kap: "Rettskriving", navn: "Da eller når", ikon: "🕰️", om: "Den gang da, hver gang når.",
  forklar: () => [
    { t: "Regelen er gammel og god: **Den gang da, hver gang når.**", f: F.brikker(["den gang", "da"], { farger: ["graa", "bla"], s: 26 }) + F.brikker(["hver gang", "når"], { farger: ["graa", "rod"], s: 26 }) },
    { t: "{bla:Da} bruker vi om noe som skjedde **én gang i fortida**, eller om én periode: *Da jeg var sju …* Du var sju bare én gang.", f: tidslinje([[25, "da jeg var sju", "bla", "over"]]) },
    { t: "{rod:Når} bruker vi om noe som skjedde **mange ganger** i fortida: *Vi fikk vafler når vi besøkte farmor.*", f: tidslinje([[12, "når", "rod", "over"], [28, "når", "rod", "over"], [44, "når", "rod", "over"], [60, "når", "rod", "over"]]) },
    { t: "Om **nåtid** og **framtid** er det alltid *når*: *Når jeg blir stor …*", f: tidslinje([[70, "når det regner", "rod", "over"], [96, "når jeg blir stor", "rod", "under"]]) },
    { t: "**Slik gjør du:** Se på verbet etter ordet. Er det fortid? Hvis nei: *når*. Hvis ja: Skjedde det én gang (*da*) eller mange ganger (*når*)?", f: bokser([["Er det fortid?", "Nei → **når**", "rod"], ["Ja: Én gang?", "Ja → **da**", "bla"], ["Mange ganger?", "Ja → **når**", "rod"]]) }
  ],
  oppgave(n, r) {
    const x = r.av(DANAAR.filter(y => n > 2 || "1f".includes(y[1]) || n === 2 && y[1] !== "g")), los = y => ({ t: DNREGEL[y[1]], f: setn([hel(y[0])], { s: 18 }) }), hint = "Skjedde det én gang i fortida? Da er det *da*.";
    if (n >= 2 && r.sjanse(.25)) { const l = [...r.trekk(DANAAR.filter(y => "1p".includes(y[1])), 2), ...r.trekk(DANAAR.filter(y => "nfg".includes(y[1])), 2)]; return { type: "sorter", sp: "Hvilket ord mangler?", kurver: ["da", "når"], ting: l.map(y => [y[0].replace(/\[[^\]]+\]/, "___"), "1p".includes(y[1]) ? 0 : 1]), hint, losning: l.map(los) }; }
    if (n >= 4 && r.sjanse(.35)) return flere(r, DANAAR.map(y => [y[0], DNREGEL[y[1]]]), "Hvilke setninger er riktige?", hint);
    return { ...fyll1(r, n, x, { sp: "Skal det være **da** eller **når**?", hint, rett: "Rett feilen i setningen. Tenk på **da** og **når**.", fra: 3 }), losning: los(x) };
  },
  rask: r => { const [q, svar] = r.av([["__ jeg var sju", "da"], ["__ jeg blir stor", "når"], ["__ det regner", "når"], ["__ krigen sluttet", "da"], ["Ring __ du er klar", "når"], ["__ mor var liten", "da"], ["__ jeg våknet i dag", "da"], ["Alltid __ vi var der", "når"], ["Den gang __", "da"], ["Hver gang __", "når"], ["__ ferien begynner", "når"], ["__ hun fylte ti i går", "da"], ["__ du har spist", "når"], ["__ vi flyttet i fjor", "da"], ["Hver dag __ vi spiste", "når"], ["__ båten sank i 1912", "da"]]); return { q, svar, feil: [svar === "da" ? "når" : "da", "som"] }; }
});

/* ---------- Leddsetning først ----------  leddsetning | resten med verbalet først | resten med subjektet først */
const LEDDS = R(`
Når jeg blir stor|skal jeg kjøre lastebil|Jeg skal kjøre lastebil\nHvis det regner i morgen|blir vi hjemme|Vi blir hjemme\nDa klokka ringte|løp alle ut|Alle løp ut\nFordi bussen var full|måtte vi gå|Vi måtte gå\nMens far lagde mat|dekket vi bordet|Vi dekket bordet\nFør du går ut|må du kle på deg|Du må kle på deg\nEtter at vi hadde spist|spilte vi kort|Vi spilte kort
Selv om det var kaldt|badet hun i sjøen|Hun badet i sjøen\nNår du er ferdig|kan du lese litt|Du kan lese litt\nHvis du vil|kan du få låne boka mi|Du kan få låne boka mi\nSiden det er fredag|skal vi lage pizza|Vi skal lage pizza\nDa månen kom fram|så vi stien|Vi så stien\nNår postbilen kommer|bjeffer hunden|Hunden bjeffer\nMens barna sov|pakket vi gavene|Vi pakket gavene
Før sola sto opp|var fiskerne på sjøen|Fiskerne var på sjøen\nHvis alle hjelper til|blir vi fort ferdige|Vi blir fort ferdige\nSelv om han var redd|hoppet han fra tieren|Han hoppet fra tieren\nDa vi åpnet døra|sprang katten ut|Katten sprang ut\nSiden læreren var syk|fikk vi vikar|Vi fikk vikar\nNår snøen smelter|kommer hestehoven fram|Hestehoven kommer fram
Etter at toget hadde gått|ble stasjonen helt stille|Stasjonen ble helt stille\nHvis du roper høyt|får du ekko|Du får ekko\nFordi hun trente hver dag|ble hun veldig sterk|Hun ble veldig sterk\nMens vi ventet på bussen|begynte det å snø|Det begynte å snø\nDa lyset gikk|fant mor en lommelykt|Mor fant en lommelykt\nDersom isen er tynn|må vi holde oss på land|Vi må holde oss på land
Hvis telefonen ringer|må du svare|Du må svare\nFør filmen begynner|kjøper vi popkorn|Vi kjøper popkorn\nNår høsten kommer|blir bladene gule|Bladene blir gule\nDa ulven ulte|la hesten på sprang|Hesten la på sprang\nSiden vi har god tid|kan vi ta en omvei|Vi kan ta en omvei\nEtter at regnet ga seg|kom sola fram|Sola kom fram`).map(([a, b, c]) => ({ a, b, c, s: `${a}, ${b}.`, bak: `${c} ${liten(a)}.`, sub: /^(Etter at|Selv om|\S+)/.exec(a)[1] }));
const lsLos = x => [{ t: `**${x.a}** er en leddsetning. Den begynner med *${liten(x.sub)}* og kan ikke stå alene.`, f: setn([[x.a, "oransje", "leddsetning"], K, [x.b + ".", "bla", "resten"]]) }, { t: "Når leddsetningen står først, setter vi komma etter den." }];
ferdighet({
  id: "s6-leddsetning-komma", fag: "skriving", trinn: 6, kap: "Rettskriving", navn: "Leddsetning og komma", ikon: "✂️", om: "Komma når leddsetningen står først.",
  forklar: () => [
    { t: "En **leddsetning** (også kalt bisetning) er en setning som ikke kan stå alene. *Når jeg blir stor …* Du venter på resten!", f: boble("🧒🏾", "Når jeg blir stor …") + boble("😕", "Ja? Hva da?", 1.4) },
    { t: "Leddsetninger begynner ofte med en **subjunksjon**: *når, da, hvis, fordi, mens, før, siden, selv om, etter at*.", f: F.brikker(["når", "da", "hvis", "mens"], { s: 26 }) },
    { t: "**Regel:** Står leddsetningen **først**, skal det være komma etter den. Kommaet kommer rett før verbet i resten av setningen.", f: setn([["Når jeg blir stor", "oransje", "leddsetning"], K, [["skal", "jeg kjøre lastebil."].join(" "), "bla", "resten"]]) },
    { t: "**Triks:** Finn stedet der to verb nesten møtes: *… det **regner**, **blir** vi hjemme*. Mellom dem skal kommaet stå.", f: setn(["Hvis det", ["regner", "rod", "verb"], K, ["blir", "rod", "verb"], "vi hjemme."]) },
    { t: "**Pass på:** Står leddsetningen **sist**, trengs det vanligvis ikke komma.", f: linjer([["Vi blir hjemme", ["hvis det regner", "oransje"], "."]]) }
  ],
  oppgave(n, r) {
    const x = r.av(LEDDS), hint = "Hvor slutter leddsetningen? Se etter stedet der to verb nesten møtes.", t = r.tall();
    if (n === 1 && t < .5 || n === 2 && t < .3) { const f = r.sjanse(.5); return { type: "merk", sp: "Trykk på **leddsetningen**.", biter: f ? [x.a, x.b + "."] : [x.c, liten(x.a) + "."], svar: [f ? 0 : 1], hint: "Hvilken del kan ikke stå alene?", losning: `**${x.a}** begynner med *${liten(x.sub)}* og kan ikke stå alene. Derfor er det leddsetningen.` }; }
    if (n <= 2) return kommaOppg(r, r.av(["merk", "valg"]), x.s, lsLos(x), hint);
    if (n >= 4 && t < .35) return { type: "tekst", sp: `Snu setningen, og begynn med **${x.a}**.\n*${x.bak}*`, svar: x.s, noye: true, tegn: [","], hint: "Verbet skal komme rett etter kommaet.", losning: lsLos(x) };
    if (n === 5 && t < .7) { const l = r.trekk(LEDDS, 5); return { type: "flervalg", sp: "Hvilke setninger **mangler** komma?", riktige: l.slice(0, 2).map(y => utenKomma(y.s)), feil: l.slice(2).map(y => y.bak), hint: "Står leddsetningen først eller sist?", losning: l.slice(0, 2).map(y => lsLos(y)[0]) }; }
    return kommaOppg(r, r.av(n === 3 ? ["merk", "valg", "tekst"] : ["tekst"]), x.s, lsLos(x), hint);
  }
});

/* ---------- Avsnitt ----------  temasetning | støtte | støtte | støtte | utenfor tema */
const AVSN = R(`
Beveren er en dyktig byggmester.|Den feller trær med de sterke framtennene sine.|Av kvister, stein og gjørme lager den demninger.|Demningen gjør vannet dypere, så inngangen til hytta ligger trygt under vann.|Elgen er større enn beveren.
Å spille i band krever samarbeid.|Alle må holde den samme rytmen.|Hvis én spiller for høyt, hører man ikke de andre.|Derfor øver mange band på å lytte til hverandre.|Gitarer kan være dyre.
Vinteren i Finnmark er lang og mørk.|I to måneder kommer ikke sola over horisonten.|Folk bruker lys, refleks og hodelykt for å se og bli sett.|Til gjengjeld kan man ofte se nordlyset danse over himmelen.|I Kristiansand finnes det en dyrepark.
Byen vår har fått et helt nytt bibliotek.|Bygningen har store vinduer og mange krakker å sitte på.|I andre etasje er det et rom der barn kan bygge og eksperimentere.|Man kan låne alt fra bøker til ski og symaskiner.|Rådhuset ligger ved torget.
Oldemor er den tøffeste jeg vet om.|Hun ble født på en gård uten strøm og vei.|Som tolvåring rodde hun alene til butikken.|Selv nå, når hun er nitti, hogger hun sin egen ved.|Bestefar liker å løse kryssord.
Blekkspruten er full av overraskelser.|Den har tre hjerter og blått blod.|Når den blir redd, kan den sprute ut en sky av blekk.|Noen arter kan til og med skifte farge på et øyeblikk.|Krabber går sidelengs.
Det er lurt å kjøpe brukte klær.|Da sparer du penger, for brukt koster mindre enn nytt.|Du sparer også vann og energi som går med til å lage nye plagg.|I tillegg kan du finne klær som ingen andre har.|Sko bør pusses om høsten.
Turen begynte ikke slik vi hadde tenkt.|Først glemte pappa teltet hjemme.|Så punkterte bilen midt på fjellet.|Da vi endelig kom fram, hadde det begynt å regne.|Søsteren min heter Ingrid.
Brød har vært viktig mat i tusenvis av år.|Mel, vann og litt gjær er nok til å lage en deig.|Fordi brød metter godt og er billig, har det holdt liv i mange mennesker.|I nesten alle land finnes det en egen type brød.|Appelsiner vokser på trær.
En god venn er en du kan stole på.|Hun lytter når du har det vanskelig.|Hun sier fra hvis hun synes du gjør noe dumt.|Og hun holder på hemmelighetene dine.|Noen skoler har stor skolegård.
Trærne i byen gjør mer nytte enn mange tror.|De renser lufta og gir skygge på varme dager.|Fugler og insekter får et sted å bo.|I tillegg suger røttene opp regnvann, så det blir færre flommer.|Mange biler er grå eller svarte.
Datamaskiner var svære før i tida.|På 1950-tallet kunne én maskin fylle et helt rom.|Likevel kunne den regne langt saktere enn en mobiltelefon.|Bare store firmaer og universiteter hadde råd til en.|Tastaturet mitt er svart.`);
ferdighet({
  id: "s6-avsnitt", fag: "skriving", trinn: 6, kap: "Tekst", navn: "Avsnitt og temasetning", ikon: "¶", om: "Ett tema i hvert avsnitt.",
  forklar: () => [
    { t: "Et **avsnitt** er noen setninger som handler om *én* ting. Avsnitt gjør teksten lett å lese, for leseren får en pause mellom hvert tema.", f: bokser([["Avsnitt 1", "Hvor beveren bor", "bla"], ["Avsnitt 2", "Hva beveren spiser", "gronn"], ["Avsnitt 3", "Beveren og menneskene", "oransje"]]) },
    { t: "Et godt avsnitt har en **temasetning**. Den forteller hva hele avsnittet handler om, og den står oftest først.", f: bokser([["Temasetning", AVSN[0][0], "rod"]]) },
    { t: "De andre setningene er **støttesetninger**. De forklarer, gir eksempler eller begrunner temasetningen.", f: bokser([["Temasetning", AVSN[0][0], "rod"], ["Støtte", AVSN[0][1], "graa"], ["Støtte", AVSN[0][2], "graa"], ["Støtte", AVSN[0][3], "graa"]]) },
    { t: "**Prøv avsnittet ditt:** Spør om hver setning hører til temaet. Gjør den ikke det, må den ut eller få et eget avsnitt.", f: bokser([["Tema: beveren bygger", "Den feller trær. ✔", "gronn"], ["Passer ikke", AVSN[0][4] + " ✘", "rod"]]) },
    { t: "**Slik lager du nytt avsnitt:** Hopp over en linje, eller begynn på ny linje med innrykk. Vanlig feil: bare å begynne på ny linje midt i et tema.", f: F.brikker(["nytt tema", "→", "nytt avsnitt"], { farger: ["bla", "graa", "gronn"], s: 22 }) }
  ],
  oppgave(n, r) {
    const x = r.av(AVSN), los = { t: "Temasetningen sier hva hele avsnittet handler om. De andre støtter den.", f: bokser([["Temasetning", x[0], "rod"], ["Støtte", x.slice(1, 4).join(" "), "graa"]]) }, t = r.tall();
    if (n <= 2 && t < .5) return V(`Hvilken setning er best som **temasetning** i dette avsnittet?\n*… ${x.slice(1, 4).join(" ")}*`, x[0], ulikt([x[4], ...r.trekk(AVSN.filter(y => y !== x), 2).map(y => y[0])], x[0]), los, { hint: "Hva handler alle setningene om, sett under ett?" });
    if (n <= 3 && t < .8 || t < .3) { const b = x.slice(0, 4), i = r.hel(1, 3); b.splice(i, 0, x[4]); return { type: "merk", sp: "Én setning hører ikke hjemme i avsnittet. Hvilken?", biter: b, svar: [i], hint: "Finn temaet først. Hvilken setning handler om noe annet?", losning: [{ t: `Avsnittet handler om dette: *${x[0]}* Setningen **${x[4]}** handler om noe annet.` }, los] }; }
    if (n >= 3 && t < .7) { const y = r.av(AVSN.filter(z => z !== x)), a = r.hel(3, 4), b = [...x.slice(0, a), ...y.slice(0, 3)]; return { type: "merk", sp: "Her skulle det vært **to avsnitt**. Trykk på setningen der det nye avsnittet skal begynne.", biter: b, svar: [a], hint: "Hvor skifter teksten tema?", losning: `Det nye temaet kommer med setningen **${y[0]}** Den er temasetningen i det andre avsnittet.` }; }
    if (n >= 4 && t < .85) return V(`Hvilken setning støtter denne temasetningen?\n*${x[0]}*`, r.av(x.slice(1, 3)), [x[4], ...r.trekk(AVSN.filter(y => y !== x), 2).map(y => y[2])], los, { hint: "En støttesetning forklarer eller gir et eksempel." });
    return { type: "sorter", sp: "Er setningen en **temasetning** eller en **støttesetning**?", kurver: ["Temasetning", "Støttesetning"], ting: r.trekk(AVSN, 3).flatMap(y => [[y[0], 0], [y[2], 1]]), hint: "Temasetninger er ofte korte og sier noe om hele temaet.", losning: "En temasetning sier noe stort om hele temaet. En støttesetning gir et eksempel eller en detalj, og viser ofte tilbake med ord som *den, de* eller *derfor*." };
  }
});

/* ---------- Bilder i språket ----------  0 sammenligning, 1 metafor, 2 besjeling */
const BILDE = R(`
Han var sterk som en okse.|0|Ordet *som* viser at to ting blir sammenlignet.\nHavet lå blankt som et speil.|0|Havet sammenlignes med et speil, med *som*.\nHun svømmer som en fisk.|0|Ordet *som* viser sammenligningen.\nSnøen var som et mykt teppe over byen.|0|Snøen *var som* et teppe. Det er en sammenligning.\nStemmen hans var som torden.|0|*som* binder sammen stemmen og tordenen.\nBarna sprang rundt som kalver om våren.|0|*som* viser at barna ligner på kalver.\nHuset var stille som en grav.|0|*stille som* viser sammenligningen.\nØynene lyste som to stjerner.|0|*som* binder sammen øyne og stjerner.\nHendene hennes var kalde som is.|0|*kalde som* viser sammenligningen.\nBilen var treg som en skilpadde.|0|*treg som* viser at bilen sammenlignes med en skilpadde.\nTida gikk like sakte som en snegl.|0|*like … som* er en sammenligning.\nByen lignet en maurtue.|0|*lignet* viser at to ting sammenlignes.
Klasserommet var en maurtue.|1|Det står ikke *som*. Klasserommet *er* en maurtue i bildet.\nHun er klassens sol.|1|Ingen *som*: Hun *er* en sol i bildet.\nLivet er en reise.|1|Livet blir kalt noe annet, uten *som*.\nMobilen er hans tredje hånd.|1|Mobilen blir kalt en hånd, uten *som*.\nEt hav av mennesker fylte torget.|1|Menneskemengden blir kalt et hav, uten *som*.\nBroren min er en grisunge ved matbordet.|1|Broren blir kalt en grisunge, uten *som*.\nHun har et hjerte av gull.|1|Hjertet er ikke av gull på ordentlig. Bildet står uten *som*.\nHan er lagets motor.|1|Han blir kalt en motor, uten *som*.\nBiblioteket er en skattkiste.|1|Biblioteket blir kalt en skattkiste, uten *som*.\nEn mur av tåke møtte oss.|1|Tåka blir kalt en mur, uten *som*.\nOrdene hennes var kniver.|1|Ordene blir kalt kniver, uten *som*.\nRommet mitt er en slagmark.|1|Rommet blir kalt en slagmark, uten *som*.
Vinden hvisket i trærne.|2|Vinden får til noe bare mennesker kan: å hviske.\nSola smilte til oss.|2|Sola får til noe bare mennesker kan: å smile.\nDet gamle huset sukket.|2|Huset får en menneskelig egenskap: å sukke.\nHøsten banker på døra.|2|Høsten oppfører seg som et menneske.\nTrærne strakte armene mot himmelen.|2|Trærne får armer, som mennesker.\nBølgene lekte med båten.|2|Bølgene får til noe levende gjør: å leke.\nVekkerklokka skrek at jeg måtte opp.|2|Klokka oppfører seg som et menneske.\nMørket krøp inn gjennom vinduet.|2|Mørket beveger seg som noe levende.\nFjellet våker over bygda.|2|Fjellet passer på, som et menneske.\nIsen klaget under føttene våre.|2|Isen får en menneskelig egenskap: å klage.\nByen sov under snøen.|2|Byen får til noe levende gjør: å sove.\nStillheten satt mellom oss ved bordet.|2|Stillheten sitter, som et menneske.`).map(x => [x[0], +x[1], x[2]]);
const BNAVN = ["Sammenligning", "Metafor", "Besjeling"];
// flat setning | samme ting skildret
const SKILDR = R(`
Det var kaldt.|Pusten ble til hvit røyk, og snøen knirket under skoene.\nHan var redd.|Hjertet hamret, og hendene hans skalv rundt lommelykta.\nHun var glad.|Hun hoppet ned trappa, to trinn om gangen, og nynnet.\nMaten var god.|Duften av nystekt brød fylte kjøkkenet, og smøret smeltet på skiva.\nRommet var rotete.|Sokker hang over lampa, og under senga lå tre tomme skåler.\nDet var mørkt i skogen.|Jeg så ikke min egen hånd, og bak meg knakk en kvist.\nHuset var gammelt.|Malingen flasset av, og hvert trinn i trappa ga fra seg et sukk.\nHan var sint.|Han slengte igjen døra så bildene på veggen hoppet.\nDet var varmt.|Asfalten var myk, og svetten rant i øynene.\nHun var trøtt.|Øynene gled igjen, og boka falt sakte ned på brystet hennes.\nDet blåste.|Paraplyen vrengte seg, og hatten til naboen danset nedover gata.\nStranda var fin.|Varm sand rant mellom tærne, og bølgene slikket mot land.`);
ferdighet({
  id: "s6-skildring", fag: "skriving", trinn: 6, kap: "Tekst", navn: "Skildring og bilder i språket", ikon: "🎨", om: "Sammenligning, metafor og besjeling.",
  forklar: () => [
    { t: "Å **skildre** er å male med ord. Leseren skal se, høre, lukte og kjenne det du skriver om. I stedet for å si at det var kaldt, *viser* du det.", f: setn([X("Det var kaldt.", SKILDR[0][1])]) },
    { t: "Bruk **sansene**: Hva ser du? Hva hører du? Hva lukter det? Hvordan kjennes det?", f: bokser([["👀 Se", "Pusten ble til hvit røyk", "bla"], ["👂 Høre", "Snøen knirket under skoene", "gronn"], ["✋ Kjenne", "Kulda nappet i kinnene", "oransje"]]) },
    { t: "En **sammenligning** sier at noe *ligner* på noe annet. Du kjenner den igjen på ordet **som**.", f: setn(["Havet lå blankt", ["som", "rod"], "et speil."]) },
    { t: "En **metafor** er et bilde *uten* «som». Vi sier at noe *er* noe annet.", f: linjer([["Klasserommet var", X("som en maurtue", "en maurtue"), "."]]) },
    { t: "**Besjeling** er å gi ting og natur menneskelige egenskaper: *Vinden hvisket.* Vinden kan jo ikke hviske, men vi skjønner hvordan det hørtes ut.", f: boble("🌲", "Hysj …") + setn(["Vinden", ["hvisket", "lilla", "besjeling"], "i trærne."], { d: .8 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse(n < 3 ? .35 : .2)) { const x = r.av(SKILDR), a = r.trekk(SKILDR.filter(y => y !== x), 2); return V(`Hvilken setning **viser** det samme med bilder og sanser?\n*${x[0]}*`, x[1], a.map(y => y[1]), `Setningen sier ikke rett ut at *${x[0].toLowerCase().replace(".", "")}*, men vi skjønner det av det vi ser og hører.`, { hint: "Hva ville du sett, hørt eller kjent?" }); }
    return klass(r, n, BILDE, BNAVN, { grupper: n === 1 ? [0, 2] : [0, 1, 2], sp: x => `Hva slags språklig bilde er dette?\n*${x}*`, hint: "Står det *som*? Da er det en sammenligning. Oppfører en ting seg som et menneske? Da er det besjeling." });
  }
});

const SJ6 = ["Jeg har brukt minst to sanser", "Jeg har med minst én sammenligning eller et annet språklig bilde", "Jeg viser i stedet for bare å si at noe er fint eller skummelt", "Teksten er delt i avsnitt", "Verbene står i samme tid hele veien"];
const FRI6 = R(`
Skildre et **kjøkken** der noen lager mat. Hva ser, hører og lukter du?|Kjelen putrer og hvisker på komfyren. Duften av kanel og varmt smør legger seg over hele rommet som et teppe.\\n\\nVed benken står bestefar med mel helt opp til albuene. Kjevlen dunker mot bordet, og deigen vokser under hendene hans. På vinduet har dampen tegnet en grå gardin.\\n\\nJeg stjeler en bit rå deig. Den er kald og søt.
Skildre en **skog om natta**.|Mørket har spist opp stien. Jeg går med hendene foran meg og kjenner våte grener mot kinnene.\\n\\nEt sted til venstre knekker en kvist. Jeg stopper. Hjertet slår så høyt at hele skogen må høre det. Lufta lukter jord og gammelt regn.\\n\\nSå kommer månen fram bak en sky, og trærne får ansikter igjen.
Skildre en **strand** på en dag da det nesten ikke er folk der.|Stranda ligger tom som en tallerken etter middag. Bølgene ruller inn, trekker pusten og ruller ut igjen.\\n\\nDet lukter tang og salt. En måke spankulerer langs vannkanten som om den eier hele stedet. Sanden er kald og hard under føttene.\\n\\nLangt ute glir en båt forbi uten en lyd.
Skildre et **klasserom** rett før ferien begynner.|Klasserommet er en bikube. Stoler skraper, sekker smeller igjen, og noen ler så høyt at vinduene dirrer.\\n\\nSola ligger i en stripe over pultene og lyser på støvet i lufta. Viseren på klokka kryper framover. Det lukter appelsin og tusj.\\n\\nSå ringer det, og bikuben tømmer seg på et øyeblikk.
Skildre en **person** du kjenner eller finner på. Vis hvordan personen er, uten å si det rett ut.|Tante Rut kommer aldri stille inn i et rom. Først hører du armbåndene, så latteren.\\n\\nHun har alltid peppermynte i lomma og maling på skoene. Når hun forteller, danser hendene i lufta som to fugler.\\n\\nMen når du er lei deg, blir de hendene helt rolige. Da legger hun dem rundt koppen sin og bare venter.
Skildre et **uvær**.|Først blir alt gult og stille. Fuglene slutter å synge.\\n\\nSå kommer vinden og river i trærne som en sint hund i et tau. Regnet slår mot taket. Et lyn deler himmelen i to, og jeg teller: én, to, tre. Smellet får tallerkenene i skapet til å skjelve.\\n\\nVi sitter tett sammen på sofaen, og ingen sier noe.
Skildre en **by eller et tettsted** tidlig om morgenen.|Byen gjesper. Et og et vindu tennes, gult mot det blå.\\n\\nFra bakeriet siver lukten av ferske rundstykker ut på fortauet. En feiebil brummer forbi. Skoene mine klapper så høyt mot steinene at jeg nesten blir flau.\\n\\nPå hjørnet står en katt og ser på meg, som om jeg er den som har kommet for sent.
Skildre følelsen av å **vente på noe** du gleder eller gruer deg til.|Viserne på klokka har frosset fast. Jeg har sett på dem i en time, og det har gått fire minutter.\\n\\nMagen er full av små, rare insekter. Jeg hører hver bil lenge før den svinger inn i gata vår. Ikke den. Ikke den heller.\\n\\nSå knaser det i grusen, og alle insektene flyr opp på en gang.
Skildre et **gammelt hus** ingen bor i lenger.|Huset står og heller seg mot vinden, trøtt etter hundre vintre. Malingen flasser av som bark.\\n\\nInne lukter det støv og våt ull. En kopp står igjen på bordet, med en brun ring i bunnen. Trappa klager når jeg setter foten på den.\\n\\nEt sted over meg smeller en dør, enda det ikke blåser.
Skildre en **kamp eller konkurranse** sekund for sekund.|Startblokka er ru under tærne. Jeg hører bare min egen pust.\\n\\nPang! Vannet slår mot meg som en vegg av glass. Armene hogger, beina pisker, og alt er blått og bobler. Lungene brenner.\\n\\nFingrene treffer kanten. Jeg river av meg brillene og leter etter navnet mitt på tavla.`).map(x => ({ sp: x[0], eks: x[1].replace(/\\n/g, "\n"), min: 40, sjekk: SJ6 }));
ferdighet({
  id: "s6-skriv", fag: "skriving", trinn: 6, kap: "Tekst", navn: "Skriv en skildring", ikon: "✍️", om: "Få leseren til å se, høre og lukte.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "I en skildring skjer det ikke så mye. Du **stopper tida** og lar leseren se seg rundt.", f: bokser([["Fortelling", "Så gikk vi inn, og så spiste vi.", "graa"], ["Skildring", "Døra knirket. Det luktet kanel.", "gronn"]]) },
    { t: "Lukk øynene og vær på stedet. Skriv ned ett stikkord for hver sans før du begynner.", f: F.tabell([["Sans", "Stikkord"], ["Se", "damp på vinduet"], ["Høre", "kjelen putrer"], ["Lukte", "kanel"], ["Kjenne", "mel på hendene"]]) },
    { t: "Velg **sterke verb**. *Kjelen putrer* er bedre enn *kjelen er varm*. Bytt ut *er* og *var* der du kan.", f: linjer([[X("Vinden var sterk.", "Vinden rev i trærne.")], [X("Han gikk fort.", "Han pilte av gårde.")]]) },
    { t: "Ta med **ett eller to språklige bilder**, ikke ti. Ett godt bilde virker sterkere enn mange.", f: setn(["Duften la seg over rommet", ["som et teppe", "lilla", "sammenligning"], "."]) }
  ],
  oppgave: (n, r) => fri(r, n, FRI6)
});

/* ---------- Nynorsk 1 ----------  bokmål | nynorsk (flere former med /) */
const NN1 = R(`
jeg|eg\nhun|ho\nikke|ikkje\nhva|kva\nhvem|kven\nhvorfor|kvifor\nhvordan|korleis\nnoe|noko\nmye|mykje\nfra|frå\nbare|berre\nhjem|heim\nhjemme|heime\nhennes|hennar\nselv|sjølv\nmer|meir\nsammen|saman\nuke|veke\ngang|gong\nøye|auge/auga\ngutt|gut\nmorgen|morgon\nen|ein/ei\net|eit\nå være|å vere/å vera\nå kjøre|å køyre/å køyra\nå si|å seie/å seia\nå gjøre|å gjere/å gjera\nå komme|å kome/å koma/å komme/å komma\nhvilken|kva for ein/kva for ei\nannerledes|annleis`).map(([b, n]) => ({ b, n: n.split("/") }));
const NN1S = R(`
[Eg|Jeg] heiter Ola.|*jeg* er *eg* på nynorsk.\n[Ho|Hun] bur i Førde.|*hun* er *ho* på nynorsk.\nEg veit [ikkje|ikke].|*ikke* er *ikkje* på nynorsk.\n[Kva|Hva] heiter du?|Mange spørreord har *kv* der bokmål har *hv*: *kva*.\n[Kven|Hvem] er det?|*hvem* er *kven* på nynorsk.\n[Dei|De] spelar fotball kvar dag.|Når vi snakker om flere andre, skriver vi *dei*.\nVil du ha [noko|noe] å drikke?|*noe* er *noko* på nynorsk.\n[Kvifor|Hvorfor] græt du?|*hvorfor* er *kvifor* på nynorsk.\n[Korleis|Hvordan] har du det?|*hvordan* er *korleis* på nynorsk.\nVi reiser [heim|hjem] i morgon.|*hjem* er *heim* på nynorsk.\nEr mor di [heime|hjemme]?|*hjemme* er *heime* på nynorsk.\nEg kjem [frå|fra] Voss.|*fra* er *frå* på nynorsk.\nDet er [berre|bare] tre att.|*bare* er *berre* på nynorsk.\nKatten er [ein|en] flink jeger.|*en* er *ein* på nynorsk.\nDei har [eit|et] raudt hus.|*et* er *eit* på nynorsk.\nHan har så [mykje|mye] å gjere.|*mye* er *mykje* på nynorsk.\nHo gjorde det [sjølv|selv].|*selv* er *sjølv* på nynorsk.\nVi syng [saman|sammen].|*sammen* er *saman* på nynorsk.\nHar du sett boka [hennar|hennes]?|*hennes* er *hennar* på nynorsk.\nBussen har [ikkje|ikke] kome.|*ikke* er *ikkje* på nynorsk.\n[Kvar|Hvor] bur du?|*hvor* er *kvar* på nynorsk når vi spør etter et sted.`);
// bokmål | nynorsk delt med / | feller
const NN1B = R(`
Jeg vet ikke.|Eg/veit/ikkje.|Jeg/vet/ikke.\nHva heter hun?|Kva/heiter/ho?|Hva/hun?/heter\nHvem er det?|Kven/er/det?|Hvem/Hva\nDe bor her.|Dei/bur/her.|De/bor\nJeg kommer fra Molde.|Eg/kjem/frå/Molde.|Jeg/kommer/fra\nHun er hjemme.|Ho/er/heime.|Hun/hjemme.\nHvor bor du?|Kvar/bur/du?|Hvor/bor\nJeg har en hund.|Eg/har/ein/hund.|Jeg/en\nHvorfor ler de?|Kvifor/ler/dei?|Hvorfor/de?\nVi går hjem sammen.|Vi/går/heim/saman.|hjem/sammen.\nDe har et stort hus.|Dei/har/eit/stort/hus.|De/et\nJeg liker ikke fisk.|Eg/liker/ikkje/fisk.|Jeg/ikke\nHun leser mye.|Ho/les/mykje.|Hun/leser/mye.\nHva gjør han?|Kva/gjer/han?|Hva/gjør`).map(x => ({ b: x[0], n: x[1].split("/"), f: x[2].split("/") }));
const NNM = "Bokmålsformen er **{b}**. På nynorsk er det **{n}**.", nnf = x => pilord(`${x.b}`, `{gronn:${x.n[0]}}`);
ferdighet({
  id: "s6-nynorsk-1", fag: "skriving", trinn: 6, kap: "Nynorsk", navn: "Nynorsk 1: småordene", ikon: "eg", om: "Eg, ikkje, kva, kven, ho og dei.",
  forklar: () => [
    { t: "Norsk har to skriftspråk som er **like mye verdt**: bokmål og nynorsk. De ligner så mye at du kan lese begge. Lærer du de vanligste småordene, er du godt i gang.", f: linjer([[["Jeg vet ikke.", "bla", "bokmål"]], [["Eg veit ikkje.", "gronn", "nynorsk"]]], { p: 1 }) },
    { t: "**Pronomen:** *jeg* blir **eg**, *hun* blir **ho**, og *de* blir **dei**. *Du, han* og *vi* er like.", f: F.tabell([["Bokmål", "Nynorsk"], ["jeg", "{gronn:eg}"], ["hun", "{gronn:ho}"], ["de", "{gronn:dei}"], ["du, han, vi", "du, han, vi"]]) },
    { t: "**Spørreord:** Der bokmål har *hv*, har nynorsk ofte **kv**: *hva – kva, hvem – kven, hvorfor – kvifor*. Men *hvordan* blir **korleis**.", f: linjer([[["{rod:hv}a", "bla"], "→", ["{rod:kv}a", "gronn"]], [["{rod:hv}em", "bla"], "→", ["{rod:kv}en", "gronn"]], [["hvordan", "bla"], "→", ["korleis", "gronn"]]]) },
    { t: "**Andre vanlige småord:** *ikke – ikkje, noe – noko, mye – mykje, bare – berre, fra – frå, hjem – heim*.", f: F.tabell([["Bokmål", "Nynorsk"], ["ikke", "{gronn:ikkje}"], ["noe", "{gronn:noko}"], ["mye", "{gronn:mykje}"], ["bare", "{gronn:berre}"], ["fra", "{gronn:frå}"]]) },
    { t: "**Vanlig feil:** å bruke *de* når du mener flere andre. På nynorsk heter det **dei**: *Dei bur i Bergen.* (*De* på nynorsk betyr *dere*.)", f: setn([X("De", "Dei"), "bur i Bergen."]) }
  ],
  oppgave(n, r) {
    const x = r.av(NN1), los = { t: NNM.replace("{b}", x.b).replace("{n}", x.n.join("** eller **")), f: nnf(x) };
    if (n === 1 && r.sjanse(.5) || n === 2 && r.sjanse(.2)) return V(`Hva heter **${x.b}** på nynorsk?`, x.n[0], [...andre(r, NN1.filter(y => /^å/.test(y.b) === /^å/.test(x.b)).map(y => y.n[0]), x.n[0], 3)], los, { hint: "Tenk på hvordan ordet kan se ut med *kv, kj* eller *au*." });
    if (n <= 2 && r.sjanse(.5)) { const l = r.trekk(NN1, n + 3); return { type: "par", sp: "Finn parene: bokmål og nynorsk.", par: l.map(y => [y.b, y.n[0]]), hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell([["Bokmål", "Nynorsk"], ...l.map(y => [y.b, y.n[0]])]) } }; }
    if (n <= 3 && r.sjanse(.6)) { const y = r.av(NN1S); return { type: "fyll", sp: "Velg det nynorske ordet.", tekst: y[0], hint: "Ett av ordene er bokmål.", losning: y[1] }; }
    if (n === 3 || n === 4 && r.sjanse(.5)) return { type: "tekst", sp: `Skriv **${x.b}** på nynorsk.`, svar: x.n, haand: false, hint: `Ordet begynner på **${x.n[0].replace(/^å /, "")[0]}**.`, losning: los };
    if (n === 5 && r.sjanse(.5)) { const y = r.av(NN1S); return { type: "tekst", sp: "Ett ord er på bokmål. Skriv hele setningen på nynorsk.", start: gal(y[0]), svar: hel(y[0]), noye: true, hint: "Resten av setningen er riktig nynorsk.", losning: y[1] }; }
    const y = r.av(NN1B); return { type: "bygg", sp: `Skriv på nynorsk: **${y.b}**`, svar: y.n, ekstra: y.f, skille: " ", hint: "Noen av brikkene er på bokmål. Ikke bruk dem.", losning: { t: "Slik blir setningen på nynorsk:", f: linjer([[y.b], [[y.n.join(" "), "gronn"]]]) } };
  },
  rask: r => { const x = r.av(NN1.filter(y => y.n[0].length < 14)); return { q: x.b, svar: x.n[0], feil: [x.b, ...andre(r, NN1.filter(y => /^å/.test(y.b) === /^å/.test(x.b)).map(y => y.n[0]), x.n[0], 2)] }; }
});

/* ---------- Sin, hans, hennes, deres ----------  setning med [riktig|feil] | hvorfor */
const SINR = { s: "**Sin/si/sitt/sine** peker tilbake på **subjektet i samme setning**. Eieren er den som gjør noe.", h: "Eieren er **en annen** enn subjektet. Da bruker vi *hans, hennes* eller *deres*.", i: "Ordet står **i selve subjektet**. Der kan vi aldri bruke *sin*." };
const SINB = R(`
Emma vasket sykkelen [sin|hennes]. Den var hennes egen.|s\nAmir lånte sykkelen til Jo. Så kjørte Amir på sykkelen [hans|sin].|h\nJonas og broren [hans|sin] fisker i elva.|i\nPiloten sjekket flyet [sitt|hans] før start.|s\nLaget feiret seieren [sin|deres] i garderoben.|s\nMina besøkte Ida og klappet hunden [hennes|sin]. Det var Idas hund.|h\nKokken og lærlingen [hans|sin] lager suppe.|i\nTrommeslageren mistet stikkene [sine|hans] på scenen.|s
Astronauten ringte familien [sin|hennes] fra romstasjonen.|s\nPer ropte på Ali. Per hadde funnet lua [hans|sin].|h\nHun og søstera [hennes|si] bygger en robot.|i\nKeeperen tok av seg hanskene [sine|hans].|s\nDe pakket ut av teltet [sitt|deres] og gikk videre.|s\nVi møtte tvillingene og hunden [deres|sin].|h\nFotografen og kameraet [hennes|sitt] havnet i vannet.|i\nBøndene slapp ut sauene [sine|deres] i mai.|s
Oskar vant løpet, og treneren [hans|sin] jublet.|i\nLæreren ga Sara boka [hennes|si]. Sara hadde glemt den.|h\nSkiløperen smurte skiene [sine|hans] selv.|s\nHunden gjemte beinet [sitt|dets] bak skjulet.|s\nTuva hjalp naboen med å male huset [hans|sitt]. Naboen var glad for hjelpen.|h\nForfatteren skriver om barndommen [sin|hennes].|s\nIben og bestemor [hennes|si] spiller sjakk.|i\nPolitiet fant tyven og bilen [hans|sin].|h
Bandet fikk instrumentene [sine|deres] tilbake etter turen.|s\nKongen og dronninga [hans|si] vinket.|i`.replace("De pakket ut av teltet [sitt|deres] og gikk videre.", "De pakket sammen teltet [sitt|deres] og gikk videre.")).map(x => [x[0], SINR[x[1]], "shi".indexOf(x[1])]);
const SINT = ["Eieren er subjektet: *sin*", "Eieren er en annen: *hans/hennes/deres*"];
const SINK = R(`sykkel|sin|en\nhus|sitt|et\nsko|sine|flere\nhund|sin|en\nkart|sitt|et\nski|sine|flere\ngitar|sin|en\ntelt|sitt|et\nvenner|sine|flere\nlag|sitt|et\nrekord|sin|en\nbriller|sine|flere\nrom|sitt|et\nplan|sin|en\nstemme|sin|en\nbøker|sine|flere`);
const SINNAVN = ["Hun leter etter", "Han viste oss", "Laget var stolt av", "De snakket om", "Naboen ryddet"];
ferdighet({
  id: "s6-pronomen", fag: "skriving", trinn: 6, kap: "Grammatikk", navn: "Sin, hans eller hennes", ikon: "sin", om: "Hvem eier hva? Ett lite ord avgjør.",
  forklar: () => [
    { t: "Hvem sin sykkel er det? *Amir lånte **sin** sykkel* og *Amir lånte **hans** sykkel* betyr to helt ulike ting.", f: bokser([["Amir lånte sykkelen sin.", "Sykkelen er Amirs egen.", "gronn"], ["Amir lånte sykkelen hans.", "Sykkelen tilhører en annen, for eksempel Jo.", "oransje"]]) },
    { t: "**Sin** peker tilbake på **subjektet** i samme setning, den som gjør noe.", f: setn([["Piloten", "bla", "subjekt"], "sjekket flyet", ["sitt", "gronn", "pilotens"], "."]) },
    { t: "Ordet retter seg etter **tingen**, ikke etter eieren: *sykkelen sin, huset sitt, skoene sine*.", f: F.tabell([["en", "et", "flere"], ["sykkelen {gronn:sin}", "huset {gronn:sitt}", "skoene {gronn:sine}"]]) },
    { t: "**Vanlig feil:** *Jonas og broren sin fisker.* Her er broren selv en del av subjektet. Da må det være *broren **hans***.", f: setn([["Jonas og broren", "bla", "subjekt"], X("sin", "hans"), "fisker i elva."]) },
    { t: "**Test:** Kan du sette inn ordet *egen*? *Piloten sjekket sitt **eget** fly.* Går det, er det riktig med *sin, sitt* eller *sine*.", f: setn(["Emma vasket", ["sin egen", "gronn"], "sykkel."]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hvem eier tingen? Er det den som gjør noe i setningen?";
    if (n === 1 && t < .45) { const x = r.av(SINK), p = r.av(SINNAVN); return V(`Hvilket ord passer?\n${p} ___ egne${x[2] === "en" ? " **" : " **"}${x[0]}**`.replace(" egne", ""), x[1], ulikt(["sin", "sitt", "sine"], x[1]), `Det er ${x[2] === "flere" ? "flere ting" : `**${x[2]}** ${x[0]}`}. Da heter det *${x[1]}*.`, { hint: "Er det *en*, *et* eller flere?" }); }
    if (n <= 2 && t < (n === 1 ? .7 : .4)) { const l = jevnt(r, SINB, 2, [0, 1], 3), kort = x => hel(x[0]); return { type: "sorter", sp: "Hvem er eieren?", kurver: SINT, ting: l.map(x => [kort(x), x[2]]), hint, losning: l.map(x => ({ t: `*${kort(x)}*\n${x[1]}` })).slice(0, 4) }; }
    if (n <= 2) return fyll1(r, n, r.av(SINB.filter(x => n > 1 || x[2] !== 2)), { hint });
    if (n === 3 && t < .3) { const x = r.av(SINB.filter(y => y[2] === 2)); return V(`Hvorfor er det riktig å skrive **${rettOrd(x[0])}** her?\n*${hel(x[0])}*`, "Ordet er en del av subjektet", ["Eieren er subjektet i setningen", "Det handler om mer enn én ting"], { t: x[1], f: visHel(x[0]) }, { hint: "Finn verbalet, og spør hvem som gjør det." }); }
    if (n === 4 && t < .3 || n === 5 && t < .35) return finnFeil(r, SINB.filter(x => !/deres\|/.test(x[0])), 2, 1, { sp: "Trykk på de to eierordene som er **feil**.", hint: "Let etter *sin, hans, hennes* og de andre eierordene." });
    if (n >= 4 && t < .55) return flere(r, SINB, "Hvilke setninger er riktige?", "Se på hvem som eier, og på om ordet står i subjektet.");
    return fyll1(r, n, r.av(SINB.filter(x => n < 5 || x[2])), { hint, rett: "Eierordet er feil. Rett det." });
  },
  rask: r => { const x = r.av(SINB); return { q: x[0].replace(/\[[^\]]+\]/, "___"), svar: rettOrd(x[0]), feil: [galOrd(x[0])] }; }
});

/* ---------- Varier setningsstarten ----------  ledd med | : subjekt | verbal | resten uten adverbial | adverbial */
const VSTART = R(`
vi|slo opp|teltet|etter en lang dag\nhun|fant|et fossil|bak steinen\nMina|spiller|trommer|hver torsdag\nroboten|stoppet||plutselig\nlaget|vant|finalen|i ekstraomgangene\nforskerne|oppdaget|en ny art|i 2019\nelva|fryser||om vinteren\nbandet|øver||i den gamle garasjen\nJonas|lager|taco|på fredager\nkatta|lå||under trappa
dykkerne|så|et vrak|på tretti meters dyp\nhan|glemte|passordet|til slutt\nraketten|forsvant||etter to minutter\nde|bygde|en flåte|ved vannet\nIda|skrev|sangen|på én kveld\npublikum|jublet||etter siste låt\nbestefar|reparerer|sykler|i kjelleren\ntoget|sto||i tunnelen`).map(([s, v, o, a]) => ({ s, v, o, a }));
const vsA = x => `${stor(x.s)} ${x.v}${x.o ? " " + x.o : ""} ${x.a}.`, vsDel = x => x.v.split(" "), vsB = x => `${stor(x.a)} ${vsDel(x)[0]} ${x.s}${vsDel(x)[1] ? " " + vsDel(x)[1] : ""}${x.o ? " " + x.o : ""}.`, vsF = x => `${stor(x.a)} ${x.s} ${x.v}${x.o ? " " + x.o : ""}.`;
const visV2 = x => linjer([[[stor(x.s), "bla", "1"], [x.v, "rod", "2"], x.o, [x.a, "oransje"], "."].filter(Boolean), [[stor(x.a), "oransje", "1"], [vsDel(x)[0], "rod", "2"], [x.s, "bla"], [vsDel(x)[1], x.o].filter(Boolean).join(" "), "."].filter(Boolean)]);
const VARIER = R(`
Vi pakket sekkene. Vi tok bussen. Vi gikk til toppen.|Vi pakket sekkene. Så tok vi bussen. Etter to timer sto vi på toppen.\nJeg våknet. Jeg hørte en lyd. Jeg gikk til vinduet.|Jeg våknet. Utenfor hørte jeg en lyd. Forsiktig gikk jeg til vinduet.\nHun løp. Hun snublet. Hun kom seg opp igjen.|Hun løp. Ved siste sving snublet hun. Heldigvis kom hun seg opp igjen.\nHunden snuste. Hunden gravde. Hunden fant beinet.|Hunden snuste. Bak skjulet gravde den. Til slutt fant den beinet.\nDe lette lenge. De ga opp. De så et lys.|De lette lenge. Ved midnatt ga de opp. Da så de et lys.\nVi bygde en båt. Vi satte den på vannet. Vi sank.|Vi bygde en båt. På lørdag satte vi den på vannet. To minutter senere sank vi.\nHan trente. Han tapte. Han trente mer.|Han trente. Likevel tapte han. Neste dag trente han enda mer.\nJeg kjøpte frø. Jeg sådde dem. Jeg ventet.|Jeg kjøpte frø. I mai sådde jeg dem. Så ventet jeg.`);
ferdighet({
  id: "s6-setningsstart", fag: "skriving", trinn: 6, kap: "Tekst", navn: "Varier setningsstarten", ikon: "↔️", om: "Slipp å begynne hver setning med jeg, vi eller så.",
  forklar: () => [
    { t: "*Vi pakket. Vi tok bussen. Vi gikk.* Teksten humper av gårde fordi alle setningene **begynner likt**.", f: bokser([["Likt hver gang", VARIER[0][0], "rod"], ["Variert", VARIER[0][1], "gronn"]]) },
    { t: "Du kan flytte et annet ledd fram. Ta for eksempel **når** eller **hvor** først: *Etter en lang dag …*", f: visV2(VSTART[0]) },
    { t: "Men **verbet må stå på plass nummer to**! Når noe annet kommer først, flytter subjektet seg til etter verbet.", f: F.tabell([["1", "2", "3"], ["Hun", "{rod:fant}", "et fossil"], ["Bak steinen", "{rod:fant}", "hun"]]) },
    { t: "**Vanlig feil:** *Bak steinen hun fant et fossil.* Da har verbet havnet på plass tre.", f: setn(["Bak steinen", X("hun fant", "fant hun"), "et fossil."]) },
    { t: "Ikke flytt på *alle* setningene. Poenget er å **veksle**. Les høyt, så hører du rytmen.", f: boble("🥁", "Kort. Litt lengre setning. Kort.") }
  ],
  oppgave(n, r) {
    const x = r.av(VSTART), t = r.tall(), los = { t: "Verbet står på plass nummer to, uansett hva som kommer først.", f: visV2(x) }, hint = "Hvilket ord må komme rett etter det første leddet?";
    if (n === 1 && t < .5 || n === 2 && t < .25) return V(`Setningen skal begynne med **${stor(x.a)}**. Hva blir riktig?`, vsB(x), [vsF(x), `${stor(x.a)}${x.o ? " " + x.o : ""} ${x.s} ${x.v}.`], los, { hint });
    if (n === 1 || n === 2 && t < .45) { const s = t < .75 || n === 2; return s ? { type: "merk", sp: "Trykk på **verbet** (plass nummer to).", biter: n === 1 ? [stor(x.s), vsDel(x)[0], ...[vsDel(x)[1], x.o].filter(Boolean), x.a + "."] : [stor(x.a), vsDel(x)[0], x.s + (vsDel(x)[1] || x.o ? "" : "."), ...(vsDel(x)[1] || x.o ? [[vsDel(x)[1], x.o].filter(Boolean).join(" ") + "."] : [])], svar: [1], hint: "Hvilket ord sier hva som skjer?", losning: los } : V("Hvilken tekst har **variert** setningsstart?", ...(y => [y[1], [y[0], r.av(VARIER.filter(z => z !== y))[0]]])(r.av(VARIER)), "Setningene begynner på ulike måter. Det gir bedre rytme.", { hint: "Se på det første ordet i hver setning." }); }
    if (n <= 4 && t < (n === 2 ? 1 : n === 3 ? .5 : .2)) return { type: "bygg", sp: `Bygg setningen. Begynn med **${stor(x.a)}**.`, svar: [stor(x.a), vsDel(x)[0], x.s, ...[vsDel(x)[1], x.o].filter(Boolean)], slutt: ".", hint, losning: los };
    if (n === 3 && t < .7 || n === 4 && t < .35) { const l = r.trekk(VSTART, 4); return { type: "flervalg", sp: "Hvilke setninger er riktig bygd?", riktige: [vsB(l[0]), vsA(l[1])], feil: [vsF(l[2]), vsF(l[3])], hint: "Verbet må stå på plass nummer to.", losning: [l[2], l[3]].map(y => ({ t: `*${vsF(y)}* er feil.`, f: visV2(y) })) }; }
    if (n >= 4 && t < (n === 4 ? .55 : .3)) { const y = r.av(VARIER), a = y[1].split(". ").map(z => z.replace(/\.$/, "") + "."); return { type: "merk", sp: "Trykk på setningene som begynner med **noe annet enn subjektet**.", biter: [...a, ...r.av(VARIER.filter(z => z !== y))[0].split(". ").slice(0, 2).map(z => z.replace(/\.$/, "") + ".")], svar: [1, 2], hint: "Hvilket ord kommer rett før verbet?", losning: `I disse setningene står subjektet **etter** verbet: *${a[1]}* og *${a[2]}*` }; }
    if (n === 5 && t < .55) { const y = r.av(VSTART.filter(z => z !== x)); return { type: "tekst", sp: `Setningen er bygd feil. Skriv den riktig.`, start: vsF(y), svar: vsB(y), noye: true, hint, losning: { t: "Verbet må stå på plass nummer to.", f: visV2(y) } }; }
    return { type: "tekst", sp: `Skriv setningen på nytt, og begynn med **${stor(x.a)}**.\n*${vsA(x)}*`, svar: vsB(x), noye: n === 5, hint: "Verbet på plass to, og så subjektet.", losning: los };
  }
});

/* ---------- Dialog ----------  tegnsetting i replikker: riktig | feil 1 | feil 2 | hvorfor */
const REPL = R(`
«Kom inn», sa hun.|«Kom inn», Sa hun.|«Kom inn,» sa hun.|Kommaet står **etter** det siste anførselstegnet, og *sa* får liten bokstav.\n«Hvor er kartet?» spurte Ali.|«Hvor er kartet?», spurte Ali.|«Hvor er kartet» spurte Ali?|Etter spørsmålstegn trengs det **ikke** komma, og *spurte* får liten bokstav.\n«Pass deg!» ropte Mina.|«Pass deg!», ropte Mina.|«Pass deg»! ropte Mina.|Utropstegnet hører til replikken og står **inni** anførselstegnene. Da trengs det ikke komma.\nHan sa: «Vi snur nå.»|Han sa: «vi snur nå.»|Han sa, Vi snur nå.|Etter kolon begynner replikken med **stor bokstav**.\n– Jeg er klar, sa piloten.|– Jeg er klar. Sa piloten.|Jeg er klar – sa piloten.|Med tankestrek trengs ingen anførselstegn. Det er komma før *sa*.\n– Er du sikker? hvisket Ida.|– Er du sikker?, hvisket Ida.|– Er du sikker hvisket Ida?|Spørsmålstegnet hører til replikken. Etter det kommer det ikke komma.
«Jeg tror», sa hun, «at vi har gått feil.»|«Jeg tror», sa hun, «At vi har gått feil.»|«Jeg tror, sa hun, at vi har gått feil.»|Når replikken deles midt i en setning, fortsetter den med **liten bokstav**.\n«Stopp!» sa vakta. «Hvem der?»|«Stopp!» sa vakta, «hvem der?»|«Stopp!» Sa vakta. «hvem der?»|Etter *sa vakta* er setningen ferdig. Den nye replikken er en ny setning og får stor bokstav.\n«Det snør», sa Jo.|«Det snør.», sa Jo.|«Det snør.» Sa Jo.|Punktumet blir borte når det kommer *sa Jo* etter. I stedet setter vi komma.\nBestemor lo og sa: «Prøv igjen.»|Bestemor lo og sa: «prøv igjen.»|Bestemor lo og sa «Prøv igjen.|Etter kolon begynner replikken med stor bokstav, og den må ha tegn på begge sider.\n– Vi vant! jublet laget.|– Vi vant!, jublet laget.|– Vi vant, Jublet laget!|Etter utropstegn kommer det ikke komma, og *jublet* får liten bokstav.\n«Ja», svarte han kort.|«Ja» svarte han, kort.|«Ja», Svarte han kort.|Det skal være komma mellom replikken og *svarte*.`);
// Replikker i rekkefølge, to som snakker sammen
const SAMT = R(`
– Hører du det?|– Hører hva?|– Noen går på taket.|– Det er bare vinden.\n– Har du nøkkelen?|– Jeg trodde du hadde den.|– Da er vi låst ute.|– Vi får prøve vinduet.\n– Hvor mange meter er det ned?|– Omtrent fem.|– Du først, da.|– Greit, men du følger etter!\n– Hva heter hunden din?|– Den heter Kaptein.|– Så rart navn!|– Den bestemmer alt hjemme.\n– Får jeg være med på laget?|– Har du spilt før?|– Bare i garasjen.|– Det holder lenge. Kom!\n– Kan du holde en hemmelighet?|– Selvfølgelig.|– Jeg har funnet et kart.|– Et kart over hva?\n– Er vi framme snart?|– Om ti minutter.|– Det sa du for ti minutter siden.|– Ja, og det stemmer fortsatt.\n– Hvorfor er du så blid?|– Jeg fikk svaret i dag.|– Og hva sto det?|– At jeg har kommet inn!`);
const INQ = R(`«Jeg gjorde det ikke», ___ han og så i gulvet.|mumlet|brølte,jublet|Han ser i gulvet, så han snakker lavt.\n«Endelig ferie!» ___ hele klassen.|jublet|hvisket,innrømmet|Alle er glade, og det står utropstegn.\n«Hysj! Den sover», ___ Tiril.|hvisket|ropte,jublet|Hun vil at det skal være stille.\n«Er det noen der?» ___ hun ut i mørket.|ropte|innrømmet,svarte|Hun vil at noen langt unna skal høre det.\n«Det var jeg som tapte telefonen», ___ Leo til slutt.|innrømmet|spurte,jublet|Han sier noe som er vanskelig å si.\n«Hvor lenge varer det?» ___ Sara.|spurte|svarte,påsto|Det er et spørsmål.\n«Omtrent en time», ___ vakta.|svarte|spurte,jublet|Vakta gir svar på et spørsmål.\n«Aldri i livet!» ___ kapteinen så masta ristet.|brølte|hvisket,mumlet|Masta rister, så det må være høyt.`);
ferdighet({
  id: "s6-dialog", fag: "skriving", trinn: 6, kap: "Tekst", navn: "Dialog som lever", ikon: "🗨️", om: "Ny linje, riktig tegn, og hvordan det blir sagt.",
  forklar: () => [
    { t: "Dialog får teksten til å **leve**. Vi hører personene selv. Hver gang en **ny person** snakker, begynner du på **ny linje**.", f: linjer([[["– Hører du det?", "bla", "Kaja"]], [["– Hører hva?", "oransje", "Omar"]], [["– Noen går på taket.", "bla", "Kaja"]]]) },
    { t: "Du kan bruke **anførselstegn** (« ») eller **tankestrek** (–). Begge er riktige, men velg **én** av dem i hele teksten.", f: linjer([[["«Kom inn», sa hun.", "gronn"]], [["– Kom inn, sa hun.", "gronn"]]]) },
    { t: "Kommaet står **etter** det siste anførselstegnet: *«Kom inn», sa hun.* Etter **?** og **!** trengs ikke komma. Og *sa* får liten bokstav.", f: linjer([[["«Kom inn»", "bla"], K, "sa hun."], [["«Hvor er kartet?»", "bla"], "spurte Ali."]]) },
    { t: "Velg verb som forteller **hvordan** det blir sagt: *hvisket, mumlet, jublet, innrømmet*. Men bruk *sa* av og til også, så det ikke blir for mye.", f: setn(["«Det var meg»,", X("sa", "innrømmet"), "Leo."]) },
    { t: "**Vanlig feil:** å la folk si alt mulig som ikke betyr noe. *Hei. Hei. Hvordan går det? Bra.* Gå rett til det som er viktig!", f: bokser([["Tomt", "– Hei. – Hei. – Går det bra? – Ja.", "rod"], ["Viktig", "– Har du nøkkelen? – Jeg trodde du hadde den.", "gronn"]]) }
  ],
  oppgave(n, r) {
    const x = r.av(REPL.filter((_, i) => n > 2 || i < 6)), t = r.tall(), hint = "Se på tegnet rett før *sa*, og på den første bokstaven etter.", los = { t: x[3], f: linjer([[[x[0], "gronn"]]]) };
    if (n <= 2 && t < .4 || n === 3 && t < .35) return V("Hvilken linje er riktig skrevet?", x[0], [x[1], x[2]], los, { hint });
    if (n <= 3 && t < .65) { const y = r.av(INQ); return V(`Hvilket verb passer best?\n*${y[0]}*`, y[1], y[2].split(","), y[3], { hint: "Hvordan tror du det høres ut?" }); }
    if (n <= 3 || n === 4 && t < .3) { const y = r.av(SAMT), k = r.hel(0, 1); return n === 1 || k ? { type: "rekke", sp: "Sett replikkene i riktig rekkefølge.", svar: n === 1 ? y.slice(0, 3) : y, hint: "Hvilken replikk svarer på en annen?", losning: { t: "De to snakker annenhver gang:", f: linjer(y.map((z, i) => [[z, i % 2 ? "oransje" : "bla"]])) } } : V(`To personer snakker sammen. Hva passer best til slutt?\n${y.slice(0, 3).join("\n")}`, y[3], r.trekk(SAMT.filter(z => z !== y), 2).map(z => z[3]), { t: "Svaret henger sammen med replikken foran.", f: linjer(y.map((z, i) => [[z, i % 2 ? "oransje" : "bla"]])) }, { hint: "Hva handler samtalen om?" }); }
    if (n === 4 && t < .55 || n === 5 && t < .2) { const l = r.trekk(REPL, 4); return { type: "flervalg", sp: "Hvilke linjer har riktige tegn?", riktige: [l[0][0], l[1][0]], feil: [l[2][1], l[3][r.hel(1, 2)]], hint, losning: [l[2], l[3]].map(y => ({ t: `Riktig: **${y[0]}**\n${y[3]}` })) }; }
    if (n === 5 && t < .5) { const y = r.av(SAMT), z = r.av(SAMT.filter(q => q !== y)), k = r.hel(1, 2), l = [...y]; l.splice(k, 0, z[r.hel(0, 1) ? 3 : 2]); return { type: "merk", sp: "Én replikk hører ikke hjemme i samtalen. Hvilken?", biter: l, svar: [k], hint: "Les samtalen høyt med to stemmer.", losning: { t: "Slik henger samtalen sammen:", f: linjer(y.map((q, i) => [[q, i % 2 ? "oransje" : "bla"]])) } }; }
    const f = r.hel(1, 2); return { type: "tekst", sp: "Rett tegnene og bokstavene i linjen.", start: x[f], svar: [x[0], x[0].replace(/–/g, "-")], noye: true, hint, losning: los };
  }
});

/* ---------- Stor bokstav og forkortelser ----------  setning | 0 navn, 1 språk/folk, 2 tid, 3 forkortelse | hvorfor */
const STORR = ["**Navn** på personer, steder, bøker og bedrifter får stor bokstav.", "Navn på **land og byer** får stor bokstav, men **språk, folk og adjektiv** får liten: *Norge*, men *norsk* og *en nordmann*.", "**Dager, måneder, høytider og årstider** får liten bokstav på norsk: *mandag, mai, jul, vinter*.", ""];
const STORB = R(`
Vi drar til [Frankrike|frankrike] i sommer.|0\nKusina mi heter [Synnøve|synnøve].|0\nElva [Glomma|glomma] er den lengste i Norge.|0\nHar du vært i [Tromsø|tromsø]?|0\nMånen til jorda har ikke noe navn, men [Titan|titan] er en måne ved Saturn.|0\nTurneringa [Vintercupen|vintercupen] starter i dag.|0
Hun lærer [spansk|Spansk] på kveldstid.|1\nTreneren er [svensk|Svensk].|1\nJeg liker [italiensk|Italiensk] mat.|1\nTo [nordmenn|Nordmenn] nådde toppen først.|1\nVi har [engelsk|Engelsk] i andre time.|1\nBoka er oversatt til [samisk|Samisk].|1\nEn [danske|Danske] vant løpet.|1
Kampen er på [mandag|Mandag].|2\nHun er født i [mars|Mars].|2\nVi feirer [jul|Jul] på hytta.|2\nI [august|August] begynner skolen.|2\nSnøen kom tidlig i [vinter|Vinter].|2\nVi møtes hver [tirsdag|Tirsdag].|2\nI [påsken|Påsken] gikk vi på ski.|2`).map(x => [x[0], STORR[+x[1]], +x[1]]);
const FORK = R(`f.eks.|for eksempel|feks,f. eks\nbl.a.|blant annet|bla,bl a\nosv.|og så videre|o.s.v,og sv.\nca.|cirka|ca,c.a.\nkl.|klokka|kl,k.l.\ndvs.|det vil si|d.v.s,dvs\nnr.|nummer|nr,n.r.\nmvh.|med vennlig hilsen|m.v.h,mvh,x\nt.o.m.|til og med|tom,t. om\npga.|på grunn av|pga,p.g.a`).filter(x => x[0] !== "mvh.").map(([f, b, x]) => ({ f, b, x: x.split(",") }));
const FORKUT = R(`km|kilometer\nkg|kilogram\ncm|centimeter\nkr|kroner\nmin|minutter\nml|milliliter`);
const FORKS = R(`Ta med noe varmt, [f.eks.|feks] ullsokker.|*f.eks.* har punktum etter begge delene, for det er to ord: *for eksempel*.\nVi trenger tau, spader, lykter [osv.|osv]|*osv.* får ett punktum til slutt.\nToget går [kl.|kl] 15.40.|*kl.* får punktum fordi ordet er kuttet: *klokka*.\nTurneringa har [ca.|ca] 200 deltakere.|*ca.* får punktum fordi ordet er kuttet: *cirka*.\nKampen ble avlyst [pga.|pga] torden.|*pga.* får ett punktum til slutt.\nDyrene i parken er [bl.a.|bla] ulv og gaupe.|*bl.a.* har punktum etter begge delene: *blant annet*.\nSkiltet står ved hus [nr.|nr] 12.|*nr.* får punktum fordi ordet er kuttet: *nummer*.\nRingen veier 5 [g|g.] og er av sølv.|Måleenheter får **ikke** punktum: *g, kg, km, cm*.\nLøypa er 4 [km|km.] lang.|Måleenheter får **ikke** punktum: *km, kg, cm*.\nPlanken måler 80 [cm|cm.] på langsida.|Måleenheter får **ikke** punktum: *cm, km, kg*.`);
ferdighet({
  id: "s6-stor-bokstav", fag: "skriving", trinn: 6, kap: "Rettskriving", navn: "Stor bokstav og forkortelser", ikon: "Aa", om: "Norge, men norsk. Og f.eks., osv. og kl.",
  forklar: () => [
    { t: "**Navn** får stor bokstav: *Tromsø, Glomma, Synnøve*. Men det finnes noen feller, særlig for den som også skriver engelsk.", f: linjer([[["Tromsø", "bla", "by"], ["Glomma", "bla", "elv"], ["Synnøve", "bla", "person"]]]) },
    { t: "**Land** får stor bokstav, men **språk, folk og adjektiv** får liten: *Norge – norsk – en nordmann*.", f: F.tabell([["Landet", "Språket", "Folket"], ["{rod:N}orge", "norsk", "nordmenn"], ["{rod:S}pania", "spansk", "spanjoler"]]) },
    { t: "**Dager, måneder og høytider** får liten bokstav på norsk. På engelsk skriver man *Monday* og *May*, og det lurer mange!", f: linjer([[X("Mandag", "mandag"), X("Mai", "mai"), X("Jul", "jul")]]) },
    { t: "**Forkortelser** er ord vi kutter for å spare plass. De får som regel punktum: *f.eks.* (for eksempel), *bl.a.* (blant annet), *osv.* (og så videre).", f: linjer([[["f", "bla", "for"], ".", ["eks", "bla", "eksempel"], "."], [["bl", "bla", "blant"], ".", ["a", "bla", "annet"], "."]]) },
    { t: "**Måleenheter** får ikke punktum: *5 km, 2 kg, 30 cm*. Og i en fortelling er det best å skrive hele ordet.", f: linjer([[X("5 km.", "5 km"), "til toppen"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Er det et navn, et språk eller en dag?";
    if (n === 1 && t < .5 || n === 2 && t < .35) { const l = jevnt(r, STORB, 2, [0, 1, 2], 2), o = x => { const a = rettOrd(x[0]); return a; }; return n === 1 && t < .25 ? { type: "sorter", sp: "Stor eller liten forbokstav?", kurver: ["Stor", "Liten"], ting: l.map(x => [o(x).toUpperCase(), x[2] ? 1 : 0]).filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i), hint, losning: l.map(x => ({ t: `**${o(x)}**: ${x[1]}` })) } : fyll1(r, n, r.av(STORB), { hint }); }
    if (n <= 3 && t < .7) { const l = r.trekk(FORK, 4), x = l[0], y = r.hel(0, 2); return y === 0 ? { type: "par", sp: "Hva betyr forkortelsene?", par: l.map(z => [z.f, z.b]), hint: "Bokstavene er tatt fra starten av ordene.", losning: l.map(z => ({ t: `**${z.f}** = ${z.b}` })) } : V(y === 1 ? `Hvordan forkorter vi **${x.b}**?` : `Hva betyr **${x.f}**?`, y === 1 ? x.f : x.b, y === 1 ? x.x : l.slice(1).map(z => z.b), `**${x.f}** betyr *${x.b}*.`, { hint: y === 1 ? "Hvor mange ord er det? Hvor skal punktumene stå?" : "Bokstavene er tatt fra starten av ordene." }); }
    if (n <= 3) return fyll1(r, n, r.av(n === 1 ? STORB : STORB.concat(FORKS)), { hint: "Er det et navn, en dag eller en forkortelse?" });
    if (n === 5 && t < .4) return finnFeil(r, STORB, r.hel(2, 3), 1, { sp: "Trykk på ordene som har **feil forbokstav**.", hint: "Se etter både store bokstaver som skulle vært små, og omvendt." });
    if (n === 4 && t < .3) return flere(r, STORB, "Hvilke setninger er riktig skrevet?", hint);
    if (n === 4 && t < .5) { const x = r.av(FORK); return { type: "tekst", sp: `Skriv forkortelsen for **${x.b}**.`, svar: x.f, noye: true, haand: false, hint: "Husk punktum!", losning: `**${x.f}** er kort for *${x.b}*.` }; }
    return fyll1(r, 5, r.av(STORB.concat(FORKS.filter(x => !/osv/.test(x[0])))), { hint: "Se på forbokstaver og punktum.", rett: "Én forbokstav eller forkortelse er feil. Rett den." });
  },
  rask: r => { const x = r.av(STORB); return { q: x[0].replace(/\[[^\]]+\]/, "___"), svar: rettOrd(x[0]), feil: [galOrd(x[0])] }; }
});
}
