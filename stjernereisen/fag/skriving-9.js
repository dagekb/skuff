/* Stjernereisen: skriving, 9. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-9.js. */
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
// Tidslinje: [[plass 0–100, tekst, farge, "over"/"under"], …]
const tidslinje = (l, { naa = 70, d = .3 } = {}) => F.svg(440, 132, F.linje(10, 66, 430, 66, { pil: true }) + F.linje(20 + naa * 4, 52, 20 + naa * 4, 80, { b: 4 }) + F.tx(20 + naa * 4, 100, "nå", { s: 16 }) + l.map(([x, t, f, o], i) => A.inn(`<circle cx="${20 + x * 4}" cy="66" r="9" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>` + F.tx(20 + x * 4, o === "under" ? 124 : 40, t, { s: 17, f, a: x > 85 ? "end" : x < 15 ? "start" : "middle" }), d + i * .7)).join(""), { alt: "Tidslinje", maks: 520 });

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
const KLISTE = (r) => { const [e, f] = r.av([["Solheim", "Anna"], ["Haugen", "Per"], ["Ahmed", "Yasmin"], ["Lie", "Torunn"], ["Nguyen", "Minh"], ["Utsi", "Elle"], ["Berg", "Jonas"], ["Kowalska", "Ewa"]]), t = r.av(["Livet i fjæra", "Vikinger og veier", "Hvorfor vi drømmer", "Fjellets planter", "Byen under jorda", "Slik flyr fuglene", "Isbreer i endring", "Kunsten å lytte"]), a = r.hel(2008, 2025), g = r.av(["Fjordlys forlag", "Nordvind forlag", "Granbar forlag", "Kompass forlag"]); return { e, f, t, a, g, s: `${e}, ${f} (${a}). *${t}*. ${g}.` }; };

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
  id: "s9-virkemidler", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Retoriske virkemidler", ikon: "( ! )", om: "Grep som får leseren med seg.",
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
  id: "s9-drofting", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Å drøfte", ikon: "+ / –", om: "Se saken fra flere sider før du konkluderer.",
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
  id: "s9-klart-spraak", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Klart og presist språk", ikon: "A a", om: "Si det enkelt, og si akkurat det du mener.",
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
  id: "s9-synsvinkel", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Synsvinkel og frampek", ikon: "jeg", om: "Hvem ser, og hva får leseren ane?",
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
  id: "s9-sitat", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Sitat og kildeliste", ikon: "❝", om: "Lån ord på en ærlig måte.",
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
    return fyll1(r, n, [x[0], N4R[x[1]]], { sp: x[1] === "g" ? "Hva er **best** nynorsk?" : "Velg riktig nynorsk form.", rett: "Noe er ikke riktig nynorsk. Rett setningen.", hint: { p: "Passiv på nynorsk har to ord.", i: "Det står et hjelpeverb foran.", v: "Skjedde det før eller nå? Hva heter *ble* på nynorsk?", e: "Hvilket kjønn har substantivet, og er det entall eller flertall?", g: "Nynorsk unngår *-s* for å vise hvem som eier.", t: "Hvilket ord er bokmål?" }[x[1]] });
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
const LAAN = R(`betale|0\narbeid|0\nspråk|0\nborger|0\nfrokost|0\nbukse|0\nkrig|0\nbegynne|0\nsnakke|0\nsmake|0\nsjåfør|1\nparaply|1\nbillett|1\nparfyme|1\ngarasje|1\nrestaurant|1\nsjalu|1\nbalkong|1\njobb|2\nstreik|2\nteip|2\nkeeper|2\npodkast|2\nstress|2\njogge|2`).map(x => [x[0], +x[1], ["Ordet kom fra **lavtysk** i middelalderen, da hansakjøpmennene handlet i Norge.", "Ordet kom fra **fransk**, som lenge var motespråket i Europa.", "Ordet kom fra **engelsk**, slik mange ord har gjort de siste 150 årene."][+x[1]]]);
const AAR = R(`1814|Norge får sin egen grunnlov\n1842|Ivar Aasen begynner å samle dialekter\n1885|Landsmål og dansk-norsk blir likestilt\n1929|Navnene bokmål og nynorsk blir vedtatt\n2002|Samnorsk er ikke lenger et mål\n2022|Språkloven trer i kraft`);
ferdighet({
  id: "s9-spraakhistorie", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Hvorfor har vi to skriftspråk?", ikon: "år", om: "Fra runer til bokmål og nynorsk.",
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
k|Skriv en monolog der noen prøver å **overbevise seg selv** om noe.|Jeg gruer meg ikke. Ikke i det hele tatt. Det er bare en scene. Planker. Noen lamper. Folk sitter jo i stoler hver dag, det er ikke noe farlig med dem.\\n\\nOg jeg kan teksten. Jeg kan den i søvne. Jeg sa den til katten i går, og katten gikk ikke før halvveis.\\n\\nEr det så varmt her inne? Nei. Det er helt vanlig varmt.\\n\\nHvis jeg glemmer noe, sier jeg bare det neste. Det første ordet er. Det første ordet.\\n\\nJeg gruer meg ikke.`).map(x => ({ ty: x[0], sp: x[1], eks: x[2].replace(/\\n/g, "\n"), min: x[0] === "d" ? 90 : 70, sjekk: x[0] === "d" ? SJD9 : /frampek/.test(x[1]) ? SJK9 : SJK9.map(y => /frampek/.test(y) ? "Jeg løser akkurat den utfordringen oppgaven gir" : y) }));
ferdighet({
  id: "s9-skriv", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Skriv: drøfting eller fortelling", ikon: "¶¶", om: "To måter å utforske noe på.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "Her får du enten en **drøfting** eller en **kreativ** oppgave. Les bestillingen nøye. Hva blir du bedt om å gjøre?", f: bokser([["Drøft", "Se saken fra flere sider og vei dem mot hverandre", "bla"], ["Skriv en fortelling", "Lag personer, sted og et øyeblikk som betyr noe", "rosa"]]) },
    { t: "**Til drøftingen:** Lag to spalter, for og mot. Finn så ut hva som *veier tyngst*, og hvorfor.", f: visD(DROFT[4]) },
    { t: "**Til fortellingen:** Velg synsvinkel før du begynner. Skriv den første setningen tre ganger, og bruk den beste.", f: linjer([[["Hun var redd.", "graa", "1"]], [["Hun telte skrittene bak seg.", "bla", "2"]], [["Det var ett skritt for mye.", "gronn", "3"]]]) },
    { t: "Les teksten **høyt** når du er ferdig. Der du snubler, vil leseren også snuble.", f: boble("👂", "Hørtes det bra ut?") }
  ],
  oppgave: (n, r) => frig(r, n, FRI9, KRAV9)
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
  par: (r, n, l, o) => { const m = []; r.bland(l.filter(y => y.ord && !/^å /.test(y.ord) && !(o.ikkePar || []).includes(rettOrd(y.s)))).forEach(y => { if (m.length < 4 && !m.some(z => z.ord === y.ord || rettOrd(z.s) === rettOrd(y.s))) m.push(y); }); return m.length < 3 ? SM.velg(r, n, l, o) : { type: "par", sp: o.par, par: m.map(x => [x.ord, lav(x)]), hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell(m.map(x => [x.ord, `{gronn:${lav(x)}}`]), { topp: false }) } }; }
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
  rett: (r, n, l) => { const x = r.av(l), s = steder(x.nn).map((_, i) => i), v = r.trekk(s, n > 4 ? Math.min(3, s.length) : Math.min(2, s.length)); return { type: "tekst", sp: `Rett setningen så alt blir nynorsk. ${stor(tallord(v.length))} steder er feil.`, start: medFeil(x.nn, v), svar: hel(x.nn), noye: true, hint: "Se etter bokmålsord og bokmålsendelser.", losning: setLos(x) }; },
  skriv: (r, n, l) => { const x = r.av(l.filter(y => hel(y.nn).length < (n > 4 ? 60 : 45))); return { type: "tekst", sp: `Skriv setningen på **nynorsk**.\n*${x.bm}*`, svar: alleSetn(x), haand: false, hint: `Setningen begynner slik: *${hel(x.nn).split(" ").slice(0, 2).join(" ")} …*`, losning: setLos(x) }; }
};
const SETPLAN = [, ["valg", "fyll", "bygg"], ["valg", "fyll", "bygg", "merk"], ["merk", "fyll", "bygg", "valg"], ["merk", "rett", "skriv"], ["skriv", "rett", "skriv"]];
const setmaskin = (bank, bare) => (r, n) => SETM[r.av((bare || SETPLAN)[n])](r, n, paaGrad(bank, n, 14));

// FRI SKRIVING med fem grader: minst antall ord øker, og hver grad har egne krav. krav[n] = [[krav, punkt i sjekklisten], …]
const FRIMIN = [, 40, 50, 60, 70, 75], nord = s => (s.match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length;
const frig = (r, n, bank, krav, sjekk) => { const l = bank.filter(x => nord(x.eks) >= FRIMIN[n]), x = r.av(l.length > 7 ? l : bank), k = r.av(krav[n][x.ty] || krav[n]); return { type: "fri", sp: `${x.sp}\n**Ekstra krav til teksten din:** ${k[0]}`, sjekk: [...r.trekk(x.sjekk || sjekk, 3), k[1]], eksempel: x.eks, min: Math.min(FRIMIN[n], nord(x.eks)), start: x.start }; };
/* ==================== Rettskriving og grammatikk ==================== */
const G5 = x => [, x, x, x, x, x];
/* ---------- Komma ----------  «,f» er et komma med regel f, «^2» er et sted der det er fristende, men galt å sette komma (regel 2) */
const KREG = {
  f: ["Leddsetning først", "Når en **leddsetning** står først, skal det være komma etter den. Kommaet viser hvor leddsetningen slutter.", "Begynner setningen med *når, hvis, da, fordi* eller et annet ord som innleder en leddsetning?"],
  i: ["Leddsetning midt i", "Etter en leddsetning som er **skutt inn** midt i en setning, skal det være komma.", "Hvor slutter leddsetningen som begynner med *som* eller *at*?"],
  h: ["To helsetninger", "Mellom **to helsetninger** som er bundet sammen med *og, eller, for* eller *så*, skal det være komma. Begge kunne stått alene.", "Kan begge delene stå alene som egne setninger?"],
  m: ["Foran men", "Foran **men** skal det være komma, både mellom setninger og mellom enkeltord.", "Finn ordet *men*."],
  o: ["Oppramsing", "I en **oppramsing** er det komma mellom leddene, men ikke foran *og*.", "Hvilke ord blir ramset opp?"],
  t: ["Tiltale, svarord og utrop", "**Navn du snakker til**, svarord som *ja* og *nei*, og utrop skilles ut med komma.", "Er det noen som blir snakket til, eller et svar eller utrop?"],
  r: ["Forklarende innskudd", "Et **innskudd** som forklarer noe, har komma på begge sider. Du kunne tatt det bort uten å ødelegge setningen.", "Hvilken del kan du ta bort?"],
  1: ["Ikke komma: samme subjekt", "Her gjør **samme subjekt** to ting. Det som står etter *og* eller *eller*, kan ikke stå alene. Da er det ikke komma.", "Har den andre delen sitt eget subjekt?"],
  2: ["Ikke komma: leddsetning sist", "Når en nødvendig leddsetning med *at, om, når, hvis* eller *som* står **til slutt**, er det ikke komma foran den.", "Står leddsetningen først eller sist?"],
  3: ["Ikke komma: ledd uten verb", "Det første leddet er langt, men det er **ingen leddsetning**, for det mangler verb. Da er det ikke komma.", "Er det et verb i den første delen?"],
  4: ["Ikke komma: foran å", "Foran **å** + infinitiv er det vanligvis ikke komma.", "Finn *å* og verbet etter."],
  5: ["Ikke komma: foran og i oppramsing", "I en oppramsing er det ikke komma foran **og** eller **eller** før det siste leddet.", "Er det en oppramsing?"]
};
const KRAD = medGrad(`
Når du kommer hjem,f må du ringe meg.
Hvis det regner,f blir vi inne.
Vi trenger mel,o egg^5 og melk.
Suppa var god,m men litt salt.
Sola skinte,h og fuglene sang.
Ali,t kan du hjelpe meg?
Nei,t jeg har ikke tid i dag.
Da klokka ringte,f våknet hele huset.
Hun tok på seg skoene^1 og gikk ut.
Jeg liker å lese,m men broren min foretrekker film.
Flagget var rødt,o hvitt^5 og blått.
Fordi bussen var forsinket,f kom vi for sent.
Vil du ha te,h eller skal jeg lage kakao?
Jeg håper^2 at du kommer.
Mamma,t hvor er nøklene?
Boka var tynn,m men vanskelig.
# 2
Boka som lå på bordet,i er min.
Jentene som vant løpet,i kommer fra Røros.
Læreren vår,r Kari Moen,r er også skuespiller.
Han satte seg ved vinduet^1 og så ut på regnet.
I går kveld ved den gamle brua^3 så vi en rev.
Mannen som bor ovenfor oss,i spiller trombone.
Det er gøy^4 å stå på ski.
Selv om vi tapte,f var stemningen god.
Vi pakket sekkene,h og far gjorde klar bilen.
Ja,t det stemmer.
Så snart isen er trygg,f går vi på skøyter.
Du får svar^2 når møtet er over.
Hun spiller fiolin,o fløyte^5 og trommer.
Turen var lang,m men utsikten var verdt det.
Hytta,r en rød stue fra 1890,r ligger ved vannet.
Elias,t du må skynde deg!
# 3
Etter tre lange uker med regn og vind^3 kom endelig sola.
Hunden min,r som egentlig er redd for vann,r hoppet rett i elva.
Forskerne som undersøkte isen,i fant spor av aske.
At hun kom så sent,f overrasket ingen.
Vi må skynde oss,h for toget går om fem minutter.
Han lurte på^2 om noen hadde ringt.
Hvis du vil,f kan du bli med,m men du må bestemme deg nå.
Det var vanskelig^4 å finne fram i tåka.
Oslo,r hovedstaden i Norge,r er også landets største by.
Alle som vil være med,i må melde seg på innen fredag.
På bordet i den mørke gangen^3 lå det et brev.
Hun ristet på hodet,o smilte^5 og gikk videre.
Å,t så fint det er her!
Jo mer du øver,f jo lettere blir det.
Det jeg liker best,i er de stille morgenene.
Mens de andre sov,f skrev Amina ferdig teksten.
# 4
Nabokatten,r en stor og sint hannkatt,r jager alle andre dyr.
Rektor sa^2 at skolen skulle stenge,m men hun forklarte ikke hvorfor.
Huset der de hadde bodd i tjue år,i ble solgt på én dag.
Da vi endelig kom fram,f var butikken stengt,h og ingen svarte på telefonen.
Etter den første lange og kalde natta i teltet^3 ville ingen fortsette.
Den som graver en grav for andre,i faller selv i den.
Hun gikk ut i gangen^1 og hentet jakka som hang ved døra.
Dersom du finner feil i teksten,f må du rette dem^2 før du leverer.
Tror du^2 at de kommer,h eller skal vi begynne uten dem?
Det er bedre^4 å spørre én gang for mye enn én gang for lite.
Spillet har flotte bilder,o god musikk^5 og en spennende historie.
Alt som glitrer,i er ikke gull.`, ([s]) => ({ s })).flatMap(x => {
  const ord = x.s.split(" ").map(w => /^(.+)([,^])([a-z0-9])$/.exec(w) || [w, w, "", ""]), m = ord.filter(w => w[2]).map(w => [w[2], w[3]]);
  const ren = i => { let k = -1, ut = []; for (let q = 0; q < ord.length; q++) { const w = ord[q], a = w[2] === "," ? w[1] + "," : w[1]; if (w[2] && ++k === i) { const nw = ord[++q], b = nw[2] === "," ? nw[1] + "," : nw[1]; if (nw[2]) k++; const med = `${w[1]}, ${b}`, u = `${w[1]} ${b}`; ut.push(w[2] === "," ? `[${med}|${u}]` : `[${u}|${med}]`); } else ut.push(a); } return ut.join(" "); };
  return m.map(([t, c], i) => { if (!KREG[c]) throw new Error("Ukjent kommaregel: " + x.s); return { fra: x.fra, s: ren(i), k: c, med: t === ",", antall: m.filter(y => y[0] === ",").length, koder: [...new Set(m.filter(y => y[0] === ",").map(y => y[1]))], flereR: new Set(m.map(y => y[1])).size > 1, kort: KREG[c][0], hvorfor: KREG[c][1], hint: KREG[c][2] }; });
});
const utenK = s => s.replace(/,/g, ""), KTXT = { velg: "Med eller uten komma?", velgAlle: "Med eller uten komma? Velg i hver setning.", hvilken: "Hvilken setning har riktig komma?", flere: "Hvilke setninger har riktig komma?", finnFeil: "Én av setningene har feil med komma. Hvilken?", rett: "Setningen har én kommafeil. Rett den.", rett2: "Det er én kommafeil i hver setning. Rett begge.", antall: "I hvor mange av setningene er kommaene riktige?", sorter: "Hvilken kommaregel viser setningen?" };
const kvalg = b => (r, n) => smaskin(r, n, KRAD, { ...KTXT, bare: G5(b) });
const khvorfor = (r, n) => { const x = r.av(paaGrad(KRAD, n)), ks = Object.values(KREG).map(y => y[0]).filter(y => /^Ikke/.test(y) !== x.med); return V(x.med ? `Hvorfor skal det være komma mellom **${rettOrd(x.s).replace(",", "** og **").replace("** ", "** ").replace(/\*\* og \*\* /, "** og **")}**?\n*${hel(x.s)}*` : `Hvorfor er det **ikke** komma etter **${rettOrd(x.s).split(" ")[0]}**?\n*${hel(x.s)}*`, x.kort, r.trekk(ulikt(ks, x.kort), 3), sLos(x), { hint: "Prøv å si regelen med dine egne ord først." }); };
const kmerk = (r, n) => { const x = r.av(paaGrad(KRAD, n).filter(y => y.med)), g = galeOrd(x.s)[0].split(" ")[0], m = medOrd(x.s, `\u0001${galeOrd(x.s)[0]}`).split(" "), i = m.findIndex(w => w[0] === "\u0001"); m[i] = g; return { type: "merk", sp: "Ett komma mangler. Trykk på ordet som skal ha komma **etter** seg.", biter: m, svar: [i], hint: x.hint, losning: sLos(x) }; };
const ktell = (r, n) => { const x = r.av(paaGrad(KRAD, n)); return { type: "tall", sp: `Hvor mange komma skal det være i setningen?\n*${utenK(hel(x.s))}*`, svar: x.antall, hint: "Finn helsetningene og leddsetningene først. Svaret kan være 0.", losning: { t: x.antall ? `Slik skal setningen være. ${x.antall === 1 ? "Det er ett" : `Det er ${tallord(x.antall)}`} komma.` : "Her skal det ikke være noe komma. " + x.hvorfor, f: visRett(x) } }; };
const kalle = (r, n) => { const x = r.av(paaGrad(KRAD, n, 40).filter(y => y.med && y.antall > (n > 4 ? 1 : 0))); return { type: "tekst", sp: x.antall > 1 ? `Sett inn de ${tallord(x.antall)} kommaene som mangler.` : "Sett inn kommaet som mangler.", start: utenK(hel(x.s)), svar: hel(x.s), noye: true, hint: x.antall > 1 ? "Se etter leddsetninger, innskudd, oppramsinger og *men*." : x.hint, losning: x.koder.map((c, i) => ({ t: KREG[c][1], f: i ? undefined : visRett(x) })) }; };
ferdighet({
  id: "s9-komma", fag: "skriving", trinn: 9, kap: "Rettskriving", navn: "Kommareglene", ikon: ",", om: "Sju steder du trenger komma, og fem der du ikke gjør det.",
  forklar: () => [
    { t: "Komma viser leseren hvor en del av setningen slutter. Den viktigste regelen: Står en **leddsetning først**, skal det komma etter den.", f: setn([["Når du kommer hjem", "bla", "leddsetning"], K, ["må du ringe meg", "gronn", "resten"], "."]) },
    { t: "Er leddsetningen **skutt inn midt i**, kommer kommaet der den slutter.", f: setn(["Boka", ["som lå på bordet", "bla", "leddsetning"], K, "er min."]) },
    { t: "Mellom **to helsetninger** med *og, eller, for* skal det være komma. Prøv: Kan begge stå alene?", f: linjer([[["Sola skinte", "gronn", "kan stå alene"], K, "og", ["fuglene sang", "gronn", "kan stå alene"], "."], [["Hun reiste seg", "gronn", "kan stå alene"], "og", ["gikk", "graa", "kan ikke stå alene"], "."]], { p: 1.4, s: 18 }) },
    { t: "Komma også **foran men**, i **oppramsing**, rundt **innskudd** og ved **tiltale**.", f: linjer([["Tynn", K, "men sterk."], ["Mel", K, "egg og melk."], ["Oslo", K, "hovedstaden vår", K, "er stor."], ["Ali", K, "kom hit!"]], { p: .9 }) },
    { t: "**Vanlig feil:** å sette komma der man trekker pusten. Et langt ledd uten verb er ikke en leddsetning, og da er det ikke komma.", f: setn([X("I går kveld ved brua, så vi en rev.", "I går kveld ved brua så vi en rev.")], { s: 18 }) },
    { t: "Er kommaet viktig? Se her: Kommaet avgjør hvem som skal spises.", f: linjer([["Nå spiser vi", K, ["Bestefar", "gronn", "vi snakker til ham"], "!"], ["Nå spiser vi", ["Bestefar", "rod", "han er maten"], "!"]], { p: 1.4 }) }
  ],
  oppgave: (n, r) => graderV([[kvalg(["velg", "hvilken"]), kvalg(["velg", "hvilken"]), kmerk], [kvalg(["velg", "hvilken", "finnFeil"]), kmerk, khvorfor], [khvorfor, kvalg(["flere", "finnFeil", "tekst3", "sorter"]), kmerk, kalle], [ktell, kalle, kvalg(["rett", "flere", "sorter"])], [kalle, ktell, kvalg(["rett2", "antall", "tekst3"])]])(n, r),
  rask: r => { const x = r.av(KRAD.filter(y => hel(y.s).length < 62 && y.antall < 3)); return { q: `Hvor mange komma?\n${utenK(hel(x.s))}`, svar: `${x.antall}`, feil: ["0", "1", "2"].filter(y => y !== `${x.antall}`) }; }
});

/* ---------- Leddsetninger ----------  [helsetning med leddsetningen i klammer], type, innledende ord */
const LSN = ["Nominal leddsetning", "Relativ leddsetning", "Adverbial leddsetning"], LSF = ["Den svarer på *hva*: Hele leddsetningen kan byttes ut med *det*.", "Den begynner med *som* (eller *der*) og forteller mer om et substantiv.", "Den svarer på *når, hvorfor, hvordan* eller *på hvilket vilkår*."];
const LSB = medGrad(`
0|Jeg tror {at det blir snø}.
0|Hun spurte {om bussen var gått}.
0|Vi vet ikke {hvem som ringte}.
0|Han sa {at han var trøtt}.
1|Katten {som bor her}, heter Pus.
1|Jeg kjenner en gutt {som kan sjonglere}.
1|Dette er sangen {som vant}.
1|Huset {som står der borte}, er tomt.
2|Vi går inn {når det blir mørkt}.
2|{Hvis du vil}, kan du sitte her.
2|Hun lo {fordi hunden hikket}.
2|{Da filmen var slutt}, klappet alle.
# 2
0|{At du kom}, gledet alle.
0|Læreren forklarte {hvordan maskinen virker}.
0|Ingen forsto {hvorfor hun gikk}.
1|Boka {som jeg leste i ferien}, var sørgelig.
1|Alle {som var på møtet}, stemte for.
1|Hun fant nøkkelen {som hadde vært borte i en uke}.
2|{Selv om det blåste}, seilte de ut.
2|Vi hvisket {slik at ingen våknet}.
2|Han leste {mens de andre sov}.
# 3
0|Spørsmålet er {om vi har råd}.
0|{Hvem som hadde rett}, fikk vi aldri vite.
0|Det gledet meg {at hun husket navnet mitt}.
1|Byen {der han vokste opp}, ligger ved havet.
1|Den dagen {som skulle bli så fin}, endte i regn.
1|Jeg har en venn {som ingen har møtt}.
2|{Siden butikken var stengt}, lånte vi egg av naboen.
2|Du får låne den {dersom du lover å passe på den}.
2|Hun trente hver dag {for at hun skulle bli sterkere}.`, ([k, s]) => { const m = /\{([^}]+)\}/.exec(s); return { k: +k, s: s.replace(/[{}]/g, ""), l: m[1], for: s.slice(0, m.index).trim(), etter: s.slice(m.index + m[0].length).trim(), hvorfor: `*${m[1]}* er en **${LSN[+k].toLowerCase()}**. ${LSF[+k]}` }; });
const lsF = x => setn([...(x.for ? [x.for] : []), [x.l, "bla", "leddsetning"], x.etter].map(y => typeof y === "string" ? y : y), { s: 18 }), lsLos9 = x => ({ t: x.hvorfor, f: lsF(x) });
// Helsetning eller leddsetning: tekst, 0 helsetning / 1 leddsetning
const HLB = gbank(`
Hun sover.|0|Den gir mening alene. Prøven med *ikke* gir *hun sover ikke*, altså verbet først.
at hun sover|1|Den begynner med *at* og kan ikke stå alene.
Bussen har gått.|0|Den gir mening alene.
fordi bussen har gått|1|Den begynner med *fordi* og trenger en helsetning.
som bor i Bergen|1|Den begynner med *som* og hører til et substantiv.
Hvor bor du?|0|Et spørsmål kan også være en helsetning. Verbet kommer rett etter spørreordet.
hvor du bor|1|Subjektet står foran verbet, og setningen må være del av en annen: *Jeg vet hvor du bor.*
når vinteren kommer|1|Den begynner med *når* og kan ikke stå alene.
Vinteren kommer.|0|Den gir mening alene.
Kom hit!|0|En oppfordring kan stå alene, også uten subjekt.
hvis du finner den|1|Den begynner med *hvis* og kan ikke stå alene.
mens vi ventet|1|Den begynner med *mens* og trenger en helsetning.
# 2
I morgen reiser de.|0|Den gir mening alene, selv om den ikke begynner med subjektet.
selv om de reiser i morgen|1|Den begynner med *selv om* og trenger en helsetning.
Når kommer vinteren?|0|Her er *når* et spørreord, og verbet kommer rett etter.
om de reiser i morgen|1|Den begynner med *om* og må være del av en annen setning.
Derfor ble vi hjemme.|0|*Derfor* er et adverb, ikke en subjunksjon. Setningen kan stå alene.
slik at alle får plass|1|Den begynner med *slik at* og trenger en helsetning.
Likevel fortsatte hun.|0|*Likevel* er et adverb. Setningen kan stå alene.
dersom alle er enige|1|Den begynner med *dersom* og trenger en helsetning.
Hvem ringte?|0|Et spørsmål kan stå alene.
hvem som ringte|1|Den må være del av en annen setning: *Jeg vet hvem som ringte.*
# 3
Deretter låste han døra.|0|*Deretter* er et adverb. Setningen kan stå alene.
etter at han låste døra|1|*Etter at* gjør dette til en leddsetning.
da han låste døra|1|*Da* er her en subjunksjon, og subjektet kommer foran verbet.
Da låste han døra.|0|Her er *da* et adverb, og verbet kommer foran subjektet.
siden ingen var hjemme|1|*Siden* betyr her *fordi*, og subjektet kommer foran verbet.
Siden har ingen sett ham.|0|Her er *siden* et adverb (*etterpå*), og verbet kommer rett etter.`);
// Plassen til ikke, aldri og andre setningsadverb, og løse leddsetninger
const LSR = {
  p: ["Ikke foran verbet i leddsetninger", "I en **leddsetning** står *ikke, aldri, alltid* **foran** verbet: *fordi jeg ikke vil*. I en helsetning står de etter: *Jeg vil ikke*.", "Er det en helsetning eller en leddsetning?"],
  l: ["En leddsetning kan ikke stå alene", "En leddsetning må høre til en **helsetning**. Med punktum foran blir den hengende i lufta.", "Kan den siste delen stå alene?"],
  s: ["Riktig innledende ord", "*Da* bruker vi om én gang i fortid, *når* om noe som skjer flere ganger eller i framtida. *At* og *om* innleder det noen sier eller lurer på.", "Skjedde det én gang, eller flere ganger?"]
};
const LSS = sbank(`
Hun ble sint fordi han [ikke kom|kom ikke].|p
Jeg håper at du [aldri glemmer|glemmer aldri] dette.|p
Vi ble hjemme fordi vi [ikke hadde|hadde ikke] billetter.|p
Det var min feil at vi [ikke fant|fant ikke] fram.|p
Hvis du [ikke spør|spør ikke], får du ikke svar.|p
Jeg kjenner en mann som [aldri spiser|spiser aldri] frokost.|p
Vi ble våte [fordi vi glemte|. Fordi vi glemte] paraplyen.|l
Hun smilte [da hun så|. Da hun så] katten.|l
Du får låne sykkelen [hvis du lover|. Hvis du lover] å låse den.|l
[Da|Når] jeg var fire år, flyttet vi hit.|s
[Når|Da] jeg er syk, leser jeg tegneserier.|s
Hver gang [når|da] vi møtes, snakker vi om det samme.|s
# 2
Han sa at han [ikke ville|ville ikke] være med.|p
Boka som jeg [ikke fikk|fikk ikke] lese ferdig, ligger der.|p
Selv om hun [alltid vinner|vinner alltid], er hun beskjeden.|p
Bilen startet ikke. Derfor [kom vi|vi kom] for sent.|p||*Derfor* står først i en helsetning. Da kommer verbet på andre plass, foran subjektet.
Alle var stille [mens hun sang|. Mens hun sang].|l
De bygde et høyt gjerde [slik at|. Slik at] sauene ikke kom ut.|l
Jeg lurer på [om|at] hun kommer.|s||Når vi ikke vet, bruker vi **om**. Når vi vet eller mener, bruker vi **at**.
Vi vet [at|om] jorda er rund.|s||Når vi vet eller mener noe, bruker vi **at**. Når vi lurer, bruker vi **om**.
[Da|Når] krigen sluttet i 1945, danset folk i gatene.|s
[Når|Da] våren kommer, smelter snøen.|s
# 3
Jeg forstår ikke hvorfor de [ikke svarer|svarer ikke].|p
Det er mange som [ikke vet|vet ikke] hva de vil bli.|p
Hun spurte om jeg [ofte var|var ofte] der.|p
Når alle [endelig hadde|hadde endelig] kommet, begynte møtet.|p
Skolen ble stengt [siden halve taket|. Siden halve taket] var blåst av.|l
Vi måtte snu [selv om det|. Selv om det] bare var hundre meter igjen.|l
De spurte [om|at] vi hadde sett noe.|s||Når vi ikke vet, bruker vi **om**. Når vi vet eller mener, bruker vi **at**.
[Da|Når] hun åpnet brevet den kvelden, skalv hendene.|s
[Når|Da] bestemor kom på besøk, fikk vi alltid sjokolade.|s||Det skjedde **flere ganger**. Da bruker vi *når*, også i fortid.`, LSR);
const LSBIND = R(`Vi ble hjemme.|Det regnet.|fordi|Vi ble hjemme fordi det regnet.\nHun ble glad.|Hun fikk brevet.|da|Hun ble glad da hun fikk brevet.\nDu kan låne den.|Du er forsiktig.|hvis|Du kan låne den hvis du er forsiktig.\nJeg tror det.|Laget vinner.|at|Jeg tror at laget vinner.\nHan sang.|Han vasket opp.|mens|Han sang mens han vasket opp.\nDe gikk på tur.|Det snødde.|selv om|De gikk på tur selv om det snødde.\nJeg har en venn.|Vennen kan fire språk.|som|Jeg har en venn som kan fire språk.\nVi vet ikke.|Er butikken åpen?|om|Vi vet ikke om butikken er åpen.\nHun gjemte gaven.|Ingen skulle se den.|slik at|Hun gjemte gaven slik at ingen skulle se den.\nVi ventet.|Alle hadde kommet.|til|Vi ventet til alle hadde kommet.\nLampa sluttet å virke.|Den falt i gulvet.|etter at|Lampa sluttet å virke etter at den falt i gulvet.\nJeg pusser tennene.|Jeg legger meg.|før|Jeg pusser tennene før jeg legger meg.`);
const lsbind = (r, n) => { const x = r.av(LSBIND), los = { t: `**${stor(x[2])}** gjør den andre setningen til en leddsetning.`, f: setn([x[3].slice(0, x[3].indexOf(` ${x[2]} `)), [x[3].slice(x[3].indexOf(` ${x[2]} `) + 1).replace(".", ""), "bla", "leddsetning"], "."], { s: 18 }) }; return r.sjanse(.5) ? { type: "bygg", sp: `Gjør de to setningene om til én, med **${x[2]}**.\n*${x[0]} ${x[1]}*`, svar: x[3].split(" "), skille: " ", hint: "Behold den første setningen, og sett bindeordet foran den andre.", losning: los } : { type: "tekst", sp: `Skriv de to setningene som én, med **${x[2]}**.\n*${x[0]} ${x[1]}*`, svar: x[3], haand: false, hint: "Behold den første setningen, og sett bindeordet foran den andre.", losning: los }; };
const lstype = (r, n) => { const x = r.av(paaGrad(LSB, n, 12)); return V(`Hva slags leddsetning er **${x.l}**?\n*${x.s}*`, LSN[x.k], ulikt(LSN, LSN[x.k]), lsLos9(x), { valg: LSN, hint: "Kan den byttes ut med *det*? Forteller den om et substantiv? Eller svarer den på *når* eller *hvorfor*?" }); };
const lsmerk = (r, n) => { const x = r.av(paaGrad(LSB, n, 12)), b = [...(x.for ? [x.for] : []), x.l, ...(x.etter.replace(/[.,]/g, "").trim() ? [x.etter.replace(/^,\s*/, "")] : [])]; const helb = b.length < 2 ? [x.s] : b; const y = helb.flatMap(q => q === x.l ? [q] : q.split(" ").length > 3 ? [q.split(" ").slice(0, 2).join(" "), q.split(" ").slice(2).join(" ")] : [q]); return { type: "merk", sp: "Trykk på leddsetningen.", biter: y, svar: [y.indexOf(x.l)], hint: "Leddsetningen begynner med et ord som *at, om, som, når, fordi* og har sitt eget verb.", losning: lsLos9(x) }; };
const lssort = (r, n) => { const l = paaGrad(LSB, n, 12), m = [0, 1, 2].flatMap(k => r.trekk(l.filter(x => x.k === k), 2)); return { type: "sorter", sp: "Hva slags leddsetninger er dette?", kurver: LSN.map(x => x.replace(" leddsetning", "")), ting: m.map(x => [x.s.replace(x.l, `**${x.l}**`).replace(/\*\*/g, ""), x.k]), hint: "Finn leddsetningen først. Svarer den på *hva*, forteller den om et substantiv, eller svarer den på *når* og *hvorfor*?", losning: m.map(lsLos9) }; };
const HLN = ["Helsetning", "Leddsetning"], hlg = b => (r, n) => gmaskin(r, n, HLB, HLN, { sp: t => `Er dette en helsetning eller en leddsetning?\n*${t.replace(/[.!]$/, "")}*`, en: ["en helsetning", "en leddsetning"], sort: "Helsetning eller leddsetning?", hint: "Kan den stå helt alene og gi mening?", bare: G5(b) });
ferdighet({
  id: "s9-leddsetninger", fag: "skriving", trinn: 9, kap: "Rettskriving", navn: "Helsetninger og leddsetninger", ikon: "[ ]", om: "Setninger inni setninger.",
  forklar: () => [
    { t: "En **helsetning** kan stå alene. En **leddsetning** kan ikke det. Den er en del av en annen setning, akkurat som et ledd.", f: linjer([[["Hun ble hjemme", "gronn", "kan stå alene"], ["fordi hun var syk", "bla", "kan ikke stå alene"], "."]]) },
    { t: "Leddsetninger begynner som regel med et lite ord: *at, om, som, når, da, hvis, fordi, selv om*. De ordene kalles **subjunksjoner**.", f: F.brikker(["at", "om", "som", "når", "hvis", "fordi"], { s: 22 }) },
    { t: "Det er tre hovedtyper. De gjør ulike jobber i setningen.", f: bokser([["Nominal (hva?)", "Jeg tror **at det blir snø**. = Jeg tror **det**.", "bla"], ["Relativ (hvilken?)", "Katten **som bor her**, heter Pus.", "gronn"], ["Adverbial (når? hvorfor?)", "Vi går inn **når det blir mørkt**.", "oransje"]]) },
    { t: "**Prøven med ikke:** I en helsetning kommer *ikke* etter verbet. I en leddsetning kommer *ikke* foran.", f: linjer([[["Han kom", "gronn"], ["ikke", "rod"], "."], ["… fordi han", ["ikke", "rod"], ["kom", "bla"], "."]], { p: 1.2 }) },
    { t: "**Vanlig feil:** å sette punktum foran en leddsetning. Da blir den hengende i lufta.", f: setn(["Vi ble våte", X(". Fordi vi glemte paraplyen.", "fordi vi glemte paraplyen.")], { s: 18 }) }
  ],
  oppgave: (n, r) => graderV([[hlg(["valg", "sorter"]), hlg(["valg", "finn"]), lsmerk], [lsmerk, lstype, (a, m) => smaskin(a, m, LSS, { bare: G5(["velg", "hvilken"]) })], [lstype, lssort, lsbind, (a, m) => smaskin(a, m, LSS, { bare: G5(["velg", "finnFeil", "hvorfor"]) })], [lsbind, lssort, hlg(["alle", "ute"]), (a, m) => smaskin(a, m, LSS, { bare: G5(["rett", "flere", "sorter"]) })], [(a, m) => smaskin(a, m, LSS, { bare: G5(["rett2", "antall", "rett"]) }), lssort, lsbind, hlg(["alle", "ute"])]])(n, r)
});
/* ==================== Tekst og medium ==================== */
/* ---------- Nyhetsartikkelen ----------  emne | tittel | ingress | utdyping | sitat | bakgrunn | setning som er en mening */
const NYD = ["Tittel", "Ingress", "Utdyping", "Sitat", "Bakgrunn"], NYB = R(`
en rømt hest|Hest på rømmen stanset trafikken|En hest skapte lang kø på fylkesveien i Lia tirsdag morgen. Ingen ble skadet.|Hesten hoppet over et gjerde klokka sju og ble gående midt i veibanen i nesten en time.|– Hun ville nok bare bort til det grønne gresset på den andre siden, sier eieren, Randi Moen.|Gjerdet langs veien er fra 1980-tallet, og det er planlagt byttet neste år.|Hester er de vakreste dyrene som finnes.
et nytt bibliotek|Nytt bibliotek åpner i gamle slakteriet|Lørdag åpner det nye biblioteket på Elvebredden. Bygget var tidligere et slakteri.|Biblioteket har 40 000 bøker, tre øvingsrom og et verksted der barn og unge kan låne symaskiner.|– Vi håper at folk blir sittende lenge, sier biblioteksjef Omar Aziz.|Det gamle biblioteket stengte i fjor etter en vannlekkasje.|Alle burde lese minst én bok i uka.
en skolekonsert|Elever samlet inn 40 000 kroner|Elevene ved Solberg skole samlet inn 40 000 kroner på en konsert torsdag kveld. Pengene går til leirskole for alle.|Over tre hundre gjester møtte fram i gymsalen, og billettene ble utsolgt på to dager.|– Jeg skalv i knærne, men det gikk bra, sier Mina Dahl (14), som sang solo.|Konserten har vært arrangert hvert år siden 2009.|Det er skammelig at skolen ikke betaler turen selv.
en funnet flaskepost|Fant flaskepost etter 35 år|En flaskepost fra 1991 ble funnet på Vika strand i helga. Den hadde ligget i sjøen i 35 år.|Flasken inneholdt et brev der en tiåring skrev om hunden sin og ba finneren om å svare.|– Jeg trodde først at det var søppel, sier Jonas Berg (12), som fant flasken.|Havstrømmene langs kysten kan frakte ting svært langt.|Dette må være årets søteste historie!
en stengt bru|Brua stenges i to uker|Gamlebrua blir stengt for all trafikk fra mandag. Arbeidet skal ta to uker.|Fotgjengere kan bruke gangbrua ved kirken, mens bilene må kjøre om Haugen.|– Vi vet at det blir tungvint, men brua må sikres, sier ingeniør Lin Nguyen i kommunen.|En kontroll i sommer viste rust i flere av bjelkene.|Kommunen sover som vanlig i timen.
en ny idrettshall|Sier ja til ny idrettshall|Kommunestyret vedtok onsdag å bygge en ny idrettshall på Myra. Den skal stå ferdig om tre år.|Hallen får plass til to håndballbaner og et klatrerom, og den vil koste 90 millioner kroner.|– Endelig slipper vi å trene klokka ti om kvelden, sier håndballtrener Sara Lie.|Idrettslagene har bedt om en ny hall siden 2015.|Penger til idrett er penger rett ut av vinduet.
en sjelden fugl|Sjelden ugle lokker folk til Åsen|En snøugle har slått seg ned i Åsen. Fugletittere fra hele landet kommer for å se den.|Ugla ble først sett på søndag, og siden har rundt femti personer vært på stedet.|– Den bryr seg ikke om oss, så lenge vi holder avstand, sier fugletitter Elle Utsi.|Snøugla hekker vanligvis på fjellet lenger nord.|Folk burde finne seg noe bedre å gjøre.
et strømbrudd|Mistet strømmen under storm|Over tusen husstander var uten strøm i natt etter at trær falt over ledningene.|De siste fikk strømmen tilbake klokka ni, etter at mannskapene hadde arbeidet hele natta.|– Vi fyrte i ovnen og spilte kort, sier Astrid Haugen (81).|Meteorologene hadde varslet vindkast på opptil 30 meter i sekundet.|Strømselskapet er landets dårligste.`);
const nytekst = b => (r, n) => tmaskin(r, n, NYB, NYD, { tekst: "nyhetsartikkelen", fremmed: true, hint: "Hva gjør setningen: fanger den blikket, oppsummerer den, utdyper den, siterer den noen eller forklarer den bakgrunnen?", bare: G5(b) });
// Hv-spørsmål: ingress | hvem | hva | hvor | når
const NYHV = R(`
Politiet reddet en elgkalv opp av en brønn på Dal søndag kveld.|politiet|reddet en elgkalv|på Dal|søndag kveld
Fem elever fra Vik skole vant en robotkonkurranse i Trondheim i går.|fem elever fra Vik skole|vant en robotkonkurranse|i Trondheim|i går
Forskere fant et ukjent insekt i Amazonas i vår.|forskere|fant et ukjent insekt|i Amazonas|i vår
Kommunen åpner en ny lekeplass i Parkveien på lørdag.|kommunen|åpner en ny lekeplass|i Parkveien|på lørdag
En pensjonist fikk en laks på 18 kilo i Storelva mandag morgen.|en pensjonist|fikk en laks på 18 kilo|i Storelva|mandag morgen
Tre brannmenn hentet en katt ned fra kirketårnet i Nes i natt.|tre brannmenn|hentet en katt ned|fra kirketårnet i Nes|i natt
Et kor fra Tromsø sang for passasjerene på flyplassen i dag.|et kor fra Tromsø|sang for passasjerene|på flyplassen|i dag
Bøndene i Øvredal startet innhøstingen allerede i forrige uke.|bøndene|startet innhøstingen|i Øvredal|i forrige uke
Dykkere filmet en sjelden hai utenfor Lofoten i juni.|dykkere|filmet en sjelden hai|utenfor Lofoten|i juni
To søstre åpnet byens første sykkelkafé på torget fredag.|to søstre|åpnet byens første sykkelkafé|på torget|fredag`);
const HVN = ["Hvem", "Hva", "Hvor", "Når"], hvF = x => F.tabell(HVN.map((h, i) => [h + "?", x[i + 1]]), { topp: false }), hvLos = x => ({ t: "En god ingress svarer på **hvem, hva, hvor** og **når**. *Hvorfor* og *hvordan* kommer ofte lenger ned.", f: hvF(x) });
const nyhv = (r, n) => { const x = r.av(NYHV), k = r.hel(0, 3); return n > 2 && r.sjanse(.6) ? { type: "par", sp: `Hva svarer på hvilket spørsmål?\n*${x[0]}*`, par: HVN.map((h, i) => [h + "?", x[i + 1]]), hint: "Ta ett spørsmål om gangen.", losning: hvLos(x) } : V(`*${x[0]}*\nHva svarer på spørsmålet **${HVN[k].toLowerCase()}**?`, x[k + 1], x.slice(1).filter((_, i) => i !== k), hvLos(x), { hint: `Still spørsmålet: ${HVN[k]} …?` }); };
const nymangler = (r, n) => { const x = r.av(NYHV), k = r.hel(0, 3), y = x[0], u = x[k + 1], uten = (i => i < 0 ? null : y.slice(0, i) + y.slice(i + u.length))(y.toLowerCase().indexOf(u.toLowerCase())); if (k === 1 || k === 0 || !uten) return nyhv(r, 1); const s = uten.replace(/ {2,}/g, " ").replace(/ \./, ".").trim(); return V(`Ingressen mangler noe. Hvilket spørsmål får leseren **ikke** svar på?\n*${stor(s)}*`, HVN[k] + "?", ulikt(HVN, HVN[k]).map(h => h + "?"), { t: `Vi får ikke vite **${HVN[k].toLowerCase()}** det skjedde. Med ${u} blir den hel: *${y}*`, f: hvF(x) }, { valg: HVN.map(h => h + "?"), hint: "Gå gjennom hvem, hva, hvor og når." }); };
// Titler: hendelse | god | for lang/vag | feil sjanger | hvorfor
const NYTI = R(`
En bjørn gikk gjennom sentrum i Elvedal i natt.|Bjørn spaserte gjennom sentrum|En hendelse som skjedde i natt og som var ganske spesiell|Bjørner er dumme|Den er kort, har et aktivt verb og sier hva som har skjedd.
Kommunen skal gi gratis frukt til alle elever fra høsten.|Alle elever får gratis frukt|Noe om frukt|Endelig litt fornuft fra kommunen!|Den sier hvem det gjelder, og hva som skjer.
Et maleri ble stjålet fra museet i går kveld.|Maleri stjålet fra museet|Museet|Tyver er feige kryp|Den er kort og forteller det viktigste.
Laget vant serien for første gang på tjue år.|Tok seriegull etter tjue år|Kampen ble spilt på søndag|Verdens beste lag!|Den får fram både hva som skjedde, og hvorfor det er spesielt.
Det blir ikke skole på fredag fordi vannet er borte.|Stenger skolen etter vannlekkasje|Vann er viktig for oss mennesker|Hurra, vi slipper skolen!|Den sier hva som skjer, og hvorfor.
En gammel mynt ble funnet i en åker på Toten.|Fant middelaldermynt i åkeren|En mynt er en rund ting av metall|Dette var kjempegøy å lese om|Den har et aktivt verb og et tydelig funn.
Ungdommer har laget en app som hjelper eldre med å handle.|Laget handleapp for eldre|En app|Dagens ungdom er geniale|Den forteller hva de har laget, og hvem den er for.
Et tre på 400 år falt over kirkegården i stormen.|400 år gammelt tre falt i stormen|Stormer kommer fra havet|Stakkars, stakkars tre|Tallet gjør tittelen interessant, og vi får vite hva som skjedde.`);
const nytittel = (r, n) => { const x = r.av(NYTI), y = r.av(NYTI.filter(z => z !== x)); return n > 3 && r.sjanse(.5) ? { type: "par", sp: "Finn tittelen som passer til hver hendelse.", par: r.trekk(NYTI, 4).map(z => [z[0], z[1]]), hint: "Se etter det viktigste ordet i hendelsen.", losning: "En god nyhetstittel er kort, har et aktivt verb og sier det viktigste." } : V(`Hvilken **tittel** passer best til nyheten?\n*${x[0]}*`, x[1], n < 3 ? [x[2], y[1]] : [x[2], x[3], y[1]], { t: x[4], f: bokser([[x[1], "", "bla"], ["", x[0], "graa"]]) }, { hvis: { [x[2]]: "Den sier for lite om hva som har skjedd.", [x[3]]: "Dette er en mening, ikke en nyhet.", [y[1]]: "Den hører til en annen nyhet." }, hint: "Tittelen skal være kort, saklig og si det viktigste." }); };
const NYGB = gbank(`
Kommunestyret vedtok i går å stenge svømmehallen.|0|Setningen forteller hva som har skjedd, uten å mene noe.
Det er en skandale at svømmehallen skal stenges.|1|*Skandale* er en vurdering. Skribenten sier hva hun mener.
Ulykken skjedde klokka 14.20 på fylkesveien.|0|Tid og sted kan sjekkes.
Jeg synes politikerne har sviktet oss.|1|*Jeg synes* viser at dette er en mening.
To personer ble kjørt til legevakta.|0|Det er en opplysning som kan sjekkes.
Dette er sommerens beste konsert, uten tvil.|1|*Best* er en vurdering, ikke et faktum.
Prisen på bussbilletter øker med tre kroner i januar.|0|Tallet kan sjekkes.
Tre kroner er en urimelig økning.|1|*Urimelig* er en vurdering.
# 2
Rektor Berit Dahl sier at hun er bekymret for budsjettet.|0|Artikkelen gjengir hva en annen mener. Det kan sjekkes at hun har sagt det.
Rektor har all grunn til å være bekymret.|1|Her er det skribenten selv som vurderer.
Ifølge politiet var det glatt på stedet.|0|*Ifølge politiet* viser hvor opplysningen er fra.
Bilistene bør skamme seg over farten sin.|1|*Bør skamme seg* er en dom over andre.
Over 200 personer møtte opp på folkemøtet.|0|Antallet kan sjekkes.
Heldigvis møtte mange opp på folkemøtet.|1|*Heldigvis* viser hva skribenten synes om det.
# 3
Tiltaket har kostet 2 millioner kroner så langt.|0|Tallet kan sjekkes i regnskapet.
Tiltaket har kostet svimlende 2 millioner kroner.|1|Tallet er et faktum, men *svimlende* er en vurdering.
Flere foreldre reagerer på forslaget.|0|Setningen forteller hva andre mener.
Forslaget er lite gjennomtenkt.|1|Det er en vurdering av forslaget.
Bandet spilte i to timer og ga tre ekstranumre.|0|Det er opplysninger som kan sjekkes.
Bandet spilte altfor lenge.|1|*Altfor* er en vurdering.`);
const nygb = b => (r, n) => gmaskin(r, n, NYGB, ["Nyhet", "Kommentar"], { sp: t => `Hører setningen hjemme i en nyhetsartikkel eller i en kommentar?\n*${t}*`, en: ["en nøytral nyhetssetning", "en mening"], sort: "Nøytral nyhet eller mening?", hint: "Kan opplysningen sjekkes, eller er det en vurdering?", bare: G5(b) });
const trekant = () => F.svg(320, 190, [["Tittel og ingress", "det viktigste", "bla"], ["Utdyping og sitater", "hvordan og hvorfor", "gronn"], ["Bakgrunn", "kan kuttes", "graa"]].map(([a, b, f], i) => { const y = 8 + i * 60, x = 10 + i * 36, v = 300 - i * 72; return A.inn(`<path d="M${x} ${y}h${v}l-32 54h${-(v - 64)}z" fill="${fv(f)}" fill-opacity=".25" stroke="${fv(f)}" stroke-width="3" stroke-linejoin="round"/>` + F.tx(160, y + 26, a, { s: i > 1 ? 14 : 16 }) + F.tx(160, y + 44, b, { s: 12.5 }), .3 + i * .7); }).join(""), { alt: "Nyhetstrekanten: det viktigste øverst", maks: 380 });
ferdighet({
  id: "s9-nyhet", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Nyhetsartikkelen", ikon: "▽", om: "Det viktigste først, og meningene utenfor.",
  forklar: () => [
    { t: "En nyhetsartikkel begynner med **det viktigste**. Slik kan leseren slutte når som helst og likevel ha fått med seg saken. Vi kaller formen **nyhetstrekanten**.", f: trekant() },
    { t: "**Ingressen** er de første setningene. Den svarer på *hvem, hva, hvor* og *når*.", f: hvF(NYHV[0]) },
    { t: "**Tittelen** er kort og har et aktivt verb. Den sier hva som har skjedd.", f: linjer([[X("Noe om en bjørn", "Bjørn spaserte gjennom sentrum")]], { s: 18 }) },
    { t: "I en nyhet er **journalisten nøytral**. Meningene hører til dem som blir intervjuet, og de står i **sitater**.", f: bokser([["Nøytralt", "Tiltaket har kostet 2 millioner kroner.", "gronn"], ["Mening", "Tiltaket har kostet **svimlende** 2 millioner kroner.", "rod"]]) },
    { t: "**Vanlig feil:** å fortelle i tidsrekkefølge, som i en novelle. Da kommer det viktigste til slutt, og leseren har alt gått videre.", f: bokser([["Slik ✔", "En hest stanset trafikken i en time tirsdag.", "gronn"], ["Ikke slik ✘", "Det var en vanlig morgen i Lia. Sola sto opp …", "rod"]]) }
  ],
  oppgave: (n, r) => graderV([[nyhv, nytekst(["rolle"]), nygb(["valg", "sorter"])], [nyhv, nytittel, nytekst(["mangler", "par", "rolle"]), nygb(["sorter", "finn"])], [nytittel, nytekst(["rekke", "sorter", "fremmed"]), nymangler, nyhv], [nymangler, nytekst(["fremmed", "mangler"]), nytittel, nygb(["alle", "finn"])], [nytekst(["fremmed", "rekke", "mangler"]), nygb(["ute", "alle"]), nymangler, nytittel]])(n, r)
});

/* ---------- Språk i digitale medier ---------- */
const DGB = gbank(`
Hei! Jeg blir ti minutter forsinket til timen. Hilsen Nora i 9A|1|Den er kort og høflig og har navn. Læreren trenger å vite hvem som skriver.
kommer om 10, start uten meg|0|Venner vet hvem du er, så du trenger verken hilsen eller stor forbokstav.
Vi søker ungdom til en undersøkelse om søvn. Meld deg på innen 1. mars.|2|Teksten må kunne forstås av alle som ser den, også dem som ikke kjenner deg.
haha glemte det helt, sry|0|*haha* og *sry* passer i en chat mellom venner.
Kan du sende meg oppgaven på nytt? Vedlegget lot seg ikke åpne.|1|Beskjeden er tydelig og saklig og har hele setninger.
Konserten er flyttet til lørdag klokka 18. Billettene gjelder fortsatt.|2|Alle som ser oppslaget, må få all informasjon de trenger.
# 2
nei gidder ikke i dag, er helt ferdig|0|Tonen er muntlig og passer for venner.
Takk for tilbakemeldingen. Jeg har rettet kildelista og leverer på nytt i dag.|1|Tonen er høflig og saklig.
Husk refleks! Mørket kommer tidligere enn du tror.|2|Det er en kort oppfordring til alle.
hvor er dere??|0|Uten hilsen og med to spørsmålstegn. Det går fint mellom venner.
Jeg kan dessverre ikke komme på møtet torsdag. Kan vi finne en ny tid?|1|Høflige ord som *dessverre* og et tydelig spørsmål passer til en voksen du ikke kjenner så godt.
Vi trenger flere frivillige til loppemarkedet. Alle kan bidra!|2|Teksten retter seg til mange på en gang.
ok snakkes|0|To ord er nok når begge vet hva det gjelder.
Vedlagt ligger søknaden min om sommerjobb. Jeg håper å høre fra dere.|1|Her er det viktig å gjøre et godt inntrykk.
Biblioteket holder stengt 17. mai. Bøker kan leveres i luka.|2|Et oppslag til alle må være kort, tydelig og korrekt.`);
const dgb = b => (r, n) => gmaskin(r, n, DGB, ["Melding til en venn", "E-post til en voksen", "Oppslag til alle"], { sp: t => `Hvor hører teksten hjemme?\n*${t}*`, en: ["en melding til en venn", "en e-post til lærer eller arbeidsgiver", "et oppslag til alle"], sort: "Hvem er teksten til?", hint: "Hvem er mottakeren? Vet mottakeren hvem som skriver, og hva det gjelder?", bare: G5(b) });
const DTR = gbank(`
Du skriver *lol* og *btw*.|0|Forkortelser sparer tid og viser at du hører til gruppa.
Du skriver *idk* i stedet for *jeg vet ikke*.|0|Forkortelser sparer tid og viser at du hører til gruppa.
Du skriver *tmr* i stedet for *i morgen*.|0|Forkortelsen er kortere å skrive på mobil.
Du avslutter med et smilefjes så ingen tror at du er sur.|1|Leseren kan ikke se ansiktet ditt. Smilefjeset viser tonen.
Du skriver *neeeei* med mange e-er.|1|De ekstra bokstavene viser hvordan ordet ville hørtes ut.
Du skriver HVA med store bokstaver.|1|Store bokstaver virker som å rope.
Du skriver *æ kjem* og *ka du gjør*.|2|Skrivemåten følger talen på stedet der du bor.
Du skriver *ittno* og *hårrest* slik du sier det hjemme.|2|Skrivemåten følger dialekten.
Du skriver *eg kjæme* fordi du sier det slik.|2|Skrivemåten følger dialekten.
Du merker innlegget med *#turglede*.|3|Emneknaggen gjør at andre finner innlegget.
Du legger inn en lenke til artikkelen du snakker om.|3|Lenken sender leseren videre til en annen tekst.
Du nevner en konto med krøllalfa, så personen får et varsel.|3|Slik koples teksten til en person.
# 2
Du svarer med bare en tommel opp.|1|Ett tegn kan erstatte et helt svar, men det kan også misforstås.
Du skriver *hahaha* i stedet for *det var morsomt*.|1|Lydordet viser at du ler.
Du skriver *mvh* nederst i e-posten.|0|*mvh* betyr *med vennlig hilsen*.
Du skriver *hæ* og *åkke som* til fetteren din.|2|Ordene kommer rett fra talespråket.
Du samler flere innlegg i en tråd, slik at de henger sammen.|3|Tråden kopler innleggene til hverandre.`);
const DTN = ["Forkortelse", "Viser tone og følelser", "Dialekt i skrift", "Kopler til noe annet"], dtr = b => (r, n) => gmaskin(r, n, DTR, DTN, { sp: t => `Hva er dette et eksempel på?\n${t}`, en: ["en forkortelse", "en måte å vise tone på", "dialekt i skrift", "en kopling til noe annet"], sort: "Hva slags trekk ved digitalt språk er dette?", hint: "Sparer det tid, viser det en følelse, følger det talen, eller lenker det videre?", bare: G5(b) });
// Klikkfelle eller ærlig tittel
const DKL = gbank(`
Du vil ikke tro hva hun fant i kjelleren!|0|Tittelen skjuler det viktigste, så du må klikke for å få vite det.
Fant 80 år gammelt brev i kjelleren|1|Tittelen forteller hva saken gjelder.
Dette ENE trikset vil forandre livet ditt|0|Den lover svært mye og sier ingenting om hva det er.
Slik fryser du ned brød uten at det blir tørt|1|Tittelen lover akkurat det artikkelen gir.
Alle snakker om dette akkurat nå|0|*Dette* sier ikke hva saken gjelder.
Kommunen øker prisen på svømmehallen|1|Tittelen gir deg det viktigste med en gang.
Legen åpnet døra. Så skjedde det utrolige|0|Tittelen stopper midt i historien for å få deg til å klikke.
Ny buss skal gå hvert tiende minutt|1|Tittelen er konkret.
# 2
Nummer 7 fikk oss til å gråte|0|Den vekker nysgjerrighet, men sier ikke hva lista handler om.
Ti turer du kan gå med barnevogn|1|Tittelen sier hva lista inneholder, og hvem den er for.
Ekspertene er sjokkert over ny oppdagelse|0|Vi får ikke vite hvilke eksperter eller hvilken oppdagelse.
Forskere har funnet vann under isen på Mars|1|Tittelen sier hvem som har funnet hva.
Hvis du gjør dette med mobilen, må du slutte NÅ|0|Den skremmer uten å si hva faren er.
Slik kan en varm lader skade mobilen|1|Tittelen forklarer hva advarselen gjelder.
Hun trodde det var en vanlig dag. Det var det ikke|0|Den bygger spenning, men forteller ikke hva som har skjedd.
Sykepleier hjalp til med fødsel på bussen|1|Tittelen forteller hva som har skjedd.`);
const dkl = b => (r, n) => gmaskin(r, n, DKL, ["Klikkfelle", "Ærlig tittel"], { sp: t => `Er dette en klikkfelle eller en ærlig tittel?\n*${t}*`, en: ["en klikkfelle", "en ærlig tittel"], sort: "Klikkfelle eller ærlig tittel?", hint: "Får du vite hva saken gjelder, eller må du klikke for å finne det ut?", bare: G5(b) });
// Hva gjør mediet med språket? påstand | hvorfor | feil | feil
const DVI = R(`
Hvorfor er meldinger ofte uten punktum?|Linjeskiftet viser at meldingen er ferdig, så punktumet trengs ikke.|Mobilen kan ikke skrive punktum.|Det er forbudt i korte tekster.|I chat har punktumet fått en ny rolle: Noen leser *Ok.* som at du er irritert.
Hvorfor kan en spøk bli misforstått i en melding?|Leseren hører ikke stemmen og ser ikke ansiktet.|Meldinger er alltid for lange.|Folk leser bare den første bokstaven.|I skrift mangler tonefall og mimikk. Derfor bruker mange smilefjes eller skriver *tuller*.
Hvorfor ser du og naboen din ulike innlegg i den samme appen?|En algoritme velger ut fra hva dere har sett og likt før.|Innleggene blir delt ut etter alfabetet.|Alle ser akkurat det samme.|Algoritmen vil holde på oppmerksomheten din og viser mer av det du pleier å se på.
Hvorfor blir innlegg på nett ofte kortere enn tekster på papir?|Mange leser på små skjermer og skummer raskt.|Lange tekster koster penger å legge ut.|Internett har ikke plass til flere ord.|Mediet påvirker formen: korte avsnitt, mellomtitler og det viktigste først.
Hvorfor bør du tenke deg om før du deler noe privat?|Det du deler, kan kopieres og spres videre uten at du vet om det.|Innlegg forsvinner alltid etter én dag.|Bare venner kan lese det du skriver på nett.|Et digitalt innlegg kan leve lenge og nå mange flere enn du hadde tenkt.
Hvorfor kommer mange nye ord inn i norsk via nettet?|Folk over hele verden deler innhold, og mye av det er på engelsk.|Det er bare engelske ord på nettet.|Språkrådet bestemmer hvilke ord vi skal bruke der.|Ord som *podkast*, *strømme* og *emneknagg* er blitt vanlige på kort tid.
Hvorfor er tonen i kommentarfelt noen ganger hardere enn i en samtale?|Du ser ikke reaksjonen til den du skriver til.|Kommentarer blir skrevet av maskiner.|Det er ikke lov å være høflig på nett.|Avstanden gjør det lettere å glemme at det sitter et menneske i den andre enden.
Hvorfor skriver mange dialekt i meldinger, men ikke i e-post til skolen?|Meldinger ligner på muntlig prat mellom folk som kjenner hverandre.|Dialekt kan bare skrives på mobil.|E-post retter automatisk til bokmål.|Vi tilpasser språket etter mottakeren og situasjonen.
Hvorfor merker noen et innlegg med *reklame*?|Loven sier at leseren skal se når noen får betalt for å omtale noe.|Da får innlegget flere bilder.|Det er en hilsen til vennene deres.|Reklame skal være lett å kjenne igjen. Det gjelder også i sosiale medier.
Hvorfor kan den samme nyheten få ulik tittel på papir og på nett?|På nett må tittelen lokke fram et klikk.|Papir har egne grammatikkregler.|Nyheten er alltid usann på nett.|Mediet og måten det tjener penger på, påvirker språket.`);
const dvi = (r, n) => { const x = r.av(DVI); return n > 3 && r.sjanse(.4) ? { type: "par", sp: "Hvilken forklaring passer til hvilket spørsmål?", par: r.trekk(DVI, 3).map(y => [y[0], y[1]]), hint: "Se etter ord som går igjen i spørsmålet og svaret.", losning: "Mediet former språket: skjermen, farten, avstanden til mottakeren og hvem som tjener penger." } : V(x[0], x[1], [x[2], x[3]], x[4], { hint: "Hva er annerledes når vi ikke står ansikt til ansikt, eller når vi leser på skjerm?" }); };
// Gjør om til en saklig e-post
const DOM = R(`
heisann, får ikke levert i dag, soz|Hei! Jeg får dessverre ikke levert i dag. Kan jeg levere i morgen?|Hei. Du må gi meg mer tid.|yo lærer, leverer i morra ass|Du beholder innholdet, men legger til en hilsen, hele setninger og et høflig spørsmål.
når er prøva da|Hei! Når har vi prøven i naturfag? Hilsen Ali i 9B|NÅR ER PRØVEN???|når er prøva da, svar fort|En lærer har mange elever og fag. Derfor trenger hun å vite hvem du er, og hvilken prøve det gjelder.
trenger jobb, har dere no|Hei! Jeg er 15 år og ser etter en sommerjobb. Har dere noe ledig?|Hei. Gi meg en jobb, takk.|trenger jobb plis plis|Teksten er høflig, og den gir de opplysningene arbeidsgiveren trenger.
fikk feil genser, fiks det|Hei! Jeg har fått feil genser. Hvordan kan jeg bytte den?|Dere er helt ubrukelige.|feil genser lol|Du sier hva som er galt, og spør hva du skal gjøre. Det gir et raskere svar enn å skjelle ut noen.
kan ikke komme på trening, er syk|Hei! Jeg er syk og kan ikke komme på trening i dag. Hilsen Emil|Ikke regn med meg i dag.|syyyk, kommer ikke|Treneren trenger å vite hvem som skriver, og når det gjelder.
glemte boka mi hos dere tror jeg|Hei! Jeg tror jeg glemte en bok på biblioteket i går. Har dere funnet den?|Hvem har tatt boka mi?|bok borte, hjelp|Du sier hva du har mistet, hvor og når. Da kan de hjelpe deg.`);
const dom = (r, n) => { const x = r.av(DOM); return V(`Gjør meldingen om til en **e-post til en voksen**. Hvilken er best?\n*${x[0]}*`, x[1], [x[2], x[3]], x[4], { hvis: { [x[2]]: "Tonen er for krass, eller viktige opplysninger mangler.", [x[3]]: "Den passer bedre i en melding til en venn." }, hint: "Den skal ha hilsen, hele setninger og de opplysningene mottakeren trenger." }); };
ferdighet({
  id: "s9-digitalt", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Språket på skjermen", ikon: "#", om: "Hvordan mobil og nett endrer måten vi skriver på.",
  forklar: () => [
    { t: "Vi har aldri skrevet så mye som nå. En chat er **skrift som ligner på tale**: korte replikker, ingen hilsen og ofte dialekt.", f: linjer([[["kommer om 10", "bla"]], [["ok snakkes", "gronn"]]], { p: 1 }) },
    { t: "I skrift mangler vi **stemme og ansikt**. Derfor har vi laget nye tegn for tone: smilefjes, *hahaha*, *neeeei* og STORE BOKSTAVER.", f: F.tabell([["Du skriver", "Leseren hører"], ["HVA", "roping"], ["neeeei", "en lang tone"], ["Ok.", "kanskje irritasjon"]]) },
    { t: "**Mottaker og medium** bestemmer språket. Samme beskjed ser ulik ut til en venn og til en lærer.", f: bokser([["Til en venn", "blir litt sen", "bla"], ["Til læreren", "Hei! Jeg blir ti minutter forsinket. Hilsen Nora i 9A", "gronn"]]) },
    { t: "På nett konkurrerer alle om blikket ditt. En **klikkfelle** skjuler det viktigste for at du skal klikke. En ærlig tittel forteller hva du får.", f: linjer([[X("Du vil ikke tro hva hun fant!", "Fant 80 år gammelt brev i kjelleren")]], { s: 18 }) },
    { t: "**Algoritmer** velger hva du får se, ut fra hva du har sett før. Derfor kan to personer få helt ulike bilder av den samme saken.", f: F.tabell([["Du har sett", "Du får mer av"], ["kattevideoer", "kattevideoer"], ["innlegg som er mot en sak", "innlegg som er mot saken"]]) },
    { t: "**Vanlig feil:** å tro at chatspråk er dårlig språk. Det passer der det hører hjemme. Feilen er å bruke det i en jobbsøknad.", f: linjer([[X("trenger jobb, har dere no", "Jeg ser etter en sommerjobb.")]], { s: 18 }) }
  ],
  oppgave: (n, r) => graderV([[dgb(["valg", "sorter"]), dtr(["valg"]), dkl(["valg", "sorter"])], [dgb(["sorter", "finn"]), dtr(["valg", "sorter"]), dkl(["sorter", "finn"]), dom], [dvi, dom, dtr(["finn", "sorter"]), dkl(["finn"])], [dvi, dtr(["alle", "sorter"]), dgb(["alle", "ute"]), dkl(["alle"])], [dvi, dtr(["ute", "alle"]), dkl(["ute", "alle"]), dgb(["ute", "alle"])]])(n, r)
});
/* ---------- Sammensatte tekster ---------- */
// Samme scene tegnet én gang. Utsnittet velges med viewBox.
const SCENE9 = () => `<rect width="200" height="130" fill="${fv("bla")}" fill-opacity=".28"/><circle cx="168" cy="24" r="11" fill="${fv("gul")}"/><path d="M0 74L38 38l28 26 34-40 40 44 26-20 34 30v52H0z" fill="${fv("graa")}" fill-opacity=".55"/><path d="M0 84q60-12 110 0t90-4v50H0z" fill="${fv("gronn")}" fill-opacity=".6"/><path d="M22 92V76l13-10 13 10v16z" fill="${fv("rod")}" stroke="#1d1a2f" stroke-width="1"/><rect x="31" y="81" width="8" height="11" fill="#1d1a2f"/>
<g stroke="#1d1a2f" stroke-width=".7" stroke-linejoin="round"><path d="M95 100l1 18h3.4l.6-14 .6 14h3.4l1-18z" fill="#3b4a6b"/><path d="M92.500 82q7.500-5 15 0l2 17-3.400.500-1-9v12h-10.200v-12l-1 9-3.400-.5z" fill="${fv("oransje")}"/><path d="M98 76h4v5h-4z" fill="#c08457"/><ellipse cx="100" cy="70.500" rx="5.600" ry="7" fill="#c98f63"/><path d="M94 71q-1.500-9.500 6-9.500t6 9.500q-1.500-5-6-5.300-4.500.3-6 5.300z" fill="#2c1f1a"/></g>
<ellipse cx="97.700" cy="70.800" rx="1.250" ry=".8" fill="#fff"/><ellipse cx="102.300" cy="70.800" rx="1.250" ry=".8" fill="#fff"/><circle cx="97.800" cy="70.800" r=".6" fill="#3a2a1c"/><circle cx="102.400" cy="70.800" r=".6" fill="#3a2a1c"/><path d="M96.300 69.300q1.400-.8 2.800-.1M100.900 69.200q1.400-.7 2.800.1" stroke="#2c1f1a" stroke-width=".45" fill="none" stroke-linecap="round"/><path d="M98.200 74.600q1.800 1 3.600 0" stroke="#7a3b2e" stroke-width=".6" fill="none" stroke-linecap="round"/><path d="M100 71.200l-.7 1.700h1.200" stroke="#8a5a3a" stroke-width=".35" fill="none"/>`;
const UTSN = ["Totalbilde", "Helfigur", "Nærbilde", "Ultranært bilde"], UTSV = ["0 0 200 130", "66 56 100 65", "82 60 36 23.4", "94.500 67.500 11 7.150"], UTSH = ["Vi ser hele stedet. Personen er liten i omgivelsene.", "Vi ser hele personen fra topp til tå, og hva hun gjør.", "Vi ser ansiktet. Da kommer vi tett på følelsene.", "Vi ser bare en detalj, her øynene. Det gir spenning eller viser at noe er viktig."];
const utsF = (i, b = 230) => F.svg(b, b * .65, `<svg x="2" y="2" width="${b - 4}" height="${b * .65 - 4}" viewBox="${UTSV[i]}" preserveAspectRatio="xMidYMid slice">${SCENE9()}</svg><rect x="2" y="2" width="${b - 4}" height="${b * .65 - 4}" rx="4" fill="none" stroke="var(--ink)" stroke-width="3"/>`, { alt: "Et bilde av en person i et landskap", maks: 340 });
const PERN = ["Normalperspektiv", "Froskeperspektiv", "Fugleperspektiv"], PERH = ["Kameraet er i øyehøyde. Det virker nøytralt, og vi møter personen som en likeverdig.", "Kameraet ser opp. Da virker personen stor, mektig eller truende.", "Kameraet ser ned. Da virker personen liten, eller vi får oversikt."];
const perF = i => { const y = [62, 146, 16][i], v = [0, -38, 30][i]; return F.svg(330, 176, F.linje(8, 166, 322, 166, { b: 4 }) + `<g stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"><path d="M243 118l3 46h10l2-34 2 34h10l3-46z" fill="#3b4a6b"/><path d="M236 72q22-12 44 0l6 44-9 1-4-22v27h-30v-27l-4 22-9-1z" fill="${fv("oransje")}"/><circle cx="258" cy="50" r="17" fill="#c98f63"/><path d="M240 50q-1-22 18-22t18 22q-6-12-18-12t-18 12z" fill="#2c1f1a"/></g>` + A.inn(`<path d="M74 ${y}L240 38M74 ${y}L242 158" stroke="${fv("bla")}" stroke-width="2.500" stroke-dasharray="6 6" fill="none"/><g transform="translate(54 ${y}) rotate(${v})"><rect x="-26" y="-15" width="38" height="30" rx="5" fill="${fv("graa")}" stroke="#1d1a2f" stroke-width="2.500"/><path d="M12-7l12-6v26l-12-6z" fill="${fv("graa")}" stroke="#1d1a2f" stroke-width="2.500" stroke-linejoin="round"/></g>`, .4), { alt: "Et kamera som filmer en person", maks: 420 }); };
const utsp = (r, n) => { const i = r.hel(0, 3); return r.sjanse(.55) ? V("Hva kaller vi dette **utsnittet**?", UTSN[i], ulikt(UTSN, UTSN[i]), { t: `**${UTSN[i]}:** ${UTSH[i]}` }, { fig: utsF(i), valg: UTSN, hint: "Hvor mye av personen og stedet ser du?" }) : V("Hva oppnår fotografen med dette utsnittet?", UTSH[i], ulikt(UTSH, UTSH[i]), { t: `Dette er et **${UTSN[i].toLowerCase()}**.` }, { fig: utsF(i), hint: "Hva legger du merke til først: stedet, kroppen, ansiktet eller en detalj?" }); };
const persp = (r, n) => { const i = r.hel(0, 2); return r.sjanse(.5) ? V("Hvilket **perspektiv** får bildet når kameraet står slik?", PERN[i], ulikt(PERN, PERN[i]), { t: `**${PERN[i]}:** ${PERH[i]}` }, { fig: perF(i), valg: PERN, hint: "Er kameraet lavere enn, høyere enn eller på høyde med øynene?" }) : V("Hvordan virker personen når kameraet står slik?", ["Likeverdig og nøytral", "Stor og mektig", "Liten eller sårbar"][i], ulikt(["Likeverdig og nøytral", "Stor og mektig", "Liten eller sårbar"], ["Likeverdig og nøytral", "Stor og mektig", "Liten eller sårbar"][i]), { t: `Dette er **${PERN[i].toLowerCase()}**. ${PERH[i]}` }, { fig: perF(i), hint: "Tenk deg at du ser personen gjennom kameraet." }); };
const SMB = gbank(`
Du vil vise hvor øde stedet er.|0|I et totalbilde blir personen liten, og landskapet får fortelle.
Filmen begynner med å vise byen handlingen foregår i.|0|Et totalbilde først gir leseren oversikt over stedet.
Du vil vise at hovedpersonen er helt alene på fjellet.|0|Med mye landskap rundt en liten person blir ensomheten synlig.
Du vil vise hva slags klær og kroppsspråk personen har.|1|Med hele kroppen i bildet ser vi både klær, holdning og bevegelse.
Du vil vise en danser i bevegelse.|1|Hele kroppen må være med for at vi skal se bevegelsen.
Du vil vise hvordan en fotballspiller tar en finte.|1|Vi må se hele spilleren, ikke bare ansiktet.
Du vil at vi skal føle det personen føler.|2|Følelser leser vi i ansiktet. Da må kameraet nær.
Du vil vise at noen holder tårene tilbake.|2|Små bevegelser i ansiktet synes bare på nært hold.
Du vil at leseren skal bli kjent med personen i intervjuet.|2|Et portrett tett på gir nærhet.
Du vil vise at fingeren skjelver over alarmknappen.|3|En detalj som fyller hele bildet, gir spenning.
Du vil vise at en liten nøkkel er viktig for handlingen.|3|Når detaljen fyller bildet, skjønner vi at den betyr noe.
Du vil vise ett blikk som avslører alt.|3|Med bare øynene i bildet får vi ikke se på noe annet.`);
const smb = b => (r, n) => gmaskin(r, n, SMB, UTSN, { sp: t => `Hvilket utsnitt passer best?\n${t}`, en: ["en god grunn til å velge totalbilde", "en god grunn til å velge helfigur", "en god grunn til å velge nærbilde", "en god grunn til å velge ultranært bilde"], sort: "Hvilket utsnitt passer best?", hint: "Hvor nær må vi for å se det som er viktig?", bare: G5(b) });
// Forankring og avløsning, og andre måter tekst og bilde virker sammen på
const FOB = gbank(`
Bilde av en eldre mann. Teksten: *Forfatter Nils Moe, fotografert hjemme i 2019.*|0|Teksten forteller hvem og hvor. Den låser fast hva bildet betyr.
Bilde av et rødt hus. Teksten: *Huset der bandet øvde for første gang.*|0|Uten teksten kunne huset vært hvilket som helst.
Kart over Norge. Teksten: *Fylkene etter 2024.*|0|Teksten forklarer hva kartet viser.
Bilde av en kopp. Teksten: *Kopp funnet under utgravingen i mai.*|0|Teksten sier hva vi skal legge i bildet.
Tegneserie der figuren smiler, mens boblen sier: *Dette kommer til å gå galt.*|1|Boblen gir oss noe nytt som bildet ikke viser. Vi trenger begge delene.
Film der vi ser en tom vei og hører en stemme si: *Han kom aldri tilbake.*|1|Bildet og stemmen forteller hver sin del av historien.
Bildebok: Teksten sier *Mia ryddet rommet*. Bildet viser alt under senga.|1|Bildet forteller noe teksten ikke sier. Sammen blir det morsomt.
Tegneserie der ruten er svart, og boblen sier: *Hvem slo av lyset?*|1|Uten boblen ville vi ikke skjønt noe. Uten svart rute ville replikken vært merkelig.
# 2
Bilde av en sirkel med farger. Teksten: *Slik fordeler elevene seg på fagene.*|0|Teksten forklarer hva figuren viser.
Bilde av en fugl. Teksten: *Lunde på Runde, Møre og Romsdal.*|0|Teksten sier hvilken fugl det er, og hvor den er.
Plakat med en knust telefon. Teksten: *Hun rakk ikke å svare.*|1|Teksten legger til en historie som bildet ikke viser alene. Leseren må kople de to.
Animasjonsfilm der to figurer krangler uten ord, mens musikken er munter.|1|Musikken sier noe annet enn bildet. Sammen gir de en ny mening.
Gammelt klassebilde. Teksten: *Klasse 7B i 1964. Læreren står til venstre.*|0|Teksten forteller hvem vi ser.
Reklame med en tom stol. Teksten: *Plassen din venter.*|1|Bildet viser en stol, og teksten gjør den til en invitasjon.`);
const FON = ["Forankring", "Avløsning"], fob = b => (r, n) => gmaskin(r, n, FOB, FON, { sp: t => `Er dette forankring eller avløsning?\n${t}`, en: ["forankring", "avløsning"], sort: "Forankring eller avløsning?", hint: "Forklarer teksten bildet, eller forteller de hver sin del?", bare: G5(b) });
const SMV = R(`
en film om å bli mobbet|Nærbilder og dempet lyd, for da kommer seeren tett på følelsene.|Mange tabeller, for da får seeren oversikt.|Muntre farger og rask musikk, for da kjeder ingen seg.|Målet er at seeren skal føle noe. Da må bilde og lyd virke i samme retning.
en brosjyre om førstehjelp|Nummererte tegninger med korte setninger, for da er det lett å følge stegene.|Ett stort bilde av en ambulanse, for det ser fint ut.|Lange avsnitt uten bilder, for da får man med alt.|Den som trenger førstehjelp, har dårlig tid. Tegninger viser *hvordan* bedre enn ord.
en presentasjon om befolkningen i verden|Et søylediagram, for da er det lett å sammenligne land.|En lang liste med tall, for det er mest nøyaktig.|Et bilde av en folkemengde, for det viser at vi er mange.|Diagrammer passer når leseren skal sammenligne.
en plakat som skal få folk til å bruke refleks|Et mørkt bilde med én lysende refleks og få ord, for da ser vi poenget på et sekund.|En lang tekst om loven, for da forstår alle hvorfor.|Mange små bilder av jakker, for da har alle noe å se på.|En plakat blir sett i farta. Ett sterkt bilde og få ord virker best.
en podkast om et gammelt sagn|En rolig stemme, stillhet og lyden av vind, for da lager lytteren bildene selv.|Et detaljert kart, for da finner lytteren fram.|Høy musikk hele tida, for da sovner ingen.|I lyd finnes det ikke bilder. Stemme, pauser og lyder må skape stemningen.
en nettartikkel om en ny bru|Korte avsnitt, mellomtitler og en tegning av brua, for leseren skummer på skjerm.|Hele teksten i ett avsnitt, for da ser den lang ut.|Bare et bilde av brua, for da slipper leseren å lese.|Mediet teller: På skjerm trenger leseren luft og tydelige innganger.
en tegneserie om en krangel|Små, tette ruter og store bokstaver, for da kjenner leseren presset.|Store, rolige ruter med mye luft, for da blir det spennende.|Ingen snakkebobler, for da må leseren gjette alt.|Formen på rutene og skriften er også virkemidler.
et foredrag om klima for barneskolen|Få ord, tydelige bilder og ett eksempel fra hverdagen, for da følger barna med.|Mange fagord og fotnoter, for da virker det mer seriøst.|Alt du skal si, skrevet på lysbildene, for da glemmer du ingenting.|Velg uttrykk etter mottakeren. Barn trenger det konkrete først.`);
const smvalg = (r, n) => { const x = r.av(SMV); return n > 4 && r.sjanse(.4) ? { type: "par", sp: "Hvilket valg passer til hvilken tekst?", par: r.trekk(SMV, 3).map(y => [stor(y[0]), y[1]]), hint: "Tenk på mottakeren og målet med teksten.", losning: "Et godt valg har alltid et *fordi*: Hva skal leseren forstå, føle eller gjøre?" } : V(`Du skal lage ${x[0]}. Hvilket valg er **best begrunnet**?`, x[1], [x[2], x[3]], x[4], { hint: "Hva er målet med teksten? Hvilket valg hjelper mottakeren mest?" }); };
const SMO = R(`forankring|teksten forklarer hva bildet viser\navløsning|tekst og bilde forteller hver sin del\nutsnitt|hvor mye av motivet vi får se\nperspektiv|vinkelen bildet er tatt fra\nblikkfang|det du ser først\nlayout|hvordan alt er plassert på siden\nmodalitet|en måte å uttrykke seg på, som skrift, bilde eller lyd\nkontrast|store forskjeller i farge, størrelse eller lys\nvoiceover|en stemme over bildene`);
ferdighet({
  id: "s9-sammensatt", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Sammensatte tekster", ikon: "T+B", om: "Når skrift, bilde og lyd arbeider sammen.",
  forklar: () => [
    { t: "En **sammensatt tekst** bruker flere uttrykksformer på en gang: skrift, bilde, lyd, farge og plassering. Hver av dem gjør noe de andre ikke kan.", f: F.tabell([["Uttrykk", "Er god til"], ["skrift", "å forklare hvorfor"], ["bilde", "å vise hvordan det ser ut"], ["lyd", "å skape stemning"], ["diagram", "å sammenligne tall"]]) },
    { t: "**Utsnittet** er hvor mye vi får se. Jo nærmere vi er, jo mer kommer vi inn på følelsene.", f: `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${[0, 1, 2, 3].map(i => `<div ${an("inn", .2 + i * .6)}width:46%;max-width:190px;text-align:center;font-size:13.5px;font-weight:700">${utsF(i, 200)}${UTSN[i]}</div>`).join("")}</div>` },
    { t: "**Perspektivet** er vinkelen. Ser kameraet opp på noen, virker de store. Dette er **froskeperspektiv**.", f: perF(1) },
    { t: "**Forankring:** Teksten forklarer bildet. **Avløsning:** Tekst og bilde forteller hver sin del, og vi trenger begge.", f: bokser([["Forankring", "Bilde: et rødt hus. Tekst: «Huset der bandet øvde.»", "bla"], ["Avløsning", "Bilde: en tom vei. Stemme: «Han kom aldri tilbake.»", "lilla"]]) },
    { t: "**Vanlig feil:** å pynte med bilder som ikke betyr noe. Du skal kunne svare på *hvorfor*: Jeg valgte nærbilde **fordi** leseren skal komme tett på.", f: linjer([[X("Jeg valgte bildet fordi det var fint.", "Jeg valgte nærbilde fordi vi skal se at hun er redd.")]], { s: 17 }) }
  ],
  oppgave: (n, r) => graderV([[utsp, persp, parTo("Finn ordet som passer til forklaringen.", SMO, ["Begrep", "Betydning"]), smb(["valg"])], [utsp, persp, fob(["valg", "sorter"]), smb(["valg", "sorter"])], [persp, fob(["finn", "sorter"]), smb(["finn", "sorter"]), smvalg, parTo("Finn ordet som passer til forklaringen.", SMO, ["Begrep", "Betydning"])], [smvalg, fob(["alle", "finn"]), smb(["sorter", "alle"])], [smvalg, fob(["ute", "alle"]), smb(["ute", "alle"])]])(n, r)
});

/* ---------- Lek med sjangrer ---------- */
const HAIKU = R(`
Tå-ke o-ver fjord.|Ei må-ke ro-per én gang.|In-gen sva-rer den.
Frost på vin-du-et.|Fin-ge-ren teg-ner en sol|som smel-ter en vei.
Et tomt klas-se-rom.|Sto-le-ne står på pul-ter.|Nå er det som-mer.
Mau-ren bæ-rer alt.|Et strå på stør-rel-se med|et helt li-te tre.
Reg-net tar pau-se.|Én drå-pe hen-ger i-gjen|og ven-ter på sol.
Bus-sen er for sen.|Vi de-ler én pa-ra-ply|og ler av vin-den.
Skjer-men er svart nå.|Da hø-rer jeg klok-ka gå|og reg-net som slår.
Før-ste snø i natt.|Hun-den snu-ser på spo-ret|av sin e-gen fot.`);
const SKEIVE = L(`Ka-ta-stro-fen kom|Stil-le|Vin-den tar tak i det sto-re, gam-le tre-et|Bjør-ka står a-le-ne ved vei-en og fry-ser|Sno|Nat-ta er full av stjer-ner som blun-ker til oss`.split("|").join("\n")).filter(x => ![5, 7].includes(stav(x)));
function stav(s) { return s.split(/[\s-]+/).filter(Boolean).length; }
const heil = s => s.replace(/-/g, ""), delF = s => setn([s.replace(/-/g, "·")], { s: 19 });
const hktell = (r, n) => { const x = r.av(HAIKU), i = r.hel(0, 2), k = n < 2 ? x[i] : r.sjanse(.3) ? r.av(SKEIVE) : x[i]; return { type: "tall", sp: `Hvor mange **stavelser** er det i linja?\n*${heil(k)}*`, svar: stav(k), hint: "Klapp én gang for hver vokallyd.", losning: { t: `Linja har ${tallord(stav(k))} stavelser.`, f: delF(k) } }; };
const hkmangler = (r, n) => { const x = r.av(HAIKU), i = r.hel(0, 2), a = [5, 7, 5][i], f = ulikt([...HAIKU.flat(), ...SKEIVE].filter(y => stav(y) !== a), ...x); return V(`Haikuen skal ha 5–7–5 stavelser. Hvilken linje kan stå på den tomme plassen?`, heil(x[i]), r.trekk(f, 3).map(heil), { t: `Linja skal ha **${tallord(a)}** stavelser:`, f: linjer(x.map(y => [y.replace(/-/g, "·")]), { p: .3 }) }, { fig: linjer(x.map((y, j) => [j === i ? "…" : heil(y)]), { p: .1 }), hint: "Tell stavelsene i linjene som står der. Hvor mange trengs?" }); };
const HKFEIL = [[1, "Ei må-ke ro-per høyt."], [2, "som smel-ter en li-ten vei."], [1, "Sto-le-ne står på gol-vet nå."], [0, "Mau-ren kan bæ-re alt."], [2, "og ven-ter på so-la."], [1, "Vi de-ler en pa-ra-ply nå"], [1, "Da hø-rer jeg klok-ka"], [2, "av sin e-gen po-te."]];
const hkfeil = r => { const i = r.hel(0, HAIKU.length - 1), [k, f] = HKFEIL[i]; return { type: "merk", sp: "En haiku har 5–7–5 stavelser. Én av linjene har feil antall. Trykk på den.", biter: HAIKU[i].map((y, j) => heil(j === k ? f : y)), svar: [k], hint: "Klapp stavelsene i hver linje. Den midterste skal ha sju.", losning: { t: `Linja har ${tallord(stav(f))} stavelser, men skulle hatt ${tallord([5, 7, 5][k])}. Slik kan den være:`, f: linjer(HAIKU[i].map(y => [y.replace(/-/g, "·")]), { p: .3 }) } }; };
const LIM = R(`
En snekker som bodde i Lom,|laget hus uten dører og rom.|Folk gikk rundt en stund|med en forvirret hund|og spurte: «Er innsida tom?»
En lærer som kom ifra Vang,|holdt foredrag hele dagen lang.|Da klokka slo tre,|var det ingen å se,|men han fortsatte med kor og sang.
En fisker som kom ifra Nes,|mistet mobilen i havet og ble hes.|Han ropte: «Hallo!»|til fiskene to,|men de svarte bare med et fres.
En hund som var bosatt på Ski,|ble jaget av en bitte liten bi.|Han rømte til fjells|i sin egen pels,|og der er han fortsatt, sier vi.`);
const limF = (x, skjul) => linjer(x.map((y, i) => i === skjul ? ["…"] : [y, ["a", "a", "b", "b", "a"][i] === "a" ? ["a", "bla"] : ["b", "oransje"]]), { s: 16, p: .3 });
const lim = (r, n) => { const x = r.av(LIM), i = r.av([1, 3, 4]); return V("Hvilken linje passer i limericken?", x[i], LIM.filter(y => y !== x).map(y => y[i]), { t: "En **limerick** har fem linjer og rimmønsteret **aabba**: Linje 1, 2 og 5 rimer, og linje 3 og 4 rimer.", f: limF(x) }, { fig: linjer(x.map((y, j) => [j === i ? "…" : y]), { s: 16, p: .1 }), hint: i === 3 ? "Den skal rime på linja foran." : "Den skal rime på den første linja." }); };
const HYN = ["Oppskrift", "Værmelding", "Annonse", "Bruksanvisning", "Sportsreferat", "Kontrakt"], HYB = gbank(`
Ta en neve mot og to strøkne vitser. Bland forsiktig, og server mens stemningen er varm.|0|Formen er en **oppskrift**: mengder og verb i bydeform. Innholdet handler om å få nye venner.
La ensomheten trekke i ti minutter. Tilsett én telefonsamtale. Rør til klumpene er borte.|0|Formen er en **oppskrift**, men det som skal lages, er en følelse.
Mandag: tett tåke i hodet fram til tredje time. Utover dagen ventes enkelte lyse tanker.|1|Formen er en **værmelding**, men det er humøret som blir varslet.
Kraftig lavtrykk fra kjøkkenet i kveld. Fare for lyn og torden når karakterboka åpnes.|1|Formen er en **værmelding**. Innholdet er stemningen hjemme.
Selges: En dårlig unnskyldning, lite brukt. Hentes omgående. Prutning umulig.|2|Formen er en **annonse**, men varen kan ikke selges på ekte.
Søskenmøte i kveld? Vi søker en lillesøster med tålmodighet. Lønn etter avtale, mest i sjokolade.|2|Formen er en **stillingsannonse**, men stillingen er å være søsken.
Trykk forsiktig på tenåringen. Vent til den har startet opp. Må ikke utsettes for spørsmål før klokka ti.|3|Formen er en **bruksanvisning**, men apparatet er et menneske.
Mormor leveres ferdig montert. Fyll på med kaffe hver tredje time. Skal ikke vaskes på over 40 grader.|3|Formen er en **bruksanvisning**. Mennesket blir beskrevet som en maskin.
Og der er han ute av senga! For en vending! Han runder dusjen, men mister sokken i siste sving!|4|Formen er et **sportsreferat**, men øvelsen er å stå opp om morgenen.
Mor angriper på venstresiden med oppvaskbørsten. Far ligger dypt i sofaen. Publikum holder pusten.|4|Formen er et **sportsreferat**, men kampen handler om husarbeid.
Undertegnede forplikter seg til å dele den siste biten. Brudd på avtalen medfører furting i inntil én time.|5|Formen er en **kontrakt**, men avtalen gjelder sjokolade.
§ 1 Vennskapet gjelder også på dårlige dager. § 2 Partene skal svare på meldinger innen rimelig tid.|5|Formen er en **kontrakt**, men den handler om vennskap.`);
const hyb = b => (r, n) => gmaskin(r, n, HYB, HYN, { sp: t => `Hvilken sjanger har teksten **lånt formen** fra?\n*${t}*`, en: ["formet som en oppskrift", "formet som en værmelding", "formet som en annonse", "formet som en bruksanvisning", "formet som et sportsreferat", "formet som en kontrakt"], sort: "Hvilken form har tekstene lånt?", hint: "Se på verbene, oppsettet og de faste uttrykkene. Hvor har du sett dem før?", bare: G5(b) });
const PPB = gbank(`
En sketsj der en TV-kokk bruker ti minutter på å beskrive én gulrot.|0|Den overdriver typiske trekk for å få oss til å le av sjangeren.
En falsk reklame for vann i boks, «nå med hundre prosent vann».|0|Den gjør narr av reklamespråk.
En heltefortelling der helten bruker et helt kapittel på å finne nøklene sine.|0|Den gjør noe hverdagslig stort og ler av heltefortellingen.
En forfatter skriver et nytt eventyr med trekningen i tre og «snipp, snapp, snute», fordi hun er glad i de gamle.|1|Den etterligner stilen med respekt, uten å gjøre narr.
En elev skriver et dikt i samme stil som et dikt fra 1800-tallet.|1|Det er en etterligning av stilen.
Et band lager en ny låt som høres ut som den kunne vært fra 1960-tallet.|1|Stilen er etterlignet, men låta er ny og ikke en spøk.
En novelle blir til en kortfilm.|2|Det samme innholdet blir flyttet til et nytt medium.
En roman blir gjort om til tegneserie.|2|Innholdet er det samme, men uttrykket er nytt.
Et dikt får melodi og blir til en sang.|2|Diktet blir flyttet til et nytt uttrykk.
En kjærlighetshistorie er skrevet som en rekke kvitteringer.|3|To sjangrer møtes: novelle og kvittering.
En kriminalgåte er skrevet som en matoppskrift.|3|To sjangrer er blandet i én tekst.
En selvbiografi er skrevet som en ordbok, fra A til Å.|3|To sjangrer er blandet i én tekst.`);
const PPN = ["Parodi", "Pastisj", "Adapsjon", "Sjangerblanding"], ppb = b => (r, n) => gmaskin(r, n, PPB, PPN, { sp: t => `Hva kaller vi dette?\n${t}`, en: ["en parodi", "en pastisj", "en adapsjon", "en sjangerblanding"], sort: "Hva slags sjangerlek er dette?", hint: "Ler teksten av sjangeren, hermer den med respekt, flytter den innholdet til et nytt medium, eller blander den to sjangrer?", bare: G5(b) });
const BRU = R(`
Det var en gang en prinsesse, klokka 08.14 tirsdag 3. mars, på kontor 412.|Eventyret er vanligvis uten bestemt tid og sted.|Eventyret har vanligvis ingen personer.|Eventyret begynner aldri med *det var en gang*.|Den nøyaktige tida og stedet krasjer med *det var en gang*. Det blir morsomt.
Kjære dagbok. Undersøkelsen omfattet 1 (én) informant, nemlig meg selv.|Dagboka har vanligvis et personlig og uformelt språk.|Dagboka har vanligvis en forteller som vet alt.|Dagboka skal ha kildeliste.|Det vitenskapelige språket viser hvor fremmed hun føler seg.
Vi avbryter sendingen: Snømannen i Parkveien er borte. Familien ber om ro.|Nyheter handler vanligvis om viktige hendelser.|Nyheter har aldri sted.|Nyheter begynner med *det var en gang*.|Den alvorlige tonen møter en bagatell. Kontrasten gir humor.
Helten så dragen i øynene. Så gikk han hjem, for det var tirsdag og taco.|Heltefortellingen ender vanligvis med en stor kamp.|Heltefortellingen har aldri en helt.|Heltefortellingen er alltid skrevet på vers.|Vi venter en kamp og får en hverdag. Bruddet gjør helten menneskelig.
Roser er røde. Fioler er blå. Ifølge måling nummer tre er de egentlig lilla, og det kan man slå opp.|Kjærlighetsdiktet bygger vanligvis på følelser, ikke målinger.|Kjærlighetsdiktet har vanligvis en kildeliste.|Kjærlighetsdiktet har aldri farger.|Når noen måler i et kjærlighetsdikt, blir vi overrasket.
Morderen var gartneren. Nå skal du få høre hvordan jeg ble venn med ham.|Krimfortellingen avslører vanligvis løsningen til slutt.|Krimfortellingen har vanligvis ingen morder.|Krimfortellingen er alltid sann.|Når vi får svaret først, blir spørsmålet *hvorfor* i stedet for *hvem*.
Oppskrift på pannekaker: Først må du forstå hvorfor bestemor aldri snakket om krigen.|Oppskriften holder seg vanligvis til det praktiske.|Oppskriften har vanligvis en hovedperson.|Oppskriften er vanligvis på vers.|Oppskriften åpner en dør til en familiehistorie.
Siste side: Hvem gjorde det? Bestem selv, og skriv det her: ________|Fortellingen har vanligvis en slutt som forfatteren har skrevet.|Fortellingen har vanligvis ingen personer.|Fortellingen har vanligvis to forfattere.|Leseren blir medforfatter.`);
const bru = (r, n) => { const x = r.av(BRU); return n > 3 && r.sjanse(.4) ? V(`Hva oppnår forfatteren med dette sjangerbruddet?\n*${x[0]}*`, x[4], r.trekk(BRU.filter(y => y !== x), 3).map(y => y[4]), `${x[1]} ${x[4]}`, { hint: "Hva ventet du, og hva fikk du?" }) : V(`Hvilken **regel for sjangeren** bryter teksten med vilje?\n*${x[0]}*`, x[1], [x[2], x[3]], x[4], { hint: "Hvilken sjanger begynner det som? Hva er uventet?" }); };
ferdighet({
  id: "s9-sjangerlek", fag: "skriving", trinn: 9, kap: "Skrive tekster", navn: "Lek med sjangrene", ikon: "?!", om: "Haiku, limerick, parodi og sjangerblanding.",
  forklar: () => [
    { t: "En **sjanger** er en avtale med leseren: Vi vet omtrent hva vi får. Kjenner du avtalen, kan du også *bryte* den med vilje.", f: F.tabell([["Sjanger", "Vi venter"], ["eventyr", "«Det var en gang»"], ["oppskrift", "mengder og bydeform"], ["nyhet", "saklig tone"]]) },
    { t: "Noen sjangrer har faste regler. En **haiku** har tre linjer med 5, 7 og 5 stavelser, ofte om et øyeblikk i naturen.", f: linjer(HAIKU[1].map((y, i) => [y.replace(/-/g, "·"), [`${[5, 7, 5][i]}`, "bla"]]), { s: 18, p: .9 }) },
    { t: "En **limerick** er et tullevers med fem linjer og rimmønsteret aabba.", f: limF(LIM[1]) },
    { t: "I en **sjangerblanding** låner du formen fra én sjanger og innholdet fra et helt annet sted.", f: bokser([["Form: bruksanvisning", "Trykk forsiktig på tenåringen. Vent til den har startet opp.", "oransje"]]) },
    { t: "En **parodi** overdriver for å gjøre narr. En **pastisj** hermer stilen med respekt. En **adapsjon** flytter innholdet til et nytt medium.", f: F.tabell([["Ord", "Eksempel"], ["parodi", "kokken som elsker gulroten for mye"], ["pastisj", "et nytt dikt i gammel stil"], ["adapsjon", "novellen blir film"]]) },
    { t: "**Vanlig feil:** å blande så mye at leseren ikke kjenner igjen noe. La formen være tydelig, så blir bruddet morsomt.", f: setn([["tydelig form", "gronn"], "+", ["uventet innhold", "oransje"]]) }
  ],
  oppgave: (n, r) => graderV([[hktell, hyb(["valg"]), ppb(["valg"])], [hkmangler, lim, hyb(["valg", "sorter"]), ppb(["valg", "sorter"])], [hyb(["finn", "sorter"]), bru, hkmangler, ppb(["finn"]), lim], [bru, ppb(["sorter", "alle"]), hkfeil, hyb(["alle", "par"])], [bru, ppb(["alle", "ute"]), hyb(["alle", "sorter", "par"]), hkfeil]])(n, r)
});
/* ==================== Nynorsk ==================== */
/* ---------- Norske ord i stedet for an-, be-, -het og -else ---------- */
const ORDREG = {
  b: ["Ord med be-", "Mange ord med **be-** har et eget ord på nynorsk: *begynnelse* → **byrjing**, *begrunnelse* → **grunngjeving**.", "Hvilket norsk ord betyr det samme?"],
  h: ["-het blir -leik, -dom, -semd eller -heit", "Endelsen **-het** finnes ikke på nynorsk. Den blir *-leik, -dom, -semd* eller *-heit*, og noen ord er helt nye: *sannhet* → **sanning**.", "Kan ordet ende på *-leik, -dom* eller *-semd*?"],
  e: ["-else blir -ing, -nad eller -sle", "Endelsen **-else** blir som regel **-ing** på nynorsk: *opplevelse* → **oppleving**. Noen få har helt egne former: *avgjørelse* → **avgjerd**.", "Kan ordet ende på *-ing*?"],
  k: ["Eget ord på nynorsk", "Ordet har sin egen form på nynorsk. Slike ord må du lære.", "Har du sett ordet i en nynorsk tekst før?"]
};
const ORDB9 = sbank(`
Vi hadde ei fin [oppleving|opplevelse] på fjellet.|e|opplevelse
Dette er ei viktig [hending|hendelse] i historia.|e|hendelse
Eg er sikker på at han seier [sanninga|sannheten].|h|sannhet
Dei gifta seg av [kjærleik|kjærlighet].|h|kjærlighet
Fuglen gir oss ei kjensle av [fridom|frihet].|h|frihet
Ho har ein alvorleg [sjukdom|sykdom].|k|sykdom
Det skjedde ei [ulykke|ulykkelse] i svingen.|k||Ordet er likt på bokmål og nynorsk. Ikke alle ord er ulike! (*Ulukke* er også riktig.)
Ho har ein god [eigenskap|egenskap].|k|egenskap
Dette er [byrjinga|begynnelsen] på noko nytt.|e|begynnelse
Ho [skildra|beskrev] utsikta for oss.|b|beskrive|Verbet *beskrive* kan brukes på nynorsk, men da heter fortida *beskreiv*. **Skildre** er et godt nynorsk ord.
Det var ei stor [overrasking|overraskelse].|e|overraskelse
Snøen låg, og [stilla|stillheten] var total.|h|stillhet
# 2
Forskarane gjorde ei [oppdaging|oppdagelse].|e|oppdagelse
Styret la fram [grunngjevinga|begrunnelsen] i går.|b|begrunnelse
Dei opna ei ny [utstilling|utstillelse] om steinalderen.|e||Her har både bokmål og nynorsk **-ing**.
Det er ein [føresetnad|forutsetning] at alle får vere med.|k|forutsetning
[Einsemda|Ensomheten] var det verste.|h|ensomhet
Politiet set i gang ei [undersøking|undersøkelse].|e|undersøkelse
[Tryggleiken|Sikkerheten] til barna kjem først.|h|sikkerhet
Leiaren har stor [påverknad|påvirkning] på laget.|k|påvirkning
Dette er ei god [skildring|beskrivelse] av byen.|b|beskrivelse
Det er ein stor [likskap|likhet] mellom søskena.|h|likhet
Dei kom fram til [semje|enighet] etter to timar.|h|enighet
Eg har høyrt den [forteljinga|fortellingen] før.|k|fortelling
# 3
[Merksemda|Oppmerksomheten] gjorde henne flau.|h|oppmerksomhet
Han tok ei [avgjerd|avgjørelse] med ein gong.|e|avgjørelse
Det finst ingen [løyndomar|hemmeligheter] her.|h|hemmelighet
[Utfordringa|Utfordringen] er å få alle med.|e|utfordring|Ord på *-ing* er hunkjønn på nynorsk: *ei utfordring – utfordringa*.
Eg har stor [vørdnad|ærbødighet] for arbeidet deira.|h|ærbødighet|*Vørdnad* betyr *stor respekt*. Mange nynorske substantiv ender på **-nad**.
Det var rein [dumskap|dumhet] å gå på isen.|h|dumhet
Toget har ein [fart|hastighet] på 200 kilometer i timen.|h|hastighet
Alle har [rett|rettighet] til å bli høyrde.|h|rettighet
Krigen førte til stor [liding|lidelse].|e|lidelse
Vi trong [kunnskapane|kunnskapene] hennar.|k|kunnskap|*Kunnskap* er hankjønn, og da heter det **-ane** i bestemt flertall.
[Dugleiken|Dyktigheten] hennar imponerte alle.|h|dyktighet
Det er ei [plage|plagelse] med all støyen.|e|plage|Enkle ord er ofte best: **plage** er likt på bokmål og nynorsk.`, ORDREG);
const AVLE = medGrad(`
0|sannhet|sanning
1|kjærlighet|kjærleik
1|sikkerhet|tryggleik
1|størrelse|storleik
2|frihet|fridom
2|sykdom|sjukdom
2|ungdom|ungdom
3|ensomhet|einsemd
3|oppmerksomhet|merksemd
0|opplevelse|oppleving
0|undersøkelse|undersøking
0|hendelse|hending
2|visdom|visdom
1|godhet|godleik
# 2
0|overraskelse|overrasking
0|utvikling|utvikling
4|forskjell|skilnad
4|påvirkning|påverknad
4|søknad|søknad
2|barndom|barndom
2|rikdom|rikdom
3|sparsomhet|sparsemd`, ([k, bm, nn]) => ({ k: +k, bm, nn }));
const AVN = ["-ing", "-leik", "-dom", "-semd", "-nad"], ORDP = R(`forskjell|skilnad|1\nmulighet|moglegheit\nsannhet|sanning\nkjærlighet|kjærleik\nfrihet|fridom\nensomhet|einsemd\nsikkerhet|tryggleik\noppmerksomhet|merksemd\nopplevelse|oppleving\nundersøkelse|undersøking\nhendelse|hending\nbegynnelse|byrjing\nanledning|høve|1\nanbefale|tilrå|1\nbekrefte|stadfeste|1\nbevegelse|rørsle|1\nbegrunnelse|grunngjeving\nstørrelse|storleik|1\navgjørelse|avgjerd\nforutsetning|føresetnad\npåvirkning|påverknad\nsykdom|sjukdom\nhemmelighet|løyndom\nformål|føremål|1`);
const ORDK = ORDP.filter(x => !x[2]);
const avsort = (r, n) => { const g = r.trekk([0, 1, 2, 3, 4], n > 3 ? 4 : 3).sort((a, b) => a - b), l = paaGrad(AVLE, n, 40), m = g.flatMap(k => r.trekk(l.filter(x => x.k === k), 2)); return { type: "sorter", sp: "Ordene står på bokmål. Hvilken **endelse** får de på nynorsk?", kurver: g.map(k => AVN[k]), ting: m.map(x => [x.bm, g.indexOf(x.k)]), hint: "Prøv å si ordet på nynorsk med hver endelse.", losning: { t: "Slik blir ordene:", f: F.tabell([["Bokmål", "Nynorsk"], ...m.map(x => [x.bm, `{gronn:${x.nn}}`])]) } }; };
const avskriv = (r, n) => { const x = r.av(ORDK); return { type: "tekst", sp: `Skriv et godt **nynorsk** ord for **${x[0]}**.`, svar: [x[1], ...({ moglegheit: ["mogelegheit", "høve"], byrjing: ["starten", "start", "opphav"], grunngjeving: ["grunngiving"], avgjerd: ["avgjersle"], fridom: ["fridomen"], "skilnad": ["ulikskap"], tryggleik: ["sikkerheit"], oppleving: [], stadfeste: ["bekrefte"], "høve": ["sjanse"], undersøking: ["gransking"], "tilrå": ["rå til"], "løyndom": ["hemmelegheit"], hending: ["hendelse"], "føremål": ["formål"], storleik: ["storleiken"], merksemd: ["merksemda"] }[x[1]] || [])], haand: false, hint: `Ordet begynner på *${x[1].slice(0, 2)}-*.`, losning: { t: `**${stor(x[0])}** er **${x[1]}** på nynorsk.`, f: setn([X(x[0], x[1])]) } }; };
ferdighet({
  id: "s9-nynorsk-ord", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Gode nynorske ord", ikon: "-leik", om: "Skilnad, kjærleik og høve i stedet for bokmålsord.",
  forklar: () => [
    { t: "Nynorsk bygger på dialektene. Derfor har språket ofte **egne ord** der bokmål har ord fra tysk og dansk.", f: F.tabell([["Bokmål", "Nynorsk"], ["forskjell", "skilnad"], ["anledning", "høve"], ["bevegelse", "rørsle"]]) },
    { t: "Endelsen **-het** finnes ikke. Den blir **-leik, -dom, -semd** eller **-heit**.", f: linjer([[X("kjærlighet", "kjærleik")], [X("frihet", "fridom")], [X("ensomhet", "einsemd")], [X("mulighet", "moglegheit")]], { s: 19 }) },
    { t: "Endelsen **-else** blir som regel **-ing**. Slike ord er hunkjønn: *ei oppleving – opplevinga*.", f: linjer([[X("opplevelse", "oppleving")], [X("undersøkelse", "undersøking")], [X("hendelse", "hending")]], { s: 19 }) },
    { t: "Kan du bruke et **verb**? Det er ofte den enkleste løsningen, og den mest nynorske.", f: setn([X("Vi foretok en undersøkelse.", "Vi undersøkte saka.")]) },
    { t: "Noen bokmålslignende ord er **også** lov: *forskjell, anledning, anbefale, størrelse* står i nynorskordboka. Men *skilnad, høve, tilrå* og *storleik* gir bedre flyt.", f: linjer([[["forskjell", "graa", "lov"], ["skilnad", "gronn", "godt valg"]], [["anledning", "graa", "lov"], ["høve", "gronn", "godt valg"]]], { p: .8 }) },
    { t: "**Vanlig feil:** å tro at alle ord må være ulike. *Ulykke, ungdom, søknad, lys* og *språk* er like på bokmål og nynorsk.", f: F.brikker(["ungdom", "søknad", "språk"], { s: 22 }) }
  ],
  oppgave: (n, r) => graderV([[a => smaskin(a, 1, ORDB9, { nn: true, uten: ["par"] }), parTo("Finn parene: bokmål og nynorsk.", ORDP.slice(0, 14).map(x => x.slice(0, 2)), ["Bokmål", "Nynorsk"])], [a => smaskin(a, 2, ORDB9, { nn: true, uten: ["par"] }), avsort, parTo("Finn parene: bokmål og nynorsk.", ORDP.map(x => x.slice(0, 2)), ["Bokmål", "Nynorsk"])], [a => smaskin(a, 3, ORDB9, { nn: true, uten: ["hvorfor", "par"] }), a => smaskin(a, 3, ORDB9, { nn: true, uten: ["par"] }), avsort], [a => smaskin(a, 4, ORDB9, { nn: true, uten: ["par"] }), avskriv, avsort], [a => smaskin(a, 5, ORDB9, { nn: true, uten: ["par"] }), avskriv]])(n, r),
  rask: r => { const x = r.av(ORDP), f = r.trekk(ulikt(ORDP.map(y => y[1]), x[1]), 2); return { q: x[0], svar: x[1], feil: [...(x[2] ? [] : [x[0]]), ...f].slice(0, 3) }; }
});

/* ---------- Samsvar: adjektiv og partisipp ---------- */
const SAMN = ["Vanlig: – / -t / -e", "På -leg: ingen -t", "På -en: -en / -e / -ne", "Uregelrett"], SAMB = {
  bank: medGrad(`
0|fin|fin|fint|fine
0|stor|stor|stort|store
0|rød|raud|raudt|raude
0|lang|lang|langt|lange
0|varm|varm|varmt|varme
1|vanskelig|vanskeleg|vanskeleg|vanskelege
1|vanlig|vanleg|vanleg|vanlege
1|farlig|farleg|farleg|farlege
1|hyggelig|hyggeleg|hyggeleg|hyggelege
2|åpen|open|ope/opent|opne
2|voksen|vaksen|vakse|vaksne
3|liten|liten|lite|små
3|gammel|gammal|gammalt|gamle
3|blå|blå|blått|blå/blåe
# 2
0|hvit|kvit|kvitt|kvite
0|høy|høg|høgt|høge
0|dyp|djup|djupt|djupe
0|sjuk|sjuk|sjukt|sjuke
1|tydelig|tydeleg|tydeleg|tydelege
1|ærlig|ærleg|ærleg|ærlege
2|skriven (skrevet)|skriven|skrive|skrivne
2|komen (kommet)|komen|kome|komne
2|stolen (stjålet)|stolen|stole|stolne
2|funnen (funnet)|funnen|funne|funne
3|ny|ny|nytt|nye
3|egen|eigen|eige|eigne
3|dum|dum|dumt|dumme
# 3
0|frisk|frisk|friskt|friske
0|god|god|godt|gode
1|herlig|herleg|herleg|herlege
1|skikkelig|skikkeleg|skikkeleg|skikkelege
2|broten (brutt)|broten|brote|brotne
2|frosen (frossen)|frosen|frose|frosne
2|bunden (bundet)|bunden|bunde|bundne/bunde
2|boren (båret)|boren|bore|borne
3|annen|annan|anna|andre
3|sann|sann|sant|sanne`, ([k, bm, a, b, c]) => ({ k: +k, bm: bm.replace(/^\S+ \((\S+)\)$/, "$1"), ord: a, f: [a, b, c].map(y => y.split("/")) })),
  kol: ["hankjønn", "intetkjønn", "flertall"], N: SAMN, spor: x => [1, 2], hint: "Se på substantivet: Er det *ein, ei, eit* eller flere?",
  sp: [x => `Dette er ein ___ ting.`, x => ({ kome: "Brevet er endeleg ___.", stole: "Biletet er ___.", funne: "Sporet er ___.", bore: "Barnet vart ___ inn.", bunde: "Tauet er ___ fast.", frose: "Vatnet er ___.", brote: "Glaset er ___.", skrive: "Brevet er ___ for hand." }[x.f[1][0]] || `Dette er eit ___ døme.`), x => ({ komne: "Gjestene er endeleg ___.", stolne: "Bileta er ___.", funne: "Spora er ___.", borne: "Barna vart ___ inn.", bundne: "Taua er ___ fast.", frosne: "Vatna er ___.", brotne: "Glasa er ___.", skrivne: "Breva er ___ for hand." }[x.f[2][0]] || `Dette er to ___ døme.`)],
  regel: x => ["De fleste adjektiv får **-t** i intetkjønn og **-e** i flertall.", "Adjektiv på **-leg** får **ikke** *-t* i intetkjønn: *eit vanskeleg ord*. I flertall får de **-e**.", "Ord på **-en** mister *n* i intetkjønn (*ope, skrive*) og får **-ne** i flertall (*opne, skrivne*). Det gjelder også partisipp av sterke verb etter *er* og *blir*.", "Dette ordet har sitt eget mønster og må læres."][x.k],
  falsk: (x, i) => { const [a, b, c] = x.f.map(y => y[0]); return i === 1 ? [x.k === 1 ? a + "t" : x.k === 2 ? a + "t" : a, c, x.k === 1 ? a.replace(/eg$/, "ig") : x.k === 2 ? b + "t" : "", x.k === 3 ? a + "et" : ""] : i === 2 ? [a, b, x.k === 1 ? a.replace(/leg$/, "lige") : "", x.k === 2 ? a + "e" : a + "er"] : [b, c]; },
  sort: "Hvilket mønster følger ordet på nynorsk?", sorthint: "Ender ordet på *-leg* eller *-en*?"
};
const SAMREG = { l: ["-leg uten -t", "Adjektiv på **-leg** får ikke *-t* i intetkjønn: *eit farleg dyr*.", "Hvordan ender adjektivet?"], t: ["Intetkjønn: -t", "I **intetkjønn** får de fleste adjektiv **-t**: *huset er stort*.", "Er substantivet *eit*-ord?"], f: ["Flertall: -e", "I **flertall** får adjektivet **-e**.", "Er det én eller flere?"], p: ["Sterke partisipp bøyes", "Partisipp av **sterke verb** retter seg etter substantivet når det står etter *er, var* eller *blir*: *boka er skriven, brevet er skrive, bøkene er skrivne*.", "Er substantivet *ein, ei, eit* eller flere?"], h: ["Etter har: ingen bøyning", "Etter **har** og **hadde** bøyes partisippet aldri. Det har samme form som i intetkjønn: *Eg har skrive.*", "Står det *har* eller *er* foran?"] };
const SAMS = sbank(`
Dette er eit [farleg|farlig|farlegt] dyr.|l
Huset er [stort|stor|store].|t
Bøkene er [gamle|gammal|gammalt].|f
Eg har eit [vanskeleg|vanskelig|vanskelegt] spørsmål.|l
Skoa mine er [nye|ny|nytt].|f
Eplet er [raudt|raud|raude].|t
Eg har [skrive|skriven|skrivne] eit brev.|h
Dørene er [opne|open|ope].|f
Vatnet er [kaldt|kald|kalde].|t
Det var eit [hyggeleg|hyggelig|hyggelegt] møte.|l
Dei har [kome|komen|komne] heim.|h
Vindauget er [ope|open|opne].|t||*Open* heter **ope** (eller *opent*) i intetkjønn.
# 2
Boka er [skriven|skrive|skrivne] av ei ung jente.|p
Brevet er [skrive|skriven|skrevet] for hand.|p
Breva er [skrivne|skriven|skrive] på nynorsk.|p
Sykkelen min er [stolen|stole|stjålet].|p
Gjestene er [komne|komen|kome].|p
Han er endeleg [komen|kome|komne] heim.|p
Nøkkelen er [funnen|funne|funnet].|p
Ho har [funne|funnen|funnet] nøkkelen.|h
Dette er eit [vanleg|vanlig|vanlegt] problem.|l
Tjuven har [stole|stolen|stjålet] sykkelen.|h
# 3
Songen vart [sungen|sunge|sunget] av heile koret.|p
Alle songane vart [sungne|sungen|sunge].|p
Isen er [broten|brote|brutt] opp.|p
Dei har [brote|broten|brotne] reglane.|h
Avtalen er [broten|brote|brutt].|p
Løfta er [brotne|broten|brote].|p
Kjøtet er [frose|frosen|frosne].|p
Hendene mine er heilt [frosne|frosen|frose].|p
Det er eit [tydeleg|tydelig|tydelegt] teikn.|l
Hunden er [bunden|bunde|bundet] til treet.|p
Hundane er [bundne|bunden|bundet] til treet.|p`, SAMREG);
ferdighet({
  id: "s9-nynorsk-samsvar", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Samsvar på nynorsk", ikon: "-e -ne", om: "Boka er skriven, brevet er skrive, bøkene er skrivne.",
  forklar: () => [
    { t: "**Adjektivet** retter seg etter substantivet, som på bokmål: ingen endelse, **-t** eller **-e**.", f: linjer([["ein", ["fin", "bla"], "dag"], ["eit", ["fin{rod:t}", "gronn"], "hus"], ["to", ["fin{rod:e}", "lilla"], "hus"]], { s: 19 }) },
    { t: "Adjektiv på **-leg** får **ikke** *-t* i intetkjønn.", f: linjer([["eit", X("farlegt", "farleg"), "dyr"], ["to", ["farleg{rod:e}", "lilla"], "dyr"]], { s: 19 }) },
    { t: "Ord på **-en** mister *n* i intetkjønn og får **-ne** i flertall.", f: F.tabell([["", "open", "skriven"], ["ein / ei", "open", "skriven"], ["eit", "ope", "skrive"], ["fleire", "opne", "skrivne"]]) },
    { t: "Her er nynorsk ulik bokmål: **Partisipp av sterke verb** bøyes også etter *er* og *blir*. Det må med!", f: linjer([["Boka er", ["skriven", "bla", "ei bok"], "."], ["Brevet er", ["skrive", "gronn", "eit brev"], "."], ["Bøkene er", ["skrivne", "lilla", "fleire"], "."]], { p: 1, s: 18 }) },
    { t: "**Vanlig feil:** å bøye etter *har*. Etter **har** er formen alltid den samme: *Eg har skrive boka. Eg har skrive bøkene.*", f: setn(["Eg har", X("skrivne", "skrive"), "bøkene."]) },
    { t: "Partisipp av **svake** verb, som *kjøpt* og *gløymt*, kan du velge om du vil bøye etter *er*: *Dei er kjøpt* eller *Dei er kjøpte*. Begge er riktige.", f: linjer([["Billettane er", ["kjøpt", "gronn"], "/", ["kjøpte", "gronn"], "."]]) }
  ],
  oppgave: (n, r) => graderV([[tabmaskin(SAMB, G5(["valg", "sorter"])), a => smaskin(a, 1, SAMS, { nn: true })], [tabmaskin(SAMB), a => smaskin(a, 2, SAMS, { nn: true })], [tabmaskin(SAMB, G5(["feilrute", "skriv", "flere"])), a => smaskin(a, 3, SAMS, { nn: true })], [tabmaskin(SAMB, G5(["skriv", "flere"])), a => smaskin(a, 4, SAMS, { nn: true }), a => smaskin(a, 4, SAMS, { nn: true })], [a => smaskin(a, 5, SAMS, { nn: true }), a => smaskin(a, 5, SAMS, { nn: true }), tabmaskin(SAMB, G5(["skriv"]))]])(n, r)
});

/* ---------- Uregelrette substantiv og verb ---------- */
const URS = {
  bank: medGrad(`
0|en mann|mann|mannen|menn|mennene|mannar/mannane
1|ei bok|bok|boka|bøker|bøkene|bokar/bøkane
1|en hånd|hand|handa|hender|hendene|handar/hendane
1|ei natt|natt|natta|netter|nettene|nattar/nettane
0|en fot|fot|foten|føter|føtene|fotar/føtane
0|en far|far|faren|fedrar|fedrane|fedrer/fedrene
1|ei mor|mor|mora|mødrer|mødrene|mødrar/mødrane
0|en bror|bror|broren|brør|brørne|brorar/brørane
1|ei søster|søster|søstera|søstrer|søstrene|søstrar/søstrane
1|ei datter|dotter|dottera|døtrer|døtrene|dottrar/døtrane
2|et øye|auge|auget|auge|auga|augar/augane
0|en sommer|sommar|sommaren|somrar|somrane|sommarar/sommarane
# 2
0|en vinter|vinter|vinteren|vintrar|vintrane|vinterar/vinterane
0|en finger|finger|fingeren|fingrar|fingrane|fingerar/fingerane
1|ei tann|tann|tanna|tenner|tennene|tannar/tennane
1|ei tå|tå|tåa|tær|tærne|tærar/tærane
1|ei ku|ku|kua|kyr|kyrne|kuar/kyrane
0|en ting|ting|tingen|ting|tinga|tingar/tingane
0|en feil|feil|feilen|feil|feila|feilar/feilane
0|en bonde|bonde|bonden|bønder|bøndene|bondar/bøndane
1|ei rot|rot|rota|røter|røtene|røtar/røtane
0|en sønn|son|sonen|søner|sønene|sonar/sønane
1|ei gås|gås|gåsa|gjæser|gjæsene|gåsar/gjæsane
2|et tre|tre|treet|tre|trea|treer/treene/treane`, ([k, bm, a, b, c, d, g]) => ({ k: +k, bm, ord: ["ein ", "ei ", "eit "][+k] + a, f: [[a], [b], [c], [d]], g: g.split("/") })).filter(x => x),
  kol: ["ubestemt entall", "bestemt entall", "ubestemt flertall", "bestemt flertall"], N: ["Hankjønn", "Hunkjønn", "Intetkjønn"], spor: () => [2, 3], hint: "Skifter ordet vokal i flertall?",
  sp: [x => `Eg ser ${x.ord.split(" ")[0]} ___.`, x => `Sjå på ${x.k === 2 ? "det" : "den"} ___!`, x => "Eg ser fleire ___.", x => "Sjå på dei ___!"],
  regel: x => { const [a, , c] = x.f.map(y => y[0]); return c === a ? `*${stor(x.ord)}* er likt i entall og flertall, og bestemt flertall ender på **-a**.` : /[æøåeyo]/.test(c[1] || "") && c.slice(0, 2) !== a.slice(0, 2) || c.replace(/[^aeiouyæøå]/g, "")[0] !== a.replace(/[^aeiouyæøå]/g, "")[0] ? `*${stor(x.ord)}* **skifter vokal** i flertall: *${a} – ${c}*.` : `*${stor(x.ord)}* mister en vokal i flertall: *${a} – ${c}*.`; },
  falsk: (x, i) => i === 2 ? [x.g[0], x.f[3][0], x.f[0][0] === x.f[2][0] || /^(son|tå|bok)$/.test(x.f[0][0]) ? "" : x.f[0][0] + "er"] : [x.g[1], x.f[2][0] === x.f[0][0] ? x.g[2] : x.f[2][0], /^(son|tå|bok)$/.test(x.f[0][0]) ? "" : x.f[0][0] + "ene"],
  sort: "Hvilket kjønn har ordet på nynorsk?", sorthint: "Heter det *ein, ei* eller *eit*?"
};
const URV = {
  bank: medGrad(`
0|være|vere|er|var|vore
0|gjøre|gjere|gjer|gjorde|gjort
0|si|seie|seier|sa|sagt
0|vite|vite|veit|visste|visst
0|gå|gå|går|gjekk|gått
0|få|få|får|fekk|fått
0|se|sjå|ser|såg|sett
0|komme|kome|kjem|kom|kome/komme
0|spørre|spørje|spør|spurde|spurt
0|legge|leggje|legg|la|lagt
0|stå|stå|står|stod|stått
0|dra|dra|drar/dreg|drog|dradd/dratt/drege
# 2
0|ligge|liggje|ligg|låg|lege
0|sitte|sitje|sit|sat|sete
0|le|le|ler|lo|ledd/lett
0|gi|gje|gjev/gir|gav|gjeve/gitt
0|slå|slå|slår|slo|slege/slått
0|velge|velje|vel|valde|valt
0|telle|telje|tel|talde|talt
0|selge|selje|sel|selde|selt
0|sette|setje|set|sette|sett
0|ta|ta|tar/tek|tok|tatt/teke
0|skjære|skjere|skjer|skar|skore
0|bære|bere|ber|bar|bore`, ([k, bm, inf, a, b, c]) => ({ k: 0, bm: "å " + bm, ord: "å " + inf, bmi: bm, f: [a, b, c].map(y => y.split("/")) })),
  kol: ["presens", "preteritum", "presens perfektum"], N: ["Uregelrett"], spor: () => [0, 1, 2], hint: "Prøv setningen i nåtid (*no*), fortid (*i går*) og med *har*.",
  sp: [() => "No ___ eg.", () => "I går ___ eg.", () => "Eg har ___."],
  regel: x => `*${stor(x.ord)}* har egne former som må læres: **${x.f.map(y => y[0]).join(" – ")}**.`,
  falsk: (x, i) => ({ vere: [["ær", "verer"], ["værte", "vore"], ["vært", "vart"]], gjere: [["gjør", "gjerar"], ["gjore", "gjør"], ["gjorde", "gjør"]], seie: [["sier", "seiar"], ["sagde", "seiet"], ["seiet", "sa"]], vite: [["vet", "vitar"], ["vissa", "vitte"], ["visste", "vitt"]], "gå": [["gåar", "gjenger"], ["gikk", "gjikk"], ["gjekk", "gåtte"]], "få": [["fåar", "fåer"], ["fikk", "fåtte"], ["fekk", "fåtte"]], "sjå": [["sjåar", "sjår"], ["så", "sjådde"], ["såg", "sjådd"]], kome: [["kommer", "komar"], ["kjem", "komde"], ["kommet", "kjem"]], "spørje": [["spørrer", "spørjer"], ["spurte", "spørja"], ["spurde", "spørt"]], leggje: [["legger", "leggjer"], ["legte", "lagde"], ["leggja", "ligge"]], "stå": [["ståar", "stårer"], ["stådde", "sto"], ["stod", "stådd"]], dra: [["draer", "dragar"], ["dradde", "drar"], ["drog", "draga"]], liggje: [["ligger", "liggjer"], ["lå", "ligga"], ["ligget", "låg"]], sitje: [["sitter", "sitjer"], ["satt", "sitta"], ["sittet", "sat"]], le: [["lear", "leer"], ["ledde", "lea"], ["lo", "leet"]], gje: [["giver", "gjevar"], ["ga", "gjevde"], ["gav", "gjevet"]], "slå": [["slåar", "slåer"], ["slådde", "slår"], ["slo", "slådd"]], velje: [["velger", "veljer"], ["valgte", "velja"], ["valgt", "valde"]], telje: [["teller", "teljer"], ["telte", "telja"], ["talde", "telja"]], selje: [["selger", "seljer"], ["solgte", "selja"], ["solgt", "selde"]], setje: [["setter", "setjer"], ["satte", "setja"], ["satt", "setja"]], ta: [["tager", "taar"], ["tadde", "tar"], ["tok", "tatte"]], skjere: [["skjærer", "skjerar"], ["skjerte", "skjera"], ["skåret", "skar"]], bere: [["berer", "berar"], ["berte", "bera"], ["båret", "bar"]] }[x.ord.slice(2)] || [[], [], []])[i]
};
ferdighet({
  id: "s9-nynorsk-uregel", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Uregelrette ord på nynorsk", ikon: "bøker", om: "Menn, hender, bøker, visste og gjekk.",
  forklar: () => [
    { t: "De vanligste ordene i språket er ofte **uregelrette**. Vi bruker dem så mye at de gamle formene har overlevd.", f: F.tabell([["Entall", "Flertall"], ["ein mann", "fleire menn"], ["ei hand", "fleire hender"], ["ei bok", "fleire bøker"], ["ein fot", "fleire føter"]]) },
    { t: "I mange ord **skifter vokalen** i flertall. Bestemt form får da som regel **-ene**: *bøkene, hendene*.", f: linjer([[["bok", "bla"], "→", ["b{rod:ø}ker", "gronn"], "→", ["bøkene", "gronn"]], [["natt", "bla"], "→", ["n{rod:e}tter", "gronn"], "→", ["nettene", "gronn"]]], { p: 1 }) },
    { t: "Ord på **-er** og **-ar** mister en vokal: *sommar – somrar*, *finger – fingrar*, *vinter – vintrar*.", f: linjer([[X("sommarar", "somrar")], [X("fingerar", "fingrar")]], { s: 19 }) },
    { t: "Disse **verbene** trenger du hver eneste dag. Lær rekkene som en regle.", f: F.tabell([["No", "I går", "Eg har"], ["er", "var", "vore"], ["gjer", "gjorde", "gjort"], ["veit", "visste", "visst"], ["går", "gjekk", "gått"], ["seier", "sa", "sagt"]]) },
    { t: "**Vanlig feil:** å legge til *-er* i presens der nynorsk ikke har endelse: *kommer, ligger, spørrer*.", f: linjer([["Eg", X("kommer", "kjem"), "i morgon."], ["Boka", X("ligger", "ligg"), "der."], ["Ho", X("spørrer", "spør"), "alltid."]]) }
  ],
  oppgave: (n, r) => (r.sjanse(.5) ? tabmaskin(URS, [, ["valg", "valg", "par"], ["valg", "rekke", "form"], ["rekke", "feilrute", "skriv", "flere"], ["skriv", "flere", "feilrute"], ["skriv", "skriv", "flere"]]) : tabmaskin(URV, [, ["valg", "valg", "par"], ["valg", "rekke"], ["rekke", "feilrute", "skriv", "flere"], ["skriv", "flere", "feilrute"], ["skriv", "skriv", "flere"]]))(r, n),
  rask: r => { const B = r.sjanse(.5) ? URS : URV, x = r.av(B.bank), i = r.av(B.spor(x)); return { q: B === URS ? `${x.ord} → fleire${i === 3 ? " (bestemt)" : ""}` : `${x.ord}: ${["no …", "i går …", "eg har …"][i]}`, svar: x.f[i][0], feil: gale(B, x, i).slice(0, 2).concat(gale(B, x, i).length < 2 ? [x.f[0][0] + "ane"] : []) }; }
});

/* ---------- Bindeord på nynorsk ---------- */
const BIREG = {
  v: ["Vilkår", "*Hvis* heter **dersom**, **viss** eller **om** på nynorsk.", "Er noe et krav for at noe annet skal skje?"],
  m: ["Motsetning", "*Selv om* heter **sjølv om**, og *til tross for* heter **trass i** (*til tross for* er også lov). *Likevel* er likt.", "Står de to delene mot hverandre?"],
  t: ["Tid", "*Siden* heter **sidan**, *fremdeles* heter **framleis**, *etter hvert* heter **etter kvart** og *hver gang* heter **kvar gong**. *Mens* kan hete **medan**.", "Handler det om når noe skjer?"],
  a: ["Årsak og følge", "*Derfor* kan hete **derfor** eller **difor**, og *fordi* er likt. *På grunn av* er også likt.", "Hva er årsaken, og hva er følgen?"],
  d: ["Eksempel og tillegg", "*Blant annet* heter **mellom anna**, *for eksempel* kan hete **til dømes**, og *dessuten* heter **dessutan**.", "Kommer det et eksempel eller noe i tillegg?"],
  s: ["Andre småord", "De vanligste småordene må du kunne: *bare* → **berre**, *fra* → **frå**, *sammen* → **saman**, *uten* → **utan**, *hvor* → **kvar**.", "Hvilket ord ville du sett i en nynorsk avis?"]
};
const BIND9 = sbank(`
Du kan bli med [dersom|hvis] du vil.|v|hvis
Vi gjekk ut [sjølv om|selv om] det regna.|m|selv om
Eg er heime [frå|fra] klokka tre.|s|fra
Ho likar [berre|bare] raude eple.|s|bare
Hunden låg [mellom|mellan] sofaen og bordet.|s||**Mellom** er likt på bokmål og nynorsk.
Eg har budd her [sidan|siden] eg var liten.|t|siden
Dei selde mykje, [mellom anna|blant annet] brød og ost.|d|blant annet
Turen var lang. [Dessutan|Dessuten] regna det.|d|dessuten
[Viss|Hvis] du spør, får du svar.|v|hvis
Ho kom [likevel|likavel], heldigvis.|m||**Likevel** er likt på bokmål og nynorsk.
Vi må snakke [saman|sammen] om dette.|s|sammen
Vi gjekk [gjennom|gjennem] skogen.|s||**Gjennom** er likt på bokmål og nynorsk.
# 2
Eg tek bussen [i staden for|i stedet for] bilen.|d|i stedet for|*I stedet for* heter **i staden for** på nynorsk.
Ho er den einaste [utanom|utenom] meg som veit det.|s|utenom
Vi har ikkje sett han [sidan|siden] i fjor.|t|siden
Ho er [nemleg|nemlig] veldig flink til å teikne.|a|nemlig|*Nemlig* heter **nemleg**, fordi *-lig* blir **-leg**.
Dei er flinke, [begge|beggje] to.|s||**Begge** er likt på bokmål og nynorsk.
[Medan|Imedens] dei andre sov, skreiv ho ferdig.|t|mens
Eg har [verken|hverken] sett eller høyrt han.|s|hverken|*Hverken* skrives **verken** på nynorsk.
# 3
Han sa det høgt, [slik at|således at] alle høyrde det.|a|slik at
[Heller ikkje|Heller ikke] i dag fekk vi svar.|s|heller ikke
Prisen aukar. [Følgjeleg|Følgelig] kjøper færre varene.|a|følgelig
Det er [framleis|fremdeles] kaldt ute.|t|fremdeles
[Etter kvart|Etter hvert] vart det stille.|t|etter hvert
Vi kan møtast [kvar som helst|hvor som helst].|s|hvor som helst
[Kvar gong|Hver gang] det snør, blir han glad.|t|hver gang
[Uansett kva|Uansett hva] som skjer, held vi saman.|v|uansett hva
[På den eine sida|På den ene siden] er det billig.|m|på den ene siden
Laget vann, [sjølv utan|selv uten] kapteinen.|m|selv uten
Ho gjekk [utan å|uten å] seie noko.|s|uten å
Eg fann alt [bortsett frå|bortsett fra] nøkkelen.|s|bortsett fra
Ho er [i alle fall|i hvert fall] trygg no.|m|i hvert fall`, BIREG);
// Hvilket bindeord gir mening? relasjon | setning med [riktig|galt|galt], alt på nynorsk
const BIMEN = sbank(`
Det regna heile dagen. [Likevel|Difor|Til dømes] gjekk vi på tur.|m
Bussen var full. [Difor|Likevel|Til dømes] måtte vi gå.|a
Mange dyr søv om vinteren, [til dømes|sjølv om|difor] bjørnen.|d
[Sjølv om|Fordi|Dersom] eg øvde mykje, fekk eg det ikkje til.|m
[Dersom|Sjølv om|Medan] du skundar deg, rekk du bussen.|v
Eg blir heime [fordi|sjølv om|dersom] eg er sjuk.|a
[Medan|Dersom|Slik at] mor laga mat, dekte eg bordet i går.|t
Ho las høgt [slik at|sjølv om|fordi] alle kunne høyre det.|a
# 2
Hytta er lita. [Dessutan|Likevel|Til dømes] manglar ho straum.|d
Han var trøytt, men [likevel|difor|til dømes] sprang han heile vegen.|m
[Etter at|Dersom|Sjølv om] vi hadde ete, gjekk vi ut i sola.|t
Broren min elskar fisk. Eg, [derimot|difor|til dømes], held meg til pasta.|m
[Trass i|På grunn av|Til dømes] stormen kom båten fram i tide.|m
[På grunn av|Trass i|Til dømes] stormen låg båten i hamn i tre dagar.|a
Du får låne boka [dersom|sjølv om|slik at] du lovar å ta vare på henne.|v
Vi kan spare straum på mange måtar. Vi kan [mellom anna|likevel|derimot] dusje kortare.|d`, Object.fromEntries(Object.entries(BIREG).map(([k, v]) => [k, [v[0], { v: "Den ene setningen er et **vilkår** for den andre.", m: "Setningene står i **motsetning** til hverandre.", t: "Setningene henger sammen i **tid**.", a: "Den ene setningen er **årsaken** til den andre.", d: "Den andre setningen gir et **eksempel** eller et **tillegg**.", s: "" }[k], "Les begge setningene. Hvordan henger de sammen?"]])));
const bimen = b => (r, n) => smaskin(r, n, BIMEN, { nn: true, velg: "Teksten er på nynorsk. Hvilket bindeord gir mening?", velgAlle: "Teksten er på nynorsk. Hvilket bindeord gir mening i hver setning?", hvilken: "I hvilken tekst passer bindeordet?", flere: "I hvilke tekster passer bindeordet?", finnFeil: "I én av tekstene passer ikke bindeordet. Hvilken?", sorter: "Hvilken sammenheng viser bindeordet?", bare: G5(b) });
const BIP = R(`hvis|dersom\nselv om|sjølv om\nsiden|sidan\nblant annet|mellom anna\nfor eksempel|til dømes\ndessuten|dessutan\ntil tross for|trass i\ni stedet for|i staden for\nfra|frå\nbare|berre\nsammen|saman\nuten|utan\nnemlig|nemleg\nfremdeles|framleis\nhver gang|kvar gong\netter hvert|etter kvart\nunntatt|unnateke`);
ferdighet({
  id: "s9-nynorsk-binding", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Bindeord på nynorsk", ikon: "og så", om: "Dersom, sjølv om, sidan og mellom anna.",
  forklar: () => [
    { t: "Bindeord og småord står i nesten hver setning. Et eneste *hvis* eller *selv om* avslører at teksten egentlig er tenkt på bokmål.", f: F.tabell([["Bokmål", "Nynorsk"], ["hvis", "dersom, viss, om"], ["selv om", "sjølv om"], ["siden", "sidan"], ["fremdeles", "framleis"]]) },
    { t: "Noen faste uttrykk er helt ulike.", f: linjer([[X("blant annet", "mellom anna")], [X("til tross for", "trass i")], [X("i stedet for", "i staden for")]], { s: 19 }) },
    { t: "Andre er **helt like**: *fordi, likevel, derimot, derfor, etter at, først, både … og*. Ikke lag nye former av dem!", f: F.brikker(["fordi", "likevel", "derimot"], { s: 22 }) },
    { t: "Som på bokmål må bindeordet passe til **meningen**. *Difor* viser en følge. *Likevel* viser en motsetning.", f: linjer([["Det regna.", ["Difor", "bla", "følge"], "vart vi heime."], ["Det regna.", ["Likevel", "oransje", "motsetning"], "gjekk vi ut."]], { p: 1 }) },
    { t: "**Vanlig feil:** å starte med *Hvis*. Skriv *Dersom* eller *Viss*, og husk komma etter leddsetningen.", f: setn([X("Hvis", "Dersom"), "du vil", K, "kan du bli med."]) }
  ],
  oppgave: (n, r) => graderV([[a => smaskin(a, 1, BIND9, { nn: true }), parTo("Finn parene: bokmål og nynorsk.", BIP, ["Bokmål", "Nynorsk"]), bimen(["velg"])], [a => smaskin(a, 2, BIND9, { nn: true, uten: ["sorter"] }), bimen(["velg", "sorter"])], [a => smaskin(a, 3, BIND9, { nn: true, uten: ["hvorfor"] }), bimen(["flere", "finnFeil", "tekst3"])], [a => smaskin(a, 4, BIND9, { nn: true, uten: ["sorter"] }), bimen(["flere", "sorter"])], [a => smaskin(a, 5, BIND9, { nn: true }), a => smaskin(a, 5, BIND9, { nn: true }), bimen(["tekst3", "finnFeil"])]])(n, r),
  rask: r => { const x = r.av(BIP); return { q: x[0], svar: x[1], feil: r.trekk(ulikt(BIP.map(y => y[1]), x[1]), 2) }; }
});

/* ---------- Rett hele tekster på nynorsk ---------- */
// «Tittel|tekst med [riktig|feil|kode]» der koden er v (verb), s (substantiv), p (pronomen), m (småord), a (adjektiv), o (ordvalg)
const TFEIL = { v: "Verb", s: "Substantiv", p: "Pronomen", m: "Småord", a: "Adjektiv", o: "Ordvalg" };
const tekb = t => medGrad(t, ([tit, tx], l) => { const st = [...tx.matchAll(/\[([^|\]]+)\|([^|\]]+)\|([a-z])\]/g)].map(m => [m[1], m[2], m[3]]); if (st.length < 6 || st.some(s => !TFEIL[s[2]])) throw new Error("Feil i teksten: " + l); return { tit, tx, st }; });
const tfLos = (x, i) => ({ t: "Slik skal det være:", f: F.tabell([["Ikke", "Men", "Hva slags feil"], ...i.map(j => [`{graa:${x.st[j][1]}}`, `{gronn:${x.st[j][0]}}`, TFEIL[x.st[j][2]]])]) });
const enord = x => x.st.map((s, i) => / /.test(s[1]) ? -1 : i).filter(i => i >= 0), tfig = (x, v) => bokser([[x.tit, medFeil(x.tx, v), "graa"]]);
const TEKM = {
  fyll: (r, n, l) => { const x = r.av(l), v = r.trekk(x.st.map((_, i) => i), [, 4, 5, 5, 6, 7][n]); let k = -1; return { type: "fyll", sp: `Velg de **nynorske** ordene.\n**${x.tit}**`, tekst: x.tx.replace(/\[([^|\]]+)\|([^|\]]+)\|[a-z]\]/g, (_, a, b) => v.includes(++k) ? `[${a}|${b}]` : a), hint: "Hvilket av ordene kunne stått i en bokmålstekst?", losning: tfLos(x, v.sort((a, b) => a - b)) }; },
  merk: (r, n, l) => { const x = r.av(l), v = r.trekk(enord(x), [, 1, 2, 3, 4, 5][n]).sort((a, b) => a - b); let k = -1; return { type: "merk", sp: `Teksten skal være på nynorsk, men ${v.length > 1 ? tallord(v.length) + " ord" : "ett ord"} er ikke det. Trykk på ${v.length > 1 ? "dem" : "det"}.\n**${x.tit}**`, tekst: x.tx.replace(/\[([^|\]]+)\|([^|\]]+)\|[a-z]\]/g, (_, a, b) => v.includes(++k) ? `[${b}]` : a), hint: n > 3 ? "Les tre ganger: Se først på verbene, så på substantivene og til slutt på småordene." : `Se særlig etter ${ulikt(v.map(i => TFEIL[x.st[i][2]].toLowerCase())).join(" og ")}.`, losning: tfLos(x, v) }; },
  bytt: (r, n, l) => { const x = r.av(l), i = r.av(enord(x)), s = x.st[i], e = x.st.filter(y => y[2] === s[2] && y[0].toLowerCase() !== s[0].toLowerCase()), f = r.trekk(ulikt((e.length > 1 ? e : x.st).map(y => y[0].toLowerCase()), s[0].toLowerCase(), s[1].toLowerCase()), 2); return V(`I teksten står det **${s[1]}**. Hva skal det stå på nynorsk?`, s[0], f.map(y => y.toLowerCase()), tfLos(x, [i]), { fig: tfig(x, [i]), hint: "Finn ordet i teksten. Hva betyr det?" }); },
  tell: (r, n, l) => { const x = r.av(l), a = r.hel(1, 4), v = r.trekk(x.st.map((_, i) => i), a).sort((p, q) => p - q); return { type: "tall", sp: "Hvor mange **steder** i teksten er det skrevet bokmål i stedet for nynorsk?", fig: tfig(x, v), svar: a, hint: "Det er mellom ett og fire steder. Les setning for setning.", losning: tfLos(x, v) }; },
  slag: (r, n, l) => { const g = r.trekk(Object.keys(TFEIL), 3), a = l.flatMap(x => x.st), ting = g.flatMap((k, i) => r.trekk([...new Map(a.filter(s => s[2] === k).map(s => [s[1].toLowerCase(), s])).values()], 2).map(s => [s, i])); return { type: "sorter", sp: "Dette er bokmål i en nynorsktekst. Hva slags **feil** er det?", kurver: g.map(k => TFEIL[k]), ting: ting.map(([s, i]) => [s[1].toLowerCase(), i]), hint: g.includes("o") ? "*Ordvalg* er ord som heter noe helt annet på nynorsk, som *muligheten* og *moglegheita*." : "Hva slags ord er det? Substantiv kan du sette *en, ei* eller *et* foran.", losning: { t: "Slik heter det på nynorsk:", f: F.tabell([["Bokmål", "Nynorsk", "Slag"], ...ting.map(([s]) => [s[1].toLowerCase(), `{gronn:${s[0].toLowerCase()}}`, TFEIL[s[2]]])]) } }; },
  rett: (r, n, l) => { const x = r.av(l), del = x.tx.split(/(?<=[.!?]) (?=[A-ZÆØÅ\[«–])/).filter(s => { const k = (s.match(/\[/g) || []).length; return k > 1 && k < 5 && hel(s).length < 110; }); if (!del.length) return TEKM.merk(r, n, l); const s = r.av(del), st = [...s.matchAll(/\[([^|\]]+)\|([^|\]]+)\|([a-z])\]/g)].map(m => [m[1], m[2], m[3]]), v = r.trekk(st.map((_, i) => i), Math.min(n > 4 ? 4 : 2, st.length)).sort((a, b) => a - b); return { type: "tekst", sp: `Rett setningen så alt blir nynorsk. ${stor(tallord(v.length))} steder er feil.`, start: medFeil(s, v), svar: hel(s), noye: true, hint: "Se etter bokmålsord og bokmålsendelser.", losning: tfLos({ st }, v) }; }
};
const TEKPLAN = [, ["bytt", "fyll", "merk"], ["fyll", "merk", "slag"], ["merk", "tell", "fyll", "slag"], ["merk", "tell", "rett"], ["merk", "rett", "tell"]];
const tekmaskin = (bank, bare) => (r, n) => TEKM[r.av((bare || TEKPLAN)[n])](r, n, paaGrad(bank, n, 8));
const TEKB9 = tekb(`
Den nye naboen|[Eg|Jeg|p] møtte den nye naboen i går. [Ho|Hun|p] [heiter|heter|v] Selma og er [frå|fra|m] Bodø. Familien [kjem|kommer|v] til å bu her i to år. Ho spurde om eg [visste|viste|v] kvar butikken var. No [veit|vet|v] eg at ho har to [brør|brødre|s]. Det er [berre|bare|m] éin ting eg [ikkje|ikke|m] fekk spurt om.
Middag for heile klassen|Vi skulle lage mat til heile klassen. Først kjøpte vi [grønsaker|grønnsaker|s] og ris. [Korleis|Hvordan|m] deler ein ein lauk utan å grine? Ingen [visste|viste|v] det. [Kvar|Hvor|m] var saltet? Til slutt fann Omar det i [lomma|lommen|s] si. Maten [vart|ble|v] god, og [lærarane|lærerne|s] ville ha meir. Eg trur [dei|de|p] var svoltne.
Ein tur på fjellet|Laurdag [gjekk|gikk|v] vi på tur. Vi [såg|så|v] to [elgar|elger|s] og ei ørn. Stien var bratt, og [steinane|steinene|s] var våte. [Ho|Hun|p] som gjekk fremst, sa at vi [ikkje|ikke|m] måtte skunde oss. På toppen åt vi [appelsinar|appelsiner|s]. Det er den [finaste|fineste|a] turen eg har vore på.
Kvifor eg spelar trommer|Folk spør ofte [kvifor|hvorfor|m] eg [spelar|spiller|v] trommer. Eg [veit|vet|v] det [ikkje|ikke|m] heilt sjølv. Kanskje er det lyden. Kanskje er det at hendene får [gjere|gjøre|v] [noko|noe|p] medan hovudet kviler. Naboen [seier|sier|v] at han har vent seg til bråket. Det trur [eg|jeg|p] så gjerne.
Biblioteket|Biblioteket er den beste staden i byen. Der er det stille og varmt. Ingen spør [kva|hva|p] du [gjer|gjør|v]. Dei [tilsette|ansatte|o] kjenner namnet mitt. [Dei|De|p] finn alltid [noko|noe|p] eg [ikkje|ikke|m] visste at eg ville lese. I går lånte eg tre [romanar|romaner|s] og to [teikneseriar|tegneserier|s].
Hunden som forsvann|Hunden vår [heiter|heter|v] Balder. Ein kveld kom han [ikkje|ikke|m] [heim|hjem|m]. Vi leita i fleire [timar|timer|s]. [Kvar|Hvor|m] kunne han vere? Til slutt høyrde vi ein lyd [frå|fra|m] garasjen. Der sat han og [fraus|frøs|v]. [Auga|Øynene|s] hans lyste i mørket. Eg har aldri [vore|vært|v] så glad.
# 2
Dagen utan straum|Straumen [forsvann|forsvant|v] klokka fem. Heile gata [vart|ble|v] mørk. Vi fann fram [lykter|løkter|s] og eit gammalt sjakkbrett. Mor las høgt [frå|fra|m] ei bok, og vi [sat|satt|v] tett [saman|sammen|m] i sofaen. [Etter kvart|Etter hvert|m] vart det kaldt. Likevel var det ein av dei beste [kveldane|kveldene|s] på lenge.
Sommarjobben|I sommar [arbeidde|arbeidet|v] eg i ein gardsbutikk. Det [vanskelegaste|vanskeligste|a] var å hugse alle [prisane|prisene|s]. [Kundane|Kundene|s] var [hyggelege|hyggelige|a], og [nokre|noen|p] kom kvar einaste dag. Eg har lært at jordbær [toler|tåler|v] lite. Til slutt fekk [eg|jeg|p] løn og ein pose gulrøter på kjøpet.
Ei uventa pakke|På trappa låg det ein pakke [utan|uten|m] namn. Eg visste [ikkje|ikke|m] [kven|hvem|p] som hadde sendt han. Inni låg det ei bok og eit kort. «Denne bør du lese før du [seier|sier|v] nei», stod det. Eg har spurt alle kusinene mine, men [dei|de|p] [berre|bare|m] ler. No har eg [lese|lest|v] halve boka.
Sykkelen som vart stolen|Sykkelen min vart [stolen|stjålet|v] på fredag. Han var [raud|rød|a] og heilt ny. Eg hadde låst han, men låsen var [broten|brutt|v]. Politiet [skreiv|skrev|v] ned alt eg sa. Dei meinte at [moglegheita|muligheten|o] for å finne han var lita. To [dagar|dager|s] etterpå ringde [nokon|noen|p] på døra. Der stod sykkelen!
# 3
Skulen i framtida|Korleis blir skulen om femti år? [Nokre|Noen|p] trur at [elevane|elevene|s] kjem til å vere [heime|hjemme|m]. Eg trur vi treng [kvarandre|hverandre|p] for å lære. Ei [undersøking|undersøkelse|o] frå skulen vår viser det same: [Dei|De|p] fleste ville sakne friminutta mest. [Moglegheitene|Mulighetene|o] blir fleire, men eg håpar [klasserommet|klasseværelset|s] består.
Det vanskelege valet|Eg måtte [velje|velge|v] mellom musikk og idrett. Det var eit [vanskeleg|vanskelig|a] val, for eg liker begge delar. [Rådgjevaren|Rådgiveren|s] sa at eg skulle høyre på meg [sjølv|selv|p]. Men [kva|hva|p] [gjer|gjør|v] du når du vil to ting samtidig? Eg valde musikk, og det har eg aldri [angra|angret|v] på. Fotballen har eg [framleis|fremdeles|m] på fritida.
Då snøen kom|I natt kom den første snøen. Han låg [kvit|hvit|a] og urørt over [hustaka|hustakene|s]. Barna sprang ut utan [vottar|votter|s], og hundane [vart|ble|v] heilt ville. Klokka åtte var vegen framleis sperra. Bussen [stod|sto|v] fast i bakken. [Nokre|Noen|p] kom ikkje på jobb i tide, men dei [smilte|smilet|v] likevel.
Eit brev til meg sjølv|Hei, du som er tjue år! Eg håpar at du [framleis|fremdeles|m] syng [kvar|hver|p] dag. Har du [slutta|sluttet|v] å bite negler? No er eg femten og lurer på alt. [Kjærleiken|Kjærligheten|o] verkar komplisert. Vennskap er det viktigaste eg har. [Sei|Si|v] til meg at det går bra. [Eg|Jeg|p] gler meg til å møte deg.
Bandøving|Vi øver kvar onsdag i kjellaren til bestefar. Trommene står ved sida av fryseboksen, og [gitarane|gitarene|s] heng på veggen. [Songaren|Sangeren|s] vår er alltid for sein. Då [spelar|spiller|v] vi [berre|bare|m] litt for oss sjølve. [Songane|Sangene|s] er [vanskelege|vanskelige|a], men vi har [laga|laget|v] dei sjølve. [Kven|Hvem|p] [veit|vet|v] kva det blir til?`);
ferdighet({
  id: "s9-nynorsk-rett", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Rett en nynorsktekst", ikon: "nn ✓", om: "Finn bokmålsordene som har sneket seg inn.",
  forklar: () => [
    { t: "Alle blander litt når de skriver sidemål. Det viktige er å **oppdage** det når du leser gjennom.", f: bokser([["Utkast", "{rod:Jeg} møtte naboen i går. Ho {rod:heter} Selma.", "rod"], ["Rettet", "{gronn:Eg} møtte naboen i går. Ho {gronn:heiter} Selma.", "gronn"]]) },
    { t: "Les teksten **tre ganger**, og se etter én ting om gangen. Da finner du mye mer enn når du ser etter alt på en gang.", f: bokser([["1. Verb", "kjem, gjer, veit, vart, spelar", "bla"], ["2. Substantiv", "timar, dagane, jentene, husa", "oransje"], ["3. Pronomen og småord", "eg, dei, noko, ikkje, berre, frå", "gronn"]]) },
    { t: "Sjekk til slutt **ordvalget**. Ord på *-het* og *-else* er som regel bokmål.", f: linjer([[X("muligheten", "moglegheita")], [X("undersøkelse", "undersøking")], [X("kjærligheten", "kjærleiken")]], { s: 19 }) },
    { t: "**Vanlig feil:** å stole på at det «ser rett ut». *Viste* og *visste* finnes begge på nynorsk, men betyr ulike ting. Les hele setningen.", f: setn(["Ingen", X("viste", "visste"), "kvar saltet var."]) }
  ],
  oppgave: (n, r) => tekmaskin(TEKB9)(r, n)
});

