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
  bm: former(`hjem|heim\nhjemme|heime\nglem|gløm\nglemte|glømte\nglemt|glømt\noverrasket|overraska\nbodd|budd\nbodde|budde\ntrodd|trudd\ntrodde|trudde\nhåndskrevne|handskrevne\nhvit|kvit\nhvitt|kvitt\nhvite|kvite\ngammel|gammal\ngammelt|gammalt\nhøy|høg\nlille|vesle\ntrøtt|trett\ntror|trur\nsynes|syns\novenfor|ovafor\nverken|hverken\nstekes|steikes\nmøblene|møbla\ntordnet|tordna\njobbet|jobba\nintervjuet|intervjua\nskolegård|skolegard\ndataspill|dataspell\nvennskapsbånd|vennskapsband\nregnbue|regnboge\nhvis|viss\nkastet|kasta\nventet|venta\nklatret|klatra\nøvde|øvet\nbygde|bygget\nsvevde|svevet/sveva\nskipene|skipa\ntrær|tre\nfingre|fingrer\nknærne|knea\nmuseene|musea`),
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

/* ---------- Felles oppgavemaskiner ---------- */
const pilord = (a, b) => F.tabell([[a, "→", b]], { topp: false });
// Bank med rader [tekst, gruppenummer, hvorfor]. Gir valg, sortering og «finn den som er …» med samme innhold.
function klass(r, n, bank, navn, { sp, hint, finn = k => `Hvilken er **${navn[k].toLowerCase()}**?`, sort = "Sorter i riktig kurv.", kort = true, grupper, antall = 2 }) {
  const g = grupper || navn.map((_, i) => i), t = r.tall();
  if (kort && n >= 2 && t < .34) { const k = g.length > 4 ? r.trekk(g, 4).sort((a, b) => a - b) : g, l = jevnt(r, bank, 1, k, k.length > 3 ? antall : k.length === 2 ? 3 : 2); return { type: "sorter", sp: sort, kurver: k.map(i => navn[i]), ting: l.map(x => [x[0], k.indexOf(x[1])]), hint, losning: l.slice(0, 5).map(x => ({ t: `*${x[0]}*\n**${navn[x[1]]}:** ${x[2]}` })) }; }
  if (n >= 3 && t < .62) { const k = r.av(g), rett = r.av(bank.filter(x => x[1] === k)), gal = r.trekk(bank.filter(x => x[1] !== k && g.includes(x[1])), 3); return { type: "valg", sp: finn(k), svar: rett[0], feil: ulikt(gal.map(x => x[0]), rett[0]), hint, hvis: Object.fromEntries(gal.map(x => [x[0], `Den hører til *${navn[x[1]]}*. ${x[2]}`])), losning: rett[2] }; }
  const x = r.av(bank.filter(y => g.includes(y[1]))); return { type: "valg", sp: sp(x[0]), svar: navn[x[1]], feil: r.trekk(g.filter(i => i !== x[1]), 3).map(i => navn[i]), hint, losning: x[2] };
}
// Bank med rader [setning med [riktig|feil], hvorfor]. hel: riktig setning, gal: setningen med feilen.
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), gal = s => s.replace(/\[[^|\]]+\|([^|\]]+)[^\]]*\]/g, "$1"), rettOrd = s => /\[([^|\]]+)/.exec(s)[1], galOrd = s => /\[[^|\]]+\|([^|\]]+)/.exec(s)[1];
const visHel = s => setn(hel(s) === s ? [s] : s.split(/(\[[^\]]+\])/).filter(x => x.trim()).map(x => x[0] === "[" ? [rettOrd(x), "gronn"] : x.trim()), { s: 18, p: .3 });
function fyll1(r, n, x, { sp = "Velg riktig ord.", hint, rett = "Rett feilen i setningen.", fra = 4 } = {}) {
  const losning = { t: x[1], f: visHel(x[0]) };
  return n >= fra && r.sjanse(n > fra ? 1 : .75) ? { type: "tekst", sp: rett, start: gal(x[0]), svar: hel(x[0]), noye: true, hint, losning } : { type: "fyll", sp, tekst: x[0], hint, losning };
}
// Flere setninger på en gang: hvilke er riktige?
const flere = (r, bank, sp, hint, a = 2, b = 2) => { const l = r.trekk(bank, a + b); return { type: "flervalg", sp, riktige: l.slice(0, a).map(x => hel(x[0])), feil: l.slice(a).map(x => gal(x[0])), hint, losning: l.slice(a).map(x => ({ t: `${hel(x[0])}\n${x[1]}` })) }; };
// To eller tre setninger etter hverandre: finn ordene som er skrevet feil. Noen av setningene er riktige.
const finnFeil = (r, bank, a, b, { sp = "Trykk på alle ordene som er skrevet feil.", hint } = {}) => { const l = r.trekk(bank.filter(x => !/ /.test(galOrd(x[0])) && !/ /.test(rettOrd(x[0]))), a + b), f = l.slice(0, a); return { type: "merk", sp, tekst: r.bland(l.map((x, i) => i < a ? x[0].replace(/\[[^|\]]+\|([^|\]]+)[^\]]*\]/, "[$1]") : hel(x[0]))).join(" "), hint, losning: f.map(x => ({ t: `Det skal stå **${rettOrd(x[0])}**, ikke «${galOrd(x[0])}». ${x[1]}` })) }; };
/* ---------- Skriv selv i fem grader ----------  1: bare åpningen eller slutten, 2: skriv videre, 3: hele teksten, 4: rett og bearbeid, 5: hele teksten med krav */
const antOrd = s => (s.match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length, TEGNP = "Stor bokstav, punktum og komma er på plass";
function friG(r, n, bank, { hel = "teksten", krav, sjekk1 = "Leseren skjønner hva teksten handler om" }) {
  const l = n === 5 && krav ? bank.filter(krav.kan) : bank, x = r.av(l), a = x.eks.split("\n\n"), lang = s => antOrd(s) >= 9, foran = lang(a[0]) ? 1 : 2, bak = lang(a[a.length - 1]) ? 1 : 2, oppdrag = x.sp.replace(/ Skriv en argumenterende tekst\.$/, "");
  if (n === 1 && r.sjanse(.5)) { const e = a.slice(0, foran).join("\n\n"); return { type: "fri", sp: `Tenk deg denne oppgaven: *${oppdrag.replace(/\*/g, "")}*\nSkriv bare **åpningen**, én til tre setninger.`, sjekk: [sjekk1, "Den første setningen gir lyst til å lese mer", TEGNP], eksempel: e, min: 8 }; }
  if (n === 1) { const e = a.slice(-bak).join("\n\n"); return { type: "fri", sp: `Denne teksten mangler slutten:\n*${a.slice(0, -bak).join("\n").replace(/\*/g, "")}*\nSkriv **avslutningen**, én til tre setninger.`, sjekk: ["Slutten passer til resten av teksten", "Leseren merker at teksten er ferdig", TEGNP], eksempel: e, min: 8 }; }
  if (n === 2) { const s = a.slice(0, foran).join("\n\n"); return { type: "fri", sp: `${x.sp}\nBegynnelsen er ferdig. **Skriv videre** med minst to avsnitt til.`, sjekk: x.sjekk, eksempel: x.eks, start: s + "\n\n", min: Math.min(antOrd(s) + 20, Math.floor(antOrd(x.eks) * .9)) }; }
  if (n === 3) return { type: "fri", sp: x.sp, sjekk: x.sjekk, eksempel: x.eks, min: x.min };
  if (n === 4) return { type: "fri", sp: `Her er et **utkast** til denne oppgaven: *${oppdrag.replace(/\*/g, "")}*\nUtkastet mangler avsnitt, komma, punktum og stor bokstav. **Rett det**, og gjør minst én setning bedre.`, sjekk: ["Hver setning har stor bokstav og punktum", "Teksten er delt i avsnitt", "Komma er på plass", `Minst én setning i ${hel} er blitt bedre enn før`], eksempel: x.eks, start: a.join(" ").replace(/[.,]/g, "").replace(/([a-zæøå!?»]) ([A-ZÆØÅ])(?=[a-zæøå]* )/g, (_, p, b) => `${p} ${b.toLowerCase()}`).replace(/^./, b => b.toLowerCase()), min: Math.floor(antOrd(x.eks) * .85) };
  const k = krav.lag(x); return { type: "fri", sp: `${x.sp}\n**Ekstra krav:** ${k.sp}`, sjekk: [...x.sjekk.slice(0, 4), k.sjekk], eksempel: x.eks, min: Math.floor(antOrd(x.eks) * .85) };
}

/* ==================== 5. trinn ==================== */
// ord | ordklasse | prøven som avslører den
const ORDK = R(`
katt|s|en katt\nskole|s|en skole\nvennskap|s|et vennskap\nfjell|s|et fjell\nonkel|s|en onkel\nsjokolade|s|en sjokolade\nsykkel|s|en sykkel\nvinter|s|en vinter\nbokstav|s|en bokstav\nfrihet|s|en frihet\nelefant|s|en elefant\ntannbørste|s|en tannbørste
lese|v|å lese\nskrive|v|å skrive\nsynge|v|å synge\nkjøpe|v|å kjøpe\ntenke|v|å tenke\ngråte|v|å gråte\nsvømme|v|å svømme\ndrømme|v|å drømme\nhviske|v|å hviske\nsnakke|v|å snakke\nvære|v|å være\nsitte|v|å sitte
snill|a|veldig snill\nglad|a|veldig glad\ngammel|a|veldig gammel\nmodig|a|veldig modig\nsulten|a|veldig sulten\nfarlig|a|veldig farlig\ntung|a|veldig tung\nvakker|a|veldig vakker\nmorsom|a|veldig morsom\nsint|a|veldig sint\nkald|a|veldig kald\nivrig|a|veldig ivrig
jeg|r|\ndu|r|\nhun|r|\nvi|r|\ndere|r|\nmeg|r|\ndeg|r|\nhenne|r|\noss|r|\nham|r|
på|p|på bordet\ni|p|i skapet\nmellom|p|mellom husene\nhos|p|hos tannlegen\nfra|p|fra Oslo\ngjennom|p|gjennom skogen\nuten|p|uten sukker\nmed|p|med tog\nblant|p|blant trærne`);
const KPROVE = { s: x => `Du kan sette *en*, *ei* eller *et* foran: **${x[2]}**.`, v: x => `Du kan sette *å* foran: **${x[2]}**. Det er noe man gjør eller er.`, a: x => `Ordet beskriver noen eller noe, og du kan si **${x[2]}**.`, r: x => `**${x[0]}** står i stedet for navnet på én eller flere personer.`, p: x => `Et lite ord som binder sammen, og som ofte forteller hvor: **${x[2]}**.` };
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
    if (n === 3) return { type: "fyll", sp: "Velg riktig skrivemåte.", tekst: x[3].replace("___", `[${[x[0], ...x[1]].map(y => x[3].startsWith("___") ? stor(y) : y).join("|")}]`), hint: "Del ordet i to og se på hver del.", losning: { t: x[2], f } };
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
r|Vi kjøpte melk, brød og ost.\nr|Sekken var full av bøker, blyanter, papir og epler.\nr|Hun har en hund, en katt og tre høner.\nr|På bondegården så vi kuer, griser og høner.\nr|Jeg liker å lese, tegne og svømme.\nr|Flagget er rødt, hvitt og blått.\nr|Vi besøkte Bergen, Stavanger, Kristiansand og Oslo.\nr|Han var trøtt, sulten og kald.\nr|Du trenger mel, egg, melk og sukker.\nr|Det kom regn, hagl og snø.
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
    const galF = [`«${x.t}${p ? ",»" : "»" + x.tg} ${x.v} ${x.n}.`, `«${x.t}${p ? "»" : x.tg + "»,"} ${x.v} ${x.n}.`, `«${x.t}${p ? ".»" : "»"} ${x.v} ${x.n}.`], galB = [`${stor(x.n)} ${x.v} «${x.t}${x.tg}»`, `${stor(x.n)} ${x.v}, «${x.t}${x.tg}»`, `${stor(x.n)} ${x.v}: «${x.t[0].toLowerCase() + x.t.slice(1)}»${x.tg}`];
    const bak = { t: "Når den som snakker, står først, bruker vi kolon, stor bokstav og tegnet inni anførselstegnene.", f: setn([x.bak]) };
    if (n <= 2) return r.sjanse(.6) ? V("Hvilken setning har riktige tegn?", x.foran, galF, hl, { hint }) : { type: "fyll", sp: "Hvilke tegn skal stå her?", tekst: `«${x.t}[${p ? "»,|,»|.»" : `${x.tg}»|»${x.tg}|${x.tg}»,`}] ${x.v} ${x.n}.`, hint, losning: hl };
    if (n === 3) return r.sjanse(.5) ? V("Hvilken setning har riktige tegn?", x.bak, galB, bak, { hint: "Hva setter vi rett foran det som blir sagt?" }) : { type: "bygg", sp: "Bygg replikken med riktige tegn.", svar: p ? ["«", x.t, "»", ",", ` ${x.v} ${x.n}.`] : ["«", x.t, x.tg, "»", ` ${x.v} ${x.n}.`], ekstra: p ? ["."] : [","], hint, losning: hl };
    if (n === 4 || r.sjanse(.6)) { const b = r.sjanse(.4); return { type: "tekst", sp: b ? `Skriv det **${x.n}** sier som direkte tale. Begynn med *${stor(x.n)} ${x.v}*.` : "Sett inn anførselstegn og andre tegn som mangler.", start: b ? `${stor(x.n)} ${x.v} ${x.t}` : `${x.t} ${x.v} ${x.n}`, svar: [...(b ? [x.bak] : [x.foran, x.strek]), ...(x.tg === "!" ? (b ? [`${stor(x.n)} ${x.v}: «${x.t}.»`] : [`«${x.t}», ${x.v} ${x.n}.`, `– ${x.t}, ${x.v} ${x.n}.`]) : p ? (b ? [`${stor(x.n)} ${x.v}: «${x.t}!»`] : [`«${x.t}!» ${x.v} ${x.n}.`, `– ${x.t}! ${x.v} ${x.n}.`]) : [])], noye: true, tegn: ["«", "»", ",", ":", ".", "?", "!"], hint: b ? "Kolon først, så anførselstegn. Husk tegnet til slutt." : hint, losning: b ? bak : hl }; }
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
Sykkelen|Sykkelen er et framkomstmiddel med to hjul som drives av musklene våre.|De første syklene på 1800-tallet hadde ikke pedaler, så folk sparket seg framover.|Senere fikk sykkelen pedaler, kjede og hjul fylt med luft.|Sykkelen har altså forandret seg mye, og i dag brukes den over hele verden.|Alle burde sykle til skolen hver dag.|De første syklene
Søvn|Søvn er like viktig for kroppen som mat og drikke.|Når du sover, sorterer hjernen det du har lært i løpet av dagen.|Kroppen reparerer seg selv og vokser mens du hviler.|Søvn er altså bra for både hodet og kroppen, så det er lurt å legge seg i god tid.|Det er urettferdig at barn må legge seg først.|Hjernen om natta
Poteten|Poteten er en knoll som vokser under jorda.|Den kommer opprinnelig fra Sør-Amerika og kom til Norge på 1700-tallet.|Poteten ble populær fordi den ga mye mat, også på små jorder.|Poteten har altså reist langt, og i dag er den en vanlig del av norsk middagsmat.|Kokte poteter smaker egentlig ingenting.|Fra Sør-Amerika til Norge`);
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
  { sp: "Skriv et **leserinnlegg**: Skal det være lov å ta med leker eller spill hjemmefra på skolen?", sjekk: SJ5L, min: 35, eks: "Jeg synes vi bør få ta med ett spill hjemmefra hver fredag.\n\nDa får vi prøve spill som andre har, og det er lettere å bli kjent. Når noe er bestemt til én dag, tar det heller ikke tid fra timene.\n\nNoen er redde for at ting blir borte. Derfor kan alle skrive navn på det de tar med.\n\nLa oss prøve i en måned, og så stemme over det!" },
  { sp: "Skriv en **fagtekst** om en idrett eller en lek. Forklar reglene for en som aldri har prøvd.", sjekk: SJ5F, min: 45, eks: "Kanonball er en lek med to lag og en myk ball.\n\nBanen er delt i to, og hvert lag står på sin side. Målet er å treffe spillerne på det andre laget med ballen. Når du blir truffet, må du gå ut bak motstanderne. Derfra kan du fortsatt kaste.\n\nHvis du tar imot ballen uten å miste den, er du ikke truffet. Da er det din tur til å kaste.\n\nLaget som har spillere igjen til slutt, har altså vunnet." },
  { sp: "Skriv en **fagtekst** om noe i verdensrommet, for eksempel månen, en planet eller en romstasjon.", sjekk: SJ5F, min: 45, eks: "Månen er den nærmeste naboen vår i verdensrommet.\n\nDen går rundt jorda på omtrent 27 døgn. Månen lyser ikke selv, men sender tilbake lys fra sola. Derfor ser den ut til å skifte form gjennom måneden.\n\nPå månen finnes det nesten ikke luft. Når ingenting blåser bort sporene, kan et fotavtrykk ligge der veldig lenge.\n\nMånen er altså en stille og støvete verden, men den lyser opp nettene våre." },
  { sp: "Skriv et **leserinnlegg**: Bør skolen ha en egen dag der elevene lærer å reparere ting?", sjekk: SJ5L, min: 40, eks: "Skolen bør ha en reparasjonsdag hvert halvår!\n\nFor det første kaster vi altfor mye. En jakke med ødelagt glidelås kan brukes i mange år til hvis noen kan bytte den. For det andre er det gøy å lære noe praktisk.\n\nVi trenger ikke mye utstyr. Kanskje noen foreldre eller besteforeldre kan komme og vise oss hvordan de gjør det?\n\nDerfor ber jeg rektor om å prøve det allerede til våren." },
  { sp: "Skriv et **leserinnlegg** til ordføreren: Hvor i kommunen bør det bli et sted å leke eller trene?", sjekk: SJ5L, min: 40, eks: "Kjære ordfører, jeg vet om det perfekte stedet for en klatrepark.\n\nBak svømmehallen ligger det en tom grusplass. Den er midt i sentrum, så mange kan gå dit. Dessuten er det lys der, og da kan parken brukes om vinteren også.\n\nI dag må vi reise i en time for å klatre. Det er ikke alle som har råd til det.\n\nVil du bli med dit en dag, så jeg kan vise deg hvordan det kunne sett ut?" }
];
const BIND5 = ["også", "fordi", "da", "for det første", "for det andre", "dessuten", "derfor", "altså", "med andre ord", "deretter", "til slutt", "hvis", "når", "men", "først"], bindI = x => BIND5.filter(b => new RegExp(`(^|[^a-zæøå])${b}([^a-zæøå]|$)`, "i").test(x.eks));
const KRAV5 = { kan: x => bindI(x).length > 1, lag: x => ({ sp: `Bruk ${bindI(x).length > 2 ? "minst to av disse ordene" : "begge disse ordene"}: *${bindI(x).join(", ")}*.`, sjekk: "Jeg har brukt minst to av ordene i kravet" }) };
ferdighet({
  id: "s5-skriv", fag: "skriving", trinn: 5, kap: "Tekst", navn: "Skriv fagtekst og leserinnlegg", ikon: "✍️", om: "Fortell fakta, eller si hva du mener.", uprovd: true, lang: true, antall: 1, faa: 8, unike: 10, former: 1,
  forklar: () => [
    { t: "Her skriver du selv. Bestem deg først: Skal teksten **gi fakta** (fagtekst) eller **overbevise** noen (leserinnlegg)?", f: bokser([["Fagtekst", "Slik er det. Kan sjekkes.", "bla"], ["Leserinnlegg", "Dette mener jeg, og derfor.", "rosa"]]) },
    { t: "Et **leserinnlegg** er et kort innlegg til en avis. Det har en påstand, minst to grunner og en oppfordring til slutt.", f: bokser([["Hva mener du?", "Vi trenger fortau i Bakkeveien!", "rosa"], ["Hvorfor?", "Bilene kjører fort, og det er mørkt om vinteren.", "gronn"], ["Hva bør skje?", "Kommunen bør sette av penger neste år.", "oransje"]]) },
    { t: "**Tips:** Skriv tre stikkord før du begynner, ett for hvert avsnitt. Da vet du alltid hva som kommer etterpå.", f: F.brikker(["farlig", "helse", "ønske"]) },
    { t: "Les teksten høyt når du er ferdig. Der du må puste, mangler det ofte et punktum. Bruk sjekklista før du leverer.", f: boble("👀", "Les, rett og les en gang til.") }
  ],
  oppgave: (n, r) => friG(r, n, FRI5, { krav: KRAV5 })
});

/* ---------- Bøying av substantiv ----------  artikkel | ubestemt entall | bestemt entall | ubestemt flertall | bestemt flertall | gruppe | vanlige feil ubestemt | vanlige feil bestemt */
const SGRUPPE = { v: "Vokalen skifter i flertall. Slike ord må du lære.", e: "Ord på *-er* som lages av et verb eller en jobb, får **-ere** og **-erne**.", k: "Ord på *-el* og *-er* mister ofte en e i flertall. Da blir det også bare én konsonant igjen der det var to.", 0: "Korte *et*-ord har som regel **ingen endelse** i ubestemt flertall.", r: "Vanlig bøying: **-er** og **-ene**." };
const SUBST = R(`
ei|bok|boka/boken|bøker|bøkene|v|boker,bøkere|bokene,bøkerne\nen|fot|foten|føtter|føttene|v|fotter,føter|føttrene,fotene\nei|hånd|hånda/hånden|hender|hendene|v|hånder,henner|håndene,hennene\nei|tann|tanna/tannen|tenner|tennene|v|tanner,tener|tannene,tenene\nei|natt|natta/natten|netter|nettene|v|natter,neter|nattene,netterne\nen|bror|broren|brødre/brør|brødrene/brørne|v|brorer,brøder|brorene,brødene\nen|mann|mannen|menn|mennene|v|manner,mennere|mannerne,mennerne\nen|bonde|bonden|bønder|bøndene|v|bonder,bøndere|bondene,bønderne
et|tre|treet|trær/tre|trærne/trea|v|trer,trærer|trerne,trærene\net|kne|kneet|knær/kne|knærne/knea|v|kner,knærer|knerne,knærene\nei|tå|tåa/tåen|tær|tærne|v|tåer,tærer|tåene,tærene\nei|gås|gåsa/gåsen|gjess|gjessene|v|gåser,gjesser|gåsene,gjesserne\nei|and|anda/anden|ender|endene|v|ander,enner|andene,enderne
en|lærer|læreren|lærere|lærerne|e|læreres,lærerer|lærerene,lærene\nen|spiller|spilleren|spillere|spillerne|e|spillerer,spillers|spillerene,spillene\nen|trener|treneren|trenere|trenerne|e|trenerer,treners|trenerene,trenene\nen|forfatter|forfatteren|forfattere|forfatterne|e|forfatterer,forfatters|forfatterene,forfattene\nen|svømmer|svømmeren|svømmere|svømmerne|e|svømmerer,svømere|svømmerene,svømmene\nen|baker|bakeren|bakere|bakerne|e|bakerer,bakers|bakerene,bakene\nen|keeper|keeperen|keepere|keeperne|e|keeperer,keepers|keeperene,keepene\nen|løper|løperen|løpere|løperne|e|løperer,løpers|løperene,løpene
en|sykkel|sykkelen|sykler|syklene|k|sykkler,sykkeler|sykklene,sykkelene\nen|gaffel|gaffelen|gafler|gaflene|k|gaffler,gaffeler|gafflene,gaffelene\nen|nøkkel|nøkkelen|nøkler|nøklene|k|nøkkler,nøkkeler|nøkklene,nøkkelene\nen|artikkel|artikkelen|artikler|artiklene|k|artikkler,artikkeler|artikklene,artikkelene\nen|regel|regelen|regler|reglene|k|regeler,reggler|regelene,regglene\nen|muskel|muskelen|muskler|musklene|k|muskeler,musklere|muskelene,musklerne\nen|onkel|onkelen|onkler|onklene|k|onkeler,onklere|onkelene,onklerne\nen|finger|fingeren|fingre/fingrer|fingrene|k|fingere,fingerer|fingerene,fingerne
et|hus|huset|hus|husene/husa|0|huser,husere|husne,huserne\net|lag|laget|lag|lagene/laga|0|lager,lagere|lagne,lagerne\net|mål|målet|mål|målene/måla|0|måler,målere|målne,målerne\net|skip|skipet|skip|skipene/skipa|0|skiper,skipere|skipne,skiperne\net|fjell|fjellet|fjell|fjellene/fjella|0|fjeller,fjellere|fjelne,fjellerne\net|kort|kortet|kort|kortene/korta|0|korter,kortere|kortne,korterne\net|spill|spillet|spill|spillene/spilla|0|spiller,spillere|spilne,spillerne
et|eple|eplet|epler|eplene/epla|r|epple,eppler|epplene,eplerne\nen|planet|planeten|planeter|planetene|r|planetter,planetere|planettene,planeterne\nen|rekord|rekorden|rekorder|rekordene|r|rekordere,rekord|rekorderne,rekordne\nen|rakett|raketten|raketter|rakettene|r|raketer,rakettere|raketene,raketterne\net|museum|museet|museer|museene/musea|r|museumer,museum|museumene,museerne\nen|gitar|gitaren|gitarer|gitarene|r|gitare,gitarere|gitarerne,gitarne`).map(([a, u, b, f, bf, k, x, y]) => ({ a, u, b: b.split("/"), f: f.split("/"), bf: bf.split("/"), k, x: x.split(","), y: y.split(",") }));
const subTab = x => F.tabell([["", "én", "flere"], ["ubestemt", `${x.a} ${x.u}`, `mange **${x.f[0]}**`], ["bestemt", x.b[0], `alle **${x.bf[0]}**`]]);
const SUBS = R(`
Vi så fire [gjess|gåser] på jordet.|*gås – gjess*: Vokalen skifter i flertall.\nAlle [lærerne|lærerene] var på møte.|*lærere – lærerne*: Endelsen er *-erne*, ikke *-erene*.\nHan mistet begge [nøklene|nøkklene] i snøen.|*nøkkel – nøkler – nøklene*: bare én k i flertall.\nDet sto to [sykler|sykkler] utenfor.|*sykkel – sykler*: bare én k i flertall.\nLaget scoret tre [mål|måler].|*et mål – mange mål*: ingen endelse.\nDe tre [skipene|skiperne] la til kai.|*skip – skipene*: Endelsen er *-ene*.\nHun har lange [fingre|fingerer].|*finger – fingre*: Ordet mister en e.\nJupiter er den største av [planetene|planettene].|*planet – planetene*: bare én t.
Han brøt to [regler|regeler] i spillet.|*regel – regler*: Ordet mister en e.\nBegge [brødrene|brorene] mine spiller i band.|*bror – brødre – brødrene*: Vokalen skifter.\nVi felte tre [trær|trer].|*tre – trær*: Vokalen skifter.\nFjorten [spillere|spillerer] møtte på trening.|*spiller – spillere*: Endelsen er *-ere*.\n[Spillerne|Spillerene] jublet etter kampen.|*spillere – spillerne*: Endelsen er *-erne*.\nMuseet har fem gamle [raketter|raketer].|*rakett – raketter*: to t-er, som i entall.\nByen har to [museer|museumer].|*museum – museer*: Endelsen *-um* faller bort.\nHun frøs på [tærne|tåene].|*tå – tær – tærne*: Vokalen skifter.
[Bøndene|Bonderne] startet før sola sto opp.|*bonde – bønder – bøndene*: Vokalen skifter.\nHvor mange [kort|korter] har du igjen?|*et kort – mange kort*: ingen endelse.\nAlle [musklene|muskkelene] var støle.|*muskel – muskler – musklene*: Ordet mister en e.\nBiblioteket har tusen [bøker|boker].|*bok – bøker*: Vokalen skifter.\n[Løperne|Løperene] sto klare på startstreken.|*løpere – løperne*: Endelsen er *-erne*.\nFire [menn|manner] bar båten.|*mann – menn*: Vokalen skifter, og det er ingen endelse.\nAvisa trykket to [artikler|artikkler] om saken.|*artikkel – artikler*: bare én k i flertall.\nJeg har slått begge [knærne|kneene].|*kne – knær – knærne*: Vokalen skifter.`);
ferdighet({
  id: "s5-substantiv", fag: "skriving", trinn: 5, kap: "Ordklasser og bøying", navn: "Bøy substantivene", ikon: "bøk", om: "Bøker, lærerne, sykler: ordene som ikke følger strømmen.",
  forklar: () => [
    { t: "Et **substantiv** har fire former. Den *ubestemte* bruker du når noe er nytt (*en bok*). Den *bestemte* bruker du når vi vet hvilken det er (*boka*).", f: subTab(SUBST[38]) },
    { t: "Noen gamle, vanlige ord **skifter vokal** i flertall: *fot – føtter, hånd – hender, tre – trær*. De er få, så du kan lære dem.", f: linjer([[["fot", "bla"], "→", ["f{rod:ø}tter", "gronn"]], [["hånd", "bla"], "→", ["h{rod:e}nder", "gronn"]], [["tre", "bla"], "→", ["tr{rod:æ}r", "gronn"]]]) },
    { t: "Ord på **-er** om folk som gjør noe, får **-ere** når det er mange, og **-erne** når det er alle.", f: linjer([[["en trener", "bla"], "→", ["mange tren{rod:ere}", "gronn"], "→", ["alle tren{rod:erne}", "gronn"]]]) + setn([X("trenerene", "trenerne")], { d: 1.8 }) },
    { t: "Ord på **-el** mister e-en i flertall. Da står det en konsonant rett etter k-ene, og det er bare plass til **én k**.", f: linjer([[["sy{rod:kk}el", "bla"], "→", ["sy{rod:k}ler", "gronn"]], [["nø{rod:kk}el", "bla"], "→", ["nø{rod:k}ler", "gronn"]]]) },
    { t: "Korte **et-ord** får som regel ingen endelse når det er mange: *et mål, tre mål*. Men i bestemt form er endelsen der: *alle målene*.", f: subTab(SUBST[31]) }
  ],
  oppgave(n, r) {
    const x = r.av(SUBST.filter(y => n > 1 || "v0r".includes(y.k))), be = n > 2 && r.sjanse(.5), los = { t: SGRUPPE[x.k], f: subTab(x) }, hint = { v: "Dette ordet skifter vokal.", e: "Ordet slutter på *-er*. Hva kommer etter i flertall?", k: "Ordet mister en e. Hva skjer med konsonantene foran?", 0: "Det er et kort *et*-ord.", r: "Si *en, flere, alle* høyt." }[x.k], t = r.tall();
    if (n === 1 && t < .3) { const l = r.trekk(SUBST.filter(y => y.k === "v" || y.k === "r"), 4); return { type: "par", sp: "Finn riktig flertall til hvert ord.", par: l.map(y => [`${y.a} ${y.u}`, "flere " + y.f[0]]), hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell([["Én", "Flere"], ...l.map(y => [y.u, y.f[0]])]) } }; }
    if (n <= 2 && t < .7 || n === 3 && t < .25) { const ub = !(n > 1 && r.sjanse(.4)); return V(`**${stor(x.a)} ${x.u}**. Hva er riktig?\n${ub ? "mange" : "alle"} ___`, (ub ? x.f : x.bf)[0], ub ? x.x : x.y, los, { hint }); }
    if (n === 2) { const l = [..."ve0"].flatMap(k => r.trekk(SUBST.filter(y => y.k === k), 2)); return { type: "sorter", sp: "Hva skjer med ordet i flertall?", kurver: ["Skifter vokal", "Får -ere", "Ingen endelse"], ting: l.map(y => [`${y.a} ${y.u}`, "ve0".indexOf(y.k)]), hint: "Si *mange …* foran hvert ord.", losning: l.map(y => ({ t: `${y.a} ${y.u} – mange **${y.f[0]}**` })) }; }
    if (n === 5 && t < .4) return finnFeil(r, SUBS, 2, 1, { hint: "To av ordene er bøyd feil." });
    if (n === 5 && t < .6) return flere(r, SUBS, "Hvilke setninger er riktig skrevet?", "Se på substantivene. Er flertallet riktig?");
    if (t < .65) return fyll1(r, n, r.av(SUBS), { sp: "Velg riktig form.", hint: "Er det *en*, *mange* eller *alle*?", rett: "Ett substantiv er bøyd feil. Rett det." });
    return { type: "tekst", sp: `**${stor(x.a)} ${x.u}**. Skriv ordet som mangler.\n${be ? "alle" : "mange"} ___`, svar: be ? x.bf : x.f, haand: false, hint, losning: los };
  },
  rask: r => { const x = r.av(SUBST), b = r.sjanse(.4); return { q: `${x.a} ${x.u}, ${b ? "alle" : "mange"} …`, svar: (b ? x.bf : x.f)[0], feil: ulikt(b ? [...x.y, x.f[0]] : x.x, ...(b ? x.bf : x.f)).slice(0, 3) }; }
});

/* ---------- Adjektiv ----------  grunnform | intetkjønn | flertall | komparativ | superlativ | feil intetkjønn | feil flertall | feil komparativ | feil superlativ */
const ADJE = R(`
viktig|viktig|viktige|viktigere|viktigst|viktigt|vikti|viktiere|viktigest\nfarlig|farlig|farlige|farligere|farligst|farligt|farlie|farliere|farligest\nmodig|modig|modige|modigere|modigst|modigt|modie|modiere|modigest\nny|nytt|nye|nyere|nyest|nyt|nyte|nyrere|nyst\ngrønn|grønt|grønne|grønnere|grønnest|grønnt|grøne|grønere|grønest\nsnill|snilt|snille|snillere|snillest|snillt|snile|snilere|snilest\ntykk|tykt|tykke|tykkere|tykkest|tykkt|tyke|tykere|tykest\nmorsom|morsomt|morsomme|morsommere|morsomst|morsommt|morsome|morsomere|morsommst
enkel|enkelt|enkle|enklere|enklest|enkellt|enkele|enkelere|enkelest\nvakker|vakkert|vakre|vakrere|vakrest|vakkerd|vakkre|vakkrere|vakkrest\nsulten|sultent|sultne|sultnere|sultnest|sultnt|sultene|sultenere|sultenest\ntrang|trangt|trange|trangere|trangest|trankt|trangne|trangre|trangst\ngod|godt|gode|bedre|best|gott|godte|godere|godest\ntung|tungt|tunge|tyngre|tyngst|tunkt|tungne|tungere|tungest\nung|ungt|unge|yngre|yngst|unkt|ungne|ungere|ungest\ngammel|gammelt|gamle|eldre|eldst|gammellt|gammle|gamlere|gamlest
stor|stort|store|større|størst|stortt|storre|storere|storest\nliten|lite|små|mindre|minst|lit|lite|litere|litest\nblå|blått|blå/blåe|blåere|blåest|blåt|blåer|blårere|blåst\ntrygg|trygt|trygge|tryggere|tryggest|tryggt|tryge|trygere|trygest\nvill|vilt|ville|villere|villest|villt|vile|vilere|vilest\nrask|raskt|raske|raskere|raskest|raskdt|raskne|rasker|raskst`).map(([g, i, f, k, s, xi, xf, xk, xs]) => ({ g, i, f: f.split("/"), k, s, xi, xf, xk, xs }));
const ADJN = Object.fromEntries("viktig møte kamper,farlig stup dyr,modig barn dykkere,ny spill sko,grønn lys trær,snill barn naboer,tykk tau bøker,morsom spill filmer,enkel svar regler,vakker bilde fjell,sulten dyr løpere,trang rom gater,god måltid venner,tung løft sekker,ung lag spillere,gammel hus mynter,stor telt båter,liten hull øyer,blå skilt dører,trygg sted broer,vill dyr elver,rask skip løpere".split(",").map(x => x.split(" ")).map(([a, b, c]) => [a, [b, c]]));
const AGRAD = ["positiv", "komparativ", "superlativ"];
const adjTab = x => F.tabell([["en …", "et …", "mange …"], [x.g, x.i, x.f[0]]]), gradTab = x => F.tabell([["positiv", "komparativ", "superlativ"], [x.g, x.k, x.s]]);
// 0: -ere og -est, 1: mer og mest
const MERMEST = R(`rask|0|raskere, raskest\nvarm|0|varmere, varmest\nsterk|0|sterkere, sterkest\ndyp|0|dypere, dypest\nviktig|0|viktigere, viktigst\nmorsom|0|morsommere, morsomst\nkald|0|kaldere, kaldest\nhøy|0|høyere, høyest\nspennende|1|mer spennende, mest spennende. Ord på *-ende* bruker *mer* og *mest*.\npraktisk|1|mer praktisk, mest praktisk. Ord på *-isk* bruker *mer* og *mest*.\ninteressant|1|mer interessant, mest interessant. Lange fremmedord bruker *mer* og *mest*.\nirriterende|1|mer irriterende, mest irriterende. Ord på *-ende* bruker *mer* og *mest*.\nfantasifull|1|mer fantasifull, mest fantasifull. Lange ord bruker ofte *mer* og *mest*.\nfleksibel|1|mer fleksibel, mest fleksibel. Lange fremmedord bruker ofte *mer* og *mest*.\nsjokkert|1|mer sjokkert, mest sjokkert. Ord på *-ert* bruker *mer* og *mest*.\nsportslig|0|sportsligere, sportsligst\nkrevende|1|mer krevende, mest krevende. Ord på *-ende* bruker *mer* og *mest*.`).filter(x => x[0] !== "sportslig").map(x => [x[0], +x[1], x[2]]);
const ADJS = R(`
Treneren ga oss et [viktig|viktigt] råd.|Ord på *-ig* får **ikke** t i intetkjønn: *et viktig råd*.\nHan satte et [norsk|norskt] flagg på toppen.|Ord på *-sk* om land og steder får **ikke** t: *et norsk flagg*.\nVi fikk [grønt|grønnt] lys for prosjektet.|To n-er blir til én foran t: *grønn – grønt*.\nDet var et [trygt|tryggt] sted å slå opp teltet.|To g-er blir til én foran t: *trygg – trygt*.\nHun kjøpte et [nytt|nyt] skateboard.|Ord som slutter på trykksterk vokal, får **to** t-er: *ny – nytt*.\nTauet er [tykt|tykkt] nok til å holde båten.|To k-er blir til én foran t: *tykk – tykt*.\nDe [sultne|sultene] løperne spiste ti pizzaer.|*sulten – sultne*: Ordet mister en e.\nVi gikk gjennom [trange|trangne] gater.|*trang – trange*: bare *-e* i flertall.
Mount Everest er det [høyeste|høyste] fjellet i verden.|*høy – høyere – høyest*.\nDette er den [morsomste|morsommste] leken jeg vet.|Foran *-st* blir det bare én m: *morsom – morsomst*.\nOldefar er [eldre|gamlere] enn alle jeg kjenner.|*gammel – eldre – eldst* er uregelrett.\nBly er [tyngre|tungere] enn jern.|*tung – tyngre – tyngst*: Vokalen skifter.\nDen siste oppgaven var den [viktigste|viktigeste].|Ord på *-ig* får bare *-st*: *viktigst*.\nLillebroren hennes er [yngre|ungere] enn min.|*ung – yngre – yngst*: Vokalen skifter.\nBroen er [lengre|langere] enn vi trodde.|*lang – lengre – lengst*: Vokalen skifter.\nDette kartet er [enklere|enkelere] å lese.|*enkel – enklere*: Ordet mister en e.
Vi kjørte på en [glatt|glat] vei hele natta.|*glatt* har to t-er i alle former.\nDet [blå|blått] skiltet viser veien til toget.|I bestemt form er det ingen t: *det blå skiltet*.\nDe [vakre|vakkre] fjellene lå i tåke.|*vakker – vakre*: bare én k foran r.\nRommet var [mørkt|mørk], og ingen sa noe.|*et rom – mørkt*: Adjektivet retter seg etter rommet.\nBokstavene på skiltet er for [små|lite].|*liten – lite – små*: Flertall heter *små*.\nIsen er [tynnere|tynere] i år enn i fjor.|*tynn – tynnere*: To n-er mellom vokaler.\nEleven fikk et [vanskelig|vanskeligt] spørsmål.|Ord på *-ig* får **ikke** t i intetkjønn.\nHun er den [snilleste|snilste] på laget.|*snill – snillere – snillest*.`);
ferdighet({
  id: "s5-adjektiv", fag: "skriving", trinn: 5, kap: "Ordklasser og bøying", navn: "Adjektiv: bøy og sammenlign", ikon: "-est", om: "Grønt, viktig, tyngre og mest spennende.",
  forklar: () => [
    { t: "Et **adjektiv** beskriver et substantiv og retter seg etter det: *en grønn bil, et grønt hus, mange grønne trær*.", f: adjTab(ADJE[4]) },
    { t: "Foran **t** blir to like konsonanter til én: *grønn – grønt, trygg – trygt, tykk – tykt*. Men slutter ordet på en trykksterk vokal, blir det **to** t-er: *ny – nytt, blå – blått*.", f: linjer([[["gr{rod:ønn}", "bla"], "→", ["gr{rod:ønt}", "gronn"]], [["n{rod:y}", "bla"], "→", ["n{rod:ytt}", "gronn"]]]) },
    { t: "**Vanlig feil:** å sette t på ord som slutter på **-ig** og på *norsk, svensk, fransk*. De skal ikke ha t.", f: linjer([["et", X("viktigt", "viktig"), "møte"], ["et", X("norskt", "norsk"), "flagg"]]) },
    { t: "Når vi **sammenligner**, bruker vi gradbøying: *rask – raskere – raskest*. Mange vanlige ord er uregelrette og må læres.", f: F.tabell([["positiv", "komparativ", "superlativ"], ["rask", "raskere", "raskest"], ["tung", "t{rod:y}ngre", "t{rod:y}ngst"], ["god", "{rod:bedre}", "{rod:best}"]]) },
    { t: "Lange ord og ord på **-ende** og **-isk** får **mer** og **mest** i stedet for endelser: *mer spennende, mest praktisk*.", f: linjer([[X("spennendere", "mer spennende")], [X("praktiskest", "mest praktisk")]]) }
  ],
  oppgave(n, r) {
    const x = r.av(n === 1 ? ADJE.filter(y => /^(viktig|farlig|modig|ny|grønn|snill|tykk|morsom|trang|blå|trygg|vill|rask)$/.test(y.g)) : ADJE), N = ADJN[x.g], t = r.tall(), hg = "Si *rask – raskere – raskest*, og gjør det samme med dette ordet.";
    if (n <= 2 && t < .45) { const i = r.hel(0, 1), q = i ? ["mange", x.f, x.xf] : ["et", [x.i], x.xi]; return V(`Adjektivet er **${x.g}**. Hva passer?\n${q[0]} ___ ${N[i]}`, q[1][0], ulikt([q[2], x.g, i ? x.i : x.f[0]], ...q[1]).slice(0, 3), { t: `*${x.g}* bøyes slik:`, f: adjTab(x) }, { hint: i ? "Flertall ender oftest på *-e*." : "De fleste får t i intetkjønn. Hva slutter ordet på?" }); }
    if (n <= 3 && t < .7) { const i = r.hel(1, 2), s = i === 1 ? x.k : x.s; return V(n === 1 ? `Adjektivet er **${x.g}**. Hva passer?\n${i === 1 ? "Min er ___ enn din." : "Min er ___ av alle."}` : `Hva er **${AGRAD[i]}** av *${x.g}*?`, s, ulikt([i === 1 ? x.xk : x.xs, i === 1 ? x.s : x.k, x.g], s), { t: `Slik gradbøyes *${x.g}*:`, f: gradTab(x) }, { hint: hg }); }
    if (n === 2 || n === 3 && t < .82) { const l = [0, 1].flatMap(k => r.trekk(MERMEST.filter(y => y[1] === k), 3)); return { type: "sorter", sp: "Hvordan gradbøyer vi ordene?", kurver: ["-ere og -est", "mer og mest"], ting: l.map(y => [y[0], y[1]]), hint: "Prøv å si ordet med *-ere*. Høres det rart ut?", losning: l.map(y => ({ t: `**${y[0]}**: ${y[2]}` })) }; }
    if (n === 1) { const l = r.trekk(ADJE.filter(y => !/^(god|gammel|liten|stor|tung|ung)$/.test(y.g)), 4); return { type: "par", sp: "Finn ordet som passer når du **sammenligner to ting**.", par: l.map(y => [y.g, y.k]), hint: hg, losning: { t: "Slik hører de sammen:", f: F.tabell([["positiv", "komparativ"], ...l.map(y => [y.g, y.k])]) } }; }
    if (n === 5 && t < .35) return finnFeil(r, ADJS, 2, 1, { hint: "To av adjektivene er bøyd feil." });
    if (n >= 4 && t < .6) { const i = r.hel(0, 2), q = [["et ___ " + N[0], "intetkjønn", [x.i]], ["mye ___ enn før", "komparativ", [x.k]], ["den aller ___", "superlativ", [x.s + "e"]]][i]; return { type: "tekst", sp: `Skriv riktig form av **${x.g}**.\n${q[0]}`, svar: q[2], haand: false, hint: i === 2 ? "Etter *den aller* ender ordet på *-ste*." : i ? hg : "Trenger ordet en t? Eller to?", losning: { t: `Formen heter ${q[1]}. Svaret er **${q[2][0]}**.`, f: i ? gradTab(x) : adjTab(x) } }; }
    if (n === 5 && t < .75) return flere(r, ADJS, "Hvilke setninger er riktig skrevet?", "Se på adjektivene. Er endelsen riktig?");
    return fyll1(r, n, r.av(ADJS), { sp: "Velg riktig form.", hint: "Hvilket substantiv hører adjektivet til?", rett: "Ett adjektiv er bøyd feil. Rett det." });
  },
  rask: r => { const x = r.av(ADJE), i = r.hel(0, 1), s = i ? x.k : x.i; return { q: i ? `${x.g}, … enn deg` : `et … ${ADJN[x.g][0]} (${x.g})`, svar: s, feil: ulikt([i ? x.xk : x.xi, i ? x.s : x.f[0], i ? x.f[0] : x.k], s).slice(0, 3) }; }
});

/* ---------- Svake verb i fortid ----------  infinitiv | preteritum | klasse (0 -et, 1 -te, 2 -de, 3 -dde) | feilformer */
const SVAK = R(`
hoppe|hoppet/hoppa|0|hoppte,hopte\nsnakke|snakket/snakka|0|snakkte,snakte\ndanse|danset/dansa|0|danste,dansede\nvente|ventet/venta|0|ventte,ventede\nhente|hentet/henta|0|hentte,hentede\nkaste|kastet/kasta|0|kastte,kastede\njobbe|jobbet/jobba|0|jobte,jobbte\nklatre|klatret/klatra|0|klatrde,klatrte\nhuske|husket/huska|0|huskte,huskede
spise|spiste|1|spisste,spisde\nkjøpe|kjøpte|1|kjøppte,kjøpde\nlese|leste|1|lesste,lesde\nsmile|smilte|1|smillte,smilde\nkjøre|kjørte|1|kjørrte,kjørde\nspille|spilte|1|spillte,spillde\nbegynne|begynte|1|begynnte,begynnde\nglemme|glemte|1|glemmte,glemmde\nkjenne|kjente|1|kjennte,kjennde\ntenke|tenkte|1|tengte,tenkkte\nreise|reiste|1|reisste,reisde
leve|levde|2|levte,levvde\nprøve|prøvde|2|prøvte,prøvvde\nbygge|bygde/bygget|2|byggde,bygte\nøve|øvde/øvet|2|øvte,øvvde\nlage|lagde/laget/laga|2|laggde,lagte\nsveve|svevde/svevet/sveva|2|svevte,svevvde\noppleve|opplevde|2|opplevte,opplevvde\nkreve|krevde/krevet|2|krevte,krevvde\ngrave|gravde/gravet/grava/grov|2|gravte,gravvde
bo|bodde|3|bode,botte\ntro|trodde|3|trode,trotte\nsy|sydde|3|syde,sytte\nnå|nådde|3|nåde,nåtte\nsnø|snødde|3|snøde,snøtte\nkle|kledde|3|klede,kledte\nskje|skjedde|3|skjede,skjette\nro|rodde|3|rode,rotte\ngro|grodde|3|grode,grotte\nspå|spådde|3|spåde,spåtte`).map(([i, p, k, f]) => ({ i, p: p.split("/"), k: +k, f: f.split(",") }));
const SVN = ["-et (eller -a)", "-te", "-de", "-dde"], SVR = ["Står det **to eller flere konsonanter** etter vokalen, får verbet ofte *-et*.", "Mange verb med **én konsonant** får *-te*. Er det to like konsonanter, som i *spille*, blir den ene borte foran t.", "Slutter stammen på **v** eller **g**, får verbet ofte *-de*. D-en er myk, akkurat som v og g.", "Slutter stammen på en **trykksterk vokal**, får verbet *-dde* med to d-er."];
const SVS = R(`
Vi [bodde|bode] i Trondheim i to år.|*å bo* slutter på vokal. Da blir det *-dde*: **bodde**.\nBandet [spilte|spillte] fire låter.|*å spille*: Foran t blir det bare én l.\nHun [trodde|trode] ikke sine egne øyne.|*å tro* slutter på vokal. Da blir det *-dde*.\nDe [bygde|byggde] en bro av is.|*å bygge*: Foran d blir det bare én g.\nJeg [prøvde|prøvte] tre ganger før det gikk.|*å prøve*: Etter v kommer *-de*.\nVi [begynte|begynnte] turen i grålysningen.|*å begynne*: Foran t blir det bare én n.\nDet [snødde|snøde] hele natta.|*å snø* slutter på vokal. Da blir det *-dde*.\nKeeperen [kastet|kastte] ballen langt ut.|*å kaste* har to konsonanter etter vokalen: *-et*.
Dinosaurene [levde|levte] for millioner av år siden.|*å leve*: Etter v kommer *-de*.\nHun [nådde|nåde] toppen først.|*å nå* slutter på vokal. Da blir det *-dde*.\nHvem [glemte|glemmte] igjen sekken?|*å glemme*: Foran t blir det bare én m.\nPiloten [ventet|ventte] på klarsignal.|*å vente* har to konsonanter etter vokalen: *-et*.\nHva [skjedde|skjede] i andre omgang?|*å skje* slutter på vokal. Da blir det *-dde*.\nJeg [kjente|kjennte] igjen stemmen.|*å kjenne*: Foran t blir det bare én n.\nLaget [øvde|øvte] på straffespark.|*å øve*: Etter v kommer *-de*.\nVi [rodde|rode] over sjøen i motvind.|*å ro* slutter på vokal. Da blir det *-dde*.
Han [kjøpte|kjøppte] en brukt gitar.|*å kjøpe*: én p i verbet, og én p i fortid.\nOldemor [sydde|syde] seil til båten.|*å sy* slutter på vokal. Da blir det *-dde*.\nDe [klatret|klatrde] opp den bratteste veggen.|*å klatre* har to konsonanter etter vokalen: *-et*.\nSatellitten [svevde|svevte] over oss.|*å sveve*: Etter v kommer *-de*.\nAlle [jobbet|jobbte] til det ble mørkt.|*å jobbe* får *-et*.\nHun [tenkte|tengte] seg godt om.|*å tenke* har k, og k-en blir med i fortid.`);
ferdighet({
  id: "s5-svake-verb", fag: "skriving", trinn: 5, kap: "Ordklasser og bøying", navn: "Verb i fortid", ikon: "-dde", om: "Kastet, spilte, prøvde eller trodde?",
  forklar: () => [
    { t: "**Svake verb** får en endelse i fortid (preteritum). Det finnes fire: **-et, -te, -de** og **-dde**. Sterke verb, som *drikke – drakk*, får ingen endelse. Dem tar vi en annen gang.", f: F.tabell([["å …", "i går …"], ["kaste", "kast{rod:et}"], ["smile", "smil{rod:te}"], ["prøve", "prøv{rod:de}"], ["bo", "bo{rod:dde}"]]) },
    { t: "Slutter verbet på en **trykksterk vokal**, blir det nesten alltid **to d-er**: *bo – bodde, tro – trodde*. Vokalen er kort i fortid, og da trengs det to.", f: linjer([[["tr{rod:o}", "bla"], "→", ["tro{rod:dd}e", "gronn"]], [["n{rod:å}", "bla"], "→", ["nå{rod:dd}e", "gronn"]]]) + setn([X("bode", "bodde")], { d: 1.8 }) },
    { t: "Etter **v** og **g** kommer *-de*. Kjenn etter i halsen: v, g og d har stemme. K, p, s og t har ikke stemme, og da passer *-te*.", f: linjer([[["pr{bla:øv}e", "bla"], "→", ["prøv{rod:de}", "gronn"]], [["k{bla:jøp}e", "bla"], "→", ["kjøp{rod:te}", "gronn"]]]) },
    { t: "Har verbet **to like konsonanter**, blir det bare én foran t og d: *spille – spilte, bygge – bygde*.", f: setn([X("spillte", "spilte")]) + setn([X("byggde", "bygde")], { d: 1.2 }) },
    { t: "Verb som *kaste, danse* og *hoppe* får **-et** eller **-a**. Begge er riktige på bokmål. Velg én av dem, og bruk den i hele teksten.", f: linjer([[["kastet", "gronn"], "=", ["kasta", "gronn"]]]) }
  ],
  oppgave(n, r) {
    const x = r.av(SVAK), los = x => ({ t: SVR[x.k], f: pilord("å " + x.i, `i går {gronn:${x.p[0]}}`) }), t = r.tall(), hint = ["Hør etter: Slutter det på *-et*?", "Er det én eller to konsonanter foran t?", "Hvilken bokstav står foran endelsen?", "Stammen slutter på en vokal. Hvor mange d-er?"][x.k];
    if (n === 1 && t < .65 || n === 2 && t < .4 || n === 3 && t < .15) return V(`Å **${x.i}**. Hvordan skrives det i fortid?\nI går ___`, x.p[0], x.f, los(x), { hint });
    if (n <= 3 && t < (n === 3 ? .35 : .7)) { const g = n === 1 ? [0, 3] : [0, 1, 2, 3], l = jevnt(r, SVAK.filter(y => y.k === 0 || y.p.length === 1), "k", g, n === 1 ? 3 : 2); return { type: "sorter", sp: "Hvilken endelse får verbet i fortid?", kurver: g.map(i => SVN[i]), ting: l.map(y => ["å " + y.i, g.indexOf(y.k)]), hint: "Si *i går …* foran hvert verb.", losning: l.slice(0, 6).map(y => ({ t: `å ${y.i} – **${y.p[0]}**` })) }; }
    if (n === 1) { const l = r.trekk(SVAK, 4); return { type: "par", sp: "Finn fortiden til hvert verb.", par: l.map(y => ["å " + y.i, "i går " + y.p[0]]), hint: "Hva er likt i starten av ordene?", losning: { t: "Slik hører de sammen:", f: F.tabell([["Infinitiv", "Fortid"], ...l.map(y => ["å " + y.i, y.p[0]])]) } }; }
    if (n === 5 && t < .4) return finnFeil(r, SVS, 2, 1, { hint: "Se på verbene. To av dem er feil." });
    if (n >= 4 && t < .6 || n === 3 && t < .6) return { type: "tekst", sp: `Skriv verbet i fortid (preteritum).\nå **${x.i}** → i går ___`, svar: x.p, haand: false, hint, losning: los(x) };
    if (n === 5 && t < .75) return flere(r, SVS, "Hvilke setninger er riktig skrevet?", "Se på endelsen i hvert verb.");
    return fyll1(r, n, r.av(SVS), { sp: "Velg riktig fortid.", hint: "Hva slutter stammen av verbet på?", rett: "Verbet er skrevet feil. Rett det." });
  },
  rask: r => { const x = r.av(SVAK); return { q: `å ${x.i}: i går …`, svar: x.p[0], feil: x.f }; }
});

/* ---------- Én setning om gangen ----------  setninger som hører sammen, skilt med | */
const PUNKT = L(`
Kampen var jevn|Begge lagene hadde scoret|Så fikk vi straffe
Lyset sluknet|Ingen turte å si noe|Vi hørte skritt i trappa
Romferga er tom|Astronautene er kommet hjem|De må lære å gå igjen
Jeg har trent i hele vinter|Nå er jeg i bedre form|Det merkes i motbakkene
Båten lå stille|Vinden hadde løyet|Vi tok fram årene
Bandet mitt har øvd i måneder|På lørdag skal vi spille|Alle er nervøse
Hunden min er ti år gammel|Den hører dårlig|Likevel vil den alltid leke
Oppskriften er enkel|Du trenger bare fire ting|Mel er det viktigste
Vi satte opp teltet|Etterpå lagde vi bål|Pølsene smakte røyk
Skiltet var falt ned|Ingen visste veien|Til slutt fant vi et kart
Klokka ringte for tidlig|Jeg sto opp likevel|Ute var det bekmørkt
Hesten min heter Blesa|Hun er rolig og klok|Hver dag børster jeg henne
Fjellet er over to tusen meter høyt|Toppen er dekket av snø|Der oppe er det kaldt hele året
Broren min samler på mynter|Den eldste er fra Romerriket|Han har arvet den
Isen knaket under oss|Vi snudde med en gang|Det var lurt
Datamaskinen har frosset|Skjermen er helt svart|Hva gjør vi nå
Naboen bygger en robot|Den kan rydde leker|Vi har fått prøve den
Maten er ferdig|Bordet er dekket|Hvor er alle sammen
Vi pakket sekkene om kvelden|Neste morgen dro vi|Turen tok seks timer
Løypa er tung|Det har kommet nysnø|Skiene glir dårlig
Skipet sank for tre hundre år siden|I dag er det et museum|Man kan gå om bord
Katta var borte|Hele gata lette|Den lå i vaskekurven`).map(x => x.split("|"));
const pSlutt = s => /^(Hva|Hvor|Hvem|Hvorfor)/.test(s) ? "?" : ".", pHel = l => l.map(s => s + pSlutt(s)).join(" "), pRaa = l => l.map((s, i) => i ? s[0].toLowerCase() + s.slice(1) : s).join(" ");
const STYPE = R(`Vi reiser i morgen tidlig.|0|Den forteller noe, og slutter med punktum.\nHvor har du lagt nøkkelen?|1|Den spør om noe, og slutter med spørsmålstegn.\nLukk døra etter deg!|2|Den gir en beskjed. Verbet står først.\nSåpass langt har ingen hoppet før.|0|Den forteller noe, og slutter med punktum.\nKan robotene føle noe?|1|Den spør om noe. Verbet står først.\nTa med vannflaske.|2|Den gir en beskjed. Du kan bruke punktum også.\nMånen er på vei bort fra jorda.|0|Den forteller noe.\nNår går siste buss?|1|Den begynner med et spørreord.\nSe opp for tog!|2|Den gir en beskjed eller advarsel.\nLøperne har passert ti kilometer.|0|Den forteller noe.\nHar du lest reglene?|1|Den spør om noe. Verbet står først.\nSkru av lyset før du går.|2|Den gir en beskjed. Verbet står først.\nIngen vet hvor gammel skilpadda er.|0|Den forteller noe, selv om ordet *hvor* er med.\nHvem vant finalen?|1|Den begynner med et spørreord.\nPrøv en gang til!|2|Den gir en oppfordring. Verbet står først.\nJeg lurer på hva hun mente.|0|Den **forteller** at jeg lurer. Derfor er det punktum, ikke spørsmålstegn.\nVil du ha den siste biten?|1|Den spør om noe. Verbet står først.\nVask hendene.|2|Den gir en beskjed. Verbet står først.\nHan spurte om vi var klare.|0|Den **forteller** hva han spurte om. Derfor er det punktum.\nEr det langt igjen?|1|Den spør om noe. Verbet står først.\nIkke rør den ledningen!|2|Den gir en beskjed om å la være.`).map(x => [x[0], +x[1], x[2]]);
ferdighet({
  id: "s5-setning", fag: "skriving", trinn: 5, kap: "Setninger og tegn", navn: "Én setning om gangen", ikon: ".", om: "Sett punktum der setningen er slutt.",
  forklar: () => [
    { t: "En **setning** forteller én ting. Den har et {rod:verbal} og som regel et {bla:subjekt}. Når den er ferdig, skal det stå et punktum.", f: setn([["Isen", "bla", "subjekt"], ["knaket", "rod", "verbal"], "."]) },
    { t: "**Vanlig feil:** å la setningene renne sammen. Da vet ikke leseren hvor det er pause. Les teksten høyt: Der stemmen din går ned, mangler det ofte et punktum.", f: bokser([["Uten punktum", pRaa(PUNKT[14]), "rod"], ["Med punktum", pHel(PUNKT[14]), "gronn"]]) },
    { t: "**Triks:** Finn verbene. Hver gang det dukker opp et nytt subjekt med sitt eget verb, begynner det ofte en ny setning.", f: setn([["Lyset", "bla"], ["sluknet", "rod"], ".", ["Ingen", "bla"], ["turte", "rod"], "å si noe."]) },
    { t: "Et **komma er ikke sterkt nok** til å skille to setninger alene. Bruk punktum, eller sett inn et bindeord etter kommaet.", f: linjer([[X("Vi snudde, det var lurt.", "Vi snudde. Det var lurt.")], [["Vi snudde, **for** det var lurt.", "gronn", "også riktig"]]]) },
    { t: "Setninger kan ha ulike jobber: **fortelle** (punktum), **spørre** (spørsmålstegn) eller **be om noe** (punktum eller utropstegn). *Jeg lurer på hva hun mente* forteller noe, så den får punktum.", f: linjer([["Løypa er tung."], ["Er løypa tung{rod:?}"], ["Se på løypa{rod:!}"]]) }
  ],
  oppgave(n, r) {
    const p0 = r.av(PUNKT), i0 = r.hel(0, 1), p = n < 3 ? p0.slice(i0, i0 + 2) : p0, t = r.tall(), los = { t: "Hver setning har sitt eget verb og forteller én ting:", f: bokser(p.map((s, i) => [s + pSlutt(s), "", ["bla", "gronn", "oransje"][i]])) }, hint = "Les høyt. Hvor går stemmen ned?";
    if (n <= 2 && t < .4 || n === 3 && t < .2) { const x = r.av(STYPE); return V(`Hva gjør setningen?\n*${n > 1 ? x[0].replace(/[.!?]$/, " …") : x[0]}*`, ["Forteller noe", "Spør om noe", "Ber om noe"][x[1]], ulikt(["Forteller noe", "Spør om noe", "Ber om noe"], ["Forteller noe", "Spør om noe", "Ber om noe"][x[1]]), x[2], { valg: ["Forteller noe", "Spør om noe", "Ber om noe"], hint: "Hvilket tegn passer til slutt?" }); }
    if (n <= 3 && t < .75 || n === 4 && t < .3) return { type: "merk", sp: p.length > 2 ? "Her mangler to punktum. Trykk på ordene som skal ha **punktum etter seg** (ikke det siste ordet)." : "Her er to setninger skrevet sammen. Trykk på **det siste ordet i den første setningen**.", tekst: p.slice(0, -1).map(s => s.replace(/(\S+)$/, "[$1]")).join(" ").replace(/\] (\S)/g, (_, a) => "] " + a.toLowerCase()) + " " + (s => s[0].toLowerCase() + s.slice(1))(p.at(-1)), hint, losning: los };
    if (n <= 3) { const ord = pRaa(p).split(" "), g = p[0].split(" ").length, sett = k => { const a = ord.slice(0, k).join(" "), b = ord.slice(k).join(" "); return `${a}. ${stor(b)}`; }, alle = ulikt([g - 1, g + 1, g + 2, g - 2].filter(k => k > 0 && k < ord.length).map(k => sett(k) + pSlutt(p.at(-1))), sett(g) + pSlutt(p.at(-1))).slice(0, 3); if (p.length === 2) return V("Hvor skal punktumet stå?", sett(g) + pSlutt(p[1]), alle, los, { hint }); }
    if (n === 5 && t < .35) { const l = r.trekk(PUNKT, 4); return { type: "flervalg", sp: "Hvilke linjer er riktig skrevet?", riktige: l.slice(0, 2).map(y => pHel(y.slice(0, 2))), feil: l.slice(2).map((y, i) => i ? `${y[0]}, ${pRaa([" ", y[1]]).trim()}${pSlutt(y[1])}` : `${pRaa(y.slice(0, 2))}${pSlutt(y[1])}`), hint: "Et komma alene kan ikke skille to hele setninger.", losning: l.slice(2).map(y => ({ t: `Det skal være to setninger: **${pHel(y.slice(0, 2))}**` })) }; }
    const q = n === 4 && r.sjanse(.6) ? p.slice(0, 2) : p; return { type: "tekst", sp: `Del teksten i **${q.length === 2 ? "to" : "tre"}** setninger. Husk stor bokstav og riktig tegn til slutt.`, start: pRaa(q), svar: [pHel(q), ...(q.some(s => pSlutt(s) === "?") ? [] : [pHel(q).replace(/\.$/, "!")])], noye: true, hint: hint + " Den neste setningen begynner med stor bokstav.", losning: { t: "Slik blir teksten med punktum:", f: bokser(q.map((s, i) => [s + pSlutt(s), "", ["bla", "gronn", "oransje"][i]])) } };
  }
});

/* ---------- Dobbel konsonant foran konsonant ----------  setning | b bøyning, a avledning eller sammensetning, s må læres | ordene */
const DOB = R(`
Hun [kjente|kjennte] lukta av røyk.|b|kjenne – kjente\nLaget [spilte|spillte] uavgjort.|b|spille – spilte\nAlle [begynte|begynnte] å le.|b|begynne – begynte\nDet var et [snilt|snillt] troll.|b|snill – snilt\nLyset er [grønt|grønnt] nå.|b|grønn – grønt\nNå er [alt|allt] klart til start.|b|all – alt\nTauet er [tynt|tynnt] og slitt.|b|tynn – tynt\nDet er [trygt|tryggt] å bade her.|b|trygg – trygt
Han [fylte|fyllte] tanken før turen.|b|fylle – fylte\nVi [stilte|stillte] klokka på fem.|b|stille – stilte\nTeppet er [tykt|tykkt] og varmt.|b|tykk – tykt\nEt [vilt|villt] dyr tar maten sin selv.|b|vill – vilt\nJeg [bestilte|bestillte] billetter i går.|b|bestille – bestilte\nOldefar [fortalte|fortallte] om krigen.|b|fortelle – fortalte\nBålet har [brent|brennt] helt ned.|b|brenne – brent\nDe [kalte|kallte] båten «Tordenskrall».|b|kalle – kalte
Vi [skilte|skillte] lag ved brua.|b|skille – skilte\nDe [bygde|byggde] garasjen på en uke.|b|bygge – bygde\nHun har [kjent|kjennt] ham i ti år.|b|kjenne – kjent\nKassa er [tømt|tømmt] for verktøy.|b|tømme – tømt
Guiden var [vennlig|venlig] mot alle.|a|venn + lig\n[Trygghet|Tryghet] er viktigst når vi klatrer.|a|trygg + het\nVi drar på [fjelltur|fjeltur] i høstferien.|a|fjell + tur\n[Snillhet|Snilhet] koster ingenting.|a|snill + het\nEn [grønnsak|grønsak] om dagen er bra.|a|grønn + sak\nHun skal bli [tannlege|tanlege].|a|tann + lege\nLampa står på et [nattbord|natbord].|a|natt + bord\nVi er [takknemlige|taknemlige] for hjelpen.|a|takk + nemlig
Telt og bål midt i [villmarka|vilmarka].|a|vill + mark\nI natt er det [fullmåne|fulmåne].|a|full + måne\nEn rød [brannbil|branbil] kjørte forbi.|a|brann + bil\nVi spiller [ballspill|balspill] i gymsalen.|a|ball + spill
Jeg [visste|viste] ikke at du var her.|s|*visste* kommer av *å vite*. Den har to s-er, selv om det står t etter.\nHun [viste|visste] meg bildet av rakettene.|s|*viste* kommer av *å vise*. Den har én s.\nGlasset er [fullt|fult].|s|*fullt* er et unntak: Den beholder begge l-ene.\nVi [hadde|hade] vind i ryggen.|s|*hadde* har alltid to d-er.\nHan [visste|viste] svaret med en gang.|s|*visste* kommer av *å vite*.\nLæreren [viste|visste] oss en film.|s|*viste* kommer av *å vise*.\nStadion var helt [fullt|fult].|s|*fullt* er et unntak: Den beholder begge l-ene.`);
const DREGEL = { b: x => `Ordet er **bøyd**, og endelsen begynner med en konsonant. Da blir to like konsonanter til én: *${x[2]}*.`, a: x => `Ordet er satt sammen av to deler: *${x[2]}*. Da beholder hver del bokstavene sine.`, s: x => x[2] }, DOB2 = DOB.map(x => [x[0], DREGEL[x[1]](x), x[1]]);
// ord med to like konsonanter | bøyd form | feil | sammensatt eller avledet | feil
const DOBO = R(`kjenne|kjente|kjennte|kjennskap|kjenskap\nspille|spilte|spillte|spillbrett|spilbrett\nfylle|fylte|fyllte|fyllstoff|fylstoff\ntrygg|trygt|tryggt|trygghet|tryghet\nsnill|snilt|snillt|snillhet|snilhet\ngrønn|grønt|grønnt|grønnsak|grønsak\nvill|vilt|villt|villmark|vilmark\ntynn|tynt|tynnt|tynnslitt|tynslitt\nbygge|bygde|byggde|byggverk|bygverk\nbrenne|brente|brennte|brennbar|brenbar\nall|alt|allt|allmektig|almektig\nkalle|kalte|kallte|kallenavn|kalenavn\ntykk|tykt|tykkt|tykkhudet|tykhudet\nskremme|skremte|skremmte|skremmebilde|skremebilde\nspenne|spente|spennte|spennvidde|spenvidde\nskille|skilte|skillte|skillevegg|skilevegg`);
ferdighet({
  id: "s5-dobbel", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "Når dobbel blir enkel", ikon: "nnt", om: "Kjenne, men kjente. Vill, men vilt og villmark.",
  forklar: () => [
    { t: "Etter en **kort vokal** skriver vi to like konsonanter: *kjenne, spille, trygg*. Men hva skjer når det kommer **enda en konsonant** etter?", f: linjer([[["spi{rod:ll}e", "bla"], ["try{rod:gg}", "bla"], ["kje{rod:nn}e", "bla"]]]) },
    { t: "Når ordet **bøyes** og får *t* eller *d* etter seg, er det bare plass til én av de to: *spille – spilte, trygg – trygt*. Vokalen er fortsatt kort, for det står to konsonanter etter den.", f: linjer([[["spi{rod:ll}e", "bla"], "→", ["spi{rod:l}te", "gronn"]], [["try{rod:gg}", "bla"], "→", ["try{rod:g}t", "gronn"]]]) },
    { t: "Når to ord eller orddeler **settes sammen**, beholder hver del bokstavene sine: *vill + mark = villmark, trygg + het = trygghet*.", f: linjer([[["vi{rod:ll}", "bla"], "+", ["mark", "oransje"], "=", ["vi{rod:ll}mark", "gronn"]], [["try{rod:gg}", "bla"], "+", ["het", "oransje"], "=", ["try{rod:gg}het", "gronn"]]]) },
    { t: "**Spør deg selv:** Er ordet *bøyd*, eller er det *satt sammen*?", f: bokser([["Bøyd", "vill → et vi**l**t dyr", "bla"], ["Satt sammen", "vill + mark → vi**ll**mark", "gronn"]]) },
    { t: "**Noen må læres:** *fullt* beholder to l-er. Og *visste* (av *å vite*) har to s-er, så den ikke blandes med *viste* (av *å vise*).", f: linjer([["Jeg", ["vi{rod:ss}te", "gronn", "å vite"], "det ikke."], ["Hun", ["vi{rod:s}te", "bla", "å vise"], "meg veien."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Er ordet bøyd, eller er det satt sammen av to deler?";
    if (n === 1 || n === 2 && t < .4) { const b = DOB2.filter(x => n > 1 ? x[2] !== "s" : x[2] === "b"); if (t < .35 && n === 1) { const x = r.av(DOBO); return V(`Hvilken form av **${x[0]}** er riktig skrevet?`, x[1], [x[2]], `Ordet er bøyd. Foran en konsonant blir to like til én: *${x[0]} – ${x[1]}*.`, { hint: "Hvilken bokstav kommer rett etter?" }); } return fyll1(r, n, r.av(b), { hint: n === 1 ? "Det kommer en konsonant rett etter. Er det plass til to like?" : hint }); }
    if (n <= 3 && t < .7) { const s = r.sjanse(.5), l = r.trekk(DOBO, 6); return s ? { type: "sorter", sp: "Hvorfor skrives ordet slik?", kurver: ["Bøyd: én konsonant", "Satt sammen: beholder begge"], ting: l.map((x, i) => i % 2 ? [x[3], 1] : [x[1], 0]), hint, losning: l.map((x, i) => ({ t: i % 2 ? `**${x[3]}** er laget av *${x[0]}* og en del til.` : `**${x[1]}** er en bøyd form av *${x[0]}*.` })) } : { type: "flervalg", sp: "Hvilke ord er riktig skrevet?", riktige: [l[0][1], l[1][3], l[2][1]], feil: [l[3][2], l[4][4], l[5][2]], hint, losning: [3, 4, 5].map(i => ({ t: i === 4 ? `**${l[4][3]}**: Ordet er satt sammen, og begge konsonantene blir med.` : `**${l[i][1]}**: Ordet er bøyd, og da blir det bare én foran t eller d.` })) }; }
    if (n === 5 && t < .45) return finnFeil(r, DOB2, r.hel(2, 3), 1, { hint: "Les ett og ett ord. Er det bøyd eller satt sammen?" });
    if (n >= 4 && t < .55) { const x = r.av(DOBO.filter(y => y[0] !== "all")); return { type: "tekst", sp: `Skriv ordet riktig: **${x[0]}** ${x[1].endsWith("e") ? "i fortid.\nI går ___" : "i intetkjønn.\net ___ dyr"}`, svar: x[1], haand: false, hint: "To like konsonanter, eller bare én?", losning: `Ordet er bøyd, og endelsen begynner med en konsonant: *${x[0]} – **${x[1]}***.` }; }
    if (n === 4 && t < .7) return flere(r, DOB2, "Hvilke setninger er riktig skrevet?", hint);
    return fyll1(r, n, r.av(DOB2), { hint });
  },
  rask: r => { const x = r.av(DOBO), i = r.sjanse(.6) ? 1 : 3; return { q: i === 1 ? `Bøy: ${x[0]}` : `Hvilket ord finnes? (${x[0]} + …)`, svar: x[i], feil: ulikt([x[i + 1], i === 1 ? (/e$/.test(x[1]) ? x[0].replace(/e$/, "") + (/te$/.test(x[1]) ? "de" : "te") : x[1] + "t") : x[2]], x[i]) }; }
});

/* ---------- Skj-lyd og kj-lyd ----------  ord | 0 skj, 1 sj, 2 sk, 3 kj, 4 k, 5 tj | ledetråd */
const SKJN = ["skj", "sj", "sk", "kj", "k", "tj"], SKJB = R(`
skjerm|0|Mobilen har en …\nskjegg|0|vokser på haka\nskjorte|0|har krage og knapper\nskjelett|0|alle beina i kroppen\nskjold|0|vikingene holdt det foran seg\nskjelve|0|det du gjør når du fryser\nskjerf|0|varmer halsen\nskjev|0|ikke rett\nskjell|0|finnes på stranda og på fisk\nskjære|0|det du gjør med en kniv\nskjule|0|gjemme\nskje|0|du spiser suppe med den
sjø|1|vannet du seiler på\nsjokolade|1|søt og brun\nsjakk|1|brettspill med konge og dronning\nsjef|1|bestemmer på jobben\nsjanse|1|mulighet\nsjelden|1|ikke ofte\nsjal|1|varmt tøystykke rundt skuldrene\nsjåfør|1|kjører buss eller drosje\nsjampo|1|til å vaske håret med\nsju|1|tallet etter seks\nsjørøver|1|plyndret skip
ski|2|du går på dem i løypa\nskip|2|en stor båt\nskinne|2|det sola gjør\nsky|2|henger på himmelen\nskygge|2|følger deg i sola\nskyte|2|sparke ballen hardt mot mål\nskitten|2|ikke ren\nskive|2|et stykke brød\nskilt|2|viser navn eller fartsgrense\nskyve|2|det motsatte av å dra\nskynde|2|… deg, vi er sene!\nskøyte|2|har du på beina på isen
kjole|3|et plagg\nkjøre|3|det du gjør med bilen\nkjeks|3|tørr og sprø, god med ost\nkjøkken|3|rommet der du lager mat\nkjeller|3|rommet under huset\nkjøtt|3|kommer fra dyr\nkjempe|3|veldig stor person i eventyr\nkjemi|3|fag om stoffer\nkjøpe|3|det du gjør i butikken\nkjenne|3|vite hvem noen er\nkjedelig|3|ikke spennende
kino|4|der du ser film\nkirke|4|har tårn og klokker\nkiste|4|pirater gjemmer skatten i den\nkylling|4|ungen til høna\nkyst|4|der land møter hav\nkikkert|4|får ting langt unna til å virke nære\nkinn|4|på siden av ansiktet\nkilo|4|tusen gram\nkyss|4|et … på kinnet\nkile|4|få noen til å le med fingrene
tjue|5|det dobbelte av ti\ntjern|5|en liten innsjø i skogen\ntjor|5|tau som et dyr er bundet med\ntjene|5|få lønn for en jobb\ntjeneste|5|en … er å hjelpe noen\ntjære|5|svart og klissete, brukes på gamle båter`).map(([o, k, l]) => ({ o, k: +k, l, rest: o.slice(SKJN[k].length) }));
const SKJR = ["Foran andre vokaler enn *i* og *y* må du lære om det er **skj** eller **sj**. Dette ordet har *skj*.", "Foran andre vokaler enn *i* og *y* må du lære om det er **skj** eller **sj**. Dette ordet har *sj*.", "Foran **i, y** og **øy** skriver vi som regel bare **sk**.", "Foran andre vokaler enn *i* og *y* skriver vi som regel kj-lyden med **kj**.", "Foran **i** og **y** skriver vi som regel kj-lyden med bare **k**.", "Bare noen få ord har **tj**: *tjue, tjern, tjukk, tjene, tjære*."];
const SKJS = R(`
Jeg [kjenner|skjenner] ham fra fotballen.|*kjenne* er å vite hvem noen er. *Skjenne* er å kjefte.\nHun ble [skjent|kjent] på fordi hun kom for sent.|*skjenne på* er å kjefte. Da er det skj.\nVi fikk [skyss|kyss] til kampen.|*skyss* er å få kjøre med noen. Et *kyss* er noe helt annet!\n[Kjære|Skjære] Aisha, takk for brevet!|*kjær* er en du er glad i.\nKan du [skjære|kjære] brødet?|*skjære* gjør du med en kniv.\nPotetene ligger i [kjelleren|skjelleren].|Rommet under huset skrives med kj: *kjeller*.\nBeltet er laget av [skinn|kinn].|*skinn* er huden til et dyr. *Kinn* er i ansiktet.\nHan fikk røde [kinn|skinn] i kulda.|*kinn* er i ansiktet. *Skinn* er huden til et dyr.
De [skilte|kilte] lag ved krysset.|*skille* er å gå fra hverandre.\nHun [kilte|skilte] meg under foten.|*kile* er å få noen til å le.\nHan [skjøt|sjøt] ballen rett i stolpen.|*skyte – skjøt*. I fortid kommer det en j, fordi det står ø etter.\nDu må [skylle|sjylle] av sekken.|Foran y skriver vi *sk*.\nVi må [skynde|skjynde] oss til toget.|Foran y skriver vi *sk*, uten j.\nHun spiller [sjakk|skjakk] på høyt nivå.|*sjakk* skrives med sj.\nJeg har [sjelden|skjelden] sett så mye snø.|*sjelden* skrives med sj.\nBildet henger [skjevt|sjevt].|*skjev* skrives med skj.
Det er [tjue|kjue] minutter igjen.|*tjue* er ett av få ord med tj.\nVi badet i et [tjern|kjern] på fjellet.|*tjern* er ett av få ord med tj.\nBåten lukter [tjære|kjære].|*tjære* er svart og klissete. *Kjære* skriver du i et brev.\nFilmen vises på [kino|kjino] nå.|Foran i skriver vi bare *k*.\nSkipet fulgte [kysten|kjysten] nordover.|Foran y skriver vi bare *k*.\nGi meg en [sjanse|skjanse] til!|*sjanse* skrives med sj.`);
const SKJF = R(`
Bilen står i [garasjen|garaskjen].|Ord fra fransk som slutter på *-asje*: *garasje, bagasje, etasje*.\nToget stopper på neste [stasjon|stasion].|Mange fremmedord slutter på *-sjon*: *stasjon, eksplosjon*.\nHun er [journalist|sjurnalist] i avisa.|I noen fremmedord skrives skj-lyden med *j* eller *g*. *Journalist* har *j*.\nBroen er tegnet av en [ingeniør|insjeniør].|I *ingeniør* skrives skj-lyden med *g*.\nFilmen har en kjent [regissør|resjissør].|I *regissør* skrives skj-lyden med *g*.\nVi bor i tredje [etasje|etaskje].|Ord fra fransk som slutter på *-asje*: *etasje*.\nDet kom en kraftig [eksplosjon|eksplosion].|Mange fremmedord slutter på *-sjon*.\nHar du mye [bagasje|bagashe]?|Ord fra fransk som slutter på *-asje*.
Hun er et [geni|sjeni] med tall.|I *geni* skrives skj-lyden med *g*.\nKlassen [arrangerte|arransjerte] en turnering.|I *arrangere* skrives skj-lyden med *g*.\n[Sjåføren|Skjåføren] venter utenfor.|*sjåfør* kommer fra fransk, men er skrevet på norsk med *sj*.\nHva er [situasjonen|situasionen] nå?|Mange fremmedord slutter på *-sjon*.\nLegen viste oss en [operasjon|operasion].|Mange fremmedord slutter på *-sjon*.\nHun fikk [massasje|massaskje] etter løpet.|Ord fra fransk som slutter på *-asje*.`);
ferdighet({
  id: "s5-skj", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "Skj-lyd og kj-lyd", ikon: "skj", om: "Skjerm, sjø, ski, kjøre, kino og tjue.",
  forklar: () => [
    { t: "To lyder på norsk kan skrives på mange måter. **Skj-lyden** hører du i *skjerm, sjø* og *ski*. **Kj-lyden** hører du i *kjøre, kino* og *tjue*.", f: F.tabell([["Skj-lyd", "Kj-lyd"], ["{rod:skj}erm", "{bla:kj}øre"], ["{rod:sj}ø", "{bla:k}ino"], ["{rod:sk}i", "{bla:tj}ue"]]) },
    { t: "**Hvilken lyd er det?** Si *kjære* og *skjære*. Tunga er lenger fram i kj-lyden, som når en katt freser. I skj-lyden sier du *hysj!*", f: linjer([[["kjære", "bla", "Kjære Mina!"], ["skjære", "rod", "med kniv"]], [["kyss", "bla", "på kinnet"], ["skyss", "rod", "med bilen"]]]) },
    { t: "**Den viktigste regelen:** Foran **i** og **y** trenger vi ikke j. Da skriver vi *sk* (*ski, sky*) og *k* (*kino, kyst*). Det samme gjelder *sk* foran **øy**: *skøyte*.", f: linjer([[X("skji", "ski"), X("skjy", "sky")], [X("kjino", "kino"), X("kjyst", "kyst")]]) },
    { t: "Foran **andre vokaler** må j-en være med: *skje, sjø, kjøre*. Om skj-lyden er *skj* eller *sj*, må du lære ord for ord.", f: F.tabell([["skj", "sj"], ["skjerm, skjev, skjerf", "sjø, sjef, sjanse"], ["skjule, skjære, skjorte", "sjakk, sju, sjelden"]]) },
    { t: "Bare noen få ord har **tj**: *tjue, tjern, tjukk, tjene, tjære*. Og i fremmedord dukker lyden opp som *-sjon* og *-sje*: *stasjon, garasje*.", f: linjer([[["{rod:tj}ue", "bla"], ["{rod:tj}ern", "bla"]], [["sta{rod:sjon}", "gronn"], ["gara{rod:sje}", "gronn"]]]) }
  ],
  oppgave(n, r) {
    const g = n === 1 ? [0, 1, 2] : n === 2 ? [3, 4, 5] : r.sjanse(.5) ? [0, 1, 2] : [3, 4, 5], x = r.av(SKJB.filter(y => g.includes(y.k))), t = r.tall(), hint = "Hvilken vokal kommer etter? Foran *i* og *y* trengs ikke j.", los = x => ({ t: SKJR[x.k], f: setn([[`{rod:${SKJN[x.k]}}${x.rest}`, "gronn"]], { s: 26 }) });
    if (n <= 2 && t < .55 || n === 3 && t < .2) return V(`Hvilke bokstaver mangler?\n**__${x.rest}** *(${x.l})*`, SKJN[x.k], g.filter(i => i !== x.k).map(i => SKJN[i]), los(x), { hint });
    if (n <= 3 && t < (n < 3 ? 1 : .45)) { const l = jevnt(r, SKJB, "k", g, n === 1 ? 2 : r.hel(2, 3)); return { type: "sorter", sp: "Hvilke bokstaver mangler foran?", kurver: g.map(i => SKJN[i]), ting: l.filter((y, i) => l.findIndex(z => z.rest === y.rest) === i).map(y => [`__${y.rest} (${y.l})`, g.indexOf(y.k)]), hint, losning: l.map(y => ({ t: `**${y.o}**: ${SKJR[y.k]}` })).slice(0, 5) }; }
    if (n === 3) return fyll1(r, n, r.av(SKJS), { sp: "Hvilket ord passer i setningen?", hint: "Si begge ordene høyt. Hva betyr de?" });
    if (n === 4 && t < .5) return { type: "tekst", sp: `Hvilket ord er det? Det begynner med ${x.k < 3 ? "skj-lyd" : "kj-lyd"}.\n*${stor(x.l)}* (${x.o.length} bokstaver)`, svar: x.o, haand: false, hint: `Ordet slutter på **-${x.rest.slice(-3)}**.`, losning: los(x) };
    if (n === 5 && t < .35) return finnFeil(r, SKJS.concat(SKJF), 2, 1, { hint: "Si ordene høyt, og se på vokalen etter lyden." });
    return fyll1(r, n, r.av(n === 5 ? SKJF.concat(r.trekk(SKJS, 5)) : SKJS), { hint, rett: "Ett ord er skrevet feil. Tenk på skj-lyd og kj-lyd." });
  },
  rask: r => { const x = r.av(SKJB), g = x.k < 3 ? [0, 1, 2] : [3, 4, 5]; return { q: `__${x.rest} (${x.l})`, svar: x.o, feil: g.filter(i => i !== x.k).map(i => SKJN[i] + x.rest) }; }
});

/* ---------- Stumme bokstaver ----------  ord | plass til den stumme bokstaven (fra 0) | 0 d, 1 g, 2 h, 3 t | feil */
const STUM = R(`
land|3|0|lann|det motsatte av hav\nkveld|4|0|kvell|tida før natta\nmild|3|0|mill|ikke sterk eller streng\nhund|3|0|hunn|dyr som bjeffer\nsand|3|0|sann|ligger på stranda\nrund|3|0|runn|slik en ball er\nbrød|3|0|brø|bakes av mel og vann\nrød|2|0|rø|fargen på en tomat\nbord|3|0|bor|du spiser ved det\njord|3|0|jor|du planter i den\nfjord|4|0|fjor|vann mellom høye fjell\ngård|3|0|går|der bonden bor\nord|2|0|or|består av bokstaver\nblid|3|0|bli|glad og smilende
viktig|5|1|vikti|noe som betyr mye\nledig|4|1|ledi|ikke opptatt\nfarlig|5|1|farli|ikke trygt\nheldig|5|1|heldi|en som har flaks\nmodig|4|1|modi|en som tør\nferdig|5|1|ferdi|helt gjort\nstadig|5|1|stadi|igjen og igjen\ndyktig|5|1|dykti|veldig flink\nlykkelig|7|1|lykkeli|veldig glad
hjul|0|2|jul|en sykkel har to\nhjerte|0|2|jerte|pumper blodet rundt\nhjelm|0|2|jelm|beskytter hodet\nhjørne|0|2|jørne|der to vegger møtes\nhjerne|0|2|jerne|du tenker med den\nhval|0|2|val|det største dyret i havet\nhvit|0|2|vit|fargen på snø\nhvile|0|2|vile|slappe av\nhvete|0|2|vete|korn vi lager mel av\nhviske|0|2|viske|snakke veldig lavt\nhvem|0|2|vem|vi spør etter en person
huset|4|3|huse|det vi bor i\nfjellet|6|3|fjelle|det vi klatrer opp på\nvannet|5|3|vanne|det vi svømmer i\ntaket|4|3|take|det øverste på huset\nspillet|6|3|spille|det med brett og terninger\nskipet|5|3|skipe|det som seiler på havet\nmålet|4|3|måle|det med to stolper og nett\nrommet|5|3|romme|det med seng og dør`).map(([o, p, k, f, l]) => ({ o, p: +p, k: +k, f, l }));
const STUMX = /^(hunn|sann|bor|fjor|går|or|bli|jul|val|vit|vanne|spille|skipe|måle|romme|mill|viske)$/;   // feilformer som er egne ord: bare med ledetråd
const STR = ["Stum **d** står ofte etter *l, n* og *r*, og etter en lang vokal: *kveld, hund, jord, rød*.", "Ord på **-ig** har stum g. **Triks:** Forleng ordet, så hører du den: *viktig – viktige*.", "Stum **h** står foran *j* og *v*: *hjul, hval, hvem*.", "Bestemt form av *et*-ord slutter alltid på **-et**, selv om t-en ikke høres: *huset, taket*."];
const STS = R(`
Vi rodde til [land|lann].|0\nDet blåser kald [vind|vinn] fra nord.|0\nBaren er åpen hver [kveld|kvell].|0\nBrua går over en dyp [fjord|fjor].|0\nJeg fikk [sand|sann] i skoene.|0\nMåltavla er [rund|runn].|0\nHun er alltid [blid|bli] om morgenen.|0\nSuppa er [mild|mill] i smaken.|0
Det er [farlig|farli] å gå på tynn is.|1\nVi var [heldige|heldie] med været.|1\nEr denne stolen [ledig|ledi]?|1\nHun kom [tidlig|tidli] til trening.|1\nJeg er nesten [ferdig|ferdi].|1\nDet er [mulig|muli] å bytte dag.|1\nDet er [viktig|vikti] å varme opp.|1
Et [hjul|jul] på skateboardet er løst.|2\nVi så en [hval|val] utenfor Andøya.|2\nHusk [hjelm|jelm] når du sykler.|2\nKiosken ligger på neste [hjørne|jørne].|2\n[Hvit|Vit] snø lå over hele byen.|2\nMelet er laget av [hvete|vete].|2\n[Hvor|Vor] går turen i år?|2\nHun fikk [hjertet|jertet] i halsen.|2
Snøen raste av [taket|take].|3\n[Skipet|Skipe] legger til kai klokka ti.|3\nKeeperen sto midt i [målet|måle].|3\n[Vannet|Vanne] er iskaldt.|3\nHan vant [spillet|spille] med ett poeng.|3\n[Lyset|Lyse] gikk i hele gata.|3`).map(([s, k]) => [s, STR[k], +k]).filter(x => !/^Baren/.test(x[0])).concat([["Vi trener hver [kveld|kvell].", STR[0], 0]]);
// Falsk d: ord der mange setter inn en d som ikke skal være der
const FALSK = R(`Den gamle [mannen|manden] smilte.|*mann* skrives med to n-er og uten d.\nVil du ha et glass [vann|vand]?|*vann* skrives med to n-er og uten d.\nHun er min beste [venn|vend].|*venn* skrives med to n-er og uten d.\nSkriv et [tall|tald] mellom én og ti.|*tall* skrives med to l-er og uten d.\nVi gikk på et høyt [fjell|fjeld].|I dag skriver vi *fjell* med to l-er. *Fjeld* er en gammel skrivemåte.\nHan er flinkere [enn|end] meg.|*enn* bruker vi når vi sammenligner. Det skrives med to n-er.\nJeg fikk røde [kinn|kind] i kulda.|*kinn* skrives med to n-er og uten d.`);
ferdighet({
  id: "s5-stumme", fag: "skriving", trinn: 5, kap: "Rettskriving", navn: "Stumme bokstaver", ikon: "(h)", om: "Hjul, kveld, viktig og huset: bokstavene du ikke hører.",
  forklar: () => [
    { t: "Noen bokstaver skrives, men **høres ikke** når vi snakker. De kalles **stumme**. Mange av dem ble uttalt for lenge siden, og i noen dialekter høres de fortsatt.", f: F.brikker(["h", "j", "u", "l"], { farger: ["rod", "bla", "bla", "bla"] }) },
    { t: "**Stum h** står foran *j* og *v*: *hjul, hjelm, hval, hvit*. Alle spørreordene med v-lyd har den: *hva, hvem, hvor*.", f: linjer([[["{rod:h}jelm", "bla"], ["{rod:h}val", "bla"], ["{rod:h}vor", "bla"]]]) },
    { t: "**Stum g** står til slutt i ord på *-ig*. **Triks:** Gjør ordet lengre, så hører du den: *viktig – viktige*.", f: linjer([[["vikti{rod:g}", "bla"], "→", ["vikti{rod:g}e", "gronn", "nå høres den"]]]) },
    { t: "**Stum d** står ofte etter *l, n* og *r*: *kveld, hund, jord*. Og etter lang vokal: *rød, brød*. Disse må du se mange ganger, så sitter de.", f: linjer([[["kvel{rod:d}", "bla"], ["hun{rod:d}", "bla"], ["jor{rod:d}", "bla"], ["rø{rod:d}", "bla"]]]) },
    { t: "**Stum t** står i bestemt form av alle *et*-ord: *huset, taket, spillet*. **Vanlig feil:** *Taket* er en ting. *Take* finnes ikke.", f: linjer([[["et tak", "bla"], "→", ["take{rod:t}", "gronn"]]]) + setn([X("huse", "huset")], { d: 1.4 }) }
  ],
  oppgave(n, r) {
    const x = r.av(STUM), t = r.tall(), hint = ["Se etter *l, n, r* eller en lang vokal.", "Gjør ordet lengre med en *e* til slutt.", "Se på starten av ordet.", "Er det *et* foran ordet?"], los = x => ({ t: STR[x.k], f: setn([[x.o.slice(0, x.p) + `{rod:${x.o[x.p]}}` + x.o.slice(x.p + 1), "gronn"]], { s: 28 }) });
    if (n === 1 && t < .6 || n === 2 && t < .3) return { type: "merk", sp: `Trykk på den **stumme** bokstaven i ordet *${x.o}*.`, tekst: [...x.o].map((b, i) => i === x.p ? `[${b}]` : b).join(" "), hint: hint[x.k], losning: los(x) };
    if (n <= 2 && t < .75) return V(`Hvordan skrives ordet?\n*(${x.l})*`, x.o, [x.f], los(x), { hint: hint[x.k] });
    if (n <= 2 || n === 3 && t < .3) { const l = jevnt(r, STUM, "k", [0, 1, 2, 3], 2); return { type: "sorter", sp: "Hvilken stum bokstav har ordet?", kurver: ["d", "g", "h", "t"], ting: l.map(y => [y.o, y.k]), hint: "Si ordet høyt. Hvilken bokstav hører du ikke?", losning: l.map(y => ({ t: `**${y.o}**: ${STR[y.k]}` })).slice(0, 8) }; }
    if (n === 3 && t < .5 || n === 5 && t < .15) return fyll1(r, n, r.av(FALSK), { hint: "Er det virkelig en stum d her?", rett: "Ett ord har en *d* som ikke skal være der. Rett det." });
    if (n === 5 && t < .65) return finnFeil(r, STS.concat(FALSK), r.hel(2, 3), 1, { hint: "Se etter ord der det mangler en bokstav, eller der det er en d for mye." });
    if (n === 4 && t < .4) { const l = r.trekk(STUM.filter(y => !STUMX.test(y.f)), 6); return { type: "flervalg", sp: "Hvilke ord er riktig skrevet?", riktige: l.slice(0, 3).map(y => y.o), feil: l.slice(3).map(y => y.f), hint: "Tre av ordene mangler en stum bokstav.", losning: l.slice(3).map(y => ({ t: `**${y.o}**: ${STR[y.k]}` })) }; }
    return fyll1(r, n, r.av(STS), { hint: "Mangler det en bokstav du ikke hører?", rett: "Ett ord mangler en stum bokstav. Rett det." });
  },
  rask: r => { const x = r.av(STUM); return { q: `${x.o.slice(0, x.p)}_${x.o.slice(x.p + 1)}`, svar: "dght"[x.k], feil: r.trekk([..."dghtv"].filter(b => b !== "dght"[x.k]), 3) }; }
});

/* ---------- Presise ord ----------  ord | 0 gå, 1 si, 2 se, 3 spise | betydning */
const VOG = ["måter å gå på", "måter å si noe på", "måter å se på", "måter å spise på"], VOI = ["å gå", "å si", "å se", "å spise"], VO = R(`
tusle|0|gå stille og sakte\nspankulere|0|gå stolt og rolig, som om man eier stedet\nmarsjere|0|gå i takt, som soldater\nluske|0|gå i smug, som om man har gjort noe galt\nslentre|0|gå langsomt og avslappet\nvakle|0|gå ustøtt, som om man snart faller\ntrampe|0|gå med harde og tunge skritt\nhalte|0|gå ujevnt fordi det gjør vondt i en fot\nhaste|0|gå fort fordi man har dårlig tid\nsnike seg|0|gå så stille at ingen merker det
hviske|1|si noe veldig lavt\nmumle|1|si noe lavt og utydelig\nbrøle|1|si noe med kraftig, grov stemme\nfleipe|1|si noe for spøk\ninnrømme|1|si at det var en selv som gjorde det\npåstå|1|si at noe er sant, uten å bevise det\nskryte|1|fortelle hvor flink man selv er\nutbryte|1|si noe plutselig fordi man blir overrasket\nklage|1|si at man ikke er fornøyd\nglefse|1|si noe kort og sint
stirre|2|se lenge på det samme uten å se bort\nmyse|2|se med smale øyne, for eksempel i sterk sol\nskimte|2|se noe så vidt, for eksempel i tåke\ngranske|2|se veldig nøye på noe\nkikke|2|se raskt eller litt forsiktig\nspeide|2|se utover etter noe som er langt borte
gomle|3|tygge godt og lenge\nsluke|3|spise fort i store jafs\nsmatte|3|spise så det høres\nknaske|3|spise noe hardt og sprøtt\npirke i maten|3|flytte på maten uten å ville ha den\nsmake|3|ta en liten bit for å kjenne hvordan det er`).map(([o, k, b]) => ({ o, k: +k, b }));
const VOS = R(`
Hunden hadde gjort noe galt og [lusket|marsjerte|trampet] bort med halen mellom beina.|*luske* er å gå i smug, som om man har gjort noe galt.\nKorpset [marsjerte|vaklet|tuslet] i takt ned hovedgata.|*marsjere* er å gå i takt.\nEtter fallet [haltet|spankulerte|marsjerte] hun av banen.|*halte* er å gå ujevnt fordi det gjør vondt.\nVi var sene og [hastet|slentret|tuslet] til flyplassen.|*haste* er å gå fort fordi man har dårlig tid.\nMed gullmedaljen rundt halsen [spankulerte|lusket|vaklet] han stolt inn i salen.|*spankulere* er å gå stolt.\nKatta [snek|trampet|marsjerte] seg lydløst mot fuglen.|*snike seg* er å gå så stille at ingen merker det.\nVi hadde hele dagen fri og [slentret|hastet|haltet] langs elva.|*slentre* er å gå langsomt og avslappet.\nSvimmel etter karusellen [vaklet|marsjerte|spankulerte] hun bort til benken.|*vakle* er å gå ustøtt.
«Det var jeg som knuste ruta», [innrømmet|skrøt|fleipet] Jonas lavt.|*innrømme* er å si at det var en selv som gjorde det.\n«Hysj, de sover», [hvisket|brølte|klaget] Mina.|*hviske* er å snakke veldig lavt.\n«Jeg er best i hele verden!» [skrøt|innrømmet|hvisket] løperen.|*skryte* er å fortelle hvor flink man selv er. I fortid: *skrøt*.\n«Se der, en ulv!» [utbrøt|mumlet|klaget] Ali.|*utbryte* er å si noe plutselig. I fortid: *utbrøt*.\n«Maten er kald igjen», [klaget|skrøt|utbrøt] gjesten.|*klage* er å si at man ikke er fornøyd.\n«La meg være!» [glefset|fleipet|innrømmet] hun surt.|*glefse* er å si noe kort og sint.\n«Broren min har sett en havfrue», [påsto|hvisket|glefset] han, men ingen trodde ham.|*påstå* er å si at noe er sant, uten å bevise det. I fortid: *påsto*.
Gjennom tåka kunne vi så vidt [skimte|granske|stirre] et fyr.|*skimte* er å se noe så vidt.\nDetektiven [gransket|skimtet|myste] fingeravtrykket under lupen.|*granske* er å se veldig nøye på noe.\nSola var så sterk at vi måtte [myse|speide|granske].|*myse* er å se med smale øyne.\nMannen i masta [speidet|myste|stirret] etter land.|*speide* er å se utover etter noe langt borte.\nHun lo ikke og blunket ikke. Hun bare [stirret|kikket|myste].|*stirre* er å se lenge uten å se bort.
De skrubbsultne spillerne [slukte|pirket i|smakte på] pizzaen på to minutter.|*sluke* er å spise fort.\nHan [knasket|slukte|smattet] på en rå gulrot.|*knaske* er å spise noe hardt og sprøtt.\nHun var ikke sulten og bare [pirket i|slukte|gomlet] maten.|*pirke i maten* er å flytte på den uten å ville ha den.\nKokken [smakte|slukte|pirket] forsiktig på suppa og tok i litt mer salt.|*smake* er å ta en liten bit for å kjenne hvordan det er.`);
const STYRKE = R(`kjølig|kald|iskald\nfornøyd|glad|overlykkelig\nirritert|sint|rasende\nliten|bitte liten|mikroskopisk\nlunken|varm|kokende\nhviske|snakke|rope|brøle\ntusle|gå|jogge|spurte\nstor|enorm|uendelig\nnervøs|redd|livredd\nduskregn|regn|styrtregn\nbris|kuling|storm|orkan\naldri|sjelden|ofte|alltid\nnoen få|mange|alle\nfuktig|våt|gjennomvåt\nlitt sulten|sulten|skrubbsulten\nskumring|mørke|bekmørke`);
// setning der ordet gjentas | bedre siste setning | feil, feil | hvorfor
const GJENTA = R(`
Hunden hørte en lyd. Hunden reiste ørene.|Den reiste ørene.|Det reiste ørene.,De reiste ørene.|*Den* peker tilbake på hunden.\nElin fant en gammel mynt. Elin tok mynten med hjem.|Hun tok den med hjem.|Den tok henne med hjem.,Hun tok det med hjem.|*Hun* peker på Elin, og *den* peker på mynten.\nDanskene ledet lenge. Danskene tapte likevel.|De tapte likevel.|Det tapte likevel.,Den tapte likevel.|*De* peker tilbake på flere personer.\nRobåten lekket. Robåten sank.|Den sank.|De sank.,Han sank.|*Den* peker tilbake på én ting.\nBroren min spiller piano. Broren min øver hver dag.|Han øver hver dag.|Den øver hver dag.,Man øver hver dag.|*Han* peker tilbake på broren.\nHuset sto tomt. Huset hadde knuste vinduer.|Det hadde knuste vinduer.|Den hadde knuste vinduer.,De hadde knuste vinduer.|*Huset* er intetkjønn, og da bruker vi *det*.\nBjørnen lette etter mat. Bjørnen veltet søppelkassa.|Det store dyret veltet søppelkassa.|Den lille fuglen veltet søppelkassa.,Den lille musa veltet søppelkassa.|*Det store dyret* er en annen måte å si bjørnen på.\nLæreren åpnet døra. Læreren ropte på oss.|Så ropte hun på oss.|Så ropte den på oss.,Døra ropte på oss.|*Hun* peker tilbake på læreren, og *så* viser rekkefølgen.\nBiblioteket er nytt. Biblioteket har tusenvis av bøker.|Det har tusenvis av bøker.|Han har tusenvis av bøker.,De har tusenvis av bøker.|*Biblioteket* er intetkjønn, og da bruker vi *det*.`);
ferdighet({
  id: "s5-ordvalg", fag: "skriving", trinn: 5, kap: "Bedre språk", navn: "Velg presise ord", ikon: "A→B", om: "Gikk han, eller lusket han?",
  forklar: () => [
    { t: "*Han gikk inn i rommet.* Hva ser du for deg? Ikke så mye. **Presise ord** gir leseren et tydelig bilde.", f: linjer([["Han", X("gikk", "lusket"), "inn i rommet."], ["Han", X("gikk", "trampet"), "inn i rommet."]], { p: 1.2 }) },
    { t: "Hvert ord har sin egen **betydning**. *Luske* er å gå som om man har gjort noe galt. *Spankulere* er å gå stolt. Bytter du ord, bytter du hele stemningen.", f: F.tabell([["Ordet", "Slik er det"], ...VO.slice(0, 4).map(x => [x.o, x.b])]) },
    { t: "Ord kan også ha ulik **styrke**. *Kjølig, kald* og *iskald* handler om det samme, men de er ikke like sterke.", f: F.brikker(["kjølig", "kald", "iskald"], { farger: ["turkis", "bla", "lilla"], s: 24 }) },
    { t: "**Slipp å gjenta deg selv.** Bruk pronomen (*han, hun, den, det, de*) eller et annet ord for det samme.", f: linjer([[["Bjørnen", "bla"], "lette etter mat.", X("Bjørnen", "Den"), "veltet søppelkassa."]]) },
    { t: "**Vanlig feil:** å bruke fine ord man ikke er sikker på. Slå opp i ordboka først. Et enkelt ord som er riktig, er bedre enn et vanskelig ord som er galt.", f: setn(["Hun", X("skimtet", "stirret"), "rett på meg i fem minutter."]) }
  ],
  oppgave(n, r) {
    const x = r.av(VO), t = r.tall(), los = x => `**${stor(x.o)}** er å ${x.b}.`;
    if (n === 1 && t < .5 || n === 2 && t < .25) { const a = r.trekk(VO.filter(y => y.k === x.k && y !== x), 3); return r.sjanse(.5) ? V(`Hva betyr **å ${x.o}**?`, stor(x.b), a.map(y => stor(y.b)), los(x), { hint: `Det er en måte ${VOI[x.k]} på.` }) : V(`Hvilket ord passer?\n*${stor(x.b)}*`, x.o, a.map(y => y.o), los(x), { hint: "Se for deg at noen gjør det." }); }
    if (n === 1 || n === 2 && t < .5) { if (t < .75) { const l = r.trekk(VO, 4); return { type: "par", sp: "Finn betydningen til hvert ord.", par: l.map(y => [y.o, y.b]), hint: "Begynn med ordet du er sikrest på.", losning: l.map(y => ({ t: los(y) })) }; } const g = r.trekk([0, 1, 2, 3], 3).sort(), l = jevnt(r, VO, "k", g, 2); return { type: "sorter", sp: "Hvilken gruppe hører ordene til?", kurver: g.map(k => stor(VOG[k])), ting: l.map(y => [y.o, g.indexOf(y.k)]), hint: "Bytt ut ordet med *gå, si, se* eller *spise*.", losning: l.map(y => ({ t: los(y) })) }; }
    if (n <= 4 && t < (n === 2 ? .7 : n === 3 ? .35 : .25)) { const l = r.av(STYRKE); return { type: "rekke", sp: "Sett ordene i rekkefølge, fra svakest til sterkest.", svar: l, liggende: true, hint: "Hvilket ord er det mildeste?", losning: `Fra svakest til sterkest: **${l.join(", ")}**.` }; }
    if (n >= 4 && t < (n === 4 ? .5 : .3)) { const y = r.av(GJENTA); return V(`Hvordan kan du skrive den **siste** setningen, så du slipper å gjenta deg?\n*${y[0]}*`, y[1], y[2].split(","), y[3], { hint: "Hvilket ord peker tilbake på det samme?" }); }
    if (n === 5 && t < .65) { const l = r.trekk(VOS, 2); return { type: "fyll", sp: "Velg det mest presise ordet i hver setning.", tekst: l.map(y => y[0]).join("\n"), hint: "Se etter andre ord i setningen som avslører hvordan det var.", losning: l.map(y => ({ t: y[1] })) }; }
    if (n >= 4 && t < .85) { const k = r.hel(0, 3), a = r.trekk(VO.filter(y => y.k === k), 3), b = r.trekk(VO.filter(y => y.k !== k), 3); return { type: "flervalg", sp: `Hvilke ord kan du bruke i stedet for **${VOI[k]}**?`, riktige: a.map(y => y.o), feil: b.map(y => y.o), hint: "Se for deg en person som gjør det.", losning: [...a, ...b].map(y => ({ t: los(y) })) }; }
    const y = r.av(VOS); return { type: "fyll", sp: "Hvilket ord passer best her?", tekst: y[0], hint: "Hva forteller resten av setningen?", losning: y[1] };
  },
  rask: r => { const x = r.av(VO); return { q: stor(x.b), svar: x.o, feil: r.trekk(VO.filter(y => y.k === x.k && y !== x), 3).map(y => y.o) }; }
});

/* ---------- Fortelling med spenning ----------  tittel | presentasjon | noe skjer | det blir verre | høydepunkt | løsning */
const FDEL5 = ["Presentasjon", "Noe skjer", "Det blir verre", "Høydepunkt", "Løsning"], FHV = ["Vi får vite hvem det handler om, og hvor vi er.", "Hverdagen blir avbrutt. Et problem dukker opp.", "Problemet vokser, og det haster mer og mer.", "Her er det mest spennende. Nå avgjøres det.", "Problemet er løst, og roen kommer tilbake."], FFARG = ["bla", "oransje", "rod", "lilla", "gronn"];
const HIST = R(`
Hytteturen|Iben og faren satt i den lille hytta og spilte kort.|Plutselig hamret noe hardt mot veggen.|Så slukket lampa, og hamringen kom nærmere døra.|Iben rev opp døra og lyste rett i ansiktet på en elg.|Elgen snudde og luntet vekk, og de to lo til magen verket.
Finalen|Amir var reservekeeper på laget som ingen trodde på.|Ti minutter før slutt skadet førstekeeperen seg.|Amir måtte inn, og motstanderne fikk straffe med en gang.|Skuddet kom, og Amir kastet seg mot høyre stolpe.|Ballen lå trygt i hendene hans, og laget løftet ham opp.
Romstasjonen|På romstasjonen Nord bodde Kaja sammen med fem forskere.|En morgen blinket den røde lampa for oksygen.|Måleren sank, og reservetanken satt fast.|Kaja krøp inn i den trange tunnelen og vred om ventilen med begge hender.|Det suste i rørene, og alle kunne puste ut.
Bandet|Tre venner øvde i en garasje og drømte om en ekte konsert.|Så ringte festivalen: De skulle spille samme kveld.|Midt i første låt røk to strenger på gitaren.|Selma la fra seg gitaren og sang resten helt alene i mørket.|Først ble det stille, og så reiste hele publikum seg.
Skoleturen|Klasse 5B gikk på rekke mot toppen i strålende sol.|Da la tåka seg som et teppe, og stien ble borte.|Batteriet på telefonen døde, og noen begynte å fryse.|Oskar kjente igjen lyden av elva og ledet alle ned langs vannet.|Nede ved bussen sto læreren og talte: tjuefire av tjuefire.
Robåten|Tuva og bestemor fisket hver lørdag på det samme vannet.|En dag glapp Tuva taket i den ene åra.|Vinden dro dem mot fossen, og åra fløt vekk.|Bestemor kastet ankeret, og båten stoppet med et rykk rett før kanten.|Naboen kom med motorbåt og slepte dem trygt hjem.
Den låste døra|Ali vasket gulvene på museet etter stengetid.|En kveld sto det en dør der som han aldri hadde sett før.|Bak den gikk en trapp ned, og døra smalt igjen bak ham.|Nederst fant han et rom fullt av gullmynter og et vindu han kunne åpne.|Neste dag sto Ali på forsiden av avisa.
Hundeløpet|Jenny hadde trent hundene sine i to år for dette løpet.|Halvveis brøt den ene hunden seg løs og forsvant.|Snøen føyk, og de andre lagene kjørte forbi.|Jenny stoppet, plystret så høyt hun kunne, og lyttet.|Ut av snøen kom hunden løpende, og de gikk i mål sammen.`);
const visHist = (h, d) => bokser(h.slice(1).map((s, i) => [FDEL5[i], s, FFARG[i]]), { d, p: .5 });
const STARTER = R(`
Det smalt.|Noe skjer med en gang, og vi lurer på hva det var.|Jeg skal nå fortelle om en gang det smalt.\n«Ikke snu deg», hvisket hun.|Teksten begynner med en replikk, og vi vil vite hva som er bak.|Dette er en fortelling om to som gikk en tur.\nBrevet lå der da jeg våknet, uten frimerke og uten navn.|Vi får et mysterium med en gang.|En dag fikk jeg et brev, og det skal jeg skrive om.\nTre sekunder igjen.|Vi havner midt i handlingen.|Hei, jeg heter Per, og dette er min fortelling.\nIngen hadde åpnet den døra på hundre år.|Vi får lyst til å vite hva som er bak døra.|Det var en gang en dør, og den var ganske gammel.\nHadde jeg bare visst det da.|Vi skjønner at noe kommer til å gå galt.|Først sto jeg opp, og så spiste jeg frokost.\nPlutselig ble alt helt stille.|Stillheten varsler at noe skal skje.|I denne teksten skal jeg skrive om en stille dag.\nHun løp, uten å se seg tilbake.|Vi lurer på hva hun løper fra.|Fortellingen min handler om en som løper.`);
ferdighet({
  id: "s5-fortelling", fag: "skriving", trinn: 5, kap: "Tekster", navn: "Fortelling med spenning", ikon: "⛰️", om: "Bygg opp mot det mest spennende punktet.",
  forklar: () => [
    { t: "Gode fortellinger er bygd som et **fjell**. Vi går oppover mens det blir mer og mer spennende. På toppen er **høydepunktet**, og så går det raskt ned igjen.", f: F.svg(440, 210, A.tegn(`<path d="M20 180 L110 160 L200 120 L300 40 L410 165" fill="none" stroke="${FARGE.bla}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, .2, 2.2) + [[20, 180, "bla", "Presentasjon", "start", 204], [110, 160, "oransje", "Noe skjer", "noe", 184], [200, 120, "rod", "Det blir verre", "end", 104], [300, 40, "lilla", "Høydepunkt", "middle", 24], [410, 165, "gronn", "Løsning", "end", 194]].map(([x, y, f, t, a, ty], i) => A.inn(`<circle cx="${x}" cy="${y}" r="9" fill="${FARGE[f]}" stroke="#1d1a2f" stroke-width="2.5"/>` + F.tx(a === "noe" ? 122 : a === "end" ? x + (i === 4 ? 10 : 0) : a === "start" ? 12 : x, ty, t, { s: 16, a: a === "noe" ? "start" : a }), .5 + i * .5)).join(""), { alt: "Spenningskurve formet som et fjell", maks: 520 }) },
    { t: "Hver del har sin jobb. **Presentasjonen** er kort. Så kommer et **problem**, for uten problem blir det ingen fortelling.", f: visHist(HIST[0].slice(0, 3)) },
    { t: "Problemet må **vokse** før det løses. Løses det med en gang, rekker ikke leseren å bli spent.", f: visHist(HIST[0]) },
    { t: "**Fang leseren** med første setning. Begynn midt i noe, med en replikk eller med noe som ikke kan forklares ennå.", f: linjer([[X("Jeg skal fortelle om en gang det smalt.", "Det smalt.")]]) },
    { t: "**Vanlig feil:** *Så våknet jeg, og alt var en drøm.* Da føler leseren seg lurt. La heller personen i fortellingen løse problemet selv.", f: bokser([["Svak slutt", "Så våknet jeg.", "rod"], ["Sterk slutt", HIST[0][5], "gronn"]]) }
  ],
  oppgave(n, r) {
    const h = r.av(HIST), i = r.hel(1, 5), t = r.tall(), los = [{ t: `Slik er «${h[0]}» bygd opp:`, f: visHist(h) }], hint = "Er vi på vei opp, på toppen eller på vei ned?";
    if (n >= 2 && t < .2) { const x = r.av(STARTER), a = r.trekk(STARTER.filter(y => y !== x), 2); return V(r.sjanse(.5) ? "Hvilken åpning gjør leseren **mest nysgjerrig**?" : "Du skal skrive en spennende fortelling. Hvilken første setning er **best**?", x[0], [x[2], ...a.map(y => y[2])], x[1], { hint: "Hvilken gir deg lyst til å lese neste setning?" }); }
    if (n === 1) return t < .6 ? V(`Fortellingen heter **${h[0]}**. Hvilken del er dette?\n*${h[i]}*`, FDEL5[i - 1], r.trekk(ulikt(FDEL5, FDEL5[i - 1]).filter(y => !(i === 2 && y === FDEL5[2] || i === 3 && (y === FDEL5[1] || y === FDEL5[3]) || i === 4 && y === FDEL5[2])), 2), [{ t: FHV[i - 1] }, los[0]], { hint }) : { type: "rekke", sp: `Sett fortellingen «${h[0]}» i riktig rekkefølge.`, svar: [h[1], h[2], h[5]], hint: "Hva må skje først?", losning: los };
    if (n === 2 && t < .6 || n === 3 && t < .45) return { type: "rekke", sp: `Sett fortellingen «${h[0]}» i riktig rekkefølge.`, svar: n === 2 ? [h[1], h[2], h[4], h[5]] : h.slice(1), hint: "Se etter hva som *må* ha skjedd først.", losning: los };
    if (n <= 3 && t < .8) { const j = r.hel(1, 4), a = r.trekk(HIST.filter(y => y !== h), 2); return V(`Fortellingen «${h[0]}» har kommet hit:\n*${h[j]}*\nHva passer best rett etter?`, h[j + 1], a.map(y => y[j + 1]), [{ t: `Neste del er **${FDEL5[j].toLowerCase()}**. ${FHV[j]}` }, los[0]], { hint: "Hvem og hva handler fortellingen om?" }); }
    if (n <= 3) return V(`Hva er jobben til delen som heter **${FDEL5[i - 1].toLowerCase()}** i en fortelling?`, FHV[i - 1], r.trekk(FHV.filter((_, j) => j !== i - 1), 2), [{ t: `**${FDEL5[i - 1]}:** ${FHV[i - 1]}` }, los[0]], { hint: "Tenk på fjellet." });
    if (n === 4 && t < .6 || n === 5 && t < .4) { const l = r.trekk([0, 1, 3, 4], 3).sort(), y = r.trekk(HIST, 2); return { type: "sorter", sp: "Hvilken del av en fortelling er setningene?", kurver: l.map(k => FDEL5[k]), ting: y.flatMap(z => l.map((k, q) => [z[k + 1], q])), hint, losning: y.map(z => ({ t: `**${z[0]}**`, f: visHist(z) })) }; }
    if (t < .75) { const b = h.slice(1), a = r.av(HIST.filter(y => y !== h)), j = r.hel(1, 3); b.splice(j, 0, a[r.hel(3, 4)]); return { type: "merk", sp: "Én setning har havnet i feil fortelling. Hvilken?", biter: b, svar: [j], hint: "Hvem er med i fortellingen, og hvor er de?", losning: [{ t: `Setningen **${b[j]}** hører til «${a[0]}».` }, los[0]] }; }
    const u = r.hel(2, 4); return V(`Her mangler én del av fortellingen «${h[0]}». Hvilken?\n*${h.slice(1).filter((_, k) => k !== u - 1).join(" ")}*`, FDEL5[u - 1], ulikt(FDEL5, FDEL5[u - 1]).filter(y => u !== 2 || y !== FDEL5[2]).filter(y => u !== 3 || y !== FDEL5[1]).slice(0, 3), [{ t: `Det mangler **${FDEL5[u - 1].toLowerCase()}**: *${h[u]}*` }, los[0]], { hint: "Hopper fortellingen over noe?" });
  }
});

