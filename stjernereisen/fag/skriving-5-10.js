/* Skriving, 5.–10. trinn: rettskriving, grammatikk, tekst og nynorsk.
   Ordlistene øverst brukes av flere ferdigheter. Ord og bøyninger er sjekket mot Bokmålsordboka og Nynorskordboka,
   kommareglene mot Språkrådet. Der flere former er lov, står alle i svaret (lista), eller så er ordet utelatt. */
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
  const losning = { t: x[1], f: setn([hel(x[0])], { s: 18 }) };
  return n >= fra && r.sjanse(.6) ? { type: "tekst", sp: rett, start: gal(x[0]), svar: hel(x[0]), noye: true, hint, losning } : { type: "fyll", sp, tekst: x[0], hint, losning };
}
// Flere setninger på en gang: hvilke er riktige?
const flere = (r, bank, sp, hint, a = 2, b = 2) => { const l = r.trekk(bank, a + b); return { type: "flervalg", sp, riktige: l.slice(0, a).map(x => hel(x[0])), feil: l.slice(a).map(x => gal(x[0])), hint, losning: l.slice(a).map(x => ({ t: `${hel(x[0])}\n${x[1]}` })) }; };
// Fri skriving: bank med [oppgave, eksempel, minst antall ord, sjekkliste (nummer i lista eller egne punkter)]
const fri = (r, n, bank) => { const l = bank.filter(x => x.n === undefined || x.n <= n + 1), x = r.av(l); return { type: "fri", sp: x.sp, sjekk: x.sjekk, eksempel: x.eks, min: x.min || 40, start: x.start }; };

/* ==================== 5. trinn ==================== */
// ord | ordklasse | prøven som avslører den
const ORDK = R(`
katt|s|en katt\nskole|s|en skole\nvennskap|s|et vennskap\nfjell|s|et fjell\nonkel|s|en onkel\nsjokolade|s|en sjokolade\nsykkel|s|en sykkel\nvinter|s|en vinter\nbokstav|s|en bokstav\nfrihet|s|en frihet\nelefant|s|en elefant\ntannbørste|s|en tannbørste
lese|v|å lese\nskrive|v|å skrive\nsynge|v|å synge\nkjøpe|v|å kjøpe\ntenke|v|å tenke\ngråte|v|å gråte\nsvømme|v|å svømme\ndrømme|v|å drømme\nhviske|v|å hviske\nsnakke|v|å snakke\nvære|v|å være\nsitte|v|å sitte
snill|a|veldig snill\nglad|a|veldig glad\ngammel|a|veldig gammel\nmodig|a|veldig modig\nsulten|a|veldig sulten\nfarlig|a|veldig farlig\ntung|a|veldig tung\nvakker|a|veldig vakker\nmorsom|a|veldig morsom\nsint|a|veldig sint\nkald|a|veldig kald\nivrig|a|veldig ivrig
jeg|r|\ndu|r|\nhun|r|\nvi|r|\ndere|r|\nmeg|r|\ndeg|r|\nhenne|r|\noss|r|\nham|r|
på|p|på bordet\ni|p|i skapet\nmellom|p|mellom husene\nhos|p|hos tannlegen\nfra|p|fra Oslo\ngjennom|p|gjennom skogen\nuten|p|uten sukker\nmed|p|med tog\nblant|p|blant trærne`);
const KPROVE = { s: x => `Du kan sette *en*, *ei* eller *et* foran: **${x[2]}**.`, v: x => `Du kan sette *å* foran: **${x[2]}**. Det er noe man gjør eller er.`, a: x => `Ordet beskriver noen eller noe, og du kan si **${x[2]}**.`, r: x => `**${x[0]}** står i stedet for navnet på en person.`, p: x => `Et lite ord som binder sammen, og som ofte forteller hvor: **${x[2]}**.` };
// Ord som skifter ordklasse etter setningen de står i
const TVIL = R(`
hopp|Noah tok et langt *hopp*.|s|Det står *et* foran, så her er det en ting: et hopp.
hopp|*Hopp* over bekken!|v|Her får noen beskjed om å gjøre noe.
løp|Hunden *løp* etter ballen.|v|Det forteller hva hunden gjorde. Verbet er *å løpe*.
løp|Amina vant et *løp* på skolen.|s|Det står *et* foran: et løp.
fisk|Vi spiste *fisk* til middag.|s|Det er en ting vi spiste: en fisk.
danser|Elias *danser* hver tirsdag.|v|Det forteller hva Elias gjør. Verbet er *å danse*.
danser|Søsteren hans er en flink *danser*.|s|Det står *en* foran: en danser er en person.
lys|Du må tenne et *lys*.|s|Det står *et* foran: et lys.
lys|Rommet var stort og *lyst*.|a|Det beskriver rommet. Du kan si «veldig lyst».
kast|*Kast* ballen hit!|v|Noen får beskjed om å gjøre noe: å kaste.
kast|Det var et perfekt *kast*.|s|Det står *et* foran: et kast.
regner|Det *regner* i dag.|v|Du kan bøye det i tid: regner, regnet.
regn|Avisa har meldt *regn*.|s|Regnet er en ting vi kan sette navn på.
svar|*Svar* på spørsmålet!|v|Noen får beskjed om å gjøre noe: å svare.
svar|Hun ga et kort *svar*.|s|Det står *et* foran, og «kort» beskriver svaret.
maler|Bestefar *maler* gjerdet.|v|Det forteller hva bestefar gjør: å male.
maler|En *maler* har mange pensler.|s|Det står *en* foran: en maler er en person.
søt|Kaka var altfor *søt*.|a|Det beskriver kaka. Du kan si «veldig søt».
smil|Hun har et fint *smil*.|s|Det står *et* foran: et smil.
smilte|Babyen *smilte* til meg.|v|Det forteller hva babyen gjorde: å smile.`);
ferdighet({
  id: "s5-ordklasser", fag: "skriving", trinn: 5, kap: "Grammatikk", navn: "Ordklassene samlet", ikon: "🧩", om: "Substantiv, verb, adjektiv, pronomen og preposisjon.",
  forklar: () => [
    { t: "Alle ord hører til i en **ordklasse**, etter hvilken jobb de gjør i setningen. Kjenner du ordklassene, blir det lettere å bøye ord og å forstå rettskrivingsregler.", f: visMerket(MERKET[1]) },
    { t: "De tre største klassene kan du prøve deg fram til:\n{bla:Substantiv}: Kan du sette *en, ei* eller *et* foran?\n{rod:Verb}: Kan du sette *å* foran?\n{gronn:Adjektiv}: Kan du sette *veldig* foran?", f: F.tabell([["Prøve", "Eksempel"], ["en / ei / et …", "{bla:en ball}"], ["å …", "{rod:å kaste}"], ["veldig …", "{gronn:veldig rød}"]]) },
    { t: "{lilla:Pronomen} står i stedet for et navn: *jeg, du, han, hun, vi, dere, de, meg, deg, oss*.\n{oransje:Preposisjoner} er små ord som ofte forteller hvor noe er: *på, i, under, mellom, fra*.", f: setn([["Sara", "bla"], "→", ["hun", "lilla", "pronomen"]]) + setn([["over", "oransje", "preposisjon"], "gjerdet"], { d: 1.2 }) },
    { t: "Prøv på denne setningen: Hva gjør katten? *Sover*, det er verbet. Hvordan er katten? *Gammel*, det er adjektivet. Hvor? *Under* sofaen, der er preposisjonen.", f: visMerket(MERKET[0]) },
    { t: "**Pass på:** Et ord kan skifte klasse. Se på hele setningen, ikke bare på ordet.", f: linjer([["Noah tok et", ["hopp", "bla", "substantiv"], "."], [["Hopp", "rod", "verb"], "over bekken!"]]) }
  ],
  oppgave(n, r) {
    if (n === 1 || n === 2 && r.sjanse(.4)) { const x = r.av(ORDK.filter(y => n > 1 || "sva".includes(y[1]))); return V(`Hvilken ordklasse er ordet **${x[0]}**?`, KLASSE[x[1]], andre(r, n > 1 ? ["substantiv", "verb", "adjektiv", "pronomen", "preposisjon"] : ["substantiv", "verb", "adjektiv"], KLASSE[x[1]]), KPROVE[x[1]](x), { hint: "Prøv å sette *en/ei/et*, *å* eller *veldig* foran ordet." }); }
    if (n === 2 || n === 4 && r.sjanse(.4)) { const g = n === 2 ? ["s", "v", "a"] : r.trekk(["s", "v", "a", "r", "p"], 4), t = jevnt(r, ORDK, 1, g, 2); return { type: "sorter", sp: "Sorter ordene etter ordklasse.", kurver: g.map(k => stor(KLASSE[k])), ting: t.map(x => [x[0], g.indexOf(x[1])]), hint: "Substantiv: *en, ei, et* foran. Verb: *å* foran. Adjektiv: *veldig* foran.", losning: t.map(x => ({ t: `**${x[0]}** er ${x[1] === "p" ? "en" : "et"} ${KLASSE[x[1]]}. ${KPROVE[x[1]](x)}` })).slice(0, 4) }; }
    if (n < 5 || r.sjanse(.4)) { const { m, k, tekst } = merkSetn(r, n === 3 ? ["s", "v", "a"] : ["s", "a", "r", "p"], 1); return { type: "merk", sp: `Trykk på alle ${FLERT[k]} i setningen.`, tekst, hint: { s: "Hva kan du sette *en, ei* eller *et* foran?", v: "Hvilke ord forteller hva noen gjør eller er?", a: "Hvilke ord beskriver hvordan noe er?", r: "Hvilke ord står i stedet for et navn?", p: "Se etter små ord som *i, på, til, under*." }[k], losning: { t: "Slik er ordene i setningen fordelt:", f: visMerket(m) } }; }
    const x = r.av(TVIL); return V(`Hvilken ordklasse er ordet i *kursiv* her?\n${x[1]}`, KLASSE[x[2]], andre(r, ["substantiv", "verb", "adjektiv", "pronomen"], KLASSE[x[2]], 2), x[3], { hint: "Hvilken jobb gjør ordet i akkurat denne setningen?" });
  },
  rask: r => { const x = r.av(ORDK), s = KLASSE[x[1]]; return { q: x[0], svar: s, feil: andre(r, ["substantiv", "verb", "adjektiv", "pronomen", "preposisjon"], s) }; }
});

const EGET = /^(Maryam|Jonas|Ida)\b/, liten = s => EGET.test(s) ? s : s[0].toLowerCase() + s.slice(1);
// Snur setningen så den begynner med adverbialet. Verbalet blir stående på plass nummer to.
const snudd = (l, k) => { const f = l.find(x => x[1] === k), v = l.filter(x => x[1] === "V"), u = [f, v[0], ...l.filter(x => x[1] === "S"), ...v.slice(1), ...l.filter(x => x[1] === "I" || x[1] === "O" || x[1] === "P" || x[1] === "A" && x !== f)]; return u.map((x, i) => (i ? liten(x[0]) : stor(x[0])) + (i === u.length - 1 ? "." : "")); };
const SNU = LEDD.filter(l => l[0][1] === "S" && l.some(x => x[1] === "A") && !/trygt|grundig|i smør/.test(lsetn(l)));
ferdighet({
  id: "s5-subjekt-verbal", fag: "skriving", trinn: 5, kap: "Grammatikk", navn: "Subjekt og verbal", ikon: "🎯", om: "Finn hva som skjer, og hvem som gjør det.",
  forklar: () => [
    { t: "En setning er bygd av **setningsledd**. De to viktigste er {rod:verbalet} (det som skjer) og {bla:subjektet} (den eller det som gjør det).", f: visLedd(LEDD[1], ["S", "V"]) },
    { t: "**Steg 1:** Finn verbalet først. Det er verbet i setningen. Noen ganger er det flere verb som hører sammen: *har skrevet*, *skal vaske*.", f: visLedd(LEDD[4], ["V"]) },
    { t: "**Steg 2:** Spør: *Hvem* eller *hva* + verbalet? Hvem har skrevet? *Elevene*. Da er *elevene* subjektet.", f: `<div style="text-align:center">${boble("🤔", "Hvem har skrevet?")}</div>` + visLedd(LEDD[4], ["S", "V"]) },
    { t: "Subjektet kan være langt. Hvem kjøpte avisa? Ikke bare mannen, men *mannen med den store hatten*. Ta med alt som hører sammen.", f: visLedd(LEDD[24], ["S", "V"]) },
    { t: "**Vanlig feil:** å tro at det første leddet alltid er subjektet. Her forteller det første leddet *når*. Spør alltid: Hvem bakte? *Bestefar*.", f: visLedd(LEDD[2], ["S", "V"]) }
  ],
  oppgave(n, r) {
    const los = l => { const s = l.find(x => x[1] === "S")[0], v = l.filter(x => x[1] === "V").map(x => x[0]).join(" "); return [{ t: `Finn verbalet først: **${v}**.`, f: visLedd(l, ["V"]) }, { t: `Spør så: Hvem eller hva ${v}? **${stor(s)}** er subjektet.`, f: visLedd(l, ["S", "V"]) }]; };
    if (n === 4 && r.sjanse(.6) || n === 3 && r.sjanse(.3)) { const l = r.av(SNU), a = l.find(x => x[1] === "A")[0], s = snudd(l, "A"); return { type: "bygg", sp: `Bygg setningen, men begynn med **${stor(a)}**.`, svar: s, skille: " ", hint: "Verbalet skal stå på plass nummer to. Subjektet kommer rett etter.", losning: [{ t: `Når noe annet enn subjektet står først, bytter subjektet og verbalet plass: **${s.join(" ")}**` }, { t: `**${stor(l.find(x => x[1] === "S")[0])}** er fortsatt subjektet, selv om det ikke står først.` }] }; }
    const lett = LEDD.filter(x => x[0][1] === "S"), snu = LEDD.filter(x => x[0][1] === "A");
    const l = r.av(n <= 2 ? lett : n === 3 ? LEDD : snu.concat(LEDD.filter(x => x.length > 3)));
    if (n === 1 || r.sjanse(.3)) { const s = l.find(x => x[1] === "S")[0], f = l.filter(x => x[1] !== "S").map(x => x[0]); return V(`Hva er subjektet i setningen?\n*${lsetn(l)}*`, liten(s), ulikt(f.map(liten), liten(s)).slice(0, 3), los(l), { hint: "Finn verbet, og spør *hvem* eller *hva* som gjør det.", hvis: Object.fromEntries(l.filter(x => x[1] === "V").map(x => [liten(x[0]), "Det er verbalet. Hvem eller hva er det som gjør det?"])) }); }
    const k = r.sjanse(n > 3 ? .65 : .5) ? "S" : "V", m = leddMerk(r, k, l);
    return { type: "merk", sp: `Trykk på ${k === "S" ? "subjektet" : m.svar.length > 1 ? "hele verbalet (det er delt i to)" : "verbalet"}.`, biter: m.biter, svar: m.svar, hint: k === "S" ? "Finn verbalet først. Spør så hvem eller hva som gjør det." : "Hvilket ord forteller hva noen gjør, eller hva som skjer?", losning: los(l) };
  }
});

/* ---------- Rettskriving ---------- */
// [riktig|feil] i setning, og hvorfor: k = kort vokal foran ett m til slutt, v = mellom vokaler, t = foran konsonant, l = lang vokal
const EMM = R(`
Kan jeg låne en [kam|kamm]?|k|kam – kammen
[Kammen|Kamen] ligger på badet.|v|kam – kammen
Hotellet har mange [rom|romm].|k|rom – rommet
[Rommet|Romet] mitt er lite.|v|rom – rommet
Sauen fikk et [lam|lamm].|k|lam – lammet
[Lammet|Lamet] hopper på enga.|v|lam – lammet
Nå drar vi [hjem|hjemm].|k|hjem – hjemme
Er mora di [hjemme|hjeme]?|v|hjem – hjemme
Hvilket [program|programm] ser du på?|k|program – programmet
[Programmet|Programet] starter klokka sju.|v|program – programmet
Boksen veier hundre [gram|gramm].|k|gram – grammet
Det er [skum|skumm] på kakaoen.|k|skum – skummet
[Skummet|Skumet] rant over kanten.|v|skum – skummet
Det var et [dumt|dummt] spørsmål.|t|dum – dumme – dumt
Han er ikke [dum|dumm].|k|dum – dumme
Vi lo av de [dumme|dume] vitsene.|v|dum – dumme
Koppen er [tom|tomm].|k|tom – tomme
De [tomme|tome] flaskene skal pantes.|v|tom – tomme
Trollet i eventyret var [slemt|slemmt].|t|slem – slemme – slemt
De [slemme|sleme] stesøstrene lo.|v|slem – slemme
Filmen var [morsom|morsomm].|k|morsom – morsomme
Klovnen fortalte [morsomme|morsome] historier.|v|morsom – morsomme
Vi hadde det veldig [morsomt|morsommt].|t|morsom – morsomme – morsomt
Den gamle mannen var [ensom|ensomm].|k|ensom – ensomme
Skilpadder er [langsomme|langsome].|v|langsom – langsomme
Jeg [glemte|glemmte] gymbagen.|t|glemme – glemte
Ikke [glem|glemm] nøkkelen!|k|glemme – glem
Hun [svømte|svømmte] tusen meter.|t|svømme – svømte
Vi skal [svømme|svøme] på torsdag.|v|svømme – svømte
I natt [drømte|drømmte] jeg om en drage.|t|drømme – drømte
Det var en fin [drøm|drømm].|k|drøm – drømmen
[Drømmen|Drømen] hennes er å bli pilot.|v|drøm – drømmen
Alle [stemte|stemmte] på Yusuf.|t|stemme – stemte
Han har en dyp [stemme|steme].|v|en stemme – stemmen
Bestemor ga meg en [klem|klemm].|k|klem – klemmen
Hun [klemte|klemmte] bamsen hardt.|t|klemme – klemte
Du må [tømme|tøme] søpla.|v|tømme – tømte
Pappa [tømte|tømmte] oppvaskmaskinen.|t|tømme – tømte
Edderkoppen [skremte|skremmte] ham.|t|skremme – skremte
Er du [medlem|medlemm] av klubben?|k|medlem – medlemmet
Klubben har hundre [medlemmer|medlemer].|v|medlem – medlemmer
[Kom|Komm] hit et øyeblikk!|k|komme – kom
Vi [kommer|komer] om fem minutter.|v|komme – kommer
[Limet|Limmet] tørker fort.|l|lim – limet
Det var et stort [problem|problemm].|l|problem – problemet
[Problemet|Problemmet] er løst.|l|problem – problemet
Smør [kremen|kremmen] på kaka.|l|krem – kremen
Jeg har gym i siste [time|timme].|l|time – timen
[Systemet|Systemmet] virker ikke.|l|system – systemet`).map(([s, k, b]) => { const m = /\[([^|]+)\|([^\]]+)\]/.exec(s); return { s, k, b, rett: m[1], feil: m[2], hel: s.replace(m[0], m[1]), gal: s.replace(m[0], m[2]) }; });
const emmHull = y => { const o = y.rett.toLowerCase(), d = /mm/.test(o), i = (d ? o : y.feil.toLowerCase()).indexOf("mm"); return o.slice(0, i) + "__" + o.slice(i + (d ? 2 : 1)); };
const EMMREGEL = { k: "Et ord slutter aldri på *mm*, selv om vokalen er kort.", v: "Vokalen foran er kort, og m-en står mellom to vokaler. Da skal det være to m-er.", t: "Foran en annen konsonant blir det bare én m.", l: "Vokalen foran er lang, og da er det bare én m." };
ferdighet({
  id: "s5-enkel-m", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "En eller to m-er", ikon: "mm", om: "Kam, men kammen. Glemme, men glemte.",
  forklar: () => [
    { t: "Vanligvis skriver vi **to like konsonanter** etter en kort vokal: *hatt, katt, penn*. Men **m** er spesiell. Et ord slutter aldri på to m-er.", f: setn([["hatt", "bla"], ["penn", "bla"], ["kam", "rod", "bare én m!"]]) },
    { t: "Får ordet en endelse som begynner med vokal, kommer den andre m-en fram igjen. Da står m-en **mellom to vokaler**.", f: linjer([[["kam", "bla"], "→", ["ka{rod:mm}en", "gronn"]], [["rom", "bla"], "→", ["ro{rod:mm}et", "gronn"]], [["dum", "bla"], "→", ["du{rod:mm}e", "gronn"]]]) },
    { t: "Kommer det en **konsonant** etter m-en, blir det bare én m igjen: *glemme*, men *glemte*. Den regelen gjelder nesten alle doble konsonanter: *kjenne – kjente*.", f: linjer([[["glemme", "bla"], "→", ["glemte", "gronn"]], [["svømme", "bla"], "→", ["svømte", "gronn"]], [["morsomme", "bla"], "→", ["morsomt", "gronn"]]]) },
    { t: "**Huskeregel:** To m-er trenger en vokal på hver side. Er det ingen vokal etter, er det bare plass til én.", f: F.brikker(["o", "m", "m", "e"], { farger: ["gronn", "rod", "rod", "gronn"] }) },
    { t: "**Pass på:** Er vokalen foran *lang*, er det alltid bare én m: *lim – limet, krem – kremen, time*. Si ordet høyt og kjenn etter.", f: F.tabell([["Kort vokal", "Lang vokal"], ["rom – ro{rod:mm}et", "lim – li{bla:m}et"], ["drøm – drø{rod:mm}en", "krem – kre{bla:m}en"]]) }
  ],
  oppgave(n, r) {
    const l = EMM.filter(x => n === 1 ? "k v".includes(x.k) : n === 2 ? x.k !== "l" : true), x = r.av(l), los = x => ({ t: `${EMMREGEL[x.k]} Derfor: **${x.b}**.`, f: setn([x.hel.slice(0, x.hel.indexOf(x.rett)), [x.rett, "gronn"], x.hel.slice(x.hel.indexOf(x.rett) + x.rett.length)].filter(y => y !== "")) });
    if (n <= 2 && r.sjanse(.6)) return { type: "fyll", sp: "Velg riktig skrivemåte.", tekst: x.s, hint: "Kommer det en vokal rett etter m-en?", losning: los(x) };
    if (n <= 3 && r.sjanse(.5)) { const t = [...r.trekk(EMM.filter(y => /mm/.test(y.rett)), 3), ...r.trekk(l.filter(y => !/mm/.test(y.rett)), 3)], u = t.filter((y, i) => t.findIndex(z => z.rett.toLowerCase() === y.rett.toLowerCase()) === i); return { type: "sorter", sp: "Skal det stå **m** eller **mm** i ordet?", kurver: ["m", "mm"], ting: u.map(y => [emmHull(y), /mm/.test(y.rett) ? 1 : 0]), hint: "To m-er må ha en vokal på hver side.", losning: u.map(y => ({ t: `**${y.rett.toLowerCase()}**: ${EMMREGEL[y.k]}` })) }; }
    if (n < 5 && r.sjanse(.5)) return { type: "tekst", sp: "Rett skrivefeilen i setningen.", start: x.gal, svar: x.hel, noye: true, hint: "Let etter ordet med m.", losning: los(x) };
    const rette = r.trekk(EMM, 3), gale = r.trekk(EMM.filter(y => !rette.some(z => z.b === y.b)), n > 3 ? 3 : 2).filter((y, i, a) => a.findIndex(z => z.gal === y.gal) === i);
    return { type: "flervalg", sp: "Hvilke setninger er riktig skrevet?", riktige: ulikt(rette.map(y => y.hel)), feil: gale.map(y => y.gal), hint: "Se på hvert ord med m. Hvilken bokstav kommer etter?", losning: gale.map(y => ({ t: `${EMMREGEL[y.k]} Det skal stå **${y.rett}**, ikke «${y.feil}».` })) };
  }
});

// riktig | feil, feil | huskeregel | setning med hull
const FEILORD = R(`
dessverre|desverre,dessvere|Ordet er satt sammen av *dess* og *verre*: to s-er og to r-er.|___ må vi avlyse turen.
interessant|interresant,intressant|Én r og to s-er: *inter* + *essant*.|Foredraget om hvaler var ___.
nysgjerrig|nyskjerrig,nysjerrig|Tenk på *nys* + *gjerrig*.|Katten er veldig ___.
plutselig|pluttselig,plusselig|Én t, og den må være med: *plut-se-lig*.|___ gikk alarmen.
spesielt|spessielt,spesiellt|Én s i midten. *Spesiell* har to l-er, men foran t blir det bare én.|Jeg liker frukt, ___ mango.
forskjellig|forsjellig,foskjellig|Tenk på *for* + *skjell* + *ig*.|Søsknene er veldig ___.
egentlig|egenlig,egentli|Husk både t-en og g-en: *egen-t-lig*.|Hva mener du ___?
kanskje|kansje,kannskje|Ordet er laget av *kan* og *skje*.|___ kommer hun i morgen.
gjerne|jerne,gjærne|Stum g først, og så *j*: *gj*.|Jeg vil ___ være med.
hvordan|vordan,hvorden|Spørreord begynner ofte med *hv*.|___ virker en vindmølle?
hvorfor|vorfor,hvorfår|Spørreord begynner ofte med *hv*: *hvor* + *for*.|___ er himmelen blå?
akkurat|akurat,akkuratt|To k-er, men bare én t.|Bussen gikk ___ nå.
selvfølgelig|selfølgelig,selvføllgelig|Tenk på *selv* + *følge* + *lig*.|___ kan du låne sykkelen.
faktisk|fakktisk,faktisg|Bare én k foran t: *fakt* + *isk*.|Det er ___ sant.
til slutt|tilslutt,til slut|To ord, og to t-er: *til slutt*.|___ fant vi veien hjem.
i dag|idag,i-dag|To ord, akkurat som *i går* og *i morgen*.|Vi har svømming ___.
etter hvert|etterhvert,ettervert|To ord, og *hvert* med hv.|Det ble mørkt ___.
adresse|addresse,adrese|Én d og to s-er.|Skriv navn og ___ på pakken.
tallerken|talerken,tallærken|To l-er og e i midten.|Sett en ___ på bordet.
oppdage|opdage,oppdake|Ordet er satt sammen av *opp* og *dage*.|Prøv å ___ feilen.
annerledes|anderledes,annerledest|To n-er: *annerledes*.|I dag er alt ___.
overrasket|overasket,overassket|Tenk på *over* + *rasket*: to r-er.|Hun ble ___ over gaven.
hyggelig|hygglig,hygelig|To g-er, og husk e-en: *hygge* + *lig*.|Det var et ___ besøk.
forsiktig|forsikktig,forsitig|Bare én k foran t.|Vær ___ på isen.
tilfeldig|tilfelldig,tilfellig|Én l foran d.|Vi møttes helt ___.
mulig|muli,mullig|Ordet slutter på *-ig*, selv om du ikke hører g-en.|Er det ___ å bytte plass?
hjørne|jørne,hjørrne|Stum h foran j, og bare én r.|Kiosken ligger på neste ___.
hjelpe|jelpe,hjellpe|Stum h foran j: *hjelp*.|Kan du ___ meg med leksene?
gjerde|jerde,gjærde|Stum g foran j, og en stum d.|Kua hoppet over et ___.
ferdig|færdig,ferdi|E, ikke æ, og *-ig* til slutt.|Er du ___ med boka?
sannsynlig|sansynlig,sannsynelig|Tenk på *sann* + *syn* + *lig*.|Det er ___ at det blir snø.
likevel|likkevel,likevell|Tenk på *like* + *vel*: én k og én l.|Det regnet, men vi gikk ___.
alltid|altid,alltidd|Tenk på *all* + *tid*.|Hun er ___ blid.
aldri|alldri,aldrig|Bare én l foran d, og ingen g til slutt.|Jeg har ___ vært i Lofoten.
skjelett|skjellett,sjelett|Én l og to t-er.|Et ___ består av mange bein.
medisin|medesin,medisinn|I i midten, og én n til slutt.|Legen ga meg ___.
temperatur|tempratur,temperatuur|Husk e-en: *tempe-ra-tur*.|Vannet har fin ___.
bibliotek|biblotek,biblioteck|Husk den andre i-en: *bibli-o-tek*.|Vi lånte bøker på et ___.
appelsin|apelsin,appellsin|To p-er og én l.|Vil du ha en ___?
hvilken|vilken,hvillken|Spørreord begynner ofte med *hv*, og her er det én l.|___ farge liker du best?
morgen|morran,mårgen|Vi skriver o, og g-en må være med.|Vi ses i ___.
vanskelig|vansklig,vannskelig|Én n, og husk e-en: *vanske* + *lig*.|Oppgaven var ___.`).map(x => [x[0], x[1].split(","), x[2], x[3]]);
// Ord som høres like ut
const LIKLYD = R(`
Han har [vært|hvert|verdt] syk i en uke.|*vært* kommer av verbet *å være*: har vært.
[Hvert|Vært|Verdt] år drar vi på fjellet.|*hvert* betyr «alle»: hvert år, hvert barn.
Boka er [verdt|vært|hvert] pengene.|*verdt* handler om verdi: det er verdt det.
Har du [vært|hvert|verdt] på sirkus?|*vært* kommer av verbet *å være*: har vært.
Vi får en is [hver|vær|være].|*hver* betyr «alle, én for én».
Det var fint [vær|hver|hvær] i går.|*vær* er sol, regn og vind.
Det er ikke [verdt|vært|hvert] å krangle om.|*verdt* handler om verdi: verdt å gjøre.
Vil du ha [noe|nå] å drikke?|*noe* er en ting vi ikke sier navnet på.
Vi må gå [nå|noe].|*nå* betyr «akkurat i dette øyeblikket».
Har det skjedd [noe|nå] gøy i dag?|*noe* er en ting vi ikke sier navnet på.
[Nå|Noe] er klokka fem.|*nå* handler om tid.
Jeg vil [gjerne|hjerne] ha mer suppe.|*gjerne* betyr at du har lyst. *Hjernen* er inni hodet.
Hunden spiste opp [hele|hæle] kaka.|*hele* betyr alt sammen. En *hæl* sitter på foten.
[Hvem|Vem] ringte?|Spørreordene *hvem, hva* og *hvor* har stum h.
[Hva|Va] heter hunden din?|Spørreordene *hvem, hva* og *hvor* har stum h.`);
ferdighet({
  id: "s5-vanlige-feil", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "Ord mange skriver feil", ikon: "🔎", om: "Dessverre, interessant, nysgjerrig og andre lumske ord.",
  forklar: () => [
    { t: "Noen ord skrives ikke slik de høres ut. Da hjelper det ikke bare å lytte. Du må **lære deg et triks** for hvert ord.", f: setn([X("desverre", "dessverre")]) + setn([X("nyskjerrig", "nysgjerrig")], { d: 1.2 }) },
    { t: "**Triks 1: Del ordet.** Mange lange ord er satt sammen av ord du kan fra før.", f: linjer([[["dess", "bla"], "+", ["verre", "gronn"]], [["nys", "bla"], "+", ["gjerrig", "gronn"]], [["over", "bla"], "+", ["rasket", "gronn"]]]) },
    { t: "**Triks 2: Finn den stumme bokstaven.** Spørreord har stum h (*hvem, hva, hvor*), og mange ord slutter på *-ig* der g-en ikke høres.", f: setn([["{rod:h}vordan", "bla"], ["{rod:h}jelpe", "bla"], ["muli{rod:g}", "bla"], ["{rod:g}jerne", "bla"]]) },
    { t: "**Triks 3: Tenk på betydningen** når to ord høres like ut.", f: F.tabell([["Ord", "Betyr"], ["har **vært**", "av *å være*"], ["**hvert** år", "alle år"], ["**verdt** det", "har verdi"]]) },
    { t: "**Vanlig feil:** å skrive to ord i ett. *I dag*, *til slutt* og *etter hvert* er alltid to ord.", f: linjer([[X("idag", "i dag")], [X("tilslutt", "til slutt")], [X("etterhvert", "etter hvert")]]) }
  ],
  oppgave(n, r) {
    const x = r.av(FEILORD), f = setn([[x[0], "gronn"]], { s: 26 });
    if (n >= 3 && r.sjanse(.25)) { const y = r.av(LIKLYD); return { type: "fyll", sp: "Hvilket ord passer?", tekst: y[0], hint: "Tenk på hva ordet betyr i setningen.", losning: y[1] }; }
    if (n <= 2 || r.sjanse(.3)) return V(`Hvilket ord er riktig skrevet?\n*${x[3]}*`, x[0], x[1], { t: x[2], f }, { hint: "Kan ordet deles i mindre ord du kjenner?" });
    if (n === 3) return { type: "fyll", sp: "Velg riktig skrivemåte.", tekst: x[3].replace("___", `[${x[0]}|${x[1].join("|")}]`), hint: "Del ordet i to og se på hver del.", losning: { t: x[2], f } };
    if (n === 4 || r.sjanse(.5)) { const g = x[1][0], st = t => x[3].startsWith("___") ? stor(t) : t; return { type: "tekst", sp: "Rett ordet som er skrevet feil.", start: x[3].replace("___", st(g)), svar: x[3].replace("___", st(x[0])), noye: true, hint: "Resten av setningen er riktig.", losning: { t: x[2], f } }; }
    const l = r.trekk(FEILORD, 6); return { type: "flervalg", sp: "Hvilke ord er riktig skrevet?", riktige: l.slice(0, 3).map(y => y[0]), feil: l.slice(3).map(y => r.av(y[1])), hint: "Tre av dem er riktige.", losning: l.slice(3).map(y => ({ t: `**${y[0]}**: ${y[2]}` })) };
  }
});

