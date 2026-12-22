/* Stjernereisen: skriving, VG2. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-12.js. */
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
// Tidslinje nedover: [når, hva]
const tid = (l, { d = .2, p = .6 } = {}) => `<div style="text-align:left;max-width:540px;width:100%;margin:0 auto">${l.map(([a, t], i) => `<div class="a-vis" style="--d:${(d + i * p).toFixed(2)}s;--v:.5s;display:flex;gap:12px;align-items:stretch;line-height:1.35"><b style="flex:0 0 92px;text-align:right;color:${C[FL[i % 6]]};font-size:17px;padding:3px 0">${T(a)}</b><i style="flex:none;width:6px;border-radius:3px;background:${C[FL[i % 6]]}"></i><span style="font-weight:600;font-size:17px;padding:3px 0 9px">${T(myk(t))}</span></div>`).join("")}</div>`;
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
const riktigF = (r, l, { sp, hint }) => { const [t, h] = r.av(l); return { type: "fyll", sp, tekst: t, hint, losning: { t: h, f: ark([["", t.replace(/\[([^\]|]+)[^\]]*\]/g, "**$1**"), "gronn"]]) } }; };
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

/* ---------- Skriv selv ---------- */
const fri = (id, trinn, navn, om, steg, l) => ferd({ id, fag: "skriving", trinn, kap: "Skriv selv", navn, ikon: "🖋️", om, lang: true, uprovd: true, antall: 2, faa: l.length, forklar: () => steg, oppgave(n, r) { const m = l.length, a = Math.floor((n - 1) * (m - 4) / 4), [sp, sjekk, eksempel, min, fig] = r.av(l.slice(a, a + 4)); return { type: "fri", sp, fig: fig && sitat(fig), sjekk, eksempel, min: min || 60 }; } });

/* ============================================================
   VG2 · SKRIVING
   ============================================================ */

/* ---------- Fagartikkel ---------- */
const FART = B([
  ["tittel", "noen få ord som sier hva artikkelen handler om", [["Når isen smelter", "Kort, uten verb i hovedsetning og plassert øverst."], ["Stemmen fra bygda: Dialekt i podkaster", "Kort, med kolon og en presisering."], ["Hvem eier et ord?", "Et kort spørsmål kan godt være en tittel."]]],
  ["ingress", "kort avsnitt under tittelen som sier hva leseren får vite", [["*Breene krymper raskere enn før. Her får du vite hvorfor det angår oss alle.*", "Kort sammendrag som lover leseren noe."], ["*Flere programledere snakker dialekt. Denne artikkelen ser på hva det gjør med lytterne.*", "Ingressen sier hva artikkelen skal vise."], ["*Lånord vekker følelser. Vi har sett på hvor de kommer fra, og hvorfor noen blir.*", "Tema og vinkling på to linjer."]]],
  ["hoveddel", "avsnitt som forklarer og underbygger, ett poeng om gangen", [["En av årsakene er at mørkt hav tar opp mer varme enn lys is. Når isen forsvinner, går oppvarmingen derfor raskere.", "Her forklares en årsak med fagstoff."], ["Et eksempel er programlederen som sier «ikkje» på direkten. Lytterne i undersøkelsen kalte ham mer troverdig.", "Avsnittet underbygger et poeng med et eksempel."], ["Hansakjøpmennene brakte med seg ord som «betale» og «snekker». Ordene fulgte varene.", "Fagstoffet utdypes med konkrete detaljer."]]],
  ["avslutning", "avsnitt som samler trådene uten å bringe inn nytt stoff", [["Samlet viser funnene at isen er mer enn landskap. Den er en del av klimaet vårt.", "«Samlet viser» oppsummerer."], ["Dialekten er altså ikke lenger et hinder på lufta. Den er blitt et kvalitetstegn.", "«Altså» trekker en konklusjon."], ["Alt i alt er lånordene et kart over hvem vi har møtt.", "«Alt i alt» samler trådene."]]],
  ["kildeliste", "oversikt over kildene som er brukt", [["Berg, Amina (2021). *Språk i endring*. Fjordforlaget.", "Forfatter, år, tittel og utgiver."], ["Osei, Kwame (2017). *Bildets språk*. Fjordforlaget.", "En oppføring etter fast mønster."], ["Moen, Siri (2020). *Dialekt og identitet*. Kvistforlaget.", "Oppføringen gjør at leseren finner kilden igjen."]]]
]);
const SAKL = [["Dialekten er kjempefin og burde brukes av alle.", "Dialekten brukes av flere enn før, viser undersøkelsen."], ["Det er jo helt sprøtt hvor mye is som smelter.", "Isen har minket betydelig siden målingene startet."], ["Alle vet at engelsk ødelegger norsk.", "Forskerne er uenige om hvordan engelsk påvirker norsk."], ["Heldigvis fikk vi endelig en ny språklov.", "Språkloven trådte i kraft i 2022."], ["Jeg syns romanen er dritkjedelig.", "Romanen har lite ytre handling."], ["Ungdom gidder ikke å lese lenger.", "Undersøkelsen viser at ungdom leser færre bøker enn før."], ["Nedleggelsen var en skandale.", "Nedleggelsen møtte sterk motstand i bygda."], ["Det er utrolig dumt å droppe nynorsk.", "Forslaget om å fjerne nynorsk er omstridt."]];
const TEMAS = [["Lånord følger ofte handelen.", "Da hansakjøpmennene kom til Bergen, brakte de med seg ord for varer og håndverk. «Betale», «snekker» og «skredder» er blant dem."], ["Søvn er viktig for hukommelsen.", "Mens vi sover, bearbeider hjernen det vi har lært. Elever som sover for lite, husker derfor mindre av stoffet dagen etter."], ["Breene fungerer som et arkiv.", "Lag på lag med snø blir presset til is. Luftbobler i isen forteller hvordan atmosfæren var for tusenvis av år siden."], ["Dialekter endrer seg hele tida.", "Unge i bygdene rundt byen bruker stadig flere byformer. Samtidig tar byfolk opp uttrykk fra bygdene."], ["Ordlister kan være politikk.", "Når en form blir tatt inn eller ut, handler det sjelden bare om språk. Bak valget ligger et syn på hvem skriftspråket er til for."], ["Podkasten har gjort opplesning populært igjen.", "Romaner blir lest høyt i episoder, og lyttere venter på neste kapittel. Slik ble også føljetonger lest på 1800-tallet."], ["Bier er avgjørende for matproduksjonen.", "De frakter pollen mellom blomstene på frukttrær og bærbusker. Uten dem ville avlingene blitt mye mindre."], ["Eventyrene endret seg fra forteller til forteller.", "En fortalte om en konge, en annen om en lensmann. Handlingen var den samme, men detaljene ble tilpasset tilhørerne."]];
const DEFT = [["Kasus er bøyning som viser hvilken oppgave ordet har i setningen.", 0], ["Med domenetap menes at et språk slutter å bli brukt på et område.", 0], ["En kenning er en poetisk omskrivning, for eksempel «bølgenes hest».", 0], ["Omkved er linjer som gjentas i hver strofe.", 0], ["Kasus er noe man hadde i gamle dager.", 1], ["Domenetap er når språket får det vanskelig.", 1], ["En kenning er veldig typisk for norrøn diktning.", 1], ["Omkved er noe alle liker å synge med på.", 1]];
ferd({
  id: "s12-fagartikkel", fag: "skriving", trinn: 12, kap: "Artikler", navn: "Fagartikkel", ikon: "📰", om: "Oppbygning, saklig tone og tydelige avsnitt.",
  forklar: () => [
    { t: "En **fagartikkel** formidler kunnskap om et avgrenset emne til en leser som ikke kan det fra før. Tonen er saklig, og påstandene bygger på kilder.", f: ark(FART.map(x => [stor(x.b), stor(x.d) + "."]), { p: .5 }) },
    { t: "Hvert avsnitt har **én** hovedtanke. Den står gjerne først, i en **temasetning**. Resten av avsnittet forklarer eller gir eksempler.", f: ark([["Temasetning", TEMAS[2][0], "gronn"], ["Utdyping", TEMAS[2][1], "bla"]]) },
    { t: "**Forklar fagordene** første gang du bruker dem. En definisjon sier hva noe *er*, ikke bare noe *om* det.", f: ark([["Definisjon", DEFT[0][0], "gronn"], ["Ikke en definisjon", DEFT[4][0], "rod"]]) },
    "**Triks:** Les bare temasetningene i rekkefølge. Gir de en sammenhengende fortelling, er disposisjonen god.",
    { t: "**Vanlig feil:** å smugle inn meninger med ord som *heldigvis, jo, dessverre* og *kjempe-*. La opplysningene tale.", f: ark([["Synsing", SAKL[3][0], "rod"], ["Saklig", SAKL[3][1], "gronn"]]) }
  ],
  oppgave(n, r) {
    const hint = "Tenk på hvor i artikkelen dette ville stått, og hvilken jobb det gjør.", x = r.av(TEMAS);
    if (n === 1) return eksB(r, FART, { sp: "Hvilken del av fagartikkelen er dette?", hint, fast: true });
    if (n === 2) return r.sjanse(.5) ? { type: "rekke", sp: "Sett delene av fagartikkelen i rekkefølge.", svar: (i => FART.map(y => stor(y.b) + ": " + y.e[i][0].replace(/\*/g, "")))(r.hel(0, 2)), hint: "Ingressen står rett under tittelen.", losning: { t: "Vanlig rekkefølge:", f: ark(FART.map(y => [stor(y.b), stor(y.d) + "."])) } } : { type: "sorter", sp: "Passer setningen i en fagartikkel?", kurver: ["Saklig", "Synsing"], ting: r.trekk(SAKL, 6).map((s, i) => [s[i % 2], 1 - i % 2]).map(([t, k]) => [t, SAKL.some(s => s[1] === t) ? 0 : 1]), hint: "Se etter ord som viser hva skribenten føler.", losning: "Saklige setninger gir opplysninger som kan kontrolleres. Synsing avsløres av ord som *jo, heldigvis, utrolig, alle vet*." };
    if (n === 3) return { type: "valg", sp: "Hvilken temasetning passer til avsnittet?", fig: sitat("______ " + x[1]), svar: x[0], feil: r.trekk(TEMAS.filter(y => y !== x).map(y => y[0]), 3), hint: "Hva er det felles poenget i setningene?", losning: { t: "Temasetningen sier det generelle, og resten av avsnittet gir detaljene:", f: ark([["Temasetning", x[0], "gronn"], ["Utdyping", x[1], "bla"]]) } };
    if (n === 4) { if (r.sjanse(.5)) { const l = r.trekk(TEMAS, 4); return { type: "par", sp: "Koble temasetningen til utdypingen.", par: l, hint: "Se etter ord fra samme emne.", losning: { t: "Slik henger avsnittene sammen:", f: ark(l) } }; } return { type: "sorter", sp: "Er setningen en god definisjon av fagordet?", kurver: ["God definisjon", "Ikke en definisjon"], ting: r.trekk(DEFT.filter(d => !d[1]), 3).concat(r.trekk(DEFT.filter(d => d[1]), 3)), hint: "En definisjon svarer på «hva er det?», så presist at en ny leser forstår ordet.", losning: "En god definisjon sier hva begrepet betyr. De andre setningene sier noe *om* begrepet, men leseren vet fortsatt ikke hva det er." }; }
    if (r.sjanse(.5)) { const s = r.trekk(SAKL, 4); return { type: "par", sp: "Koble synsingen til den saklige versjonen.", par: s, hint: "Innholdet handler om det samme.", losning: { t: "Samme emne, men uten skribentens følelser:", f: ark(s.map(y => [y[0], y[1], "gronn"])) } }; }
    const u = r.av(TEMAS.filter(y => y !== x)), d = x[1].split(/(?<=[.»]) (?=[A-ZÆØÅ«])/); return { type: "valg", sp: "Hvilken setning bryter med hovedtanken og bør ut av avsnittet?", fig: sitat([x[0], d[0], u[0], ...d.slice(1)].join(" ")), svar: u[0], feil: [x[0], ...d], hint: "Finn temasetningen, og spør om hver setning handler om den.", losning: { t: "Setningen handler om noe annet enn resten:", f: ark([["Hovedtanken", x[0], "gronn"], ["Hører ikke hjemme her", u[0], "rod"]]) } };
  }
});

