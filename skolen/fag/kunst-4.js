/* ==================== Kunst og håndverk 4. trinn: tre, leire, strikking og søm, materialer og tradisjon ====================
   Planen med kapitler, rekkefølge og mål ligger i plan/kunst-4.js. Fakta om materialer og teknikker følger tegnefilene (tegn/handverk.js, design.js, kunst.js, kunstverk.js). */
{
/* ---------- Hjelpere (de samme står i alle filene for kunst og håndverk på 4. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Bildekoder: v:sag (verktøy) · s:never (materiale) · t:tove:2 (steg i en teknikk) · r:kniv (trygt) · f:kniv (farlig) · g:tine (gjenstand) · h:lavvo (bygg) · d:tak_sal (bygningsdel) · p:hund (piktogram)
   x:hund (forbudsskilt) · o:gresk (ornament) · m:fugl (motiv) · j:tapp (skjøt) · u:barn (utsnitt) · k:ramme:fyr (komposisjon) · op:jeans:til · rep:sokk:for · dr:sari (drakt) · w:bolgen (kunstverk) · eller et navn i FIG.
   En ting med bilde skrives «never @ s:never». «@ s:never» er bare bildet.
   Spørsmål:  grad # spørsmål # svar # feil|feil >> hvorfor det er feil|feil # forklaring # hint # bildekode
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Ting:      kurvnummer # ting # hvorfor den hører til der */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {};
// Ekte kunstverk uten tittel, med en nøytral tekst for skjermlesere så svaret ikke røpes
const VERK = (id, b, o = {}) => F.kunstverk(id, { liten: !!b && b < 200, maks: b || 320, alt: "Et kunstverk", ...o });
const figur = (f, b) => { if (!f) return undefined; const [k, id, d] = f.split(":").map(q => q.trim()), a = { alt: "Tegning", ...(b ? { b } : {}) }; if (id === undefined) return FIG[k](b);
  return { v: () => F.verktoy(id, { b: b || 130 }), s: () => F.stoffprove(id, { b: b || 130, alt: "Et materiale" }), t: () => F.teknikk(id, +d, { b: b || 300, nr: false, alt: "Et steg i arbeidet" }), r: () => F.trygg(id, true, { b: b || 300, alt: "Slik gjør du det trygt" }), f: () => F.trygg(id, false, { b: b || 300, alt: "Noe her er farlig" }), g: () => F.gjenstand(id, a), h: () => F.bygg(id, { b: b || 230, alt: "Et bygg" }), d: () => F.bygningsdel(id, a), p: () => F.piktogram([id], { slag: "skilt" }), x: () => F.piktogram([id], { slag: "forbud" }), o: () => F.ornament(id, { alt: "Et mønster" }), m: () => F.motiv(id), j: () => F.treskjot(id, { b: b || 240, vis: d || "fra", alt: "To trebiter som skal settes sammen" }), u: () => F.utsnitt(id), k: () => F.komposisjon(id, d || "fyr"), op: () => F.oppsirkulert(id, { vis: d || "begge", ...a }), rep: () => F.reparasjon(id, d || "for", a), dr: () => F.drakt(id, a), mb: () => F.plantegn(id, a), w: () => VERK(id, b) }[k](); };
const ord = s => s.split("@")[0].trim();
const X = (s, b = 120) => { const [t, f] = s.split("@").map(x => x.trim()); return f ? (t ? { f: figur(f, b), t } : { f: figur(f, b) }) : t; };
const Xs = (l, b) => l.map(x => X(x, b));
// Flere figurer side om side, med tekst under: rad([["v:sag", "sag"], …])
const rad = (l, b = 120) => `<div style="display:flex;flex-wrap:wrap;gap:10px 16px;justify-content:center;align-items:flex-end">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center;font-weight:700;font-size:16px;line-height:1.25">${f[0] === "<" ? f : figur(f, b)}${t ? `<div>${escT(t)}</div>` : ""}</div>`).join("")}</div>`;
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const f = D(feil).map(x => x.split(">>").map(y => y.trim())); return { n: +n, sp, svar, feil: f.map(x => x[0]), hvis: Object.fromEntries(f.filter(x => x[1])), los, hint, fig }; });
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
// ---------- Oppgavene: hver av disse gir en funksjon (n, r) => oppgave ----------
const spm = (Q, hint) => (n, r) => { const q = r.av(Q.filter(x => x.n === n)), f = r.trekk(q.feil, 3), h = Object.fromEntries(f.filter(x => q.hvis[x]).map(x => [x, q.hvis[x]])); return { type: "valg", sp: q.sp, svar: X(q.svar), feil: Xs(f), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, ...(Object.keys(h).length ? { hvis: h } : {}) }; };
const sant = (S, hint, sp = "Hvilke setninger er sanne?") => (n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const sort = (sp, kurver, T0, antall, hint, b = 84) => (n, r) => { const br = r.bland(kurver.map((_, i) => i)), m = typeof antall === "function" ? antall(n) : antall, ut = kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1)); for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [X(t[0], b), br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => { const l = ut.filter(t => t[1] === i).map(t => ord(t[0])); return `**${k}:** ${l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l) + "."}`; }).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") }; };
const parO = (sp, L, antall, hint, b = 100) => (n, r) => { const l = []; for (const x of r.bland(L)) if (l.length < (typeof antall === "function" ? antall(n) : antall) && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(([a, c]) => [X(a, b), X(c, b)]), hint, losning: l.map(([a, c, h]) => h || `${stor1(ord(a) || "Bildet")}: ${pkt(ord(c))}`).join("\n") }; };
// Steg i en teknikk: [id, navn, korte setninger (én til hvert bilde i F.teknikk(id)), laveste grad, 1 = rekkefølgen er ikke fast]
const steg = (LL, hint = "Tenk: hva må være ferdig før du kan gjøre det neste?") => (n, r) => { const [id, navn, L, , fri] = r.av(LL.filter(x => (x[3] || 1) <= n)), i = r.hel(0, L.length - 1), slag = n === 1 || fri ? r.av(["bilde", "tekst"]) : n === 2 ? r.av(["bilde", "rekke", "neste"]) : r.av(["rekke", "rekke", "neste", "for"]), los = `${stor1(navn)}, steg for steg:\n` + L.map((x, j) => `${j + 1}. ${x}`).join("\n");
  if (slag === "bilde") return { type: "valg", sp: `Hvilket bilde passer til dette?\n«${L[i]}»`, svar: { f: figur(`t:${id}:${i + 1}`, 160) }, feil: L.map((_, j) => j).filter(j => j !== i).map(j => ({ f: figur(`t:${id}:${j + 1}`, 160) })), hint: "Se på hendene og redskapene.", losning: los };
  if (slag === "tekst") return { type: "valg", sp: "Hva skjer på bildet?", fig: figur(`t:${id}:${i + 1}`), svar: L[i], feil: L.filter((_, j) => j !== i), hint: "Se på hendene og redskapene.", losning: los };
  if (slag === "rekke") return { type: "rekke", sp: `${stor1(navn)}: sett ${n < 4 ? "bildene" : "stegene"} i riktig rekkefølge.`, svar: L.map((x, j) => n < 3 ? { f: figur(`t:${id}:${j + 1}`, 150), t: x } : n === 3 ? { f: figur(`t:${id}:${j + 1}`, 170) } : x), hint, losning: los };
  const j = slag === "for" ? r.hel(1, L.length - 1) : r.hel(0, L.length - 2), k = slag === "for" ? j - 1 : j + 1; return { type: "valg", sp: slag === "for" ? `${stor1(navn)}. Hva gjorde du rett før dette?\n«${L[j]}»` : `${stor1(navn)}. Nå har du gjort dette:\n«${L[j]}»\nHva er neste steg?`, fig: n < 4 ? figur(`t:${id}:${j + 1}`) : undefined, svar: L[k], feil: L.filter((_, q) => q !== j && q !== k), hint, losning: los }; };
// En plan der ett eller to steg er gale. P = [[navn, [riktige steg i rekkefølge]]], G = [[galt steg, hvorfor]]
const feilO = (P, G, hint) => (n, r) => { const [navn, l] = r.av(P), g = r.trekk(G, n > 4 ? 2 : 1), ut = r.trekk(l.map((_, i) => i), 4).sort((a, b) => a - b).map(i => l[i]); g.forEach(x => ut.splice(r.hel(0, ut.length), 0, x[0])); return { type: "merk", sp: `${navn} Trykk på ${g.length > 1 ? "de to setningene som er gale" : "setningen som er gal"}.`, biter: ut, svar: g.map(x => ut.indexOf(x[0])).sort((a, b) => a - b), hint, losning: g.map(x => `«${x[0]}» er galt. ${x[1]}`).join("\n") }; };
const rekkeO = (L, hint) => (n, r) => { const [, sp, l, h] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "rekke", sp, svar: Xs(l, 120), hint: h || hint, losning: l.map((x, i) => `${i + 1}. ${ord(x)}`).join("\n") }; };
const trykkO = L => (n, r) => { const [, bilde, del, sp, los, hint, blant] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "trykk", sp, bilde, svar: del, ...(blant ? { blant } : {}), losning: los, hint }; };
const tegnO = L => (n, r) => { const [, sp, sjekk, los, o] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "tegnfelt", sp, sjekk, losning: los, ...o }; };
const raskO = L => (r, n) => { const [q, s, nok] = r.av(L); return { q, svar: s, feil: r.trekk([...new Set(L.filter(x => x[1] !== s && (!nok || x[2] === nok)).map(x => x[1]))], 3) }; };
// Hvilke slags oppgaver som trekkes på hver grad
const velg = o => (n, r) => r.av(o[n])(n, r);
const NAVN = ["Amina", "Jonas", "Sara", "Emil", "Leila", "Oskar", "Nora", "Yusuf", "Ida", "Tobias", "Mei", "Elias", "Fatima", "Henrik", "Aslak", "Zofia", "Ravi", "Tiril", "Adam", "Hanna"];

/* ================= EN TING AV TRE ================= */
const TRE_STEG = [
  ["maale_merke", "Måle og merke", ["Mål to ganger før du setter merket.", "Merk med en liten v der målet er.", "Legg vinkelhaken mot kanten, og dra streken.", "Skraver den siden som skal bort."]],
  ["sage", "Sage", ["Spenn emnet fast, så det ikke rikker seg.", "Dra saga bakover noen ganger for å lage et spor.", "Sag med lange, rolige tak på skrå.", "Ta små, lette tak på slutten."]],
  ["bore", "Bore", ["Lag et lite merke med syl der hullet skal være.", "Legg en trebit under, og spenn fast.", "Hold boret rett, og start sakte.", "La boret gå mens du drar det ut igjen."]],
  ["pusse", "Pusse", ["Begynn med grovt sandpapir rundt en kloss.", "Puss langs fibrene.", "Bytt til finere papir.", "Sug opp støvet før du går videre."]]
];
const TRE_Q = lesQ(`
1 # Hvilket verktøy deler planken i to? # @ v:ryggsag # @ v:hammer|@ v:sandpapir|@ v:vinkel # Tennene på saga skjærer gjennom veden. # Se etter tenner.
1 # Hvilket verktøy hjelper deg å tegne en strek rett over planken? # @ v:vinkel # @ v:tvinge|@ v:rasp|@ v:limflaske # Vinkelhaken ligger mot kanten og gir et rett hjørne. # Den har form som en stor L.
1 # Hva gjør du med planken før du sager? # spenner den fast # pusser den blank|maler den|legger den på fanget # En planke som sitter fast, sklir ikke, og begge hendene er trygge. # Hva må planken ikke gjøre? # r:sag
1 # Hva betyr det å måle to ganger? # å sjekke målet en gang til # å måle to planker|å gange målet med to|å bruke to blyanter # Oppdager du feilen før du sager, kan du bare flytte streken. # Hvorfor er det lurt å sjekke?
1 # Hva bruker du til å gjøre treet glatt? # @ v:sandpapir # @ v:syl|@ v:tommestokk|@ v:spiker # Sandpapiret sliper bort fliser og merker. # Det kjennes ru ut.
1 # Hva gjør du med langt hår når du skal bore? # setter det opp # lar det henge|blåser på det|holder det med hånda # Boret går rundt og kan dra med seg håret. # Hva skjer med noe løst nær noe som går rundt? # r:har
1 # Hvem bestemmer når du kan bruke drill? # læreren # den som er først|den eldste i gruppa|ingen # Du må ha fått opplæring, og læreren må si ja og være i nærheten. # Hvem har ansvaret i verkstedet?
2 # Hvorfor drar du saga bakover de første gangene? # for å lage et spor # for å slipe bladet|for å varme treet|for å spare krefter # I sporet ligger bladet støtt når du begynner å sage. # Hva trenger bladet å hvile i? # t:sage:2
2 # Hva viser skraveringen på planken? # den delen som skal bort # hvor du skal male|den fineste siden|hvor hånda skal ligge # Da vet du hvilken side av streken du skal sage på. # Trenger du begge delene? # t:maale_merke:4
2 # Hvilken vei pusser du? # langs fibrene # på tvers av fibrene|i små sirkler|hvor som helst # På tvers blir det riper som synes. # Se på de lange strekene i treet. # t:pusse:2
2 # Hvilket sandpapir bruker du først? # det groveste # det fineste|det blankeste|det tynneste # Det grove tar mest. Det fine tar bort ripene etter det grove. # Hva må bort først: store eller små merker?
2 # Hvorfor lager du et merke med syl før du borer? # Da sklir ikke boret. # Da blir hullet større.|Da blir boret kaldere.|Da trenger du ikke måle. # Spissen på boret setter seg i det lille merket. # Hva kan skje på en glatt planke? # t:bore:1
2 # Hva legger du under planken når du borer helt gjennom? # en trebit # en pute|en glassplate|hånda di # Da borer du ikke i bordet, og kanten på undersiden sprekker mindre. # Hva møter boret når det kommer ut?
2 # Hvor skal ermene være når du borer? # brettet opp # trukket over hendene|løse og lange|knyttet sammen # Et løst erme kan vikle seg rundt boret. # Hva kan boret få tak i?
3 # Hvorfor tar du små, lette tak på slutten av sagingen? # Da brekker ikke kanten av. # Da blir saga skarpere.|Da blir planken lengre.|Da går det mye fortere. # Den siste, tynne biten kan flise seg opp. Be gjerne noen støtte enden. # Hva skjer med den siste, tynne biten? # t:sage:4
3 # På hvilken side av streken sager du? # på siden som er skravert # midt på streken|på siden du skal beholde|det har ikke noe å si # Saga tar bort litt tre. Sager du i det som skal bort, blir delen din lang nok. # Hvor skal sagsporet ta av treet?
3 # Sagbladet lager et spor på 2 mm. Hva blir de 2 millimeterne til? # sagmugg # lim|fliser til taket|et lengre bord # Tennene river løs små biter, og de faller ned som sagmugg. # Se under saga.
3 # Tennene på saga er bøyd annenhver gang til hver side. Hvorfor? # Da setter ikke bladet seg fast. # Da veier saga mindre.|Da blir saga finere å se på.|Da kan den sage stein. # Sporet blir litt bredere enn bladet. # Er sporet like smalt som bladet?
3 # Hva gjør du med støvet etter pussing? # suger det opp # feier det hardt|blåser på det|lar det ligge # Støvsuger eller fuktig klut holder støvet borte fra lufta du puster i. # Hvor havner støv når du feier? # t:pusse:4
3 # Du skal bore fire hull med like stor avstand. Hva gjør du først? # merker alle fire # borer det første|pusser planken|maler hullene # Når alle merkene står der, kan du sjekke avstanden før du borer. # Hva er lett å rette, og hva er ikke lett å rette?
3 # Hvordan holder du drillen? # rett opp og ned mot planken # på skrå inn mot deg selv|med to fingre|over hodet # Står boret skrått, blir hullet også skrått. # Hvordan skal hullet gå? # t:bore:3
4 # En planke er 1 meter. Du skal ha to biter på 50 cm. Hvorfor blir den ene litt for kort? # Sagsporet tar litt tre. # Treet krymper mens du sager.|Tommestokken er for lang.|50 og 50 blir ikke 100. # Sporet er omtrent 2 mm bredt. Det treet blir til sagmugg, så det blir ikke nok til to hele biter. # Hvor blir sagmuggen av?
4 # Pinnen til knaggen er 10 mm tykk. Hvor stort hull borer du? # 10 mm # 5 mm|20 mm|100 mm # Pinnen skal gå trangt inn i hullet, så limet holder. # Pinnen skal passe akkurat.
4 # Et hull skal bare være 2 cm dypt. Hva viser deg når du skal stoppe? # teip på boret ved 2 cm # sagmuggen på bordet|en strek på gulvet|lyden av motoren # Teipen viser når du må stoppe. # Hva kan du sette på boret?
4 # Hva er riktig rekkefølge på sandpapirene? # 80, så 120, så 180 # 180, så 120, så 80|120, så 80, så 180|bare 180 # Lavt tall er grovt, og høyt tall er fint. # Lavt tall betyr store korn.
4 # Hvorfor pusser du de skarpe kantene litt runde? # Da får ingen fliser i hånda. # Da blir planken mye tyngre.|Da krymper hullene.|Da slipper du å male planken. # Det heter å brekke kanten. To–tre drag er nok. # Hva kjenner du når du drar hånda over en skarp kant?
4 # Saga går skjevt. Hva bør du gjøre? # starte rolig på nytt i streken # trykke hardere og sage fortere|bøye bladet på plass|snu saga på hodet # Små, rolige tak hjelper deg tilbake til streken. Trykker du hardt, blir det enda skjevere. # Hjelper det å bruke mer kraft?
4 # Hvorfor velger du en planke uten store kvister til en knaggrekke? # Kvister er harde og kan sprekke. # Kvister lukter vondt.|Kvister gjør planken kortere.|Kvister kan ikke males. # Boret og saga hopper lett når de treffer en kvist. # Er en kvist hardere eller mykere enn resten?
5 # Du skal lage fire like bein til en krakk. Hva er lurest? # bruke det første som mal # måle hvert bein på øyemål|sage alle uten å merke|sage det lengste til slutt # Med én mal blir alle like lange, og krakken vipper ikke. # Hvordan blir delene helt like?
5 # Krakken vipper. Tre bein er 24 cm, og ett er 23,5 cm. Hva kan du gjøre? # sage de tre andre til 23,5 cm # sage det korte enda kortere|male alle beina|snu krakken på hodet # Da blir alle like lange. Du kan ikke sage et bein lengre. # Hvilke bein kan du gjøre noe med?
5 # Hvorfor lager vi en kuttliste før vi begynner? # Da ser vi hvor mye tre vi trenger. # Da slipper vi å måle delene etterpå.|Da blir treet mykere.|Da trenger vi ingen tegning. # Lista viser hver del med mål og antall, så ingenting blir glemt eller sløst bort. # Hva kan du regne ut fra ei liste?
5 # Hull for knagger er boret 5 mm for høyt på den ene siden. Hva sier det deg? # Mål fra den samme kanten hver gang. # Bor alltid hullene uten å merke.|Bruk en større drill.|Mål helt nede fra gulvet. # Måler du fra to ulike kanter, blir små feil lagt sammen. # Hvor begynte målingen?
5 # Du har en rest på 30 cm. Trenger du en del på 28 cm, hva gjør du? # bruker resten # kjøper en ny planke|kaster resten|limer på 2 cm # Se i restekassa først. Det sparer både tre og penger. # Er resten lang nok?
5 # Knaggen løsner når du henger opp jakka. Hva gjør den sterkere? # et dypere hull og nytt lim # maling over sprekken|en lengre knagg|en tyngre jakke # Jo mer av pinnen som er inne i treet, jo bedre sitter den. # Hvor mye av pinnen er inne i planken?
5 # Hvorfor lar du knaggene peke litt oppover? # Da sklir ikke jakka av. # Da blir de lettere å male.|Da går det fortere å bore.|Da trenger de ikke lim. # Jakka glir inn mot veggen i stedet for ut. Hullene bores da litt på skrå. # Hvilken vei drar jakka?
`);
const TRE_S = lesS(`
1 # Mål en ekstra gang før du sager. # Sag først, og mål etterpå.
1 # Planken må sitte fast når du sager. # Planken bør ligge løst når du sager.
1 # Langt hår skal settes opp når noen borer. # Langt hår kan henge løst når du borer.
2 # Du pusser langs fibrene. # Du pusser på tvers av fibrene.
2 # Bruk grovt sandpapir først og fint etterpå. # Bruk fint sandpapir først og grovt etterpå.
2 # Et merke med syl hindrer at boret sklir. # Et merke med syl gjør hullet dypere.
3 # Sagsporet tar bort litt av treet. # Planken blir ikke kortere av å sage i den.
3 # Sag på den siden av streken som skal bort. # Sag på den siden av streken du skal beholde.
3 # Støv fra pussing bør suges opp. # Støv fra pussing bør feies hardt opp i lufta.
4 # Lavt tall på sandpapiret betyr grovt papir. # Høyt tall på sandpapiret betyr grovt papir.
4 # Mål alltid fra den samme kanten. # Bytt kant å måle fra for hver strek.
5 # Et pinnehull skal være like stort som pinnen. # Et pinnehull skal være dobbelt så stort som pinnen.
5 # Med én mal blir delene like lange. # Uten mal blir delene like lange av seg selv.
`);
const TRE_T = lesT(`
0 # @ v:tommestokk
0 # @ v:vinkel
0 # @ v:blyant
0 # @ v:maalebaand
0 # @ v:meterstokk
1 # @ v:ryggsag
1 # @ v:fuksvans
1 # @ v:lovsag
1 # @ v:gjaeringskasse
2 # @ v:sandpapir
2 # @ v:rasp
2 # @ v:fil
`);
// En trebit over en linjal. a og b er der den begynner og slutter
const LINJAL = (a, b) => { const x = v => 20 + v * 25; return F.svg(345, 128, `<rect x="${x(a)}" y="16" width="${(b - a) * 25}" height="38" rx="3" fill="#dcae72" stroke="#8a5a2b" stroke-width="2"/><path d="M${x(a) + 8} 28h${(b - a) * 25 - 20}M${x(a) + 14} 42h${(b - a) * 25 - 26}" stroke="#b98544" stroke-width="1.6"/><rect x="8" y="60" width="329" height="54" rx="4" fill="#f6e7a8" stroke="#8a7a3a" stroke-width="2"/>` + Array.from({ length: 25 }, (_, i) => `<path d="M${x(i / 2)} 60v${i % 2 ? 10 : 18}" stroke="#1d1a2f" stroke-width="${i % 2 ? 1.4 : 2}"/>${i % 2 ? "" : `<text x="${x(i / 2)}" y="99" font-size="16" font-weight="700" text-anchor="middle" fill="#1d1a2f">${i / 2}</text>`}`).join(""), { alt: "En trebit ligger over en linjal fra 0 til 12 cm", maks: 460 }); };
const treLinjal = (n, r) => { const a = n < 3 ? 0 : n === 3 ? r.hel(1, 3) : r.hel(1, 6) / 2 + (n > 4 ? .5 : 0), l = n < 3 ? r.hel(4, 11) - (n > 1 && r.sjanse(.6) ? .5 : 0) : r.hel(6, 15) / 2, b = a + l; return { type: "tall", sp: "Hvor lang er trebiten?", fig: LINJAL(a, b), svar: l, enhet: "cm", hint: a ? "Trebiten begynner ikke på 0. Hvor mange centimeter er det fra den ene enden til den andre?" : "Les av der trebiten slutter.", losning: a ? `Den går fra ${tall(a)} til ${tall(b)}. ${tall(b)} − ${tall(a)} = ${tall(l)}, så den er ${tall(l)} cm.` : `Den begynner på 0 og slutter på ${tall(b)}. Den er ${tall(l)} cm.` }; };
const knaggavstand = (n, r) => { const k = r.hel(2, n < 4 ? 4 : 6), d = r.av(n < 4 ? [5, 10] : [6, 7, 8, 9, 12]), L = (k + 1) * d, hvem = r.av(NAVN); return { type: "tall", sp: `${hvem} skal feste ${tallord(k)} knagger på en planke som er ${L} cm lang. Det skal være like langt mellom alle knaggene, og like langt ut til hver ende. Hvor mange cm blir det?`, svar: d, enhet: "cm", hint: `Tegn planken. ${stor1(tallord(k))} knagger deler den i ${tallord(k + 1)} like lange deler.`, losning: `${stor1(tallord(k))} knagger gir ${k + 1} mellomrom. ${L} : ${k + 1} = ${d} cm.` }; };
const plankerest = (n, r) => { const k = r.hel(2, 4), d = r.av([15, 20, 25, 30]), L = r.av([100, 120, 150]), hvem = r.av(NAVN); if (n > 4 && r.sjanse(.5)) { const mm = 2; return { type: "tall", sp: `${hvem} sager ${tallord(k)} biter av en planke. Hvert sagspor tar ${mm} mm. Hvor mange mm av planken blir til sagmugg?`, svar: k * mm, enhet: "mm", hint: "Ett spor for hver bit som sages av.", losning: `${k} · ${mm} mm = ${k * mm} mm.` }; } if (k * d >= L) return plankerest(n, r); return { type: "tall", sp: `${hvem} har en planke på ${L} cm og trenger ${tallord(k)} biter på ${d} cm. Hvor mange cm er omtrent igjen? Se bort fra sagsporet.`, svar: L - k * d, enhet: "cm", hint: "Finn først hvor langt bitene er til sammen.", losning: `${k} · ${d} = ${k * d} cm. ${L} − ${k * d} = ${L - k * d} cm. I virkeligheten blir det noen millimeter mindre, for saga tar litt.` }; };
const kuttlisteO = (n, r) => { const id = r.av(["kasse", "skrin", "krakk", "fuglekasse"]), A = F.ARBEID[id], d = r.av(A.deler.filter(x => x.lengde % 10 === 0)), sum = A.deler.reduce((s, x) => s + x.antall, 0), N = { kasse: "kassa", skrin: "skrinet", krakk: "krakken", fuglekasse: "fuglekassa" }[id]; return r.sjanse(.5) ? { type: "tall", sp: `Dette er kuttlista til ${N}. Hvor mange deler må du sage til sammen?`, fig: F.kuttliste(id, { material: "furu" }), svar: sum, enhet: "deler", hint: "Legg sammen tallene under «Antall».", losning: `${A.deler.map(x => x.antall).join(" + ")} = ${sum} deler.` } : { type: "tall", sp: `Se på kuttlista. Hvor mange **cm** lang er delen «${d.navn.toLowerCase()}»?`, fig: F.kuttliste(id, { material: "furu" }), svar: d.lengde / 10, enhet: "cm", hint: "Målene står i millimeter, og lengden står først. 10 mm er 1 cm.", losning: `Lengden er ${d.lengde} mm. ${d.lengde} : 10 = ${d.lengde / 10} cm.` }; };
const TRE_FEIL = [[["Mei lager en knaggrekke.", ["Mål planken to ganger.", "Dra streken med vinkelhake.", "Spenn planken fast.", "Dra saga bakover for å lage et spor.", "Merk hullene med syl.", "Puss langs fibrene."]], ["Aslak sager til bein til en krakk.", ["Lag én mal, og merk alle beina med den.", "Skraver delen som skal bort.", "Spenn fast planken.", "Sag på siden som skal bort.", "Ta lette tak på slutten."]], ["Zofia borer hull.", ["Sett opp håret.", "Lag merke med syl.", "Legg en trebit under.", "Spenn fast planken.", "Start sakte, og hold boret rett."]]], [["Hold planken på fanget mens du sager.", "Planken må være spent fast på benken."], ["Puss på tvers av fibrene.", "Da blir det riper som synes."], ["Mål én gang, og sag med en gang.", "Mål to ganger, så oppdager du feil i tide."], ["Ta på et langt skjerf før du borer.", "Løse klær kan vikle seg rundt boret."], ["Begynn med det fineste sandpapiret.", "Det groveste kommer først."], ["Trykk hardt når saga er nesten gjennom.", "Da flises kanten opp. Ta lette tak."]], "Tenk: Er det trygt, og blir det nøyaktig?"];
const TRE_TRYKK = trykkO([[1, "sag_deler", "tenner", "Trykk på det som skjærer i treet.", "Tennene skjærer når du skyver saga fram.", "Den delen er skarp."], [1, "sag_deler", "handtak", "Trykk på det du holder i.", "Hold med tre fingre, og pek langs bladet med den fjerde.", "Det er laget av tre."], [2, "sag_deler", "rygg", "Trykk på kanten av bladet som ikke har tenner.", "Den øvre kanten heter ryggen.", "Se på motsatt side av tennene."], [4, "sag_deler", "vikk", "Trykk på det lille bildet som viser hvorfor sporet blir bredere enn bladet.", "Tennene er bøyd til hver sin side. Det heter at de er vikket.", "Se etter tenner som peker hver sin vei."]]);
ferdighet({
  id: "kh4-treting", fag: "kunst", trinn: 4, kap: "Lage ting du kan bruke", navn: "Bygg noe av tre", ikon: "🪚", om: "Mål, sag, bor og puss, så delene passer sammen.",
  forklar: () => [
    { t: "En knaggrekke, et skrin eller en fuglekasse: Når delene er **nøyaktige**, går det lett å sette dem sammen. Derfor er måling halve jobben.", f: F.sammenstilling("skrin", { ut: 1 }) },
    { t: "**Mål to ganger.** Sett en liten v, og dra en strek med vinkelhake. Skraver den siden som skal bort.", f: F.teknikk("maale_merke", 4) },
    { t: "**Sag.** Spenn planken fast. Dra saga bakover noen ganger, så du får et spor. Sag med lange, rolige tak, og ta små tak på slutten.", f: F.teknikk("sage", 3) },
    { t: "Saga lager et spor som er omtrent 2 mm bredt. Sag derfor på den siden av streken som **skal bort**, ellers blir delen for kort.", f: F.bilde("sag_deler", { navn: true }) },
    { t: "**Bor** gjør du når du har fått opplæring og læreren sier ja. Sett opp håret og brett opp ermene, for boret kan dra med seg alt som henger løst. Lag et merke med syl først.", f: F.trygg("har", true) },
    { t: "**Puss** langs fibrene. Begynn grovt (80), og bytt til finere (120 og 180). Sug opp støvet, så du ikke puster det inn.", f: F.teknikk("pusse", 2) },
    { t: "Skal tre knagger stå jevnt på en planke på 40 cm? Tre knagger gir **fire** mellomrom. 40 : 4 = 10 cm. Merk ved 10, 20 og 30 cm.", f: F.svg(340, 90, `<rect x="10" y="18" width="320" height="34" rx="3" fill="#dcae72" stroke="#8a5a2b" stroke-width="2"/>` + [1, 2, 3].map(i => `<circle cx="${10 + i * 80}" cy="35" r="7" fill="#5b3a1c"/>`).join("") + [0, 1, 2, 3].map(i => `<text x="${50 + i * 80}" y="78" font-size="16" font-weight="700" text-anchor="middle" fill="var(--ink)">10 cm</text>`).join(""), { alt: "En planke med tre hull og fire like store mellomrom på 10 cm" }) },
    { t: "**Nå er det din tur.** Lag en knaggrekke. Du trenger en planke på 40 cm, tre pinner på 7 cm som er 10 mm tykke, sag, 10 mm bor, sandpapir og trelim. En voksen er med når du borer. Sett av to eller tre skoletimer. Den virker når knaggene sitter fast, og jakka di henger der uten å skli av.", f: rad([["v:tommestokk", "mål"], ["v:ryggsag", "sag"], ["v:sandpapir", "puss"]], 105) }
  ],
  oppgave: velg({
    1: [spm(TRE_Q), spm(TRE_Q), sant(TRE_S), steg(TRE_STEG), treLinjal, TRE_TRYKK, sort("Hva bruker du verktøyet til?", ["Måle og merke", "Sage"], TRE_T.filter(x => x[1] < 2), 4, "Har det tall eller tenner?")],
    2: [spm(TRE_Q), spm(TRE_Q), sant(TRE_S), steg(TRE_STEG), treLinjal, TRE_TRYKK, sort("Hva bruker du verktøyet til?", ["Måle og merke", "Sage", "Gjøre glatt"], TRE_T, 6, "Har det tall, tenner eller en ru flate?")],
    3: [spm(TRE_Q), spm(TRE_Q), sant(TRE_S), steg(TRE_STEG), treLinjal, knaggavstand, rekkeO([[3, "Knaggrekke: Sett i rekkefølge.", ["Tegn og bestem målene.", "Mål og merk planken.", "Sag planken til.", "Bor hullene.", "Puss alt.", "Lim inn knaggene."]], [3, "Fra planke til glatt bit: Sett i rekkefølge.", ["Mål to ganger.", "Dra streken med vinkelhake.", "Spenn fast planken.", "Sag langs streken.", "Puss kantene."]], [3, "Hvordan borer du trygt? Sett i rekkefølge.", ["Sett opp håret, og ta på briller.", "Merk med syl.", "Spenn fast planken.", "Start sakte.", "Vent til boret står stille."]]], "Hva må være ferdig før du kan gå videre?")],
    4: [spm(TRE_Q), spm(TRE_Q), sant(TRE_S), steg(TRE_STEG), treLinjal, knaggavstand, plankerest, kuttlisteO, feilO(...TRE_FEIL)],
    5: [spm(TRE_Q), spm(TRE_Q), sant(TRE_S), treLinjal, knaggavstand, plankerest, kuttlisteO, feilO(...TRE_FEIL), TRE_TRYKK]
  }),
  rask: raskO([["Gir rett hjørne", "vinkelhake"], ["Holder planken fast", "tvinge"], ["Merker før boring", "syl"], ["Lager hull", "bor"], ["Gjør glatt", "sandpapir"], ["Deler planken", "sag"], ["Måler lengden", "tommestokk"], ["Samles under saga", "sagmugg"], ["Tykk pinne i hull", "plugg"]])
});

/* ================= KERAMIKK ================= */
const KER_Q = lesQ(`
1 # Hva er glasur når koppen er ferdig? # et tynt lag glass # et lag papir|et lag voks|et lag lim # Glasuren smelter i ovnen og blir til glass rundt leira. # Den er hard, blank og tett.
1 # Hva skjer med leira i ovnen? # Den blir hard for alltid. # Den blir myk og våt igjen.|Den blir borte.|Den blir til tre. # Brent leire kan ikke formes mer. # Tenk på en kopp du drikker av.
1 # Hvilken kopp er glasert? # @ s:leireglasert # @ s:leirevaat|@ s:leirebrent|@ s:leirelaer # Den er blank og har farge. # Se etter det som skinner.
1 # Hva må leira være før den skal i ovnen? # helt tørr # helt våt|lett fuktig|malt blå # Er det vann i leira, kan den sprekke eller sprenges. # Hva gjør vann når det koker?
1 # Hvem bruker keramikkovnen? # en voksen med opplæring # alle som vil prøve|den som har laget mest|den yngste i klassen # Ovnen blir rundt 1000 grader. # Er en slik ovn varm eller kald?
1 # Hva bruker du til å ta på glasur? # @ v:glasurpensel # @ v:syl|@ v:strikkepinner|@ v:ryggsag # Penselen er bred og myk og holder mye glasur. # Hva kan du dyppe? # t:glasere:2
2 # Hvor skal det ikke være glasur? # under bunnen # på hanken|inni koppen|på utsiden # Glasuren smelter og limer koppen fast til plata den står på. # Hva står koppen på i ovnen? # t:glasere:3
2 # Hvorfor tørker du støvet av leira før du glaserer? # Da fester glasuren seg. # Da blir leira myk.|Da krymper koppen.|Da lukter den bedre. # Støv ligger mellom leira og glasuren, og da kan den flasse av. # Hva gjør støv med lim og maling? # t:glasere:1
2 # Glasuren er rosa i boksen og blå på prøven. Hvilken farge får koppen? # blå # rosa|lilla|ingen farge # Fargen kommer i ovnen. Se på den brente prøven, ikke på det som er i boksen. # Hva har vært i ovnen allerede?
2 # Hvorfor må store ting tørke lenge? # Det er mye vann i dem. # De er finere enn små ting.|De er laget av sand.|De liker ikke varme. # Vannet innerst i en tykk vegg bruker lang tid på å komme ut. # Hvor ligger vannet som er vanskeligst å få ut?
2 # Hvordan ser helt tørr leire ut? # lys og matt # mørk og våt|blank og blå|gjennomsiktig # Leira blir lysere når vannet er borte. # Sammenlign våt og tørr sand.
2 # Hvor lenge må du vente før ovnen kan åpnes? # til den er kald nok # ett minutt|til den er rødglødende|du trenger ikke vente # Kald luft på varm keramikk kan få den til å sprekke, og du kan brenne deg. # Hva skjer med et varmt glass i kaldt vann?
2 # Hva heter leire som er brent én gang uten glasur? # råbrent # lærhard|halvtørr|glasert # Råbrent leire er hard, men suger til seg vann. # Navnet har ordet «brent» i seg. # s:leirebrent
3 # Hvorfor er det lurt å brenne leira én gang før du glaserer? # Da suger den til seg glasuren. # Da blir den myk og lett å forme.|Da slipper du å glasere.|Da blir den lettere å vaske. # Råbrent leire har små porer. Vannet i glasuren trekker inn, og pulveret blir liggende igjen utenpå. # Hva gjør en svamp?
3 # Du har glemt navnet under koppen din. Når skulle du skrevet det? # mens leira var lærhard # etter at den var glasert|mens den var i ovnen|etter at du fikk den hjem # I lærhard leire kan du risse navnet med en pinne, og det blir der. # Når kan du risse i leire?
3 # Koppen skal brukes til saft. Hva må læreren sjekke om glasuren? # at den tåler mat og drikke # at den var dyr i butikken|at den er blå|at den lukter godt # Ikke all glasur er laget for mat. Det står på boksen. # Hva kommer saften bort i?
3 # Hvorfor tørker kopper best sakte under løs plast? # Da tørker de jevnt. # Da blir de varmere.|Da vokser de.|Da får de farge. # Tørker kanten før bunnen, drar leira i seg selv og sprekker. # Hva tørker først når det er vind?
3 # Hvorfor blir koppen din mindre enn da du laget den? # Vannet i leira er borte. # Noen har skåret av den.|Glasuren spiser av leira.|Ovnen er for liten. # Når vannet går ut, kommer kornene tettere sammen. Leira krymper både når den tørker og når den brennes. # Hva har forsvunnet fra leira?
3 # Tre strøk glasur på toppen og ett på bunnen. Hva kan skje? # Fargen blir ujevn. # Koppen blir firkantet.|Leira blir myk igjen.|Glasuren blir til maling. # Tykk glasur kan renne nedover. To eller tre jevne strøk er passe. # Hva skjer med tykk maling?
4 # To like kopper lages av leirgods og steingods. Hvilken krymper mest? # den av steingods # den av leirgods|begge krymper like mye|ingen av dem krymper # Steingods brennes varmere, og leira blir tettere. Derfor krymper den mer. # Hvilken brennes varmest?
4 # Hvorfor er en blomsterpotte uten glasur fin til planter? # Vannet kan gå ut gjennom leira. # Jorda blir varmere enn lufta.|Planten spiser litt av leira.|Potta kan ikke knuse. # Råbrent leire har porer, så jorda ikke blir for våt. # Er den tett eller porøs?
4 # Koppen sprakk i ovnen, og det lå leirbiter overalt. Hva var trolig galt? # Den var ikke helt tørr. # Den hadde for lite farge.|Den var for liten.|Den hadde stått for lenge i ro. # Vann ble til damp inne i leira og sprengte den. # Hva tar større plass: vann eller damp?
4 # Hvorfor setter vi ikke glaserte kopper helt inntil hverandre i ovnen? # Glasuren limer dem sammen. # De blir for tunge for hylla.|De blir for kalde.|De krymper ikke da. # Smeltet glasur er klissete, og når den kjølner, sitter koppene fast. # Hvordan er glass når det er smeltet?
4 # Hvorfor lager vi en prøveplate før vi glaserer koppen? # for å se den brente fargen # for å gjøre leira mykere|for å spare tid i ovnen|for å slippe å vaske # Farger ser annerledes ut før og etter brenning. Ta vare på prøvene, så kan andre bruke dem. # Hva kan du ikke se på glasuren i boksen?
4 # Hvordan tar du best vare på leirerester som ikke er brent? # bløter dem opp i vann # kaster dem i vasken|brenner dem i peisen|maler dem med hvitt # Ubrent leire kan bli myk igjen. Brent leire kan ikke det. # Kan ubrent leire bli myk igjen?
5 # Du skal lage et lokk som passer på krukka. Når bør de tørke? # sammen, med lokket på plass # hver for seg i to rom|krukka først og lokket en uke etter|lokket ute i sola # Da krymper de like mye og holder samme form. # Hva skjer hvis bare den ene krymper?
5 # En klasse vil ha tette vaser. To vaser lekker etter råbrenning. Hva mangler? # glasur og ny brenning # mer vann rett i leira|et lag med trelim|tynnere vegger # Glasuren smelter og tetter porene. # Hva gjør leira tett?
5 # Hvorfor er veggen i en god kopp verken veldig tykk eller veldig tynn? # Tykk er tung, og tynn er skjør. # Tykk er lett, og tynn er tung.|Tykk tørker aller fortest.|Tynn trenger ikke å brennes. # Rundt en halv centimeter er passe for de fleste kopper på skolen. # Hva er dumt med hver av dem?
5 # To biter av samme leire brennes, men den ene får mye høyere varme. Hvilken blir tettest? # den som er brent varmest # den som er brent kaldest|begge er like tette|den som er lysest # I høy varme smelter litt av leira og tetter porene. # Hva gjør varmen med kornene?
5 # Hvordan finner du ut om en råbrent kopp er porøs? # drypper vann på den # veier den på en brevvekt|lukter på den|holder den mot lyset # Blir det en mørk flekk, har leira sugd til seg vannet. # Hva gjør porer med vann?
5 # Glasuren ble full av små hull. Læreren tror det var støv på koppen. Hvordan prøver dere om det stemmer? # med én ren og én støvete prøve # med én prøve som ikke tørkes av|ved å spørre hvilken farge som er finest|ved å bytte ovn # Når bare støvet er ulikt, kan dere se hva støvet gjør. # Hva må være likt, og hva må være ulikt?
`);
const KER_S = lesS(`
1 # Glasur blir til glass i ovnen. # Glasur blir til papir i ovnen.
1 # Leira må være tørr før den brennes. # Leira må være våt når den brennes.
1 # Bare voksne som kan det, styrer ovnen. # Alle elever kan styre ovnen alene.
2 # Bunnen skal være fri for glasur. # Bunnen skal ha mest glasur av alt.
2 # Glasuren kan skifte farge i ovnen. # Glasuren har alltid samme farge før og etter ovnen.
3 # Leira krymper både når den tørker og når den brennes. # Leira vokser når den brennes.
3 # Råbrent leire suger til seg vann. # Råbrent leire er like tett som glass.
3 # Navnet ditt risses i leira før den er tørr. # Navnet ditt risses i leira etter at den er glasert.
4 # Ubrent leire kan bløtes opp og brukes på nytt. # Brent leire kan bløtes opp og brukes på nytt.
4 # Steingods brennes varmere enn leirgods. # Leirgods brennes varmere enn steingods.
5 # Lokk og krukke bør tørke sammen. # Lokk og krukke bør tørke i hvert sitt rom.
5 # Porer i leira kan tettes med glasur. # Porer i leira blir borte når du vasker den.
`);
const KER_VEI = ["Form koppen.", "La den bli lærhard, og sett på hanken.", "La koppen tørke helt.", "Brenn koppen første gang.", "Tørk av støvet, og ta på glasur.", "Brenn koppen en gang til."];
const kerRekke = (n, r) => { const m = [0, 3, 4, 5, 6, 6][n], s = r.hel(0, 6 - m), v = KER_VEI.slice(s, s + m); return { type: "rekke", sp: "Fra leire til ferdig kopp: Sett i rekkefølge.", svar: v, hint: "Glasuren kommer etter den første brenningen.", losning: v.map((x, i) => `${i + 1}. ${x}`).join("\n") }; };
const KER_TIL = lesT(`
0 # @ s:leirevaat
0 # @ s:leirelaer
1 # @ s:leirebrent
1 # @ s:leireglasert
0 # Den kan røres ut i vann og bli myk igjen
0 # Du kan risse et mønster i den med en pinne
0 # En dråpe vann løser den opp
1 # Den er hard, men suger til seg vann
1 # Den er blank og holder på saften
1 # Den har vært i 1000 grader
`);
const krymp10 = (n, r) => { const k = r.hel(1, n > 4 ? 4 : 3), a = 10 * k, hvem = r.av(NAVN), [v0, v1] = r.av([[17, 15], [25, 22], [26, 23], [34, 30], [18, 16], [9, 8]]), ting = r.av(["fat", "krus", "skål", "vase"]), M = { fat: ["et fat", "Fatet", "bredt"], krus: ["et krus", "Kruset", "høyt"], skål: ["ei skål", "Skåla", "bred"], vase: ["en vase", "Vasen", "høy"] }[ting]; return r.sjanse(.5) ? { type: "tall", sp: `Leira krymper 12 mm for hver 10 cm. ${hvem} lager ${M[0]} som er ${a} cm ${M[2]}. Hvor mange mm krymper leira?`, svar: 12 * k, enhet: "mm", hint: `Hvor mange ganger går 10 cm i ${a} cm?`, losning: `${a} cm er ${k} · 10 cm. ${k} · 12 mm = ${12 * k} mm.` } : { type: "tall", sp: `${M[1]} var ${tall(v0)} cm ${M[2]} da leira var våt. Etter brenning er ${ting === "fat" || ting === "krus" ? "det" : "den"} ${tall(v1)} cm. Hvor mange cm har leira krympet?`, svar: v0 - v1, enhet: "cm", hint: "Finn forskjellen mellom før og etter.", losning: `${v0} − ${v1} = ${v0 - v1} cm.` }; };
const krympvalg = (n, r) => { const cm = r.av([10, 15, 20]), k = r.av(["leirgods", "porselen"]), v = q => SIM.krymp.verdi({ leire: q, cm }); return { type: "sim", sp: k === "leirgods" ? `Skåla er ${cm} cm bred når leira er myk. Finn leira som krymper **minst**.` : `Skåla er ${cm} cm bred når leira er myk. Finn leira som krymper **mest**.`, sim: "krymp", start: { leire: "steingods", cm }, maal: { krymp: [v(k).krymp, v(k).krymp], ferdig: [v(k).ferdig, v(k).ferdig] }, riktige: { leire: k }, vis: ["leire"], hint: "Bytt mellom de tre slags leire, og les av hvor bred skåla er etterpå.", losning: { leirgods: `Leirgods krymper minst: omtrent 8 av 100. Skåla blir ${tall(v(k).ferdig)} cm.`, porselen: `Porselen krymper mest: omtrent 15 av 100. Skåla blir ${tall(v(k).ferdig)} cm.` }[k] }; };
const ovnstid = (n, r) => { const g = r.av([100, 150, 200]), t = r.hel(4, 6), v = r.sjanse(.5); return v ? { type: "tall", sp: `Læreren stiller ovnen slik at den blir ${g} grader varmere hver time. Hvor mye varmere er den etter ${tallord(t)} timer?`, svar: g * t, enhet: "grader", hint: "Like mye hver time.", losning: `${t} · ${g} = ${g * t} grader.` } : { type: "tall", sp: `Ovnen er ${g * t} grader. Tenk deg at den kjølner ${g} grader hver time. Hvor mange timer går det før varmen er borte?`, svar: t, enhet: "timer", hint: `Hvor mange ganger går ${g} i ${g * t}?`, losning: `${g * t} : ${g} = ${t} timer. I virkeligheten går det saktere mot slutten, så vi venter ofte til dagen etter.` }; };
const KER_TRYKK = trykkO([[2, "leire_brent", "torr", "Trykk på koppen som er helt tørr, men ikke brent.", "Tørr leire er lys og svært skjør.", "Den kommer rett før den første brenningen."], [2, "leire_brent", "raa", "Trykk på koppen som er brent én gang, men ikke har fått glasur.", "Råbrent leire er rødbrun og matt.", "Den er hard, men ikke blank."], [2, "leire_brent", "ferdig", "Trykk på koppen du kan drikke av.", "Den er glasert og brent to ganger.", "Se etter den blanke."], [3, "leire_brent", "glasur", "Trykk på koppen som har fått glasur, men ikke er brent igjen.", "Glasuren ser ut som et matt lag før den smelter.", "Den er lys og kommer nest sist."], [4, "keramikkovn", "plate", "Trykk på en hylle som koppene står på.", "Glasur må aldri renne ned på ovnsplata.", "Den ligger flatt."], [4, "keramikkovn", "element", "Trykk på det som gjør ovnen varm.", "Elementene er tråder av metall som gløder.", "Se langs veggene."], [4, "keramikkovn", "stotte", "Trykk på det som holder platene fra hverandre.", "Støttene er små søyler som gir plass til koppene.", "De står rett opp og ned mellom hyllene."]]);
const KER_FEIL = [[["Tobias lager en kopp som skal brukes til saft.", ["Form koppen like tykk overalt.", "Riss navnet under bunnen.", "La koppen tørke sakte og helt.", "La en voksen brenne den.", "Tørk av støvet før du glaserer.", "Ta på to jevne strøk glasur."]], ["Fatima glaserer ei skål.", ["Se på en brent prøve av fargen.", "Tørk av skåla med fuktig svamp.", "Ta på glasur med en bred pensel.", "La strøket tørke før det neste.", "Vask bunnen ren for glasur."]]], [["Ta et tykt lag glasur under bunnen.", "Da brenner den fast i plata."], ["Åpne ovnen mens den er rødglødende.", "Det er farlig, og keramikken kan sprekke."], ["Sett koppen i ovnen mens den er fuktig.", "Vannet blir damp og kan sprenge leira."], ["Skyll glasurrestene rett i vasken.", "Rester samles i en bøtte. Glasurpulver skal ikke i avløpet."], ["Velg farge etter hvordan den ser ut i boksen.", "Fargen kommer først i ovnen. Se på en brent prøve."]], "Tenk på vann, varme og bunnen."];
ferdighet({
  id: "kh4-keramikk", fag: "kunst", trinn: 4, kap: "Lage ting du kan bruke", navn: "Fra leire til keramikk", ikon: "🏺", om: "Følg en kopp fra våt leire til blank glasur.",
  forklar: () => [
    { t: "Koppen går en lang vei før du kan drikke av den. Våt leire blir lærhard, så helt tørr. Så brennes den, får glasur og brennes igjen.", f: F.bilde("leire_brent", { navn: true }) },
    { t: "**Tørking:** Leira må tørke sakte og helt. Er det vann igjen, blir det til damp i ovnen, og koppen kan sprekke. Tørr leire er lys og kjennes ikke kald mot kinnet.", f: rad([["s:leirevaat", "våt og mørk"], ["s:leirelaer", "lærhard"]], 140) },
    { t: "**Første brenning** gjør leira hard for alltid, rundt 1000 grader. Nå er den **råbrent**: hard, men full av bitte små hull som suger vann. De heter porer.", f: F.bilde("keramikkovn", { navn: true }) },
    { t: "**Glasur** er finmalt glass og farge i vann. Tørk av støvet, og ta på to jevne strøk. La det ene tørke før du tar det neste.", f: F.teknikk("glasere", 2) },
    { t: "Vask **bunnen** ren. I ovnen smelter glasuren, og da ville koppen limt seg fast til plata.", f: F.teknikk("glasere", 3) },
    { t: "Leira **krymper** når vannet går ut og når den brennes. Leira i bildet krymper 1 cm for hver 10 cm: Lager du koppen 10 cm høy, blir den 9 cm.", f: F.svg(330, 150, `<rect x="40" y="25" width="90" height="100" rx="8" fill="#8a6f63" stroke="#4e3a31" stroke-width="2.5"/><rect x="215" y="35" width="81" height="90" rx="8" fill="#c9713f" stroke="#7a3d1b" stroke-width="2.5"/><path d="M150 75h38m-10-9l11 9-11 9" stroke="var(--ink)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g font-size="16" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="85" y="145">våt: 10 cm</text><text x="255" y="145">brent: 9 cm</text></g>`, { alt: "En våt kopp på 10 cm blir 9 cm når den er brent" }) },
    { t: "Fargen kommer først i ovnen. Se derfor på en **brent prøve** når du velger glasur, og sjekk at den tåler mat hvis du skal drikke av koppen. Bare voksne åpner ovnen, og først når den er kald nok.", f: F.verktoy("keramikkovn", { b: 170 }) },
    { t: "**Nå er det din tur.** Lag tre små prøveplater på 5 x 5 cm av leire, og riss navnet ditt bak. Ta ett, to og tre strøk av samme glasur når de er råbrent. Form dem på en halv time, og vent en uke på tørking. Prøven virker når du kan se forskjell på ett og tre strøk, og ingen plate henger fast i ovnen.", f: rad([["v:kjevle", "kjevle"], ["v:glasurpensel", "bred pensel"], ["v:svamp", "svamp"]], 110) }
  ],
  oppgave: velg({
    1: [spm(KER_Q), spm(KER_Q), sant(KER_S), kerRekke, sort("Før eller etter ovnen?", ["Ikke brent", "Brent"], KER_TIL, 4, "Kan den bli myk igjen?"), steg([["glasere", "Glasere", ["Tørk av støvet med en fuktig svamp.", "Ta på glasur med en bred pensel.", "Vask bunnen ren.", "La en voksen sette tingen i ovnen."], 1, 1]])],
    2: [spm(KER_Q), spm(KER_Q), sant(KER_S), kerRekke, sort("Før eller etter ovnen?", ["Ikke brent", "Brent"], KER_TIL, 6, "Kan den bli myk igjen?"), KER_TRYKK, steg([["glasere", "Glasere", ["Tørk av støvet med en fuktig svamp.", "Ta på glasur med en bred pensel.", "Vask bunnen ren.", "La en voksen sette tingen i ovnen."], 1, 1]])],
    3: [spm(KER_Q), spm(KER_Q), sant(KER_S), kerRekke, KER_TRYKK, krymp10, krympvalg, parO("Hva betyr ordet?", [["lærhard", "fast, men litt fuktig"], ["råbrent", "brent én gang"], ["glasur", "glass på leira"], ["porer", "små hull"], ["slikker", "lim av leire"], ["krympe", "bli mindre"]], 4, "Let etter et ord du kjenner inni det nye ordet.")],
    4: [spm(KER_Q), spm(KER_Q), sant(KER_S), krymp10, krympvalg, ovnstid, KER_TRYKK, feilO(...KER_FEIL)],
    5: [spm(KER_Q), spm(KER_Q), sant(KER_S), krymp10, ovnstid, kerRekke, feilO(...KER_FEIL), KER_TRYKK]
  }),
  rask: raskO([["Blir til glass", "glasur"], ["Lim av leire", "slikker"], ["Fast, litt fuktig", "lærhard"], ["Brent én gang", "råbrent"], ["Skal være fri for glasur", "bunnen"], ["Brenner leira", "ovnen"], ["Små hull i leira", "porer"], ["Leira blir mindre", "den krymper"]])
});

