/* Stjernereisen: samfunnsfag, 2. trinn, første del (kart, folk i Norge, du og jeg). Resten ligger i samfunn-2b.js. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-2.js. */
{
/* ---------- Hjelpere (de samme øverst i samfunn-2b.js) ---------- */
const del = s => s.split("|").map(x => x.trim()), linjer = s => s.trim().split("\n").map(x => x.trim()).filter(Boolean);
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
// Utsnitt av en liste som er ordnet fra lett til vanskelig, så hver grad får sin del
const vindu = (l, n, b = .55) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(5, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
// Trekker en av flere slags oppgaver: [[vekt, () => oppgave], …]
const velg = (r, l) => { let t = r.tall() * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) < 0) return f(); return l[l.length - 1][1](); };
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
const bi = (e, t) => { const f = String(e)[0] === "<" ? e : em(e); return t ? { f, t } : { f }; };
const rad = l => `<div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap">${l.map(x => `<div style="flex:0 1 auto;min-width:64px;max-width:150px;text-align:center">${x}</div>`).join("")}</div>`;
const fig = e => !e ? undefined : e[0] === "<" ? e : rad(e.split(" ").map(x => em(x, 70)));
// Kort med bilde og ord på rad, med piler mellom: [["🐱", "katt"], "→", ["🏠", "hus"]]
const kort = (l, { d = .1, p = .55, s = 20 } = {}) => {
  let x = 6, ut = ""; const to = l.some(k => typeof k !== "string" && bryt(k[1] || "", 11).length > 1), H = l.some(k => typeof k !== "string" && k[1]) ? to ? 136 : 114 : 84;
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 14, 58, k, { s: 30, f: "graa" }), d + i * p); x += 32; return; }
    const [e, o = ""] = k, ord = bryt(o, 11), w = Math.max(84, Math.max(...ord.map(q => q.length)) * s * .64 + 18);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${H}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (e[0] === "<" ? e.replace(/<svg viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg viewBox="${v}" x="${rd(x + w / 2 - 38)}" y="8" width="76" height="72">`) : `<text x="${rd(x + w / 2)}" y="62" font-size="46" text-anchor="middle">${e}</text>`) + ord.map((q, j) => q ? F.tx(x + w / 2, 102 + j * 23, q, { s }) : "").join(""), d + i * p); x += w + 10;
  });
  return F.svg(x, H + 10, ut, { maks: Math.min(560, x * 1.15) });
};
// Spørsmål, ett på hver linje: spørsmål ; svar ; galt|galt|galt ; løsning ; hint ; bilde. Flere riktige svar skrives svar|svar.
const spm = s => linjer(s).map(l => { const [sp, svar, feil, los, hint, e] = l.split(";").map(x => x.trim()); return { sp, svar: del(svar), feil: del(feil), los, hint, e }; });
const still = (q, n, r, hint) => ({ ...(q.svar.length > 1 ? { type: "flervalg", riktige: q.svar, feil: r.trekk(q.feil, 3) } : { type: "valg", svar: q.svar[0], feil: r.trekk(q.feil, n < 3 ? 2 : 3) }), sp: q.sp + (q.svar.length > 1 ? " Velg alle som passer." : ""), fig: fig(q.e), hint: q.hint || hint, losning: q.los });
// Påstander: «+» stemmer, «-» stemmer ikke. Etter «=» står det som er riktig i stedet.
const paast = s => linjer(s).map(l => { const [t, los] = l.slice(1).split("=").map(x => x.trim()); return { ok: l[0] === "+", t, los }; });
const stemmer = (l, n, r, sp = "Stemmer det, eller stemmer det ikke?") => { const ja = r.trekk(l.filter(x => x.ok), r.hel(1, 2) + (n > 3)), nei = r.trekk(l.filter(x => !x.ok), n < 3 ? 2 : r.hel(2, 3)); return { type: "sorter", sp, kurver: ["👍 Stemmer", "👎 Stemmer ikke"], ting: r.bland([...ja.map(x => [x.t, 0]), ...nei.map(x => [x.t, 1])]), hint: "Les én setning om gangen. Er du helt sikker på den?", losning: `${ja.map(x => "👍 " + x.t).join("\n")}\n${nei.map(x => "👎 " + x.los).join("\n")}` }; };
// Ting som skal i to eller tre kurver. l er én liste per kurv.
const sort = (sp, kurver, l, n, r, hint, los) => { const m = Math.min(3, 2 + (n > 2)), v = l.map((q, i) => r.trekk(q, i || r.sjanse(.5) ? m : m - 1)); return { type: "sorter", sp, kurver, ting: r.bland(v.flatMap((q, i) => q.map(x => [x, i]))), hint, losning: (los ? los + "\n" : "") + v.map((q, i) => `**${kurver[i]}:** ${q.join(" · ")}`).join("\n") }; };
const NAVN = ["Mia", "Ali", "Emma", "Noah", "Sara", "Jonas", "Amina", "Lukas", "Ella", "Omar", "Ingrid", "Mateo", "Leah", "Elias", "Zofia", "Isak"];
// Et enkelt søylediagram: hvem er størst, hvor mange, hvor mange flere. Tallene er alltid ulike.
const lesSoyler = (r, n, navn, sp, alle, farger) => { const m = n < 4 ? 3 : 4, l = r.trekk(navn, m), t = r.trekk(Array.from({ length: n < 3 ? 6 : 9 }, (_, i) => i + 1), m), d = l.map((x, i) => [x, t[i], farger && farger[i]]), f = F.soyler(d, { h: 200 }), s = d.slice().sort((a, b) => b[1] - a[1]), k = r.hel(0, n < 3 ? 1 : 3), alt = d.map(x => `${x[0]}: ${x[1]}`).join(", ") + ".";
  if (k === 0) { const mest = r.sjanse(.6), v = mest ? s[0] : s[m - 1]; return { type: "valg", sp: `${sp} ${mest ? "Hva er det **flest** av?" : "Hva er det **færrest** av?"}`, fig: f, valg: l, svar: v[0], hint: mest ? "Finn den høyeste søyla." : "Finn den laveste søyla.", losning: `${alt} ${mest ? "Flest" : "Færrest"}: **${v[0]}**.` }; }
  if (k === 1) { const v = r.av(d); return { type: "tall", sp: `${sp} Hvor mange er det her: **${v[0].toLowerCase()}**?`, fig: f, svar: v[1], hint: "Finn toppen av søyla. Se bort til tallet på siden.", losning: `Søyla går opp til **${v[1]}**.` }; }
  if (k === 2) { const [a, b] = r.trekk(d, 2).sort((x, y) => y[1] - x[1]); return { type: "tall", sp: `${sp} Hvor mange **flere** er det av ${a[0].toLowerCase()} enn av ${b[0].toLowerCase()}?`, fig: f, svar: a[1] - b[1], hint: "Les av begge søylene. Trekk det minste fra det største.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]}**.` }; }
  const sum = t.reduce((a, b) => a + b, 0); return { type: "tall", sp: `${sp} ${alle}`, fig: f, svar: sum, hint: "Legg sammen tallene fra alle søylene.", losning: `${t.join(" + ")} = **${sum}**.` }; };
/* ---------- Gode spørsmål ---------- */
// Samme spørsmål kan starte med mange ord. Svaret viser hvilket som ble brukt.
const SPORRE = linjer(`bor i det gule huset?=Hvem:Familien Lund
bygde båten?=Hvem:Morfar
er med på bildet?=Hvem:Klassen til mamma
kjører bussen?=Hvem:Amir
ligger i kofferten?=Hva:Gamle brev
sto på bordet?=Hva:En kaffekvern
lekte dere med?=Hva:Baller og dukker
spiste dere på skolen?=Hva:Brødskiver og melk
barn gikk i klassen?=Hvor mange:32 barn
hus er det i gata?=Hvor mange:12 hus
søsken hadde oldefar?=Hvor mange:Seks søsken
reiste familien?=Når:I juli|Hvor:Til Bergen|Hvordan:Med tog|Hvorfor:Fordi de skulle besøke onkel
stoppet bussen?=Når:Klokka ni om morgenen|Hvor:Ved brua|Hvorfor:Fordi et tre lå i veien
tok de bildet?=Når:I 1960|Hvor:Foran butikken|Hvordan:Med et gammelt kamera
kom bestemor til Norge?=Når:I 1975|Hvordan:Med båt|Hvorfor:Fordi hun fikk jobb her
ble skolen bygd?=Når:For hundre år siden|Hvor:Ved siden av den gamle kirken|Hvorfor:Fordi barna skulle lære mer
flyttet naboen?=Når:I januar|Hvor:Til en øy|Hvorfor:Fordi hun savnet havet
lager dere plakaten?=Når:På fredag|Hvor:I klasserommet|Hvordan:Med tusj, lim og mange bilder|Hvorfor:Fordi vi har funnet ut noe
varmet de huset?=Når:Om høsten og vinteren|Hvordan:De fyrte med ved|Hvorfor:Fordi det var kaldt
lagde oldemor smør?=Når:Hver lørdag|Hvordan:Hun ristet fløten lenge|Hvorfor:Fordi hun skulle bake`).flatMap(l => { const [q, s] = l.split("="), a = s.split("|").map(x => { const i = x.indexOf(":"); return [x.slice(0, i), x.slice(i + 1)]; }); return a.map(([o, sv]) => ({ o, q, sv, andre: a.filter(x => x[0] !== o) })); });
const SPOM = { Hvem: "en eller flere personer", Hva: "en ting eller noe man gjør", Hvor: "et sted", "Når": "en tid", Hvordan: "måten noe blir gjort på", Hvorfor: "en grunn, og starter ofte med «fordi»", "Hvor mange": "et antall" };
const JANEI = del("Likte du skolen?|Er huset gammelt?|Har du en hund?|Bor du i en by?|Er det langt til skolen?|Var det kaldt inne?|Hadde dere TV?|Er brua ny?|Spiste du matpakke?|Kunne du svømme?|Var læreren streng?|Har du søsken?");
const APNE = del("Hva lekte dere med?|Hvordan var skolen din?|Hvorfor flyttet dere?|Hva gjør du på jobben?|Hvordan feiret dere jul?|Hva likte du best å gjøre?|Hvorfor ble brua bygd?|Hvordan lagde dere mat?|Hva drømte du om å bli?|Hvordan kom du deg til skolen?|Hva gjorde dere om sommeren?|Hvorfor ble du bonde?");
const KILDESPM = spm(`Når går bussen?;Busstabellen;En kokebok|En vekt|En ball;I en busstabell står alle tidene bussen går.;;🚌
Blir det regn i morgen?;Værmeldingen;Et gammelt brev|En ordbok|En saks;Værmeldingen sier hvordan været trolig blir.;;🌧️
Hvordan lekte barn da bestemor var liten?;Å spørre bestemor;Å spørre en baby|Å se på klokka|Å se på et kart;Bestemor var der selv. Hun husker det og kan fortelle.;Hvem har opplevd det?;👵
Hvor ligger Bergen?;Et kart over Norge;En kalender|En ordbok|En matoppskrift;Et kart viser hvor stedene ligger.;;🗺️
Hva betyr ordet «kvern»?;En ordbok;Et kart|Et termometer|En klokke;I en ordbok står det hva ord betyr.;;📖
Hvor mange i klassen har søsken?;Å spørre alle i klassen;Å spørre en på bussen|Å lese om et annet land|Å se på et kart;De i klassen vet det best selv. Så kan du telle svarene.;Hvem vet svaret?;🧒
Hvordan så gata ut for femti år siden?;Et gammelt bilde av gata;Et nytt bilde av gata|En værmelding|En tegning av en by på månen;Et gammelt bilde viser hvordan det så ut da.;Du trenger noe som er fra den gangen.;📷
Hva gjør en brannkonstabel på jobben?;Å spørre en på brannstasjonen;Å spørre en som selger is|Å se på et kart|Å telle røde biler;Den som har jobben, vet mest om den.;Hvem gjør dette hver dag?;🚒
Hvilke dyr bor i bekken?;Å gå ut og se i bekken;Å se i en gammel koffert|Å spørre bussjåføren|Å lese en avis om fotball;Noen ganger er det best å gå ut og se selv.;Kan du finne ut av det med egne øyne?;🐸
Hvilke land ligger ved siden av Norge?;Et kart over Norden;Et kart over skolen|Et kart over en park|Et kart over månen;Da må kartet vise både Norge og landene rundt.;Alle svarene er kart. Hvilket er stort nok?;🗺️
Hvor gammel er den gamle kirken?;Skiltet ved kirken;Skiltet ved butikken|En bok om fisk|En som er ny i bygda;Ved gamle bygninger står det ofte et skilt som forteller om dem.;;⛪
Hvor mange biler kjører forbi skolen på ti minutter?;Å stå trygt og telle dem;Å gjette et stort tall|Å spørre hva bilene koster|Å se på et kart;Dette kan du telle selv, sammen med en voksen.;Kan du finne ut av det selv?;🚗
Hva spiste folk til middag for hundre år siden?;En gammel kokebok;En ny meny fra kafeen|Et busskart|En bok om dinosaurer;En kokebok fra den tida viser hva folk lagde.;Finn noe som er fra den tida.;🍲
Hvordan er det å flytte til et nytt land?;Å snakke med en som har flyttet;Å telle flyene på himmelen|Å se på et flagg|Å måle hvor stort landet er;En som har gjort det, kan fortelle hvordan det kjentes.;Hvem har kjent på det selv?;🧳
Er det sant, det du så i en film på nettet?;Å sjekke flere steder;Å se filmen en gang til|Å spørre en som ikke har sett den|Å tro på den fordi den er morsom;Sier flere gode kilder det samme, kan du stole mer på det.;Er det nok med ett sted?;🎬`);
const VITE = linjer(`hvordan oldefar kom seg til skolen;Hvordan kom du deg til skolen?;Hvor gammel er du nå?|Hva het læreren din?|Likte du å regne?
hva barn lekte før;Hva lekte dere med?;Hvor lå huset deres?|Hadde du lue på?|Når sto du opp?
hvorfor brua ble bygd;Hvorfor trengte folk brua?;Hvilken farge har brua?|Synes du brua er fin?|Hvor mange går over brua?
hvem som bodde i huset før;Hvem bodde her før dere?;Hvor mange vinduer har huset?|Er taket nytt?|Når spiser dere middag?
hva klassen vil gjøre i friminuttet;Hva har du lyst til å gjøre?;Hva spiste du i dag?|Hvor er ballen nå?|Når er friminuttet slutt?
hvordan naboen baker brød;Hvordan gjør du når du baker?;Er brødet ditt godt?|Når åpner butikken?|Hvor kjøpte du ovnen?
hvor i verden klassen har familie;Hvor bor familien din?;Hva heter familien din?|Er familien din stor?|Når kommer tanta di?
hvordan det er å være bonde;Hva gjør du på en vanlig dag?;Hvor kjøpte du støvlene?|Drikker du melk?|Hva heter hunden din?
hvorfor noen sykler til jobben;Hvorfor velger du sykkelen?;Hvilken farge har sykkelen?|Når fikk du sykkelen?|Hvor står sykkelen din?
hvordan de lagde mat uten strøm;Hvordan ble maten varm?;Hvem vasket opp etter maten?|Var maten god?|Når spiste dere?
hvordan butikken var før;Hva kunne dere kjøpe der?;Hvor ligger butikken nå?|Liker du å handle?|Hvem er foran deg i køen?
hva som er vanskelig når man er ny i klassen;Hva var vanskelig den første dagen?;Hvilken dag er det i dag?|Hva heter skolen?|Hvor mange elever er dere i klassen nå?`).map(l => { const [m, s, f] = l.split(";"); return { m, s, f: del(f) }; });
const BEDRE = linjer(`Likte du skolen?;Hva likte du best på skolen?;Var skolen din fin?|Gikk du på skole?
Var det gøy å leke ute?;Hva gjorde dere når dere lekte ute?;Var det kaldt å leke ute?|Lekte du ofte ute?
Er jobben din vanskelig?;Hva er vanskelig med jobben din?;Er jobben din viktig?|Har du en vanskelig jobb?
Var huset kaldt?;Hvordan holdt dere varmen i huset?;Var huset gammelt og kaldt?|Hadde dere et kaldt hus?
Var reisen lang?;Hvordan var den lange reisen?;Var det en veldig lang reise?|Reiste dere langt?
Liker du byen?;Hvorfor bor du i byen?;Er byen fin, synes du?|Bor du i byen nå?
Hadde dere fest?;Hvordan feiret dere?;Var det fest hos dere?|Var festen fin?
Savner du landet du kom fra?;Hva savner du fra landet du kom fra?;Er det langt til landet du kom fra?|Savner du det mye?
Var maten god?;Hva spiste dere til vanlig?;Var maten din god nok?|Spiste dere god mat?
Er det gøy å være bonde?;Hva er det beste med å være bonde?;Er det fint å være bonde?|Vil du alltid være bonde?`).map(l => { const [a, b, f] = l.split(";"); return { a, b, f: del(f) }; });
const UNDERSOK = linjer(`Ali lurer på hva barn lekte før.|Han skriver tre spørsmål om det.|Han stiller spørsmålene til oldemor.|Han skriver ned det hun svarer.|Han forteller klassen hva han fant ut.
Emma lurer på hvem som har bodd i huset.|Hun bestemmer seg for å spørre naboen.|Hun banker på hos naboen med pappa.|Naboen forteller om dem som bodde der før.|Emma skriver om svaret i boka si.
Klassen lurer på hvilken frukt flest liker.|De lager et skjema med fire frukter.|De spør alle på 2. trinn.|De teller strekene i skjemaet.|De henger opp en plakat med svaret.
Omar lurer på hvor bestemor vokste opp.|Han ringer og spør henne.|Han får vite hva stedet heter.|Han finner stedet på kartet.|Han viser familien hvor det er.
Leah lurer på hva den gamle tingen på loftet er.|Hun tar et bilde av tingen.|Hun viser bildet på museet.|De forklarer at det er en kaffekvern.|Hun lager en lapp der det står «kaffekvern».
Gruppa lurer på hvor det er mest søppel.|De lager et kart over skolegården.|De går ut med kartet.|De setter kryss der de finner søppel.|De viser rektor hvor det er flest kryss.`).map(del);
const SPBYGG = linjer(`Når|ble|skolen|bygd?
Hvordan|var|skolen|før?
Hva|spiste|dere|til middag?
Hvem|bygde|den store|brua?
Hvor|lå|den gamle|butikken?
Hvorfor|flyttet|familien|hit?
Hva|lekte|barna|med?
Hvordan|lagde|oldefar|ost?
Hvor mange|barn|gikk|på skolen?
Hvordan|kom|varene|til butikken?
Hvorfor|er|havet|viktig|for oss?
Hvem|bestemmer|i kommunen|vår?`).map(del);
const spKort = o => F.ark(`${o.o} ${o.q}\n\n${o.sv}.`, { tittel: "Spørsmål og svar", farge: "bla" });
ferdighet({
  id: "sf2-sporre", fag: "samfunn", trinn: 2, kap: "Spør og finn veien", navn: "Gode spørsmål", ikon: "❓", om: "Lær å spørre så du får vite det du lurer på.",
  forklar: () => [
    { t: "Lurer du på noe? Da er du alt en **forsker**! Mye av det vi lærer, starter med et spørsmål.", f: kort([["🤔", "lure"], "→", ["❓", "spørre"], "→", ["💡", "finne ut"]]) },
    { t: "Spørreordet bestemmer hva slags svar du får. **Hvem** gir en person. **Hvor** gir et sted. **Når** gir en tid.", f: kort([["🧑", "hvem"], ["📍", "hvor"], ["⏰", "når"]]) },
    { t: "**Hvordan** gir svar om måten. **Hvorfor** gir svar om grunnen. De to er ekstra gode, for da må den andre fortelle!", f: F.chat([["Du", "Hvorfor flyttet dere hit?"], ["Bestefar", "Fordi jeg fikk jobb på båten. Det skal jeg fortelle om!"]]) },
    { t: "Pass på: Noen spørsmål gir bare **ja** eller **nei**. «Var det gøy?» Ja. Og så ble det stille.", f: F.chat([["Du", "Var det gøy på skolen før?"], ["Oldemor", "Ja."], ["Du", "Hva lekte dere i friminuttet?"], ["Oldemor", "Vi hoppet paradis, og noen spilte ball …"]]) },
    { t: "Så må du vite hvor du finner svaret. Et kart viser **steder**. En som var der, kan **fortelle**. Og noen ganger kan du **telle selv**.", f: kort([["🗺️", "kart"], ["👵", "spørre"], ["📖", "lese"], ["👀", "se selv"]]) }
  ],
  oppgave(n, r) {
    const ord = () => { const o = r.av(n < 3 ? SPORRE.slice(0, 32) : SPORRE), feil = r.trekk(Object.keys(SPOM).filter(x => x !== o.o && !(o.o === "Hvor mange" && x === "Hvor")), n < 3 ? 2 : 3); return { type: "valg", sp: `Svaret er «${o.sv}». Hvilket ord mangler? «___ ${o.q}»`, svar: o.o, feil, hint: "Se på svaret. Er det en person, et sted, en tid eller en grunn?", losning: { t: `**${o.o}** ${o.q} Svaret er ${SPOM[o.o]}.`, f: spKort(o) } }; };
    const sva = () => { const o = r.av(SPORRE.filter(x => x.andre.length > 1)); return { type: "valg", sp: `Hvilket svar passer til spørsmålet «${o.o} ${o.q}»`, svar: o.sv, feil: o.andre.map(x => x[1]), hint: `Se på spørreordet. **${o.o}** spør om ${SPOM[o.o].split(",")[0]}.`, losning: `**${o.o}** spør om ${SPOM[o.o]}. Derfor passer «${o.sv}».` }; };
    const jn = () => sort("Hvilke spørsmål gir bare ja eller nei? Og hvilke får folk til å fortelle?", ["👍 Bare ja eller nei", "💬 Må fortelle"], [JANEI, APNE], n, r, "Prøv å svare selv. Går det an å svare bare «ja»?", "Spørsmål som starter med hva, hvordan og hvorfor, får folk til å fortelle.");
    const kil = () => { const q = r.av(vindu(KILDESPM, n - 1 || 1, .7)); return { ...still(q, n, r, "Hvor finnes svaret? I ei bok, på et kart, hos en person eller ute?"), sp: `Du lurer på: «${q.sp}» Hva hjelper deg best?` }; };
    const vit = () => { const q = r.av(VITE); return { type: "valg", sp: `Du vil finne ut ${q.m}. Hva spør du om?`, svar: q.s, feil: r.trekk(q.f, n < 4 ? 2 : 3), hint: "Tenk deg svaret du får. Hjelper det deg?", losning: `«${q.s}» gir deg svar på ${q.m}. De andre spørsmålene handler om noe annet.` }; };
    const bed = () => { const q = r.av(BEDRE); return { type: "valg", sp: `«${q.a}» gir bare ja eller nei. Hvordan kan du spørre for å få vite mer?`, svar: q.b, feil: q.f, hint: "Start med hva, hvordan eller hvorfor.", losning: { t: `På «${q.b}» går det ikke an å svare bare ja. Da må den andre fortelle.`, f: F.chat([["Du", q.b], ["Svar", "Å, nå skal du høre …"]]) } }; };
    const byg = () => { const b = r.av(SPBYGG); return { type: "bygg", sp: "Lag spørsmålet. Trykk på ordene i riktig rekkefølge.", svar: b, skille: " ", hint: "Spørreordet kommer først, og biten med spørsmålstegn kommer sist.", losning: `**${b.join(" ")}**` }; };
    const rek = () => { const u = r.av(UNDERSOK); return { type: "rekke", sp: "Slik finner vi ut noe. Hva skjer først, og hva skjer til slutt?", svar: n < 4 ? u.slice(0, 4) : u, hint: "Alt starter med at noen lurer på noe.", losning: u.join("\n") }; };
    const fle = () => { const q = r.trekk(VITE, 3), g = q[0]; return { type: "par", sp: "Hvilket spørsmål hører til det du vil finne ut?", par: q.map(x => [stor1(x.m), x.s]), hint: "Se etter ord som handler om det samme.", losning: q.map(x => `${stor1(x.m)}: **${x.s}**`).join("\n") }; };
    return velg(r, n === 1 ? [[5, ord], [2, sva], [2, jn]] : n === 2 ? [[3, ord], [2, sva], [2, jn], [2, byg], [2, kil]] : n === 3 ? [[2, ord], [2, jn], [2, byg], [3, kil], [1.5, rek]] : n === 4 ? [[3, kil], [3, vit], [2, rek], [2, bed], [1, sva]] : [[3, vit], [3, bed], [3, fle], [2, rek], [2, jn]]);
  },
  rask: r => { const o = r.av(SPORRE.filter(x => x.sv.length < 22)); return { q: o.sv, svar: o.o, feil: r.trekk(Object.keys(SPOM).filter(x => x !== o.o && !(o.o === "Hvor mange" && /^H(va|vem)$/.test(x))), 3) }; }
});