/* ---------- Litterær tolkning ---------- */
const TESE = [   // verk, tese, fakta, smak, belegg som støtter tesen
  ["Et dukkehjem", "Ibsen viser at økonomisk avhengighet gjør ekteskapet ulikt.", "*Et dukkehjem* kom ut i 1879.", "Nora er den kuleste personen Ibsen har skapt.", "Nora må låne penger i hemmelighet og forfalske en underskrift."],
  ["Jeppe paa Bierget", "Komedien viser at makt kan forderve både høy og lav.", "Holberg skrev *Jeppe paa Bierget* i 1722.", "*Jeppe paa Bierget* er altfor lang til å være morsom.", "Så snart bonden tror at han er baron, begynner han å true tjenerne."],
  ["Amtmandens Døttre", "Romanen framstiller tausheten som et av de sterkeste båndene rundt kvinnene.", "*Amtmandens Døttre* er skrevet av Camilla Collett.", "Slutten på romanen er skikkelig irriterende.", "Sofie elsker Cold, men normene hindrer dem i å snakke åpent."],
  ["Sult", "Romanen skildrer hvordan sulten gjør bevisstheten ustabil.", "*Sult* er fra 1890 og skrevet av Knut Hamsun.", "*Sult* er bedre enn alle andre romaner fra tida.", "Jeg-personen finner på nye ord og svinger brått mellom hovmod og fortvilelse."],
  ["Peer Gynt", "Dramaet kan leses som kritikk av norsk selvtilfredshet.", "*Peer Gynt* er skrevet på vers.", "Peer er en person jeg ikke har sansen for.", "Trollene lever etter regelen om å være seg selv *nok*."],
  ["Synnøve Solbakken", "Fortellingen bruker sol og skygge som bilder på to levemåter.", "Bjørnson ga ut *Synnøve Solbakken* i 1857.", "Synnøve er en litt kjedelig person.", "Den ene garden ligger i sola, den andre i skyggen på den andre siden av dalen."]
];
const LITD = ["Presenter verket, forfatteren og problemstillingen", "Gi et kort handlingsreferat", "Analyser personer og virkemidler med belegg i teksten", "Sett funnene fra analysen inn i litteraturhistorien", "Svar på problemstillingen i en konklusjon"];
const BELB = [["Fortelleren mistror sin egen hukommelse.", "«Slik var det. Eller var det slik jeg ønsket at det var?»"], ["Faren har vansker med å vise kjærlighet.", "Han skrudde fast skoene hennes på nytt, enda hun hadde gjort det godt nok."], ["Huset speiler familiens forfall.", "Malingen flasset, og ingen husket når noen sist hadde satt opp gardinene."], ["Søsteren har tatt på seg morsrollen.", "Hun smurte tre matpakker og la en vott i hver sekk før hun selv spiste."], ["Hovedpersonen føler seg utenfor.", "De lo, og han lo også, et øyeblikk for sent."], ["Naturen framstår som truende.", "Skogen hadde rykket nærmere i løpet av natta."], ["Moren forsøker å skjule dårlig økonomi.", "«Jeg er ikke sulten», sa hun og satte fram to tallerkener."], ["Tida er et sentralt motiv.", "Klokka på veggen hadde stått siden begravelsen."]];
ferd({
  id: "s12-litterar-artikkel", fag: "skriving", trinn: 12, kap: "Artikler", navn: "Litterær tolkning", ikon: "🖊️", om: "Tese, belegg og litteraturhistorisk sammenheng.",
  forklar: () => [
    { t: "En **litterær tolkning** drøfter en skjønnlitterær tekst med en **tese**: en påstand om hva teksten betyr, som du må argumentere for.", f: ark([["Tese", TESE[4][1], "gronn"], ["Faktaopplysning", TESE[4][2], "bla"], ["Smaksdom", TESE[4][3], "rod"]]) },
    { t: "En tese må kunne **underbygges**. Finn belegg i teksten: en replikk, en handling, et bilde. Forklar så *hvordan* belegget støtter tesen.", f: ark([["Påstand", BELB[1][0], "bla"], ["Belegg", BELB[1][1], "oransje"], ["Forklaring", "Han gjør noe unødvendig for henne fordi han ikke finner ordene.", "gronn"]]) },
    { t: "En vanlig disposisjon:", f: tid(LITD.map((x, i) => [String(i + 1), x]), { p: .4 }) },
    "**Triks:** Skriv referatet på tre setninger, og ikke mer. Leseren skal kunne følge tolkningen din, ikke slippe å lese verket.",
    "**Vanlig feil:** å forklare teksten med forfatterens liv. «Han var fattig, derfor skrev han om fattigdom» er ikke en tolkning av teksten."
  ],
  oppgave(n, r) {
    const x = r.av(TESE), K = ["Tese", "Faktaopplysning", "Smaksdom"], F2 = ["en påstand om hva verket betyr. Den må begrunnes", "noe som kan slås opp", "sier hva skribenten liker, ikke hva teksten gjør"];
    if (n === 1) { const i = r.hel(0, 2); return { type: "valg", sp: "Er setningen en tese, en faktaopplysning eller en smaksdom?", fig: sitat(x[i + 1]), svar: K[i], valg: K, hint: "Kan setningen slås opp? Kan den begrunnes med teksten?", losning: { t: `**${K[i]}**: ${F2[i]}.`, f: ark(K.map((k, j) => [k, x[j + 1], j === i ? "gronn" : "graa"])) } }; }
    if (n === 2) { const l = r.trekk(TESE, 2 + (r.sjanse(.5) ? 1 : 0)); return { type: "sorter", sp: "Tese, faktaopplysning eller smaksdom?", kurver: K, ting: l.flatMap(y => [0, 1, 2].map(i => [y[i + 1].replace(/\*/g, ""), i])), hint: "En tese er en tolkning som noen kunne vært uenig i, men som kan underbygges.", losning: K.map((k, i) => ({ t: `**${k}**: ${F2[i]}.`, f: ark(l.map(y => [y[0], y[i + 1], FL[i]])) })) }; }
    if (n === 3) return r.sjanse(.5) ? { type: "rekke", sp: "Sett disposisjonen for en litterær tolkning i en vanlig rekkefølge.", svar: LITD, hint: "Referatet må komme før analysen, så leseren kan følge med.", losning: { t: "Fra presentasjon via analyse til svar:", f: tid(LITD.map((y, i) => [String(i + 1), y]), { p: .3 }) } } : { type: "valg", sp: "Hvilket belegg støtter tesen best?", fig: sitat(`*${x[0]}*: ${x[1]}`), svar: x[4], feil: r.trekk(TESE.filter(y => y !== x).map(y => y[4]), 3), hint: "Belegget må handle om det samme som tesen påstår.", losning: { t: "Belegget hører til verket og viser det tesen påstår:", f: ark([["Tese", x[1], "bla"], ["Belegg", x[4], "gronn"]]) } };
    const b = r.av(BELB);
    if (n === 4) return r.sjanse(.5) ? (l => ({ type: "par", sp: "Koble påstanden til belegget fra teksten.", par: l, hint: "Hva viser hver detalj om personen eller stedet?", losning: { t: "Slik støtter beleggene påstandene:", f: ark(l) } }))(r.trekk(BELB, 4)) : { type: "valg", sp: "Hvilken påstand kan belegges med dette sitatet?", fig: sitat(b[1]), svar: b[0], feil: r.trekk(BELB.filter(y => y !== b).map(y => y[0]), 3), hint: "Hva *viser* detaljen, uten å si det direkte?", losning: { t: "Detaljen viser det påstanden sier:", f: ark([["Påstand", b[0], "gronn"], ["Belegg", b[1], "bla"]]) } };
    const f = r.trekk(BELB.filter(y => y !== b), 2); return { type: "valg", sp: "Hvilket belegg passer til påstanden?", fig: sitat(b[0]), svar: b[1], feil: [f[0][1], f[1][1], "Forfatteren hadde selv en vanskelig barndom."], hvis: { "Forfatteren hadde selv en vanskelig barndom.": "Dette handler om forfatterens liv. Belegget må finnes i teksten." }, hint: "Et belegg er noe som står i teksten.", losning: { t: "Belegget finnes i teksten og viser det påstanden sier:", f: ark([["Påstand", b[0], "bla"], ["Belegg", b[1], "gronn"]]) } };
  }
});

