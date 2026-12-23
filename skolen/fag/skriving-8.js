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
  bm: former(`hjem|heim\nhjemme|heime\nglem|gløm\nglemte|glømte\nglemt|glømt\noverrasket|overraska\nbodd|budd\nbodde|budde\ntrodd|trudd\ntrodde|trudde\nhåndskrevne|handskrevne\nhvit|kvit\nhvitt|kvitt\nhvite|kvite\ngammel|gammal\ngammelt|gammalt\nhøy|høg\nlille|vesle\ntrøtt|trett\ntror|trur\nsynes|syns\novenfor|ovafor\nverken|hverken\nstekes|steikes\nmøblene|møbla\ntordnet|tordna\njobbet|jobba\nintervjuet|intervjua\nskolegård|skolegard\ndataspill|dataspell\nvennskapsbånd|vennskapsband\nregnbue|regnboge\nhvis|viss\nbet|beit\ngrep|greip\nskrek|skreik\nsto|stod\nannet|anna\nøvd|øvet\nhøye|høge\nhøyt|høgt\nlav|låg\nlavt|lågt\nlave|låge\nselv|sjøl\nverdt|verd\ntv-skjerm|TV-skjerm\ntv-serier|TV-serier`),
  nn: former(`vere|vera\ngjere|gjera\nseie|seia\nauge|augo\nauga|augo\nvindauge|vindaugo\nvindauga|vindaugo\ntenkjer|tenker\nkvifor|korfor\nfrå|ifrå\nde|dokker\ndykkar|dokkar\nmoglegheiter|mogelegheiter\nvart|blei\ngonger|gongar\nkome|komme\nsteikjer|steiker\nsøstera|systera\nspela|spelt\ngammal|gamal\nsommar|sumar\nhenne|ho\nno|nå\nenno|ennå\nvi|me\nmedan|mens\nbyrje|byrja/begynne/begynna\ntreng|trenger/trengjer\nblei|vart\nhjelpe|hjelpa\nnokre|nokon\nmogeleg|mogleg\nmogleg|mogeleg\ndykk|dokker\ndersom|om/viss\nviss|dersom/om\nogså|òg\nbilete|bilde\nbileta|bilda\nbiletet|bildet\nskule|skole\nskulen|skolen\nskular|skolar\nskulane|skolane\nprøvd|prøvt\nlevd|levt\nbygd|bygt\nbudd|butt\ntrudd|trutt\nnådd|nått\nsydd|sytt\nskjedd|skjett\nblir|vert\nsøster|syster\nbyggjer|bygger\nringjer|ringer\nsteiker|steikjer\nflyg|flyr\nauget|auga\nvindauget|vindauga\nkjenslene|følelsane\nsenga|sengja\nså|so`)
};
const orda = s => s.split(/([A-Za-zÆØÅæøåé-]+)/), godta = (o, m) => {
  if (o.deler) return { ...o, deler: o.deler.map(d => godta(d, m)) };
  if (o.fast) { const { fast, ...q } = o; return q; }                              // fast: bare de svarene som står der
  if (o.type !== "tekst") return o;
  const l = [].concat(o.svar).flatMap(s => / i stedet/.test(s) || s === "i stedet" ? [s, s.replace("i stedet", "isteden")] : /\bkvar (bur|kjem|er)\b/i.test(s) || /^kvar$/i.test(s) && /Kvar bur|___ (bur|kjem|er) /.test(o.sp) ? [s, s.replace(/^kvar$|\bkvar(?= (bur|kjem|er)\b)/i, k => k[0] === "K" ? "Kor" : "kor")] : [s]), kjent = new Set(orda(o.start || "")), alle = s => orda(s).reduce((a, w) => { const b = [w, ...(kjent.has(w) ? [] : m[w.toLowerCase()] || []).map(y => w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? stor(y) : y)]; return a.length * b.length > 300 ? a.map(x => x + w) : a.flatMap(x => b.map(y => x + y)); }, [""]);
  return { ...o, svar: [...new Set([...l, ...l.flatMap(alle)])].filter(s => s !== o.start).slice(0, 300) };
};
const ferdighet = f => globalThis.ferdighet({ ...f, oppgave: (n, r) => godta(f.oppgave(n, r), GODTA[/nynorsk|oversette/.test(f.id) ? "nn" : "bm"]) });

/* ---------- Figurer av tekst (HTML, så linjene brytes på mobil) ---------- */
const hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`;
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:4px 10px;border-radius:11px;border:2.5px solid ${hx(f)};background:${hx(f)}2b;line-height:1.3;vertical-align:top">${T(t)}${under ? `<small style="display:block;font-size:12.5px;font-weight:700;opacity:.85">${T(under)}</small>` : ""}</span>`;
// Setning av biter: "tekst", ["ord", farge, merkelapp], K (komma som faller ned) eller X("feil", "rett")
const K = { k: "," }, X = (feil, rett) => ({ feil, rett });
const fall = (t, d) => `<b ${an("flytt", d, .8)}--fx:0px;--fy:-34px;--tx:0px;--ty:0px;display:inline-block;color:var(--rod);font-size:1.5em;line-height:.7">${escT(t)}</b>`;
const setn = (l, { d = .2, p = .5, s = 20 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:700;line-height:2.1;text-align:center;padding:4px 2px">` + [].concat(l).map(x => typeof x === "string" ? T(x) : Array.isArray(x) ? brik(x[0], x[1], x[2], n += p) : x.k ? fall(x.k, n += p + .3) : `<s style="color:var(--rod);text-decoration-thickness:3px">${T(x.feil)}</s> <span ${an("inn", n += p)}display:inline-block;color:var(--gronn)">${T(x.rett)}</span>`).join(" ").replace(/ \.$/, ".").replace(/ (<b class="a-flytt)/g, "$1") + "</div>"; };
// Flere setninger under hverandre, som kommer etter tur
const linjer = (l, { d = .2, p = .7, s = 18 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
// Bokser under hverandre: [[tittel, tekst, farge], …], til oppbygging av tekster
const bokser = (l, { d = .2, p = .7 } = {}) => `<div style="flex:1 1 100%;max-width:520px;margin:0 auto">${l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:12px;border-left:8px solid ${hx(f)};background:${hx(f)}22;font-size:16px;line-height:1.4"><b>${T(a)}</b>${b ? "<br>" + T(b) : ""}</div>`).join("")}</div>`;
const boble = (_, t, d = .2) => `<div ${an("inn", d)}margin:6px auto;max-width:520px;text-align:center"><span style="display:inline-block;border:2px solid var(--ink);border-radius:12px;padding:7px 14px;font-weight:700;font-size:18px;text-align:left">${T(t)}</span></div>`;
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
Vi trenger tre ting[:|;|.] mel, egg og melk.|k\nHusk dette[:|;|.] lue, votter og drikke.|k\nTreneren sa det enkelt[:|;|,] «Dere var best.»|k\nPå skiltet sto det[:|;|,] «Bading forbudt».|k\nJeg har bare ett ønske[:|;|.] å få sove.|k\nTre land grenser til Norge[:|;|.] Sverige, Finland og Russland.|k\nDet er én ting jeg ikke tåler[:|;|.] urettferdighet.|k\nDette må du ha med[:|;|.] pass, billett og penger.|k\nHan hadde bare én drøm[:|;|.] å se havet.|k\nPå døra hang en lapp[:|;|,] «Straks tilbake.»|k\nHun spiller tre instrumenter[:|;|.] fele, piano og trommer.|k\nLæreren spurte[:|;|,] «Hvem vil begynne?»|k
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
  oppgave: (n, r) => tungt(n, r, () => {
    const t = r.tall();
    if (t < (n < 3 ? .45 : .25)) return klass(r, n, JOBB, TEGNN, { sp: x => `Hvilket tegn passer til denne jobben?\n*${x}*`, finn: k => `Hva bruker vi **${["kolon", "semikolon", "tankestrek", "hermetegn"][k]}** til?`, sort: "Hvilket tegn gjør jobben?", antall: 1, hint: "Lag en liten setning i hodet der tegnet er med." });
    if (n >= 2 && t < .5) { const f = r.trekk(SEMIF, 3), s = r.av(SEMIR); return V("I hvilken setning er **semikolon** riktig brukt?", s, f.map(x => x[0]), [{ t: "Semikolon står mellom to helsetninger som begge kan stå alene.", f: setn(s.split(/(;)/).map((x, i) => i === 1 ? [";", "rod"] : [x.trim(), "bla", "helsetning"])) }], { hvis: Object.fromEntries(f), hint: "Kan begge delene stå alene med punktum etter?" }); }
    const x = r.av(TEGN.filter(y => n > 2 || y[1] === "k" || y[1] === "h")), a = alle3(x[0]), los = { t: TREGEL[x[1]], f: setn([a[0]], { s: 18 }) };
    if (n >= 4 && "kh".includes(x[1]) && r.sjanse(.6)) return { type: "tekst", sp: "Rett **tegnsettingen** i setningen.", start: r.av(a.slice(1).filter(y => y.replace(/[«»]/g, '"') !== a[0].replace(/[«»]/g, '"'))), svar: ulikt([a[0], a[0].replace(/: (?!«)/, " – ")]), noye: true, tegn: [":", "–", "«", "»", ","], hint: x[1] === "k" ? "Peker setningen fram mot noe?" : "Hvor skal hermetegn og komma stå?", losning: los };
    return V("Hvilken setning har riktige tegn?", a[0], a.slice(1), los, { hint: { k: "Setningen peker fram mot noe.", f: "Lang eller kort strek? Med eller uten mellomrom?", i: "Lang eller kort strek? Med eller uten mellomrom?", b: "Dette er ett sammensatt ord.", h: "Se nøye på hermetegnene og tegnet ved siden av." }[x[1]] });
  }, tegn8)
});

/* ---------- Sterke og svake verb ---------- */
const DOBB = R(`
Bildet [hang|hengte] på veggen.|h\nHun [hengte|hang] opp bildet.|h\nJakka [hang|hengte] på knaggen.|h\nHan [hengte|hang] jakka på knaggen.|h\nLåven [brant|brente] i natt.|b\nVi [brente|brant] bål på stranda.|b\nHun [brente|brant] det gamle brevet.|b\nLysene [brant|brente] hele kvelden.|b\nDøra [smalt|smelte] igjen av seg selv.|s\nHan [smelte|smalt] igjen døra.|s\nDet [smalt|smelte] i vinduet.|s\nDøra sto og [slang|slengte] i vinden.|l\nHun [slengte|slang] sekken på gulvet.|l`);
const DREGEL = { h: "*henge – hang*: Noe henger av seg selv. *henge – hengte*: Noen henger opp noe.", b: "*brenne – brant*: Noe brenner. *brenne – brente*: Noen brenner noe.", s: "*smelle – smalt*: Det smeller. *smelle – smelte*: Noen smeller med noe.", l: "*slenge – slang*: Noe slenger fram og tilbake. *slenge – slengte*: Noen kaster noe." };
const verbFasit = v => [{ t: v.t === "s" ? `**Å ${v.inf}** er et **sterkt** verb: Preteritum har ingen endelse, og vokalen skifter ofte.` : `**Å ${v.inf}** er et **svakt** verb: Preteritum får en endelse (*-te, -de, -dde, -et* eller *-a*).`, f: tidRad(v) }];
ferdighet({
  id: "s8-sterke-svake", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Sterke og svake verb", ikon: "–te", om: "Drikke, drakk, drukket.",
  forklar: () => [
    { t: "{bla:Svake verb} får en **endelse** i preteritum: *kaste – kastet, lese – leste, bo – bodde*. {rod:Sterke verb} får **ingen endelse**, men skifter ofte vokal: *drikke – drakk*.", f: F.tabell([["Svakt", "Sterkt"], ["les{bla:te}", "dr{rod:a}kk"], ["bo{bla:dde}", "skr{rod:e}v"], ["kast{bla:et}", "g{rod:i}kk"]]) },
    { t: "Mange sterke verb følger **mønstre**. Kan du ett, kan du flere.", f: F.tabell([["Mønster", "Eksempler"], ["i – a – u", "drikke, drakk, drukket\nfinne, fant, funnet"], ["i – e – e", "skrive, skrev, skrevet\ngripe, grep, grepet"], ["æ/e – a – å", "bære, bar, båret\nstjele, stjal, stjålet"]]) },
    { t: "Noen verb finnes i **to utgaver**. Den sterke brukes når noe skjer *av seg selv*, den svake når *noen gjør noe med noe*.", f: linjer([["Bildet", ["hang", "rod", "av seg selv"], "på veggen."], ["Hun", ["hengte", "bla", "noen gjør det"], "opp bildet."]], { p: 1 }) },
    { t: "Slik er det også med *brenne*: Huset **brant**. Hun **brente** brevet. **Triks:** Har setningen et objekt, er det nesten alltid den svake formen.", f: linjer([["Huset", ["brant", "rod"], "."], ["Hun", ["brente", "bla"], ["brevet", "gronn", "objekt"], "."]], { p: 1 }) },
    { t: "**Vanlig feil:** å lage svake former av sterke verb. Slå opp i ordboka når du er i tvil.", f: linjer([[X("har drikket", "har drukket")], [X("har stjelt", "har stjålet")], [X("springte", "sprang")]]) }
  ],
  oppgave: (n, r) => tungt(n, r, () => {
    const t = r.tall(), v = r.av(VERB);
    if (n <= 2 && t < .4) { const a = r.trekk(VERB.filter(x => x.t === "s"), n + 2), b = r.trekk(VERB.filter(x => x.t === "u"), n + 2); return { type: "sorter", sp: "Er verbet sterkt eller svakt?", kurver: ["Sterkt", "Svakt"], ting: [...a.map(x => ["å " + x.inf, 0]), ...b.map(x => ["å " + x.inf, 1])], hint: "Si *i går …* foran. Får verbet en endelse?", losning: [...a.slice(0, 2), ...b.slice(0, 2)].flatMap(verbFasit) }; }
    if (n >= 2 && t < .55) { const x = r.av(DOBB); return { type: "fyll", sp: "Velg riktig verbform.", tekst: x[0], hint: "Skjer det av seg selv, eller gjør noen noe med noe?", losning: { t: DREGEL[x[1]], f: setn([hel(x[0])], { s: 18 }) } }; }
    const s = r.av(VERB.filter(x => x.t === "s"));
    if (n >= 3 && t < .8) { const p = r.sjanse(.5), sv = p ? s.perf : s.pret; return { type: "tekst", sp: `Skriv riktig form av **å ${s.inf}**.\n*${p ? "Jeg har" : "I går"} ___${p ? "" : " jeg"}*`, svar: sv, haand: false, hint: "Det er et sterkt verb, så vokalen kan skifte.", losning: verbFasit(s) }; }
    if (t < .75 && n < 5) return V(`Er **å ${v.inf}** et sterkt eller svakt verb?`, v.t === "s" ? "Sterkt" : "Svakt", [v.t === "s" ? "Svakt" : "Sterkt"], verbFasit(v), { valg: ["Sterkt", "Svakt"], hint: `I går … Får *${v.inf}* en endelse i preteritum?` });
    const y = r.av(VERB.filter(x => x.t === "s" && x.pret[0] !== x.perf[0])); return V(`Hvilken rekke er riktig?`, `${y.inf} – ${y.pret[0]} – har ${y.perf[0]}`, [`${y.inf} – ${y.pret[0]} – har ${falske(y).find(z => /(et|dd|a)$/.test(z))}`, `${y.inf} – ${falske(y).find(z => /(te|dde|a)$/.test(z))} – har ${y.perf[0]}`, `${y.inf} – ${y.perf[0]} – har ${y.pret[0]}`], verbFasit(y), { hint: "Si rekka høyt: å …, i går …, jeg har …" });
  }, sterk8),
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
  id: "s8-partisipp", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Har ligget eller har lagt?", ikon: "har", om: "Verbformene som ofte blir blandet.",
  forklar: () => [
    { t: "*Ligge* og *legge* ser like ut, men er to verb. {bla:Ligge} er å *være* et sted. {rod:Legge} er å *plassere* noe.", f: F.tabell([["", "i går", "har …"], ["{bla:ligge}", "lå", "har ligget"], ["{rod:legge}", "la", "har lagt"]]) },
    { t: "*Sitte* og *sette* virker på samme måte. **Triks:** Verbene med **e** (*legge, sette*) trenger et objekt: Du legger *noe*, du setter *noe*.", f: F.tabell([["", "i går", "har …"], ["{bla:sitte}", "satt", "har sittet"], ["{rod:sette}", "satte", "har satt"]]) },
    { t: "Derfor er «jeg har satt her i en time» feil. Hva har du satt? Ingenting. Du har **sittet**.", f: setn(["Jeg har", X("satt", "sittet"), "her i en time."]) },
    { t: "Etter *har* og *hadde* står alltid **partisippet**: *har drukket, har gått*. Aldri preteritum.", f: linjer([["Jeg har", X("drakk", "drukket"), "melka."], ["Hun hadde", X("fikk", "fått"), "brevet."]]) },
    { t: "Etter *kunne, skulle, burde* og *ville* står **infinitiv**: *kunne **ha** gjort*. Du kan også sløyfe *ha*: *kunne gjort*.", f: setn(["Du kunne", X("hadde", "ha"), "sagt det."]) }
  ],
  oppgave: (n, r) => tungt(n, r, () => {
    const x = r.av(PARTI.filter(y => n > 2 || "lsp".includes(y[1]) && (n > 1 || y[1] !== "p"))), hint = { l: "Er noen eller noe på et sted, eller blir noe plassert?", s: "Er noen i ro, eller blir noe plassert?", p: "Hvilken form kommer etter *har*?", h: "Hvilken form kommer etter *kunne, skulle, må*?", a: "Ordet beskriver et substantiv i bestemt form." }[x[1]], los = y => ({ t: PREG[y[1]], f: setn([hel(y[0])], { s: 18 }) });
    if (n >= 3 && r.sjanse(.25)) return flere(r, PARTI.map(y => [y[0], PREG[y[1]]]), "Hvilke setninger er riktige?", "Kjenn etter på hvert verb: Hva heter det etter *har*?");
    if (n === 1 && r.sjanse(.35)) { const a = /\[([^\]]+)\]/.exec(x[0])[1].split("|"), s = a.map(y => x[0].replace(/\[[^\]]+\]/, y)); return V("Hvilken setning er riktig?", s[0], s.slice(1), los(x), { hint }); }
    if (n <= 2 && r.sjanse(.2)) { const s = r.sjanse(.5); return { type: "sorter", sp: "Hvilket verb hører formen til?", kurver: s ? ["å sitte", "å sette"] : ["å ligge", "å legge"], ting: s ? [["har sittet", 0], ["satte i går", 1], ["sitter nå", 0], ["setter nå", 1]] : [["lå i går", 0], ["har ligget", 0], ["la i går", 1], ["har lagt", 1], ["legger nå", 1], ["ligger nå", 0]], hint: "Lag en kort setning med hver form.", losning: PREG[s ? "s" : "l"] }; }
    const q = fyll1(r, n, x, { hint, rett: "Rett verbfeilen i setningen.", sp: "Velg riktig verbform." }); return { ...q, ...(q.type === "tekst" && /(burde|skulle|kunne|ville) \[ha /.test(x[0]) ? { svar: [q.svar, q.svar.replace(" ha ", " ")] } : {}), losning: los(x) };
  }, part8)
});

/* ---------- Samsvarsbøyning ----------  adjektiv: felleskjønn | intetkjønn | flertall og bestemt */
const ADJ8 = R(`stor|stort|store\ngul|gult|gule\ngammel|gammelt|gamle\nfin|fint|fine\nny|nytt|nye\ngrønn|grønt|grønne\nhvit|hvitt|hvite\ntung|tungt|tunge\nbillig|billig|billige\nnorsk|norsk|norske\nvakker|vakkert|vakre\nstygg|stygt|stygge\nkostbar|kostbart|kostbare\nrund|rundt|runde`);
const TING8 = R(`bilen|0|en|bil\nhuset|1|et|hus\nkoppene|2|mange|kopper\nbordet|1|et|bord\nskapet|1|et|skap\nlampene|2|mange|lamper\nstolen|0|en|stol\nteltet|1|et|telt\nbåten|0|en|båt\nfatet|1|et|fat\nputene|2|mange|puter\nbilene|2|mange|biler`).map(x => [x[0], +x[1], x[2], x[3]]);
const SAMS = R(`
Kvaliteten på bildene er [god|gode].|Det er *kvaliteten* som er god, ikke bildene.\nFargene på huset er [lyse|lyst].|Det er *fargene* (flertall) som er lyse.\nEn av bilene er [rød|røde].|Det er *én* bil som er rød.\nTaket på bygningene er [flatt|flate].|Det er *taket* (intetkjønn) som er flatt.\nBarna i klassen er [flinke|flink].|Det er *barna* (flertall) som er flinke.\nVinduene i rommet er [åpne|åpent].|Det er *vinduene* (flertall) som er åpne.\nPrisen på billettene er [høy|høye].|Det er *prisen* som er høy.\nSkjørtet med blomstene er [langt|lange].|Det er *skjørtet* (intetkjønn) som er langt.\nLukta av kakene er [søt|søte].|Det er *lukta* som er søt.\nTimene på mandag er [lange|lang].|Det er *timene* (flertall) som er lange.
Er det [noe|noen] melk igjen?|*Melk* kan ikke telles. Da bruker vi *noe*.\nEr det [noen|noe] epler igjen?|*Epler* er flertall. Da bruker vi *noen*.\nVi har ikke [noe|noen] mel hjemme.|*Mel* kan ikke telles. Da bruker vi *noe*.\nHar du [noen|noe] gode bøker?|*Bøker* er flertall. Da bruker vi *noen*.\nJeg har ikke [noen|noe] fettere.|*Fettere* er flertall. Da bruker vi *noen*.\nFikk du [noen|noe] gaver?|*Gaver* er flertall. Da bruker vi *noen*.\nDet er ikke [noe|noen] vann i flaska.|*Vann* kan ikke telles her. Da bruker vi *noe*.
Vi trenger et [annet|annen] rom.|*Rom* er intetkjønn: *et annet*.\nHun kom en [annen|annet] dag.|*Dag* er hankjønn: *en annen*.\nHar du en [annen|annet] farge?|*Farge* er hankjønn: *en annen*.\nDet er et [lite|liten] hus.|*Hus* er intetkjønn: *et lite*.\nDe [små|lite] husene er pene.|I flertall blir *liten* til *små*.\nDen [lille|små] katten sover.|I bestemt entall blir *liten* til *lille*.\nDet var et [vanskelig|vanskeligt] spørsmål.|Adjektiv på *-ig* får ikke *-t* i intetkjønn.\nHun bor i et [norsk|norskt] hus.|*Norsk* får ikke *-t* i intetkjønn.\nDet er et [spennende|spennendet] spill.|Adjektiv på *-e* bøyes ikke.\nBarnet er [trøtt|trøtte].|*Barnet* er entall, så det skal ikke være *-e*.`);
ferdighet({
  id: "s8-samsvar", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Samsvarsbøyning", ikon: "-t -e", om: "Adjektivet retter seg etter substantivet.",
  forklar: () => [
    { t: "**Adjektivet retter seg etter substantivet.** *En stor bil, et stort hus, mange store hus.* Det kaller vi samsvarsbøyning.", f: F.tabell([["en / ei", "et", "flertall"], ["en stor bil", "et stor{rod:t} hus", "mange stor{gronn:e} hus"], ["bilen er stor", "huset er stor{rod:t}", "husene er stor{gronn:e}"]]) },
    { t: "Det gjelder også når adjektivet står **etter** verbet: *Huset er stort. Husene er store.* På engelsk skjer ikke dette, så det er lett å glemme.", f: linjer([["Huset er", X("stor", "stort"), "."], ["Husene er", X("stor", "store"), "."]]) },
    { t: "Etter *den, det, de, min, dette* får adjektivet nesten alltid **-e**: *det store huset, min gamle bil*.", f: setn(["det", ["store", "gronn"], "huset,", "den", ["gamle", "gronn"], "bilen"]) },
    { t: "**Unntak:** Adjektiv på *-ig* og mange på *-sk* får **ikke** -t: *et billig hus, et norsk flagg*.", f: linjer([["et", X("billigt", "billig"), "skap"], ["et", X("norskt", "norsk"), "flagg"]]) },
    { t: "**Felle:** Finn det ordet som *egentlig* er subjektet. *Kvaliteten på bildene er **god***. Det er kvaliteten som er god, ikke bildene.", f: setn([["Kvaliteten", "bla", "subjektet"], ["på bildene", "graa"], "er", ["god", "gronn"], "."]) }
  ],
  oppgave: (n, r) => tungt(n, r, () => {
    if (n >= 3 && r.sjanse(.6)) { const x = r.av(SAMS); return r.sjanse(.25) && n > 3 ? flere(r, SAMS, "Hvilke setninger er riktige?", "Finn substantivet som ordet hører til.") : fyll1(r, n, x, { hint: "Hvilket substantiv hører ordet til?", rett: "Rett bøyningsfeilen i setningen. Substantivene skal stå som de er." }); }
    const a = r.av(ADJ8), t = r.av(TING8), m = r.hel(0, n < 2 ? 1 : 2), i = m === 2 ? 2 : t[1], sp = m === 0 ? `${stor(t[0])} er ___.` : m === 1 ? `Vi så ${t[2]} ___ ${t[3]}.` : `${t[1] === 0 ? "Den" : t[1] === 1 ? "Det" : "De"} ___ ${t[0]} ble solgt.`;
    const los = { t: m === 2 ? "Etter *den, det* og *de* får adjektivet **-e**." : i === 2 ? `*${stor(t[0])}* er flertall. Da får adjektivet **-e**.` : i === 1 ? `*${stor(t[0])}* er intetkjønn (*et*). ${a[1] === a[0] ? "Men dette adjektivet får ikke *-t*." : "Da får adjektivet **-t**."}` : `*${stor(t[0])}* er hankjønn i entall. Da har adjektivet ingen endelse.`, f: F.tabell([["en", "et", "flertall / bestemt"], a]) };
    if (n >= 4 || n > 1 && r.sjanse(.3)) return { type: "tekst", sp: `Sett inn riktig form av **${a[0]}**.\n*${sp}*`, svar: a[i], haand: false, hint: "Er substantivet *en*, *et* eller flertall?", losning: los };
    const f = ulikt([...a, a[0] + "t", a[0] + "e", ...(/^[^aeiouyæøå]*[aeiouyæøå][ln]$/.test(a[0]) ? [a[0] + a[0].slice(-1) + "t"] : [])], a[i]).filter(y => !/(.)\1\1/.test(y)); return V(`Hvilken form passer? (*${a[0]}*)\n**${sp}**`, a[i], f.slice(0, 3), los, { hint: "Er substantivet *en*, *et* eller flertall?" });
  }, sams8)
});