/* ---------- Himmelretninger og kartsymboler ---------- */
const RETN = { nord: [0, -1, "N"], "øst": [1, 0, "Ø"], "sør": [0, 1, "S"], vest: [-1, 0, "V"] }, RN = Object.keys(RETN), MOTR = { nord: "sør", "sør": "nord", "øst": "vest", vest: "øst" };
// Kompassrosen. skjul: retningen som får spørsmålstegn, vis: bokstavene som er med, snu: grader kartet er snudd, pil: retningen som lyser
const rose = ({ skjul, vis = "NØSV", snu = 0, pil, s = 190 } = {}) => {
  const c = 100, tx = RN.map(k => { const [x, y, b] = RETN[k], v = snu * Math.PI / 180, X = x * 80 * Math.cos(v) - y * 80 * Math.sin(v), Y = x * 80 * Math.sin(v) + y * 80 * Math.cos(v), t = k === skjul ? "?" : vis.includes(b) ? b : ""; return t ? A.inn(F.tx(c + X, c + Y + 9, t, { s: 26, f: t === "?" ? "lilla" : k === "nord" ? "rod" : "ink", v: 800 }), .3 + RN.indexOf(k) * .4) : ""; }).join("");
  const sp = (v, f) => `<path d="M100 40L110 90L100 100L90 90z" transform="rotate(${v} 100 100)" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"/>`;
  return F.svg(200, 200, `<circle cx="100" cy="100" r="60" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="3"/>` + `<g transform="rotate(${snu} 100 100)">${RN.map((k, i) => sp(i * 90, pil === k ? "gul" : k === "nord" ? "rod" : "papir")).join("")}</g><circle cx="100" cy="100" r="6" fill="${FARGE.ink}"/>` + tx, { maks: s });
};
// Et kart med ruter: 5 x 5, y = 0 er øverst. gaa: ruta der en tur starter og stegene, vist som en pil
const BYSTED = [["huset", "🏠"], ["skolen", "🏫"], ["kirken", "⛪"], ["butikken", "🏪"], ["sykehuset", "🏥"], ["biblioteket", "📚"], ["ballbanen", "⚽"], ["gården", "🐄"], ["teltplassen", "⛺"], ["fontenen", "⛲"], ["borgen", "🏰"], ["skogen", "🌲"], ["badeplassen", "🏖️"], ["busstoppet", "🚏"]];
const bykart = (st, { ros = "NØSV", sti, merk = [] } = {}) => {
  const c = 58, X = i => 12 + i * c, Y = i => 12 + i * c; let ut = `<rect x="12" y="12" width="${5 * c}" height="${5 * c}" rx="10" fill="#dff0c8" stroke="${FARGE.ink}" stroke-width="3"/>`;
  for (let i = 1; i < 5; i++) ut += `<path d="M${X(i)} 12v${5 * c}M12 ${Y(i)}h${5 * c}" stroke="#7fa35c" stroke-width="1.5" stroke-dasharray="4 5"/>`;
  merk.forEach(([x, y]) => { ut += `<rect x="${X(x) + 3}" y="${Y(y) + 3}" width="${c - 6}" height="${c - 6}" rx="8" fill="#ffd23f" stroke="#1d1a2f" stroke-width="2"/>`; });
  st.forEach(s => { ut += `<text x="${X(s.x) + c / 2}" y="${Y(s.y) + 42}" font-size="34" text-anchor="middle">${s.e}</text>`; });
  if (sti) { const p = [[sti.x, sti.y]]; sti.steg.forEach(([k, m]) => { const [a, b] = p[p.length - 1]; p.push([a + RETN[k][0] * m, b + RETN[k][1] * m]); }); for (let i = 1; i < p.length; i++) ut += A.vis(F.linje(X(p[i - 1][0]) + c / 2, Y(p[i - 1][1]) + c / 2, X(p[i][0]) + c / 2, Y(p[i][1]) + c / 2, { f: "rod", b: 4, pil: i === p.length - 1 }), .4 + i * .5); }
  if (ros) ut += `<g transform="translate(352 60)"><path d="M0 -26L8 0L0 26L-8 0z" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><path d="M0 -26L8 0H-8z" fill="${FARGE.rod}" stroke="#1d1a2f" stroke-width="2"/><path d="M-24 0H24" stroke="${FARGE.ink}" stroke-width="2.5"/></g>` + (ros.includes("N") ? F.tx(352, 28, "N", { s: 18, f: "rod" }) : "") + (ros.includes("S") ? F.tx(352, 103, "S", { s: 16 }) : "") + (ros.includes("Ø") ? F.tx(385, 66, "Ø", { s: 16 }) : "") + (ros.includes("V") ? F.tx(318, 66, "V", { s: 16 }) : "");
  return F.svg(398, 5 * c + 24, ut, { alt: "Kart med ruter: " + st.map(s => s.n).join(", "), maks: 420 });
};
// Seks steder, der det bare er ett sted rett nord, øst, sør og vest for det i midten
const byen = r => { const n = r.trekk(BYSTED, 7), mx = r.hel(1, 3), my = r.hel(1, 3), l = [{ x: mx, y: my }, { x: mx, y: r.hel(0, my - 1) }, { x: r.hel(mx + 1, 4), y: my }, { x: mx, y: r.hel(my + 1, 4) }, { x: r.hel(0, mx - 1), y: my }]; for (let v = 0; l.length < 7 && v < 60; v++) { const p = { x: r.hel(0, 4), y: r.hel(0, 4) }; if (p.x !== mx && p.y !== my && !l.some(q => q.x === p.x && q.y === p.y)) l.push(p); } return l.map((p, i) => ({ ...p, n: n[i][0], e: n[i][1] })); };
const ruter = m => m === 1 ? "1 rute" : m + " ruter", stegTekst = l => l.map(([k, m]) => `${ruter(m)} mot ${k}`).join(", og så ");
// Tegnene på kartet, i en rute på 70 x 50
const KTEGN = { vann: ["Vann", `<path d="M10 26q4-18 24-16t26 12q2 18-20 20T10 26z" fill="#5ab0ff" stroke="#1c6fd1" stroke-width="2"/>`], skog: ["Skog", `<rect x="8" y="6" width="54" height="38" rx="12" fill="#8fd07a"/><path d="M22 34l8-18 8 18zM36 34l7-15 7 15z" fill="#2f8f46"/>`], hus: ["Hus", `<rect x="26" y="16" width="18" height="18" fill="#1d1a2f"/>`], vei: ["Vei", `<path d="M4 34Q30 34 36 24T66 14" fill="none" stroke="#1d1a2f" stroke-width="10"/><path d="M4 34Q30 34 36 24T66 14" fill="none" stroke="#ffb03a" stroke-width="6"/>`], sti: ["Sti", `<path d="M5 34Q24 36 34 25T65 14" fill="none" stroke="#1d1a2f" stroke-width="3" stroke-dasharray="7 5"/>`], bru: ["Bru", `<path d="M35 2V48" stroke="#5ab0ff" stroke-width="16"/><path d="M10 25H60" stroke="#ffb03a" stroke-width="8"/><path d="M20 17q4 4 4 4h22l4-4M20 33q4-4 4-4h22l4 4" fill="none" stroke="#1d1a2f" stroke-width="2.6"/>`], tog: ["Jernbane", `<path d="M4 25H66" stroke="#1d1a2f" stroke-width="3"/><path d="M12 17v16M23 17v16M34 17v16M45 17v16M56 17v16" stroke="#1d1a2f" stroke-width="3"/>`], kirke: ["Kirke", `<circle cx="35" cy="34" r="9" fill="#1d1a2f"/><path d="M35 25V6M28 12h14" stroke="#1d1a2f" stroke-width="3.5"/>`], telt: ["Teltplass", `<path d="M16 40L35 10L54 40z" fill="#fff" stroke="#1d1a2f" stroke-width="3"/><path d="M29 40l6-14 6 14z" fill="#1d1a2f"/>`], topp: ["Fjelltopp", `<path d="M20 40L35 12L50 40z" fill="#a56a3a" stroke="#1d1a2f" stroke-width="2"/>`], aker: ["Åker", `<rect x="10" y="8" width="50" height="34" fill="#ffe27a" stroke="#c9a227" stroke-width="2"/><path d="M20 8v34M30 8v34M40 8v34M50 8v34" stroke="#c9a227" stroke-width="2"/>`], park: ["Parkering", `<rect x="18" y="8" width="34" height="34" rx="6" fill="#2f6fe0"/><text x="35" y="34" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">P</text>`] }, KT = Object.keys(KTEGN);
const tegnB = (k, s = 110) => F.svg(70, 50, `<rect width="70" height="50" rx="6" fill="#f4f1dc"/>` + KTEGN[k][1], { maks: s });
// Tegnforklaringen: hvert tegn med navnet ved siden av. skjul: den som får spørsmålstegn
const forklaring = (l, skjul) => F.svg(330, Math.ceil(l.length / 2) * 58 + 34, F.tx(165, 20, "Tegnforklaring", { s: 17 }) + l.map((k, i) => { const x = 6 + (i % 2) * 164, y = 30 + Math.floor(i / 2) * 58; return A.vis(`<g transform="translate(${x} ${y})"><rect width="70" height="50" rx="6" fill="#f4f1dc" stroke="${FARGE.ink}" stroke-width="1.5"/>${KTEGN[k][1]}</g>` + F.tx(x + 78, y + 32, k === skjul ? "?" : KTEGN[k][0], { s: 17, a: "start", f: k === skjul ? "rod" : "ink" }), .1 + i * .12); }).join(""), { maks: 400 });
// Et lite turkart: elva deler kartet i vest og øst. vest og øst er lister med tegn
const TPL = [[6, 8], [78, 8], [6, 66], [78, 66], [6, 124], [78, 124]];
const turkart = ({ vest, ost, plass }) => F.svg(360, 214, `<rect x="2" y="2" width="318" height="190" rx="10" fill="#f4f1dc" stroke="${FARGE.ink}" stroke-width="3"/><path d="M166 4Q150 50 164 96T160 190" fill="none" stroke="#5ab0ff" stroke-width="14"/>` + [[vest, 0], [ost, 172]].map(([l, x0], s) => l.map((k, i) => { const [x, y] = TPL[plass[s][i]]; return `<g transform="translate(${x0 + x} ${y + 4})">${KTEGN[k][1]}</g>`; }).join("")).join("") + `<g transform="translate(341 40)"><path d="M0 -20L6 0L0 20L-6 0z" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><path d="M0 -20L6 0H-6z" fill="${FARGE.rod}" stroke="#1d1a2f" stroke-width="2"/></g>` + F.tx(341, 16, "N", { s: 16, f: "rod" }) + F.tx(162, 209, "elva", { s: 14, f: "bla" }), { alt: "Et turkart med en elv i midten", maks: 440 });
const SOLA = spm(`Det er tidlig morgen, og sola står opp. Hvilken vei er det?;Mot øst;Mot vest|Mot nord;Sola står opp i **øst**.;Hvor starter sola turen sin?;🌅
Det er kveld i mars, og sola går ned. Hvilken vei er det?;Mot vest;Mot øst|Mot nord;Sola går ned i **vest**.;Sola står opp i øst. Hvor går den ned?;🌇
Det er midt på dagen i Norge. Hvor på himmelen er sola?;I sør;I nord|I vest;Midt på dagen står sola i **sør** hos oss.;Den er halvveis fra øst til vest.;☀️
Hva hjelper deg å finne nord når du er ute i skogen?;Et kompass;En klokke som har stoppet|En lommelykt;Nåla i et kompass peker mot **nord**.;Det har en nål som svinger rundt.;🧭 🌲
Hvilken vei peker nåla i et kompass?;Mot nord;Mot der du skal|Mot sola;Den røde enden av nåla peker mot **nord**, uansett hvor du skal.;Den peker alltid samme vei.;🧭
Hva er oftest øverst på et kart?;Nord;Sør|Der du bor;På de fleste kart er **nord** øverst.;Tenk på kartet over Norge.;🗺️
Hva kaller vi forklaringen av tegnene på et kart?;Tegnforklaring;Tegneserie|Værmelding;I **tegnforklaringen** står det hva fargene og tegnene betyr.;Den forklarer tegnene.;🗺️
Hvorfor har kart tegn i stedet for bilder av alt?;Fordi det blir plass til mer;Fordi ingen kan tegne|Fordi alt ser likt ut;Tegnene er små og enkle. Da får kartet plass til mye.;Se hvor lite kartet er, og hvor stor verden er.;🗺️
Hvordan ser kartet ting?;Rett ovenfra, som en fugl;Fra siden, som et bilde|Nedenfra, som en muldvarp;Et kart viser stedet **rett ovenfra**.;Tenk deg at du flyr.;🐦 🗺️`);
const HJEM = linjer("Mia går mot V fra huset til skolen.|Ali sykler mot V til butikken.|Oldefar rodde mot V for å fiske.|Emma går på ski mot V til hytta.|Bussen kjører mot V til byen.|En fugl flyr mot V til reiret sitt.|Noah løper mot V til ballbanen.|Familien går mot V til toppen av fjellet.".replace(/\|/g, "\n"));
ferdighet({
  id: "sf2-himmel", fag: "samfunn", trinn: 2, kap: "Spør og finn veien", navn: "Himmelretninger og karttegn", ikon: "🧭", om: "Finn nord, sør, øst og vest, og les tegnene på kartet.",
  forklar: () => [
    { t: "Det finnes fire **himmelretninger**: nord, øst, sør og vest. På et kart er **nord** nesten alltid øverst.", f: rose() },
    { t: "Huskeregel: Gå rundt som klokka, og si «**N**å **ø**ver **s**må **v**enner». Nord, øst, sør, vest!", f: F.brikker(["Nord", "Øst", "Sør", "Vest"], { farger: ["rod", "gronn", "bla", "oransje"], s: 26 }) },
    { t: "Sola hjelper deg også. Den står opp i **øst**. Midt på dagen står den i **sør**. Så går den ned i **vest**.", f: F.svg(320, 150, `<path d="M20 126H300" stroke="${FARGE.ink}" stroke-width="3"/>` + A.tegn(`<path d="M40 118Q160 -40 280 118" fill="none" stroke="${FARGE.oransje}" stroke-width="3"/>`, .2, 2) + [[40, 116, "øst"], [160, 40, "sør"], [280, 116, "vest"]].map(([x, y, t], i) => A.inn(`<circle cx="${x}" cy="${y}" r="15" fill="${FARGE.gul}" stroke="#1d1a2f" stroke-width="2.5"/>`, .3 + i * .9) + A.vis(F.tx(x, i === 1 ? 80 : 146, t, { s: 18 }), .5 + i * .9)).join(""), { maks: 420 }) },
    { t: "Se på kartet. Gå fra huset, **1 rute mot øst** og så **2 ruter mot nord**. Da kommer du til skolen!", f: bykart([{ x: 1, y: 3, n: "huset", e: "🏠" }, { x: 2, y: 1, n: "skolen", e: "🏫" }, { x: 4, y: 3, n: "butikken", e: "🏪" }, { x: 0, y: 0, n: "kirken", e: "⛪" }], { sti: { x: 1, y: 3, steg: [["øst", 1], ["nord", 2]] } }) },
    { t: "Kartet er lite, så alt får små **tegn**. Blått er vann. En liten firkant er et hus. Se alltid i **tegnforklaringen**!", f: forklaring(["vann", "skog", "hus", "vei", "sti", "bru"]) },
    { t: "Pass på: Går du mot **nord** til skolen, må du gå mot **sør** for å komme hjem igjen. Hjemveien er alltid motsatt.", f: kort([["🏠", "hjem"], "⬆️", ["🏫", "skole"], "⬇️", ["🏠", "hjem"]]) }
  ],
  oppgave(n, r) {
    const ros = () => { const k = r.av(RN), snu = n < 4 ? 0 : r.av([90, 180, 270]), v = n === 1 ? RN.filter(x => x !== k).map(x => RETN[x][2]).join("") : "N"; if (k === "nord" && n > 1) return ros(); return { type: "valg", sp: snu ? "Kartet er snudd! Nord er ikke øverst nå. Hvilken retning skal stå der det er spørsmålstegn?" : "Hvilken himmelretning mangler?", fig: rose({ skjul: k, vis: v, snu }), valg: RN.map(stor1), svar: stor1(k), hint: "Start på nord, og gå rundt som klokka: Nå øver små venner.", losning: { t: `Rundt som klokka: nord, øst, sør, vest. Der står **${k}**.`, f: rose({ snu, pil: k }) } }; };
    const hva = () => { const b = byen(r), k = r.av(RN), i = RN.indexOf(k) + 1, m = b[0]; return { type: "valg", sp: `Hva ligger rett **${k}** for ${m.n}?`, fig: bykart(b, { ros: n === 1 ? "NØSV" : "N", merk: [[m.x, m.y]] }), svar: bi(b[i].e, stor1(b[i].n)), feil: r.trekk(b.filter((x, j) => j && j !== i && (n > 1 || j < 5)), n < 3 ? 2 : 3).map(x => bi(x.e, stor1(x.n))), hint: `Finn ${m.n} i den gule ruta. ${k === "nord" ? "Nord er oppover." : k === "sør" ? "Sør er nedover." : k === "øst" ? "Øst er mot høyre." : "Vest er mot venstre."}`, losning: { t: `${stor1(b[i].n)} ligger rett **${k}** for ${m.n}.`, f: bykart(b, { merk: [[m.x, m.y], [b[i].x, b[i].y]] }) } }; };
    const vei = () => { const b = byen(r), k = r.av(RN), i = RN.indexOf(k) + 1, snu = r.sjanse(.5), [a, c] = snu ? [b[i], b[0]] : [b[0], b[i]], s = snu ? MOTR[k] : k, m = Math.abs(a.x - c.x) + Math.abs(a.y - c.y); return { type: "valg", sp: `Du står ved ${a.n} og skal til ${c.n}. Hvilken vei går du?`, fig: bykart(b, { ros: n < 3 ? "NØSV" : "N" }), valg: RN.map(x => "Mot " + x), svar: "Mot " + s, hint: `Sett fingeren på ${a.n}. Dra den til ${c.n}. Gikk fingeren opp, ned eller til siden?`, losning: { t: `Fra ${a.n} til ${c.n} går du mot **${s}**.`, f: bykart(b, { sti: { x: a.x, y: a.y, steg: [[s, m]] } }) } }; };
    const tur = rute => { for (let v = 0; v < 80; v++) { const b = byen(r), [a, c] = r.trekk(b, 2), dx = c.x - a.x, dy = c.y - a.y; if (!dx || !dy) continue; const s1 = [dx > 0 ? "øst" : "vest", Math.abs(dx)], s2 = [dy > 0 ? "sør" : "nord", Math.abs(dy)], steg = r.bland([s1, s2]), lf = { t: `${stor1(stegTekst(steg))}. Da kommer du til **${c.n}**.`, f: bykart(b, { sti: { x: a.x, y: a.y, steg } }) };
      if (!rute) return { type: "valg", sp: `Start ved ${a.n}. Gå ${stegTekst(steg)}. Hvor er du nå?`, fig: bykart(b, { ros: "N" }), svar: bi(c.e, stor1(c.n)), feil: r.trekk(b.filter(x => x !== a && x !== c), 3).map(x => bi(x.e, stor1(x.n))), hint: "Bruk fingeren. Flytt den én rute om gangen.", losning: lf };
      const u = l => stor1(stegTekst(l)), sv = u(steg), f = [...new Set([u(steg.map(([k, m]) => [k === s1[0] ? MOTR[k] : k, m])), u(steg.map(([k, m]) => [k === s2[0] ? MOTR[k] : k, m])), u(steg.map(([k, m]) => [MOTR[k], m]))])]; return { type: "valg", sp: `Hvordan går du fra ${a.n} til ${c.n}?`, fig: bykart(b, { ros: "N" }), svar: sv, feil: f, hint: "Prøv hver forklaring med fingeren på kartet.", losning: lf }; } return hva(); };
    const hjem = () => { const k = r.av(RN), s = r.av(HJEM).replace("V", k); return { type: "valg", sp: `${s} Hvilken vei er det hjem igjen?`, valg: RN.map(x => "Mot " + x), svar: "Mot " + MOTR[k], hint: "Hjemveien er rett motsatt.", hvis: { ["Mot " + k]: `Mot ${k} var veien dit. Hjemveien er motsatt.` }, losning: { t: `Motsatt av ${k} er **${MOTR[k]}**.`, f: rose({ pil: MOTR[k] }) } }; };
    const tegn = () => { const l = r.trekk(KT, 6), k = l[0]; if (n < 3) return { type: "valg", sp: "Se i tegnforklaringen. Hva betyr tegnet?", fig: `<div style="display:grid;gap:14px;justify-items:center;width:100%">${tegnB(k, 130)}${forklaring(r.bland(l))}</div>`, svar: KTEGN[k][0], feil: r.trekk(l.slice(1), 2).map(x => KTEGN[x][0]), hint: "Finn det samme tegnet nedenfor.", losning: { t: `Tegnet betyr **${KTEGN[k][0].toLowerCase()}**.`, f: tegnB(k) } }; const p = l.slice(0, 4); return { type: "par", sp: "Hva betyr tegnene på kartet?", par: p.map(x => [{ f: tegnB(x, 80) }, KTEGN[x][0]]), hint: "Blått er vann. Grønt er skog. En stiplet strek er lett å gå på.", losning: { t: "Slik er det:", f: forklaring(p) } }; };
    // Turkartet: telle, sammenligne og finne hva som er på hver side av elva
    const kart = () => { const a = r.hel(1, 4), b = r.hel(1, 4), sær = r.trekk(["kirke", "telt", "topp", "park", "skog", "aker"], 4), v = [...Array(a).fill("hus"), sær[0], sær[1]].slice(0, 6), o = [...Array(b).fill("hus"), sær[2], sær[3]].slice(0, 6), K = { vest: v, ost: o, plass: [r.trekk([0, 1, 2, 3, 4, 5], 6), r.trekk([0, 1, 2, 3, 4, 5], 6)] }, f = `<div style="display:grid;gap:10px;justify-items:center;width:100%">${turkart(K)}${forklaring(["hus", ...r.bland(sær), "vann"].filter((x, i, l) => l.indexOf(x) === i).slice(0, 6))}</div>`, t = r.hel(0, 3), nv = v.filter(x => x === "hus").length, no = o.filter(x => x === "hus").length;
      const L = `Vest for elva er det ${nv} hus. Øst for elva er det ${no} hus.`;
      if (t === 0) return { type: "tall", sp: "Hvor mange **hus** er det på hele kartet?", fig: f, svar: nv + no, hint: "Se i tegnforklaringen hvordan et hus ser ut. Tell på begge sider av elva.", losning: `${L} ${nv} + ${no} = **${nv + no}**.` };
      if (t === 1) { const ost = r.sjanse(.5); return { type: "tall", sp: `Hvor mange hus er det **${ost ? "øst" : "vest"}** for elva?`, fig: f, svar: ost ? no : nv, hint: "Nord er øverst. Øst er mot høyre, og vest er mot venstre.", losning: L }; }
      const k = r.av(sær), ost = o.includes(k); if (t === 2) return { type: "valg", sp: `Se på kartet. Hvor ligger dette: **${KTEGN[k][0].toLowerCase()}**?`, fig: f, valg: ["Øst for elva", "Vest for elva", "Midt i elva"], svar: ost ? "Øst for elva" : "Vest for elva", hint: "Finn tegnet i tegnforklaringen først. Let så på kartet.", losning: `Tegnet står ${ost ? "til høyre, altså **øst**" : "til venstre, altså **vest**"} for elva.` };
      const sm = (ost ? o : v).filter(x => x !== "hus" && x !== k)[0], an = (ost ? v : o).filter(x => x !== "hus"); if (!sm || an.length < 2) return { type: "tall", sp: "Hvor mange **hus** er det på hele kartet?", fig: f, svar: nv + no, hint: "Tell på begge sider av elva.", losning: `${L} ${nv} + ${no} = **${nv + no}**.` }; return { type: "valg", sp: `Du står ved dette tegnet: **${KTEGN[k][0].toLowerCase()}**. Hva kommer du til **uten** å krysse elva?`, fig: f, svar: KTEGN[sm][0], feil: an.map(x => KTEGN[x][0]), hint: "Finn stedet. Hva annet ligger på samme side?", losning: `${KTEGN[sm][0]} ligger på samme side av elva. Til de andre må du over elva.` }; };
    const sol = () => still(r.av(n < 3 ? SOLA.slice(0, 6) : SOLA), 2, r, "Tenk på kartet og kompasset.");
    return velg(r, n === 1 ? [[2, ros], [5, hva], [3, tegn]] : n === 2 ? [[3, hva], [3, vei], [2, tegn], [1.5, sol]] : n === 3 ? [[3, vei], [3, () => tur(false)], [1.5, tegn], [2, kart], [1, sol]] : n === 4 ? [[4, () => tur(false)], [2, hjem], [3, kart], [1, ros], [.6, sol]] : [[4, () => tur(true)], [3, () => tur(false)], [3, kart], [1.5, ros], [1, hjem]]);
  },
  rask: r => { if (r.sjanse(.5)) { const k = r.av(RN); return { q: `Motsatt av ${k}`, svar: MOTR[k], feil: r.bland(RN.filter(x => x !== MOTR[k])) }; } const l = r.trekk(KT, 4); return { q: { f: tegnB(l[0], 90) }, svar: KTEGN[l[0]][0], feil: l.slice(1).map(x => KTEGN[x][0]) }; }
});