// første ledd | bindebokstav | andre ledd | setning med hull (når den finnes)
const SAMMEN = R(`
fotball||bane|Vi møttes på en ___.
sommer||ferie|Snart er det ___!
sjokolade||kake|Han bakte en stor ___.
barn|e|hage|Broren min går i ___.
jul|e|gave|Hun pakket inn en ___.
land|s|by|De bodde i en liten ___.
arbeid|s|dag|Det ble en lang ___.
vinter||jakke|Jeg har fått ny ___.
kylling||salat|Vi spiste ___ til lunsj.
jordbær||syltetøy|Brødskiva har ___ på.
skole||gård|Vi lekte i en tom ___.
fiske||stang|Onkel har en gammel ___.
natt||bord|Klokka står på et ___.
kjærlighet|s|brev|Han skrev et langt ___.
bil||nøkkel|Hun mistet en ___.
hest|e|hale|Lina har håret i ___.
fødsel|s|dag|I dag har bestemor ___.
middag|s|bord|Familien satt rundt et ___.
vennskap|s|bånd|Jeg lagde et ___ til deg.
eple||juice|Kan jeg få et glass ___?
bord||tennis|Vi spiller ___ hver onsdag.
data||spill|Han laget sitt eget ___.
papir||fly|Læreren fant et ___ på gulvet.
blåbær||pai|Det lukter ___ her inne.
dyr|e|park|Vi så en gaupe i en ___.
mus|e|felle|Vi satte opp en ___.
trafikk||lys|Stopp ved neste ___.
klasse||rom|Vi har fått et lyst ___.
hund|e|hus|Pappa snekrer et ___.
katt|e|mat|Husk å kjøpe ___!
vaffel||jern|Har dere et ___ her?
løve||unge|I dyreparken så vi en ___.
sykkel||hjelm|Bruk alltid ___!
regn||bue|Se, der er det en ___!
snø||mann|Barna bygde en ___.
tann||lege|I morgen skal jeg til ___.
fjell||tur|Klassen dro på ___.
kveld|s|mat|Vi spiser ___ klokka åtte.
tur||sekk|Pakk en ___ med mat og klær.
lomme||lykt|Ta med en ___ på telttur.`).map(([a, b, c, s]) => ({ a, b, c, s, o: a + b + c, sp: a + b + " " + c, u: b ? a + c : a + "-" + c }));
// Setninger som får helt ny mening når ordet deles: riktig ord, delt, hva det rette betyr, hva det delte betyr
const DELT = R(`
kortstokk|en kort stokk|kort du spiller med|en trebit som ikke er lang
varmeovn|en varm ovn|en ovn som varmer opp rommet|en ovn som er varm å ta på
hvitløk|en hvit løk|en liten løk med sterk smak|en vanlig løk som er hvit
gammeldans|en gammel dans|en egen type danser, for eksempel vals|en dans som er gammel
ananasringer|Ananas ringer|skiver av ananas|at en ananas bruker telefonen
lammekoteletter|lamme koteletter|kjøtt fra lam|koteletter som ikke kan røre seg
storesøster|en stor søster|en søster som er eldre enn deg|en søster som er høy
kyllinglever|Kylling lever|lever fra en kylling|at en kylling er i live
fiskekake|Fiske kake|mat laget av fisk|å dra på fisketur etter en kake`);
ferdighet({
  id: "s5-sammensatte-ord", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "Sammensatte ord", ikon: "🔗", om: "Ett ord eller to? Unngå orddeling.",
  forklar: () => [
    { t: "På norsk kan vi sette sammen to ord til ett nytt ord. Da skriver vi dem **uten mellomrom**.", f: setn([["fotball", "bla"], "+", ["bane", "oransje"], "=", ["fotballbane", "gronn"]]) },
    { t: "Det **siste** ordet sier hva det er. En *fotballbane* er en slags *bane*. Det første ordet sier hvilken type det er.", f: F.tabell([["Første ord", "Siste ord", "Hva er det?"], ["sjokolade", "**kake**", "en slags kake"], ["hunde", "**hus**", "et slags hus"]]) },
    { t: "Noen ganger trengs det en **bindebokstav**, en *e* eller en *s*. Si ordet høyt, så hører du det.", f: linjer([[["jul", "bla"], ["e", "rod"], ["gave", "oransje"]], [["arbeid", "bla"], ["s", "rod"], ["dag", "oransje"]]]) },
    { t: "**Triks:** Si ordene høyt. Er det ett trykk, først i ordet, er det *ett* ord. Hører du to like tunge trykk, er det to ord.", f: linjer([[["**HVIT**løk", "gronn", "ett trykk, ett ord"]], [["**HVIT**", "bla", "to trykk"], ["**LØK**", "bla", "to ord"]]]) },
    { t: "**Pass på!** Deler du ordet, kan meningen bli helt feil. *Lammekoteletter* er kjøtt fra lam. *Lamme koteletter* er koteletter som ikke kan røre seg!", f: setn([X("lamme koteletter", "lammekoteletter")]) }
  ],
  oppgave(n, r) {
    const x = r.av(SAMMEN), los = { t: `**${x.o}** er en slags *${x.c}*. Da er det ett ord${x.b ? `, med *${x.b}* som bindebokstav` : ""}.`, f: setn([[x.a, "bla"], ...(x.b ? [[x.b, "rod"]] : []), [x.c, "oransje"], "=", [x.o, "gronn"]]) };
    if (n === 1 || n === 2 && r.sjanse(.4)) return V(`Hva er riktig skrevet?\n*${x.s}*`, x.o, [x.sp, x.u], los, { hint: "Er det én ting eller to?", hvis: { [x.sp]: "Da blir det to ord. Dette er navnet på én ting." } });
    if (n === 2 || n === 3 && r.sjanse(.5)) { const y = r.av(SAMMEN.filter(z => z.b || n < 3)); return { type: "bygg", sp: `Sett sammen **${y.a}** og **${y.c}** til ett ord. Trengs det en bindebokstav?`, svar: y.b ? [y.a, y.b, y.c] : [y.a, y.c], ekstra: ["e", "s"].filter(z => z !== y.b), hint: "Si ordet høyt. Hører du en *e* eller en *s* i midten?", losning: { t: `Vi sier **${y.o}**. ${y.b ? `Det er *${y.b}* som binder ordene sammen.` : "Her trengs ingen bindebokstav."}`, f: setn([[y.o, "gronn"]], { s: 26 }) } }; }
    if (n === 5 && r.sjanse(.5) || n === 4 && r.sjanse(.2)) { const y = r.av(DELT), delt = r.sjanse(.5); return V(delt ? `Hva har du egentlig skrevet når det står **${y[1].replace(/^en /, "")}** med mellomrom?` : `Hva betyr **${y[0]}**, skrevet i ett ord?`, stor(delt ? y[3] : y[2]), [stor(delt ? y[2] : y[3]), "Det er ingen forskjell"], [{ t: `**${stor(y[0])}** i ett ord betyr ${y[2]}.` }, { t: `Med mellomrom, **${y[1]}**, betyr det ${y[3]}.` }], { hint: "Les ordene ett for ett, akkurat slik de står." }); }
    if (n === 3 || r.sjanse(.6)) return { type: "tekst", sp: "Ett ord er delt feil. Rett setningen.", start: x.s.replace("___", x.sp), svar: x.s.replace("___", x.o), noye: true, hint: "Hvilke to ord er egentlig navnet på én ting?", losning: los };
    const l = r.trekk(SAMMEN, 5); return { type: "flervalg", sp: "Hvilke setninger er riktig skrevet?", riktige: l.slice(0, 2).map(y => y.s.replace("___", y.o)), feil: l.slice(2).map(y => y.s.replace("___", y.sp)), hint: "Let etter ord som er delt i to.", losning: l.slice(2).map(y => ({ t: `«${y.sp}» skal være ett ord: **${y.o}**.` })) };
  }
});

/* ---------- Komma 1 ----------  r oppramsing, m men, h to helsetninger, t tiltale og svarord. Kommaene flyttes og fjernes av oppgavene. */
const KOMMA1 = R(`
r|Vi kjøpte melk, brød og ost.\nr|Sekken var full av bøker, blyanter, papir og epler.\nr|Hun har en liten, brun hund.\nr|På bondegården så vi kuer, griser og høner.\nr|Jeg liker å lese, tegne og svømme.\nr|Flagget er rødt, hvitt og blått.\nr|Vi besøkte Bergen, Stavanger, Kristiansand og Oslo.\nr|Han var trøtt, sulten og kald.\nr|Du trenger mel, egg, melk og sukker.\nr|Det var en lang, mørk natt.
m|Hun var trøtt, men glad.\nm|Huset er lite, men koselig.\nm|Jeg vil gjerne komme, men jeg er syk.\nm|Det blåste, men vi seilte likevel.\nm|Han prøvde hardt, men tapte kampen.\nm|Suppa var varm, men god.\nm|Broren min er liten, men sterk.\nm|Vi lette overalt, men fant ikke nøkkelen.\nm|Boka var lang, men spennende.\nm|Alle lo, men jeg skjønte ikke vitsen.
h|Sola skinte, og barna badet.\nh|Mamma leste, og jeg tegnet.\nh|Det regnet, så vi gikk inn.\nh|Du kan sykle, eller du kan ta bussen.\nh|Klokka ringte, og alle løp ut.\nh|Vi må skynde oss, for bussen går snart.\nh|Katten sov, og hunden snorket.\nh|Han frøs, for han hadde glemt lua.\nh|Jeg vasker opp, og du tørker.\nh|Snøen smeltet, og bekken rant.\nh|Fatima sang, og Oskar spilte gitar.
t|Kom hit, Oskar!\nt|Ja, det vil jeg gjerne.\nt|Nei, jeg har ikke sett den.\nt|Mamma, kan du hjelpe meg?\nt|Kan du hjelpe meg, mamma?\nt|Takk for hjelpen, Aisha!\nt|Bestefar, hvor er brillene dine?\nt|Å, så fint det var!\nt|Pass deg, Emil!\nt|Jo, det er helt sant.\nt|Oi, der gikk glasset i gulvet!`).map(([k, s]) => ({ k, s }));
const UTENK = L(`Hun satte seg ned og leste avisa.\nVi drakk saft og vann.\nPå hytta spiller vi kort.\nHan kom inn og lukket døra.\nJeg har en hund og to katter.\nEtter middag går vi en tur.\nBarna løp og lo.\nI går var det storm.\nVil du ha te eller kaffe?\nOm sommeren bader vi i elva.\nMoren min sykler til jobben.\nDen gamle mannen vinket til oss.`);
const K1REGEL = { r: "Det er en **oppramsing**. Vi setter komma mellom tingene, men ikke foran *og* til slutt.", m: "Vi setter alltid komma foran **men**.", h: "To hele setninger er bundet sammen. Begge har sitt eget subjekt og verbal, så det skal være **komma foran bindeordet**.", t: "Vi setter komma ved **navn vi roper på** og etter **svarord og utrop** som *ja, nei* og *oi*." };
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
ferdighet({
  id: "s5-komma-1", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "Kommaregler 1", ikon: ",", om: "Oppramsing, men, to setninger og navn.",
  forklar: () => [
    { t: "Et komma viser leseren hvor det er en liten **pause**. Her er fire regler som du får bruk for nesten hver dag.", f: visKomma("Kom og spis, bestefar!") },
    { t: "**1. Oppramsing:** Komma mellom tingene du ramser opp, men *ikke* foran *og* før den siste.", f: visKomma("Vi kjøpte melk, brød, ost og epler.") },
    { t: "**2. Foran «men»:** Det skal alltid være komma foran *men*.", f: visKomma("Hun var trøtt, men glad.") },
    { t: "**3. Mellom to hele setninger:** Når *og, eller, for* eller *så* binder sammen to setninger som begge har subjekt og verbal, skal det være komma foran.", f: visKomma("Sola skinte, og barna badet.") + `<div ${an("vis", 1.6)}">${setn([["Sola skinte", "bla", "setning 1"], ["barna badet", "gronn", "setning 2"]], { d: 1.8 })}</div>` },
    { t: "**4. Navn og svarord:** Komma når du snakker til noen, og etter *ja, nei, jo* og *oi*.", f: linjer([["Kom hit", K, "Oskar!"], ["Ja", K, "det vil jeg gjerne."]]) },
    { t: "**Pass på!** Er det samme person som gjør to ting, er det bare én setning. Da skal det *ikke* være komma foran *og*.", f: setn(["Hun", ["satte seg", "rod"], "og", ["leste", "rod"], "avisa."]) + `<p ${an("vis", 1.4)}margin:4px 0">Bare ett subjekt: <i>hun</i>. Ingen komma.</p>` }
  ],
  oppgave(n, r) {
    const x = r.av(KOMMA1.filter(y => n > 1 || "rm".includes(y.k))), los = [{ t: K1REGEL[x.k], f: visKomma(x.s) }], hint = { r: "Er det noe som ramses opp?", m: "Se etter ordet *men*.", h: "Finn stedet der den ene setningen slutter og den neste begynner.", t: "Er det noen man snakker til, eller et svarord?" }[x.k];
    if (n <= 2) return kommaOppg(r, r.av(["merk", "valg"]), x.s, los, hint);
    if (n === 3) return r.sjanse(.4) ? { type: "sorter", sp: "Hvorfor er det komma i setningen?", kurver: ["Oppramsing", "Foran «men»", "To setninger", "Navn eller svarord"], ting: ["r", "m", "h", "t"].flatMap(k => r.trekk(KOMMA1.filter(y => y.k === k && (k !== "m" || y.s.length < 45 && !/men (jeg|vi) /.test(y.s))), k === "h" ? 2 : 1).map(y => [y.s, "rmht".indexOf(k)])), hint: "Se på ordet rett etter kommaet.", losning: "Se på det som står på hver side av kommaet: ting som ramses opp, ordet *men*, to hele setninger eller et navn." } : kommaOppg(r, r.av(["merk", "tekst"]), x.s, los, hint);
    if (n === 4) return kommaOppg(r, "tekst", x.s, los, hint);
    const m = r.trekk(KOMMA1, 2), u = r.trekk(UTENK, 3); return { type: "flervalg", sp: "Hvilke setninger **mangler** komma?", riktige: m.map(y => utenKomma(y.s)), feil: u, hint: "To av dem mangler komma. De andre er riktige.", losning: m.map(y => ({ t: K1REGEL[y.k], f: visKomma(y.s) })) };
  }
});

/* ---------- Direkte tale ----------  replikk | tegn | verb | navn */
const REPL = R(`
Jeg kommer snart|.|sa|Nora\nKommer du|?|spurte|Nora\nKom hit|!|ropte|trollet\nDet var en gang en konge|.|begynte|bestefar\nHvor er skoene mine|?|spurte|Ali\nSe opp|!|skrek|broren hennes
Jeg er ikke redd|.|hvisket|Ida\nHar du gjort leksene|?|spurte|faren hans\nVi vant|!|jublet|laget\nDøra er låst|.|mumlet|vaktmesteren\nHva heter du|?|spurte|jenta\nStopp|!|ropte|dommeren
Maten er klar|.|sa|kokken\nEr det langt igjen|?|spurte|Emil\nIkke gå på isen|!|advarte|bestemor\nJeg har funnet et kart|.|fortalte|Samira\nHvem banker på|?|spurte|kongen\nGratulerer med dagen|!|ropte|alle
Det kommer til å snø|.|sa|læreren\nKan du holde på en hemmelighet|?|hvisket|Leo\nHjelp|!|skrek|prinsen\nHunden min heter Trym|.|forklarte|Amal\nHva er klokka|?|spurte|mora\nLøp|!|ropte|kapteinen
Jeg glemte sekken|.|innrømmet|Jonas\nVil du være med|?|spurte|naboen\nNå begynner det|!|hvisket|søsteren min\nVi må snu|.|sa|guiden\nHar noen sett katten|?|spurte|Mina\nHurra|!|ropte|barna
Boka er på biblioteket|.|svarte|Oskar\nHvorfor ler du|?|spurte|legen\nTi stille|!|freste|heksa\nJeg vil hjem|.|snufset|gutten`).map(([t, tg, v, n]) => ({ t, tg, v, n, foran: `«${t}${tg === "." ? "»," : tg + "»"} ${v} ${n}.`, bak: `${stor(n)} ${v}: «${t}${tg}»`, strek: `– ${t}${tg === "." ? "," : tg} ${v} ${n}.` }));
ferdighet({
  id: "s5-direkte-tale", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "Direkte tale", ikon: "💬", om: "Tegnene du trenger når noen snakker i teksten.",
  forklar: () => [
    { t: "Når du skriver nøyaktig det noen sier, heter det **direkte tale**. Leseren må se hvor det som blir sagt, begynner og slutter. Derfor bruker vi **anførselstegn** (hermetegn): « og ».", f: boble("👧🏽", "Jeg kommer snart.") + setn(["{rod:«}Jeg kommer snart{rod:»}, sa Nora."], { d: 1 }) },
    { t: "Kommer det *sa Nora* etterpå? Da setter vi **komma etter** det siste anførselstegnet, og ikke punktum inni.", f: setn(["«Jeg kommer snart»", K, "sa Nora."]) },
    { t: "Er det et spørsmål eller et rop, beholder vi **?** og **!** inni anførselstegnene. Da skal det *ikke* være komma.", f: linjer([["«Kommer du{rod:?}» spurte Nora."], ["«Kom hit{rod:!}» ropte trollet."]]) },
    { t: "Står navnet **først**, bruker vi **kolon** og stor bokstav. Punktumet står da inni anførselstegnene.", f: setn(["Nora sa**:** «{rod:J}eg kommer snart{rod:.}»"]) },
    { t: "I bøker ser du ofte **replikkstrek** i stedet. Da begynner hver replikk på ny linje med en strek, og du trenger ikke anførselstegn.", f: linjer([["{rod:–} Kommer du? spurte Nora."], ["{rod:–} Ja, straks, sa Ali."]]) + `<p ${an("vis", 1.8)}margin:4px 0;font-size:15px">Velg én måte, og bruk den i hele teksten.</p>` }
  ],
  oppgave(n, r) {
    const x = r.av(REPL.filter(y => n > 1 || y.tg === ".")), p = x.tg === ".", hl = [{ t: p ? "Det er en vanlig setning. Kommaet står etter anførselstegnet." : `Tegnet **${x.tg}** hører til det som blir sagt, og står inni anførselstegnene. Da trengs ikke komma.`, f: setn([x.foran]) }], hint = p ? "Hvor skal kommaet stå når *" + x.v + " " + x.n + "* kommer etterpå?" : "Er det en vanlig setning, et spørsmål eller et rop?";
    const galF = [`«${x.t}${p ? ",»" : "»" + x.tg} ${x.v} ${x.n}.`, `«${x.t}${p ? "»" : x.tg + "»,"} ${x.v} ${x.n}.`, `«${x.t}${p ? ".»" : "»,"} ${x.v} ${x.n}.`], galB = [`${stor(x.n)} ${x.v} «${x.t}${x.tg}»`, `${stor(x.n)} ${x.v}, «${x.t}${x.tg}»`, `${stor(x.n)} ${x.v}: «${x.t[0].toLowerCase() + x.t.slice(1)}»${x.tg}`];
    const bak = { t: "Når den som snakker, står først, bruker vi kolon, stor bokstav og tegnet inni anførselstegnene.", f: setn([x.bak]) };
    if (n <= 2) return r.sjanse(.6) ? V("Hvilken setning har riktige tegn?", x.foran, galF, hl, { hint }) : { type: "fyll", sp: "Hvilke tegn skal stå her?", tekst: `«${x.t}[${p ? "»,|,»|.»" : `${x.tg}»|»${x.tg}|${x.tg}»,`}] ${x.v} ${x.n}.`, hint, losning: hl };
    if (n === 3) return r.sjanse(.5) ? V("Hvilken setning har riktige tegn?", x.bak, galB, bak, { hint: "Hva setter vi rett foran det som blir sagt?" }) : { type: "bygg", sp: "Bygg replikken med riktige tegn.", svar: p ? ["«", x.t, "»", ",", ` ${x.v} ${x.n}.`] : ["«", x.t, x.tg, "»", ` ${x.v} ${x.n}.`], ekstra: p ? ["."] : [","], hint, losning: hl };
    if (n === 4 || r.sjanse(.6)) { const b = r.sjanse(.4); return { type: "tekst", sp: b ? `Skriv det **${x.n}** sier som direkte tale. Begynn med *${stor(x.n)} ${x.v}*.` : "Sett inn anførselstegn og andre tegn som mangler.", start: b ? `${stor(x.n)} ${x.v} ${x.t}` : `${x.t} ${x.v} ${x.n}`, svar: b ? x.bak : [x.foran, x.strek], noye: true, tegn: ["«", "»", ",", ":", ".", "?", "!"], hint: b ? "Kolon først, så anførselstegn. Husk tegnet til slutt." : hint, losning: b ? bak : hl }; }
    return V(`Hvordan skriver du dette med **replikkstrek**?\n${x.foran}`, x.strek, [`– «${x.t}${x.tg === "." ? "" : x.tg}» ${x.v} ${x.n}.`, `– ${x.t}${p ? "." : x.tg + ","} ${x.v} ${x.n}.`, `– ${x.t} – ${x.v} ${x.n}.`], { t: `Med replikkstrek trengs ikke anførselstegn. ${p ? "Kommaet står foran *" + x.v + "*." : "Tegnet " + x.tg + " står rett etter det som blir sagt."}`, f: setn([x.strek]) }, { hint: "Replikkstrek og anførselstegn brukes ikke sammen." });
  }
});

/* ---------- Fagtekst ----------  tema | innledning | hoveddel | hoveddel | avslutning | mening (passer ikke) | mellomtittel til første hoveddel */
const FAGT = R(`
Isbjørnen|Isbjørnen er det største rovdyret på land.|Isbjørnen har tykk pels og et lag med spekk som holder på varmen.|Den jakter mest på sel, og venter ofte ved pustehull i isen.|Isbjørnen er altså godt tilpasset livet i kulda, men den trenger isen for å skaffe mat.|Jeg synes isbjørner er det søteste som finnes.|Kropp og pels
Vulkaner|En vulkan er en åpning i jordskorpa der smeltet stein kan komme opp.|Under jorda heter den smeltede steinen magma, og når den kommer ut, heter den lava.|Når trykket blir stort nok, får vi et utbrudd.|Kort sagt er vulkaner farlige, men de lager også ny og fruktbar jord.|Vulkaner er kjempeskumle, og ingen burde bo der.|Magma og lava
Humla|Humla er et insekt som er viktig for naturen vår.|Humler flyr fra blomst til blomst og samler nektar og pollen.|Når de gjør det, hjelper de plantene med å lage frø og frukt.|Uten humler og andre insekter ville vi altså hatt mye mindre bær og frukt.|Humler burde vært med i alle barnebøker.|Mat fra blomstene
Månen|Månen er jordas eneste naturlige måne.|Den bruker omtrent 27 døgn på en runde rundt jorda.|Månen lager ikke lys selv, men sender sollys tilbake til oss.|Månen er med andre ord vår nærmeste nabo i verdensrommet, og den lyser opp nettene våre.|Fullmånen er vakrere enn sola.|Runden rundt jorda
Reindrift|Reindrift er en viktig del av den samiske kulturen.|Reinen spiser blant annet lav, og flokkene flytter mellom vinterbeite og sommerbeite.|Før brukte gjeterne ski, men nå bruker mange snøscooter.|Reindrifta har altså forandret seg, men kunnskapen går fortsatt i arv.|Det må være det fineste yrket i verden.|Beite og flytting
Skjelettet|Skjelettet er stativet som holder kroppen din oppe.|En voksen har litt over 200 knokler, mens en nyfødt baby har flere.|Knoklene beskytter også organer, for eksempel hjernen og hjertet.|Uten skjelett ville vi altså verken kunne stå eller beskytte det som er inni oss.|Skjeletter er morsomst på karneval.|Antall knokler
Vikingskip|Vikingskipene var blant de raskeste skipene i sin tid.|Skipene ble bygd av treplanker som lå over hverandre, og de var lette og smidige.|De stakk ikke dypt, og derfor kunne vikingene seile langt inn i grunne elver.|Alt i alt var skipene en viktig grunn til at vikingene kunne reise så langt.|Jeg hadde aldri turt å reise med et vikingskip.|Slik ble skipene bygd
Vannets kretsløp|Vannet på jorda er alltid på vei, og reisen kalles vannets kretsløp.|Sola varmer opp vannet i havet, så noe av det blir til damp og stiger opp.|Høyt oppe blir dampen til små dråper, og dråpene lager skyer.|Til slutt faller vannet ned igjen som regn eller snø, og så begynner reisen på nytt.|Regn er det kjedeligste været vi har.|Fra hav til damp
Ulven|Ulven er et rovdyr som lever i flokk.|En flokk består som regel av et foreldrepar og ungene deres.|Ulvene samarbeider når de jakter på store dyr som elg.|Samarbeidet i flokken er med andre ord det som gjør ulven til en dyktig jeger.|Jeg blir redd bare jeg hører ordet ulv.|Flokken
Sykkelen|Sykkelen er et framkomstmiddel med to hjul som drives av musklene våre.|De første syklene på 1800-tallet hadde ikke pedaler, så folk sparket seg framover.|Senere fikk sykkelen pedaler, kjede og hjul fylt med luft.|I dag brukes sykkelen over hele verden, både til trening og transport.|Alle burde sykle til skolen hver dag.|De første syklene
Søvn|Søvn er like viktig for kroppen som mat og drikke.|Når du sover, sorterer hjernen det du har lært i løpet av dagen.|Kroppen reparerer seg selv og vokser mens du hviler.|Derfor er det lurt å legge seg i god tid, særlig når du skal lære noe nytt.|Det er urettferdig at barn må legge seg først.|Hjernen om natta
Poteten|Poteten er en knoll som vokser under jorda.|Den kommer opprinnelig fra Sør-Amerika og kom til Norge på 1700-tallet.|Poteten ble populær fordi den ga mye mat, også på små jorder.|I dag er poteten fortsatt en vanlig del av norsk middagsmat.|Kokte poteter smaker egentlig ingenting.|Fra Sør-Amerika til Norge`);
const FDEL = ["Innledning", "Hoveddel", "Avslutning"];
ferdighet({
  id: "s5-fagtekst", fag: "skriving", trinn: 5, kap: "Tekst", navn: "Slik bygges en fagtekst", ikon: "📄", om: "Innledning, hoveddel og avslutning.",
  forklar: () => [
    { t: "En **fagtekst** skal gi leseren kunnskap. Den forteller fakta, ikke hva du synes. For at leseren skal finne fram, deler vi teksten i tre deler.", f: bokser([["Innledning", "Hva handler teksten om?", "bla"], ["Hoveddel", "Fakta, delt i avsnitt", "gronn"], ["Avslutning", "Det viktigste til slutt", "oransje"]]) },
    { t: "**Innledningen** er kort. Den sier hva temaet er, ofte med en setning som *X er …*", f: bokser([["Innledning", FAGT[0][1], "bla"]]) },
    { t: "**Hoveddelen** er lengst. Hvert avsnitt handler om *én* ting, og kan ha en mellomtittel. Slik finner leseren raskt det som er viktig.", f: bokser([["Kropp og pels", FAGT[0][2], "gronn"], ["Mat", FAGT[0][3], "gronn"]]) },
    { t: "**Avslutningen** samler trådene. Se etter ord som *altså, kort sagt, derfor* og *med andre ord*. Her kommer det ikke nye fakta.", f: bokser([["Avslutning", FAGT[0][4], "oransje"]]) },
    { t: "**Vanlig feil:** å blande inn meninger. *Isbjørner er søte* er noe du synes. *Isbjørner spiser sel* er et faktum som kan sjekkes.", f: linjer([[X("Isbjørner er søte.", "Isbjørner spiser sel.")]]) }
  ],
  oppgave(n, r) {
    const x = r.av(FAGT), los = [{ t: "Slik er teksten bygd opp:", f: bokser([["Innledning", x[1], "bla"], ["Hoveddel", x[2] + " " + x[3], "gronn"], ["Avslutning", x[4], "oransje"]]) }];
    const t = r.hel(0, n < 3 ? 2 : 5);
    if (t === 0) { const i = r.av([1, 2, 4]); return V(`Tema: **${x[0]}**. Hvor i fagteksten passer denne setningen best?\n*${x[i]}*`, FDEL[[0, 0, 1, 1, 2][i]], ulikt(FDEL, FDEL[[0, 0, 1, 1, 2][i]]), los, { hint: "Forteller den hva temaet er, gir den fakta, eller oppsummerer den?" }); }
    if (t === 1) return V(`Hvilken setning er best som **innledning** til en fagtekst om ${x[0].toLowerCase()}?`, x[1], [x[5], x[4], x[3]], [{ t: "Innledningen forteller kort hva temaet er. Den skal ikke være en mening eller en oppsummering." }, los[0]], { hint: "Se etter setningen som forteller hva det er.", hvis: { [x[5]]: "Dette er en mening. En fagtekst holder seg til fakta.", [x[4]]: "Denne oppsummerer, så den passer best til slutt." } });
    if (t === 2) { const b = [x[1], x[2], x[3]], i = r.hel(1, 3); b.splice(i, 0, x[5]); return { type: "merk", sp: "Én setning passer **ikke** i en fagtekst. Hvilken?", biter: b, svar: [i], hint: "Hvilken setning er en mening?", losning: `«${x[5]}» er en mening. Den kan ikke sjekkes, og derfor hører den ikke hjemme i en fagtekst.` }; }
    if (t === 3) return { type: "rekke", sp: `Sett teksten om ${x[0].toLowerCase()} i riktig rekkefølge.`, svar: [x[1], x[2] + " " + x[3], x[4]], hint: "Innledning først, avslutning til slutt.", losning: los };
    if (t === 4) return V(`Hva er den beste mellomtittelen til dette avsnittet?\n*${x[2]}*`, x[6], andre(r, FAGT.map(y => y[6]), x[6]), `Avsnittet handler om akkurat dette: **${x[6]}**. En god mellomtittel er kort og sier hva avsnittet handler om.`, { hint: "Hva handler hele avsnittet om?" });
    const y = r.trekk(FAGT, 2); return { type: "sorter", sp: "Hvor i en fagtekst hører setningene hjemme?", kurver: FDEL, ting: y.flatMap(z => [[z[1], 0], [z[2], 1], [z[4], 2]]), hint: "Avslutningen har ofte ord som *altså* eller *kort sagt*.", losning: y.map(z => ({ t: `**${z[0]}**`, f: bokser([["Innledning", z[1], "bla"], ["Hoveddel", z[2], "gronn"], ["Avslutning", z[4], "oransje"]]) })) };
  }
});