/* ---------- Mening og gode grunner ----------  påstand | god grunn | god grunn 2 | dårlig grunn | hvorfor den er dårlig | innvending | godt svar */
const MEN5 = R(`
Skolen bør ha et svømmebasseng.|Alle må lære å svømme for å være trygge ved vannet.|Klassen slipper å bruke en time på buss til svømmehallen.|Det er bare sånn jeg vil ha det.|Den sier ikke hvorfor det er bra for noen.|Det koster mye penger.|Ja, men andre i bygda kan leie bassenget om kvelden og betale for det.
Vi bør ha lekser i høyst en halv time.|Da får alle tid til venner og trening etter skolen.|Barn trenger hvile for å lære godt neste dag.|Lekser er det dummeste og kjedeligste som finnes.|Den forteller bare hva du synes, ikke hvorfor.|Man blir flink av å øve.|Det er sant, men en halv time hver dag er også øving.
Klassen bør dra på leirskole om vinteren.|Da kan vi lære å bygge snøhule og gå trygt på fjellet.|Leirskolen har flere ledige plasser om vinteren.|Broren min dro om vinteren, og da må vi også gjøre det.|At én har gjort det, viser ikke at det er best.|Det kan bli kaldt.|Ja, men vi kan låne varmt utstyr og sove inne.
Biblioteket bør ha åpent på søndager.|Mange familier har fri da og kan gå sammen.|Søndag er det få andre steder å være som er gratis.|Alle er enige i det, så det må være helt riktig.|Det stemmer neppe, og vi får ikke vite hvorfor.|Da må noen jobbe på en søndag.|Det stemmer, men døra kan åpnes med lånekort, uten vakt.
Vi bør samle inn klær vi har vokst fra.|Klærne kan brukes om igjen av andre.|Da trenger vi ikke å lage så mye nytt, og det er bra for miljøet.|De som ikke vil være med på det, er dumme og egoistiske.|Den angriper folk i stedet for å gi en grunn.|Noen klær er utslitt.|Ja, men de kan vi klippe opp til filler og pusseduker.
Alle bør bruke refleks på vei til skolen.|Bilføreren ser deg mye tidligere i mørket.|En refleks koster lite og veier nesten ingenting.|Refleksen min er blå.|Fargen har ingenting med saken å gjøre.|Det er lett å glemme den.|Ikke hvis den alltid henger fast på jakka.
Spill bør være med i matematikktimen.|Når det er gøy, øver man lenger uten å merke det.|I mange spill må man regne og planlegge.|Spill er best i hele verden.|Den overdriver og forklarer ingenting.|Enkelte bare leker og lærer ikke noe.|Derfor kan læreren velge spill der man må regne for å vinne.
Skolegården bør få flere trær.|Trær gir skygge på varme dager.|Fugler og insekter får et sted å bo.|Læreren min liker trær.|At noen liker det, er ikke en grunn som gjelder for alle.|Trær tar lang tid å vokse.|Det stemmer, men da er det ekstra lurt å plante dem nå.`).map(x => ({ p: x[0], g: [x[1], x[2]], d: x[3], hv: x[4], i: x[5], s: x[6] }));
const visMen = x => bokser([["Dette mener jeg", x.p, "rosa"], ["Fordi …", x.g[0], "gronn"], ["Noen vil si …", x.i, "rod"], ["Svaret mitt", x.s, "oransje"]]);
const UTVID = R(`
Jeg synes vi bør male klasserommet.|Fin tanke! Hvis vi velger lyse farger, blir det lettere å se også.|Nei, det er en teit idé. / Vi malte huset hjemme i fjor, og etterpå fikk jeg ny sykkel.|Svaret tar tak i forslaget og bygger videre på det.\nVi kan selge vafler for å tjene penger til turen.|Ja, og vi kan selge kaffe til de voksne samtidig.|Vafler er ekkelt. / Kan vi snakke om noe annet? Jeg kjeder meg litt.|Svaret legger til noe nytt som gjør ideen bedre.\nJeg vil at vi skal ha stille lesing hver morgen.|Hvor lenge tenker du? Ti minutter kunne passet for meg.|Du bestemmer ikke. / Jeg sa det først.|Et spørsmål viser at du lytter, og det hjelper den andre med å forklare mer.\nKanskje vi kan lage et skuespill om havet.|Jeg liker det. Da kan de som ikke vil stå på scenen, lage bølger av stoff.|Skuespill er for småbarn. / Greit, hvis du absolutt må. Men da får du lage alt sammen helt alene.|Svaret finner en løsning som får med flere.\nJeg er uenig. Turen blir for lang for de yngste.|Godt poeng. Hva om de yngste snur ved hytta?|Da får de skylde seg selv som ikke har trent nok. / Du er bare lat.|Du kan ta en innvending på alvor og endre forslaget ditt.\nVi trenger regler for ballbanen.|Enig. Vi kan begynne med at alle får være med i ti minutter hver.|Regler ødelegger alt, og det er alltid du som skal bestemme dem. / Ja ja. Sikkert.|Svaret gjør forslaget mer konkret.\nJeg synes ikke vi skal ha konkurranse på aktivitetsdagen.|Forstår jeg deg rett, er du redd for at noen blir lei seg?|Taperne må tåle det. / Du sier alltid nei til alt som er gøy for oss andre.|Å gjenta med egne ord viser at du har lyttet.`);
ferdighet({
  id: "s5-mening", fag: "skriving", trinn: 5, kap: "Skriv for andre", navn: "Mening og gode grunner", ikon: "💡", om: "Si hva du mener, og gi grunner som holder.",
  forklar: () => [
    { t: "Alle har lov til å mene noe. Men skal du **overbevise** andre, må du svare på spørsmålet *Hvorfor det?*", f: boble("🤔", "Hvorfor det?") },
    { t: "En **god grunn** hjelper andre enn deg selv, handler om saken og kan forklares. En dårlig grunn sier bare det samme en gang til.", f: bokser([["God grunn", MEN5[0].g[0], "gronn"], ["Dårlig grunn", MEN5[0].d, "rod"]]) },
    { t: "Tenk på hva **de som er uenige**, vil si. Svarer du på det først, blir teksten din sterkere.", f: visMen(MEN5[0]) },
    { t: "**I samtaler:** Lytt først. Bygg videre på det andre sier: *Ja, og da kan vi …* Er du uenig, svarer du på saken og ikke på personen.", f: bokser([["Forslag", UTVID[1][0], "bla"], ["Bygg videre", UTVID[1][1], "gronn"]]) },
    { t: "**Vanlig feil:** *Alle synes det.* Stemmer det? Som regel vet du det ikke. Skriv heller en grunn du kan stå for.", f: linjer([[X("Alle synes det.", "Mange familier har fri på søndager.")]]) }
  ],
  oppgave(n, r) {
    const x = r.av(MEN5), t = r.tall(), an = MEN5.filter(y => y !== x), los = { t: `Slik henger det sammen:`, f: visMen(x) };
    if (n <= 2 && t < .4) { const g = r.av(x.g); return V(`Hva er en **god grunn** til dette?\n*${x.p}*`, g, [x.d, r.av(an).g[0]], [{ t: `Grunnen forklarer hvorfor det er bra. Denne holder ikke: *${x.d}* ${x.hv}` }, los], { hint: "Still spørsmålet *Hvorfor det?*", hvis: { [x.d]: x.hv } }); }
    if (n === 1 && t < .75) { const l = r.trekk(MEN5, 3); return { type: "par", sp: "Finn grunnen som passer til hver mening.", par: l.map(y => [y.p, r.av(y.g)]), hint: "Hva handler grunnen om?", losning: l.map(y => ({ t: `**${y.p}** Fordi: ${y.g[0]}` })) }; }
    if (n <= 3 && t < (n < 3 ? .75 : .35)) { const l = r.trekk(MEN5, 3); return { type: "sorter", sp: "Er grunnene gode eller dårlige?", kurver: ["God grunn", "Dårlig grunn"], ting: l.flatMap(y => [[`${y.p} Fordi: ${r.av(y.g)}`, 0], [`${y.p} Fordi: ${y.d}`, 1]]).filter((_, i) => i < 5), hint: "En god grunn svarer på *Hvorfor?*", losning: l.map(y => ({ t: `Dårlig: *${y.d}* ${y.hv}` })) }; }
    if (n <= 3 && t < .8 || n === 4 && t < .3) { const u = r.av(UTVID); return V(`En i gruppa sier:\n*${u[0]}*\nHvilket svar hjelper samtalen **videre**?`, u[1], u[2].split(" / "), u[3], { hint: "Hvilket svar viser at du har lyttet?" }); }
    if (n <= 3) { const i = r.hel(0, 1), l = [x.p, x.i]; return V(`Hva er setningen: en **mening** eller en **grunn**?\nSaken gjelder dette: ${x.p}\n*${i ? x.g[1] : x.p}*`, i ? "En grunn" : "En mening", [i ? "En mening" : "En grunn", "En innvending"], los, { hint: "Sier setningen hva noen vil, eller hvorfor?" }); }
    if (t < .6) return V(`Du mener dette: *${x.p}*\nNoen sier: *${x.i}*\nHva er det **beste svaret**?`, x.s, [r.sjanse(.5) ? "Det er feil, og det vet alle som har tenkt seg om litt." : "Hvis du mener det, forstår du ingenting.", an[r.hel(0, 6)].s], [{ t: "Et godt svar tar innvendingen på alvor og viser en løsning." }, los], { hint: "Hvilket svar handler om det den andre sa?" });
    if (n === 4 || t < .8) return { type: "rekke", sp: "Bygg teksten: mening, grunn, innvending og svar.", svar: [`Jeg mener dette: ${x.p}`, `En viktig grunn er denne: ${x.g[r.hel(0, 1)]}`, `Noen vil si: ${x.i}`, x.s], hint: "Svaret må komme rett etter innvendingen.", losning: los };
    const y = r.av(an); return { type: "flervalg", sp: `Hvilke setninger **støtter** denne meningen?\n*${x.p}*`, riktige: x.g, feil: [x.i, x.d, y.g[0]], hint: "Én av setningene er en innvending, og én handler om noe annet.", losning: [{ t: `*${x.i}* er en innvending. *${y.g[0]}* handler om en annen sak.` }, los] };
  }
});