/* ================= STRIKKE ================= */
const STR_STEG = [
  ["legge_opp", "Legge opp masker", ["Lag en løkke med en knute på pinnen.", "Lag en ny løkke av tråden.", "Sett løkka på pinnen, og stram lett.", "Gjør det samme til du har nok masker."]],
  ["rett", "Rett maske", ["Garnet er bak. Stikk pinnen inn i masken.", "Legg garnet rundt pinnen.", "Dra garnet gjennom.", "La den gamle masken gli av."]],
  ["vrang", "Vrang maske", ["Garnet er foran. Stikk pinnen inn fra høyre.", "Legg garnet over pinnen.", "Skyv løkka gjennom og bakover.", "Slipp den gamle masken."], 2],
  ["felle", "Felle av", ["Strikk to masker.", "Løft den første over den andre.", "Strikk én ny maske, og gjør det samme igjen.", "Klipp av garnet, og dra det gjennom den siste masken."]]
];
const STR_Q = lesQ(`
1 # Hva heter løkkene på pinnen? # masker # sting|knuter|striper # Når du strikker, henger løkkene sammen i rader. # Det er det samme ordet som noe man har foran ansiktet.
1 # Hvilket redskap strikker du med? # @ v:strikkepinner # @ v:heklenaal|@ v:synaal|@ v:vevramme # Når du strikker fram og tilbake, bruker du to pinner. # Du trenger to like.
1 # Hvilket stoff er strikket? # @ s:strikket # @ s:vevd|@ s:finer|@ s:bolgepapp # Strikket stoff er laget av små v-er som henger i hverandre. # Se etter små v-er.
1 # Hva gjør du aller først når du skal strikke? # legger opp masker # feller av|syr sammen|klipper garnet i biter # Du må ha masker på pinnen før du kan strikke dem. # Hva må være på pinnen? # t:legge_opp:3
1 # Hva betyr det å felle av? # å låse den siste raden # å miste garnet på gulvet|å begynne på nytt|å bytte farge # Den siste raden låses, så strikketøyet kan tas av pinnen. # Når gjør du det: først eller sist? # t:felle:2
1 # Hvor legger du pinnene når du tar pause? # på bordet # på stolen du skal sitte på|på gulvet|i munnen # Da setter eller tråkker ingen seg på dem. # Hvor er de lette å se?
2 # Hvor er garnet når du strikker en rett maske? # bak arbeidet # foran arbeidet|i lomma|over skulderen # Du stikker inn, legger garnet rundt, drar gjennom og slipper av. # Regla er: inn, rundt, gjennom, av. # t:rett:1
2 # Hvor er garnet når du strikker en vrang maske? # foran arbeidet # bak arbeidet|rundt halsen|under bordet # På vrangmasken ligger garnet på den siden du ser. # Det er motsatt av rett. # t:vrang:1
2 # Hva heter det når du strikker bare rette masker på alle pinner? # rettstrikk # glattstrikk|vrangbord|mønsterstrikk # Du får riller på begge sider, og kantene ligger flatt. # Hvilken maske er den eneste?
2 # Du teller 18 masker, men la opp 20. Hva har trolig skjedd? # Du har mistet to masker. # Du har strikket for fort.|Garnet er blitt kortere.|Pinnene er for tykke. # Let nedover etter to løse løkker, og ta dem opp før du strikker videre. # Hvor er de to løkkene?
2 # Hvorfor teller du maskene av og til? # for å se om noen mangler # for å bli varm på hendene|for å gjøre garnet lengre|for å bytte pinner # Da finner du feilen mens den er lett å rette. # Hva kan skje med en maske?
2 # Hvilken nål bruker du til å feste garnender? # @ v:stoppenaal # @ v:synaal|@ v:knappenaal|@ v:sprettekniv # Den er tykk, har stort øye og butt spiss, så den ikke stikker gjennom garnet. # Garnet er tykt. Hvor stort må øyet være?
3 # Strikketøyet blir smalere og smalere. Hva er trolig galt? # Du mister masker. # Du legger til masker.|Du bruker for lite lys.|Garnet er for mykt. # Færre masker gir et smalere stykke. Tell maskene på hver pinne en stund. # Hva bestemmer hvor bredt det blir?
3 # Strikketøyet blir bredere og bredere. Hva er trolig galt? # Du har fått flere masker. # Du har mistet noen masker.|Du feller av for tidlig.|Pinnene er for korte. # Ligger garnet over pinnen, ser den første masken ut som to. # Får du flere eller færre masker?
3 # Hva slags maske ser ut som en liten v? # en rett maske sett forfra # en vrang maske sett forfra|en knute|et kastesting # På baksiden ser den samme masken ut som en liten bue. # Se på en genser fra butikken.
3 # Hva er en vrangbord? # en elastisk kant # en rad som er strikket feil|en kant som er sydd på|en lapp av skinn # Den trekker seg sammen og passer til mansjetter og halskanter. # Hvor på genseren er det elastisk?
3 # Hvorfor feller du av løst? # Da kan kanten strekke seg. # Da går garnet fortere.|Da blir fargen lysere.|Da rakner det lettere. # Er kanten stram, får du ikke hodet eller hånda gjennom. # Hva må en luekant kunne? # t:felle:3
3 # Du bruker tykkere pinner til det samme garnet. Hva skjer? # Maskene blir større og løsere. # Maskene blir mindre og tettere.|Garnet skifter farge.|Ingenting. # Løkka blir like stor som pinnen den ligger rundt. # Hva er løkka lagt rundt?
4 # Du får 20 masker på 10 cm. Hvor mange masker er det på 1 cm? # 2 # 10|20|200 # 20 : 10 = 2. Det heter strikkefasthet, og med den kan du regne ut hvor bredt det blir. # Del på ti.
4 # Hvorfor strikker du en prøvelapp først? # for å se hvor stort det blir # for å bruke opp garnet|for å slippe å telle|for å gjøre pinnene glatte # Noen strikker stramt og andre løst. Prøven viser hvordan akkurat du strikker. # Strikker alle like stramt?
4 # Glattstrikk ruller seg i kantene. Hva kan du gjøre? # strikke rett i hver kant # klippe av kantene|bruke mindre garn|strikke mye fortere # Rettstrikk ligger flatt og holder kanten på plass. # Hvilken strikk ruller seg ikke?
4 # Hvorfor rakner strikket stoff når du klipper i det? # Maskene henger i hverandre. # Garnet er for varmt.|Fargen holder det sammen.|Pinnene er borte. # Mister én maske naboen sin, glipper den neste også. # Hva holder hver maske på plass?
4 # Du oppdager en feil fire pinner tilbake. Hva er ofte lurest? # rekke opp til feilen # klippe hull i strikketøyet|kaste alt og begynne på nytt|male over feilen # Å rekke opp er vanlig, og garnet kan brukes om igjen. Du kan også la feilen være hvis den ikke gjør noe. # Kan garnet brukes igjen?
4 # På et diagram er hver rute én maske. Hvor begynner du å lese når du strikker? # nederst # øverst|midt på|hvor som helst # Strikketøyet vokser oppover fra kanten du la opp. # Hvor er oppleggskanten?
5 # Du strikker fram og tilbake og vil ha små v-er på forsiden. Hvordan strikker du? # rett foran, vrang bak # rett på alle pinner|vrang på alle pinner|bare vrang på forsiden # Dette heter glattstrikk. En vrang maske på baksiden ser ut som en v på forsiden. # Hvordan ser en vrang maske ut fra den andre siden?
5 # Et skjerf på 40 masker ble 20 cm bredt. Du vil ha det 30 cm. Hvor mange masker legger du opp? # 60 # 50|30|70 # 40 masker på 20 cm er 2 masker på hver cm. 30 · 2 = 60. # Hvor mange masker går det på 1 cm?
5 # Hvorfor er ull godt til votter? # Lufta i ulla holder på varmen. # Ull slipper vinden rett gjennom.|Ull er kaldest når det blåser.|Ull kan ikke bli våt. # Ull varmer også når den er litt fuktig. Tover du votten litt, blir den tettere. # Hva er det mellom fibrene?
5 # To elever bruker likt garn og like pinner, men skjerfene blir ulikt brede. Hvorfor? # De strikker ikke like stramt. # Det ene garnet er eldre.|Den ene er høyere.|De sitter på hver sin side. # Derfor bør hver enkelt strikke sin egen prøvelapp. # Hva er ulikt hos de to som strikker?
5 # Et nøste er 50 g. Et skjerf bruker 130 g. Hvor mange nøster kjøper du? # 3 # 2|13|5 # 2 nøster er 100 g og for lite. 3 nøster er 150 g, så du får en rest. # Rekker to?
5 # Du skal strikke pulsvarmere. Hva må du måle først? # rundt håndleddet # rundt hodet|lengden på foten|hvor lang pinnen er # Strikket stoff strekker seg, så de kan være litt smalere enn målet. # Hvor skal de sitte?
`);
const STR_S = lesS(`
1 # Du legger opp masker før du begynner. # Du feller av masker før du begynner.
1 # Løkkene på pinnen heter masker. # Løkkene på pinnen heter sting.
2 # Garnet er bak når du strikker rett. # Garnet er foran når du strikker rett.
2 # Garnet er foran når du strikker vrang. # Garnet er bak når du strikker vrang.
3 # Mister du masker, blir stykket smalere. # Mister du masker, blir stykket bredere.
3 # Fell av løst, så kanten kan strekke seg. # Fell av så stramt du kan.
3 # Tykkere pinner gir løsere masker. # Tykkere pinner gir tettere masker.
4 # En prøvelapp viser hvor stort det blir. # En prøvelapp trengs bare når du skal strikke lue.
4 # Garn du har rekket opp, kan brukes igjen. # Garn du har rekket opp, må kastes.
4 # Glattstrikk ruller seg i kantene. # Rettstrikk ruller seg mer enn glattstrikk.
5 # Vrangbord er elastisk. # Vrangbord kan ikke strekkes.
5 # Et diagram leses nedenfra og opp. # Et diagram leses ovenfra og ned.
`);
// Et stykke glattstrikk: k masker bortover og p pinner oppover. gal: masken i rad y mangler; striper: farger per rad
const STRIKK = (k, p, { farger = ["#e07a5a"], alt = "Et stykke strikketøy med små v-er" } = {}) => F.svg(k * 27 + 26, p * 20 + 46, `<path d="M4 22h${k * 27 + 18}" stroke="#a8763a" stroke-width="7" stroke-linecap="round"/>` + Array.from({ length: k }, (_, x) => { const f = farger[(p - 1) % farger.length]; return `<path d="M${20 + x * 27} 38c-6-26 20-26 14 0" fill="none" stroke="${f}" stroke-width="5.5" stroke-linecap="round"/>`; }).join("") + Array.from({ length: p }, (_, y) => { const f = farger[(p - 1 - y) % farger.length]; return Array.from({ length: k }, (_, x) => `<path d="M${19 + x * 27} ${35 + y * 20}l8 14 8-14" fill="none" stroke="${f}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`).join(""); }).join(""), { alt, maks: Math.min(420, (k * 27 + 26) * 1.3) });
const strTell = (n, r) => { const k = r.hel(5, n < 2 ? 9 : 12), p = r.hel(3, 7), v = r.av(["m", "p"]); return v === "m" ? { type: "tall", sp: "Hvor mange masker er det på pinnen?", fig: STRIKK(k, p), svar: k, enhet: "masker", hint: "Tell løkkene på pinnen, én for én.", losning: `Det er ${k} løkker på pinnen, altså ${k} masker.` } : { type: "tall", sp: "Hvor mange rader er det? Løkkene på pinnen er den øverste raden.", fig: STRIKK(k, p), svar: p, enhet: "rader", hint: "Tell nedover, ikke bortover. Begynn med løkkene.", losning: `Det er ${p} masker under hverandre, så det er ${p} rader.` }; };
const strBredde = (n, r) => { const m = r.av(n < 4 ? [2] : n < 5 ? [2, 3] : [1.5, 2, 2.5]), cm = 2 * r.hel(4, 12), hvem = r.av(NAVN), ting = r.av(cm < 13 ? ["et pannebånd", "et smalt skjerf"] : cm < 19 ? ["en pulsvarmer", "et skjerf", "en grytelapp"] : ["et skjerf", "en grytelapp"]), k = m * cm; return r.sjanse(.6) ? { type: "tall", sp: `${hvem} får ${tall(m * 10)} masker på 10 cm. Stykket til ${ting} skal bli ${cm} cm bredt. Hvor mange masker skal legges opp?`, svar: k, enhet: "masker", hint: "Finn først hvor mange masker det er på 1 cm.", losning: `${tall(m * 10)} : 10 = ${tall(m)} masker på hver cm. ${cm} · ${tall(m)} = ${tall(k)} masker.` } : { type: "tall", sp: `${hvem} får ${tall(m * 10)} masker på 10 cm og legger opp ${tall(k)} masker. Hvor bredt blir det?`, svar: cm, enhet: "cm", hint: "Hvor mange masker går det på 1 cm?", losning: `Det er ${tall(m)} masker på hver cm. ${tall(k)} : ${tall(m)} = ${cm} cm.` }; };
const strStriper = (n, r) => { const N = { "#d64545": "rød", "#2f6fb5": "blå", "#e0a92e": "gul", "#2f8f5b": "grønn" }, f = r.trekk(Object.keys(N), n < 4 ? 2 : 3), p = r.hel(5, 7), nxt = f[p % f.length]; return { type: "valg", sp: "Fargen skifter for hver pinne. Hvilken farge har neste pinne?", fig: STRIKK(8, p, { farger: f, alt: "Strikketøy med striper: " + f.map(x => N[x]).join(", ") + " og så på nytt, nedenfra" }), svar: N[nxt], feil: Object.values(N).filter(x => x !== N[nxt]), hint: "Den nyeste pinnen er øverst. Hvilken farge kommer etter den?", losning: `Fra bunnen er det ${og(f.map(x => N[x]))} om igjen. Øverst er det ${N[f[(p - 1) % f.length]]}, så neste er ${N[nxt]}.` }; };
// Diagrammer til votter og pannebånd: eleven speiler høyre halvdel
const DIAG = [["en gran", ["...bb...", "..bbbb..", ".bbbbbb.", "...bb..."]], ["et hjerte", [".rr..rr.", "rrrrrrrr", ".rrrrrr.", "...rr..."]], ["en stjerne", ["b..bb..b", ".b.bb.b.", "..bbbb..", "bbbbbbbb", "..bbbb..", ".b.bb.b.", "b..bb..b"]], ["en krone", ["o..oo..o", "o.oooo.o", "oooooooo", "oooooooo"]], ["et snøkrystall", ["s..ss..s", ".s.ss.s.", "..s..s..", "ss....ss", "..s..s..", ".s.ss.s.", "s..ss..s"]], ["et hus", ["...rr...", "..rrrr..", ".rrrrrr.", ".rr..rr.", ".rr..rr."]]];
const strDiagram = (n, r) => { const [navn, S] = r.av(DIAG), A = r.av(["r", "b", "g", "n"]), hel = S.map(l => l.replace(/[a-z]/g, A).replace(/\./g, "h")), start = hel.map((l, y) => n < 4 || y % 2 === 0 || n === 4 ? l.slice(0, 4) + "...." : (n > 4 ? "...." + l.slice(4) : l)); return { type: "monsterrute", sp: `Dette er halve diagrammet til ${navn}. Hver rute er én maske. Fyll ut resten, så begge sidene blir like.`, start, svar: hel, akse: "loddrett", farger: [A, "w"], hint: "Tell rutene fra midten og ut. Den andre siden er speilet.", losning: `Slik blir ${navn}. Den ene siden er speilbildet av den andre, så du kan strikke like mange masker på hver side av midten.` }; };
const STR_TRYKK = trykkO([[1, "strikketoy", "noste", "Trykk på nøstet med garn.", "Nøstet er rullen med garn du strikker av.", "Det er rundt."], [1, "strikketoy", "maske", "Trykk på en maske i strikketøyet.", "Hver maske er en løkke som henger i den under.", "Se etter en v midt i strikketøyet."], [2, "strikketoy", "kant", "Trykk på kanten du la opp først.", "Oppleggskanten er nederst.", "Strikketøyet vokser oppover."], [3, "strikketoy", "trad", "Trykk på tråden du strikker med nå.", "Arbeidstråden går fra den siste masken til nøstet.", "Følg garnet fra nøstet."]]);
const STR_FEIL = [[["Hanna strikker en pulsvarmer.", ["Mål rundt håndleddet.", "Strikk en prøvelapp.", "Regn ut hvor mange masker du trenger.", "Legg opp maskene.", "Strikk til stykket når rundt håndleddet.", "Fell av løst, og sy sammen."]], ["Ravi strikker rettstrikk.", ["Hold garnet bak.", "Stikk pinnen inn i masken.", "Legg garnet rundt pinnen.", "Dra garnet gjennom.", "La den gamle masken gli av."]]], [["Fell av så stramt du klarer.", "Da kan ikke kanten strekke seg."], ["Hopp over maskene som har falt av.", "Mistede masker rakner nedover. Ta dem opp."], ["Klipp i strikketøyet for å gjøre det smalere.", "Da rakner maskene."], ["Legg pinnene på stolen når du tar pause.", "Noen kan sette seg på dem. Legg dem på bordet."], ["Gjett hvor mange masker du trenger.", "En prøvelapp gir svaret."]], "Hva kan gjøre at det rakner, blir feil størrelse eller stikker noen?"];
ferdighet({
  id: "kh4-strikke", fag: "kunst", trinn: 4, kap: "Lage ting du kan bruke", navn: "Strikke", ikon: "🧶", om: "Legg opp, strikk rett og vrang, og fell av.",
  forklar: () => [
    { t: "Strikketøy er lange rader med løkker som henger i hverandre. Hver løkke heter en **maske**.", f: F.bilde("strikketoy", { navn: true }) },
    { t: "**Legg opp:** Lag løkker på pinnen til du har så mange masker du trenger. Ikke stram for hardt.", f: F.teknikk("legge_opp", 3) },
    { t: "**Rett maske:** Garnet er **bak**. Si reglen mens du strikker: *Inn, rundt, gjennom og av.*", f: F.teknikk("rett", 2) },
    { t: "**Vrang maske:** Garnet er **foran**. Den ser ut som en rett maske sett fra baksiden.", f: F.teknikk("vrang", 2) },
    { t: "Bare rett på alle pinner heter **rettstrikk** og ligger flatt. Rett på forsiden og vrang på baksiden heter **glattstrikk**, og da får du små v-er foran.", f: F.stoffprove("strikket", { b: 200 }) },
    { t: "Hvor bredt blir det? Strikk en prøvelapp. Er det 20 masker på 10 cm, er det **2 masker på hver cm**. Et stykke på 15 cm trenger da 15 · 2 = 30 masker.", f: STRIKK(10, 4) },
    { t: "**Fell av** når du er ferdig: Strikk to masker, løft den første over den andre, og fortsett. Gjør det løst, så kanten kan strekke seg.", f: F.teknikk("felle", 2) },
    { t: "**Nå er det din tur.** Strikk en prøvelapp. Du trenger garn og pinner nummer 5. Legg opp 16 masker, og strikk rett i 20 pinner. Sett av to økter på en halv time. Tell maskene etter hver pinne. Det virker når du fortsatt har 16 masker til slutt, og lappen er like bred nederst og øverst.", f: rad([["v:strikkepinner", "pinner"], ["v:garnnoste", "garn"], ["v:stoppenaal", "stoppenål"]], 110) }
  ],
  oppgave: velg({
    1: [spm(STR_Q), spm(STR_Q), sant(STR_S), steg(STR_STEG), strTell, strTell, STR_TRYKK],
    2: [spm(STR_Q), spm(STR_Q), sant(STR_S), steg(STR_STEG), strTell, strStriper, STR_TRYKK, strDiagram],
    3: [spm(STR_Q), spm(STR_Q), sant(STR_S), steg(STR_STEG), strBredde, strStriper, strDiagram, STR_TRYKK],
    4: [spm(STR_Q), spm(STR_Q), sant(STR_S), steg(STR_STEG), strBredde, strStriper, strDiagram, feilO(...STR_FEIL)],
    5: [spm(STR_Q), spm(STR_Q), sant(STR_S), strBredde, strBredde, strDiagram, feilO(...STR_FEIL), rekkeO([[5, "Pulsvarmer: Sett i rekkefølge.", ["Mål håndleddet, og strikk en prøvelapp.", "Regn ut antall masker.", "Legg opp.", "Strikk stykket.", "Fell av.", "Sy sammen kantene."]], [5, "Du har mistet en maske. Sett i rekkefølge.", ["Stopp, og legg arbeidet flatt.", "Finn den løse løkka.", "Dra den opp gjennom trådene over.", "Sett den på pinnen igjen.", "Tell maskene."]], [5, "Rett maske: Sett i rekkefølge.", ["Hold garnet bak.", "Stikk pinnen inn.", "Legg garnet rundt.", "Dra garnet gjennom.", "La den gamle masken gli av."]]], "Hva må du vite eller ha før du kan gjøre det neste?")]
  }),
  rask: raskO([["Løkke på pinnen", "maske"], ["Garnet er bak", "rett"], ["Garnet er foran", "vrang"], ["Det siste du gjør", "felle av"], ["Det første du gjør", "legge opp"], ["Små v-er foran", "glattstrikk"], ["Riller på begge sider", "rettstrikk"], ["Elastisk kant", "vrangbord"], ["Viser størrelsen", "prøvelapp"]])
});