const SJ5F = ["Innledningen sier hva teksten handler om", "Bare fakta, ingen meninger", "Hvert avsnitt handler om én ting", "Avslutningen samler det viktigste", "Stor bokstav, punktum og komma er på plass"], SJ5L = ["Jeg sier tydelig hva jeg mener", "Jeg har minst to grunner", "Jeg avslutter med hva som bør skje", "Språket er høflig", "Stor bokstav, punktum og komma er på plass"];
const FRI5 = [
  { sp: "Skriv en kort **fagtekst** om et dyr du kan mye om. Ta med innledning, hoveddel og avslutning.", sjekk: SJ5F, min: 45, eks: "Ekornet er en liten gnager som lever i skogen over hele landet.\n\nEkornet har rødbrun pels om sommeren og gråere pels om vinteren. Den lange halen hjelper det med å holde balansen når det hopper fra tre til tre.\n\nMaten er mest frø fra kongler, men ekornet spiser også sopp og nøtter. Om høsten gjemmer det mat på mange steder.\n\nEkornet er altså godt forberedt når vinteren kommer." },
  { sp: "Skriv en **fagtekst** som forklarer hvordan man gjør noe, for eksempel baker, spiller et spill eller bygger noe.", sjekk: ["Innledningen sier hva leseren skal lære", "Trinnene kommer i riktig rekkefølge", "Jeg bruker ord som *først, deretter, til slutt*", "Jeg har ikke med meninger", "Stor bokstav og punktum er på plass"], min: 40, eks: "Å lage en papirbåt er enkelt når du kan trinnene.\n\nFørst bretter du et ark på midten. Deretter bretter du de to øverste hjørnene inn mot midten, så arket ser ut som et hus. Så bretter du opp kantene nederst, én på hver side.\n\nTil slutt åpner du figuren og drar forsiktig i spissene. Nå er båten klar til å settes på vannet." },
  { sp: "Skriv en **fagtekst** om stedet der du bor. Hva bør en som aldri har vært der, få vite?", sjekk: SJ5F, min: 45, eks: "Stedet jeg bor på, ligger ved en fjord mellom to fjell. Her bor det omtrent to tusen mennesker.\n\nMange jobber på fabrikken nede ved kaia, der de pakker fisk. Andre jobber på skolen, på sykehjemmet eller i butikken.\n\nOm vinteren går folk på ski rett fra døra, og om sommeren bader de i fjorden.\n\nStedet er altså lite, men det har både arbeidsplasser og natur." },
  { sp: "Skriv en **fagtekst** om et yrke. Hva gjør man, og hva må man kunne?", sjekk: SJ5F, min: 45, eks: "En elektriker sørger for at vi har trygg strøm i hus og bygninger.\n\nElektrikere legger ledninger, kobler stikkontakter og finner feil. De må alltid slå av strømmen før de begynner, for strøm kan være farlig.\n\nFor å bli elektriker går man på yrkesfag og er lærling i en bedrift. Til slutt tar man fagprøven.\n\nEn elektriker må med andre ord være både nøyaktig og god til å løse problemer." },
  { sp: "Skriv et kort **leserinnlegg** til lokalavisa: Hva bør gjøres med skoleveien der du bor?", sjekk: SJ5L, min: 40, eks: "Vi trenger fortau i Bakkeveien!\n\nHver morgen går over femti barn i veikanten. Bilene kjører fort, og om vinteren er det mørkt og glatt. Det er farlig.\n\nMed fortau ville flere ha turt å gå til skolen. Da ble det færre biler ved skoleporten, og alle fikk mer mosjon.\n\nJeg håper kommunen setter av penger til fortau neste år.\n\nHilsen Amir, 5. trinn" },
  { sp: "Skriv et **leserinnlegg** om skolemat: Bør alle elever få gratis mat på skolen?", sjekk: SJ5L, min: 40, eks: "Jeg mener at alle elever bør få gratis lunsj på skolen.\n\nFor det første klarer man ikke å følge med når man er sulten. For det andre er det mer rettferdig, for ikke alle har med seg like god mat.\n\nNoen sier at det blir for dyrt. Men hvis alle lærer mer, er det vel verdt pengene?\n\nPolitikerne bør starte med ett måltid i uka, og så se hvordan det går." },
  { sp: "Skriv et **leserinnlegg**: Hva mangler det for barn og unge der du bor?", sjekk: SJ5L, min: 40, eks: "Kjære kommunestyre!\n\nHos oss finnes det fotballbane, men ikke noe sted å være når det regner. Jeg synes vi trenger en ungdomsklubb.\n\nPå en klubb kan alle være med, også de som ikke liker sport. Da får flere venner. Det gamle biblioteket står tomt, så vi trenger ikke å bygge noe nytt.\n\nKan dere åpne en klubb der, i alle fall én kveld i uka?\n\nHilsen Selma" },
  { sp: "Skriv et **leserinnlegg** om kjæledyr: Bør alle hunder gå i bånd i parken?", sjekk: SJ5L, min: 35, eks: "Hunder må gå i bånd i parken!\n\nMange små barn er redde for hunder, og en hund uten bånd kan løpe rett bort til dem. Dessuten kan hunden skremme fugler som har reir om våren.\n\nJeg skjønner at hunder vil løpe fritt. Derfor foreslår jeg at det lages en egen hundepark med gjerde.\n\nDa blir både hundene og barna fornøyde." },
  { sp: "Skriv en kort **fagtekst** om en årstid. Hva skjer i naturen da?", sjekk: SJ5F, min: 40, eks: "Høsten er årstiden mellom sommer og vinter.\n\nDagene blir kortere, og lufta blir kaldere. Mange trær trekker det grønne fargestoffet ut av bladene. Da ser vi gule og røde farger før bladene faller.\n\nNoen dyr samler mat, og mange fugler flyr sørover.\n\nHøsten er altså tida da naturen gjør seg klar for vinteren." },
  { sp: "Skriv et **leserinnlegg**: Skal det være lov å ta med leker eller spill hjemmefra på skolen?", sjekk: SJ5L, min: 35, eks: "Jeg synes vi bør få ta med ett spill hjemmefra hver fredag.\n\nDa får vi prøve spill som andre har, og det er lettere å bli kjent. Når noe er bestemt til én dag, tar det heller ikke tid fra timene.\n\nNoen er redde for at ting blir borte. Derfor kan alle skrive navn på det de tar med.\n\nLa oss prøve i en måned, og så stemme over det!" }
];
ferdighet({
  id: "s5-skriv", fag: "skriving", trinn: 5, kap: "Tekst", navn: "Skriv fagtekst og leserinnlegg", ikon: "✍️", om: "Fortell fakta, eller si hva du mener.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Her skriver du selv. Bestem deg først: Skal teksten **gi fakta** (fagtekst) eller **overbevise** noen (leserinnlegg)?", f: bokser([["Fagtekst", "Slik er det. Kan sjekkes.", "bla"], ["Leserinnlegg", "Dette mener jeg, og derfor.", "rosa"]]) },
    { t: "Et **leserinnlegg** er et kort innlegg til en avis. Det har en påstand, minst to grunner og en oppfordring til slutt.", f: bokser([["Hva mener du?", "Vi trenger fortau i Bakkeveien!", "rosa"], ["Hvorfor?", "Bilene kjører fort, og det er mørkt om vinteren.", "gronn"], ["Hva bør skje?", "Kommunen bør sette av penger neste år.", "oransje"]]) },
    { t: "**Tips:** Skriv tre stikkord før du begynner, ett for hvert avsnitt. Da vet du alltid hva som kommer etterpå.", f: F.brikker(["farlig", "helse", "ønske"]) },
    { t: "Les teksten høyt når du er ferdig. Der du må puste, mangler det ofte et punktum. Bruk sjekklista før du leverer.", f: boble("👀", "Les, rett og les en gang til.") }
  ],
  oppgave: (n, r) => fri(r, n, FRI5)
});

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