/* ---------- Fagartikkel ----------  tittel | innledning | mellomtittel 1 | hoveddel 1 | mellomtittel 2 | hoveddel 2 | avslutning | passer ikke */
const FAGA = R(`
Søvn|Omtrent en tredel av livet går med til søvn. Hva skjer egentlig med oss mens vi sover?|Hva hjernen gjør om natta|Mens vi sover, bearbeider hjernen inntrykk fra dagen. Det hjelper oss å huske det vi har lært.|Hvor mye søvn vi trenger|Ungdom trenger rundt åtte til ti timer søvn i døgnet. Voksne klarer seg gjerne med sju til ni.|Søvn er altså ikke bortkastet tid. Både hukommelse og humør er avhengig av den.|Jeg synes det er digg å sove lenge på lørdager.
Nordlys|Nordlyset har vekket undring i tusenvis av år. Hva er det som lyser på himmelen?|Slik oppstår lyset|Sola sender ut partikler med stor fart. Når de treffer gasser høyt oppe i atmosfæren, begynner gassene å lyse.|Derfor har lyset ulike farger|Fargen avhenger av hvilken gass partiklene treffer, og hvor høyt oppe det skjer. Oksygen gir ofte grønt lys.|Nordlyset er altså et møte mellom partikler fra sola og gasser rundt jorda.|Nordlys er det aller fineste som finnes!
Bier|Uten bier og andre pollinerende insekter ville matbordet sett annerledes ut. Denne artikkelen forklarer hvorfor.|Fra blomst til blomst|Når bier henter nektar, flytter de pollen mellom blomstene. Da kan plantene lage frø og frukt.|Trusler mot biene|Villbier mister steder å bo når blomsterenger forsvinner. Enkelte sprøytemidler kan også skade dem.|Biene gjør altså en jobb som både planter og mennesker har nytte av.|Det er skikkelig teit å være redd for bier.
Svartedauden|I 1349 kom en sykdom til Norge som endret hele samfunnet. Hvordan spredte den seg, og hva ble følgene?|Smitten kommer til landet|Etter det kildene forteller, kom pesten med et skip til Bergen. Derfra spredte den seg til store deler av landet.|Livet etterpå|Mange gårder ble liggende øde. De som overlevde, kunne ofte få bedre jord og lavere leie.|Pesten tok svært mange liv, og det gikk lang tid før folketallet var like høyt igjen.|Det må ha vært helt sykt å leve på den tida.
Plast i havet|Hvert år havner store mengder plast i havet. Hvor kommer den fra, og hva gjør den med livet der?|Hvor plasten kommer fra|Mye av plasten kommer fra land og følger elvene ut i havet. Noe kommer også fra fiske, for eksempel tapte garn.|Hvordan dyra blir rammet|Fugler og fisk kan forveksle plast med mat. Andre dyr setter seg fast i tau og garn.|Plast i havet må altså stoppes både på land og til sjøs.|Folk som kaster søppel, er noen griser.
Vulkaner|En vulkan er en åpning i jordskorpa. Hvorfor får noen steder på jorda utbrudd, mens andre aldri gjør det?|Plater i bevegelse|Jordskorpa er delt i plater som beveger seg sakte. De fleste vulkaner ligger der to plater møtes eller glir fra hverandre.|Når trykket blir for stort|Magma stiger opp gjennom sprekker i jordskorpa. Når trykket blir stort nok, får vulkanen utbrudd.|Vulkaner ligger altså ikke tilfeldig, men stort sett langs plategrensene.|Tenk så kult det hadde vært å se en vulkan på ordentlig!
Samiske språk|I Norge snakkes det flere samiske språk. De har en lang historie, men er likevel truet. Hvordan har det blitt slik?|Flere språk, ikke ett|Nordsamisk har flest brukere. Lulesamisk og sørsamisk har langt færre.|Da språket ble presset bort|I over hundre år ble samiske barn presset til å bruke norsk på skolen. Derfor sluttet mange familier å bruke språket sitt.|De samiske språkene er altså fortsatt truet, men de lever: I dag kan barn lære samisk på skolen.|Jeg har alltid hatt lyst til å lære et nytt språk.
Sjokolade|Sjokolade lages av frøene til kakaotreet. Veien fra frukt til ferdig plate er lang. Hva skjer underveis?|Fra frukt til bønne|Kakaofruktene høstes for hånd. Bønnene må gjære og tørke før de blir sendt til fabrikken.|Arbeidet på fabrikken|Bønnene blir ristet og malt. Til mørk sjokolade blandes massen med sukker og ofte mer kakaosmør.|Bak en vanlig plate sjokolade ligger det altså mange ukers arbeid.|Mørk sjokolade er forresten det verste jeg vet.`);
const FAGSP = R(`
Hvalen er et pattedyr.|0|Setningen er nøytral og kan sjekkes.\nHvaler er så utrolig søte!|1|Den forteller hva skribenten føler.\nUndersøkelser tyder på at ungdom sover mindre enn før.|0|*Undersøkelser tyder på* viser hvor kunnskapen kommer fra.\nAlle vet jo at ungdom er trøtte.|1|*Alle vet jo* er ikke en kilde.\nFotosyntese er prosessen der planter lager sukker ved hjelp av lys.|0|Den forklarer et fagbegrep nøyaktig.\nPlanter lager liksom mat av lys, ganske sykt.|1|*liksom* og *ganske sykt* er muntlig språk.\nBefolkningen økte kraftig på 1800-tallet.|0|Setningen er nøytral og kan sjekkes.\nFolk fikk en haug med unger på 1800-tallet.|1|*en haug med unger* er muntlig språk.\nStatuen er omtrent fire meter høy.|0|Den gir en nøyaktig opplysning.\nStatuen er kjempesvær, liksom.|1|*kjempesvær* er upresist, og *liksom* er muntlig.\nDet er flere årsaker til at isbreene minker.|0|Den er saklig og leder til en forklaring.\nDet er helt krise at isbreene smelter.|1|*helt krise* viser følelser i stedet for fakta.\nForskere er uenige om hva som var viktigst.|0|Den gjør rede for flere syn.\nDe som mener noe annet, tar feil, ferdig snakka.|1|Den avviser andre uten å begrunne.`).map(x => [x[0], +x[1], x[2]]);
const visFag = a => bokser([[`Innledning`, a[1], "bla"], [a[2], a[3], "gronn"], [a[4], a[5], "gronn"], ["Avslutning", a[6], "oransje"]]);
ferdighet({
  id: "s8-fagartikkel", fag: "skriving", trinn: 8, kap: "Skrive tekster", navn: "Fagartikkelen", ikon: "¶", om: "Problemstilling, mellomtitler og saklig språk.",
  forklar: () => [
    { t: "En **fagartikkel** forklarer et emne for leseren. Den svarer på et spørsmål, og alt som står der, skal kunne sjekkes.", f: bokser([["Emne", "Nordlys", "graa"], ["Spørsmål", "Hva er det som lyser på himmelen?", "bla"]]) },
    { t: "{bla:Innledningen} vekker interesse og sier hva artikkelen handler om, gjerne med en **problemstilling** (spørsmålet du skal svare på).", f: bokser([["Innledning", FAGA[1][1], "bla"]]) },
    { t: "{gronn:Hoveddelen} deles i avsnitt, og **mellomtitler** viser vei. Hver del svarer på én bit av spørsmålet.", f: visFag(FAGA[1]) },
    { t: "{oransje:Avslutningen} samler trådene og svarer kort på spørsmålet. Ikke kom med helt nye opplysninger her.", f: bokser([["Avslutning", FAGA[1][6], "oransje"]]) },
    { t: "**Språket** er nøytralt og presist. Bruk fagord og forklar dem. Vanlig feil: å skrive *jeg synes* og *kjempekult*.", f: linjer([[X("Nordlys er kjempefint!", "Nordlys oppstår når partikler fra sola treffer atmosfæren.")]]) }
  ],
  oppgave: (n, r) => tungt(n, r, () => {
    const a = r.av(FAGA), t = r.tall(), D = ["Innledning", "Hoveddel", "Avslutning"], los = { t: `Slik er artikkelen om ${liten(a[0])} bygd opp:`, f: visFag(a) };
    if (t < .25) return klass(r, n, FAGSP, ["Passer i en fagartikkel", "Passer ikke"], { sp: x => `Passer setningen i en fagartikkel?\n*${x}*`, finn: k => k ? "Hvilken setning passer **ikke** i en fagartikkel?" : "Hvilken setning passer i en fagartikkel?", hint: "Er setningen nøytral, presis og mulig å sjekke?" });
    if (n <= 2 && t < .65) { const k = r.hel(0, 2), i = [1, r.av([3, 5]), 6][k]; return V(`Hvilken del av en fagartikkel er dette hentet fra?\n*${a[i]}*`, D[k], ulikt(D, D[k]), los, { valg: D, hint: "Åpner det emnet, forklarer det noe, eller samler det trådene?" }); }
    if (t < .55) { const i = r.av([2, 4]), b = r.trekk(FAGA.filter(x => x !== a), 1)[0]; return V(`Hvilken **mellomtittel** passer til avsnittet?\n*${a[i + 1]}*`, a[i], [a[6 - i], b[2], b[4]], los, { hint: "Hva handler hele avsnittet om?" }); }
    if (t < .78) { const b = [a[1], a[3], a[5]], i = r.hel(1, 3); b.splice(i, 0, a[7]); return { type: "merk", sp: `Hvilken setning passer **ikke** i fagartikkelen om ${liten(a[0])}?`, biter: b, svar: [i], hint: "Se etter følelser, muntlig språk eller personlige meninger.", losning: `**${a[7]}** er personlig eller muntlig. En fagartikkel skal være nøytral og kunne sjekkes.` }; }
    if (n >= 3 && t < .9) return { type: "rekke", sp: `Sett delene i riktig rekkefølge i artikkelen om ${liten(a[0])}.`, svar: [a[1], `**${a[2]}**\n${a[3]}`, a[6]], hint: "Hva åpner emnet, og hva samler trådene?", losning: los };
    const b = r.trekk(FAGA.filter(x => x !== a), 2); return V(`Hvilken **innledning** passer til en fagartikkel om ${liten(a[0])}?`, a[1], [a[6], a[7], b[0][1]].slice(0, n < 3 ? 2 : 3), los, { hint: "Innledningen åpner emnet og sier hva teksten skal svare på." });
  }, fag8)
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
  id: "s8-novelle", fag: "skriving", trinn: 8, kap: "Skrive tekster", navn: "Novellestart og scene", ikon: "– …", om: "Fang leseren fra første linje.",
  forklar: () => [
    { t: "En **novelle** er en kort fortelling med få personer og *én* viktig hendelse. Den tar ofte for seg noen timer, ikke et helt liv.", f: bokser([["Kort tid", "en kveld, noen minutter", "bla"], ["Få personer", "én eller to", "gronn"], ["Vendepunkt", "noe blir annerledes", "rod"], ["Ofte åpen slutt", "leseren tenker videre", "lilla"]]) },
    { t: "**Tre gode starter:** rett inn i handlingen (*in medias res*), en skildring av stedet eller en replikk.", f: bokser([["Rett inn", NSTART[0][0], "rod"], ["Skildring", NSTART[6][0], "bla"], ["Replikk", NSTART[10][0], "gronn"]]) },
    { t: "En **scene** er et øyeblikk vi er *til stede* i. Et **referat** hopper raskt over lang tid. Bruk scene på det viktige og referat på resten.", f: linjer([[["Hun la fra seg gaffelen. – Jeg flytter.", "rod", "scene"]], [["De neste ukene kranglet de ofte.", "graa", "referat"]]], { p: 1 }) },
    { t: "**Vis, ikke fortell.** Ikke skriv hva personen føler. La oss se det i det hun *gjør*.", f: linjer([[X(VIS8[0][0], VIS8[0][1])]]) },
    { t: "**Vanlig feil:** å forklare alt i starten: navn, alder, søsken og øyenfarge. Stol på leseren. Litt mystikk er bra.", f: setn([X("Jeg heter Leo, er 14 år og har brunt hår.", "Leo låste døra. Så låste han den en gang til.")]) }
  ],
  oppgave: (n, r) => tungt(n, r, () => {
    const t = r.tall();
    if (n <= 2 && t < .35) return klass(r, 1, NTREKK, ["Stemmer", "Stemmer ikke"], { sp: x => `Stemmer dette om novella som sjanger?\n*${x}*`, hint: "Tenk på hva som skiller en novelle fra en roman og et eventyr." });
    if (t < .5) return klass(r, n, NSTART, ["Rett inn i handlingen", "Skildring av sted", "Replikk"], { sp: x => `Hva slags novellestart er dette?\n*${x}*`, finn: k => `Hvilken start ${["går **rett inn i handlingen**, uten replikk", "**skildrer et sted**", "åpner med en **replikk**"][k]}?`, sort: "Hva slags start er det?", hint: "Snakker noen, skjer det noe, eller får vi se et sted?" });
    if (t < .72) return klass(r, n, SCENE, ["Scene", "Referat"], { sp: x => `Er dette scene eller referat?\n*${x}*`, finn: k => `Hvilket utdrag er **${k ? "referat" : "en scene"}**?`, hint: "Er vi til stede i øyeblikket, eller blir lang tid oppsummert?" });
    const x = r.av(VIS8), kj = y => /^(Moren|Hun)/.test(y[0]) ? 1 : /^Han/.test(y[0]) ? 2 : 3, f = r.trekk(VIS8.filter(y => y !== x && kj(y) === kj(x)), 2); return r.sjanse(.5) ? V(`Hvilken linje **viser** det samme?\n*${x[0]}*`, x[1], f.map(y => y[1]), `**${x[1]}** Ingen sier rett ut hva personen føler eller er, men vi skjønner det.`, { hint: "Hva ville en som er slik, ha gjort?" }) : V(`Hva viser denne linja oss?\n*${x[1]}*`, x[0], f.map(y => y[0]), "Forfatteren viser det gjennom det personen *gjør*, og lar oss trekke slutningen selv.", { hint: "Hvorfor gjør personen dette?" });
  }, nov8)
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
  oppgave: (n, r) => tungt(n, r, () => {
    const t = r.tall(), v = r.av(NST);
    if (t < .38) { const i = r.hel(n === 1 ? 1 : 2, 3), q = [, "Eg ___ no. (presens)", "I går ___ eg. (preteritum)", "Eg har ___. (perfektum)"][i], los = { t: `*Å ${v[0]}* er et sterkt verb på nynorsk.`, f: nstTab(v) }, s = v[0].replace(/e$/, ""), f = ulikt([i === 3 ? s + "et" : i === 1 ? s + "er" : s + "te", s + "a", v[i === 2 ? 1 : 2], v[4]], ...(i === 2 ? [v[2]] : [v[i]])); return n < 4 && r.sjanse(.7) ? V(`Å **${v[0]}** på nynorsk:\n*${q}*`, v[i], f.slice(0, 3), los, { hint: "Sterke verb: ingen endelse i presens og preteritum, *-e* i perfektum." }) : { type: "tekst", sp: `Skriv riktig form av **å ${v[0]}** på nynorsk.\n*${q}*`, svar: v[i], haand: false, hint: "Sterke verb: ingen endelse i presens og preteritum, *-e* i perfektum.", losning: los }; }
    if (t < .6) { const g = r.av(NADJ).map(y => y.split("/")), a = g.map(y => y[0]), i = r.hel(1, 3), q = [, "hankjønn", "intetkjønn", "flertall"][i], los = { t: `**${stor(a[0])}** heter **${a[1]}** på nynorsk.${/leg$/.test(a[1]) ? " Adjektiv på *-leg* får ikke *-t* i intetkjønn." : ""}`, f: F.tabell([["ein / ei", "eit", "fleire"], a.slice(1)]) }; return n < 4 ? V(`Hva er **${a[0]}** på nynorsk i **${q}**?`, a[i], ulikt([...a.slice(1), a[0], a[0] + "e", a[1] + "t"], a[i]).slice(0, 3), los, { hint: "Finn først det nynorske ordet, og så endelsen." }) : { type: "tekst", sp: `Skriv **${a[0]}** på nynorsk i **${q}**.`, svar: g[i], haand: false, hint: `Grunnformen begynner på *${a[1].slice(0, 2)}*.`, losning: los }; }
    return fyll1(r, n, r.av(ENDE), { sp: "Velg riktig nynorsk form.", rett: "Ett ord er ikke riktig nynorsk. Rett setningen.", hint: "Tenk på kjønn, endelse og om verbet er sterkt eller svakt." });
  }, nn38[0]),
  rask: r => { const v = r.av(NST), i = r.hel(1, 3), s = v[0].replace(/e$/, ""); return { q: `å ${v[0]}: ${["", "eg … no", "i går … eg", "eg har …"][i]}`, svar: v[i], feil: ulikt([s + (i === 3 ? "et" : i === 1 ? "er" : "te"), s + "a", v[i === 2 ? 1 : 2], s + "ar"], v[i]).slice(0, 3) }; }
});

/* ---------- Bokmål til nynorsk ----------  bokmål | nynorsk, alle godtatte former med / | feil som ligner */
const OV = R(`
kjærlighet|kjærleik|kjærligheit\nen mulighet|ei moglegheit/ei mogelegheit/eit høve|ei muligheit\nvirkelighet|røyndom/verkelegheit|virkeligheit\nen begynnelse|ei byrjing/ei begynning/ein start|ein byrjelse\nen hendelse|ei hending|ein hendelse\nen forfatter|ein forfattar|ein forfattare\nensom|einsam|einsom\nhverdag|kvardag/yrkedag|kverdag\nen drøm|ein draum|ein draumme\nmelk|mjølk|mælk\nhverandre|kvarandre/einannan|kverandre\ntidligere|tidlegare|tidligare\nå sammenligne|å samanlikne/å samanlikna/å jamføre/å jamføra|å sammenlikne\nen mening|ei meining|ei mening
et sted|ein stad|eit sted\net øyeblikk|ein augeblink/ein augneblink/eit augeblikk|eit øyeblink\nutdannelse|utdanning|utdanningse\nfremtid|framtid|fremmtid\net hode|eit hovud|eit hode\nen egenskap|ein eigenskap|ein eigenskab\nen beslutning|ei avgjerd/ei avgjersle/eit vedtak|ei beslutting\nsyk|sjuk|sykj\ndyp|djup|dyb\nå spørre|å spørje/å spørja|å spørre\nen opplevelse|ei oppleving|ein opplevelse\nen hval|ein kval|ein kvål\nå hvile|å kvile/å kvila|å kvilje\nen leilighet|ei leilegheit|ei leiligheit
en følelse|ei kjensle/ein følelse|ei følelsing\nsommer|sommar/sumar|sommår\nfortsatt|framleis/enno|framdeles\nen leder|ein leiar|ein ledare`).map(x => ({ b: x[0], n: x[1].split("/"), f: x[2] }));
const OVS = R(`
Eg fekk [ein|en|eit] e-post frå skulen.|*E-post* er hankjønn: *ein*.\nKva [heiter|heter|heitar] boka?|*å heite* har presens *heiter*.\nEg veit ikkje kva eg skal [gjere|gjøre|gjer].|Etter *skal* kommer infinitiv: *gjere* (eller *gjera*).\nHo [spurde|spurte|spørde] om vegen.|*spørje – spør – spurde*.\nVi har [vore|vært|var] her før.|*vere – er – var – har vore*.\nDei [sa|sier|seiet] i går at dei skulle kome.|*seie – seier – sa*.\nHan [seier|sier|seiar] alltid det same.|*seie* har presens *seier*.\nHo [gjer|gjør|gjerer] leksene sine kvar dag.|*gjere* har presens *gjer*.\nEg har [gjort|gjorde|gjørt] ferdig alt.|*gjere – gjer – gjorde – har gjort*.
Vi [såg|så|sett] ein elg i går.|*sjå – ser – såg – har sett*.\nEg [fekk|fikk|fått] ei gåve i går.|*få – får – fekk – har fått*.\nDei [gjekk|gikk|gått] heim tidleg.|*gå – går – gjekk – har gått*.\nDette er mor [hennar|hennes|henne].|*hennes* er *hennar* på nynorsk.\nNaboane har pussa opp. Dette er huset [deira|deres|dem].|*huset deres* (de andres) heter *huset deira* på nynorsk.\nAnna og Ali, er dette bilen [dykkar|deres|dere]?|Når vi snakker *til* flere, heter det *dykkar*.\nHøyr her, Anna og Ali: Kjem [de|dere|dei] på festen?|*dere* er *de* (eller *dokker*) på nynorsk når det er subjekt.
[Dei|De|Dem] var trøytte etter turen sin.|*de* om andre er *dei* på nynorsk.\nEg har ikkje sett [dei|dem] i dag.|*dem* finnes ikke på nynorsk. Det heter *dei*.\nEg møtte [henne|hun|hennar] på butikken.|*henne* er objektsform på nynorsk også.\nKor [mykje|mye|mange] kostar det?|*hvor mye* er *kor mykje* på nynorsk.\nKor [gammal|gammel|gammalt] er du?|*gammel* er *gammal* (eller *gamal*) på nynorsk.\nDet er mange [moglegheiter|muligheter|moglegheiten] her.|*-het* blir **-heit** på nynorsk.`);
ferdighet({
  id: "s8-oversette", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Fra bokmål til nynorsk", ikon: "bm nn", om: "Ordene det er lett å gå i fella med.",
  forklar: () => [
    { t: "Mye av nynorsken følger **mønstre**. Kan du mønstrene, kan du oversette hundrevis av ord.", f: F.tabell([["Bokmål", "Nynorsk", "Eksempel"], ["hv-", "kv-", "hval – kval"], ["e / ø", "ei / au", "en drøm – ein draum"], ["-lig", "-leg", "tidligere – tidlegare"], ["-er (yrke)", "-ar", "forfatter – forfattar"]]) },
    { t: "Ord på **-else** og mange på **-het** har egne nynorske former: *hendelse – hending, opplevelse – oppleving, kjærlighet – kjærleik*.", f: linjer([[["en hendelse", "bla"], "→", ["ei hending", "gronn"]], [["kjærlighet", "bla"], "→", ["kjærleik", "gronn"]]]) },
    { t: "**Pronomen:** *dem* finnes ikke. Både *de* og *dem* blir **dei**. *Dere* blir **de** (subjekt) eller **dykk** (objekt), og *deres* blir **dykkar** eller **deira**.", f: F.tabell([["Bokmål", "Nynorsk"], ["de, dem", "dei"], ["dere", "de / dykk"], ["deres (til dere)", "dykkar"], ["deres (til de andre)", "deira"]]) },
    { t: "**Vanlige verb** må du bare lære: *er – var – har vore, seier – sa – har sagt, gjer – gjorde – har gjort*.", f: F.tabell([["Bokmål", "Nynorsk"], ["har vært", "har {rod:vore}"], ["sier", "{rod:seier}"], ["gjør", "{rod:gjer}"], ["fikk", "{rod:fekk}"], ["gikk", "{rod:gjekk}"]]) },
    { t: "**Er du usikker?** Slå opp i Nynorskordboka på nett. Der ser du kjønn og alle bøyningene.", f: boble("📖", "Ein stad, staden, stader, stadene") }
  ],
  oppgave: (n, r) => tungt(n, r, () => {
    const x = r.av(OV), los = { t: `**${stor(x.b)}** er **${x.n.join("** eller **")}** på nynorsk.`, f: pilord(x.b, `{gronn:${x.n[0]}}`) }, t = r.tall();
    if (n <= 2 && t < .3) { const l = r.trekk(OV, 4); return { type: "par", sp: "Finn parene: bokmål og nynorsk.", par: l.map(y => [y.b, y.n[0]]), hint: "Begynn med dem som ligner mest.", losning: { t: "Slik hører de sammen:", f: F.tabell([["Bokmål", "Nynorsk"], ...l.map(y => [y.b, y.n[0]])]) } }; }
    if (t < .55) return fyll1(r, n, r.av(OVS), { sp: "Velg det nynorske ordet.", rett: "Ett ord er ikke nynorsk. Rett setningen.", hint: "Finn ordet som ligner mest på bokmål." });
    if (n < 4) return V(`Hva er **${x.b}** på nynorsk?`, x.n[0], [...ulikt([x.f, x.b]), ...andre(r, OV.filter(y => /^(en|et) /.test(y.b) === /^(en|et) /.test(x.b) && /^å/.test(y.b) === /^å/.test(x.b)).map(y => y.n[0]), x.n[0], 1)], los, { hint: "Kjenner du et mønster: *kv-, ei, au, -leg, -ing*?" });
    return { type: "tekst", sp: `Oversett til nynorsk: **${x.b}**`, svar: [...x.n, ...x.n.map(y => y.replace(/^(ein|ei|eit|å) /, ""))], haand: false, hint: `Det nynorske ordet begynner på **${x.n[0].replace(/^(ein|ei|eit|å) /, "")[0]}**.`, losning: los };
  }, nn38[1]),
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
  id: "s8-skriv", fag: "skriving", trinn: 8, kap: "Skrive tekster", navn: "Skriv en novelle", ikon: "¶¶", om: "En kort fortelling med ett viktig øyeblikk.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Begynn med **øyeblikket**, ikke med hele livet til personen. Spør: Hva er det *ene* som skjer?", f: bokser([["Før", "Hva vil personen?", "bla"], ["Vendepunkt", "Hva skjer som endrer alt?", "rod"], ["Etter", "Hva er annerledes nå?", "gronn"]]) },
    { t: "Velg **jeg** eller **han/hun**, og velg nåtid eller fortid. Hold deg til valget hele veien.", f: F.brikker(["jeg", "fortid"], { farger: ["bla", "oransje"], s: 26 }) },
    { t: "Bland **replikk, handling og skildring**. Ny person snakker? Ny linje!", f: linjer([["– Er det mer ris? spurte Ella."], ["– Den står rett foran deg."]], { p: 1 }) },
    { t: "Slutt litt **før** leseren forventer det. Den siste setningen skal henge igjen i hodet.", f: boble("💭", "Hva sto det i brevet?") }
  ],
  oppgave: (n, r) => frig(r, n, FRI8, KRAV8, SJ8)
});

/* ============================================================
   Oppgavemaskiner med fem grader
   Hver grad har sin egen liste over måter å spørre på. Grad 1–2: velg og par. Grad 3: finn feilen og regelen. Grad 4–5: rett og skriv selv.
   ============================================================ */
const delt = l => l.split(/\|(?![^[\]]*\])/).map(x => x.trim()), FARG = ["bla", "gronn", "rod", "oransje", "lilla", "rosa", "graa"];
// Radene i en bank går fra lett til vanskelig. «# 3» på egen linje: radene under brukes fra grad 3.
const medGrad = (t, lag) => { let fra = 1; return L(t).flatMap(l => { const m = /^#\s*(\d)$/.exec(l); if (m) { fra = +m[1]; return []; } return [{ fra, ...lag(delt(l), l) }]; }); };
const paaGrad = (l, n, min = 14) => { const a = l.filter(x => x.fra <= n); for (let k = n - 1; k > 1; k--) { const b = a.filter(x => x.fra >= k); if (b.length >= min) return b; } return a; };

// SETNINGSBANK: «Ho [kjem|kommer] i morgon.|kode|stikkord». Første i klammen er riktig, resten er feil. regler[kode] = [kort navn, forklaring, hint].
// Stikkordet (ordet på bokmål, infinitiv o.l.) vises når eleven skal skrive ordet selv. Et fjerde felt er en egen forklaring for akkurat den setningen.
const sbank = (t, regler) => medGrad(t, ([s, k, ord, egen], l) => { if (!regler[k] || !/\[[^\]|]*\|/.test(s)) throw new Error("Feil i setningsbanken: " + l); return { s, k, ord, kort: regler[k][0], hvorfor: egen || regler[k][1], hint: regler[k][2] }; });
const rettOrd = s => /\[([^|\]]+)/.exec(s)[1], galeOrd = s => /\[([^\]]+)\]/.exec(s)[1].split("|").slice(1), medOrd = (s, o) => s.replace(/\[[^\]]+\]/, o).replace(/ {2,}/g, " "), galt = (r, x) => medOrd(x.s, r.av(galeOrd(x.s)));
const visRett = x => setn([medOrd(x.s, `{gronn:${rettOrd(x.s).replace(/[{}]/g, "")}}`)], { s: 18 }), sLos = (x, mer) => ({ t: mer ? `*${hel(x.s)}*\n${x.hvorfor}` : x.hvorfor, f: mer ? undefined : visRett(x) });
const lav = x => { const o = rettOrd(x.s); return /^[a-zæøå]/.test(x.ord) ? o[0].toLowerCase() + o.slice(1) : o; };
// Trekker setninger, men aldri den samme setningen to ganger
const trekkU = (r, l, k) => { const ut = []; for (const x of r.bland(l)) if (ut.length < k && !ut.some(y => hel(y.s) === hel(x.s))) ut.push(x); return ut; };
const SM = {
  velg: (r, n, l, o) => { const x = r.av(l); return { type: "fyll", sp: o.velg, tekst: x.s, hint: x.hint || o.hint, losning: sLos(x) }; },
  hvilken: (r, n, l, o) => { const x = r.av(l), f = galeOrd(x.s).map(y => medOrd(x.s, y)), mer = f.length > 1 ? [] : r.trekk(l.filter(y => y !== x && y.s !== x.s), 2).map(y => galt(r, y)); return V(o.hvilken, hel(x.s), ulikt([...f, ...mer], hel(x.s)).slice(0, 3), sLos(x), { hint: o.hint || x.hint }); },
  flere: (r, n, l, o) => { const a = n > 3 ? r.hel(1, 3) : 2, m = trekkU(r, l, n > 3 ? 5 : 4); return { type: "flervalg", sp: o.flere, riktige: m.slice(0, a).map(x => hel(x.s)), feil: m.slice(a).map(x => galt(r, x)), hint: o.hint || "Ta én setning om gangen, og finn regelen som gjelder.", losning: m.slice(a).map(x => sLos(x, true)) }; },
  finnFeil: (r, n, l, o) => { const m = trekkU(r, l, 4), x = m[0]; return V(o.finnFeil, galt(r, x), m.slice(1).map(y => hel(y.s)), sLos(x), { hint: o.hint || "Tre av setningene er riktige. Les dem én for én." }); },
  hvorfor: (r, n, l, o) => { const k = ulikt(l.map(x => x.kort)); if (k.length < 3) return SM.finnFeil(r, n, l, o); const x = r.av(l); return V(`Hvorfor skal det stå **${rettOrd(x.s)}** her?\n*${hel(x.s)}*`, x.kort, r.trekk(ulikt(k, x.kort), 3), sLos(x), { hint: o.hint || "Prøv å si regelen med dine egne ord først." }); },
  sorter: (r, n, l0, o) => { const l = l0.filter(x => !x.flereR), k = r.trekk(ulikt(l.map(x => x.k)).filter(q => l.filter(x => x.k === q).length > 1), n > 3 ? 3 : 2); if (k.length < 2) return SM.hvilken(r, n, l0, o); const m = k.flatMap(q => trekkU(r, l.filter(x => x.k === q), 2)); return { type: "sorter", sp: o.sorter, kurver: k.map(q => l.find(x => x.k === q).kort), ting: m.map(x => [hel(x.s), k.indexOf(x.k)]), hint: o.hint || "Finn ordet regelen handler om i hver setning.", losning: m.map(x => sLos(x, true)) }; },
  skriv: (r, n, l, o) => { const x = r.av(l.filter(y => y.ord)); return { type: "tekst", sp: `${o.skriv}\n*${medOrd(x.s, "___")}*\n(${x.ord})`, svar: rettOrd(x.s), haand: false, hint: x.hint || o.hint, losning: sLos(x) }; },
  rett: (r, n, l, o) => { const x = r.av(l); return { type: "tekst", sp: o.rett, start: galt(r, x), svar: hel(x.s), noye: true, hint: x.hint || o.hint, losning: sLos(x) }; },
  rett2: (r, n, l, o) => { const m = trekkU(r, l.filter(x => x.s.length < 75), 2); return { type: "tekst", sp: o.rett2, start: m.map(x => galt(r, x)).join(" "), svar: m.map(x => hel(x.s)).join(" "), noye: true, hint: o.hint || "Rett én setning om gangen.", losning: m.map(x => sLos(x, true)) }; },
  merk: (r, n, l, o) => { const q = l.filter(x => /^[A-Za-zÆØÅæøåé0-9-]+$/.test(galeOrd(x.s)[0]) && !/^-|-$/.test(galeOrd(x.s)[0])); if (q.length < 6) return SM.finnFeil(r, n, l, o); const a = n > 4 ? 2 : 1, m = r.trekk(q, n > 4 ? 4 : 3); return { type: "merk", sp: a > 1 ? o.merk2 : o.merk, tekst: r.bland(m.map((x, i) => i < a ? medOrd(x.s, `[${galeOrd(x.s)[0]}]`) : hel(x.s))).join(" "), hint: o.hint || "Les sakte, ett ord om gangen.", losning: m.slice(0, a).map(x => sLos(x, true)) }; },
  tekst3: (r, n, l, o) => { const m = trekkU(r, l, 3); return { type: "fyll", sp: o.velgAlle, tekst: m.map(x => x.s).join("\n"), hint: o.hint || "Ta én setning om gangen.", losning: m.map(x => sLos(x, true)) }; },
  antall: (r, n, l, o) => { const m = trekkU(r, l, 5), a = r.hel(1, 4), s = r.bland(m.map((x, i) => ({ x, ok: i < a, t: i < a ? hel(x.s) : galt(r, x) }))); return { type: "tall", sp: o.antall, fig: F.tabell(s.map((y, i) => [`${i + 1}`, y.t]), { topp: false }), svar: a, hint: "Gå gjennom setningene én for én.", losning: [{ t: `${a === 1 ? "Én setning er" : tallord(a)[0].toUpperCase() + tallord(a).slice(1) + " setninger er"} helt riktig${a === 1 ? "" : "e"}. Her er de som må rettes:` }, ...s.filter(y => !y.ok).map(y => sLos(y.x, true))] }; },
  par: (r, n, l, o) => { const m = []; r.bland(l.filter(y => y.ord && !/^å /.test(y.ord) && !(o.ikkePar || []).includes(rettOrd(y.s)))).forEach(y => { if (m.length < 4 && !m.some(z => z.ord.toLowerCase() === y.ord.toLowerCase() || rettOrd(z.s).toLowerCase() === rettOrd(y.s).toLowerCase())) m.push(y); }); return m.length < 3 ? SM.velg(r, n, l, o) : { type: "par", sp: o.par, par: m.map(x => [x.ord, lav(x)]), hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell(m.map(x => [x.ord, `{gronn:${lav(x)}}`]), { topp: false }) } }; }
};
const SPLAN = [, ["velg", "velg", "hvilken", "par"], ["velg", "hvilken", "sorter", "par", "finnFeil"], ["velg", "flere", "finnFeil", "hvorfor", "skriv", "tekst3"], ["rett", "merk", "flere", "skriv", "sorter"], ["merk", "rett2", "tekst3", "antall", "skriv", "rett"]];
const STD = { velg: "Velg riktig ord.", velgAlle: "Velg riktig ord i hver setning.", hvilken: "Hvilken setning er riktig?", flere: "Hvilke setninger er riktige?", finnFeil: "Én av setningene har en feil. Hvilken?", rett: "Det er én feil i setningen. Rett den.", rett2: "Det er én feil i hver setning. Rett begge.", merk: "Ett ord er feil. Trykk på det.", merk2: "To ord er feil. Trykk på begge.", antall: "Hvor mange av setningene er helt riktige?", sorter: "Hvilken regel viser setningen?", skriv: "Skriv ordet som mangler.", par: "Finn parene." };
const NNSTD = { ...STD, velg: "Velg riktig nynorsk form.", velgAlle: "Velg riktig nynorsk form i hver setning.", hvilken: "Hvilken setning er riktig nynorsk?", flere: "Hvilke setninger er riktig nynorsk?", finnFeil: "Én av setningene er ikke riktig nynorsk. Hvilken?", rett: "Ett ord er ikke riktig nynorsk. Rett setningen.", rett2: "I hver setning er det ett ord som ikke er riktig nynorsk. Rett begge setningene.", merk: "Ett ord er ikke riktig nynorsk. Trykk på det.", merk2: "To ord er ikke riktig nynorsk. Trykk på begge.", antall: "Hvor mange av setningene er helt riktig nynorsk?", skriv: "Skriv ordet som mangler på **nynorsk**.", par: "Finn parene: bokmål og nynorsk." };
// uten: måter å spørre på som ikke passer til banken. bare: egen liste
function smaskin(r, n, bank, { nn, uten = [], bare, ...o } = {}) {
  const l = paaGrad(bank, n), t = { ...(nn ? NNSTD : STD), ...o }, k = (bare ? bare[n] : SPLAN[n]).filter(x => !uten.includes(x) && (!/^(skriv|par)$/.test(x) || l.filter(y => y.ord).length > 5)); return SM[r.av(k)](r, n, l, t);
}

