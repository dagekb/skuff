/* Stjernereisen: skriving, 5. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-5.js. */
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
}
