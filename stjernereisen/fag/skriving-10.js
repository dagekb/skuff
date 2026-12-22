/* Stjernereisen: skriving, 10. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-10.js. */
{
/* ---------- Hjelpere ---------- */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);            // én ting per linje
const R = t => L(t).map(x => x.split(/\|(?![^[\]]*\])/).map(y => y.trim()));       // én rad per linje, felt skilt med | (ikke inni [a|b])
const stor = s => s[0].toUpperCase() + s.slice(1);
const ulikt = (l, ...ikke) => [...new Set(l)].filter(x => !ikke.includes(x));
const V = (sp, svar, feil, losning, mer) => ({ type: "valg", sp, svar, feil, losning, ...mer });           // n andre fra samme liste som feilsvar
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
// Fri skriving: bank med [oppgave, eksempel, minst antall ord, sjekkliste (nummer i lista eller egne punkter)]
const fri = (r, n, bank) => { const l = bank.filter(x => x.n === undefined || x.n <= n + 1), x = r.av(l); return { type: "fri", sp: x.sp, sjekk: x.sjekk, eksempel: x.eks, min: x.min || 40, start: x.start }; };

const EGET = /^(Maryam|Jonas|Ida)\b/, liten = s => EGET.test(s) ? s : s[0].toLowerCase() + s.slice(1);

/* ---------- Leddsetning først ----------  leddsetning | resten med verbalet først | resten med subjektet først */
const LEDDS = R(`
Når jeg blir stor|skal jeg kjøre lastebil|Jeg skal kjøre lastebil\nHvis det regner i morgen|blir vi hjemme|Vi blir hjemme\nDa klokka ringte|løp alle ut|Alle løp ut\nFordi bussen var full|måtte vi gå|Vi måtte gå\nMens far lagde mat|dekket vi bordet|Vi dekket bordet\nFør du går ut|må du kle på deg|Du må kle på deg\nEtter at vi hadde spist|spilte vi kort|Vi spilte kort
Selv om det var kaldt|badet hun i sjøen|Hun badet i sjøen\nNår du er ferdig|kan du lese litt|Du kan lese litt\nHvis du vil|kan du få låne boka mi|Du kan få låne boka mi\nSiden det er fredag|skal vi lage pizza|Vi skal lage pizza\nDa månen kom fram|så vi stien|Vi så stien\nNår postbilen kommer|bjeffer hunden|Hunden bjeffer\nMens barna sov|pakket vi gavene|Vi pakket gavene
Før sola sto opp|var fiskerne på sjøen|Fiskerne var på sjøen\nHvis alle hjelper til|blir vi fort ferdige|Vi blir fort ferdige\nSelv om han var redd|hoppet han fra tieren|Han hoppet fra tieren\nDa vi åpnet døra|sprang katten ut|Katten sprang ut\nSiden læreren var syk|fikk vi vikar|Vi fikk vikar\nNår snøen smelter|kommer hestehoven fram|Hestehoven kommer fram
Etter at toget hadde gått|ble stasjonen helt stille|Stasjonen ble helt stille\nHvis du roper høyt|får du ekko|Du får ekko\nFordi hun trente hver dag|ble hun veldig sterk|Hun ble veldig sterk\nMens vi ventet på bussen|begynte det å snø|Det begynte å snø\nDa lyset gikk|fant mor en lommelykt|Mor fant en lommelykt\nDersom isen er tynn|må vi holde oss på land|Vi må holde oss på land
Hvis telefonen ringer|må du svare|Du må svare\nFør filmen begynner|kjøper vi popkorn|Vi kjøper popkorn\nNår høsten kommer|blir bladene gule|Bladene blir gule\nDa ulven ulte|la hesten på sprang|Hesten la på sprang\nSiden vi har god tid|kan vi ta en omvei|Vi kan ta en omvei\nEtter at regnet ga seg|kom sola fram|Sola kom fram`).map(([a, b, c]) => ({ a, b, c, s: `${a}, ${b}.`, bak: `${c} ${liten(a)}.`, sub: /^(Etter at|Selv om|\S+)/.exec(a)[1] }));
const lsLos = x => [{ t: `**${x.a}** er en leddsetning. Den begynner med *${liten(x.sub)}* og kan ikke stå alene.`, f: setn([[x.a, "oransje", "leddsetning"], K, [x.b + ".", "bla", "resten"]]) }, { t: "Når leddsetningen står først, setter vi komma etter den." }];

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