/* ---------- Sammenligne tekster ---------- */
const SML = [   // A, B, likhet, forskjell, [ting som ikke stemmer]
  ["Dikt: «Snøen legger teppet varsomt over byen. Alt blir stille. Alt blir tilgitt.»", "Dikt: «Snøen kveler gatene. Bilene hoster. Ingen kommer hjem i kveld.»", "Begge bruker snø i en by som hovedmotiv.", "I det første er snøen mild, i det andre er den truende.", ["Begge diktene er på enderim.", "Det første er kritisk til bilene, det andre er det ikke."]],
  ["Leserinnlegg: «Biblioteket må ha åpent på søndager. Der er det varmt, og der er det gratis.»", "Leserinnlegg: «Søndagen bør være en hviledag, også for dem som arbeider på biblioteket.»", "Begge tar stilling til søndagsåpent bibliotek.", "Det første bygger på brukernes behov, det andre på de ansattes.", ["Begge er for søndagsåpent.", "Det første er skrevet av en ansatt, det andre av en politiker."]],
  ["Novelleåpning: «Jeg visste at brevet ville komme. Likevel lot jeg det ligge i tre dager.»", "Novelleåpning: «Hun visste at brevet ville komme. Likevel lot hun det ligge i tre dager.»", "Begge handler om et brev som ikke blir åpnet med en gang.", "Den første har førstepersonsforteller, den andre tredjeperson.", ["Den første er fortalt i nåtid, den andre i fortid.", "I den første åpnes brevet samme dag."]],
  ["Tale: «Vi skal ikke be om unnskyldning for at vi er unge!»", "Kronikk: «Unge velgere blir sjelden spurt til råds før vedtakene er fattet.»", "Begge tar opp hvordan unge blir møtt i politikken.", "Talen er direkte og følelsesladet, kronikken er dempet og saklig.", ["Begge er skrevet for å bli framført muntlig.", "Kronikken er mer humoristisk enn talen."]],
  ["Skildring: «Fjellet reiste seg som en katedral over vannet.»", "Skildring: «Fjellet lå der, 1 214 meter høyt, som en søppelhaug av stein.»", "Begge skildrer et fjell ved hjelp av en simile.", "Den første opphøyer fjellet, den andre gjør det mindre storslått.", ["Bare den første bruker språklige bilder.", "Den andre er mer beundrende enn den første."]],
  ["Dikt i faste strofer: «Å, vandre hjem en kveld i mai / når bekken synger på sin vei.»", "Dikt i frie vers: «mai / bekken / jeg går ikke hjem»", "Begge har en bekk i mai og tanken på hjemmet som motiv.", "Det første har enderim og ro, det andre er oppbrutt og urolig.", ["Begge har fast rytme og rim.", "Det andre uttrykker sterkere hjemlengsel enn det første."]]
];
const SMLF = [["Det første diktet er rolig, [mens|fordi|slik at|dersom] det andre er urolig.", "«Mens» stiller to ting opp mot hverandre."], ["[I motsetning til|I tillegg til|På grunn av|Ved hjelp av] kronikken har talen mange utrop.", "«I motsetning til» innleder en forskjell."], ["Begge tekstene handler om tap. De bruker [imidlertid|derfor|dermed|nemlig] svært ulike bilder.", "Etter en likhet kommer en forskjell. Da passer «imidlertid»."], ["Novellen åpner in medias res. [På samme måte|Derimot|Likevel|På tross av dette] kaster diktet oss rett inn i en krangel.", "Begge åpner brått. «På samme måte» markerer likheten."], ["Talen har høy patos. Kronikken er [derimot|følgelig|dessuten|altså] nøktern.", "«Derimot» markerer kontrasten."], ["[Felles for|Forskjellen på|Årsaken til|Resultatet av] tekstene er at de har en upålitelig forteller.", "Setningen nevner noe begge har. Da passer «felles for»."], ["Den eldre teksten hyller bonden. Den nyere teksten gjør det [motsatte|samme|vanlige|første]: Den ler av ham.", "Å hylle og å le av er motsetninger."], ["Dikt A har faste strofer. Dikt B har [også|derimot|likevel|men] faste strofer, men uten rim.", "Begge har faste strofer, altså en likhet. «Også» markerer den."]];
ferd({
  id: "s12-sammenligne", fag: "skriving", trinn: 12, kap: "Artikler", navn: "Sammenligne tekster", ikon: "🔀", om: "Likheter, forskjeller og hva de betyr.",
  forklar: () => [
    { t: "Å sammenligne er å la to tekster **kaste lys over hverandre**. Finn først noe de har *felles*. Da betyr forskjellene noe.", f: F.svg(340, 160, A.inn(`<circle cx="125" cy="80" r="72" fill="${fv("bla")}" fill-opacity=".45" stroke="${fv("bla")}" stroke-width="4"/>` + F.tx(97, 86, "tekst A", { s: 18 }), .2) + A.inn(`<circle cx="215" cy="80" r="72" fill="${fv("oransje")}" fill-opacity=".45" stroke="${fv("oransje")}" stroke-width="4"/>` + F.tx(243, 86, "tekst B", { s: 18 }), .7) + A.vis(F.tx(170, 86, "felles", { s: 17 }), 1.5)) },
    { t: "Velg **sammenligningspunkter**: tema, synsvinkel, språk, holdning, form. Bruk de samme punktene på begge tekstene.", f: tab([["Punkt", "A", "B"], ["motiv", "snø i byen", "snø i byen"], ["stemning", "mild", "truende"], ["bilde", "teppe", "kveler"]]) },
    { t: "Skriv helst **punkt for punkt**, ikke hele A og så hele B. Bindeordene gjør sammenligningen synlig:", f: tab([["Likhet", "Forskjell"], ["på samme måte", "mens"], ["felles for", "derimot"], ["også", "i motsetning til"]]) },
    "**Triks:** Avslutt hver sammenligning med «og dette fører til at …». Da går du fra observasjon til tolkning.",
    "**Vanlig feil:** å skrive to små analyser etter hverandre uten å sammenligne. Leseren må slippe å gjøre den jobben selv."
  ],
  oppgave(n, r) {
    const x = r.av(SML), fig = ark([["Tekst A", x[0], "bla"], ["Tekst B", x[1], "oransje"]], { p: .2 }), les = s => `${s} Tekst A: ${x[0]} Tekst B: ${x[1]}`, los = { t: "Dette kan vi si om tekstene:", f: ark([["Likhet", x[2], "gronn"], ["Forskjell", x[3], "lilla"]]) };
    if (n === 1 || n === 2 && r.sjanse(.4)) return riktigF(r, SMLF, { sp: "Velg ordet som får fram sammenligningen.", hint: "Er det en likhet eller en forskjell?" });
    if (n === 2) return { type: "valg", sp: "Hva har tekstene **felles**?", fig, les: les("Hva har tekstene felles?"), svar: x[2], feil: [x[3], ...x[4]], hint: "Prøv hvert forslag på begge tekstene.", hvis: { [x[3]]: "Dette stemmer, men det er en forskjell." }, losning: los };
    if (n === 3) return { type: "valg", sp: "Hva er den viktigste **forskjellen**?", fig, les: les("Hva er den viktigste forskjellen?"), svar: x[3], feil: [x[2], ...x[4]], hint: "Sjekk om forslaget stemmer med begge tekstene.", hvis: { [x[2]]: "Dette stemmer, men det er en likhet." }, losning: los };
    if (n === 4) return { type: "flervalg", sp: "Hvilke påstander om tekstene stemmer?", fig, les: les("Hvilke påstander om tekstene stemmer?"), riktige: [x[2], x[3]], feil: x[4], hint: "Det er to som stemmer. Finn bevis i begge tekstene.", losning: [los, { t: "De andre påstandene har ikke støtte i tekstene:", f: ark(x[4].map(y => ["Stemmer ikke", y, "rod"])) }] };
    const l = r.trekk(SML, 3); return r.sjanse(.4) ? riktigF(r, SMLF, { sp: "Velg ordet som får fram sammenligningen.", hint: "Er det en likhet eller en forskjell?" }) : { type: "sorter", sp: "Beskriver setningen en likhet eller en forskjell mellom to tekster?", kurver: ["Likhet", "Forskjell"], ting: l.flatMap(y => [[y[2], 0], [y[3], 1]]), hint: "«Begge» peker mot likhet. «Den første … den andre» peker mot forskjell.", losning: { t: "Likheten er grunnlaget, og forskjellen er poenget:", f: ark(l.flatMap(y => [["Likhet", y[2], "gronn"], ["Forskjell", y[3], "lilla"]])) } };
  }
});

