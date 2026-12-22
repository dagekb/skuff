/* Stjernereisen: skriving, VG1. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-11.js. */
{
/* ---------- Hjelpere ---------- */
const stor = s => s[0].toUpperCase() + s.slice(1), C = FARGER, FL = ["bla", "gronn", "oransje", "lilla", "rosa", "rod"];
// Myke bindestreker i lange ord, så de deles riktig på smale knapper
const ORDDEL = Object.fromEntries("første|persons|forteller tredje|persons|forteller rett|skrivnings|endring virkelighets|litteratur forbruker|organisasjon forsonings|kommisjonen etterkrigs|modernisme spørre|under|søkelse lavinntekts|familier litteratur|festival oppfrisk|nings|kurs overvåknings|kamera stortings|politiker flagger|mus|vinger saks|fram|stilling flertalls|argument folke|finansiering hansa|kjøp|mennene engelbrets|datter froske|perspektiv normal|perspektiv sykkel|foreningen fritids|aktivitet reins|bukk|rittet dialekt|utjevning oversettelses|lån elevråds|lederen fugle|perspektiv hellemyrs|folket influensa|sesong berørings|skjerm hellig|tre|konge personi|fikasjon person|skildring fakta|opplysning minoritets|språk innvandrer|språk opplysnings|tid sosial|realisme studie|forberedende blomster|stykke tilbake|visning framvekts|loven assosia|sjonene generali|sering islendinge|saga palatali|sering podkast|episode riksmåls|former setnings|leddet sikkerhets|kopi sirkel|argument under|statement ungdoms|trinnet post|modernisme språk|normering billett|inntekt anførsels|tegn argumenta|sjon bescriff|uelse gjennom|føring lavrans|datter bakvekts|loven kontrast|loven tretalls|loven butikk|ansatte energi|selskap etter|følgende konsentra|sjon mat|produksjon multi|etnolekt opphavs|person sammen|ligning whistle|blower kristen|dommen sekundær|kilde uthevings|tegn tradisjo|nelle skrift|språket argument|erer bonde|student ferdig|hetene helse|stasjon mobil|telefon ned|leggelsen observ|erende arbeids|plass bonde|slekter crowd|funding første|person glass|veranda hjemme|kontor hånd|ballaget kode|veksling menneske|lige motset|ninger nødvendig|vis person|angrep tekst|melding substan|tivet uttrykks|form under|søkelse bjørn|stjerne etter|ligning folke|eventyr skolte|samisk under|visning allitte|rasjon kontakt|informasjon småbarns|foreldre besøks|tallet tilgjenge|lig avskjeds|tale drit|kjedelig fler|språklig for|skjellene introdu|seres kalku|latorer kamp|diktning leser|innlegg lykte|stolpen over|drivelse plante|kasser skrive|bordet tilbake|blikk tro|verdighet draum|kvedet hoved|person med|menneske mot|argument søvn|forsker hemme|lighet konso|nanter sammen|ligne sommer|ferie sove|rommene gjennom|gang primær|kilde bearbei|ding begrun|nelse enjambe|ment inn|byggerne inn|rømmelse kande|støber kunst|ferdig lands|maalet legende|vise natur|mytisk selv|stendig skjemte|vise spor|sendere sykkel|veien ut|byggingen adverbi|alet arbeids|tida av|slutninga begra|velsen direk|tørens dobbelt|time folke|fiende fylkes|veien gjen|givelse gjen|takelse hen|vendelse hjelpe|språk humor|istisk kjempe|trist kjøle|skapet konno|tasjon leve|området mellom|norsk minne|verdig ned|leggelse ny|romantikk opp|datering rekke|følgen sagn|slekter skjerm|bilde smart|klokke spørs|målene strek|ningen symboli|sere taller|kener touch|screen trykk|sterke under|søking amtmand|ens holde|plass hukom|melse opp|merksom avløser|ord bygg|mester eventyr|ene for|telling gen|gangere hand|lingen lands|målet mål|formene ny|byggeren set|ningene tryms|kvida atmo|sfæren bak|grunnen begyn|nelse egen|skaper gram|matikk halv|parten hen|tydning melan|kolsk men|neskene moder|nisme mogleg|heit mors|rollen mot|partens sam|stundes skole|dagen smart|watch stand|punkt tempera|tur under|søkte brude|slør for|fatter fugle|sang kommu|nens sande|mose emne|knagg morgen|mad syk|dommen".split(" ").map(o => [o.split("|").join(""), o.split("|").map(d => d.length)])), ORDRE = new RegExp(Object.keys(ORDDEL).join("|"), "gi");
const myk = s => typeof s === "string" ? s.replace(ORDRE, m => { let i = 0; return ORDDEL[m.toLowerCase()].map(n => m.slice(i, i += n)).join("\u00AD"); }) : s;
const utenKursiv = s => typeof s === "string" ? s.replace(/(\*\*[^*]+\*\*)|\*([^*]+)\*/g, (m, a, b) => a || b) : s;
const mykne = o => {
  if (Array.isArray(o.deler)) return { ...o, deler: o.deler.map(mykne) };
  const l = v => v && v.map(x => Array.isArray(x) ? x.map(myk) : myk(x)), u = { ...o };
  if (o.type === "valg" || o.type === "flervalg") { u.svar = Array.isArray(o.svar) ? l(o.svar) : myk(o.svar); ["feil", "valg", "riktige"].forEach(k => { if (o[k]) u[k] = l(o[k]); }); if (o.hvis) u.hvis = Object.fromEntries(Object.entries(o.hvis).map(([k, v]) => [myk(k), v])); }
  const rett = v => l(v).map(x => Array.isArray(x) ? x.map(utenKursiv) : utenKursiv(x));   // knappene i par og rekke bruker <i> til nummeret
  if (o.type === "par") u.par = rett(o.par);
  if (o.type === "rekke") u.svar = rett(o.svar);
  if (o.type === "sorter") { u.kurver = l(o.kurver); u.ting = l(o.ting); }
  return u;
};
const ferd = f => ferdighet({ ...f, oppgave: (n, r) => mykne(f.oppgave(n, r)) });
// Tekstark: linjer [merkelapp, tekst, farge] som kommer fram én og én
const ark = (l, { d = .2, p = .7 } = {}) => `<div style="text-align:left;max-width:540px;width:100%;margin:0 auto">${l.map(([m, t, f], i) => `<div class="a-vis" style="--d:${(d + i * p).toFixed(2)}s;--v:.5s;border-left:6px solid ${C[f || FL[i % 6]]};padding:2px 0 2px 12px;margin:0 0 9px;line-height:1.4">${m ? `<small style="display:block;color:${C[f || FL[i % 6]]};font-weight:800;font-size:15px">${T(m)}</small>` : ""}<span style="font-weight:600;font-size:17px">${T(t)}</span></div>`).join("")}</div>`;
// Teksten det spørres om
const sitat = t => `<div style="text-align:left;max-width:560px;width:100%;box-sizing:border-box;background:var(--felt);border-radius:14px;padding:11px 14px;font-weight:600;font-size:17px;line-height:1.45">${T(t)}</div>`;
const tab = (r, o) => `<div class="ftabb"${r[0].length > 2 ? ' style="font-size:15px"' : ""}>${F.tabell(r.map(q => q.map(myk)), o)}</div>`;
const boks = (x, y, b, h, t, f = "bla", s = 17) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="10" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>` + [].concat(t).map((l, i, a) => `<text x="${x + b / 2}" y="${y + h / 2 + s * .35 + (i - (a.length - 1) / 2) * s * 1.15}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f === "gul" ? "#1d1a2f" : "#fff"}">${escT(l)}</text>`).join("");

/* Begrepsbank: [begrep, forklaring, [[eksempel, hvorfor, "andre begreper som også kunne passe"], …]] */
const B = l => l.map(([b, d, e = []]) => ({ b, d, e }));
const kan = (e, b) => !(e[2] || "").split(",").includes(b);   // begreper som ofte går i hverandre
const hvisB = (bank, l) => Object.fromEntries(l.map(b => [b, `**${stor(b)}**: ${bank.find(x => x.b === b).d}. Det er ikke det vi ser her.`]));
const eksB = (r, bank, { sp, hint, k = 4, fast } = {}) => {
  const x = r.av(bank.filter(x => x.e.length)), e = r.av(x.e), feil = r.trekk(bank.map(y => y.b).filter(b => b !== x.b && kan(e, b)), k - 1);
  return { type: "valg", sp, fig: sitat(e[0]), les: sp + " " + e[0], ...(fast ? { valg: bank.map(y => y.b) } : { feil }), svar: x.b, hint, hvis: hvisB(bank, fast ? bank.map(y => y.b).filter(b => b !== x.b) : feil), losning: [{ t: e[1], f: ark([[stor(x.b), e[0], "gronn"]]) }, `**${stor(x.b)}**: ${x.d}.`] };
};
// Sorter eksempler i to til tre kurver
const sortB = (r, bank, { sp = "Sorter eksemplene.", hint, k = 3, m = 2 } = {}) => {
  let l, ting; for (let g = 0; g < 40; g++) { l = r.trekk(bank.filter(x => x.e.length >= m), k); ting = l.flatMap((x, i) => r.trekk(x.e.filter(e => l.every(y => y === x || kan(e, y.b))), m).map(e => [e[0], i, e[1]])); if (ting.length === k * m) break; }
  return { type: "sorter", sp, kurver: l.map(x => stor(x.b)), ting: ting.map(t => [t[0], t[1]]), hint, losning: l.map((x, i) => ({ t: `**${stor(x.b)}**: ${x.d}.`, f: ark(ting.filter(t => t[1] === i).map(t => [t[2], t[0], FL[i]])) })) };
};
const riktigF = (r, l, { sp, hint }) => { const [t, h] = r.av(l); return { type: "fyll", sp, tekst: t, hint, losning: { t: h, f: ark([["", t.replace(/\[([^\]|]+)[^\]]*\]/g, "**$1**"), "gronn"]]) } }; };