// GRUPPEBANK: «tekst|gruppenummer|hvorfor». sp(x): spørsmålet for én rad. en[k]: gruppa brukt i en setning («en påstand»).
const gbank = t => medGrad(t, ([tekst, k, hvorfor], l) => { if (!/^\d$/.test(k || "") || !hvorfor) throw new Error("Feil i gruppebanken: " + l); return { t: tekst, k: +k, hvorfor }; });
const gLos = (x, navn) => ({ t: `*${x.t.replace(/\*/g, "")}*\n**${navn[x.k]}:** ${x.hvorfor}` });
const GM = {
  valg: (r, n, l, N, o) => { const g = ulikt(l.map(x => x.k)), x = r.av(l), f = r.trekk(g.filter(k => k !== x.k), n < 2 ? 2 : 3).map(k => N[k]); return V(o.sp(x.t), N[x.k], f, x.hvorfor, { hint: o.hint, ...(g.length < 4 ? { valg: N.filter((_, k) => g.includes(k)) } : {}) }); },
  sorter: (r, n, l, N, o) => { const g = r.trekk(ulikt(l.map(x => x.k)), n > 3 ? 4 : n > 2 ? 3 : 2).sort((a, b) => a - b), m = g.flatMap(k => r.trekk(l.filter(x => x.k === k), g.length > 2 ? 2 : 3)); return { type: "sorter", sp: o.sort, kurver: g.map(k => N[k]), ting: m.map(x => [x.t, g.indexOf(x.k)]), hint: o.hint, losning: m.slice(0, 6).map(x => gLos(x, N)) }; },
  finn: (r, n, l, N, o) => { const x = r.av(l), f = r.trekk(l.filter(y => y.k !== x.k), 3); return V(o.finn ? o.finn(o.en[x.k]) : `Hva er **${o.en[x.k]}**?`, x.t, f.map(y => y.t), x.hvorfor, { hint: o.hint, hvis: Object.fromEntries(f.map(y => [y.t, `Dette er **${o.en[y.k]}**. ${y.hvorfor}`])) }); },
  alle: (r, n, l, N, o) => { const x = r.av(l), a = r.trekk(l.filter(y => y.k === x.k), r.hel(2, 3)), f = r.trekk(l.filter(y => y.k !== x.k), 5 - a.length); return { type: "flervalg", sp: o.alle ? o.alle(o.en[x.k]) : `Velg alle som er **${o.en[x.k]}**.`, riktige: a.map(y => y.t), feil: f.map(y => y.t), hint: o.hint, losning: [...a, ...f].map(y => gLos(y, N)) }; },
  ute: (r, n, l, N, o) => { const store = l.filter(y => l.filter(z => z.k === y.k).length > 2); if (!store.length) return GM.finn(r, n, l, N, o); const a = r.av(store), x = r.av(l.filter(y => y.k !== a.k)), m = r.trekk(l.filter(y => y.k === a.k), 3); return V(`Tre av disse er av samme slag: **${o.en[a.k]}**. Hvilken skiller seg ut?`, x.t, m.map(y => y.t), [gLos(x, N), ...m.map(y => gLos(y, N))], { hint: o.hint }); },
  par: (r, n, l, N, o) => { const g = r.trekk(ulikt(l.map(x => x.k)), 5), m = g.map(k => r.av(l.filter(x => x.k === k))); return g.length < 3 ? GM.valg(r, n, l, N, o) : { type: "par", sp: o.par, par: m.map(x => [x.t, N[x.k]]), hint: o.hint, losning: m.map(x => gLos(x, N)) }; }
};
const GPLAN = [, ["valg", "valg", "sorter"], ["valg", "sorter", "finn"], ["finn", "sorter", "valg", "par"], ["alle", "finn", "sorter"], ["alle", "ute", "sorter", "ute"]];
function gmaskin(r, n, bank, N, { uten = [], bare, sort = "Hvor hører de hjemme?", par = "Hva hører sammen?", en = N.map(x => x.toLowerCase()), ...o }) { const l = paaGrad(bank, n, Math.max(12, 4 * N.length)), k = (bare ? bare[n] : GPLAN[n]).filter(x => !uten.includes(x)); return GM[r.av(k)](r, n, l, N, { sort, par, en, ...o }); }

// TEKSTBANK: tekster som alle har de samme delene i samme rekkefølge. deler = [navn, …]. x = [emne, del 1, del 2, …, ett innslag som ikke passer (hvis fremmed)]
const visDeler = (x, N) => bokser(N.map((a, i) => [a, x[i + 1], FARG[i % 6]]), { p: .4 });
const TM = {
  rolle: (r, n, x, N, l, o) => { const k = r.hel(0, N.length - 1); return V(`Hvilken del av ${o.tekst} er dette?\n*${x[k + 1]}*`, N[k], r.trekk(ulikt(N, N[k]), n < 2 ? 2 : 3), { t: `Slik er ${o.tekst} bygd opp (${x[0]}):`, f: visDeler(x, N) }, { hint: o.hint }); },
  sorter: (r, n, x, N, l, o) => { const g = r.trekk(N.map((_, i) => i), 3).sort((a, b) => a - b), y = r.av(l.filter(z => z !== x)); return { type: "sorter", sp: "Hvilken del av teksten er dette?", kurver: g.map(k => N[k]), ting: g.flatMap(k => [[x[k + 1], g.indexOf(k)], [y[k + 1], g.indexOf(k)]]), hint: o.hint, losning: [x, y].map(z => ({ t: `Teksten om ${z[0]}:`, f: visDeler(z, N) })) }; },
  mangler: (r, n, x, N, l, o) => { const k = r.hel(0, N.length - 1), y = r.trekk(l.filter(z => z !== x), 2); return V(`Hva passer på den tomme plassen?`, x[k + 1], ulikt([y[0][k + 1], n > 2 ? y[1][k + 1] : undefined, o.fremmed ? x[N.length + 1] : y[1][(k + 1) % N.length + 1]].filter(z => z), x[k + 1]), { t: `Plassen er til ${N[k].toLowerCase()}. Hele teksten:`, f: visDeler(x, N) }, { fig: bokser(N.map((a, i) => [n > 3 ? `Del ${i + 1}` : a, i === k ? "…" : x[i + 1], i === k ? "graa" : FARG[i % 6]]), { p: .1 }), hint: n > 3 ? "Hva gjør delen før, og hva gjør delen etter?" : "Se på navnet på delen, og på hva teksten handler om." }); },
  rekke: (r, n, x, N, l, o) => ({ type: "rekke", sp: `Sett delene i ${o.tekst} i en god rekkefølge.`, svar: x.slice(1, N.length + 1), hint: o.hint, losning: { t: "Slik henger teksten sammen:", f: visDeler(x, N) } }),
  fremmed: (r, n, x, N, l, o) => { const b = x.slice(1, N.length + 1), i = r.hel(1, b.length - 1), s = o.fremmed && r.sjanse(.6) ? x[N.length + 1] : r.av(l.filter(z => z !== x))[r.hel(2, N.length)]; b.splice(i, 0, s); return { type: "merk", sp: `Én setning hører ikke hjemme i ${o.tekst}. Trykk på den.`, biter: b, svar: [i], hint: "Les hele teksten først. Hva bryter med emnet eller tonen?", losning: { t: `**${s}** passer ikke her. Uten den blir teksten slik:`, f: visDeler(x, N) } }; },
  par: (r, n, x, N, l, o) => { const g = r.trekk(N.map((_, i) => i), 4).sort((a, b) => a - b); return { type: "par", sp: "Hvilken setning hører til hvilken del?", par: g.map(k => [N[k], x[k + 1]]), hint: o.hint, losning: { t: "Slik er teksten bygd opp:", f: visDeler(x, N) } }; }
};
const TPLAN = [, ["rolle", "rolle", "mangler"], ["rolle", "mangler", "par"], ["mangler", "rekke", "sorter", "fremmed"], ["rekke", "fremmed", "mangler", "sorter"], ["mangler", "fremmed", "rekke"]];
const tmaskin = (r, n, l, N, o) => TM[r.av((o.bare ? o.bare[n] : TPLAN[n]))](r, n, r.av(l), N, l, o);
const graderV = g => (n, r) => r.av(g[n - 1])(r, n);                                    // [[oppgave, oppgave], …]: én liste per grad
const parTo = (sp, bank, topp, hint = "Begynn med dem du er sikker på.") => (r, n) => { const l = r.trekk(bank, n < 2 ? 4 : 5); return { type: "par", sp, par: l.map(x => [x[0], x[1]]), hint, losning: { t: "Slik hører de sammen:", f: F.tabell([topp, ...l.map(x => [x[0], x[1]])]) } }; };

/* ============================================================
   Nynorsk: bøyningstabeller og hele setninger
   ============================================================ */
// BØYNINGSTABELL. B = { bank: [{ ord, bm, f: [[former i første kolonne], …], k: klasse }], kol: [navn], sp: [(x) => setning med ___], N: [klassenavn], hvilken: «Hva slags verb», regel(x), falsk(x, i) => gale former, ukjent: i => sann når kolonnen ikke skal spørres om }
const tabF = (B, x) => F.tabell(B.kol.map((k, i) => [k, `{gronn:${x.f[i].join(" / ")}}`]), { topp: false }), tabL = (B, x) => ({ t: B.regel(x), f: tabF(B, x) });
const gale = (B, x, i) => ulikt(B.falsk(x, i).filter(y => y && !x.f[i].includes(y)));
const obm = x => `**${x.ord}**` + (x.bm === x.ord ? "" : ` (${x.bm})`);
const TABM = {
  valg: (r, n, l, B) => { const x = r.av(l), i = r.av(B.spor(x)); return V(`${obm(x)} på nynorsk:\n*${B.sp[i](x)}*`, x.f[i][0], r.trekk(gale(B, x, i), n < 2 ? 2 : 3), tabL(B, x), { hint: B.hint }); },
  skriv: (r, n, l, B) => { const x = r.av(l), i = r.av(B.spor(x)); return { type: "tekst", sp: `Skriv riktig nynorsk form av ${obm(x)}.\n*${B.sp[i](x)}*`, svar: x.f[i], haand: false, hint: B.hint, losning: tabL(B, x) }; },
  sorter: (r, n, l, B) => { const g = r.trekk(ulikt(l.map(x => x.k)).filter(k => l.filter(x => x.k === k).length > 2), n > 2 ? 4 : 3).sort((a, b) => a - b), m = g.flatMap(k => r.trekk(l.filter(x => x.k === k), g.length > 3 ? 2 : 3)); return { type: "sorter", sp: B.sort, kurver: g.map(k => B.N[k]), ting: m.map(x => [x.ord, g.indexOf(x.k)]), hint: B.sorthint, losning: g.map(k => tabL(B, m.find(x => x.k === k))) }; },
  par: (r, n, l, B) => { const x = r.av(l.filter(y => new Set(y.f.map(z => z[0])).size === y.f.length)) || l[0]; return new Set(x.f.map(z => z[0])).size < x.f.length ? TABM.valg(r, n, l, B) : { type: "par", sp: `Finn riktig form av ${obm(x)} på nynorsk.`, par: B.kol.map((k, i) => [k, x.f[i][0]]), hint: B.hint, losning: tabL(B, x) }; },
  rekke: (r, n, l, B) => { const x = r.av(l), s = f => f.join(" – "), ok = x.f.map(y => y[0]), g = []; for (let q = 0; q < 12 && g.length < 3; q++) { const i = r.av(B.spor(x)), y = r.av(gale(B, x, i)); if (y) { const z = s(ok.map((a, j) => j === i ? y : a)); if (!g.includes(z)) g.push(z); } } return V(`Hvilken rekke er riktig nynorsk?\n(${B.kol.join(" – ")})`, s(ok), g, tabL(B, x), { hint: B.hint }); },
  feilrute: (r, n, l, B) => { const x = r.av(l), i = r.av(B.spor(x)), y = r.av(gale(B, x, i)); return { type: "merk", sp: `Én av formene av ${obm(x)} er ikke riktig nynorsk. Trykk på den.`, biter: B.kol.map((k, j) => `${k}: ${j === i ? y : x.f[j][0]}`), svar: [i], hint: B.hint, losning: tabL(B, x) }; },
  flere: (r, n, l, B) => { const m = r.trekk(l, 5), a = r.hel(2, 3), f = m.map((x, j) => { const i = r.av(B.spor(x)); return [x, j < a ? B.sp[i](x).replace("___", x.f[i][0]) : B.sp[i](x).replace("___", r.av(gale(B, x, i)))]; }); return { type: "flervalg", sp: "Hvilke setninger er riktig nynorsk?", riktige: ulikt(f.slice(0, a).map(y => y[1])), feil: ulikt(f.slice(a).map(y => y[1])), hint: B.hint, losning: f.slice(a).map(y => tabL(B, y[0])) }; },
  form: (r, n, l, B) => { const x = r.av(l), i = r.hel(0, B.kol.length - 1); return x.f.some((y, j) => j !== i && y.includes(x.f[i][0])) ? TABM.valg(r, n, l, B) : V(`Hvilken form av **${x.ord}** er *${x.f[i][0]}*?`, stor(B.kol[i]), ulikt(B.kol, B.kol[i]).map(stor), tabL(B, x), { hint: "Sett ordet inn i en setning." }); }
};
const TABPLAN = [, ["valg", "valg", "par", "sorter"], ["valg", "sorter", "rekke", "form"], ["rekke", "feilrute", "skriv", "flere"], ["skriv", "flere", "feilrute"], ["skriv", "skriv", "flere"]];
const tabmaskin = (B, bare) => (r, n) => TABM[r.av((bare || TABPLAN)[n])](r, n, paaGrad(B.bank, n, 10), B);

// HELE SETNINGER: «bokmål|nynorsk med [riktig|feil] på de vanskelige stedene|andre gode ord: ord=ord2/ord3, …»
const setb = t => medGrad(t, ([bm, nn, alt = ""], l) => { if ((nn.match(/\[/g) || []).length < 2) throw new Error("Trenger minst to steder: " + l); return { bm, nn, alt: Object.fromEntries(alt.split(",").filter(x => x.trim()).map(x => { const [a, b] = x.trim().split("="); return [a.trim().toLowerCase(), b.split("/").map(y => y.trim())]; })) }; });
const steder = s => [...s.matchAll(/\[([^|\]]+)\|([^|\]]+)[^\]]*\]/g)].map(m => [m[1], m[2]]), medFeil = (s, i) => { let k = -1; return s.replace(/\[([^|\]]+)\|([^|\]]+)[^\]]*\]/g, (_, a, b) => i.includes(++k) ? b : a); };
const setLos = x => ({ t: `På nynorsk: **${hel(x.nn)}**\nDette må du passe på:`, f: F.tabell([["Ikke", "Men"], ...steder(x.nn).slice(0, 6).map(([a, b]) => [`{graa:${b}}`, `{gronn:${a}}`])]) });
// Alle setningene som er riktige når vanlige ord kan byttes ut (høyst 300)
const alleSetn = x => orda(hel(x.nn)).reduce((l, w) => { const a = [w, ...[...(x.alt[w.toLowerCase()] || []), ...(GODTA.nn[w.toLowerCase()] || [])].map(y => w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? stor(y) : y)]; return l.length * a.length > 300 ? l.map(s => s + w) : l.flatMap(s => a.map(y => s + y)); }, [""]);
const SETM = {
  valg: (r, n, l) => { const x = r.av(l), s = steder(x.nn).map((_, i) => i), f = []; for (let q = 0; q < 20 && f.length < 3; q++) { const y = medFeil(x.nn, r.trekk(s, n < 3 ? r.hel(1, 2) : 1)); if (!f.includes(y)) f.push(y); } return V(`Hvordan blir setningen på nynorsk?\n*${x.bm}*`, hel(x.nn), f, setLos(x), { hint: "Sammenlign svarene ord for ord. Hvor er de ulike?" }); },
  fyll: (r, n, l) => { const x = r.av(l); return { type: "fyll", sp: `Gjør setningen om til nynorsk.\n*${x.bm}*`, tekst: x.nn, hint: "Ta ett ord om gangen. Likner det mest på bokmål?", losning: setLos(x) }; },
  bygg: (r, n, l) => { const x = r.av(l.filter(y => hel(y.nn).split(" ").length < 10)), b = hel(x.nn).split(" "); return { type: "bygg", sp: `Bygg setningen på nynorsk.\n*${x.bm}*`, svar: b, ekstra: r.trekk(ulikt(steder(x.nn).map(y => y[1]).filter(y => !/ /.test(y)), ...b), Math.min(3, 13 - b.length)), skille: " ", hint: "Noen av bitene er bokmål. De skal ikke være med.", losning: setLos(x) }; },
  merk: (r, n, l) => { const x = r.av(l.filter(y => steder(y.nn).filter(z => !/ /.test(z[1])).length > 1)), g = steder(x.nn).map((y, i) => / /.test(y[1]) ? -1 : i).filter(i => i >= 0), a = r.hel(1, Math.min(n > 3 ? 3 : 2, g.length)), v = r.trekk(g, a); let k = -1; return { type: "merk", sp: a > 1 ? `Setningen skal være på nynorsk, men ${tallord(a)} ord er ikke det. Trykk på dem.` : "Setningen skal være på nynorsk, men ett ord er ikke det. Trykk på det.", tekst: x.nn.replace(/\[([^|\]]+)\|([^|\]]+)[^\]]*\]/g, (_, p, q) => v.includes(++k) ? `[${q}]` : p), hint: "Les ordene høyt, ett for ett.", losning: setLos(x) }; },
  rett: (r, n, l) => { const x = r.av(l), s = steder(x.nn).map((_, i) => i), v = r.trekk(s, n > 4 ? Math.min(3, s.length) : Math.min(2, s.length)); return { type: "tekst", sp: `Rett setningen så alt blir nynorsk. ${stor(tallord(v.length))} steder er feil.`, start: medFeil(x.nn, v), svar: alleSetn(x).filter(y => y !== medFeil(x.nn, v)), noye: true, hint: "Se etter bokmålsord og bokmålsendelser.", losning: setLos(x) }; },
  skriv: (r, n, l) => { const x = r.av(l.filter(y => hel(y.nn).length < (n > 4 ? 60 : 45))); return { type: "tekst", sp: `Skriv setningen på **nynorsk**.\n*${x.bm}*`, svar: alleSetn(x), haand: false, hint: `Setningen begynner slik: *${hel(x.nn).split(" ").slice(0, 2).join(" ")} …*`, losning: setLos(x) }; }
};
const SETPLAN = [, ["valg", "fyll", "bygg"], ["valg", "fyll", "bygg", "merk"], ["merk", "fyll", "bygg", "valg"], ["merk", "rett", "skriv"], ["skriv", "rett", "skriv"]];
const setmaskin = (bank, bare) => (r, n) => SETM[r.av((bare || SETPLAN)[n])](r, n, paaGrad(bank, n, 14));