/* ---------- Norge på kartet ---------- */
const NBY = { Oslo: ["i sør, innerst i en lang fjord", "Hovedstaden i Norge er **Oslo**.", 1], Bergen: ["på Vestlandet, ved havet", "**Bergen** ligger i vest, ved kysten.", 1], Trondheim: ["midt i landet, der Norge blir smalt", "**Trondheim** ligger midt i Norge.", 1], "Tromsø": ["langt nord", "**Tromsø** ligger langt nord i Norge.", 1], Stavanger: ["sørvest i landet", "**Stavanger** ligger i sørvest, sør for Bergen.", 2], Kristiansand: ["nesten helt sør", "**Kristiansand** ligger nesten helt sør i Norge.", 2], "Bodø": ["ved kysten i nord, sør for Tromsø", "**Bodø** ligger i nord, men ikke så langt nord som Tromsø.", 2], Nordkapp: ["helt øverst på kartet", "**Nordkapp** ligger helt nord i Finnmark.", 1], "Ålesund": ["på Vestlandet, mellom Bergen og Trondheim", "**Ålesund** ligger ved kysten, nord for Bergen.", 3], Lillehammer: ["inne i landet, nord for Oslo", "**Lillehammer** ligger inne i landet, langt fra havet.", 3], "Røros": ["inne i landet, sør for Trondheim, nær Sverige", "**Røros** ligger høyt til fjells, sør for Trondheim.", 3], Alta: ["i Finnmark, langt nord", "**Alta** ligger i Finnmark, innerst i en fjord.", 3], Kirkenes: ["langt øst i Finnmark, nær Russland", "**Kirkenes** ligger langt mot øst, nær grensa til Russland.", 3], Karasjok: ["inne i Finnmark, nær Finland", "**Karasjok** ligger inne i Finnmark.", 4], Narvik: ["i nord, mellom Bodø og Tromsø", "**Narvik** ligger mellom Bodø og Tromsø.", 4], Steinkjer: ["i Trøndelag, nord for Trondheim", "**Steinkjer** ligger litt nord for Trondheim.", 4], "Mo i Rana": ["i Nordland, sør for Bodø", "**Mo i Rana** ligger sør for Bodø.", 4], Lindesnes: ["helt nederst på kartet", "**Lindesnes** er det sørligste stedet på fastlandet.", 2] }, NBYER = Object.keys(NBY);
// Steder som ikke ligger for tett til å trykke på. fast er alltid med.
const spredt = (r, fast, l, n, kart = "norge") => { const p = x => kartPunkt(kart, x[1], x[2]), ut = [STED(fast)], B = kartet2(kart); for (const x of r.bland(l.filter(x => x !== fast))) { const s = STED(x), q = p(s); if (ut.length < n && ut.every(u => { const z = p(u); return Math.hypot(z[0] - q[0], z[1] - q[1]) > B / 13; })) ut.push(s); } return r.bland(ut); };
const kartet2 = k => kartUtsnitt(k)[2];
const norge = (l, o = {}) => F.kart("norge", { punkt: l.map(x => Array.isArray(x) ? x : STED(x)), maks: 420, ...o });
const NTUR = linjer(`toget;Oslo;Trondheim;nord
toget;Trondheim;Oslo;sør
toget;Oslo;Bergen;vest
toget;Bergen;Oslo;øst
båten;Stavanger;Bergen;nord
båten;Bergen;Stavanger;sør
bussen;Kautokeino;Alta;nord
bussen;Alta;Kautokeino;sør
bilen;Hamar;Bergen;vest
bilen;Bergen;Hamar;øst
bussen;Haugesund;Stavanger;sør
bussen;Røros;Hamar;sør
bilen;Oslo;Røros;nord
flyet;Trondheim;Kristiansand;sør
toget;Oslo;Hamar;nord`).map(l => l.split(";"));
const NORDEN = { NO: ["Norge", "Norge er det lange landet lengst mot vest, med mange fjorder."], SE: ["Sverige", "Sverige ligger rett øst for Norge."], DK: ["Danmark", "Danmark ligger sør for Norge, på den andre siden av havet."], FI: ["Finland", "Finland ligger øst for Sverige, og grenser til Norge helt i nord."], IS: ["Island", "Island er en øy langt ute i havet, vest for Norge."] };
const NFAKTA = spm(`Hva heter hovedstaden i Norge?;Oslo;Bergen|Trondheim|Tromsø;**Oslo** er hovedstaden. Der ligger Stortinget og Slottet.;Byen ligger innerst i en lang fjord.;🏛️
Hvilken form har Norge på kartet?;Langt og smalt;Helt rundt|Som en firkant|Som en trekant;Norge er et **langt og smalt** land. Det er veldig langt fra sør til nord.;Se på kartet over Norge.;🗺️
Hva kaller vi en lang arm av havet som går inn i landet?;En fjord;En foss|En topp|En myr;En **fjord** er sjø som går langt inn i landet. Norge har veldig mange.;Oslo, Bergen og Trondheim ligger ved slike.;🌊 ⛰️
Hvilket land har den lengste grensa mot Norge?;Sverige;Danmark|Island|Russland;**Sverige** ligger langs nesten hele østsiden av Norge.;Hvem er den nærmeste naboen vår?;🗺️
Hva er det mest av langs kysten av Norge?;Øyer og fjorder;Ørken|Palmer|Vulkaner;Kysten vår er full av **øyer og fjorder**.;Hva ser du på kartet, ved havet?;🏝️ 🌊
Hvilket hav ligger mellom Norge og Danmark i sør?;Skagerrak;Stillehavet|Indiahavet|Middelhavet;**Skagerrak** ligger mellom Norge og Danmark.;Det er ikke et av de store verdenshavene.;⛴️
Hvilket hav ligger mellom Norge og Storbritannia?;Nordsjøen;Stillehavet|Middelhavet|Rødehavet;**Nordsjøen** ligger vest for Sør-Norge.;Navnet har noe med nord å gjøre.;🚢
Hva heter det høyeste fjellet i Norge?;Galdhøpiggen;Preikestolen|Fløyen|Dovrefjell;**Galdhøpiggen** er 2469 meter høyt.;Navnet slutter på «piggen».;⛰️
Hva heter den største innsjøen i Norge?;Mjøsa;Glomma|Nordsjøen|Oslofjorden;**Mjøsa** er den største innsjøen. Hamar, Gjøvik og Lillehammer ligger ved den.;Glomma er ei elv, og Nordsjøen er et hav.;💧
Hva heter den lengste elva i Norge?;Glomma;Mjøsa|Lofoten|Jotunheimen;**Glomma** er den lengste elva. Den renner sørover på Østlandet.;Mjøsa er en innsjø.;🏞️
Hva skjer langt nord i Norge midt på sommeren?;Sola er oppe hele natta;Det er mørkt hele dagen|Sola blir blå|Det er aldri skyer;Vi kaller det **midnattssol**. Om vinteren er det motsatt: Da er sola borte.;Tenk på ordet «midnattssol».;🌞 🌙
Hva kaller vi tida om vinteren da sola ikke kommer opp i nord?;Mørketid;Solfest|Sommertid|Høstferie;I **mørketida** er sola under horisonten hele dagen.;Hvordan er det ute når sola er borte?;🌌
Hva heter øyene langt nord, der det bor isbjørner?;Svalbard;Lofoten|Danmark|Hitra;**Svalbard** er øyer langt nord for fastlandet, og de hører til Norge.;Det er veldig kaldt der.;❄️ 🐻
Hvilket land grenser til Norge helt i nordøst?;Russland;Danmark|Tyskland|Island;Norge har en kort grense mot **Russland** i Finnmark, nær Kirkenes.;Det er et av de største landene i verden.;🗺️
Hva er Norge delt inn i?;Fylker og kommuner;Dager og uker|Verdensdeler|Tårn og murer;Norge har 15 **fylker**. De fleste fylkene har mange **kommuner**.;Du bor selv i en slik.;🗺️
Hvilke land har grense mot Norge på land?;Sverige|Finland|Russland;Danmark|Island|Tyskland;Norge grenser til **Sverige, Finland og Russland**. Til Danmark må du over havet.;Se øst for Norge på kartet.;🗺️
Hvilke land er med i Norden?;Norge|Sverige|Island;Spania|Italia|Polen;**Norden** er Norge, Sverige, Danmark, Finland og Island.;Landene ligger nord i Europa.;🧭`);
ferdighet({
  id: "sf2-norge", fag: "samfunn", trinn: 2, kap: "Spør og finn veien", navn: "Norge på kartet", ikon: "📍", om: "Finn byer, naboland og himmelretninger på kartet over Norge.",
  forklar: () => [
    { t: "Her er **Norge** sett ovenfra. Landet er langt og smalt. Langs hele vestsiden er det hav.", f: F.kart("norden", { farg: { NO: "rod" }, navn: ["NO"], maks: 420 }) },
    { t: "Ved siden av oss ligger nabolandene. **Sverige** og **Finland** ligger i øst. **Danmark** ligger i sør, over havet.", f: F.kart("norden", { farg: { NO: "rod", SE: "gul", FI: "bla", DK: "gronn", IS: "lilla" }, navn: ["NO", "SE", "FI", "DK", "IS"], maks: 420 }) },
    { t: "En prikk på kartet er et sted. Hovedstaden heter **Oslo**. Den ligger i sør. **Tromsø** ligger langt nord.", f: norge(["Oslo", "Bergen", "Trondheim", "Tromsø"]) },
    { t: "Bruk himmelretningene! **Bergen** ligger i vest. Toget fra Bergen til Oslo kjører mot **øst**.", f: norge(["Bergen", "Oslo"], { utsnitt: [57.8, 3.5, 63.8, 14], linje: [{ p: [[60.39, 5.32], [60.7, 7.8], [59.91, 10.75]] }] }) },
    { t: "Pass på: Nord på kartet er **ikke** det samme som høyt oppe. Tromsø ligger helt nede ved havet, men langt mot nord.", f: norge(["Tromsø", "Galdhøpiggen"]) }
  ],
  oppgave(n, r) {
    const finn = () => { const l = NBYER.filter(x => NBY[x][2] <= Math.max(1, n - (n > 4))), b = r.av(l), p = spredt(r, b, l.concat(n < 3 ? ["Kristiansand", "Bodø"] : []), n < 2 ? 3 : n < 4 ? 4 : 5); return { type: "kart", kart: "norge", sp: n < 3 ? `Trykk på **${b}**. Byen ligger ${NBY[b][0]}.`.replace(/Byen (?=.*kartet)/, "Stedet ") : `Trykk på **${b}**.`, punkt: p, svar: b, hint: `Stedet ligger ${NBY[b][0]}.`, losning: { t: NBY[b][1], f: norge(p) } }; };
    const land = () => { const k = r.av(Object.keys(NORDEN)); if (r.sjanse(.55)) return { type: "kart", kart: "norden", sp: `Trykk på **${NORDEN[k][0]}**.`, svar: k, hint: NORDEN[k][1], losning: { t: NORDEN[k][1], f: F.kart("norden", { farg: { [k]: "gronn" }, navn: Object.keys(NORDEN), maks: 420 }) } }; const f = r.trekk(Object.keys(NORDEN).filter(x => x !== k), n < 3 ? 2 : 3); return { type: "valg", sp: "Hvilket land er rødt på kartet?", fig: F.kart("norden", { farg: { [k]: "rod" }, maks: 400 }), svar: NORDEN[k][0], feil: f.map(x => NORDEN[x][0]), hint: "Finn Norge først. Hvilken vei går du fra Norge?", losning: { t: NORDEN[k][1], f: F.kart("norden", { farg: { [k]: "gronn" }, navn: Object.keys(NORDEN), maks: 420 }) } }; };
    const flagg = () => { const k = r.av(Object.keys(NORDEN)), f = r.trekk(Object.keys(NORDEN).filter(x => x !== k), 2 + (n > 2)), T0 = { NO: "Rødt, med et blått kors som har hvit kant.", SE: "Blått, med gult kors.", DK: "Rødt, med hvitt kors.", FI: "Hvitt, med blått kors.", IS: "Blått, med et rødt kors som har hvit kant." }; return { type: "valg", sp: `Hvilket flagg hører til **${NORDEN[k][0]}**?`, svar: { f: F.flagg(k, { b: 110 }) }, feil: f.map(x => ({ f: F.flagg(x, { b: 110 }) })), hint: "Alle flaggene i Norden har et kors. Se på fargene.", losning: { t: `Flagget til ${NORDEN[k][0]}: ${T0[k]}`, f: F.flagg(k, { b: 160 }) } }; };
    const lengst = () => { const nord = r.sjanse(.5), p = spredt(r, r.av(NBYER), NBYER.filter(x => n > 2 || NBY[x][2] < 3), 3 + (n > 3)), s = p.slice().sort((a, b) => b[1] - a[1]); if (s.some((x, i) => i && s[i - 1][1] - x[1] < .5)) return lengst(); const v = nord ? s[0] : s[s.length - 1]; return { type: "valg", sp: `Hvilket sted ligger lengst mot **${nord ? "nord" : "sør"}**?`, fig: norge(p), svar: v[0], feil: p.filter(x => x !== v).map(x => x[0]), hint: nord ? "Nord er øverst på kartet." : "Sør er nederst på kartet.", losning: `Fra nord til sør: ${s.map(x => x[0]).join(", ")}. Lengst mot ${nord ? "nord" : "sør"} ligger **${v[0]}**.` }; };
    const rek = () => { const p = spredt(r, r.av(NBYER), NBYER.filter(x => NBY[x][2] < 4), n < 4 ? 3 : 4), s = p.slice().sort((a, b) => a[1] - b[1]); if (s.some((x, i) => i && x[1] - s[i - 1][1] < .7)) return rek(); const snu = r.sjanse(.5); if (snu) s.reverse(); return { type: "rekke", sp: `Du reiser gjennom Norge fra **${snu ? "nord til sør" : "sør til nord"}**. Hvor kommer du først?`, fig: n < 5 ? norge(p) : undefined, svar: s.map(x => x[0]), hint: snu ? "Start øverst på kartet." : "Start nederst på kartet.", losning: { t: `${s.map(x => x[0]).join(", så ")}.`, f: norge(p) } }; };
    const tur = () => { const [m, a, b, k] = r.av(NTUR), pa = STED(a), pb = STED(b); return { type: "valg", sp: `Vi tar ${m} fra ${a} til ${b}. Hvilken vei går turen mest?`, fig: norge([pa, pb], n < 4 ? { linje: [{ p: [[pa[1], pa[2]], [pb[1], pb[2]]] }] } : {}), valg: RN.map(x => "Mot " + x), svar: "Mot " + k, hint: `Finn ${a} på kartet. Dra fingeren til ${b}.`, hvis: { ["Mot " + MOTR[k]]: `Det er hjemveien, fra ${b} til ${a}.` }, losning: `Fra ${a} til ${b} går turen mest mot **${k}**.` }; };
    const fakta = () => still(r.av(vindu(NFAKTA, n, .6)), n, r, "Se for deg kartet over Norge.");
    const kyst = () => { const K = del("Bergen|Stavanger|Ålesund|Bodø|Tromsø|Kristiansand|Trondheim|Nordkapp"), I = del("Lillehammer|Røros|Karasjok|Kautokeino|Kongsvinger|Kongsberg|Rjukan"); const a = r.trekk(K, 3), b = r.trekk(I, 2 + (n > 4)), p = []; [...a, ...b].forEach(x => { const s = STED(x), q = kartPunkt("norge", s[1], s[2]); if (p.every(u => { const z = kartPunkt("norge", u[1], u[2]); return Math.hypot(z[0] - q[0], z[1] - q[1]) > 32; })) p.push(s); }); const e = p.map(x => [x[0], K.includes(x[0]) ? 0 : 1]); if (e.length < 4 || !e.some(x => x[1])) return kyst(); return { type: "sorter", sp: "Ligger stedet ved sjøen eller inne i landet? Se på kartet.", fig: norge(p), kurver: ["🌊 Ved sjøen", "🌲 Inne i landet"], ting: r.bland(e), hint: "Er prikken nær det blå, eller er det land på alle kanter?", losning: `**Ved sjøen:** ${og(e.filter(x => !x[1]).map(x => x[0]))}. **Inne i landet:** ${og(e.filter(x => x[1]).map(x => x[0]))}.` }; };
    return velg(r, n === 1 ? [[4, finn], [4, land], [2, flagg]] : n === 2 ? [[3, finn], [2, land], [1.5, flagg], [3, lengst], [2, fakta]] : n === 3 ? [[3, finn], [2, lengst], [2, tur], [2, fakta], [1.5, rek], [1, kyst]] : n === 4 ? [[3, finn], [2, rek], [2, tur], [3, fakta], [2, kyst]] : [[3, finn], [3, rek], [2, tur], [3, fakta], [2, kyst]]);
  }
});