/* ---------- Tilbakemelding og bearbeiding ----------  kriterium | setning i en elevtekst | nyttig tilbakemelding | uklar | sårende eller utenfor | bedre versjon */
const KRIT = ["Stor bokstav og punktum", "Tydelig rekkefølge", "Presise ord", "Forklarer hvorfor", "Ikke gjentakelser", "Riktig verbtid"], TILB = R(`
0|vi kom fram til hytta det var kaldt|Sett punktum etter *hytta*, og begynn begge setningene med stor bokstav.|Dette kan bli bedre hvis du jobber litt mer med det.|Kan du ikke skrive engang? Dette burde du ha lært i første klasse.|Vi kom fram til hytta. Det var kaldt.
0|hunden bjeffet jeg åpnet døra|Her er det to setninger. Skill dem med punktum etter *bjeffet*.|Noe er feil her, men jeg vet ikke helt hva det er.|Så slurvete du er! Du gidder visst aldri å lese gjennom.|Hunden bjeffet. Jeg åpnet døra.
1|Vi spiste kaka. Først bakte vi den.|Bytt om på de to setningene, så kommer ting i den rekkefølgen de skjedde.|Rekkefølgen er rar.|Skjønner ingenting av det du skriver.|Først bakte vi kaka. Så spiste vi den.
1|Til slutt tennes bålet. Samle ved først.|Begynn med veden, og ta bålet etterpå.|Ganske bra, men det er litt rot i teksten.|Du klarer jo aldri å holde orden på noe.|Samle ved først. Tenn bålet til slutt.
2|Mannen gikk ut av banken med en ting.|Bytt ut *en ting* med det han bar på.|Bruk bedre ord.|Så dårlig ordforråd du har. Les en bok!|Mannen gikk ut av banken med en grønn koffert.
2|Det var et fint dyr på jordet.|Fortell hvilket dyr det var, og hva som var fint med det.|Denne setningen kan bli mye bedre enn den er nå.|Hvem bryr seg om dyr? Du skriver alltid så kjedelige ting.|En brun hest med hvit man sto på jordet.
3|Vi bør få lengre friminutt.|Legg til en grunn. Bruk gjerne ordet *fordi*.|Skriv mer, for dette var litt kort.|Bare en som er dum, kan mene noe sånt.|Vi bør få lengre friminutt fordi vi lærer bedre når vi har beveget oss.
3|Boka var god.|Fortell hva som gjorde den god, for eksempel personene eller slutten.|Helt grei setning.|Den boka er jo teit.|Boka var god fordi jeg aldri klarte å gjette hva som kom til å skje.
4|Og så løp vi. Og så falt jeg. Og så lo vi.|Tre setninger begynner med *og så*. Prøv *plutselig* eller *etterpå* på to av dem.|Litt kjedelig språk.|Gjesp. Kjempekjedelig.|Vi løp. Plutselig falt jeg. Etterpå lo vi.
4|Skipet var stort. Skipet var svart. Skipet var gammelt.|Slå sammen setningene, så står *skipet* bare én gang.|Det ble veldig mye skip her, synes jeg.|Kan du bare ett ord? Selv lillebroren min skriver bedre.|Skipet var stort, svart og gammelt.
5|Vi syklet hele dagen, og så spiser vi pølser.|Resten av teksten er i fortid. Bytt *spiser* med *spiste*.|Sjekk verbene.|Det der er feil, som vanlig. Du lærer visst aldri noe.|Vi syklet hele dagen, og så spiste vi pølser.
5|I går får jeg en ny sekk.|*I går* er fortid, så *får* bør bli *fikk*.|Det er feil verb et sted i setningen.|Lær deg norsk før du skriver noe.|I går fikk jeg en ny sekk.`).map(x => ({ k: +x[0], s: x[1], b: x[2], u: x[3], d: x[4], e: x[5] }));
const TSLAG = ["Nyttig: sier hva og hvordan", "Uklar: hjelper ikke videre", "Sårer: handler om personen"];
const STJ = R(`Jeg likte replikkene, for de fikk meg til å le.|0\nÅpningen gjorde meg nysgjerrig med en gang.|0\nDu har delt teksten i avsnitt, så den er lett å lese.|0\nJeg ser stranda for meg når du skriver om tanglukta.|0\nDu forklarer godt hvorfor du mener det.|0\nOrdet *lusket* passer perfekt der.|0
Kunne du skrevet litt mer om hvordan huset så ut?|1\nJeg skulle ønske jeg fikk vite hvorfor hun løp.|1\nPrøv å begynne noen av setningene med noe annet enn *så*.|1\nTa gjerne med én grunn til.|1\nSlutten kommer brått. Kan du legge til en setning?|1\nSett inn punktum der jeg har satt en strek.|1`);
ferdighet({
  id: "s5-tilbakemelding", fag: "skriving", trinn: 5, kap: "Skriv for andre", navn: "Gi og få tilbakemelding", ikon: "⭐⭐", om: "To stjerner og et ønske, og så gjør du teksten bedre.",
  forklar: () => [
    { t: "Alle som skriver bøker, får hjelp av noen som leser først. En god leser gir **to stjerner og et ønske**: to ting som virker, og én ting som kan bli bedre.", f: bokser([["⭐", STJ[1][0], "gul"], ["⭐", STJ[2][0], "gul"], ["🌠 Ønske", STJ[7][0], "bla"]]) },
    { t: "Se etter det dere er blitt enige om, for eksempel *presise ord* eller *stor bokstav og punktum*. Det kalles **kriterier**. Ta ett om gangen.", f: linjer(KRIT.slice(0, 4).map((k, i) => [[`☐ ${k}`, ["bla", "oransje", "lilla", "gronn"][i]]])) },
    { t: "En **nyttig** tilbakemelding sier *hva* og *hvordan*. *Bruk bedre ord* hjelper lite. Skriv heller hvilket ord, og hva som kan gjøres.", f: bokser([["Uklar", TILB[4].u, "rod"], ["Nyttig", TILB[4].b, "gronn"]]) },
    { t: "Snakk om **teksten**, aldri om personen. *Her mangler et punktum* er greit. *Du er slurvete* er ikke greit.", f: linjer([[X("Du er slurvete.", "Her mangler et punktum.")]]) },
    { t: "Når du **får** tilbakemelding: Les den to ganger, og prøv den ut. Så bestemmer du selv hva du vil endre.", f: bokser([["Før", TILB[8].s, "graa"], ["Tilbakemelding", TILB[8].b, "bla"], ["Etter", TILB[8].e, "gronn"]]) }
  ],
  oppgave(n, r) {
    const x = r.av(TILB), t = r.tall(), an = TILB.filter(y => y !== x), los = { t: x.b, f: bokser([["Før", x.s, "graa"], ["Etter", x.e, "gronn"]]) };
    if (n === 1 && t < .4) { const l = jevnt(r, STJ.map(y => [y[0], +y[1]]), 1, [0, 1], 3); return { type: "sorter", sp: "Er det en stjerne eller et ønske?", kurver: ["⭐ Dette er bra", "🌠 Dette kan bli bedre"], ting: l, hint: "Et ønske sier hva du kan endre.", losning: l.slice(0, 4).map(y => ({ t: `*${y[0]}* er ${y[1] ? "et ønske" : "en stjerne"}.` })) }; }
    if (n <= 2 && t < .7 || n === 3 && t < .3) return V(`En medelev har skrevet dette:\n*${x.s}*\nHvilken tilbakemelding er **mest nyttig**?`, x.b, [x.u, x.d], [{ t: `Den sier både hva som kan endres, og hvordan. *${x.u}* er for uklar, og *${x.d}* sårer uten å hjelpe.` }, los], { hint: "Hvilken forteller deg hva du kan gjøre?", hvis: { [x.u]: "Den er ikke sint, men du vet ikke hva du skal gjøre.", [x.d]: "Den sårer, og den hjelper ikke." } });
    if (n <= 3 && t < (n < 3 ? 1 : .55)) { const l = r.trekk(TILB, n === 1 ? 2 : 3); return { type: "sorter", sp: "Hva slags tilbakemeldinger er dette?", kurver: n === 1 ? [TSLAG[0], TSLAG[2]] : TSLAG, ting: n === 1 ? l.flatMap(y => [[y.b, 0], [y.d, 1]]) : [[l[0].b, 0], [l[1].b, 0], [l[1].u, 1], [l[2].u, 1], [l[0].d, 2], [l[2].d, 2]], hint: "Handler den om teksten eller om personen?", losning: l.map(y => ({ t: `Til teksten *${y.s}* er dette nyttig: ${y.b}` })) }; }
    if (n === 3 || n === 4 && t < .35) return V(`Hva bør den som har skrevet dette, øve på?\n*${x.s}*`, KRIT[x.k], r.trekk(KRIT.filter((_, i) => i !== x.k && !(x.k + i === 5 && [2, 3].includes(i))), 3), [{ t: `Kriteriet er **${KRIT[x.k].toLowerCase()}**.` }, los], { hint: "Les teksten sakte. Hva stopper du opp ved?" });
    if (n === 4 && t < .75 || n === 5 && t < .3) return V(`Teksten: *${x.s}*\nTilbakemeldingen: *${x.b.replace(/\*/g, "")}*\nHvilken ny versjon følger tilbakemeldingen?`, x.e, [x.s.replace(/^./, b => b.toUpperCase()).replace(/\.?$/, "!"), r.av(an.filter(y => y.k !== x.k)).e], los, { hint: "Gjør nøyaktig det tilbakemeldingen sier." });
    if (n === 5 && t < .75) { const y = r.av(TILB.filter(z => z.k === 0 || z.k === 5)); return { type: "tekst", sp: `Bruk tilbakemeldingen og **rett teksten**.\n*${y.b.replace(/\*/g, "")}*`, start: y.s, svar: y.e, noye: true, hint: "Endre bare det tilbakemeldingen handler om.", losning: { t: y.b, f: bokser([["Før", y.s, "graa"], ["Etter", y.e, "gronn"]]) } }; }
    const l = r.trekk(TILB.filter((y, i) => i % 2 === 0), 3); return { type: "par", sp: "Hvilken tilbakemelding passer til hvilken tekst?", par: l.map(y => [y.s, y.b]), hint: "Finn det som kan bli bedre i hver tekst først.", losning: l.map(y => ({ t: `*${y.s}* → **${KRIT[y.k]}**: ${y.b}` })) };
  }
});