// FRI SKRIVING med fem grader: minst antall ord øker, og hver grad har egne krav. krav[n] = [[krav, punkt i sjekklisten], …]
const FRIMIN = [, 40, 50, 60, 70, 75], nord = s => (s.match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length;
const frig = (r, n, bank, krav, sjekk) => { const l = bank.filter(x => nord(x.eks) >= FRIMIN[n]), x = r.av(l.length > 7 ? l : bank), k = r.av(krav[n][x.ty] || krav[n]); return { type: "fri", sp: `${x.sp}\n**Ekstra krav til teksten din:** ${k[0]}`, sjekk: [...r.trekk(x.sjekk || sjekk, 3), k[1]], eksempel: x.eks, min: Math.min(FRIMIN[n], nord(x.eks)), start: x.start }; };
/* ==================== Grad 4 og 5: hele avsnitt i stedet for løse setninger ==================== */
// Grad 4 og 5 får for det meste de nye oppgavene. nye: [[grad 4-funksjoner], [grad 5-funksjoner]], hver er f(r, n)
const tungt = (n, r, gammel, [fire, fem], a = [.4, .1]) => n < 4 || r.sjanse(a[n - 4]) ? gammel() : r.av(n < 5 ? fire : fem)(r, n);
// «Tittel|tekst med [riktig|feil|kode]». K: kode → regelen. Setninger kan skilles med « / » når tegnene er det det handler om.
const AVRE = /\[([^|\]]+)\|([^|\]]+)\|([a-z])\]/g, avst = s => [...s.matchAll(AVRE)].map(m => [m[1], m[2], m[3]]);
const avb = t => L(t).map(l => { const i = l.indexOf("|"), tx = l.slice(i + 1); return { tit: l.slice(0, i), tx, st: avst(tx) }; });
const avinn = (s, v, f = (a, b) => b) => { let k = -1; return s.replace(AVRE, (_, a, b) => v.includes(++k) ? f(a, b) : a).replace(/ \/ /g, " "); };
const avset = x => x.tx.includes(" / ") ? x.tx.split(" / ") : x.tx.split(/(?<=[.!?]) (?=[A-ZÆØÅ\[«–])/);
const avlos = (st, K) => [{ t: "Slik skal det være:", f: F.tabell([["Ikke", "Men"], ...st.map(s => [`{graa:${s[1]}}`, `{gronn:${s[0]}}`])]) }, ...[...new Set(st.map(s => s[2]))].slice(0, 3).map(k => ({ t: K[k] }))];
// Semikolon kan også være punktum eller tankestrek, og kolon foran noe annet enn en replikk kan være tankestrek
const avandre = y => avst(y).reduce((l, s) => s[0] === ";" ? l.flatMap(z => [z, z.replace(/; (.)/, (_, b) => ". " + b.toUpperCase()), z.replace("; ", " – ")]) : s[0] === ":" ? ulikt(l.flatMap(z => [z, z.replace(/: (?!«)/, " – ")])) : l, [avinn(y, [])]);
const alleNr = x => x.st.map((_, i) => i), i4 = (r, l, a) => r.trekk(l, Math.min(a, l.length)).sort((p, q) => p - q);
const AVM = {
  fyll: (r, n, x, K, o) => { const v = i4(r, alleNr(x), 6); return { type: "fyll", sp: `Velg det som er riktig.\n**${x.tit}**`, tekst: avinn(x.tx, v, (a, b) => `[${a}|${b}]`), hint: o.hint, losning: avlos(v.map(i => x.st[i]), K) }; },
  merk: (r, n, x, K, o) => { const v = i4(r, alleNr(x).filter(i => !/ /.test(x.st[i][1])), n > 4 ? 4 : r.hel(2, 3)); return { type: "merk", sp: `Teksten har **${tallord(v.length)} feil** (${o.hva}). Trykk på dem.\n**${x.tit}**`, tekst: avinn(x.tx, v, (a, b) => `[${b}]`), hint: o.hint, losning: avlos(v.map(i => x.st[i]), K) }; },
  tell: (r, n, x, K, o) => { const v = i4(r, alleNr(x), r.hel(1, 5)); return { type: "tall", sp: `Hvor mange feil er det i teksten? Se etter **${o.hva}**.`, fig: bokser([[x.tit, avinn(x.tx, v), "graa"]]), svar: v.length, hint: `Det er mellom én og fem. ${o.hint}`, losning: avlos(v.map(i => x.st[i]), K) }; },
  rett: (r, n, x, K, o) => { const s = avset(x), l = s.map((y, i) => avst(y).length > 1 ? y : s[i + 1] ? `${y} ${s[i + 1]}` : "").filter(y => y && avst(y).length > 1 && avst(y).length < 5 && avinn(y, []).length < 150), y = r.av(l), st = avst(y), v = i4(r, st.map((_, i) => i), n > 4 ? 3 : 2); return { type: "tekst", sp: `${stor(tallord(v.length))} steder er feil. Rett teksten.`, start: avinn(y, v), svar: avandre(y), noye: true, haand: false, ...(o.tegn ? { tegn: o.tegn } : {}), hint: o.hint, losning: avlos(v.map(i => st[i]), K) }; },
  setning: (r, n, x, K, o) => { const s = avset(x), v = i4(r, s.map((_, i) => i).filter(i => avst(s[i]).length), n > 4 ? 3 : 2); return { type: "merk", sp: `**${stor(tallord(v.length))} setninger** har feil (${o.hva}). Trykk på dem.\n**${x.tit}**`, biter: s.map((y, i) => avinn(y, v.includes(i) ? [r.hel(0, avst(y).length - 1)] : [])), svar: v, hint: o.hint, losning: avlos(v.flatMap(i => avst(s[i])), K) }; },
  regel: (r, n, x, K) => { const s = r.av(x.st.filter(y => K[y[2]])), a = Object.keys(K).filter(k => k !== s[2]); return V(`I teksten **${x.tit}** skal det stå *${s[0]}*, ikke *${s[1]}*. Hvorfor?`, K[s[2]], r.trekk(a, 2).map(k => K[k]), avlos([s], K), { fig: bokser([[x.tit, avinn(x.tx, [], a => a), "graa"]]), hint: "Finn stedet i teksten, og se på ordene rundt." }); }
};
const avm = (bank, K, o, ...slag) => slag.map(s => (r, n) => AVM[s](r, n, r.av(bank), K, o));
// Korte tekster med spørsmål, fra lett til vanskelig: «== Tittel», teksten, «? spørsmål|riktig|feil|feil|forklaring»
const pasb = t => t.trim().split(/^== /m).filter(Boolean).map(b => { const l = b.trim().split("\n"); return { tit: l[0], tx: l.slice(1).filter(x => !x.startsWith("? ")).join("\n").trim(), q: l.filter(x => x.startsWith("? ")).map(x => x.slice(2).split("|").map(y => y.replace(/\\n/g, "\n"))) }; });
const pasm = (bank, hint) => (r, n) => { const x = r.av(bank), m = n > 4 ? x.q.slice(1) : x.q.slice(0, -1); return { passasje: { tittel: x.tit, tekst: x.tx }, deler: r.trekk(m, 2).map(q => V(q[0], q[1], q.slice(2, -1), q[q.length - 1], { hint })) }; };

/* ==================== Rettskriving ==================== */
/* ---------- Ett ord eller flere? ---------- */
const DELREG = {
  s: ["Sammensatt ord", "Når to ord slår seg sammen og blir navnet på én ting, skrives de i ett. Trykket ligger på den første delen: *FOTballkamp*.", "Er det navnet på én ting? Si det høyt, og hør hvor trykket er."],
  t: ["Fast uttrykk i flere ord", "Dette er et fast uttrykk som skrives i flere ord: *i dag, til slutt, etter hvert, til sammen, i tillegg*.", "Dette er et fast uttrykk. Hvordan ser det ut i ordboka?"],
  e: ["Fast uttrykk i ett ord", "Dette er et fast uttrykk som har grodd sammen til ett ord: *overalt, ifølge, altfor, underveis, likevel*.", "Dette er et fast uttrykk. Hvordan ser det ut i ordboka?"],
  b: ["Bindestrek", "Bindestrek brukes når en bokstav, et tall eller en forkortelse settes sammen med et ord (*e-post, 16-åring, tv-program*), og når en del er utelatt (*sol- og vindkraft*).", "Er en av delene et tall, en bokstav, en forkortelse eller et ord som mangler slutten?"],
  a: ["Adjektiv foran substantiv", "Her beskriver det første ordet det andre. En *stor familie* er en familie som er stor. Da er det to ord, og begge får trykk.", "Kan du sette inn *veldig* foran det første ordet, eller si at tingen *er* sånn?"]
};
const DELB = sbank(`
Vi har [fotballkamp|fotball kamp] på lørdag.|s|fotball + kamp
Mor lagde [kyllingsalat|kylling salat] til middag.|s|kylling + salat
Kafeen er [røykfri|røyk fri].|s|røyk + fri
Hun glemte [mobilladeren|mobil laderen] hjemme.|s|mobil + laderen
Jeg fikk [sommerjobb|sommer jobb] på et lager.|s|sommer + jobb
Vi møtes [i dag|idag] klokka fem.|t|i + dag
Han kommer tilbake [i morgen|imorgen].|t|i + morgen
Alt ordnet seg [til slutt|tilslutt].|t|til + slutt
Kan du ta bussen [i stedet|istedet]?|t|i + stedet
Det ligger glasskår [overalt|over alt] på gata.|e|over + alt
[Ifølge|I følge] værmeldingen blir det regn.|e|i + følge
Vi stoppet for å spise [underveis|under veis].|e|under + veis
Send meg en [e-post|epost|e post] i kveld.|b|e + post
Hun så et [tv-program|tv program|tvprogram] om hvaler.|b|tv + program
Broren min er [16-åring|16 åring|16åring].|b|16 + åring
# 2
Skjorta er [mørkeblå|mørke blå].|s|mørke + blå
Vi trenger [sitteplasser|sitte plasser] til femti personer.|s|sitte + plasser
Butikken selger [barneklær|barne klær].|s|barne + klær
De har bygd en ny [idrettshall|idretts hall].|s|idretts + hall
Gutta sparte 400 kroner [til sammen|tilsammen].|t|til + sammen
[Etter hvert|Etterhvert] ble det lettere.|t|etter + hvert
Jeg kjøpte sko og en genser [i tillegg|itillegg].|t|i + tillegg
Alle må være [om bord|ombord] før klokka ni.|t|om + bord
Du har [altfor|alt for] mange planer i helga.|e|alt + for
Han jogger ikke hver dag, men [innimellom|inn i mellom].|e|inn + i + mellom
Finalen er en [EM-kamp|EM kamp].|b|EM + kamp
Vi fikk utdelt et [A4-ark|A4 ark].|b|A4 + ark
# 3
[For øvrig|Forøvrig] er møtet flyttet til torsdag.|t|for + øvrig
Toget gikk [av sted|avsted] uten oss.|t|av + sted
Var du [til stede|tilstede] på møtet?|t|til + stede
Hun måtte begynne [på nytt|pånytt].|t|på + nytt
Han har [i hvert fall|ihvertfall] prøvd.|t|i + hvert + fall
[Dessuten|Des uten] er billettene dyre.|e|des + uten
De var trøtte, men gikk [likevel|like vel] videre.|e|like + vel
Kommunen satser på [sol- og vindkraft|sol og vindkraft].|b||Ordet *kraft* hører til begge: *solkraft og vindkraft*. Bindestreken viser at en del av det første ordet er utelatt.
Ta med [norsk- og mattebøkene|norsk og mattebøkene] i morgen.|b||Ordet *bøkene* hører til begge fagene. Bindestreken viser at en del av det første ordet er utelatt.
Hun underviser i engelsk. Hun er [engelsklærer|engelsk lærer].|s|engelsk + lærer|En *engelsklærer* underviser i engelsk. En *engelsk lærer* er en lærer fra England.
Læreren min kommer fra London. Hun er en [engelsk lærer|engelsklærer].|a|engelsk + lærer|En *engelsk lærer* er en lærer fra England. En *engelsklærer* underviser i engelsk.
Vi er sju søsken, så vi er en [stor familie|storfamilie].|a|stor + familie|En *stor familie* har mange medlemmer. I en *storfamilie* bor flere generasjoner sammen.
Besteforeldre, foreldre og barn under samme tak kaller vi en [storfamilie|stor familie].|s|stor + familie|I en *storfamilie* bor flere generasjoner sammen. En *stor familie* har bare mange medlemmer.
Vi plukket [blåbær|blå bær] i skogen og kokte syltetøy.|s|blå + bær|*Blåbær* er navnet på bæret. Flere andre bær er også blå.
Jakka kostet mye i den [dyre butikken|dyrebutikken].|a|dyre + butikken|En *dyr butikk* har høye priser. En *dyrebutikk* selger ting til dyr.
Kattemat kjøper vi i [dyrebutikken|dyre butikken].|s|dyre + butikken|En *dyrebutikk* selger ting til dyr. En *dyr butikk* har høye priser.
Han vokste opp i Bergen og er en [norsk student|norskstudent] i Paris.|a|norsk + student|En *norsk student* kommer fra Norge. En *norskstudent* studerer norsk.`, DELREG);
const SKILTB = R(`
RØYK FRITT|Røyk så mye du vil.|Det er forbudt å røyke.|RØYKFRITT
ANANAS RINGER|En ananas ringer til noen.|Vi selger ananas i skiver.|ANANASRINGER
LAMME LÅR|Lår som ikke kan bevege seg.|Kjøtt fra låret på et lam.|LAMMELÅR
KYLLING LEVER|Kyllingen er i live.|Vi selger lever fra kylling.|KYLLINGLEVER
DYR LEGE|En lege som tar mye betalt.|En lege som behandler dyr.|DYRLEGE
ENGELSK LÆRER SØKES|Læreren skal komme fra England.|Læreren skal undervise i engelsk.|ENGELSKLÆRER SØKES
NORSK STUDENT SØKER ROM|Studenten kommer fra Norge.|Studenten studerer norsk.|NORSKSTUDENT SØKER ROM
TRE BÅTER TIL LEIE|Vi leier ut 3 båter.|Vi leier ut båter som er laget av tre.|TREBÅTER TIL LEIE`);
const SKILTF = t => F.svg(420, 110, A.inn(`<rect x="12" y="14" width="396" height="80" rx="12" fill="var(--kort)" stroke="var(--ink)" stroke-width="4"/>` + F.tx(210, 63, t, { s: t.length > 18 ? 22 : 30 }), .1), { alt: "Skilt: " + t });
const skiltsp = r => { const x = r.av(SKILTB), y = r.trekk(SKILTB.filter(z => z !== x), 2), los = { t: `Slik skiltet er skrevet, betyr det: ${x[1]} Meningen var nok: ${x[2]} Da må det stå **${x[3]}**.`, f: linjer([[X(x[0], x[3])]]) }; return r.sjanse(.5) ? V("Hva betyr skiltet, slik det er skrevet?", x[1], [x[2], y[0][1], y[1][2]], los, { fig: SKILTF(x[0]), hint: "Les hvert ord for seg, helt bokstavelig." }) : V(`Meningen er: *${x[2]}*\nHvordan skal skiltet skrives?`, x[3], ulikt([x[0], x[3].replace(/^(RØYK|ANANAS|LAMME|KYLLING|DYR|ENGELSK|NORSK|TRE)/, "$1-")], x[3]), los, { hint: "Hvor mange ting er det navnet på?" }); };
const delsort = (r, n) => { const kat = x => "se".includes(x.k) ? 0 : x.k === "b" ? 2 : 1, l = paaGrad(DELB.filter(x => x.ord && !/lærer|student|familie|butikken|bær/.test(x.ord)), n), m = [0, 1, 2].flatMap(k => r.trekk(l.filter(x => kat(x) === k), k === 2 ? 2 : 3)); return { type: "sorter", sp: "Hvordan skal delene settes sammen?", kurver: ["Ett ord", "Flere ord", "Med bindestrek"], ting: m.map(x => [x.ord, kat(x)]), hint: "Sett delene inn i en setning, og se for deg ordet.", losning: m.map(x => ({ t: `**${rettOrd(x.s)}**: ${x.hvorfor}` })) }; };
ferdighet({
  id: "s8-ordskilling", fag: "skriving", trinn: 8, kap: "Rettskriving", navn: "Ett ord eller flere?", ikon: "a+b", om: "Sammensatte ord, faste uttrykk og bindestrek.",
  forklar: () => [
    { t: "Norsk setter gjerne ord sammen. Når to ord blir **navnet på én ting**, skrives de i ett: *fotballkamp, mobillader*. Engelsk deler oftere (*{en:football match}*), og derfor er det lett å gjøre feil.", f: setn([["fotball", "bla"], "+", ["kamp", "gronn"], "=", ["fotballkamp", "lilla", "én ting"]]) },
    { t: "Deler du ordet, kan **meningen endre seg**. Den som henger opp dette skiltet, vil nok ikke at folk skal røyke fritt.", f: SKILTF("RØYK FRITT") + linjer([[X("røyk fritt", "røykfritt")]]) },
    { t: "**Hør etter trykket.** I et sammensatt ord ligger trykket på første del: *ENGELSKlærer*. Er det et adjektiv foran et substantiv, får begge trykk: *en ENGELSK LÆRER*.", f: F.tabell([["Ett ord", "To ord"], ["engelsklærer\nunderviser i engelsk", "engelsk lærer\nkommer fra England"], ["dyrebutikk\nselger ting til dyr", "dyr butikk\nhar høye priser"]]) },
    { t: "**Faste uttrykk** må du bare lære. Noen er delt, andre er grodd sammen.", f: F.tabell([["Flere ord", "Ett ord"], ["i dag, i morgen", "overalt"], ["til slutt, til sammen", "ifølge"], ["etter hvert, i tillegg", "altfor, underveis"]]) },
    { t: "**Bindestrek** kommer inn når du setter sammen med tall, bokstaver eller forkortelser. Den viser også at noe er utelatt: *sol- og vindkraft*.", f: F.brikker(["e-post", "16-åring", "tv-program"], { s: 22 }) }
  ],
  oppgave: (n, r) => graderV([[a => smaskin(a, 1, DELB, { uten: ["par"] }), a => smaskin(a, 1, DELB, { uten: ["par"] }), skiltsp], [a => smaskin(a, 2, DELB, { uten: ["par"] }), a => smaskin(a, 2, DELB, { uten: ["par"] }), delsort, skiltsp], [a => smaskin(a, 3, DELB, { skriv: "Sett sammen delene, og skriv det som mangler." }), a => smaskin(a, 3, DELB, { skriv: "Sett sammen delene, og skriv det som mangler." }), delsort], [a => smaskin(a, 4, DELB, { skriv: "Sett sammen delene, og skriv det som mangler." })], [a => smaskin(a, 5, DELB, { skriv: "Sett sammen delene, og skriv det som mangler." })]])(n, r),
  rask: r => { const x = r.av(DELB.filter(y => y.ord && y.k !== "a" && !/lærer|familie|butikken|bær/.test(y.ord))), o = rettOrd(x.s), d = x.ord.split(" + "); return { q: d.join(" + "), svar: o, feil: ulikt([...galeOrd(x.s), d.join(" "), d.join(""), d.join("-")].map(y => o[0] === o[0].toUpperCase() && /[a-zæøå]/i.test(o[0]) ? stor(y) : y), o).slice(0, 3) }; }
});

/* ---------- Fremmedord og vanskelige ord ---------- */
const FREMREG = {
  a: ["-sjon", "Ord som slutter på *-tion* eller *-sion* på engelsk, skrives med **-sjon** på norsk: *situasjon, diskusjon*.", "Hvordan skriver vi sj-lyden på slutten av slike ord på norsk?"],
  d: ["Dobbel konsonant", "Dette ordet skal ha dobbel konsonant akkurat her. I fremmedord hjelper det ikke alltid å lytte, så ordet må du lære.", "Hvilken konsonant er dobbel, og hvilken er enkel?"],
  e: ["Enkel konsonant", "Her skal det være én konsonant, selv om det er fristende å skrive to.", "Hvilken konsonant er dobbel, og hvilken er enkel?"],
  l: ["Lyden skrives på en uventet måte", "Ordet er lånt, og skrivemåten røper hvor det kommer fra. Lyden kan ikke brukes alene, så legg merke til bildet av ordet.", "Se for deg ordet på trykk."],
  h: ["Like i lyd, ulike i betydning", "Ordene høres like ut, men betyr forskjellige ting. Da må du tenke på **meningen**.", "Hva betyr ordet i setningen?"]
};
const FREMB = sbank(`
Boka var veldig [interessant|interresant|interesant].|d|spennende å høre eller lese om
Vi tok en lang [diskusjon|diskution|diskusion].|a|det å diskutere
Han var i en vanskelig [situasjon|situation|sitasjon].|a|tilstand
Jeg trenger mer [informasjon|information|informasion].|a|opplysninger
Husk å skrive [adressen|addressen|adresen] på pakken.|d|der du bor
Hun la igjen en [kommentar|komentar|kommenntar].|d|en merknad
De spiste på [restaurant|resturant|restaurang].|l|et sted man spiser
Alle [passasjerene|pasasjerene|passajerene] gikk av.|d|de som reiser
Han stoppet foran [garasjen|garagen|garasjden].|l|et hus til bilen
Flyet hadde to [millioner|milioner|millonner] deler.|d|1 000 000
Hun fikk en ny [kollega|kolega|kollegga] på jobben.|d|en man jobber med
Taket hang over en stor [terrasse|terasse|terrase].|d|uteplass
Vi har [allerede|alerede|alleredde] spist.|d|før nå
# 2
De to veiene går [parallelt|paralelt|paralellt].|d|side om side
Treneren virket [aggressiv|agressiv|aggresiv].|d|sint og truende
Hun er [profesjonell|proffesjonell|profesjonel] danser.|d|har det som yrke
[Regissøren|Rejisøren|Regisøren] ropte «klar».|l|den som leder en film
Han søkte på et [abonnement|abonement|abbonement] på avisa.|d|en fast avtale
Kan du hente [bagasjen|bagagen|baggasjen]?|l|koffertene
Vi bor i tredje [etasje|etage|ettasje].|l|del av et hus
[Temperaturen|Tempraturen|Temperaturren] falt raskt.|l|hvor varmt det er
Laget fikk mye [motivasjon|motivation|mottivasjon] av seieren.|a|lyst til å gjøre noe
Hun har god [rytme|rytmme] i kroppen.|e|jevn takt
Han er en god [kamerat|kammerrat|kamerrat].|e|venn
Hun spiller [trompet|trompett|trommpet].|e|et blåseinstrument
Naboen satt på [balkongen|ballkongen|balkonggen].|e|en liten uteplass på en vegg
[Karrieren|Karieren|Karierren] hans varte i ti år.|d|yrkeslivet
# 3
Billetten er ikke [verdt|vært|hvert] så mye.|h|har en viss verdi
Jeg har aldri [vært|hvert|verdt] i Tromsø.|h|av *å være*
Møtet er på samme tid [hvert|vært|verdt] år.|h|alle, ett for ett
Kampen ble avlyst på grunn av [været|hværet|vært].|h|sol, regn og vind
Han er [enda|ennå] høyere enn broren sin.|h|i større grad
Vi kommer [gjerne|hjerne] på besøk.|h|med glede
Kveldens [vert|vært|verdt] ønsket oss velkommen.|h|den som tar imot gjester
Hun skrev [grammatikken|gramatikken|grammattikken] på en uke.|d|læren om språket
De satte ned en [kommisjon|komisjon|kommision] på ti medlemmer.|a|et utvalg|**Kommisjon** har dobbel *m*, og slutten *-sion* blir **-sjon** på norsk.
Det var en stor [suksess|suksses|sukksess].|d|noe som gikk veldig bra
Han spiste av en gammel [tallerken|talerken|tallerkenn].|d|et fat
[Opposisjonen|Oposisjonen|Oppositionen] stemte mot forslaget.|a|motstanderne|**Opposisjon** har dobbel *p*, og slutten *-tion* blir **-sjon** på norsk.
Vi må finne et [kompromiss|kompromis|komprommiss].|d|en mellomløsning
Boka gir et godt [psykologisk|sykologisk|psykolojisk] bilde av krigen.|l|om sinnet`, FREMREG);
FREMB.forEach(x => { const o = rettOrd(x.s).toLowerCase(), d = [...o.matchAll(/([bcdfghjklmnpqrstvwxz])\1/g)].map(m => `*${m[0]}*`); if (x.k === "d") x.hvorfor = `I **${o}** er ${d.length > 1 ? d.map(z => z.slice(0, 2) + "*").join(" og ") + " doble" : d[0].slice(0, 2) + "* dobbel"}. De andre konsonantene er enkle.`; if (x.k === "e") x.hvorfor = `I **${o}** er ingen av konsonantene doble.`; });
const FREMORD = R(`konsekvens|følge\nargument|begrunnelse\nkompromiss|mellomløsning\neventuell|mulig\naktuell|viktig akkurat nå\npermanent|varig\nmidlertidig|for en kort tid\nkonkret|som kan tas og føles på\nabstrakt|som bare finnes i tankene\nkonflikt|strid\nillustrasjon|bilde som forklarer\nalternativ|en annen mulighet\nidentisk|helt lik\nmotivasjon|lyst til å gjøre noe\nkritisk|som vurderer og stiller spørsmål\ndefinisjon|nøyaktig forklaring av et ord\nautomatisk|av seg selv\nillegal|ulovlig\nintens|svært sterk\nnøytral|som ikke tar parti\noptimist|en som tror det går bra\nsymbol|noe som står for noe annet\npresis|nøyaktig\nrelevant|som har med saken å gjøre`);
const FREMSETN = R(`Det er ikke [relevant|identisk|intens|permanent] hva hun hadde på seg.\nJeg ser ingen forskjell. De to bildene er helt [identiske|konkrete|abstrakte|kritiske].\nHva blir [konsekvensene|symbolene|illustrasjonene|optimistene] hvis isen smelter?\nHan har ikke fast jobb, bare en [midlertidig|permanent|automatisk|illegal] stilling.\nVi trenger et [konkret|abstrakt|nøytralt|intenst] eksempel, ikke bare store ord.\nDommeren må være [nøytral|aktuell|identisk|abstrakt].\nBegge måtte gi seg litt før de fant et [kompromiss|symbol|abonnement|argument].\nDua er et [symbol|argument|kompromiss|alternativ] på fred.\nDøra åpner seg [automatisk|konkret|relevant|kritisk] når du kommer.\nHva er det beste [argumentet|symbolet|bildet|unntaket] for forslaget?\nSmerten var kort, men [intens|permanent|eventuell|nøytral].\nHun er [optimist|konflikt|symbol|definisjon] og tror alltid at det ordner seg.`);
const fremmening = (r, n) => { const x = r.av(FREMORD), f = r.trekk(FREMORD.filter(y => y !== x), 3), los = `**${stor(x[0])}** betyr *${x[1]}*.`; return n < 3 || r.sjanse(.4) ? V(`Hva betyr **${x[0]}**?`, x[1], f.map(y => y[1]), los, { hint: "Har du sett ordet i en setning? Hva kunne det ha stått der i stedet?" }) : V(`Hvilket fremmedord betyr *${x[1]}*?`, x[0], f.map(y => y[0]), los, { hint: "Prøv hvert ord i en setning." }); };
const fremset = (r, n) => { const l = r.trekk(FREMSETN, n > 3 ? 2 : 1); return { type: "fyll", sp: l.length > 1 ? "Velg fremmedordet som passer i hver setning." : "Velg fremmedordet som passer.", tekst: l.map(x => x[0]).join("\n"), hint: "Hva skal setningen bety?", losning: l.map(x => ({ t: hel(x[0]) })) }; };
ferdighet({
  id: "s8-fremmedord", fag: "skriving", trinn: 8, kap: "Rettskriving", navn: "Fremmedord og vanskelige ord", ikon: "-sjon", om: "Skriv dem riktig, og vit hva de betyr.",
  forklar: () => [
    { t: "Mange ord er **lånt** fra fransk, latin, gresk og engelsk. Da kan du ikke alltid skrive det du hører.", f: F.tabell([["Fra", "Ord"], ["fransk", "restaurant, garasje, terrasse"], ["latin", "informasjon, argument"], ["gresk", "grammatikk, psykologi"]]) },
    { t: "Det er likevel mønstre. Engelsk **-tion** og **-sion** blir **-sjon** på norsk.", f: linjer([[["{en:situation}", "graa"], "→", ["situa{rod:sjon}", "gronn"]], [["{en:discussion}", "graa"], "→", ["disku{rod:sjon}", "gronn"]]]) },
    { t: "De fleste feilene handler om **dobbel konsonant**. Lær hvor den er, og hvor den *ikke* er: *interessant* har én r og to s-er.", f: F.ord([["inte"], ["r", "bla"], ["e"], ["ss", "rod"], ["ant"]], { s: 44, under: "én r, to s-er" }) },
    { t: "Noen ord **høres like ut**, men betyr ulike ting. Stavekontrollen finner dem ikke. Da må du tenke på meningen.", f: F.tabell([["Ord", "Betyr"], ["vært", "av *å være*"], ["hvert", "alle, ett for ett"], ["verdt", "har en verdi"]]) },
    { t: "**Vanlig feil:** å bruke et fremmedord man ikke er sikker på. Vet du ikke helt hva ordet betyr, så slå det opp eller velg et enklere.", f: setn(["Det er ikke", X("intens", "relevant"), "for saken."]) }
  ],
  oppgave: (n, r) => graderV([[a => smaskin(a, 1, FREMB, { uten: ["par"] }), a => smaskin(a, 1, FREMB, { uten: ["par"] }), fremmening, parTo("Finn ordene som betyr det samme.", FREMORD, ["Fremmedord", "Betyr"])], [a => smaskin(a, 2, FREMB, { uten: ["par", "sorter"] }), a => smaskin(a, 2, FREMB, { uten: ["par", "sorter"] }), fremset, parTo("Finn ordene som betyr det samme.", FREMORD, ["Fremmedord", "Betyr"])], [a => smaskin(a, 3, FREMB, { uten: ["hvorfor"], skriv: "Skriv ordet som mangler. Forklaringen står i parentesen." }), a => smaskin(a, 3, FREMB, { uten: ["hvorfor"], skriv: "Skriv ordet som mangler. Forklaringen står i parentesen." }), fremset, fremmening], [a => smaskin(a, 4, FREMB, { uten: ["sorter"], skriv: "Skriv ordet som mangler. Forklaringen står i parentesen." }), a => smaskin(a, 4, FREMB, { uten: ["sorter"], skriv: "Skriv ordet som mangler. Forklaringen står i parentesen." }), fremset], [a => smaskin(a, 5, FREMB, { skriv: "Skriv ordet som mangler. Forklaringen står i parentesen." })]])(n, r),
  rask: r => { const x = r.av(FREMORD.filter(y => y[1].length < 20)); return { q: x[0], svar: x[1], feil: r.trekk(FREMORD.filter(y => y !== x && y[1].length < 20).map(y => y[1]), 3) }; }
});

/* ==================== Grammatikk ==================== */
/* ---------- Ordklassene i setningen ---------- */
const OKL = ["Substantiv", "Verb", "Adjektiv", "Pronomen", "Determinativ", "Adverb", "Preposisjon", "Konjunksjon", "Subjunksjon"], OKLE = ["et substantiv", "et verb", "et adjektiv", "et pronomen", "et determinativ", "et adverb", "en preposisjon", "en konjunksjon", "en subjunksjon"];
const OKLREG = ["Substantiv er navn på ting, personer, steder, følelser og hendelser. Du kan ofte sette *en, ei* eller *et* foran.", "Verb sier hva noen gjør, eller hva som skjer. De kan bøyes i tid: *nå* og *i går*.", "Adjektiv beskriver substantiv og bøyes etter dem: *en varm dag, et varmt rom, varme dager*.", "Pronomen står alene i stedet for et substantiv: *jeg, henne, vi, man, hvem*.", "Determinativer står sammen med et substantiv og peker det ut, sier hvem som eier det, eller hvor mange det er: *min, denne, to, hver*.", "Adverb sier noe om verbet, om et adjektiv eller om hele setningen: *når, hvor, hvordan, i hvor stor grad*. De bøyes ikke som adjektiv.", "Preposisjoner står foran et ledd og viser plass, retning, tid eller sammenheng: *på bordet, til Bodø, etter skolen*.", "Konjunksjoner binder sammen ledd eller setninger av samme slag: *og, men, eller, for, så*.", "Subjunksjoner innleder leddsetninger: *at, om, fordi, når, hvis, mens, som*."];
const OKLB = medGrad(`
**Løpet** begynner klokka ti.|0|Her er *løpet* navnet på en hendelse: *et løp – løpet*.
Hun har et stort **ønske**.|0|Det står *et* foran, og du kan si *ønsket, ønsker*.
**Latteren** hennes smittet.|0|*Latteren* er noe vi kan snakke om som en ting: *en latter – latteren*.
Vi **løper** hver tirsdag.|1|Det er noe vi gjør, og i går heter det *løp*.
De **ønsker** seg en hund.|1|Her er det noe de gjør. I går *ønsket* de seg en hund.
Telefonen **er** borte.|1|*Er* er presens av *å være*.
Suppa er **varm**.|2|Ordet beskriver suppa og kan bøyes: *varm – varmere – varmest*.
De **gamle** husene står fortsatt.|2|Ordet beskriver husene: *gammel – gamle*.
Barna var **trøtte**.|2|Ordet beskriver barna og er bøyd i flertall.
**Vi** møtes klokka seks.|3|Ordet står i stedet for navnene på dem som møtes.
Jeg så **henne** på bussen.|3|Ordet står alene, i stedet for et navn.
Kan du hjelpe **meg**?|3|Ordet står i stedet for navnet på den som snakker.
Katten ligger **under** bordet.|6|Ordet viser hvor katten er i forhold til bordet.
Vi reiser **til** Bodø.|6|Ordet viser retningen.
Gaven er **fra** Ali.|6|Ordet viser hvor gaven kommer fra.
# 2
**Svømming** er god trening.|0|Her er det navnet på en aktivitet, ikke noe noen gjør akkurat nå.
Det er **kulda** jeg ikke tåler.|0|*Kulde – kulda* er et substantiv. Adjektivet heter *kald*.
Vi **måtte** snu ved broa.|1|*Måtte* er et hjelpeverb. Nåtid er *må*.
Kaffen **lukter** godt.|1|I går *luktet* den godt. Ordet kan bøyes i tid.
Hun har en **spennende** jobb.|2|Ordet beskriver jobben.
**Hvem** ringte?|3|Ordet står i stedet for navnet vi spør etter.
Han barberte **seg**.|3|*Seg* er et refleksivt pronomen og peker tilbake på *han*.
Det er **min** sykkel.|4|Ordet står til *sykkel* og sier hvem som eier den.
**Denne** boka er lånt.|4|Ordet står til *boka* og peker den ut.
Vi trenger **to** stoler til.|4|Tallordet står til *stoler* og sier hvor mange.
**Hver** deltaker får et nummer.|4|Ordet står til *deltaker*.
Han snakker **alltid** om fotball.|5|Ordet sier når han snakker om fotball.
Jeg har **aldri** vært der.|5|Ordet sier noe om verbet: når det har skjedd.
Det var **veldig** kaldt.|5|Ordet forsterker adjektivet *kaldt*.
Bussen går **nå**.|5|Ordet sier når bussen går.
Hun er **ikke** hjemme.|5|*Ikke* er et adverb som nekter hele setningen.
Vi vil bade, **men** vannet er kaldt.|7|Ordet binder sammen to helsetninger.
Vil du ha te **eller** kaffe?|7|Ordet binder sammen to ledd av samme slag.
Hun sang, **og** han spilte.|7|Ordet binder sammen to helsetninger.
# 3
Hun sa **at** hun var sulten.|8|*At* innleder leddsetningen *at hun var sulten*.
Vi ble inne **fordi** det regnet.|8|*Fordi* innleder leddsetningen *fordi det regnet*.
**Hvis** du vil, kan du bli med.|8|*Hvis* innleder leddsetningen *hvis du vil*.
Han sang **mens** han vasket.|8|*Mens* innleder leddsetningen *mens han vasket*.
Boka **som** ligger der, er min.|8|*Som* innleder leddsetningen *som ligger der*.
Vi gikk hjem, **for** det var sent.|7|*For* binder sammen to helsetninger. Den andre kan stå alene.
**Hvilken** buss tar du?|4|Ordet står til *buss* og spør etter hvilken det er.
**Man** blir sulten av å trene.|3|*Man* er et pronomen for folk flest.
**Kanskje** det snør i morgen.|5|Ordet sier hvor sikkert det er.
Brevet lå **mellom** to bøker.|6|Ordet viser hvor brevet lå i forhold til bøkene.
Det **knuste** glasset lå på gulvet.|2|Partisippet er brukt som adjektiv og beskriver glasset.`, ([t, k, h]) => ({ t, k: +k, hvorfor: h }));
// Samme ord, to roller: ord | setning | klasse | setning | klasse
const TOROLL = R(`
for|Vi gikk hjem, **for** det var sent.|7|Dette er et spill **for** hele familien.|6
om|Jeg vet ikke **om** de kommer.|8|Boka handler **om** krig.|6
løp|I går **løp** hun fem kilometer.|1|Hun vant et langt **løp**.|0
så|Det regnet, **så** vi ble inne.|7|Vi **så** en rev i hagen.|1
den|Jeg liker ikke **den** jakka.|4|Bilen er gammel, men **den** starter.|3
noen|Har du **noen** spørsmål?|4|Det er **noen** ved døra.|3
svar|Han ga meg et **svar**.|0|**Svar** på meldingen, er du snill!|1
ringer|Hun har to **ringer** på hånda.|0|Klokka **ringer** om fem minutter.|1
fisk|Vi spiste **fisk** til middag.|0|**Fisk** ikke her, det er forbudt!|1
det|**Det** huset er fredet.|4|**Det** regner ute.|3
bygg|**Bygg** hytta der oppe, sa hun.|1|Dette er et vernet **bygg**.|0
leder|Veien **leder** ned til fjorden.|1|Hun er en dyktig **leder**.|0`).map(x => ({ ord: x[0], a: x[1], ka: +x[2], b: x[3], kb: +x[4] }));
// Setninger der hvert ord er merket: S V A P D B(adverb) R(preposisjon) K U, og - for ord det ikke spørres om
const OMERK = L(`
Den/D gamle/A katten/S sov/V under/R det/D store/A bordet/S
Vi/P gikk/V sakte/- gjennom/R den/D mørke/A skogen/S
Hun/P har/V aldri/B sett/V en/D så/- stor/A båt/S
Min/D bror/S spiller/V fotball/S og/K håndball/S
Læreren/S sa/V at/U prøven/S var/V lett/A
De/P bodde/V i/R et/D lite/A hus/S ved/R sjøen/S
Jeg/P kommer/V ikke/B fordi/U jeg/P er/V syk/A
Bussen/S var/V full,/A men/K vi/P fikk/V plass/S
Hver/D morgen/S drikker/V hun/P varm/A kakao/S
Isen/S var/V tynn/A og/K farlig/A
Kanskje/B kommer/V snøen/S før/- jul/S
Han/P mistet/V nøkkelen/S mens/U han/P løp/V
To/D unge/A jenter/S satt/V på/R trappa/S
Vinden/S blåste/V kraftig/- fra/R nord/S
Hvis/U du/P fryser,/V kan/V du/P låne/V min/D jakke/S
Denne/D filmen/S er/V kort,/A men/K spennende/A`).map(l => l.split(" ").map(x => x.split("/"))), OMK = { S: 0, V: 1, A: 2, P: 3, D: 4, B: 5, R: 6, K: 7, U: 8 }, OMFL = ["substantivene", "verbene", "adjektivene", "pronomenene", "determinativene", "adverbene", "preposisjonene", "konjunksjonene", "subjunksjonene"], OMEN = ["substantivet", "verbet", "adjektivet", "pronomenet", "determinativet", "adverbet", "preposisjonen", "konjunksjonen", "subjunksjonen"];
const okMerk = (r, n) => { const l = r.av(OMERK), k = r.av(ulikt(l.map(x => x[1]), "-").filter(c => n > 2 || "SVAPR".includes(c))), a = l.filter(x => x[1] === k), s = l.map(x => x[1] === k ? x[0].replace(/^[^,]+/, "[$&]") : x[0]).join(" ") + "."; return { type: "merk", sp: `Trykk på ${a.length > 1 ? `alle ${OMFL[OMK[k]]} (${tallord(a.length)} stykker)` : OMEN[OMK[k]]} i setningen.`, tekst: s, godta: "AB".includes(k) ? l.filter(x => /^(sakte|kraftig|så)$/.test(x[0])).map(x => x[0]) : [], hint: OKLREG[OMK[k]], losning: { t: `${a.length > 1 ? stor(OMFL[OMK[k]]) : stor(OMEN[OMK[k]])} her er **${a.map(x => x[0].replace(",", "").toLowerCase()).join(", ")}**. ${OKLREG[OMK[k]]}`, f: setn(l.map(x => x[1] === k ? [x[0].replace(",", ""), FARG[OMK[k] % 6]] : x[0]), { s: 17 }) } }; };
const okTo = (r, n) => { const x = r.av(TOROLL), s = r.sjanse(.5), [a, ka, b, kb] = s ? [x.a, x.ka, x.b, x.kb] : [x.b, x.kb, x.a, x.ka], los = [{ t: `*${a}*\n**${OKL[ka]}.** ${OKLREG[ka]}` }, { t: `*${b}*\n**${OKL[kb]}.** ${OKLREG[kb]}` }]; return r.sjanse(.5) ? V(`Ordet *${x.ord}* står i begge setningene. I hvilken er det **${OKLE[ka]}**?`, a, [b], los, { hint: OKLREG[ka] }) : V(`Hvilken ordklasse har det uthevede ordet?\n${a}`, OKL[ka], ulikt([OKL[kb], ...r.trekk(OKL.filter((_, i) => i !== ka && i !== kb), 2)], OKL[ka]), los, { hint: `Pass på: *${x.ord}* kan ha flere roller. Hva gjør ordet akkurat her?` }); };
const okLag = (r, n) => { const k = r.av([0, 1, 2, 5, 6]), l = OKLB.filter(x => x.k === k && x.fra < 3), x = r.av(l), o = /\*\*([^*]+)\*\*/.exec(x.t)[1], y = r.trekk(OKLB.filter(z => z.k === k && z !== x), 1)[0], f = r.trekk(OKLB.filter(z => z.k !== k), 3), w = z => /\*\*([^*]+)\*\*/.exec(z.t)[1].toLowerCase(); return V(`Hvilket ord hører til samme ordklasse som *${o.toLowerCase()}* i denne setningen?\n${x.t}`, `*${w(y)}* i «${y.t.replace(/\*\*/g, "")}»`, ulikt(f.map(z => `*${w(z)}* i «${z.t.replace(/\*\*/g, "")}»`), `*${w(y)}* i «${y.t.replace(/\*\*/g, "")}»`), [{ t: `Begge er **${OKLE[k]}**. ${OKLREG[k]}` }], { hint: OKLREG[k] }); };
const okg = (r, n, b) => gmaskin(r, n, OKLB, OKL, { bare: b, en: OKLE, finn: e => `I hvilken setning er det uthevede ordet **${e}**?`, alle: e => `I hvilke setninger er det uthevede ordet **${e}**?`, sp: t => `Hvilken ordklasse har det uthevede ordet?\n${t}`, sort: "Hvilken ordklasse har det uthevede ordet?", par: "Hvilken ordklasse har det uthevede ordet?", hint: "Hva gjør ordet i akkurat denne setningen?" });
const G5 = x => [, x, x, x, x, x];
ferdighet({
  id: "s8-ordklasser", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Ordklassene i setningen", ikon: "S V A", om: "Det er setningen som avgjør hvilken ordklasse et ord har.",
  forklar: () => [
    { t: "Vi deler ordene inn i **ordklasser** etter hva de *gjør*. Fem av dem kan bøyes eller står til et substantiv: substantiv, verb, adjektiv, pronomen og determinativ.", f: setn([["Min", "lilla", "determinativ"], ["gamle", "rod", "adjektiv"], ["bil", "bla", "substantiv"], ["bråker", "gronn", "verb"], "."]) },
    { t: "Fire er **småord som ikke bøyes**: adverb, preposisjoner, konjunksjoner og subjunksjoner. Den tiende ordklassen er **interjeksjoner**, som *hei, ja* og *au*.", f: F.tabell([["Ordklasse", "Jobb og eksempler"], ["adverb", "når, hvor, hvordan:\n*nå, der, veldig*"], ["preposisjon", "plass, tid, retning:\n*på, etter, til*"], ["konjunksjon", "binder like ledd:\n*og, men, eller*"], ["subjunksjon", "starter en leddsetning:\n*at, fordi, hvis*"]]) },
    { t: "**Pronomen eller determinativ?** Står ordet *alene*, er det et pronomen. Står det *til et substantiv*, er det et determinativ.", f: linjer([[["Den", "oransje", "pronomen"], "starter ikke."], [["Den", "lilla", "determinativ"], ["bilen", "bla"], "starter ikke."]], { p: 1 }) },
    { t: "**Samme ord kan ha ulike roller.** Derfor kan du ikke pugge en liste. Du må se på setningen.", f: linjer([["Vi", ["så", "gronn", "verb"], "en rev."], ["Det regnet,", ["så", "rosa", "konjunksjon"], "vi ble inne."]], { p: 1 }) },
    { t: "**Vanlig feil:** å tro at alle ord for handlinger er verb. *Svømming* er et substantiv: Du kan si *svømmingen*, men ikke *i går svømmingte vi*.", f: setn([["Svømming", "bla", "substantiv"], "er gøy. Vi", ["svømmer", "gronn", "verb"], "ofte."]) }
  ],
  oppgave: (n, r) => graderV([[(a) => okg(a, 1, G5(["valg", "sorter"])), a => okMerk(a, 1)], [(a) => okg(a, 2, G5(["valg", "sorter", "finn"])), a => okMerk(a, 2), okLag], [a => okg(a, 3, G5(["finn", "sorter", "valg", "par"])), a => okMerk(a, 3), okTo], [a => okg(a, 4, G5(["alle", "sorter"])), okTo, a => okMerk(a, 4)], [a => okg(a, 5, G5(["ute", "alle"])), okTo, okLag, a => okMerk(a, 5)]])(n, r),
  rask: r => { const x = r.av(OKLB.filter(y => y.t.length < 42)); return { q: x.t, svar: OKL[x.k], feil: r.trekk(OKL.filter((_, i) => i !== x.k), 3) }; }
});

/* ---------- Setningsledd ----------  S subjekt, V verbal, D direkte objekt, I indirekte objekt, P subjektspredikativ, A adverbial, - småord */
const LEDDN = { S: "Subjekt", V: "Verbal", D: "Direkte objekt", I: "Indirekte objekt", P: "Subjektspredikativ", A: "Adverbial" }, LEDDF = { S: "bla", V: "rod", D: "gronn", I: "lilla", P: "oransje", A: "graa" };
const LEDDR = { S: "**Subjektet** er den eller det som gjør noe, eller som setningen handler om. Spør: *Hvem eller hva* + verbalet?", V: "**Verbalet** er verbet, eller alle verbene som hører sammen: *leser, har lest, vil lese*.", D: "**Direkte objekt** er den eller det handlingen går ut over. Spør: *Hva eller hvem* + verbalet + subjektet?", I: "**Indirekte objekt** er den som får noe, eller som noe blir gjort for. Du kan ofte skrive det om med *til* eller *for*.", P: "**Subjektspredikativet** beskriver subjektet etter verb som *være, bli, hete, virke* og *se ut*.", A: "**Adverbialet** sier når, hvor, hvordan eller hvorfor. Det kan ofte flyttes eller sløyfes." };
const LEDDB = medGrad(`
S:Den gamle mannen|V:leste|D:avisa
S:Hunden|V:jaget|D:en katt
S:Mina|V:har kjøpt|D:en brukt gitar
S:De to søstrene|V:driver|D:en kafé
S:Vi|V:malte|D:gjerdet
S:Læreren|V:forklarte|D:oppgaven|A:to ganger
S:Toget|V:kom|A:for sent
S:Barna|V:lekte|A:i snøen
S:Brannbilen|V:kjørte|A:gjennom byen
S:Hun|V:sang|A:vakkert
S:Naboen|V:vasker|D:bilen|A:hver lørdag
S:En ukjent mann|V:ringte|A:i går
S:Regnet|V:ødela|D:avlingen
S:Bestefar|V:strikket|D:en genser|A:i påsken
# 2
S:Keeperen|V:reddet|D:ballen|A:med fingertuppene
A:I går|V:fant|S:jeg|D:en gammel mynt
A:På torget|V:selger|S:de|D:jordbær
S:Forskerne|V:har funnet|D:en ny planteart|A:i Finnmark
A:Etter kampen|V:gikk|S:alle|A:hjem
D:Den filmen|V:har|S:vi|V:sett|A:før
S:Styret|V:utsatte|D:møtet|A:på grunn av snøen
S:Elevene|V:skal levere|D:teksten|A:på fredag
A:Om natta|V:ulte|S:vinden|A:rundt hjørnet
# 3
S:Mor|V:ga|I:meg|D:nøkkelen
S:Hun|V:sendte|I:bestemoren sin|D:et langt brev
S:Han|V:lånte|I:naboen|D:en stige
S:Klassen|V:laget|I:læreren|D:et kort
S:Firmaet|V:tilbød|I:henne|D:fast jobb
S:Jeg|V:skylder|I:deg|D:femti kroner
S:Vakta|V:viste|I:oss|D:utgangen
S:Suppa|V:er|P:kald
S:Broren min|V:ble|P:elektriker
S:Hovedpersonen|V:heter|P:Jon
S:Planen|V:virker|P:umulig
S:De|V:var|P:gode venner|A:i mange år
S:Huset|V:ble|P:for lite
A:I fjor|V:var|S:sommeren|P:uvanlig varm
# 4
A:Til bursdagen|V:ga|S:vi|I:henne|D:en sykkelhjelm
D:Det spørsmålet|V:har|S:ingen|V:stilt|I:meg|A:før
S:Svømming|V:er|P:god trening
S:Å lyve|V:er|P:vanskelig
S:At du kom,|V:gledet|D:alle
S:Hun|V:sa|D:at hun ville slutte
A:Da klokka ringte,|V:våknet|S:alle
S:Boka som lå der,|V:var|P:min`, (p, l) => { const d = p.map(x => [x[0], x.slice(2)]); return { d, s: stor(d.map(x => x[1]).join(" ")) + "." }; });
const leddF = x => setn(x.d.map(([k, t]) => [t.replace(/,$/, ""), LEDDF[k], LEDDN[k].toLowerCase()]), { s: 17 }), leddLos = (x, k) => [{ t: LEDDR[k] || "Slik er setningen bygd:", f: leddF(x) }], uth = (x, i) => stor(x.d.map((y, j) => j === i ? `**${y[1]}**` : y[1]).join(" ")).replace(/^\*\*(.)/, (_, c) => "**" + c.toUpperCase()) + ".";
const lvalg = (r, n) => { const x = r.av(paaGrad(LEDDB, n, 8)), i = r.hel(0, x.d.length - 1), k = x.d[i][0], a = n < 3 ? "SVDA" : "SVDIPA"; return V(`Hvilket ledd er det uthevede?\n${uth(x, i)}`, LEDDN[k], r.trekk([...a].filter(c => c !== k), 3).map(c => LEDDN[c]), leddLos(x, k), { hint: "Finn verbalet først. Spør så: Hvem? Hva? Når? Hvor?" }); };
const lmerk = (r, n) => { const x = r.av(paaGrad(LEDDB, n, 8)), g = ulikt(x.d.map(y => y[0])).filter(c => n < 4 || c !== "V").filter(c => n > 2 || c !== "A" || x.d.filter(y => y[0] === "A").length === 1), k = r.av(g), sv = x.d.map((y, i) => y[0] === k ? i : -1).filter(i => i >= 0); return { type: "merk", sp: `Trykk på ${k === "V" && sv.length > 1 ? "begge delene av verbalet" : sv.length > 1 ? "adverbialene" : { S: "subjektet", V: "verbalet", D: "det direkte objektet", I: "det indirekte objektet", P: "subjektspredikativet", A: "adverbialet" }[k]}.`, biter: x.d.map((y, i) => (i ? y[1] : stor(y[1])) + (i === x.d.length - 1 ? "." : "")), svar: sv, hint: LEDDR[k], losning: leddLos(x, k) }; };
const lpar = (r, n) => { const x = r.av(paaGrad(LEDDB, n, 8).filter(y => new Set(y.d.map(z => z[0])).size === y.d.length && y.d.length > 2)); return { type: "par", sp: "Hvilket ledd er hver del av setningen?", par: x.d.map((y, i) => [i ? y[1] : stor(y[1]), LEDDN[y[0]]]), hint: "Begynn med verbalet, og finn så subjektet.", losning: leddLos(x) }; };
const lmonster = (r, n) => { const m = x => x.d.map(y => LEDDN[y[0]].toLowerCase()).join(" – "), l = LEDDB.filter(x => new Set(x.d.map(z => z[0])).size === x.d.length), x = r.av(l.filter(y => y.d.length > (n > 3 ? 3 : 2) || y.fra > 2)), f = r.trekk(l.filter(y => m(y) !== m(x)), 3); return r.sjanse(.5) ? V(`Hvilken setning har dette mønsteret?\n**${m(x)}**`, x.s, f.map(y => y.s), leddLos(x), { hint: "Finn verbalet i hver setning, og se hva som står foran det.", hvis: Object.fromEntries(f.map(y => [y.s, `Den har mønsteret *${m(y)}*.`])) }) : V(`Hvilket mønster har setningen?\n*${x.s}*`, stor(m(x)), ulikt(f.map(y => stor(m(y))), stor(m(x))), leddLos(x), { hint: "Del opp setningen, og ta ett ledd om gangen." }); };
const lsporr = (r, n) => { const l = LEDDB.filter(x => x.fra <= 3 && x.d.some(y => y[0] === "D")), x = r.av(l), v = x.d.filter(y => y[0] === "V").map(y => y[1]).join(" "), k = r.av(["S", "D"]), t = x.d.find(y => y[0] === k)[1], a = x.d.filter(y => y[0] !== k && y[0] !== "V").map(y => y[1]), [v1, ...v2] = v.split(" "), ledd = q => (x.d.find(y => y[0] === q) || [])[1], sub = ledd("S"), dsp = [v1, /^Mina/.test(sub) ? sub : sub[0].toLowerCase() + sub.slice(1), ...v2, ledd("I")].filter(Boolean).join(" "); return V(`*${x.s}*\nDu spør: **${k === "S" ? `Hvem eller hva ${v}?` : `Hva eller hvem ${dsp}?`}** Hva er svaret, og hvilket ledd er det?`, `${stor(t)}: ${LEDDN[k].toLowerCase()}`, ulikt([`${stor(t)}: ${LEDDN[k === "S" ? "D" : "S"].toLowerCase()}`, `${stor(a[0])}: ${LEDDN[k].toLowerCase()}`, `${stor(v)}: verbal`], `${stor(t)}: ${LEDDN[k].toLowerCase()}`), leddLos(x, k), { hint: "Sett svaret inn i setningen og se om det stemmer." }); };
const lalle = (r, n) => { const k = r.av(["I", "P", "D"]), a = r.trekk(LEDDB.filter(x => x.d.some(y => y[0] === k) && x.s.length < 60), 2), b = r.trekk(LEDDB.filter(x => !x.d.some(y => y[0] === k) && x.s.length < 60), 3); return { type: "flervalg", sp: `Hvilke setninger har **${{ I: "et indirekte objekt", P: "et subjektspredikativ", D: "et direkte objekt" }[k]}**?`, riktige: a.map(x => x.s), feil: b.map(x => x.s), hint: LEDDR[k], losning: [...a, ...b].map(x => ({ t: `*${x.s}*`, f: leddF(x) })) }; };
const lflytt = (r, n) => { const x = r.av(LEDDB.filter(y => y.d[0][0] === "S" && y.d.some(z => z[0] === "A") && y.d.length > 2 && !/har|skal|vil/.test(y.d[1][1]) && !y.d.some(z => z[0] === "A" && /^(vakkert|to ganger|for sent)$/.test(z[1])))), a = x.d.find(y => y[0] === "A"), rest = x.d.filter(y => y !== a && y[0] !== "S" && y[0] !== "V"), S = x.d[0][1], s = /^(Mina|Finnmark)/.test(S) ? S : S[0].toLowerCase() + S.slice(1), ny = [["A", a[1]], x.d[1], ["S", s], ...rest]; return { ...(n > 4 ? { type: "tekst", sp: `Skriv setningen om, så den begynner med **adverbialet**.\n*${x.s}*`, svar: stor(ny.map(y => y[1]).join(" ")) + ".", haand: false } : { type: "bygg", sp: `Begynn setningen med **adverbialet**.\n*${x.s}*`, svar: ny.map(y => y[1]), skille: " " }), hint: "Verbalet skal stå på plass nummer to. Hvor havner subjektet da?", losning: { t: "I norske helsetninger står det bøyde verbet på **andre plass**. Flytter du adverbialet fram, må subjektet stå etter verbalet.", f: leddF({ d: ny }) } }; };
ferdighet({
  id: "s8-setningsledd", fag: "skriving", trinn: 8, kap: "Grammatikk", navn: "Setningsanalyse", ikon: "S+V+O", om: "Subjekt, verbal, objekt, predikativ og adverbial.",
  forklar: () => [
    { t: "Et **setningsledd** er en del av setningen med en bestemt jobb. Begynn alltid med **verbalet**, og spør så: *Hvem gjør det?* Da har du subjektet.", f: leddF(LEDDB[0]) },
    { t: "Spør videre: *Hva?* gir **direkte objekt**. *Når, hvor, hvordan, hvorfor?* gir **adverbial**.", f: leddF(LEDDB.find(x => /^Naboen/.test(x.s))) },
    { t: "Er det noen som *får* noe? Da er det et **indirekte objekt**. Du kan bytte det ut med *til meg*: *Mor ga nøkkelen til meg.*", f: leddF(LEDDB.find(x => /^Mor ga/.test(x.s))) },
    { t: "Etter verb som *være, bli* og *hete* kommer det ikke et objekt, men et **subjektspredikativ**. Det beskriver subjektet: *Kald* sier hvordan suppa er.", f: leddF(LEDDB.find(x => /^Suppa/.test(x.s))) },
    { t: "**Vanlig feil:** å tro at det første leddet alltid er subjektet. Her er det *jeg* som fant noe. Verbalet holder seg på andre plass, og resten kan flyttes.", f: leddF(LEDDB.find(x => /^I går/.test(x.s))) }
  ],
  oppgave: (n, r) => graderV([[lvalg, lvalg, lmerk], [lvalg, lmerk, lpar, lsporr], [lvalg, lmerk, lpar, lsporr, lalle], [lmerk, lmonster, lalle, lflytt], [lmonster, lalle, lflytt, lmerk]])(n, r)
});

/* ==================== Tekst ==================== */
/* ---------- Tekstbinding ----------  tekst med **ordet**, det ordet viser til, feil, feil */
const TBREF = medGrad(`
Mira ringte legen. **Hun** hadde feber.|Mira|feberen|telefonen
Kari kjøpte en sykkel. **Den** var brukt, men hel.|sykkelen|Kari|butikken
Tusenvis av fugler samler seg på øya om våren. **Der** bygger de reir.|på øya|om våren|i reiret
Hesten løp over jordet. **Dyret** var tydelig redd.|hesten|jordet|den som så på
I 1969 landet mennesker på månen. **Da** satt folk verden over klistret til skjermen.|i 1969|på månen|for lenge siden
Kommunen vil rive kinoen. **Det** har skapt sinte reaksjoner.|at kommunen vil rive kinoen|kinoen|kommunen
Oslo er størst. **Byen** har over 700 000 innbyggere.|Oslo|en by i utlandet|innbyggerne
Broren min spiller cello. **Instrumentet** er større enn ham.|celloen|broren min|musikken
# 2
Mange sover for lite. **Dette problemet** kan gjøre det vanskelig å lære.|at mange sover for lite|at det er vanskelig å lære|at mange lærer for mye
Vi satte ut vann og mat. **Begge deler** var borte neste morgen.|vannet og maten|morgenen og kvelden|vi som satte det ut
Ali og Jonas startet et band. **Sistnevnte** spiller trommer.|Jonas|Ali|bandet
Butikken stengte i mai. **Den gangen** trodde ingen at den ville åpne igjen.|i mai|da den åpnet igjen|i butikken
Rektor foreslo å flytte festen til hallen. **Løsningen** fikk applaus.|å flytte festen til hallen|festen|hallen
Først smeltet isen. **Deretter** steg vannet i elva.|etter at isen smeltet|før isen smeltet|mens elva frøs
Noen planter lever av insekter. **Slike** planter vokser ofte i mager jord.|planter som lever av insekter|insekter|planter som trenger mye jord
# 3
Ulven og reven er i samme familie. **Den første** jakter gjerne i flokk.|ulven|reven|familien
Byen fikk ny bro i 2010. **Ti år senere** var trafikken doblet.|i 2020|i 2010|i 2000
Hun leste brevet, la det tilbake i skuffen og låste. **Alt dette** så broren hennes.|at hun leste, la brevet tilbake og låste|bare brevet|skuffen og nøkkelen
Partiet vil ha gratis buss. Motstanderne mener **forslaget** blir for dyrt.|gratis buss|partiet|motstanderne
Regnskogen huser flere arter enn noe annet sted på land. Likevel forsvinner **den** bit for bit.|regnskogen|arten|landet
Forskerne trodde at fuglene fulgte kysten. **Den antakelsen** viste seg å være feil.|at fuglene fulgte kysten|at forskerne tok feil|at fuglene kan fly`, x => ({ x }));
// Bindeord: relasjon | setning 1 | setning 2 med [riktig|feil|feil]
const RELN = ["Tillegg", "Motsetning", "Årsak og følge", "Tid", "Eksempel", "Oppsummering"], RELH = ["*i tillegg, dessuten, også*", "*men, likevel, derimot, selv om*", "*derfor, fordi, dermed, på grunn av*", "*først, deretter, samtidig, til slutt*", "*for eksempel, blant annet, som*", "*kort sagt, alt i alt, altså*"];
const TBIND = medGrad(`
0|Hytta har verken strøm eller vann. [I tillegg|Derfor|Likevel] er veien dit stengt om vinteren.
0|Treningen gir sterkere kropp. [Dessuten|Derimot|For eksempel] sover mange bedre av den.
1|Filmen fikk dårlig kritikk. [Likevel|Derfor|Dessuten] var kinosalen full.
1|Storebror elsker høyder. Lillesøster [derimot|derfor|dessuten] blir svimmel på en krakk.
2|Isen var tynn. [Derfor|Likevel|For eksempel] måtte skøyteløpet avlyses.
2|Bussen sto fast i køen. [Dermed|Likevel|Dessuten] kom vi for sent.
3|Først kutter du løken. [Deretter|Derfor|Likevel] steker du den i smør.
3|Hun låste døra. [Etterpå|Derimot|For eksempel] la hun nøkkelen under steinen.
4|Mange dyr går i dvale. Pinnsvinet, [for eksempel|derimot|derfor], sover til april.
4|Vi kan spare strøm på enkle måter. [For eksempel|Likevel|Deretter] kan vi slukke lyset i tomme rom.
5|Turen var bratt, våt og kald. [Kort sagt|For eksempel|Samtidig] frister den ikke til gjentakelse.
5|Maten var god, prisen lav og betjeningen hyggelig. [Alt i alt|Likevel|Derimot] er kafeen verdt et besøk.
# 2
0|Biblioteket låner ut bøker. Det låner [også|likevel|derfor] ut ski og telt.
1|[Selv om|Fordi|Slik at] det regnet, spilte de hele kampen ute.
1|Han hadde øvd i ukevis. [Allikevel|Derfor|I tillegg] glemte han teksten da han sto på scenen.
2|[På grunn av|Til tross for|I stedet for] tåke er alle fly innstilt.
2|Prisen på kakao har steget. [Følgelig|Likevel|For eksempel] blir sjokoladen dyrere.
3|Hun pusset tennene. [Deretter|Likevel|Derimot] la hun seg.
4|Flere idretter krever lite utstyr. [Blant annet|Derimot|Likevel] kan du løpe med et par gode sko.
5|Tallene peker samme vei i alle landene. Det er [altså|likevel|derimot] ingen tilfeldighet.
# 3
1|På den ene siden er strømmen fornybar. [På den andre siden|I tillegg|Derfor] krever vindmøllene mye plass.
1|[Til tross for|På grunn av|I likhet med] den lange køen var stemningen god.
2|Elva gikk over sine bredder, [noe som førte til|til tross for|i motsetning til] at skolen måtte stenge.
0|Forslaget er dyrt. [Dessuten|Til tross for det|Derimot] tar det lang tid å gjennomføre.
3|[Så snart|Selv om|Til tross for at] resultatet var klart, brøt jubelen løs.
5|Språk endrer seg når folk flytter, og når unge vil skille seg ut. [Som vi har sett,|For eksempel|Derimot] er det altså flere grunner.`, ([k, s]) => ({ k: +k, s, kort: RELN[+k], hvorfor: `Bindeordet viser **${RELN[+k].toLowerCase()}**. Slike bindeord er ${RELH[+k]}.`, hint: "Hva er forholdet mellom det som står før, og det som kommer etter?" }));
// Setninger som bare kan stå i én rekkefølge
const TBREK = R(`
Ved elva sto det en gammel mølle.|Den hadde stått tom i femti år.|En dag flyttet det likevel noen inn.|De nye eierne var to søstre fra byen.
Vi trenger mindre matavfall.|I dag kaster nemlig hver husholdning mange kilo mat i året.|Det meste av dette kunne vært spist.|Løsningen kan være så enkel som en handleliste.
Honningbier lever i store samfunn.|I hvert samfunn finnes det bare én dronning.|Hun legger alle eggene.|Av disse eggene klekkes nye arbeidere.
Lena fikk en pakke i posten.|Den var tung og manglet avsender.|Hun ristet forsiktig på den.|Lyden fikk henne til å slippe den i gulvet.
Først må du måle opp veggen.|Når målene er klare, sager du til plankene.|Disse skrus så fast i stenderne.|Til slutt maler du alt i én farge.
Øya har bare tolv innbyggere.|Likevel har den sin egen skole.|Den har to elever og én lærer.|Læreren er forresten mor til den ene av dem.
Mange tror at ørkener alltid er varme.|Det stemmer ikke.|Antarktis regnes for eksempel som en ørken.|Der er det både iskaldt og svært tørt.
I fjor åpnet en ny kafé i gata vår.|Den drives av tre ungdommer.|De bruker overskuddet til å arrangere konserter.|Den neste av disse er allerede på fredag.`);
// Uklar tekst: uklar | klar | feil løsning | feil løsning | hva er uklart
const TBUKL = R(`
Ali ringte Jonas fordi han var syk.|Ali var syk og ringte derfor Jonas.|Ali ringte ham fordi han var syk.|Han ringte Jonas fordi han var syk.|*Han* kan være både Ali og Jonas.
Ta kaka ut av boksen og kast den.|Ta kaka ut av boksen, og kast boksen.|Ta den ut av boksen og kast den.|Ta kaka ut og kast det.|*Den* kan være både kaka og boksen.
Sara fortalte Eva at hun hadde vunnet.|– Jeg har vunnet! sa Sara til Eva.|Hun fortalte Eva at hun hadde vunnet.|Sara fortalte henne at hun hadde vunnet.|*Hun* kan være både Sara og Eva.
Læreren snakket med eleven før han gikk hjem.|Læreren snakket med eleven før eleven gikk hjem.|Han snakket med eleven før han gikk hjem.|Læreren snakket med ham før han gikk hjem.|*Han* kan være både læreren og eleven.
Sykkelen traff bilen, men det gikk bra med den.|Sykkelen traff bilen, men bilen fikk ingen skader.|Den traff bilen, men det gikk bra med den.|Sykkelen traff den, men det gikk bra med den.|*Den* kan være både sykkelen og bilen.
Mor og datter reiste sammen, og hun hadde med kartet.|Mor og datter reiste sammen, og datteren hadde med kartet.|De reiste sammen, og hun hadde med kartet.|Mor og datter reiste sammen, og den hadde med kartet.|*Hun* kan være både moren og datteren.`);
const tbref = (r, n) => { const x = r.av(paaGrad(TBREF, n, 7)).x, o = /\*\*([^*]+)\*\*/.exec(x[0])[1]; return V(`Hva viser **${o.toLowerCase()}** til?\n${x[0].replace(/\*\*/g, m => m)}`, x[1], x.slice(2), { t: `**${o}** peker tilbake på *${x[1]}*. Slik slipper vi å gjenta oss, og setningene henger sammen.`, f: setn([x[0].split("**")[0], [o, "oransje", "= " + x[1]], x[0].split("**")[2]], { s: 17 }) }, { hint: "Bytt ut ordet med hvert av svarene, og se hva som gir mening." }); };
const tbrekke = r => { const x = r.av(TBREK); return { type: "rekke", sp: "Sett setningene i rekkefølge så teksten henger sammen.", svar: x, hint: "Se etter ord som peker tilbake: *den, disse, likevel, der, til slutt*.", losning: { t: "Småordene viser vei. Hver setning peker tilbake på den før:", f: linjer(x.map(y => [y]), { s: 16, p: .4 }) } }; };
const tbuklar = (r, n) => { const x = r.av(TBUKL); return r.sjanse(n > 4 ? .8 : .5) ? V(`Setningen er uklar:\n*${x[0]}*\nHvilken omskriving gjør den tydelig?`, x[1], [x[2], x[3]], { t: `${x[4]} Her er det bedre å gjenta ordet: **${x[1]}**` }, { hint: "Kan noe fortsatt bety to ting?" }) : V(`Hva er problemet med denne setningen?\n*${x[0]}*`, x[4], r.trekk(["Setningen mangler et verb der det skulle stått ett.", "Verbene står i ulik tid.", "Bindeordet passer ikke til resten av setningen.", "Setningen er for kort til å gi mening."], 2), { t: `${x[4]} Slik blir den tydelig: **${x[1]}**` }, { hint: "Hvem eller hva peker småordet på?" }); };
const TBG = { velg: "Velg bindeordet som passer best.", velgAlle: "Velg bindeordet som passer best i hver setning.", hvilken: "Hvilket bindeord gir best sammenheng?", flere: "I hvilke tekster passer bindeordet?", finnFeil: "I én av tekstene passer bindeordet dårlig. Hvilken?", sorter: "Hvilken sammenheng viser bindeordet?", antall: "I hvor mange av tekstene passer bindeordet?", hint: "Hva er forholdet mellom det som står før, og det som kommer etter?" };
const tbbind = b => (r, n) => smaskin(r, n, TBIND, { ...TBG, bare: G5(b) });
ferdighet({
  id: "s8-tekstbinding", fag: "skriving", trinn: 8, kap: "Skrive tekster", navn: "Tekstbinding", ikon: "→", om: "Få setningene til å henge sammen.",
  forklar: () => [
    { t: "En tekst er mer enn setninger etter hverandre. **Tekstbinding** er limet: ord som viser hvordan setningene henger sammen.", f: linjer([["Kari kjøpte en sykkel."], [["Den", "oransje", "= sykkelen"], "var brukt,", ["men", "rosa", "motsetning"], "hel."]], { p: 1 }) },
    { t: "**Peke tilbake.** Med *hun, den, der, dette, slike* slipper du å gjenta samme ord. Du kan også bruke et ord som betyr det samme: *hesten – dyret*.", f: linjer([[["Hesten", "bla"], "løp over jordet."], [["Dyret", "bla", "= hesten"], "var redd."]], { p: 1 }) },
    { t: "**Bindeord** sier hvilken sammenheng det er. Bytter du bindeord, endrer du meningen.", f: F.tabell([["Sammenheng", "Bindeord"], ...RELN.map((x, i) => [x, RELH[i].replace(/\*/g, "")])]) },
    { t: "**Rekkefølgen** må også stemme. Ord som *den, disse* og *likevel* trenger noe foran seg å peke på.", f: linjer(TBREK[0].map(y => [y]), { s: 16 }) },
    { t: "**Vanlig feil:** et pronomen som kan peke på to personer. Er du i tvil, så gjenta navnet.", f: linjer([[X("Ali ringte Jonas fordi han var syk.", "Ali var syk og ringte derfor Jonas.")]]) }
  ],
  oppgave: (n, r) => graderV([[tbref, tbbind(["velg", "velg", "hvilken"])], [tbref, tbbind(["velg", "sorter", "hvilken"])], [tbref, tbrekke, tbbind(["flere", "finnFeil", "sorter"]), tbbind(["velg", "tekst3"])], [tbrekke, tbuklar, tbbind(["tekst3", "flere", "sorter"]), tbbind(["finnFeil", "flere"])], [tbuklar, tbbind(["antall", "tekst3"]), tbbind(["antall", "sorter"]), tbref]])(n, r)
});

/* ---------- Leserinnlegget ----------  emne | overskrift | påstand | begrunnelse | motargument | tilsvar | oppfordring | usaklig */
const INNN = ["Overskrift", "Påstand", "Begrunnelse", "Motargument", "Tilsvar", "Oppfordring"];
const INNL = R(`
kveldsbuss|Ungdom må også komme seg hjem|Kommunen bør sette opp en buss etter klokka 21.|I dag går siste buss før de fleste treningene er ferdige, så mange må bli hentet.|Noen vil si at det er dyrt å kjøre en nesten tom buss.|Men én avgang på fredager koster lite og kan prøves ut i et halvt år.|Politikere: Ta saken opp før neste skoleår!|De som bestemmer, har tydeligvis aldri tatt buss i hele sitt liv.
skolemat|Tomme mager lærer dårlig|Alle elever bør få et enkelt måltid på skolen.|Den som er sulten, klarer ikke å følge med i de siste timene.|Motstanderne mener at mat er foreldrenes ansvar.|Det er sant, men skolen har også ansvar for at alle får lært noe.|Start med ett måltid i uka, og se hvordan det går!|Alle som er imot dette, hater barn.
badeplassen|La badeplassen være åpen for alle|Gjerdet ved badeplassen bør fjernes.|Stranda har vært brukt av hele bygda i flere generasjoner.|Eieren frykter søppel og bråk.|Det kan løses med søppeldunker og tydelige regler.|Kom på folkemøtet på torsdag, og si hva du mener!|Eieren er en gjerrigknark som bare tenker på seg selv.
klasseturen|En klassetur er mer enn moro|Skolen bør fortsatt ha klassetur på niende trinn.|På tur blir elevene kjent med andre enn dem de sitter ved siden av.|Det stemmer at turen koster penger som ikke alle har.|Derfor bør klassen tjene inn beløpet sammen, slik at alle kan være med.|Foreldre og lærere: Hjelp oss med å få det til!|Skoler uten klassetur er de verste i verden.
fotgjengerfeltet|Vi trenger et trygt sted å krysse veien|Det må komme et fotgjengerfelt ved skolen.|Om morgenen passerer det hundrevis av biler mens elever prøver å komme over.|Noen hevder at trafikken går saktere med et fotgjengerfelt.|Ja, noen sekunder saktere, og det er en liten pris for trygge barn.|Skriv under på oppropet før fredag!|Bilister bryr seg jo ikke om at barn blir skadet.
ungdomsklubben|Gi oss et sted å være|Ungdomsklubben bør holde åpent også i helgene.|Fredag og lørdag er dagene da flest ungdommer mangler et sted å gå.|Kommunen sier at den ikke har nok ansatte.|Flere foreldre har sagt at de gjerne tar en vakt.|Møt oss til en prat i klubben på onsdag, ordfører!|Hvis klubben stenger, blir alle kriminelle.
bruktbutikk|Gi klærne et nytt liv|Skolen bør ha en egen byttebod for klær.|Mange har klær som er for små, men helt fine, liggende i skapet.|Enkelte synes kanskje det er flaut å ta imot brukte klær.|Når alle både gir og tar, er det ingen som skiller seg ut.|Ta med ett plagg på mandag, så er vi i gang!|Bare snobber kjøper nye klær.
leksehjelp|Alle har ikke noen å spørre hjemme|Leksehjelpen på biblioteket må ikke legges ned.|Hver uke bruker rundt tretti elever tilbudet.|Politikerne peker på at kommunen må spare.|Men leksehjelpen drives nesten bare av frivillige og koster svært lite.|Bli med og snakk for leksehjelpen på møtet i kommunen!|Politikerne er for dumme til å forstå dette.`).map(x => x.map((y, i) => i === 1 ? `**${y}**` : y));
// Saklig eller usaklig
const SAKB = gbank(`
Undersøkelsen viser at to av tre elever ønsker lengre friminutt.|0|Her er det et tall som kan sjekkes.
Forslaget er dyrt, og pengene må tas fra noe annet.|0|Det er en innvending mot selve forslaget.
Jeg er uenig fordi ordningen bare hjelper dem som bor i sentrum.|0|Uenigheten er begrunnet.
Du er for ung til å forstå dette.|1|Setningen angriper personen, ikke argumentet.
Alle vet at dette er en dårlig idé.|1|*Alle vet* er ikke en begrunnelse.
Bare late folk er imot forslaget.|1|Motstanderne blir satt i bås. Ingen får svar på det de mener.
# 2
Trafikken har økt siden 2015, ifølge kommunens egne tellinger.|0|Påstanden har en kilde som kan sjekkes.
Jeg forstår innvendingen, men jeg mener at tryggheten veier tyngst.|0|Skribenten tar motparten på alvor og begrunner sitt eget syn.
Hvis vi tillater dette, går hele samfunnet i oppløsning.|1|Følgen er sterkt overdrevet og ikke begrunnet.
Den som ikke støtter oss, bryr seg ikke om dyr.|1|Det er en påstand om hva andre føler, og den finnes det ikke dekning for.
# 3
En prøveordning gir oss tall vi kan diskutere ut fra.|0|Setningen handler om saken og foreslår en løsning.
Kostnaden er reell, men den er lavere enn det vi bruker på reparasjoner i dag.|0|Skribenten innrømmer en ulempe og sammenligner.
Motstanderne vil altså at barn skal skade seg.|1|Det er å tillegge motstanderne noe de ikke har sagt.
Han som skrev innlegget, klarer jo ikke å holde orden på hagen sin engang.|1|Hagen har ingenting med saken å gjøre.
Naboen min prøvde det én gang, så det virker for alle.|1|Ett eksempel er ikke nok til å si noe om alle.`);
const innl = b => (r, n) => tmaskin(r, n, INNL, INNN, { tekst: "leserinnlegget", bare: b, fremmed: true, hint: "Hva gjør setningen: mener den noe, begrunner den, svarer den på noe, eller ber den leseren om å handle?" });
const innsak = (r, n) => gmaskin(r, n, SAKB, ["Saklig", "Usaklig"], { uten: ["par"], en: ["saklig", "usaklig"], finn: e => `Hvilken setning er **${e}**?`, alle: e => `Hvilke setninger er **${e}e**?`, sp: t => `Er dette saklig eller usaklig?\n*${t}*`, sort: "Saklig eller usaklig?", hint: "Handler setningen om saken, eller om personen? Er den begrunnet?" });
const innbegr = (r, n) => { const x = r.av(INNL), y = r.trekk(INNL.filter(z => z !== x), 2), t = r.sjanse(.5); return t ? V(`Påstand: *${x[2]}*\nHvilken setning **begrunner** påstanden best?`, x[3], [x[6], x[7], y[0][3]], { t: "En begrunnelse svarer på *hvorfor*. Den må handle om akkurat denne saken.", f: visDeler(x, INNN) }, { hint: "Sett *fordi* mellom påstanden og setningen. Henger det sammen?" }) : V(`Motargument: *${x[4]}*\nHvilket **tilsvar** er best?`, x[5], [x[7], x[2], y[0][5]], { t: "Et godt tilsvar tar innvendingen på alvor og svarer på akkurat den.", f: visDeler(x, INNN) }, { hint: "Svarer setningen på innvendingen, eller sier den noe annet?" }); };
const ren8 = t => t.replace(/\*\*/g, ""), innover = (r, n) => { const x = r.av(INNL), y = r.trekk(INNL.filter(z => z !== x), n > 3 ? 3 : 2); return V(`Hvilken **overskrift** passer til innlegget?\n*${x[2]} ${x[3]}*`, ren8(x[1]), y.map(z => ren8(z[1])), { t: "Overskriften skal vekke interesse og vise hva saken gjelder.", f: visDeler(x, INNN) }, { hint: "Hva er hovedsaken i innlegget?" }); };
ferdighet({
  id: "s8-innlegg", fag: "skriving", trinn: 8, kap: "Skrive tekster", navn: "Leserinnlegget", ikon: "!", om: "Mene noe, begrunne det og svare på innvendinger.",
  forklar: () => [
    { t: "I et **leserinnlegg** skriver du til mange på en gang, i avisa eller på nett. Du vil at leserne skal bli enige med deg, og kanskje gjøre noe.", f: bokser([["Hvem skriver?", "Du, med fullt navn", "bla"], ["Til hvem?", "Naboer, politikere, foreldre", "gronn"], ["Hvorfor?", "For å endre noe", "oransje"]]) },
    { t: "Si **påstanden** tidlig og tydelig. Så kommer **begrunnelsen**, som svarer på *hvorfor*.", f: visDeler(INNL[0].slice(0, 4), INNN.slice(0, 3)) },
    { t: "Ta med et **motargument** og svar på det. Det virker sterkt, for da ser leseren at du har tenkt på begge sider.", f: bokser([[INNN[3], INNL[0][4], "oransje"], [INNN[4], INNL[0][5], "lilla"]]) },
    { t: "Avslutt med en **oppfordring**: Hva skal leseren gjøre nå?", f: bokser([[INNN[5], INNL[0][6], "rosa"]]) },
    { t: "**Vanlig feil:** å angripe personer i stedet for å svare på saken. Da slutter leseren å høre på deg, også når du har rett.", f: linjer([[X("De som bestemmer, har aldri tatt buss!", "Siste buss går før treningen er ferdig.")]]) }
  ],
  oppgave: (n, r) => graderV([[innl(G5(["rolle"])), innsak, innover], [innl(G5(["rolle", "par", "mangler"])), innsak, innbegr], [innl(G5(["mangler", "rekke", "sorter"])), innsak, innbegr], [innl(G5(["rekke", "fremmed", "mangler", "sorter"])), innbegr, innsak], [innl(G5(["mangler", "fremmed", "rekke"])), innsak, innbegr]])(n, r)
});

/* ==================== Nynorsk ==================== */
/* ---------- Pronomen og spørreord ---------- */
const PRONREG = {
  p: ["Personlig pronomen", "*eg, du, han, ho, det, vi (eller me), de, dei*. Bokmål *jeg* er **eg**, og *hun* er **ho**.", "Hvem er det snakk om?"],
  d: ["Dei: de og dem", "Både *de* og *dem* blir **dei** på nynorsk. Ordet *dem* finnes ikke.", "Snakker vi *om* noen, eller *til* noen?"],
  f: ["De og dykk: dere", "Når du snakker *til* flere, heter det **de** som subjekt og **dykk** ellers: *De må skunde dykk.* I begge tilfeller kan du også bruke *dokker*.", "Snakker vi *om* noen, eller *til* noen?"],
  e: ["Eiendomsord", "**hennar** er *hennes*, **deira** er *deres* (de andres), og **dykkar** er *deres* (til dere).", "Hvem eier det?"],
  s: ["Spørreord med k", "Bokmål *hv-* blir **k-** eller **kv-**: *kven, kva, kvar, kvifor, korleis*.", "Hvilken bokstav begynner spørreordene med på nynorsk?"],
  u: ["Andre småord: nokon, desse, ein, kvar", "*noen* er **nokon**, *noe* er **noko**, *disse* er **desse**, *man* er **ein**, og *hver* er **kvar**.", "Er det en person eller en ting? Husk også at bokmål *hv-* blir *kv-*."]
};
const PRONB = sbank(`
[Eg|Jeg] bur i Førde.|p|jeg
Kjem [ho|hun] i morgon?|p|hun
I kveld skal [ho|hun] spele konsert.|p|hun
No må [eg|jeg] gå heim.|p|jeg
[Kven|Hvem] ringde i går?|s|hvem
[Kva|Hva] heiter du?|s|hva
[Kva|Hva] skal vi ete i dag?|s|hva
[Kvar|Hvor] bur du?|s|hvor
Kjenner du naboane? Ja, eg kjenner [dei|dem] godt.|d|dem
Foreldra mine er ute. [Dei|Dem|De] kjem heim klokka ti.|d|de
Er det [nokon|noen] heime?|u|noen
Vil du ha [noko|noe] å drikke?|u|noe
[Desse|Disse] bøkene er mine.|u|disse
# 2
Kan du hjelpe [henne|hun] med leksene?|p|henne
Er dette sykkelen [hennar|hennes]?|e|hennes
Eg ringer til [dei|dem] i kveld.|d|dem
Høyr her, alle saman: [De|Dere|Dei] må vente ute.|f|dere
Eg har sakna [dykk|dere|dei], Ali og Eva!|f|dere
[Korleis|Hvordan] går det med foten?|s|hvordan
[Kvifor|Hvorfor] er du så sein?|s|hvorfor
[Ein|Man] må øve for å bli god.|u|man
Naboane har fått hund. Hunden [deira|deres|dem] er kvit.|e|deres
Dei hjelper [kvarandre|hverandre] med leksene.|u|hverandre|*Hverandre* heter **kvarandre** på nynorsk (eller *einannan*). Bokmål *hv-* blir ofte *kv-*.
Eg fann [noko|noe] rart på loftet.|u|noe
# 3
Jonas og Emma, kvar er sekkene [dykkar|deres|deira]?|e|deres
Mor og far, kan [de|dere|dei] hente meg?|f|dere
Eg skal ringje [dykk|dere|dei] når eg er framme, bestemor og bestefar.|f|dere
Søskena mine har kvar sin nøkkel, men [dei|de|dem] gløymer han alltid.|d|de
Eg veit ikkje [kven|hvem] som vann.|s|hvem
Veit du [korleis|hvordan] dette verkar?|s|hvordan
Mor [hennar|hennes|henne] er lege.|e|hennes
Lærarane var strenge, men elevane likte [dei|dem|de] likevel.|d|dem
[Kvar|Hver] elev får ei bok.|u|hver|*Hver* heter **kvar** på nynorsk (*kvart* i intetkjønn: *kvart år*).
Katten har ete [noko|noe|nokon] han ikkje toler.|u|noe
Har du [noko|noe|nokon] å lese på?|u|noe
Dette er huset til Kari og Jon. Bilen [deira|deres|dykkar] står i garasjen.|e|deres`, PRONREG);
const PRONT = R(`jeg|eg\nmeg|meg\nhun|ho\nvi|vi eller me\ndere (subjekt)|de\ndere (objekt)|dykk\nde (om andre)|dei\ndem|dei\nhennes|hennar\nderes (til dere)|dykkar\nderes (de andres)|deira\nhvem|kven\nhva|kva\nhvor (sted)|kvar\nhvordan|korleis\nhvorfor|kvifor\nnoen (én person)|nokon\nnoe|noko\ndisse|desse\nman|ein\nhverandre|kvarandre\nhver|kvar`);
// Hvem peker ordet på? Situasjon og hvilket av de tre ordene som passer
const DEIDE = R(`
Du roper til vennene dine: «Skal ___ bli med?»|de|dei|dykk
Du forteller om vennene dine: «___ skal på kino.»|Dei|Dykk|Dykkar
Du skriver til besteforeldrene dine: «Eg gler meg til å sjå ___.»|dykk|deira|dykkar
Du forteller om besteforeldrene dine: «Eg gler meg til å sjå ___.»|dei|dykk|deira
Du spør naboene: «Er dette katten ___?»|dykkar|dykk|dei
Du forteller om naboene: «Dette er katten ___.»|deira|dei|dykk
Læreren sier til klassen: «No kan ___ gå heim.»|de|dykk|dykkar
Læreren sier til klassen: «Eg vil rose ___ for innsatsen.»|dykk|deira|dykkar
Treneren snakker om det andre laget: «___ er raske.»|Dei|Dykk|Deira
Treneren snakker om det andre laget: «Keeperen ___ er god.»|deira|dei|dykk
Du skriver til to venninner: «Takk for gåva ___!»|dykkar|dykk|dei
Du skriver til to venninner: «Eg håpar ___ kjem snart.»|de|dykk|dykkar`);
const PRONTAB = F => F.tabell([["Bokmål", "Nynorsk"], ["{graa:jeg, meg}", "{gronn:eg, meg}"], ["{graa:hun, henne}", "{gronn:ho, henne}"], ["{graa:dere}", "{gronn:de, dykk}"], ["{graa:de, dem}", "{gronn:dei, dei}"]]);
const deide = (r, n) => { const x = r.av(DEIDE), t = /^(dykkar|deira)$/i.test(x[1]) ? PRONREG.e : /^dei$/i.test(x[1]) ? PRONREG.d : PRONREG.f, los = { t: t[1], f: F.tabell([["", "subjekt", "ellers", "eier"], ["til dere", "de", "dykk", "dykkar"], ["om andre", "dei", "dei", "deira"]]) }; return n > 3 && r.sjanse(.5) ? { type: "tekst", sp: `Skriv pronomenet som mangler på **nynorsk**.\n${x[0]}`, svar: ulikt([x[1], { de: "dokker", dykk: "dokker", dykkar: "dokkar" }[x[1]]], undefined), haand: false, hint: "Snakker vi *om* noen eller *til* noen? Er det en som eier noe?", losning: los } : V(`Hvilket nynorsk ord passer?\n${x[0]}`, x[1], x.slice(2), los, { hint: "Snakker vi *om* noen eller *til* noen? Er det en som eier noe?" }); };
ferdighet({
  id: "s8-nynorsk-pronomen", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Pronomen og spørreord på nynorsk", ikon: "eg", om: "Eg, ho, dei, dykk, kven og korleis.",
  forklar: () => [
    { t: "Pronomenene er de vanligste ordene i språket. Kan du dem, ser teksten din straks ut som nynorsk.", f: PRONTAB(F) },
    { t: "Det vanskeligste er **de** og **dei**. **Dei** er noen vi snakker *om*. **De** er noen vi snakker *til*.", f: linjer([[["Dei", "bla", "vennene mine"], "skal på kino."], ["Skal", ["de", "oransje", "dere"], "bli med?"]], { p: 1 }) },
    { t: "Slik er det også med eieren: **deira** er de andres, **dykkar** er *deres* når du snakker til noen.", f: F.tabell([["", "subjekt", "ellers", "eier"], ["til dere", "de", "dykk", "dykkar"], ["om andre", "dei", "dei", "deira"]]) },
    { t: "**Spørreordene** begynner på **k**: *kven, kva, kvar, kvifor, korleis*.", f: F.tabell([["Bokmål", "Nynorsk"], ["hvem, hva", "kven, kva"], ["hvor", "kvar"], ["hvorfor", "kvifor"], ["hvordan", "korleis"]]) },
    { t: "**Vanlig feil:** å skrive *dem*. Det ordet finnes ikke på nynorsk. Heller ikke *noen* og *noe*: Det heter **nokon** og **noko**.", f: linjer([["Eg kjenner", X("dem", "dei"), "."], ["Vil du ha", X("noe", "noko"), "å drikke?"]]) }
  ],
  oppgave: (n, r) => graderV([[a => smaskin(a, 1, PRONB, { nn: true }), parTo("Finn parene: bokmål og nynorsk.", PRONT.filter(x => !/\(|eller/.test(x.join(""))).filter((x, i, l) => l.findIndex(y => y[1] === x[1]) === i), ["Bokmål", "Nynorsk"])], [a => smaskin(a, 2, PRONB, { nn: true }), a => smaskin(a, 2, PRONB, { nn: true }), deide], [a => smaskin(a, 3, PRONB, { nn: true }), a => smaskin(a, 3, PRONB, { nn: true }), deide], [a => smaskin(a, 4, PRONB, { nn: true }), a => smaskin(a, 4, PRONB, { nn: true }), deide], [a => smaskin(a, 5, PRONB, { nn: true }), a => smaskin(a, 5, PRONB, { nn: true }), deide]])(n, r),
  rask: r => { const l = PRONT.filter(x => !/eller/.test(x[1])), x = r.av(l); return { q: x[0], svar: x[1], feil: r.trekk(ulikt(l.map(y => y[1]).concat(["dem", "noe", "jeg"]), x[1], x[0]), 3) }; }
});

/* ---------- Substantiv ----------  klasse | bokmål | ein/ei/eit-form | bestemt | flere | alle (tom: bøyes etter mønsteret) */
const NSUB = medGrad(`
0|en gutt|gut
0|en bil|bil
0|en dag|dag
0|en båt|båt
0|en hund|hund
0|en stol|stol
0|en katt|katt
1|ei jente|jente
1|ei klokke|klokke
1|ei hytte|hytte
1|ei dør|dør
1|ei jakke|jakke
3|et hus|hus
3|et dyr|dyr
3|et tre|tre|treet|tre|trea
3|et skip|skip
3|et ord|ord
# 2
0|en skole|skule
0|en lærer|lærar
0|en elev|elev
0|en vei|veg
0|en skog|skog
0|en nabo|nabo
1|ei gave|gåve
1|ei uke|veke
1|ei bygd|bygd
1|ei bro|bru
1|ei avis|avis
2|ei tegning|teikning
2|en melding|melding
2|en mening|meining
3|et bilde|bilete
3|et eple|eple
3|et vindu|vindauge
3|et språk|språk
# 3
0|en forfatter|forfattar
0|en sang|song
0|en time|time
0|en by|by
1|en historie|historie|historia
1|en følelse|kjensle
2|en hendelse|hending
2|en opplevelse|oppleving
2|en setning|setning
2|en øvelse|øving
3|et spørsmål|spørsmål
3|et problem|problem
3|et brev|brev
3|et rom|rom|rommet|rom|romma
3|et øye|auge
3|et fjell|fjell`, ([k, bm, o, b, fl, afl]) => {
  k = +k; const s = o.replace(/e$/, ""), f = k === 0 ? [o, s + "en", s + "ar", s + "ane"] : k === 1 ? [o, b || s + "a", s + "er", s + "ene"] : k === 2 ? [o, o + "a", o + "ar", o + "ane"] : [o, b || s + "et", fl || o, afl || s + "a"];
  return { ord: ["ein ", "ei ", "ei ", "eit "][k] + o, o, bm, k, f: f.map(x => [x]) };
});
const SUBB = {
  bank: NSUB, kol: ["ubestemt entall", "bestemt entall", "ubestemt flertall", "bestemt flertall"], N: ["Hankjønn (ein)", "Hunkjønn (ei)", "Hunkjønn på -ing (ei)", "Intetkjønn (eit)"],
  sp: [x => `Dette er ${["ein", "ei", "ei", "eit"][x.k]} ___.`, x => `Sjå på ${x.k === 3 ? "det" : "den"} ___!`, x => "Vi snakkar om fleire ___.", x => "Sjå på dei ___!"], spor: x => [1, 2, 3],
  regel: x => [`*${stor(x.ord)}* er hankjønn. Mønsteret er **-en, -ar, -ane**.`, `*${stor(x.ord)}* er hunkjønn. Mønsteret er **-a, -er, -ene**.`, `*${stor(x.ord)}* er hunkjønn på *-ing* (eller *-ning*). Da er mønsteret **-a, -ar, -ane**.`, `*${stor(x.ord)}* er intetkjønn. Mønsteret er **-et**, ingen endelse i ubestemt flertall, og **-a** i bestemt flertall.`][x.k],
  falsk: (x, i) => { const s = x.o.replace(/e$/, ""), t = x.o === "tre" ? "tre" : s, r = x.o === "rom" ? "romm" : t, au = /auge$/.test(x.o); return [null, [[t + "a"], [t + "en"], [t + "en"], au ? [t + "en", t + "er"] : [r + "a", r + "en"]][x.k], [[t + "er", t + "a"], [t + "ar", t + "a"], [t + "er", t + "a"], [r + "er", r + "ar"]][x.k], [[t + "ene", t + "a", t + "ar"], [t + "ane", t + "a"], [t + "ene", t + "er"], [r + "ene", r + "ane"]][x.k]][i].filter(y => !x.f[i].includes(y)).concat(i === 2 ? [x.f[3][0]] : i === 3 ? [x.f[2][0]] : au ? [t + "ene"] : [x.f[3][0]]); },
  hint: "Er det *ein, ei* eller *eit*? Tenk på et ord i samme klasse: *gut, jente, hus*.", sort: "Hvilket kjønn og mønster har ordet på nynorsk?", sorthint: "Se på *ein, ei* og *eit*, og på om ordet slutter på *-ing*."
};
const SUBREG = {
  m: ["Hankjønn: -ar, -ane", "Hankjønn får **-ar** og **-ane** i flertall: *gutar, gutane*.", "Er ordet *ein, ei* eller *eit*?"],
  f: ["Hunkjønn: -er, -ene", "Hunkjønn får **-er** og **-ene** i flertall: *jenter, jentene*.", "Er ordet *ein, ei* eller *eit*?"],
  i: ["Hunkjønn på -ing: -ar, -ane", "Hunkjønnsord på *-ing* får **-ar** og **-ane**: *teikningar, teikningane*.", "Ordet slutter på *-ing*. Hvilket mønster følger det?"],
  n: ["Intetkjønn: ingen endelse, -a", "Intetkjønn får ingen endelse i ubestemt flertall og **-a** i bestemt flertall: *fleire hus, alle husa*.", "Er ordet *ein, ei* eller *eit*?"]
};
const SUBS = sbank(`
Alle [bilane|bilene|bila] stod i kø.|m|bilene
Vi møtte tre [hundar|hunder|hund] på turen.|m|hunder
Kvar er alle [stolane|stolene|stola]?|m|stolene
Dei to [jentene|jentane|jenta] er tvillingar.|f|jentene
Butikken sel mange [klokker|klokkar|klokka].|f|klokker
Alle [husa|husene|husane] i gata er gamle.|n|husene
Det bur mange [dyr|dyrer|dyrar] i skogen.|n|dyr
# 2
[Skulane|Skolene|Skulene] er stengde i dag.|m|skolene
Alle [lærarane|lærerne|lærarene] var på møte.|m|lærerne
Dei fekk mange [gåver|gåvar|gaver].|f|gaver
Vi var der i to [veker|uker|vekar].|f|uker
[Teikningane|Teikningene|Tegningene] heng på veggen.|i|tegningene
Eg har fått fem [meldingar|meldinger|meldinga] frå deg.|i|meldinger
[Bileta|Biletene|Bildene] frå turen vart fine.|n|bildene
Alle [vindauga|vinduene|vindaugene] er opne.|n|vinduene
Eg plukka alle [epla|eplene|eplane] på treet.|n|eplene
# 3
[Forfattarane|Forfatterne|Forfattarene] las frå bøkene sine.|m|forfatterne
[Songane|Sangene|Songene] hennar er triste.|m|sangene
Slike [hendingar|hendelser|hendinger] gløymer vi ikkje.|i|hendelser
Vi hadde mange fine [opplevingar|opplevelser|opplevinger].|i|opplevelser
Han svarte på alle [spørsmåla|spørsmålene|spørsmålane].|n|spørsmålene
Det er for mange [problem|problemer|problemar] med appen.|n|problemer
Dei gamle [breva|brevene|brevane] låg i ei kiste.|n|brevene
Dei høgaste [fjella|fjellene|fjellane] ligg i Jotunheimen.|n|fjellene
[Kjenslene|Følelsene|Kjenslane] hans var sterke.|f|følelsene
Alle [avisene|avisane|avisa] skriv om saka kvar dag.|f|avisene`, SUBREG);
ferdighet({
  id: "s8-nynorsk-substantiv", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Substantiv på nynorsk", ikon: "-ane", om: "Gutane, jentene og husa.",
  forklar: () => [
    { t: "På nynorsk er **kjønnet** ekstra viktig, for det bestemmer endelsene i flertall. Derfor er det første spørsmålet alltid: *ein, ei* eller *eit*?", f: F.tabell([["ein gut", "ei jente", "eit hus"], ["gut{bla:en}", "jent{rod:a}", "hus{gronn:et}"], ["gut{bla:ar}", "jent{rod:er}", "hus"], ["gut{bla:ane}", "jent{rod:ene}", "hus{gronn:a}"]]) },
    { t: "**Hankjønn** får *a* i flertall: **-ar, -ane**. **Hunkjønn** får *e*: **-er, -ene**. Hør på forskjellen: *gutane* og *jentene*.", f: linjer([["alle gut", ["ane", "bla", "hankjønn"]], ["alle jent", ["ene", "rod", "hunkjønn"]]], { p: 1 }) },
    { t: "**Intetkjønn** er enkelt: ingenting i ubestemt flertall og **-a** i bestemt: *mange hus, alle husa*.", f: linjer([["mange", X("problemer", "problem")], ["alle", X("husene", "husa")]]) },
    { t: "**Unntaket:** Ord på **-ing** er hunkjønn, men får *a* i flertall, slik som hankjønn: *ei teikning, teikninga, teikningar, teikningane*.", f: tabF(SUBB, NSUB.find(x => x.o === "teikning")) },
    { t: "**Vanlig feil:** å bruke *-ene* på alt, slik man gjør på bokmål. Spør om kjønnet hver gang.", f: linjer([["Alle", X("bilene", "bilane"), "stod i kø."], ["Alle", X("bildene", "bileta"), "vart fine."]]) }
  ],
  oppgave: (n, r) => graderV([[tabmaskin(SUBB), tabmaskin(SUBB), a => smaskin(a, 1, SUBS, { nn: true, uten: ["par"] })], [tabmaskin(SUBB), tabmaskin(SUBB), a => smaskin(a, 2, SUBS, { nn: true })], [tabmaskin(SUBB), a => smaskin(a, 3, SUBS, { nn: true })], [tabmaskin(SUBB), a => smaskin(a, 4, SUBS, { nn: true })], [tabmaskin(SUBB), a => smaskin(a, 5, SUBS, { nn: true }), a => smaskin(a, 5, SUBS, { nn: true })]])(n, r),
  rask: r => { const x = r.av(NSUB), i = r.hel(1, 3); return { q: `${x.ord}: ${["", x.k === 3 ? "det …" : "den …", "fleire …", "dei …"][i]}`, svar: x.f[i][0], feil: gale(SUBB, x, i).slice(0, 3) }; }
});

/* ---------- Svake verb ----------  klasse | bokmål | infinitiv | presens | preteritum | perfektum */
const NSVAK = medGrad(`
0|å kaste|kaste
0|å snakke|snakke
0|å hoppe|hoppe
0|å danse|danse
0|å hente|hente
0|å vaske|vaske
1|å kjøpe|kjøpe|kjøper|kjøpte|kjøpt
1|å reise|reise|reiser|reiste|reist
1|å møte|møte|møter|møtte|møtt
1|å smile|smile|smiler|smilte|smilt
3|å bo|bu|bur|budde|budd/butt
3|å tro|tru|trur|trudde|trudd/trutt
3|å nå|nå|når|nådde|nådd/nått
# 2
0|å åpne|opne
0|å våkne|vakne
0|å huske|hugse
0|å tegne|teikne
0|å hviske|kviskre
1|å lære|lære|lærer|lærte|lært
1|å låne|låne|låner|lånte|lånt
1|å tenke|tenkje|tenkjer|tenkte|tenkt
1|å steke|steike|steiker|steikte|steikt
2|å kjøre|køyre|køyrer|køyrde|køyrt
2|å høre|høyre|høyrer|høyrde|høyrt
2|å leve|leve|lever|levde|levd/levt
2|å prøve|prøve|prøver|prøvde|prøvd/prøvt
3|å sy|sy|syr|sydde|sydd/sytt
# 3
2|å drømme|drøyme|drøymer|drøymde|drøymt
2|å glemme|gløyme|gløymer|gløymde|gløymt
2|å bygge|byggje|byggjer|bygde|bygd/bygt
2|å ringe|ringje|ringjer|ringde|ringt
4|å spørre|spørje|spør|spurde|spurt
4|å velge|velje|vel|valde|valt
4|å selge|selje|sel|selde|selt
4|å telle|telje|tel|talde|talt
4|å fortelle|fortelje|fortel|fortalde|fortalt`, ([k, bm, inf, pr, pt, pf]) => { const s = inf.replace(/e$/, ""); return { k: +k, bm, ord: "å " + inf, inf, f: +k === 0 ? [[s + "ar"], [s + "a"], [s + "a"]] : [pr, pt, pf].map(x => x.split("/")) }; });
const SVAKB = {
  bank: NSVAK, kol: ["presens", "preteritum", "presens perfektum"], N: ["-ar, -a (kasta)", "-er, -te (kjøpte)", "-er, -de (køyrde)", "Kortverb, -dde (budde)", "J-verb uten endelse i presens (spør)"],
  sp: [x => "No ___ eg.", x => "I går ___ eg.", x => "Eg har ___."], spor: x => [0, 1, 2],
  regel: x => [`*${stor(x.ord)}* er et **a-verb**: *-ar* i presens og *-a* i begge fortidsformene.`, `*${stor(x.ord)}* er et **e-verb**: *-er* i presens og *-te* i preteritum.`, `*${stor(x.ord)}* er et **e-verb** med *-de* i preteritum.`, `*${stor(x.ord)}* er et **kortverb**: *-r* i presens og *-dde* i preteritum.`, `*${stor(x.ord)}* er et **j-verb**. I presens er det ingen endelse, og j-en blir borte.`][x.k],
  falsk: (x, i) => { const s = x.inf.replace(/j?e$/, ""), b = x.f[1][0], kv = { "å spørje": "spurte", "å velje": "valgte", "å selje": "solgte", "å telje": "talte", "å fortelje": "fortalte" }[x.ord]; return [[[s + "er", s + "et"], [s + "ar", s + "a"], [s + "ar", s + "a"], [x.inf + "ar", x.inf + "dde"], [s + "er", s + "jer"]], [[s + "et", s + "ar", x.inf], [s + "a", s + "et", b.replace(/te$/, "de")], [s + "et", b.replace(/de$/, "te"), s + "a"], [x.inf + "a", x.inf + "et", x.inf + "r"], [kv, s + "a", s + "et"]], [[s + "et", s + "ar", x.inf], [s + "a", s + "et", b], [s + "et", b], [x.inf + "a", x.inf + "et", b], [b, s + "et", s + "a"]]][i][x.k]; },
  hint: "Hvilken klasse er verbet i: *kaste, kjøpe, køyre* eller *bu*?", sort: "Hvordan bøyes verbet på nynorsk?", sorthint: "Si verbet i fortid: *I går …*"
};
const SVAKREG = {
  a: ["A-verb: -ar, -a", "Verb som *kaste* får **-ar** i presens og **-a** i fortid. Endelsen *-et* finnes ikke i nynorske verb.", "Ville det hett *-et* på bokmål? Da er det nok et a-verb."],
  e: ["E-verb: -er, -te eller -de", "Verb som *kjøpe* og *køyre* får **-er** i presens og **-te** eller **-de** i preteritum.", "Får verbet *-te* eller *-de* i fortid?"],
  k: ["Kortverb: -r, -dde", "Kortverb som *bu* og *tru* får **-r** i presens og **-dde** i preteritum.", "Verbet har ingen *-e* i infinitiv."],
  j: ["J-verb: ingen endelse i presens", "Verb som *spørje, velje* og *selje* har ingen endelse i presens: *spør, vel, sel*. I preteritum får de **-de**.", "Verbet heter *-je* i infinitiv."]
};
const SVAKS = sbank(`
Ho [kasta|kastet|kaster] ballen langt i går.|a|å kaste, fortid
Dei [snakkar|snakker|snakket] i telefon no.|a|å snakke, nåtid
Vi [henta|hentet|henter] posten i går.|a|å hente, fortid
Eg [kjøpte|kjøpa|kjøpet] brød på butikken i går.|e|å kjøpe, fortid
Han [bur|bor|buer] i Volda.|k|å bo, nåtid
Eg [trur|tror|truer] på deg.|k|å tro, nåtid
Dei har [dansa|danset|dansar] heile kvelden.|a|å danse, har …
Vi [møtte|møta|møtet] dei på stasjonen i går.|e|å møte, fortid
# 2
Far [køyrde|kjørte|køyret] oss til skulen i går.|e|å kjøre, fortid
Eg [høyrde|hørte|høyra] ein lyd i natt.|e|å høre, fortid
Eg [hugsar|husker|hugset] ikkje namnet.|a|å huske, nåtid
Ho [vakna|våknet|vaknet] klokka seks i dag.|a|å våkne, fortid
Dei [budde|bodde|buet] i Noreg i ti år.|k|å bo, fortid
Butikken [opnar|åpner|opner] klokka ni.|a|å åpne, nåtid
Eg [tenkte|tenket|tenkja] på deg i går.|e|å tenke, fortid
Ho har [lånt|låna|lånet] boka mi.|e|å låne, har …
Han [kviskra|hvisket|kviskret] noko eg ikkje høyrde.|a|å hviske, fortid
# 3
Eg [gløymde|glemte|gløymte] nøkkelen heime i går.|e|å glemme, fortid
Dei [bygde|bygget|bygga] hytta sjølve.|e|å bygge, fortid
Ho [spurde|spurte|spørde] om vegen.|j|å spørre, fortid
Han [spør|spørjer|spørrer] alltid om det same.|j|å spørre, nåtid
Kven [vel|velger|veljer] du?|j|å velge, nåtid
Vi [valde|valgte|velgde] den raude.|j|å velge, fortid
Dei [selde|solgte|selgde] huset i fjor.|j|å selge, fortid
Ho [fortalde|fortalte|fortelde] ei lang historie i går.|j|å fortelle, fortid
Eg har [prøvd|prøva|prøvet] alt.|e|å prøve, har …
Vi [nådde|nåtte|nåa] toppen før klokka tolv.|k|å nå, fortid
Eg [drøymde|drømte|drøymte] om sommaren i natt.|e|å drømme, fortid
Bestefar har [fortalt|fortellet|fortalde] det mange gonger.|j|å fortelle, har …`, SVAKREG);
ferdighet({
  id: "s8-nynorsk-svake", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Svake verb på nynorsk", ikon: "-a", om: "Kasta, kjøpte, køyrde og budde.",
  forklar: () => [
    { t: "**Svake verb** får en endelse i fortid. På nynorsk er det to store grupper. **A-verb** har *a* hele veien: *kastar, kasta, har kasta*.", f: tabF(SVAKB, NSVAK[0]) },
    { t: "**E-verb** har *-er* i presens og *-te* i preteritum: *kjøper, kjøpte, har kjøpt*.", f: tabF(SVAKB, NSVAK[6]) },
    { t: "Noen e-verb får **-de**. Det gjelder ofte etter *v, g, m* og lange *øy*-ord: *levde, bygde, gløymde, køyrde*. I partisippet står det som regel *-t*: *har køyrt*. Noen har to former: *har bygd* eller *har bygt*.", f: tabF(SVAKB, NSVAK.find(x => x.inf === "køyre")) },
    { t: "**Kortverb** får *-dde*: *bu, bur, budde*. **J-verb** som *spørje* og *velje* mister endelsen i presens: *eg spør, eg vel*.", f: F.tabell([["infinitiv", "no", "i går"], ["bu", "bur", "budde"], ["spørje", "spør", "spurde"], ["velje", "vel", "valde"]]) },
    { t: "**Vanlig feil:** *-et* i fortid. *Kastet* og *hentet* er bokmål. På nynorsk er det alltid **-a**.", f: linjer([["Ho", X("kastet", "kasta"), "ballen."], ["Vi har", X("hentet", "henta"), "posten."]]) }
  ],
  oppgave: (n, r) => graderV([[tabmaskin(SVAKB), tabmaskin(SVAKB), a => smaskin(a, 1, SVAKS, { nn: true, uten: ["par"] })], [tabmaskin(SVAKB), a => smaskin(a, 2, SVAKS, { nn: true, uten: ["par"] })], [tabmaskin(SVAKB), a => smaskin(a, 3, SVAKS, { nn: true })], [tabmaskin(SVAKB), a => smaskin(a, 4, SVAKS, { nn: true })], [tabmaskin(SVAKB), a => smaskin(a, 5, SVAKS, { nn: true }), a => smaskin(a, 5, SVAKS, { nn: true })]])(n, r),
  rask: r => { const x = r.av(NSVAK), i = r.hel(0, 2); return { q: `${x.ord}: ${["no … eg", "i går … eg", "eg har …"][i]}`, svar: x.f[i][0], feil: gale(SVAKB, x, i).slice(0, 3) }; }
});

/* ---------- Hele setninger ---------- */
const SETN8 = setb(`
Jeg vet ikke hva hun heter.|[Eg|Jeg] [veit|vet] [ikkje|ikke] [kva|hva] [ho|hun] [heiter|heter].
Hun kommer ikke i dag.|[Ho|Hun] [kjem|kommer] [ikkje|ikke] i dag.
Hva gjør du?|[Kva|Hva] [gjer|gjør] du?
De bor i et stort hus.|[Dei|De] [bur|bor] i [eit|et] stort hus.
Vi snakker om været.|Vi [snakkar|snakker] om [vêret|været].|vêret=veret
Hvor kommer du fra?|[Kvar|Hvor] [kjem|kommer] du [frå|fra]?
Jeg har en bror og ei søster.|[Eg|Jeg] har [ein|en] bror og ei søster.
Hun liker ikke melk.|[Ho|Hun] likar [ikkje|ikke] [mjølk|melk].|likar=liker
Det er kaldt i dag, men hun fryser ikke.|Det er kaldt i dag, men [ho|hun] frys [ikkje|ikke].
Hva vil dere gjøre?|[Kva|Hva] vil [de|dere] [gjere|gjøre]?|de=dokker
# 2
Jeg skal hjem nå.|[Eg|Jeg] skal [heim|hjem] no.
Han sier at han ikke har tid.|Han [seier|sier] at han [ikkje|ikke] har tid.
De snakket om det i går.|[Dei|De] [snakka|snakket] om det i går.
Hvorfor kom du så sent?|[Kvifor|Hvorfor] kom du så [seint|sent]?
Hun spør om du kan hjelpe henne.|[Ho|Hun] [spør|spørrer] om du kan hjelpe henne.|hjelpe=hjelpa
Alle guttene var hjemme.|Alle [gutane|guttene] var [heime|hjemme].
Jeg vil gjerne ha noe å spise.|[Eg|Jeg] vil gjerne ha [noko|noe] å [ete|spise].|ete=eta
Er det noen som vet svaret?|Er det [nokon|noen] som [veit|vet] svaret?
Vi så noen ville dyr i skogen.|Vi [såg|så] [nokre|noen] ville dyr i skogen.|nokre=nokon
Hunden deres er hvit.|Hunden [deira|deres] er [kvit|hvit].|deira=dykkar/dokkar
Jeg har ikke gjort leksene.|[Eg|Jeg] har [ikkje|ikke] gjort [leksene|leksane].
De har vært her før.|[Dei|De] har [vore|vært] her før.
Hun ble glad for gaven.|[Ho|Hun] [vart|ble] glad for [gåva|gaven].|vart=blei
Hvorfor ringte du ikke?|[Kvifor|Hvorfor] [ringde|ringte] du [ikkje|ikke]?
# 3
Jeg husker ikke hva hun sa.|[Eg|Jeg] [hugsar|husker] [ikkje|ikke] [kva|hva] [ho|hun] sa.
Bildene fra turen er fine.|[Bileta|Bildene] [frå|fra] turen er fine.
Hver morgen spiser jeg et eple.|[Kvar|Hver] [morgon|morgen] [et|spiser] [eg|jeg] [eit|et] eple.
Vi må snakke sammen om fremtiden.|Vi må snakke [saman|sammen] om [framtida|fremtiden].|snakke=snakka
Hvis det regner, blir vi hjemme.|[Dersom|Hvis] det regnar, blir vi [heime|hjemme].|dersom=viss/om,regnar=regner
Jeg synes at filmen var spennende.|[Eg|Jeg] [synest|synes] at filmen var [spennande|spennende].|synest=tykkjer
Vi hadde bare en time igjen.|Vi hadde [berre|bare] [ein|en] time igjen.|igjen=att
Han leste avisa mens han ventet.|Han [las|leste] avisa medan han [venta|ventet].
Mange mennesker bor alene.|Mange [menneske|mennesker] [bur|bor] [åleine|alene].|åleine=aleine
Hun ble syk og måtte gå tidlig.|[Ho|Hun] [vart|ble] [sjuk|syk] og måtte gå [tidleg|tidlig].|vart=blei
Vi trenger ikke flere stoler.|Vi treng [ikkje|ikke] [fleire|flere] [stolar|stoler].
Læreren sa at vi ikke kunne gå ennå.|[Læraren|Læreren] sa at vi [ikkje|ikke] kunne gå enno.
Det var bare noen få mennesker der.|Det var [berre|bare] nokre få [menneske|mennesker] der.|nokre=nokon`);
ferdighet({
  id: "s8-nynorsk-setning", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Hele setninger på nynorsk", ikon: "bm→nn", om: "Fra bokmål til nynorsk, ord for ord.",
  forklar: () => [
    { t: "Når du skal skrive nynorsk, kan du begynne med **småordene**. De går igjen i nesten hver setning, og de er ulike på bokmål og nynorsk.", f: F.tabell([["Bokmål", "Nynorsk"], ["jeg, hun, de", "eg, ho, dei"], ["ikke, bare, også", "ikkje, berre, også"], ["en, ei, et", "ein, ei, eit"], ["fra, nå, hjem", "frå, no, heim"]]) },
    { t: "Ta setningen **ett ord om gangen**. Noen ord er like, andre må byttes.", f: linjer([[["Jeg", "graa"], ["vet", "graa"], ["ikke", "graa"], ["hva", "graa"], ["hun", "graa"], ["heter", "graa"]], [["Eg", "gronn"], ["veit", "gronn"], ["ikkje", "gronn"], ["kva", "gronn"], ["ho", "gronn"], ["heiter", "gronn"]]], { p: 1.4 }) },
    { t: "Se så på **verbene**. De vanligste må du kunne utenat.", f: F.tabell([["Bokmål", "Nynorsk"], ["kommer, gjør, sier", "kjem, gjer, seier"], ["vet, bor, heter", "veit, bur, heiter"], ["så, ble, leste", "såg, vart, las"], ["har vært", "har vore"]]) },
    { t: "Til slutt sjekker du **endelsene**: *-ar* og *-a* i verbene, og *-ane, -ene* eller *-a* i substantivene.", f: linjer([["Dei", X("snakket", "snakka"), "om det."], ["Alle", X("guttene", "gutane"), "var heime."]]) },
    { t: "**Vanlig feil:** å stoppe halvveis, så setningen blir en blanding. Les den høyt til slutt, og let etter ord som fortsatt er bokmål.", f: setn(["Eg", X("vet", "veit"), "ikkje", X("hva", "kva"), "ho heiter."]) }
  ],
  oppgave: (n, r) => setmaskin(SETN8)(r, n)
});

/* ---------- Skriv på nynorsk ---------- */
const NNSJ = ["Pronomena er nynorske: eg, ho, dei, dykk", "Verba har rett ending: kasta, kjem, veit", "Substantiva har rett ending: gutane, jentene, husa", "Småorda er nynorske: ikkje, noko, berre, frå", "Eg har slått opp orda eg var usikker på"];
const NNFRI8 = R(`
Skriv på **nynorsk** om **ein vanleg dag** i livet ditt.|Klokka sju ringjer alarmen. Eg slår han av og ligg litt til. Så høyrer eg at nokon tek dusjen før meg, slik det alltid er.\\n\\nTil frukost et eg to brødskiver medan eg les nyheiter på telefonen. Bussen går tjue over sju, og eg spring nesten alltid dei siste metrane.\\n\\nPå skulen har vi seks timar. Eg likar best naturfag, for der får vi gjere noko med hendene. Etter skulen trenar eg, eller så er eg saman med vener. Om kvelden gjer eg lekser og høyrer på musikk.
Skriv på **nynorsk** om **ein stad du likar godt**.|Nede ved elva ligg det ein stor, flat stein. Der sit eg ofte når eg vil vere for meg sjølv.\\n\\nOm våren er vatnet brunt og stritt, men i august er det så klart at eg ser fisken. Då legg eg meg på magen og ser ned i djupet. Det luktar gras og varm stein.\\n\\nEg har aldri vist staden til nokon andre enn syster mi. Ho seier at det berre er ein stein. For meg er det den beste staden i heile bygda, og eg kjem til å sakne han når vi flyttar.
Skriv på **nynorsk** om **ein person du set pris på**, utan å bruke etternamn.|Bestemor er ikkje som andre bestemødrer. Ho bakar sjeldan, og ho har aldri strikka ein genser. Men ho kan reparere ein motor.\\n\\nNår eg er hos ho, får eg vere med i garasjen. Ho forklarer kva delane heiter, og så prøver eg sjølv. Gjer eg feil, ler ho litt og seier: «No veit du korleis det ikkje skal vere.»\\n\\nDet er difor eg liker å vere der. Ho lèt meg prøve, og ho blir aldri sint. Eg håpar eg blir slik når eg blir gammal.
Skriv ein **e-post** på **nynorsk** til ein lærar. Forklar kvifor du treng meir tid til ei oppgåve.|Hei!\\n\\nEg skriv fordi eg ikkje blir ferdig med naturfagsoppgåva til fredag. Eg har vore sjuk i tre dagar, og eg har framleis hovudverk når eg ser lenge på skjermen.\\n\\nEg har skrive innleiinga og den første delen om isbrear. Det som manglar, er delen om følgjene for dyra og ei kjeldeliste.\\n\\nKan eg få levere måndag i staden? Då har eg helga til å gjere resten skikkeleg. Eg kan gjerne vise deg det eg har skrive så langt.\\n\\nHelsing Amina i 8B
Skriv ei **forteljing** på **nynorsk** som byrjar slik: *Døra stod open.*|Døra stod open. Det gjorde ho aldri.\\n\\nJonas sette frå seg sekken og lytta. Ingen lyd. Berre klokka på kjøkenet og vinden som drog i gardina.\\n\\n– Hallo? sa han.\\n\\nPå golvet i gangen låg det spor av våte føter. Dei gjekk inn, men ikkje ut igjen. Han følgde dei med auga, forbi stova og bort til trappa.\\n\\nDå høyrde han det. Ein liten, tynn lyd ovanfrå, nesten som eit barn som gret. Han tok tak i rekkverket og gjekk opp, eitt trinn om gongen.
Skriv på **nynorsk** kva du **meiner om lekser**. Grunngi meininga di.|Eg meiner at vi bør ha lekser, men mindre enn i dag. Når eg øver litt kvar dag, hugsar eg meir. Det gjeld særleg i språk og matematikk.\\n\\nProblemet er at alle lærarane gir lekser på same tid. Nokre veker har vi tre prøver og ei innlevering. Då blir det for mykje, og mange gjer berre det mest nødvendige.\\n\\nNokon seier at ein lærer nok på skulen. Det kan vere rett for dei som skjønar alt med ein gong, men dei fleste av oss treng å øve. Derfor bør lærarane snakke saman og fordele leksene betre.
Skriv på **nynorsk** om **ei oppleving frå ein ferie eller ein helgetur**.|I fjor sommar gjekk vi frå hytte til hytte i fjellet. Den tredje dagen kom skodda.\\n\\nVi såg ikkje meir enn ti meter framfor oss. Mor hadde kart og kompass, og far gjekk fremst og leita etter dei raude T-ane. Ingen sa så mykje. Eg høyrde berre støvlane våre mot steinane.\\n\\nEtter to timar ropte far. Han hadde funne hytta! Vi hadde gått nesten rett inn i veggen. Den kvelden smakte pannekakene betre enn nokon gong, og vi lo av at vi hadde vore redde.
Skriv på **nynorsk** om **noko du har laga, bygd eller reparert**. Forklar korleis du gjorde det.|I helga lappa eg ein sykkelslange for første gong.\\n\\nFørst tok eg av hjulet og drog ut slangen. Så pumpa eg han opp litt og heldt han under vatn. Der det kom bobler, var holet. Eg sette eit merke med penn.\\n\\nEtterpå tørka eg slangen godt og pussa staden lett med sandpapir. Eg smurde på eit tynt lag med lim og venta i fem minutt. Det er det viktigaste steget, og mange gløymer det.\\n\\nTil slutt pressa eg lappen hardt mot limet. Eg pumpa opp litt luft, og det var tett! Då la eg slangen tilbake i dekket og sette på hjulet.
Skriv på **nynorsk** om **ein ting du ikkje vil miste**.|På skrivebordet mitt ligg ei gammal klokke. Ho går ikkje lenger, og glaset har ein sprekk. Likevel er ho det finaste eg eig.\\n\\nKlokka var oldefar si. Han hadde ho på seg då han kom til Noreg med båt, berre atten år gammal. Bestefar fekk ho etter han, og no er ho mi.\\n\\nEg har tenkt på å reparere ho. Men så ser eg på visarane, som har stoppa på ti over fire, og lurer på kva som hende akkurat då. Eg trur eg let ho vere som ho er.`).map(x => ({ sp: x[0], eks: x[1].replace(/\\n/g, "\n") }));
const NNKRAV8 = [,
  [["Bruk orda **eg, ikkje** og **veit**.", "Eg har brukt eg, ikkje og veit"], ["Bruk orda **ho, dei** og **noko**.", "Eg har brukt ho, dei og noko"], ["Bruk minst tre verb på **-ar**, til dømes *snakkar*.", "Eg har minst tre verb på -ar"]],
  [["Bruk minst to verb med **-a** i fortid, til dømes *kasta*.", "Eg har minst to verb med -a i fortid"], ["Bruk minst tre substantiv i fleirtal, til dømes *gutar* eller *jenter*.", "Eg har minst tre substantiv i fleirtal"], ["Bruk orda **frå, no** og **berre**.", "Eg har brukt frå, no og berre"]],
  [["Bruk minst to **sterke verb** i fortid, til dømes *skreiv, fann, kom*.", "Eg har minst to sterke verb i fortid"], ["Bruk minst eitt **spørjeord** med *k*, til dømes *kvifor*.", "Eg har brukt eit spørjeord med k"], ["Bruk minst to substantiv i **bestemt fleirtal**, til dømes *gutane* eller *husa*.", "Eg har minst to substantiv i bestemt fleirtal"]],
  [["Bruk minst to **leddsetningar** med *fordi, dersom, medan* eller *sjølv om*.", "Eg har minst to leddsetningar"], ["Bruk minst to adjektiv på **-leg** eller **-ande**.", "Eg har to adjektiv på -leg eller -ande"], ["Bruk minst éin replikk eller eitt sitat.", "Eg har med ein replikk eller eit sitat"]],
  [["Bruk eit **teikn** som semikolon, kolon eller tankestrek minst éin gong.", "Eg har brukt semikolon, kolon eller tankestrek"], ["Bruk **dei** og **dykk** (eller **de**) rett minst éin gong kvar.", "Eg har brukt dei og dykk eller de rett"], ["Skriv minst éi lang og éi svært kort setning etter kvarandre.", "Eg har variert mellom lange og korte setningar"]]];
ferdighet({
  id: "s8-nynorsk-skriv", fag: "skriving", trinn: 8, kap: "Nynorsk", navn: "Skriv på nynorsk", ikon: "nn", om: "Egne tekster på sidemålet.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Den beste måten å lære nynorsk på er å **skrive** det. Teksten trenger ikke å være lang. Skriv rett på nynorsk, ikke på bokmål først.", f: linjer([[["Eg", "gronn"], "liker å skrive om", ["noko", "gronn"], "eg", ["veit", "gronn"], "mykje om."]]) },
    { t: "Gå gjennom teksten **tre ganger** etterpå. Se etter én ting hver gang.", f: bokser([["1. Småord", "eg, ikkje, noko, dei, frå, berre", "bla"], ["2. Verb", "-ar, -a, kjem, veit, vore", "gronn"], ["3. Substantiv", "gutane, jentene, husa", "oransje"]]) },
    { t: "Er du usikker, så slå opp i **Nynorskordboka** på nett. Der ser du kjønnet og alle formene.", f: bokser([["stad (hankjønn)", "ein stad – staden – stader – stadene", "graa"]]) },
    { t: "**Vanlig feil:** å gjøre alt om til *-a* og *-ei-* bare for å være på den sikre siden. Mange ord er helt like på bokmål og nynorsk: *hus, sol, lese, vakker, stor*.", f: linjer([[["bok", "gronn"], ["sol", "gronn"], ["skrive", "gronn"], ["fin", "gronn"], "er like i begge målformene."]]) }
  ],
  oppgave: (n, r) => frig(r, n, NNFRI8, NNKRAV8, NNSJ)
});