/* ---------- Tekstbinding ---------- */
const BO = [["tillegg", ["dessuten", "i tillegg", "for det andre", "også", "ikke minst"]], ["motsetning", ["men", "derimot", "imidlertid", "likevel", "på den andre siden"]], ["årsak", ["fordi", "ettersom", "på grunn av", "årsaken er", "grunnet"]], ["følge", ["derfor", "dermed", "følgelig", "slik at", "resultatet er"]], ["tid", ["deretter", "etterpå", "senere", "til slutt", "før"]], ["eksempel", ["for eksempel", "blant annet", "slik som", "et eksempel er", "eksempelvis"]]];
const REFK = [   // tekst med uthevet ord, hva det viser til, feil, forklaring
  ["Aasen samlet dialektord i mange år. **Dette arbeidet** ga ham grunnlaget for landsmålet.", "innsamlingen av dialektord", ["landsmålet", "dialektene i dag", "årene"], "«Dette arbeidet» peker bakover på det han gjorde: samlet dialektord."],
  ["Kommunen la ned skolen og solgte bygget. **Det siste** vakte mest sinne.", "at bygget ble solgt", ["at skolen ble lagt ned", "kommunen", "begge deler"], "«Det siste» peker på det som ble nevnt sist, altså salget."],
  ["Novellen har en taus far og en pratsom sønn. **Den første** viser følelser gjennom handling.", "faren", ["sønnen", "novellen", "leseren"], "«Den første» viser til den som ble nevnt først."],
  ["Diktet mangler rim og fast rytme. **Slike dikt** kalles frie vers.", "dikt uten rim og fast rytme", ["alle dikt", "dikt med rim", "korte dikt"], "«Slike» viser til egenskapene som nettopp er nevnt."],
  ["Holberg skrev komedier og essayer. **Sistnevnte** er mindre kjent i dag.", "essayene", ["komediene", "Holberg", "begge sjangrene"], "«Sistnevnte» er det siste i rekken: essayene."],
  ["Mange unge blander norsk og engelsk. **Fenomenet** kalles kodeveksling.", "at man blander to språk", ["at unge er mange", "engelsk", "norsk"], "«Fenomenet» samler opp hele setningen foran."],
  ["Taleren innrømmer en feil. Mange ville skjult den. **Hun** vinner likevel tillit.", "taleren", ["feilen", "mange", "tilhøreren"], "«Hun» viser tilbake til personen i første setning."],
  ["Isen smelter raskere enn før. **Utviklingen** bekymrer forskerne.", "at isen smelter raskere", ["forskerne", "isen i seg selv", "været"], "«Utviklingen» er et samleord for det første setning beskriver."]
];
const REKT = [
  ["Norsk har tatt imot lånord i over tusen år.", "De første kom med kirken og var latinske eller greske.", "Senere brakte hansakjøpmennene med seg nedertyske ord.", "I dag er det engelsk som setter størst spor.", "Lånordene forteller altså hvem vi har hatt kontakt med."],
  ["Mange tror at lange tekster er vanskeligst å skrive.", "Det er ofte omvendt.", "I en kort tekst må nemlig hvert ord forsvare plassen sin.", "Derfor bruker noen forfattere måneder på en novelle.", "Resultatet kan leses på ti minutter."],
  ["Et klasserom har alltid mange språk.", "Noen av dem hører vi, for eksempel dialekter og morsmål.", "Andre er lettere å overse.", "Tegnspråk og kroppsspråk er to av dem.", "En lærer som ser dem alle, får flere med seg."],
  ["I 1885 vedtok Stortinget at landsmålet skulle likestilles.", "Vedtaket endret likevel ikke skolen over natta.", "Først i 1892 kunne skolene velge hovedmål.", "Deretter spredte landsmålet seg raskt på Vestlandet.", "Slik ble et vedtak på papiret til et språk i bruk."]
];
ferd({
  id: "s12-tekstbinding", fag: "skriving", trinn: 12, kap: "Stil og sammenheng", navn: "Disposisjon og tekstbinding", ikon: "🧵", om: "Bindeord, pekeord og avsnitt som henger sammen.",
  forklar: () => [
    { t: "En tekst er ikke bare setninger på rad. **Tekstbinding** er trådene mellom dem. Leseren skal hele tida vite: *Hva har dette med det forrige å gjøre?*", f: F.svg(340, 90, [0, 1, 2].map(i => A.inn(boks(6 + i * 116, 22, 96, 44, "setning " + (i + 1), FL[i], 15), .2 + i * .4)).join("") + A.tegn(`<path d="M102 44q10-22 20 0M218 44q10-22 20 0" fill="none" stroke="${fv("rod")}" stroke-width="5" stroke-linecap="round"/>`, 1.6)) },
    { t: "**Bindeord** sier hvilken sammenheng det er:", f: tab([["Sammenheng", "Bindeord"], ...BO.map(([a, l]) => [a, l.slice(0, 3).join(", ")])]) },
    { t: "**Pekeord** viser tilbake: *dette, slike, den første, sistnevnte, fenomenet*. Et samleord som «utviklingen» kan løfte en hel setning videre.", f: ark([["Først", "Isen smelter raskere enn før.", "bla"], ["Så", "**Utviklingen** bekymrer forskerne.", "gronn"]]) },
    "**Triks:** Begynn setningen med det leseren alt vet, og avslutt med det nye. Neste setning kan så starte med det som nettopp var nytt.",
    "**Vanlig feil:** å strø bindeord på en tekst som ikke henger sammen. Skriver du «derfor», må det faktisk være en følge."
  ],
  oppgave(n, r) {
    const hb = "Prøv ordet i en setning: «Det regnet. ____ gikk vi ut.»";
    const sort = (k, m) => { const l = r.trekk(BO, k), t = l.flatMap((x, i) => r.trekk(x[1], m).map(o => [stor(o), i])); return { type: "sorter", sp: "Hvilken sammenheng viser bindeordet?", kurver: l.map(x => stor(x[0])), ting: t, hint: hb, losning: { t: "Bindeordene gruppert:", f: ark(l.map((x, i) => [stor(x[0]), t.filter(y => y[1] === i).map(y => y[0].toLowerCase()).join(", ")])) } }; };
    if (n === 1) return sort(3, 2);
    if (n === 2) return riktigF(r, BIND.concat(SMLF), { sp: "Velg ordet som binder setningene riktig sammen.", hint: "Tillegg, motsetning, årsak eller følge?" });
    if (n === 3) { const x = r.av(REFK); return { type: "valg", sp: "Hva viser det uthevede uttrykket til?", fig: sitat(x[0]), svar: x[1], feil: x[2], hint: "Se på setningen foran.", losning: { t: x[3], f: ark([["", x[0], "bla"], ["Viser til", x[1], "gronn"]]) } }; }
    if (n === 4 && r.sjanse(.6)) return r.sjanse(.5) ? sort(4, 2) : (x => ({ type: "valg", sp: "Hva viser det uthevede uttrykket til?", fig: sitat(x[0]), svar: x[1], feil: x[2], hint: "Se på setningen foran.", losning: { t: x[3], f: ark([["Viser til", x[1], "gronn"]]) } }))(r.av(REFK));
    const l = r.av(REKT); return { type: "rekke", sp: "Sett setningene i rekkefølge, så avsnittet henger sammen.", svar: l, hint: "Finn setningen som kan stå først uten å vise tilbake til noe.", losning: { t: "Bindeord og pekeord viser rekkefølgen:", f: ark(l.map(x => ["", x])) } };
  },
  rask: r => { const x = r.av(BO), o = r.av(x[1]); return { q: o, svar: x[0], feil: r.trekk(BO.filter(y => y !== x).map(y => y[0]), 3) }; }
});