/* ---------- Verden ---------- */
const VDEL = { Europa: { p: [50, 16], f: "bla", om: "Europa er verdensdelen vi bor i. Norge ligger helt nord i Europa.", l: "FR ES IT DE PL GB GR SE PT NL AT UA RO IE" }, Asia: { p: [48, 92], f: "gul", om: "Asia er den største verdensdelen, og den der det bor flest mennesker.", l: "CN IN JP TH VN PK IR MN NP PH SA IQ AF KR" }, Afrika: { p: [5, 21], f: "oransje", om: "Afrika er en stor verdensdel med over 50 land, rett sør for Europa.", l: "KE NG MA DZ SO ET GH CD ML MG UG LY SN AO" }, "Nord-Amerika": { p: [46, -100], f: "rod", om: "I Nord-Amerika ligger Canada, USA, Mexico og mange flere land.", l: "US CA MX CU GT HN NI PA" }, "Sør-Amerika": { p: [-12, -58], f: "gronn", om: "I Sør-Amerika ligger regnskogen Amazonas og fjellene Andes.", l: "BR AR PE CL CO VE UY EC PY" }, Oseania: { p: [-25, 134], f: "lilla", om: "Oseania er Australia, New Zealand og tusenvis av øyer i Stillehavet.", l: "AU NZ PG" } }, VD = Object.keys(VDEL);
const VHAV = { Atlanterhavet: [28, -42, "mellom Amerika og Europa og Afrika"], Stillehavet: [5, -132, "mellom Asia og Amerika. Det er det største havet"], Indiahavet: [-18, 78, "mellom Afrika og Australia, sør for India"] }, VH = Object.keys(VHAV);
const farget = l => { const o = {}; l.forEach(v => { Object.keys(LAND).filter(k => LAND[k].del === v && !LAND[k].tvil || v === "Nord-Amerika" && k === "GL").forEach(k => { const m = KARTET.kart.verden.m[k]; if (KARTET.kart.verden.d[k] && (!m || Math.max(m[3], m[4]) > 17)) o[k] = VDEL[v].f; }); }); return o; };
const verden = (o = {}) => F.kart("verden", { maks: 620, ...o }), vnavn = (l = VD) => l.map(v => [v, ...VDEL[v].p, "ink", 15]), hnavn = () => VH.map(h => [h, VHAV[h][0], VHAV[h][1], "bla", 13]);
const VPUNKT = () => [...VD.map(v => [v, ...VDEL[v].p])];
const VLAND = VD.flatMap(v => VDEL[v].l.split(" ").map((k, i) => ({ k, v, i })));   // de mest kjente først i hver verdensdel
const VTUR = linjer(`fly;Norge;USA;60 10;41 -80;Atlanterhavet;Nord-Amerika
fly;Spania;Brasil;40 -4;-10 -45;Atlanterhavet;Sør-Amerika
et skip;Kenya;India;-3 39;14 75;Indiahavet;Asia
fly;Japan;USA;36 139;40 -118;Stillehavet;Nord-Amerika
et skip;Chile;New Zealand;-35 -72;-40 175;Stillehavet;Oseania
et skip;Sør-Afrika;Australia;-34 20;-32 116;Indiahavet;Oseania
et skip;Nigeria;Brasil;5 3;-10 -37;Atlanterhavet;Sør-Amerika
et skip;Australia;Peru;-28 153;-12 -77;Stillehavet;Sør-Amerika
et skip;India;Madagaskar;12 80;-18 49;Indiahavet;Afrika
et skip;Canada;Irland;46 -60;52 -10;Atlanterhavet;Europa
et skip;USA;Marokko;38 -75;33 -9;Atlanterhavet;Afrika
et skip;Somalia;Australia;3 47;-26 114;Indiahavet;Oseania`).map(l => { const [m, a, b, p, q, h, v] = l.split(";"); return { m, a, b, p: [p, q].map(x => x.split(" ").map(Number)), h, v }; });
// Over Stillehavet går pila ut på den ene siden av kartet og inn på den andre
const vlinje = t => { if (t.h !== "Stillehavet") return [{ p: t.p }]; const [a, b] = t.p, m = (a[0] + b[0]) / 2, k = a[1] > 0 ? 215 : -215; return [{ p: [a, [m, k]], pil: false }, { p: [[m, -k], b] }]; };
const VFAKTA = spm(`Hvilken verdensdel ligger Norge i?;Europa;Asia|Afrika|Oseania;Norge ligger helt nord i **Europa**.;Her ligger også Sverige, Frankrike og Spania.;🌍
Hvilken verdensdel er størst?;Asia;Europa|Afrika|Oseania;**Asia** er størst. Der bor det også flest mennesker.;Kina og India ligger der.;🌏
Hva er det mest av på jorda?;Hav;Land|Is|Byer;Over to tredeler av jorda er dekket av **hav**.;Se på kartet. Er det mest blått?;🌊
Hvilket hav er størst?;Stillehavet;Atlanterhavet|Indiahavet|Nordsjøen;**Stillehavet** er størst. Det er større enn alt land til sammen.;Det ligger mellom Asia og Amerika.;🌊
Hvilken verdensdel ligger rundt Sørpolen?;Antarktis;Afrika|Europa|Asia;**Antarktis** er dekket av is. Ingen bor der fast, men forskere er på besøk.;Det er den kaldeste verdensdelen.;🐧 ❄️
Hvor lever pingvinene ute i naturen?;På den sørlige delen av jorda;På Nordpolen|I Norge|Midt i Asia;De fleste pingviner lever langt **sør**, for eksempel i Antarktis.;Det er isbjørnen som lever i nord.;🐧
Hvilket hav ligger rundt Nordpolen?;Nordishavet;Indiahavet|Stillehavet|Middelhavet;**Nordishavet** er kaldt og har mye is.;Navnet forteller både om retningen og kulda.;🧊
Hva er en verdensdel?;Et stort område med mange land;En by med mange hus|En øy med ett hus|Et land med en konge;En **verdensdel** er et stort område av jorda, som regel med mange land.;Europa er en verdensdel, og Norge er et land i den.;🌍
I hvilken verdensdel ligger verdens høyeste fjell, Mount Everest?;Asia;Europa|Afrika|Sør-Amerika;**Mount Everest** ligger i Himalaya i Asia, mellom Nepal og Kina.;Det ligger i den største verdensdelen.;🏔️
I hvilken verdensdel ligger den store regnskogen Amazonas?;Sør-Amerika;Europa|Oseania|Asia;**Amazonas** er verdens største regnskog. Det meste ligger i Brasil.;Den ligger i samme verdensdel som Brasil.;🌴 🦜
I hvilken verdensdel ligger den store ørkenen Sahara?;Afrika;Europa|Sør-Amerika|Oseania;**Sahara** ligger nord i Afrika.;Verdensdelen ligger sør for Europa.;🏜️
I hvilken verdensdel ligger Tokyo, en av verdens største byer?;Asia;Afrika|Europa|Nord-Amerika;**Tokyo** er hovedstaden i Japan, og Japan ligger i Asia.;Byen ligger i Japan.;🏙️
I hvilken verdensdel ligger storbyen Lagos?;Afrika;Asia|Europa|Oseania;**Lagos** ligger i Nigeria og er en av de største byene i Afrika.;Byen ligger i Nigeria.;🏙️
Hva kaller vi den tenkte streken rundt midten av jorda?;Ekvator;Grense|Polen|Fjord;**Ekvator** går rundt midten av jorda. De fleste steder der er det varmt hele året.;Ordet begynner på E.;🌐
Hvor på jorda er det kaldest?;Ved polene;Ved ekvator|I ørkenen om dagen|I Middelhavet;Ved **Nordpolen** og **Sørpolen** er det kaldest.;Der er det is og snø.;🧊
Hvilken verdensdel ligger rett sør for Europa?;Afrika;Asia|Nord-Amerika|Antarktis;Reiser du fra Europa mot sør over Middelhavet, kommer du til **Afrika**.;Se nedover på kartet.;🧭
Hvilken verdensdel ligger øst for Europa?;Asia;Sør-Amerika|Nord-Amerika|Afrika;Europa og **Asia** henger sammen. Asia ligger mot øst.;Øst er til høyre på kartet.;🧭`);
ferdighet({
  id: "sf2-verden", fag: "samfunn", trinn: 2, kap: "Spør og finn veien", navn: "Verdensdeler og hav", ikon: "🌍", om: "Finn verdensdelene, de store havene og land langt borte.",
  forklar: () => [
    { t: "Jorda er rund som en ball. For å se hele på en gang bretter vi den ut til et **kart**. Alt det blå er hav!", f: verden() },
    { t: "Land som ligger sammen, hører til en **verdensdel**. Vi bor i **Europa**. Øst for oss ligger **Asia**, og i sør ligger **Afrika**.", f: verden({ farg: farget(["Europa", "Asia", "Afrika"]), tekst: vnavn(["Europa", "Asia", "Afrika"]) }) },
    { t: "Over havet mot vest ligger **Nord-Amerika** og **Sør-Amerika**. Langt borte i sørøst ligger **Oseania**.", f: verden({ farg: farget(["Nord-Amerika", "Sør-Amerika", "Oseania"]), tekst: vnavn(["Nord-Amerika", "Sør-Amerika", "Oseania"]) }) },
    { t: "Rundt Sørpolen ligger **Antarktis**. Det er så langt sør at det ikke er med på dette kartet. Der er det bare is, pingviner og noen forskere.", f: kort([["🧊", "is"], ["🐧", "pingviner"], ["👩‍🔬", "forskere"]]) },
    { t: "De største havene heter **Stillehavet**, **Atlanterhavet** og **Indiahavet**. Havene binder verdensdelene sammen.", f: verden({ tekst: hnavn() }) },
    { t: "Pass på: Afrika er **ikke** et land. Det er en verdensdel med over 50 land, med både storbyer, skoger, ørkener og strender.", f: F.kart("afrika", { maks: 380, farg: { NG: "gronn", KE: "rod", MA: "bla", ET: "gul", GH: "lilla", MG: "turkis" }, navn: ["NG", "KE", "MA", "ET", "GH", "MG"] }) }
  ],
  oppgave(n, r) {
    const trykk = () => { const v = r.av(VD), h = n > 1 && r.sjanse(.4) ? r.av(VH) : null, p = h ? VH.map(x => [x, VHAV[x][0], VHAV[x][1]]) : n === 1 ? r.bland([v, ...r.trekk(VD.filter(x => x !== v), 3)]).map(x => [x, ...VDEL[x].p]) : VPUNKT(); return { type: "kart", kart: "verden", sp: h ? `Trykk på prikken i **${h}**.` : `Trykk på prikken i **${v}**.`, punkt: p, svar: h || v, farg: h || n > 3 ? undefined : farget(VD), hint: h ? `Havet ligger ${VHAV[h][2]}.` : VDEL[v].om, losning: h ? { t: `${h} ligger ${VHAV[h][2]}.`, f: verden({ tekst: hnavn() }) } : { t: VDEL[v].om, f: verden({ farg: farget([v]), tekst: vnavn([v]) }) } }; };
    const hvilken = () => { const v = r.av(VD), hele = r.sjanse(n < 3 ? .6 : .25), x = r.av(VLAND.filter(q => q.v === v && q.i < 4 + 3 * n)), L = LAND[x.k].navn; if (hele && n < 3) return { type: "valg", sp: "Hvilken verdensdel er farget på kartet?", fig: verden({ farg: farget([v]) }), svar: v, feil: r.trekk(VD.filter(q => q !== v), n + 1), hint: "Finn Europa først. Gikk du mot øst, sør eller vest?", losning: { t: VDEL[v].om, f: verden({ farg: farget([v]), tekst: vnavn([v]) }) } }; return { type: "valg", sp: `Landet med farge heter **${L}**. Hvilken verdensdel ligger det i?`, fig: verden({ farg: { [x.k]: "rod" }, merk: x.k }), svar: v, feil: r.trekk(VD.filter(q => q !== v), n < 3 ? 2 : 3), hint: "Se hvor på kartet landet er. Hvilke andre store land ligger ved siden av?", losning: { t: `${L} ligger i **${v}**.`, f: verden({ farg: { ...farget([v]), [x.k]: "rod" }, tekst: vnavn([v]) }) } }; };
    const fakta = () => still(r.av(vindu(VFAKTA, n, .6)), n, r, "Se for deg kartet over verden.");
    const sorter = () => { const [a, b, c] = r.trekk(VD.filter(v => v !== "Oseania"), 3), k = n < 5 ? [a, b] : [a, b, c], t = k.flatMap((v, i) => r.trekk(VLAND.filter(q => q.v === v && q.i < 6), n < 5 ? 3 : 2).map(q => [LAND[q.k].navn, i, q.k])), f = {}; t.forEach(q => { f[q[2]] = "rod"; }); return { type: "sorter", sp: "Hvilken verdensdel ligger landene i?", fig: n < 4 ? verden({ farg: f, navn: t.map(q => q[2]).slice(0, 3) }) : undefined, kurver: k, ting: r.bland(t.map(q => q.slice(0, 2))), hint: "Si landet høyt. Har du hørt om det før? Hvem bor ved siden av?", losning: { t: k.map((v, i) => `**${v}:** ${og(t.filter(q => q[1] === i).map(q => q[0]))}.`).join("\n"), f: verden({ farg: Object.assign({}, ...k.map((v, i) => Object.fromEntries(t.filter(q => q[1] === i).map(q => [q[2], VDEL[v].f])))), tekst: vnavn(k) }) } }; };
    const tur = () => { const t = r.av(VTUR), rundt = t.h === "Stillehavet" ? " Jorda er rund, så pila går ut av kartet på den ene siden og kommer inn igjen på den andre." : "", f = verden({ linje: vlinje(t), punkt: [["", ...t.p[0], "bla"]] }), m = t.m === "fly" ? "Et fly" : "Et skip"; if (r.sjanse(.5)) return { type: "valg", sp: `${m} reiser fra ${t.a} til ${t.b}. Hvilket hav må det over?`, fig: f, valg: VH, svar: t.h, hint: "Følg pila. Mellom hvilke verdensdeler er du?" + rundt, losning: { t: `Mellom ${t.a} og ${t.b} ligger **${t.h}**.`, f: verden({ linje: vlinje(t), tekst: hnavn() }) } }; return { type: "valg", sp: `${m} reiser fra ${t.a} til ${t.b}. Hvilken verdensdel kommer det til?`, fig: f, svar: t.v, feil: r.trekk(VD.filter(x => x !== t.v), 3), hint: "Se hvor pila slutter." + rundt, losning: { t: `${t.b} ligger i **${t.v}**.`, f: verden({ linje: vlinje(t), tekst: vnavn([t.v]) }) } }; };
    const slag = () => { const V = [...VD, "Antarktis"], H = [...VH, "Nordishavet", "Nordsjøen"], L = del("Norge|Kina|Brasil|Kenya|Frankrike|India|Canada|Somalia|Spania|Peru|Japan|Mexico"), a = r.trekk(V, 2 + (n > 3)), b = r.trekk(H, 2), c = r.trekk(L, 2 + (n > 3)); return { type: "sorter", sp: "Er det et land, en verdensdel eller et hav?", kurver: ["🏳️ Land", "🌍 Verdensdel", "🌊 Hav"], ting: r.bland([...c.map(x => [x, 0]), ...a.map(x => [x, 1]), ...b.map(x => [x, 2])]), hint: "En verdensdel har mange land. Havene slutter på «havet» eller «sjøen».", losning: `**Land:** ${og(c)}. **Verdensdeler:** ${og(a)}. **Hav:** ${og(b)}.` }; };
    return velg(r, n === 1 ? [[4, trykk], [5, hvilken], [1, fakta]] : n === 2 ? [[3, trykk], [4, hvilken], [2, fakta], [1, slag]] : n === 3 ? [[2, trykk], [3, hvilken], [2, fakta], [2, slag], [2, tur], [1, sorter]] : n === 4 ? [[1.5, trykk], [2, hvilken], [3, fakta], [3, tur], [2, sorter], [1, slag]] : [[1, trykk], [1.5, hvilken], [3, fakta], [3, tur], [3, sorter]]);
  },
  rask: r => { const x = r.av(VLAND.filter(q => q.i < 7)); return { q: LAND[x.k].navn, svar: x.v, feil: r.trekk(VD.filter(v => v !== x.v), 3) }; }
});