/* ---------- Tastatur ----------  finger (0–7 fra venstre lillefinger) | taster */
const FINGER = ["venstre lillefinger", "venstre ringfinger", "venstre langfinger", "venstre pekefinger", "høyre pekefinger", "høyre langfinger", "høyre ringfinger", "høyre lillefinger"], TAST = ["qaz", "wsx", "edc", "rfvtgb", "yhnujm", "ik", "ol", "pøåæ"], FF = ["rod", "oransje", "gul", "gronn", "turkis", "bla", "lilla", "rosa"], RAD = ["qwertyuiopå", "asdfghjkløæ", "zxcvbnm"], fingerTil = b => TAST.findIndex(t => t.includes(b));
const tastatur = (lys = [], alle) => F.svg(440, 150, RAD.map((rad, y) => [...rad].map((b, x) => { const p = alle || lys.includes(b), X0 = 8 + x * 38 + y * 11, Y0 = 8 + y * 44; return `<rect x="${X0}" y="${Y0}" width="34" height="38" rx="8" fill="${p ? FARGE[FF[fingerTil(b)]] : FARGE.graa}" fill-opacity="${p ? 1 : .25}" stroke="${"fj".includes(b) ? "currentColor" : "none"}" stroke-width="2.5"/>` + F.tx(X0 + 17, Y0 + 26, b, { s: 18, ...(p ? { f: "#1d1a2f" } : {}) }); }).join("")).join(""), { alt: "Tastatur med farge for hver finger", maks: 520 });
const TORD = "fjell,skjold,dal,sal,klasse,falk,ask,fjøl,skål,kald".split(","), TS = ["Raske rever løper over jordet.", "Ti tomme tønner trillet nedover trappa.", "Vi møtes ved brua klokka åtte.", "Fire flinke fotballspillere fant fram.", "Båten la fra kai i morges.", "Hun skrev hele boka på ett år.", "Kan du hente nøkkelen?", "Lampa blinket tre ganger.", "Sekken er tung, men turen er kort.", "Det regnet, så vi løp hjem.", "Hvor er kartet?", "Månen lyste over havet.", "Ola, kom og se!", "Vi seiler nordover i natt.", "Pass på, isen er tynn!", "Kaia fant et kart, en kniv og et kompass.", "Hvem låste døra?", "Alle dro hjem, men Per ble igjen.", "Skipet het «Havørna».", "«Kom hit!» ropte hun.", "Er det lov å fiske her, eller må vi ha kort?", "Lars, Ida og Sana vant.", "Toget gikk 08.15.", "Bruk hansker: Det er kaldt!"];
const VANER = R(`Hold pekefingrene på F og J når du hviler.|1\nSe på skjermen, ikke på tastene.|1\nBruk alle fingrene.|1\nTa det rolig i starten. Farten kommer av seg selv.|1\nSitt med senkede skuldre og føttene i gulvet.|1\nTa små pauser og rist løs hendene.|1\nTrykk mellomrom med tommelen.|1\nSkriv alt med én finger.|0\nTrykk så hardt du kan.|0\nStirr på fingrene hele tida.|0\nHast av gårde, og rett alt etterpå.|0\nSitt krumbøyd helt inntil skjermen.|0`), SNAR = R(`Angre det siste du gjorde|Ctrl + Z\nKopiere det du har merket|Ctrl + C\nLime inn|Ctrl + V\nLagre|Ctrl + S\nKlippe ut det du har merket|Ctrl + X\nMerke alt|Ctrl + A\nSøke etter et ord i teksten|Ctrl + F`);
ferdighet({
  id: "s5-tastatur", fag: "skriving", trinn: 5, kap: "Skriv for andre", navn: "Skriv med alle fingrene", ikon: "⌨️", om: "Finn riktig finger, og skriv av uten feil.", uprovd: true,
  forklar: () => [
    { t: "Når fingrene **finner tastene selv**, kan hodet bruke all kraft på det du vil si. Det kalles å skrive *touch*.", f: tastatur([], true) },
    { t: "Legg pekefingrene på **F** og **J**. Kjenn etter: De to tastene har en liten kant. Resten av fingrene legger seg på tastene ved siden av.", f: tastatur([..."asdfjklø"]) },
    { t: "Hver finger har sine egne taster, rett over og rett under. Venstre pekefinger tar for eksempel **R, T, F, G, V** og **B**.", f: tastatur([..."rtfgvb"]) },
    { t: "Tommelen tar **mellomrom**. For å få stor bokstav holder du **Shift** med lillefingeren på den *andre* hånda.", f: linjer([[["Shift", "graa", "høyre lillefinger"], "+", ["f", "gronn", "venstre pekefinger"], "=", ["F", "gronn"]]]) },
    { t: "**Vanlig feil:** å skynde seg. Skriv sakte og riktig først. Farten kommer når du har øvd litt hver dag.", f: bokser([["Først", "riktig", "gronn"], ["Så", "fort", "bla"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), b = r.av([..."qazwsxedcrfvtgbyhnujmikolpøåæ"]), k = fingerTil(b), los = { t: `**${b.toUpperCase()}** trykkes med **${FINGER[k]}**.`, f: tastatur([...TAST[k]]) };
    if (n <= 2 && t < .45) return V(`Hvilken finger bruker du på tasten **${b.toUpperCase()}**?`, FINGER[k], ulikt([FINGER[7 - k], FINGER[k < 4 ? (k + 1) % 4 : 4 + (k - 3) % 4], FINGER[k < 4 ? (k + 3) % 4 : 4 + (k - 1) % 4]], FINGER[k]), los, { fig: n === 1 ? tastatur([b]) : undefined, hint: "Pekefingrene ligger på F og J." });
    if (n === 1 && t < .8) { const o = r.av(TORD); return { type: "tekst", sp: `Skriv av ordet: **${o}**`, svar: o, noye: true, haand: false, hint: "Legg pekefingrene på F og J.", losning: { t: `Fingrene som skrev **${o}**, er farget her.`, f: tastatur([...o]) } }; }
    if (n <= 2 && t < .8 || n === 3 && t < .2) { const g = r.trekk(VANER.filter(x => x[1] === "1"), 3), d = r.trekk(VANER.filter(x => x[1] === "0"), 2); return { type: "flervalg", sp: "Hvilke skrivevaner er lure?", riktige: g.map(x => x[0]), feil: d.map(x => x[0]), hint: "Tenk på både kroppen og farten.", losning: d.map(x => ({ t: `*${x[0]}* er ikke lurt. Gode vaner er rolige, rette og avslappede.` })) }; }
    if (n <= 3 && t < (n < 3 ? 1 : .4)) { const g = r.trekk([0, 1, 2, 3, 4, 5, 6, 7], 3).sort(), l = g.flatMap((i, q) => r.trekk([...TAST[i]], 2).map(c => [c.toUpperCase(), q])); return { type: "sorter", sp: "Hvilken finger hører tastene til?", kurver: g.map(i => stor(FINGER[i])), ting: l, hint: "Hver finger har tastene rett over og rett under seg.", losning: { t: "Hver farge er én finger.", f: tastatur([], true) } }; }
    if (n === 4 && t < .35 || n === 3 && t < .55) { const l = r.trekk(SNAR, 3); return n === 4 ? { type: "par", sp: "Hvilken hurtigtast gjør hva? *(På Mac og iPad bruker du ⌘ i stedet for Ctrl.)*", par: l, hint: "Mange av bokstavene ligner på det engelske ordet.", losning: l.map(x => ({ t: `**${x[1]}**: ${x[0]}` })) } : V(`Du vil gjøre dette: *${l[0][0]}*. Hvilken hurtigtast bruker du?`, l[0][1], [l[1][1], l[2][1]], `**${l[0][1]}**: ${l[0][0]}. På Mac og iPad bruker du ⌘ i stedet for Ctrl.`, { hint: "C kommer av det engelske ordet *copy*." }); }
    const l = TS.filter(s => n < 5 ? s.length < 34 : 1), s = n === 5 ? r.trekk(TS, 2).join(" ") : r.av(l); return { type: "tekst", sp: `Skriv av **helt nøyaktig**, uten å se på fingrene.\n${s}`, svar: s, noye: true, hint: "Sjekk stor bokstav, komma og tegnet til slutt.", losning: `Slik skal det stå: *${s}* Sammenlign tegn for tegn.` };
  }
});
}
