/* Stjernereisen: skriving, 8. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-8.js. */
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

const EGET = /^(Maryam|Jonas|Ida)\b/, liten = s => EGET.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const tidRad = v => F.tabell([["Tid", "Verb"], ["infinitiv", "å " + v.inf], ["presens (nå)", v.pres], ["preteritum (i går)", v.pret.join(" / ")], ["presens perfektum", "har " + v.perf.join(" / ")], ["preteritum perfektum", "hadde " + v.perf.join(" / ")]]);
// Former som ligner, men som ikke finnes: «drikket», «gådde»
const falske = (v, ...ikke) => { const s = v.inf.replace(/e$/, ""), kort = !/e$/.test(v.inf) || v.inf.length < 3; return ulikt(kort ? [v.inf + "dd", v.inf + "dde", v.inf + "et"] : [s + "et", s.replace(/(.)\1$/, "$1") + "te", s + "a"], v.inf, v.pres, ...v.pret, ...v.perf, ...ikke); };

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
}
