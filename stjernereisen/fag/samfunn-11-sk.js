/* Samfunnskunnskap VG1, del 1: metode, argumentasjon, ideologier, identitet, kropp og grenser, økonomi og digitale spor. Planen står i plan/samfunn-11-sk.js. */
{
/* ---------- Hjelpere (de samme står i samfunn-11-sk.js og samfunn-11-skb.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }          X  [[grader, vekt, (r, n) => oppgave], …]
   Kilder, tall og personer er laget for oppgavene når det ikke står noe annet. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Ord som «alle», «bare» og «aldri» er ofte et varselsignal.", rekke: "Hva må være på plass før det neste kan skje?", par: "Ta det du er sikrest på først.", sorter: "Finn ut hva som kjennetegner hver gruppe, og prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av fagbegrepene fra forklaringen.", tall: "Skriv opp det du vet, og regn ett steg om gangen." };
const samf = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask), paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const L = {
    q: (r, n) => { const [, sp, svar, feil, los, hint, fig] = r.av(paa(Q, n)), hvis = {}, f = del(feil).map(x => { const [a, b] = x.split("~").map(y => y.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint, losning: los, fig: fig ? FIG[fig]() : undefined }; },
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    r: (r, n) => { const x = r.av(paa(R, n)), l = del(x[2]); return { type: "rekke", sp: x[1], svar: l, losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `${p[0]}: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0].replace(/^«(.*)»$/, "$1")}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${pkt(t[0])} ${pkt(t[2])}` })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.4, "p", nar(P, n)], [n < 3 ? 2 : 1.2, "b", B], [.8, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [.8, "m", paa(M, n)], [1.5, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0], L[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, R: _r, A: _a, Y: _y, M: _m, S: _s, X: _x, rask: _k, ...f } = o;
  ferdighet({ fag: "samfunn", trinn: 11, kap: "Samfunnskunnskap", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), LAGET = "laget for oppgaven", kr = v => tall(v) + " kr";

/* ============================== METODE ============================== */
FIG.sporre = () => F.ark("1. Er du enig i at den urettferdige leksebyrden bør fjernes?\n\n2. Hvor mange timer gjør du lekser? (Lite / Middels / Mye)\n\n3. Hva heter du, og hva stemmer foreldrene dine?", { tittel: "Spørreskjema, laget for oppgaven", farge: "oransje" });
FIG.is = () => F.utvikling(null, { serier: [["Issalg", [[1, 12], [3, 20], [5, 55], [7, 95], [9, 48]], "bla"], ["Drukninger", [[1, 5], [3, 9], [5, 26], [7, 44], [9, 20]], "rod"]], enhet: "antall per dag, januar (1) til september (9)" });
FIG.utvalg = () => F.tabell([["Skole", "Elever", "Ble spurt", "Svarte"], ["Hele skolen", "900", "300", "120"], ["Vg1", "310", "250", "110"], ["Vg3", "290", "10", "2"]]);
FIG.intervju = () => F.kilde("Intervjuer: Hvordan opplevde du å bytte skole?\nElev: Først var det fint å starte på nytt. Så merket jeg at alle kjente hverandre fra før. Jeg lo av vitser jeg ikke forsto.", { slag: "intervju", hvem: "Elev, 16 år", naar: "laget for oppgaven" });
FIG.overskrift = () => F.kilde("Åtte av ti unge mener at skoledagen starter for tidlig, viser vår store undersøkelse. 214 lesere trykket på avstemningen på nettsiden vår i helgen.", { slag: "nett", tittel: "Unge krever senere skolestart", hvem: "Nettavis", naar: "laget for oppgaven" });
samf({
  id: "sf11s-metode", navn: "Samfunnsfaglig metode", ikon: "🔎", om: "Problemstilling, utvalg, intervju, spørreskjema og hvor sikre funnene er.",
  forklar: () => [
    { t: "Samfunnsfag bygger på undersøkelser, ikke på magefølelse. Arbeidet følger gjerne fem steg, og **problemstillingen** styrer alt som kommer etter.", f: F.flyt(["Problemstilling: Hva vil jeg finne ut?", "Metode: Hvordan kan jeg finne det ut?", "Innsamling av data", "Analyse: Hva viser dataene?", "Konklusjon, og hvor sikker den er"], { farger: ["bla", "turkis", "gronn", "oransje", "rod"] }) },
    { t: "En god problemstilling er **avgrenset, åpen og mulig å undersøke**. «Ungdom og mobil» er et tema. «Hvordan påvirker mobilbruk om kvelden søvnen til elever på Vg1?» er en problemstilling.", f: spalter([["Tema", "graa", ["Ungdom og mobil", "Sier ikke hva du vil vite"]], ["Problemstilling", "gronn", ["Hvem: elever på Vg1", "Hva: mobilbruk om kvelden", "Sammenheng: søvn"]]]) },
    { t: "**Kvantitativ** metode gir tall fra mange, for eksempel spørreskjema og statistikk. **Kvalitativ** metode går i dybden hos få, for eksempel intervju og observasjon. Den ene er ikke bedre enn den andre: de svarer på ulike spørsmål.", f: spalter([["Kvantitativ", "bla", ["Mange deltakere, få spørsmål", "Hvor mange? Hvor ofte?", "Kan vise mønstre"]], ["Kvalitativ", "lilla", ["Få deltakere, mye tid", "Hvordan? Hvorfor?", "Kan vise tanker og meninger"]]]) },
    { t: "Skal svarene si noe om flere enn dem du spurte, må **utvalget være representativt**: det må ligne på hele gruppen. Tilfeldig trekning er tryggere enn å spørre vennene dine eller la folk melde seg selv.", f: F.svg(360, 150, F.tx(90, 20, "Hele gruppen", { s: 14 }) + F.tx(280, 20, "Utvalget", { s: 14 }) + Array.from({ length: 24 }, (_, i) => `<circle cx="${30 + (i % 6) * 24}" cy="${42 + Math.floor(i / 6) * 26}" r="8" fill="${FARGE[["bla", "oransje", "gronn"][i % 3]]}"/>`).join("") + F.linje(184, 80, 226, 80, { pil: true, f: "graa" }) + Array.from({ length: 6 }, (_, i) => A.inn(`<circle cx="${256 + (i % 3) * 24}" cy="${68 + Math.floor(i / 3) * 26}" r="8" fill="${FARGE[["bla", "oransje", "gronn"][i % 3]]}"/>`, .5 + i * .2)).join("")) },
    { t: "To mål på kvalitet: **Reliabilitet** er om målingen er pålitelig, altså om andre ville fått det samme. **Validitet** er om du måler det du faktisk ville måle. En vekt som alltid viser to kilo for mye, er pålitelig, men ikke gyldig.", f: spalter([["Reliabilitet", "turkis", ["Nøyaktig og etterprøvbart?", "Likt resultat om det gjentas?"]], ["Validitet", "oransje", ["Måler jeg det rette?", "Svarer dataene på spørsmålet?"]]]) },
    { t: "**Pass på:** At to ting endrer seg samtidig, betyr ikke at det ene er årsak til det andre. Issalg og drukninger øker begge om sommeren. Forklaringen er en **bakenforliggende variabel**: varmt vær gjør at flere både kjøper is og bader.", f: F.flyt(["Varmt vær", "Flere kjøper is, og flere bader", "Issalg og drukninger øker samtidig"], { farger: ["oransje", "bla", "graa"] }) }
  ],
  B: `1 # problemstilling # det konkrete spørsmålet en undersøkelse skal svare på # problemstillingen
1 # intervju # en samtale der én stiller spørsmål for å samle informasjon # intervjuet
1 # utvalg # de personene som faktisk blir undersøkt # utvalget
2 # hypotese # en antakelse om svaret som kan prøves mot data # hypotesen
2 # kvantitativ metode # innsamling av data som kan telles og måles, ofte fra mange # kvantitativ
2 # kvalitativ metode # innsamling av data som går i dybden, ofte hos få # kvalitativ
2 # observasjon # å se og notere systematisk hva folk faktisk gjør # observasjonen
3 # representativt utvalg # en gruppe som ligner på alle den skal si noe om # representativt
3 # reliabilitet # hvor pålitelig og etterprøvbar en måling er # pålitelighet|reliabiliteten
3 # validitet # hvor godt en undersøkelse måler det den er ment å måle # gyldighet|validiteten
3 # frafall # de som ble spurt, men som ikke svarte # frafallet
4 # korrelasjon # at to forhold varierer i takt, uten at årsaken er kjent # samvariasjon
4 # bakenforliggende variabel # et tredje forhold som påvirker begge de to man sammenligner # bakenforliggende faktor
4 # informert samtykke # at deltakere sier ja etter å ha fått vite hva de er med på # =
4 # operasjonalisering # å gjøre et uklart begrep om til noe som kan måles # operasjonalisere`,
  Q: `1 # Hva bør du bestemme aller først i en undersøkelse? # Hva du vil finne ut, formulert som et spørsmål # Hvilke diagrammer du skal bruke i rapporten|Hvor mange du skal intervjue|Hva du vil at konklusjonen skal bli # Problemstillingen avgjør hvilken metode og hvilke data du trenger. Konklusjonen kommer til slutt.
1 # Du vil vite hvor mange på skolen som tar buss. Hvilken metode passer best? # Et kort spørreskjema til mange elever # Et dybdeintervju med to elever|En samtale med rektor|En analyse av rutetabellen # «Hvor mange» krever tall fra mange. Da er et spørreskjema effektivt.
1 # Du vil forstå hvordan det føles å være ny i Norge. Hva passer best? # Lange samtaler med noen få som har opplevd det # Statistikk over innvandringen til Norge|Et skjema med bare ja og nei|En avstemning blant alle på skolen # Opplevelser er vanskelige å fange i avkrysning. I et intervju kan folk forklare med egne ord.
1 # Hvilket av disse er en problemstilling? # Hvorfor slutter mange med idrett i tenårene? # Idrett og ungdom i Norge|Idrett er bra for helsen til ungdom|Alt om fotball, håndball og ski # En problemstilling er et spørsmål som kan undersøkes. De andre er temaer eller påstander.
1 # Hva kjennetegner en anonym deltaker i en undersøkelse? # Ingen kan finne ut hvem det er # Deltakeren har ikke svart på noe|Deltakeren har oppgitt feil navn og alder|Deltakeren har betalt for å være med # Anonymitet betyr at ingen, heller ikke forskeren, kan finne ut hvem svaret kommer fra.
1 # Hvorfor er det lurt å prøve spørreskjemaet på noen få først? # Du oppdager uklare spørsmål før alle får skjemaet # Du får flere svar å telle opp|Du slipper å spørre flere etterpå|Du vet på forhånd at hypotesen er riktig # En slik prøve kalles en pilot. Misforståelser er lettere å rette før skjemaet sendes ut.
1 # Hva er primærdata? # Data du samler inn selv # Data fra barneskolen|Data som er viktigst i rapporten|Data hentet fra en lærebok # Primærdata lager du selv, for eksempel med intervju. Sekundærdata er samlet inn av andre, som statistikk fra SSB.
1 # Hvor finner du best offisiell statistikk om Norge? # Statistisk sentralbyrå # Et diskusjonsforum på nettet|En bedrifts reklameside|En konto med mange følgere # SSB er landets sentrale produsent av offisiell statistikk, og metoden er åpen for alle.
2 # Hva er galt med spørsmålet «Er du enig i at den dumme regelen bør fjernes?» # Det er ledende og legger svaret i munnen på folk # Det er for kort til å gi et tydelig svar|Det kan bare besvares av voksne|Det kan ikke besvares med tall # Ordet «dumme» forteller hva du bør svare. Et nøytralt spørsmål er: «Hva mener du om regelen?»
2 # Se på spørreskjemaet. Hvilken svakhet har spørsmål 2? # Svarene betyr ulike ting for ulike folk # Det spør om noe som er forbudt å spørre om|Det har for mange svaralternativer å velge mellom|Det kan ikke besvares av elever på Vg1 # «Mye» kan være to timer for én og ti for en annen. Bruk tall, som «0–2 timer» og «3–5 timer». # Hva betyr «middels» for deg, og for naboen? # sporre
2 # Se på spørreskjemaet. Hva er det største problemet med spørsmål 3? # Det samler inn personopplysninger uten grunn # Det er formulert på en for vanskelig måte|Det gir data som ikke kan telles opp|Det burde ha stått først i skjemaet # Navn og politisk syn er opplysninger som krever godt grunnlag. Samle aldri inn mer enn du trenger. # # sporre
2 # Hva er sekundærdata? # Data som andre har samlet inn # Data som er mindre viktige enn andre|Data du samler inn på andre forsøk|Data som er samlet inn i smug # Statistikk, avisartikler og andres forskning er sekundærdata når du bruker dem i din egen undersøkelse.
2 # Hva er en styrke ved kvalitative intervjuer? # Du kan stille oppfølgingsspørsmål # Du kan regne ut nøyaktige prosenter|Du kan uttale deg om hele Norge|Du får svar fra tusenvis på kort tid # Et intervju gir mulighet til å spørre «hvorfor» og «hva mener du med det?»
2 # Hva er en styrke ved spørreskjemaer? # Mange får de samme spørsmålene, så svarene kan sammenlignes # Du får vite hva hver enkelt innerst inne mener|Du slipper å tenke over spørsmålene|Du ser hva folk faktisk gjør i hverdagen # Når alle får de samme spørsmålene, kan svarene telles og sammenlignes.
2 # Hvorfor bør du ikke bare spørre vennene dine? # De ligner ofte på deg, så utvalget blir skjevt # De har ikke lov til å delta|De vil aldri svare på spørsmålene|De har for mange meninger om saken # Venner er gjerne like i alder, interesser og bakgrunn. Da blir utvalget skjevt.
2 # Hva betyr det at deltakelsen er frivillig? # Man kan si nei eller trekke seg # Man får betalt for å være med til slutt|Man kan velge hvilke svar som skal telle|Man må delta dersom læreren har bestemt det # Den som blir spurt, skal kunne si nei og ombestemme seg uten å måtte forklare hvorfor.
3 # 900 elever går på skolen. Hvilket utvalg gir sikrest svar om alle? # 100 trukket tilfeldig fra elevlisten # 100 som sto i kantinekøen på en fredag|100 som meldte seg etter en plakat|100 fra det samme utdanningsprogrammet # Tilfeldig trekning gir alle samme sjanse til å bli med. De andre måtene gir en skjev gruppe.
3 # Se på tabellen. Hvorfor kan skolen ikke si så mye om Vg3 ut fra undersøkelsen? # Bare to av 290 elever på trinnet har svart # Vg3 har flere elever enn Vg1 til sammen|Skolen spurte alle på Vg3 to ganger|Elever på Vg3 er for gamle til å delta # To svar av 290 elever gir ikke grunnlag for å uttale seg om trinnet. # Sammenlign kolonnene for Vg1 og Vg3. # utvalg
3 # Hva slags data gir teksten? # Kvalitative data om en personlig erfaring # Kvantitative data fra et stort utvalg|Statistikk om bytte av skole i Norge|Sekundærdata fra en historisk kilde # Eleven beskriver en opplevelse med egne ord. Den kan ikke telles, men den kan tolkes. # # intervju
3 # Hvilken tolkning av intervjuet er best begrunnet? # Eleven prøvde å passe inn # Elever som bytter skole, trives dårlig|Skolen har mye mobbing i klassene|Eleven angrer på at familien flyttet # Eleven lo av vitser uten å forstå dem. Resten er mer enn teksten gir grunnlag for. # Hold deg til det som faktisk blir sagt. # intervju
3 # Hva er den største svakheten ved undersøkelsen i nettavisen? # Leserne valgte selv å svare, så utvalget er skjevt # Tallet 214 er for høyt til å regne med|Spørsmålet handler ikke om samfunnet|Det ble brukt prosent i stedet for antall # Selvutvalg betyr at de mest engasjerte svarer. 214 lesere er ikke et tverrsnitt av norsk ungdom. # Hvem trykker på slike avstemninger? # overskrift
3 # En gruppe måler «trivsel» ved å telle fraværsdager. Hva er problemet? # Validiteten er lav, for fravær kan ha andre årsaker # Reliabiliteten er lav, for fravær kan ikke telles|Utvalget er for stort til å analyseres|Metoden er kvalitativ og gir ikke tall # Fravær kan telles nøyaktig, men det kan skyldes sykdom og mye annet. Det måler ikke nødvendigvis trivsel.
3 # To elever koder de samme intervjuene og får helt ulike resultater. Hva svekkes? # Reliabiliteten # Anonymiteten til dem som ble intervjuet|Problemstillingen|Det informerte samtykket # Pålitelige funn skal kunne etterprøves. Når to får ulikt svar, er reglene for kodingen for uklare.
3 # Hva er feltarbeid? # Å være til stede og observere over tid # Å samle inn planter fra en åker eller eng|Å sende ut et skjema på e-post til mange|Å lese gjennom andres forskning på et bibliotek # Forskeren deltar eller ser på i miljøet som studeres, for å forstå det innenfra.
4 # Se på grafen. Hva er den beste konklusjonen? # Et tredje forhold kan forklare begge # Is gjør folk til dårligere svømmere|Drukninger får folk til å kjøpe mer is|Tallene må være feil, for de henger sammen # Varmt vær gjør at flere kjøper is, og at flere bader. Samvariasjon er ikke bevis for årsak. # Hva er spesielt med månedene midt på året? # is
4 # Elever med eget skrivebord har bedre karakterer. Hva må undersøkes før vi sier at skrivebordet er årsaken? # Om familienes økonomi er forskjellig # Om skrivebordene er laget av tre eller metall|Om karakterene ble satt av en lærer|Om alle elevene liker å gjøre lekser # Familier med god økonomi har ofte både plass til skrivebord og andre fordeler. Det kan være en bakenforliggende variabel.
4 # 300 ble spurt, og 90 svarte. Hvorfor kan det være et problem? # De som svarte, kan skille seg ut # Det er ulovlig med under halvparten|90 personer er for mange å analysere|Svarprosenten ble høyere enn planlagt # Svarprosenten er 30. Hvis de som lot være å svare, mener noe annet, blir bildet skjevt.
4 # Du intervjuer en venn om familiekonflikter. Hva er den viktigste etiske utfordringen? # Vennen kan bli gjenkjent i oppgaven # Vennen kan komme til å snakke for lenge|Oppgaven kan bli mer personlig enn andres|Du kan få færre sider enn du hadde tenkt # Selv uten navn kan detaljer avsløre hvem det er. Bytt ut detaljer, og la vennen lese det du skriver.
4 # Hvorfor kan det være lurt å kombinere spørreskjema og intervju? # Metodene veier opp for hverandre # Da slipper man å lage problemstilling|Da blir alle svarene helt like|Da trenger man ikke samtykke fra deltakerne # Skjemaet viser hvor vanlig noe er, og intervjuet viser hvorfor. Det kalles metodetriangulering.
4 # «Vi beviser at sosiale medier gjør unge ulykkelige», skriver en gruppe etter 40 spørreskjemaer. Hva bør de endre? # De må ta forbehold og beskrive en sammenheng, ikke et bevis # De må fjerne alle tallene fra rapporten|De må skrive at sosiale medier er bra for unge|De må spørre de samme elevene om igjen # 40 svar på ett tidspunkt kan vise en sammenheng i gruppen, men ikke bevise årsak.
4 # En forsker er selv aktiv i organisasjonen hun studerer. Hva er mest ryddig? # Å være åpen om rollen sin # Å skjule rollen for leserne av rapporten|Å la være å bruke noen form for kilder|Å love at resultatet blir positivt # Ingen er helt uten ståsted. Når forskeren er åpen om det, kan leserne vurdere funnene selv.
4 # Hvordan kan «god økonomi» operasjonaliseres? # Som inntekt per person i husholdningen # Som en følelse forskeren får av familien|Som noe alle selv vet hva er for noe|Som et ord man bør unngå i en rapport # Å operasjonalisere er å gjøre begrepet målbart. Da kan ulike personer sammenlignes på samme måte.
5 # Du vil undersøke om en ny mobilregel har gitt bedre klassemiljø. Hvilket opplegg er sterkest? # Måle før og etter, og sammenligne med en annen skole # Spørre rektor om hun er fornøyd med den nye regelen hun innførte|Måle bare etterpå og anta at alt skyldes regelen|Spørre de elevene som var mest imot regelen # Uten en måling fra før vet du ikke om noe er endret. En skole uten regelen viser om endringen kunne kommet uansett.
5 # To undersøkelser om stress gir motsatt resultat. Hva bør du undersøke først? # Hvem de spurte, når det var, og hvordan spørsmålene lød # Hvilken av dem som har flest diagrammer|Hvilken som passer best med det du mener|Hvem som publiserte sin rapport raskest # Ulike spørsmål, utvalg og tidspunkt kan forklare forskjellen. Å velge den du liker best, er bekreftelsesfelle.
5 # En kommune spør på nettsiden sin hva innbyggerne synes om nettsiden. Hvem mangler i svarene? # De som ikke bruker nettsiden i det hele tatt # De som er mest fornøyde med innholdet|De som jobber med nettsiden til daglig|De som leser kommunens nyheter ofte # Metoden når bare dem som alt er der. De som sliter med digitale tjenester, blir usynlige.
5 # «Andelen som mobbes, gikk fra 4 til 6 prosent.» Hva er riktig beskrivelse? # Økning på 2 prosentpoeng # Økning på 2 prosent sammenlignet med før|Økning på 150 prosent sammenlignet med før|Økningen er så liten at den ikke kan beskrives # Forskjellen er 2 prosentpoeng. Regnet i prosent er økningen 50, fordi 2 er halvparten av 4.
5 # Elevene vet at de blir observert, og oppfører seg roligere enn vanlig. Hva er dette et eksempel på? # At forskeren påvirker det som studeres # At utvalget er trukket helt tilfeldig|At kvalitative data aldri kan brukes|At hypotesen var riktig fra begynnelsen # Dette kalles gjerne forskereffekt eller kontrolleffekt. Lengre tid i miljøet kan gjøre den mindre.
5 # Hvilken påstand kan en undersøkelse med tolv dybdeintervjuer gi best støtte til? # Dette er ulike måter unge kan oppleve skolepress på # Halvparten av norsk ungdom opplever et sterkt press på skolen|Skolepresset har økt med ti prosent siden forrige tiår|Jenter i Norge opplever mer skolepress enn gutter gjør # Tolv intervjuer kan vise variasjon og dybde, men ikke hvor vanlig noe er i hele befolkningen.`,
  P: `1 # En problemstilling er et spørsmål. # En problemstilling er svaret på undersøkelsen.
1 # Deltakere skal kunne si nei til å være med. # Deltakere må svare på alt de blir spurt om.
12 # SSB lager offisiell statistikk om Norge. # SSB lager bare statistikk om idrett.
2 # Et intervju gir ofte kvalitative data. # Et intervju gir alltid tall fra mange mennesker.
2 # Ledende spørsmål kan påvirke svarene. # Ledende spørsmål gir de mest ærlige svarene.
3 # Et stort utvalg kan likevel være skjevt. # Et stort utvalg er alltid representativt.
3 # Høy reliabilitet garanterer ikke høy validitet. # Høy reliabilitet betyr at man måler det rette.
3 # Metoden må passe til problemstillingen. # Spørreskjema er den beste metoden uansett spørsmål.
4 # Samvariasjon er ikke det samme som årsak. # Når to ting øker samtidig, er den ene årsak til den andre.
4 # Lav svarprosent kan gjøre resultatet skjevt. # Lav svarprosent gjør resultatet mer nøyaktig.
4 # Forskere bør fortelle om svakheter ved studien. # Forskere bør skjule svakheter for å bli trodd.
5 # Funn blir sikrere når flere uavhengige studier peker samme vei. # Én enkelt studie er nok til å avgjøre et spørsmål for alltid.`,
  R: `12 # Sett arbeidet med en undersøkelse i rekkefølge. # Lage en problemstilling|Velge metode og utvalg|Samle inn data|Analysere dataene|Skrive konklusjonen # Hvert steg bygger på det forrige. Uten problemstilling vet du ikke hvilken metode som passer.
3 # Sett arbeidet med en spørreundersøkelse i rekkefølge. # Bestemme hva du vil finne ut|Formulere spørsmålene|Prøve skjemaet på noen få|Rette de uklare spørsmålene|Sende skjemaet til hele utvalget|Telle opp svarene # Uklare spørsmål må rettes før skjemaet sendes ut, for etterpå er det for sent.
45 # Sett arbeidet med en intervjustudie i rekkefølge. # Lage problemstilling og intervjuguide|Informere og få samtykke|Gjennomføre intervjuet|Skrive ut det som ble sagt|Finne mønstre på tvers av intervjuene|Skrive om funn og svakheter # Samtykket kommer før intervjuet, og mønstrene kan først finnes når samtalene er skrevet ut.`,
  A: `23 # Koble spørsmålet til metoden som passer best. # Hvor mange elever jobber ved siden av skolen? = spørreskjema til mange|Hvordan opplever nye elever de første ukene? = dybdeintervju|Hvem sitter sammen i kantina? = observasjon|Hvordan har folketallet endret seg siden 1950? = statistikk fra SSB|Hvordan omtaler avisene ungdom? = innholdsanalyse av artikler
45 # Koble svakheten til undersøkelsen. # Bare venner av forskeren er spurt = skjevt utvalg|Tre av fire svarte ikke = stort frafall|«Er du enig i at det er for dyrt?» = ledende spørsmål|Lykke måles med antall bilder på mobilen = lav validitet|Navnene står i rapporten = brudd på anonymitet`,
  Y: `1 # Først lager du en [problemstilling|konklusjon|rapport]. Så velger du en [metode|overskrift|karakter] som passer. # Metoden må passe til det du vil finne ut.
2 # Et spørreskjema til mange gir [kvantitative|kvalitative|historiske] data. Et langt intervju gir [kvalitative|kvantitative|tilfeldige] data. # Kvantitativ har med mengde å gjøre, kvalitativ med egenskaper og innhold.
3 # Et utvalg som ligner på hele gruppen, er [representativt|kvalitativt|anonymt]. Det får man best ved [tilfeldig|frivillig|rask] trekning. # Ved tilfeldig trekning har alle samme sjanse til å bli med.
4 # At to forhold endrer seg samtidig, kalles [korrelasjon|validitet|frafall]. Det betyr ikke at det finnes en [årsakssammenheng|problemstilling|populasjon]. # Et tredje forhold kan forklare begge.
5 # Når andre får samme resultat, tyder det på høy [reliabilitet|validitet|variasjon]. Når du måler det du ville måle, er [validiteten|reliabiliteten|svarprosenten] høy. # Reliabilitet er pålitelighet. Validitet er gyldighet.`,
  M: `3 # Trykk på de to spørsmålene som er nøytralt formulert. # Hvorfor er skolematen så dårlig?|*Hvor ofte spiser du i kantina?|Synes du også at prisene er urettferdige?|*Hva mener du om prisene i kantina?|Er du enig med alle andre i at kantina må pusses opp? # De nøytrale spørsmålene legger ikke noe svar i munnen på den som svarer.
4 # Trykk på setningen som trekker en konklusjon dataene ikke gir grunnlag for. # Vi spurte 60 elever på vår skole.|41 av dem sov under sju timer natt til undersøkelsen.|*Norsk ungdom sover altså mindre enn før.|Vi vet ikke om natten var typisk for elevene. # Utvalget er fra én skole, og det finnes ingen måling fra før å sammenligne med.
5 # Trykk på de to setningene som viser at gruppen er kritisk til sitt eget arbeid. # Vi intervjuet fem lærlinger i samme bedrift.|*Alle fem ble valgt av sjefen, og det kan ha påvirket svarene.|Lærlingene fortalte at de trivdes.|*Med flere bedrifter kunne bildet blitt et annet.|Vi takker alle som stilte opp. # God metodekritikk peker på hva som kan ha påvirket funnene, og hva som mangler.`,
  S: [
    { g: "123", sp: "Er dette kvantitativ eller kvalitativ metode?", k: ["Kvantitativ", "Kvalitativ"], hint: "Får du tall fra mange, eller dybde fra få?", t: `0 # Et skjema med avkrysning til 500 elever # Svarene kan telles
0 # Statistikk over fravær i ti år # Data i tall
0 # En telling av biler som passerer skolen # Antall kan måles
0 # En meningsmåling før et valg # Mange svarer på det samme
0 # Å regne ut gjennomsnittlig skjermtid # Et gjennomsnitt bygger på tall
0 # En tabell over medlemstall i lokale lag # Medlemstall er tall
1 # Et intervju på en time med en lærling # Går i dybden hos én
1 # En gruppesamtale om kroppspress # Meninger og erfaringer med egne ord
1 # Å følge et fotballag og skrive feltnotater # Observasjon i dybden
1 # Å tolke dagbøker fra fem personer # Innhold og mening
1 # Å analysere hvordan en film framstiller fattigdom # Tolkning av innhold
1 # En åpen samtale om det å flytte hjemmefra # Få personer, mye innhold` },
    { g: "345", sp: "Er dette et problem med utvalget, med spørsmålene eller med tolkningen?", sp1: "Hva er problemet her?", k: ["Utvalget", "Spørsmålene", "Tolkningen"], hint: "Hvem ble spurt? Hva ble de spurt om? Hva ble svarene brukt til?", t: `0 # Bare elever på biblioteket ble spurt om lesevaner # De leser trolig mer enn andre
0 # Skjemaet lå bare ute på en gruppe for treningsinteresserte # Gruppen er ikke typisk
0 # Fire av hundre svarte # Frafallet er enormt
0 # Alle som svarte, var over 60 år, men temaet var ungdom # Feil gruppe
1 # «Drikker du ofte?» uten å si hva «ofte» er # Uklart ord
1 # «Liker du matte og naturfag?» med bare ja eller nei # To spørsmål i ett
1 # «Er du enig med ekspertene i at …?» # Ledende spørsmål
1 # «Hva stemte du ved valget i 1995?» til en 16-åring # Spørsmålet passer ikke den som svarer
2 # «Kaffedrikkere tjener mer, så kaffe gir høy lønn» # Samvariasjon blir gjort til årsak
2 # «Ti av våre elever sier det, så det gjelder hele landet» # For stor generalisering
2 # «Ett svar passet ikke med hypotesen, så vi strøk det» # Data velges etter ønsket svar
2 # «Fra 1 til 2 saker er en dramatisk dobling» # Små tall blåses opp` }
  ],
  X: [[[2, 3, 4, 5], 1.2, (r, n) => {
    const spurt = r.av(n < 4 ? [100, 200, 400, 500] : [160, 240, 320, 360, 440, 800]), pst = r.av([20, 25, 30, 40, 45, 55, 60, 65, 70, 75, 80]), svarte = spurt * pst / 100;
    if (n < 4 || r.sjanse(.5)) return { type: "tall", sp: `${tall(spurt)} elever får et spørreskjema, og ${tall(svarte)} svarer. Hvor høy er svarprosenten?`, svar: pst, enhet: "%", hint: "Del antall som svarte, på antall som ble spurt.", losning: `${tall(svarte)} : ${tall(spurt)} = ${tall(pst / 100)}. Det er ${pst} %.` };
    const a = r.hel(8, 30), b = a + r.av([2, 3, 4, 5, 6, 8]); return { type: "tall", sp: `I 2020 svarte ${a} % at de var med i en organisasjon. I 2025 svarte ${b} % det samme. Hvor stor er økningen i prosentpoeng?`, svar: b - a, enhet: "prosentpoeng", hint: "Prosentpoeng er forskjellen mellom to prosenttall.", losning: `${b} − ${a} = ${b - a} prosentpoeng. Regnet i prosent ville økningen vært ${b - a} delt på ${a}. (Tallene er laget for oppgaven.)` };
  }]],
  rask: `Tall fra mange # kvantitativ # kvalitativ|anonym|historisk
Dybde hos få # kvalitativ # kvantitativ|statistisk|tilfeldig
Pålitelig måling # reliabilitet # validitet|frafall|hypotese
Måler det rette # validitet # reliabilitet|utvalg|frafall
Antakelse som prøves # hypotese # konklusjon|utvalg|kilde
De som blir spurt # utvalg # frafall|hypotese|variabel
De som ikke svarer # frafall # utvalg|validitet|metode
Varierer i takt # korrelasjon # årsak|validitet|samtykke
Ligner hele gruppen # representativt # ledende|anonymt|frivillig
Legger svar i munnen # ledende # åpent|nøytralt|anonymt
Data du lager selv # primærdata # sekundærdata|statistikk|frafall
Data fra andre # sekundærdata # primærdata|feltnotat|hypotese`
});

/* ============================== ARGUMENT ============================== */
FIG.innlegg = () => F.kilde("Kommunen bør gjøre bussen gratis for alle under 20 år. For det første vil flere unge komme seg på trening og jobb. For det andre blir det færre biler foran skolene. Noen sier at det blir for dyrt. Men kommunen bruker allerede store summer på parkering og vei.", { slag: "avis", tittel: "Gratis buss for unge", hvem: "Leserinnlegg", naar: "laget for oppgaven" });
FIG.toKilder = () => spalter([["Bransjen", "oransje", ["«Avgiften på sukker rammer norske arbeidsplasser og flytter handelen til Sverige.»"]], ["Pasientene", "bla", ["«Avgiften på sukker redder tenner og liv, og bør økes.»"]]]);
FIG.debatt = () => F.chat([["Mila", "Vi bør ha mobilfri skole. Det gir mer ro i timene."], ["Jonas", "Du vil bare at vi skal ha det kjedelig."], ["Mila", "Nei, jeg sa at det gir mer ro. Hva tenker du om det?"], ["Jonas", "Alle vet at det ikke virker."]]);
samf({
  id: "sf11s-argument", navn: "Argumenter og ståsted", ikon: "💬", om: "Bygge og avsløre argumenter, og se hvordan interesser former dem.",
  forklar: () => [
    { t: "Et **argument** er en grunn til å mene noe. Det har tre deler: **påstanden** (det du mener), **begrunnelsen** (hvorfor) og **belegget** (det som gjør begrunnelsen troverdig).", f: F.flyt(["Påstand: Bussen bør være gratis for unge", "Begrunnelse: Da kommer flere seg på jobb og trening", "Belegg: En kommune som prøvde det, fikk flere reisende"], { farger: ["bla", "gronn", "oransje"] }) },
    { t: "Skill mellom tre slags utsagn. **Fakta** kan sjekkes. **Vurderinger** bygger på fakta, men trekker en slutning. **Meninger** bygger også på verdier. I en god debatt er alle tre med, men de holdes fra hverandre.", f: spalter([["Fakta", "bla", ["«Prisen økte med 10 prosent»"]], ["Vurdering", "oransje", ["«Økningen vil gi færre passasjerer»"]], ["Mening", "rosa", ["«Bussen burde vært gratis»"]]]) },
    { t: "Alle har et **ståsted**. Interesser (hva jeg tjener på) og verdier (hva jeg synes er viktig) påvirker hvilke argumenter vi bruker, og hvilke kilder vi velger. To ærlige mennesker kan derfor se på de samme tallene og mene ulike ting.", f: FIG.toKilder() },
    { t: "At en avsender har interesser, betyr ikke at argumentet er feil. Det betyr at du bør sjekke det mot andre kilder. Spør: **Hvem sier dette? Hva vil de oppnå? Hva sier de ikke?**", f: F.flyt(["Hvem er avsenderen?", "Hva kan de tjene på saken?", "Hva er utelatt?", "Hva sier uavhengige kilder?"], { farger: ["bla", "oransje", "rosa", "gronn"] }) },
    { t: "**Vanlige feilgrep** i debatter: å angripe personen, å lage en stråmann (en dårligere utgave av det motparten sa), å late som om det bare finnes to valg, og å vise til at «alle vet» noe.", f: FIG.debatt() },
    { t: "**Pass på bekreftelsesfellen.** Vi husker det som støtter det vi alt mener. Et godt triks er å prøve å formulere motpartens beste argument, slik at motparten selv ville sagt: «Ja, det er det jeg mener.»" }
  ],
  B: `1 # påstand # det man vil at andre skal være enig i # påstanden
1 # begrunnelse # forklaringen på hvorfor man mener noe # begrunnelsen
1 # motargument # en grunn til å være uenig i et standpunkt # motargumentet
2 # belegg # fakta eller eksempler som støtter en begrunnelse # belegget
2 # personangrep # å kritisere den som snakker, i stedet for det som blir sagt # personangrepet
2 # stråmann # en forvrengt utgave av motpartens syn som er lettere å angripe # stråmannsargument|stråmannen
2 # interesse # noe en person eller gruppe har fordel av # interesser
3 # ståsted # de verdiene og erfaringene man ser en sak ut fra # =
3 # bekreftelsesfelle # å legge mest merke til det som støtter det man alt mener # bekreftelsesskjevhet
3 # falskt dilemma # å framstille en sak som om det bare finnes to valg # =
4 # premiss # noe som må være sant for at en konklusjon skal holde # premisset
4 # implisitt argument # et argument der noe er underforstått og ikke sagt rett ut # =
4 # kildekritikk # å vurdere hvor troverdig og relevant en kilde er # kildekritikken`,
  Q: `1 # Hva er påstanden i leserinnlegget? # Bussen bør være gratis for unge # Det blir færre biler foran skolene|Kommunen bruker penger på parkering|Flere unge vil komme seg på trening # Påstanden er det skribenten vil at du skal være enig i. De andre setningene er begrunnelser. # Hva vil skribenten at kommunen skal gjøre? # innlegg
1 # Hvilken setning er en mening? # Skoledagen burde starte senere # Skolen starter klokken 08.15|Klassen har 28 elever|Skolen ble bygd i 1974 # «Burde» viser at noen vurderer hva som er best. De andre setningene kan sjekkes.
1 # Hvilken setning er fakta? # Stortinget har 169 representanter # Stortinget burde ha flere unge|Politikere er for opptatt av penger|Valgkamper er spennende å følge # Antallet kan sjekkes. De andre bygger på hva noen synes.
1 # Hva er et motargument? # En grunn til å være uenig i et standpunkt # En kritikk av den som snakker|En gjentakelse av påstanden|En kilde som støtter din egen mening # Motargumenter gjelder saken, ikke personen.
1 # «Du er jo bare 15 år, så dette forstår du ikke.» Hva er galt? # Det angriper personen, ikke saken # Det er et faktum som er vanskelig å sjekke|Det er for kort til å være et argument|Det mangler et tall som støtter påstanden # Alder sier ingenting om argumentet er godt. Slike utspill kalles personangrep.
1 # Hvilket ord viser ofte at en begrunnelse kommer? # fordi # men|kanskje|også # «Fordi» knytter en grunn til påstanden.
1 # Hva er best å gjøre når du er uenig med noen? # Svare på det de faktisk sa # Snakke høyere enn dem|Le av det de sier|Bytte tema til noe du kan mer om # En saklig diskusjon handler om argumentene. Da er det også mulig å lære noe.
1 # En sjokoladefabrikk skriver at sjokolade gir god konsentrasjon. Hva bør du tenke på? # De tjener penger på at du tror på påstanden # De lyver alltid når de skriver noe|De kan ikke vite noe om sjokolade|De har ikke lov til å bruke helse i reklame # Avsenderen har en interesse. Påstanden kan være sann, men den bør sjekkes mot en uavhengig kilde.
2 # Hvilken del av leserinnlegget er svar på et motargument? # At kommunen alt bruker penger på vei # At flere unge kommer seg på trening|At det blir færre biler ved skolene|At bussen bør være gratis for unge # Skribenten nevner at noen synes det blir for dyrt, og svarer på det. # Se etter det som kommer etter «Men». # innlegg
2 # Hva gjør Jonas i det første svaret sitt? # Han lager en stråmann # Han kommer med et godt motargument|Han viser til en pålitelig kilde|Han er enig, men vil ha flere detaljer # Mila snakket om ro. Jonas later som om hun vil at andre skal kjede seg. # Hva sa Mila egentlig? # debatt
2 # «Alle vet at det ikke virker», skriver Jonas. Hva mangler? # Belegg som viser at det stemmer # En påstand om saken|En mening om saken|Et tydelig svar til Mila # «Alle vet» er ikke en kilde. Han må vise hva påstanden bygger på. # # debatt
2 # «Enten kutter vi all flyging, eller så går verden under.» Hvilket feilgrep er dette? # Falskt dilemma # Personangrep på dem som flyr|Et ledende spørsmål|En saklig vurdering # Det finnes mange muligheter mellom ytterpunktene. Å skjule dem er et falskt dilemma.
2 # Hva er belegg? # Det som gjør begrunnelsen troverdig # Det som gjør at innlegget blir lengre|Det motparten bruker mot deg|Det du synes selv, uten noen begrunnelse # Belegg kan være statistikk, forskning, erfaringer eller eksempler.
2 # Hvem har mest trolig en økonomisk interesse i at butikker får ha åpent på søndag? # Eieren av et kjøpesenter # En forsker på gamle språk|En lærer på en barneskole|En meteorolog som jobber natt # Kjøpesentre kan tjene på flere åpningsdager. Det gjør ikke argumentene deres ugyldige, men det bør være kjent.
2 # Hva bør du se etter når to kilder er uenige om et tall? # Hvordan tallet er regnet ut # Hvilken kilde du kjenner best fra før|Hvilket tall som er lettest å huske|Hvem som har flest følgere på nettet # Ulike definisjoner og tidspunkter kan gi ulike tall, uten at noen lyver.
2 # Hva er et ståsted? # Verdiene og erfaringene vi ser en sak ut fra # Stedet der en debatt blir holdt|Det motparten mener om saken|Den siste setningen i et innlegg # Vi har alle et ståsted. Å kjenne sitt eget gjør det lettere å være rettferdig mot andres.
3 # De to organisasjonene er uenige om sukkeravgiften. Hva forklarer best uenigheten? # De vektlegger ulike følger # En av dem har skrevet at to og to er fem|De vet ikke hva en avgift er|De har lest de samme kildene på ulikt språk # Den ene ser på arbeidsplasser, den andre på helse. Begge deler kan være sant samtidig. # Hva er hver av dem opptatt av? # toKilder
3 # Hvilken kilde ville vært mest uavhengig i saken om sukkeravgift? # En forskningsrapport uten støtte fra partene # En annonse fra en brusprodusent i en avis|En støttekampanje fra pasientorganisasjonen|Et innlegg fra eieren av en godteributikk # En kilde uten egen gevinst i saken gir et bedre grunnlag, men også den bør sammenlignes med andre. # # toKilder
3 # «Vi har alltid gjort det sånn.» Hva er svakheten? # Vane er ikke bevis for at noe er bra # Setningen er for gammeldags formulert|Tradisjoner er alltid skadelige|Ingen vet hva som ble gjort før # Tradisjoner kan ha gode grunner, men da må grunnene fram.
3 # «Naboen røykte og ble 95, så røyking er ufarlig.» Hva er feil? # Ett eksempel gjøres til en regel # Naboen har kanskje løyet om alderen|Det er et personangrep på dem som røyker|Røyking er for privat til å diskutere # Et enkelttilfelle sier lite om hva som er vanlig. Store undersøkelser gir et annet bilde.
3 # Hva er mest redelig når du siterer en motstander? # Å gjengi det slik motstanderen mente det # Å bruke bare den setningen som virker dummest|Å forkorte så mye at meningen blir en annen|Å utelate hvem som har sagt det # Rettferdig gjengivelse gjør din egen argumentasjon sterkere, for da svarer du på det som faktisk ble sagt.
3 # Hvorfor leser folk ofte aviser de er politisk enige med? # Vi søker gjerne bekreftelse på det vi alt mener # Andre aviser koster som regel mer å lese|Aviser skriver bare om saker de selv støtter|Partiene bestemmer hva aviser skal skrive # Bekreftelsesfellen gjør at vi foretrekker det som passer med det vi tror. Å lese bredt motvirker den.
3 # Hva er en verdikonflikt? # Uenighet om hva som er viktigst # Uenighet om hva et ord betyr på norsk|Uenighet om hvilket år noe skjedde|Uenighet om hvor mye noe koster i kroner # Når to ønsker frihet og trygghet ulikt høyt, kan ikke fakta alene avgjøre saken.
3 # En politiker sier: «Tallene viser at tiltaket virker.» Hva er det beste oppfølgingsspørsmålet? # Hvilke tall, og sammenlignet med hva? # Hvorfor er du så glad i tall?|Hvem stemte på deg ved forrige valg?|Kan du si det samme en gang til? # Tall trenger en sammenligning for å bety noe: før og etter, eller med og uten tiltaket.
4 # «Vi må ha skoleuniform, for da blir det mindre mobbing.» Hvilket premiss bygger argumentet på? # At klær er en årsak til mobbing # At skoleuniformer er billigere enn klær|At elever flest ønsker seg uniform|At mobbing bare skjer på nettet # Holder ikke premisset, faller argumentet. Det skjulte leddet er ofte det viktigste å undersøke.
4 # «Forbudet bør oppheves, for det er udemokratisk å forby noe.» Hva er den svakeste delen? # At alle forbud er udemokratiske # At et forbud kan oppheves av noen|At noen er uenige i forbudet|At demokrati har med lover å gjøre # Demokratier vedtar mange forbud. Premisset er for generelt.
4 # En rapport om vindkraft er betalt av et vindkraftselskap. Hvordan bør den brukes? # Med åpenhet om hvem som betalte, og sammen med andre kilder # Den må forkastes, for funnene kan ikke stemme|Den kan brukes uten at betalingen nevnes|Den skal regnes som sikrere enn andre # Finansiering er en grunn til å sjekke metoden og sammenligne, ikke et bevis på at funnene er feil.
4 # Hvilket argument bygger på konsekvenser, og ikke på prinsipper? # Dødshjelp kan føre til press på syke # Ethvert menneske har rett til å bestemme over eget liv|Det er galt å ta liv, uansett grunn|Mennesker har samme verdi hele livet # Konsekvensargumenter handler om hva som vil skje. Prinsipper handler om hva som er rett i seg selv. Begge typer brukes på begge sider.
4 # Hvordan svarer du best på et argument du selv synes er vanskelig? # Innrømme det som er godt, og veie det # Late som om du ikke hørte det|Vise til at motparten er kledd rart|Si at saken egentlig ikke er så viktig # Å gi motparten rett i noe gjør deg mer troverdig. Så kan du forklare hvorfor du likevel lander et annet sted.
4 # Statistikken viser at «gjennomsnittslønnen» har økt. Hvorfor kan det gi et skjevt bilde? # Noen få høye lønninger trekker opp # Et gjennomsnitt er alltid galt regnet ut|Lønn kan ikke måles i kroner og øre|Gjennomsnittet viser bare de fattigste # Medianen, den midterste lønnen, påvirkes mindre av ytterpunkter. Hvilket mål man velger, kan være et argument i seg selv.
4 # To partier bruker samme rapport, men trekker ulike slutninger. Hva er den mest rimelige forklaringen? # De har ulike verdier, og vil derfor bruke kunnskapen ulikt # Rapporten må være full av regnefeil|Bare ett av partiene har lest rapporten|Et av partiene lyver, for fakta gir bare ett svar # Fakta sier hvordan noe er. Hva vi bør gjøre med det, avhenger av verdier.
5 # «Kriminaliteten gikk ned etter at vi fikk flere politifolk. Derfor virker det.» Hva bør en kritisk leser spørre om? # Om den gikk ned andre steder også # Om politifolkene har fine uniformer|Om kriminalitet er et gammelt ord|Om påstanden er skrevet av en politiker eller journalist # Hvis nedgangen kom overalt, kan den ha en annen årsak. Rekkefølge i tid er ikke nok.
5 # Du skal holde innlegg for en sak du er uenig i. Hva lærer du mest av det? # Å forstå motpartens beste argumenter # Å lyve på en overbevisende måte|Å vinne uten å måtte tenke gjennom saken|Å glemme hva du selv mener om saken # Øvelsen gjør det lettere å se svake punkter i sitt eget syn, og å møte andre med respekt.
5 # Hva er den mest presise kritikken av «Unge i dag er late, det ser jeg på jobben»? # Personlig erfaring generaliseres # Avsenderen er for gammel til å mene noe|Jobben til avsenderen er ikke viktig nok|Unge kan ikke være late # Et lite og skjevt utsnitt blir til en påstand om en hel generasjon.
5 # En avis skriver «Eksperter advarer», men nevner ingen navn. Hvorfor er det et problem? # Leseren kan ikke vurdere kilden # Eksperter har ikke lov til å advare i avisen|Ordet «advarer» er alltid en løgn|Artikler med eksperter er for vanskelige # Uten navn og fagfelt kan vi ikke vite hva kunnskapen bygger på, eller hvilke interesser som finnes.
5 # Argumentet «Hvis vi tillater dette, ender det med at alt blir lov» kalles et skråplan. Når er det svakest? # Når leddene mellom ikke begrunnes # Når det handler om noe som skjer i framtiden|Når det blir brukt av en politiker i valgkamp|Når det er mange som er enige i det # Et skråplan kan være reelt, men da må det vises hvorfor det ene fører til det neste.
5 # Hvilken setning viser best at man skiller fakta fra vurdering? # Fraværet falt med 2 prosentpoeng, og jeg tolker det som lovende # Fraværet falt kraftig, og det beviser at vår idé var genial|Fraværet falt fordi elevene endelig har tatt seg sammen|Alle ser at fraværet viser en skole i krise # Tallet står for seg, og tolkningen merkes tydelig med «jeg tolker».`,
  P: `1 # En påstand kan være sann eller usann. # En påstand er alltid sann.
1 # Et argument trenger en begrunnelse. # Et argument er det samme som å rope høyest.
2 # Et personangrep svarer ikke på saken. # Et personangrep er det sterkeste argumentet.
2 # Fakta kan sjekkes. # Fakta er det flest er enige om.
3 # En avsender med interesser kan likevel ha rett. # En avsender med interesser tar alltid feil.
3 # Verdier påvirker hvilke argumenter vi bruker. # Verdier har ingenting med politikk å gjøre.
3 # Bekreftelsesfellen kan ramme alle. # Bekreftelsesfellen rammer bare dem du er uenig med.
4 # To personer kan være enige om fakta og uenige om hva som bør gjøres. # Når fakta er kjent, forsvinner all politisk uenighet.
4 # Et argument er ikke bedre enn premissene det bygger på. # Et argument er godt så lenge konklusjonen er populær.
5 # Å endre mening etter gode argumenter er en styrke. # Å endre mening er et tegn på at man har tapt.
5 # Å forstå et syn er ikke det samme som å være enig. # Å forstå et syn betyr at man støtter det.`,
  R: `12 # Bygg argumentet: Fra standpunkt til avslutning. # Vi bør ha frukt gratis i kantina|For da spiser flere noe sunt|I fjor økte salget av frukt da prisen ble halvert|Derfor bør elevrådet foreslå det # Påstand, begrunnelse, belegg og til slutt hva som bør gjøres.
34 # Sett delene i et drøftende avsnitt i rekkefølge. # En senere skolestart kan gi mer uthvilte elever|Forskning tyder på at mange tenåringer sovner sent|På den andre siden må foreldre og busser også passe inn|Derfor kan en liten forskyvning være et mulig kompromiss # Først et argument, så belegg, så et motargument og til slutt en avveining.
5 # Sett stegene i en rettferdig kritikk i rekkefølge. # Gjengi motpartens syn så godt at de kjenner seg igjen|Si hva du er enig i|Pek på premisset du mener er svakt|Vis hvorfor med en kilde|Trekk din egen konklusjon # Den som starter med å forstå, blir lettere hørt når kritikken kommer.`,
  A: `23 # Koble utsagnet til feilgrepet. # «Du er bare sjalu» = personangrep|«Så du vil altså legge ned hele skolen?» = stråmann|«Enten er du med oss, eller så er du mot oss» = falskt dilemma|«Alle vet jo det» = mangler belegg|«Min onkel klarte det, så da kan alle» = ett eksempel som regel
45 # Koble aktøren til interessen den trolig har i en debatt om fraktavgift på netthandel. # nettbutikk i utlandet = lave priser ved grensen|norsk klesbutikk = like vilkår for konkurransen|miljøorganisasjon = færre pakker og mindre avfall|ung forbruker = rimelige varer og stort utvalg|Finansdepartementet = inntekter til statsbudsjettet`,
  Y: `1 # Det du vil at andre skal være enig i, er en [påstand|kilde|fortelling]. Grunnen du gir, er en [begrunnelse|debatt|avstemning]. # Påstand og begrunnelse må henge sammen.
2 # Den som angriper en forvrengt utgave av det du sa, bruker en [stråmann|kilde|statistikk]. Den som angriper deg, kommer med et [personangrep|premiss|belegg]. # Begge flytter oppmerksomheten bort fra saken.
3 # Vi legger mest merke til det vi alt er enige i. Det kalles [bekreftelsesfellen|kildekritikk|falskt dilemma]. Det kan motvirkes ved å lese [bredt|raskt|lite]. # Oppsøk kilder som ser saken annerledes.
4 # Et argument hviler på [premisser|fornærmelser|overskrifter]. Viser et av dem seg å være galt, blir konklusjonen [svekket|bevist|morsommere]. # Let etter det som er underforstått.
5 # Fakta forteller hvordan noe [er|bør være|føles]. For å si hva vi [bør|kan|må huske å] gjøre, trengs også verdier. # Derfor kan folk være uenige selv om de er enige om tallene.`,
  M: `2 # Trykk på de to setningene som er meninger. # Kommunen har to svømmehaller.|*Det er altfor lite.|Den ene ble stengt i mars.|*Politikerne burde skamme seg. # «Altfor» og «burde» viser at noen vurderer. De to andre setningene kan sjekkes.
3 # Trykk på setningen som er et belegg. # Vi bør ha flere sykkelveier i byen.|Da tør flere å sykle til skolen.|*Etter at nabobyen bygde ny sykkelvei, ble antallet syklister der doblet.|Derfor må saken opp i kommunestyret. # Belegget er det konkrete eksempelet som støtter begrunnelsen.
5 # Trykk på de to setningene som svekker innlegget. # Mange unge ønsker seg billigere kollektivtransport.|*Alle som er imot, hater ungdom.|Et månedskort koster mer enn mange har råd til.|*Ingen kan med god samvittighet mene noe annet enn oss.|Vi foreslår en prøveordning i ett år. # De svekkende setningene angriper motparten og stenger for diskusjon.`,
  S: [
    { g: "123", sp: "Er dette fakta eller mening?", k: ["Fakta", "Mening"], hint: "Kan det sjekkes, eller handler det om hva noen synes?", t: `0 # Norge har kongedømme # Det kan sjekkes i Grunnloven
0 # Stortingsvalg holdes hvert fjerde år # Det er bestemt i Grunnloven
0 # Norge er ikke medlem av EU # Det kan sjekkes
0 # Norge har allmenn verneplikt for begge kjønn # Den ble kjønnsnøytral for årskull født fra 1997
0 # Oslo er hovedstaden i Norge # Et faktum
0 # Myndighetsalderen i Norge er 18 år # Det står i loven
1 # Norge burde bli republikk # «Burde» viser en vurdering
1 # Stortingsvalg er for sjelden # «For» viser en vurdering
1 # Norge bør bli medlem av EU # Et politisk standpunkt
1 # Verneplikten er altfor lang # Avhenger av hva man legger vekt på
1 # Oslo er en stygg by # Smak og behag
1 # Myndighetsalderen skulle vært 16 år # Et standpunkt` },
    { g: "2345", sp: "Er dette et argument for eller mot å senke stemmerettsalderen til 16 år?", sp1: "For eller mot?", k: ["For", "Mot"], hint: "Hva ville den som sier dette, stemt i saken?", t: `0 # 16-åringer betaler skatt når de jobber # Den som bidrar, bør kunne påvirke
0 # Vedtakene får følger for de unge lengst # Framtiden angår dem mest
0 # Tidlig øvelse kan gi en varig vane # Valgdeltakelsen kan øke
0 # 16-åringer kan bli medlem av partier og bestemme mye selv # De har alt en del ansvar
0 # Eldre velgere får stor vekt når befolkningen blir eldre # Balanse mellom generasjoner
1 # Stemmerett bør følge myndighetsalderen # Samme grense for rettigheter og plikter
1 # Mange 16-åringer kjenner lite til politikken # Kunnskap kommer med alderen
1 # Unge påvirkes lett av foreldre og sosiale medier # Stemmen blir mindre selvstendig
1 # Man kan påvirke på andre måter enn ved valg # Ungdomsråd og organisasjoner
1 # Flertallet av 16-åringene i en undersøkelse ønsket det ikke # Lite ønske blant dem det gjelder` },
    { g: "45", sp: "Er begrunnelsen et prinsipp eller en konsekvens?", sp1: "Prinsipp eller konsekvens?", k: ["Prinsipp", "Konsekvens"], hint: "Handler det om hva som er rett i seg selv, eller om hva som vil skje?", t: `0 # «Alle har krav på et privatliv.» # Gjelder uansett hva som skjer
0 # «Det er urettferdig at noen må betale for andres valg.» # Et syn på rettferdighet
0 # «Ingen skal dømmes uten rettssak.» # En rettighet
0 # «Kunst skal være fri.» # En verdi i seg selv
0 # «Man skal holde det man lover.» # En moralsk regel
1 # «Da blir køen på sykehuset kortere.» # Handler om følgen
1 # «Flere vil miste jobben.» # En virkning
1 # «Det vil koste kommunen millioner.» # En økonomisk følge
1 # «Færre vil bli skadet i trafikken.» # En virkning på helsen
1 # «Turistene vil dra andre steder.» # En mulig følge` }
  ],
  rask: `«Du er bare dum» # personangrep # belegg|stråmann|fakta
Forvrenger det du sa # stråmann # premiss|belegg|fakta
Bare to valg? # falskt dilemma # fakta|kompromiss|belegg
Kan sjekkes # fakta # mening|verdi|smak
«Bør» og «burde» # mening # fakta|kilde|statistikk
Støtter begrunnelsen # belegg # stråmann|påstand|tittel
Må være sant først # premiss # motargument|mening|overskrift
Grunn til å være uenig # motargument # påstand|belegg|premiss
Ser bare det du tror # bekreftelse # kildekritikk|kompromiss|dilemma
Har fordel av saken # interesse # premiss|belegg|fakta
Begge gir litt # kompromiss # stråmann|dilemma|påstand`
});

/* ============================== IDEOLOGI ============================== */
FIG.akser = () => F.svg(360, 270, A.tegn(F.linje(40, 135, 320, 135, { f: "graa", b: 3 }), .1, .6) + A.tegn(F.linje(180, 36, 180, 234, { f: "graa", b: 3 }), .4, .6) + F.tx(4, 124, "Mer fellesskap", { s: 14, a: "start", f: "rod" }) + F.tx(4, 156, "og offentlig styring", { s: 13, a: "start", f: "rod", v: 600 }) + F.tx(356, 124, "Mer marked", { s: 14, a: "end", f: "bla" }) + F.tx(356, 156, "og privat eierskap", { s: 13, a: "end", f: "bla", v: 600 }) + F.tx(180, 24, "Den enkeltes frihet", { s: 14, f: "gronn" }) + F.tx(180, 256, "Tradisjon og orden", { s: 14, f: "lilla" }));
FIG.taleA = () => F.kilde("Staten skal verne friheten din, ikke styre livet ditt. La folk beholde mer av det de tjener, og la bedrifter konkurrere om å lage de beste løsningene.", { slag: "plakat", hvem: "Tale A", naar: "laget for oppgaven" });
FIG.taleB = () => F.kilde("Ingen blir rik helt alene. Det vi skaper sammen, skal også fordeles. Derfor bør viktige ressurser eies av fellesskapet, og de som arbeider, må få mer makt over arbeidet.", { slag: "plakat", hvem: "Tale B", naar: "laget for oppgaven" });
FIG.taleC = () => F.kilde("Samfunnet er bygd stein for stein gjennom generasjoner. Vi skal forandre for å bevare, men med varsomhet. Familien, lokalsamfunnet og lov og orden er grunnmuren.", { slag: "plakat", hvem: "Tale C", naar: "laget for oppgaven" });
FIG.taleD = () => F.kilde("Naturen tåler ikke at vi alltid skal ha mer. Vi må måle framgang i rent vann, artsmangfold og tid sammen, ikke bare i kroner. Våre barnebarn har ingen stemme her, så vi må snakke for dem.", { slag: "plakat", hvem: "Tale D", naar: "laget for oppgaven" });
samf({
  id: "sf11s-ideologi", navn: "Politiske ideologier", ikon: "🧭", om: "Liberalisme, konservatisme, sosialisme og de andre: hva de vil, og hvorfor.",
  forklar: () => [
    { t: "En **ideologi** er et samlet sett av ideer om hvordan samfunnet er, hvordan det bør være, og hvordan vi kommer dit. Den svarer på tre spørsmål: Hva er et menneske? Hva er et godt samfunn? Hva skal staten gjøre?", f: F.flyt(["Slik er samfunnet i dag", "Slik bør det være", "Dette må gjøres"], { farger: ["graa", "gronn", "bla"] }) },
    { t: "**De tre store** vokste fram i Europa på 1700- og 1800-tallet. De var svar på eneveldet, den franske revolusjonen og industrialiseringen. De setter ulike verdier øverst.", f: spalter([["Liberalisme", "bla", ["Frihet for den enkelte", "Rettigheter og marked", "Begrenset stat"]], ["Konservatisme", "lilla", ["Orden og tradisjon", "Endre gradvis", "Familie og eiendom"]], ["Sosialisme", "rod", ["Likhet og fellesskap", "Demokrati i økonomien", "Felles eierskap"]]]) },
    { t: "**Flere veier** har grodd ut av disse. **Sosialdemokratiet** vil jevne ut forskjeller gjennom valg, velferd og markedsøkonomi. **Kommunismen** ville fjerne privat eierskap til produksjonen. **Kristendemokratiet** bygger på menneskeverd og nestekjærlighet. **Grønn ideologi** setter naturens tålegrenser først.", f: F.tidslinje([[1776, "Smith om markedet", "bla"], [1790, "Burke om tradisjon", "lilla"], [1848, "Marx og Engels", "rod"], [1973, "Næss: dypøkologi", "gronn"]]) },
    { t: "Politikk kan plasseres langs flere **akser**. Høyre og venstre handler mest om økonomi: hvor mye skal markedet avgjøre, og hvor mye skal fellesskapet? En annen akse handler om verdier. Derfor kan to personer være enige om skatt, men uenige om kultur.", f: FIG.akser() },
    { t: "**Fascismen og nazismen** skiller seg ut: de avviser selve demokratiet og ideen om at alle mennesker er like mye verdt. Nazismen gjorde rasisme til statens politikk og førte til folkemord. Også kommunistiske diktaturer har tatt livet av millioner av mennesker.", f: spalter([["Innenfor demokratiet", "gronn", ["Godtar valg og uenighet", "Gir fra seg makten når de taper"]], ["Mot demokratiet", "rod", ["Én leder eller ett parti", "Motstandere forfølges"]]]) },
    { t: "**Pass på:** Norske partier er blandinger. De fleste støtter både marked, velferdsstat og menneskerettigheter, og uenigheten handler ofte om hvor mye. Å kjenne ideologiene hjelper deg å se **hvorfor** folk argumenterer som de gjør, ikke hva du selv skal mene." }
  ],
  B: `1 # ideologi # et samlet sett av ideer om hvordan samfunnet bør være # ideologien
1 # liberalisme # ideologien som setter den enkeltes frihet og rettigheter høyest # liberalismen
1 # konservatisme # ideologien som vil bevare det som virker, og endre gradvis # konservatismen
1 # sosialisme # ideologien som vil ha likhet og felles kontroll over viktige verdier # sosialismen
2 # sosialdemokrati # retningen som vil jevne ut forskjeller gjennom valg, velferd og regulert marked # sosialdemokratiet
2 # kommunisme # retningen som vil avskaffe privat eierskap til produksjonen # kommunismen
2 # nasjonalisme # ideen om at nasjonen er det viktigste fellesskapet # nasjonalismen
2 # feminisme # ideer og bevegelser for likestilling mellom kjønnene # feminismen
3 # fascisme # en antidemokratisk ideologi som dyrker lederen, nasjonen og kampen # fascismen
3 # grønn ideologi # tankegangen som setter naturens tålegrenser foran økonomisk vekst # økologisme
3 # anarkisme # ideen om at samfunnet bør organiseres uten stat og herskere # anarkismen
4 # populisme # en politisk stil som setter «folket» opp mot en korrupt elite # populismen
4 # nyliberalisme # en omstridt betegnelse på politikk for mer marked, privatisering og konkurranse # nyliberalismen
4 # subsidiaritet # prinsippet om at beslutninger tas så nær folk som mulig # nærhetsprinsippet|subsidiaritetsprinsippet`,
  Q: `1 # Hvilken ideologi har den enkeltes frihet som viktigste verdi? # Liberalismen # Sosialismen ~ Sosialismen legger mest vekt på likhet og fellesskap.|Fascismen|Konservatismen ~ Konservatismen legger mest vekt på tradisjon og gradvis endring. # Ordet kommer av det latinske «liber», som betyr fri.
1 # Hva ønsker konservatismen? # Å bevare det som fungerer, og endre med varsomhet # Å fjerne alle tradisjoner på en gang|Å avskaffe privat eiendom|Å la være å forandre noe som helst ~ Konservatismen godtar endring, men gradvis. # Tanken er at samfunnet er bygd opp over lang tid, og at raske brudd kan ødelegge noe viktig.
1 # Hva er sosialister særlig opptatt av? # Å fordele ressurser og makt jevnere # Å gi kongen mer makt i politikken|Å senke skattene så mye som mulig|Å la markedet løse sosiale problemer # Likhet, solidaritet og felles eierskap til viktige ressurser står sentralt.
1 # Hva er en ideologi? # Ideer om hvordan samfunnet er og bør være # Et politisk parti som sitter på Stortinget|En lov som alle partier har vedtatt|En nyhetssak om politikk # Partier kan bygge på ideologier, men en ideologi er et sett av ideer.
1 # Hva skiller fascismen fra de tre store demokratiske ideologiene? # Den avviser demokratiet # Den er opptatt av samfunnet|Den har egne symboler og faner|Den oppsto i Europa # Fascismen vil ha én sterk leder og godtar ikke politisk uenighet.
1 # Hva vil grønn ideologi sette først? # Hensynet til naturen og kommende generasjoner # Mest mulig produksjon og forbruk nå|Kongens rett til å styre landet|Nasjonens ære i kamp mot andre land # Grønn tenkning tar utgangspunkt i at naturen har grenser for hva den tåler.
1 # Hva arbeider feminismen for? # Likestilling mellom kjønnene # At kvinner skal styre over menn|At alle skal ha samme yrke|At familier skal bo likt # Feminismen har mange retninger, men felles er målet om like rettigheter og muligheter.
2 # Hvilken ideologi passer best til tale A? # Liberalismen # Sosialismen|Grønn ideologi|Konservatismen # Nøkkelordene er frihet, beholde mer selv og konkurranse. # Hva skal staten gjøre, ifølge taleren? # taleA
2 # Hvilken ideologi passer best til tale B? # Sosialismen # Liberalismen|Konservatismen|Nasjonalismen # Fordeling, felles eierskap og makt til dem som arbeider, er typisk for sosialismen. # Hvem bør eie ressursene, ifølge taleren? # taleB
2 # Hvilken ideologi passer best til tale C? # Konservatismen # Liberalismen|Anarkismen|Sosialismen # «Forandre for å bevare», familie og orden er kjente konservative tanker. # Hvordan skal samfunnet endres, ifølge taleren? # taleC
2 # Hvilken ideologi passer best til tale D? # Grønn ideologi # Liberalismen|Fascismen|Nasjonalismen # Taleren setter natur og kommende generasjoner foran økonomisk vekst. # Hva bør framgang måles i, ifølge taleren? # taleD
2 # Hvem skrev «Det kommunistiske manifest» i 1848? # Karl Marx og Friedrich Engels # Adam Smith og John Locke|Edmund Burke og John Stuart Mill|Mary Wollstonecraft og Karl Marx # Manifestet beskrev historien som en kamp mellom klasser.
2 # Hva mente Adam Smith ofte ga et godt resultat for alle? # At folk fritt kunne kjøpe, selge og konkurrere # At staten bestemte prisene på alle varer|At kongen fordelte jorden|At arbeiderne eide fabrikkene i fellesskap # Smith ga ut «Nasjonenes velstand» i 1776 og regnes som en av grunnleggerne av moderne økonomisk tenkning.
2 # Hva er Mary Wollstonecraft kjent for? # Hun krevde rettigheter for kvinner alt på 1700-tallet # Hun grunnla det første kommunistpartiet i Europa|Hun ledet den franske revolusjonen|Hun var den første kvinnen i det britiske parlamentet # Boken hennes om kvinners rettigheter kom i 1792.
2 # Hva kjennetegner sosialdemokratiet? # Det kombinerer marked og sterk velferdsstat # Det vil avskaffe valg og partier|Det vil at staten skal eie alle bedrifter|Det vil at velferd bare skal gis av private # Sosialdemokratiet vokste ut av arbeiderbevegelsen, men valgte reformer i stedet for revolusjon.
3 # Hvilket argument for lavere skatt er typisk liberalt? # Den som tjener pengene, bør selv bestemme over dem # Skatt gjør at tradisjonene våre går tapt|Lav skatt gir staten kontroll over folk|Skatten bør bare betales av arbeiderne # Eiendomsrett og selvbestemmelse er kjerneverdier i liberalismen. Andre ideologier kan også ønske lavere skatt, men med andre begrunnelser.
3 # Hvilket argument for offentlige sykehus er typisk sosialistisk? # Helse skal ikke være en vare noen tjener på # Sykehusene har alltid vært offentlige|Konkurranse gir de beste sykehusene|Staten bør bestemme hvem som får leve # Behov, ikke betalingsevne, skal avgjøre hvem som får hjelp.
3 # En konservativ og en grønn politiker vil begge verne en gammel skog. Hvordan kan begrunnelsene være ulike? # Den ene viser til arv, den andre til økosystemet # Den ene lyver, og den andre snakker sant|Den ene vil hogge skogen, den andre verne den|Begge må ha helt samme begrunnelse når målet er likt # Samme standpunkt kan bygge på ulike verdier. Derfor er begrunnelsen interessant.
3 # Hva mente Edmund Burke om den franske revolusjonen? # At den rev ned for mye for fort # At den ikke gikk langt nok|At den burde vært ledet av arbeiderne|At den beviste at tradisjoner er skadelige # Burke advarte i 1790 mot brå omveltninger og regnes som en av konservatismens grunnleggere.
3 # Hva betyr «venstresiden» og «høyresiden» oftest i norsk politikk? # Syn på stat, marked og fordeling # Hvor i landet partiene har flest velgere|Hvor gamle partiene er|Hvilken side av kongen partiene står på # Uttrykkene kommer fra den franske nasjonalforsamlingen i 1789, der gruppene satt på hver sin side av salen.
3 # Hvorfor blir nazismen omtalt som en egen gren av fascismen? # Den bygde på raselære # Den var demokratisk valgt og styrt|Den oppsto i Norge før den kom til Tyskland|Den ville ha en verden uten stater # Troen på at noen folk var mer verdt enn andre, var kjernen i nazismen. Den førte til holocaust.
3 # Hva er forskjellen på sosialisme og kommunisme i praktisk politikk? # Kommunismen går lenger i å fjerne privat eierskap # Sosialismen er alltid udemokratisk|De er bare to ord for nøyaktig det samme|Kommunismen ønsker et fritt marked # Demokratiske sosialister vil bruke valg og reformer. De kommunistiske statene på 1900-tallet var ettpartistater.
3 # Hvorfor er det vanskelig å plassere en person på bare én politisk akse? # Folk kan være enige om økonomi og uenige om verdier # Politiske meninger er hemmelige etter loven|Det finnes ingen forskjell på partiene|Folk endrer mening hver eneste dag # Derfor bruker forskere flere akser, for eksempel økonomi, verdier, miljø og sentrum mot periferi. # # akser
4 # To forslag: A) Staten gir foreldre penger til å velge privat barnehage. B) Kommunen bygger flere egne barnehager. Hvilken verdi veier trolig tyngst i A? # Valgfrihet # Likhet|Klassekamp|Nasjonal ære # A lar den enkelte velge. B legger mer vekt på et felles tilbud. Begge kan være opptatt av barnas beste.
4 # Hva er den liberale begrunnelsen for ytringsfrihet hos John Stuart Mill? # Også feil meninger hjelper oss å finne sannheten # Bare de lærde bør få ytre seg offentlig|Staten vet best hva som er riktig å mene|Ytringer er ufarlige og påvirker ingen # I «Om friheten» fra 1859 skrev Mill at meninger må prøves mot hverandre. Friheten har likevel en grense der den skader andre.
4 # Hvorfor er «frihet» et ord nesten alle ideologier bruker? # De legger ulikt innhold i det # De mener nøyaktig det samme med ordet|Det er påbudt å bruke det i partiprogrammer|Ordet har mistet all betydning # Frihet FRA innblanding og frihet TIL å gjøre noe er to forståelser. Den første kalles negativ frihet, den andre positiv frihet.
4 # Hva er kjennetegnet på populisme, ifølge mange forskere? # Den setter «folket» mot «eliten» # Den finnes bare på høyresiden i politikken|Den er det samme som å være populær|Den krever alltid høyere skatter # Populisme beskrives ofte som en stil eller en tynn ideologi, og den finnes både på venstresiden og høyresiden.
4 # Hvordan kan en nasjonalist og en liberaler se ulikt på Norges forhold til EU? # Selvråderett mot fri handel # Den ene kan ikke ha noen mening om saken|Begge må være for medlemskap|Begge må være imot medlemskap # Dette er tendenser, ikke regler. I virkeligheten finnes det både ja- og nei-folk i mange ideologiske leirer.
4 # Hva mener vi med at en stat er totalitær? # Den vil kontrollere alle sider av livet # Den har høye skatter og mange lover|Den har både konge og parlament|Den er dårlig organisert # I en totalitær stat styres også fritid, medier, skole og tanker. Nazi-Tyskland og Sovjetunionen under Stalin er kjente eksempler.
4 # Hvilken forskjell på liberalisme og anarkisme er mest grunnleggende? # Liberalister vil ha en stat som verner rettigheter # Anarkister vil ha en sterkere stat|Liberalister er imot privat eiendom|Anarkister er for ettpartistyre # Begge er opptatt av frihet, men anarkister mener at staten i seg selv er et problem.
5 # En politiker sier: «Vi er pragmatiske og har ingen ideologi.» Hva er den beste innvendingen? # Også valg av mål bygger på verdier # Pragmatisme er forbudt i et demokrati|Alle politikere lyver om ideologi|Uten ideologi kan man ikke stille til valg # Å spørre hva som virker, er nyttig. Men hva det skal virke FOR, er et verdispørsmål.
5 # Norsk politikk kalles ofte preget av konsensus. Hva betyr det i praksis? # Bred enighet om hovedtrekkene # At uenighet er forbudt på Stortinget|At ett parti har styrt siden krigen|At alle partiene har like programmer # De fleste partiene støtter velferdsstat, markedsøkonomi og menneskerettigheter. Uenigheten handler ofte om nivå og virkemidler.
5 # En avis kaller et forslag «ekstremt». Hva bør du undersøke før du er enig? # Hva forslaget sier, og hva ordet betyr her # Hvor mange som har likt artikkelen|Om avisen er trykt i farger|Hvilket parti familien din stemmer på # Merkelapper er også argumenter. I faglig bruk handler ekstremisme gjerne om å godta vold eller å avvise demokratiet.
5 # Hvilken påstand om ideologier og historie er mest presis? # Samme ideologi har sett ulik ut til ulike tider # Ideologiene har vært uendret siden år 1800|Ideologier oppsto først etter 1945|Bare én ideologi har påvirket Norge # Liberalister på 1800-tallet var ofte mot stemmerett for alle, mens den i dag er en selvfølge. Ideologier utvikler seg.
5 # Et parti vil både kutte skatter, verne tradisjoner og stramme inn innvandringen. Hva viser det best? # At partier ofte blander ideologier # At partiet mangler politikk|At ideologier ikke finnes lenger|At partiet er udemokratisk # Her finnes både liberale, konservative og nasjonale trekk. Blandinger er det vanlige.`,
  P: `1 # Liberalismen legger vekt på individets rettigheter. # Liberalismen vil at staten skal styre alt.
1 # Konservatismen godtar gradvis endring. # Konservatismen er imot enhver endring.
1 # Sosialismen legger vekt på likhet. # Sosialismen mener at store forskjeller er et mål.
2 # Sosialdemokratiet ville endre samfunnet gjennom valg og reformer. # Sosialdemokratiet tok makten i Norge med en væpnet revolusjon.
2 # Marx beskrev historien som klassekamp. # Marx grunnla liberalismen.
3 # Fascismen avviser demokratiet. # Fascismen vil ha flere partier og frie valg.
3 # Partier kan hente ideer fra flere ideologier. # Hvert parti følger bare én ideologi.
3 # Uttrykkene venstre og høyre i politikken stammer fra Frankrike. # Uttrykkene venstre og høyre i politikken ble funnet på i Norge.
4 # Negativ frihet er frihet fra innblanding. # Negativ frihet betyr en dårlig form for frihet.
4 # Populisme finnes på begge sider i politikken. # Populisme finnes bare på venstresiden.
5 # Ideologier forandrer seg over tid. # Ideologier er de samme i dag som for 200 år siden.`,
  R: `23 # Sett hendelsene i rekkefølge, den eldste først. # Adam Smith gir ut «Nasjonenes velstand»|Edmund Burke kritiserer den franske revolusjonen|Marx og Engels skriver «Det kommunistiske manifest»|Fascistene tar makten i Italia|Arne Næss lanserer dypøkologien # 1776, 1790, 1848, 1922 og 1973.
45 # Sett tenkingen bak en ideologi i logisk rekkefølge. # Et syn på hva mennesker er og trenger|Et bilde av det gode samfunnet|En forklaring på hva som er galt i dag|Forslag til hva som må gjøres|Et partiprogram med konkrete saker # Ideologien går fra det grunnleggende til det konkrete.`,
  A: `12 # Koble ideologien til verdien den setter høyest. # liberalisme = individets frihet|sosialisme = likhet og fellesskap|konservatisme = tradisjon og orden|grønn ideologi = naturens tålegrenser|nasjonalisme = nasjonens fellesskap
34 # Koble tenkeren til ideene. # Adam Smith = fritt marked og arbeidsdeling|Karl Marx = klassekamp|Edmund Burke = varsom endring|Mary Wollstonecraft = rettigheter for kvinner|Arne Næss = dypøkologi
5 # Alle disse vil hjelpe familier med dårlig råd. Koble forslaget til ideologien det ligner mest på. # lavere skatt, så de beholder mer selv = liberalisme|gratis offentlige tilbud til alle = sosialdemokrati|støtte til familien og frivillige lag i nærmiljøet = konservatisme|felles eierskap til boliger og bedrifter = sosialisme|reparasjon og gjenbruk i stedet for mer forbruk = grønn ideologi`,
  Y: `1 # Liberalismen setter [friheten|tradisjonen|nasjonen] høyest. Sosialismen legger vekt på [likhet|arv|konkurranse]. # De store ideologiene rangerer verdiene ulikt.
2 # Konservatismen vil endre samfunnet [gradvis|aldri|over natten], fordi [erfaring|flaks|makt] fra tidligere generasjoner har verdi. # «Forandre for å bevare» er en vanlig formulering.
3 # Skillet mellom høyre og venstre handler mest om [økonomi|språk|alder]. Skillet mellom verdier kan gå [på tvers av|nøyaktig langs|bare i] dette. # Derfor trengs det mer enn én akse.
4 # Frihet fra innblanding kalles [negativ|positiv|nasjonal] frihet. Reelle muligheter til å gjøre det man vil, kalles [positiv|negativ|falsk] frihet. # Begrepene brukes særlig etter filosofen Isaiah Berlin.
5 # Fascismen og nazismen er [antidemokratiske|liberale|konsensussøkende], fordi de ikke godtar [uenighet|symboler|ledere]. # Et demokrati må tåle at noen mener noe annet.`,
  M: `3 # Trykk på setningen som er mest typisk for liberalismen. # Vi har arvet dette landet og må forvalte det med varsomhet.|*Ingen vet bedre enn deg selv hva som er best for deg.|Overskuddet er skapt av arbeiderne og bør gå til dem.|Et skogsområde har verdi også når ingen tjener på det. # Selvbestemmelse er kjernen i liberalismen. De andre ligner på konservatisme, sosialisme og grønn ideologi.
4 # Trykk på setningen som bryter med demokratiske spilleregler. # Vi vil heve skattene kraftig.|Vi vil melde landet ut av en avtale.|*Når vi vinner, skal de andre partiene forbys.|Vi vil fjerne støtten til kongehuset. # Man kan mene mye innenfor et demokrati. Å forby motstanderne er å avskaffe det.`,
  S: [
    { g: "123", sp: "Hvilken ideologi passer utsagnet best til?", k: ["Liberalisme", "Konservatisme", "Sosialisme"], hint: "Hva settes høyest: friheten, tradisjonen eller likheten?", t: `0 # «Staten bør blande seg minst mulig inn i livene til folk» # Begrenset stat
0 # «Konkurranse gir lavere priser og bedre varer» # Tro på markedet
0 # «Du eier deg selv og det du har tjent» # Eiendomsrett og selvbestemmelse
0 # «Alle har rett til å tenke, tro og ytre seg fritt» # Individuelle rettigheter
1 # «Det som har vist seg å virke gjennom generasjoner, bør vi ta vare på» # Verdien av tradisjon
1 # «Familien er samfunnets viktigste byggestein» # Familie og stabilitet
1 # «Forandring er nødvendig, men den må gå skritt for skritt» # Gradvis endring
1 # «Lov og orden er grunnlaget for frihet» # Orden og stabilitet
2 # «Naturressursene bør eies av fellesskapet» # Felles eierskap
2 # «Store forskjeller er urettferdige og må jevnes ut» # Likhet
2 # «De som arbeider, bør få mer makt i bedriften» # Demokrati i økonomien
2 # «Solidaritet er viktigere enn konkurranse» # Fellesskap foran marked` },
    { g: "345", sp: "Godtar utsagnet demokratiet, eller avviser det det?", sp1: "Innenfor eller mot demokratiet?", k: ["Innenfor demokratiet", "Mot demokratiet"], hint: "Får andre lov til å være uenige og til å vinne neste valg?", t: `0 # «Vi vil halvere skattene om vi vinner valget» # Et vanlig politisk løfte
0 # «Vi vil at staten skal kjøpe opp bankene, hvis Stortinget sier ja» # Omfattende, men gjennom vedtak
0 # «Vi vil erstatte kongen med en president gjennom en grunnlovsendring» # En lovlig vei
0 # «Vi er dypt uenige med regjeringen og demonstrerer på lørdag» # Fredelig protest
0 # «Vi tapte og gratulerer vinnerne» # Godtar resultatet
1 # «Valg er bortkastet når lederen vet best» # Avviser folkestyret
1 # «Pressen må godkjennes av partiet før den trykker noe» # Sensur
1 # «Bare vårt folk skal ha rettigheter i landet» # Avviser likeverd
1 # «Dommere som går imot oss, må fjernes» # Avviser uavhengige domstoler
1 # «Vold er en lovlig vei til makten når saken er god nok» # Avviser fredelige spilleregler` }
  ],
  rask: `Individets frihet # liberalisme # sosialisme|fascisme|anarkisme
Tradisjon og orden # konservatisme # liberalisme|sosialisme|anarkisme
Likhet og fellesskap # sosialisme # liberalisme|fascisme|nasjonalisme
Uten stat # anarkisme # fascisme|sosialisme|konservatisme
Karl Marx # klassekamp # markedet|tradisjon|natur
Adam Smith # markedet # klassekamp|tradisjon|raselære
Edmund Burke # tradisjon # klassekamp|dypøkologi|marked
Arne Næss # dypøkologi # klassekamp|marked|tradisjon
Dyrker lederen # fascisme # liberalisme|feminisme|anarkisme
Kjønnene likestilt # feminisme # fascisme|populisme|marxisme
Folket mot eliten # populisme # feminisme|liberalisme|anarkisme`
});

/* ============================== DRØFTING ============================== */
// Fri skriving: [grad, oppgaven, det eleven ser etter, et eksempel, minste antall ord]
const SKRIV = [
  [1, "Velg **for** eller **mot**: Skolen bør ha mobilfrie klasserom. Skriv to setninger: påstanden din og én begrunnelse.", ["Påstanden sier tydelig hva du mener", "Begrunnelsen henger sammen med påstanden", "Du har brukt ord som «fordi» eller «for»"], "Skolen bør ha mobilfrie klasserom. Det mener jeg fordi mange mister konsentrasjonen når telefonen vibrerer, også når den tilhører sidemannen.", 12],
  [1, "Velg **for** eller **mot**: Butikker bør få ha åpent på søndager. Skriv påstanden din og én begrunnelse.", ["Påstanden sier tydelig hva du mener", "Begrunnelsen handler om saken, ikke om personer", "Du har brukt ord som «fordi» eller «for»"], "Butikkene bør holde stengt på søndager. Det mener jeg fordi mange som jobber i butikk, trenger én dag i uken der også familien og vennene har fri.", 12],
  [1, "Velg **for** eller **mot**: Kantina bør ha én kjøttfri dag i uken. Skriv påstanden din og én begrunnelse.", ["Påstanden er klar", "Begrunnelsen er en grunn, ikke bare en gjentakelse", "Setningene er hele"], "Kantina bør ikke ha en egen kjøttfri dag, for elevene bør selv få velge hva de spiser. Et godt vegetartilbud hver dag gir også mindre kjøtt.", 12],
  [1, "Velg **for** eller **mot**: Vg1 bør ha en obligatorisk uke med frivillig arbeid. Skriv påstanden din og én begrunnelse.", ["Påstanden er klar", "Begrunnelsen viser til en følge eller en verdi", "Du har brukt ord som «fordi» eller «for»"], "Vg1 bør ha en uke med frivillig arbeid, fordi mange da får prøve seg i organisasjoner de ellers aldri ville ha oppsøkt.", 12],
  [2, "**Mobilfri skole.** Skriv ett argument for og ett argument mot. Begge skal ha en begrunnelse.", ["Det er ett argument på hver side", "Begge har en begrunnelse", "Du behandler begge sidene med respekt"], "Et argument for mobilfri skole er at det blir mer ro, fordi ingen blir avbrutt av varsler. Et argument mot er at mobilen også er et verktøy, og at elever må lære å styre bruken selv.", 25],
  [2, "**Stemmerett for 16-åringer.** Skriv ett argument for og ett argument mot. Begge skal ha en begrunnelse.", ["Det er ett argument på hver side", "Begge har en begrunnelse", "Argumentene handler om saken"], "For: 16-åringer kan jobbe og betale skatt, og da er det rimelig at de også får påvirke hva skatten brukes til. Mot: Stemmeretten bør følge myndighetsalderen, slik at rettigheter og plikter kommer samtidig.", 25],
  [2, "**Leksefri skole.** Skriv ett argument for og ett argument mot. Begge skal ha en begrunnelse.", ["Det er ett argument på hver side", "Begge har en begrunnelse", "Du har brukt bindeord mellom sidene"], "Noen vil ha leksefri skole fordi lekser kan øke forskjellene mellom dem som får hjelp hjemme, og dem som ikke gjør det. Andre mener at øving over tid er nødvendig for å bli god i for eksempel språk og matematikk.", 25],
  [2, "**Gratis buss for unge.** Skriv ett argument for og ett argument mot. Begge skal ha en begrunnelse.", ["Det er ett argument på hver side", "Begge har en begrunnelse", "Du sier hvem som blir påvirket"], "Gratis buss gir unge med dårlig råd de samme mulighetene som andre til å komme seg på jobb og trening. På den andre siden må noen betale, og pengene kunne ha vært brukt til flere avganger i distriktene.", 25],
  [3, "**Vindkraft i utmark.** Skriv et avsnitt der du viser at saken har to sider, og nevn minst to grupper som påvirkes ulikt.", ["Minst to grupper er nevnt", "Begge sider har en begrunnelse", "Avsnittet starter med hva saken gjelder", "Du bruker ord som «på den ene siden»"], "Bygging av vindkraft skaper uenighet mange steder. På den ene siden trenger samfunnet mer fornybar kraft, og kommunen kan få inntekter som brukes på skole og eldreomsorg. På den andre siden mister reindriftsutøvere, hyttefolk og turgåere områder de er glade i eller lever av. Naturen blir også varig endret av veier og store anlegg.", 45],
  [3, "**Influencere og reklame.** Skriv et avsnitt som drøfter om det bør være strengere regler for reklame rettet mot unge.", ["Du forklarer hva problemet er", "Du har minst ett argument på hver side", "Du bruker et konkret eksempel", "Språket er saklig"], "Mange unge følger profiler som tjener penger på å anbefale produkter. Strengere regler kan verne dem mot press, for eksempel når reklame for hudpleie rettes mot barn. Samtidig finnes det alt regler om merking, og noen vil si at det er bedre å håndheve dem enn å lage nye. For streng regulering kan dessuten ramme små skapere hardere enn store selskaper.", 45],
  [3, "**Anonymitet på nettet.** Skriv et avsnitt som drøfter om alle bør måtte bruke fullt navn i kommentarfelt.", ["Du viser hva som taler for og imot", "Du nevner ytringsfrihet eller trygghet", "Hvert argument har en begrunnelse", "Språket er saklig"], "Krav om fullt navn kan gjøre debatten mer sivilisert, fordi folk må stå for det de skriver. Det kan også gjøre det lettere å stanse trusler. Men noen trenger å være anonyme, for eksempel varslere eller personer som blir utsatt for kontroll hjemme. For dem kan et navnekrav bety at de slutter å delta. En mulig løsning er at redaksjonen kjenner navnet, men ikke viser det.", 45],
  [4, "**Personlig budsjett og samfunn.** Drøft om det er den enkeltes eller samfunnets ansvar at unge ikke havner i gjeld. Bruk minst to fagbegreper.", ["Du bruker minst to fagbegreper riktig", "Begge syn får en ærlig begrunnelse", "Du peker på sammenhengen mellom individ og samfunn", "Du avslutter med en avveining"], "Når unge havner i forbruksgjeld, kan ansvaret plasseres flere steder. Den som er myndig, inngår avtalen selv og må regne med å betale tilbake. Slik sett er det rimelig å legge vekt på personlig ansvar og kunnskap om renter. På den andre siden bruker selskaper mye penger på kommersiell påvirkning, og det er mulig å dele opp betalingen med få trykk. Da kan reguleringer, som krav til kredittvurdering, være til hjelp. Begge deler kan virke sammen: Regler hindrer de verste tilfellene, mens skole og foreldre gir kunnskap.", 70],
  [4, "**Identitet og påvirkning.** Drøft hva som betyr mest for identiteten til ungdom i dag: familien eller sosiale medier. Bruk begrepet sosialisering.", ["Begrepet sosialisering er brukt riktig", "Du sammenligner to agenter", "Du bruker et eksempel på hver", "Du viser at svaret kan variere"], "Familien er den første sosialiseringsagenten og gir oss språk, vaner og verdier før vi kan velge selv. Mange unge deler derfor grunnsyn med foreldrene, også når de krangler om leggetid. Sosiale medier kommer inn senere, men fyller mye tid. Der møter ungdom idealer og fellesskap som ikke finnes hjemme, og det kan være både støttende og stressende. Hvem som betyr mest, avhenger av alder og relasjoner. Den som har et trygt forhold til familien, blir trolig mindre styrt av det som skjer på skjermen.", 70],
  [4, "**Ytringsfrihet.** Drøft om en skole bør la en omstridt foredragsholder komme. Vis hvilke verdier som står mot hverandre.", ["Du navngir verdiene som står mot hverandre", "Begge sider har en begrunnelse", "Du skiller mellom omstridt og ulovlig", "Du avslutter med en avveining"], "To verdier står mot hverandre her: friheten til å høre ulike syn, og hensynet til et trygt skolemiljø. Elever skal lære å møte meninger de er uenige i, og et foredrag med tid til kritiske spørsmål kan gi god trening. Men skolen har også ansvar for at ingen blir hetset. Er innholdet ulovlig, for eksempel hatefulle ytringer, er saken klar. Er det bare omstridt, blir det en vurdering. Skolen kan kreve en motdebattant og forberede elevene, og slik ta vare på begge verdiene.", 70],
  [5, "**Vekst og livskvalitet.** Drøft påstanden: «Et land som blir rikere, blir også et bedre land å bo i.» Bruk begrepene BNP, levestandard og livskvalitet.", ["Alle tre begrepene er brukt riktig", "Du viser både når påstanden stemmer, og når den ikke gjør det", "Du tar med fordeling eller miljø", "Konklusjonen følger av drøftingen", "Teksten har en rød tråd"], "Påstanden stemmer ofte for land som har lite fra før. Når BNP øker, får staten mer å bruke på rent vann, skoler og sykehus, og da stiger levestandarden raskt. Men BNP måler verdien av det som produseres, ikke hvem som får glede av det. Hvis veksten havner hos noen få, merker flertallet lite. I rike land er sammenhengen svakere. Der avhenger livskvalitet også av tid, trygghet, helse og nære venner. Vekst som sliter ut natur, kan dessuten gjøre livet dårligere for dem som kommer etter oss. Rikdom er altså en mulighet, men fordeling og valg avgjør hva den blir til.", 85],
  [5, "**Den nordiske modellen.** Drøft hvordan flere eldre og færre unge kan utfordre den nordiske modellen, og hva som kan gjøres. Vis at løsninger har ulemper.", ["Du forklarer hva modellen bygger på", "Du viser hvorfor alder på befolkningen betyr noe", "Du nevner minst to mulige løsninger", "Hver løsning har minst én ulempe", "Du tar ikke for gitt at én løsning er riktig"], "Den nordiske modellen bygger på at mange arbeider og betaler skatt til felles velferd. Når andelen eldre øker, blir det flere som trenger pensjon og pleie, og færre som betaler inn. Politikerne har flere valg. De kan øke skatten, men da får folk mindre å bruke selv. De kan la folk arbeide lenger, men det passer dårlig i tunge yrker. De kan hente arbeidskraft fra andre land, men da må språk og integrering fungere. Ny teknologi kan avlaste, men ikke erstatte omsorg. Hvilken blanding man velger, handler om både økonomi og verdier.", 85],
  [5, "**Makt og digitale plattformer.** Drøft om store plattformer har for mye makt over den offentlige samtalen. Bruk minst to former for makt.", ["Du bruker minst to former for makt", "Du ser saken fra mer enn én side", "Du bruker et eksempel", "Du drøfter mulige tiltak", "Teksten har en rød tråd"], "Store plattformer har økonomisk makt fordi annonsører og brukere er avhengige av dem. De har også en form for definisjonsmakt, siden algoritmer påvirker hva vi ser og snakker om. Når et innlegg får stor spredning fordi det skaper sinne, kan debatten bli hardere. På den andre siden har plattformene gitt en stemme til mange som aldri slapp til i avisene. Brukerne kan dessuten velge bort en tjeneste, selv om det i praksis er vanskelig når alle vennene er der. Krav om åpenhet om algoritmer kan være et tiltak, men også staten bør holdes på avstand fra innholdet, ellers flyttes makten bare til et nytt sted.", 85]
];
samf({
  id: "sf11s-drofting", navn: "Drøfte skriftlig", ikon: "⚖️", om: "Se en sak fra flere sider og lande på en begrunnet konklusjon.", lang: true, uprovd: true,
  forklar: () => [
    { t: "Å **drøfte** er å undersøke en sak fra flere sider før du konkluderer. Du skal ikke ramse opp fakta, og du skal ikke bare si hva du mener. Du skal **veie**.", f: spalter([["Redegjøre", "bla", ["Forklare hva noe er"]], ["Argumentere", "oransje", ["Overbevise om ett syn"]], ["Drøfte", "gronn", ["Veie flere syn mot hverandre"]]]) },
    { t: "En trygg oppskrift har fire deler. Hver del kan være ett avsnitt.", f: F.flyt(["Hva er saken, og hvorfor er den viktig?", "Hva taler for? Hvem mener det, og hvorfor?", "Hva taler mot? Hva svarer den andre siden?", "Hva veier tyngst, og når gjelder det?"], { farger: ["bla", "gronn", "oransje", "lilla"] }) },
    { t: "**Bindeord** viser hvordan du tenker. De gjør at leseren følger veiingen din.", f: F.tabell([["Du vil", "Bruk"], ["vise en side", "på den ene siden, et argument for er"], ["snu", "på den andre siden, samtidig, likevel"], ["forklare", "fordi, det fører til at"], ["veie", "dette veier tyngre når, alt i alt"]]) },
    { t: "**Se etter hvem.** En sak slår ulikt ut for ulike grupper. Spør: Hvem vinner, hvem taper, og hvem blir ikke hørt? Skill også mellom kort og lang sikt.", f: F.tabell([["Vindkraft i utmark", "Kan vinne", "Kan tape"], ["Kommunen", "inntekter", "natur"], ["Reindriften", "lite", "beiteland"], ["Strømkundene", "mer kraft", "urørt natur"]]) },
    { t: "**Vanlige feil:** å late som om det ikke finnes gode motargumenter, å skrive «det finnes både fordeler og ulemper» uten å si hvilke, og å trekke en konklusjon som ikke bygger på det du nettopp skrev. En forsiktig og begrunnet konklusjon er bedre enn en skråsikker." }
  ],
  B: `1 # drøfte # å veie flere sider av en sak mot hverandre
1 # redegjøre # å forklare hva noe er, uten å ta stilling
1 # argumentere # å gi grunner for et standpunkt
2 # konklusjon # det du kommer fram til etter å ha veid argumentene
2 # avveining # å vurdere hvilke hensyn som skal telle mest
3 # nyansere # å vise at noe er mer sammensatt enn det først ser ut som
3 # forbehold # å si når eller for hvem noe ikke gjelder
4 # perspektiv # synsvinkelen en sak blir sett fra`,
  Q: `1 # Hva betyr det å drøfte en sak? # Å veie flere sider mot hverandre # Å gjengi det som står i læreboken|Å overbevise leseren om ditt eget syn|Å skrive så mye du kan om temaet # En drøfting viser flere syn og ender i en begrunnet vurdering.
1 # Hvilket uttrykk viser at en ny side av saken kommer? # På den andre siden # For det første|Fordi det er slik|Til sammen blir det # Uttrykket varsler et motargument eller et annet perspektiv.
1 # Hvilket uttrykk passer best når du skal konkludere? # Alt i alt # For eksempel|På den ene siden|For det første # «Alt i alt» viser at du nå samler trådene.
1 # Hva hører hjemme i innledningen til en drøfting? # Hva saken gjelder, og hvorfor den er viktig # En liste over alle kildene du har brukt|Den endelige konklusjonen med alle detaljer|En fortelling som ikke har med saken å gjøre # Leseren må vite hva som skal drøftes, og hvorfor det betyr noe.
2 # Hvilken oppgave ber deg drøfte? # Bør leksene avskaffes? Se saken fra flere sider # Hva er definisjonen på lekser?|Hvor mange timer bruker elever på lekser?|Når ble lekser vanlig i norsk skole? # «Bør» og «flere sider» krever en avveining. De andre ber om fakta eller forklaring.
2 # Hvilken problemstilling egner seg best til drøfting? # Bør kommunen bygge ut mer hyttetomter? # Hvor mange hytter finnes i kommunen?|Hva er en hytte?|Når ble den første hytta bygd? # Et drøftingsspørsmål har flere rimelige svar. De andre har fasitsvar.
2 # «Det finnes både fordeler og ulemper med dette.» Hva mangler? # Hvilke de er, og hvem de gjelder # Et utropstegn som viser engasjement|Et sitat fra en kjent person|En påstand om at saken er enkel # Setningen kan passe til alle saker. Den blir først nyttig når du sier konkret hva du mener.
3 # Hvilken setning nyanserer best? # Tiltaket hjelper mange, men lite for dem uten nettilgang # Tiltaket er bra, og det vet alle som har tenkt litt|Tiltaket er dårlig i alle tenkelige situasjoner|Tiltaket er et tiltak som gjelder tiltak # Her sies det både at det virker, og hvem det ikke virker for.
3 # Hvor bør du plassere det sterkeste motargumentet? # I hoveddelen, der du svarer på det # I en fotnote som få leser|Ingen steder, for det svekker teksten|I overskriften, som en advarsel # Å ta det sterkeste motargumentet på alvor gjør konklusjonen mer troverdig.
3 # Hvilken konklusjon passer til en drøfting der argumentene var jevne? # Mye taler for forslaget, forutsatt at det blir prøvd ut # Forslaget er uten tvil det eneste riktige|Det er umulig å mene noe om en sak som denne|Jeg vet ikke, og det er ikke mitt ansvar # En god konklusjon speiler drøftingen, og kan gjerne ha et forbehold.
4 # En elev drøfter bare hva tiltaket koster. Hva er den beste tilbakemeldingen? # Ta med flere perspektiver, som rettferdighet # Skriv heller om noe helt annet|Fjern alle tallene fra teksten|Skriv den samme begrunnelsen flere ganger # Økonomi er ett hensyn. Rettferdighet, frihet, natur og helse er andre.
4 # Hvilken setning viser at eleven skiller mellom kort og lang sikt? # Først blir det dyrere, men om ti år kan det spare penger # Det blir dyrt, og derfor er det galt|Det har alltid vært dyrt å bygge noe i Norge|Noen liker det, og andre liker det ikke # Virkningene av et tiltak kan endre seg over tid. Det er ofte et godt drøftingspunkt.
5 # Hva skiller en svært god drøfting fra en god? # Den vurderer hvor sterke argumentene er # Den har flest mulig argumenter i en lang liste|Den unngår å konkludere for å være nøytral|Den bruker så vanskelige ord som mulig # Det holder ikke å legge argumentene ved siden av hverandre. De må vurderes og veies.
5 # En elev konkluderer med noe som ikke er nevnt tidligere. Hva er problemet? # Konklusjonen bygger ikke på drøftingen # Konklusjonen er for kort til å være gyldig|Konklusjoner skal aldri inneholde meninger|Det nye punktet må stå i overskriften # Nye argumenter hører hjemme i hoveddelen. Konklusjonen skal samle det som alt er drøftet.`,
  R: `12 # Sett delene i en drøfting i rekkefølge. # Forklar hva saken handler om|Vis hva som taler for|Vis hva som taler mot|Vei argumentene og konkluder # Leseren må kjenne saken før argumentene, og argumentene før konklusjonen.
3 # Sett setningene i et drøftende avsnitt i rekkefølge. # Flere kommuner vurderer å stenge sentrum for biler.|Et argument for er at luften blir renere.|Samtidig frykter butikkene at kundene forsvinner.|Denne bekymringen kan møtes med bedre busstilbud.|Et prøveår kan derfor være et klokt første steg. # Saken, for, mot, svar på innvendingen og til slutt en forsiktig konklusjon.
45 # Sett setningene i et drøftende avsnitt i rekkefølge. # Bør alle land ta imot like mange flyktninger?|Lik fordeling virker rettferdig ved første øyekast.|Men landene har svært ulik økonomi og størrelse.|Derfor mener noen at fordelingen bør følge landets evne.|Også da gjenstår spørsmålet om hvem som skal bestemme den. # Avsnittet går fra spørsmål til et første svar, en innvending, et nytt forslag og et åpent problem.`,
  A: `23 # Koble uttrykket til jobben det gjør i teksten. # for det første = starter en rekke argumenter|på den andre siden = snur til et motargument|for eksempel = viser et tilfelle|fordi = gir en grunn|alt i alt = samler til en konklusjon
45 # Koble perspektivet til spørsmålet det stiller. # økonomisk = Hva koster det, og hvem betaler?|rettferdighet = Blir noen behandlet dårligere enn andre?|miljø = Hva skjer med natur og klima?|juridisk = Er det i tråd med loven?|individ = Hva betyr det for den enkeltes frihet?`,
  Y: `1 # Den som bare forklarer hva noe er, [redegjør|drøfter|konkluderer]. Den som veier flere sider, [drøfter|redegjør|siterer]. # Se på verbet i oppgaven: Det forteller hva du skal gjøre.
2 # Bussen blir billigere for elevene. [Samtidig|Fordi|For eksempel] må kommunen finne pengene et annet sted. [Alt i alt|For eksempel|For det første] bør forslaget prøves i ett år. # «Samtidig» viser et motargument, og «alt i alt» innleder konklusjonen.
34 # Forslaget kan gi færre ulykker. [Likevel|Derfor|Dermed] er det ikke sikkert at det er rett overalt, [ettersom|selv om|til tross for at] veiene er svært ulike. # «Likevel» varsler et forbehold, og «ettersom» gir en grunn.`,
  M: `23 # Trykk på setningen der det snus fra for til mot. # Mange elever sier at de sover bedre uten mobil på rommet.|Foreldrene merker også at morgenene er roligere.|*På den andre siden bruker noen mobilen som vekkerklokke.|En løsning kan være en enkel klokke. # «På den andre siden» er signalet.
45 # Trykk på setningen som veier argumentene. # Kameraer på skolen kan avsløre hærverk.|De kan også gi elevene en følelse av å bli overvåket.|*Så lenge hærverket er lite, veier hensynet til elevenes frihet tyngst.|Skolen har sju innganger. # Å veie er å si hva som teller mest, og når.`,
  S: [
    { g: "12345", sp: "Hva gjør setningen i en drøfting?", sp1: "Hva gjør denne setningen?", k: ["Forklarer saken", "Argumenterer", "Veier og konkluderer"], hint: "Gir setningen informasjon, en grunn eller en samlet vurdering?", t: `0 # Et borgerlønnsforslag går ut på at alle får et fast beløp fra staten # Forklarer hva saken er
0 # Formuesskatt er en skatt på det man eier, minus gjeld # Forklarer et begrep
0 # Saken skal opp i kommunestyret til våren # Gir bakgrunn
0 # Med frivillighet mener vi arbeid uten lønn # Avklarer et ord
1 # Et fast beløp til alle kan gjøre at færre skammer seg over å få hjelp # Et argument for
1 # Skatten kan føre til at noen flytter ut av landet # Et argument mot
1 # En bro vil korte ned reisetiden til sykehuset # Et argument for
1 # Et forbud blir vanskelig å kontrollere # Et argument mot
2 # Når vi ser på hele bildet, er hensynet til liv og helse viktigst # Rangerer hensynene
2 # Alt i alt taler mest for å vente til vi vet mer # En samlet vurdering
2 # Ulempene er reelle, men de kan bøtes på # Veier ulemper mot fordeler
2 # Forslaget er best for byene, men bør ikke gjelde overalt # En konklusjon med forbehold` }
  ],
  X: [[[1, 2, 3, 4, 5], 5, (r, n) => { const [, sp, sjekk, eksempel, min] = r.av(SKRIV.filter(x => x[0] === n)); return { type: "fri", sp: `${sp}${n > 2 ? "" : "\n\nDet finnes ikke ett riktig standpunkt."}`, sjekk, eksempel, min }; }]]
});

/* ============================== SOSIALISERING ============================== */
FIG.amina = () => F.kilde("Hjemme snakker vi tamil, og jeg er den som hjelper bestemor med brev fra banken. På skolen er jeg hun som alltid spøker. På håndballtreningen er jeg kaptein og må være streng. Er jeg egentlig tre forskjellige personer?", { slag: "dagbok", hvem: "Elev, 16 år", naar: "laget for oppgaven" });
FIG.sirkler = () => F.svg(320, 220, A.inn(`<circle cx="160" cy="112" r="100" fill="${FARGE.lilla}" fill-opacity=".16" stroke="${FARGE.lilla}" stroke-width="2.5"/>`, .7) + A.inn(`<circle cx="160" cy="128" r="70" fill="${FARGE.bla}" fill-opacity=".18" stroke="${FARGE.bla}" stroke-width="2.5"/>`, .4) + A.inn(`<circle cx="160" cy="146" r="40" fill="${FARGE.oransje}" fill-opacity=".3" stroke="${FARGE.oransje}" stroke-width="2.5"/>`, .1) + F.tx(160, 151, "Du", { s: 18 }) + F.tx(160, 80, "Familie,", { s: 13 }) + F.tx(160, 96, "venner, skole", { s: 13 }) + F.tx(160, 32, "Medier, arbeid,", { s: 13 }) + F.tx(160, 48, "stat og kultur", { s: 13 }));
FIG.jobbdag = () => F.kilde("Første dag i butikken fikk jeg vite tre ting: Hils på alle kundene, legg mobilen i skapet, og si aldri at noe er tomt uten å sjekke lageret. Ingen fortalte meg at man alltid tar med kaffe til hun i kassa 2. Det merket jeg selv etter en uke.", { slag: "dagbok", hvem: "Ny ansatt, 17 år", naar: "laget for oppgaven" });
samf({
  id: "sf11s-sosialisering", navn: "Sosialisering", ikon: "👥", om: "Hvordan vi lærer normer og roller, og hvem vi lærer dem av.",
  forklar: () => [
    { t: "**Sosialisering** er prosessen der vi lærer normene, verdiene og væremåtene i samfunnet vi lever i. Den starter når vi blir født, og varer hele livet: Du blir sosialisert på nytt når du begynner i en jobb eller flytter til et annet land.", f: F.flyt(["Vi ser hva andre gjør", "Vi prøver selv", "Vi får ros, blikk eller kjeft", "Normen blir en del av oss"], { farger: ["bla", "turkis", "oransje", "gronn"] }) },
    { t: "**Primærsosialisering** skjer i de første årene, oftest hos dem som har omsorg for oss. **Sekundærsosialisering** skjer senere og andre steder: i barnehage og skole, blant venner, i medier og på jobb. De som påvirker oss, kalles **sosialiseringsagenter**.", f: FIG.sirkler() },
    { t: "**Normer** er regler for oppførsel. **Formelle** normer er skrevet ned, som lover og skoleregler. **Uformelle** normer er uskrevne, som å stille seg bakerst i køen. Bryter vi dem, møter vi **sanksjoner**: reaksjoner som skal få oss på plass. Ros er en positiv sanksjon.", f: F.tabell([["", "Formell", "Uformell"], ["Norm", "fartsgrensen", "å hilse"], ["Negativ sanksjon", "bot", "et irritert blikk"], ["Positiv sanksjon", "vitnemål", "et smil"]]) },
    { t: "Alle har flere **roller**: elev, datter, lagspiller, kollega. Til hver rolle hører forventninger. Når forventningene krasjer, får vi en **rollekonflikt**, for eksempel når treneren vil ha deg på kamp den dagen bestemor fyller 80.", f: FIG.amina() },
    { t: "Når normene er så innlærte at vi følger dem uten å tenke, er de **internalisert**. Sosiologen George Herbert Mead mente at vi blir oss selv ved å se oss med andres blikk. Men vi er ikke dukker: vi velger, protesterer og påvirker også dem rundt oss." },
    { t: "**Pass på:** Sosialisering betyr ikke å være sosial eller å være med venner. Og den er ikke lik for alle. Mange vokser opp med flere sett normer, for eksempel ett hjemme og ett på skolen. Det kalles **dobbeltsosialisering**, og det kan være både krevende og en stor ressurs." }
  ],
  B: `1 # sosialisering # prosessen der vi lærer normer, verdier og væremåter # sosialiseringen
1 # norm # en regel eller forventning om hvordan vi bør oppføre oss # normer|normen
1 # rolle # forventningene som er knyttet til en bestemt posisjon # roller|rollen
2 # sanksjon # en reaksjon på at noen følger eller bryter en norm # sanksjoner|sanksjonen
2 # primærsosialisering # påvirkningen vi får de første årene, mest i familien # =
2 # sekundærsosialisering # påvirkningen vi får senere, blant annet på skole og jobb # =
2 # verdi # noe vi mener er grunnleggende viktig eller riktig # verdier
3 # sosialiseringsagent # en person, gruppe eller institusjon som påvirker oss # sosialiseringsagenter
3 # rollekonflikt # når forventninger til en eller flere roller står mot hverandre # rollekonflikten
3 # internalisering # at normer blir en så naturlig del av oss at vi ikke tenker over dem # internalisert
4 # dobbeltsosialisering # å vokse opp med to ulike sett av normer og verdier # =
4 # resosialisering # å lære nye normer som erstatter de gamle # =
4 # sosial kontroll # alt som får folk til å følge normene i gruppen # =`,
  Q: `1 # Hva er sosialisering? # Å lære normene og verdiene i samfunnet rundt oss # Å være sammen med mange venner i fritiden ~ Det er å være sosial, ikke sosialisering.|Å bli med i et politisk parti|Å dele inntekten sin med andre # Vi blir sosialisert hele livet, også når vi er alene med en bok eller en skjerm.
1 # Hvor skjer primærsosialiseringen oftest? # I familien # På arbeidsplassen|I politiske partier|På videregående skole # De første årene lærer vi språk, følelser og grunnleggende normer av dem som har omsorg for oss.
1 # Hva er en uformell norm? # Å la folk gå av bussen før du går på # Å betale skatt av lønnen din|Å stanse på rødt lys|Å møte i retten når du er innkalt # Uformelle normer er uskrevne. De tre andre står i lover og regler.
1 # Hva er en formell norm? # Fartsgrensen på 50 km/h # Å si takk for maten|Å ikke snakke høyt i heisen|Å dekke for munnen når du gjesper # Formelle normer er skrevet ned og har bestemte reaksjoner.
1 # Hva er en negativ sanksjon? # Venner som himler med øynene # Et skulderklapp fra treneren|En regel som henger på veggen|En forventning om å hilse # En sanksjon er en reaksjon. Den kan være så liten som et blikk.
1 # Hva er en rolle i samfunnsfag? # Forventninger knyttet til en posisjon # En figur i et teaterstykke eller en film|En lov som gjelder alle|En hemmelighet man har # Elev, bror og nabo er roller. Hver av dem har egne forventninger.
1 # Hvilken av disse er en sosialiseringsagent? # Vennegjengen # Et ønske om å bli kjent|En regel mot fusk|En følelse av skam # Agenter er personer, grupper eller institusjoner som påvirker oss.
1 # Når er sosialiseringen ferdig? # Den varer hele livet # Når vi begynner på skolen|Når vi blir myndige|Når vi flytter hjemmefra # Ny jobb, nytt land eller å bli forelder betyr nye normer å lære.
2 # Hvilken norm i dagbokteksten er uformell? # Å ta med kaffe til hun i kassa 2 # Å hilse på alle kundene|Å legge mobilen i skapet|Å sjekke lageret før man svarer # Ingen sa den høyt, men alle fulgte den. De tre andre ble gitt som regler første dag. # Hvilken regel måtte den nye finne ut av selv? # jobbdag
2 # Hva er dagboken om den nye jobben et eksempel på? # Sekundærsosialisering # Primærsosialisering ~ Den skjer de første årene, mest i familien.|En rollekonflikt|En formell sanksjon # Den nye lærer normene på en arbeidsplass. Det skjer utenfor hjemmet og senere i livet. # # jobbdag
2 # Hva kaller vi det når oppførsel blir belønnet? # Positiv sanksjon # Formell norm|Negativ sanksjon|Primær verdi # Ros, smil og gode karakterer er positive sanksjoner. De gjør det mer sannsynlig at vi gjør det samme igjen.
2 # Hva er forskjellen på en norm og en verdi? # Verdien sier hva som er viktig, normen hva vi bør gjøre # Verdien er alltid skrevet ned, normen aldri|Normen gjelder bare barn, verdien bare voksne|Det er ingen forskjell på de to begrepene # Verdien «ærlighet» gir normen «du skal ikke lyve».
2 # Hvem beskrev hvordan vi ser oss selv gjennom andres øyne? # George Herbert Mead # Adam Smith|Karl Marx|Charles Darwin # Mead mente at selvet utvikles i samspill med andre, blant annet når barn leker roller.
2 # En fotballspiller må velge mellom cupfinale og søsterens bryllup. Hva er dette? # Rollekonflikt # Dobbeltsosialisering|Internalisering|Formell sanksjon # Rollen som lagspiller og rollen som søsken stiller ulike krav samtidig.
2 # Hvorfor er media en sosialiseringsagent? # De viser oss hva som er vanlig og ønsket # De er alltid pålitelige kilder|De bestemmer lovene vi følger|De brukes bare av barn og unge # Serier, nyheter og profiler gir bilder av hvordan livet kan eller bør se ut.
2 # Hvilken sanksjon er formell? # En anmerkning fra skolen # En venn som slutter å svare|En nabo som rister på hodet|En klasse som ler av en vits # Formelle sanksjoner gis av noen som har myndighet til det, etter faste regler.
3 # Hvordan kan teksten til 16-åringen best tolkes? # Eleven har flere roller, og det er vanlig # Eleven lyver til familien om hvem hun er|Eleven har mistet identiteten sin|Eleven er dårlig sosialisert hjemme # Alle endrer oppførsel etter situasjonen. Rollene er deler av én og samme person. # Hvor mange av oss er helt like hjemme og på jobb? # amina
3 # Hvilket trekk i teksten tyder på dobbeltsosialisering? # Språk og oppgaver hjemme er andre enn på skolen # Eleven er kaptein på et håndballag|Eleven spøker mye i timene|Eleven skriver dagbok om livet sitt # Å bevege seg mellom to språk og to sett forventninger kan gi ekstra ansvar og ekstra kunnskap. # # amina
3 # Du stiller deg bakerst i køen uten å tenke over det. Hva har skjedd? # Normen er internalisert # Normen er blitt formell|Du har fått en positiv sanksjon|Du er i en rollekonflikt # Internaliserte normer følges uten at noen passer på.
3 # Hvorfor lærer barn i ulike familier ulike normer? # Familier har ulike verdier, ressurser og tradisjoner # Barn er født med ulike normer i hjernen|Staten gir hver familie sitt eget regelverk|Normer læres bare på skolen, ikke hjemme # Klasse, religion, bosted og erfaringer preger hva familier legger vekt på.
3 # Hvorfor får venner ofte mer å si i ungdomstiden? # Ungdom øver på selvstendighet blant jevnaldrende # Foreldre har ikke lenger lov til å oppdra|Skolen forbyr kontakt med familien|Verdiene hjemmefra blir helt borte # Forskning tyder på at venner betyr mye for stil og fritid, mens foreldre fortsatt betyr mye for verdier og utdanning.
3 # Hva er et eksempel på at sosialisering går begge veier? # En tenåring lærer foreldrene å snakke om klima # Et barn lærer å knytte skoene sine av en onkel|En lærer forklarer ordensreglene for klassen|En sjef viser den nyansatte rundt på jobben # Barn og unge påvirker også de voksne. Vi er ikke bare mottakere.
3 # «Gutter gråter ikke.» Hva er dette et eksempel på? # En uformell kjønnsnorm # En formell norm fra Stortinget|En biologisk naturlov|En positiv sanksjon # Slike forventninger varierer mellom tider og steder. Det viser at de er lært og kan endres.
3 # Hva er sosial kontroll? # Alt som får folk til å følge normene # At politiet overvåker telefonen din|At noen har mange venner å passe på|At en leder kontrollerer lønnen # Mild sosial kontroll finnes overalt og kan gi trygghet. Blir den til trusler eller tvang, kalles den negativ sosial kontroll.
4 # To tvillinger vokser opp hver for seg og får ulike interesser, men likt temperament. Hva viser det best? # Arv og miljø virker sammen # Bare genene former oss som mennesker|Bare oppveksten former oss|Sosialisering virker ikke på tvillinger # Temperament er delvis medfødt, mens interesser påvirkes av miljøet. De fleste forskere ser på samspillet.
4 # En soldat kommer hjem etter mange måneder og må venne seg til sivilt liv. Hva kalles det? # Resosialisering # Primærsosialisering|Internalisering|Segregering # Han må legge bort normer som gjaldt i militæret, og lære andre på nytt.
4 # Hvorfor kan streng sosial kontroll være et problem? # Den kan hindre folk i å ta egne valg # Den gjør at det ikke finnes normer|Den er forbudt i alle former|Den gjør alle mennesker helt ulike # Når noen presses til å bryte med venner, kjæreste eller utdanning, går det ut over grunnleggende rettigheter. Minoritetsrådgivere og helsesykepleier kan hjelpe.
4 # Hva er en styrke ved å vokse opp med to kulturer? # Man kan se en sak fra flere sider # Man slipper å følge norske lover|Man får færre roller å forholde seg til|Man unngår alle konflikter med foreldre # Dobbeltsosialisering kan være krevende, men gir ofte språk, tilpasningsevne og flere perspektiver.
4 # En elev følger normene i en gjeng som tagger på skolen. Er eleven dårlig sosialisert? # Nei, eleven er sosialisert til andre normer # Ja, for bare lovlydige mennesker er sosialisert|Ja, for gjenger har ikke normer i det hele tatt|Nei, for tagging er alltid lovlig på skoler # Også grupper som bryter samfunnets normer, har egne regler og sanksjoner.
4 # Hvordan kan skolen forsterke forskjeller hjemmefra? # Noen er vant til språket og kravene fra før # Skolen gir karakterer etter foreldrenes lønn|Skolen underviser bare noen av elevene|Skolen forbyr elevene å lære noe hjemme # Den franske sosiologen Pierre Bourdieu kalte slike fordeler for kulturell kapital.
5 # Hva er den beste innvendingen mot påstanden «vi er bare produkter av samfunnet»? # Mennesker tolker, velger og kan endre normer # Samfunnet finnes egentlig ikke|Alle normer er bestemt av genene våre|Bare barn kan bli påvirket av andre # Sosiologer snakker om samspillet mellom struktur (rammene rundt oss) og aktør (den som handler).
5 # I 1970 var det uvanlig at menn trillet barnevogn. I dag er det helt vanlig. Hva kan forklare endringen best? # Lover, økonomi og normer endret seg sammen # Menn fikk plutselig et nytt instinkt|Barnevogner ble oppfunnet på 1970-tallet|Kvinner mistet retten til å trille vogn # Flere kvinner i arbeid, foreldrepermisjon og endrede forventninger påvirket hverandre.
5 # Sosiologen Erving Goffman sammenlignet hverdagen med et teater. Hva mente han? # Vi viser ulike sider av oss på og bak scenen # Alle mennesker er falske og ute etter penger|Bare skuespillere kan forstå andre mennesker|Livet følger et manus som ingen kan endre # «Frontstage» er der andre ser oss, «backstage» der vi kan slappe av. Begge er en del av oss.
5 # Du skal undersøke hvilke uformelle normer som gjelder i kantina. Hvilken metode er best først? # Observere hvem som sitter hvor # Lese skolens ordensreglement|Spørre rektor om lovverket|Regne ut hva maten koster per dag # Uformelle normer er sjelden skrevet ned, og folk tenker ikke alltid over dem. Da er det nyttig å se først og spørre etterpå.`,
  P: `1 # Sosialisering varer hele livet. # Sosialisering er over når vi fyller 18 år.
1 # Uformelle normer er ikke skrevet ned. # Uformelle normer står i loven.
1 # Et menneske har mange roller. # Et menneske kan bare ha én rolle.
2 # Et smil kan være en sanksjon. # En sanksjon er alltid en straff.
2 # Skolen er en sekundær sosialiseringsagent. # Skolen er en primær sosialiseringsagent.
3 # Normer varierer mellom tider og steder. # Normer er like i alle samfunn.
3 # Unge påvirker også de voksne. # Påvirkning går bare fra voksne til barn.
4 # Arv og miljø virker sammen. # Personligheten bestemmes av genene alene.
4 # Dobbeltsosialisering kan være en ressurs. # Dobbeltsosialisering fører alltid til problemer.
5 # Den som bryter én norm, kan følge en annen. # Den som bryter en norm, er ikke sosialisert.`,
  R: `12 # Sett sosialiseringen i den rekkefølgen den vanligvis skjer. # Familien|Barnehagen|Grunnskolen|Den første jobben # Kretsen av dem som påvirker oss, blir større etter hvert.
345 # Hvordan blir en norm til en vane? Sett det i rekkefølge. # Et barn roper i biblioteket|En voksen hysjer|Barnet hvisker for å slippe flere hysj|Barnet hvisker uten at noen sier noe|Barnet reagerer selv når andre roper # Normen går fra ytre kontroll til å bli internalisert.`,
  A: `23 # Koble situasjonen til begrepet. # Læreren roser deg foran klassen = positiv sanksjon|Du må velge mellom jobb og eksamen = rollekonflikt|Du sier takk uten å tenke = internalisert norm|Far lærer deg å dele = primærsosialisering|Du lærer tonen på en ny arbeidsplass = sekundærsosialisering
45 # Koble agenten til det den særlig bidrar med. # familien = språk, nærhet og de første verdiene|skolen = felles kunnskap og regler for mange|venner = prøve ut stil og selvstendighet|medier = forbilder utenfor nærmiljøet|arbeidsplassen = normer for ansvar og samarbeid`,
  Y: `1 # En regel som ikke er skrevet ned, er en [uformell|formell|juridisk] norm. En reaksjon på et normbrudd kalles en [sanksjon|rolle|verdi]. # Reaksjonen kan være alt fra et blikk til en bot.
2 # Den tidligste påvirkningen i familien heter [primærsosialisering|sekundærsosialisering|resosialisering]. Skole og venner hører til [sekundærsosialiseringen|primærsosialiseringen|internaliseringen]. # Primær betyr først.
3 # Når forventningene til to roller krasjer, oppstår en [rollekonflikt|sanksjon|kultur]. Når vi følger normer uten å tenke, er de [internalisert|formelle|opphevet]. # Begge begrepene er nyttige når du skal beskrive hverdagen.
45 # Rammene rundt oss kalles [struktur|aktør|rolle]. Den som handler og velger, kalles [aktør|struktur|norm]. # Sosiologien undersøker samspillet mellom de to.`,
  M: `23 # Trykk på setningen som beskriver en sanksjon. # Klassen har en regel om å rekke opp hånden.|Elin snakker rett ut i luften.|*Tre medelever sukker høyt.|Timen fortsetter. # Sukkene er en uformell, negativ sanksjon på at normen ble brutt.
45 # Trykk på setningen som viser at normen er internalisert. # Som liten måtte jeg minnes på å takke for maten.|Etter hvert gjorde jeg det for å unngå blikket til mor.|*I dag føles måltidet uferdig hvis jeg glemmer det.|Søsteren min synes det er gammeldags. # Når det kjennes feil å la være, trengs ingen ytre kontroll.`,
  S: [
    { g: "123", sp: "Formell eller uformell norm?", k: ["Formell", "Uformell"], hint: "Står den i en lov, et reglement eller en avtale?", t: `0 # Du må ha førerkort for å kjøre bil # Vegtrafikkloven
0 # Du skal betale for varene før du går # Tyveri er straffbart
0 # Elever skal levere innen fristen skolen har satt # Skolens regler
0 # Du må bruke hjelm på byggeplassen # Krav til sikkerhet
0 # Arbeidstakere har taushetsplikt på sykehuset # Lovfestet plikt
0 # Du må svare når SSB trekker deg ut til arbeidskraftundersøkelsen # Lovfestet plikt
1 # Du holder døren for den som kommer bak # Høflighet, ikke lov
1 # Du setter deg ikke rett ved siden av en fremmed på en tom buss # Uskrevet, men sterk i Norge
1 # Du sier ikke hva du tjener, med mindre noen spør # Varierer mellom kulturer
1 # Du tar av deg skoene når du er på besøk # Uskrevet skikk mange steder
1 # Du svarer på en melding fra en venn samme dag # En forventning mellom venner
1 # Du ler litt av sjefens vits # Uskrevet, og mange kjenner den igjen` },
    { g: "345", sp: "Er dette en norm, en verdi eller en sanksjon?", sp1: "Norm, verdi eller sanksjon?", k: ["Norm", "Verdi", "Sanksjon"], hint: "Handler det om hva som er viktig, hva du bør gjøre, eller hva som skjer etterpå?", t: `0 # Man skal ikke snike i køen # En regel for oppførsel
0 # Vi hilser når vi kommer # En forventning
0 # Barn skal være hjemme til avtalt tid # En regel
0 # Man lar andre snakke ferdig # En forventning
1 # Rettferdighet # Noe vi mener er viktig
1 # Ærlighet # Et ideal
1 # Selvstendighet # Et ideal mange setter høyt
1 # Respekt for eldre # Noe vi mener er viktig
2 # Et stille rom når noen sier noe upassende # En reaksjon
2 # Applaus etter en modig tale # En positiv reaksjon
2 # Å bli tatt ut av gruppechatten # En negativ reaksjon
2 # En bot for å snike på bussen # En formell reaksjon` }
  ],
  rask: `Regel for oppførsel # norm # verdi|rolle|agent
Bot eller blikk # sanksjon # norm|verdi|rolle
Første årene # primær # sekundær|formell|negativ
Skole og venner # sekundær # primær|internalisert|medfødt
Lov og reglement # formell norm # uformell norm|verdi|rolle
Ros # positiv # negativ|formell|primær
Elev, søster, kollega # roller # normer|verdier|sanksjoner
Krav som krasjer # rollekonflikt # sanksjon|verdi|agent
Sitter i ryggmargen # internalisert # formelt|sekundært|nytt
Ærlighet # verdi # sanksjon|rolle|agent
Familie og medier # agenter # normer|sanksjoner|roller`
});

/* ============================== UNGDOM, IDENTITET OG SOSIALE MEDIER ============================== */
FIG.innleggUng = () => F.kilde("Morgenrutinen min på 6 steg! Våkner alltid 05.30, trener, leser og spiser frokost med havutsikt. Du kan få det til, du også! PS: 20 % på kremen jeg bruker, med koden min.", { slag: "post", hvem: "Profil med 80 000 følgere", naar: "laget for oppgaven" });
FIG.bakScenen = () => F.kilde("Bildet tok to timer. Jeg hadde ikke trent, og jeg var på hytta til en venn. Folk skriver at de skulle ønske de var meg. Den dagen skulle jeg ønske det selv.", { slag: "intervju", hvem: "Den samme personen", naar: "laget for oppgaven" });
FIG.skjerm = () => F.soyler([["Under 2 t", 78], ["2 til 4 t", 74], ["4 til 6 t", 69], ["Over 6 t", 58]], { enhet: "% som er fornøyd med livet" });
FIG.loyfe = () => F.flyt(["Du stopper opp ved en video om trening", "Algoritmen merker det og viser flere", "Du ser flere og blir mer opptatt av trening", "Algoritmen tror at dette er alt du vil ha"], { farger: ["bla", "oransje", "rosa", "rod"], ring: true });
samf({
  id: "sf11s-ungdom", navn: "Ungdom, identitet og sosiale medier", ikon: "📱", om: "Selvbilde, tilhørighet og påvirkning i ungdomstiden.",
  forklar: () => [
    { t: "**Identitet** er svaret på spørsmålet «hvem er jeg?». Den **personlige** identiteten er det som gjør deg til deg. Den **sosiale** identiteten er gruppene du hører til. Begge formes i møte med andre, og begge kan endre seg.", f: spalter([["Personlig", "bla", ["Egenskaper og interesser", "Livshistorien din"]], ["Sosial", "rosa", ["Familie, skole og bosted", "Språk, tro, lag og nettverk"]]]) },
    { t: "I ungdomstiden prøver mange ut ulike versjoner av seg selv. Tidligere arvet folk flere av svarene: yrke, tro og bosted. I dag kan flere velge, og det gir både frihet og press. Sosiologer kaller det **individualisering**.", f: F.flyt(["Flere valgmuligheter", "Mer frihet til å bli den du vil", "Mer ansvar og sammenligning"], { farger: ["bla", "gronn", "oransje"] }) },
    { t: "**Sosiale medier** er en scene der vi velger hva andre får se. Sammenligner vi hverdagen vår med andres høydepunkter, taper vi nesten alltid. Bildet og historien bak er ofte to ulike ting.", f: FIG.innleggUng() + FIG.bakScenen() },
    { t: "**Algoritmer** velger hva du får se, ut fra hva du har stoppet ved før. Målet er at du skal bli lenge, for oppmerksomhet er det plattformene selger til annonsører.", f: FIG.loyfe() },
    { t: "**Hva sier forskningen?** Mange studier finner sammenhenger mellom mye skjermbruk og dårligere trivsel, men de er ofte små, og årsaken kan gå begge veier. Det betyr noe **hva** du gjør, og hva det tar tiden fra. Fellesskap på nett kan være en livline for den som er alene på hjemstedet." },
    { t: "**Pass på deg selv og andre.** Blir presset for stort, er det lurt å snakke med noen: helsesykepleier, Kors på halsen for deg under 18 år (800 33 321), Alarmtelefonen for barn og unge (116 111) eller Mental Helse, som er for alle aldre (116 123). ung.no svarer også på spørsmål. Problemet trenger ikke være stort for at du kan ta kontakt." }
  ],
  B: `1 # identitet # opplevelsen av hvem man er, og hvor man hører til # identiteten
1 # selvbilde # hva du tenker og føler om deg selv # selvbildet
1 # algoritme # en oppskrift som avgjør hva du får se på en plattform # algoritmen|algoritmer
2 # influencer # en person som påvirker følgerne sine, ofte mot betaling # influenser|påvirker
2 # sosial identitet # den delen av oss som bygger på grupper vi tilhører # =
2 # subkultur # en gruppe med egne normer og stil innenfor den større kulturen # subkulturen
2 # kroppspress # følelsen av at kroppen må se ut på en bestemt måte # kroppspresset
3 # individualisering # at enkeltmennesket i større grad må velge sitt eget liv # individualiseringen
3 # ekkokammer # et miljø der du mest møter meninger som ligner dine egne # ekkokammeret
3 # kommersiell påvirkning # forsøk på å få deg til å kjøpe eller ønske deg noe # reklame
4 # oppmerksomhetsøkonomi # at selskaper tjener penger på å holde på blikket ditt # oppmerksomhetsøkonomien
4 # identitetsmarkør # noe som viser andre hvem du er, som klær eller språk # identitetsmarkører|identitetsmarkøren`,
  Q: `1 # Hva mener vi med sosial identitet? # Gruppene du kjenner at du hører til # Hvor mange følgere du har på nettet|Hvor lett du har for å snakke med folk|Hva som står på legitimasjonen din # Du kan for eksempel være bergenser, håndballspiller, muslim og storesøster samtidig.
1 # Hva er en algoritme på en videoplattform? # En oppskrift som velger hva du får se # En ansatt som plukker ut videoer til deg|En liste over alle som følger deg|Et filter som gjør bilder finere # Den bygger på hva du og andre har sett, likt og stoppet ved.
1 # Hva er reklamen i innlegget om morgenrutinen? # Rabattkoden på kremen # Klokkeslettet 05.30|Beskrivelsen av frokosten|Oppfordringen om å lese mer # Koden gjør at profilen tjener penger når noen kjøper. Slikt skal merkes tydelig som reklame. # Hva kan profilen tjene penger på? # innleggUng
1 # Hvordan vises identitet ofte utad? # Gjennom klær, språk og musikksmak # Gjennom fødselsnummeret i passet|Gjennom blodtypen vår|Gjennom hvor mye vi veier # Slike tegn kalles identitetsmarkører. De kan vise tilhørighet eller avstand.
1 # Hvem kan du kontakte gratis når alt føles tungt? # Kors på halsen eller helsesykepleier # Bare en privat klinikk med lang ventetid|Bare politiet på nødnummer|Ingen før du har fylt 18 år # Hjelpen er for alle, også når du er usikker på om problemet er «stort nok».
1 # Hva er et selvbilde? # Det du tenker og føler om deg selv # Et bilde du tar med telefonen|Det andre skriver om deg|Et bilde på nettprofilen din # Selvbildet kan påvirkes av andres reaksjoner, men det er ditt eget.
1 # Hvorfor kan livet på nettet se finere ut enn det er? # Folk velger hva de vil vise # Kameraer viser alltid verden vakrere|Plattformene forbyr triste bilder|Bare fornøyde mennesker bruker nettet # Vi ser utvalgte øyeblikk. Det kjedelige og vanskelige blir ofte utelatt.
1 # Hva er en subkultur? # En gruppe med egne normer og egen stil # En kultur som er dårligere enn andre|En kultur som ikke finnes lenger|En regel for hvordan man kler seg på jobb # Skatere, metalfans og cosplayere er eksempler.
2 # Hva viser intervjuet når vi leser det sammen med innlegget? # Innlegget var iscenesatt # Innlegget var kopiert fra en annen profil|Personen liker ikke å stå opp tidlig|Følgerne hadde gjennomskuet bildet # Bildet tok to timer, og utsikten var fra hytta til en venn. # Sammenlign det som ble vist, med det som skjedde. # bakScenen
2 # Hvordan tjener de fleste gratisplattformer penger? # De selger annonseplass til bedrifter # De tar betalt per melding du sender|De får støtte fra skolene|De selger mobiltelefoner # Jo lenger du blir, desto flere annonser kan de vise. Derfor kalles det oppmerksomhetsøkonomi.
2 # Hva er forskjellen på personlig og sosial identitet? # Den ene handler om deg, den andre om grupper # Den ene er ekte, den andre er falsk|Den ene er medfødt, den andre kjøpt|Den ene gjelder barn, den andre voksne # De henger sammen: Du er deg selv også når du er en del av et lag.
2 # Hvorfor brukes unge influencere ofte i reklame? # Følgerne opplever dem som venner # De kan mer om produktene enn ekspertene|De har ikke lov til å si nei|De er billigere enn plakater på bussen # Anbefalinger fra noen vi føler at vi kjenner, virker sterkere enn en vanlig annonse.
2 # En retusjert kropp i reklame i Norge skal ha et merke. Hva er hensikten? # Å gjøre det synlig at kroppen er endret # Å gjøre reklamen finere å se på|Å forby alle bilder av mennesker|Å vise hvem som har fotografert # Regelen i markedsføringsloven gjelder kroppens fasong, størrelse og hud, og kom for å dempe kroppspress.
2 # Hva betyr det at noen har en «sammensatt identitet»? # At flere tilhørigheter lever side om side # At personen ikke vet hvem hun er|At personen har falske profiler på nettet|At identiteten er bestemt av andre # Nesten alle har det. Man kan være både samisk, norsk og bypatriot uten å velge bort noe.
2 # Hva kan være positivt med nettfellesskap? # Man kan finne noen som ligner en selv # Man slipper å ta hensyn til andre|Man kan stole på alt som skrives der|Man trenger aldri å møte folk igjen # For den som er alene om en interesse, diagnose eller legning der hun bor, kan nettet bety mye.
3 # Se på diagrammet. Hva kan vi si sikkert ut fra det? # De med mest skjermtid er sjeldnere fornøyd her # Skjermtid gjør alle unge ulykkelige|Halvparten av gruppen med minst skjermtid er misfornøyd|Den som legger bort telefonen, blir fornøyd # Diagrammet viser en sammenheng i ett datasett. Det sier ikke hva som er årsak. (Tallene er laget for oppgaven.) # Hva kan leses direkte av søylene? # skjerm
3 # Hva kan være en alternativ forklaring på mønsteret i diagrammet? # De som har det vanskelig, bruker mer skjerm # Søylene er tegnet i feil rekkefølge|De som svarte, har ikke telefon|Fornøyde mennesker finnes ikke på nett # Årsaken kan gå motsatt vei, eller et tredje forhold kan påvirke begge deler. (Tallene er laget for oppgaven.) # Kan årsaken gå den andre veien? # skjerm
3 # Hva er problemet med kretsløpet i figuren? # Det snevrer inn hva du får se # Det koster penger hver gang du ser en video|Det gjør at videoene varer lenger og lenger|Det viser deg bare det venner har laget # Du kan tro at alle er opptatt av det samme som deg. Å søke etter noe annet gir algoritmen et nytt signal. # # loyfe
3 # Hva betyr individualisering? # At den enkelte i større grad velger sitt eget liv # At folk blir mer egoistiske enn før|At alle bor alene i egne leiligheter|At staten bestemmer mer over hver enkelt # Tradisjoner styrer mindre enn før. Det gir flere muligheter, men også følelsen av at nederlag er din egen feil.
3 # Hvorfor kan klær være en identitetsmarkør? # De sender signaler om hvem vi vil være # De er dyrere enn de var før|De må etter loven vise yrket vårt|De skjuler alltid hvem vi egentlig er # Det samme plagget kan bety ulike ting i ulike miljøer.
3 # En gutt slutter å dele tegningene sine etter kommentarer fra klassen. Hva har skjedd? # En sanksjon har påvirket hva han viser fram # Algoritmen har slettet interessen hans|Han har fått en ny personlighet over natten|Han har brutt en formell norm på skolen # Reaksjoner fra andre former hva vi tør å vise. Det gjelder også støtte: Én god venn kan snu situasjonen.
3 # Hva er mest treffende om generasjoner og kroppspress? # Det fantes før også, men kanalene er nye # Det oppsto med de sosiale mediene|Det gjelder bare jenter på videregående|Det finnes bare i Norge # Idealene har skiftet opp gjennom historien. Det nye er mengden bilder, og at de følger oss hele døgnet. Gutter opplever det også.
4 # Hvorfor vil en plattform helst vise deg innhold som gjør deg opprørt eller begeistret? # Sterke følelser holder deg lenger på skjermen # Loven krever at innhold skal vekke følelser|Slikt innhold er alltid sant|Rolig innhold er dyrere å lage # Engasjement er det algoritmen måler. Den skiller ikke mellom glede og sinne.
4 # En kommune vil hjelpe unge som strever med press. Hvilket tiltak retter seg mot strukturen, ikke enkeltpersonen? # Regler for reklame rettet mot unge # Et kurs i å tenke positivt|En app som teller skjermtid|Råd om å legge seg tidligere # Tiltak mot strukturen endrer rammene for alle. Tiltak mot individet hjelper den enkelte. Begge kan være nyttige.
4 # En 17-åring sier: «Jeg er norsk på fotballbanen, men aldri når jeg søker jobb.» Hva handler dette om? # At andre også er med på å definere oss # At fotball ikke har noe med identitet å gjøre|At man må velge én nasjonalitet for livet|At arbeidsgivere kan bestemme statsborgerskap # Identitet er både hvordan vi ser oss selv, og hvordan andre plasserer oss.
4 # Hva er den beste kritikken av rådet «bare slett appen»? # Venner og beskjeder kan også forsvinne # Det er forbudt å slette apper før man er 18|Apper kan ikke slettes fra nye telefoner|Rådet er for vanskelig å gjennomføre teknisk # Når det sosiale livet er på en plattform, har det en pris å gå. Felles avtaler i en klasse kan senke prisen.
4 # Forskere spør de samme ungdommene hvert år i fem år. Hva er fordelen? # De kan se hva som kommer først # De får flere deltakere for hvert år|De slipper å ta hensyn til personvern|De kan bestemme hva svarene blir # Slike langtidsstudier (panelstudier) gjør det lettere å undersøke årsak enn når alle spørres én gang.
5 # «Sosiale medier er årsaken til at unge har det verre enn før.» Hvilken innvending er faglig best? # Andre forhold har endret seg samtidig # Unge har det alltid bra, uansett når man spør dem|Ingen har undersøkt spørsmålet|Foreldrene var også på nettet da de var unge # Skolepress, økonomi, uro i verden og større åpenhet om psykisk helse kan også spille inn. Påstanden kan være delvis riktig, men er for enkel.
5 # En influencer sier: «Jeg er bare meg selv, jeg er ikke noe forbilde.» Hva er den beste vurderingen? # Påvirkning skjer uansett om den er ment # Hun har rett, for bare foreldre er forbilder|Hun lyver, for ingen er seg selv på nettet|Hun kan slippe reglene om merking av reklame # Den som har mange følgere, viser hva som er normalt og ønskelig, også uten å mene det.
5 # Hvorfor er det vanskelig å si om foreldre eller sosiale medier betyr mest? # De virker sammen og på ulike områder # Foreldre har ingen innflytelse etter konfirmasjonen|Det er ikke lov å forske på familier|Sosiale medier er for nye til å ha virkning # Foreldre betyr mye for verdier og trygghet, mens stil og smak oftere hentes utenfra. Dessuten påvirker hjemmet hvordan mediene brukes.
5 # En klasse avtaler skjermfri tid etter klokken 22. Hvorfor kan en felles avtale virke bedre enn et personlig forsett? # Ingen går glipp av noe når alle er av # Avtaler mellom elever er bindende etter loven|Da kan skolen lese meldingene til elevene|Personlige forsett er alltid bortkastet # Frykten for å gå glipp av noe (ofte kalt FOMO) forsvinner når normen er felles.`,
  P: `1 # Identiteten kan endre seg gjennom livet. # Identiteten er fastlagt ved fødselen.
1 # Man kan høre til flere grupper samtidig. # Man må velge én gruppe å høre til.
2 # Reklame fra influencere skal være merket. # Influencere er unntatt fra reklamereglene.
2 # Oppmerksomhet er noe plattformer tjener penger på. # Plattformer tjener bare penger på å selge telefoner.
3 # Sammenheng mellom skjermtid og trivsel beviser ikke årsak. # Mye skjermtid er bevist å være eneste årsak til dårlig trivsel.
3 # Kroppspress rammer flere kjønn. # Kroppspress er noe bare jenter opplever.
4 # Algoritmer lærer av det du stopper ved. # Algoritmer viser alle nøyaktig det samme.
4 # Andre er med på å definere hvem vi er. # Identitet har ingenting med andre mennesker å gjøre.
5 # Hva du gjør på skjermen, kan bety mer enn hvor lenge. # All skjermbruk virker likt på alle.`,
  R: `23 # Slik kan en trend spre seg. Sett det i rekkefølge. # Noen få lager noe nytt|Algoritmen viser det til flere|Kjente profiler gjør det samme|Butikkene begynner å selge det|De første synes det er ut # Fra nisje til masse, og så videre til noe nytt.
45 # Sett leddene i en mulig ond sirkel i rekkefølge. # En elev føler seg utenfor|Hun er mer på nettet og mindre med andre|Hun ser bilder av fester hun ikke var på|Følelsen av å være utenfor blir sterkere|Hun takker nei neste gang noen spør # En venn, en voksen eller helsesykepleier kan hjelpe med å bryte sirkelen.`,
  A: `23 # Koble eksempelet til begrepet. # Du kler deg som bandet du liker = identitetsmarkør|Feeden viser stadig flere treningsvideoer = algoritme|Du møter bare folk som er enige med deg = ekkokammer|En profil får betalt for å vise en krem = kommersiell påvirkning|Du kjenner deg som nordlending = sosial identitet
45 # Koble påvirkningen til et tiltak på samfunnsnivå. # skjult reklame = krav om merking|retusjerte kropper = plikt til å opplyse om det|uklare algoritmer = krav om åpenhet|ensomhet blant unge = møteplasser i kommunen|press om karakterer = endringer i vurderingen på skolen`,
  Y: `1 # Hvem du er og hvor du hører til, kalles [identitet|algoritme|sanksjon]. Den er [i endring|låst|medfødt] gjennom hele livet. # Særlig ungdomstiden er en tid for å prøve seg fram.
2 # Plattformer lever av [oppmerksomhet|strøm|porto]. Derfor vil de at du skal bli så [lenge|kort|sjelden] som mulig. # Flere minutter gir flere annonser.
34 # Når tradisjoner styrer mindre, øker [valgfriheten|kontrollen|fattigdommen]. Det kalles [individualisering|segregering|resosialisering], og kan også gi mer press. # Den som kan velge alt, kan også føle at alt er hans eget ansvar.`,
  M: `23 # Trykk på setningen som er skjult reklame. # Hei, alle sammen, i dag har jeg hatt en fin dag.|Jeg var på tur med søsteren min.|*Den eneste sekken jeg stoler på, finner du i lenken under.|Hva har dere gjort? # Tjener profilen på lenken, skal det stå tydelig at det er reklame.
45 # Trykk på de to setningene som gjør sammenligning til press. # Jeg liker å se på bilder fra ferier.|*Alle andre på min alder har funnet ut hva de vil bli.|Jeg har meldt meg på et kurs i keramikk.|*Hvis jeg ikke får det til nå, er det min egen skyld.|I helgen skal jeg besøke en fetter. # «Alle andre» er sjelden sant, og nederlag har som regel mer enn én årsak.`,
  S: [
    { g: "123", sp: "Hører dette mest til personlig eller sosial identitet?", sp1: "Personlig eller sosial identitet?", k: ["Personlig", "Sosial"], hint: "Beskriver det en egenskap ved personen eller en gruppe hun hører til?", t: `0 # Jeg er nysgjerrig # En egenskap
0 # Jeg er redd for edderkopper # Noe eget ved deg
0 # Jeg har et arr fra da jeg falt på sykkel # Din egen historie
0 # Jeg liker best å være oppe om natten # En egen vane
0 # Jeg har perfekt gehør # En egen evne
1 # Jeg er supporter av det lokale laget # Tilhørighet til en gruppe
1 # Jeg er speider # Medlem av en gruppe
1 # Jeg er samisk # Tilhørighet til et folk
1 # Jeg går på bygg- og anleggsteknikk # Tilhørighet til et miljø
1 # Jeg er fra Finnmark # Tilhørighet til et sted
1 # Jeg er katolikk # Tilhørighet til et trossamfunn` },
    { g: "345", sp: "Er tiltaket rettet mot den enkelte eller mot rammene rundt?", sp1: "Den enkelte eller rammene?", k: ["Den enkelte", "Rammene"], hint: "Hvem må endre seg for at tiltaket skal virke?", t: `0 # Et kurs i å håndtere stress # Den enkelte lærer noe nytt
0 # Å slå av varslene på telefonen # Eget valg
0 # Å skrive dagbok om det som er vanskelig # Egen innsats
0 # Å følge andre profiler enn før # Eget valg
0 # Å snakke med helsesykepleier # Hjelp til den enkelte
1 # Forbud mot kjøpepress rettet mot barn # Endrer reglene for alle
1 # Åpne ungdomshus i alle bydeler # Endrer tilbudet
1 # Færre prøver samme uke # Endrer skoledagen
1 # Krav om at plattformer viser hvorfor du ser noe # Endrer reglene for selskapene
1 # Billigere fritidstilbud # Senker terskelen for alle` }
  ],
  rask: `Velger hva du ser # algoritme # filter|subkultur|norm
Får betalt for å anbefale # influencer # algoritme|forsker|redaktør
Bare enige rundt deg # ekkokammer # subkultur|nettverk|reklame
Hvem er jeg? # identitet # algoritme|sanksjon|økonomi
Gruppene jeg hører til # sosial # personlig|kommersiell|digital
Egen stil og normer # subkultur # algoritme|ekkokammer|stat
Alarmtelefonen # 116 111 # 113|112|116 117
Mental Helse # 116 123 # 116 111|110|116 117
Klær som viser hvem # markør # filter|algoritme|sanksjon`
});

/* ============================== GRENSER ============================== */
FIG.fest = () => F.chat([["Emre", "Skal vi dra hjem til meg etterpå?"], ["Sanna", "Vet ikke helt."], ["Emre", "Kom igjen da, alle andre går."], ["Sanna", "Er litt sliten, tror jeg."]]);
FIG.fest2 = () => F.chat([["Emre", "Skal vi dra hjem til meg etterpå?"], ["Sanna", "Vet ikke helt."], ["Emre", "Null stress. Skal jeg følge deg til bussen i stedet?"], ["Sanna", "Ja, gjerne!"]]);
FIG.normtid = () => F.tidslinje([[1972, "Homofili avkriminalisert", "bla"], [1978, "Lov om likestilling", "lilla"], [1993, "Partnerskap for likekjønnede", "gronn"], [2009, "Felles ekteskapslov", "oransje"], [2016, "Eget valg av juridisk kjønn", "rosa"]]);
samf({
  id: "sf11s-grenser", navn: "Grenser, kropp og normer", ikon: "✋", om: "Hvem som bestemmer over kroppen, og hvordan normer for kjønn og seksualitet endrer seg.",
  forklar: () => [
    { t: "**Kroppen din er din.** Du bestemmer hvem som kommer nær, hva du deler, og når du vil stoppe. Det gjelder overfor venner, familie, kjæreste og fremmede. Og det gjelder like mye andre veien: Andres grenser er deres.", f: spalter([["Mine grenser", "gronn", ["Jeg kan si nei", "Jeg kan ombestemme meg", "Jeg trenger ikke forklare"]], ["Andres grenser", "bla", ["Jeg spør", "Jeg lytter og ser", "Jeg godtar svaret"]]]) },
    { t: "**Samtykke** er et frivillig ja. Det må gis av en som er i stand til det, og det gjelder bare akkurat nå og akkurat dette. «Vet ikke helt», stillhet og unnvikende svar er ikke et ja. Da er det den andres jobb å stoppe og spørre, slik Emre gjør her.", f: FIG.fest2() },
    { t: "**Normer** for kjønn, kropp og seksualitet varierer mellom kulturer og familier, og de endrer seg over tid. Det som var forbudt i Norge for to generasjoner siden, kan være en selvfølge i dag.", f: FIG.normtid() },
    { t: "Noen skiller mellom **biologisk kjønn** (kropp, kromosomer og hormoner), **kjønnsidentitet** (hvilket kjønn man opplever at man har) og **kjønnsuttrykk** (hvordan man viser det fram). **Seksuell orientering** er noe annet: hvem man blir tiltrukket av.", f: F.tabell([["Begrep", "Svarer på"], ["kjønnsidentitet", "Hvem er jeg?"], ["kjønnsuttrykk", "Hvordan viser jeg det?"], ["seksuell orientering", "Hvem blir jeg tiltrukket av?"]]) },
    { t: "Verdier kan stå mot hverandre. Religion, familie og jevnaldrende kan gi ulike svar på hva som er rett når det gjelder kjæreste, klær og sex. Du kan mene hva du vil om dine egne valg. Men ingen, heller ikke familien, kan tvinge deg til å ha en kjæreste, slå opp eller gifte deg." },
    { t: "**Blir en grense brutt, er det aldri skylden til den det gikk ut over.** Det spiller ingen rolle hva man hadde på seg, hadde drukket eller sagt tidligere. Snakk med en trygg voksen, helsesykepleier, Alarmtelefonen for barn og unge (116 111) eller Vold- og overgrepslinjen (116 006). Det er aldri for sent å fortelle det." }
  ],
  B: `1 # samtykke # et frivillig ja fra en som er i stand til å gi det # samtykket
1 # grense # det punktet der noe ikke lenger kjennes greit for en person # grensen|grenser
1 # kroppsspråk # det vi viser med holdning, blikk og bevegelser # kroppsspråket
2 # seksuell orientering # hvem en person blir tiltrukket av # orientering
2 # kjønnsidentitet # hvilket kjønn en person opplever å ha # kjønnsidentiteten
2 # kjønnsuttrykk # måten man viser kjønn på, for eksempel med klær og hår # kjønnsuttrykket
3 # kjønnsrolle # forventninger til hvordan man skal være ut fra kjønn # kjønnsroller|kjønnsrollen
3 # negativ sosial kontroll # press, overvåking og trusler som hindrer noen i å leve fritt # =
3 # heteronormativitet # at det å være heterofil tas for gitt som det normale # heteronorm
3 # skam # følelsen av å være feil eller mindre verdt # skammen
4 # kulturrelativisme # å mene at noe må vurderes ut fra kulturen det skjer i # kulturrelativismen
4 # autonomi # retten og evnen til å bestemme over seg selv # selvbestemmelse`,
  Q: `1 # Hva er samtykke? # Et frivillig ja til akkurat det som skjer # At den andre ikke protesterer høyt ~ Stillhet er ikke et ja.|At man har vært kjærester lenge|At man har sagt ja en gang tidligere # Samtykket gjelder her og nå, og kan trekkes tilbake når som helst.
1 # Hvem bestemmer over kroppen din? # Du selv # Den du er sammen med|Den som har betalt middagen|Foreldrene, helt til du flytter ut # Foreldre har ansvar for barn, men heller ikke de kan bestemme hvem som får ta på deg.
1 # Du har sagt ja, men ombestemmer deg. Hva gjelder? # Du har alltid lov til å stoppe # Du må gjennomføre det du har sagt ja til|Du må ha en god grunn for å stoppe|Du kan bare stoppe før det har begynt # Et ja kan alltid trekkes tilbake, uansett tidspunkt og grunn.
1 # Hva handler seksuell orientering om? # Hvem man blir tiltrukket av # Hvilke klær man liker å bruke|Hvilket kjønn man selv opplever å ha|Hvor mange kjærester man har hatt # Kjønnsidentitet og orientering er to forskjellige ting.
1 # En venn vil ikke klemme når dere møtes. Hva er best å gjøre? # Godta det og finne en annen hilsen # Klemme likevel, siden dere er venner|Spørre hele gjengen hva de synes om det|Slutte å hilse på vennen for godt # Folk har ulike grenser, og de kan endre seg fra dag til dag.
1 # Hva er en kjønnsrolle? # Forventninger til hvordan man skal være # En medfødt egenskap som alle har|En lov om arbeid for menn og kvinner|En figur man spiller i et teater # Forventningene varierer mellom tider, familier og land.
1 # Hvem kan du snakke med hvis en grense er brutt? # En trygg voksen eller helsesykepleier # Ingen, for det er en privat sak|Bare en venn som lover å ikke si noe|Den som brøt grensen, og ingen andre # Det er godt å fortelle det til en venn, men en voksen kan gi hjelp. Alarmtelefonen 116 111 er åpen hele døgnet.
2 # Se på samtalen. Hva viser svarene fra Sanna? # At hun ikke har sagt ja # At hun egentlig vil, men er sjenert ~ Det kan ingen vite uten et tydelig ja.|At hun er sint på Emre|At hun gjerne vil bli overtalt # Unnvikende svar er ofte en høflig måte å si nei på. # Finnes det et tydelig ja noe sted? # fest
2 # Hva er problemet med «Kom igjen da, alle andre går»? # Det er press # Det er en trussel om vold|Det er for uformelt|Det er en sanksjon fra staten # Når noen må overtales, er det ikke lenger et fritt valg. # # fest
2 # Hva gjør Emre bra i denne utgaven av samtalen? # Han godtar et usikkert svar # Han får Sanna til å ombestemme seg|Han venter med å spørre til senere på kvelden|Han forklarer henne hvorfor hun tar feil # Han tar bort presset og foreslår noe trygt. # Hvordan reagerer han på «Vet ikke helt»? # fest2
2 # Hva viser tidslinjen best? # At normer og lover kan endre seg over tid # At lover aldri blir endret når de er vedtatt|At alle i Norge har ment det samme siden 1972|At samme lover gjelder i alle land # Lovene har endret seg fordi folk har engasjert seg, og synet på hva som er normalt, har flyttet seg. # # normtid
2 # Hva er forskjellen på kjønnsidentitet og kjønnsuttrykk? # Identitet er hva man opplever, uttrykk er hva man viser # Identitet er medisinsk, uttrykk er politisk|Identitet gjelder voksne, uttrykk gjelder barn|Det er to ord for nøyaktig samme ting # Man kan uttrykke seg på mange måter uansett hvordan man opplever kjønnet sitt.
2 # Hva kan negativ sosial kontroll være? # Å bli overvåket og truet for å leve som familien vil # Å få beskjed om å være hjemme til klokken 23|Å bli spurt om hvordan det gikk på skolen|Å måtte rydde rommet før man går ut # Vanlige grenser i en familie er ikke det samme. Skillet går ved tvang, trusler og frykt.
2 # Noen sier: «Det var bare en spøk» etter en seksuell kommentar. Hva er riktig? # Virkningen teller, ikke bare hensikten # En spøk kan aldri bryte en grense|Den som reagerer, mangler humor|Kommentarer er lov så lenge ingen tar på noen # Også ord kan være seksuell trakassering når de er uønsket og krenkende.
2 # Hvorfor er det viktig å kunne si nei uten å forklare? # Grensen gjelder uansett grunn # Forklaringer er forbudt etter loven|Ingen forstår forklaringer likevel|Da slipper den andre å spørre senere # Den som krever en god nok grunn, gjør nei til en forhandling.
3 # Hvorfor er stillhet et dårlig tegn å tolke som et ja? # Noen fryser til når de er redde # Folk som er stille, kjeder seg alltid|Loven krever at alle svarer med hele setninger|Stillhet betyr at man ikke har hørt spørsmålet # Å stivne er en vanlig reaksjon på frykt. Derfor er det et tydelig ja man må se etter.
3 # Hvordan kan normer for «ekte mannfolk» skade menn? # De kan gjøre det vanskelig å be om hjelp # De gjør at menn får dårligere betalt enn kvinner|De hindrer menn i å stemme ved valg|De har ingen virkning på menn i dag # Forventninger om å tåle alt kan gjøre at vonde ting blir skjult. Å snakke om det er en styrke.
3 # To tvillinger får ulike regler: Han får være ute til midnatt, hun til klokken 21. Hva er dette et eksempel på? # Ulike normer ut fra kjønn # Ulik seksuell orientering|En formell norm fra kommunen|En naturlig forskjell alle er enige om # Foreldre kan være bekymret av gode grunner, men det er verdt å spørre om reglene er rettferdige.
3 # Hvorfor kan språk som «alle guttene her har vel dame» være ekskluderende? # Det tar for gitt at alle er heterofile # Det bruker et ord som er forbudt|Det inneholder en grammatisk feil|Det gjelder bare dem som er single # Slike vaner kalles gjerne heteronormative. «Kjæreste» rommer flere.
3 # Hva er mest presist om kultur og grenser? # Normer varierer, men retten til å bestemme over kroppen gjelder alle # Kultur gir rett til å bestemme over andres kropp|Alle i samme kultur har de samme grensene|Grenser finnes bare i vestlige land # Menneskerettighetene gjelder uansett kultur. Samtidig er det stor variasjon innenfor enhver kultur.
3 # En venn forteller at noen har gått over grensen. Hva er det viktigste du kan gjøre? # Tro på det og hjelpe videre til en voksen # Undersøke saken selv før du sier noe|Spørre hva vennen hadde på seg|Love å aldri si det til noen # Lytt, si at det ikke var vennens skyld, og foreslå å gå sammen til en trygg voksen.
3 # Hvorfor stilles det strengere krav til den som er eldre eller har ansvar? # Makt gjør det vanskeligere å si nei # Eldre mennesker glemmer reglene lettere|Unge har ikke egne grenser ennå|Loven gjelder bare for voksne over 25 # En trener, lærer eller sjef har makt over den andre. Da er ikke valget like fritt.
4 # Reklame viser ofte de samme kroppene. Hvordan kan det påvirke grensesetting? # Noen kan tro at egen kropp er mindre verdt respekt # Reklame bestemmer hva som er lovlig|Reklame gjør at alle får like kropper|Reklame har ingen sammenheng med normer # Selvfølelse henger sammen med hvor lett det er å stå for egne grenser. Alle kropper fortjener samme respekt.
4 # En ungdom vil ikke ha sex før ekteskapet av religiøse grunner. En annen har kjæreste og er åpen om det. Hva er mest i tråd med autonomi? # Begge bestemmer for seg selv # Den ene må overtale den andre til å skifte mening|Staten bør avgjøre hvem som har rett|Klassen bør stemme over hva som er normalt # Autonomi er å velge selv uten tvang, også når valgene er helt ulike.
4 # Hva er et godt argument for at skolen underviser om grenser, også når familier er uenige? # Barn har egne rettigheter til kunnskap # Skolen vet alltid best i spørsmål om verdier|Foreldre har ikke lov til å snakke om temaet|Undervisningen gjør at alle mener det samme # Barnekonvensjonen gir barn rett til informasjon og vern. Foreldre har også rett til å formidle sine verdier hjemme.
4 # Et argument mot å bruke uttrykket «å provosere fram» et overgrep er at det … # flytter ansvaret til den som ble utsatt # er for gammeldags til å bli forstått|ikke finnes i norske ordbøker|bare brukes i rettssaker # Ansvaret ligger alltid hos den som bryter grensen. Språket vårt kan gjøre det lettere eller vanskeligere å fortelle.
4 # Hvorfor kan nettbilder gjøre grensesetting vanskeligere enn før? # De kan spres videre uten at man rår over det # De forsvinner alltid etter et døgn|De er ulovlige å ta med telefon|De kan bare ses av den man sendte til # Den som deler videre, har ansvaret. Slettmeg.no og politiet kan hjelpe.
5 # Normene for hvem som kan gifte seg, ble endret i 2009. Hvilken rekkefølge er mest realistisk for slike endringer? # Grupper kjemper, holdninger skifter, loven endres # Loven endres, og først da får noen meninger|Alle skifter mening samme dag, og loven følger etter|Kongen bestemmer, og alle retter seg etter det # Ofte virker det også andre veien: En ny lov kan gjøre at flere venner seg til tanken.
5 # Noen sier: «Vi kan ikke kritisere tvangsekteskap, for det er deres kultur.» Hva er den beste innvendingen? # Tvang bryter med retten til å bestemme selv # Alle andre kulturer er dårligere enn vår|Kultur er noe som ikke finnes i virkeligheten|Bare norske familier kan bli kritisert # Man kan respektere mennesker og kultur og samtidig si at tvang er galt. Mange av de sterkeste kritikerne har selv bakgrunn fra slike miljøer.
5 # Hvorfor er det lite treffende å beskrive en hel kultur som «gammeldags» i synet på kjønn? # Det finnes store forskjeller innad # Alle kulturer har nøyaktig samme syn|Synet på kjønn endrer seg aldri|Det er bare tillatt å kritisere sin egen kultur # Alder, utdanning, bosted og personlighet betyr også mye. Enkeltpersoner bør møtes som enkeltpersoner.`,
  P: `1 # Du kan ombestemme deg når som helst. # Når du har sagt ja, må du stå ved det.
1 # Stillhet er ikke et ja. # Stillhet betyr ja.
1 # Kroppen din bestemmer du over selv. # En kjæreste har rett til å bestemme over kroppen din.
2 # Kjønnsidentitet og seksuell orientering er to ulike ting. # Kjønnsidentitet og seksuell orientering er det samme.
2 # Normer for kjønn endrer seg over tid. # Normer for kjønn har alltid vært like.
3 # Å stivne er en vanlig reaksjon på frykt. # Den som ikke protesterer, har sagt ja.
3 # Ansvaret ligger alltid hos den som bryter grensen. # Den som drikker alkohol, har selv ansvaret for det andre gjør.
4 # Innenfor samme kultur finnes ulike syn på kjønn. # Alle i en kultur har samme syn på kjønn.
5 # Man kan respektere en kultur og være kritisk til en praksis. # Å respektere en kultur betyr å godta alt som skjer i den.`,
  R: `12 # Du lurer på om noe er greit for den andre. Sett det i rekkefølge. # Stoppe opp|Spørre|Lytte og se på kroppsspråket|Godta svaret # Uten et tydelig ja går man ikke videre.
345 # Sett hendelsene i rekkefølge, den eldste først. # Homofili mellom menn blir lovlig|Likestillingsloven blir vedtatt|Registrert partnerskap blir mulig|Ekteskapsloven blir felles for alle par|Man kan selv endre juridisk kjønn # 1972, 1978, 1993, 2009 og 2016.`,
  A: `23 # Koble begrepet til det det svarer på. # kjønnsidentitet = Hvem opplever jeg at jeg er?|kjønnsuttrykk = Hvordan viser jeg det fram?|seksuell orientering = Hvem blir jeg tiltrukket av?|samtykke = Vil vi begge dette nå?|autonomi = Hvem bestemmer over meg?
45 # Koble situasjonen til den verdien som er truet. # Noen leser meldingene dine i smug = privatliv|Noen bestemmer hvem du får gifte deg med = selvbestemmelse|Noen ler av legningen din = likeverd|Noen presser deg til å drikke = frivillighet|Noen sprer rykter om deg = verdighet`,
  Y: `1 # Samtykke er et [frivillig|stille|gammelt] ja. Det kan [trekkes tilbake|arves|kjøpes] når som helst. # Det gjelder bare her og nå.
2 # Hvem man blir tiltrukket av, er [seksuell orientering|kjønnsidentitet|kjønnsuttrykk]. Hvilket kjønn man opplever å ha, er [kjønnsidentitet|seksuell orientering|kjønnsrolle]. # De to henger ikke nødvendigvis sammen.
34 # Forventninger til hvordan menn og kvinner skal være, kalles [kjønnsroller|legning|autonomi]. Trusler og overvåking for å styre noens liv er [negativ sosial kontroll|sosialisering|individualisering]. # Minoritetsrådgivere på skoler kan hjelpe den som opplever det.`,
  M: `23 # Trykk på setningen som viser et tydelig ja. # Jeg vet ikke, hva synes du?|Vi kan vel det, hvis du absolutt vil.|*Ja, det har jeg lyst til.|Kanskje senere. # Bare én av setningene viser eget ønske.
45 # Trykk på setningen som legger ansvaret på feil person. # Hun fortalte om det dagen etter.|*Hun burde ikke ha gått alene.|Helsesykepleier satte av en hel time.|Venninnen ble med henne dit. # Ansvaret ligger hos den som bryter grensen, uansett hvor noen går.`,
  S: [
    { g: "123", sp: "Er dette et tydelig ja eller ikke et ja?", k: ["Tydelig ja", "Ikke et ja"], hint: "Er du i tvil, er det ikke et ja.", t: `0 # «Ja, det har jeg lyst til!» # Eget ønske, sagt rett ut
0 # «Gjerne, det høres fint ut» # Frivillig og tydelig
0 # Hun foreslår det selv og smiler # Eget initiativ
0 # «Ja. Jeg sier fra hvis jeg vil stoppe» # Tydelig, og med åpning for å stoppe
1 # «Kanskje» # Usikkerhet er ikke et ja
1 # Stillhet # Kan være frykt eller ubehag
1 # «Greit da, hvis du slutter å mase» # Sagt under press
1 # Personen sover # Kan ikke samtykke
1 # Han snur seg bort # Kroppen sier nei
1 # «Du sa jo ja i forrige uke» # Et gammelt ja gjelder ikke nå
1 # Et nervøst smil uten svar # Må spørre først` },
    { g: "345", sp: "Er dette vanlig grensesetting i en familie eller negativ sosial kontroll?", sp1: "Vanlig grense eller negativ sosial kontroll?", k: ["Vanlig grense", "Negativ sosial kontroll"], hint: "Er det omsorg som kan diskuteres, eller tvang og frykt?", t: `0 # En 16-åring må si hvor hun skal, før hun går ut # Omsorg og trygghet
0 # Foreldrene vil møte kjæresten # Vanlig interesse
0 # Leksene skal gjøres før spillingen begynner # En vanlig regel hjemme
0 # Familien spiser middag sammen på søndager # En tradisjon
0 # Far sier at han er uenig i et valg, men respekterer det # Uenighet uten tvang
1 # En slektning følger etter og rapporterer hvem hun snakker med # Overvåking
1 # Han blir truet med å bli sendt ut av landet hvis han ikke slår opp # Trussel
1 # Hun får ikke velge utdanning og får vite at familien ellers bryter med henne # Trussel om utstøting
1 # Telefonen blir gjennomsøkt hver kveld for å finne spor av en kjæreste # Overvåking av privatlivet
1 # Ingen spør ham før bryllupsdatoen er bestemt # Han får ikke velge selv` }
  ]
});

/* ============================== LOV: SAMTYKKE, SEKSUALITET, RETTIGHETER ============================== */
FIG.lovtekst = () => F.kilde("Med bot eller fengsel inntil 1 år straffes den som uberettiget gjør tilgjengelig for en annen bilde, film eller lydopptak av krenkende eller åpenbart privat karakter.", { slag: "lov", tittel: "Straffeloven § 267 a", hvem: "gjengitt i forkortet form", naar: "gjelder fra 2021" });
FIG.alder = () => F.tabell([["Alder", "I Norge"], ["15 år", "kan straffes"], ["16 år", "seksuell lavalder"], ["16 år", "bestemmer over egen helsehjelp"], ["18 år", "myndig"]]);
FIG.gruppechat = () => F.chat([["Theo", "Har fått noe av en jente i parallellklassen. Skal jeg legge det ut her?"], ["Ali", "Har hun sagt at det er greit?"], ["Theo", "Nei, men det er jo hun som sendte det."], ["Ali", "Slett det. Det er ulovlig å dele."]]);
samf({
  id: "sf11s-lov", navn: "Loven om kropp og seksualitet", ikon: "📜", om: "Samtykke, seksuell lavalder, deling av bilder og vern mot trakassering.",
  forklar: () => [
    { t: "Noen normer er så viktige at de er blitt **lov**. Loven skal verne kroppen, privatlivet og friheten til å velge. Her får du hovedreglene slik de var i 2026. Lover kan endres, så sjekk Lovdata eller ung.no.", f: F.flyt(["Verdi: Alle bestemmer over egen kropp", "Norm: Vi spør og respekterer svaret", "Lov: Sex uten samtykke er straffbart"], { farger: ["rosa", "bla", "rod"] }) },
    { t: "**Samtykkeloven:** Fra 1. juli 2025 er det voldtekt å ha seksuell omgang med noen som verken i ord eller handling har samtykket. Strengest er straffen når det er brukt vold eller trusler, når den andre har sagt nei, eller når den andre ikke er i stand til å motsette seg handlingen, for eksempel på grunn av søvn eller rus.", f: F.kilde("… seksuell omgang med noen som verken i ord eller handling har samtykket til det …", { slag: "lov", tittel: "Straffeloven § 291", hvem: "utdrag", naar: "gjelder fra 1. juli 2025" }) },
    { t: "**Aldersgrenser:** Den seksuelle lavalderen er 16 år. Grensen verner barn og unge, og ansvaret ligger alltid hos den eldste eller den som er over grensen. Er to omtrent like i alder og utvikling, kan straffen falle bort.", f: FIG.alder() },
    { t: "**Bilder:** Det er straffbart å dele krenkende eller åpenbart private bilder uten lov, også når personen selv har sendt dem til deg. Er personen under 18 år, kan seksualiserte bilder i tillegg regnes som overgrepsmateriale. Det gjelder også å ha dem liggende.", f: FIG.gruppechat() },
    { t: "**Trakassering og diskriminering:** Seksuell trakassering er uønsket seksuell oppmerksomhet som er krenkende, skremmende eller plagsom. Skoler og arbeidsplasser har plikt til å forebygge det. Ingen skal diskrimineres på grunn av kjønn, seksuell orientering, kjønnsidentitet eller kjønnsuttrykk.", f: F.flyt(["Si fra til en voksen eller leder", "Skolen eller sjefen må undersøke og stoppe det", "Diskrimineringsnemnda kan behandle klager"], { farger: ["oransje", "bla", "gronn"] }) },
    { t: "**Er du utsatt for noe,** er det ikke din feil, og du trenger ikke vite hva det heter i loven for å få hjelp. Et overgrepsmottak gir gratis hjelp hele døgnet, og du bestemmer selv om du vil anmelde. Ring 116 006 (Vold- og overgrepslinjen), 116 111 (Alarmtelefonen for barn og unge) eller 02800 (politiet). Ved akutt fare: 112." }
  ],
  B: `1 # seksuell lavalder # alderen man må være for at sex skal være lovlig etter norsk rett # =
1 # myndig # å ha fylt 18 år og kunne inngå avtaler på egen hånd # myndighet
2 # voldtekt # seksuell omgang uten samtykke # =
2 # seksuell trakassering # uønsket seksuell oppmerksomhet som er krenkende eller plagsom # =
2 # anmeldelse # å melde en mulig straffbar handling til politiet # anmelde|anmeldelsen
2 # taushetsplikt # plikt til ikke å fortelle videre det man får vite i jobben # taushetsplikten
3 # kriminell lavalder # alderen man må ha fylt for å kunne bli straffet # =
3 # overgrepsmateriale # bilder og film som viser barn på en seksualisert måte # =
3 # avvergingsplikt # plikt til å prøve å hindre visse alvorlige lovbrudd # avvergeplikt|avvergeplikten|avvergingsplikten
4 # rettssikkerhet # vern mot overgrep fra staten og krav på rettferdig behandling # rettssikkerheten
4 # konverteringsterapi # metoder som skal få noen til å endre orientering eller kjønnsidentitet # =`,
  Q: `1 # Hva er den seksuelle lavalderen i Norge? # 16 år # 14 år|15 år ~ 15 år er den kriminelle lavalderen.|18 år ~ 18 år er myndighetsalderen. # Grensen skal verne barn og unge mot press og utnytting.
1 # Hva sier loven om sex uten samtykke? # Det er straffbart # Det er lov når man er kjærester|Det er lov når den andre er stille|Det er bare straffbart hvis noen blir skadet # Siden 1. juli 2025 står det uttrykkelig i straffeloven at manglende samtykke er nok.
1 # Du får tilsendt et privat bilde av en i klassen. Hva er riktig? # Slett det, og ikke del det # Vis det bare til de nærmeste vennene|Legg det ut, men uten å skrive navnet|Behold det som bevis i flere år # Det er straffbart å dele. Si fra til en voksen, så personen kan få hjelp.
1 # Når er man myndig i Norge? # Når man fyller 18 år # Når man fyller 15 år|Når man fyller 16 år|Når man flytter hjemmefra # Fra 18 år kan man blant annet inngå avtaler og ta opp lån på egen hånd.
1 # Hvor kan du ringe gratis hele døgnet om overgrep og vold? # 116 006 # 110|113|180 # Vold- og overgrepslinjen er for alle som er utsatt, og for dem som er bekymret for andre.
1 # Hvem har ansvaret når en grense brytes? # Den som bryter grensen # Den som ble utsatt for det|Begge to like mye|Den som arrangerte festen # Verken klær, rus eller tidligere avtaler flytter ansvaret.
1 # Hva er et overgrepsmottak? # Et sted med helsehjelp etter overgrep # En avdeling på politistasjonen som tar avhør|Et fengsel for folk som er dømt for overgrep|En nettside med lover og rettsavgjørelser # Hjelpen er gratis, og man trenger ikke ha anmeldt noe for å komme dit.
2 # Hvem har rett i gruppechatten, etter loven? # Ali # Theo|Begge to|Ingen av dem # Selv om bildet ble sendt frivillig til én person, er det ikke lov å dele det videre. # Hva har personen på bildet sagt ja til? # gruppechat
2 # Hvilket argument i chatten holder ikke? # At hun selv sendte bildet # At hun ikke har sagt at det er greit|At det er ulovlig å dele det|At bildet bør slettes # Å sende noe til én er ikke å si ja til at alle får se det. # # gruppechat
2 # Hva verner denne lovparagrafen særlig? # Privatlivet # Ytringsfriheten|Eiendomsretten|Åndsverk # Paragrafen gjelder bilder, film og lyd av «krenkende eller åpenbart privat karakter». # # lovtekst
2 # Gjelder paragrafen om deling også lydopptak? # Ja # Nei, bare bilder og film|Nei, bare det som er lagt ut på nettet|Ja, men bare for voksne over 25 år # Lydopptak er nevnt i teksten sammen med bilde og film. # Les oppramsingen i paragrafen. # lovtekst
2 # Hvilken aldersgrense er lavest? # Den kriminelle lavalderen # Den seksuelle lavalderen|Myndighetsalderen|Stemmerettsalderen ved stortingsvalg # Den er 15 år. Fra da av kan man straffes for lovbrudd. # # alder
2 # Fra hvilken alder bestemmer du som hovedregel selv over helsehjelpen din? # 16 år # 12 år|15 år|18 år # Helsepersonell har taushetsplikt, også overfor foreldre, når du er over 16 år, med noen få unntak. # # alder
2 # Hva er seksuell trakassering? # Uønsket seksuell oppmerksomhet som krenker eller plager # All form for flørting på skolen|Bare fysisk berøring uten lov|Å spørre noen om de vil bli med på kino # Det kan være ord, bilder, blikk eller berøring. At det er uønsket, er sentralt.
2 # Hvem skal sørge for at en skole forebygger trakassering? # Skolens ledelse # Elevene alene|Politiet i kommunen|Foreldrene til den som er utsatt # Likestillings- og diskrimineringsloven gir skoler og arbeidsgivere plikt til å forebygge og stoppe trakassering.
3 # Loven sier «verken i ord eller handling har samtykket». Hva betyr det for den som tar initiativ? # Man må ha fått et ja, sagt eller vist # Man må ha en skriftlig avtale med underskrift ~ Loven krever ikke noe skriftlig.|Man kan gå videre til den andre sier nei|Man må spørre om lov hos politiet # Et ja kan vises på flere måter, men det må være der.
3 # Hvorfor kan ikke en som sover, samtykke? # Hen kan ikke ta et valg # Loven gjelder ikke når noen sover|Hen har samtykket da hen la seg|Hen kan si nei når hen våkner # Den som sover, er sterkt beruset eller bevisstløs, kan verken gi eller trekke tilbake et ja. Å utnytte det er særlig alvorlig.
3 # To på 15 og 16 år er kjærester. Hvorfor kan straffen falle bort selv om en er under lavalderen? # De er omtrent like i alder og utvikling # Loven gjelder ikke for kjærester|Begge er for unge til å kjenne loven|Lavalderen er bare en anbefaling # Loven skal først og fremst hindre utnytting av yngre. Frivillighet er likevel alltid et krav.
3 # Hvorfor er straffen strengere når bildene viser en som er under 18 år? # Barn har et særskilt vern # Unge har dårligere kameraer|Barn eier ikke egne bilder før de er myndige|Bare voksne kan bli krenket av deling # Seksualiserte bilder av personer under 18 år regnes som overgrepsmateriale, også når de er tatt av personen selv. Den avbildede er den som skal vernes.
3 # Hvorfor finnes det avvergingsplikt i norsk lov? # Alvorlige lovbrudd skal hindres når det er mulig # Alle skal få vite om hverandres privatliv|Politiet skal slippe å arbeide|Vitner skal straffes hardere enn gjerningspersonen # Plikten gjelder alle, og går foran taushetsplikten ved visse svært alvorlige handlinger, som overgrep og vold i nære relasjoner.
3 # En kunde tar uønsket på en ung ansatt i en kafé. Hva har arbeidsgiveren plikt til? # Å forebygge og stoppe det # Å be den ansatte om å tåle mer|Å bytte ut den ansatte med en annen|Å vente til det har skjedd flere ganger # Arbeidsmiljøet skal være trygt, også når det er kunder som trakasserer.
3 # Hvorfor er konverteringsterapi forbudt i Norge? # Det kan skade og er et inngrep i selvbestemmelsen # Det er for dyrt for den enkelte å betale for|Det er bare lov på sykehus med spesialister|Det finnes ingen steder i verden lenger # Forbudet kom i 2024. Å snakke åpent om tro, tvil og identitet er fortsatt lov.
4 # Før 2025 måtte voldtekt som hovedregel knyttes til vold, trusler eller at den utsatte ikke kunne motsette seg. Hva endret den nye loven? # Manglende samtykke ble nok i seg selv # Kravet til bevis falt helt bort ~ Påtalemyndigheten må fortsatt bevise hva som skjedde.|Straffen ble den samme for alle lovbrudd|Loven gjelder nå bare for unge under 18 # Oppmerksomheten flyttes fra «gjorde hun motstand?» til «fantes det et ja?».
4 # Hvilken innvending mot samtykkeloven kom fra kritikere før den ble vedtatt? # Den kan være vanskelig å bevise # Den gjør alle forhold ulovlige|Den tar bort retten til å gifte seg|Den gjelder bare utenlandske borgere # Tilhengerne svarte at loven tydeliggjør normen, og at bevis alltid har vært vanskelig i slike saker. Begge argumentene er en del av debatten.
4 # «Uskyldig til det motsatte er bevist» gjelder også i saker om overgrep. Hvorfor? # Alle har krav på en rettferdig rettssak # Overgrep er mindre alvorlig enn andre lovbrudd|Den som anmelder, regnes som upålitelig|Dommere liker ikke å dømme noen # Prinsippet er en menneskerettighet. At noen blir frifunnet, betyr ikke at den som anmeldte, har løyet.
4 # Hvorfor kan lover påvirke normer? # De viser hva samfunnet mener er galt # De endrer hva folk tenker samme dag de vedtas|De gjør at ingen lenger er uenige|De blir lest av alle innbyggerne hvert år # Lover kan ha en holdningsskapende virkning, særlig når de følges av opplysning og undervisning.
4 # En gutt på 17 blir presset til å sende bilder av seg selv mot trusler om deling. Hva er det beste rådet? # Ikke betal, ta vare på bevis og kontakt politiet # Send flere bilder, så gir de seg til slutt|Slett alt og ikke fortell det til noen|Betal én gang, og håp at det tar slutt # Dette er utpressing, og den som truer, begår lovbruddet. Mange er blitt utsatt, og det finnes god hjelp.
5 # En avis vil trykke navnet på en ung mann som er anmeldt for overgrep, men ikke dømt. Hvilke hensyn må veies? # Offentlighetens behov mot vern av den som er uskyldig til dømt # Avisens opplag mot prisen på papiret|Hva leserne synes om utseendet hans|Bare hensynet til dem som abonnerer på avisen # Pressen har egne etiske regler (Vær varsom-plakaten). Også den som har anmeldt, kan bli belastet av omtale.
5 # Et land har forbud mot homofili i loven, men få blir straffet. Hvorfor kan loven likevel være alvorlig? # Den gjør folk redde og rettsløse # Lover uten straff har ingen virkning|Den gjelder bare for turister i landet|Den gjør at flere tør å være åpne # Den som kan bli straffet for den man er, kan heller ikke trygt be politiet om hjelp.
5 # Hvilken påstand om lov og moral er mest presis? # Noe kan være lovlig og likevel galt mot noen # Alt som er lovlig, er også snilt|Alt som er umoralsk, er forbudt|Lov og moral har ingenting med hverandre å gjøre # Å være utro er for eksempel lovlig, men kan bryte et løfte. Loven setter minstekrav, ikke idealer.`,
  P: `1 # Seksuell lavalder i Norge er 16 år. # Seksuell lavalder i Norge er 14 år.
1 # Det er ulovlig å dele private bilder av andre uten lov. # Den som har fått et bilde, kan fritt dele det videre.
2 # Man kan få hjelp på et overgrepsmottak uten å anmelde. # Man må anmelde før man får hjelp på et overgrepsmottak.
2 # Seksuell trakassering kan være ord. # Seksuell trakassering er bare fysisk.
2 # Kriminell lavalder er 15 år. # Kriminell lavalder er 18 år.
3 # Den som sover, kan ikke samtykke. # Den som sover, har samtykket hvis de er kjærester.
3 # Skoler har plikt til å forebygge trakassering. # Trakassering på skolen er elevenes eget ansvar.
4 # En frifinnelse betyr ikke at anmelderen har løyet. # En frifinnelse beviser at anmeldelsen var falsk.
5 # Noe kan være lovlig og likevel galt. # Alt som er lovlig, er også moralsk riktig.`,
  R: `123 # Sett aldersgrensene i rekkefølge, den laveste først. # Du kan bli straffet for lovbrudd|Du når den seksuelle lavalderen|Du blir myndig # 15, 16 og 18 år.
45 # Slik går en straffesak vanligvis fram. Sett det i rekkefølge. # Politiet får vite om saken|Politiet etterforsker|Påtalemyndigheten avgjør om det blir tiltale|Saken blir behandlet i tingretten|Dommen kan ankes # Den utsatte har i alvorlige saker krav på en egen advokat, en bistandsadvokat, som staten betaler.`,
  A: `23 # Koble situasjonen til hjelpen som passer best. # Akutt fare = politiet på 112|Bekymret for noe hjemme = Alarmtelefonen 116 111|Trenger helsehjelp etter overgrep = overgrepsmottak|Et bilde er på avveie = Slettmeg.no|Diskriminert på jobben = Diskrimineringsnemnda
45 # Koble loven til det den særlig verner. # paragrafen om voldtekt = seksuell selvbestemmelse|paragrafen om deling av bilder = privatlivet|likestillings- og diskrimineringsloven = likeverd|forbudet mot tvangsekteskap = friheten til å velge partner|reglene om taushetsplikt = tilliten til hjelpere`,
  Y: `1 # Den seksuelle lavalderen er [16|14|18] år. Man blir myndig når man er [18|16|15] år. # Aldersgrensene verner unge mennesker.
2 # Det er [straffbart|lovlig|valgfritt] å dele private bilder av andre. Det gjelder [også|ikke|aldri] når personen har sendt bildet selv. # Et ja til én mottaker er ikke et ja til alle.
34 # Loven krever at samtykket er vist i [ord eller handling|en skriftlig avtale|løpet av en uke]. Den som sover, kan [ikke|alltid|som regel] samtykke. # Samtykkeloven gjelder fra 1. juli 2025.`,
  M: `23 # Trykk på det rådet som er galt. # Ta vare på meldingene som bevis.|Fortell det til en voksen du stoler på.|*Del bildet videre, så alle ser hvor ille det er.|Kontakt politiet eller Slettmeg.no. # Å dele et krenkende bilde videre er straffbart, også når hensikten er god.
45 # Trykk på setningen som viser et viktig rettsprinsipp. # Saken fikk mye omtale i avisene.|*Tvil om bevisene skal komme den tiltalte til gode.|Mange hadde sterke meninger om utfallet.|Rettssaken varte i fire dager. # Prinsippet verner alle mot å bli dømt uten godt nok grunnlag.`,
  S: [
    { g: "12345", sp: "Er dette straffbart i Norge, eller er det lov?", sp1: "Straffbart eller lov?", k: ["Straffbart", "Lov"], hint: "Er noens frihet, kropp eller privatliv krenket?", t: `0 # Å dele et nakenbilde av en annen uten lov # Straffeloven § 267 a
0 # Å true noen til å sende bilder # Trusler og tvang er straffbart
0 # Å tvinge noen til å gifte seg # Straffeloven § 253
0 # Å ha sex med noen som sover # Uten samtykke
0 # Å filme noen i smug i garderoben # Krenker privatlivet
0 # Å nekte noen å kjøpe en billett fordi de er homofile # Diskriminering, straffeloven § 186
1 # Å si nei til en klem fra en slektning # Du bestemmer over egen kropp
1 # Å være kjæreste med en av samme kjønn # En selvfølgelig rett
1 # Å slå opp selv om familien er imot det # Du bestemmer selv
1 # Å snakke med helsesykepleier om prevensjon # Helsesykepleieren har taushetsplikt
1 # Å vente med sex til man er gift # Et eget valg
1 # Å ombestemme seg midt i en date # Et ja kan trekkes tilbake` }
  ]
});

/* ============================== PRIVATØKONOMI ============================== */
FIG.lonnslipp = () => F.tabell([["Lønnsslipp", "Beløp"], ["Bruttolønn, 40 timer à 190 kr", "7 600 kr"], ["Skattetrekk", "760 kr"], ["Nettolønn (utbetalt)", "6 840 kr"], ["Opptjente feriepenger", "775 kr"]]);
FIG.budsjett = () => F.tabell([["Per måned", "Budsjett", "Regnskap"], ["Inntekt", "9 500 kr", "9 500 kr"], ["Hybel", "5 000 kr", "5 000 kr"], ["Mat", "2 500 kr", "2 900 kr"], ["Klær og moro", "1 200 kr", "2 100 kr"], ["Sparing", "800 kr", "?"]]);
FIG.renter = () => F.utvikling([[0, 10], [5, 12.8], [10, 16.3], [15, 20.8], [20, 26.5], [25, 33.9], [30, 43.2]], { enhet: "tusen kr, 5 % rente", farge: "gronn" });
FIG.rente = () => F.utvikling(null, { serier: [["", [[2019, 2.2], [2020, 1.3], [2021, 3.5], [2022, 5.8], [2023, 5.5], [2024, 3.1], [2025, 3.1]], "oransje"], ["", [[2019, 1.15], [2020, .36], [2021, .08], [2022, 1.33], [2023, 3.54], [2024, 4.5], [2025, 4.29]], "bla"]], enhet: "prosent, snitt for året" }).replace(/<\/svg>$/, F.tx(152, 70, "Prisvekst", { s: 14, f: "oransje", a: "end" }) + F.tx(228, 150, "Styringsrente", { s: 14, f: "bla", a: "start" }) + "</svg>");   // SSB (KPI) og Norges Bank
FIG.tilbud = () => F.tabell([["Lån", "Nominell", "Gebyr", "Effektiv"], ["A", "9 %", "1 200 kr", "34 %"], ["B", "14 %", "0 kr", "15 %"], ["C", "«0 %»", "2 000 kr", "41 %"]]);
FIG.purring = () => F.flyt(["Regningen forfaller", "Purring med ny frist", "Inkassoselskap krever inn, og gebyrene vokser", "Forliksråd og namsmann", "Betalingsanmerkning"], { farger: ["bla", "gul", "oransje", "rod", "brun"] });
samf({
  id: "sf11s-privatokonomi", navn: "Personlig økonomi", ikon: "💳", om: "Lønn, skatt, budsjett, renter, lån og sparing.",
  forklar: () => [
    { t: "**Personlig økonomi** handler om forholdet mellom det du tjener, det du bruker og det du eier og skylder. Et **budsjett** er en plan for framtiden. Et **regnskap** viser hva som faktisk skjedde. Sammenlign de to, så ser du hvor pengene tok veien.", f: spalter([["Budsjett", "bla", ["Før måneden", "Hva planlegger jeg?"]], ["Regnskap", "gronn", ["Etter måneden", "Hva skjedde?"]]]) },
    { t: "**Bruttolønn** er lønnen før skatt. **Nettolønn** er det du får utbetalt. Tjener du lite, holder det med **frikort**: I 2026 kan du tjene opptil 100 000 kr i året uten å betale skatt. Tjener du mer, må du ha skattekort.", f: FIG.lonnslipp() },
    { t: "**Rente** er prisen på penger. Du får rente når du sparer, og betaler når du låner. **Rentes rente** betyr at også rentene gir renter. Derfor lønner det seg å begynne tidlig. Grafen viser 10 000 kr som står i ro i 30 år.", f: FIG.renter() },
    { t: "**Hvorfor endrer renten seg?** Norges Bank setter **styringsrenten**. Det er renten bankene får på penger de har stående der. Banken skal sørge for at prisene stiger med nær 2 prosent i året. Stiger de raskere, settes renten gjerne opp: Lån blir dyrere, folk kjøper mindre, og prisene stiger saktere. I dårlige tider kan renten settes ned, så det blir billigere å låne og bygge.", f: FIG.rente() },
    { t: "**Lån:** Nominell rente er bare selve renten. **Effektiv rente** tar med gebyrene også, og er tallet du skal sammenligne. Tabellen viser tre tilbud på å låne 10 000 kr i ett år. Små lån over kort tid får ofte svært høy effektiv rente. Du må være 18 år for å ta opp lån på egen hånd.", f: FIG.tilbud() },
    { t: "**Betaler du ikke i tide,** blir regningen dyrere for hvert steg. En **betalingsanmerkning** kan gjøre det vanskelig å få mobilabonnement, leilighet eller lån. Ring den du skylder penger så tidlig som mulig. NAV gir gratis økonomisk rådgivning.", f: FIG.purring() },
    { t: "**Spare til hva, og hvor lenge?** Penger du trenger snart, bør stå på konto. Har du mange år, kan **aksjefond** gi mer, men verdien svinger. **BSU** er sparing til bolig for dem under 34 år, med skattefradrag på 10 prosent av beløpet (2026). **Pass på:** Høy mulig gevinst betyr alltid høyere risiko. Den som lover noe annet, prøver å lure deg." }
  ],
  B: `1 # budsjett # en plan for inntekter og utgifter framover # budsjettet
1 # regnskap # en oversikt over inntekter og utgifter som har vært # regnskapet
1 # rente # prisen på å låne penger # renter|renten
1 # gjeld # penger man skylder andre # gjelden
2 # bruttolønn # lønnen før skatten er trukket fra # brutto
2 # nettolønn # lønnen etter at skatten er trukket fra # netto
2 # avdrag # den delen av betalingen som gjør lånet mindre # avdraget
2 # depositum # penger en leietaker setter på en egen konto som sikkerhet # depositumet
2 # inkasso # innkreving av penger noen ikke har betalt i tide # =
3 # effektiv rente # renten når alle gebyrer og kostnader er regnet med # =
3 # rentes rente # renter av renter som er lagt til tidligere # rentesrente
3 # betalingsanmerkning # et registrert tegn på at noen ikke har betalt det de skylder # betalingsanmerkninger
3 # aksjefond # en samling av aksjer i mange selskaper som mange eier sammen # fond
4 # egenkapital # penger man selv bidrar med når man kjøper noe med lån # egenkapitalen
4 # inflasjon # at prisene generelt stiger, så pengene blir mindre verdt # prisstigning|inflasjonen
3 # styringsrenten # renten bankene får på pengene de har i Norges Bank # styringsrente|styringsrenta
4 # reallønn # hva lønnen er verdt når prisstigningen er regnet med # reallønnen
4 # diversifisering # å spre sparing på mange steder for å senke risikoen # risikospredning`,
  Q: `1 # Hva er et budsjett? # En plan for inntekter og utgifter # En liste over ting man har kjøpt|En regning som må betales innen fristen|En konto som gir ekstra høy rente # Regnskapet viser hva som skjedde, mens budsjettet er planen.
1 # Hva blir utbetalt til kontoen din? # Nettolønnen # Bruttolønnen ~ Bruttolønnen er før skatt.|Feriepengene hver måned|Skattetrekket # Netto er det som er igjen etter at skatten er trukket.
1 # Hva er rente når du låner penger? # Prisen du betaler for å låne # Beløpet du låner fra banken|Et gebyr du får tilbake til slutt|En premie fra banken for å være ny kunde # Når du sparer, er det omvendt: Da betaler banken deg.
1 # Hvor gammel må du være for å ta opp lån på egen hånd? # 18 år # 13 år|15 år|16 år # Under 18 år kan du ikke stifte gjeld på egen hånd.
1 # Hvilken utgift er fast hver måned? # Leien for hybelen # En gave til en venn|En ny jakke på salg|Middag på restaurant # Faste utgifter kommer hver måned og er vanskelige å kutte raskt.
1 # Hva bør du gjøre hvis du ikke klarer å betale en regning i tide? # Kontakte avsenderen før fristen # Vente og håpe at de glemmer det|Kaste regningen så fort som mulig|Låne av noen og ikke si hvorfor # Mange gir utsettelse eller deler opp regningen hvis du tar kontakt tidlig.
1 # Hva er frikort? # Skattekort som lar deg tjene et beløp skattefritt # Et bankkort uten årsgebyr|Et kort som gir gratis buss til elever|Et kort med lån uten renter # Grensen er 100 000 kr i 2026. Tjener du mer, må du bestille vanlig skattekort.
2 # Se på lønnsslippen. Hvor stor er skatteprosenten? # 10 % # 5 %|15 %|20 % # 760 er en tidel av 7 600. # Hvor stor del av bruttolønnen er skattetrekket? # lonnslipp
2 # Hva er forskjellen på «skattetrekk» og «nettolønn» i lønnsslippen? # Det ene går til skatt, det andre får du # Det ene er for ungdom, det andre for voksne|Begge deler betales ut til deg i juni|Det ene er for overtid, det andre for vanlig tid # Arbeidsgiveren sender skattetrekket til staten på dine vegne. # # lonnslipp
2 # Hvilken post avvek mest fra budsjettet? # Klær og moro # Mat|Hybel|Inntekt # Her ble det brukt 900 kr mer enn planlagt. For mat var avviket 400 kr. # Finn forskjellen mellom de to kolonnene. # budsjett
2 # Hvor mye var det igjen å spare denne måneden? # Ingenting, og hun manglet 500 kr # 800 kr, akkurat som hun hadde planlagt|300 kr mindre enn planlagt|1 300 kr # 5 000 + 2 900 + 2 100 er 10 000 kr, og inntekten var 9 500 kr. # Legg sammen det som ble brukt, og sammenlign med inntekten. # budsjett
2 # Hva er avdrag på et lån? # Det du betaler ned på selve lånet # Prisen du betaler for å låne ~ Det er renten.|Et gebyr for å betale for sent|Pengene du får utbetalt den første dagen # Avdraget gjør gjelden mindre, og da blir også rentene lavere.
2 # Hvor skal depositumet stå når du leier en hybel? # På en egen depositumskonto i ditt navn # På kontoen til den som leier ut|Hjemme hos deg, i kontanter|På kontoen til kommunen du bor i # Loven sier høyst seks måneders leie. Verken du eller utleieren kan ta ut pengene alene mens du bor der.
2 # Hvilken rente skal du sammenligne når du vurderer to lån? # Den effektive renten # Den nominelle renten ~ Der er ikke gebyrene med.|Renten for forrige år|Den renten som står med størst skrift # Den effektive renten tar med alle kostnader, også gebyrer.
2 # Hva kan en betalingsanmerkning føre til? # At du får nei til abonnement eller lån # At du mister retten til å stemme ved valg|At du ikke får lov til å jobbe|At banken sletter gjelden din # Selskaper sjekker om du pleier å betale. Anmerkningen skal slettes når kravet er betalt.
2 # Hvor kan man få gratis hjelp med gjeldsproblemer? # Hos NAV # Hos inkassoselskapet|Hos en strømleverandør|Hos skattekontoret i nabokommunen # NAV har økonomisk rådgivning, også på telefon. Hjelpen er gratis for alle.
3 # Tabellen viser tre tilbud på å låne 10 000 kr i ett år. Hvilket er billigst? # Tilbud B # Tilbud A|Tilbud C|De er like dyre # B har høyest nominell rente, men ingen gebyrer. Den effektive renten er lavest. # Hvilken kolonne tar med alle kostnadene? # tilbud
3 # Hvorfor er tilbud C dyrt selv om renten er «0 %»? # Gebyrene er den egentlige prisen # Null prosent er alltid mer enn ni prosent|Lånebeløpet er større enn i de andre tilbudene|Lånet må betales tilbake samme dag # 2 000 kr i gebyr for å låne 10 000 kr er en høy pris. Reklame framhever ofte det laveste tallet. # # tilbud
3 # Hvorfor blir grafen brattere og brattere? # Rentene gir selv renter # Renten øker for hvert år|Det settes inn nye penger hver måned|Prisene i samfunnet stiger # 5 prosent av 26 500 kr er mer enn 5 prosent av 10 000 kr. Derfor vokser beløpet raskere med tiden. # Hva regnes renten av etter ti år? # renter
3 # Omtrent hvor lang tid tok det å doble pengene i grafen? # Rundt 14 år # Rundt 5 år|Rundt 20 år ~ Da er beløpet over 26 000 kr.|Rundt 30 år # Beløpet passerer 20 000 kr litt før år 15. En huskeregel er å dele 72 på renten: 72 delt på 5 er omtrent 14. # Finn 20 på den loddrette aksen. # renter
3 # Lønnen din øker med 3 prosent, mens prisene øker med 5 prosent. Hva skjer med reallønnen? # Den går ned # Den går opp med 8 prosent|Den er akkurat den samme|Den går opp med 3 prosent # Du får flere kroner, men de rekker kortere. Det kalles nedgang i kjøpekraft.
3 # Hvorfor bør penger du trenger om tre måneder, ikke stå i aksjefond? # Verdien kan falle akkurat da # Aksjefond er forbudt for dem under 30 år|Pengene er alltid låst i ti år|Fond gir lavere avkastning enn sparekonto uansett # På kort sikt svinger aksjer mye. Med lang tid har man mulighet til å vente til verdien stiger igjen.
3 # En jobb gir 190 kr timen «svart». Hva mister du blant annet? # Rettigheter ved sykdom og skade # Muligheten til å bruke lønnen med en gang|Retten til å ta ferie i Norge|Muligheten til å gå på skole ved siden av # Svart arbeid er ulovlig. Du mister sykepenger, feriepenger og dokumentasjon, og fellesskapet mister skatteinntekter.
3 # Hvorfor får unge ofte dyrere bilforsikring? # De er oftere med i ulykker # De har dårligere biler enn voksne har|De er ikke myndige|Loven sier at unge skal betale dobbelt # Forsikringspremien bygger på risiko for gruppen. Det er omdiskutert om det er rettferdig for den enkelte.
2 # Hva skjer vanligvis med renten på boliglån når Norges Bank setter opp styringsrenten? # Den går også opp # Den går ned|Den blir fjernet|Den låses for alltid # De fleste boliglån har flytende rente, og bankene følger som regel etter Norges Bank.
3 # Hva gjorde Norges Bank da prisveksten ble høy i 2022 og 2023? # Satte renten kraftig opp # Satte renten ned mot null|Lot renten stå helt i ro|Sluttet å ha en rente # Styringsrenten gikk fra nær 0 prosent i 2021 til over 4 prosent ved slutten av 2023. Målet var å få prisveksten ned mot 2 prosent. # Sammenlign de to linjene fra 2021. # rente
3 # Hvorfor var styringsrenten så lav i 2020 og 2021? # Pandemien ga dårlige tider # Prisene steg for raskt|Bankene nektet å låne ut penger|Ingen ville kjøpe bolig # Lav rente skulle gjøre det billigere å låne og bruke penger, slik at færre mistet jobben. # Hva skjedde i samfunnet i 2020? # rente
4 # Styringsrenten steg mye fra 2022 til 2023, men prisveksten falt først tydelig i 2024. Hva er den beste forklaringen? # Det tar tid før en renteøkning virker # Renten har ingenting med prisene å gjøre|Tallene for 2023 må være feil|Norges Bank ønsket høyere priser # Folk og bedrifter endrer pengebruken gradvis. Også andre ting påvirker prisene, som strøm, kronekursen og priser i utlandet. # Hvor raskt endrer folk vanene sine når lånet blir dyrere? # rente
4 # Hvem kan ha fordel av at renten går opp? # Den som har store sparepenger og lite gjeld # Den som nettopp har kjøpt bolig med stort lån|Bedriften som skal låne til ny fabrikk|Studenten med flytende rente på studielånet # Den som sparer, får mer i rente, mens den som låner, må betale mer. Samme vedtak treffer altså folk ulikt.
4 # Styringsrenten settes opp. Hva er mest sannsynlig for en familie med stort boliglån? # De får mindre å bruke på annet # De får billigere lån enn før|Lånet deres blir slettet|De merker ingenting # Bankene følger gjerne etter Norges Bank. Høyere rente demper forbruket og dermed prisveksten.
4 # Hvorfor stiller banken krav om egenkapital ved boligkjøp? # Det gir en buffer hvis prisene faller # Banken ønsker at færre skal ha konto|Selgeren har krav på kontanter|Staten skal ha pengene i skatt # Hovedregelen er minst 10 prosent (2026). Uten egne penger kan man ende med større lån enn boligen er verdt.
4 # To venner tjener like mye. Den ene kan låne av foreldrene til egenkapital, den andre ikke. Hva viser det? # Formue i familien gir ulike muligheter # Lønn er det eneste som betyr noe i økonomien|Den ene har gjort en bedre jobb enn den andre|Banken bryter loven når den gir lån # Privat økonomi henger sammen med samfunnets fordeling. Valgene er egne, men startpunktet er ulikt.
4 # Hva er ulempen med å bare betale minstebeløpet på et kredittkort? # Gjelden varer lenge, og rentene hoper seg opp # Kortet slutter å virke etter en måned|Du får for mye penger til gode i banken|Du får en bot fra Skatteetaten # Rentene på kredittkort er ofte over 20 prosent. Da går det meste av minstebeløpet til renter.
4 # Hvorfor er det risikabelt å sette alle sparepengene i én aksje? # Alt avhenger av hvordan ett selskap går # Det er ulovlig å eie bare én aksje|Én aksje kan ikke selges igjen|Banken tar halvparten av pengene # Å spre pengene på mange selskaper kalles diversifisering. Da betyr det mindre om ett av dem går dårlig.
5 # «Investér 5 000 kr og få garantert 20 prosent hver måned!» Hva er det beste argumentet for at dette er svindel? # Så høy avkastning uten risiko finnes ikke # Beløpet er for lite til å bli investert|Avkastning blir alltid utbetalt én gang i året|Ordet «garantert» er forbudt å bruke i Norge # 20 prosent i måneden ville gjort 5 000 kr til over 44 000 kr på ett år. Ingen trygg investering gir det.
5 # Noen mener at skolen skal lære unge å styre økonomien. Andre mener at staten må regulere lån hardere. Hvordan henger det sammen? # Kunnskap og regler kan virke sammen # Bare ett av tiltakene kan være lovlig|Begge deler er umulig å gjennomføre|Kunnskap gjør at regler alltid er unødvendige # Kunnskap hjelper den enkelte, regler endrer rammene for alle. Hva man legger mest vekt på, er et politisk spørsmål.
5 # En kommune med mange unge får høyere arbeidsledighet. Hvilken virkning på privatøkonomien er mest sannsynlig? # Flere må bruke sparepenger eller be om støtte # Alle får høyere lønn enn før|Prisen på mat blir halvert over natten|Færre trenger økonomisk rådgivning # Samfunnsøkonomi og privatøkonomi henger sammen. Når inntekten faller, blir faste utgifter tyngre å bære.`,
  P: `1 # Et budsjett er en plan. # Et budsjett viser det som alt er brukt.
1 # Nettolønn er lønn etter skatt. # Nettolønn er lønn før skatt.
2 # Effektiv rente tar med gebyrer. # Nominell rente tar med alle gebyrer.
2 # Et depositum skal stå på egen konto. # Et depositum er utleierens penger fra første dag.
3 # Rentes rente gjør at sparing vokser raskere over tid. # Sparing vokser like mange kroner hvert år når renten er fast og ingenting tas ut.
3 # Aksjefond kan falle i verdi. # Aksjefond stiger alltid i verdi.
3 # Man kan be om å få utsettelse på en regning. # Man kan ikke gjøre noe når man ikke har råd til en regning.
3 # Høyere rente demper som regel prisveksten. # Høyere rente får som regel prisene til å stige raskere.
4 # Inflasjon gjør at samme beløp rekker kortere. # Inflasjon gjør at penger blir mer verdt.
4 # Reallønnen kan falle selv om lønnen stiger. # Når lønnen stiger, stiger alltid reallønnen.
5 # Høy mulig avkastning henger sammen med høy risiko. # Det finnes trygge investeringer med svært høy avkastning.`,
  R: `12 # Sett arbeidet med et budsjett i rekkefølge. # Finne ut hva du tjener|Trekke fra faste utgifter|Fordele resten på mat, moro og sparing|Sammenligne med regnskapet når måneden er over # Du må vite hva du har, før du kan fordele det.
345 # Hva skjer når en regning ikke blir betalt? Sett det i rekkefølge. # Regningen forfaller|Det kommer en purring med ny frist|Et inkassoselskap krever inn pengene|Saken går til forliksrådet|Namsmannen kan trekke av lønnen # Jo tidligere du tar kontakt, desto billigere blir det.
34 # Hva skjer når renten settes opp for å dempe prisveksten? Sett det i rekkefølge. # Norges Bank setter opp styringsrenten|Bankene setter opp renten på lån|Folk med lån får mindre å bruke|Butikkene selger mindre|Prisene stiger saktere # Virkningen kommer gradvis, og den kan også gi høyere ledighet.`,
  A: `23 # Koble målet til sparemåten som passer best. # ferie om fire måneder = vanlig sparekonto|første bolig om noen år = BSU|pensjon om førti år = aksjefond|ødelagt telefon i morgen = bufferkonto
45 # Koble ordet til det som skjer. # inflasjon = prisene stiger, og pengene rekker kortere|høyere styringsrente = lån blir dyrere|økt reallønn = lønnen vokser raskere enn prisene|deflasjon = prisene faller over tid|diversifisering = risikoen spres på flere steder`,
  Y: `1 # Lønnen før skatt kalles [bruttolønn|nettolønn|avdrag]. Det du får utbetalt, er [nettolønn|bruttolønn|rente]. # Differansen er skattetrekket.
2 # Når du betaler ned på et lån, betaler du både [renter|feriepenger|depositum] og [avdrag|skattetrekk|inntekt]. # Bare den siste delen gjør selve lånet mindre.
34 # Tilbud på lån bør sammenlignes etter [effektiv|nominell|historisk] rente. Den er høyere når det er mange [gebyrer|låntakere|banker]. # Se alltid på hva lånet koster totalt.
5 # Når prisene stiger mer enn lønnen, faller [reallønnen|bruttolønnen|skatten]. Da får folk lavere [kjøpekraft|risiko|inflasjon]. # Flere kroner er ikke det samme som mer å rutte med.`,
  M: `23 # Trykk på den utgiften som er lettest å kutte raskt. # Husleien er på 5 500 kr.|Strømmen kostet 400 kr.|*Tre strømmetjenester koster 420 kr til sammen.|Forsikringen koster 120 kr. # Abonnementer kan ofte sies opp på dagen. De andre utgiftene er nødvendige eller bundet.
45 # Trykk på de to varseltegnene i tilbudet. # Vi hjelper deg med sparing.|*Tilbudet gjelder bare i 20 minutter.|Ta gjerne kontakt på telefon.|*Gevinsten er garantert, helt uten risiko.|Vi har kontorer i tre byer. # Hastverk og garantier er vanlige kjennetegn på svindel.`,
  S: [
    { g: "123", sp: "Er dette en fast eller en variabel utgift?", sp1: "Fast eller variabel utgift?", k: ["Fast", "Variabel"], hint: "Er beløpet omtrent det samme hver måned, uansett hva du gjør?", t: `0 # Husleie # Avtalt beløp hver måned
0 # Mobilabonnement med fast pris # Samme pris hver måned
0 # Innboforsikring # Avtalt pris
0 # Månedskort på bussen # Samme pris hver måned
0 # Avgift for treningssenteret # Avtalt pris
1 # Klær # Du velger når og hvor mye
1 # Kafébesøk # Avhenger av hvor ofte du går
1 # Gaver # Varierer gjennom året
1 # Mat fra butikken # Nødvendig, men beløpet kan påvirkes
1 # Taxi hjem fra byen # Skjer av og til` },
    { g: "345", sp: "Gjør dette økonomien din tryggere eller mer sårbar?", sp1: "Tryggere eller mer sårbar?", k: ["Tryggere", "Mer sårbar"], hint: "Hva skjer hvis du mister inntekten i to måneder?", t: `0 # En bufferkonto med to månedslønner # Tåler uventede utgifter
0 # Å nedbetale det dyreste lånet først # Rentekostnaden synker
0 # Å spre sparingen på mange selskaper # Lavere risiko
0 # Å ha reiseforsikring på en lang tur # Dekker store, uventede utgifter
0 # Skriftlig avtale når du låner bort penger # Lettere å få dem tilbake
1 # Å kjøpe alt på delbetaling # Mange små krav blir mye til sammen
1 # Å låne til aksjekjøp # Du kan tape mer enn du eier
1 # Å kjøpe den dyreste boligen banken lar deg låne til # Ingen plass til renteøkning
1 # Å sette alt i én kryptovaluta # Svært høy risiko
1 # Å la være å åpne regninger # Gebyrene vokser` }
  ],
  X: [[[1, 2, 3], 1.6, (r, n) => {
    const t = r.hel(3, 12) * 5, s = r.av([170, 180, 190, 200, 210]), p = r.av([10, 15, 20]), b = t * s;
    if (n === 1) return { type: "tall", sp: `Du jobber ${t} timer og tjener ${s} kr i timen. Hvor stor er bruttolønnen?`, svar: b, enhet: "kr", hint: "Gang timene med timelønnen.", losning: `${t} · ${s} = ${tall(b)} kr.` };
    const tr = b * p / 100; return { type: "tall", sp: `Bruttolønnen er ${tall(b)} kr, og skattetrekket er ${p} %. Hvor stor er nettolønnen?`, svar: b - tr, enhet: "kr", hint: "Finn skattetrekket først.", losning: `Skattetrekket er ${tall(tr)} kr. ${tall(b)} − ${tall(tr)} = ${tall(b - tr)} kr.` };
  }], [[3, 4, 5], 1.6, (r, n) => {
    const k = r.av([10000, 20000, 30000, 50000]), p = r.av([2, 3, 4, 5]);
    if (n === 3) return { type: "tall", sp: `Du setter ${tall(k)} kr på en konto med ${p} % årlig rente. Hvor mye får du i rente det første året?`, svar: k * p / 100, enhet: "kr", hint: "Finn én prosent først.", losning: `Én prosent av ${tall(k)} kr er ${tall(k / 100)} kr. Gang med ${p}: ${tall(k * p / 100)} kr.` };
    const v = Math.round(k * (1 + p / 100) ** 2), a = k * p / 100; return { type: "tall", sp: `Du har ${tall(k)} kr på konto og får ${p} % rente i året. Ingenting tas ut. Hvor mye står på kontoen etter **to** år?`, svar: v, enhet: "kr", hint: "Andre året får du også renter av rentene fra det første året.", losning: `Etter ett år: ${tall(k + a)} kr. Andre året er renten ${p} % av det nye beløpet, altså ${tall(v - k - a)} kr. Til sammen ${tall(v)} kr.` };
  }], [[3, 4, 5], .8, (r, n) => {
    const l = r.av([1000000, 1500000, 2000000, 3000000]), o = r.av(n === 3 ? [1, 2] : [.5, 1, 1.5, 2]), p = r.av([3, 3.5, 4]); return { type: "tall", sp: `Du har et boliglån på ${tall(l)} kr. Renten går opp fra ${tall(p)} % til ${tall(p + o)} %. Hvor mye mer må du betale i rente på ett år? Se bort fra avdrag og skatt.`, svar: l * o / 100, enhet: "kr", hint: "Finn først hvor mange prosentpoeng renten øker med.", losning: `Renten øker med ${tall(o)} prosentpoeng. Én prosent av ${tall(l)} kr er ${tall(l / 100)} kr. Gang med ${tall(o)}: ${tall(l * o / 100)} kr.` };
  }], [[4, 5], 1.2, (r, n) => {
    if (r.sjanse(.5)) { const s = r.av([10000, 15000, 20000, 25000, 27500]); return { type: "tall", sp: `Du sparer ${tall(s)} kr i BSU i 2026 og får 10 % av beløpet i skattefradrag. Hvor mye mindre betaler du i skatt?`, svar: s / 10, enhet: "kr", hint: "Ti prosent er en tidel.", losning: `${tall(s)} : 10 = ${tall(s / 10)} kr. Fradraget forutsetter at du betaler minst så mye i skatt, og at du ikke eier bolig.` }; }
    const pris = r.av([1200, 2400, 3600, 6000]), mnd = r.av([6, 12, 24]), geb = r.av([35, 45, 49]), sum = pris + mnd * geb; return { type: "tall", sp: `En vare til ${tall(pris)} kr kan deles opp i ${mnd} måneder. Hver måned kommer det et gebyr på ${geb} kr. Hvor mye betaler du til sammen?`, svar: sum, enhet: "kr", hint: "Regn ut gebyrene for alle månedene først.", losning: `Gebyrer: ${mnd} · ${geb} = ${tall(mnd * geb)} kr. ${tall(pris)} + ${tall(mnd * geb)} = ${tall(sum)} kr.` };
  }]],
  rask: `Lønn før skatt # brutto # netto|rente|avdrag
Lønn etter skatt # netto # brutto|rente|gjeld
Prisen på et lån # rente # avdrag|depositum|budsjett
Gjør lånet mindre # avdrag # rente|gebyr|depositum
Rente med gebyrer # effektiv # nominell|brutto|netto
Plan for penger # budsjett # regnskap|gjeld|inkasso
Hva som ble brukt # regnskap # budsjett|frikort|avdrag
Prisene stiger # inflasjon # deflasjon|avdrag|frikort
Sparing til bolig # BSU # frikort|inkasso|depositum
Egne penger i kjøpet # egenkapital # avdrag|gjeld|rente
Sikkerhet for leie # depositum # avdrag|frikort|rente
Spre risikoen # flere fond # én aksje|kredittkort|smålån`
});

/* ============================== FORBRUK OG REKLAME ============================== */
FIG.nettbutikk = () => F.kilde("BARE 2 IGJEN! 37 personer ser på denne jakken nå. Tilbudet utløper om 09:58. Førpris 1 999 kr, nå 799 kr. Betal først om 30 dager!", { slag: "nett", hvem: "Nettbutikk", naar: "laget for oppgaven" });
FIG.genser = () => F.flyt(["Bomull dyrkes med mye vann", "Garn og stoff blir farget", "Genseren sys", "Transport og butikk", "Bruk og vask", "Gjenbruk, materialgjenvinning eller avfall"], { farger: ["gronn", "bla", "lilla", "oransje", "turkis", "brun"] });
FIG.prisgenser = () => F.sektor([["Butikken", 45, "oransje"], ["Merket", 25, "lilla"], ["Materialer", 14, "gronn"], ["Transport og avgifter", 13, "bla"], ["Lønn til dem som syr", 3, "rod"]]);
FIG.rettigheter = () => F.tabell([["", "Angrerett", "Reklamasjon"], ["Gjelder", "kjøp på nett og telefon", "alle kjøp"], ["Grunn", "ingen", "feil på varen"], ["Frist", "14 dager", "2 eller 5 år"], ["Står i", "angrerettloven", "forbrukerkjøpsloven"]]);
FIG.gronn = () => F.kilde("Vår nye T-skjorte er 100 % naturvennlig. Kjøp to, så redder du planeten litt ekstra!", { slag: "plakat", hvem: "Klesmerke", naar: "laget for oppgaven" });
samf({
  id: "sf11s-forbruk", navn: "Forbruk og reklame", ikon: "🛒", om: "Forbrukerrettigheter, kommersiell påvirkning og hva varene egentlig koster.",
  forklar: () => [
    { t: "Vi kjøper av behov, vane, lyst og for å høre til. **Kommersiell påvirkning** er alt som skal få oss til å kjøpe: reklame, tilbud, sponsing og måten en app er laget på. Mye av den er laget for å virke før vi rekker å tenke.", f: spalter([["Behov", "bla", ["Mat, klær, bolig"]], ["Ønske", "oransje", ["Den nyeste modellen"]], ["Skapt ønske", "rosa", ["Noe jeg ikke visste om før reklamen"]]]) },
    { t: "**Kjenn igjen triksene:** knapphet («bare 2 igjen»), hastverk (nedtelling), sosialt bevis («37 ser på den nå»), en høy førpris som gjør at prisen ser lav ut, og betaling som utsettes. Triks som lurer deg i en app eller nettbutikk, kalles **manipulerende design**.", f: FIG.nettbutikk() },
    { t: "**To rettigheter blandes ofte.** **Angrerett** gjelder kjøp på nett og telefon: 14 dager, uten at du må gi noen grunn. I en vanlig butikk finnes ingen lovfestet angrerett, bare det butikken selv tilbyr, som åpent kjøp. **Reklamasjon** gjelder feil på varen, uansett hvor du kjøpte den.", f: FIG.rettigheter() },
    { t: "**Reklamasjon i praksis:** Si fra til butikken innen rimelig tid. Fristen er 2 år, og 5 år for ting som skal vare vesentlig lenger, som mobiler og hvitevarer. Selgeren må reparere eller bytte uten at det koster deg noe. Butikken kan ikke sende deg videre til produsenten.", f: F.flyt(["Du oppdager en feil", "Du klager skriftlig til selgeren", "Selgeren reparerer eller bytter", "Er dere uenige: Forbrukertilsynet kan hjelpe"], { farger: ["rod", "oransje", "gronn", "bla"] }) },
    { t: "**Hvert kjøp har en historie.** En vare bruker råvarer, energi og arbeid. Prislappen viser ikke alt. Det som rammer andre enn kjøper og selger, for eksempel forurensning, kalles **eksterne virkninger**.", f: FIG.genser() },
    { t: "**Pass på grønnvasking.** «Naturvennlig» betyr lite uten bevis. Selskaper må kunne dokumentere det de påstår. Det som nesten alltid hjelper, er å kjøpe færre ting, bruke dem lenger, låne, reparere og selge videre." }
  ],
  B: `1 # forbruker # en person som kjøper varer eller tjenester til privat bruk # forbrukeren
1 # reklame # et budskap som skal få oss til å kjøpe eller ønske noe # reklamen
1 # kvittering # beviset på at du har kjøpt noe # kvitteringen
2 # angrerett # retten til å gå fra et kjøp på nett uten å gi grunn # angreretten
2 # reklamasjon # å klage på en feil ved varen # reklamere
2 # produktplassering # at et merke betaler for å vises i en film eller video # =
2 # knapphet # følelsen av at det snart er tomt, brukt for å få oss til å skynde oss # =
3 # grønnvasking # å få noe til å virke mer miljøvennlig enn det er # =
3 # manipulerende design # løsninger i apper og nettbutikker som lurer deg til valg # =
3 # målrettet reklame # annonser som er valgt ut etter det noen vet om deg # =
4 # ekstern virkning # en følge av et kjøp som rammer andre enn kjøper og selger # eksterne virkninger|eksternalitet
4 # sirkulær økonomi # et system der ting brukes om igjen så lenge som mulig # =
4 # forbrukermakt # innflytelsen vi har når mange endrer hva de kjøper # =`,
  Q: `1 # Hva er målet med reklame? # At du skal kjøpe eller ønske deg noe # At du skal lære mer om samfunnet|At du skal få vite sannheten om en vare|At butikken skal få mindre å gjøre # Reklame kan være både nyttig og underholdende, men målet er salg.
1 # Du har kjøpt en genser i en fysisk butikk, men angrer. Hva har du krav på? # Bare det butikken selv tilbyr # Pengene tilbake i 14 dager, etter loven ~ Det gjelder kjøp på nett.|En ny genser gratis|Å bytte innen fem år # Angrerettloven gjelder ikke i vanlig butikk. Mange tilbyr likevel åpent kjøp eller byttelapp.
1 # Du har kjøpt sko på nettet, og de passer ikke. Hvor lenge har du angrerett? # 14 dager # 3 dager|60 dager|2 år # Fristen regnes fra du har fått varen. Du må si tydelig fra til selgeren.
1 # Hvem klager du til når en ny telefon har en feil? # Butikken som solgte den # Produsenten i et annet land|Politiet|Banken, uansett hvordan du betalte # Det er selgeren som har ansvaret overfor deg som forbruker.
1 # «Bare 2 igjen!» Hva prøver nettbutikken å få deg til? # Å skynde deg # Å sammenligne priser|Å lese vilkårene nøye|Å vente til neste salg # Når vi tror at noe er i ferd med å ta slutt, tenker vi mindre nøye gjennom kjøpet.
1 # Hva er et tegn på at et innlegg er reklame? # Det er merket med «reklame» eller «annonse» # Det har mange kommentarer fra følgere|Det er skrevet på et annet språk|Det er lagt ut tidlig om morgenen # Reklame skal være tydelig merket. Er merkingen gjemt bort, er det også et brudd på reglene.
1 # Hvorfor er kvitteringen lurt å ta vare på? # Den viser hvor og når du kjøpte varen # Den gir deg rabatt på neste handel|Den gjør at varen varer lenger|Den må sendes til Skatteetaten hvert år # En kontoutskrift eller en e-post kan også brukes som bevis på kjøpet.
2 # Hvor mange ulike påvirkningstriks finner du i nettbutikken? # Minst fire # Ingen|Bare ett|Bare to # Knapphet, sosialt bevis, nedtelling, høy førpris og utsatt betaling. # Se på tallene i teksten, ett om gangen. # nettbutikk
2 # Hva er sosialt bevis i annonsen? # «37 personer ser på denne jakken nå» # «Førpris 1 999 kr»|«Tilbudet utløper om 09:58»|«Betal først om 30 dager» # Vi gjør ofte som andre når vi er usikre. Det utnyttes i reklame. # Hvilken setning handler om andre mennesker? # nettbutikk
2 # Hvorfor nevnes førprisen? # For at 799 kr skal virke billig # Fordi loven krever at alle førpriser vises|For at du skal vente med å kjøpe|For å vise at jakken er brukt # Den høye prisen blir et «anker» vi sammenligner med. Spør heller: Er den verdt 799 kr for meg? # # nettbutikk
2 # Hva er forskjellen på angrerett og reklamasjon? # Reklamasjon krever feil på varen # Angrerett gjelder bare dyre varer|Reklamasjon gjelder bare på nettet|Angrerett varer i fem år # Angrerett gir deg lov til å ombestemme deg. Reklamasjon handler om at noe er galt. # # rettigheter
2 # En vaskemaskin slutter å virke etter tre år. Hva gjelder? # Du kan reklamere, for fristen er fem år # Fristen på to år er dessverre gått ut|Du kan angre kjøpet uten å gi grunn|Du må kontakte fabrikken som laget den # En vaskemaskin skal vare vesentlig lenger enn to år. Da er fristen fem år. # # rettigheter
2 # Hvilken vare har du som regel IKKE angrerett på? # En kopp med ditt eget navn trykket på # En vanlig genser som ikke passer|Et par hodetelefoner i uåpnet eske|En bok du ikke har lest # Varer som er laget spesielt til deg, er unntatt. Det samme gjelder for eksempel mat som raskt blir dårlig.
2 # Hva er produktplassering? # At et merke betaler for å synes i innholdet # At varer står i øyehøyde i butikken|At en vare sendes til feil adresse|At kunder flytter varer mellom hyllene # Det skal opplyses om det, men mange legger ikke merke til det.
2 # Hvorfor står godteri ofte ved kassen? # Da frister det til impulskjøp # Da er det lettest for ansatte å rydde|Loven sier hvor godteri skal stå|Da holder det seg kaldt # Ventetid og trøtthet gjør det vanskeligere å si nei. Plasseringen er planlagt.
3 # Hva er problemet med T-skjortereklamen? # Den lover mer enn den kan dokumentere # Den bruker et ord på et fremmed språk|Den mangler pris og størrelser|Den er rettet mot både barn og voksne # Å kjøpe to nye T-skjorter gir større belastning enn å kjøpe ingen. Miljøpåstander skal kunne bevises. # Hva betyr egentlig «naturvennlig»? # gronn
3 # Hva er mest misvisende i «Kjøp to, så redder du planeten litt ekstra»? # At mer forbruk framstilles som miljøvern # At planeten ikke kan reddes av noen|At T-skjorter vanligvis selges én og én|At teksten bruker et utropstegn # Hver ny vare krever ressurser. Det grønneste plagget er ofte det du alt har. # # gronn
3 # Hvem får den minste delen av prisen i diagrammet? # De som syr plagget # Butikken|Merket|De som lager materialene # Eksempelet er forenklet og laget for oppgaven, men lønn til dem som syr, er ofte en liten del av prisen på klær. # Finn den smaleste biten. # prisgenser
3 # Hva ville skje med prisen hvis lønnen til dem som syr, ble doblet og alt annet var likt? # Den ville øke med noen få prosent # Den ville bli dobbelt så høy|Den ville bli halvert|Den ville ikke endre seg i det hele tatt # Lønnen er 3 prosent av prisen. Dobles den, øker prisen med 3 prosent. # Hvor stor del av prisen er lønnen? # prisgenser
3 # Hvor i kjeden kan du som eier av genseren påvirke mest? # I bruk, vask og hva som skjer etterpå # I fargingen av stoffet|I dyrkingen av bomullen|I transporten fra fabrikken # Jo flere ganger du bruker den, desto mindre belastning per gang. Før det kan du påvirke ved å velge om du kjøper. # # genser
3 # Nettbutikken har en stor grønn knapp for «ja» og en liten grå tekst for «nei». Hva er det? # Manipulerende design # Produktplassering|Sirkulær økonomi|Åpent kjøp # Utformingen dytter deg mot det butikken vil. Slike løsninger er et tema for forbrukermyndighetene.
3 # Hvorfor betaler folk mer for en vare med et kjent merke? # Merket gir en følelse av status og trygghet # Merkevarer er alltid laget av andre materialer|Loven krever høyere pris på kjente merker|Merkevarer kan ikke bli ødelagt # Noen ganger er kvaliteten bedre, men ofte betaler vi for historien rundt varen.
3 # Hvem kan hjelpe deg gratis når du og butikken ikke blir enige? # Forbrukertilsynet # Konkurransetilsynet|Arbeidstilsynet|Mattilsynet # Forbrukertilsynet kan mekle i klager mellom kunde og selger. Forbrukerrådet gir råd og informasjon.
4 # En bedrift slipper ut forurenset vann når den farger klær. Hvem betaler? # Ofte de som bor langs elven # Alltid kunden, gjennom prisen på varen|Bare butikken som selger klærne|Ingen, for vann er gratis # Når kostnaden ikke er med i prisen, kalles det en ekstern virkning. Avgifter og krav kan flytte kostnaden tilbake.
4 # Hva er det beste eksempelet på sirkulær økonomi? # En butikk som reparerer og selger brukte telefoner # En butikk som selger tre for to|En butikk som frakter varene med tog|En butikk som er åpen hele døgnet # Målet er at varer og materialer brukes om igjen så lenge som mulig.
4 # Hvorfor er forbud mot kjøpepress rettet mot barn begrunnet i mer enn penger? # Barn har vanskeligere for å gjennomskue reklame # Barn har mer penger enn voksne har|Barn liker ikke reklame|Barn kan ikke lese reklame før de er myndige # Markedsføringsloven forbyr direkte oppfordringer til barn om å kjøpe, og reklame som spiller på usikkerhet og kroppspress.
4 # «Forbrukerne må redde klimaet ved å handle riktig.» Hva er den beste innvendingen? # Regler og produksjon betyr også mye # Forbrukere har ingen innflytelse i det hele tatt|Klima har ingenting med varer å gjøre|Alle har råd til å velge det dyreste # Ansvaret er delt mellom kunder, bedrifter og myndigheter. Hvor det bør ligge mest, er et politisk spørsmål.
4 # Mange slutter å kjøpe fra et selskap etter en avsløring om barnearbeid. Hva kan selskapet trolig frykte mest? # Tapt omdømme og salg # At kundene får angrerett i fem år|At barna begynner på skole|At varene blir for populære # Boikott er forbrukermakt. Virkningen er størst når mange deltar, og når mediene følger saken.
5 # Et land forbyr all reklame rettet mot barn under 13 år. Hva er den mest sannsynlige utfordringen? # Barn ser også innhold laget for eldre # Barn slutter å ønske seg leker|Foreldre får ikke lenger kjøpe leker|Forbudet gjør at reklame blir usynlig # På nettet er det vanskelig å skille hvem som ser hva, og innhold kommer fra mange land. Regler må kunne håndheves.
5 # En rapport viser at gjenbrukte klær sparer miljøet bare hvis de erstatter nye. Hva kan svekke gevinsten? # At folk kjøper brukt i tillegg til nytt # At brukte klær er brukt av noen andre før|At klærne vaskes før de blir solgt|At butikken har åpent på lørdager # Dette kalles en tilbakevirkning (rebound): Når noe blir billig og grønt, kan vi ende med å kjøpe mer.
5 # To gensere: A koster 200 kr og brukes 10 ganger. B koster 900 kr og brukes 90 ganger. Hva er riktig? # B er billigst per gang den brukes # A er billigst per gang den brukes|De koster det samme per gang|Det kan ikke regnes ut # A koster 20 kr per gang, og B koster 10 kr. Men den som bare har 200 kr nå, kan ikke velge B. Slik kan det bli dyrt å ha lite.`,
  P: `1 # Reklame skal være tydelig merket. # Det er frivillig å merke reklame i sosiale medier.
1 # Angreretten på nettkjøp er 14 dager. # Angreretten på nettkjøp er to år.
2 # Du klager til butikken når varen har en feil. # Du må klage til fabrikken når varen har en feil.
2 # Åpent kjøp er noe butikken tilbyr frivillig. # Alle butikker må gi åpent kjøp i 30 dager.
2 # En mobil kan ha fem års reklamasjonsfrist. # Etter ett år kan du ikke klage på en mobil.
3 # Miljøpåstander i reklame må kunne dokumenteres. # Ordet «grønn» kan brukes fritt i all reklame.
3 # Hastverk er et vanlig salgstriks. # Nedtelling i nettbutikker er der for å hjelpe deg å tenke.
4 # Prislappen viser ikke alle kostnader for samfunnet. # Prisen på en vare dekker alltid all skade den gjør.
4 # Å bruke ting lenger senker belastningen per gang. # Det beste for miljøet er å bytte til nye ting ofte.
5 # Kunder, bedrifter og stat har alle et ansvar. # Bare den enkelte kunden kan påvirke forbruket.`,
  R: `23 # Du oppdager en feil på en ny sykkel. Sett stegene i rekkefølge. # Finne fram kvitteringen|Klage skriftlig til butikken|La butikken prøve å reparere eller bytte|Be Forbrukertilsynet om hjelp hvis dere er uenige # Selgeren har rett til å prøve å rette feilen først.
45 # Sett livsløpet til et klesplagg i rekkefølge. # Bomullen dyrkes|Stoffet veves og farges|Plagget sys|Plagget fraktes og selges|Plagget brukes og vaskes|Stoffet blir til noe nytt # Belastningen er størst tidlig i kjeden. Derfor hjelper det å bruke plagget lenge.`,
  A: `23 # Koble eksempelet til påvirkningstrikset. # «Tilbudet varer i ti minutter» = hastverk|«Vår mest solgte» = sosialt bevis|«Før 999, nå 299» = prisanker|«Bare én igjen» = knapphet|«Avmelding: ring oss mellom 10 og 11» = gjøre det vanskelig å slutte
45 # Koble aktøren til det den kan gjøre for et mer bærekraftig forbruk. # Stortinget = vedta avgifter og forbud|produsenten = lage ting som kan repareres|butikken = tilby reservedeler og bruktsalg|kunden = bruke tingene lenger|kommunen = legge til rette for utlån og gjenbruk`,
  Y: `1 # Kjøper du på nett, har du [angrerett|arverett|enerett] i 14 dager. Er det en feil på varen, kan du [reklamere|annonsere|anmelde]. # Rettighetene gjelder uavhengig av hverandre.
2 # Fristen for å klage på en feil er [to|fjorten|ti] år, og [fem|tre|tolv] år for ting som skal vare vesentlig lenger. # Mobiler, møbler og hvitevarer er eksempler på det siste.
34 # Når et selskap framstår som grønnere enn det er, kalles det [grønnvasking|gjenbruk|angrerett]. Påstander i reklame må kunne [dokumenteres|gjentas|oversettes]. # Forbrukertilsynet kan gripe inn.
5 # Kostnader som rammer andre enn kjøper og selger, er [eksterne virkninger|faste utgifter|renter]. Staten kan bruke [avgifter|reklame|rabatter] for å få dem inn i prisen. # Slik betaler forurenseren mer av regningen.`,
  M: `23 # Trykk på de to setningene som er laget for å få deg til å skynde deg. # Jakken finnes i tre farger.|*Lageret er nesten tomt!|Den kan vaskes på 30 grader.|*Prisen gjelder bare til midnatt.|Vi sender til hele landet. # Knapphet og tidsfrist skaper hastverk. De andre setningene gir nøytral informasjon.
45 # Trykk på setningen som er mest etterprøvbar. # Vi elsker naturen like mye som deg.|Kolleksjonen er en hyllest til havet.|*Stoffet inneholder 60 prosent resirkulert ull, kontrollert av en uavhengig tredjepart.|Våre klær er for dem som bryr seg. # Bare denne påstanden har et tall og en kontroll som andre kan undersøke.`,
  S: [
    { g: "123", sp: "Er dette angrerett eller reklamasjon?", sp1: "Angrerett eller reklamasjon?", k: ["Angrerett", "Reklamasjon"], hint: "Er det noe galt med varen, eller har du ombestemt deg?", t: `0 # Buksen fra nettbutikken var finere på bildet # Du har ombestemt deg
0 # Skoene fra nettet er for små # Ingen feil på varen
0 # Du fant samme bok billigere dagen etter at du bestilte på nett # Ingen feil på varen
0 # Du kjøpte en kaffemaskin på telefonen og angrer # Fjernsalg gir angrerett
1 # Glidelåsen røk etter en måned # En feil på varen
1 # Mobilen slår seg av av seg selv # En feil på varen
1 # Sofaen fikk en sprekk i rammen etter fire år # Skal vare lenge, fem års frist
1 # Regnjakken slipper inn vann # Den virker ikke som den skal
1 # Hodetelefonene har lyd bare på én side # En feil på varen` },
    { g: "345", sp: "Hvor ligger ansvaret for tiltaket: hos kunden, bedriften eller myndighetene?", sp1: "Hvem kan gjennomføre dette?", k: ["Kunden", "Bedriften", "Myndighetene"], hint: "Hvem må gjøre noe for at det skal skje?", t: `0 # Å la være å kjøpe noe man ikke trenger # Eget valg
0 # Å sy på en knapp # Egen innsats
0 # Å låne en drill av naboen # Eget valg
0 # Å vaske klærne sjeldnere # Egen vane
1 # Å gi arbeiderne en lønn å leve av # Bedriften bestemmer lønnen
1 # Å lage batterier som kan byttes # Bestemmes når varen lages
1 # Å slutte å brenne usolgte varer # Bedriftens valg
1 # Å vise hvor stoffet kommer fra # Bedriften har opplysningene
2 # Å innføre avgift på forurensning # Krever et politisk vedtak
2 # Å kontrollere at reklame er sann # Oppgave for et tilsyn
2 # Å forby farlige kjemikalier # Krever lov eller forskrift
2 # Å gi lengre reklamasjonsfrist i loven # Krever et lovvedtak` }
  ],
  X: [[[3, 4, 5], 1, (r, n) => { const g = r.av([10, 20, 25, 30, 40, 50, 60]), p = g * r.av([5, 8, 10, 12, 15, 20, 25]); return { type: "tall", sp: `En jakke koster ${tall(p)} kr og blir brukt ${g} ganger. Hva er prisen per gang den brukes?`, svar: p / g, enhet: "kr", hint: "Del prisen på antall ganger.", losning: `${tall(p)} : ${g} = ${tall(p / g)} kr per gang.` }; }]],
  rask: `Kjøp på nett, 14 dager # angrerett # reklamasjon|åpent kjøp|garanti
Feil på varen # reklamasjon # angrerett|åpent kjøp|avbestilling
Mobil: klagefrist # 5 år # 14 dager|1 år|3 måneder
Sokker: klagefrist # 2 år # 14 dager|5 år|6 måneder
Falskt miljøvennlig # grønnvasking # gjenbruk|reklamasjon|knapphet
«Bare én igjen» # knapphet # garanti|angrerett|gjenbruk
Butikkens eget tilbud # åpent kjøp # angrerett|reklamasjon|lovkrav
Bruke om igjen # sirkulær # lineær|ekstern|nominell
Rammer andre # ekstern # effektiv|sirkulær|nominell
Hvem klager du til? # selgeren # fabrikken|politiet|banken`
});

/* ============================== DIGITALE SPOR ============================== */
FIG.dag = () => F.tabell([["Klokken", "Hva skjedde", "Hvem kan lagre det"], ["07.10", "Værappen ble åpnet", "appen og annonsører"], ["07.45", "Billett på bussen", "busselskapet"], ["12.05", "Kort i kantina", "banken"], ["16.30", "Søk om hodepine", "søkemotoren"], ["23.50", "Siste video", "videoplattformen"]]);
FIG.vilkar = () => F.kilde("Vi samler inn posisjon, kontakter og hvordan du bruker tjenesten. Opplysningene kan deles med våre 312 partnere for å gi deg relevant innhold. Du kan når som helst trekke samtykket under Innstillinger, Avansert, Personvern, Partnere.", { slag: "nett", tittel: "Utdrag fra vilkår", hvem: "Gratis lommelykt-app", naar: "laget for oppgaven" });
FIG.sms = () => F.kilde("Pakken din kan ikke leveres. Betal 19 kr i toll innen 2 timer: pakkepost-no.example/betal", { slag: "sms", hvem: "Ukjent nummer", naar: "laget for oppgaven" });
samf({
  id: "sf11s-spor", navn: "Digitale spor", ikon: "👣", om: "Hvem som samler data om deg, hva de brukes til, og hvilke rettigheter du har.",
  forklar: () => [
    { t: "**Digitale spor** er informasjonen som blir igjen når du bruker nettet, kort, apper og kameraer. **Aktive** spor legger du selv, som bilder og kommentarer. **Passive** spor samles inn uten at du gjør noe, som posisjon og hvor lenge du ser på noe.", f: spalter([["Aktive spor", "bla", ["Innlegg og bilder", "Skjemaer og søknader"]], ["Passive spor", "oransje", ["Posisjon og klikk", "Informasjonskapsler", "Tid på skjermen"]]]) },
    { t: "Hvert spor er lite. Satt sammen gir de en **profil**: Når våkner du, hvor bor du, hva bekymrer deg, og hva kan du tenkes å kjøpe? Slik kan noen vite ting du aldri har fortalt.", f: FIG.dag() },
    { t: "**Hvem bruker sporene?** Annonsører vil selge. Politiet kan bruke dem i etterforskning, etter regler og ofte med godkjenning fra en domstol. Forskere og helsevesen kan bruke dem til noe nyttig. Kriminelle bruker dem til svindel. Partier og andre stater kan bruke dem til påvirkning.", f: F.tabell([["Bruk", "Misbruk"], ["trafikkinfo i sanntid", "sporing av en ekskjæreste"], ["varsel om smitte", "salg av helseopplysninger"], ["tips om musikk", "politisk manipulasjon"]]) },
    { t: "**Personvern** er retten til et privatliv og til å bestemme over opplysninger om deg selv. Reglene i **GDPR** gjelder i hele EØS. Du har blant annet rett til å få vite hva som er lagret (innsyn), å få rettet feil og, i mange tilfeller, å få slettet det. **Datatilsynet** fører tilsyn i Norge.", f: F.flyt(["Be om innsyn", "Få rettet det som er feil", "Be om sletting", "Klag til Datatilsynet"], { farger: ["bla", "turkis", "oransje", "rod"] }) },
    { t: "**Slik styrer du mer selv:** Slå av posisjon for apper som ikke trenger den. Bruk ulike, lange passord og tofaktor. Si nei til unødvendige informasjonskapsler. Spør før du legger ut bilder av andre. Klikk ikke på lenker i meldinger som haster." },
    { t: "**Pass på:** «Jeg har ingenting å skjule» er et svakt argument. Personvern handler ikke om å skjule noe galt, men om makt: Den som vet mye om deg, kan også påvirke deg. Og hva som er ufarlig å dele, kan endre seg når regjeringer, eiere eller livet ditt endrer seg." }
  ],
  B: `1 # digitale spor # informasjon som blir igjen når du bruker nett og apper # =
1 # personvern # retten til privatliv og til å bestemme over opplysninger om seg selv # personvernet
1 # personopplysning # en opplysning som kan knyttes til en bestemt person # personopplysninger
2 # informasjonskapsel # en liten fil som gjør at et nettsted kjenner deg igjen # informasjonskapsler|cookie|cookies
2 # GDPR # personvernreglene som gjelder i hele EØS # personvernforordningen
2 # tofaktor # at du må bekrefte innloggingen på to ulike måter # tofaktorautentisering|totrinnsbekreftelse
2 # nettfisking # falske meldinger som skal lure fra deg passord eller penger # phishing
3 # profilering # å sette sammen data for å forutsi hva en person vil gjøre # profileringen
3 # metadata # data om data, som når og hvor et bilde ble tatt # =
3 # innsyn # retten til å få vite hva som er lagret om deg # innsynsrett
4 # overvåkingskapitalisme # et begrep for at selskaper tjener penger på atferden vår # =
4 # nedkjølingseffekt # at folk lar være å ytre seg fordi de føler seg overvåket # nedkjølende effekt
4 # sensitive opplysninger # opplysninger med ekstra vern, som helse, tro og politisk syn # særlige kategorier`,
  Q: `1 # Hva er et passivt digitalt spor? # Posisjonen telefonen lagrer # Et innlegg du skriver selv|Et bilde du sender til en venn|En anmeldelse du skriver av en film # Passive spor oppstår uten at du aktivt deler noe.
1 # Hva er personvern? # Retten til å bestemme over opplysninger om deg selv # Et program som beskytter mot virus|En vakt som passer på en person|Retten til å være anonym overfor politiet # Personvern er en del av retten til privatliv, som står i Grunnloven.
1 # Hva er en personopplysning? # Noe som kan knyttes til deg # Alt som er skrevet på papir|Bare navnet og fødselsnummeret|Tall som ingen kan forstå # Også bilder, posisjon, stemme og IP-adresse kan være personopplysninger.
1 # Hvem fører tilsyn med personvernet i Norge? # Datatilsynet # Mattilsynet|Medietilsynet|Forbrukerrådet # Datatilsynet kan gi pålegg og bøter til dem som bryter reglene.
1 # Hva bør du gjøre før du legger ut et bilde av en venn? # Spørre om det er greit # Legge på et filter|Skrive navnet til vennen under|Vente til vennen er gått hjem # Som hovedregel trenger du samtykke for å dele bilder der personer er hovedmotivet.
1 # Hvilket passord er tryggest? # En lang setning du ikke bruker andre steder # Navnet på kjæledyret ditt med stor bokstav|Fødselsdatoen din skrevet baklengs|Det samme sterke passordet overalt # Lengde og ulike passord er viktigst. Lekker ett, er de andre fortsatt trygge.
1 # Hva er tofaktor? # Du bekrefter innloggingen på to måter # Du skriver passordet to ganger|To personer deler den samme kontoen|Du bytter passord to ganger i året # For eksempel et passord og en kode på telefonen. Da er det ikke nok å stjele passordet.
2 # Hvilket spor fra dagen er mest følsomt? # Søket om hodepine # Åpningen av værappen|Billetten på bussen|Kortet i kantina # Opplysninger om helse har et særskilt vern. Et søk kan røpe bekymringer du ikke har fortalt noen. # Hvilket spor sier noe om kroppen? # dag
2 # Hva kan man finne ut ved å se på alle sporene i tabellen samlet? # Omtrent når personen er våken # Hva personen heter|Hvor mange søsken personen har|Hva personen mener om skolen # Første spor er klokken 07.10 og siste 23.50. Slike mønstre blir tydelige når data settes sammen. # Se på første og siste klokkeslett. # dag
2 # Hva er rart med at lommelykt-appen ber om kontaktene dine? # Den trenger dem ikke for å virke # Kontakter kan ikke lagres på telefonen|Det er forbudt å ha lommelykt på telefonen|Alle apper må ha kontaktene for å starte # Et hovedprinsipp i personvernreglene er at man bare skal samle inn det som er nødvendig. # Hva skal en lommelykt gjøre? # vilkar
2 # Hvordan tjener lommelykt-appen trolig penger? # Ved å dele data med partnere # Ved å ta betalt for hvert lysglimt|Ved å låne ut telefonen din|Ved å selge batterier # Når noe er gratis, er det ofte dataene eller oppmerksomheten din som er betalingen. # Hvem er de 312? # vilkar
2 # Hva tyder mest på at meldingen om pakken er svindel? # Hastverk og en merkelig nettadresse # At den er skrevet på norsk|At beløpet er i kroner|At den handler om en pakke # Målet er kortopplysningene dine, ikke de 19 kronene. Gå heller inn på transportørens egen side. # # sms
2 # Hva er riktig å gjøre med meldingen om pakken? # Slette den uten å trykke # Betale, siden det bare er 19 kroner|Svare og be om mer informasjon|Sende den videre til alle vennene dine # Har du trykket og gitt fra deg kortopplysninger, må du ringe banken med en gang. # # sms
2 # Hva gjør en informasjonskapsel? # Lar et nettsted kjenne deg igjen # Sletter spor når du lukker nettleseren|Beskytter mot alle virus|Gjør at nettet går raskere # Noen er nødvendige, for eksempel for handlekurven. Andre følger deg fra side til side for å vise reklame.
2 # Hva gir innsynsretten deg? # Svar på hva en virksomhet har lagret om deg # Lov til å lese det venner har lagret|Rett til å se hva alle andre har søkt på|Gratis bruk av alle tjenester på nett # Du kan be om det skriftlig, og virksomheten skal som hovedregel svare innen en måned.
3 # Vilkårene sier at samtykket kan trekkes under fire undermenyer. Hva er innvendingen? # Det skal være like lett å si nei som ja # Menyer er forbudt etter loven|Et samtykke kan aldri trekkes tilbake|Bare voksne kan finne fram i menyer # GDPR krever at det er like enkelt å trekke samtykket som å gi det. # Hvor mange trykk trengs for å si ja? # vilkar
3 # En butikk vet at du er gravid før familien vet det, ut fra kjøpene dine. Hva kalles metoden? # Profilering # Nettfisking|Kryptering|Tofaktor # Små spor settes sammen til en gjetning om livet ditt. Den kan være riktig, gal eller sårende.
3 # Hvorfor er «jeg har ingenting å skjule» et svakt argument? # Personvern handler om kontroll og makt # Alle skjuler egentlig noe ulovlig|Det er forbudt å si det offentlig|Bare kriminelle trenger personvern # Vi lukker døren på toalettet uten å gjøre noe galt. Å bestemme selv hva man deler, er en frihet.
3 # Hva er metadata i et bilde? # Tid, sted og kameratype # Menneskene som er med på bildet|Fargene i bildet|Teksten du skriver under # Bildet kan vise hvor du bor, selv om ingen ser det på motivet. Mange tjenester fjerner slike data, men ikke alle.
3 # Politiet vil bruke posisjonsdata i en alvorlig sak. Hvorfor kreves det ofte kjennelse fra en domstol? # Noen utenfor politiet skal vurdere inngrepet # Politiet har ikke lov til å bruke datamaskiner|Domstolen eier alle telefoner i Norge|Data fra telefoner er aldri til å stole på # Kontroll hindrer misbruk av makt. Det er en del av rettsstaten.
3 # Et treningsur deler rutene dine offentlig som standard. Hva er risikoen? # Andre kan finne ut hvor du bor # Uret går tom for strøm raskere|Du får dårligere kondisjon|Rutene blir eid av kommunen # Turer som starter og slutter samme sted, røper adressen. Slå av offentlig deling, eller skjul området rundt hjemmet.
3 # Hva er den viktigste grunnen til å ha ulike passord? # Én lekkasje åpner ikke alt # Loven krever minst ti passord|Da slipper du å bruke tofaktor|Da blir passordene lettere å huske # Kriminelle prøver lekkede passord på mange tjenester. En passordbehandler gjør det enklere å ha mange.
3 # Når trenger du som hovedregel IKKE samtykke for å dele et bilde? # Når det viser en folkemengde på 17. mai # Når det viser en venn som sover|Når det viser naboen i hagen|Når det viser et barn i badedrakt # Forsamlinger og hendelser i det offentlige rom er et unntak, så lenge ikke enkeltpersoner er hovedmotivet. Vis likevel omtanke.
4 # Hva menes med nedkjølingseffekten? # Folk lar være å ytre seg når de føler seg overvåket # Datamaskiner må kjøles ned for å virke|Folk blir mindre sinte på nett med alderen|Selskaper bruker mindre data om vinteren # Ingen trenger å straffe noen. Følelsen av å bli sett kan være nok til at debatten blir fattigere.
4 # En stat bruker ansiktsgjenkjenning på alle gater. Hvilke verdier står mot hverandre? # Trygghet og frihet # Mote og sport|Fortid og framtid|Kunst og vitenskap # Kameraer kan løse lovbrudd, men også følge opposisjonelle. Hvor grensen skal gå, er omdiskutert.
4 # En skole vil bruke en app som logger elevenes konsentrasjon. Hva bør skolen vurdere først? # Om det er nødvendig, og hva som kan gå galt # Hvilken farge appen har på forsiden|Om konkurrerende skoler har appen|Hvor mange elever som liker apper # Loven krever et rettslig grunnlag og ofte en vurdering av personvernkonsekvenser. Barn har et ekstra vern.
4 # Hvorfor kan anonymiserte data likevel være et problem? # De kan noen ganger kobles tilbake til personer # Anonyme data er alltid gale|Anonyme data kan ikke brukes til noe|Det er forbudt å samle anonyme data # Få vet hvor du er både natt og dag. To faste steder kan være nok til å finne ut hvem du er.
4 # Et dataprogram avgjør hvem som får jobbintervju, basert på tidligere ansettelser. Hva er faren? # Gammel diskriminering kan bli gjentatt # Programmet blir trøtt etter mange søknader|Programmet kan ikke lese bokstaver|Søkerne får for høy lønn # Programmer lærer av historien. Var den skjev, blir også forslagene skjeve, selv om ingen har ment det.
5 # Et selskap tilbyr billigere forsikring til dem som deler kjøredata. Hva er den mest gjennomtenkte innvendingen? # Etter hvert kan det bli dyrt å si nei # Ingen er interessert i billigere forsikring|Data om kjøring kan ikke samles inn|Det er alltid farlig å kjøre bil # Når de fleste deler, blir den som ikke vil, mistenkelig eller straffet med høy pris. Da er valget ikke lenger helt fritt.
5 # En regjering lover at overvåkingsdata bare skal brukes mot terror. Hva er argumentet om formålsutglidning? # At bruken kan utvides senere # At terror ikke finnes lenger|At dataene blir slettet for tidlig|At regjeringer aldri holder løfter # Når systemet finnes, er det fristende å bruke det til mer. Derfor er klare lover og uavhengig kontroll viktig.
5 # Hvordan kan digitale spor brukes til å styrke demokratiet? # Åpne data kan vise hvordan makt brukes # Hemmelig overvåking av alle velgere|Salg av velgernes helseopplysninger|Skreddersydde løgner til ulike grupper # Teknologien er ikke bare en trussel. Journalister og innbyggere bruker data om budsjetter og avstemninger til å kontrollere makthavere.`,
  P: `1 # Posisjonen din er en personopplysning. # Bare navnet ditt er en personopplysning.
1 # Du bør spørre før du legger ut bilder av andre. # Du kan legge ut bilder av hvem som helst uten å spørre.
2 # GDPR gjelder i Norge. # GDPR gjelder bare i EU-landene, ikke i Norge.
2 # Du kan be om innsyn i det som er lagret om deg. # Selskaper kan nekte å si om de har data om deg, uansett grunn.
3 # Mange små spor kan bli til en detaljert profil. # Små spor er ufarlige, for de kan ikke settes sammen.
3 # Retten til å få noe slettet har unntak. # Alt om deg må slettes straks du ber om det.
4 # Følelsen av overvåking kan påvirke hva folk tør å si. # Overvåking virker bare på dem som gjør noe galt.
4 # Algoritmer kan gjenta gammel urettferdighet. # Algoritmer er alltid nøytrale fordi de er matematikk.
5 # Data kan brukes både til nytte og til misbruk. # Datainnsamling er enten bare bra eller bare dårlig.`,
  R: `12 # Du oppdager et bilde av deg selv som du vil ha bort. Sett stegene i rekkefølge. # Be den som la det ut, om å fjerne det|Rapportere bildet til nettstedet|Be Slettmeg.no om råd|Klage til Datatilsynet # Begynn med det enkleste. Er bildet krenkende, kan du gå rett til politiet.
345 # Slik blir spor til reklame. Sett det i rekkefølge. # Du leser om telt på en nettside|En informasjonskapsel registrerer besøket|Et annonsenettverk legger «friluft» i profilen din|Annonsører byr på å vise deg reklame|Du ser en annonse for sovepose i en annen app # Alt etter det første steget skjer på brøkdelen av et sekund.`,
  A: `23 # Koble rettigheten til det du kan be om. # innsyn = se hva som er lagret|retting = endre det som er feil|sletting = fjerne det som ikke lenger trengs|dataportabilitet = ta med data til en annen tjeneste|trekke samtykke = ombestemme deg
45 # Koble aktøren til grunnen den kan ha til å ønske seg data. # annonsør = treffe kjøpere som passer|politi = oppklare lovbrudd|sykehus = gi bedre behandling|kriminell = stjele penger eller identitet|autoritær stat = kontrollere kritikere`,
  Y: `1 # Informasjon som blir igjen etter deg på nett, er digitale [spor|faktorer|lover]. Retten til å bestemme over dem kalles [personvern|kildekritikk|åndsverk]. # Personvern er en menneskerettighet.
2 # Falske meldinger som skal lure deg, kalles [nettfisking|profilering|innsyn]. Kontoen blir tryggere med [tofaktor|metadata|kortere passord]. # Da trengs mer enn passordet for å komme inn.
34 # Når data settes sammen for å forutsi hva du vil gjøre, kalles det [profilering|kryptering|sletting]. Opplysninger om helse og tro har [ekstra|mindre|ikke noe] vern. # De kan brukes til å diskriminere.
5 # Når data samlet inn til ett formål blir brukt til et annet, kalles det [formålsutglidning|dataportabilitet|tofaktor]. Uavhengig [kontroll|reklame|sletting] kan motvirke det. # Klare lover gjør det lettere å oppdage.`,
  M: `23 # Trykk på setningen som røper mest om hvor personen bor. # Så deilig med ferie!|*Endelig alene hjemme i det gule huset ved kirken i to uker.|Skal lese tre bøker og se på serier.|Håper sola kommer. # Her står både hvor, og at huset snart er tomt. Slikt bør deles med få.
45 # Trykk på setningen som er et argument om makt. # Appen er enkel å bruke.|*Den som vet hva du frykter, vet også hvordan du kan påvirkes.|Den er lastet ned av mange.|Den bruker lite batteri. # Personvern handler om hvem som får innflytelse over hvem.`,
  S: [
    { g: "123", sp: "Er sporet aktivt eller passivt?", sp1: "Aktivt eller passivt spor?", k: ["Aktivt", "Passivt"], hint: "La du det igjen med vilje, eller skjedde det av seg selv?", t: `0 # Du skriver en kommentar # Du velger å dele
0 # Du laster opp et feriebilde # Du velger å dele
0 # Du fyller ut en jobbsøknad på nett # Du oppgir det selv
0 # Du liker et innlegg # Et valg du tar
0 # Du anmelder en restaurant # Du skriver det selv
1 # Telefonen lagrer hvor du har vært # Skjer i bakgrunnen
1 # Nettstedet noterer hvor lenge du leste # Skjer uten at du gjør noe
1 # Bomstasjonen leser av bilen # Skjer automatisk
1 # Strømmåleren viser når dere er hjemme # Skjer automatisk
1 # Kameraet på kjøpesenteret filmer deg # Skjer uten at du gjør noe` },
    { g: "345", sp: "Er bruken av data stort sett til nytte for deg, eller kan den lett bli misbruk?", sp1: "Mest nytte eller lett misbruk?", k: ["Mest nytte", "Lett misbruk"], hint: "Vet personen om det? Er formålet det samme som da dataene ble samlet inn?", t: `0 # Legevakten ser hvilke medisiner du er allergisk mot # Formålet er å hjelpe deg
0 # Kartappen varsler om kø # Bruken er forventet
0 # Banken stopper et mistenkelig kjøp i et annet land # Beskytter deg
0 # Forskere bruker anonyme tall om søvn # Få blir identifisert
1 # En kjæreste sporer telefonen din i smug # Kontroll uten samtykke
1 # En app selger syklusdata videre til annonsører # Sensitive data til nytt formål
1 # En sjef leser private meldinger # Brudd på privatlivet
1 # Et parti lager ulike løgner til ulike velgere # Manipulasjon
1 # Et nettsted bruker bildene dine til å lage falske videoer # Uten samtykke` }
  ],
  rask: `Falsk melding # nettfisking # profilering|tofaktor|innsyn
To måter å logge inn # tofaktor # innsyn|metadata|sletting
Data om data # metadata # profil|passord|samtykke
Regler i hele EØS # GDPR # BSU|SSB|NAV
Se hva som er lagret # innsyn # sletting|retting|kryptering
Passer på personvernet # Datatilsynet # Mattilsynet|Medietilsynet|Stortinget
Gjetter hvem du er # profilering # tofaktor|innsyn|retting
Posisjon i bakgrunnen # passivt spor # aktivt spor|passord|innsyn
Kommentar du skriver # aktivt spor # passivt spor|metadata|samtykke
Hjelp med bilder # Slettmeg.no # Skatteetaten|Lånekassen|Vegvesenet`
});
}