/* ---------- Nynorsk stil ---------- */
const NNORD = [["frihet", "fridom"], ["kjærlighet", "kjærleik"], ["virkelighet", "røyndom"], ["forskjell", "skilnad"], ["ensomhet", "einsemd"], ["sannhet", "sanning"], ["betydning", "tyding"], ["beskrive", "skildre"], ["begynnelse", "byrjing"], ["følelse", "kjensle"], ["erfaring", "røynsle"], ["bevegelse", "rørsle"], ["undersøkelse", "undersøking"], ["forskning", "forsking"], ["anbefale", "tilrå"], ["sikkerhet", "tryggleik"], ["vitenskap", "vitskap"], ["øyeblikk", "augeblink"], ["løsning", "løysing"], ["nødvendig", "naudsynt"], ["forståelse", "forståing"], ["fortelling", "forteljing"], ["mulighet", "høve"], ["oppmerksom", "merksam"], ["svakhet", "veikskap"], ["drøm", "draum"], ["urettferdighet", "urettferd"], ["hemmelighet", "løyndom"], ["samtidig", "samstundes"], ["fremtid", "framtid"], ["hukommelse", "minne"]];
const NNSTIL = [   // tung, god, hva som ble bedre
  ["Det blei føreteke ei undersøking av vatnet.", "Dei undersøkte vatnet.", "Verbet gjør jobben alene. «Føreta ei undersøking» er bare «undersøkje» pakket inn."],
  ["Elevane har moglegheit til å velje sjølve.", "Elevane kan velje sjølve.", "«Har moglegheit til å» er det samme som «kan»."],
  ["Venens bil stod midt i vegen.", "Bilen til venen stod midt i vegen.", "Nynorsk unngår helst s-genitiv og bruker «til»."],
  ["Boka vart lesen av mange.", "Mange las boka.", "Aktiv form er kortere og viser hvem som gjør noe."],
  ["Ho gav uttrykk for bekymring over saka.", "Saka uroa henne.", "Ett verb kan erstatte hele uttrykket."],
  ["Etter avslutninga av møtet gjekk vi heim.", "Då møtet var slutt, gjekk vi heim.", "En leddsetning med verb flyter bedre enn et substantiv på -ing."],
  ["Det skjedde ein auke i talet på søkjarar.", "Fleire søkte enn før.", "Verbet «søkte» sier det samme med færre ord."],
  ["Han kom med ein påstand om at brua var utrygg.", "Han påstod at brua var utrygg.", "«Kome med ein påstand» er «påstå»."],
  ["Gjennomføringa av turen skjedde i mai.", "Vi gjekk turen i mai.", "Her får setningen både en person og et tydelig verb."],
  ["Det er behov for ei forbetring av vegen.", "Vegen må bli betre.", "«Må bli betre» er kortere og klarere."],
  ["Kommunens planar er kjende.", "Planane til kommunen er kjende.", "Bruk «til» i stedet for s-genitiv."],
  ["Brevet vart skrive av far min.", "Far min skreiv brevet.", "Aktiv form setter personen først."]
];
ferd({
  id: "s12-nynorsk-stil", fag: "skriving", trinn: 12, kap: "Stil og sammenheng", navn: "God nynorsk stil", ikon: "🌾", om: "Verb framfor substantiv, og ord som klinger nynorsk.",
  forklar: () => [
    { t: "Nynorsk bygger på talemål. Derfor lyder god nynorsk som noe en person kunne ha *sagt*: korte setninger og **mange verb**.", f: ark([["Tungt", NNSTIL[0][0], "rod"], ["Lett", NNSTIL[0][1], "gronn"]]) },
    { t: "**Fire grep:** 1) Bruk verb i stedet for substantiv på -ing. 2) Skriv aktivt: Hvem gjør hva? 3) Bytt s-genitiv med *til*. 4) Velg nynorske ord.", f: ark([["Substantiv → verb", "Han kom med ein påstand → *han påstod*"], ["Passiv → aktiv", "Boka vart lesen av mange → *mange las boka*"], ["Genitiv → til", "Kommunens planar → *planane til kommunen*"]]) },
    { t: "Mange bokmålsord som slutter på *else* eller *het*, har egne nynorske slektninger:", f: tab([["Bokmål", "Nynorsk"], ["kjærlighet", "kjærleik"], ["frihet", "fridom"], ["ensomhet", "einsemd"], ["følelse", "kjensle"]]) },
    "**Triks:** Finner du ikke ordet, skriv om setningen med et verb. I stedet for «Hans ensomhet var stor» kan du skrive *Han kjende seg åleine*.",
    "**Vanlig feil:** å skrive bokmål og bare bytte ut *jeg* og *ikke*. Setningsbygningen må også bli nynorsk."
  ],
  oppgave(n, r) {
    const x = r.av(NNSTIL), l = r.trekk(NNORD, 5), hint = "Let etter setningen med færrest substantiv og et tydelig verb.";
    if (n === 1 || n === 3 && r.sjanse(.35)) return { type: "par", sp: "Koble bokmålsordet til et godt nynorsk ord.", par: l, hint: "-het blir ofte -leik, -dom eller -semd.", losning: { t: "Slik hører de sammen:", f: tab([["Bokmål", "Nynorsk"], ...l]) } };
    if (n === 2) return { type: "valg", sp: "Hvilken setning har best nynorsk stil?", svar: x[1], feil: [x[0], ...r.trekk(NNSTIL.filter(y => y !== x), 1).map(y => y[0])], hint, losning: { t: x[2], f: ark([["Tungt", x[0], "rod"], ["Lett", x[1], "gronn"]]) } };
    if (n === 3) return { type: "tekst", sp: `Skriv et godt nynorsk ord for **${l[0][0]}**. Ordet begynner på **${l[0][1].slice(0, 2)}-**.`, svar: [l[0][1], ...({ "øyeblikk": ["augneblink", "augeblikk", "augneblikk"], "samtidig": ["samtidig"], "nødvendig": ["naudsynleg"], "svakhet": ["veikleik"], "anbefale": ["tilråde"], "forskjell": ["skilje"] }[l[0][0]] || [])], hint: `Ordet har ${l[0][1].length} bokstaver.`, losning: { t: `**${l[0][0]}** heter **${l[0][1]}** på nynorsk.`, f: F.brikker([l[0][0], "→", l[0][1]], { s: 22 }) } };
    if (n === 4) return r.sjanse(.5) ? (p => ({ type: "par", sp: "Koble den tunge setningen til den lette.", par: p.map(y => [y[0], y[1]]), hint: "Innholdet skal være det samme.", losning: { t: "Slik blir setningene lettere:", f: ark(p.map(y => [y[0], y[1], "gronn"])) } }))(r.trekk(NNSTIL, 4)) : { type: "sorter", sp: "Er setningen verbal og lett, eller tung og substantivisk?", kurver: ["Lett", "Tung"], ting: r.trekk(NNSTIL, 6).map((y, i) => i % 2 ? [y[1], 0] : [y[0], 1]), hint, losning: "De tunge setningene har passiv, s-genitiv eller substantiv på *-ing* der et verb ville gjort jobben. De lette har en tydelig person og et tydelig verb." };
    return { type: "valg", sp: "Hva gjør denne omskrivingen bedre?", fig: ark([["Før", x[0], "rod"], ["Etter", x[1], "gronn"]], { p: .2 }), les: `Hva gjør denne omskrivingen bedre? Før: ${x[0]} Etter: ${x[1]}`, svar: x[2], feil: r.trekk(NNSTIL.filter(y => y !== x && !(/ktiv form/.test(y[2]) && /ktiv form/.test(x[2])) && !(/ktiv form/.test(y[2]) && /blei|vart|^Gjennomføringa/.test(x[0])) && !(/genitiv/.test(y[2]) && /genitiv/.test(x[2])) && /«|genitiv|ktiv|leddsetning/.test(y[2]) && !/^(Ett verb|Verbet|Bruk «til»)/.test(y[2])).map(y => y[2]), 3), hint: "Sammenlign verbene i de to setningene.", losning: { t: x[2], f: ark([["Før", x[0], "rod"], ["Etter", x[1], "gronn"]]) } };
  },
  rask: r => { const x = r.av(NNORD); return { q: "nn. " + x[0], svar: x[1], feil: r.trekk(NNORD.filter(y => y !== x).map(y => y[1]), 3) }; }
});