const KRAV8 = [,
  [["Bruk minst én **replikk**.", "Jeg har minst én replikk"], ["Skriv minst to ting hovedpersonen **ser eller hører**.", "Jeg har skrevet hva personen ser eller hører"], ["Bruk minst tre **avsnitt**.", "Teksten har minst tre avsnitt"]],
  [["La de første setningene gå **rett inn i handlingen**.", "Teksten begynner midt i handlingen"], ["Bruk minst tre **presise verb** i stedet for *gikk* og *sa*.", "Jeg har minst tre presise verb"], ["La en **lukt eller en lyd** være viktig.", "Jeg har brukt en lukt eller en lyd"]],
  [["Vis en **følelse** uten å si hvilken det er.", "Jeg viser en følelse uten å nevne den"], ["Bruk både en **scene** og et kort **referat**.", "Jeg har både scene og referat"], ["Skriv minst fire **replikker** med riktig linjeskift.", "Jeg har minst fire replikker med ny linje for hver"]],
  [["Gi en liten **ting** en viktig rolle.", "En ting har en viktig rolle"], ["Bruk et kort **tilbakeblikk** på to eller tre setninger.", "Jeg har et kort tilbakeblikk"], ["Bruk **setningslengden** til å skape spenning: korte setninger når det haster.", "Jeg har brukt korte setninger der det haster"]],
  [["La leseren forstå noe som **hovedpersonen ikke skjønner** selv.", "Leseren forstår mer enn hovedpersonen"], ["La **slutten** vise tilbake til noe fra den første setningen.", "Slutten viser tilbake til starten"], ["Bruk minst ett **semikolon eller én tankestrek** på riktig måte.", "Jeg har brukt semikolon eller tankestrek riktig"]]];