/* ---------- Samene ---------- */
const SAMF = spm(`Hva heter området der samene har bodd i svært lang tid?;Sápmi;Sørlandet|Østlandet|Lofoten;**Sápmi** strekker seg over deler av Norge, Sverige, Finland og Russland.;Ordet ligner på «same».;🗺️
Når er samefolkets dag?;6. februar;17. mai|24. desember|1. mai;Samefolkets dag er **6. februar**. Da heises det samiske flagget over hele landet.;Dagen er midt på vinteren.;<SAPMI>
Hva heter den samiske måten å synge på?;Joik;Rap|Opera|Salme;En **joik** kan handle om en person, et dyr eller et sted.;Ordet er kort og har en j.;🎶
Hva betyr «bures» på nordsamisk?;Hei;Snø|Fisk|Skole;**Bures** betyr hei.;Du sier det når du møter noen.;👋
Hva betyr «giitu» på nordsamisk?;Takk;Hei|Nei|Mat;**Giitu** betyr takk.;Du sier det når du får noe.;🎁
Hva heter det samiske teltet?;Lavvo;Iglo|Slott|Naust;En **lavvo** er lett å sette opp og ta med seg. Den er fin på tur og ved arbeid ute.;Mange barnehager og skoler har også et slikt telt.;🏕️
Hva heter de samiske festklærne?;Kofte;Badedrakt|Regnjakke|Uniform;På nordsamisk heter kofta **gákti**. Mange bruker den til fest.;Mange har dem på seg 6. februar.;🧵
Hva heter samisk håndverk?;Duodji;Joik|Bidos|Lavvo;**Duodji** er ting man lager for hånd, som kniver, kopper, vesker og klær.;Ordet starter på D.;🔪 🧵
Hva er en guksi?;En kopp av tre;Et slags telt|En sang|En hund;En **guksi** er en kopp skåret ut av tre. Den er lett å ha med på tur.;Du kan drikke av den.;☕ 🪵
Hva er bidos?;Suppe med reinkjøtt;Et slags telt|En dans|En lue;**Bidos** er en suppe med reinkjøtt, poteter og gulrøtter. Den er vanlig til fest.;Du kan spise det.;🍲
Hva betyr sirkelen i det samiske flagget?;Sola og månen;Et hjul og en vei|En ball og et mål|En ring og en finger;Den røde halvdelen er **sola**, og den blå er **månen**.;Tenk på noe rundt som du ser på himmelen.;<SAPMI>
Hvor mange land strekker Sápmi seg over?;Fire;Ett|To|Ti;**Fire** land: Norge, Sverige, Finland og Russland.;Tell: Norge, Sverige …;🗺️
Hvorfor kan to kofter se ulike ut?;De kommer fra ulike steder;Den ene er feil|Den ene er til barn|Noen glemte et av mønstrene;Kofta viser ofte **hvor** man eller familien kommer fra.;Kan klær fortelle noe om hvem du er?;🧵
Hva betyr det at samene er et urfolk?;De bodde her før landegrensene ble laget;De bor alltid ute i skogen|De er de eldste menneskene i landet|De kom hit i forrige uke;Et **urfolk** bodde i et område før landene fikk grensene de har nå.;«Ur» betyr noe som er veldig gammelt.;🌄
Hva er Sametinget?;Folk som samene har valgt;En fest med dans|Et stort lager for varme klær|Et kart over nord;På **Sametinget** i Karasjok bestemmer man i saker som er viktige for samene.;Det ligner litt på Stortinget.;🏛️
Hvorfor feirer vi samefolkets dag akkurat 6. februar?;Samer holdt et stort møte den dagen;Det er den kaldeste dagen i året|Da ble flagget vasket|Kongen har bursdag da;**6. februar 1917** møttes samer fra mange steder i Trondheim. De ville samarbeide.;Det skjedde noe viktig i Trondheim i 1917.;🤝 🏛️
Hvorfor står det to eller flere navn på noen veiskilt?;Stedet har navn på flere språk;Noen skrev feil den første gangen|To byer krangler om stedet|Skiltet var altfor stort til ett navn;Karasjok heter **Kárášjohka** på nordsamisk. Begge navnene er riktige.;Hvilke språk snakker folk der?;🪧
Hva er en god måte å lære mer om samisk kultur på?;Høre på samer som forteller;Gjette ut fra ett bilde|Spørre en som aldri har hørt om det|Lese om et annet folk;Den som lever med kulturen, vet mest om den.;Hvem vet mest?;👂
Hva kan samiske barn ha rett til på skolen?;Å lære samisk;Å slippe matte|Å ha egen buss hjem|Å komme for sent;Samiske barn har rett til å lære **språket sitt**.;Hva er viktig for å kunne snakke med besteforeldrene?;🏫`).map(q => ({ ...q, e: q.e === "<SAPMI>" ? F.flagg("SAPMI", { b: 130 }) : q.e }));
const SAMP = paast(`+Samene er et urfolk i Norge.
+Mange samer bor i byer, som Oslo og Tromsø.
-Alle samer har reinsdyr. = De fleste samer har andre jobber. Bare noen har rein.
-Samene bor bare i Norge. = Samene bor i Norge, Sverige, Finland og Russland.
-Samisk er en norsk dialekt. = Samisk er egne språk. De ligner mer på finsk enn på norsk.
-Alle samer bor i lavvo. = Samer bor i vanlige hus. Lavvoen brukes på tur og ved arbeid ute.
+Det finnes flere samiske språk.
+Samefolkets dag er 6. februar.
-Samisk kultur er bare noe fra gamle dager. = Samisk kultur lever i dag, med musikk, film, klær og språk.
+Det samiske flagget har en sirkel.
-Alle kofter er helt like. = Kofta ser ulik ut fra sted til sted.
+Samiske barn har rett til å lære samisk.
+Noen samer lever av å fiske.
+Sametinget ligger i Karasjok.
-Samene kom til Norge i fjor. = Samene har bodd her i svært lang tid.
-Joik er en slags mat. = Joik er samisk sang.
+Bures betyr hei på nordsamisk.
-Det samiske flagget er rødt og hvitt. = Det samiske flagget er rødt, blått, grønt og gult.`);
const SORD = del("bures=hei=👋|giitu=takk=🎁|beana=hund=🐶|bussá=katt=🐱|guolli=fisk=🐟|boazu=rein=🦌|beaivi=sol=☀️|mánnu=måne=🌙|muohta=snø=❄️|čáhci=vann=💧|dolla=bål=🔥|viessu=hus=🏠|girji=bok=📖|skuvla=skole=🏫|áhkku=bestemor=👵|áddjá=bestefar=👴|eadni=mor=👩|áhčči=far=👨").map(x => { const [s, n, e] = x.split("="); return { s, n, e }; });
const STALL = del("okta|guokte|golbma|njeallje|vihtta|guhtta|čieža|gávcci|ovcci|logi");
const SAMSIT = spm(`Máret er same. Hun bor i Oslo, spiller fotball og snakker samisk med mormor. Hva stemmer?;Hun er same i byen også;Hun må flytte for å være same|Hun kan ikke spille fotball|Hun er same bare om vinteren;Man er same uansett hvor man bor og hva man liker å gjøre.;Slutter man å være seg selv når man flytter?;⚽ 👵
Nils kommer i kofte på skolen 6. februar. Hvorfor?;Det er samefolkets dag;Han har glemt jakka si hjemme|Han skal på karneval|Han fryser på beina;På samefolkets dag tar mange på seg de fineste klærne sine.;Hvilken dag er det?;🎉
Elle lager film der alle snakker samisk. Hva viser det?;At samisk er et levende språk;At filmen er veldig gammel|At ingen kan se den|At hun har glemt norsk;Samisk brukes i film, musikk, på TV og på skolen i dag.;Når ble filmen laget?;🎬
Jovna er lege. Faren hans er fisker, og tanta har rein. Alle er samer. Hva lærer vi av det?;Samer har mange slags jobber;Alle samer er leger|Samer kan bare jobbe med fisk|Tanta har feil jobb;Akkurat som andre folk har samer alle slags jobber.;Se på de tre jobbene. Er de like?;🩺 🎣 🦌
Noen sier: «Alle samer har rein.» Hva kan du svare?;Nei, bare noen samer har rein;Ja, alle har minst en|Nei, ingen samer har hatt rein|Det er hemmelig;Bare en liten del av samene driver med rein. Men reindrift er en viktig del av kulturen.;Er det sant om **alle**?;🦌
Oldemor fikk ikke snakke samisk på skolen da hun var liten. Hva tenker vi om det i dag?;Det var urett mot henne;Det var en morsom regel|Det var en fin gave|Det spiller ingen rolle;Lenge ville de som bestemte, at alle skulle snakke norsk. Det var **urett**. I dag kan samiske barn lære samisk på skolen.;Hvordan ville du hatt det uten språket ditt?;👵 🏫
Ida bor langt fra andre som kan samisk. Hun har samisktime med en lærer på skjerm. Hvorfor?;Hun har rett til å lære språket;Hun har glemt sekken|Læreren er en robot|Hun vil slippe å ha friminutt;Samiske barn har rett til å lære samisk, også der få andre kan det.;Hva er viktig for Ida?;💻
Du ser en jente med flott kofte. Du har lyst til å vite mer. Hva er fint å gjøre?;Spørre vennlig om hun vil fortelle;Dra i kofta hennes|Le av den|Ta bilder av kofta uten å spørre;Det er fint å være nysgjerrig når du spør **vennlig**.;Hvordan ville du likt å bli spurt?;🧵
Bussen kjører forbi et skilt der det står «Karasjok» og «Kárášjohka». Hva er riktig?;Begge navnene er riktige;Bare det første er riktig|Bare det andre er riktig|Begge er feil;Stedet har et norsk og et samisk navn. Begge er i bruk.;Kan et sted ha to navn?;🪧
Ante og Mats hilser. Ante sier «bures». Hva har han sagt?;Hei;Ha det bra|Nei takk|God natt;**Bures** er en vanlig hilsen på nordsamisk.;De har nettopp møtt hverandre.;👋
Klassen skal feire samefolkets dag. Hva passer best?;Heise det samiske flagget;Pynte et juletre med lys|Male egg|Gå i 17. mai-tog;På samefolkets dag heiser vi det **samiske** flagget, hører på joik og spiser god mat.;Hvilket flagg hører til dagen?;🎉`);
const SAPMI = (o = {}) => F.kart("europa", { utsnitt: [57.5, 4, 71.5, 41], tekst: [["Sápmi", 67.6, 20, "rod", 19], ["Russland", 63.2, 36.2, "ink", 13]], navn: ["NO", "SE", "FI"], maks: 380, ...o });
ferdighet({
  id: "sf2-samer", fag: "samfunn", trinn: 2, kap: "Mange folk i ett land", navn: "Samene", ikon: "☀️", om: "Lær om samene, urfolket i Norge: flagg, språk og kultur før og nå.",
  forklar: () => [
    { t: "**Samene** er et urfolk. Det betyr at de bodde her før Norge fikk grensene landet har nå. Området heter **Sápmi**.", f: SAPMI() },
    { t: "Dette er det **samiske flagget**. Sirkelen er sola og månen. På **samefolkets dag**, 6. februar, heises det over hele landet.", f: F.flagg("SAPMI", { b: 200 }) },
    { t: "Samisk er egne språk. På nordsamisk sier vi **bures** når vi sier hei, og **giitu** når vi sier takk.", f: F.chat([["Máret", "Bures!"], ["Ali", "Bures!"], ["Máret", "Her er en bolle til deg."], ["Ali", "Giitu!"]]) },
    { t: "**Joik** er samisk sang. **Duodji** er samisk håndverk. **Kofta** brukes til fest, og den viser ofte hvor du kommer fra.", f: kort([["🎶", "joik"], ["🧵", "duodji"], ["🎉", "kofte"]]) },
    { t: "Samer har alle slags jobber. Noen har rein, noen fisker, og mange er lærere, leger eller musikere. Mange bor i byer.", f: kort([["🦌", "rein"], ["🎣", "fiske"], ["🩺", "lege"], ["🎸", "musiker"]]) },
    { t: "Pass på: Samisk kultur er **ikke** bare noe fra gamle dager. Den lever nå, med film, musikk og nye klær.", f: kort([["🎬", "film"], ["🎤", "musikk"], ["📱", "nyheter"]]) }
  ],
  oppgave(n, r) {
    const fakta = () => still(r.av(vindu(SAMF, n, .5)), n, r, "Tenk på det du lærte om samene.");
    const flagg = () => { const f = r.trekk(["NO", "SE", "FI", "DK", "IS", "FR", "IT", "JP"], 2 + (n > 1)); return { type: "valg", sp: r.av(["Hvilket flagg er det **samiske**?", "Hvilket flagg heises på **samefolkets dag**?", "Finn det samiske flagget.", "Hvilket flagg har både sola og månen?"]), svar: { f: F.flagg("SAPMI", { b: 110 }) }, feil: f.map(x => ({ f: F.flagg(x, { b: 110 }) })), hint: "Det har en sirkel som er delt i to farger.", losning: { t: "Det samiske flagget er rødt, blått, grønt og gult, med en sirkel for sola og månen.", f: F.flagg("SAPMI", { b: 170 }) } }; };
    const ukjent = () => { const u = r.av(SORD.filter(q => !["skuvla", "giitu", "bures"].includes(q.s))), p = [["skuvla", "skole"], ["giitu", "takk"], ["bures", "hei"], [u.s, u.n]]; return { type: "par", sp: "Hvilke ord betyr det samme? Du kjenner nok tre av dem.", par: p, hint: "«Skuvla» ligner på det norske ordet. «Bures» og «giitu» har du lært. Det siste finner du ved å se hva som er igjen.", losning: p.map(q => `**${q[0]}** betyr ${q[1]}.`).join("\n") }; };
    const ord = () => { const l = r.trekk(n < 3 ? SORD.slice(0, 10) : SORD, 4), x = l[0]; if (r.sjanse(.45)) { const p = l.slice(0, n < 3 ? 3 : 4), f = F.tabell([["Nordsamisk", "Norsk"], ...p.map(q => [q.s, q.n])]); return n < 4 ? { type: "par", sp: "Se i ordlista. Hvilket bilde hører til det samiske ordet?", fig: f, par: r.bland(p).map(q => [q.s, bi(q.e)]), hint: "Finn det samiske ordet først. Les så hva det betyr.", losning: p.map(q => `**${q.s}** betyr ${q.n}.`).join("\n") } : ukjent(); } return { type: "valg", sp: `Se i ordlista. Hva betyr **${x.s}**?`, fig: F.tabell([["Nordsamisk", "Norsk"], ...r.bland(l).map(q => [q.s, q.n])]), svar: bi(x.e, stor1(x.n)), feil: r.trekk(l.slice(1), n < 3 ? 2 : 3).map(q => bi(q.e, stor1(q.n))), hint: `Finn «${x.s}» i ordlista, og les bortover.`, losning: `**${stor1(x.s)}** betyr ${x.n}.` }; };
    const tell = () => { const m = n < 3 ? 3 : n < 5 ? 5 : 10, k = r.hel(1, m), liste = STALL.slice(0, m), e = r.av(["🦌", "🐟", "❄️", "🐶", "🌲", "⭐", "☕", "🧤"]), halv = Math.ceil(m / 2), talltab = m > 3 ? F.tabell(liste.slice(0, halv).map((x, i) => [String(i + 1), x, liste[i + halv] ? String(i + 1 + halv) : "", liste[i + halv] || ""]), { topp: false }) : F.tabell([liste.map((x, i) => String(i + 1)), liste]), rem = `Tell på nordsamisk: ${liste.map((x, i) => `${x} (${i + 1})`).join(", ")}.`; if (n > 3 && r.sjanse(.6)) { const a = r.hel(1, m - 1), b = r.hel(1, m - a); return { type: "valg", sp: `Regn på nordsamisk: **${STALL[a - 1]}** pluss **${STALL[b - 1]}**. Hva blir det?`, fig: talltab, svar: STALL[a + b - 1], feil: r.trekk(liste.filter((x, i) => i !== a + b - 1), 3), hint: `Finn tallene i tabellen. ${stor1(STALL[a - 1])} er ${a}.`, losning: `${a} + ${b} = ${a + b}, og ${a + b} heter **${STALL[a + b - 1]}**.` }; } return { type: "valg", sp: "Hvor mange er det? Svar på nordsamisk.", fig: `<div style="display:grid;gap:10px;justify-items:center;width:100%">${F.emoji(e, k, { s: 38 })}${talltab}</div>`, svar: STALL[k - 1], feil: r.trekk(liste.filter((x, i) => i !== k - 1), Math.min(3, m - 1)), hint: m > 3 ? "Tell på norsk først. Finn så ordet ved siden av tallet." : "Tell på norsk først. Finn så ordet under tallet.", losning: rem }; };
    const sit = () => still(r.av(vindu(SAMSIT, n, .7)), n, r, "Tenk på hva du har lært, og hva som er vennlig.");
    const kart = () => ({ type: "kart", kart: "europa", sp: "Sápmi går over fire land. Trykk på de **tre** av dem som ligger i Norden.", svar: ["NO", "SE", "FI"], utsnitt: [57.5, 4, 71.5, 41], tekst: [["Sápmi", 67.6, 20, "rod", 19]], hint: "Ordet «Sápmi» står midt mellom dem.", losning: { t: "Norge, Sverige og Finland. Det fjerde landet er Russland.", f: SAPMI({ farg: { NO: "rod", SE: "gul", FI: "bla" } }) } });
    return velg(r, n === 1 ? [[3, fakta], [2, flagg], [4, ord], [2.5, tell]] : n === 2 ? [[3, fakta], [1, flagg], [3, ord], [2, tell], [2, () => stemmer(SAMP, n, r)]] : n === 3 ? [[3, fakta], [2, ord], [1.5, tell], [3, () => stemmer(SAMP, n, r)], [2, sit], [.5, kart]] : n === 4 ? [[3, fakta], [1, ord], [1.5, tell], [3, () => stemmer(SAMP, n, r)], [3, sit], [.4, kart]] : [[4, fakta], [2, tell], [3, () => stemmer(SAMP, n, r)], [4, sit]]);
  }
});

/* ---------- Folk i Norge ---------- */
const HILSEN = del("engelsk=Hello|spansk=Hola|fransk=Bonjour|tysk=Guten Tag|polsk=Dzień dobry|nordsamisk=Bures|finsk=Moi|italiensk=Ciao|arabisk=Marhaba|somali=Salaan|ukrainsk=Pryvit|vietnamesisk=Xin chào|kvensk=Hyvvää päivää|islandsk=Góðan dag|svensk=Hej|swahili=Jambo").map(x => x.split("="));
const FOLKF = spm(`Hvor mange språk snakkes i Norge?;Mange;Bare ett|Ingen|Bare to;I Norge snakkes det norsk, samisk, tegnspråk, polsk, arabisk, somali og **mange** flere språk.;Hvilke språk har du hørt der du bor?;💬
Hva snakker mange døve med?;Hendene;Føttene|Nesa|Ørene;Mange døve bruker **tegnspråk**. Det er et eget språk med hender, ansikt og kropp.;Man kan se dette språket.;🤟
Når feirer hele Norge grunnloven?;17. mai;24. desember|6. februar|1. januar;**17. mai** er Norges nasjonaldag. Grunnloven er fra 1814.;Da er det tog, flagg og is.;🎉
Hva heter det nye året som mange med familie fra Iran og Kurdistan feirer om våren?;Nouruz;Halloween|Sankthans|Advent;**Nouruz** feires når våren starter, rundt 20. mars.;Navnet starter på N.;🌷
Hva heter festen når fastemåneden ramadan er slutt?;Id;Påske|Advent|Chanuka;**Id** er en stor fest for muslimer, med god mat, besøk og gaver.;Ordet har bare to bokstaver.;🌙
Hvilken fest tenner mange jøder lys i en stake med ni armer?;Chanuka;Id|Påske|Diwali;**Chanuka** varer i åtte dager. Hver dag tennes ett lys til. Det niende lyset brukes til å tenne de andre.;Ordet starter på Ch.;🕯️
Hva heter lysfesten som mange hinduer feirer om høsten?;Diwali;Id|Jul|Påske;**Diwali** feires med mange små lys, mat og fyrverkeri.;Ordet starter på D.;🪔
Hva er kvensk?;Et språk;En matrett|Et fjell|En dans;**Kvensk** er språket til kvenene. Det ligner på finsk.;Kvenene snakker det.;💬
Hvor kom forfedrene til kvenene fra?;Finland og Sverige;Spania og Portugal|Danmark og Tyskland|Kina og Japan;Forfedrene til **kvenene** og norskfinnene kom fra Finland og Nord-Sverige. Mange slo seg ned i Troms og Finnmark.;Kvensk ligner på finsk.;🧭
Hvorfor kalles et folk på Østlandet skogfinner?;Finner som bodde i skogen;Folk som var redde for skogen|Folk som solgte juletrær|Folk som het Skog til etternavn;**Skogfinnene** kom for nesten 400 år siden. De dyrket rug i asken etter trær de hadde brent.;Del ordet i to: skog og finner.;🌲
Hva heter huset der jøder møtes til gudstjeneste?;Synagoge;Moské|Kirke|Tempel;I Norge er det **synagoge** både i Oslo og i Trondheim.;Ordet starter på S.;🕍
Hva heter språket til folket rom?;Romanes;Romersk|Rumba|Rosa;Folket heter **rom**, og mange av dem snakker **romanes**.;Ordet begynner likt som navnet på folket.;💬
Romanifolket kalles også taterne. Hvordan levde mange av dem før?;De reiste fra sted til sted;De bodde på kongens slott|De levde på en øde øy|De gravde etter gull på månen;**Romanifolket** har vært i Norge i flere hundre år. Mange var dyktige håndverkere, og solgte det de laget. I dag bor de fleste fast.;Hvem trengte ting de hadde laget?;🧰
Hva kaller vi et folk som er få, men som har bodd i Norge lenge?;En nasjonal minoritet;Et fylke|En kommune|Et idrettslag;Norge har fem **nasjonale minoriteter**: kvener og norskfinner, skogfinner, romanifolket, rom og jøder.;Minoritet betyr at man er færre enn de andre.;👨‍👩‍👧
Hvem er urfolk i Norge?;Samene;Kvenene|Skogfinnene|Vikingene;**Samene** er urfolk. De andre gruppene er nasjonale minoriteter.;De har et flagg med en sirkel.;<SAPMI>
Hvorfor er det fint å ta vare på språk som få kan?;Språket er en del av hvem folk er;Det er det letteste språket å lære|Da slipper man å lære norsk|Fordi ingen andre kan lære det;Sanger, historier og minner bor i språket. Mister man språket, mister man noe viktig.;Hva ville du savnet hvis du ikke kunne snakke språket ditt?;💛
Hvorfor flytter folk til Norge?;På grunn av jobb|På grunn av krig|For å bo med familien;Fordi de må ha rød bil|Fordi alle må flytte|Fordi de er født i mars;Folk flytter av mange grunner: **jobb**, **krig** der de bodde, **kjærlighet** og familie.;Tenk på noen du kjenner som har flyttet.;🧳`).map(q => ({ ...q, e: q.e === "<SAPMI>" ? F.flagg("SAPMI", { b: 130 }) : q.e }));
const FOLKSIT = spm(`Leyla snakker kurdisk med mamma og norsk på skolen. Hva stemmer?;Hun har to språk;Hun har ikke noe språk|Hun må velge ett språk|Hun snakker feil;Det går helt fint å ha flere språk. Det er en styrke!;Tell språkene hun bruker.;💬
Omar har familie i Somalia og er født i Norge. Han sier: «Jeg er både norsk og somalisk.» Er det mulig?;Ja, man kan være begge deler;Nei, man må velge|Bare på fredager|Bare når man er voksen;Man kan høre til flere steder på en gang.;Kan man være både bror og fotballspiller?;🧒
Zofia har med pierogi i matboksen. Du har aldri sett det før. Hva er fint å si?;«Hva er det? Det ser spennende ut!»;«Æsj, så rart!»|«Det kan du ikke spise her, for det lukter!»|«Kast det!»;Pierogi er polske deiglapper med fyll. Det er hyggelig når noen er nysgjerrig på maten din.;Hva ville du likt å høre om din egen mat?;🥟
To i klassen bruker tegnspråk med hverandre. Hva gjør de?;De snakker sammen;De danser|De vifter bort fluer|De krangler;Tegnspråk er et ordentlig språk. De prater som alle andre.;Hendene deres sier ord.;🤟
Noah feirer jul, og Amina feirer id. Hva har de to festene til felles?;God mat og gaver;De er på samme dato|De har de samme sangene|De har samme historie;Festene er ulike, men begge handler om å være sammen, spise godt og gi gaver.;Hva gjør folk på fest?;🎄 🌙
Mateo er ny i klassen og kan litt norsk. Hva hjelper ham mest?;At noen er med ham og viser ting;At alle roper høyt til ham|At han får sitte alene|At ingen snakker til ham;Man lærer språk best sammen med andre. Pek, vis og vær tålmodig.;Hva ville hjulpet deg på en ny skole?;🎒
Isak har to mammer. Ella bor med bestefar. Hva stemmer?;Begge har en familie;Bare Isak har en familie|Bare Ella har en familie|Ingen av dem har familie;Familier er ulike. En familie er de som tar vare på hverandre.;Hvem tar vare på dem?;👩‍👩‍👦 👴
Emma sier: «Alle i Norge feirer jul.» Er det riktig?;Nei, ikke alle gjør det;Ja, alle må feire jul|Ja, det står i loven|Nei, ingen feirer jul;Mange feirer jul, men ikke alle. Vær forsiktig med ordet «alle».;Passer ordet «alle»?;🎄
Noen lager vitser om språket til en i klassen. Hva er riktig?;Si at de må stoppe;Le sammen med dem|Lage en enda verre vits|Late som ingenting;Ingen skal bli ledd av på grunn av språk, hud, tro eller familie. Slutter de ikke, henter du en **voksen**.;Hvordan har den det som blir ledd av?;✋
Oldefar til Jonas snakket kvensk, men familien sluttet med det. Nå lærer Jonas ordene. Hvorfor er det fint?;Han tar vare på språket i slekta;Han må for å få lekser|Han vil lure oldefar|Han har glemt norsk;Mange lærer språket til besteforeldrene på nytt. Slik lever det videre.;Hva får Jonas vite mer om?;👴 💬
Klassen har elever med familie fra ni land. Hva kan de få ut av det?;Lære mye av hverandre;Snakke bare ett språk|Slutte å feire fester|Få ni rektorer;Når folk er ulike, kan de dele mat, sanger, ord og historier.;Hva kan du spørre de andre om?;🌍
Familien Lund har bodd i Norge i 500 år. Familien Ahmed kom for 40 år siden. Hvem hører til i Norge?;Begge familiene;Bare familien Lund|Bare familien Ahmed|Ingen av dem;Alle som bor her, er en del av samfunnet.;Handler det om hvor lenge man har bodd her?;🏠 🏡`);
const LIKT = del("Trenger mat og søvn|Har følelser|Trenger noen å være glad i|Har rett til å gå på skole|Kan bli lei seg|Trenger et trygt sted å bo|Trenger å leke"), ULIKT = del("Språket vi snakker hjemme|Festene vi feirer|Maten vi liker best|Hvor besteforeldrene bor|Hva vi tror på|Klærne vi har på fest|Hvem vi bor sammen med");
const FOLKP = paast(`+Tegnspråk er et eget språk.
+Man kan ha to språk hjemme.
+Samene er urfolk i Norge.
+Noen feirer id, og noen feirer jul.
-Alle i Norge har samme tro. = Folk i Norge har ulik tro, og noen har ingen.
-Det finnes bare ett språk i Norge. = Det snakkes mange språk i Norge.
-Alle familier er like. = Familier er ulike, og alle er like mye verdt.
+Kvensk ligner på finsk.
-Man kan bare høre til ett land. = Mange føler at de hører til flere steder.
+Jøder har bodd i Norge i over 150 år.
-Skogfinnene kom til Norge i fjor. = Skogfinnene kom for nesten 400 år siden.
+Noen flytter hit på grunn av krig.
-Tegnspråk er likt i hele verden. = Hvert land har sitt eget tegnspråk. Vårt heter norsk tegnspråk.
-Alle som er født i Norge, snakker bare norsk. = Mange snakker flere språk hjemme.
+Rom og romanifolket er to ulike folk.
-Kvener og samer er det samme folket. = Kvener og samer er to ulike folk med hvert sitt språk.`);
const SPRAAK = ["Polsk", "Arabisk", "Somali", "Samisk", "Engelsk", "Urdu", "Spansk", "Ukrainsk"];
ferdighet({
  id: "sf2-folk", fag: "samfunn", trinn: 2, kap: "Mange folk i ett land", navn: "Folk og språk i Norge", ikon: "👋", om: "Mange språk, fester og familier, og alle hører til.",
  forklar: () => [
    { t: "I Norge bor det folk med mange **språk** og **tradisjoner**. En tradisjon er noe vi gjør på samme måte år etter år.", f: F.chat([["Leyla", "Rojbaş!"], ["Zofia", "Dzień dobry!"], ["Mateo", "¡Hola!"], ["Emma", "Hei, alle sammen!"]]) },
    { t: "Noen grupper har bodd her veldig lenge: **samer**, **kvener og norskfinner**, **skogfinner**, **romanifolket**, **rom** og **jøder**.", f: F.brikker(["samer", "kvener", "jøder"], { s: 24 }) + F.brikker(["skogfinner", "rom", "romanifolket"], { s: 24, farger: ["lilla", "turkis", "rosa"] }) },
    { t: "Andre har kommet senere, fra Polen, Pakistan, Somalia, Ukraina og mange andre land. De kom for jobb, for familien eller for å være trygge.", f: kort([["💼", "jobb"], ["👨‍👩‍👧", "familie"], ["🕊️", "trygghet"]]) },
    { t: "Du kan være **flere ting** på en gang. Omar er norsk og somalisk, storebror, fotballspiller og klassens beste til å fortelle vitser.", f: kort([["🏠", "to land"], ["👦", "bror"], ["⚽", "spiller"], ["😂", "morsom"]]) },
    { t: "Vi er ulike på utsiden og i det vi gjør. Men alle trenger mat, trygghet, lek og noen å være glad i. Der er vi **like**.", f: kort([["🍞", "mat"], ["🏡", "trygghet"], ["🪁", "lek"], ["💛", "kjærlighet"]]) },
    { t: "Pass på ordet **alle**. «Alle i Norge feirer jul» er ikke riktig. **Mange** passer mye bedre!", f: F.ord([["Alle", "rod"], [" → "], ["Mange", "gronn"]], { s: 38 }) }
  ],
  oppgave(n, r) {
    const fakta = () => still(r.av(vindu(FOLKF, n, .5)), n, r, "Hva har du lært om folk i Norge?");
    const sit = () => still(r.av(vindu(FOLKSIT, n, .65)), n, r, "Hvordan ville du hatt det i den situasjonen?");
    const hilse = () => { const l = r.trekk(HILSEN, 4), x = l[0], f = F.tabell([["Språk", "Hilsen"], ...r.bland(l).map(([a, b]) => [a, b])]), h = r.av(NAVN); return r.sjanse(.5) ? { type: "valg", sp: `${h} snakker **${x[0]}**. Se i tabellen. Hvordan hilser ${h}?`, fig: f, svar: x[1], feil: l.slice(1, n < 3 ? 3 : 4).map(q => q[1]), hint: `Finn ${x[0]} i tabellen, og les bortover.`, losning: `På ${x[0]} kan man si **${x[1]}**.` } : { type: "valg", sp: `Noen sier «${x[1]}» til deg. Se i tabellen. Hvilket språk er det?`, fig: f, svar: stor1(x[0]), feil: l.slice(1, n < 3 ? 3 : 4).map(q => stor1(q[0])), hint: "Finn ordet i tabellen. Hva står foran?", losning: `«${x[1]}» er **${x[0]}**. Det sier man når man hilser.` }; };
    const lik = () => sort("Hva er likt for alle barn, og hva kan være ulikt?", ["🤝 Likt for alle", "🌈 Kan være ulikt"], [LIKT, ULIKT], n, r, "Tenk på et barn på den andre siden av jorda. Gjelder det der også?");
    const soy = () => { const q = lesSoyler(r, n, SPRAAK, "Klassen har telt hvilke språk elevene kan i tillegg til norsk.", "Noen kan flere språk. Hvor mye blir alle søylene til sammen?"); return { ...q, sp: q.sp.replace(/Hva er det (.*) av\?$/, "Hvilket språk er det $1 som kan?").replace(/Hvor mange er det her: (.*)\?$/, "Hvor mange kan $1?").replace(/ er det av (.*) enn av /, " kan $1 enn ") }; };
    return velg(r, n === 1 ? [[3, fakta], [3, hilse], [2, lik], [1.5, soy]] : n === 2 ? [[2, fakta], [2.5, hilse], [2, sit], [1.5, lik], [2, soy], [1, () => stemmer(FOLKP.slice(0, 9), n, r)]] : n === 3 ? [[3, fakta], [1, hilse], [2, sit], [2, soy], [2, () => stemmer(FOLKP, n, r)], [1, lik]] : [[3, fakta], [3, sit], [2, soy], [3, () => stemmer(FOLKP, n, r)], [n === 4 ? 1 : 0, lik]]);
  }
});

