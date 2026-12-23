/* Stjernereisen: naturfag, 3. trinn, del 3: kroppen. Formatet står i OPPSKRIFT.md, og planen i plan/natur-3.js. */
{
/* ---------- Hjelpere (de samme står i begge filene for 3. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Spørsmål:  nivå # spørsmål # svar # feil|feil|feil # forklaring # hint # figur (navn i FIG eller et bilde)
   Påstander: nivå # sann # usann (den usanne brukes som feil svar, og den sanne retter den) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const tegnene = e => [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length;
const em = (e, s = 62) => { const k = tegnene(e); return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
// Kort med bilde og ord på rad: [["🏠", "hus"], "→", …]
const kort = (l, { d = .1, p = .55 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => { if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 62, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; } const [e, o] = k, w = Math.max(88, tegnene(e) * 50 + 24, o.length * 12.4 + 18); ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="112" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><text x="${rd(x + w / 2)}" y="62" font-size="44" text-anchor="middle">${e}</text>` + F.tx(x + w / 2, 103, o, { s: 20 }), d + i * p); x += w + 10; });
  return F.svg(x, 122, ut, { maks: Math.min(560, x * 1.15) });
};
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : em(f);
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => ({ n: +n, sp, svar, feil: D(feil), los, hint, fig }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const spm = (Q, n, r, hint) => { const q = r.av(Q.filter(x => x.n === n)); return { type: "valg", sp: q.sp, svar: q.svar, feil: r.trekk(q.feil, 3), fig: figur(q.fig), losning: q.los, hint: q.hint || hint }; };
const sant = (S, n, r, hint, sp = "Hvilke setninger er sanne?") => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
// Ting som skal i kurver: linjer med «kurvnummer # ting # hvorfor»
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
const ogS = l => l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l.map((x, i) => i && !NAVN.includes(x.split(" ")[0]) && !/^\S*(saurus|ceratops|raptor)/.test(x) ? x[0].toLowerCase() + x.slice(1) : x)) + ".";
const sort = (sp, kurver, T0, r, antall, hint) => { const br = r.bland(kurver.map((_, i) => i)), l = r.bland([...kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1))]), ut = [...l]; for (const t of r.bland(T0)) if (ut.length < antall && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [t[0], br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => `**${k}:** ${ogS(ut.filter(t => t[1] === i).map(t => t[0]))}`).join("\n") + (ut.some(t => t[2]) ? "\n" + ut.filter(t => t[2]).slice(0, 2).map(t => /^(Den|Det|De|Da|Disse|Slik|Her|Så|Du) /.test(t[2]) ? `${t[0].replace(/[.!?]$/, "")}: ${t[2]}` : t[2]).join(" ") : "") }; };
const parO = (sp, L0, r, antall, hint) => { const l = []; for (const x of r.bland(L0)) if (l.length < antall && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(x => [x[0], x[1]]), hint, losning: l.map(x => `${stor1(x[0])}${/[?!.]$/.test(x[0]) ? "" : ":"} ${pkt(x[1])}`).join("\n") }; };
const rekkeO = (sp, L0, r, hint) => { const x = r.av(L0), l = x[1]; return { type: "rekke", sp: x[0] || sp, svar: l, hint: x[2] || hint, losning: "Slik blir det: " + l.map((t, i) => `${i + 1}. ${pkt(t)}`).join(" ") }; };
const fyllO = (L0, n, r, hint) => { const x = r.av(L0.filter(q => +q[0] === n)); return { type: "fyll", sp: "Velg ordet som passer.", tekst: x[1], hint: x[3] || hint, losning: `${x[1].replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x[2] ? " " + x[2] : ""}` }; };
// Navnet på en del av en tegning, og de to vanligste oppgavene med tegninger. L = [[del, ledetråd, forklaring], …]
const navn = (b, k) => BILDER[b].deler[k][0].replace(/-\s*\n\s*|- /g, "").replace(/\n/g, " ").replace(/^\d\. /, "");
const trykkO = (b, L, r, { sp = l => l, hint, o } = {}) => { const [k, led, los] = r.av(L); return { type: "trykk", sp: sp(led), bilde: b, svar: k, blant: L.map(x => x[0]), o, hint, losning: pkt(los || `Det er ${navn(b, k)}`) }; };
const sporO = (b, L, r, { sp = "Hva heter det som er merket med spørsmålstegn?", hint, antall = 3 } = {}) => { const [k, , los] = r.av(L); return { type: "valg", sp, fig: F.bilde(b, { spor: k }), svar: navn(b, k), feil: r.trekk(L.filter(x => x[0] !== k), antall).map(x => navn(b, x[0])), hint, losning: pkt(los || `Det er ${navn(b, k)}`) }; };
const NAVN = ["Nora", "Emil", "Aisha", "Jonas", "Leah", "Ali", "Máret", "Filip", "Sofie", "Omar", "Ida", "Isak", "Amina", "Oskar", "Maja", "Elias"];
// Velger oppgaveslag etter nivå: lag({ 1: ["spm", "spm", "trykk"], … }, { spm: (n, r) => …, … })
const lag = (plan, X) => (n, r) => X[r.av(plan[n])](n, r);
const dyrbilde = (k, b = 200) => F.dyr(k, { b, alt: "Et dyr" });

/* ============================== 16. SKJELETTET ============================== */
// [del, «navn», ledetråd («Trykk på …»), forklaring, oppgaven knokkelen har]
const SK = [
  ["kranium", "hodeskallen", "knokkelen som beskytter hjernen", "Hodeskallen er som en hjelm rundt hjernen.", "Beskytter hjernen"],
  ["kjeve", "underkjeven", "knokkelen du beveger når du tygger", "Underkjeven beveger seg når du tygger og snakker.", "Beveger seg når du tygger"],
  ["ribbein", "ribbeina", "knoklene som er som et bur rundt hjertet og lungene", "Ribbeina beskytter hjertet og lungene.", "Beskytter hjertet og lungene"],
  ["ryggrad", "ryggraden", "de mange små knoklene midt i ryggen", "Ryggraden er laget av mange virvler. Derfor kan du bøye ryggen.", "Holder deg oppreist og lar deg bøye ryggen"],
  ["laarbein", "lårbeinet", "den lengste knokkelen i kroppen", "Lårbeinet går fra hofta til kneet og er lengst av alle.", "Er kroppens lengste knokkel"],
  ["kneskjel", "kneskåla", "den lille, runde knokkelen foran kneet", "Kneskåla beskytter kneleddet.", "Beskytter kneleddet"],
  ["bekken", "bekkenet", "den brede knokkelen der beina er festet", "Bekkenet bærer overkroppen, og lårbeina er festet i det.", "Er festet til begge lårbeina"],
  ["overarm", "overarmsbeinet", "knokkelen mellom skulderen og albuen", "Overarmsbeinet går fra skulderen til albuen.", "Går fra skulderen til albuen"],
  ["krageben", "kragebeinet", "den tynne knokkelen mellom halsen og skulderen", "Du kan kjenne kragebeinet rett under huden øverst på brystet.", "Holder skulderen på plass foran"],
  ["fotben", "fotknoklene", "de mange små knoklene du står på", "Det er 26 knokler i hver fot. Derfor er foten både bøyelig og sterk.", "Bærer hele deg når du står"]
];
// Tekstene når man trykker på knoklene (tegningens egne er for eldre elever)
const KNOKLER = {
  kranium: ["hodeskallen", "En hard hjelm rundt hjernen."], kjeve: ["underkjeven", "Den beveger seg når du tygger og snakker."], krageben: ["kragebeinet", "Kjenn øverst på brystet. Det går ut mot skulderen."],
  skulderblad: ["skulderbladet", "Et flatt bein øverst på ryggen."], ribbein: ["ribbeina", "Et bur rundt hjertet og lungene."], brystben: ["brystbeinet", "Midt foran på brystet. Mange av ribbeina er festet her."],
  overarm: ["overarmsbeinet", "Går fra skulderen til albuen."], ryggrad: ["ryggraden", "Mange små knokler oppå hverandre. Den holder deg oppreist, og du kan bøye deg."],
  spolebein: ["spolebeinet", "Én av to knokler i underarmen. Den ligger på tommelsiden."], albuebein: ["albuebeinet", "Én av to knokler i underarmen. Den ligger på lillefingersiden."],
  bekken: ["bekkenet", "Den brede knokkelen i hoftene. Her er beina dine festet."], laarbein: ["lårbeinet", "Den lengste knokkelen i kroppen."], kneskjel: ["kneskåla", "Et lite skjold foran på kneet."],
  skinneben: ["skinnebeinet", "Den tykkeste knokkelen i leggen. Kjenn foran på leggen din!"], leggben: ["leggbeinet", "Den tynne knokkelen i leggen."], fotben: ["fotknoklene", "Det er 26 små knokler i hver fot."]
};
const skMed = (n) => n < 2 ? SK.filter(x => ["kranium", "ribbein", "ryggrad", "laarbein", "kneskjel", "fotben"].includes(x[0])) : n < 3 ? SK.filter(x => x[0] !== "krageben" && x[0] !== "overarm") : SK;
const LEDDT = [
  ["kule", "kuleleddet", "leddet i hofta og skulderen", "Et kuleledd kan bevege seg i nesten alle retninger.", "Å svinge armen rundt i en sirkel"],
  ["hengsel", "hengselleddet", "leddet i albuen, som virker som ei dør", "Et hengselledd går bare fram og tilbake, som ei dør.", "Å bøye og strekke albuen"],
  ["drei", "dreieleddet", "leddet øverst i nakken, som lar deg vri hodet", "Et dreieledd lar deg vri hodet fra side til side.", "Å riste på hodet for å si nei"],
  ["sadel", "sadelleddet", "leddet nederst i tommelen", "Sadelleddet gjør at tommelen kan gripe.", "Å gripe rundt en blyant med tommelen"]
];
const LEDDTEKST = {
  kule: ["kuleledd", "Dette har du i skulderen og hofta. Du kan svinge armen rundt i en sirkel."], hengsel: ["hengselledd", "Dette har du i albuen. Den går fram og tilbake som ei dør."],
  drei: ["dreieledd", "Dette har du øverst i nakken. Du kan riste på hodet og si nei."], sadel: ["sadelledd", "Dette har du nederst i tommelen. Du kan gripe rundt en blyant."]
};
const SKEQ = lesQ(`1 # Hva er skjelettet? # Alle knoklene i kroppen # All huden på kroppen|Alt blodet i kroppen|Alle tennene i munnen # Skjelettet holder kroppen oppe og beskytter det som er inni. # Hva er hardt inni armen din? # 💀
1 # Hva hadde skjedd hvis du ikke hadde noe skjelett? # Kroppen hadde falt sammen # Kroppen hadde blitt til is|Du hadde kunnet fly|Du hadde blitt usynlig # Knoklene holder deg oppe, omtrent som stengene i et telt. # Hva holder et telt oppe? # ⛺
1 # Hva kaller vi stedet der to knokler møtes? # Et ledd # En muskel|En sene|En åre # Kne, albue og skulder er ledd. Der kan du bøye deg. # Du har ett i albuen.
1 # Hvilken av disse er et ledd? # Kneet # Nesa|Magen|Håret # I kneet møtes lårbeinet og skinnebeinet. # Hvor kan du bøye beinet?
1 # Hvorfor bruker vi hjelm når vi sykler? # For å beskytte hodet og hjernen # For at vi skal høre bilene bedre|For å holde på varmen i hodet|For at vi skal sykle fortere # Hodeskallen er sterk, men den kan få brudd. Hjernen tåler ikke harde slag. # Hva er inni hodet? # 🚴
2 # Hvilke tre jobber har skjelettet? # Holde oppe, beskytte og bevege # Fordøye maten, puste og smake|Lukte, høre og se godt|Lage tårer, spytt og svette # Musklene er festet til knoklene og drar i dem. # Tenk på teltet, hjelmen og armen.
2 # Er knoklene levende? # Ja, de vokser og kan gro # Nei, de er døde som stein|Nei, de er laget av kalk og plast|Ja, men bare til du blir voksen # I knoklene er det blodårer og levende celler. # Hva skjer når noen brekker armen?
2 # Hva passer hodeskallen på? # Hjernen # Hjertet|Magesekken|Lungene # Ribbeina passer på hjertet og lungene. # Hva er inni hodet?
2 # Hvorfor kan du bøye ryggen, men ikke lårbeinet? # Ryggraden er mange små knokler med ledd # Ryggraden er myk som gummi hele veien|Ryggraden er bare én lang og tynn knokkel|Lårbeinet er for kort til å bøyes # Mellom virvlene er det myke skiver. # Kjenn på ryggen. Er den én knokkel? # @rygg
2 # Hvilken knokkel er lengst i kroppen? # Lårbeinet # Kragebeinet|Overarmsbeinet|Kneskåla # Lårbeinet er omtrent en fjerdedel av høyden din. # Den er i beinet. # @skj
3 # Hvor mange knokler har et voksent menneske omtrent? # Litt over 200 # Omtrent 20|Omtrent 50|Over 2000 # En voksen har vanligvis 206. Et nyfødt barn har flere, for noen vokser sammen etter hvert. # Det er mange, men ikke tusener.
3 # Hvorfor har en baby flere knokler enn en voksen? # Noen av knoklene vokser sammen seinere # Babyen mister noen når den lærer å gå|Voksne har byttet dem ut med tenner|Babyen har to skjeletter # I hodeskallen til en baby er det mellomrom, så hodet kan vokse. # Hva skjer med to små biter som gror? # 👶
3 # Hva er brusk? # Noe glatt og litt mykt på endene av knoklene # Den harde kjernen midt inne i knokkelen|En slags muskel i magen|Det du får på huden når det er kaldt # Brusk gjør at knoklene glir lett i leddet. Øret ditt er også av brusk. # Kjenn på øret ditt. # @ledd
3 # Hva er godt for skjelettet? # Å hoppe, løpe og klatre # Å ligge stille hele dagen|Å drikke mye brus|Å aldri gå ut # Knoklene blir sterkere når de blir brukt. De trenger også god mat og dagslys. # Hva gjør knoklene sterke? # 🏃
3 # Isak falt av sykkelen og brakk armen. Hvorfor får han gips? # Så knokkelen er i ro mens den gror # Så armen holder seg varm om vinteren|Så gipsen kan bli til en ny knokkel|Så musklene i armen vokser fortere # Knokkelen lager nytt bein der den er brukket. Det tar ofte noen uker. # Hva må en brukket knokkel ha?
4 # Hvorfor er mange knokler hule eller fulle av små hull inni? # Da er de lette og likevel sterke # Da kan det bo luft i dem om natta|Da kan vi fylle dem med mat|Da knekker de lettere når vi faller # Et rør er sterkt selv om det er hult. Inni noen av knoklene lager kroppen nytt blod. # Hvordan hadde det vært å bære tunge steinben? # @knok
4 # Ei høne og et menneske har begge skjelett. Hva har en meitemark? # Ingen knokler # Ett lårbein|En liten hodeskalle|Bare ribbein # Dyr uten ryggrad kaller vi virvelløse dyr. # Hvordan kjennes en meitemark? # @mark
4 # Krabben har skallet utenpå. Hva er forskjellen fra ditt skjelett? # Skjelettet mitt er inni kroppen # Skjelettet mitt er mykere enn skallet|Skjelettet mitt er bare i ryggen|Skjelettet mitt må byttes hvert år # Krabben og insektene har et ytre skjelett. # Hvor er dine knokler? # @krabbe
4 # Hvorfor kan skulderen bevege seg på flere måter enn kneet? # Skulderen har et kuleledd # Skulderen har ingen knokler|Skulderen har større muskler|Skulderen er nærmere hodet # Kula kan rulle rundt i skåla. Kneet går nesten bare fram og tilbake. # Prøv å svinge armen rundt. # @ledt
4 # En sjiraff har like mange virvler i halsen som deg. Hvordan kan halsen være så lang? # Hver virvel er svært lang # Den har dobbelt så mange knokler|Halsen har ingen knokler|Den strekker seg for å bli lang # Både du og sjiraffen har sju halsvirvler. # Like mange, men ikke like store. # @sjir
5 # Forskere finner et lårbein i jorda. Hva kan de finne ut av det? # Omtrent hvor høyt mennesket var # Hvilken favorittfarge mennesket hadde|Hva mennesket het|Hvilken dag mennesket hadde bursdag # Lårbeinet er omtrent en fjerdedel av høyden. Et langt lårbein tyder på et høyt menneske. # Hva henger sammen med lengden på beina?
5 # Amina målte lårbeinet på tre venner. De med lengst lårbein var også høyest. Hva kan hun si? # Det ser ut som en sammenheng, men flere bør måles # Nå er det bevist at det gjelder alle i hele verden|Lårbeinet har ingenting med høyden å gjøre|Høye mennesker har flere lårbein enn lave # Tre er få. Jo flere vi måler, jo sikrere kan vi være. # Er tre personer mange?
5 # Hvorfor er ribbeina laget som et bur og ikke som en hel plate? # Da kan brystet utvide seg når vi puster # Da kan hjertet flytte seg ut når vi løper|Da kan mat komme inn mellom ribbeina|Da blir brystet så hardt som mulig # Buret beskytter og er samtidig bevegelig. Kjenn på sidene mens du puster inn! # Hva skjer med brystet når du puster inn? # @ribb
5 # En robotarm har ett ledd som bare går fram og tilbake. Hvilken del av kroppen ligner den på? # Albuen # Skulderen|Hofta|Tommelen # Albuen er et hengselledd. # Hvilket ledd virker som ei dør? # 🤖`);
FIG["💀"] = () => F.bilde("skjelett", { maks: 210, alt: "Et skjelett" }); FIG["@skj"] = FIG["💀"]; FIG["@rygg"] = () => F.bilde("skjelett", { maks: 230, lys: ["ryggrad"], alt: "Et skjelett der ryggraden lyser" }); FIG["@ribb"] = () => F.bilde("skjelett", { maks: 230, lys: ["ribbein"], alt: "Et skjelett der ribbeina lyser" });
FIG["@ledd"] = () => F.bilde("ledd", { maks: 280, lys: ["brusk"], alt: "Et kneledd skåret gjennom" }); FIG["@knok"] = () => F.bilde("knokkel", { maks: 300, alt: "En knokkel skåret gjennom" }); FIG["@ledt"] = () => F.bilde("leddtyper", { maks: 300, alt: "Fire slags ledd" });
FIG["@mark"] = () => dyrbilde("meitemark", 170); FIG["@krabbe"] = () => dyrbilde("krabbe", 180); FIG["@sjir"] = () => dyrbilde("sjiraff", 170); FIG["⛺"] = () => em("🏕️"); FIG["🤖"] = () => em("🤖");
const SKES = lesS(`1 # Skjelettet holder kroppen oppe. # Skjelettet er mykt som gelé.
1 # Albuen er et ledd. # Magen er et ledd.
2 # Ribbeina beskytter hjertet og lungene. # Ribbeina beskytter hjernen.
2 # Knokler kan gro når de er brukket. # En brukket knokkel gror aldri.
3 # Et nyfødt barn har flere knokler enn en voksen. # Et nyfødt barn har ingen knokler.
3 # Lårbeinet er den lengste knokkelen. # Lillefingeren har den lengste knokkelen.
4 # Knokler er levende og har blodårer. # Knokler er døde og tørre inni kroppen.
4 # Noen dyr har ikke knokler. # Alle dyr har knokler.
5 # Skulderen og hofta er kuleledd. # Kneet er et kuleledd.
5 # Den minste knokkelen sitter inne i øret. # Den minste knokkelen sitter i tåa.`);
const delNavn = L => k => L.find(x => x[0] === k)[1];
const sporM = (b, L, r, sp, hint, o = {}) => { const x = r.av(L); return { type: "valg", sp, fig: F.bilde(b, { spor: x[0], ...o }), svar: stor1(x[1]), feil: r.trekk(L.filter(y => y !== x), 3).map(y => stor1(y[1])), hint, losning: x[3] }; };
const SKEX = {
  spm: (n, r) => spm(SKEQ, n, r, "Kjenn etter på din egen kropp."), sant: (n, r) => sant(SKES, n, r, "Kjenn etter på din egen kropp."),
  finn: (n, r) => trykkO("skjelett", skMed(n).map(x => [x[0], x[2], x[3]]), r, { sp: l => `Trykk på ${l}.`, hint: "Kjenn etter på din egen kropp. Hvor er den hos deg?" }),
  finnavn: (n, r) => trykkO("skjelett", skMed(n).map(x => [x[0], x[1], x[3]]), r, { sp: l => `Trykk på ${l}.`, hint: "Navnet sier ofte hvor knokkelen er." }),
  spor: (n, r) => sporM("skjelett", skMed(n), r, "Hva heter knokkelen med spørsmålstegn?", "Finn det samme stedet på din egen kropp."),
  par: (n, r) => parO("Hva hører sammen?", skMed(n).map(x => [stor1(x[1]), x[4]]), r, n < 3 ? 3 : 4, "Finn hver knokkel på din egen kropp."),
  ledd: (n, r) => r.sjanse(.5) ? trykkO("leddtyper", LEDDT.map(x => [x[0], x[2], x[3]]), r, { sp: l => `Trykk på ${l}.`, hint: "Se på pilene. De viser hvordan leddet kan bevege seg." }) : (x => ({ type: "valg", sp: `Hvilket ledd bruker du til dette? ${x[4]}.`, fig: F.bilde("leddtyper", { maks: 300, alt: "Fire slags ledd" }), svar: stor1(x[1]), feil: LEDDT.filter(y => y !== x).map(y => stor1(y[1])), hint: "Gjør bevegelsen selv, og kjenn hvor du bøyer deg.", losning: x[3] }))(r.av(LEDDT)),
  regn: (n, r) => { const [sp, svar, enhet, hint, los] = r.av([
    ["Du har 12 par ribbein. Hvor mange ribbein er det?", 24, "ribbein", "Et par er to.", "12 · 2 = 24. Du har 24 ribbein."],
    ["Det er 26 knokler i hver fot. Hvor mange er det i begge føttene?", 52, "knokler", "Legg sammen 26 og 26.", "26 + 26 = 52. Det er en fjerdedel av alle knoklene i kroppen."],
    ["Det er 27 knokler i hver hånd. Hvor mange er det i begge hendene?", 54, "knokler", "Legg sammen 27 og 27.", "27 + 27 = 54. Alle disse gjør at hendene kan bevege seg på mange måter."],
    ["Hver finger har 3 knokler, og tommelen har 2. Hvor mange er det i alle fem fingrene på ei hånd?", 14, "knokler", "Regn 4 · 3, og legg til tommelen.", "4 · 3 + 2 = 14. Resten av knoklene i hånda er i håndflaten og håndleddet."],
    ["Et nyfødt barn har omtrent 300 knokler, og en voksen har omtrent 200. Omtrent hvor mange færre har den voksne?", 100, "knokler", "Trekk 200 fra 300.", "300 − 200 = 100. Knoklene er ikke borte. De har vokst sammen."],
    ["Du har 7 virvler i halsen. Hvor mange halsvirvler har du og en sjiraff til sammen?", 14, "virvler", "Sjiraffen har like mange som deg.", "7 + 7 = 14. Sjiraffens virvler er bare mye lengre."],
    ["Lårbeinet er omtrent en fjerdedel av høyden. Et barn er 120 cm høyt. Omtrent hvor langt er lårbeinet?", 30, "cm", "Del 120 i fire like deler.", "120 : 4 = 30. Lårbeinet er omtrent 30 cm."],
    ["Et lårbein er 40 cm. Mennesket er omtrent 4 ganger så høyt. Omtrent hvor høyt er det?", 160, "cm", "Regn ut 4 · 40.", "4 · 40 = 160. Mennesket er omtrent 160 cm høyt."]
  ].filter((_, i) => n < 4 ? i < 6 : i > 0)); return { type: "tall", sp, svar, enhet, hint, losning: los }; },
  // Høyde og lårbein i en tabell
  maalt: (n, r) => { const N = r.trekk(NAVN, 3), L = r.trekk([28, 29, 30, 31, 32, 33, 34, 35], 3), m = new Map(N.map((x, i) => [x, L[i]])), s = [...N].sort((a, b) => m.get(b) - m.get(a)), t = F.tabell([["Navn", "Lårbein", "Høyde"], ...N.map(x => [x, `${m.get(x)} cm`, `${m.get(x) * 4 + r.hel(-1, 1)} cm`])]), q = r.hel(0, 2); return q === 0 ? { type: "valg", sp: "Hvem har lengst lårbein?", fig: t, valg: N, svar: s[0], hint: "Se i kolonnen «Lårbein».", losning: `${s[0]} har lårbein på ${m.get(s[0])} cm. Det er lengst.` } : q === 1 ? { type: "tall", sp: `Hvor mye lengre er lårbeinet til ${s[0]} enn lårbeinet til ${s[2]}?`, fig: t, svar: m.get(s[0]) - m.get(s[2]), enhet: "cm", hint: "Finn begge tallene i kolonnen «Lårbein», og trekk fra.", losning: `${m.get(s[0])} − ${m.get(s[2])} = ${m.get(s[0]) - m.get(s[2])}.` } : { type: "valg", sp: "Hva ser det ut til at tabellen viser?", fig: t, svar: "De med lengst lårbein er høyest", feil: ["De med kortest lårbein er høyest", "Alle er like høye", "Alle har like langt lårbein"], hint: "Sammenlign de to kolonnene.", losning: `${s[0]} har lengst lårbein og er høyest. ${s[2]} har kortest lårbein og er lavest. Men tre barn er få, så vi bør måle flere.` }; },
  fyll: (n, r) => fyllO([[1, "Hodeskallen beskytter [hjernen|hjertet|magen]. Ribbeina beskytter [hjertet|hjernen|knærne]."], [1, "Der to knokler møtes, er det et [ledd|øye|hår]. Du har et i [kneet|nesa|håret]."], [2, "Ryggraden er laget av mange [virvler|tenner|muskler]. Derfor kan du [bøye|høre med|smake med] ryggen."], [2, "Den lengste knokkelen er [lårbeinet|kneskåla|kjeven]. Den går fra [hofta|skulderen|halsen] til kneet."], [3, "Når en knokkel brekker, kan den [gro|smelte|fly]. Gips holder armen [i ro|våt|varm]."], [3, "På endene av knoklene er det glatt [brusk|hår|blod]. Da glir [leddet|tennene|huden] lett."]], n, r, "Kjenn etter på din egen kropp.")
};
ferdighet({
  id: "nf3-skjelett", fag: "natur", trinn: 3, kap: "Kroppen din", navn: "Skjelettet", ikon: "🦴", om: "Knoklene som holder deg oppe og passer på deg.",
  forklar: () => [
    { t: "Klem forsiktig på underarmen din. Kjenner du noe hardt? Det er en **knokkel**. Alle knoklene til sammen heter **skjelettet**.", f: F.bilde("skjelett", { maks: 250, lys: ["spolebein", "albuebein"], alt: "Et skjelett der knoklene i underarmen lyser" }) },
    { t: "Skjelettet er som stengene i et telt. Uten stengene faller teltet sammen. Uten skjelettet hadde **du** falt sammen!", f: kort([["🏕️", "telt"], ["🧍", "deg"]]) },
    { t: "En voksen har litt over **200** knokler. **Trykk på dem**, og finn det samme stedet på din egen kropp.", f: F.bilde("skjelett", { utforsk: KNOKLER }) },
    { t: "Knokler **beskytter** også. Hodeskallen er en hjelm for hjernen. Ribbeina er et bur rundt hjertet og lungene.", f: F.bilde("skjelett", { maks: 250, lys: ["kranium", "ribbein"], alt: "Et skjelett der hodeskallen og ribbeina lyser" }) },
    { t: "Der to knokler møtes, er det et **ledd**. Albuen går fram og tilbake som ei dør. Skulderen kan svinge rundt. **Trykk på leddene.**", f: F.bilde("leddtyper", { utforsk: LEDDTEKST }) },
    { t: "Er knoklene døde som stein? **Nei!** De er levende. De har blodårer, de vokser, og de kan **gro** når de brekker.", f: F.bilde("knokkel", { maks: 330, lys: ["aare"], alt: "En knokkel skåret gjennom, der blodåra lyser" }) },
    { t: "Knoklene blir sterke når du hopper, løper og klatrer. De trenger god mat og dagslys også.", f: kort([["🏃", "løpe"], ["🥛", "god mat"], ["☀️", "dagslys"]]) },
    { t: "**Husk:** Skjelettet **holder deg oppe**, **beskytter** det som er inni, og hjelper deg å **bevege** deg.", f: kort([["🏕️", "holde oppe"], ["⛑️", "beskytte"], ["🤸", "bevege"]]) }
  ],
  oppgave: lag({ 1: ["spm", "finn", "finn", "spor", "sant", "fyll"], 2: ["spm", "finn", "finnavn", "spor", "par", "sant", "fyll"], 3: ["spm", "finnavn", "spor", "par", "regn", "ledd", "fyll"], 4: ["spm", "spm", "ledd", "regn", "maalt", "par", "sant"], 5: ["spm", "spm", "maalt", "regn", "ledd", "sant"] }, SKEX),
  rask: r => { const x = r.av([["Knokkel rundt hjernen", "Hodeskallen"], ["Lengste knokkel", "Lårbeinet"], ["Bur rundt hjertet", "Ribbeina"], ["Små knokler i ryggen", "Ryggraden"], ["Rund knokkel på kneet", "Kneskåla"], ["Beveger seg når du tygger", "Underkjeven"]]); return { q: x[0], svar: x[1], feil: r.trekk(["Hodeskallen", "Lårbeinet", "Ribbeina", "Ryggraden", "Kneskåla", "Underkjeven"].filter(y => y !== x[1]), 3) }; }
});

/* ============================== 17. MUSKLENE ============================== */
const MF = [
  ["biceps", "biceps", "muskelen som bøyer armen", "Biceps sitter foran på overarmen og bøyer albuen.", "Bøyer armen"],
  ["bryst", "brystmuskelen", "den store muskelen foran på brystet", "Brystmuskelen trekker armen inn foran kroppen, som når du gir en klem.", "Hjelper deg å gi en klem"],
  ["mage", "magemuskelen", "muskelen du bruker når du setter deg opp fra gulvet", "Magemusklene bøyer overkroppen framover.", "Hjelper deg opp når du ligger på ryggen"],
  ["laar", "lårmuskelen", "den store muskelen foran på låret, som strekker kneet", "Lårmuskelen strekker kneet, som når du sparker en ball.", "Strekker kneet når du sparker"],
  ["delta", "skuldermuskelen", "muskelen øverst på armen, som løfter armen ut til siden", "Skuldermuskelen løfter armen ut til siden.", "Løfter armen ut til siden"],
  ["ansikt", "ansiktsmusklene", "musklene du smiler med", "I ansiktet er det mange små muskler. De lager smil, rynker og blunk.", "Hjelper deg å smile"]
];
const MB = [
  ["triceps", "triceps", "muskelen bak på overarmen, som strekker armen", "Triceps sitter bak på overarmen og strekker albuen.", "Strekker armen"],
  ["rygg", "ryggmuskelen", "den brede muskelen i ryggen", "Ryggmuskelen trekker armene ned og bakover, som når du ror.", "Trekker armene bakover når du ror"],
  ["sete", "setemuskelen", "muskelen du sitter på", "Setemuskelen er kroppens største. Den hjelper deg opp trapper.", "Hjelper deg opp trapper"],
  ["legg", "leggmuskelen", "muskelen bak på leggen, som løfter hælen", "Leggmuskelen løfter hælen, så du kan gå på tå og hoppe.", "Løfter hælen når du går på tå"],
  ["akilles", "akillessenen", "den tykke senen rett over hælen", "Akillessenen fester leggmuskelen til hælen.", "Fester leggmuskelen til hælen"]
];
// Tekstene når man trykker på musklene (tegningens egne er for eldre elever)
const FORAN = {
  ansikt: ["ansiktsmusklene", "Mange små muskler. De hjelper deg å smile, blunke og tygge."], delta: ["skuldermuskelen", "Løfter armen ut til siden."], bryst: ["brystmuskelen", "Hjelper deg å gi en klem."], biceps: ["biceps", "Bøyer armen."],
  skraa: ["musklene på siden av magen", "Hjelper deg å vri kroppen."], mage: ["magemuskelen", "Hjelper deg opp når du ligger på ryggen."], underarm: ["musklene i underarmen", "Beveger hånda og fingrene. Knip hånda og kjenn!"],
  innside: ["musklene på innsiden av låret", "Klemmer beina sammen."], skredder: ["skreddermuskelen", "Kroppens lengste muskel. Den går på skrå over hele låret."], laar: ["lårmuskelen", "Strekker kneet når du sparker en ball."],
  knesene: ["en sene", "Sener er som sterke tau. De fester muskler til knokler."], skinn: ["muskelen foran på leggen", "Løfter foten opp når du går."]
};
const BAK = {
  kappe: ["kappemuskelen", "Trekker skuldrene opp. Prøv selv!"], delta: ["skuldermuskelen", "Løfter armen ut til siden."], skulderblad: ["musklene på skulderbladet", "Hjelper deg å svinge armen."], triceps: ["triceps", "Strekker armen."],
  rygg: ["ryggmuskelen", "Trekker armene bakover når du ror."], underarm: ["musklene i underarmen", "Bøyer hånda bakover og strekker fingrene."], sete: ["setemuskelen", "Kroppens største muskel. Den hjelper deg opp trapper."],
  hamstring: ["musklene bak på låret", "Bøyer kneet."], legg: ["leggmuskelen", "Løfter hælen når du går på tå."], akilles: ["akillessenen", "En tykk sene. Den fester leggmuskelen til hælen."]
};
const MUQ = lesQ(`1 # Hva gjør musklene? # De får kroppen til å bevege seg # De holder skitt og mikrober ute|De lager lyder om til beskjeder|De bestemmer hvilken øyefarge du får # Hver gang du beveger deg, arbeider muskler. # Hva skjer når du løfter armen? # 💪
1 # Hva skjer med muskelen når du bruker den mye og ofte? # Den blir sterkere # Den blir borte|Den blir til en knokkel|Den blir blå # Derfor er det bra å leke, klatre og løpe. # Hva skjer når du øver på å klatre? # 🧗
1 # Hvilke muskler bruker du når du smiler? # Musklene i ansiktet # Musklene i leggen|Musklene i ryggen|Musklene i foten # Du har mange små muskler i ansiktet. # Hvor er smilet ditt? # 😀
1 # Hva trenger musklene for å arbeide? # Mat og oksygen # Sand og salt|Såpe og vann|Strøm fra veggen # Blodet frakter både næring og oksygen til musklene. # Hva gir deg energi? # 🍞
1 # Hvilken muskel slår hele tida, også når du sover? # Hjertet # Biceps|Tunga|Lårmuskelen # Hjertet er en muskel som pumper blod rundt i kroppen. # Legg hånda på brystet. # ❤️
2 # Hva kan en muskel gjøre med en knokkel? # Bare trekke i den # Bare dytte på den|Både dytte og trekke like godt|Gjøre den lengre # En muskel blir kort når den arbeider, og da trekker den. Den kan ikke dytte. # Hva skjer med et tau når du vil flytte noe? # @arm
2 # Hva fester musklene til knoklene? # Sener # Hår|Blodårer|Lim # Kjenn rett over hælen. Der er en tykk sene. # Det begynner på S.
2 # Hva skjer med biceps når du bøyer armen? # Den blir kort og tykk # Den blir lang og tynn|Den flytter seg til ryggen|Den blir helt borte # Kjenn selv: Hold hånda på overarmen, og bøy armen. # Kjenn på overarmen din. # @arm
2 # Hvorfor blir du varm når du løper? # Musklene lager varme når de arbeider # Skoene varmer opp blodet i hele kroppen|Hjertet slår saktere når du løper|Knoklene gnir mot hverandre til de gløder # Derfor skjelver du også når du fryser. Da lager musklene varme. # Hva arbeider når du løper? # 🏃
2 # Hvorfor slår hjertet fortere når du løper? # Musklene trenger mer blod med oksygen # Hjertet blir redd for å bli igjen|Hjertet blir mindre når du løper|Musklene trenger mindre blod # Blodet frakter oksygen fra lungene til musklene. # Hva trenger musklene når de arbeider? # 🏃
3 # Hvorfor arbeider muskler ofte to og to? # Den ene bøyer, og den andre strekker # Den ene sover mens den andre spiser|Den ene er til pynt|Den ene dytter, og den andre holder fast # Muskler kan bare trekke. Derfor trengs det én på hver side. # Hvem strekker armen når biceps har bøyd den? # @arm
3 # Du bøyer armen. Hva gjør triceps bak på overarmen? # Den slapper av og blir lang # Den blir kort og tykk|Den hjelper til med å bøye|Den dytter på biceps # Når den ene trekker, må den andre slippe. # De to byttes på å arbeide. # @arm
3 # Hvilke muskler styrer du ikke selv? # Musklene i hjertet og tarmen # Musklene i armene og fingrene|Musklene i leggene og føttene|Musklene i tunga og leppene # De arbeider av seg selv, også når du sover. # Hva arbeider mens du sover?
3 # Du blir støl dagen etter en lang skitur. Hva betyr det? # Musklene har arbeidet mer enn vanlig # Musklene er i ferd med å bli til knokler|Musklene er blitt borte i løpet av natta|Musklene er blitt for lange til å brukes # Det går over av seg selv etter noen dager. Rolig bevegelse hjelper. # Er det farlig? # ⛷️
3 # Hvordan vet muskelen at den skal arbeide? # Hjernen sender beskjed gjennom nerver # Skjelettet sender beskjed gjennom huden|Muskelen bestemmer det helt alene|Magen sender beskjed når den er mett # Beskjeden går på et øyeblikk. # Hvem bestemmer at du skal vinke?
4 # Du holder en tung bok med rett arm lenge. Armen skjelver. Hvorfor? # Musklene arbeider hele tida og blir slitne # Musklene hviler fordi armen er i ro|Boka blir tyngre jo lenger du holder den|Knoklene i armen har sluttet å virke # Selv om armen er i ro, må musklene trekke for å holde boka oppe. # Må musklene arbeide når noe skal holdes oppe? # 📚
4 # En fotballspiller har vondt i akillessenen. Hva blir vanskelig? # Å gå på tå og hoppe # Å bøye albuen|Å smile til laget|Å snu på hodet # Senen fester leggmuskelen til hælen. # Hvor sitter senen? # @akil
4 # Du sitter helt stille på en stol. Hvilke muskler arbeider? # Blant annet hjertet og musklene som holder ryggen rett # Ingen av dem, for jeg beveger meg ikke i det hele tatt|Bare musklene i tærne og fingrene|Alle musklene, like mye som når jeg løper # Kroppen er aldri helt i ro. Du puster også med muskler. # Hva hadde skjedd med ryggen hvis alle musklene slapp?
4 # Hvor får musklene energien fra? # Fra maten du har spist # Fra tyngden av knoklene|Fra klærne du har på|Fra lyden rundt deg # Blodet frakter næringen dit den trengs. # Hvor kommer energien din fra? # 🍎
4 # Hva skjer med en muskel som ligger i gips i mange uker? # Den blir tynnere og svakere # Den blir større og sterkere|Den blir til en knokkel|Den blir helt lik som før # Muskler som ikke blir brukt, blir svake. Etterpå kan de trenes opp igjen. # Hva skjer når vi ikke bruker musklene?
5 # Klassen måler pulsen før og etter tjue hopp. Hva er den beste hypotesen? # Pulsen blir høyere etter hoppene # Pulsen blir lavere etter hoppene|Pulsen stopper mens vi hopper|Pulsen blir den samme uansett # Musklene trenger mer oksygen, så hjertet må slå fortere. # Hva kjenner du i brystet når du hopper?
5 # Hvorfor bør alle hoppe like mange ganger når klassen skal sammenligne pulsen? # Da blir sammenligningen rettferdig # Da får alle nøyaktig lik puls|Da går forsøket fortest mulig|Da blir ingen slitne av å hoppe # Vi endrer bare det vi vil undersøke. Resten holder vi likt. # Hva har du lært om rettferdige forsøk?
5 # Vi vil lage en modell av armen med to pinner og to strikker. Hva viser strikkene? # Musklene som bøyer og strekker armen # Knoklene i underarmen og overarmen|Huden utenpå armen|Blodet som renner i armen # Pinnene er knoklene. En modell ligner, men er ikke helt lik: Strikker trekker seg sammen av seg selv, mens muskler får beskjed fra hjernen. # Hva kan trekke i pinnene?
5 # En gepard har svært kraftige muskler i bakbeina. Hva passer det til? # Å løpe veldig fort et kort stykke # Å svømme langt ned i dype hav|Å stå helt stille hele dagen|Å grave lange ganger under jorda # Kroppen er tilpasset måten dyret lever på. # Hvordan fanger geparden mat? # 🐆`);
FIG["💪"] = () => em("💪"); FIG["@arm"] = () => arm65(); FIG["@akil"] = () => F.bilde("musklerbak", { maks: 230, lys: ["akilles"], alt: "Musklene bak på kroppen. Akillessenen lyser" });
const MUS = lesS(`1 # Musklene får oss til å bevege oss. # Knoklene kan bevege seg uten muskler.
1 # Hjertet er en muskel. # Hjertet er en knokkel.
2 # Sener fester muskler til knokler. # Sener fester håret til hodet.
2 # Muskler lager varme når de arbeider. # Muskler blir iskalde når de arbeider.
3 # Muskler kan bare trekke. # Muskler kan bare dytte.
3 # Biceps bøyer armen, og triceps strekker den. # Triceps bøyer armen, og biceps strekker den.
4 # Muskler som blir brukt, blir sterkere. # Muskler blir sterkest når vi ikke bruker dem.
4 # Du bruker muskler når du puster. # Du puster helt uten muskler.
5 # Et menneske har over 600 muskler. # Et menneske har omtrent 20 muskler.
5 # Hjernen sender beskjeder til musklene. # Musklene bestemmer over hjernen.`);
const STYRE = lesT(`0 # Beinmusklene når du sparker # Du bestemmer når du vil sparke.
0 # Fingrene når du tegner # Du bestemmer over fingrene.
0 # Ansiktet når du geiper # Du velger selv å geipe.
0 # Armen når du vinker # Du bestemmer når du vil vinke.
0 # Tunga når du snakker # Du styrer tunga med vilje.
1 # Hjertet som slår # Hjertet slår av seg selv.
1 # Tarmen som skyver på maten # Tarmen arbeider uten at du merker det.
1 # Musklene som gir deg gåsehud # Gåsehud kommer av seg selv når du fryser.
1 # Magesekken som knar maten # Magesekken arbeider av seg selv.`);
const arm65 = () => simTegn("arm", { v: 65 });
const MUPAR = [...MF, ...MB].map(x => [stor1(x[1]), x[4]]);
const MUX = {
  spm: (n, r) => spm(MUQ, n, r, "Beveg deg litt, og kjenn etter."), sant: (n, r) => sant(MUS, n, r, "Beveg deg litt, og kjenn etter."),
  foran: (n, r) => trykkO("muskler", (n < 2 ? MF.filter(x => x[0] !== "delta") : MF).map(x => [x[0], x[2], x[3]]), r, { sp: l => `Trykk på ${l}.`, hint: "Gjør bevegelsen, og kjenn hvilken muskel som blir hard." }),
  bak: (n, r) => trykkO("musklerbak", MB.map(x => [x[0], x[2], x[3]]), r, { sp: l => `Her ser vi kroppen bakfra. Trykk på ${l}.`, hint: "Gjør bevegelsen, og kjenn hvor det strammer." }),
  spor: (n, r) => r.sjanse(.6) ? sporM("muskler", MF, r, "Hva heter muskelen med spørsmålstegn?", "Hvor på kroppen er den?") : sporM("musklerbak", MB, r, "Her ser vi kroppen bakfra. Hva er merket med spørsmålstegn?", "Hvor på kroppen er den?"),
  par: (n, r) => parO("Hva hører sammen?", MUPAR.filter(x => n > 2 || !/Akilles|Triceps/.test(x[0])), r, n < 4 ? 3 : 4, "Gjør bevegelsen, og kjenn etter."),
  styrer: (n, r) => sort("Styrer du dette selv, eller går det av seg selv?", ["Jeg styrer selv", "Går av seg selv"], STYRE, r, n < 4 ? 6 : 7, "Kan du bestemme at det skal stoppe?"),
  // Still på armen
  arm: (n, r) => { const q = r.av([
    ["Bøy armen til biceps er kort og tykk.", [90, 130], 0, 120, "Biceps blir kort og tykk når armen er mye bøyd. Da trekker den i underarmen.", "Skyv glideren så hånda kommer nærmere skulderen."],
    ["Strekk armen til triceps er kort og tykk.", [0, 45], 110, 10, "Triceps strekker armen. Da blir den kort og tykk, og biceps blir lang og tynn.", "Skyv glideren så armen blir nesten rett."],
    ["Beveg armen til biceps er lang og tynn.", [0, 45], 100, 10, "Når armen er nesten rett, slapper biceps av og er lang og tynn.", "Hvordan er armen når biceps hviler?"],
    ["Beveg armen til triceps er lang og tynn.", [90, 130], 20, 120, "Når armen er mye bøyd, slapper triceps av og er lang og tynn.", "Triceps er den som strekker armen. Når hviler den?"],
    ["Beveg armen til begge musklene er middels lange.", [46, 84], r.av([0, 130]), 65, "Når armen er halvt bøyd, er begge omtrent like lange.", "Prøv et sted midt imellom rett og helt bøyd."]
  ].slice(0, n < 3 ? 2 : 5)), s = Math.max(0, Math.min(130, q[2] + 5 * r.hel(0, 4) * (q[2] > 60 ? -1 : 1))); return { type: "sim", sp: q[0], sim: "arm", start: { v: s }, maal: { vinkel: q[1] }, riktige: { v: q[3] }, hint: q[5], losning: q[4] }; },
  hvem: (n, r) => { const [sp, a] = r.av([["Du løfter en kopp opp til munnen.", 0], ["Du drar deg opp til ei grein.", 0], ["Du dytter ei dør opp.", 1], ["Du bærer en tung bok med bøyd arm.", 0], ["Du kaster en ball og strekker ut armen.", 1], ["Du dytter deg opp fra gulvet.", 1], ["Du bøyer armen for å klø deg på nesa.", 0], ["Du skyver en kasse bort fra deg.", 1]]), S = ["Biceps, som bøyer armen", "Triceps, som strekker armen"]; return { type: "valg", sp: `${sp} Hvilken muskel i overarmen trekker mest?`, fig: arm65(), valg: [...S, "Setemuskelen, som strekker hofta"], svar: S[a], hint: "Blir armen bøyd eller strukket?", losning: a ? "Armen skal bli rett. Da trekker triceps." : "Armen er bøyd eller skal bøyes. Da trekker biceps." }; },
  // Pulsen: teller i 30 sekunder, tabeller og søyler
  puls: (n, r) => { const N = r.av(NAVN), h = r.hel(38, 48), m = r.hel(65, 80), q = r.hel(0, n < 4 ? 1 : 3); if (q === 0) { const v = r.av([[h, "sitter i ro"], [m, "har hoppet"]]); return { type: "tall", sp: `${N} ${v[1]} og teller ${v[0]} slag på et halvt minutt. Hvor mange slag blir det på ett minutt?`, svar: v[0] * 2, enhet: "slag", hint: "Et helt minutt er to halve.", losning: `${v[0]} + ${v[0]} = ${v[0] * 2}. Pulsen er ${v[0] * 2} slag i minuttet.` }; } const p = [h * 2, h * 2 + r.hel(8, 14) * 2, m * 2], fig = F.soyler([["ro", p[0]], ["gå", p[1]], ["løpe", p[2]]], { over: true, maks: 180 }); return q === 1 ? { type: "tall", sp: `Søylene viser pulsen til ${N}. Hvor mange flere slag i minuttet er det når ${N} løper enn i ro?`, fig, svar: p[2] - p[0], enhet: "slag", hint: "Finn tallet over «løpe» og tallet over «ro». Trekk fra.", losning: `${p[2]} − ${p[0]} = ${p[2] - p[0]}. Musklene trenger mer blod når ${N} løper.` } : q === 2 ? { type: "valg", sp: `Søylene viser pulsen til ${N}. Hva er den beste forklaringen på at den høyeste søylen er «løpe»?`, fig, svar: "Musklene trenger mer oksygen", feil: ["Musklene trenger mindre oksygen", "Hjertet blir større av å løpe en tur", "Beina dytter blodet opp i hodet"], hint: "Hva frakter blodet til musklene?", losning: "Når musklene arbeider hardt, må hjertet pumpe mer blod med oksygen til dem." } : { type: "valg", sp: `Søylene viser pulsen til ${N}. Etter fem minutter i sofaen måler ${N} igjen. Hva er mest trolig?`, fig, svar: `Omtrent ${p[0]} slag`, feil: [`Omtrent ${p[2] + 20} slag`, `Omtrent ${p[2]} slag`, "Ingen slag"], hint: "Hvilken søyle ligner mest på å sitte i sofaen?", losning: `Når kroppen hviler, synker pulsen mot det den er i ro, omtrent ${p[0]}.` }; },
  regn: (n, r) => { const N = r.trekk(NAVN, 3), a = N.map(() => r.hel(8, 25)), inc = r.bland([3, 5, 7]), i = r.hel(0, 2); const fig = F.tabell([["Navn", "Uke 1", "Uke 4"], ...N.map((x, j) => [x, a[j], a[j] + inc[j]])]); return r.sjanse(.6) ? { type: "tall", sp: `Tre barn øver på knebøy i fire uker. Hvor mange flere klarer ${N[i]} i uke 4?`, fig, svar: inc[i], enhet: "knebøy", hint: "Trekk tallet for uke 1 fra tallet for uke 4.", losning: `${a[i] + inc[i]} − ${a[i]} = ${inc[i]}. Musklene blir sterkere når de blir brukt.` } : { type: "valg", sp: "Tre barn øver på knebøy i fire uker. Hvem har økt mest?", fig, valg: N, svar: N[inc.indexOf(7)], hint: "Regn ut forskjellen mellom uke 1 og uke 4 for hver.", losning: `${N[0]} klarer ${inc[0]} flere, ${N[1]} ${inc[1]} flere og ${N[2]} ${inc[2]} flere.` }; }
};
ferdighet({
  id: "nf3-muskler", fag: "natur", trinn: 3, kap: "Kroppen din", navn: "Musklene", ikon: "💪", om: "Hva skjer i kroppen når du beveger deg?",
  forklar: () => [
    { t: "Hold hånda på overarmen din, og bøy armen. Kjenner du at noe blir hardt? Det er en **muskel** som arbeider!", f: em("💪", 66) },
    { t: "Du har over **600 muskler**. Du bruker dem når du hopper, tygger, puster og smiler. **Trykk på musklene.**", f: F.bilde("muskler", { utforsk: FORAN }) },
    { t: "Slik ser musklene ut **bakfra**. Den største er den du sitter på. Kjenn også den tykke **senen** over hælen. Sener fester muskler til knokler.", f: F.bilde("musklerbak", { utforsk: BAK }) },
    { t: "En muskel kan bare **trekke**, ikke dytte. Derfor arbeider de ofte to og to. **Biceps** bøyer armen, og **triceps** strekker den. **Prøv selv!**", f: F.sim("arm") },
    { t: "Noen muskler styrer du selv, som armen. Andre går av seg selv, som **hjertet**. Tenk om du måtte huske å slå med hjertet hele natta!", f: kort([["👋", "styrer selv"], ["❤️", "av seg selv"]]) },
    { t: "Når du løper, trenger musklene mer **oksygen**. Da slår hjertet fortere. **Dra i glideren** og se på pulsen. Tallet ved hjertet er slag i minuttet.", f: F.sim("puls", { i: 0, a: 8 }, { vis: ["i"], avlesning: false }) },
    { t: "Prøv selv: Tell pulsen på halsen eller håndleddet i **30 sekunder**. Hopp tjue ganger, og tell igjen. Hva skjedde?", f: kort([["🧍", "tell"], "→", ["🤸", "hopp"], "→", ["🧍", "tell"]]) },
    { t: "**Husk:** Muskler **trekker** i knoklene. De arbeider ofte **to og to**, og de blir **sterkere** når du bruker dem.", f: F.bilde("muskler", { maks: 240, lys: ["biceps"], alt: "Musklene i kroppen. Biceps lyser" }) }
  ],
  oppgave: lag({ 1: ["spm", "foran", "foran", "sant", "styrer", "arm"], 2: ["spm", "foran", "bak", "par", "arm", "styrer", "sant"], 3: ["spm", "bak", "spor", "arm", "hvem", "puls", "par"], 4: ["spm", "spm", "spor", "hvem", "puls", "arm", "regn", "styrer"], 5: ["spm", "spm", "puls", "puls", "regn", "sant", "hvem"] }, MUX)
});

/* ============================== 18. HUDEN ============================== */
const HU = [
  ["overhud", "overhuden", "det tynne laget helt ytterst", "Overhuden er det ytterste laget. Den stenger mikrober og vann ute.", "Stenger mikrober ute"],
  ["underhud", "underhuden", "laget med fett nederst", "Fettet i underhuden holder på varmen og demper støt.", "Holder på varmen"],
  ["haar", "et hår", "håret som stikker opp av huden", "Hår vokser opp fra lærhuden og kan kjenne at noe kommer nær.", "Kjenner at noe kommer nær huden"],
  ["svette", "svettekjertelen", "den lange, krøllete kjertelen som lager svette", "Svettekjertelen lager svette, som kjøler deg ned.", "Kjøler deg ned når du er varm"],
  ["blodaare", "blodårer", "de røde og blå rørene med blod", "Blodårene gir huden mat og oksygen. Blodet er alltid rødt, også der vi tegner blått.", "Gir huden mat og oksygen"],
  ["laerhud", "lærhuden", "det tykke laget i midten", "I lærhuden er det årer, nerver og kjertler.", "Er laget der nervene og kjertlene ligger"]
];
// Tekstene når man trykker på delene (tegningens egne er for eldre elever)
const HUDEN = {
  haar: ["et hår", "Det kjenner at noe kommer nær huden."], pore: ["en pore", "Et bitte lite hull der svetten kommer ut."], overhud: ["overhuden", "Det tynne laget ytterst. Det stenger skitt og vann ute."], laerhud: ["lærhuden", "Det tykke laget i midten. Her er det blod, og her kjenner du at noe tar på deg."],
  underhud: ["underhuden", "Laget med fett. Det holder på varmen og er mykt når du faller."], talg: ["en talgkjertel", "Lager litt fett, så håret og huden holder seg myke."], muskel: ["en bitte liten muskel", "Den drar i håret når du fryser. Da får du gåsehud."],
  svette: ["en svettekjertel", "Lager svette når du er varm. Svetten kjøler deg ned."], blodaare: ["blodårer", "Her renner blodet. Det gir huden mat og oksygen. Blodet er alltid rødt, også der vi tegner blått."],
  folelegeme: ["en føler", "Den kjenner når noe tar lett på deg."], trykk: ["en annen føler", "Den kjenner når noe trykker hardt."]
};
const VAKTER = {
  taarer: ["tårer", "Skyller støv ut av øynene."], slim: ["slim", "I nesa og halsen. Slimet er klissete og fanger støv og mikrober."], spytt: ["spytt", "Skyller munnen og tar knekken på noen av mikrobene."], hud: ["huden", "En mur rundt hele deg. Mikrobene kommer ikke gjennom når huden er hel."],
  syre: ["magesyre", "Den er så sur at de fleste mikrobene i maten dør."], gode: ["gode bakterier", "De bor i tarmen din og hjelper deg. Ikke alle bakterier er farlige!"], mikrober: ["mikrober", "De er så små at vi ikke ser dem. Her er de tegnet mye større."]
};
const huMed = n => n < 3 ? HU.filter(x => x[0] !== "laerhud") : HU;
const FO = [["taarer", "det som skyller støv ut av øynene", "Tårer skyller øynene rene."], ["slim", "slimet som fanger støv i nesa og luftrøret", "Slimet fanger støv og mikrober. Så nyser eller hoster vi det ut, eller svelger det."], ["hud", "muren som stenger mikrober ute", "Huden er en tett mur. Er det hull i den, må såret holdes rent."], ["syre", "magesyra som dreper mikrober i maten", "Magesyra er så sterk at de fleste mikrober dør."], ["spytt", "det som skyller munnen", "Spytt skyller munnen og tar livet av en del bakterier."]];
const SAAR = ["Såret blør", "Blodet størkner", "Det blir en skorpe", "Skorpa faller av, og det er ny hud"];
const VASK = ["Skyll hendene i lunkent vann", "Ta såpe", "Gni godt, også mellom fingrene", "Skyll av såpa", "Tørk hendene"];
const HUQ = lesQ(`1 # Hva er kroppens største organ? # Huden # Hjertet|Nesa|Tunga # Huden dekker hele deg. Hos en voksen er den nesten to kvadratmeter, omtrent som ei dør. # Hva dekker hele deg?
1 # Hva gjør huden for deg? # Den stenger skitt og mikrober ute # Den pumper blod rundt i kroppen|Den hjelper deg å høre|Den tygger maten # Huden er en mur rundt hele kroppen. # Hva hadde kommet inn uten hud? # 🖐️
1 # Hva kjenner du med huden? # Om noe er varmt eller kaldt # Om noe lukter godt eller vondt|Om noe er rødt eller blått|Om noe smaker salt eller surt # I huden er det nerver som kjenner berøring, varme, kulde og smerte. # Hva merker du når du tar på snø? # ❄️
1 # Du har falt og fått et lite skrubbsår. Hva gjør du først? # Skyller det med rent vann # Gnir litt jord i det|Later som ingenting har skjedd|Plukker i det med fingrene # Rent vann skyller bort skitt og mikrober. Vis det til en voksen også. # Hva må bort fra såret? # 🩹
1 # Hva gjør du før du skal spise? # Vasker hendene # Klipper håret|Tar på votter|Pusser skoene # Da følger ikke mikrobene med maten inn i munnen. # Hva har hendene tatt på? # 🧼
2 # Hvorfor svetter du når du løper? # Svetten kjøler ned huden # Svetten gjør deg tyngre|Svetten varmer opp huden|Svetten lager nye hår # Når svetten fordamper, tar den med seg varme. # Hvordan kjennes det når våt hud tørker? # 🏃
2 # Hva er en skorpe til? # Den beskytter såret som gror # Den gjør såret større og dypere|Den er bare gammel og død skitt|Den holder såret vått hele tida # Derfor skal du ikke plukke på den. # Hva skjer under skorpa? # 🩹
2 # Hvorfor bruker vi solkrem og klær i sterk sol? # Fordi solstrålene kan skade huden # Fordi sola gjør huden våt|Fordi huden blir kald av sola|Fordi solstrålene lager sår i håret # Solbrent hud er skadd hud. Skygge og klær er den beste hjelpen, og solkrem er til resten. # Hva skjer hvis du blir solbrent? # ☀️
2 # Hvorfor får du gåsehud? # Små muskler reiser hårene # Hårene faller ut når du fryser|Huden har fått altfor mye sol|Svetten fryser til små isbiter # Dyr med pels blir tykkere i pelsen på samme måte. Da holder de bedre på varmen. # Når får du gåsehud?
2 # Hvilket lag i huden holder best på varmen? # Laget med fett innerst # Det tynne laget ytterst|Laget med hår|Laget med svette # Sel og hval har et veldig tykt fettlag. # Hva har selen mye av? # @hud
3 # Hvorfor kan ikke mikrobene lett komme gjennom huden? # Ytterst ligger mange lag med døde celler # Mikrobene er for store til å komme inn|Hårene på huden fanger alle mikrobene|Fettet innerst ligger utenpå hele kroppen # Får du et sår, er det et hull i muren. # Hva er ytterst i huden? # @hud
3 # Hvor blir det av gammel hud? # Den faller av i små biter # Den blir til negler på fingrene|Den synker inn i magen din|Den ligger der hele livet # Du lager nye hudceller hele tida. Litt av støvet hjemme er gammel hud. # Hva finner du mye av i støv?
3 # Hva gir huden fargen? # Fargestoffet melanin # Hvor mye du vasker deg|Hvor mye vann du drikker|Hvor gammel du er # Alle har melanin, men i ulik mengde. Det beskytter mot sola. All hud trenger likevel beskyttelse i sterk sol. # Det begynner på M.
3 # Du brenner fingeren litt på en varm kopp. Hva er best? # Skylle med lunkent vann og si fra til en voksen # Legge på isbiter og ikke si det til noen|Smøre på smør og vente til neste dag|Pakke fingeren godt inn i en varm vott # Rådet er lunkent, rennende vann i 20 minutter. Is kan skade huden enda mer. # Skal vannet være iskaldt?
3 # Hvorfor må du bruke såpe, og ikke bare vann? # Såpa løsner fett og mikrober # Såpa gjør vannet mye varmere|Såpa lager et nytt lag med hud|Såpa får hendene til å svette # Så skyller vannet dem bort. # Hva skjer med fett når du tar på såpe? # 🧼
4 # Hvorfor kjenner du lettere en liten ting med fingertuppene enn med leggen? # Det er flere sanseceller i fingertuppene # Det er tykkere fett inni fingertuppene|Fingertuppene er alltid mye varmere enn leggen|Leggen har ingen sanseceller i huden # Derfor bruker vi fingertuppene når vi vil kjenne nøye etter. Mange blinde leser punktskrift med dem. # Hvor er det flest som kan kjenne? # 👆
4 # Skyggen din er kortere enn du selv er. Hva forteller det om sola? # Den står høyt, så du bør beskytte huden # Den står lavt, så du kan sole deg fritt|Den er i ferd med å gå ned|Den er blitt mindre enn i går # Er skyggen like lang som deg eller kortere, trenger huden beskyttelse. # Når på dagen er skyggen kortest? # @skygge
4 # Hvorfor blir du rød i ansiktet når du er veldig varm? # Mer blod går ut i huden og blir kjølt ned # Alt blodet blir igjen i beina og føttene|Mindre blod går ut i huden når du er varm|Svetten farger huden rød når den tørker # Slik blir kroppen kvitt varme. Når du fryser, gjør den det motsatte. # Hva er rødt og finnes i huden?
4 # Hvorfor får vi en vaksine med en sprøyte gjennom huden? # Huden er for tett til at stoffet slipper inn # Huden smaker på vaksinen og sier fra til hjernen|Huden må ha et lite hull for å kunne puste|Huden blir tykkere av å bli stukket # Vaksinen lærer kroppen å kjenne igjen en sykdom. # Hva er huden god til? # 💉
4 # Hva er mikrober? # Bitte små levende ting # Små insekter med seks bein|Støv som har klumpet seg|Små steiner i jorda # Noen gjør oss syke, men mange er nyttige. Det lever gode bakterier på huden din hele tida. # Kan du se dem uten mikroskop? # 🦠
5 # To våte tøystykker ligger på to termometre. Det ene blir viftet på. Det viser lavest temperatur. Hva forklarer dette om svette? # Vann som fordamper, tar med seg varme # Vann som fordamper, lager mer varme|Lufta fra vifta er alltid iskald|Vann som fordamper, blir til is på huden # Vinden får vannet til å fordampe fortere. Derfor er det kaldt å være svett i vind. # Hva skjer med vannet i tøyet?
5 # Klassen gnir glitter på hendene og vasker seg på tre måter. Bare vann: mye glitter igjen. Såpe i 5 sekunder: litt igjen. Såpe i 30 sekunder: nesten ingenting. Hva viser forsøket? # Både såpe og god tid hjelper # Vann er like bra som såpe|Det er best å vaske seg fort|Glitter er farligere enn mikrober # Glitteret er en modell av mikrobene. # Sammenlign to og to.
5 # Hva er forskjellen på glitteret i forsøket og ekte mikrober? # Mikrober er levende og for små til å se # Mikrober er større enn glitter og sitter fast|Mikrober kan ikke flytte seg fra hånd til hånd|Mikrober kan bare vaskes bort uten såpe # Modellen viser hvordan ting sprer seg og blir vasket bort, men den er ikke helt lik. # Kan du se mikrober?
5 # Et dyr har tykk hud nesten uten hår og bor der det er svært varmt. Det ruller seg ofte i gjørme. Hva er en god forklaring? # Gjørma kjøler og beskytter mot sola # Gjørma gjør dyret usynlig for sola|Gjørma er dyrets mat|Gjørma holder dyret varmt om dagen # Elefanter gjør nettopp dette. De har ikke solkrem! # Hva trenger huden i sterk sol? # @elef`);
FIG["@hud"] = () => F.bilde("hud", { maks: 300, alt: "Huden skåret gjennom" }); FIG["@elef"] = () => dyrbilde("elefant", 200); FIG["🩹"] = () => em("🤕"); FIG["🖐️"] = () => em("🖐️"); FIG["🧼"] = () => em("🧼");
// Skyggen og sola: hvor lang er skyggen?
const skygge = (h, s) => { const W = 330, x0 = 96, g = 170, H = h * .82, S = s * .82; const vx = x0, k = `<g fill="none" stroke="${FARGE.ink}" stroke-width="4" stroke-linecap="round"><circle cx="${vx}" cy="${g - H + 12}" r="11" fill="#f2c39b"/><path d="M${vx} ${g - H + 24}V${g - H * .4}M${vx} ${g - H * .66}l-15 16M${vx} ${g - H * .66}l15 16M${vx} ${g - H * .4}L${vx - 11} ${g}M${vx} ${g - H * .4}L${vx + 11} ${g}"/></g>`, sx = Math.max(22, vx - 62), sy = Math.max(24, g - H - (H / S) * 26); return F.svg(W, 214, `<rect x="2" y="${g}" width="${W - 4}" height="10" rx="4" fill="#8cc26a"/><circle cx="${sx}" cy="${rd(sy)}" r="17" fill="#ffd23f" stroke="#e39a00" stroke-width="2"/><rect x="${vx}" y="${g + 1}" width="${rd(S)}" height="8" rx="4" fill="#3b3350" opacity=".75"/>` + k + F.tx(vx + S / 2, g + 34, `skygge ${s} cm`, { s: 17 }) + F.tx(vx + 24, g - H * .55, `${h} cm`, { s: 17, a: "start" }), { maks: 330, alt: `En person på ${h} cm med en skygge på ${s} cm` }); };
FIG["@skygge"] = () => skygge(130, 90);
const HUS2 = lesS(`1 # Huden dekker hele kroppen. # Huden dekker bare armene.
1 # Vi kan kjenne varme og kulde med huden. # Vi kan se med huden.
2 # Svette kjøler oss ned. # Svette varmer oss opp.
2 # Vi skal la skorpa være i fred. # Vi skal alltid plukke av skorpa.
3 # Huden lager nye celler hele tida. # Huden du ble født med, er den samme hele livet.
3 # Såpe hjelper med å løsne fett og mikrober. # Vann uten såpe tar alltid bort alle mikrober.
4 # All hud kan bli skadd av sterk sol. # Bare lys hud kan bli skadd av sterk sol.
4 # Det lever nyttige bakterier på huden. # Alle bakterier er farlige.
5 # Fett under huden holder på varmen. # Fett under huden gjør oss kaldere.
5 # Et sår er et hull i kroppens mur. # Et sår gjør huden tettere enn før.`);
const SOLV = lesT(`0 # Leke i skyggen midt på dagen # Da er sola sterkest.
0 # Ha på solhatt og T-skjorte # Klær beskytter huden godt.
0 # Smøre solkrem der klærne ikke dekker # Solkrem hjelper på resten.
0 # Smøre på nytt etter bading # Noe av kremen blir vasket av.
0 # Bruke solbriller # Øynene trenger også beskyttelse.
1 # Ligge lenge i sola midt på dagen # Huden kan bli brent.
1 # Bade uten T-skjorte og krem hele dagen # Solstrålene når deg også i vannet.
1 # Tro at det er trygt fordi det er litt skyer # Mange av strålene kommer gjennom tynne skyer.
1 # Vente med solkrem til huden er rød # Da er huden allerede skadd.`);
const HUX = {
  spm: (n, r) => spm(HUQ, n, r, "Tenk på hva huden gjør for deg."), sant: (n, r) => sant(HUS2, n, r, "Tenk på hva huden gjør for deg."),
  finn: (n, r) => trykkO("hud", huMed(n).map(x => [x[0], x[2], x[3]]), r, { sp: l => `Her er huden skåret gjennom. Trykk på ${l}.`, hint: "Ytterst er øverst på tegningen." }),
  spor: (n, r) => sporM("hud", huMed(n), r, "Her er huden skåret gjennom. Hva er merket med spørsmålstegn?", "Er det et lag, eller er det noe inni et lag?"),
  par: (n, r) => parO("Hva gjør delene av huden?", huMed(n).map(x => [stor1(x[1]), x[4]]), r, n < 4 ? 3 : 4, "Se for deg tegningen av huden."),
  forsvar: (n, r) => trykkO("forsvar", FO, r, { sp: l => `Trykk på ${l}.`, hint: "Er det i øynene, i nesa, i munnen, i magen eller utenpå kroppen?" }),
  saar: (n, r) => r.sjanse(.5) ? { type: "rekke", sp: "Du har skrubbet kneet. Hvordan gror såret? Sett i rekkefølge.", svar: SAAR, hint: "Først blør det. Hva skjer så med blodet?", losning: "Blodet skyller ut skitt og størkner. Skorpa beskytter mens det vokser ny hud under." } : (i => ({ type: "valg", sp: "Bildene viser et sår som gror. Hva skjer på bildet med spørsmålstegn?", fig: F.bilde("saar", { spor: "s" + (i + 1) }), valg: r.bland(SAAR), svar: SAAR[i], hint: "Bildene går i rekkefølge fra venstre til høyre, først øverst og så nederst.", losning: "Rekkefølgen er: " + SAAR.map((x, j) => `${j + 1}. ${x}.`).join(" ") }))(r.hel(0, 3)),
  vask: (n, r) => ({ type: "rekke", sp: "Hvordan vasker du hendene godt? Sett i rekkefølge.", svar: n < 3 ? VASK.filter((_, i) => i !== 0) : VASK, hint: "Såpa må skylles av til slutt, før du tørker.", losning: "Bruk god tid. Hele vasken med tørking tar 40 til 60 sekunder." }),
  sol: (n, r) => sort("Er dette lurt når sola er sterk?", ["Lurt", "Ikke lurt"], SOLV, r, n < 3 ? 5 : 7, "Skygge, klær og solkrem hjelper huden."),
  skygge: (n, r) => { const h = r.hel(12, 14) * 10, ja = r.sjanse(.5), s = ja ? h - r.hel(2, 6) * 10 : h + r.hel(2, 9) * 10; return r.sjanse(.6) ? { type: "valg", sp: "Er skyggen kortere enn deg, er sola sterk. Bør barnet på tegningen beskytte huden?", fig: skygge(h, s), valg: ["Ja, skyggen er kortest", "Nei, skyggen er lengst"], svar: ja ? "Ja, skyggen er kortest" : "Nei, skyggen er lengst", hint: "Sammenlign de to tallene.", losning: ja ? `Barnet er ${h} cm, og skyggen er ${s} cm. Skyggen er kortest, så sola står høyt og er sterk.` : `Barnet er ${h} cm, og skyggen er ${s} cm. Skyggen er lengst, så sola står lavt og er svakere.` } : { type: "tall", sp: `Hvor stor er forskjellen på barnet og skyggen?`, fig: skygge(h, s), svar: Math.abs(h - s), enhet: "cm", hint: "Trekk det minste tallet fra det største.", losning: ja ? `${h} − ${s} = ${h - s}. Skyggen er kortest, så huden trenger beskyttelse.` : `${s} − ${h} = ${s - h}. Skyggen er lengst, så sola står lavt.` }; },
  // Forsøk med glitter på hendene
  glitter: (n, r) => { const v = r.hel(34, 48), s = r.hel(14, 24), l = r.hel(1, 6), M = [["Bare vann", v], ["Såpe i 5 sek", s], ["Såpe i 30 sek", l]], t = F.tabell([["Slik vasket de", "Glitter igjen"], ...M]), q = r.hel(0, 2); return q === 0 ? { type: "tall", sp: "Klassen hadde glitter på hendene og vasket seg. Hvor mye mindre glitter er igjen med såpe i 30 sekunder enn med bare vann?", fig: t, svar: v - l, enhet: "biter", hint: "Trekk det minste tallet fra det største.", losning: `${v} − ${l} = ${v - l}. Såpe og god tid virker best.` } : q === 1 ? { type: "valg", sp: "Glitteret er en modell av mikrober. Hvilken vask virket best?", fig: t, valg: M.map(x => x[0]), svar: "Såpe i 30 sek", hint: "Hvor er det minst glitter igjen?", losning: `Med såpe i 30 sekunder var det bare ${l} ${l === 1 ? "bit" : "biter"} igjen.` } : { type: "valg", sp: "Hvilke to rader må vi sammenligne for å finne ut om god tid hjelper?", fig: t, svar: "Såpe i 5 sek og såpe i 30 sek", feil: ["Bare vann og såpe i 5 sek", "Bare vann og såpe i 30 sek", "Bare den øverste raden"], hint: "Bare tida skal være forskjellig.", losning: "I de to radene er det såpe begge ganger. Bare tida er forskjellig." }; }
};
ferdighet({
  id: "nf3-huden", fag: "natur", trinn: 3, kap: "Kroppen din", navn: "Huden", ikon: "🖐️", om: "En mur rundt hele deg, som kjenner og kjøler.",
  forklar: () => [
    { t: "Stryk fingeren over armen din. Hva kjenner du? **Huden** er rundt hele deg. Den er kroppens **største organ**!", f: em("🖐️", 66) },
    { t: "Huden er tynn, men den har flere **lag**. Her er en liten bit gjort mye større. **Trykk på delene.**", f: F.bilde("hud", { utforsk: HUDEN }) },
    { t: "Huden er en **mur**. Den stenger ute skitt og **mikrober**. Mikrober er så små at vi ikke kan se dem. Noen kan gjøre oss syke.", f: F.bilde("forsvar", { utforsk: VAKTER }) },
    { t: "Huden **kjenner etter**: varmt, kaldt, mykt, hardt og vondt. Når det gjør vondt, trekker du deg unna. Slik passer huden på deg.", f: kort([["🔥", "varmt"], ["❄️", "kaldt"], ["🌵", "stikker"]]) },
    { t: "Er du varm, **svetter** du. Svetten tar med seg varme når den fordamper. Fryser du, får du **gåsehud**, og fettet under huden holder på varmen.", f: F.bilde("hud", { maks: 320, lys: ["svette", "underhud"], alt: "Huden skåret gjennom. Svettekjertelen og fettlaget lyser" }) },
    { t: "Et sår er et **hull i muren**. Skyll det med rent vann. Blodet størkner, og så kommer en skorpe. Ikke plukk på den! Under den vokser det ny hud.", f: F.bilde("saar", { maks: 330, alt: "Fire bilder av et sår som gror" }) },
    { t: "Sterk sol kan skade huden. Er **skyggen din kortere enn deg**, trenger du skygge, klær og solkrem. Det gjelder all slags hud.", f: skygge(130, 90) },
    { t: "Vask hendene med **såpe** og god tid, særlig før du spiser og etter at du har vært på do.", f: kort([["🧼", "såpe"], "→", ["💧", "skyll"], "→", ["👏", "tørk"]]) },
    { t: "**Husk:** Huden **beskytter** deg, **kjenner** for deg og passer på at du ikke blir for **varm** eller for **kald**.", f: kort([["🧱", "mur"], ["👆", "føler"], ["🌡️", "varme"]]) }
  ],
  oppgave: lag({ 1: ["spm", "spm", "finn", "saar", "sol", "sant", "vask"], 2: ["spm", "finn", "forsvar", "saar", "sol", "sant", "vask", "spor"], 3: ["spm", "finn", "spor", "forsvar", "par", "sol", "glitter", "vask"], 4: ["spm", "spm", "spor", "par", "skygge", "glitter", "sant"], 5: ["spm", "spm", "skygge", "glitter", "par", "sant"] }, HUX)
});
}