/* ================= SY EN TING ================= */
const SYT_STEG = [
  ["klippe", "Klippe etter mønster", ["Finn jarekanten på stoffet.", "Legg pila på mønsteret langs jarekanten.", "Fest med nåler, og tegn sømrommet.", "Klipp langs den ytterste streken."]],
  ["somrom", "Sy sammen to deler", ["Legg de fine sidene mot hverandre.", "Fest med nåler, og tegn sømlinja.", "Sy langs linja, og fest tråden.", "Brett ut, og press sømmen flat."]],
  ["fald", "Legge opp en kant", ["Brett kanten 1 cm, og press den.", "Brett en gang til, og mål.", "Fest med nåler på tvers.", "Sy like ved den innerste kanten."]]
];
const SYT_Q = lesQ(`
1 # Hvilken saks bruker du til stoff? # @ v:stoffsaks # @ v:knipetang|@ v:papirkniv|@ v:sprettekniv # Klipper du papir med stoffsaksa, blir den sløv. # Den har lange blader og godt håndtak.
1 # Hvor har du nålene når du ikke bruker dem? # i nåleputa # i munnen|i genseren|på stolen # Da vet du hvor de er, og ingen stikker seg. # Den er myk og tåler stikk.
1 # Hva er et mønster når du skal sy? # papir du klipper etter # en blomst midt på stoffet|en slags tykk tråd|en sang om søm # Du legger papirformen på stoffet og klipper rundt. # Det er laget av papir.
1 # Hva bruker du for å holde to stoffer sammen før du syr? # @ v:knappenaal # @ v:stoffsaks|@ v:sytraad|@ v:maalebaand # Knappenåler holder stoffet på plass. Ta dem ut etter hvert som du syr. # De har en liten kule i enden.
1 # Hva heter den fine siden av stoffet? # retten # vranga|forsiden av saksa|jaren # Retten skal synes når tingen er ferdig. Baksiden heter vranga. # Det motsatte er vranga.
1 # Hva gjør du med tråden når du er ferdig å sy? # fester den # slipper den|drar den ut|brenner den # Et par små sting på samme sted, så rakner ikke sømmen. # Hva skjer hvis den er løs?
2 # Hva er sømrommet? # stoffet mellom sømmen og kanten # rommet der symaskinen står på skolen|hullet i nåla|lomma på baksiden # Uten sømrom ville sømmen ligge helt ytterst og rakne. # Det er en stripe på omtrent 1 cm. # t:somrom:2
2 # Hvorfor legger du de fine sidene mot hverandre når du syr? # Da havner sømmen på innsiden. # Da blir stoffet tykkere og varmere.|Da blir tråden lengre.|Da slipper du nåler. # Når du vrenger tingen, kommer den fine siden ut. # Hva skjer når du vrenger posen? # t:somrom:1
2 # Hva viser pila på et mønster? # hvilken vei stoffet skal ligge # hvor du skal begynne å sy sømmen|hvor knappen skal være|hvor stoffet er skittent # Pila skal ligge langs jarekanten, så tingen ikke vrir seg. # Hva skal den ligge langs? # t:klippe:2
2 # Hvilket sting er sterkest i en pose? # attersting # forsting|tråklesting|ett langt sting # Attersting går ett steg tilbake hver gang, så det blir ingen hull i sømmen. # Hvilket sting går litt tilbake?
2 # Hvordan gir du saksa til en annen? # med håndtaket først # med spissen først|ved å kaste den|åpen # Hold rundt de lukkede bladene. # Hva skal den andre ta i?
2 # Hva er jarekanten? # den tette kanten på siden # den kanten du nettopp klipte|en søm i midten|et bånd rundt halsen # Den er laget da stoffet ble vevd, og den rakner ikke. # Den rakner ikke. # tradretning
3 # Posen skal være 20 cm bred. Hvorfor klipper du stoffet 22 cm bredt? # Det går 1 cm til hver søm. # Stoffet krymper alltid med 2 cm.|Saksa tar 2 cm.|Posen skal ha rom til mer. # 1 + 20 + 1 = 22 cm. # Hva trenger hver side?
3 # Hvorfor lar du det være en åpning når du syr en pute? # Du skal vrenge og fylle den. # Du går alltid tom for tråd der.|Puta må puste.|Den skal ha en lomme der. # Åpningen sys igjen for hånd til slutt. # Hvordan kommer fyllet inn?
3 # Hvorfor klipper du bort litt av hjørnet utenfor sømmen? # Da blir hjørnet spisst. # Da blir puta rund.|Da sparer du mye sytråd.|Da kan du sy uten nål. # Mye stoff inni hjørnet lager en klump. Klipp ikke i selve sømmen. # Hva ligger inni hjørnet når du har vrengt?
3 # Hva betyr det når mønsteret sier «klipp 2»? # Du trenger to like deler av stoff. # Du skal klippe to ganger i papiret.|Du skal vente i to minutter.|Du skal klippe 2 cm av. # En pose har for eksempel en forside og en bakside. # Hvor mange sider har en pose?
3 # Mønsteret er en halv sommerfugl, og det står «mot brett». Hva gjør du? # legger det mot kanten av brettet stoff # klipper to halve og kaster den ene|tegner bare en halv sommerfugl|bretter papiret i åtte # Når du bretter ut stoffet, er sommerfuglen hel og lik på begge sider. # Hva skjer når du klipper i et brettet ark?
3 # Hvorfor presser vi sømmen med strykejern sammen med en voksen? # Da ligger den flatt. # Da blir tråden kortere.|Da blir stoffet nytt.|Da syr den seg selv. # En flat søm gjør at tingen får rett form. Jernet står på høykant når det ikke er i bruk. # Hva gjør jernet med en brett? # t:somrom:4
4 # Du syr et skjørt til en dukke, og det blir for smalt. Hva glemte du trolig? # sømrommet # trådfargen|knappen|å rydde bordet # Har du ikke lagt til sømrom, blir tingen mindre enn mønsteret. # Hva ligger mellom sømmen og kanten?
4 # Hvorfor tråkler noen før de syr ordentlig? # for å prøve om det passer # for å pynte|for å bruke opp tråden|for å slippe å klippe # Store forsting er lette å ta ut igjen. # Er tråklestingene lette eller vanskelige å fjerne?
4 # Stoffet har figurer som alle står samme vei. Hva må du passe på? # at alle delene ligger samme vei # at figurene blir klipt i to|at du bruker svart tråd|at stoffet er vått # Ellers står hestene på hodet på den ene siden av posen. # Hvordan skal hestene stå på begge sider?
4 # Kanten på stoffet rakner. Hva hjelper best? # kastesting eller en fald # å dra i trådene|å klippe tettere og tettere|å vaske det varmt # Kastesting ligger rundt kanten, og en fald gjemmer den. # Kan kanten gjemmes eller sys rundt?
4 # Hvordan skal nålene stå når du syr for hånd langs en strek? # på tvers av streken # langs streken|med spissen mot deg|bare i midten # På tvers er de lette å dra ut når du kommer til dem. # Hvordan ligger de minst i veien?
4 # Du har klipt ut to venstrevotter. Hvordan unngår du det neste gang? # snu mønsteret for den andre # klippe mye fortere neste gang|bruke tykkere stoff|tegne mønsteret større # Den ene delen må klippes speilvendt. Legger du stoffet dobbelt, får du begge på én gang. # Er hendene dine helt like eller speilvendte?
5 # En pose skal ha tunnel til snora på toppen. Hva må du huske når du klipper? # mer høyde til å brette # mer bredde nederst på posen|et hull midt på posen|mindre sømrom # Tunnelen lages ved å brette kanten ned og sy. Det stoffet må du legge til. La sidesømmen stoppe der tunnelen begynner, så snora kommer inn. # Hvor kommer stoffet til tunnelen fra?
5 # Du skal sy et etui til en linjal på 30 cm. Hva er lurt å regne med? # litt mer enn 30 cm # akkurat 30 cm|en god del mindre enn 30 cm|dobbelt så mye # Linjalen må kunne gli inn og ut, og sømmen tar plass. # Går noe som er 30 cm ned i noe som er akkurat 30 cm?
5 # Hvorfor kan strikket stoff være vanskeligere å sy enn vevd stoff? # Det strekker seg mens du syr. # Det er alltid tykkere.|Det kan ikke klippes.|Det har ingen rettside. # Bruk mange nåler, og ikke dra i stoffet. # Hva skjer når du drar i en genser?
5 # To mønsterdeler passer på et lite stoffstykke bare hvis den ene ligger på skrå. Hva kan skje? # Den kan vri seg og strekke seg. # Den blir sterkere enn den andre.|Den blir vanntett.|Den blir borte i vask. # Stoff strekker seg mest på skrå. Finn heller et større stykke. # Hvilken vei strekker stoff seg mest?
5 # Hvordan bruker du stoffet best når du skal klippe fire deler? # legger alle på plass før du klipper # klipper én og én midt på stoffet|klipper den minste først|måler bare den største # Da ser du om alt får plass, og du får færre rester. # Når kan du fortsatt flytte på delene?
5 # Klassen skal lage 12 like poser. Hva er lurest? # lage én prøve først # klippe alle 12 med en gang|la alle gjette målene|sy uten mønster # Er noe galt med prøven, retter dere mønsteret før alt stoffet er klipt. # Når er det billigst å finne feilen?
`);
FIG.tradretning = () => F.bilde("tradretning");
const SYT_S = lesS(`
1 # Nålene skal ligge i nåleputa. # Nålene kan ligge i munnen mens du syr.
1 # Du fester tråden når du er ferdig. # Du lar tråden henge løs når du er ferdig.
2 # De fine sidene ligger mot hverandre når du syr. # De fine sidene ligger ut når du syr.
2 # Sømrommet er stoffet utenfor sømmen. # Sømrommet er stoffet inne i posen.
2 # Jarekanten rakner ikke. # Jarekanten rakner lettest av alle kanter.
3 # Stoffet klippes litt større enn den ferdige tingen. # Stoffet klippes akkurat like stort som den ferdige tingen.
3 # Pila på mønsteret følger jarekanten. # Pila på mønsteret kan peke hvor som helst.
4 # Attersting er sterkere enn forsting. # Forsting er sterkere enn attersting.
4 # Stoff strekker seg mest på skrå. # Stoff strekker seg minst på skrå.
5 # Legg ut alle delene før du klipper. # Klipp den første delen midt på stoffet.
5 # En prøve viser feil før alt er klipt. # En prøve er bortkastet stoff.
`);
const pose = (b, h, m) => F.svg(300, 230, `<rect x="30" y="20" width="190" height="170" fill="#cfe0f5" stroke="#5a7fb0" stroke-width="2.5" stroke-dasharray="7 6"/><rect x="50" y="40" width="150" height="130" fill="#9fc0ea" stroke="#2f5b94" stroke-width="2.5"/><g font-size="17" font-weight="700" fill="#1d1a2f" text-anchor="middle"><text x="125" y="111">ferdig del</text></g><g font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="125" y="214">${b} cm bred + sømrom</text><text x="246" y="104" text-anchor="start" font-size="15">${h} cm</text><text x="246" y="124" text-anchor="start" font-size="15">høy</text></g>`, { alt: `En del på ${b} ganger ${h} cm med en stiplet strek ${m} cm utenfor hele veien rundt`, maks: 380 });
const sytSomrom = (n, r) => { const b = r.hel(8, 30), h = r.hel(10, 35), m = r.av(n < 4 ? [1] : [1, 1.5, 2]), hva = r.av(["bred", "høy"]), x = hva === "bred" ? b : h; return n > 3 && r.sjanse(.4) ? { type: "tall", sp: `Stoffet er klipt ${tall(x + 2 * m)} cm bredt. Sømrommet er ${tall(m)} cm på hver side. Hvor bred blir tingen når den er sydd?`, svar: x, enhet: "cm", hint: "Trekk fra sømrommet på begge sidene.", losning: `${tall(x + 2 * m)} − ${tall(m)} − ${tall(m)} = ${x} cm.` } : { type: "tall", sp: `Delen skal bli ${b} cm bred og ${h} cm høy når den er sydd. Sømrommet er ${tall(m)} cm hele veien rundt. Hvor ${hva} klipper du stoffet?`, fig: pose(b, h, tall(m)), svar: x + 2 * m, enhet: "cm", hint: "Det er sømrom på begge sider.", losning: `${tall(m)} + ${x} + ${tall(m)} = ${tall(x + 2 * m)} cm.` }; };
const sytTunnel = (n, r) => { const h = r.hel(20, 35), t = r.av([3, 4]), hvem = r.av(NAVN); return { type: "tall", sp: `${hvem} syr en pose som skal bli ${h} cm høy. Nederst trengs 1 cm sømrom. Øverst trengs ${t} cm til å brette ned, så det blir en tunnel til snora. Hvor høyt må stoffet være?`, svar: h + t + 1, enhet: "cm", hint: "Legg sammen det ferdige målet, det nederst og det øverst.", losning: `1 + ${h} + ${t} = ${h + t + 1} cm.` }; };
const sytSting = (n, r) => { const cm = r.hel(8, 25), k = r.av([3, 4]), s = r.av([2, 3]), hvem = r.av(NAVN); return r.sjanse(.5) ? { type: "tall", sp: `${hvem} syr langs ${tallord(s)} sider av en pose. Hver side er ${cm} cm. Hvor mange cm søm blir det?`, svar: s * cm, enhet: "cm", hint: "Like langt på hver side.", losning: `${s} · ${cm} = ${s * cm} cm.` } : { type: "tall", sp: `${hvem} trenger ${tallord(k)} ganger så lang tråd som sømmen til attersting. Sømmen er ${cm} cm. Hvor lang tråd blir det?`, svar: k * cm, enhet: "cm", hint: `Hva er ${tallord(k)} ganger ${cm}?`, losning: `${k} · ${cm} = ${k * cm} cm. Er tråden lengre enn underarmen, er det lurt å dele den i to.` }; };
const sytMask = (n, r) => { const st = n < 2 ? "forsting" : r.av(["attersting", "attersting", "stilkesting"]), s = st === "forsting" ? r.hel(2, 6) : r.hel(3, 8); return { type: "mask", sp: { forsting: "Du tråkler med forsting. Hvor går nåla nå?", attersting: "Du syr posen med attersting. Hvor går nåla nå?", stilkesting: "Du broderer en strek med stilkesting. Hvor går nåla nå?" }[st], sting: st, sydd: s, hint: { forsting: "Opp og ned, like langt hver gang.", attersting: "Går nåla opp, er det et stykke foran. Går den ned, er det tilbake til forrige sting.", stilkesting: "Hvert sting begynner midt ved siden av det forrige." }[st], losning: { forsting: "Forsting går opp og ned bortover. De er lette å ta ut igjen, og derfor fine til å prøve med.", attersting: "Attersting går ett steg tilbake og to fram. Da ligger stingene tett, og sømmen blir sterk.", stilkesting: "Stilkesting legger seg litt over hverandre, så det ser ut som et tynt tau." }[st] }; };
const SYT_T = lesT(`
0 # Klippe ut mønsteret av papir
0 # Finne jarekanten
0 # Legge på mønsteret
0 # Tegne sømrommet
1 # Legge de fine sidene mot hverandre
1 # Sy attersting langs streken
1 # Feste tråden
2 # Vrenge posen
2 # Dra snora gjennom
2 # Klippe av løse tråder
`);
const SYT_FEIL = [[["Leila syr en pose til gymtøy.", ["Finn jarekanten.", "Legg pila på mønsteret langs den.", "Tegn 1 cm sømrom.", "Klipp to deler.", "Legg de fine sidene mot hverandre.", "Sy attersting, og vreng posen."]], ["Oskar syr en pute.", ["Klipp to like firkanter.", "Legg de fine sidene mot hverandre.", "Sy rundt, og la det være en åpning.", "Klipp av litt av hjørnene utenfor sømmen.", "Vreng puta, og fyll den.", "Sy igjen åpningen."]]], [["Sy igjen alle fire sidene før du vrenger.", "Uten åpning kan du ikke vrenge."], ["Klipp akkurat på streken uten sømrom.", "Da blir tingen for liten, og sømmen kan rakne."], ["Legg de fine sidene ut mens du syr.", "Da kommer sømmen på utsiden."], ["Ha nålene i munnen, så har du dem klare.", "Nåler skal i nåleputa."], ["Klipp i selve sømmen i hjørnene.", "Da går sømmen opp. Klipp bare utenfor."]], "Tenk på hva som skal synes til slutt."];
ferdighet({
  id: "kh4-sytoy", fag: "kunst", trinn: 4, kap: "Lage ting du kan bruke", navn: "Sy en ting du trenger", ikon: "🧵", om: "Klipp etter mønster, sy sammen og vreng.",
  forklar: () => [
    { t: "En gympose er to like stykker stoff, sydd sammen på tre sider. Nøkkelen er å tenke på **innsiden og utsiden** før du klipper.", f: F.teknikk("somrom", 4) },
    { t: "**Finn retningen.** Stoffet er vevd av tråder på langs og på tvers. Den tette kanten på siden heter **jarekanten**. Pila på mønsteret skal ligge langs den, ellers kan tingen vri seg.", f: F.bilde("tradretning", { navn: true }) },
    { t: "**Legg til sømrom.** Skal delen bli 20 cm bred, klipper du 1 + 20 + 1 = 22 cm. Sømrommet er stoffet utenfor sømmen.", f: pose(20, 25, 1) },
    { t: "**Klipp** med stoffsaks langs den ytterste streken. La stoffet ligge på bordet mens du klipper.", f: F.teknikk("klippe", 4) },
    { t: "**Rett mot rett:** Legg de fine sidene mot hverandre, fest med nåler på tvers, og tegn sømlinja.", f: F.teknikk("somrom", 2) },
    { t: "**Sy attersting** langs streken: ett steg tilbake, to fram. Fest tråden godt i begge ender. Nålene legger du i nåleputa etter hvert.", f: F.teknikk("attersting", 3) },
    { t: "Vreng posen, så kommer den fine siden ut og sømmen gjemmer seg inni. Øverst bretter du kanten ned og syr en tunnel. Sidesømmene må stoppe før tunnelen, så snora kommer inn.", f: F.teknikk("fald", 2) },
    { t: "**Nå er det din tur.** Sy en liten pose til steiner eller spill. Du trenger to stykker stoff på 14 x 18 cm, nål, tråd, nåler og en snor. Bruk 1 cm sømrom på tre sider. Stopp sidesømmene 3 cm fra toppen, for der skal tunnelen være. Sett av tre skoletimer. Den virker når du kan snu posen på hodet med snora igjen uten at noe faller ut.", f: rad([["v:stoffsaks", "stoffsaks"], ["v:synaal", "nål"], ["v:naalepute", "nålepute"]], 110) }
  ],
  oppgave: velg({
    1: [spm(SYT_Q), spm(SYT_Q), sant(SYT_S), steg(SYT_STEG), steg(SYT_STEG), sytMask],
    2: [spm(SYT_Q), spm(SYT_Q), sant(SYT_S), steg(SYT_STEG), sytMask, trykkO([[2, "tradretning", "jare", "Trykk på jarekanten: den tette kanten som ikke rakner.", "Jarekanten går langs siden av stoffet.", "Se etter en kant med en annen farge."], [2, "tradretning", "skraa", "Trykk på pila som viser hvor stoffet strekker seg mest.", "På skrå strekker stoffet seg mest.", "Den ligger ikke rett opp og ned."], [2, "tradretning", "retning", "Trykk på pila som skal ligge langs jarekanten.", "Pila på mønsteret viser trådretningen.", "Den er tegnet på mønsteret."]])],
    3: [spm(SYT_Q), spm(SYT_Q), sant(SYT_S), steg(SYT_STEG), sytMask, sytSomrom, sort("Når gjør du dette?", ["Før du syr", "Mens du syr", "Når sømmen er ferdig"], SYT_T.map(([t, k]) => [t, k]), 5, "Hva må være gjort først?")],
    4: [spm(SYT_Q), spm(SYT_Q), sant(SYT_S), steg(SYT_STEG), sytSomrom, sytTunnel, sytSting, feilO(...SYT_FEIL)],
    5: [spm(SYT_Q), spm(SYT_Q), sant(SYT_S), sytSomrom, sytTunnel, sytSting, feilO(...SYT_FEIL), rekkeO([[5, "Pose med snor: Sett i rekkefølge.", ["Klipp to deler med sømrom.", "Legg de fine sidene mot hverandre.", "Sy bunnen og sidene, men stopp før tunnelen.", "Brett ned kanten til tunnel, og sy.", "Vreng posen.", "Dra snora gjennom."]], [5, "Pute med fyll: Sett i rekkefølge.", ["Klipp to like firkanter.", "Sy rundt, men la det være en åpning.", "Klipp av hjørnene utenfor sømmen.", "Vreng.", "Fyll puta.", "Sy igjen åpningen."]]], "Hva må være gjort før du vrenger?")]
  }),
  rask: raskO([["Den fine siden", "retten"], ["Baksiden", "vranga"], ["Rakner ikke", "jarekanten"], ["Utenfor sømmen", "sømrommet"], ["Sterkest søm", "attersting"], ["Lett å ta ut igjen", "tråkling"], ["Holder stoffet sammen", "knappenåler"], ["Papir du klipper etter", "mønster"], ["Snu innsiden ut", "vrenge"]])
});