/* ============================================================
   VG1 · SKRIVING
   ============================================================ */

/* ---------- Skrive retorisk analyse ---------- */
const RANA = [   // referat, analyse, egen mening om saken
  ["Taleren forteller at bussen ble innført for tre år siden.", "Ved å åpne med jenta i snøen gjør taleren en politisk sak personlig.", "Jeg er helt enig i at bussen bør bestå."],
  ["Hun sier at det tar under en time å gi blod.", "De korte setningene demper frykten og får handlingen til å virke enkel.", "Alle som ikke gir blod, burde skamme seg."],
  ["Deretter nevner han at skolen ble bygd i 1971.", "Årstallet fungerer som belegg for at problemet har fått vokse lenge.", "Kommunen er elendig til å ta vare på skolene."],
  ["Teksten slutter med en oppfordring om å melde seg inn.", "Oppfordringen til slutt utnytter engasjementet talen har bygd opp.", "Jeg kommer nok ikke til å melde meg inn."],
  ["Forfatteren intervjuer to bønder og en forsker.", "Når både bønder og forskere får komme til orde, styrkes skribentens etos.", "Det er dumt at folk ikke bryr seg om landbruket."],
  ["Plakaten viser et hav fullt av flasker.", "Kontrasten mellom det blå havet og flaskene vekker ubehag hos leseren.", "Flaskepant er en veldig god ordning."],
  ["I andre avsnitt gjengir hun tre tall fra rapporten.", "Opphopningen av tall styrker logos, men gjør også avsnittet tungt å følge.", "Slike rapporter er som regel tull."],
  ["Artikkelen forteller at avstemningen er om to uker.", "At teksten kommer rett før avstemningen, gjør kairos særlig gunstig.", "Lokalavisa er altfor dyr."]
];
const VIRKV = [   // fagverb i analyse
  ["Taleren [appellerer til|snakker om|synes|elsker] følelsene våre med bildet av den tomme stolen.", "«Appellerer til» sier hva avsenderen prøver å oppnå."],
  ["Gjentakelsen [forsterker|gjentar|er|har] budskapet og gir teksten rytme.", "«Forsterker» forklarer virkningen, ikke bare at grepet finnes."],
  ["Anførselstegnene [markerer|roper|vil|føler] avstand til kommunens ordvalg.", "«Markerer» er et presist fagverb for hva tegnene gjør."],
  ["Hun [bygger|spiser|kjøper|tenker] etos ved å vise til tjue års erfaring.", "Vi sier at noen *bygger* eller *styrker* etos."],
  ["Kontrasten [tydeliggjør|ødelegger|glemmer|snakker] forskjellen mellom generasjonene.", "«Tydeliggjør» viser hva kontrasten gjør med innholdet."],
  ["Innledningen [vekker|får|gjør|tar] leserens interesse med et uventet spørsmål.", "Noe *vekker* interesse."],
  ["Undersøkelsen [underbygger|innbygger|ombygger|avbygger] påstanden om at tiltaket virker.", "Belegg *underbygger* en påstand."],
  ["Ironien kan [svekke|koke|måle|male] troverdigheten hos dem som blir kritisert.", "Etos kan *styrkes* eller *svekkes*."]
];
const ANREK = [
  ["Taleren styrker etos ved å innrømme et poeng hos motparten.", "Hun sier: «Noe av søpla kommer fra utlandet.»", "Innrømmelsen får henne til å virke ærlig og rimelig.", "Dermed er publikum mer villige til å godta svaret som følger."],
  ["Innledningen bygger først og fremst på patos.", "Vi møter «en jente på sytten» som står alene i snøen.", "Det konkrete bildet gjør at vi kjenner uro på hennes vegne.", "Slik er tilhøreren følelsesmessig engasjert før argumentene kommer."],
  ["Avslutningen er formet som en anafor.", "Tre setninger på rad begynner med «Havet ga oss».", "Gjentakelsen bygger opp en følelse av takknemlighet.", "Derfor virker oppfordringen om å gi noe tilbake naturlig."],
  ["Teksten er preget av ironi.", "Jakub takker kommunen for «den friske luften» som kommer gjennom sprekken.", "Takken avslører hvor urimelig situasjonen er.", "Samtidig risikerer han at de ansvarlige føler seg latterliggjort."]
];
ferd({
  id: "s11-retorisk-analyse", fag: "skriving", trinn: 11, kap: "Fagtekster", navn: "Skrive retorisk analyse", ikon: "🧪", om: "Fra funn til virkning, med fagspråk.",
  forklar: () => [
    { t: "I en retorisk analyse skal du forklare **hvordan** en tekst virker. Et avsnitt bygges av fire ledd: *påstand, eksempel, virkning, betydning*.", f: ark([["1 Påstand", ANREK[1][0], "bla"], ["2 Eksempel", ANREK[1][1], "oransje"], ["3 Virkning", ANREK[1][2], "lilla"], ["4 Betydning for helheten", ANREK[1][3], "gronn"]], { p: .9 }) },
    { t: "Skill mellom **referat** (hva teksten sier), **analyse** (hvordan den virker) og **egen mening om saken** (som ikke hører hjemme her).", f: ark([["Referat", RANA[0][0], "graa"], ["Analyse", RANA[0][1], "gronn"], ["Egen mening", RANA[0][2], "rod"]]) },
    "**Triks:** Prøv setningen «*Ved å … oppnår avsenderen at …*». Klarer du å fylle ut den andre halvdelen, analyserer du.",
    "Bruk **presise verb**: *appellerer til, underbygger, forsterker, svekker, tydeliggjør, antyder*. De tvinger deg til å si noe om virkningen.",
    "**Vanlig feil:** å skrive «Teksten bruker mye patos» og gå videre. Hvor? Hvordan? Hva fører det til?"
  ],
  oppgave(n, r) {
    const K = ["Referat", "Analyse", "Egen mening"], D = ["Setningen gjengir hva teksten sier.", "Setningen forklarer hvordan et grep virker.", "Setningen sier hva skribenten selv mener om saken."];
    if (n === 1 || n === 3 && r.sjanse(.4)) { const l = r.trekk(RANA, n === 1 ? 2 : 3); return { type: "sorter", sp: "Er setningen referat, analyse eller egen mening om saken?", kurver: K, ting: l.flatMap(x => x.map((t, i) => [t, i])), hint: "Analysen sier noe om virkningen: «gjør», «styrker», «vekker».", losning: K.map((k, i) => ({ t: `**${k}**: ${D[i]}`, f: ark(l.map(x => ["", x[i], FL[i]])) })) }; }
    if (n === 2) return riktigF(r, VIRKV, { sp: "Velg det verbet som passer best i en analyse.", hint: "Hvilket verb forklarer hva grepet *gjør*?" });
    if (n === 3 || n === 4 && r.sjanse(.5)) { const l = r.av(ANREK); return { type: "rekke", sp: "Sett avsnittet i rekkefølge: påstand, eksempel, virkning, betydning.", svar: l, hint: "Avsnittet åpner med påstanden. Eksemplet inneholder ofte et sitat eller en konkret detalj.", losning: { t: "Slik bygges avsnittet:", f: ark([["Påstand", l[0]], ["Eksempel", l[1]], ["Virkning", l[2]], ["Betydning", l[3]]]) } }; }
    const x = r.av(RANA), i = r.hel(0, 2), l = r.av(ANREK);
    if (n === 4) return { type: "valg", sp: "Hvilken setning er **analyse**?", svar: x[1], feil: [x[0], x[2], r.av(RANA.filter(y => y !== x))[r.av([0, 2])]], hint: "Hvilken setning forklarer en virkning?", hvis: { [x[0]]: D[0], [x[2]]: D[2] }, losning: { t: D[1], f: ark([["Analyse", x[1], "gronn"], ["Referat", x[0], "graa"], ["Egen mening", x[2], "graa"]]) } };
    const f = r.trekk(ANREK.filter(y => y !== l), 2); return { type: "valg", sp: "Avsnittet mangler setningen om **virkning**. Hvilken passer?", fig: sitat(`${l[0]} ${l[1]} ______ ${l[3]}`), svar: l[2], feil: [f[0][2], f[1][2], `Dette er et godt eksempel på ${r.av(["etos", "patos", "logos"])}.`], hint: "Setningen må forklare hva akkurat dette eksemplet gjør med publikum.", losning: { t: "Virkningen må henge sammen med eksemplet foran og konklusjonen etter:", f: ark([["Påstand", l[0], "graa"], ["Eksempel", l[1], "graa"], ["Virkning", l[2], "gronn"], ["Betydning", l[3], "graa"]]) } };
  }
});

