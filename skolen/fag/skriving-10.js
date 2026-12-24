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
  nn: former(`vere|vera\ngjere|gjera\nseie|seia\nauge|augo\nauga|augo\nvindauge|vindaugo\nvindauga|vindaugo\ntenkjer|tenker\nkvifor|korfor\nfrå|ifrå\nde|dokker\ndykkar|dokkar\nmoglegheiter|mogelegheiter\nvart|blei\ngonger|gongar\nkome|komme\nsteikjer|steiker\nsøstera|systera\nspela|spelt\ngammal|gamal\nsommar|sumar\nhenne|ho\nno|nå\nenno|ennå\nvi|me\nmedan|mens\nbyrje|byrja/begynne/begynna\ntreng|trenger\nblei|vart\nhjelpe|hjelpa\nnokre|nokon\nmogeleg|mogleg\nmogleg|mogeleg\ndykk|dokker\ndersom|om/viss\nviss|dersom/om\nogså|òg\nbilete|bilde\nbileta|bilda`)
};
const orda = s => s.split(/([A-Za-zÆØÅæøåé-]+)/), godta = (o, m) => {
  if (o.deler) return { ...o, deler: o.deler.map(d => godta(d, m)) };
  if (o.fast) { const { fast, ...q } = o; return q; }                              // fast: bare de svarene som står der
  if (o.type !== "tekst") return o;
  const l = [].concat(o.svar), kjent = new Set(orda(o.start || "")), alle = s => orda(s).reduce((a, w) => { const b = [w, ...(kjent.has(w) ? [] : m[w.toLowerCase()] || []).map(y => w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? stor(y) : y)]; return a.length * b.length > 300 ? a.map(x => x + w) : a.flatMap(x => b.map(y => x + y)); }, [""]);
  return { ...o, svar: [...new Set([...l, ...l.flatMap(alle)])].filter(s => s !== o.start).slice(0, 300) };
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
const bokser = (l, { d = .2, p = .7 } = {}) => `<div style="flex:1 1 100%;max-width:520px;margin:0 auto">${l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:12px;border-left:8px solid ${hx(f)};background:${hx(f)}22;font-size:16px;line-height:1.4"><b>${T(a)}</b>${b ? "<br>" + T(b) : ""}</div>`).join("")}</div>`;
const boble = (_, t, d = .2) => `<div ${an("inn", d)}margin:6px auto;max-width:520px;text-align:center"><span style="display:inline-block;border:2px solid var(--ink);border-radius:12px;padding:7px 14px;font-weight:700;font-size:18px;text-align:left">${T(t)}</span></div>`;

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
  id: "s10-sjangrer", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Artikkel, essay og kåseri", ikon: "A E K", om: "Samme emne, tre måter å skrive på.",
  forklar: () => [
    { t: "Sakprosa er ikke bare én ting. Tre sjangrer du bør kjenne, er **artikkel**, **essay** og **kåseri**. Forskjellen ligger i *hva teksten vil*.", f: bokser([["Artikkel", "vil forklare", "bla"], ["Essay", "vil undre seg", "lilla"], ["Kåseri", "vil underholde", "oransje"]]) },
    { t: "**Artikkelen** er saklig, har kilder og ofte mellomtitler. Skribenten er usynlig.", f: bokser([["Artikkel om søvn", "Ungdom trenger rundt åtte til ti timer søvn i døgnet.", "bla"]]) },
    { t: "**Essayet** er et *forsøk* (av fransk *essai*). Skribenten går fra noe lite og eget til noe stort og felles.", f: bokser([["Essay om søvn", "Hvor er jeg når jeg sover? Broren min sier at jeg snakker. Hvem er det som svarer?", "lilla"]]) },
    { t: "**Kåseriet** tar noe hverdagslig og gjør det morsomt. Overdrivelse og selvironi er viktige verktøy.", f: bokser([["Kåseri om søvn", "Vekkerklokka og jeg har et anstrengt forhold. Den begynner alltid.", "oransje"]]) },
    { t: "**Vanlig feil:** å skrive et essay som en argumenterende tekst. Essayet skal ikke vinne en diskusjon. Det skal få leseren til å tenke videre.", f: linjer([[X("Derfor har jeg rett.", "Kanskje er det nettopp derfor vi drømmer?")]]) }
  ],
  oppgave: (n, r) => sjangm(n, r)
});

