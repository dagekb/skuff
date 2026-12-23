/* Samfunnsfag 9. trinn, del 2: fornorsking, minoriteter, rettigheter, velferd, ressurser, mangfold, medier og historiebruk. */
{
/* ---------- Hjelpere (de samme står i samfunn-9.js og samfunn-9b.js) ----------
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
  ferdighet({ fag: "samfunn", trinn: 9, kap: "Samfunnsfag", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), LAGET = "laget for oppgaven";
const KART = "Kartet viser dagens grenser.";
// Trykk på ett av stedene på kartet: liste = [[sted, spørsmål, forklaring], …], P = plassen til stedene som ikke står i STEDENE
const stedK = (kart, P, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: P.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp, losning: los, hint: "Tenk på hvor i landet eller verden stedet ligger, og hva som er rundt.", ...mer }; };

/* ============================== FORNORSKING OG SAMENES KAMP ============================== */
FIG.saf = () => F.kart("norden", { farg: { NO: "bla", SE: "bla", FI: "bla", RU: "bla" }, utsnitt: [61, 5, 71.5, 35], punkt: [STED("Kautokeino", "rod", "v"), STED("Karasjok", "rod", "h"), STED("Alta", "rod", "v"), STED("Trondheim", "rod", "h")] });
FIG.instr = () => kilde("Undervisningen skal foregå på norsk. Samisk og kvensk skal bare brukes som hjelp når det ikke er til å unngå. Læreren skal passe på at barna ikke bruker samisk eller kvensk i friminuttene.", "lov", "Fritt gjengitt etter skoleinstruksen for samiske og kvenske områder", "1898");
FIG.intern = () => kilde("Første kvelden på internatet sa jeg god natt på samisk. Da ble det stille. Siden snakket jeg lavt, og til slutt nesten ikke.", "intervju", "Tidligere internatelev, " + LAGET);
FIG.jord = () => kilde("Jord skal bare selges til norske statsborgere som kan snakke, lese og skrive norsk og bruker det til daglig.", "lov", "Fritt gjengitt etter reglene om salg av jord i Finnmark", "1902");
FIG.barnebarn = () => kilde("Bestefar sa aldri at han var same. Jeg fant det ut da jeg var femten. Nå går jeg på kurs i språket han aldri fikk gi videre.", "post", "Ung voksen, " + LAGET, "2025");
FIG.kommisj = () => kilde("Vi har lyttet til flere hundre mennesker som selv opplevde fornorskingen eller lever med følgene av den. Uretten er ikke bare historie.", "Forenklet", "Etter arbeidet til Sannhets- og forsoningskommisjonen, " + LAGET, "2023");
samf({
  id: "sf9-fornorsking", navn: "Fornorskingen og samenes kamp", ikon: "🧣", om: "Statens politikk, følgene og kampen for språk, land og rettigheter.",
  forklar: () => [
    { t: "Samene er et **urfolk** i Norge, Sverige, Finland og Russland. **Sápmi** heter området der samene tradisjonelt har levd. Det strekker seg over deler av alle fire landene. Samene hadde egne språk, næringer og samfunn lenge før grensene ble tegnet.", f: FIG.saf() },
    { t: "**Fornorsking** var statens politikk for at samer, kvener og skogfinner skulle legge bort språk og kultur og bli «norske». Den varte i over hundre år, fra midten av 1800-tallet.", f: F.tidslinje([[1851, "Penger til norskopplæring"], [1898, "Norskkrav", "rod"], [1917, "Samisk landsmøte", "gronn"], [1989, "Sametinget åpner", "gronn"], [2024, "Stortinget beklager", "lilla"]], { perioder: [[1851, 1960, "Fornorsking", "graa"]] }) },
    { t: "**Hvordan ble det gjort?** Skolen var det viktigste middelet. Barn måtte bruke norsk, og mange ble sendt til internat langt hjemmefra. Fra 1902 krevde loven at den som kjøpte jord av staten i Finnmark, kunne norsk.", f: spalter([["Skole", "rod", ["Undervisning på norsk", "Internater langt hjemmefra"]], ["Jord", "oransje", ["Bare til dem som kunne norsk"]], ["Holdninger", "graa", ["Samisk ble omtalt som mindre verdt"]]]) },
    { t: "**Hvorfor?** Mange ledere mente at en nasjon skulle ha ett folk og ett språk. Noen fryktet Russland og Finland i nord. Og mange trodde på den gale ideen om at noen folk var mindre utviklet enn andre." },
    { t: "**Samene kjempet imot.** I 1917 samlet **Elsa Laula Renberg** og andre til landsmøte i Trondheim 6. februar. Derfor er 6. februar samenes nasjonaldag. Kampen mot utbyggingen av **Altaelva** rundt 1980 stanset ikke kraftverket, men førte til nye rettigheter.", f: F.flyt(["Alta-saken: protester og sultestreik", "Sameloven 1987", "Egen paragraf i Grunnloven 1988", "Sametinget åpner i 1989"], { farger: ["oransje", "bla", "bla", "gronn"] }) },
    { t: "**Følgene varer.** Mange familier mistet språket, og noen skjulte hvem de var. I 2023 la **Sannhets- og forsoningskommisjonen** fram rapporten sin, og i 2024 beklaget Stortinget. **I dag** brukes samisk i skoler, medier, musikk, film og politikk. Blir du selv møtt med hets, snakk med en trygg voksen eller helsesykepleier." }
  ],
  H: `1851 # Penger til fornorsking # Stortinget satte av penger til norskopplæring i samiske og kvenske områder
1898 # Ny skoleinstruks # skolene i nord fikk strengere regler om å bruke norsk
1902 # Jordsalgsloven # det ble krav om å kunne norsk for å kjøpe jord av staten i Finnmark
1917 # Samisk landsmøte # samer fra flere steder møttes til landsmøte i Trondheim
1979 # Sultestreik i Oslo # samiske aktivister sultestreiket foran Stortinget
1989 # Sametinget åpner # det første Sametinget i Norge ble åpnet
2005 # Finnmarksloven # retten til land og vann i Finnmark fikk en egen lov
2023 # Kommisjonens rapport # Sannhets- og forsoningskommisjonen la fram rapporten sin`,
  B: `1 # urfolk # et folk som levde i et område før dagens stater og grenser ble laget # urfolket|urbefolkning
1 # Sápmi # området der samene tradisjonelt har levd # Sapmi
12 # fornorsking # statens forsøk på å få minoriteter til å bytte ut språket og kulturen sin med norsk # fornorskingen|fornorskning
2 # Sametinget # det folkevalgte organet for samene i Norge # sametinget
2 # internatskole # en skole der elevene også bor # internat|internatskoler
3 # assimilering # at en minoritet blir presset til å bli lik flertallet # assimilasjon|assimileringen
3 # forsoning # å bygge opp tillit igjen etter en stor urett # forsoningen
3 # konsultasjon # at myndighetene må drøfte saker med Sametinget før de bestemmer # konsultasjoner|konsultasjonsplikt
3 # språkrevitalisering # arbeidet med å ta et truet språk i bruk igjen # revitalisering
4 # selvbestemmelse # at et folk får bestemme over egne saker # selvbestemmelsesrett
4 # ILO-konvensjon 169 # en internasjonal avtale om rettighetene til urfolk # ILO 169`,
  Q: `1 # Hva var målet med fornorskingen? # At minoriteter skulle bli «norske» # At alle nordmenn skulle lære samisk|At Norge skulle bli selvstendig|At flere skulle flytte til Finnmark # Staten ville at samer, kvener og skogfinner skulle bytte ut språket og kulturen sin.
1 # Hva heter området der samene tradisjonelt har levd? # Sápmi # Svalbard|Kvenland|Skandinavia # Sápmi strekker seg over deler av Norge, Sverige, Finland og Russland.
1 # Når er samenes nasjonaldag? # 6. februar # 17. mai|8. april|16. mars ~ Det er kvenfolkets dag. # Datoen minner om landsmøtet i Trondheim som startet 6. februar 1917.
1 # Hva het kvinnen som var med på å samle samene til landsmøte i 1917? # Elsa Laula Renberg # Fredrikke Marie Qvam ~ Hun kjempet for stemmerett for kvinner.|Karen Platou|Dronning Maud # Elsa Laula Renberg var sørsame og arbeidet for samers rett til land og utdanning.
1 # Hvilket språk skulle barna bruke på skolen under fornorskingen? # Norsk # Samisk|Finsk|Svensk # Mange barn kunne ikke norsk da de begynte på skolen, og forsto lite av det læreren sa.
1 # Hva heter det folkevalgte organet for samene i Norge? # Sametinget # Fylkestinget|Lagtinget|Stortinget # Sametinget ligger i Karasjok. Det ble åpnet i 1989.
1 # Hvor bodde mange av barna som gikk på skole langt hjemmefra? # På internat # På gårder i Sør-Norge|På sykehus|På skip langs kysten # Staten bygde internater i nord. Mange barn så familien sjelden gjennom skoleåret.
1 # Hva er et urfolk? # Et folk som var der før dagens stater # Et folk som ikke har eget språk|Et folk som har flyttet til Norge nylig|Et folk som bare lever av jakt # Samene er urfolk i Norge. Urfolk har egne rettigheter i internasjonale avtaler.
2 # Hva var skolens rolle i fornorskingen? # Den skulle få barn til å gå over til norsk # Den skulle lære norske barn å snakke samisk|Den skulle gi samene lærebøker på eget språk|Den hadde ingen rolle i denne politikken # Skolen nådde alle barn. Derfor ble den det viktigste redskapet for staten.
2 # Hva krevde reglene om salg av jord i Finnmark fra 1902? # At kjøperen kunne norsk # At kjøperen var same|At kjøperen eide rein|At kjøperen bodde i Oslo # Loven gjorde språket til et vilkår for å få kjøpe jord av staten. Den gjaldt til 1960-tallet.
2 # Hva handlet Alta-saken om? # Utbygging av et kraftverk i Altaelva # Planer om gruvedrift på Svalbard|En ny grense mellom Norge og Finland|Flytting av Sametinget # Demningen ville påvirke reindrift, laks og natur. Protestene var de største på lang tid i Norge.
2 # Hva ble bestemt i 1988? # Grunnloven fikk en egen paragraf om samene # Samisk ble forbudt i skolen i hele landet|Altaelva ble vernet mot all utbygging for alltid|Fornorskingen ble innført # Staten har plikt til å legge til rette for at samene kan sikre og utvikle språk, kultur og samfunnsliv. I dag er dette § 108.
2 # Hvem ba samene om unnskyldning i 1997, i talen ved åpningen av Sametinget? # Kong Harald # Kong Haakon 7.|Gro Harlem Brundtland|Elsa Laula Renberg # Kongen beklaget den uretten staten hadde gjort mot det samiske folk gjennom fornorskingen.
2 # Hva gjorde Sannhets- og forsoningskommisjonen? # Undersøkte fornorskingen og følgene av den # Bestemte hvem som skulle få lov til å eie rein|Skrev en ny og egen grunnlov for hele Sápmi|Tegnet nye grenser i nord # Kommisjonen ble satt ned av Stortinget og la fram rapporten 1. juni 2023.
2 # Hvilke samiske språk brukes i Norge i dag? # Nordsamisk, lulesamisk og sørsamisk # Bare ett, som alle samer snakker likt|Ingen, for samisk er en dialekt av norsk|Ingen, for samisk brukes ikke lenger # Språkene er så ulike at de ikke alltid forstår hverandre. Flere samiske språk er truet.
2 # Hvilken avtale fra 1989 handler om rettighetene til urfolk? # ILO-konvensjon 169 # Versaillestraktaten|FNs barnekonvensjon|Karlstadavtalen # Norge var det første landet som sluttet seg til avtalen, i 1990.
3 # Hvorfor var internatene en ekstra belastning for mange barn? # De mistet både hverdagen med familien og språket sitt # De fikk undervisning på flere språk enn de ønsket|De måtte reise hjem hver eneste kveld|De fikk ikke lære å lese og skrive # Flere har fortalt om hjemlengsel, skam og ensomhet. Noen hadde også gode minner. Opplevelsene var ulike.
3 # Hvorfor mente mange politikere rundt 1900 at fornorsking var riktig? # De trodde at en nasjon måtte ha ett språk og én kultur # Samene hadde bedt om å få slippe eget språk|Norge var i ferd med å bli en del av Finland|De ville at alle skulle lære flere språk # Nasjonsbygging, frykt for nabolandene og gale ideer om at noen folk var mindre verdt, virket sammen.
3 # Hvorfor er 6. februar valgt som nasjonaldag for samene? # Da startet landsmøtet i Trondheim i 1917 # Da åpnet det første Sametinget i Karasjok|Da ble paragrafen om samene vedtatt i 1988|Da vant samene retten til Altaelva # Møtet samlet både nordsamer og sørsamer fra Norge og Sverige. Dagen er felles for samer i alle fire land.
3 # Alta-kraftverket ble bygd. Hvorfor sier mange likevel at samene vant noe? # Saken førte til nye lover og Sametinget # Kraftverket ble revet året etter|Samene fikk eie alle kraftverk i Norge|Staten lovte aldri å bygge kraftverk igjen # Utbyggingen ble mindre enn planlagt, og saken satte samiske rettigheter på dagsordenen.
3 # Hva er forskjellen på fornorsking og integrering? # Fornorsking krever at man gir opp sitt eget # Fornorsking betyr at alle beholder kulturen sin|Integrering betyr at man må glemme morsmålet sitt|Det er to ord for nøyaktig det samme # Ved integrering skal man kunne delta i samfunnet og samtidig beholde språk og kultur.
3 # Hvorfor kan et språk forsvinne på bare et par generasjoner? # Når foreldre slutter å snakke det med barna, stopper det # Språk varer aldri i mer enn hundre år av gangen|Barn kan bare lære ett språk om gangen|Alle ordbøker må skrives på nytt hvert tiår # Mange foreldre sluttet å snakke samisk eller kvensk til barna for å skåne dem for det de selv hadde opplevd.
3 # Hva er grunnen til at myndighetene i dag må drøfte saker med Sametinget? # Samene har rett til å bli hørt i saker som gjelder dem # Sametinget har flere medlemmer enn Stortinget|Sametinget kan forby alle norske lover|Stortinget har flyttet til Karasjok # Dette kalles konsultasjonsplikt. Den bygger på internasjonale avtaler og er skrevet inn i sameloven.
3 # Hvorfor regnes ikke fornorskingen som avsluttet historie? # Tapet av språk og tillit merkes i familier i dag # Skolene i nord bruker fortsatt instruksen fra 1898|Det finnes ingen i Norge som kan samisk lenger|Loven fra 1902 gjelder ennå # Kommisjonen viste at følgene lever videre, både for enkeltmennesker og for hele samfunn.
4 # Hvordan kan en slik regel virke på et barn? # Barnet lærer at språket hjemmefra er uønsket # Barnet får lyst til å lære enda flere nye språk|Barnet får flere venner å snakke med|Barnet merker ikke noe til regelen # Regelen gjelder til og med friminuttet. Da handler det ikke lenger bare om å lære norsk. # Hva sier regelen om friminuttet? # instr
4 # Hva viser fortellingen? # Hvordan et miljø kan få noen til å tie # Hvordan elever lærte samisk på skolen|At alle på internatet var samer|At skolen hadde egne samiske lærere # Ingen forbyr noe i kilden. Likevel forstår eleven at språket ikke er velkomment. # Hva skjer etter at eleven sier god natt? # intern
4 # Hvem ble i praksis stengt ute av denne regelen? # Samer og kvener som ikke brukte norsk # Nordmenn som flyttet til Finnmark|Alle som ikke hadde råd til å kjøpe jord|Tyskere som bodde i Norge # Språkkravet så likt ut for alle, men rammet bare noen. Slikt kalles gjerne indirekte diskriminering. # Hvem brukte ikke norsk til daglig? # jord
4 # Hvilken følge av fornorskingen viser kilden? # Språk og identitet kan bli skjult lenge # Unge samer må i dag gå på kurs i norsk språk|Bestefaren hadde aldri lært å snakke|Fornorskingen virket ikke på familier # Bestefaren fortalte ikke, og språket ble ikke ført videre. Kilden viser også at noe kan tas tilbake. # Hva fikk bestefaren aldri gi videre? # barnebarn
4 # Hvorfor var det viktig at kommisjonen lyttet til folk? # Skriftlige kilder var ofte laget av dem som styrte # Det finnes ingen skriftlige kilder om fornorsking|Folk husker alltid årstall bedre enn arkiver|Lover krever at historikere bare bruker intervjuer # Skoleinstrukser viser hva staten ville. Fortellingene viser hvordan det var å leve med det. # Hvem skrev reglene og rapportene den gangen? # kommisj
4 # Hvordan henger landsmøtet i 1917 og Sametinget i 1989 sammen? # Begge handler om at samer selv får bestemme mer # Begge ble opprettet av regjeringen i 1814|Begge ble lagt ned etter kort tid|Begge skulle hjelpe staten med fornorskingen # Det tok over sytti år fra det første landsmøtet til et folkevalgt organ. Mange kjempet for det underveis.
4 # Hvordan kan veiskilt på både norsk og samisk ha betydning? # De viser at språket hører til i det offentlige rommet # De gjør at alle bilister må lære samisk først|De viser hvor grensen til Sápmi går|De er bare til pynt for turister # Etter lang tid med skam og usynlighet betyr det noe å se språket brukt. Skilt er også til praktisk nytte.
4 # I 2024 beklaget Stortinget fornorskingen. Hva er det best begrunnede synet på en slik beklagelse? # Den betyr mest hvis den følges opp med handling # Den gjør at uretten aldri har skjedd|Den er unødvendig, for ingen lever med følgene|Den betyr at staten slipper å gjøre mer # Stortinget vedtok også flere tiltak, blant annet for språkene. Mange mener at tillit bygges over tid.
5 # Et land forbyr et mindretallsspråk i skolen «for å skape enhet». Hva kan fornorskingen lære oss? # At slikt kan gi skam og språktap i mange generasjoner # At enhet alltid krever at alle snakker likt|At språk er uviktig så lenge skolen er gratis|At slikt bare har følger for dem som er barn nå # Norge har erfart at skadene varer lenge, og at mennesker kan høre til i et land uten å gi opp språket sitt.
5 # Et vindkraftverk er planlagt der reineiere har beite. Hvilke hensyn må myndighetene veie mot hverandre? # Behovet for strøm og samenes rett til beite # Vindens styrke og fargen på turbinene|Reineiernes alder og hvor lenge de har bodd der|Bare hva som er billigst, for det står i loven # Høyesterett sa i 2021 at to vindkraftanlegg på Fosen krenket reineiernes rett til å utøve kulturen sin. Slike saker krever reell avveining.
5 # En klasse skal lære om samisk kultur. Hva gir det mest riktige bildet? # Å møte samisk film, musikk og politikk fra i dag # Å bare se på gamle bilder av lavvoer|Å tegne alle samer med kofte og rein|Å la være å snakke med noen som er samer # Samer bor i byer og bygder og har alle slags yrker. Tradisjon er en viktig del av kulturen, men ikke hele.
5 # Noen sier: «Fornorskingen var lenge siden, så vi trenger ikke snakke om den.» Hvilket motargument er sterkest? # Mange lever med følgene i dag, og flere språk er truet # Alt som er gammelt, er viktig i seg selv|Loven sier at alle må snakke om fornorskingen|Det er flere samer enn nordmenn i Norge i dag # Argumentet er best når det peker på konkrete følger her og nå.
5 # Du leser en rapport fra en skoledirektør i 1905 som sier at «arbeidet går utmerket». Hvordan bør du bruke kilden? # Som kilde til hva myndighetene mente og ønsket # Som sikkert bevis på at elevene hadde det bra|Ikke i det hele tatt, siden den er tydelig partisk|Som eneste kilde, for han var sjef # En partisk kilde er nyttig når vi spør om riktig ting. For å vite hvordan elevene hadde det, trengs andre kilder.
5 # Hva har samenes kamp og kvinnenes kamp for stemmerett til felles? # Mennesker organiserte seg og krevde rettigheter over lang tid # Begge kampene var over i 1913|Begge gruppene ville bryte unionen med Sverige|Begge kampene ble ført med våpen # Møter, aviser, foreninger og protester var viktige i begge. Forandring kom fordi noen krevde den over lang tid.
5 # Hvilket tiltak retter seg mest direkte mot språktapet? # Barnehager der det snakkes samisk hver dag # Et nytt og stort minnesmerke foran Stortinget|En dag i året der alle går med kofte på jobb|En bok om Alta-saken på norsk # Språk overlever når barn bruker det i hverdagen. Det kalles gjerne språkbad eller språkreir.`,
  P: `1 # Samene er urfolk i Norge. # Samene er en gruppe som flyttet til Norge på 1900-tallet.
1 # Sápmi ligger i fire land. # Sápmi ligger bare i Norge.
2 # Mange samiske barn måtte bo på internat. # Alle samiske barn fikk undervisning på samisk rundt år 1900.
2 # Det finnes flere samiske språk. # Samisk er en norsk dialekt.
2 # Fornorskingen rammet også kvener og skogfinner. # Fornorskingen rammet bare samer i Finnmark.
3 # De fleste samer driver ikke med reindrift. # Alle samer driver med reindrift.
3 # Samene protesterte tidlig og organiserte seg. # Samene begynte å kreve rettigheter først i 1989.
3 # Fornorskingen ble styrt gjennom lover, penger og skole. # Fornorskingen var noe som skjedde uten at staten ville det.
4 # Sametinget er valgt av samer som er skrevet inn i valgmanntallet. # Sametinget blir utpekt av kongen.
4 # Norge har plikt etter Grunnloven til å legge til rette for samisk språk og kultur. # Grunnloven sier at Norge bare skal ha ett språk.
5 # En beklagelse kan være viktig selv om den ikke løser alt. # Når staten har beklaget, er det ikke mer å gjøre.
5 # Et krav som er likt for alle, kan likevel ramme noen urettferdig. # Når en regel er lik for alle, er den alltid rettferdig.`,
  R: `23 # Sett hendelsene i rekkefølge. # Staten gir penger til norskopplæring i samiske områder|Skolene får beskjed om å bruke norsk|Samene samles til landsmøte i Trondheim|Folk protesterer mot utbyggingen av Altaelva|Sametinget åpner|Stortinget beklager fornorskingen # 1851, 1898, 1917, rundt 1980, 1989 og 2024.
45 # Slik kan et språk bli borte. Sett det i rekkefølge. # Skolen forbyr eller fraråder språket|Barna lærer å skamme seg over det|Som voksne snakker de bare norsk til egne barn|Barnebarna forstår ikke besteforeldrene|Språket står på listen over truede språk # Å snu utviklingen er mulig, men krever at språket blir brukt i hverdagen igjen.`,
  Y: `1 # Samene er et [urfolk|naboland|parti]. Området der de tradisjonelt har levd, heter [Sápmi|Svalbard|Sarajevo]. # Sápmi ligger i Norge, Sverige, Finland og Russland.
2 # Fra midten av [1800-tallet|1300-tallet|2000-tallet] ville staten at samer og kvener skulle bruke [norsk|samisk|finsk]. Skolen og [internatene|fabrikkene|havnene] var viktige midler. # Politikken varte i over hundre år.
3 # Alta-saken førte til at [Sametinget|Stortinget|Folkeforbundet] ble opprettet, og at samene fikk en egen paragraf i [Grunnloven|Versaillestraktaten|vegloven]. # Kraftverket ble bygd, men rettighetene ble styrket.
4 # Et krav om å kunne norsk kan se [likt|rart|billig] ut for alle, men likevel virke [diskriminerende|positivt|nøytralt] fordi det bare rammer [minoritetene|flertallet|staten]. # Dette kalles indirekte diskriminering.`,
  A: `23 # Koble personen, stedet eller organet til riktig beskrivelse. # Elsa Laula Renberg = samlet samer til landsmøte i 1917|Isak Saba = første same på Stortinget, valgt i 1906|Altaelva = store protester mot kraftutbygging|Karasjok = her ligger Sametinget|Trondheim = her var landsmøtet i 1917
4 # Koble årsak og virkning. # undervisning bare på norsk = barn forsto lite av det som ble sagt|foreldre ville skåne barna = språket ble ikke ført videre|krav om norsk for å kjøpe jord = samer og kvener ble stengt ute|protestene i Alta = staten utredet samiske rettigheter|kommisjonens rapport i 2023 = Stortinget beklaget året etter`,
  M: `3 # Trykk på det som var tiltak i fornorskingen. # *Undervisning bare på norsk|Tospråklige veiskilt|*Internater langt hjemmefra|Samiske sendinger på radio|*Krav om norsk for å kjøpe jord # Skilt og samiske medier er eksempler på det motsatte: at språket får plass.
5 # Trykk på setningene som er vurderinger, ikke fakta. # Kommisjonen la fram rapporten i 2023.|*Rapporten burde ha kommet mye før.|Stortinget beklaget fornorskingen i 2024.|*Beklagelsen er det viktigste som har skjedd for samene.|Sametinget ligger i Karasjok. # En vurdering kan være godt begrunnet, men andre kan mene noe annet.`,
  S: [
    { g: "123", sp: "Var dette en del av fornorskingen, eller styrker det samisk språk og kultur?", sp1: "Fornorsking eller styrking av samisk språk og kultur?", k: ["Fornorsking", "Styrking"], t: `0 # Samisk skal ikke brukes i undervisningen # Slik var regelen i skolen i mange tiår
0 # Bare den som kan norsk, får kjøpe jord # Det sto i reglene fra 1902
0 # Lærere får ekstra lønn når elevene lærer norsk raskt # Penger ble brukt for å få fart på fornorskingen
0 # Barn sendes til internat der alt foregår på norsk # Internatene var et av de sterkeste midlene
1 # Sametinget blir åpnet # Samene fikk et eget folkevalgt organ i 1989
1 # Elever får lærebøker på samisk # Retten til opplæring i samisk står i loven i dag
1 # Barn-TV på samisk # Det gir barn språket i hverdagen
1 # Stedsnavn skiltes på både norsk og samisk # Språket blir synlig
1 # Grunnloven får en paragraf om samene # Den kom i 1988
1 # Samisk filmfestival # Samisk film når publikum i hele verden` },
    { g: "45", sp: "Merkes følgen mest hos den enkelte, eller i hele samfunnet?", sp1: "Følge for den enkelte eller for hele samfunnet?", k: ["For den enkelte", "For samfunnet"], hint: "Handler det om én persons liv og følelser, eller om fellesskap og institusjoner?", t: `0 # Skam over eget språk # Skam kjennes hos den som opplevde det
0 # Barnebarnet kan ikke snakke med oldemor på språket hennes # Tapet merkes i den enkelte familien
0 # En elev lærte lite fordi hen ikke forsto språket # Det gikk ut over den elevens skolegang
0 # En voksen oppdager sent at familien er samisk # Det handler om egen identitet
1 # Flere samiske språk er truet # Det gjelder hele språksamfunnet
1 # Svekket tillit til staten # Tillit er noe hele samfunnet bygger på
1 # For få lærere som kan samisk # Mangelen rammer skoler og kommuner
1 # Gamle stedsnavn forsvant fra kartene # Det påvirket hva alle visste om historien i området` }
  ],
  X: [
    [[1, 2, 3], .6, stedK("norge", ["Karasjok", "Alta", "Trondheim", "Oslo", "Bergen", "Tromsø"], [["Karasjok", "Trykk på stedet der Sametinget i Norge ligger.", "Sametinget ligger i Karasjok i Finnmark."], ["Alta", "Trykk på stedet der store protester mot et kraftverk startet på 1970-tallet.", "Altaelva renner ut i fjorden ved Alta i Finnmark."], ["Trondheim", "Trykk på byen der samene holdt landsmøte 6. februar 1917.", "Landsmøtet i Trondheim samlet rundt 150 mennesker."], ["Oslo", "Trykk på byen der samiske aktivister sultestreiket foran Stortinget i 1979.", "Lavvoen sto på Eidsvolls plass i Oslo."]])],
    [[1, 2], .4, r => ({ type: "kart", kart: "europa", utsnitt: [54, 2, 71.5, 45], svar: ["NO", "SE", "FI"], sp: "Sápmi ligger i Russland og tre nordiske land. Trykk på de tre nordiske landene.", losning: "Sápmi strekker seg over Norge, Sverige, Finland og Russland.", hint: "Tenk på hvilke land som møtes helt i nord." })]
  ]
});

/* ============================== NASJONALE MINORITETER ============================== */
FIG.fem = () => spalter([["Kvener og norskfinner", "bla", ["Kom fra Finland og Nord-Sverige til Troms og Finnmark"]], ["Jøder", "lilla", ["Har bodd i Norge siden 1800-tallet"]], ["Skogfinner", "gronn", ["Kom til skogene på Østlandet på 1600-tallet"]], ["Romanifolket/​taterne", "oransje", ["Har vært i Norge siden 1500-tallet"]], ["Rom", "rosa", ["Kom til Norge på 1800-tallet"]]]);
FIG.par2 = () => kilde("Jøder må fremdeles ikke ha adgang til riket.", "lov", "Fritt gjengitt fra Grunnloven § 2", "1814 (opphevet i 1851)");
FIG.rom34 = () => kilde("Vi hadde norske pass. Likevel stanset de oss på grensen og sa at passene ikke gjaldt for slike som oss.", "intervju", "Fritt fortalt etter det som hendte norske rom i 1934, " + LAGET);
FIG.kvensk = () => kilde("Mormor kalte det bare «gammelspråket». Først da jeg ble voksen, lærte jeg at det hadde et navn: kvensk.", "intervju", "Kvinne fra Nord-Troms, " + LAGET);
FIG.svedje = () => F.flyt(["Feller trær", "Brenner om sommeren", "Sår rug i asken", "Høster, og flytter til et nytt sted"], { farger: ["gronn", "oransje", "gul", "brun"] });
FIG.beklag = () => F.tabell([["År", "Hvem beklaget", "Hvem fikk beklagelsen"], ["1998", "Regjeringen", "Romanifolket/taterne"], ["2012", "Politiet", "Jødene"], ["2015", "Statsministeren", "Rom"], ["2024", "Stortinget", "Samer, kvener/norskfinner og skogfinner"]]);
samf({
  id: "sf9-minoriteter", navn: "Nasjonale minoriteter", ikon: "🧶", om: "Fem grupper, historien deres og rettighetene i dag.",
  forklar: () => [
    { t: "En **nasjonal minoritet** er en gruppe med lang tilknytning til landet og egen kultur, språk eller religion. Norge har fem. Samene regnes i stedet som **urfolk**, og har egne rettigheter.", f: FIG.fem() },
    { t: "**Kvenene** flyttet fra Finland ({bla:blått} på kartet) og Nord-Sverige til Nord-Norge, særlig på 1700- og 1800-tallet. De var fiskere, bønder, smeder og gruvearbeidere. **Kvensk** ble godkjent som eget språk i 2005. Mange kaller seg norskfinner eller lantalaiset.", f: F.kart("norden", { farg: { FI: "bla" }, utsnitt: [62, 12, 71.5, 33], punkt: [STED("Tromsø", "rod", "v"), STED("Vadsø", "rod", "h"), STED("Alta", "rod", "v")] }) },
    { t: "**Skogfinnene** drev **svedjebruk**: De brente skog og sådde rug i asken. Finnskogen ved grensen til Sverige har fått navnet sitt etter dem.", f: FIG.svedje() },
    { t: "**Jødene** var stengt ute av landet ved Grunnloven av 1814. Forfatteren **Henrik Wergeland** kjempet for å fjerne forbudet, og det ble opphevet i 1851, seks år etter at han døde. Under holocaust ble en tredel av jødene i Norge deportert, og nesten alle av dem ble drept." },
    { t: "**Romanifolket/taterne og rom** er to ulike grupper. Begge har møtt hard diskriminering fra staten. Barn av romanifolket ble tatt fra foreldrene, og folk ble presset til å slutte å reise. I 1934 ble norske rom nektet å komme hjem til Norge. Mange av dem ble senere drept i holocaust." },
    { t: "**I dag** har minoritetene vern gjennom en avtale i Europarådet som Norge har sluttet seg til. Staten har beklaget mye av uretten. **Pass på:** Fortiden er en del av historien, men gruppene er mer enn det de ble utsatt for. De har musikk, mat, språk og fortellinger som lever.", f: FIG.beklag() }
  ],
  H: `1814 # Jøder stenges ute # Grunnloven nektet jøder adgang til Norge
1851 # Forbudet mot jøder fjernes # Stortinget opphevet forbudet mot jøder i Grunnloven
1934 # Norske rom stanses på grensen # norske rom ble nektet å komme hjem til Norge
1998 # Fem nasjonale minoriteter # staten slo fast hvilke grupper som er nasjonale minoriteter
2005 # Kvensk blir eget språk # kvensk ble godkjent som eget språk i Norge
2015 # Statsministeren beklager til rom # norske rom fikk en offisiell beklagelse
2024 # Stortinget beklager # Stortinget beklaget fornorskingen overfor samer, kvener og skogfinner`,
  B: `1 # minoritet # en gruppe som er i mindretall i et samfunn # minoriteten|minoriteter
1 # majoritet # gruppen som er i flertall # majoriteten
12 # nasjonal minoritet # en mindre gruppe med egen kultur og lang tilknytning til landet # nasjonale minoriteter
2 # kvensk # språket til kvenene, som ligner på finsk # =
2 # svedjebruk # å brenne skog og så korn i asken # svedjebruket|svedjebruk
2 # synagoge # et jødisk gudshus # synagogen
3 # diskriminering # å behandle noen dårligere uten saklig grunn # diskriminere|diskrimineringen
3 # stereotypi # en forenklet og ofte feil forestilling om hvordan alle i en gruppe er # stereotypier|stereotyp
3 # statsborgerskap # at en person hører til i en stat og har rettigheter og plikter der # statsborgerskapet
4 # rammekonvensjon # en avtale mellom land som setter mål, men lar hvert land velge tiltakene # rammekonvensjonen
4 # indirekte diskriminering # når en regel er lik for alle, men rammer en gruppe hardere uten god grunn # =`,
  Q: `1 # Hvor mange nasjonale minoriteter har Norge? # Fem # To|Ti|Tjue # Det er jøder, kvener/norskfinner, rom, romanifolket/tatere og skogfinner.
1 # Hvilken gruppe er urfolk i Norge, og ikke en nasjonal minoritet? # Samer # Kvener|Skogfinner|Jøder # Samene er urfolk, og har rettigheter både etter Grunnloven og internasjonale avtaler for urfolk.
1 # Hvor kom kvenene hovedsakelig fra? # Finland og Nord-Sverige # Danmark og Nord-Tyskland|Polen og Vest-Russland|Island og Færøyene # De bosatte seg særlig i Troms og Finnmark.
1 # Hva het skogfinnenes måte å dyrke jorda på? # Svedjebruk # Fjøsbruk|Seterbruk|Hagebruk # De felte og brente trær og sådde rug i den varme asken.
1 # Hva heter språket til kvenene? # Kvensk # Samisk|Jiddisch|Romani # Kvensk ligner på finsk og fikk status som eget språk i 2005.
1 # Hva heter et jødisk gudshus? # Synagoge # Moské|Kirke|Kloster # I Norge finnes det synagoger i Oslo og Trondheim.
1 # Hvilken forfatter kjempet for at jøder skulle få komme til Norge? # Henrik Wergeland # Henrik Ibsen|Sigrid Undset|Knut Hamsun # Wergeland døde i 1845. Forbudet ble fjernet i 1851.
1 # Hva er en minoritet? # En gruppe i mindretall # En gruppe i flertall|Et parti på Stortinget|En gruppe uten rettigheter # Mindretall og flertall sier noe om antall, ikke om verdi.
2 # Hvor ligger Finnskogen? # Ved grensen til Sverige på Østlandet # Helt nord i Finnmark, ved Ishavet|Ute på kysten av Vestlandet, ved Bergen|På øyene i Lofoten # Navnet kommer av skogfinnene som bosatte seg der på 1600-tallet.
2 # Hva sto i Grunnloven om jøder fra 1814? # At de ikke hadde adgang til Norge # At de skulle ha egne skoler|At de hadde stemmerett|At de fikk eie jord # Det kalles gjerne «jødeparagrafen». Den ble opphevet i 1851.
2 # Hva hendte norske rom på grensen i 1934? # De ble nektet å reise hjem til Norge # De fikk egne hus av den norske staten|De fikk stemmerett for første gang|De ble hentet hjem av norske myndigheter # De ble stanset på vei gjennom Danmark, selv om de hørte til i Norge. Mange av dem ble senere drept i nazistenes leirer.
2 # Hvilket overgrep gikk særlig ut over romanifolket/taterne? # Barn ble tatt fra foreldrene # De ble tvunget til å lære samisk|De ble nektet å arbeide på fabrikk|De måtte flytte til Finland # En organisasjon med støtte fra staten plasserte barna i barnehjem og fosterhjem. Målet var å få slutt på levemåten deres.
2 # Hvorfor brukes både «romanifolket» og «taterne»? # Folk i gruppen bruker ulike navn på seg selv # Det er to grupper som ikke har noe med hverandre å gjøre|Det ene navnet er dansk|Navnene ble bestemt i Grunnloven i 1814 # Det er god skikk å bruke de navnene folk selv ønsker. Derfor skrives ofte begge.
2 # Hva skjedde i 1998 for minoritetene i Norge? # Fem grupper fikk status som nasjonale minoriteter # Hver gruppe fikk sitt eget storting|Kvensk ble forbudt i alle skoler|Finnskogen ble en egen stat # Statusen betyr at staten har plikt til å støtte språk og kultur. Året etter sluttet Norge seg til en europeisk avtale om dette.
2 # Hva er forskjellen på rom og romanifolket/taterne? # De er to grupper med ulik historie i Norge # De er to navn på samme gruppe|Rom er urfolk, og romanifolket er en nasjonal minoritet|Rom bor i Italia, og romanifolket i Romania # Romanifolket/taterne har vært i Norge siden 1500-tallet. Rom kom på 1800-tallet. Språkene har noe felles opphav.
2 # Når feires kvenfolkets dag? # 16. mars # 6. februar ~ Det er samenes nasjonaldag.|8. april ~ Det er rom sin internasjonale dag.|17. mai # Dagen markeres i Norge hvert år, med flagg, musikk og kvensk språk.
3 # Hvorfor ble kvenene sett på som en trussel av staten på 1800-tallet? # Staten fryktet at Finland og Russland ville få makt i nord # De hadde en egen hær i Finnmark|De ville bli en del av Sverige igjen|De hadde kjøpt opp det meste av Oslo # Finland var en del av det russiske riket. At kvener snakket et språk som lignet finsk, var nok til å skape mistro.
3 # Hva er problemet med stereotypier? # De får oss til å se en gruppe i stedet for et menneske # De gjør at vi lærer mye om enkeltpersoner|De er bare skadelige når de er skrevet ned|De bygger alltid på grundige undersøkelser # Selv positive stereotypier kan være trange. Folk i samme gruppe er like ulike som alle andre.
3 # Hvorfor ble barn fra romanifolket tatt fra foreldrene? # Myndighetene ville få slutt på kulturen og reiselivet deres # Foreldrene hadde bedt staten om hjelp med skole|Barna ønsket å flytte til byen|Det var plass til flere barn på skolene # Dette har staten beklaget. Overgrepene førte til savn, tap av språk og mistillit i flere generasjoner.
3 # Hvorfor får minoritetene støtte til språk og kultur i dag? # Staten har plikt til å verne om dem # Staten ønsker at de skal flytte til et annet land|De betaler mer skatt enn andre|Alle grupper i Norge får like mye uansett størrelse # Plikten følger av avtaler Norge har sluttet seg til. Språk og tradisjoner er lett å miste, og vanskelig å få tilbake.
3 # Hva er forskjellen på en nasjonal minoritet og en innvandrergruppe? # Nasjonale minoriteter har lang tilknytning til landet # Innvandrergrupper har ingen rettigheter i Norge|Nasjonale minoriteter er ikke norske statsborgere|Innvandrergrupper har aldri egen kultur # Alle har de samme menneskerettighetene. Statusen handler om et særskilt vern for gamle minoriteter.
3 # Hvorfor var norske pass til liten hjelp for rom i 1934? # Staten sa at passene ikke gjaldt dem # De hadde glemt passene hjemme i Norge|Danmark godtok bare svenske pass|Pass fantes ikke før etter krigen # Myndighetene brukte en regel fra 1927 som stengte dem ute. Den ble fjernet i 1956.
3 # Hvorfor er det nyttig at skoleelever lærer om alle de fem gruppene? # De er en del av Norges historie # Alle elever kommer fra en av gruppene|Gruppene kan bare bli husket i skolen|Det er nødvendig for å få norsk pass # Lenge sto det lite om dem i lærebøkene. Når noen mangler i fortellingen, blir bildet av landet feil.
4 # Hva sier kilden om Norge i 1814? # Grunnloven var fri for sin tid, men stengte noen ute # Grunnloven ga alle de samme rettighetene|Grunnloven handlet ikke om religion|Jøder hadde flere rettigheter enn andre # Samme lov som ga folket makt, nektet jøder adgang. Begge deler er sant. # Hvem fikk ikke komme til landet? # par2
4 # Hvilket prinsipp ble brutt i det kilden forteller om? # At staten skal verne alle borgere likt # At alle må ha gyldig pass for å kunne reise|At Norge skal være nøytralt i krig|At grenser skal være åpne for alle # De hørte til i Norge, men ble behandlet annerledes på grunn av hvem de var. # Hvilket land hadde gitt dem pass? # rom34
4 # Hva kan kilden fortelle om følgene av fornorsking? # Folk kunne miste kunnskapen om sitt eget opphav # Kvensk var bare et annet navn på samisk|Mormoren hadde glemt hvordan man snakket|Språket ble oppfunnet da kvinnen ble voksen # Språket levde hjemme, men uten navn og uten plass i skolen. Mange har oppdaget det senere. # Hva visste ikke kvinnen da hun var barn? # kvensk
4 # Hva viser tabellen om tiden mellom urett og beklagelse? # Det har ofte gått flere tiår før noen har beklaget # Beklagelsene kom samme år som uretten|Alle gruppene fikk beklagelsen samtidig|Beklagelsene kom før uretten skjedde # Uretten mot rom i 1934 ble for eksempel beklaget 81 år senere, i 2015. # Tenk på 1934 og 1942, og sammenlign med årene i tabellen. # beklag
4 # Hvilken likhet er det mellom fornorskingen av samer og politikken mot romanifolket? # Barna skulle vokse opp uten kulturen # Begge gruppene fikk egne skoler på sitt eget språk|Begge gruppene ble tilbudt land i Finnmark|Begge deler startet etter andre verdenskrig # Når kulturen ikke føres videre til barna, blir den borte. Derfor rammet politikken familiene så hardt.
4 # Skogfinnene mistet språket sitt tidlig, men identiteten har levd. Hva forteller det om kultur? # Kultur er mer enn bare språk # Uten språk er det ikke noen kultur igjen|Kultur er det samme som statsborgerskap|En kultur må være lik i alle land # Finnskogdagene, røykstuer og gamle skikker holder kulturen i live. Interessen for språket vokser også.
4 # Hva er den beste grunnen til at noen i en minoritet ikke vil fortelle om bakgrunnen sin? # De eller familien har møtt fordommer før # De har ikke lov til å si det|Bakgrunnen er alltid uviktig for folk|De har ingen familie å spørre # Det er opp til den enkelte å velge hva de vil dele. Ingen skal presses til å representere en hel gruppe.
5 # En avis skriver: «Mann fra minoritetsgruppe stjal sykkel.» Bakgrunnen har ikke noe med saken å gjøre. Hva er problemet? # Leserne kan koble hele gruppen til noe én person gjorde # Avisen burde skrevet hvor mye sykkelen kostet|Saken er for liten til å stå i en avis|Det er forbudt å skrive om tyveri # Pressens egne regler sier at bakgrunn bare skal nevnes når det er viktig for saken.
5 # Skolen skal markere kvenfolkets dag. Hvilken plan viser mest respekt? # Spørre kvenske organisasjoner hva de vil vise fram # La elevene kle seg ut som kvener slik de tror det var|Bare snakke om uretten og aldri om kulturen|La den eneste kvenske eleven holde hele opplegget # De som blir omtalt, bør få påvirke hvordan. Og ingen elev skal måtte stå alene som ekspert.
5 # En regel sier at alle elever må ha fast adresse hele året for å få skoleplass. Hvem kan regelen ramme urettferdig? # Barn i familier som reiser deler av året # Barn som bor nær skolen|Barn som har byttet skole én gang|Alle barn like mye # Regelen er lik for alle, men virker ulikt. Dette kan være indirekte diskriminering. Barn har rett til skole.
5 # Hvilken påstand om rettigheter er best begrunnet? # Vern av en minoritet kan være nødvendig for reell likhet # Egne rettigheter for noen er alltid urettferdig|Flertallet bør alltid få bestemme over språk|Minoriteter bør få bestemme over alle andre # Flertallets språk og kultur klarer seg av seg selv. Å behandle folk likt betyr ikke alltid å gjøre akkurat det samme for alle.
5 # Du finner et arkiv fra 1930-årene der embetsfolk kaller romanifolket «et problem». Hvordan bør du bruke det? # Som kilde til holdningene hos dem som styrte # Som bevis på hvordan alle i gruppen egentlig var|Som en morsom historie å dele|Ikke nevne det for noen # Kilden sier mye om den som skrev, og lite om dem det ble skrevet om. Derfor trengs også fortellinger fra gruppen selv.
5 # Hva er mest krevende med å gjøre opp for gammel urett? # Tillit må bygges opp igjen, og det tar tid # Det er forbudt å snakke om lover som er opphevet|Ingen vet hva som har skjedd|En beklagelse kan ikke gis etter ti år # Beklagelser, erstatning, kunnskap og medbestemmelse kan alle være deler av et oppgjør. Ingen av dem er nok alene.`,
  P: `1 # Kvener/norskfinner er en nasjonal minoritet i Norge. # Kvener/norskfinner er et annet navn på samer.
1 # Skogfinnene kom til Østlandet på 1600-tallet. # Skogfinnene kom til Østlandet på 1990-tallet.
2 # Rom og romanifolket/taterne er to ulike grupper. # Rom og romanifolket/taterne er to navn på én og samme gruppe.
2 # Jøder var utestengt fra Norge fra 1814 til 1851. # Jøder hadde full adgang til Norge fra 1814.
2 # Kvensk er et eget språk. # Kvensk er en norsk dialekt.
3 # Medlemmer av minoritetene er norske borgere med samme rettigheter som andre. # Medlemmer av minoritetene mangler stemmerett i Norge.
3 # Folk bestemmer selv om de vil fortelle at de hører til en minoritet. # Alle som hører til en minoritet, må registrere det hos staten.
4 # Staten har beklaget overgrepene mot romanifolket/taterne. # Staten har aldri sagt noe om overgrepene mot romanifolket/taterne.
4 # Norge har sluttet seg til en europeisk avtale om vern av nasjonale minoriteter. # Vernet av nasjonale minoriteter er bare et råd fra private organisasjoner.
5 # Mennesker i samme minoritet kan ha helt ulike liv og meninger. # Mennesker i samme minoritet mener det samme om det meste.
5 # Å kjenne til urett i fortiden kan hjelpe oss å oppdage ny urett. # Å snakke om urett i fortiden gjør at den gjentar seg.`,
  R: `23 # Sett hendelsene i rekkefølge. # Skogfinner bosetter seg på Østlandet|Grunnloven stenger jøder ute|Forbudet mot jøder blir fjernet|Norske rom blir nektet å komme hjem|Fem grupper får status som nasjonale minoriteter|Kvensk blir godkjent som eget språk # 1600-tallet, 1814, 1851, 1934, 1998 og 2005.
45 # Sett leddene i et oppgjør med urett i en fornuftig rekkefølge. # Noen som har opplevd uretten, forteller|Forskere og kommisjoner undersøker hva som skjedde|Staten erkjenner ansvaret|Staten beklager offentlig|Tiltak blir satt i gang sammen med dem det gjelder # I virkeligheten kan leddene gli over i hverandre, men en beklagelse uten kunnskap blir lett tom.`,
  Y: `1 # Norge har [fem|to|elleve] nasjonale minoriteter. Samene er i stedet et [urfolk|parti|naboland]. # De fem er jøder, kvener/norskfinner, rom, romanifolket/tatere og skogfinner.
2 # Skogfinnene drev [svedjebruk|hvalfangst|gruvedrift]. De bosatte seg på [Finnskogen|Svalbard|Jæren] nær grensen til [Sverige|Russland|Danmark]. # De kom på 1600-tallet.
3 # Å tro at alle i en gruppe er like, er en [stereotypi|kilde|lov]. Når den fører til dårligere behandling, blir det [diskriminering|integrering|statistikk]. # Mennesker i en gruppe er like ulike som alle andre.
4 # Grunnloven fra 1814 ga [folket|kongen|kirken] mer makt, men stengte [jøder|svensker|bønder] ute. Forbudet ble fjernet i [1851|1905|1945]. # Henrik Wergeland var en av dem som kjempet mot det.`,
  A: `123 # Koble gruppen til riktig opplysning. # kvener/norskfinner = kom fra Finland og Nord-Sverige til nord i Norge|skogfinner = drev svedjebruk på Østlandet|jøder = var stengt ute av landet til 1851|rom = ble nektet å komme hjem i 1934|romanifolket/​taterne = har vært i Norge siden 1500-tallet
45 # Koble tiltaket i dag til det det skal rette opp. # kvensk i barnehage og skole = språktapet etter fornorskingen|historier samlet fra gruppen selv = at bare staten har fortalt|navn på begge språk på skiltene = at stedsnavn ble borte fra kartet|plass i lærebøkene = at mange ikke kjenner historien|møter mellom staten og organisasjonene = at andre bestemte over dem`,
  S: [
    { g: "123", sp: "Hvilken gruppe hører dette mest til?", sp1: "Hvilken gruppe hører dette mest til?", k: ["Kvener/norskfinner", "Skogfinner", "Jøder"], t: `0 # Et språk som ble godkjent i 2005 # Det er kvensk
0 # Bosatte seg i Troms og Finnmark # Mange bodde ved fjordene i nord
0 # Fornorsking i skolene i nord # Kvenske barn ble rammet på samme måte som samiske
0 # Markerer dagen sin 16. mars # Det er kvenfolkets dag
1 # Finnskogen # Skogen er oppkalt etter dem
1 # Brente skog og sådde rug # Det kalles svedjebruk
1 # Røykstuer i tømmer # Stuene hadde ovn uten pipe
1 # Bosatte seg nær svenskegrensen på 1600-tallet # De kom fra Finland gjennom Sverige
2 # Synagoger i Oslo og Trondheim # Synagogen er gudshuset
2 # Wergeland skrev for deres sak # Han ville ha bort forbudet i Grunnloven
2 # Nektet adgang til Norge i 1814 # Forbudet ble opphevet i 1851
2 # Feirer hanukka # Hanukka er en jødisk høytid om vinteren` },
    { g: "45", sp: "Er dette vern av en minoritet, eller diskriminering?", sp1: "Vern eller diskriminering?", k: ["Vern", "Diskriminering"], hint: "Får gruppen en reell mulighet, eller mister den en?", t: `0 # Elever får tilbud om opplæring i kvensk # Tilbudet gjør det mulig å beholde språket
0 # Staten støtter et museum om romanifolkets historie # Kulturen blir synlig
0 # En kommune spør organisasjonene før den bestemmer # Gruppen får medvirke
0 # Loven forbyr trakassering på grunn av etnisitet # Loven verner alle
1 # En campingplass sier at den er full bare når rom spør # Behandlingen er ulik uten saklig grunn
1 # En arbeidsgiver kaster søknader med uvanlige navn # Navnet sier ikke noe om hvor dyktig søkeren er
1 # En elev får beskjed om å la være å si at hen er jøde # Eleven blir presset til å skjule hvem hen er
1 # Et utested nekter folk fra én gruppe å komme inn # Alle skal kunne bruke tilbud som er åpne for publikum` }
  ],
  X: [
    [[1, 2], .5, r => { const [k, sp, los] = r.av([["FI", "Trykk på landet som mange kvener og skogfinner opprinnelig kom fra.", "Begge gruppene har røtter i Finland. Mange kom også fra eller gjennom Sverige."], ["SE", "Trykk på landet som deler Finnskogen med Norge.", "Finnskogen ligger på begge sider av grensen mellom Norge og Sverige."]]); return { type: "kart", kart: "norden", svar: k, sp, losning: los, hint: "Begge landene grenser til Norge." }; }],
    [[2, 3], .5, r => { const [k, sp, los] = r.av([[["55", "56"], "Trykk på de to fylkene der det er flest med kvensk bakgrunn.", "Kvenene bosatte seg særlig i Troms og Finnmark."], ["34", "Trykk på fylket der det meste av den norske delen av Finnskogen ligger.", "Finnskogen ligger lengst øst i Innlandet, ved grensen til Sverige."]]); return { type: "kart", kart: "norge", svar: k, sp, losning: los, hint: "Tenk på hvilke land gruppene kom fra, og hvor i Norge grensen til dem går." }; }]
  ]
});

/* ============================== FN OG MENNESKERETTIGHETENE ============================== */
FIG.fnorg = () => spalter([["General­forsamlingen", "bla", ["Alle 193 land er med", "Ett land, én stemme"]], ["Sikkerhetsrådet", "rod", ["15 land, fem faste", "De faste har vetorett"]], ["Særorganisasjoner", "gronn", ["WHO: helse", "UNICEF: barn", "UNHCR: flyktninger"]]]);
FIG.vei = () => F.flyt(["Staten bryter en rettighet", "Saken går for norske domstoler", "Alle norske ankemuligheter er brukt opp", "Klage til domstolen i Strasbourg", "Dom som staten må følge"], { farger: ["rod", "bla", "bla", "lilla", "gronn"] });
FIG.barnk = () => kilde("Ved alle handlinger som gjelder barn, skal det tas hensyn til hva som er best for barnet. Barnet skal få si meningen sin i saker som gjelder det.", "lov", "Forenklet etter FNs barnekonvensjon", "1989");
FIG.stort = () => kilde("Forslaget ville spart kommunen for penger, men måtte endres. Det var i strid med en internasjonal avtale som Norge har skrevet under på.", "avis", "Lokalavis, " + LAGET);
FIG.fosen = () => kilde("Vindkraftanlegget gjør det mye vanskeligere å drive reindrift i området. Da blir retten til å utøve egen kultur krenket.", "Forenklet dom", "Etter Høyesteretts dom om Fosen, skrevet om til enkelt språk", "2021");
FIG.veto = () => F.tabell([["Tenkt avstemning i Sikkerhetsrådet", "For", "Mot"], ["Faste medlemmer", "4", "1"], ["Valgte medlemmer", "10", "0"], ["Resultat", "Stanset", ""]]);
samf({
  id: "sf9-fn", navn: "FN og menneskerettighetene", ikon: "⚖️", om: "Rettigheter, avtaler og domstoler som også staten må følge.",
  forklar: () => [
    { t: "**Menneskerettigheter** er rettigheter alle har, bare fordi de er mennesker. De handler særlig om forholdet mellom deg og **staten**: hva staten ikke får gjøre mot deg, og hva den må sørge for." },
    { t: "Etter andre verdenskrig samlet landene seg i **FN**, som ble stiftet i 1945. I 1948 vedtok de Verdenserklæringen om menneskerettighetene med 30 artikler. Den var et felles mål. Senere kom **konvensjoner**, som er bindende for landene som slutter seg til dem.", f: F.tidslinje([[1948, "Erklæringen", "gronn"], [1989, "Barnekonvensjonen", "lilla"], [1999, "Menneskerettsloven", "rod"]], { til: 2008 }) },
    { t: "**Slik er FN bygd opp.** De fem faste i Sikkerhetsrådet er USA, Russland, Kina, Storbritannia og Frankrike. Sier én av dem nei, stanses vedtaket. Det gjør FN svakt når stormaktene er uenige.", f: FIG.fnorg() },
    { t: "**Vi skiller mellom to typer rettigheter.** Begge er like viktige, men de krever ulike ting av staten.", f: spalter([["Sivile og politiske", "bla", ["Ytringsfrihet", "Religionsfrihet", "Rettferdig rettssak", "Stemmerett"]], ["Økonomiske, sosiale og kulturelle", "gronn", ["Utdanning", "Helse", "Bolig og mat", "Eget språk og egen kultur"]]]) },
    { t: "**Hva betyr avtalene i Norge?** Etter menneskerettsloven går flere av konvensjonene foran andre norske lover hvis de sier imot hverandre. Og den som ikke får rett i Norge, kan klage til domstolen i Strasbourg.", f: FIG.vei() },
    { t: "**Rettigheter kan komme i konflikt.** Ytringsfriheten er for eksempel sterk, men dekker ikke trusler. Noen rettigheter kan aldri begrenses, som forbudet mot tortur. **Huskeregel:** Spør alltid hvem som har plikten, og hvem som har rettigheten." }
  ],
  H: `1945 # FN stiftes # FN ble stiftet
1948 # Verdenserklæringen # FN vedtok Verdenserklæringen om menneskerettighetene
1950 # Europeisk konvensjon # land i Europa ble enige om en egen menneskerettighetskonvensjon
1979 # Kvinnekonvensjonen # FN vedtok konvensjonen om å avskaffe diskriminering av kvinner
1989 # Barnekonvensjonen # FN vedtok barnekonvensjonen
1999 # Menneskerettsloven # Norge fikk en egen lov om menneskerettighetene
2007 # Erklæring om urfolk # FN vedtok erklæringen om urfolks rettigheter`,
  B: `1 # menneskerettigheter # rettigheter alle har, bare fordi de er mennesker # menneskerettighet|menneskerettighetene
1 # diskriminering # å behandle noen dårligere uten saklig grunn # diskriminere
12 # konvensjon # en avtale som er bindende for landene som slutter seg til den # konvensjonen|konvensjoner
2 # vetorett # retten til å stanse et vedtak alene # veto|vetoretten
2 # Sikkerhetsrådet # den delen av FN som har ansvar for fred og sikkerhet # sikkerhetsrådet
2 # generalforsamlingen # møtet i FN der alle medlemsland har én stemme hver # FNs generalforsamling|generalforsamling
3 # ratifisere # å godkjenne en avtale, slik at den blir bindende for landet # ratifisering|ratifiserer
3 # asyl # beskyttelse i et annet land for den som er forfulgt # =
3 # sanksjoner # straffetiltak mot et land, for eksempel stopp i handel # sanksjon
4 # suverenitet # at en stat selv bestemmer over sitt eget område # suvereniteten
4 # likeverd # at alle mennesker er like mye verdt # likeverdet`,
  Q: `1 # Hvem har menneskerettigheter? # Alle mennesker # Alle over 18 år|Alle med statsborgerskap|Alle som følger loven # Rettighetene gjelder fra fødselen og kan ikke tas fra noen, heller ikke fra den som har brutt loven.
1 # Hva er FNs viktigste oppgave? # Å arbeide for fred og samarbeid # Å styre alle verdens land|Å bestemme skatten i Europa|Å arrangere idrett for ungdom # FN ble stiftet i 1945 for å hindre nye kriger og løse problemer i fellesskap.
1 # Når ble Verdenserklæringen om menneskerettighetene vedtatt? # 1948 # 1814|1918|1989 # Den ble vedtatt 10. desember 1948. Datoen er menneskerettighetsdagen.
1 # Hvem gjelder barnekonvensjonen for? # Alle under 18 år # Alle under 12 år|Bare barn i fattige land|Bare barn uten foreldre # Konvensjonen gjelder alle barn og unge opp til 18 år.
1 # Hvilken rettighet handler om å kunne si meningen sin? # Ytringsfrihet # Religionsfrihet|Rett til helse|Rett til asyl # Ytringsfriheten gjelder også meninger mange er uenige i. Men den dekker ikke trusler.
1 # Hvor mange land er med i FN? # 193 # 27 ~ Så mange land er med i EU.|50|100 # Nesten alle verdens land er medlemmer.
1 # Hvem har hovedansvaret for at menneskerettighetene blir fulgt? # Staten # Skolen|Naboen|Avisene # Staten har plikten, og enkeltmennesker har rettighetene.
1 # Hva het FNs første generalsekretær, som var fra Norge? # Trygve Lie # Fridtjof Nansen ~ Han arbeidet for flyktninger i Folkeforbundet.|Christian Michelsen|Henrik Wergeland # Trygve Lie ble valgt i 1946 og ledet FN til begynnelsen av 1950-årene.
2 # Hva betyr det å ha vetorett i Sikkerhetsrådet? # At ett land alene kan stanse et vedtak # At ett land alene kan vedta en lov|At landet slipper å betale til FN|At landet får to stemmer # USA, Russland, Kina, Storbritannia og Frankrike har vetorett.
2 # Hva er forskjellen på en erklæring og en konvensjon? # Konvensjonen er bindende for landene som er med # Erklæringen er bindende, og konvensjonen er et råd|Erklæringer gjelder bare for barn og unge|Konvensjoner kan bare lages i Europa # Erklæringen fra 1948 er et felles mål. Den er fulgt opp av bindende konvensjoner.
2 # Hvor ligger Den europeiske menneskerettighetsdomstolen? # Strasbourg # New York ~ Der ligger FNs hovedkvarter.|Haag ~ Der ligger blant annet Den internasjonale straffedomstolen.|Oslo # Domstolen hører til Europarådet, ikke til EU eller FN.
2 # Hvilken FN-organisasjon arbeider særlig for barn? # UNICEF # WHO|UNHCR|UNESCO # WHO arbeider med helse, UNHCR med flyktninger og UNESCO med blant annet utdanning og kultur.
2 # Hva er en økonomisk og sosial rettighet? # Retten til utdanning # Retten til å stemme|Retten til å demonstrere|Retten til en rettferdig rettssak # De tre andre er sivile og politiske rettigheter. Utdanning krever at staten bygger ut et tilbud.
2 # Hva betyr det å søke asyl? # Å be om vern i et annet land # Å søke jobb i et annet land|Å studere et år i utlandet|Å klage på en dom i Norge # Alle har rett til å søke asyl. Om man får det, avhenger av om man trenger beskyttelse.
2 # Hva skjer hvis en vanlig norsk lov strider mot barnekonvensjonen? # Konvensjonen går foran # Loven går foran|Kongen velger|Begge slutter å gjelde # Barnekonvensjonen er en del av menneskerettsloven, og har forrang foran andre vanlige lover.
2 # Hvor mange faste medlemmer har Sikkerhetsrådet? # Fem # Ti|Femten|Alle # Rådet har 15 medlemmer. Fem er faste, og ti velges for to år om gangen.
2 # Hvilken avtale verner særlig samers rett til land og kultur? # ILO-konvensjon 169 # Versaillestraktaten|Kvinnekonvensjonen|Rammekonvensjonen for klima # Avtalen gjelder urfolk. Norge sluttet seg til den i 1990.
3 # Hvorfor er det ikke nok at rettighetene står i vanlige lover? # Et flertall kan endre vanlige lover # Vanlige lover gjelder bare voksne|Vanlige lover er hemmelige|Vanlige lover gjelder bare om dagen # Det vanlige flertallet på Stortinget kan endre en lov. Rettigheter i Grunnloven og i internasjonale avtaler er vanskeligere å fjerne.
3 # Hvorfor klarer ikke FN alltid å stanse kriger? # Stormaktene kan bruke veto mot vedtakene # FN har ikke lov til å mene noe om krig|Alle land må være enige om alt i FN|FN har bare medlemmer i Europa # FN har ikke egen hær og er avhengig av at medlemmene samarbeider.
3 # Hva mener vi med at rettigheter er udelelige? # De henger sammen og er like viktige # De kan bare brukes av én om gangen|De må deles ut av staten hvert år|De gjelder bare hvis man er enig # Den som ikke har fått lære å lese, får for eksempel også vansker med å bruke ytringsfriheten.
3 # Hvorfor kan ytringsfriheten begrenses, men ikke forbudet mot tortur? # Ytringer kan skade andre, mens tortur aldri kan være rett # Ytringsfrihet er mindre viktig enn alle andre rettigheter|Tortur er tillatt i krig, men ikke ellers i verden|Ytringsfriheten står ikke i noen avtale eller lov # Trusler og hatefulle ytringer kan straffes. For tortur finnes det ingen unntak, heller ikke i krig.
3 # Hvordan kan en internasjonal avtale påvirke hverdagen i Norge? # Lover og vedtak må endres hvis de strider mot den # Avtalen gjelder bare for folk som reiser utenlands|FN sender egne dommere til norske skoler|Avtalen bestemmer hvem som blir statsminister # Barnekonvensjonen har for eksempel styrket retten barn har til å bli hørt i saker som gjelder dem.
3 # Hvorfor har urfolk egne rettigheter i tillegg til de vanlige? # Statene har tatt land og språk fra dem # De har ingen vanlige menneskerettigheter|De er flere enn resten av folket i landene|De bor alltid i land uten egne lover # De særskilte rettighetene skal gi en reell mulighet til å føre kulturen videre.
3 # Hva er forskjellen på likhet i loven og reell likhet? # Reell likhet krever at alle faktisk har muligheten # Likhet i loven betyr at alle tjener like mye|Reell likhet betyr at alle er enige|Det er ingen forskjell på de to # En skole som er åpen for alle, men bare har trapper, gir ikke en elev i rullestol en reell mulighet.
3 # Hvorfor er kvinnekonvensjonen viktig, når kvinner alt er omfattet av menneskerettighetene? # Den peker på diskriminering som særlig rammer kvinner # Den gir kvinner flere stemmer ved valg|Den tar rettigheter bort fra menn|Den gjelder bare land uten stemmerett # Konvensjonen krever at statene aktivt fjerner hindringer, for eksempel i arbeid, utdanning og politikk.
4 # Hva må en kommune gjøre når den vil legge ned en skole, ifølge kilden? # Vurdere hva som er best for barna, og høre dem # La elevene avgjøre saken alene|Spørre FN om lov først|Bare se på hva det koster # Barnets beste skal være et grunnleggende hensyn. Barna skal høres, men de bestemmer ikke alene. # Hvilke to plikter nevner kilden? # barnk
4 # Hva er kilden et eksempel på? # Internasjonale avtaler setter grenser for politikken # Kommuner kan velge hvilke avtaler de vil følge|Avtaler gjelder bare for regjeringen i Oslo|Internasjonale avtaler er dyrere enn norske lover # Når Norge har sluttet seg til en avtale, gjelder den også for kommunene. # Hvorfor måtte forslaget endres? # stort
4 # Hvilken rettighet mente retten var brutt? # Et urfolks rett til å utøve kulturen sin # Retten til å produsere strøm|Retten til å demonstrere|Retten til fri skole # Høyesterett brukte en FN-konvensjon om sivile og politiske rettigheter. Reindrift er en del av kulturen. # Hva blir vanskeligere på grunn av anlegget? # fosen
4 # Hvorfor ble forslaget i tabellen stanset? # Ett fast medlem stemte mot # Et flertall stemte mot|For få land var til stede|De valgte medlemmene stemte mot # 14 av 15 var for, men ett fast medlem brukte vetoretten. # Se på raden for de faste medlemmene. # veto
4 # En person taper en sak i tingretten og vil klage rett til Strasbourg. Hvorfor går ikke det? # Norske ankemuligheter må være brukt opp først # Strasbourg behandler bare saker fra EU-land|Bare stater kan klage til domstolen|Man må vente i ti år etter dommen # Saken må normalt gå gjennom det norske rettssystemet før domstolen i Strasbourg kan se på den.
4 # Hvordan henger FNs opprettelse sammen med andre verdenskrig? # Krigen viste at landene trengte et sterkere samarbeid # Aksemaktene stiftet FN for å fortsette krigen|FN var årsaken til at krigen startet|FN ble stiftet før krigen, men var hemmelig # Folkeforbundet hadde ikke greid å hindre krig. FN fikk med flere stormakter fra starten.
4 # Hva er hovedgrunnen til at en stat kan mislike kritikk fra FN? # Den mener at saken er dens egen å bestemme over # FN kan sende statslederen i fengsel med en gang|FN kan ta over landets regjering|Kritikken er alltid hemmelig # Dette kalles suverenitet. Men en stat som har sluttet seg til en avtale, har selv lovt å følge den.
4 # Hvorfor bruker noen land sanksjoner i stedet for soldater? # De vil presse uten å bruke vold # De har ikke lov til å snakke sammen|De ønsker å hjelpe landet økonomisk|De har ikke noe forsvar # Sanksjoner kan for eksempel være stopp i handel. De kan også ramme vanlige folk, og derfor blir de diskutert.
5 # Et land forbyr alle demonstrasjoner etter at noen få har kastet stein. Hva er den beste vurderingen? # Tiltaket er for strengt, for det rammer også fredelige # Tiltaket er greit, for steinkasting er farlig|Tiltaket er greit hvis de fleste er enige|Tiltaket er feil, for all demonstrasjon er lovlig # En begrensning må ha et godt formål og ikke gå lenger enn nødvendig. Politiet kan stanse dem som kaster stein.
5 # En skole vil filme elever i garderoben for å stanse tyverier. Hvilken rettighet veier tyngst imot? # Retten til privatliv # Ytringsfriheten|Retten til utdanning|Retten til å eie noe # Tyverier er et problem, men tiltaket griper svært dypt inn. Det finnes andre måter å løse det på.
5 # Tre rettigheter er i spill når en avis vil skrive om en ungdom som har brutt loven. Hva er den beste løsningen? # Skrive om saken uten å vise hvem ungdommen er # Trykke navn og bilde, for pressen er fri|La være å skrive om lovbrudd i det hele tatt|La politiet bestemme hva avisen skriver # Løsningen tar vare på både ytringsfriheten, folks rett til informasjon og vernet av barn.
5 # Noen sier: «Menneskerettigheter er vestlige verdier.» Hva er det beste svaret? # Folk i hele verden har krevd og utformet dem # Alle land i Vesten har alltid fulgt dem|Bare land i Vesten har skrevet under|Verdier kan man ikke diskutere # Representanter fra blant annet Kina, Libanon, India og Chile deltok i arbeidet i 1948. Også vestlige land har brutt rettighetene.
5 # Et parti vil fjerne en rettighet fordi «flertallet vil det». Hva er det viktigste motargumentet? # Rettighetene skal verne mindretallet mot flertallet # Flertallet tar alltid feil i slike saker|Partier har ikke lov til å foreslå endringer|Rettigheter kan aldri endres eller diskuteres # Et demokrati bygger både på flertallsstyre og på vern av den enkelte.
5 # Hvilket tiltak følger best opp likestilling i praksis, ikke bare i loven? # Rampe og heis på alle offentlige bygg # En plakat om at alle er velkomne|En feiring av FN-dagen hvert år|En lov som ingen kontrollerer # Tiltaket fjerner en konkret hindring. Plakater og feiringer kan være fine, men endrer ikke muligheten til å delta.
5 # Hvorfor kan en liten stat ha stor nytte av FN og internasjonale domstoler? # Regler teller mer når alle må følge dem # Små stater har vetorett i Sikkerhetsrådet|Små stater slipper å følge reglene|Domstolene dømmer alltid til fordel for små stater # Uten felles regler bestemmer den sterkeste. Derfor har Norge støttet FN helt siden starten.`,
  P: `1 # Menneskerettighetene gjelder også barn. # Menneskerettighetene gjelder først når du er myndig.
1 # Staten har plikt til å følge menneskerettighetene. # Bare enkeltpersoner har plikter etter menneskerettighetene.
2 # Alle medlemsland har én stemme i generalforsamlingen. # Store land har flest stemmer i generalforsamlingen.
2 # Barnekonvensjonen er en del av norsk lov. # Barnekonvensjonen gjelder ikke i Norge.
2 # Fem land har vetorett i Sikkerhetsrådet. # Alle land har vetorett i Sikkerhetsrådet.
3 # En konvensjon binder landene som har sluttet seg til den. # En konvensjon binder ingen, for den er bare et råd.
3 # Også den som er i fengsel, har menneskerettigheter. # Den som er i fengsel, mister alle menneskerettighetene.
4 # Rettigheter kan komme i konflikt og må veies mot hverandre. # Rettigheter kan aldri komme i konflikt med hverandre.
4 # Domstolen i Strasbourg kan slå fast at Norge har brutt en rettighet. # Ingen domstol utenfor Norge kan si noe om norske saker.
5 # Å behandle alle helt likt kan noen ganger gi ulike muligheter. # Å behandle alle helt likt gir alltid like muligheter.
5 # Internasjonale avtaler begrenser hva en stat selv kan bestemme. # Internasjonale avtaler påvirker aldri hva en stat selv kan bestemme.`,
  R: `23 # Slik blir en avtale til rettigheter i Norge. Sett det i rekkefølge. # Landene i FN forhandler om en tekst|FN vedtar konvensjonen|Stortinget og regjeringen godkjenner den for Norge|Avtalen blir tatt inn i norsk lov|Domstolene bruker den i konkrete saker # Barnekonvensjonen ble vedtatt i 1989, godkjent av Norge i 1991 og tatt inn i menneskerettsloven i 2003.
45 # En person mener at staten har brutt en rettighet. Sett stegene i rekkefølge. # Saken blir behandlet i tingretten|Saken blir anket til lagmannsretten|Høyesterett avgjør om den vil se på saken|Personen klager til domstolen i Strasbourg|Norge må følge dommen og kanskje endre praksis # Alle ankemuligheter i Norge må normalt være brukt opp først.`,
  Y: `1 # FN ble stiftet i [1945|1905|1914]. Tre år senere kom erklæringen om [menneskerettighetene|krigserstatning|konsulater]. # Begge deler var et svar på andre verdenskrig.
2 # I [Sikkerhetsrådet|generalforsamlingen|UNICEF] har fem land [vetorett|taleforbud|skatteplikt]. De kan stanse et vedtak alene. # De fem er USA, Russland, Kina, Storbritannia og Frankrike.
3 # Når et land [ratifiserer|leser|bryter] en konvensjon, blir den [bindende|hemmelig|ugyldig] for landet. # Da må lover og praksis følge avtalen.
4 # En begrensning av en rettighet må ha et godt [formål|rykte|språk] og ikke gå [lenger|saktere|høyere] enn nødvendig. # Slik vurderer domstolene ofte om et inngrep kan godtas.`,
  A: `23 # Koble organisasjonen eller domstolen til arbeidsområdet. # UNICEF = barn|WHO = helse|UNHCR = flyktninger|Sikkerhetsrådet = fred og sikkerhet|domstolen i Strasbourg = menneskerettigheter i Europa
34 # Koble situasjonen til rettigheten den handler om. # en avis får forbud mot å kritisere regjeringen = ytringsfrihet|en elev får ikke skoleplass = rett til utdanning|en fange får ikke møte en dommer = rettferdig rettssak|noen leser meldingene dine i smug = rett til privatliv|en gruppe får ikke feire høytidene sine = religionsfrihet
5 # Koble saken til hensynene som må veies mot hverandre. # kamera i klasserommet = sikkerhet og privatliv|vindkraft i et beiteområde = strøm og urfolks kultur|trusler i et kommentarfelt = ytringsfrihet og trygghet|avis om et lovbrudd = informasjon og vern av den omtalte`,
  S: [
    { g: "234", sp: "Hvilken type rettighet er dette?", sp1: "Hvilken type rettighet er dette?", k: ["Sivil og politisk", "Økonomisk, sosial og kulturell"], hint: "Handler det om frihet fra staten og deltakelse, eller om et tilbud og en kultur du skal ha tilgang til?", t: `0 # Ytringsfrihet # Den verner deg mot sensur
0 # Rettferdig rettssak # Den verner deg mot tilfeldig straff
0 # Stemmerett # Den gir deg del i det politiske styret
0 # Religionsfrihet # Staten kan ikke bestemme hva du skal tro
0 # Forbud mot tortur # Det verner kropp og verdighet
0 # Frihet til å møtes og demonstrere # Den er viktig for politisk arbeid
1 # Rett til utdanning # Staten må sørge for et skoletilbud
1 # Rett til helsehjelp # Staten må sørge for et tilbud
1 # Rett til nok mat og en bolig # Det handler om levestandard
1 # Rett til trygge forhold på jobben # Det handler om arbeid og levekår
1 # Rett til å delta i kulturlivet # Det er en kulturell rettighet` },
    { g: "12", sp: "Er dette en menneskerettighet, eller bare et ønske?", sp1: "Menneskerettighet eller et ønske?", k: ["Menneskerettighet", "Ønske"], t: `0 # Å gå på skole # Retten til utdanning står i verdenserklæringen
0 # Å få en rettferdig rettssak # Det gjelder alle, også den som er skyldig
0 # Å ha sin egen religion # Det kalles religionsfrihet
0 # Å si meningen sin # Det kalles ytringsfrihet
0 # Å ha privatliv # Det gjelder også barn og unge
1 # Å eie den nyeste telefonen # Ingen avtale lover deg det
1 # Å få best karakter # Du har rett til opplæring, ikke til en bestemt karakter
1 # Å bli kjent på nettet # Du kan ytre deg, men ikke kreve å få publikum
1 # Å slippe å bli motsagt # Andre har også ytringsfrihet` }
  ],
  X: [
    [[1, 2, 3], .6, stedK("europa", [["Genève", 46.2, 6.15], ["Haag", 52.08, 4.3], ["Strasbourg", 48.58, 7.75], "Oslo", "Roma", "Kyiv"], [["Strasbourg", "Trykk på byen der Den europeiske menneskerettighetsdomstolen ligger.", "Strasbourg ligger øst i Frankrike, nær grensen til Tyskland."], ["Haag", "Trykk på byen der Den internasjonale straffedomstolen ligger.", "Haag ligger i Nederland. FNs domstol for saker mellom stater ligger også der."], ["Genève", "Trykk på byen i Sveits der FNs menneskerettighetsråd møtes.", "Genève er et av de viktigste stedene for FN i Europa."]], { utsnitt: [38, -8, 62, 34] })],
    [[2, 3], .3, r => { const [k, sp, los] = r.av([["US", "Trykk på landet der FNs hovedkvarter ligger.", "FN har hovedkvarter i New York i USA."], ["CN", "Trykk på det asiatiske landet som har fast plass i FNs sikkerhetsråd.", "Kina har fast plass og vetorett."], ["FR", "Trykk på det landet på fastlandet i Vest-Europa som har fast plass i FNs sikkerhetsråd.", "Frankrike har fast plass og vetorett."]]); return { type: "kart", kart: k === "FR" ? "europa" : "verden", ...(k === "FR" ? { utsnitt: [38, -9, 60, 25] } : {}), svar: k, sp, losning: los, hint: "Fem land har fast plass: USA, Russland, Kina, Storbritannia og Frankrike." }; }]
  ],
  rask: `FN stiftet # 1945 # 1918|1939|1989
Verdenserklæringen # 1948 # 1905|1945|1989
Barnekonvensjonen # 1989 # 1948|1814|2010
Land i FN # 193 # 27|50|93
Faste i Sikkerhetsrådet # 5 # 10|15|193
FNs hovedkvarter # New York # Genève|London|Paris
FN for barn # UNICEF # WHO|UNHCR|NATO
FN for helse # WHO # UNICEF|UNESCO|ILO
FN for flyktninger # UNHCR # WHO|UNICEF|ILO
Bindende avtale # konvensjon # tale|kampanje|debatt
Kan stanse et vedtak # veto # asyl|sensur|krav
Vern i et annet land # asyl # visum|veto|pass
Alle er like mye verdt # likeverd # flertall|veto|asyl
Domstol for Europa # Strasbourg # Roma|Berlin|Madrid
Å si meningen sin # ytringsfrihet # asyl|vetorett|personvern
Si nei til handel # sanksjon # konvensjon|asyl|valg`
});

/* ============================== VELFERDSSTATEN ============================== */
FIG.sirkel = () => F.flyt(["Folk arbeider og betaler skatt", "Staten og kommunene betaler for velferd", "Folk får skole, helse og trygghet", "Flere kan arbeide"], { ring: true, farger: ["bla", "lilla", "gronn", "oransje"] });
FIG.gammel = () => kilde("Da far ble syk, måtte mor gå til fattigkassen. Etterpå fikk ikke far lov til å stemme ved valget.", "brev", "Arbeider, " + LAGET, "omtrent år 1900");
FIG.kommune = () => F.sektor([["Skole og barnehage", 38, "bla"], ["Helse og omsorg", 36, "rod"], ["Veier, vann og bygg", 14, "gronn"], ["Kultur og annet", 12, "oransje"]], {});
FIG.eldre = () => F.tabell([["En tenkt kommune", "2026", "2046"], ["Innbyggere i arbeid", "6000", "5700"], ["Innbyggere over 80 år", "500", "1000"], ["Ansatte i omsorg som trengs", "400", "800"]]);
FIG.debatt = () => kilde("Innlegg A: «Alle bør få barnetrygd, også de rike. Da slipper ingen å føle skam.»\nInnlegg B: «Gi pengene bare til dem som trenger dem. Da rekker de lenger.»", "avis", "Debattside, " + LAGET);
samf({
  id: "sf9-velferd", navn: "Velferdsstaten", ikon: "🏥", om: "Hvordan den ble til, hvem som betaler, og hva som er vanskelig nå.",
  forklar: () => [
    { t: "I en **velferdsstat** har det offentlige ansvar for at alle får grunnleggende trygghet: skole, helsehjelp og inntekt når man er syk, gammel eller uten arbeid. Vi betaler for det i fellesskap, mest gjennom skatter og avgifter.", f: FIG.sirkel() },
    { t: "**Før** måtte familien, kirken eller fattigkassen hjelpe. Hjelpen var liten og ofte knyttet til skam. Industrien, arbeiderbevegelsen og de harde 1930-årene gjorde at flere partier ville bygge noe nytt.", f: F.tidslinje([[1909, "Sykeforsikring for noen"], [1936, "Alderstrygd", "oransje"], [1946, "Barnetrygd", "rosa"], [1967, "Folketrygden", "gronn"]]) },
    { t: "**Folketrygden** kom i 1967 og samlet mange ordninger: pensjon, sykepenger, dagpenger og støtte til uføre. Alle som bor i Norge, er som hovedregel med.", f: spalter([["Universelle ordninger", "gronn", ["Gjelder alle i en gruppe", "Eksempel: barnetrygd, skole"]], ["Behovsprøvde ordninger", "oransje", ["Bare til den som har lite", "Eksempel: sosialhjelp, bostøtte"]]]) },
    { t: "**Hvem gjør hva?** Stortinget vedtar lover og budsjett. Regjeringen styrer gjennom departementer og NAV. **Kommunen** driver blant annet grunnskole, barnehage, fastleger og eldreomsorg. Diagrammet viser hva en tenkt kommune kan bruke pengene på.", f: FIG.kommune() },
    { t: "**Den nordiske modellen** er mer enn trygd: høy skatt, brede velferdsordninger, organisert arbeidsliv og samarbeid mellom stat, arbeidsgivere og fagforeninger." },
    { t: "**Det som er vanskelig nå:** Folk lever lenger, og det blir flere eldre per person i arbeid. Partiene er uenige om løsningene: mer skatt, flere i jobb, private tilbud, ny teknologi eller strengere ordninger. Alle løsningene har en pris.", f: FIG.eldre() }
  ],
  H: `1892 # Lov om arbeid i fabrikker # Norge fikk en lov som begrenset barnearbeid i fabrikker
1909 # Sykeforsikring # arbeidere med lav lønn fikk en egen sykeforsikring
1936 # Alderstrygd # fattige eldre fikk rett til alderstrygd
1946 # Barnetrygd # Stortinget innførte barnetrygd
1956 # Sykeforsikring for alle # sykeforsikringen ble utvidet til hele folket
1967 # Folketrygden # folketrygden samlet pensjon og andre ordninger
2009 # Rett til barnehageplass # små barn fikk en lovfestet rett til barnehageplass`,
  B: `1 # velferdsstat # en stat som tar ansvar for grunnleggende trygghet for alle # velferdsstaten
1 # skatt # penger folk og bedrifter må betale til fellesskapet # skatter|skatten
12 # pensjon # inntekt man får når man slutter å arbeide på grunn av alder # alderspensjon|pensjonen
2 # folketrygden # ordningen som gir pensjon, sykepenger og annen støtte i Norge # folketrygd
2 # dagpenger # støtte til den som har mistet jobben og søker ny # =
2 # sykepenger # inntekt man får når man er for syk til å arbeide # =
3 # universell ordning # et gode alle i en gruppe får, uansett inntekt # universelle ordninger|universell
3 # behovsprøving # at man må vise at man har lite, for å få støtte # behovsprøvd
3 # eldrebølgen # at det blir mange flere eldre i befolkningen # eldrebølge
4 # sosial mobilitet # at barn kan få en annen økonomi og stilling enn foreldrene # =
4 # trepartssamarbeid # samarbeid mellom staten, arbeidsgivere og fagforeninger # trepartssamarbeidet`,
  Q: `1 # Hva er en velferdsstat? # En stat som sikrer alle grunnleggende trygghet # En stat der ingen trenger å arbeide for pengene|En stat som er styrt av en konge|En stat uten skatter og avgifter # Skole, helse og støtte ved sykdom er eksempler på det velferdsstaten sørger for.
1 # Hvordan betaler vi for det meste av velferden i Norge? # Med skatter og avgifter # Med gaver fra andre land|Med penger fra FN|Med lotteri # Folk og bedrifter betaler skatt og avgifter. I tillegg bruker staten en del av avkastningen fra oljefondet.
1 # Når kom folketrygden? # 1967 # 1814|1905|2009 # Folketrygden samlet mange ordninger i ett system.
1 # Hva er pensjon? # Inntekt når man slutter å jobbe på grunn av alder # Ekstra lønn når man jobber mer enn avtalt|Støtte til å kjøpe seg bil eller egen bolig|Skatt på det man arver # I Norge kan man vanligvis begynne å ta ut alderspensjon fra folketrygden fra man er i sekstiårene.
1 # Hvem driver vanligvis grunnskolen i Norge? # Kommunen # Kongen|Regjeringen|Høyesterett # Kommunene har ansvar for grunnskole, barnehage og eldreomsorg. Fylkeskommunen har ansvar for videregående.
1 # Hva heter etaten som gir råd om jobb og betaler ut mye av støtten? # NAV # NATO|NRK|FN # NAV betaler blant annet sykepenger, dagpenger og pensjon.
1 # Hvem fikk ofte ansvar for syke og gamle før velferdsstaten? # Familien # Fagforeningen|Politiet|Stortinget # Familien måtte klare det meste. Den som ikke hadde noen, måtte be om fattighjelp.
2 # Hva er en universell ordning? # Noe alle i en gruppe får, uansett inntekt # Noe bare de aller fattigste kan få støtte til|Noe man må betale full pris for|Noe som gjelder i alle land # Barnetrygd er et eksempel. Foreldre får den enten de tjener mye eller lite.
2 # Hvilken ordning er behovsprøvd? # Sosialhjelp # Barnetrygd|Grunnskole|Stemmerett # Sosialhjelp gis etter en vurdering av hva den enkelte trenger og har fra før.
2 # Hva er dagpenger? # Støtte til den som mister jobben # Lønn som betales hver dag|Penger til bussbilletter|Støtte til den som går på skole # Dagpenger gir en del av den gamle lønnen i en periode mens man søker arbeid.
2 # Hvem vedtar statsbudsjettet? # Stortinget # Kongen|NAV|Høyesterett # Regjeringen foreslår budsjettet, og Stortinget kan endre det før det vedtas.
2 # Hvem har ansvaret for sykehusene i Norge? # Staten # Kommunene|Fagforeningene|Skolene # Staten eier sykehusene gjennom helseforetak. Fastleger og sykehjem er kommunens ansvar.
2 # Hva var nytt med alderstrygden i 1936? # Fattige eldre fikk rett til støtte # Alle over 50 år måtte slutte å arbeide|Eldre måtte betale for å stemme|Alle eldre fikk gratis bolig # Ordningen var behovsprøvd til 1950-årene. Da fikk alle over en viss alder trygden, uansett inntekt.
2 # Hvilken gruppe kjempet for åttetimersdag og bedre vilkår? # Arbeiderbevegelsen # Godseierne|Embetsmennene|Bankene # Fagforeninger krevde kortere arbeidstid og tryggere arbeid. Åttetimersdagen ble lov i 1919.
2 # Hva er en vanlig utgift i kommunens budsjett? # Sykehjem # Forsvar|Ambassader|Riksveier # Forsvar og ambassader er statens ansvar.
3 # Hvorfor vil mange at skole og helse skal være like for alle? # Fødsel og penger skal ikke avgjøre mulighetene # Alle skal få de samme karakterene på vitnemålet|Da trenger ingen å betale skatt|Da slipper staten å ha ansvar # Når alle får utdanning og behandling, kan flere bruke evnene sine. Det er bra for den enkelte og for samfunnet.
3 # Hva er et argument FOR universelle ordninger? # Ingen trenger å skamme seg over å få støtten # De koster alltid mindre enn andre ordninger|De gir mest til dem som har minst|De gjør at staten slipper å kreve skatt # Når alle får, blir ordningen også støttet av mange. Ulempen er at den kan bli dyr.
3 # Hva er et argument FOR behovsprøving? # Pengene går til dem som trenger dem mest # Alle får nøyaktig like mye penger, uansett|Det krever ingen skjemaer|Ingen kan falle utenfor # Ulempen kan være skam og mye papirarbeid, og at noen som trenger hjelp, ikke søker.
3 # Hvorfor er arbeid så viktig for velferdsstaten? # De som jobber, betaler det meste av skatten # De som jobber, bruker aldri velferdstjenester|Bare de som jobber, får gå til lege|Staten bestemmer hvor alle skal jobbe # Jo flere som arbeider, desto flere deler på regningen. Derfor er det viktig at mange kan delta i arbeidslivet.
3 # Hvordan påvirket barnehager arbeidslivet? # Flere mødre kunne ta lønnet arbeid # Færre voksne fikk jobb utenfor hjemmet|Barna begynte tidligere i lønnet arbeid|Bedriftene måtte flytte til byene # Utbyggingen av barnehager og foreldrepermisjon har vært viktig for likestillingen i Norge.
3 # Hva er eldrebølgen? # At andelen eldre i befolkningen øker # At eldre flytter til kysten|At pensjonister får høyere lønn|At færre eldre overlever sykdom # Folk lever lenger, og det fødes færre barn enn før.
3 # Hvorfor har velferdsstaten vokst fram gradvis? # Den ble bygd gjennom mange politiske vedtak # Den ble innført av kongen i løpet av én dag|Den ble påtvunget av FN i 1945|Den kom av seg selv uten uenighet # Ulike partier har bidratt. Etter andre verdenskrig var det bred enighet om å bygge ut ordningene.
3 # Hva mener vi med den nordiske modellen? # Brede velferdsordninger og et organisert arbeidsliv # Lave skatter, lite offentlig ansvar og få fagforeninger|At de nordiske landene har samme konge|At all industri er eid av staten # Modellen kombinerer markedsøkonomi med høy skatt, fellesgoder og samarbeid i arbeidslivet.
4 # Hva forteller kilden om fattighjelp rundt 1900? # Den kunne koste folk retten til å stemme # Den var lett å få og ga god hjelp|Den ble gitt til alle som ble syke|Den var en del av folketrygden # Å ta imot hjelp var knyttet til skam og tap av rettigheter. I dag er støtte en rettighet. # Hva skjedde etter at familien fikk hjelp? # gammel
4 # Kommunen må spare. Hva viser diagrammet om hvor det er vanskelig å unngå kutt? # Skole og helse, for de tar mest av pengene # Kultur, for det er den største delen|Veier, for de tar over halvparten|Ingen steder, for alle delene er like store # Skole, barnehage, helse og omsorg er til sammen rundt tre firedeler av budsjettet i denne tenkte kommunen. # Legg sammen de to største delene. # kommune
4 # Hvilket problem viser tabellen? # Flere trenger omsorg, mens færre er i arbeid # Færre trenger omsorg, mens flere er i arbeid|Kommunen har for mange barn i skolen|Kommunen mangler innbyggere over 80 år # Antall eldre dobles, og det trengs dobbelt så mange ansatte. Samtidig blir det færre i arbeid. # Følg hver rad fra 2026 til 2046. # eldre
4 # Hva er den egentlige uenigheten mellom innleggene? # Om støtten skal gå til alle eller bare til noen # Om barn er viktige for samfunnet eller ikke|Om det skal finnes skatter i Norge|Om foreldre har lov til å jobbe # Begge vil at pengene skal gjøre nytte. A legger vekt på verdighet, B på å treffe dem med størst behov. # Hva ville hver av dem gjort med pengene? # debatt
4 # Hvordan henger stemmerett og velferd sammen historisk? # Partiene måtte lytte til flere velgere # Da velferden kom, mistet folk stemmeretten|De som fikk pensjon, fikk to stemmer|Stemmerett ble gitt i stedet for lønn # Arbeidere og kvinner krevde ordninger som gjaldt dem. Partier som ville vinne valg, måtte svare.
4 # Hva er den vanligste begrunnelsen for at sykehus er offentlige i Norge? # Behandling skal avhenge av behov, ikke av penger # Private sykehus er forbudt etter en gammel norsk lov|Leger ønsker ikke å arbeide privat|Offentlige sykehus trenger ikke budsjett # Private aktører finnes også. Partiene er uenige om hvor stor plass de bør ha.
4 # Hva kan skje hvis mange mister tilliten til at skattepengene brukes godt? # Færre vil være villige til å betale # Skolene får flere elever|Eldrebølgen stanser|Staten får mer penger # Velferdsstaten bygger på tillit: Vi betaler fordi vi tror at pengene kommer fellesskapet til gode.
4 # Hvordan kan teknologi møte noen av utfordringene i omsorgen? # Alarmer og sensorer kan gi de ansatte mer tid # Roboter kan ta alle avgjørelser om behandling alene|Teknologi gjør at ingen blir syke|Teknologi er gratis for kommunene # Teknologi kan hjelpe, men den kan ikke erstatte alt. Personvern og menneskelig kontakt må også vurderes.
5 # Et parti lover lavere skatt og flere sykehjem. Hva er det beste spørsmålet å stille? # Hvor skal pengene tas fra? # Hvem er lederen for partiet?|Hvor mange sykehjem finnes i Sverige?|Når ble partiet stiftet? # Velferd må betales. Løftet kan være mulig, men da må noe annet kuttes, eller inntektene øke på en annen måte.
5 # En kommune vil slå sammen to små skoler for å spare. Hvilken liste har de viktigste hensynene? # Skolevei, kvalitet, kostnad og hva elevene mener # Kostnad, for det er det eneste som teller til slutt|Hvilken skole som er eldst og finest|Hva ordføreren selv har gått på # Gode beslutninger veier flere hensyn. Barn har også rett til å bli hørt.
5 # Hvilket tiltak øker skatteinntektene UTEN å øke skattesatsen? # Å hjelpe flere ut i jobb # Å bygge flere svømmehaller|Å øke barnetrygden|Å gi alle en ekstra fridag # Når flere arbeider, blir det flere som betaler skatt, og færre som trenger støtte.
5 # Et land har svært lav skatt, og folk betaler selv for skole og lege. Hva er den mest sannsynlige følgen? # Mulighetene avhenger mer av foreldrenes økonomi # Alle får en bedre skole enn det barn i Norge har|Ingen blir syke, for det er dyrt|Forskjellene mellom folk forsvinner # Folk får beholde mer av lønnen, men må selv ta risikoen. Hva som er best, er et politisk spørsmål.
5 # «Unge i dag bør betale for sin egen pensjon.» Hva er et saklig motargument? # Generasjoner har alltid bidratt til hverandre # Unge er late og bør derfor betale mye mer enn i dag|Eldre bruker ikke velferdstjenester|Pensjon er forbudt å diskutere # De eldre har betalt for skolen til dem som er yngre. Det finnes også gode argumenter for å endre pensjonene, og det diskuteres.
5 # Du skal finne ut om folk i kommunen er fornøyd med eldreomsorgen. Hvilken metode er best? # Spørre tilfeldig valgte brukere og pårørende # Spørre bare lederen for det største sykehjemmet|Telle antall leserbrev i avisen|Spørre vennene dine på skolen # Utvalget må ligne på dem du vil vite noe om. De som skriver leserbrev, er ikke alltid typiske.
5 # Hva er den mest presise påstanden om partienes syn på velferd? # De fleste vil ha den, men ikke på samme måte # Halvparten av partiene vil fjerne all velferd|Alle partier er enige om skattenivået|Bare ett parti har noen gang støttet velferd # Uenigheten handler ofte om nivået på skatten, private tilbud, hvem som skal få, og hva som skal prioriteres.`,
  P: `1 # Skatt er med på å betale for skole og sykehus. # Skole og sykehus i Norge betales bare av gaver.
1 # Barnetrygd er en del av velferdsordningene. # Barnetrygd er en lønn barna får for å gå på skole.
2 # Kommunen har ansvaret for grunnskolen. # Kongen har ansvaret for grunnskolen.
2 # Folketrygden gir støtte ved sykdom, alder og arbeidsledighet. # Folketrygden gir bare støtte til dem som har jobb.
2 # Stortinget vedtar statsbudsjettet. # NAV vedtar statsbudsjettet.
3 # Universelle ordninger gjelder alle i en gruppe. # Universelle ordninger gjelder bare dem med lav inntekt.
3 # Velferdsstaten ble bygd ut steg for steg. # Velferdsstaten ble innført over natten i 1814.
4 # Behovsprøving kan føre til at noen lar være å søke. # Behovsprøving fører til at alle får like mye.
4 # Et høyt antall i arbeid gjør velferden lettere å betale. # Velferden blir lettere å betale når færre arbeider.
5 # Partiene kan være uenige om løsninger og likevel ønske velferd. # Den som vil endre en velferdsordning, er imot all velferd.
5 # Flere eldre er et tegn på at folk lever lenger. # Flere eldre er et tegn på at helsetilbudet er blitt dårligere.`,
  R: `2 # Sett ordningene i den rekkefølgen de kom i Norge. # Sykeforsikring for arbeidere med lav lønn|Alderstrygd for fattige eldre|Barnetrygd|Folketrygden|Rett til barnehageplass # 1909, 1936, 1946, 1967 og 2009.
34 # Slik blir et statsbudsjett til. Sett det i rekkefølge. # Regjeringen lager et forslag|Forslaget blir lagt fram for Stortinget|Partiene forhandler om endringer|Flertallet på Stortinget vedtar budsjettet|Kommuner og etater bruker pengene i året som kommer # Forslaget kommer i oktober, og budsjettet vedtas før jul.
5 # Sett leddene i en mulig årsaksrekke i rekkefølge. # Folk lever lenger og får færre barn|Andelen eldre øker|Flere trenger pleie, mens færre er i arbeidsfør alder|Utgiftene vokser raskere enn skatteinntektene|Politikerne må prioritere eller finne nye løsninger # Hvilke løsninger som er best, er partiene uenige om.`,
  Y: `1 # I en [velferdsstat|enevoldsstat|koloni] får alle skole og helsehjelp. Det betales mest med [skatt|gaver|lån]. # Vi bidrar gjennom arbeidslivet og bruker tilbudene når vi trenger dem.
2 # [Kommunen|Kongen|Høyesterett] driver grunnskolen, mens [staten|naboen|fagforeningen] har ansvar for sykehusene. # Fylkeskommunen har videregående skoler.
3 # Barnetrygd er en [universell|behovsprøvd|privat] ordning. Sosialhjelp er [behovsprøvd|universell|ulovlig]. # Den første gjelder alle barn, den andre bygger på en vurdering av behovet.
4 # Når flere blir [eldre|yngre|rikere] og færre er i [arbeid|skole|ferie], blir det [vanskeligere|enklere|umulig] å betale for velferden. # Det er derfor politikerne diskuterer pensjon, skatt og arbeidsliv.`,
  A: `23 # Koble ordningen til situasjonen den er laget for. # sykepenger = du har brukket armen og kan ikke jobbe|dagpenger = bedriften du jobbet i, har gått konkurs|alderspensjon = du er 70 år og har sluttet å jobbe|foreldrepenger = du er hjemme med en baby|sosialhjelp = du har ingen inntekt og ingen sparepenger
45 # Koble forslaget til en mulig ulempe. # høyere skatt = folk får mindre å bruke selv|høyere pensjonsalder = slitsomme yrker blir vanskeligere|mer behovsprøving = noen skammer seg og lar være å søke|flere private tilbud = penger kan avgjøre hvem som får best hjelp|mer teknologi i omsorgen = noen får mindre kontakt med mennesker`,
  S: [
    { g: "123", sp: "Hvem har hovedansvaret i Norge?", sp1: "Hvem har hovedansvaret?", k: ["Kommunen", "Fylkeskommunen", "Staten"], t: `0 # Grunnskole # Kommunen driver barneskoler og ungdomsskoler
0 # Barnehager # Kommunen har ansvaret, også der private driver
0 # Sykehjem # Eldreomsorg er kommunens oppgave
0 # Fastlegeordningen # Kommunen skal sørge for fastleger
0 # Brannvesen # Kommunen har ansvaret for brannvernet
1 # Videregående skoler # Fylkeskommunen driver de videregående skolene
1 # Busser i fylket # Kollektivtransport er fylkeskommunens ansvar
1 # Fylkesveier # De eies av fylkeskommunen
2 # Sykehus # Staten eier dem gjennom helseforetakene
2 # Politi # Politiet hører til staten
2 # Folketrygden # Staten har ansvaret, og NAV betaler ut
2 # Forsvaret # Forsvaret er alltid statens ansvar` },
    { g: "345", sp: "Er dette et argument for at alle skal få støtten, eller for at den skal behovsprøves?", sp1: "Argument for «til alle» eller for behovsprøving?", k: ["Til alle", "Behovsprøves"], hint: "Handler argumentet om fellesskap og enkelhet, eller om å treffe dem som trenger det mest?", t: `0 # «Ingen skal måtte bevise at de er fattige.» # Dette handler om verdighet
0 # «Det blir enklere når ingen må fylle ut skjemaer.» # Lik støtte til alle krever mindre kontroll
0 # «Folk støtter ordninger de selv får noe av.» # Brede ordninger får bred støtte
0 # «Barna får støtten uansett hvordan foreldrene ordner seg.» # Ingen barn faller mellom to stoler
0 # «De som har mye, betaler alt mer i skatt.» # Da kan støtten være lik for alle
1 # «De rike trenger ikke pengene.» # Støtten bør gå dit den gjør mest nytte
1 # «Med samme beløp kan vi gi mer til dem som har minst.» # Pengene konsentreres om færre
1 # «Staten må prioritere når budsjettet er trangt.» # Behovsprøving kan spare penger
1 # «Forskjellene blir mindre når bare de med lite får.» # Støtten virker sterkere utjevnende
1 # «Støtte skal være et sikkerhetsnett, ikke en bonus.» # Støtten er ment for den som trenger det` }
  ],
  rask: `Folketrygden # 1967 # 1909|1936|2009
Barnetrygd innført # 1946 # 1905|1967|1989
Driver grunnskolen # kommunen # staten|fylket|NAV
Eier sykehusene # staten # kommunen|fylket|FN
Driver videregående # fylket # staten|kommunen|NAV
Vedtar budsjettet # Stortinget # NAV|kongen|politiet
Mistet jobben # dagpenger # pensjon|barnetrygd|stipend
For syk til å jobbe # sykepenger # dagpenger|pensjon|lønn
Inntekt som gammel # pensjon # stipend|dagpenger|lønn
Får alle, uansett lønn # universell # behovsprøvd|privat|ulovlig
Bare ved lav inntekt # behovsprøvd # universell|frivillig|privat
Betaler ut støtten # NAV # NATO|NRK|LO
Penger til fellesskapet # skatt # lønn|pensjon|arv
Flere eldre # eldrebølgen # babyboom|inflasjon|streik`
});

/* ============================== NATURRESSURSER OG VEKST ============================== */
FIG.olje = () => F.utvikling([[1975, 11], [1980, 28], [1990, 95], [2000, 181], [2010, 104], [2020, 98]], { enhet: "Millioner kubikkmeter olje per år (avrundet)", farge: "brun" });
FIG.fossby = () => kilde("Før bodde det noen få gårdsfolk her. Nå er det fabrikk, skole, butikker og arbeid til flere hundre. Men fossen, som man hørte helt til kirken, er nesten stille.", "avis", "Reisebrev fra en industribygd, " + LAGET, "omtrent 1915");
FIG.konses = () => kilde("Et privat selskap kan få lov til å bygge kraftverk i fossen. Men når avtalen går ut, skal staten overta anlegget uten å betale.", "lov", "Forenklet etter reglene om hjemfall", "tidlig på 1900-tallet");
FIG.sild = () => kilde("Med det nye utstyret tok vi på én natt det far brukte en hel vinter på. Så kom året da vi ikke fant sild i det hele tatt.", "intervju", "Pensjonert fisker, " + LAGET, "om 1960-årene");
FIG.fond = () => F.flyt(["Olje og gass selges", "Staten får skatt og utbytte", "Pengene går inn i fondet", "Fondet kjøper andeler i selskaper i utlandet", "Staten bruker en liten del hvert år"], { farger: ["brun", "bla", "gronn", "lilla", "oransje"] });
FIG.mote = () => kilde("Taler 1: «Gruven gir hundre arbeidsplasser til bygda.»\nTaler 2: «Fjorden er grunnlaget for fisket vårt.»\nTaler 3: «Mineralene trengs til vindmøller og elbiler.»", "Folkemøte", "Tre innlegg, " + LAGET);
samf({
  id: "sf9-ressurser", navn: "Naturressurser og vekst", ikon: "🛢️", om: "Fisk, fosser og olje: teknologi, rikdom og ansvar.",
  forklar: () => [
    { t: "Folk her i landet har levd av naturen i tusenvis av år. **Teknologi** avgjør hva som blir en **ressurs**. En foss var et vakkert syn og en møllekraft, helt til noen lærte å lage strøm av den.", f: F.tidslinje([[1905, "Fossekraft og industri", "bla"], [1969, "Oljefunn", "brun"], [1977, "200 mils sone", "gronn"], [1990, "Oljefondet", "lilla"]]) },
    { t: "**Fosser:** Rundt 1905 kom nye industristeder som Rjukan og Odda, med mye utenlandsk kapital. Stortinget laget **konsesjonslover** og regler om **hjemfall**: Etter en viss tid skulle kraftverkene bli statens.", f: F.kart("norge", { punkt: [STED("Rjukan", "rod", "h"), STED("Odda", "rod", "v")] }) },
    { t: "**Olje:** I 1969 ble det funnet store mengder olje på Ekofisk i Nordsjøen. Norge hentet kunnskap fra utlandet, men staten sikret seg kontroll og det meste av inntektene gjennom skatt og eget selskap. Diagrammet viser oljeproduksjonen.", f: FIG.olje() },
    { t: "**Oljefondet** ble opprettet i 1990. Tanken er at også framtidige generasjoner skal ha glede av pengene, og at norsk økonomi ikke skal bli for avhengig av olje.", f: FIG.fond() },
    { t: "**Fisk:** Silda i Norskehavet forsvant nesten på slutten av 1960-tallet. Nytt utstyr gjorde det mulig å ta mer enn havet tålte, og få regler stanset det. Det tok rundt 20 år før bestanden kom tilbake. I dag bruker Norge **kvoter**.", f: F.flyt(["Ny teknologi", "Større fangster", "Bestanden faller sammen", "Regler og kvoter", "Bestanden vokser igjen"], { farger: ["bla", "oransje", "rod", "lilla", "gronn"] }) },
    { t: "**Bærekraft** har tre sider: natur, samfunn og økonomi. De virker på hverandre, og kan trekke i ulike retninger. **Huskeregel:** Spør hvem som tjener på det, hvem som betaler prisen, og hva som er igjen til dem som kommer etter.", f: spalter([["Natur", "gronn", ["Tåler naturen det?"]], ["Samfunn", "bla", ["Er det rettferdig? Får folk arbeid?"]], ["Økonomi", "oransje", ["Lønner det seg over tid?"]]]) }
  ],
  H: `1905 # Fosseindustrien tar fart # Norsk Hydro ble stiftet for å lage kunstgjødsel med vannkraft
1917 # Regler om hjemfall # Stortinget vedtok nye regler for hvem som kunne eie og bruke fossene
1969 # Oljefunnet på Ekofisk # det ble funnet store mengder olje på Ekofisk
1972 # Statoil blir opprettet # staten opprettet sitt eget oljeselskap
1977 # Økonomisk sone på 200 mil # Norge fikk rett til å styre fisket 200 nautiske mil ut fra kysten
1990 # Oljefondet # Stortinget vedtok loven om et fond for oljepengene
2015 # Bærekraftsmålene # FN vedtok 17 mål for en bærekraftig utvikling`,
  B: `1 # naturressurs # noe i naturen som mennesker kan bruke # naturressurser|naturressursen
1 # fornybar # en ressurs som fylles på igjen av seg selv # fornybar ressurs|fornybart
12 # kvote # et tak for hvor mye man får fiske # kvoter|kvoten
2 # industri # produksjon av varer i fabrikker # industrien
2 # oljefondet # sparepengene staten har fra olje og gass # Statens pensjonsfond utland|pensjonsfondet
2 # overfiske # å ta mer fisk enn bestanden tåler # overfisket|overfisking
3 # konsesjon # tillatelse fra staten til å utnytte en ressurs # konsesjonen
3 # hjemfall # at staten overtar et kraftverk når avtalen går ut # hjemfallsrett
3 # bærekraft # å dekke behovene i dag uten å ødelegge for dem som kommer etter # bærekraftig utvikling|bærekraftig
3 # økonomisk sone # et havområde der et land bestemmer over ressursene # =
4 # råvare # et materiale som ikke er bearbeidet, og som andre varer lages av # råvarer|råvaren
4 # allmenningens tragedie # at en felles ressurs ødelegges når alle tar litt for mye # =`,
  Q: `1 # Hvilken av disse ressursene er fornybar? # Vannkraft # Olje|Naturgass|Kull # Vannet kommer tilbake som regn og snø. Olje, gass og kull tar millioner av år å danne.
1 # Hva ble funnet på Ekofisk i 1969? # Olje # Gull|Sild|Kobber # Ekofisk i Nordsjøen var det første store norske oljefunnet.
1 # Hva brukte de nye fabrikkene rundt 1905 som energi? # Strøm fra fosser # Olje fra Nordsjøen|Varme fra solceller|Strøm fra vindmøller på havet # Fossene ga billig strøm, og fabrikkene ble bygd nær dem.
1 # Hva er oljefondet? # Statens sparepenger fra olje og gass # En konto alle nordmenn kan ta penger fra|Et selskap som leter etter olje|En skatt på bensin # Pengene er plassert i selskaper, eiendom og lån i mange andre land.
1 # Hva er overfiske? # Å ta mer fisk enn bestanden tåler # Å fiske langt fra land|Å fiske om natten|Å selge fisk til utlandet # Når for lite fisk får gyte, blir bestanden mindre for hvert år.
1 # Hvilket sted vokste fram rundt kraft og industri? # Rjukan # Kautokeino|Eidsvoll|Elverum # Rjukan i Telemark ble bygd opp rundt Norsk Hydro fra 1907.
1 # Hva er en kvote i fisket? # Et tak på hvor mye man får ta # En avgift på fiskebåter|En pris på torsk|Et mål på hvor stor fisken er # Kvotene bygger på råd fra forskere og avtaler med andre land.
1 # Hvilken sak gjorde at Norge fikk mer kontroll over fisket i 1977? # Den økonomiske sonen på 200 mil # Oppløsningen av unionen|Byggingen av oljefondet|Innføringen av folketrygden # Innenfor sonen er det Norge som bestemmer over fisk og andre ressurser.
2 # Hva var hjemfall? # At staten overtok kraftverket når avtalen gikk ut # At arbeiderne fikk reise hjem hver helg|At vannet ble ledet tilbake i fossen|At fabrikken ble flyttet til utlandet # Regelen skulle sikre at fossene ikke for alltid ble eid av private eller utenlandske selskaper.
2 # Hvorfor lå mange av de første industristedene ved fosser? # Strøm kunne ikke sendes så langt # Fabrikkene måtte ha drikkevann|Turister ville se fabrikkene|Det var forbudt å bygge i byer # Det var dyrt å føre strøm over lange avstander. Derfor kom fabrikken til kraften.
2 # Hvilket år ble loven om oljefondet vedtatt? # 1990 # 1969 ~ Da ble oljen på Ekofisk funnet.|1905|2015 # De første pengene ble satt inn i 1996.
2 # Hva het det statlige oljeselskapet som ble opprettet i 1972? # Statoil # Norsk Hydro|NAV|Kings Bay # Staten ville bygge opp egen kunnskap og få en stor del av inntektene. Selskapet har senere byttet navn.
2 # Hvorfor investeres oljefondet i utlandet? # For at økonomien i Norge ikke skal bli for presset # Fordi norske banker ikke tar imot penger|Fordi loven krever at pengene er hemmelige|Fordi andre land eier halvparten av oljen # For mye penger inn i landet på én gang kan gi høye priser og gjøre det vanskelig for annet næringsliv.
2 # Hva var Norsk Hydros viktigste vare i starten? # Kunstgjødsel # Bensin|Hermetikk|Tømmer # Med mye strøm kunne de hente nitrogen fra luften. Gjødsel ga større avlinger.
2 # Hva skjedde med silda på slutten av 1960-tallet? # Bestanden brøt nesten helt sammen # Den ble dobbelt så stor|Den ble fredet av FN|Den flyttet inn i elvene # Fangstene var langt større enn det bestanden tålte. Mange kystsamfunn mistet inntektene.
2 # Hvilke tre sider har bærekraftig utvikling? # Natur, samfunn og økonomi # Land, hav og luft|Fortid, nåtid og framtid|Olje, fisk og vannkraft # En løsning er mest bærekraftig når den tar hensyn til alle tre.
2 # Hvilken næring vokste kraftig langs kysten fra 1970-tallet? # Lakseoppdrett # Hvalfangst|Seilskipsbygging|Tranproduksjon # Oppdrett er blitt en av Norges største eksportnæringer. Den har også utfordringer, som lakselus og rømming.
3 # Hvorfor ville politikerne ha konsesjonslover for fossene? # Rikdommen skulle komme hele landet til gode # Utlendinger skulle få kjøpe alle fossene|Fossene skulle vernes mot all bruk|Fabrikkene skulle bygges bare i Oslo # Mange fosser var i ferd med å bli kjøpt av utenlandske selskaper. Stortinget ville sikre kontroll over naturressursene.
3 # Hvordan kunne ny teknologi føre til at silda forsvant? # Den gjorde det mulig å finne og ta hele stimer # Den gjorde fisken syk|Den gjorde det dyrere å fiske|Den skremte silda opp i elvene # Kraftblokk, større nøter og ekkolodd gjorde fisket mye mer effektivt. Reglene hang etter.
3 # Hvorfor er en felles ressurs lett å ødelegge? # Hver enkelt tjener på å ta litt mer # Ingen har lov til å bruke den|Alle vil helst spare til neste år|Den tilhører alltid staten # Tar jeg mindre, kan naboen ta mer. Derfor trengs avtaler som gjelder alle.
3 # Hva mener vi med at oljepenger skal gå til framtidige generasjoner? # Olje kan bare brukes opp én gang # Barn har ikke lov til å bruke olje|Oljen blir mer fornybar med tiden|Framtidige generasjoner må betale for oljen # Når oljen er pumpet opp, er den borte. Fondet gjør en ressurs som tar slutt, til en formue som kan vare.
3 # Hva var forskjellen på fossekraften i 1905 og oljen i 1970? # Staten tok en mye større rolle i oljen fra starten # Oljen krevde ikke noe kapital fra utlandet|Fossekraften var ikke lønnsom for noen|Oljen var fornybar, og fossekraften var det ikke # Erfaringene med fossene var en viktig grunn til at staten ville ha kontroll med oljen.
3 # Hvordan forandret industristedene livet til folk? # Flere fikk fast lønn, men ble avhengige av én bedrift # Alle flyttet tilbake til gårdene etter arbeidstid|Arbeiderne eide fabrikkene sammen|Folk sluttet å gå på skole # Lønn ga nye muligheter. Men hvis bedriften la ned, rammet det hele stedet.
3 # Hvorfor holder det ikke at Norge alene passer på fisken? # Fisken svømmer mellom havområdene til flere land # Norge har ikke lov til å ha kvoter|Fisken lever bare utenfor norske områder|Andre land har ikke fiskebåter # Norge avtaler kvoter med blant annet Russland, EU, Storbritannia, Island og Færøyene.
3 # Hva er en ulempe ved å tjene mye på én råvare? # Landet blir sårbart når prisen faller # Landet får for mange ulike yrker|Prisen på råvaren stiger alltid|Andre land slutter å handle med det # Da oljeprisen falt i 2014, mistet mange på Vestlandet jobben. Derfor vil politikere ha flere ben å stå på.
4 # Hva viser diagrammet om norsk oljeproduksjon? # Den var høyest rundt år 2000 # Den har økt hvert år siden 1975|Den var høyest i 1980|Den stanset helt i 2010 # Kurven stiger til omtrent 2000 og faller etterpå. Gassproduksjonen er ikke med i dette diagrammet. # Hvor ligger toppen på kurven? # olje
4 # Hvilke to sider av utbyggingen får kilden fram? # Arbeid og vekst, men tap av natur # Arbeidsledighet og fraflytting|Bedre vei, men dårligere skole|Rikere bønder, men flere fossefall # Forfatteren beskriver både det nye livet og fossen som er blitt stille. # Hva har kommet, og hva er borte? # fossby
4 # Hvem tjente på denne regelen på lang sikt? # Fellesskapet, som overtok kraftverkene # Selskapene, som fikk pengene tilbake|Bøndene, som fikk fossen tilbake|Andre land, som kjøpte strømmen # Selskapene fikk tjene penger i avtaletiden, ofte 60 til 80 år. Etterpå tilhørte verdiene fellesskapet. # Hva skjer når avtalen går ut? # konses
4 # Hvilken årsakssammenheng viser kilden? # Bedre utstyr førte til at bestanden ble fisket ned # Bedre utstyr førte til mer sild i havet|Færre fiskere førte til at silda forsvant|Dårlig vær førte til at utstyret ble bedre # Fiskeren forteller om fangster som vokste kraftig, og så ble borte. # Hva skjedde først, og hva skjedde etterpå? # sild
4 # Hvordan hindrer fondet at pengene tar slutt? # Bare en liten del brukes hvert år # Pengene ligger i kontanter i en bank|Alle innbyggere får hver sin del|Olje pumpes tilbake til Nordsjøen # Handlingsregelen sier at staten over tid skal bruke omtrent det fondet er ventet å tjene. Resten blir stående. # Se på det siste leddet. # fond
4 # Hvilken side av bærekraft legger hver taler mest vekt på? # Den første på økonomi, den andre på natur # Den første på natur, den andre på økonomi|Alle tre bare på natur|Alle tre bare på økonomi # Taler 1 snakker om arbeid, og taler 2 om fjorden, som også er næringsgrunnlag. Taler 3 peker på at klimatiltak selv trenger råvarer. # Finn det viktigste ordet i hvert innlegg. # mote
4 # Hvordan henger naturressurser og velferdsstat sammen i Norge? # Inntekter fra ressursene har bidratt til fellesgoder # Velferden startet først da oljen ble funnet|Alle velferdsordninger er betalt av fiskere|Oljen gjorde at folk slapp å betale skatt # Pass på: Folketrygden kom før oljen, i 1967. Skatt på arbeid er fortsatt den viktigste kilden til velferd.
4 # Hvordan kan teknologi både skape og løse et problem? # Ekkolodd ga overfiske, men hjelper også forskerne å telle # Teknologi skaper bare problemer for naturen|Teknologi løser alle problemer til slutt|Ekkolodd har aldri hatt noe med fiske å gjøre # Det er bruken og reglene som avgjør. Samme verktøy kan brukes til fangst og til vern.
5 # Et land finner store mengder av et sjeldent mineral. Hva kan det lære av Norges erfaring? # Lag regler tidlig, og spar noe av inntektene # Selg alt raskt til ett selskap|Bruk alle pengene det første året|Vent med regler til problemene kommer # Konsesjonslover, skatt og fond ga Norge kontroll. Men land er ulike, og oppskriften må tilpasses.
5 # En bygd kan få en fabrikk med 200 arbeidsplasser, men en verneverdig elv blir lagt i rør. Hva kjennetegner en god beslutning? # At fordeler, ulemper og alternativer er undersøkt først # At den som eier fabrikken, bestemmer alene|At det går fort, så ingen rekker å protestere|At naturen alltid må vike for arbeid # Gode beslutninger ser på alle sidene av bærekraft, og de som blir berørt, må bli hørt.
5 # «Norge ble rikt bare på grunn av flaks.» Hva er den beste innvendingen? # Ressursene betydde mye, men det gjorde også valgene # Norge var alt verdens rikeste land i 1814|Flaks finnes ikke i historien|Norge har ingen naturressurser # Flere land har hatt mye olje uten at folk flest fikk del i det. Lover, tillit og kunnskap spilte en stor rolle.
5 # Klimaforskere sier at verden må bruke mindre olje og gass. Hva er Norges dilemma? # Inntekter og arbeid i dag mot klimaet framover # Om olje finnes i Nordsjøen eller ikke|Om fondet skal telles i kroner eller euro|Om vannkraft er fornybart eller ikke # Partiene er uenige om hvor raskt omstillingen bør gå, og hva som skal komme i stedet.
5 # Hvilken situasjon er et eksempel på det samme problemet som med silda? # Alle pumper vann fra samme brønn til den går tom # En bonde sår nytt korn hvert år|En kommune bygger en ny skole|En familie setter penger i banken # Alle tar litt for mye av noe felles, og til slutt taper alle. Løsningen er regler som gjelder for alle.
5 # Hvilket spørsmål bør du stille til en rapport om en ny gruve, laget av selskapet som vil bygge den? # Hvilke ulemper er ikke nevnt? # Hvilken farge har rapporten?|Hvor mange sider er det i den?|Er rapporten skrevet med stor skrift? # Selskapet har en interesse i saken. Rapporten kan inneholde riktige tall, men utvalget må vurderes.
5 # Hva er det beste argumentet for at dagens generasjon bør spare noe av inntektene? # De som kommer etter, får ikke del i oljen selv # Penger blir alltid verdt mer med tiden|Folk i dag har ingen behov|Oljen kan pumpes opp igjen senere # Dette handler om rettferdighet mellom generasjoner, en viktig tanke i bærekraftig utvikling.`,
  P: `1 # Olje er en ikke-fornybar ressurs. # Olje er en fornybar ressurs.
1 # Kvoter skal hindre overfiske. # Kvoter skal gjøre at det fiskes mest mulig.
2 # Folketrygden kom før de store oljeinntektene. # Oljeinntektene var grunnen til at folketrygden ble innført.
2 # Ekofisk ligger i Nordsjøen. # Ekofisk ligger ved Lofoten.
2 # Rjukan og Odda vokste fram rundt vannkraft og industri. # Rjukan og Odda vokste fram rundt oljeindustrien.
3 # Fondet skal komme både dagens og framtidens innbyggere til gode. # Fondet skal brukes opp av dem som lever nå.
3 # Nytt utstyr var en viktig årsak til at silda nesten forsvant. # Silda forsvant fordi fiskerne sluttet å fiske.
4 # Industri kan gi arbeid og samtidig skade naturen. # Industri er enten bare bra eller bare dårlig.
4 # Erfaringene med fossene påvirket hvordan staten styrte oljen. # Staten hadde ingen erfaring med naturressurser da oljen ble funnet.
5 # Også fornybar energi kan føre til inngrep i naturen. # Fornybar energi påvirker aldri naturen.
5 # Bærekraft kan kreve at vi veier hensyn mot hverandre. # Bærekraft betyr at naturen aldri kan brukes.`,
  R: `23 # Sett hendelsene i norsk ressurshistorie i rekkefølge. # Fabrikker bygges ved fossene|Stortinget vedtar regler om hjemfall|Sildebestanden bryter sammen|Oljen på Ekofisk blir funnet|Norge får økonomisk sone på 200 mil|Oljefondet blir opprettet # Fra 1905 til 1990. Silda brøt sammen på slutten av 1960-tallet, og oljen på Ekofisk ble funnet høsten 1969.
45 # Sett leddene i rekkefølge, fra funn til fellesgode. # Selskaper leter etter olje med tillatelse fra staten|De finner olje og bygger plattformer|Oljen blir solgt til andre land|Staten krever inn skatt av overskuddet|Pengene settes i et fond|En liten del brukes på statsbudsjettet hvert år # Slik er en ressurs i havbunnen blitt til fellesgoder.`,
  Y: `1 # Vannkraft er [fornybar|ikke-fornybar|giftig], mens olje er [ikke-fornybar|fornybar|uendelig]. # Vannet kommer tilbake med regnet. Oljen gjør ikke det.
2 # Oljen på Ekofisk ble funnet i [1969|1905|1814]. I 1990 vedtok Stortinget å lage et [fond|parti|kraftverk] for pengene. # Fondet er statens langsiktige sparing.
3 # Uten [kvoter|plattformer|konsulater] kan hver båt tjene på å ta mer. Til slutt blir bestanden [ødelagt|større|fredeligere], og [alle|ingen|bare én] taper. # Dette er grunnen til at fisket må reguleres.
4 # Erfaringene med [fossene|unionen|okkupasjonen] gjorde at staten ville ha [kontroll|mindre ansvar|ingen inntekter] da oljen ble funnet. # Konsesjon og hjemfall ble en modell for å tenke om naturressurser.`,
  A: `23 # Koble stedet til næringen det er kjent for. # Rjukan = kunstgjødsel og vannkraft|Ekofisk = olje|Narvik = utskiping av jernmalm|Lofoten = torskefiske om vinteren|Røros = kobbergruver i gamle dager
45 # Koble tiltaket til problemet det skal løse. # kvoter = for mye fisk blir tatt|hjemfall = private kan eie fossene for alltid|oljefondet = pengene kan bli brukt opp på kort tid|rensing av utslipp = industrien forurenser fjorden|økonomisk sone = fremmede båter kan fiske fritt nær kysten`,
  S: [
    { g: "123", sp: "Fornybar eller ikke-fornybar ressurs?", sp1: "Fornybar eller ikke-fornybar?", k: ["Fornybar", "Ikke-fornybar"], t: `0 # Vannkraft # Vannet kommer tilbake med regn og snø
0 # Vindkraft # Vinden tar ikke slutt
0 # Solenergi # Sola sender ut energi hele tiden
0 # Skog som blir plantet på nytt # Den er fornybar når det ikke hogges mer enn det som vokser
0 # Torsk # Bestanden er fornybar hvis vi ikke tar for mye
1 # Olje # Oljen har brukt millioner av år på å bli til
1 # Naturgass # Gassen er dannet over millioner av år
1 # Kull # Kull er rester av gamle planter
1 # Jernmalm # Malmen vokser ikke ut igjen, men jern kan gjenvinnes
1 # Kobber i en gruve # Gruven kan bli tom, men metallet kan gjenvinnes` },
    { g: "45", sp: "Hvilken side av bærekraft handler argumentet mest om?", sp1: "Natur, samfunn eller økonomi?", k: ["Natur", "Samfunn", "Økonomi"], hint: "Handler det om dyr og miljø, om mennesker og rettferdighet, eller om penger?", t: `0 # «Elva er et av de siste stedene der arten gyter.» # Argumentet verner en art
0 # «Utslippene gjør havet surere.» # Argumentet handler om miljøet i havet
0 # «Myra lagrer karbon.» # Myra er viktig for klimaet
1 # «Reineierne mister beitet de alltid har brukt.» # Argumentet handler om rettigheter og kultur
1 # «Ungdommen får en grunn til å bli boende.» # Argumentet handler om livet i lokalsamfunnet
1 # «De som bor nærmest, må få være med og bestemme.» # Argumentet handler om medvirkning
2 # «Prosjektet gir overskudd først om tjue år.» # Argumentet handler om lønnsomhet
2 # «Strømprisen avgjør om fabrikken kan gå rundt.» # Argumentet handler om utgifter
2 # «Eksporten gir landet store inntekter.» # Argumentet handler om inntekter` }
  ],
  X: [
    [[1, 2, 3], .6, stedK("norge", ["Rjukan", "Odda", "Narvik", "Stavanger", "Svolvær", "Røros"], [["Rjukan", "Trykk på industristedet i Telemark der Norsk Hydro bygde kraftverk og fabrikk.", "Rjukan ligger i Telemark. Stedet står på UNESCOs verdensarvliste."], ["Odda", "Trykk på industristedet innerst i Hardanger på Vestlandet.", "Odda ligger ved Sørfjorden i Hardanger."], ["Narvik", "Trykk på byen der jernmalm fra Sverige blir skipet ut.", "Malmbanen går fra Kiruna i Sverige til Narvik."], ["Stavanger", "Trykk på byen på Sør-Vestlandet som gjerne kalles oljehovedstaden.", "Mange oljeselskaper har hovedkontor i Stavanger."], ["Svolvær", "Trykk på byen i Lofoten, der det store vinterfisket etter torsk foregår.", "Svolvær ligger i Lofoten."]])]
  ],
  rask: `Olje på Ekofisk # 1969 # 1905|1945|1990
Oljefondet # 1990 # 1905|1969|1814
Økonomisk sone # 200 mil # 2 mil|20 mil|2000 mil
Tak for fisket # kvote # veto|toll|lønn
Tillatelse fra staten # konsesjon # koalisjon|konvensjon|revolusjon
Staten overtar fossen # hjemfall # fossefall|overfall|frafall
Energi fra fossen # vannkraft # olje|kull|naturgass
Fylles på igjen # fornybar # fossil|statisk|privat
Kollapset i 1960-årene # sild # torsk|laks|olje
Industristed i Telemark # Rjukan # Narvik|Alta|Bodø
Oljehovedstaden # Stavanger # Tromsø|Hamar|Rjukan
Å ta for mye fisk # overfiske # oppdrett|kvote|hjemfall
Natur, samfunn og … # økonomi # idrett|kunst|religion
Dyrker laks i merder # oppdrett # jakt|hjemfall|gruvedrift`
});

/* ============================== MANGFOLD ============================== */
FIG.kloe = () => kilde("Hjemme er jeg den norske. På skolen er jeg den fra Vietnam. På fotballbanen er jeg bare keeper. Alle tre stemmer.", "dagbok", "Elev på 15 år, " + LAGET);
FIG.tilsett = () => F.tabell([["Tenkt undersøkelse", "Sendte søknader", "Innkalt til intervju"], ["Navn som er vanlige i Norge", "100", "32"], ["Navn som er mindre vanlige i Norge", "100", "24"]]);
FIG.klage = () => kilde("Jeg spør ikke om å slippe unna. Jeg spør om jeg kan bytte vakt den dagen vi feirer, og ta julaften i stedet.", "brev", "Butikkansatt, " + LAGET);
FIG.sprk = () => F.soyler([["Bare norsk", 14], ["To språk", 9], ["Tre eller flere", 4]], { enhet: "elever", steg: 5 });
FIG.debatt9 = () => kilde("Innlegg A: «Alle bør følge de samme reglene, ellers blir det urettferdig.»\nInnlegg B: «Noen ganger må regelen tilpasses for at alle skal kunne være med.»", "avis", "Debattside, " + LAGET);
const MFRI = {
  1: ["Skriv om en mat, en høytid eller en tradisjon som betyr noe for deg eller for noen du kjenner. Forklar hvorfor den er viktig.", "Hos oss lager vi alltid lefser i november. Oldemor lærte det til mormor, og mormor lærte det til meg. Det betyr noe fordi vi er sammen, og fordi jeg får høre historier fra da de var små.", 25, ["Jeg har fortalt hva tradisjonen er", "Jeg har forklart hvorfor den betyr noe"]],
  2: ["Skriv om en gang to mennesker kan misforstå hverandre fordi de har ulike vaner. Hva kan de gjøre?", "En gjest tar av seg skoene, mens en annen beholder dem på. Begge tror de er høflige. Hvis de sier hva de er vant til, blir det enklere. Man kan også spørre: Hvordan gjør dere det her? Da slipper noen å bli flau eller sint.", 35, ["Jeg har beskrevet en konkret situasjon", "Jeg har forklart hvorfor begge kan mene det godt", "Jeg har foreslått en løsning"]],
  3: ["En skole vurderer om elever skal få fri på egne høytider. Skriv ett argument for og ett argument mot, og forklar begge.", "Et argument for er at det gir likeverd. Elever som feirer jul, har fri uten å søke, mens andre må velge mellom familien og skolen. Et argument mot er at mye fravær kan gjøre det vanskelig å følge undervisningen, særlig før prøver. En løsning kan være noen fridager man kan søke om, og at læreren unngår store prøver på de dagene.", 50, ["Jeg har med ett argument for og ett mot", "Jeg har begrunnet begge argumentene", "Jeg omtaler begge sider med respekt"]],
  4: ["Drøft: Kan et samfunn ha både sterke felles regler og stort mangfold? Bruk minst ett eksempel.", "Ja, men det krever at vi skiller mellom regler som er helt nødvendige, og vaner som bare er vanlige. Lover om vold, skolegang og likestilling må gjelde alle. Hva folk spiser, tror på eller feirer, kan være ulikt. Et eksempel er militæret, der soldater kan bruke religiøst hodeplagg som passer til uniformen. Da er oppgaven den samme, mens klærne er litt ulike. Utfordringen er at folk kan være uenige om hvor grensen går, og derfor må den diskuteres.", 60, ["Jeg har drøftet, ikke bare ment noe", "Jeg har brukt et konkret eksempel", "Jeg har vist en mulig utfordring"]],
  5: ["Et nabolag har fått mange nye innbyggere, og noen sier at «ingen kjenner hverandre lenger». Skriv et forslag til kommunen. Begrunn tiltakene.", "Jeg foreslår tre tiltak. For det første bør skolen holde åpent om kvelden, slik at folk kan møtes uten å betale. For det andre bør kommunen støtte aktiviteter der folk gjør noe sammen, for eksempel matlaging, sykkelreparasjon og turneringer, for da trenger man ikke være flink i norsk for å delta. For det tredje bør beboerne selv være med på å bestemme hva pengene går til. En ulempe er at tilbud koster penger, og at de som trenger dem mest, ikke alltid kommer. Derfor bør noen banke på dører og invitere. Hvis folk kjenner hverandre, blir det også lettere å løse konflikter.", 70, ["Jeg har foreslått konkrete tiltak", "Jeg har begrunnet hvert tiltak", "Jeg har nevnt en ulempe eller en utfordring", "Jeg skriver uten å gi en gruppe skylden"]]
};
samf({
  id: "sf9-mangfold", navn: "Mangfold", ikon: "🧩", om: "Likheter, ulikheter, muligheter og utfordringer.", lang: true, uprovd: true,
  forklar: () => [
    { t: "**Mangfold** handler om mer enn hvor folk kommer fra. Vi er også ulike i alder, språk, tro, kjønn, legning, funksjonsevne, økonomi og interesser. Alle har flere sider på en gang.", f: FIG.kloe() },
    { t: "Norge har alltid hatt mangfold: samer, nasjonale minoriteter, handelsfolk og håndverkere fra andre land. På 1960- og 1970-tallet kom arbeidere fra blant annet Pakistan, Tyrkia og det som da var Jugoslavia. Senere kom mange flyktninger, og fra 2004 mange arbeidere fra Polen og Baltikum.", f: F.tidslinje([[1967, "Arbeidere"], [1975, "Innvandringsstopp", "rod"], [1992, "Flyktninger fra Bosnia", "oransje"], [2004, "EU får flere land", "gronn"], [2022, "Flyktninger fra Ukraina", "lilla"]]) },
    { t: "**Tre ord som lett blandes.** Alle handler om hvordan grupper lever sammen. Forskjellen er om du får delta, og om du får beholde ditt eget.", f: spalter([["Assimilering", "rod", ["Du må legge bort ditt eget for å høre til"]], ["Integrering", "gronn", ["Du deltar i samfunnet og kan beholde ditt eget"]], ["Segregering", "graa", ["Grupper lever atskilt fra hverandre"]]]) },
    { t: "**Muligheter og utfordringer.** Ulike erfaringer gir flere språk, ideer og løsninger. Samtidig kan det oppstå misforståelser, diskriminering og uenighet om verdier. Begge deler er sant, og ingen gruppe har skylden alene." },
    { t: "**Hva sier loven?** Likestillings- og diskrimineringsloven forbyr å behandle folk dårligere på grunn av blant annet kjønn, etnisitet, religion, funksjonsnedsettelse, legning eller alder. Friheten har også grenser: Ingen kan bruke tradisjon eller religion som grunn til å bryte loven eller ta fra andre friheten deres." },
    { t: "**Når du drøfter mangfold:** Snakk om situasjoner og regler, ikke om «sånne folk». Bruk ordene folk selv bruker. Spør deg: Ville jeg sagt det slik hvis personen satt ved siden av meg?" }
  ],
  B: `1 # mangfold # at mennesker i et samfunn er forskjellige på mange måter # mangfoldet
1 # identitet # hvem du opplever at du er # identiteten
12 # fordom # en mening om en gruppe uten at man kjenner menneskene # fordommer
2 # integrering # å delta i samfunnet og samtidig kunne beholde sin egen kultur # integreringen|integrasjon
2 # assimilering # å måtte legge bort sin egen kultur for å høre til # assimilasjon|assimileringen
2 # flyktning # en person som har måttet forlate landet sitt på grunn av krig eller forfølgelse # flyktninger|flyktningen
3 # segregering # at grupper lever atskilt fra hverandre # segregeringen
3 # norm # en uskrevet regel for hvordan man bør oppføre seg # normer|normen
3 # tilrettelegging # å fjerne hindringer, så flere kan delta # tilrettelegge|tilretteleggingen
4 # majoritetskultur # kulturen som de fleste i et samfunn deler # majoritetskulturen
4 # medvirkning # å få være med og påvirke avgjørelser som gjelder deg # medvirke`,
  Q: `1 # Hva betyr mangfold i et samfunn? # At folk er forskjellige på mange måter # At alle har akkurat den samme bakgrunnen|At det bor mange i landet|At det finnes mange lover # Mangfold handler om blant annet alder, tro, språk, legning, funksjonsevne og interesser.
1 # Hva er identitet? # Hvem du opplever at du er # Bildet og navnet i passet ditt|Karakterene dine|Hvor høy du er # Identiteten har mange deler, og den kan endre seg gjennom livet.
1 # Hva er forbudt etter norsk lov? # Å nekte noen jobb på grunn av religion # Å feire høytider hjemme|Å snakke et annet språk på bussen|Å være uenig i en debatt # Loven forbyr diskriminering på grunn av blant annet religion, kjønn, etnisitet og legning.
1 # Hvem omfattes av ordet mangfold? # Alle # Bare de som er født i utlandet|Bare de som er under 18 år|Bare de som snakker flere språk # Alle er en del av mangfoldet, også de som tilhører flertallet.
1 # Hva er en fordom? # En mening om folk man ikke kjenner # Et råd fra en venn man stoler mye på|En regel i loven|En faktasetning med kilde # Fordommer oppstår når vi tror at alle i en gruppe er like.
1 # Hva er en flyktning? # En som må flykte fra hjemlandet sitt # En som reiser på ferie i et annet land|En som flytter for å studere|En som jobber på et fly # Flyktninger har rett til å søke om beskyttelse.
2 # Hva er forskjellen på integrering og assimilering? # Ved integrering kan man beholde sitt eget # Ved integrering må man glemme språket sitt|Assimilering betyr å lære to språk|Det er to ord for det samme # Fornorskingen av samer og kvener er et eksempel på assimilering med tvang.
2 # Hvorfor kom mange arbeidere fra blant annet Pakistan og Tyrkia rundt 1970? # Norsk industri trengte arbeidskraft # De flyktet fra andre verdenskrig|Norge hadde innført gratis skole|De skulle hente olje til hjemlandet # Mange tok tunge jobber i industri, transport og servicenæringer.
2 # Hva førte utvidelsen av EU i 2004 til i Norge? # Flere arbeidere fra Polen og Baltikum # At Norge ble medlem av EU|At grensen til Sverige ble stengt|At færre nordmenn reiste på ferie # Norge er med i EØS, og derfor kan folk fra EU-land søke arbeid her.
2 # Hva er en norm? # En uskrevet regel for oppførsel # En straff for å bryte loven|En lov fra Stortinget|En avtale mellom land # Normer kan være å håndhilse, stå i kø eller ta av seg skoene. De varierer mellom steder.
2 # Hvilken lov forbyr å behandle noen dårligere på grunn av legning eller etnisitet? # Likestillings- og diskrimineringsloven # Veitrafikkloven|Konsesjonsloven|Loven om folketrygd # Diskrimineringsnemnda kan behandle klager etter denne loven.
2 # Hva betyr det å tilrettelegge? # Å fjerne hindringer, så flere kan delta # Å gi noen lettere oppgaver uten å spørre|Å la noen slippe alt ansvar|Å lage egne regler for flertallet # En rampe, teksting og mer tid på en prøve er eksempler.
3 # Hvorfor er spørsmålet «Hvor kommer du egentlig fra?» slitsomt for noen? # Det kan bety at de ikke regnes som norske # De har glemt hvilket land de selv er født i|Det er forbudt å stille spørsmål|Alle spørsmål om bakgrunn er slemme # Den som spør, er ofte bare nysgjerrig. Men når spørsmålet kommer stadig, kan det føles som om man må bevise at man hører til.
3 # Hvordan kan mangfold være en styrke på en arbeidsplass? # Ulike erfaringer gir flere løsninger # Alle blir raskere enige når de er ulike|Da trenger man ingen felles regler|Da kan man betale lavere lønn til noen # Det kan ta mer tid å forstå hverandre, men løsningene kan bli bedre og passe for flere kunder.
3 # Når går friheten til å følge egne tradisjoner for langt? # Når den tar friheten fra andre # Når andre synes at den er uvant|Når den vises fram i det offentlige|Når flertallet har andre vaner # Å tvinge noen til å gifte seg er for eksempel forbudt. Trenger noen hjelp, kan de snakke med helsesykepleier eller ringe Alarmtelefonen 116 111.
3 # Hvorfor kan to personer oppleve samme klasse ulikt? # De kan ha ulik erfaring med å høre til # Den ene av dem må huske feil eller lyve|Klassen er bare til for én av dem|Opplevelser kan ikke forklares # Den som ligner på flertallet, merker ofte ikke hindringene som andre møter.
3 # Hva er likheten mellom en som flytter fra bygd til by, og en som flytter til et nytt land? # Begge må lære nye koder og finne sin plass # Begge må søke om asyl|Begge må lære et nytt språk fra bunnen av|Begge må bytte statsborgerskap # Forskjellene er store, men følelsen av å være ny kan ligne.
3 # Hvorfor kan positiv omtale som «dere er alltid så flinke til å danse» også være en stereotypi? # Den gjør én egenskap til noe hele gruppen har # Det er forbudt å si noe hyggelig til en hel gruppe|Den er alltid ment som en fornærmelse|Dans er ikke en del av kultur # Den enkelte blir ikke sett som seg selv. Noen vil dessuten føle at de må leve opp til det.
4 # Hva sier kilden om identitet? # Den har flere sider på én gang # Man må velge én identitet og holde på den|Identitet handler bare om foreldrenes land|Keepere har ingen identitet # Eleven opplever at alle tre beskrivelsene er sanne samtidig. # Hvor mange svar gir eleven, og hvilke stemmer? # kloe
4 # Søknadene var ellers helt like. Hva tyder tallene i den tenkte undersøkelsen på? # At navnet kan spille en rolle # At alle får like mange intervjuer|At søknadene var av ulik kvalitet|At ingen fikk tilbud om jobb # Når alt annet er likt, er navnet den mest sannsynlige forklaringen på forskjellen. # Hva var forskjellig på søknadene? # tilsett
4 # Hva er det den ansatte egentlig ber om? # Å få bytte én vakt med en annen # Å få flere fridager enn alle andre|Å slippe å jobbe på helligdager|Å få butikken til å stenge # Hen tilbyr seg å jobbe julaften i bytte. Mange arbeidsplasser løser slikt med en samtale. # Hva tilbyr hen til gjengjeld? # klage
4 # Hva kan vi lese ut av diagrammet over språk i en tenkt klasse? # Nesten halvparten kan to eller flere språk # De fleste av elevene kan tre språk eller mer|Ingen kan bare norsk|Alle kan minst to språk # 9 + 4 = 13 av 27 elever kan mer enn ett språk. Språkfag på skolen er ikke regnet med. # Legg sammen de to siste søylene. # sprk
4 # Hva er den egentlige uenigheten mellom innleggene? # Hva som er rettferdig # Om det skal finnes regler|Om mennesker er like mye verdt|Om skoler er viktige # A mener at rettferdig er å behandle alle likt. B mener at rettferdig er å gi alle en reell mulighet. # Hva mener hver av dem med «rettferdig»? # debatt9
4 # Hva er en vanlig utfordring når mange nye kommer til et sted på kort tid? # Tilbudene må bygges ut raskt nok # Folk slutter å ha noe til felles|Alle lover må skrives på nytt|Kommunen får ikke lov til å bestemme # Dette gjelder uansett hvor folk kommer fra, for eksempel også når en stor bedrift åpner på et lite sted.
4 # Hvorfor er kontakt mellom grupper viktig? # Det gjør det lettere å se enkeltmennesker # Det gjør alle helt like etter en kort stund|Det gjør at uenighet blir borte|Det gjør lover unødvendige # Forskning viser at fordommer ofte blir svakere når folk samarbeider om noe på like vilkår.
5 # Klassen skal på tur. Én elev bruker rullestol, én faster, og én har dårlig råd. Hva er den beste planen? # En tur der alle kan være med fra starten av # En tur for de fleste, og et annet opplegg for de tre|Å avlyse turen, så ingen blir skuffet|Å spørre de tre foran hele klassen hva de tåler # Når man tenker på alle fra starten, slipper noen å bli et «problem». Spør gjerne den enkelte i enerom.
5 # En idrettshall vil ha egne svømmetider for jenter. Hvilken vurdering tar flest hensyn? # Flere kan delta, men andre må også få sin plass # Det er alltid galt å ha ulike tider for ulike grupper|Det er alltid riktig å gjøre som en gruppe ønsker|Det er uviktig, for svømming er bare en hobby # Her står deltakelse mot tanken om felles arenaer. Folk kan komme til ulike svar, men bør veie begge hensynene.
5 # Noen skriver: «Folk derfra kan ikke tilpasse seg.» Hva er den beste innvendingen? # Den dømmer alle under ett, uten kilde # Påstanden er sann for de fleste grupper|Påstanden er for kort til å være farlig|Man kan aldri snakke om innvandring # Det er lov å diskutere innvandring og integrering. Men saklige innlegg handler om tiltak, tall og regler, ikke om hvordan «alle» er.
5 # En ung person er homofil og kommer fra en familie som er aktiv i et trossamfunn. Hva er en god måte å møte personen på? # La personen selv fortelle hva som er viktig # Gå ut fra at familien er imot|Be personen velge mellom tro og legning|Fortelle det videre, så andre kan hjelpe # Mange finner måter å forene flere sider på. Å fortelle det videre uten lov er aldri greit.
5 # Hvilket mål på integrering er mest dekkende? # Arbeid, språk, tillit, vennskap og deltakelse # Hvor mange som spiser norsk mat til middag hver dag|Hvor mange som har byttet navn|Hvor få som snakker andre språk hjemme # Integrering handler om å kunne delta, ikke om å bli lik. Derfor må man se på flere mål samtidig.
5 # En regel på en arbeidsplass sier at ingen kan bruke hodeplagg. Når kan en slik regel være lovlig? # Når den har en saklig grunn og ikke går for langt # Når sjefen liker den bedre enn alternativet|Når de fleste ansatte har stemt for den|Når det bare er noen få som blir berørt # Hygiene og sikkerhet kan være saklige grunner, men ofte finnes det hodeplagg som løser problemet.`,
  P: `1 # Alle mennesker har flere sider ved identiteten sin. # Et menneske kan bare ha én identitet.
1 # Det er forbudt å diskriminere på grunn av legning. # Det er lov å nekte noen bolig på grunn av legning.
2 # Norge har hatt innvandring i mange hundre år. # Innvandring til Norge startet i 2004.
2 # Man kan være integrert og samtidig bruke morsmålet sitt hjemme. # Integrering betyr at man må slutte å bruke morsmålet sitt.
3 # Folk fra samme land kan ha svært ulike meninger og vaner. # Folk fra samme land har de samme meningene og vanene.
3 # Diskriminering kan skje uten at noen mener det vondt. # Det er bare diskriminering når noen vil være slemme.
4 # Lover gjelder likt for alle, uansett tradisjon. # Den som har en gammel tradisjon, trenger ikke å følge loven.
4 # Mangfold kan gi både nye muligheter og nye utfordringer. # Mangfold gir enten bare fordeler eller bare problemer.
5 # Uenighet om innvandringspolitikk er en vanlig del av demokratiet. # Ingen har lov til å mene noe om innvandringspolitikk.
5 # Man kan kritisere en idé og samtidig respektere menneskene. # Den som kritiserer en idé, angriper alltid menneskene.`,
  R: `234 # Sett periodene i norsk innvandringshistorie i rekkefølge. # Handelsfolk fra Tyskland og Nederland bor i norske byer|Arbeidere fra Pakistan og Tyrkia kommer til industrien|Flyktninger fra krigen i Bosnia|Mange arbeidere fra Polen etter utvidelsen av EU|Flyktninger fra krigen i Ukraina # Middelalderen og 1600-tallet, rundt 1970, 1990-tallet, etter 2004 og fra 2022.
5 # To grupper elever er uvenner etter en misforståelse. Sett stegene i en god løsning i rekkefølge. # Stanse det som skader noen akkurat nå|La begge gruppene fortelle sin versjon|Finne ut hva misforståelsen handlet om|Bli enige om hva som skal skje videre|Følge opp noen uker senere # Hvis noen blir plaget, er det de voksnes ansvar å gripe inn.`,
  Y: `12 # Når alle kan delta og samtidig beholde sitt eget, kaller vi det [integrering|assimilering|segregering]. Når grupper lever atskilt, er det [segregering|integrering|inkludering]. # Den tredje, assimilering, betyr at man må legge bort sitt eget.
3 # Uskrevne regler kalles [normer|lover|avtaler]. De kan være [ulike|like|ulovlige] fra sted til sted. # Derfor kan samme handling oppfattes forskjellig.
4 # Å behandle alle [likt|dårlig|hemmelig] er ikke alltid nok. Noen trenger [tilrettelegging|straff|taushet] for å få en reell mulighet til å [delta|bestemme|vinne]. # En rampe gir for eksempel ikke fordeler, men fjerner en hindring.`,
  A: `23 # Koble begrepet til eksempelet. # integrering = lærer norsk og holder på morsmålet|assimilering = må slutte å bruke navnet og språket sitt|segregering = to grupper har hver sin skole|diskriminering = får ikke leie leilighet på grunn av etnisitet|tilrettelegging = filmen vises med teksting
45 # Koble utfordringen til et tiltak som passer. # noen får ikke jobbintervju på grunn av navnet = søknader uten navn i første runde|nye innbyggere kjenner ingen = møteplasser og aktiviteter|informasjon er vanskelig å forstå = klart språk og tolk|rykter om en gruppe sprer seg = fakta og møter ansikt til ansikt|noen har ikke råd til å være med = gratis fritidstilbud`,
  S: [
    { g: "123", sp: "Integrering, assimilering eller segregering?", sp1: "Integrering, assimilering eller segregering?", k: ["Integrering", "Assimilering", "Segregering"], t: `0 # Nye innbyggere får norskkurs og bruker morsmålet hjemme # Begge språk får plass
0 # Skolen lar elever fortelle om ulike høytider # Alle deltar med sitt eget
0 # Et idrettslag gjør det lett for alle å bli med # Flere deltar på like vilkår
0 # En familie følger norske lover og egne matvaner # Lover er felles, og vaner kan variere
1 # Elever får straff for å bruke morsmålet # Språket skal bort
1 # Folk må bytte til norske navn for å få jobb # De må legge bort en del av seg selv
1 # Staten forbyr en gruppes egne høytider # Gruppen skal bli lik flertallet
2 # To grupper har hver sin bydel og møtes aldri # Gruppene lever atskilt
2 # Barn deles i skoler etter hudfarge # Slik var det for eksempel i Sør-Afrika under apartheid
2 # Egne benker for hver folkegruppe i parken # Slike regler skiller mennesker fra hverandre` },
    { g: "45", sp: "Handler innlegget om sak, eller angriper det en gruppe?", sp1: "Sak eller angrep på en gruppe?", k: ["Handler om sak", "Angriper en gruppe"], hint: "Kan du sjekke påstanden og diskutere et tiltak, eller sier den noe om hvordan «alle» er?", t: `0 # «Kommunen bør ansette flere norsklærere.» # Innlegget foreslår et tiltak
0 # «Vi bør diskutere hvor mange flyktninger kommunen kan bosette.» # Det er en politisk sak man kan være uenig om
0 # «Kravet til språk bør være høyere for dem som arbeider i helsevesenet.» # Det er et krav man kan argumentere for og imot
0 # «Tallene viser at færre deltar i idrettslaget. Hvorfor?» # Innlegget bruker tall og spør om årsaken
0 # «Jeg er imot dette tilbudet fordi det skiller elevene.» # Meningen har en begrunnelse
1 # «Sånne folk lyver alltid.» # Innlegget dømmer alle i en gruppe
1 # «De hører ikke hjemme her.» # Innlegget stenger en hel gruppe ute
1 # «Alle som tror på det der, er farlige.» # Innlegget dømmer folk ut fra troen
1 # «Man kjenner dem på lang avstand.» # Innlegget gjør mennesker til en type` }
  ],
  X: [[[1, 2, 3, 4, 5], 1, (r, n) => { const [sp, eksempel, min, sjekk] = MFRI[n]; return { type: "fri", sp, eksempel, min, sjekk }; }]]
});

/* ============================== MEDIER OG SAMFUNNSDEBATT ============================== */
FIG.algo = () => F.flyt(["Du ser lenge på et innlegg", "Algoritmen merker seg det", "Du får mer av det samme", "Du ser mindre av alt annet"], { ring: true, farger: ["bla", "lilla", "oransje", "graa"] });
FIG.post1 = () => kilde("SJOKK: Alle skolene i landet stenger fra mandag!!! Mediene tier. DEL FØR DET BLIR SLETTET!", "post", "Ukjent konto, " + LAGET, "2026");
FIG.nyhet = () => kilde("Kommunen vurderer å stenge to skoler neste høst. Saken skal behandles i kommunestyret 12. mars, sier rektoren ved en av skolene. Foreldrene vi har snakket med, er uenige.", "nett", "Lokalavis, " + LAGET, "2026");
FIG.trad = () => kilde("Mina: Jeg vil ha senere skolestart, fordi mange sover for lite.\nOmar: Men da slutter vi senere. Hva med treningen?\nTuva: Du er jo helt dust, Mina.\nEven: Finnes det forskning på dette?", "post", "Kommentarfelt, " + LAGET, "2026");
FIG.kanal = () => F.soyler([["Sosiale medier", 62], ["Nettavis", 21], ["TV", 11], ["Papiravis", 6]], { enhet: "% av elevene", steg: 20 });
FIG.kampanje = () => kilde("Vi er 40 elever som vil ha kveldsbuss. Vi har laget en film, samlet 900 underskrifter og fått møte med fylkespolitikerne på torsdag.", "nett", "Ungdomsgruppe, " + LAGET, "2026");
FIG.stat = () => F.tabell([["To overskrifter om de samme tallene", "Hva tallene viser"], ["«Hærverk DOBLET på ett år!»", "Fra 2 til 4 tilfeller"], ["«Fortsatt svært lite hærverk»", "Fra 2 til 4 tilfeller"]]);
samf({
  id: "sf9-medier", navn: "Medier og samfunnsdebatt", ikon: "📱", om: "Plattformer, algoritmer, kildekritikk og god debatt.",
  forklar: () => [
    { t: "**Mediene** har tre viktige oppgaver i et demokrati: å gi informasjon, å være en arena for debatt og å kontrollere dem som har makt. Derfor kalles pressen gjerne **den fjerde statsmakt**.", f: spalter([["Informere", "bla", ["Hva skjer, og hvorfor?"]], ["Debattere", "gronn", ["Ulike syn møter hverandre"]], ["Kontrollere", "rod", ["Avsløre feil og maktmisbruk"]]]) },
    { t: "**Avis eller sosiale medier?** En redaktør har ansvar for det en avis trykker, og avisen følger regler for god presseskikk. På sosiale medier kan alle publisere, ofte uten at noen har sjekket det først.", f: spalter([["Redigerte medier", "bla", ["Redaktør med ansvar", "Retter feil åpent", "Sjekker kilder"]], ["Sosiale medier", "oransje", ["Alle kan publisere", "Algoritmer velger ut", "Rykter kan gå fort"]]]) },
    { t: "En **algoritme** er en oppskrift som en datamaskin følger. På en plattform bestemmer den hva du får se først. Målet er ofte å holde på oppmerksomheten din, og sterke følelser får gjerne mye plass.", f: FIG.algo() },
    { t: "**Sjekk før du deler.** Bruk fire spørsmål: Hvem står bak? Når er det fra? Hva vil de oppnå? Sier andre pålitelige kilder det samme? **Desinformasjon** er falskt innhold som er laget for å lure. **Feilinformasjon** er feil som deles uten vond vilje.", f: F.flyt(["Stopp", "Finn avsenderen", "Søk etter saken andre steder", "Del, eller la være"], { farger: ["rod", "oransje", "bla", "gronn"] }) },
    { t: "**Plattformen former debatten.** Korte innlegg og likerklikk gir raske svar, men lite plass til nyanser. Samtidig gjør nettet det mulig for unge å bli hørt uten å gå gjennom en redaktør." },
    { t: "**God debatt** handler om sak, ikke person. Ytringsfriheten verner upopulære meninger, men ikke trusler, hatefulle ytringer eller deling av private bilder. Opplever du slikt: Ta vare på bevis, blokker, og snakk med en trygg voksen. Alarmtelefonen for barn og unge er 116 111." }
  ],
  B: `1 # algoritme # en oppskrift som bestemmer hva en datamaskin gjør, for eksempel hva du får se # algoritmen|algoritmer
1 # ytringsfrihet # retten til å si hva du mener og til å få informasjon # ytringsfriheten
12 # kildekritikk # å vurdere om en kilde er til å stole på, og hva den kan brukes til # kildekritikken
2 # redaktør # den som har ansvaret for innholdet i en avis eller et annet medium # redaktøren
2 # desinformasjon # falskt innhold som er laget for å lure noen # desinformasjonen
2 # ekkokammer # et sted der man mest hører meninger som ligner på ens egne # ekkokammeret
3 # personvern # retten til å bestemme over opplysninger om deg selv # personvernet
3 # digitale spor # opplysninger du etterlater deg når du bruker nettet # =
3 # deepfake # et bilde, en lyd eller en film som er laget med kunstig intelligens for å se ekte ut # dypforfalskning|deepfakes
4 # den fjerde statsmakt # et uttrykk for pressens rolle i å kontrollere dem som har makt # =
4 # moderering # å fjerne eller begrense innhold som bryter reglene på en plattform # moderere`,
  Q: `1 # Hva bestemmer ofte hva du får se først på en plattform? # En algoritme # En lærer|Stortinget|En dommer # Algoritmen bruker blant annet hva du har sett på før, og hvor lenge.
1 # Hvem har ansvaret for det en avis trykker? # Redaktøren # Leserne|Politiet|Statsministeren # Redaktøren har ansvaret for innholdet, også når andre har skrevet det.
1 # Hva er kildekritikk? # Å vurdere om en kilde er til å stole på # Å si noe stygt om en kilde|Å skrive av en kilde ord for ord|Å bruke så mange kilder som mulig # Kildekritikk handler også om hva kilden kan brukes til.
1 # Hva bør du gjøre før du deler en sjokkerende nyhet? # Sjekke om andre kilder sier det samme # Dele den raskt før andre gjør det|Se hvor mange som har likt den|Legge til flere utropstegn # Mange likerklikk betyr ikke at noe er sant.
1 # Hva betyr ytringsfrihet? # At du kan si hva du mener # At alle må være enige med deg|At du kan true andre|At du alltid får svar # Ytringsfriheten har noen grenser. Trusler og hatefulle ytringer kan straffes.
1 # Hva er et digitalt spor? # Opplysninger du legger igjen på nettet # En kabel mellom to land|En feil på skjermen|En måte å slette filer på # Søk, klikk, bilder og posisjon kan alle bli til spor.
1 # Hva er desinformasjon? # Falskt innhold som er laget for å lure # En feil som blir rettet dagen etter|En mening du er uenig i|En nyhet på et fremmed språk # Ved feilinformasjon tror avsenderen selv at innholdet er sant.
2 # Hvorfor kalles pressen den fjerde statsmakt? # Den kontrollerer dem som har makt # Den vedtar lover sammen med Stortinget|Den har egne soldater|Den er eid av staten # De tre andre er den lovgivende, den utøvende og den dømmende makten.
2 # Hva er et ekkokammer? # Et sted der du mest møter dine egne meninger # Et rom der man spiller inn musikk|Et debattprogram på TV|En avis med to redaktører # Når alle er enige, kan meninger bli sterkere uten å bli prøvd.
2 # Hva er forskjellen på en nyhetsartikkel og en kronikk? # Kronikken gir uttrykk for en mening # Nyhetsartikkelen er alltid lengst|Kronikken er alltid skrevet av redaktøren|Nyhetsartikkelen har ikke kilder # I en nyhetssak skal journalisten holde egne meninger utenfor.
2 # Hvor kan du klage hvis en avis har behandlet deg urettferdig? # Pressens Faglige Utvalg # Stortinget|NAV|FNs sikkerhetsråd # PFU vurderer om avisen har brutt reglene for god presseskikk, som står i Vær Varsom-plakaten.
2 # Hva er en deepfake? # Falskt bilde eller film som ser ekte ut # Et bilde som er tatt under vann|En film uten lyd|Et passord med mange tegn # Kunstig intelligens kan få det til å se ut som noen sier eller gjør noe de aldri har gjort.
2 # Hva er lov på nettet? # Å være uenig med en politiker # Å true noen med vold|Å dele et privat bilde uten lov|Å oppfordre til hat mot en gruppe # Skarp kritikk er vernet av ytringsfriheten. De tre andre kan være straffbare.
2 # Hva er vanlig betaling for apper som er «gratis»? # Oppmerksomhet og opplysninger om deg # En regning i posten hvert år|Skatt til et annet land|Ingenting, for alle apper er veldedige # Mange plattformer tjener penger på annonser som er tilpasset hver bruker.
2 # Hva skal en avis gjøre når den har skrevet noe feil? # Rette feilen åpent # Slette kommentarene|Vente til noen glemmer det|Skrive en ny sak om noe annet # Åpen retting er et tegn på at mediet tar ansvar.
3 # Hvorfor får sterke følelser ofte stor plass på sosiale medier? # De får folk til å stoppe, klikke og dele # De er nesten alltid mer sanne enn andre innlegg|De er kortere enn alle andre innlegg|Loven krever at de vises først # Plattformen tjener på at du blir værende. Sinne og overraskelse holder på oppmerksomheten.
3 # Hvorfor er det viktig at noen er uenige i en samfunnsdebatt? # Da blir argumentene prøvd # Da slipper man å ta en avgjørelse|Da kan den som roper høyest, vinne|Da blir debatten kortere # Motargumenter kan avsløre svakheter og gi bedre løsninger.
3 # Hvordan kan et kommentarfelt gjøre at færre deltar? # Hets kan skremme folk fra å skrive # Saklige svar gjør folk redde|Alle må betale for å lese|Bare politikere får skrive der # Når noen trekker seg, blir debatten fattigere. Hets er derfor et problem for demokratiet, ikke bare for den som rammes.
3 # Hvorfor bør du lese mer enn overskriften? # Den er laget for å få deg til å klikke # Overskrifter er alltid løgn|Resten av saken er lettere å huske|Loven krever at du leser alt # Overskriften kan være riktig og likevel gi et skjevt inntrykk av saken.
3 # Hva er forskjellen på feilinformasjon og desinformasjon? # Den siste er laget for å lure # Den første er alltid farligere|Den siste finnes bare i aviser|Det er ingen forskjell # Hensikten er forskjellig. Men begge deler kan gjøre skade når mange deler dem.
3 # Hvordan kan sosiale medier styrke demokratiet? # Folk uten makt kan nå mange med sin sak # Alle innlegg blir kontrollert av en redaktør|Politikerne slipper å svare på spørsmål|Avisene trenger ikke lenger å finnes # Miljøaksjoner og kampanjer mot urett har ofte startet på nettet.
3 # Hvorfor er det problematisk hvis alle får hver sin nyhetsstrøm? # Folk mister et felles bilde av virkeligheten # Nyhetene blir for lette å forstå|Ingen får lenger se nyheter i det hele tatt|Alle får vite for mye om det samme # For å diskutere løsninger må vi være enige om noen grunnleggende fakta.
3 # Hvorfor vernes kildene til journalister? # Folk skal tørre å fortelle om urett # Journalister skal slippe å sjekke fakta|Avisen skal kunne finne på saker|Kildene skal få betalt i hemmelighet # Dette heter kildevern. Uten det ville mange feil aldri bli kjent.
4 # Hvilke faresignaler finner du i innlegget? # Avsenderen er ukjent|Teksten ber deg dele raskt|Innlegget viser ikke til noen kilde # Innlegget er skrevet på norsk # Ukjent avsender, hastverk og manglende kilder er typiske tegn på innhold som bør sjekkes. # Se etter hvem, hvordan og hvorfor. # post1
4 # Hva gjør denne saken mer til å stole på enn et rykte? # Den viser til en person, en dato og flere syn # Den er skrevet av noen som er enig med deg|Den bruker store bokstaver|Den har ingen vanskelige ord # Opplysningene kan kontrolleres: Du kan sjekke møtedatoen og ringe rektoren. # Hva i teksten kan du kontrollere? # nyhet
4 # Hvem i kommentarfeltet går etter person og ikke sak? # Tuva # Mina|Omar|Even # Mina begrunner, Omar kommer med en innvending, og Even spør etter kilder. Tuva bruker et skjellsord. # Hvem svarer ikke på det Mina sier? # trad
4 # Hva kan diagrammet fra den tenkte skolen IKKE fortelle? # Om elevene stoler på det de leser # Hvilken kanal som er mest brukt|Hvor mange prosent som bruker TV mest|At få bruker papiravis mest # Diagrammet viser hvor elevene får nyheter, ikke hva de mener om dem. # Hva har elevene svart på? # kanal
4 # Hvorfor er kampanjen mer enn bare «klikk»? # Den førte til et møte med dem som bestemmer # Filmen fikk mange likerklikk|Den ble laget av nøyaktig 40 elever|Den handler om en buss # Digital deltakelse får størst virkning når den knyttes til dem som kan ta avgjørelsen. # Hva skjer på torsdag? # kampanje
4 # Hvordan kan begge overskriftene bruke riktige tall og likevel gi ulikt inntrykk? # De velger ulik vinkling av den samme endringen # Den ene har funnet på tallene|Den ene handler om et annet år|De har begge regnet feil # Fra 2 til 4 er en dobling, men tallet er fortsatt lavt. Spør alltid: Hvor mange er det egentlig? # Hva er tallene bak ordet «doblet»? # stat
4 # Hvordan ligner dagens algoritmer på propagandaen i mellomkrigstiden? # Begge kan gi folk et ensidig bilde # Begge er styrt av én enkelt stat|Begge er forbudt i Norge|Begge ble sendt på radio # En viktig forskjell er at algoritmer oftest er laget for å tjene penger, ikke for å spre én bestemt ideologi. Men de kan utnyttes til det.
4 # Hvilken følge kan det få at lokalaviser blir borte? # Færre følger med på dem som styrer kommunen # Kommunen får flere innbyggere|Politikerne må svare på flere spørsmål|Folk slutter å bruke sosiale medier # Uten journalister i kommunestyret kan feil og dårlige beslutninger gå under radaren.
5 # Du ser en film der en kjent politiker sier noe opprørende. Ingen aviser skriver om det. Hva er mest sannsynlig? # At filmen er manipulert eller klippet # At avisene holder det hemmelig sammen|At politikeren har betalt alle avisene|At filmen er for ny til å være falsk # Er det sant og viktig, vil flere medier normalt dekke det. Finn originalen, og se hele opptaket.
5 # En plattform vil fjerne alle innlegg som «kan såre noen». Hva er den viktigste innvendingen? # Regelen er så vid at den kan stanse vanlig debatt # Plattformer har ikke lov til å ha regler|Ingen blir såret av noe på nettet|Regelen burde heller gjelde i alle aviser # Det er et reelt problem at folk blir såret, men uenighet kan også såre. Grensene må være klare og kunne begrunnes.
5 # Du har fått to svar på samme spørsmål, ett fra en språkmodell og ett fra et leksikon. De er uenige. Hva gjør du? # Finner en tredje kilde og sjekker hvor de har det fra # Velger det svaret som er lengst|Stoler på modellen, for den er nyest|Tar gjennomsnittet av de to svarene # Språkmodeller kan skrive overbevisende og likevel ta feil. Leksikon kan være utdaterte. Etterprøvbare kilder avgjør.
5 # En venn deler et falskt rykte om en medelev. Hva er best å gjøre? # Si fra til vennen og støtte den det gjelder # Dele det videre med et spørsmålstegn|Lage et rykte om vennen|Skrive i feltet at alle er dumme # Når færre deler, stopper ryktet. Fortsetter det, bør en trygg voksen få vite det. Alarmtelefonen er 116 111.
5 # Ungdomsrådet vil nå flest mulig og samtidig ha en grundig debatt. Hvilken plan er best? # Kort film på nettet, og så et møte der folk kan diskutere # Bare en lang rapport på kommunens nettside|Bare en avstemning med to emojier|En lukket gruppe for dem som alt er enige # Ulike kanaler er gode til ulike ting. Planen bruker det nettet er godt til, og veier opp for svakhetene.
5 # «Jeg har ytringsfrihet, så du må la meg skrive i gruppen din.» Hva er feil med påstanden? # Friheten gir ingen rett til plass hos andre # Ytringsfrihet gjelder bare for voksne|Ytringsfrihet finnes ikke på nettet|Bare journalister har ytringsfrihet # Ytringsfriheten verner deg først og fremst mot at staten stanser deg. Den som styrer en gruppe, kan ha egne regler.
5 # Hvilken undersøkelse viser best om algoritmen gir ulike elever ulikt innhold? # To nye kontoer ser på ulike emner, og strømmene sammenlignes # Én elev forteller hva hen liker best|Klassen stemmer over hvilken app som er best|Læreren leser reglene for plattformen høyt # Når bare én ting er forskjellig, kan man se hva den fører til. Slik tenker også forskere.`,
  P: `1 # Mange likerklikk betyr ikke at noe er sant. # Et innlegg med mange likerklikk er alltid sant.
1 # Trusler er ikke vernet av ytringsfriheten. # Ytringsfriheten gir deg lov til å true andre.
2 # En redaktør har ansvar for det avisen publiserer. # Ingen har ansvar for det en avis publiserer.
2 # Algoritmer er laget av mennesker med et mål. # Algoritmer viser alltid det som er viktigst for samfunnet.
3 # Et bilde kan være ekte og likevel brukt i feil sammenheng. # Et ekte bilde kan aldri brukes til å lure noen.
3 # Kritikk av dem som styrer, er en viktig del av demokratiet. # Kritikk av dem som styrer, er forbudt i Norge.
4 # Riktige tall kan presenteres på en misvisende måte. # Er tallene riktige, er framstillingen alltid ærlig.
4 # Uenighet er ikke det samme som hets. # All uenighet på nettet er hets.
5 # Sosiale medier kan både styrke og svekke samfunnsdebatten. # Sosiale medier har bare én virkning på samfunnsdebatten.
5 # Man kan være kritisk til kilder uten å mistro alt. # Kildekritikk betyr at man ikke kan stole på noe.`,
  R: `12 # Du ser et oppsiktsvekkende innlegg. Sett stegene i en god rekkefølge. # Stopp før du trykker på del|Finn ut hvem som står bak|Søk etter samme sak hos andre kilder|Bestem deg for om du vil dele # Hastverk er noe av det rykter lever av.
34 # Slik kan et rykte vokse. Sett det i rekkefølge. # Noen legger ut en påstand uten kilde|Påstanden vekker sterke følelser og blir delt|Algoritmen viser den til enda flere|Folk har sett den så ofte at den virker sann|En avis sjekker saken og finner ut at den er feil # Rettingen når sjelden like mange som ryktet.
5 # Sett stegene i en god digital kampanje i rekkefølge. # Finne ut hvem som kan avgjøre saken|Samle fakta og gode argumenter|Lage innhold som når dem det gjelder|Møte politikerne og svare på spørsmål|Fortelle støttespillerne hva som ble resultatet # Synlighet er et middel. Målet er at noen tar en avgjørelse.`,
  Y: `1 # Det du får se på en plattform, blir ofte valgt av en [algoritme|dommer|lærer]. Den vil gjerne holde på [oppmerksomheten|telefonen|nøklene] din. # Derfor får du ofte mer av det du alt har sett på.
2 # Falskt innhold som er laget for å lure, heter [desinformasjon|kronikk|kildevern]. Feil som deles uten vond vilje, heter [feilinformasjon|desinformasjon|reklame]. # Hensikten er forskjellen.
3 # En [redaktør|algoritme|leser] har ansvar for innholdet i en avis. På sosiale medier kan alle publisere [uten|bare med|først etter] kontroll på forhånd. # Derfor må du selv gjøre mer av kontrollen der.
4 # Når du bare møter meninger som ligner dine egne, er du i et [ekkokammer|kommunestyre|bibliotek]. Da blir argumentene sjelden [prøvd|gjentatt|likt], og det blir [vanskeligere|lettere|billigere] å forstå dem som er uenige. # Oppsøk gjerne kilder som ser annerledes på saken.`,
  A: `23 # Koble eksempelet til riktig begrep. # en konto lager falske nyheter for å påvirke et valg = desinformasjon|tante deler en gammel sak hun tror er ny = feilinformasjon|en avis avslører juks i kommunen = den fjerde statsmakt|appen vet hvor du har vært = digitale spor|en film der stemmen er laget av en maskin = deepfake
45 # Koble egenskapen ved plattformen til en mulig følge for debatten. # svært korte innlegg = mindre plass til nyanser|anonyme kontoer = både mer åpenhet og mer hets|likerklikk på alt = man skriver det som gir mest ros|strøm tilpasset hver bruker = færre felles nyheter|alle kan publisere = flere stemmer blir hørt`,
  M: `34 # Trykk på setningene som er fakta som kan sjekkes. # *Kommunestyret møtes 12. mars.|Skolen vår er den koseligste i landet.|*Det ble levert 900 underskrifter.|Politikerne burde skamme seg.|*Forslaget fikk 14 stemmer. # «Koseligste» og «burde» viser at det er en vurdering.
5 # Trykk på setningene som gjør innlegget mindre saklig. Teksten er laget for oppgaven. # Jeg mener at treningsparken bør bygges.|*Alle som er imot, hater ungdom.|Den koster omtrent det samme som en ny vei.|*Ordføreren er en idiot.|Jeg skjønner at pengene også trengs andre steder. # De to setningene angriper mennesker i stedet for å svare på argumenter.`,
  S: [
    { g: "123", sp: "Redigert medium eller sosialt medium?", sp1: "Redigert eller sosialt medium?", k: ["Redigert medium", "Sosialt medium"], t: `0 # En redaktør har ansvaret # Det er kjennetegnet på et redigert medium
0 # Følger Vær Varsom-plakaten # Den har reglene for god presseskikk
0 # Kan klages inn til PFU # PFU behandler klager på pressen
0 # Journalister sjekker kildene før publisering # Det er en del av jobben deres
0 # Retter feil åpent i spalten # Det er et krav i presseskikken
1 # Alle kan legge ut innhold med en gang # Ingen redaktør ser gjennom det først
1 # Algoritmen gir hver bruker sin egen strøm # To venner kan se helt ulikt innhold
1 # Brukerne lager det meste av innholdet # Plattformen eier kanalen, ikke innleggene
1 # Innlegg spres når folk deler dem # Deling styrer hvor mange som ser innlegget` },
    { g: "45", sp: "Styrker dette samfunnsdebatten, eller svekker det den?", sp1: "Styrker eller svekker dette samfunnsdebatten?", k: ["Styrker", "Svekker"], hint: "Får flere delta, og får folk mer å bygge meningene sine på?", t: `0 # Et innlegg viser til tall og oppgir kilden # Andre kan sjekke påstanden
0 # En ungdom får svar fra ordføreren på nett # Avstanden til dem som bestemmer, blir kortere
0 # En debattleder ber folk holde seg til saken # Da tør flere å delta
0 # To som er uenige, gjengir hverandre riktig # Debatten handler om det folk faktisk mener
0 # En avis lar begge sider komme til orde # Leseren får et bedre grunnlag
1 # Falske kontoer later som de er vanlige folk # Det gir et feil bilde av hva folk mener
1 # En debattant får hundrevis av hatmeldinger # Mange vil la være å si noe neste gang
1 # Et bilde fra et annet land brukes som bevis # Bildet er tatt ut av sammenhengen
1 # En overskrift gjør en liten sak til en stor krise # Folk får et skjevt inntrykk
1 # En språkmodell brukes til å lage falske sitater # Folk diskuterer noe ingen har sagt` }
  ],
  rask: `Velger hva du ser # algoritme # redaktør|journalist|dommer
Ansvarlig i en avis # redaktør # leser|algoritme|kilde
Falskt for å lure # desinformasjon # reportasje|kronikk|kildevern
Falsk film som ser ekte ut # deepfake # intervju|kronikk|reportasje
Klage på pressen # PFU # NAV|FN|EU
Hører bare sine egne # ekkokammer # redaksjon|debatt|storting
Den fjerde statsmakt # pressen # politiet|kirken|skolen
Spor etter deg på nett # digitale spor # vannmerker|kabler|passord
Rett til å mene noe # ytringsfrihet # vetorett|kildevern|sensur
Rett til egne data # personvern # sensur|kildevern|veto
Tekst med egen mening # kronikk # nyhetssak|notis|referat
Skjuler hvem som tipset # kildevern # sensur|veto|personvern
Staten stopper aviser # sensur # debatt|kildevern|moderering
Sjekke avsender og dato # kildekritikk # moderering|reklame|sensur`
});

/* ============================== HISTORIEBRUK ============================== */
FIG.larebok = () => kilde("Utdrag 1, stil fra omtrent 1900: «Lappene er et lite folk som trenger Norges hjelp for å bli opplyst.»\nUtdrag 2, stil fra i dag: «Staten undertrykte samenes språk og kultur i over hundre år.»", "To lærebøker", "Begge utdragene er " + LAGET);
FIG.statue = () => kilde("Skiltet under statuen: «Han bygde byen.»\nLapp noen har hengt opp: «Hvem bar steinene?»", "Statue i en tenkt by", LAGET);
FIG.film = () => kilde("Basert på en sann historie. Noen personer er slått sammen, og enkelte hendelser er diktet opp.", "Tekst på slutten av en film", LAGET);
FIG.tale = () => kilde("Forfedrene våre ga aldri opp dette landet. Derfor skal heller ikke vi gi en meter til naboen!", "Politisk tale", "Oppdiktet, " + LAGET);
FIG.museum = () => F.tabell([["To utstillinger om samme industribygd", "Hva vises?"], ["Utstilling 1 (1965)", "Direktøren, maskinene og ingeniørene"], ["Utstilling 2 (2020)", "Arbeiderne, kvinnene, barna og fossen som ble borte"]]);
FIG.to1905 = () => kilde("Norsk skolebok: «I 1905 ble Norge endelig fritt.»\nSvensk skolebok: «I 1905 ble unionen oppløst etter lang tids strid.»", "To setninger", "Begge er " + LAGET);
const HFRI = {
  1: ["Velg et minnesmerke, en statue eller et bilde fra fortiden som du kjenner til. Hva forteller det, og hva kan ha blitt utelatt?", "Ved skolen vår står en bauta med navn på dem som døde i krigen. Den forteller at de blir husket. Den sier ikke noe om hvordan familiene deres hadde det etterpå.", 25, ["Jeg har beskrevet minnesmerket", "Jeg har skrevet noe som kan være utelatt"]],
  2: ["Hvorfor kan to land fortelle ulikt om den samme hendelsen? Bruk et eksempel.", "I 1905 ble unionen mellom Norge og Sverige oppløst. For mange nordmenn var det en stor seier, og derfor får det mye plass i norske bøker. I Sverige kan det virke mindre viktig, eller som et tap. Hendelsen er den samme, men betydningen er forskjellig.", 35, ["Jeg har brukt et konkret eksempel", "Jeg har forklart hvorfor fortellingene blir ulike"]],
  3: ["En film om andre verdenskrig viser bare modige motstandsfolk. Forklar hvordan filmen kan påvirke det folk tror, og hva som mangler.", "Filmen kan få folk til å tro at nesten alle nordmenn gjorde motstand. Det kan gi stolthet, men også et for enkelt bilde. Det som mangler, er alle som prøvde å leve et vanlig liv, de som samarbeidet med okkupanten, og dem som ble forfulgt. Filmen kan fortsatt være god, men man bør bruke andre kilder for å forstå hele tiden, for eksempel dagbøker og tall fra rettsoppgjøret.", 50, ["Jeg har forklart hvordan filmen kan påvirke folk", "Jeg har nevnt noe som mangler", "Jeg har foreslått andre kilder"]],
  4: ["Drøft: Bør en by fjerne statuen av en person som gjorde viktige ting, men også stor urett? Vurder minst to løsninger.", "Noen mener at statuen bør bort, fordi en statue er en hyllest. Mennesker som er rammet av uretten, må gå forbi den hver dag. Andre mener at den bør stå, fordi vi ellers kan glemme både det gode og det onde. En tredje løsning er å flytte den til et museum, eller sette opp et skilt som forteller hele historien. Jeg synes et skilt er best når uretten er lite kjent, fordi folk da lærer noe. Men hvis statuen brukes til å hylle uretten, bør den flyttes.", 60, ["Jeg har vurdert minst to løsninger", "Jeg har argumenter for og imot", "Jeg har begrunnet min egen vurdering"]],
  5: ["Hvordan har framstillinger av samer eller en nasjonal minoritet i bøker, filmer eller nyheter påvirket holdninger? Skriv også hva som kan gi et bedre bilde i dag.", "I mange gamle lærebøker ble samer beskrevet som et folk som trengte hjelp til å bli som andre. Når barn leste dette på skolen, lærte noen at de var bedre enn andre, mens samiske barn kunne lære å skamme seg. Bildet ble også brukt til å forsvare fornorskingen. Senere har nyheter ofte handlet om konflikter, slik at mange bare hører om samer når noe er vanskelig. Et bedre bilde får vi når samer selv lager filmer, bøker og nyheter, og når vi møter vanlige hverdager og ikke bare gamle bilder. Lærebøker bør også fortelle hvem som har skrevet kildene, for da kan elever se at en framstilling alltid er et valg.", 70, ["Jeg har beskrevet hvordan gruppen ble framstilt", "Jeg har forklart hvordan det kan ha påvirket holdninger", "Jeg har foreslått hva som gir et bedre bilde", "Jeg bruker respektfulle ord"]]
};
samf({
  id: "sf9-historiebruk", navn: "Hvordan historien blir brukt", ikon: "🏛️", om: "Hvem forteller, hva blir utelatt, og hvordan påvirker det oss?", lang: true, uprovd: true,
  forklar: () => [
    { t: "**Fortiden** er det som skjedde. **Historien** er det vi forteller om det. Ingen kan ta med alt. Derfor er enhver framstilling et **utvalg**.", f: F.flyt(["Alt som skjedde", "Kildene som finnes", "Det noen velger ut", "Fortellingen vi møter"], { farger: ["graa", "bla", "lilla", "gronn"] }) },
    { t: "Vi møter historie mange steder: lærebøker, filmer, museer, statuer, taler, spill og familiehistorier. Alle disse er **historiebruk**, og de har ulike mål.", f: spalter([["Lære", "bla", ["Skolebøker, forskning"]], ["Samle", "gronn", ["Nasjonaldager, minnesmerker"]], ["Underholde", "oransje", ["Filmer, spill"]], ["Overbevise", "rod", ["Taler, propaganda"]]]) },
    { t: "**Hvem fikk ikke være med?** Lenge handlet historiebøkene mest om konger, kriger og kjente menn. Kvinner, arbeidere, samer og minoriteter sto det lite om. Utvalget påvirker hvem vi tror har betydd noe.", f: FIG.museum() },
    { t: "**Framstillinger får følger.** Dolkestøtlegenden i Tyskland påsto at landet tapte første verdenskrig på grunn av forræderi hjemme. Det var feil, men den ble brukt til å skape hat mot jøder og politiske motstandere.", f: F.flyt(["En falsk fortelling om 1918", "Noen får skylden", "Hatet vokser", "Fortellingen brukes til å få makt"], { farger: ["oransje", "rod", "rod", "graa"] }) },
    { t: "**Ord betyr noe.** «Lapp» ble brukt om samer av utenforstående og oppleves nedsettende. «Same» er folkets eget ord. Når ordene endres, er det ofte fordi flere har fått være med og fortelle." },
    { t: "**Fire spørsmål til enhver framstilling:** Hvem forteller? Når og hvorfor? Hvem mangler? Hvilke kilder bygger den på? Prøv spørsmålene på eksemplene i tidslinjen. Da kan du bruke både gamle bøker, filmer og statuer uten å bli lurt av dem.", f: F.tidslinje([[1880, "Gokstadskipet graves ut"], [1906, "Kroning i Nidarosdomen", "lilla"], [1948, "Film om tungtvannet", "oransje"], [1979, "Alta-saken i nyhetene", "gronn"], [2005, "FN vedtar minnedag"], [2023, "Kommisjonens rapport", "rod"]]) }
  ],
  H: `1880 # Gokstadskipet graves ut # et vikingskip ble gravd ut i Vestfold, og mange ble stolte av den gamle historien
1906 # Kroning i Nidarosdomen # det nye kongehuset ble knyttet til middelalderen da Haakon 7. ble kronet i Trondheim
1948 # Film om tungtvannet # filmen «Kampen om tungtvannet» fortalte om sabotørene under krigen
1979 # Alta-saken i nyhetene # samer sultestreiket foran Stortinget, og mange fikk øynene opp for samenes historie
2005 # FN vedtar minnedag # FN gjorde 27. januar til minnedag for ofrene for holocaust
2012 # Politiet beklager # politiet beklaget sin rolle i arrestasjonene av jøder i 1942
2023 # Kommisjonens rapport # Sannhets- og forsoningskommisjonen samlet fortellinger om fornorskingen`,
  B: `1 # historiebruk # hvordan fortiden brukes i for eksempel film, taler og museer # historiebruken
1 # minnesmerke # noe som er satt opp for å huske en person eller hendelse # minnesmerket|minnesmerker
12 # utvalg # det noen har valgt å ta med, og det de har latt være # utvalget
2 # førstehåndskilde # en kilde fra noen som var der, eller fra tiden det handler om # førstehåndskilder|primærkilde
2 # andrehåndskilde # en kilde som bygger på andre kilder # andrehåndskilder|sekundærkilde
2 # perspektiv # stedet eller synet noe blir fortalt fra # perspektivet
3 # myte # en utbredt fortelling som ikke stemmer med det kildene viser # myten|myter
3 # nasjonalisme # tanken om at eget folk hører sammen og bør ha sin egen stat # nasjonalismen
3 # anakronisme # noe som er plassert i feil tid # anakronismen|anakronismer
4 # konspirasjonsteori # en påstand om at en hemmelig gruppe står bak, uten gode bevis # konspirasjonsteorier
4 # historierevisjon # ny vurdering av fortiden på grunnlag av nye kilder eller spørsmål # =`,
  Q: `1 # Hva er forskjellen på fortid og historie? # Historie er det vi forteller om fortiden # Fortid er bare det som skjedde i går|Historie er alltid oppdiktet|Det er ingen forskjell # Fortiden kan ikke gjøres om. Men fortellingene om den kan endres når vi finner nye kilder.
1 # Hvilket av disse er historiebruk? # En film om vikingene # En værmelding for i morgen|En handleliste|En oppskrift på vafler # Film, museer, statuer og taler bruker fortiden til å lære bort, samle, underholde eller overbevise.
1 # Hvilken kilde er en førstehåndskilde til krigen i Norge? # En dagbok fra 1942 # En film fra 2020|En lærebok fra i fjor|Et dataspill om krigen # Dagboken er skrevet av en som levde da. De andre bygger på andre kilder.
1 # Hvorfor setter folk opp minnesmerker? # For å huske noen eller noe # For å måle vinden|For å vise vei til skolen|For å selge steinen # Minnesmerket sier også noe om hva de som satte det opp, syntes var viktig.
1 # Hvem handlet eldre historiebøker mest om? # Konger, krig og kjente menn # Barn og unge|Kvinner og arbeidere|Samer og kvener # Det betyr ikke at andre var uviktige, bare at de ble utelatt.
1 # Hva er et perspektiv i en fortelling? # Synet noe blir fortalt fra # Lengden på teksten|Datoen den ble trykt|Fargen på bildene # En slave og en slaveeier ville ha fortalt svært ulikt om samme dag.
2 # Hva var dolkestøtlegenden? # En falsk forklaring på det tyske nederlaget i 1918 # En sann historie om en italiensk konge|Et norsk eventyr om en modig gutt|En lov om forbud mot våpen # Den hevdet at landet ble forrådt innenfra. Historikere er enige om at den er feil.
2 # Hvorfor er en film om en ekte hendelse ikke det samme som en historiebok? # Filmen dikter ofte for å gjøre fortellingen spennende # Filmen må alltid være kortere enn en time|Filmen bygger aldri på noe som er sant|Filmen kan ikke vise mennesker fra fortiden # Filmen kan likevel gi interesse og innlevelse. Man bør bare ikke bruke den som eneste kilde.
2 # Hva betyr det at en framstilling er et utvalg? # At noen har valgt hva som er med # At alt som skjedde, er med|At den er kåret til den beste|At den er skrevet av mange # Spør alltid hva som er utelatt, og hvorfor.
2 # Hvorfor sier vi «same» og ikke «lapp»? # Det er det navnet folket selv bruker # Det er et kortere ord|Det er det gamle, norske ordet|Det er det samme som «finne» # «Lapp» ble brukt av andre og oppleves nedsettende. Det er god skikk å bruke navn folk selv har valgt.
2 # Hva viser et gammelt fotografi fra kolonitiden tydeligst? # Hva fotografen ville vise fram # Hva alle på bildet tenkte|Hvordan hele landet så ut|At alle på bildet hadde det bra # Den som holdt kameraet, valgte motiv og oppstilling. Folk på bildet fikk ofte ikke bestemme.
2 # Hvorfor feirer mange land en nasjonaldag? # For å samle folk rundt en felles fortelling # For å markere årets lengste dag|For å telle hvor mange som bor der|For å erstatte alle andre fridager # Fortellingen kan skape samhold. Den bør også ha plass til dem som har hatt en annen erfaring.
3 # Hvordan kunne lærebøker rundt 1900 påvirke synet på samer? # Elever lærte at samer var mindre utviklet # Elever lærte å snakke samisk flytende|Elever fikk lese samers egne tekster|Elever lærte at alle folk er like mye verdt # Når skolen sier noe, virker det som fakta. Slike framstillinger gjorde det lettere å forsvare fornorskingen.
3 # Hvorfor endrer historiebøker seg over tid? # Nye kilder og spørsmål gir ny kunnskap # Fortiden forandrer seg for hvert år|Gamle bøker er alltid skrevet av løgnere|Forlagene vil bare ha nye bilder # Da historikere begynte å spørre etter kvinner og arbeidere, fant de kilder som lenge hadde ligget i arkivene.
3 # Hvorfor kan en overdrevet heltefortelling være et problem? # Den skjuler feil, tvil og dem som ble rammet # Den gjør at ingen vil høre historien|Den er alltid forbudt å fortelle|Den gjør at helten får for lite ære # Helter kan være ekte. Men et bilde uten nyanser gjør det vanskeligere å lære av det som skjedde.
3 # Hvordan kan et regime ha nytte av å styre historiebøkene? # Det kan få makten sin til å virke naturlig # Det kan gjøre skoledagen kortere|Det kan få flere til å stille spørsmål|Det kan gjøre fortiden annerledes enn den var # I Sovjetunionen under Stalin ble for eksempel personer fjernet fra bilder og bøker.
3 # Hva skiller en konspirasjonsteori fra en historisk forklaring? # Forklaringen kan prøves mot kilder # Forklaringen er alltid kortere|Konspirasjonsteorien har alltid flere forfattere|Konspirasjonsteorien er alltid eldre # Den som tror på konspirasjonen, regner ofte manglende bevis som et tegn på at noe skjules. Da kan den aldri motbevises.
3 # Hvorfor er det viktig hvem som får fortelle om en gruppe? # Den som forteller, velger ord og hva som teller # Bare forskere har lov til å fortelle historie|En gruppe har alltid bare én fortelling|Historien blir kortere når færre forteller # Når grupper selv får fortelle, kommer andre erfaringer fram. Det beste bildet får vi av flere stemmer.
4 # Hva har forandret seg mellom de to utdragene? # Hvem som blir sett på som problemet # Hvor lange setningene er|Hvilket land det handler om|At ett av dem er skrevet på samisk # I det første er samene «problemet» som skal løses. I det andre er det statens politikk som blir kritisert. # Hvem gjør noe galt i hver av tekstene? # larebok
4 # Hva er poenget med lappen under statuen? # At mange som bidro, ikke er nevnt # At statuen er laget av feil stein|At mannen ikke fantes|At skiltet er vanskelig å lese # Spørsmålet minner om arbeiderne. Statuer hyller ofte én person for noe mange gjorde sammen. # Hvem kan ha båret steinene? # statue
4 # Hva bør teksten på slutten av filmen få deg til å gjøre? # Sjekke hva som faktisk er sant # Slutte å se filmer om historie|Tro på alt, siden den er «sann»|Tro at alt i filmen er løgn # Teksten er ærlig om at filmen blander fakta og diktning. Da må du bruke andre kilder for å skille. # Hva sier teksten om personene og hendelsene? # film
4 # Hvordan blir historien brukt i talen? # Til å forsvare en konflikt i dag # Til å forklare gamle kilder|Til å be om unnskyldning|Til å underholde barn # Taleren bruker forfedrene for å skape følelser og få støtte, uten å nevne hva kildene viser. # Hva vil taleren at folk skal mene om naboen? # tale
4 # Hva forteller de to utstillingene om tiden de ble laget i? # Hvem man mente var viktige å vise fram # Hvor mange som bodde i bygda|Hvilke maskiner som var dyrest|At bygda ikke hadde kvinner i 1965 # Industribygda er den samme. Det er spørsmålene og verdiene som har endret seg. # Hvem er med i 2020, men ikke i 1965? # museum
4 # Begge setningene er riktige. Hvordan skiller de seg? # Den norske viser en følelse, den svenske er nøytral # Den svenske har feil årstall|Den norske nevner ikke året|De handler om to ulike hendelser # Ordet «endelig» viser at forfatteren ser det som noe man har ventet på. Små ord kan vise perspektivet. # Se på ordet «endelig». # to1905
4 # Hvorfor ble vikingtiden mye brukt i Norge rundt 1905? # Den nye staten ville vise at den hadde gamle røtter # Vikingene hadde bestemt at unionen skulle oppløses|Det var nettopp funnet ut at vikinger hadde levd|Svenskene hadde aldri hatt vikinger # Navn som Haakon og Olav knyttet det nye kongehuset til middelalderens konger.
5 # En byggherre finner en gammel gravplass. Hvilket spørsmål handler om historiebruk? # Hvordan skal stedet minnes, og hvem bør bestemme det? # Hvor dyp er grunnmuren?|Hvor mye koster gravemaskinen?|Når er bygget ferdig malt? # Etterkommere, lokalsamfunn og forskere kan ha ulike syn på hva som er en verdig løsning.
5 # Et spill lar deg spille en soldat i 1942. Hva er den beste måten å bruke det i historietimen på? # Undersøke hva som stemmer med kildene, og hva som mangler # Bruke det i stedet for læreboka|Forby alle spill om historie|La den som vinner, få best karakter # Spill kan gi innlevelse i steder og teknikk, men viser sjelden de sivile, frykten og det som skjedde etterpå.
5 # En nettside har «den sanne historien de skjuler for deg». Hva er det klokeste første steget? # Sjekke hvem som står bak, og hvilke kilder den viser til # Dele siden før den blir fjernet|Tro på den fordi den er spennende|Slutte å lese historie # Historie bygger på kilder andre kan kontrollere. At noe kalles «skjult», er ikke et bevis.
5 # Du skal lage en podkast om byen din i 1944. Hva gir det mest rettferdige bildet? # Å bruke flere stemmer og si hva du ikke vet # Å bare fortelle om den modigste personen|Å dikte opp samtaler uten å si fra|Å ta med alle årstallene du finner # Åpenhet om usikkerhet gjør deg mer troverdig, ikke mindre.
5 # Et land vil forby lærere å snakke om urett staten har gjort. Hva er den mest sannsynlige følgen? # Elever får vanskeligere for å kjenne igjen ny urett # Uretten blir borte fra fortiden|Alle blir mer stolte og mer kritiske|Elevene får vite mer om uretten # Et land kan være stolt av noe og samtidig være ærlig om noe annet. Åpenhet er en styrke i et demokrati.
5 # Hva er den beste grunnen til å lese gamle lærebøker med fordommer i? # De er kilder til hva folk lærte å mene # De gir et riktig bilde av minoriteter|De er morsomme og ufarlige|De er bedre enn nye bøker # Vi leser dem kritisk, som kilder til holdninger, ikke som kilder til hvordan gruppene var.`,
  P: `1 # En statue forteller hva noen har ønsket å hylle. # En statue forteller alt om livet til en person.
1 # En dagbok fra 1905 er en førstehåndskilde til 1905. # En film fra 2005 er en førstehåndskilde til 1905.
2 # Historikere kan endre mening når de finner nye kilder. # Historikere kan aldri endre mening om fortiden.
2 # En film kan være både lærerik og unøyaktig. # Alt i en film om historie må være sant.
3 # Det som er utelatt, kan påvirke oss like mye som det som er med. # Det som er utelatt fra en fortelling, har ingen betydning.
3 # En falsk fortelling om fortiden kan få alvorlige følger. # Fortellinger om fortiden har aldri påvirket politikk.
4 # En fordomsfull kilde kan fortelle oss om holdningene i sin tid. # En fordomsfull kilde kan aldri brukes til noe.
4 # Lærebøker er også skrevet fra et perspektiv. # Lærebøker er de eneste tekstene uten perspektiv.
5 # Tolkninger av historien kan være mer eller mindre godt begrunnet. # Alle tolkninger av historien er like gode.
5 # Å sette opp et nytt skilt ved en statue er også historiebruk. # Historiebruk er bare noe man drev med før i tiden.`,
  R: `23 # Slik blir en framstilling av fortiden til. Sett det i rekkefølge. # Noe skjer|Noen etterlater seg spor, som brev og ting|En historiker velger spørsmål og kilder|Historikeren tolker og skriver|En leser tolker teksten på sin måte # Det tas valg på hvert eneste trinn.
45 # Slik kan en falsk fortelling få makt. Sett det i rekkefølge. # Noen lager en enkel forklaring på et nederlag|En gruppe får skylden uten bevis|Fortellingen gjentas i aviser og taler|Mange begynner å tro på den|Politikere bruker den til å innføre urett # Slik ble dolkestøtlegenden brukt i Tyskland mellom krigene.`,
  Y: `12 # En dagbok fra tiden er en [førstehåndskilde|andrehåndskilde|myte]. En lærebok som bygger på mange kilder, er en [andrehåndskilde|førstehåndskilde|statue]. # Begge kan være nyttige, men de brukes på ulike måter.
3 # Enhver fortelling om fortiden er et [utvalg|bevis|spill]. Derfor bør du spørre hvem som [mangler|vinner|ler]. # Det som er utelatt, kan være like viktig som det som er med.
4 # Ordet «endelig» kan vise forfatterens [perspektiv|alder|navn]. Slike små ord gjør at en tekst ikke er helt [nøytral|lang|gammel]. # Se etter ord som viser glede, sorg eller skyld.`,
  A: `23 # Koble typen historiebruk til det vanligste målet. # nasjonaldag = å samle folk|lærebok = å gi kunnskap|spillefilm = å underholde|propaganda = å overbevise uten motargumenter|minnesmerke = å hedre og huske
45 # Koble framstillingen til en mulig følge. # samer omtales som tilbakestående = fornorsking virker riktig for mange|jøder får skylden for et nederlag = hat og forfølgelse får støtte|bare motstandsfolk vises i filmer = folk glemmer dem som samarbeidet|krigsseilerne nevnes sjelden = de får sen anerkjennelse|kvinner mangler i læreboka = det ser ut som de ikke bidro`,
  S: [
    { g: "123", sp: "Førstehåndskilde eller andrehåndskilde til andre verdenskrig i Norge?", sp1: "Førstehåndskilde eller andrehåndskilde til andre verdenskrig i Norge?", k: ["Førstehåndskilde", "Andrehåndskilde"], t: `0 # Et rasjoneringskort fra 1943 # Kortet er fra tiden det handler om
0 # En dagbok fra Finnmark i 1944 # Forfatteren opplevde det selv
0 # En illegal avis # Den ble laget under okkupasjonen
0 # Et brev fra en fange på Grini # Brevet er skrevet av en som var der
0 # En plakat fra NS # Plakaten er laget i samtiden
1 # En lærebok for 9. trinn # Boka bygger på mange andre kilder
1 # En dokumentarfilm fra 2015 # Den er laget lenge etterpå
1 # En artikkel i et leksikon # Leksikonet sammenfatter det andre har funnet ut
1 # Et dataspill om krigen # Spillet er laget av folk i vår tid
1 # En podkast av to historikere # De forteller ut fra andre kilder` },
    { g: "45", sp: "Hva er hovedmålet med denne historiebruken?", sp1: "Hva er hovedmålet her?", k: ["Å gi kunnskap", "Å samle eller minnes", "Å overbevise"], hint: "Vil avsenderen at du skal vite mer, føle fellesskap eller mene noe bestemt?", t: `0 # En forsker skriver om levekår i 1880-årene # Forskning skal gi ny kunnskap
0 # Et museum viser hvordan samer og kvener levde sammen # Museet vil lære bort
0 # Et leksikon forklarer unionsoppløsningen # Leksikonet gir oversikt
1 # Folk legger ned blomster ved et minnesmerke 8. mai # De minnes dem som døde
1 # En by feirer at den fyller 500 år # Feiringen skaper fellesskap
1 # Skolen har et minutts stillhet 27. januar # Ofrene for holocaust blir minnet
2 # En politiker sier at forfedrene ville ha stemt på partiet # Fortiden brukes for å vinne stemmer
2 # En reklame lover «ekte vikingkraft» i boksen # Fortiden brukes for å selge
2 # Et regime trykker skolebøker der lederen aldri tar feil # Boka skal gi lederen støtte` }
  ],
  X: [[[1, 2, 3, 4, 5], 1, (r, n) => { const [sp, eksempel, min, sjekk] = HFRI[n]; return { type: "fri", sp, eksempel, min, sjekk }; }]]
});
}