/* ---------- Drøfting ---------- */
const DRO = [   // problemstilling som kan drøftes, en som ikke kan, for, mot, nyansering
  ["Bør skolen forby mobiltelefoner?", "Hvor mange elever har mobiltelefon?", "Uten telefoner blir det færre avbrytelser i timene.", "Telefonen er et nyttig verktøy i mange fag.", "Mye avhenger av om forbudet gjelder i timene eller hele dagen."],
  ["Er dugnad en ordning som fortsatt fungerer?", "Når ble ordet «dugnad» først brukt på trykk?", "Dugnaden skaper fellesskap mellom naboer.", "De som ikke kan delta, kan føle seg utenfor.", "Svaret er ikke det samme i et borettslag som i et idrettslag."],
  ["Bør unge få stemme ved kommunevalg fra de er seksten?", "Hvor mange kommuner har Norge?", "Sekstenåringer berøres av vedtak om skole og fritid.", "Stemmerett bør følge myndighetsalderen.", "Erfaringene kan bli ulike i små og store kommuner."],
  ["Har strømming gjort musikken bedre eller dårligere?", "Når kom den første strømmetjenesten?", "Flere artister kan nå et publikum uten plateselskap.", "Låtene tilpasses algoritmene og blir likere.", "For noen sjangre har endringen vært større enn for andre."],
  ["Bør alle lære to skriftspråk på skolen?", "Hvor mange timer norsk har vg1?", "Den som kan begge målformene, forstår mer av landet.", "Tida kunne vært brukt på å skrive ett språk godt.", "Resultatet avhenger av hvordan opplæringen legges opp."],
  ["Er turisme et gode for små kystsamfunn?", "Hvor mange turister kom i fjor?", "Turistene gir inntekter og arbeidsplasser.", "Trange veier og boligpriser rammer fastboende.", "Et samfunn med styrte besøkstall står bedre enn et uten."]
];
const BIND = [
  ["Tiltaket er billig. [Likevel|Derfor|Dessuten|For eksempel] nøler mange kommuner.", "Vi venter at billige tiltak blir gjennomført. «Likevel» markerer det uventede."],
  ["Mange elever sover for lite. [Dermed|Derimot|Likevel|Ellers] møter de trøtte på skolen.", "Setning to er en følge av setning én. Da passer «dermed»."],
  ["På den ene siden skaper turister arbeidsplasser. På den [andre|første|samme|gode] siden presser de opp prisene.", "«På den ene siden» krever «på den andre siden»."],
  ["Noen mener forbudet er unødvendig. Forskningen peker [imidlertid|dermed|følgelig|altså] i en annen retning.", "«Imidlertid» innleder en motsetning."],
  ["Ordningen har mange fordeler. [For det første|Til tross for det|Derimot|Ellers] er den gratis.", "«For det første» åpner en opplisting av fordelene."],
  ["Undersøkelsen er liten. Resultatene må [derfor|likevel|dessuten|tvert imot] tolkes med forsiktighet.", "Forsiktigheten følger av at undersøkelsen er liten."],
  ["Lekser kan gi mengdetrening. [Samtidig|Følgelig|For eksempel|Altså] øker de forskjellene mellom elevene.", "«Samtidig» setter to hensyn opp ved siden av hverandre."],
  ["Forslaget løser ikke alt. Det er [riktignok|dermed|for eksempel|følgelig] et skritt i riktig retning, men problemet er større.", "«Riktignok … men» innrømmer et poeng før man går videre."]
];
ferd({
  id: "s11-drofting", fag: "skriving", trinn: 11, kap: "Fagtekster", navn: "Drøfte en sak", ikon: "⚖️", om: "Problemstilling, for og mot, og en begrunnet konklusjon.",
  forklar: () => [
    { t: "Å **drøfte** er å undersøke en sak fra flere sider *før* du konkluderer. Tenk på en vekt: Du legger argumenter i begge skålene og ser hva som veier tyngst.", f: F.svg(340, 170, F.linje(170, 40, 170, 146, { b: 6 }) + F.linje(120, 150, 220, 150, { b: 7 }) + A.snu(F.linje(70, 48, 270, 48, { b: 5 }) + F.linje(70, 48, 70, 76) + F.linje(270, 48, 270, 76) + boks(24, 76, 92, 36, "for", "gronn") + boks(224, 76, 92, 36, "imot", "rod"), { fra: -9, til: 0, x: 170, y: 48, d: .4, v: 1.6 })) },
    { t: "Start med en **problemstilling** som faktisk kan drøftes. Den må ha mer enn ett mulig svar.", f: ark([["Kan ikke drøftes: har et faktasvar", DRO[0][1], "rod"], ["Kan drøftes", DRO[0][0], "gronn"]]) },
    { t: "Gode drøftinger **nyanserer**. De spør: Når gjelder dette? For hvem? Under hvilke vilkår?", f: ark([["For", DRO[0][2], "gronn"], ["Imot", DRO[0][3], "rod"], ["Nyansering", DRO[0][4], "lilla"]]) },
    { t: "**Bindeordene** viser hvordan argumentene henger sammen:", f: tab([["Motsetning", "Følge", "Tillegg"], ["derimot", "derfor", "dessuten"], ["likevel", "dermed", "i tillegg"], ["imidlertid", "følgelig", "videre"]]) },
    "**Vanlig feil:** å liste opp argumenter for, så argumenter mot, og så hoppe til en konklusjon. La argumentene *svare* på hverandre, og vis hvorfor noen veier mer enn andre."
  ],
  oppgave(n, r) {
    const x = r.av(DRO);
    if (n === 1) { const l = r.trekk(DRO, 3), a = l[0]; return { type: "valg", sp: "Hvilken problemstilling egner seg best til drøfting?", svar: a[0], feil: [a[1], l[1][1], l[2][1]], hint: "Et spørsmål som kan slås opp, kan ikke drøftes.", losning: { t: "Bare dette spørsmålet har flere mulige, begrunnede svar. De andre har et faktasvar.", f: ark([["Kan drøftes", a[0], "gronn"], ["Faktaspørsmål", a[1], "graa"]]) } }; }
    if (n === 2 || n === 3 && r.sjanse(.5)) return riktigF(r, BIND, { sp: "Velg bindeordet som viser riktig sammenheng.", hint: "Er forholdet mellom setningene motsetning, følge eller tillegg?" });
    if (n === 3 || n === 4 && r.sjanse(.4)) { const l = r.trekk(DRO, 2); return { type: "sorter", sp: "Er utsagnet et argument for, et argument imot eller en nyansering?", fig: sitat(l.map(d => `*${d[0]}*`).join("\n")), kurver: ["For (ja, et gode, bedre)", "Imot (nei, et onde, dårligere)", "Nyansering"], ting: l.flatMap(d => [[d[2], 0], [d[3], 1], [d[4], 2]]), hint: "Nyanseringen tar ikke side. Den sier *når* eller *for hvem* noe gjelder.", losning: l.map(d => ({ t: d[0], f: ark([["For", d[2], "gronn"], ["Imot", d[3], "rod"], ["Nyansering", d[4], "lilla"]]) })) }; }
    if (n === 4) return { type: "rekke", sp: "Sett drøftingen i en logisk rekkefølge.", svar: [`Problemstilling: ${x[0]}`, `På den ene siden kan man hevde følgende: ${x[2]}`, `På den andre siden kan det innvendes: ${x[3]}`, `Likevel må saken nyanseres: ${x[4]}`, "Alt i alt taler dette for en løsning som tar hensyn til begge sider."], hint: "«På den andre siden» må komme etter «på den ene siden».", losning: "Problemstilling, argument, motargument, nyansering og til slutt en konklusjon som bygger på det foregående." };
    return { type: "valg", sp: "Hvilken setning **nyanserer** saken i stedet for å ta side?", fig: sitat(x[0]), svar: x[4], feil: [x[2], x[3], "Dette må være opp til hver enkelt."], hvis: { [x[2]]: "Dette er et argument for.", [x[3]]: "Dette er et argument imot.", "Dette må være opp til hver enkelt.": "Dette avslutter drøftingen uten å si noe om saken." }, hint: "Se etter en setning som sier hva svaret avhenger av.", losning: { t: "Nyanseringen peker på hva svaret avhenger av:", f: ark([["Nyansering", x[4], "gronn"]]) } };
  }
});