/* ---------- Omskrive til nynorsk ---------- */
const OMS = [   // bokmål, nynorsk, [feil], forklaring, [andre riktige svar]
  ["Jeg vet ikke hva hun heter.", "Eg veit ikkje kva ho heiter.", ["Eg vet ikkje kva ho heter.", "Eg veit ikkje hva ho heiter.", "Eg veiter ikkje kva hun heiter."], "Husk diftongen i *veit* og *heiter*, og *kva* og *ho*."],
  ["Vi leser to bøker hver uke.", "Vi les to bøker kvar veke.", ["Vi leser to bøker kvar veke.", "Vi les to bøkar kvar veke.", "Vi les to bøker hver veke."], "«Lese» er et sterkt verb uten endelse i presens: *les*.", ["Me les to bøker kvar veke."]],
  ["De kommer hjem i morgen.", "Dei kjem heim i morgon.", ["De kommer heim i morgon.", "Dei kjemer heim i morgon.", "Dei kjem hjem i morgen."], "Presens av «kome» er *kjem*, og «de» heter *dei*."],
  ["Hvorfor skrev du ikke?", "Kvifor skreiv du ikkje?", ["Kvorfor skreiv du ikkje?", "Kvifor skrev du ikkje?", "Kvifor skrivde du ikkje?"], "«Skrive» er sterkt: *skriv – skreiv – har skrive*.", ["Korfor skreiv du ikkje?"]],
  ["Jentene kastet ballene.", "Jentene kasta ballane.", ["Jentane kasta ballane.", "Jentene kasta ballene.", "Jentene kastet ballane."], "*Jente* er hunkjønn (-ene), *ball* er hankjønn (-ane). A-verb får -a i preteritum."],
  ["Husene var gamle, men vinduene var nye.", "Husa var gamle, men vindauga var nye.", ["Husene var gamle, men vindauga var nye.", "Husane var gamle, men vindauga var nye.", "Husa var gamle, men vindaugane var nye."], "Intetkjønn får -a i bestemt form flertall: *husa, vindauga*."],
  ["Hun fant nøkkelen, men han virket ikke.", "Ho fann nøkkelen, men han verka ikkje.", ["Ho fant nøkkelen, men han verka ikkje.", "Ho fann nøkkelen, men han verket ikkje.", "Hun fann nøkkelen, men han verka ikkje."], "«Finne» heter *fann* i preteritum, og «verke» er et a-verb.", ["Ho fann nykelen, men han verka ikkje."]],
  ["Hvor mye koster billettene?", "Kor mykje kostar billettane?", ["Kvar mykje kostar billettane?", "Kor mye kostar billettane?", "Kor mykje koster billettene?"], "«Hvor» i betydningen *i hvilken grad* heter *kor*. «Koste» er et a-verb.", ["Kva kostar billettane?"]],
  ["Dere må gjøre det selv.", "De må gjere det sjølve.", ["Dykk må gjere det sjølve.", "Dere må gjere det sjølve.", "De må gjøre det selv."], "«Dere» som subjekt er *de*. «Sjølv» kan få -e i flertall.", ["De må gjere det sjølv.", "Dokker må gjere det sjølve.", "Dokker må gjere det sjølv."]],
  ["Han har sett filmen to ganger.", "Han har sett filmen to gonger.", ["Han har set filmen to gonger.", "Han har sett filmen to ganger.", "Han har sått filmen to gonger."], "«Gang» heter *gong* på nynorsk: *to gonger* (eller *gongar*). «Se» heter *sjå – såg – har sett*.", ["Han har sett filmen to gongar."]],
  ["Brevene ble sendt i går.", "Breva vart sende i går.", ["Brevene vart sende i går.", "Breva vart sendte i går.", "Brevane vart sende i går."], "«Brev» er intetkjønn: *breva*. Partisippet kan rette seg etter flertallet (*sende*) eller stå ubøyd (*sendt*).", ["Breva vart sendt i går.", "Breva blei sende i går.", "Breva blei sendt i går."]],
  ["Det er kaldere i dag enn i går.", "Det er kaldare i dag enn i går.", ["Det er kaldere i dag enn i går.", "Det er meir kald i dag enn i går.", "Det er kaldar i dag enn i går."], "Komparativ får -are på nynorsk."],
  ["Hun sang en vakker sang.", "Ho song ein vakker song.", ["Ho sang ein vakker song.", "Ho syngde ein vakker song.", "Ho song ei vakker song."], "«Syngje» er sterkt: *syng – song – har sunge*. «Song» er hankjønn.", ["Ho song ein ven song."]],
  ["Jeg tenkte på hvordan det gikk.", "Eg tenkte på korleis det gjekk.", ["Eg tenkte på hvordan det gjekk.", "Eg tenkja på korleis det gjekk.", "Eg tenkte på korleis det gikk."], "«Hvordan» heter *korleis*, og «gå» heter *gjekk* i preteritum."]
];
const OMM = [   // nynorsk med bokmålsfeil i [], forklaring
  ["Eg [skriver] eit brev til bestemor kvar [uke].", "Rett form: *skriv* (sterkt verb) og *veke*."],
  ["Dei kom ikkje heim før [klokken] ti, for bussen var [forsinket].", "Rett form: *klokka* og *forseinka*."],
  ["[Hvorfor] sit du her [alene] i mørket?", "Rett form: *kvifor* og *åleine*."],
  ["Ho kjøpte to bollar og [noe] varmt å drikke.", "Rett form: *noko*."],
  ["[Guttene] kasta [steiner] i vatnet heile dagen.", "Rett form: *gutane* og *steinar*, for begge ordene er hankjønn."],
  ["Eg har aldri [hørt] ein finare song.", "Rett form: *høyrt*."],
  ["Vi såg mange fuglar på [øyen] i sommar.", "Rett form: *øya*, for «øy» er hunkjønn på nynorsk."],
  ["Kan du seie meg [hva] som skjer mellom [dere]?", "Rett form: *kva* og *dykk*, objektsformen av «de»."],
  ["Han [drikker] kaffi og [leser] avisa kvar morgon.", "Rett form: *drikk* og *les*, for begge er sterke verb."],
  ["[Jeg] synest at forteljinga er [vanskelig] å forstå.", "Rett form: *eg* og *vanskeleg*."],
  ["Husa ved sjøen er mykje [dyrere] enn [leilighetene] i byen.", "Rett form: *dyrare* og *leilegheitene*."],
  ["Lærarane gav oss [mye] meir tid enn vi hadde venta.", "Rett form: *mykje*."]
];
ferd({
  id: "s12-omskrive", fag: "skriving", trinn: 12, kap: "Stil og sammenheng", navn: "Skrive om til nynorsk", ikon: "🔁", om: "Fra bokmål til nynorsk, setning for setning.",
  forklar: () => [
    { t: "Når du skriver om til nynorsk, går du gjennom setningen i **fire runder**. Da slipper du å tenke på alt samtidig.", f: ark([["1 Småord", "jeg, ikke, hva, de → eg, ikkje, kva, dei"], ["2 Verb", "Sterkt eller svakt? leser → les, kastet → kasta"], ["3 Substantiv", "Hvilket kjønn? husene → husa, guttene → gutane"], ["4 Adjektiv", "vanskelig → vanskeleg, kaldere → kaldare"]]) },
    { t: "Et eksempel, runde for runde:", f: ark([["Bokmål", OMS[4][0], "graa"], ["Verb", "Jentene **kasta** ballene.", "bla"], ["Substantiv", "Jentene kasta **ballane**.", "gronn"]], { p: 1 }) },
    { t: "**Partisippet av sterke verb** retter seg etter subjektet når det står etter *vere*, *verte* eller *bli*. For svake verb er det valgfritt: *breva vart sende* eller *sendt*.", f: ark([["Hunkjønn", "Boka vart **skriven**."], ["Intetkjønn", "Brevet vart **skrive**."], ["Flertall", "Breva vart **skrivne**."]]) },
    "**Triks:** Slå opp ordet på *ordbokene.no*, og velg nynorsk. Se etter bøyningstabellen: Den viser både kjønn og verbtype.",
    "**Vanlig feil:** å tro at alle verb får -r. *Eg skriv, du les, ho kjem, vi syng.*"
  ],
  oppgave(n, r) {
    const x = r.av(OMS), hint = "Gå gjennom småord, verb, substantiv og adjektiv.", los = { t: x[3], f: ark([["Bokmål", x[0], "graa"], ["Nynorsk", x[1], "gronn"]]) };
    if (n === 1) return { type: "valg", sp: "Hvilken setning er riktig nynorsk?", fig: sitat("Bokmål: " + x[0]), svar: x[1], feil: x[2], hint, losning: los };
    if (n === 2) { const s = x[1].replace(/[.?]$/, "").split(" "), e = [...new Set(x[2].flatMap(f => f.replace(/[.?]$/, "").split(" ")).filter(o => !s.includes(o)))]; return { type: "bygg", sp: `Bygg setningen på nynorsk: «${x[0]}»`, svar: s, ekstra: r.trekk(e, 2), skille: " ", hint: "To av bitene er feil form. Finn dem først.", losning: los }; }
    if (n === 3 || n === 4 && r.sjanse(.3)) { const [t, h] = r.av(OMM); return { type: "merk", sp: "Trykk på ordene som ikke er riktig nynorsk.", tekst: t, hint: `Det er ${tallord((t.match(/\[/g) || []).length)} av dem.`, losning: { t: h, f: ark([["", t.replace(/\[([^\]]+)\]/g, "{rod:$1}"), "bla"]]) } }; }
    if (n === 4) return riktigF(r, NFYLL, { sp: "Velg riktig nynorskform.", hint });
    return { type: "tekst", sp: `Skriv om til nynorsk: «${x[0]}»`, svar: [x[1], ...(x[4] || [])], start: "", hint, losning: los };
  }
});