/* ================= VELGE MATERIALE ================= */
const MAV_Q = lesQ(`
1 # Hvilket materiale ser du gjennom? # @ s:glass # @ s:gran|@ s:denim|@ s:stein # Glass slipper lyset gjennom. Derfor bruker vi det i vinduer. # Hva er vinduet laget av?
1 # Hvilket materiale er best til en myk lue? # @ s:garn # @ s:staal|@ s:papp|@ s:finer # Ullgarn er mykt og varmt. # Hva vil du ha rundt ørene?
1 # Hvilket materiale tåler mest vann? # @ s:plast # @ s:papir|@ s:papp|@ s:bolgepapp # Plast suger ikke til seg vann. Papir blir mykt og går i stykker. # Hva er en bøtte laget av?
1 # Hvilket materiale er tyngst når alle bitene er like store? # @ s:staal # @ s:osp|@ s:tovet|@ s:papp # Stål er mye tyngre enn tre, ull og papp. # Hva er en hammer laget av?
1 # Hva er en regnjakke god til? # å holde vannet ute # å suge opp vann|å være gjennomsiktig|å brenne lenge # Stoffet er tett, så regnet renner av. # Hva skjer med vannet som treffer jakka?
1 # Hva må en badehåndduk kunne? # suge opp vann # holde vannet ute|være hard|knuse lett # Bomull suger godt. # Hva bruker du håndkleet til?
2 # Hvilket materiale passer til en gryteklut? # tovet ull @ s:tovet # plast @ s:plast|aluminium @ s:aluminium|voks @ s:voks # Ull holder på luft og leder varme dårlig, så hånda blir ikke varm. # Hva smelter, og hva blir fort varmt?
2 # Hvilket tre er lett å spikke i? # osp # eik|bøk|ask # Osp er myk og jevn. Eik, bøk og ask er harde. # Hardt tre er tungt å spikke.
2 # Hvorfor er båter ofte malt eller tjæret? # Da holdes vannet ute av treet. # Da flyter de mye høyere i vannet.|Da blir de lettere å styre.|Da lukter de fisk. # Tre som er vått lenge, kan råtne. # Hva kan skje med tre som er vått lenge?
2 # Hvorfor er håndtaket på stekepanna ofte av tre? # Tre leder varme dårlig. # Tre er tyngre enn jern.|Tre blir fort varmt.|Tre smelter i ovnen. # Metall blir varmt fort, mens treet holder seg svalt å ta i. # Hvilket materiale blir varmt først?
2 # Hva betyr det at et materiale er elastisk? # Det strekker seg og går tilbake. # Det knuser når du tar i det.|Det suger vann.|Det skinner i mørket. # Gummistrikk og vrangbord er elastiske. # Tenk på en strikk.
2 # Hvorfor er bølgepapp sterkere enn vanlig papp? # Bølgene inni holder den stiv. # Den er malt på begge sider.|Den er laget av tre.|Den er alltid brun. # Bølgene virker som mange små buer. # Se på kanten av bølgepappen. # s:bolgepapp
3 # Hvilket materiale velger du til en fuglekasse som skal stå ute i mange år? # planker av furu # ubehandlet bølgepapp|sponplate|filt # Planker tåler vær, og fuglene kan puste. Sponplate og papp sveller og går i stykker. # Hva skjer med hvert av dem når det regner?
3 # Hvorfor er ull god i skisokker? # Den varmer selv om den er litt våt. # Den slipper inn mest mulig vann.|Den er tyngre enn bomull.|Den kan ikke vaskes. # Ulla holder på luft. Våt bomull blir kald. # Føttene blir svette. Hva da?
3 # Hvorfor passer lin godt til kjøkkenhåndklær? # Det suger godt og loer lite. # Det er vanntett.|Det er mykt som pels.|Det strekker seg mye. # Lin er glatt og sterkt, så det blir ikke lo på glassene. # Hva må et kjøkkenhåndkle gjøre med glass?
3 # Kryssfiner er tynne lag av tre limt sammen på kryss. Hva er bra med det? # Det blir sterkt begge veier. # Det blir mykt og kan brettes.|Det blir gjennomsiktig.|Det blir lettere enn papir. # Tre brekker lettest langs fibrene. I kryssfiner går lagene hver sin vei. # Hvilken vei brekker en planke lettest? # s:finer
3 # Hvilket stoff ville du valgt til en handlebag som skal bære mye? # denim # silke|tynt papir|løst strikk # Denim er tett vevd og sterkt. # Hva er bukser til hardt bruk laget av? # s:denim
3 # Hva er minst lurt å lage et telysfat av? # voks # keramikk|glass|metall # Voks smelter av varmen fra lyset. # Hva skjer med et stearinlys?
4 # To elever tester hvilket stoff som suger best. Den ene bruker store biter, den andre små. Hva er galt? # Bitene må være like store. # De må ha lik farge på stoffet.|De må teste hjemme.|De må bruke varmt vann. # Når bare stoffet er ulikt, er prøven rettferdig. # Hva skal være likt i en rettferdig prøve?
4 # Hvorfor er dørstokker oftere laget av eik enn av osp? # Eik er hardere og slites mindre. # Eik er lettere å skrape i stykker.|Osp er for mørk.|Eik er mykere å tråkke på. # Mange føtter går over dørstokken. # Hva gjør mange føtter med mykt tre?
4 # Du kan velge mellom nytt stoff og en gammel bomullsskjorte til filler. Hva er lurest? # den gamle skjorta # det nye stoffet|begge deler samtidig|ingen av dem # Den suger like godt, og du slipper å bruke noe nytt. # Må en fille være ny?
4 # Hvorfor er tak på gamle hus dekket med never under torva? # Never er tett og holder vannet ute. # Never er tung og holder torva nede.|Never er myk å ligge på.|Never vokser videre. # Torva holder neveren på plass, og neveren gjør taket tett. # Hvilken av dem er tett? # s:never
4 # Hvorfor er isolasjon full av små luftlommer? # Stille luft holder på varmen. # Luft gjør veggen mye tyngre å løfte.|Luft er lettere å male.|Luft suger opp vann. # Det samme skjer i en ullgenser. # Hva er det inni en dunjakke?
4 # Et trefat slår seg etter at det er vasket i oppvaskmaskin. Hvorfor? # Treet ble vått og tørket ujevnt. # Såpa la seg oppå og gjorde det større.|Maskinen dyttet på det.|Treet ble til plast. # Å slå seg betyr å bli skjevt. Tre vokser når det blir vått og krymper når det tørker. # Hva gjør vann med tre?
5 # Du skal velge materiale til en benk ute. Hva er viktigst å spørre om først? # Hva må benken tåle? # Hvilken farge er finest?|Hvem andre har en benk?|Hvor kort tid tar det? # Den må tåle regn, sol og vekt. Fargen kan du velge etterpå. # Hva skjer med benken gjennom et år?
5 # En sykkelramme kan lages av stål eller aluminium. Hvorfor velger mange aluminium? # Det veier mindre. # Det er mykere enn voks.|Det kan ikke bulke.|Det er laget av tre. # En lett sykkel er lettere å dra opp en bakke. # Tenk på bakker.
5 # En vott av bomull og en av ull blir dyppet i vann og vridd opp. Hvilken er varmest etterpå? # ullvotten # bomullsvotten|begge er like varme|ingen kan vite det # Ull holder på luft også når den er fuktig. Bomull faller sammen og kjøler. # Hvilken har mest luft mellom fibrene?
5 # Hvorfor kan det beste materialet til én ting være dårlig til en annen? # Ulike ting trenger ulike egenskaper. # Materialer skifter egenskap hver dag.|Alle materialer er like.|Farge bestemmer alt. # Glass er fint i et vindu, men ikke i en ball. # Tenk på glass i et vindu og i en fotball.
5 # Klassen vil ha en rampe av tre som ikke blir glatt. Hva kan de gjøre? # lage riller på tvers # lakke den blank|smøre den med såpe|legge på silke # Riller gir føttene og hjulene noe å gripe i. # Hva får skosålen til å gripe?
5 # Du vil sammenligne hvor sterke tre tau er. Hva gjør du? # øker vekten likt til de ryker # drar litt i dem og gjetter hvem som er best|måler hvor lange de er|ser hvilket som er finest # Øk like mye hver gang, og skriv opp. Stå aldri under vekten. # Hvordan kan du måle styrke rettferdig?
`);
const MAV_S = lesS(`
1 # Glass slipper lys gjennom. # Tre slipper lys gjennom.
1 # Papir tåler vann dårlig. # Papir tåler vann godt.
2 # Metall leder varme godt. # Tre leder varme bedre enn metall.
2 # Ull holder på luft og varmer. # Ull er kald fordi den er tung.
3 # Bomull suger godt opp vann. # Plast suger godt opp vann.
3 # Eik er hardere enn osp. # Osp er hardere enn eik.
4 # I en rettferdig prøve er bare én ting ulik. # I en rettferdig prøve skal alt være ulikt.
4 # Tre vokser litt når det blir vått. # Tre krymper når det blir vått.
4 # Never er tett for vann. # Never suger vann som en svamp.
5 # Aluminium er lettere enn stål. # Stål er lettere enn aluminium.
5 # Kryssfiner har lag som ligger på kryss. # Kryssfiner er ett helt stykke tre.
`);
const MAV_T1 = lesT(`
0 # stål @ s:staal
0 # aluminium @ s:aluminium
0 # kobber @ s:kobber
0 # metalltråd @ s:metalltraad
1 # furu @ s:furu
1 # bjørk @ s:bjork
1 # never @ s:never
1 # siv @ s:siv
2 # raaull @ s:raaull
2 # reingevir @ s:horn
2 # skinn @ s:skinn
2 # silke @ s:silke
`.replace("raaull", "rå ull"));
const MAV_T2 = lesT(`
0 # glass @ s:glass
0 # plast @ s:plast
0 # stål @ s:staal
0 # glasert keramikk @ s:leireglasert
0 # never @ s:never
1 # bomull @ s:bomull
1 # papir @ s:papir
1 # bølgepapp @ s:bolgepapp
1 # råbrent leire @ s:leirebrent
1 # papp @ s:papp
`);
// Tabeller med prøver elevene leser og velger ut fra. Tallene er oppdiktede, men i riktig rekkefølge
const PROVER = [
  { sp: "Klassen dyppet fire like store biter i vann og veide hvor mye de sugde opp.", kol: "Vann", enh: "g", d: [["bomull", 28, 34], ["ull", 18, 24], ["polyester", 5, 10], ["plast", 0, 0]], mye: ["en fille som skal tørke opp søl", "Den må suge mest."], lite: ["et regntrekk til sekken", "Det må suge minst."] },
  { sp: "Klassen satte hver kloss i en kopp med varmt vann og målte hvor varm toppen ble.", kol: "Varme på toppen", enh: "°C", d: [["kobber", 52, 56], ["stål", 40, 46], ["plast", 26, 29], ["tre", 22, 24]], mye: ["en kjele som skal bli fort varm", "Varmen må gå fort gjennom."], lite: ["et håndtak som ikke skal bli varmt", "Varmen må gå sakte gjennom."] },
  { sp: "Klassen hengte vekter i strimler på 2 cm til de røk.", kol: "Tålte", enh: "kg", d: [["denim", 22, 28], ["lakenstoff", 14, 18], ["papir", 3, 5], ["silkepapir", 1, 1]], mye: ["en bærereim på en veske", "Den må tåle mest vekt."], lite: ["et bånd som lett skal kunne rives av", "Det må tåle minst."] },
  { sp: "Klassen veide klosser som var like store.", kol: "Vekt", enh: "g", d: [["stål", 390, 398], ["glass", 122, 130], ["eik", 33, 37], ["osp", 21, 24]], mye: ["et lodd som skal holde døra åpen", "Det må være tungt."], lite: ["en vinge på et lekefly", "Den må være lett."] }
];
const mavProve = (n, r) => { const p = r.av(PROVER), d = p.d.map(([m, a, b]) => [m, a === b ? a : r.hel(a, b)]), rek = r.bland(d), mye = r.sjanse(.5), v = mye ? p.mye : p.lite, sv = (mye ? d[0] : d[d.length - 1])[0], fig = F.tabell([["Materiale", p.kol], ...rek.map(x => [stor1(x[0]), `${x[1]} ${p.enh}`])]); if (n > 3 && r.sjanse(.4)) { const [a, b] = r.trekk([0, 1, 2, 3], 2).sort((x, y) => x - y); return { type: "tall", sp: `${p.sp} Hvor stor er forskjellen mellom ${d[a][0]} og ${d[b][0]}?`, fig, svar: d[a][1] - d[b][1], enhet: p.enh, hint: "Trekk det minste fra det største.", losning: `${d[a][1]} − ${d[b][1]} = ${d[a][1] - d[b][1]} ${p.enh}.` }; } return n > 2 && r.sjanse(.35) ? { type: "rekke", sp: `${p.sp} Sett materialene i rekkefølge, fra mest til minst.`, fig, svar: d.map(x => stor1(x[0])), hint: "Begynn med det største tallet.", losning: d.map(x => `${stor1(x[0])}: ${x[1]} ${p.enh}`).join("\n") } : { type: "valg", sp: `${p.sp} Hvilket materiale passer best til ${v[0]}?`, fig, svar: stor1(sv), feil: d.map(x => stor1(x[0])).filter(x => x !== stor1(sv)), hint: v[1], losning: `${v[1]} ${stor1(sv)} har ${mye ? "det største" : "det minste"} tallet i tabellen.` }; };
const KRAV = [["en drikkeflaske til tur", ["være tett", "tåle å falle", "være lett å vaske"], ["suge opp vann", "knuse lett", "smelte i sola"]], ["et tak på en fuglekasse", ["tåle regn", "la vannet renne av", "vare i flere år"], ["løse seg opp i vann", "være mykt som en pute", "slippe regnet rett inn"]], ["en vott til skigåing", ["holde på varmen", "være myk inni", "kunne bøyes"], ["være hard som stein", "lede varmen ut", "være gjennomsiktig"]], ["et skjærebrett", ["tåle kniven", "være lett å vaske", "ligge stødig"], ["knuse når du kutter", "suge til seg saft fra kjøtt", "være rundt under"]], ["en sekk", ["være sterk", "være lett", "tåle litt regn"], ["veie ti kilo", "revne av en bok", "være av papir"]]];
const mavKrav = (n, r) => { const [t, ja, nei] = r.av(KRAV), k = n < 3 ? 2 : r.hel(2, 3); return { type: "flervalg", sp: `Hva må materialet til ${t} kunne?`, riktige: r.trekk(ja, k), feil: r.trekk(nei, n < 3 ? 2 : 3), hint: "Se for deg at du bruker tingen.", losning: `Materialet må ${og(ja)}.` }; };
ferdighet({
  id: "kh4-materialvalg", fag: "kunst", trinn: 4, kap: "Materialer og tradisjon", navn: "Velg riktig materiale", ikon: "🧪", om: "Finn ut hva et materiale kan, og hva det passer til.",
  forklar: () => [
    { t: "En hammer av glass og et vindu av jern ville vært til liten hjelp. Hvert materiale har **egenskaper**: det kan være hardt, mykt, tett, varmt, sterkt eller lett.", f: rad([["s:glass", "slipper lys inn"], ["s:staal", "hardt og tungt"], ["s:tovet", "mykt og varmt"]], 105) },
    { t: "Begynn med spørsmålet: **Hva må tingen tåle?** En fuglekasse må tåle regn og vind. En gryteklut må stoppe varme.", f: F.sammenstilling("fuglekasse", { ut: 0 }) },
    { t: "**Tett eller sugende?** Never, plast og glass holder vannet ute. Bomull og papir suger det til seg.", f: rad([["s:never", "tett"], ["s:bomull", "suger"]], 140) },
    { t: "**Varmt eller kaldt?** Luft som står stille, holder på varmen. Ull er full av luft. Metall leder varmen fort bort, og kjennes derfor kaldt.", f: rad([["s:raaull", "mye luft"], ["s:kobber", "leder varme"]], 140) },
    { t: "**Mykt eller hardt tre?** Osp er lett å spikke. Eik er hard og tåler slitasje. Tre er sterkest langs fibrene, og i kryssfiner ligger lagene på kryss, så plata blir sterk begge veier.", f: rad([["s:osp", "osp"], ["s:eik", "eik"], ["s:finer", "kryssfiner"]], 105) },
    { t: "Er du usikker, lager du en **rettferdig prøve**: Alt skal være likt unntatt materialet. Like store biter, like mye vann, like lang tid.", f: F.tabell([["Stoff", "Vann det sugde opp"], ["Bomull", "30 g"], ["Ull", "20 g"], ["Polyester", "7 g"]]) },
    { t: "Se også etter det du har fra før. En gammel skjorte blir en like god fille som nytt stoff.", f: F.oppsirkulert("tskjorte") },
    { t: "**Nå er det din tur.** Finn ut hva som suger best. Du trenger tre biter på 10 x 10 cm av ulike stoffer, tre like glass og en klokke. Ha tre spiseskjeer vann i hvert glass. Legg bitene i samtidig, vent ett minutt, og ta dem opp uten å vri. I hvilket glass er det minst vann igjen? Det tar en halv time. Prøven virker når alt er likt unntatt stoffet, og du kan si hvilket som sugde mest.", f: rad([["s:bomull", "bomull"], ["s:polyester", "polyester"], ["s:tovet", "ull"]], 105) }
  ],
  oppgave: velg({
    1: [spm(MAV_Q), spm(MAV_Q), sant(MAV_S), sort("Suger det vann, eller er det tett?", ["Tett", "Suger vann"], MAV_T2, 4, "Hva hadde skjedd med en dråpe vann?"), sort("Hva kommer det fra?", ["Fjellet", "Planter", "Dyr"], MAV_T1, 4, "Har det vokst, eller er det gravd opp?"), mavKrav],
    2: [spm(MAV_Q), spm(MAV_Q), sant(MAV_S), sort("Suger det vann, eller er det tett?", ["Tett", "Suger vann"], MAV_T2, 6, "Hva hadde skjedd med en dråpe vann?"), sort("Hva kommer det fra?", ["Fjellet", "Planter", "Dyr"], MAV_T1, 6, "Har det vokst, eller er det gravd opp?"), mavKrav, mavProve],
    3: [spm(MAV_Q), spm(MAV_Q), sant(MAV_S), mavKrav, mavProve, mavProve, parO("Hva er materialet spesielt godt til?", [["glass @ s:glass", "å slippe inn lys"], ["ull @ s:garn", "å holde på varmen"], ["kobber @ s:kobber", "å lede strøm"], ["bomull @ s:bomull", "å suge opp vann"], ["never @ s:never", "å gjøre tak tette"], ["eik @ s:eik", "å tåle slitasje"], ["denim @ s:denim", "å bære tungt"]], 4, "Tenk på ting du har sett laget av det.")],
    4: [spm(MAV_Q), spm(MAV_Q), sant(MAV_S), mavKrav, mavProve, mavProve, feilO([["Klassen skal finne ut hvilket papir som er sterkest.", ["Klipp strimler som er like brede.", "Fest dem på samme måte.", "Heng på like mye vekt om gangen.", "Skriv opp hva hver strimmel tåler.", "Prøv to ganger."]], ["Ida tester hva som varmer best.", ["Fyll like mye varmt vann i tre glass.", "Pakk dem inn i hvert sitt stoff.", "La stoffet være like tykt.", "Mål varmen etter ti minutter.", "Skriv resultatet i en tabell."]]], [["Bruk en bred strimmel til den ene og en smal til den andre.", "Da vet du ikke om det er bredden eller materialet som teller."], ["Gjett svaret, og hopp over målingen.", "Uten måling vet dere det ikke."], ["Bytt målemåte midt i prøven.", "Da kan ikke tallene sammenlignes."], ["La det ene glasset stå ute i snøen.", "Alt må være likt unntatt materialet."]], "Hva må være likt?")],
    5: [spm(MAV_Q), spm(MAV_Q), sant(MAV_S), mavProve, mavProve, mavKrav, rekkeO([[5, "En rettferdig prøve: Sett i rekkefølge.", ["Bestem hva du vil finne ut.", "Finn materialer å prøve.", "Klipp like store biter.", "Gjør det samme med alle.", "Skriv opp resultatene.", "Velg materiale."]], [5, "Hvor harde er de? Fra mykest til hardest.", ["tovet ull @ s:tovet", "osp @ s:osp", "eik @ s:eik", "stål @ s:staal"]], [5, "Hvor tunge er like store biter? Fra lettest til tyngst.", ["osp @ s:osp", "eik @ s:eik", "aluminium @ s:aluminium", "stål @ s:staal"]]], "Hva må du vite først?")]
  }),
  rask: raskO([["Slipper inn lys", "glass"], ["Holder på varmen", "ull"], ["Tett bark", "never"], ["Suger godt", "bomull"], ["Hardt tre", "eik"], ["Mykt tre", "osp"], ["Leder strøm", "kobber"], ["Tre i lag på kryss", "kryssfiner"], ["Sterkt buksestoff", "denim"]])
});