/* ---------- Kilder og sitat ---------- */
const KILD = [   // etternavn, fornavn, år, tittel, utgiver, side, sitat
  ["Berg", "Amina", 2021, "Språk i endring", "Fjordforlaget", 34, "Ungdom blander språk med stor presisjon"], ["Dahl", "Jonas", 2018, "Talens makt", "Nordre forlag", 112, "En pause kan veie mer enn tre argumenter"], ["Eide", "Marit", 2023, "Novellen nå", "Kvistforlaget", 57, "Novellen trives i det usagte"], ["Hansen", "Tobias", 2019, "Kildene våre", "Fjordforlaget", 8, "Tvil er begynnelsen på kunnskap"], ["Khan", "Farah", 2022, "Lese kritisk", "Nordre forlag", 76, "Leseren må spørre hvem som tjener på teksten"], ["Moen", "Siri", 2020, "Dialekt og identitet", "Kvistforlaget", 19, "Dialekten er en stemme man arver"], ["Osei", "Kwame", 2017, "Bildets språk", "Fjordforlaget", 143, "Et bilde lyver aldri alene"], ["Vik", "Leif", 2024, "Den lange setningen", "Nordre forlag", 91, "God rytme oppstår i vekslingen"]
];
const SITB = B([
  ["direkte sitat", "ordrett gjengivelse i anførselstegn, med kilde og sidetall", KILD.slice(0, 5).map(k => [`${k[0]} skriver: «${k[6]}» (${k[2]}, s. ${k[5]}).`, "Ordene står i anførselstegn, og kilden er oppgitt."])],
  ["parafrase", "at du gjengir innholdet med egne ord og oppgir kilden", [["Ifølge Berg (2021) er unges språkblanding langt fra tilfeldig.", "Innholdet er skrevet om, og kilden er med."], ["Dahl (2018) mener at stillhet kan virke sterkere enn argumenter.", "Tanken er Dahls, men ordene er dine egne."], ["Kvalitet i novellen handler ofte om det som ikke blir sagt (Eide, 2023).", "Ingen anførselstegn, men kilden er oppgitt."]]],
  ["plagiat", "at du bruker andres ord eller ideer uten å oppgi kilden", [["Eleven limer inn et avsnitt fra en nettside og leverer det som sitt eget.", "Teksten er en annens, og kilden er ikke nevnt."], ["Eleven bytter ut tre ord i et avsnitt fra ei fagbok og nevner ikke boka.", "Små endringer gjør ikke teksten til din."], ["Eleven gjengir en forskers teori som om det var en egen idé.", "Også ideer må ha kilde."]]]
]);
const SITF = [   // hva som er galt, setning, rettet
  ["Sitatet står alene uten innledning.", "Novellen er kort. «Novellen trives i det usagte» (Eide, 2023, s. 57).", "Eide peker på formens styrke: «Novellen trives i det usagte» (2023, s. 57)."],
  ["Sidetallet mangler ved et ordrett sitat.", "Vik skriver: «God rytme oppstår i vekslingen» (2024).", "Vik skriver: «God rytme oppstår i vekslingen» (2024, s. 91)."],
  ["Anførselstegnene mangler.", "Moen skriver at Dialekten er en stemme man arver (2020, s. 19).", "Moen skriver: «Dialekten er en stemme man arver» (2020, s. 19)."],
  ["Kilden mangler.", "En forsker har sagt at «tvil er begynnelsen på kunnskap».", "Hansen skriver at «tvil er begynnelsen på kunnskap» (2019, s. 8)."]
];
ferd({
  id: "s11-kilder", fag: "skriving", trinn: 11, kap: "Fagtekster", navn: "Kildeføring og sitat", ikon: "📚", om: "Sitere, gjengi og lage kildeliste.",
  forklar: () => [
    { t: "Når du bruker andres ord eller tanker, må leseren få vite **hvem** de kommer fra, og kunne **finne dem igjen**. Du kan sitere ordrett eller gjengi med egne ord (*parafrasere*).", f: ark([["Direkte sitat", "Dahl skriver: «En pause kan veie mer enn tre argumenter» (2018, s. 112).", "bla"], ["Parafrase", "Dahl (2018) mener at stillhet kan virke sterkere enn argumenter.", "gronn"]]) },
    { t: "Her bruker vi en vanlig stil: **(etternavn, årstall, sidetall)**. Står navnet alt i setningen, skal bare år og side i parentesen.", f: F.brikker(["Dahl", "2018", "s. 112"], { s: 24, farger: ["bla", "oransje", "gronn"] }) },
    { t: "I **kildelista** står kildene alfabetisk etter etternavn:", f: ark([["Etternavn, fornavn (år). Tittel. Utgiver.", "Berg, Amina (2021). *Språk i endring*. Fjordforlaget."], ["", "Dahl, Jonas (2018). *Talens makt*. Nordre forlag."]]) },
    "**Bygg sitatet inn:** Presenter det, sett det inn, og forklar hva det viser. Et sitat som står alene, gjør ikke jobben for deg.",
    "**Vanlig feil:** å bytte ut noen få ord og tro at det holder. Bruker du en annens tanke, må kilden med. Det finnes flere stiler, så følg den skolen din har valgt, og bruk den likt i hele teksten."
  ],
  oppgave(n, r) {
    const k = r.av(KILD);
    if (n === 1) return eksB(r, SITB, { sp: "Hva er dette et eksempel på?", hint: "Er ordene andres eller dine? Er kilden nevnt?", fast: true });
    if (n === 2) { const ok = `${k[0]} skriver: «${k[6]}» (${k[2]}, s. ${k[5]}).`; return { type: "valg", sp: "Hvilken setning siterer riktig?", svar: ok, feil: [`${k[0]} skriver: ${k[6]} (${k[2]}, s. ${k[5]}).`, `«${k[6]}» (en bok fra biblioteket).`, `${k[0]} skriver: «${k[6]}.»`], hvis: { [`${k[0]} skriver: ${k[6]} (${k[2]}, s. ${k[5]}).`]: "Ordrette sitater må stå i anførselstegn.", [`${k[0]} skriver: «${k[6]}.»`]: "Årstall og sidetall mangler, så leseren finner ikke igjen sitatet." }, hint: "Du trenger navn, anførselstegn, årstall og sidetall.", losning: { t: "Alt er på plass: navn, ordrett sitat i anførselstegn, årstall og side.", f: ark([["Riktig", ok, "gronn"]]) } }; }
    if (n === 3) { if (r.sjanse(.5)) { const l = r.trekk(KILD, 5).sort((a, b) => a[0] < b[0] ? -1 : 1).map(x => `${x[0]}, ${x[1]} (${x[2]}). *${x[3]}*. ${x[4]}.`); return { type: "rekke", sp: "Sett kildelista i riktig rekkefølge.", svar: l, hint: "Lista ordnes alfabetisk etter etternavn, ikke etter årstall.", losning: { t: "Rekkefølgen følger alfabetet: " + l.map(x => x.split(",")[0]).join(", ") + ".", f: ark(l.map(x => ["", x])) } }; }
      return { type: "bygg", sp: "Bygg oppføringen i kildelista.", svar: [`${k[0]},`, k[1], `(${k[2]}).`, `${k[3]}.`, `${k[4]}.`], skille: " ", hint: "Etternavn, fornavn (år). Tittel. Utgiver.", losning: { t: "Mønsteret er etternavn, fornavn (år). Tittel. Utgiver.", f: ark([["", `${k[0]}, ${k[1]} (${k[2]}). *${k[3]}*. ${k[4]}.`, "gronn"]]) } }; }
    if (n === 4) return r.sjanse(.5) ? sortB(r, SITB, { sp: "Sitat, parafrase eller plagiat?", hint: "Er kilden oppgitt? Er ordene ordrett gjengitt?" }) : { type: "tekst", noye: true, haand: false, sp: `Skriv parentesen som skal stå etter et ordrett sitat når forfatteren ikke er nevnt i setningen: forfatter ${k[1]} ${k[0]}, utgitt ${k[2]}, side ${k[5]}.`, svar: [`(${k[0]}, ${k[2]}, s. ${k[5]})`, `(${k[0]}, ${k[2]}, s.${k[5]})`, `(${k[0]}, ${k[2]}, s. ${k[5]}).`], hint: "Mønsteret er (etternavn, år, s. side).", losning: { t: "Etternavn, årstall og sidetall, med komma imellom:", f: F.brikker([k[0], String(k[2]), "s. " + k[5]], { s: 22 }) } };
    const [g, s, rett] = r.av(SITF); return { type: "valg", sp: "Hva er feil med sitatbruken?", fig: sitat(s), svar: g, feil: SITF.map(x => x[0]).filter(x => x !== g && !(/^Kilden/.test(g) && /^Sidetallet/.test(x))).concat("Sitatet er skrevet med for mange ord."), hint: "Sjekk: innledning, anførselstegn, navn, år, side.", losning: { t: g, f: ark([["Slik var det", s, "rod"], ["Slik kan det rettes", rett, "gronn"]]) } };
  }
});