/* ---------- Skriv på nynorsk ---------- */
const NNSJ9 = ["Pronomena er nynorske: eg, ho, dei, dykk", "Verba har rett form: kjem, gjer, vart, skreiv", "Substantiva har rett ending: gutane, jentene, husa", "Bindeorda er nynorske: dersom, sjølv om, sidan", "Eg har unngått ord på -het og -else", "Eg har slått opp orda eg var usikker på"];
const NNFRI9 = R(`
Skriv ein **nyheitsartikkel** på **nynorsk** om noko som har skjedd på skulen (du kan dikte).|**Geit tok bussen til skulen**\\n\\nEi geit gjekk om bord i skulebussen på Haugen onsdag morgon. Ho vart med heilt til skuleporten.\\n\\n– Ho stod heilt roleg i midtgangen, seier Leila Nordli i 9A.\\n\\nSjåføren oppdaga den nye passasjeren først då ho byrja å ete på ein ryggsekk. Han stoppa bussen, men geita ville ikkje ut.\\n\\nRektor ringde til bonden, som kom og henta ho ein time seinare. Ingen vart skadde, men to matpakkar og ei mattebok er borte.\\n\\nBonden lovar å reparere gjerdet før helga.
**Drøft** på **nynorsk**: Bør mobilen vere forboden heile skuledagen?|Mange skular samlar inn mobilane om morgonen. Er det ein god idé?\\n\\nPå den eine sida blir det rolegare i timane. Vi snakkar meir saman i friminutta, og ingen treng vere redd for å bli filma. Det er eit sterkt argument.\\n\\nPå den andre sida er mobilen òg eit verktøy. Vi brukar han til å ta bilete, slå opp ord og gi beskjed heim. Dessutan må vi lære å styre oss sjølve.\\n\\nEg meiner at mobilen bør liggje i sekken, men at læraren kan seie frå når vi treng han.
Skriv ein **monolog** på **nynorsk**. Ein person prøver å overtyde seg sjølv om noko.|Eg er ikkje nervøs. Det er berre ein prøve. Eg har øvd i tre veker, og eg kan alt utanåt. Nesten alt.\\n\\nKva om eg gløymer namnet mitt? Nei, no tullar du. Ingen gløymer namnet sitt.\\n\\nPust inn. Pust ut. Dei andre ser rolege ut. Kanskje dei òg sit og ser på alle andre og tenkjer det same?\\n\\nDet er ein fin tanke. Tjue menneske som er redde på kvar sin stol, og som alle trur at dei er åleine.\\n\\nGreitt. No snur eg arket.
Skriv **same hendinga to gonger** på **nynorsk**, frå to ulike synsvinklar.|Guten på benken såg på meg heile tida. Eg gøymde meg bak boka og las den same linja fem gonger. Kva ville han? Hadde eg noko i andletet?\\n\\n*\\n\\nHo har den boka eg har leitt etter i to månader. Skal eg spørje? Ho ser sint ut. Eg kan ikkje berre gå bort og seie hei.\\n\\nEg prøver å lese tittelen ein gong til, berre for å vere sikker. Då lyfter ho boka endå høgare. Eg ser ned i asfalten og håpar at bussen kjem snart.
Skriv ein **reportasje** eller eit **intervju** på **nynorsk** med ein du kjenner (byt gjerne namn).|Klokka er halv seks. Byen søv, men på bakeriet er det fullt lys.\\n\\n– Eg har alltid vore morgonfugl, seier Josef og stryk mjøl av hendene.\\n\\nHan har baka brød i tjueto år. Han lærte faget av onkelen sin, som sa at deigen må få tid. Josef gløymde det berre éin gong. Då fekk han 200 brød som var harde som stein.\\n\\nKva er det beste med jobben?\\n\\n– Lukta når eg opnar omnen. Og den første kunden. Ho kjem klokka sju kvar einaste dag, i all slags vêr.
Skriv ei **forteljing** på **nynorsk** med eit **frampeik**. Noko lite i starten skal bli viktig til slutt.|– Ta med snora, sa bestemor.\\n\\nMina lo. Kva skulle dei med ei snor på bærtur? Ho la det i lomma for å vere snill.\\n\\nMyra låg stille og raud i sola. Molte etter molte. Dei gjekk lenger og lenger ut, og ingen såg på klokka.\\n\\nSå sokk den eine støvelen til bestemor. Ho drog, men myra heldt fast.\\n\\nMina kjende noko mjukt mot fingrane nede i lomma. Ho knytte snora rundt det næraste treet og gav den andre enden til bestemor.\\n\\n– Kva var det eg sa? smilte ho.
Skriv eit **lesarinnlegg** på **nynorsk** om noko du vil endre der du bur.|**Gi oss ein plass å vere**\\n\\nKvar fredag ser eg det same: ungdom som står under taket på bensinstasjonen fordi dei ikkje har nokon annan stad å gå.\\n\\nKommunen seier at det finst mange tilbod. Det er sant dersom du spelar fotball. Kva med alle oss andre?\\n\\nVi treng ikkje eit nytt bygg. Biblioteket står tomt kvar kveld. Lat dørene vere opne til klokka ti på fredagar, og lat oss ungdommar hjelpe til med vaktene. Det kostar lite, og det kan bety mykje.\\n\\nPolitikarar: Kom og sjå sjølve!
Skriv på **nynorsk** om **eit val** du eller ein annan har teke. Få med både kva som skjedde, og kva du tenkjer no.|I sjuande klasse slutta eg på handball. Alle vart overraska, for eg var ikkje dårleg.\\n\\nSanninga var at eg hadde vondt i magen før kvar kamp. Eg sa at kneet var problemet. Det var lettare å skulde på det.\\n\\nNo veit eg at eg kunne ha snakka med trenaren. Kanskje hadde vi funne ei løysing. Men eg angrar ikkje. Då eg fekk tid, byrja eg å teikne, og det gjer eg framleis kvar dag.\\n\\nAv og til må ein gi slepp på noko for å finne noko anna.
Skriv ein **fagtekst** på **nynorsk** der du forklarer korleis noko verkar.|**Kvifor flyt isen?**\\n\\nDei fleste stoff trekkjer seg saman når dei frys, men vatn er annleis. Når vatn blir til is, tek det større plass. Difor er isen lettare enn vatnet rundt og flyt på toppen.\\n\\nDette er viktig for livet i innsjøane. Dersom isen hadde sokke, ville sjøen ha frose frå botnen og opp. Då hadde ikkje fisken overlevd vinteren.\\n\\nDu kan prøve det sjølv: Fyll ei plastflaske heilt med vatn og legg ho i frysaren. Neste dag har flaska bula ut, fordi isen treng meir plass.`).map(x => ({ sp: x[0], eks: x[1].replace(/\\n/g, "\n") }));
const NNKRAV9 = [,
  [["Bruk orda **dersom** og **ikkje**.", "Eg har brukt dersom og ikkje"], ["Bruk minst tre av verba **kjem, gjer, seier, veit, er**.", "Eg har minst tre av verba"], ["Bruk orda **frå, noko** og **berre**.", "Eg har brukt frå, noko og berre"]],
  [["Bruk **sjølv om** og **sidan** minst éin gong kvar.", "Eg har brukt sjølv om og sidan"], ["Bruk minst to uregelrette substantiv i fleirtal, til dømes *menn, hender, bøker*.", "Eg har minst to uregelrette substantiv i fleirtal"], ["Bruk minst tre adjektiv, og eitt av dei på **-leg**.", "Eg har minst tre adjektiv og eitt på -leg"]],
  [["Bruk minst tre **sterke verb** i fortid, til dømes *vart, fann, skreiv*.", "Eg har minst tre sterke verb i fortid"], ["Bruk minst to av uttrykka **mellom anna, til dømes, trass i, i staden for**.", "Eg har brukt minst to av uttrykka"], ["Bruk minst eitt **partisipp som er bøygd**, til dømes *boka er skriven*.", "Eg har bøygd eit partisipp"]],
  [["Bruk minst to særnynorske ord som *skilnad, høve, løyndom* eller *framleis*.", "Eg har minst to særnynorske ord"], ["La minst to setningar byrje med ei **leddsetning**, og hugs komma.", "To setningar byrjar med ei leddsetning"], ["Skriv minst to **replikkar eller sitat**.", "Eg har minst to replikkar eller sitat"]],
  [["Unngå alle ord på **-het, -else** og **be-**. Finn nynorske ord i staden.", "Eg har ingen ord på -het, -else eller be-"], ["Bruk **verb** i staden for tunge substantiv: *undersøkje*, ikkje *føreta ei undersøking*.", "Eg har brukt verb i staden for tunge substantiv"], ["Bruk minst éin **metafor eller ei samanlikning** som passar på nynorsk.", "Eg har ein metafor eller ei samanlikning"]]];