/* ---------- Tolkning ----------  tekst | påstand | bevis | forklaring | gjenfortelling | uten grunnlag */
const TOLKN = ["Påstand", "Bevis", "Forklaring"], TOLK = R(`
Far dekket på til tre, slik han alltid hadde gjort. Så tok han bort den ene tallerkenen og ble stående med den i hendene.|Teksten handler om savn.|Faren «ble stående med den i hendene».|At han ikke setter fra seg tallerkenen, viser at han ikke er klar til å gi slipp.|Faren dekker på bordet og tar bort en tallerken.|Faren er dårlig til å dekke på.
Byen har tusen vinduer,/og ingen ser ut./Jeg vinker likevel.|Diktet handler om å være ensom blant mange.|Byen har «tusen vinduer», men «ingen ser ut».|Kontrasten mellom alle vinduene og ingen som ser, gjør ensomheten tydelig.|Byen har mange vinduer, og noen vinker.|Dikteren liker ikke vinduer.
Hun lo høyest av alle. Så satte hun seg på bussen og tørket av seg smilet med ermet.|Hovedpersonen skjuler hvordan hun egentlig har det.|Hun «tørket av seg smilet med ermet».|Smilet blir beskrevet som noe som kan tørkes bort. Da skjønner vi at det ikke var ekte.|En jente ler høyt og setter seg på bussen.|Hun er glad hele dagen.
Trærne ble hogd på en mandag. På tirsdag kom fuglene likevel og satte seg i lufta.|Teksten viser at noe er tapt for alltid.|Fuglene «satte seg i lufta».|Bildet er umulig. Derfor kjenner vi tomrommet etter trærne sterkere enn om det ble forklart.|Trærne blir hogd, og fuglene kommer dagen etter.|Forfatteren kan lite om fugler.
Moren min sa alltid at døra var åpen. Hun sa ikke at hun satt våken bak den.|Moren viser kjærlighet uten å si det høyt.|Hun «satt våken bak den».|Det hun lar være å si, viser at hun er redd for barnet sitt, men ikke vil binde det.|Moren sier at døra er åpen.|Moren glemte å låse døra.
Soldaten fikk en medalje. Han brukte den til å holde vinduet oppe.|Teksten er kritisk til krig og ære.|Medaljen blir brukt «til å holde vinduet oppe».|Når medaljen bare er en ting å støtte vinduet med, forstår vi at æren ikke betyr noe for ham.|En soldat får en medalje og setter den i vinduet.|Teksten handler om et ødelagt vindu.
Elva bryr seg ikke om grensen./Den drikker av begge land.|Diktet sier at grenser er noe mennesker har funnet på.|Elva «drikker av begge land».|Elva er besjelet og behandler landene likt. Da virker grensen mellom dem meningsløs.|En elv renner mellom to land.|Elva er forurenset.
Klokka på veggen hadde stoppet på ti over fire. Ingen i huset ville være den som trakk den opp igjen.|Familien har stivnet i noe som har hendt.|«Ingen i huset ville være den som trakk den opp igjen.»|Klokka blir et symbol: Så lenge den står stille, slipper de å gå videre.|Klokka har stoppet, og ingen trekker den opp.|Familien trenger en ny klokke.
Farmor strikket den siste votten ferdig samme kveld. Hun la den i skuffen sammen med alle de andre som ingen hadde spurt om.|Teksten handler om omsorg som ikke blir sett.|Skuffen er full av votter «som ingen hadde spurt om».|At hun fortsetter å strikke selv om ingen spør, viser at hun gir uten å få noe igjen.|Farmor strikker en vott og legger den i en skuff.|Farmor har for lite å gjøre.
De malte over navnene på veggen hver vår. Hver høst var de der igjen.|Teksten sier at minnene ikke lar seg slette.|Navnene er der igjen «hver høst».|Gjentakelsen viser at noe kommer tilbake uansett hvor mange ganger noen prøver å skjule det.|Noen maler en vegg hver vår.|Malingen er av dårlig kvalitet.
Jeg pakket kofferten to ganger./Første gang tok jeg med alt./Andre gang tok jeg med meg selv.|Diktet handler om å våge å begynne på nytt.|Andre gang tok jeg-et bare «med meg selv».|Forskjellen mellom «alt» og «meg selv» viser at jeg-et har skjønt hva som er nødvendig.|En person pakker en koffert to ganger.|Personen har glemt klærne sine.
Han lærte seg navnet på alle gatene i den nye byen. Det var ingen av dem som lærte seg hans.|Teksten handler om å være fremmed på et nytt sted.|Ingen av gatene «lærte seg hans» navn.|Gatene blir gjort levende, og det viser at han gir mye av seg selv uten å bli tatt imot.|En mann lærer navnene på gatene i en by.|Mannen er flink til å lese kart.`).map((x, i) => [x[0].replace(/\//g, "\n"), ...x.slice(1), ["Tallerkenen", "Vinduene", "Smilet", "Fuglene", "Døra", "Medaljen", "Elva", "Klokka", "Votten", "Navnene", "Kofferten", "Gatene"][i]]);
const visT = x => bokser([["Påstand", x[1], "rosa"], ["Bevis", x[2], "bla"], ["Forklaring", x[3], "gronn"]]);
ferdighet({
  id: "s10-tolkning", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Skriv en tolkning", ikon: "« »", om: "Påstand, bevis og forklaring.", faa: 8, antall: 3,
  forklar: () => [
    { t: "Å **tolke** er å forklare hva en tekst kan *bety*, ikke bare hva som *skjer*. Det siste er gjenfortelling.", f: bokser([["Teksten", TOLK[0][0], "graa"], ["Gjenfortelling ✘", TOLK[0][4], "rod"], ["Tolkning ✔", TOLK[0][1], "gronn"]]) },
    { t: "Et godt tolkningsavsnitt har tre deler: {rosa:påstand}, {bla:bevis} og {gronn:forklaring}.", f: visT(TOLK[0]) },
    { t: "{bla:Beviset} er noe du kan peke på i teksten: et sitat, et bilde eller en handling. Sitatet skal være kort og ha hermetegn.", f: linjer([["Faren", ["«ble stående med den i hendene»", "bla", "bevis"]]]) },
    { t: "{gronn:Forklaringen} er den viktigste delen. Den sier *hvordan* beviset støtter påstanden. Bruk *viser at, tyder på, gjør at leseren*.", f: F.brikker(["viser at", "tyder på"], { farger: ["gronn", "gronn"], s: 24 }) },
    { t: "**Vanlig feil:** å slenge inn et sitat og gå videre. Spør alltid: *Ja vel, og hva så?* Svaret er forklaringen.", f: boble("🤔", "Ja vel, og hva så?") }
  ],
  oppgave(n, r) {
    const x = r.av(TOLK), los = { t: "Slik henger avsnittet sammen:", f: visT(x) }, a = r.trekk(TOLK.filter(y => y !== x), 2), k = r.hel(0, 2);
    const tolk = V("Hva er en **tolkning** av teksten, og ikke bare en gjenfortelling?", x[1], [x[4], x[5]], [{ t: `*${x[4]}* forteller bare hva som skjer. *${x[5]}* har ikke støtte i teksten.` }], { hvis: { [x[4]]: "Dette er en gjenfortelling av det som skjer.", [x[5]]: "Dette finnes det ikke støtte for i teksten." }, hint: "En tolkning sier hva teksten kan bety." });
    const del = V(`Hvilken del av et tolkningsavsnitt er dette?\n*${x[k + 1]}*`, TOLKN[k], ulikt(TOLKN, TOLKN[k]), los, { valg: TOLKN, hint: "Sier den hva teksten betyr, peker den på noe i teksten, eller sier den hvordan det henger sammen?" });
    const bevis = V(`Påstand: *${x[1]}*\nHvilket **bevis** støtter påstanden best?`, x[2], [x[4], a[0][2]], los, { hvis: { [x[4]]: "Dette er en gjenfortelling. Den peker ikke på noe bestemt i teksten.", [a[0][2]]: "Dette står ikke i denne teksten." }, hint: "Et bevis er noe du kan peke på i teksten, gjerne et sitat." });
    const fork = V(`Påstand: *${x[1]}*\nBevis: *${x[2]}*\nHvilken setning er den beste **forklaringen**?`, x[3], ["Dette sitatet er veldig bra skrevet.", x[4], a[1][3]], los, { hvis: { "Dette sitatet er veldig bra skrevet.": "Dette roser sitatet, men sier ikke hvordan det støtter påstanden.", [x[4]]: "Dette er en gjenfortelling.", [a[1][3]]: "Dette handler ikke om denne teksten." }, hint: "Hvordan støtter beviset påstanden?" });
    const rekke = { type: "rekke", sp: "Sett setningene i rekkefølge til et godt tolkningsavsnitt.", svar: x.slice(1, 4), hint: "Påstand først, så bevis, så forklaring.", losning: los };
    const q = r.hel(1, 2), hull = V(`Her er et tolkningsavsnitt. Hva **mangler**?`, ["En påstand", "Et bevis fra teksten", "En forklaring"][q], ["En påstand", "Et bevis fra teksten", "En forklaring", "En gjenfortelling"].filter((_, i) => i !== q), los, { fig: bokser([["", x.slice(1, 4).filter((_, i) => i !== q).join(" "), "graa"]]), hint: "Se etter tre ting: hva teksten betyr, hva du kan peke på, og hvordan det henger sammen." });
    const slag = { type: "par", sp: "Hva er hva?", par: [["Gjenfortelling", x[4]], ["Påstand om temaet", x[1]], ["Forklaring", x[3]], ["Uten støtte i teksten", x[5]]], hint: "En gjenfortelling sier bare hva som skjer.", losning: los };
    const uten = V("Hvilken påstand har **ikke** støtte i teksten?", x[5], [x[1], x[4]], [{ t: `Det står ingenting i teksten om dette: *${x[5]}*` }], { hint: "Hva kan du ikke peke på i teksten?" });
    const start = V("Du skal skrive et tolkningsavsnitt om teksten. Hvilken **første setning** er best?", x[1], [x[4], x[2], x[5]], los, { hvis: { [x[4]]: "Dette er en gjenfortelling.", [x[2]]: "Dette er beviset. Det kommer etter påstanden.", [x[5]]: "Dette finnes det ikke støtte for i teksten." }, hint: "Begynn med det du mener teksten betyr." });
    const g = { 1: [[tolk, uten], [tolk, del]], 2: [[tolk, bevis], [uten, bevis]], 3: [[bevis, fork], [tolk, fork, del]], 4: [[start, fork, hull], [slag, bevis]], 5: [[hull, rekke], [start, bevis, rekke]] };
    return { passasje: { tittel: x[6], tekst: x[0] }, deler: r.av(g[n]) };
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
const RELA = R(`Mannen|bor i nummer fem|er hundre år|Han\nJenta|vant løpet|går i klassen min|Hun\nBrevet|kom i dag|er fra tante|Det\nBussen|går klokka ni|er alltid full|Den\nHuset|ligger ved elva|skal rives|Det\nHunden|bjeffer om natta|bor i nabohuset|Den\nBoka|ligger på bordet|er min|Den\nLæreren|underviser i musikk|spiller trompet|Han\nKafeen|åpnet i går|har gratis kaffe|Den\nTreet|falt i stormen|var to hundre år gammelt|Det\nGutten|sitter ved vinduet|heter Elias|Han\nFilmen|handler om havet|varer i tre timer|Den`).map(([a, b, c, p]) => ({ a, b, c, to: `${a} ${c}. ${p} ${b}.`, s: `${a} som ${b}, ${c}.`, s2: `${a} som ${c.replace("er alltid", "alltid er")}, ${b}.` }));
const RYTME = R(`
Snøen falt hele natta. Da vi våknet, var bilen borte under et hvitt teppe. Stille. Bare skiltet på taket stakk opp.|Snøen falt om natta. Vi våknet om morgenen. Vi så ut. Vi så ikke bilen. Vi så et teppe.|Snøen falt hele natta og da vi våknet og så ut så var bilen borte og alt var hvitt og det var stille og skiltet stakk opp.
Jeg leste brevet to ganger. Så brettet jeg det sammen, la det i lomma og gikk ut uten jakke. Ingen spurte.|Jeg leste brevet. Jeg brettet brevet. Jeg la brevet i lomma. Jeg gikk ut. Jeg tok ikke jakke.|Jeg leste brevet to ganger og så brettet jeg det og så la jeg det i lomma og så gikk jeg ut og jeg hadde ikke jakke på meg.
Torget var tomt. Der bodene hadde stått, lå det igjen noen appelsinskall og en enslig vott, og vinden lekte med begge deler.|Torget var tomt. Bodene var borte. Det lå appelsinskall der. Det lå en vott der. Det blåste.|Torget var tomt fordi bodene var borte og der de hadde stått lå det appelsinskall og en vott og det blåste så de flyttet på seg.
Keeperen sto helt rolig. Mens hele stadion holdt pusten, tok hun ett skritt til venstre og smilte. Så kom skuddet.|Keeperen sto rolig. Alle holdt pusten. Hun tok et skritt. Hun smilte. Skuddet kom.|Keeperen sto helt rolig og alle holdt pusten og hun tok et skritt til venstre og smilte og så kom skuddet og alle så på henne.`);
ferdighet({
  id: "s10-setningsbygning", fag: "skriving", trinn: 10, kap: "Grammatikk", navn: "Setninger med variasjon", ikon: "– —", om: "Korte og lange setninger gir teksten rytme.",
  forklar: () => [
    { t: "En tekst med bare korte setninger hakker. En tekst med bare lange setninger mister leseren. God rytme får du når du **blander**.", f: linjer([[["Stille.", "rod", "kort"], ["Bare skiltet på taket stakk opp.", "bla", "lengre"], ["Så kom vinden.", "rod", "kort"]]]) },
    { t: "Du kan binde sammen på to måter. **Sideordning:** to like viktige helsetninger med *og, men, eller, for, så*. **Underordning:** den ene blir en leddsetning med *fordi, selv om, da, som*.", f: linjer([[["Det regnet", "bla"], [", men", "rosa"], ["vi gikk", "bla"]], [["Selv om det regnet", "oransje"], K, ["gikk vi", "bla"]]], { p: 1 }) },
    { t: "**Underordning viser hva som er viktigst.** Det viktigste står i helsetningen, resten i leddsetningen.", f: setn([["Selv om han var trøtt", "graa", "bakgrunn"], K, ["leste han ferdig", "rod", "hovedsaken"]]) },
    { t: "Med **som** kan du bake en opplysning inn i setningen. Husk kommaet etter leddsetningen.", f: linjer([["Mannen er hundre år. Han bor i nummer fem."], ["Mannen", ["som bor i nummer fem", "oransje"], K, "er hundre år."]], { p: 1 }) },
    { t: "**Varier starten.** Begynner fem setninger på rad med *Jeg* eller *Så*? Flytt et tidsuttrykk eller en leddsetning fram.", f: linjer([[X("Jeg så en rev da jeg kom hjem.", "Da jeg kom hjem, så jeg en rev.")]]) }
  ],
  oppgave: (n, r) => setnm(n, r)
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
Alle elevene får være med på å velge {farjene|fargene|Ordet skrives med g: *farge*.}.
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
Det var den beste timen {idagg|i dag|*i dag* skrives i to ord.}, sa hun.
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
Jeg tenkte på stykket hele kvelden {eterpå|etterpå|Ordet skrives med to t-er: *etter*.}.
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
En gammel sjømann fortalte om livet {tilsjøss|til sjøs|*til sjøs* skrives i to ord, med én s til slutt.}.
Han hadde {opplevt|opplevd|*oppleve* bøyes *opplevde – har opplevd*.} tre stormer.`.trim().split("\n").reduce((l, x) => (/[.!?]$/.test(x) ? l[l.length - 1].s.push(x) : l.push({ t: x, s: [] }), l), []);
const FEILRE = /\{([^|]+)\|([^|]+)\|([^}]+)\}/g, rTil = (s, f) => s.replace(FEILRE, f), rRett = s => rTil(s, "$2"), rFeil = s => rTil(s, "$1"), rLos = s => [...s.matchAll(FEILRE)].map(m => ({ t: `*${m[1]}* skal være **${m[2]}**. ${m[3]}` }));
ferdighet({
  id: "s10-rett-tekst", fag: "skriving", trinn: 10, kap: "Rettskriving", navn: "Rett en hel tekst", ikon: "og/å", om: "Finn feilene før leseren gjør det.", antall: 6, faa: 12,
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
    if (n > 3) { const k = n - 2, m = x.s.filter(y => /\{/.test(y)), j = r.hel(0, m.length - k), s = m.slice(j, j + k).join(" "), l = rLos(s), a = l.length; if (n > 4 && r.sjanse(.3)) { const v = r.trekk([0, 1, 2], r.hel(1, 3)), d = m.slice(j, j + k), y = d.filter((_, i) => v.includes(i)).join(" "), b = rLos(y).length; return V(`Hvor mange **skrivefeil** er det i teksten?\n*${d.map((z, i) => v.includes(i) ? rFeil(z) : rRett(z)).join(" ")}*`, `${b}`, [b - 1, b + 1, b + 2].map(String), rLos(y), { hint: "Les ett ord om gangen, og noter underveis." }); } return { type: "tekst", sp: `Rett teksten. Det er ${["", "én feil", "to feil", "tre feil", "fire feil", "fem feil", "seks feil"][a]}.`, start: rFeil(s), svar: rRett(s), noye: true, hint: "Ta én setning om gangen.", losning: l }; }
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
  id: "s10-nynorsk-5", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Nynorsk 5: hele tekster", ikon: "bm nn", om: "Fra bokmål til nynorsk, setning for setning.", antall: 6,
  forklar: () => [
    { t: "Når du skal skrive en hel tekst på nynorsk, er det lurt å ha en **fast arbeidsmåte**. Ta én setning om gangen.", f: bokser([["1. Småordene", "eg, ikkje, kva, frå, noko", "bla"], ["2. Verbene", "-ar, -er eller ingen endelse?", "rod"], ["3. Substantivene", "kjønn og flertall", "gronn"], ["4. Tunge uttrykk", "passiv, s-genitiv, -else", "oransje"]]) },
    { t: "**Eksempel:** *Hun kommer fra en liten by.* Først småordene: *hun → ho, fra → frå, en → ein*.", f: linjer([["Hun kommer fra en liten by."], [["Ho", "bla"], "kommer", ["frå", "bla"], ["ein", "bla"], "liten by."]], { p: 1 }) },
    { t: "Så verbet: *kommer* er et sterkt verb. Da er det ingen endelse, og her skifter vokalen: *kjem*.", f: setn(["Ho", X("kommer", "kjem"), "frå ein liten by."]) },
    { t: "**Vær konsekvent.** Nynorsk har noen valgfrie former, for eksempel *vere* og *vera*, *blir* og *vert*. Velg én, og bruk den i hele teksten.", f: F.brikker(["vere", "eller", "vera"], { farger: ["gronn", "graa", "gronn"], s: 24 }) },
    { t: "**Skriv enkelt.** Kjenner du ikke det nynorske ordet, så si det på en annen måte. Tenk på hvordan nynorsk høres ut i radio og på TV.", f: boble("💡", "beslutning → vi bestemte oss") }
  ],
  oppgave: (n, r) => nn5m(n, r, () => {
    const x = r.av(NNT), t = r.tall(), s = r.av(NNPAR.filter(y => nnAnt(y.n) > 1));
    if (n <= 2 && t < .55) { const i = r.hel(0, 3); let l = x.s.slice(i, i + 2); if (nnAnt(l.map(y => y.n).join()) > 8) l = l.slice(1); return { type: "fyll", sp: `**${x.t}**\nVelg de nynorske ordene.`, tekst: l.map(y => y.n).join("\n"), hint: "Begynn med småordene du er sikker på.", losning: nnLos(l) }; }
    if (t < .45) { const i = r.hel(0, 2), l = x.s.slice(i, i + 3), m = r.trekk(l.flatMap((y, j) => Array.from({ length: nnAnt(y.n) }, (_, k) => [j, k])), Math.min(n, 4)); let ut = l.map((y, j) => { let k = -1; return y.n.replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, a, b) => (k++, m.some(z => z[0] === j && z[1] === k) ? `[${b}]` : a)); }).join(" "); return { type: "merk", sp: `**${x.t}**\n${m.length === 1 ? "Ett ord er" : `${["", "", "To", "Tre", "Fire"][m.length]} ord er`} fortsatt på bokmål. Trykk på ${m.length === 1 ? "det" : "dem"}.`, tekst: ut, hint: "Se etter *jeg, ikke, -et* og andre bokmålsformer.", losning: nnLos(l) }; }
    if (t < .75 && s.n.replace(/\[([^|\]]+)\|[^\]]+\]/g, "$1").split(" ").length <= 11) { const nn = hel(s.n), f = [...s.n.matchAll(/\[[^|\]]+\|([^\]]+)\]([.,?]?)/g)].map(m => m[1] + m[2]); return { type: "bygg", sp: `Skriv på nynorsk: **${s.b}**`, svar: nn.split(" "), ekstra: r.trekk(ulikt(f), Math.min(3, 13 - nn.split(" ").length)), skille: " ", hint: "Noen av brikkene er på bokmål.", losning: nnLos([s]) }; }
    const i = r.hel(0, nnAnt(s.n) - 1); return { type: "tekst", sp: "Ett ord er på bokmål. Skriv setningen på nynorsk.", start: nnBytt(s.n, i), svar: hel(s.n), noye: true, hint: "Resten av setningen er riktig nynorsk.", losning: nnLos([s]) };
  })
});;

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
  id: "s10-eksamen", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Klar for eksamen", ikon: "1 2 3", om: "Velg oppgave, planlegg og bruk tida godt.",
  forklar: () => [
    { t: "En skriveprøve handler ikke bare om å skrive. Den handler om å **svare på bestillingen**. Les alle oppgavene før du velger.", f: bokser([["Les", "Hva spør oppgaven egentlig om?", "bla"], ["Velg", "Hvor har jeg mest å si?", "gronn"], ["Planlegg", "Hva skal hvert avsnitt handle om?", "oransje"]]) },
    { t: "**Finn verbet i oppgaven.** Det er bestillingen din: *drøft, tolk, sammenlign, gjør rede for*.", f: F.tabell([["Bestilling", "Det betyr"], ["drøft", "se flere sider"], ["tolk", "forklar hva det kan bety"], ["gjør rede for", "forklar saklig"]]) },
    { t: "**Lag en disposisjon:** ett stikkord for hvert avsnitt. Det tar ti minutter og sparer deg for en time.", f: bokser([["1", "Problemstilling", "bla"], ["2", "For", "gronn"], ["3", "Mot", "rod"], ["4", "Avveiing og svar", "lilla"]], { p: .4 }) },
    { t: "**Del opp tida.** Omtrent en sjettedel til planlegging, to tredeler til skriving og en sjettedel til gjennomlesing er et godt utgangspunkt.", f: F.svg(440, 110, [[20, 67, "oransje"], [87, 266, "bla"], [353, 67, "gronn"]].map(([x, w, f]) => `<rect x="${x}" y="30" width="${w}" height="46" fill="${fv(f)}" stroke="var(--ink)" stroke-width="2.5"/>`).join("") + F.tx(53, 96, "plan", { s: 15 }) + F.tx(220, 96, "skrive", { s: 15 }) + F.tx(386, 96, "lese", { s: 15 })) },
    { t: "**Vanlig feil:** å skrive en fin tekst om *noe annet* enn det oppgaven spør om. Les oppgaven på nytt når du er halvveis. Regler og tid kan variere, så hør med læreren din hva som gjelder.", f: boble("🧐", "Svarer jeg på det de spør om?") }
  ],
  oppgave: (n, r) => eksm(n, r)
});

const S10 = {
  a: ["Innledningen sier hva artikkelen skal svare på", "Hvert avsnitt har ett tema", "Språket er nøytralt og presist", "Jeg oppgir kilder der jeg trenger det", "Avslutningen svarer på spørsmålet"],
  e: ["Jeg begynner med en egen erfaring eller et undrende spørsmål", "Jeg går fra det lille til det store", "Jeg prøver ut flere tanker uten å bestemme fasiten", "Språket har variasjon og bilder", "Slutten vender tilbake til starten"],
  k: ["Emnet er noe hverdagslig", "Jeg overdriver med vilje", "Jeg ler mest av meg selv", "Tonen er muntlig, men setningene er riktige", "Slutten har en vri"],
  t: ["Jeg har en tydelig påstand om hva teksten handler om", "Jeg bruker korte sitater som bevis", "Jeg forklarer hvordan sitatet støtter påstanden", "Jeg skriver om virkemidler og hva de gjør med leseren", "Jeg gjenforteller ikke mer enn nødvendig"],
  i: ["Påstanden min er tydelig med en gang", "Jeg har minst to begrunnelser", "Jeg svarer på et motargument", "Tonen er saklig, og jeg angriper ikke personer", "Jeg slutter med hva jeg vil at leseren skal gjøre"],
  f: ["Jeg begynner nær det viktigste øyeblikket", "Jeg viser mer enn jeg forklarer", "Jeg har få personer og ett sted", "Jeg har et vendepunkt", "Slutten lar leseren tenke videre"],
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
i|Skriv et **leserinnlegg**: Bør kommunen lage flere møteplasser for ungdom?|Vi trenger et sted å være!\\n\\nNår skoledagen er slutt, står vi utenfor butikken. Ikke fordi vi vil handle, men fordi det er lys og varme der.\\n\\nKommunen har fire haller for dem som driver med idrett, og det er bra. Men de som ikke spiller på lag, har ingen steder å gå. En møteplass trenger ikke være dyr. Det holder med et rom, noen stoler og en voksen som har nøkkelen.\\n\\nNoen vil si at ungdom heller bør være hjemme. Men mange har det trangt eller stille hjemme, og vi blir ikke gode på samfunnet ved å sitte alene.\\n\\nÅpne grendehuset to kvelder i uka. Vi stiller gjerne og setter fram stolene.
i|Skriv et **innlegg til skoleavisa** der du prøver å få elevene til å endre en vane.|Legg fra deg ryggsekken, ikke i gangen\\n\\nHver morgen er det kø ved trappa. Grunnen er ikke at vi er mange. Grunnen er at sekkene våre ligger der vi skal gå.\\n\\nFor de fleste er det bare irriterende. For den som bruker rullestol, betyr det at hun må be om hjelp for å komme til timen. Det bør ingen måtte gjøre på sin egen skole.\\n\\nJeg vet at skapene er trange, og at det går fortere å slippe sekken der du står. Men det tar ti sekunder å henge den opp.\\n\\nPrøv i én uke. Heng opp sekken, og se hva som skjer med køen.
f|Skriv en **novelle** med tittelen *Den siste bussen*.|Lyset på skiltet blinket: tre minutter.\\n\\nIben sto med posen mellom føttene. I den lå genseren til Jonas, den han hadde lånt bort i august og aldri spurt etter.\\n\\n– Du rekker det ikke, sa mannen på benken. – Den kjører alltid for tidlig.\\n\\nHun så opp mot blokka. Tredje etasje, andre vindu. Det var mørkt der. Så ble det tent.\\n\\nBussen svingte inn og åpnet dørene. Varmen slo mot henne. Sjåføren ventet med hånda på spaken.\\n\\n– Skal du være med eller ikke?\\n\\nIben så på posen. Så satte hun seg ned på benken igjen og kjente at beina skalv.\\n\\n– Nei, sa hun. – Jeg skal bare levere noe.
f|Skriv en kort **novelle** der en gjenstand blir viktig.|Klokka hadde gått feil siden begravelsen. Elleve minutter for sent, sa mor. Fem over, sa onkel. Ingen stilte den.\\n\\nElias tok den ned fra veggen en søndag mens de andre sov. Den var lettere enn han hadde trodd. På baksiden satt en liten lapp med farfars skrift: *Trekkes opp hver lørdag.*\\n\\nHan fant nøkkelen i skuffen med strikk og gamle batterier. Vred den rundt, én gang, to ganger, til den ikke ville mer.\\n\\nDa mor kom ned, hang klokka på plass. Hun stanset i døra og lyttet.\\n\\n– Den går, sa hun.\\n\\nElias helte melk i glasset. Han så ikke opp.\\n\\n– Nå er det vi som må huske lørdagene, sa han.`).map(x => ({ sp: x[1], eks: x[2].replace(/\\n/g, "\n").replace(/^# /, ""), ty: x[0], sjekk: S10[x[0]] }));
ferdighet({
  id: "s10-skriv", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Skriv: velg sjanger", ikon: "¶¶", om: "Artikkel, essay, kåseri, tolkning, innlegg og novelle.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Nå er du skribenten. Se først på **bestillingen**: Hvilken sjanger er det, og hva krever den?", f: bokser([["Artikkel", "forklar", "bla"], ["Essay", "undre deg", "lilla"], ["Kåseri", "få leseren til å smile", "oransje"], ["Tolkning", "påstand, bevis, forklaring", "gronn"]], { p: .4 }) },
    { t: "Lag en **disposisjon** med ett stikkord for hvert avsnitt før du skriver.", f: F.brikker(["start", "midt", "midt", "slutt"], { farger: ["bla", "gronn", "gronn", "oransje"], s: 22 }) },
    { t: "Skriv **førsteutkastet** uten å stoppe for hver feil. Flikk på setningene etterpå.", f: linjer([[X("Jeg sitter der og det er fint.", "Når jeg sitter der, blir tankene roligere.")]]) },
    { t: "Les høyt til slutt, og gå gjennom **sjekklista** punkt for punkt. Du er din egen redaktør.", f: boble("🧑🏽‍💻", "Ett punkt om gangen.") }
  ],
  oppgave: (n, r) => frig(r, n, FRI10, KRAV10)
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
  par: (r, n, l, o) => { const m = []; r.bland(l.filter(y => y.ord && !/^å /.test(y.ord) && !(o.ikkePar || []).includes(rettOrd(y.s)) && y.ord !== rettOrd(y.s))).forEach(y => { if (m.length < 4 && !m.some(z => z.ord === y.ord || rettOrd(z.s) === rettOrd(y.s))) m.push(y); }); return m.length < 3 ? SM.velg(r, n, l, o) : { type: "par", sp: o.par, par: m.map(x => [x.ord, lav(x)]), hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell(m.map(x => [x.ord, `{gronn:${lav(x)}}`]), { topp: false }) } }; }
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
  finn: (r, n, l, N, o) => { const x = r.av(l), f = r.trekk(l.filter(y => y.k !== x.k), 3); return V(`Hva er **${o.en[x.k]}**?`, x.t, f.map(y => y.t), x.hvorfor, { hint: o.hint, hvis: Object.fromEntries(f.map(y => [y.t, `Dette er **${o.en[y.k]}**. ${y.hvorfor}`])) }); },
  alle: (r, n, l, N, o) => { const x = r.av(l), a = r.trekk(l.filter(y => y.k === x.k), r.hel(2, 3)), f = r.trekk(l.filter(y => y.k !== x.k), 5 - a.length); return { type: "flervalg", sp: `Velg alle som er **${o.en[x.k]}**.`, riktige: a.map(y => y.t), feil: f.map(y => y.t), hint: o.hint, losning: [...a, ...f].map(y => gLos(y, N)) }; },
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
  mangler: (r, n, x, N, l, o) => { const k = r.hel(0, N.length - 1), y = r.trekk(l.filter(z => z !== x), 2); return V("Hva passer **best** på den tomme plassen?", x[k + 1], ulikt([y[0][k + 1], n > 2 ? y[1][k + 1] : undefined, o.fremmed ? x[N.length + 1] : y[1][(k + 1) % N.length + 1]].filter(z => z), x[k + 1]), { t: `Plassen er til ${N[k].toLowerCase()}. Hele teksten:`, f: visDeler(x, N) }, { fig: bokser(N.map((a, i) => [n > 3 ? `Del ${i + 1}` : a, i === k ? "…" : x[i + 1], i === k ? "graa" : FARG[i % 6]]), { p: .1 }), hint: n > 3 ? "Hva gjør delen før, og hva gjør delen etter?" : "Se på navnet på delen, og på hva teksten handler om." }); },
  rekke: (r, n, x, N, l, o) => ({ type: "rekke", sp: o.rekkefolge || `Sett delene i ${o.tekst} i en god rekkefølge.`, svar: x.slice(1, N.length + 1), hint: o.hint, losning: { t: "Slik henger teksten sammen:", f: visDeler(x, N) } }),
  fremmed: (r, n, x, N, l, o) => { const b = x.slice(1, N.length + 1), i = r.hel(1, b.length - 1), s = o.fremmed ? x[N.length + 1] : r.av(l.filter(z => z !== x))[r.hel(2, N.length)]; b.splice(i, 0, s); return { type: "merk", sp: `Én setning hører ikke hjemme i ${o.tekst}. Trykk på den.`, biter: b, svar: [i], hint: "Les hele teksten først. Hva bryter med emnet eller tonen?", losning: { t: `**${s}** passer ikke her. Uten den blir teksten slik:`, f: visDeler(x, N) } }; },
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
  rett: (r, n, l) => { const x = r.av(l), s = steder(x.nn).map((_, i) => i), v = r.trekk(s, n > 4 ? Math.min(3, s.length) : Math.min(2, s.length)); return { type: "tekst", sp: `Rett setningen så alt blir nynorsk. ${stor(tallord(v.length))} steder er feil.`, start: medFeil(x.nn, v), svar: hel(x.nn), noye: true, hint: "Se etter bokmålsord og bokmålsendelser.", losning: setLos(x) }; },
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
const alleNr = x => x.st.map((_, i) => i), i4 = (r, l, a) => r.trekk(l, Math.min(a, l.length)).sort((p, q) => p - q);
const AVM = {
  fyll: (r, n, x, K, o) => { const v = i4(r, alleNr(x), 6); return { type: "fyll", sp: `Velg det som er riktig.\n**${x.tit}**`, tekst: avinn(x.tx, v, (a, b) => `[${a}|${b}]`), hint: o.hint, losning: avlos(v.map(i => x.st[i]), K) }; },
  merk: (r, n, x, K, o) => { const v = i4(r, alleNr(x).filter(i => !/ /.test(x.st[i][1])), n > 4 ? 4 : r.hel(2, 3)); return { type: "merk", sp: `Teksten har **${tallord(v.length)} feil** (${o.hva}). Trykk på dem.\n**${x.tit}**`, tekst: avinn(x.tx, v, (a, b) => `[${b}]`), hint: o.hint, losning: avlos(v.map(i => x.st[i]), K) }; },
  tell: (r, n, x, K, o) => { const v = i4(r, alleNr(x), r.hel(1, 5)); return { type: "tall", sp: `Hvor mange feil er det i teksten? Se etter **${o.hva}**.`, fig: bokser([[x.tit, avinn(x.tx, v), "graa"]]), svar: v.length, hint: `Det er mellom én og fem. ${o.hint}`, losning: avlos(v.map(i => x.st[i]), K) }; },
  rett: (r, n, x, K, o) => { const s = avset(x), l = s.map((y, i) => avst(y).length > 1 ? y : s[i + 1] ? `${y} ${s[i + 1]}` : "").filter(y => y && avst(y).length > 1 && avst(y).length < 5 && avinn(y, []).length < 150), y = r.av(l), st = avst(y), v = i4(r, st.map((_, i) => i), n > 4 ? 3 : 2); return { type: "tekst", sp: `${stor(tallord(v.length))} steder er feil. Rett teksten.`, start: avinn(y, v), svar: avinn(y, []), noye: true, haand: false, ...(o.tegn ? { tegn: o.tegn } : {}), hint: o.hint, losning: avlos(v.map(i => st[i]), K) }; },
  setning: (r, n, x, K, o) => { const s = avset(x), v = i4(r, s.map((_, i) => i).filter(i => avst(s[i]).length), n > 4 ? 3 : 2); return { type: "merk", sp: `**${stor(tallord(v.length))} setninger** har feil (${o.hva}). Trykk på dem.\n**${x.tit}**`, biter: s.map((y, i) => avinn(y, v.includes(i) ? [r.hel(0, avst(y).length - 1)] : [])), svar: v, hint: o.hint, losning: avlos(v.flatMap(i => avst(s[i])), K) }; },
  regel: (r, n, x, K) => { const s = r.av(x.st.filter(y => K[y[2]])), a = Object.keys(K).filter(k => k !== s[2]); return V(`I teksten **${x.tit}** skal det stå *${s[0]}*, ikke *${s[1]}*. Hvorfor?`, K[s[2]], r.trekk(a, 2).map(k => K[k]), avlos([s], K), { fig: bokser([["", avinn(x.tx, [], a => a), "graa"]]), hint: "Finn stedet i teksten, og se på ordene rundt." }); }
};
const avm = (bank, K, o, ...slag) => slag.map(s => (r, n) => AVM[s](r, n, r.av(bank), K, o));
// Korte tekster med spørsmål, fra lett til vanskelig: «== Tittel», teksten, «? spørsmål|riktig|feil|feil|forklaring»
const pasb = t => t.trim().split(/^== /m).filter(Boolean).map(b => { const l = b.trim().split("\n"); return { tit: l[0], tx: l.slice(1).filter(x => !x.startsWith("? ")).join("\n").trim(), q: l.filter(x => x.startsWith("? ")).map(x => x.slice(2).split("|").map(y => y.replace(/\\n/g, "\n"))) }; });
const pasm = (bank, hint) => (r, n) => { const x = r.av(bank), m = n > 4 ? x.q.slice(1) : x.q.slice(0, -1); return { passasje: { tittel: x.tit, tekst: x.tx }, deler: r.trekk(m, 2).map(q => V(q[0], q[1], q.slice(2, -1), q[q.length - 1], { hint })) }; };
const G5 = x => [, x, x, x, x, x];                                                     // samme måter å spørre på i alle gradene
/* ==================== Tekst og argumentasjon ==================== */
/* ---------- Bruke kilder ---------- */
const KIHN = ["Hvem står bak?", "Hvor gammel er den?", "Hva vil avsenderen oppnå?", "Kan det kontrolleres?"], KIH = gbank(`
Nettsiden har ikke noe navn, og du finner ingen kontaktinformasjon.|0|Når avsenderen er ukjent, vet du ikke om vedkommende har greie på emnet.
Artikkelen om mobilbruk ble skrevet i 2009.|1|På et område som endrer seg fort, kan gamle opplysninger være helt utdaterte.
Teksten om hvor sunt vannet er, er laget av firmaet som selger det.|2|Den som tjener på at du tror noe, kan velge bort det som taler imot.
«Forskning viser at alle lærer best om natta», står det, men ikke hvilken forskning.|3|Uten en henvisning kan du ikke finne ut om det stemmer.
Rapporten er skrevet av tre forskere ved et universitet, med navn og e-post.|0|Her vet du hvem som svarer for innholdet, og at de har faglig bakgrunn.
Tallene i tabellen er fra i fjor, og det står når siden sist ble oppdatert.|1|Datoen gjør at du kan vurdere om tallene fortsatt gjelder.
Kampanjesiden vil ha deg til å skrive under på et opprop.|2|Avsenderen vil påvirke deg. Det er lov, men du må vite om det når du leser.
Artikkelen har en liste over undersøkelsene den bygger på.|3|Du kan slå opp undersøkelsene og se om de er riktig gjengitt.
# 2
Innlegget er signert av en lege, men det handler om hvordan man bygger bruer.|0|Du må se om avsenderen har greie på *akkurat dette* emnet.
Det står *for to år siden*, men siden mangler dato.|1|Uten dato vet du ikke hvilket år det er snakk om.
En influenser skryter av en krem og har fått betalt for det.|2|Betalingen gir en grunn til å framheve det gode og tie om resten.
To uavhengige aviser har de samme tallene og oppgir hvor de er fra.|3|Når flere uavhengige kilder sier det samme, og du kan sjekke dem, er det tryggere.
Alle kan redigere artikkelen, og de fleste som skriver der, bruker et kallenavn.|0|Åpne oppslagsverk kan være gode, men du bør gå videre til kildene nederst i artikkelen.
Læreboka har kart fra før landet ble delt i to.|1|Boka kan være grundig, men kartet er ikke lenger riktig.
Partiets nettside forklarer hvorfor partiet har rett.|2|Siden er god hvis du vil vite hva partiet mener, men ikke som nøytral oversikt.
Praterobotens svar høres sikkert ut, men viser ikke hvor opplysningene er fra.|3|En praterobot kan finne på ting som virker riktige. Du må finne opplysningen igjen i en kilde du kan sjekke.
# 3
Bildet har spredt seg, men ingen vet hvem som har tatt det.|0|Uten en kjent opphavsperson kan bildet være tatt i en helt annen sammenheng.
Videoen viser en storm, men er lagt ut på nytt mange år etter at den ble filmet.|1|Et ekte opptak kan likevel gi et galt inntrykk når tidspunktet mangler.
Undersøkelsen om sjokolade er betalt av en sjokoladefabrikk.|2|Undersøkelsen kan være riktig, men leseren har krav på å vite hvem som betalte.
Teksten siterer en ekspert som ingen andre kilder kjenner til.|3|Finner du ikke igjen eksperten noe annet sted, kan sitatet være oppdiktet.`);
const kih = b => (r, n) => gmaskin(r, n, KIH, KIHN, { sp: t => `Hvilket **spørsmål om kilden** gjelder dette?\n*${t}*`, en: ["et poeng om hvem avsenderen er", "et poeng om hvor gammel kilden er", "et poeng om hva avsenderen vil oppnå", "et poeng om innholdet kan kontrolleres"], sort: "Hvilket spørsmål om kilden gjelder det?", hint: "Handler det om *hvem, når, hvorfor* eller *om det kan sjekkes*?", bare: G5(b) });
const KIT = gbank(`
Vann koker ved 100 grader ved havoverflaten.|1|Dette er allment kjent. Da trenger du ingen kilde.
38 prosent av tiåringene leser i fritida hver dag.|0|Tall fra en undersøkelse må alltid ha kilde.
Norge har grense mot Sverige.|1|Dette vet alle, og ingen er uenig.
Forfatteren sa i et intervju at hun hatet slutten på sin egen bok.|0|Når du gjengir hva noen har sagt, må du vise hvor de sa det.
Jeg synes at diktet virker trist.|1|Dette er din egen mening. Da er du selv kilden.
Forskere har funnet at korte pauser gir bedre konsentrasjon.|0|Når du viser til forskning, må leseren kunne finne den.
# 2
Det er tolv måneder i et år.|1|Dette er allment kjent.
Kommunen brukte 14 millioner kroner på snørydding i vinter.|0|Et bestemt beløp må kunne kontrolleres.
Grafen viser hvordan temperaturen har endret seg siden 1900.|0|Også bilder, kart og grafer som andre har laget, skal ha kilde.
I min klasse er vi 24 elever.|1|Dette har du telt selv.
En kritiker kalte filmen *tidenes kjedeligste to timer*.|0|Et sitat må ha både hermetegn og kilde.
Vinteren er kaldere enn sommeren i Norge.|1|Dette er allment kjent.
# 3
Ideen om at vi leser med hele kroppen, er hentet fra en artikkel, men setningen er din egen.|0|Ideen er andres selv om ordene er dine. Da må du også oppgi kilden.
Derfor mener jeg at skolen bør begynne senere.|1|Dette er konklusjonen din. Den bygger du selv.`);
const kit = b => (r, n) => gmaskin(r, n, KIT, ["Trenger kilde", "Trenger ikke kilde"], { sp: t => `Du skriver en fagartikkel. Trenger setningen en **kilde**?\n*${t}*`, en: ["noe som trenger kilde", "noe som ikke trenger kilde"], sort: "Trenger setningen en kilde?", hint: "Er det allment kjent, din egen mening eller noe du har fra andre?", bare: G5(b) });
// Primær og sekundær: problemstilling | primærkilde | sekundærkilde | hvorfor
const KIP = R(`
Hvordan opplevde barn krigen på 1940-tallet?|En dagbok skrevet av en tolvåring i 1943|En lærebok om andre verdenskrig|Dagboka er skrevet av et barn mens krigen pågikk. Læreboka bygger på slike kilder.
Hvordan ser reklame for biler ut i dag?|Fem bilreklamer fra i år|En artikkel om bilreklame|Problemstillingen handler om reklamene, så de er primærkilden. Artikkelen er en annens tolkning av dem.
Hva mente statsministeren om saken?|Et opptak av talen til statsministeren|En kommentar om talen i en avis|I opptaket hører du ordene direkte. Kommentaren gir en annens syn på dem.
Hvilke virkemidler bruker forfatteren i novellen?|Novellen|En anmeldelse av novellen|Du skal undersøke novellen selv. Anmeldelsen kan gi deg ideer, men den er en tolkning.
Hvordan var været på Røros i januar 1950?|Målingene fra værstasjonen på Røros|En bok om norske vintre|Målingene ble gjort der og da. Boka har brukt slike målinger.
Hva tenker elever på skolen vår om lekser?|En spørreundersøkelse du gjør på skolen|En avisartikkel om lekser|Du samler inn svarene selv, rett fra elevene det gjelder.
Hvordan levde fiskere i Lofoten rundt 1900?|Et brev fra en fisker til familien i 1901|En dokumentarserie laget i 2015|Brevet er fra tida og fra en som var der. Serien er laget lenge etterpå.
Hvordan ble byen planlagt etter brannen?|Bykartet som ble tegnet etter brannen|En vandreguide for turister|Kartet er fra planleggingen selv. Guiden forteller videre det andre har funnet ut.`);
const kip = (r, n) => { const x = r.av(KIP), y = r.av(KIP.filter(z => z !== x)), los = { t: x[3], f: F.tabell([["Primærkilde", x[1]], ["Sekundærkilde", x[2]]], { topp: false }) }; if (n > 2 && r.sjanse(.4)) { const m = r.trekk(KIP, 3); return { type: "sorter", sp: "Er kilden **primær** eller **sekundær** når du skal svare på spørsmålet i parentesen?", kurver: ["Primærkilde", "Sekundærkilde"], ting: m.flatMap(z => [[`${z[1]} (${z[0]})`, 0], [`${z[2]} (${z[0]})`, 1]]), hint: "Er kilden fra det du undersøker, eller handler den *om* det?", losning: m.map(z => ({ t: z[3] })) }; } const k = r.hel(0, 1); return V(`Problemstilling: *${x[0]}*\nHva er en **${k ? "sekundærkilde" : "primærkilde"}** her?`, x[k + 1], [x[2 - k], y[k + 1]], los, { hvis: { [y[k + 1]]: "Denne kilden handler om noe annet." }, hint: k ? "En sekundærkilde handler *om* det du undersøker." : "En primærkilde kommer rett fra det du undersøker." }); };
// Fra kilde til egen tekst: original | henvisning | riktig sitat | med egne ord | avskrift uten kilde | forvrengt
const KIO = R(`
Mange unge sover for lite. De som sover minst, har også mest fravær.|Lind, 2021|Lind (2021) skriver at «de som sover minst, har også mest fravær».|Det er en sammenheng mellom lite søvn og høyt fravær blant unge (Lind, 2021).|De som sover minst, har også mest fravær.|Ifølge Lind (2021) skulker unge fordi de er late.
Sosiale medier gjør det lettere å holde kontakt, men vanskeligere å være alene.|Amiri, 2022|Amiri (2022) mener at sosiale medier gjør det «vanskeligere å være alene».|Vi holder lettere kontakt på nett, men vi mister litt av evnen til å være for oss selv (Amiri, 2022).|Sosiale medier gjør det lettere å holde kontakt, men vanskeligere å være alene.|Amiri (2022) mener at sosiale medier bør forbys.
Dialektene i byene blir likere hverandre, men de forsvinner ikke.|Sørli, 2020|Sørli (2020) understreker at dialektene i byene «forsvinner ikke».|Selv om bydialektene nærmer seg hverandre, lever de fortsatt (Sørli, 2020).|Dialektene i byene blir likere hverandre, men de forsvinner ikke.|Sørli (2020) skriver at dialektene i byene er i ferd med å dø ut.
Elever som får velge bok selv, leser flere sider enn andre.|Holm, 2019|Holm (2019) fant at elever som velger selv, «leser flere sider enn andre».|Valgfrihet ser ut til å gjøre at elever leser mer (Holm, 2019).|Elever som får velge bok selv, leser flere sider enn andre.|Holm (2019) har bevist at elever hater bøkene læreren velger.
Musikk uten sang forstyrrer de fleste mindre enn musikk med sang.|Berge, 2023|Ifølge Berge (2023) forstyrrer musikk uten sang «de fleste mindre enn musikk med sang».|For de fleste er det lettere å arbeide til musikk uten sang enn til musikk med tekst (Berge, 2023).|Musikk uten sang forstyrrer de fleste mindre enn musikk med sang.|Berge (2023) sier at alle bør høre på musikk når de arbeider.
Humor kan være en måte å si noe alvorlig på uten å skremme leseren.|Nes, 2018|Nes (2018) kaller humor «en måte å si noe alvorlig på».|Humor kan gjøre det lettere å snakke om vanskelige ting (Nes, 2018).|Humor kan være en måte å si noe alvorlig på uten å skremme leseren.|Nes (2018) mener at alvorlige temaer ikke passer sammen med humor.
Den som skriver for hånd, skriver saktere, men husker ofte mer.|Moe, 2020|Moe (2020) skriver at den som skriver for hånd, «husker ofte mer».|Håndskrift tar lengre tid, men kan hjelpe hukommelsen (Moe, 2020).|Den som skriver for hånd, skriver saktere, men husker ofte mer.|Moe (2020) mener at skolene må slutte med datamaskiner.
De fleste konflikter i klasserommet begynner med en misforståelse.|Karim, 2021|Karim (2021) hevder at de fleste konflikter «begynner med en misforståelse».|Mange krangler i skolen kunne vært unngått om vi forsto hverandre bedre (Karim, 2021).|De fleste konflikter i klasserommet begynner med en misforståelse.|Karim (2021) skriver at lærere misforstår alt.`);
const KION = ["Riktig sitat", "Egne ord med kilde", "Avskrift uten kilde", "Kilden er gjengitt feil"], KIOH = ["Ordene er skrevet av nøyaktig, står i hermetegn og har kilde.", "Innholdet er det samme, ordene er elevens egne, og kilden er med.", "Setningen er kopiert ord for ord uten hermetegn og kilde. Det er **plagiat**.", "Kilden er med, men den sier noe annet enn det eleven påstår."];
const kio = (r, n) => {
  const x = r.av(KIO), k = r.hel(0, 3), kilde = bokser([[`Kilden (${x[1]}, laget til oppgaven)`, x[0], "graa"]]), los = { t: KIOH[k], f: bokser(KION.map((a, i) => [a, x[i + 2], ["bla", "gronn", "rod", "oransje"][i]]), { p: .3 }) }, hint = "Sammenlign ord for ord med kilden. Er det likt? Er det hermetegn? Stemmer innholdet?";
  const t = r.tall();
  if (n > 3 && t < .35) return { type: "par", sp: "Slik har fire elever brukt kilden. Hva har de gjort?", fig: kilde, par: KION.map((a, i) => [x[i + 2], a]), hint, losning: { t: "Slik er det:", f: los.f } };
  if (n > 2 && t < .65) return V("Hvilken setning gjengir kilden **med egne ord** på en ryddig måte?", x[3], [x[4], x[5], x[3].replace(/ \([^)]*\)\.$/, ".")], { t: KIOH[1], f: los.f }, { fig: kilde, hint, hvis: { [x[4]]: KIOH[2], [x[5]]: KIOH[3], [x[3].replace(/ \([^)]*\)\.$/, ".")]: "Ordene er elevens egne, men leseren får ikke vite hvor ideen kommer fra." } });
  return V(`En elev skriver:\n*${x[k + 2]}*\nHva har eleven gjort?`, KION[k], ulikt(KION, KION[k]), los, { fig: kilde, valg: KION, hint });
};
// Kildeliste: etternavn, fornavn, år, tittel, utgiver
const KIL = R(`Andersen|Ingrid|2017|Språk i endring|Fjordforlaget\nBakken|Tor|2020|Unge lesere|Bokstavhuset\nChaudhry|Sana|2022|Å skrive seg fri|Fjordforlaget\nDahl|Mari|2015|Dikt i klasserommet|Lampen forlag\nEide|Henrik|2019|Argumenter som virker|Bokstavhuset\nFrøyland|Liv|2021|Retorikk for alle|Lampen forlag\nHassan|Yusuf|2018|To språk, ett hode|Fjordforlaget\nKvamme|Solveig|2016|Nynorsk i byen|Strandforlaget\nMikkelsen|Aslak|2023|Språka i nord|Strandforlaget\nNguyen|Linh|2020|Bilder som snakker|Lampen forlag\nRønning|Per|2014|Kommaets historie|Bokstavhuset\nØvrebø|Anna|2021|Humor og alvor|Strandforlaget\nÅsen|Emil|2019|Hva er en god tekst?|Bokstavhuset`), kil = x => `${x[0]}, ${x[1][0]}. (${x[2]}). *${x[3]}*. ${x[4]}.`.replace("?*.", "?*");
const kiliste = (r, n) => {
  const m = r.trekk(KIL, 4).sort((a, b) => KIL.indexOf(a) - KIL.indexOf(b)), x = r.av(KIL);
  if (n < 4 || r.sjanse(.5)) return { type: "rekke", sp: "Sett kildene i riktig rekkefølge i kildelista. (Bøkene er funnet på.)", svar: m.map(kil), hint: "Kildelista er alfabetisk etter etternavn. Husk at æ, ø og å kommer sist.", losning: "Kildelista skal stå **alfabetisk etter etternavnet**, ikke etter årstall eller tittel." };
  const s = `${x[0]}, ${x[1][0]}. (${x[2]}). *${x[3]}*`, g = [`*${x[3]}*, en bok av ${x[1]} ${x[0]} som jeg lånte på biblioteket`, `*${x[3]}* av ${x[0]}`, `${x[4]}, ${x[2]}. Boka handler om det samme som teksten min`]; return V("Hvilken linje kan stå i en **kildeliste**? (Boka er funnet på.)", kil(x), g, { t: `Etternavn, forbokstav, år, tittel og utgiver, så leseren kan finne boka: ${s} …` }, { hint: "Leseren må få vite hvem, når, hva og hvor." });
};
// Hva gjør du? situasjon | klokt valg | feil | feil | hvorfor
const KIV = R(`
En praterobot gir deg et sitat fra en bok du aldri har hørt om.|Leter opp boka og sjekker at sitatet står der|Bruker sitatet og skriver at du har funnet det i boka|Spør prateroboten om sitatet er ekte, og stoler på svaret|Praterobot-svar kan inneholde bøker og sitater som ikke finnes. Du er ansvarlig for det du skriver.
To kilder oppgir ulike tall for det samme.|Undersøker hvor tallene er fra, og når de er samlet inn|Velger tallet som passer best med det du mener|Regner ut gjennomsnittet av tallene og bruker det|Ulike tall kan skyldes at de er fra ulike år, eller at noe er regnet på ulike måter. Det må du finne ut og gjerne skrive.
Du finner et perfekt bilde til artikkelen på nettet.|Finner ut om bildet er fritt å bruke, og oppgir fotografen|Bruker det, siden bilder som ligger åpent på nettet, er gratis|Beskjærer bildet og endrer fargene, så det blir ditt eget|Fotografen eier bildet. Mange bilder har en lisens som sier hvordan de kan brukes.
Du husker et godt sitat, men ikke helt nøyaktig.|Slår det opp eller gjengir det med egne ord|Skriver det omtrent slik du husker det, med hermetegn rundt|Skriver det uten hermetegn og lar være å si hvem som sa det|Hermetegn lover leseren at ordene er nøyaktige.
En kilde støtter alt du mener, men ingen andre skriver det samme.|Leter etter kilder som er uenige|Bruker bare den ene kilden, siden den er så tydelig|Viser til den flere ganger, så påstanden virker sikrere|Hvis bare én sier det, bør du være ekstra forsiktig. Kilder som er uenige, gjør teksten din sterkere.
Venninnen din har skrevet en god setning om samme tema.|Sier fra hvor du har den fra, eller finner din egen|Kopierer den, siden hun sikkert ikke bryr seg|Bytter ut ett ord, så det ikke lenger er den samme setningen|Også tekster av venner er andres arbeid. Å bytte ett ord gjør ikke setningen til din.
Du har brukt en praterobot til å få ideer til oppgaven.|Følger reglene på skolen og skriver åpent hvordan du har brukt den|Sier ingenting, siden det bare var ideer og ikke hele setninger|Ber den skrive resten også, siden du alt har begynt å bruke den|Åpenhet er en del av å være etterrettelig. Skolen har regler for hva som er lov.
En artikkel er delt av tusenvis av mennesker.|Vurderer avsenderen og kildene likevel|Stoler på den, siden så mange mennesker ikke kan ta feil|Deler den videre først og sjekker den etterpå|At mange deler noe, sier ingenting om det er sant.`);
const kiv = (r, n) => { const x = r.av(KIV); return V(`${x[0]} Hva er klokest?`, x[1], [x[2], x[3]], x[4], { hint: "Hva gjør at leseren kan stole på teksten din?" }); };
ferdighet({
  id: "s10-kilder", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Bruke og vurdere kilder", ikon: "[1]", om: "Hvem sier det, når, hvorfor, og kan det sjekkes?",
  forklar: () => [
    { t: "En kilde er bare så god som svarene på **fire spørsmål**. Still dem hver gang, også når du er enig med kilden.", f: bokser([["Hvem står bak?", "Har de greie på akkurat dette?", "bla"], ["Når?", "Gjelder det fortsatt?", "gronn"], ["Hvorfor?", "Hva vil de oppnå?", "oransje"], ["Kan det sjekkes?", "Viser de hvor de har det fra?", "lilla"]], { p: .5 }) },
    { t: "En **primærkilde** kommer rett fra det du undersøker. En **sekundærkilde** handler *om* det. Hva som er hva, avhenger av problemstillingen.", f: F.tabell([["Hvordan opplevde barn krigen?", ""], ["En dagbok fra 1943", "{gronn:primær}"], ["En lærebok om krigen", "{bla:sekundær}"]]) },
    { t: "Du kan bruke en kilde på to ryddige måter: **sitere** ordrett med hermetegn, eller gjengi **med egne ord**. Begge trenger henvisning. (Kildene i eksemplene er funnet på.)", f: bokser([["Sitat", "Moe (2020) skriver at den som skriver for hånd, «husker ofte mer».", "bla"], ["Egne ord", "Håndskrift kan hjelpe hukommelsen (Moe, 2020).", "gronn"]], { p: .8 }) },
    { t: "**Plagiat** er å gi seg ut for å ha skrevet noe andre har laget. Det hjelper ikke å bytte ut ett ord. Kilder er ikke juks, men å *skjule* dem er det.", f: linjer([[X("Den som skriver for hånd, husker ofte mer.", "Den som skriver for hånd, «husker ofte mer» (Moe, 2020).")]], { s: 17 }) },
    { t: "En **praterobot** er ikke en kilde. Den kan lage bøker og sitater som ikke finnes. Bruk den til ideer hvis skolen tillater det, og finn opplysningene igjen et sted du kan sjekke.", f: bokser([["Spør deg selv", "Finner jeg dette hos en avsender med navn?", "oransje"]]) },
    { t: "**Vanlig feil:** å bare lete etter kilder som er enige med deg. Da får du aldri vite hva som taler imot, og leseren merker det.", f: linjer([[X("Alle vet at …", "Holm (2019) fant at …, mens Lind (2021) mener …")]], { s: 18 }) }
  ],
  oppgave: (n, r) => graderV([[kih(["valg", "sorter"]), kit(["valg", "sorter"]), kio], [kih(["valg", "sorter", "finn"]), kip, kit(["sorter"]), kio], [kio, kip, kih(["finn"]), kiliste, kiv], [kio, kiv, kiliste, kih(["alle"]), kip], [kih(["ute", "alle"]), kio, kiv, kiliste]])(n, r)
});

/* ---------- Saklig debatt og tankefeil ---------- */
const DEBN = ["Personangrep", "Stråmann", "Falskt valg", "Skråplan", "Forhastet slutning", "Flertallet har rett"], DEBF = gbank(`
Du kan ikke mene noe om skolemat, du som knapt kan koke egg.|0|Replikken angriper personen i stedet for argumentet.
Du vil ha færre lekser? Så du vil altså at ingen skal lære noe.|1|Motstanderen får en mening hun ikke har, så den blir lett å angripe.
Enten får vi ny hall, eller så slutter all idrett i bygda.|2|Det finnes mange muligheter mellom disse to.
Får vi lov til å ha mobil i friminuttet, ender det med at ingen noen gang leser en bok igjen.|3|Ett lite skritt blir gjort om til en katastrofe uten at det blir vist hvordan.
Fetteren min røykte og ble nitti år. Røyking er altså ikke farlig.|4|Ett tilfelle er for lite til å si noe om alle.
Alle i klassen er enige med meg, så da stemmer det.|5|At mange mener noe, gjør det ikke sant.
Hør på ham, han stryker jo i matte.|0|Karakteren hans har ingenting med saken å gjøre.
Hun vil ha en bilfri dag. Hun hater tydeligvis alle som kjører bil.|1|Forslaget om én dag blir gjort om til hat.
Hvis du ikke støtter forslaget, bryr du deg ikke om miljøet.|2|Man kan bry seg om miljøet og likevel være uenig i forslaget.
Senker vi stemmeretten til 16 år, blir det snart 10-åringer som styrer landet.|3|Det ene fører ikke nødvendigvis til det andre.
To hunder har bjeffet på meg. Hunder er farlige.|4|To hunder er ikke nok til å dømme alle.
Millioner har kjøpt boka, så den må være god.|5|Salgstall viser at boka er populær, ikke at den er god.
# 2
Det er lett for deg å si, som bor i stort hus.|0|Boligen avgjør ikke om argumentet holder.
Du sier at vi bør spise mindre kjøtt. Skal vi virkelig leve på gress?|1|*Mindre* blir gjort om til *aldri*.
Vi må velge: trygge veier eller god skole.|2|En kommune kan gjøre begge deler.
Lar vi elevene velge én bok selv, vil de snart velge bort hele skolen.|3|Kjeden av hendelser blir påstått, men ikke begrunnet.
Det regnet på begge turene våre. Det regner alltid på turer.|4|To turer er for få til å si *alltid*.
Ingen andre klager på støyen, så det er nok bare du som innbiller deg det.|5|At andre er stille, viser ikke at støyen ikke finnes.
Dette er skrevet av en trettenåring. Vi trenger ikke lese videre.|0|Alderen til skribenten sier ingenting om argumentene.
Han vil ha strengere regler for sparkesykler. Altså vil han forby ungdom å more seg.|1|Regler er ikke det samme som forbud mot moro.
Enten er du med oss, eller så er du mot oss.|2|Man kan være enig i noe og uenig i noe annet.
# 3
Gir vi etter for ett krav, kommer de til å kreve alt.|3|Det mangler en grunn til at det ene skal føre til det andre.
Jeg spurte tre venner, og alle liker den nye logoen. Folk elsker den!|4|Tre venner er ikke *folk*.
Slik har alle gjort det i hundre år, så det må være riktig.|5|At noe er vanlig og gammelt, gjør det ikke riktig.
Hva vet vel en byboer om rovdyr?|0|Bostedet blir brukt i stedet for et motargument.
Du kritiserer skoleturen. Så du mener at lærerne ikke har gjort noe riktig?|1|Kritikk av én ting er gjort om til kritikk av alt.
Hvis vi ikke bygger veien nå, blir den aldri bygd.|2|Det finnes flere muligheter, for eksempel å bygge den senere.
Får én elev levere for sent, kommer ingen til å levere i tide.|3|Ett unntak trenger ikke føre til at alle gjør det samme.`);
const deb = b => (r, n) => gmaskin(r, n, DEBF, DEBN, { sp: t => `Hvilken **tankefeil** er dette?\n*${t}*`, en: ["et personangrep", "en stråmann", "et falskt valg", "et skråplan", "en forhastet slutning", "«flertallet har rett»"], sort: "Hvilken tankefeil er det?", hint: "Går det på personen, på en mening ingen har, på bare to muligheter, på en kjede av følger, på for få eksempler eller på at mange er enige?", bare: G5(b) });
// Påstand | belegg | hjemmel | motargument | tilsvar | et usaklig innslag
const DEAN = ["Påstand", "Belegg", "Hjemmel", "Motargument", "Tilsvar"], DEAB = R(`
skoledagen|Skoledagen på ungdomsskolen bør begynne en time senere.|Mange tenåringer er trøtte i de første timene.|Den som er uthvilt, lærer mer.|Da blir det vanskeligere å rekke trening om ettermiddagen.|Det stemmer, men noen treningstider kan flyttes. Det kan ikke søvnbehovet.|Morgenfugler er noen irriterende mennesker.
gratis buss|Bussen bør være gratis for alle under 18 år.|I dag lar mange være å ta bussen fordi det er dyrt.|Prisen på billetten bør ikke avgjøre hvem som får være med.|Kommunen får inn mindre penger på billettene.|Ja, men færre biler sparer også penger til veier og parkering.|Bussjåføren på linje 4 er alltid sur.
et skolekor|Skolen bør starte et kor.|Over førti elever har sagt at de vil synge.|Skolen bør satse på det elevene har lyst til å gjøre sammen.|Vi har ingen dirigent.|Musikklæreren har sagt ja til å lede koret det første året.|De som ikke liker sang, har dårlig smak.
matsvinn i kantina|Kantina bør la elevene forsyne seg selv.|Vi kastet 30 kilo mat på én uke i oktober.|Den som bestemmer mengden selv, kaster mindre.|Noen kan komme til å ta mer mat enn de spiser.|Det kan skje, men vi kan begynne med små tallerkener.|Skolemat har vært kjedelig siden steinalderen.
lys på stien|Kommunen må sette opp lys langs Skogstien.|Stien er helt mørk etter klokka fire om vinteren.|Alle skal kunne gå trygt til og fra trening.|Lys kan forstyrre dyrene i skogen.|Derfor foreslår vi lys som slås av klokka elleve.|Hvem er redd for litt mørke, liksom?
flere benker|Det bør komme flere benker i gata.|I dag er det 900 meter mellom de to benkene som finnes.|Eldre må kunne hvile for å komme seg ut.|Benker kan bli tagget ned.|Noen gjør kanskje det, men de andre bydelene har hatt lite av det.|Benker er dessuten det kuleste møbelet som finnes.
en lånehylle|Biblioteket bør låne ut turutstyr.|En familie bruker teltet sitt noen få netter i året.|Vi bør dele ting vi sjelden bruker.|Telt og soveposer kan bli ødelagt.|Det gjelder bøker også, og det har biblioteket regler for.|Folk som eier tre telt, bør skamme seg.
skolehagen|Skolen bør ta vare på skolehagen.|Alle på 8. trinn brukte hagen i naturfag i fjor.|Vi lærer mer når vi får prøve ting i praksis.|Hagen må passes i sommerferien.|Fritidsklubben har tilbudt seg å vanne den.|Rektor hater sikkert grønnsaker.`);
const dea = b => (r, n) => tmaskin(r, n, DEAB, DEAN, { tekst: "argumentasjonen", rekkefolge: "Sett delene i denne rekkefølgen: **påstand, belegg, hjemmel, motargument, tilsvar**.", fremmed: true, hint: "**Påstanden** er det du vil. **Belegget** er opplysningen du bygger på. **Hjemmelen** er regelen som kopler dem sammen.", bare: G5(b) });
// Usaklig replikk | saklig | fortsatt usaklig | svarer ikke på saken | hva var galt
const DEO = R(`
Forslaget ditt er idiotisk!|Jeg er uenig i forslaget fordi det blir dyrt for familiene.|Med all respekt: Bare du kunne kommet på noe så dumt som dette.|Forslag er vanlige i politikken.|Et saklig svar sier *hva* du er uenig i, og *hvorfor*.
Du skjønner jo ingenting om skole.|Jeg ser det annerledes. Elever trenger pauser for å konsentrere seg.|Jeg hører hva du sier, men du har tydeligvis aldri åpnet en bok.|Skolen begynner klokka halv ni.|Hold deg til saken og la personen være i fred.
Alle vet at dette ikke virker.|Erfaringene fra to naboskoler tyder på at dette ikke virker.|Hele verden ler av dette forslaget, og det burde du også gjøre.|Ting kan virke eller ikke virke.|*Alle vet* er ikke et belegg. Vis hva du bygger det på.
Politikerne gir blaffen i ungdom.|Kommunen har lagt ned to av tre ungdomsklubber på fem år.|Politikere er bare opptatt av seg selv og sin egen lønn.|Det finnes mange politikere i landet.|En konkret opplysning er sterkere enn en beskyldning, og den kan sjekkes.
Så du vil at folk skal fryse i hjel?|Jeg forstår at du vil spare strøm, men hvordan sikrer vi at eldre har det varmt?|Jeg respekterer deg, men du er like kald som det forslaget du kommer med.|Vinteren er en kald årstid, og da bruker de fleste av oss mer strøm.|Gjengi motstanderen rettferdig, og still et ekte spørsmål.
Hvis vi tillater dette, går alt i grus.|Jeg frykter at flere vil komme for sent hvis vi tillater dette.|Da kan vi like gjerne stenge skolen.|Vi tillater mange ting i dag.|Si hvilken følge du tror på, og hold den på et nivå du kan begrunne.
Bare gamle folk er mot sosiale medier.|Mange er bekymret for sosiale medier, særlig for søvnen til barn.|Gamle folk burde ikke få bestemme over noe de ikke forstår seg på.|Sosiale medier finnes på mobilen.|Se på innvendingen, ikke på alderen til den som kommer med den.
Dette har vi hørt tusen ganger før.|Argumentet er kjent, men det svarer ikke på hvem som skal betale.|Gjesp, så kjedelig du er.|Tusen er et stort tall.|At et argument er gammelt, gjør det ikke galt. Forklar hva som mangler.`);
const deo = (r, n) => { const x = r.av(DEO); return V(`Hvilket svar er en **saklig** versjon av dette?\n*${x[0]}*`, x[1], [x[2], x[3]], x[4], { hvis: { [x[2]]: "Dette er fortsatt usaklig.", [x[3]]: "Dette er høflig, men det svarer ikke på saken." }, hint: "Et saklig svar handler om saken og har en grunn." }); };
// Tilsvar: motargument | godt tilsvar | viker unna | angriper | hva det gode gjør
const DET = R(`
«Skoleuniform tar fra elevene friheten.»|Det er riktig at vi velger mindre selv. Samtidig slipper mange presset om dyre klær.|Uniformer finnes i mange land. I Storbritannia og Japan er det helt vanlig på skolen.|Du er bare redd for å se lik ut som andre.|Svaret gir motparten rett i noe, og viser så hva som veier tyngre.
«Leksefri skole gjør at elevene lærer mindre.»|Det kan skje hvis vi bare kutter leksene. Derfor foreslår vi en øvingstime på skolen.|Lekser er jo kjedelige.|Det sier bare folk som elsker lekser, og de har sikkert ikke noe annet å gjøre om kvelden.|Svaret tar bekymringen på alvor og løser problemet.
«Et bibliotek trengs ikke når alt finnes på nettet.»|Mye finnes på nettet, men ikke et rolig sted å sitte eller noen som kan hjelpe deg.|Biblioteket har også datamaskiner.|Du har sikkert ikke vært på biblioteket på årevis, så du vet ikke hva du snakker om.|Svaret godtar en del av påstanden og viser hva den overser.
«Vindmøller ødelegger naturen.»|Inngrepene er reelle. Derfor bør vindmøller bygges der det alt er veier og industri.|Vind er gratis, og det blåser nesten hver dag. Derfor lønner det seg å bygge vindmøller.|Du bruker jo strøm selv!|Svaret innrømmer ulempen og foreslår hvordan den kan bli mindre.
«Ungdom er for umodne til å stemme.»|Noen er umodne, men det gjelder i alle aldre. Vi har ingen prøve i modenhet for voksne.|Ungdom går på skole.|Du er for gammel til å mene noe om det.|Svaret prøver regelen på andre og viser at den ikke holder.
«En reparasjonskafé tar kundene fra butikkene.»|Kafeen er bare åpen to timer i uka, så de aller fleste vil fortsatt gå til butikkene.|Kafeer er koselige.|Butikkene tjener nok fra før, og de som eier dem, er noen grådigperer uansett.|Svaret viser med en opplysning at problemet er mindre enn det høres ut som.`);
const det = (r, n) => { const x = r.av(DET); if (n > 3 && r.sjanse(.4)) return { type: "par", sp: "Hvilket tilsvar passer til hvilket motargument?", par: r.trekk(DET, 3).map(y => [y[0], y[1]]), hint: "Et godt tilsvar tar tak i akkurat det motparten sier.", losning: "Et godt tilsvar gir motparten rett i noe, og viser så hva som veier tyngre." }; return V(`Du får dette motargumentet:\n*${x[0]}*\nHvilket **tilsvar** er best?`, x[1], [x[2], x[3]], x[4], { hvis: { [x[2]]: "Dette svarer ikke på motargumentet.", [x[3]]: "Dette angriper personen." }, hint: "Tar svaret motargumentet på alvor?" }); };
ferdighet({
  id: "s10-debatt", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Saklig debatt", ikon: "( ? )", om: "Belegg, hjemmel, tilsvar og tankefeil du bør unngå.",
  forklar: () => [
    { t: "Et argument har tre deler. **Påstanden** er det du mener. **Belegget** er opplysningen du bygger på. **Hjemmelen** er regelen som gjør at belegget støtter påstanden.", f: bokser([["Påstand", "Skoledagen bør begynne senere.", "bla"], ["Belegg", "Mange tenåringer er trøtte i de første timene.", "gronn"], ["Hjemmel", "Den som er uthvilt, lærer mer.", "oransje"]], { p: .7 }) },
    { t: "**Hjemmelen** er ofte usagt. Leter du etter den, finner du gjerne det dere *egentlig* er uenige om.", f: linjer([[["trøtte elever", "gronn", "belegg"], "→", ["uthvilt = lærer mer", "oransje", "usagt regel"], "→", ["begynn senere", "bla", "påstand"]]], { s: 17 }) },
    { t: "Et godt **tilsvar** gjør to ting: Det gir motparten rett i det som stemmer, og viser så hva som veier tyngre. Da stoler leseren på deg.", f: setn([["Det stemmer at …", "gronn", "innrømmelse"], ["Likevel …", "bla", "tilsvar"]]) },
    { t: "**Tankefeil** ser ut som argumenter, men holder ikke. Her er tre du ofte møter.", f: F.tabell([["Tankefeil", "Eksempel"], ["personangrep", "Du kan jo ikke koke egg engang."], ["stråmann", "Så du vil at ingen skal lære noe?"], ["falskt valg", "Enten er du med oss eller mot oss."]]) },
    { t: "Og her er tre til.", f: F.tabell([["Tankefeil", "Eksempel"], ["skråplan", "Da ender det med at ingen leser bøker."], ["forhastet slutning", "To hunder bjeffet. Hunder er farlige."], ["flertallet har rett", "Alle er enige, så det stemmer."]]) },
    { t: "**Vanlig feil:** å tro at du vinner ved å finne en tankefeil hos den andre. Påstanden kan være riktig selv om begrunnelsen er dårlig. Svar på saken likevel.", f: linjer([[X("Det var en stråmann, altså har jeg rett.", "Det er ikke det jeg mener. Jeg foreslår …")]], { s: 17 }) }
  ],
  oppgave: (n, r) => graderV([[deb(["valg"]), dea(["rolle"]), deo], [deb(["valg", "sorter"]), dea(["rolle", "mangler", "par"]), deo, det], [deb(["finn", "sorter", "par"]), dea(["rekke", "sorter", "fremmed"]), det, deo], [deb(["alle", "finn"]), dea(["fremmed", "mangler", "rekke"]), det], [deb(["ute", "alle"]), dea(["mangler", "fremmed"]), det, deb(["par"])]])(n, r)
});
/* ---------- Retorikk ---------- */
const RETN = ["Etos", "Patos", "Logos"], RETA = gbank(`
Jeg har vært trener i femten år, så dette har jeg sett mange ganger.|0|Taleren viser til egen erfaring for at vi skal stole på det hun sier.
Tenk deg at det var lillebroren din som satt der alene.|1|Taleren vekker følelser ved å få oss til å tenke på noen vi er glad i.
Tallene viser at ulykkene er halvert siden fartsgrensen ble senket.|2|Taleren bruker tall og viser en sammenheng.
Som lege møter jeg denne sykdommen hver uke.|0|Yrket gir taleren troverdighet i akkurat denne saken.
Barna sto igjen på kaia og vinket til båten var borte.|1|Bildet skal gjøre oss triste eller berørte.
Hvis alle kaster ett eple mindre i uka, sparer vi over femti epler hver i året.|2|Taleren resonnerer med tall vi kan regne på selv.
Jeg skal være ærlig: Jeg tok feil i fjor, og det har jeg lært av.|0|Den som innrømmer en feil, virker mer til å stole på.
Kjenner dere lukta av nybakt brød? Det er den vi er i ferd med å miste.|1|Sansene og savnet skal få oss til å føle noe.
Veien er tre kilometer kortere, og derfor sparer vi både tid og drivstoff.|2|*Derfor* viser en fornuftig sammenheng.
# 2
Tre uavhengige undersøkelser har kommet til det samme.|2|Undersøkelser er belegg som kan kontrolleres.
Vi har alle kjent på det å ikke bli valgt.|1|Taleren minner oss om en følelse vi har til felles.
Jeg er ikke politiker. Jeg er en av dere som tar bussen hver dag.|0|Taleren bygger tillit ved å vise at hun er en av oss.
Først må vi finne årsaken. Deretter kan vi velge riktig tiltak.|2|Taleren bygger opp et logisk resonnement.
Skal vi virkelig sitte stille og se på at dette skjer?|1|Spørsmålet skal vekke harme eller dårlig samvittighet.
Foreningen vår har arbeidet med dette siden 1985.|0|Lang erfaring skal gi troverdighet.
Hver krone vi bruker på vedlikehold nå, sparer oss for fire kroner om ti år.|2|Regnestykket skal overbevise fornuften.
Mamma pleide å si at et hus uten latter bare er vegger.|1|Et varmt minne vekker følelser.
Jeg har snakket med både dem som er for, og dem som er mot.|0|Taleren viser at hun er rettferdig og har gjort en jobb.
# 3
Husk hvordan det var den vinteren strømmen gikk, og vi hadde hverandre.|1|Minnet om samhold skal vekke varme.
La meg vise dere regnskapet, linje for linje.|2|Taleren legger fram dokumentasjon. (Åpenheten kan også styrke tilliten.)
Dere kjenner meg. Jeg har aldri lovet noe jeg ikke har holdt.|0|Taleren viser til sin egen karakter.
Dette handler ikke om asfalt. Det handler om henne som skal hjem i mørket.|1|En konkret person gjør saken til noe vi føler.
Når prisen går ned, kjøper flere. Når flere kjøper, blir det billigere for alle.|2|Setningene viser årsak og følge i en kjede.
Jeg begynte som lærling her, og jeg vet hva dere står i.|0|Bakgrunnen skal få tilhørerne til å stole på taleren.`);
const reta = b => (r, n) => gmaskin(r, n, RETA, RETN, { sp: t => `Hvilken **appellform** dominerer?\n*${t}*`, en: ["etos", "patos", "logos"], sort: "Hvilken appellform dominerer?", hint: "Skal du stole på *taleren* (etos), *føle* noe (patos) eller følge et *resonnement* (logos)?", bare: G5(b) });
const REVN = ["Anafor", "Kontrast (antitese)", "Metafor", "Bokstavrim (allitterasjon)", "Direkte henvendelse", "Underdrivelse"], REV = gbank(`
Vi vil ha lys. Vi vil ha plass. Vi vil ha fred.|0|Setningene begynner likt. Det gir rytme og trykk.
Lille by, store drømmer.|1|*Lille* og *store* står mot hverandre.
Skolen er en båt, og noen har glemt å tette hullene.|2|Skolen blir kalt en båt uten ordet *som*.
Sunn, sterk og selvstendig – sånn vil vi være.|3|Mange av ordene begynner på *s*.
Du som sitter bakerst: Det er deg jeg snakker til.|4|Taleren vender seg rett til en tilhører.
Det var ikke akkurat varmt da vi badet i januar.|5|Det sies mye svakere enn det var. Leseren skjønner resten.
Noen må si fra. Noen må stå opp. Noen må begynne.|0|*Noen må* kommer igjen først i hver setning.
De har mye penger og lite tid. Vi har lite penger og mye tid.|1|Setningene speiler hverandre med motsatte ord.
Angsten satt på brystet og ville ikke flytte seg.|2|Angsten blir gjort til noe tungt og levende. En metafor som gir liv til ting, kalles også besjeling.
Kalde kvelder krever kakao.|3|Alle ordene begynner på *k*.
Kjære naboer, dere vet hva jeg skal si.|4|Taleren snakker direkte til naboene.
Han var ikke helt fornøyd da huset brant ned.|5|Det er åpenbart en stor underdrivelse.
# 2
Aldri har vi ventet så lenge. Aldri har vi spurt så mange ganger.|0|Begge setningene begynner med *Aldri har vi*.
Vi snakker om framtida, men vi handler som om den ikke fins.|1|Ord og handling blir satt opp mot hverandre.
Hverdagen er et puslespill der noen har tatt med seg kantbitene.|2|Hverdagen blir sammenlignet med et puslespill uten *som*.
Fjord, fjell og friluftsliv for folk flest.|3|*f* går igjen først i ordene.
Og du, statsråd, når tok du sist bussen?|4|Spørsmålet er rettet til én bestemt person.
Å gå over Grønland er en ganske lang tur.|5|*Ganske lang* er langt mindre enn sannheten.
Her lærte jeg å svømme. Her lærte jeg å tape. Her lærte jeg å bli.|0|*Her lærte jeg* bygger en rytme.
Det er lett å rive ned og vanskelig å bygge opp.|1|*Lett* står mot *vanskelig* og *rive ned* mot *bygge opp*.
# 3
Språket er ei elv. Du kan ikke be den om å stå stille.|2|Språket blir kalt ei elv, og bildet blir ført videre.
Bak byens blanke butikkvinduer bor bekymringene.|3|Nesten alle ordene begynner på *b*.
Hør her, alle dere som tror at én stemme ikke teller.|4|Taleren ber en bestemt gruppe lytte.
Hun er ikke direkte dårlig til å løpe, sa treneren om verdensmesteren.|5|Treneren roser ved å si altfor lite.`);
const rev = b => (r, n) => gmaskin(r, n, REV, REVN, { sp: t => `Hvilket **virkemiddel** er tydeligst?\n*${t}*`, en: ["en anafor", "en kontrast", "en metafor", "bokstavrim", "en direkte henvendelse", "en underdrivelse"], sort: "Hvilket virkemiddel er tydeligst?", hint: "Se på hvordan setningene *begynner*, på motsetninger, bilder, like bokstaver, hvem det snakkes til, og hvor sterkt det er sagt.", bare: G5(b) });
// Samme budskap på mange måter: nøytral | anafor | kontrast | metafor | direkte henvendelse
const REM = R(`
Vi trenger flere som leser.|En bok på bussen. En bok på senga. En bok på do.|Vi har tusen skjermer og ingen bøker.|En bok er en dør som får plass i lomma.|Du der, når leste du sist en hel side?
Folk bør kaste mindre mat.|Vi kjøper for mye. Vi lager for mye. Vi kaster for mye.|Søppelbøtta er full, og lommeboka er tom.|Søppelbøtta er en lommebok med hull i.|Hei, du med den halve brødskiva!
Vi må ta vare på havet.|Havet gir oss mat. Havet gir oss luft. Havet gir oss arbeid.|Vi henter fisk og leverer plast.|Havet er kjøkkenhagen vår.|Du som bader her om sommeren, dette gjelder deg.
Flere bør gå til skolen.|Det er sunt å gå. Det er gratis å gå. Det er gøy å gå.|Med bil kommer barna først fram. Til fots kommer de våkne fram.|Skoleveien er dagens første friminutt.|Kjære foreldre, la bilen stå i morgen.
Nye elever må bli tatt imot på en god måte.|Noen må si hei. Noen må vise vei. Noen må flytte seg og gi plass.|Klassen har en vanlig mandag. Den nye har den største dagen i året.|Et hei er en bru.|Du som husker din egen første dag, bruk den nå.
Kommunen bør satse på kultur.|Vi vil synge. Vi vil danse. Vi vil høres.|Bygda har mange veier ut og få grunner til å bli.|Kulturskolen er hjertet i bygda.|Ordfører, vi venter på svar.
Vi må slå av mobilen oftere.|Vi ser ned på bussen. Vi ser ned ved bordet. Vi ser ned når noen snakker til oss.|Vi når hele verden og mister den som sitter ved siden av.|Mobilen er en gjest som aldri går hjem.|Du som leser dette på en skjerm: Hva så du sist gang du så opp?
Det bør bli lettere å be om hjelp.|Det er lov å lure. Det er lov å være usikker. Det er lov å trenge hjelp.|Å tie er lett i dag og tungt i morgen. Å spørre er tungt i dag og lett i morgen.|Et spørsmål er nøkkelen til en låst dør.|Du trenger ikke ha de riktige ordene. Bare begynn.`), REMN = ["Anafor", "Kontrast", "Metafor", "Direkte henvendelse"];
const rem = (r, n) => { const x = r.av(REM), k = r.hel(0, 3), los = { t: `Slik kan *${x[0]}* sies på fire måter:`, f: F.tabell([["Virkemiddel", "Setning"], ...REMN.map((a, i) => [a, x[i + 1]])]) }; if (n > 3 && r.sjanse(.6)) return { type: "par", sp: `Budskapet er: *${x[0]}*\nHvilket virkemiddel er brukt i hver versjon?`, par: REMN.map((a, i) => [x[i + 1], a]), hint: "Finn anaforen først. Den har tre like starter.", losning: los }; return V(`Du vil si *${x[0].replace(/\.$/, "")}* sterkere. Hvilken versjon bruker **${REMN[k].toLowerCase()}**?`, x[k + 1], x.slice(1).filter((_, i) => i !== k), los, { hint: "Hva kjennetegner virkemidlet?" }); };
// Den retoriske situasjonen: situasjon | god åpning | feil | feil | hvorfor
const RES = R(`
Du skal holde tale i konfirmasjonen til søsteren din.|Da jeg var fem, solgte søsteren min meg til naboen for en is.|Undersøkelser viser at søsken krangler tre ganger om dagen.|Jeg krever at noen gjør noe med søskenkrangler nå!|I en festtale er tonen varm. En liten historie skaper kontakt.
Du skal be kommunestyret om penger til en skatepark.|Hver ettermiddag skater førti barn på en parkeringsplass med biler.|Yo, skating er best, det vet alle.|Dere politikere har aldri brydd dere om oss.|Politikerne må forstå problemet raskt, og de må føle seg respektert.
Du skal åpne en minnestund.|Vi er samlet for å minnes Arne, og for å være sammen.|Hei, folkens! Er dere klare?|Statistikken over levealder er interessant.|Stedet og stunden krever ro og verdighet.
Du skal få 8. trinn til å melde seg på elevrådet.|Hvem bestemmer hva som står i automaten? Snart kan det være dere.|Elevrådet er hjemlet i lover og forskrifter.|Elevrådet er sikkert ikke noe for dere.|Begynn med noe tilhørerne bryr seg om.
Du skal overbevise foreldre om en leirskole i utlandet.|Vi vet at dere lurer på to ting: sikkerheten og prisen. La oss begynne der.|Det blir kjempegøy, uten dere!|Alle andre skoler får dra, så det må vi også.|Den som tar bekymringene til mottakeren på alvor, vinner tillit.
Du skal holde innlegg i en debatt rett etter en sterk motstander.|Forrige taler har rett i én ting: Dette haster.|Det forrige taler sa, var bare tull.|Først vil jeg fortelle hva jeg spiste til frokost.|Du griper øyeblikket og bygger på det alle nettopp har hørt.
Du skal takke de frivillige etter en festival.|I natt sto Leila i regnet til klokka tre for at dere andre skulle ha strøm.|Festivalen gikk med 12 340 kroner i overskudd.|Neste år må dere jobbe mer.|En konkret person og handling gjør takken ekte.
Du skal åpne et foredrag om søvn for klassen klokka åtte om morgenen.|Rekk opp hånda hvis du helst ville ha sovet nå.|Søvn defineres som en tilstand av nedsatt bevissthet.|Jeg håper ingen sovner av dette.|Åpningen bruker tid og sted og tar tilhørerne med.`);
const res = (r, n) => { const x = r.av(RES); return V(`${x[0]} Hvilken **åpning** passer best?`, x[1], [x[2], x[3]], { t: `${x[4]} Å treffe riktig tid, sted og tone kalles **kairos**.` }, { hint: "Hvem lytter, hvor er dere, og hva vil du oppnå?" }); };
// Korte taler. tittel | tekst (avsnitt skilt med /) | formål | gale formål (;) | setning og appellform (3 stk: setning=0/1/2, ;) | setning=virkemiddel | begrunnelse
const TALE = R(`
Skogholtet|Jeg vokste opp ved Skogholtet, og jeg har vært speiderleder der i tolv år./I fjor telte elevene ved skolen 41 fuglearter der. Det er flere enn i hele byparken./Nå vil noen gjøre det om til parkeringsplass. Skal barna våre lære navnet på biler i stedet for fugler?/Et skogholt er et bibliotek uten vegger. La det stå.|å få tilhørerne til å verne skogholtet;å fortelle hvordan man teller fugler;å skaffe flere speidere|Jeg vokste opp ved Skogholtet, og jeg har vært speiderleder der i tolv år.=0;I fjor telte elevene ved skolen 41 fuglearter der.=2;Skal barna våre lære navnet på biler i stedet for fugler?=1|Et skogholt er et bibliotek uten vegger.=Metafor
Svømmehallen|Vi har bading på timeplanen. Vi har badetøy i sekken. Vi har ikke vann./Svømmehallen har vært stengt i to år. I den tida har 180 barn gått ut av 4. trinn uten å lære å svømme./Jeg er svømmelærer. Jeg vet hvor fort det kan gå galt ved et badevann./Tenk på det barnet du er mest glad i. Åpne hallen igjen.|å få politikerne til å åpne svømmehallen igjen;å fortelle hva en svømmelærer gjør;å selge badetøy|Svømmehallen har vært stengt i to år. I den tida har 180 barn gått ut av 4. trinn uten å lære å svømme.=2;Jeg er svømmelærer. Jeg vet hvor fort det kan gå galt ved et badevann.=0;Tenk på det barnet du er mest glad i.=1|Vi har bading på timeplanen. Vi har badetøy i sekken. Vi har ikke vann.=Anafor
Til tiende trinn|Kjære tiendeklassinger. For tre år siden kunne dere ikke finne naturfagrommet. I dag finner dere fram til mye mer./Jeg har vært vaktmester her siden dere ble født, så tro meg: Jeg har sett mange kull. Få har mistet så mange votter./Over halvparten av dere skal begynne på en ny skole i en annen kommune. Da blir det dere som er nye./Husk hvordan det var. Vær den som sier hei først.|å gi elevene en varm avskjed og et råd;å be om at vottene blir hentet;å informere om skoleruta|Jeg har vært vaktmester her siden dere ble født, så tro meg.=0;Over halvparten av dere skal begynne på en ny skole i en annen kommune.=2;Husk hvordan det var.=1|Kjære tiendeklassinger.=Direkte henvendelse
Bussen klokka ni|Den siste bussen går klokka 18. Treningen slutter klokka 20. Det er hele problemet./Vi har spurt 212 ungdommer. 140 av dem har droppet en aktivitet fordi de ikke kommer seg hjem./Jeg er selv en av dem. Jeg sluttet i korpset i mars./De som bor i sentrum, har alt. Vi som bor på Nes, har rutetabellen./Gi oss én buss til.|å få satt opp en senere buss;å skaffe nye medlemmer til korpset;å klage på treningstidene|Vi har spurt 212 ungdommer. 140 av dem har droppet en aktivitet.=2;Jeg er selv en av dem. Jeg sluttet i korpset i mars.=0;De som bor i sentrum, har alt. Vi som bor på Nes, har rutetabellen.=1|De som bor i sentrum, har alt. Vi som bor på Nes, har rutetabellen.=Kontrast
Åpning av reparasjonskafeen|Velkommen, både dere og brødristerne deres!/Hver av oss kaster over 20 kilo elektrisk avfall i året. Mye av det kunne ha vært fikset på ti minutter./Jeg var elektriker i førti år. Det vanligste problemet var alltid det samme: en løs ledning./Bestemor sydde lapper på lappene. Hun ville ha grått hvis hun så søppeldynga i dag. La oss gjøre henne stolt.|å få folk til å reparere i stedet for å kaste;å lære bort hvordan strøm virker;å selge nye brødristere|Hver av oss kaster over 20 kilo elektrisk avfall i året.=2;Jeg var elektriker i førti år.=0;Hun ville ha grått hvis hun så søppeldynga i dag.=1|Velkommen, både dere og brødristerne deres!=Direkte henvendelse
For flere språk på skolen|På skolen vår snakker vi 23 språk. På skiltene står det ett./Jeg har oversatt for foreldrene mine siden jeg var åtte, så dette vet jeg noe om. Tenk deg å stå i en gang full av skilt og ikke forstå et eneste ord./Et skilt på fem språk koster like mye som et skilt på ett, for det er bokstaver, ikke bensin./Et ord på ditt eget språk er en åpen dør. La oss åpne noen flere.|å få skolen til å bruke flere språk på skiltene;å skaffe flere oversettere;å få elevene til å slutte å snakke norsk|Et skilt på fem språk koster like mye som et skilt på ett.=2;Jeg har oversatt for foreldrene mine siden jeg var åtte, så dette vet jeg noe om.=0;Tenk deg å stå i en gang full av skilt og ikke forstå et eneste ord.=1|Et ord på ditt eget språk er en åpen dør.=Metafor`).map(([tit, tx, m, a, v]) => ({ tit, tx: tx.replace(/\//g, "\n\n"), m: m.split(";"), a: a.split(";").map(y => y.split("=")), v: v.split("=") }));
const tale = (r, n) => {
  const x = r.av(TALE), app = y => V(`Hvilken appellform dominerer her?\n*${y[0]}*`, RETN[+y[1]], ulikt(RETN, RETN[+y[1]]), { t: ["Dette er **etos**: Taleren viser hvorfor vi kan stole på det som blir sagt.", "Dette er **patos**: Setningen skal vekke følelser.", "Dette er **logos**: Setningen appellerer til fornuften med tall eller sammenheng."][+y[1]] }, { valg: RETN, hint: "Tillit, følelser eller fornuft?" });
  const mal = V("Hva er **formålet** med talen?", stor(x.m[0]), x.m.slice(1).map(stor), `Taleren vil ${x.m[0].replace(/^å /, "")}. Alt i talen peker mot det.`, { hint: "Hva vil taleren at du skal gjøre eller føle etterpå? Se på slutten." });
  const vm = V(`Hvilket virkemiddel er brukt?\n*${x.v[0]}*`, x.v[1], r.trekk(ulikt(["Anafor", "Kontrast", "Metafor", "Direkte henvendelse", "Bokstavrim", "Underdrivelse"], x.v[1], ...(x.v[1] === "Anafor" ? ["Kontrast"] : [])), 3), `Dette er **${x.v[1].toLowerCase()}**.`, { hint: "Se på hvordan setningen er bygd." });
  const par = { type: "par", sp: "Hvilken appellform dominerer i hver setning?", par: x.a.map(y => [y[0], RETN[+y[1]]]), hint: "Finn tallene først. De er ofte logos.", losning: { t: "Slik fordeler de seg:", f: F.tabell([["Appellform", "Setning"], ...x.a.map(y => [RETN[+y[1]], y[0]])]) } };
  return { passasje: { tittel: x.tit, tekst: x.tx }, deler: n < 4 ? [mal, app(r.av(x.a))] : n < 5 ? [app(r.av(x.a)), vm] : [mal, par, vm] };
};
ferdighet({
  id: "s10-retorikk", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Retorikk: etos, patos og logos", ikon: "E P L", om: "Få leseren til å stole på deg, føle og forstå.",
  forklar: () => [
    { t: "**Retorikk** er kunsten å overbevise. Allerede i antikkens Hellas skilte Aristoteles mellom tre måter å gjøre det på. Vi kaller dem **appellformer**.", f: bokser([["Etos", "tillit: Stol på meg.", "bla"], ["Patos", "følelser: Kjenn etter.", "rod"], ["Logos", "fornuft: Tenk etter.", "gronn"]], { p: .7 }) },
    { t: "**Etos** er troverdigheten din. Du bygger den med erfaring, kunnskap, ærlighet og et ryddig språk.", f: setn([["Som lege", "bla", "etos"], "møter jeg dette hver uke."]) },
    { t: "**Patos** vekker følelser med bilder, eksempler og enkeltmennesker. **Logos** bruker tall, årsaker og sammenhenger.", f: linjer([[["Barna sto igjen på kaia og vinket.", "rod", "patos"]], [["Ulykkene er halvert siden 2010.", "gronn", "logos"]]], { p: 1, s: 18 }) },
    { t: "En god tekst **blander** alle tre. Bare patos blir masete. Bare logos blir tørt. Bare etos blir skryt.", f: F.brikker(["etos", "+", "patos", "+", "logos"], { farger: ["bla", "graa", "rod", "graa", "gronn"], s: 23 }) },
    { t: "**Virkemidlene** hjelper til. En **anafor** er når flere setninger på rad begynner likt.", f: linjer([[["Vi vil ha", "rod"], "lys."], [["Vi vil ha", "rod"], "plass."], [["Vi vil ha", "rod"], "fred."]], { p: .8 }) },
    { t: "**Vanlig feil:** å glemme situasjonen. Det som virker i en festtale, virker ikke i en søknad. Å treffe riktig tid, sted og tone kalles **kairos**.", f: bokser([["Hvem lytter?", "", "bla"], ["Hvor og når?", "", "oransje"], ["Hva vil jeg oppnå?", "", "gronn"]], { p: .5 }) }
  ],
  oppgave: (n, r) => graderV([[reta(["valg", "sorter"]), rev(["valg"]), res], [reta(["sorter", "finn", "valg"]), rev(["valg", "sorter"]), rem], [reta(["finn", "sorter"]), rem, rev(["finn", "sorter"]), tale, res], [tale, rev(["alle", "par"]), rem, reta(["alle"])], [tale, tale, rev(["ute", "alle"]), reta(["ute", "alle"]), rem]])(n, r)
});

/* ---------- Velge uttrykksform ---------- */
const DIAN = ["Linjediagram", "Søylediagram", "Sektordiagram", "Kart"], diaF = i => {
  const ramme = F.linje(26, 12, 26, 122, { b: 3 }) + F.linje(26, 122, 214, 122, { b: 3 });
  const inni = [
    () => ramme + A.inn(`<path d="M32 104L66 88l34 8 34-38 34 6 36-42" fill="none" stroke="${fv("rod")}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`, .3),
    () => ramme + [62, 92, 40, 74].map((h, k) => A.inn(`<rect x="${42 + k * 43}" y="${120 - h}" width="28" height="${h}" fill="${fv(["bla", "gronn", "oransje", "lilla"][k])}"/>`, .2 + k * .2)).join(""),
    () => A.inn(`<g stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"><circle cx="120" cy="67" r="54" fill="${fv("bla")}"/><path d="M120 67V13a54 54 0 0 1 51.400 70.700z" fill="${fv("oransje")}"/><path d="M120 67l51.400 16.700a54 54 0 0 1-59 36.700z" fill="${fv("gronn")}"/></g>`, .3),
    () => A.inn(`<path d="M60 116c-22-14-26-40-10-56 8-26 34-44 62-40 24-12 58-4 66 18 18 12 16 36 2 48-4 22-30 36-54 30-20 12-46 12-66 0z" fill="${fv("gronn")}" fill-opacity=".45" stroke="var(--ink)" stroke-width="2"/><path d="M84 28q8 40 34 48t32 40" fill="none" stroke="${fv("bla")}" stroke-width="4"/>`, .3) + [[78, 78], [128, 48], [152, 88]].map(([x, y], k) => A.inn(`<circle cx="${x}" cy="${y}" r="6" fill="${fv("rod")}" stroke="var(--ink)" stroke-width="2"/>`, .8 + k * .3)).join("")
  ];
  return F.svg(236, 134, inni[i](), { alt: DIAN[i], maks: 290 });
};
const DIA = gbank(`
Hvordan antallet elever har endret seg de siste tjue årene|0|Linja viser utvikling over tid.
Hvilken av fem skoler som har flest elever|1|Høyden på søylene gjør det lett å sammenligne.
Hvor stor del av dagen vi bruker på søvn, skole og fritid|2|Sirkelen er hele dagen, og hvert stykke er en del av den.
Hvor i kommunen badeplassene ligger|3|Når det handler om *hvor*, trenger leseren et kart.
Temperaturen fra time til time gjennom ett døgn|0|Linja viser hvordan temperaturen stiger og synker.
Hvor mange bøker hver klasse har lest|1|Du sammenligner klasser. Da passer søyler.
Hvordan skolens penger er fordelt på lønn, bygg og utstyr|2|Pengene er en helhet som er delt opp.
Hvor de ulike dialektene blir brukt|3|Et kart viser områdene med en gang.
# 2
Prisen på strøm måned for måned|0|Måned for måned er utvikling over tid.
Hvor langt fem elever kan hoppe|1|Fem resultater side om side er lette å sammenligne.
Hvor stor andel av elevene som går, sykler og tar buss|2|Andelene blir til sammen alle elevene.
Ruta til en gammel handelsvei|3|En rute må tegnes i et landskap.
Hvordan vekten til en valp øker fra uke til uke|0|Linja viser veksten.
Hvilke fem land som har flest øyer|1|Søylene viser forskjellen mellom landene.
Hvor mye av kloden som er dekket av hav|2|Havet er en del av hele kloden.
Hvor det gikk ras i vinter|3|Leseren vil vite *hvor*.`);
const DIAH = ["utvikling over tid", "forskjeller i størrelse", "deler av en helhet", "hvor noe er"], dia = b => (r, n) => { if (n < 4 && r.sjanse(.4)) { const i = r.hel(0, 3); return V("Hva er denne figuren best til å vise?", stor(DIAH[i]), ulikt(DIAH, DIAH[i]).map(stor), `Et **${DIAN[i].toLowerCase()}** er best til å vise ${DIAH[i]}.`, { fig: diaF(i), hint: "Se på formen. Hva er det første du legger merke til?" }); } return gmaskin(r, n, DIA, DIAN, { sp: t => `Hva passer best til å vise dette?\n*${t}*`, en: ["noe et linjediagram viser best", "noe et søylediagram viser best", "noe et sektordiagram viser best", "noe et kart viser best"], sort: "Hvilken figur passer best?", hint: "Handler det om *tid*, om å *sammenligne*, om *deler av en helhet* eller om *hvor*?", bare: G5(b) }); };
// Begrunnelser
const BEGR = gbank(`
Jeg valgte tegninger fordi leseren må se hvordan hendene skal holdes.|0|Den sier hva leseren trenger, og hvorfor tegning gir det.
Jeg valgte tegninger fordi jeg liker å tegne.|1|Den handler om deg, ikke om leseren eller budskapet.
Jeg valgte lyd fordi stemmen til bestemor sier mer enn ordene gjør på papir.|0|Den forklarer hva lyden legger til.
Jeg valgte lyd fordi det gikk fortest.|1|At det går fort, sier ikke noe om hvorfor det passer.
Jeg brukte svart-hvitt fordi historien handler om noe som er forbi.|0|Fargevalget er koplet til innholdet.
Jeg brukte rødt fordi det er favorittfargen min.|1|En begrunnelse må si hva fargen gjør med leseren.
Jeg laget et kart fordi avstanden mellom gårdene er viktig i saken.|0|Kartet er valgt ut fra hva leseren må forstå.
Jeg la inn et kart fordi det var plass til det.|1|Ledig plass er ikke en grunn.
# 2
Jeg skrev få ord fordi plakaten henger der folk går forbi.|0|Den tar hensyn til hvor og hvordan teksten blir lest.
Jeg skrev få ord fordi jeg ikke kom på flere.|1|Det forklarer hva som skjedde, men ikke hvorfor det er et godt valg.
Jeg lot filmen være stille i ti sekunder så seeren rekker å kjenne på tapet.|0|Stillheten er brukt med vilje for å gi en virkning.
Jeg brukte den nyeste musikken, for den er populær nå.|1|Den sier ikke hva musikken gjør i filmen.
Jeg valgte en podkast fordi målgruppa hører på vei til skolen.|0|Valget er koplet til mottakeren og situasjonen.
Jeg valgte en podkast fordi alle lager det.|1|At noe er vanlig, gjør det ikke til et godt valg her.
# 3
Jeg satte sitatet i stor skrift fordi det rommer hele poenget i saken.|0|Størrelsen er begrunnet med innholdet.
Jeg brukte fem skrifttyper fordi det gir variasjon.|1|Mange skrifttyper gjør siden urolig. Variasjon er ikke et mål i seg selv.
Jeg lot bildet motsi teksten fordi leseren skal begynne å tvile på fortelleren.|0|Virkningen på leseren er gjennomtenkt.
Jeg lot bildet motsi teksten, og det ble litt rart, men kult.|1|Den sier ikke hva leseren skal få ut av det.`);
const begr = b => (r, n) => gmaskin(r, n, BEGR, ["God begrunnelse", "Svak begrunnelse"], { sp: t => `Er dette en god eller en svak **begrunnelse** for valget?\n*${t}*`, en: ["en god begrunnelse", "en svak begrunnelse"], sort: "God eller svak begrunnelse?", hint: "Sier den hva valget gjør for *leseren* eller *budskapet*?", bare: G5(b) });
// oppdrag | uttrykksform | begrunnelse | svak begrunnelse | feil form | feil form
const UTV = R(`
Lære besteforeldre å bruke en bankapp|Skjermbilder med nummererte steg|De kan følge bildene i sitt eget tempo og gå tilbake.|Skjermbilder er raske å lage, og du slipper å skrive så mye.|En podkast om hvordan banker virker|En plakat med navnet på appen
Vise hvordan det kjennes å være redd for å snakke foran klassen|En kort film med lyd av hjertebank|Lyden og bildet lar seeren oppleve det innenfra.|Film er mer moderne enn tekst, og de fleste liker film.|Et søylediagram over hvor mange som er redde|En tabell med råd til dem som skal snakke
Forklare hvorfor månen har faser|En animasjon med sola, jorda og månen|Seeren må se hvordan de beveger seg i forhold til hverandre.|Animasjoner har fine farger, og det er gøy å lage dem.|Et stort foto av en fullmåne|Et leserinnlegg om romfart
Få politikerne til å rette opp en farlig vei|Et brev med kart og bilder av svingen|Brevet gir argumentene, og bildene viser at faren er ekte.|Et brev virker høflig, og politikere er vant til å lese.|Et kåseri om å ha dårlig tid|En sang om å kjøre forsiktig
Ta vare på historiene til de eldste i bygda|Lydopptak med korte tekster til|Dialekten, pausene og latteren blir borte når alt skrives ned.|Lydopptak tar liten plass, og de er lette å dele med andre.|Et sektordiagram over alderen i bygda|En plakat med bilder av de eldste
Vise hvordan skolegården kan bli finere|Før-og-etter-tegninger med korte forklaringer|Da ser leseren forskjellen med en gang, og teksten sier hvorfor.|Tegninger pynter opp og gjør at arbeidet ser ferdig ut.|Et essay om å være ute|Et lydopptak fra et friminutt
Få folk til å kildesortere i kantina|Skilt med tegninger rett over bøttene|Folk bestemmer seg i det øyeblikket de skal kaste.|Skilt er billige, og de varer lenge hvis de henger inne.|En lang artikkel på nettsiden til skolen|Et foredrag om avfall på siste skoledag
Fortelle om en flukt uten å vise ansikter|En tegneserie med gjenstander og steder|Tegningene verner dem det gjelder, og leseren kan leve seg inn.|Tegneserier er gøy å lese, og det er lite tekst i dem.|Pressebilder av familien på reisen|En liste med navnene på alle som flyktet`);
const utv = (r, n) => {
  const x = r.av(UTV), y = r.av(UTV.filter(z => z !== x)), los = { t: `**${x[1]}.** ${x[2]}`, f: bokser([["Oppdrag", x[0], "graa"], ["Uttrykksform", x[1], "bla"], ["Begrunnelse", x[2], "gronn"]], { p: .5 }) };
  if (n > 3 && r.sjanse(.35)) { const m = r.trekk(UTV, 3); return { type: "par", sp: "Hvilken begrunnelse hører til hvilket valg?", par: m.map(z => [`${z[1]} (${lav1(z[0])})`, z[2]]), hint: "Se etter hva leseren trenger i hvert oppdrag.", losning: m.map(z => ({ t: `**${z[1]}:** ${z[2]}` })) }; }
  if (n > 2 && r.sjanse(.6)) return V(`Oppdrag: *${x[0]}.*\nDu velger **${lav1(x[1])}**. Hvilken begrunnelse er best?`, x[2], [x[3], y[2]], los, { hvis: { [x[3]]: "Den sier ikke hva leseren får ut av valget.", [y[2]]: "Den er god, men passer ikke til dette oppdraget." }, hint: "Hva gjør uttrykksformen for leseren?" });
  return V(`Oppdrag: *${x[0]}.*\nHvilken uttrykksform passer best?`, x[1], [x[4], x[5]], los, { hint: "Må mottakeren *se*, *høre*, *føle* eller *følge steg*?" });
}, lav1 = s => s[0].toLowerCase() + s.slice(1);
// Skisser av en side. 0 ryddig, 1 alt like stort, 2 for tett, 3 ting som hører sammen, står langt fra hverandre, 4 skjeve kanter
const LAYH = ["Tydelig blikkfang, luft og rette kanter", "Alt er like stort, så ingenting er viktigst", "Det er for tett, og øyet får ingen pause", "Bildet og bildeteksten står langt fra hverandre", "Elementene følger ingen felles kant"];
const layS = (k, x0, b) => { const q = b / 100, o = (x, y, w, h, f, a = 1) => `<rect x="${x0 + x * q}" y="${4 + y * q}" width="${w * q}" height="${h * q}" rx="1.500" fill="${f}" fill-opacity="${a}"/>`, bi = (x, y, w, h) => o(x, y, w, h, fv("bla"), .75) + `<path d="M${x0 + (x + w * .12) * q} ${4 + (y + h * .85) * q}l${w * .28 * q} ${-h * .5 * q} ${w * .2 * q} ${h * .25 * q} ${w * .14 * q} ${-h * .15 * q} ${w * .16 * q} ${h * .4 * q}z" fill="var(--kort)" fill-opacity=".8"/>`, l = (x, y, w, h = 3) => o(x, y, w, h, "var(--ink)", .55), t = (x, y, w, h) => o(x, y, w, h, fv("rod")), c = (x, y, w) => o(x, y, w, 3, fv("oransje"));
  const inn = [() => t(10, 10, 80, 12) + bi(10, 28, 80, 46) + c(10, 78, 44) + [92, 99, 106, 113].map(y => l(10, y, 80)).join(""),
    () => [0, 1, 2, 3].map(i => [0, 1].map(j => (i + j) % 2 ? bi(10 + j * 42, 10 + i * 30, 38, 24) : t(10 + j * 42, 10 + i * 30, 38, 24)).join("")).join(""),
    () => t(2, 2, 96, 12) + bi(2, 15, 47, 34) + bi(50, 15, 48, 34) + Array.from({ length: 13 }, (_, i) => l(2, 51 + i * 5.900, 47, 4) + l(50, 51 + i * 5.900, 48, 4)).join(""),
    () => t(10, 10, 80, 12) + bi(10, 28, 80, 40) + [76, 83, 90, 97, 104].map(y => l(10, y, 80)).join("") + c(46, 120, 44),
    () => t(22, 8, 60, 12) + bi(4, 26, 66, 38) + c(34, 69, 44) + [[18, 82, 70], [6, 89, 76], [28, 96, 66], [12, 103, 60], [24, 110, 70]].map(a => l(...a)).join("")][k]();
  return `<rect x="${x0}" y="4" width="${b}" height="${128 * q}" rx="3" fill="var(--kort)" stroke="var(--ink)" stroke-width="2"/>` + inn; };
const layF = l => F.svg(l.length * 124 - 12, 172, l.map((k, i) => layS(k, 4 + i * 124, 104) + F.tx(56 + i * 124, 162, "ABC"[i], { s: 18 })).join(""), { alt: "Skisser av sider. Rødt er tittel, blått er bilde, oransje er bildetekst, og grått er tekst.", maks: l.length > 1 ? 440 : 190 });
const lay = (r, n) => {
  const nokkel = "Rødt er tittel, blått bilde, oransje bildetekst og grått brødtekst.";
  if (n < 3 || r.sjanse(.4)) { const l = r.bland([0, ...r.trekk([1, 2, 3, 4], 2)]), i = l.indexOf(0); return V(`Hvilken skisse har **best layout**?\n${nokkel}`, "Skisse " + "ABC"[i], [0, 1, 2].filter(j => j !== i).map(j => "Skisse " + "ABC"[j]), l.map((k, j) => ({ t: `**${"ABC"[j]}:** ${LAYH[k]}.` })), { fig: layF(l), valg: ["Skisse A", "Skisse B", "Skisse C"], hint: "Hvor havner øyet først? Er det luft og rette kanter?" }); }
  if (r.sjanse(.5)) { const l = r.trekk([1, 2, 3, 4], 3), i = r.hel(0, 2); return V(`I hvilken skisse er dette problemet?\n*${LAYH[l[i]]}.*\n${nokkel}`, "Skisse " + "ABC"[i], [0, 1, 2].filter(j => j !== i).map(j => "Skisse " + "ABC"[j]), l.map((k, j) => ({ t: `**${"ABC"[j]}:** ${LAYH[k]}.` })), { fig: layF(l), valg: ["Skisse A", "Skisse B", "Skisse C"], hint: "Se på størrelse, luft, avstand og kanter." }); }
  const l = r.trekk([1, 2, 3, 4], 3); return { type: "par", sp: `Hva er problemet med hver skisse?\n${nokkel}`, fig: layF(l), par: l.map((k, j) => ["Skisse " + "ABC"[j], LAYH[k]]), hint: "Se på størrelse, luft, avstand og kanter.", losning: [{ t: "En god side har ett tydelig blikkfang, luft, rette kanter og nærhet mellom ting som hører sammen.", f: layF([0]) }] };
};
ferdighet({
  id: "s10-uttrykk", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Velge uttrykksform", ikon: "T B L", om: "Skrift, bilde, lyd eller figur, og hvorfor.",
  forklar: () => [
    { t: "Når du lager en sammensatt tekst, må du kunne svare på to spørsmål: **Hva** valgte du, og **hvorfor** virker det på denne leseren?", f: bokser([["Oppdrag", "Få folk til å kildesortere i kantina", "graa"], ["Valg", "Skilt med tegninger over bøttene", "bla"], ["Begrunnelse", "Folk bestemmer seg i det øyeblikket de skal kaste.", "gronn"]], { p: .7 }) },
    { t: "Hver uttrykksform har sin **styrke**. Skrift forklarer *hvorfor*. Bilder viser *hvordan det ser ut*. Lyd gir *stemning og stemme*. Film viser *bevegelse*.", f: F.tabell([["Du vil", "Da passer"], ["forklare en årsak", "skrift"], ["vise steg", "tegninger med tall"], ["la oss høre dialekten", "lyd"], ["vise bevegelse", "film eller animasjon"]]) },
    { t: "Tall blir tydelige i en figur. Et **linjediagram** viser utvikling over tid, et **søylediagram** sammenligner, og et **sektordiagram** viser deler av en helhet.", f: `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${[0, 1, 2].map(i => `<div style="width:30%;min-width:130px;text-align:center;font-size:14px;font-weight:700">${diaF(i)}${DIAN[i]}</div>`).join("")}</div>` },
    { t: "**Layout** er hvordan alt er plassert. Lag ett tydelig **blikkfang**, gi siden **luft**, bruk **rette kanter**, og sett ting som hører sammen, **nær hverandre**.", f: layF([0, 2, 4]) },
    { t: "**Vanlig feil:** å begrunne med seg selv. *Fordi jeg liker det* er ikke nok. Si hva valget gjør for **leseren** eller **budskapet**.", f: linjer([[X("Jeg valgte svart-hvitt fordi det er fint.", "Jeg valgte svart-hvitt fordi historien handler om noe som er forbi.")]], { s: 17 }) }
  ],
  oppgave: (n, r) => graderV([[utv, dia(["valg"]), lay, begr(["valg"])], [dia(["valg", "sorter"]), utv, lay, begr(["valg", "sorter"])], [utv, lay, dia(["finn", "sorter"]), begr(["finn", "sorter"])], [lay, utv, begr(["alle"]), dia(["alle", "sorter"])], [utv, begr(["ute", "alle"]), lay, dia(["ute", "alle"])]])(n, r)
});
/* ---------- Bearbeide tekster ---------- */
const BNIV = ["Innhold", "Oppbygning", "Setninger og stil", "Rettskriving og tegn"], BNB = gbank(`
Du skriver at reglene er urettferdige, men ikke hvilke regler.|0|Kommentaren gjelder hva teksten sier. Leseren mangler en opplysning.
Avsnitt to og fire handler om det samme. Kan de slås sammen?|1|Kommentaren gjelder hvor ting står.
Fem setninger på rad begynner med *Jeg*.|2|Kommentaren gjelder hvordan setningene er bygd.
Husk to s-er i *dessverre*.|3|Kommentaren gjelder skrivemåten av et ord.
Kan du gi et eksempel på hva hun gjorde?|0|Et eksempel er mer innhold.
Konklusjonen kommer før argumentene. Er det med vilje?|1|Kommentaren gjelder rekkefølgen.
Setningen har 48 ord. Kan den deles?|2|Lengden på setningen gjelder stilen.
Det mangler komma etter leddsetningen.|3|Komma er tegnsetting.
Du har ikke svart på motargumentet om pris.|0|Et argument mangler i teksten.
Innledningen lover tre ting, men hoveddelen har bare to.|1|Oppbygningen stemmer ikke med det innledningen lover.
Ordet *veldig* kommer ni ganger.|2|Gjentatte ord gjelder ordvalg og stil.
Det skal være *å* foran verbet, ikke *og*.|3|*og/å* er rettskriving.
# 2
Jeg er ikke sikker på om dette stemmer. Hvor har du tallet fra?|0|Kommentaren gjelder om opplysningen er riktig.
Temasetningen din kommer sist i avsnittet. Prøv å sette den først.|1|Kommentaren gjelder rekkefølgen inni avsnittet.
Tonen er høytidelig her, men muntlig ellers.|2|Kommentaren gjelder stilen.
Anførselstegnet er åpnet, men aldri lukket.|3|Anførselstegn er tegnsetting.
Hva føler hovedpersonen når døra lukkes?|0|Leseren vil vite mer om det som skjer.
Overgangen til siste avsnitt er brå. Et bindeord ville hjelpe.|1|Kommentaren gjelder hvordan delene henger sammen.
Mange passive setninger gjør teksten tung.|2|Aktiv og passiv gjelder hvordan setningene er bygd.
*Skole gård* skal skrives i ett ord.|3|Særskriving er en skrivefeil.`);
const bnb = b => (r, n) => gmaskin(r, n, BNB, BNIV, { sp: t => `Hva i teksten gjelder kommentaren?\n*${t}*`, en: ["en kommentar om innholdet", "en kommentar om oppbygningen", "en kommentar om setninger og stil", "en kommentar om rettskriving og tegn"], sort: "Hva gjelder kommentarene?", hint: "Gjelder det *hva* som står, *hvor* det står, *hvordan* det er sagt, eller *skrivemåten*?", bare: G5(b) });
const BHJ = gbank(`
Åpningen fikk meg til å lese videre. Kan du bruke det samme grepet til slutt?|0|Den sier hva som virker, og foreslår hva skribenten kan gjøre.
Bra!|1|Hyggelig, men skribenten vet ikke *hva* som er bra.
Jeg mistet tråden i tredje avsnitt. Hvem er *hun* der?|0|Den viser hvor problemet er, og hva det gjelder.
Jeg skjønte ingenting.|1|Skribenten får ikke vite hvor eller hvorfor.
Du skriver *mange mener*. Kan du nevne én som mener det?|0|Den peker på et sted og foreslår et konkret grep.
Teksten er litt rar.|1|*Rar* er ikke konkret. Skribenten kan ikke gjøre noe med det.
Eksemplet med bestefaren er sterkt. Jeg ville ha flyttet det opp.|0|Den er konkret og gir et råd.
Du må skrive bedre.|1|Den sier ikke hvordan.
# 2
De to siste setningene sier det samme. Hvilken vil du beholde?|0|Den viser gjentakelsen og lar skribenten bestemme.
Jeg hadde gjort alt annerledes.|1|Den handler om den som leser, ikke om teksten.
Motargumentet er rettferdig gjengitt. Svaret ditt er kortere. Kan du utdype det?|0|Den er både rosende og konkret.
Kanskje litt kort, eller kanskje litt langt.|1|Skribenten vet ikke hva som bør endres.
Skildringen av lukta i trappa gjorde at jeg var der. Mer av det!|0|Den sier nøyaktig hva som virker på leseren.
Du er flink til å skrive.|1|Den gjelder skribenten, ikke teksten, og gir ingen hjelp til neste utkast.
Tittelen lover en krim, men teksten er et essay. Hva tenker du om det?|0|Den påpeker noe som ikke stemmer, og stiller et ekte spørsmål.
Husk kommaregler.|1|Den sier ikke hvor det er feil, eller hvilken regel det gjelder.`);
const bhj = b => (r, n) => gmaskin(r, n, BHJ, ["Hjelper skribenten", "Hjelper lite"], { sp: t => `Hjelper **tilbakemeldingen** skribenten videre?\n*${t}*`, en: ["en tilbakemelding som hjelper", "en tilbakemelding som hjelper lite"], sort: "Hvilke tilbakemeldinger hjelper skribenten videre?", hint: "Vet skribenten *hvor* i teksten det gjelder, og *hva* som kan gjøres?", bare: G5(b) });
// førsteutkast | bedre | grepet | en annen versjon som ikke er bedre | hvorfor den ikke er bedre
const BEDR = R(`
Det var en mann som gikk på veien og han var trist.|Mannen gikk med blikket i asfalten.|Viser følelsen gjennom handling|Det var en veldig, veldig trist mann som gikk på veien.|*Veldig* forteller fortsatt bare. Vi ser ikke noe.|Det var en trist mann, og han gikk på veien, og veien var lang.
Det ble foretatt en undersøkelse av vannet av elevene.|Elevene undersøkte vannet.|Gjør passiv til aktiv|En undersøkelse av vannet ble altså foretatt.|Setningen er fortsatt passiv, og nå vet vi ikke hvem som gjorde det.|Det ble av elevene foretatt en undersøkelse av det vannet som var der.
Mange mennesker synes at det er viktig med natur.|To av tre i kommunen svarte at de går tur hver uke.|Bytter en vag påstand med noe konkret|Utrolig mange mennesker synes at natur er kjempeviktig.|Påstanden er like vag, bare sterkere.|Natur er noe som er viktig for veldig mange av oss mennesker.
Vi dro dit og så gjorde vi det og så dro vi hjem.|Vi rodde ut til holmen, tente bål og kom hjem i mørket.|Bytter *dit* og *det* med innhold|Så dro vi dit, og så gjorde vi det, og så dro vi hjem igjen.|Kommaene er bedre, men leseren vet fortsatt ikke hva som skjedde.|Vi dro dit, gjorde det vi skulle, og dro hjem igjen etterpå.
Jeg skal i denne teksten skrive om hvorfor bier er viktige.|Uten bier hadde frokosten din sett helt annerledes ut.|Går rett på saken|I denne teksten vil jeg nå skrive litt om bier.|Den snakker fortsatt om teksten i stedet for om biene.|Denne teksten handler om bier, og den skal vise hvorfor de er viktige.
Boka er bra. Den er bra fordi den er spennende. Den er bra skrevet.|Boka er spennende og godt skrevet, særlig i kapitlet der isen sprekker.|Slår sammen og gir et eksempel|Boka er bra, bra og bra.|Gjentakelsen er blitt sterkere, men vi får ikke vite noe nytt.|Boka er veldig bra, både fordi den er bra skrevet og bra å lese.
Han sa at han var sint.|– Gå, sa han. Han snudde seg ikke.|Lar replikken vise følelsen|Han sa at han var kjempesint og rasende.|Sterkere ord forteller fortsatt i stedet for å vise.|Han var sint, og det sa han også, for han var virkelig sint.
Skolemat er bra, og busser er dyre, og vi trenger mer fri.|Skolemat gir alle en god start på dagen.|Holder seg til én sak|Skolemat er bra, busser er dyre, vi trenger mer fri, og katter er søte.|Nå er det enda flere emner i samme setning.|Skolemat er bra, men busser er dyre, og derfor trenger vi mer fri.
Det er på grunn av det at det regnet at vi ble hjemme.|Vi ble hjemme fordi det regnet.|Kutter unødvendige ord|På grunn av at det var slik at det regnet, ble vi hjemme.|Setningen er like tung. *Fordi* er nok.|Grunnen til at vi ble hjemme, var på grunn av at det regnet den dagen.
Den opplevelsen var en opplevelse jeg aldri glemmer.|Den dagen glemmer jeg aldri.|Unngår å gjenta samme ord|Den opplevelsen var virkelig en opplevelse.|Ordet står der fortsatt to ganger.|Den opplevelsen er en av de opplevelsene jeg opplevde sterkest.`), BGREP = BEDR.map(x => x[2]);
const bedr = (r, n) => {
  const x = r.av(BEDR), los = { t: `**${x[2]}.** *${x[3]}* er ikke bedre: ${x[4]}`, f: bokser([["Førsteutkast", x[0], "graa"], ["Bedre", x[1], "gronn"], ["Ikke bedre", x[3], "rod"]], { p: .5 }) };
  if (n > 3 && r.sjanse(.35)) { const m = r.trekk(BEDR, 3); return { type: "par", sp: "Hvilket grep gjør hvilken setning bedre?", par: m.map(y => [`${y[0]} → ${y[1]}`, y[2]]), hint: "Hva er forskjellen på setningen før og etter pila?", losning: m.map(y => ({ t: `**${y[2]}:** *${y[0]}* ble til *${y[1]}*` })) }; }
  if (n > 2 && r.sjanse(.55)) return V(`Først sto det:\n*${x[0]}*\nSå skrev eleven:\n*${x[1]}*\nHva er **grepet**?`, x[2], r.trekk(ulikt(BGREP, x[2]), 3), los, { hint: "Hva er borte, og hva er kommet til?" });
  return V(`Hvilken setning er en **bedre** versjon av denne?\n*${x[0]}*`, x[1], [x[3], x[5]], los, { hint: "Er den tydeligere, mer konkret eller kortere?" });
};
// Ord som kan strykes: [ord] kan bort uten at meningen endres
const STRYK = R(`
Jeg synes [personlig] at slutten er god.|*Jeg synes* er alltid personlig.
Hun kom tilbake [igjen] på torsdag.|*Tilbake* sier alt at hun kommer på nytt.
Den [døde] avdøde hadde ingen arvinger.|En avdød er død.
Han hvisket [lavt] til søsteren sin.|Å hviske er å snakke lavt.
Resultatet ble en [uventet] overraskelse.|En overraskelse er alltid uventet.
Vi samarbeidet [sammen] om oppgaven.|Å samarbeide er å gjøre noe sammen.
Det er [helt] umulig å si nå.|Noe er umulig eller ikke. *Helt* gir ingen ny mening.
Teksten er [veldig] unik.|*Unik* betyr at det bare finnes én.
De delte kaka i to [like] halvdeler.|Halvdeler er alltid like store.
Vi legger [framtidige] planer for sommeren.|Planer gjelder alltid framtida.
Vi fikk en [ny] nyhet i dag.|En nyhet er alltid ny.
Hun ropte [høyt] på hunden.|Å rope er å bruke høy stemme.
Toget ankom [fram] klokka ni.|Å ankomme er å komme fram.
Dette er den [aller] eneste muligheten.|*Eneste* kan ikke gjøres sterkere.`), STRY2 = R(`
Teksten er [egentlig] god og [liksom] tydelig.|*Egentlig* og *liksom* svekker påstanden uten å si noe nytt.
Boka er [jo] godt skrevet og [veldig] lett å lese.|*Jo* og *veldig* trengs ikke.
Vi bør [kanskje] prøve og se hva som [faktisk] skjer.|*Kanskje* og *faktisk* gjør setningen uklar.
Byen har [selvfølgelig] mange [forskjellige] museer.|*Selvfølgelig* tilfører ingenting, og mange museer er alltid forskjellige.
Jeg mener [liksom] at dette [altså] er viktig.|Fyllordene utsetter poenget.
Hun hvisket [stille] og listet seg [forsiktig] ut.|Å hviske er å snakke stille, og å liste seg er å gå forsiktig.
Vi ropte [høyt] og samarbeidet [sammen] om båten.|Å rope er å bruke høy stemme, og å samarbeide er å gjøre noe sammen.
Læreren gjentok beskjeden [igjen] og ropte den [høyt].|Å gjenta er å si noe igjen, og å rope er å bruke høy stemme.
Møtet var [ganske] kort og [litt] morsomt.|*Ganske* og *litt* svekker det du vil si.
Vi legger [framtidige] planer og samarbeider [sammen].|Planer gjelder alltid framtida, og å samarbeide er å gjøre noe sammen.`);
const stryk = (r, n) => { const x = r.av(n > 3 && r.sjanse(.6) ? STRY2 : STRYK), a = (x[0].match(/\[/g) || []).length, uten = x[0].replace(/\[[^\]]+\] ?/g, "").replace(/ ([.,!?])/g, "$1"); return { type: "merk", sp: a > 1 ? `Trykk på de **${tallord(a)}** ordene som bør strykes.` : "Ett ord kan strykes uten at meningen endrer seg. Trykk på det.", tekst: x[0], hint: a > 1 ? "Se etter fyllord som ikke sier noe." : "Se etter to ord som sier det samme.", losning: { t: `${x[1]}\nUten: *${uten}*` } }; };
const BFAG = R(`temasetning|setningen som sier hva avsnittet handler om\ntekstbinding|det som gjør at setningene henger sammen\nsynsvinkel|hvem vi opplever handlingen gjennom\nvendepunkt|stedet der handlingen snur\nproblemstilling|spørsmålet teksten skal svare på\ndisposisjon|plan for hva som skal stå hvor\nsjangertrekk|det som er typisk for en teksttype\nformell stil|høflig og saklig språk\nuformell stil|språk som likner på muntlig prat\nleddsetning|setning som ikke kan stå alene\nsubjekt|den eller det som gjør noe i setningen\nverbal|ordet som sier hva som skjer\nkonklusjon|det du kommer fram til\ningress|kort innledning under tittelen\nmottaker|den teksten er skrevet til\nmotiv|det som skjer og det vi ser i teksten\ntema|det teksten egentlig handler om\nkomposisjon|hvordan teksten er bygd opp`);
const bfagv = (r, n) => { const x = r.av(BFAG), f = r.trekk(BFAG.filter(y => y !== x), 3); return r.sjanse(.5) ? V(`Hvilket **fagord** passer?\n*${stor(x[1])}*`, stor(x[0]), f.map(y => stor(y[0])), `**${stor(x[0])}** er ${x[1]}.`, { hint: "Prøv å bruke ordet i en setning om en tekst du kjenner." }) : V(`Hva betyr **${x[0]}**?`, stor(x[1]), f.map(y => stor(y[1])), `**${stor(x[0])}** er ${x[1]}.`, { hint: "Tenk på en tekst du har skrevet. Hvor finner du dette?" }); };
const BFASE = ["Les hele utkastet uten å rette noe", "Sjekk at teksten svarer på oppgaven", "Flytt avsnitt og fyll inn det som mangler", "Gjør setningene kortere og klarere", "Rett komma og skrivefeil", "Les den ferdige teksten høyt"];
const bfase = (r, n) => { const l = n < 4 ? r.trekk(BFASE, 4).sort((a, b) => BFASE.indexOf(a) - BFASE.indexOf(b)) : r.trekk(BFASE, r.hel(5, 6)).sort((a, b) => BFASE.indexOf(a) - BFASE.indexOf(b)); return { type: "rekke", sp: "Du har et førsteutkast. I hvilken rekkefølge er det lurt å arbeide?", svar: l, hint: "Begynn med det største, og ta det minste til slutt.", losning: "Først **innhold**, så **oppbygning**, så **setninger** og til slutt **rettskriving**. Det er bortkastet å rette komma i et avsnitt du kommer til å stryke." }; };
ferdighet({
  id: "s10-bearbeide", fag: "skriving", trinn: 10, kap: "Skrive tekster", navn: "Gjøre teksten bedre", ikon: "1 → 2", om: "Gi og bruke tilbakemeldinger, stryke og skrive om.",
  forklar: () => [
    { t: "Gode skribenter skriver ikke bra på første forsøk. De skriver **om**. Det lønner seg å gå fra det store til det små.", f: bokser([["1. Innhold", "Svarer teksten på oppgaven? Mangler noe?", "bla"], ["2. Oppbygning", "Står avsnittene i riktig rekkefølge?", "gronn"], ["3. Setninger", "Er de klare og varierte?", "oransje"], ["4. Rettskriving", "Komma, og/å og dobbeltkonsonant", "lilla"]], { p: .5 }) },
    { t: "**Hvorfor i den rekkefølgen?** Det er bortkastet å rette komma i et avsnitt du kommer til å stryke.", f: setn([["Stryk", "rod", "først"], "→", ["Rett", "gronn", "etterpå"]]) },
    { t: "En god **tilbakemelding** sier *hvor* i teksten det gjelder, *hva* leseren opplever, og *hva* skribenten kan prøve.", f: linjer([[X("Teksten er litt rar.", "Jeg mistet tråden i avsnitt tre. Hvem er «hun»?")]], { s: 18 }) },
    { t: "**Stryk** ord som sier det samme to ganger, og fyllord som *egentlig, liksom* og *veldig*.", f: linjer([["Han hvisket", ["{rod:lavt}", "rod"], "til søsteren."], ["Han hvisket til søsteren."]], { p: 1 }) },
    { t: "**Vanlig feil:** å gjøre en vag setning *sterkere* i stedet for *tydeligere*. Flere *veldig* hjelper ikke. Vis det heller.", f: bokser([["Førsteutkast", "Mannen var trist.", "graa"], ["Ikke bedre ✘", "Mannen var veldig, veldig trist.", "rod"], ["Bedre ✔", "Mannen gikk med blikket i asfalten.", "gronn"]], { p: .6 }) }
  ],
  oppgave: (n, r) => graderV([[bnb(["valg", "sorter"]), bhj(["valg"]), bfagv, bedr], [bnb(["valg", "sorter"]), bhj(["sorter", "finn"]), bedr, parTo("Finn fagordet som passer til forklaringen.", BFAG, ["Fagord", "Betydning"]), stryk], [bedr, stryk, bfase, bnb(["finn", "sorter"]), bfagv], [stryk, bedr, bhj(["alle"]), bnb(["alle", "sorter"]), bfase], [bedr, bnb(["ute", "alle"]), stryk, bhj(["ute", "alle"]), bfase]])(n, r)
});

/* ==================== Språk og samfunn ==================== */
/* ---------- Språkene i Norge ---------- */
const SPN = ["Norsk", "Samiske språk", "Kvensk, romani og romanes", "Norsk tegnspråk"], SPS = gbank(`
Er nasjonalspråket og hovedspråket i Norge.|0|Slik står det i språkloven, som begynte å gjelde i 2022.
Har to likeverdige skriftspråk: bokmål og nynorsk.|0|Bokmål og nynorsk er to måter å skrive det samme språket på.
Er urfolksspråk i Norge.|1|Samene er urfolk i Norge, og språkene deres har et særlig vern.
Nordsamisk, lulesamisk og sørsamisk er tre av dem.|1|Det finnes flere samiske språk, og de er så ulike at de har hver sitt skriftspråk.
Er nasjonale minoritetsspråk i Norge.|2|Språkene hører til grupper som har bodd lenge i landet.
Ett av dem er nært i slekt med finsk.|2|Kvensk er i slekt med finsk. Det ble anerkjent som eget språk i 2005.
Bruker hendene, ansiktet og kroppen og har egen grammatikk.|3|Norsk tegnspråk er et fullverdig språk, ikke norsk med hendene.
Er førstespråket til mange døve i Norge.|3|Mange døve har lært det fra de var små.
# 2
Brukes av kvener, romanifolket og rom.|2|Kvener snakker kvensk, romanifolket (taterne) romani og rom romanes.
Brukes av et folk som bor i fire land.|1|Samene bor i Norge, Sverige, Finland og Russland. Språkene er fjernt i slekt med finsk.
Er i slekt med svensk, dansk, tysk og engelsk.|0|Norsk er et germansk språk.
Ble først tatt med i en norsk språklov i 2022.|3|Språkloven sier at det er det nasjonale tegnspråket i Norge.
Har flest brukere i Finnmark, men brukes også langt sør i landet.|1|Nordsamisk er størst, særlig i Finnmark. Sørsamisk brukes helt ned til Engerdal i Innlandet.
Har dialekter fra Lindesnes til Kirkenes, og ingen lov sier hvordan det skal uttales.|0|Skriftspråkene har en offisiell norm, men det har ikke uttalen. Alle dialekter er like gode.
Har vern fordi de tilhører nasjonale minoriteter.|2|Nasjonale minoriteter er grupper med lang tilknytning til landet.
Kan ikke leses høyt, for det finnes bare når noen viser det.|3|Tegnspråk er et visuelt språk. Det oppfattes med øynene.`);
const sps = b => (r, n) => gmaskin(r, n, SPS, SPN, { sp: t => `Hvilket språk eller hvilke språk er dette?\n*${t}*`, en: ["noe som gjelder norsk", "noe som gjelder de samiske språkene", "noe som gjelder kvensk, romani eller romanes", "noe som gjelder norsk tegnspråk"], sort: "Hvilke språk gjelder det?", hint: "Tenk på urfolk, minoriteter, hendene som språk og to skriftspråk.", bare: G5(b) });
const SVN = ["Dialekt", "Sosiolekt", "Multietnolekt", "Kodeveksling"], SVB = gbank(`
Folk i to nabodaler sier *ikkje* og *itte* om det samme.|0|Forskjellen følger stedet.
Fabrikkarbeidere og direktører i samme by snakket tydelig ulikt på 1950-tallet.|1|Forskjellen følger yrke og bakgrunn, ikke stedet.
Ungdommer fra mange bakgrunner i samme bydel låner ord fra flere språk og lager en felles talemåte.|2|Talemåten har vokst fram der mange språk møtes.
Sana begynner en setning på norsk og avslutter den på urdu når hun snakker med broren sin.|3|Hun veksler mellom to språk i samme samtale.
Skarre-r, som lages bak i halsen, er vanlig langs kysten i sør og vest.|0|Uttalen følger stedet folk kommer fra.
I samme by snakker folk litt ulikt etter hvilken utdanning og jobb de har.|1|Forskjellen følger sosiale grupper på samme sted.
I en flerspråklig gjeng er det vanlig å si *I går jeg var på kino*.|2|Ordstillingen er en del av talemåten i flerspråklige ungdomsmiljøer. De fleste kan også skrive *I går var jeg*.
Elle bytter fra norsk til nordsamisk da bestemoren kommer inn i rommet.|3|Hun velger språk etter hvem hun snakker med.
# 2
Noen steder sier de *æ*, andre steder *eg* eller *i*.|0|Ordet for *jeg* varierer fra sted til sted.
I samme by sier noen *boken* og *solen*, mens andre sier *boka* og *sola*, etter hvilken familie de vokste opp i.|1|Når formene følger sosial bakgrunn, er det en sosiolekt.
Tenåringer med og uten innvandrerbakgrunn bruker den samme blandingen av ord fra arabisk, tyrkisk og norsk.|2|Talemåten deles av ungdom med ulik bakgrunn på samme sted.
Minh skriver en melding på norsk, men setter inn to setninger på vietnamesisk til søsknene.|3|Å bytte språk midt i er en ferdighet flerspråklige har.
Tykk l høres på mye av Østlandet og i Trøndelag, men sjelden på Vestlandet.|0|Uttalen følger geografien.
Eldre og yngre i samme by bruker ulike ord for det samme.|1|Forskjellen følger alder, som er en sosial gruppe.`);
const svb = b => (r, n) => gmaskin(r, n, SVB, SVN, { sp: t => `Hva er dette et eksempel på?\n*${t}*`, en: ["et eksempel på dialekt", "et eksempel på sosiolekt", "et eksempel på multietnolekt", "et eksempel på kodeveksling"], sort: "Hva slags språklig variasjon er det?", hint: "Følger forskjellen *stedet*, en *gruppe*, et *flerspråklig miljø*, eller *bytter* noen språk underveis?", bare: G5(b) });
const SHB = gbank(`
I denne dialekten har verbene ulik ending i nåtid og fortid.|0|Det kan undersøkes ved å lytte til folk som snakker dialekten.
Den dialekten høres dum ut.|1|Ingen lyder er dumme i seg selv. Det er noe lytteren legger i dem.
Bokmål blir brukt av flere enn nynorsk.|0|Det kan telles.
Nynorsk er bare for bønder.|1|Det er en fordom. Nynorsk brukes av folk i alle yrker, både i bygd og by.
Mange døve i Norge har tegnspråk som førstespråk.|0|Det er en opplysning som kan sjekkes.
Tegnspråk er enklere enn vanlige språk.|1|Det er en fordom. Tegnspråk har egen grammatikk og kan uttrykke det samme som andre språk.
Alle dialekter har faste regler.|0|Språkforskere kan beskrive reglene i hver dialekt.
Folk som snakker dialekt på TV, er vanskelige å ta på alvor.|1|Det sier noe om holdningene til den som lytter.
# 2
I Norge er det vanligere enn i mange andre land å bruke dialekt i offentlige taler.|0|Det er en observasjon som kan undersøkes.
De som blander språk, kan ikke noen av dem skikkelig.|1|Det er en myte. Å veksle mellom språk krever at du kan begge.
Samiske barn på internat fikk i lange perioder ikke bruke språket sitt på skolen.|0|Det er dokumentert historie. Det var en del av fornorskningen.
Samisk er et vanskelig og unyttig språk.|1|*Unyttig* er en vurdering, og den har gjort skade.
Språket til unge i flerspråklige bydeler har egne mønstre.|0|Forskere har beskrevet mønstrene.
Ungdom ødelegger språket.|1|Språk har alltid endret seg, og voksne har alltid klaget over det.
Mange endrer talemåten når de flytter.|0|Det kan undersøkes ved å spørre og lytte.
Pent språk er det som ligner på bokmål.|1|*Pent* er en holdning som kommer av hvem som har hatt makt, ikke av språket selv.`);
const shb = b => (r, n) => gmaskin(r, n, SHB, ["Kunnskap om språk", "Holdning til språk"], { sp: t => `Er dette kunnskap om språk eller en holdning til språk?\n*${t}*`, en: ["kunnskap om språk", "en holdning til språk"], sort: "Kunnskap eller holdning?", hint: "Kan påstanden undersøkes, eller er det noen som *dømmer*?", bare: G5(b) });
const SHV = R(`
Hvorfor har norsk to skriftspråk?|Etter dansketida ville noen fornorske dansken, mens andre bygde et nytt skriftspråk på dialektene.|Bokmål ble laget for folk i byene, og nynorsk ble laget for folk i bygdene.|Hver landsdel fikk lage sitt eget skriftspråk, og disse to vant til slutt.|Knud Knudsen arbeidet for det første og Ivar Aasen for det andre. Resultatet ble bokmål og nynorsk.
Hvorfor har mange samer og kvener mistet språket i slekta?|Staten drev lenge en politikk der barna skulle lære norsk og legge bort morsmålet.|Samisk og kvensk hadde ikke egne ord og regler, så de ble byttet ut med norsk.|Familiene valgte helt fritt å gå over til norsk da de flyttet til byene.|Politikken kalles **fornorskning** og varte i omtrent hundre år, fra midten av 1800-tallet. Staten har senere beklaget den.
Hvorfor lærer elever både hovedmål og sidemål?|Bokmål og nynorsk er likeverdige, og alle skal kunne lese og bruke begge.|Elevene skal prøve begge og så velge ett de bruker resten av livet.|Den som ikke lærer sidemål, kan ikke snakke med folk fra andre landsdeler.|Når begge er offisielle, må folk kunne forstå og skrive til hverandre på begge.
Hvorfor er norsk tegnspråk ikke det samme som amerikansk tegnspråk?|Tegnspråk vokser fram der folk lever sammen, akkurat som andre språk.|Norsk tegnspråk er norsk vist med hendene, og amerikansk er engelsk vist med hendene.|Tegnspråket er det samme i hele verden, men hvert land har sine egne ord for tegnene.|Det finnes mange tegnspråk i verden, med egne tegn og egen grammatikk.
Hvorfor kan vi ikke si at én dialekt er mer riktig enn en annen?|Alle dialekter følger egne regler og gjør samme jobb.|Dialekter har ingen regler, så der kan ingenting være riktig.|Alle dialekter er egentlig helt like når vi lytter godt etter.|Skriftspråket har en offisiell norm. Uttalen har det ikke.
Hvorfor får en dialekt høy eller lav status?|Statusen kommer av hvem som snakker den, ikke av lydene.|Noen lyder er finere enn andre, og det gir dialekten høy status.|Språkrådet vurderer dialektene og bestemmer hvilke som er best.|Prestisje følger makt, penger og vane. Derfor kan den også endre seg.
Hvorfor er det viktig at samiske språk er synlige på skilt og nettsider?|Et språk som blir brukt og sett, får høyere status og lever lenger.|Skiltene skal lære turister nok samisk til å klare seg på ferie.|Loven sier at alle skilt i Norge skal ha tekst på samisk.|Når språk er borte fra det offentlige rommet, blir det lettere å tro at de ikke er viktige.
Hvorfor skal statlige organer bruke både bokmål og nynorsk?|Loven sier at de to er likeverdige, og folk skal møte begge.|De fleste i Norge forstår bare det ene av de to skriftspråkene.|Hver ansatt i staten skal skrive på sin egen dialekt.|Et språk som ikke blir brukt av staten, mister fort status.
Hvorfor kalles kvensk et minoritetsspråk og samisk et urfolksspråk?|Samene var her før statsgrensene ble trukket. Kvenene kom hit senere, men for mange hundre år siden.|Kvensk er en dialekt av finsk, mens samisk er et eget språk med egne regler.|Det er flest som snakker samisk, og bare de største språkene kan være urfolksspråk.|Begge gruppene har vern, men på ulikt grunnlag.
Hvorfor endrer mange måten de snakker på når de flytter?|Vi tilpasser oss dem vi er sammen med, for å bli forstått eller høre til.|Dialekten forsvinner av seg selv når vi ikke bor på stedet lenger.|På et nytt sted må alle gå over til dialekten som snakkes der.|Noen endrer mye, andre ingenting. Begge deler er greit.`);
const shv = (r, n) => { const x = r.av(SHV); return n > 3 && r.sjanse(.4) ? { type: "par", sp: "Hvilken forklaring hører til hvilket spørsmål?", par: r.trekk(SHV, 3).map(y => [y[0], y[1]]), hint: "Se etter ord som går igjen i spørsmålet og svaret.", losning: "Språk får status av hvem som bruker dem, hvor de blir brukt, og hva loven sier." } : V(x[0], x[1], [x[2], x[3]], x[4], { hint: "Tenk på historie, lover, makt og hvem som bruker språket." }); };
const SAAR = R(`1814|Unionen med Danmark tar slutt|Men folk skrev dansk i mange år etterpå.\n1853|Ivar Aasen gir ut prøver av landsmålet|Landsmålet bygde på dialektene og heter i dag nynorsk.\n1885|Landsmål og dansk-norsk blir likestilt|Vedtaket kalles jamstillingsvedtaket.\n1929|Navnene bokmål og nynorsk blir vedtatt|Før det het de riksmål og landsmål.\n1989|Sametinget åpner|Det første Sametinget ble åpnet i Karasjok.\n2005|Kvensk blir anerkjent som eget språk|Før ble det ofte regnet som en dialekt av finsk.\n2022|Språkloven begynner å gjelde|Den gjelder norsk, samiske språk, minoritetsspråk og tegnspråk.`);
const saar = (r, n) => { const l = r.trekk(SAAR, n < 4 ? 4 : 5).sort((a, b) => a[0] - b[0]), los = { t: "Slik er rekkefølgen:", f: F.tabell([["År", "Hendelse"], ...l.map(x => [x[0], x[1]])]) }; if (n > 2 && r.sjanse(.5)) return { type: "rekke", sp: "Sett hendelsene i riktig rekkefølge. Den eldste først.", svar: l.map(x => x[1]), hint: "Begynn med dansketida, og slutt med den nye loven.", losning: los }; const x = r.av(l); return V(`Hva skjedde i **${x[0]}**?`, x[1], l.filter(y => y !== x).slice(0, 3).map(y => y[1]), [{ t: `**${x[0]}:** ${x[1]}. ${x[2]}` }, los], { hint: "Hvilke av hendelsene er eldst, og hvilke er nyest?" }); };
// Hva gjør du? situasjon | godt svar | feil | feil | hvorfor
const SHO = R(`
Noen ler når Marit leser høyt på dialekt.|«Slik snakker folk der hun kommer fra. La oss høre hva hun leser.»|«Ikke bry deg om dem, men prøv å snakke litt penere neste gang.»|«Alle burde snakke likt, så hadde vi sluppet slikt.»|Å bli ledd av gjør at folk slutter å bruke språket sitt.
En gruppe elever snakker polsk i friminuttet, og en annen sier at de må slutte.|«De snakker morsmålet sitt. Vi kan spørre om vi får være med.»|«På norske skoler er det bare lov å snakke norsk, også i friminuttet.»|«De snakker sikkert om oss. Be dem oversette alt de sier.»|Ingen lov forbyr andre språk. Å spørre skaper kontakt.
En klassekamerat sier at nynorsk er *stygt*.|«Hvilket ord tenker du på? Jeg liker *kjærleik* godt.»|«Enig, men vi må jo lære det, så det er bare å holde ut.»|«Det sier du bare fordi du er dårlig i nynorsk.»|Et spørsmål og et eksempel får den andre til å tenke, uten at du angriper personen.
En døv gjest kommer til klassen med tolk.|Du ser på gjesten når du snakker, ikke på tolken.|Du snakker til tolken, siden det er tolken som hører deg.|Du snakker ekstra høyt og sakte, så gjesten får med seg alt.|Samtalen er med gjesten. Tolken oversetter.
Kusinen din har begynt å legge om dialekten etter at hun flyttet.|«Så gøy å høre hvordan du snakker nå.»|«Du bør snakke som før når du er hjemme hos oss.»|«Det er falskt å snakke annerledes enn du gjorde som barn.»|Det er vanlig å endre talemåten, og hver enkelt bestemmer selv.
En lærer retter på en elev som sier *itte* i en muntlig framføring.|Eleven kan svare at alle elever har rett til å bruke dialekten sin muntlig.|Eleven bør bytte til bokmål, siden en framføring er offentlig.|Eleven kan bruke dialekt i friminuttet, men ikke i timene.|Elever bestemmer selv hvilket talemål de bruker. Rettskriving gjelder bare i skrift.`);
const sho = (r, n) => { const x = r.av(SHO); return V(`${x[0]} Hva er best å si eller gjøre?`, x[1], [x[2], x[3]], x[4], { hint: "Hva viser respekt og kunnskap om språk?" }); };
ferdighet({
  id: "s10-spraak", fag: "skriving", trinn: 10, kap: "Språk og samfunn", navn: "Språkene i Norge", ikon: "nb nn se", om: "Lov, status, variasjon og holdninger.",
  forklar: () => [
    { t: "Norge har flere språk med vern i loven enn mange tror. **Språkloven**, som begynte å gjelde i 2022, sier hvilke.", f: bokser([["Norsk", "nasjonalspråket, med to likeverdige skriftspråk: bokmål og nynorsk", "bla"], ["Samiske språk", "urfolksspråk: nordsamisk, lulesamisk, sørsamisk og flere", "rod"], ["Kvensk, romani og romanes", "nasjonale minoritetsspråk", "gronn"], ["Norsk tegnspråk", "et eget språk med egen grammatikk", "lilla"]], { p: .5 }) },
    { t: "**Hvorfor to skriftspråk?** Etter dansketida gikk to menn hver sin vei. Knud Knudsen ville fornorske dansken litt etter litt. Ivar Aasen bygde et nytt skriftspråk på dialektene.", f: F.tabell([["", "Knudsen", "Aasen"], ["Bygger på", "dansk skrift", "norske dialekter"], ["I dag", "bokmål", "nynorsk"]]) },
    { t: "I omtrent hundre år skulle samiske og kvenske barn bli norske i språket. Denne **fornorskningen** gjorde at mange mistet morsmålet. I dag har språkene vern, og flere tar dem tilbake.", f: bokser([["Før", "Barna fikk ikke bruke språket sitt på skolen.", "graa"], ["Nå", "Samiske elever har rett til opplæring i samisk.", "gronn"]], { p: .8 }) },
    { t: "Vi snakker ulikt etter **sted**, **gruppe** og **miljø**, og mange veksler mellom språk hele dagen.", f: F.tabell([["Ord", "Hva forskjellen følger"], ["dialekt", "stedet"], ["sosiolekt", "gruppa: alder, yrke, bakgrunn"], ["multietnolekt", "miljøer der mange språk møtes"], ["kodeveksling", "vi bytter språk underveis"]]) },
    { t: "**Vanlig feil:** å tro at noen språk er *finere* enn andre. Status kommer av hvem som har hatt makt, ikke av lydene. Spør deg selv: Er dette kunnskap, eller er det en holdning?", f: linjer([[X("Den dialekten høres dum ut.", "Jeg er ikke vant til den dialekten.")]], { s: 18 }) }
  ],
  oppgave: (n, r) => graderV([[sps(["valg", "sorter"]), svb(["valg"]), shb(["valg", "sorter"]), sho], [sps(["valg", "sorter"]), svb(["valg", "sorter"]), shb(["sorter", "finn"]), saar], [shv, saar, svb(["finn", "sorter", "par"]), sps(["finn", "sorter"]), sho], [shv, saar, shb(["alle"]), svb(["alle", "sorter"]), sps(["alle", "sorter"])], [shv, sps(["ute", "alle"]), svb(["ute", "alle"]), shb(["ute", "alle"]), saar]])(n, r)
});
// Ekstra krav til hver tekst: sjanger|grad|krav|punkt i sjekklisten
const kravb = t => { const ut = [, {}, {}, {}, {}, {}]; for (const [ty, n, k, s] of R(t)) (ut[+n][ty] = ut[+n][ty] || []).push([k, s]); return ut; };
const KRAV10 = kravb(`
a|1|Lag en **overskrift** og en innledning som sier hva teksten skal svare på.|Innledningen sier hva teksten skal svare på
a|1|Skriv minst **tre avsnitt**: innledning, hoveddel og avslutning.|Teksten har tre avsnitt
a|2|Forklar minst **to fagord** første gang du bruker dem.|Jeg har forklart to fagord
a|2|Begynn hvert avsnitt i hoveddelen med en **temasetning**.|Hvert avsnitt begynner med en temasetning
a|3|Vis hvor opplysningene er fra, for eksempel med *Ifølge …* Skriv **[kilde?]** der du må lete opp kilden etterpå.|Jeg har merket hvor jeg trenger en kilde
a|3|Bruk minst tre ord som viser **årsak og følge**: *derfor, fordi, slik at, dermed*.|Jeg har brukt minst tre ord for årsak og følge
a|4|Ta med en opplysning som går **imot** det leseren tror fra før.|En opplysning overrasker leseren
a|4|Skriv helt uten *jeg*, *man* og *veldig*.|Jeg har skrevet uten jeg, man og veldig
a|5|Vis at saken er **omdiskutert**: Hva er fagfolk enige om, og hva er de usikre på?|Jeg skiller mellom det sikre og det usikre
a|5|La avslutningen trekke en **ny linje**: Hva betyr dette for framtida eller for leseren?|Avslutningen gir leseren noe nytt
e|1|Begynn med en **egen erfaring**.|Jeg begynner med en egen erfaring
e|1|Still minst **to spørsmål** du ikke svarer på.|Teksten har to åpne spørsmål
e|2|Gå fra noe **lite og konkret** til en stor tanke.|Teksten går fra lite til stort
e|2|Bruk ordet **kanskje** minst to ganger der du virkelig er i tvil.|Jeg viser hva jeg er i tvil om
e|3|La temaet komme fram på **tre ulike måter**: en scene, en tanke og et spørsmål.|Jeg har en scene, en tanke og et spørsmål
e|3|Bruk et **bilde** (en metafor) som kommer igjen til slutt.|Et bilde kommer igjen til slutt
e|4|Vis at du **skifter mening** underveis.|Teksten viser at jeg skifter mening
e|4|Ta med noe en **annen** har sagt til deg, og tenk videre på det.|Jeg tenker videre på noe en annen har sagt
e|5|Finn et **paradoks** i temaet, noe som virker umulig, men er sant.|Teksten har et paradoks
e|5|La siste avsnitt vende tilbake til det første, men med **ny betydning**.|Slutten gir starten ny betydning
k|1|**Overdriv** minst to ganger.|Jeg har overdrevet minst to ganger
k|1|Snakk rett til **leseren** minst én gang.|Jeg snakker til leseren
k|2|Bruk **alvorlige ord** om noe som er helt ubetydelig.|Jeg bruker alvorlige ord om en bagatell
k|2|**Le av deg selv** minst én gang.|Jeg ler av meg selv
k|3|Bruk **underdrivelse** minst én gang: Si mindre enn du mener.|Jeg har en underdrivelse
k|3|Lag en **gjenganger**: en spøk som dukker opp tre ganger.|En spøk dukker opp tre ganger
k|4|Bruk **ironi** slik at leseren skjønner hva du egentlig mener.|Leseren skjønner ironien
k|4|La en **ekspert** du har funnet på, uttale seg svært høytidelig.|En oppdiktet ekspert uttaler seg
k|5|La det ligge et lite **alvor** under spøken.|Det ligger et alvor under spøken
k|5|Bland inn en **annen sjanger**, for eksempel en værmelding eller en bruksanvisning.|Teksten låner fra en annen sjanger
t|1|Bruk minst **ett sitat** med hermetegn.|Jeg har minst ett sitat med hermetegn
t|1|Begynn med å si hva du mener teksten **handler om**.|Første setning sier hva teksten handler om
t|2|Bruk uttrykkene **viser at** og **tyder på**.|Jeg har brukt viser at og tyder på
t|2|Nevn minst **ett virkemiddel** med navn.|Jeg har navngitt et virkemiddel
t|3|Forklar hva ett virkemiddel **gjør med leseren**.|Jeg forklarer hva virkemidlet gjør med leseren
t|3|Bygg avsnittene opp med **påstand, bevis og forklaring**.|Hvert avsnitt har påstand, bevis og forklaring
t|4|Vis hvordan **formen** (korte setninger, linjer, gjentakelser) støtter innholdet.|Jeg skriver om formen
t|4|Ta med minst **én annen mulig tolkning**, og si hvorfor din er bedre.|Jeg drøfter en annen tolkning
t|5|Bruk minst **tre fagord**, for eksempel *kontrast, symbol, besjeling, forteller*.|Jeg har brukt tre fagord riktig
t|5|Knytt teksten til noe **utenfor** den: samfunnet, historien eller en annen tekst.|Jeg knytter teksten til noe utenfor
i|1|Si hva du mener i **første setning**.|Første setning sier hva jeg mener
i|1|Bruk ordet **fordi** minst to ganger.|Jeg har begrunnet med fordi
i|2|Gi et **konkret eksempel** fra hverdagen.|Jeg har et konkret eksempel
i|2|Avslutt med en **oppfordring** til leseren.|Jeg slutter med en oppfordring
i|3|Ta med et **motargument**, og svar på det.|Jeg svarer på et motargument
i|3|Bruk minst to appellformer: **patos, etos eller logos**.|Jeg bruker minst to appellformer
i|4|Gi motparten **rett i noe** før du svarer.|Jeg gir motparten rett i noe
i|4|Bruk en **tretrinnsrakett**: tre ledd som bygger seg opp.|Jeg har en tretrinnsrakett
i|5|Bygg teksten slik at det **sterkeste argumentet** kommer sist, og vis hvorfor det er sterkest.|Det sterkeste argumentet kommer sist
i|5|Skriv for en leser som er **uenig**: Begynn med noe dere er enige om.|Jeg begynner med noe leseren er enig i
f|1|Bruk minst **to replikker**.|Jeg har minst to replikker
f|1|Hold deg til **ett sted** og høyst tre personer.|Novellen har ett sted og høyst tre personer
f|2|Begynn **midt i** handlingen.|Teksten begynner midt i handlingen
f|2|Bruk minst **tre sanser** i skildringene.|Jeg har brukt tre sanser
f|3|Vis hva personen føler gjennom det den **gjør**.|Følelsene vises gjennom handling
f|3|Bruk en **gjenstand** som symbol.|En gjenstand er et symbol
f|4|La det **viktigste** være usagt.|Det viktigste er ikke sagt rett ut
f|4|Lag en **åpen slutt** som likevel føles ferdig.|Slutten er åpen, men føles ferdig
f|5|Skriv i **presens**, og la et kort tilbakeblikk stå i preteritum.|Jeg bruker presens og ett tilbakeblikk
f|5|La leseren forstå noe hovedpersonen **ikke** forstår.|Leseren forstår mer enn hovedpersonen`);
/* ==================== Flere måter å spørre på: sjangrer, setninger og eksamen ==================== */
/* ---------- Samme emne i tre sjangrer ----------  emne | artikkel | essay | kåseri | og titlene i samme rekkefølge */
const EMNE = medGrad(`
søvn|Ungdom trenger mer søvn enn voksne, og kroppen bruker natta til å reparere seg.|Hvor er jeg egentlig når jeg sover? Noen må jo passe på meg imens.|Vekkerklokka og jeg har et anstrengt forhold. Den begynner alltid.|Derfor trenger vi søvn|Der ingen har vært|Klokka kvart på krig
matpakka|Brødskiver med pålegg har vært vanlig skolemat i Norge i flere generasjoner.|Mor smurte matpakka mi i ti år. Når sluttet jeg å si takk?|Brunosten min har vært med på tre skoleturer. Den begynner å få egne venner.|Matpakkas historie|Det vi får uten å be|Osten som ikke ville hjem
regn|På Vestlandet faller det mye regn fordi fuktig luft blir presset opp langs fjellene.|Jeg liker lyden av regn best når jeg er inne. Hva sier det om meg?|Paraplyen min virker utmerket så lenge det ikke regner.|Hvorfor regner det mest i vest?|Lyden på taket|Paraplyens korte liv
venner|Forskning tyder på at nære vennskap er bra for helsa.|Kan to mennesker være venner uten å snakke sammen? Bestefar og hunden klarte det.|Jeg har 412 venner på nett. Ingen av dem ville hjelpe meg med flyttingen.|Vennskap og helse|Å være stille sammen|Flyttelass søker venner
# 3
tid|Et døgn er delt inn i 24 timer, og en atomklokke måler tida svært nøyaktig.|Fem minutter er kort på kino og langt hos tannlegen. Hvilke av dem er de ekte?|Jeg sparte ti minutter i går. Nå finner jeg dem ikke.|Slik måler vi tid|De lange minuttene|Etterlyst: ti minutter
orden|Rot kan gjøre det vanskeligere å konsentrere seg, viser flere undersøkelser.|Rommet mitt ble ryddig den dagen søsteren min flyttet ut. Jeg savner rotet.|Under senga mi bor det nå et samfunn med egen postkasse.|Rot og konsentrasjon|Etter søsteren min|Livet under senga
mot|Når vi blir redde, slår hjertet fortere, og musklene får mer blod.|Er den som hopper, modigere enn den som tør å la være?|I går tok jeg telefonen uten å vite hvem som ringte. Jeg regner med medalje.|Kroppen når du er redd|Å la være å hoppe|Helten som sa hallo
språk|Norge har to likestilte skriftspråk, bokmål og nynorsk.|Farmor har et ord ingen andre bruker. Hva skjer med det når hun er borte?|Dialekten min blir forstått av fire mennesker og en geit.|To språk i ett land|Et ord som går i arv|Geita forstår meg`, ([e, a, b, c, d, f, g]) => ({ e, t: [a, b, c], ti: [d, f, g] }));
const SJE = ["en artikkel", "et essay", "et kåseri"], SJH = ["Artikkelen forklarer med fakta og nøytral tone.", "Essayet går fra noe eget til et åpent spørsmål.", "Kåseriet overdriver og ler av noe hverdagslig."];
// Fire setninger der én bryter tonen: sjanger | setning | setning | setning | bruddet | hvorfor
const BRUDD = R(`
0|Honningbier lever i kolonier med tusenvis av arbeidere.|Når de besøker blomster, flytter de pollen fra plante til plante.|Mange matplanter er avhengige av denne hjelpen.|Personlig synes jeg de burde få medalje og kake.|Setningen er spøkefull og personlig. Artikkelen er saklig.
0|Jernbanen kom til mange norske byer på 1800-tallet.|Reisetida ble mye kortere enn med hest og båt.|Byer langs linja vokste raskt.|Er vi ikke alle på vei et sted, dypest sett?|Setningen er et åpent, filosofisk spørsmål. Den hører til i et essay.
0|Kaffe inneholder koffein, som virker oppkvikkende.|Virkningen varer i flere timer.|Derfor kan kaffe om kvelden gjøre det vanskelig å sovne.|Far er uansett ikke et menneske før tredje koppen.|Overdrivelsen hører til i et kåseri.
1|Jeg fant den gamle dagboka mi i går.|Jenta som skrev den, ville jeg gjerne ha snakket med.|Hvor blir det av dem vi har vært?|Dagbøker selges i bokhandler og på nett.|Setningen er en tørr opplysning uten tanker.
1|Bestemor går den samme turen hver dag.|Jeg har spurt om hun ikke blir lei.|Kanskje er det ikke veien som er ny, men hun.|Derfor krever jeg at kommunen asfalterer stien nå.|Setningen argumenterer. Essayet undrer seg uten å kreve noe.
1|Når jeg låser døra, sjekker jeg den to ganger.|Hva er det jeg er redd for å miste?|Kanskje er det ikke tingene, men følelsen av å høre til.|Ifølge produsenten har låsen fem års garanti.|Opplysningen om garantien er saklig og leder ikke tanken videre.
2|Ovnen vår har sju programmer. Vi bruker to.|De fem andre er til pynt, tror far.|En gang prøvde han program fire, og vi snakker ikke om det.|En stekeovn bruker vanligvis mellom to og tre kilowatt.|Setningen er en teknisk opplysning og bryter den lette tonen.
2|Katten min har kjøpt seg hus. Vi får bo der gratis.|Hun krever frokost klokka fem og kommer med klager klokka seks.|I fjor sa hun opp leieavtalen fordi vi hadde flyttet en stol.|Katter ble tamme for flere tusen år siden.|Den saklige opplysningen passer i en artikkel.`);
// Tittel | tekst | sjanger | neste setning | feil | feil | grep | feil | feil
const SJT = R(`
Heisen|Det finnes to regler i heisen vår. Du skal se rett fram, og du skal aldri, under noen omstendigheter, si hei. I går hilste jeg likevel. Mannen fra fjerde etasje gikk av i andre.|2|Jeg tror han fortsatt tar trappa.|En heis har vanligvis en motvekt som gjør arbeidet lettere.|Hva er det med oss mennesker som gjør at vi frykter det nære?|overdrivelse av noe hverdagslig|henvisning til forskning|et symbol som går igjen
Myr|En myr består av døde planter som ikke er helt brutt ned. Fordi det er vått og lite oksygen der, går nedbrytningen svært sakte. Derfor lagrer myra store mengder karbon.|0|Når en myr blir drenert, kan noe av karbonet slippe ut igjen.|Myra og jeg har aldri vært venner, spesielt ikke støvlene mine.|Kanskje er vi alle litt som en myr.|forklaring av årsak og følge|selvironi|retoriske spørsmål
Nøkkelen|Jeg har en nøkkel i lomma som ikke passer noe sted. Den var til huset vi flyttet fra. Hver gang jeg skal kaste den, legger jeg den tilbake. Hva er det jeg tror den kan åpne?|1|Kanskje er det ikke huset jeg vil inn i, men året.|En nøkkel lages av messing eller stål.|Nå har jeg så mange nøkler at buksa faller ned.|en gjenstand som får en større betydning|tall og statistikk|en oppfordring til leseren
Treningsklærne|I januar kjøpte jeg nye joggesko. Selgeren sa at de var laget for maraton. Jeg nikket alvorlig. Siden har de vært med på mye: til butikken, til postkassen og én gang helt til bussen.|2|Selgeren hadde rett, de tåler det meste.|Et maraton er 42 195 meter langt.|Hvorfor løper vi, og hva løper vi egentlig fra?|selvironi|kildehenvisning|besjeling av naturen
Pauser|Musikk består av toner, men også av pauser. Uten dem ville alt vært én lang lyd. Læreren min pleide å si: «Spill stillheten også.» Jeg skjønte det ikke da. Gjør jeg det nå?|1|Kanskje er det i pausene vi hører hva noen har sagt.|En helpause varer like lenge som en helnote.|Selv spiller jeg pauser helt feilfritt.|et minne som leder til en tanke|en overdreven klage|en oppramsing av fakta
Papir|Papir kan brukes på nytt flere ganger, men fibrene blir kortere for hver runde. Til slutt er de for korte til å holde sammen. Derfor blandes det ofte inn nye fibrer i resirkulert papir.|0|Mye av emballasjen vi bruker, består av slike blandinger.|Tenk om vi også ble litt kortere hver gang vi begynte på nytt.|Jeg resirkulerte leksene mine i fjor, men læreren kjente dem igjen.|forklaring steg for steg|et åpent spørsmål|en spøk med leseren`);
const sjg = {
  kj: (r, n) => klass(r, n, SJANG, SJN, { sp: x => `Hvilken sjanger passer dette til?\n*${x}*`, finn: k => `Hva kjennetegner **${["artikkelen", "essayet", "kåseriet"][k]}**?`, sort: "Hvilken sjanger hører kjennetegnet til?", hint: "Vil teksten forklare, undre seg eller underholde?" }),
  ut: (r, n) => klass(r, n, UTDR, SJN, { sp: x => `Hvilken sjanger er dette utdraget fra?\n*${x}*`, finn: k => `Hvilket utdrag er fra **${SJE[k]}**?`, hint: "Kjenn på tonen: saklig, undrende eller spøkefull?" }),
  apning: (r, n) => { const x = r.av(paaGrad(EMNE, n, 4)), k = r.hel(0, 2); return V(`Emnet er **${x.e}**. Hvilken åpning passer i **${SJE[k]}**?`, x.t[k], x.t.filter((_, i) => i !== k), SJH[k], { hint: "Vil åpningen forklare, undre seg eller underholde?", hvis: Object.fromEntries([0, 1, 2].filter(i => i !== k).map(i => [x.t[i], `Dette er åpningen på ${SJE[i]}.`])) }); },
  tittel: (r, n) => { const x = r.av(paaGrad(EMNE, n, 4)); return { type: "par", sp: `Tre tekster handler om **${x.e}**. Hvilken tittel passer til hvilken sjanger?`, par: SJN.map((s, k) => [s, x.ti[k]]), hint: "En artikkeltittel sier hva du får vite.", losning: SJH.join(" ") }; },
  omskriv: (r, n) => { const x = r.av(paaGrad(EMNE, n, 8)), [a, b] = r.trekk([0, 1, 2], 2), c = 3 - a - b, y = r.av(EMNE.filter(z => z !== x)); return V(`Dette er fra **${SJE[a]}** om ${x.e}:\n*${x.t[a]}*\nHvilken setning tar opp **samme emne** i **${SJE[b]}**?`, x.t[b], [x.t[c], y.t[b]], `${SJH[b]} Emnet er fortsatt ${x.e}.`, { hint: "Både emnet og sjangeren må stemme.", hvis: { [x.t[c]]: `Emnet stemmer, men dette er ${SJE[c]}.`, [y.t[b]]: "Sjangeren stemmer, men emnet er et annet." } }); },
  brudd: (r) => { const x = r.av(BRUDD), i = r.hel(1, 2), s = [...x.slice(1, 1 + i), x[4], ...x.slice(1 + i, 4)]; return V(`Avsnittet er fra **${SJE[+x[0]]}**. Hvilken setning **bryter med sjangeren**?`, x[4], x.slice(1, 4), x[5], { fig: bokser([["", s.join(" "), "graa"]]), hint: "Les avsnittet høyt inni deg. Hvor skifter tonen?" }); },
  tekst: (r) => { const x = r.av(SJT), k = +x[2]; return { passasje: { tittel: x[0], tekst: x[1] }, deler: r.trekk([V("Hvilken sjanger er teksten?", SJN[k], ulikt(SJN, SJN[k]), SJH[k], { valg: SJN, hint: "Hva vil skribenten med teksten?" }), V("Hvilken setning passer best som **neste** setning?", x[3], [x[4], x[5]], `Fortsettelsen må ha samme tone. ${SJH[k]}`, { hint: "Fortsettelsen må ha samme tone som resten." }), V("Hvilket **grep** er tydeligst i teksten?", stor(x[6]), [stor(x[7]), stor(x[8])], `Teksten er **${SJE[k]}**, og grepet er ${x[6]}.`, { hint: "Finn et sted i teksten der du kan peke på grepet." })], 2) }; }
};
const sjangm = (n, r) => sjg[r.av([, ["kj", "kj", "ut"], ["kj", "ut", "apning", "tittel"], ["ut", "apning", "tittel", "omskriv"], ["omskriv", "brudd", "ut"], ["tekst", "brudd", "omskriv"]][n])](r, n);

/* ---------- Setningsbygning på høyere nivå ---------- */
const TELLB = medGrad(`
Etter en lang dag på sjøen sovnet hun i køya.|0|*Etter en lang dag på sjøen* har ikke noe verbal, så det er ingen leddsetning.
Vi spiste, ryddet og gikk.|0|Setningen har tre verbal, men ett subjekt og ingen leddsetning.
Hvis du fryser, kan du låne jakka mi.|1|Leddsetningen er *Hvis du fryser*.
Da vi kom fram, var døra låst, og ingen svarte.|1|Bare *Da vi kom fram* er en leddsetning. De to andre er helsetninger.
Selv om det var sent, ringte hun fordi hun var redd.|2|Leddsetningene er *Selv om det var sent* og *fordi hun var redd*.
Han sa at han ville komme hvis det ikke regnet.|2|Leddsetningene er *at han ville komme* og *hvis det ikke regnet*.
Læreren forklarte oppgaven én gang til.|0|Det er ett verbal: *forklarte*.
Hun visste ikke hvem som hadde ringt, men hun kjente igjen nummeret.|1|Leddsetningen er *hvem som hadde ringt*.
Jeg lurer på om hun vet at vi er her.|2|Leddsetningene er *om hun vet …* og, inni den, *at vi er her*.
Hunden som bjeffet da vi gikk forbi, bor i nabohuset.|2|Leddsetningene er *som bjeffet …* og, inni den, *da vi gikk forbi*.
Når du har lest boka som jeg lånte deg, vil jeg vite hva du synes.|3|Leddsetningene er *Når du har lest boka*, *som jeg lånte deg* og *hva du synes*.
Han lo da jeg sa at jeg trodde at jorda var flat.|3|Leddsetningene er *da jeg sa …*, *at jeg trodde …* og *at jorda var flat*.`, ([s, k, h]) => ({ s, k: +k, h }));
// Skribenten vil framheve … | beste setning | svakere | svakere
const VEKT = R(`
at det var **Amina** som gjorde det|Det var Amina som fant løsningen.|Løsningen ble funnet i går av noen i klassen.|I går fant Amina løsningen etter en stund.
at det skjedde **i går**|I går stengte butikken.|Butikken, som stengte i går, var liten.|Butikken på hjørnet stengte i går kveld.
at det var **helt stille**|Stille. Ikke en lyd.|Rommet var mørkt, stille og litt kaldt.|Det var stille i rommet mens vi ventet på bussen.
at det var **boka** hun savnet|Det var boka hun savnet.|Hun savnet boka og noen andre ting.|Hun savnet å lese i den boka.
at **ingen** svarte|Ingen svarte. Ikke én.|Vi ventet på svar en stund før vi gikk videre.|Det var vanskelig å få svar av dem.
at han gikk **likevel**|Alle advarte ham. Han gikk likevel.|Alle som så ham gå, advarte ham.|Han gikk etter at alle hadde snakket med ham.
at det tok **tre år**|Tre år tok det.|Det tok en god stund, omtrent tre år eller så.|Arbeidet, som tok tre år, er nå ferdig.
at det bare var **én** igjen|Én var igjen. Bare én.|De fleste var borte, men det var én igjen et sted.|Den som var igjen, hadde rød lue.`);
// Tre setninger | god sammenslåing | lang remse | endret mening
const TRIO = R(`
Katten er svart. Den heter Pelle. Den sover på ovnen.|Den svarte katten Pelle sover på ovnen.|Katten er svart og heter Pelle og sover på ovnen.|Katten Pelle er svart fordi den sover på ovnen.
Det snødde. Bussen var forsinket. Vi rakk filmen.|Selv om snøen forsinket bussen, rakk vi filmen.|Det snødde og bussen var forsinket og vi rakk filmen.|Vi rakk filmen fordi snøen forsinket bussen.
Hun er tolv år. Hun spiller sjakk. Hun slo rektor.|Den tolv år gamle sjakkspilleren slo rektor.|Hun er tolv år og hun spiller sjakk og hun slo rektor.|Rektor, som er tolv år, tapte i sjakk.
Huset er gammelt. Det ligger ved elva. Det skal rives.|Det gamle huset ved elva skal rives.|Huset er gammelt og ligger ved elva og det skal rives.|Huset ved elva skal rives selv om det er gammelt.
Jeg fant et brev. Det lå i en bok. Boka var fra 1940.|I en bok fra 1940 fant jeg et brev.|Jeg fant et brev og det lå i en bok og boka var fra 1940.|Jeg fant et brev fra 1940 i en bok.
Han var nervøs. Han gikk på scenen. Han glemte ikke ett ord.|Han var nervøs da han gikk på scenen, men glemte ikke ett ord.|Han var nervøs og han gikk på scenen og han glemte ikke ett ord.|Han glemte ikke ett ord fordi han var nervøs på scenen.
Læreren var syk. Vi fikk vikar. Vikaren spilte trommer.|Da læreren var syk, fikk vi en vikar som spilte trommer.|Læreren var syk og vi fikk vikar og vikaren spilte trommer.|Læreren, som spilte trommer, var syk, så vi fikk vikar.
Sola gikk ned. Lyktene ble tent. Byen forandret seg.|Da sola gikk ned og lyktene ble tent, forandret byen seg.|Sola gikk ned og lyktene ble tent og byen forandret seg.|Byen forandret seg, så sola gikk ned og lyktene ble tent.`);
const stg = {
  bygd: (r, n) => klass(r, n, SBYGG, SNAVN, { sp: x => `Hvordan er setningen bygd?\n*${x}*`, finn: k => `Hva er **${["bare én helsetning", "to helsetninger bundet sammen", "en helsetning med en leddsetning inni"][k]}**?`, sort: "Hvordan er setningene bygd?", hint: "Tell verbalene, og se etter ord som *og, men* eller *fordi, da, som*." }),
  slaa: (r) => { const x = r.av(SLAA); return V(`Slå sammen setningene så de viser **${x[1]}**.\n*${x[0]}*`, x[2], [x[3], x[4]], { t: `Setningen skal vise ${x[1]}: **${x[2]}**` }, { hint: "Hva skjer med meningen når du bytter bindeord?" }); },
  rytme: (r) => { const x = r.av(RYTME); return V("Hvilket avsnitt har best **rytme**?", x[0], [x[1], x[2]], "Avsnittet blander korte og lange setninger og begynner dem på ulike måter. Den korteste setningen får ekstra trykk.", { hvis: { [x[1]]: "Alle setningene er like korte. Da hakker teksten.", [x[2]]: "Alt henger sammen i én lang rekke med *og*. Da mister leseren pusten." }, hint: "Les dem høyt inni deg." }); },
  som: (r) => { const x = r.av(RELA); return { type: "tekst", sp: `Slå sammen til én setning med **som**. Begynn med *${x.a} som …*\n*${x.to}*`, svar: [x.s, x.s2, x.s.replace(" som ", ", som "), x.s2.replace(" som ", ", som ")], noye: true, tegn: [","], hint: "Husk komma etter leddsetningen.", losning: { t: "Opplysningen blir en leddsetning med *som*, og kommaet står etter den.", f: setn([x.a, [`som ${x.b}`, "oransje", "leddsetning"], K, x.c + "."]) } }; },
  start: (r) => { const x = r.av(LEDDS); return { type: "tekst", sp: `Varier starten: Begynn med leddsetningen.\n*${x.bak}*`, svar: x.s, noye: true, tegn: [","], hint: `Begynn med *${x.sub}*, og husk komma etter leddsetningen.`, losning: lsLos(x) }; },
  tell: (r) => { const x = r.av(TELLB); return { type: "tall", sp: `Hvor mange **leddsetninger** er det i setningen?\n*${x.s}*`, svar: x.k, hint: "En leddsetning har subjekt og verbal, men kan ikke stå alene. Det kan være ingen.", losning: x.h }; },
  vekt: (r) => { const x = r.av(VEKT); return V(`Du vil framheve ${x[0]}. Hvilken setning gjør det best?`, x[1], [x[2], x[3]], "Det viktigste får trykk når det står **først**, står i en **kort setning**, eller blir løftet fram med *Det var … som*.", { hint: "Hva hører leseren tydeligst når du leser setningen høyt?" }); },
  trio: (r) => { const x = r.av(TRIO); return V(`Hvilken setning binder disse sammen på den **beste** måten?\n*${x[0]}*`, x[1], [x[2], x[3]], { t: "En god setning viser hva som er viktigst, og sier det samme som de korte setningene.", f: setn([[x[1], "gronn"]], { s: 17 }) }, { hint: "Se etter en setning som flyter godt uten å endre meningen.", hvis: { [x[2]]: "Alt er riktig, men setningen er en lang remse med *og*.", [x[3]]: "Denne sier noe annet enn de tre setningene." } }); }
};
const setnm = (n, r) => stg[r.av([, ["bygd", "slaa", "start"], ["bygd", "slaa", "start", "rytme"], ["som", "rytme", "bygd", "trio"], ["som", "tell", "vekt", "trio"], ["tell", "vekt", "trio", "som"]][n])](r, n);

/* ---------- Eksamen: forstå bestillingen ---------- */
// Utdrag fra et elevsvar | bestillingen det svarer på
const BESTU = R(`
På den ene siden gir lekser øving. På den andre siden tar de tid fra søvn og trening.|drøft
Et fylke blir styrt av et fylkesting som innbyggerne har valgt.|gjør rede for
Begge novellene handler om sorg, men bare den ene slutter med håp.|sammenlign
Derfor må kommunen bygge gangvei før noen blir skadd.|argumenter
Den låste døra kan være et bilde på alt hun ikke tør å si.|tolk
Novella har få replikker og ytre synsvinkel. Det skaper avstand til personene.|analyser
Filmen er godt spilt, men slutten er for enkel til å overbevise.|vurder
Tåka lå lavt over kaia, og det luktet tang og diesel.|skildre
Kanskje er det ikke ensomheten jeg er redd for, men stillheten som følger med?|reflekter over
Kort sagt sier artikkelen at søvn er viktigere enn mange tror.|oppsummer`);
// Oppgave | må være med ; … | hører ikke hjemme ; …
const OPPG = R(`
**Tolk** novella i heftet, og **kommenter virkemidlene**. Bruk sitater.|Hva novella kan bety;Virkemidler og hva de gjør;Korte sitater fra teksten|En ny slutt som du har diktet;Hvor mange sider novella har
Skriv et **leserinnlegg** om busstilbudet der du bor. **Svar på et motargument**.|En tydelig mening;Begrunnelser;Et motargument med svar|En hovedperson med en hemmelighet;En åpen slutt uten svar
Skriv en **fagartikkel** om et språk som blir brukt i Norge. Bruk **minst to kilder**.|Fakta om språket;Henvisninger til kildene;En liste over kildene|Replikker mellom to personer;En vits i hvert avsnitt
**Sammenlign** de to diktene. Skriv om **tema** og **språk**, og ta med **egne synspunkter**.|Likheter og forskjeller;Hva diktene handler om;Hva du selv mener|En gjenfortelling linje for linje;Bare det diktet du liker best
Skriv en **novelle** der været spiller en viktig rolle. Den skal ha et **tilbakeblikk**.|Få personer og én konflikt;Vær som betyr noe for historien;En scene fra tidligere|En kildeliste;En konklusjon med argumenter
Skriv en **tale** til åpningen av et bibliotek. Bruk **minst to retoriske virkemidler**.|En hilsen til dem som hører på;Virkemidler som gjentakelse og kontrast;Hvorfor biblioteket betyr noe|Mellomtitler i hvert avsnitt;En innholdsfortegnelse
**Drøft på nynorsk** om ungdom bør ha sommerjobb.|Argumenter for;Argumenter mot;Nynorsk i hele teksten|Bare argumentene du er enig i;Bokmål i innledningen
**Gjør rede for** hva et essay er, og **skriv et kort essay**.|En forklaring av sjangeren;Et eget essay;Tanker som ikke får et sikkert svar i essayet|Et motargument med tilsvar;En gjenfortelling av tre romaner`).map(x => ({ o: x[0], ja: x[1].split(";"), nei: x[2].split(";") }));
// Oppgave | elevens start | hva er problemet | feil | feil
const SVAK = R(`
**Drøft** om skolen bør begynne senere.|Skolen bør begynne klokka ti. Ungdom er trøtte. Derfor er det feil å begynne klokka åtte.|Eleven ser bare saken fra én side.|Eleven skriver for saklig.|Eleven tar opp et annet emne.
**Tolk** diktet i heftet.|Først går jeg-et ut. Så ser jeg-et på månen. Til slutt går jeg-et inn igjen.|Eleven gjenforteller i stedet for å tolke.|Eleven bruker for mange fagord.|Eleven sammenligner med et annet dikt.
Skriv en **fagartikkel** om bier.|Jeg synes bier er helt fantastiske! Alle burde elske dem like høyt som meg.|Tonen er for personlig for sjangeren.|Teksten har for mange kilder.|Teksten er for nøytral.
**Sammenlign** de to artiklene.|Den første artikkelen handler om havet. Den er skrevet av en forsker og har fem avsnitt.|Eleven skriver bare om den ene teksten.|Eleven er for kritisk til begge tekstene.|Eleven argumenterer for en sak.
Skriv et **essay** om tid.|Et døgn har 24 timer. En time har 60 minutter. Et minutt har 60 sekunder.|Teksten har bare fakta og ingen egne tanker.|Teksten stiller for mange spørsmål.|Teksten er for personlig.
Skriv en **novelle**.|Handlingen går over tre generasjoner, fire land og elleve personer.|Handlingen er for stor for sjangeren.|Novella har for få personer.|Novella mangler kildeliste.
Skriv et **leserinnlegg** om skolegården.|Skolegården har en benk, to trær og en port. Den ligger på nordsiden av skolen.|Det mangler en mening.|Det mangler en kildeliste.|Teksten angriper en person.
**Gjør rede for** hva retorikk er.|Retorikk er kjedelig, og vi burde heller lære å lage mat.|Eleven sier sin egen mening i stedet for å forklare.|Eleven forklarer for grundig.|Eleven bruker for mange fagord.`);
const eks = {
  ord: (r) => { const x = r.av(BEST); return V(`I oppgaven står det **${x[0]}**. Hva skal du gjøre?`, stor(x[1]), r.trekk(BEST.filter(y => y !== x), 3).map(y => stor(y[1])), `**${stor(x[0])}** betyr: ${x[1]}.`, { hint: "Hva ville leseren forvente av en slik tekst?" }); },
  par: (r) => { const l = r.trekk(BEST, 4); return { type: "par", sp: "Hva betyr ordet i oppgaveteksten?", par: l, hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell([["Bestilling", "Det betyr"], ...l]) } }; },
  utdrag: (r) => { const x = r.av(BESTU), b = BEST.find(y => y[0] === x[1]); return V(`En elev skriver slik:\n*${x[0]}*\nHvilken **bestilling** svarer setningen på?`, stor(x[1]), r.trekk(BEST.filter(y => y !== b && !(/^(tolk|analyser)$/.test(y[0]) && /^(tolk|analyser)$/.test(x[1]))), 3).map(y => stor(y[0])), `**${stor(x[1])}** betyr: ${b[1]}.`, { hint: "Hva gjør eleven i setningen: forklarer, vurderer, sammenligner …?" }); },
  raad: (r, n) => klass(r, n, RAAD, ["Lurt", "Ikke lurt"], { sp: x => `Er dette lurt på en skriveprøve?\n*${x}*`, finn: k => `Hva er **${k ? "ikke lurt" : "lurt"}** på en skriveprøve?`, hint: "Hjelper det deg med å svare på oppgaven?" }),
  rekke: (r, n) => { const l = n < 3 ? r.trekk(FASER, 4).sort((a, b) => FASER.indexOf(a) - FASER.indexOf(b)) : FASER; return { type: "rekke", sp: "I hvilken rekkefølge bør du arbeide?", svar: l, hint: "Hva må være på plass før du kan skrive?", losning: "Først forstå, så planlegge, så skrive, og til slutt gjøre teksten bedre. Språkfeil retter du sist, for da vet du hvilke setninger som blir med." }; },
  disp: (r, n) => { const x = r.av(TYPE), a = r.trekk(TYPE.filter(y => y !== x), n < 3 ? 2 : 3); return V(`Hvilken **disposisjon** passer til oppgaven?\n${x[0]}`, x[1], a.map(y => y[1]), `Bestillingen avgjør. **${x[1]}** følger det sjangeren krever.`, { hint: "Finn sjangeren i oppgaven først." }); },
  tid: (r) => { const h = r.hel(3, 5), m = h * 60, p = m / 6, tid = x => `${Math.floor(x / 60) ? `${Math.floor(x / 60)} t` : ""}${x % 60 ? `${x >= 60 ? " " : ""}${x % 60} min` : ""}` || "0 min", plan = (a, b, c) => `Planlegge ${tid(a)}, skrive ${tid(b)}, lese gjennom ${tid(c)}`; return V(`Si at du har **${tallord(h)} timer**. Hvilken tidsplan er lurest?`, plan(p, m - 2 * p, p), [plan(0, m, 0), plan(m / 2, m / 2, 0), plan(5, m / 2, m / 2 - 5)], { t: "Du trenger tid til å planlegge, mest tid til å skrive, og nok tid til å lese gjennom.", f: F.tabell([["Planlegge", "Skrive", "Lese gjennom"], [tid(p), tid(m - 2 * p), tid(p)]]) }, { hint: "Er det satt av nok tid til alle tre delene, og mest til skrivingen?" }); },
  krav: (r) => { const x = r.av(OPPG); return { type: "flervalg", sp: `Hva **må** være med i svaret?\n${x.o}`, riktige: x.ja, feil: x.nei, hint: "Finn alle bestillingene i oppgaven. Det er mer enn én.", losning: `Oppgaven ber om: ${x.ja.map(y => liten(y)).join(", ")}.` }; },
  svak: (r) => { const x = r.av(SVAK); return V(`Oppgave: ${x[0]}\nEleven skriver: *${x[1]}*\nHva er **hovedproblemet**?`, x[2], [x[3], x[4]], `${x[2]} Les verbet eller sjangeren i oppgaven en gang til før du skriver videre.`, { hint: "Sammenlign bestillingen med det eleven faktisk gjør." }); },
  rad: (r) => { const x = r.av(SVAK), y = r.trekk(SVAK.filter(z => z !== x), 2); return { type: "par", sp: "Hva er problemet i hvert svar?", par: [x, ...y].map(z => [`${z[0].replace(/\*\*/g, "")} – «${z[1]}»`, z[2]]), hint: "Se på verbet eller sjangeren i oppgaven.", losning: "Problemet er at svaret ikke gjør det oppgaven ber om." }; }
};
const eksm = (n, r) => eks[r.av([, ["ord", "raad", "disp"], ["ord", "utdrag", "rekke", "raad"], ["utdrag", "par", "disp", "raad"], ["krav", "tid", "utdrag", "disp"], ["krav", "svak", "svak", "tid", "rad"]][n])](r, n);

/* ---------- Nynorsk 5: hele setninger på de øverste gradene ----------  andre gode ord som også er riktige */
const NN5ALT = { vi: ["me"], byrja: ["begynte", "starta"], kjende: ["kjente"], kraftig: ["sterk"], menneske: ["folk"], steikjer: ["steiker"], etast: ["bli eten"], jobbar: ["arbeider", "arbeidar"], derfor: ["difor"], reiser: ["dreg", "drar", "fer"], saman: ["i lag"], rista: ["riste", "skalv"], fall: ["datt"], møter: ["treffer"], sakte: ["langsamt"], søstera: ["systera", "søster", "syster"], synest: ["tykkjer"], lage: ["laga"], lese: ["lesa"], bli: ["verte", "verta"], blir: ["vert"] };
const nn5 = (() => { let l; return () => l || (l = NNPAR.filter(y => nnAnt(y.n) > 1).map(y => ({ bm: y.b, nn: y.n, alt: NN5ALT }))); })();
const nn5m = (n, r, gammel) => n < 4 || r.sjanse(n < 5 ? .5 : .15) ? gammel() : SETM[r.av(n < 5 ? ["rett", "fyll", "skriv"] : ["skriv", "skriv", "rett"])](r, n, nn5());
}