/* ---------- Setningsbygning og tegnsetting ---------- */
const KOM = [   // uten/feil tegn, riktig, regel
  ["Når det regner blir terrassen glatt.", "Når det regner, blir terrassen glatt.", "Etter en leddsetning som står først, skal det være komma."],
  ["Fordi strømmen gikk måtte møtet utsettes.", "Fordi strømmen gikk, måtte møtet utsettes.", "Leddsetningen «fordi strømmen gikk» står først. Da kommer det komma etter den."],
  ["Hvis du leser teksten høyt hører du feilene.", "Hvis du leser teksten høyt, hører du feilene.", "Leddsetningen med «hvis» står først, og avsluttes med komma."],
  ["Boka som ligger på bordet er min.", "Boka som ligger på bordet, er min.", "Når en leddsetning er skutt inn, skal det alltid være komma etter den."],
  ["Elevene som var ferdige fikk gå.", "Elevene som var ferdige, fikk gå.", "Den innskutte leddsetningen «som var ferdige» avsluttes med komma."],
  ["Det forfatteren vil si er at språket har makt.", "Det forfatteren vil si, er at språket har makt.", "«(som) forfatteren vil si» er en innskutt leddsetning. Komma etter den."],
  ["Hun skrev novellen og broren illustrerte den.", "Hun skrev novellen, og broren illustrerte den.", "To helsetninger bundet sammen med «og» skal ha komma mellom seg."],
  ["Teksten er kort men den er vanskelig.", "Teksten er kort, men den er vanskelig.", "Det skal være komma foran «men»."],
  ["Vi må skynde oss for toget går snart.", "Vi må skynde oss, for toget går snart.", "«For» binder sammen to helsetninger. Da skal det være komma foran."],
  ["Etter en lang dag på kontoret, gikk hun hjem.", "Etter en lang dag på kontoret gikk hun hjem.", "«Etter en lang dag på kontoret» har ikke verb og er ingen leddsetning. Da skal det ikke være komma."],
  ["I motsetning til broren sin, liker Eva poesi.", "I motsetning til broren sin liker Eva poesi.", "Innledningen er ikke en leddsetning, for den mangler verb. Ikke komma."],
  ["På grunn av det dårlige været, ble turen avlyst.", "På grunn av det dårlige været ble turen avlyst.", "Et langt ledd først i setningen skal ikke ha komma etter seg når det ikke er en leddsetning."],
  ["For å forstå diktet, må du lese det høyt.", "For å forstå diktet må du lese det høyt.", "«For å forstå diktet» har bare infinitiv og ikke noe subjekt. Det er ingen leddsetning, så det skal ikke være komma."],
  ["Hun sa, at novellen var god.", "Hun sa at novellen var god.", "Det skal ikke være komma foran en nødvendig at-setning."],
  ["Nei jeg har ikke lest romanen.", "Nei, jeg har ikke lest romanen.", "Svarord som «ja» og «nei» skilles ut med komma."],
  ["Kan du lese teksten Oskar?", "Kan du lese teksten, Oskar?", "Navnet på den man snakker til, skilles ut med komma."],
  ["Hun lånte romaner noveller og dikt.", "Hun lånte romaner, noveller og dikt.", "Det skal være komma mellom ledd i en oppramsing, men ikke foran «og»."]
];
const SETN = B([
  ["riktig", "en eller flere hele setninger med riktig tegn mellom", [["Novellen er kort, men den rommer mye.", "To helsetninger med «men» og komma imellom."], ["Forfatteren skildrer en by i oppløsning.", "Setningen har subjekt og verb og kan stå alene."], ["Teksten er ironisk. Det ser vi i siste avsnitt.", "To hele setninger skilt med punktum."], ["Selv om språket er enkelt, er temaet krevende.", "Leddsetning først, komma, så helsetning."], ["Taleren tar en pause; stillheten gjør resten.", "Semikolon kan stå mellom to helsetninger som hører nært sammen."]]],
  ["ufullstendig", "et setningsledd eller en leddsetning som står alene", [["Fordi hun bruker mange bilder.", "En leddsetning kan ikke stå alene. Hva skjer fordi hun bruker bilder?"], ["Som for eksempel metaforer og similer.", "Setningen mangler både subjekt og verb."], ["Noe som gjør teksten vanskelig å tolke.", "«Noe som …» må knyttes til setningen foran."], ["Selv om diktet er skrevet i frie vers.", "Leddsetningen trenger en helsetning."], ["Særlig i den siste strofen.", "Her mangler verbet."]]],
  ["feil tegn mellom setninger", "to helsetninger bundet sammen med bare komma", [["Novellen er kort, den er vanskelig å tolke.", "To helsetninger kan ikke limes sammen med bare komma. Bruk punktum eller bindeord."], ["Hun åpner med et spørsmål, det fanger leseren.", "Bruk punktum, semikolon eller «og»."], ["Diktet har ingen rim, rytmen er likevel tydelig.", "Her må det stå punktum, semikolon eller «men»."], ["Taleren er lege, hun har høy etos.", "Skriv «Taleren er lege, og hun har høy etos.»"], ["Boka kom i 1890, den vakte oppsikt.", "Skriv «Boka kom i 1890, og den vakte oppsikt.»"]]]
]);
ferd({
  id: "s11-setning", fag: "skriving", trinn: 11, kap: "Språk og stil", navn: "Setninger og tegnsetting", ikon: ",;", om: "Komma etter regel, og setninger som kan stå alene.",
  forklar: () => [
    { t: "En **helsetning** kan stå alene. En **leddsetning** kan ikke. Den begynner gjerne med *at, som, når, hvis, fordi* eller *selv om*, og er en del av en større setning.", f: ark([["Leddsetning", "Når det regner …", "oransje"], ["Helsetning", "Terrassen blir glatt.", "bla"], ["Sammen", "Når det regner, blir terrassen glatt.", "gronn"]]) },
    { t: "**Tre kommaregler dekker det meste:** 1) mellom helsetninger bundet sammen med *og, eller, men, for*, 2) etter en leddsetning som står først, 3) etter en leddsetning som er skutt inn.", f: ark([["1", "Hun skrev{rod:,} og han leste.", "bla"], ["2", "Hvis du vil{rod:,} kan du bli med.", "oransje"], ["3", "Boka som ligger der{rod:,} er min.", "gronn"]]) },
    { t: "**Triks:** Se på det som står først. Har det både subjekt og bøyd verb, er det en leddsetning og skal ha komma etter seg. Mangler ett av dem, skal det *ikke* ha komma. (Svarord som *ja* og *nei* er unntaket.)", f: ark([["Subjekt og bøyd verb: komma", "Da *hun kom* hjem, laget hun mat.", "gronn"], ["Uten verb: ikke komma", "Etter en lang dag laget hun mat.", "bla"], ["Bare infinitiv: ikke komma", "For å spare tid laget hun suppe.", "bla"]]) },
    { t: "To helsetninger kan ikke limes sammen med bare et komma. Bruk **punktum**, **semikolon** eller et **bindeord**.", f: ark([["Feil", "Teksten er kort, den er vanskelig.", "rod"], ["Riktig", "Teksten er kort. Den er vanskelig.", "gronn"], ["Riktig", "Teksten er kort, men den er vanskelig.", "gronn"]]) },
    "**Vanlig feil:** å sette punktum foran «fordi» og «som for eksempel». Da blir leddsetningen stående igjen som en ufullstendig setning."
  ],
  oppgave(n, r) {
    const [f, s, h] = r.av(KOM);
    if (n === 1) return { type: "valg", sp: "Hvilken setning har riktig tegnsetting?", svar: s, feil: [f], hint: "Finn verbene, og se om det er en leddsetning.", losning: { t: h, f: ark([["Riktig", s, "gronn"]]) } };
    if (n === 2 || n === 4 && r.sjanse(.6)) return { type: "tekst", noye: true, sp: "Rett tegnsettingen.", start: f, svar: s, hint: "Det er bare ett komma å sette inn eller fjerne.", losning: { t: h, f: ark([["Riktig", s, "gronn"]]) } };
    if (n === 3) return r.sjanse(.5) ? eksB(r, SETN, { sp: "Hva er riktig om dette?", hint: "Kan hver del stå alene som en setning?", fast: true }) : sortB(r, SETN, { sp: "Sorter: riktig, ufullstendig eller feil tegn mellom setningene?", hint: "Les høyt. Er tanken ferdig ved punktum?" });
    if (n === 4) return { type: "valg", sp: "Hvilken regel gjelder her?", fig: sitat(s), svar: h, feil: r.trekk([...new Set(KOM.map(x => x[2]))].filter(x => x !== h && !(/leddsetning/.test(x) && /leddsetning/.test(h)) && !(/helsetning/.test(x) && /helsetning/.test(h))), 3), hint: "Hva slags setninger eller ledd er det kommaet skiller (eller ikke skiller)?", losning: { t: h, f: ark([["", s, "gronn"]]) } };
    const l = r.trekk(KOM, 6); return { type: "sorter", sp: "Er tegnsettingen riktig eller feil?", kurver: ["Riktig", "Feil"], ting: l.map((x, i) => i < 3 ? [x[1], 0] : [x[0], 1]), hint: "Se etter leddsetninger først og midt i, og etter lange ledd uten verb.", losning: l.slice(3).map(x => ({ t: x[2], f: ark([["Feil", x[0], "rod"], ["Riktig", x[1], "gronn"]]) })) };
  }
});

