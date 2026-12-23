/* Samfunnsfag 10. trinn, del 1: den kalde krigen, avkolonisering, kampen for rettigheter, verden etter 1990, terror og folkemord, urfolk, internasjonalt samarbeid og valg. Planen står i plan/samfunn-10.js. */
{
/* ---------- Hjelpere (de samme står i samfunn-10.js og samfunn-10b.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }
   M  grad # spørsmål # setning|*riktig setning|… # forklaring          X  [[grader, vekt, (r, n) => oppgave], …]
   Bildene av kilder er laget for oppgavene når det ikke står noe annet, og det står i kilden. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1], stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må ha skjedd først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver kurv? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av begrepene fra forklaringen.", tall: "Tenk på hva som skjedde rett før og rett etter." };
const samf = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), H = rader(o.H).map(h => [+h[0], h[1], h[2]]), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask), paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const L = {
    q: (r, n) => { const [, sp, svar, feil, los, hint, fig] = r.av(paa(Q, n)), hvis = {}, f = del(feil).map(x => { const [a, b] = x.split("~").map(y => y.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint, losning: los, fig: fig ? FIG[fig]() : undefined }; },
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${aar(x[0])}: ${pkt(stor(x[2]))}`).join("\n"), x = r.av(H), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; };
      if (k < .3 || n > 3 && k < .5) { const l = ulikt(H).slice(0, n < 3 ? 4 : 5).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      if (k < .65) { const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)]; return { type: "valg", sp: "Hvilken hendelse hører til spørsmålstegnet på tidslinjen?", fig: F.tidslinje(l.map((y, i) => [y[0], i ? y[1] : "?", i ? "bla" : "rod"])), svar: x[1], feil: ulikt(H.filter(y => !l.includes(y) && y[0] !== x[0])).slice(0, 3).map(y => y[1]), hint: "Se på årstallet, og på hva som skjedde rett før og rett etter.", losning: vis(l) }; }
      if (n > 3) return { type: "tall", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: x[0], aar: true, tol: n === 4 ? 1 : 0, losning: `${pkt(stor(x[2]))} Det var i ${x[0]}.${n === 4 ? " Ett år feil godtas på denne graden." : ""}` };
      const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)]; return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde i ${x[0]}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), losning: vis(l) } : { type: "valg", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: String(x[0]), feil: l.slice(1).map(y => String(y[0])), losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)), l = del(x[2]); return { type: "rekke", sp: x[1], svar: l, losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `${p[0]}: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0]}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(t[2])}`.replace(/([.!?])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.5, "p", nar(P, n)], [n < 3 ? 2 : 1, "b", B], [n > 4 ? .7 : 1.4, "h", H], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.4, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0], L[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, H: _h, R: _r, A: _a, Y: _y, M: _m, S: _s, X: _x, rask: _k, ...f } = o;
  ferdighet({ fag: "samfunn", trinn: 10, kap: "Samfunnsfag", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), LAGET = "laget for oppgaven";
const KART = "Kartet viser dagens grenser.";
// Trykk på ett av stedene på kartet: liste = [[sted, spørsmål, forklaring], …], P = plassen til stedene som ikke står i STEDENE
const stedK = (kart, P, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: P.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp, losning: los, hint: "Tenk på hvor i landet eller verden stedet ligger, og hva som er rundt.", ...mer }; };
// Tegnforklaring under et kart eller diagram: tegnfork([["rod", "1960"], …])
const tegnfork = l => `<div style="display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-size:15px;margin-top:6px">${l.map(([f, t]) => `<span style="white-space:nowrap">${f ? `<i style="display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:6px;vertical-align:-2px;background:${FARGE[f]};border:1px solid var(--kant)"></i>` : ""}${escT(t)}</span>`).join("")}</div>`;
// Trykk på landet: liste = [[kart, svar, spørsmål, forklaring, mer], …]
const landK = (liste, etter = "") => r => { const [kart, svar, sp, los, mer] = r.av(liste); return { type: "kart", kart, svar, sp, losning: los + (etter && " " + etter), hint: "Tenk på hvilken del av kartet det er, og hva som ligger rundt.", ...mer }; };

/* ============================== DEN KALDE KRIGEN ============================== */
const BLOKK = { nato: ["NO", "DK", "IS", "GB", "FR", "BE", "NL", "LU", "PT", "IT", "GR", "TR"], ost: ["PL", "CZ", "SK", "HU", "RO", "BG", "RU", "UA", "BY", "EE", "LV", "LT", "MD", "GE", "AM", "AZ"] };
FIG.blokk = () => F.kart("europa", { farg: { ...Object.fromEntries(BLOKK.nato.map(k => [k, "bla"])), ...Object.fromEntries(BLOKK.ost.map(k => [k, "rod"])), DE: "lilla" }, tekst: [["Vest: NATO", 49, -12, "bla"], ["Øst: Warszawapakten", 57, 38, "rod"]], alt: "Kart over Europa med NATO-landene i vest og Warszawapakten i øst. Tyskland er delt." });
FIG.truman = () => kilde("Vi må støtte frie folk som kjemper mot væpnede mindretall eller press utenfra. Faller ett land, kan nabolandet bli det neste.", "avis", "Amerikansk synspunkt, " + LAGET, "1947");
FIG.sovjet = () => kilde("Landet vårt er blitt angrepet fra vest to ganger på tretti år, og mange millioner av våre døde i den siste krigen. Vi må ha vennligsinnede naboer ved grensen.", "avis", "Sovjetisk synspunkt, " + LAGET, "1946");
FIG.mur = () => kilde("Søsteren min bor tre gater unna. I går kunne jeg gå dit på kaffe. I dag står det soldater og piggtråd i veien, og ingen vet når vi ses igjen.", "dagbok", "Innbygger i Berlin, " + LAGET, "august 1961");
FIG.cuba = () => F.flyt(["Sovjetiske raketter blir oppdaget på Cuba", "USA stanser skip på vei til øya", "Lederne sender hverandre brev i hemmelighet", "Sovjetunionen tar rakettene hjem, og USA lover å ikke invadere"], { farger: ["rod", "oransje", "bla", "gronn"] });
samf({
  id: "sf10-kald", navn: "Den kalde krigen", ikon: "🧊", om: "Øst mot vest i over førti år: hvorfor det begynte, hvor nær det var, og hvordan det tok slutt.",
  forklar: () => [
    { t: "I 1945 hadde USA og Sovjetunionen slått Nazi-Tyskland sammen. Få år senere var de motstandere. **Den kalde krigen** er navnet på spenningen mellom dem fra slutten av 1940-årene til rundt 1990. De to sloss aldri direkte mot hverandre. Derfor heter den *kald*.", f: F.tidslinje([[1949, "NATO"], [1961, "Berlinmuren", "rod"], [1962, "Cubakrisen", "oransje"], [1989, "Muren faller", "gronn"], [1991, "Sovjet oppløses", "lilla"]]) },
    { t: "**Hvorfor ble de uvenner?** De ville ha ulike samfunn. USA hadde **kapitalisme** og flere partier. Sovjetunionen var et **kommunistisk** diktatur med ett parti. Begge var redde for den andre, og begge ville ha innflytelse i landene som var svekket av krigen.", f: spalter([["USA og vest", "bla", ["Privat eierskap og marked", "Flere partier", "NATO, 1949"]], ["Sovjet og øst", "rod", ["Staten eier og planlegger", "Ett parti har makten", "Warszawapakten, 1955"]]]) },
    { t: "Europa ble delt i to. Grensen ble kalt **jernteppet**. Tyskland ble to stater, og også hovedstaden Berlin ble delt. Kartet viser omtrent hvordan det var i 1960-årene, men med dagens grenser.", f: FIG.blokk() },
    { t: "**Hvorfor ble det ikke storkrig?** Begge hadde atomvåpen nok til å utslette den andre. Den som angrep, ville selv bli rammet. Det kalles **avskrekking**. Kapprustningen var likevel farlig. Under **cubakrisen** i 1962 var det bare så vidt det gikk bra.", f: FIG.cuba() },
    { t: "Andre steder var krigen alt annet enn kald. I Korea, Vietnam og Afghanistan støttet stormaktene hver sin side. Slike kriger kalles **stedfortrederkriger**, og det var folk der som betalte prisen." },
    { t: "**Slutten:** I 1980-årene gikk økonomien i Sovjetunionen dårlig. Lederen Mikhail Gorbatsjov ville ha mer åpenhet, og folk i Øst-Europa krevde frihet. I 1989 falt Berlinmuren uten kamp. I 1991 ble Sovjetunionen oppløst. **Pass på:** Det var ikke én ting som avsluttet den kalde krigen, men mange på en gang.", f: F.flyt(["Dårlig økonomi og dyr opprustning", "Reformer og mer åpenhet", "Folk demonstrerer i Øst-Europa", "Muren faller, og Sovjetunionen oppløses"], { farger: ["rod", "oransje", "bla", "gronn"] }) }
  ],
  H: `1945 # Krigen er slutt # andre verdenskrig sluttet, og seierherrene delte Tyskland i soner
1948 # Berlinblokaden # Sovjetunionen stengte veiene til Vest-Berlin
1949 # NATO stiftes # tolv land, blant dem Norge, stiftet NATO
1950 # Koreakrigen # Nord-Korea angrep Sør-Korea
1955 # Warszawapakten # Sovjetunionen og land i Øst-Europa laget sin egen militærallianse
1961 # Berlinmuren # Øst-Tyskland begynte å bygge en mur gjennom Berlin
1962 # Cubakrisen # USA og Sovjetunionen var nær en atomkrig
1968 # Praha-våren # sovjetiske stridsvogner stanset reformene i Tsjekkoslovakia
1979 # Afghanistan # Sovjetunionen rykket inn i Afghanistan
1989 # Muren faller # grensen gjennom Berlin ble åpnet
1991 # Sovjet oppløses # Sovjetunionen ble oppløst i femten land`,
  B: `1 # den kalde krigen # spenningen mellom USA og Sovjetunionen etter andre verdenskrig # kald krig|kalde krigen
1 # supermakt # en stat med stor militær makt og innflytelse i hele verden # supermakter|supermakten
1 # kapitalisme # et system med privat eierskap, konkurranse og marked # kapitalismen
1 # jernteppet # navnet på det skarpe skillet mellom Øst- og Vest-Europa # jernteppe
2 # militærallianse # en avtale der land lover å forsvare hverandre # militærallianser|militæralliansen|forsvarsallianse
2 # planøkonomi # et system der staten bestemmer hva som skal produseres # planøkonomien
2 # kapprustning # at to parter stadig skaffer seg flere og sterkere våpen for å ligge foran # kapprustningen|våpenkappløp
3 # avskrekking # å hindre angrep ved å vise at svaret vil bli ødeleggende # avskrekkingen
3 # stedfortrederkrig # en krig der stormakter støtter hver sin side uten å sloss direkte mot hverandre # stedfortrederkriger|stedfortrederkrigen
3 # avspenning # en periode med mer samtale og mindre fiendskap mellom motstandere # avspenningen
4 # terrorbalanse # at begge sider kan ødelegge hverandre, og derfor ikke våger å angripe # terrorbalansen
4 # blokade # å stenge et område så varer og folk ikke kommer fram # blokaden`,
  Q: `1 # Hvilke to supermakter sto mot hverandre i den kalde krigen? # USA og Sovjetunionen # USA og Storbritannia|Kina og Japan|Tyskland og Frankrike # De to hadde vært på samme side i andre verdenskrig, men ville ha svært ulike samfunn etterpå.
1 # Hvorfor kaller vi krigen «kald»? # Supermaktene sloss aldri direkte mot hverandre # Den ble utkjempet i Arktis og på Grønland|Den varte bare noen få vintermåneder|Soldatene brukte ikke skytevåpen # Det var trusler, kapprustning og propaganda mellom de to, men ikke åpen krig.
1 # Norge ble med i en militærallianse i 1949. Hva heter den? # NATO # EU ~ EU er et økonomisk og politisk samarbeid, og Norge er ikke medlem.|Warszawapakten ~ Det var alliansen til Sovjetunionen.|Nordisk råd # NATO ble stiftet 4. april 1949 av tolv land.
1 # Hvilken by ble delt av en mur i 1961? # Berlin # Paris|Moskva|Wien # Muren gikk tvers gjennom byen og skilte familier og venner i 28 år.
1 # Hva hendte med Berlinmuren i 1989? # Grensen ble åpnet, og folk begynte å rive muren # Den ble bombet av amerikanske fly|Den ble gjort høyere for å stanse alle forsøk på å flykte|Den ble flyttet til Moskva # 9. november 1989 fikk folk plutselig krysse grensen. Året etter ble Tyskland samlet til én stat.
1 # Hvilken krise i 1962 kunne ha ført til atomkrig? # Cubakrisen # Oljekrisen|Suezkrisen ~ Den var i 1956, og handlet om en kanal i Egypt.|Finanskrisen # Sovjetunionen ville plassere atomraketter på Cuba, like ved USA.
1 # Hva skjedde med Sovjetunionen i 1991? # Den ble oppløst, og femten land ble selvstendige # Den vant den kalde krigen og tok over Øst-Europa|Den ble medlem av NATO|Den slo seg sammen med Kina # Russland, Ukraina, Estland, Latvia og Litauen er fem av de femten.
2 # Hva var Marshallhjelpen? # Penger og varer fra USA til Europa etter krigen # Soldater fra Sovjetunionen som hjalp til i Polen|En militær avtale mellom USA og Canada om å forsvare hverandre|Nødhjelp til Cuba # Hjelpen skulle bygge opp Europa igjen, og samtidig gjøre kommunismen mindre fristende. Også Norge fikk hjelp.
2 # Hvorfor bygde Øst-Tyskland Berlinmuren? # For å hindre folk i å dra vestover # For å verne seg mot flom fra elva|For å holde turister ute av slottene i Øst-Berlin|For å markere en grense alle var enige om # Millioner hadde flyktet til vest. Muren ble bygd for å holde folk inne, ikke ute.
2 # Hva var luftbroen til Berlin i 1948 og 1949? # Fly med mat og kull til en stengt by # En hengebro mellom øst og vest|Et angrep med bombefly på Øst-Berlin|En flyrute for politikere som skulle forhandle i Moskva # Sovjetunionen hadde stengt vei og jernbane. Vestmaktene fløy inn alt byen trengte i nesten et år.
2 # Hvilken stat var delt i en østlig og en vestlig del fra 1949 til 1990? # Tyskland # Østerrike ~ Østerrike ble også delt i soner, men ble ett land igjen i 1955.|Sverige|Spania # Vest-Tyskland hørte til NATO, og Øst-Tyskland hørte til Warszawapakten.
2 # Hvorfor var Norge viktig for begge sider? # Norge hadde grense mot Sovjetunionen i nord # Norge hadde egne atomvåpen|Norge styrte over Nordsjøen og alle skipene der|Norge var nøytralt og kunne megle # Norge og Tyrkia var de eneste NATO-landene med landegrense til Sovjetunionen i 1950- og 60-årene.
2 # Hva skjedde i Ungarn i 1956? # Et opprør ble slått ned av sovjetiske styrker # Landet ble medlem av NATO|USA rykket inn med soldater og jaget de sovjetiske styrkene|Landet fikk atomvåpen # Folk krevde frihet og nøytralitet. Vesten protesterte, men grep ikke inn militært av frykt for storkrig.
2 # Hva var romkappløpet? # Konkurransen om å komme først ut i verdensrommet # En avtale om å dele månen|Et idrettsstevne for land i øst og vest|Et kappløp om å bygge de største flyene # Sovjetunionen sendte opp den første satellitten i 1957. USA landet på månen i 1969.
2 # Hvilken norsk politikk skulle vise Sovjetunionen at Norge ikke ville angripe? # Ingen faste utenlandske baser i fredstid # Forbud mot norske soldater i Finnmark og Troms|Medlemskap i Warszawapakten|Stengt grense for alle russere # Norge var med i NATO, men sa også nei til atomvåpen på norsk jord i fredstid. Slik ville landet både avskrekke og berolige.
3 # Hva er forklaringen på at det ikke ble krig direkte mellom supermaktene? # Begge kunne ødelegge den andre med atomvåpen # Begge hadde lagt ned hærene sine|FN hadde egne soldater på alle grensene mellom øst og vest|De var enige om de fleste viktige sakene # Den som angrep, måtte regne med å bli rammet like hardt. Det kalles avskrekking eller terrorbalanse.
3 # Hva gjør Vietnamkrigen til en stedfortrederkrig? # Stormaktene støttet hver sin side i konflikten # Krigen ble utkjempet av leide soldater fra Europa|Krigen sluttet før stormaktene rakk å komme|Ingen utenfra blandet seg inn # USA kjempet på Sør-Vietnams side. Sovjetunionen og Kina støttet Nord-Vietnam med våpen og utstyr.
3 # Hvorfor ville mange land i Asia og Afrika ikke høre til noen av blokkene? # De ville bestemme selv, uten å velge side # De hadde ikke hørt om den kalde krigen|De var for små til å få lov til å være med|De var alle medlemmer av begge alliansene # Mange av dem var nettopp blitt selvstendige. I 1961 stiftet flere land Den alliansefrie bevegelsen.
3 # Hvorfor var cubakrisen så farlig for USA? # Rakettene kunne nå store amerikanske byer på minutter # Cuba hadde erklært krig mot USA|USA var avhengig av sukker, tobakk og turister fra Cuba|Cuba ville bli en del av USA # Cuba ligger rundt 150 kilometer fra Florida. Tiden til å tenke seg om hvis noe gikk galt, ville bli svært kort.
3 # Hvordan påvirket økonomien slutten på den kalde krigen? # Sovjetunionen klarte ikke å betale både for våpen og velferd # USA gikk konkurs og trakk seg ut av Europa|Sovjetunionen ble så rik at landet ikke trengte flere allierte|Begge land gikk over til planøkonomi # Folk sto i kø for varer mens store summer gikk til forsvaret. Det gjorde behovet for reformer større.
3 # Hva mente Gorbatsjov med «glasnost»? # Mer åpenhet og ytringsfrihet # Mer kapprustning mot USA|Hardere straff for dem som klaget på staten|Tettere samarbeid med Kina # Ordet betyr åpenhet. Da folk fikk snakke fritt, kom også kritikken av systemet fram.
3 # Hva er en konsekvens av den kalde krigen som vi fortsatt ser i dag? # Korea er delt i to stater # Berlin er delt av en mur|Sovjetunionen har veto i FN|Vietnam er delt i to stater # Koreakrigen sluttet med våpenhvile i 1953, og grensen er fortsatt sterkt bevoktet. Vietnam ble samlet i 1976.
4 # Hvilken teori om verden bygger kilden på? # At kommunismen sprer seg fra land til land # At alle land bør være nøytrale|At fattige land aldri vil velge kommunismen|At USA bør holde seg unna Europa # Tanken om at land faller ett etter ett, ble kalt dominoteorien. Den ble brukt for å forklare hvorfor USA grep inn. # Hva mener kilden vil skje med nabolandet? # truman
4 # Hvilken grunn gir kilden til at Sovjetunionen ville styre i Øst-Europa? # Frykt for nye angrep # Ønske om å selge flere varer|Tro på frie valg i nabolandene|Hevn mot USA for andre verdenskrig # Grunnen er forståelig, men landene i Øst-Europa fikk likevel ikke velge selv. Kilden nevner ikke det. # Hva har landet opplevd to ganger? # sovjet
4 # Hva sier kilden IKKE noe om, selv om det er viktig? # At folk i Øst-Europa ikke fikk velge selv # At Sovjetunionen var blitt angrepet|At mange døde i krigen|At Sovjetunionen ønsket vennligsinnede naboer # Når en stormakt forklarer seg, er det lurt å spørre hvem som ikke kommer til orde. # Hvem gjelder saken, uten å bli nevnt? # sovjet
4 # Hva forteller kilden best om? # Hvordan storpolitikk rammet vanlige folk # Hvor mange som flyktet fra øst til vest hvert år|Hvorfor Sovjetunionen ville ha en mur|Hvordan muren ble bygget # Dagboken gir ett menneskes opplevelse. Den kan ikke si noe sikkert om antall eller årsaker. # Hva slags kilde er dette? # mur
4 # Hva kunne trolig ha hindret at cubakrisen ble så farlig? # Bedre direkte kontakt mellom lederne fra starten # Flere raketter på begge sider|At USA hadde sluppet å få vite om rakettene|Raskere militære angrep # Etter krisen ble det opprettet en direkte linje, «den røde telefonen», mellom Washington og Moskva. # Hva fikk lederne til slutt til å finne en løsning? # cuba
4 # USA hadde også raketter i Tyrkia, nær Sovjetunionen. Hvorfor er det viktig å vite når vi vurderer cubakrisen? # Det viser at begge sider følte seg truet # Det viser at krisen egentlig handlet om Tyrkia|Det beviser at Sovjetunionen hadde rett i alt|Det gjør cubakrisen mindre alvorlig # USA lovet i hemmelighet å fjerne rakettene i Tyrkia. Avtalen ble kjent først mange år senere.
4 # Hvorfor får Berlinmurens fall så stor plass i historien, selv om den kalde krigen sluttet gradvis? # Den ble et bilde på at delingen av Europa var over # Den var den eneste viktige hendelsen i 1980-årene|Den førte til at USA og Sovjetunionen gikk til krig mot hverandre|Den kom som følge av et militært angrep # Én hendelse kan bli et symbol for en lang prosess. Polen og Ungarn hadde alt begynt å åpne seg.
5 # Et land ruster opp fordi naboen ruster opp, og naboen gjør det samme. Hvilken erfaring fra den kalde krigen er mest nyttig? # Avtaler om kontroll av våpen kan bryte sirkelen # Den som har flest våpen, blir alltid tryggest|Det beste er å slutte å snakke med motparten til de gir seg|Opprustning fører alltid til krig # I 1987 ble USA og Sovjetunionen enige om å fjerne en hel type atomraketter, og de lot hverandre kontrollere at det skjedde.
5 # Hvilket spørsmål er best hvis du vil finne ut om den kalde krigen kunne vært unngått? # Hvilke valg i 1945 til 1949 økte mistilliten? # Hvilken side hadde de fineste uniformene?|Hvor mange atomvåpen finnes det i verden i dag?|Hvem var president i USA da muren falt? # Da må du se på årene da mistilliten vokste, og på valgene begge sider hadde.
5 # Noen sier at «USA vant den kalde krigen». Hva er den beste innvendingen? # Folk i Øst-Europa hadde selv en viktig rolle # USA hadde flest innbyggere og ville ha vunnet uansett|Sovjetunionen finnes fortsatt|Den kalde krigen var ikke en ordentlig konflikt # Demonstrasjoner, fagforeninger og reformer i øst betydde mye. «Vant» gjør historien enklere enn den var.
5 # To land er uvenner. Lederne har ingen direkte kontakt, og begge har øvelser ved grensen. Hva er faren hvis noe uventet skjer? # At en misforståelse fører til krig # At ingen av dem vil merke det|At de blir enige for raskt og angrer etterpå|At nabolandene slutter å handle # Flere ganger under den kalde krigen meldte varslingssystemer feilaktig om angrep. Kontakt gir tid til å sjekke.
5 # Hva er mest likt mellom den kalde krigen og en vanlig konflikt mellom to vennegjenger? # Begge kan tolke alt den andre gjør, som et angrep # Begge er avhengige av atomvåpen|Begge løses best ved at alle andre må velge side|Begge varer i over førti år # Når tilliten er borte, blir alt mistenkelig. Forskjellen er at følgene av den kalde krigen gjaldt hele verden.
5 # Hvilken påstand er en vurdering, og ikke et rent faktum? # Marshallhjelpen var viktigere for freden enn NATO # NATO ble stiftet i 1949|Berlinmuren ble bygd i 1961|Sovjetunionen ble oppløst i 1991 # Vurderinger må begrunnes, og historikere kan være uenige. Årstall kan sjekkes.`,
  P: `1 # Norge var med på å stifte NATO i 1949. # Norge var nøytralt under hele den kalde krigen.
1 # Tyskland var delt i to stater. # Tyskland var ett samlet land under hele den kalde krigen.
1 # Muren i Berlin falt i 1989. # Muren i Berlin falt samme år som andre verdenskrig sluttet.
2 # Sovjetunionen sendte den første satellitten ut i rommet. # USA sendte den første satellitten ut i rommet.
2 # Cuba ligger nær USA, og derfor var rakettene så truende. # Cuba ligger nær Moskva, og derfor var rakettene så truende.
2 # Også nøytrale land som Sverige og Finland måtte ta hensyn til blokkene. # Den kalde krigen hadde ingen betydning for land som var nøytrale.
3 # Millioner av mennesker døde i kriger der stormaktene støttet hver sin side. # Ingen mennesker døde i krig under den kalde krigen.
3 # Berlinmuren skulle hindre folk i å forlate Øst-Tyskland. # Berlinmuren skulle hindre folk fra vest i å flytte til Øst-Tyskland.
3 # Avskrekking bygger på at begge frykter svaret på et angrep. # Avskrekking betyr at begge sider kvitter seg med våpnene sine.
4 # Slutten på den kalde krigen hadde flere årsaker samtidig. # Slutten på den kalde krigen hadde bare én årsak: ett enkelt slag.
4 # Begge sider brukte propaganda om den andre. # Bare Sovjetunionen brukte propaganda under den kalde krigen.
5 # Partene klarte å lage avtaler selv om de var motstandere. # Partene laget aldri en eneste avtale før Sovjetunionen var oppløst.`,
  R: `23 # Sett det som skjedde under cubakrisen, i rekkefølge. # USA oppdager raketter på Cuba|USA stanser skip på vei til øya|Lederne forhandler i hemmelighet|Sovjetunionen tar rakettene hjem|Det blir opprettet en direkte linje mellom Moskva og Washington # Krisen varte i tretten dager i oktober 1962. Den direkte linjen kom i 1963.
34 # Sett hendelsene om Berlin i rekkefølge. # Byen blir delt i fire soner|Veiene til Vest-Berlin blir stengt|Muren blir bygd|Grensen blir åpnet|Tyskland blir samlet til én stat # 1945, 1948, 1961, 1989 og 1990.
45 # Sett årsaker og virkninger i rekkefølge. # Økonomien i Sovjetunionen går dårlig|Gorbatsjov innfører reformer og mer åpenhet|Folk i Øst-Europa våger å kreve frihet|Berlinmuren faller|Sovjetunionen blir oppløst # Hvert steg gjorde det neste mulig, men ingen kunne vite på forhånd at det ville gå slik.`,
  A: `123 # Koble stedet til det som skjedde der. # Berlin = En mur delte byen|Cuba = Raketter førte til en verdenskrise|Korea = Landet er fortsatt delt i to|Vietnam = USA trakk seg ut i 1973|Ungarn = Et opprør ble slått ned i 1956|Tsjekkoslovakia = Praha-våren ble stanset i 1968
345 # Koble tiltaket til det det skulle oppnå. # Marshallhjelpen = Bygge opp Vest-Europa|NATO = Et angrep på én er et angrep på alle|Berlinmuren = Stanse flukten til vest|Den røde telefonen = Hindre misforståelser i en krise|Norges basepolitikk = Avskrekke uten å virke truende`,
  Y: `12 # Etter andre verdenskrig ble Tyskland [delt|nøytralt|en del av Frankrike]. Grensen mellom øst og vest ble kalt [jernteppet|fronten|linjen]. # Winston Churchill gjorde uttrykket kjent i en tale i 1946.
2 # I 1949 ble Norge med i [NATO|Warszawapakten|EU]. Sovjetunionen og landene i Øst-Europa stiftet [Warszawapakten|NATO|FN] i 1955. # De to alliansene sto mot hverandre til 1991.
3 # Begge sider hadde så mange atomvåpen at ingen våget å angripe. Det kaller vi [avskrekking|avspenning|blokade]. Når stormakter støtter hver sin side i et annet land, er det en [stedfortrederkrig|borgerkrig|verdenskrig]. # Eksempler på det siste er krigene i Korea, Vietnam og Afghanistan.
45 # Lederen [Gorbatsjov|Stalin|Lenin] ville endre Sovjetunionen med mer [åpenhet|sensur|opprustning]. Resultatet ble at staten til slutt ble [oppløst|utvidet|et kongedømme]. # Reformene skulle redde systemet, men satte i gang noe som ikke kunne stanses.`,
  M: `34 # Trykk på setningene som er propaganda og ikke nøktern informasjon. Teksten er laget for oppgaven. # Landet vårt har 240 millioner innbyggere.|*Bare vi elsker freden, de andre elsker krig.|I går møttes de to utenriksministrene.|*Folket i nabolandet er lurt av onde ledere og trenger å bli befridd av oss.|Møtet varte i tre timer. # Propaganda deler verden i gode og onde og vil vekke følelser. Nøkterne opplysninger kan sjekkes.`,
  S: [
    { g: "123", sp: "Hørte dette til øst eller vest i den kalde krigen?", sp1: "Øst, vest eller ingen av blokkene?", k: ["Vest", "Øst", "Utenfor blokkene"], hint: "Hvilken allianse var landet med i?", t: `0 # NATO # Alliansen ble stiftet i 1949
0 # Norge # Norge var med i NATO fra starten
0 # Vest-Tyskland # Landet ble med i NATO i 1955
0 # Storbritannia # Landet var med på å stifte NATO
0 # Marshallhjelpen # Hjelpen kom fra USA
1 # Warszawapakten # Alliansen ble ledet av Sovjetunionen
1 # Øst-Tyskland # Landet hadde kommunistisk styre
1 # Polen # Polen var med i Warszawapakten til 1991
1 # Ungarn # Ungarn var med i Warszawapakten
1 # Bulgaria # Bulgaria var med i Warszawapakten
2 # Sverige # Sverige ble ikke med i NATO før i 2024
2 # Sveits # Sveits er nøytralt
2 # Finland # Finland var alliansefritt, med en egen avtale med Sovjetunionen
2 # Østerrike # Østerrike ble nøytralt i 1955
2 # India # India var med i Den alliansefrie bevegelsen` },
    { g: "345", sp: "Økte dette spenningen mellom supermaktene, eller dempet det den?", sp1: "Økte eller dempet dette spenningen?", k: ["Økte spenningen", "Dempet spenningen"], hint: "Ble det lettere eller vanskeligere å stole på den andre?", t: `0 # Berlinblokaden # Den viste at Sovjetunionen ville presse vestmaktene
0 # Raketter på Cuba # De kunne nå USA på få minutter
0 # Sovjetunionen rykker inn i Afghanistan # Da ble det slutt på avspenningen i 1970-årene
0 # Nye og sterkere atomvåpen # Hver ny bombe førte til et svar fra den andre
0 # Oppskytingen av Sputnik # USA fryktet at Sovjetunionen lå foran i raketteknologi
0 # Stridsvogner i Praha # Vesten så at reformer ble slått ned med makt
1 # En direkte linje mellom lederne # Da kunne misforståelser ryddes opp i raskt
1 # Avtale om å begrense atomvåpen # Partene fikk mindre grunn til å frykte hverandre
1 # Gorbatsjovs reformer # De ga mer åpenhet og flere samtaler
1 # USA og Sovjetunionen møtes i verdensrommet i 1975 # Romskipene ble koblet sammen som et tegn på samarbeid
1 # Avtalen i Helsingfors i 1975 # Landene lovet å respektere grenser og menneskerettigheter
1 # Fjerning av raketter i Tyrkia # Det var en del av løsningen på cubakrisen` }
  ],
  X: [["234", 1.6, (r, n) => { const [kart, svar, sp, los, mer] = r.av([
    ["europa", "DE", "Trykk på landet som var delt i to stater fra 1949 til 1990.", "Tyskland var delt i Vest-Tyskland og Øst-Tyskland."],
    ["mellomamerika", "CU", "Trykk på landet der sovjetiske raketter førte til en krise i 1962.", "Cuba ligger rundt 150 kilometer sør for Florida i USA."],
    ["asia", "AF", "Sovjetunionen rykket inn i et land i Asia i 1979. Trykk på landet.", "Krigen i Afghanistan varte i ti år, og ble svært dyr for Sovjetunionen."],
    ["asia", "VN", "Trykk på landet der USA var i krig i 1960-årene og fram til 1973.", "Vietnam ble samlet under kommunistisk styre i 1976."],
    ["asia", ["KP", "KR"], "En halvøy er fortsatt delt etter en krig i 1950-årene. Trykk på de to landene der.", "Nord-Korea og Sør-Korea har våpenhvile, men har aldri undertegnet en fredsavtale."],
    ["europa", "HU", "Trykk på landet der et opprør ble slått ned i 1956. Hovedstaden heter Budapest.", "Opprøret i Ungarn ble slått ned av sovjetiske styrker."],
    ["europa", ["CZ", "SK"], "Praha-våren var i Tsjekkoslovakia. Trykk på de to landene som var Tsjekkoslovakia.", "Tsjekkoslovakia ble delt i Tsjekkia og Slovakia i 1993, uten krig."],
    ["europa", ["NO", "TR"], "Trykk på de to landene i NATO som hadde landegrense til Sovjetunionen i 1960-årene.", "Norge grenset til Sovjetunionen i nord, og Tyrkia i sørøst."],
    ["europa", ["EE", "LV", "LT"], "Trykk på de tre baltiske landene. De ble selvstendige igjen i 1991.", "Sovjetunionen tok Estland, Latvia og Litauen under andre verdenskrig og styrte dem til 1991."]
  ]); return { type: "kart", kart, svar, sp, losning: los + " " + KART, hint: "Tenk på hvilken verdensdel det er, og hva som ligger rundt.", ...mer }; }]],
  rask: `Muren faller # 1989 # 1961|1945|1991
Muren blir bygd # 1961 # 1989|1949|1968
Cubakrisen # 1962 # 1949|1979|1956
NATO blir stiftet # 1949 # 1939|1961|1991
Sovjet blir oppløst # 1991 # 1945|1962|2001
Alliansen i øst # Warszawapakten # NATO|EU|FN
Alliansen i vest # NATO # Warszawapakten|FN|EØS
Delt by # Berlin # Paris|Wien|Moskva
Hjelp fra USA etter krigen # Marshall # NATO|Glasnost|Sputnik
Første satellitt # Sputnik # Apollo|Glasnost|Marshall
Betyr åpenhet # Glasnost # Sputnik|Blokade|Marshall
Fortsatt delt i to # Korea # Tyskland|Vietnam|Polen
Å stenge et område # Blokade # Allianse|Veto|Reform
Mange nye våpen # Kapprustning # Avspenning|Handel|Reform`
});

/* ============================== AVKOLONISERING OG APARTHEID ============================== */
const FRI = { "femti": ["LY", "SD", "MA", "TN", "GH", "GN"], "seksti": ["CM", "TG", "ML", "SN", "MG", "CD", "SO", "BJ", "NE", "BF", "CI", "TD", "CF", "CG", "GA", "NG", "MR"], "sekstien": ["SL", "TZ", "RW", "BI", "DZ", "UG", "KE", "MW", "ZM", "GM", "BW", "LS", "SZ", "GQ"], "sytti": ["GW", "MZ", "AO", "DJ", "ZW", "NA", "KM", "ST"] };
FIG.fri = () => F.kart("afrika", { farg: Object.fromEntries([["femti", "gul"], ["seksti", "rod"], ["sekstien", "bla"], ["sytti", "gronn"]].flatMap(([k, f]) => FRI[k].map(x => [x, f]))), alt: "Kart over Afrika med farger for når landene ble selvstendige", maks: 400 }) + tegnfork([["gul", "1951–1959"], ["rod", "1960"], ["bla", "1961–1969"], ["gronn", "1970–1990"], ["", "uten farge: ikke med her"]]);
FIG.fnvekst = () => F.soyler([["1945", 51], ["1960", 99], ["1980", 154], ["2000", 189], ["2025", 193]], { enhet: "medlemsland i FN" });
FIG.lov48 = () => kilde("Benken er bare for hvite. Den som setter seg her uten å tilhøre gruppen, kan bli bøtelagt eller fengslet.", "Skilt", "Park i Sør-Afrika, " + LAGET, "1950-årene");
FIG.soweto = () => kilde("Vi skulle plutselig ha matematikk på afrikaans, språket til dem som styrte. Verken vi eller lærerne kunne det godt. Derfor gikk vi ut av klasserommet og ned på gata, tusenvis av elever sammen.", "intervju", "Tidligere elev i Soweto, " + LAGET, "om juni 1976");
FIG.koloniherre = () => kilde("Vi har bygd jernbaner, sykehus og skoler. Uten oss ville landet falle fra hverandre.", "avis", "Embetsmann i en koloni, " + LAGET, "1950");
FIG.lokal = () => kilde("Jernbanen går fra gruven til havnen, aldri mellom byene våre. Skolen lærer barna om kongene i Europa, men ingenting om oss.", "avis", "Lærer i samme koloni, " + LAGET, "1950");
samf({
  id: "sf10-avkolonisering", navn: "Avkolonisering og apartheid", ikon: "✊", om: "Hvordan koloniene ble frie, hva som ble igjen, og kampen mot raseskillet i Sør-Afrika.",
  forklar: () => [
    { t: "I 1945 styrte noen få europeiske land store deler av Asia og Afrika. Tretti år senere var nesten alle koloniene blitt egne stater. Det kaller vi **avkolonisering**. FN gikk fra 51 til over 150 medlemsland på 35 år.", f: FIG.fnvekst() },
    { t: "**Hvorfor akkurat da?** Folk i koloniene hadde kjempet for frihet lenge. Etter andre verdenskrig var kolonimaktene svekket, og mange soldater fra koloniene hadde kjempet for en frihet de ikke selv fikk. FN slo også fast at alle folk har rett til å styre seg selv.", f: F.flyt(["Frihetsbevegelser vokser fram", "Krigen svekker kolonimaktene", "FN støtter retten til selvstyre", "Koloniene krever og får frihet"], { farger: ["bla", "rod", "oransje", "gronn"] }) },
    { t: "**Noen steder gikk det fredelig, andre steder ikke.** I India brukte Mahatma Gandhi og mange andre **ikkevold**. I 1947 ble landet fritt, men delt i India og Pakistan, og over ti millioner måtte flytte. I Algerie varte frihetskrigen mot Frankrike i nesten åtte år. **1960** kalles Afrika-året, for da ble 17 land selvstendige.", f: FIG.fri() },
    { t: "**Hva ble igjen?** Mange grenser var tegnet av europeere som ikke tok hensyn til folkene som bodde der. Økonomien var ofte bygd rundt noen få råvarer som skulle til Europa. Det forklarer en del av problemene mange land fikk, men ikke alt. Valgene lederne tok etterpå, betydde også mye." },
    { t: "**Apartheid** betyr «atskilthet». Fra 1948 delte staten i Sør-Afrika folk i grupper etter hudfarge. Det svarte flertallet mistet stemmerett, land og rett til å bo der de ville. Motstanden kom både innenfra og utenfra. I 1994 kunne alle stemme for første gang, og **Nelson Mandela** ble president.", f: F.tidslinje([[1948, "Apartheid innføres", "rod"], [1960, "Sharpeville", "oransje"], [1976, "Soweto", "oransje"], [1990, "Mandela fri", "bla"], [1994, "Frie valg", "gronn"]]) },
    { t: "**Pass på:** Afrika er 54 land med ulik historie. Skriv derfor «i Ghana» eller «i Algerie» når du mener det, og ikke «i Afrika» om alt." }
  ],
  H: `1930 # Saltmarsjen # Gandhi gikk til havet for å protestere mot britenes salt-lover
1947 # India blir fritt # India og Pakistan ble selvstendige
1948 # Apartheid # apartheid ble innført i Sør-Afrika
1957 # Ghana blir fritt # Ghana ble selvstendig fra Storbritannia
1960 # Afrika-året # 17 afrikanske land ble selvstendige på ett år
1962 # Algerie blir fritt # Algerie ble selvstendig etter en lang krig mot Frankrike
1975 # Angola og Mosambik # Portugal ga fra seg de store koloniene sine i Afrika
1990 # Mandela slipper fri # Nelson Mandela kom ut av fengsel etter 27 år
1994 # Frie valg # alle voksne i Sør-Afrika fikk stemme for første gang`,
  B: `1 # koloni # et område som blir styrt av et annet land # kolonier|kolonien
1 # avkolonisering # prosessen der kolonier blir selvstendige stater # avkoloniseringen
1 # apartheid # systemet i Sør-Afrika som skilte mennesker etter hudfarge # =
2 # ikkevold # å kjempe for en sak uten å bruke vold # ikke-vold|ikkevoldsprinsippet
2 # boikott # å nekte å kjøpe eller samarbeide for å presse noen til å endre seg # boikotte|boikotten
2 # selvstendighet # at et land styrer seg selv # uavhengighet|selvstendigheten
3 # sanksjoner # straffetiltak mot et land, for eksempel stans i handelen # sanksjon|sanksjonene
3 # frihetsbevegelse # en organisasjon som kjemper for at folket skal få styre seg selv # frihetsbevegelser|frigjøringsbevegelse
3 # raseskille # at mennesker blir behandlet ulikt og holdt atskilt etter hudfarge # segregering|raseskillet
4 # råvareøkonomi # en økonomi som bygger på salg av noen få varer som ikke er bearbeidet # råvareøkonomien
4 # forsoning # å finne tilbake til fred og tillit etter en konflikt # forsoningen
4 # selvbestemmelsesrett # retten et folk har til å velge sin egen politiske vei # selvbestemmelsesretten|selvbestemmelse`,
  Q: `1 # Hva betyr avkolonisering? # At kolonier blir selvstendige land # At land blir gjort om til kolonier|At folk flytter fra byen til landet|At kolonimakter bytter områder med hverandre # Etter andre verdenskrig ble de fleste koloniene i Asia og Afrika egne stater.
1 # Hvem er kjent for ikkevoldskampen i India? # Mahatma Gandhi # Nelson Mandela ~ Han kjempet mot apartheid i Sør-Afrika.|Winston Churchill|Kwame Nkrumah ~ Han ledet Ghana til selvstendighet. # Gandhi mente at fredelig motstand var sterkere enn våpen.
1 # I hvilket land var det apartheid? # Sør-Afrika # Nigeria|Egypt|India # Apartheid var statens politikk fra 1948 til begynnelsen av 1990-årene.
1 # Hvem ble president i Sør-Afrika etter valget i 1994? # Nelson Mandela # Mahatma Gandhi|Desmond Tutu ~ Han var biskop og fikk Nobels fredspris i 1984.|Kofi Annan ~ Han kom fra Ghana og var leder i FN. # Mandela hadde sittet 27 år i fengsel for kampen mot apartheid.
1 # Hva ble 1960 kalt, fordi så mange land ble frie? # Afrika-året # Fredsåret|Asia-året|Frihetens tiår # 17 land i Afrika ble selvstendige dette ene året.
1 # Hva gikk apartheid ut på? # Folk ble skilt og gitt ulike rettigheter etter hudfarge # Alle fikk like rettigheter, men måtte bo i ulike land|De fattigste fikk ekstra hjelp av staten|Religion og politikk ble skilt fra hverandre # Det hvite mindretallet bestemte, og det svarte flertallet ble holdt utenfor.
1 # Hvilket land styrte India som koloni? # Storbritannia # Frankrike|Tyskland|Italia # India ble selvstendig i 1947.
2 # Hvorfor gikk Gandhi og tilhengerne hans til havet i 1930? # For å lage salt selv, noe britene hadde forbudt # For å stenge havnen for alle britiske skip og handelsmenn|For å flykte fra landet|For å fiske til fattige # Handlingen var enkel og fredelig, men viste hvor urettferdig loven var. Over 60 000 ble arrestert.
2 # Hva skjedde i India i 1947, i tillegg til at landet ble fritt? # Landet ble delt i India og Pakistan # Landet gikk inn i NATO|Landet fikk en ny britisk konge|Landet tok over Kina # Delingen fulgte stort sett religion. Over ti millioner flyktet eller flyttet, og svært mange mistet livet.
2 # Hvilket land kjempet Algerie mot for å bli fritt? # Frankrike # Spania|Storbritannia|Tyskland # Krigen varte fra 1954 til 1962. Over en million europeere bodde i Algerie, og det gjorde konflikten ekstra bitter.
2 # Hva skjedde i Sharpeville i 1960? # Politiet skjøt mot demonstranter # Mandela ble valgt til president|Regjeringen opphevet apartheid|Elever fikk velge språk på skolen # 69 mennesker ble drept. 21. mars er i dag den internasjonale dagen mot rasediskriminering.
2 # Hvilket virkemiddel brukte mange land mot apartheid-regimet? # Boikott av varer og idrett # Direkte krig mot landet|Sletting av all gjeld|Innreise uten pass # Norge vedtok en lov om økonomisk boikott i 1987. Sør-Afrika fikk heller ikke delta i OL på mange år.
2 # Hva var ANC? # En bevegelse som kjempet mot apartheid # Politiet i Sør-Afrika|En allianse av kolonimakter|Avisen til regjeringen i Sør-Afrika # Nelson Mandela var en av lederne. ANC var forbudt fra 1960 til 1990.
2 # Når ble de fleste koloniene i Afrika selvstendige? # Mellom 1955 og 1975 # Mellom 1814 og 1830|Rett etter første verdenskrig|Mellom 1990 og 2010 # Kartet over Afrika endret seg svært raskt i disse årene.
3 # Hvorfor svekket andre verdenskrig kolonimaktene? # De hadde brukt opp penger og krefter # De hadde mistet alle skipene sine til Sovjetunionen|De ble selv kolonier etter krigen|De fikk forbud mot å ha en hær # Samtidig hadde Japan vist at kolonimaktene i Asia kunne slås. Det ga frihetsbevegelsene selvtillit.
3 # Hvorfor ble grensene kolonimaktene hadde tegnet, et problem? # Folk ble delt eller satt sammen uten å bli spurt # Grensene var for korte til å bygge jernbane langs|Grensene fulgte alltid elver og fjell|Grensene ble flyttet hvert eneste år etter krigen # Noen steder havnet samme folk i flere land. Andre steder måtte grupper med gammel konflikt dele stat.
3 # Hvorfor var det sårbart å leve av én råvare, for eksempel kakao eller kobber? # Prisen kunne falle uten at landet kunne gjøre noe # Råvarer kan bare selges innenlands|Råvarer koster alltid mer enn ferdige varer|Slike varer ødelegges før de når kysten # Faller prisen på verdensmarkedet, mister staten inntekter til skole og helse. Fabrikker som foredlet varene, lå ofte i Europa.
3 # Hvorfor virket ikkevold ofte sterkt? # Det viste uretten uten å gi makthaverne en unnskyldning # Det gjorde at ingen merket hva som foregikk|Det var forbudt å arrestere folk som var fredelige|Det førte alltid til resultat på få dager # Når fredelige mennesker blir slått, taper makthaverne støtte. Det krever stort mot og god organisering.
3 # Hvorfor var press fra andre land viktig for å få slutt på apartheid? # Det kostet landet penger og anseelse # Det førte til en invasjon av landet|Det gjorde at Sør-Afrika ble en koloni igjen|Det gjorde demonstrasjoner i landet unødvendige # Presset utenfra virket sammen med streiker og protester innenfra. Ingen av delene var nok alene.
3 # Hvorfor opprettet Sør-Afrika en sannhetskommisjon etter 1994? # For å få fram hva som skjedde, og starte forsoning # For å finne ut hvem som skulle bli ny president|For å skjule det som hadde skjedd|For å gjeninnføre apartheid # Ofre fikk fortelle, og de som tilsto alt, kunne søke om amnesti. Noen syntes det var klokt, andre savnet straff.
3 # Hvorfor brukte Frankrike så mye makt for å beholde Algerie, men ikke alle koloniene? # Over en million europeere bodde der # Landet lå lengst unna Frankrike|Landet var det eneste med franske skoler|Algerie hadde atomvåpen # Frankrike regnet Algerie som en del av landet, ikke bare en koloni. Forholdene i hver koloni betydde mye for hvordan det gikk.
4 # Se på kartet. Hvilken påstand stemmer? # Mange land i Vest-Afrika ble frie i 1960 # Alle landene i Nord-Afrika ble frie i 1960|De fleste land i sør ble frie før 1960|Ingen land ble frie etter 1969 # De røde landene ble frie i 1960, og mange av dem ligger i vest. I sør kom friheten ofte senere. # Finn den røde fargen, og se hvor det er mest av den. # fri
4 # Hva forklarer best at stolpene vokser så mye fra 1945 til 1980? # Tidligere kolonier ble medlemmer i FN # Mange land i Europa ble delt i to|FN tok med byer og organisasjoner|Folketallet i verden økte # Rundt hundre nye stater ble med i FN på disse årene. De fleste var tidligere kolonier. # Hva skjedde i Asia og Afrika i disse årene? # fnvekst
4 # Hva forteller kilden om apartheid? # At loven styrte også hverdagen i parken # At parkene var stengt for alle barn og unge|At raseskillet var frivillig|At bare noen få brydde seg om hudfarge # Raseskillet gjaldt skoler, strender, busser og benker. Den som brøt reglene, kunne straffes. # Hva skjer hvis noen setter seg på benken? # lov48
4 # Hva var elevenes viktigste grunn til å protestere? # De måtte lære på et språk de ikke kunne godt # De ville ha kortere skoledager og lengre ferie|De ønsket å flytte til en annen by|De var uenige med lærerne om karakterer # Språket ble tvunget på dem av staten. Protesten i Soweto ble slått ned med skudd, og bildene derfra gikk verden rundt. # Hvilket fag skulle de ha, og hvordan? # soweto
4 # Hvilket argument bruker embetsmannen for kolonistyret? # At det har gitt landet framskritt # At folket har stemt for det|At kolonien tjener mer enn Europa|At landet snart skal bli fritt # Han nevner ikke hvem jernbanen og skolen var laget for, eller at folket ikke fikk bestemme. # Hva ramser han opp? # koloniherre
4 # Hva er lærerens innvending mot at jernbanen var et gode? # Den var laget for kolonimaktens behov # Den var for dyr å reise med for lærerne|Den var bygd av dårlig stål|Den gikk mellom for mange byer # Jernbanen fraktet råvarer ut av landet. Den samme tingen kan altså vurderes helt ulikt, etter hvem den er til for. # Hvor går jernbanen, og hvor går den ikke? # lokal
5 # Hva var likt i Gandhis kamp i India og borgerrettskampen i USA? # Fredelig motstand mot urettferdige lover # Begge ville ha en ny konge|Begge kjempet for å bli en egen stat|Begge vant på noen få uker # Martin Luther King studerte Gandhi og brukte mange av de samme metodene.
5 # Et land var koloni til 1960 og har store problemer i dag. Hva er den beste forklaringen? # Både kolonitiden og senere valg har betydd noe # Alt skyldes kolonitiden, og ingen andre har ansvar|Kolonitiden har ingen betydning så lenge etter|Landet mangler folk som kan styre # Gode forklaringer i historie har flere årsaker. Naboland med lik kolonihistorie har også gått ulike veier.
5 # Et land ønsker å presse et annet til å stanse en urett. Hvilken innvending mot full handelsboikott er viktigst? # Den kan ramme vanlige folk hardest # Den er forbudt i alle tilfeller|Den kan aldri gjennomføres i praksis|Den gjør at lederne får vite om uretten # Under apartheid mente mange i ANC at boikott likevel var riktig. Slike avveininger må gjøres hver gang.
5 # Hvilken overskrift er mest presis? # «Kenya åpner nytt teknologisenter i Nairobi» # «Afrika åpner nytt teknologisenter»|«Afrikansk land får endelig internett»|«Teknologi kommer til Afrika for første gang» # Afrika er 54 land. Presise overskrifter sier hvilket land og hvilken by det gjelder.
5 # Hva mener vi når vi sier at friheten i 1960-årene ofte var politisk, men ikke økonomisk? # Landene styrte seg selv, men var avhengige av gamle handelsmønstre # Landene fikk mye penger, men ingen egen regjering|Landene fikk ikke lov til å ha egne flagg|Landene måtte betale skatt til FN # Mange fortsatte å selge råvarer til den tidligere kolonimakten og kjøpe dyre ferdigvarer tilbake.
5 # En statue av en kolonihersker står i en by i Europa. Hvilket forslag prøver best å ta vare på både historien og dem som ble rammet? # Å sette opp et skilt som forteller hele historien # Å pusse statuen og fjerne årstallene|Å la være å snakke om hvem han var|Å flytte statuen dit ingen vet hvor den er # Folk er uenige om slike statuer bør stå, flyttes eller forklares. Det viktige er at også de som ble rammet, blir hørt.`,
  P: `1 # India ble selvstendig fra Storbritannia i 1947. # India ble selvstendig fra Frankrike i 1994.
1 # Nelson Mandela satt i fengsel i 27 år. # Nelson Mandela var den som innførte apartheid.
2 # Mange afrikanske land ble frie rundt 1960. # Alle land i Afrika ble frie samme dag i 1945.
2 # Under apartheid var det flertallet i landet som manglet stemmerett. # Under apartheid var det et lite mindretall som manglet stemmerett.
3 # Soldater fra koloniene kjempet i andre verdenskrig. # Ingen fra koloniene deltok i andre verdenskrig.
3 # Avkoloniseringen var fredelig noen steder og voldelig andre steder. # Avkoloniseringen var fredelig i alle land.
3 # Stormaktene i den kalde krigen prøvde å få innflytelse i de nye landene. # Stormaktene i den kalde krigen brydde seg ikke om de nye landene.
4 # Apartheid ble avskaffet etter press både innenfra og utenfra. # Apartheid ble avskaffet uten at noen hadde protestert.
4 # Kolonitiden påvirker fortsatt språk, grenser og handel. # Alle spor av kolonitiden forsvant da landene ble frie.
5 # Afrikanske land har hatt ulik utvikling etter at de ble frie. # Afrikanske land har hatt helt lik utvikling etter at de ble frie.`,
  R: `23 # Sett hendelsene i Sør-Afrika i rekkefølge. # Apartheid blir innført|Politiet skyter mot demonstranter i Sharpeville|Skoleelever protesterer i Soweto|Mandela slipper ut av fengsel|Alle får stemme ved valget # 1948, 1960, 1976, 1990 og 1994.
34 # Sett leddene i rekkefølge, fra koloni til fri stat. # Et annet land tar makten|En frihetsbevegelse vokser fram|Kolonimakten går med på å forhandle|Landet får sitt eget flagg og sin egen regjering # Slik gikk det mange steder. Noen steder kom det krig før forhandlingene.
45 # Sett årsaker og virkninger i rekkefølge. # Verden får se bilder av volden i Soweto|Mange land strammer inn handelen med Sør-Afrika|Økonomien i landet blir dårligere|Regjeringen begynner å forhandle med ANC|Apartheidlovene blir opphevet # Presset bygde seg opp fra 1976 til begynnelsen av 1990-årene.`,
  A: `123 # Koble landet til kolonimakten det var styrt av. # India = Storbritannia|Algerie = Frankrike|Angola = Portugal|Indonesia = Nederland|Kongo (Kinshasa) = Belgia
345 # Koble personen til det han eller hun er kjent for. # Mahatma Gandhi = Saltmarsjen i India|Nelson Mandela = President i Sør-Afrika fra 1994|Kwame Nkrumah = Ledet Ghana til frihet i 1957|Desmond Tutu = Ledet sannhetskommisjonen i Sør-Afrika|Martin Luther King = Borgerrettskampen i USA`,
  Y: `12 # India ble fritt i [1947|1814|1994] etter lang kamp mot [britene|franskmennene|sovjeterne]. Gandhi er kjent for å kjempe med [ikkevold|våpen|sanksjoner]. # Samtidig ble Pakistan en egen stat.
2 # I Sør-Afrika ble mennesker skilt etter [hudfarge|alder|yrke]. Systemet het [apartheid|avkolonisering|avspenning]. # Det var statens politikk fra 1948.
3 # Mange nye stater hadde en økonomi som var bygd rundt [én råvare|egne fabrikker|turisme]. Når prisen [falt|steg|sto stille], ble det mindre penger til skole og helse. # Handelen var fortsatt formet av kolonitiden.
45 # Apartheid falt fordi press [innenfra og utenfra|bare utenfra|fra kolonimakten] virket sammen. Etterpå valgte landet [forsoning|borgerkrig|ny apartheid] gjennom en sannhetskommisjon. # Kommisjonen ble ledet av Desmond Tutu.`,
  M: `34 # Trykk på setningene som beskriver årsaker til avkoloniseringen. # *Kolonimaktene var svekket etter krigen.|De nye statene fikk egne flagg.|*Frihetsbevegelsene hadde fått stor støtte i folket.|Mange land ble medlemmer i FN etterpå.|*FN slo fast at alle folk har rett til selvstyre. # Flagg og medlemskap i FN kom etter at landene var blitt frie. Det er virkninger, ikke årsaker.`,
  S: [
    { g: "234", sp: "Er dette årsaker til avkoloniseringen, eller virkninger av den?", sp1: "Årsak til avkoloniseringen eller virkning av den?", k: ["Årsak", "Virkning"], hint: "Kom det før eller etter at koloniene ble frie?", t: `0 # Kolonimaktene var svekket av krigen # De manglet penger og soldater
0 # Folk hadde kjempet for frihet i mange år # Bevegelsene var godt organisert i 1945
0 # FN støttet retten til selvstyre # Det gjorde kolonistyre vanskeligere å forsvare
0 # Soldater fra koloniene krevde samme frihet som andre # De hadde selv kjempet mot diktatur
0 # Japan hadde slått kolonimaktene i Asia # Det viste at de ikke var uslåelige
1 # FN fikk mange nye medlemmer # Hver ny stat kunne søke om å bli med
1 # India og Pakistan ble to stater # Det skjedde da britene trakk seg ut
1 # Nye flagg og nasjonalsanger # De ble laget til de nye statene
1 # Den alliansefrie bevegelsen ble stiftet # Mange nye land ville ikke velge side i den kalde krigen
1 # Landene måtte bygge egne skoler og domstoler # Nå skulle de styre selv` },
    { g: "12345", sp: "Hvem brukte disse virkemidlene i Sør-Afrika?", sp1: "Styret eller motstanden?", k: ["Apartheid-styret", "Motstanden"], hint: "Hvem hadde makten, og hvem ville endre den?", t: `0 # Egne pass som svarte måtte ha med seg # Passlovene styrte hvor folk fikk være
0 # Forbud mot ekteskap mellom grupper # Forbudet kom i 1949
0 # Tvangsflytting av familier # Hele bydeler ble revet
0 # Fengsling av ledere # Mandela og mange andre ble fengslet
0 # Sensur av aviser og bøker # Styret ville hindre kritikk
1 # Streik i gruvene # Arbeiderne kunne stanse inntektene
1 # Skoleelever som demonstrerte # Det skjedde i Soweto i 1976
1 # Brenning av de forhatte passene # Det var en protest mot passlovene
1 # Taler og brev til andre land # De ba om boikott og støtte
1 # Oppfordring til å boikotte varer fra landet # Det skulle svekke styret økonomisk` }
  ],
  X: [["2345", 1.6, landK([
    ["afrika", "ZA", "Trykk på landet som hadde apartheid.", "Sør-Afrika ligger helt sør på kontinentet."],
    ["afrika", "GH", "Trykk på Ghana, som ble fritt i 1957. Landet ligger i Vest-Afrika, mellom Elfenbenskysten og Togo.", "Ghana var den første kolonien i Vest-Afrika som ble selvstendig etter krigen."],
    ["afrika", "DZ", "Trykk på landet i nord som kjempet mot Frankrike i nesten åtte år.", "Algerie ble selvstendig i 1962. Det er det største landet i Afrika etter areal."],
    ["afrika", ["AO", "MZ"], "Trykk på de to store landene i sør som var portugisiske kolonier til 1975. Det ene ligger i vest og det andre i øst.", "Angola ligger i vest og Mosambik i øst. Begge har portugisisk som offisielt språk."],
    ["afrika", "KE", "Trykk på landet i Øst-Afrika som ble fritt fra Storbritannia i 1963. Hovedstaden heter Nairobi.", "Kenya ligger ved Det indiske hav, sør for Etiopia."],
    ["afrika", "NG", "Trykk på Nigeria, som ble fritt i 1960 og har flest innbyggere i Afrika.", "Nigeria ligger i Vest-Afrika, ved Guineabukta."],
    ["asia", ["IN", "PK"], "Trykk på de to landene som ble selvstendige da Britisk India ble delt i 1947.", "India og Pakistan ble egne stater i august 1947. Bangladesh ble skilt fra Pakistan i 1971."],
    ["asia", "ID", "Trykk på øyriket i Sørøst-Asia som var nederlandsk koloni.", "Indonesia erklærte seg fritt i 1945, og Nederland godtok det i 1949."],
    ["asia", "VN", "Trykk på Vietnam, som var fransk koloni til 1954.", "Vietnam ligger langs østkysten av Sørøst-Asia."]
  ], KART)]],
  rask: `Frihetskamp i India # Gandhi # Mandela|Nkrumah|Tutu
Fange i 27 år # Mandela # Gandhi|Tutu|King
Afrika-året # 1960 # 1945|1994|1914
India blir fritt # 1947 # 1960|1994|1905
Frie valg i Sør-Afrika # 1994 # 1948|1960|2010
Betyr atskilthet # Apartheid # Boikott|Koloni|Ikkevold
Å nekte å kjøpe # Boikott # Sanksjon|Koloni|Eksport
Kjempe uten vold # Ikkevold # Boikott|Apartheid|Forsoning
Styrte Algerie # Frankrike # Portugal|Belgia|Nederland
Styrte Angola # Portugal # Frankrike|Italia|Belgia
Styrte Indonesia # Nederland # Portugal|Spania|Belgia`
});

/* ============================== KAMPEN FOR LIKE RETTIGHETER ============================== */
FIG.rosa = () => kilde("Sjåføren ba meg reise meg så en hvit mann kunne få setet. Jeg var sliten, men mest av alt lei av å gi etter. Jeg ble sittende.", "intervju", "Fortelling bygd på det Rosa Parks opplevde, " + LAGET, "om 1955");
FIG.annonse = () => kilde("Vi søker en ung mann til lederstillingen. Vi trenger også en ryddig dame til å koke kaffe og skrive på maskin.", "avis", "Stillingsannonse, " + LAGET, "slik det kunne stå i 1965");
FIG.stortkv = () => F.utvikling([[1945, 5], [1957, 7], [1969, 9], [1977, 24], [1985, 34], [1993, 39], [2013, 40], [2021, 45], [2025, 41]], { enhet: "prosent kvinner på Stortinget", farge: "lilla" });
FIG.kampveier = () => F.flyt(["Noen opplever urett", "De finner sammen og organiserer seg", "Saken blir synlig for alle", "Flere støtter, og makthaverne må svare", "Loven blir endret, og så holdningene"], { farger: ["rod", "oransje", "bla", "lilla", "gronn"] });
samf({
  id: "sf10-kamp", navn: "Kampen for like rettigheter", ikon: "📣", om: "Borgerrettskampen i USA, likestilling i Norge, og hvordan mennesker får til endring.",
  forklar: () => [
    { t: "Mange rettigheter vi tar for gitt, har noen kjempet fram. Kampene har mye til felles: Noen opplever urett, finner sammen og gjør den synlig. Til slutt må de som har makt, svare.", f: FIG.kampveier() },
    { t: "**USA:** I sørstatene hadde svarte og hvite egne skoler, seter og drikkefontener. I 1955 nektet **Rosa Parks** å gi fra seg setet på bussen. Folk i byen Montgomery sluttet å ta buss i over et år, til skillet på bussene ble forbudt. **Martin Luther King** ble en leder for den fredelige kampen.", f: F.tidslinje([[1955, "Rosa Parks", "rod"], [1963, "Marsjen til Washington", "bla"], [1964, "Lov mot raseskille", "gronn"], [1965, "Lov om stemmerett", "lilla"]]) },
    { t: "**Norge:** I 1970-årene krevde kvinnebevegelsen lik lønn, barnehager og plass i politikken. Vi fikk en **likestillingslov** i 1978. Tallene på Stortinget viser hvor mye som endret seg på kort tid.", f: FIG.stortkv() },
    { t: "Til 1972 var det forbudt for menn å ha sex med menn i Norge. Homofile levde ofte skjult. Åpenhet, organisering og lang innsats førte til partnerskap i 1993 og lik rett til ekteskap fra 2009.", f: F.tidslinje([[1972, "Ikke lenger straffbart", "bla"], [1981, "Vern mot diskriminering", "oransje"], [1993, "Partnerskap", "lilla"], [2009, "Lik ekteskapslov", "gronn"]]) },
    { t: "**Virkemidlene** er mange: demonstrasjoner, streik, boikott, rettssaker, underskrifter og avisinnlegg. **Sivil ulydighet** er å bryte en lov åpent og uten vold for å vise at noe er galt, og å ta straffen for det.", f: spalter([["Innenfor loven", "gronn", ["Demonstrere", "Streike", "Samle underskrifter", "Gå til sak"]], ["Sivil ulydighet", "oransje", ["Bryter en lov med vilje", "Åpent og uten vold", "Godtar straffen"]]]) },
    { t: "**Pass på:** En ny lov endrer ikke alt med en gang. Folk kan møte fordommer lenge etter at loven er rettferdig. Og det var aldri bare én person som vant kampen, men tusenvis." }
  ],
  H: `1955 # Bussboikotten # Rosa Parks ble arrestert, og boikotten i Montgomery startet
1963 # Marsjen til Washington # Martin Luther King holdt talen «I have a dream»
1964 # Lov mot raseskille # USA forbød raseskille på offentlige steder
1972 # Homofil frigjøring # det ble slutt på at sex mellom menn var straffbart i Norge
1978 # Likestillingsloven # Norge vedtok en lov om likestilling mellom kjønnene
1981 # Kvinnelig statsminister # Norge fikk sin første kvinnelige statsminister
1993 # Fedrekvoten # fedre i Norge fikk en egen del av foreldrepermisjonen
2009 # Lik ekteskapslov # to av samme kjønn kunne gifte seg i Norge
2013 # Rettigheter ved funksjonsnedsettelse # Norge sluttet seg til FN-konvensjonen om rettighetene til mennesker med nedsatt funksjonsevne`,
  B: `1 # diskriminering # å behandle noen dårligere på grunn av for eksempel hudfarge, kjønn eller tro # diskriminere|diskrimineringen
1 # likestilling # at alle har samme rettigheter og muligheter, uansett kjønn # likestillingen
1 # demonstrasjon # at mange samles ute for å vise hva de mener # demonstrasjoner|demonstrasjonen|demo
2 # borgerrettigheter # rettigheter man har som borger, som å stemme og bli behandlet likt av loven # borgerrett|borgerrettighetene
2 # streik # at arbeidere legger ned arbeidet for å få gjennom et krav # streike|streiken
2 # segregering # at grupper blir holdt atskilt fra hverandre # segregeringen|raseskille
3 # sivil ulydighet # å bryte en lov åpent og fredelig for å protestere mot urett # =
3 # organisasjon # en gruppe som arbeider sammen for et felles mål # organisasjoner|organisasjonen
3 # majoritet # flertallet i en befolkning # majoriteten|flertall|flertallet
4 # kjønnskvotering # regler som skal sikre at begge kjønn er med # kvotering
4 # solidaritet # å stille opp for andre, også når man ikke er rammet selv # solidariteten`,
  Q: `1 # Hva gjorde Rosa Parks i 1955? # Hun nektet å gi fra seg setet på bussen # Hun ble valgt til president i USA|Hun startet et busselskap for svarte|Hun holdt talen «I have a dream» ~ Den talen holdt Martin Luther King i 1963. # Hun ble arrestert. Det satte i gang en boikott som varte i over et år.
1 # Hvem holdt talen «I have a dream»? # Martin Luther King # Rosa Parks|Nelson Mandela|Mahatma Gandhi # Talen ble holdt foran rundt 250 000 mennesker i Washington i 1963.
1 # Hva betyr likestilling mellom kjønnene? # Like rettigheter og muligheter # At kvinner og menn alltid velger det samme|At kvinner skal bestemme mer enn menn|At alle må ha samme yrke # Folk kan fortsatt velge ulikt. Poenget er at kjønn ikke skal stenge noen dører.
1 # Hva er en demonstrasjon? # Folk viser hva de mener ute i gatene # En hemmelig avstemning på Stortinget|Et møte der bare politikere får si noe|En straff for å bryte loven # I Norge har alle rett til å demonstrere, men man må melde fra til politiet på forhånd.
1 # Hva var kravet i borgerrettskampen i USA? # Like rettigheter uansett hudfarge # Egen stat for sørstatene|Lavere bussbilletter for eldre|Fri fra skolen om sommeren # Svarte ble holdt utenfor stemmelokaler, skoler og kafeer. Det var dette de ville ha slutt på.
1 # Hvilken gruppe fikk nye rettigheter i Norge i 1972, 1993 og 2009? # Homofile # Bønder|Studenter|Sjøfolk # Først ble straffen fjernet, så kom partnerskap, og til slutt lik rett til ekteskap.
2 # Hva gjorde folk i Montgomery etter at Rosa Parks ble arrestert? # De lot være å ta bussen i over et år # De kjøpte alle bussene i byen|De flyttet til nordstatene samme uke|De angrep politistasjonen # Busselskapet tapte mye penger. I 1956 slo retten fast at skillet på bussene var ulovlig.
2 # Hva sa den amerikanske loven fra 1964? # Raseskille på offentlige steder ble forbudt # Alle måtte gå på samme skole|Svarte fikk lavere skatt enn hvite|Bussturer skulle være gratis for alle # Året etter kom en lov som skulle sikre at alle fikk bruke stemmeretten.
2 # Hva var et viktig krav fra kvinnebevegelsen i Norge i 1970-årene? # Flere barnehager og lik lønn # At kvinner skulle få stemmerett ~ Den retten fikk kvinner alt i 1913.|At kvinner skulle slippe å gå på skole|At bare kvinner skulle sitte på Stortinget # Uten barnehager var det vanskelig for begge foreldre å ha jobb.
2 # Hva er fedrekvoten? # En del av permisjonen som er satt av til far eller medmor # En gave til alle fedre på farsdagen|Et krav om at fedre skal tjene mest|En regel om at bare fedre får bestemme over barna # Ordningen kom i 1993 og gjorde at langt flere menn tok permisjon.
2 # Hva kjennetegner sivil ulydighet? # Lovbruddet er åpent og fredelig, og man tar straffen # Lovbruddet er hemmelig og skjer om natten|Man bruker vold mot dem som er uenige|Man følger alle lover til punkt og prikke # Poenget er å vekke folk. Den som skjuler seg eller skader andre, driver ikke med sivil ulydighet.
2 # Hva skjedde i Norge i 1981? # Landet fikk sin første kvinnelige statsminister # Kvinner fikk stemmerett ved stortingsvalg|Likestillingsloven ble opphevet|Kvinner fikk begynne på universitetet # Gro Harlem Brundtland ble statsminister. I 1986 var åtte av atten i regjeringen hennes kvinner, og det vakte oppsikt i hele verden.
2 # Hvilket virkemiddel er dette: Arbeiderne ved en fabrikk legger ned arbeidet for å få høyere lønn? # Streik # Boikott ~ Boikott er å la være å kjøpe noe.|Sivil ulydighet ~ Streik er lovlig når reglene følges.|Underskriftskampanje # Streikeretten er viktig i norsk arbeidsliv, men det er regler for når man kan streike.
3 # Hvorfor virket bussboikotten så godt? # Bussene var avhengige av passasjerene # Politiet stanset alle som ville ta bussen|Presidenten eide busselskapet|Boikotten varte i bare to dager # De fleste passasjerene var svarte. Når de gikk eller kjørte sammen i stedet, mistet selskapet inntektene.
3 # Hvorfor var TV viktig for borgerrettskampen? # Hele landet så hvordan fredelige folk ble møtt med vold # Folk ble hjemme og så på TV i stedet for å demonstrere|TV-kanalene forbød kritikk av politiet|TV gjorde at lovene ble endret automatisk # Bilder kan skape støtte langt fra stedet der det skjer. I dag har mobilfilmer ofte samme rolle.
3 # Hva kan være grunnen til at en ny lov ikke er nok for å få likestilling? # Holdninger og vaner endrer seg saktere enn lover # Lover gjelder bare for dem som er enige|Lover er bare forslag i Norge|En lov varer aldri mer enn ett år # Loven gir rett til lik behandling. Om folk faktisk blir behandlet likt, avhenger også av hva vi gjør hver dag.
3 # Hvorfor organiserer mennesker seg i grupper når de vil endre noe? # Mange sammen er vanskeligere å overse # Det er forbudt å si meningen sin alene|Grupper får alltid det de ber om|Da slipper man å ha gode argumenter # Fagforeninger, kvinneforeninger og interesseorganisasjoner har hatt stor betydning i norsk historie.
3 # Hvorfor er det viktig for et demokrati at mindretallet har vern? # Et flertall kan ellers ta rettigheter fra andre # Mindretallet har alltid mest rett|Flertallet skal egentlig aldri bestemme noe|Mindretallet betaler mer i skatt # Demokrati er mer enn å telle stemmer. Menneskerettighetene gjelder også for dem som er få.
3 # Hvorfor mener noen at kvotering er nyttig, mens andre er imot? # De vektlegger ulike ting: rask endring eller lik vurdering # Noen har lest loven, og de andre har ikke|Kvotering er ulovlig, men brukes likevel|Alle kvinner er for, og alle menn er mot # Dette er et verdispørsmål, og folk av alle kjønn kan ha ulike syn.
4 # Hva viser grafen? # Kvinneandelen økte mest i 1970-årene # Andelen har gått jevnt ned siden 1945|Det var flest kvinner i 1957|Halvparten har vært kvinner siden 1977 # Fra 1969 til 1977 gikk andelen fra 9 til 24 prosent. Samtidig var kvinnebevegelsen sterk, og partiene måtte svare. # Mellom hvilke to punkter er linjen brattest? # stortkv
4 # Hva kan IKKE leses ut av grafen? # Hvorfor andelen økte # At andelen var under ti prosent i 1957|At andelen var høyere i 2021 enn i 1993|Omtrent hvor stor andelen var i 1985 # Grafen viser hva som skjedde, men årsakene må vi finne i andre kilder. # Grafen viser tall. Hva kan tall alene ikke si? # stortkv
4 # Hva var viktigst for Rosa Parks da hun ble sittende, ifølge kilden? # At hun ikke lenger ville godta uretten # At hun hadde vondt i beina|At hun ville bli kjent i avisene|At hun ikke hørte hva sjåføren sa # Mange tror hun bare var sliten. Hun var aktiv i en organisasjon for borgerrettigheter og visste godt hva hun gjorde. # Hva var hun «mest av alt»? # rosa
4 # Hva sier annonsen om synet på kjønn den gangen? # At menn skulle lede og kvinner hjelpe # At kvinner og menn ble vurdert likt|At bare kvinner fikk jobb på kontor|At kjønn var hemmelig når man søkte jobb # Slike annonser er forbudt i dag. Likestillingsloven førte til at stillinger måtte lyses ut til alle. # Hvilke oppgaver får mannen, og hvilke får kvinnen? # annonse
4 # Hvordan påvirket den historiske situasjonen borgerrettskampen i USA? # USA ville framstå som frihetens land i den kalde krigen # USA var en britisk koloni og fikk ikke lage lover|Landet hadde nettopp avskaffet stemmeretten|Ingen utenfor USA visste om raseskillet # Raseskille passet dårlig med slagord om frihet. Sovjetunionen brukte det i propagandaen sin, og det økte presset.
4 # Homofile i Norge ble lenge usynlige. Hvorfor var det i seg selv et hinder for endring? # Få visste at de kjente noen som ble rammet # Politikerne hadde vedtatt at ingen fikk vite om loven|Loven gjaldt bare i utlandet|Det var ingen som ønsket en endring # Da flere fortalte åpent om livet sitt, ble det vanskeligere å tro på fordommene. Det krevde mye mot.
5 # Elever vil ha bedre tilgang for rullestol på skolen. Hva er det beste første steget? # Finne ut hva loven krever, og samle støtte # Stenge skolen til alt er bygd om|Bytte skole uten å si noe|Vente til politikerne oppdager det selv # Loven gir rett til tilgang. Med fakta og mange bak seg er det lettere å bli hørt i elevrådet og kommunen.
5 # Noen lenker seg fast til en gravemaskin, sier hvem de er, og venter på politiet. Hva er riktig navn på dette? # Sivil ulydighet # Streik|Lobbyvirksomhet|Boikott # De bryter loven åpent og uten vold, og tar straffen. Folk er uenige om når slike aksjoner er riktige.
5 # Hva er et godt argument MOT å bruke sivil ulydighet i et demokrati? # Det finnes lovlige måter å påvirke på # Aksjoner får aldri oppmerksomhet i avisene|Demokratier har ikke lover man kan bryte|Den som aksjonerer, slipper alltid straff # Andre mener at de lovlige veiene noen ganger er for trege når noe viktig står på spill. Begge syn finnes i samfunnsdebatten.
5 # Hva er mest likt mellom kampen mot apartheid og borgerrettskampen i USA? # Begge brukte boikott for å presse fram endring # Begge førte til at landet ble delt i to|Begge ble ledet av samme person|Begge var over før andre verdenskrig # Begge steder var målet like rettigheter uansett hudfarge, og begge fikk støtte fra folk i andre land.
5 # «Likestillingen kom av seg selv etter hvert som tiden gikk.» Hva er den beste innvendingen? # Lover og holdninger endret seg fordi folk krevde det # Likestilling har egentlig alltid funnes i Norge|Tiden har ingenting med historie å gjøre|Alle var enige om likestilling fra starten # Tiden endrer ingenting alene. Det var møter, streiker, vedtak og mange års arbeid bak hver rettighet.`,
  P: `1 # Kvinner i Norge fikk en egen lov om likestilling i 1978. # Kvinner i Norge fikk stemmerett først i 1978.
1 # Borgerrettskampen i USA handlet om like rettigheter uansett hudfarge. # Borgerrettskampen i USA handlet om å bli fri fra Storbritannia.
2 # Bussboikotten i Montgomery varte i over et år. # Bussboikotten i Montgomery varte i én dag.
2 # To av samme kjønn har kunnet gifte seg i Norge siden 2009. # To av samme kjønn har kunnet gifte seg i Norge siden 1814.
3 # Endringer kommer ofte når mange organiserer seg. # Endringer kommer bare når én person bestemmer det.
3 # Sivil ulydighet skal være åpen og uten vold. # Sivil ulydighet er å gjøre skade i skjul.
4 # En lov kan være rettferdig selv om noen fortsatt blir diskriminert. # Når loven er rettferdig, finnes det ikke diskriminering lenger.
4 # Forbildene i én kamp har ofte lært av andre land. # Hver kamp for rettigheter har vært helt uten forbindelse med andre.
5 # Folk kan være uenige om virkemidlene, men enige om målet. # Alle som er enige om målet, er også enige om virkemidlene.`,
  R: `23 # Sett hendelsene i USA i rekkefølge. # Rosa Parks blir arrestert|Folk boikotter bussene|Marsjen til Washington samler 250 000|Raseskille på offentlige steder blir forbudt # 1955, 1955–1956, 1963 og 1964.
34 # Sett rettighetene til homofile i Norge i rekkefølge. # Sex mellom menn er ikke lenger straffbart|Loven verner homofile mot diskriminering|To av samme kjønn kan inngå partnerskap|Loven om ekteskap blir lik for alle # 1972, 1981, 1993 og 2009.
45 # Sett stegene i en kampanje i den rekkefølgen som gir best mulighet til å lykkes. # Finne fakta om problemet|Bruke faktaene til å få med seg flere|Legge fram kravet for dem som bestemmer|Følge opp og se om løftet blir holdt # Uten fakta og støtte er kravet lett å avvise. Og et løfte er ikke verdt mye før det er gjennomført.`,
  A: `123 # Koble virkemiddelet til eksempelet. # Streik = Ansatte legger ned arbeidet|Boikott = Folk lar være å kjøpe en vare|Demonstrasjon = Tusen mennesker går i tog med plakater|Rettssak = En domstol avgjør om noe er ulovlig|Underskriftsliste = Naboer skriver navnet sitt på et krav
345 # Koble kravet til loven eller ordningen det førte til. # Lik behandling av kjønnene = Likestillingsloven i 1978|Fedre skal ta mer omsorg = Fedrekvoten i 1993|Ektepar av samme kjønn = Felles ekteskapslov fra 2009|Slutt på raseskille i USA = Loven om borgerrettigheter i 1964|Trygge forhold på jobben = Arbeidsmiljøloven`,
  Y: `12 # Rosa Parks nektet å reise seg på [bussen|toget|kinoen]. Etterpå startet en [boikott|streik|krig] som varte i over et år. # Det skjedde i byen Montgomery i 1955.
2 # Likestillingsloven i Norge kom i [1978|1884|2009]. Tre år senere fikk landet sin første kvinnelige [statsminister|konge|dommer]. # Gro Harlem Brundtland ble statsminister i 1981.
3 # Å bryte en lov åpent og [uten vold|i skjul|med våpen] for å protestere kalles [sivil ulydighet|streik|segregering]. # Den som gjør det, må regne med å bli straffet.
45 # En lov kan endres på én dag, men [holdninger|valg|domstoler] bruker ofte lengre tid. Derfor må likestilling også skje i [hverdagen|Grunnloven|retten]. # Skole, familie, arbeidsplass og venner betyr mye.`,
  M: `34 # Trykk på handlingene som er sivil ulydighet. # Elevene samler underskrifter mot nedleggelsen.|*Tre personer setter seg i veien for bussen og blir sittende til politiet bærer dem bort.|Foreldrene skriver leserbrev.|*En kvinne nekter åpent å betale en avgift hun mener er urettferdig, og møter i retten.|Fagforeningen melder fra om streik etter reglene. # Sivil ulydighet er å bryte loven åpent og fredelig. Underskrifter, leserbrev og lovlig streik er innenfor loven.`,
  S: [
    { g: "123", sp: "Hvor hører dette hjemme?", k: ["USA", "Norge"], hint: "Tenk på personene og lovene.", t: `0 # Rosa Parks på bussen # Det var i Montgomery i 1955
0 # Talen «I have a dream» # Den ble holdt i Washington
0 # Egne drikkefontener for svarte og hvite # Slik var det i sørstatene
0 # Loven mot raseskille i 1964 # Den ble vedtatt i Kongressen
0 # Bussboikotten i Montgomery # Montgomery ligger i delstaten Alabama
1 # Likestillingsloven fra 1978 # Loven ble vedtatt av Stortinget
1 # Fedrekvoten # Norge var tidlig ute med en slik ordning
1 # Gro Harlem Brundtland blir statsminister # Det var i 1981
1 # Partnerskapsloven i 1993 # Norge var blant de første landene i verden
1 # Arbeidsmiljøloven # Den gir ansatte rett til trygge forhold på jobben` },
    { g: "345", sp: "Er dette et lovlig virkemiddel i Norge, eller er det lovbrudd?", sp1: "Lovlig eller lovbrudd?", k: ["Lovlig", "Lovbrudd"], hint: "Blir noen skadet, eller blir en regel brutt?", t: `0 # Gå i demonstrasjonstog som er meldt til politiet # Retten til å demonstrere står i Grunnloven
0 # Skrive kritisk om statsministeren i avisen # Ytringsfriheten verner om det
0 # Streike etter reglene i arbeidslivet # Streikeretten er en del av den norske modellen
0 # La være å kjøpe varer fra et firma # Det bestemmer kunden selv
0 # Samle underskrifter på et torg # Det er en vanlig måte å påvirke på
0 # Ta en sak til retten # Alle kan få saken sin prøvd
1 # Lenke seg fast og nekte å flytte seg når politiet ber om det # Man må følge pålegg fra politiet
1 # Knuse vinduer i et partikontor # Hærverk er straffbart
1 # True en politiker # Trusler er straffbart og skader demokratiet
1 # Bryte seg inn på et kontor for å ta dokumenter # Innbrudd er straffbart uansett grunn
1 # Hindre folk i å komme inn og stemme # Alle har rett til å stemme fritt` }
  ],
  rask: `Ble sittende på bussen # Rosa Parks # Gandhi|Brundtland|Mandela
Talen i Washington # King # Mandela|Parks|Gandhi
Likestillingsloven # 1978 # 1913|2009|1945
Lik ekteskapslov # 2009 # 1972|1814|1993
Stemmerett for kvinner # 1913 # 1814|1945|1978
Å legge ned arbeidet # Streik # Boikott|Petisjon|Valg
Å la være å kjøpe # Boikott # Streik|Kvote|Import
Å holde folk atskilt # Segregering # Kvotering|Integrering|Solidaritet
Å stille opp for andre # Solidaritet # Segregering|Boikott|Monopol`
});

/* ============================== VERDEN ETTER 1990 ============================== */
FIG.flukt = () => F.soyler([["På flukt i eget land", 69, "oransje"], ["Flyktninger i andre land", 42, "bla"], ["Andre grupper", 7, "graa"]], { enhet: "millioner mennesker ved slutten av 2025, avrundet" });
FIG.arsak = () => F.flyt(["Lang tid med misnøye: arbeidsledighet, korrupsjon og lite frihet", "En utløsende hendelse", "Store demonstrasjoner", "Makthaverne går av, eller slår hardt tilbake"], { farger: ["graa", "rod", "oransje", "lilla"] });
FIG.kr1 = () => kilde("Styrkene våre går inn for å hjelpe folk som ber om vern. Vi angriper ingen.", "nett", "Statlig pressekontor i et land som angriper, " + LAGET);
FIG.kr2 = () => kilde("Klokken fem våknet vi av smell. Vi pakket én sekk og kjørte vestover. På veien sto det biler så langt vi kunne se.", "post", "Lærer på flukt, " + LAGET);
FIG.kr3 = () => kilde("Satellittbilder viser stridsvogner på begge sider av grensen. Avisen har snakket med fjorten øyenvitner på ulike steder og fått svar fra begge lands regjeringer.", "avis", "Reportasje, " + LAGET);
FIG.nyenato = () => F.kart("europa", { farg: Object.fromEntries(["PL", "CZ", "HU", "EE", "LV", "LT", "SK", "SI", "RO", "BG", "AL", "HR", "ME", "MK", "FI", "SE"].map(k => [k, "gronn"]).concat(["NO", "DK", "IS", "GB", "FR", "BE", "NL", "LU", "PT", "ES", "IT", "GR", "TR", "DE"].map(k => [k, "bla"]))), alt: "Kart over NATO-land i Europa. Land som ble med etter 1990, har egen farge." }) + tegnfork([["bla", "NATO før 1990"], ["gronn", "NATO etter 1990"]]);
samf({
  id: "sf10-etter1990", navn: "Verden etter 1990", ikon: "🗺️", om: "Nye land, nye kriger og nye samarbeid. Årsaker, virkninger og hva som kunne gått annerledes.",
  forklar: () => [
    { t: "Da den kalde krigen sluttet, håpet mange på en fredelig tid. Flere land ble demokratier, og handelen over grensene økte. Men gamle konflikter våknet også, og nye kom til.", f: F.tidslinje([[1991, "Krig i Jugoslavia", "rod"], [2001, "Terror i USA", "oransje"], [2011, "Den arabiske våren", "gronn"], [2014, "Krim annekteres", "lilla"], [2022, "Invasjon av Ukraina", "rod"]]) },
    { t: "**Konflikter har som regel flere årsaker.** Skill mellom det som har bygd seg opp lenge, og det som *utløser* konflikten. Tenk på en tønne med bensin: Fyrstikken utløser brannen, men bensinen var der fra før.", f: spalter([["Bakenforliggende", "graa", ["Fattigdom og ulikhet", "Strid om land og grenser", "Undertrykking", "Historisk uro"]], ["Utløsende", "rod", ["Et attentat", "Et valgresultat", "En arrestasjon", "Et angrep"]]]) },
    { t: "**11. september 2001** drepte terrorister nesten 3000 mennesker i USA. USA og flere land, også Norge, gikk inn i Afghanistan. I 2003 invaderte USA Irak. Grunnen som ble oppgitt, var masseødeleggelsesvåpen, men de ble aldri funnet." },
    { t: "**Den arabiske våren** startet i Tunisia på slutten av 2010. Folk krevde arbeid, frihet og slutt på korrupsjon. Noen ledere gikk av. I Syria slo styret hardt tilbake, og det ble borgerkrig i over tretten år.", f: FIG.arsak() },
    { t: "**Ukraina** ble selvstendig i 1991. Russland tok Krim-halvøya i 2014 og gikk til fullt angrep 24. februar 2022. Et stort flertall av landene i FN fordømte angrepet som et brudd på FN-pakten. Millioner flyktet, mat og strøm ble dyrere i mange land, og Finland og Sverige gikk inn i NATO.", f: FIG.nyenato() },
    { t: "**Israel og palestinerne** har vært i konflikt siden før 1948. Den handler om land, grenser, sikkerhet, byen Jerusalem og flyktninger. 7. oktober 2023 angrep Hamas Israel, drepte rundt 1200 mennesker og tok rundt 250 som gisler. Israel svarte med krig i Gaza. Ved slutten av 2026 var over 70 000 palestinere drept der, ifølge helsemyndighetene i Gaza. Folkeretten verner sivile på begge sider. Det ble avtalt våpenhvile i oktober 2025, men folk ble drept også etter det, og konflikten er ikke løst." },
    { t: "**Pass på:** Vær forsiktig med å gi et helt folk skylden for det lederne gjør. Kjennes nyhetene tunge, er det lurt å ta en pause og snakke med noen du stoler på." }
  ],
  H: `1991 # Krig i Jugoslavia # Jugoslavia begynte å gå i oppløsning, og det ble krig
1993 # Oslo-avtalen # Israel og palestinske ledere undertegnet en avtale som var forhandlet fram i Norge
1995 # Dayton-avtalen # krigen i Bosnia sluttet med en fredsavtale
2001 # Terror i USA # terrorister angrep New York og Washington 11. september
2003 # Invasjon av Irak # USA og allierte invaderte Irak
2008 # Finanskrisen # en krise i bankene spredte seg fra USA til resten av verden
2011 # Den arabiske våren # store demonstrasjoner spredte seg i Nord-Afrika og Midtøsten
2014 # Krim # Russland annekterte Krim-halvøya fra Ukraina
2020 # Pandemien # koronaviruset stengte ned samfunn over hele verden
2022 # Invasjon av Ukraina # Russland gikk til fullt angrep på Ukraina`,
  B: `1 # borgerkrig # krig mellom grupper i samme land # borgerkriger|borgerkrigen
1 # flyktning # en som har måttet flykte til et annet land på grunn av krig eller forfølgelse # flyktninger|flyktningen
1 # invasjon # at en hær går inn i et annet land med makt # invadere|invasjonen
2 # annektere # å ta et område fra et annet land og gjøre det til sitt eget # annektering|annekterte
2 # våpenhvile # en avtale om å stanse kampene, uten at konflikten er løst # våpenhvilen
2 # globalisering # at land og mennesker blir knyttet tettere sammen gjennom handel, reiser og informasjon # globaliseringen
3 # utløsende årsak # hendelsen som får en konflikt til å bryte ut # =
3 # internt fordrevne # mennesker som har flyktet, men fortsatt er i sitt eget land # internt fordreven|internflyktninger
3 # korrupsjon # misbruk av makt for å skaffe seg selv fordeler # korrupsjonen
4 # suverenitet # retten en stat har til å styre sitt eget område uten innblanding # suvereniteten
4 # okkupasjon # at et land har militær kontroll over et område som ikke er dets eget # okkupasjonen|okkupere`,
  Q: `1 # Hva skjedde 11. september 2001? # Terrorister angrep USA med kaprede fly # Russland gikk til angrep på Ukraina|Berlinmuren ble revet|Den arabiske våren startet # Nesten 3000 mennesker ble drept. Angrepet fikk store følger for politikken i mange land.
1 # Hvilket land gikk Russland til fullt angrep på i februar 2022? # Ukraina # Finland|Polen|Tyrkia # Angrepet kom 24. februar. Det ble den største krigen i Europa siden andre verdenskrig.
1 # Hva er en borgerkrig? # Krig mellom grupper i samme land # Krig mellom to naboland|En krig uten våpen|En krig der bare frivillige soldater er med # Eksempler er krigen i Syria fra 2011 og krigene i Jugoslavia i 1990-årene, der også naboland blandet seg inn.
1 # Hva kalles bølgen av demonstrasjoner i Nord-Afrika og Midtøsten i 2011? # Den arabiske våren # Praha-våren ~ Det var i Tsjekkoslovakia i 1968.|Afrika-året ~ Det var i 1960.|Den kalde krigen # Folk krevde frihet, arbeid og slutt på korrupsjon.
1 # Hva er en flyktning? # En som må forlate landet sitt på grunn av fare # En som flytter for å studere|En som reiser på en lang ferie|En som bytter jobb til et annet land # Flyktninger har rett til beskyttelse etter en FN-konvensjon fra 1951.
1 # Hvilke to nordiske land gikk inn i NATO etter 2022? # Finland og Sverige # Norge og Danmark ~ De var med fra starten i 1949.|Island og Norge|Sverige og Island # Finland ble med i 2023 og Sverige i 2024. Begge hadde vært alliansefrie lenge.
2 # Hvor startet Den arabiske våren? # Tunisia # Syria|Saudi-Arabia|Tyrkia # En ung grønnsakselger protesterte mot måten myndighetene behandlet ham på. Det ble starten på store demonstrasjoner.
2 # Hvilken grunn oppga USA for å invadere Irak i 2003? # Irak skulle ha masseødeleggelsesvåpen # Irak hadde angrepet Norge|Irak ville melde seg inn i NATO|Irak hadde bedt USA om å overta oljen # Slike våpen ble aldri funnet. Krigen er blitt sterkt kritisert, også fordi FNs sikkerhetsråd ikke hadde godkjent den.
2 # Hva skjedde med Jugoslavia i 1990-årene? # Landet ble delt i flere stater gjennom kriger # Landet slo seg sammen med Italia|Landet ble en del av Sovjetunionen|Landet gikk inn i Norden # Slovenia, Kroatia, Bosnia-Hercegovina, Serbia og flere er i dag egne land.
2 # Hva gjorde Russland med Krim-halvøya i 2014? # Annekterte den # Solgte den|Kjøpte den av Tyrkia|Ga den status som eget land i FN # De fleste land i verden regner fortsatt Krim som en del av Ukraina.
2 # Hva var viktige temaer i konflikten mellom Israel og palestinerne da Oslo-avtalen ble laget i 1993? # Land og grenser|Sikkerhet|Hvordan palestinerne skulle styre seg selv # Hvem som skulle ha oljen i Nordsjøen|Medlemskap i Nordisk råd # Avtalen skulle være et steg på veien til fred, men de vanskeligste spørsmålene ble utsatt, og de er ikke løst.
2 # Hva betyr globalisering? # At verden knyttes tettere sammen # At alle land får samme regjering|At land slutter å handle med hverandre|At jorda blir varmere # Klær, mat, musikk og nyheter går raskt over grensene. Det gjør også kriser og sykdom.
2 # Hvor er de fleste som er på flukt? # I sitt eget land # I Norge og Sverige|I USA|På skip i havet # Mange kommer seg aldri over en grense. De som gjør det, er oftest i et naboland.
3 # Hva er forskjellen på en utløsende og en bakenforliggende årsak? # Den ene setter i gang, den andre har bygd seg opp # Den ene er sann, den andre er oppdiktet|Den ene gjelder krig, den andre gjelder bare fred|Den ene skjer etter konflikten, den andre underveis # Uten misnøyen som hadde bygd seg opp, ville én hendelse sjelden ført til store opprør.
3 # Hvorfor fikk krigen i Ukraina følger for matprisene i andre verdensdeler? # Ukraina og Russland selger mye korn # All mat i verden lages i Ukraina|Soldatene spiste opp kornet i Afrika|Prisene på mat blir bestemt av FN # Da havnene ble stengt og kornet ikke kom fram, steg prisene. Det rammet land som importerer mye mat, for eksempel i Afrika og Midtøsten.
3 # Hvorfor er det omstridt å gripe inn militært i et annet land? # Det kan verne sivile, men også bryte landets rett til å styre seg selv # Det er alltid lovlig når et stort land mener det er riktig|Det koster aldri menneskeliv når målet er godt|Det finnes ingen regler for krig # Etter FN-pakten er bruk av makt bare lov i selvforsvar eller når Sikkerhetsrådet godkjenner det.
3 # Hvorfor er en våpenhvile ikke det samme som fred? # Uenigheten er fortsatt der # Våpenhvile gjelder bare om natten|Våpenhvile betyr at én part har vunnet|Fred kan bare avtales av FN # Kampene stanser, men partene må fortsatt bli enige om grenser, sikkerhet og styre. Uten det kan krigen starte igjen.
3 # Hvorfor ble det borgerkrig i Syria, men ikke i Tunisia? # Styret i Syria slo hardt ned og ble sittende # Folk i Syria ønsket ikke noen forandring|Tunisia hadde ingen hær|Syria hadde aldri hatt demonstrasjoner før # I Tunisia flyktet presidenten raskt. I Syria fikk styret støtte utenfra, og flere land blandet seg inn på ulike sider.
3 # Hvorfor søkte Finland og Sverige om medlemskap i NATO i 2022? # Russlands angrep endret synet på egen sikkerhet # USA krevde det for å handle med dem|Norge truet med å stenge grensen|EU bestemte at alle medlemsland måtte være med # Finland har en grense på over 1300 kilometer mot Russland. På noen måneder snudde folkemeningen i begge land.
4 # Hva viser figuren? # Flere er på flukt i eget land enn i andre land # Alle som er på flukt, kommer til Europa|Det er like mange i alle gruppene|De fleste på flukt har krysset en grense # Rundt 69 millioner var på flukt i sitt eget land, mot rundt 42 millioner flyktninger i andre land. # Sammenlign de to høyeste stolpene. # flukt
4 # Hva er mest påfallende med denne kilden? # Den nekter for angrepet, men sier at styrker går inn # Den innrømmer at landet har brutt folkeretten|Den er skrevet av en uavhengig journalist|Den forteller hva sivile har opplevd # Ordene er valgt for å få et angrep til å se ut som hjelp. Slikt språk har vært brukt i mange kriger. # Hvem har skrevet den, og hva vil de? # kr1
4 # Hvilken styrke har denne kilden? # Den viser hvordan angrepet opplevdes for en sivil # Den gir oversikt over hele krigen|Den forklarer hvorfor krigen startet|Den er kontrollert av begge parter # En personlig fortelling er verdifull, men kan ikke gi oversikt. Derfor trenger vi flere slags kilder. # Hvem forteller, og hva kan personen vite? # kr2
4 # Hvorfor er denne kilden mer til å stole på enn et innlegg fra en av partene? # Den bygger på flere kilder som kan sjekkes # Den er lengre enn de andre tekstene|Den sier at begge land har like mye skyld|Den er skrevet av en som har opplevd angrepet # Satellittbilder, mange vitner og svar fra begge sider gjør det vanskeligere å ta feil. Avisen tar likevel ikke stilling til alt. # Hva har avisen gjort før den skrev? # kr3
4 # Hvilken utvikling viser kartet? # Mange land i øst er blitt med i NATO etter 1990 # NATO er blitt mindre etter 1990|Bare land i sør ble med etter 1990|Alle land i Europa er med i NATO # Mange av landene hadde vært under sovjetisk kontroll og ville sikre seg. Russlands ledere har sett utvidelsen som en trussel. Uenighet om dette gir likevel ingen rett til å angripe et naboland. # Se på de grønne landene. Hvor ligger de? # nyenato
4 # Hvordan hang finanskrisen i 2008 sammen med globaliseringen? # Banker i mange land hadde lånt av hverandre # Bankene hadde aldri hatt kontakt med hverandre|Krisen rammet bare land uten internett|Krisen startet fordi alle land brukte samme valuta # Når verden er tett knyttet sammen, sprer også problemene seg fort. Det samme så vi med pandemien i 2020.
5 # Et land har stor arbeidsledighet, lite ytringsfrihet og en rik elite. Politiet arresterer en populær sanger, og tusenvis går ut i gatene. Hva er den UTLØSENDE årsaken? # Arrestasjonen av sangeren # Arbeidsledigheten|Mangelen på ytringsfrihet|Forskjellen på fattig og rik # De tre andre er bakenforliggende årsaker. De forklarer hvorfor så mange reagerte på akkurat denne arrestasjonen.
5 # Hvilket tiltak ville trolig best forebygget opprøret FØR det ble voldelig, i et land der folk mangler jobb og medvirkning? # Reelle valg og åpenhet om hvordan pengene brukes # Strengere straff for å klage|Stenging av internett|Flere soldater i gatene # Tiltakene i de andre svarene kan stanse en protest i dag, men gjør misnøyen større i morgen.
5 # Du leser at «alle» i et land støtter krigen. Hvilket spørsmål er viktigst å stille? # Kan folk der si imot uten å bli straffet? # Hvor mange innbyggere har landet?|Hvilket språk snakker de i landet?|Hvor lenge har krigen vart? # I et land uten ytringsfrihet sier målinger lite om hva folk egentlig mener.
5 # En elev med russisk bakgrunn blir hetset på grunn av krigen i Ukraina. Hva er mest riktig å si? # Enkeltpersoner har ikke ansvar for det en regjering gjør # Eleven må forklare krigen for klassen|Det er forståelig, siden alle fra et land mener det samme|Hetsen er greit så lenge den bare er med ord # Å gjøre et helt folk ansvarlig er en form for fordom. Si fra til en voksen hvis noen blir hetset.
5 # Hvilken formulering er mest nøytral i en nyhetstekst om en konflikt? # «Minst 40 ble drept i angrepet, ifølge sykehuset» # «De onde tok nok en gang livet av uskyldige»|«Heltene våre ga fienden det den fortjente»|«Endelig fikk de smake sin egen medisin» # Nøytralt språk forteller hva som har skjedd, og hvor opplysningen kommer fra. Da kan leseren vurdere selv.
5 # Mange trodde at handel mellom land ville gjøre krig umulig. Hva viser tiden etter 1990? # Handel kan dempe konflikt, men er ingen garanti # Handel fører alltid til krig|Land som handler, har aldri gått til krig|Handel har ikke økt siden 1990 # Russland og Europa handlet mye med gass før 2022. Avhengighet kan også brukes som pressmiddel.`,
  P: `1 # Finland og Sverige er medlemmer av NATO. # Finland og Sverige var med på å stifte NATO i 1949.
1 # Russland gikk til fullt angrep på Ukraina i 2022. # Ukraina gikk til fullt angrep på Russland i 2014.
2 # Den arabiske våren begynte i Tunisia. # Den arabiske våren begynte i Tyskland.
2 # Masseødeleggelsesvåpnene Irak ble anklaget for å ha, ble aldri funnet. # Soldatene fant store lagre av atomvåpen i Irak i 2003.
3 # De fleste flyktninger lever i et land nær det de flyktet fra. # De fleste flyktninger kommer til de rikeste landene i verden.
3 # En konflikt har vanligvis flere årsaker. # En konflikt har alltid bare én årsak.
3 # FN-pakten forbyr land å gå til angrep på hverandre. # FN-pakten lar store land angripe mindre naboland fritt.
4 # Virkningene av en krig kan merkes i land langt unna. # En krig får bare følger for de landene som er med i den.
4 # Sivile rammes hardt i de fleste kriger. # I moderne kriger er det bare soldater som blir rammet.
5 # Ledere og folk i et land kan ha ulike syn på en krig. # Alle i et land mener alltid det samme som lederne sine.`,
  R: `23 # Sett hendelsene i rekkefølge. # Sovjetunionen blir oppløst|USA blir rammet av terror 11. september|Den arabiske våren sprer seg|Russland annekterer Krim|Russland går til fullt angrep på Ukraina # 1991, 2001, 2011, 2014 og 2022.
34 # Sett det som skjedde i Syria, i rekkefølge. # Folk demonstrerer fredelig|Styret svarer med vold|Det blir borgerkrig, og andre land blander seg inn|Millioner av mennesker flykter|Styret faller etter over tretten år # Demonstrasjonene startet i 2011. Styret falt i desember 2024.
45 # Sett leddene i rekkefølge, fra krigen til matbordet. # Det blir krig i et land som selger mye korn|Skipene kommer ikke ut av havnene|Det blir mindre korn å kjøpe i verden|Prisen på brød stiger i land langt unna|Fattige familier får råd til mindre mat # Slik kan en krig ramme mennesker som bor tusenvis av kilometer unna.`,
  A: `123 # Koble hendelsen til riktig land eller område. # Den arabiske våren starter = Tunisia|Terrorangrepet i 2001 = USA|Invasjonen i 2003 = Irak|Annekteringen i 2014 = Krim|Krigen som sluttet i 1995 = Bosnia-Hercegovina
345 # Koble årsaken til virkningen. # Bankene i USA får store tap = Verdensøkonomien får problemer i 2008|Et virus sprer seg i 2020 = Skoler og grenser stenges|Russland angriper Ukraina = Finland og Sverige søker om å bli med i NATO|Jugoslavia går i oppløsning = Flere nye land i Europa|Styret i Syria slår ned protester = Borgerkrig og millioner på flukt`,
  Y: `12 # Etter 11. september 2001 gikk USA og allierte inn i [Afghanistan|Ukraina|Tunisia]. To år senere ble [Irak|Jugoslavia|Finland] invadert. # Også norske soldater var i Afghanistan, fram til 2021.
2 # Krim ble [annektert|solgt|frigjort] av Russland i 2014. Åtte år senere startet et [fullt angrep|handelssamarbeid|valg] på resten av Ukraina. # De fleste land godtar ikke annekteringen.
3 # Lang tids misnøye er en [bakenforliggende|utløsende|tilfeldig] årsak. Hendelsen som starter opprøret, er den [utløsende|bakenforliggende|tilfeldige] årsaken. # Du trenger begge for å forklare en konflikt godt.
45 # En stat har rett til å styre sitt eget område. Det kaller vi [suverenitet|korrupsjon|globalisering]. Når en hær tar over et annet lands område, er det [okkupasjon|avspenning|våpenhvile]. # Folkeretten har regler for begge deler.`,
  M: `34 # Trykk på setningene som nevner BAKENFORLIGGENDE årsaker til opprøret. Landet er oppdiktet. # *Halvparten av de unge hadde vært uten jobb i flere år.|Mandag ble en student arrestert på torget.|*Presidenten hadde styrt i tretti år uten frie valg.|Samme kveld samlet 10 000 mennesker seg.|*Familien til presidenten eide de største firmaene. # Arrestasjonen var den utløsende årsaken, og demonstrasjonen var virkningen.
5 # Trykk på setningene som IKKE hører hjemme i en nøytral nyhetstekst. # Angrepet skjedde klokken 04.30, ifølge begge lands myndigheter.|*De feige naboene våre angrep som vanlig i mørket.|To broer er ødelagt.|*Heldigvis vil vi snart lære dem en lekse.|Røde Kors sier at de har fått inn mat og vann. # Ord som «feige» og «heldigvis» tar side. Nøytral tekst holder seg til opplysninger med kilde.`,
  S: [
    { g: "2345", sp: "Er dette en bakenforliggende årsak, en utløsende hendelse eller en virkning av konflikt?", sp1: "Hva slags ledd er dette i en konflikt?", k: ["Bakenforliggende årsak", "Utløsende hendelse", "Virkning"], hint: "Var det der lenge før, startet det konflikten, eller kom det etterpå?", t: `0 # Stor ulikhet mellom rike og fattige over mange år # Slik misnøye bygger seg opp
0 # Gammel uenighet om hvor grensen skal gå # Uenigheten har ligget der lenge
0 # En gruppe har manglet rettigheter i flere tiår # Undertrykking skaper sinne over tid
0 # Vannet i elva har lenge vært for lite til begge landene # Kamp om ressurser kan bygge seg opp
1 # Presidenten blir skutt en mandag formiddag # Attentatet får konflikten til å bryte ut
1 # En populær leder blir arrestert natten før valget # Arrestasjonen setter protestene i gang
1 # Soldater krysser grensen i morgentimene # Angrepet starter krigen
2 # Flere hundre tusen flykter til nabolandet # Folk flykter på grunn av krigen
2 # Skoler og sykehus må bygges opp igjen # Ødeleggelsene kommer av kampene
2 # Barn mister flere år på skolen # Krigen får følger i mange år
2 # Partene undertegner en fredsavtale # Avtalen kommer etter kampene` },
    { g: "12", sp: "Skjedde dette før eller etter 1990?", sp1: "Før eller etter 1990?", k: ["Før 1990", "Etter 1990"], t: `0 # Berlinmuren faller # Det var i november 1989
0 # Cubakrisen # Det var i 1962
0 # NATO blir stiftet # Det var i 1949
0 # India blir selvstendig # Det var i 1947
0 # Koreakrigen # Den startet i 1950
1 # Terrorangrepet 11. september # Det var i 2001
1 # Den arabiske våren # Den spredte seg i 2011
1 # Sverige blir med i NATO # Det var i 2024
1 # Russland annekterer Krim # Det var i 2014
1 # Finanskrisen # Den startet i 2008
1 # Krigen i Bosnia # Den varte fra 1992 til 1995` }
  ],
  X: [["234", 1.5, landK([
    ["europa", "UA", "Trykk på landet Russland angrep i 2022.", "Ukraina grenser til Russland i øst og Polen i vest."],
    ["europa", ["FI", "SE"], "Trykk på de to landene som ble med i NATO i 2023 og 2024.", "Finland ble med i 2023 og Sverige i 2024."],
    ["europa", "BA", "Trykk på Bosnia-Hercegovina, der det var krig fra 1992 til 1995. Landet ligger mellom Kroatia og Serbia.", "Bosnia-Hercegovina var en del av Jugoslavia."],
    ["afrika", "TN", "Trykk på landet der Den arabiske våren startet. Det er et lite land ved Middelhavet, mellom Algerie og Libya.", "Tunisia er det nordligste landet i Afrika."],
    ["midtosten", "SY", "Trykk på Syria, som hadde borgerkrig fra 2011. Landet ligger sør for Tyrkia.", "Syria grenser blant annet til Tyrkia, Irak, Jordan og Libanon."],
    ["midtosten", "IQ", "Trykk på landet USA invaderte i 2003. Hovedstaden heter Bagdad.", "Irak ligger mellom Syria og Iran."],
    ["asia", "AF", "Trykk på Afghanistan. Norske soldater var der fra 2001 til 2021.", "Afghanistan ligger mellom Iran og Pakistan, og har ingen kyst."],
    ["europa", ["EE", "LV", "LT"], "Trykk på de tre baltiske landene, som ble med i NATO og EU i 2004.", "Fra nord til sør: Estland, Latvia og Litauen."]
  ])]],
  rask: `Terror i USA # 2001 # 1991|2011|2022
Russland annekterer Krim # 2014 # 2001|1989|2024
Fullt angrep på Ukraina # 2022 # 2014|2003|1991
Finanskrisen # 2008 # 1995|2020|1989
Pandemien starter # 2020 # 2008|2014|2003
Invasjonen av Irak # 2003 # 1993|2014|2020
Krig i ett og samme land # Borgerkrig # Verdenskrig|Handelskrig|Kald krig
Å ta et område med makt # Annektere # Forhandle|Eksportere|Importere
Kampene stanser # Våpenhvile # Invasjon|Offensiv|Annektering
Misbruk av makt for egen del # Korrupsjon # Demokrati|Diplomati|Handel
Den arabiske våren startet i # Tunisia # Irak|Tyrkia|Iran`
});

/* ============================== TERROR, FOLKEMORD OG FOREBYGGING (rolig og saklig: ingen detaljer om vold, ingen navn på gjerningspersoner, ikke rask) ============================== */
FIG.trinn = () => F.flyt(["«De» er annerledes enn «oss»", "«De» får skylden for problemene", "«De» er ikke ordentlige mennesker", "«De» mister rettigheter", "Vold blir organisert og unnskyldt"], { farger: ["graa", "oransje", "oransje", "rod", "rod"] });
FIG.radio = () => kilde("Radioen sa hver dag at naboene våre var farlige insekter. Først ristet vi på hodet. Etter noen måneder var det færre som ristet på hodet.", "intervju", "Fortelling bygd på vitner fra Rwanda, " + LAGET, "om 1994");
FIG.rose = () => kilde("Vi sto tett, med roser i hendene. Mange gråt, og ingen ropte. Jeg tenkte at dette var svaret vårt.", "dagbok", "Deltaker i et rosetog, " + LAGET, "juli 2011");
FIG.far = () => kilde("Sønnen min sluttet på fotball, sluttet å snakke med vennene sine og satt oppe om nettene på et nettforum. Da jeg spurte, sa han at jeg var lurt. Jeg ringte en jeg stolte på. Vi snakket med ham sammen, mange ganger. I dag trener han igjen.", "intervju", "Forelder, " + LAGET);
FIG.forum = () => F.kilde("Er du også lei av at ingen hører på deg? Her er det ekte folk som forstår. Ikke fortell familien om gruppen, de er hjernevasket.", { slag: "post", tittel: "Velkommen, bror", hvem: "Anonym, " + LAGET, adresse: "lukket gruppe" });
samf({
  id: "sf10-terror", navn: "Terror, folkemord og forebygging", ikon: "🕯️", om: "Hva som kan føre til ekstreme handlinger, hva de fører til, og hvordan de kan hindres.",
  forklar: () => [
    { t: "Dette er et alvorlig tema. Vi lærer om det for å kunne kjenne igjen faresignaler og hindre at det skjer igjen. Blir det tungt, ta en pause og snakk med en trygg voksen eller helsesykepleier. Du kan også ringe **Alarmtelefonen 116 111**, hele døgnet." },
    { t: "**Terror** er vold eller trusler mot sivile for å skape frykt og presse fram et politisk, religiøst eller ideologisk mål. **Folkemord** er handlinger som har til hensikt å utrydde en folkegruppe, helt eller delvis. FN forbød folkemord i 1948, etter holocaust.", f: spalter([["Terror", "oransje", ["Vil skape frykt hos mange", "Ofte små grupper eller enkeltpersoner", "Vil presse fram et mål"]], ["Folkemord", "rod", ["Vil utrydde en folkegruppe", "Krever organisering, ofte av en stat", "Forbudt i folkeretten siden 1948"]]]) },
    { t: "**Folkemord har skjedd også etter holocaust.** I Rwanda i 1994 ble rundt 800 000 mennesker drept på hundre dager, de fleste av dem tutsier. I Srebrenica i Bosnia ble over 8000 bosniakiske gutter og menn drept i juli 1995. Internasjonale domstoler har dømt ansvarlige for begge folkemordene.", f: F.tidslinje([[1915, "Armenerne", "graa"], [1945, "Holocaust slutter", "graa"], [1994, "Rwanda", "rod"], [1995, "Srebrenica", "oransje"]]) },
    { t: "**22. juli 2011** ble 77 mennesker drept i regjeringskvartalet i Oslo og på Utøya. Mange av dem var ungdommer på sommerleir. Gjerningsmannen var høyreekstrem. Hundretusener samlet seg med roser og svarte med samhold, åpenhet og demokrati. Han ble dømt i en vanlig norsk rettssal.", f: FIG.rose() },
    { t: "**Hvordan kan det gå så langt?** Ingen blir født ekstrem. **Radikalisering** er en prosess der noen gradvis begynner å godta vold for en sak. Hat mot grupper vokser også i steg. Hvert steg kan stanses.", f: FIG.trinn() },
    { t: "**Hva hjelper?** At folk hører til et sted. At noen sier imot når grupper blir gjort til mindre verdt. At vi tenker kritisk om det vi leser. Og at noen tar kontakt når de blir bekymret. Ekstreme meninger er ikke straffbare i seg selv, men trusler, hatefulle ytringer og vold er det.", f: F.flyt(["Noen merker en endring", "De spør, lytter og holder kontakten", "De sier fra til en voksen, skolen eller politiet", "Personen får hjelp til å finne en annen vei"], { farger: ["oransje", "bla", "lilla", "gronn"] }) }
  ],
  H: `1915 # Armenerne # det begynte massedrap på armenere i Det osmanske riket
1948 # FN-konvensjonen # FN vedtok konvensjonen mot folkemord
1994 # Rwanda # folkemordet i Rwanda skjedde
1995 # Srebrenica # folkemordet i Srebrenica i Bosnia skjedde
2001 # Terror i USA # terrorister angrep New York og Washington
2002 # Domstolen i Haag # Den internasjonale straffedomstolen begynte arbeidet sitt
2011 # 22. juli # terrorangrepet i Oslo og på Utøya skjedde
2012 # Dommen etter 22. juli # gjerningsmannen etter 22. juli ble dømt i Oslo`,
  B: `1 # terror # vold mot sivile for å skape frykt og nå et politisk eller religiøst mål # terrorisme|terroren
1 # folkemord # handlinger som har til hensikt å utrydde en folkegruppe helt eller delvis # folkemordet
2 # ekstremisme # å godta vold for å nå politiske, religiøse eller ideologiske mål # ekstremismen
2 # radikalisering # en prosess der noen gradvis begynner å godta vold for en sak # radikaliseringen
2 # syndebukk # en person eller gruppe som får skylden for noe den ikke har skyld i # syndebukker|syndebukken
3 # konspirasjonsteori # en påstand om at noen få styrer hendelser i skjul, uten gode bevis # konspirasjonsteorier|konspirasjonsteorien
3 # avhumanisering # å omtale mennesker som om de ikke er mennesker # dehumanisering|umenneskeliggjøring
3 # rettsstat # en stat der alle, også de som styrer, må følge loven # rettsstaten
4 # forebygging # å hindre at noe skadelig skjer, ved å gjøre noe tidlig # forebygge|forebyggingen
4 # utenforskap # å mangle tilhørighet og føle at man ikke er en del av fellesskapet # utenforskapet
4 # folkerett # regler som gjelder mellom stater, og som også verner mennesker # folkeretten|internasjonal rett`,
  Q: `1 # Hva er målet med terror? # Å skape frykt for å nå et mål # Å hjelpe folk som er rammet av krig|Å vinne et valg med gode argumenter|Å tjene penger på handel # Terror rammer noen få direkte, men skal skremme mange. Derfor er det et svar i seg selv å fortsette å leve åpent.
1 # Hva mener FN med folkemord? # Å ville utrydde en folkegruppe helt eller delvis # Å vinne en krig mot et annet land|Å flytte en grense mellom to land|Å bryte en handelsavtale # Konvensjonen fra 1948 gjelder nasjonale, etniske og religiøse grupper.
1 # Hva skjedde i Norge 22. juli 2011? # Et terrorangrep i Oslo og på Utøya # Et stortingsvalg|En stor oljeulykke i Nordsjøen|Oppløsningen av unionen med Sverige # 77 mennesker ble drept. Mange av dem var unge som var med i politikken.
1 # Hvordan svarte mange i Norge på angrepet 22. juli? # De samlet seg med roser # De stengte grensene for alltid|De avskaffet valgene|De forbød unge å være med i politikken # Rosetogene viste sorg og samhold. Mange sa at svaret måtte være mer åpenhet og mer demokrati.
1 # I hvilket afrikansk land skjedde det et folkemord i 1994? # Rwanda # Ghana|Marokko|Botswana # Rundt 800 000 mennesker ble drept på hundre dager, de fleste av dem tutsier.
1 # Hvem kan du snakke med hvis dette temaet blir tungt? # En trygg voksen eller Alarmtelefonen 116 111 # Ingen, for slikt bør man holde for seg selv|Bare folk som har opplevd terror selv|Bare en politiker # Det er vanlig å reagere på alvorlige hendelser. Å snakke om det hjelper.
2 # Hva kjennetegnet tankegangen bak angrepet 22. juli? # Hat mot muslimer og mot et samfunn med mangfold # Kamp for høyere lønn i industrien|Ønske om å bli med i EU|Misnøye med veier og jernbane # Tankegangen kalles høyreekstremisme. Den bygger på konspirasjonsteorier om at noen vil «ødelegge» landet.
2 # Hva skjedde i Srebrenica i 1995? # Over 8000 bosniakiske gutter og menn ble drept # Partene undertegnet en fredsavtale og reiste hjem|Byen ble hovedstad i et nytt land|FN stanset alle angrep i tide # Byen skulle være et trygt område under vern av FN. FNs domstol har slått fast at det var folkemord.
2 # Hva er Den internasjonale straffedomstolen i Haag? # En domstol som kan dømme enkeltpersoner for de verste forbrytelsene # En norsk domstol som behandler skattesaker|Et fengsel for soldater som har rømt fra hæren|En komité som deler ut fredsprisen # Domstolen startet i 2002. Den kan dømme for folkemord, krigsforbrytelser og forbrytelser mot menneskeheten.
2 # Hvilken rolle spilte noen radiokanaler i Rwanda? # De spredte hat og oppfordret til vold # De varslet FN så folkemordet ble stanset|De fortalte folk hvor de kunne få hjelp|De oppfordret alle til å holde sammen # Ord kan gjøre vold mulig. Flere som sto bak sendingene, ble senere dømt.
2 # Hva betyr radikalisering? # At noen gradvis begynner å godta vold for en sak # At noen melder seg inn i et politisk parti|At noen blir mer interessert i nyheter|At noen er uenig med foreldrene sine # Å ha sterke meninger er ikke det samme. Det er godkjenningen av vold som er faresignalet.
2 # Er det forbudt å ha ekstreme meninger i Norge? # Nei, men trusler og hatefulle ytringer er straffbart # Ja, alle meninger må godkjennes av staten|Ja, men bare for dem under 18 år|Nei, og derfor er også trusler lov # Ytringsfriheten er vid. Grensen går når andre blir truet, hetset eller skadet.
2 # Hvem har ansvaret for et terrorangrep? # De som planlegger og utfører det # Folk som har samme religion som gjerningspersonen|De som ble rammet|Alle som er født i samme land # Å gi en hel gruppe skylden er urettferdig. Det er også nettopp slik tenkning som gir næring til mer hat.
3 # Hvorfor er det viktig at terrorister blir dømt i en vanlig rettssal? # Det viser at loven gjelder, også når noe er grusomt # Det gjør at saken blir glemt raskere|Det gjør at alle blir enige om hva som er riktig|Det er billigere enn alle andre måter # En rettsstat gir alle en rettferdig prosess. Da er det loven som svarer, ikke hevnen.
3 # Hva er en syndebukk? # En gruppe som urettferdig får skylden # En person som tilstår noe galt|En leder som tar ansvar for feilene sine|En som varsler om en fare # Når tidene er dårlige, kan det være fristende å gi noen skylden. Det har skjedd mange ganger i historien.
3 # Hvorfor kan ekstreme grupper virke tiltrekkende på noen? # De tilbyr tilhørighet og enkle svar # De har alltid de beste argumentene|De er åpne for alle slags meninger|De krever ingenting av medlemmene # Den som føler seg utenfor, kan bli sårbar. Derfor er det god forebygging å ta med flere i fellesskapet.
3 # Hvorfor grep ikke verden raskere inn i Rwanda? # Andre land ville ikke ta risikoen og nølte # Ingen utenfor landet fikk vite noe før året etter|Rwanda var medlem av NATO|FN hadde ikke soldater i landet # FN hadde en liten styrke der, men den ble gjort mindre i stedet for større. FN har siden kalt det en stor svikt.
3 # Hvorfor er konspirasjonsteorier farlige når de handler om en gruppe mennesker? # De gjør gruppen til fiende uten bevis # De er alltid ulovlige å lese|De gjør at folk blir mer kritiske til kilder|De handler alltid om ting som skjedde for lenge siden # Flere terrorister har begrunnet angrep med slike teorier. De er laget slik at all motstand ser ut som et «bevis».
3 # Hva er forskjellen på å være kritisk til en religion og å hate dem som tror? # Kritikk gjelder ideer, hat rammer mennesker # Det er ingen forskjell|Kritikk er forbudt, hat er lov|Kritikk kan bare komme fra dem som tror # I et demokrati må ideer tåle kritikk. Men ingen skal hetses eller trues for den de er.
4 # Se på figuren. Hvor er det lettest å snu utviklingen? # Tidlig, når språket begynner å dele folk i «oss» og «dem» # Når volden alt er organisert|Når gruppen har mistet rettighetene sine|Det er like vanskelig hele veien # Jo lenger det går, jo farligere blir det å si imot. Derfor betyr små protester mye i starten. # Når er det minst farlig å si imot? # trinn
4 # Hva viser kilden om hvordan propaganda virker? # Gjentakelse kan gjøre det utenkelige vanlig # Folk tror på alt første gang de hører det|Radio virker bare på dem som er alene|Propaganda virker bare hvis den er sann # Personen forteller at stadig færre reagerte. Avhumanisering virker sakte. # Hva endret seg fra først til etter noen måneder? # radio
4 # Hva gjorde faren eller moren som trolig hjalp mest? # Holdt kontakten og fikk hjelp av en annen voksen # Kastet sønnen ut av huset med en gang|Lot som ingenting til han ble eldre|Skrev om sønnen på et nettforum # Mange som har forlatt ekstreme miljøer, forteller at det var én person som ikke ga dem opp. # Hva skjedde etter telefonsamtalen? # far
4 # Hvilket faresignal er tydeligst i innlegget? # Det ber deg om å skjule gruppen for familien # Det bruker ordet «velkommen»|Det er skrevet på norsk|Det er kortere enn tre setninger # Å isolere noen fra dem som bryr seg, er en vanlig måte å få makt over dem på. Gode fellesskap tåler at andre vet om dem. # Hva vil avsenderen at du IKKE skal gjøre? # forum
4 # Hva mener personen trolig med «dette var svaret vårt»? # At samhold er sterkere enn hat # At saken var ferdig og kunne glemmes|At de var enige om hvem de skulle hevne seg på|At det var riktig å være stille om det # Målet med terror er å splitte og skremme. Å samles er å si nei til det. # Hva gjorde folk, og hva lot de være å gjøre? # rose
4 # Tyrkia er uenig i at drapene på armenere fra 1915 skal kalles folkemord, mens mange land og de fleste forskere bruker ordet. Hvorfor er ordet så viktig? # Det handler om ansvar og anerkjennelse av ofrene # Det avgjør hvem som vant første verdenskrig|Det avgjør hvilket språk armenere snakker|Det er bare et spørsmål om rettskrivning # For etterkommerne betyr det mye at uretten blir kalt ved navn. Stater kan også være redde for krav om oppgjør.
5 # En klassekamerat har begynt å snakke om at «noen må straffes», og deler hatefulle videoer. Hva er klokest? # Vise at du bryr deg, og snakke med en voksen # Fryse ham ut av vennegjengen|Dele videoene videre så alle ser dem|Holde det for deg selv for ikke å sladre # Å fortelle det til en voksen er omsorg, ikke sladring. Du skal ikke ha ansvaret alene. Skolen, SLT-koordinatoren i kommunen og politiet kan hjelpe.
5 # Etter et angrep får en hel folkegruppe skylden i kommentarfeltene. Hva er mest alvorlig med det? # Det gjentar tankegangen som ligger bak slikt hat # Det gjør kommentarfeltet uoversiktlig|Det gir avisen for mange lesere|Det gjør at angrepet blir glemt # Enkeltpersoner har ansvar for det de gjør. Å gi en gruppe skylden skaper nye skillelinjer, som er det terrorister ønsker.
5 # Hvilket tiltak virker på BAKENFORLIGGENDE årsaker til ekstremisme? # Å hjelpe unge som faller utenfor skole og jobb # Å sette opp sperringer foran bygninger|Å øke straffen etter et angrep|Å ha flere vakter på konserter # Sperringer og vakter kan hindre et angrep. Tilhørighet og muligheter kan hindre at noen vil angripe.
5 # Et diktatur kaller alle som kritiserer lederen, for terrorister. Hva er problemet? # Ordet blir brukt for å stanse lovlig kritikk # Ordet blir oversatt feil til andre språk|Diktatorer har ikke lov til å bruke ordet terror|Kritikk av en leder er alltid en form for vold # Fredelig kritikk er ikke terror. Derfor må vi se på hva folk faktisk gjør, og ikke bare på merkelappen.
5 # Noen vil overvåke alle meldinger folk sender, for å stanse terror. Hvilken avveining er viktigst? # Trygghet mot retten til privatliv # Fart mot pris|Gammel mot ny teknologi|Skriftlige mot muntlige meldinger # Begge deler er verdifulle. Et åpent samfunn må finne tiltak som verner folk uten å ta friheten fra dem.
5 # Hvorfor er det riktig å huske ofrene mer enn gjerningspersonen? # Vi hedrer dem og gir ikke gjerningspersonen oppmerksomhet # Det er forbudt å vite hvem som har gjort noe|Vi slipper å lære noe av det som skjedde|Det gjør at saken går raskere i retten # Mange terrorister ønsker å bli berømte. Ofrene var mennesker med navn, venner og planer.`,
  P: `1 # Terror skal skape frykt hos mange. # Terror er et annet ord for all slags krig mellom land.
1 # Folkemord er forbudt etter en FN-konvensjon fra 1948. # Folkemord er tillatt hvis en stat har vedtatt det i en lov.
2 # Mange som ble rammet på Utøya, var ungdommer på sommerleir. # Angrepet på Utøya rammet et tomt område.
2 # Folkemordet i Rwanda skjedde i 1994. # Folkemordet i Rwanda skjedde i 1814.
2 # Bare den som gjør en ond handling, har skylden for den. # Alle med samme tro har skylden for det én person gjør.
3 # Hat mot grupper vokser ofte gradvis. # Hat mot grupper oppstår alltid over natten.
3 # Mennesker kan komme seg ut av ekstreme miljøer. # Den som har hatt ekstreme meninger, kan aldri endre seg.
3 # Uenighet og sterke meninger er lov i et demokrati. # Sterke meninger er det samme som ekstremisme.
4 # Folkemord er planlagt og organisert. # Folkemord skjer ved en tilfeldighet uten at noen har ansvar.
4 # Ledere er blitt dømt for folkemord etter 1990. # Ingen har noen gang blitt dømt for folkemord.
5 # Et åpent demokrati kan aldri gjøre seg helt trygt, men kan forebygge mye. # Et demokrati kan bare vinne over terror ved å avskaffe rettighetene.`,
  R: `23 # Sett stegene i rekkefølge, slik hat mot en gruppe ofte vokser. # Gruppen blir omtalt som annerledes|Gruppen får skylden for problemer|Gruppen mister rettigheter|Volden blir organisert # Hvert steg gjør det neste lettere. Derfor hjelper det å reagere tidlig.
34 # Sett hendelsene i rekkefølge. # Holocaust tar slutt|FN forbyr folkemord|Folkemordet i Rwanda|Den internasjonale straffedomstolen starter|Terrorangrepet 22. juli i Norge # 1945, 1948, 1994, 2002 og 2011.
45 # Du er bekymret for en venn som deler stadig mer hatefulle ting. Sett stegene i en klok rekkefølge. # Legge merke til at noe har endret seg|Spørre hvordan det går, og lytte|Fortelle en voksen du stoler på om bekymringen|La de voksne ta kontakt med dem som kan hjelpe # Du kan være en god venn, men ansvaret skal ligge hos de voksne. Er noen i fare, ringer du politiet på 112 med en gang.`,
  A: `123 # Koble hendelsen til stedet. # Folkemordet i 1994 = Rwanda|Folkemordet i juli 1995 = Srebrenica|Terrorangrepet 22. juli 2011 = Oslo og Utøya|Terrorangrepet 11. september 2001 = New York og Washington|Domstolen for folkemord og krigsforbrytelser = Haag
345 # Koble tiltaket til det det kan bety. # Lære kildekritikk = Lettere å avsløre konspirasjonsteorier|Ta med flere i fellesskapet = Færre søker seg til ekstreme miljøer|Si imot når grupper blir hetset = Hat blir ikke sett på som vanlig|Dømme de ansvarlige = Viser at ingen står over loven|Minnesteder og minnedager = Ofrene blir ikke glemt`,
  Y: `12 # Vold mot sivile for å skape frykt kalles [terror|folkerett|valgkamp]. Et forsøk på å utrydde en folkegruppe kalles [folkemord|blokade|streik]. # Begge deler er forbudt og kan straffes.
2 # 22. juli 2011 ble Oslo og [Utøya|Svalbard|Lillehammer] rammet av terror. Mange svarte med å samles i [rosetog|streik|hemmelighet]. # Hundretusener deltok over hele landet.
3 # Når noen gradvis begynner å godta vold for en sak, kaller vi det [radikalisering|integrering|avspenning]. En gruppe som urettferdig får skylden, blir en [syndebukk|majoritet|vitnegruppe]. # Å kjenne igjen dette er en del av forebyggingen.
45 # I en [rettsstat|allianse|koloni] får også den som har gjort noe grusomt, en rettferdig [rettssak|belønning|hevn]. Slik viser samfunnet at [loven|makten|sinnet] gjelder for alle. # Det gjelder også når det er vanskelig.`,
  M: `34 # Trykk på setningene som er faresignaler. Teksten er laget for oppgaven. # Jeg er uenig i det kommunen har bestemt.|*De menneskene er som rotter, og de fortjener ingenting.|Skatten burde vært lavere, synes jeg.|*Snart er det på tide å gjøre noe med dem en gang for alle.|Jeg gleder meg til valget. # Uenighet er en del av demokratiet. Å gjøre mennesker til dyr eller hinte om vold er noe helt annet, og bør meldes fra om.`,
  S: [
    { g: "2345", sp: "Kan dette øke faren for ekstremisme, eller verner det mot den?", sp1: "Øker dette faren, eller verner det?", k: ["Kan øke faren", "Verner"], hint: "Blir folk mer knyttet til andre, eller mer alene og sinte?", t: `0 # Å stå utenfor skole, jobb og venner over lang tid # Utenforskap kan gjøre noen sårbare
0 # Et lukket nettforum der ingen sier imot # Da får hatet stå uten motstand
0 # Politikere som kaller en gruppe for skadedyr # Avhumanisering senker terskelen for vold
0 # Konspirasjonsteorier om at en gruppe styrer verden # De skaper fiendebilder uten bevis
0 # Å bli møtt med hets på grunn av tro eller hudfarge # Diskriminering kan skape sinne og avstand
0 # At alle tier når noen deler hat # Taushet kan bli tolket som støtte
1 # Voksne som spør og lytter # Kontakt gjør det lettere å snu
1 # Et idrettslag der alle får være med # Tilhørighet verner
1 # Undervisning i kildekritikk # Da er det lettere å gjennomskue propaganda
1 # Venner med ulik bakgrunn # Man tror mindre på fordommer om folk man kjenner
1 # Aviser som kan kritisere makten # Åpenhet gir folk en fredelig vei til endring
1 # Hjelp til dem som vil ut av et ekstremt miljø # Det skal være mulig å begynne på nytt` },
    { g: "345", sp: "Er dette en ytring som er lov, eller noe som kan være straffbart?", sp1: "Lov eller straffbart?", k: ["Lov i Norge", "Kan være straffbart"], hint: "Blir noen truet, hetset for den de er, eller oppfordret til vold?", t: `0 # «Jeg synes statsministeren gjør en dårlig jobb.» # Kritikk av makthavere er kjernen i ytringsfriheten
0 # «Jeg er imot at kommunen bygger flere hytter.» # Dette er en vanlig politisk mening
0 # «Jeg tror ikke på noen gud.» # Alle har rett til å tro eller ikke tro
0 # «Skattene er for høye, og regjeringen bør gå av.» # Slike krav er en del av demokratiet
0 # «Jeg er uenig med det religiøse lederen sier.» # Religioner og ledere må tåle kritikk
1 # «Vi vet hvor du bor, så pass deg.» # Dette kan være en trussel
1 # Å oppfordre andre til å angripe en moské eller synagoge # Å oppfordre til vold er straffbart
1 # Å skrive offentlig at folk med en bestemt hudfarge er dyr # Hatefulle ytringer kan straffes
1 # Å planlegge et angrep sammen med andre # Planlegging av terror er straffbart i seg selv
1 # Å samle penger til en terrorgruppe # Det er forbudt å støtte terrorgrupper økonomisk` }
  ],
  X: [["234", 1, landK([
    ["afrika", "RW", "Trykk på Rwanda. Det er et lite land i Øst-Afrika, mellom Tanzania og Kongo (Kinshasa).", "I dag er forsoning en viktig del av undervisningen i Rwanda.", { rundt: ["RW", "UG", "TZ"] }],
    ["europa", "BA", "Trykk på landet der Srebrenica ligger. Det ligger mellom Kroatia og Serbia.", "Srebrenica ligger øst i Bosnia-Hercegovina."],
    ["europa", "NL", "Trykk på landet der Den internasjonale straffedomstolen holder til. Byen heter Haag.", "Haag ligger i Nederland. Der ligger også FNs internasjonale domstol, som avgjør saker mellom stater."],
    ["midtosten", "TR", "Trykk på landet som i dag dekker det meste av området der armenerne ble forfulgt fra 1915.", "Det osmanske riket gikk i oppløsning etter første verdenskrig. Tyrkia ble en egen stat i 1923."]
  ])]]
});

/* ============================== URFOLK: RETTIGHETER OG OPPGJØR ============================== */
FIG.sapmi = () => F.kart("europa", { utsnitt: [57.5, 4, 71.5, 41], farg: { NO: "bla", SE: "gul", FI: "turkis", RU: "gronn" }, navn: ["NO", "SE", "FI"], tekst: [["Sápmi", 67.8, 20, "rod", 20], ["Russland", 63.2, 36.2, "ink", 13]], punkt: [["Karasjok", 69.47, 25.51, "gul", "h"]], maks: 380, alt: "Kart over Norge, Sverige, Finland og den vestlige delen av Russland. Sápmi er skrevet over den nordlige delen." });
FIG.fosen = () => kilde("Utbyggingen gjør det vanskelig å drive med rein i dette området. Dermed kan ikke familiene utøve kulturen sin slik avtalen verner. Tillatelsen til å bygge er derfor ugyldig.", "Fra en dom", "Forenklet gjengivelse av dommen fra Høyesterett, " + LAGET, "oktober 2021");
FIG.internat = () => kilde("Første skoledag forsto jeg ikke et ord. Læreren snakket bare norsk, og vi fikk ikke bruke samisk, heller ikke i friminuttene. Da jeg kom hjem til jul, svarte jeg bestemor på norsk.", "intervju", "Fortelling bygd på det mange har opplevd, " + LAGET, "om 1950-årene");
FIG.vind1 = () => kilde("Verden trenger strøm uten utslipp. Her blåser det godt, og kommunen får inntekter til skole og eldreomsorg.", "avis", "Vindkraftselskap, " + LAGET);
FIG.vind2 = () => kilde("Reinen holder seg unna turbinene. Mister vi vinterbeitet, mister vi levebrødet og språket som følger med arbeidet.", "avis", "Reindriftsutøver, " + LAGET);
FIG.veien = () => F.flyt(["Alta-saken: protester mot kraftutbygging", "Et utvalg ser på samenes rettigheter", "Vern i Grunnloven i 1988", "Sametinget åpner i 1989"], { farger: ["rod", "oransje", "bla", "gronn"] });
samf({
  id: "sf10-urfolk", navn: "Urfolks rettigheter", ikon: "🪶", om: "Samenes kamp og andre urfolk, avtalene som gir vern, og veien fra urett til forsoning.",
  forklar: () => [
    { t: "**Urfolk** er folk som levde i et område før dagens stater og grenser ble til, og som har egen kultur, eget språk og egne samfunn. Det finnes over 400 millioner i rundt 90 land. Samene er urfolk i Norge, Sverige og Finland (blå på kartet) og i Russland.", f: FIG.sapmi() },
    { t: "**Uretten:** Mange stater ville at urfolk skulle bli lik flertallet. I Norge heter det **fornorsking**. Samiske og kvenske barn måtte snakke norsk på skolen, og mange bodde på internat. I Canada og Australia ble barn tatt fra familiene sine. Mange mistet språk, stolthet og tilhørighet." },
    { t: "**Vendepunktet i Norge:** Rundt 1980 skulle elva mellom Alta og Kautokeino bygges ut til kraft. Samer og miljøvernere protesterte, og noen sultestreiket foran Stortinget. Demningen ble bygd, men saken førte til at samenes rettigheter ble tatt på alvor.", f: FIG.veien() },
    { t: "**Internasjonale avtaler** binder norsk politikk. **ILO-konvensjon 169** sier at urfolk skal bli rådspurt i saker som gjelder dem, og ha rett til å bruke landområdene sine. Norge godkjente den i 1990, som det første landet. En FN-avtale om politiske rettigheter gir minoriteter rett til å utøve kulturen sin.", f: spalter([["ILO 169", "bla", ["Rett til å bli rådspurt", "Rett til land og ressurser", "Rett til språk og skole"]], ["FNs erklæring, 2007", "lilla", ["Rett til selvbestemmelse", "Ikke juridisk bindende, men viktig"]]]) },
    { t: "**Rettighetene brukes i dag.** I 2021 sa Høyesterett at tillatelsen til vindkraft på Fosen var ugyldig, fordi den krenket reindriftssamenes rett til å utøve kulturen sin. Partene ble senere enige om avtaler.", f: FIG.fosen() },
    { t: "**Oppgjøret:** En sannhets- og forsoningskommisjon la fram rapporten sin i 2023. Året etter beklaget Stortinget fornorskingen av samer, kvener, norskfinner og skogfinner. **Pass på:** Kvener/norskfinner, jøder, rom, romanifolket/taterne og skogfinner er *nasjonale minoriteter*. De har egne rettigheter, men er ikke urfolk etter ILO-konvensjonen." }
  ],
  H: `1979 # Alta-aksjonen # samer og miljøvernere protesterte mot kraftutbygging i Alta
1988 # Vern i Grunnloven # samisk språk og kultur fikk vern i Grunnloven
1989 # Sametinget # Sametinget i Norge ble åpnet
1990 # ILO 169 godkjennes # Norge godkjente konvensjonen om urfolks rettigheter
1997 # Kongen beklager # kong Harald beklaget uretten mot det samiske folk
2005 # Finnmarksloven # rettigheter til land i Finnmark ble regulert i en egen lov
2007 # FN-erklæringen # FN vedtok en erklæring om urfolks rettigheter
2021 # Fosen-dommen # Høyesterett sa at vindkraft-tillatelsen på Fosen var ugyldig
2023 # Sannhetsrapporten # sannhets- og forsoningskommisjonen la fram rapporten sin
2024 # Stortinget beklager # Stortinget beklaget fornorskingspolitikken`,
  B: `1 # urfolk # folk som levde i et område før dagens stater ble til, med egen kultur og eget språk # urfolket
1 # Sápmi # området der samene tradisjonelt har levd, på tvers av fire land # Sapmi
1 # fornorsking # politikken som skulle få samer og andre til å gi opp språket sitt og bli norske # fornorskningen|fornorskning|fornorskingen
2 # Sametinget # den folkevalgte forsamlingen for samene i Norge # =
2 # nasjonal minoritet # en gruppe med lang tilknytning til Norge og egen kultur, som ikke er urfolk # nasjonale minoriteter
2 # reindrift # å leve av å holde rein og flytte med den mellom beiteområder # reindriften
3 # konsultasjon # at myndighetene skal rådføre seg med dem saken gjelder, før de bestemmer # konsultasjoner|konsultasjonsplikt
3 # forsoning # å bygge opp tillit igjen etter en urett # forsoningen
3 # internatskole # en skole der elevene også bor, langt fra familien # internatskoler|internat
4 # konvensjon # en bindende avtale mellom stater # konvensjoner|konvensjonen
4 # assimilering # at en minoritet presses til å bli lik majoriteten # assimilasjon|assimileringen`,
  Q: `1 # Hvem er urfolk i Norge? # Samene # Kvenene ~ Kvener er en nasjonal minoritet, ikke urfolk etter ILO-konvensjonen.|Vikingene|Skogfinnene ~ Skogfinner er en nasjonal minoritet. # Samene levde i Sápmi lenge før landegrensene ble trukket.
1 # Hvor ligger Sametinget i Norge? # Karasjok # Oslo|Bergen|Tromsø # Sametinget ble åpnet i 1989. Samer i Norge velger representanter hvert fjerde år.
1 # Hva heter området der samene tradisjonelt har levd? # Sápmi # Svalbard|Østlandet|Skandia # Sápmi går over Norge, Sverige, Finland og Russland.
1 # Hva var fornorsking? # En politikk der samer og andre skulle bli norske # Et kurs for turister som vil lære norsk|En regel om at alle varer måtte lages i Norge|En lov som ga samisk språk mer plass # Politikken varte i rundt hundre år, og rammet også kvener, norskfinner og andre grupper.
1 # Hva het saken om kraftutbygging som vekket kampen for samenes rettigheter rundt 1980? # Alta-saken # Fosen-saken ~ Den gjaldt vindkraft og ble avgjort i 2021.|EU-saken|Mardøla-saken ~ Den var i 1970, og gjaldt en foss i Romsdal. # Demonstranter fra hele landet lenket seg fast ved anleggsveien.
1 # Hva gjorde Stortinget i 2024 på grunn av fornorskingen? # Det beklaget uretten # Det la ned Sametinget|Det innførte politikken på nytt|Det flyttet Sametinget til Oslo # Stortinget ba om unnskyldning til samer, kvener, norskfinner og skogfinner.
2 # Hva handler ILO-konvensjon 169 om? # Rettighetene til urfolk # Handel med fisk og olje|Klima og utslipp|Regler for krig # Norge var det første landet som godkjente den, i 1990.
2 # Hva kom Høyesterett fram til i Fosen-saken? # Tillatelsen til vindkraft krenket reindriftssamenes rettigheter # Vindkraft på land er forbudt i hele Norge etter Grunnloven|Reindrift er forbudt på Fosen|Samene måtte betale for vindturbinene # Dommen kom i oktober 2021. Den bygger på en FN-konvensjon som Norge har gjort til norsk lov.
2 # Hvilke fire land går Sápmi over? # Norge, Sverige, Finland og Russland # Norge, Danmark, Island og Sverige|Finland, Estland, Latvia og Russland|Norge, Skottland, Island og Grønland # Grensene ble trukket gjennom området samene alt brukte.
2 # Hva heter urfolket på New Zealand? # Maorier # Inuitter ~ Inuitter lever blant annet på Grønland og i Canada.|Ainuer ~ Ainuer er urfolk i Japan.|Samer # Språket te reo maori er offisielt språk på New Zealand.
2 # Hvor lever inuitter? # I Arktis, blant annet på Grønland og i Canada # I Amazonas, blant annet i Brasil og Peru|I ørkenområder i Australia|Bare i Norge og Sverige # Grønland har hatt selvstyre siden 2009, og grønlandsk er det offisielle språket.
2 # Hva sa kong Harald i åpningen av Sametinget i 1997? # Han beklaget uretten mot det samiske folk # Han ba samene om å slutte med reindrift|Han forbød bruk av samisk i tinget|Han åpnet kraftverket i Alta # Kongen snakket på vegne av den norske stat. Det var første gang staten beklaget så tydelig.
2 # Hvilken av disse gruppene er en nasjonal minoritet i Norge? # Kvener/norskfinner # Svenske arbeidstakere|Samer ~ Samene er urfolk, og har egne rettigheter som det.|Dansker # De andre nasjonale minoritetene er jøder, rom, romanifolket/taterne og skogfinner.
3 # Hvorfor skal myndighetene rådføre seg med Sametinget? # Samene skal kunne påvirke saker som gjelder dem # Sametinget bestemmer over Stortinget|Regjeringen har ikke lov til å bestemme noe i nord|Sametinget betaler for alle utbygginger # Retten står i ILO 169 og i sameloven. Den gir ikke vetorett, men skal føre til reelle samtaler.
3 # Hvorfor er retten til land så viktig for mange urfolk? # Næring, språk og kultur er knyttet til området # Land er det eneste urfolk har lov til å eie|Land gir alltid høye inntekter|Uten land får man ikke pass # Når beite, jakt eller fiske forsvinner, forsvinner ofte også ordene, ferdighetene og fellesskapet som hører til.
3 # Hvorfor førte fornorskingen til at mange skjulte at de var samiske eller kvenske? # De var blitt lært opp til å skamme seg # De fikk betalt for det|De hadde glemt hvem foreldrene var|De ønsket å flytte til utlandet # Skammen gikk i arv i mange familier. Skylden ligger hos politikken, ikke hos dem som skjulte det.
3 # Hva betyr det at noe er «juridisk bindende»? # At staten har plikt til å følge det # At det er skrevet av advokater|At det er et råd landet kan se bort fra|At det gjelder i ett år # En konvensjon binder landene som har godkjent den. En erklæring er et løfte uten samme plikt.
3 # Hvorfor er det ikke nok å si unnskyld etter en stor urett? # Tap av språk og tillit må også repareres # En unnskyldning er forbudt etter ti år|Unnskyldninger gjelder bare enkeltpersoner|Ingen husker lenger hva som skjedde # Kommisjonen foreslo blant annet tiltak for språk, kunnskap og helse. En unnskyldning kan være en start.
3 # Hva var likt i Norge, Canada og Australia? # Barn av urfolk ble presset bort fra språket sitt # Alle tre landene var kolonier styrt fra London til 1960|Alle tre landene hadde egne sameting|Urfolk var i flertall i alle tre # Skolen ble brukt til å endre barna. Alle de tre landene har senere beklaget.
4 # Hva viser kilden om virkningen av språkpolitikken? # Språket kunne bli borte mellom to generasjoner # Barn lærte flere språk samtidig uten problemer|Bestemor ønsket at barnet skulle snakke norsk|Læreren brukte begge språkene # Barnet svarer bestemor på norsk. Slik kan et språk forsvinne i en familie på få år. # Hva skjer når barnet kommer hjem til jul? # internat
4 # Hva er hovedgrunnen til at tillatelsen var ugyldig, ifølge kilden? # Familiene kunne ikke utøve kulturen sin # Turbinene var for dyre i drift|Det blåste for lite på Fosen til å gi strøm|Kommunen hadde ikke blitt spurt # Domstolen vurderte menneskerettigheter, ikke om vindkraft er bra eller dårlig. # Hva sier andre setning? # fosen
4 # Hvilket argument bruker selskapet? # Klima og inntekter til kommunen # Hensynet til samisk språk|At reinen liker vindturbiner|At strøm er blitt gratis # Argumentet handler om fellesskapets behov. Det sier ingenting om hvem som må gi fra seg noe. # Hvilke to fordeler nevnes? # vind1
4 # Hvordan kan denne kilden brukes sammen med en fra vindkraftselskapet? # Da ser vi hvilke interesser som står mot hverandre # Da vet vi hvem som lyver|Da kan vi regne ut hvor mye strøm det blir|Da slipper vi å lese dommen fra Høyesterett # Begge kan ha rett i det de sier. Konflikten handler om hva som skal veie tyngst. # Hva står på spill for denne personen? # vind2
4 # Demningen i Alta ble bygd likevel. Hvorfor regnes saken som viktig for samene? # Den førte til nye rettigheter etterpå # Den ga samene eierskap til kraftverket|Den stanset all kraftutbygging i Norge|Den førte til at Finnmark ble eget land # Man kan tape én sak og likevel vinne fram på lengre sikt. # Hva kom i 1988 og 1989? # veien
4 # Hvorfor sier vi at menneskerettigheter påvirker norsk politikk, når de er laget internasjonalt? # Flere av avtalene er gjort til norsk lov # FN velger den norske regjeringen|Norske lover må skrives på engelsk|Avtalene gjelder bare i utlandet # Menneskerettsloven fra 1999 sier at slike avtaler går foran andre lover hvis de er i strid med hverandre.
5 # En kommune vil bygge hytter i et område som brukes til reinbeite. Hva bør skje FØR den bestemmer seg? # De som driver med rein, må bli hørt på ordentlig # Hyttene må selges først|Utbyggeren må få bestemme alene|Reinen må flyttes for å se om det går bra # Å bli rådspurt etter at alt er bestemt, er ikke reell medvirkning.
5 # Noen sier: «Alle bør behandles helt likt, så urfolk bør ikke ha egne rettigheter.» Hva er et saklig motargument? # Særlige rettigheter kan være nødvendige for å få like muligheter # Urfolk er viktigere enn andre mennesker og bør bestemme mest|Like rettigheter gjelder bare for menn|Ingen lover bør gjelde for urfolk # Flertallets språk og kultur er vernet av seg selv. For et lite språk kan like regler gi ulikt resultat.
5 # Et museum har fått tak i samiske gjenstander som ble tatt uten lov for hundre år siden. Hva passer best med forsoning? # Snakke med det samiske samfunnet om tilbakeføring # Selge dem til høystbydende|Gjemme dem i kjelleren så ingen blir lei seg|Beholde dem og fjerne informasjonen om hvor de kom fra # Flere museer har levert tilbake gjenstander de siste årene, blant annet gjennom prosjektet Bååstede.
5 # Hvilket tiltak retter seg mot en virkning av fornorskingen i dag? # Flere lærere som kan samisk og kvensk # Strengere regler for alpinanlegg|Lavere avgift på strøm|Flere flyruter til utlandet # Mange familier mistet språket. Da må det bygges opp igjen, og det krever lærere, bøker og steder å bruke det.
5 # Hva er mest presist å skrive? # «Noen samer driver med rein, og de fleste har andre yrker» # «Samer er et folk som lever av rein»|«Samene bodde i lavvo, men finnes ikke lenger»|«Alle samer bor i Finnmark, der de har egne skoler og sitt eget ting» # Samer er lærere, leger, kunstnere og programmerere. Mange bor i byer som Oslo, Tromsø og Alta.`,
  P: `1 # Samene lever i fire land. # Samene lever bare i Norge.
1 # Sametinget i Norge ble åpnet i 1989. # Sametinget i Norge ble åpnet i 1814.
2 # Skogfinner er en nasjonal minoritet i Norge. # Skogfinner er urfolk på New Zealand.
2 # Norge var først ute med å godkjenne ILO-konvensjon 169. # Norge har sagt nei til ILO-konvensjon 169.
2 # Samisk og norsk er likeverdige språk i Norge. # Samisk er en dialekt av norsk.
3 # Fornorskingen rammet også kvener. # Fornorskingen rammet bare folk på Vestlandet.
3 # Å bli rådspurt betyr å få være med tidlig i saken. # Å bli rådspurt betyr å få beskjed når alt er bestemt.
4 # Høyesterett kan si at et vedtak fra staten er ugyldig. # Høyesterett må alltid godta det staten har vedtatt.
4 # Virkningene av fornorskingen merkes fortsatt i familier og lokalsamfunn. # Virkningene av fornorskingen forsvant den dagen politikken ble avsluttet.
5 # Tiltak for klima kan komme i konflikt med urfolks rettigheter. # Tiltak for klima kan aldri skape konflikt om bruk av land.`,
  R: `23 # Sett hendelsene i rekkefølge. # Protester mot kraftutbygging i Alta|Sametinget åpner|Kong Harald beklager uretten|Høyesterett avgjør Fosen-saken|Stortinget beklager fornorskingen # 1979, 1989, 1997, 2021 og 2024.
34 # Sett stegene i rekkefølge, slik et språk kan forsvinne i en familie. # Barna får ikke bruke språket på skolen|Barna begynner å skamme seg over språket|Som voksne snakker de norsk med sine egne barn|Barnebarna forstår ikke besteforeldrene # Derfor kan det ta mange år å bygge språket opp igjen.
45 # Sett stegene i rekkefølge, fra urett til forsoning. # Uretten blir kartlagt av en kommisjon|De som er rammet, får fortelle|Staten beklager|Det blir satt i gang tiltak for språk og kultur|Tiltakene blir fulgt opp over mange år # Forsoning er en lang prosess, ikke én enkelt dag.`,
  A: `123 # Koble urfolket til et sted der det lever. # Samer = Sápmi|Maorier = New Zealand|Inuitter = Grønland|Aboriginer = Australia|Ainuer = Japan
345 # Koble avtalen eller loven til innholdet. # ILO-konvensjon 169 = Urfolk har rett til å bli rådspurt|Grunnloven § 108 = Staten skal legge til rette for samisk språk og kultur|Finnmarksloven = Regler for land og ressurser i Finnmark|Menneskerettsloven = Internasjonale avtaler er gjort til norsk lov|Barnekonvensjonen = Barn av urfolk har rett til kulturen sin`,
  Y: `12 # Samene er [urfolk|innvandrere|en nasjonal minoritet] i Norge. Den folkevalgte forsamlingen deres heter [Sametinget|Stortinget|Nordisk råd]. # Sametinget ligger i Karasjok.
2 # Politikken som skulle gjøre samer og kvener norske, heter [fornorsking|forsoning|konsultasjon]. I 2024 ble den [beklaget|gjeninnført|vedtatt] av Stortinget. # Politikken varte i rundt hundre år.
3 # Etter ILO-konvensjon 169 har urfolk rett til å bli [rådspurt|flyttet|registrert] i saker som gjelder dem. Norge godkjente avtalen i [1990|1814|1945]. # Norge var det første landet som gjorde det.
45 # I Fosen-saken sto hensynet til [fornybar energi|olje|turisme] mot retten til å utøve [kultur|idrett|handel]. Høyesterett sa at tillatelsen var [ugyldig|gyldig|hemmelig]. # Dommen kom i 2021.`,
  M: `34 # Trykk på setningene som handler om rettigheter etter internasjonale avtaler. # Kommunen har 3000 innbyggere.|*Myndighetene må rådføre seg med dem som driver reindrift i området.|Veien ble asfaltert i fjor.|*En minoritet kan ikke nektes å utøve kulturen sin.|Butikken stenger klokken 20. # Den første rettigheten står i ILO 169, og den andre i FNs konvensjon om sivile og politiske rettigheter.`,
  S: [
    { g: "123", sp: "Er gruppen urfolk eller en nasjonal minoritet i Norge?", sp1: "Urfolk eller nasjonal minoritet i Norge?", k: ["Urfolk", "Nasjonal minoritet i Norge"], hint: "Det er fem nasjonale minoriteter i Norge.", t: `0 # Samer # Samene er urfolk i fire land
0 # Maorier # Maoriene er urfolk på New Zealand
0 # Inuitter # Inuitter er urfolk i Arktis
0 # Aboriginer # Aboriginene er urfolk i Australia
0 # Ainuer # Ainuene er urfolk i Japan
0 # Mapucher # Mapuchene er urfolk i Chile og Argentina
1 # Kvener/norskfinner # Gruppen har røtter i Nord-Finland og Nord-Sverige
1 # Jøder # Jøder har bodd i Norge siden 1800-tallet
1 # Rom # Rom kom til Norge på 1800-tallet
1 # Romanifolket/taterne # Romanifolket har vært i Norge siden 1500-tallet
1 # Skogfinner # Skogfinnene kom til Østlandet på 1600-tallet` },
    { g: "345", sp: "Er dette urett mot urfolk og minoriteter, eller tiltak for rettigheter og forsoning?", sp1: "Urett eller tiltak for rettigheter?", k: ["Urett", "Rettigheter og forsoning"], t: `0 # Barn ble straffet for å snakke samisk # Slik forsvant språket i mange familier
0 # Lærere fikk ekstra lønn når barna gikk over til norsk # Pengene kom fra en egen statlig ordning
0 # Man måtte kunne norsk for å kjøpe jord i Finnmark # Regelen gjaldt fra 1902
0 # Barn ble sendt på internat langt fra familien # Mange mistet kontakten med språk og tradisjoner
0 # Barn av urfolk i Australia ble tatt fra familien # De kalles «de stjålne generasjonene»
1 # Barn har rett til opplæring i samisk # Retten står i opplæringsloven
1 # Veiskilt på norsk, samisk og kvensk # Synlige språk viser at de hører til
1 # Samisk nasjonaldag 6. februar # Dagen feires i hele Sápmi
1 # En kommisjon gransker det som har skjedd # Kunnskap er første steg mot forsoning
1 # Sametinget blir rådspurt i saker om land # Det er en plikt etter ILO 169` }
  ],
  X: [["1234", 1.6, (r, n) => r.sjanse(.2) ? { type: "valg", sp: "Hvilket flagg er samenes flagg?", svar: { f: F.flagg("SAPMI", { b: 110 }) }, feil: r.trekk(["FI", "SE", "NO", "IS", "FO", "AX"], 3).map(k => ({ f: F.flagg(k, { b: 110 }) })), hint: "Sirkelen er et symbol for sola og månen.", losning: "Det samiske flagget ble godkjent i 1986. Sirkelen viser sola i rødt og månen i blått." } : landK([
    ["europa", ["NO", "SE", "FI", "RU"], "Trykk på de fire landene Sápmi går over.", "Sápmi ligger i nord i Norge, Sverige og Finland, og på Kolahalvøya i Russland."],
    ["oseania", "NZ", "Trykk på landet der maoriene er urfolk.", "Maoriene kom til New Zealand fra øyer i Stillehavet mange hundre år før europeerne."],
    ["oseania", "AU", "Trykk på landet der aboriginene er urfolk.", "Aboriginene har levd i Australia i minst 50 000 år."],
    ["nordamerika", "GL", "Trykk på området der grønlandsk er offisielt språk, og de fleste er inuitter.", "Grønland har selvstyre, men er en del av kongeriket Danmark."],
    ["asia", "JP", "Trykk på landet der ainuene er urfolk. Det er et øyrike øst for Korea.", "Ainuene lever særlig på øya Hokkaido i nord i Japan."],
    ["soramerika", ["CL", "AR"], "Mapuchene er urfolk i to land lengst sør i Sør-Amerika. Trykk på begge.", "Mapuchene lever i Chile og Argentina."],
    ["nordamerika", "CA", "Trykk på landet nord for USA, der barn av urfolk ble sendt på egne internatskoler.", "Canada beklaget i 2008, og en sannhetskommisjon la fram rapporten sin i 2015."],
    ["norge", "56", "Trykk på fylket der Sametinget ligger.", "Sametinget ligger i Karasjok i Finnmark."]
  ])(r)]],
  rask: `Urfolk på New Zealand # Maorier # Samer|Ainuer|Inuitter
Urfolk i Japan # Ainuer # Maorier|Samer|Mapucher
Urfolk på Grønland # Inuitter # Samer|Ainuer|Maorier
Urfolk i Norge # Samer # Kvener|Skogfinner|Inuitter
Sametinget ligger i # Karasjok # Tromsø|Bodø|Oslo
Sametinget åpner # 1989 # 1814|1905|2021
Fosen-dommen # 2021 # 1979|1989|1997
Avtale om urfolk # ILO 169 # EØS|NATO|Schengen
Samenes nasjonaldag # 6. februar # 17. mai|24. oktober|8. mars
En nasjonal minoritet # Kvener # Dansker|Samer|Maorier`
});

/* ============================== NORGE OG INTERNASJONALT SAMARBEID ============================== */
FIG.sikker = () => F.sektor([["Faste land med vetorett", 5, "rod"], ["Valgte land, for to år", 10, "bla"]]);
FIG.folkeav = () => F.soyler([["1972", 53.5, "bla"], ["1994", 52.2, "gronn"]], { enhet: "prosent som stemte nei til medlemskap i EF/EU" });
FIG.eos = () => F.flyt(["EU vedtar en ny regel", "EØS-landene vurderer om den hører til avtalen", "Norge gjør regelen til norsk lov", "Norske firmaer følger samme regel som i EU"], { farger: ["bla", "oransje", "lilla", "gronn"] });
FIG.eostat = () => kilde("Medlemmer: 27 land. Norge er ikke med, men deltar i det indre markedet gjennom EØS-avtalen sammen med Island og Liechtenstein.", "Fra et oppslagsverk", "Oppslag om EU, " + LAGET, "2026");
FIG.for = () => kilde("Vi følger mange av reglene, men har ikke stemmerett når de blir bestemt. Vi burde sitte ved bordet.", "post", "Innlegg i en debatt, " + LAGET);
FIG.mot = () => kilde("Fisk, jord og lover bør styres av folk som er valgt her i landet. Avtalen vi har, gir handel uten medlemskap.", "post", "Innlegg i en debatt, " + LAGET);
FIG.hvem = () => spalter([["FN", "bla", ["193 land", "Fred og rettigheter"]], ["NATO", "graa", ["32 land", "Felles forsvar"]], ["EU", "gul", ["27 land", "Marked og felles lover"]], ["Europarådet", "lilla", ["46 land", "Menneskerettigheter"]]]);
samf({
  id: "sf10-samarbeid", navn: "Norge i verden", ikon: "🤝", om: "FN, NATO, EØS og andre avtaler, og hvordan de påvirker lover og politikk i Norge.",
  forklar: () => [
    { t: "Norge er et lite land med store havområder og mye handel. Derfor har vi nytte av at land følger felles regler. Norge er med i mange organisasjoner, og de har ulike oppgaver.", f: FIG.hvem() },
    { t: "**FN** ble stiftet i 1945 for å hindre krig. **Sikkerhetsrådet** kan gjøre vedtak som alle land må følge. Fem land har **vetorett**: Sier ett av dem nei, blir det ikke noe vedtak. Norge har sittet i rådet flere ganger, sist i 2021 og 2022.", f: FIG.sikker() },
    { t: "**NATO** er en forsvarsallianse fra 1949. Artikkel 5 sier at et angrep på ett medlem regnes som et angrep på alle. **Nordisk samarbeid** gir oss blant annet rett til å bo og arbeide i nabolandene." },
    { t: "**EU:** Norge har stemt over medlemskap to ganger, og nei-siden vant med liten margin begge gangene. I stedet har vi **EØS-avtalen** fra 1994. Den gir fri handel med EU og rett til å arbeide i andre land. Til gjengjeld tar vi inn mange av EUs regler i norsk lov.", f: FIG.eos() },
    { t: "**Menneskerettigheter:** Europarådet har en domstol i Strasbourg. Mener du at staten har krenket rettighetene dine, og du har tapt i norske domstoler, kan du klage dit. Menneskerettsloven fra 1999 gjør flere av avtalene til norsk lov. Barnekonvensjonen kom med i 2003.", f: F.tidslinje([[1945, "FN", "bla"], [1949, "NATO", "graa"], [1994, "EØS", "gul"], [1999, "Menneskerettsloven", "lilla"], [2003, "Barnekonvensjonen", "gronn"]]) },
    { t: "**Pass på:** EU og EØS er ikke det samme. Europarådet er heller ikke en del av EU. Og en avtale er et bytte: Man får noe, og gir fra seg litt av retten til å bestemme alt selv." }
  ],
  H: `1945 # FN # FN ble stiftet
1949 # NATO # Norge og elleve andre land stiftet NATO
1952 # Nordisk råd # Nordisk råd ble opprettet
1972 # Første nei til EF # flertallet i Norge stemte nei til medlemskap i EF
1994 # EØS-avtalen # EØS-avtalen begynte å gjelde, og flertallet i Norge stemte nei til EU
1996 # Arktisk råd # Arktisk råd ble opprettet
1999 # Menneskerettsloven # Norge vedtok menneskerettsloven
2001 # Schengen # Norge ble med i Schengen-samarbeidet om grenser
2003 # Barnekonvensjonen i norsk lov # barnekonvensjonen ble en del av norsk lov`,
  B: `1 # FN # verdensorganisasjonen som arbeider for fred og menneskerettigheter # De forente nasjoner
1 # NATO # en forsvarsallianse mellom land i Europa og Nord-Amerika # =
1 # allianse # et forbund mellom land som lover å hjelpe hverandre # allianser|alliansen
2 # vetorett # retten til å stanse et vedtak alene # veto|vetoretten
2 # EØS-avtalen # avtalen som gir Norge fri handel med EU uten å være medlem # EØS
2 # folkeavstemning # at innbyggerne stemmer direkte over ett spørsmål # folkeavstemming|folkeavstemningen|folkeavstemmingen
3 # menneskerettigheter # rettigheter alle har fordi de er mennesker # menneskerettighetene|menneskerett
3 # ratifisere # å godkjenne en internasjonal avtale slik at den blir bindende # ratifisering|ratifisert
3 # det indre markedet # EUs felles marked, med fri flyt av varer, tjenester, penger og mennesker # indre marked
4 # overnasjonalitet # at en organisasjon kan gjøre vedtak som binder medlemslandene # overnasjonal
4 # sanksjoner # straffetiltak mot et land, for eksempel stans i handel # sanksjon|sanksjonene`,
  Q: `1 # Hva er hovedoppgaven til FN? # Å arbeide for fred og menneskerettigheter # Å lage felles skatter for alle land|Å arrangere verdensmesterskap i idrett|Å bestemme hvilke språk folk skal snakke # FN ble stiftet i 1945, rett etter andre verdenskrig.
1 # Hva slags organisasjon er NATO? # En forsvarsallianse # En hjelpeorganisasjon for barn|En domstol for menneskerettigheter|Et marked for olje og gass # Norge var med fra starten i 1949.
1 # Er Norge medlem av EU? # Nei, men vi har EØS-avtalen # Ja, siden 1994|Ja, siden 1972|Nei, og vi har ingen avtaler med EU # Folket stemte nei både i 1972 og i 1994.
1 # Hvor mange land er medlemmer av FN? # 193 # 27 ~ Det er antallet EU-land.|32 ~ Det er antallet NATO-land.|8 # Nesten alle land i verden er med.
1 # Hva heter samarbeidet mellom politikere i de nordiske landene? # Nordisk råd # Arktisk råd|Europarådet|Sikkerhetsrådet # Danmark, Finland, Island, Norge og Sverige er med, sammen med Færøyene, Grønland og Åland.
1 # Hva er en folkeavstemning? # Innbyggerne stemmer over ett bestemt spørsmål # Politikerne stemmer i hemmelighet|En måling der tusen personer blir ringt opp|Et vanlig stortingsvalg # I Norge er folkeavstemninger rådgivende, men politikerne har som regel fulgt resultatet.
2 # Hva sier artikkel 5 i NATO-avtalen? # Et angrep på ett land regnes som et angrep på alle # Alle land må ha like mange soldater|Medlemmene må bruke samme valuta|Ingen land får kjøpe våpen # Den er tatt i bruk én gang, etter terrorangrepet i USA i 2001.
2 # Hva betyr det å ha vetorett i Sikkerhetsrådet? # Ett land kan stanse et vedtak # Landet får to stemmer i stedet for én|Landet bestemmer alene hva rådet skal gjøre|Landet slipper å følge FNs regler # USA, Russland, Kina, Storbritannia og Frankrike har slik rett.
2 # Hvilke land har vetorett i Sikkerhetsrådet? # USA|Russland|Kina|Storbritannia|Frankrike # Tyskland|Norge|India # De fem var blant seierherrene etter andre verdenskrig. Mange mener at rådet burde bli endret, men det er landene ikke enige om.
2 # Hva gir EØS-avtalen nordmenn rett til? # Å bo, studere og arbeide i EU-land # Å stemme ved valg på EU-parlamentet|Å slippe å betale skatt i utlandet|Å reise uten legitimasjon overalt # Folk fra EU-land har samme rett i Norge. Slik får for eksempel norske sykehus og byggefirmaer mange av sine ansatte.
2 # Hvilke to land er med i EØS sammen med Norge, uten å være med i EU? # Island og Liechtenstein # Sverige og Danmark|Finland og Estland|Sveits og Storbritannia # De tre landene følger reglene for det indre markedet uten å være medlemmer. I august 2026 stemte et knapt flertall på Island nei til nye forhandlinger om EU-medlemskap.
2 # Hvor kan du klage hvis du mener at Norge har krenket menneskerettighetene dine, og du har tapt i Høyesterett? # Menneskerettsdomstolen i Strasbourg # Sikkerhetsrådet i New York|NATO i Brussel|Sametinget i Karasjok # Domstolen hører til Europarådet. Norge er blitt dømt der flere ganger, blant annet i barnevernssaker.
2 # Hvem er med i Arktisk råd? # Land med områder i Arktis # Alle medlemmer av NATO|Alle land som driver med fiske|Bare Norge og Russland # Åtte land er med, og organisasjoner for urfolk har faste plasser. Rådet arbeider mest med miljø og forskning.
3 # Hvorfor er felles regler ekstra viktige for små land? # Uten regler får de sterkeste bestemme # Små land bryter alltid reglene|Store land har ikke lov til å lage regler|Små land har ikke egne lover # Et lite land kan sjelden tvinge andre. Havretten har for eksempel gitt Norge kontroll over store havområder.
3 # Hvorfor kan Sikkerhetsrådet ofte ikke stanse en krig? # Et land med vetorett kan stoppe vedtaket # Rådet har ikke lov til å møtes under en krig|Alle 193 land må være enige først|Rådet kan bare snakke om klima # Når et land med vetorett selv er part i konflikten, eller støtter en av partene, blir rådet lammet.
3 # Hvorfor er det omstridt at Norge tar inn regler fra EU gjennom EØS? # Vi følger regler uten å stemme over dem # Reglene gjelder bare for turister|EU betaler norske politikere|Reglene er hemmelige til de begynner å gjelde # Noen mener det er en god handel, andre at det svekker folkestyret. Løsningene folk foreslår, går i hver sin retning.
3 # Hva betyr det at barnekonvensjonen er en del av norsk lov? # Norske domstoler og kommuner må følge den # Den gjelder bare når FN er på besøk|Den er et forslag til foreldre|Barn kan bestemme over voksne # Artikkel 12 gir for eksempel barn rett til å bli hørt i saker som gjelder dem.
3 # Hvordan kan sanksjoner virke på et land? # De gjør det dyrere å fortsette politikken # De gir landet rett til å stemme i FN|De erklærer krig mot landet|De tvinger befolkningen til å flytte # Målet er å presse ledere uten å bruke våpen. Sanksjoner kan også ramme vanlige folk, og virkningen er ofte omdiskutert.
3 # Hvorfor er Norge med i internasjonale avtaler om klima og hav? # Utslipp og fisk følger ikke landegrenser # Norge har ingen egne lover om natur|Avtalene gir alltid mer penger|FN truer med straff hvis vi lar være # Fisken svømmer mellom land, og CO₂ sprer seg i hele atmosfæren. Slike problemer må løses sammen.
4 # Hva viser diagrammet? # Flertallet for nei var lite begge gangene # Ja-siden vant i 1994|Nesten alle stemte nei|Færre enn halvparten stemte nei # Med 53,5 og 52,2 prosent nei var folket delt nesten på midten. Det forklarer hvorfor saken fortsatt engasjerer. # Er tallene langt fra 50 prosent? # folkeav
4 # Hva er hovedpoenget i dette innlegget? # Norge burde være med og bestemme # Norge burde slutte å handle med EU|Norge burde ha færre innvandrere|Norge burde melde seg ut av NATO # Personen bruker demokrati som argument FOR medlemskap. Andre bruker demokrati som argument mot. # Hva mener personen med «ved bordet»? # for
4 # Hvilken verdi legger dette innlegget mest vekt på? # Selvråderett # Likestilling|Religionsfrihet|Lavere priser # Personen vil at beslutninger skal tas av folkevalgte i Norge, og mener at EØS-avtalen er nok. # Hvem bør bestemme, ifølge personen? # mot
4 # Hva er mest riktig å si om Norges forhold til EU, ut fra kilden? # Norge er utenfor, men tett knyttet til EU # Norge har samme rettigheter som medlemslandene|Norge har ingen forbindelse til EU|Norge er på vei ut av det indre markedet # Kilden sier hva som gjelder, men ikke om det er bra eller dårlig. # Hva står det om EØS? # eostat
4 # Hvorfor kan man si at EØS påvirker hverdagen i Norge? # Regler om mat, leker og mobilbruk i utlandet kommer derfra # Avtalen bestemmer karakterene på skolen|EU velger norske ordførere|Avtalen bestemmer hvor varmt det blir om sommeren # Merking av mat, sikkerhet i leker og billigere mobilbruk på ferie i EU er eksempler. # Se på siste ledd i figuren. # eos
4 # Norge har både nære allierte og et åpent hav i nord med grense mot Russland. Hvordan har dette ofte påvirket politikken? # Norge har søkt vern hos allierte og samtidig samarbeidet om fisk i nord # Norge har valgt å stå helt alene|Norge har sluttet å fiske i Barentshavet|Norge har flyttet hovedstaden nordover # Etter 2022 er det meste av samarbeidet med Russland stanset, men avtaler om fisk og redning til havs har vært regnet som viktige å holde på.
5 # Fem land vil hjelpe sivile i en krig, men ett land med vetorett sier nei. Hva kan FN likevel gjøre? # Sende nødhjelp og samle land til en fordømmelse i Generalforsamlingen # Ta fra landet vetoretten samme dag|Erklære krig mot landet|Oppløse Sikkerhetsrådet # Generalforsamlingen kan ikke tvinge noen, men viser hva verden mener. Hjelpeorganisasjonene i FN kan arbeide når partene slipper dem til.
5 # Du skal undersøke om EØS har påvirket arbeidslivet i en kommune. Hva er det beste spørsmålet å starte med? # Hvor mange i kommunen kommer fra EØS-land, og hva jobber de med? # Er EØS bra eller dårlig?|Hva heter hovedstaden i EU?|Hvorfor er ikke alle enige med meg? # Et godt spørsmål kan besvares med fakta. Etterpå kan du drøfte om virkningene er gode eller dårlige.
5 # To land er uenige om hvor grensen i havet går. Hvilken løsning passer best med folkeretten? # Å forhandle eller la en internasjonal domstol avgjøre # Å la det landet som har flest skip, bestemme|Å senke fiskebåtene til det andre landet|Å vente til det ene landet gir opp # Norge og Russland ble enige om en delelinje i Barentshavet i 2010, etter rundt førti år med forhandlinger.
5 # Noen sier: «FN har ikke stanset alle kriger, så FN er bortkastet.» Hva er den beste innvendingen? # FN gjør mye annet, og det kunne vært verre uten # FN har aldri hatt som mål å hindre krig|FN bestemmer over alle land|Alle kriger etter 1945 er stanset av FN # Tenk på vaksiner, flyktninger, skolegang og fredsforhandlinger. Kritikken har likevel et poeng: FN blir ikke sterkere enn landene vil.
5 # En ny regel i EU vil gjøre mobiler lettere å reparere. Hva skjer trolig i Norge? # Regelen blir vurdert og trolig tatt inn i norsk lov # Regelen gjelder i Norge fra samme sekund|Norge kan ikke selge mobiler lenger|Det må holdes folkeavstemning om regelen # Handler regelen om varer i det indre markedet, hører den som regel til EØS-avtalen. Norge kan si nei, men det kan få følger for avtalen.`,
  P: `1 # Norge er medlem av NATO. # Norge er medlem av EU.
1 # FN ble stiftet i 1945. # FN ble stiftet i 1814.
2 # Europarådet arbeider med menneskerettigheter. # Europarådet er det samme som regjeringen i EU.
2 # Fem land har vetorett i Sikkerhetsrådet. # Alle land i FN har vetorett.
2 # Norge har stemt nei til medlemskap to ganger. # Norge har aldri stemt over medlemskap i EU eller EF.
3 # Nordiske borgere kan flytte fritt mellom de nordiske landene. # Man må ha visum for å flytte fra Norge til Danmark.
3 # En avtale kan begrense hva et land kan bestemme alene. # Internasjonale avtaler har ingen virkning på norske lover.
4 # Tilhengere og motstandere av EU kan bruke de samme fakta og komme fram til ulike svar. # Alle som kjenner fakta om EU, blir enige om medlemskap.
4 # Norge kan bli dømt i Menneskerettsdomstolen. # Norge kan ikke bli dømt av noen domstol i utlandet.
5 # Et lite land kan få innflytelse ved å megle og bygge allianser. # Små land har aldri hatt noen betydning i verden.`,
  R: `23 # Sett hendelsene i rekkefølge. # FN blir stiftet|NATO blir stiftet|Norge stemmer nei til EF|EØS-avtalen begynner å gjelde|Barnekonvensjonen blir norsk lov # 1945, 1949, 1972, 1994 og 2003.
34 # Sett stegene i rekkefølge for en person som mener at rettighetene er krenket. # Saken blir prøvd i tingretten|Saken blir anket til lagmannsretten|Høyesterett sier sitt|Personen klager til Strasbourg # Man må først ha brukt mulighetene i sitt eget land.
45 # Sett stegene i rekkefølge, fra internasjonal avtale til hverdag. # Land forhandler om en avtale|Norge undertegner avtalen|Stortinget godkjenner den|Norske lover blir tilpasset|En kommune endrer praksis # Slik kan en tekst fra FN ende opp med å bety noe på skolen din.`,
  A: `123 # Koble organisasjonen til oppgaven. # FN = Fred og menneskerettigheter i hele verden|NATO = Felles forsvar|EU = Felles marked og lover i Europa|Arktisk råd = Miljø og forskning i nord|Nordisk råd = Samarbeid mellom Norden-landene|Europarådet = Domstol for menneskerettigheter i Strasbourg
345 # Koble avtalen til virkningen i Norge. # EØS-avtalen = Norske firmaer kan selge fritt til EU-land|Barnekonvensjonen = Barn skal bli hørt i saker som gjelder dem|NATO-avtalen = Norge øver sammen med allierte|Schengen-avtalen = Vi reiser uten passkontroll i store deler av Europa|Parisavtalen = Norge må melde inn mål for lavere utslipp`,
  Y: `12 # Norge er med i [NATO|EU|Den afrikanske union], men ikke i [EU|FN|Nordisk råd]. # Vi har likevel en tett avtale med EU gjennom EØS.
2 # I Sikkerhetsrådet sitter [15|193|27] land. Fem av dem har [vetorett|stemmeplikt|formannskap]. # De ti andre blir valgt for to år om gangen.
3 # Menneskerettsloven gjør flere [internasjonale avtaler|kommunale vedtak|partiprogrammer] til norsk lov. Barnekonvensjonen kom med i [2003|1814|1945]. # Er det motstrid, går disse avtalene foran andre norske lover.
45 # Å gi fra seg noe selvråderett for å få fordeler kaller vi et [bytte|veto|monopol]. Med EØS får Norge adgang til [markedet|hæren|valgene] i EU. # Folk er uenige om prisen er for høy.`,
  M: `34 # Trykk på argumentene som støtter norsk medlemskap i EU. # *Som medlem kunne Norge vært med på å bestemme reglene.|Norske bønder kan få hardere konkurranse fra utlandet.|*Europeiske land står sterkere sammen i krisetider.|Fiskeressursene bør styres av Norge alene.|*Vi følger alt mange av reglene, så vi bør ha stemmerett. # De to andre er vanlige argumenter mot medlemskap. Begge sider har argumenter det er verdt å kunne.
34 # Trykk på argumentene som går imot norsk medlemskap i EU. # *Beslutninger bør tas nær dem de gjelder.|Samarbeid i Europa har gjort krig mindre sannsynlig.|*Norge er ett lite land og ville hatt få stemmer.|Studenter får flere muligheter med tettere samarbeid.|*EØS-avtalen gir handel uten fullt medlemskap. # De to andre brukes av dem som ønsker tettere samarbeid eller medlemskap.`,
  S: [
    { g: "123", sp: "Hvilken organisasjon hører opplysningen til?", sp1: "Hvilken organisasjon er dette?", k: ["FN", "NATO", "EU"], hint: "Fred i verden, felles forsvar eller felles marked?", t: `0 # Har 193 medlemsland # Nesten alle land i verden er med
0 # Har et sikkerhetsråd med 15 land # Fem av dem har vetorett
0 # Vedtok barnekonvensjonen i 1989 # Konvensjonen gir alle barn rettigheter
0 # Har hovedkontor i New York # Der møtes Generalforsamlingen
0 # Vedtok bærekraftsmålene i 2015 # Målene skal nås innen 2030
1 # Artikkel 5: ett angrep er et angrep på alle # Det er kjernen i alliansen
1 # Finland og Sverige ble med i 2023 og 2024 # Begge søkte etter angrepet på Ukraina
1 # Ble stiftet i 1949 som en forsvarsallianse # Tolv land var med fra starten
1 # Norge øver på forsvar sammen med medlemmene # Øvelser gjør samarbeidet lettere
2 # Har et parlament velgerne i 27 land stemmer på # EU-parlamentet velges hvert femte år
2 # Mange av landene bruker euro # Valutaen kom som kontanter i 2002
2 # Har et indre marked # Norge er med i markedet gjennom EØS
2 # Norge har sagt nei to ganger # Det var i 1972 og 1994` },
    { g: "345", sp: "Er dette et argument for eller mot at Norge blir medlem av EU?", sp1: "For eller mot medlemskap i EU?", k: ["For", "Mot"], hint: "Tenk på hva den som sier det, ønsker.", t: `0 # Norge bør ha stemmerett når reglene blir laget # Argumentet handler om innflytelse
0 # Europa må stå samlet når verden er urolig # Argumentet handler om trygghet
0 # Klimaet må løses av mange land sammen # Argumentet handler om felles problemer
0 # Handelen blir enklere uten toll på fisk # Argumentet handler om økonomi
0 # Unge får flere muligheter i et tettere Europa # Argumentet handler om muligheter
1 # Folkevalgte i Norge bør bestemme over norsk fisk # Argumentet handler om selvråderett
1 # Avstanden til dem som bestemmer, blir for lang # Argumentet handler om nærhet i demokratiet
1 # Norsk jordbruk trenger vern mot billig import # Argumentet handler om næringer og bosetting
1 # EØS-avtalen dekker behovet vårt # Argumentet sier at dagens ordning er god nok
1 # Norge kan føre sin egen politikk i utlandet # Argumentet handler om frihet til å velge selv` }
  ],
  X: [["1234", 1.3, landK([
    ["europa", ["NO", "IS"], "Trykk på de to nordiske landene som er med i EØS uten å være med i EU.", "Norge, Island og Liechtenstein er med i EØS uten å være medlemmer av EU."],
    ["europa", "BE", "Trykk på landet der både EU og NATO har hovedkontor. Byen heter Brussel.", "Brussel er hovedstaden i Belgia."],
    ["europa", "FR", "Trykk på landet der Den europeiske menneskerettsdomstolen ligger. Byen heter Strasbourg.", "Strasbourg ligger øst i Frankrike, ved grensen til Tyskland."],
    ["europa", "CH", "Trykk på landet der FN har sitt europeiske hovedkontor. Byen heter Genève.", "Genève ligger i Sveits, som ikke er med i EU. Sveits ble medlem av FN først i 2002."],
    ["norden", ["DK", "SE", "FI"], "Trykk på de tre nordiske landene som er med i EU.", "Danmark ble med i 1973, Sverige og Finland i 1995."],
    ["norden", ["NO", "DK", "IS"], "Trykk på de tre nordiske landene som var med og stiftet NATO i 1949.", "Finland og Sverige kom med i 2023 og 2024."],
    ["nordamerika", "US", "Trykk på landet der FN har hovedkontor.", "Hovedkontoret ligger i New York."],
    ["europa", "GB", "Trykk på landet som gikk ut av EU i 2020.", "Britene stemte for å gå ut i 2016. Utmeldingen kalles brexit."]
  ])]],
  rask: `Forsvarsallianse # NATO # EU|EØS|FN
Stiftet i 1945 # FN # NATO|EU|EØS
Antall land i EU # 27 # 193|32|46
Antall land i FN # 193 # 27|32|15
Land i Sikkerhetsrådet # 15 # 5|27|193
Retten til å si stopp # Vetorett # Flertall|Mandat|Kvorum
Avtale med EU # EØS # NATO|ILO|WHO
Norge stemte nei # 1994 # 1814|1945|2003
Barnekonvensjonen # 1989 # 1814|1905|1994
Domstolen i Strasbourg # Europarådet # NATO|Nordisk råd|Arktisk råd
Straff mot et land # Sanksjoner # Valg|Mandater|Toppmøter`
});

/* ============================== VALG, PARTIER OG REGJERING ============================== */
FIG.tinget = () => F.sektor([["Parti A", 50, "rod"], ["Parti B", 45, "bla"], ["Parti C", 32, "gronn"], ["Parti D", 26, "oransje"], ["Parti E", 16, "lilla"]]);
FIG.stemmetilmakt = () => F.flyt(["Velgerne stemmer på partier i valgdistriktet sitt", "Stemmene gjøres om til 169 mandater", "Partier som kan samle støtte, danner regjering", "Stortinget kan felle regjeringen med mistillit"], { farger: ["bla", "lilla", "gronn", "rod"] });
FIG.delt = () => F.soyler([["Stortingsvalget 2021", 77, "bla"], ["Stortingsvalget 2025", 80, "gronn"], ["Kommunevalget 2023", 62, "oransje"]], { enhet: "prosent av dem med stemmerett som stemte, avrundet" });
FIG.partipost = () => F.kilde("Vi vil gi kommunene mer penger til skole. Det betaler vi med høyere skatt på de største formuene.", { slag: "nett", tittel: "Programmet vårt", hvem: "Parti X, " + LAGET });
FIG.partipost2 = () => F.kilde("Vi vil senke skattene. Da får folk mer igjen for å jobbe, og firmaer kan ansette flere.", { slag: "nett", tittel: "Programmet vårt", hvem: "Parti Y, " + LAGET });
FIG.valgkort = () => F.tabell([["Parti", "Stemmer", "Mandater"], ["A", "40 %", "3"], ["B", "36 %", "3"], ["C", "19 %", "2"], ["D", "5 %", "0"]], { hode: true });
samf({
  id: "sf10-valg", navn: "Valg og regjering", ikon: "🗳️", om: "Fra stemmeseddel til mandat, regjering og mistillit. Og hvordan partier og velgere påvirker.",
  forklar: () => [
    { t: "Norge har stortingsvalg hvert fjerde år. Midt mellom dem er det valg til kommunestyrer og fylkesting. Du kan stemme ved stortingsvalg det året du fyller 18, også om bursdagen er etter valgdagen.", f: FIG.stemmetilmakt() },
    { t: "**Mandater:** Stortinget har 169 plasser fra 19 valgdistrikter. 150 av dem blir fordelt i distriktene. De siste 19 er **utjevningsmandater**. De gjør at partiene får omtrent så mange plasser som stemmene i hele landet tilsier. For å få utjevningsmandater må et parti vanligvis ha minst 4 prosent av stemmene i landet. Det kalles **sperregrensen**." },
    { t: "**Flertall:** Det trengs 85 av 169 stemmer for å ha flertall. Sjelden har ett parti så mange. Da må partiene samarbeide. En **koalisjon** er en regjering av flere partier. En **mindretallsregjering** må søke støtte fra sak til sak.", f: FIG.tinget() },
    { t: "**Parlamentarisme** betyr at regjeringen må godtas av Stortinget. Får et *mistillitsforslag* flertall, må regjeringen eller statsråden gå av. Derfor stemmer vi ikke direkte på statsminister. Hvem det blir, avhenger av hvem Stortinget godtar.", f: F.flyt(["Et parti foreslår mistillit", "Stortinget stemmer", "Flertall: regjeringen må gå av", "En ny regjering må finne støtte"], { farger: ["oransje", "bla", "rod", "gronn"] }) },
    { t: "**Partiene** er uenige om hvor mye staten skal gjøre, hvor høye skattene skal være, hvor mye vi skal samarbeide med andre land, og om klima, distrikter og verdier. Ingen av dem har fasit. Les programmene og se hva *du* synes er viktigst.", f: spalter([["Spørsmål å stille", "bla", ["Hva vil partiet?", "Hvordan skal det betales?", "Hvem tjener på det?", "Hva sier motstanderne?"]]]) },
    { t: "**Pass på:** Å la være å stemme er også et valg, men da bestemmer andre for deg. Er du under 18, kan du likevel påvirke: ungdomspartier, ungdomsråd, organisasjoner, leserinnlegg og innbyggerforslag." }
  ],
  H: `1814 # Grunnloven # Grunnloven ga noen menn stemmerett
1884 # Parlamentarismen # parlamentarismen fikk sitt gjennombrudd i Norge
1898 # Stemmerett for menn # alle menn over 25 år fikk stemmerett
1913 # Stemmerett for alle # alminnelig stemmerett ble innført også for kvinner
1978 # 18 år # stemmerettsalderen ble 18 år
2005 # 169 mandater # Stortinget fikk 169 representanter
2009 # Ett storting # delingen av Stortinget i to avdelinger ble avskaffet`,
  B: `1 # stemmerett # retten til å stemme ved valg # stemmeretten
1 # regjering # statsministeren og statsrådene, som styrer landet fra dag til dag # regjeringen
1 # opposisjon # partiene på Stortinget som ikke støtter regjeringen # opposisjonen
2 # mandat # en plass i en folkevalgt forsamling # mandater|mandatet
2 # flertallsregjering # en regjering med støtte fra partier som har over halvparten av plassene # =
2 # mindretallsregjering # en regjering av partier som har under halvparten av plassene # =
2 # koalisjon # en regjering av flere partier som samarbeider # koalisjonsregjering|koalisjonen
3 # sperregrense # grensen på 4 prosent for å få utjevningsmandater # sperregrensen
3 # utjevningsmandat # en ekstra plass som gjør fordelingen mer lik stemmene i hele landet # utjevningsmandater
3 # parlamentarisme # at regjeringen må ha støtte i, eller godtas av, nasjonalforsamlingen # parlamentarismen
4 # mistillitsforslag # forslag om at regjeringen eller en statsråd må gå av # mistillit|mistillitsvotum
4 # kabinettsspørsmål # at regjeringen truer med å gå av hvis den ikke får flertall i en sak # =`,
  Q: `1 # Hvor ofte er det stortingsvalg i Norge? # Hvert fjerde år # Hvert år|Hvert sjette år|Når statsministeren bestemmer det # Datoen er fast. I motsetning til mange andre land kan ikke Norge holde nyvalg midt i perioden.
1 # Når kan du stemme ved stortingsvalg for første gang? # Året du fyller 18 # Dagen du fyller 16|Når du er ferdig på videregående|Når du har fast jobb # Fyller du 18 i desember, kan du stemme i september samme år.
1 # Hvor mange representanter har Stortinget? # 169 # 85 ~ 85 er det som trengs for flertall.|19 ~ Det er antall valgdistrikter.|193 ~ Det er antall land i FN. # Tallet har vært 169 siden valget i 2005.
1 # Hvem er opposisjonen? # Partier som ikke støtter regjeringen # Velgere som ikke har stemt|Ministrene i regjeringen|Dommerne i Høyesterett # Opposisjonen skal kontrollere regjeringen og foreslå andre løsninger.
1 # Hva er et partiprogram? # En plan for hva partiet vil gjøre # En liste over alle medlemmene|En lov Stortinget har vedtatt|En reklamefilm før kinofilmen # Programmet viser hva partiet lover. Etter valget kan du sjekke om de holdt det.
1 # Hvem leder regjeringen? # Statsministeren # Stortingspresidenten ~ Stortingspresidenten leder møtene i Stortinget.|Kongen ~ Kongen har en formell rolle, men styrer ikke politikken.|Ordføreren ~ Ordføreren leder kommunestyret. # Regjeringen består av statsministeren og statsrådene.
2 # Hvor mange stemmer trengs for flertall når alle 169 på Stortinget stemmer? # 85 # 84|100|113 # Halvparten av 169 er 84,5. Derfor trengs det minst 85.
2 # Hva er sperregrensen på 4 prosent? # Grensen for å få utjevningsmandater # Grensen for å kunne stille til valg|Så mange som må møte opp for at valget er gyldig|Den høyeste andelen et parti kan få # Et parti under grensen kan likevel vinne distriktsmandater der det er sterkt.
2 # Hva skjer hvis et mistillitsforslag mot regjeringen får flertall? # Regjeringen må gå av # Stortinget blir oppløst|Kongen tar over styringen|Det blir nyvalg uken etter # Regelen står i Grunnloven § 15. Så må en ny regjering finne støtte på Stortinget.
2 # Hva er en koalisjonsregjering? # En regjering av flere partier # En regjering uten statsminister|En regjering som bare sitter i ett år|En regjering som styrer to land # Partiene forhandler fram en felles plattform. Alle må gi seg på noe.
2 # Hva er utjevningsmandatene til for? # Å gjøre fordelingen mer lik stemmene i hele landet # Å gi alle partier like mange plasser|Å belønne partiet som vinner|Å gi regjeringen flere stemmer # Uten dem ville store partier ofte fått flere plasser enn stemmene i landet skulle tilsi.
2 # Hvorfor stemmer vi i hemmelighet? # Ingen skal kunne presse deg # Stemmene skal være en overraskelse for partiene|Det går raskere å telle|Det er forbudt å snakke om politikk # Du kan gjerne fortelle hva du stemte, men ingen har rett til å kreve det.
2 # Hva kan folk under 18 år gjøre for å påvirke politikken? # Bli med i et ungdomsparti|Skrive leserinnlegg|Sitte i ungdomsrådet # Stemme ved stortingsvalg|Bli valgt inn på Stortinget # Alle kommuner og fylker skal ha et ungdomsråd som blir hørt i saker som gjelder unge.
3 # Hvorfor er det vanlig med mindretallsregjeringer i Norge? # Sjelden får ett parti over halvparten av stemmene # Grunnloven forbyr regjeringer med flertall|Bare små partier får lov til å styre|Kongen velger alltid det minste partiet # Regjeringen kan sitte så lenge ikke et flertall er imot den. Den må finne støtte fra sak til sak.
3 # Hvorfor er opposisjonen viktig i et demokrati? # Den kontrollerer makten og viser andre valg # Den sørger for at ingen lover blir vedtatt|Den skal alltid si nei til regjeringen|Den bestemmer hvem som får stemme # I diktaturer er opposisjonen ofte forbudt. Det sier noe om hvor viktig den er.
3 # Hvorfor kan en sperregrense både være nyttig og bli kritisert? # Den gir færre partier, men noen stemmer teller mindre # Den gjør valget billigere, men tar lengre tid|Den gjelder bare for store partier|Den gjør at alle partier blir enige # Tilhengere mener den gjør det lettere å styre. Kritikere mener den er urettferdig mot små partier.
3 # Hva er en god grunn til at en regjering med flertall kan ha en fordel? # Den kan gjennomføre planene sine uten å forhandle om alt # Den trenger ikke følge Grunnloven|Den kan sitte så lenge den vil|Den slipper spørsmål fra opposisjonen # Ulempen kan være at andre syn får mindre plass.
3 # Hva mener vi med at en stortingsrepresentant har et «bundet» og et «fritt» mandat? # Partiet venter lojalitet, men representanten avgjør selv # Halve lønnen betales av partiet|Representanten sitter i fengsel deler av tiden|Representanten kan bare stemme i egne saker # Grunnloven gir representanten rett til å stemme fritt, men partiene blir som regel enige på forhånd.
4 # Partiene A, C og E vil samarbeide. Har de flertall? # Ja, med 98 av 169 plasser # Nei, de har bare 82 plasser|Nei, for parti B er ikke med|Ja, med alle 169 plasser # 50 + 32 + 16 = 98. Det er mer enn 85. # Legg sammen tallene, og sammenlign med 85. # tinget
4 # Parti B og D danner regjering sammen. Hva slags regjering blir det? # En mindretallsregjering # En flertallsregjering|En ettpartiregjering|Et storting # 45 + 26 = 71, og det er under 85. Regjeringen kan sitte så lenge de andre godtar den. # Hvor mange plasser har de til sammen? # tinget
4 # Hva er den tydeligste forskjellen i figuren? # Færre stemte ved kommunevalget enn ved stortingsvalgene # Flest stemte ved kommunevalget|Valgdeltakelsen var den samme hver gang|Færre enn halvparten stemte i 2021 # Mange opplever nok stortingsvalg som viktigere. Men kommunen bestemmer over skole, veier og fritidstilbud der du bor. # Sammenlign høyden på stolpene. # delt
4 # Hvem kan ha størst grunn til å være enig med Parti X? # En som mener at skolen trenger mer penger # En som vil ha lavest mulig skatt på formue|En som vil at staten skal gjøre minst mulig|En som mener kommunene får for mye penger # Programmet sier både hva partiet vil, og hvordan det skal betales. Det gjør det lettere å vurdere. # Hva lover partiet, og hvem betaler? # partipost
4 # Hva er en rettferdig innvending mot løftet fra Parti Y? # Det står ikke hva staten skal bruke mindre penger på # Det er ulovlig å love lavere skatt|Partiet nevner arbeidsplasser|Skatt har ingenting med politikk å gjøre # Lavere skatt gir folk mer å bruke selv, men staten får mindre inn. Spør alltid hva som må bort eller hvordan det går opp. # Hva mangler i regnestykket? # partipost2
4 # Tabellen viser et valgdistrikt. Hvorfor er resultatet et argument for utjevningsmandater? # Parti D fikk 5 prosent av stemmene, men ingen plass # Parti A fikk flest stemmer og flest plasser|Alle partiene fikk like mange plasser|Parti C fikk flere plasser enn parti A # Når det er få plasser i et distrikt, kan mange stemmer gå tapt. Utjevningsmandatene retter opp noe av dette i hele landet. # Finn partiet der stemmer og mandater passer dårligst sammen. # valgkort
5 # Et parti får 3,8 prosent i hele landet, men er svært populært i ett fylke. Hva kan skje? # Det kan vinne et distriktsmandat der # Det får ingen plass, uansett hvor mange som stemte|Det får automatisk ti utjevningsmandater|Det må legges ned # Sperregrensen gjelder bare utjevningsmandatene. Distriktsmandatene fordeles etter stemmene i hvert valgdistrikt.
5 # Et lite parti får avgjøre om regjeringen skal bli sittende. Hva kalles det ofte når et lite parti får så stor makt? # Å være på vippen # Å være i opposisjon|Å ha vetorett|Å ha rent flertall # Partiet kan bruke stillingen til å få gjennom sakene sine. Noen mener det er godt samarbeid, andre at det gir små partier for mye makt.
5 # «Valget endrer ingenting, så jeg stemmer ikke.» Hva er det beste faktabaserte svaret? # Noen få tusen stemmer kan avgjøre hvem som får flertall # Du får bot hvis du ikke stemmer ~ Norge har ikke stemmeplikt.|Alle partier mener nøyaktig det samme|Stemmen din teller dobbelt første gang # Siste utjevningsmandat og flertall har flere ganger vært avgjort med små marginer.
5 # En regjering taper en viktig avstemning om skolemat. Må den gå av? # Nei, bare hvis Stortinget uttrykker mistillit # Ja, alltid når den taper en avstemning|Ja, hvis forslaget kom fra opposisjonen|Nei, en regjering kan aldri bli felt # Mindretallsregjeringer taper ofte. Den kan likevel stille kabinettsspørsmål og selv true med å gå av.
5 # Noen vil senke stemmerettsalderen til 16 år. Hvilket utsagn er en NØYTRAL framstilling av debatten? # Noen legger vekt på medvirkning, andre på modenhet # Alle vet at 16-åringer er for umodne|Det er flaut at vi ikke har innført det ennå|Bare de som er redde for unge, er imot # Et nøytralt utsagn viser begge syn uten å gjøre narr av noen. Forsøk er gjort i noen kommuner ved lokalvalg.`,
  P: `1 # Det er stortingsvalg hvert fjerde år. # Det er stortingsvalg hver gang en statsråd går av.
1 # Norge har flere partier på Stortinget. # Norge har bare to partier, slik loven krever.
2 # Regjeringen må godtas av Stortinget. # Regjeringen kan sitte selv om flertallet på Stortinget krever at den går av.
2 # Ved lokalvalg velger vi kommunestyre og fylkesting. # Ved lokalvalg velger vi statsminister.
3 # Et parti under sperregrensen kan få distriktsmandater. # Et parti under sperregrensen kan aldri komme inn på Stortinget.
3 # Partier i en koalisjon må inngå kompromisser. # Partier i en koalisjon får gjennom alt de har lovet.
3 # Norge har ingen ordning med nyvalg midt i perioden. # Statsministeren kan kalle inn til nyvalg når det passer.
4 # Et parti som ikke er i regjering, kan likevel få flertall for et forslag. # Bare regjeringen kan få flertall for forslag på Stortinget.
4 # Flere partier kan gi velgerne flere valg, men gjøre det vanskeligere å danne regjering. # Jo flere partier, jo lettere er det alltid å danne regjering.
5 # Et løfte i valgkampen er ikke det samme som et vedtak. # Alt partiene lover i valgkampen, blir automatisk til lov.`,
  R: `23 # Sett hendelsene i rekkefølge. # Grunnloven gir noen menn stemmerett|Parlamentarismen får gjennombrudd|Alle menn over 25 år får stemmerett|Kvinner og menn får lik stemmerett|Stemmerettsalderen blir 18 år # 1814, 1884, 1898, 1913 og 1978.
34 # Sett stegene i rekkefølge, fra valgkamp til regjering. # Partiene legger fram programmene sine|Velgerne stemmer|Stemmene gjøres om til mandater|Partiene forhandler om samarbeid|Ny regjering blir utnevnt # Forhandlingene kan ta dager eller uker.
45 # Sett stegene i rekkefølge når en regjering blir felt. # En sak fører til sterk kritikk|Et parti foreslår mistillit|Flertallet stemmer for forslaget|Regjeringen går av|Partiene ser etter en ny løsning # Det har skjedd noen få ganger i Norge, blant annet i 1963.`,
  A: `123 # Koble rollen til oppgaven. # Statsministeren = Leder regjeringen|Stortingspresidenten = Leder møtene i Stortinget|Statsråden = Styrer et departement|Ordføreren = Leder kommunestyret|Stortingsrepresentanten = Stemmer over lover og budsjett
345 # Koble situasjonen til begrepet. # Tre partier regjerer sammen = Koalisjon|Regjeringen har 71 av 169 bak seg = Mindretallsregjering|Stortinget krever at en statsråd går = Mistillit|Et parti får 4,3 prosent og ekstra plasser = Utjevningsmandater|Regjeringen sier: «Får vi ikke flertall, går vi» = Kabinettsspørsmål`,
  Y: `12 # Vi velger 169 representanter til [Stortinget|regjeringen|Høyesterett]. De kommer fra [19|15|193] valgdistrikter. # Valgdistriktene følger de gamle fylkesgrensene.
2 # For å få utjevningsmandater må et parti vanligvis ha minst [4|14|40] prosent. Det kalles [sperregrensen|flertallet|vetoretten]. # Grensen gjelder ikke for distriktsmandatene.
3 # At regjeringen må godtas av Stortinget, kalles [parlamentarisme|føderalisme|monarki]. Den kan bli felt med et [mistillitsforslag|grunnlovsforslag|leserinnlegg]. # Dette vokste fram fra 1884.
45 # En regjering med 90 av 169 plasser har [flertall|mindretall|vetorett]. En regjering med 80 plasser må søke [støtte|nyvalg|permisjon] hos andre partier. # Grensen for flertall er 85.`,
  M: `34 # Trykk på setningene som er FAKTA om valget. Tallene er laget for oppgaven. # *Parti A fikk 31 prosent av stemmene.|Parti A fortjente å vinne.|*Åtte av ti møtte opp.|Det er skuffende at ikke flere stemte.|*Regjeringen hadde 82 av 169 plasser før valget. # Fakta kan sjekkes. «Fortjente» og «skuffende» viser hva noen mener.`,
  S: [
    { g: "123", sp: "Hvem gjør dette?", sp1: "Hvem gjør dette?", k: ["Stortinget", "Regjeringen", "Kommunestyret"], hint: "Hvem lager lover, hvem styrer landet daglig, og hvem styrer der du bor?", t: `0 # Vedtar nye lover # Stortinget har den lovgivende makten
0 # Vedtar statsbudsjettet # Regjeringen foreslår, men Stortinget vedtar
0 # Kan vedta mistillit # Det er en viktig del av kontrollen
0 # Kan endre Grunnloven # Det krever to tredels flertall
1 # Legger fram forslag til statsbudsjett # Det skjer hver høst
1 # Leder departementene # Hver statsråd har ansvar for sitt område
1 # Setter vedtakene i Stortinget ut i livet # Regjeringen har den utøvende makten
1 # Møter i statsråd med Kongen # Det skjer vanligvis på fredager
2 # Bestemmer om en grunnskole skal legges ned # Kommunen eier grunnskolene
2 # Vedtar hvor det kan bygges boliger # Det står i kommuneplanen
2 # Bestemmer åpningstiden på folkebiblioteket # Biblioteket er kommunens ansvar
2 # Velger ordfører # Kommunestyret velger ordføreren blant medlemmene` },
    { g: "345", sp: "Er dette et argument for eller mot å senke stemmerettsalderen til 16 år?", sp1: "For eller mot stemmerett ved 16 år?", k: ["For", "Mot"], t: `0 # Unge skal leve lenge med det som blir vedtatt # Argumentet handler om framtida
0 # Mange på 16 betaler skatt av lønnen sin # Argumentet handler om plikter og rettigheter
0 # Unge lærer om demokrati på skolen akkurat da # Argumentet handler om kunnskap og vaner
0 # Andelen eldre velgere vokser # Argumentet handler om balanse mellom generasjonene
0 # Noen land har allerede en slik grense # Argumentet viser til erfaringer andre steder
1 # Man er ikke myndig før man er 18 # Argumentet handler om sammenheng i lovene
1 # Foreldre og venner kan påvirke unge sterkt # Argumentet handler om selvstendighet
1 # Unge kan påvirke på andre måter # Argumentet sier at behovet er dekket
1 # Målinger har vist at mange unge selv er skeptiske # Argumentet viser til hva unge mener
1 # Den som kan stemme, bør også kunne velges inn # Argumentet handler om hva som følger med` }
  ],
  X: [["345", 1.6, (r, n) => {
    const N = "ABCDE".split(""), F5 = ["rod", "bla", "gronn", "oransje", "lilla"]; let m;
    do { m = [r.hel(38, 62), r.hel(30, 50), r.hel(18, 34), r.hel(10, 24)]; m.push(169 - m.reduce((a, b) => a + b, 0)); } while (m[4] < 8 || m[4] > 30 || new Set(m).size < 5);
    const fig = F.sektor(N.map((x, i) => [`Parti ${x}`, m[i], F5[i]])), v = r.trekk([0, 1, 2, 3, 4], n === 3 ? 2 : 3).sort(), s = v.reduce((a, i) => a + m[i], 0), navn = og(v.map(i => `Parti ${N[i]}`)), regn = `${v.map(i => m[i]).join(" + ")} = ${s}`;
    if (r.sjanse(.5)) return { type: "valg", sp: `Slik er de 169 plassene fordelt etter et tenkt valg. ${navn} danner regjering. Hva slags regjering blir det?`, fig, valg: ["Flertallsregjering", "Mindretallsregjering"], svar: s >= 85 ? "Flertallsregjering" : "Mindretallsregjering", hint: "Legg sammen plassene. Det trengs 85 for flertall.", losning: `${regn}. Det er ${s >= 85 ? "minst" : "færre enn"} 85, så det blir en ${s >= 85 ? "flertallsregjering" : "mindretallsregjering"}.` };
    if (s >= 85) return { type: "tall", sp: `Slik er de 169 plassene fordelt etter et tenkt valg. Hvor mange plasser har ${navn} til sammen?`, fig, svar: s, losning: `${regn}. Det er nok til flertall, for det trengs 85.` };
    return { type: "tall", sp: `Slik er de 169 plassene fordelt etter et tenkt valg. ${navn} vil danne regjering. Hvor mange plasser mangler de for å ha flertall?`, fig, svar: 85 - s, hint: "Flertall er 85 plasser. Finn først hvor mange de har.", losning: `${regn}. Det trengs 85, og 85 − ${s} = ${85 - s}.` };
  }]],
  rask: `Plasser på Stortinget # 169 # 85|150|193
Trengs for flertall # 85 # 84|100|169
Valgdistrikter # 19 # 15|27|32
Utjevningsmandater # 19 # 4|85|150
Sperregrensen # 4 prosent # 1 prosent|10 prosent|2 prosent
Stemmerett ved # 18 år # 16 år|20 år|21 år
Leder regjeringen # Statsministeren # Kongen|Ordføreren|Dommeren
Ikke i regjering # Opposisjonen # Koalisjonen|Kabinettet|Statsrådet
Flere partier styrer # Koalisjon # Opposisjon|Monarki|Mistillit
En plass på Stortinget # Mandat # Distrikt|Budsjett|Veto
Parlamentarismen # 1884 # 1814|1945|1978`
});
}
