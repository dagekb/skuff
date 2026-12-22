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
  const losning = { t: x[1], f: setn([hel(x[0])], { s: 18 }) };
  return n >= fra && r.sjanse(.6) ? { type: "tekst", sp: rett, start: gal(x[0]), svar: hel(x[0]), noye: true, hint, losning } : { type: "fyll", sp, tekst: x[0], hint, losning };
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
}