/* ---------- Nynorsk grammatikk ---------- */
const NSUB = [["m", "gut", "guten", "gutar", "gutane"], ["m", "bil", "bilen", "bilar", "bilane"], ["m", "hest", "hesten", "hestar", "hestane"], ["m", "stein", "steinen", "steinar", "steinane"], ["m", "hage", "hagen", "hagar", "hagane"], ["m", "skule", "skulen", "skular", "skulane"], ["m", "time", "timen", "timar", "timane"], ["f", "bygd", "bygda", "bygder", "bygdene"], ["f", "jente", "jenta", "jenter", "jentene"], ["f", "vise", "visa", "viser", "visene"], ["f", "dør", "døra", "dører", "dørene"], ["f", "bok", "boka", "bøker", "bøkene"], ["f", "avis", "avisa", "aviser", "avisene"], ["f", "hending", "hendinga", "hendingar", "hendingane"], ["n", "hus", "huset", "hus", "husa"], ["n", "ord", "ordet", "ord", "orda"], ["n", "språk", "språket", "språk", "språka"], ["n", "dikt", "diktet", "dikt", "dikta"], ["n", "brev", "brevet", "brev", "breva"], ["n", "kart", "kartet", "kart", "karta"]];
const NVERB = [["a", "kaste", "kastar", "kasta", "kasta"], ["a", "danse", "dansar", "dansa", "dansa"], ["a", "snakke", "snakkar", "snakka", "snakka"], ["a", "hoppe", "hoppar", "hoppa", "hoppa"], ["a", "opne", "opnar", "opna", "opna"], ["e", "kjøpe", "kjøper", "kjøpte", "kjøpt"], ["e", "høyre", "høyrer", "høyrde", "høyrt"], ["e", "lære", "lærer", "lærte", "lært"], ["e", "tenkje", "tenkjer", "tenkte", "tenkt"], ["e", "køyre", "køyrer", "køyrde", "køyrt"], ["s", "skrive", "skriv", "skreiv", "skrive"], ["s", "lese", "les", "las", "lese"], ["s", "finne", "finn", "fann", "funne"], ["s", "kome", "kjem", "kom", "kome"], ["s", "syngje", "syng", "song", "sunge"], ["s", "drikke", "drikk", "drakk", "drukke"], ["s", "sitje", "sit", "sat", "sete"], ["s", "bryte", "bryt", "braut", "brote"], ["s", "sove", "søv", "sov", "sove"], ["s", "bere", "ber", "bar", "bore"]];
const NORD = [["ikke", "ikkje"], ["jeg", "eg"], ["hvordan", "korleis"], ["hvorfor", "kvifor"], ["hvem", "kven"], ["hva", "kva"], ["hvor", "kvar"], ["noe", "noko"], ["mye", "mykje"], ["bare", "berre"], ["hun", "ho"], ["dere", "de"], ["de (flertall)", "dei"], ["kjærlighet", "kjærleik"], ["uke", "veke"], ["fra", "frå"], ["vann", "vatn"], ["sammen", "saman"], ["selv", "sjølv"], ["alene", "åleine"], ["melk", "mjølk"], ["øye", "auge"], ["høre", "høyre"], ["tenke", "tenkje"], ["være", "vere"], ["gjøre", "gjere"], ["si", "seie"]];
const NFYLL = [
  ["Bilen er ny. [Han|Ho|Det|Dei] står i garasjen.", "«Bil» er hankjønn, og da viser vi til den med *han*."],
  ["Kvar er boka? [Ho|Han|Det|Dei] ligg på bordet.", "«Bok» er hunkjønn. Da bruker vi *ho* når vi viser til boka."],
  ["Vi har kjøpt eit [lite|liten|lita|små] hus.", "«Hus» er intetkjønn: *eit lite hus*."],
  ["Ho fekk ei [lita|liten|lite|små] bok i gåve.", "«Bok» er hunkjønn: *ei lita bok*."],
  ["Eg har mi [eiga|eigen|eige|eigne] meining.", "«Meining» er hunkjønn: *mi eiga meining*."],
  ["Kvart språk har sitt [eige|eigen|eiga|eigne] system.", "«System» er intetkjønn: *sitt eige system*."],
  ["Denne teksten er [vanskelegare|vanskeligare|vanskeleger|meir vanskelegast] enn den førre.", "Komparativ får -are på nynorsk, og endelsen -leg blir stående: *vanskelegare*."],
  ["Dette er den [finaste|fineste|finast|finare] songen eg veit.", "Superlativ får -aste i bestemt form: *den finaste*."],
  ["Breva er [skrivne|skrive|skrevet|skriven] for hand.", "Partisippet av sterke verb bøyes etter «er»: *breva er skrivne*."],
  ["Boka er [skriven|skrive|skrivne|skrevet] på nynorsk.", "«Bok» er hunkjønn entall: *boka er skriven*."],
  ["Kven sin sykkel er det? Det er sykkelen [til|sin|sine|sitt] Marte.", "Nynorsk bruker gjerne *til* i stedet for s-genitiv: *sykkelen til Marte*."],
  ["Dei gav gåva til [henne|ho sin|hun|hennar] i går.", "Etter en preposisjon bruker vi objektsformen *henne* (eller *ho*)."],
  ["[De|Dere|Dei|Dykk] må levere tekstane dykkar i dag.", "Subjektsformen i 2. person flertall er «de»: *De må levere*."],
  ["Læraren gav [dykk|de|dere|dei] ei ny oppgåve, så no må de skrive.", "Objektsformen av «de» er *dykk*."],
  ["[Korleis|Hvordan|Kordan|Kvarleis] går det?", "«Hvordan» heter *korleis* på nynorsk."],
  ["Eg veit ikkje [kvifor|hvorfor|kvorfor|kvafor] han gjekk.", "«Hvorfor» heter *kvifor* på nynorsk. (*Korfor* er også tillatt.)"]
];
const FORMN = ["ubestemt form entall", "bestemt form entall", "ubestemt form flertall", "bestemt form flertall"], TIDN = ["infinitiv", "presens", "preteritum", "presens perfektum"];
ferd({
  id: "s11-nynorsk", fag: "skriving", trinn: 11, kap: "Språk og stil", navn: "Nynorsk grammatikk", ikon: "Å", om: "Substantiv, verb, adjektiv og pronomen samlet.",
  forklar: () => [
    { t: "**Substantiv:** Lær endelsene for de tre kjønnene. Hovedregelen er **-ar** i hankjønn og **-er** i hunkjønn. Ord på *-ing* er hunkjønn, men får -ar: *hendingar*. Intetkjønn har ingen endelse i ubestemt flertall.", f: tab([["Kjønn", "Entall", "Flertall"], ["ein", "gut, guten", "gutar, gutane"], ["ei", "bygd, bygda", "bygder, bygdene"], ["eit", "hus, huset", "hus, husa"]]) },
    { t: "**Verb:** A-verb har -a- hele veien. E-verb har -er i presens. **Sterke verb** har ingen endelse i presens, og det er her de fleste feilene skjer.", f: tab([["Type", "Presens", "Preteritum", "Har …"], ["a-verb", "kastar", "kasta", "kasta"], ["e-verb", "kjøper", "kjøpte", "kjøpt"], ["sterkt", "skriv", "skreiv", "skrive"]]) },
    { t: "**Pronomen:** Ting får *han*, *ho* eller *det* etter kjønnet til substantivet. «Bilen? Han er ny.»", f: ark([["ein bil", "Han står i garasjen."], ["ei bok", "Ho ligg på bordet."], ["eit hus", "Det er til sals."]]) },
    { t: "**Adjektiv** får *-are* og *-ast*, og ord på *-leg* og *-ig* får ikke -t i intetkjønn: *eit vanleg ord*.", f: tab([["Grad", "Kort ord", "Ord på -leg"], ["positiv", "fin", "vanskeleg"], ["komparativ", "finare", "vanskelegare"], ["superlativ", "finast", "vanskelegast"]]) },
    "**Vanlig feil:** å skrive «eg skriver» og «han kommer». Sterke verb har ingen -r: *eg skriv, han kjem*. **Triks:** Har verbet ny vokal og ingen endelse i preteritum (skreiv, fann, drakk), er det sterkt."
  ],
  oppgave(n, r) {
    if (n === 1 || n === 3 && r.sjanse(.4)) { const v = r.sjanse(.5), L = v ? NVERB : NSUB, x = r.av(L), i = r.hel(2, 4), feil = [...new Set([...(v ? [x[1] + "r", x[1].replace(/e$/, "") + "a", x[1].replace(/e$/, "") + "te", x[1].replace(/e$/, "") + "et"] : [x[1].replace(/e$/, "") + "er", x[1].replace(/e$/, "") + "ene", x[1].replace(/e$/, "") + "ane", x[1].replace(/e$/, "") + "ar", x[1].replace(/e$/, "") + "en"])])].filter(y => !x.includes(y)); const navn = (v ? TIDN : FORMN)[i - 1]; return { type: "valg", sp: `Hva er **${navn}** av **${v ? "å" : { m: "ein", f: "ei", n: "eit" }[x[0]]} ${x[1]}** på nynorsk?`, svar: (v && i === 4 ? "har " : "") + x[i], feil: r.trekk(feil, 3).map(y => (v && i === 4 ? "har " : "") + y), hint: v ? "Er verbet svakt (a eller e) eller sterkt?" : "Hvilket kjønn har ordet?", losning: { t: `Slik bøyes **${x[1]}**:`, f: v ? tab([["Form", "Å " + x[1]], ["infinitiv", x[1]], ["presens", x[2]], ["preteritum", x[3]], ["perfektum", "har " + x[4]]]) : tab([["", "Ubestemt", "Bestemt"], ["Entall", x[1], x[2]], ["Flertall", x[3], x[4]]]) } }; }
    if (n === 2) { if (r.sjanse(.5)) { const l = r.trekk(NORD, 5); return { type: "par", sp: "Koble bokmål til nynorsk.", par: l, hint: "Ord på hv- begynner gjerne med kv- eller k- på nynorsk.", losning: { t: "Bokmål og nynorsk:", f: tab([["Bokmål", "Nynorsk"], ...l]) } }; }
      const l = ["a", "e", "s"].flatMap(t => r.trekk(NVERB.filter(x => x[0] === t), 2)); return { type: "sorter", sp: "Hva slags verb er dette? Se på bøyningen.", kurver: ["A-verb", "E-verb", "Sterkt verb"], ting: l.map(x => [`${x[1]} – ${x[2]} – ${x[3]}`, "aes".indexOf(x[0])]), hint: "A-verb: -ar i presens. E-verb: -er. Sterke: ingen endelse og ofte ny vokal.", losning: { t: "Presens avslører typen:", f: tab([["Infinitiv", "Presens", "Preteritum"], ...l.map(x => [x[1], x[2], x[3]])]) } }; }
    if (n === 3 || n === 4 && r.sjanse(.5)) return riktigF(r, NFYLL, { sp: "Velg riktig nynorskform.", hint: "Finn kjønnet eller funksjonen til ordet først." });
    if (n === 4) { const x = r.av(NVERB.filter(x => x[0] === "s")), i = r.hel(2, 4); return { type: "tekst", sp: `Skriv **${TIDN[i - 1]}** av det sterke verbet **å ${x[1]}** på nynorsk${i === 4 ? " (eg har …)" : ""}.`, svar: i === 4 ? [x[4], "har " + x[4], "eg har " + x[4]] : [x[i], "eg " + x[i]], hint: i === 2 ? "Sterke verb har ingen endelse i presens." : "Vokalen skifter ofte.", losning: { t: `Å ${x[1]}, ${x[2]}, ${x[3]}, har ${x[4]}.`, f: tab([["Form", "Å " + x[1]], ["presens", x[2]], ["preteritum", x[3]], ["perfektum", "har " + x[4]]]) } }; }
    const s = r.trekk(NSUB, 2), v = r.trekk(NVERB, 2), i = r.hel(2, 3); return { type: "fyll", sp: "Skriv riktige nynorskformer.", tekst: `ein/ei/eit ${s[0][1]}, fleire [${s[0][3]}]. ${stor(s[1][1])}, alle dei [${s[1][4]}]. Å ${v[0][1]}: i går [${v[0][3]}] eg. Å ${v[1][1]}: no [${v[1][2]}] ho.`, hint: `«${stor(s[0][1])}» er ${{ m: "hankjønn", f: "hunkjønn", n: "intetkjønn" }[s[0][0]]}, og «${s[1][1]}» er ${{ m: "hankjønn", f: "hunkjønn", n: "intetkjønn" }[s[1][0]]}.`, losning: { t: "Slik er formene:", f: ark([["Substantiv", `${s[0].slice(1).join(", ")}`], ["Substantiv", `${s[1].slice(1).join(", ")}`], ["Verb", `${v[0].slice(1).join(", ")}`], ["Verb", `${v[1].slice(1).join(", ")}`]]) } };
  },
  rask: r => { if (r.sjanse(.5)) { const x = r.av(NORD.filter(x => !/\(/.test(x[0]))); return { q: "nn. " + x[0], svar: x[1], feil: r.trekk(NORD.filter(y => y !== x).map(y => y[1]), 3) }; } const x = r.av(NVERB), i = r.av([2, 3]), s = x[1].replace(/e$/, ""); return { q: `å ${x[1]}, ${i === 2 ? "presens" : "preteritum"}`, svar: x[i], feil: r.trekk([...new Set([s + "er", s + "ar", s + "a", s + "te", s + "et", x[1]])].filter(y => y !== x[i] && !(x[i === 2 ? 3 : 2] === y)), 3) }; }
});

/* ---------- Presisjon og fagspråk ---------- */
const FAGS = [["Han prater om at vi må redde naturen.", "Skribenten argumenterer for vern av naturen."], ["Diktet er kjempetrist.", "Diktet har en melankolsk stemning."], ["Slutten er litt sånn rar.", "Slutten er åpen og tvetydig."], ["Hun bruker masse «som om»-greier.", "Forfatteren bruker mange similer."], ["Det går opp for ham at han har dumma seg ut.", "Hovedpersonen innser feiltrinnet sitt."], ["Det er en jeg-person som babler i vei.", "Novellen har en førstepersonsforteller."], ["Folk var skikkelig sure på boka.", "Romanen møtte sterk kritikk i samtida."], ["Han smører tjukt på.", "Taleren bruker hyperbler."], ["Teksten er lagd for å få oss til å kjøpe ting.", "Tekstens formål er å selge."], ["Hun kjører på med tall.", "Argumentasjonen bygger i stor grad på logos."], ["Bildet er tatt nedenfra, så dama ser svær ut.", "Froskeperspektivet får kvinnen til å virke mektig."], ["Første gang vi møter fyren, er han på byen.", "Hovedpersonen introduseres på en bar."]];
const UFORM = [
  ["Teksten er [sykt] bra fordi forfatteren [liksom] lar oss tenke selv.", "Skriv heller «svært», og stryk «liksom»."],
  ["Hovedpersonen er [drittlei] av jobben og [stikker] en tidlig morgen.", "Skriv heller «svært misfornøyd med» og «drar»."],
  ["Taleren [slenger] inn [en haug] tall i midtdelen.", "Skriv heller «bruker» og «mange»."],
  ["Diktet er [kjempekort], men det sier [masse].", "Skriv heller «svært kort» og «mye»."],
  ["Artikkelen har [null] kilder, og det er [ganske så] uheldig.", "Skriv heller «ingen» og «svært»."],
  ["Moren [klikker] når hun hører at sønnen har [skulka] skolen.", "Skriv heller «blir rasende» og «vært borte fra»."],
  ["Forfatteren [fikser] slutten [dødsbra].", "Skriv heller «løser» og «svært godt»."]
];
const PRES = [["Forfatteren bruker virkemidler.", "Forfatteren bruker kontrast mellom lys og mørke for å vise håp.", "Hvilke virkemidler? Hvor? Med hvilken virkning?"], ["Teksten er skrevet for lenge siden.", "Teksten ble utgitt i 1883.", "Oppgi årstallet når du vet det."], ["Mange mener at romanen er viktig.", "Flere litteraturforskere framhever romanen som et gjennombrudd for realismen.", "«Mange» er vagt. Hvem, og viktig på hvilken måte?"], ["Personen forandrer seg i løpet av teksten.", "Nora går fra å tilpasse seg til å stille krav.", "Si *fra* hva og *til* hva personen endrer seg."], ["Språket er bra.", "Språket er konsentrert, med korte setninger og få adjektiver.", "«Bra» er en vurdering uten innhold. Beskriv trekkene."], ["Diktet handler om livet.", "Diktet handler om hvordan sorg forandrer hverdagen.", "«Livet» kan bety alt. Avgrens temaet."], ["Det skjer noe spesielt på slutten.", "I siste avsnitt viser det seg at brevet aldri ble sendt.", "Si hva som skjer."], ["Taleren er flink til å overbevise.", "Taleren overbeviser ved å tilbakevise tre konkrete innvendinger.", "Forklar *hvordan*."]];
ferd({
  id: "s11-fagsprak", fag: "skriving", trinn: 11, kap: "Språk og stil", navn: "Presisjon og fagspråk", ikon: "🎯", om: "Fra muntlig og vagt til saklig og nøyaktig.",
  forklar: () => [
    { t: "Et godt fagspråk er ikke pynt. Det er **presist**: Ett fagbegrep kan erstatte en hel omskrivning, og leseren vet nøyaktig hva du mener.", f: ark([["Vagt og muntlig", FAGS[3][0], "rod"], ["Presist", FAGS[3][1], "gronn"]]) },
    { t: "**Vage ord** som *bra, viktig, spesiell, ting* og *mange* er tomme beholdere. Fyll dem.", f: ark([["Tomt", PRES[4][0], "rod"], ["Fylt", PRES[4][1], "gronn"]]) },
    "**Triks:** Still kontrollspørsmålene *hva, hvor, hvordan* og *med hvilken virkning* til hver setning. Kan du ikke svare, er setningen for vag.",
    { t: "Saklig er ikke det samme som tungt. Unngå papirspråk og unødvendige substantiver.", f: ark([["Tungt", "Det ble foretatt en gjennomføring av en undersøkelse av elevene.", "rod"], ["Lett", "Forskerne undersøkte elevene.", "gronn"]]) },
    "**Vanlig feil:** å bruke fagord man ikke helt kan. «Teksten har mye etos» sier lite. Et enkelt ord som er riktig, slår et fint ord som er feil."
  ],
  oppgave(n, r) {
    const [m, s] = r.av(FAGS), [v, p, h] = r.av(PRES);
    if (n === 1) return { type: "valg", sp: "Hvilken formulering passer best i en fagtekst?", fig: sitat(`Muntlig: ${m}`), svar: s, feil: r.trekk(FAGS.filter(x => x[0] !== m).map(x => x[0]), 2), hint: "Innholdet skal være det samme, men språket saklig.", losning: { t: "Samme innhold, men presist og nøytralt:", f: ark([["Muntlig", m, "rod"], ["Fagspråk", s, "gronn"]]) } };
    if (n === 2) { const l = r.trekk(FAGS, 4); return { type: "par", sp: "Koble den muntlige setningen til den faglige.", par: l, hint: "Se etter setninger med samme innhold.", losning: { t: "Slik kan det skrives om:", f: ark(l.map(x => [x[0], x[1]])) } }; }
    if (n === 3) { const [t, f] = r.av(UFORM); return { type: "merk", sp: "Trykk på de muntlige eller uformelle ordene.", tekst: t, hint: "Hvilke ord ville du ikke brukt i en eksamensbesvarelse?", losning: { t: f, f: ark([["", t.replace(/\[([^\]]+)\]/g, "{rod:$1}"), "bla"]]) } }; }
    if (n === 4) return { type: "valg", sp: "Hvilken setning er mest **presis**?", svar: p, feil: r.trekk(PRES.filter(x => x[0] !== v).map(x => x[0]), 2).concat(v), hint: "Hvilken setning gir leseren noe konkret å forholde seg til?", losning: { t: h, f: ark([["Vagt", v, "rod"], ["Presist", p, "gronn"]]) } };
    const l = r.trekk(PRES, 6); return { type: "sorter", sp: "Er setningen presis eller vag?", kurver: ["Presis", "Vag"], ting: l.map((x, i) => i % 2 ? [x[1], 0] : [x[0], 1]), hint: "Den vage setningen kunne stått i nesten hvilken som helst tekst.", losning: l.filter((_, i) => i % 2 === 0).map(x => ({ t: x[2], f: ark([["Vagt", x[0], "rod"], ["Presist", x[1], "gronn"]]) })) };
  }
});