/* ==================== 8. trinn ==================== */
const TEGNN = ["Kolon (:)", "Semikolon (;)", "Tankestrek (–)", "Hermetegn («»)"];
// Setningen med alternativ nummer i i klammene (0 er det riktige)
const alt = (s, i) => s.replace(/\[([^\]]*)\]/g, (_, x) => x.split("|")[i]), alle3 = s => /\[([^\]]*)\]/.exec(s)[1].split("|").map((_, i) => alt(s, i));
const JOBB = R(`
Innleder en oppramsing|0|*Husk dette: lue, votter og drikke.*\nInnleder direkte tale|0|*Han ropte: «Vent!»*\nInnleder en forklaring eller det setningen peker fram mot|0|*Hun hadde bare én drøm: å se havet.*
Binder to helsetninger som hører nært sammen|1|*Sola gikk ned; det ble straks kaldere.*\nSkiller grupper i en lang oppramsing som har komma fra før|1|*Vi tok med brød, ost og smør; saft og vann; tepper og puter.*\nEr sterkere enn komma, men svakere enn punktum|1|*Bussen var full; vi måtte gå.*
Setter av en innskutt kommentar|2|*Endelig – etter tre timer – kom bussen.*\nViser fra–til mellom to tall|2|*Butikken er åpen 9–17.*\nLager en pause før noe overraskende|2|*Hun åpnet esken – den var tom.*\nStår mellom to lag som møtes|2|*Kampen Norge–Sverige*
Viser at ordene er noens nøyaktige ord|3|*«Vent!» ropte han.*\nStår rundt tittelen på en novelle eller et dikt|3|*Novella heter «Nattbussen».*\nViser at et ord er brukt ironisk|3|*Han «ryddet» rommet ved å dytte alt under senga.*`).map(x => [x[0], +x[1], x[2]]);
const TEGN = R(`
Vi trenger tre ting[:|;|.] mel, egg og melk.|k\nHusk dette[:|;|.] lue, votter og drikke.|k\nTreneren sa det enkelt[:|;|.] «Dere var best.»|k\nPå skiltet sto det[:|;|.] «Bading forbudt».|k\nJeg har bare ett ønske[:|;|.] å få sove.|k\nTre land grenser til Norge[:|;|.] Sverige, Finland og Russland.|k\nDet er én ting jeg ikke tåler[:|;|.] urettferdighet.|k\nDette må du ha med[:|;|.] pass, billett og penger.|k\nHan hadde bare én drøm[:|;|.] å se havet.|k\nPå døra hang en lapp[:|;|.] «Straks tilbake.»|k\nHun spiller tre instrumenter[:|;|.] fele, piano og trommer.|k\nLæreren spurte[:|;|.] «Hvem vil begynne?»|k
Kampen [Norge–Sverige|Norge - Sverige|Norge-Sverige] endte uavgjort.|f\nButikken er åpen [9–17|9 - 17|9-17].|f\nLes sidene [12–18|12 - 18|12-18] til i morgen.|f\nToget [Oslo–Bergen|Oslo - Bergen|Oslo-Bergen] er i rute.|f\nHun drev bokhandelen i årene [1890–1912|1890 - 1912|1890-1912].|f\nTurnéen varer [3.–9. mai|3. - 9. mai|3.-9. mai].|f
Endelig [– etter tre timer –|–etter tre timer–|- etter tre timer -] kom bussen.|i\nHan åpnet esken [– og|–og|- og] den var tom.|i\nSøsteren min [– hun som bor i Narvik –|–hun som bor i Narvik–|- hun som bor i Narvik -] kommer i morgen.|i\nPenger, pass og billetter [– alt|–alt|- alt] var borte.|i\nDet var bare én som visste svaret [– katten.|–katten.|- katten.]|i\nVi vant [– mot|–mot|- mot] alle odds.|i
Send meg en [e-post|e–post|e - post] når du er framme.|b\nVi så et [tv-program|tv–program|tv - program] om hval.|b\nTegn på et [A4-ark|A4–ark|A4 - ark].|b\nHun er [17-åring|17–åring|17 - åring] og går på videregående.|b
«Jeg kommer snart[», sa|,» sa|» sa] hun.|h\n«Kommer du[?» spurte|?», spurte|»? spurte] han.|h\n«Stopp[!» ropte|!», ropte|»! ropte] vakta.|h\nHar du lest novella [«Nattbussen»|»Nattbussen«|Nattbussen»]?|h\nHan kalte meg en [«venn»|»venn«|«venn], men svarte aldri når jeg ringte.|h\nOrdet [«ski»|»ski«|ski»] er kjent i mange land.|h\nLæreren spurte: [«Hvem vil begynne?»|«Hvem vil begynne»?|«Hvem vil begynne?]|h\nSangen heter [«Vårvise»|»Vårvise«|Vårvise»].|h`);
const TREGEL = { k: "Setningen peker fram mot noe: en oppramsing, en replikk eller en forklaring. Da bruker vi **kolon**.", f: "Mellom steder, lag og tall som betyr *fra–til* eller *mot*, skal det være **tankestrek uten mellomrom**. Den er lengre enn bindestreken.", i: "En innskutt kommentar eller en pause får **tankestrek med mellomrom** på begge sider.", b: "Når vi setter sammen bokstaver eller tall med et ord, bruker vi den korte **bindestreken** uten mellomrom.", h: "Hermetegn ser slik ut på norsk: **« »**. Kommaet står *utenfor*, men spørsmålstegn og utropstegn hører til replikken og står *inni*." };
const SEMIR = L(`Noen elsker vinteren; andre lengter etter sommeren.\nSola gikk ned; det ble straks kaldere.\nHun snakker fransk; han snakker tysk.\nBussen var full; vi måtte gå.\nVi tapte; likevel feiret vi.\nIsen er tynn; ingen får gå utpå.\nBoka er lang; den har seks hundre sider.\nFar er kokk; mor er elektriker.\nHuset er gammelt; taket lekker.\nReven er rød; ulven er grå.`);
const SEMIF = R(`Vi kjøpte; brød, melk og ost.|Mellom verbet og objektet skal det ikke være noe tegn.\nNår det regner; blir gresset vått.|Etter en leddsetning skal det være komma.\nHun sa; «Kom inn!»|Foran en replikk skal det være kolon.\nJeg liker is; og sjokolade.|Her er det bare *og* mellom to ting.\nDen store hunden; bjeffet.|Subjekt og verbal skal ikke skilles.\nFordi bussen var full; måtte vi gå.|Etter en leddsetning skal det være komma.\nHan har tre hobbyer; ski, sjakk og sang.|Foran en oppramsing skal det være kolon.\nVi dro hjem; etter kampen.|*Etter kampen* er ikke en helsetning.\nBoka som lå der; var min.|Etter en leddsetning skal det være komma.\nPå skiltet sto det; «Lukket».|Foran et sitat skal det være kolon.`);
ferdighet({
  id: "s8-tegnsetting", fag: "skriving", trinn: 8, kap: "Rettskriving", navn: "Kolon, semikolon og strek", ikon: ";", om: "Tegnene som gir teksten rytme.",
  forklar: () => [
    { t: "**Kolon** peker framover. Det sier: *Her kommer det!* Bruk det foran en oppramsing, en replikk eller en forklaring.", f: setn(["Husk dette", [":", "rod", "her kommer det"], "lue, votter og drikke."]) },
    { t: "**Semikolon** binder to **helsetninger** som hører tett sammen. Det er sterkere enn komma og svakere enn punktum. *Test:* Kan du sette punktum der? Da kan du ofte bruke semikolon.", f: setn([["Sola gikk ned", "bla", "helsetning"], [";", "rod"], ["det ble straks kaldere", "bla", "helsetning"], "."]) },
    { t: "**Tankestrek** (–) er lengre enn bindestrek (-). Rundt en innskutt kommentar har den mellomrom på begge sider. Mellom tall og lag står den tett.", f: F.tabell([["Tegn", "Bruk"], ["–", "Endelig – etter tre timer – kom bussen."], ["–", "Norge–Sverige, kl. 9–17"], ["-", "e-post, A4-ark"]]) },
    { t: "**Hermetegn** står rundt noens nøyaktige ord, rundt titler på dikt og noveller, og rundt ord du bruker ironisk.", f: linjer([["Han", ["«ryddet»", "lilla", "ironisk"], "ved å dytte alt under senga."]]) },
    { t: "**Vanlig feil:** semikolon foran en oppramsing. Der skal det være kolon.", f: setn(["Han har tre hobbyer", X(";", ":"), "ski, sjakk og sang."]) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (t < (n < 3 ? .45 : .25)) return klass(r, n, JOBB, TEGNN, { sp: x => `Hvilket tegn passer til denne jobben?\n*${x}*`, finn: k => `Hva bruker vi **${["kolon", "semikolon", "tankestrek", "hermetegn"][k]}** til?`, sort: "Hvilket tegn gjør jobben?", antall: 1, hint: "Lag en liten setning i hodet der tegnet er med." });
    if (n >= 2 && t < .5) { const f = r.trekk(SEMIF, 3), s = r.av(SEMIR); return V("I hvilken setning er **semikolon** riktig brukt?", s, f.map(x => x[0]), [{ t: "Semikolon står mellom to helsetninger som begge kan stå alene.", f: setn(s.split(/(;)/).map((x, i) => i === 1 ? [";", "rod"] : [x.trim(), "bla", "helsetning"])) }], { hvis: Object.fromEntries(f), hint: "Kan begge delene stå alene med punktum etter?" }); }
    const x = r.av(TEGN.filter(y => n > 2 || y[1] === "k" || y[1] === "h")), a = alle3(x[0]), los = { t: TREGEL[x[1]], f: setn([a[0]], { s: 18 }) };
    if (n >= 4 && "kh".includes(x[1]) && r.sjanse(.6)) return { type: "tekst", sp: "Rett **tegnsettingen** i setningen.", start: r.av(a.slice(1).filter(y => y.replace(/[«»]/g, '"') !== a[0].replace(/[«»]/g, '"'))), svar: a[0], noye: true, tegn: [":", "«", "»", ","], hint: x[1] === "k" ? "Peker setningen fram mot noe?" : "Hvor skal hermetegn og komma stå?", losning: los };
    return V("Hvilken setning har riktige tegn?", a[0], a.slice(1), los, { hint: { k: "Setningen peker fram mot noe.", f: "Lang eller kort strek? Med eller uten mellomrom?", i: "Lang eller kort strek? Med eller uten mellomrom?", b: "Dette er ett sammensatt ord.", h: "Se nøye på hermetegnene og tegnet ved siden av." }[x[1]] });
  }
});

/* ---------- Sterke og svake verb ---------- */
const DOBB = R(`
Bildet [hang|hengte] på veggen.|h\nHun [hengte|hang] opp bildet.|h\nJakka [hang|hengte] på knaggen.|h\nHan [hengte|hang] jakka på knaggen.|h\nLåven [brant|brente] i natt.|b\nVi [brente|brant] bål på stranda.|b\nHun [brente|brant] det gamle brevet.|b\nLysene [brant|brente] hele kvelden.|b\nDøra [smalt|smelte] igjen av seg selv.|s\nHan [smelte|smalt] igjen døra.|s\nDet [smalt|smelte] i vinduet.|s\nDøra sto og [slang|slengte] i vinden.|l\nHun [slengte|slang] sekken på gulvet.|l`);
const DREGEL = { h: "*henge – hang*: Noe henger av seg selv. *henge – hengte*: Noen henger opp noe.", b: "*brenne – brant*: Noe brenner. *brenne – brente*: Noen brenner noe.", s: "*smelle – smalt*: Det smeller. *smelle – smelte*: Noen smeller med noe.", l: "*slenge – slang*: Noe slenger fram og tilbake. *slenge – slengte*: Noen kaster noe." };
const verbFasit = v => [{ t: v.t === "s" ? `**Å ${v.inf}** er et **sterkt** verb: Preteritum har ingen endelse, og vokalen skifter ofte.` : `**Å ${v.inf}** er et **svakt** verb: Preteritum får en endelse (*-te, -de, -dde, -et* eller *-a*).`, f: tidRad(v) }];
ferdighet({
  id: "s8-sterke-svake", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Sterke og svake verb", ikon: "💪", om: "Drikke, drakk, drukket.",
  forklar: () => [
    { t: "{bla:Svake verb} får en **endelse** i preteritum: *kaste – kastet, lese – leste, bo – bodde*. {rod:Sterke verb} får **ingen endelse**, men skifter ofte vokal: *drikke – drakk*.", f: F.tabell([["Svakt", "Sterkt"], ["les{bla:te}", "dr{rod:a}kk"], ["bo{bla:dde}", "skr{rod:e}v"], ["kast{bla:et}", "g{rod:i}kk"]]) },
    { t: "Mange sterke verb følger **mønstre**. Kan du ett, kan du flere.", f: F.tabell([["Mønster", "Eksempler"], ["i – a – u", "drikke, drakk, drukket\nfinne, fant, funnet"], ["i – e – e", "skrive, skrev, skrevet\ngripe, grep, grepet"], ["æ/e – a – å", "bære, bar, båret\nstjele, stjal, stjålet"]]) },
    { t: "Noen verb finnes i **to utgaver**. Den sterke brukes når noe skjer *av seg selv*, den svake når *noen gjør noe med noe*.", f: linjer([["Bildet", ["hang", "rod", "av seg selv"], "på veggen."], ["Hun", ["hengte", "bla", "noen gjør det"], "opp bildet."]], { p: 1 }) },
    { t: "Slik er det også med *brenne*: Huset **brant**. Hun **brente** brevet. **Triks:** Har setningen et objekt, er det nesten alltid den svake formen.", f: linjer([["Huset", ["brant", "rod"], "."], ["Hun", ["brente", "bla"], ["brevet", "gronn", "objekt"], "."]], { p: 1 }) },
    { t: "**Vanlig feil:** å lage svake former av sterke verb. Slå opp i ordboka når du er i tvil.", f: linjer([[X("har drikket", "har drukket")], [X("har stjelt", "har stjålet")], [X("springte", "sprang")]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), v = r.av(VERB);
    if (n <= 2 && t < .4) { const a = r.trekk(VERB.filter(x => x.t === "s"), n + 2), b = r.trekk(VERB.filter(x => x.t === "u"), n + 2); return { type: "sorter", sp: "Er verbet sterkt eller svakt?", kurver: ["Sterkt", "Svakt"], ting: [...a.map(x => ["å " + x.inf, 0]), ...b.map(x => ["å " + x.inf, 1])], hint: "Si *i går …* foran. Får verbet en endelse?", losning: [...a.slice(0, 2), ...b.slice(0, 2)].flatMap(verbFasit) }; }
    if (n >= 2 && t < .55) { const x = r.av(DOBB); return { type: "fyll", sp: "Velg riktig verbform.", tekst: x[0], hint: "Skjer det av seg selv, eller gjør noen noe med noe?", losning: { t: DREGEL[x[1]], f: setn([hel(x[0])], { s: 18 }) } }; }
    const s = r.av(VERB.filter(x => x.t === "s"));
    if (n >= 3 && t < .8) { const p = r.sjanse(.5), sv = p ? s.perf : s.pret; return { type: "tekst", sp: `Skriv riktig form av **å ${s.inf}**.\n*${p ? "Jeg har" : "I går"} ___${p ? "" : " jeg"}*`, svar: sv, haand: false, hint: "Det er et sterkt verb, så vokalen kan skifte.", losning: verbFasit(s) }; }
    if (t < .75 && n < 5) return V(`Er **å ${v.inf}** et sterkt eller svakt verb?`, v.t === "s" ? "Sterkt" : "Svakt", [v.t === "s" ? "Svakt" : "Sterkt"], verbFasit(v), { valg: ["Sterkt", "Svakt"], hint: `I går … Får *${v.inf}* en endelse i preteritum?` });
    const y = r.av(VERB.filter(x => x.t === "s" && x.pret[0] !== x.perf[0])); return V(`Hvilken rekke er riktig?`, `${y.inf} – ${y.pret[0]} – har ${y.perf[0]}`, [`${y.inf} – ${y.pret[0]} – har ${falske(y).find(z => /(et|dd|a)$/.test(z))}`, `${y.inf} – ${falske(y).find(z => /(te|dde|a)$/.test(z))} – har ${y.perf[0]}`, `${y.inf} – ${y.perf[0]} – har ${y.pret[0]}`], verbFasit(y), { hint: "Si rekka høyt: å …, i går …, jeg har …" });
  },
  rask: r => { const v = r.av(VERB.filter(x => x.t === "s" && x.pret[0] !== x.perf[0])); return { q: `å ${v.inf}: jeg har …`, svar: v.perf[0], feil: ulikt([v.pret[0], ...falske(v)], ...v.perf).slice(0, 3) }; }
});

/* ---------- Partisipp og verbene som blandes ---------- */
const PARTI = R(`
Jeg har [ligget|lagt|liggi] syk i tre dager.|l\nHvem har [lagt|ligget|la] nøklene her?|l\nBoka [lå|la|legget] på bordet i går.|l\nI går [la|lå|ligget] jeg meg tidlig.|l\nHunden [ligger|legger|la] på teppet nå.|l\nKan du [legge|ligge|lagt] mobilen i sekken?|l\nVi må [legge|ligge|lagt] oss nå.|l\nKatten har [ligget|lagt|lå] i sola hele dagen.|l\nHun [la|lå|legget] boka fra seg på benken.|l\nSnøen har [ligget|lagt|lå] siden november.|l
Han [satte|satt|sittet] koppen på bordet.|s\nHan [satt|satte|sittet] i stolen og leste.|s\nHvem har [satt|sittet|satte] sykkelen i gangen?|s\nVi har [sittet|satt|satte] her i en time.|s\nKan du [sette|sitte|satt] glasset i skapet?|s\nDu kan [sitte|sette|satt] ved siden av meg.|s\nHun [satte|satt|sittet] seg på benken.|s\nJeg har [sittet|satt|satte] stille altfor lenge.|s\nHar du [satt|sittet|satte] på vaskemaskinen?|s
Jeg har [drukket|drakk|drikket] opp melka.|p\nHun har [sprunget|sprang|springet] hele veien.|p\nVi har [sunget|sang|synget] den sangen før.|p\nHan har [skrevet|skrev|skrivd] et dikt.|p\nDe har [funnet|fant|finnet] katten.|p\nNoen har [stjålet|stjal|stjelt] sykkelen min.|p\nGlasset har [blitt|ble|blidd] knust.|p\nJeg har [gått|gikk|gådd] feil.|p\nHun har [sett|så|sedd] filmen før.|p\nJeg har [gjort|gjorde|gjørt] leksene.|p\nHar du [tatt|tok|tadd] med nøkkelen?|p\nToget hadde [kommet|kom|kommt] da vi var framme.|p\nHan hadde [fått|fikk|fådd] nye sko.|p
Vi burde [ha spurt|hadde spurt] noen om veien.|h\nJeg skulle [ha ringt|hadde ringt] deg i går.|h\nHun kunne [ha vunnet|hadde vunnet] løpet.|h\nDu må [ha glemt|har glemt] nøkkelen hjemme.|h\nDe kan [ha gått|har gått] feil.|h\nHan ville [ha hjulpet|hadde hjulpet] deg hvis du hadde spurt.|h
Politiet fant de [stjålne|stjålet|stjal] syklene.|a\nDen [håndskrevne|håndskrevet|håndskrev] lappen var vanskelig å lese.|a\nDe [frosne|frosset|frøs] bærene ligger i boksen.|a\nDen [brukne|brukket|brakk] armen ble gipset.|a\nDen [forsvunne|forsvunnet|forsvant] katten er funnet.|a\nDe [nyfødte|nyfødt] valpene sover.|a\nDen [knuste|knust] vasen lå på gulvet.|a`);
const PREG = { l: "*ligge – lå – har ligget*: å være på et sted.\n*legge – la – har lagt*: å plassere noe et sted (også seg selv).", s: "*sitte – satt – har sittet*: å være i ro på en stol.\n*sette – satte – har satt*: å plassere noe et sted (også seg selv).", p: "Etter *har* og *hadde* skal verbet stå i **perfektum partisipp**, ikke i preteritum.", h: "Etter *kunne, skulle, ville, burde, må* og *kan* kommer **infinitiv**. Derfor *ha*, ikke *har* eller *hadde*.", a: "Her er partisippet brukt som **adjektiv**. Etter *den* og *de* skal det ha **-e** til slutt." };
ferdighet({
  id: "s8-partisipp", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Har ligget eller har lagt?", ikon: "🛋️", om: "Verbformene som ofte blir blandet.",
  forklar: () => [
    { t: "*Ligge* og *legge* ser like ut, men er to verb. {bla:Ligge} er å *være* et sted. {rod:Legge} er å *plassere* noe.", f: F.tabell([["", "i går", "har …"], ["{bla:ligge}", "lå", "har ligget"], ["{rod:legge}", "la", "har lagt"]]) },
    { t: "*Sitte* og *sette* virker på samme måte. **Triks:** Verbene med **e** (*legge, sette*) trenger et objekt: Du legger *noe*, du setter *noe*.", f: F.tabell([["", "i går", "har …"], ["{bla:sitte}", "satt", "har sittet"], ["{rod:sette}", "satte", "har satt"]]) },
    { t: "Derfor er «jeg har satt her i en time» feil. Hva har du satt? Ingenting. Du har **sittet**.", f: setn(["Jeg har", X("satt", "sittet"), "her i en time."]) },
    { t: "Etter *har* og *hadde* står alltid **partisippet**: *har drukket, har gått*. Aldri preteritum.", f: linjer([["Jeg har", X("drakk", "drukket"), "melka."], ["Hun hadde", X("fikk", "fått"), "brevet."]]) },
    { t: "Etter *kunne, skulle, burde* og *ville* står **infinitiv**: *kunne **ha** gjort*. Du kan også sløyfe *ha*: *kunne gjort*.", f: setn(["Du kunne", X("hadde", "ha"), "sagt det."]) }
  ],
  oppgave(n, r) {
    const x = r.av(PARTI.filter(y => n > 2 || "lsp".includes(y[1]) && (n > 1 || y[1] !== "p"))), hint = { l: "Er noen eller noe på et sted, eller blir noe plassert?", s: "Er noen i ro, eller blir noe plassert?", p: "Hvilken form kommer etter *har*?", h: "Hvilken form kommer etter *kunne, skulle, må*?", a: "Ordet beskriver et substantiv i bestemt form." }[x[1]], los = y => ({ t: PREG[y[1]], f: setn([hel(y[0])], { s: 18 }) });
    if (n >= 3 && r.sjanse(.25)) return flere(r, PARTI.map(y => [y[0], PREG[y[1]]]), "Hvilke setninger er riktige?", "Kjenn etter på hvert verb: Hva heter det etter *har*?");
    if (n === 2 && r.sjanse(.3)) { const s = r.sjanse(.5); return { type: "sorter", sp: "Hvilket verb hører formen til?", kurver: s ? ["å sitte", "å sette"] : ["å ligge", "å legge"], ting: s ? [["har sittet", 0], ["satte i går", 1], ["sitter nå", 0], ["setter nå", 1]] : [["lå i går", 0], ["har ligget", 0], ["la i går", 1], ["har lagt", 1], ["legger nå", 1], ["ligger nå", 0]], hint: "Lag en kort setning med hver form.", losning: PREG[s ? "s" : "l"] }; }
    return { ...fyll1(r, n, x, { hint, rett: "Rett verbfeilen i setningen.", sp: "Velg riktig verbform." }), losning: los(x) };
  }
});

/* ---------- Samsvarsbøyning ----------  adjektiv: felleskjønn | intetkjønn | flertall og bestemt */
const ADJ8 = R(`stor|stort|store\ngul|gult|gule\ngammel|gammelt|gamle\nfin|fint|fine\nny|nytt|nye\ngrønn|grønt|grønne\nhvit|hvitt|hvite\ntung|tungt|tunge\nbillig|billig|billige\nnorsk|norsk|norske\nvakker|vakkert|vakre\nstygg|stygt|stygge\nkostbar|kostbart|kostbare\nrund|rundt|runde`);
const TING8 = R(`bilen|0|en|bil\nhuset|1|et|hus\nkoppene|2|mange|kopper\nbordet|1|et|bord\nskapet|1|et|skap\nlampene|2|mange|lamper\nstolen|0|en|stol\nteltet|1|et|telt\nbåten|0|en|båt\nfatet|1|et|fat\nputene|2|mange|puter\nbilene|2|mange|biler`).map(x => [x[0], +x[1], x[2], x[3]]);
const SAMS = R(`
Kvaliteten på bildene er [god|gode].|Det er *kvaliteten* som er god, ikke bildene.\nFargene på huset er [lyse|lyst].|Det er *fargene* (flertall) som er lyse.\nEn av bilene er [rød|røde].|Det er *én* bil som er rød.\nTaket på bygningene er [flatt|flate].|Det er *taket* (intetkjønn) som er flatt.\nBarna i klassen er [flinke|flink].|Det er *barna* (flertall) som er flinke.\nVinduene i rommet er [åpne|åpent].|Det er *vinduene* (flertall) som er åpne.\nPrisen på billettene er [høy|høye].|Det er *prisen* som er høy.\nSkjørtet med blomstene er [langt|lange].|Det er *skjørtet* (intetkjønn) som er langt.\nLukta av kakene er [søt|søte].|Det er *lukta* som er søt.\nTimene på mandag er [lange|lang].|Det er *timene* (flertall) som er lange.
Er det [noe|noen] melk igjen?|*Melk* kan ikke telles. Da bruker vi *noe*.\nEr det [noen|noe] epler igjen?|*Epler* er flertall. Da bruker vi *noen*.\nVi har ikke [noe|noen] mel hjemme.|*Mel* kan ikke telles. Da bruker vi *noe*.\nHar du [noen|noe] gode bøker?|*Bøker* er flertall. Da bruker vi *noen*.\nJeg har ikke [noen|noe] søsken.|*Søsken* er flertall. Da bruker vi *noen*.\nFikk du [noen|noe] gaver?|*Gaver* er flertall. Da bruker vi *noen*.\nDet er ikke [noe|noen] vann i flaska.|*Vann* kan ikke telles her. Da bruker vi *noe*.
Vi trenger et [annet|annen] rom.|*Rom* er intetkjønn: *et annet*.\nHun kom en [annen|annet] dag.|*Dag* er hankjønn: *en annen*.\nHar du en [annen|annet] farge?|*Farge* er hankjønn: *en annen*.\nDet er et [lite|liten] hus.|*Hus* er intetkjønn: *et lite*.\nDe [små|lite] husene er pene.|I flertall blir *liten* til *små*.\nDen [lille|små] katten sover.|I bestemt entall blir *liten* til *lille*.\nDet var et [vanskelig|vanskeligt] spørsmål.|Adjektiv på *-ig* får ikke *-t* i intetkjønn.\nHun bor i et [norsk|norskt] hus.|*Norsk* får ikke *-t* i intetkjønn.\nDet er et [spennende|spennendet] spill.|Adjektiv på *-e* bøyes ikke.\nBarnet er [trøtt|trøtte].|*Barnet* er entall, så det skal ikke være *-e*.`);
ferdighet({
  id: "s8-samsvar", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Samsvarsbøyning", ikon: "🧲", om: "Adjektivet retter seg etter substantivet.",
  forklar: () => [
    { t: "**Adjektivet retter seg etter substantivet.** *En stor bil, et stort hus, mange store hus.* Det kaller vi samsvarsbøyning.", f: F.tabell([["en / ei", "et", "flertall"], ["en stor bil", "et stor{rod:t} hus", "mange stor{gronn:e} hus"], ["bilen er stor", "huset er stor{rod:t}", "husene er stor{gronn:e}"]]) },
    { t: "Det gjelder også når adjektivet står **etter** verbet: *Huset er stort. Husene er store.* På engelsk skjer ikke dette, så det er lett å glemme.", f: linjer([["Huset er", X("stor", "stort"), "."], ["Husene er", X("stor", "store"), "."]]) },
    { t: "Etter *den, det, de, min, dette* får adjektivet nesten alltid **-e**: *det store huset, min gamle bil*.", f: setn(["det", ["store", "gronn"], "huset,", "den", ["gamle", "gronn"], "bilen"]) },
    { t: "**Unntak:** Adjektiv på *-ig* og mange på *-sk* får **ikke** -t: *et billig hus, et norsk flagg*.", f: linjer([["et", X("billigt", "billig"), "skap"], ["et", X("norskt", "norsk"), "flagg"]]) },
    { t: "**Felle:** Finn det ordet som *egentlig* er subjektet. *Kvaliteten på bildene er **god***. Det er kvaliteten som er god, ikke bildene.", f: setn([["Kvaliteten", "bla", "subjektet"], ["på bildene", "graa"], "er", ["god", "gronn"], "."]) }
  ],
  oppgave(n, r) {
    if (n >= 3 && r.sjanse(.6)) { const x = r.av(SAMS); return r.sjanse(.25) && n > 3 ? flere(r, SAMS, "Hvilke setninger er riktige?", "Finn substantivet som ordet hører til.") : fyll1(r, n, x, { hint: "Hvilket substantiv hører ordet til?", rett: "Rett bøyningsfeilen i setningen." }); }
    const a = r.av(ADJ8), t = r.av(TING8), m = r.hel(0, n < 2 ? 1 : 2), i = m === 2 ? 2 : t[1], sp = m === 0 ? `${stor(t[0])} er ___.` : m === 1 ? `Vi så ${t[2]} ___ ${t[3]}.` : `${t[1] === 0 ? "Den" : t[1] === 1 ? "Det" : "De"} ___ ${t[0]} ble solgt.`;
    const los = { t: m === 2 ? "Etter *den, det* og *de* får adjektivet **-e**." : i === 2 ? `*${stor(t[0])}* er flertall. Da får adjektivet **-e**.` : i === 1 ? `*${stor(t[0])}* er intetkjønn (*et*). ${a[1] === a[0] ? "Men dette adjektivet får ikke *-t*." : "Da får adjektivet **-t**."}` : `*${stor(t[0])}* er hankjønn i entall. Da har adjektivet ingen endelse.`, f: F.tabell([["en", "et", "flertall / bestemt"], a]) };
    if (n >= 4 || n > 1 && r.sjanse(.3)) return { type: "tekst", sp: `Sett inn riktig form av **${a[0]}**.\n*${sp}*`, svar: a[i], haand: false, hint: "Er substantivet *en*, *et* eller flertall?", losning: los };
    const f = ulikt([...a, a[0] + "t", a[0] + "e", a[0].replace(/(.)$/, "$1$1") + "t"], a[i]); return V(`Hvilken form passer? (*${a[0]}*)\n**${sp}**`, a[i], f.slice(0, 3), los, { hint: "Er substantivet *en*, *et* eller flertall?" });
  }
});

/* ---------- Fagartikkel ----------  tittel | innledning | mellomtittel 1 | hoveddel 1 | mellomtittel 2 | hoveddel 2 | avslutning | passer ikke */
const FAGA = R(`
Søvn|Omtrent en tredel av livet går med til søvn. Hva skjer egentlig med oss mens vi sover?|Hva hjernen gjør om natta|Mens vi sover, bearbeider hjernen inntrykk fra dagen. Det hjelper oss å huske det vi har lært.|Hvor mye søvn vi trenger|Ungdom trenger rundt åtte til ti timer søvn i døgnet. Voksne klarer seg gjerne med sju til ni.|Søvn er altså ikke bortkastet tid. Både hukommelse og humør er avhengig av den.|Jeg synes det er digg å sove lenge på lørdager.
Nordlys|Nordlyset har vekket undring i tusenvis av år. Hva er det som lyser på himmelen?|Slik oppstår lyset|Sola sender ut partikler med stor fart. Når de treffer gasser høyt oppe i atmosfæren, begynner gassene å lyse.|Derfor har lyset ulike farger|Fargen avhenger av hvilken gass partiklene treffer, og hvor høyt oppe det skjer. Oksygen gir ofte grønt lys.|Nordlyset er altså et møte mellom partikler fra sola og gasser rundt jorda.|Nordlys er det aller fineste som finnes!
Bier|Uten bier og andre pollinerende insekter ville matbordet sett annerledes ut. Denne artikkelen forklarer hvorfor.|Fra blomst til blomst|Når bier henter nektar, flytter de pollen mellom blomstene. Da kan plantene lage frø og frukt.|Trusler mot biene|Villbier mister steder å bo når blomsterenger forsvinner. Enkelte sprøytemidler kan også skade dem.|Biene gjør altså en jobb som både planter og mennesker har nytte av.|Det er skikkelig teit å være redd for bier.
Svartedauden|I 1349 kom en sykdom til Norge som endret hele samfunnet. Hvordan spredte den seg, og hva ble følgene?|Smitten kommer til landet|Etter det kildene forteller, kom pesten med et skip til Bergen. Derfra spredte den seg til store deler av landet.|Livet etterpå|Mange gårder ble liggende øde. De som overlevde, kunne ofte få bedre jord og lavere leie.|Pesten tok svært mange liv, og det gikk lang tid før folketallet var like høyt igjen.|Det må ha vært helt sykt å leve på den tida.
Plast i havet|Hvert år havner store mengder plast i havet. Hvor kommer den fra, og hva gjør den med livet der?|Hvor plasten kommer fra|Mye av plasten kommer fra land og følger elvene ut i havet. Noe kommer også fra fiske, for eksempel tapte garn.|Hvordan dyra blir rammet|Fugler og fisk kan forveksle plast med mat. Andre dyr setter seg fast i tau og garn.|Plast i havet må altså stoppes både på land og til sjøs.|Folk som kaster søppel, er noen griser.
Vulkaner|En vulkan er en åpning i jordskorpa. Hvorfor får noen steder på jorda utbrudd, mens andre aldri gjør det?|Plater i bevegelse|Jordskorpa er delt i plater som beveger seg sakte. De fleste vulkaner ligger der to plater møtes eller glir fra hverandre.|Når trykket blir for stort|Magma stiger opp gjennom sprekker i jordskorpa. Når trykket blir stort nok, får vulkanen utbrudd.|Vulkaner ligger altså ikke tilfeldig, men stort sett langs plategrensene.|Tenk så kult det hadde vært å se en vulkan på ordentlig!
Samiske språk|I Norge snakkes det flere samiske språk. De har en lang historie, men er likevel truet. Hvordan har det blitt slik?|Flere språk, ikke ett|Nordsamisk har flest brukere. Lulesamisk og sørsamisk har langt færre.|Da språket ble presset bort|I over hundre år ble samiske barn presset til å bruke norsk på skolen. Derfor sluttet mange familier å bruke språket sitt.|I dag kan barn lære samisk på skolen, og det blir stadig laget nye samiske ord.|Jeg har alltid hatt lyst til å lære et nytt språk.
Sjokolade|Sjokolade lages av frøene til kakaotreet. Veien fra frukt til ferdig plate er lang. Hva skjer underveis?|Fra frukt til bønne|Kakaofruktene høstes for hånd. Bønnene må gjære og tørke før de blir sendt til fabrikken.|Arbeidet på fabrikken|Bønnene blir ristet og malt. Til mørk sjokolade blandes massen med sukker og ofte mer kakaosmør.|Bak en vanlig plate sjokolade ligger det altså mange ukers arbeid.|Mørk sjokolade er forresten det verste jeg vet.`);
const FAGSP = R(`
Hvalen er et pattedyr.|0|Setningen er nøytral og kan sjekkes.\nHvaler er så utrolig søte!|1|Den forteller hva skribenten føler.\nUndersøkelser tyder på at ungdom sover mindre enn før.|0|*Undersøkelser tyder på* viser hvor kunnskapen kommer fra.\nAlle vet jo at ungdom er trøtte.|1|*Alle vet jo* er ikke en kilde.\nFotosyntese er prosessen der planter lager sukker ved hjelp av lys.|0|Den forklarer et fagbegrep nøyaktig.\nPlanter lager liksom mat av lys, ganske sykt.|1|*liksom* og *ganske sykt* er muntlig språk.\nBefolkningen økte kraftig på 1800-tallet.|0|Setningen er nøytral og kan sjekkes.\nFolk fikk en haug med unger på 1800-tallet.|1|*en haug med unger* er muntlig språk.\nStatuen er omtrent fire meter høy.|0|Den gir en nøyaktig opplysning.\nStatuen er kjempesvær, liksom.|1|*kjempesvær* er upresist, og *liksom* er muntlig.\nDet er flere årsaker til at isbreene minker.|0|Den er saklig og leder til en forklaring.\nDet er helt krise at isbreene smelter.|1|*helt krise* viser følelser i stedet for fakta.\nForskere er uenige om hva som var viktigst.|0|Den gjør rede for flere syn.\nDe som mener noe annet, tar feil, ferdig snakka.|1|Den avviser andre uten å begrunne.`).map(x => [x[0], +x[1], x[2]]);
const visFag = a => bokser([[`Innledning`, a[1], "bla"], [a[2], a[3], "gronn"], [a[4], a[5], "gronn"], ["Avslutning", a[6], "oransje"]]);
ferdighet({
  id: "s8-fagartikkel", fag: "skriving", trinn: 8, kap: "Tekst", navn: "Fagartikkelen", ikon: "📰", om: "Problemstilling, mellomtitler og saklig språk.",
  forklar: () => [
    { t: "En **fagartikkel** forklarer et emne for leseren. Den svarer på et spørsmål, og alt som står der, skal kunne sjekkes.", f: bokser([["Emne", "Nordlys", "graa"], ["Spørsmål", "Hva er det som lyser på himmelen?", "bla"]]) },
    { t: "{bla:Innledningen} vekker interesse og sier hva artikkelen handler om, gjerne med en **problemstilling** (spørsmålet du skal svare på).", f: bokser([["Innledning", FAGA[1][1], "bla"]]) },
    { t: "{gronn:Hoveddelen} deles i avsnitt, og **mellomtitler** viser vei. Hver del svarer på én bit av spørsmålet.", f: visFag(FAGA[1]) },
    { t: "{oransje:Avslutningen} samler trådene og svarer kort på spørsmålet. Ikke kom med helt nye opplysninger her.", f: bokser([["Avslutning", FAGA[1][6], "oransje"]]) },
    { t: "**Språket** er nøytralt og presist. Bruk fagord og forklar dem. Vanlig feil: å skrive *jeg synes* og *kjempekult*.", f: linjer([[X("Nordlys er kjempefint!", "Nordlys oppstår når partikler fra sola treffer atmosfæren.")]]) }
  ],
  oppgave(n, r) {
    const a = r.av(FAGA), t = r.tall(), D = ["Innledning", "Hoveddel", "Avslutning"], los = { t: `Slik er artikkelen om ${liten(a[0])} bygd opp:`, f: visFag(a) };
    if (t < .25) return klass(r, n, FAGSP, ["Passer i en fagartikkel", "Passer ikke"], { sp: x => `Passer setningen i en fagartikkel?\n*${x}*`, finn: k => k ? "Hvilken setning passer **ikke** i en fagartikkel?" : "Hvilken setning passer i en fagartikkel?", hint: "Er setningen nøytral, presis og mulig å sjekke?" });
    if (n <= 2 && t < .65) { const k = r.hel(0, 2), i = [1, r.av([3, 5]), 6][k]; return V(`Hvilken del av en fagartikkel er dette hentet fra?\n*${a[i]}*`, D[k], ulikt(D, D[k]), los, { valg: D, hint: "Åpner det emnet, forklarer det noe, eller samler det trådene?" }); }
    if (t < .55) { const i = r.av([2, 4]), b = r.trekk(FAGA.filter(x => x !== a), 1)[0]; return V(`Hvilken **mellomtittel** passer til avsnittet?\n*${a[i + 1]}*`, a[i], [a[6 - i], b[2], b[4]], los, { hint: "Hva handler hele avsnittet om?" }); }
    if (t < .78) { const b = [a[1], a[3], a[5]], i = r.hel(1, 3); b.splice(i, 0, a[7]); return { type: "merk", sp: `Hvilken setning passer **ikke** i fagartikkelen om ${liten(a[0])}?`, biter: b, svar: [i], hint: "Se etter følelser, muntlig språk eller personlige meninger.", losning: `**${a[7]}** er personlig eller muntlig. En fagartikkel skal være nøytral og kunne sjekkes.` }; }
    if (n >= 3 && t < .9) return { type: "rekke", sp: `Sett delene i riktig rekkefølge i artikkelen om ${liten(a[0])}.`, svar: [a[1], `**${a[2]}**\n${a[3]}`, a[6]], hint: "Hva åpner emnet, og hva samler trådene?", losning: los };
    const b = r.trekk(FAGA.filter(x => x !== a), 2); return V(`Hvilken **innledning** passer til en fagartikkel om ${liten(a[0])}?`, a[1], [a[6], a[7], b[0][1]].slice(0, n < 3 ? 2 : 3), los, { hint: "Innledningen åpner emnet og sier hva teksten skal svare på." });
  }
});

/* ---------- Novelle ---------- */
const NSTART = R(`
Jeg løp så fort jeg kunne, og bak meg smalt døra igjen.|0|Vi er midt i en jakt, uten noen forklaring.\nHan hadde allerede ett bein over gjerdet da lyset ble tent.|0|Noe er i gang, og vi vet ikke hvorfor.\nNøkkelen passet ikke. Hun prøvde igjen, og denne gangen knakk den.|0|Vi kastes rett inn i problemet.\nBrevet brant sakte i peisen mens hun så på klokka for tredje gang.|0|Noe er alt i gang, og vi vil vite hva som sto i brevet.\nBilen lå på taket da Idris åpnet øynene.|0|Ulykken har alt skjedd. Vi er midt i det.
Bygda lå innerst i fjorden, og om vinteren nådde sola aldri ned til husene.|1|Vi får se stedet før noe skjer.\nDet var høst, og lukta av vått løv hang over byen.|1|Starten maler årstid og stemning.\nStua var lav og mørk, med en klokke som tikket altfor høyt.|1|Rommet blir skildret med syn og lyd.\nKaia lå tom, og måkene satt på rekke uten en lyd.|1|Vi får se og høre stedet.\nBlokka hadde tolv etasjer og like mange lukter i trappa.|1|Stedet blir beskrevet før handlingen begynner.
– Du lovet at du aldri skulle si det til noen.|2|Noen snakker før vi vet hvem det er.\n– Er det noen der? ropte hun inn i mørket.|2|Teksten åpner med det en person sier.\n– Vi har ikke mye tid, sa bestemor og låste døra.|2|Teksten åpner med det en person sier.\n– Hvorfor står navnet mitt her?|2|Et spørsmål fra en person drar oss inn.\n– Ikke se deg tilbake, hvisket broren min.|2|Teksten åpner med det en person sier.`).map(x => [x[0], +x[1], x[2]]);
const NTREKK = R(`Novella er kort og kan leses på én gang.|0|Det er et vanlig kjennetegn på novella.\nDen har få personer.|0|Ofte møter vi bare én eller to som vi blir ordentlig kjent med.\nHandlingen strekker seg over kort tid.|0|Ofte handler novella om en dag, en kveld eller noen minutter.\nDen har ofte et vendepunkt.|0|Noe skjer som gjør at hovedpersonen ser ting på en ny måte.\nSlutten er ofte åpen.|0|Leseren må tenke ut resten selv.\nDen handler ofte om én hendelse eller konflikt.|0|Novella er for kort til mange sidehistorier.
Den må ha minst ti kapitler.|1|Kapitler er vanlige i romaner. Novella er kort.\nDen begynner alltid med «Det var en gang».|1|Slik begynner eventyr.\nDen må bygge på noe som har skjedd på ordentlig.|1|Novella er skjønnlitteratur og kan være oppdiktet.\nDen må slutte lykkelig.|1|Slutten er ofte åpen eller trist.\nDen skal ha kildeliste.|1|Det trenger du i en fagartikkel.\nAlle personene må beskrives nøye fra hodet til tærne.|1|I novella er det nok med noen få, gode detaljer.`).map(x => [x[0], +x[1], x[2]]);
const VIS8 = R(`
Moren var bekymret.|Klokka ble ett. Hun sto fortsatt ved vinduet med telefonen i hånda.\nHan var sjalu.|Han lo med de andre, men fulgte hele tida med på hvem hun så på.\nHan var ny i klassen.|Han ble stående i døra og lette etter en stol som ikke tilhørte noen.\nHun var stolt av datteren.|Hun brettet ut avisa så bildet av jenta lå øverst på bordet.\nDe var uvenner.|De tok hver sin side av gata, selv om det regnet mest på den ene.\nDe var forelsket.|De gikk den lange veien hjem, og ingen av dem nevnte snarveien.\nDe var utslitte.|De spiste pizzaen på gulvet mellom flytteeskene, uten et ord og med skoene på.\nHun hadde dårlig samvittighet.|Hun kjøpte en ny vase, helt lik den som var borte, og satte den stille på plass.\nHan var fattig.|Han telte myntene to ganger og la eplet tilbake.\nHun savnet bestefaren.|Hun dekket på til fire før hun kom på det og satte én tallerken inn igjen.\nHan var nervøs.|Han tørket hendene på buksa for tredje gang.\nHun var lettet.|Først da døra gikk igjen, slapp hun pusten ut.`);
const SCENE = R(`Hun la fra seg gaffelen. – Jeg flytter, sa hun.|0|Vi er til stede og hører henne si det.\nDe neste ukene kranglet de ofte.|1|Flere uker er samlet i én setning.\nVinden rev i jakka hans. Han tok ett skritt til mot kanten.|0|Vi følger hvert skritt.\nSommeren gikk, og han fikk seg jobb.|1|Mange måneder går på én linje.\n– Sitter det noen her? Hun pekte på den tomme stolen.|0|Vi hører replikken og ser bevegelsen.\nHun vokste opp hos en tante i Harstad.|1|En hel barndom er samlet i én setning.\nHan snudde konvolutten. Ingen avsender. Fingrene hans skalv.|0|Vi ser det han ser, sekund for sekund.\nI mange år snakket de ikke sammen.|1|Mange år går på én linje.\nLyset sluknet. Et sted i mørket begynte noen å le.|0|Vi er der når det skjer.\nHan prøvde alt mulig, men ingenting hjalp.|1|Alt han gjorde, blir oppsummert.`).map(x => [x[0], +x[1], x[2]]);
ferdighet({
  id: "s8-novelle", fag: "skriving", trinn: 8, kap: "Tekst", navn: "Novellestart og scene", ikon: "🎬", om: "Fang leseren fra første linje.",
  forklar: () => [
    { t: "En **novelle** er en kort fortelling med få personer og *én* viktig hendelse. Den tar ofte for seg noen timer, ikke et helt liv.", f: bokser([["Kort tid", "en kveld, noen minutter", "bla"], ["Få personer", "én eller to", "gronn"], ["Vendepunkt", "noe blir annerledes", "rod"], ["Ofte åpen slutt", "leseren tenker videre", "lilla"]]) },
    { t: "**Tre gode starter:** rett inn i handlingen (*in medias res*), en skildring av stedet eller en replikk.", f: bokser([["Rett inn", NSTART[0][0], "rod"], ["Skildring", NSTART[6][0], "bla"], ["Replikk", NSTART[10][0], "gronn"]]) },
    { t: "En **scene** er et øyeblikk vi er *til stede* i. Et **referat** hopper raskt over lang tid. Bruk scene på det viktige og referat på resten.", f: linjer([[["Hun la fra seg gaffelen. – Jeg flytter.", "rod", "scene"]], [["De neste ukene kranglet de ofte.", "graa", "referat"]]], { p: 1 }) },
    { t: "**Vis, ikke fortell.** Ikke skriv hva personen føler. La oss se det i det hun *gjør*.", f: linjer([[X(VIS8[0][0], VIS8[0][1])]]) },
    { t: "**Vanlig feil:** å forklare alt i starten: navn, alder, søsken og øyenfarge. Stol på leseren. Litt mystikk er bra.", f: setn([X("Jeg heter Leo, er 14 år og har brunt hår.", "Leo låste døra. Så låste han den en gang til.")]) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (n <= 2 && t < .35) return klass(r, 1, NTREKK, ["Stemmer", "Stemmer ikke"], { sp: x => `Stemmer dette om novella som sjanger?\n*${x}*`, hint: "Tenk på hva som skiller en novelle fra en roman og et eventyr." });
    if (t < .5) return klass(r, n, NSTART, ["Rett inn i handlingen", "Skildring av sted", "Replikk"], { sp: x => `Hva slags novellestart er dette?\n*${x}*`, finn: k => `Hvilken start ${["går **rett inn i handlingen**", "**skildrer et sted**", "åpner med en **replikk**"][k]}?`, sort: "Hva slags start er det?", hint: "Snakker noen, skjer det noe, eller får vi se et sted?" });
    if (t < .72) return klass(r, n, SCENE, ["Scene", "Referat"], { sp: x => `Er dette scene eller referat?\n*${x}*`, finn: k => `Hvilket utdrag er **${k ? "referat" : "en scene"}**?`, hint: "Er vi til stede i øyeblikket, eller blir lang tid oppsummert?" });
    const x = r.av(VIS8), kj = y => /^(Moren|Hun)/.test(y[0]) ? 1 : /^Han/.test(y[0]) ? 2 : 3, f = r.trekk(VIS8.filter(y => y !== x && kj(y) === kj(x)), 2); return r.sjanse(.5) ? V(`Hvilken linje **viser** det samme?\n*${x[0]}*`, x[1], f.map(y => y[1]), `**${x[1]}** Ingen sier rett ut hva personen føler eller er, men vi skjønner det.`, { hint: "Hva ville en som er slik, ha gjort?" }) : V(`Hva viser denne linja oss?\n*${x[1]}*`, x[0], f.map(y => y[0]), "Forfatteren viser det gjennom det personen *gjør*, og lar oss trekke slutningen selv.", { hint: "Hvorfor gjør personen dette?" });
  }
});

/* ---------- Nynorsk 3 ----------  sterke verb: infinitiv | presens | preteritum | perfektum | bokmål */
const NST = R(`
skrive|skriv|skreiv|skrive|skrev\nlese|les|las|lese|leste\ndrikke|drikk|drakk|drukke|drakk\nfinne|finn|fann|funne|fant\nsyngje|syng|song|sunge|sang\nsove|søv|sov|sove|sov\nspringe|spring|sprang|sprunge|sprang\nbite|bit|beit|bite|bet\ngripe|grip|greip|gripe|grep\nstele|stel|stal|stole|stjal\nsitje|sit|sat|sete|satt\nliggje|ligg|låg|lege|lå\nete|et|åt|ete|spiste\nflyge|flyg|flaug|floge|fløy\nkome|kjem|kom|kome|kom\nhalde|held|heldt|halde|holdt`);
// adjektiv: bokmål | hankjønn og hunkjønn | intetkjønn | flertall
const NADJ = R(`høy|høg|høgt|høge\nhvit|kvit|kvitt|kvite\nrød|raud|raudt|raude\nmyk|mjuk|mjukt|mjuke\nbred|brei|breitt|breie\nlav|låg|lågt|låge\nsen|sein|seint|seine\nfarlig|farleg|farleg|farlege\nrolig|roleg|roleg|rolege\nvanskelig|vanskeleg|vanskeleg|vanskelege\ngammel|gammal/gamal|gammalt/gamalt|gamle\nensom|einsam|einsamt|einsame\nhel|heil|heilt|heile\ngrønn|grøn|grønt|grøne`);
const ENDE = R(`
Dei [kasta|kastet|kaster] ballen i går.|Svake verb som *kaste* får **-a** i preteritum på nynorsk, aldri *-et*.\nVi har [snakka|snakket|snakkar] om det før.|*har snakka*: **-a** i perfektum, aldri *-et*.\nHo [henta|hentet|henter] boka på biblioteket i går.|*henta* er preteritum på nynorsk. *-et* er bokmål.\nHan [kastar|kaster|kastet] stein i vatnet no.|A-verb får **-ar** i presens.\nEg [ventar|venter|ventet] på bussen no.|A-verb får **-ar** i presens.\nEg [les|leser|lesar] ei bok kvar veke.|*lese* er sterkt og har **ingen endelse** i presens.\nHo [skriv|skriver|skrivar] eit brev no.|*skrive* er sterkt og har **ingen endelse** i presens.\nDei [kjem|kommer|komar] i morgon.|*kome* er sterkt: *kjem*.
Alle [gutane|guttene|gutene] er her.|Hankjønn: **-ane** i bestemt flertall.\nAlle [jentene|jentane|jentena] er her.|Hunkjønn: **-ene** i bestemt flertall.\nAlle [husa|husene|husane] er kvite.|Intetkjønn: **-a** i bestemt flertall.\nVi såg mange [bilar|biler|bila] på vegen.|Hankjønn: **-ar** i ubestemt flertall.\nDet er mange [båtar|båter|båta] på fjorden.|Hankjønn: **-ar** i ubestemt flertall.\nDei gamle [bileta|biletene|biletane] heng på veggen.|Intetkjønn: **-a** i bestemt flertall.\nEg har ein [raud|rød|raudt] sykkel.|*raud* er nynorsk, og *sykkel* er hankjønn.\nDet er eit [høgt|høyt|høg] fjell.|*høg* er nynorsk, og intetkjønn får *-t*.\nDet var ein [farleg|farlig|farlege] tur.|Bokmål *-lig* blir **-leg** på nynorsk.\nSnøen er [kvit|hvit|kvitt].|Bokmål *hv-* blir **kv-** på nynorsk.
\nHo er [eldre|eldare|eldere] enn meg.|*gammal – eldre – eldst*.\nHuset er [finare|finere|finar] enn før.|Komparativ får **-are** på nynorsk, ikke *-ere*.\nDette er den [finaste|fineste|finast] dagen i år.|Superlativ får **-ast(e)** på nynorsk, ikke *-est(e)*.\nKven er [raskast|raskest|raskere] i klassen?|Superlativ får **-ast** på nynorsk, ikke *-est*.\nVegen er [breiare|breiere|bredere] her.|Komparativ får **-are** på nynorsk, ikke *-ere*.`);
const nstTab = v => F.tabell([["infinitiv", "å " + v[0]], ["presens", `eg {rod:${v[1]}}`], ["preteritum", `eg ${v[2]}`], ["perfektum", `eg har ${v[3]}`]], { topp: false });
ferdighet({
  id: "s8-nynorsk-3", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Nynorsk 3: sterke verb og adjektiv", ikon: "skreiv", om: "Skriv, skreiv, har skrive.",
  forklar: () => [
    { t: "**Sterke verb** har ingen endelse i presens på nynorsk. I perfektum slutter de på **-e**, ikke *-et*: *har skrive, har drukke*.", f: nstTab(NST[0]) },
    { t: "Mange har egne vokaler i preteritum. Se etter **ei** der bokmål kan ha *e*: *skreiv, greip, beit*.", f: F.tabell([["Bokmål", "Nynorsk"], ["skrev", "skr{rod:ei}v"], ["grep", "gr{rod:ei}p"], ["fant", "fa{rod:nn}"], ["spiste", "åt"], ["leste", "las"]]) },
    { t: "**Svake verb** som *kaste* får **-a** i fortid: *kasta, har kasta*. Endelsen *-et* finnes ikke i nynorske verb.", f: setn(["Dei", X("kastet", "kasta"), "ballen."]) },
    { t: "**Adjektiv:** *-lig* blir **-leg**, og de får ikke *-t* i intetkjønn. Gradbøyning går på **-are, -ast**: *finare, finast*.", f: F.tabell([["Bokmål", "Nynorsk"], ["farlig", "far{gronn:leg}"], ["finere", "fin{gronn:are}"], ["finest", "fin{gronn:ast}"], ["hvit", "{gronn:kv}it"]]) },
    { t: "**Substantivene i flertall:** husk *-ar/-ane* i hankjønn, *-er/-ene* i hunkjønn og *-a* i bestemt flertall av intetkjønn.", f: F.tabell([["hankjønn", "hunkjønn", "intetkjønn"], ["alle gut{bla:ane}", "alle jent{rod:ene}", "alle hus{gronn:a}"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), v = r.av(NST);
    if (t < .38) { const i = r.hel(n === 1 ? 1 : 2, 3), q = [, "Eg ___ no. (presens)", "I går ___ eg. (preteritum)", "Eg har ___. (perfektum)"][i], los = { t: `*Å ${v[0]}* er et sterkt verb på nynorsk.`, f: nstTab(v) }, s = v[0].replace(/e$/, ""), f = ulikt([i === 3 ? s + "et" : i === 1 ? s + "er" : s + "te", s + "a", v[i === 2 ? 1 : 2], v[4]], ...(i === 2 ? [v[2]] : [v[i]])); return n < 4 && r.sjanse(.7) ? V(`Å **${v[0]}** på nynorsk:\n*${q}*`, v[i], f.slice(0, 3), los, { hint: "Sterke verb: ingen endelse i presens og preteritum, *-e* i perfektum." }) : { type: "tekst", sp: `Skriv riktig form av **å ${v[0]}** på nynorsk.\n*${q}*`, svar: v[i], haand: false, hint: "Sterke verb: ingen endelse i presens og preteritum, *-e* i perfektum.", losning: los }; }
    if (t < .6) { const g = r.av(NADJ).map(y => y.split("/")), a = g.map(y => y[0]), i = r.hel(1, 3), q = [, "hankjønn", "intetkjønn", "flertall"][i], los = { t: `**${stor(a[0])}** heter **${a[1]}** på nynorsk.${/leg$/.test(a[1]) ? " Adjektiv på *-leg* får ikke *-t* i intetkjønn." : ""}`, f: F.tabell([["ein / ei", "eit", "fleire"], a.slice(1)]) }; return n < 4 ? V(`Hva er **${a[0]}** på nynorsk i **${q}**?`, a[i], ulikt([...a.slice(1), a[0], a[0] + "e", a[1] + "t"], a[i]).slice(0, 3), los, { hint: "Finn først det nynorske ordet, og så endelsen." }) : { type: "tekst", sp: `Skriv **${a[0]}** på nynorsk i **${q}**.`, svar: g[i], haand: false, hint: `Grunnformen begynner på *${a[1].slice(0, 2)}*.`, losning: los }; }
    return fyll1(r, n, r.av(ENDE), { sp: "Velg riktig nynorsk form.", rett: "Ett ord er ikke riktig nynorsk. Rett setningen.", hint: "Tenk på kjønn, endelse og om verbet er sterkt eller svakt." });
  },
  rask: r => { const v = r.av(NST), i = r.hel(1, 3), s = v[0].replace(/e$/, ""); return { q: `å ${v[0]}: ${["", "eg … no", "i går … eg", "eg har …"][i]}`, svar: v[i], feil: ulikt([s + (i === 3 ? "et" : i === 1 ? "er" : "te"), s + "a", v[i === 2 ? 1 : 2], s + "ar"], v[i]).slice(0, 3) }; }
});

/* ---------- Bokmål til nynorsk ----------  bokmål | nynorsk, alle godtatte former med / | feil som ligner */
const OV = R(`
kjærlighet|kjærleik|kjærligheit\nen mulighet|ei moglegheit/ei mogelegheit/eit høve|ei muligheit\nvirkelighet|røyndom/verkelegheit|virkeligheit\nen begynnelse|ei byrjing|ein byrjelse\nen hendelse|ei hending|ein hendelse\nen forfatter|ein forfattar|ein forfattare\nensom|einsam|einsom\nhverdag|kvardag|kverdag\nen drøm|ein draum|ein draumme\nmelk|mjølk|mælk\nhverandre|kvarandre/einannan|kverandre\ntidligere|tidlegare|tidligare\nå sammenligne|å samanlikne/å samanlikna|å sammenlikne\nen mening|ei meining|ei mening
et sted|ein stad|eit sted\net øyeblikk|ein augeblink/ein augneblink/eit augeblikk|eit øyeblink\nutdannelse|utdanning|utdanningse\nfremtid|framtid|fremmtid\net hode|eit hovud|eit hode\nen egenskap|ein eigenskap|ein eigenskab\nen beslutning|ei avgjerd/ei avgjersle/eit vedtak|ei beslutting\nsyk|sjuk|sykj\ndyp|djup|dyb\nå spørre|å spørje/å spørja|å spørre\nen opplevelse|ei oppleving|ein opplevelse\nen hval|ein kval|ein kvål\nå hvile|å kvile/å kvila|å kvilje\nen leilighet|ei leilegheit|ei leiligheit
en følelse|ei kjensle/ein følelse|ei følelsing\nsommer|sommar/sumar|sommår\nfortsatt|framleis/enno|framdeles\nen leder|ein leiar|ein ledare`).map(x => ({ b: x[0], n: x[1].split("/"), f: x[2] }));
const OVS = R(`
Eg fekk [ein|en|eit] e-post frå skulen.|*E-post* er hankjønn: *ein*.\nKva [heiter|heter|heitar] boka?|*å heite* har presens *heiter*.\nEg veit ikkje kva eg skal [gjere|gjøre|gjer].|Etter *skal* kommer infinitiv: *gjere* (eller *gjera*).\nHo [spurde|spurte|spørde] om vegen.|*spørje – spør – spurde*.\nVi har [vore|vært|var] her før.|*vere – er – var – har vore*.\nDei [sa|sier|seiet] at dei skulle kome.|*seie – seier – sa*.\nHan [seier|sier|seiar] alltid det same.|*seie* har presens *seier*.\nHo [gjer|gjør|gjerer] leksene sine kvar dag.|*gjere* har presens *gjer*.\nEg har [gjort|gjorde|gjørt] ferdig alt.|*gjere – gjer – gjorde – har gjort*.
Vi [såg|så|sett] ein elg i går.|*sjå – ser – såg – har sett*.\nEg [fekk|fikk|fått] ei gåve i går.|*få – får – fekk – har fått*.\nDei [gjekk|gikk|gått] heim tidleg.|*gå – går – gjekk – har gått*.\nDette er mor [hennar|hennes|henne].|*hennes* er *hennar* på nynorsk.\nNaboane har pussa opp. Dette er huset [deira|deres|dem].|*huset deres* (de andres) heter *huset deira* på nynorsk.\nAnna og Ali, er dette bilen [dykkar|deres|dere]?|Når vi snakker *til* flere, heter det *dykkar*.\nHøyr her, Anna og Ali: Kjem [de|dere|dei] på festen?|*dere* er *de* (eller *dokker*) på nynorsk når det er subjekt.
[Dei|De|Dem] var trøytte etter turen sin.|*de* om andre er *dei* på nynorsk.\nEg har ikkje sett [dei|dem] i dag.|*dem* finnes ikke på nynorsk. Det heter *dei*.\nEg møtte [henne|hun|hennar] på butikken.|*henne* er objektsform på nynorsk også.\nKor [mykje|mye|mange] kostar det?|*hvor mye* er *kor mykje* på nynorsk.\nKor [gammal|gammel|gammalt] er du?|*gammel* er *gammal* (eller *gamal*) på nynorsk.\nDet er mange [moglegheiter|muligheter|moglegheiten] her.|*-het* blir **-heit** på nynorsk.`);
ferdighet({
  id: "s8-oversette", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Fra bokmål til nynorsk", ikon: "🔁", om: "Ordene det er lett å gå i fella med.",
  forklar: () => [
    { t: "Mye av nynorsken følger **mønstre**. Kan du mønstrene, kan du oversette hundrevis av ord.", f: F.tabell([["Bokmål", "Nynorsk", "Eksempel"], ["hv-", "kv-", "hval – kval"], ["e / ø", "ei / au", "en drøm – ein draum"], ["-lig", "-leg", "tidligere – tidlegare"], ["-er (yrke)", "-ar", "forfatter – forfattar"]]) },
    { t: "Ord på **-else** og mange på **-het** har egne nynorske former: *hendelse – hending, opplevelse – oppleving, kjærlighet – kjærleik*.", f: linjer([[["en hendelse", "bla"], "→", ["ei hending", "gronn"]], [["kjærlighet", "bla"], "→", ["kjærleik", "gronn"]]]) },
    { t: "**Pronomen:** *dem* finnes ikke. Både *de* og *dem* blir **dei**. *Dere* blir **de** (subjekt) eller **dykk** (objekt), og *deres* blir **dykkar** eller **deira**.", f: F.tabell([["Bokmål", "Nynorsk"], ["de, dem", "dei"], ["dere", "de / dykk"], ["deres (til dere)", "dykkar"], ["deres (til de andre)", "deira"]]) },
    { t: "**Vanlige verb** må du bare lære: *er – var – har vore, seier – sa – har sagt, gjer – gjorde – har gjort*.", f: F.tabell([["Bokmål", "Nynorsk"], ["har vært", "har {rod:vore}"], ["sier", "{rod:seier}"], ["gjør", "{rod:gjer}"], ["fikk", "{rod:fekk}"], ["gikk", "{rod:gjekk}"]]) },
    { t: "**Er du usikker?** Slå opp i Nynorskordboka på nett. Der ser du kjønn og alle bøyningene.", f: boble("📖", "Ein stad, staden, stader, stadene") }
  ],
  oppgave(n, r) {
    const x = r.av(OV), los = { t: `**${stor(x.b)}** er **${x.n.join("** eller **")}** på nynorsk.`, f: pilord(x.b, `{gronn:${x.n[0]}}`) }, t = r.tall();
    if (n <= 2 && t < .3) { const l = r.trekk(OV, 4); return { type: "par", sp: "Finn parene: bokmål og nynorsk.", par: l.map(y => [y.b, y.n[0]]), hint: "Begynn med dem som ligner mest.", losning: { t: "Slik hører de sammen:", f: F.tabell([["Bokmål", "Nynorsk"], ...l.map(y => [y.b, y.n[0]])]) } }; }
    if (t < .55) return fyll1(r, n, r.av(OVS), { sp: "Velg det nynorske ordet.", rett: "Ett ord er ikke nynorsk. Rett setningen.", hint: "Finn ordet som ligner mest på bokmål." });
    if (n < 4) return V(`Hva er **${x.b}** på nynorsk?`, x.n[0], [...ulikt([x.f, x.b]), ...andre(r, OV.filter(y => /^(en|et) /.test(y.b) === /^(en|et) /.test(x.b) && /^å/.test(y.b) === /^å/.test(x.b)).map(y => y.n[0]), x.n[0], 1)], los, { hint: "Kjenner du et mønster: *kv-, ei, au, -leg, -ing*?" });
    return { type: "tekst", sp: `Oversett til nynorsk: **${x.b}**`, svar: [...x.n, ...x.n.map(y => y.replace(/^(ein|ei|eit|å) /, ""))], haand: false, hint: `Det nynorske ordet begynner på **${x.n[0].replace(/^(ein|ei|eit|å) /, "")[0]}**.`, losning: los };
  },
  rask: r => { const x = r.av(OV.filter(y => y.n[0].length <= 14)); return { q: x.b, svar: x.n[0], feil: ulikt([x.f, x.b, ...andre(r, OV.map(y => y.n[0]).filter(y => y.length <= 14), x.n[0], 1)], ...x.n).slice(0, 3) }; }
});

const SJ8 = ["Starten drar leseren rett inn", "Jeg har minst én scene med replikker", "Jeg viser følelser gjennom handling", "Fortellingen handler om én viktig hendelse", "Slutten gir leseren noe å tenke på"];
const FRI8 = R(`
Skriv starten på en novelle som begynner med linja: *Nøkkelen passet ikke.*|Nøkkelen passet ikke.\\n\\nAmir så på den, så på døra, så på den igjen. Det var riktig etasje. Riktig dørskilt. Riktig ripe i malingen, den han selv hadde laget med sykkelen da han var ni.\\n\\n– Mamma? ropte han gjennom brevsprekken.\\n\\nDet luktet fremmed der inne. Kaffe og hund. De hadde aldri hatt hund.\\n\\nSå hørte han skritt. Langsomme, slepende skritt som ikke var hennes. Amir tok et steg bakover, helt til ryggen traff rekkverket. Låsen klikket.
Skriv en scene der to personer er **uvenner**, men ingen av dem sier det rett ut.|– Er det mer ris? spurte Ella.\\n\\n– Den står rett foran deg.\\n\\nElla strakte seg etter bollen, helt over bordet, enda Noor satt nærmest. Klokka på veggen tikket.\\n\\n– Du kunne spurt, sa Noor.\\n\\n– Jeg spurte jo.\\n\\nMor så fra den ene til den andre. – Så hyggelig at alle er hjemme, sa hun til saltbøssa.\\n\\nNoor brettet servietten i to. Så i fire. Så i åtte, til den ikke gikk an å brette mer.
Skriv en novelle om en som **finner noe som ikke er hans eller hennes**.|Konvolutten lå mellom setene på bussen. Tykk. Uten navn.\\n\\nJonas la hånda over den og så ut av vinduet. Ute regnet det på nymalte hus. Han tenkte på skoene i butikken, og på mor som regnet på baksiden av reklamen.\\n\\nVed neste stopp kom en gammel mann om bord igjen. Han var våt og lette under hvert sete med skjelvende hender.\\n\\nJonas trykket konvolutten hardere ned. Så reiste han seg.\\n\\n– Er det denne du ser etter?
Skriv om et **vendepunkt**: et øyeblikk da noe blir annerledes for hovedpersonen.|Hele skolen lo da musikken stoppet midt i dansen. Lea sto igjen alene på scenen med armene i været.\\n\\nHun kunne ha løpt. Døra var bare fem skritt unna.\\n\\nI stedet begynte hun å telle, lavt, slik læreren hadde lært dem. Én, to, tre. Foten traff gulvet. Fire, fem.\\n\\nPå tredje rad begynte noen å klappe takten. Så én til. Lea lukket øynene et øyeblikk. Da hun åpnet dem igjen, var det ikke lenger latter hun hørte.
Skriv en novelle der **stedet** er viktig: et fyrtårn, en fjellhytte, en nattbuss eller et tomt kjøpesenter.|Nattbussen hadde ett lys som blinket og én passasjer for mye.\\n\\nSander hadde telt dem da de gikk på: fire. Nå satt det fem i speilet. Den femte satt helt bakerst, med hetta trukket ned.\\n\\n– Neste stopp, sa stemmen i høyttaleren, men navnet på stoppet kom aldri.\\n\\nSjåføren så rett fram. Sander så i speilet igjen. Fire. Setet helt bakerst var tomt, men det dryppet fortsatt vann fra stoffet, som om noen nettopp hadde reist seg.
Skriv en novelle som bare varer i **ti minutter** av hovedpersonens liv.|Klokka på gangen viste 11.48. Klokka tolv ville døra åpne seg, og noen ville si et navn.\\n\\nHun hadde på seg den blå genseren. Den klødde.\\n\\n11.51. En mann hostet. 11.53. Hun leste plakaten om håndvask for sjette gang.\\n\\nKlokka 11.56 tok bestemor hånda hennes. Den var varm og tørr og sa mer enn alle plakatene til sammen.\\n\\n11.58. Døra gikk opp. En dame i hvitt så ned på lista si og så opp igjen. Hun smilte ikke, men hun så snill ut.
Skriv en novelle med **åpen slutt**. Slutt før leseren får vite hvordan det gikk.|Brevet hadde ligget på bordet i to dager. Alle i huset visste det, og ingen sa noe.\\n\\nOm morgenen flyttet far det for å få plass til brødet. Om kvelden flyttet han det tilbake.\\n\\nDen tredje dagen kom Mina hjem fra skolen og fant kjøkkenet tomt. Vinduet sto på gløtt. Konvolutten var åpnet.\\n\\nPå komfyren putret en kjele, men ingen passet på den. Hun skrudde av plata. Så tørket hun hendene på buksa og tok fram arket.
Skriv en scene der en person **lyver**. La leseren skjønne det uten at det står.|– Hvor var du i går? spurte mor.\\n\\n– På trening. Han åpnet kjøleskapet og ble stående. Kald luft la seg rundt anklene.\\n\\n– Var det bra?\\n\\n– Helt vanlig. Vi øvde på skudd.\\n\\nMor nikket og snudde seg mot vasken. Der sto treningsskoene hans, tørre og rene, der de hadde stått siden mandag.\\n\\n– Så fint, sa hun til vinduet. – Da må de vel vaskes, da.\\n\\nHan lukket kjøleskapet uten å ha tatt noe. Klokka på veggen tikket.
Skriv en novelle der hovedpersonen er **minst dobbelt så gammel** som deg.|Klokka fem sto Gerd opp, som hun hadde gjort i førti år. Det var bare det at fabrikken stengte i går.\\n\\nHun smurte matpakke. Hun knyttet skoene. Først ute på trappa kom hun på det.\\n\\nGata var mørk og stille. Hun satte seg på det nederste trinnet og spiste brødskiva med ost mens sola sto opp over porten som ikke skulle åpne.\\n\\nDet var første gang hun hadde hatt tid til å se på.`).map(x => ({ sp: x[0], eks: x[1].replace(/\\n/g, "\n"), min: 70, sjekk: SJ8 }));
ferdighet({
  id: "s8-skriv", fag: "skriving", trinn: 8, kap: "Tekst", navn: "Skriv en novelle", ikon: "✍️", om: "En kort fortelling med ett viktig øyeblikk.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Begynn med **øyeblikket**, ikke med hele livet til personen. Spør: Hva er det *ene* som skjer?", f: bokser([["Før", "Hva vil personen?", "bla"], ["Vendepunkt", "Hva skjer som endrer alt?", "rod"], ["Etter", "Hva er annerledes nå?", "gronn"]]) },
    { t: "Velg **jeg** eller **han/hun**, og velg nåtid eller fortid. Hold deg til valget hele veien.", f: F.brikker(["jeg", "fortid"], { farger: ["bla", "oransje"], s: 26 }) },
    { t: "Bland **replikk, handling og skildring**. Ny person snakker? Ny linje!", f: linjer([["– Er det mer ris? spurte Ella."], ["– Den står rett foran deg."]], { p: 1 }) },
    { t: "Slutt litt **før** leseren forventer det. Den siste setningen skal henge igjen i hodet.", f: boble("💭", "Hva sto det i brevet?") }
  ],
  oppgave: (n, r) => fri(r, n, FRI8)
});

/* ==================== 9. trinn ==================== */
const VIRKN = ["Retorisk spørsmål", "Gjentakelse", "Tretall", "Kontrast", "Overdrivelse"];
const VIRK = R(`
Er det virkelig slik vi vil ha det?|0\nHvem har vel ikke gruet seg til en prøve?|0\nSkal vi bare sitte stille og se på?|0\nKan vi kalle dette rettferdig?|0\nHva er vel en sommer uten bading?|0\nHvor lenge skal barna vente på en trygg skolevei?|0\nEr ikke frisk luft verdt noen kroner?|0\nHvem vil forklare dette til barnebarna sine?|0
For hver dag som går, blir isen tynnere. For hver dag som går, mister vi tid.|1\nNoen må begynne. Noen må gå først.|1\nAldri mer skal noen fryse. Aldri mer skal noen gå sultne.|1\nHun ropte og ropte i mørket.|1\nVi så det. Vi så det, men vi tidde.|1\nDette må vi snakke om. Dette må vi våge å snakke om.|1\nNå er tida inne. Nå må vi velge.|1\nJeg husker lukta. Jeg husker stemmen hans.|1
Vi trenger mot, vilje og tid.|2\nEt bibliotek gir oss kunnskap, ro og fellesskap.|2\nBilligere, enklere og bedre!|2\nHun var rask, klok og modig.|2\nPlanen er dyr, dårlig og unødvendig.|2\nLes, lær og del!|2\nEn god skole er trygg, varm og rettferdig.|2\nRaskt, trygt og gratis!|2
Det er billig å forebygge, men dyrt å reparere.|3\nNoen har to hytter. Andre har ikke ett hjem.|3\nUte ulte stormen. Inne tikket bare klokka.|3\nVi har flere klokker enn før, men mindre tid.|3\nVi elsker naturen, men bygger parkeringsplasser.|3\nHan er ung i kroppen, men gammel i blikket.|3\nMange har mye å si, få blir hørt.|3\nDet tok ett minutt å ødelegge og ti år å bygge opp.|3
Jeg har ventet i hundre år på denne bussen.|4\nSekken veide minst et tonn.|4\nJeg dør hvis vi får fiskekaker én gang til.|4\nHele verden så på da jeg snublet.|4\nRotet på rommet ditt kan ses fra månen.|4\nHan spiser en hel okse til frokost.|4\nKøen var så lang at den hadde sitt eget postnummer.|4\nJeg har sagt det en million ganger.|4`).map(x => [x[0], +x[1], ["Skribenten venter ikke noe svar. Spørsmålet får leseren til å tenke eller være enig.", "De samme ordene kommer igjen med vilje. Det gir rytme og trykk.", "Tre ledd på rad gir god rytme og er lette å huske.", "To motsetninger står ved siden av hverandre. Da blir forskjellen tydelig.", "Det er sagt mye sterkere enn det er. Det kan være morsomt eller gi trykk."][+x[1]]]);
const APP = R(`
Som lege i tjue år har jeg sett hva røyking gjør med kroppen.|0\nJeg har selv gått på denne skolen og kjenner den godt.|0\nVi i elevrådet har snakket med alle klassene før vi skrev dette.|0\nJeg tok feil i fjor, og det skal jeg være ærlig om.|0\nEtter ti år som trener vet jeg hva unge utøvere trenger.|0
Tenk på eleven som står alene i hvert eneste friminutt.|1\nForestill deg at det var din bestemor som lå der.|1\nDette er plassen der vi lekte, lo og slo oss.|1\nIngen barn fortjener å gråte seg i søvn.|1\nKjenn etter hvordan det føles å bli glemt.|1
Tre av fire elever svarte ja, så forslaget har klart flertall.|2\nNår farten går ned, blir bremselengden kortere og ulykkene færre.|2\nDet koster 200 kroner per elev. For 300 elever blir det 60 000 kroner.|2\nMålingene viser at lufta er renere på dager uten biler.|2\nSparer du én liter om dagen, blir det 365 liter i året.|2`).map(x => [x[0], +x[1], ["Skribenten viser at vi kan stole på den som snakker. Det er **etos**.", "Skribenten vil vekke følelser. Det er **patos**.", "Skribenten bruker fakta, tall og fornuft. Det er **logos**."][+x[1]]]);
ferdighet({
  id: "s9-virkemidler", fag: "skriving", trinn: 9, kap: "Tekst", navn: "Retoriske virkemidler", ikon: "📣", om: "Grep som får leseren med seg.",
  forklar: () => [
    { t: "**Retorikk** er kunsten å overbevise. Du kan påvirke på tre måter: med {bla:etos} (tillit), {rosa:patos} (følelser) og {gronn:logos} (fornuft).", f: bokser([["Etos", "Stol på meg, jeg kan dette.", "bla"], ["Patos", "Kjenn etter hvordan det føles.", "rosa"], ["Logos", "Se på tallene.", "gronn"]]) },
    { t: "Et **retorisk spørsmål** venter ikke på svar. Leseren svarer inni seg, helst det du ønsker.", f: boble("📣", "Er det virkelig slik vi vil ha det?") },
    { t: "**Gjentakelse** og **tretall** gir rytme. Tre ledd på rad sitter i hodet: *mot, vilje og tid*.", f: setn([["mot", "rosa", "1"], ["vilje", "rosa", "2"], ["og tid", "rosa", "3"]]) },
    { t: "**Kontrast** setter to ting opp mot hverandre. **Overdrivelse** sier det sterkere enn det er.", f: linjer([[["To hytter", "gronn"], "–", ["ikke ett hjem", "rod"]], ["Sekken veide", ["et tonn", "oransje"], "."]], { p: 1 }) },
    { t: "**Bruk få grep, og bruk dem med vilje.** Et retorisk spørsmål i hver setning blir masete. Og husk logos: Følelser uten fakta overbeviser ikke lenge.", f: F.vekt(["patos"], ["logos"], { helling: 0 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse(n < 2 ? .15 : .4)) return klass(r, n, APP, ["Etos (tillit)", "Patos (følelser)", "Logos (fornuft)"], { sp: x => `Hva spiller skribenten mest på her?\n*${x}*`, finn: k => `Hvilken setning spiller mest på **${["etos", "patos", "logos"][k]}**?`, hint: "Tillit til den som snakker, følelser eller fakta?" });
    return klass(r, n, VIRK, VIRKN, { grupper: n < 3 ? [0, 1, 2, 3] : undefined, sp: x => `Hvilket virkemiddel er brukt?\n*${x}*`, finn: k => `Hvilken setning har **${["et retorisk spørsmål", "gjentakelse", "tretall", "kontrast", "en overdrivelse"][k]}**?`, antall: 1, hint: "Se etter spørsmål uten svar, like ord, tre ledd, motsetninger eller noe som er altfor sterkt sagt." });
  }
});

/* ---------- Drøfting ----------  tema | problemstilling | på den ene siden | på den andre siden | avveiing | konklusjon */
const DROFT = R(`
KI på skolen|Bør elever få bruke kunstig intelligens i skolearbeidet?|På den ene siden kan verktøyene forklare stoffet på nye måter og gi rask tilbakemelding.|På den andre siden kan elevene miste øving i å tenke og formulere seg selv.|Hvor stor ulempen er, avhenger av om verktøyet gjør jobben eller bare gir råd.|Mye tyder derfor på at noe bruk bør være lov, men ikke all.
stemmerett|Bør sekstenåringer få stemme ved valg?|På den ene siden blir ungdom direkte berørt av det politikerne bestemmer.|På den andre siden er grensen for å stemme 18 år, og det er også da man blir myndig.|Spørsmålet er hva som veier tyngst: å bli berørt av politikken eller å ha fullt ansvar for seg selv.|En mulig løsning er å prøve ut ordningen ved lokalvalg først.
vindkraft|Bør det bygges flere vindturbiner på land?|På den ene siden gir vindkraft fornybar strøm.|På den andre siden tar turbiner og veier plass i naturen og kan forstyrre dyr og reindrift.|Nytten må derfor veies mot verdien av akkurat det området som blir berørt.|Svaret kan dermed bli ja ett sted og nei et annet.
turisme|Er mer turisme bra for små steder?|På den ene siden gir turistene arbeid og inntekter.|På den andre siden kan mange besøkende gi søppel, slitte stier og dyrere boliger.|Avgjørende er om stedet selv får styre hvor mange som kommer.|Turisme kan altså være bra, men bare med klare grenser.
kontanter|Bør vi slutte å bruke kontanter?|På den ene siden er kort og mobil raskt og enkelt for de fleste.|På den andre siden kan alle stå uten betalingsmiddel hvis strømmen eller nettet svikter.|Selv om svikten er sjelden, kan følgene bli store når den kommer.|Kontanter bør derfor fortsatt finnes, selv om få bruker dem til daglig.
karakterer|Bør ungdomsskolen slutte med karakterer?|På den ene siden kan karakterer skape stress og gjøre at noen gir opp.|På den andre siden viser de tydelig hvor man står før videregående.|Mye avhenger av om elevene får gode tilbakemeldinger i tillegg.|Færre karakterer og flere tilbakemeldinger kan derfor være et godt kompromiss.
anonymitet|Bør det være lov å være anonym på nettet?|På den ene siden gjør anonymitet at folk tør å fortelle om vanskelige ting.|På den andre siden er det lettere å hetse andre når ingen vet hvem du er.|Man må skille mellom å skjule navnet sitt og å slippe ansvar for det man skriver.|Anonymitet bør derfor være lov, så lenge ulovlige ytringer kan spores.
mobil i friminuttet|Bør mobilen være borte i friminuttene?|På den ene siden snakker elever mer sammen når skjermene er borte.|På den andre siden kan noen bruke mobilen til å holde kontakt med venner andre steder.|Et viktig spørsmål er hvem som taper mest på dagens ordning.|En prøvetid på et halvt år ville gitt skolen erfaringer å bygge på.`);
const DN = ["Problemstilling", "Argument for", "Argument mot", "Avveiing", "Konklusjon"], DF = ["bla", "gronn", "rod", "oransje", "lilla"], visD = x => bokser(x.slice(1).map((t, i) => [DN[i], t, DF[i]]), { p: .5 });
const PROBL = R(`
Bør skolen starte senere om morgenen?|0|Det finnes gode argumenter for begge sider.\nHvorfor flytter mange unge fra bygda?|0|Spørsmålet har flere mulige forklaringer som kan veies mot hverandre.\nI hvilken grad påvirker sosiale medier selvbildet?|0|Svaret er ikke ja eller nei, men må drøftes.\nEr det riktig å holde ville dyr i fangenskap?|0|Det er et spørsmål om verdier med flere syn.\nBør alle ha plikt til å stemme ved valg?|0|Det finnes gode argumenter for begge sider.
Hvor mange fylker har Norge?|1|Svaret kan slås opp. Det er ingenting å drøfte.\nNår ble Norge selvstendig fra Danmark?|1|Svaret er et årstall. Det er ingenting å drøfte.\nHva heter hovedstaden i Finland?|1|Svaret kan slås opp. Det er ingenting å drøfte.\nHvor høy er Galdhøpiggen?|1|Svaret er et tall. Det er ingenting å drøfte.\nHvem skrev «Et dukkehjem»?|1|Svaret er et navn. Det er ingenting å drøfte.
Skoledagen er altfor lang.|2|Den slår fast en mening og spør ikke om noe.\nAlle burde lære å spille et instrument.|2|Den slår fast en mening og spør ikke om noe.\nSosiale medier ødelegger ungdom.|2|Den har alt bestemt svaret.\nDyrehager er grusomme.|2|Den har alt bestemt svaret.\nDet er best å bo i by.|2|Den slår fast en mening og spør ikke om noe.`).map(x => [x[0], +x[1], x[2]]);
ferdighet({
  id: "s9-drofting", fag: "skriving", trinn: 9, kap: "Tekst", navn: "Å drøfte", ikon: "⚖️", om: "Se saken fra flere sider før du konkluderer.",
  forklar: () => [
    { t: "I en **argumenterende** tekst vil du *overbevise*. I en **drøftende** tekst vil du *undersøke*. Du ser saken fra flere sider før du svarer.", f: F.vekt(["for"], ["mot"], { helling: 0 }) },
    { t: "Alt begynner med en **problemstilling**: et åpent spørsmål uten fasit. *Hvor mange fylker har Norge?* kan slås opp. *Bør skolen starte senere?* kan drøftes.", f: bokser([["Kan slås opp ✘", PROBL[5][0], "graa"], ["Kan drøftes ✔", PROBL[0][0], "gronn"]]) },
    { t: "Sett argumenter **opp mot hverandre**: *på den ene siden … på den andre siden …*", f: bokser([[DN[1], DROFT[0][2], "gronn"], [DN[2], DROFT[0][3], "rod"]]) },
    { t: "Så kommer det viktigste: **avveiingen**. Hva veier tyngst, og når? *Det avhenger av …*", f: visD(DROFT[0]) },
    { t: "**Vanlig feil:** å ramse opp fordeler og ulemper i to lister uten å si hvordan de henger sammen. Bruk *likevel, samtidig, avhenger av, i hvor stor grad*.", f: F.brikker(["avhenger av", "samtidig", "likevel"], { s: 21 }) }
  ],
  oppgave(n, r) {
    const x = r.av(DROFT), t = r.tall(), los = { t: `Slik er drøftingen om ${x[0]} bygd opp:`, f: visD(x) };
    if (t < (n < 3 ? .4 : .2)) return klass(r, n, PROBL, ["Kan drøftes", "Kan slås opp", "Er en påstand"], { sp: y => `Hva slags utgangspunkt er dette for en drøfting?\n*${y}*`, finn: k => ["Hva er en god **problemstilling** å drøfte?", "Hvilket spørsmål har et svar som bare kan **slås opp**?", "Hva er en **påstand**, og ikke et spørsmål?"][k], hint: "Er det et åpent spørsmål med flere mulige svar?" });
    if (n >= 3 && t < .4) return { type: "rekke", sp: `Bygg opp drøftingen om ${x[0]}.`, svar: x.slice(1), hint: "Problemstilling, for, mot, avveiing, konklusjon.", losning: los };
    if (t < .72) { const k = r.hel(n < 3 ? 1 : 0, 4); return V(`Hvilken rolle har setningen i en drøfting om ${x[0]}?\n*${x[k + 1]}*`, DN[k], r.trekk(ulikt(DN, DN[k]), 3), [{ t: ["Den stiller spørsmålet som skal undersøkes.", "Den viser den ene siden av saken.", "Den viser den andre siden av saken.", "Den veier sidene mot hverandre og sier hva svaret avhenger av.", "Den svarer på problemstillingen ut fra det som er sagt."][k] }, los], { hint: "Spør den, viser den én side, veier den, eller svarer den?" }); }
    const y = r.trekk(DROFT.filter(z => z !== x), 2); return V(`Hvilken setning **veier sidene mot hverandre** i en tekst om ${x[0]}?\n*${x[2]} ${x[3]} …*`, x[4], [`Derfor er det bare tull å diskutere ${x[0]}.`, y[0][4], y[1][5]], los, { hint: "Den må handle om akkurat denne saken og ta hensyn til begge sider." });
  }
});

/* ---------- Klart språk ----------  tungt | klart */
const TUNG = R(`
v|foreta en vurdering av|vurdere\nv|ta en beslutning om|bestemme\nv|være i besittelse av|ha\nv|ha som målsetting å|ville\nv|gjennomføre en undersøkelse av|undersøke\nv|komme med et forslag om|foreslå\nv|ha en påvirkning på|påvirke\nv|gi uttrykk for en mening om|mene
b|til tross for det faktum at|selv om\nb|i det tilfelle at|hvis\nb|med bakgrunn i at|fordi\nb|i den hensikt å|for å
t|på det nåværende tidspunkt|nå\nt|på et senere tidspunkt|senere\nt|i løpet av kort tid|snart\nt|ved gjentatte anledninger|ofte
m|et stort antall|mange\nm|et begrenset antall|få\nm|samtlige|alle\nm|flertallet av|de fleste`).map(([k, a, b]) => [a, b, k]);
// presise ord: [riktig|feil]
const PRES = R(`
Jeg orker ikke [lenger|lengre].|*lenger* er om tid eller avstand (hvor langt). *lengre* beskriver en ting (en lengre stige).\nVi trenger en [lengre|lenger] stige.|*lengre* beskriver stigen. Det er et adjektiv.\nDet er [lenger|lengre] til Bodø enn til Hamar.|*lenger* sier hvor langt det er.\nVær ærlig [overfor|ovenfor] vennene dine.|*overfor* betyr *mot* eller *i forhold til*. *ovenfor* betyr *høyere oppe*.\nNaboen bor lenger oppe i bakken, rett [ovenfor|overfor] oss.|*ovenfor* betyr høyere oppe enn noe.\nDet var [færre|mindre] biler på veien i dag.|Biler kan telles. Da bruker vi *færre*.\nVi bruker [mindre|færre] vann nå.|Vann kan ikke telles. Da bruker vi *mindre*.\nDet kom [færre|mindre] gjester enn vi trodde.|Gjester kan telles. Da bruker vi *færre*.
Jeg [tror|synes] det blir regn i morgen.|*tro* er å gjette på noe man ikke vet.\nJeg [synes|tror] suppa smaker godt.|*synes* er å ha en mening om noe man har opplevd.\nJeg [tror|synes] bussen går klokka åtte.|Det er noe som er sant eller usant, men du er ikke sikker. Da er det *tror*.\nHar du sett filmen? Jeg [synes|tror] den er morsom.|Du har sett den og sier meningen din. Da er det *synes*.\nDet er [altfor|alt for] varmt her.|*altfor* i ett ord betyr *for mye*.\nHun gjør [alt for|altfor] barna sine.|*alt* + *for*: hun gjør alt, og det er for barna.\n[Verken|Enten] Ali eller jeg hadde nøkkelen, så vi kom ikke inn.|*verken … eller* betyr at ingen av dem hadde den.
Per og kona [hans|si] dro på ferie.|Når kona er en del av subjektet, må det være *hans*.\nMaria og broren [hennes|sin] bor i Hamar.|Når broren er en del av subjektet, må det være *hennes*.\nOla og hunden [hans|sin] gikk tur.|Når hunden er en del av subjektet, må det være *hans*.\nVi kom for sent [på grunn av|takket være] køen.|*takket være* brukes om noe positivt.\nVi vant [takket være|til tross for] den gode keeperen.|Keeperen var årsaken til at de vant.\nFilmen var så spennende at jeg [knapt|knapp] pustet.|*knapt* betyr *nesten ikke*.\nHan gikk uten [å|og] si ha det.|*uten* + *å* + infinitiv.`);
// tung setning | klar | feil mening | muntlig
const KLAR = R(`
Det ble foretatt en undersøkelse av saken av kommunen.|Kommunen undersøkte saken.|Kommunen skal undersøke saken senere.|Kommunen sjekka greiene, liksom.
Det er ønskelig at det skjer en reduksjon i støynivået.|Vi ønsker mindre støy.|Vi ønsker mer lyd.|Kutt ut bråket, folkens!
Røyking er ikke tillatt på det området som skolen disponerer.|Det er ikke lov å røyke på skolens område.|Det er lov å røyke utenfor skoletida.|Ikke røyk her, a!
Søknader som kommer inn etter fristens utløp, vil ikke bli tatt til behandling.|Vi behandler ikke søknader som kommer etter fristen.|Vi behandler alle søknader før fristen går ut.|Kommer du for sent, er det bare synd for deg!
Avgjørelsen om stenging av veien ble tatt på grunn av rasfare.|Veien ble stengt fordi det kunne gå ras.|Raset gikk fordi veien ble stengt.|De stengte veien, sikkert noe med ras.
Det må foretas betaling av leien innen den første i måneden.|Du må betale leien innen den første i måneden.|Du får leien den første i måneden.|Husk å punge ut for leia!
Det gis herved melding om at møtet er utsatt.|Møtet er utsatt.|Møtet er avlyst for alltid.|Møtet? Glem det, folkens.
En økning i antallet elever har funnet sted ved skolen.|Skolen har fått flere elever.|Skolen har fått flere lærere.|Det er stappfullt på skolen nå.
Det er av stor betydning at hjelm benyttes under sykling.|Det er viktig å bruke hjelm når du sykler.|Det er viktig å sykle når du bruker hjelm.|Bruk hjelm, ellers går det skeis!
Det ble uttrykt misnøye med maten fra elevenes side.|Elevene klaget på maten.|Elevene roste maten.|Elevene syntes maten var helt pyton.`);
ferdighet({
  id: "s9-klart-spraak", fag: "skriving", trinn: 9, kap: "Tekst", navn: "Klart og presist språk", ikon: "🔍", om: "Si det enkelt, og si akkurat det du mener.",
  forklar: () => [
    { t: "Mange tror at vanskelige ord virker kloke. Det er omvendt: Den som kan stoffet, kan si det **enkelt**.", f: setn([X("på det nåværende tidspunkt", "nå")]) },
    { t: "**Gjør substantiv om til verb.** *Foreta en vurdering av* er bare *vurdere*. Setningen blir kortere og får mer fart.", f: linjer([[X("foreta en vurdering av", "vurdere")], [X("ta en beslutning om", "bestemme")], [X("ha en påvirkning på", "påvirke")]]) },
    { t: "**La noen gjøre noe.** Hvem undersøkte saken? Sett den personen først.", f: linjer([[X(KLAR[0][0], "")], [["Kommunen", "bla", "hvem?"], ["undersøkte", "rod", "gjør hva?"], ["saken", "gronn"], "."]], { p: 1.2 }) },
    { t: "**Velg presise ord.** *Synes* er en mening om noe du har opplevd. *Tror* er en gjetning. *Færre* bruker vi om det som kan telles, *mindre* om resten.", f: F.tabell([["Kan telles", "Kan ikke telles"], ["færre biler", "mindre vann"], ["mange biler", "mye vann"]]) },
    { t: "**Pass på:** Klart språk er ikke det samme som muntlig språk. *Undersøke* er klart. *Sjekke ut greia* er bare upresist.", f: bokser([["Tungt", "foreta en undersøkelse av", "graa"], ["Klart", "undersøke", "gronn"], ["For muntlig", "sjekke ut greia", "rod"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (t < .3) { const x = r.av(TUNG); return n < 4 ? V(`Hva kan du skrive i stedet for **${x[0]}**?`, x[1], andre(r, TUNG.filter(y => y[2] === x[2] && !(/^(vurdere|undersøke)$/.test(x[1]) && /^(vurdere|undersøke)$/.test(y[1]))).map(y => y[1]), x[1], 3), { t: `**${stor(x[0])}** betyr bare **${x[1]}**.`, f: setn([X(x[0], x[1])]) }, { hint: "Hva betyr uttrykket med ett eller to vanlige ord?" }) : { type: "par", sp: "Finn det klare uttrykket som betyr det samme.", par: r.trekk(TUNG, 4).map(y => y.slice(0, 2)), hint: "Prøv å si det tunge uttrykket med egne ord.", losning: "Tunge uttrykk har ofte et substantiv der et verb ville vært bedre. *Foreta en vurdering* er å *vurdere*." }; }
    if (t < .68) return n >= 3 && r.sjanse(.25) ? flere(r, PRES, "I hvilke setninger er ordet brukt **riktig**?", "Tenk nøye på hva hvert ord betyr.") : fyll1(r, n, r.av(PRES), { sp: "Velg det presise ordet.", rett: "Ett ord er brukt feil. Rett setningen.", hint: "Hva betyr ordene egentlig?" });
    const x = r.av(KLAR); return V(`Hvilken setning sier det samme på **klart** språk?\n*${x[0]}*`, x[1], [x[2], x[3]], [{ t: `Hvem gjør hva? Det er kjernen: **${x[1]}**` }], { hvis: { [x[2]]: "Den er enkel, men betyr noe annet.", [x[3]]: "Den er for muntlig." }, hint: "Setningen skal være enkel, men ikke slurvete, og den skal bety det samme." });
  }
});

/* ---------- Synsvinkel og frampek ---------- */
const SYNV = R(`
Jeg låste døra to ganger, men visste at det ikke ville hjelpe.|0|Fortelleren er *jeg* og er selv med i handlingen.\nHjertet mitt slo så høyt at jeg var sikker på at de hørte det.|0|Vi får bare vite det *jeg* kjenner.\nDa jeg var tolv, trodde jeg at voksne aldri var redde.|0|Fortelleren er *jeg* og ser tilbake på seg selv.\nVi snek oss forbi vakta, Mina og jeg.|0|Fortelleren er *jeg* og er selv med i handlingen.\nIngen spurte meg hva jeg mente, så jeg sa ingenting.|0|Fortelleren er *jeg*.
Hun lurte på hva han tenkte, men ansiktet hans røpet ingenting.|1|Vi følger *hennes* tanker, men får ikke vite hans.\nElias så på klokka. Bare fem minutter igjen, tenkte han.|1|Vi er inni hodet til Elias, og bare hans.\nSamira håpet at ingen hadde sett henne.|1|Vi får vite hva Samira håper, og bare det.\nHan forsto ikke hvorfor de lo.|1|Vi vet like lite som han gjør.\nLukta minnet Tuva om bestemors kjeller, og hun grøsset.|1|Vi får bare tankene til Tuva.
Hun var rasende. Det hun ikke visste, var at han alt angret.|2|Fortelleren vet hva begge føler, og mer enn personene selv.\nBegge gikk hjem og tenkte at den andre måtte ringe først.|2|Fortelleren kjenner tankene til begge to.\nIngen i bygda ante at dette var den siste sommeren.|2|Fortelleren vet mer enn alle personene.\nJon elsket huset. Broren hans hatet det i all stillhet.|2|Fortelleren ser inn i hodet på begge.\nMens byen sov, tok ti ulike mennesker den samme beslutningen.|2|Fortelleren kan være mange steder på en gang.`).map(x => [x[0], +x[1], x[2]]);
const TIDN = ["Frampek", "Tilbakeblikk", "Forteller om nå"], TIDH = R(`
Hun la merke til at redningsvesten manglet, men tenkte ikke mer på det.|0|Det er et hint om at vesten kommer til å bli viktig.\nDet var siste gang de spiste middag sammen, alle fire.|0|Leseren får vite at noe kommer til å endre seg.\nIsen knirket svakt da de gikk ut på vannet.|0|Knirkingen varsler at isen kan briste.\nPå veggen hang bestefars gamle gevær. Ingen hadde sjekket om det var ladd.|0|Vi aner at geværet kommer til å bety noe senere.\nHan lo av advarselen og la kartet igjen i bilen.|0|Vi aner at han får bruk for kartet.\nVinden hadde snudd, men det var det ingen som sa høyt.|0|Det varsler at været eller noe annet snur.
Fem år tidligere hadde de sittet på den samme benken.|1|Teksten hopper bakover i tid.\nHun husket den dagen han lærte henne å svømme.|1|Et minne tar oss tilbake.\nDa han var liten, hadde huset vært fullt av latter.|1|*Da han var liten* tar oss tilbake.\nLukta av tjære brakte ham tilbake til sommeren på Senja.|1|Lukta vekker et minne fra før.\nDen gangen hadde mor fortsatt langt hår.|1|*Den gangen* viser til noe som er over.
Hun åpner døra og går rett inn på kjøkkenet.|2|Det skjer her og nå i fortellingen.\nHan setter seg på huk og klør hunden bak øret.|2|Det skjer her og nå i fortellingen.\nBussen stopper, og to eldre damer går av.|2|Det skjer her og nå, og ingenting er varslet.\nHun heller te i to kopper.|2|Det skjer her og nå i fortellingen.\nRegnet slutter, og han slår sammen paraplyen.|2|Det skjer her og nå i fortellingen.`).map(x => [x[0], +x[1], x[2]]);
ferdighet({
  id: "s9-synsvinkel", fag: "skriving", trinn: 9, kap: "Tekst", navn: "Synsvinkel og frampek", ikon: "👁️", om: "Hvem ser, og hva får leseren ane?",
  forklar: () => [
    { t: "**Synsvinkel** er *hvem* leseren får se historien gjennom. Valget bestemmer hva leseren får vite.", f: bokser([["Førsteperson", "«Jeg låste døra.» Vi er inni jeg-personen.", "rod"], ["Tredjeperson, én person", "«Hun lurte på …» Vi følger bare henne.", "bla"], ["Allvitende", "«Begge angret.» Fortelleren vet alt.", "lilla"]]) },
    { t: "**Prøv:** Skriv den samme scenen fra to ulike personer. Den ene ser en tyv, den andre ser en venn som henter jakka si.", f: boble("👵🏻", "Noen bryter seg inn!") + boble("🧑🏾", "Endelig fant jeg jakka mi.", 1.2) },
    { t: "Et **frampek** er et lite hint om noe som skal skje. *Isen knirket svakt …* Leseren skjønner at det betyr noe.", f: tidslinje([[15, "isen knirker", "oransje", "over"], [62, "isen brister", "rod", "over"]], { naa: 200 }) },
    { t: "Et **tilbakeblikk** går motsatt vei: Det tar oss tilbake til noe som har skjedd. Bruk det når leseren trenger å vite *hvorfor*.", f: linjer([[["Fem år tidligere", "bla", "tilbakeblikk"], "hadde de sittet på den samme benken."]]) },
    { t: "**Vanlig feil:** å hoppe mellom synsvinkler uten å ville det. Forteller du gjennom Elias, kan du ikke plutselig vite hva moren tenker.", f: setn(["Elias så på moren.", X("Hun tenkte på regninger.", "Hun bladde i en bunke konvolutter.")]) }
  ],
  oppgave(n, r) {
    if (r.sjanse(.5)) return klass(r, n, SYNV, ["Førsteperson (jeg)", "Tredjeperson, én person", "Allvitende"], { sp: x => `Hvilken synsvinkel er brukt?\n*${x}*`, finn: k => `Hvilken tekst har ${["en **jeg-forteller**", "**tredjeperson der vi følger én person**", "en **allvitende** forteller"][k]}?`, sort: "Hvilken synsvinkel har tekstene?", hint: "Hvor mange hoder får vi se inn i?" });
    return klass(r, n, TIDH, TIDN, { grupper: n === 1 ? [0, 1] : undefined, sp: x => `Hva slags fortellergrep er dette?\n*${x}*`, finn: k => `Hvilken setning ${["er et **frampek**", "er et **tilbakeblikk**", "forteller bare om det som skjer **nå**"][k]}?`, sort: "Frampek, tilbakeblikk eller nå?", hint: "Peker setningen framover, bakover eller ingen av delene?" });
  }
});

/* ---------- Sitat og kildeliste ---------- */
const PAAST = L(`Isen blir tynnere for hvert år\nSpråket forandrer seg hele tida\nSøvn er viktig for hukommelsen\nMange dyr bruker lyd for å finne veien\nByen ble bygd opp igjen på ti år\nLeseren må selv fylle ut tomrommene\nFuglene kommer tidligere tilbake om våren`);
const SITK = R(`
Du skriver av to setninger og bruker hermetegn og kilde.|0|Hermetegn viser at ordene er lånt, og kilden viser hvor de er fra.\nDu gjengir en forskers tanke med egne ord og oppgir kilden.|0|Det er en parafrase, og den skal ha kilde.\nDu sløyfer noen ord i et sitat og viser det med […].|0|Da ser leseren at noe er tatt ut.\nDu forklarer et ord inni sitatet med klammer: «Den [fabrikken] ble lagt ned».|0|Klammene viser at ordet er ditt.\nDu setter alle bøkene du har brukt, i kildelista.|0|Da kan leseren finne dem igjen.
Du skriver av et avsnitt og bytter ut tre ord.|1|Det er fortsatt den andres tekst. Uten kilde er det plagiat.\nDu bruker en venns tekst og sier at den er din.|1|Det er plagiat, også når vennen sier ja.\nDu endrer et sitat så det passer bedre, uten å vise det.|1|Et sitat skal gjengis nøyaktig.\nDu har hermetegn, men skriver ikke hvem som har sagt det.|1|Leseren må få vite hvem ordene tilhører.\nDu lar en KI-tjeneste skrive teksten og leverer den som din egen.|1|Du må si fra hva du har brukt, og følge reglene på skolen.`).map(x => [x[0], +x[1], x[2]]);
ferdighet({
  id: "s9-sitat", fag: "skriving", trinn: 9, kap: "Tekst", navn: "Sitat og kildeliste", ikon: "❝", om: "Lån ord på en ærlig måte.",
  forklar: () => [
    { t: "Et **sitat** er ord du låner *nøyaktig* slik de står. Det skal ha hermetegn og kilde, gjerne med sidetall.", f: setn([["«Søvn er viktig for hukommelsen»", "bla", "nøyaktige ord"], ["(Berg, 2019, s. 14)", "oransje", "kilde"], "."]) },
    { t: "En **parafrase** er innholdet sagt med *dine* ord. Da trenger du ikke hermetegn, men du trenger fortsatt kilde.", f: setn(["Berg (2019) forklarer at vi husker bedre når vi sover nok."]) },
    { t: "Tar du bort ord, viser du det med **[…]**. Legger du til en forklaring, setter du den i **[klammer]**.", f: linjer([["«Byen", ["[…]", "rod", "noe er tatt ut"], "ble bygd opp igjen.»"], ["«Den", ["[byen]", "gronn", "din forklaring"], "ble bygd opp igjen.»"]], { p: 1 }) },
    { t: "Alle kilder i teksten skal stå i **kildelista**, og alt i kildelista skal være brukt i teksten. Figuren viser en vanlig måte å skrive det på.", f: linjer([["Berg, Jonas (2019). *Hvorfor vi drømmer*. Kompass forlag."], ["Lie, Torunn (2022, 3. mai). *Slik sover fugler*. Hentet 4. juni 2026 fra (nettadresse)."]], { s: 16 }) },
    { t: "**Plagiat** er å bruke andres ord eller tanker som om de var dine. Det hjelper ikke å bytte ut noen ord.", f: bokser([["Ærlig ✔", "hermetegn + kilde, eller egne ord + kilde", "gronn"], ["Plagiat ✘", "avskrift med noen få ord byttet ut", "rod"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), k = KLISTE(r), p = r.av(PAAST), s = r.hel(8, 190), kil = `(${k.e}, ${k.a}, s. ${s})`;
    if (t < .35) return klass(r, n, SITK, ["Riktig bruk", "Feil bruk"], { sp: x => `Er dette riktig bruk av kilder?\n*${x}*`, finn: k => k ? "Hva er **feil** bruk av kilder?" : "Hva er **riktig** bruk av kilder?", hint: "Kan leseren se hva som er lånt, og hvor det er fra?" });
    const los = { t: "Sitatet er ordrett og har hermetegn. Kilden kommer i parentes, og punktumet står etter parentesen.", f: setn([[`«${p}»`, "bla", "sitat"], [kil, "oransje", "kilde"], "."], { s: 17 }) };
    if (t < .55) return V(`I boka til ${k.f} ${k.e} (${k.a}) står det på side ${s}: *${p}.*\nHvilket **sitat** er riktig satt opp?`, `«${p}» ${kil}.`, [`${p} ${kil}.`, `«${p}.»`, `«${k.e} mener noe om dette» ${kil}.`], los, { hvis: { [`${p} ${kil}.`]: "Ordene er lånt nøyaktig, så de må ha hermetegn.", [`«${p}.»`]: "Her mangler kilden." }, hint: "Du trenger både hermetegn og kilde." });
    if (t < .72) return { type: "bygg", sp: `Sett sammen sitatet med kilde.\n(${k.f} ${k.e}, ${k.a}, side ${s})`, svar: [`«${p}»`, `(${k.e},`, `${k.a},`, `s. ${s}).`], ekstra: n > 3 ? [k.f] : undefined, skille: " ", hint: "Først ordene, så kilden: etternavn, år, side.", losning: los };
    if (n >= 3 && t < .86) return V("Du vil sløyfe noen ord midt i et sitat. Hvordan viser du det?", "Med […]", r.trekk(["Med !!!", "Med ny linje", "Du trenger ikke vise det", "Med understreking", "Med store bokstaver"], 3), { t: "Klammer med tre prikker viser at noe er tatt ut.", f: setn(["«Byen", ["[…]", "rod"], `ble bygd opp igjen på ti år» ${kil}.`], { s: 17 }) }, { fig: linjer([[`«Byen, som lenge hadde vært en ruin, ble bygd opp igjen på ti år» ${kil}.`]], { s: 16 }), hint: "Leseren må kunne se at noe mangler." });
    return { type: "bygg", sp: `Skriv boka i kildelista: **${k.f} ${k.e}** ga ut *${k.t}* på ${k.g} i ${k.a}.`, svar: [`${k.e},`, k.f, `(${k.a}).`, `${k.t}.`, `${k.g}.`], skille: " ", hint: "Etternavnet kommer først.", losning: { t: "Rekkefølgen er etternavn, fornavn (år). Tittel. Forlag.", f: linjer([[k.s]], { s: 17 }) } };
  }
});

/* ---------- Nynorsk 4 ---------- */
const NN4 = R(`
Maten [blir laga|lages|lagast] på kjøkkenet.|p\nDøra [blir opna|åpnes|opnast] klokka ni.|p\nKampen [blir spela|spilles|spelast] i kveld.|p\nHunden [blir børsta|børstes|børstast] kvar dag.|p\nBallen [blir kasta|kastes|kastast] til keeperen.|p\nProblemet må [løysast|løses|løyses] i dag.|i\nDøra skal [opnast|åpnes|opnes] klokka ni.|i\nBoka kan [lånast|lånes|lånest] på biblioteket.|i\nMaten bør [etast|spises|etes] varm.|i\nHuset [vart bygd|ble bygd|vart bygget] i 1920.|v\nEg [vart|ble|vert] glad då du kom i går.|v\nSykkelen [vart reparert|ble reparert|reparertes] i går.|v
Dette er bilen [min|mi|mitt].|e\nKvar er boka [mi|min|mitt]?|e\nHuset [vårt|vår|våre] er raudt.|e\nJakka [hennar|hennes|henne] ligg her.|e\nDei og hunden [deira|deres|sin] gjekk tur.|e\nHo mista nøklane [sine|sin|si].|e\nDørene [våre|vår|vårt] er blå.|e\nEr dette sykkelen [din|di|ditt]?|e\nVi sel hytta [vår|vårt|våre].|e\nKvar er jakkene [dykkar|deres|dere]?|e\nEg har gløymt namnet [ditt|din|di].|e\nMor [mi|min|mitt] er lærar.|e
Hytta [til naboen|naboens|sin naboen] er stor.|g\nBilen [til læraren|lærerens|sin læraren] står ute.|g\n[Naboen si|Naboens|Naboen sitt] hytte er stor.|g\nTaket [på huset|husets|sitt huset] lek.|g\nFolket [i bygda|bygdas|si bygda] er snilt.|g
Vi reiser [i morgon|i morgen|i morga].|t\nVi flytta hit for to år [sidan|siden|sia].|t\nHo trenar [kvar dag|hver dag|kvart dag].|t\nDei kjem om [ei veke|en uke|eit veke].|t\nEg har vore der [nokre gonger|noen ganger|nokon gong].|t\nVi har fri på [laurdag|lørdag|laudag].|t\nMøtet er på [måndag|mandag|mondag].|t\nVi åt [tidleg|tidlig|tidlege] i dag.|t\nHan er [framleis|fremdeles|fortsatt] sjuk.|t\n[Førre veke|Forrige uke|Førre vekene] snødde det.|t\nPå [tysdag|tirsdag|tyrsdag] har vi gym.|t\nSkulen byrjar om [hausten|høsten|haust].|t`);
const N4R = { p: "Nynorsk bruker **blir** eller **vert** + partisipp i passiv. Presens på *-es* finnes ikke, og *-ast* brukes bare etter hjelpeverb.", i: "Etter hjelpeverb (*må, skal, kan, bør*) kan vi bruke passiv på **-ast** på nynorsk.", v: "*ble* heter **vart** eller **blei** på nynorsk.", e: "Eiendomsordet står etter substantivet og retter seg etter kjønn og tall. *Hennes* er **hennar**, *deres* er **deira** eller **dykkar**.", g: "Nynorsk unngår s-genitiv av vanlige substantiv. Vi skriver *hytta til naboen*, *naboen si hytte* eller *taket på huset*.", t: "Dette tidsuttrykket har sin egen form på nynorsk." };
const TIDO = R(`mandag|måndag\ntirsdag|tysdag\nlørdag|laurdag\ni morgen|i morgon\nhver dag|kvar dag\nen uke|ei veke\nnoen ganger|nokre gonger\nto år siden|to år sidan\ntidlig|tidleg\nforrige uke|førre veke\nfortsatt|framleis\nhennes|hennar\nble|vart\nneste gang|neste gong\nen kveld|ein kveld\nom høsten|om hausten\nom sommeren|om sommaren\nmorgenen|morgonen`);
// aktiv | bygg | feilbrikker
const PASNN = R(`Kokken lagar maten.|Maten/blir/laga/av/kokken.|lages/lagast\nLæraren opnar døra.|Døra/blir/opna/av/læraren.|åpnes/opnast\nJenta kastar ballen.|Ballen/blir/kasta/av/jenta.|kastes/kastast\nMekanikaren reparerte bilen.|Bilen/vart/reparert/av/mekanikaren.|ble/blir\nLegen undersøkte guten.|Guten/vart/undersøkt/av/legen.|ble/blir\nNaboen klipte graset.|Graset/vart/klipt/av/naboen.|ble/blir\nBonden hentar mjølka.|Mjølka/blir/henta/av/bonden.|hentes/hentast\nPolitiet stoppa bilen.|Bilen/vart/stoppa/av/politiet.|ble/blir`).map(x => [x[0], x[1].split("/"), x[2].split("/")]);
ferdighet({
  id: "s9-nynorsk-4", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Nynorsk 4: passiv og eiendomsord", ikon: "vert", om: "Blir laga, boka mi og for to år sidan.",
  forklar: () => [
    { t: "**Passiv** lager vi med *blir* eller *vert* + partisipp: *Maten blir laga*. Presens på *-es*, som *lages*, finnes ikke på nynorsk.", f: setn(["Maten", X("lages", "blir laga"), "på kjøkkenet."]) },
    { t: "Etter **hjelpeverb** (*må, kan, skal, bør*) kan du bruke **-ast**: *Boka kan lånast.*", f: setn(["Boka", ["kan", "bla", "hjelpeverb"], ["lån{rod:ast}", "gronn"], "på biblioteket."]) },
    { t: "**Eiendomsord** står som regel *etter* substantivet, som da er i bestemt form: *boka mi, huset vårt, bilen hennar*.", f: F.tabell([["Kjønn", "Eksempel"], ["hankjønn", "bilen {bla:min}"], ["hunkjønn", "boka {rod:mi}"], ["intetkjønn", "huset {gronn:mitt}"], ["flertall", "bøkene {lilla:mine}"]]) },
    { t: "**S-genitiv** (*naboens hytte*) unngår vi. Skriv *hytta til naboen* eller *naboen si hytte*.", f: linjer([[X("naboens hytte", "hytta til naboen")], [X("husets tak", "taket på huset")]]) },
    { t: "**Tidsuttrykk** må du lære utenat. Her er de du får mest bruk for.", f: F.tabell([["Bokmål", "Nynorsk"], ["i morgen", "i morgon"], ["hver dag", "kvar dag"], ["for to år siden", "for to år sidan"], ["tirsdag, lørdag", "tysdag, laurdag"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (n <= 2 && t < .25) { const l = r.trekk(TIDO, 4); return { type: "par", sp: "Finn parene: bokmål og nynorsk.", par: l, hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell([["Bokmål", "Nynorsk"], ...l]) } }; }
    if (n >= 3 && t < .25) { const x = r.av(PASNN); return { type: "bygg", sp: `Gjør setningen passiv på nynorsk: **${x[0]}**`, svar: x[1], ekstra: x[2], skille: " ", hint: "*Blir* i nåtid, *vart* i fortid, og så partisippet.", losning: { t: x[1][1] === "blir" ? N4R.p : "Setningen står i preteritum. Da bruker vi **vart** (eller **blei**) + partisipp. *Ble* er bokmål, og *blir* er presens.", f: linjer([[x[0]], [[x[1].join(" "), "gronn"]]]) } }; }
    const x = r.av(NN4.filter(y => n > 2 || "eptv".includes(y[1])));
    return fyll1(r, n, [x[0], N4R[x[1]]], { sp: "Velg riktig nynorsk form.", rett: "Noe er ikke riktig nynorsk. Rett setningen.", hint: { p: "Passiv på nynorsk har to ord.", i: "Det står et hjelpeverb foran.", v: "Skjedde det før eller nå? Hva heter *ble* på nynorsk?", e: "Hvilket kjønn har substantivet, og er det entall eller flertall?", g: "Nynorsk unngår *-s* for å vise hvem som eier.", t: "Hvilket ord er bokmål?" }[x[1]] });
  },
  rask: r => { const x = r.av(TIDO); return { q: x[0], svar: x[1], feil: ulikt([x[0], ...andre(r, TIDO.map(y => y[1]), x[1], 2)], x[1]) }; }
});

/* ---------- Språkhistorie ---------- */
const HISTN = ["Norrøn tid", "Dansketida", "1800-tallet", "1900-tallet og nå"], HIST = R(`
Folk risset runer i stein og tre.|0|Runene ble brukt i vikingtid og middelalder, og noen steder enda lenger.\nSpråket på Island og i Norge var nesten likt.|0|Folk fra Norge bosatte seg på Island og tok språket med seg.\nDet latinske alfabetet kom med kristendommen.|0|Kirkens folk skrev på pergament med latinske bokstaver.\nSnorres kongesagaer ble skrevet ned.|0|Snorre Sturluson skrev på 1200-tallet.\nSubstantivene ble bøyd i fire kasus.|0|Norrønt hadde nominativ, akkusativ, dativ og genitiv, som islandsk har i dag.
Norge ble styrt fra København, og lovene ble skrevet på dansk.|1|Norge var i union med Danmark fram til 1814.\nHolberg fra Bergen skrev komedier på dansk.|1|Ludvig Holberg skrev på 1700-tallet, da dansk var skriftspråket.\nReformasjonen gjorde dansk til språket i kirken.|1|Reformasjonen kom på 1530-tallet, og Bibelen ble lest på dansk.\nDet norrøne skriftspråket gikk ut av bruk.|1|Etter svartedauden var det få igjen som kunne skrive norrønt, og dansk tok over.
Ivar Aasen reiste rundt og samlet dialekter.|2|Han begynte på den store reisen i 1842.\nKnud Knudsen ville fornorske dansken litt etter litt.|2|Han ville at skriften skulle ligne mer på norsk tale.\nLandsmål og dansk-norsk ble likestilt.|2|Det skjedde med jamstillingsvedtaket i 1885.\nNorge fikk sin egen grunnlov, men skrev fortsatt dansk.|2|Grunnloven kom i 1814.\nEn ny grammatikk over det norske folkespråket kom ut.|2|Aasen ga ut den første i 1848.
Skriftspråkene fikk navnene bokmål og nynorsk.|3|Stortinget vedtok navnene i 1929.\nEngelske ord strømmer inn gjennom data og musikk.|3|Særlig etter andre verdenskrig har engelsk påvirket norsk.\nMålet om å slå sammen de to skriftspråkene ble oppgitt.|3|Politikken for *samnorsk* ble avsluttet i 2002.\nSpråkloven slår fast at bokmål og nynorsk er likeverdige.|3|Loven trådte i kraft i 2022.`).map(x => [x[0], +x[1], x[2]]);
const AASEN = R(`Reiste rundt i landet og samlet ord og dialekter.|0|Aasen gikk og reiste over store deler av landet fra 1842.\nLaget landsmålet, som i dag heter nynorsk.|0|Landsmålet bygde på dialektene.\nVille bygge et nytt skriftspråk på dialektene.|0|Aasen lette etter det dialektene hadde felles.\nGa ut både grammatikk og ordbok over folkespråket.|0|Grammatikken kom i 1848 og ordboka i 1850.\nVokste opp på en liten gård på Sunnmøre.|0|Aasen var født i Ørsta i 1813.
Ville fornorske dansken gradvis.|1|Knudsen ville endre skriftspråket litt etter litt.\nEr blitt kalt bokmålets far.|1|Arbeidet hans førte fram mot dagens bokmål.\nTok utgangspunkt i talen til utdannede folk i byene.|1|Knudsen kalte det den landsgyldige uttalen.\nVar lærer og ville at skrivemåten skulle ligne på uttalen.|1|Knudsen så hvor vanskelig dansk skrift var for elevene.\nForeslo norske ord som kunne erstatte fremmedord.|1|Knudsen ga ut en stor ordbok med slike forslag.`).map(x => [x[0], +x[1], x[2]]);
const LAAN = R(`betale|0\narbeid|0\nspråk|0\nborger|0\nfrokost|0\nbukse|0\nkrig|0\nbegynne|0\nsnakke|0\nsmake|0\nsjåfør|1\nparaply|1\nbillett|1\nparfyme|1\ngarasje|1\nrestaurant|1\nsjalu|1\nbalkong|1\njobb|2\nstreik|2\nteip|2\nkeeper|2\npodkast|2\nstress|2\njogge|2\ntrikk|2`).map(x => [x[0], +x[1], ["Ordet kom fra **lavtysk** i middelalderen, da hansakjøpmennene handlet i Norge.", "Ordet kom fra **fransk**, som lenge var motespråket i Europa.", "Ordet kom fra **engelsk**, slik mange ord har gjort de siste 150 årene."][+x[1]]]);
const AAR = R(`1814|Norge får sin egen grunnlov\n1842|Ivar Aasen begynner å samle dialekter\n1885|Landsmål og dansk-norsk blir likestilt\n1929|Navnene bokmål og nynorsk blir vedtatt\n2002|Samnorsk er ikke lenger et mål\n2022|Språkloven trer i kraft`);
ferdighet({
  id: "s9-spraakhistorie", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Hvorfor har vi to skriftspråk?", ikon: "📜", om: "Fra runer til bokmål og nynorsk.",
  forklar: () => [
    { t: "For tusen år siden snakket folk her **norrønt**. De skrev med runer, og senere med latinske bokstaver. Islandsk ligner fortsatt mye på norrønt.", f: F.brikker(["ᚠ", "ᚢ", "ᚦ", "ᚬ", "ᚱ", "ᚴ"], { s: 30 }) },
    { t: "Etter svartedauden kom Norge i union med **Danmark**. Skriftspråket ble dansk, men folk fortsatte å snakke dialektene sine.", f: linjer([[["Skrift: dansk", "rod"], ["Tale: norske dialekter", "bla"]]]) },
    { t: "I **1814** ble unionen med Danmark brutt. Skulle Norge fortsette å skrive dansk? To menn hadde hvert sitt svar.", f: bokser([["Ivar Aasen (1813–1896)", "Lag et nytt skriftspråk av dialektene! Det ble landsmål, og så nynorsk.", "gronn"], ["Knud Knudsen (1812–1895)", "Gjør dansken norskere, litt etter litt! Det ble riksmål, og så bokmål.", "bla"]]) },
    { t: "I **1885** ble de to skriftspråkene likestilt. I **1929** fikk de navnene *bokmål* og *nynorsk*.", f: tidslinje([[6, "1814", "rod", "over"], [35, "1885", "gronn", "under"], [54, "1929", "bla", "over"]], { naa: 94 }) },
    { t: "Norsk har alltid **lånt ord**: *betale* og *språk* fra lavtysk, *paraply* fra fransk, *jobb* og *podkast* fra engelsk.", f: F.tabell([["Lavtysk", "Fransk", "Engelsk"], ["betale", "paraply", "jobb"], ["språk", "sjåfør", "teip"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (t < .3) return klass(r, n, HIST, HISTN, { sp: x => `Når passer dette?\n*${x}*`, finn: k => `Hva hører til **${["norrøn tid", "dansketida", "1800-tallet", "1900-tallet eller vår tid"][k]}**?`, sort: "Når skjedde det?", antall: 1, hint: "Norrøn tid er vikingtid og middelalder. Dansketida varte fram til 1814." });
    if (t < .55) return klass(r, n, AASEN, ["Ivar Aasen", "Knud Knudsen"], { sp: x => `Hvem passer dette til?\n*${x}*`, finn: k => `Hva passer til **${["Ivar Aasen", "Knud Knudsen"][k]}**?`, sort: "Aasen eller Knudsen?", hint: "Aasen arbeidet med dialektene, Knudsen med dansken." });
    if (t < .8) return klass(r, n, LAAN, ["Lavtysk", "Fransk", "Engelsk"], { sp: x => `Hvilket språk har norsk lånt ordet **${x}** fra?`, finn: k => `Hvilket ord er lånt fra **${["lavtysk", "fransk", "engelsk"][k]}**?`, sort: "Hvor kommer lånordene fra?", hint: "Hansakjøpmenn: handel og hverdag. Fransk: mote og finhet. Engelsk: sport, arbeid og teknikk." });
    const l = r.trekk(AAR, n < 3 ? 3 : 4).sort((a, b) => a[0] - b[0]), los = { t: "Slik kommer hendelsene etter hverandre:", f: F.tabell([["År", "Hendelse"], ...l]) };
    return r.sjanse(.5) ? { type: "rekke", sp: "Sett hendelsene i rekkefølge, den eldste først.", svar: l.map(x => x[1]), hint: "Begynn med grunnloven, hvis den er med.", losning: los } : { type: "par", sp: "Hvilket år hører til hendelsen?", par: l, hint: "Den tidligste hendelsen hører til det laveste årstallet.", losning: los };
  }
});

const SJD9 = ["Innledningen har en tydelig problemstilling", "Jeg har argumenter for begge sider", "Jeg veier argumentene mot hverandre", "Konklusjonen svarer på problemstillingen", "Språket er klart og saklig"], SJK9 = ["Jeg holder den samme synsvinkelen hele veien", "Teksten har et frampek eller et tilbakeblikk", "Jeg viser følelser gjennom handling og sansing", "Hver replikk har sin egen linje", "Slutten er ikke forklart i hjel"];
const FRI9 = R(`
d|**Drøft:** Bør elever få bruke kunstig intelligens i skolearbeidet?|Stadig flere elever bruker kunstig intelligens når de skriver. Er det en hjelp eller en snarvei?\\n\\nPå den ene siden kan verktøyet forklare et vanskelig emne på tre ulike måter, midt på natta om det trengs. Det kan være til stor hjelp for dem som ikke har noen å spørre hjemme.\\n\\nPå den andre siden lærer vi å tenke ved å formulere oss. Lar vi maskinen skrive, øver maskinen og ikke vi.\\n\\nForskjellen ligger altså i bruken. Å få en tilbakemelding er noe annet enn å få en ferdig tekst. Derfor bør skolen lære oss når verktøyet hjelper, og når det stjeler øvingen vår.
d|**Drøft:** Bør sekstenåringer få stemme ved valg?|Sekstenåringer kan jobbe og betale skatt, men ikke stemme. Er det rimelig?\\n\\nDet sterkeste argumentet for er at politikken angår oss. Skole, kollektivtrafikk og klima former hverdagen vår i mange år framover.\\n\\nSamtidig er 18 år grensen for å bli myndig. Man kan spørre om det er riktig å bestemme over landet før man bestemmer over seg selv.\\n\\nLikevel er ikke de to tingene helt like. Én stemme er liten makt, men den gir en vane. I 2011 og 2015 fikk sekstenåringer i noen kommuner prøve å stemme ved lokalvalget. Erfaringene derfra bør veie tyngre enn synsing når vi avgjør om aldersgrensen er klok eller bare gammel.
d|**Drøft:** Er sosiale medier mest til glede eller mest til skade for ungdom?|De fleste av oss åpner mobilen før vi åpner gardinene. Er det farlig?\\n\\nSosiale medier gjør det lett å holde kontakt. For en som er ensom på sitt eget sted, kan en gruppe på nettet bety alt.\\n\\nMen de samme kanalene stjeler søvn og viser oss et liv som er redigert. Det er lett å føle seg liten ved siden av andres beste øyeblikk.\\n\\nOm gleden eller skaden er størst, avhenger både av tid og av innhold. Å skrive med en venn er ikke det samme som å bla i to timer. Spørsmålet er derfor ikke bare om vi bruker dem, men hvordan.
d|**Drøft:** Bør kjøtt på skolens arrangementer byttes ut med vegetarmat?|Skal skolen servere pølser på 17. mai, eller er tida inne for noe nytt?\\n\\nKjøtt har som regel større klimaavtrykk enn grønnsaker. I tillegg kan vegetarmat spises av nesten alle, uansett religion og matvaner.\\n\\nPå den andre siden er mat også tradisjon. For mange er pølsa en del av dagen, og ingen liker å bli fortalt hva de skal spise.\\n\\nKanskje er ikke valget så hardt. Hvis vegetarmat er det vanlige og kjøtt er det man ber om, beholder alle friheten, og vanene kan endre seg av seg selv. Da blir det verken forbud eller tvang, bare et nytt førstevalg.
k|Skriv den **samme scenen to ganger**, fra to ulike personers synsvinkel.|Mannen i grå frakk sto altfor lenge ved kassa. Ida holdt hardere rundt pengeskrinet. Hånda hans forsvant inn i lomma. Nå, tenkte hun. Nå skjer det.\\n\\n*\\n\\nHan hadde øvd på det hele veien. Unnskyld, har dere lys til bursdagskake? Så enkelt. Men jenta bak kassa så så sint ut. Han grep etter lappen i lomma, den der kona hadde skrevet *åtte lys, blå*. Hendene hans skalv alltid nå for tida.\\n\\n– Unnskyld, begynte han.
k|Skriv en fortelling med minst ett **frampek**. Noe lite i starten skal bli viktig til slutt.|– Ta med fløyta, sa far.\\n\\n– Vi skal bare ut en time, sa Kaja og la den igjen på bordet.\\n\\nFjellet var varmt og stille. De fulgte røde merker, og så fulgte de en rev, og så fulgte de ingenting.\\n\\nTåka kom uten en lyd. Først ble trærne borte, så broren hennes.\\n\\n– Emil? ropte hun. Stemmen falt rett ned foran føttene hennes.\\n\\nHun lukket øynene og så kjøkkenbordet for seg. Koppene. Brødsmulene. Den lille, oransje fløyta.
k|Skriv en tekst der et **tilbakeblikk** forklarer hvorfor hovedpersonen handler som han eller hun gjør.|Aron bar alltid et ekstra par votter i sekken. Klassen lo av det.\\n\\nDe visste ikke om bussen som hadde stått fast på fjellet da han var seks. Om vinduene som frøs til. Om den fremmede dama som dro av seg vottene sine og tredde dem over hendene hans, uten et ord.\\n\\nNå sto den nye gutten ved porten og blåste på fingrene. Ingen hadde sagt noe til ham hele dagen. Aron åpnet sekken.
k|Skriv en tekst med en **jeg-forteller leseren ikke kan stole helt på**.|La meg si det med en gang: Jeg rørte ikke kaka.\\n\\nJa, jeg var på kjøkkenet. Alle kan gå på et kjøkken. Og smulene på genseren kom fra i går, det kan hvem som helst se.\\n\\nMor spurte hvorfor stolen sto inntil skapet. Det er et merkelig spørsmål. Stoler må jo stå et sted.\\n\\nHunden ser skyldig ut, synes jeg. Den gjemmer seg under sofaen. Der ligger forresten fatet også, hvis noen skulle lete.
k|Skriv en monolog der noen prøver å **overbevise seg selv** om noe.|Jeg gruer meg ikke. Ikke i det hele tatt. Det er bare en scene. Planker. Noen lamper. Folk sitter jo i stoler hver dag, det er ikke noe farlig med dem.\\n\\nOg jeg kan teksten. Jeg kan den i søvne. Jeg sa den til katten i går, og katten gikk ikke før halvveis.\\n\\nEr det så varmt her inne? Nei. Det er helt vanlig varmt.\\n\\nHvis jeg glemmer noe, sier jeg bare det neste. Det første ordet er. Det første ordet.\\n\\nJeg gruer meg ikke.`).map(x => ({ sp: x[1], eks: x[2].replace(/\\n/g, "\n"), min: x[0] === "d" ? 90 : 70, sjekk: x[0] === "d" ? SJD9 : /frampek/.test(x[1]) ? SJK9 : SJK9.map(y => /frampek/.test(y) ? "Jeg løser akkurat den utfordringen oppgaven gir" : y) }));
ferdighet({
  id: "s9-skriv", fag: "skriving", trinn: 9, kap: "Tekst", navn: "Skriv: drøfting eller fortelling", ikon: "✍️", om: "To måter å utforske noe på.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Her får du enten en **drøfting** eller en **kreativ** oppgave. Les bestillingen nøye. Hva blir du bedt om å gjøre?", f: bokser([["Drøft", "Se saken fra flere sider og vei dem mot hverandre", "bla"], ["Skriv en fortelling", "Lag personer, sted og et øyeblikk som betyr noe", "rosa"]]) },
    { t: "**Til drøftingen:** Lag to spalter, for og mot. Finn så ut hva som *veier tyngst*, og hvorfor.", f: visD(DROFT[4]) },
    { t: "**Til fortellingen:** Velg synsvinkel før du begynner. Skriv den første setningen tre ganger, og bruk den beste.", f: linjer([[["Hun var redd.", "graa", "1"]], [["Hun telte skrittene bak seg.", "bla", "2"]], [["Det var ett skritt for mye.", "gronn", "3"]]]) },
    { t: "Les teksten **høyt** når du er ferdig. Der du snubler, vil leseren også snuble.", f: boble("👂", "Hørtes det bra ut?") }
  ],
  oppgave: (n, r) => fri(r, n, FRI9)
});

/* ==================== 10. trinn ==================== */
const SJN = ["Artikkel", "Essay", "Kåseri"], SJF = ["bla", "lilla", "oransje"];
const SJANG = R(`
Gjør rede for et emne med fakta.|0\nHar ofte mellomtitler og et nøytralt språk.|0\nSkribenten holder seg selv i bakgrunnen.|0\nOppgir kildene opplysningene er hentet fra.|0\nSvarer så tydelig som mulig på problemstillingen.|0
Undrer seg over et spørsmål uten å måtte gi et sikkert svar.|1\nVeksler mellom egne erfaringer og store tanker.|1\nNavnet på sjangeren betyr «forsøk».|1\nEr både personlig og reflekterende.|1\nFølger gjerne tankene på omveier og vender tilbake til starten.|1
Er lett og humoristisk om noe hverdagslig.|2\nOverdriver gjerne, og ler av skribenten selv.|2\nHøres ut som om noen småprater med leseren.|2\nSlutter ofte med en pussig vri eller et poeng.|2\nGjør en bagatell til et stort drama for moro skyld.|2`).map(x => [x[0], +x[1], ["Artikkelen vil gi kunnskap. Den er saklig og bygger på kilder.", "Essayet er et tankeforsøk. Skribenten undrer seg sammen med leseren.", "Kåseriet vil underholde. Det tar noe lite og blåser det opp."][+x[1]]]);
const UTDR = R(`
Nordmenn kaster store mengder mat hvert år. Mye av den kunne vært spist.|0|Nøytral tone og en opplysning som kan sjekkes.\nKaffeplanten vokser best i varme områder med mye regn.|0|Nøytral tone og en opplysning som kan sjekkes.\nLydstyrke blir målt i desibel. Høy lyd over lang tid kan skade hørselen.|0|Setningene forklarer et fagbegrep saklig.\nFra 1960-tallet fikk stadig flere hjem egen telefon. Det endret måten folk holdt kontakt på.|0|Setningene viser årsak og følge uten personlige meninger.\nFlere undersøkelser viser at søvn påvirker konsentrasjonen.|0|Teksten viser til undersøkelser.
Hva er egentlig et hjem? Jeg har bodd i fem hus, men drømmer bare om ett av dem.|1|En egen erfaring leder til et stort spørsmål.\nNår blir man voksen? Kanskje er det et øyeblikk man først ser etterpå.|1|Teksten undrer seg og prøver ut et svar.\nBestefar kunne sitte stille i en time. Jeg klarer fire minutter. Hva har jeg mistet?|1|Et minne blir til ettertanke.\nJeg spiser et eple og tenker på hånda som plukket det. Hva skylder vi dem vi aldri møter?|1|Noe lite leder til et stort spørsmål om livet.\nKan man savne noe man aldri har hatt? Jeg tror det, men jeg vet ikke hvorfor.|1|Teksten undrer seg uten å gi et sikkert svar.
Min kamp mot dynetrekket begynte en tirsdag. Ved pause ledet dynetrekket 3–0.|2|En bagatell blir fortalt som en stor sportskamp.\nJeg har meldt meg inn på treningssenter. Kortet er det tyngste jeg har løftet så langt.|2|Skribenten ler av seg selv og overdriver.\nHvor blir det av sokkene? Jeg mistenker at vaskemaskinen driver butikk.|2|En hverdagslig ting får en morsom forklaring.\nNaboen klipper plenen klokka åtte på søndager. Han og gresset har tydeligvis noe uoppgjort.|2|Tonen er lett, og noe hverdagslig blir blåst opp.\nDet finnes to typer mennesker: de som leser bruksanvisningen, og de som har tre skruer til overs.|2|Teksten spøker med noe alle kjenner igjen.`).map(x => [x[0], +x[1], x[2]]);
ferdighet({
  id: "s10-sjangrer", fag: "skriving", trinn: 10, kap: "Tekst", navn: "Artikkel, essay og kåseri", ikon: "🎭", om: "Samme emne, tre måter å skrive på.",
  forklar: () => [
    { t: "Sakprosa er ikke bare én ting. Tre sjangrer du bør kjenne, er **artikkel**, **essay** og **kåseri**. Forskjellen ligger i *hva teksten vil*.", f: bokser([["Artikkel", "vil forklare", "bla"], ["Essay", "vil undre seg", "lilla"], ["Kåseri", "vil underholde", "oransje"]]) },
    { t: "**Artikkelen** er saklig, har kilder og ofte mellomtitler. Skribenten er usynlig.", f: bokser([["Artikkel om søvn", "Ungdom trenger rundt åtte til ti timer søvn i døgnet.", "bla"]]) },
    { t: "**Essayet** er et *forsøk* (av fransk *essai*). Skribenten går fra noe lite og eget til noe stort og felles.", f: bokser([["Essay om søvn", "Hvor er jeg når jeg sover? Broren min sier at jeg snakker. Hvem er det som svarer?", "lilla"]]) },
    { t: "**Kåseriet** tar noe hverdagslig og gjør det morsomt. Overdrivelse og selvironi er viktige verktøy.", f: bokser([["Kåseri om søvn", "Vekkerklokka og jeg har et anstrengt forhold. Den begynner alltid.", "oransje"]]) },
    { t: "**Vanlig feil:** å skrive et essay som en argumenterende tekst. Essayet skal ikke vinne en diskusjon. Det skal få leseren til å tenke videre.", f: linjer([[X("Derfor har jeg rett.", "Kanskje er det nettopp derfor vi drømmer?")]]) }
  ],
  oppgave: (n, r) => r.sjanse(n < 3 ? .6 : .4)
    ? klass(r, n, SJANG, SJN, { sp: x => `Hvilken sjanger passer dette til?\n*${x}*`, finn: k => `Hva kjennetegner **${["artikkelen", "essayet", "kåseriet"][k]}**?`, sort: "Hvilken sjanger hører kjennetegnet til?", hint: "Vil teksten forklare, undre seg eller underholde?" })
    : klass(r, n, UTDR, SJN, { sp: x => `Hvilken sjanger er dette utdraget fra?\n*${x}*`, finn: k => `Hvilket utdrag er fra **${["en artikkel", "et essay", "et kåseri"][k]}**?`, kort: n < 5, hint: "Kjenn på tonen: saklig, undrende eller spøkefull?" })
});

/* ---------- Tolkning ----------  tekst | påstand | bevis | forklaring | gjenfortelling | uten grunnlag */
const TOLKN = ["Påstand", "Bevis", "Forklaring"], TOLK = R(`
Far dekket på til tre, slik han alltid hadde gjort. Så tok han bort den ene tallerkenen og ble stående med den i hendene.|Teksten handler om savn.|Faren «ble stående med den i hendene».|At han ikke setter fra seg tallerkenen, viser at han ikke er klar til å gi slipp.|Faren dekker på bordet og tar bort en tallerken.|Faren er dårlig til å dekke på.
Byen har tusen vinduer,/og ingen ser ut./Jeg vinker likevel.|Diktet handler om å være ensom blant mange.|Byen har «tusen vinduer», men «ingen ser ut».|Kontrasten mellom alle vinduene og ingen som ser, gjør ensomheten tydelig.|Byen har mange vinduer, og noen vinker.|Dikteren liker ikke vinduer.
Hun lo høyest av alle. Så satte hun seg på bussen og tørket av seg smilet med ermet.|Hovedpersonen skjuler hvordan hun egentlig har det.|Hun «tørket av seg smilet med ermet».|Smilet blir beskrevet som noe som kan tørkes bort. Da skjønner vi at det ikke var ekte.|En jente ler og tar bussen hjem.|Hun er glad hele dagen.
Trærne ble hogd på en mandag. På tirsdag kom fuglene likevel og satte seg i lufta.|Teksten viser at noe er tapt for alltid.|Fuglene «satte seg i lufta».|Bildet er umulig. Derfor kjenner vi tomrommet etter trærne sterkere enn om det ble forklart.|Trærne blir hogd, og fuglene kommer dagen etter.|Forfatteren kan lite om fugler.
Moren min sa alltid at døra var åpen. Hun sa ikke at hun satt våken bak den.|Moren viser kjærlighet uten å si det høyt.|Hun «satt våken bak den».|Det hun lar være å si, viser at hun er redd for barnet sitt, men ikke vil binde det.|Moren sier at døra er åpen.|Moren glemte å låse døra.
Soldaten fikk en medalje. Han brukte den til å holde vinduet oppe.|Teksten er kritisk til krig og ære.|Medaljen blir brukt «til å holde vinduet oppe».|Når medaljen bare er en ting å støtte vinduet med, forstår vi at æren ikke betyr noe for ham.|En soldat får en medalje og setter den i vinduet.|Teksten handler om et ødelagt vindu.
Elva bryr seg ikke om grensen./Den drikker av begge land.|Diktet sier at grenser er noe mennesker har funnet på.|Elva «drikker av begge land».|Elva er besjelet og behandler landene likt. Da virker grensen mellom dem meningsløs.|En elv renner mellom to land.|Elva er forurenset.
Klokka på veggen hadde stoppet på ti over fire. Ingen i huset ville være den som trakk den opp igjen.|Familien har stivnet i noe som har hendt.|«Ingen i huset ville være den som trakk den opp igjen.»|Klokka blir et symbol: Så lenge den står stille, slipper de å gå videre.|Klokka har stoppet, og ingen trekker den opp.|Familien trenger en ny klokke.`).map((x, i) => [x[0].replace(/\//g, "\n"), ...x.slice(1), ["Tallerkenen", "Vinduene", "Smilet", "Fuglene", "Døra", "Medaljen", "Elva", "Klokka"][i]]);
const visT = x => bokser([["Påstand", x[1], "rosa"], ["Bevis", x[2], "bla"], ["Forklaring", x[3], "gronn"]]);
ferdighet({
  id: "s10-tolkning", fag: "skriving", trinn: 10, kap: "Tekst", navn: "Skriv en tolkning", ikon: "🔎", om: "Påstand, bevis og forklaring.", faa: 8, antall: 3,
  forklar: () => [
    { t: "Å **tolke** er å forklare hva en tekst kan *bety*, ikke bare hva som *skjer*. Det siste er gjenfortelling.", f: bokser([["Teksten", TOLK[0][0], "graa"], ["Gjenfortelling ✘", TOLK[0][4], "rod"], ["Tolkning ✔", TOLK[0][1], "gronn"]]) },
    { t: "Et godt tolkningsavsnitt har tre deler: {rosa:påstand}, {bla:bevis} og {gronn:forklaring}.", f: visT(TOLK[0]) },
    { t: "{bla:Beviset} er noe du kan peke på i teksten: et sitat, et bilde eller en handling. Sitatet skal være kort og ha hermetegn.", f: linjer([["Faren", ["«ble stående med den i hendene»", "bla", "bevis"], "."]]) },
    { t: "{gronn:Forklaringen} er den viktigste delen. Den sier *hvordan* beviset støtter påstanden. Bruk *viser at, tyder på, gjør at leseren*.", f: F.brikker(["viser at", "tyder på"], { farger: ["gronn", "gronn"], s: 24 }) },
    { t: "**Vanlig feil:** å slenge inn et sitat og gå videre. Spør alltid: *Ja vel, og hva så?* Svaret er forklaringen.", f: boble("🤔", "Ja vel, og hva så?") }
  ],
  oppgave(n, r) {
    const x = r.av(TOLK), los = { t: "Slik henger avsnittet sammen:", f: visT(x) }, a = r.trekk(TOLK.filter(y => y !== x), 2), k = r.hel(0, 2);
    const tolk = V("Hva er en **tolkning** av teksten, og ikke bare en gjenfortelling?", x[1], [x[4], x[5]], [{ t: `*${x[4]}* forteller bare hva som skjer. *${x[5]}* har ikke støtte i teksten.` }], { hvis: { [x[4]]: "Dette er en gjenfortelling av det som skjer.", [x[5]]: "Dette finnes det ikke støtte for i teksten." }, hint: "En tolkning sier hva teksten kan bety." });
    const del = V(`Hvilken del av et tolkningsavsnitt er dette?\n*${x[k + 1]}*`, TOLKN[k], ulikt(TOLKN, TOLKN[k]), los, { valg: TOLKN, hint: "Sier den hva teksten betyr, peker den på noe i teksten, eller sier den hvordan det henger sammen?" });
    const bevis = V(`Påstand: *${x[1]}*\nHvilket **bevis** støtter påstanden best?`, x[2], [x[4], a[0][3]], los, { hint: "Et bevis er noe du kan peke på i teksten, gjerne et sitat." });
    const fork = V(`Påstand: *${x[1]}*\nBevis: *${x[2]}*\nHvilken setning er den beste **forklaringen**?`, x[3], ["Dette sitatet er veldig bra skrevet.", x[4], a[1][3]], los, { hint: "Hvordan støtter beviset påstanden?" });
    const rekke = { type: "rekke", sp: "Sett setningene i rekkefølge til et godt tolkningsavsnitt.", svar: x.slice(1, 4), hint: "Påstand først, så bevis, så forklaring.", losning: los };
    return { passasje: { tittel: x[6], tekst: x[0] }, deler: [tolk, bevis, n < 3 ? del : fork, ...(n > 4 ? [rekke] : [])] };
  }
});

/* ---------- Setningsbygning ---------- */
const SNAVN = ["Én helsetning", "To helsetninger", "Helsetning med leddsetning"], SBYGG = R(`
Bussen kom for sent i dag.|0|Det er ett verbal og ingen leddsetning.\nEtter den lange turen sovnet alle i bilen.|0|*Etter den lange turen* har ikke noe verbal, så det er ingen leddsetning.\nDen gamle mannen ved vinduet leste avisa.|0|Subjektet er langt, men det er bare én setning.\nPå bordet lå et brev uten avsender.|0|Det er ett verbal: *lå*.\nHun har alltid likt regnvær.|0|*har likt* er ett sammensatt verbal.
Bussen kom, og vi gikk om bord.|1|*og* binder sammen to setninger som kan stå alene.\nJeg ville hjelpe, men jeg kom for sent.|1|*men* binder sammen to setninger som kan stå alene.\nVi kan gå nå, eller vi kan vente på de andre.|1|*eller* binder sammen to setninger som kan stå alene.\nHan smilte, for han hadde fått gode nyheter.|1|*for* er en konjunksjon og binder sammen to helsetninger.\nSola gikk ned, og lysene ble tent.|1|*og* binder sammen to setninger som kan stå alene.
Vi ble inne fordi det regnet.|2|*fordi det regnet* er en leddsetning.\nDa bussen kom, gikk vi om bord.|2|*Da bussen kom* er en leddsetning.\nHun sa at hun ville hjelpe.|2|*at hun ville hjelpe* er en leddsetning.\nBoka som lå på bordet, var min.|2|*som lå på bordet* er en leddsetning.\nSelv om han var trøtt, leste han ferdig.|2|*Selv om han var trøtt* er en leddsetning.`).map(x => [x[0], +x[1], x[2]]);
const SLAA = R(`
Det regnet. Vi gikk på tur.|en motsetning|Selv om det regnet, gikk vi på tur.|Fordi det regnet, gikk vi på tur.|Mens det regnet, gikk vi på tur.
Hun var syk. Hun ble hjemme.|en årsak|Hun ble hjemme fordi hun var syk.|Selv om hun var syk, ble hun hjemme.|Hun ble syk fordi hun var hjemme.
Vi spiste. Telefonen ringte.|at det skjer samtidig|Mens vi spiste, ringte telefonen.|Fordi vi spiste, ringte telefonen.|Før vi spiste, ringte telefonen.
Katten er gammel. Den fanger fortsatt mus.|en motsetning|Katten er gammel, men den fanger fortsatt mus.|Katten er gammel, for den fanger fortsatt mus.|Siden katten er gammel, fanger den fortsatt mus.
Filmen var slutt. Vi gikk hjem.|rekkefølgen i tid|Da filmen var slutt, gikk vi hjem.|Selv om filmen var slutt, gikk vi hjem.|Før filmen var slutt, gikk vi hjem.
Veien var glatt. Bilen skled.|en årsak|Bilen skled fordi veien var glatt.|Veien var glatt fordi bilen skled.|Bilen skled selv om veien var glatt.
Han trente hele vinteren. Han tapte løpet.|en motsetning|Han trente hele vinteren, men tapte likevel løpet.|Han trente hele vinteren, så derfor tapte han løpet.|Han tapte løpet fordi han trente hele vinteren.
Strømmen gikk. Vi tente lys.|en årsak|Vi tente lys fordi strømmen gikk.|Strømmen gikk fordi vi tente lys.|Vi tente lys selv om strømmen gikk.
Boka er kort. Den er vanskelig å lese.|en motsetning|Boka er kort, men vanskelig å lese.|Boka er vanskelig å lese fordi den er kort.|Boka er kort, så den er vanskelig å lese.
Hun fant nøkkelen. Hun låste opp.|rekkefølgen i tid|Da hun fant nøkkelen, låste hun opp.|Hun låste opp før hun fant nøkkelen.|Hun låste opp selv om hun fant nøkkelen.`);
const RELA = R(`Mannen|bor i nummer fem|er hundre år|Han\nJenta|vant løpet|går i klassen min|Hun\nBrevet|kom i dag|er fra tante|Det\nBussen|går klokka ni|er alltid full|Den\nHuset|ligger ved elva|skal rives|Det\nHunden|bjeffer om natta|bor i nabohuset|Den\nBoka|ligger på bordet|er min|Den\nLæreren|underviser i musikk|spiller trompet|Han\nKafeen|åpnet i går|har gratis kaffe|Den\nTreet|falt i stormen|var to hundre år gammelt|Det\nGutten|sitter ved vinduet|heter Omar|Han\nFilmen|handler om havet|varer i tre timer|Den`).map(([a, b, c, p]) => ({ a, b, c, to: `${a} ${c}. ${p} ${b}.`, s: `${a} som ${b}, ${c}.` }));
const RYTME = R(`
Snøen falt hele natta. Da vi våknet, var bilen borte under et hvitt teppe. Stille. Bare skiltet på taket stakk opp.|Snøen falt om natta. Vi våknet om morgenen. Vi så ut. Vi så ikke bilen. Vi så et teppe.|Snøen falt hele natta og da vi våknet og så ut så var bilen borte og alt var hvitt og det var stille og skiltet stakk opp.
Jeg leste brevet to ganger. Så brettet jeg det sammen, la det i lomma og gikk ut uten jakke. Ingen spurte.|Jeg leste brevet. Jeg brettet brevet. Jeg la brevet i lomma. Jeg gikk ut. Jeg tok ikke jakke.|Jeg leste brevet to ganger og så brettet jeg det og så la jeg det i lomma og så gikk jeg ut og jeg hadde ikke jakke på meg.
Torget var tomt. Der bodene hadde stått, lå det igjen noen appelsinskall og en enslig vott, og vinden lekte med begge deler.|Torget var tomt. Bodene var borte. Det lå appelsinskall der. Det lå en vott der. Det blåste.|Torget var tomt fordi bodene var borte og der de hadde stått lå det appelsinskall og en vott og det blåste så de flyttet på seg.
Keeperen sto helt rolig. Mens hele stadion holdt pusten, tok hun ett skritt til venstre og smilte. Så kom skuddet.|Keeperen sto rolig. Alle holdt pusten. Hun tok et skritt. Hun smilte. Skuddet kom.|Keeperen sto helt rolig og alle holdt pusten og hun tok et skritt til venstre og smilte og så kom skuddet og alle så på henne.`);
ferdighet({
  id: "s10-setningsbygning", fag: "skriving", trinn: 10, kap: "Grammatikk", navn: "Setninger med variasjon", ikon: "🎼", om: "Korte og lange setninger gir teksten rytme.",
  forklar: () => [
    { t: "En tekst med bare korte setninger hakker. En tekst med bare lange setninger mister leseren. God rytme får du når du **blander**.", f: linjer([[["Stille.", "rod", "kort"], ["Bare skiltet på taket stakk opp.", "bla", "lengre"], ["Så kom vinden.", "rod", "kort"]]]) },
    { t: "Du kan binde sammen på to måter. **Sideordning:** to like viktige helsetninger med *og, men, eller, for, så*. **Underordning:** den ene blir en leddsetning med *fordi, selv om, da, som*.", f: linjer([[["Det regnet", "bla"], [", men", "rosa"], ["vi gikk", "bla"]], [["Selv om det regnet", "oransje"], K, ["gikk vi", "bla"]]], { p: 1 }) },
    { t: "**Underordning viser hva som er viktigst.** Det viktigste står i helsetningen, resten i leddsetningen.", f: setn([["Selv om han var trøtt", "graa", "bakgrunn"], K, ["leste han ferdig", "rod", "hovedsaken"], "."]) },
    { t: "Med **som** kan du bake en opplysning inn i setningen. Husk kommaet etter leddsetningen.", f: linjer([["Mannen er hundre år. Han bor i nummer fem."], ["Mannen", ["som bor i nummer fem", "oransje"], K, "er hundre år."]], { p: 1 }) },
    { t: "**Varier starten.** Begynner fem setninger på rad med *Jeg* eller *Så*? Flytt et tidsuttrykk eller en leddsetning fram.", f: linjer([[X("Jeg så en rev da jeg kom hjem.", "Da jeg kom hjem, så jeg en rev.")]]) }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (t < (n < 3 ? .4 : .22)) return klass(r, n, SBYGG, SNAVN, { sp: x => `Hvordan er setningen bygd?\n*${x}*`, finn: k => `Hva er **${["bare én helsetning", "to helsetninger bundet sammen", "en helsetning med en leddsetning inni"][k]}**?`, sort: "Hvordan er setningene bygd?", hint: "Tell verbalene, og se etter ord som *og, men* eller *fordi, da, som*." });
    if (t < .58) { const x = r.av(SLAA); return V(`Slå sammen setningene så de viser **${x[1]}**.\n*${x[0]}*`, x[2], [x[3], x[4]], { t: `Setningen skal vise ${x[1]}: **${x[2]}**` }, { hint: "Hva skjer med meningen når du bytter bindeord?" }); }
    if (t < .7) { const x = r.av(RYTME); return V("Hvilket avsnitt har best **rytme**?", x[0], [x[1], x[2]], "Avsnittet blander korte og lange setninger og begynner dem på ulike måter. Den korteste setningen får ekstra trykk.", { hvis: { [x[1]]: "Alle setningene er like korte. Da hakker teksten.", [x[2]]: "Alt henger sammen i én lang rekke med *og*. Da mister leseren pusten." }, hint: "Les dem høyt inni deg." }); }
    if (n >= 3 && t < .86 || n > 4) { const x = r.av(RELA); return { type: "tekst", sp: `Slå sammen til én setning med **som**. Begynn med *${x.a} som …*\n*${x.to}*`, svar: [x.s, x.s.replace(" som ", ", som ")], noye: true, tegn: [","], hint: "Husk komma etter leddsetningen.", losning: { t: "Opplysningen blir en leddsetning med *som*, og kommaet står etter den.", f: setn([x.a, [`som ${x.b}`, "oransje", "leddsetning"], K, x.c + "."]) } }; }
    const x = r.av(LEDDS); return { type: "tekst", sp: `Varier starten: Begynn med leddsetningen.\n*${x.bak}*`, svar: x.s, noye: true, tegn: [","], hint: `Begynn med *${x.sub}*, og husk komma etter leddsetningen.`, losning: lsLos(x) };
  }
});

/* ---------- Rett en hel tekst ----------  {feil|rett|hvorfor}, én setning per linje i hver tekst */
const RETT = `
Fjellturen
{Når|Da|Det skjedde én gang i fortida: *da*.} vi våknet på lørdag, skinte sola.
Far hadde {alerede|allerede|*allerede* har to l-er.} pakket sekken.
Vi bestemte oss for {og|å|Et verb i infinitiv kommer rett etter: *å gå*.} gå til toppen av fjellet.
Etter to timer {kunde|kunne|*kunne* har to n-er og ingen d.} vi se hele fjorden.
Utsikten var så {flot|flott|Kort vokal gir dobbel konsonant: *flott*.} at ingen sa et ord.
Klassefesten
Hele klassen gledet seg til {og|å|Et verb i infinitiv kommer rett etter: *å feste*.} feste.
Noen hadde bakt kake, og {andere|andre|Ordet skrives *andre*.} hadde med brus.
{Desverre|Dessverre|*dessverre* har dobbel s.} gikk musikkanlegget i stykker.
Vi sang i stedet, og det ble en {morsommt|morsom|*kveld* er hankjønn, så adjektivet får ingen *-t*.} kveld.
Neste gang må vi huske {og|å|Et verb i infinitiv kommer rett etter: *å leie*.} leie høyttalere.
Hunden
{Vis|Hvis|*hvis* med h er en betingelse. *vis* betyr klok eller måte.} du vil ha hund, må du tenke deg om.
En valp trenger mye tid, og den må gå tur hver dag.
Den kommer til å bite i {møbblene|møblene|*møblene* har én b.}.
Det er {viktigt|viktig|Adjektiv på *-ig* får aldri *-t*.} å være tålmodig.
Til gjengjeld får du en venn som {aldrig|aldri|*aldri* har ingen g til slutt.} svikter deg.
Skoleavisa
Redaksjonen har {hvert|vært|*vært* kommer av *være*. *hvert* betyr hver enkelt.} på jakt etter nyheter.
Vi {intervjudde|intervjuet|*intervjue* får *-et* i fortid: *intervjuet*.} rektor om det nye biblioteket.
Hun fortalte at byggingen allerede er i gang.
Alle elevene får være med på å velge {farvene|fargene|Ordet skrives med g: *farge*.}.
Vi er {nysgjerige|nysgjerrige|*nysgjerrig* har to r-er.} på hvordan det blir.
Flyttingen
Da jeg var ti, flyttet vi til en {annet|annen|*by* er hankjønn: *en annen by*.} by.
Jeg {kjendte|kjente|*kjente* skrives uten d.} ingen, og alle så på meg.
Den første uka {sat|satt|Preteritum av *sitte* er *satt*, med to t-er.} jeg alene i kantina.
Så kom en jente bort og {spurde|spurte|*spurte* er bokmål. *spurde* er nynorsk.} om jeg spilte sjakk.
I dag er vi bestevenner, og jeg har glemt hvorfor jeg var {red|redd|*redd* har to d-er.}.
Været
I går {blåser|blåste|*I går* viser at det skal være preteritum.} det så kraftig at to trær falt.
Skolen vår hadde ingen strøm før klokka tolv.
Vi måtte {site|sitte|*sitte* skrives med to t-er.} med jakkene på.
Læreren leste høyt mens det {tordenet|tordnet|Preteritum av *tordne* er *tordnet*.} utenfor.
Det var den beste timen {idag|i dag|*i dag* skrives i to ord.}, sa hun.
Sommerjobben
I sommer har jeg {jobbt|jobbet|*jobbe* får *-et*: *har jobbet*.} på et gartneri.
Jeg vannet blomster og {selgte|solgte|*selge* bøyes *selger – solgte – har solgt*.} jordbær.
Noen kunder {va|var|Preteritum av *være* er *var*.} sure, men de fleste smilte.
Jeg lærte {og|å|Et verb i infinitiv kommer rett etter: *å gi*.} gi igjen riktig med penger.
Neste sommer skal jeg {søkke|søke|Lang vokal gir enkel konsonant: *søke*.} på jobben igjen.
Teateret
Vi fikk se et {interresant|interessant|*interessant* har én r og to s-er.} stykke i går.
Hovedpersonen {lå|la|*legge* bøyes *la* i fortid. Hun plasserte brevet.} brevet i en skuff og låste den.
Ingen {viste|visste|*visste* kommer av *vite* og har to s-er.} at naboen så alt.
Til slutt måtte hun {velje|velge|*velge* er bokmål. *velje* er nynorsk.} mellom to dårlige løsninger.
Jeg tenkte på stykket hele kvelden {efterpå|etterpå|Ordet skrives med to t-er: *etter*.}.
Kjøkkenet
Bestemoren min lager verdens {bedste|beste|*beste* skrives uten d.} suppe.
Hun bruker {altid|alltid|*alltid* har to l-er.} friske urter fra hagen.
Først må løken {stekkes|stekes|Lang vokal gir enkel konsonant: *steke*.} i smør.
Deretter skal suppa stå og {kåke|koke|Ordet skrives med o: *koke*.} i en time.
Det lukter så godt at naboene {komer|kommer|*kommer* har to m-er.} på besøk.
Museet
På lørdag var vi på et museum om {sjøfardt|sjøfart|*fart* skrives uten d.}.
Der sto en båt som var bygd for {hunder|hundre|Tallet heter *hundre*.} år siden.
Vi fikk {låv|lov|*lov* skrives med o.} til å knytte ulike knuter.
En gammel sjømann fortalte om livet {ombord|om bord|*om bord* skrives i to ord.}.
Han hadde {opplevt|opplevd|*oppleve* bøyes *opplevde – har opplevd*.} tre stormer.`.trim().split("\n").reduce((l, x) => (/[.!?]$/.test(x) ? l[l.length - 1].s.push(x) : l.push({ t: x, s: [] }), l), []);
const FEILRE = /\{([^|]+)\|([^|]+)\|([^}]+)\}/g, rTil = (s, f) => s.replace(FEILRE, f), rRett = s => rTil(s, "$2"), rFeil = s => rTil(s, "$1"), rLos = s => [...s.matchAll(FEILRE)].map(m => ({ t: `*${m[1]}* skal være **${m[2]}**. ${m[3]}` }));
ferdighet({
  id: "s10-rett-tekst", fag: "skriving", trinn: 10, kap: "Rettskriving", navn: "Rett en hel tekst", ikon: "🩺", om: "Finn feilene før leseren gjør det.", antall: 6, faa: 12,
  forklar: () => [
    { t: "Alle gjør feil når de skriver. De flinke **finner dem igjen** etterpå. Da trenger du en plan.", f: bokser([["1. Pause", "Legg teksten bort i noen minutter", "graa"], ["2. Innhold", "Henger alt sammen?", "bla"], ["3. Språk", "Én feiltype om gangen", "gronn"]]) },
    { t: "**Let etter én ting om gangen:** først punktum og komma, så *og/å*, så *da/når*, så dobbeltkonsonant.", f: F.brikker([". ,", "og/å", "da/når", "ll/l"], { s: 23 }) },
    { t: "**Les baklengs,** setning for setning. Da leser du det som *står* der, ikke det du *tror* står der.", f: setn([["setning 3", "bla"], "→", ["setning 2", "bla"], "→", ["setning 1", "bla"]]) },
    { t: "**Vanlige syndere:** *dessverre, interessant, allerede, alltid, nysgjerrig, i dag, vært/hvert, viste/visste*.", f: linjer([[X("desverre", "dessverre")], [X("interresant", "interessant")], [X("nysgjerig", "nysgjerrig")]]) },
    { t: "Er du i tvil om et ord, så **slå det opp**. Stavekontrollen finner ikke alt: *viste* og *visste* er begge riktige ord.", f: setn(["Ingen", X("viste", "visste"), "svaret."]) }
  ],
  oppgave(n, r) {
    const x = r.av(RETT), i = r.hel(0, 5 - Math.min(n + 1, 5)), del = x.s.slice(i, i + Math.min(n + 1, 5)), alle = rLos(del.join(" ")), t = r.tall();
    if (n < 3 && t < .4) return { type: "fyll", sp: `**${x.t}**\nVelg de riktige ordene.`, tekst: rTil(del.join(" "), "[$2|$1]"), hint: "Si ordene høyt, og tenk på reglene du kan.", losning: alle };
    if (t < .62) return { type: "merk", sp: `**${x.t}**\nTrykk på ${alle.length === 1 ? "feilen" : `de ${["", "", "to", "tre", "fire", "fem", "seks"][alle.length]} skrivefeilene`} i teksten.`, tekst: rTil(del.join(" "), "[$1]"), hint: "Les sakte, ett ord om gangen.", losning: alle };
    const s = r.av(x.s.filter(y => /\{/.test(y))); return { type: "tekst", sp: "Rett skrivefeilen i setningen.", start: rFeil(s), svar: rRett(s), noye: true, hint: "Det er ett ord som er feil.", losning: rLos(s) };
  }
});

/* ---------- Nynorsk 5: hele tekster ----------  tittel, og så bokmål | nynorsk med [nynorsk|bokmål] */
const NNT = `
Båten til bestefar
Bestefar har en gammel båt.|Bestefar har [ein|en] [gammal|gammel] båt.
Han fikk båten for mange år siden.|Han [fekk|fikk] båten for mange år [sidan|siden].
Hver sommer reiser vi ut på fjorden.|[Kvar|Hver] [sommar|sommer] reiser vi ut på fjorden.
Jeg vil alltid være med.|[Eg|Jeg] vil alltid [vere|være] med.
Han forteller hvordan livet var før.|Han [fortel|forteller] [korleis|hvordan] livet var før.
Ny i klassen
Jenta som begynte i går, heter Nora.|Jenta som byrja i går, [heiter|heter] Nora.
Hun kommer fra en liten by i nord.|[Ho|Hun] [kjem|kommer] [frå|fra] [ein|en] liten by i nord.
Jeg spurte om hun ville være med meg.|[Eg|Jeg] [spurde|spurte] om [ho|hun] ville [vere|være] med meg.
Hun fortalte at hun ikke kjente noen her.|[Ho|Hun] [fortalde|fortalte] at [ho|hun] [ikkje|ikke] kjende [nokon|noen] her.
Etterpå gikk vi hjem sammen.|Etterpå [gjekk|gikk] vi [heim|hjem] [saman|sammen].
Stormen
Om natta kom det en kraftig storm.|Om natta kom det [ein|en] kraftig storm.
Vinduene ristet, og huset knaket.|[Vindauga|Vinduene] [rista|ristet], og huset [knaka|knaket].
Vi hørte at noe falt ned på taket.|Vi [høyrde|hørte] at [noko|noe] [fall|falt] ned på taket.
Ingen av oss fikk sove.|Ingen av oss [fekk|fikk] sove.
Neste morgen var hele veien full av trær.|Neste [morgon|morgen] var [heile|hele] [vegen|veien] full av [tre|trær].
Hvorfor lese?
Mange sier at de ikke har tid til å lese.|Mange [seier|sier] at [dei|de] [ikkje|ikke] har tid til å lese.
Men ei bok kan være det beste du gjør for deg selv.|Men ei bok kan [vere|være] det beste du [gjer|gjør] for deg [sjølv|selv].
Du lærer nye ord og møter mennesker fra andre tider.|Du lærer nye ord og møter [menneske|mennesker] [frå|fra] andre tider.
Når boka er slutt, ser du verden på en annen måte.|Når boka er slutt, ser du verda på [ein|en] [annan|annen] måte.
Derfor leser jeg litt hver kveld.|Derfor [les|leser] [eg|jeg] litt [kvar|hver] kveld.
Turen til toppen
I helga gikk vi til toppen av fjellet.|I helga [gjekk|gikk] vi til toppen av fjellet.
Det var tungt, men vi ga ikke opp.|Det var tungt, men vi [gav|ga] [ikkje|ikke] opp.
Høyt oppe så vi en stor fugl.|[Høgt|Høyt] oppe [såg|så] vi [ein|en] stor fugl.
Fuglen fløy sakte over hodene våre.|Fuglen [flaug|fløy] sakte over [hovuda|hodene] våre.
Det glemmer jeg aldri.|Det [gløymer|glemmer] [eg|jeg] aldri.
På kjøkkenet
Søsteren min elsker å lage mat.|[Søstera|Søsteren] [mi|min] [elskar|elsker] å lage mat.
Hver lørdag kjøper hun fisk på torget.|[Kvar|Hver] [laurdag|lørdag] kjøper [ho|hun] fisk på torget.
Etterpå steker hun poteter i mye smør.|Etterpå [steikjer|steker] [ho|hun] poteter i [mykje|mye] smør.
Hun sier at maten må spises varm.|[Ho|Hun] [seier|sier] at maten må [etast|spises] varm.
Ingen i familien er uenig.|Ingen i familien er [ueinig|uenig].
Framtida
Hva vil du bli når du blir voksen?|[Kva|Hva] vil du bli når du blir [vaksen|voksen]?
Det spørsmålet har jeg aldri likt.|Det spørsmålet har [eg|jeg] aldri likt.
Jeg vet jo ikke hvem jeg er.|[Eg|Jeg] [veit|vet] jo [ikkje|ikke] [kven|hvem] [eg|jeg] er.
Kanskje jobber jeg med noe som ikke finnes i dag.|Kanskje [jobbar|jobber] [eg|jeg] med [noko|noe] som [ikkje|ikke] [finst|finnes] i dag.
Det synes jeg er en fin tanke.|Det [synest|synes] [eg|jeg] er [ein|en] fin tanke.`.trim().split("\n").reduce((l, x) => { const [b, n] = x.split(/\|(?![^[\]]*\])/); n ? l[l.length - 1].s.push({ b, n }) : l.push({ t: b, s: [] }); return l; }, []);
const NNPAR = NNT.flatMap(x => x.s), nnBytt = (s, i) => { let k = -1; return s.replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, a, b) => ++k === i ? b : a); }, nnAnt = s => (s.match(/\[/g) || []).length;
const nnLos = l => ({ t: "Slik blir det på nynorsk:", f: F.tabell([["Bokmål", "Nynorsk"], ...l.map(y => [y.b, y.n.replace(/\[([^|\]]+)\|[^\]]+\]/g, "{gronn:$1}")])]) });
ferdighet({
  id: "s10-nynorsk-5", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Nynorsk 5: hele tekster", ikon: "📝", om: "Fra bokmål til nynorsk, setning for setning.", antall: 6,
  forklar: () => [
    { t: "Når du skal skrive en hel tekst på nynorsk, er det lurt å ha en **fast arbeidsmåte**. Ta én setning om gangen.", f: bokser([["1. Småordene", "eg, ikkje, kva, frå, noko", "bla"], ["2. Verbene", "-ar, -er eller ingen endelse?", "rod"], ["3. Substantivene", "kjønn og flertall", "gronn"], ["4. Tunge uttrykk", "passiv, s-genitiv, -else", "oransje"]]) },
    { t: "**Eksempel:** *Hun kommer fra en liten by.* Først småordene: *hun → ho, fra → frå, en → ein*.", f: linjer([["Hun kommer fra en liten by."], [["Ho", "bla"], "kommer", ["frå", "bla"], ["ein", "bla"], "liten by."]], { p: 1 }) },
    { t: "Så verbet: *kommer* er et sterkt verb. Da er det ingen endelse, og her skifter vokalen: *kjem*.", f: setn(["Ho", X("kommer", "kjem"), "frå ein liten by."]) },
    { t: "**Vær konsekvent.** Nynorsk har noen valgfrie former, for eksempel *vere* og *vera*, *blir* og *vert*. Velg én, og bruk den i hele teksten.", f: F.brikker(["vere", "eller", "vera"], { farger: ["gronn", "graa", "gronn"], s: 24 }) },
    { t: "**Skriv enkelt.** Kjenner du ikke det nynorske ordet, så si det på en annen måte. Tenk på hvordan nynorsk høres ut i radio og på TV.", f: boble("💡", "beslutning → vi bestemte oss") }
  ],
  oppgave(n, r) {
    const x = r.av(NNT), t = r.tall(), s = r.av(NNPAR.filter(y => nnAnt(y.n) > 1));
    if (n <= 2 && t < .55) { const i = r.hel(0, 3); let l = x.s.slice(i, i + 2); if (nnAnt(l.map(y => y.n).join()) > 8) l = l.slice(1); return { type: "fyll", sp: `**${x.t}**\nVelg de nynorske ordene.`, tekst: l.map(y => y.n).join("\n"), hint: "Begynn med småordene du er sikker på.", losning: nnLos(l) }; }
    if (t < .45) { const i = r.hel(0, 2), l = x.s.slice(i, i + 3), m = r.trekk(l.flatMap((y, j) => Array.from({ length: nnAnt(y.n) }, (_, k) => [j, k])), Math.min(n, 4)); let ut = l.map((y, j) => { let k = -1; return y.n.replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, a, b) => (k++, m.some(z => z[0] === j && z[1] === k) ? `[${b}]` : a)); }).join(" "); return { type: "merk", sp: `**${x.t}**\n${m.length === 1 ? "Ett ord er" : `${["", "", "To", "Tre", "Fire"][m.length]} ord er`} fortsatt på bokmål. Trykk på ${m.length === 1 ? "det" : "dem"}.`, tekst: ut, hint: "Se etter *jeg, ikke, -et* og andre bokmålsformer.", losning: nnLos(l) }; }
    if (t < .75 && s.n.replace(/\[([^|\]]+)\|[^\]]+\]/g, "$1").split(" ").length <= 11) { const nn = hel(s.n), f = [...s.n.matchAll(/\[[^|\]]+\|([^\]]+)\]([.,?]?)/g)].map(m => m[1] + m[2]); return { type: "bygg", sp: `Skriv på nynorsk: **${s.b}**`, svar: nn.split(" "), ekstra: r.trekk(ulikt(f), Math.min(3, 13 - nn.split(" ").length)), skille: " ", hint: "Noen av brikkene er på bokmål.", losning: nnLos([s]) }; }
    const i = r.hel(0, nnAnt(s.n) - 1); return { type: "tekst", sp: "Ett ord er på bokmål. Skriv setningen på nynorsk.", start: nnBytt(s.n, i), svar: hel(s.n), noye: true, hint: "Resten av setningen er riktig nynorsk.", losning: nnLos([s]) };
  }
});

/* ---------- Eksamen ----------  ord i bestillingen | hva du skal gjøre */
const BEST = R(`drøft|se saken fra flere sider og vei dem mot hverandre\ngjør rede for|forklar saklig og utfyllende hva noe er\nsammenlign|finn likheter og forskjeller\nargumenter|overbevis leseren med gode grunner\ntolk|forklar hva teksten kan bety\nanalyser|undersøk delene og vis hvordan teksten virker\nvurder|gi en begrunnet mening om hvor godt noe er\nskildre|få leseren til å se, høre og kjenne\nreflekter over|tenk høyt og undre deg over noe\noppsummer|gjengi hovedinnholdet kort`);
const RAAD = R(`
Lese alle oppgavene før du velger|0|Da er du sikker på at du velger den som passer deg best.\nStreke under verbene i oppgaveteksten|0|Verbene forteller nøyaktig hva du skal gjøre.\nVelge en oppgave du har noe å si om|0|Innholdet kommer lettere når du kan noe om emnet.\nLage en disposisjon før du skriver|0|Da slipper du å snu om på hele teksten til slutt.\nSette av tid til å lese gjennom|0|Mange feil er lette å finne når du leser i ro.\nSkrive ned kildene mens du bruker dem|0|Da slipper du å lete etter dem til slutt.\nTa en kort pause og spise litt|0|Hodet arbeider bedre med mat og små pauser.
Velge den første oppgaven du ser|1|En av de andre kan passe deg mye bedre.\nBegynne å skrive uten å planlegge|1|Da er det lett å skrive seg bort fra oppgaven.\nBruke all tida på en flott innledning|1|Hoveddelen teller mest og trenger mest tid.\nLevere så snart du har skrevet siste setning|1|Uten gjennomlesing blir feilene stående.\nSkrive om noe annet enn det oppgaven spør om|1|Teksten blir vurdert etter hvor godt den svarer på oppgaven.\nSkrive så langt som mulig, uansett|1|Kvalitet teller mer enn lengde.\nPynte på et sitat du ikke husker helt|1|Et sitat må være nøyaktig. Bruk heller egne ord.`).map(x => [x[0], +x[1], x[2]]);
const FASER = ["Les alle oppgavene nøye", "Velg oppgave og samle ideer", "Lag en disposisjon", "Skriv et utkast", "Les gjennom og gjør innholdet bedre", "Rett språket og sjekk kildene"];
const TYPE = R(`
Skriv en tekst der du **drøfter** om elever bør få lønn for å gå på skolen.|Problemstilling – argumenter for – argumenter mot – avveiing – konklusjon
Skriv en **novelle** med tittelen «Den siste bussen».|Scene på holdeplassen – hovedpersonen vil noe – noe uventet skjer – åpen slutt
**Tolk** diktet du har fått utdelt.|Kort om diktet – påstand om temaet – bevis fra teksten – forklaring – samlet tolkning
Skriv en **fagartikkel** om vannets kretsløp.|Innledning med spørsmål – fordamping – skyer og nedbør – tilbake til havet – oppsummering
Skriv et **argumenterende innlegg** om skolemat.|Tydelig påstand – begrunnelser – motargument med tilsvar – oppfordring til leseren
Skriv et **kåseri** om å lete etter ting.|Nøklene er borte – jakten blir en krig – jeg mistenker katten – nøklene sitter i døra`);
ferdighet({
  id: "s10-eksamen", fag: "skriving", trinn: 10, kap: "Tekst", navn: "Klar for eksamen", ikon: "🎓", om: "Velg oppgave, planlegg og bruk tida godt.",
  forklar: () => [
    { t: "En skriveprøve handler ikke bare om å skrive. Den handler om å **svare på bestillingen**. Les alle oppgavene før du velger.", f: bokser([["Les", "Hva spør oppgaven egentlig om?", "bla"], ["Velg", "Hvor har jeg mest å si?", "gronn"], ["Planlegg", "Hva skal hvert avsnitt handle om?", "oransje"]]) },
    { t: "**Finn verbet i oppgaven.** Det er bestillingen din: *drøft, tolk, sammenlign, gjør rede for*.", f: F.tabell([["Bestilling", "Det betyr"], ["drøft", "se flere sider"], ["tolk", "forklar hva det kan bety"], ["gjør rede for", "forklar saklig"]]) },
    { t: "**Lag en disposisjon:** ett stikkord for hvert avsnitt. Det tar ti minutter og sparer deg for en time.", f: bokser([["1", "Problemstilling", "bla"], ["2", "For", "gronn"], ["3", "Mot", "rod"], ["4", "Avveiing og svar", "lilla"]], { p: .4 }) },
    { t: "**Del opp tida.** Omtrent en sjettedel til planlegging, to tredeler til skriving og en sjettedel til gjennomlesing er et godt utgangspunkt.", f: F.svg(440, 110, [[20, 67, "oransje"], [87, 266, "bla"], [353, 67, "gronn"]].map(([x, w, f]) => `<rect x="${x}" y="30" width="${w}" height="46" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>`).join("") + F.tx(53, 96, "plan", { s: 15 }) + F.tx(220, 96, "skrive", { s: 15 }) + F.tx(386, 96, "lese", { s: 15 })) },
    { t: "**Vanlig feil:** å skrive en fin tekst om *noe annet* enn det oppgaven spør om. Les oppgaven på nytt når du er halvveis. Regler og tid kan variere, så hør med læreren din hva som gjelder.", f: boble("🧐", "Svarer jeg på det de spør om?") }
  ],
  oppgave(n, r) {
    const t = r.tall();
    if (t < .3) { if (n < 4 || r.sjanse(.5)) { const x = r.av(BEST); return V(`I oppgaven står det **${x[0]}**. Hva skal du gjøre?`, stor(x[1]), r.trekk(BEST.filter(y => y !== x), 3).map(y => stor(y[1])), `**${stor(x[0])}** betyr: ${x[1]}.`, { hint: "Hva ville leseren forvente av en slik tekst?" }); } const l = r.trekk(BEST, 4); return { type: "par", sp: "Hva betyr ordet i oppgaveteksten?", par: l, hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell([["Bestilling", "Det betyr"], ...l]) } }; }
    if (t < .55) return klass(r, n, RAAD, ["Lurt", "Ikke lurt"], { sp: x => `Er dette lurt på en skriveprøve?\n*${x}*`, finn: k => `Hva er **${k ? "ikke lurt" : "lurt"}** på en skriveprøve?`, hint: "Hjelper det deg med å svare på oppgaven?" });
    if (t < .7) { const l = n < 3 ? r.trekk(FASER, 4).sort((a, b) => FASER.indexOf(a) - FASER.indexOf(b)) : FASER; return { type: "rekke", sp: "I hvilken rekkefølge bør du arbeide?", svar: l, hint: "Hva må være på plass før du kan skrive?", losning: "Først forstå, så planlegge, så skrive, og til slutt gjøre teksten bedre. Språkfeil retter du sist, for da vet du hvilke setninger som blir med." }; }
    if (t < .85) { const x = r.av(TYPE), a = r.trekk(TYPE.filter(y => y !== x), n < 3 ? 2 : 3); return V(`Hvilken **disposisjon** passer til oppgaven?\n${x[0]}`, x[1], a.map(y => y[1]), `Bestillingen avgjør. **${x[1]}** følger det sjangeren krever.`, { hint: "Finn sjangeren i oppgaven først." }); }
    const h = r.hel(3, 5), m = h * 60, p = m / 6, tid = x => `${Math.floor(x / 60) ? `${Math.floor(x / 60)} t` : ""}${x % 60 ? `${x >= 60 ? " " : ""}${x % 60} min` : ""}` || "0 min", plan = (a, b, c) => `Planlegge ${tid(a)}, skrive ${tid(b)}, lese gjennom ${tid(c)}`; return V(`Du har **${["", "", "", "tre", "fire", "fem"][h]} timer**. Hvilken tidsplan er lurest?`, plan(p, m - 2 * p, p), [plan(0, m, 0), plan(m / 2, m / 2, 0), plan(5, m / 2, m / 2 - 5)], { t: "Du trenger tid til å planlegge, mest tid til å skrive, og nok tid til å lese gjennom.", f: F.tabell([["Planlegge", "Skrive", "Lese gjennom"], [tid(p), tid(m - 2 * p), tid(p)]]) }, { hint: "Er det satt av nok tid til alle tre delene, og mest til skrivingen?" });
  }
});

const S10 = {
  a: ["Innledningen sier hva artikkelen skal svare på", "Hvert avsnitt har ett tema", "Språket er nøytralt og presist", "Jeg oppgir kilder der jeg trenger det", "Avslutningen svarer på spørsmålet"],
  e: ["Jeg begynner med en egen erfaring eller et undrende spørsmål", "Jeg går fra det lille til det store", "Jeg prøver ut flere tanker uten å bestemme fasiten", "Språket har variasjon og bilder", "Slutten vender tilbake til starten"],
  k: ["Emnet er noe hverdagslig", "Jeg overdriver med vilje", "Jeg ler mest av meg selv", "Tonen er muntlig, men setningene er riktige", "Slutten har en vri"],
  t: ["Jeg har en tydelig påstand om hva teksten handler om", "Jeg bruker korte sitater som bevis", "Jeg forklarer hvordan sitatet støtter påstanden", "Jeg skriver om virkemidler og hva de gjør med leseren", "Jeg gjenforteller ikke mer enn nødvendig"],
  n: ["Jeg bruker *eg, ikkje, kva* og *ho* riktig", "Sterke verb har ingen endelse i presens", "Substantivene har riktig bøying i flertall", "Jeg har valgt én form og bruker den hele veien", "Teksten har innledning og avslutning"]
};
const FRI10 = R(`
a|Skriv en **fagartikkel** som svarer på spørsmålet: *Hvorfor trenger vi søvn?*|# Hodet som rydder om natta\\n\\nVi bruker omtrent en tredel av livet på å sove. Hva får vi igjen for det?\\n\\nMens vi sover, bearbeider hjernen det vi har opplevd. Søvnen hjelper oss å huske det vi har øvd på. Kroppen får samtidig tid til å bygge seg opp igjen.\\n\\nUngdom trenger rundt åtte til ti timer i døgnet. Mange får mindre, blant annet fordi kroppens klokke blir forskjøvet i tenårene, mens skoledagen begynner like tidlig.\\n\\nSøvn er altså ikke en pause fra livet, men en forutsetning for det. Den som sover nok, lærer mer, husker bedre og tåler mer.
a|Skriv en **artikkel** om en teknologi som har endret hverdagen vår. Forklar hva som ble annerledes.|# Da telefonen fikk bein å gå på\\n\\nI flere tiår sto telefonen fast på et bord i gangen. Hva skjedde da den flyttet inn i lomma?\\n\\nDen første endringen var praktisk. Folk kunne avtale underveis. «Vi møtes klokka seks ved klokka» ble til «Jeg ringer når jeg er der».\\n\\nDen neste endringen var større. Da mobilen fikk internett, ble den også kart, kamera og avis. Ting vi før måtte oppsøke, kom nå til oss.\\n\\nMobilen har altså ikke bare erstattet telefonen. Den har endret hva vi forventer av hverandre: at vi alltid kan nås.
e|Skriv et **essay** med utgangspunkt i spørsmålet: *Hva er et hjem?*|Jeg har bodd i fire hus, men når jeg drømmer, går jeg alltid opp den samme trappa.\\n\\nDen knirker på tredje trinn. Jeg vet at huset er solgt, og at noen andre knirker der nå. Likevel er det dit drømmene går når de skal hjem.\\n\\nEr hjemmet et sted, da? Eller er det noen som roper at maten er klar? En venn av meg flyktet hit med én koffert. Hun sier at hjemmet hennes er en oppskrift på linsesuppe.\\n\\nKanskje er det slik: Et hjem er det du kan gå rundt i med lukkede øyne. Tredje trinn. Pass på.
e|Skriv et **essay** om *stillhet*, *tid* eller *mot*.|Farfar kunne sitte på trappa en hel time uten å gjøre noe. Jeg tok tida en gang. Selv klarte jeg fire minutter.\\n\\nHva gjorde han der ute? Ingenting, sa han. Men det så ikke ut som ingenting. Det så ut som om han hørte etter.\\n\\nVi snakker om å *fylle* tida, som om den var en tom bøtte. Kanskje er den full fra før, og det er vi som søler.\\n\\nI går satte jeg meg på trappa. Først hørte jeg veien. Så en flue. Så, etter det femte minuttet, noe som lignet på meg selv.
k|Skriv et **kåseri** om en kamp mot en helt vanlig ting i huset.|Det er på tide å fortelle sannheten om meg og dynetrekket.\\n\\nVi møttes en tirsdag. Jeg var ung, optimistisk og hadde begge armene inni. Etter ti minutter var bare føttene mine synlige. Ved pause ledet dynetrekket 3–0.\\n\\nMor kom innom og sa at det finnes en teknikk. Det sier de som har gitt opp håpet om et vanlig liv.\\n\\nTil slutt vant jeg. Dyna lå på plass, glatt og fin. Det var først da jeg la meg, at jeg oppdaget hvem som manglet: Katten er fortsatt der inne et sted. Jeg hører den når det er stille.
k|Skriv et **kåseri** om *å vente i kø*, *å våkne* eller *å lete etter noe*.|Vekkerklokka og jeg har et anstrengt forhold. Den begynner alltid.\\n\\nJeg har prøvd å være rimelig. Jeg har foreslått klokka ti. Den står fast på halv sju, og den har ikke engang en jobb å gå til.\\n\\nDet finnes en knapp som heter slumre. Den gir deg ni minutter til å drømme at du har stått opp, pusset tennene og kommet for sent.\\n\\nI morgen skal jeg legge klokka på badet. Da må jeg opp for å slå den av. Det er planen. Badekaret er for øvrig ganske godt å sove i, har jeg hørt.
t|**Tolk** dette lille diktet: *Byen har tusen vinduer, / og ingen ser ut. / Jeg vinker likevel.*|Diktet handler om å være ensom blant mange, men også om å ikke gi opp.\\n\\nByen har «tusen vinduer», og det skulle bety tusen muligheter til å bli sett. Likevel er det «ingen» som ser ut. Kontrasten mellom det store tallet og det lille ordet *ingen* gjør ensomheten nesten uendelig.\\n\\nSå kommer den siste linja, som er den korteste. «Jeg vinker likevel» snur diktet. Ordet *likevel* viser at jeg-et vet at det kanskje er nytteløst, men gjør det allikevel.\\n\\nSlik ender diktet ikke i mørke, men med en hånd i lufta og et lite håp om svar.
t|**Tolk** denne korte teksten: *Moren min sa alltid at døra var åpen. Hun sa ikke at hun satt våken bak den.*|Teksten handler om en kjærlighet som ikke blir sagt høyt.\\n\\nDen er bygd opp av to setninger som står mot hverandre: det moren «sa», og det hun «sa ikke». Det viktigste ligger i den andre. At hun «satt våken bak den», viser at hun var redd for barnet sitt hver gang det var ute.\\n\\nDøra kan leses som et symbol. Den er både en frihet og en trygghet: Barnet kan gå, men det kan også komme tilbake.\\n\\nFordi fortelleren først ser dette etterpå, får teksten også en tone av takknemlighet. Ordet «alltid» viser at det gjaldt hver eneste kveld.
n|Skriv en tekst **på nynorsk**: *Ein stad eg er glad i.*|Det finst ein benk ved elva som ingen andre brukar.\\n\\nEg fann han då eg var åtte år og sint på heile verda. No går eg dit når eg må tenkje. Om våren er vatnet brunt og høgt, og om hausten flyt det gule blad forbi.\\n\\nBenken er ikkje fin. Målinga er borte, og han har ein sprekk der maurane bur. Men når eg sit der, blir tankane mine rolegare.\\n\\nEin dag kjem kanskje nokon og byter han ut. Då håpar eg at dei spør maurane først.
n|Skriv et leserinnlegg **på nynorsk** om noe du vil endre på skolen eller i kommunen.|Vi treng ein kveldsbuss!\\n\\nKvar fredag står det ungdommar langs vegen og ventar på foreldra sine. Den siste bussen går klokka seks, og treninga sluttar klokka åtte.\\n\\nEin kveldsbuss gjer at fleire kan vere med på fritidsaktivitetar, også dei som ikkje har bil heime. I tillegg blir det færre bilar på vegen.\\n\\nEg veit at det kostar pengar. Men kommunen kan begynne med éin kveld i veka og sjå kor mange som brukar tilbodet.\\n\\nHald ungdommen i bygda, og lat oss kome oss heim!`).map(x => ({ sp: x[1], eks: x[2].replace(/\\n/g, "\n").replace(/^# /, ""), min: x[0] === "n" ? 60 : 90, sjekk: S10[x[0]] }));
ferdighet({
  id: "s10-skriv", fag: "skriving", trinn: 10, kap: "Tekst", navn: "Skriv: velg sjanger", ikon: "✍️", om: "Artikkel, essay, kåseri, tolkning og nynorsk.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Nå er du skribenten. Se først på **bestillingen**: Hvilken sjanger er det, og hva krever den?", f: bokser([["Artikkel", "forklar", "bla"], ["Essay", "undre deg", "lilla"], ["Kåseri", "få leseren til å smile", "oransje"], ["Tolkning", "påstand, bevis, forklaring", "gronn"]], { p: .4 }) },
    { t: "Lag en **disposisjon** med ett stikkord for hvert avsnitt før du skriver.", f: F.brikker(["start", "midt", "midt", "slutt"], { farger: ["bla", "gronn", "gronn", "oransje"], s: 22 }) },
    { t: "Skriv **førsteutkastet** uten å stoppe for hver feil. Flikk på setningene etterpå.", f: linjer([[X("Jeg sitter der og det er fint.", "Når jeg sitter der, blir tankene roligere.")]]) },
    { t: "Les høyt til slutt, og gå gjennom **sjekklista** punkt for punkt. Du er din egen redaktør.", f: boble("🧑🏽‍💻", "Ett punkt om gangen.") }
  ],
  oppgave: (n, r) => fri(r, n, FRI10)
});
}