/* ================= SAMISK HÅNDVERK ================= */
const SAM4_Q = lesQ(`
1 # Hva heter denne på nordsamisk? # guksi # niibi|komse|lavvo # Guksi er en kopp skåret av tre. Mange har den med på tur. # Du drikker av den. # g:guksi
1 # Hva er en komse? # en vugge til å bære # en kopp til kaffe|en sko med pels|en stor gryte # I komsen ligger barnet trygt og varmt på reise. # Hvem ligger i den? # g:komse
1 # Hva heter samisk håndverk på nordsamisk? # duodji # joik|lavvo|vidda # Duodji er både det å lage og det som blir laget. # Det begynner på d.
1 # Hva er en guksi laget av? # tre # glass|papir|plast # Den skjæres av en kul som vokser på bjørka. # Se på fargen og årene. # g:guksi
1 # Hva brukes de vevde båndene til? # å snøre med # å spise med|å måle høyden på fjell med|å skrive på # Bånd holder skoene tette, er belte og snører komsen. # Tenk på skolisser og belter. # g:band
1 # Blir duodji laget i dag? # Ja, både til bruk og til fest. # Nei, det er bare på museum.|Nei, ingen kan det lenger.|Bare i filmer. # Mange lærer duodji hjemme, på kurs og på skole, og noen har det som yrke. # Duodji er levende håndverk.
2 # Hva heter kulen på bjørka som en guksi skjæres av? # rirkule # kongle|snøball|kvist # I kulen snor fibrene seg i alle retninger, så koppen ikke så lett sprekker. # Ordet slutter på «kule». # g:guksi
2 # Komsen er uthult av en trestamme. Hva er den trukket med? # skinn # papir|glass|is # Skinnet holder vind og snø ute. # Det kommer fra et dyr. # g:komse
2 # Hva heter redskapet bånd ofte veves på? # @ v:grind # @ v:heklenaal|@ v:tovenaal|@ v:kjevle # Det heter båndgrind. Annenhver tråd går i et hull og annenhver i en spalte. # Det har mange smale spalter.
2 # Hva kalles den som lager duodji, på nordsamisk? # duojár # noaidi|joiker|doktor # En duojár har lært håndverket, ofte gjennom mange år. # Ordet ligner på duodji.
2 # Hva kan håndtaket på en samisk kniv være laget av? # bjørk og reinhorn # glass og bølgepapp|bly og voks|snø og is # Begge deler er sterkt og finnes i nord. # Tenk på et tre og et dyr. # g:niibi
2 # Hva heter kopp på lulesamisk og sørsamisk? # gukse og guksie # nijbbe og nejpie|avve og svætnoe|muorra og moere # På nordsamisk heter det guksi. Ordene ligner på hverandre. # Hvilke ord ligner på guksi?
3 # Hvorfor er en kopp av rirkule sterk? # Fibrene går på kryss og tvers. # Den er brent lenge i en varm ovn.|Den er fylt med lim.|Den er malt i mange lag. # Vanlig tre sprekker langs fibrene. I kulen er det ingen rett vei å sprekke. # Hvilken vei sprekker vanlig tre?
3 # Hva kan skje når ferskt tre tørker for fort? # Det kan sprekke. # Det blir hardt som stein.|Det bytter farge til blått.|Det vokser videre. # Utsiden tørker og krymper først. Da drar treet i seg selv. # Hva skjer med leire som tørker for fort?
3 # Hvorfor er komsen lett å ta med på reise? # Den kan bæres og henges opp. # Den har fire små hjul av stål.|Den kan blåses opp.|Den er så stor som et hus. # Den kan bæres eller ligge i en pulk, og den kan henges i et tre når familien stopper. # Hva trenger en familie som flytter seg?
3 # Hva gjør båndene på komsen? # De holder barnet trygt på plass. # De lager lyd når det regner.|De er bare til pynt.|De gjør komsen tyngre. # De sterke båndene fra hetta til fotenden tar også imot støt. # Hva må skje hvis komsen vipper? # g:komse
3 # Hva er forskjellen på hard og myk duodji? # Hard er tre, myk er skinn. # Hard er vanskelig, myk er lett.|Hard er ny, myk er gammel.|Hard er stor, myk er liten. # På nordsamisk heter det garraduodji og dipmaduodji. # Tenk på hvordan materialene kjennes.
3 # Hvorfor skal du ikke kopiere et familiebånd du ser på et museum? # Det kan høre til en familie. # Det er altfor vanskelig å veve.|Alle bånd er like.|Det er bare lov om vinteren. # Lær gjerne teknikken, og lag ditt eget mønster. # Hvem hører mønsteret til?
4 # På båndgrinda går annenhver tråd i hull og annenhver i spalte. Hva skjer når du løfter grinda? # Trådene i hullene løftes. # Trådene i spaltene løftes.|Alle trådene løftes.|Trådene bytter farge. # Trådene i spaltene blir liggende. Da blir det en åpning til innslaget. # Hvilke tråder sitter fast i grinda? # t:grindvev:2
4 # Hva kan en duojár lage av reingevir? # knapper og knivslirer # sytråd og vevde bånd|sko og votter|ved til bålet # Gevir er hardt og kan skjæres, sages og risses i. # Er gevir hardt eller mykt? # s:horn
4 # Hvordan bruker man så mye som mulig av reinen? # Skinn, gevir og bein blir til ting. # Bare skinnet blir tatt vare på og brukt.|Alt blir til mat.|Resten males hvitt. # Det er respekt for dyret, og det er lite som går til spille. # Hvor mange materialer kan én rein gi?
4 # Merket «Sámi Duodji» på en ting forteller deg noe. Hva? # Den er laget av en same. # Den er laget i en stor fabrikk.|Den er gratis.|Den er laget av plast. # Merket hjelper deg å kjøpe ekte håndverk, og den som har laget det, får betalt. # Hva står ordet duodji for?
4 # Hva er tinntråd? # metalltråd til pynt på skinn # tråd som er spunnet av gammel ull|en tråd av gress|en snor til fiske # Tinntråden tvinnes og sys fast som pynt på armbånd, belter og vesker. # Tinn er et metall.
4 # Hvorfor er gákti ikke et kostyme? # Den viser hvor man hører til. # Den er for tung å ha på seg lenge.|Den er alltid veldig gammel.|Den er bare til å henge på veggen. # Folk bruker gákti til fest og til hverdags. Snitt, farger og bånd kan vise sted og slekt. # Hvem bruker den, og hvorfor?
5 # Hvorfor finnes det ulike ord for kniv: niibi, nijbbe og nejpie? # Det er flere samiske språk. # Det er tre ulike kniver til mat.|Noen har skrevet feil.|Det er ord fra tre aldre. # Nordsamisk, lulesamisk og sørsamisk er egne språk. Skriv alltid hvilket språk ordet er fra. # Hva kan være ulikt fra sted til sted?
5 # Komsen er smal i fotenden og har en hette over hodet. Hva er lurt med formen? # Den varmer og skjermer hodet. # Den gjør at barnet kan gå selv.|Den gjør komsen tyngre å løfte.|Den er lett å bruke som båt. # Hetta holder snø og vind unna ansiktet, og det er lite luft å varme opp. # Hva trenger et lite barn ute om vinteren? # g:komse
5 # En duojár finner på en ny form på koppen sin. Er det fortsatt duodji? # Ja, håndverket utvikler seg. # Nei, duodji kan aldri forandres.|Nei, bare gamle ting teller.|Ja, men bare om sommeren. # Duojárer bruker gamle teknikker og finner nye. Det er de som kan håndverket, som bestemmer hva som er god duodji. # Er tradisjonen levende?
5 # Du vil vise klassen et bilde av duodji. Hva bør stå under? # hvem som laget det # hvor mye du tror det veier|hva du synes om fargene|hvilken dag du fant det # Navnet på duojáren og stedet er like viktig som navnet på en maler. # Hva står under et maleri?
5 # Hvorfor er kommagbånd surret mange ganger rundt skoen og leggen? # De holder snø og vann ute. # De gjør skoene tyngre.|De viser hvor fort du går.|De holder skoene kalde. # Båndet tetter mellom skoen og buksa. # Hvor kan snøen komme inn? # g:komager
5 # Du lager ditt eget bånd med inspirasjon fra duodji. Hva er riktig å si? # «Samisk teknikk, mitt mønster.» # «Dette er et ekte samisk familiebånd.»|«Jeg fant på denne måten å veve på.»|«Båndet er samisk fordi det er rødt.» # Fortell ærlig hva du har lært av andre, og hva du har laget selv. # Hva kommer fra andre, og hva er ditt?
`);
const SAM4_S = lesS(`
1 # Duodji lages i dag. # Duodji finnes bare på museum.
1 # En komse er en vugge. # En komse er en kniv.
2 # En guksi skjæres av en rirkule på bjørk. # En guksi støpes av metall.
2 # Bånd kan veves på en liten grind. # Bånd må klippes ut av skinn.
3 # Ferskt tre kan sprekke hvis det tørker for fort. # Ferskt tre bør tørkes fort på en varm ovn.
3 # Myk duodji er av skinn, pels og ull. # Myk duodji er av horn og tre.
4 # Det finnes flere samiske språk. # Alle samer snakker det samme samiske språket.
4 # Et mønster kan høre til en familie eller et sted. # Alle samiske mønstre betyr det samme.
4 # Gákti er klær folk bruker i dag. # Gákti er et kostyme.
5 # Den som lager duodji, bør nevnes med navn. # Det er ikke viktig hvem som har laget duodji.
5 # Du kan lære teknikken og lage ditt eget mønster. # Du må kopiere et ekte familiebånd for å lære.
`);
const SAM4_T = lesT(`
0 # kopp @ g:guksi
0 # kniv @ g:niibi
0 # melkebolle @ g:nahppi
0 # reingevir @ s:horn
0 # bjørk @ s:bjork
1 # vevd belte @ g:band
1 # kommager @ g:komager
1 # skinn @ s:skinn
1 # ullgarn @ s:garn
`);
const SAM4_STEG = [["grindvev", "Veve bånd på grind", ["Tre annenhver tråd i hull og annenhver i spalte.", "Løft grinda, og før innslaget gjennom.", "Senk grinda, og før innslaget tilbake.", "Dra til, så båndet er like bredt."]], ["flette4", "Flette med fire", ["Fest trådene, og kryss dem to og to.", "Kryss de to i midten motsatt vei.", "Gjenta, så går hver farge over og under."], 2]];
// Eget bånd: speilet om midten og gjentatt. Mønstrene er laget til denne oppgaven og er ikke tegnet av etter ekte bånd
const samBand = (n, r) => { const [A, B] = r.trekk(["b", "g", "o", "h", "r"], 2), form = r.av([["A..A", ".BB.", "A..A"], [".AA.", "ABBA", ".AA."], ["A.A.", ".B.B", "A.A."], ["BAAB", "A..A", "BAAB"], ["AB..", ".AB.", "..AB"], ["A..B", "BAAB", "A..B"]]), hel = form.map(l => (l + l).replace(/\./g, "h").replace(/A/g, "§").replace(/B/g, B).replace(/§/g, A)), hull = n < 3 ? [6, 7] : n < 4 ? [5, 6, 7] : [4, 5, 6, 7], start = hel.map((l, y) => [...l].map((c, x) => hull.includes(x) || (n > 4 && y === 2 && x < 2) ? "." : c).join("")); return { type: "monsterrute", sp: r.av(["Du tegner et eget bånd. Mønsteret er fire ruter langt og gjentar seg. Fyll ut resten.", "Dette er ditt eget mønster til en bokmerkesnor. Gjenta det, så båndet blir helt likt hele veien."]), start, svar: hel, farger: [A, B, "h"], vev: true, hint: "Se på de fire første rutene i raden. De fire neste er like.", losning: "Mønsteret gjentar seg for hver fjerde rute. Det er slik et bånd kan bli flere meter langt med det samme mønsteret." }; };
const samRegn = (n, r) => { const v = r.av(["traad", "bredde", "lengde"]), hvem = r.av(NAVN); if (v === "traad") { const t = 2 * r.hel(6, 14) + 1; return { type: "tall", sp: `${hvem} vever med ${t} tråder. Den første og den siste tråden går i en spalte. Annenhver går i hull. Hvor mange tråder går i hull?`, svar: (t - 1) / 2, enhet: "tråder", hint: "Prøv med 5 tråder først: spalte, hull, spalte, hull, spalte.", losning: `Det er én mer i spalte enn i hull. ${t} − 1 = ${t - 1}, og ${t - 1} : 2 = ${(t - 1) / 2}.` }; } if (v === "bredde") { const cm = r.hel(2, 5), k = r.av([5, 6, 8]); return { type: "tall", sp: `Det går ${k} tråder på hver centimeter. Båndet skal bli ${cm} cm bredt. Hvor mange tråder trengs?`, svar: cm * k, enhet: "tråder", hint: "Like mange tråder på hver centimeter.", losning: `${cm} · ${k} = ${cm * k} tråder.` }; } const L = r.av([60, 80, 100, 120]), e = r.av([30, 40]); return { type: "tall", sp: `${hvem} vil ha et bånd på ${L} cm. Det trengs ${e} cm ekstra til knuter og ender. Hvor lange må trådene være?`, svar: L + e, enhet: "cm", hint: "Båndet og det ekstra må legges sammen.", losning: `${L} + ${e} = ${L + e} cm. I virkeligheten er det lurt å ha litt til, for tråden bukter seg i veven.` }; };
ferdighet({
  id: "kh4-samisk", fag: "kunst", trinn: 4, kap: "Materialer og tradisjon", navn: "Guksi, komse og bånd", ikon: "🦌", om: "Se hvordan samisk håndverk er tenkt ut, og vev ditt eget bånd.",
  forklar: () => [
    { t: "**Duodji** er det nordsamiske ordet for samisk håndverk. På lulesamisk heter det *duodje* og på sørsamisk *duedtie*. Det lages i dag, til bruk, til fest og som kunst.", f: rad([["g:guksi", "guksi: kopp"], ["g:komse", "gietkka: komse"], ["g:band", "boagán: belte"]], 110) },
    { t: "**Guksi** er en kopp som skjæres av en **rirkule**, en stor kul på bjørka. I kulen snor fibrene seg i alle retninger. Derfor sprekker koppen ikke så lett som vanlig tre.", f: F.gjenstand("guksi", { navn: true, b: 200 }) },
    { t: "**Komsen** er en vugge av uthult tre, trukket med skinn. Hetta skjermer hodet. Sterke vevde bånd holder barnet på plass, og komsen kan bæres, ligge i pulken eller henges i et tre.", f: F.gjenstand("komse", { navn: true, b: 210 }) },
    { t: "**Bånd** holder skoene tette, er belter og snører komsen. De veves på en **grind**: annenhver tråd i et hull, og annenhver i en spalte.", f: F.teknikk("grindvev", 1) },
    { t: "**Løft** grinda, så går trådene i hullene opp. Før garnet gjennom åpningen. **Senk** grinda, og før det tilbake. Slik vokser båndet.", f: F.teknikk("grindvev", 2) },
    { t: "Noen mønstre hører til en familie eller et sted. Vi lærer **teknikken** og lager **egne** mønstre. Gákti er klær folk bruker, ikke et kostyme.", f: F.monsterrute(["ohhoohho", "hbbhhbbh", "ohhoohho"], { vev: true }) },
    { t: "Viser du fram duodji, skriver du hvem som har laget det, hvor det er fra, og hvilket samisk språk ordet er på.", f: F.gjenstand("niibi", { navn: true, b: 190 }) },
    { t: "**Nå er det din tur.** Lag et flettet bånd til en nøkkel. Du trenger fire garntråder på 60 cm i to farger og en teipbit. Fest trådene i bordet, og flett over og under. Tegn gjerne ditt eget mønster på ruteark først. Det tar en skoletime. Båndet virker når det er like bredt hele veien og tåler at du drar i det.", f: F.teknikk("flette4", 3) }
  ],
  oppgave: velg({
    1: [spm(SAM4_Q), spm(SAM4_Q), sant(SAM4_S), steg(SAM4_STEG), sort("Hard eller myk duodji?", ["Hard: tre og horn", "Myk: skinn og ull"], SAM4_T, 4, "Hvordan hadde det kjentes i hånda?"), samBand],
    2: [spm(SAM4_Q), spm(SAM4_Q), sant(SAM4_S), steg(SAM4_STEG), sort("Hard eller myk duodji?", ["Hard: tre og horn", "Myk: skinn og ull"], SAM4_T, 6, "Hvordan hadde det kjentes i hånda?"), samBand, parO("Hva heter det på nordsamisk?", [["@ g:guksi", "guksi"], ["@ g:niibi", "niibi"], ["@ g:band", "boagán"], ["@ g:nahppi", "náhppi"], ["@ g:komse", "gietkka"]], 4, "Du kan noen av ordene. Ta dem først.", 110)],
    3: [spm(SAM4_Q), spm(SAM4_Q), sant(SAM4_S), steg(SAM4_STEG), samBand, samRegn, parO("Hva brukes tingen til?", [["@ g:guksi", "å drikke av"], ["@ g:niibi", "å skjære med"], ["@ g:komse", "å bære et lite barn i"], ["@ g:band", "å ha rundt livet"], ["@ g:nahppi", "å ha reinmelk i"], ["@ g:komager", "å gå med på barmark"]], 5, "Se på formen.", 110)],
    4: [spm(SAM4_Q), spm(SAM4_Q), sant(SAM4_S), steg(SAM4_STEG), samBand, samRegn, parO("Samme ord på tre språk. Finn ordet på norsk.", [["guksi · gukse · guksie", "kopp"], ["niibi · nijbbe · nejpie", "kniv"], ["boagán · avve · svætnoe", "belte"], ["čoarvi · tjoarvve · tjåervie", "horn"], ["ullu · hullo · ålloe", "ull"], ["muorra · muorra · moere", "tre"]], 4, "Ordene står i rekkefølgen nordsamisk, lulesamisk og sørsamisk. Se på det som ligner.")],
    5: [spm(SAM4_Q), spm(SAM4_Q), sant(SAM4_S), samBand, samRegn, steg(SAM4_STEG), feilO([["Klassen lager en utstilling om duodji.", ["Skriv hvem som har laget hver ting.", "Skriv hvilket samisk språk ordene er fra.", "Fortell hva tingen brukes til.", "Spør om lov før dere tar bilder.", "Vis også duodji som er laget i år."]], ["Tiril vever et eget bånd.", ["Tegn et eget mønster på ruteark.", "Tell hvor mange tråder du trenger.", "Tre annenhver i hull og annenhver i spalte.", "Løft og senk grinda etter tur.", "Dra til like hardt hver gang."]]], [["Kall gákti et kostyme på lappen.", "Gákti er klær folk bruker."], ["Skriv at duodji ikke lages lenger.", "Duodji er levende håndverk."], ["Tegn av et familiebånd, og si at det er ditt.", "Lag heller ditt eget mønster."], ["Si at alle samer snakker likt.", "Det finnes flere samiske språk."]], "Er det sant, og er det respektfullt?")]
  }),
  rask: raskO([["Kopp av rirkule", "guksi"], ["Vugge", "komse"], ["Samisk håndverk", "duodji"], ["Den som lager duodji", "duojár"], ["Kniv", "niibi"], ["Belte", "boagán"], ["Vever bånd", "grind"], ["Samisk kofte", "gákti"], ["Kul på bjørka", "rirkule"]])
});