ferdighet({
  id: "s9-nynorsk-skriv", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Skriv på nynorsk", ikon: "nn", om: "Nyhet, drøfting, monolog og fortelling på sidemålet.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "På ungdomsskolen skal du kunne skrive **ulike sjangrer** på sidemålet. Sjangeren er den samme. Det er bare språket som skifter.", f: F.brikker(["nyhet", "drøfting", "monolog", "fortelling"], { s: 19 }) },
    { t: "**Tenk på nynorsk fra starten.** Skriver du først på bokmål og oversetter, blir teksten stiv. Skriv heller enklere setninger.", f: linjer([[X("Det ble foretatt en undersøkelse.", "Vi undersøkte det.")]], { s: 19 }) },
    { t: "Lag din egen **feilliste**. Hvilke tre ord blir oftest feil hos deg? Se etter dem først.", f: bokser([["Mi liste", "1. kommer → kjem\n2. hvis → dersom\n3. noen → nokon, nokre", "gul"]]) },
    { t: "**Vanlig feil:** å bruke bare korte, trygge ord. Våg å slå opp! Ett nytt ord i hver tekst gir deg et stort ordforråd på et år.", f: setn([["skilnad", "gronn"], ["løyndom", "bla"], ["framleis", "lilla"]]) }
  ],
  oppgave: (n, r) => frig(r, n, NNFRI9, NNKRAV9, NNSJ9)
});
const KRAV9 = [,
  { d: [["Skriv minst ett argument **for** og ett **mot**.", "Jeg har minst ett argument for og ett mot"], ["Bruk uttrykkene **på den ene siden** og **på den andre siden**.", "Jeg har brukt på den ene siden og på den andre siden"], ["Still **problemstillingen** som et spørsmål i innledningen.", "Innledningen stiller et spørsmål"]],
    k: [["Bruk minst én **replikk** eller én direkte **tanke**.", "Jeg har minst én replikk eller tanke"], ["Skriv hva personen **ser og hører**.", "Jeg har skrevet hva personen ser og hører"], ["Hold deg til **én** kort hendelse.", "Teksten handler om én kort hendelse"]] },
  { d: [["Gi et **konkret eksempel** til hvert argument.", "Hvert argument har et konkret eksempel"], ["Bruk minst tre **bindeord** som viser sammenheng, for eksempel *derfor, likevel* og *dessuten*.", "Jeg har brukt minst tre bindeord"], ["Lag ett **avsnitt** for hvert argument, med en temasetning først.", "Hvert avsnitt begynner med en temasetning"]],
    k: [["Begynn **midt i** handlingen.", "Teksten begynner midt i handlingen"], ["Bruk minst én **sammenligning** som er din egen.", "Jeg har minst én sammenligning"], ["Bruk en **gjenstand** som er viktig for personen.", "En gjenstand er viktig i teksten"]] },
  { d: [["**Vei** argumentene: Forklar hvilket som er sterkest, og hvorfor.", "Jeg forklarer hvilket argument som er sterkest"], ["Få med hvordan saken ser ut for minst **to ulike grupper**.", "Jeg har med to gruppers syn"], ["Vis hvor du ville hentet en **opplysning** fra, for eksempel *Ifølge …*", "Jeg viser hvor en opplysning kommer fra"]],
    k: [["Vis en **følelse** uten å si hvilken det er.", "Jeg viser en følelse uten å nevne den"], ["Bruk både **korte og lange** setninger, og la de korte komme når det haster.", "Jeg varierer setningslengden"], ["La **stedet** eller været skape stemning.", "Stedet eller været skaper stemning"]] },
  { d: [["Ta med **et motargument du synes er vanskelig**, og svar på det.", "Jeg svarer på et vanskelig motargument"], ["Drøft både **kort sikt og lang sikt**.", "Jeg har drøftet kort og lang sikt"], ["Skriv helt uten *jeg synes* og *jeg mener*.", "Jeg har skrevet uten jeg synes og jeg mener"]],
    k: [["La et **symbol** eller et motiv komme igjen minst to ganger.", "Et motiv kommer igjen minst to ganger"], ["Bruk **indirekte tale** eller tanke minst én gang.", "Jeg har brukt indirekte tale eller tanke"], ["La leseren forstå noe viktig **mellom linjene**.", "Noe viktig står mellom linjene"]] },
  { d: [["Avslutt med en konklusjon som **nyanserer**: Når gjelder den, og når gjelder den ikke?", "Konklusjonen sier når den gjelder og ikke gjelder"], ["Skill tydelig mellom **fakta, vurderinger og verdier**.", "Jeg skiller mellom fakta, vurderinger og verdier"], ["Finn et **dilemma** i saken, og forklar hvorfor det ikke finnes et enkelt svar.", "Jeg har forklart et dilemma"]],
    k: [["La fortelleren **vite mer eller mindre** enn leseren, og bruk det.", "Forskjellen mellom hva fortelleren og leseren vet, er viktig"], ["Bryt **tidsrekkefølgen** minst én gang uten at leseren går seg vill.", "Jeg bryter tidsrekkefølgen én gang"], ["La siste setning gi den **første** setningen ny mening.", "Slutten gir starten ny mening"]] }];
}