/* ---------- Venner og det å høre til ---------- */
const VENNQ = spm(`Hva gjør en god venn?;Hører på deg;Ler når du gråter|Ødelegger leken din;En god venn **hører på** og bryr seg.;Hva liker du at vennen din gjør?;👂 💛
Ella sitter alene i friminuttet og ser trist ut. Hva er fint å si?;«Vil du være med?»;«Hvorfor sitter du der?»|«Flytt deg!»;Et lite **«vil du være med?»** kan gjøre dagen mye bedre.;Hva ville du ønsket at noen sa til deg?;🧍 🙁
Noah har lånt bort ballen sin til Ali. Hva viser Noah?;At han stoler på Ali;At han ikke liker ballen|At han er sint;Når vi låner bort noe, viser vi at vi **stoler på** hverandre.;Låner du bort ting til hvem som helst?;⚽
To stykker vil leke hver sin lek. Hva er lurt?;Leke først den ene, så den andre;Slutte å være venner|Rope høyest;Å **bytte på** er rettferdig. Da får begge sin tur.;Kan begge få viljen sin, bare ikke samtidig?;🔁
Mia og Sara krangler. Mia sa noe dumt. Hva kan hjelpe?;Si unnskyld og mene det;Si at det var en spøk|Vente til Sara glemmer det;En ordentlig **unnskyld** kan reparere mye.;Hva vil Sara trenge å høre?;🩹
Kan man være uenige og fortsatt være venner?;Ja, det går helt fint;Nei, venner er alltid enige|Bare hvis man er i slekt;Venner kan mene **ulike ting** og være glade i hverandre likevel.;Er du alltid enig med de du er glad i?;🤝
Jonas og Omar vil helst være to. Lukas spør om å være med. Hva er fint å gjøre?;Finne en lek for tre;Si at leken er full|Late som de ikke hører;En lek kan nesten alltid endres, så det blir plass til én til.;Hvordan føles det å stå utenfor?;👦 👦 👦
Emma har fått en ny venn. Amina er redd for at Emma glemmer henne. Hva er sant?;Man kan ha flere gode venner;Man kan bare ha én venn|Nye venner er alltid bedre;Vennskap er ikke en kake som tar slutt. Man kan være glad i **flere**.;Kan du være glad i både mamma og bestefar?;👭
Hva vil det si å høre til?;Å føle at man er en del av noe;Å eie mange ting|Å være eldst i klassen;Å **høre til** er å kjenne at «her er jeg med, og her er jeg savnet når jeg er borte».;Tenk på klassen din, familien eller et lag.;🫂
Hvor kan man høre til?;I en familie|I en klasse|På et lag;I en brevkasse|I en vaskemaskin|I en skuff;Vi hører til mange steder på en gang.;Hvor er det folk som kjenner deg?;🏠 🏫 ⚽
Bestevennen til Isak flytter til en annen by. Hva kan de gjøre for å holde kontakten?;Skrive og ringe;Glemme hverandre fort|Bli uvenner først;Venner kan holde sammen selv om de bor langt fra hverandre.;Hvordan snakker du med noen som er langt borte?;📦 ☎️
Leah er stille i dag. Vennen hennes tror hun er sint. Hva bør vennen gjøre?;Spørre hvordan Leah har det;Bli sint tilbake|Fortelle alle at Leah er sur;Vi kan ikke se hva andre tenker. Da er det best å **spørre**.;Kan Leah være stille av andre grunner?;🤫
Hva kan gjøre at to venner krangler oftere?;At begge er slitne og sultne;At de har nok søvn|At de forteller om dagen sin;Når kroppen er **trøtt eller sulten**, blir vi lettere sure. Da hjelper det med en pause.;Når blir du selv lettest sur?;😴 🍽️
Elias ble ledd av da han leste høyt. Hva gjør en god venn?;Sier at det ikke er greit å le;Ler litt, men ikke så mye|Leser fortere selv;Når noen **sier fra**, blir det tryggere for alle.;Hva ville hjulpet Elias?;📖
Hva kan påvirke hvem man blir venner med?;At man liker det samme|At man bor nær hverandre|At man går i samme klasse;At man har likt antall tenner|At man er født på en onsdag;Vi blir ofte kjent med dem vi **møter ofte** og gjør ting sammen med.;Tenk på hvordan du ble kjent med en venn.;👧 👦
Hvem kan bestemme hvem du skal være venn med?;Det gjør du selv;Den sterkeste i klassen|Den som har flest leker;Du velger vennene dine selv. Men alle skal behandles **vennlig**, også de som ikke er vennene dine.;Hvem kjenner best hva du føler?;💭
Sara sier: «Du får ikke være vennen min hvis du leker med Ali.» Hva er det?;Å presse noen;Å være snill|Å gi et godt råd;Det er å **presse**. En god venn lar deg være sammen med andre også.;Hvordan kjennes det å måtte velge?;😟
Klassen har laget en regel: «Alle skal ha noen å være med.» Hvorfor er den lur?;Da er det ingen som blir stående alene;Da slipper man lekser|Da blir friminuttet kortere;Når alle passer på, blir det **trygt** for alle.;Hvem hjelper regelen mest?;📜
Mateo har hatt det vondt hjemme og er ofte sint på skolen. Hva stemmer?;Noe vanskelig kan ligge bak sinnet;Han vil aldri ha venner igjen|Vennene hans har skylda;Når noen har det **vanskelig**, kan det komme ut som sinne. En voksen kan hjelpe.;Hvorfor kan man bli sint når man egentlig er lei seg?;😠 💔
Klassen har en gruppe på nett. Alle er med, unntatt Omar. Hva er fint å gjøre?;Spørre om Omar kan bli med;Skrive noe morsomt om Omar|Holde det hemmelig for Omar;Å bli **holdt utenfor** på nett gjør like vondt som i skolegården.;Hvordan har Omar det når han får vite det?;📱 👥
Ali og Mia spiller sammen på nett. Ali taper og skriver noe stygt. Hva skjer med vennskapet?;Mia kan bli såret;Mia merker det ikke, for det er bare et spill|Mia blir bedre til å spille;Ord på skjerm kan **såre** like mye som ord vi sier.;Hvem leser det Ali skriver?;🎮 💬
Sara har flyttet. Hun og Ella spiller sammen på nett hver lørdag. Hva hjelper nettet dem med?;Å holde sammen;Å glemme hverandre|Å slippe å ha venner på skolen;Nettet kan holde et vennskap **levende** når man bor langt fra hverandre.;Hva får de gjort sammen?;💻 🏡
Jonas ser på mobilen hele tida når Noah er på besøk. Hva kan Noah kjenne?;At han ikke er viktig;At han har fått ny mobil|At han vil ha mer lekser;Når skjermen får all **oppmerksomhet**, kan vennen føle seg alene. Legg den bort en stund!;Hvem ser Jonas på?;📱 🧒
To venner har kranglet i flere dager og får det ikke til selv. Hva er lurt nå?;Be en voksen om hjelp;Slutte på skolen|Få hele klassen til å velge side;Det er ikke sladring å be om **hjelp**. En voksen kan høre på begge.;Hvem kan høre på begge to?;🧑‍🏫`);
const VBRA = del("Å lytte|Å dele|Å si unnskyld|Å holde det man lover|Å trøste|Å bytte på å bestemme|Å spørre hvordan det går|Å heie på den andre|Å le sammen|Å si noe hyggelig"), VDARLIG = del("Å le av noen|Å stenge noen ute|Å hviske om andre|Å bryte et løfte|Å alltid ville bestemme|Å true med å slutte å være venner|Å skylde på den andre|Å juge om noe viktig|Å ta ting uten å spørre");
const VREK = linjer(`To venner krangler om en ball.|Begge tar en pause og roer seg.|De forteller hvordan de har det.|De sier unnskyld.|De leker sammen igjen.
En ny elev kommer inn i klassen.|Mia sier hei og spør hva den nye heter.|De finner ut at begge liker å tegne.|De tegner sammen hver dag.|De er blitt gode venner.
Ali mister lua til Jonas i en sølepytt.|Jonas blir lei seg.|Ali sier unnskyld og henter den.|De vasker lua sammen.|Jonas smiler igjen.
Ella ser at Omar står alene.|Hun går bort til ham.|Hun spør om han vil være med.|Omar sier ja.|De løper til klatrestativet.
Isak får høre at vennen skal flytte.|De lager en avskjedsfest.|Flyttebilen kjører av gårde.|Isak skriver det første brevet.|Han får svar i postkassa.
Klassen ser at noen er mye alene.|De snakker om det i ringen.|De lager en vennebenk.|Noen setter seg på benken.|Flere kommer bort for å leke.`).map(del);
const VLIK = [["⚽", "fotball"], ["🎨", "å tegne"], ["🎲", "brettspill"], ["📚", "å lese"], ["🧱", "å bygge"], ["🎵", "å synge"], ["🚲", "å sykle"], ["🐶", "dyr"], ["🏊", "å svømme"], ["🍪", "å bake"]];
const HOR = spm(`Hun har på seg samme drakt som de andre og roper «Heia oss!»;Et lag;En kø|En butikk;Laget holder sammen både når de vinner og når de taper.;Hvem har like drakter?;👕 📣
De synger sammen hver tirsdag og har konsert til jul.;Et kor;Et lag|En kø;I et **kor** hører alle stemmene sammen.;De synger.;🎶
De har samme lærer og eget klasserom.;En klasse;Et kor|Et nabolag;Du hører til i **klassen** din.;Hvor har man lærer?;🏫
De spiser frokost sammen og passer på hverandre hver dag.;En familie;Et lag|En klasse;En **familie** kan være stor eller liten.;Hvem spiser du frokost med?;🥣
De bor i samme gate og hilser når de møtes.;Et nabolag;Et kor|En familie;I et **nabolag** kjenner folk hverandre litt.;De bor nær hverandre.;🏘️
De har telt, tursekker og bål, og de lærer å slå knuter.;En speidergruppe;Et kor|En skoleklasse;**Speiderne** er mye på tur sammen.;Hvem er ute og lærer om natur?;🏕️`);
ferdighet({
  id: "sf2-venner", fag: "samfunn", trinn: 2, kap: "Du og jeg", navn: "Venner og å høre til", ikon: "🤝", om: "Hva gjør vennskap sterkt, og hvordan får vi alle med?",
  forklar: () => [
    { t: "En **venn** er en du har det godt sammen med. Venner deler, ler og trøster. De trenger ikke like akkurat det samme.", f: kort([["👂", "lytte"], ["🍎", "dele"], ["🫂", "trøste"]]) },
    { t: "Å **høre til** er å kjenne at du er med. Du kan høre til i en familie, en klasse, et lag og et nabolag, alt på en gang.", f: kort([["🏠", "familie"], ["🏫", "klasse"], ["⚽", "lag"]]) },
    { t: "Alle venner krangler av og til. Trøtt, sulten eller lei deg? Da blir det lettere krangel. Ta en **pause** først.", f: kort([["😴", "trøtt"], ["😠", "krangel"], "→", ["🧘", "pause"]]) },
    { t: "Slik blir dere venner igjen: Roe dere ned, **lytte** til hverandre, og si **unnskyld** og mene det.", f: F.chat([["Mia", "Jeg ble lei meg da du gikk."], ["Sara", "Unnskyld. Jeg var sint for noe annet."], ["Mia", "Det går bra. Skal vi hoppe tau?"]]) },
    { t: "Pass på: Du kan ikke **se** hva andre tenker. Er noen stille, kan de være trøtte, sjenerte eller lei seg. Spør!", f: F.svg(300, 150, `<circle cx="150" cy="80" r="46" fill="#ffd9b0" stroke="#1d1a2f" stroke-width="3"/><path d="M134 72h.1M166 72h.1" stroke="#1d1a2f" stroke-width="8" stroke-linecap="round"/><path d="M136 100h28" stroke="#1d1a2f" stroke-width="4" stroke-linecap="round"/>` + [["trøtt?", 48, 40], ["sint?", 252, 40], ["sjenert?", 46, 120], ["lei seg?", 254, 120]].map(([t, x, y], i) => A.inn(F.tx(x, y, t, { s: 20, f: ["bla", "rod", "gronn", "lilla"][i] }), .4 + i * .5)).join(""), { maks: 420 }) }
  ],
  oppgave(n, r) {
    const sit = () => still(r.av(vindu(VENNQ, n, .55)), n, r, "Hvordan ville du hatt det hvis det var deg?");
    const sorter = () => sort("Hva gjør et vennskap sterkere, og hva kan såre?", ["💪 Sterkere", "💔 Kan såre"], [VBRA, VDARLIG], n, r, "Tenk på hvordan den andre har det etterpå.");
    // Hvem liker det samme? Les av i en tabell
    const samme = () => { const m = n < 3 ? 4 : 5, h = r.trekk(NAVN, m), [felles, ...andre] = r.trekk(VLIK, m), l = [felles, felles, ...andre.slice(0, m - 2)], rek = r.bland(h.map((x, i) => [x, i])); const f = F.tabell([["Navn", "Liker"], ...rek.map(([x, i]) => [x, `${l[i][0]} ${l[i][1]}`])]); if (n > 2 && r.sjanse(.5)) return { type: "valg", sp: "Hvilke to kan finne på noe begge liker?", fig: f, svar: `${h[0]} og ${h[1]}`, feil: r.trekk([`${h[0]} og ${h[2]}`, `${h[1]} og ${h[3]}`, `${h[2]} og ${h[3]}`], n < 3 ? 2 : 3), hint: "Se etter to like bilder i tabellen.", losning: `Både ${h[0]} og ${h[1]} liker **${felles[1]}**.` }; return { type: "valg", sp: `${h[0]} vil gjerne finne en å gjøre noe sammen med. Hvem liker det samme som ${h[0]}?`, fig: f, svar: h[1], feil: r.trekk(h.slice(2), n < 3 ? 2 : 3), hint: `Finn ${h[0]} i tabellen. Hvilket bilde står der?`, losning: `Både ${h[0]} og ${h[1]} liker **${felles[1]}**.` }; };
    const rek = () => { const l = r.av(VREK), k = n < 4 ? l.filter((x, i) => i !== 1 && (n > 2 || i !== 3)) : l; return { type: "rekke", sp: "Hva skjer først, og hva skjer til slutt?", svar: k, hint: "Finn det som starter historien.", losning: `Slik gikk det: ${k.join(" ")}` }; };
    const gruppe = () => { const q = r.av(HOR); return { ...still(q, n, r), sp: `Hva slags gruppe er dette? «${q.sp}»` }; };
    return velg(r, n === 1 ? [[4, sit], [2, sorter], [3, samme], [1.5, gruppe]] : n === 2 ? [[4, sit], [2, sorter], [2, samme], [1.5, gruppe], [1.5, rek]] : n === 3 ? [[4, sit], [2, sorter], [2, samme], [2, rek]] : [[5, sit], [2, sorter], [1.5, samme], [2, rek]]);
  }
});

