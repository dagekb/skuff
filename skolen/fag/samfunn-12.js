/* Historie VG2, del 1: historikerens verktøy, de første rikene, antikken og middelalderen. */
{
/* ---------- Hjelpere (de samme står i samfunn-12.js og samfunn-12b.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde # slingring i år (bare når årstallet er omtrentlig)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }
   K  [kilden, spørsmålene som i Q] …     kilden vises over hvert spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]
   Kildene er laget for oppgavene og merket «tenkt kilde» når det ikke står noe annet. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { flervalg: "Vurder hver påstand for seg. Ord som «alle», «bare» og «aldri» er ofte et faresignal.", rekke: "Finn det leddet som må komme først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først, så blir det færre igjen.", sorter: "Hva kjennetegner hver kurv? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av fagbegrepene fra forklaringen.", tall: "Tenk på hva som skjedde rett før og rett etter. Hvilket århundre er vi i?" };
const hundre = v => `${Math.floor(Math.abs(v) / 100) * 100}-tallet${v < 0 ? " f.Kr." : ""}`;
const his = o => {
  const les = s => rader(s), Q = les(o.Q), P = les(o.P), B = les(o.B), H = les(o.H).map(h => [+h[0], h[1], h[2], +h[3] || 0]), R = les(o.R), AA = les(o.A), Y = les(o.Y), M = les(o.M), RA = les(o.rask);
  const S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), K = (o.K || []).flatMap(([f, q]) => rader(q).map(x => [...x.slice(0, 5), x[5] || "", f]));
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2)), tid = x => (x[3] ? "rundt " : "") + aar(x[0]);
  const spm = (r, x, tips) => { const [, sp, svar, feil, los, hint, fig] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || (fl ? undefined : tips), losning: los, fig: fig ? typeof fig === "function" ? fig() : FIG[fig]() : undefined }; };
  const L = {
    q: (r, n) => spm(r, r.av(paa(Q, n)), o.tips),
    k: (r, n) => spm(r, r.av(paa(K, n)), "Les kilden en gang til. Hvem står bak, når, for hvem, og hvorfor?"),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), hint: "Se etter det som er for sterkt sagt, og sjekk hvem, hva og når.", losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall(), hint = "Hva handler forklaringen om: en person, en ordning, en ting eller en tenkemåte? Stryk det som ikke kan passe.";
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), hint, losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), hint, hvis: Object.fromEntries(andre.map(y => [y[2], `Det er forklaringen på «${y[1]}».`])), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${stor(tid(x))}: ${pkt(stor(x[2]))}`).join("\n"), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; }, x = r.av(H), andre = ulikt(H.filter(y => y[0] !== x[0]));
      if (k < .3) { const l = ulikt(H).slice(0, [3, 4, 4, 5, 6][n - 1]).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      if (k < .58) { const l = [x, ...andre.slice(0, 3)]; return { type: "valg", sp: "Hvilken hendelse hører til spørsmålstegnet på tidslinjen?", fig: F.tidslinje(l.map((y, i) => [y[0], i ? y[1] : "?", i ? "bla" : "rod"])), svar: x[1], feil: ulikt(H.filter(y => !l.includes(y) && y[0] !== x[0])).slice(0, 3).map(y => y[1]), hint: "Se på årstallet, og på hva som skjedde rett før og rett etter.", losning: vis(l) }; }
      if (n > 3) { const g = Math.max(n === 4 ? 25 : 10, x[3]), fkr = x[0] < 0; return { type: "tall", sp: `Omtrent når var det? ${pkt(stor(x[2]))}\n\nSvar med et årstall${fkr ? " før Kristus" : ""}. Inntil ${g} år feil godtas.`, svar: Math.abs(x[0]), aar: true, tol: g, ...(fkr ? { enhet: "f.Kr." } : {}), losning: `${pkt(stor(x[2]))} Det var ${x[3] ? "" : "i "}${tid(x)}. Det viktige er å vite omtrent når, og hva som kom før og etter.` }; }
      if (n > 1 && k < .8 && x[0] > -1000 && Math.abs(x[0]) >= 100 && hundre(x[0] - x[3]) === hundre(x[0] + x[3])) { const q = [-2, -1, 1, 2, 3].map(d => x[0] < 0 ? x[0] - d * 100 : x[0] + d * 100).filter(v => x[0] < 0 ? v < -99 : v > 99 && v < 1900).map(hundre).filter(t => t !== hundre(x[0])); return { type: "valg", sp: `Hvilket århundre er vi i? ${pkt(stor(x[2]))}`, svar: hundre(x[0]), feil: r.trekk(q, 3), hint: x[0] < 0 ? "Før Kristus teller årene nedover mot null." : "1300-tallet er årene fra 1300 til 1399.", losning: `${stor(tid(x))}: ${pkt(stor(x[2]))} Det er ${hundre(x[0])}.` }; }
      const l = [x, ...andre.slice(0, 3)]; return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde ${x[3] ? "" : "i "}${tid(x)}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), hint: "Hvilket århundre er det? Hva annet vet du om den tiden?", losning: vis(l) } : { type: "valg", sp: `Når var det? ${pkt(stor(x[2]))}`, svar: stor(tid(x)), feil: l.slice(1).map(y => stor(tid(y))), hint: "Plasser hendelsen i riktig periode først.", losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(AA, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som gjør teksten faglig riktig.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0]}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(stor(x[2])) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${pkt(t[0])} ${pkt(stor(t[2]))}` })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [2.2, "k", paa(K, n)], [1.4, "p", nar(P, n)], [n < 3 ? 2 : 1.1, "b", B], [n > 4 ? .7 : 1.3, "h", H], [1, "r", paa(R, n)], [1, "a", paa(AA, n)], [1, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.4, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0], L[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const f = {}; for (const k of ["id", "navn", "ikon", "om", "forklar", "lang", "uprovd"]) if (o[k] !== undefined) f[k] = o[k];
  ferdighet({ fag: "samfunn", trinn: 12, kap: "Historie", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] || "Stryk først de svarene du er sikker på er feil." }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
// Et samfunn i lag, fra toppen: lagdelt([["Konge", "gul", "eier i prinsippet alt"], …])
const lagdelt = (l, { d = .1 } = {}) => { const h = 48, n = l.length, B = 150; return F.svg(390, n * h + 6, l.map(([t, f, u], i) => { const a = 18 + (B - 18) * i / n, b = 18 + (B - 18) * (i + 1) / n, y = 3 + i * h, m = B / 2 + 4; return A.vis(`<path d="M${rd(m - a / 2)} ${y}L${rd(m + a / 2)} ${y}L${rd(m + b / 2)} ${y + h - 4}L${rd(m - b / 2)} ${y + h - 4}z" fill="${FARGE[f]}"/>` + F.tx(168, y + 20, t, { s: 16, a: "start" }) + F.tx(168, y + 37, u, { s: 13, a: "start", v: 500 }), d + i * .35); }).join("")); };
const kilde = (t, slag, hvem, naar = "", mer = {}) => () => F.kilde(t, { slag, hvem, naar, ...mer }), TENKT = "tenkt kilde";
const DAGENS = "Kartet viser dagens grenser.";
// Trykk på landet: rader «grad # landkode # spørsmål # forklaring», og eventuelt «# utsnitt» når landet er lite på verdenskartet
const landK = (kart, s, mer = {}) => { const l = rader(s); return (r, n) => { const x = r.av(l.filter(y => [...y[0]].some(g => Math.abs(g - n) < 2))); return { type: "kart", kart, svar: del(x[1]).length > 1 ? del(x[1]) : x[1], sp: `${x[2]} ${DAGENS}`, losning: x[3], hint: "Finn området først: hvilket hav og hvilke store land ligger rundt?", ...mer, ...(x[4] ? { utsnitt: x[4].split(" ").map(Number) } : {}) }; }; };
// Trykk på stedet: P = stedene som vises, liste = [[sted, spørsmål, forklaring], …]
const stedK = (kart, P, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: P.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp: `${sp} ${DAGENS}`, losning: los, hint: "Tenk på hvilken kyst, elv eller handelsvei stedet lå ved.", ...mer }; };
const MIDDELHAV = [34, -9, 47.5, 41], ATLANTEN = [-40, -100, 60, 60];

/* ============================== KILDER ============================== */
FIG.landskyld = () => F.tabell([["Gård", "Leie før 1350", "Leie rundt 1500"], ["Nordgard", "24 enheter", "6 enheter"], ["Midtgard", "12 enheter", "3 enheter"], ["Øygard", "6 enheter", "ødegård"]]);
his({
  id: "sf12-kilder", navn: "Kilder og kildekritikk", ikon: "🔎", om: "Still spørsmål til fortiden, og finn ut hva kildene kan svare på.", tips: "Spør deg selv: Hva skal kilden brukes til å svare på?",
  forklar: () => [
    { t: "Fortiden er borte. Det vi har, er **spor**: brev, lover, graver, redskaper, byplaner og fortellinger. Et spor blir en **kilde** først når noen stiller et **spørsmål** til det. Derfor starter alt historisk arbeid med en problemstilling.", f: F.flyt(["Problemstilling: hva lurer jeg på?", "Finn kilder som kan si noe om det", "Vurder dem", "Tolk og sammenlign", "Svar, med forbehold"], { farger: ["lilla", "bla", "oransje", "turkis", "gronn"] }) },
    { t: "Samme kilde kan brukes på to måter. Som **beretning** forteller den om noe annet. Som **levning** er den et spor av situasjonen den ble til i. Snorre skrev om Olav Haraldsson 200 år etterpå. Som beretning om 1030 er han usikker. Som levning fra 1200-tallet er han førsteklasses.", f: spalter([["Beretning", "bla", ["Hva **forteller** kilden om?", "«Olav falt på Stiklestad»"]], ["Levning", "gronn", ["Hva **viser** kilden om tiden og miljøet den ble laget i?", "Slik ville en islandsk høvding på 1200-tallet framstille en konge"]]]) },
    { t: "**Eksempel.** En fogd skriver i 1650: «Bøndene her er late og vil ikke betale skatt.» Spørsmål 1: Var bøndene late? Dårlig kilde, for fogden er part i saken. Spørsmål 2: Var det strid om skatten? God kilde, for han ville neppe klage hvis alle betalte.", f: kilde("Bøndene her er late og vil ikke betale skatt. Jeg har mint dem om det tre ganger.", "brev", "Fogd til lensherren, " + TENKT, "1650")() },
    { t: "**Seks spørsmål** tar deg langt: Hvem laget kilden? Når? Hvor nær hendelsen? For hvem? Hvorfor? Og hva sier den **ikke**? Tausheten er viktig: kvinner, barn, fattige og samer er ofte bare omtalt av andre.", f: F.tabell([["Spørsmål", "Hva du vurderer"], ["Hvem, for hvem, hvorfor?", "tendens og hensikt"], ["Når og hvor nær?", "førstehånd eller andrehånd"], ["Hvem mangler?", "hvor representativ den er"]]) },
    { t: "**Vanlig feil:** å kaste en kilde fordi den er partisk. Alle kilder har et ståsted. Spørsmålet er hva akkurat denne kan brukes til. En **normativ** kilde, som en lov, sier hvordan noe skulle være, ikke hvordan det var.", f: spalter([["Normativ", "oransje", ["lover, regler, idealer", "«Ingen skal …»"]], ["Beskrivende", "turkis", ["regnskap, brev, rettsreferat", "«Det ble betalt …»"]]]) },
    { t: "**Når teksten mangler,** kan gjenstander og naturvitenskap svare. Årringer i tømmer kan gi året treet ble felt. Karbon 14 gir omtrentlig alder på noe som har levd. Pollen i myr viser når skog ble til åker. DNA fra tenner kan vise hvilken sykdom folk døde av.", f: spalter([["Årringer", "brun", ["tømmer", "kan gi nøyaktig år"]], ["Karbon 14", "lilla", ["bein, trekull, korn", "gir et tidsrom"]], ["Pollen", "gronn", ["myr og innsjøer", "viser landskapet"]]]) }
  ],
  Q: `1 # Hva kommer først i et historisk arbeid? # Et spørsmål om fortiden # En ferdig konklusjon du vil bevise|Et utvalg kilder som alle sier det samme|En liste over alle årstallene i perioden # Kildene svarer bare på det vi spør dem om. Derfor starter vi med en problemstilling.
1 # Hva er en levning? # Noe fortiden har etterlatt seg # En fortelling skrevet av en historiker i dag|En kilde som er så gammel at den ikke kan brukes|En teori om hvorfor noe skjedde # En levning er et spor av fortiden: et sverd, et regnskap, en lov, en ruin. Også en tekst er en levning av situasjonen den ble til i.
1 # Hvilken av disse er en skriftlig kilde? # Et testamente fra 1330 # En båtgrav fra vikingtiden|En fangstgrop i fjellet|Et lag med aske i jorden # Testamentet er skrift. De andre er materielle spor.
1 # Hvilken av disse er en materiell kilde? # En spinnehvirvel av stein # Et brev fra en biskop|En saga om en konge|En lovbok fra 1274 # Materielle kilder er ting og spor i landskapet, i motsetning til skrift og muntlig fortelling.
1 # Hva betyr det at en kilde har en tendens? # Den trekker i en bestemt retning # Den er skrevet av flere personer|Den er blitt skadet av fukt og tid|Den er funnet på feil sted # Tendens er at framstillingen er farget av hva avsenderen vil eller mener.
1 # En kvinne som var til stede, skriver ned det hun så samme kveld. Hva slags kilde er det til hendelsen? # En førstehåndskilde # En andrehåndskilde|En normativ kilde|En materiell kilde # Hun var selv øyenvitne. Da er hun førstehåndskilde.
2 # Snorre skrev om vikingkongene rundt 1230. Hva er hovedproblemet når vi bruker ham som beretning om 900-tallet? # Han levde flere hundre år senere # Han skrev på vers, som ingen forsto|Han hadde aldri hørt om vikingkonger|Han skrev bare om kvinner og barn # Avstanden i tid er stor. Snorre bygde på eldre kilder og skaldedikt, men også på muntlig tradisjon som kan ha endret seg.
2 # Hvorfor er skaldedikt ofte regnet som sikrere enn sagaprosaen rundt? # Den faste formen gjorde dem vanskeligere å endre # De ble alltid skrevet ned samme dag på papir|De ble laget av fiender av kongen|De handler aldri om konger eller kamper # Rim og rytme låste ordene, så diktene kunne overleve muntlig i lang tid uten store endringer. De hyllet likevel kongen og må tolkes.
2 # Loven sier at tyver skal straffes hardt. Hva kan du slutte sikkert av det? # Lovgiverne ville straffe tyveri hardt # Alle tyver ble faktisk hardt straffet|Det fantes nesten ikke tyver i landet|Folk flest syntes at loven var rettferdig # Loven er normativ: den viser hva noen ville. Skal du vite hva som skjedde, trenger du rettsreferater eller regnskap.
2 # Hva er kildens proveniens? # Opphavet og veien den har tatt til oss # Hvor mange ord den inneholder|Hvor mye den er verdt i dag|Hvilken konklusjon den fører til # Proveniens handler om hvem som laget den, hvor den er funnet, og hvor den har vært siden.
2 # Hva kan pollenprøver fra en myr fortelle en historiker? # Når skog ble ryddet til åker # Hvem som eide gården|Hvilken konge som styrte|Hva bøndene mente om skatten # Pollen fra trær går ned, og pollen fra korn og beiteplanter går opp, når folk rydder land.
2 # Hvilken metode kan gi det nøyaktige året et tømmerhus ble bygd? # Telling av årringer # Karbon 14 av trekull|Måling av hvor dypt funnet lå|Sammenligning av form og mønster # Årringmønsteret kan passes inn i en lang serie. Er barken bevart, kan man se hvilket år treet ble felt.
3 # Et kongelig brev sier: «Vi forbyr igjen all handel utenfor byen.» Hva røper ordet «igjen»? # At det første forbudet ikke ble fulgt # At handelen for lengst hadde opphørt|At kongen ikke kunne lese og skrive|At byen ennå ikke var grunnlagt # Et forbud som må gjentas, tyder på at folk brøt det. Slik kan en normativ kilde likevel si noe om praksis.
3 # Manntallet fra 1660-årene tok nesten bare med menn på landsbygda. Hvilket spørsmål er det dårligst egnet til å svare på? # Hvor mange kvinner bodde i byene? # Hvor mange menn bodde i sognet?|Hvilke mannsnavn var vanlige?|Hvilke gårder var i bruk? # Kvinner mangler nesten helt, og byene er ikke med. Kilden er god til det den dekker, og taus om resten.
3 # Hvorfor er regnskap ofte gode kilder til hverdagsliv? # De ble laget for bruk, ikke for å imponere ettertiden # De er alltid skrevet av nøytrale historikere|De forteller hva folk tenkte og følte|De er de eneste kildene som aldri inneholder feil # Den som førte regnskapet, ville ha oversikt. At prisen på salt sto riktig, var viktigere enn å framstille noe pent. Feil og juks kan likevel finnes.
3 # To kilder forteller nesten ordrett det samme om et slag. Hva bør du undersøke før du kaller det en bekreftelse? # Om den ene har skrevet av den andre # Om de er skrevet med samme håndskrift|Om de er like lange|Om begge er på latin # Kilder som bygger på hverandre, teller som én. Uavhengige kilder som sier det samme, er mye sterkere.
3 # «Hvor utbredt var lesing på 1600-tallet?» Hvilken kilde er mest relevant? # Skiftelister som viser hvem som eide bøker # Et portrett av en konge med en bok i hånden|En lovtale over boktrykkerkunsten|En roman fra vår tid som foregår på 1600-tallet # Et skifte er en liste over det en død person etterlot seg. Den viser hvilke hjem som hadde bøker, og kan telles.
3 # Hva er kildens opphavssituasjon? # Når, hvor og hvorfor den ble til # Det stedet den oppbevares i dag|Den første historikeren som brukte den|Hvordan den blir oversatt til moderne norsk # Vi må kjenne situasjonen for å forstå hva avsenderen ville, og hva som var selvsagt for dem som leste.
4 # En klosterkrønike forteller at en konge var «grusom og gudløs». Kongen hadde tatt jord fra klosteret. Hvordan bruker du kilden best? # Som spor av konflikten mellom kongen og klosteret # Som bevis på at kongen ikke trodde på Gud|Som bevis på at klosteret aldri eide jord|Ikke i det hele tatt, for den er partisk # Dommen over kongen er lite verdt som beretning. Men at munkene skriver slik, er en god levning av en konflikt om jord og makt.
4 # Hvorfor er det risikabelt å bruke bare kilder skrevet av øvrigheten om et bondeopprør? # De har grunn til å framstille opprørerne som urimelige # De er alltid forfalsket av senere historikere|De er for korte til å kunne brukes til noe|De nevner aldri at det var noe opprør # Øvrigheten var part i saken. Bøndenes egne klager, rettsreferater og krav kan gi et annet bilde.
4 # I en grav fra 900-tallet ligger et sverd og et vevsverd. Hva er det tryggeste du kan skrive? # Den døde ble gravlagt med både våpen og veveredskap # Den døde var uten tvil en mannlig kriger|Den døde hadde vevd og kjempet hver dag|Alle på stedet fikk slike graver # Funnet viser hva som ble lagt ned. Hva den døde hadde gjort i livet, og hva tingene betydde, er tolkning.
4 # Hva er forskjellen på hva en kilde sier, og hva den er representativ for? # Den kan være sann om ett tilfelle uten å gjelde mange # Representative kilder er alltid eldre enn andre|Bare lover kan være representative for et samfunn|En kilde er representativ når den er pent skrevet # Ett testamente fra en rik enke forteller sant om henne. Det sier lite om hva folk flest eide.
5 # Om 300 år finner en historiker feriebildene våre på nettet. Hvilken feilslutning ligger nærmest hvis hun glemmer kildekritikken? # At folk stort sett var på ferie og hadde det fint # At folk ikke hadde kameraer|At ingen brydde seg om hvordan de så ut|At folk hadde sluttet å reise # Folk viser fram det spesielle og pene. Hverdag, krangel og kjedsomhet mangler. Slik er det med mange historiske kilder også.
5 # Du undersøker om levestandarden sank på 1300-tallet. Hvilken kombinasjon gir det sterkeste svaret? # Skjelettfunn, landskyldlister og pollenprøver # Tre krøniker som alle bygger på samme eldre krønike|En lov om hva folk hadde lov til å spise og ha på seg|Et maleri fra 1800-tallet og en moderne spillefilm # Tre uavhengige kildetyper belyser helse, økonomi og landskap. Peker de samme vei, står svaret støtt.
5 # En nettside skriver: «Historien er skrevet av vinnerne, derfor kan vi ikke vite noe.» Hva er den beste innvendingen? # Også vinnernes kilder røper mer enn de vil, og taperne etterlot seg spor # Vinnerne hadde ingen grunn til å lyve, så vi kan stole helt på dem|Vi trenger ikke kilder når vi har sunn fornuft|Det er bare krigshistorie som skrives av vinnerne # Kildene er skjeve, men ikke stumme. Vi kan lese dem mot hårene, sammenligne og bruke gjenstander, rettssaker og jordfunn.
5 # Du har formulert: «Hvordan var middelalderen?» Hvilken problemstilling er best å arbeide videre med? # Hvordan endret leien av jord seg i Norge fra 1300 til 1500? # Hvorfor var middelalderen så mye verre enn i dag?|Hva skjedde egentlig i hele Europa fra 500 til 1500?|Var det ikke svartedauden som ødela alt? # Den er avgrenset i tid, sted og tema, den er åpen, og det finnes kilder som kan svare.
34 # Hvilke spørsmål handler om opphavssituasjonen til en kilde? # Hvem laget den?|Når ble den til?|Hvem var den ment for? # Hvilken karakter fikk den på museet?|Er den lettere å lese enn andre kilder? # Opphavssituasjonen er hvem, når, hvor, for hvem og hvorfor.
45 # Hva kan øke tilliten til en beretning? # Avsenderen var selv til stede|Den ble skrevet kort tid etter|En uavhengig kilde forteller det samme # Den er skrevet i et spennende språk|Den passer godt med det vi trodde fra før # Nærhet i tid og rom og uavhengig bekreftelse teller. At noe er spennende eller passer med det vi tror, er ikke et argument.
34 # Hvordan kan tabellen brukes som kilde? # Den viser at leien for jord falt sterkt # Den viser at bøndene ble dårligere til å dyrke|Den viser at kongen ga bort jorden sin|Den viser at det var flere folk i 1500 enn i 1350 # Leien falt til en firedel, og én gård lå øde. Det tyder på færre folk som ville leie. Årsaken må vi finne i andre kilder. # Hva sier tallene, og hva må du legge til selv? # landskyld`,
  P: `1 # En lov kan være både en normativ kilde og en levning. # En lov forteller sikkert hvordan folk oppførte seg.
2 # En partisk kilde kan være nyttig hvis vi stiller riktig spørsmål. # En partisk kilde er verdiløs og må legges bort.
2 # Karbon 14 brukes på noe som har levd, for eksempel trekull og bein. # Karbon 14 brukes til å finne alderen på metall og stein.
3 # Det en kilde ikke nevner, kan også si noe om avsenderen. # Det en kilde ikke nevner, kan vi trygt gå ut fra at ikke fantes.
3 # En andrehåndskilde kan være grundigere enn et øyenvitne. # En førstehåndskilde har alltid rett.
4 # Historikere kan være uenige selv om de bruker de samme kildene. # Hvis to historikere er uenige, må den ene ha forfalsket kildene.
4 # Den samme kilden kan være god til ett spørsmål og dårlig til et annet. # En kilde er enten pålitelig eller upålitelig, uansett hva vi spør om.
5 # Nye spørsmål kan gjøre gamle kilder interessante på nytt. # Når en kilde er brukt én gang, er det ikke mer å hente i den.`,
  B: `1 # problemstilling # det spørsmålet undersøkelsen skal svare på # =
1 # førstehåndskilde # en kilde fra noen som selv var til stede # primærkilde
1 # andrehåndskilde # en kilde som bygger på det andre har fortalt # sekundærkilde
2 # tendens # at en framstilling er farget av avsenderens syn eller hensikt # =
2 # levning # et spor vi bruker til å si noe om situasjonen det ble til i # =
2 # beretning # en kilde brukt til å få vite om det den forteller om # =
3 # normativ kilde # en kilde som sier hvordan noe skal være, som en lov # normative kilder
3 # proveniens # opphavet til en kilde og veien den har tatt siden
3 # representativitet # i hvilken grad en kilde sier noe om flere enn seg selv
3 # kildekritikk # å vurdere hva en kilde kan og ikke kan brukes til # =
4 # dendrokronologi # datering ved hjelp av årringer i tre
4 # anakronisme # å legge noe til en tid der det ikke hører hjemme # =`,
  R: `2 # Sett arbeidet med en historisk undersøkelse i en fornuftig rekkefølge. # Lag en problemstilling|Finn kilder som kan belyse den|Vurder hva hver kilde kan brukes til|Sammenlign kildene og trekk slutninger|Legg fram svaret og si hva som er usikkert # Spørsmålet styrer hvilke kilder du trenger, og vurderingen må komme før slutningene.
4 # Et slag fant sted i 1030. Ordne kildene fra den nærmeste i tid til den fjerneste. # Et skaldedikt av en mann som var med|En kort omtale av en klerk rundt 1070|En kongesaga fra 1230|En lærebok fra 1950 # Nærhet i tid gjør ikke en kilde sann, men avstanden sier noe om hvor mange ledd fortellingen kan ha gått gjennom.`,
  A: `23 # Hvilken kilde passer best til spørsmålet? # Når ble bryggene i byen bygd? = årringer i tømmeret|Hvem fikk arve, etter reglene? = en lovbok|Hva spiste folk på gården? = matrester i avfallslaget|Hva hadde folk i et rikt hjem? = et testamente med eiendeler|Når kom korndyrkingen til dalen? = pollen fra en myr # Velg kilden etter hva du spør om.
45 # Koble kilden til det den er særlig god til å vise. # rettsprotokoll = konflikter mellom vanlige folk|kongens lovbok = idealene til makthaverne|reiseskildring = hva en fremmed la merke til|gravfunn = skikker rundt døden|skattemanntall = hvem som skulle betale # Ingen kilde er god til alt. Rettsprotokollen gir oss stemmer vi ellers sjelden hører, men bare når noe hadde gått galt.`,
  Y: `2 # En kilde brukt som [beretning|levning|fasit] forteller om noe annet enn seg selv, mens en kilde brukt som [levning|beretning|sammendrag] er et spor av situasjonen den ble til i. # Skillet ligger i hvordan vi bruker kilden, ikke i kilden selv.
3 # At kongen måtte gjenta forbudet fire ganger, tyder på at det ble [brutt|glemt av kongen|elsket] av mange. Forbudet er en [normativ|muntlig|uavhengig] kilde. # Gjentatte forbud er et kjent spor av at loven ikke ble fulgt.
4 # To krøniker som begge bygger på en tapt tredje, er ikke [uavhengige|gamle|skriftlige] av hverandre. Derfor gir de [ikke|alltid|dobbelt] sikrere kunnskap sammen enn hver for seg. # Bare uavhengige kilder kan bekrefte hverandre.`,
  M: `3 # Hvilke setninger er tolkning, ikke direkte observasjon av funnet? # Graven er 3,2 meter lang.|*Den døde må ha vært en mektig person.|Det lå 14 glassperler ved halsen.|*Perlene var en gave fra en utenlandsk konge.|Sverdet er 90 centimeter langt. # Mål og antall kan andre kontrollere. Makt og gaver er slutninger vi trekker. De kan være rimelige, men må begrunnes.
4 # Hvilke setninger sier mest om fogdens holdning og minst om hva som faktisk skjedde? # Tinget ble holdt 14. mars på Haugen.|*Det møtte fram en hop uvitende og gjenstridige folk.|Tolv bønder nektet å betale leidangsskatten.|*Slik frekkhet har man aldri før sett.|Saken ble utsatt til juni. # Tid, sted, antall og vedtak kan kontrolleres mot andre kilder. «Uvitende», «gjenstridige» og «frekkhet» er fogdens dom.`,
  S: [
    { g: [1, 2, 3], sp: "Hva slags kilde er dette?", k: ["Skriftlig", "Materiell", "Muntlig"], t: `0 # kirkebok fra 1690-årene
0 # kongebrev med segl
0 # lovbok
0 # dagbok fra en sjøreise
0 # runeinnskrift på en stein # her er det skriften vi bruker, selv om steinen også er en ting
1 # husgrunn under åkeren
1 # øks av flint
1 # skipsvrak med last
1 # møkkhaug med matrester
2 # sagn som er fortalt i bygda
2 # opptak av en gammel fiskers minner
2 # joik lært av besteforeldre
2 # intervju med et tidsvitne`, hint: "Er det ordene, tingen eller fortellingen vi bruker?" },
    { g: [3, 4, 5], sp: "En kjøpmann i Bergen skriver i 1590 et brev der han klager over konkurrentene. Hva kan brevet brukes til?", sp1: "En kjøpmann i Bergen skriver i 1590 et brev der han klager over konkurrentene. Hvor godt egner brevet seg til dette?", k: ["Godt egnet", "Dårlig egnet"], t: `0 # å vise at det var strid mellom kjøpmenn # brevet er selv et spor av striden
0 # å vise hvilke varer han handlet med # det hadde han liten grunn til å lyve om
0 # å vise hvordan en kjøpmann argumenterte # her er brevet en levning
0 # å vise hvem han trodde kunne hjelpe ham # mottakeren røper hvem som hadde makt
1 # å vise at konkurrentene var uærlige # han er part i saken
1 # å vise hva konkurrentene selv mente # deres stemme mangler
1 # å vise hvordan fiskerne levde # de er ikke tema
1 # å vise hvordan handelen var i 1350 # brevet er over 200 år yngre`, hint: "Brevet er partisk. Det gjør det dårlig til noe og godt til noe annet." }
  ],
  K: [
    [kilde("Jeg har reist blant folket i nord i fire uker. De har ikke kirke i vår forstand, og de er redde for min svarte kappe. Deres hus er gode mot kulden. Jeg forstår ikke språket, men tolken sier at de ler av måten jeg går på ski.", "dagbok", "Prest på reise, " + TENKT, "1715"), `2 # Hva er presten førstehåndskilde til? # Sin egen reise og det han selv så # Hva folket trodde på før han kom|Hvordan folk så på kirken hundre år før|Hva folket sa til hverandre når han var gått # Det han så og gjorde, kjenner han selv. Det andre har han bare gjennom tolk eller ikke i det hele tatt.
3 # Hvorfor er tolken viktig når vi vurderer kilden? # Han avgjør hva presten får vite # Han har skrevet dagboken for presten|Han gjør at presten slipper å tolke selv|Han viser at presten kunne språket # Alt folket sier, går gjennom tolken. Han kan ha utelatt, misforstått eller pyntet på noe.
4 # Hvilken setning i kilden er mest troverdig nettopp fordi den ikke er i prestens interesse? # At de ler av skiferdighetene hans # At husene er gode mot kulden|At de er redde for kappen|At de ikke har kirke i hans forstand # Folk skriver sjelden ned at de er blitt ledd av uten at det skjedde. Det kalles gjerne et vitnesbyrd mot egen interesse.
5 # Hva er den største svakheten hvis du vil vite hva folket i nord mente om misjonen? # De kommer aldri selv til orde # Presten var bare en vanlig reisende|Dagboken er for ny til å brukes|Reisen varte i flere uker # Vi får folket sett utenfra. Skal vi nærme oss deres syn, må vi se etter rettssaker, muntlig tradisjon, gjenstander og handlinger.`],
    [kilde("Alle skal komme til kirke på helligdager. Den som blir borte uten grunn, skal bøte. Den som arbeider på en søndag, skal også bøte.", "lov", "Bestemmelse i en lokal lov, " + TENKT, "1100-tallet"), `1 # Hva slags kilde er dette? # En normativ kilde # En muntlig kilde|En reiseskildring|En materiell kilde # Den sier hvordan folk skulle oppføre seg.
3 # Hva kan vi slutte med størst sikkerhet? # Noen med makt ville ha folk i kirken # Alle gikk i kirken hver søndag|Ingen arbeidet på søndager|Folk ble kristne av fri vilje # Loven viser ønsket til dem som lagde den. Bøtene tyder på at ikke alle fulgte det.
5 # Hvilken kilde ville hjulpet deg mest med å finne ut om loven ble fulgt? # Regnskap over innbetalte bøter # En yngre avskrift av den samme loven|En preken om hvor viktig loven er|En nyere kirke på samme sted # Bøtene viser hvem som ble tatt, og hvor ofte. Avskriften og prekenen er like normative som loven.`]
  ],
  rask: `Spørsmålet vi vil svare på # problemstilling # konklusjon|fotnote|kilde
Farget framstilling # tendens # levning|proveniens|datering
Spor av sin egen tid # levning # beretning|tendens|myte
Lover og regler # normativ kilde # muntlig kilde|andrehånd|beretning
Teller årringer # tredatering # karbon 14|pollenprøve|DNA-prøve
Var selv til stede # førstehånd # andrehånd|anonym|normativ
Alder på bein og kull # karbon 14 # årringer|runer|segl
Satt i feil tid # anakronisme # kronologi|tendens|periode`
});

/* ============================== PERIODER ============================== */
FIG.perEuropa = () => F.tidslinje([], { fra: -900, til: 1850, perioder: [[-800, 476, "Antikken", "oransje"], [500, 1500, "Middelalder", "bla"], [1500, 1789, "Tidlig nytid", "gronn"]] });
FIG.perNorge = () => F.tidslinje([[1030, "Stiklestad"], [1349, "Svartedauden", "rod"], [1537, "Reformasjonen", "lilla"]], { fra: 650, til: 1650, perioder: [[800, 1050, "Vikingtid", "oransje"], [1050, 1537, "Middelalder", "bla"]] });
his({
  id: "sf12-periode", navn: "Å dele inn fortiden", ikon: "🗂️", om: "Hvem har laget periodene, og hva skjer hvis vi deler inn på en annen måte?", tips: "Hva er det som endrer seg ved grensen mellom de to periodene?",
  forklar: () => [
    { t: "Ingen våknet en morgen i 1500 og sa: «Nå er middelalderen over.» **Perioder er redskaper** historikere har laget etterpå, for å få oversikt og vise hva som hang sammen. De kunne vært laget annerledes.", f: F.tidslinje([], { fra: -900, til: 1850, perioder: [[-800, 476, "Antikken", "oransje"], [500, 1500, "Middelalder", "bla"], [1500, 1789, "Tidlig nytid", "gronn"]] }) },
    { t: "**Middelalderen** fikk navnet av lærde i renessansen. De beundret antikken og mente at deres egen tid var en ny start. Alt imellom ble «den mellomste tiden». Navnet bærer altså på en dom, og de som levde da, brukte det aldri.", f: F.flyt(["Antikken: idealet", "Tiden imellom: «mørk»", "Vår egen tid: gjenfødelse"], { farger: ["gul", "graa", "gronn"], d: .2 }) },
    { t: "**Kriteriet** bestemmer hvor grensen går. Følger du makten, kan middelalderen slutte med de sterke kongene. Følger du religionen, slutter den i 1517. Følger du hvordan folk flest skaffet seg mat, kan du argumentere for at den varte til 1700-tallet.", f: F.tabell([["Kriterium", "Mulig skille"], ["Politikk", "Vestromerriket faller, 476"], ["Religion", "Luthers teser, 1517"], ["Kommunikasjon", "boktrykk, rundt 1450"], ["Befolkning", "svartedauden, 1349"]]) },
    { t: "**Norge har sine egne grenser.** Vi var aldri en del av Romerriket, så vi får ingen antikk. I stedet har vi jernalder og vikingtid. Middelalderen regnes gjerne fra midten av 1000-tallet til reformasjonen i 1537.", f: FIG.perNorge() },
    { t: "**Og resten av verden?** Kinesisk historie deles ofte inn etter dynastier. I den islamske verden begynner tidsregningen i 622. Tiden vi kaller «mørk» i Vest-Europa, var en blomstringstid i Bagdad. En inndeling passer sjelden overalt.", f: spalter([["Vest-Europa rundt 800", "bla", ["små byer", "få som kunne lese"]], ["Bagdad rundt 800", "gronn", ["en av verdens største byer", "oversettelser og vitenskap"]]]) },
    { t: "**Slik begrunner du en inndeling:** 1. Si hvilket kriterium du bruker. 2. Vis hva som endret seg. 3. Vis hvem det gjaldt for. 4. Nevn hva som fortsatte som før. Alle skiller skjuler en **kontinuitet**, altså noe som varte ved." }
  ],
  H: `476 # Vestromerriket faller # den siste vestromerske keiseren ble avsatt
622 # Muhammed til Medina # den islamske tidsregningen begynner
1030 # Slaget på Stiklestad # Olav Haraldsson falt, et år som ofte brukes som slutt på vikingtiden i Norge
1349 # Svartedauden # pesten kom til Norge
1450 # Boktrykk i Europa # Gutenberg trykte med løse typer i Mainz # 10
1453 # Konstantinopel faller # osmanene tok den østromerske hovedstaden
1492 # Columbus krysser havet # Europa og Amerika kom i varig kontakt
1517 # Luthers teser # kritikken av avlatshandelen satte i gang reformasjonen
1537 # Reformasjonen i Norge # den katolske kirken mistet makten i Norge`,
  Q: `1 # Hvem har bestemt at fortiden skal deles i antikk, middelalder og nytid? # Historikere og lærde i ettertid # De som levde i middelalderen selv|En konge som ga lover om kalenderen|Romerne, da riket deres falt # Periodene er laget etterpå, for å skape oversikt.
1 # Hva er en historisk periode? # Et tidsrom vi mener hører sammen # Et tidsrom på nøyaktig hundre år|Tiden en bestemt konge styrte|Alt som skjedde før skriften kom # Det er noe felles, for eksempel styresett, teknologi eller tro, som gjør at vi samler årene i én periode.
1 # Hva skiller forhistorisk tid fra historisk tid? # Om det finnes skriftlige kilder # Om folk bodde i byer|Om folk trodde på guder|Om det fantes redskaper av metall # Overgangen kommer til ulik tid: i Mesopotamia over 3000 år før den kommer i Norge.
1 # Hvilken periode kommer rett før middelalderen i Norge? # Vikingtiden # Renessansen|Bronsealderen|Opplysningstiden # Vikingtiden regnes gjerne fra rundt 800 til midten av 1000-tallet.
1 # Hva er steinalder, bronsealder og jernalder oppkalt etter? # Materialet i viktige redskaper # Fargen på jordlagene der funnene lå|Navnene på tre folkegrupper|Hvem som styrte landet # Det er teknologi som er kriteriet i denne inndelingen.
2 # Hvorfor får Norge ingen antikk i historiebøkene? # Landet var aldri en del av den gresk-romerske verden # Ingen mennesker bodde i Norge på den tiden|Alle kilder fra den tiden er brent|Norge hadde en antikk, men den er ukjent for de fleste # Antikken betegner kulturen rundt Middelhavet. I Norge var det bronsealder og jernalder på samme tid.
2 # Hvilken hendelse brukes ofte som slutt på middelalderen i Norge? # Reformasjonen i 1537 # Slaget ved Hafrsfjord|Grunnloven i 1814|Magnus Lagabøtes landslov # I 1537 mistet både den katolske kirken og det norske riksrådet makten.
2 # Hvor kommer ordet «middelalder» fra? # Lærde i renessansen, som så på den som en mellomtid # Bønder, som sto midt mellom adelen og trellene i samfunnet|Kirken, som lå midt i byen|Vikingene, som levde i midten av historien # Navnet betyr tiden mellom antikken og de lærdes egen tid.
2 # Hvilket kriterium ligger bak uttrykket «reformasjonstiden»? # Religion # Teknologi|Klima|Folketall # Perioden er avgrenset av en endring i tro og kirke.
2 # Hvilket kriterium ligger bak uttrykket «jernalderen»? # Teknologi # Religion|Styresett|Kunst # Jernet i redskaper og våpen har gitt perioden navn.
2 # Hva kalles det når noe varer ved, selv om perioden skifter? # Kontinuitet # Kronologi|Brudd|Revolusjon # Historikere ser etter både brudd og kontinuitet.
3 # Folk flest i Norge dyrket jorden på omtrent samme måte i 1450 og i 1600. Hva viser det om skillet mellom middelalder og nytid? # Skillet passer bedre for makt og tro enn for hverdagslivet # Skillet er flyttet fordi bøndene protesterte|Det skjedde ingen viktige endringer mellom 1450 og 1600|Bøndene levde egentlig fortsatt i steinalderen # En periodegrense gjelder alltid noe bestemt. Kirke og styring endret seg raskt, jordbruket langsomt.
3 # Hvorfor kan 1349 være et bedre skille enn 1537 for en som studerer norsk bosetting? # Fordi pesten endret folketallet og hvor folk bodde # Fordi 1349 er lettere å huske enn 1537 for de fleste elever|Fordi reformasjonen egentlig aldri nådde Norge|Fordi kildene slutter i 1349 # Med befolkning som kriterium er pesten det store bruddet. Mange gårder ble liggende øde i lang tid.
3 # Hvorfor er året 476 et omstridt skille? # Livet gikk videre som før for mange, og riket i øst besto # Fordi ingen vet hvilket århundre det skjedde i|Fordi Romerriket ble større og fikk flere provinser etter 476|Fordi keiseren i vest aldri hadde eksistert # Keiseren i vest hadde mistet mye av makten lenge før. I øst levde Romerriket videre til 1453.
3 # Hva mener vi med at uttrykket «den mørke middelalderen» er normativt? # Det feller en dom, ikke bare en beskrivelse # Det gjelder bare for lovgivningen|Det handler om hvor mye sol det var i Europa|Det er skrevet av samtidige øyenvitner # «Mørk» sier at perioden var dårlig. Moderne historikere peker på universiteter, katedraler, vannmøller og handel, og bruker sjelden uttrykket.
3 # Vikingtiden sies ofte å begynne i 793. Hva slags kriterium er det? # En hendelse sett fra dem som ble angrepet # Et skifte i hva folk dyrket på gårdene i Norge|En ny religion i Skandinavia|En lov gitt av en norsk konge # I 793 ble klosteret Lindisfarne plyndret. For folk i Skandinavia var ikke det året noe tydelig brudd, og seil og skip var utviklet før det.
4 # En historiker foreslår å kalle hele tiden fra 1000 til 1750 i Norge «det gamle bondesamfunnet». Hva er styrken ved det? # Det viser hva som var likt for folk flest # Det viser nøyaktig når kongene skiftet|Det skiller tydelig mellom katolsk og luthersk tid|Det passer for alle land i verden # Kriteriet er hvordan de fleste levde. Prisen er at store endringer i makt og tro blir usynlige.
4 # Hva er svakheten ved å bruke regjeringstiden til konger som inndeling? # Folks hverdag endret seg sjelden når kongen skiftet # Vi vet ikke navnet på noen konger før 1814|Kongene levde for lenge til at inndelingen kan gi oversikt|Inndelingen blir for lik den kinesiske # Kongerekken gir faste årstall, men sier lite om økonomi, tro og hverdag.
4 # Noen historikere har spurt: Hadde kvinner en renessanse? Hva er poenget med spørsmålet? # En periode kan være en gullalder for noen og ikke for andre # Det fantes ingen kvinner i de italienske byene|Renessansen er en periode menn ikke deltok i|Kvinner levde lenger enn menn og fikk derfor en egen periode # Mange kvinner fikk ikke del i utdanningen og makten som gjør at vi hyller perioden. Hvem vi ser på, avgjør om grensen gir mening.
4 # Hvorfor passer ordet «middelalder» dårlig om Kina rundt år 1000? # Kina lå ikke mellom en antikk og en renessanse slik Europa gjorde # Kina hadde ikke noen skrift som folk kunne beskrive sin egen tid med|Kina var på den tiden en del av Romerriket|Kina hadde ingen historie før Marco Polo kom # Navnet er laget for europeisk historie. I Kina var dette Song-dynastiet, med store byer, trykte bøker og papirpenger.
5 # Du skal dele inn historien etter hvordan mennesker sprer informasjon. Hvilken inndeling følger dette kriteriet? # Muntlig tid, skrifttid, trykketid og digital tid # Steinalder, bronsealder, jernalder og nåtid|Hedensk tid, katolsk tid, luthersk tid og livssynsåpen tid|Romersk tid, føydal tid, enevelde og demokrati # De tre andre følger redskaper, religion og makt. Kommunikasjon gir helt andre grenser.
5 # En elev skriver: «I 1537 sluttet nordmenn å tro på helgener.» Hva er den beste kommentaren? # Du gjør en periodegrense til en brå endring i folks tro # Du har skrevet feil århundre for reformasjonen|Du burde ha skrevet at de begynte å tro på helgener|Du har rett, for loven ble endret det året # Styret av kirken endret seg raskt. Folks tro endret seg over flere generasjoner. Et årstall i en bok er ikke det samme som et brudd i livet til folk.
5 # Hvem vil ha størst nytte av inndelingen «før 1492 og etter 1492»? # En som studerer kontakt mellom kontinentene # En som studerer norske stavkirker|En som studerer det athenske demokratiet|En som studerer jernutvinning i Trøndelag i jernalderen # Etter 1492 flyttet mennesker, planter, dyr og sykdommer mellom verdensdeler som hadde vært adskilt.
5 # Om hundre år skal historikere gi navn til vår egen tid. Hva sier det mest om? # Hva de som gir navnet, synes er viktig # Hvilket navn vi selv brukte om den|Hvilket navn som er det eneste objektivt riktige|Hvor mange kriger det var i perioden # Navnet kan peke på klima, teknologi, fred eller noe vi ikke ser selv. Perioder forteller også om dem som lager dem.
34 # Hvilke av disse er kriterier for å dele inn historien? # styresett|teknologi|religion|befolkning # hvor morsom perioden er å lese om|hvor mange sider læreboka har # Kriteriet må være noe som kan ha endret seg i samfunnet.
45 # Hvilke spørsmål bør du stille når noen foreslår en ny inndeling? # Hvilket kriterium bygger den på?|Hvem og hvor passer den for?|Hva er likt på begge sider av grensen? # Er årstallet et rundt tall?|Er periodene like lange? # En god inndeling trenger verken runde tall eller like lange biter. Den må si hva som endret seg, og for hvem.`,
  P: `1 # Perioder er laget av historikere i ettertid. # Folk i middelalderen kalte sin egen tid middelalderen.
2 # Vikingtiden er en periode i nordisk historie. # Vikingtiden er en periode i kinesisk historie.
2 # Jernalderen i Norge varte også mens Romerriket var på sitt største. # Jernalderen i Norge var over før Romerriket ble til.
3 # En periodegrense kan passe for politikken og dårlig for hverdagslivet. # Når en periode slutter, endrer alt i samfunnet seg samtidig.
3 # Middelalderen hadde universiteter, vannmøller og langveis handel. # I middelalderen skjedde det ingen utvikling på tusen år.
4 # Ulike kriterier gir ulike perioder. # Det finnes én riktig inndeling som alle historikere er enige om.
4 # Samisk historie kan trenge andre periodegrenser enn historien til den norske kongemakten. # Alle folk i Norge har hatt de samme periodene.
5 # Navnet på en periode kan påvirke hva vi leter etter i den. # Navnet på en periode har ingen betydning for hvordan vi tenker om den.`,
  B: `1 # periode # et tidsrom historikere mener hører sammen # =
1 # antikken # den gresk-romerske kulturen fra rundt 800 f.Kr. til rundt 500 e.Kr. # =
1 # middelalder # navnet på tiden mellom antikken og renessansen # middelalderen
2 # kontinuitet # at noe fortsetter omtrent som før # =
2 # brudd # en endring som skiller det gamle fra det nye # =
2 # kronologi # rekkefølgen ting skjedde i
2 # forhistorisk tid # tiden før det finnes skriftlige kilder # forhistorie
3 # periodisering # å dele inn fortiden i tidsrom # =
3 # kriterium # det man bruker som grunnlag for å skille mellom to ting # =
3 # eurosentrisme # å bruke Europa som målestokk for hele verden # eurosentrisk
4 # dynasti # en rekke herskere fra samme familie # =`,
  R: `1 # Ordne periodene i norsk historie. Den eldste skal først. # steinalder|bronsealder|jernalder|middelalder|unionstid med Danmark # Vikingtiden er den siste delen av jernalderen.
2 # Ordne periodene i europeisk historie. Den eldste skal først. # antikken|tidlig middelalder|høymiddelalder|renessansen|opplysningstiden # Renessansen overlapper med senmiddelalderen, særlig i Italia.
4 # Slik kan du begrunne en egen periodeinndeling. Sett stegene i rekkefølge. # Velg et kriterium, for eksempel befolkning|Finn ut når det du valgte, endret seg mest|Plasser grensene ved de endringene|Gi periodene navn som passer til kriteriet|Forklar hva inndelingen din ikke får fram # Kriteriet må komme først, ellers blir grensene tilfeldige.`,
  A: `23 # Koble skillet til kriteriet det bygger på. # 1349, svartedauden = befolkning|1517, Luthers teser = religion|rundt 1450, boktrykk = kommunikasjon|476, siste keiser i vest = politisk makt|rundt 500 f.Kr., jern tas i bruk i Norge = redskaper # Spør hva som endret seg akkurat da.
45 # Hvem ville kanskje foreslått dette skillet? # en som studerer bosetting og ødegårder = 1349|en som studerer unionen med Danmark = 1380 og 1814|en som studerer bøker og lesing = rundt 1450|en som studerer norske helgener = 1031 og 1537|en som studerer kontakt over Atlanteren = 1492 # Interessen til forskeren styrer hvilke brudd som synes viktigst.`,
  Y: `2 # De som levde rundt år 1200, sa ikke at de levde i [middelalderen|nåtiden|byen]. Navnet kom i [renessansen|vikingtiden|antikken], da lærde ville knytte seg til [antikken|vikingene|kirken]. # Navnet sier like mye om dem som ga det, som om perioden.
4 # Når vi legger vekt på hva som endret seg, ser vi etter [brudd|kontinuitet|tendens]. Når vi legger vekt på hva som varte ved, ser vi etter [kontinuitet|brudd|anakronismer]. # Begge deler finnes ved nesten alle periodegrenser.`,
  M: `4 # Hvilke setninger begrunner en periodegrense ved 1537? # Året er lett å huske.|*Norge mistet riksrådet og ble tettere styrt fra Danmark.|Det var vinter i store deler av landet.|*Kirkens jord ble tatt over av kongen.|*Gudstjenesten skulle holdes på dansk i stedet for latin. # En begrunnelse må vise en endring som betød noe for samfunnet.`,
  S: [
    { g: [2, 3, 4], sp: "Hvilket kriterium bygger skillet eller navnet på?", sp1: "Hvilket kriterium bygger dette på?", k: ["Teknologi", "Religion", "Politisk makt"], t: `0 # bronsealderen
0 # tiden før og etter boktrykket
0 # jernalderen
0 # tiden før og etter seilskipene
1 # reformasjonstiden
1 # katolsk tid i Norge
1 # tiden før og etter kristningen
1 # den hedenske tiden
2 # eneveldet
2 # Kalmarunionen
2 # den romerske republikken
2 # tiden under Karl den store`, hint: "Er det redskaper, tro eller styring som gir perioden navn?" },
    { g: [3, 4, 5], sp: "Norge før og etter 1537: Er dette brudd eller kontinuitet?", k: ["Brudd", "Kontinuitet"], t: `0 # Biskopene mistet plassen i riksstyret. # riksrådet ble oppløst
0 # Klostrene ble lagt ned.
0 # Kongen tok over jorden til kirken.
0 # Helgenene skulle ikke lenger dyrkes.
1 # De fleste levde fortsatt av jordbruk og fiske.
1 # Mange bønder leide fortsatt jorden de dyrket.
1 # Folk gikk til den samme kirkebygningen som før.
1 # Landet hadde fortsatt konge i København. # unionen var gammel, selv om Norges plass i den ble svakere`, hint: "Ble dette annerledes rundt 1537, eller fortsatte det som før?" }
  ],
  K: [
    [kilde("Etter at romernes herlighet falt sammen, lå mørket over verden i mange hundre år. Først i vår egen tid har menn igjen lært å skrive som Cicero og å bygge som de gamle. La oss glemme de århundrene som ligger mellom.", "brev", "Lærd mann i Firenze, " + TENKT, "1430"), `2 # Hvilken periode er det han kaller mørk? # Middelalderen # Antikken|Hans egen tid|Bronsealderen # Han sikter til tiden mellom Romerrikets fall og sin egen tid.
3 # Hvorfor er dette en god kilde til renessansen, men en dårlig kilde til middelalderen? # Den viser hvordan han ville framstille sin egen tid # Den er skrevet på latin, som ingen brukte i middelalderen|Den ble skrevet lenge før middelalderen begynte|Den gir nøyaktige tall for begge perioder # Som beretning om middelalderen er den full av fordommer. Som levning av selvbildet i renessansen er den svært god.
5 # Hva slags historiebruk er dette? # Han gjør fortiden mørk for at hans egen tid skal virke lys # Han advarer mot å beundre fortiden for mye|Han prøver å forstå middelalderen på dens egne premisser|Han vil vise at ingenting har endret seg siden Roma # Den som deler inn historien, plasserer også seg selv i den.`]
  ],
  rask: `Laget i ettertid # perioder # kilder|runer|levninger
Noe varer ved # kontinuitet # brudd|tendens|revolusjon
Noe nytt tar over # brudd # kontinuitet|kronologi|dynasti
476 # Roma faller # Columbus|boktrykk|svartedauden
1349 i Norge # svartedauden # reformasjonen|Stiklestad|enevelde
1537 i Norge # reformasjonen # kristningen|svartedauden|landsloven
1492 # Columbus # Luther|Snorre|Augustus
Etter materialet # jernalder # antikken|enevelde|renessanse`
});

/* ============================== JORDBRUKET ============================== */
FIG.jordKart = () => F.kart("verden", { utsnitt: [-45, -125, 60, 155], tekst: [["hvete, bygg", 34, 44, "brun"], ["ris, hirse", 31, 110, "gronn"], ["mais", 18, -98, "oransje"], ["potet", -14, -72, "lilla"], ["sorghum", 11, 22, "rod"], ["taro", -6, 143, "bla"]] });
FIG.jordFolk = () => F.tabell([["", "Jegere og samlere", "De første bøndene"], ["Mat", "mange slags", "mest korn"], ["Land per person", "mye", "lite"], ["Arbeid", "varierte med årstiden", "tungt og ensformig"], ["Lager", "lite", "korn til vinteren"]]);
his({
  id: "sf12-jordbruk", navn: "Fra jakt til jordbruk", ikon: "🌾", om: "Den største endringen i menneskenes historie, og hva den kostet.", tips: "Tenk på hva som skjer når mange mennesker kan bo på samme sted hele året.",
  forklar: () => [
    { t: "I nesten hele historien har mennesker levd av **jakt, fangst, fiske og sanking**. For rundt 11 000 år siden, etter siste istid, begynte folk i Midtøsten å dyrke korn og holde dyr. Over noen tusen år skjedde det samme flere andre steder, uavhengig av hverandre.", f: FIG.jordKart() },
    { t: "**Domestisering** betyr å gjøre ville planter og dyr tamme ved å velge ut de beste til å formere seg. Vilt korn drysser frøene på bakken. Folk høstet de aksene som holdt på kornet, og sådde av dem. Etter mange generasjoner trengte kornet mennesker, og mennesker trengte kornet.", f: F.flyt(["Folk sanker vilt korn", "De sår av de beste aksene", "Kornet blir større og lettere å høste", "Åkeren gir mer mat per mål", "Flere kan leve på samme sted"], { farger: ["brun", "gronn", "gronn", "oransje", "bla"] }) },
    { t: "**Hvorfor det endret samfunnet:** Korn kan lagres. Et lager kan deles ut, skattlegges, stjeles og forsvares. Noen kunne leve av annet enn å skaffe mat: håndverkere, prester, krigere og skrivere. Med overskuddet kom også **sosiale forskjeller**.", f: F.flyt(["Overskudd av mat", "Lager og eiendom", "Arbeidsdeling", "Rike og fattige, ledere og undersåtter"], { farger: ["oransje", "brun", "bla", "rod"] }) },
    { t: "**Var det et framskritt?** Skjeletter viser at mange tidlige bønder var lavere, hadde dårligere tenner og ble oftere syke enn jegerne før dem. Kosten var ensidig, og sykdommer smittet lett når folk og dyr bodde tett. Likevel vant jordbruket fram, for det kunne fø flere.", f: FIG.jordFolk() },
    { t: "**I Norge** kom de første spredte forsøkene rundt 4000 f.Kr., ved Oslofjorden. Det tok over 1500 år før jordbruket for alvor slo gjennom. Mange steder var fiske, jakt og sanking like viktig, og blandingen av åker, dyr, utmark og sjø varte helt til vår tid.", f: F.tidslinje([[-9500, "Første bønder i Midtøsten", "oransje"], [-4000, "Første forsøk i Norge", "gronn"], [-2400, "Jordbruket slår gjennom i Norge", "bla"]], { fra: -10500, til: 500 }) },
    { t: "**Bærekraft er et gammelt problem.** I Mesopotamia ga vanning salt i jorden, så hveten måtte vike for bygg, og avlingene sank. Skog ble hogd og brent til åker og beite. Vanlig feil: å tro at mennesker levde i balanse med naturen helt til fabrikkene kom.", f: F.flyt(["Åkeren vannes i varmt og tørt klima", "Vannet fordamper", "Saltet blir igjen i jorden", "Avlingene synker"], { farger: ["bla", "oransje", "graa", "rod"] }) }
  ],
  H: `-9500 # Første bønder i Midtøsten # folk i den fruktbare halvmåne begynte å dyrke korn # 1000
-4000 # Første forsøk i Norge # de første sporene av jordbruk ved Oslofjorden # 300
-3300 # Skrift i Mesopotamia # sumererne begynte å føre regnskap med tegn i leire # 200
-2400 # Gjennombrudd i Norge # jordbruket slo gjennom i store deler av Sør-Norge # 200
-500 # Jernet kommer # jern ble tatt i bruk til redskaper i Norge # 100
1100 # Hjulplog i Nord-Europa # tung hjulplog og treskifte ga større avlinger i Nord-Europa # 100
1349 # Svartedauden # folketallet stupte, og mange åkrer i Norge ble til beite
1750 # Poteten til Norge # de første begynte å dyrke poteter i Norge # 15`,
  Q: `1 # Hva levde mennesker av før jordbruket? # Jakt, fangst, fiske og sanking # Handel med korn og husdyr mellom byer|Fiskeoppdrett og skogbruk|Husdyr, men ikke korn # Dette var levemåten i det aller meste av menneskenes historie.
1 # Hvor finner vi de eldste sporene av korndyrking? # I Midtøsten # I Norge|I Australia|I England # Området kalles ofte den fruktbare halvmåne og går i en bue fra Israel, Palestina og Jordan gjennom Syria og det sørlige Tyrkia til Irak og Iran.
1 # Hva betyr domestisering? # Å gjøre ville planter og dyr tamme # Å flytte rundt med dyr mellom flere beiter|Å bygge hus av tre og leire|Å brenne skog for å jage dyr # Mennesker velger ut hvilke planter og dyr som får formere seg.
1 # Hva gjorde jordbruket det lettere å gjøre? # Å bo på samme sted hele året # Å leve uten å arbeide|Å slippe unna alle sykdommer|Å spise mer variert enn jegerne # Åkeren og lageret bandt folk til stedet.
1 # Hvilken av disse plantene ble først dyrket i Amerika? # Mais # Hvete|Ris|Bygg # Mais ble utviklet i det som nå er Mexico. Hvete og bygg kommer fra Midtøsten, ris fra Kina.
2 # Hva ble mulig da jordbruket ga overskudd? # At noen levde av andre yrker # At alle kunne slutte å arbeide|At folk kunne klare seg uten vann|At dyrene kunne stelle seg selv # Et overskudd av mat betyr at noen kan være håndverkere, prester, soldater eller skrivere.
2 # Hva viser skjeletter av mange tidlige bønder sammenlignet med jegere? # Lavere høyde og dårligere tenner # Større høyde, færre skader og bedre tenner|Ingen forskjell i helse|At bøndene aldri ble syke # Ensidig kornkost, hardt arbeid og smitte satte spor.
2 # Når kom de første forsøkene med jordbruk i Norge? # Rundt 4000 f.Kr. # Rundt 10 000 f.Kr.|Rundt 500 e.Kr.|Rundt 1000 e.Kr. # De eldste sporene er ved Oslofjorden. Det tok lang tid før jordbruket ble vanlig.
2 # Hva er svedjebruk? # Å brenne skog og så i asken # Å la jorden hvile hvert tredje år|Å lede vann til åkeren i grøfter|Å dyrke korn på bratte terrasser # Asken gjødslet jorden i noen år. Så flyttet man til et nytt område.
2 # Hva betyr treskifte? # Åkeren deles i tre, og én del hviler hvert år # Tre familier bytter gårder hvert år|Man sår og høster tre ganger på samme sted hvert år|Trærne hugges hvert tredje år # Systemet ble vanlig i store deler av Nord-Europa i middelalderen og ga mer mat enn å la halvparten hvile.
2 # Hva var utmark på en norsk gård? # Skog, fjell og beite utenfor åkeren # Den beste åkeren nærmest husene|Jorden gården leide ut til byen|Tunet mellom husene # Utmarka ga beite, fôr, ved, tømmer, vilt og bær, og var avgjørende i Norge.
3 # Hvorfor vokste folketallet raskere etter overgangen til jordbruk? # Åkrer kunne fø flere på et lite område # Jordbruket gjorde at folk levde mye lenger|Bøndene sluttet å bli syke av smitte|Jegere og samlere fikk ikke barn # Mer mat per mål og kortere tid mellom fødslene ga vekst, selv om helsen ofte ble dårligere.
3 # Hvorfor er korn lettere å skattlegge enn bær og vilt? # Det høstes samtidig og kan måles og lagres # Det smaker bedre enn bær og vilt|Det vokser bare på kongens jord|Det kan ikke spises av den familien som dyrker det # Skatteinnkrevere trenger noe som er synlig, delbart og kan fraktes. Korn passer godt til det, og det er en grunn til at mange tidlige stater bygde på korn.
3 # Hva var hovedproblemet med kunstig vanning i Mesopotamia over tid? # Salt samlet seg i jorden # Elvene tørket ut for alltid|Kornet vokste for høyt|Jorden ble for kald # Når vann fordamper, blir saltet igjen. Bygg tåler salt bedre enn hvete, og tok derfor over.
3 # Hvorfor ble husdyr og fiske viktigere enn korn mange steder i Norge? # Kort sommer og lite dyrkbar jord # Kongen forbød folk å dyrke korn der|Folk hadde aldri sett korn|Jorden tilhørte jegerne # Klimaet gjør kornavlingen usikker. Gress, utmark og hav var tryggere.
3 # Jordbruket oppsto flere steder uavhengig av hverandre. Hva taler det for? # At det ikke skyldtes én oppfinner # At folk reiste jevnlig over Stillehavet|At alle steder hadde de samme plantene|At jordbruket kom før siste istid # Når det samme skjer i Midtøsten, Kina, Mexico og Andesfjellene, må vi lete etter felles forhold, som mildere og mer stabilt klima.
4 # Historikere kaller det gjerne den neolittiske revolusjonen. Hva er en god innvending mot ordet revolusjon? # Overgangen tok flere tusen år # Den fikk ingen følger for samfunnet|Den ble stanset av konger og prester|Den skjedde bare i ett land # Følgene var revolusjonerende, men for dem som levde, var endringen for langsom til å merkes.
4 # Göbekli Tepe i Tyrkia har store steinmonumenter fra rundt 9500 f.Kr., bygd av folk som stort sett levde av jakt og sanking. Hva utfordrer det? # Tanken om at jordbruk måtte komme før store byggverk # Tanken om at det bodde mennesker i Tyrkia i eldre steinalder|Tanken om at jegere kunne samarbeide|Tanken om at korn kommer fra Midtøsten # Kanskje kom fellesskapet og ritualene først, og behovet for mat til mange var med på å drive fram dyrkingen.
4 # Hvorfor er det vanskelig å gå tilbake til jakt når jordbruket først har økt folketallet? # Landet kan ikke lenger fø så mange uten åker # Dyrene har lært seg å unngå mennesker|Jakt ble forbudt i alle de første byene|Folk hadde glemt at det fantes ville dyr i skogen # Det kalles gjerne en felle: hvert steg er fornuftig, men veien tilbake blir stengt av at vi er blitt flere.
4 # Hva er sammenhengen mellom jordbruk og nye epidemier? # Folk bodde tett sammen med dyr og avfall # Korn inneholder bakterier som gir pest|Bønder sluttet å drikke vann|Jegere spredte smitte til åkrene når de gikk forbi # Flere sykdommer har sprunget over fra dyr til mennesker, og i tette samfunn kan de holde seg gående.
5 # To elever diskuterer om jordbruket var «menneskenes største feil». Hvilket argument støtter påstanden? # De første bøndene fikk tyngre arbeid og dårligere helse # Overskuddet gjorde skrift, byer og vitenskap mulig|Jordbruket kan fø milliarder av mennesker|Åkeren gjorde det mulig å lagre mat til dårlige år # De tre andre er argumenter for at jordbruket var et framskritt. Svaret avhenger av om du ser på enkeltmennesket den gangen eller på menneskeheten over lang tid.
5 # En dal blir avskoget for å gi beite. Noen generasjoner senere er jorden vasket bort av regnet. Hva er det mest presise å kalle dette? # En utilsiktet virkning av en fornuftig handling # Et bevis på at folk ikke brydde seg om barna sine|En naturkatastrofe uten sammenheng med mennesker|Et eksempel på at beite alltid er skadelig # De som ryddet, løste et reelt problem. Følgene viste seg først mye senere. Mønsteret er kjent også i dag.
5 # Hva kan historien om saltet i Mesopotamia brukes til i en samtale om bærekraft i dag? # Å vise at en løsning kan skape et nytt problem over tid # Å bevise at all vanning må forbys|Å vise at mennesker aldri har lært noe av feil i historien|Å bevise at klimaet er det samme som før # Historien gir ingen oppskrift, men den trener blikket for langsomme virkninger.
5 # Hvilken påstand om overgangen til jordbruk er for bastant? # Jordbruket oppsto bare fordi klimaet endret seg # Klimaet kan ha gjort dyrking lettere|Flere forhold virket trolig sammen|Overgangen så ulik ut fra sted til sted i verden # «Bare» er faresignalet. Klima, folketall, nysgjerrighet og sosiale behov kan alle ha spilt inn.
34 # Hva var vanlige følger av jordbruket? # flere mennesker på samme sted|større sosiale forskjeller|nye yrker # kortere arbeidsdager for alle|slutt på krig og konflikt # Overskudd og eiendom ga både muligheter og ulikhet.
45 # Hvilke kilder kan fortelle oss om de første bøndene? # pollen fra myr og innsjø|skjeletter|kornrester i leirkar # brev fra bønder til hverandre|avisartikler fra perioden # Skriften kom først flere tusen år senere.
4 # Hva er den viktigste forskjellen tabellen viser mellom de to levemåtene? # Bøndene kunne være flere, men spiste mer ensidig # Bøndene hadde mer fritid, mer land og bedre mat enn jegerne|Jegerne hadde større lagre enn bøndene|Jegerne spiste mest korn # Bøndene trengte lite land per person, og derfor kunne de bli mange. Prisen var ensidig mat og tungt arbeid. # Les en rad om gangen, og spør hva den betyr for folketall og helse. # jordFolk`,
  P: `1 # Jordbruket oppsto flere steder i verden. # Jordbruket ble oppfunnet i Norge og spredte seg derfra.
2 # Korn kan lagres, og det gjorde det mulig å samle rikdom. # Korn må spises samme dag, så ingen kunne samle rikdom.
2 # Fiske og jakt var fortsatt viktig i Norge etter at jordbruket kom. # Nordmenn sluttet å jakte og fiske da jordbruket kom.
3 # De første bøndene hadde ofte dårligere helse enn jegerne før dem. # Alle fikk bedre helse da de begynte å dyrke korn.
3 # Mennesker endret naturen lenge før industrien kom. # Mennesker påvirket ikke naturen før fabrikkene kom.
4 # Treskifte og hjulplog ga større avlinger i middelalderens Europa. # Jordbruket i Europa var helt uendret fra antikken til 1700.
4 # Mange tidlige stater vokste fram der folk dyrket korn. # De tidligste statene vokste fram blant folk som bare levde av jakt.
5 # Overgangen til jordbruk hadde både vinnere og tapere. # Overgangen til jordbruk var en fordel for alle som levde da.`,
  B: `1 # jordbruk # å dyrke planter og holde dyr for å skaffe mat # =
1 # sanking # å samle ville planter, bær, skjell og røtter # =
1 # overskudd # det som blir igjen når alle har fått det de trenger # =
2 # domestisering # å gjøre ville arter tamme gjennom utvalg # domestisere
2 # arbeidsdeling # at folk spesialiserer seg på ulike oppgaver # =
2 # utmark # skog, fjell og beite utenfor den dyrkede jorden # =
2 # svedjebruk # å brenne skog og så korn i asken # svibruk
3 # treskifte # å la en tredel av åkeren hvile hvert år # trevangsbruk
3 # yngre steinalder # perioden da folk begynte å dyrke jorden # neolitikum
3 # sosial lagdeling # at noen har mer makt, rikdom og ære enn andre
4 # bærekraft # å dekke behov i dag uten å ødelegge for dem som kommer etter # =`,
  R: `2 # Hvordan kunne jordbruk føre til sosiale forskjeller? Sett leddene i rekkefølge. # Åkeren gir mer mat enn familien trenger|Overskuddet blir lagret|Noen får kontroll over lageret|De som styrer lageret, kan kreve lydighet # Hvert ledd bygger på det forrige. Uten lager blir det vanskelig å samle makt på denne måten.
4 # Slik kan jordbruk bli en felle. Sett leddene i rekkefølge. # Folk dyrker litt korn ved siden av jakten|Mer mat gjør at flere barn vokser opp|Det blir for mange til at jakten holder|Alle må dyrke mer for å bli mette # Ingen valgte hele utviklingen. Hvert steg var svar på det forrige.`,
  A: `12 # Koble planten til området der den først ble dyrket. # hvete = Midtøsten|ris = Kina|mais = Mexico|potet = Andesfjellene|sorghum = Afrika # Det meste vi spiser, har en lang reise bak seg.
34 # Koble sporet til det det kan fortelle. # hull i tennene = kosten hadde mye stivelse|pollen fra korn = skog er blitt til åker|slitte ryggvirvler = hardt kroppsarbeid|store krukker = mat ble lagret|bein av sau og geit = folk holdt husdyr # Slik setter arkeologer sammen et bilde uten skriftlige kilder.`,
  Y: `2 # Da folk begynte å velge ut de beste frøene, ble plantene [domestisert|utryddet|fredet]. Det ga et [overskudd|underskudd|forbud] som gjorde det mulig for noen å leve av [håndverk|jakt alene|sanking]. # Overskuddet er nøkkelen til arbeidsdelingen.
4 # Jordbruket ga [flere|færre|større] mennesker, men mange av dem fikk [dårligere|bedre|samme] helse. Derfor avhenger svaret på om det var et framskritt, av hvilket [kriterium|årstall|land] vi bruker. # Framskritt for hvem, og målt i hva?`,
  S: [
    { g: [1, 2, 3], sp: "Kjennetegner dette mest jegere og samlere eller bønder?", k: ["Jegere og samlere", "Bønder"], t: `0 # flytter etter dyr og årstider
0 # eier lite og bærer det med seg
0 # variert kost med vilt, fisk og planter
0 # små grupper med få faste ledere
1 # lagrer korn til vinteren
1 # bygger hus for mange år
1 # holder sauer og geiter
1 # arver jord etter foreldrene
1 # bruker plog eller hakke`, hint: "Hvem trenger å være på samme sted hele året?" },
    { g: [3, 4, 5], sp: "Var jordbruket et framskritt? Sorter argumentene.", k: ["Taler for", "Taler mot"], t: `0 # Det kunne fø mange flere mennesker. # flere liv ble mulig
0 # Lagret mat hjalp i dårlige tider. # et lager gir trygghet
0 # Overskuddet ga rom for skrift og håndverk. # arbeidsdelingen krevde overskudd
0 # Folk kunne bygge varige hus og samfunn. # fast bosetting
1 # Kosten ble mer ensidig. # mye korn, lite variasjon
1 # Smitte spredte seg lettere. # tett bosetting med dyr
1 # Noen fikk makt over maten til andre. # ulikheten økte
1 # Arbeidet ble tyngre for mange. # skjelettene viser slitasje
1 # Én dårlig avling kunne gi hungersnød. # mange var avhengige av få planter`, hint: "Taler argumentet for at livet ble bedre, eller for at noe gikk tapt?" }
  ],
  X: [[[1, 2, 3, 4, 5], .9, landK("verden", `12 # MX # Her ble mais først dyrket. Trykk på landet. # Mais ble utviklet av en villplante i det som nå er Mexico.
12 # PE # I Andesfjellene her ble poteten dyrket tidlig, og her lå senere sentrum i Inkariket. Trykk på landet. # Poteten kommer fra høylandet i Andes. Inkarikets hovedstad Cusco ligger i Peru.
23 # CN # Her ble ris og hirse først dyrket. Trykk på landet. # Ris langs Chang Jiang og hirse langs Huang He, begge i Kina.
34 # IQ # Slettelandet mellom Eufrat og Tigris fikk problemer med salt i jorden. Trykk på landet der det meste av slettelandet ligger. # Mesopotamia ligger stort sett i det som nå er Irak. # 8 -12 52 80
45 # TR # Her ligger Göbekli Tepe, store steinmonumenter fra rundt 9500 f.Kr. Trykk på landet. # Göbekli Tepe ligger sørøst i Tyrkia. # 8 -12 52 80`)]],
  rask: `Første bønder # Midtøsten # Norge|Australia|England
Gjøre arter tamme # domestisering # sanking|vanning|gjødsling
Brenne og så i asken # svedjebruk # treskifte|gjeting|vanning
En tredel hviler # treskifte # svedjebruk|sanking|utmark
Mer mat enn man trenger # overskudd # skatt|utmark|avgift
Mais kommer fra # Mexico # Egypt|Kina|Hellas
Ris kommer fra # Kina # Peru|Norge|Mexico
Skog og fjellbeite # utmark # innmark|tun|allmue`
});

/* ============================== ELVEKULTURENE ============================== */
FIG.elveKart = () => F.kart("asia", { utsnitt: [12, 27, 45, 122], elver: ["Nilen", "Eufrat", "Tigris", "Indus", "Huang He"], tekst: [["Egypt", 24, 29, "oransje"], ["Mesopotamia", 34.5, 41.5, "rod"], ["Induskulturen", 24, 74, "gronn"], ["Kina", 32, 112, "lilla"]] });
his({
  id: "sf12-elvekultur", navn: "De første rikene", ikon: "🏺", om: "Hvorfor vokste byer, skrift og stater fram langs de store elvene?", tips: "Tenk på hva som må til for at mange tusen mennesker skal kunne leve tett sammen.",
  forklar: () => [
    { t: "Mellom 3500 og 1500 f.Kr. vokste de første storsamfunnene fram langs elver: **Eufrat og Tigris**, **Nilen**, **Indus** og **Huang He**. Flommen la igjen fruktbart slam, og vannet kunne ledes ut på åkrene. Elva var også vei for båter og varer.", f: FIG.elveKart() },
    { t: "**Kanaler og diker** krevde at mange arbeidet sammen. Noen måtte planlegge, telle og bestemme. Slik ble vann, korn og makt knyttet sammen. Tidligere mente noen at vanningen alene skapte statene. I dag regner de fleste med flere årsaker: handel, krig, religion og befolkningsvekst.", f: F.flyt(["Fruktbar jord ved elva", "Kanaler og store avlinger", "Overskudd i templer og palasser", "Embetsmenn, soldater og håndverkere", "Bystat eller rike"], { farger: ["gronn", "bla", "oransje", "lilla", "rod"] }) },
    { t: "**Skriften kom av regnskap.** De eldste leirtavlene fra Uruk, rundt 3300 f.Kr., handler mest om korn, øl og sauer. Tegnene ble presset ned i våt leire og utviklet seg til **kileskrift**. Først senere ble skriften brukt til lover, brev og fortellinger.", f: F.ark("29 086 målenheter bygg, 37 måneder.\nAnsvarlig: Kushim.", { tittel: "Innholdet på en tavle fra Uruk, fritt gjengitt", farge: "brun" }) },
    { t: "**To svar på samme elv.** Nilen flommet til samme tid hvert år, og ørkenen beskyttet mot fiender. Egypt ble ett rike tidlig, med en farao som ble sett på som gud. Eufrat og Tigris flommet uregelmessig, og landet lå åpent. Der kjempet mange **bystater** om makten.", f: spalter([["Egypt", "oransje", ["samlet rike fra rundt 3100 f.Kr.", "farao var guddommelig", "forutsigbar flom"]], ["Mesopotamia", "rod", ["mange bystater", "kongen styrte på vegne av gudene", "uforutsigbar flom"]]]) },
    { t: "**Hammurabis lover** fra Babylon, rundt 1750 f.Kr., er hogd inn i en stein på over to meter. Øverst mottar kongen makten fra solguden. Straffen avhang av hvem du var: å skade en fri mann kostet mer enn å skade en slave. Loven viser altså både orden og ulikhet.", f: F.flyt(["Gudene velger kongen", "Kongen gir lover", "Folket skal lyde"], { farger: ["gul", "rod", "bla"] }) },
    { t: "**Pass på:** Induskulturen hadde rette gater, avløp og like store mursteiner i byer langt fra hverandre, men skriften er ikke tydet. Vi vet derfor lite om hvem som styrte. Mangel på store palasser og kongegraver er en gåte, ikke et bevis på at alle var like." }
  ],
  H: `-3300 # Skrift i Uruk # de eldste leirtavlene med skrifttegn ble laget i Mesopotamia # 200
-3100 # Egypt samles # Øvre og Nedre Egypt ble ett rike # 150
-2550 # Keopspyramiden # den største pyramiden i Giza ble bygd # 100
-2500 # Mohenjo-Daro # Indusbyene var på høyden, med avløp og rette gater # 200
-1750 # Hammurabis lover # kongen i Babylon lot lovene hogge i stein # 50
-1200 # Orakelbein i Kina # de eldste kinesiske skrifttegnene vi kjenner, ble risset i bein # 100
-1070 # Det nye riket slutter # den siste storhetstiden i Egypt tok slutt # 50`,
  Q: `1 # Hva hadde de første storsamfunnene felles? # De lå ved store elver # De lå på øyer i Middelhavet|De hadde samme konge|De brukte det samme alfabetet # Elvene ga vann, fruktbart slam og transport.
1 # Mellom hvilke elver lå Mesopotamia? # Eufrat og Tigris # Nilen og Kongo|Indus og Ganges|Donau og Rhinen # Mesopotamia betyr landet mellom elvene.
1 # Hva ble de eldste skrifttegnene i Mesopotamia mest brukt til? # Regnskap # Kjærlighetsdikt|Nyheter|Reiseskildringer # Når varer skulle inn og ut av store lagre, trengte noen å holde orden på mengdene.
1 # Hva het herskeren i Egypt? # Farao # Kalif|Konsul|Keiser # Farao ble sett på som en gud på jorden.
2 # Hvorfor var flommen i Nilen en fordel? # Den kom til fast tid og la igjen slam # Den holdt fiskerne borte fra byene|Den vasket saltet inn på åkrene|Den kom så sjelden at ingen merket den # Bøndene kunne planlegge etter flommen, og slammet gjødslet jorden.
2 # Hva er en bystat? # En by som styrer seg selv og landet rundt # En by der bare slaver bor|En hovedstad i et stort keiserrike|En by som ligger på grensen mellom to land # Ur, Uruk og Lagash var bystater. Senere finner vi det samme i Hellas.
2 # Hva er en zikkurat? # Et trappeformet tempeltårn # Et kongelig gravkammer under jorden|En kanal mellom to elver|Et segl av stein # Zikkuratene sto midt i byene i Mesopotamia og viste makten til gudene og prestene.
2 # Hvorfor vet vi mindre om styret i Indusbyene enn i Egypt? # Skriften deres er ikke tydet # Byene ble aldri gravd ut|De levde uten hus og gater|Alt ble skrevet på papir som råtnet # Vi har korte innskrifter på segl, men ingen har klart å lese dem sikkert.
3 # Hvorfor trengte de første statene folk som kunne skrive? # Skatt, lager og arbeid måtte holdes styr på # Alle innbyggere skulle lære å lese bøker|Kongen ville at bønder skulle stemme|Handel mellom land var forbudt uten skrift # Skriften var et styringsredskap. Skriverne ble derfor en gruppe med høy status.
3 # Straffen i Hammurabis lover var ulik for frie og slaver. Hva viser det? # At loven skulle bevare rangordenen # At slaver ikke fantes i Babylon|At loven var ment som en spøk|At alle var like for loven # Lover kan både beskytte og holde ulikheten ved like.
3 # Hvorfor lot Hammurabi seg avbilde sammen med solguden på lovsteinen? # For å gi lovene guddommelig tyngde # For å vise at han hadde avskaffet religionen|For å vise hvem som hadde hogd steinen|For å be om unnskyldning for lovene # Når makten kommer fra gudene, blir det vanskeligere å si imot. Dette kalles legitimering av makt.
3 # Hva gjorde Egypt lettere å samle til ett rike enn Mesopotamia? # Ørken på sidene og én elv som bandt landet sammen # Et felles språk med Mesopotamia og Kina|At landet lå åpent for angrep fra alle kanter|At det ikke fantes gårder langs Nilen # Naturen ga beskyttelse, og båtene kunne seile hele veien. Det forklarer mye, men ikke alt.
3 # Hvem bygde trolig de store pyramidene? # Egyptiske arbeidere som fikk mat og lønn i varer # Romerske soldater som var tatt til fange|Et ukjent folk som senere forsvant|Bare noen få prester gjennom hundre år # Utgravninger ved Giza viser arbeiderbyer, bakerier og graver for arbeiderne. Mange var trolig pliktig til arbeid en del av året.
4 # En teori sa at behovet for vanning skapte de første sterke statene. Hvilket funn svekker teorien? # Vanningsanlegg som er eldre enn statene # Templer med store kornlagre|Leirtavler med lister over arbeidere|Kart over kanaler laget av embetsmenn # Hvis bønder klarte å bygge kanaler sammen før det fantes noen stat, kan ikke kanalene alene forklare at staten ble til.
4 # Hva betyr det å legitimere makt? # Å gi den en grunn som folk godtar # Å ta den fra noen med våpen|Å dele den likt mellom alle|Å skrive den ned på en leirtavle # Religion, tradisjon, lov og seier i krig er vanlige begrunnelser. Uten legitimitet må herskeren bruke mer tvang.
4 # Husene i Mohenjo-Daro hadde avløp, og mursteinene var like store i flere byer. Hva er den rimeligste slutningen? # Noen må ha samordnet byggingen # Byene hadde en mektig farao|Alle innbyggere var like rike|Byene ble bygd av folk fra Egypt # Felles mål krever felles regler. Men hvem som bestemte dem, sier funnene ikke noe om.
5 # En tavle fra Uruk har navnet Kushim. Noen kaller det verdens eldste kjente personnavn. Hvorfor bør vi være forsiktige? # Det kan være en tittel, ikke et navn # Tavlen er skrevet på latin|Mennesker hadde ikke navn på den tiden|Uruk er en oppdiktet by # Tegnene kan bety både en person og et embete. Kildekritikk gjelder også for korte tekster.
5 # Hva er mest likt i makten til farao og makten til en europeisk konge på 1600-tallet? # Begge begrunnet makten med at den kom fra det guddommelige # Begge ble valgt av folket for fire år|Begge styrte uten skatter|Begge regnet seg som vanlige borgere # Farao var selv en gud. Den eneveldige kongen styrte «av Guds nåde». Forskjellen er viktig, men begrunnelsen peker samme vei.
5 # Hvilket spørsmål kan IKKE besvares sikkert med kildene vi har i dag? # Hvem som styrte Indusbyene # Om folk i Uruk førte regnskap|Om Egypt hadde en sentralmakt|Om straffene i Babylon var ulike etter rang # De tre andre har vi tekster om. Fra Induskulturen har vi byer og segl, men ingen tekst vi kan lese.
45 # Hvilke forhold kan forklare at stater vokste fram? # behov for å samordne arbeid|kontroll over handel|krig mellom naboer|religiøse ledere som samlet overskudd # at alle ble enige om å stemme|at folk sluttet å dyrke jorden # De fleste forskere i dag tror at flere forhold virket sammen, og ulikt fra sted til sted.`,
  P: `1 # Kileskrift ble presset inn i våt leire. # Kileskrift ble malt på silke.
2 # Egypt ble tidlig samlet til ett rike. # Egypt var delt i små bystater gjennom hele oldtiden.
2 # De tidligste skrifttegnene vi kan lese, handler ofte om varer. # De tidligste skrifttegnene vi kan lese, er lange romaner.
3 # Hammurabis lover skilte mellom frie og ufrie. # Hammurabis lover ga alle de samme rettighetene.
3 # Induskulturen hadde byer med avløp og rette gater. # Induskulturen var et folk uten byer.
4 # Religion ble brukt til å begrunne kongemakten. # Religion og politikk var skilt fra hverandre i oldtiden.
5 # Vi kan vite mye om et samfunn uten å kunne lese skriften. # Et samfunn uten tekster vi forstår, kan vi ikke vite noe om.`,
  B: `1 # kileskrift # skrift med kileformede tegn i leire # =
1 # farao # tittelen på herskeren i Egypt # =
1 # bystat # en by som er sin egen stat # =
2 # hieroglyfer # bildelignende skrifttegn i Egypt # =
2 # zikkurat # et tempeltårn i flere trinn i Mesopotamia
2 # Mesopotamia # landet mellom Eufrat og Tigris # =
2 # slam # fint og fruktbart jordstoff som flommen legger igjen
3 # legitimering # å begrunne makt slik at den blir godtatt # legitimitet
3 # sentralmakt # et styre som bestemmer over et helt rike fra ett sted # =
4 # embetsmann # en som styrer på vegne av herskeren # embetsmenn`,
  R: `2 # Hvordan kunne skriften oppstå? Sett leddene i rekkefølge. # Folk leverer korn til tempelet|Lagrene blir for store til å huske|Skriveren lager merker i leire|Merkene blir til faste tegn|Tegnene brukes også til lover og fortellinger # Skriften begynte som et praktisk redskap.`,
  A: `12 # Koble kulturen til elva. # Egypt = Nilen|Mesopotamia = Eufrat og Tigris|Harappa og Mohenjo-Daro = Indus|tidlig Kina = Huang He # Alle fire er elvekulturer, men de utviklet seg ulikt.
34 # Koble kilden til det den kan vise. # lovstein = hva makten ville straffe|kornliste på leire = hvordan varer ble styrt|gravkammer = tanker om livet etter døden|avløp i gatene = at byen var planlagt|orakelbein = hva herskeren spurte gudene om # Orakelbeinene i Kina ble varmet til de sprakk, og sprekkene ble tolket som svar.`,
  Y: `3 # Hammurabi lot seg avbilde sammen med en [gud|bonde|fiende]. Slik ble makten hans [legitimert|avskaffet|fordelt], og det ble vanskeligere å [protestere|telle|handle]. # Guddommelig støtte var et sterkt argument for lydighet.
4 # Flommen i Nilen var [forutsigbar|uforutsigbar|sjelden], mens Eufrat og Tigris var [uforutsigbare|forutsigbare|saltfrie]. Naturen satte rammer, men den [bestemte ikke alene|bestemte alene|betydde ingenting for] utviklingen. # Å gjøre naturen til eneste årsak kalles gjerne geografisk determinisme.`,
  S: [{ g: [2, 3, 4], sp: "Hvor hører dette hjemme?", k: ["Egypt", "Mesopotamia", "Induskulturen"], t: `0 # farao
0 # hieroglyfer
0 # pyramidene i Giza
0 # Nilen
1 # Hammurabis lover
1 # kileskrift på leirtavler
1 # zikkurater
1 # bystaten Ur
2 # Mohenjo-Daro
2 # segl med skrift ingen har tydet
2 # avløp fra mange av husene
2 # byen Harappa`, hint: "Ett av stedene hadde gudekonger, ett hadde mange bystater, og ett har vi ingen lesbare tekster fra." }],
  K: [[kilde("Hvis en fri mann slår ut øyet på en annen fri mann, skal hans eget øye slås ut. Slår han ut øyet på en slave, skal han betale halve prisen på slaven.", "lov", "Hammurabis lover, forkortet og fritt gjengitt", "rundt 1750 f.Kr."), `2 # Hvilket prinsipp finner du i den første setningen? # Straffen skal svare til skaden # Den fattige skal slippe straff|Alle skader kan betales med penger|Kongen avgjør straffen fra sak til sak # Øye for øye begrenser også hevnen: ikke mer enn skaden.
3 # Hvordan omtaler loven slaven? # Som eiendom med en pris # Som en borger med samme vern|Som en fiende av kongen|Som en lovgiver # Boten går til eieren. Skaden er regnet som tap av verdi.
5 # Hva er det beste argumentet for at loven likevel var et framskritt? # Folk kunne vite straffen på forhånd # Alle ble behandlet likt|Straffene var milde etter vår målestokk|Folket hadde stemt over den # En kjent og fast regel gir mindre vilkårlighet, selv om innholdet er hardt og ulikt.`]],
  X: [[[1, 2, 3, 4, 5], .9, landK("asia", `12 # IQ # Her lå det meste av Mesopotamia, mellom Eufrat og Tigris. Trykk på landet. # Mesopotamia ligger stort sett i det som nå er Irak.
23 # PK # Mohenjo-Daro og Harappa lå her, ved Indus. Trykk på landet. # Begge de store Indusbyene ligger i dagens Pakistan. Induskulturen strakte seg også inn i India.
34 # CN # Her ble orakelbeina funnet, ved Huang He. Trykk på landet. # De eldste kinesiske skrifttegnene stammer fra Shang-dynastiet i det nordlige Kina.
45 # IQ # Kong Hammurabi styrte fra Babylon. Trykk på landet der byen lå. # Babylon lå ved Eufrat, i det som nå er Irak, sør for Bagdad.`, { elver: ["Eufrat", "Tigris", "Indus", "Huang He"] })]],
  rask: `Egypts elv # Nilen # Indus|Tigris|Donau
Tegn i leire # kileskrift # hieroglyfer|runer|alfabet
Herskeren i Egypt # farao # konsul|kalif|senator
Konge med lovstein # Hammurabi # Perikles|Augustus|Keops
Tempel i trinn # zikkurat # pyramide|akvedukt|moské
Landet mellom elvene # Mesopotamia # Egypt|Hellas|Kina
Skrift ingen har tydet # Indusskrift # latin|kileskrift|runer
Begrunne makt # legitimere # domestisere|kolonisere|datere`
});

/* ============================== ATHEN ============================== */
FIG.athenFolk = () => F.soyler([["Mannlige borgere", 40, "bla"], ["Familiene deres", 100, "rosa"], ["Metoiker", 30, "oransje"], ["Slaver", 80, "rod"]], { enhet: "tusen" });
FIG.athenStyre = () => F.flyt(["Folkeforsamlingen: alle mannlige borgere kan møte, tale og stemme", "Rådet på 500: trukket ut ved lodd, forbereder sakene", "Folkedomstolene: 6000 trukket ut ved lodd for ett år", "Strateger: 10 militære ledere, valgt fordi oppgaven krevde erfaring"], { farger: ["bla", "gronn", "lilla", "oransje"] });
his({
  id: "sf12-athen", navn: "Folkestyret i Athen", ikon: "🏛️", om: "Hvordan virket verdens mest kjente direkte demokrati, og hvem sto utenfor?", tips: "Skill mellom innbyggere og borgere. Bare en liten del av innbyggerne var borgere med politiske rettigheter.",
  forklar: () => [
    { t: "Hellas var ikke ett land, men hundrevis av bystater. En slik stat het **polis**. Noen ble styrt av konger, noen av få rike familier, og noen av én mann som hadde tatt makten, en **tyrann**. I Athen vokste det fram noe nytt: **demokrati**, folkestyre.", f: F.kart("europa", { utsnitt: [34.6, 18, 42.2, 29], punkt: [STED("Aten"), ["Sparta", 37.08, 22.43, "bla", "v"], ["Korint", 37.93, 22.93, "graa", "v"], ["Theben", 38.32, 23.32, "graa", "h"]].map((p, i) => i ? p : ["Athen", p[1], p[2], "rod", "h"]) }) },
    { t: "**Det kom i steg.** I 594 f.Kr. fjernet Solon gjeldsslaveriet, så ingen athener kunne bli slave fordi han skyldte penger. I 508 f.Kr. delte Kleisthenes borgerne inn på nytt, slik at gamle familier mistet makt. På 400-tallet fikk også fattige borgere betalt for å delta.", f: F.tidslinje([[-594, "Solon"], [-508, "Kleisthenes", "gronn"], [-431, "Krig mot Sparta", "rod"], [-322, "Demokratiet avskaffes", "graa"]], { fra: -650, til: -300, perioder: [[-508, -322, "Demokratiet i Athen", "bla"]] }) },
    { t: "**Slik virket det.** Folkeforsamlingen møttes rundt 40 ganger i året på Pnyx-høyden. De fleste embeter ble fordelt ved **loddtrekning**. Athenerne mente at valg ga makten til de rike og kjente, mens lodd ga alle borgere samme sjanse.", f: FIG.athenStyre() },
    { t: "**Hvem var utenfor?** Kvinner, slaver og **metoiker**, som var innflyttere uten borgerrett. Tallene er usikre anslag, men kanskje var bare hver sjette innbygger borger med politiske rettigheter. Arbeidet til de andre ga borgerne tid til politikk.", f: FIG.athenFolk() },
    { t: "**Direkte, men ikke trygt.** Flertallet kunne bestemme nesten alt. Ved **ostrakisme** kunne forsamlingen sende en mann i eksil i ti år uten rettssak. I 399 f.Kr. dømte en folkedomstol Sokrates til døden. Det fantes ingen menneskerettigheter som beskyttet mindretallet.", f: spalter([["Styrke", "gronn", ["vanlige borgere styrte selv", "embeter gikk på rundgang"]], ["Svakhet", "rod", ["flertallet hadde få grenser", "de fleste var utelukket"]]]) },
    { t: "**Vanlig feil:** å kalle Athen enten «det perfekte demokratiet» eller «ikke noe demokrati». Målt med samtiden var det uvanlig at fattige bønder og roere hadde makt. Målt med vår tid var det et styre for de få. Du må si hvilken målestokk du bruker." }
  ],
  H: `-594 # Solons reformer # gjeldsslaveriet ble avskaffet i Athen
-508 # Kleisthenes # borgerne ble delt inn på nytt, og demokratiet tok form
-490 # Maraton # athenerne slo en persisk hær
-480 # Salamis # den greske flåten vant over perserne
-451 # Strengere borgerrett # bare de med to athenske foreldre kunne bli borgere
-431 # Krig mot Sparta # Peloponneskrigen begynte
-399 # Sokrates dømmes # en folkedomstol dømte filosofen til døden
-322 # Demokratiet slutter # makedonerne avskaffet folkestyret i Athen`,
  Q: `1 # Hva betyr ordet demokrati? # Folkestyre # Kongemakt|Rettferdighet|Rikdom # Det kommer fra gresk: demos, folk, og kratos, makt.
1 # Hva var en polis? # En gresk bystat # En gresk politimann|Et tempel for Athene|En hær av borgere # Hver polis hadde egne lover og eget styre.
1 # Hvem kunne delta i folkeforsamlingen i Athen? # Voksne menn med borgerrett # Alle som bodde i byen|Bare de rikeste familiene|Alle som betalte skatt # Kvinner, slaver og metoiker var utelukket.
1 # Hvordan ble de fleste embeter i Athen fordelt? # Ved loddtrekning # Ved arv fra far til sønn|Ved utnevnelse av kongen|Ved at de ble solgt # Lodd skulle hindre at de samme familiene styrte år etter år.
2 # Hva var en metoik? # En innflytter uten borgerrett # En slave som var eid av staten|En kvinne med full borgerrett|En offiser i flåten # Metoikene betalte skatt og gjorde krigstjeneste, men kunne ikke stemme eller eie jord.
2 # Hva var det nye med Solons reform i 594 f.Kr.? # Borgere kunne ikke lenger bli slaver på grunn av gjeld # Alle slaver som arbeidet i Athen, ble satt fri av staten|Kvinner fikk stemme i forsamlingen|Kongen måtte skrive under på en grunnlov # Reformen ble en grense mellom frie athenere og andre. Slaveriet fortsatte, men med slaver utenfra.
2 # Hvorfor fikk borgere betalt for å sitte i domstolen? # For at også fattige skulle ha råd til å delta # For at de skulle dømme strengere enn før|For at de rike skulle slippe å betale skatt|For å lokke flere metoiker til byen # Uten betaling måtte en håndverker tape en dagslønn for å delta.
2 # Hva var ostrakisme? # En avstemning om å sende noen i eksil # En årlig fest til ære for guden Dionysos|En skatt på varer fra andre bystater|En prøve for å bli borger # Navnene ble risset i potteskår, ostraka. Den som ble utpekt, måtte bort i ti år, men beholdt eiendommen.
2 # Hvordan ble Sparta styrt, sammenlignet med Athen? # Av to konger og et råd av gamle menn # Av en folkeforsamling med kvinner og menn|Av én folkevalgt president|Av slaver som hadde gjort opprør # Sparta hadde også en forsamling, men den hadde mindre makt. Styret regnes som et oligarki, et fåmannsstyre.
3 # Hvorfor mente athenerne at valg var mindre demokratisk enn loddtrekning? # Valg favoriserte de rike og veltalende # Valg var for vanskelig å telle opp|Loddtrekning ga alltid de dyktigste lederne|Loddtrekning gjorde at kvinner kunne velges # Bare til oppgaver som krevde særlig dyktighet, som å lede hæren, brukte de valg.
3 # Etter 451 f.Kr. måtte både mor og far være fra Athen for at sønnen skulle bli borger. Hva ble virkningen? # Færre kunne få del i politikken # Kvinner fikk stemmerett gjennom sønnene|Metoiker ble regnet som borgere|Slaveriet ble avskaffet # Demokratiet ble dypere for dem som var innenfor, og mer lukket for dem utenfor.
3 # Hvorfor ble de fattige roerne viktige i politikken? # Flåten ga dem en rolle byen var avhengig av # De eide de største krigsskipene selv|De var de eneste som kunne lese lovene|De hadde kjøpt seg plass i rådet på 500 # Seieren ved Salamis og kontrollen over havet hvilte på roerne. Militær betydning ga politisk tyngde.
3 # Hva var sammenhengen mellom slaveri og demokrati i Athen? # Slavearbeid ga mange borgere tid og rikdom # Slavene fikk stemme i saker om arbeid|Demokratiet gjorde slutt på slaveriet|Slavene ble valgt til embeter ved lodd # Særlig sølvgruvene ved Laurion ga inntekter staten brukte på flåten. Forskerne er uenige om hvor mange vanlige borgere som eide slaver.
4 # Hva er den viktigste innvendingen mot å kalle Athen et direkte demokrati «av folket»? # «Folket» var bare en liten del av innbyggerne # Folkeforsamlingen møttes aldri|Forsamlingen hadde ikke lov til å vedta noe|Lederne var valgt på livstid # Spørsmålet er hvem som regnes med i «folket». Det gjelder for alle demokratier, også vårt.
4 # Forfatterne av de fleste kildene om demokratiet i Athen var rike menn, og mange var skeptiske til det. Hva må vi huske da? # At kritikken sier noe om hva de rike hadde mistet # At demokratiet derfor aldri kan ha fungert i praksis|At de rike ikke fikk delta i politikken|At vi må se bort fra alt de skrev om styret # Platon og andre fryktet at de fattige skulle bestemme over de rike. Det er nyttig å vite når vi leser dem.
4 # Athen ledet et forbund av bystater som betalte avgift. Hvordan passer det med bildet av Athen som demokratiets vugge? # Byen kunne være demokratisk hjemme og herske over andre # Avgiften beviser at Athen egentlig var et kongedømme|Forbundet viser at alle grekere hadde stemmerett i Athen|Det betyr at demokratier aldri går til krig # Folkestyre innad hindret ikke maktbruk utad. Avgiftene hjalp til og med å betale for demokratiet.
5 # En student hevder: «Det var slaveriet som skapte demokratiet i Athen.» Hva trengs for å prøve påstanden? # Å se på bystater som hadde slaver, men ikke folkestyre # Å telle hvor mange templer slavene var med på å bygge i Athen|Å finne ut hva Sokrates og Platon mente om demokratiet|Å vise at slaveri er moralsk galt etter vår tids målestokk # Hvis slaveri alene ga demokrati, skulle vi ventet det mange andre steder. Slaveriet kan ha vært en forutsetning uten å være hele årsaken.
5 # Hvilken setning feller en dom med vår tids målestokk uten å si fra om det? # «Athen var udemokratisk, for kvinner kunne ikke stemme.» # «Athen ga flere fattige menn makt enn nabobyene gjorde.»|«Målt med dagens krav var mange utestengt i Athen.»|«Samtidige kritikere syntes at Athen ga for mange makt.» # Å bruke vår målestokk er lov, men da må vi si at vi gjør det. Ellers forsvinner det som var uvanlig i samtiden.
5 # Hva er den beste sammenligningen med ostrakisme i dag? # Det finnes ingen, for vi krever lov og dom # En fengselsstraff etter dom i retten|Et stortingsvalg der en politiker mister plassen|En avstemning i styret i et borettslag # Ingen kan i dag dømmes til landflyktighet ved avstemning. Rettssikkerhet er en grense for hva flertallet kan gjøre.
45 # Hva kan forklare at demokratiet vokste fram i Athen? # krav fra bønder med gjeld|at staten trengte fattige roere|rivalisering mellom rike familier # at kvinner krevde stemmerett|et påbud fra kongen i Persia # Flere forhold virket sammen over lang tid. Kleisthenes søkte støtte hos folket i en maktkamp mot andre rike.
34 # Omtrent hvor stor del av innbyggerne var mannlige borgere, etter anslagene i figuren? # Rundt en sjettedel # Rundt halvparten|Rundt tre firedeler|Nesten alle # 40 av 250 tusen er 16 prosent, altså omtrent hver sjette. Tallene er usikre, men andelen var liten. # Legg sammen søylene, og sammenlign med den første. # athenFolk`,
  P: `1 # Athen var et direkte demokrati. # I Athen valgte borgerne et storting som bestemte for dem.
2 # Metoiker kunne være rike, men de kunne ikke stemme. # Metoiker ble borgere når de hadde betalt skatt i ett år.
2 # Strategene ble valgt, ikke trukket ut ved lodd. # Strategene var slaver som ble trukket ut ved lodd.
3 # Fattige borgere kunne være med og bestemme i Athen. # Bare de rike borgerne kunne møte i folkeforsamlingen.
3 # Kvinner hadde viktige oppgaver i religionen, men ikke i politikken. # Kvinner i borgerfamilier kunne stemme når mannen var død.
4 # Flertallet i Athen kunne avgjøre saker om liv og død. # Menneskerettigheter beskyttet mindretallet i Athen.
5 # Demokratiet i Athen var både uvanlig åpent og svært lukket. # Demokratiet i Athen var åpent for alle som bodde der.`,
  B: `1 # polis # en gresk bystat # =
1 # demokrati # styreform der folket har makten # folkestyre
1 # borger # en person med politiske rettigheter i en stat # =
2 # tyrann # en enehersker som hadde tatt makten uten å arve den # =
2 # metoik # en fri innflytter uten borgerrett i Athen # metoiker
2 # ostrakisme # avstemning med potteskår om å sende noen i eksil # =
2 # oligarki # styreform der noen få har makten # fåmannsstyre
3 # direkte demokrati # borgerne møter selv og avgjør sakene # =
3 # strateg # en av ti valgte militære ledere i Athen
4 # demagog # en som vinner folket med følelser og løfter # =`,
  R: `23 # Sett utviklingen i Athen i rekkefølge. # Solon avskaffer gjeldsslaveriet|Kleisthenes deler inn borgerne på nytt|Perserne blir slått ved Salamis|Peloponneskrigen mot Sparta begynner|Makedonerne avskaffer demokratiet # Fra 594 til 322 f.Kr. Demokratiet varte i nesten 200 år.`,
  A: `12 # Koble institusjonen til oppgaven. # folkeforsamlingen = vedtar lover og krig|rådet på 500 = forbereder sakene|folkedomstolene = dømmer i rettssaker|strategene = leder hær og flåte # De tre første var åpne for vanlige borgere gjennom oppmøte eller lodd.
34 # Hvem kan ha sagt dette om demokratiet i Athen? # rik jordeier = «Nå bestemmer folk uten utdanning over formuen min.»|roer i flåten = «Uten oss har byen ingen makt på havet.»|metoik = «Jeg betaler skatt, men får ikke være med og bestemme.»|allierte bystater = «Vi betaler, og de bygger templer.» # Hvem du spør, avgjør hvilket bilde du får.`,
  Y: `2 # I Athen ble rådet på 500 fylt ved [loddtrekning|arv|utnevnelse], mens strategene ble [valgt|trukket ut|kjøpt]. Grunnen var at militær ledelse krevde [erfaring|formue alene|flaks]. # Athenerne skilte mellom oppgaver alle kunne gjøre, og oppgaver som krevde dyktighet.
4 # Målt med [samtiden|vår tid|framtiden] ga Athen uvanlig mange makt. Målt med [vår tid|samtiden|oldtiden] var de fleste [utestengt|innenfor|rike]. # Målestokken avgjør dommen.`,
  S: [{ g: [1, 2, 3, 4], sp: "Hadde de politiske rettigheter i Athen på 400-tallet f.Kr.?", k: ["Ja, borger", "Nei"], t: `0 # en fattig bonde med to athenske foreldre # formue var ikke avgjørende
0 # en roer født av athenske foreldre # også de fattigste borgerne kunne møte
0 # en rik jordeier fra en gammel athensk familie
0 # en pottemaker, 35 år, fra en athensk familie
1 # en rik metoik som driver våpenverksted # rikdom ga ikke borgerrett
1 # en prestinne fra en athensk familie # kvinner var ikke med i politikken
1 # en gruveslave i Laurion
1 # en kjøpmann fra Korint som bor i byen
1 # en datter av en strateg
1 # en frigitt slave # frigitte ble regnet som metoiker`, hint: "Spør om kjønn, frihet og foreldre, ikke om rikdom." }],
  K: [[kilde("Hos dem er det slik at de fattige har mer å si enn de rike, og det er rimelig nok, for det er de fattige som ror skipene og gir byen makt. Jeg liker ikke ordningen. Men jeg må innrømme at de vet å ta vare på den.", "brev", "Rik borger i Athen, " + TENKT + " i stil med kritikere fra samtiden", "rundt 420 f.Kr."), `2 # Hvem gir byen makt, ifølge kilden? # De fattige som ror skipene # De rike som eier jorden|Prestene i templene|Slavene i gruvene # Flåten var grunnlaget for makten til Athen, og den ble rodd av fattige borgere.
4 # Hvorfor er kilden verdifull selv om forfatteren er motstander? # Han innrømmer at ordningen virker # Han er nøytral i spørsmålet|Han gir nøyaktige tall for flåten|Han skriver lenge etter at styret var avskaffet # Når en motstander gir motparten rett i noe, veier det tungt.
5 # Hva forteller kilden om hvordan makt ble begrunnet i Athen? # Den som bidrar til forsvaret, bør ha noe å si # Den gudene har valgt, skal styre alene|Den som eier jord, skal bestemme|Den eldste familien har rett til makten # Kobling mellom krigstjeneste og stemmerett finner vi også mye senere, for eksempel i norsk debatt på 1800-tallet.`]],
  rask: `Gresk bystat # polis # farao|senat|demos
Innflytter i Athen # metoik # borger|strateg|konsul
Eksil ved avstemning # ostrakisme # oligarki|anarki|landsforræderi
Styre av noen få # oligarki # demokrati|monarki|anarki
Fordelte embeter # loddtrekning # arv|kjøp|utnevnelse
Valgt til å lede hæren # strateg # metoik|dommer|prest
Dømt i 399 f.Kr. # Sokrates # Solon|Perikles|Platon
Avskaffet gjeldsslaveri # Solon # Sokrates|Hammurabi|Cæsar`
});

/* ============================== DEMOKRATI I ANTIKKEN OG I DAG ============================== */
FIG.demTab = () => F.tabell([["", "Athen, rundt 430 f.Kr.", "Norge i dag"], ["Form", "direkte", "representativt"], ["Embeter", "mest lodd", "valg og ansettelse"], ["Hvem", "voksne menn med borgerrett", "statsborgere som er minst 18 år i valgåret"], ["Vern", "nesten ingen grenser for flertallet", "grunnlov og menneskerettigheter"]]);
FIG.demAndel = () => F.soyler([["Athen", 16, "oransje"], ["Norge i 1814", 7, "graa"], ["Norge i 1900", 19, "turkis"], ["Norge i dag", 72, "bla"]], { enhet: "% (omtrentlig)" });
his({
  id: "sf12-demokrati", navn: "Demokrati før og nå", ikon: "🗳️", om: "Sammenlign mulighetene til å delta i antikken og i vår tid.", tips: "Sammenlign ett punkt om gangen: Hvem kan delta, hvordan, hvor ofte, og hva er flertallet ikke lov til å gjøre?",
  forklar: () => [
    { t: "Ordet er det samme, men innholdet har endret seg. Skal du sammenligne demokratiet i Athen med vårt, trenger du **faste punkter**: Hvem er med? Hvordan deltar de? Hvor ofte? Og hvilke grenser finnes for makten?", f: FIG.demTab() },
    { t: "**Direkte eller representativt.** I Athen møtte borgerne selv, rundt 40 ganger i året. I dag velger vi **representanter** til Stortinget hvert fjerde år. Et land med millioner av mennesker kan vanskelig samles på en høyde, og politikk er blitt et yrke for noen.", f: spalter([["Direkte", "oransje", ["borgerne avgjør selv", "krever mye tid av hver enkelt"]], ["Representativt", "bla", ["borgerne velger noen som avgjør", "flere kan delta, men sjeldnere"]]]) },
    { t: "**Hvem er «folket»?** I Athen var det menn med athenske foreldre. I Norge fikk rundt 7 prosent av alle innbyggerne stemmerett i 1814. Alle menn fikk den i 1898, alle kvinner i 1913. Diagrammet viser omtrentlig andel av alle innbyggere, også barn.", f: FIG.demAndel() },
    { t: "**Beskyttelse av mindretallet** er kanskje den største forskjellen. I dag begrenser Grunnloven, domstolene og menneskerettighetene hva et flertall kan vedta. I Athen kunne flertallet sende en mann i eksil uten at han hadde brutt noen lov.", f: F.flyt(["Folket velger Stortinget", "Stortinget lager lover", "Domstolene kan prøve om lovene er i strid med Grunnloven"], { farger: ["bla", "gronn", "lilla"] }) },
    { t: "**Deltakelse er mer enn å stemme.** I dag kan man skrive, demonstrere, melde seg inn i et parti, starte en organisasjon eller samle underskrifter. En kommune må ta stilling til et innbyggerforslag når minst to prosent, eller 300 innbyggere, står bak.", f: F.brikker(["stemme", "ytre seg", "organisere seg", "demonstrere"], { s: 17, anim: false }) },
    { t: "**Slik sammenligner du godt:** 1. Velg ett punkt. 2. Si hva som er likt. 3. Si hva som er ulikt. 4. Forklar hvorfor. **Vanlig feil:** å skrive først alt om Athen og så alt om Norge, uten å sette dem opp mot hverandre." }
  ],
  Q: `1 # Hva er hovedforskjellen på demokratiet i Athen og i Norge i dag? # Athen var direkte, Norge er representativt # Athen hadde partier, Norge har ingen|Athen hadde konge, Norge har senat|Athen lot alle stemme, Norge bare menn # I Athen avgjorde borgerne sakene selv. Vi velger representanter.
1 # Hvem har stemmerett ved stortingsvalg i Norge? # Norske statsborgere som fyller 18 år i valgåret # Alle over 18 år som bor i Norge og har fast arbeid|Alle som har bodd i landet i minst tre år|Alle over 18 år som betaler skatt til staten # Ved kommunevalg er reglene videre: Der kan også mange utenlandske statsborgere stemme.
1 # Hvilken gruppe kan stemme i dag, men kunne ikke i antikkens Athen? # Kvinner # Fattige menn|Bønder|Håndverkere # Fattige borgere, bønder og håndverkere kunne delta i Athen hvis de var menn med athenske foreldre.
1 # Hva er en folkeavstemning? # Folket stemmer over én bestemt sak # Folket velger nye representanter|Stortinget stemmer uten at folket får vite det|En telling av hvor mange som bor i landet # Folkeavstemninger er et innslag av direkte demokrati i et representativt system.
2 # Når fikk kvinner i Norge allmenn stemmerett ved stortingsvalg? # I 1913 # I 1814|I 1884|I 1945 # Menn fikk allmenn stemmerett i 1898, kvinner i 1913.
2 # Hvor ofte er det stortingsvalg i Norge? # Hvert fjerde år # Hvert år|Hvert sjette år|Når regjeringen vil # Mellom valgene kan ikke Stortinget oppløses. Det er uvanlig sammenlignet med mange andre land.
2 # Hva er et innbyggerforslag? # Et forslag kommunen må ta stilling til # Et forslag som blir lov når 300 har skrevet under|Et forslag fra ordføreren til innbyggerne|Et forslag som bare Høyesterett kan vurdere # Kommunen må ta stilling til saken, men kan godt si nei.
2 # Hvilken ordning i dag ligner mest på loddtrekningen i Athen? # Uttrekking av meddommere til domstolene # Valg av representanter til Stortinget|Utnevning av statsråder i regjeringen|Ansettelse av embetsmenn i departementene # Meddommere er vanlige folk som blir trukket ut til å dømme i den enkelte saken. Kommunene velger først hvem som skal stå i utvalget.
3 # I Athen krevde demokratiet mye tid av borgerne. Hva er en vanlig innvending mot å gjøre det samme i dag? # Bare de med god tid ville bli hørt # Folk i dag kan ikke lese lover|Det er forbudt å møtes i store grupper|Loven krever at politikere er rike # Også et åpent system kan bli skjevt når noen har mer tid, penger eller selvtillit enn andre.
3 # Hva kan domstolene i Norge gjøre som domstolene i Athen ikke hadde som oppgave? # Vurdere om en lov er i strid med Grunnloven # Dømme folk som er anklaget for tyveri og drap|La vanlige folk være med og dømme|Dømme uten å spørre herskeren om lov # Prøvingsretten verner enkeltmennesker mot flertallet.
3 # Ved folkeavstemninger i Norge er resultatet rådgivende. Hva betyr det? # Stortinget kan formelt gjøre noe annet # Bare politikere får lov til å stemme|Resultatet holdes hemmelig|Resultatet blir straks til lov # I praksis har Stortinget fulgt resultatet, men den formelle avgjørelsen ligger hos de folkevalgte.
3 # Hvorfor brukte Athen betaling for oppmøte, og hvorfor har stortingsrepresentanter lønn? # For at ikke bare rike skal kunne delta # For at politikere skal bli rikere enn andre|For at færre skal ønske å delta|For at de skal slippe å lytte til velgerne # Begge ordningene handler om det samme: Uten godtgjørelse blir politikk noe bare de velstående har råd til.
4 # I flere land har man latt loddtrukne borgere drøfte vanskelige saker og gi råd til politikerne. Hvilken styrke fra Athen vil man hente fram? # Deltakere som ligner på folk flest # Muligheten til å sende politikere i eksil|At bare menn får være med|At vedtak ikke kan endres # Irland har brukt slike borgerforsamlinger, blant annet før folkeavstemningen om abort i 2018. Kritikere peker på at de loddtrukne ikke er valgt av noen.
4 # Hva er en sterk innvending mot at alt skal avgjøres ved folkeavstemning på nett? # Et flertall kan overse rettighetene til et mindretall # Folk flest vil ikke forstå hvordan man bruker nettet|Athen prøvde det samme og mislyktes med en gang|Demokrati betyr at bare representanter kan stemme # Vern av mindretall, grundig behandling og helhet er argumenter for et representativt system med grenser.
4 # Omtrent hvor mange borgere måtte være til stede for viktige vedtak når kravet var 6000 og det fantes rundt 40 000 borgere? # Hver sjuende borger # Hver andre borger|Alle borgere|Hver hundrede borger # 40 000 delt på 6000 er knapt 7. Selv i Athen var altså de fleste borgere ikke til stede på hvert møte.
4 # Hvem står utenfor stortingsvalg i dag, og hvordan begrunnes det? # Barn, ut fra modenhet, og de uten statsborgerskap, ut fra tilknytning # De uten arbeid og inntekt, fordi de ikke bidrar til fellesskapet med skatt|De over 80 år, fordi de ikke skal leve med følgene|De som aldri har stemt før, fordi de mangler erfaring med politikk # Også i dag må vi trekke en grense for hvem som er «folket», og begrunnelsene blir diskutert.
5 # En elev skriver: «Athen var mer demokratisk enn Norge fordi borgerne bestemte alt selv.» Hva mangler? # Hvor stor del av innbyggerne som var borgere # Hvem som var strateg da vedtakene ble fattet|Hvor mange representanter Stortinget har i dag|Hvor ofte forsamlingen møttes på Pnyx # Dybden i deltakelsen var stor, men bredden var liten. En sammenligning må ha med begge.
5 # Hvilken påstand er best begrunnet? # Athen ga få mennesker mye makt, vi gir mange mennesker litt makt # Athen og Norge har samme styreform, bare med ulike navn|Norge er et demokrati fordi vi har hentet lovene fra Athen|Athen var ikke noe demokrati, for ordet fantes ikke ennå # Setningen skiller mellom hvor mange som deltar og hvor mye hver av dem kan avgjøre.
5 # Det moderne demokratiet har også røtter i opplysningstid, folkebevegelser og kampen for stemmerett. Hva følger av det? # Vi kan ikke trekke en rett linje fra Athen til Stortinget # Athen har ingen betydning for hvordan vi tenker i dag|Alle demokratier er blitt til på samme måte|Demokratiet ble oppfunnet i Norge # Athen forsvant som demokrati i 322 f.Kr. Senere tider har brukt Athen som forbilde, men bygget noe annet.
45 # Hva er felles utfordringer for demokratiet i antikken og i dag? # noen er flinkere til å overtale enn andre|grensen for hvem som får delta|tid og ressurser til å sette seg inn i saker # å samle hele folket på ett sted|å fordele alle embeter ved lodd # De to siste var særtrekk ved Athen.
34 # Hva viser diagrammet best? # At andelen med stemmerett har økt mye siden 1814 # At større andel hadde stemmerett i 1814 enn i 1900|At Athen hadde flere innbyggere enn Norge har i dag|At alle voksne har hatt stemmerett siden 1900 # Andelen gikk fra rundt 7 prosent i 1814 til godt over to tredeler i dag. De som er igjen, er mest barn og innbyggere uten statsborgerskap. # Sammenlign høyden på søylene fra venstre mot høyre. # demAndel`,
  P: `1 # I Norge velger vi representanter til Stortinget. # I Norge møtes alle velgere på Stortinget for å vedta lover.
2 # Kvinner kunne ikke stemme i antikkens Athen. # Kvinner stemte på lik linje med menn i Athen.
2 # Fattige borgere i Athen hadde større politiske rettigheter enn fattige i Norge i 1814. # Fattige i Norge fikk stemmerett i 1814.
3 # Grunnloven setter grenser for hva Stortinget kan vedta. # Et flertall på Stortinget kan vedta hva som helst, uansett Grunnloven.
3 # Ytringsfrihet gjør det mulig å delta også mellom valgene. # Mellom valgene er det ikke lov å påvirke politikerne.
4 # Både Athen og Norge har hatt debatt om hvem som hører til «folket». # Hvem som er «folket», har vært det samme til alle tider.
5 # Stor deltakelse fra noen få er ikke det samme som at mange deltar. # Jo oftere det stemmes, desto flere er med og bestemmer.`,
  B: `1 # representativt demokrati # folket velger noen til å avgjøre saker for seg # indirekte demokrati
1 # stemmerett # retten til å stemme ved valg # =
1 # folkeavstemning # velgerne stemmer over én bestemt sak # =
2 # maktfordeling # at makten er delt mellom flere som holder øye med hverandre # =
2 # menneskerettigheter # rettigheter alle har, uansett hvem de er # =
2 # rettssikkerhet # at staten må følge loven når den behandler saken din eller straffer deg # =
3 # prøvingsrett # domstolene kan vurdere om en lov er i strid med Grunnloven
3 # flertallstyranni # at et flertall undertrykker et mindretall # =
3 # politisk deltakelse # å være med og påvirke beslutninger i samfunnet
4 # borgerforsamling # loddtrukne innbyggere som drøfter en sak og gir råd`,
  R: `2 # Sett utvidelsene av stemmeretten i rekkefølge. # Embetsmenn, jordeiere og borgere i byene i Norge|Alle menn i Norge|Alle kvinner i Norge|Også de som får fattigstøtte|Ungdom ned til 18 år # 1814, 1898, 1913, 1919 og 1978. Folketallet med stemmerett har økt i små steg.
4 # Slik bygger du opp en god sammenligning. Sett stegene i rekkefølge. # Velg et punkt som finnes i begge systemene|Beskriv punktet i Athen|Beskriv det samme punktet i dag|Forklar hvorfor det er likt eller ulikt|Trekk en slutning om mulighetene til å delta # Uten et felles punkt blir det to beskrivelser i stedet for en sammenligning.`,
  A: `23 # Koble ordningen i Athen til den som ligner mest i dag. # folkeforsamlingen = folkeavstemning|betaling for oppmøte = lønn til folkevalgte|lodd til domstolene = meddommere|tale på Pnyx = innlegg i debatten # Ligner er ikke det samme som lik. Hver kobling har også viktige forskjeller.`,
  Y: `3 # I Athen var deltakelsen [dyp|bred|hemmelig], men [smal|dyp|bred]: Få kunne delta, men de som kunne, avgjorde mye. I Norge er den [bredere|smalere|dypere], men de fleste avgjør bare hvem som skal styre. # Bredde og dybde er to nyttige ord når du sammenligner.
4 # I dag beskytter [Grunnloven|loddtrekningen|kongen] mindretallet mot [flertallet|domstolene|naboland]. I Athen fantes det [nesten ingen|mange|bare skriftlige] slike grenser. # Rettsstaten er en viktig del av moderne demokrati.`,
  S: [{ g: [1, 2, 3], sp: "Athen på 400-tallet f.Kr., Norge i dag, eller begge?", k: ["Bare Athen", "Bare Norge i dag", "Begge"], t: `0 # De fleste embeter fordeles ved lodd.
0 # Borgerne vedtar lovene selv.
0 # Folk kan sendes i eksil ved avstemning.
1 # Kvinner har stemmerett.
1 # Politiske partier stiller til valg.
1 # Menneskerettigheter står i Grunnloven.
1 # Velgerne velger representanter hvert fjerde år.
2 # Vanlige folk kan være med og dømme.
2 # Borgere holder taler for å overbevise.
2 # Noen innbyggere har ikke stemmerett.`, hint: "Spør om ordningen finnes i det ene, det andre eller begge systemene." },
    { g: [4, 5], sp: "Handler argumentet om bredde, dybde eller grenser for makten?", k: ["Bredde: hvor mange", "Dybde: hvor mye", "Grenser for makten"], t: `0 # I dag kan de fleste voksne stemme.
0 # I Athen var kvinner og slaver utenfor.
0 # Stemmerettsalderen er senket til 18 år.
1 # Borgerne i Athen avgjorde selv krig og fred.
1 # De fleste norske velgere avgjør bare hvem som skal styre.
1 # Et innbyggerforslag gir rett til behandling, ikke til å bestemme.
2 # Domstolene kan sette en lov til side.
2 # Ingen kan straffes uten lov og dom.
2 # I Athen kunne flertallet sende noen i eksil.`, hint: "Hvem er med, hvor mye får de avgjøre, eller hva er ikke lov?" }],
  M: `5 # Hvilke setninger i elevsvaret er en ekte sammenligning? # Athen lå i Hellas og hadde en stor havn.|*Både i Athen og i Norge har noen innbyggere stått utenfor, men grensen går i dag ved alder og statsborgerskap, ikke ved kjønn.|Stortinget har 169 representanter.|*Mens borgerne i Athen avgjorde sakene selv, avgjør vi hvem som skal avgjøre dem.|Perikles var en kjent leder i Athen. # De to setningene setter samme punkt i begge systemene opp mot hverandre. De andre er riktige, men står alene.`,
  rask: `Velger noen for seg # representativt # direkte|enevelde|oligarki
Avgjør sakene selv # direkte # representativt|føydalt|indirekte
Kvinner i Norge # 1913 # 1814|1898|1945
Alle menn i Norge # 1898 # 1814|1913|1978
Ungdom fra 18 år # 1978 # 1913|1898|1945
Trekkes ut til å dømme # meddommer # statsråd|ordfører|strateg
Én sak, alle stemmer # referendum # riksrett|valgkrets|parlament
Vern mot staten # rettssikkerhet # loddtrekning|flertall|ostrakisme`
});

/* ============================== ROMA ============================== */
FIG.romaKart = () => F.kart("verden", { utsnitt: [22, -13, 58, 45], farg: { IT: "rod", FR: "oransje", ES: "oransje", PT: "oransje", GR: "oransje", TR: "oransje", BG: "oransje", AL: "oransje", MK: "oransje", HR: "oransje", SI: "oransje", BA: "oransje", ME: "oransje", RS: "oransje", XK: "oransje", CH: "oransje", BE: "oransje", LU: "oransje", GB: "oransje", RO: "oransje", HU: "oransje", DE: "oransje", NL: "oransje", AT: "oransje", EG: "oransje", LY: "oransje", TN: "oransje", DZ: "oransje", MA: "oransje", SY: "oransje", LB: "oransje", IL: "oransje", PS: "oransje", JO: "oransje", CY: "oransje", MT: "oransje" }, punkt: [["Roma", 41.9, 12.5, "bla", "v"], ["Kartago", 36.85, 10.3, "bla", "v"], ["Konstantinopel", 41.01, 28.98, "lilla", "h"]] });
his({
  id: "sf12-roma", navn: "Romerriket", ikon: "🦅", om: "Fra bystat til imperium: hvordan holdt Roma sammen så mange folk?", tips: "Tenk på hva som skal til for å styre et område med mange språk, religioner og lange avstander.",
  forklar: () => [
    { t: "Roma var først en bystat. I 509 f.Kr. ble kongen jaget, og byen ble en **republikk**. To **konsuler** styrte ett år om gangen, **senatet** av rike menn ga råd og hadde stor makt, og folkeforsamlingene valgte embetsmenn. Makten var delt, men de rike veide tyngst.", f: F.flyt(["To konsuler, valgt for ett år", "Senatet, rike og erfarne menn", "Folkeforsamlingene", "Folketribuner, som kunne stanse vedtak for vanlige folk"], { farger: ["rod", "lilla", "bla", "gronn"] }) },
    { t: "Gjennom kriger, særlig mot **Kartago**, ble Roma herre over hele Middelhavet. Krigene ga slaver, land og rikdom til noen, mens mange småbønder mistet jorden. Hærførere fikk soldater som var mer lojale mot dem enn mot staten. Republikken gikk i oppløsning. Landene med farge på kartet lå helt eller delvis i riket rundt år 117.", f: FIG.romaKart() },
    { t: "Julius Cæsar tok makten og ble drept i 44 f.Kr. I 27 f.Kr. fikk **Augustus** all reell makt, men han beholdt senatet og kalte seg bare «den fremste borger». Slik **legitimerte** han et enevelde med gamle ord.", f: F.tidslinje([[-509, "Republikk"], [-146, "Kartago ødelagt", "rod"], [-27, "Augustus", "lilla"], [476, "Vest faller", "graa"]], { fra: -600, til: 600, perioder: [[-509, -27, "Republikk", "bla"], [-27, 476, "Keisertid", "lilla"]] }) },
    { t: "**Hva holdt riket sammen?** Hær og skatt, men også veier, felles lover, mynt og latin. Lokale eliter kunne bli romere, og i 212 fikk nesten alle frie innbyggere **borgerrett**. Å låne språk, vaner og byggeskikk kalles **romanisering**, men det lokale forsvant ikke.", f: spalter([["Tvang", "rod", ["legioner", "skatt", "slaveri"]], ["Tilbud", "gronn", ["veier og handel", "borgerrett", "lov og orden"]]]) },
    { t: "**Religionen** skiftet side. Kristne ble i perioder forfulgt, men i 313 fikk de frihet til å utøve troen, og i 380 ble kristendommen statens religion. Rundt 390 ble de gamle kultene forbudt. Nå støttet kirke og keiser hverandre, et mønster som preget Europa i over tusen år.", f: F.flyt(["Kristne en mistenkt minoritet", "313: lovlig religion", "380: statens religion", "Andre religioner blir forfulgt"], { farger: ["graa", "gronn", "lilla", "rod"] }) },
    { t: "**Falt Romerriket i 476?** Keiseren i vest ble avsatt, men riket i øst, med hovedstad i Konstantinopel, varte til 1453. I vest levde kirken, latinen og romerretten videre. **Vanlig feil:** å lete etter én årsak. Borgerkriger, økonomi, press ved grensene og epidemier virket sammen." }
  ],
  H: `-509 # Republikken # romerne avskaffet kongedømmet
-146 # Kartago ødelegges # Roma knuste den store rivalen i Nord-Afrika
-44 # Cæsar drepes # en gruppe senatorer drepte Julius Cæsar
-27 # Augustus # den første keiseren fikk makten
117 # Riket er størst # Romerriket nådde sin største utstrekning
212 # Borgerrett til alle frie # nesten alle frie innbyggere i riket ble romerske borgere
313 # Kristendommen tillates # keiser Konstantin ga de kristne religionsfrihet
476 # Vest faller # den siste keiseren i vest ble avsatt`,
  Q: `1 # Hva slags styre fikk Roma da kongen ble jaget? # Republikk # Direkte demokrati|Keiserdømme|Føydalstat # Makten lå hos valgte embetsmenn, senatet og folkeforsamlingene.
1 # Hvem var den første romerske keiseren? # Augustus # Hannibal|Konstantin|Solon # Han het egentlig Octavian og fikk navnet Augustus, «den opphøyde», i 27 f.Kr.
1 # Hvilket språk spredte seg med Romerriket? # Latin # Gresk|Norrønt|Arabisk # I øst var gresk fortsatt det viktigste språket. I vest utviklet latinen seg til blant annet fransk, spansk og italiensk.
1 # Hvilken by var Romas store rival i krigene om Middelhavet? # Kartago # Bagdad|Babylon|Birka # Kartago lå i dagens Tunisia. Krigene kalles de puniske krigene.
2 # Hvorfor hadde romerne to konsuler samtidig? # For at ingen skulle få all makt alene # For at én kunne styre mens den andre sov|For at både menn og kvinner skulle styre|For at den ene skulle være konge # De kunne stanse hverandre og styrte bare i ett år. Minnet om kongene gjorde romerne redde for enevelde.
2 # Hva kunne en folketribun gjøre? # Stanse vedtak som gikk ut over vanlige folk # Lede legionene i krig uten å spørre senatet|Bestemme hvem som skulle bli den neste keiseren|Dømme prester som spredte vranglære # Ordet veto, «jeg forbyr», stammer fra latin.
2 # Hva skjedde med mange romerske småbønder under de lange krigene? # De mistet jorden til rike godseiere # De fikk alle plass i senatet|De ble fritatt for militærtjeneste|De flyttet til Kartago og ble rike # Store gods med slaver utkonkurrerte småbrukene, og mange flyttet til Roma uten arbeid.
2 # Hva betyr romanisering? # At erobrede folk tok opp romerske vaner # At romerne ga opp språket og kulturen sin|At slaver fra hele riket ble sendt til Roma|At romanske kirker ble bygd over hele Europa # Det skjedde mest i byene og blant de rike, og det gikk begge veier.
2 # Hvilken del av Romerriket varte til 1453? # Den østlige delen, med Konstantinopel # Den vestlige delen, med Roma som hovedstad|Britannia, etter at legionene dro hjem|De rike provinsene i Nord-Afrika # Østromerriket kalles også Bysants. Osmanene erobret hovedstaden i 1453.
3 # Augustus kalte seg ikke konge. Hvorfor? # Kongetittelen vekket motstand # Han hadde mindre makt enn konsulene|Han ville gi makten tilbake til folket|Loven krevde at en konge var født i Hellas # Han skjulte en ny maktform bak kjente ord. Det gjorde overgangen lettere å godta.
3 # Hva var fordelen for Roma ved å gi borgerrett til lokale ledere? # De fikk egen interesse av at riket besto # De slapp å betale skatt til keiseren|De måtte flytte til hovedstaden|De ble slaver dersom de protesterte # Å dele på fordelene gjorde det billigere å styre enn bare å bruke hæren.
3 # Hvordan påvirket Romerriket folk i Norge, som aldri ble erobret? # Gjennom handel, gaver og nordboere i romersk tjeneste # Gjennom veier, badeanlegg og byer romerne bygde på Østlandet|Gjennom en årlig skatt som ble sendt til keiseren|Det gjorde ikke det, for folk her hadde aldri hørt om riket # Romerske glass, våpen og bronsekar er funnet i norske graver fra de første århundrene etter Kristus.
3 # Hva var det viktigste skiftet i 380? # Kristendommen ble påbudt i riket # Kristendommen ble forbudt i hele riket|Alle religioner i riket ble likestilt|Keiseren ble selv dyrket som gud # I 313 fikk de kristne lov til å tro. I 380 måtte andre tilpasse seg dem.
4 # Hvorfor er det misvisende å si at «Romerriket falt i 476»? # Riket i øst besto, og i vest var makten svekket før # Byen Roma ble ikke erobret av noen før i 1066, seks hundre år senere|Den siste keiseren i vest beholdt i virkeligheten makten|Kildene fra 476 ble diktet opp av lærde i renessansen # Året markerer slutten på en rekke keisere, ikke en brå forandring for alle.
4 # Hvordan kunne kirken overleve da staten i vest gikk i oppløsning? # Den hadde egne ledere, inntekter og nettverk # Den hadde den største hæren i Europa på denne tiden|Den flyttet hele ledelsen til Konstantinopel|Den ble styrt av folkeforsamlingen i Roma # Biskopene overtok mange oppgaver embetsmennene hadde hatt, og bevarte skrift og latin.
4 # Tacitus lar en fiende av Roma si at romerne lager en ødemark og kaller det fred. Hva er mest interessant ved det? # At en romer kunne skrive kritisk om imperiet # At fienden må ha skrevet teksten selv, og på latin|At romerne aldri førte krig etter Augustus|At ordene er skrevet ned av et øyenvitne # Tacitus la ordene i munnen på en høvding i Skottland, Calgacus. Slike taler er forfatterens eget verk, men de viser at erobringene ble diskutert.
5 # Hva er den beste historiske parallellen til at Augustus beholdt senatet? # Et diktatur som holder valg uten reell konkurranse # Et kongehus i et demokrati, der kongen bare har symbolsk makt|Et parti som taper et valg og gir fra seg makten|En domstol som opphever en ulovlig lov # Formen er beholdt, innholdet er endret. Kongehus i demokratier er det motsatte: gammel form, men makten er flyttet til folket.
5 # En debattant sier: «Roma falt på grunn av innvandring, og det samme vil skje med oss.» Hva er den beste faglige innvendingen? # Den velger én årsak av mange og overser forskjellene # Romerriket falt egentlig aldri, verken i øst eller i vest|Historien gjentar seg alltid, så sammenligningen må være riktig|Bare de som levde i Romerriket, kan uttale seg om hvorfor det falt # Slike paralleller er historiebruk. Romerriket hadde borgerkriger, epidemier og svak økonomi, og folk utenfra hadde lenge vært en del av hæren og riket.
3 # Romerretten har ingen ruiner du kan besøke. Hvor kan du likevel finne spor av den i dag? # I regler om avtaler og eiendom # I stavemåten til norske gårdsnavn|I ordningen med allemannsretten|I reglene for olympiske leker # Romerretten har preget lovgivningen i store deler av Europa.
5 # En student skriver at romersk lov «lever videre» i Europa. Hva må studenten vise for å skille kontinuitet fra tilfeldig likhet? # Hvordan reglene ble tatt vare på og brukt på nytt # At to lover fra ulike tider ligner på hverandre|At Romerriket var både stort og mektig|At det finnes latinske ord i loven # Romerretten ble samlet i Konstantinopel på 500-tallet og studert på nytt ved universitetene fra slutten av 1000-tallet. Likhet alene kan ha andre grunner.
45 # Hva kan ha bidratt til at riket i vest gikk i oppløsning? # borgerkriger om keisermakten|epidemier og svakere økonomi|press ved grensene # at alle romere flyttet til Norden|at latinen ble forbudt # Historikere har foreslått svært mange årsaker. De fleste legger vekt på at flere virket sammen.
34 # Hva holdt Romerriket sammen? # hæren|veinettet|borgerrett til lokale ledere|felles lov # én felles folkeavstemning hvert år|at alle hadde samme morsmål # Både tvang og fordeler bandt riket sammen.`,
  P: `1 # Roma var en republikk før byen fikk keisere. # Roma hadde keisere før byen ble en republikk.
2 # Norge var aldri en del av Romerriket. # Norge var en romersk provins i 200 år.
2 # Slaveri var viktig for økonomien i Romerriket. # Slaveri var forbudt i Romerriket.
3 # Romerske borgere kunne ha svært ulik bakgrunn. # Bare de som var født i byen Roma, kunne være romerske borgere.
3 # Etter 380 ble andre religioner enn kristendommen etter hvert forbudt. # Etter 380 fikk alle religioner i riket like vilkår.
4 # Mange romerske ordninger levde videre etter 476. # Alt romersk forsvant fra Europa i 476.
5 # Republikken hadde valg, men makten var ujevnt fordelt. # Republikken ga alle innbyggere like mye makt.`,
  B: `1 # republikk # en stat uten konge eller keiser # =
1 # senat # forsamlingen av rike og erfarne menn i Roma # senatet
1 # provins # et erobret område styrt av en romersk stattholder # =
2 # konsul # en av to øverste ledere, valgt for ett år # konsuler
2 # legion # en avdeling på rundt 5000 romerske soldater
2 # imperium # et stort rike som styrer over mange folk # =
2 # romerrett # det romerske systemet av lover og rettsregler # =
3 # romanisering # at folk i riket tok opp romersk språk og levemåte # =
3 # folketribun # embetsmann som skulle verne vanlige folk mot overgrep
4 # Østromerriket # den delen av riket som varte til 1453 # Bysants`,
  R: `3 # Hvordan kunne republikken bli til et keiserdømme? Sett leddene i rekkefølge. # Kriger gir store erobringer|Rike blir rikere, mens småbønder mister jorden|Jordløse menn blir soldater hos rike hærførere|Hærførerne kjemper mot hverandre om makten|Vinneren styrer alene, men beholder de gamle ordene # Augustus var vinneren av den siste borgerkrigen.`,
  A: `23 # Koble det romerske til sporet i dag. # latin = italiensk, spansk og fransk|juli og august = måneder oppkalt etter herskere|veto = retten til å stanse et vedtak|romerretten = regler om avtaler og eiendom|senatet = navn på et kammer i mange parlamenter # Romerriket er borte, men ordene og ordningene brukes ennå.`,
  Y: `2 # I [republikken|keisertiden|kongetiden] var det to konsuler som styrte i [ett år|ti år|hele livet]. Etter Augustus lå den virkelige makten hos [keiseren|folketribunen|konsulene]. # Titlene besto, men makten flyttet seg.
4 # Augustus ga seg ut for å [gjenreise|avskaffe|glemme] republikken, mens han i virkeligheten [samlet|delte|solgte] makten. Det er et eksempel på [legitimering|romanisering|demokratisering]. # Kjente former gjorde en ny maktfordeling lettere å godta.`,
  S: [{ g: [1, 2, 3], sp: "Kjennetegner dette mest republikken eller keisertiden?", k: ["Republikken", "Keisertiden"], t: `0 # To konsuler styrer i ett år.
0 # Folketribuner stanser vedtak.
0 # Roma kriger mot Hannibal og Kartago.
0 # Senatet er statens viktigste organ.
1 # Augustus er «den fremste borger».
1 # Riket er på sitt største, i år 117.
1 # Nesten alle frie får borgerrett.
1 # Kristendommen blir statsreligion.
1 # Én mann har kontroll over hele hæren.`, hint: "Skillet går i 27 f.Kr. Er makten delt eller samlet?" }],
  K: [[kilde("De tok på seg toga, lærte språket vårt og bygde bad og søylehaller. De uerfarne kalte det kultur. I virkeligheten var det en del av slaveriet.", "Fra en bok om Britannia", "Tacitus, romersk historiker, fritt gjengitt", "rundt år 98"), `3 # Hvilket fenomen beskriver Tacitus? # Romanisering # Ostrakisme|Kristning|Republikanisme # De erobrede tar opp klær, språk og byggeskikk fra Roma.
4 # Hva mener han med at kulturen var «en del av slaveriet»? # At vanene gjorde folk lettere å styre # At alle briter ble solgt som slaver|At romerne tvang folk til å bade|At britene ikke hadde kultur fra før # Den som vil ligne på herskerne, gjør sjelden opprør. Tacitus ser kulturen som maktmiddel.
5 # Hvorfor bør vi ikke bruke teksten som direkte bevis på hva britene følte? # Den er skrevet av en romer med eget ærend # Den er skrevet på britenes eget språk|Den handler om en provins romerne aldri hadde|Den er for kritisk til å være ekte # Han brukte britene til å si noe til romerske lesere. Britenes egne stemmer mangler.`]],
  X: [[[1, 2, 3, 4, 5], .9, landK("europa", `12 # GR # Romerne beundret kulturen her og tok opp mye av kunsten, gudene og filosofien. Trykk på landet. # Hellas ble romersk i 146 f.Kr., men gresk språk og kultur hadde høy status.
23 # FR # Romerne kalte det meste av dette området Gallia, og Cæsar erobret det. Trykk på landet der det meste av Gallia lå. # Gallia var omtrent dagens Frankrike og Belgia.
23 # ES # Romerne kalte halvøya Hispania. Trykk på det største landet der. # Hispania omfattet både Spania og Portugal.
34 # TR # Konstantinopel ble hovedstad for riket i øst. Trykk på landet der byen ligger. # Konstantinopel heter i dag Istanbul og ligger i Tyrkia.
45 # GB # Keiser Hadrian lot bygge en mur på tvers av øya her for å markere grensen. Trykk på landet. # Hadrians mur går tvers over det nordlige England.
45 # RO # Språket her stammer fra latin, selv om landet ligger langt øst. Trykk på landet. # Romania, den gangen Dacia, ble erobret av keiser Trajan i år 106.`, { utsnitt: [34, -9, 59, 41] })]],
  rask: `Første keiser # Augustus # Hannibal|Solon|Tacitus
Rivalen i Afrika # Kartago # Korint|Birka|Babylon
Språket i riket # latin # norrønt|arabisk|persisk
Styrte ett år # konsul # senator|keiser|farao
Vern for vanlige folk # folketribun # legionær|patrisier|keiser
Stat uten konge # republikk # monarki|dynasti|enevelde
Varte til 1453 # Østromerriket # republikken|Gallia|Kartago
Å bli mer romersk # romanisering # kristning|domestisering|ostrakisme`
});

/* ============================== FØYDALSAMFUNNET ============================== */
FIG.lag = () => lagdelt([["Kongen", "gul", "styrer av Guds nåde, gir land og vern"], ["Stormenn og biskoper", "lilla", "får len mot troskap og soldater"], ["Riddere", "bla", "får gods mot krigstjeneste"], ["Bønder og livegne", "gronn", "arbeider og betaler, får vern"]]);
FIG.jord1520 = () => F.soyler([["Kirken", 44, "lilla"], ["Bønder og andre private", 40, "gronn"], ["Adelen", 12, "bla"], ["Kongen", 4, "gul"]], { enhet: "%" });
his({
  id: "sf12-foydal", navn: "Makt i middelalderen", ikon: "🏰", om: "Len, troskap, stender og kirke: hvem hadde makten, og hvorfor ble den godtatt?", tips: "Spør: Hva får hver part, hva må de gi, og hva begrunner de det med?",
  forklar: () => [
    { t: "Etter Romerrikets fall i vest var statene svake. Kongene manglet penger og embetsmenn. Løsningen mange steder ble å gi bort land, et **len**, i bytte mot **troskap** og soldater. Historikere har kalt dette **føydalisme**. Mottakeren kalles **vasall**.", f: FIG.lag() },
    { t: "**Bøndene** bar systemet. Mange var **livegne**: De kunne ikke flytte eller gifte seg uten lov fra godseieren, og de måtte arbeide på jorden hans. Til gjengjeld skulle de ha vern og en jordlapp å leve av. De var ufrie, men ikke slaver som kunne selges hver for seg.", f: F.flyt(["Bonden gir arbeid og avling", "Godseieren gir vern og jord", "Godseieren gir kongen soldater", "Kongen gir godseieren rett til jorden"], { ring: true, farger: ["gronn", "bla", "lilla", "gul"] }) },
    { t: "**Tre stender.** Geistlige på 1000-tallet skrev at Gud hadde delt mennesker i tre: de som ber, de som kriger og de som arbeider. Da ble ulikheten **naturlig og hellig**. Dette er makt som er legitimert med religion og tradisjon.", f: spalter([["De som ber", "lilla", ["prester, munker, nonner"]], ["De som kriger", "bla", ["konge, adel, riddere"]], ["De som arbeider", "gronn", ["bønder, håndverkere"]]]) },
    { t: "**Hvem står øverst, paven eller kongen?** Begge mente å ha makten fra Gud. I 1077 sto den tyske kongen Henrik 4. som botsøvende utenfor borgen i Canossa for å bli løst fra bannlysning av paven. Striden gjaldt hvem som skulle utnevne biskoper, for biskoper styrte land og penger.", f: F.flyt(["Kongen utnevner biskoper", "Paven forbyr det", "Paven bannlyser kongen", "Stormennene vakler i troskapen", "Kongen må be om tilgivelse"], { farger: ["gul", "lilla", "lilla", "bla", "gul"] }) },
    { t: "**Norge var annerledes.** De fleste norske bønder var personlig frie. Mange leide jord som **leilendinger** og betalte **landskyld**, men de kunne si opp avtalen og flytte. Riddere og store gods var det få av. Kirken ble likevel en stor jordeier.", f: FIG.jord1520() },
    { t: "**Pass på:** Pyramiden er en **modell**, laget senere. Ingen i middelalderen kalte systemet føydalisme, og det var store forskjeller fra land til land. Makten møtte også grenser: I England måtte kongen i **1215** godta Magna Carta, som sa at også kongen måtte følge loven." }
  ],
  H: `800 # Karl den store # frankerkongen ble kronet til keiser i Roma
1066 # Normannerne i England # Vilhelm Erobreren tok makten og delte ut jord til sine menn
1077 # Canossa # kong Henrik 4. ba paven om tilgivelse
1215 # Magna Carta # den engelske kongen måtte godta at også han var bundet av loven
1274 # Landsloven i Norge # Magnus Lagabøte ga én lov for hele landet
1349 # Svartedauden # pesten gjorde arbeidskraft til mangelvare
1381 # Opprør i England # engelske bønder gjorde opprør mot skatt og livegenskap`,
  Q: `1 # Hva var et len? # Jord gitt i bytte mot troskap og tjeneste # Et lån av penger som måtte betales med renter|En skatt på salt og korn som gikk til kongen|En straff for å bryte loven # Den som fikk lenet, ble kongens vasall.
1 # Hva var en livegen? # En bonde som var bundet til godset # En fri bonde som eide sin egen gård|En soldat i kongens livvakt|En munk som hadde avlagt løfte # Livegne var bundet til jorden og måtte arbeide for godseieren.
1 # Hvem hørte til «de som ber»? # Prester, munker og nonner # Riddere og adelsmenn på borgene|Bønder og fiskere|Kjøpmenn og bankfolk i byene # Dette var den første av de tre stendene.
1 # Hva var landskyld? # Leie for jord # En straff for tyveri|En skatt til paven|En gave til kongen # Leilendingen betalte landskyld til den som eide jorden, ofte i varer som smør, korn eller skinn.
2 # Hva fikk vasallen, og hva måtte han gi? # Han fikk land og ga soldater og råd # Han fikk soldater og ga land|Han fikk frihet og ga fra seg troen|Han fikk gull og ga skip # Forholdet var gjensidig: Også kongen hadde plikter mot vasallen.
2 # Hva var forskjellen på en livegen og en norsk leilending? # Leilendingen var personlig fri og kunne flytte # Leilendingen eide alltid jorden han dyrket, selv|Den livegne slapp å betale avgifter til godseieren|Den livegne kunne velge seg ny godseier når han ville # Begge betalte for jord de ikke eide, men rettslig sto de svært ulikt.
2 # Hva sto striden mellom paven og den tyske kongen om? # Hvem som skulle utnevne biskoper # Hvem som skulle lede korstogene|Om Bibelen kunne oversettes|Om prester kunne lese latin # Biskopene hadde både åndelig og verdslig makt. Derfor var utnevnelsen så viktig.
2 # Hva var nytt med Magna Carta? # Kongen måtte følge loven # Alle engelskmenn fikk stemmerett|Livegenskapet ble avskaffet|Kirken mistet jorden sin # Avtalen vernet først og fremst stormennene, men tanken om en konge under loven fikk stor betydning.
2 # Hva betyr det å bli bannlyst? # Å bli stengt ute fra kirken # Å bli dømt til døden|Å miste retten til å eie jord|Å bli sendt på korstog # For en konge var det farlig: Undersåttene kunne mene at de ikke lenger skyldte ham lydighet.
3 # Hvorfor var læren om de tre stendene nyttig for dem med makt? # Den fikk ulikheten til å virke villet av Gud # Den gjorde det lett for bønder å skifte stand|Den ga bøndene rett til å velge ny konge|Den viste at alle hadde like mye å gjøre # Den som protesterte, protesterte da mot Guds orden, ikke bare mot godseieren.
3 # Hvorfor svekket det en konge å gi bort mye land? # Vasallene fikk egne inntekter og soldater # Bøndene sluttet å dyrke jorden og flyttet til byen|Landet ble delt i for små biter til å dyrkes|Han måtte spørre paven om lov hver gang # Etter noen generasjoner ble mange len arvelige, og stormennene kunne trosse kongen.
3 # Hvorfor hadde kirken så mye jord mot slutten av middelalderen? # Folk ga gaver for sjelen, og kirken delte aldri arven # Kirken hadde alltid eid all jord og leide den ut til bønder og adel|Kongen ga hele landet til paven i bytte mot kronen|Bøndene mistet jorden i kriger mot kirken # Når adelen døde ut eller delte arven, beholdt kirken alt den hadde fått.
3 # Hvem beskriver godt en norsk bonde på 1200-tallet? # Fri, men leide ofte jorden # Livegen under en ridder på en borg|Eid av kongen som trell|Fri og eide alltid jorden selv # Trelldommen var på vei ut, og livegenskap av den typen vi finner i Frankrike, ble ikke vanlig i Norge.
4 # Mange historikere er skeptiske til ordet føydalisme. Hva er hovedinnvendingen? # Det får svært ulike samfunn til å se like ut # Det ble brukt av bøndene som skjellsord|Det gjelder bare forholdet mellom pave og konge|Det ble forbudt av kirken i middelalderen # Begrepet kom lenge etter middelalderen. Det kan være nyttig som modell, så lenge vi husker at virkeligheten varierte.
4 # Hvorfor kunne en konge i middelalderen ikke bare gjøre som han ville? # Han var avhengig av stormenn, kirke og sedvane # Han ble valgt av bøndene for noen få år om gangen|Han hadde ikke lov til å eie jord eller ha egne soldater|Han måtte adlyde alle vedtak fra byene # Makten var fordelt på mange. En sterk sentralmakt kom først senere.
4 # Hva var det som egentlig truet Henrik 4. da han ble bannlyst? # At stormennene fikk en grunn til å svikte ham # At paven hadde en større hær enn ham|At han ikke lenger kunne reise til Italia|At bøndene ble protestanter # Bannlysningen virket fordi folk trodde på den. Det viser hvor mye legitimitet betydde.
5 # Diagrammet viser hvem som eide jorden i Norge før reformasjonen. Hva kan det være med på å forklare? # At kongen hadde mye å vinne på å overta kirkegodset # At bøndene var rikere enn både kirken, kongen og adelen|At adelen i Norge var sterkere enn adelen i Danmark|At kirken i Norge ikke hadde noen interesse av politikk # Kongen eide lite, kirken mye. I 1537 tok kongen over kirkens jord. # Sammenlign kongens og kirkens søyle, og tenk på hva som skjedde i 1537. # jord1520
5 # En lærer sier: «Folket i middelalderen godtok sin plass.» Hvilket belegg taler mot? # Bondeopprørene i Frankrike og England # Læren om de tre stendene som Gud ville ha|Prekener om lydighet mot herren|At mange bønder betalte det de skyldte # Prekener viser hva øvrigheten ønsket. Opprørene viser at mange ikke var enige.
5 # Hvilken moderne ordning ligner mest på et gjensidig forhold mellom herre og vasall? # En allianse der en stormakt gir vern mot støtte # Et stortingsvalg der alle voksne har én stemme hver|En straffesak som avgjøres av en uavhengig domstol|En velferdsstat der alle har de samme rettighetene # Likheten er gjensidige løfter mellom ulikt sterke parter. Forskjellen er at stater i dag i prinsippet er suverene og likestilte.
45 # Hva kunne begrunne makten til en konge i middelalderen? # arv og slekt|salving i kirken|seier i krig|støtte fra stormennene # flertall ved et allment valg|en skriftlig grunnlov vedtatt av folket # Legitimiteten hvilte på Gud, blod, styrke og avtaler mellom de mektige.`,
  P: `1 # I føydalsamfunnet ga kongen land i bytte mot troskap. # I føydalsamfunnet eide alle bønder jorden sin selv.
2 # De fleste norske bønder på 1200-tallet var personlig frie. # De fleste norske bønder på 1200-tallet var livegne.
2 # Både paven og kongen mente at makten kom fra Gud. # Paven mente at makten kom fra folket.
3 # Biskoper kunne være både kirkeledere og store jordeiere. # Biskoper fikk ikke lov til å eie eller styre jord.
3 # Magna Carta vernet særlig de mektige. # Magna Carta ga alle engelske bønder politiske rettigheter.
4 # Føydalpyramiden er en forenklet modell. # Føydalpyramiden er tegnet av en konge i middelalderen.
5 # Makt trenger både midler og en begrunnelse. # Den som har soldater, trenger aldri å begrunne makten sin.`,
  B: `1 # len # jord eller embete gitt mot troskap og tjeneste # =
1 # vasall # en som får len og lover troskap # =
1 # livegen # en bonde som er bundet til godset # livegne
2 # leilending # en bonde som leier jorden han dyrker # leilendinger
2 # landskyld # årlig leie for jord i Norge # =
2 # stand # en samfunnsgruppe med egne rettigheter og plikter # stender
2 # bannlysning # å stenge noen ute fra kirkens fellesskap # bann|bannlyse
3 # føydalisme # styre bygd på land i bytte mot troskap # føydalsamfunn|føydalsystem
3 # sedvane # skikk som har fått kraft som lov
4 # verdslig makt # makt over land og folk, i motsetning til kirkelig makt`,
  R: `3 # Hvordan utviklet striden om biskopene seg? Sett leddene i rekkefølge. # Kongen utnevner biskoper som er lojale mot ham|Paven forbyr kongen å gjøre det|Kongen erklærer at paven er avsatt|Paven bannlyser kongen|Kongen ber om tilgivelse i Canossa # Dette skjedde på 1070-tallet. Et kompromiss kom først i 1122.`,
  A: `23 # Koble personen til det han eller hun hadde å tilby. # kongen = land og titler|ridderen = krigstjeneste|bonden = arbeid og avling|biskopen = velsignelse og skrivekyndige folk # Alle var avhengige av hverandre, men ikke like mye.`,
  Y: `2 # En leilending var personlig [fri|ufri|adelig], men betalte [landskyld|løsepenger|toll] til den som eide jorden. En livegen kunne ikke [flytte|arbeide|be] uten lov. # Forskjellen gjelder personlig frihet, ikke bare økonomi.
4 # At kongen ble salvet i kirken, ga ham [legitimitet|soldater|gjeld]. Samtidig ga det kirken [innflytelse over|makt til å avskaffe|mindre betydning for] kongemakten. # Den som gir velsignelsen, kan også true med å ta den tilbake.`,
  S: [{ g: [1, 2, 3, 4], sp: "Passer dette best på livegne bønder eller på norske leilendinger?", k: ["Livegne på gods", "Norske leilendinger"], t: `0 # må ha lov fra herren for å gifte seg
0 # er bundet til jorden de er født på
0 # arbeider flere dager i uken på herrens jord
0 # dømmes av godseierens egen domstol
1 # kan si opp leien og flytte
1 # betaler landskyld i smør, korn eller skinn
1 # møter på tinget
1 # er personlig frie`, hint: "Spør hvem som bestemmer over personen, ikke bare over jorden." },
    { g: [3, 4, 5], sp: "Hvordan legitimeres makten her?", k: ["Religion", "Tradisjon", "Avtale"], t: `0 # Kongen er salvet av erkebiskopen.
0 # Gud har delt mennesker i tre stender.
0 # Den som trosser fyrsten, trosser Guds orden.
1 # Slik har det vært siden våre fedres tid.
1 # Min far og hans far satt med denne jorden.
1 # Sedvanen sier at tinget skal møtes her.
2 # Kongen lover å verne oss, og vi lover troskap.
2 # Kongen har satt seglet sitt under løftene i 1215.
2 # Får vi ikke rettighetene våre, faller løftet vårt bort.`, hint: "Viser begrunnelsen til Gud, til gammel skikk eller til gjensidige løfter?" }],
  K: [[kilde("Jeg blir din mann fra denne dag, med liv og lemmer, og skal være deg tro mot alle fiender. Og du skal holde meg den jorden jeg får av deg, og verne meg mot dem som vil ta den.", "Fra en troskapsed", "En ny vasall, " + TENKT + " etter vanlig mønster", "1100-tallet"), `2 # Hvem snakker i eden? # Vasallen # Kongen|En livegen bonde|En biskop på korstog # Han lover troskap i bytte mot jord og vern.
3 # Hvilket ord beskriver best forholdet i eden? # Gjensidig # Likestilt|Frivillig for bøndene|Hemmelig # Begge har plikter, men de er ikke likestilte: Den ene er den andres «mann».
5 # Hva kunne en vasall mene at han hadde rett til dersom herren ikke vernet ham? # Å bryte troskapen # Å bli konge i hans sted|Å avskaffe len for alle|Å selge jorden til bøndene # Når løftet er gjensidig, kan brudd fra den ene parten oppheve plikten til den andre. Slike tanker lå også bak kravene i 1215.`]],
  rask: `Jord mot troskap # len # skyld|tiende|toll
Mottar et len # vasall # leilending|legat|trell
Bundet til godset # livegen # vasall|leilending|ridder
Leier jorden # leilending # vasall|konsul|adelsmann
Leie for jord # landskyld # tiende|leidang|bot
Kongen under loven # Magna Carta # Canossa|Kongespeilet|ostrakisme
Henrik 4. ber om nåde # Canossa # Worms|Roma|Lübeck
Stengt ute av kirken # bannlyst # salvet|kronet|døpt`
});

/* ============================== RIKSSAMLING OG KRISTNING ============================== */
his({
  id: "sf12-rikssamling", navn: "Rikssamling og kristning", ikon: "⚔️", om: "Hvordan ble Norge ett kongerike, og hva hadde kirken med saken å gjøre?", tips: "Skill mellom hva samtidige kilder viser, og hva sagaene forteller 200 til 300 år etterpå.",
  forklar: () => [
    { t: "Rundt 800 var Norge delt mellom høvdinger og småkonger. Bygdene hadde egne **ting**, der frie menn avgjorde tvister. Fra slutten av 800-tallet prøvde noen konger å få makt over større deler av landet. Vi kaller det **rikssamlingen**, og den tok flere hundre år.", f: F.tidslinje([[872, "Hafrsfjord, tradisjonelt år"], [1030, "Stiklestad", "rod"], [1153, "Erkebispesete", "lilla"], [1274, "Landsloven", "gronn"]], { fra: 780, til: 1340, perioder: [[872, 1274, "Rikssamlingen", "bla"]] }) },
    { t: "**Harald Hårfagre** vant et slag i Hafrsfjord mot slutten av 800-tallet. Året 872 er en senere beregning og er usikkert. Han hadde trolig mest makt på Sørvestlandet. Den som kontrollerte leia langs kysten, kunne ta toll og avgifter av varer og skip.", f: F.kart("norge", { utsnitt: [57.6, 3.5, 65.5, 15], punkt: [["Hafrsfjord", 58.93, 5.65], ["Moster", 59.7, 5.38, "gronn"], ["Bergen", 60.39, 5.32, "graa"], ["Nidaros", 63.43, 10.4, "lilla", "v"], ["Stiklestad", 63.8, 11.56, "rod", "h"]] }) },
    { t: "**Kristendommen kom på to måter.** Nedenfra gjennom reiser, handel, slaver og ekteskap over flere generasjoner. Ovenfra gjennom konger som Olav Tryggvason og Olav Haraldsson, som også brukte trusler og vold. Kristne graver på Vestlandet er eldre enn de to kongene.", f: spalter([["Nedenfra", "gronn", ["handel og reiser", "kristne treller", "langsom endring"]], ["Ovenfra", "rod", ["konger og biskoper", "lov og tvang", "raskere endring"]]]) },
    { t: "**Hva vant kongen på det?** Kirken hadde skrift, embetsmenn og en organisasjon som dekket hele landet. Én Gud i himmelen passet godt med én konge på jorden. Olav Haraldsson falt på **Stiklestad i 1030**. Året etter ble han regnet som helgen, og senere konger styrte som arvinger etter en hellig konge.", f: F.flyt(["Kongen gir kirken jord og vern", "Kirken gir kongen skrift, folk og velsignelse", "Kongemakten blir sterkere og mer stabil"], { farger: ["gul", "lilla", "gronn"] }) },
    { t: "Etter lange borgerkriger på 1100- og 1200-tallet ble regler for tronfølge og lov viktigere. I **1274** fikk landet **Magnus Lagabøtes landslov**, en av de første lovene i Europa for et helt rike. Straff skulle avgjøres av domstoler, ikke ved privat hevn.", f: F.flyt(["Landsdelslover for hvert ting", "Borgerkriger om tronen", "Fast arvefølge", "Én lov for hele landet"], { farger: ["graa", "rod", "bla", "gronn"] }) },
    { t: "**Vær kritisk:** Mye av det vi «vet», kommer fra **Snorre**, som skrev rundt 1230. Han laget en sammenhengende fortelling om konger. Samtidige skaldedikt, runesteiner, graver og mynter er knappere, men nærmere. På 1800-tallet ble rikssamlingen brukt til å bygge den nye nasjonen." }
  ],
  H: `872 # Hafrsfjord # slaget der Harald Hårfagre etter tradisjonen samlet Norge # 25
995 # Olav Tryggvason # Olav Tryggvason kom hjem, tok makten og drev kristning med tvang
1024 # Mostertinget # kristenretten ble etter tradisjonen vedtatt på Moster # 3
1030 # Stiklestad # Olav Haraldsson falt i kamp mot en hær av stormenn og bønder
1066 # Stamford Bridge # Harald Hardråde falt i England
1153 # Erkebispesete # Nidaros ble sentrum for kirken i Norge og øyene i vest # 2
1163 # Tronfølgelov # loven sa at én konge skulle arve riket # 2
1274 # Landsloven # Magnus Lagabøte ga én lov for hele landet
1319 # Union med Sverige # Magnus Eriksson arvet begge rikene`,
  Q: `1 # Hvem forbinder sagaene med slaget i Hafrsfjord? # Harald Hårfagre # Olav Haraldsson|Håkon Håkonsson|Magnus Lagabøte # Han regnes tradisjonelt som den første kongen over Norge.
1 # Hva skjedde på Stiklestad i 1030? # Olav Haraldsson falt i kamp # Norge fikk sin første lov|Harald Hårfagre ble kronet|Den første stavkirken ble innviet # Han ble regnet som helgen allerede året etter.
1 # Hva var et ting? # En forsamling der frie menn avgjorde saker # Et slott der kongen bodde deler av året|En skatt på avlingen, betalt til kirken|En hær av soldater som kongen leide # Tinget var både domstol og sted for felles vedtak.
1 # Hva heter loven Magnus Lagabøte ga i 1274? # Landsloven # Grunnloven|Magna Carta|Kongeloven # Den gjaldt for hele riket, og en egen bylov kom kort tid etter.
2 # Hvorfor var kontrollen over leia langs kysten så viktig? # Varer og skip passerte der og kunne avgiftslegges # Det var det eneste stedet det var mulig å dyrke korn|Kysten var ubebodd og lett å forsvare|Paven krevde at kongen skulle bo ved havet # Tørrfisk, pelsverk, hvalrosstann og kvernstein gikk med båt. Navnet Norge betyr trolig «veien mot nord».
2 # Hva var tiende? # En skatt på en tidel av avlingen til kirken # En bot på ti kyr for den som drepte noen|En forsamling av de ti mektigste mennene|En avgift for den som ikke ville på korstog # Den ble innført på 1100-tallet og delt mellom biskop, prest, kirkebygg og fattige.
2 # Hva kunne kirken gi kongen som han manglet fra før? # Folk som kunne skrive og administrere # En flåte av langskip med egne mannskaper|Penger nok til å avskaffe skatten|Soldater som paven sendte fra Roma # Skriftlige brev, lover og jordlister gjorde det mulig å styre et stort område.
2 # Hvorfor ble Olav Haraldsson viktigere som død enn som levende? # Han ble helgen, og kongemakten ble knyttet til ham # Han hadde skrevet en bok om hvordan man styrer|Han ble gravlagt i Roma ved siden av paven|Han hadde delt landet likt mellom sønnene # Pilegrimer kom til Nidaros fra store deler av Nord-Europa, og senere konger viste til Hellig-Olav.
3 # Kristne graver på Vestlandet er eldre enn Olav Haraldsson. Hva tyder det på? # At kristen tro kom gradvis gjennom kontakt utenfra # At Olav Haraldsson aldri fantes|At det ikke fantes hedensk tro i Norge|At kongene hadde kristnet hele landet på 700-tallet # Vikingferder og handel ga lang kontakt med kristne land. Da er det for enkelt å gi to konger hele æren for kristningen.
3 # Hvorfor passet kristendommen bedre enn den gamle troen for en konge som ville samle landet? # Den hadde én lære og én organisasjon for hele landet # Den forbød all krig og all skatt|Den sa at alle menn skulle være konger|Den lot hver høvding bestemme over sin egen kirke # Den gamle troen var knyttet til høvdinger og lokale kultsteder. Når kulten ble forbudt, mistet høvdingene også makt.
3 # Hva var problemet med arveretten til tronen før 1163? # Alle kongesønner kunne kreve tronen # Bare døtre av kongen kunne arve|Kongen måtte velges av paven i Roma|Ingen av sønnene ønsket å bli konge # Også sønner født utenfor ekteskap kunne kreve å bli konge. Det bidro til borgerkrigene.
3 # Hva var nytt i synet på straff i landsloven? # Kongens rettsvesen skulle overta for privat hevn # Alle forbrytelser skulle straffes likt med døden|Den som ble drept, hadde selv skylden|Bare prester kunne dømme i straffesaker # Loven la vekt på at dommeren skulle vurdere skyld og omstendigheter, og vise barmhjertighet der det passet.
4 # Snorre lar Harald Hårfagre love å ikke klippe håret før han har samlet hele Norge. Hvordan bør en historiker bruke historien? # Som kilde til hvordan 1200-tallet så på rikssamlingen # Som et sikkert bevis for hvorfor Harald gikk til krig mot de andre|Ikke i det hele tatt, for sagaer er verdiløse som kilder|Som bevis på at konger ikke klippet håret i vikingtiden # Fortellingen er god litteratur og en viktig levning fra Snorres tid, men svak som beretning om 800-tallet.
4 # Hvorfor sier noen historikere at rikssamlingen først var ferdig på 1200-tallet? # Først da fantes det felles lov og et styre i hele landet # Først da ble hele landet erobret av den svenske kongen|Først da ble det slått fast hvem som vant slaget i Hafrsfjord|Først da sluttet nordmenn å reise på vikingferd # Det kommer an på kriteriet: et slag, en kongetittel eller et styre som faktisk virker.
4 # Hvem tapte mest på at kongen og kirken ble sterkere? # Lokale høvdinger # Leilendinger på kirkens jord|Prester på landsbygda|Kjøpmenn i Bergen # Høvdingene mistet både rollen som religiøse ledere og mye av kontrollen over tingene. Mange løste det ved å gå i kongens tjeneste.
5 # I 1872 ble det reist et stort monument over Harald Hårfagre i Haugesund. Hva sier det mest om? # Behovet for nasjonale symboler på 1800-tallet # Hvor Harald helt sikkert ligger begravet|Hvor stor del av landet Harald faktisk hadde makt over|Hvordan folk på 800-tallet så på Harald # Norge var i union med Sverige, og tusenårsfeiringen viste at landet hadde en egen gammel historie. Gravstedet er ikke bekreftet av arkeologer.
5 # Hvilken setning om kristningen er mest balansert? # Den kom gjennom kontakt og ble fullført av konger med makt # Den ble gjennomført av Olav den hellige alene i løpet av noen få år|Den var helt fredelig, fordi folk flest ønsket seg en ny tro|Den var bare et påskudd kongene brukte for å kreve inn skatt # Setningen har plass til både påvirkning utenfra, frivillige valg og tvang.
5 # Kristenretten forbød blant annet å sette ut nyfødte barn. Hva er det beste spørsmålet å stille til en slik lov? # Hva kan loven si om praksis før den kom? # Hvorfor var folk ondere før i tiden?|Hvilken paragraf var den lengste?|Hvordan kunne loven gjelde når ingen kunne lese? # Et forbud tyder på at skikken fantes, men sier ikke hvor vanlig den var. Loven gjorde dessuten unntak i noen tilfeller.
45 # Hvilke kilder er samtidige eller nesten samtidige med kristningen av Norge? # graver uten gravgods|runesteiner med kors|mynter fra Olav Tryggvasons tid # Snorres kongesagaer|lærebøker fra 1800-tallet # Snorre skrev omtrent 200 år etter Stiklestad.
34 # Hvorfor ga kongene støtte til kirken? # den hadde skriftkyndige folk|den dekket hele landet|den kunne velsigne kongemakten # den hadde avskaffet all skatt|den krevde at tingene ble nedlagt # Kirken trengte på sin side vern og jord fra kongen.`,
  P: `1 # Norge ble samlet til ett rike over lang tid. # Norge ble samlet til ett rike på én dag, i Hafrsfjord.
2 # Året 872 er en senere beregning og er usikkert. # Året 872 er hogd inn på en stein fra slaget.
2 # Nidaros ble erkebispesete på 1150-tallet. # Nidaros ble erkebispesete etter reformasjonen.
3 # Kristendommen kom til Norge både gjennom kontakt og gjennom tvang. # Alle i Norge ble kristne fordi én konge ba dem om det.
3 # Høvdingene mistet makt da den gamle kulten ble forbudt. # Høvdingene fikk mer makt da den gamle kulten ble forbudt.
4 # Snorre skrev mer enn to hundre år etter de første rikssamlingskongene. # Snorre var selv med i slaget i Hafrsfjord.
5 # Fortellingen om rikssamlingen er blitt brukt til å bygge nasjonal stolthet. # Fortellingen om rikssamlingen har aldri vært brukt politisk.`,
  B: `1 # rikssamling # prosessen der Norge ble ett kongerike # =
1 # ting # forsamling som dømte og gjorde vedtak # =
1 # helgen # et hellig menneske som katolikker ber til om hjelp og forbønn # =
2 # tiende # en tidel av avlingen som skatt til kirken # =
2 # leidang # plikten til å stille skip og mannskap for kongen # =
2 # kristenrett # lovreglene om kirke, dåp og helligdager # kristenretten
2 # erkebiskop # lederen for kirken i et stort område
3 # sysselmann # kongens embetsmann i et distrikt
3 # hird # kongens faste følge av krigere og rådgivere # =
4 # tronfølge # reglene for hvem som arver kongemakten # =`,
  R: `2 # Sett hendelsene i rekkefølge. Den eldste skal først. # Harald Hårfagre vinner i Hafrsfjord|Olav Tryggvason blir konge|Olav Haraldsson faller på Stiklestad|Nidaros får egen erkebiskop|Magnus Lagabøte gir landsloven # Fra slutten av 800-tallet til 1274 går det nesten 400 år.`,
  A: `23 # Koble kongen til det han er kjent for. # Harald Hårfagre = Hafrsfjord|Olav Haraldsson = Stiklestad|Harald Hardråde = Stamford Bridge|Magnus Lagabøte = landsloven|Sigurd Jorsalfare = ferden til Jerusalem # Bildet av mange av disse kongene er sterkt preget av sagaene.`,
  Y: `3 # Snorre skrev rundt [1230|1030|872]. Som beretning om Harald Hårfagre er han [usikker|samtidig|sikker], men som levning fra [1200-tallet|800-tallet|1800-tallet] er han verdifull. # Skillet mellom beretning og levning er nyttig også her.
4 # Kirken ga kongen [legitimitet|flåte|gullgruver] og et styre basert på [skrift|minne|loddtrekning]. Kongen ga kirken [vern og jord|rett til å velge konge alene|plikt til å krige]. # Alliansen gjorde begge sterkere, men det ble også strid om hvem som hadde siste ord.`,
  S: [{ g: [2, 3, 4], sp: "Forklarer dette kristningen nedenfra eller ovenfra?", k: ["Nedenfra, gjennom kontakt", "Ovenfra, med makt"], t: `0 # Handelsfolk lar seg døpe på reise i England.
0 # Kristne treller tar med seg troen til gården.
0 # Familier begynner å gravlegge døde uten gravgods.
0 # Korsformede smykker blir vanligere på Vestlandet.
1 # Kongen truer høvdinger til å la seg døpe.
1 # Tinget vedtar bøter for å drive den gamle kulten.
1 # Kongen lar hovene brenne.
1 # Biskoper kommer til landet i kongens følge.`, hint: "Er det vanlige folk som endrer vaner, eller makthavere som bestemmer?" },
    { g: [4, 5], sp: "Hvilken målestokk ligger bak svaret på når Norge ble samlet?", k: ["Militær seier", "Kirke og tro", "Lov og styre"], t: `0 # Etter Hafrsfjord, på slutten av 800-tallet
0 # Da den siste småkongen var slått
0 # Da kongen kontrollerte kysten med flåten sin
1 # Da Nidaros ble erkebispesete
1 # Da hele landet hadde samme helligdager
1 # Da Olav ble en helgen for hele riket
2 # I 1274, med én lov for alle
2 # Da kongen hadde sysselmenn i hele landet
2 # Da tronfølgen ble fast`, hint: "Hva er det som skal til før vi sier at landet er samlet?" }],
  K: [[kilde("Der jeg kom i land, hadde folk to kors på veggen og en hammer under sengen. Da jeg spurte hvem de ba til, svarte bonden: Til den hvite Krist i stuen og til Tor når det tordner på havet.", "brev", "Prest fra England, " + TENKT, "rundt 1020"), `2 # Hva viser kilden om troen på gården? # Gammelt og nytt ble blandet # Alle hadde sluttet å tro|Kristendommen var ukjent|Bare kvinnene var kristne # Overgangen var ofte gradvis, med begge deler side om side.
4 # Hvorfor kan en slik kilde nyansere kongesagaene? # Den viser hverdagen, ikke bare kongens vedtak # Den er skrevet av en konge som selv var til stede|Den beviser at kongene ikke hadde noe med saken å gjøre|Den er yngre og derfor mer pålitelig enn sagaene # Sagaene handler om makthavere. Tro i hjemmene endret seg i et annet tempo.`]],
  X: [[[1, 2, 3, 4], .9, stedK("norge", [["Hafrsfjord", 58.93, 5.65], ["Moster", 59.7, 5.38], "Stiklestad", ["Nidaros", 63.43, 10.4], ["Tønsberg", 59.27, 10.41]], [["Hafrsfjord", "Trykk på stedet der Harald Hårfagre etter tradisjonen vant slaget som samlet Norge.", "Hafrsfjord ligger ved Stavanger."], ["Stiklestad", "Trykk på stedet der Olav Haraldsson falt i 1030.", "Stiklestad ligger i Verdal i Trøndelag."], ["Moster", "Trykk på stedet der kristenretten etter tradisjonen ble vedtatt rundt 1024.", "Moster ligger på øya Bømlo i Sunnhordland, mellom Stavanger og Bergen."], ["Nidaros", "Trykk på byen som ble sete for erkebiskopen og mål for pilegrimer.", "Nidaros er det gamle navnet på Trondheim. Relikviene av Hellig-Olav ble oppbevart i domkirken."]], { utsnitt: [57.6, 3.5, 65.5, 15] })]],
  rask: `Hafrsfjord # Hårfagre # Hardråde|Lagabøte|Hellig-Olav
Falt i 1030 # Hellig-Olav # Snorre|Hårfagre|Lagabøte
Landsloven # 1274 # 872|1030|1537
Skrev kongesagaer # Snorre # Ottar|Luther|Holberg
En tidel til kirken # tiende # landskyld|leidang|toll
Skip til kongen # leidang # tiende|len|hird
Kongens krigerfølge # hird # ting|laug|stand
Erkebispesete # Nidaros # Bergen|Hamar|Moster`
});

/* ============================== ISLAM OG KULTURMØTER ============================== */
his({
  id: "sf12-islam", navn: "Islams verden og kulturmøter", ikon: "🌙", om: "Kunnskap, handel og krig rundt Middelhavet mellom 600 og 1500.", tips: "Et kulturmøte kan være handel, oversettelser, naboskap og krig, ofte på samme tid og sted.",
  forklar: () => [
    { t: "I 622 dro **Muhammed** fra Mekka til Medina. Muslimer regner årene derfra. På hundre år etter hans død i 632 vokste det fram et rike fra Spania til Indus. Lederne ble kalt **kalifer**. De fleste som ble erobret, var kristne, jøder eller zoroastrere, og overgangen til islam tok flere hundre år. Landene med farge på kartet lå helt eller delvis i riket på 700-tallet.", f: F.kart("verden", { utsnitt: [5, -18, 50, 82], farg: { SA: "gronn", YE: "gronn", OM: "gronn", AE: "gronn", QA: "gronn", KW: "gronn", IQ: "gronn", SY: "gronn", JO: "gronn", LB: "gronn", IL: "gronn", PS: "gronn", EG: "gronn", LY: "gronn", TN: "gronn", DZ: "gronn", MA: "gronn", ES: "gronn", PT: "gronn", IR: "gronn", AF: "gronn", PK: "gronn", TM: "gronn", UZ: "gronn", TJ: "gronn", AZ: "gronn", AM: "gronn", GE: "gronn", BH: "gronn" }, punkt: [["Córdoba", 37.88, -4.77], ["Bagdad", 33.31, 44.36], ["Mekka", 21.42, 39.83]] }) },
    { t: "**Bagdad** ble grunnlagt i 762 og ble en av verdens største byer. Lærde med ulik tro oversatte greske, persiske og indiske verk til arabisk, og de bygde videre på dem. Al-Khwarizmi har gitt navn til ordet **algoritme**, og boken hans ga oss ordet **algebra**. Ibn Sinas lærebok i medisin ble brukt i Europa i hundrevis av år.", f: F.flyt(["Greske og indiske verk", "Oversettes til arabisk i Bagdad", "Lærde retter, prøver og utvider", "Oversettes til latin i Spania og Sicilia", "Brukes ved universiteter i Europa"], { farger: ["bla", "gronn", "gronn", "oransje", "lilla"] }) },
    { t: "**Al-Andalus**, det muslimske Spania, hadde store byer der muslimer, kristne og jøder levde side om side. Kristne og jøder fikk beholde troen, men måtte betale en egen skatt og hadde færre rettigheter. Noen perioder var fredelige, andre preget av forfølgelse.", f: spalter([["Samarbeid", "gronn", ["oversettelser", "handel", "leger og håndverkere av ulik tro"]], ["Ulikhet", "oransje", ["egen skatt for ikke-muslimer", "færre rettigheter", "skiftende vern"]]]) },
    { t: "**Korstogene.** I 1095 oppfordret paven kristne til å erobre Jerusalem. Byen ble tatt i 1099 med store drap på innbyggerne, og Saladin tok den tilbake i 1187. Motivene var blandet: tro, avlat, land, eventyrlyst og makt. Samtidig handlet italienske byer med muslimske havner hele tiden.", f: F.tidslinje([[1099, "Korsfarere tar Jerusalem", "rod"], [1187, "Saladin tar byen tilbake", "gronn"], [1204, "Korsfarere plyndrer Konstantinopel", "lilla"], [1291, "Akko faller", "graa"]], { fra: 1070, til: 1320 }) },
    { t: "**Norge var med.** Tusener av arabiske sølvmynter er funnet i Norden. De kom med handelen langs elvene i øst. I 922 beskrev utsendingen **Ibn Fadlan** nordboere han møtte ved Volga. Kong Sigurd Jorsalfare seilte til Jerusalem rundt 1110. **Vanlig feil:** å se to lukkede sivilisasjoner. Folk flyttet, handlet, giftet seg og lærte av hverandre." }
  ],
  H: `622 # Reisen til Medina # Muhammed dro fra Mekka, og den islamske tidsregningen begynner
711 # Til Spania # muslimske styrker krysset Gibraltarstredet
762 # Bagdad grunnlegges # kalifen lot bygge en ny hovedstad ved Tigris
922 # Ibn Fadlan ved Volga # en utsending fra Bagdad beskrev nordboere
1099 # Jerusalem inntas # det første korstoget nådde målet
1187 # Saladin # muslimene tok Jerusalem tilbake
1204 # Konstantinopel plyndres # korsfarere vendte seg mot en kristen by
1258 # Bagdad ødelegges # mongolene inntok byen
1492 # Granada faller # det siste muslimske riket i Spania ble erobret`,
  Q: `1 # Hvilket år begynner den islamske tidsregningen? # 622 # 476|1099|1492 # Det var året Muhammed dro fra Mekka til Medina.
1 # Hva het lederne av det islamske riket? # Kalifer # Konsuler|Faraoer|Paver # Kalif betyr etterfølger, altså etterfølger etter Muhammed som leder.
1 # Hvilken by var et stort senter for vitenskap på 800-tallet? # Bagdad # London|København|Paris # Her ble verk fra mange språk samlet og oversatt.
1 # Hva het det muslimske området i dagens Spania og Portugal? # Al-Andalus # Kalmar|Britannia|Normandie # Navnet lever videre i regionen Andalucía.
2 # Hvor kommer ordet algoritme fra? # Fra navnet til matematikeren al-Khwarizmi # Fra en by i Italia der man lærte å regne|Fra et gresk ord som betyr tall|Fra navnet på en romersk keiser # Han arbeidet i Bagdad på 800-tallet. Boken hans om likninger ga også navnet algebra.
2 # Hva gjorde lærde i Bagdad med de greske verkene? # De oversatte, prøvde og bygde videre på dem # De brente dem fordi de var skrevet av hedninger|De solgte dem videre til paven i Roma|De kopierte dem uten å forstå innholdet # De var ikke bare bevarere. De rettet feil og kom med nye funn i blant annet optikk, medisin og matematikk.
2 # Hva var vilkårene for kristne og jøder i al-Andalus? # De kunne beholde troen mot en egen skatt # De måtte skifte tro innen et år|De hadde nøyaktig samme rettigheter som muslimer|De fikk ikke bo i byene # Ordningen ga vern, men ikke likhet. Praksis varierte mye mellom herskere og perioder.
2 # Hvilken by var målet for det første korstoget? # Jerusalem # Bagdad|Mekka|Córdoba # Byen er hellig for både jøder, kristne og muslimer.
2 # Hvordan kom arabiske sølvmynter til Norden? # Gjennom handel langs elvene i øst # Som skatt fra kalifen til kongen|Med korsfarere på vei til Roma|De ble preget i Trondheim # Nordboere solgte pelsverk og slaver og fikk blant annet sølv.
3 # Hvorfor var papiret viktig for den islamske verden? # Det gjorde bøker og styring billigere # Det kunne bare brukes til hellige tekster|Det erstattet sølv som betaling i handelen|Det gjorde at alle lærte å lese # Papir ble laget i Kina først. Fra 700-tallet ble det produsert i islamske byer, og senere kom kunsten til Europa.
3 # Hva var viktig for at gresk filosofi ble studert ved universiteter i Europa på 1200-tallet? # Oversettelser fra arabisk og gresk til latin # At korsfarerne hadde lært seg hieroglyfer|At kirken forbød alle bøker på latin|At Athen igjen ble hovedstad i Europa # Særlig i Toledo og på Sicilia arbeidet kristne, jødiske og muslimske lærde med oversettelser.
3 # Hvorfor deltok mennesker i korstogene? # Av tro, håp om tilgivelse, land og ære # Fordi alle ble tvunget av kongene sine|Bare fordi de ville bli rike|Fordi de ønsket å lære arabisk # De fleste kilder tyder på blandede motiver. Mange ble også fattigere av å dra.
3 # Hva viser plyndringen av Konstantinopel i 1204? # At korstogene også rammet kristne # At byen den gang var muslimsk|At paven hadde planlagt det fra begynnelsen|At østkirken og vestkirken nå ble forent # En kristen hær angrep en kristen by. Politikk og penger spilte en stor rolle.
3 # Hvordan påvirket kulturmøtene matlaging og jordbruk i Middelhavsområdet? # Sukkerrør, ris og sitrusfrukter spredte seg vestover # Potet, mais og tomat spredte seg fra Bagdad til Spania|Folk i Spania sluttet å dyrke korn og oliven|Vanning av åkrer ble forbudt av religiøse grunner # Potet, mais og tomat kom først etter 1492. Ord som sukker, ris og sitron har reist sammen med varene.
4 # Kristne krøniker framstiller 1099 som en seier for Gud. Muslimske kilder skriver om massakre. Hvordan bør en historiker gå fram? # Sammenligne dem, og spørre hva hver av dem var part i # Regne ut gjennomsnittet av de to|Velge den som er skrevet på det språket hun kan|Se bort fra begge, fordi de er partiske # Også flere kristne kilder skryter av drapene. Når kilder fra begge sider er enige om noe, står det sterkt.
4 # Hvorfor er ordet «gullalder» om Bagdad på 800-tallet både nyttig og problematisk? # Det løfter fram kunnskapen, men skjuler ulikhet # Det passer på mynter av gull, men ikke på mynter av sølv|Det ble brukt av mongolene som et skjellsord om byen|Det gjelder bare de første årene etter 762 # Som «renessanse» feller ordet en dom. Spør alltid: gullalder for hvem?
4 # Hva gjorde handelsfolk til særlig viktige kulturbærere? # De krysset grenser jevnlig og måtte forstå hverandre # De var de eneste som ikke hadde noen religion|De hadde hærer som tvang fram fellesskap|De snakket alle det samme morsmålet # Med varene fulgte ord, tall, teknikker, tro og sykdommer.
5 # Hva er mest problematisk ved å framstille korstogene som en evig kamp mellom to sivilisasjoner? # Det overser allianser og handel på tvers av troen # Det gjør at korstogene ser kortere ut enn de egentlig var|Det gir for mye plass til vanlige folk og hverdagsliv|Det bygger bare på kilder som er skrevet på arabisk # Kristne og muslimske fyrster allierte seg også med hverandre. Bildet av en evig kamp er gjerne laget for å brukes i en senere konflikt.
5 # Ibn Fadlan skrev at nordboerne var høye og velskapte, men svært lite renslige. Hva forteller det om kilden? # Han målte dem med vanene fra sin egen kultur # Han hadde aldri møtt noen nordboere|Nordboere vasket seg aldri|Han ville ha dem med på et korstog # Vask var viktig i hans religion. Engelske kilder klager derimot over at danskene badet hver lørdag. Observatøren ser med egne briller.
5 # Hva er et godt argument for at vitenskapens historie ikke bør fortelles som rent europeisk? # Kunnskapen ble til gjennom kontakt mellom kulturer # Europa har aldri bidratt med noe viktig til vitenskapen|All kunnskap kom ferdig utviklet fra Bagdad til Europa|Det er høflig å nevne alle land like mange ganger # Tallene er indiske, algebraen utviklet i Bagdad, papiret kinesisk, og mye ble ført videre i Europa.
34 # Hva spredte seg gjennom kontakten mellom islams verden og Europa? # tallsystemet vi bruker|medisinsk kunnskap|papir # poteten|dampmaskinen # Tallene kom opprinnelig fra India og nådde Europa gjennom arabiske verk.
45 # Hva må med i en balansert framstilling av al-Andalus? # samarbeid om oversettelser|ekstraskatt for ikke-muslimer|perioder med forfølgelse # at alle grupper alltid var likestilt|at de tre gruppene aldri hadde kontakt # Både idyllen og skrekkbildet er for enkle.`,
  P: `1 # Muslimer, kristne og jøder bodde i de samme byene i al-Andalus. # I al-Andalus fikk bare muslimer lov til å bo.
2 # Bagdad ble en av verdens største byer. # Bagdad var en liten landsby til 1500-tallet.
2 # Tallene vi bruker, kom til Europa gjennom arabiske verk. # Tallene vi bruker, ble oppfunnet av romerne.
3 # Korsfarere angrep også kristne. # Korsfarere angrep bare muslimske byer.
3 # Arabiske mynter viser at Norden var knyttet til handelen i øst. # Arabiske mynter i Norden viser at araberne erobret Norge.
4 # Italienske byer handlet med muslimske havner også under korstogene. # All handel mellom kristne og muslimer stanset under korstogene.
5 # Kulturmøter kan være både berikende og voldelige. # Kulturmøter er alltid fredelige når folk lærer av hverandre.`,
  B: `1 # kalif # leder for det muslimske riket etter Muhammed # =
1 # korstog # krigsferd med kirkens velsignelse # =
1 # kulturmøte # at mennesker med ulik kultur får kontakt og påvirker hverandre # =
2 # al-Andalus # det muslimske området på Den iberiske halvøy
2 # moské # muslimsk bygning for bønn # =
2 # dirhem # arabisk sølvmynt som er funnet i mange nordiske skatter
2 # pilegrim # en som reiser til et hellig sted # =
3 # hidjra # Muhammeds ferd fra Mekka til Medina
3 # monoteisme # tro på bare én gud # =
4 # reconquista # de kristne rikenes erobring av al-Andalus`,
  R: `23 # Slik kunne gresk kunnskap nå norske lærde. Sett leddene i rekkefølge. # En gresk lege skriver en lærebok|Boken oversettes til arabisk i Bagdad|Lærde i Bagdad retter og utvider den|Den oversettes til latin i Toledo|En student fra Bergen leser den i Paris # Kunnskap reiser sjelden i rett linje. Hvert ledd bidrar med noe.`,
  A: `23 # Koble ordet til det det forteller om kulturmøter. # algebra = matematikk skrevet på arabisk|admiral = sjøfart i Middelhavet|sukker = handel med en ny vare|sjakkmatt = et spill som kom via Persia # Lånord er små levninger av kontakt mellom folk.`,
  Y: `3 # Lærde i Bagdad [oversatte|forbød|brente] greske verk og [bygde videre på|glemte|forfalsket] dem. Senere kom mye av kunnskapen til Europa gjennom [Spania|Grønland|Kina]. # Særlig Toledo ble et viktig oversettersenter på 1100-tallet.
4 # Kristne og jøder i al-Andalus hadde [vern|full likhet|borgerkrig], men ikke [like rettigheter|egen tro|egne yrker]. Situasjonen var [skiftende|alltid lik|ukjent] gjennom mer enn 700 år. # Al-Andalus kan ikke oppsummeres med ett ord.`,
  S: [{ g: [2, 3, 4], sp: "Er dette mest handel, kunnskap eller krig?", sp1: "Hva slags kulturmøte er dette?", k: ["Handel", "Kunnskap", "Krig"], t: `0 # Pelsverk byttes mot sølv ved Volga.
0 # Skip fra Venezia henter pepper i Alexandria.
0 # Karavaner frakter salt og gull gjennom Sahara.
0 # Silke fra øst havner i en norsk grav.
1 # En jødisk lærd oversetter fra arabisk i Toledo.
1 # Leger i Italia bruker boken til Ibn Sina.
1 # Europeiske kjøpmenn lærer å regne med null.
1 # Al-Khwarizmi bygger videre på indisk matematikk.
2 # Jerusalem inntas i 1099.
2 # Saladin beseirer korsfarerne.
2 # Muslimske styrker krysser Gibraltar i 711.
2 # Granada faller i 1492.`, hint: "Hva er det som skifter eier eller hender: varer, ideer eller makt?" }],
  K: [[kilde("Frankerne som nylig er kommet, er grovere enn dem som har bodd lenge hos oss. De siste har lært våre skikker. En av dem ba meg hjem til seg. Han hadde egyptiske kokker, og svinekjøtt kom aldri inn i huset hans.", "Fra en erindringsbok", "Syrisk adelsmann på 1100-tallet, etter motiv hos Usama ibn Munqidh, fritt gjenfortalt"), `2 # Hvem er «frankerne» i teksten? # Kristne fra Vest-Europa # Muslimer fra al-Andalus|Mongolske soldater|Kristne fra Konstantinopel # Muslimske kilder kalte gjerne alle vesteuropeere for frankere.
3 # Hva viser teksten om dem som hadde bodd lenge i området? # De hadde tatt opp lokale vaner # De hadde sluttet å spise|De ville hjem så fort som mulig|De hadde drevet ut alle muslimer # Matvaner er et godt spor av tilpasning.
5 # Hva utfordrer kilden? # Bildet av to sider uten vanlig omgang # Tanken om at korstogene fant sted|Påstanden om at Jerusalem ble inntatt i 1099|Ideen om at skriftlige kilder er nyttige # Fiender kunne også være naboer. Hverdagslige kilder viser andre sider enn krigskrønikene.`]],
  X: [[[1, 2, 3, 4, 5], 1, stedK("verden", [["Mekka", 21.42, 39.83], ["Bagdad", 33.31, 44.36], ["Córdoba", 37.88, -4.77], ["Konstantinopel", 41.01, 28.98], ["Samarkand", 39.65, 66.96], ["Timbuktu", 16.77, -3]], [["Bagdad", "Trykk på byen der lærde samlet og oversatte verk fra mange språk på 800-tallet.", "Bagdad ligger ved Tigris i dagens Irak."], ["Mekka", "Trykk på byen som er mål for muslimenes pilegrimsreise.", "Mekka ligger vest på Den arabiske halvøy."], ["Córdoba", "Trykk på hovedstaden i al-Andalus, en av de største byene i Europa på 900-tallet.", "Córdoba ligger sør i Spania."], ["Konstantinopel", "Trykk på den kristne byen korsfarere plyndret i 1204.", "Konstantinopel, i dag Istanbul, ligger mellom Middelhavet og Svartehavet."], ["Timbuktu", "Trykk på byen i Mali som var senter for lærdom og handel gjennom Sahara.", "Timbuktu ligger nær elven Niger, der karavanene fra Sahara møtte elvebåtene."], ["Samarkand", "Trykk på byen langs Silkeveien i Sentral-Asia, kjent for papir og håndverk.", "Samarkand ligger i dagens Usbekistan."]], { utsnitt: [5, -18, 50, 82] })]],
  rask: `År 622 # hidjra # korstog|Granada|Bagdad
Etterfølger som leder # kalif # vasall|konsul|farao
Muslimsk Spania # al-Andalus # Gallia|Bysants|Persia
Erobret 1099 # Jerusalem # Bagdad|Granada|Roma
Tok byen i 1187 # Saladin # Ibn Sina|Sigurd|Harald
Reiste til Volga i 922 # Ibn Fadlan # Marco Polo|Snorre|Saladin
Seilte til Jerusalem # Jorsalfare # Hårfagre|Lagabøte|Hardråde
Navnet bak algoritme # al-Khwarizmi # Ibn Sina|Euklid|Saladin`
});

/* ============================== SVARTEDAUDEN ============================== */
FIG.folk = () => F.utvikling([[1050, 200], [1349, 450], [1430, 200], [1520, 180], [1665, 440], [1769, 724]], { enhet: "tusen (anslag før 1665)", farge: "rod" });
his({
  id: "sf12-svartedauden", navn: "Svartedauden", ikon: "🦠", om: "Hva skjer med et samfunn når kanskje halvparten dør?", tips: "Skill mellom det som skjedde med en gang, og det som skjedde over de neste hundre årene.",
  forklar: () => [
    { t: "I 1347 kom en dødelig pest med skip til Sicilia. På noen få år spredte den seg over nesten hele Europa. Til Norge kom den i **1349**, etter tradisjonen med et skip fra England til Bergen. Ingen vet sikkert hvor mange som døde i Europa. Anslagene går fra en tredel til over halvparten.", f: F.kart("europa", { utsnitt: [34, -10, 64, 40], linje: [{ p: [[45, 35.4], [41, 28.9], [36, 23], [38.2, 15.5]], farge: "rod", navn: "1347" }, { p: [[38.2, 15.5], [43.3, 5.4], [48.8, 2.3], [51.5, -.1]], farge: "oransje", navn: "1348" }, { p: [[52.9, .6], [57, 3.5], [60.4, 5.1]], farge: "lilla", navn: "1349" }] }) },
    { t: "Pesten skyldes bakterien **Yersinia pestis**. Den spres med lopper fra smittede gnagere, og fra menneske til menneske når den setter seg i lungene. Forskere har funnet bakterien i tennene til pestofre. Samtiden visste ingenting om dette og forklarte pesten med Guds straff, dårlig luft eller stjernene.", f: spalter([["Samtidens forklaring", "graa", ["Guds straff", "giftig luft", "stjernenes stilling"]], ["Vår forklaring", "gronn", ["bakterie", "lopper og gnagere", "smitte gjennom luft ved lungepest"]]]) },
    { t: "**Demografi** er læren om befolkningen: hvor mange vi er, og hvorfor tallet endrer seg. Folketallet i Norge var kanskje rundt 450 000 før pesten og under 200 000 rundt 1500. Tallene er anslag, for ingen telte folk. Nye pestbølger gjorde at det tok rundt 300 år å ta igjen tapet.", f: FIG.folk() },
    { t: "**Hvem tapte, og hvem vant?** Mange gårder ble **ødegårder**. Jordeierne manglet leietakere, så landskylden falt til omtrent en firedel. De som overlevde, kunne få bedre jord, lavere leie og høyere lønn. Kirken, kongen og adelen mistet inntekter.", f: F.flyt(["Færre folk", "For mye jord, for få hender", "Leien faller, og lønningene stiger", "Bønder får det bedre, jordeiere får det verre"], { farger: ["rod", "brun", "oransje", "gronn"] }) },
    { t: "**Næringen endret seg.** Færre trengte korn, og husdyr krever mindre arbeid per mål. Mange åkrer ble til beite. Folk spiste mer kjøtt, melk og fisk. Tørrfisken fra nord fikk godt betalt ute i Europa.", f: F.flyt(["Åkrer gror igjen", "Sauer og kyr beiter der", "Mer smør, melk og kjøtt", "Tørrfisk byttes mot korn"], { farger: ["brun", "gronn", "gul", "bla"] }) },
    { t: "**Syndebukker.** Flere steder i Europa ble jøder beskyldt for å ha forgiftet brønner, og mange tusen ble drept. Beskyldningen var falsk. Den viser hvordan frykt kan vendes mot en minoritet. **Vanlig feil:** å forklare hele den norske nedgangen med 1349. Pesten kom tilbake mange ganger, og unionene hadde også politiske årsaker." }
  ],
  H: `1347 # Pest på Sicilia # skip førte smitten til Messina
1349 # Pesten i Bergen # smitten kom til Norge
1351 # Lønnsstopp i England # engelske arbeidere fikk forbud mot å kreve høyere lønn enn før pesten
1380 # Union med Danmark # Norge og Danmark fikk felles konge
1381 # Bondeopprør i England # engelske bønder krevde slutt på livegenskapet
1397 # Kalmarunionen # Norge, Danmark og Sverige fikk felles konge
1654 # Siste pest i Norge # det siste store utbruddet rammet Oslofjorden`,
  Q: `1 # Når kom svartedauden til Norge? # I 1349 # I 1030|I 1537|I 1665 # Islandske annaler forteller om et skip fra England som la til i Bergen.
1 # Hva slags smittestoff var årsaken? # En bakterie # Et virus|En sopp|En gift i vannet # Bakterien heter Yersinia pestis. I dag kan pest behandles med antibiotika.
1 # Hva er en ødegård? # En gård som er forlatt # En gård uten skog|En gård som er eid av kirken|En gård ute på en øy # Etter pesten sto svært mange gårder tomme.
1 # Hva er demografi? # Læren om befolkningen # Læren om smittsomme sykdommer|Læren om jordbruk|Læren om kart # Demografer ser på fødsler, dødsfall og flytting.
2 # Hvordan spredte pesten seg så fort over store avstander? # Med skip og handelsfolk # Med trekkfugler fra Afrika|Med regnvann|Med korstog til Norge # Smitten fulgte handelsveiene fra havn til havn.
2 # Hva skjedde med leien for jord i Norge etter pesten? # Den falt kraftig # Den ble doblet|Den ble betalt i gull|Den ble forbudt ved lov # Det var mange gårder og få leietakere. Da må jordeieren ta mindre for å få noen til å dyrke jorden.
2 # Hvorfor steg lønningene mange steder? # Det ble mangel på arbeidsfolk # Kongene ville hjelpe de fattige|Folk arbeidet lenger hver dag|Pengene kom fra Amerika # Når færre kan gjøre arbeidet, står de som er igjen, sterkere i forhandlinger.
2 # Hva ble det mer av i norsk jordbruk etter pesten? # Husdyr # Korn|Poteter|Vin # Husdyrhold krever færre hender enn korndyrking. Poteten kom ikke til Norge før på 1700-tallet.
2 # Hva ble jøder flere steder i Europa falskt beskyldt for? # Å ha forgiftet brønnene # Å ha tatt med rotter fra Asia|Å ha nektet å begrave de døde|Å ha solgt dårlig medisin # Beskyldningen var grunnløs. Jøder døde også av pesten. Forfølgelsen kostet mange tusen livet.
3 # Folketallet begynte ikke å stige igjen med en gang. Hva er den viktigste grunnen? # Pesten kom tilbake i nye bølger # Folk ble enige om å få færre barn|Alle unge flyttet til Danmark|Det var forbudt å gifte seg # Norge hadde mange pestutbrudd fram til 1654. De unge ble også rammet, og da ble det færre til å få barn.
3 # Hvem kom økonomisk best ut av tiden etter pesten? # Leilendinger som overlevde # Biskoper med mye jordegods|Adelsmenn som levde av leie|Kongen, som fikk mer skatt # De kunne velge blant ledige gårder og presse leien ned. Det gjør ikke tapet av familie mindre.
3 # Hvorfor ble det norske riksstyret svakere etter 1349? # Inntektene falt, og mange av de skriftkyndige døde # Bøndene avskaffet kongedømmet|Kirken tok over hæren, tingene og innkrevingen av skatt|Hansaen erobret landet # Adelen ble mindre og fattigere. Det gjorde det vanskeligere å holde på et eget norsk styre i unionene, men er ikke eneste årsak.
3 # Hva prøvde myndighetene i England å oppnå med loven fra 1351? # Å holde lønningene nede på nivået før pesten # Å gi alle bønder jord|Å hindre smitte i byene|Å skaffe flere arbeidere fra Norge og andre land # Loven var en reaksjon på at arbeiderne sto sterkere. Slike tiltak var med på å skape opprøret i 1381.
4 # Årringer viser at det ble bygd langt færre hus i Norge allerede før 1349. Hva kan det tyde på? # At en nedgang var i gang før pesten kom # At pesten egentlig kom på 1200-tallet|At folk hadde begynt å bygge hus i stein i stedet|At pesten ikke hadde noen virkning # Kaldere klima og press på jorden kan ha gitt problemer før pesten. Da ble pesten en katastrofe oppå en krise.
4 # En islandsk årbok skriver at ikke engang en tredel av folket i Norge overlevde. Hvordan bør vi bruke tallet? # Som uttrykk for sjokket, ikke som en telling # Som et nøyaktig tall fra et manntall|Som bevis på at årboken er en forfalskning|Som et tall for hele Europa # Ingen hadde oversikt den gangen. Tallet sier noe om hvor voldsomt samtiden opplevde det.
4 # Hvordan kan historikere anslå folketallet i 1300, når ingen telte? # Ved å telle gårder og anslå folk per gård # Ved å lese folketellingen fra 1300|Ved å gjette ut fra hvor mange det er i dag|Ved å telle navnene i Snorres sagaer # Jordebøker, ødegårder og skattelister gir et grunnlag. Hvor mange som bodde på hver gård, er usikkert, og derfor spriker tallene.
4 # Hvordan påvirket pesten forholdet mellom stender i Vest-Europa på lengre sikt? # Livegenskapet ble svekket mange steder # Alle stender ble slått sammen til én|Adelen ble forbudt|Livegne ble gjort til slaver # Bønder kunne kreve bedre vilkår eller flytte. I deler av Øst-Europa gikk det motsatt vei, og livegenskapet ble strengere.
5 # En elev skriver: «Svartedauden førte til at Norge kom i union med Danmark.» Hva er den beste rettelsen? # Pesten svekket riket, men arv og politikk avgjorde unionen # Unionen kom først, og deretter kom pesten med danske skip til Oslo|Pesten rammet bare Danmark, ikke Norge|Unionen hadde ingen sammenheng med hvem som var konge # Olav 4. var allerede konge i Danmark da han arvet Norge etter faren i 1380. Pesten er en bakgrunn, ikke en direkte årsak.
5 # Pesten ga høyere lønn og bedre kost for mange som overlevde. Hva er en god historisk formulering? # Følgene var ulike, og velstanden hadde en forferdelig pris # Pesten var derfor bra for Europa|Siden lønningene steg, er dødstallene trolig oppdiktet|Alle grupper fikk det bedre etter noen år # Vi kan beskrive en virkning uten å rettferdiggjøre hendelsen.
5 # Hva er den mest holdbare parallellen mellom 1349 og en moderne pandemi? # Frykt kan skape syndebukker i begge tider # Dødeligheten er omtrent den samme begge ganger|Årsaken er ukjent i begge tilfeller|Myndighetene hadde de samme virkemidlene # Dødelighet, kunnskap og medisin er helt forskjellig. Menneskelige reaksjoner på frykt er lettere å kjenne igjen.
34 # Hva viser grafen over folketallet i Norge? # Det tok rundt 300 år å ta igjen tapet # Folketallet var høyest i tiden rundt 1500|Folketallet falt mest etter 1665|Folketallet var stabilt hele tiden # Fra rundt 1349 til midten av 1600-tallet. Husk at tallene før 1665 er anslag. # Finn nivået før pesten, og se når kurven når det samme nivået igjen. # folk
45 # Hvilke kilder kan vise følgene av pesten? # jordebøker med lavere landskyld|ruiner etter ødegårder|DNA fra tennene til ofrene # folketellingen fra 1350|avisene fra Bergen i 1349 # Det fantes verken folketellinger eller aviser i Norge på den tiden.`,
  P: `1 # Svartedauden kom til Norge med skip. # Svartedauden oppsto i Norge og spredte seg derfra.
2 # Mange norske gårder ble liggende øde etter pesten. # Det ble flere gårder i Norge like etter pesten.
2 # Folk i 1349 visste ikke at pesten skyldtes en bakterie. # Folk i 1349 visste at pesten skyldtes en bakterie.
3 # Pesten kom tilbake mange ganger. # Pesten rammet bare én gang og kom aldri tilbake.
3 # Jordeierne tapte inntekter fordi leien falt. # Jordeierne tjente mer fordi leien steg.
4 # Tallene på døde er anslag. # Tallene på døde bygger på samtidige folketellinger.
5 # Jøder ble gjort til syndebukker uten grunn. # Jøder hadde skylden for at pesten spredte seg.`,
  B: `1 # ødegård # en gård som er forlatt # ødegårder
1 # demografi # læren om befolkningen og hvordan den endrer seg # =
1 # epidemi # at uvanlig mange i et område får samme sykdom på kort tid # =
2 # landskyld # leien en bonde betalte for jorden # =
2 # dødelighet # hvor stor andel som dør # =
2 # annaler # korte årlige notater om viktige hendelser
2 # syndebukk # en som får skylden for noe andre er redde for eller har gjort # =
3 # senmiddelalderen # tiden fra rundt 1350 til rundt 1500
3 # pandemi # en epidemi som sprer seg over store deler av verden # =
4 # jordebok # liste over gårder og hva de skal betale i leie`,
  R: `2 # Sett leddene i årsakskjeden i rekkefølge. # Pesten tar livet av svært mange|Det blir flere gårder enn familier|Leietakerne kan velge og vrake|Jordeierne må sette ned leien # Det er samme mekanisme som i et marked: Når det er få som vil leie, faller prisen.
4 # Hvordan kunne pesten svekke det norske styret? Sett leddene i rekkefølge. # Store deler av befolkningen dør|Landskylden faller|Adelen får mindre inntekter og blir færre|Det blir få menn igjen til å styre landet|Danske og tyske stormenn får flere embeter # Kjeden forklarer noe av utviklingen, men arv og krig om tronen spilte også inn.`,
  A: `23 # Koble virkningen til tidsrommet. # tomme hus og massegraver = de første månedene|lavere leie og høyere lønn = de neste tiårene|folketallet er tilbake på nivået før pesten = rundt 300 år etter|folketallet er på det laveste = rundt 150 år etter # Historikere skiller mellom kortsiktige og langsiktige virkninger.
45 # Hvem kan ha sagt dette på 1360-tallet? # leilending = «Nå kan jeg få den gode gården nede i dalen.»|jordeier = «Ingen vil betale det jorden er verd.»|sogneprest = «Jeg har tre sogn alene, for de andre prestene er døde.»|håndverker = «Jeg ber om det dobbelte, og de betaler.» # Samme krise, svært ulike følger.`,
  Y: `2 # Etter pesten ble det [mangel på|overskudd av|forbud mot] arbeidsfolk. Derfor [steg|falt|forsvant] lønningene, mens leien for jord [falt|steg|var uendret]. # Tilbud og etterspørsel virket også i middelalderen.
4 # Vi vet ikke nøyaktig hvor mange som døde, for det fantes ingen [folketelling|kirke|skrift]. Anslagene bygger blant annet på [ødegårder|aviser|fotografier] og [jordebøker|romaner|valglister]. # Forbeholdet må med når du skriver om dødstall.`,
  S: [{ g: [2, 3, 4], sp: "Hvem kom relativt godt ut, og hvem tapte, i tiden etter pesten?", k: ["Fikk bedre vilkår", "Fikk dårligere vilkår"], t: `0 # leilending som overtar en større gård
0 # dagarbeider i en by
0 # håndverker med få konkurrenter
0 # fisker som selger tørrfisk til høy pris
1 # kloster som lever av landskyld
1 # adelsfamilie med mange tomme gårder
1 # konge som mister skatteinntekter
1 # jødisk familie i en by der ryktene går`, hint: "Hvem lever av arbeid som er etterspurt, og hvem lever av leie eller blir beskyldt?" },
    { g: [3, 4, 5], sp: "Kortsiktig eller langsiktig virkning?", k: ["De første årene", "Over lang tid"], t: `0 # Mange sogn mangler prest.
0 # Avlinger blir stående uten folk til å høste.
0 # Døde legges i fellesgraver.
0 # Rykter om forgiftede brønner sprer seg.
1 # Livegenskapet svekkes i Vest-Europa.
1 # Norsk jordbruk får mer husdyr og mindre korn.
1 # Adelen i Norge blir liten og svak.
1 # Skog vokser fram der det var åker.`, hint: "Kan det skje på noen måneder, eller tar det generasjoner?" }],
  K: [[kilde("Dette året kom et skip fra England med mange folk om bord, og det la til i Bergen, og litt ble losset. Så døde alle som var på skipet. Med en gang varene kom inn i byen, begynte byens folk å dø.", "Fra en årbok", "Etter islandske annaler, fritt gjengitt", "1300-tallet"), `1 # Hvordan kom smitten til byen, ifølge kilden? # Med et skip fra England # Med en karavane fra Kina|Med soldater fra Sverige|Med pilegrimer fra Roma # Det stemmer med det vi vet om smitteveiene langs handelsrutene.
3 # Hva hadde kildens forfatter lagt merke til, uten å kjenne årsaken? # At smitten fulgte varene # At rotter bar lopper|At bakterier lever i jorden|At bare sjøfolk ble syke # Observasjonen er god: Lopper kunne følge med varer og tøy. Forklaringen fikk vi først på 1890-tallet.
5 # Annalene ble skrevet på Island. Hva må du tenke på? # Forfatteren hadde opplysningene fra andre # Island hadde egne interesser i pesten|Ingen på Island kunne skrive på den tiden|Kilden er skrevet for å skryte av Bergen # Det var jevnlig skipskontakt, så opplysningene kan være gode. Men han var trolig ikke selv øyenvitne til det som skjedde på skipet.`]],
  rask: `Kom til Norge i # 1349 # 1030|1537|1660
Årsak til pesten # bakterie # virus|gift|sopp
Forlatt gård # ødegård # storgods|seter|len
Læren om befolkning # demografi # geologi|teologi|kartlære
Leien for jord etterpå # falt # steg|doblet seg|sto stille
Lønningene etterpå # steg # falt|forsvant|sto stille
Beskyldt uten grunn # jødene # hanseatene|legene|munkene
Siste utbrudd i Norge # 1654 # 1349|1500|1814`
});
}