fri("s12-fri", 12, "Skriv selv: artikler og nynorsk", "Avsnitt til fagartikkel, litterær tolkning og nynorsk.", [
  { t: "Nå skriver du avsnitt som kunne stått i en artikkel. Velg **én** hovedtanke, og la hver setning gjøre en jobb.", f: ark([["Temasetning", "Hva er poenget?"], ["Belegg", "Hvor ser vi det?"], ["Forklaring", "Hvordan støtter det poenget?"], ["Bro", "Hva fører dette videre til?"]]) },
  "Eksemplet etterpå er **ett** mulig svar. Se etter ett grep du kan låne, og prøv igjen."
], [
  ["Skriv en ingress og en temasetning til en fagartikkel om lånord i norsk.", ["Ingressen er på to eller tre setninger", "Leseren får vite hva artikkelen handler om", "Temasetningen har én hovedtanke"], "*Vi betaler, jobber og strømmer, og ingen av ordene er opprinnelig norske. Denne artikkelen viser hvor lånordene kommer fra, og hva de forteller om oss.*\n\nLånordene følger ofte makt og handel. Da hansakjøpmennene slo seg ned i Bergen, fulgte det med ord for varene og håndverket deres. Slik fikk vi for eksempel «snekker» og «skredder», og de er blitt så norske at få tenker på dem som lån i dag."],
  ["Skriv et avsnitt på **nynorsk** om et sted du liker. Bruk minst tre sterke verb i presens.", ["Jeg bruker eg, ikkje og dei der det passer", "De sterke verbene har ingen endelse i presens", "Jeg skriver aktivt, med tydelige verb"], "Når eg kjem til hytta, søv resten av dalen framleis. Eg set sekken frå meg på trappa og ser utover vatnet. Det ligg heilt stille, og ei svane sym forbi utan ein lyd. Så tek eg fram boka og les til sola når bordet. Ingen ringjer, og ingen spør kva eg gjer. Eg veit ikkje om det finst ein betre stad å vere åleine."],
  ["Sammenlign de to strofene i et avsnitt. Bruk minst to bindeord.", ["Jeg nevner både en likhet og en forskjell", "Jeg siterer fra begge", "Jeg sier hva forskjellen betyr"], "Begge strofene skildrer havet om natta, men de gir det hver sin rolle. I den første «vugger» havet båten, og verbet gjør det til en omsorgsfull mor. I den andre er havet derimot «en dør uten håndtak». Bildet er kaldt og stengt, og mennesket står utenfor. Mens den første strofen gir trygghet, etterlater den andre en følelse av maktesløshet. Forskjellen viser at naturen ikke har noen fast mening i seg selv. Det er jeget som fyller havet med trøst eller med frykt.", 60, "A: Havet vugger båten min / og synger meg i søvn.\n\nB: Natt. Havet er / en dør uten håndtak."],
  ["Skriv en tese om novellen i utdraget, og underbygg den med belegg.", ["Tesen er en tolkning, ikke et referat", "Jeg viser til minst én detalj", "Jeg forklarer hvordan detaljen støtter tesen"], "Novellen viser at omsorg kan ligge i det som ikke blir sagt. Faren svarer ikke på spørsmålet om jobben. I stedet legger han det siste kjøttstykket over på sønnens tallerken. Handlingen er liten, men den forteller at det er knapt med mat, og at han velger å gi. Tausheten er altså ikke kulde. Den er hans måte å beskytte på. Også ordet «Spis» støtter en slik tolkning. Det høres ut som en ordre, men gjør det samme som et kjærtegn.", 60, "«Fikk du jobben?» spurte gutten. Faren tygget lenge. Så løftet han det siste kjøttstykket over på guttens tallerken. «Spis», sa han."],
  ["Skriv om teksten til nynorsk.", ["Jeg har gått gjennom småord, verb, substantiv og adjektiv", "Jeg har brukt aktivt språk", "Jeg har slått opp det jeg var usikker på"], "I går gjekk eg til skulen utan jakke. Det var kaldare enn eg trudde, men eg sa ingenting. Venene mine lo av meg. «Kvifor frys du?» spurde dei. Eg svarte at eg ikkje fraus, enda eg skalv.", 35, "I går gikk jeg til skolen uten jakke. Det var kaldere enn jeg trodde, men jeg sa ingenting. Vennene mine lo av meg. «Hvorfor fryser du?» spurte de. Jeg svarte at jeg ikke frøs, selv om jeg skalv."],
  ["Forklar i et avsnitt hvordan Aasen og Knudsen ville løse språkspørsmålet på 1800-tallet.", ["Jeg forklarer begge løsningene", "Jeg bruker fagbegreper, for eksempel landsmål eller dannet dagligtale", "Jeg viser en likhet eller en forskjell med bindeord"], "Både Aasen og Knudsen ville bort fra det danske skriftspråket, men de valgte ulike veier. Aasen samlet dialektformer og bygde landsmålet på det han mente var felles for dem. Knudsen ville derimot endre dansken gradvis, slik at skriften nærmet seg den dannede dagligtalen i byene. Den ene løsningen krevde et brudd, den andre tålmodighet. At vi i dag har både nynorsk og bokmål, viser at begge fikk gjennomslag."]
]);
}