/* ---------- Følelser og grenser ---------- */
const FOL = [["glad", "😀"], ["lei seg", "😢"], ["sint", "😠"], ["redd", "😨"], ["overrasket", "😲"], ["flau", "😳"], ["stolt", "😌"], ["spent", "😬"]];
const FOLS = linjer(`Ali får klem av bestemor, som har vært lenge borte.;glad
Mia har mistet kosedyret sitt.;lei seg
Noen ødela sandslottet til Noah med vilje.;sint
Sara hører et høyt smell i mørket.;redd
Omar åpner døra, og alle roper «Gratulerer!».;overrasket
Ella snublet foran hele klassen.;flau
Jonas har klart å sykle uten støttehjul for første gang.;stolt
I morgen skal Amina på flytur for aller første gang.;spent
Hunden til Lukas er syk.;lei seg
Noen tok plassen til Emma uten å spørre.;sint
Isak finner ei gammel dukke på loftet, og den begynner å snakke!;overrasket
Leah har laget en tegning som henger på veggen i gangen.;stolt
Zofia sa feil navn til læreren, og alle hørte det.;flau
Elias går forbi en stor hund som knurrer.;redd
Ingrid får vite at bestevennen kommer på besøk.;glad
Om fem minutter skal Mateo synge på scenen.;spent`).map(l => l.split(";"));
const GRENS = spm(`Ali vil gi Sara en klem. Hva gjør han først?;Spør om det er greit;Klemmer med en gang|Teller til ti;Kroppen er Saras. Derfor **spør** vi først.;Hvem bestemmer over kroppen til Sara?;🤗
Emma sier: «Slutt å kile meg!» Hva skal du gjøre?;Stoppe med en gang;Kile litt til|Kile en annen;Når noen sier **stopp**, stopper vi med en gang. Også når det var gøy først.;Hva betyr «slutt»?;✋
Hvem bestemmer over kroppen din?;Jeg;Den som er størst|Bestevennen min;**Du** bestemmer over din egen kropp.;Hvem er det som bor i kroppen din?;💪
Noah pleier å si ja til klem. I dag sier han nei. Hva stemmer?;Nei er nei, også i dag;Han må si ja som før|Han har glemt reglene;Vi kan **ombestemme oss**. Et ja i går er ikke et ja i dag.;Må man alltid ha lyst på det samme?;🙅
Mia svarer «Eh … vet ikke …» når du spør om en klem. Hva betyr det?;Det er ikke et ja;Det er et ja|Hun hørte ikke hva du sa;Er du usikker, er svaret **ikke ja**. Da lar vi være.;Hørtes hun sikker ut?;😕
Omar snur seg bort og krysser armene når noen vil holde rundt ham. Hva sier kroppen hans?;«Jeg vil ikke.»;«Kom nærmere!»|«Jeg er sulten.»;Vi sier mye med **kroppen**. Se etter tegn, og spør hvis du er i tvil.;Trekker han seg mot eller vekk?;🙅
Tante vil ha et kyss på kinnet. Du har ikke lyst. Hva kan du gjøre?;Vinke i stedet;Kysse henne likevel|Gjemme deg hele dagen;Du kan være hyggelig på **din** måte: vinke, smile eller gi en high five.;Finnes det en annen måte å hilse på?;👋
Hvilke deler av kroppen er private?;De som badetøyet dekker;Hender og føtter|Nese og ører;Det som er under badetøyet, er **privat**. Der skal ingen ta på deg uten at du trenger hjelp, for eksempel hos legen.;Hva dekker vi til når vi bader?;🩱 🩳
Legen må undersøke magen din. Hva gjør en god lege først?;Forteller hva som skal skje;Sier at du må være stille|Lar være å si noe;Legen skal **forklare og spørre**, og en trygg voksen kan være med.;Hva ville gjort deg trygg?;🩺
Hva er en god hemmelighet?;En overraskelse til bursdagen;Noe du ikke får si til mamma|Noe som gir vondt i magen;En **god hemmelighet** er gøy, og alle får vite den etterpå.;Hvilken hemmelighet blir alle glade av?;🎁
En hemmelighet gir deg vondt i magen. Hva gjør du?;Forteller den til en trygg voksen;Holder tett for alltid|Skriver den på tavla;**Vonde hemmeligheter** skal man alltid få fortelle. Det er aldri din feil.;Hvem kan hjelpe deg å bære den?;😣
Noen gjør noe med kroppen din som ikke er greit. Hvem har skylda?;Den som gjorde det;Den som ble utsatt for det|Den som forteller om det;Det er **aldri barnets feil**. Fortell det til en voksen du stoler på.;Hvem gjorde noe galt?;💛
Den første voksne du forteller det til, forstår deg ikke. Hva gjør du?;Forteller det til en annen voksen;Gir opp|Later som det ikke har skjedd;Fortell det videre **til noen hjelper**. Det kan være læreren, helsesykepleieren eller Alarmtelefonen 116 111.;Finnes det flere som kan hjelpe?;☎️
Hvem kan du ringe gratis hvis en voksen gjør deg noe vondt?;Alarmtelefonen 116 111;Kinoen|Værmeldingen;**116 111** er for barn og unge. De svarer hele døgnet, og det er gratis.;Det er et nummer med bare seks tall.;☎️
Kan man være både glad og lei seg på en gang?;Ja, det er helt vanlig;Nei, det går ikke|Bare når man er voksen;Vi kan ha **flere følelser** samtidig. Kanskje gleder du deg til å flytte, men er også trist.;Tenk på siste dag i en fin ferie.;😊 😢
Er det greit å være sint?;Ja, men ikke å slå;Nei, det er forbudt|Ja, og da er det lov å slå;Alle følelser er lov. Men vi kan ikke **gjøre** hva som helst når vi er sinte.;Er følelsen og det du gjør, det samme?;😠
Hvem kan være forelsket?;Både barn og voksne;Bare voksne|Bare de på film;Noen blir forelsket som barn, noen senere, og noen blir det ikke. Man kan bli forelsket i en **gutt** eller en **jente**.;Er det en regel for det?;🥰
Klassen sier at Leah er forelsket i Jonas, og ler. Hva er best å gjøre?;La være å erte med det;Synge en sang om det|Fortelle det til alle;Følelsene til andre er **deres egne**. Erting kan gjøre vondt.;Hvem bestemmer om Leah vil fortelle det?;💗
Isak liker å danse, og Ella liker å skru på sykler. Hva stemmer?;Begge kan like hva de vil;Isak må velge noe annet|Ella må velge noe annet;Alle kan like **alt**. Det er ikke noe som bare er for gutter eller bare for jenter.;Er det noen regel for hva man kan like?;💃 🔧`);
const JA = del("«Ja, gjerne!»|«Ja, kom!»|Nikker og smiler|Strekker armene mot deg|«Det vil jeg!»|«Ja, vi klemmer!»"), IKKEJA = del("«Nei.»|«Vet ikke helt …»|Snur seg bort|«Kanskje senere.»|Sier ingenting|Går et skritt bakover|«Ikke nå.»|Rister på hodet|Blir helt stiv");
const HGOD = del("Vi lager frokost på senga til mamma|Jeg vet hva Ali får i gave|Klassen skal synge for læreren|Vi har planlagt en fest for bestefar|Jeg har gjemt et påskeegg til lillebror|Vi øver på en overraskelse"), HVOND = del("En voksen sier: «Dette må du aldri si til noen»|Noen slår meg når ingen ser det|Noen truer meg hvis jeg sier det|Noen tar på meg der jeg ikke vil|Jeg får gaver for å tie stille|En stor gutt tar pengene mine hver dag");
const TRYGG = del("Læreren|En voksen hjemme du stoler på|Helsesykepleieren|Bestemor|En tante du stoler på|Treneren du stoler på|Alarmtelefonen 116 111"), IKKETRYGG = del("En fremmed på nettet|Et kosedyr|Lillebror på tre år|En figur i en film|En du ikke kjenner på bussen");
ferdighet({
  id: "sf2-grenser", fag: "samfunn", trinn: 2, kap: "Du og jeg", navn: "Følelser og grenser", ikon: "✋", om: "Kjenn følelsene dine, si ja og nei, og vit hvem som hjelper.",
  forklar: () => [
    { t: "Alle har **følelser**, og alle følelser er lov. Vi kan være glade, sinte, redde og stolte. Av og til to ting på en gang!", f: rad([em("😀", 60), em("😠", 60), em("😨", 60), em("😢", 60)]) },
    { t: "Kroppen din er **din**. Du bestemmer hvem som får gi deg en klem. Andre bestemmer over sin kropp.", f: F.chat([["Ali", "Får jeg gi deg en klem?"], ["Sara", "Nei, men du kan få en high five!"], ["Ali", "Den er god!"]]) },
    { t: "Et **ja** er tydelig og glad. «Kanskje», «vet ikke» eller stillhet er **ikke** et ja. Da lar vi være.", f: kort([["👍", "ja!"], ["😕", "ikke ja"], ["✋", "nei"]]) },
    { t: "Kroppen har noen **private** steder. Det er de badetøyet dekker. De har ordentlige navn, som rumpe, penis og vulva. Der skal ingen ta på deg, bortsett fra når du trenger hjelp, og da kan du spørre hvorfor.", f: rad([em("🩱", 66), em("🩳", 66)]) },
    { t: "En overraskelse er en **god** hemmelighet. Gir hemmeligheten deg vondt i magen, er den **vond**. Den skal du få fortelle til noen.", f: kort([["🎁", "god"], ["😣", "vond"], "→", ["🧑‍🏫", "fortell"]]) },
    { t: "Husk: Det er **aldri** din feil hvis noen gjør deg noe vondt. Fortell det til en trygg voksen. Du kan også ringe **116 111**. Der svarer de hele døgnet.", f: F.brikker(["116 111"], { s: 36, farger: ["lilla"] }) }
  ],
  oppgave(n, r) {
    const folelse = () => { const [s, f] = r.av(FOLS), N = { glad: "sint|redd|lei seg", "lei seg": "glad|stolt", sint: "glad|stolt|spent", redd: "stolt|glad", overrasket: "lei seg|sint", flau: "stolt|glad", stolt: "redd|lei seg|sint", spent: "sint|lei seg|overrasket" }, vis = x => bi(FOL.find(q => q[0] === x)[1], stor1(x)); return { type: "valg", sp: `${s} Hva føler ${s.match(new RegExp(NAVN.join("|")))[0]} nå, tror du?`, svar: vis(f), feil: r.trekk(del(N[f]), 2).map(vis), hint: "Hvordan ville du hatt det?", losning: `De fleste ville nok blitt **${f === "lei seg" ? "lei seg" : f}** da. Men folk kan kjenne ulike ting.` }; };
    const sit = () => still(r.av(vindu(GRENS, n, .55)), n, r, "Tenk på hvem som bestemmer over kroppen, og hvem som kan hjelpe.");
    const jaja = () => sort("Du spør: «Kan jeg få en klem?» Hvilke svar er et ja?", ["👍 Det er ja", "✋ Det er ikke ja"], [JA, IKKEJA], n, r, "Et ja er tydelig. Er du usikker, er det ikke et ja.");
    const hem = () => sort("Er det en god hemmelighet, eller en du bør fortelle?", ["🎁 God hemmelighet", "🧑‍🏫 Fortell en voksen"], [HGOD, HVOND], n, r, "Blir noen glade til slutt? Eller får du vondt i magen?");
    const hjelp = () => { const a = r.trekk(TRYGG, n < 4 ? 2 : 3), b = r.trekk(IKKETRYGG, n < 4 ? 2 : 3); return { type: "flervalg", sp: "Du har det vondt og trenger hjelp. Hvem kan hjelpe deg? Velg alle som passer.", riktige: a, feil: b, hint: "Hvem er voksen, og hvem kan du stole på?", losning: `Disse kan hjelpe: ${og(a.map(x => `**${x}**`))}. På **116 111** svarer de hele døgnet, og det er gratis.` }; };
    return velg(r, n === 1 ? [[5, folelse], [4, sit], [1.5, jaja]] : n === 2 ? [[3, folelse], [4, sit], [2, jaja], [1.5, hjelp]] : n === 3 ? [[5, sit], [2, jaja], [2, hem], [1.5, hjelp]] : [[5, sit], [1.5, jaja], [2.5, hem], [2, hjelp]]);
  }
});

/* ---------- Ulike meninger og valg ---------- */
const FAKTA = del("Sola er en stjerne.|En uke har sju dager.|Oslo er en by.|Kua gir melk.|Is smelter i varmen.|En sykkel har to hjul.|Fisker lever i vann.|Skolen vår har en gymsal.|Katter har pels.|Det regnet i går.|Bussen går klokka åtte.|Det går 24 elever i klassen.|Norge har en konge.|Trær vokser oppover."), MENING = del("Sola er finere enn månen.|Mandag er den kjedeligste dagen.|Oslo er den beste byen.|Melk smaker godt.|Vinteren er best.|Det er gøy å sykle.|Fisk er ekkelt.|Gym er det beste faget.|Katter er søtere enn hunder.|Regn er kjipt.|Det er kjedelig å ta bussen.|Klassen vår er best.|Blått er den fineste fargen.|Det er deilig å være i skogen.");
// Tema: spørsmål, bilde, grunner for, grunner mot. Alle grunnene er slike som barn kan mene, og ingen av sidene er «riktig».
const TEMA = linjer(`Bør klassen ha et kjæledyr?;🐹;Da lærer vi å ta ansvar|Det er koselig å ha et dyr der|Vi kan lære mye om dyr;Noen er allergiske mot dyr|Dyret blir alene i helgene|Det koster penger å kjøpe fôr
Bør skolen starte klokka ni?;⏰;Da får vi sove lenger|Da er det lysere ute om vinteren|Vi blir mindre trøtte i timen;Da slutter skolen senere på dagen|Noen foreldre må tidlig på jobb|Det blir mindre tid til å leke etterpå
Bør alle på skolen ha skoleuniform?;👕;Da slipper man å velge klær|Da ser ingen hvem som har dyre klær|Man ser hvem som går på skolen;Da får man ikke bruke yndlingsgenseren|Mange liker å velge klær selv|Uniform kan klø og være ubehagelig
Bør vi ha lekser?;📚;Da får vi øvd litt ekstra|Foreldrene ser hva vi lærer|Vi lærer å jobbe på egen hånd;Da får vi mindre tid til å leke|Noen har ingen som kan hjelpe hjemme|Man kan være sliten etter skolen
Bør det være lov å ha med leker på skolen?;🧸;Det blir gøy i friminuttet|Man kan vise fram noe man er glad i|En leke kan hjelpe når man er ny;Leker kan bli borte|Leker kan bli ødelagt|Noen kan bli lei seg hvis de ikke har leker
Bør klassen gå på tur i regnvær?;🌧️;Frisk luft er godt uansett vær|Det er gøy å hoppe i sølepytter|Vi har jo regntøy;Man kan bli våt og kald|Matpakken blir våt|Noen har ikke gode regnklær
Bør skolen servere varm lunsj?;🍲;Da får alle nok mat|Ingen glemmer matpakken hjemme|Vi får smake ny mat;Det koster mye å lage maten|Noen liker best sin egen matpakke|Det tar tid å stå i matkø
Bør vi ha katt hjemme?;🐱;En katt er myk og god|Da får vi noen å kose med|Barna lærer å passe på;Katten må ha mat hver dag|Noen må passe den når vi reiser|Lillesøster får kløe i nesa av katter`).map(l => { const [sp, e, a, b] = l.split(";"); return { sp, e, a: del(a), b: del(b) }; });
// Hva bestemte valget? Fire slags grunner.
const VGRUNN = ["🌦️ Været", "💰 Prisen", "⏱️ Tida", "💛 Andre folk"], VALGS = linjer(`0;Ali tar på seg støvler fordi det høljer ned.
0;Klassen blir inne fordi det er lyn og torden.
0;Familien reiser på badetur fordi det er varmt.
0;Mia tar akebrettet med fordi det har snødd.
0;Fiskeren blir på land fordi det blåser kraftig.
1;Far kjøper de billige eplene.
1;Sara velger en brukt sykkel, for den nye er for dyr.
1;Omar kjøper ikke is, for den koster for mye.
1;Familien låner telt, for det er dyrt å kjøpe.
1;Klassen velger en gratis tur til skogen.
2;Ella tar bussen, for det går fortere enn å gå.
2;Noah spiser brødskive, for treningen starter snart.
2;Mor lager suppe, for hun må rekke et møte.
2;Jonas går rett hjem, for middagen er klar klokka fire.
2;Lærer Kari korter ned historien, for det ringer snart.
3;Leah velger å bli hjemme fordi lillebror er syk.
3;Lukas prøver håndball fordi vennene hans spiller.
3;Amina lager en ekstra kake til naboen, som er alene.
3;Isak går en omvei for å følge den nye gutten hjem.
3;Emma synger lavt fordi babyen sover.`).map(l => { const [k, t] = l.split(";"); return [t, +k]; });
const MENQ = spm(`Emma liker vinteren best. Ali liker sommeren best. Hvem har rett?;Begge, for det er meninger;Bare Emma|Bare Ali;Hva man **liker best**, er en mening. Da kan begge ha rett for seg selv.;Kan det være ulikt fra person til person?;❄️ ☀️
Hva kaller vi en grunn for det man mener?;Et argument;En gåte|En regel;Et **argument** er en grunn. Det starter ofte med «fordi».;«Jeg mener dette fordi …»;💬
Hvilket ord viser at det kommer en grunn?;Fordi;Kanskje|Aldri;Etter **fordi** kommer grunnen.;Hva svarer du når noen spør «hvorfor»?;💡
Noah vil ikke ha hund. Han er redd for hunder. Hva påvirker det Noah mener?;Det han føler;Det hunden heter|Det han fikk til middag;**Følelser** påvirker ofte hva vi mener.;Hvorfor vil han ikke ha hund?;🐕
Familien til Zofia spiser fisk på julaften. Familien til Jonas spiser ribbe. Hvorfor velger de ulikt?;De har ulike tradisjoner;Den ene familien tar feil|De har ulik adresse;Vi velger ofte det vi er **vant til** hjemmefra.;Hvor har de lært hva de skal spise?;🐟 🍖
Sara er uenig med Omar. Hva er en fin måte å si det på?;«Jeg ser det litt annerledes.»;«Du er dum.»|«Nå må du tie stille!»;Vi kan være uenige om **saken** og likevel være hyggelige mot hverandre.;Hvordan vil du at andre skal si det til deg?;🗣️
Hvordan kan du forstå hvorfor noen mener noe annet enn deg?;Spørre dem hvorfor;Gjette at de er sure|Snakke høyere;Når vi **spør og lytter**, forstår vi mer.;Hvem vet best hvorfor de mener det?;👂
Vi har råd til én ting: en ny ball eller et nytt hoppetau. Tre vil ha ball, og to vil ha tau. Hva er rettferdig?;Snakke sammen og så stemme;Den som roper høyest, bestemmer|Ingen får noe;Når alle får si sin mening først, blir valget mer **rettferdig**.;Hvordan får alle være med?;⚽
Hva er et kompromiss?;Begge gir seg litt;Den ene får alt|Ingen snakker sammen;Et **kompromiss** er en løsning der alle får litt av det de ville.;Tenk: først din lek, så min lek.;🤝
Mia vil se film, og Ella vil spille. De har to timer. Hva er et kompromiss?;En kort film og så et spill;Bare film i to timer|Gå hver til sitt;I et **kompromiss** får begge noe av det de vil.;Får begge litt?;🎬 🎲
Kan man skifte mening?;Ja, når man lærer noe nytt;Nei, det er juks|Bare en gang i året;Det er klokt å **skifte mening** når man får vite mer.;Har du likt noe du ikke likte før?;🔄
To barn i ulike land velger ulik frokost: ris og brødskive. Hvorfor?;De spiser det som er vanlig der;Det ene barnet tar feil|Ris er bare til middag;Hva som er vanlig, er **ulikt fra sted til sted**.;Hva er vanlig frokost hjemme hos deg?;🍚 🍞
Lukas vil bygge skatepark. Naboen Per på 80 vil ha benker og trær. Hvorfor er de uenige?;De trenger ulike ting;Per liker ikke barn|Lukas liker ikke trær;Folk i ulik **alder** trenger og liker ofte ulike ting.;Hva vil Lukas gjøre i parken? Hva vil Per?;🛹 🌳
Alle vennene til Leah vil ha rosa sekk. Leah vil egentlig ha grønn, men velger rosa. Hva påvirket valget?;Vennene hennes;Været den dagen|Prisen på sekken;Vi blir lett **påvirket** av vennene våre. Det er lov å velge annerledes.;Hvorfor tok hun ikke den grønne?;🎒
Hva er lurt å gjøre før man bestemmer seg for noe viktig?;Tenke på hva som er bra og dårlig;Velge det første man ser|Gjøre som den som roper høyest;Å se på **begge sider** gjør valget bedre.;Har valget både gode og dårlige sider?;⚖️
Sier noen noe som sårer eller truer andre, hva gjelder da?;Det er ikke greit;Det er bare en mening|Man må være enig;Vi har lov til å **mene ulikt**, men ikke til å true eller plage andre.;Hvordan får den andre det?;✋`);
const DEB = linjer(`Vi bør ha mer gym;kroppen trenger å røre seg;🏃|gymsalen er stor|gym har tre bokstaver
Vi bør plante et tre;treet gir skygge om sommeren;🌳|trær har røtter|jeg har en grønn lue
Vi bør ha flere bøker;da finner alle noe de liker;📚|bøker har sider|en bok kan være blå
Vi bør kaste mindre mat;det er bra for jorda;🍎|epler kan være røde|vi har en stor kjøleskapsdør
Vi bør ha en vennebenk;da slipper noen å være alene;🪑|benker er laget av tre|en benk kan man sitte på
Vi bør gå til skolen;det gir mindre biltrafikk;🚶|skolen har tak|sko har lisser
Vi bør ha vannflaske i sekken;kroppen trenger vann;💧|vann er vått|flasker kan være runde
Vi bør ha en musikkdag;alle får høre ny musikk;🎵|musikk kommer fra høyttalere|en tromme er rund
Vi bør lære å svømme;det gjør oss tryggere ved vannet;🏊|badebukser kan være blå|svømmehaller har dører
Vi bør så blomster;biene trenger mat;🐝|blomster har stilk|gult er en farge`).map(l => { const [q, f2, f3] = l.split("|"), [m, g, e] = q.split(";"); return { m, g, e, f: [f2, f3] }; });
ferdighet({
  id: "sf2-meninger", fag: "samfunn", trinn: 2, kap: "Du og jeg", navn: "Ulike meninger og valg", ikon: "💬", om: "Hvorfor mener og velger vi ulikt, og hvordan er vi uenige på en fin måte?",
  forklar: () => [
    { t: "Et **faktum** er noe vi kan sjekke. «En uke har sju dager.» En **mening** er hva noen synes. «Lørdag er best!»", f: kort([["🔎", "kan sjekkes"], ["💭", "synes"]]) },
    { t: "Vi mener ulike ting fordi vi er ulike. Det kan komme av hva vi har **opplevd**, hva vi **føler**, og hva vi er **vant til**.", f: kort([["👣", "opplevd"], ["💛", "føler"], ["🏠", "vant til"]]) },
    { t: "Vil du at andre skal forstå deg? Si **fordi**! Da får de vite grunnen din.", f: F.chat([["Noah", "Jeg vil ikke bade i dag."], ["Ella", "Hvorfor ikke?"], ["Noah", "Fordi jeg fryser."], ["Ella", "Å, da skjønner jeg!"]]) },
    { t: "Er dere uenige? Finn et **kompromiss**. Da gir begge seg litt, og begge får litt.", f: kort([["⚽", "først"], "→", ["🎨", "så"], "→", ["😀", "begge"]]) },
    { t: "Pass på: Vær uenig i **saken**, ikke slem mot **personen**. Og det er lov å skifte mening når du lærer noe nytt.", f: F.ord([["«Du er dum»", "rod"], [" ✗  "], ["«Jeg er uenig»", "gronn"], [" ✓"]], { s: 24 }) }
  ],
  oppgave(n, r) {
    const fm = () => r.sjanse(.45) ? (() => { const vm = r.sjanse(.5), [a, b] = vm ? [MENING, FAKTA] : [FAKTA, MENING], s = r.av(a); return { type: "valg", sp: vm ? "Hvilken setning er en **mening**?" : "Hvilken setning er **fakta**, noe vi kan sjekke?", svar: s, feil: r.trekk(b, n < 3 ? 2 : 3), hint: "Kan du sjekke om det er sant? Da er det fakta. Synes noen det? Da er det en mening.", losning: vm ? `«${s}» er noe noen **synes**. Andre kan være uenige.` : `«${s}» kan vi **sjekke**.` }; })() : sort("Er det fakta eller en mening?", ["🔎 Fakta", "💭 Mening"], [FAKTA, MENING], n, r, "Kan du sjekke om det er sant? Da er det fakta. Synes noen det? Da er det en mening.");
    const sit = () => still(r.av(vindu(MENQ, n, .55)), n, r, "Tenk på hvorfor folk mener det de gjør.");
    const forMot = () => { const t = r.av(TEMA); if (r.sjanse(.5)) return { ...sort(`${t.sp} Hvem er for, og hvem er mot?`, ["👍 For", "👎 Mot"], [t.a, t.b], n, r, "Er dette en grunn til å si ja eller nei?"), fig: fig(t.e) }; const ja = r.sjanse(.5), [a, b] = ja ? [t.a, t.b] : [t.b, t.a], s = r.av(a); return { type: "valg", sp: `${t.sp} Hva kan en som svarer **${ja ? "ja" : "nei"}**, si?`, fig: fig(t.e), svar: s, feil: r.trekk(b, 2 + (n > 3)), hint: `Hvilken grunn passer for en som vil si ${ja ? "ja" : "nei"}?`, losning: `«${s}» er en grunn til å si **${ja ? "ja" : "nei"}**. De andre er grunner til å si ${ja ? "nei" : "ja"}.` }; };
    // Hva kan alle være med på? Les tabellen
    const felles = () => { const N = n < 3 ? 2 : n < 5 ? 3 : 4, h = r.trekk(NAVN, N), A = r.trekk(del("🏊|⚽|🎲|🎨|🚲|🎬|🍪|🧱|⛸️|🎣"), n < 3 ? 3 : 4), ok = r.hel(0, A.length - 1), rader = h.map(() => A.map(() => r.sjanse(.6))); rader.forEach(x => { x[ok] = true; }); A.forEach((a, i) => { if (i !== ok && rader.every(x => x[i])) rader[r.hel(0, N - 1)][i] = false; }); const O = { "🏊": "bade", "⚽": "spille fotball", "🎲": "spille spill", "🎨": "male", "🚲": "sykle", "🎬": "se film", "🍪": "bake", "🧱": "bygge", "⛸️": "gå på skøyter", "🎣": "fiske" }; return { type: "valg", sp: N === 2 ? `Hva har både ${h[0]} og ${h[1]} lyst til?` : "Hva er det **alle** kan si ja til?", fig: F.tabell([["Navn", ...A], ...h.map((x, i) => [x, ...rader[i].map(q => q ? "👍" : "👎")])]), svar: bi(A[ok], stor1(O[A[ok]])), feil: r.trekk(A.filter((x, i) => i !== ok), n < 3 ? 2 : 3).map(x => bi(x, stor1(O[x]))), hint: "Se nedover under hvert bilde. Hvor er det bare tommel opp?", losning: `Under ${A[ok]} er det tommel opp hos alle. De kan **${O[A[ok]]}** sammen.` }; };
    const hvorfor = () => { if (r.sjanse(.5)) { const [t, k] = r.av(VALGS); return { type: "valg", sp: `${t} Hva bestemte valget?`, valg: VGRUNN, svar: VGRUNN[k], hint: "Finn grunnen i setningen.", losning: `Det var **${VGRUNN[k].split(" ").slice(1).join(" ").toLowerCase()}** som bestemte mest her.` }; } const [a, b] = r.trekk([0, 1, 2, 3], 2), v = [a, b].flatMap((k, i) => r.trekk(VALGS.filter(x => x[1] === k), 2 + (n > 4)).map(x => [x[0], i])); return { type: "sorter", sp: "Hva bestemte valget mest?", kurver: [VGRUNN[a], VGRUNN[b]], ting: r.bland(v), hint: "Se etter grunnen: Hvorfor gjorde de det?", losning: [a, b].map((k, i) => `**${VGRUNN[k]}:** ${v.filter(x => x[1] === i).map(x => x[0]).join(" ")}`).join("\n") }; };
    const grunn = () => { const d = r.av(DEB); return { type: "valg", sp: `«${d.m} **fordi** …» Hva er den beste grunnen?`, fig: fig(d.e), svar: d.g, feil: r.bland(d.f), hint: "En god grunn forklarer hvorfor det er lurt.", losning: `«${d.m} fordi ${d.g}.» De andre er sanne, men de forklarer ikke hvorfor.` }; };
    return velg(r, n === 1 ? [[4, fm], [3, felles], [2, sit], [1.5, grunn]] : n === 2 ? [[3, fm], [2.5, felles], [2.5, sit], [2, grunn], [1.5, hvorfor]] : n === 3 ? [[1.5, fm], [2, felles], [3, sit], [2, hvorfor], [2, forMot], [1, grunn]] : [[1, fm], [2, felles], [3, sit], [2, hvorfor], [3, forMot]]);
  }
});