/* ---------- Tegnsetting ---------- */
const TAV8 = avb(`
Turen|Pakk dette[:|;|k] ullsokker, regnjakke og matpakke. / Turen varer [3.–5. mai|3.-5. mai|f]. / Dere får en [e-post|e–post|b] med alt som er viktig. / Bussen har få plasser[;|,|s] noen må sitte på med foreldre. / Vi reiser uansett vær [– også|–også|i] hvis det snør. / Læreren sa det slik: [«Dårlig vær finnes ikke.»|»Dårlig vær finnes ikke.«|h]
Kampen|Kampen [Norge–Finland|Norge - Finland|f] ble spennende. / Treneren hadde bare én beskjed[:|;|k] Hold på ballen! / Keeperen var skadd[;|,|s] reserven var bare seksten. / Den [17-årige|17–årige|b] spissen scoret [– helt|–helt|i] alene. / [«Vi ga alt», sa|«Vi ga alt,» sa|h] kapteinen.
Bokanmeldelsen|Novella heter [«Stille vann»|»Stille vann«|h]. / Den handler om tre ting[:|;|k] vennskap, svik og tilgivelse. / Moren lyver[;|,|s] datteren vet det. / Les særlig sidene [12–18|12 - 18|f]. / Slutten [– som jeg ikke skal røpe –|-som jeg ikke skal røpe-|i] er overraskende. / Forfatteren har også skrevet [tv-serier|tv–serier|b].
Butikken|Butikken er åpen [9–17|9-17|f]. / På døra henger en lapp[:|;|k] «Straks tilbake.» / Eieren er borte[;|,|s] køen vokser. / [«Når åpner dere?» spurte|«Når åpner dere»? spurte|h] en kunde. / Til slutt [– etter en halvtime –|–etter en halvtime–|i] kom eieren løpende. / Et [A4-ark|A4–ark|b] med nye tider ble hengt på døra.
Museet|Utstillingen dekker årene [1850–1900|1850 - 1900|f]. / Her finner du alt[:|;|k] klær, leker og verktøy. / Noen rom er mørke[;|,|s] der henger de gamle tegningene. / Guiden kalte en rusten spiker et [«kunstverk»|»kunstverk«|h] og blunket. / På en [tv-skjerm|tv - skjerm|b] gikk gamle filmer. / Etterpå kjøpte vi is [– selv|-selv|i] om det regnet.
Intervjuet|Hun har to yrker[:|;|k] snekker og sanger. / Om dagen bygger hun hus[;|,|s] om kvelden står hun på scenen. / [«Jeg trenger begge deler», sier|«Jeg trenger begge deler,» sier|h] hun. / Turneen [Bergen–Bodø|Bergen - Bodø|f] starter i juni. / Publikum er alt fra [7-åringer|7–åringer|b] til besteforeldre. / Og gitaren [– den|–den|i] har hun bygd selv.`);
const TAVK = { ...TREGEL, s: "To helsetninger uten *og* eller *men* mellom seg kan ikke bare ha komma. Bruk **semikolon** eller punktum." };
const tavo = { hva: "tegnsetting", hint: "Se på strekene, hermetegnene og tegnet foran oppramsinger.", tegn: [":", ";", ",", "–", "-", "«", "»"] };
const tegn8 = [avm(TAV8, TAVK, tavo, "setning", "rett", "regel"), avm(TAV8, TAVK, tavo, "setning", "tell", "rett", "regel")];