/* ================= NORSK TRADISJON ================= */
const NOR_Q = lesQ(`
1 # Hva kalles blomstermalingen på denne kista? # rosemaling # vannmaling|sminke|tatovering # Rosemaling var vanlig på kister, skap og boller på 1700- og 1800-tallet. # Ordet har navnet på en blomst i seg. # w:rosekiste
1 # Hva er en fele, en bolle og en kiste ofte pyntet med i gamle norske hus? # maling og utskjæring # glitter og teip|klistremerker|lysende lamper # Folk malte og skar mønstre i ting de brukte hver dag. # Hva fantes for 200 år siden?
1 # Hvilket mønster er rosemaling? # @ o:rosemaling # @ o:selburose|@ o:gresk|@ o:sikksakk # Rosemaling har myke bånd og blomster malt med pensel. # Se etter myke buer.
1 # Hvilket mønster er strikket i votter? # @ o:selburose # @ o:drage|@ o:ranke|@ o:rosemaling # Åttebladrosa er bygget av ruter, og hver rute er én maske. # Se etter små ruter.
1 # Hva ble kister brukt til før? # å oppbevare klær i # å koke mat til gjester i|å sove under|å fiske i # Kista fulgte ofte med når man flyttet hjemmefra. # Det var få skap i husene. # g:kiste
1 # Hva skjærer man karveskurd med? # kniv # saks|sag|strikkepinner # Man skjærer små trekanter ut av treet, så det blir lys og skygge. # Det er noe med egg. # o:karveskurd
2 # Hvilke strøk er vanligst i rosemaling? # buer som ligner på C og S # rette streker på tvers|bare prikker|små firkanter # Et trykk på penselen gir et bredt strøk, og et lett løft gir en spiss. # Tenk på to bokstaver.
2 # Hva tegner man karveskurd med før man skjærer? # passer og linjal # tusj på frihånd|en mal av en blomst|en fjær # Mønsteret er laget av sirkler og trekanter, og det må være nøyaktig. # Hva trenger du for å tegne en sirkel?
2 # Hvilket redskap lager hullene i karveskurd? # @ v:spikkekniv # @ v:heklenaal|@ v:rasp|@ v:hammer # Kniven føres med begge hender bak eggen, og emnet er spent fast. # Den har en egg.
2 # Hva er dette? # et mangletre til tøy # en lekehest til å ri på|en skje til grøt|en hylle # Tøyet ble rullet på en stokk, og mangletreet ble dratt fram og tilbake over. # Den er lang og flat med et håndtak. # g:mangletre
2 # Hva er spesielt med ei tine? # Lokket klemmes fast. # Den er laget av tykt jern.|Den har hjul under.|Den er strikket. # Tina er en eske av tynt, bøyd tre til mat og småting. # Se hvordan lokket sitter. # g:tine
2 # Hva ble tråden spunnet på? # @ g:rokk # @ g:tine|@ g:primstav|@ g:olbolle # Rokken snurrer fibrene til garn når du tråkker på pedalen. # Den har et hjul.
3 # Hvorfor er ølboller ofte store og vakkert malt? # De ble brukt i fester. # De skulle henge i taket.|De ble brukt av små barn.|De var til å vaske klær i. # Bollen gikk fra hånd til hånd. Noen har skrift som ønsker velkommen. # Når bruker du det fineste du har? # g:olbolle
3 # Hvilke deler av landet er særlig kjent for rosemaling? # Telemark og Hallingdal # Finnmark og Svalbard|Lofoten og Vesterålen|bare Oslo # Også Numedal og Setesdal har mye rosemaling. Hvert sted har sin måte å male på. # Det er dalstrøk i Sør-Norge.
3 # Hvor stammer de store, krøllete bladene i norsk treskjæring fra? # planten akantus # en palme fra Svalbard|løvetann fra Lofoten|tang fra Nordsjøen # Mønsteret kom til Norge med kirkekunst rundt 1700. Folk gjorde det til sitt eget. # Planten vokser der det er varmt. # o:akantus
3 # Hva er en primstav? # en gammel kalender av tre # en måte å måle høyde på|en stokk til å gå med|en fløyte # Den ene siden er for vinteren og den andre for sommeren. Hver viktig dag har sitt tegn. # Du leser dager på den. # g:primstav
3 # Hvorfor er ruteåkler laget av rette kanter og trapper? # Trådene går rett opp og bortover. # Runde former var forbudt av kongen.|Det var for lite farge.|De skulle ligne på kart. # I rutevev følger fargen trådene, så skrå linjer blir til små trapper. # Hvilken vei går trådene? # w:rutevev
3 # Den som malte kista på bildet, brukte mørk bunnfarge. Hvorfor virker det godt? # Lyse strøk synes godt på mørkt. # Mørk farge er lettere å løfte.|Mørke kister blir varmere.|Da trenger man ingen pensel. # Kontrasten gjør at mønsteret trer fram. # Hva synes best på en svart tavle? # w:rosekiste
4 # Rosemaling er ofte lik på begge sider. Hva heter det? # symmetri # overlapping|skygge|utsnitt # Tenk deg en strek midt på. Den ene siden er speilet av den andre. # Som en sommerfugl.
4 # Hva er rekkefølgen når man rosemaler? # store former først, så detaljer # små prikker først, så bunnfarge|detaljer først, så store former|alt på én gang # De store buene holder mønsteret sammen. Detaljer, prikker og tynne streker kommer til slutt. # Hva må være på plass først?
4 # Hvorfor velger mange lind eller osp til karveskurd? # Veden er myk og jevn. # Veden er hard som stein.|Veden er fri for farge.|Veden lukter av roser. # Da følger kniven streken og ikke årene i treet. # Er det lett å skjære i hardt tre?
4 # Hvorfor finner vi åttebladrosa i mange land? # Mønstre reiser med folk og ting. # Den ble sendt i posten av kongen.|Alle vevde det samme samme dag.|Den vokser vilt overalt. # Selbuvotter gjorde rosa kjent i Norge, men stjernen er mye eldre og brukt mange steder. # Hvordan kan en god idé komme fra ett land til et annet? # o:selburose
4 # Hva er stammen i en ranke? # linja som bladene vokser fra # den største blomsten i mønsteret|rammen rundt|den mørkeste fargen # Tegn stammen først, så vet du hvor bladene skal sitte. # Den går gjennom hele mønsteret. # o:ranke
4 # En kiste har årstallet 1796 malt på. Hvor gammel var den i 1996? # 200 år # 100 år|96 år|300 år # Fra 1796 til 1996 er det 200 år. # Regn 1996 − 1796.
5 # Hvordan kan du lage noe nytt med gammel tradisjon? # bruke teknikken på et motiv fra i dag # tegne av en gammel kiste nøyaktig|bruke en maskin til alt|la være å fortelle hvor ideen er fra # Tradisjoner lever når noen lærer dem og gjør noe eget. # Hva kan være gammelt, og hva kan være ditt?
5 # Hvorfor ser samme mønster ulikt ut i tre og i strikk? # Teknikken styrer formene. # Fargen er alltid ulik.|Tre er mye eldre enn garn.|Strikkere kan ikke tegne. # Kniven lager trekanter, og masker blir små ruter. En penselstrek blir myk. # Hva er lett å lage med kniv, og hva er lett med masker?
5 # Et rom på museet har ei kiste med navnet til ei jente og et årstall. Hva kan vi trygt si? # at det trolig var hennes kiste # at hun malte alle blomstene selv|at hun var rik|at hun likte blått best # Navn og årstall ble ofte malt på gaver. Resten vet vi ikke uten flere spor. # Hva står det, og hva gjetter vi?
5 # Hvorfor er de gamle bruksgjenstandene ofte slitt på håndtaket? # De har vært brukt i mange år. # De ble laget med feil.|Museet har pusset dem.|Fargen var billig. # Slitasje er et spor etter hender. Den forteller at tingen ble brukt. # Hvor tar du i tingen?
5 # En ranke gjentar seg for hver 15 cm. Hvor mange ganger får den plass på en hylle på 90 cm? # 6 # 5|9|15 # 90 : 15 = 6. # Hvor mange ganger går 15 i 90?
5 # Hva må du passe på når du skjærer karveskurd? # at emnet er spent fast og hendene bak eggen # at du holder treet i fanget|at kniven er sløv|at du skjærer fort # Sløv kniv sklir lettere, og fingre foran eggen er farlig. En voksen skal være med. # Hvor er hendene dine?
`);
const NOR_S = lesS(`
1 # Rosemaling ble malt på kister og skap. # Rosemaling ble strikket i votter.
1 # Karveskurd skjæres i tre. # Karveskurd males på stoff.
2 # Ei tine er en eske av tre. # Ei tine er et musikkinstrument.
2 # En primstav er en gammel kalender. # En primstav er et redskap til å slå gress.
3 # Rosemaling har mange buer som ligner på C og S. # Rosemaling er laget av rette ruter.
3 # Akantus er en plante fra Sør-Europa. # Akantus er et norsk tre.
4 # Symmetri betyr at sidene speiler hverandre. # Symmetri betyr at alt har samme farge.
4 # Åttebladrosa finnes i mange land. # Åttebladrosa finnes bare i Norge.
4 # Store former males før detaljer. # Detaljer males før store former.
5 # Slitasje kan fortelle hvordan en ting ble brukt. # Slitasje betyr at tingen er dårlig laget.
5 # Du kan bruke gamle teknikker til nye motiver. # Gamle teknikker kan bare brukes til gamle motiver.
`);
const NOR_T = lesT(`
0 # @ o:karveskurd
0 # @ o:drage
0 # @ o:akantus
0 # @ o:trekantsnitt
1 # @ o:selburose
1 # @ s:strikket
1 # @ g:selbuvott
2 # @ w:rosekiste
2 # @ o:rosemaling
`);
const NOR_STEG = [["karveskurd", "Karveskurd", ["Tegn mønsteret med linjal og passer.", "Stikk spissen ned der trekanten er dypest.", "Skjær fra kantene ned mot midten.", "Lag mange like snitt ved siden av hverandre."]]];
// Halve stjerner, blomster og border: eleven speiler. Åttebladrosa er et felles mønster brukt i mange land
const NORRUTE = [["en åttebladrose", ["..A..A..", "..AAAA..", "AA.AA.AA", ".AA..AA.", ".AA..AA.", "AA.AA.AA", "..AAAA..", "..A..A.."]], ["en tulipan", ["A..AA..A", "AA.AA.AA", "AAAAAAAA", ".AAAAAA.", "...BB...", ".B.BB.B.", ".BBBBBB.", "...BB..."]], ["en trappebord", ["A......A", "AA....AA", "AAA..AAA", "AAAAAAAA", "BBB..BBB", "BB....BB"]], ["en krone", ["A..AA..A", "AA.AA.AA", "AAAAAAAA", "BBBBBBBB", "AAAAAAAA"]], ["to fugler", [".A....A.", "BA....AB", ".AA..AA.", ".AAAAAA.", "..A..A..", "..B..B.."]]];
const norRute = (n, r) => { const [navn, S] = r.av(n < 3 ? NORRUTE.slice(1) : NORRUTE), [A, B] = r.trekk(["r", "b", "g", "o", "s"], 2), hel = S.map(l => l.replace(/A/g, "§").replace(/B/g, B).replace(/§/g, A).replace(/\./g, "h")), start = hel.map((l, y) => n < 4 ? l.slice(0, 4) + "...." : y % 2 ? "...." + l.slice(4) : l.slice(0, 4) + "...."); return { type: "monsterrute", sp: `Halvparten av ${navn} er tegnet. Fyll ut resten, så mønsteret blir symmetrisk.`, start, svar: hel, farger: [...new Set(hel.join(""))], akse: "loddrett", hint: "Brett bildet i tankene langs midtlinja. Hvilken rute treffer hvilken?", losning: "De to sidene speiler hverandre. Slik kunne folk huske store mønstre: de trengte bare å kunne halvparten." }; };
const norRapport = (n, r) => { const l = r.av([5, 6, 8, 10, 12]), k = r.hel(3, 9), hvem = r.av(NAVN), ting = r.av(["en hylle", "en ramme", "ei kiste", "et skap"]); return r.sjanse(.5) ? { type: "tall", sp: `${hvem} maler en ranke som gjentar seg for hver ${l} cm. Kanten på ${ting} er ${l * k} cm. Hvor mange ganger får mønsteret plass?`, svar: k, enhet: "ganger", hint: `Hvor mange ganger går ${l} i ${l * k}?`, losning: `${l * k} : ${l} = ${k}.` } : { type: "tall", sp: `${hvem} skjærer ${tallord(k)} like roser på rad. Hver rose er ${l} cm bred, og de ligger tett inntil hverandre. Hvor lang blir borden?`, svar: k * l, enhet: "cm", hint: "Like bred hver gang.", losning: `${k} · ${l} = ${k * l} cm.` }; };
const norTall = (n, r) => { const l = r.av([["Den rosemalte kista", 1796, "rosekiste"], ["Maleriet av Borgund stavkirke", 1833, "baade_borgund"], ["Billedteppet «Olaf Liljekrans II»", 1894, "olaf_liljekrans"]]), v = r.av([50, 100]), y = Math.ceil(l[1] / 100) * 100 + (r.sjanse(.5) ? 0 : v); return { type: "tall", sp: `${l[0]} er fra ${l[1]}. Hvor mange år hadde det gått i år ${y}?`, fig: VERK(l[2], 220), svar: y - l[1], enhet: "år", hint: `Regn først fram til ${Math.ceil(l[1] / 100) * 100}.`, losning: `${y} − ${l[1]} = ${y - l[1]} år.` }; };
ferdighet({
  id: "kh4-norsk", fag: "kunst", trinn: 4, kap: "Materialer og tradisjon", navn: "Rosemaling, treskjæring og vev", ikon: "🌹", om: "Finn mønstrene i gammelt norsk håndverk, og lag ditt eget.",
  forklar: () => [
    { t: "For 200 år siden var ei kiste både skap og koffert. Mange fikk den malt med blomster, navn og årstall. Det heter **rosemaling**.", f: F.kunstverk("rosekiste", { maks: 320, tittel: true }) },
    { t: "Rosemaling er bygget av myke buer som ligner på bokstavene **C** og **S**. Trykk på penselen gir et bredt strøk. Løfter du, blir det en spiss.", f: F.ornament("rosemaling", { navn: true }) },
    { t: "**Karveskurd** er mønster skåret i tre. Man tegner med passer og linjal og skjærer ut små trekanter. Da blir det lys og skygge i treet.", f: F.ornament("karveskurd", { navn: true }) },
    { t: "Treet er spent fast, og begge hender er **bak eggen**. Karveskurd gjør du sammen med en voksen, og myk ved som lind eller osp er best.", f: F.teknikk("karveskurd", 3) },
    { t: "Teknikken bestemmer formene. Med kniv blir det trekanter. Med strikkepinner blir det ruter. I rutevev følger fargene trådene, så skrå linjer blir **små trapper**.", f: F.kunstverk("rutevev", { maks: 230, tittel: true }) },
    { t: "Mange av mønstrene er **symmetriske**: Den ene siden er speilet av den andre. Da trenger du bare å finne på halvparten.", f: F.monsterrute(["rhhrrhhr", "rrhrrhrr", "hrrhhrrh", "rhhrrhhr"], { akse: "loddrett" }) },
    { t: "Mønstre reiser. Akantusbladene kom fra Sør-Europa, og åttebladrosa finnes i mange land. Folk her brukte dem på sin egen måte, og det kan du også.", f: F.ornament("akantus", { navn: true }) },
    { t: "**Nå er det din tur.** Lag en ranke til et bokmerke. Du trenger tykt papir på 5 x 18 cm, blyant, en rund pensel og to farger. Tegn en bølget linje, og mal ett C-strøk i hver bue. Legg på prikker til slutt. Det tar en skoletime. Ranken virker når alle strøkene vokser ut fra den samme linja, og mønsteret gjentar seg minst tre ganger.", f: F.ornament("ranke") }
  ],
  oppgave: velg({
    1: [spm(NOR_Q), spm(NOR_Q), sant(NOR_S), norRute, steg([NOR_STEG[0]]), sort("Hvordan er mønsteret laget?", ["Skåret i tre", "Strikket"], NOR_T.filter(x => x[1] < 2), 4, "Se etter treverk eller masker.", 100)],
    2: [spm(NOR_Q), spm(NOR_Q), sant(NOR_S), norRute, steg([NOR_STEG[0]]), sort("Hvordan er mønsteret laget?", ["Skåret i tre", "Strikket", "Malt"], NOR_T, 5, "Se etter treverk, masker eller penselstrøk.", 100)],
    3: [spm(NOR_Q), spm(NOR_Q), sant(NOR_S), norRute, norRapport, steg([NOR_STEG[0]]), parO("Hva ble tingen brukt til?", [["@ g:tine", "å ha mat i"], ["@ g:rokk", "å spinne garn"], ["@ g:mangletre", "å glatte tøy"], ["@ g:primstav", "å holde styr på dagene"], ["@ g:olbolle", "å drikke av i fest"], ["@ g:tvare", "å røre i gryta"], ["@ g:neverkont", "å bære på ryggen"]], 4, "Se på formen. Hvordan ville du holdt den?", 110)],
    4: [spm(NOR_Q), spm(NOR_Q), sant(NOR_S), norRute, norRapport, norTall, steg([NOR_STEG[0]])],
    5: [spm(NOR_Q), spm(NOR_Q), sant(NOR_S), norRute, norRapport, norTall, tegnO([[5, "Tegn en egen ranke med **C**- og **S**-buer. Begynn med den bølgete stammen.", ["Den har én bølget stamme fra den ene siden til den andre.", "Buene eller bladene vokser ut fra stammen.", "Mønsteret gjentar seg minst tre ganger."], "En ranke holder sammen fordi alt vokser ut fra den samme linja. Se etter om buene dine gjør det.", { format: "liggende", farger: ["svart", "rød", "blå", "grønn"], hint: "Tegn bølgen lett først." }]])]
  }),
  rask: raskO([["Malte blomster på kister", "rosemaling"], ["Trekanter skåret i tre", "karveskurd"], ["Gammel kalender", "primstav"], ["Eske av bøyd tre", "tine"], ["Spinner garn", "rokk"], ["Glatter tøy", "mangletre"], ["Åtte blader i votter", "selburose"], ["Lik på begge sider", "symmetri"], ["Bølget linje med blader", "ranke"]])
});
}