/* ---------- Sammen på nett ---------- */
const DELE = del("Et bilde av en tegning du har laget|Hvilken farge du liker best|En vits|Et bilde av solnedgangen|Hvilken bok du liker|En oppskrift på boller|Et bilde av hytta i leken din|Hvilket dyr du liker best"), IKKED = del("Passordet ditt|Adressen din|Telefonnummeret til mamma|Et bilde av en venn som ikke har sagt ja|Når familien er bortreist|Koden til mobilen|Et bilde av noen som gråter|Hvilken skole du går på");
const NFINT = del("Snakke med bestefar i et annet land|Lære å folde papirfly av en film|Spille sammen selv om man er syk hjemme|Sende bilde av en tegning til tante|Finne ut hva en axolotl er|Lese høyt for hverandre på skjerm|Skrive en historie sammen|Se ansiktet til noen som er langt borte"), NVANSK = del("Noen misforstår en melding|Noen blir holdt utenfor en gruppe|Man glemmer tida og sover for lite|Et bilde sprer seg til mange|En voksen later som han er et barn|Noen skriver noe stygt|Man ser noe som er skummelt|Noen lurer til seg passordet ditt");
// Samtaler på skjerm: navn: tekst / navn: tekst ; spørsmål ; svar ; galt|galt|galt ; løsning ; hint
const CHAT = linjer(`Ali: Kan jeg legge ut bildet av deg?/Mia: Nei, jeg vil ikke det.;Hva gjør Ali nå?;Lar være å legge det ut;Legger det ut likevel|Legger det ut om natta;Det er **Mia** som bestemmer over bilder av seg selv.;Hvem er på bildet?
Sara: Jeg vant! Du tapte!!!/Noah: …;Hvordan har nok Noah det?;Han er kanskje lei seg;Han er stolt|Han er sulten;Noah svarer ikke. På skjermen **ser vi ikke** ansiktet hans. Spør hvordan det går!;Hva kan det bety at han ikke svarer?
Fremmed: Hei! Hvor gammel er du? Hvor bor du?/Du: …;Hva gjør du?;Svarer ikke og sier fra;Skriver adressen din|Sender et bilde av huset;Du vet ikke **hvem** det er. Vis meldingen til en voksen.;Kjenner du den som spør?
Ella: Vil du være med i spillet vårt?/Omar: Ja! Kan Leah også være med?/Ella: Klart det!;Hva gjorde Ella og Omar?;Tok med flere;Stengte noen ute|Lurte Leah;Det er fint å **ta med** flere, også på nett.;Hva skjedde med Leah?
Jonas: Den lua var stygg/Emma: Au. Den var fra bestemor.;Hva kan Jonas skrive nå?;«Unnskyld. Det var ikke snilt sagt.»;«Haha, enda verre!»|«Slutt å mase, det var bare sant!»;En **unnskyld** hjelper på nett også. Enda bedre er det å si det når de møtes.;Hva trenger Emma å høre?
Lukas: Gi meg passordet ditt, så gir jeg deg 1000 mynter!/Isak: Hmm …;Hva er lurest for Isak?;Si nei;Gi bort passordet|Gi bort halve passordet;**Passord** deler vi ikke med venner heller. Bare med en voksen hjemme.;Hva kan den andre gjøre med passordet?
Amina: Kommer du?/Zofia: Nei./Amina: Hvorfor er du sur?/Zofia: Er ikke sur. Må på trening!;Hva skjedde her?;En misforståelse;En krangel om trening|En hemmelig kode;Et kort «nei» kan **høres surt ut** når vi ikke hører stemmen.;Var Zofia sur på ordentlig?
Mateo: Se på bildet av Ali! Send det videre!/Elias: Vet Ali om det?;Hva gjør Elias bra?;Tenker på Ali;Sender bildet til flere|Ler av bildet;Elias **stopper opp** og spør. Slik sprer ikke bildet seg.;Hvem kan bli lei seg?
Leah: Jeg er syk i dag/Sara: God bedring! Skal vi tegne sammen på skjerm?;Hva er fint med dette?;De er sammen selv om en er syk;Leah slipper å bli frisk|Sara slipper å gå på skolen;Nettet gjør at vi kan være **sammen** når vi ikke kan møtes.;Kan de møtes i dag?
Noah: Alle i klassen er med i gruppa/Noah: Bare ikke Ingrid, hihi;Hva er galt her?;Noen blir holdt utenfor med vilje;Gruppa har for mange med|Noah skriver for lange setninger;Å **stenge noen ute** på nett gjør like vondt som i skolegården.;Hvordan har Ingrid det når hun får vite det?
Ukjent: Ikke si dette til mamma og pappa!/Du: …;Hva gjør du?;Viser det til en voksen;Holder det hemmelig|Spør hva hemmeligheten er;Når noen ber deg holde noe **hemmelig** for de voksne, skal du alltid fortelle det.;Hvorfor vil de ikke at voksne skal vite det?
Omar: Bestemor i Somalia ringte med bilde i går!/Mia: Så gøy! Så du huset hennes?;Hva hjalp nettet Omar med?;Å holde kontakten;Å reise til Somalia|Å gjøre leksene;Med video kan vi **se og høre** folk som er langt borte.;Hvor bor bestemoren?`).map(l => { const [c, sp, svar, feil, los, hint] = l.split(";"); return { c: c.split("/").map(x => { const i = x.indexOf(":"); return [x.slice(0, i), x.slice(i + 1).trim()]; }), sp, svar, feil: del(feil), los, hint }; });
const NETTQ = spm(`Du vil legge ut et bilde av Emma. Hva gjør du først?;Spør Emma;Spør en annen|Legger det ut med en gang;Vi **spør alltid** den som er på bildet.;Hvem bestemmer over bildet?;📸
Du ser noe skummelt på skjermen. Hva er lurt?;Lukke det og si fra;Se det en gang til|Holde det hemmelig;Det er **ikke din feil** at det dukket opp. Fortell det til en voksen.;Hvem kan trøste og hjelpe deg?;😨 📱
Hva er greit å ha for seg selv?;Passordet;Navnet på en fugl|Dagen i dag;Et **passord** er som en nøkkel. Den gir du ikke bort.;Hva virker som en nøkkel?;🔑
Hvorfor misforstår vi lettere hverandre når vi skriver?;Vi ser ikke ansiktet og hører ikke stemmen;Vi skriver alltid feil|Skjermen er for liten til ord;**Ansikt og stemme** forteller mye. I en melding er de borte.;Hva mangler i en melding?;💬
Noen sender deg en stygg melding. Hva er lurt?;Vise den til en voksen;Sende en styggere tilbake|Slette og late som ingenting;Ta vare på meldingen og **vis den** til en voksen. Da er det lettere å få hjelp.;Hvem kan stoppe det?;📱 😢
Hva betyr det at noe ligger på nett?;Mange kan se det, og det kan bli der lenge;Ingen kan se det|Det forsvinner når du legger deg;Et bilde kan bli **kopiert og sendt** videre, selv om du sletter det.;Kan andre lagre bildet?;🌐
Hvorfor har mange apper en aldersgrense?;For å passe på barn;For å gjøre appen dyrere|For at voksne skal kjede seg;**Aldersgrenser** er laget for at barn skal slippe ting som ikke passer for dem.;Hvem skal grensen beskytte?;📱 🧒
En i spillet sier han er åtte år. Kan du vite at det er sant?;Nei, alle kan late som;Ja, det står jo der|Ja, voksne spiller aldri;På nett kan man **late som** man er en annen.;Kan du se den som skriver?;🎮
Du har spilt så lenge at øynene svir. Hva er lurt?;Ta en pause og gå ut;Skru opp lyden|Sette seg nærmere skjermen;Kroppen trenger **pauser**, frisk luft og søvn.;Hva sier kroppen din?;🎮 😵
Hva er bra med å skrive en historie sammen på skjerm?;Begge kan skrive på samme tekst;Da trenger ingen å tenke|Da blir det ingen feil;Nettet gjør det lett å **samarbeide**, også når man sitter på hvert sitt sted.;Hva kan to gjøre samtidig?;✍️ 💻
Et familiebilde ligger ute, og du liker det ikke. Hva kan du gjøre?;Be den voksne ta det bort;Slutte å smile på bilder|Si ingenting, for det er for sent;Barn har også rett til **privatliv**. Du kan be om at bildet blir fjernet.;Hvem kan slette det?;🖼️
To venner krangler på meldinger, og det blir bare verre. Hva er lurt?;Møtes og snakke sammen;Skrive med store bokstaver|Få flere til å bli med i krangelen;Når vi **ser** hverandre, er det lettere å forstå og bli venner.;Hva hjelper når ord blir misforstått?;💢 💬
Reglene for vennskap på skolen og på nett: Hva stemmer?;De er de samme;På nett er alt lov|På nett trenger man ikke være grei;Det sitter et **ekte menneske** bak skjermen. Vær like grei der.;Kan man bli lei seg av noe på en skjerm?;🏫 💻
Du har sendt noe du angrer på. Hva er lurt?;Slette det og si unnskyld;Late som en annen skrev det|Håpe at ingen så det;Alle kan gjøre feil. **Slett, si unnskyld**, og be en voksen om hjelp hvis det er vanskelig.;Hva gjør du når du har såret noen på skolen?;😬`);
const PORD = del("sopp|tiger|banan|rakett|lue|fjell|drage|kake|regn|pirat|muffins|sokk|robot|bølge|nøtt|maur");
ferdighet({
  id: "sf2-nett", fag: "samfunn", trinn: 2, kap: "Du og jeg", navn: "Sammen på nett", ikon: "💻", om: "Vær en god venn på skjerm, og vit hva du gjør når noe er vondt.",
  forklar: () => [
    { t: "På nettet kan vi **snakke** med folk langt borte, **lære** nye ting og **leke** sammen.", f: kort([["👵", "snakke"], ["🔎", "lære"], ["🎮", "leke"]]) },
    { t: "Men i en melding ser vi ikke ansiktet. Da er det lett å **misforstå**. Var hun sur? Eller hadde hun dårlig tid?", f: F.chat([["Ali", "Blir du med ut?"], ["Mia", "Nei."], ["Ali", "Er du sur??"], ["Mia", "Neida! Vi spiser middag nå."]]) },
    { t: "Vil du dele et bilde av noen? **Spør først!** Den som er på bildet, bestemmer.", f: kort([["📸", "bilde"], "→", ["❓", "spør"], "→", ["👍", "ja?"]]) },
    { t: "**Passord** og adresse er private. Et passord er som nøkkelen til huset. Bare en voksen hjemme kan få vite det.", f: kort([["🔑", "passord"], ["🏠", "adresse"], ["🤫", "privat"]]) },
    { t: "Ser du noe vondt eller skummelt? Det er **ikke din feil**. Lukk det, og si fra til en voksen med en gang.", f: kort([["😨", "vondt"], "→", ["❌", "lukk"], "→", ["🧑‍🏫", "si fra"]]) },
    { t: "Husk: Den du spiller eller skriver med, har **følelser** akkurat som deg. Skriv bare det du også ville sagt ansikt til ansikt.", f: F.svg(300, 130, `<rect x="20" y="20" width="110" height="80" rx="10" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="4"/><text x="75" y="78" font-size="46" text-anchor="middle">💬</text>` + A.inn(`<text x="225" y="90" font-size="72" text-anchor="middle">🧒</text>`, .6) + A.tegn(F.linje(140, 60, 180, 60, { f: "rod", b: 5 }), .3)) }
  ],
  oppgave(n, r) {
    const chat = () => { const q = r.av(vindu(CHAT, n, .7)); return { type: "valg", sp: q.sp, fig: F.chat(q.c), svar: q.svar, feil: r.trekk(q.feil, 2), hint: q.hint, losning: q.los }; };
    const sit = () => still(r.av(vindu(NETTQ, n, .6)), n, r, "Hva ville du gjort hvis det skjedde ansikt til ansikt?");
    const dele = () => sort("Du spiller med noen du ikke kjenner. Hva er greit å dele, og hva holder du for deg selv?", ["👍 Greit å dele", "🔒 Hold for deg selv"], [DELE, IKKED], n, r, "Kan noen finne deg, lure deg eller bli lei seg av det?");
    const slag = () => sort("Hva er fint med nettet, og hva kan bli vanskelig?", ["🌟 Fint med nett", "⚠️ Kan bli vanskelig"], [NFINT, NVANSK], n, r, "Blir noen glade av det, eller kan noen få det vondt?");
    const pass = () => { const h = r.av(NAVN), [a, b, c, d] = r.trekk(PORD, 4), t = r.hel(12, 98), svar = r.av([`${a}-${b}-${t}-${c}`, `${stor1(a)}${t}${stor1(b)}!${c}`]), feil = r.trekk(["12345", h.toLowerCase(), "passord", h.toLowerCase() + "1", "abc123", "0000", d, "aaaaaa"], n < 3 ? 2 : 3); return r.sjanse(.6) ? { type: "valg", sp: `${h} skal lage et passord. Hvilket er vanskeligst å gjette?`, fig: fig("🔐"), svar, feil, hint: "Hva ville du prøvd først hvis du skulle gjette?", losning: `**${svar}** har flere ord og et tall. Navn og 12345 er det første folk prøver. Lag ditt eget, og bruk ikke dette!` } : { type: "valg", sp: `${h} skal lage et passord. Hvilket er **lettest** å gjette?`, fig: fig("🔐"), svar: r.av(["12345", h.toLowerCase(), "passord"]), feil: r.trekk([svar, `${d}.${t + 1}.${c}`, `${b}+${d}=${t}`, `${c}${t}${a}${d}`], n < 3 ? 2 : 3), hint: "Hva ville du prøvd først hvis du skulle gjette?", losning: "Navnet ditt, 12345 og ordet «passord» er det **første** folk prøver." }; };
    return velg(r, n === 1 ? [[3.5, sit], [3, chat], [2, dele], [2, pass]] : n === 2 ? [[3, sit], [3, chat], [2, dele], [1.5, pass], [1, slag]] : n === 3 ? [[3, sit], [3, chat], [2, dele], [1, pass], [2, slag]] : [[4, sit], [3, chat], [1.5, dele], [2, slag], [.7, pass]]);
  }
});
}