/* ---------- Sterke og svake verb ---------- */
const SAV8 = avb(`
Strømbruddet|Vinden var sterk, og plutselig [smalt|smelte|a] døra igjen. Alt ble mørkt, men stearinlyset på bordet [brant|brente|a] ennå. Far hadde [funnet|finnet|p] en lykt, og mor [hengte|hang|o] den i taket. Så [satt|sittet|s] vi der og [drakk|drikket|s] kakao til strømmen [kom|kommet|s] tilbake.
Sykkeltyven|Noen hadde [stjålet|stjelt|p] sykkelen min. Jeg [sprang|springte|s] rundt kvartalet og [fant|finnet|s] den bak kiosken. Låsen var [brutt|brytet|p], og jakka mi [hang|hengte|a] fortsatt på styret. En dame [hjalp|hjelpte|s] meg hjem. Hun hadde [sett|så|p] alt fra vinduet.
Leirskolen|Den første kvelden [sang|syngte|s] vi rundt bålet. Ida [brente|brant|o] pølsene sine, og jeg [bet|bitte|s] meg i tunga. Vi hadde [gått|gådd|p] hele dagen, så ingen [lå|ligget|s] våkne lenge. Midt på natta [slengte|slang|o] noen en sko ut av teltet. Ingen har [fått|fikk|p] vite hvem det var.
På museet|Før [skar|skjærte|s] folk mønster i treet med kniv. En slik kiste [sto|ståtte|s] i hallen. På veggen [hang|hengte|a] et teppe som hadde [tatt|tok|p] to år å lage. Huset rundt [brant|brente|a] ned i 1904, men noen hadde [båret|bært|p] teppet ut først.
Brannøvelsen|Da alarmen [gikk|gådde|s], [slapp|slippet|s] alle det de hadde i hendene. Læreren [grep|gripte|s] lista, og vi [løp|løpte|s] ut. Han som [sov|sovde|s] i biblioteket, hadde ikke [hørt|hørte|p] noe. Til slutt [hengte|hang|o] rektor opp en lapp: Alle var ute på to minutter.
Fisketuren|Bestemor [satt|sittet|s] bakerst i båten og [lo|ledde|s]. Hun hadde [skrevet|skrivd|p] ned alle værtegnene i en bok. Da fisken [bet|bitte|s] på, [skrek|skrikte|s] måkene over oss. Etterpå [hengte|hang|o] vi klærne til tørk, og ovnen [brant|brente|a] hele natta.`);
const SAVK = { s: "Et **sterkt** verb har ingen endelse i preteritum: *drikke – drakk*, *springe – sprang*.", p: "Etter *har, hadde* og *var* står verbet i **perfektum partisipp**: *har drukket, hadde hørt*.", a: "Det skjer **av seg selv**. Da brukes den sterke formen: *hang, brant, smalt*.", o: "**Noen gjør det med noe.** Da brukes den svake formen: *hengte, brente, slengte*." };
const savo = { hva: "verbformer", hint: "Finn verbene først. Skjer det av seg selv, eller gjør noen noe med noe?" };
const sterk8 = [avm(SAV8, SAVK, savo, "merk", "fyll", "rett"), avm(SAV8, SAVK, savo, "merk", "tell", "rett", "regel")];