/* ---------- Skriv selv ---------- */
const fri = (id, trinn, navn, om, steg, l) => ferd({ id, fag: "skriving", trinn, kap: "Skriv selv", navn, ikon: "🖋️", om, lang: true, uprovd: true, antall: 2, faa: l.length, forklar: () => steg, oppgave(n, r) { const m = l.length, a = Math.floor((n - 1) * (m - 4) / 4), [sp, sjekk, eksempel, min, fig] = r.av(l.slice(a, a + 4)); return { type: "fri", sp, fig: fig && sitat(fig), sjekk, eksempel, min: min || 60 }; } });
fri("s11-fri", 11, "Skriv selv: retorikk og drøfting", "Korte fagtekster med sjekkliste.", [
  { t: "Her skriver du egne tekster. Bruk to minutter på å tenke før du begynner: Hva er hovedpoenget mitt? Hva skal hvert avsnitt gjøre?", f: ark([["1 Planlegg", "Hovedpoeng og tre stikkord"], ["2 Skriv", "Ett poeng per avsnitt"], ["3 Les høyt", "Rett det som skurrer"], ["4 Sjekk", "Gå gjennom lista under oppgaven"]]) },
  "Eksempelet du får se etterpå, er **ett** godt svar, ikke fasiten. Sammenlign: Hva gjør eksempelet som du også kan gjøre neste gang?"
], [
  ["Skriv ett avsnitt på fire setninger der du drøfter: *Bør skolen servere gratis mat?*", ["Avsnittet har en klar problemstilling eller påstand", "Jeg har med minst ett argument for og ett imot", "Jeg bruker bindeord, for eksempel «derimot» eller «likevel»"], "Gratis skolemat ville gitt alle elever samme utgangspunkt for å lære, uansett hva som finnes i kjøleskapet hjemme. På den andre siden koster ordningen penger som kunne vært brukt på flere lærere. Likevel er det lite hjelp i en ekstra lærer hvis elevene er for sultne til å følge med. Mye taler derfor for å begynne i det små, for eksempel med frokost på de skolene der behovet er størst."],
  ["Forklar hvordan taleren bruker appellformene i utdraget.", ["Jeg har brukt minst to av begrepene etos, logos og patos", "Jeg viser til konkrete ord i teksten", "Jeg forklarer virkningen"], "Taleren etablerer etos allerede i første setning ved å vise til femten år i ambulansetjenesten. Erfaringen gjør at vi stoler på det som følger. Deretter gir opplysningen om bremselengden talen et element av logos, for den kan kontrolleres. Det sterkeste virkemiddelet er likevel det siste bildet. De tente lysene ved gangfeltet forteller om et dødsfall uten å nevne det, og denne indirekte patosen gjør kravet om lavere fart vanskelig å avvise.", 60, "Jeg har kjørt ambulanse i femten år. Når farten senkes fra 50 til 40, blir bremselengden kortere. I høst sto det tente lys ved gangfeltet i Storgata."],
  ["Skriv innledningen til en tale der du vil få klassen til å bli med på en dugnad. Fang oppmerksomheten, og bygg tillit.", ["Første setning vekker interesse", "Jeg viser hvorfor man kan stole på meg", "Tonen passer til publikum"], "Det tok meg elleve minutter å plukke opp søpla rundt fotballbanen i går. Jeg vet det, for jeg tok tida. I sekken lå det til slutt fire brusbokser, en vott og et eksamensark med karakteren to. Jeg skal ikke si hvem sitt det var. Men jeg skal si dette: Elleve minutter er det som skiller en bane vi er flaue over, fra en vi er stolte av. Er vi tretti stykker, er det gjort på et blunk.", 50],
  ["Skriv et avsnitt med ett direkte sitat og én parafrase fra kilden. Bruk (etternavn, år, side).", ["Sitatet står i anførselstegn og har sidetall", "Parafrasen er skrevet med egne ord og har kilde", "Jeg forklarer hva sitatet viser"], "Dialekten er mer enn uttale. Moen beskriver den som «en stemme man arver» (2020, s. 19), og formuleringen viser at dialekten knytter oss til dem som kom før. Hun peker også på at mange endrer talemålet sitt når de flytter, uten å være klar over det (Moen, 2020). Sett i sammenheng tyder dette på at språket vårt både er arv og valg.", 50, "Siri Moen (2020), *Dialekt og identitet*, side 19: «Dialekten er en stemme man arver.» Hun skriver også at mange endrer dialekt når de flytter, uten å merke det selv."],
  ["Ta stilling til påstanden: *Ironi er en dårlig strategi når man vil overbevise.* Skriv en kort drøfting.", ["Jeg har en tydelig konklusjon", "Jeg har vurdert et motargument", "Jeg bruker minst to fagbegreper fra retorikken"], "Ironi kan være en effektiv måte å samle dem som allerede er enige på, for å forstå ironien gir en følelse av fellesskap. Skal man derimot overbevise motstandere, er risikoen stor. Den som blir gjort til latter, slutter gjerne å lytte, og da svekkes avsenderens etos der den trengs mest. Det kan innvendes at ironi får saker fram i lyset som ellers ville druknet i alvor. Det stemmer, men oppmerksomhet er ikke det samme som tilslutning. Ironi egner seg altså bedre til å åpne en debatt enn til å vinne den."],
  ["Analyser åpningen på novellen. Hva får vi vite, og hvordan?", ["Jeg skriver om synsvinkel eller personskildring", "Jeg siterer minst én detalj", "Jeg tolker, og gjenforteller ikke bare"], "Åpningen gir oss en personskildring uten å nevne en eneste egenskap. At hun teller kaffeposene og skriver tallet på en lapp, viser en person som trenger kontroll. Fortelleren er observerende og gir oss bare det som kan ses. Dermed må vi selv spørre hvorfor tallet er så viktig. Den siste setningen, om at det er dekket til to, endrer bildet: Kontrollen kan være hennes måte å holde ut et savn på.", 60, "Hun teller kaffeposene og skriver tallet på en lapp. Så legger hun lappen i skuffen sammen med de andre lappene. Bordet er dekket til to."]
]);
}
