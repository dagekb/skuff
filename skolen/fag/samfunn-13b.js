/* Historie VG3, del 2: verdenskrigene, ideologiene, tiden etter 1945 og bruken av historie. */
{
/* ---------- Hjelpere (de samme står i samfunn-13.js og samfunn-13b.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring                    A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring                          M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }        L  { g, tittel, tekst, q: linjer som i Q }: tekster med flere spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]                                     fri  { g, l: [oppgaver] }
   Kildene er laget for oppgavene når det står «Tenkt kilde». Da er innholdet typisk for tiden, men ikke et sitat. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må ha kommet først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av alternativene.", merk: "Les alt før du trykker.", tekst: "Begrepet er forklart i innledningen til temaet.", tall: "Tenk på hva som skjedde rett før og rett etter." };
const enQ = (r, x) => { const [, sp, svar, feil, los, hint, fig] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || HINT[fl ? "flervalg" : "valg"], losning: los, ...(fig ? { fig: FIG[fig]() } : {}) }; };
const hist = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), H = rader(o.H).map(h => [+h[0], h[1], h[2]]), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask);
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const lag = {
    q: (r, n) => enQ(r, r.av(paa(Q, n))),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv fagbegrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${x[0]}: ${pkt(stor(x[2]))}`).join("\n"), x = r.av(H), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; };
      if (k < .35 || n === 5 && k < .6) { const l = ulikt(H).slice(0, n < 3 ? 4 : 5).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i kronologisk rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)];
      if (k < .68 || n === 5) return { type: "valg", sp: "Hvilken hendelse hører til spørsmålstegnet på tidslinjen?", fig: F.tidslinje(l.map((y, i) => [y[0], i ? y[1] : "?", i ? "bla" : "rod"])), svar: x[1], feil: ulikt(H.filter(y => !l.includes(y) && y[0] !== x[0])).slice(0, 3).map(y => y[1]), hint: "Se på årstallet, og på hva som skjedde rett før og rett etter.", losning: vis(l) };
      if (n > 2) return { type: "tall", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: x[0], aar: true, tol: n === 3 ? 2 : 1, losning: `${pkt(stor(x[2]))} Det var i ${x[0]}. ${n === 3 ? "To år" : "Ett år"} feil godtas her.` };
      return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde i ${x[0]}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), losning: vis(l) } : { type: "valg", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: String(x[0]), feil: l.slice(1).map(y => String(y[0])), losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0]}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(t[2])}`.replace(/([.!?»])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    },
    l: (r, n) => { const x = r.av(o.L.filter(t => t.g.includes(n))); return { passasje: { tittel: x.tittel, tekst: x.tekst, fig: x.fig && x.fig() }, deler: rader("0 # " + x.q.trim().split("\n").join("\n0 # ")).map(q => enQ(r, q)) }; },
    f: (r, n) => ({ type: "fri", ...r.av(o.fri.l) })
  };
  const lager = n => [[6, "q", paa(Q, n)], [1.3, "p", nar(P, n)], [n < 3 ? 1.8 : .9, "b", B], [n > 3 ? .8 : 1.4, "h", H], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [1.2, "m", paa(M, n)], [1.5, "s", S.filter(s => s.g.includes(n))], [1.2, "l", (o.L || []).filter(t => t.g.includes(n))], [.7, "f", o.fri && o.fri.g.includes(n) ? [1] : []]].filter(x => x[2].length).map(x => [x[0], lag[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, H: _h, R: _r, A: _a, Y: _y, M: _m, S: _s, L: _l, X: _x, fri: _f, rask: _k, ...f } = o;
  ferdighet({ fag: "samfunn", trinn: 13, kap: "Historie VG3", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), TENKT = "Tenkt kilde: ";
// To framstillinger under hverandre, til å sammenligne
const toKilder = (a, b) => `<div style="display:grid;gap:10px">${a}${b}</div>`;
// Trykk på ett av stedene på kartet: liste = [[sted, spørsmål, forklaring], …], pk = stedene (navn i STEDENE eller [navn, bredde, lengde])
const stedK = (kart, pk, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: pk.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp, losning: los, hint: "Tenk på hvor i landet eller verden stedet ligger, og hva som er rundt.", ...mer }; };
// Trykk på landet: liste = [[landkode, spørsmål, forklaring], …]
const landK = (kart, liste, mer = {}) => r => { const [svar, sp, los] = r.av(liste); return { type: "kart", kart, svar, sp: sp + " Trykk på landet slik det ligger i dag.", losning: los, hint: "Kartet viser dagens grenser. Tenk på hvilke land som er naboer.", ...mer }; };

/* ============================== FØRSTE VERDENSKRIG ============================== */
FIG.v_tap = () => F.soyler([["Tyskland", 2], ["Russland", 1.8], ["Frankrike", 1.4], ["Østerr.-Ung.", 1.1], ["Britene", 0.9]], { enhet: "millioner", b: 420 });
FIG.v_par = () => kilde("De allierte regjeringene slår fast, og Tyskland godtar, at Tyskland og landets allierte har ansvaret for alle tap og skader som følge av krigen.", "Gjengitt med våre ord", "Versaillestraktaten, artikkel 231", "28. juni 1919");
FIG.v_soldat = () => kilde("Hjemme ropte de hurra da vi dro. Nå har vi ligget i den samme leiren i fire måneder. Jeg hater ikke dem på den andre siden. De fryser like mye som vi gjør.", "brev", TENKT + "soldat ved Vestfronten", "januar 1915");
FIG.v_julikrise = () => F.flyt(["28. juni: skuddene i Sarajevo", "23. juli: ultimatum til Serbia", "28. juli: Østerrike-Ungarn går til krig", "1. august: Tyskland mot Russland", "4. august: Storbritannia med"], { farger: ["graa", "gul", "oransje", "rod", "rod"] });
hist({
  id: "sf13-krig1", navn: "Første verdenskrig", ikon: "1914", om: "Hvorfor et attentat ble verdenskrig, og hvorfor freden ble så skjør.",
  forklar: () => [
    { t: "28. juni 1914 ble den østerriksk-ungarske tronfølgeren drept i Sarajevo av en ung bosnisk serber. Fem uker senere var Europas stormakter i krig. Attentatet var den **utløsende** årsaken. Spørsmålet historikere har arbeidet med i over hundre år, er hvorfor det kunne få slike følger.", f: FIG.v_julikrise() },
    { t: "**Langsiktige årsaker** pekes ofte ut slik: *allianser* som delte Europa i to, *opprustning* og militære planer som krevde raske avgjørelser, *imperialisme* og rivalisering om makt, og *nasjonalisme*, særlig på Balkan.", f: F.tabell([["Trippelalliansen", "Trippelententen"], ["Tyskland", "Frankrike"], ["Østerrike-Ungarn", "Russland"], ["Italia (byttet side i 1915)", "Storbritannia"]]) },
    { t: "Mange ventet en kort krig. I stedet kom **skyttergravskrig** og **total krig**, der hele samfunnet ble satt inn: fabrikker, matforsyning og propaganda. Soldater og arbeidere fra koloniene ble også sendt til frontene. Rundt ni til ti millioner soldater og mange millioner sivile døde.", f: FIG.v_tap() },
    { t: "I 1917 gikk **USA** med, og **revolusjon** tok Russland ut av krigen. 11. november 1918 kom våpenhvilen. Fire keiserriker falt: det tyske, det østerriksk-ungarske, det russiske og det osmanske. Norge var nøytralt, men mistet rundt 2000 sjøfolk og opplevde dyrtid og matmangel.", f: F.tidslinje([[1914, "Krigen begynner"], [1916, "Somme og Verdun"], [1917, "USA med, revolusjon i Russland"], [1918, "Våpenhvile"], [1919, "Versailles"]]) },
    { t: "**Versaillesfreden** la ansvaret på Tyskland og påla landet å betale, avstå land og ruste ned. Mange tyskere opplevde den som urettferdig. Samtidig ble **Folkeforbundet** opprettet for å hindre nye kriger, men USA ble aldri medlem.", f: FIG.v_par() },
    { t: "**Hvem hadde skylden?** Fritz Fischer mente i 1961 at Tysklands ledere bevisst tok sjansen på krig. Christopher Clark beskrev i 2012 lederne som «søvngjengere», der mange land bidro. Begge bygger på kilder, men stiller ulike spørsmål: *hvorfor* og *hvordan*." }
  ],
  H: `1882 # Trippelalliansen # Tyskland, Østerrike-Ungarn og Italia lovet hverandre støtte
1907 # Trippelententen # Frankrike, Russland og Storbritannia sto nå sammen
1914 # Skuddene i Sarajevo # den østerriksk-ungarske tronfølgeren ble drept
1917 # Revolusjon i Russland # bolsjevikene tok makten og trakk landet ut av krigen
1918 # Våpenhvilen # kampene på Vestfronten tok slutt 11. november
1919 # Versaillesfreden # fredsavtalen med Tyskland ble undertegnet
1920 # Folkeforbundet # en organisasjon for å bevare freden begynte arbeidet`,
  B: `1 # våpenhvile # avtale om å stanse kampene, før en endelig fred er på plass # våpenhvilen|våpenstillstand
1 # nøytral # som ikke tar parti i en krig # nøytralitet
2 # ultimatum # et siste krav som må oppfylles, ellers følger straks alvorlige handlinger # ultimatumet
2 # total krig # krig der hele samfunnet og økonomien settes inn # =
2 # mobilisering # å kalle inn soldater og gjøre hæren klar til krig # mobiliseringen
3 # krigserstatning # penger eller varer den tapende parten må betale # krigserstatninger|krigserstatningen
3 # Folkeforbundet # organisasjonen fra 1920 som skulle hindre krig gjennom samarbeid # folkeforbund
4 # maktbalanse # tanken om at fred sikres når ingen stat blir sterk nok til å dominere # maktbalansen
4 # revansjisme # ønsket om å ta tilbake land eller ære etter et nederlag # revansjismen`,
  Q: `1 # Hvilken hendelse utløste krisen sommeren 1914? # Attentatet i Sarajevo # Revolusjonen i Russland ~ Den kom i 1917.|Freden i Versailles ~ Den kom etter krigen.|Synkingen av Titanic # Tronfølgeren Franz Ferdinand og kona hans, Sophie, ble drept 28. juni 1914.
1 # Når ble det våpenhvile på Vestfronten? # 11. november 1918 # 28. juni 1914|8. mai 1945 ~ Det var slutten på andre verdenskrig i Europa.|1. september 1939 # Fredsavtalen med Tyskland kom først i juni 1919.
1 # Hvilken stilling hadde Norge i første verdenskrig? # Nøytralt land # Alliert med Tyskland|Okkupert av Storbritannia|Del av Trippelententen # Norge var nøytralt, men den store handelsflåten seilte mye for britene. Derfor kalles landet noen ganger «den nøytrale allierte».
1 # Hva kalles fredsavtalen med Tyskland fra 1919? # Versaillestraktaten # Mossekonvensjonen|Romatraktaten|Daytonavtalen # Den ble undertegnet i speilsalen på slottet Versailles utenfor Paris.
2 # Hva mener vi med total krig? # Hele samfunnet settes inn i krigen # Alle land i verden deltar i krigen|Krigen varer til alle soldater er døde|Ingen regler gjelder for noen av partene # Fabrikker, kvinners arbeid, matrasjonering og propaganda ble en del av krigføringen.
2 # Hvorfor gikk Storbritannia inn i krigen 4. august 1914? # Tyskland hadde gått inn i det nøytrale Belgia # Serbia hadde bedt om britiske kolonier|Russland hadde angrepet britiske skip|Frankrike hadde overgitt seg til Tyskland # Storbritannia hadde lovet å verne Belgias nøytralitet. I tillegg fryktet landet et Tyskland som dominerte fastlandet.
2 # Se på diagrammet over falne soldater. Hva er riktig? # Begge sider hadde svært store tap # Bare taperne mistet mange soldater|Storbritannia hadde de største tapene|Russland hadde færre falne enn britene # Tallene er avrundet, og kildene varierer. Hvert tall står for mennesker med familie og venner. # Finn land fra begge alliansene. # v_tap
2 # Hvilke keiserriker falt sammen etter krigen? # Det tyske, det østerriksk-ungarske, det russiske og det osmanske # Det britiske, det franske, det belgiske og det italienske|Det japanske, det kinesiske, det tyske og det britiske|Det svenske, det danske, det tyske og det russiske # Nye stater som Tsjekkoslovakia og Jugoslavia kom på kartet, og Polen ble gjenopprettet.
3 # Se på flytskjemaet fra juli 1914. Hvilken forklaring støtter det best? # En lokal konflikt ble trappet opp trinn for trinn # Alle landene hadde planlagt krig samme dag|Storbritannia startet krigen mot Serbia|Attentatet førte til krig samme kveld # Mellom hvert trinn fantes det valg. Derfor er forhandlinger som mislyktes, en viktig del av historien. # Hvor lang tid går det mellom leddene? # v_julikrise
3 # Hvorfor gjorde militære planer krisen farligere? # De krevde at man slo til først # De var hemmelige også for generalene|De bygde på at krigen skulle vare i mange år|De forbød lederne å forhandle # Tysklands plan bygde på å slå Frankrike raskt før Russland var klar. Å vente virket som å tape.
3 # Les soldatens brev. Hva kan kilden brukes som eksempel på? # At synet på krigen endret seg ved fronten # At alle soldater nektet å følge ordre|At krigen var kort og ærefull|At fienden var bedre utstyrt # Ett brev viser ikke hva alle mente, men det kan vise at begeistring og hat ikke var selvsagt. # Sammenlign «hjemme» og «nå». # v_soldat
3 # Hvorfor ble artikkel 231 så omstridt i Tyskland? # Den gjorde landet ansvarlig for hele krigen # Den ga Tyskland nye kolonier i Afrika|Den opphevet det tyske språket i skolen|Den tvang Tyskland inn i Folkeforbundet # Artikkelen var det juridiske grunnlaget for erstatningskravene. Mange tyskere leste den som en moralsk dom. # Hva må Tyskland godta? # v_par
34 # Hva er forskjellen på en årsak og en skyldig? # Årsak forklarer, skyld fordeler ansvar # Årsak gjelder land, skyld gjelder penger|Årsak er en mening, skyld er alltid et faktum|De to ordene betyr det samme i historiefaget # Allianser kan være en årsak uten at noen kan straffes for dem. Skyld krever at noen hadde et valg og burde valgt annerledes.
4 # Fritz Fischer skrev i Vest-Tyskland i 1961. Hvorfor vakte tesen hans så sterke reaksjoner? # Den kunne kobles til ansvaret for neste krig # Den frikjente Tyskland for alt ansvar|Den bygde bare på britiske aviser|Den hevdet at Serbia var uskyldig i alt # Mange ville se nazismen som et unntak i tysk historie. Fischer antydet en lengre linje. Fortolkninger av fortiden henger sammen med tiden de skrives i.
4 # Hvilken sammenheng er det mellom Versaillesfreden og andre verdenskrig? # Den ble utnyttet av dem som ville ha revansj # Den gjorde en ny krig helt uunngåelig|Den ga Tyskland en mye større hær|Den hadde ingen betydning etter 1920 # Freden var en viktig forutsetning, men også depresjonen, ideologier og valg i 1930-årene spilte inn. «Uunngåelig» er sjelden et godt ord i historie.
4 # Hvorfor ble Folkeforbundet svakt? # Stormakter sto utenfor, og det manglet maktmidler # Det hadde en stor hær som ingen turte å bruke|Det ble bare opprettet for å dele ut krigserstatning|Det var forbudt å snakke om krig der # USA ble aldri med, og vedtak krevde i praksis enighet. Erfaringen formet FN i 1945.
45 # President Wilson snakket om folkenes selvbestemmelse. Hvorfor ble mange i koloniene skuffet i 1919? # Prinsippet ble mest brukt i Europa # Prinsippet gjaldt bare for USA|Koloniene fikk selvstendighet for tidlig|De hadde ikke deltatt i krigen # Tyske og osmanske områder ble fordelt som mandater til seierherrene. Skuffelsen styrket antikoloniale bevegelser, blant annet i India, Egypt og Kina.
5 # En kommentator skriver om en ny krise: «Dette er som 1914.» Hva bør du undersøke først? # Hvilke likheter og forskjeller som er vesentlige # Om datoene i de to krisene er helt like|Om kommentatoren har skrevet historiebøker|Om noen av lederne har samme navn # Analogier kan åpne øynene for opptrapping og misforståelser, men atomvåpen, FN og direkte kontakt mellom ledere gjør situasjonen annerledes. # Når er en sammenligning nyttig?
5 # Clark kaller lederne i 1914 «søvngjengere». Hva er en god innvending mot bildet? # Det kan skjule at noen tok valg med åpne øyne # Det sier at alle ledere sov dårlig i 1914|Det bygger på at krigen aldri fant sted|Det legger hele skylden på ett land # En metafor framhever noe og skjuler noe annet. Her blir tilfeldigheter tydelige, men ansvar kan bli uklart.`,
  P: `1 # Norge var nøytralt i første verdenskrig. # Norge var okkupert i første verdenskrig.
1 # Krigen begynte i 1914 og endte i 1918. # Krigen begynte i 1939 og endte i 1945.
2 # USA gikk inn i krigen i 1917. # USA var med fra den første dagen i 1914.
2 # Soldater fra koloniene kjempet i Europa. # Bare europeere deltok i kampene.
3 # Våpenhvilen kom før fredsavtalen. # Fredsavtalen ble undertegnet før kampene stanset.
3 # Attentatet i Sarajevo var den utløsende årsaken, ikke den eneste. # Attentatet i Sarajevo er en fullgod forklaring på hele krigen.
4 # Historikere vurderer fortsatt ansvaret for krigen ulikt. # Alle historikere har alltid vært enige om hvem som hadde ansvaret.
5 # Versaillesfreden var én av flere forutsetninger for andre verdenskrig. # Versaillesfreden gjorde det umulig å unngå andre verdenskrig.`,
  R: `23 # Sett hendelsene fra 1914 til 1919 i rekkefølge. # Tronfølgeren blir drept i Sarajevo|Østerrike-Ungarn erklærer Serbia krig|Tyske styrker går inn i Belgia|USA går inn i krigen|Våpenhvilen trer i kraft|Versaillestraktaten undertegnes # 28. juni, 28. juli og 4. august 1914, april 1917, 11. november 1918 og 28. juni 1919.`,
  A: `23 # Koble årsaken til eksempelet. # Allianser = Frankrike hadde lovet Russland støtte|Opprustning = Tyskland og Storbritannia bygde slagskip om kapp|Imperialisme = Stormakter kranglet om Marokko|Nasjonalisme = Serbere i Bosnia ville bort fra Østerrike-Ungarn|Militære planer = Tyskland måtte slå raskt i vest`,
  Y: `34 # Allianser og opprustning var [langsiktige|utløsende|tilfeldige] årsaker. Attentatet var den [utløsende|langsiktige|eneste] årsaken. Mellom de to lå valgene lederne tok i [juli 1914|november 1918|juni 1919]. # Strukturer gjør noe mulig, men aktører tar beslutningene.`,
  M: `345 # Tenkt utdrag fra to historikere. Trykk på setningene som handler om ansvar, ikke bare om hva som skjedde. # Østerrike-Ungarn sendte et ultimatum 23. juli.|*Tysklands ledere burde ha holdt sin allierte tilbake.|Russland begynte å mobilisere 30. juli.|*Også i St. Petersburg valgte man bort en vei ut av krisen.|Serbia godtok de fleste av kravene. # «Burde» og «valgte bort» fordeler ansvar. De andre setningene er fakta begge historikerne kan være enige om.`,
  S: [
    { g: "1234", sp: "Hva slags årsak til krigen er dette?", sp1: "Hva slags årsak er dette?", k: ["Langsiktig", "Utløsende"], t: `0 # Rivalisering mellom stormaktene om kolonier
0 # Alliansene mellom stormaktene
1 # Attentatet i Sarajevo
0 # Nasjonalismen på Balkan
1 # Ultimatumet til Serbia
0 # Kappløpet om å bygge krigsskip
1 # Den russiske mobiliseringen sommeren 1914
0 # Tysk frykt for å bli omringet
1 # Tyske styrker går inn i Belgia` },
    { g: "345", sp: "Hvilken fortolkning av krigsutbruddet støtter dette?", sp1: "Hvilken fortolkning støtter dette?", k: ["Tyskland hadde hovedansvaret", "Ansvaret var delt"], hint: "Tenk på Fischer og Clark.", t: `0 # Tyske ledere ga Østerrike-Ungarn full støtte tidlig i juli.
1 # Russland mobiliserte før alle forhandlinger var prøvd.
0 # Tyske ledere hadde diskutert om krig burde komme før Russland ble sterkere.
1 # Franske ledere lovet Russland støtte uten forbehold.
1 # Ingen av hovedstedene forsto hvordan de andre tenkte.
0 # Tyske planer krevde angrep gjennom et nøytralt land.
1 # Serbiske offiserer hadde hjulpet attentatmennene.` }
  ],
  X: [["123", 1.1, stedK("europa", ["Sarajevo", "Paris", "Berlin", "Stockholm", "Lisboa", "Moskva"], [["Sarajevo", "Trykk på byen der tronfølgeren ble drept 28. juni 1914.", "Sarajevo er i dag hovedstaden i Bosnia-Hercegovina."], ["Paris", "Trykk på byen som ligger like ved slottet der fredsavtalen med Tyskland ble undertegnet.", "Versailles ligger rett utenfor Paris."], ["Berlin", "Trykk på hovedstaden i landet som måtte ta på seg ansvaret i artikkel 231.", "Tyskland måtte godta artikkelen i 1919."], ["Moskva", "Trykk på byen som ble hovedstad i Sovjet-Russland etter revolusjonen.", "Bolsjevikene flyttet hovedstaden fra Petrograd, dagens St. Petersburg, til Moskva i 1918."]])]]
});

/* ============================== IDEOLOGIENE ============================== */
FIG.g_valg = () => F.soyler([["1928", 3], ["1930", 18], ["Juli 1932", 37], ["Nov. 1932", 33], ["1933", 44]], { enhet: "%", b: 420 });
FIG.g_tab = () => F.tabell([["Ideologi", "Kjerne", "Viktigst"], ["Liberalisme", "Frihet og rettigheter", "Individet"], ["Konservatisme", "Gradvis endring, tradisjon", "Familie og institusjoner"], ["Sosialisme", "Likhet og felles eie", "Klassen"], ["Fascisme", "Lydighet og enhet", "Nasjonen og føreren"], ["Nazisme", "Rasetenkning og føreren", "«Rasen»"]]);
FIG.g_plakat = () => kilde("Ett folk. Én vilje. Den som tviler, hjelper fienden.", "plakat", TENKT + "plakat fra en diktaturstat", "1930-årene");
FIG.g_ukr = () => kilde("De tok kornet fra låven, og så tok de såkornet også. På møtet sa de at vi gjemte mat for folket. Vi hadde ingenting igjen å gjemme.", "intervju", TENKT + "bonde fra Ukraina, fortalt til barnebarnet", "om vinteren 1932–33");
FIG.g_flyt = () => F.flyt(["Krise og frykt", "Løfte om enkle svar", "Noen får skylden", "Rettigheter fjernes «midlertidig»", "Ingen kan si imot"], { farger: ["graa", "gul", "oransje", "rod", "brun"] });
hist({
  id: "sf13-ideologi", navn: "Ideologier og diktatur", ikon: "🏛️", om: "Hvordan ideer kan gi frihet, og hvordan de har rettferdiggjort terror.",
  forklar: () => [
    { t: "En **ideologi** er et sett av ideer om hvordan samfunnet er, og hvordan det burde være. På 1800-tallet vokste **liberalisme**, **konservatisme** og **sosialisme** fram som svar på revolusjon og industri. Etter første verdenskrig kom **fascisme** og **nazisme**.", f: FIG.g_tab() },
    { t: "De demokratiske variantene av liberalisme, konservatisme og sosialisme godtar at folk er uenige, og at makt kan skiftes ut ved valg. **Totalitære** ideologier gjør ikke det. De hevder å kjenne den eneste sanne veien, og vil kontrollere både stat, kultur og tanker." },
    { t: "**Sovjetunionen** bygde på marxismens mål om et klasseløst samfunn. Under **Stalin** førte tvangskollektivisering og harde kornkrav til hungersnød i 1932–33. I Ukraina døde flere millioner, og Kasakhstan ble også hardt rammet. Millioner ble sendt til leirer, og under terroren i 1937–38 ble hundretusener henrettet.", f: FIG.g_ukr() },
    { t: "I **Tyskland** vokste nazistpartiet fra 3 til 37 prosent av stemmene på fire år, midt i arbeidsløshet og politisk krise. I januar 1933 ble Hitler utnevnt til kansler. På få måneder ble opposisjonen fengslet, partiene forbudt og rettsstaten opphevet. Rasismen var ikke et påheng, men selve kjernen i ideologien.", f: FIG.g_valg() },
    { t: "Hva har diktaturene felles, selv om målene var ulike? Ettpartistat, hemmelig politi, propaganda og et **fiendebilde**. Når noen mennesker beskrives som et hinder for framtiden, blir vold mot dem lettere å rettferdiggjøre.", f: FIG.g_flyt() },
    { t: "**Pass på:** Å sammenligne er ikke å si at alt er likt. Spør: Hvem ble gjort til fiende, og hvorfor? Hvilke midler ble brukt? Hvilken del av ideologien ble brukt til å forsvare det? Og hvem sa imot?" }
  ],
  H: `1848 # Det kommunistiske manifest # Marx og Engels ga ut skriftet som oppfordret arbeiderne til å gå sammen
1917 # Oktoberrevolusjonen # bolsjevikene tok makten i Russland
1922 # Marsjen mot Roma # Mussolini ble statsminister i Italia
1929 # Krakket i New York # børsen falt, og en verdensomfattende økonomisk krise begynte
1933 # Hitler får makten # nazistene avskaffet demokratiet i Tyskland på få måneder
1937 # Den store terroren # sovjetiske myndigheter arresterte og henrettet hundretusener
1958 # Det store spranget # Maos politikk i Kina førte til en av historiens verste hungersnøder`,
  B: `1 # ideologi # sett av ideer om hvordan samfunnet er og bør være # ideologien|ideologier
1 # diktatur # styre der én person eller gruppe har all makt og ikke kan stemmes ut # diktaturet
2 # propaganda # ensidig påvirkning som skal få folk til å tenke som avsenderen vil # propagandaen
2 # fascisme # ideologi som setter nasjonen og føreren over enkeltmennesket # fascismen
2 # nazisme # tysk ideologi bygd på rasisme, antisemittisme og lydighet til føreren # nazismen|nasjonalsosialisme
3 # totalitær # som vil kontrollere alle sider av samfunnet, også hva folk tenker # totalitært|totalitarisme
3 # kollektivisering # at staten slår sammen gårdene til fellesbruk, ofte med tvang # tvangskollektivisering|kollektiviseringen
3 # ensretting # å tvinge alle organisasjoner, medier og skoler inn under samme parti # ensrettingen|gleichschaltung
4 # autoritær # styre med sterk leder og lite opposisjon, men uten å kontrollere alle deler av livet # autoritært`,
  Q: `1 # Hvilken ideologi setter enkeltmenneskets frihet høyest? # Liberalismen # Fascismen|Nazismen|Kommunismen # Liberalismen vokste ut av opplysningstiden og legger vekt på rettigheter, rettsstat og begrenset statsmakt.
1 # Hvem ledet Sovjetunionen under terroren i 1937–38? # Josef Stalin # Benito Mussolini ~ Han styrte Italia.|Vladimir Lenin ~ Han døde i 1924.|Mao Zedong ~ Han styrte Kina fra 1949. # Stalin hadde samlet makten i slutten av 1920-årene og styrte til han døde i 1953.
1 # I hvilket land kom fascistene til makten i 1922? # Italia # Norge|Frankrike|Storbritannia # Mussolini ble statsminister mens tilhengerne hans marsjerte mot Roma.
1 # Hva kjennetegner et diktatur? # Makthaverne kan ikke stemmes ut # Det finnes flere partier på valg|Domstolene er uavhengige|Avisene kan kritisere regjeringen # Noen diktaturer holder valg for syns skyld, men uten at noe reelt alternativ får stille.
2 # Se på diagrammet over nazistpartiets oppslutning ved valg. Hva er riktig? # Partiet fikk aldri over halvparten av stemmene # Partiet hadde flertall alene allerede i 1930|Partiet vokste jevnt ved hvert valg|Partiet hadde 44 prosent før krisen i 1929 # Valget i mars 1933 ble holdt mens motstandere ble truet og fengslet. Selv da nådde partiet ikke 50 prosent. # Finn den høyeste søylen. # g_valg
2 # Hva skiller konservatisme fra fascisme? # Konservatismen godtar institusjoner og valg # Konservatismen vil avskaffe all eiendomsrett|Fascismen vil ha svakere statsmakt|Fascismen bygger på folkesuverenitet # Konservative vil endre varsomt og bevare det som virker. Fascismen ville rive ned demokratiet og dyrket vold og føreren.
2 # Hva var kollektiviseringen i Sovjetunionen? # Gårder ble tvunget inn i fellesbruk # Bønder fikk hver sin private gård|Arbeidere valgte ledelsen på fabrikken|Byer ble delt i små kommuner # Motstand ble slått hardt ned. Sammen med statens krav om korn førte politikken til hungersnød.
2 # Les plakatteksten. Hvilket virkemiddel er tydeligst? # Tvil gjøres til svik # Den viser til forskning|Den lar leseren velge side|Den bruker humor mot føreren # Teksten gjør uenighet farlig. I et demokrati er tvil og kritikk nødvendig. # Hva skjer med den som tviler, ifølge plakaten? # g_plakat
3 # Hvorfor regnes rasismen som kjernen i nazismen? # Den bestemte hvem som hadde rett til å leve i samfunnet # Den ble først innført mot slutten av krigen|Den var hentet fra de liberale grunnlovene|Den gjaldt bare for medlemmer av partiet # Hele politikken, fra lover til krig og folkemord, bygde på forestillingen om «raser» i kamp. Forestillingen er vitenskapelig feil.
3 # Les bondens fortelling. Hva ble bøndene anklaget for? # Å gjemme mat for folket # Å selge gårdene sine til utlandet|Å drive krig mot naboene|Å nekte å gå på skole # Anklagen gjorde ofrene til skyldige. Hungersnøden i Ukraina kalles Holodomor. Historikere er enige om at Stalins politikk førte til massedøden, men uenige om hensikten var å ramme ukrainere som folk. Mange land regner den som folkemord. # Hva sa de på møtet? # g_ukr
3 # Hvorfor var den økonomiske krisen etter 1929 viktig for nazistenes framgang? # Folk mistet tilliten til partiene som styrte # Krisen gjorde Tyskland rikere enn naboene|Krisen førte til at alle valg ble avlyst|Krisen rammet bare nazistenes motstandere # Rundt seks millioner tyskere var registrert arbeidsløse i 1932. Krise alene er ingen full forklaring: USA og Norden hadde også krise, men beholdt demokratiet.
3 # Hvordan ble demokratiet i Tyskland avskaffet i 1933? # Med unntakslover, vold og fullmakter # Ved en folkeavstemning om monarki|Ved et angrep fra Italia|Ved at partiet ble forbudt # Hitler ble utnevnt lovlig, men brukte riksdagsbrannen til å sette rettigheter til side. En fullmaktslov lot regjeringen gi lover alene.
34 # Hvordan kan en ideologi om likhet ende i undertrykkelse? # Når målet gjør alle midler tillatt # Når for mange partier stiller til valg|Når pressen kritiserer makthaverne|Når domstolene får være uavhengige # Partiet så seg som den som kjente historiens gang. Da ble motstandere «klassefiender», og ingen kunne stanse overgrepene.
4 # Historikere har brukt begrepet «totalitarisme» om både nazismen og stalinismen. Hva er en vanlig innvending? # Det kan skjule viktige forskjeller i mål og ofre # Det er umulig å sammenligne to land|Begge landene var egentlig demokratier|Begrepet gjelder bare for middelalderen # Begrepet fanger metodene, som terror og propaganda, men sier mindre om raseideologi mot klasseideologi.
4 # Hvorfor sto demokratiet sterkere i Norge og Sverige enn i Tyskland i 1930-årene? # Kriseforlik samlet arbeidere og bønder # Det fantes ingen fascister i Norden|Den økonomiske krisen kom ikke hit|Kongene forbød alle partier # Nasjonal Samling fantes, men fikk bare rundt 2 prosent i 1933 og 1936. Politisk samarbeid og lengre demokratisk erfaring spilte inn.
4 # Kina under Mao opplevde massedød i årene 1958–1962. Hvilken mekanisme gjorde katastrofen verre? # Lokale ledere torde ikke melde om sult # Aviser over hele landet kritiserte Mao fritt|Bøndene fikk selge korn på markedet|Landet hadde svært mange partier # Når dårlige nyheter er farlige, får makthaverne feil opplysninger. Fri presse og opposisjon er også et varslingssystem. Anslagene over døde går fra rundt 15 til over 45 millioner.
45 # Fiendebilder finnes i mange ideologier. Hvilket kjennetegn bør få en historisk bevisst leser til å reagere? # En gruppe beskrives som mindre verd som mennesker # En politiker er uenig med en annen i skatt|En avis trykker et krast leserbrev|Et parti vil endre skolesystemet # Uenighet er normalt. Når mennesker omtales som skadedyr, sykdom eller trussel fordi de tilhører en gruppe, har det historisk gått foran overgrep.
5 # En klasse skal undersøke om liberale stater også har begått overgrep i ideologiens navn. Hva er det beste eksempelet? # Britisk og fransk styre i koloniene # Stalins terror mot egne partifeller|Maos politikk i 1958|Mussolinis marsj mot Roma # Land med frihet hjemme nektet koloniserte folk de samme rettighetene, med rasetenkning som begrunnelse. Spørsmålet om undertrykkelse må stilles til alle ideologier.
5 # Hvilket trekk ved et demokrati er det beste vernet mot utviklingen i flytskjemaet? # Uavhengige domstoler og fri presse # En leder med stor personlig makt|Færre partier i nasjonalforsamlingen|Raskere vedtak uten debatt # Kontroll av makten gjør at «midlertidige» innskrenkninger kan prøves og avsløres. # Hvilket ledd kan domstoler og medier stanse? # g_flyt`,
  P: `1 # En ideologi sier noe om hvordan samfunnet bør være. # En ideologi er det samme som en naturlov.
1 # Mussolini styrte i Italia. # Mussolini styrte i Sovjetunionen.
2 # Nazistpartiet fikk aldri flertall alene i et fritt valg. # Nazistpartiet fikk over 60 prosent i valget i 1932.
2 # Propaganda kan bruke ekte fakta på en ensidig måte. # Propaganda består alltid bare av rene løgner.
3 # Rasismen var sentral i nazismen fra starten. # Rasismen kom inn i nazismen først under krigen.
3 # Kollektiviseringen i Sovjetunionen førte til hungersnød. # Kollektiviseringen i Sovjetunionen ga mat til alle.
4 # Å sammenligne to diktaturer er ikke å si at de var like. # Å sammenligne to diktaturer er å si at de var like.
5 # Demokratier kan bli svekket av lover som skal være midlertidige. # Et land som har hatt frie valg, kan aldri bli et diktatur.`,
  R: `345 # Sett leddene i avviklingen av demokratiet i Tyskland i rekkefølge. # Hitler blir utnevnt til kansler|Riksdagsbygningen brenner|Grunnleggende rettigheter settes til side|Fullmaktsloven lar regjeringen gi lover alene|Alle andre partier er forbudt eller oppløst # 30. januar, 27. februar, 28. februar, 23. mars og juli 1933. Alt skjedde på under et halvt år.`,
  A: `12 # Koble ideologien til det den setter høyest. # Liberalismen = Individets frihet|Konservatismen = Tradisjon og gradvis endring|Sosialismen = Likhet og fellesskap|Fascismen = Nasjonen og føreren
34 # Koble tenkeren til verket eller tanken. # John Stuart Mill = Friheten begrenses av hensynet til andre|Karl Marx = Historien drives av klassekamp|Edmund Burke = Samfunnet bør endres varsomt|Hannah Arendt = Analysen av totalitære regimer|Mary Wollstonecraft = Kvinners rett til utdanning`,
  Y: `234 # I Sovjetunionen ble motstandere kalt [klassefiender|adelsmenn|kolonister], mens nazistene bygde fiendebildet på [«rase»|klasse|inntekt]. Begge regimene brukte [terror og propaganda|frie valg|uavhengige domstoler] for å beholde makten. # Begrunnelsene var ulike, metodene lignet.`,
  M: `345 # Tenkt tale, 1930-årene. Trykk på setningene som bygger et fiendebilde. # Kjære landsmenn, vinteren har vært hard.|*Det er de fremmede blant oss som har stjålet arbeidet ditt.|Vi skal bygge veier og hus.|*Så lenge de er her, blir ingen av oss trygge.|Møt opp på torget på søndag. # Taleren gir en gruppe skylden for sammensatte problemer. Veier og møter er vanlig politikk, men blandes inn slik at hetsen virker normal.`,
  S: [
    { g: "123", sp: "Hvilken ideologi passer utsagnet best med?", sp1: "Hvilken ideologi passer dette best med?", k: ["Liberalisme", "Konservatisme", "Sosialisme"], t: `0 # «Staten skal først og fremst verne enkeltmenneskets rettigheter.»
0 # «Folk må få ytre seg fritt, også når de tar feil.»
0 # «Fri handel gjør alle rikere.»
1 # «Det som har stått i hundre år, bør ikke rives på en dag.»
1 # «Familie og kirke holder samfunnet sammen.»
1 # «Endringer må komme gradvis.»
2 # «Fabrikkene bør eies av fellesskapet.»
2 # «Uten økonomisk likhet er friheten bare for de rike.»
2 # «Arbeidere i alle land har felles interesser.»` },
    { g: "345", sp: "Hører dette til et demokrati eller en totalitær stat?", sp1: "Demokrati eller totalitær stat?", k: ["Demokrati", "Totalitær stat"], t: `0 # En dommer dømmer mot regjeringen og beholder jobben.
1 # Alle ungdomslag må slås sammen med partiets.
0 # Opposisjonen får taletid på fjernsyn.
1 # Naboer oppfordres til å melde fra om «feil» meninger.
1 # Kunst som ikke støtter partiet, blir forbudt.
0 # Et mindretall kan prøve en lov for retten.
1 # Lærebøkene må godkjennes av partilederen.
0 # Regjeringen går av etter å ha tapt et valg.` }
  ],
  rask: `Mussolinis ideologi # fascisme # liberalisme|sosialisme|anarkisme
Setter friheten høyest # liberalisme # fascisme|nazisme|kommunisme
Vil endre gradvis # konservatisme # kommunisme|fascisme|nazisme
Skrev manifestet i 1848 # Marx # Mill|Burke|Lenin|Locke
Styre uten frie valg # diktatur # republikk|folkestyre|rettsstat
Børskrakk i New York # 1929 # 1914|1933|1939|1919
Ensidig påvirkning # propaganda # statistikk|forskning|debatt`
});

/* ============================== ANDRE VERDENSKRIG ============================== */
FIG.d_appell = () => kilde("Vi har unngått krigen. Et land langt unna måtte gi fra seg et område, men nå er han fornøyd. Jeg tror vi får sove rolig i natt.", "dagbok", TENKT + "engelsk lærer", "30. september 1938");
FIG.d_jern = () => F.flyt(["Tysk våpenindustri trenger svensk jernmalm", "Malmen skipes ut fra Narvik om vinteren", "Begge parter vil kontrollere kysten", "Tyskland angriper 9. april 1940"], { farger: ["graa", "bla", "gul", "rod"] });
FIG.d_nei = () => kilde("Regjeringen svarer at Norge ikke frivillig vil bøye seg. Kampen er alt i gang.", "Gjengitt med våre ord", "Regjeringen Nygaardsvolds svar på det tyske ultimatumet", "9. april 1940");
hist({
  id: "sf13-krig2", navn: "Andre verdenskrig", ikon: "1939", om: "Veien til krig, vendepunktene, Norge i krigen og oppgjøret etterpå.",
  forklar: () => [
    { t: "Hvorfor kom en ny storkrig bare tjue år etter den forrige? **Versaillesfreden** hadde skapt bitterhet, **depresjonen** svekket demokratiene, og **Tyskland, Italia og Japan** ville utvide makten sin med våpen. Folkeforbundet klarte ikke å stanse dem.", f: F.tidslinje([[1931, "Japan tar Mandsjuria"], [1935, "Italia angriper Etiopia"], [1938, "München-avtalen"], [1939, "Angrepet på Polen"]]) },
    { t: "Storbritannia og Frankrike prøvde lenge **ettergivenhet**. I München i 1938 fikk Tyskland en del av Tsjekkoslovakia mot løfte om fred. I august 1939 inngikk Tyskland og Sovjetunionen en avtale om ikke å angripe hverandre, med hemmelige planer om å dele Øst-Europa. 1. september gikk tyske styrker inn i Polen.", f: FIG.d_appell() },
    { t: "**Norge** ville være nøytralt, men lå strategisk til. Jernmalm fra Sverige gikk over Narvik, og kysten ga adgang til Atlanteren. 9. april 1940 angrep Tyskland. Kongen og regjeringen sa nei til å gi seg. Etter to måneder med kamp fortsatte de fra London.", f: FIG.d_jern() },
    { t: "**Vendepunktene** kom etter 1941, da Tyskland angrep Sovjetunionen og USA ble med etter Japans angrep på Pearl Harbor. Nederlaget ved Stalingrad, landgangen i Normandie og kampene i Stillehavet avgjorde krigen. I august 1945 slapp USA atombomber over Hiroshima og Nagasaki.", f: F.tidslinje([[1941, "Sovjet og USA med"], [1943, "Stalingrad"], [1944, "Normandie"], [1945, "Krigen slutter"]]) },
    { t: "Anslagene varierer, men krigen kostet trolig over 60 millioner mennesker livet, de fleste sivile. Etterpå prøvde man å lære av 1919: **FN** ble opprettet, krigsforbrytere ble stilt for retten i **Nürnberg** og Tokyo, og vesteuropeiske land fikk økonomisk hjelp. Tyskland ble delt." },
    { t: "**Pass på:** «Lærdommen fra München» er blitt brukt til å forsvare mange kriger siden. En historisk parallell må undersøkes, ikke bare påstås. Hva var likt, hva var ulikt, og hva visste menneskene den gangen?" }
  ],
  H: `1931 # Mandsjuria # Japan okkuperte et stort område i Kina
1935 # Etiopia # Italia angrep Etiopia
1938 # München-avtalen # Storbritannia og Frankrike godtok at Tyskland tok Sudetenland
1939 # Polen angripes # Storbritannia og Frankrike erklærte Tyskland krig
1940 # Norge okkuperes # Tyskland angrep Danmark og Norge
1941 # Pearl Harbor # Japan angrep USA, som gikk inn i krigen
1944 # Normandie # de allierte gikk i land i Nord-Frankrike
1945 # Krigen slutter # Tyskland kapitulerte i mai og Japan i august`,
  B: `1 # okkupasjon # at et land tar kontroll over et annet lands område med militær makt # okkupasjonen
1 # kapitulasjon # å overgi seg i krig # kapitulasjonen|å kapitulere
2 # ettergivenhetspolitikk # å gi etter for krav for å unngå krig # appeasement|ettergivenhet|ettergivenhetspolitikken
2 # ikke-angrepspakt # avtale mellom stater om ikke å gå til krig mot hverandre # ikkeangrepspakt
2 # eksilregjering # regjering som styrer fra et annet land # eksilregjeringen
3 # Nürnbergprosessen # rettssaken mot ledende nazister etter krigen # nürnberg-prosessen|nürnbergprosessene
3 # lynkrig # rask krigføring med fly, stridsvogner og infanteri sammen # blitzkrieg
4 # folkerett # regler for hvordan stater skal oppføre seg mot hverandre, også i krig # folkeretten`,
  Q: `1 # Hvilken hendelse regnes som starten på andre verdenskrig i Europa? # Tysklands angrep på Polen # Japans angrep på Pearl Harbor ~ Det kom i 1941 og brakte USA inn i krigen.|Angrepet på Norge ~ Det kom i april 1940.|Münchenavtalen ~ Den ble inngått i 1938 for å unngå krig. # 1. september 1939 gikk tyske styrker inn i Polen. To dager senere erklærte Storbritannia og Frankrike krig.
1 # Når ble Norge angrepet? # 9. april 1940 # 8. mai 1945 ~ Det er frigjøringsdagen.|1. september 1939|7. juni 1905 # Oslo, Kristiansand, Stavanger, Bergen, Trondheim og Narvik var blant målene.
1 # Hvilke land var de viktigste aksemaktene? # Tyskland, Italia og Japan # Tyskland, Frankrike og Kina|Sovjetunionen, USA og Italia|Japan, India og Storbritannia # De samarbeidet mot de allierte, der Storbritannia, Sovjetunionen, USA og Kina var de største.
1 # Hvor holdt den norske regjeringen til under det meste av krigen? # I London # I Stockholm|I Washington D.C.|I Tromsø ~ Der var de bare de siste ukene før juni 1940. # Kongen og regjeringen dro fra Tromsø 7. juni 1940 og ledet motstanden fra London.
2 # Hvorfor var Narvik viktig for Tyskland? # Svensk jernmalm ble skipet ut derfra # Byen hadde Norges største oljefelt|Byen var hovedstad i Nord-Norge|Byen lå nærmest den svenske hovedstaden # Østersjøen kunne fryse til, men Narvik var isfri hele året. # Hva fraktes på jernbanen fra Kiruna? # d_jern
2 # Hva var en viktig norsk innsats for de allierte? # Handelsflåten som fraktet varer og olje # En stor hær som frigjorde Paris|Flyplasser som britene brukte hele krigen|Fabrikkene som laget amerikanske fly # Rundt tusen skip seilte for de allierte. Flere tusen sjøfolk mistet livet, og mange fikk lite anerkjennelse etterpå.
2 # Hvilket område ble frigjort først i Norge, høsten 1944? # Øst-Finnmark # Østfold|Bergensområdet|Lofoten # Sovjetiske styrker gikk inn i Kirkenes 25. oktober 1944. Tyskerne brant bygdene da de trakk seg vestover, og befolkningen ble tvangsevakuert.
2 # Hva førte til at USA gikk inn i krigen? # Japans angrep på Pearl Harbor # Tysklands angrep på Polen|Italias angrep på Etiopia|Sovjetunionens angrep på Finland # Angrepet kom 7. desember 1941. Noen dager senere erklærte Tyskland USA krig.
3 # Les læreren i 1938. Hva visste ikke læreren som vi vet? # At avtalen ville bli brutt # At Tyskland hadde fått et område|At det var fare for krig|At statsministeren hadde vært i München # Vi må forstå valgene ut fra det folk visste da. Minnet om første verdenskrig var bare tjue år gammelt. # Hvordan gikk det i mars og september 1939? # d_appell
3 # Hvorfor inngikk Hitler og Stalin en avtale i august 1939, selv om de var ideologiske fiender? # Begge fikk tid og områder av den # Begge ønsket å verne Polens grenser|Begge ville stanse krigen i Kina|De hadde bestemt seg for å bli allierte for alltid # Tyskland slapp krig på to fronter i første omgang. Sovjetunionen tok de baltiske landene og deler av Polen. I 1941 brøt Tyskland avtalen.
3 # Les regjeringens svar 9. april. Hvorfor fikk svaret stor betydning? # Norge var dermed i krig på de alliertes side # Norge sluttet seg til Tyskland|Kongen måtte gå av samme dag|Tyskland trakk seg tilbake # Svaret ga eksilregjeringen legitimitet og satte Norge i en annen stilling enn land som samarbeidet. # Hva ville det betydd å bøye seg? # d_nei
3 # Hvorfor regnes slaget om Stalingrad som et vendepunkt? # Den tyske framgangen i øst ble snudd # Sovjetunionen ga opp krigen|USA gikk inn i krigen etterpå|Tyskland tok kontroll over oljefeltene # En hel tysk armé overga seg i februar 1943. Etter dette var Tyskland stort sett på defensiven i øst.
34 # Etter vanlige anslag mistet Sovjetunionen rundt 27 millioner mennesker. Hvorfor er dette tallet mindre kjent i Vesten? # Den kalde krigen påvirket hva vi fortalte # Tallet var hemmelig fram til 2020|Sovjetunionen var ikke med i krigen|Vesten hadde like store tap # Under den kalde krigen la vestlige filmer og bøker mest vekt på Normandie og egne helter. Historier formes av samtidens politikk.
4 # Hva er den viktigste forskjellen på oppgjøret etter 1918 og etter 1945? # Enkeltpersoner ble stilt for retten # Tyskland slapp helt fri for alle følger|Ingen internasjonale organisasjoner ble opprettet|Taperne fikk beholde alle sine områder # I Nürnberg ble ledere holdt personlig ansvarlige for forbrytelser mot menneskeheten. Det la grunnlag for dagens internasjonale domstoler.
4 # Atombombene over Hiroshima og Nagasaki er omstridt. Hvilket argument er en moralsk innvending, ikke en påstand om hva som virket? # De fleste som ble drept, var sivile # Japan var alt nær ved å gi opp|Sovjetunionens krigserklæring betydde mer|En invasjon ville tatt lengre tid # De andre handler om årsak og virkning, som kan undersøkes i kilder. Den moralske innvendingen handler om hva som er rett i krig.
4 # Hvordan påvirket krigen kolonimaktenes stilling? # De kom svekket ut av krigen # De fikk flere kolonier enn før|De mistet all handel for alltid|De var ikke berørt av krigen # Storbritannia og Frankrike hadde brukt opp ressursene sine, og soldater fra koloniene krevde friheten de hadde kjempet for.
45 # Politikere har brukt «München 1938» som argument for å gå til krig. Hva er den beste kritiske innvendingen? # Ikke alle motstandere er som Hitler # München-avtalen ble aldri undertegnet|Krig har alltid gitt bedre resultater|Historien kan ikke brukes til noe som helst # Parallellen kan være relevant, men må begrunnes. Suez i 1956 og Irak i 2003 er eksempler der den er blitt kritisert i ettertid.
5 # I norske lærebøker sto det lenge mest om gutta på skauen. Hvilken problemstilling utfordrer den fortellingen best? # Hvem ble utelatt i minnet om krigen? # Hvor mange var med i Milorg i 1945?|Når ble tungtvannsanlegget sprengt?|Hvem ledet motstanden på Østlandet? # Krigsseilere, kvinner i motstanden, partisaner i Finnmark, jøder og romanifolket/taterne fikk lenge liten plass. # Hvilket spørsmål handler om minnet, ikke bare om hendelsene?
5 # Hva er det mest treffende eksempelet på at en fredsordning bygde på erfaring fra 1919? # Marshallhjelpen, som også gikk til tidligere fiender # At Tyskland måtte skrive under på artikkel 231|At USA trakk seg ut av alt samarbeid|At det ikke ble opprettet noen ny organisasjon # Etter 1945 satset USA på gjenreisning, også i Vest-Tyskland og Italia. Målet var stabilitet, men også innflytelse i en ny konflikt.`,
  P: `1 # Krigen i Europa tok slutt i mai 1945. # Krigen i Europa tok slutt i november 1918.
1 # Norge ble angrepet samme dag som Danmark. # Norge gikk frivillig inn i krigen på tysk side.
2 # Finnmark og Nord-Troms ble brent under tilbaketrekningen i 1944. # Finnmark ble spart for ødeleggelser under krigen.
2 # Tyskland og Sovjetunionen hadde en avtale fra 1939 til 1941. # Tyskland og Sovjetunionen var i krig fra 1939.
3 # Flere sivile enn soldater døde i andre verdenskrig. # Nesten alle som døde i andre verdenskrig, var soldater.
3 # Ettergivenheten i 1938 hang sammen med frykten for en ny storkrig. # Ettergivenheten i 1938 skyldtes at ingen kjente til Tysklands krav.
4 # Nürnbergprosessen bygde på at enkeltpersoner har ansvar. # Nürnbergprosessen slo fast at bare stater kan ha ansvar.
5 # En historisk parallell må prøves mot forskjellene også. # En historisk parallell er et bevis for hva som kommer til å skje.`,
  R: `23 # Sett hendelsene i rekkefølge. # München-avtalen|Tyskland angriper Polen|Norge blir okkupert|Tyskland angriper Sovjetunionen|Tysk nederlag ved Stalingrad|Landgangen i Normandie # 1938, september 1939, april 1940, juni 1941, februar 1943 og juni 1944.
45 # Sett hendelsene i Norge i rekkefølge. # Kongen og regjeringen drar til London|Quisling blir utnevnt til ministerpresident|Tungtvannsanlegget på Vemork sprenges|Kirkenes blir frigjort|De tyske styrkene i Norge kapitulerer # Juni 1940, februar 1942, februar 1943, oktober 1944 og mai 1945.`,
  A: `123 # Koble stedet til hendelsen. # Narvik = De alliertes første seier på land, i mai 1940|Vemork = Tungtvannsaksjonen|Kirkenes = Frigjort av sovjetiske styrker i 1944|Hiroshima = Den første atombomben brukt i krig|Nürnberg = Rettssaken mot nazistlederne
45 # Koble forklaringen til typen årsak. # Arbeidsløsheten etter 1929 = Økonomisk|Drømmen om «livsrom» i øst = Ideologisk|Svakt Folkeforbund = Institusjonell|Ettergivenhet i München = Diplomatisk|Tilgang til malm og olje = Strategisk`,
  Y: `34 # Etter 1945 ble Tyskland [delt|utvidet|glemt], og ledere ble dømt for [forbrytelser mot menneskeheten|brudd på handelsavtaler|kritikk av kongen]. Stormaktene fikk [vetorett|flertall|taushetsplikt] i FNs sikkerhetsråd. # Vetoretten skulle hindre at stormaktene forlot FN, slik det skjedde med Folkeforbundet, men den gjør også FN handlingslammet i mange konflikter.`,
  M: `234 # Tenkt radiotale fra London, 1941. Trykk på setningene som skal styrke motstandsviljen, ikke bare gi opplysninger. # Klokken er halv åtte.|*Dere er ikke glemt, og dere er ikke alene.|I går ble to skip senket i Atlanteren.|*Hver den som holder fast ved lov og rett, er en del av kampen.|Neste sending er i morgen kveld. # De to setningene appellerer til fellesskap og plikt. Kilder fra krig har ofte som mål å påvirke, også på «vår» side.`,
  S: [
    { g: "234", sp: "Hører dette til oppgjøret etter 1918 eller etter 1945?", sp1: "Etter 1918 eller etter 1945?", k: ["Etter 1918", "Etter 1945"], t: `0 # Folkeforbundet opprettes
1 # FN opprettes
0 # Artikkel 231 om ansvar for krigen
1 # Nürnbergprosessen
0 # Østerrike-Ungarn blir delt i flere stater
1 # Marshallhjelpen
1 # Tyskland deles i fire soner
0 # Tyskland mister koloniene sine
1 # Verdenserklæringen om menneskerettigheter` },
    { g: "345", sp: "Hva slags årsak til andre verdenskrig er dette?", sp1: "Hva slags årsak er dette?", k: ["Økonomisk", "Ideologisk", "Politisk"], t: `0 # Massearbeidsløshet etter 1929
0 # Japans behov for olje og gummi
0 # Tysk avhengighet av malm og korn
1 # Nazismens tanke om «livsrom»
1 # Dyrking av krig og lydighet
1 # Rasetenkning i Tyskland og Japan
2 # Folkeforbundet mangler maktmidler
2 # Ettergivenhet overfor Tyskland
2 # Avtalen mellom Hitler og Stalin` }
  ],
  X: [["1234", 1.2, stedK("norge", ["Narvik", "Kirkenes", ["Vemork", 59.87, 8.49], "Oslo", "Bergen", "Trondheim"], [["Narvik", "Trykk på byen der svensk jernmalm ble skipet ut.", "Jernbanen fra Kiruna ender i Narvik."], ["Kirkenes", "Trykk på byen som ble frigjort av sovjetiske styrker 25. oktober 1944.", "Kirkenes ligger helt øst i Finnmark, nær grensen til Russland."], ["Vemork", "Trykk på stedet ved Rjukan der tungtvannsanlegget ble sprengt i 1943.", "Vemork ligger like ved Rjukan i Telemark."]])], ["2345", .8, landK("europa", [["PL", "Hvilket land ble angrepet 1. september 1939?", "Angrepet på Polen utløste krigen i Europa."], ["FR", "I hvilket land gikk de allierte i land 6. juni 1944?", "Landgangen skjedde på strendene i Normandie, nord i Frankrike."], ["FI", "Hvilket land i nord ble angrepet av Sovjetunionen i november 1939?", "Vinterkrigen mellom Finland og Sovjetunionen varte til mars 1940."], ["CZ", "München-avtalen i 1938 gjaldt grenseområder som i dag ligger mest i ett land. Hvilket?", "Sudetenland var en del av Tsjekkoslovakia og ligger i dagens Tsjekkia."]])]]
});

/* ============================== HANDLINGSROM ============================== */
FIG.h_laerer = () => kilde("Jeg kan ikke ta del i oppdragelsen av Norges ungdom etter de linjene som er satt opp for ungdomstjenesten. Det er mot samvittigheten min.", "Gjengitt med våre ord", "Hovedinnholdet i lærernes protest", "februar 1942");
FIG.h_mor = () => kilde("Rektor sa at alle hadde skrevet under, og spurte om jeg også kunne. Jeg tenkte på barna og husleien. Så skrev jeg. Hendene skalv.", "dagbok", TENKT + "lærer og mor til tre", "februar 1942");
FIG.h_kontor = () => kilde("Vi leverte listene de ba om. Hadde vi nektet, hadde noen andre gjort det. Slik snakket vi. Jeg har tenkt på det hver dag siden.", "intervju", TENKT + "tidligere kontorist i en kommune", "fortalt i 1975");
hist({
  id: "sf13-valg", navn: "Menneskers valg i krig", ikon: "⚖️", om: "Handlingsrom under okkupasjonen: tilpasning, motstand og samarbeid.",
  forklar: () => [
    { t: "Når vi vet hvordan det gikk, er det lett å dømme. **Handlingsrom** er det en person faktisk kunne gjøre, ut fra det personen visste, hadde makt til og risikerte. To mennesker på samme sted kunne ha svært ulikt handlingsrom.", f: F.flyt(["Hva visste de?", "Hvilken makt hadde de?", "Hva risikerte de, og hvem andre?", "Hvilke valg fantes egentlig?"], { farger: ["bla", "gronn", "rod", "gul"] }) },
    { t: "Folk i det okkuperte Norge blir gjerne delt i dem som gjorde **motstand**, dem som **tilpasset** seg, og dem som **samarbeidet**. Men samme person kunne gjøre alle tre på ulike tidspunkter. En fabrikk kunne levere til tyskerne og samtidig skjule folk." },
    { t: "I februar 1942 ville NS-styret tvinge alle barn mellom 10 og 18 år inn i en ungdomstjeneste og alle lærere inn i et eget samband. Flertallet av lærerne **protesterte**. Over tusen ble arrestert, og mange ble sendt til Kirkenes. Likevel måtte styret i praksis gi opp planen.", f: FIG.h_laerer() },
    { t: "Andre valgte annerledes. Rundt 3600 nordmenn tjenestegjorde ved fronten på tysk side. Bedrifter tjente på tyske bygg. Embetsfolk utførte ordrer, også da jødene ble registrert og arrestert. Grunnene var ideologi, frykt, penger, lydighet eller at de lot være å spørre.", f: FIG.h_kontor() },
    { t: "Etter krigen ble over 90 000 saker behandlet i **landssvikoppgjøret**. Samtidig ble tusenvis av kvinner som hadde hatt forhold til tyske soldater, internert uten lov og dom. I 2018 ba statsministeren om unnskyldning for hvordan de ble behandlet." },
    { t: "**Pass på:** Å forstå er ikke å unnskylde. Å undersøke handlingsrommet hjelper deg å plassere ansvar mer nøyaktig: Den som hadde mye makt og liten risiko, hadde også større ansvar. De som ble utsatt for forfølgelse, har aldri ansvar for det som ble gjort mot dem." }
  ],
  H: `1940 # Riksråd avvises # forhandlinger mellom Stortinget og okkupasjonsmakten brøt sammen
1942 # Lærernes protest # rundt 1100 lærere ble arrestert etter å ha nektet å bøye seg
1944 # Gutta på skauen # mange unge gjemte seg for å slippe arbeidstjenesten
1945 # Landssvikoppgjøret # rettsoppgjøret mot dem som hadde samarbeidet, begynte
2018 # Unnskyldning # staten beklaget behandlingen av kvinner som hadde hatt forhold til tyske soldater`,
  B: `1 # motstandsbevegelse # grupper som arbeider mot en okkupasjonsmakt # motstandsbevegelsen
2 # handlingsrom # de valgene en person faktisk hadde ut fra kunnskap, makt og risiko # handlingsrommet
2 # kollaborasjon # samarbeid med en okkupasjonsmakt # kollaborasjonen
2 # sivil motstand # motstand uten våpen, for eksempel protester og illegale aviser # sivil motstandskamp
3 # represalier # straff som rammer andre enn dem som sto bak en handling # represalie
3 # landssvik # å hjelpe fienden mot sitt eget land i krig # landssviket
3 # etterpåklokskap # å vurdere fortidens valg ut fra det vi vet i dag # etterpåklok
4 # gråsone # området mellom klar motstand og klart samarbeid # gråsonen|gråsoner`,
  Q: `1 # Hva betyr handlingsrom i historiefaget? # De valgene en person faktisk hadde # Stedet der en hendelse fant sted|Tiden mellom to viktige hendelser|Alt en person drømte om å gjøre # Handlingsrommet avhenger av kunnskap, makt, tid og risiko.
1 # Hva protesterte lærerne mot i 1942? # Tvungent medlemskap i et NS-styrt samband # Lavere lønn og lengre skoledager|At engelsk ble fjernet som fag|At skolene ble flyttet til bygdene # De nektet også å være med på NS-ungdomstjenesten.
1 # Hva het rettsoppgjøret i Norge etter krigen? # Landssvikoppgjøret # Nürnbergprosessen ~ Den gjaldt de tyske lederne.|Sannhetskommisjonen|Riksretten # Over 90 000 saker ble behandlet. De fleste gjaldt medlemskap i NS.
1 # Hva er sivil motstand? # Motstand uten våpen # Angrep fra en utenlandsk hær|Streik mot en vanlig arbeidsgiver|Motstand bare fra soldater i uniform # Illegale aviser, protestbrev, symboler som binders på jakken og hjelp til flyktninger er eksempler.
2 # Les hovedinnholdet i lærernes protest. Hva begrunner de den med? # Samvittigheten # Lønnsvilkårene|En ordre fra London|Regler i tariffavtalen # Protesten ble sendt som likelydende brev fra tusenvis av lærere. Enkeltpersoner tok ansvar, men gjorde det samtidig. # Hvilket ord bruker de om grunnen? # h_laerer
2 # Hvorfor var lærernes protest så virkningsfull? # Svært mange protesterte samtidig # De hadde fått våpen fra London|Styret trengte ikke lærere|Foreldrene støttet ungdomstjenesten # Styret kunne ikke erstatte tusenvis av lærere. Fellesskap minsket risikoen for hver enkelt og økte virkningen.
2 # Hva var en vanlig form for motstand for folk uten våpentrening? # Å spre illegale aviser # Å senke tyske krigsskip|Å skrive fredsavtaler|Å velge et nytt storting # Radioene ble inndratt i 1941, så håndskrevne og stensilerte aviser ble viktige kilder til nyheter.
2 # Hva var represalier? # Straff mot uskyldige for andres handlinger # Belønning for lojal tjeneste|Hemmelige meldinger fra London|Forhandlinger om våpenhvile # Etter hendelsene i Telavåg i 1942 ble husene ødelagt og mennene sendt i fangeleir. Trusselen gjorde valg om motstand vanskeligere.
3 # Les dagboken til læreren som skrev under. Hva forklarer valget best? # Ansvar for andre og økonomisk risiko # Sterk tro på NS-styrets ideer|Mangel på kunnskap om hva saken gjaldt|Et ønske om å bli rektor # Hendene som skalv, tyder på at det gikk mot overbevisningen. Kilden viser at tilpasning ikke alltid er støtte. # Hva tenkte læreren på? # h_mor
3 # Les kontoristens fortelling. Hvilket argument brukte kontoret? # At andre ville gjort det samme # At listene ikke fantes|At de hadde fått ordre fra London|At de ikke forsto norsk # «Hvis ikke jeg, så noen andre» flytter ansvaret vekk fra den enkelte. Kontoristen har selv sluttet å tro på det. # Hva sa de til hverandre? # h_kontor
3 # Kontoristen forteller i 1975. Hva må du huske når du bruker kilden? # Minnet er formet av tiden etterpå # Kilden er verdiløs siden den er muntlig|Personen kan ikke huske noe etter ti år|Den viser nøyaktig hva alle tenkte i 1942 # Angeren er ekte nok, men vi vet ikke om kontoristen følte det slik da. Kilden sier noe om både 1942 og 1975. # Hvor lang tid gikk det fra hendelsen til fortellingen? # h_kontor
3 # Hvorfor ble kvinner som hadde hatt forhold til tyske soldater, straffet uten dom i 1945? # Mange så forholdene som et svik mot landet # De hadde alle vært medlemmer av NS|Det sto i Grunnloven at slike forhold var forbudt|De ble dømt i Nürnberg # Forholdene var ikke ulovlige, og kvinnene hadde ingen dom mot seg. Mange ble likevel internert, mistet arbeid eller statsborgerskap. Reaksjonen rammet også barna deres.
34 # To personer nekter å utføre samme ordre. Den ene er sjef, den andre er lærling. Hva gjør at ansvaret deres kan vurderes ulikt? # Makt og mulighet til å påvirke # At sjefen er eldre enn lærlingen|At lærlingen kan bedre norsk|At begge arbeidet samme sted # Ansvar henger sammen med handlingsrom. Den som kan stanse noe med lav risiko, har større ansvar enn den som har liten makt.
4 # Motstandsledelsen diskuterte om sabotasje var riktig når følgen kunne bli represalier. Hva slags dilemma er det? # Et valg der begge veier kan skade noen # Et valg der det ene svaret er opplagt|Et teknisk spørsmål om våpen|Et spørsmål om hvem som skulle ha æren # Historikere vurderer enkeltaksjoner ulikt. Det viktigste er å vise hvilke hensyn de som sto der, måtte veie.
4 # Hvordan kan det at vi kjenner utfallet, gi oss et feilaktig bilde av valgene i 1940? # Vi tror at de burde ha visst det vi vet # Vi glemmer at Norge var okkupert|Vi får for få kilder å arbeide med|Vi legger for stor vekt på vær og klima # Sommeren 1940 trodde mange at Tyskland hadde vunnet. Etterpåklokskap gjør handlingsrommet større på papiret enn det var.
4 # Bønder og bedrifter solgte varer til tyskerne. Hva gjør dette vanskelig å vurdere? # Grensen mellom å overleve og å tjene er uklar # All handel var forbudt av tyskerne|Det finnes ingen regnskaper fra krigen|Ingen ble noen gang dømt for det # Noen var tvunget, noen tjente store penger. Oppgjøret rammet småfolk i NS tydeligere enn mange næringsdrivende, og det er fortsatt omdiskutert.
45 # En roman framstiller alle nordmenn som enten helter eller svikere. Hva mister leseren? # Gråsonen der de fleste levde # Datoene for de viktigste slagene|Navnene på alle motstandsgrupper|Kunnskap om hvem som vant # De fleste prøvde å få hverdagen til å gå, og gjorde små valg i begge retninger. Svart-hvitt gir spenning, men lite forståelse.
5 # Hvilken problemstilling om handlingsrom kan du faktisk undersøke med kilder? # Hvordan begrunnet lærere i Bergen valget sitt i 1942? # Hvem var den modigste nordmannen under krigen?|Hva ville du selv ha gjort i 1942?|Var nordmenn feige eller modige av natur? # Den kan svares på med brev, protokoller og intervjuer. De andre er moralske, uklare eller umulige å belegge.
5 # En embetsmann utførte ordrer i 1942. Hvilket argument bygger på hva han faktisk kunne gjøre den gangen? # Han kunne ha meldt seg syk, slik noen kolleger gjorde # Han burde visst hvordan krigen ville ende|Alle i den tiden gjorde akkurat det samme|Han levde i en annen tid, så ingen kan mene noe # Når andre i samme stilling valgte annerledes, viser det at rommet for å si nei fantes. Sammenligning er en god metode for å måle handlingsrom. # Hvordan kan du vise at et annet valg var mulig?`,
  P: `1 # Flertallet av lærerne støttet protesten i 1942. # Nesten alle lærerne meldte seg inn i NS i 1942.
1 # Motstand kunne skje uten våpen. # Bare væpnet kamp regnes som motstand.
2 # Risikoen ved å nekte kunne ramme familien også. # Det var ingen risiko ved å nekte å følge ordrer.
2 # Samme person kunne både tilpasse seg og gjøre motstand. # Hver person valgte side én gang og holdt fast ved den.
3 # Å forklare et valg er ikke det samme som å godta det. # Den som forklarer et valg, forsvarer det også.
3 # Personer med mer makt hadde ofte større ansvar. # Alle hadde nøyaktig like stort ansvar for det som skjedde.
4 # Sommeren 1940 trodde mange at Tyskland kom til å vinne. # Alle nordmenn visste i 1940 at de allierte kom til å vinne.
5 # De som ble forfulgt, hadde ikke ansvar for forfølgelsen. # Forfulgte grupper kan lastes for det som ble gjort mot dem.`,
  R: `345 # Du skal undersøke handlingsrommet til en person. Sett arbeidet i en fornuftig rekkefølge. # Avgrens hvem, hvor og når|Finn ut hva personen kunne vite da|Kartlegg hvilke valg som fantes, og risikoen ved dem|Sammenlign med andre i samme stilling|Vurder ansvaret og begrunn det med kilder # Vurderingen kommer sist. Begynner du med dommen, leter du lett bare etter støtte for den.`,
  A: `23 # Koble handlingen til typen motstand. # Skrive en illegal avis = Informasjon|Nekte å melde seg inn i sambandet = Holdningskamp|Følge flyktninger over grensen = Redningsarbeid|Sprenge en jernbane = Sabotasje|Sende værmeldinger til London = Etterretning`,
  Y: `234 # Lærernes [protest|samarbeid|flukt] i 1942 var [sivil|væpnet|hemmelig] motstand. Mange ble sendt til [Kirkenes|London|Karlstad], men styret klarte ikke å [ensrette|stenge|betale] skolen. # Aksjonen regnes som et av de fremste eksemplene på ikkevoldelig motstand under krigen.`,
  M: `345 # Tenkt intervju med en tidligere politimann, 1960. Trykk på setningene der han gjør sitt eget ansvar mindre. # Jeg begynte i politiet i 1936.|*Vi gjorde bare det vi fikk beskjed om.|Lensmannen kom med listen klokken seks.|*Det var krig, og da har ingen noe valg.|En kollega hadde meldt seg syk dagen før. # «Bare» og «ingen» skjuler at det fantes valg. Setningen om kollegaen, som han nevner i forbifarten, viser det motsatte.`,
  S: [
    { g: "234", sp: "Hva slags opplysning om handlingsrommet er dette?", sp1: "Hva slags opplysning er dette?", k: ["Kunnskap", "Makt", "Risiko"], hint: "Hva visste personen, hva kunne personen bestemme, og hva kunne det koste?", t: `0 # Hun hadde hørt om arrestasjonene på radio fra London.
0 # Han kjente ikke til hva listen skulle brukes til.
0 # Ryktene hadde ikke nådd bygda ennå.
1 # Han kunne utsette saken uten å spørre noen.
1 # Hun hadde nøkkel til arkivet.
1 # Som fylkesmann kunne han stanse ordren.
2 # Naboen var blitt arrestert for det samme.
2 # Faren kunne miste stillingen.
2 # Hele bygda kunne bli straffet.` },
    { g: "345", sp: "Er dette en forklaring eller en moralsk vurdering?", sp1: "Forklaring eller moralsk vurdering?", k: ["Forklaring", "Moralsk vurdering"], t: `0 # Arbeidsløshet gjorde at noen tok jobb på tyske anlegg.
1 # De burde ha sagt nei til de tyske pengene.
0 # Unge menn var påvirket av kampen mot Sovjetunionen i Finland.
1 # Det var feigt å tie om det de så.
0 # Mange trodde at krigen var tapt sommeren 1940.
1 # Kvinnene fortjente en bedre behandling i 1945.
0 # Lærerne hadde sterke organisasjoner fra før krigen.
1 # Ledelsen i politiet hadde et tungt ansvar.` }
  ]
});

/* ============================== HOLOCAUST ============================== */
FIG.o_trinn = () => F.flyt(["Fordommer og hets", "Lover som skiller", "Tap av arbeid og eiendom", "Registrering og isolering", "Deportasjon og drap"], { farger: ["graa", "gul", "oransje", "rod", "brun"] });
FIG.o_skjema = () => F.tabell([["Når", "Hva skjedde i Norge"], ["Jan. 1942", "Jøder må ha en J stemplet i legitimasjonen"], ["Okt. 1942", "Jødiske menn arresteres, og eiendom beslaglegges"], ["26. nov. 1942", "Skipet «Donau» forlater Oslo"], ["Fra høsten 1942", "Over tusen flykter til Sverige"]]);
FIG.o_nabo = () => kilde("Butikken var låst om morgenen. Dagen etter hang det et nytt skilt der. Folk handlet som før, og ingen spurte høyt hvor de var blitt av.", "dagbok", TENKT + "ungdom i en norsk by", "november 1942");
FIG.o_flukt = () => kilde("En mann vi aldri hadde sett før, banket på og sa at vi måtte gå samme natt. Han ville ikke si navnet sitt. Vi fikk aldri takket ham.", "intervju", TENKT + "kvinne som flyktet til Sverige som barn", "fortalt i 1995");
hist({
  id: "sf13-holocaust", navn: "Holocaust", ikon: "🕯️", om: "Folkemordet på jødene, også i Norge: hvordan det kunne skje, og hvem som hadde ansvar.",
  forklar: () => [
    { t: "**Holocaust** er nazistenes folkemord på Europas jøder. Rundt **seks millioner** jødiske barn, kvinner og menn ble drept. Nazistene drepte også rom og sinti i et folkemord, i tillegg til mennesker med funksjonsnedsettelser, sovjetiske krigsfanger, polakker, homofile, politiske motstandere og andre." },
    { t: "Folkemordet kom ikke brått. Det bygde på en lang historie med **antisemittisme** i Europa, og skjedde i trinn. Hvert trinn gjorde det neste mulig, og på hvert trinn var det noen som skrev lovene, førte listene og kjørte togene.", f: FIG.o_trinn() },
    { t: "Krigen gjorde politikken til massedrap. Fra sommeren 1941 ble jøder skutt i stort omfang i Øst-Europa. I januar 1942 møttes høye embetsmenn og SS-ledere i **Wannsee** ved Berlin for å samordne drapene i hele Europa. I leirer som **Auschwitz-Birkenau** ble folk drept bare fordi de var jøder.", f: F.tidslinje([[1935, "Nürnberglovene"], [1938, "Novemberpogromen"], [1941, "Massedrap i øst"], [1942, "Wannsee"], [1945, "Auschwitz frigjøres"]]) },
    { t: "**I Norge** levde det rundt 2100 jøder. 773 ble deportert, og færre enn 40 av dem overlevde. Ordren om å deportere kom fra okkupasjonsmakten, men norsk politi og norske embetsfolk utførte det meste av registreringen og arrestasjonene. Mer enn halvparten kom seg unna, de fleste til Sverige, ofte med hjelp fra motstandsfolk.", f: FIG.o_skjema() },
    { t: "**Hvordan var det mulig?** Historikere har lagt ulik vekt på Hitlers ideologi og planer, på hvordan byråkratier og konkurranse drev utviklingen videre, og på hvordan vanlige mennesker kunne delta eller se bort. De fleste i dag kombinerer forklaringene. Rasismen var forutsetningen for alt." },
    { t: "**Etterpå:** I 1948 fikk **folkemord** sin egen konvensjon i FN. I 1999 vedtok Stortinget et oppgjør for eiendommen som var tatt fra norske jøder, og i 2012 beklaget statsministeren at nordmenn deltok. Kunnskap om holocaust hjelper oss å kjenne igjen de første trinnene. Møter du hets i dag, kan du si fra til skolen, politiet eller en organisasjon du stoler på." }
  ],
  H: `1933 # Boikott av jøder # nazistene begynte å stenge jøder ute fra yrker og samfunnsliv
1935 # Nürnberglovene # tyske jøder mistet statsborgerrettighetene
1938 # Novemberpogromen # synagoger, hjem og butikker ble angrepet i Tyskland og Østerrike
1942 # Deportasjonene fra Norge # skipet «Donau» forlot Oslo med over 500 jøder om bord
1945 # Auschwitz frigjøres # sovjetiske soldater kom fram til leiren 27. januar
1948 # Folkemordkonvensjonen # FN vedtok en avtale om å forhindre og straffe folkemord
2012 # Beklagelsen # den norske statsministeren beklaget at nordmenn deltok i arrestasjonene`,
  B: `1 # holocaust # nazistenes folkemord på Europas jøder # shoah
1 # antisemittisme # hat mot eller fordommer mot jøder # antisemittismen
2 # folkemord # handlinger som skal ødelegge en gruppe mennesker helt eller delvis fordi de er den gruppen de er # folkemordet
2 # deportasjon # å sende mennesker ut av landet med tvang # deportasjonen|deportasjoner
2 # getto # avgrenset bydel der jøder ble tvunget til å bo # gettoen|gettoer|ghetto
3 # pogrom # voldelig angrep på en folkegruppe, ofte med myndighetenes støtte # pogromer|pogromen
3 # dehumanisering # å omtale eller behandle mennesker som om de ikke var mennesker # umenneskeliggjøring|dehumaniseringen
4 # restitusjon # å gi tilbake eller erstatte det som ble tatt med urett # restitusjonen
4 # holocaustfornektelse # å påstå mot bedre vitende at folkemordet ikke skjedde eller var lite # =`,
  Q: `1 # Hva var holocaust? # Nazistenes folkemord på Europas jøder # Et slag på østfronten i 1943|En fredsavtale etter andre verdenskrig|En okkupasjon av de nordiske landene # Rundt seks millioner jøder ble drept, og hele samfunn med språk og kultur ble utslettet.
1 # Hva betyr antisemittisme? # Hat mot eller fordommer mot jøder # Motstand mot krig og våpen|Motstand mot alle religioner|Kritikk av en bestemt lov # Antisemittismen er mye eldre enn nazismen og finnes fortsatt.
1 # Hvilken gruppe ble i tillegg til jødene utsatt for et folkemord av nazistene? # Rom og sinti # Tyske protestanter|Italienske bønder|Sveitsiske bankfolk # Hundretusener av rom og sinti ble drept. Folkemordet på dem fikk lenge lite oppmerksomhet.
1 # Hvilket skip førte over 500 jøder fra Oslo 26. november 1942? # «Donau» # «Fram»|«Restauration»|«Blücher» ~ Det var krigsskipet som ble senket ved Oscarsborg 9. april 1940. # Skipet gikk til Stettin, og derfra ble fangene fraktet med tog til Auschwitz.
2 # Se på tabellen fra Norge. Hvorfor var stemplingen i januar 1942 et viktig trinn? # Den gjorde det mulig å finne folk senere # Den ga jøder rett til å reise fritt|Den ble krevd av regjeringen i London|Den gjaldt alle som bodde i Norge # Registrering virker som papirarbeid, men var grunnlaget for arrestasjonene i oktober og november. # Hva skjedde ni måneder senere? # o_skjema
2 # Hvem gjennomførte de fleste arrestasjonene av jøder i Norge? # Norsk politi # Sovjetiske soldater|Britiske agenter|Svenske grensevakter # Statspolitiet, vanlig politi og andre norske folk deltok etter ordre. Derfor beklaget Norges statsminister og politiet dette i 2012.
2 # Hva var Nürnberglovene fra 1935? # Lover som fratok jøder rettigheter # Lover mot krigsforbrytelser ~ Det var Nürnbergprosessen etter krigen.|Lover som ga kvinner stemmerett|Lover om fred med nabolandene # Jøder var ikke lenger fulle borgere, og ekteskap mellom jøder og andre tyskere ble forbudt.
2 # Hvor flyktet de fleste norske jødene som berget livet? # Til Sverige # Til Danmark|Til Finland|Til Island # Flukten var farlig og avhengig av hjelpere. Fra høsten 1942 tok Sverige imot dem som kom over grensen.
3 # Les ungdommens dagbok. Hva viser kilden om samfunnet rundt? # Folk så hva som skjedde, men mange tidde # Ingen i byen la merke til at de var borte|Byen organiserte en stor protest samme dag|Butikken stengte fordi den gikk dårlig # Taushet kan komme av frykt, likegyldighet eller fordommer. Kilden svarer ikke på hvilken, men viser at det var synlig. # Hva gjorde folk dagen etter? # o_nabo
3 # Les intervjuet om flukten. Hvorfor sa ikke hjelperen hva han het? # Det beskyttet både ham og andre hjelpere # Han var redd for at familien ville betale|Han hadde glemt papirene sine hjemme|Det var forbudt å snakke norsk # Den som ble tatt, kunne ikke røpe det de ikke visste. Mange hjelpere er fortsatt ukjente. # Hva kunne skje hvis noen ble arrestert? # o_flukt
3 # Hvorfor er dehumanisering et viktig begrep når vi skal forklare folkemord? # Det gjør vold mot en gruppe lettere å godta # Det betyr at ofrene ikke hadde rettigheter|Det forklarer hvorfor krigen tok slutt|Det beskriver hvordan leirene ble bygd # Når språk gjør mennesker til en trussel eller en sykdom, svekkes sperrene mot å skade dem.
3 # Hvorfor var krigen en forutsetning for at folkemordet fikk et så stort omfang? # Den ga makt over millioner og skjulte det som skjedde # Den gjorde at antisemittismen oppsto for første gang|Den tvang Tyskland til å føre folkemord|Den ga jødene våpen til å starte et opprør # De fleste av ofrene bodde i Polen og Sovjetunionen, som ble okkupert. Krigen brøt også ned normer og innsyn.
34 # Noen historikere legger mest vekt på Hitlers plan, andre på hvordan systemet drev seg selv videre. Hva handler uenigheten om? # Hvordan beslutningene ble til # Om folkemordet virkelig har funnet sted|Hvor mange land Tyskland okkuperte|Om ofrene kunne ha hindret det # Folkemordet er et av historiens best dokumenterte. Uenigheten gjelder forklaringen, ikke om det skjedde.
4 # Hva skiller historisk uenighet fra holocaustfornektelse? # Uenighet bygger på kilder, fornektelse avviser dem # Uenighet er forbudt, mens fornektelse er tillatt|Fornektelse finnes bare i gamle lærebøker|Det er bare to ord for samme sak # Dokumenter, vitner, bilder, folketellinger og tilståelser peker samme vei. Fornektelse er propaganda, ikke forskning.
4 # «Vi gjorde bare papirarbeidet», sa mange embetsmenn. Hvorfor er det et svakt forsvar? # Uten registrene kunne ikke politiet ha funnet folk # Papirarbeid var forbudt under okkupasjonen|Embetsmenn hadde ikke lov til å skrive lister|Alle visste nøyaktig hva som skjedde i leirene # Folkemordet var delt i små oppgaver. Hver enkelt kunne se bort fra helheten, men bidro likevel til den. # Hva ble papirene brukt til?
4 # Hva var viktigst med restitusjonsoppgjøret i Norge i 1999? # Staten erkjente et økonomisk og moralsk ansvar # Staten krevde penger fra de overlevende|Alle eiendommer fra 1942 ble gitt tilbake|Saken ble avsluttet uten å bli behandlet # Et mindretall i utvalget viste at oppgjøret etter krigen hadde vært urettferdig. Stortinget fulgte mindretallet.
45 # I 1994 ble rundt 800 000 mennesker, de fleste tutsier, drept i Rwanda. Hvilket trekk går igjen fra trinnene i figuren? # Hets og registrering av hvem som hørte til gruppen # At landet var okkupert av en stormakt|At drapene skjedde i hemmelighet i leirer|At FN stanset det på et tidlig trinn # Radiostasjoner kalte folk «kakerlakker», og identitetskort viste gruppen. Hvert folkemord er ulikt, men de tidlige tegnene ligner. # Hvilke trinn kommer før volden? # o_trinn
5 # Stadig færre overlevende er igjen. Hvilken oppgave blir viktigere for historikere og skoler? # Å ta vare på og forklare vitnemålene # Å slutte å bruke personlige kilder|Å erstatte vitnene med oppdiktede bilder|Å overlate temaet til sosiale medier # Vitnemål må ledsages av kontekst og andre kilder. Falske bilder og sitater på nettet gjør kildekritikken enda viktigere.
5 # Et nettsted skriver at «begge sider av debatten» om holocaust bør høres. Hva er det beste svaret? # Et godt dokumentert faktum er ikke en meningssak # Alle synspunkter er like godt begrunnet|Temaet bør ikke undervises på skolen|Bare tyskere kan uttale seg om det # Vi kan diskutere årsaker, ansvar og minne. Å stille fornektelse opp som en likeverdig side gir propaganda troverdighet.`,
  P: `1 # Rundt seks millioner jøder ble drept i holocaust. # Holocaust rammet bare jøder som bodde i Tyskland.
1 # Antisemittisme fantes lenge før nazismen. # Antisemittisme oppsto i 1933.
2 # Norsk politi deltok i arrestasjonene i 1942. # Bare tyske soldater deltok i arrestasjonene i Norge.
2 # Over halvparten av jødene i Norge kom seg unna, de fleste til Sverige. # Ingen av jødene i Norge klarte å flykte.
3 # Folkemordet ble forberedt gjennom lover og registrering. # Folkemordet skjedde uten noen form for planlegging.
3 # Historikere er uenige om forklaringer, ikke om at det skjedde. # Historikere er uenige om holocaust fant sted.
4 # Ansvaret var spredt på mange, men forsvant ikke av den grunn. # Når mange deltar, har ingen av dem ansvar.
5 # Folkemordkonvensjonen skal både hindre og straffe folkemord. # Folkemord er fortsatt ikke forbudt i folkeretten.`,
  R: `234 # Sett hendelsene i rekkefølge. # Nürnberglovene tar rettigheter fra jøder i Tyskland|Synagoger angripes i novemberpogromen|Massedrapene begynner i øst|Embetsmenn møtes i Wannsee|«Donau» forlater Oslo|Leiren Auschwitz frigjøres # 1935, 1938, sommeren 1941, januar 1942, november 1942 og januar 1945.`,
  Y: `234 # Fordommer og hat mot jøder kalles [antisemittisme|liberalisme|nøytralitet]. Å sende mennesker ut av landet med tvang er [deportasjon|integrering|kapitulasjon]. Et forsøk på å utslette en gruppe er [folkemord|okkupasjon|boikott]. # Presise begreper hjelper oss å se forskjellen på trinnene.`,
  A: `345 # Koble rollen til handlingen. # Lovgiveren = Skrev loven som skilte grupper|Kontoristen = Førte registeret|Politimannen = Utførte arrestasjonen|Hjelperen = Skjulte en familie|Vitnet = Fortalte om det etterpå`,
  M: `345 # Tenkt innlegg på nettet i dag. Trykk på setningene som bygger på antisemittiske forestillinger. # Prisene har økt i år.|*De styrer bankene i hemmelighet, det vet alle.|Jeg skal stemme ved neste valg.|*Slike folk er aldri lojale mot landet de bor i.|Møtet er på biblioteket klokken seks. # Påstander om hemmelig makt og manglende lojalitet er gamle konspirasjonsteorier mot jøder. Å kjenne dem igjen gjør det lettere å si imot.`,
  S: [
    { g: "345", sp: "Hva slags kilde til holocaust er dette?", sp1: "Hva slags kilde er dette?", k: ["Fra gjerningssiden", "Fra dem som ble rammet", "Fra andre vitner"], hint: "Hvem laget kilden, og hvilken rolle hadde de?", t: `0 # Referatet fra møtet i Wannsee
0 # Politiets lister over arresterte
0 # Et rundskriv om å stemple pass
1 # Dagboken til en jødisk ungdom i skjul
1 # Et brev kastet fra et tog
1 # Et intervju med en overlevende
2 # Rapporten til en utenlandsk diplomat
2 # Notatene til en nabo
2 # Fotografier tatt av soldatene som frigjorde leiren` },
    { g: "234", sp: "Hvilket ledd i utviklingen hører dette til?", sp1: "Hvilket ledd hører dette til?", k: ["Hets og fordommer", "Lover og registrering", "Deportasjon og drap"], t: `0 # Aviser gir jøder skylden for krisen
0 # Karikaturer i ukeblader
0 # Taler om «fremmede» i samfunnet
1 # Pass stemples med J
1 # Jødiske leger mister retten til å arbeide
1 # Bedrifter må melde fra om jødiske eiere
2 # «Donau» forlater havnen i Oslo
2 # Massedrap i Øst-Europa fra 1941
2 # Leiren Auschwitz-Birkenau` }
  ],
  X: [["123", .7, landK("europa", [["PL", "Auschwitz lå i et område som var okkupert av Tyskland. I hvilket land ligger stedet?", "Leiren lå i det okkuperte Polen. Den var tysk, så uttrykket «polsk leir» er misvisende."], ["SE", "Til hvilket land flyktet de fleste jødene som kom seg ut av Norge?", "Sverige var nøytralt og tok imot over tusen jødiske flyktninger fra Norge."], ["DE", "I hvilket land ble Nürnberglovene innført i 1935?", "De ble kunngjort på nazistpartiets møte i Nürnberg i Tyskland."]])]]
});

/* ============================== DEN KALDE KRIGEN ============================== */
FIG.c_us = () => kilde("Vi må hjelpe frie folk som står imot forsøk på å bli underlagt av væpnede mindretall eller press utenfra.", "Gjengitt med våre ord", "Hovedtanken i Truman-doktrinen", "mars 1947");
FIG.c_ussr = () => kilde("Amerikanerne kaller det hjelp. Men lånene følger med regler, og reglene lages i Washington. Dette er en måte å kjøpe seg makt i Europa på.", "avis", TENKT + "sovjetisk avis", "sommeren 1947");
FIG.c_begge = () => toKilder(FIG.c_us(), FIG.c_ussr());
FIG.c_norge = () => kilde("Vi er med i alliansen fordi vi husker 9. april. Men vi har også en nabo i øst. Derfor vil vi ikke ha fremmede baser her så lenge det er fred.", "Fra en tale", TENKT + "norsk politiker", "1949");
FIG.c_muren = () => kilde("Søsteren min bor fem gater unna. I går kunne jeg sykle dit. I dag er det piggtråd, og vi vinker fra hvert vårt vindu.", "dagbok", TENKT + "ungdom i Berlin", "august 1961");
hist({
  id: "sf13-kald", navn: "Den kalde krigen", ikon: "🛰️", om: "To supermakter, atomvåpen og en verden delt i blokker, med Norge i skjæringspunktet.",
  forklar: () => [
    { t: "I 1945 hadde USA og Sovjetunionen vunnet krigen sammen. To år senere var de motstandere. **Den kalde krigen** er navnet på rivaliseringen mellom dem fram til 1991. De gikk aldri til direkte krig mot hverandre, men den ble utkjempet i andre land, i verdensrommet og i folks hoder.", f: spalter([["USA og Vest", "bla", ["Markedsøkonomi", "Flere partier", "NATO fra 1949"]], ["Sovjetunionen og Øst", "rod", ["Statlig planøkonomi", "Ett parti", "Warszawapakten fra 1955"]]]) },
    { t: "**Hvem startet?** Tradisjonelt ble Sovjetunionens ekspansjon i Øst-Europa pekt ut. Fra 1960-årene la **revisjonister** vekt på USAs økonomiske interesser. Senere har mange sett på gjensidig mistillit: Det den ene så på som forsvar, så den andre som angrep.", f: FIG.c_begge() },
    { t: "**Kriser og opptrapping:** Berlinblokaden, Koreakrigen, Berlinmuren og **Cubakrisen** i 1962, da verden var nær en atomkrig. Begge sider hadde nok våpen til å utslette den andre. Denne **terrorbalansen** hindret kanskje storkrig, men mange små og store kriger ble ført i andre land.", f: F.tidslinje([[1949, "NATO"], [1961, "Berlinmuren"], [1962, "Cubakrisen"], [1975, "Helsinki-avtalen"], [1989, "Muren faller"]]) },
    { t: "**Norge** ble med i NATO i 1949, men tillot ikke faste utenlandske baser i fredstid. Slik ville man både avskrekke og berolige naboen i øst. Hjemme ble kommunister og andre på venstresiden overvåket. I 1996 slo **Lund-kommisjonen** fast at deler av overvåkingen hadde vært ulovlig.", f: FIG.c_norge() },
    { t: "**Slutten** kom raskt. Sovjetunionen hadde økonomiske problemer, **Gorbatsjov** åpnet for reformer fra 1985, og folk i Øst-Europa krevde frihet. Muren falt 9. november 1989, og Sovjetunionen ble oppløst i desember 1991. De fleste omveltningene skjedde uten store tap av liv." },
    { t: "**Pass på:** «Den kalde krigen» var ikke kald for alle. I Korea, Vietnam, Afghanistan og Angola døde millioner. Navnet er laget ut fra Europas og Nord-Amerikas ståsted." }
  ],
  H: `1947 # Truman-doktrinen # USA lovet støtte til land som sto imot kommunismen
1949 # NATO stiftes # Norge ble med i en vestlig forsvarsallianse
1955 # Warszawapakten # Sovjetunionen og land i Øst-Europa dannet en militærallianse
1961 # Berlinmuren # Øst-Tyskland stengte grensen gjennom Berlin
1962 # Cubakrisen # sovjetiske raketter på Cuba førte verden nær en atomkrig
1975 # Vietnamkrigen slutter # Vietnam ble samlet under kommunistisk styre
1989 # Muren faller # grensene i Berlin ble åpnet etter store protester
1991 # Sovjet oppløses # femten selvstendige stater kom i stedet for Sovjetunionen`,
  B: `1 # supermakt # stat med militær og politisk makt over hele verden # supermakter|supermakten
1 # NATO # vestlig forsvarsallianse stiftet i 1949 # =
2 # jernteppet # navnet på det skarpe skillet mellom Øst- og Vest-Europa # =
2 # stedfortrederkrig # krig der stormakter støtter hver sin side uten å kjempe direkte mot hverandre # stedfortrederkriger|proxykrig
2 # terrorbalanse # at to parter ikke tør å angripe fordi begge ville blitt ødelagt # terrorbalansen
3 # oppdemmingspolitikk # USAs mål om å hindre at kommunismen spredte seg # oppdemning|containment
3 # avspenning # periode med mindre uro og flere avtaler mellom supermaktene # avspenningen|détente
3 # basepolitikken # Norges linje om ikke å ha faste utenlandske baser i fredstid # baseerklæringen
4 # perestrojka # Gorbatsjovs omlegging av den sovjetiske økonomien # =
4 # glasnost # Gorbatsjovs politikk for større åpenhet # =`,
  Q: `1 # Hvilke to stater var supermaktene i den kalde krigen? # USA og Sovjetunionen # Storbritannia og Tyskland|Kina og Japan|Frankrike og Italia # De to hadde atomvåpen, store allianser og hver sin modell for samfunnet.
1 # Når ble Norge medlem av NATO? # 1949 # 1945 ~ Da ble Norge med i FN.|1961|1989 # Norge var ett av tolv land som stiftet alliansen.
1 # Hvilken by var delt av en mur fra 1961 til 1989? # Berlin # Wien|Moskva|Praha # Muren skulle hindre at innbyggere i Øst-Tyskland flyktet til vest.
1 # Hvorfor kalles den kalde krigen «kald»? # Partene kjempet ikke direkte mot hverandre # Den ble for det meste utkjempet i Arktis|Ingen mennesker døde i konfliktene|Den foregikk nesten bare om vinteren # Navnet er omstridt, fordi millioner døde i kriger der supermaktene støttet hver sin side.
2 # Hva var saken i Cubakrisen i 1962? # Sovjetiske atomraketter på Cuba # Et amerikansk angrep på Berlin|En strid om sukkerpriser|Cubas ønske om å bli med i NATO # Etter tretten dager ble rakettene trukket tilbake mot at USA lovet å ikke angripe Cuba, og i hemmelighet å fjerne raketter fra Tyrkia.
2 # Hva var Marshallhjelpen? # Amerikansk støtte til gjenreising i Europa # Sovjetisk mathjelp til nye stater i Afrika|Et norsk lån til Storbritannia etter krigen|En fredsavtale mellom USA og Japan # Hjelpen gjenreiste økonomien, men bandt også Vest-Europa tettere til USA. Sovjetunionen sa nei på vegne av Øst-Europa.
2 # Les den norske politikeren fra 1949. Hvilke to hensyn balanseres? # Trygghet i alliansen og ro overfor naboen # Lavere skatt og flere arbeidsplasser|Nøytralitet og støtte til Tyskland|Lojalitet til Sverige og til Danmark # Historikere bruker ordene avskrekking og beroligelse om denne balansen. # Hvorfor husker taleren 9. april? # c_norge
2 # Hva skjedde i Ungarn i 1956 og Tsjekkoslovakia i 1968? # Sovjetiske styrker slo ned reformer # Landene ble medlemmer av NATO|Landene innførte frie valg|USA sendte soldater dit # Sovjetunionen tillot ikke at land i Østblokken gikk sin egen vei. Mange flyktet, og Norge tok imot ungarske flyktninger.
3 # Les de to kildene fra 1947. Hva er forskjellen på hvordan de forklarer USAs rolle? # Den ene ser hjelp, den andre ser maktbruk # Den ene er for krig, den andre er for fred|Begge mener at USA burde holde seg hjemme|Begge støtter kommunismen i Øst-Europa # Samme politikk får motsatt mening ut fra avsenderens ståsted. Historikeren må bruke begge. # Hva kalles lånene i hver av dem? # c_begge
3 # Les dagboken fra Berlin. Hva får vi fram her som et kart ikke viser? # Hvordan politikken grep inn i familier # Hvor lang muren var|Hvem som ga ordren om å bygge den|Hvor mange som prøvde å flykte # Personlige kilder viser erfaringer. Tall og ordrer må hentes fra andre kilder. # Hva har endret seg siden i går? # c_muren
3 # Hvordan forklarer revisjonistene starten på den kalde krigen? # Med USAs økonomiske interesser # Med Sovjetunionens ønske om verdensherredømme|Med Tysklands planer om en ny krig|Med at FN ble oppløst # De skrev ofte i skyggen av Vietnamkrigen, da mange var kritiske til amerikansk utenrikspolitikk.
3 # Hvorfor valgte Norge å begrense alliert virksomhet nær grensen til Sovjetunionen? # For å unngå at naboen følte seg truet # Fordi NATO ikke ønsket øvelser i nord|Fordi Finland krevde det i en avtale|Fordi området var under sovjetisk styre # Dette kalles selvpålagte begrensninger. De skulle dempe uroen i et område der de to blokkene møttes.
34 # Hvilken svakhet har uttrykket «terrorbalansen hindret krig»? # Vi kan ikke vite hva som hadde skjedd uten den # Det fantes ikke atomvåpen før 1991|Det var krig mellom USA og Sovjetunionen i 1962|Begge parter hadde avskaffet våpnene sine # Fraværet av krig kan ha flere årsaker. Flere ganger var det tilfeldigheter og enkeltpersoner som hindret katastrofe.
4 # Hva viste Lund-kommisjonen i 1996? # At staten hadde overvåket borgere ulovlig # At Norge hadde hatt atomvåpen på egen jord|At Sovjetunionen hadde okkupert Finnmark|At ingen nordmenn hadde vært kommunister # Frykt for en ytre fiende gikk ut over rettssikkerheten hjemme. Saken er et eksempel på at også demokratier kan bryte egne regler.
4 # Hvordan påvirket den kalde krigen frigjøringen av kolonier? # Supermaktene støttet hver sin part # Supermaktene holdt seg helt utenfor|Alle nye stater ble med i NATO|Koloniene ble gitt til Sovjetunionen # I blant annet Angola og Vietnam ble lokale konflikter lengre og blodigere. Noen stater valgte å være alliansefrie.
4 # Hvilken forklaring på slutten av den kalde krigen legger vekt på aktører nedenfra? # Protestene til vanlige folk i Øst-Europa # Fallet i oljeprisen i 1980-årene|Kostnadene ved våpenkappløpet|Gorbatsjovs reformer i partiet # Solidaritet i Polen og demonstrasjonene i Leipzig presset fram endring. De andre legger vekt på strukturer eller en leder på toppen.
45 # I 1990-årene skrev noen at historien var «slutt», og at det liberale demokratiet hadde seiret. Hvordan kan en historiker vurdere påstanden i dag? # Som en kilde til stemningen etter 1989 # Som et bevis på at konflikter er over|Som en tekst uten noen verdi|Som en spådom som ikke kan diskuteres # Tekster om samtiden blir kilder til samtidens håp og frykt. Senere kriger og autoritære regimer viser at utviklingen ikke var avgjort.
5 # Hva er mest forskjellig mellom den kalde krigen og dagens rivalisering mellom USA og Kina? # Økonomiene er langt tettere vevd sammen # Begge land har atomvåpen nå|Det finnes militære allianser nå|Rivaliseringen gjelder også teknologi # De tre andre er likheter. God bruk av analogier viser både hva som ligner, og hva som er nytt.
5 # En elev skriver: «Vietnamkrigen var bare en krig mellom USA og Sovjetunionen.» Hva mangler? # Vietnamesernes egen kamp og egne mål # Opplysninger om været og terrenget|Navnet på alle amerikanske generaler|Kinas grenser i middelalderen # Krigen handlet også om frigjøring fra kolonistyre og om hvem som skulle styre landet. Lokale aktører er ikke brikker.`,
  P: `1 # Norge var med på å stifte NATO. # Norge var medlem av Warszawapakten.
1 # Berlinmuren falt i 1989. # Berlinmuren falt i 1945.
2 # Norge hadde felles grense med Sovjetunionen. # Norge lå langt fra Sovjetunionen og var ikke berørt.
2 # Millioner døde i kriger knyttet til den kalde krigen. # Ingen døde på grunn av den kalde krigen.
3 # Marshallhjelpen hadde både økonomiske og politiske mål. # Marshallhjelpen hadde ingen politiske mål.
3 # Norge sa nei til faste utenlandske baser i fredstid. # Norge ba om sovjetiske baser i Finnmark.
4 # Historikere er uenige om hvem som startet den kalde krigen. # Alle historikere mener at USA alene startet den kalde krigen.
5 # Navnet «kald krig» er preget av et europeisk og amerikansk ståsted. # Navnet «kald krig» ble laget i Vietnam.`,
  R: `234 # Sett hendelsene i rekkefølge. # Marshallhjelpen settes i gang|NATO stiftes|Berlinmuren bygges|Cubakrisen|Gorbatsjov blir leder i Sovjetunionen|Muren faller # 1948, 1949, 1961, 1962, 1985 og 1989.`,
  A: `234 # Koble forklaringsretningen til hovedtanken. # Tradisjonalistene = Sovjetunionens ekspansjon startet konflikten|Revisjonistene = USAs økonomiske interesser drev den fram|Postrevisjonistene = Begge parter bidro, ofte av mistillit|Nyere global historie = Afrika, Asia og Latin-Amerika må med`,
  Y: `23 # Norge var medlem av [NATO|Warszawapakten|Folkeforbundet], men ville ikke ha [faste baser|medlemmer|soldater] fra andre land i fredstid. Slik ble alliansen [avskrekkende|usynlig|frivillig], uten å virke truende på Sovjetunionen. # Balansen preget norsk politikk gjennom hele perioden.
45 # Når den ene parten ruster opp for å føle seg trygg, kan den andre føle seg [mindre trygg|tryggere|nøytral] og gjøre det samme. Dette kalles et [sikkerhetsdilemma|kriseforlik|fredsutbytte]. # Begrepet forklarer hvordan to parter kan havne i et våpenkappløp uten at noen ønsker krig.`,
  M: `345 # Tenkt avisartikkel, 1983. Trykk på setningene som er påvirkning, ikke nyheter. # Øvelsen begynte mandag morgen.|*Bare en naiv drømmer tror på fredsviljen deres.|Tretti fly deltok.|*De forstår ikke annet språk enn styrke.|Protestmarsjen samlet flere tusen i Oslo. # De to setningene bygger et fiendebilde uten å vise til kilder. Slikt språk fantes på begge sider.`,
  S: [
    { g: "123", sp: "Hører dette til Vestblokken eller Østblokken?", sp1: "Vestblokken eller Østblokken?", k: ["Vestblokken", "Østblokken"], t: `0 # NATO
1 # Warszawapakten
0 # Marshallhjelpen
1 # Statlig planøkonomi
0 # Norge og Danmark
1 # Polen og Ungarn
0 # Flere partier ved valg
1 # Øst-Tyskland
1 # Bare ett parti har makt` },
    { g: "345", sp: "Førte hendelsen til opptrapping eller avspenning?", sp1: "Opptrapping eller avspenning?", k: ["Opptrapping", "Avspenning"], t: `0 # Sovjetiske raketter blir oppdaget på Cuba
1 # Direkte linje mellom Moskva og Washington
0 # Krigen i Korea bryter ut
1 # Avtaler om å begrense antall raketter
0 # Sovjetunionen går inn i Afghanistan i 1979
1 # Helsinki-avtalen i 1975
0 # Blokaden av Vest-Berlin
1 # Gorbatsjov trekker styrker ut av Øst-Europa` }
  ],
  X: [["1234", 1, landK("verden", [["CU", "Hvor fant en amerikansk flyvning sovjetiske raketter i 1962?", "Cuba ligger bare rundt 150 kilometer fra Florida."], ["VN", "I hvilket land sluttet en lang krig i 1975 med at nord og sør ble samlet?", "USA trakk ut soldatene i 1973. Landet ble formelt samlet i 1976."], ["AF", "Hvilket land gikk sovjetiske styrker inn i ved årsskiftet 1979–80?", "Krigen i Afghanistan varte til 1989 for Sovjetunionen."], ["AO", "Hvilken tidligere portugisisk koloni i Afrika fikk en lang borgerkrig der supermaktene støttet hver sin side?", "Krigen i Angola begynte i 1975 og varte til 2002."]])]],
  rask: `Vestlig forsvarsallianse # NATO # EFTA|FN|OPEC|EF
Allianse i øst # Warszawapakten # NATO|Folkeforbundet|EFTA
NATO stiftet # 1949 # 1939|1945|1955|1961
Muren bygd # 1961 # 1945|1949|1975|1989
Muren falt # 1989 # 1991|1975|1961|1968
Raketter på # Cuba # Island|Malta|Haiti|Kypros
Sovjet oppløst # 1991 # 1989|1985|1979|1975
Sovjetisk reformleder # Gorbatsjov # Stalin|Bresjnev|Lenin`
});

/* ============================== AVKOLONISERING ============================== */
FIG.q_tabell = () => F.tabell([["Land", "Fritt fra", "År"], ["India", "Storbritannia", "1947"], ["Ghana", "Storbritannia", "1957"], ["Algerie", "Frankrike", "1962"], ["Mosambik", "Portugal", "1975"], ["Namibia", "Sør-Afrika", "1990"]]);
FIG.q_grense = () => kilde("Grensen ble offentliggjort to dager etter festen. Da fikk vi vite at huset vårt lå på feil side. Vi pakket det vi kunne bære.", "intervju", TENKT + "kvinne fra Punjab", "om august 1947");
FIG.q_min = () => kilde("Overføring av makt må skje i ordnede former og når folket er modent for det. En for rask selvstendighet vil bare skape kaos.", "Fra en rapport", TENKT + "tjenestemann i et kolonidepartement", "1953");
FIG.q_leder = () => kilde("De sier at vi må vente til vi er modne. Hvem spurte om de var modne til å styre oss? Man lærer frihet ved å bruke den.", "Fra en tale", TENKT + "leder i en frigjøringsbevegelse", "1954");
FIG.q_begge = () => toKilder(FIG.q_min(), FIG.q_leder());
hist({
  id: "sf13-avkolonisering", navn: "Avkolonisering", ikon: "🕊️", om: "Hvordan imperiene falt, og hva de nye statene arvet.",
  forklar: () => [
    { t: "I 1945 levde flere hundre millioner mennesker i kolonier. Tretti år senere var nesten alle blitt selvstendige stater. **Avkoloniseringen** er en av de største politiske endringene i det tjuende århundret, og FN gikk fra 51 til over 140 medlemmer på samme tid.", f: FIG.q_tabell() },
    { t: "**Hvorfor nå?** Krigen hadde svekket kolonimaktene. Frigjøringsbevegelser var blitt sterke og brukte prinsippet om folkenes selvbestemmelse. Både USA og Sovjetunionen var kritiske til de gamle imperiene, og det ble dyrere å holde på makten enn å gi den fra seg.", f: F.flyt(["Svekkede kolonimakter", "Organiserte frigjøringsbevegelser", "Støtte fra FN og supermakter", "Selvstendighet"], { farger: ["graa", "gronn", "bla", "gul"] }) },
    { t: "Veiene var ulike. I **India** ledet Gandhi og andre en massebevegelse som la vekt på ikkevold. Men delingen i India og Pakistan i 1947 førte til at over ti millioner flyktet, og svært mange ble drept. I **Algerie** var frigjøringskrigen fra 1954 til 1962 lang og brutal.", f: FIG.q_grense() },
    { t: "**1960** kalles Afrikaåret, fordi 17 land ble selvstendige. De nye statene arvet grenser trukket av andre, økonomier bygd for eksport og få med høyere utdanning. I tillegg blandet stormaktene seg inn. Noen land bygde likevel opp skoler, helsevesen og demokratier på kort tid.", f: F.tidslinje([[1947, "India og Pakistan"], [1957, "Ghana"], [1960, "Afrikaåret"], [1975, "Angola og Mosambik"], [1994, "Apartheid slutt"]]) },
    { t: "I **Sør-Afrika** satt et hvitt mindretall med makten. Fra 1948 ble raseskillet, **apartheid**, satt i system. Motstanden, der ANC og Nelson Mandela ble kjent over hele verden, og internasjonale boikotter førte fram til frie valg i 1994. Norge støttet frigjøringsbevegelser i det sørlige Afrika." },
    { t: "**Pass på:** Selvstendighet ble ikke «gitt» av snille kolonimakter. Den ble heller ikke vunnet på samme måte overalt. Og kolonitidens følger tok ikke slutt den dagen flagget ble byttet." }
  ],
  H: `1947 # India og Pakistan # det britiske India ble delt i to selvstendige stater
1954 # Krig i Algerie # en åtte år lang frigjøringskrig mot Frankrike begynte
1955 # Bandungkonferansen # 29 asiatiske og afrikanske stater møttes for å samarbeide
1957 # Ghana fritt # Ghana ble selvstendig og en inspirasjon for resten av Afrika
1960 # Afrikaåret # 17 land i Afrika ble selvstendige på ett år
1975 # Portugals kolonier fri # Angola og Mosambik ble selvstendige
1994 # Frie valg i Sør-Afrika # Nelson Mandela ble president etter det første valget der alle kunne stemme`,
  B: `1 # avkolonisering # prosessen der kolonier blir selvstendige stater # avkoloniseringen
1 # apartheid # raseskillepolitikken i Sør-Afrika fra 1948 # =
2 # ikkevold # å kjempe for endring uten å bruke vold # ikke-vold
2 # selvbestemmelsesrett # et folks rett til å avgjøre sin egen framtid # selvbestemmelsesretten|selvbestemmelse
3 # nykolonialisme # at tidligere kolonier fortsatt blir styrt utenfra gjennom økonomi og politikk # neokolonialisme|nykolonialismen
3 # panafrikanisme # tanken om at afrikanske folk har felles interesser og bør samarbeide # panafrikanismen
3 # alliansefri # som ikke hører til noen av de militære blokkene # alliansefrie
4 # postkolonial # som gjelder tiden etter kolonistyret og sporene det har satt # postkolonialt|postkolonialisme`,
  Q: `1 # Hva betyr avkolonisering? # At kolonier blir selvstendige stater # At kolonimakter tar nye områder|At to kolonier slås sammen til én|At en koloni får ny guvernør # De fleste koloniene ble selvstendige mellom 1945 og 1975.
1 # Hvem ble det mest kjente ansiktet på ikkevoldskampen i India? # Mahatma Gandhi # Nelson Mandela ~ Han kjempet mot apartheid i Sør-Afrika.|Kwame Nkrumah ~ Han ledet Ghana.|Ho Chi Minh ~ Han ledet kampen i Vietnam. # Gandhi brukte boikott, marsjer og sivil ulydighet mot britisk styre.
1 # Hvorfor kalles 1960 Afrikaåret? # 17 land i Afrika ble selvstendige # Alle land i Afrika fikk felles valuta|De olympiske leker ble holdt i Afrika|Kolonimaktene delte Afrika mellom seg ~ Det skjedde på 1880-tallet. # Blant landene var Nigeria, Senegal, Somalia og dagens DR Kongo.
1 # Hva var apartheid? # Et system for raseskille i Sør-Afrika # En frigjøringsbevegelse i Algerie|En handelsavtale mellom Afrika og Europa|Et politisk parti i India # Loven bestemte hvor folk kunne bo, gå på skole og arbeide ut fra «rase».
2 # Se på tabellen. Hvilken av de europeiske kolonimaktene der ga slipp sist? # Portugal # Storbritannia|Frankrike|Belgia ~ Landet står ikke i tabellen. # Portugal var et diktatur som nektet å gi slipp. Etter en revolusjon hjemme i 1974 ble koloniene frie. # Sammenlign årstallene for europeiske stater. # q_tabell
2 # Hva førte delingen av det britiske India til i 1947? # Millioner flyktet over de nye grensene # Britene overtok også Kina|Landet ble samlet under én religion|Gandhi ble konge i Pakistan # Hinduer, muslimer og sikher flyktet i hver sin retning. Svært mange døde av vold og sykdom. Anslagene går fra 200 000 til to millioner.
2 # Hvorfor var det lettere å kreve selvstendighet etter 1945 enn før? # Kolonimaktene var svekket av krigen # Det fantes ingen frigjøringsbevegelser før 1945|Kolonimaktene hadde glemt koloniene|USA hadde overtatt alle kolonier # Mange hadde kjempet for friheten i Europa og forventet det samme hjemme.
2 # Hva var målet med Bandungkonferansen i 1955? # Samarbeid mellom nye stater utenfor blokkene # Å dele Afrika mellom europeiske land ~ Det skjedde i Berlin.|Å gi kolonier tilbake til Frankrike|Å opprette NATO i Asia # Møtet i Indonesia ble et symbol på at tidligere koloniserte folk ville ha sin egen stemme i verden.
3 # Les intervjuet fra Punjab. Hva forteller kilden om hvordan grensen ble til? # Den ble kjent først etter selvstendigheten # Den fulgte et ønske fra innbyggerne|Den var kjent i mange år på forhånd|Den gikk gjennom et område der ingen bodde # Grenselinjen ble trukket av en britisk jurist på få uker. Manglende planlegging gjorde volden verre. # Når fikk familien vite det? # q_grense
3 # Les tjenestemannen og frigjøringslederen. Hva er de uenige om? # Hvem som kan avgjøre når et folk er klart # Om selvstendighet noen gang bør komme|Om kolonien ligger i Afrika eller i Asia|Om kaos er bedre enn orden # «Moden» var et vanlig ord i kolonispråket. Lederen snur det og spør hvem som har gitt kolonimakten retten til å dømme. # Hvilket ord går igjen i begge kildene? # q_begge
3 # Hvorfor ble frigjøringen av Algerie mer voldelig enn i mange andre franske kolonier? # Rundt en million europeere bodde der # Landet hadde ingen frigjøringsbevegelse|Frankrike ga kolonien fra seg med en gang|Algerie hadde aldri vært en koloni # Algerie ble regnet som en del av Frankrike, og nybyggerne motsatte seg endring. Volden rammet særlig algeriske sivile.
3 # Hva mener vi med nykolonialisme? # Avhengighet gjennom økonomi og politisk press # At kolonier får nye innbyggere fra Europa|At et land selv velger å bli koloni igjen|At to nabostater går sammen i en union # Et land kan ha eget flagg og FN-sete, men likevel ha lite kontroll over ressurser, lån og handel.
34 # Hvorfor beholdt de fleste nye afrikanske statene grensene fra kolonitiden? # De fryktet at endringer ville skape nye kriger # Grensene fulgte folkegruppene svært nøyaktig|Kolonimaktene hadde forbudt all endring|Ingen visste hvem som hadde trukket dem # Afrikanske ledere ble i 1964 enige om å respektere grensene. Det hindret mange grensekriger, men ikke alle indre konflikter.
4 # Da Kongo ble selvstendig i 1960, hadde landet svært få innbyggere med universitetsutdanning. Hva sier det om det belgiske styret? # Det hadde ikke forberedt landet på selvstyre # Det hadde satset på skoler for alle|Kongoleserne ønsket ikke utdanning|Belgia hadde aldri hatt ansvar der # Staten manglet leger, jurister og offiserer. I tillegg blandet Belgia og supermaktene seg inn i konflikten som fulgte.
4 # Hvordan bidro forhold utenfor Sør-Afrika til at apartheid falt? # Boikott og isolasjon svekket regimet # FN innførte apartheid i nabolandene|Sovjetunionen okkuperte landet i 1990|Verden tok først avstand etter 1994 # Internasjonalt press virket sammen med streiker, protester og kostnadene ved undertrykkelsen inne i landet. Slutten på den kalde krigen spilte også inn.
4 # Hvorfor sier mange historikere «avkolonisering» og ikke «selvstendighet» om hele prosessen? # Ordet dekker også økonomi, kultur og tanker # Selvstendighet fikk ingen av landene i praksis|Ordet betyr at kolonimakten kom tilbake|Selvstendighet gjelder bare for europeiske land # En stat kan bli selvstendig på én dag. Å endre språk, lærebøker, eiendomsforhold og tankemåter tar lengre tid.
45 # Museer i Europa diskuterer om gjenstander fra kolonitiden skal leveres tilbake. Hvilket spørsmål er mest historiefaglig? # Hvordan kom gjenstanden til museet? # Hvor mange besøker utstillingen i året?|Hvor mye er gjenstanden verdt på auksjon?|Hvilken farge kler utstillingen best? # Proveniens, altså eierhistorien, viser om gjenstanden ble kjøpt, gitt eller tatt med makt. Svaret er grunnlag for den etiske debatten.
5 # En politiker sier: «De fikk friheten i 1960, så dagens problemer er deres egen feil.» Hvilket svar er mest nyansert? # Både arven fra kolonitiden og senere valg må med # Alle problemer skyldes bare kolonimaktene|Kolonitiden er for lenge siden til å bety noe|Nye stater kan aldri klandres for noe # Historisk forklaring veier strukturer og aktører. Verken «alt er kolonienes skyld» eller «ingenting er det» tåler kildene.
5 # Hvilken sammenligning mellom Ghana og Algerie gir best innsikt i hvorfor avkoloniseringen ble så ulik? # Antall nybyggere og kolonimaktens interesser # Avstanden fra Europa målt i kilometer|Fargene som ble valgt i flagget|Alderen på lederne da landet ble fritt # Ghana hadde få europeiske nybyggere, og Storbritannia forhandlet. Algerie hadde mange, og Frankrike så landet som sitt eget. # Hva var ulikt i de to koloniene?`,
  P: `1 # India ble selvstendig i 1947. # India ble selvstendig i 1914.
1 # Mange land i Afrika ble selvstendige i 1960. # Alle land i Afrika var selvstendige i 1914.
2 # Avkoloniseringen var fredelig noen steder og voldelig andre steder. # Alle kolonier ble selvstendige uten vold.
2 # Apartheid tok slutt etter både indre motstand og press utenfra. # Apartheid tok slutt uten at noen hadde gjort motstand.
3 # De nye statene arvet ofte grenser trukket av kolonimakter. # De nye statene tegnet alle grensene på nytt.
3 # Den kalde krigen påvirket mange av de nye statene. # Den kalde krigen var over før avkoloniseringen begynte.
4 # Økonomisk avhengighet kunne fortsette etter selvstendigheten. # Selvstendighet gjorde alle land økonomisk uavhengige med en gang.
5 # Kolonitiden er én av flere forklaringer på problemer i dag. # Kolonitiden forklarer alt som skjer i tidligere kolonier.`,
  R: `234 # Sett landene i rekkefølge etter når de ble selvstendige. Det første skal øverst. # India|Ghana|Algerie|Mosambik|Namibia # 1947, 1957, 1962, 1975 og 1990.`,
  A: `23 # Koble lederen til landet. # Mahatma Gandhi = India|Kwame Nkrumah = Ghana|Ho Chi Minh = Vietnam|Nelson Mandela = Sør-Afrika|Jomo Kenyatta = Kenya|Patrice Lumumba = Kongo`,
  Y: `234 # India brukte i stor grad [ikkevold|lynkrig|atomvåpen] mot britene. I Algerie ble det en lang [krig|folkeavstemning|union]. Likevel hadde begge et felles mål: [selvstendighet|nye kolonier|medlemskap i NATO]. # Midlene avhang av kolonimaktens svar, antall nybyggere og bevegelsens egne valg.`,
  M: `345 # Tenkt pressemelding fra en kolonimakt, 1955. Trykk på setningene som gjør frigjøringskampen til et ordensproblem i stedet for et politisk krav. # Portforbudet gjelder fra klokken 20.|*Noen få bråkmakere har forstyrret roen.|Skolene er stengt til mandag.|*Folk flest er fornøyde og vil bare ha arbeidsro.|To aviser er stanset. # «Bråkmakere» og «fornøyde folk flest» gjør et bredt krav lite. At aviser stanses og skoler stenges, tyder på at motstanden var større.`,
  S: [
    { g: "234", sp: "Hva slags årsak til avkoloniseringen er dette?", sp1: "Hva slags årsak er dette?", k: ["I kolonien", "I kolonimakten", "Internasjonalt"], t: `0 # Masseprotester og streiker
0 # Partier som krever selvstyre
0 # Soldater som vender hjem med nye krav
1 # Økonomien er svekket etter krigen
1 # Velgerne vil ikke betale for nye kriger
1 # En revolusjon i Portugal i 1974
2 # FN støtter folkenes selvbestemmelse
2 # USA og Sovjetunionen kritiserer imperiene
2 # Andre lands frigjøring gir inspirasjon` },
    { g: "345", sp: "Hvordan var arven fra kolonitiden på dette området?", sp1: "Hva slags arv fra kolonitiden er dette?", k: ["Politisk", "Økonomisk", "Kulturell"], t: `0 # Grenser som deler folkegrupper
0 # En sentral stat som er vant til å styre med tvang
0 # Få med erfaring fra valgte organer
1 # Avhengighet av én eksportvare
1 # Jernbaner som bare går til kysten
1 # Utenlandske selskaper eier gruvene
2 # Kolonimaktens språk brukes i skolen
2 # Lærebøker begynner med europeernes ankomst
2 # Gjenstander står på museer i Europa` }
  ],
  X: [["1234", 1.2, landK("afrika", [["GH", "Hvilken britisk koloni ble selvstendig i 1957 med Kwame Nkrumah som leder?", "Ghana het Gullkysten under britisk styre."], ["DZ", "Hvor varte frigjøringskrigen mot Frankrike fra 1954 til 1962?", "Algerie ligger ved Middelhavet i Nord-Afrika."], ["ZA", "Hvilket land hadde apartheid fram til 1990-årene?", "Sør-Afrika fikk sine første valg for alle i 1994."], ["KE", "Hvor slo britene ned Mau Mau-opprøret i 1950-årene?", "Kenya ble selvstendig i 1963. I 2013 uttrykte den britiske regjeringen beklagelse for overgrepene."], ["MZ", "Hvilken portugisisk koloni på østkysten ble selvstendig i 1975?", "Mosambik ligger ved Det indiske hav."]])], ["23", .5, landK("asia", [["IN", "Hvilket land ledet Gandhi og Nehru til selvstendighet i 1947?", "India ble verdens folkerikeste demokrati."], ["ID", "Hvilken tidligere nederlandsk koloni var vert for Bandungkonferansen i 1955?", "Indonesia erklærte seg selvstendig i 1945, og Nederland godtok det i 1949."], ["PK", "Hvilken stat ble opprettet samtidig som det selvstendige India i 1947?", "Pakistan ble opprettet som en stat for muslimene i det britiske India."]])]],
  rask: `India selvstendig # 1947 # 1914|1957|1960|1975
Ghana selvstendig # 1957 # 1947|1960|1975|1990
Afrikaåret # 1960 # 1945|1947|1975|1994
Raseskille # apartheid # integrering|avspenning|ikkevold
Leder for ikkevold # Gandhi # Nkrumah|Mandela|Ho Chi Minh
Algerie fritt fra # Frankrike # Italia|Belgia|Spania|Portugal
Angola fritt fra # Portugal # Spania|Belgia|Frankrike|Italia
Frie valg for alle # 1994 # 1948|1960|1975|1989`
});

/* ============================== VELFERDSSTATEN ============================== */
FIG.p_barn = () => F.soyler([["Rundt 1900", 80], ["1956–60", 20], ["2000", 4]], { enhet: "per 1000", b: 400 });
FIG.p_tab = () => F.tabell([["År", "Ordning"], ["1845", "Ny fattiglov: hver kommune får en fattigkommisjon"], ["1909", "Lov om syketrygd for lønnstakere med lav inntekt"], ["1936", "Behovsprøvd alderstrygd"], ["1946", "Barnetrygd til alle fra barn nummer to"], ["1967", "Folketrygden trer i kraft"]]);
FIG.p_legd = () => kilde("Fattigstyret spurte om jeg hadde solgt klokken etter mannen min. Først da kunne jeg få melkepenger. Jeg fikk pengene, men jeg gikk bakveien hjem.", "intervju", TENKT + "enke med tre barn", "om 1920-årene");
FIG.p_trygd = () => kilde("Trygden kommer den første i måneden, og den er min. Jeg har ikke bedt noen om den, og jeg takker ingen.", "intervju", TENKT + "pensjonist", "1971");
hist({
  id: "sf13-velferd", navn: "Velferdsstaten", ikon: "🏥", om: "Fra fattigkasse til folketrygd: Hvordan ble velferd en rettighet?",
  forklar: () => [
    { t: "Rundt 1900 døde omtrent 80 av 1000 barn før de fylte ett år. I år 2000 var tallet under fire. Tallet sier mye om hvordan livet har endret seg: renere vann, bedre mat og boliger, vaksiner, jordmødre, helsestasjoner og høyere inntekt.", f: FIG.p_barn() },
    { t: "På 1800-tallet var hjelp til fattige en sak for familie, bygd og **fattigkasse**. Den som fikk hjelp, kunne miste stemmeretten og bli kontrollert. Da industrien vokste, ble sykdom, ulykker og alderdom et problem familien ikke kunne bære alene.", f: FIG.p_legd() },
    { t: "Det første steget var **trygd** for arbeidere: ulykkesforsikring fra 1894 og syketrygd fra 1909. I 1930-årene kom alderstrygd og ledighetstrygd. Etter krigen sto partiene sammen om et felles program for gjenreisning, og i 1967 samlet **folketrygden** ordningene.", f: FIG.p_tab() },
    { t: "Den norske modellen er **universell**: Ordningene gjelder alle, ikke bare de fattigste. Det gir bred støtte, men er dyrt og krever at mange arbeider og betaler skatt. Samarbeidet mellom staten, fagforeningene og arbeidsgiverne har vært viktig, og fra 1970-årene også inntektene fra oljen.", f: spalter([["Behovsprøvd", "oransje", ["Bare til dem som trenger det mest", "Billigere", "Kan oppleves nedverdigende"]], ["Universelt", "gronn", ["Til alle i samme situasjon", "Dyrere", "Gir en rettighet"]]]) },
    { t: "**Kvinners liv** endret seg også. I 1950-årene var svært mange gifte kvinner hjemmeværende. Fra 1970-årene gikk de ut i lønnsarbeid, ofte i velferdsstatens egne yrker. Barnehager og foreldrepermisjon gjorde det mulig å kombinere arbeid og barn." },
    { t: "**Pass på:** Historien er ikke bare framgang. Noen grupper ble holdt utenfor eller utsatt for tvang i velferdens navn, blant annet romanifolket/taterne, personer med utviklingshemming og barn på institusjon. Hvem fikk definere hva et «godt liv» var?" }
  ],
  H: `1845 # Fattigloven # kommunene fikk fattigkommisjoner som skulle hjelpe og kontrollere de fattige
1909 # Syketrygdloven # lønnstakere med lav inntekt fikk trygd ved sykdom
1936 # Alderstrygden # eldre med liten inntekt fikk rett til trygd
1946 # Barnetrygden # familier fikk støtte uten behovsprøving
1967 # Folketrygden # trygdene ble samlet i ett system for alle
1978 # Full lønn ved sykdom # arbeidstakere fikk full sykelønn fra første dag
1993 # Fedrekvoten # noen uker av foreldrepermisjonen ble satt av til far`,
  B: `1 # velferdsstat # stat som tar ansvar for trygghet, helse og utdanning for innbyggerne # velferdsstaten
1 # folketrygden # trygdesystemet fra 1967 som gjelder alle i Norge # folketrygd
2 # behovsprøvd # som bare gis til dem som har lav inntekt eller særlige behov # behovsprøving
2 # universell # som gjelder alle, uansett inntekt # universelle|universelt
2 # fattigkasse # kommunens penger til de aller fattigste før velferdsstaten # fattigkassen|fattigkassa
3 # trepartssamarbeid # samarbeid mellom staten, fagforeningene og arbeidsgiverne # trepartssamarbeidet|den norske modellen
3 # levekår # forhold som inntekt, helse, bolig, arbeid og utdanning # levekårene
4 # sosialhygiene # tidlig 1900-tallstenkning om å bedre folkehelsen, som også kunne føre til tvang # sosialhygienen`,
  Q: `1 # Hva kalles trygdesystemet som ble innført i 1967? # Folketrygden # Fattigkassen|Marshallhjelpen|Hovedavtalen # Folketrygden samlet blant annet alderspensjon, uføretrygd og støtte til enslige forsørgere.
1 # Se på diagrammet over spedbarnsdødelighet. Hva er den viktigste endringen? # Langt færre barn dør i dag # Flere barn døde i 1950 enn i 1900|Tallet har vært det samme i hundre år|Tallet steg etter at folketrygden kom # Fra rundt 80 til under 4 per 1000 fødte. Renere vann, bedre mat, medisin og høyere inntekt virket sammen. # Sammenlign første og siste søyle. # p_barn
1 # Hva betyr det at en ordning er universell? # Den gjelder alle, uansett inntekt # Den gjelder bare de aller fattigste ~ Da er den behovsprøvd.|Den gjelder i alle land i verden|Den gjelder bare for studenter # Barnetrygden er et kjent eksempel.
1 # Hvem hadde ansvaret for de fattige på 1800-tallet? # Familien og kommunens fattigvesen # Staten gjennom folketrygden|Fagforeningene alene|Kongen og hoffet # Hjelpen var liten og knyttet til skam og kontroll.
2 # Se på tabellen. Hva kjennetegner utviklingen fra 1909 til 1967? # Stadig flere ble omfattet # Ordningene ble færre for hvert tiår|Hjelpen gikk fra staten til familien|Bare de rikeste fikk trygd til slutt # De første ordningene gjaldt arbeidere med lav inntekt. Folketrygden omfattet alle. # Hvem gjaldt den første loven, og hvem gjaldt den siste? # p_tab
2 # Hvorfor ble trygd for arbeidere en viktig sak rundt 1900? # Lønnsarbeidere hadde ingen gård å falle tilbake på # Arbeidere ble sykere av å bo på landet|Fabrikkene betalte så høy lønn at alle ville ha mer|Kongen krevde at arbeidere fikk pensjon # Ble du syk eller skadet i byen, forsvant inntekten med en gang. Bismarck i Tyskland innførte slike trygder alt i 1880-årene.
2 # Hvilken virkning hadde barnehager og foreldrepermisjon på arbeidslivet? # Flere mødre tok lønnsarbeid # Færre kvinner fikk utdanning|Flere fedre måtte slutte i jobben|Barnetallet ble tidoblet # Utbyggingen skjedde særlig fra 1970-årene og fram til 2000-tallet.
2 # Hva er trepartssamarbeidet? # Samarbeid mellom stat, fagforeninger og arbeidsgivere # Et forbund mellom Norge, Sverige og Danmark|Tre partier som alltid styrer sammen|Delingen av makten mellom tre domstoler # Samarbeidet har gitt få store konflikter og jevnere lønninger enn i mange andre land.
3 # Les enken og pensjonisten. Hva er den viktigste forskjellen på det de opplevde? # Hjelp var blitt en rettighet # Hjelpen var blitt mindre i kroner|Pensjonisten måtte takke mer for hjelpen|Enken fikk hjelpen uten spørsmål # Enken ble kontrollert og skammet seg. Pensjonisten fikk det loven ga alle rett til. # Hvem måtte be, og hvem slapp? # p_begge
3 # Hvorfor er det lettere å få støtte i befolkningen for universelle ordninger? # De fleste får selv noe igjen # De er alltid billigere for staten|De gjelder bare for flertallet|De krever ingen skatteinntekter # Når middelklassen også bruker ordningene, vil flere betale for dem. Det gjør dem vanskeligere å fjerne.
3 # Hvorfor kunne partier fra høyre til venstre enes om velferdspolitikk etter 1945? # Krigen og krisen før den hadde skapt samhold # Alle partier var slått sammen til ett|De fikk ordre om det fra USA|Norge hadde alt mest olje i Europa # Fellesprogrammet fra 1945 lovet arbeid og trygghet for alle. Erfaringene fra 1930-årene var fortsatt ferske.
3 # Hva mener vi med at velferdsstaten kan være både årsak til og virkning av kvinners lønnsarbeid? # Den ansatte kvinner og avlastet dem hjemme # Den forbød menn å arbeide i helsevesenet|Den betalte kvinner for å bli hjemme|Den kom først etter at alle kvinner hadde jobb # Skoler, sykehus og barnehager trengte ansatte. Samtidig gjorde de det mulig å ha lønnet arbeid.
34 # Spedbarnsdødeligheten falt kraftig før penicillinet ble vanlig i 1940-årene. Hva viser det? # At hygiene, mat og boforhold betydde mye # At medisin aldri har hatt noen betydning|At tallene fra 1900 må være oppdiktet|At penicillin ble oppfunnet før 1900 # Den store nedgangen begynte før de moderne medisinene. God historie veier flere forklaringer. # Hva fantes før penicillinet?
4 # Hvilken kritikk har vært reist mot velferdsstatens historie? # At noen grupper ble utsatt for tvang # At den bare fantes i Finnmark|At ingen fikk hjelp før 1990|At den ble innført av okkupasjonsmakten # Barn av romanifolket/taterne ble tatt fra foreldrene, og mennesker ble sterilisert mot sin vilje. Det skjedde med støtte i loven og fagfolk.
4 # Hvordan påvirket oljeinntektene velferdsstaten? # De gjorde det lettere å bygge ut det som var påbegynt # De skapte velferdsstaten fra ingenting|De førte til at skatten ble avskaffet|De hadde ingen betydning for statens økonomi # Folketrygden kom før oljefunnet i 1969. Kontinuiteten er viktig: Oljen forsterket en modell som fantes.
4 # Hva skiller den nordiske modellen fra en modell der forsikring er knyttet til jobben? # Rettighetene følger innbyggeren # Rettighetene følger arbeidsgiveren|Ingen trenger å arbeide|Den gjelder bare for statsansatte # I USA har for eksempel mange hatt helseforsikring gjennom arbeidsgiveren. Mister de jobben, kan de miste forsikringen.
45 # Andelen eldre øker. Hvilket argument i debatten om velferdsstaten er et faktautsagn som kan undersøkes? # Det blir færre i arbeid per pensjonist # Eldre fortjener bedre omsorg enn i dag|Staten bør kutte i sykelønnen|Det er urettferdig at unge betaler mest # De tre andre er verdivurderinger. Politiske valg trenger begge deler, men de må holdes fra hverandre.
5 # «Velferdsstaten er arbeiderbevegelsens verk.» Hvilket funn nyanserer påstanden mest? # Partiet Venstre sto bak flere av de første lovene # LO ble stiftet i 1899|Arbeiderpartiet styrte lenge etter 1945|Mange arbeidere stemte ved valg # De første trygdene kom før Arbeiderpartiet fikk regjeringsmakt. Flere bevegelser og partier bidro, også kvinneorganisasjoner som drev helsestasjoner. # Hvem styrte i 1909?
5 # Du skal undersøke om livet virkelig ble bedre for alle etter 1945. Hvilket materiale er mest nyttig? # Levekårstall fordelt på grupper # Gjennomsnittet for hele landet|Taler fra jubileet for folketrygden|Reklame for nye kjøkken i 1955 # Et gjennomsnitt kan skjule at noen ble hengende etter. Tall for kjønn, region og minoriteter viser forskjellene. # Hva kan et gjennomsnitt skjule?`,
  P: `1 # Folketrygden gjelder alle som bor i Norge. # Folketrygden gjelder bare statsansatte.
1 # Færre spedbarn dør i dag enn rundt 1900. # Flere spedbarn dør i dag enn rundt 1900.
2 # Fattighjelp på 1800-tallet var knyttet til kontroll og skam. # Fattighjelp på 1800-tallet var en rettighet for alle.
2 # Barnetrygden kom i 1946 og var universell. # Barnetrygden kom i 1846 og gjaldt bare rike.
3 # Flere partier bidro til velferdsstaten. # Ett parti innførte hele velferdsstaten på ett år.
3 # Folketrygden var vedtatt før oljen ble funnet. # Oljepengene betalte for folketrygden fra starten.
4 # Velferdspolitikken kunne også føre til overgrep mot minoriteter. # Velferdspolitikken har aldri vært brukt til tvang.
5 # Et gjennomsnitt kan skjule store forskjeller mellom grupper. # Et gjennomsnitt viser hvordan alle grupper har det.`,
  R: `123 # Sett ordningene i rekkefølge etter når de kom. # Fattigloven med fattigkommisjoner|Syketrygd for arbeidere|Barnetrygd|Folketrygden|Fedrekvote i foreldrepermisjonen # 1845, 1909, 1946, 1967 og 1993.`,
  A: `23 # Koble problemet til tiltaket. # Arbeideren blir skadet på fabrikken = Ulykkesforsikring|Studenten har ikke råd til å studere = Lånekassen fra 1947|Unge familier mangler bolig = Husbanken fra 1946|Foreldre må kombinere jobb og barn = Barnehageutbygging|Eldre har ingen inntekt = Alderstrygd
45 # Koble forklaringen på velferdsstaten til det den legger vekt på. # Arbeiderbevegelsen presset den fram = Makt og interesser|Industrien skapte nye problemer = Økonomisk endring|Partiene ble enige etter krigen = Politisk samarbeid|Ideen kom fra Tyskland og Storbritannia = Påvirkning utenfra|Kristne og filantroper ville hjelpe = Verdier og moral`,
  Y: `234 # Alderstrygden fra 1936 var [behovsprøvd|universell|privat], mens barnetrygden fra 1946 var [universell|behovsprøvd|frivillig]. Forskjellen er om hjelpen går til [alle|dem med minst|menn] eller bare til noen. # Overgangen fra behovsprøvd til universelt er et hovedtrekk i utviklingen.`,
  M: `345 # Tenkt protokoll fra et fattigstyre, 1890. Trykk på setningene som viser at hjelpen fulgte med moralsk kontroll. # Møtet ble satt klokken ti.|*Enken får støtte så lenge hun fører et sømmelig liv.|Det ble bevilget to sekker mel.|*Mannen nektes hjelp, da han er sett på kroen.|Neste møte er i november. # Hjelpen avhang av oppførsel, ikke bare av behov. I dag er rettigheter i hovedsak knyttet til lov og situasjon.`,
  S: [
    { g: "123", sp: "Er ordningen universell eller behovsprøvd?", sp1: "Universell eller behovsprøvd?", k: ["Universell", "Behovsprøvd"], t: `0 # Barnetrygd til alle med barn
1 # Støtte bare til dem med lav inntekt
0 # Gratis grunnskole
1 # Fattigkassen på 1800-tallet
0 # Fastlege for alle som bor i landet
1 # Alderstrygden slik den var i 1936
1 # Bostøtte til familier med lav inntekt
0 # Gratis helsestasjon for spedbarn` },
    { g: "345", sp: "Hva slags forklaring på bedre folkehelse er dette?", sp1: "Hva slags forklaring er dette?", k: ["Økonomi", "Kunnskap og medisin", "Politikk"], t: `0 # Høyere lønn gir bedre mat
0 # Folk får råd til større boliger
0 # Billigere såpe og klær
1 # Vaksine mot kopper og polio
1 # Kunnskap om bakterier
1 # Penicillin fra 1940-årene
2 # Lover om renere drikkevann
2 # Skolefrokost og skoleleger
2 # Syketrygd gjør legen rimeligere` }
  ],
  rask: `Folketrygden # 1967 # 1936|1946|1978|1909
Barnetrygden # 1946 # 1909|1936|1967|1993
Syketrygdloven # 1909 # 1845|1936|1946|1978
Gjelder alle # universell # behovsprøvd|privat|frivillig
Bare ved lav inntekt # behovsprøvd # universell|lik|fri
Fedrekvoten # 1993 # 1946|1967|1978|1909
Lån til bolig fra 1946 # Husbanken # Lånekassen|NAV|Norges Bank
Lån til studier # Lånekassen # Husbanken|NAV|Norges Bank`
});
FIG.p_begge = () => toKilder(FIG.p_legd(), FIG.p_trygd());

/* ============================== NATUR OG RESSURSER ============================== */
FIG.r_co2 = () => F.utvikling([[1750, 278], [1850, 285], [1900, 296], [1950, 311], [1985, 346], [2020, 414]], { enhet: "ppm", navn: "CO₂ i lufta", farge: "rod" });
FIG.r_foss = () => kilde("Utlendingene kjøper fossene våre for en slikk. Om hundre år eier de lyset i lampene våre. Landet bør få kraften tilbake når avtalen er ute.", "avis", TENKT + "leserbrev", "1908");
FIG.r_fisker = () => kilde("Vi har fått kraftblokk og ekkolodd, og aldri har vi tatt så mye sild. Far sier at vi tar småsilda også. Jeg sier at havet er stort nok.", "dagbok", TENKT + "ung fisker på ringnotbåt", "1966");
FIG.r_begge = () => toKilder(FIG.r_foss(), FIG.r_fisker());
FIG.r_sild = () => F.flyt(["Ny teknologi: ekkolodd og kraftblokk", "Rekordstore fangster", "Ungfisken tas også", "Bestanden bryter sammen", "Fangstforbud og kvoter"], { farger: ["bla", "gronn", "oransje", "rod", "gul"] });
hist({
  id: "sf13-natur", navn: "Natur og ressurser", ikon: "🌍", om: "Fossefall, sild, olje og klima: Hvordan har vi brukt naturen?",
  forklar: () => [
    { t: "Mennesker har alltid brukt naturen. Det nye etter 1750 var omfanget. Kull, olje og gass ga billig energi, folketallet vokste, og utslippene steg. Innholdet av CO₂ i lufta har økt med rundt halvparten siden før industrialiseringen.", f: FIG.r_co2() },
    { t: "I Norge ble **fossekraften** et stort stridsspørsmål. I 1906 var de fleste av de utbygde fossene eid av utenlandske interesser. **Konsesjonslovene** fra 1906 til 1917 krevde tillatelse fra staten og innførte **hjemfall**: Etter en viss tid skulle kraftverket gå til staten uten betaling." },
    { t: "**Silda** viser hvor galt det kan gå. I 1960-årene fant båtene stimene med ekkolodd og dro inn enorme nøter med maskinkraft. På få år var en av verdens største fiskebestander nesten borte. Det tok rundt tjue år før den tok seg opp igjen.", f: FIG.r_sild() },
    { t: "Fra 1960-årene vokste **miljøbevegelsen**. Rachel Carsons bok om sprøytemidler vakte oppsikt i 1962. I Norge kom aksjonen ved Mardøla i 1970 og et eget miljøverndepartement i 1972. Forskere viste at sur nedbør fra andre land tok livet av fisken på Sørlandet.", f: F.tidslinje([[1909, "Hjemfall i lov"], [1962, "Første nasjonalpark"], [1977, "200 mil"], [1987, "Vår felles framtid"], [2015, "Parisavtalen"]]) },
    { t: "I 1987 la en FN-kommisjon ledet av Gro Harlem Brundtland fram rapporten «Vår felles framtid». Den gjorde **bærekraftig utvikling** kjent: å dekke dagens behov uten å ødelegge mulighetene for dem som kommer etter. Samtidig bygde Norge velferden sin på olje og gass. Det gir et dilemma vi fortsatt lever med." },
    { t: "**Pass på:** Miljøhistorien har også løsninger. Ozonlaget tar seg opp igjen etter avtalen i Montreal i 1987, utslippene av svovel har falt kraftig, og silda kom tilbake. Felles regler har virket når problemet var kjent og landene tok ansvar." }
  ],
  H: `1906 # Panikkloven # en hastelov stanset salg av fosser til utlendinger uten tillatelse
1917 # Industrikonsesjonsloven # loven samlet reglene om tillatelse og hjemfall for kraftverk
1962 # Rondane # Norges første nasjonalpark ble opprettet
1969 # Oljefunnet # det første store oljefunnet i Nordsjøen, Ekofisk, ble gjort
1977 # 200 mil # Norge fikk rett til å styre fisket i en sone langt ut i havet
1987 # Vår felles framtid # en FN-kommisjon gjorde begrepet bærekraftig utvikling kjent
2015 # Parisavtalen # nesten alle land ble enige om å begrense oppvarmingen`,
  B: `1 # bærekraftig utvikling # å dekke dagens behov uten å ødelegge mulighetene for dem som kommer etter # bærekraftig|bærekraft
1 # fossil energi # energi fra kull, olje og gass # fossilt brensel|fossil energi
2 # konsesjon # tillatelse fra staten til å utnytte en ressurs # konsesjonen|konsesjoner
2 # hjemfall # at et kraftverk går over til staten når tillatelsen er ute # hjemfallsrett|hjemfallsretten
2 # overfiske # å ta mer fisk enn bestanden klarer å erstatte # overfiske
3 # allmenningens tragedie # at en felles ressurs ødelegges når hver enkelt tar mest mulig # =
3 # ressursrente # ekstra overskudd man får av å utnytte en knapp naturressurs # grunnrente|grunnrenten|ressursrenten
4 # antropocen # foreslått navn på en tid der mennesker preger hele kloden # antropocén`,
  Q: `1 # Hva kalles kull, olje og gass med et felles ord? # Fossil energi # Fornybar energi ~ Det er for eksempel vann, vind og sol.|Kjernekraft|Bioenergi # De er dannet av planter og dyr over millioner av år og slipper ut CO₂ når de brennes.
1 # Hvilken bestand brøt sammen etter overfiske i 1960-årene? # Silda langs norskekysten # Laksen i Mjøsa|Krabben ved Svalbard|Ørreten på Hardangervidda # Den norske vårgytende silda var en av verdens største fiskebestander.
1 # Hvor kommer den kjente definisjonen av bærekraftig utvikling fra? # Rapporten «Vår felles framtid» # Grunnloven fra 1814|Folketrygdloven|Konsesjonsloven fra 1909 # Rapporten ble laget av en FN-kommisjon ledet av Gro Harlem Brundtland og kom i 1987.
1 # Når ble Ekofisk-feltet funnet? # 1969 # 1905|1945|1987 # Funnet i Nordsjøen ble starten på den norske oljealderen.
2 # Se på grafen over CO₂ i lufta. Når øker den raskest? # Etter 1950 # Mellom 1750 og 1850|Mellom 1850 og 1900|Før 1750 # Etter andre verdenskrig vokste bruk av olje, bil, fly og industri kraftig. Historikere kaller det «den store akselerasjonen». # Hvor er kurven brattest? # r_co2
2 # Hva gikk hjemfallsretten ut på? # Kraftverket gikk til staten etter en viss tid # Fossen gikk tilbake til bonden hvert år|Utlendinger fikk billigere strøm|Alle kraftverk skulle rives etter bruk # Tanken var at naturressursene til slutt skal tilhøre fellesskapet.
2 # Hvorfor var utvidelsen til 200 mil i 1977 viktig? # Norge kunne styre fisket i et langt større område # Norge kunne forby all skipsfart i Nordsjøen|Norge overtok Island og Færøyene|Norge fikk eierskap til all fisk i verden # Kvoter ble mulig å innføre og kontrollere da havet ikke lenger var fritt for alle.
2 # Hva skapte fiskedød i mange vann på Sørlandet i 1960- og 1970-årene? # Sur nedbør fra industri i andre land # For mange sportsfiskere fra byene|Et uhell på en oljeplattform|Demningen i Alta # Svovel fra kullkraft i blant annet Storbritannia og på kontinentet kom med vinden. Løsningen måtte derfor være internasjonal.
3 # Les leserbrevet fra 1908. Hva er hovedargumentet for hjemfall? # Kommende generasjoner bør eie kraften # Utlendinger lager dårligere kraftverk|Fossene er vakrere uten turbiner|Strømmen blir billigere med en gang # «Om hundre år» viser at argumentet er langsiktig. Den tanken ble også brukt da oljeinntektene skulle forvaltes. # Hvem tenker brevskriveren på? # r_foss
3 # Les dagboken til fiskeren. Hvilken holdning gjorde kollapsen mulig? # Troen på at havet er uendelig # Frykten for den nye teknologien|Ønsket om strengere kvoter|Respekten for eldre fiskeres erfaring # Faren advarte. Erfaringskunnskap sto mot ny teknologi og gode inntekter. # Hvem sier hva om havet? # r_fisker
3 # Hvorfor er silda et godt eksempel på allmenningens tragedie? # Hver båt tjente på å ta mer, men alle tapte # Fiskerne eide hver sin del av havet|Staten hadde satt altfor strenge kvoter|Bare ett land hadde lov til å fiske # Den som lot fisken være, risikerte at andre tok den. Felles regler må til for å løse slike problemer.
3 # Hvorfor tok staten styring over oljen fra starten? # Man bygde på erfaringene fra fossekraften # Private selskaper ønsket ikke å lete|FN krevde at staten eide alt|Grunnloven forbød utenlandske selskaper # Konsesjoner, skatt og eget statlig selskap var kjente virkemidler. Dette er et eksempel på kontinuitet i norsk ressurspolitikk.
34 # Aksjonistene ved Mardøla i 1970 satte seg foran maskinene for å hindre utbygging. Hvilken verdi satte de mot kraftbehovet? # Naturens egenverdi og opplevelsen av den # Retten til billigere strøm i byene|Ønsket om flere arbeidsplasser i industrien|Utlendingers rett til å kjøpe fosser # Konflikten mellom vekst og vern har preget norsk politikk siden. Også folk i distriktet var uenige om saken.
4 # Hvorfor lyktes verden bedre med ozonlaget enn med klimaet? # Stoffene var færre og lettere å erstatte # Ozonhullet var et mindre alvorlig problem|Ingen land hadde noe å tape på klimatiltak|Forskerne var uenige om ozonlaget # KFK ble brukt i noen få produkter. Fossil energi driver nesten hele økonomien, og kostnadene fordeles ulikt.
4 # Hva er dilemmaet i norsk miljøhistorie etter 1970? # Landet har tjent på det som skader klimaet # Landet har verken naturvern eller industri|Landet har forbudt all bruk av naturen|Landet har aldri deltatt i miljøavtaler # Norge har vært aktiv i internasjonale avtaler og samtidig en stor eksportør av olje og gass. Hvordan det skal løses, er et politisk spørsmål med ulike svar.
4 # Hvorfor har fattige land pekt på historisk ansvar i klimaforhandlinger? # De rike landene har sluppet ut mest over tid # De fattige landene har aldri hatt utslipp|Utslipp før 1990 påvirker ikke klimaet|Alle land har sluppet ut like mye # CO₂ blir værende i lufta lenge. Derfor spiller utslipp fra 1800- og 1900-tallet en rolle for hvordan byrder fordeles.
45 # En miljøhistoriker skriver at naturen selv må regnes som en aktør. Hvilket eksempel passer best? # Kalde somre som førte til uår og opprør # Et departement som får nytt navn|En avis som trykker et leserbrev|En lov som blir vedtatt enstemmig # Vulkanutbruddet på Tambora i 1815 ga «året uten sommer», med avlingssvikt i Europa. Natur og samfunn påvirker hverandre begge veier.
5 # Hva er den beste problemstillingen for å undersøke bærekraft i din egen kommune? # Hvordan har bruken av elva endret seg siden 1900? # Er kommunen vår den fineste i landet?|Hvor mange kommuner finnes det i Norge?|Bør alle slutte å bruke strøm? # Den er avgrenset i sted og tid og kan besvares med kart, bilder, protokoller og intervjuer.
5 # Hva viser sildehistorien som er nyttig når nye ressurser i havet skal utnyttes? # Teknologi kan løpe fra kunnskap og regler # Alle bestander tåler ubegrenset fiske|Naturen retter alltid opp skader raskt|Regler bør komme etter at ressursen er tom # Et «føre var»-prinsipp betyr å være varsom når kunnskapen er usikker. Det er lært av erfaringer som denne.`,
  P: `1 # Bruken av kull og olje har økt mengden CO₂ i lufta. # Mengden CO₂ i lufta er den samme som i 1750.
1 # Rondane var Norges første nasjonalpark. # Norges første nasjonalpark kom i 1814.
2 # Sildebestanden tok seg opp igjen etter lang tid med vern. # Sildebestanden forsvant for godt i 1960-årene.
2 # Konsesjonslovene ga staten kontroll med utbygging av fosser. # Konsesjonslovene ga utlendinger fri rett til fossene.
3 # Sur nedbør krevde internasjonale avtaler. # Sur nedbør var et rent norsk problem.
3 # Oljepolitikken bygde på erfaringer fra vannkraften. # Oljepolitikken hadde ingen forløpere i norsk historie.
4 # Rike land har historisk sett sluppet ut mest CO₂. # Alle land har historisk sett sluppet ut like mye CO₂.
5 # Natur kan påvirke samfunnsutviklingen, og omvendt. # Naturen har aldri påvirket politiske hendelser.`,
  R: `234 # Sett hendelsene i norsk ressurshistorie i rekkefølge. # Panikkloven stanser fossekjøp|Rondane blir nasjonalpark|Ekofisk blir funnet|Aksjon ved Mardøla|Norge får 200 mils økonomisk sone|Parisavtalen # 1906, 1962, 1969, 1970, 1977 og 2015.`,
  A: `23 # Koble miljøproblemet til tiltaket som virket. # Hull i ozonlaget = Forbud mot KFK-gasser|Sur nedbør = Avtaler om svovelutslipp|Overfiske av sild = Fangstforbud og kvoter|Forurensede innsjøer = Renseanlegg og fosfatfri såpe|Truede rovdyr = Fredning`,
  Y: `234 # Da silda ble overfisket, var problemet at ressursen var [felles|privat|verdiløs], og at ny [teknologi|valuta|religion] gjorde fangsten enorm. Løsningen ble [kvoter|friere fiske|flere båter]. # Felles ressurser trenger felles regler.`,
  M: `345 # Tenkt innlegg i en debatt om kraftutbygging, 1970. Trykk på setningene som er verdiargumenter, ikke faktaopplysninger. # Fossen har et fall på nesten 300 meter.|*Noe av naturen må få være i fred for sin egen skyld.|Kraftverket vil gi strøm til industrien.|*Vi skylder barnebarna våre å overlevere landet slik vi fikk det.|Vedtaket ble gjort i Stortinget. # Verdiargumenter sier hva som er viktig eller rett. De kan ikke bevises med tall, men de kan begrunnes.`,
  S: [
    { g: "234", sp: "Handler dette mest om bruk eller vern av naturen?", sp1: "Bruk eller vern?", k: ["Bruk", "Vern"], t: `0 # Utbyggingen av Rjukan for å lage kunstgjødsel
1 # Opprettelsen av Rondane nasjonalpark
0 # Boring etter olje på Ekofisk
1 # Aksjonen ved Mardøla
0 # Fangst av hval i Antarktis
1 # Fredning av blåhvalen
1 # Forbudet mot KFK-gasser
0 # Tørrlegging av myr for å dyrke korn` },
    { g: "345", sp: "Hvilket perspektiv på naturen viser utsagnet?", sp1: "Hvilket perspektiv er dette?", k: ["Ressurs", "Egenverdi", "Kommende generasjoner"], t: `0 # «Vann som renner fritt, er penger rett i havet.»
0 # «Skogen bør hogges når prisen er god.»
0 # «Fjellet er fullt av kobber vi trenger.»
1 # «Ulven har rett til å finnes, uansett nytte.»
1 # «Fossen er vakker, og det er grunn nok.»
1 # «Myra er et hjem for andre enn oss.»
2 # «Oljepengene må også komme barnebarna til gode.»
2 # «Kraften bør gå tilbake til folket om seksti år.»
2 # «De som fødes i 2100, kan ikke stemme i dag.»` }
  ],
  X: [["123", .9, stedK("norge", ["Rjukan", "Odda", "Alta", ["Mardøla", 62.48, 8.1], "Stavanger", "Oslo"], [["Rjukan", "Trykk på industristedet i Telemark som vokste fram rundt vannkraft etter 1905.", "Norsk Hydro bygde både kraftverk og by her."], ["Alta", "Trykk på stedet der utbyggingen av en elv førte til store protester fra 1979.", "Saken gjaldt både naturvern og samiske rettigheter."], ["Stavanger", "Trykk på byen som ble sentrum for oljevirksomheten i Nordsjøen.", "Statoil og Oljedirektoratet ble lagt til Stavanger i 1972."]])]],
  rask: `Første store oljefunn # 1969 # 1905|1945|1977|1987
Vår felles framtid # 1987 # 1962|1972|1997|2015
Parisavtalen # 2015 # 1987|1997|1977|2005
Kraftverk til staten # hjemfall # konsesjon|kvote|panikklov
Tar for mye fisk # overfiske # fredning|hjemfall|oppdrett
Kull, olje og gass # fossil energi # vannkraft|bioenergi|solenergi
Første nasjonalpark # Rondane # Jotunheimen|Dovre|Femunden`
});

/* ============================== MIGRASJON ============================== */
FIG.x_ung = () => kilde("Vi gikk over grensen om natten med én koffert. I Norge fikk vi varme sko og suppe. Folk smilte, men ingen forsto hva vi sa.", "intervju", TENKT + "ungarsk flyktning", "kom til Norge i 1957");
FIG.x_pak = () => kilde("Jeg skulle bli i to år, spare penger og reise hjem. Så kom kona og barna etter. Nå har jeg barnebarn her, og kofferten står fortsatt på loftet.", "intervju", TENKT + "arbeidsinnvandrer fra Pakistan", "om årene fra 1971");
FIG.x_begge = () => toKilder(FIG.x_ung(), FIG.x_pak());
FIG.x_kven = () => kilde("Kvenene er dyktige i jordbruket og fisket, men de holder på sitt eget språk. Så nær grensen må vi vite hvem de er lojale mot.", "Fra en rapport", TENKT + "embetsmann i Finnmark", "1870");
hist({
  id: "sf13-migrasjon", navn: "Migrasjon og kulturmøter", ikon: "🧳", om: "Hvorfor folk har flyttet til Norge og rundt i verden, og hva møtene har ført til.",
  forklar: () => [
    { t: "Norge har alltid vært et land folk har flyttet til og fra. Tyske bergmenn kom til Kongsberg og Røros på 1600-tallet, skogfinner ryddet jord på Østlandet, og kvener slo seg ned i nord på 1700- og 1800-tallet. Rundt 1900 bygde svenske arbeidere veier og jernbaner sammen med norske.", f: F.tidslinje([[1650, "Skogfinner og bergmenn"], [1850, "Kvener i nord"], [1900, "Svenske arbeidere"], [1970, "Arbeidere fra Pakistan og Tyrkia"], [2004, "Arbeidere fra Polen og Litauen"]]) },
    { t: "Historikere skiller mellom **arbeidsmigrasjon**, **flukt**, **familiegjenforening** og **tvungen migrasjon**, som slavehandelen. Grensene er ikke alltid skarpe. Den samme personen kan flykte fra krig og samtidig søke arbeid.", f: spalter([["Frivillig", "gronn", ["Arbeid", "Utdanning", "Familie"]], ["Tvungen", "rod", ["Krig og forfølgelse", "Slaveri", "Deportasjon"]]]) },
    { t: "**Etter 1945:** Norge tok imot flyktninger fra Ungarn i 1956. Rundt 1970 kom arbeidere fra blant annet Pakistan, Tyrkia og Marokko. I 1975 innførte Norge **innvandringsstopp** for arbeidere uten særlig kompetanse. Etter det kom flest gjennom familie eller flukt, blant annet fra Chile, Vietnam, Iran, Bosnia og Somalia.", f: FIG.x_begge() },
    { t: "Kulturmøter kan føre til **assimilering**, der minoriteten må bli lik flertallet, **segregering**, der gruppene lever adskilt, eller **integrering**, der alle deltar og kan beholde deler av sin egen kultur. Begge parter endres. Mat, musikk, språk og arbeidsliv i Norge er formet av slike møter." },
    { t: "Møtene har også ført til konflikt. Rasisme og diskriminering har rammet mange, og grupper er blitt mistenkt for å være illojale. Norge nektet 68 norske rom å komme hjem i 1934. Flere av dem ble senere drept av nazistene. Staten beklaget i 2015.", f: FIG.x_kven() },
    { t: "**Pass på:** Det er politisk uenighet om hvor mye innvandring et land bør ha. Historien gir ikke svaret, men den gir kunnskap om årsaker og virkninger. Skill mellom hva som har skjedd, og hva noen mener burde skje." }
  ],
  H: `1814 # Paragraf 2 # Grunnloven nektet jøder adgang til riket
1922 # Nansenpasset # statsløse flyktninger fikk et reisedokument de fleste land godtok
1951 # Flyktningkonvensjonen # FN bestemte hvem som har rett til vern som flyktning
1956 # Flyktninger fra Ungarn # mange flyktet etter at opprøret i Ungarn ble slått ned
1975 # Innvandringsstoppen # Norge stanset det meste av arbeidsinnvandringen fra land utenfor Norden
2004 # EU utvides # arbeidere fra Polen og Baltikum fikk lettere adgang til Norge gjennom EØS`,
  B: `1 # migrasjon # at mennesker flytter over lengre avstander for å bosette seg # migrasjonen
1 # flyktning # person som må forlate hjemlandet på grunn av krig eller forfølgelse # flyktninger
2 # arbeidsinnvandring # å flytte til et land for å arbeide # arbeidsinnvandringen|arbeidsmigrasjon
2 # familiegjenforening # at nære familiemedlemmer får komme etter den som har flyttet # familieinnvandring
2 # segregering # at grupper i et samfunn lever adskilt fra hverandre # segregeringen|segregasjon
3 # diaspora # folkegruppe som lever spredt utenfor det opprinnelige hjemlandet # diasporaen
3 # nasjonal minoritet # gruppe med lang tilknytning til landet og egen kultur, som kvener og jøder i Norge # nasjonale minoriteter
4 # hybrid identitet # identitet som er satt sammen av flere kulturer # =
4 # transnasjonal # som lever eller virker på tvers av statsgrenser # transnasjonale|transnasjonalt`,
  Q: `1 # Hva kalles en person som må flykte fra krig eller forfølgelse? # Flyktning # Turist|Arbeidsinnvandrer ~ Den flytter for å arbeide.|Diplomat # FNs flyktningkonvensjon fra 1951 bestemmer hvem som har rett til vern.
1 # Hvor kom mange av arbeidsinnvandrerne til Norge fra rundt 1970? # Pakistan, Tyrkia og Marokko # Kina, Japan og Korea|USA, Canada og Mexico|Ungarn, Polen og Russland # Mange var unge menn som planla å bli noen få år.
1 # Hva innførte Norge i 1975? # Innvandringsstopp for arbeidere # Fri innvandring fra hele verden|Forbud mot å flytte ut av landet|Felles pass for alle i Europa # Det fantes unntak, blant annet for spesialister, familie og flyktninger.
1 # Hvilken gruppe slo seg ned i Nord-Norge på 1700- og 1800-tallet og snakket en form for finsk? # Kvenene # Skogfinnene ~ De bosatte seg mest på Østlandet.|Hugenottene|Hanseatene ~ De var tyske kjøpmenn i Bergen. # Kvener, også kalt norskfinner, er i dag en nasjonal minoritet.
2 # Hva er forskjellen på assimilering og integrering? # Ved integrering kan man beholde sin egen kultur # Ved assimilering flytter man tilbake til hjemlandet|Ved integrering lever gruppene helt adskilt|Ved assimilering lærer flertallet minoritetens språk # Fornorskingen var assimilering. Integrering bygger på at alle deltar med like rettigheter.
2 # Hvorfor ble familiegjenforening viktigere etter 1975? # De som var kommet for å arbeide, ble værende # Alle arbeidsinnvandrere ble sendt ut|Det ble lettere å få arbeidstillatelse|Norge hadde ingen flyktninger # Da det ble vanskelig å reise fram og tilbake, valgte mange å hente familien i stedet for å dra hjem.
2 # Hva var Nansenpasset? # Et reisedokument for statsløse # Et kart over havstrømmene ved Nordpolen|Et norsk frimerke som ble utgitt i 1905|Et adgangskort til møter i Folkeforbundet # Fridtjof Nansen var høykommissær for flyktninger i Folkeforbundet. Passet hjalp hundretusener.
2 # Hva hendte med 68 norske rom i 1934? # De ble nektet å komme inn i Norge # De fikk eget sete på Stortinget|De ble invitert til å bygge jernbane|De utvandret til Amerika på norske skip # De var på vei hjem, men ble avvist ved grensen mellom Tyskland og Danmark fordi Norge ikke ville ta imot dem. Flere av dem ble senere drept i konsentrasjonsleirer.
3 # Les de to intervjuene. Hva er den viktigste forskjellen på årsakene? # Den ene flyktet, den andre søkte arbeid # Den ene var fattig, den andre var rik|Den ene kom lovlig, den andre ulovlig|Den ene ville til Norge, den andre til Sverige # Likevel ligner opplevelsen: usikkerhet, nytt språk og spørsmålet om hvor man hører til. # Hvorfor dro de hjemmefra? # x_begge
3 # «Kofferten står fortsatt på loftet.» Hva kan mannen mene med det? # Tanken på å reise hjem har fulgt ham # Han skal flytte ut i morgen|Han har mistet nøkkelen til kofferten|Han angrer på at familien kom # Mange arbeidsinnvandrere så seg som gjester i begynnelsen. Bildet viser en identitet mellom to steder. # Hva hadde han planlagt da han kom? # x_pak
3 # Les embetsmannen fra 1870. Hva gjør kvenene mistenkelige i hans øyne? # Språket og grensen til Finland # At de var dårlige fiskere|At de ikke betalte skatt|At de ville utvandre til Amerika # Finland var da del av Russland. Frykten for illojalitet ble brukt til å begrunne fornorsking. # Hva sier han om språk og grense? # x_kven
3 # Hvorfor kaller mange historikere slavehandelen over Atlanterhavet en migrasjon? # Millioner ble flyttet med tvang # De som reiste, hadde selv valgt å dra|Slavene fikk jord og statsborgerskap|Det var den første flyttingen i historien # Over tolv millioner mennesker ble fraktet fra Afrika som slaver. Ordet migrasjon dekker både frivillig og tvungen flytting. Da er det avgjørende å si tydelig at dette var tvang. # Hva slags migrasjon var det?
34 # Kjøpmenn fra Tyskland og Nederland i Bergen og svenske jernbanearbeidere omtales sjelden når vi snakker om innvandring. Hvorfor ikke? # Etterkommerne regnes nå som en del av flertallet # De kom aldri i kontakt med nordmenn da de var her|De var bare i landet noen få uker om sommeren|Ingen kilder nevner at de var her # Hvem som regnes som innvandrer, endrer seg over tid. Det er et viktig poeng i migrasjonshistorien.
4 # Mellom 1945 og 1950 ble rundt tolv millioner tyskere fordrevet fra Øst-Europa. Hvorfor har dette vært et vanskelig minne? # Ofrene tilhørte landet som hadde begynt krigen # Det skjedde uten at noen la merke til det|De ble alle tatt imot i Norge|Det finnes ingen kilder om det # Man kan anerkjenne lidelse uten å gjøre skylden for krigen mindre. Flere sannheter må få plass samtidig.
4 # Hvordan påvirket den kalde krigen hvem Norge tok imot? # Flyktninger fra kommunistiske land ble ofte godt mottatt # Ingen flyktninger fikk komme før 1991|Bare folk fra Sovjetunionen fikk opphold|Norge tok bare imot flyktninger fra Vest-Europa # Ungarerne i 1956 og vietnameserne fra 1975 passet inn i verdensbildet i Vest. Men også flyktninger fra militærdiktaturet i Chile fikk vern, etter press fra organisasjoner.
4 # Hva er den beste kilden til hvordan innvandrere i 1970-årene opplevde boligmarkedet i Oslo? # Intervjuer og boligannonser fra tiden # En reiseguide fra 2020|Grunnloven § 2|En statistikk over antall biler # Boligannonser kunne inneholde setninger som stengte utlendinger ute. Sammen med intervjuer viser de både praksis og opplevelse.
45 # En politiker sier: «Norge har alltid vært et homogent land.» Hvilket svar bygger best på historisk kunnskap? # Minoriteter har levd her i århundrer # Ingen har noen gang flyttet til Norge|Alle nordmenn stammer fra vikingene|Norge var homogent helt fram til 1814 # Påstanden overser samer, kvener, skogfinner, romanifolket/taterne, jøder og rom, og innvandring fra Danmark, Tyskland og Sverige.
5 # Hva må en rettferdig sammenligning mellom utvandringen til USA og innvandringen til Norge ta hensyn til? # Ulike lover, arbeidsmarked og tid # At alle som flytter, er like|At bare den ene gruppen hadde det vanskelig|At migrasjon ikke kan sammenlignes # Sammenligning krever at vi ser både likheter, som kjedemigrasjon og språk, og forskjeller i samfunnet de kom til.
5 # To historikere skriver om 1970-årene. Den ene bruker statistikk fra myndighetene, den andre bruker livshistorier. Hva får du ved å lese begge? # Både omfanget og opplevelsen # Bekreftelse på at begge tar feil|Et bevis på hvilken metode som er best|Bare det myndighetene mente # Tall viser mønstre, og fortellinger viser mening. Sammen gir de et rikere svar.`,
  P: `1 # Folk har flyttet til Norge i mange hundre år. # Innvandringen til Norge begynte i 1970.
1 # Kvener er en nasjonal minoritet i Norge. # Kvener er en gruppe som kom til Norge i 2004.
2 # Innvandringsstoppen i 1975 hadde flere unntak. # Etter 1975 fikk ingen flytte til Norge.
2 # Assimilering krever at minoriteten gir opp sin egen kultur. # Assimilering betyr at alle beholder sin egen kultur.
3 # Den samme personen kan ha flere grunner til å flytte. # Hver person har bare én grunn til å flytte.
3 # Norge nektet norske rom innreise i 1934. # Norge ga alle norske rom trygghet i 1934.
4 # Hvem som regnes som innvandrer, endrer seg over tid. # Ordet innvandrer har alltid hatt samme betydning.
5 # Historien kan belyse, men ikke avgjøre, dagens debatt om innvandring. # Historien beviser hva slags innvandringspolitikk som er riktig.`,
  R: `234 # Sett gruppene i rekkefølge etter når de kom til Norge i større tall. # Skogfinner fra Sverige og Finland|Svenske jernbanearbeidere|Flyktninger fra Ungarn|Arbeidere fra Pakistan|Flyktninger fra Bosnia|Arbeidere fra Polen # 1600-tallet, rundt 1900, 1956–57, rundt 1970, 1990-årene og etter 2004.`,
  A: `23 # Koble hendelsen til flyktningene. # Opprøret i Budapest 1956 = Ungarere|Militærkuppet i 1973 = Chilenere|Krigen som sluttet i 1975 = Vietnamesere|Revolusjonen i 1979 = Iranere|Krigen i Jugoslavia i 1990-årene = Bosniere|Angrepet i februar 2022 = Ukrainere`,
  Y: `234 # Når staten krever at en minoritet gir opp språket sitt, er det [assimilering|integrering|diaspora]. Når grupper lever hver for seg, er det [segregering|integrering|migrasjon]. Når alle deltar og kan beholde egen kultur, er det [integrering|assimilering|segregering]. # Begrepene beskriver idealtyper. Virkeligheten har ofte trekk fra flere.`,
  M: `345 # Tenkt boligannonse og kommentarer i en avis, 1974. Trykk på setningene som viser diskriminering. # Hybel til leie på Grünerløkka.|*Utlendinger bes ikke henvende seg.|Leien er 400 kroner i måneden.|*Vi vil ha en skikkelig norsk leieboer.|Ledig fra 1. mars. # Slike formuleringer var vanlige før diskriminering ble forbudt på boligmarkedet. De er direkte spor av holdninger.`,
  S: [
    { g: "123", sp: "Hva slags migrasjon er dette?", sp1: "Hva slags migrasjon er dette?", k: ["Arbeid", "Flukt", "Familie"], t: `0 # Tyske bergmenn til Kongsberg
0 # Polske bygningsarbeidere etter 2004
0 # Svenske anleggsarbeidere rundt 1900
1 # Ungarere etter opprøret i 1956
1 # Jøder som rømte fra Tyskland i 1930-årene
1 # Bosniere under krigen i 1990-årene
2 # Kona og barna kommer etter fra Lahore
2 # En ektefelle flytter til Bergen
2 # Barn får komme til foreldrene i Norge` },
    { g: "345", sp: "Hvilken form for kulturmøte beskrives her?", sp1: "Hvilken form for kulturmøte er dette?", k: ["Assimilering", "Integrering", "Segregering"], t: `0 # Elever får straff for å snakke kvensk
0 # Familier må bruke norsk språk for å få kjøpe jord
0 # Staten vil at minoriteten skal bli usynlig
1 # Foreldre lærer norsk og snakker urdu hjemme
1 # Et kor synger på tre språk 17. mai
1 # En innvandrer blir valgt til kommunestyret
2 # Loven bestemmer hvilke bydeler gruppen får bo i
2 # Egne skoler for hver hudfarge
2 # Naboer som aldri møtes, fordi alt er delt` }
  ],
  X: [["1234", .9, landK("verden", [["HU", "Fra hvilket land kom mange flyktninger etter et opprør i 1956?", "Opprøret i Ungarn ble slått ned av sovjetiske styrker."], ["PK", "Fra hvilket land kom den største gruppen arbeidsinnvandrere rundt 1970?", "Mange kom fra området rundt Kharian i Punjab i Pakistan."], ["VN", "Fra hvilket land flyktet mange med båt etter 1975?", "Norske skip plukket opp vietnamesiske båtflyktninger i Sør-Kina-havet."], ["CL", "Fra hvilket land flyktet mange etter et militærkupp i 1973?", "Kuppet i Chile førte til forfølgelse av politiske motstandere."], ["SO", "Fra hvilket land på Afrikas horn kom mange flyktninger etter at staten brøt sammen i 1991?", "Somalia ligger helt øst i Afrika."]])]]
});

/* ============================== KONFLIKTER I NYERE TID ============================== */
FIG.z_fn = () => kilde("Det internasjonale samfunnet har et ansvar for å beskytte befolkninger mot folkemord, krigsforbrytelser, etnisk rensing og forbrytelser mot menneskeheten.", "Gjengitt med våre ord", "Vedtak på FNs toppmøte", "2005");
FIG.z_nabo = () => kilde("Vi delte kaffe og hagesaks i tjue år. Så begynte radioen å si at de var farlige. En morgen hilste han ikke lenger.", "intervju", TENKT + "kvinne fra Bosnia", "om våren 1992");
FIG.z_tab = () => F.tabell([["Konflikt", "År", "Avtale"], ["Bosnia-Hercegovina", "1992–1995", "Daytonavtalen"], ["Nord-Irland", "ca. 1968–1998", "Langfredagsavtalen"], ["Colombia", "1964–2016", "Fredsavtale med FARC"]]);
hist({
  id: "sf13-nytid", navn: "Konflikter i nyere tid", ikon: "🗞️", om: "Kriger, terror og fred etter 1990, og hvordan vi kan forstå vår egen tid.",
  forklar: () => [
    { t: "Da den kalde krigen tok slutt, håpet mange på en fredeligere verden. Færre stater gikk til krig mot hverandre, men borgerkriger, terror og folkemord fortsatte. Å skrive historie om sin egen tid er krevende: Arkivene er stengt, og vi vet ikke hvordan det ender.", f: F.tidslinje([[1994, "Folkemord i Rwanda"], [1995, "Dayton og Srebrenica"], [2001, "11. september"], [2011, "22. juli, arabisk vår"], [2022, "Storstilt angrep på Ukraina"]]) },
    { t: "**Jugoslavia** ble oppløst i 1990-årene. Politiske ledere brukte nasjonalisme og frykt for å få makt, og naboer ble gjort til fiender. I **Srebrenica** i juli 1995 ble rundt 8000 bosnisk-muslimske gutter og menn drept. En internasjonal domstol har slått fast at det var folkemord.", f: FIG.z_nabo() },
    { t: "I **Rwanda** ble rundt 800 000 mennesker, de fleste tutsier, drept på hundre dager i 1994. FN hadde styrker der, men fikk ikke lov til å gripe inn. Erfaringene førte til tanken om **ansvar for å beskytte** og til Den internasjonale straffedomstolen i Haag.", f: FIG.z_fn() },
    { t: "**11. september 2001** angrep al-Qaida USA. Svaret ble en «krig mot terror», med krig i Afghanistan og i Irak. Norge deltok i Afghanistan i tjue år. **22. juli 2011** ble 77 mennesker drept i Oslo og på Utøya av en høyreekstrem terrorist. Angrepet var rettet mot demokratiet." },
    { t: "**24. februar 2022** gikk Russland til et storstilt angrep på Ukraina, etter å ha tatt Krim i 2014. Et stort flertall i FNs generalforsamling fordømte angrepet som et brudd på folkeretten. Krigen førte til at Finland og Sverige søkte om medlemskap i NATO." },
    { t: "**Pass på:** Når du undersøker pågående konflikter, må du være ekstra nøye med kildene. Bilder, tall og rykter brukes som våpen. Skriv når opplysningen er fra, og skill mellom det som er bekreftet, og det en part hevder. Blir nyhetene tunge, hjelper det å ta pause og snakke med noen.", f: FIG.z_tab() }
  ],
  H: `1991 # Jugoslavia oppløses # flere delstater erklærte seg selvstendige, og kriger brøt ut
1994 # Rwanda # rundt 800 000 mennesker ble drept i et folkemord
1995 # Daytonavtalen # krigen i Bosnia-Hercegovina tok slutt
1998 # Langfredagsavtalen # partene i Nord-Irland ble enige om en fredsavtale
2001 # 11. september # al-Qaida angrep mål i USA
2011 # 22. juli # Norge ble rammet av et høyreekstremt terrorangrep
2022 # Angrepet på Ukraina # Russland gikk til et storstilt angrep på nabolandet`,
  B: `1 # terror # vold mot sivile for å skape frykt og oppnå politiske mål # terrorisme|terroren
1 # borgerkrig # krig mellom grupper i samme land # borgerkrigen|borgerkriger
2 # etnisk rensing # å fordrive en folkegruppe fra et område med vold og trusler # =
2 # radikalisering # prosessen der en person kommer til å godta vold for å nå politiske mål # radikaliseringen
3 # humanitær intervensjon # militær inngripen for å beskytte sivile i et annet land # =
3 # høyreekstremisme # ideologi som bygger på at folk har ulik verdi, og som avviser demokratiet # høyreekstrem|høyreekstremismen
3 # desinformasjon # falske opplysninger som spres med vilje # desinformasjonen
4 # sanksjoner # straffetiltak mot en stat, for eksempel handelsforbud # sanksjon
4 # folkeretten # reglene for forholdet mellom stater, også i krig # folkerett`,
  Q: `1 # Hva skjedde i Rwanda i 1994? # Et folkemord der de fleste ofrene var tutsier # En fredelig oppløsning av landet|En krig mellom Rwanda og Norge|Et valg der alle partier var enige # Rundt 800 000 mennesker ble drept på omtrent hundre dager.
1 # Hvem sto bak angrepene i USA 11. september 2001? # Terrornettverket al-Qaida # Den irakiske hæren|En gruppe fra Nord-Irland|Den sovjetiske etterretningen # Nesten 3000 mennesker ble drept. Angrepene ble starten på USAs «krig mot terror».
1 # Hva var Langfredagsavtalen fra 1998? # En fredsavtale for Nord-Irland # En handelsavtale for Norden|En våpenhvile i Bosnia ~ Der var det Daytonavtalen i 1995.|En avtale om EU-medlemskap # Avtalen delte makten mellom partene etter tretti år med konflikt.
1 # Hva kalles vold mot sivile for å skape frykt og nå politiske mål? # Terror # Sanksjon|Streik|Diplomati # Terror rammer få direkte, men er ment å skremme mange.
2 # Hva skiller de fleste konfliktene etter 1990 fra verdenskrigene? # De er ofte kriger inne i et land # De varer bare noen få dager|De rammer aldri sivile|De utkjempes uten våpen # Borgerkriger der andre stater blander seg inn, har vært vanligst. Ukraina viser at krig mellom stater fortsatt skjer.
2 # Hvilken avtale endte krigen i Bosnia-Hercegovina i 1995? # Daytonavtalen # Karlstadavtalen|Parisavtalen ~ Den fra 2015 gjelder klima.|Osloavtalen ~ Den gjaldt Israel og palestinerne. # Avtalen stanset krigen, men delte landet i to deler med et komplisert styresett.
2 # Hva var målet for terrorangrepet i Norge 22. juli 2011? # Regjeringen og en politisk ungdomsleir # Oljeplattformer i Nordsjøen og anlegg på land|En utenlandsk ambassade i Oslo sentrum|Flyplassen på Gardermoen og jernbanen dit # Angrepet var rettet mot demokratiet og unge som engasjerte seg. 77 mennesker mistet livet.
2 # Hva er Den internasjonale straffedomstolen i Haag til for? # Å dømme enkeltpersoner for de groveste forbrytelsene # Å avgjøre handelskonflikter mellom bedrifter|Å velge generalsekretær i FN|Å dømme land for dårlig økonomi # Domstolen begynte arbeidet i 2002. Ikke alle stormakter har sluttet seg til den.
3 # Les kvinnen fra Bosnia. Hvilken forklaring på konflikten peker kilden mot? # Propaganda gjorde naboer til fiender # Gammelt hat gjorde krig uunngåelig|Naboene hadde alltid levd adskilt|Konflikten handlet om en hagesaks # De hadde levd sammen i tjue år. Historikere advarer mot å forklare krigen med «evig hat». # Hva endret seg først? # z_nabo
3 # Les vedtaket fra 2005. Hva er spenningen i prinsippet? # Vern av sivile mot staters suverenitet # Rike land mot fattige land i handel|Presidenter mot statsministre i FN|Språk mot religion i nye stater # En stat bestemmer over sitt eget område. Men hva om staten selv angriper innbyggerne? Libya i 2011 viste hvor vanskelig det er å bruke prinsippet. # Hvem skal beskyttes, og hvem har vanligvis ansvaret? # z_fn
3 # Hvorfor er 22. juli et tema i historiefaget, ikke bare i nyhetene? # Angrepet bygde på ideer med en lang historie # Det skjedde for over hundre år siden|Alle kilder om det er hemmelige|Det hadde ingen betydning for samfunnet # Høyreekstreme ideer om «rase» og svik har røtter i tidligere ideologier. Å kjenne dem gjør det lettere å svare.
3 # Hvorfor er historier om vår egen tid ekstra vanskelige å skrive? # Vi mangler avstand og innsyn i arkiver # Det finnes for få kilder om de siste tiårene|Historikere har ikke lov til å bruke nettet|Alle er enige om hva som har skjedd # Det finnes svært mange kilder, men de viktigste er ofte hemmelige i 30 til 60 år.
34 # Hva har fredsavtalene i tabellen felles? # Partene måtte gi noe for å få fred # En part ble helt utslettet før avtalen|Alle ble undertegnet i samme by|Ingen av dem fikk hjelp utenfra # Avtaler deler ofte makt, gir amnesti eller lover reformer. Det gir fred, men kan oppleves urettferdig for ofrene. # Hva må til for at begge parter skriver under? # z_tab
4 # Krigen i Irak fra 2003 ble begrunnet med masseødeleggelsesvåpen som ikke ble funnet. Hvorfor er dette viktig i historiefaget? # Også kilder fra myndigheter må prøves # Det viser at etterretning aldri kan brukes|Det viser at krigen ikke fant sted|Det viser at FN hadde gitt klarsignal # Opplysninger kan være feil, overdrevet eller valgt ut. Krigen hadde ikke et klart mandat fra Sikkerhetsrådet og er fortsatt omstridt.
4 # Hvordan kan sosiale medier påvirke moderne konflikter? # Rykter sprer seg fort # De gjør det umulig å spre propaganda|De brukes nesten bare av journalister|De viser alltid hele bildet av krigen # Falske opplysninger når ofte fram før noen har rukket å sjekke dem. Desinformasjon er gammelt, men tempoet er nytt. Samtidig kan bilder fra mobiler også dokumentere overgrep.
4 # Hvorfor søkte Finland og Sverige om medlemskap i NATO i 2022? # Angrepet på Ukraina endret synet på trygghet # De hadde nettopp vært i krig med Norge begge to|De ble okkupert av Russland den samme våren|EU krevde at alle medlemsland ble med # Begge hadde lenge vært alliansefrie. En ytre hendelse førte til et brudd i politikken på få måneder.
45 # Etter 22. juli ble det sagt at svaret skulle være «mer demokrati, mer åpenhet». Hvordan kan en historiker undersøke om det ble slik? # Studere debatter og lover i årene etterpå # Lese bare talene fra den første uken|Spørre om målet var riktig eller galt|Telle hvor mange som kjenner sitatet # Et løfte er en kilde til idealer. Virkningen må undersøkes over tid. Mange overlevende har fortalt om hets i årene etter.
5 # En nettside viser et dramatisk krigsbilde uten dato. Hva bør du gjøre først? # Søke etter når og hvor bildet er tatt # Dele det slik at flere får se det|Sjekke hvor mange som har likt det|Anta at det er falskt og glemme det # Et bildesøk avslører ofte at bilder er gamle eller fra et annet sted. Kildekritikk begynner med opphavet.
5 # Hva er mest problematisk med å si at en pågående krig «kommer til å ende som andre verdenskrig»? # Vi vet ikke utfallet, og forskjellene er store # Andre verdenskrig er for dårlig undersøkt|Kriger ligner aldri på hverandre|Bare militære kan uttale seg om krig # En analogi kan opplyse, men også låse tankene. Åpenhet om usikkerhet er et tegn på kvalitet.`,
  P: `1 # Folkemordet i Rwanda skjedde i 1994. # Folkemordet i Rwanda skjedde i 1945.
1 # 77 mennesker ble drept 22. juli 2011. # Angrepet 22. juli var utført av en fremmed hær.
2 # Domstoler har slått fast at det ble begått folkemord i Srebrenica. # Srebrenica er navnet på en fredsavtale.
2 # Norske soldater tjenestegjorde i Afghanistan. # Norge har ikke deltatt i militære operasjoner etter 1945.
3 # Propaganda kan gjøre naboer til fiender på kort tid. # Folkegrupper som har kranglet før, må alltid ende i krig.
3 # Et stort flertall i FN fordømte angrepet på Ukraina i 2022. # FN støttet angrepet på Ukraina i 2022.
4 # En fredsavtale kan stanse volden uten å løse alle problemer. # En fredsavtale løser alltid konflikten for godt.
5 # Tall fra en krig som pågår, må brukes med forsiktighet. # Tall fra partene i en krig er alltid til å stole på.`,
  R: `123 # Sett hendelsene i rekkefølge. # Jugoslavia går i oppløsning|Folkemordet i Rwanda|Daytonavtalen|Langfredagsavtalen|Terrorangrepene i USA|22. juli i Norge # 1991, 1994, 1995, 1998, 2001 og 2011.
45 # Sett arbeidet med å undersøke en påstand om en pågående krig i en god rekkefølge. # Finn ut hvem som kom med påstanden først|Se etter når og hvor den er fra|Søk etter uavhengige kilder som sier det samme|Vurder hva hver part kan tjene på den|Skriv hva du vet, og hva som er usikkert # Å si tydelig hva vi ikke vet, er en del av god kildebruk.`,
  A: `23 # Koble stedet til hendelsen. # Srebrenica = Folkemord i 1995|Belfast = Konflikt fram til Langfredagsavtalen|Kigali = Hovedstaden i Rwanda|Utøya = Terrorangrepet i 2011|Haag = Internasjonale domstoler`,
  Y: `234 # Å fordrive en gruppe fra et område med vold kalles [etnisk rensing|avkolonisering|avspenning]. Hvis målet er å utslette gruppen helt eller delvis, er det [folkemord|borgerkrig|kupp]. Slike saker kan behandles i [Den internasjonale straffedomstolen|Sametinget|Verdensbanken]. # Begrepene har en juridisk betydning og bør brukes presist.`,
  M: `345 # Tenkt nyhetsmelding. Trykk på setningene som er påstander fra en part, ikke bekreftede opplysninger. # Broen ble ødelagt natt til tirsdag.|*Ifølge hæren var det ingen sivile i nærheten.|Satellittbilder viser skadene.|*Regjeringen sier at motparten startet.|FNs observatører har ikke fått komme inn i området. # «Ifølge» og «sier» viser at opplysningen kommer fra en part. At observatører holdes ute, er en grunn til å være ekstra varsom.`,
  S: [
    { g: "234", sp: "Hvilket nivå ligger forklaringen på?", sp1: "Hvilket nivå ligger forklaringen på?", k: ["Enkeltpersoner", "Samfunnet", "Internasjonalt"], hint: "Handler den om ledere og valg, om forhold i landet, eller om andre stater?", t: `0 # En president nekter å dele makten
0 # En general velger å adlyde
0 # En radiovert oppfordrer til vold
1 # Arbeidsløsheten er høy blant unge
1 # Grupper har ulik tilgang til jord
1 # Pressen er kontrollert av staten
2 # Nabolandet sender våpen
2 # FNs sikkerhetsråd er splittet
2 # En stormakt trekker ut støtten sin` },
    { g: "345", sp: "Hva er styrken i kilden når du undersøker en konflikt?", sp1: "Hva er kilden best til å vise?", k: ["Hva som skjedde", "Hvordan det ble opplevd", "Hva noen ville oppnå"], t: `0 # Satellittbilder av ødelagte bygninger
0 # Rettens gjennomgang av bevis
0 # Tidsstemplede opptak fra flere kameraer
1 # Dagboken til en tenåring i den beleirede byen
1 # Intervju med en familie på flukt
1 # Dikt skrevet i en flyktningleir
2 # Talen presidenten holdt før krigen
2 # Vervingsvideoen til en væpnet gruppe
2 # Plakater hengt opp av hæren` }
  ],
  X: [["1234", 1, landK("verden", [["RW", "Hvor skjedde folkemordet på tutsier i 1994?", "Rwanda er et lite land i Øst-Afrika."], ["AF", "Hvor var norske soldater fra 2001 til 2021?", "Norge deltok i den internasjonale styrken i Afghanistan."], ["IQ", "Hvilket land ble angrepet av USA og allierte i 2003?", "Begrunnelsen var masseødeleggelsesvåpen, som aldri ble funnet i Irak."], ["CO", "Hvor ble det inngått en fredsavtale med FARC i 2016, der Norge var tilrettelegger?", "Colombia hadde hatt over femti år med væpnet konflikt."]])], ["23", .5, landK("europa", [["BA", "I hvilket land ligger Srebrenica?", "Bosnia-Hercegovina var en del av Jugoslavia til 1992."], ["RS", "I hvilket land ligger Beograd, som var hovedstad i Jugoslavia?", "Beograd er i dag hovedstaden i Serbia."]])]]
});

/* ============================== TEKNOLOGI ============================== */
FIG.j_folk = () => F.utvikling([[1750, 0.8], [1800, 1], [1850, 1.3], [1900, 1.6], [1950, 2.5], [1990, 5.3], [2022, 8]], { enhet: "milliarder", navn: "Folk på jorda", farge: "gronn" });
FIG.j_nyhet = () => F.tabell([["Når", "Hvordan nådde nyheten over Atlanteren?"], ["1865", "Skip, rundt tolv dager"], ["1866", "Telegrafkabel, noen minutter eller timer"], ["1969", "Direktesendt fjernsyn, sekunder"], ["2000-tallet", "Mobil, fra hvem som helst til hvem som helst"]]);
FIG.j_telefon = () => kilde("Nå kan forretningsmannen snakke med byen uten å forlate stuen. Jeg er redd vi får det så travelt at ingen lenger skriver et ordentlig brev.", "avis", TENKT + "petit i en norsk avis", "1885");
FIG.j_atom = () => kilde("Strømmen vil bli så billig at ingen gidder å måle den. Barna våre vil fly til jobben og ha all tid i verden.", "Fra et ukeblad", TENKT + "framtidsartikkel", "1955");
FIG.j_begge = () => toKilder(FIG.j_telefon(), FIG.j_atom());
hist({
  id: "sf13-teknologi", navn: "Teknologi og framtidstro", ikon: "📡", om: "Fra telegraf til kunstig intelligens: Hva har teknologien gjort med oss og med troen på framtiden?",
  forklar: () => [
    { t: "Dampmaskinen var bare begynnelsen. Siden 1750 har den ene teknologiske omveltningen fulgt den andre: elektrisitet, kunstgjødsel, antibiotika, bil, fly, datamaskin og internett. Hver av dem endret hva folk kunne gjøre, og hva de **forventet** av framtiden.", f: F.tidslinje([[1844, "Telegrafen"], [1879, "Lyspæren"], [1928, "Penicillin oppdages"], [1969, "Månelandingen"], [1991, "Verdensveven"]]) },
    { t: "**Kommunikasjon:** I 1865 brukte nyheten om drapet på president Lincoln rundt tolv dager fra USA til London. Året etter lå det en telegrafkabel over havet. For første gang kunne nyheter krysse havet raskere enn mennesker.", f: FIG.j_nyhet() },
    { t: "**Mat og helse:** Tidlig på 1900-tallet lærte man å lage kunstgjødsel av nitrogen fra lufta, blant annet hos Norsk Hydro fra 1905 og i langt større skala i Tyskland fra 1913. Sammen med vaksiner, antibiotika og rent vann gjorde det at folketallet vokste fra under to milliarder i 1900 til åtte milliarder i 2022. Den samme kjemien ga også sprengstoff til verdenskrigene.", f: FIG.j_folk() },
    { t: "**Hjemme:** Elektrisk lys, vaskemaskin, bil og p-pille forandret dagliglivet, særlig for kvinner. Men virkningen avhang av lover, priser og normer. Historikere advarer mot **teknologideterminisme**, tanken om at teknologien alene bestemmer utviklingen." },
    { t: "**Framtidstro og framtidsfrykt** følger hverandre. I 1950-årene skulle atomkraften gi nesten gratis strøm, og samtidig fryktet folk atomkrig. Internett skulle spre demokrati, men ga også overvåking og desinformasjon. Hva vi håper og frykter ved kunstig intelligens, blir en kilde for framtidens historikere.", f: FIG.j_atom() },
    { t: "**Pass på:** Spør alltid hvem som fikk nytte av en teknologi, hvem som betalte prisen, og hvor lang tid det tok før den faktisk ble vanlig. Oppfinnelsesåret sier lite om hverdagen til folk flest." }
  ],
  H: `1844 # Telegrafen # Samuel Morse sendte en melding mellom to amerikanske byer
1879 # Lyspæren # Edison viste fram en brukbar elektrisk glødepære
1903 # Motorfly # brødrene Wright fløy for første gang
1928 # Penicillin # Alexander Fleming oppdaget stoffet som ble det første antibiotikumet
1957 # Sputnik # Sovjetunionen sendte opp den første satellitten
1969 # Månelandingen # to amerikanere gikk på månen
1991 # Verdensveven # nettsider med lenker ble åpnet for alle på internett`,
  B: `1 # innovasjon # ny løsning som tas i bruk og endrer noe # innovasjonen|innovasjoner
1 # automatisering # at maskiner overtar arbeid mennesker har gjort # automatiseringen
2 # digitalisering # at informasjon og arbeid flyttes over på datamaskiner og nett # digitaliseringen
2 # antibiotika # medisin som stanser bakterier # antibiotikum
3 # teknologideterminisme # tanken om at teknologien alene bestemmer hvordan samfunnet blir # teknologideterminismen
3 # flerbruksteknologi # teknologi som kan brukes både til fred og krig # =
3 # framtidstro # tillit til at utviklingen vil gjøre livet bedre # fremtidstro|framtidsoptimisme
4 # digitalt skille # forskjell mellom dem som har tilgang til digital teknologi, og dem som ikke har det # digitale skiller|det digitale skillet`,
  Q: `1 # Hva gjorde den elektriske telegrafen mulig? # Å sende nyheter raskere enn mennesker kunne reise # Å snakke sammen med lyd og bilde|Å skrive ut bøker med store opplag|Å fly mellom byer # Meldingene gikk som elektriske signaler gjennom ledninger, og fra 1866 varig over Atlanteren.
1 # Hva ble oppdaget i 1928 og reddet millioner av liv? # Penicillinet # Røntgenstrålene ~ De ble oppdaget i 1895.|Koppevaksinen ~ Den kom i 1796.|Internett # Det ble først produsert i store mengder under andre verdenskrig.
1 # Hvilket land sendte opp den første satellitten? # Sovjetunionen # USA|Storbritannia|Norge # Sputnik ble skutt opp i 1957 og skapte uro i USA. Romkappløpet var del av den kalde krigen.
1 # Hva er automatisering? # At maskiner overtar arbeid # At flere flytter til byene|At arbeidere eier fabrikken|At varer selges på nett # Automatisering har pågått siden de første spinnemaskinene.
2 # Se på tabellen. Når kom det største spranget i hvor raskt en nyhet nådde over havet? # Mellom 1865 og 1866 # Mellom 1866 og 1969|Mellom 1969 og 2000|Det er ikke mulig å se # Fra tolv dager til timer eller minutter. Senere endringer handler mer om hvem som kan sende, og hvor mye. # Sammenlign de to øverste radene. # j_nyhet
2 # Hvordan hang kunstgjødsel sammen med folkeveksten på 1900-tallet? # Større avlinger kunne fø flere # Folk spiste kunstgjødsel direkte|Den gjorde at færre barn ble født|Den erstattet vaksiner og medisin # En stor del av verdens befolkning lever i dag av mat dyrket med nitrogengjødsel. Den fører også til forurensning.
2 # Hvorfor tok det lang tid før elektrisk strøm endret livet på bygda i Norge? # Linjer og kraftverk måtte bygges ut først # Strøm var ikke oppfunnet før 1945|Bygdefolk hadde forbud mot strøm|Strøm virket ikke i kaldt klima # Utbyggingen varte i flere tiår. I noen kommuner i nord kom strømmen først etter andre verdenskrig.
2 # Hva fikk p-pillen å si for kvinners liv fra 1960-årene? # De kunne lettere planlegge utdanning og arbeid # De fikk stemmerett ved valg|De ble lønnet for husarbeid|De fikk tilgang til folketrygden # Den virket sammen med nye lover, holdninger og arbeidsplasser. Teknologien alene forklarer ikke endringen.
3 # Les petiten fra 1885. Hvilken bekymring kjenner du igjen fra vår tid? # At vi får det travlere og skriver dårligere # At apparatene er for dyre å produsere|At telefoner gjør folk fysisk syke|At forretningsmenn skal miste jobben # Bekymringer for ny kommunikasjon går igjen. Det betyr ikke at de alltid tar feil, men at de bør undersøkes. # Hva frykter skribenten at vi slutter med? # j_telefon
3 # Les framtidsartikkelen fra 1955. Hva er den best egnet som kilde til? # Forventningene i 1950-årene # Hvordan folk reiste til jobben i 2000|Hva strøm kostet i 1955|Hvordan atomkraftverk er bygd # Spådommer sier mer om tiden de er skrevet i, enn om framtiden. Etterkrigstiden var preget av vekst og teknologitro. # Når er teksten skrevet? # j_atom
3 # Hva er svakheten i setningen «Internett skapte den arabiske våren»? # Den gjør teknologien til eneste årsak # Internett var ikke oppfunnet ennå|Opprørene skjedde på 1800-tallet|Den legger for mye vekt på fattigdom # Sosiale medier hjalp folk å organisere seg, men arbeidsløshet, korrupsjon og undertrykkelse drev protestene.
3 # Hvorfor var trykkpressen, telegrafen og internett alle en utfordring for makthavere? # De gjorde det vanskeligere å kontrollere informasjon # De krevde svært høye skatter|De kunne bare brukes av soldater|De ble forbudt i alle land # Makthavere har også brukt de samme teknologiene til propaganda og overvåking.
34 # Hva viser grafen over folketallet om tempoet i historien? # Veksten skjøt fart på 1900-tallet # Folketallet har vokst like mye hvert hundreår|Folketallet falt etter 1950|Veksten stanset da industrien kom # Det tok over hundre år å gå fra én til to milliarder, men bare rundt førti år å gå fra tre til seks. Veksten er nå i ferd med å bremse. # Sammenlign 1800–1900 med 1950–2022. # j_folk
4 # Haber-Bosch-metoden ga både kunstgjødsel og sprengstoff. Hva lærer det oss om teknologi? # Bruken avgjøres av mennesker og formål # Oppfinnere vet alltid hva som kommer|Teknologi er alltid til skade i det lange løp|Krig er nødvendig for å lage mat # Dette kalles gjerne flerbruksteknologi. Atomkraft, droner og kunstig intelligens reiser det samme spørsmålet.
4 # Vaskemaskinen skulle gi husmødre fritid. Hvorfor viste studier at husarbeidet tok omtrent like lang tid som før? # Kravene til renhet økte samtidig # Maskinene ble aldri tatt i bruk|Menn overtok vaskingen fra 1950|Familiene fikk mange flere barn # Teknologi endrer også normer. Arbeidet ble lettere, men klærne ble skiftet oftere, og hjelpen utenfra forsvant.
4 # De engelske maskinstormerne i 1811, typografene i 1980-årene og oversettere i dag har noe felles. Hva? # Faget deres ble truet av ny teknologi # De arbeidet alle i tekstilindustrien|De ble alle erstattet av telegrafen|De var alle imot høyere lønn # Kompetanse som har tatt år å lære, kan bli mindre verdt på kort tid. Hvordan samfunnet hjelper dem som rammes, er et politisk valg.
45 # I 1995 skrev en amerikansk forsker at netthandel ikke ville slå an. Hva bør en historiker gjøre med slike spådommer? # Undersøke hvorfor de virket fornuftige da # Le av dem og la dem ligge|Bruke dem som bevis på at forskere tar feil|Regne med at alle spådommer slår feil # Etterpåklokskap er lett. Å forstå hvorfor noe virket usannsynlig, viser hvordan samtiden tenkte.
5 # Hvilken sammenligning gir best hjelp til å tenke om kunstig intelligens? # Hvordan elektrisiteten endret arbeid over flere tiår # Hvordan ett bestemt firma tjente penger i 1900|Hvordan steinaldermennesker laget redskaper|Hvordan en oppfinner fikk ideen sin # Elektrisitet er en teknologi som griper inn i nesten alt, men virkningen kom først da arbeid og fabrikker ble organisert på nytt. Parallellen må likevel prøves mot forskjellene. # Hvilken teknologi endret mange deler av samfunnet samtidig?
5 # «Folk i 1900 trodde på framskrittet. Folk i dag gjør ikke det.» Hva er den beste kritikken av påstanden? # Begge tider har rommet både håp og frykt # Folk i 1900 hadde ingen meninger om teknologi|Alle i dag er optimister|Framskritt fantes ikke før 1950 # En påstand om «folk» må avgrenses: Hvem, hvor og når? Arbeidere, bønder og ingeniører så ulikt på det nye.`,
  P: `1 # Den første satellitten ble skutt opp i 1957. # Den første satellitten ble skutt opp i 1900.
1 # Folketallet på jorda har vokst raskt etter 1900. # Folketallet på jorda har falt etter 1900.
2 # Penicillin ble produsert i store mengder fra 1940-årene. # Penicillin ble brukt i alle sykehus på 1800-tallet.
2 # Samme teknologi kan brukes både til fred og krig. # Teknologi laget for fred kan ikke brukes i krig.
3 # Det kan gå lang tid fra en oppfinnelse til den blir vanlig. # Nye oppfinnelser er i bruk hos alle etter ett år.
3 # Gamle spådommer er gode kilder til tiden de ble skrevet i. # Gamle spådommer er uten verdi for historikere.
4 # Lover og normer påvirker hvordan teknologi blir brukt. # Teknologien alene avgjør hvordan samfunnet blir.
5 # Virkningen av ny teknologi kan være ulik for ulike grupper. # Ny teknologi gir alltid alle de samme fordelene.`,
  R: `123 # Sett teknologiene i rekkefølge etter når de kom. # Telegrafen|Telefonen|Motorflyet|Fjernsyn i norske hjem|Verdensveven|Smarttelefonen # 1844, 1876, 1903, fra 1960, 1991 og for alvor fra 2007.`,
  A: `234 # Koble teknologien til en følge for folks liv. # Elektrisk lys = Arbeid og lesing etter mørkets frembrudd|Kjøleskap = Mat kan lagres lenge hjemme|Bil = Folk kan bo langt fra arbeidet|Antibiotika = Infeksjoner blir sjelden dødelige|Kunstgjødsel = Større avlinger på samme jord|Telegraf = Priser i to verdensdeler blir likere`,
  Y: `345 # Å si at teknologien alene styrer utviklingen, kalles [teknologideterminisme|framtidstro|automatisering]. Kritikerne svarer at [lover og verdier|vær og vind|flaks alene] også avgjør, og at en oppfinnelse først får betydning når den blir [tatt i bruk|patentert|forbudt]. # Samspillet mellom teknologi og samfunn går begge veier.`,
  M: `345 # Tenkt reklame for et kjøkken, 1958. Trykk på setningene som viser tidens syn på kjønn eller framtid, ikke bare varen. # Ovnen har fire plater.|*Endelig får husmor tid til å gjøre seg pen før mannen kommer hjem.|Skapene leveres i hvitt og grønt.|*Slik lever alle i 1980!|Kontakt nærmeste forhandler. # Reklame er en god kilde til idealer. Den viser hva selgeren trodde at kundene drømte om, ikke hvordan folk faktisk levde.`,
  S: [
    { g: "1234", sp: "Hvilket område endret teknologien mest?", sp1: "Hvilket område endret denne teknologien mest?", k: ["Kommunikasjon", "Helse og mat", "Transport"], t: `0 # Telegrafen
0 # Radio
0 # Internett
1 # Penicillin
1 # Kunstgjødsel
1 # Vaksine mot polio
2 # Dampskipet
2 # Jetflyet
2 # Containeren for frakt av varer` },
    { g: "345", sp: "Viser utsagnet teknologideterminisme eller et samspill mellom teknologi og samfunn?", sp1: "Teknologideterminisme eller samspill?", k: ["Teknologideterminisme", "Samspill"], t: `0 # «Bilen gjorde forstedene uunngåelige.»
1 # «Forstedene vokste fordi staten bygde veier og ga billige lån.»
0 # «Når maskinen er oppfunnet, kan ingen stanse utviklingen.»
1 # «Fabrikken ble tryggere da loven krevde det.»
0 # «Mobiltelefonen har bestemt hvordan ungdom er.»
1 # «P-pillen fikk ulik virkning etter hvilke lover landet hadde.»
0 # «Trykkpressen skapte reformasjonen helt alene.»
1 # «Internett ble slik vi kjenner det gjennom politiske valg.»` }
  ],
  rask: `Første satellitt # Sputnik # Apollo|Explorer|Voyager|Hubble
Oppdaget penicillin # Fleming # Pasteur|Edison|Jenner|Curie
Mennesket på månen # 1969 # 1957|1945|1975|1989
Første motorfly # 1903 # 1844|1879|1928|1914
Lyspæren # Edison # Morse|Watt|Fleming|Wright
Telegrafen # Morse # Edison|Bell|Marconi|Watt
Verdensveven # 1991 # 1969|1957|1975|2007
Maskiner overtar # automatisering # migrasjon|avspenning|boikott`
});

/* ============================== FRED OG FORSONING ============================== */
FIG.t_tab = () => F.tabell([["Fredsslutning", "Hva var ideen?"], ["Wien, 1815", "Balanse mellom stormaktene, også den tapende"], ["Versailles, 1919", "Straff og et nytt folkeforbund"], ["Etter 1945", "Rettssaker, gjenreising og samarbeid"], ["Nord-Irland, 1998", "Delt makt mellom partene"]]);
FIG.t_gjerning = () => kilde("Jeg forteller dette fordi familien har rett til å vite hvor han er. Jeg ber ikke om å bli tilgitt. Det har jeg ikke krav på.", "Fra et vitnemål", TENKT + "tidligere politimann i Sør-Afrika", "1997");
FIG.t_offer = () => kilde("Nå vet jeg hva som skjedde, og det er mer enn jeg hadde før. Men han går fri, og sønnen min er borte. Kall det gjerne fred. Rettferdighet er det ikke.", "Fra et vitnemål", TENKT + "mor i Sør-Afrika", "1997");
FIG.t_begge = () => toKilder(FIG.t_gjerning(), FIG.t_offer());
FIG.t_trapp = () => F.flyt(["Våpenhvile", "Forhandlinger", "Fredsavtale", "Gjenreising og rettsoppgjør", "Forsoning"], { farger: ["graa", "bla", "gul", "oransje", "gronn"] });
hist({
  id: "sf13-fred", navn: "Fred og forsoning", ikon: "🤝", om: "Når varer freden? Fra Wien i 1815 til sannhetskommisjoner i vår tid.",
  forklar: () => [
    { t: "Det er forskjell på at skytingen stanser, og at det blir fred. Fredsforskere skiller mellom **negativ fred**, som betyr fravær av krig, og **positiv fred**, der også årsakene til volden er borte. Veien fra det ene til det andre kan ta generasjoner.", f: FIG.t_trapp() },
    { t: "Hvordan skal seierherrene behandle den som tapte? I **Wien** i 1815 fikk Frankrike være med ved bordet, og Europa unngikk storkrig i lang tid. I **Versailles** i 1919 ble Tyskland holdt utenfor og straffet. Etter **1945** ble lederne dømt, men landet ble gjenreist.", f: FIG.t_tab() },
    { t: "Vest-Europa valgte **samarbeid**. I 1951 la Frankrike, Vest-Tyskland og fire andre land kull og stål under felles styring, slik at krig mellom dem skulle bli umulig. Det ble starten på EU. Norge stemte nei til medlemskap i 1972 og 1994, men er med i EØS.", f: F.tidslinje([[1815, "Wien"], [1919, "Versailles"], [1951, "Kull- og stålunionen"], [1995, "Dayton"], [1998, "Langfredagsavtalen"]]) },
    { t: "Etter borgerkrig og diktatur må folk leve side om side. **Sannhetskommisjonen** i Sør-Afrika lot ofre fortelle, og gjerningspersoner kunne få **amnesti** hvis de fortalte alt og handlingen var politisk. Noen opplevde det som en lettelse, andre som urett.", f: FIG.t_begge() },
    { t: "**Norge** har ofte vært tilrettelegger, blant annet for Oslo-avtalen mellom Israel og PLO i 1993 og avtalen i Colombia i 2016. Resultatene varierer. En tredjepart kan åpne en dør, men bare partene selv kan gå gjennom den." },
    { t: "**Pass på:** Å spørre «virket avtalen?» krever at du sier hva du måler: Ble volden borte? Fikk ofrene oppreisning? Kunne folk stemme og flytte hjem? Svaret kan være ja på ett punkt og nei på et annet." }
  ],
  H: `1815 # Wienerkongressen # stormaktene ordnet Europa på nytt etter Napoleonskrigene
1901 # Nobels fredspris # prisen ble delt ut for første gang i Kristiania
1919 # Versaillesfreden # fredsavtalen med Tyskland ble undertegnet
1945 # FN opprettes # 51 stater gikk sammen for å hindre nye kriger
1951 # Kull- og stålunionen # seks land i Vest-Europa la viktige næringer under felles styring
1993 # Oslo-avtalen # Israel og PLO anerkjente hverandre etter hemmelige samtaler i Norge
1998 # Langfredagsavtalen # partene i Nord-Irland ble enige om å dele makten`,
  B: `1 # forsoning # prosessen der tidligere fiender lærer å leve sammen igjen # forsoningen
1 # fredsavtale # avtale som avslutter en krig og fastsetter vilkårene etterpå # fredsavtalen|fredsslutning
2 # negativ fred # fravær av krig og direkte vold # =
2 # positiv fred # tilstand der også urett og andre årsaker til vold er borte # =
2 # mekling # at en tredjepart hjelper to parter å bli enige # megling|meklingen
3 # amnesti # at noen slipper straff for det de har gjort # amnestiet
3 # sannhetskommisjon # utvalg som skal avdekke overgrep og la ofre bli hørt # sannhetskommisjonen|sannhets- og forsoningskommisjon
4 # overgangsrettferdighet # hvordan et samfunn håndterer overgrep etter krig eller diktatur # overgangsjustis`,
  Q: `1 # Hva betyr negativ fred? # Fravær av krig og direkte vold # At freden er til skade for alle|At alle konflikter er løst for godt|At den ene parten har tapt alt # Ordet «negativ» betyr at noe er borte, ikke at det er dårlig.
1 # Hva var målet da FN ble opprettet i 1945? # Å bevare fred og hindre nye verdenskriger # Å dele verden mellom USA og Sovjetunionen|Å gi Tyskland tilbake koloniene|Å innføre felles valuta i Europa # 51 stater var med fra starten. Den første generalsekretæren var nordmannen Trygve Lie.
1 # Hva gjorde sannhetskommisjonen i Sør-Afrika? # Den lot ofre og gjerningspersoner fortelle # Den bestemte hvem som skulle vinne valget|Den delte landet i to stater|Den gjeninnførte apartheid # Kommisjonen begynte i 1996 og ble ledet av erkebiskop Desmond Tutu.
1 # Hvilken pris deles ut i Oslo hvert år for arbeid for fred? # Nobels fredspris # Holbergprisen|Abelprisen ~ Den går til matematikk.|Karlsprisen # Prisen har vært delt ut siden 1901, og flere av tildelingene har vært omstridt.
2 # Se på tabellen. Hva skiller Wien fra Versailles? # Den tapende parten fikk delta # Begge avtalene opprettet FN|I Wien ble det holdt rettssaker|I Versailles ble makten delt likt # Frankrike ble med i stormaktenes samarbeid igjen etter få år. Tyskland fikk ikke forhandle i 1919. # Hva står det om den tapende parten? # t_tab
2 # Hvorfor la seks land kull og stål under felles styring i 1951? # Da ble det vanskelig å ruste opp mot hverandre # De hadde for lite kull til oppvarming|USA hadde forbudt privat eie|De ville bygge en felles hær mot Storbritannia # Kull og stål var grunnlaget for våpenindustri. Samarbeidet ble starten på dagens EU.
2 # Hva var Oslo-avtalen fra 1993? # En avtale mellom Israel og PLO # En avtale mellom Norge og EU|En avtale om klima mellom FN-land|En avtale mellom USA og Vietnam # Avtalen ga palestinerne begrenset selvstyre i noen områder. Den skulle føre til en endelig fred, men de vanskeligste spørsmålene ble aldri løst.
2 # Hva innebar Langfredagsavtalen? # Partene i Nord-Irland skulle dele makten # Nord-Irland ble en egen stat|Irland ble en del av Storbritannia|Alle partier ble forbudt # Avtalen ga også mulighet for en framtidig folkeavstemning om å samle Irland.
3 # Les de to vitnemålene fra Sør-Afrika. Hva er spenningen mellom dem? # Sannhet kan gis uten straff # Politimannen nekter for det han har gjort|Moren ønsker ikke å vite noe|Begge mener at saken er ferdig # Amnesti gjorde det mulig å få vite hva som hadde skjedd. Prisen var at noen skyldige gikk fri. # Hva har moren fått, og hva savner hun? # t_begge
3 # Hvorfor er amnesti omstridt? # Det kan gi fred på bekostning av rettferdighet # Det gir ofrene økonomisk støtte|Det gjelder bare for soldater som har flyktet|Det betyr at krigen fortsetter # Uten løfte om amnesti ville noen parter kanskje ikke ha lagt ned våpnene. Ofre kan likevel oppleve det som et nytt svik.
3 # Hva er en mulig forklaring på at freden etter 1945 holdt i Vest-Europa? # Økonomisk samarbeid og vekst # Alle land avskaffet hærene sine|Tyskland ble holdt fattig i femti år|Landene sluttet å handle med hverandre # Også den kalde krigen, amerikansk nærvær og minnet om krigen bidro. Én forklaring er sjelden nok.
3 # Hva kan en tredjepart bidra med i en fredsprosess? # Et trygt sted og tillit mellom partene # Et endelig svar på hvem som har rett|En hær som vinner krigen for den ene|Makt til å avsette lederne # Norge har brukt lang erfaring, penger og kontakter, men kan ikke tvinge fram fred.
34 # Fredsavtalen for Bosnia stanset krigen, men delte politikken etter folkegruppe. Hva slags fred ga den? # Først og fremst negativ fred # Først og fremst positiv fred|Ingen form for fred|Bare økonomisk framgang # Volden tok slutt, men skillelinjene fra krigen ble bygd inn i styresettet. Det kan gjøre forsoning vanskeligere.
4 # Hva er den beste grunnen til å være varsom med setningen «Versailles førte til Hitler»? # Mye skjedde mellom 1919 og 1933 # Hitler var allerede kansler i 1919|Freden ble aldri undertegnet|Tyskland tjente godt på avtalen # Tysk økonomi bedret seg midt i 1920-årene. Uten depresjonen og politiske valg kunne utviklingen blitt en annen.
4 # Nobels fredspris har gått til både aktivister og statsledere. Hvorfor er prisen selv en kilde til historie? # Den viser hva samtiden regnet som fredsarbeid # Den viser hvem som objektivt gjorde mest|Den deles bare ut når all krig er slutt|Den er bestemt av den norske regjeringen # Tildelingene gjenspeiler verdier og politiske vurderinger. Prisen deles ut av en egen komité, ikke av regjeringen.
4 # Hvordan er sannhetskommisjonen om fornorsking ulik den i Sør-Afrika? # Den kunne ikke gi noen amnesti # Den gjaldt en borgerkrig|Den ble ledet av FN|Den bygde ikke på vitnemål # Den norske kommisjonen samlet kunnskap og personlige historier og foreslo tiltak for forsoning. Begge ga plass til stemmer som ikke var blitt hørt.
45 # Hvilket spørsmål passer best for å vurdere om en fredsslutning har skapt forsoning? # Stoler folk på hverandre og på staten? # Hvor lang var avtaleteksten?|Hvor mange diplomater var til stede?|Hva het hotellet der de møttes? # Forsoning handler om forhold mellom mennesker over tid. Den kan undersøkes med intervjuer, valgdeltakelse, skoler og naboskap.
5 # En elev konkluderer: «Straff gir ny krig, og tilgivelse gir fred.» Hvilket moteksempel er best? # Rettssakene i Nürnberg og varig fred etterpå # Skuddene i Sarajevo i 1914|At Norge var nøytralt i 1914|At Napoleon tapte ved Waterloo # Straff mot enkeltpersoner kombinert med gjenreising ga et annet resultat enn straff mot et helt folk. Hvem som straffes, betyr mye. # Når ble noen straffet uten at det kom en ny krig?
5 # Hva må være med for å svare godt på om fredsslutninger har bidratt til fred og forsoning? # Flere eksempler, tydelige kriterier og ulike parters syn # En liste over alle fredsavtaler siden 1750|Egne følelser om hvem som fortjente å vinne|Ett eksempel der freden varte lenge # Begrunnede kriterier gjør drøftingen etterprøvbar. Da kan andre være uenige med deg på en saklig måte.`,
  P: `1 # En våpenhvile er ikke det samme som en fredsavtale. # En våpenhvile løser alle årsakene til en krig.
1 # Nordmannen Trygve Lie var FNs første generalsekretær. # Fridtjof Nansen var FNs første generalsekretær.
2 # Frankrike fikk delta i Wien etter Napoleonskrigene. # Frankrike ble delt opp i småstater i 1815.
2 # Kull- og stålunionen skulle blant annet hindre krig. # Kull- og stålunionen var en militærallianse mot USA.
3 # Amnesti kan gjøre det lettere å få fram sannheten. # Amnesti betyr at gjerningspersonen får livstid i fengsel.
3 # En tredjepart kan hjelpe, men ikke tvinge fram fred. # En tredjepart kan alene bestemme at det skal bli fred.
4 # En avtale kan lykkes med å stanse vold og mislykkes med forsoning. # En avtale som stanser volden, gir alltid forsoning.
5 # Forsoning kan ta flere generasjoner. # Forsoning er ferdig den dagen avtalen undertegnes.`,
  R: `234 # Sett fredsslutningene i rekkefølge. # Wienerkongressen|Versaillesfreden|FN-pakten|Oslo-avtalen|Daytonavtalen|Fredsavtalen med FARC i Colombia # 1815, 1919, 1945, 1993, 1995 og 2016.`,
  A: `23 # Koble personen til fredsarbeidet. # Fridtjof Nansen = Hjelp til flyktninger etter 1918|Trygve Lie = FNs første generalsekretær|Desmond Tutu = Sannhetskommisjonen i Sør-Afrika|Bertha von Suttner = Boken «Ned med våpnene!»|Martin Luther King = Ikkevoldelig kamp for borgerrettigheter i USA`,
  Y: `234 # Når kampene stanser, men uretten består, kaller vi det [negativ fred|positiv fred|total krig]. Når også årsakene til volden er borte, er det [positiv fred|negativ fred|amnesti]. Veien dit krever ofte [forsoning|okkupasjon|opprustning]. # Begrepene ble gjort kjent av fredsforskeren Johan Galtung.`,
  M: `345 # Tenkt utdrag fra en fredsavtale. Trykk på punktene som handler om forsoning, ikke bare om å stanse kampene. # Alle våpen skal leveres inn innen 90 dager.|*Familiene skal få vite hva som skjedde med de savnede.|Styrkene trekkes tilbake bak elven.|*Skolene skal bruke lærebøker begge parter har godkjent.|Fangene skal utveksles den første uken. # Sannhet om savnede og felles lærebøker handler om tillit på lang sikt. De andre punktene avslutter krigen.`,
  S: [
    { g: "1234", sp: "Passer dette best til negativ eller positiv fred?", sp1: "Negativ eller positiv fred?", k: ["Negativ fred", "Positiv fred"], hint: "Negativ fred: volden har stanset. Positiv fred: også årsakene er borte.", t: `0 # Soldatene har lagt ned våpnene
1 # Begge grupper går på samme skole og blir venner
0 # En mur skiller partene, og det er rolig
1 # Minoriteten har fått like rettigheter
0 # FN-styrker vokter grensen
1 # Domstolene behandler alle likt
0 # Våpenhvilen har vart i to uker
1 # Jord er gitt tilbake til dem som mistet den` },
    { g: "345", sp: "Hva var hovedideen i fredsslutningen?", sp1: "Hva er hovedideen i tiltaket?", k: ["Straff", "Samarbeid", "Sannhet"], t: `0 # Taperen må betale krigserstatning
0 # Ledere stilles for retten
0 # Landet mister områder og får forbud mot stor hær
1 # Tidligere fiender lager en felles industripolitikk
1 # Partene deler regjeringsmakten
1 # Felles handel og åpne grenser
2 # Åpne høringer der ofre forteller
2 # Arkivene til det hemmelige politiet åpnes
2 # En kommisjon leter etter savnede` }
  ]
});

/* ============================== EN HISTORISK PERSON ============================== */
FIG.l_hylle = () => kilde("Alt han gjorde, gjorde han for andre. Slike menn fødes bare én gang i et århundre, og vi kan bare bøye hodet i takk.", "Fra en minnetale", TENKT + "tale ved en statsmanns grav", "1930");
FIG.l_kritisk = () => kilde("Han ble hyllet for hjelpearbeidet, men han talte sjelden om dem hjemme som ikke hadde brød. Kanskje så han det ikke selv.", "avis", TENKT + "kronikk om samme mann", "1931");
FIG.l_begge = () => toKilder(FIG.l_hylle(), FIG.l_kritisk());
FIG.l_flyt = () => F.flyt(["Samtiden: Hva var vanlig å mene?", "Bakgrunnen: familie, kjønn, klasse", "Handlingsrommet: makt og risiko", "Valgene personen tok", "Følgene, tilsiktet eller ikke"], { farger: ["bla", "turkis", "gul", "oransje", "gronn"] });
hist({
  id: "sf13-person", navn: "Undersøk en historisk person", ikon: "👤", om: "Tenkning, handlingsrom og valg: Hvordan forstå et menneske i sin egen tid?", lang: true, uprovd: true,
  forklar: () => [
    { t: "Å undersøke en historisk person er mer enn å skrive en levnetsbeskrivelse. Oppgaven er å forstå **tenkningen**, **handlingsrommet** og **valgene** i lys av samtiden. Da kan ett menneske bli et vindu inn til en hel tid.", f: FIG.l_flyt() },
    { t: "Begynn med en **problemstilling**. «Hvem var Marcus Thrane?» gir en oppramsing. «Hvorfor valgte Thrane å samle underskrifter i stedet for å gjøre opprør?» gir en undersøkelse med et svar du må begrunne." },
    { t: "Unngå **anakronisme**, å måle fortiden med tanker som ikke fantes. Men unngå også å unnskylde alt med «slik var tiden». Finn ut om noen i samtiden mente noe annet. Fantes det motstemmer, var andre standpunkter mulige." },
    { t: "Vær på vakt mot **helteskildringer**. Biografier, minnetaler og selvbiografier har ofte et mål. Les flere, og se etter hva som ikke blir nevnt. Husk også at folk flest ikke etterlot seg brev og taler. Hvem vi *kan* skrive om, er formet av makt.", f: FIG.l_begge() },
    { t: "Et eksempel: **Elsa Laula Renberg** var reineier, forfatter og politisk organisator. Hun levde i en tid da samer ble omtalt som et døende folk, og da få kvinner talte offentlig. Likevel skrev hun, reiste og samlet folk til landsmøtet i 1917. Hvilke ressurser hadde hun, og hva risikerte hun?" },
    { t: "**Pass på:** Personen er sjelden en ren årsak. Ville det samme ha skjedd uten henne eller ham? Drøft forholdet mellom **aktør** og **struktur**, og avslutt med hva undersøkelsen din ikke kan svare på." }
  ],
  H: `1791 # Olympe de Gouges # den franske forfatteren skrev en erklæring om kvinners rettigheter
1845 # Henrik Wergeland dør # dikteren som kjempet for jødenes adgang til riket, døde
1884 # Gina Krog # hun var med på å stifte Norsk Kvinnesaksforening
1917 # Elsa Laula Renberg # hun samlet samer til landsmøte i Trondheim
1922 # Fridtjof Nansen # han fikk Nobels fredspris for arbeidet med flyktninger og nødhjelp
1943 # Sophie Scholl # studenten ble henrettet for å ha delt ut flygeblader mot nazismen
1990 # Nelson Mandela # han ble løslatt etter 27 år i fengsel`,
  B: `1 # biografi # framstilling av et menneskes liv # biografien
1 # samtid # tiden en person levde i # samtiden
2 # anakronisme # å legge noe til en tid der det ikke hører hjemme, også tanker og verdier # anakronismen|anakronistisk
2 # historisk empati # å forstå hvordan mennesker tenkte ut fra sin egen situasjon # =
3 # aktør # person eller gruppe som handler og tar valg # aktøren|aktører
3 # struktur # varige forhold som økonomi, lover og normer som setter rammer for hva folk kan gjøre # strukturer|strukturen
4 # hagiografi # ukritisk hyllest av en person, opprinnelig om helgener # helteskildring
4 # representativitet # i hvilken grad en person eller kilde kan stå for flere # representativ|representativiteten`,
  Q: `1 # Hva må du forstå for å vurdere valgene til en historisk person? # Samtiden personen levde i # Hva du selv ville valgt i dag|Hvilken farge personen likte best|Hvor mange bøker som er skrevet # Valg gir mening ut fra det folk visste, trodde og kunne gjøre den gangen.
1 # Hva er en biografi? # En framstilling av et menneskes liv # En liste over årstall i kronologisk orden|En fredsavtale mellom to nabostater|En samling av lover fra middelalderen # Biografier kan være skrevet av andre eller av personen selv, da kalt selvbiografi.
1 # Hva fikk Fridtjof Nansen Nobels fredspris for i 1922? # Arbeidet for flyktninger og krigsfanger # Skituren over innlandsisen på Grønland ~ Den gjorde ham berømt, men ga ikke prisen.|Ferden med «Fram» mot Nordpolen|Forhandlingene med Sverige i 1905 # Han var Folkeforbundets høykommissær for flyktninger og ledet hjelpearbeid mot sult.
1 # Hvilken person kjempet mot apartheid og ble president i 1994? # Nelson Mandela # Mahatma Gandhi|Kwame Nkrumah|Desmond Tutu ~ Han var erkebiskop og ledet sannhetskommisjonen. # Mandela hadde da sittet 27 år i fengsel.
2 # Hvilken problemstilling om en person er best? # Hvorfor krevde Gina Krog full stemmerett så tidlig? # Når og hvor ble Gina Krog født, og når døde hun?|Var Gina Krog den flotteste kvinnen i sin tid?|Hva het foreldrene og søsknene til Gina Krog? # Den er åpen, avgrenset og krever at du undersøker både tenkning og samtid.
2 # Hva er anakronisme? # Å måle fortiden med tanker som ikke fantes da # Å bruke for mange kilder samtidig|Å skrive hendelser i riktig rekkefølge|Å skrive om en person som fortsatt lever # «Hvorfor var ikke Napoleon demokrat slik vi er?» er et eksempel. Spørsmålet forutsetter noe som ikke var vanlig.
2 # Hvilken kilde er nærmest det personen selv tenkte? # Private brev fra tiden # En statue reist hundre år senere|En lærebok fra 1990|Et frimerke med bildet av personen # Også brev må leses kritisk. Vi skriver ulikt til en venn, en motstander og en avis.
2 # Hvorfor finnes det flere biografier om statsmenn enn om tjenestejenter? # De etterlot seg flere kilder # Tjenestejenter levde ikke interessante liv|Det er forbudt å skrive om ukjente personer|Tjenestejenter ble ikke registrert noe sted # Fra 1970-årene har historikere arbeidet for å finne stemmene til dem som ikke skrev taler og brev.
3 # Les de to tekstene om den samme mannen. Hvordan bør du bruke dem? # Sammenligne dem og lete etter flere kilder # Velge den som gir det hyggeligste bildet|Forkaste begge, siden de er så uenige|Bruke den som er skrevet sist av dem # Minnetaler hyller, og kronikker kan ha et politisk mål. Forskjellen sier noe om både mannen og avsenderne. # Hva slags tekster er dette? # l_begge
3 # Henrik Wergeland kjempet for at jøder skulle få adgang til riket. Hva viser det om samtiden? # Andre standpunkter enn forbudet var mulige # Alle på Stortinget var enige med ham fra starten|Forbudet var ukjent for folk flest i landet|Forbudet ble opphevet den samme uken # At noen protesterte, gjør det vanskelig å si at «ingen visste bedre». Forbudet ble opphevet i 1851.
3 # Sophie Scholl var 21 år da hun ble henrettet i 1943. Hvorfor er samtiden viktig for å forstå valget hennes? # Den viser hvor stor risiko hun tok # Den viser at alle studenter gjorde det samme|Den viser at flygeblader var lovlige|Den gjør valget hennes uforståelig # Som yngre hadde hun selv vært med i nazistenes jenteforbund. Oppvekst, tro, venner og kunnskap om krigsforbrytelser endret synet hennes.
3 # Hva er en strukturforklaring på at Marcus Thrane fikk så mange tilhengere? # Dårlige kår for husmenn og arbeidere # Han var en god taler|Han hadde lest om sosialisme i utlandet|Han valgte å gi ut et eget blad # De tre andre handler om personen. En god drøfting viser hvordan de virket sammen.
34 # Mandela gikk i 1961 fra ikkevold til å støtte væpnet kamp. Hva må med for å drøfte valget rettferdig? # At fredelige protester var møtt med drap og forbud # At han ble landets president over tretti år senere|At Gandhi hadde levd i Sør-Afrika mange år før|At motstanderne hans var uenige i valget han tok # I Sharpeville i 1960 skjøt politiet mot demonstranter, og ANC ble forbudt. Utfallet i 1994 kunne ingen kjenne i 1961.
4 # Winston Churchill er blitt hyllet for innsatsen mot nazismen og kritisert for synet på kolonifolk. Hva er den beste måten å behandle det på? # Undersøke begge deler i sammenheng # Velge ett av bildene og fjerne det andre|La være å skrive om ham|Regne ut om han var mest god eller ond # Mennesker er sammensatte. Historikerens oppgave er å forklare, ikke å gi en karakter.
4 # Hva er den viktigste begrensningen ved selvbiografier? # Forfatteren vil gjerne framstå godt # Forfatteren husker alltid årstallene feil|De er skrevet av noen som ikke var til stede|De kan ikke brukes i skolearbeid # De er likevel verdifulle, særlig til å undersøke hvordan personen ønsket å bli husket.
4 # Hvordan kan en ukjent persons liv gi kunnskap om en hel tid? # Det viser hvordan strukturer ble opplevd # Det beviser at alle hadde det likt|Det viser hva regjeringen bestemte|Det gjør statistikk unødvendig # Slik mikrohistorie må settes i sammenheng med annen kunnskap for å vise hva som var typisk, og hva som var spesielt.
45 # «Uten Hitler, ingen andre verdenskrig.» Hva slags påstand er det, og hva er problemet? # Kontrafaktisk, og den kan ikke prøves # Vitenskapelig, og den er bevist for lenge siden|Moralsk, og den handler bare om skyld|Anakronistisk, fordi krigen kom i 1939 # Tankeeksperimenter kan hjelpe oss å veie aktør mot struktur, men svaret forblir usikkert.
5 # Du skal undersøke en kvinne som drev butikk i en liten by rundt 1900. Hvilke kilder gir mest samlet? # Folketelling, regnskap, annonser og avisnotiser # En roman fra 2010 og en film|Grunnloven og en norgeshistorie|Et portrett av kongen og et kart over Europa # Små spor fra flere steder kan settes sammen. Folketellingene fra 1900 og 1910 er tilgjengelige for alle på nettet.
5 # En klassekamerat skriver: «Han var sin tids barn, så vi kan ikke kritisere ham.» Hva er det beste svaret? # Undersøk om noen kritiserte det samme da # Vi kan aldri mene noe om det som er fortid|Alle i fortiden var like ille som ham|Fortiden skal bare dømmes med dagens lover # Var det motstemmer da, er kritikken ikke anakronistisk. Slik kan du vurdere uten å være etterpåklok.`,
  P: `1 # En person må forstås ut fra tiden han eller hun levde i. # Alle personer kan forstås uten kunnskap om samtiden.
2 # En minnetale framhever ofte det gode. # En minnetale gir alltid et nøytralt bilde.
2 # Kvinner og arbeidere har etterlatt seg færre skriftlige kilder. # Alle grupper har etterlatt seg like mange kilder.
3 # Å forstå en handling er ikke det samme som å godta den. # Å forstå en handling betyr å synes at den var riktig.
3 # Personer handler innenfor rammer de ikke har valgt selv. # Store personer kan gjøre akkurat det de vil.
4 # Selvbiografier er nyttige, men må sammenlignes med andre kilder. # Selvbiografier er den eneste sikre kilden til et liv.
5 # Kritikk i samtiden viser at andre valg var mulige å tenke. # Ingen i fortiden kunne vite at urett var urett.`,
  R: `234 # Sett arbeidet med en historisk person i en god rekkefølge. # Velg person og lag en åpen problemstilling|Skaff oversikt over samtiden|Finn kilder av og om personen|Vurder kildene og sammenlign dem|Drøft handlingsrom og valg|Skriv en konklusjon som svarer på problemstillingen # Problemstillingen styrer hva du leter etter. Den kan justeres underveis.`,
  A: `23 # Koble personen til kampsaken. # Olympe de Gouges = Kvinners rettigheter i den franske revolusjonen|Henrik Wergeland = Jøders adgang til Norge|Elsa Laula Renberg = Samiske rettigheter|Mahatma Gandhi = Indias selvstendighet|Eleanor Roosevelt = Menneskerettighetserklæringen`,
  Y: `345 # Å si at Thrane lyktes fordi han var modig, er en [aktørforklaring|strukturforklaring|anakronisme]. Å peke på husmennenes kår er en [strukturforklaring|aktørforklaring|hagiografi]. En god drøfting [kombinerer|utelater|forveksler] dem. # Personen og forholdene virker sammen.`,
  M: `345 # Tenkt utdrag fra en biografi. Trykk på setningene der forfatteren hyller i stedet for å undersøke. # Hun ble født i Kristiania i 1862.|*Alt i vuggen lyste viljen av henne.|I 1890 holdt hun sitt første foredrag.|*Ingen kunne stå seg mot det rene hjertet hennes.|Foredraget ble omtalt i tre aviser. # Setningene kan ikke belegges og har som mål å skape beundring. De tre andre kan sjekkes i kilder.`,
  S: [
    { g: "234", sp: "Er dette en aktørforklaring eller en strukturforklaring?", sp1: "Aktør- eller strukturforklaring?", k: ["Aktør", "Struktur"], t: `0 # Nansen brukte berømmelsen sin til å samle inn penger.
1 # Verdenskrigen hadde etterlatt millioner på flukt.
0 # Gina Krog nektet å gå med på et kompromiss.
1 # Kvinner fikk tilgang til høyere utdanning.
0 # Mandela valgte forhandlinger i fengselet.
1 # Økonomiske sanksjoner svekket Sør-Afrika.
0 # Renberg reiste rundt for å samle folk.
1 # Reinbeitene ble mindre på grunn av jordbruk.` },
    { g: "345", sp: "Hvilken del av undersøkelsen hører opplysningen til?", sp1: "Hvilken del av undersøkelsen er dette?", k: ["Tenkning", "Handlingsrom", "Valg"], t: `0 # Hun mente at alle mennesker er født like.
0 # Brevene viser at han var påvirket av opplysningsfilosofene.
0 # Hun trodde at Gud hadde gitt henne en oppgave.
1 # Som kvinne kunne hun ikke stemme.
1 # Han hadde støtte fra rike venner.
1 # Avisen kunne bli stengt når som helst.
2 # Hun sendte artikkelen likevel.
2 # Han takket nei til tilbudet om løslatelse.
2 # De bestemte seg for å flykte.` }
  ],
  L: [{ g: "2345", tittel: "Nansen og hungersnøden", tekst: "I 1921 rammet en hungersnød store deler av Russland. Millioner sultet. Fridtjof Nansen ledet en internasjonal hjelpeaksjon og ba Folkeforbundet om lån til mat. Han fikk nei. Flere regjeringer fryktet at hjelpen ville styrke bolsjevikene, som hadde tatt makten i 1917.\n\nNansen kunne ha gitt opp, siden han ikke hadde egne midler. I stedet reiste han på foredragsturné, viste lysbilder fra de rammede områdene og samlet inn penger fra vanlige mennesker og organisasjoner. Hjelpen reddet mange, selv om den amerikanske innsatsen var langt større. Kritikere kalte ham naiv. I 1922 fikk han Nobels fredspris.", q: `Hvorfor fikk Nansen nei fra regjeringene? # De fryktet å støtte bolsjevikene # De trodde ikke at det var sult i Russland|De hadde selv hungersnød|De mente at Nansen var for gammel # Politiske hensyn gikk foran nødhjelpen.
Hva var den viktigste ressursen i handlingsrommet hans? # Berømmelsen fra polarferdene # En stor formue|En hær han kunne sende|En plass i den russiske regjeringen # Folk kom for å høre den kjente polfareren. Makt kan også være navn og tillit.
Hvilken opplysning hindrer teksten i å bli en ren helteskildring? # At den amerikanske hjelpen var større # At han fikk Nobels fredspris|At han reiste på turné|At millioner sultet # Den setter innsatsen i forhold til andres. Også kritikken er tatt med.` },
    { g: "345", tittel: "Mandela sier nei", tekst: "I 1985 hadde Nelson Mandela sittet over tjue år i fengsel. Presidenten i Sør-Afrika tilbød ham friheten hvis han lovet å ta avstand fra vold som politisk middel. Datteren leste opp svaret hans på et stort folkemøte. Han sa nei, fordi organisasjonen hans fortsatt var forbudt, og fordi bare frie mennesker kan forhandle.\n\nSamtidig begynte han i hemmelighet å snakke med regjeringen fra fengselet. Noen i hans egen bevegelse var urolige da de fikk vite det. I 1990 ble han løslatt uten betingelser, og i 1994 ble han president.", q: `Hvorfor var tilbudet vanskelig å si nei til? # Friheten var hans egen, kravet gjaldt alle # Han visste at han kom til å bli president|Han hadde aldri støttet noen væpnet kamp|Han hadde ingen familie utenfor fengselet # Valget sto mellom eget liv og sakens troverdighet.
Hva viser det at han samtidig snakket med regjeringen? # Han søkte en løsning uten å gi opp kravene # Han hadde skiftet side|Han ville bli i fengselet|Han hadde glemt organisasjonen sin # Han holdt fast ved prinsippet offentlig og undersøkte mulighetene i stillhet.
Hva bør du være varsom med når du vurderer valget? # At vi vet hvordan det gikk # At kildene er for mange|At han var advokat|At datteren leste svaret # I 1985 kunne avslaget ha ført til at han døde i fengsel. Utfallet må ikke gjøre risikoen usynlig.` }],
  fri: { g: "45", l: [
    { sp: "Velg en historisk person fra tiden 1750 til i dag. Drøft ett valg personen tok, i lys av samtiden og handlingsrommet.", sjekk: ["Valget er tydelig avgrenset", "Du forklarer hva som var vanlig å mene i samtiden", "Du sier hvilken makt personen hadde, og hva han eller hun risikerte", "Du nevner minst ett annet valg som var mulig", "Du bygger på minst én kilde"], eksempel: "Elsa Laula Renberg valgte i 1917 å samle samer fra Norge og Sverige til et felles landsmøte. I samtiden regnet mange nordmenn samisk kultur som noe som ville forsvinne, og kvinner hadde nettopp fått stemmerett. Hun hadde liten formell makt, men et stort nettverk fra kvinneforeninger og reindriften. Hun risikerte å bli latterliggjort i avisene og å tape støtte blant egne. Hun kunne ha nøyd seg med lokale foreninger, slik andre gjorde. Avisreferater fra møtet viser at hun la vekt på samhold på tvers av grensen. Jeg mener valget fikk betydning først lenge etterpå, da dagen ble nasjonaldag.", min: 70 },
    { sp: "Velg en person som er blitt hyllet i ettertid. Forklar hvorfor, og finn minst én side ved personen som hyllesten ofte utelater. Hva forteller hyllesten om dem som hyller?", sjekk: ["Du viser til hvordan personen blir hyllet, for eksempel statue, film eller tale", "Du har med en side som sjelden nevnes", "Du skiller mellom hva personen gjorde, og hvordan vi husker det", "Du forklarer hva hyllesten sier om ettertiden"], eksempel: "Winston Churchill hylles for at han holdt fast ved kampen mot nazismen i 1940. Han finnes som statue i mange land, også i Oslo. Det som sjelden nevnes, er at han var sterk motstander av selvstendighet for India og omtalte indere nedlatende. Begge deler er godt dokumentert. At vi helst husker 1940, sier noe om at andre verdenskrig er blitt en fortelling om godt mot ondt, der vi trenger tydelige helter. I land som var britiske kolonier, er minnet ofte et annet.", min: 60 }
  ] }
});

/* ============================== HISTORIEBRUK ============================== */
FIG.y_tale = () => kilde("Slik våre forfedre reiste seg i 1814, må vi reise oss nå. Den som stemmer for avtalen, svikter Eidsvollsmennene.", "Fra en tale", TENKT + "politiker før en folkeavstemning", "1994");
FIG.y_annonse = () => kilde("Smak av vikingtid! Vår flatbrødpizza er bakt etter tusenårig tradisjon. Nå 20 prosent rabatt.", "reklame", TENKT + "kampanje for et matmerke", "2024");
FIG.y_minne = () => kilde("Vi har satt navnene deres i bronse fordi de fortjener å bli sagt høyt. Hvert år leser barnebarna dem opp.", "Fra en tale", TENKT + "leder i en minnekomité for krigsseilere", "2015");
FIG.y_statue = () => F.flyt(["Statuen reises: Hvem ble hedret, og av hvem?", "Tiden går: Verdier endres", "Debatten: Fjerne, flytte, forklare eller la stå?", "Valget blir selv en kilde til vår tid"], { farger: ["graa", "bla", "oransje", "gronn"] });
hist({
  id: "sf13-historiebruk", navn: "Historiebruk", ikon: "🗿", om: "Hvem bruker fortiden, til hva, og hva sier det om dem?", lang: true, uprovd: true,
  forklar: () => [
    { t: "**Historiebruk** er all bruk av fortiden i nåtiden: museer, filmer, spill, reklame, jubileer, statuer, politiske taler og familiefortellinger. Historikeren spør ikke bare «er det sant?», men også «**hvem** bruker fortiden, og **hvorfor**?»" },
    { t: "Det er nyttig å skille mellom typer bruk: **vitenskapelig** (for å finne ut noe), **politisk** (for å overbevise), **moralsk** (for å rette opp urett), **eksistensiell** (for å minnes og høre til) og **kommersiell** (for å selge). Samme sak kan brukes på flere måter.", f: spalter([["Politisk", "rod", ["«Slik forfedrene gjorde …»"]], ["Moralsk", "bla", ["«Dette må ikke glemmes»"]], ["Kommersiell", "gul", ["«Smak av vikingtid»"]]]) },
    { t: "Et norsk eksempel er **Stiklestad**. Slaget i 1030 er brukt til å samle riket, til å styrke kirken, og i 1944 av Nasjonal Samling, som reiste et monument der. Etter krigen ble det revet. I dag handler spelet også om møtet mellom ulike trosretninger. Hendelsen er den samme, men bruken følger tiden." },
    { t: "**Statuer** og minnesmerker sier mest om dem som reiste dem. I 2020 ble statuer av slavehandlere og kolonimenn revet eller diskutert i mange land. Noen mente at historien ble visket ut. Andre mente at den endelig ble fortalt helt.", f: FIG.y_statue() },
    { t: "Også **taushet** er historiebruk. Partisanene i Finnmark, som hjalp Sovjetunionen mot okkupantene, ble mistenkeliggjort under den kalde krigen. I 1992 ga kong Harald dem anerkjennelse i en tale. Nye tider gjør det mulig å fortelle nye historier, og faget selv er heller ikke fritt for sin samtid." },
    { t: "**Pass på:** At fortiden brukes, betyr ikke at den misbrukes. Bruken blir problematisk når den bryter med det kildene viser, skjuler viktige sider eller gjør en gruppe til fiende. Vis til kilder når du kritiserer." }
  ],
  H: `1872 # Haraldsstøtten # et monument over rikssamlingen ble avduket ved Haugesund
1930 # Olsokjubileet # mange tusen deltok i feiringen av 900 år siden slaget på Stiklestad
1944 # NS på Stiklestad # Nasjonal Samling brukte stedet til propaganda og reiste et monument
1992 # Partisanene hedres # kong Harald anerkjente partisanene i Finnmark i en tale
2005 # Hundreårsmarkeringen # Norge og Sverige markerte den fredelige unionsoppløsningen
2014 # Grunnlovsjubileet # Norge feiret at Grunnloven var 200 år`,
  B: `1 # historiebruk # måten fortiden brukes på i nåtiden # historiebruken
1 # monument # byggverk eller statue som skal minne om en person eller hendelse # monumentet|minnesmerke
2 # kollektivt minne # felles forestillinger en gruppe har om fortiden # kollektiv erindring|kollektive minner
2 # historiebevissthet # evnen til å se sammenheng mellom fortid, nåtid og framtid # historiebevisstheten
3 # politisk historiebruk # å bruke fortiden for å vinne støtte for et syn i dag # =
3 # kommersiell historiebruk # å bruke fortiden for å selge noe # =
3 # kanon # utvalget av personer, verk og hendelser som regnes som viktigst # kanonen
4 # presentisme # å tolke fortiden for sterkt ut fra nåtidens behov og verdier # presentismen
4 # oppdiktet tradisjon # skikk som virker gammel, men er laget i nyere tid # oppfunnet tradisjon|oppdiktede tradisjoner`,
  Q: `1 # Hva mener vi med historiebruk? # Hvordan fortiden brukes i nåtiden # Hvor ofte man leser historiebøker|Hvor mange museer et land har|Hvordan man husker årstall # Alle kan bruke historie: politikere, kunstnere, bedrifter, familier og skoler.
1 # Les annonsen. Hva slags historiebruk er det? # Kommersiell # Vitenskapelig|Moralsk|Eksistensiell # Vikingtiden skal gjøre pizzaen fristende. Om tradisjonen stemmer, er mindre viktig for selgeren. # Hva vil avsenderen oppnå? # y_annonse
1 # Hva er et kollektivt minne? # Det en gruppe husker sammen # Et minne bare én person har|En feil i et gammelt arkiv|En regel for hva museer kan vise # Skole, familie, medier og markeringer former felles forestillinger om fortiden.
1 # Hvorfor feiret Norge stort i 2014? # Grunnloven var 200 år # Unionen med Sverige var 200 år|Det var hundre år siden verdenskrigen begynte|Norge hadde vært med i NATO i 75 år # Jubileer blir ofte brukt til å snakke om verdier i samtiden, som demokrati og ytringsfrihet.
2 # Les talen fra 1994. Hvordan bruker politikeren 1814? # Til å gjøre et nei til en plikt mot forfedrene # Til å forklare hvordan Grunnloven ble til|Til å vise at Norge bør bli med i unionen|Til å selge en bok om Eidsvoll # Saken i 1994 var en helt annen enn i 1814. Parallellen gir følelser, men må prøves mot forskjellene. Også ja-siden brukte historiske argumenter. # Hva skjer med den som stemmer annerledes, ifølge taleren? # y_tale
2 # Les talen om krigsseilerne. Hva slags historiebruk er dette mest? # Moralsk og eksistensiell # Kommersiell og politisk|Vitenskapelig og kommersiell|Bare underholdning # Navnene gir oppreisning til dem som ble oversett, og slektninger får et sted å minnes. # Hvem fikk for lite anerkjennelse? # y_minne
2 # Hva skjedde med monumentet Nasjonal Samling reiste på Stiklestad i 1944? # Det ble revet etter krigen # Det ble utvidet til et stort museum|Det står på Eidsvolls plass i dag|Det ble gitt i gave til Sverige # Restene ble liggende i jorda. At noe rives, er også historiebruk.
2 # Hvorfor ble partisanene i Finnmark lite omtalt etter krigen? # De hadde samarbeidet med Sovjetunionen # Det fantes ingen kilder om dem|De hadde kjempet på tysk side|De ba om å bli glemt # Under den kalde krigen ble de mistenkt for å være kommunister. Bildet endret seg først da konflikten var over.
3 # Hvorfor sier en statue ofte mer om tiden den ble reist i, enn om personen? # Den viser hvem samtiden ønsket å hedre # Den er alltid laget av personen selv|Den viser nøyaktig hvordan personen så ut|Den inneholder kilder fra hele livet # Mange statuer av konger og helter ble reist mens nasjonene ble bygd, lenge etter at personene levde.
3 # To museer viser samme krig. Det ene legger vekt på helter, det andre på sivile. Hva kan forklare forskjellen? # Ulike formål og målgrupper # At det ene museet lyver om alt|At krigen skjedde to ganger|At bare det ene bruker gjenstander # Utvalg er nødvendig, men aldri nøytralt. Spør hvem som har laget og betalt utstillingen.
3 # Hva gjør en historisk spillefilm nyttig som kilde? # Den viser hvordan sin egen tid så på fortiden # Den gir et nøyaktig bilde av hvordan fortiden var|Den erstatter behovet for å lese kilder|Den er laget av øyenvitner # En krigsfilm fra 1948 og en fra 2016 kan handle om samme aksjon, men ha ulike helter, kvinneroller og spørsmål.
3 # Hva er en oppdiktet tradisjon? # En ny skikk som framstilles som gammel # En løgn som er forbudt ved lov|En tradisjon som bare finnes i bøker|En skikk alle har glemt # Mange nasjonale seremonier og drakter fikk formen sin på 1800- og 1900-tallet. De kan likevel ha ekte betydning for folk.
34 # En regjering vil at lærebøkene skal legge mer vekt på det landet kan være stolt av. Hvilket spørsmål er mest historiefaglig? # Hva blir utelatt når stolthet er målet? # Hva koster det å trykke nye bøker?|Vil elevene like de nye bildene?|Hvilket parti foreslo det først? # Mange land har hatt slike debatter. Utvalg i lærebøker former kollektivt minne og må kunne diskuteres åpent.
4 # Hvordan er historiefortolkninger preget av forventninger til framtiden? # Det vi håper eller frykter, styrer hva vi spør om # Historikere kan forutsi hva som vil skje|Bare framtiden avgjør hva som har skjedd|Fortiden endrer seg når framtiden kommer # Klimafrykt har gitt mer miljøhistorie, og kvinnebevegelsen ga kvinnehistorie. Nye spørsmål finner nye sider ved gamle kilder.
4 # I norsk historieskriving etter 1945 var samhold lenge hovedfortellingen om krigen. Hvilket behov kan det ha dekket? # Å samle landet om gjenreisingen # Å straffe alle som var uenige|Å få Norge inn i en ny union|Å selge flere historiebøker til Tyskland # Fra 1970-årene kom mer kritiske framstillinger, om NS-medlemmer, jødeforfølgelsen og næringslivet. Forskerne var en ny generasjon.
4 # Et land feirer en general som frigjører. I nabolandet regnes han som krigsforbryter. Hva er den beste tilnærmingen? # Undersøke kildene og hvorfor minnene er ulike # Si at begge har rett, og stoppe der|Velge landet du liker best|Forby begge framstillingene # Ulike minner kan forklares, men overgrep som er dokumentert, er ikke bare et synspunkt.
45 # En kommune diskuterer en statue av en mann som tjente penger på slavehandel. Hvilket forslag gir mest historisk kunnskap? # Sette opp et skilt som forklarer historien # Fjerne den om natten uten noen forklaring|La den stå som før uten noen kommentar|Bytte ut navnet på sokkelen med et annet # Hva som er riktig å gjøre, er et politisk og etisk spørsmål der folk er uenige. Men uten forklaring forsvinner kunnskapen, enten statuen står eller ikke. # Hva lærer folk av hvert av forslagene?
5 # Hvordan kan du best avgjøre om en politikers bruk av historien er misbruk? # Sammenligne påstandene med kildene # Sjekke om du er enig i politikken|Telle hvor mange i salen som klapper|Undersøke om talen er lang nok til å overbevise # Kritikken må bygge på hva som er sagt og hva kildene viser, ikke på hvem du er enig med. Ellers blir også kritikken politisk historiebruk.
5 # Et dataspill lar deg spille en vikinghøvding. Hvilken analyse viser best forståelse av historiebruk? # Spillet dyrker det dagens publikum drømmer om # Hjelmene i spillet mangler to nagler på hver side|Spillet er gøy, har fin grafikk og god musikk|Vikingene hadde verken strøm eller dataspill # Feil i detaljer er mindre interessante enn hvilket bilde av fortiden spillet gir, og hvorfor akkurat det selger. # Hvilket svar forklarer hvorfor fortiden framstilles slik?`,
  P: `1 # Reklame kan være historiebruk. # Bare historikere kan drive med historiebruk.
1 # Et minnesmerke viser hva noen ønsket å huske. # Et minnesmerke viser alt som skjedde på stedet.
2 # Samme hendelse kan brukes til motsatte formål. # En hendelse kan bare brukes på én måte.
2 # Å tie om noe kan også være historiebruk. # Bare det som blir sagt, former det felles minnet.
3 # Historikere er også preget av sin egen tid. # Historikere står utenfor sin egen tid.
3 # En film om fortiden sier noe om tiden den ble laget i. # En film om fortiden sier bare noe om fortiden.
4 # Kritikk av historiebruk bør bygge på kilder. # Kritikk av historiebruk handler bare om smak.
5 # Politisk historiebruk er ikke det samme som løgn. # Politisk historiebruk er alltid løgn.`,
  R: `345 # Du skal analysere historiebruken i en tale. Sett arbeidet i en god rekkefølge. # Finn ut hvem som taler, når og til hvem|Beskriv hvilken fortid som blir trukket fram|Finn ut hva taleren vil oppnå|Sammenlign med det kildene og forskningen sier|Vurder hva som er utelatt, og hva virkningen kan bli # Beskrivelsen må komme før vurderingen, ellers er det lett å dømme for raskt.`,
  A: `234 # Koble eksempelet til typen historiebruk. # Forsker leter i kirkebøker = Vitenskapelig|Hotell lager «middelaldermiddag» = Kommersiell|Familie tenner lys for oldefar = Eksistensiell|Staten beklager en gammel urett = Moralsk|Parti bruker 1814 i valgkamp = Politisk`,
  Y: `234 # En bedrift som bruker vikinger i reklame, driver [kommersiell|moralsk|vitenskapelig] historiebruk. En gruppe som krever unnskyldning for gammel urett, driver [moralsk|kommersiell|tilfeldig] historiebruk. Den som vil finne ut hva som skjedde, uansett svar, driver [vitenskapelig|politisk|eksistensiell] historiebruk. # Formålet avgjør, ikke temaet.`,
  M: `345 # Tenkt tale ved en minnemarkering. Trykk på setningene der fortiden brukes til å si noe om politikk i dag. # Slaget sto her en augustdag.|*De falt ikke for at vi skulle kutte i forsvaret.|Fjorten av dem kom fra bygda.|*Hadde de levd nå, hadde de stemt slik som vi.|Kransen legges ned klokken tolv. # Taleren låner autoritet fra de døde. Vi kan ikke vite hva de ville ha ment om dagens saker.`,
  S: [
    { g: "123", sp: "Hva slags historiebruk er dette?", sp1: "Hva slags historiebruk er dette?", k: ["Politisk", "Kommersiell", "Eksistensiell"], t: `0 # En statsleder sammenligner seg med en gammel konge
0 # Et parti bruker et historisk slag i valgkampen
0 # En regjering viser til fortiden for å kreve et område
1 # Et ølmerke har en viking på etiketten
1 # Et hotell annonserer med spøkelser fra 1700-tallet
1 # En klesbutikk selger «ekte» sjømannsgensere
2 # En familie besøker graven til tippoldemor
2 # Etterkommere leser opp navn på falne
2 # En slekt samler gamle bilder og brev` },
    { g: "345", sp: "Hvilken innvending passer mot denne historiebruken?", sp1: "Hvilken innvending passer best?", k: ["Utelater noe viktig", "Anakronistisk", "Feil parallell"], hint: "Mangler det noe, er tankene lagt til feil tid, eller sammenlignes to ting som er for ulike?", t: `0 # En utstilling om sukkerrikdom nevner ikke slaveriet
0 # En krigsfilm viser bare menn i motstandsbevegelsen
0 # En byvandring hopper over jødenes butikker
1 # En film lar en bonde i 1750 snakke om likestilling
1 # Et skilt kaller en vikinghøvding «Norges første demokrat»
1 # En roman lar en adelsmann i 1770 kjempe for klimaet
2 # En skatteøkning kalles «et nytt 9. april»
2 # En lærer som gir lekser, kalles «Stalin»
2 # Et fotballtap omtales som «vårt Waterloo»` }
  ],
  fri: { g: "45", l: [
    { sp: "Finn et eksempel på historiebruk rundt deg: en statue, en reklame, en film, et spill eller en tale. Analyser hvem som bruker fortiden, hvordan og hvorfor.", sjekk: ["Du beskriver eksempelet så andre forstår det", "Du sier hvem avsenderen og målgruppen er", "Du bestemmer hva slags historiebruk det er", "Du vurderer hva som framheves, og hva som utelates"], eksempel: "I sentrum står en statue av en skipsreder fra 1800-tallet. Den ble reist av byens handelsforening rundt 1920. Målgruppen var innbyggerne, og formålet var å vise at rikdommen kom av dyktige menn. Jeg vil kalle det politisk historiebruk, fordi den styrket næringslivets stilling i en tid med streiker. Statuen framhever ansvar og framgang. Den utelater sjøfolkene som arbeidet for lav lønn, og sier ikke noe om hva skipene fraktet. Et skilt med mer kunnskap ville gjort den til en bedre kilde for dem som går forbi.", min: 60 },
    { sp: "«Statuer av personer som gjorde urett, bør fjernes.» Drøft påstanden med argumenter for og mot, og bruk minst ett historisk eksempel.", sjekk: ["Du har minst ett argument for og ett mot", "Du bruker et historisk eksempel", "Du skiller mellom hva som har skjedd, og hva du mener", "Konklusjonen er begrunnet"], eksempel: "For påstanden taler det at en statue er en hyllest. I Bristol ble statuen av slavehandleren Edward Colston revet ned i 2020, etter at mange lenge hadde bedt om at den ble flyttet. De som gikk forbi, skulle slippe å se en mann som tjente på slaveri, bli hedret. Mot påstanden taler det at vi mister et spor av hva tidligere tider satte høyt, og at det er vanskelig å vite hvor grensen går. Statuen av Colston ble senere vist fram på et museum, liggende og med forklaring. Jeg synes det er en god løsning, fordi både personen, hyllesten og protesten blir en del av historien.", min: 70 },
    { sp: "Hvordan tror du historikere om hundre år vil beskrive vår tid? Forklar hva svaret ditt sier om dine egne forventninger og bekymringer.", sjekk: ["Du velger ut ett eller to trekk ved vår tid", "Du sier hvilke kilder historikerne kan bruke", "Du forklarer hvordan svaret er preget av hva du selv er opptatt av", "Du sier noe om hva som er usikkert"], eksempel: "Jeg tror de vil skrive om tiden da kunstig intelligens ble vanlig og klimaendringene begynte å merkes. De kan bruke nettsider, meldinger og statistikk, men mye kan være slettet eller laget av maskiner, så kildekritikk blir vanskelig. At jeg velger akkurat dette, viser at jeg er opptatt av teknologi og klima. En på min alder i 1960 ville kanskje ha skrevet om atomkrig og romfart. Det kan godt hende at noe vi knapt legger merke til i dag, blir regnet som det viktigste.", min: 60 }
  ] }
});
}