/* ---------- Ligge og legge, sitte og sette, har og partisipp ---------- */
const PAV8 = avb(`
Nøklene|Nøklene [lå|la|l] ikke der jeg [la|lå|l] dem i går. Veska hadde [stått|sto|p] på stolen hele natta. Til slutt fant jeg dem. De hadde [ligget|lagt|l] under avisa hele tida. Nå skal jeg [legge|ligge|l] dem i en skål ved døra, og så skal jeg [sette|sitte|t] skåla på hylla.
Kinokvelden|Vi [satte|satt|t] oss på første rad. Foran oss [satt|satte|t] ingen. Jeg hadde [sett|så|p] filmen før, men Omar hadde ikke [lest|leste|p] boka. Da lyset kom på, hadde noen [lagt|ligget|l] igjen et skjerf på setet. Det må ha [ligget|lagt|l] der siden forrige film.
Hytta|Da vi kom fram, [lå|la|l] snøen helt opp til vinduene. Vi kunne ha [gitt|ga|p] opp, men vi [satte|satt|t] i gang. Etter to timer [satt|satte|t] vi inne med kakao. Den [brukne|brukket|b] skia [ligger|legger|l] der ennå.
Korøvelsen|Koret har [øvd|øvde|p] i tre uker. I går [satt|satte|t] alle i salen klokka fem. Dirigenten [la|lå|l] notene på stativet og [satte|satt|t] på mikrofonen. Hun hadde [skrevet|skrev|p] inn pausene med rødt. Så ba hun alle [sitte|sette|t] helt stille.
Katten|Katten har [ligget|lagt|l] på trappa siden i morges. Det [forsvunne|forsvunnet|b] halsbåndet [lå|la|l] i en busk. Noen må ha [funnet|fant|p] det og [lagt|ligget|l] det der. Nå har katten [satt|sittet|t] klørne i sofaen igjen. Vi skulle ha [kjøpt|kjøpte|p] en klorestolpe.
Eksperimentet|Elevene [satte|satt|t] glasset i vinduskarmen og [la|lå|l] et lokk over. Der har det [stått|sto|p] i en uke. Dråpene har [lagt|ligget|l] seg under lokket. Det [frosne|frosset|b] glasset i kjøleskapet ble helt annerledes. Nå kan de [sette|sitte|t] strek under svaret: Vannet har ikke [forsvunnet|forsvant|p].`);
const PAVK = { l: "*ligge – lå – har ligget*: Noe **er** et sted.\n*legge – la – har lagt*: Noen **plasserer** noe.", t: "*sitte – satt – har sittet*: Noen **er** et sted.\n*sette – satte – har satt*: Noen **plasserer** noe.", p: "Etter *har, hadde* og *ha* står verbet i **perfektum partisipp**, ikke i preteritum.", b: "Partisippet står foran et substantiv i **bestemt form**. Da får det *-e*: *den brukne skia*." };
const pavo = { hva: "verbformer", hint: "Spør: Er noe et sted, eller plasserer noen noe? Se også etter *har, hadde* og *ha*." };
const part8 = [avm(PAV8, PAVK, pavo, "merk", "fyll", "rett"), avm(PAV8, PAVK, pavo, "merk", "tell", "rett", "regel")];

/* ---------- Samsvarsbøyning ---------- */
const MAV8 = avb(`
Den nye skolen|Det [nye|nytt|b] bygget er [stort|store|t] og [lyst|lys|t]. Fargen på veggene er [mild|milde|k]. Det er et [norsk|norskt|u] firma som har tegnet det. Elevene er [stolte|stolt|f] av skolen, men det er ikke [noen|noe|n] sykkelstativer ennå.
Loppemarkedet|Prisen på skoene var [lav|lave|k]. Jeg fant et [gammelt|gammel|t] kamera og to [små|liten|f] bøker. Selgeren hadde et [vennlig|vennligt|u] smil. Den [lille|liten|b] lampa var visst solgt. Det var ikke [noe|noen|n] syltetøy igjen, men bollene var [ferske|fersk|f].
Stranda|Vannet var [kaldt|kald|t], men steinene ved vannet var [varme|varmt|f]. Vi så et [sjeldent|sjelden|t] dyr i det [høye|høyt|b] gresset. En av båtene var [rød|røde|k]. Det var et [deilig|deiligt|u] bad, og ingen av oss hadde [noe|noen|n] hastverk med å gå hjem.
Laget|Laget vårt er [ungt|ung|t], men spillerne er [sterke|sterk|f]. En av dem er [finsk|finske|k]. Treneren har et [tydelig|tydeligt|u] mål: Det [lille|lite|b] laget skal slå de [store|stor|b] klubbene. Vi har ikke [noen|noe|n] reserver, så alle må være [friske|frisk|f].
Middagen|Lukta av løkene var [skarp|skarpe|k]. Brødet var [ferskt|fersk|t], og det [grønne|grønt|b] eplet var [surt|sur|t]. Vi hadde ikke [noe|noen|n] smør, og tallerkenene var [skitne|skitten|f]. Det ble et [hyggelig|hyggeligt|u] måltid likevel.
Skipsmuseet|Taket over skipene er [høyt|høye|k]. Ett av skipene er [svart|svarte|k]. Det [gamle|gammelt|b] seilet er hengt opp på veggen. Det er et [historisk|historiskt|u] rom, men skiltene er [nye|nytt|f]. Den [lange|lang|b] køen forsvant til slutt, og da var det ikke [noen|noe|n] billetter igjen.`);
const MAVK = { t: "Substantivet er **intetkjønn** (*et*). Da får adjektivet *-t*.", u: "Adjektiv på *-ig* og mange på *-sk* får **ikke** *-t* i intetkjønn: *et vennlig smil, et norsk firma*.", f: "Substantivet er **flertall**. Da får adjektivet *-e* (*liten* blir *små*).", b: "Etter *den, det* og *de* står adjektivet i **bestemt form** med *-e* (*liten* blir *lille*).", k: "Adjektivet retter seg etter **hovedordet**, ikke etter ordet som står nærmest.", n: "*Noe* brukes om det du **ikke kan telle**, *noen* om det du kan telle." };
const mavo = { hva: "bøyning", hint: "Finn substantivet som ordet hører til. Er det *en*, *et* eller flertall?" };
const sams8 = [avm(MAV8, MAVK, mavo, "merk", "fyll", "rett"), avm(MAV8, MAVK, mavo, "merk", "tell", "rett", "regel")];

/* ---------- Fagartikkelen: korte artikler med spørsmål ---------- */
const FAGP = pasb(`
== Når havet puster
Hvorfor forsvinner stranda to ganger i døgnet? Denne artikkelen forklarer hvordan månen flytter havet.

**Månen trekker**
Månen trekker på jorda, og mest på den siden som er nærmest. Der buler havet litt ut, og det samme skjer på motsatt side av jorda. Når jorda snur seg, kommer nye kyster inn i en bul, og vannet stiger. Det er ganske sykt når man tenker på det.

**Ulikt fra sted til sted**
Lengst nord i landet kan forskjellen på flo og fjære være rundt tre meter. På Sørlandet er den ofte bare noen titalls centimeter.
? Hva er **problemstillingen** i artikkelen?|Hvordan får månen havet til å stige og synke?|Hvorfor er vannet så mye varmere på Sørlandet?|Hvordan oppstår stormer på havet?|Problemstillingen står i innledningen. Resten av artikkelen svarer på den.
? Hvilken setning er **ikke saklig nok** for en fagartikkel?|Det er ganske sykt når man tenker på det.|Månen trekker på jorda.|På Sørlandet er den ofte bare noen titalls centimeter.|Setningen er muntlig og sier hva skribenten synes.
? Hvilken **mellomtittel** kunne erstattet «Ulikt fra sted til sted»?|Store forskjeller langs kysten|Månen er ulik fra sted til sted|Derfor er havet salt|Mellomtittelen skal si hva avsnittet handler om: forskjellene mellom nord og sør.
? Hvilken **avslutning** passer best?|Månen bestemmer altså rytmen, mens kysten avgjør hvor mye vi merker til den.|Også sola trekker på havet, og når den og månen drar samme vei, blir floa ekstra høy.|Alle bør ta en tur på stranda i ferien.|Avslutningen samler hovedpoengene og kommer ikke med noe helt nytt.
? Hva mangler artikkelen for å bli mer **til å stole på**?|En henvisning til hvor tallene er hentet fra|En personlig fortelling om en dag på stranda|Flere utropstegn og sterke ord|En fagartikkel viser hvor opplysningene kommer fra.
== Seks prikker
I 1829 ga en ung mann ut en bok om et nytt skriftsystem. Louis Braille var blind, og han ville at blinde skulle kunne lese like fritt som seende.

**Et helt alfabet i en rute**
Hvert tegn i punktskrift har plass til seks prikker. Prikkene er opphøyde, så leseren kjenner dem med fingertuppene. Seks prikker kan settes sammen på 63 måter, og det er nok til både bokstaver, tall og tegn.

**Fortsatt i bruk**
I dag finnes det leselister som gjør teksten på en skjerm om til punktskrift. Derfor er systemet ikke blitt borte, selv om mange også bruker lydbøker.
? Hvilken **målgruppe** er teksten skrevet for?|Lesere som ikke kan noe om punktskrift fra før|Blinde lesere som bruker punktskrift hver dag|Små barn som skal lære bokstavene|Teksten forklarer alt fra grunnen av, men med et voksent språk.
? Hva gjør skribenten i **innledningen**?|Begynner med en hendelse og presenterer emnet|Lister opp alle kildene|Argumenterer for at alle bør lære punktskrift|En konkret hendelse vekker interesse før forklaringen kommer.
? Hvilket ord bør en god fagartikkel **forklare**, fordi mange ikke kjenner det?|leselister|bokstaver|fingertuppene|En fagartikkel forklarer fagord. *Leselist* er et apparat som viser teksten som punktskrift.
? Hvor passer denne setningen?\\n*Til sammenligning har det norske alfabetet 29 bokstaver.*|Rett etter setningen om 63 måter|Helt først i innledningen|Helt til slutt, etter setningen om lydbøker|Setningen viser hvorfor 63 er nok, så den må stå ved siden av det tallet.
? Hva gjør ordet *Derfor* i siste avsnitt?|Det viser at det ene er en følge av det andre|Det viser at det ene skjedde lenge før det andre|Det viser en motsetning|Fordi skjermer kan gi punktskrift, er systemet fortsatt i bruk. *Derfor* binder årsak og følge.
== Boblene i brødet
Et brød kan bli dobbelt så stort på en time. Hva er det som skjer i deigen?

**Små organismer på jobb**
Gjær er levende sopp. Når den får vann, varme og mel, bryter den ned sukkerstoffer og slipper ut gassen karbondioksid. Gassen blir fanget i den seige deigen, og deigen hever seg.

**Varmen bestemmer farten**
Gjær liker best temperaturer rundt 30 grader. I kjøleskapet går hevingen sakte. I stekeovnen dør gjæren, men da har boblene alt gjort jobben sin.
? Hva handler det første avsnittet etter innledningen om?|Hvordan gjær lager gass|Hvilken temperatur gjær liker|Hvordan du steker brød|Mellomtittelen *Små organismer på jobb* peker mot gjæren.
? Hvilken setning er en **forklaring av et fagord**?|Gjær er levende sopp.|Et brød kan bli dobbelt så stort på en time.|I kjøleskapet går hevingen sakte.|Setningen sier hva gjær **er**. Slik definerer vi et fagord.
? Skribenten vil føye til: *Min mor baker verdens beste brød.* Hva er best?|Å la den være ute, for den er personlig og kan ikke sjekkes|Å sette den i innledningen, for da blir teksten morsommere å lese|Å bruke den som avslutning, for den er positiv|En fagartikkel skal kunne sjekkes. Familien din er ikke en kilde til hvordan gjær virker.
? Hvilken **avslutning** svarer på problemstillingen?|Det er altså gass fra levende gjær som får deigen til å vokse.|Nå er det bare å sette i gang og bake!|Brød har vært mat for mennesker i tusenvis av år, og det finnes mange sorter.|Problemstillingen spør hva som skjer i deigen. Avslutningen må svare på akkurat det.
? Hvordan henger de to avsnittene sammen?|Det første forklarer hva som skjer, det andre hva som styrer farten|Det første stiller et spørsmål, det andre gir hele svaret|De sier det samme med ulike ord|Rekkefølgen er logisk: først prosessen, så det som påvirker den.
== Lyden som kommer tilbake
Rop «hallo» mot en fjellvegg, og fjellet svarer. Hvorfor gjør ikke stueveggen det samme?

**Lyd bruker tid**
Lyd går omtrent 340 meter i sekundet gjennom lufta. Treffer den noe hardt, blir den kastet tilbake. Er veggen langt unna, rekker du å høre ditt eget rop først, og så ekkoet.

**Små rom svarer for fort**
I en stue kommer lyden tilbake etter et par hundredeler av et sekund. Øret klarer ikke å skille de to lydene. Sofaer og gardiner demper dessuten lyden.
? Hvilket spørsmål skal artikkelen **svare på**?|Hvorfor hører vi ekko i fjellet, men ikke i stua?|Hvordan bygger man et stille hus?|Hvor høyt kan et menneske rope?|Spørsmålet står i innledningen: *Hvorfor gjør ikke stueveggen det samme?*
? Hva slags **tekstbinding** er *dessuten* i siste setning?|Det legger til noe mer av samme slag|Det viser en motsetning til setningen foran|Det viser når noe skjer|*Dessuten* betyr *i tillegg*. Møblene er enda en grunn til at vi ikke hører ekko.
? Hvilken opplysning burde hatt en **kilde**?|At lyden går omtrent 340 meter i sekundet|At det kan stå sofaer og gardiner i en stue|At man kan rope «hallo»|Tall som leseren ikke kan vite fra før, bør ha en kilde.
? Hvilken setning ville **brutt med tonen**?|Fjell er forresten mye kulere enn stuer.|En tom gymsal kan derfor gi ekko.|Myke flater kaster mindre lyd tilbake enn harde.|Setningen er muntlig og sier hva skribenten liker.
? Hvilken **figur** ville hjulpet leseren mest?|En tegning av lyden som går til veggen og tilbake|Et bilde av en pen sofa|En liste over norske fjell|En figur skal vise det som er vanskelig å se for seg.
== Isen som flytter fjell
En isbre ser ut til å ligge helt stille. Likevel har isbreer formet mye av det norske landskapet. Hvordan er det mulig?

**Snø blir til is**
Når det faller mer snø om vinteren enn det smelter om sommeren, hoper snøen seg opp. Tyngden presser den sammen til is. Når isen er tykk nok, begynner den å gli sakte nedover.

**Som sandpapir**
Isen drar med seg stein og grus. Steinene skraper mot fjellet under og graver ut daler. Mange norske fjorder er slike daler som havet har fylt.
? Hvilket **virkemiddel** er mellomtittelen «Som sandpapir»?|En sammenligning|En overdrivelse|Et sitat|*Som* viser at to ting blir sammenlignet: breen og sandpapiret.
? I hvilken **rekkefølge** forklarer teksten?|Først hvordan isen blir til, så hva den gjør|Først fjordene, så snøen|Først årsaken til at breer smelter, så følgene|Teksten følger prosessen fra snø til fjord.
? Hvilken setning bør stå **først i siste avsnitt** hvis du vil gjøre overgangen tydeligere?|Når isen først er i bevegelse, former den landskapet.|Det finnes også isbreer i andre land.|Snø er frosset vann.|Setningen peker tilbake til at isen glir, og fram til det den gjør.
? Hvilken påstand kan teksten **ikke** gi deg svar på?|Hvor mange isbreer det er i Norge|Hvorfor isen begynner å gli|Hvordan en fjord kan bli til|Antallet er ikke nevnt. Da må du finne en annen kilde.
? Hvilken **avslutning** passer best?|Isen beveger seg altså sakte, men med steinene som verktøy har den gravd ut hele daler.|Derfor er det farlig å gå på isbreer uten fører.|Isbreer er noe av det vakreste vi har.|Avslutningen samler svaret på spørsmålet i innledningen.`);
const fag8 = [[pasm(FAGP, "Gå tilbake til teksten, og se på avsnittet det gjelder.")], [pasm(FAGP, "Gå tilbake til teksten, og se på avsnittet det gjelder.")]];

/* ---------- Novella: korte utdrag med spørsmål ---------- */
const NOVP = pasb(`
== Kaffekoppen
Mor hadde satt fram to kopper. Hun gjorde det hver morgen nå, og hver morgen satte hun den ene inn igjen uten å si noe.

– Skal du ha mer brød? spurte hun.

Jeg ristet på hodet. Ute startet en bil. Hun løftet hodet, bare et øyeblikk, og så ned i koppen sin igjen.

– Det er meldt regn, sa hun.
? Hva forteller de **to koppene** oss?|At noen mangler i huset|At mor er veldig tørst|At det kommer gjester|Hun setter fram som før, men én er borte. Detaljen viser det uten å si det.
? Hvorfor løfter moren hodet når bilen starter?|Hun håper at det er noen hun venter på|Hun er redd for at regnet skal komme|Hun er sint på naboen som bråker|Reaksjonen varer *bare et øyeblikk*. Hun lytter etter en bestemt bil.
? Hva gjør replikken *– Det er meldt regn* med scenen?|Den viser at hun unngår det hun egentlig tenker på|Den forklarer hva som har skjedd med den som er borte|Den gjør scenen til et referat|Når personer snakker om været, kan det være for å slippe å snakke om det viktige.
? Hvilken setning ville **ødelagt** noe for leseren?|Hun savnet far, som hadde flyttet ut i mars.|Kjøleskapet duret.|Regnet kom før vi hadde ryddet av bordet.|Setningen forklarer alt. Da får ikke leseren tenke det ut selv.
? Hva slags **slutt** er dette?|En åpen slutt der det viktigste ikke blir sagt|En lykkelig slutt der alle problemene er løst|En overraskende slutt som snur alt|Vi får ikke vite hvem som er borte, eller hva som skjer videre.
== Hopp
Tårnet var høyere enn det hadde sett ut fra bakken. Amir sto med tærne utenfor kanten. Bak ham pustet de andre i køen.

– Kom igjen, da, sa Jonas.

Vannet lå svart og blankt der nede. Han tenkte på videoen fra i fjor. Alle hadde sett den.

Han bøyde knærne.
? Er teksten mest **scene** eller **referat**?|Scene, for vi følger øyeblikket sekund for sekund|Referat, for teksten hopper raskt over lang tid|Scene, for alt blir oppsummert på noen få linjer|Vi ser, hører og er til stede akkurat da det skjer.
? Hva er **konflikten** i utdraget?|Amir er redd, men vil ikke dumme seg ut igjen|Amir vil hoppe, men Jonas nekter ham å gjøre det|Tårnet skal rives|*Videoen fra i fjor* antyder at noe gikk galt sist. Nå står han der igjen.
? Hvorfor forklarer ikke forfatteren hva som er på videoen?|Leseren skal ane det og bli nysgjerrig|Den har ingenting med historien å gjøre|Forfatteren har glemt det|En novelle forklarer lite. Hullet i teksten skaper spenning.
? Hva er virkningen av den **korte siste setningen**?|Den stopper tida rett før noe skjer|Den gjør teksten mer saklig|Den viser at Amir gir opp og går ned|*Han bøyde knærne* er siste øyeblikk før valget. Vi får ikke vite hva han gjør.
? Hvilken setning passer best hvis du vil vise at Amir er redd, **uten** å si det?|Fingrene hans hadde låst seg om rekkverket.|Amir var veldig redd for å hoppe.|Det er vanlig å være redd i høyden.|Kroppen viser følelsen. Leseren trekker slutningen selv.
== Heisen
Hun sa hei. Han sa hei. Så begynte de begge å studere tallene over døra.

Fire. Tre.

Det var ti år siden de hadde delt pult, matpakke og en plan om å reise jorda rundt. Nå delte de tre kvadratmeter og et speil ingen av dem så i.

To.

– Du, sa han.

Døra gikk opp.
? Hvor lang tid går det i **handlingen**?|Under et minutt|En hel dag|Ti år|Alt skjer på en heistur. Det er vanlig i noveller at handlingen er kort.
? Hvilken setning er et **tilbakeblikk**?|Det var ti år siden de hadde delt pult …|Nå delte de tre kvadratmeter og et speil …|Så begynte de begge å studere tallene over døra.|Setningen forteller om noe som skjedde lenge før heisturen.
? Hva gjør **tallene** *Fire. Tre. … To.* med teksten?|De teller ned og skaper spenning|De viser hvor gamle personene er|De forteller hvor mange som er i heisen|Tallene viser etasjene og at tida holder på å renne ut.
? Hva viser *et speil ingen av dem så i*?|At de unngår å se på hverandre|At det er for mørkt til å se noe|At speilet er knust|I speilet ville blikkene deres ha møttes.
? Hva er det åpne spørsmålet når teksten **slutter**?|Hva han hadde tenkt å si|Hvilken etasje de bor i|Om heisen er i stykker|Replikken *– Du* blir avbrutt. Leseren må tenke resten.
== Sekken
Læreren leste opp navnet mitt som om det var et fremmedord. Tjueåtte ansikter snudde seg.

Det var én ledig stol, og på den sto det en sekk.

Jenta ved siden av så på meg. Så på sekken. Så på meg igjen. Klokka på veggen tikket.

Hun tok sekken og satte den på gulvet.
? Hva slags **åpning** har teksten?|Rett inn i handlingen|En lang skildring av et sted|En forklaring av hvem jeg-personen er|Vi er midt i klasserommet fra første setning.
? Hva kan **sekken på stolen** stå for?|At det ikke er plass til den nye ennå|At jenta har med seg for mange bøker|At læreren er streng|Sekken stenger plassen. Når den flyttes, slipper jeg-personen inn.
? Hvem er **jeg-personen**, ut fra det teksten viser?|En ny elev|Læreren|Jenta med sekken|Navnet er fremmed for læreren, og alle snur seg.
? Hvordan **drøyer** forfatteren øyeblikket?|Med korte setninger om blikket og klokka som tikker|Med en lang forklaring om skolen og elevene der|Med et hopp fram i tid|Hvert blikk får sin egen setning. Da går tida sakte for leseren.
? Hva er **vendepunktet**?|At jenta flytter sekken|At klokka tikker|At læreren leser opp navnet|Den lille handlingen forandrer situasjonen fra avvisning til plass.
== Naboens hund
Hunden hadde ikke bjeffet på tre dager.

Først var det bare deilig. Vi sov til åtte. Far plystret mens han barberte seg.

Den fjerde dagen gikk jeg bort til gjerdet. Skåla sto der, full av regnvann. Gardinene var trukket for.

– Kanskje de har reist bort, sa far. Han plystret ikke lenger.
? Hva gjør **første setning** med leseren?|Den får oss til å lure på hva som har skjedd|Den forklarer hva som har skjedd med hunden|Den beskriver hvordan hunden ser ut|Noe vanlig er plutselig borte. Da vil vi vite hvorfor.
? Hvilken detalj er et **frampek** om at noe er galt?|Skåla som er full av regnvann|At de sov til åtte den første dagen|At far barberte seg|Ingen har brukt eller tømt skåla på flere dager.
? Hvordan ser vi at **far** har blitt urolig?|Han plystrer ikke lenger|Han sier at han er redd|Han ringer politiet|Plystringen er nevnt to ganger. Forandringen viser følelsen.
? Hvordan forandrer **stemningen** seg?|Fra lettelse til uro|Fra uro til glede|Fra sinne til latter|*Først var det bare deilig.* Etter hvert blir stillheten skummel.
? Hvilken setning ville passet best som **fortsettelse**?|Jeg la hånda på porten. Den var ikke låst.|Hunder må ha mat og vann hver dag.|Alt ordnet seg, og alle ble glade.|Den holder på spenningen og fører handlingen videre med en konkret handling.`);
const nov8 = [[pasm(NOVP, "Se etter det teksten viser, men ikke sier.")], [pasm(NOVP, "Se etter det teksten viser, men ikke sier.")]];

/* ---------- Nynorsk 3 og oversette: hele setninger ---------- */
const N3SET = setb(`
Hun skrev et langt brev til tanten sin.|[Ho|Hun] [skreiv|skrev] [eit|et] langt brev til tanta [si|sin].
Gutten løp hjem og hentet ballen.|[Guten|Gutten] [sprang|løp] [heim|hjem] og [henta|hentet] ballen.|sprang=løpte/laupte
Vi har funnet en rød sykkel ved veien.|Vi har [funne|funnet] [ein|en] [raud|rød] sykkel ved vegen.
De drakk varm saft og spiste brød.|[Dei|De] drakk varm saft og [åt|spiste] brød.
Han har aldri sunget så høyt før.|Han har aldri [sunge|sunget] så [høgt|høyt] før.
Den hvite katten forsvant i går kveld.|Den [kvite|hvite] katten [forsvann|forsvant] i går kveld.
Jeg fikk et grønt eple og en myk brødskive.|[Eg|Jeg] [fekk|fikk] [eit|et] grønt eple og ei [mjuk|myk] brødskive.
Fuglene fløy lavt over vannet.|[Fuglane|Fuglene] [flaug|fløy] [lågt|lavt] over [vatnet|vannet].
Det var en farlig, men vakker tur.|Det var [ein|en] [farleg|farlig], men vakker tur.|vakker=fin
Hele klassen så den nye filmen.|[Heile|Hele] klassen [såg|så] den nye filmen.
Hun har ligget syk i tre dager.|[Ho|Hun] har [lege|ligget] sjuk i tre [dagar|dager].
Jeg fant boka under senga.|[Eg|Jeg] [fann|fant] boka under senga.
Isen brakk, og alle ble redde.|Isen [brotna|brakk], og alle [vart|ble] redde.|vart=blei, brotna=brast/knakk/knekte/sprakk/brekte
De nye elevene snakket ikke så mye.|[Dei|De] nye [elevane|elevene] [snakka|snakket] [ikkje|ikke] så [mykje|mye].`);
const OVSET = setb(`
Hvorfor kommer du alltid for sent?|[Kvifor|Hvorfor] [kjem|kommer] du alltid for [seint|sent]?
Jeg vet ikke hva som skjedde.|[Eg|Jeg] [veit|vet] [ikkje|ikke] [kva|hva] som skjedde.|skjedde=hende
De snakket om de to filmene.|[Dei|De] [snakka|snakket] om dei to [filmane|filmene].
Dere må spørre læreren først.|De må [spørje|spørre] [læraren|læreren] først.|de=dokker, spørje=spørja, først=fyrst
Hun fortalte bare en del av sannheten.|[Ho|Hun] [fortalde|fortalte] [berre|bare] [ein|en] del av [sanninga|sannheten].|sanninga=sannleiken
Hvem har spist opp hele kaka?|[Kven|Hvem] har [ete|spist] opp [heile|hele] kaka?
De fleste var enige om det.|[Dei|De] fleste var [einige|enige] om det.|einige=samde
Noen ganger må vi begynne på nytt.|[Nokre|Noen] [gonger|ganger] må vi byrje på nytt.|byrje=byrja/begynne/begynna/starte/starta
Jeg kjenner ingen her, men det gjør ikke noe.|[Eg|Jeg] kjenner ingen her, men det [gjer|gjør] [ikkje|ikke] [noko|noe].
Hva heter søsteren din?|[Kva|Hva] [heiter|heter] [søstera|søsteren] [di|din]?|søstera=systera
Det er mye å se på, også for barn.|Det er [mykje|mye] å [sjå|se] på, også for barn.|barn=born, også=òg
Hvordan kom du deg hjem i går?|[Korleis|Hvordan] kom du deg [heim|hjem] i går?
Boka hennes lå på gulvet.|Boka [hennar|hennes] [låg|lå] på golvet.`);
const n3x = [["rett", "skriv", "bygg", "merk"], ["skriv", "skriv", "rett", "rett"]], nn38 = [N3SET, OVSET].map(b => n3x.map(s => s.map(m => (r, n) => SETM[m](r, n, b))));
}
