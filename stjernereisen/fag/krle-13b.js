/* Religion og etikk VG3, del 2: urfolk og minoriteter, endring, politikk, medier, fordommer og religionskritikk. Fakta er sjekket mot blant annet SNL, SSB, Stortinget og HL-senteret. */
{
/* ---------- Hjelpere (de samme står i krle-13.js, krle-13b.js og krle-13c.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde
   D  grad # tegning # del = forklaring|del = forklaring … (trykk på delen, eller si hva den heter)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring                    A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring                          M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }        L  { g, tittel, tekst, q: linjer som i Q }: tekster med flere spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]                                     fri  { g, l: [oppgaver] }
   Tekster merket «Tenkt …» er laget for oppgavene. De viser hvordan noen kan tenke, men er ikke sitater. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".", delnavn = (b, k) => BILDER[b].deler[k][0].replace(/-\n/g, "").replace(/\n/g, " ");
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må ha kommet først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av alternativene.", merk: "Les alt før du trykker.", tekst: "Begrepet er forklart i innledningen til temaet.", tall: "Tenk på hva som skjedde rett før og rett etter.", trykk: "Se på hele tegningen først. Hva har du lært om plassen til hver del?" };
const enQ = (r, x) => { const [, sp, svar, feil, los, hint, fig] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || HINT[fl ? "flervalg" : "valg"], losning: los, ...(fig ? { fig: FIG[fig]() } : {}) }; };
const rel = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), H = rader(o.H).map(h => [+h[0], h[1], h[2]]), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), D = rader(o.D).map(d => [d[0], d[1], del(d[2]).map(p => p.split("=").map(z => z.trim()))]), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask);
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
    d: (r, n) => {
      const [, b, l] = r.av(paa(D, n)), [p, h] = r.av(l), navn = delnavn(b, p), k = r.tall(), los = `**${stor(navn)}**: ${pkt(h)}`, blant = l.map(q => q[0]);
      if (k > .8 && l.length > 3) { const u = r.trekk(l, 4); return { type: "par", sp: "Koble tallene på tegningen til riktig forklaring.", fig: F.bilde(b, { tall: u.map(q => q[0]) }), par: u.map((q, i) => [String(i + 1), q[1]]), losning: u.map((q, i) => ({ t: `${i + 1} er **${delnavn(b, q[0])}**: ${pkt(q[1])}` })) }; }
      if (k < .45 || n > 2 && k < .65) return { type: "trykk", bilde: b, svar: p, blant, sp: n < 3 && k < .2 ? `Trykk på ${/^[A-ZÆØÅ]/.test(navn) || !/ /.test(navn) ? navn : "«" + navn + "»"}.` : `Trykk på det forklaringen passer til:\n\n«${stor(pkt(h))}»`, losning: los };
      return { type: "valg", sp: "Hva heter det som er merket med spørsmålstegn?", fig: F.bilde(b, { spor: p }), svar: navn, feil: r.trekk(l.filter(q => q[0] !== p), 3).map(q => delnavn(b, q[0])), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${aar(x[0])}: ${pkt(stor(x[2]))}`).join("\n"), x = r.av(H), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; };
      if (k < .45 || n === 5) { const l = ulikt(H).slice(0, n < 3 ? 4 : 5).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i kronologisk rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)];
      return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde i ${aar(x[0])}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), losning: vis(l) } : { type: "valg", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: aar(x[0]), feil: l.slice(1).map(y => aar(y[0])), losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.3) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n${/«/.test(x[0]) ? x[0] : "«" + x[0] + "»"}`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(t[2])}`.replace(/([.!?»])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    },
    l: (r, n) => { const x = r.av(o.L.filter(t => t.g.includes(n))); return { passasje: { tittel: x.tittel, tekst: x.tekst, fig: x.fig && x.fig() }, deler: rader("0 # " + x.q.trim().split("\n").join("\n0 # ")).map(q => enQ(r, q)) }; },
    f: (r, n) => ({ type: "fri", ...r.av(o.fri.l) })
  };
  const lager = n => [[6, "q", paa(Q, n)], [1.3, "p", nar(P, n)], [n < 3 ? 1.8 : .9, "b", B], [2, "d", paa(D, n)], [1.1, "h", H], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [1.2, "m", paa(M, n)], [1.6, "s", S.filter(s => s.g.includes(n))], [1.1, "l", (o.L || []).filter(t => t.g.includes(n))], [.7, "f", o.fri && o.fri.g.includes(n) ? [1] : []]].filter(x => x[2].length).map(x => [x[0], lag[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, H: _h, D: _d, R: _r, A: _a, Y: _y, M: _m, S: _s, L: _l, X: _x, fri: _f, rask: _k, ...f } = o;
  ferdighet({ fag: "krle", trinn: 13, kap: "Religion og etikk", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), TENKT = "Tenkt eksempel: ", toKilder = (a, b) => `<div style="display:grid;gap:10px">${a}${b}</div>`;
// Tegninger ved siden av hverandre (symboler, portretter, ruter), med tekst under: rekken([[svg, "tekst"], …], bredde)
const rekken = (l, b = 96) => `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:flex-start">${l.map(([s, t], i) => `<figure class="a-vis" style="--d:${rd(.1 + i * .2)}s;--v:.4s;margin:0;width:${b}px;text-align:center;font-size:14px;line-height:1.3"><div>${s}</div><figcaption style="margin-top:4px;font-weight:600">${T(t)}</figcaption></figure>`).join("")}</div>`;

/* ============================== SAMISK RELIGION ============================== */
FIG.sm_to = () => toKilder(kilde("Trommene ble samlet inn og brent, og de som hadde brukt dem, ble straffet. Slik skulle det gamle utslettes.", "Fra en fagtekst", TENKT + "historiker, vår tid"), kilde("Vi har tatt fra finnene deres djevelske trommer, og de lover nå å søke Guds ord.", "Fra en innberetning", TENKT + "misjonær, 1700-tallet"));
FIG.sm_tid = () => F.tidslinje([[1691, "Tromme beslaglagt i Nesseby"], [1852, "Kautokeino-opprøret"], [1979, "Trommen lånt til Karasjok"], [2022, "Trommen eies av samene"]]);
rel({
  id: "re-sapmi", navn: "Samisk religion før og nå", ikon: "🪘", om: "Førkristen samisk religion, misjon, læstadianisme og kirke i Sápmi i dag.",
  forklar: () => [
    { t: "I januar 2022 fikk samene igjen eiendomsretten til en tromme som ble tatt fra Anders Poulsen i Nesseby i 1691. Den hadde tilhørt danske samlinger i nesten 300 år. Historien om trommen er historien om samisk religion i ett bilde: brukt, forbudt, bortført og vendt tilbake.", f: FIG.sm_tid() },
    { t: "**Før kristendommen** var religionen knyttet til landskap, jakt, reindrift og slekt. Det fantes ikke én felles lære for hele Sápmi: Navn, guder og skikker varierte mellom områdene. Vanlige trekk var respekt for *Beaivi* (sola), for *Máttaráhkká* og døtrene hennes, og for de døde.", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "**Noaiden** var religiøs spesialist, hjelper og helbreder. Med tromme og joik kunne han, og noen ganger hun, søke kunnskap og kontakt med andre verdener. Mange samer og forskere fraråder ordene «sjaman» og «sjamanisme», som er hentet fra andre folk og kan gi et eksotisk og feil bilde." },
    { t: "**Sieidi** er hellige steder, ofte en særpreget stein eller et fjell, der man ga gaver for lykke i jakt og fiske. Slike steder er kulturminner i dag, og de skal behandles med respekt og ikke flyttes eller tas med.", f: F.bilde("sieidi", { utforsk: true }) },
    { t: "**Misjonen** ble trappet opp fra tidlig på 1700-tallet, blant annet med Thomas von Westen. Trommer ble brent eller tatt, og trolldomsprosessene på 1600-tallet hadde alt rammet samer. Det meste vi vet, er skrevet av folk som ville utrydde religionen. Les kildene mot formålet.", f: FIG.sm_to() },
    { t: "**Læstadianismen** er en kristen vekkelse fra 1840-årene, grunnlagt av presten Lars Levi Læstadius. Han talte samisk, brukte bilder fra hverdagen og kjempet mot brennevinet. Bevegelsen ble viktig for mange samer og kvener og bevarte språkene i en tid med fornorsking. Den er i dag delt i flere retninger." },
    { t: "**I dag** er de fleste samer med i Den norske kirke, og mange er læstadianere, medlem av andre samfunn eller uten religion. Kirkemøtet erkjente i 1997 at kirken hadde deltatt i fornorskingen. Samisk språk, joik og symboler har fått ny plass, men om joik hører hjemme i kirkerommet, er folk uenige om." },
    { t: "**Til muntlig:** Skill tydelig mellom *førkristen samisk religion*, *kristendom i Sápmi* og *ny interesse for gamle tradisjoner*. Unngå å bruke fortid om samer, og unngå å gjøre alle samer like. Samene er et **urfolk**, og de har egne rettigheter til å bevare språk og kultur." }
  ],
  B: `1 # noaidi # religiøs spesialist i det gamle samiske samfunnet # noaide|noaiden|noaidien
1 # sieidi # hellig samisk sted, ofte en særpreget stein # sieiden|sieidien|sieide
1 # joik # samisk sangform som gjerne framkaller en person, et dyr eller et sted # joiken
1 # Sápmi # det samiske området i Norge, Sverige, Finland og Russland # Sapmi
2 # Beaivi # sola, som ble dyrket som guddommelig kraft # =
2 # Máttaráhkká # stammor som sammen med døtrene vernet om fødsel og hjem # Máttarahkka|Mattarahkka
2 # goavddis # nordsamisk ord for den gamle seremonitrommen # runebomme|gievrie
3 # fornorsking # politikk for å gjøre samer og kvener språklig og kulturelt norske # fornorskingen|fornorskning
3 # læstadianisme # luthersk vekkelsesbevegelse fra 1840-årene # læstadianismen
3 # urfolk # folk som bodde i et område før dagens statsgrenser ble trukket # urfolket
4 # restitusjon # å gi tilbake noe som er tatt # restitusjonen|repatriering
4 # Bååstede # avtale om å føre samiske gjenstander tilbake til samiske museer # Baastede`,
  D: `1234 # runebomme # sol = I midten på mange av trommene, med stråler ut til kantene|skinn = Garvet reinskinn med figurer malt i rødbrunt|viser = Flyttet seg over skinnet når man slo, og ble tolket|hammer = Laget av reinhorn|rein = Forteller hvor viktig dyrene var for livet`,
  Q: `1 # Hva var en noaidi? # En religiøs spesialist # En reineier med mange dyr|En prest i statskirken|En lensmann i Finnmark # Noaidien ble brukt når noen var syke, når noe var borte, eller når man trengte råd.
1 # Hva er en sieidi? # Et hellig sted # En samisk trosbekjennelse|En vinterbolig av torv|En tromme laget av bjørk # Ofte en særpreget stein eller et fjell der man ga gaver.
1 # Hva er joik? # En samisk sangform # Et ritual med ofring av rein|En hellig bok på samisk|En del av kofta # Man sier gjerne at man joiker en person, ikke *om* en person.
1 # Hvilken religiøs bevegelse grunnla Lars Levi Læstadius? # Læstadianismen # Pinsebevegelsen|Haugebevegelsen ~ Den ble grunnlagt av Hans Nielsen Hauge.|Metodismen # Vekkelsen begynte i Karesuando på svensk side i 1840-årene og spredte seg raskt.
2 # Hvorfor finnes det så få av de gamle trommene? # De ble brent og beslaglagt av myndigheter og misjonærer # De ble kastet av noaidiene selv etter bruk|De var laget av is og snø|De ble solgt på markeder til Kina # Bare noen titalls er bevart, de fleste i museer utenfor Sápmi.
2 # Hvorfor er mange skeptiske til ordet «sjaman» om noaidien? # Ordet kommer fra andre folk og kan skjule det særegne # Ordet er et skjellsord på samisk|Ordet betyr prest på latin|Ordet er laget av Læstadius # Begrepet stammer fra Sibir og er brukt om svært ulike tradisjoner. Bruk samenes egne ord når du kan.
2 # Hva var Læstadius særlig kjent for å kjempe mot? # Brennevinet # Reindriften|Det samiske språket|Folkeskolen # Alkohol hadde store skadevirkninger i mange bygder. Mange sluttet å drikke etter vekkelsen.
2 # Hvilken betydning hadde Kirkemøtet i 1997 for forholdet til samene? # Kirken erkjente sin del av ansvaret for fornorskingen # Kirken forbød joik i alle rom|Kirken delte ut trommene den hadde lagret|Kirken meldte seg ut av Norge # Senere har Sannhets- og forsoningskommisjonen (2023) og Stortingets beklagelse (2024) fulgt.
2 # Hva viser variasjonen i navn på guder og skikker i Sápmi? # At det ikke fantes én felles lære # At kildene er oppdiktet|At samene var kristne fra før|At det var forbudt å snakke om gudene # Skikkene var knyttet til sted, slekt og levemåte.
3 # Les de to kildene. Hva har de felles? # Begge forteller at trommer ble tatt # Begge støtter misjonen|Begge er skrevet av samer|Begge er skrevet på 1700-tallet # Faktum er det samme, men vurderingen er motsatt. # Skill mellom det som skjedde, og det forfatterne mener om det. # sm_to
3 # Hvorfor kan læstadianismen ha bidratt til å bevare samisk og kvensk språk? # Forkynnelsen skjedde på folkets eget språk # Bevegelsen drev egne samiske universiteter|Læstadius oversatte Koranen til samisk|Norsk var forbudt i alle hjem # Mens skolen og statskirken for det meste brukte norsk, var samisk og finsk levende i forsamlingene.
3 # Hva skjedde i Kautokeino i 1852? # Et opprør mot blant annet brennevinshandel og øvrighet # Kong Oscar åpnet en ny kirke|Den første samiske bibelen kom i trykken|Sametinget ble opprettet # To menn ble drept, og to av opprørerne ble henrettet i 1854. Hva som var religiøse, sosiale og økonomiske årsaker, drøftes fortsatt.
3 # Hvorfor er spørsmålet om joik i kirken følsomt? # Noen forbinder joik med den gamle religionen, andre ser den som en gave # Joik er forbudt etter Grunnloven|Joik er bare lov å høre på radio|Bare prester kan joike # Holdningen er blant annet påvirket av at misjonærer kalte joik syndig. Også samer er uenige.
34 # Hva er *restitusjon* i denne sammenhengen? # At gjenstander føres tilbake til samene # At samer flytter tilbake til byene|At misjonen begynner på nytt|At museer kjøper flere trommer # Bååstede er en slik avtale. Trommen fra Nesseby er et eksempel på at også eiendomsretten kan føres tilbake.
4 # Hvorfor er det problematisk å si at samisk religion «var naturreligion»? # Betegnelsen er vid og kan gjøre den mer primitiv enn andre # Samene hadde ikke noe forhold til naturen|Naturen finnes ikke i de samiske fortellingene|Det er et ord bare samer får bruke # Begrepet ble brukt i en tid da forskere rangerte religioner. Beskriv heller hva folk gjorde og trodde.
4 # En turist tar med en liten stein fra en sieidi. Hva er den beste begrunnelsen for at det er galt? # Stedet er hellig og et vernet kulturminne # Steinen er tung å frakte|Staten vil selge steinen selv|Steiner må ikke flyttes i Norge # Automatisk vernede kulturminner skal ikke skades. I tillegg er stedet viktig for menneskers identitet i dag.
4 # Noen samer finner i dag inspirasjon i førkristen religion. Hva er det faglig ryddigste ordet for dette? # Revitalisering # Sekularisering|Kolonisering|Reformasjon # Revitalisering er å gi noe nytt liv. Det gamle blir ikke gjenskapt helt likt, men brukt på nye måter.
4 # Hva er den viktigste grunnen til at misjonærenes tekster likevel brukes? # De er ofte de eneste skriftlige kildene fra tiden # De er skrevet av nøytrale forskere|De ble godkjent av noaidiene|De er de lengste tekstene som finnes # Forskere sammenligner dem med gjenstander, stedsnavn, joik og muntlig tradisjon.
45 # Høyesterett kom i 2021 til at vindkraftanlegg på Fosen krenket reindriftssamenes rett til å utøve kultur. Hvordan kan saken knyttes til livssyn? # Landskap, levemåte og identitet henger sammen # Vindturbiner er forbudt i kristendommen|Dommen gjaldt retten til å bygge kirker|Reindrift er en religion etter norsk lov # Dommen gjaldt kulturvern etter FNs konvensjon om sivile og politiske rettigheter. For mange har landet også en åndelig verdi.
5 # Du skal lage en utstilling om trommen fra Nesseby. Hva er viktigst for å unngå et kolonialt blikk? # La samiske stemmer fortelle hva den betyr # Vise den uten tekst|Vektlegge hvor uhyggelig den var|Bruke bare misjonærens ord # Samarbeid og eierskap til egen historie er like viktig som riktige årstall.
5 # Hvordan kan både misjon og læstadianisme være del av samisk historie uten at de vurderes likt? # Den ene kom ofte med tvang, den andre ble i stor grad en folkelig bevegelse # Begge ble innført ved lov av Stortinget|Misjonen var samisk, læstadianismen norsk|Begge er oppdiktet i nyere tid # Religion kan være både et redskap for makt og en ressurs for dem som er underkuet.`,
  P: `1 # Samene er et urfolk. # Samene er en nasjonal minoritet uten urfolksstatus.
1 # Mange samer er kristne i dag. # Samer i dag har én felles religion.
2 # Gamle samiske guder hadde ulike navn i ulike områder. # Samisk religion var helt lik i hele Sápmi.
2 # Mye av det vi vet om noaidiene, er skrevet av misjonærer. # Det meste vi vet om noaidiene, har de skrevet selv i bøker.
3 # Læstadianismen er en luthersk vekkelse. # Læstadianismen er førkristen samisk religion.
3 # Kirken har erkjent at den tok del i fornorskingen. # Kirken var aldri innblandet i fornorskingen.
4 # Joik er blitt brukt i kirkelige sammenhenger i nyere tid. # Joik er forbudt i alle norske kirker i dag.
5 # En beklagelse avslutter ikke nødvendigvis arbeidet med forsoning. # En beklagelse betyr at alle følger av fornorskingen er borte.`,
  A: `234 # Koble ordet til betydningen. # Beaivi = Sola|Sáráhkká = Vernet kvinnen og ilden i hjemmet|Sieidi = Hellig sted for gaver|Noaidi = Religiøs spesialist|Goavddis = Seremonitrommen|Joik = Sangform som framkaller noen # Skrivemåten varierer mellom de samiske språkene.`,
  S: [ { g: "2345", sp: "Hører dette til førkristen samisk religion eller til kristent liv i Sápmi?", sp1: "Førkristen religion eller kristent liv?", k: ["Førkristen religion", "Kristent liv i Sápmi"], t: `0 # Gaver ved en sieidi for god fiskelykke
0 # Noaidien bruker trommen for å få råd
0 # Beaivi hylles når sola kommer tilbake
0 # Sáráhkká får del i maten etter en fødsel
1 # Læstadianske storsamlinger
1 # Dåp med tekst på nordsamisk
1 # Samisk kirkeråd
1 # Salmer oversatt til lulesamisk
1 # Samiske kirkedager` } ],
  R: `234 # Sett hendelsene i rekkefølge. # Trommen til Anders Poulsen blir beslaglagt|Thomas von Westen driver misjon i nord|Læstadius starter vekkelsen sin|Samisk kirkeråd blir opprettet|Sannhets- og forsoningskommisjonen legger fram rapporten sin # 1691, 1716 og årene etter, 1840-årene, 1992 og 2023.`,
  Y: `345 # Den religiøse spesialisten kalles [noaidi|sieidi|joik]. Vekkelsen fra 1840-årene heter [læstadianismen|metodismen|haugianismen]. Staten og kirken deltok lenge i [fornorsking|revitalisering|restitusjon] av samene. # I nyere tid har beklagelser og tilbakeføring av gjenstander fått stor plass.`,
  L: [ { g: "345", tittel: "Trommen kommer hjem", tekst: `Tenkt utdrag fra en utstilling:

Vinteren 1692 sto en svært gammel mann for retten i Vadsø. Trommen hans var tatt fra ham i Nesseby like før jul. Han forklarte dommerne hva figurene betydde. Før saken var endelig avgjort, ble han drept mens han satt i varetekt.

Trommen ble sendt til København. Der lå den i kongens samling og senere på museet. I 1979 ble den lånt ut til Karasjok, og i 2022 ble eierskapet overført.

«Den er ikke en gjenstand bak glass for oss», sier en besøkende. «Den er et vitne.»`, q: `Hvorfor er forklaringen Anders ga i retten, en vanskelig kilde? # Han snakket under press og med livet som innsats # Han hadde aldri sett trommen før|Den ble skrevet ned av en samisk venn|Han snakket bare om reindrift # Han kan ha tilpasset svarene til det dommerne ville høre. Likevel er forklaringen en sjelden kilde til hva figurene betydde.
Hva mener den besøkende med at trommen er «et vitne»? # Den forteller om overgrepet og om det som overlevde # Den ble brukt som bevis i en ny rettssak i 1979|Den kan svare når man stiller spørsmål|Den er for gammel til å vises fram # Utsagnet er et innenfraperspektiv: Trommen har mening for mennesker som lever nå.
Hva er forskjellen på det som skjedde i 1979 og i 2022? # Først lån, deretter eierskap # Først eierskap, deretter lån|Først funn, deretter forbud|Først salg, deretter tyveri # Å eie gir rett til selv å bestemme over bruk og formidling.` } ],
  rask: `Religiøs spesialist # noaidi # sieidi|joik|goahti|siida
Hellig samisk sted # sieidi # noaidi|goavddis|duodji|lavvo
Samisk sangform # joik # psalme|kofte|sieidi|noaidi
Sola på samisk # Beaivi # Sáráhkká|Sápmi|siida|joik
Vekkelse, 1840-årene # læstadianisme # metodisme|sufisme|haugianisme|baptisme
Å gi tilbake # restitusjon # reformasjon|misjon|konversjon|fornorsking`
});

/* ============================== MINORITETER ============================== */
FIG.mi_tall = () => F.soyler([["Islam", 201.9], ["Buddhisme", 22.8], ["Hinduisme", 14.9], ["Sikhisme", 4.5], ["Bahá'í", 1], ["Jødedom", .8]], { enhet: "tusen medlemmer", over: true, b: 430 });
FIG.mi_tid = () => F.tidslinje([[1845, "Dissenterloven: andre kristne får danne menigheter"], [1851, "Jøder får adgang"], [1956, "Forbudet mot jesuitter oppheves"], [1964, "Religionsfrihet i Grunnloven"]], {});
FIG.mi_to = () => toKilder(kilde("Hjemme er jeg sikh. På skolen er jeg han med turbanen. På trening er jeg venstreback.", "intervju", TENKT + "elev, 18 år"), kilde("Barna våre skal kunne språket og fortellingene, ellers er det borte om to generasjoner.", "intervju", TENKT + "leder i et trossamfunn"));
rel({
  id: "re-minoritet", navn: "Minoriteter i Norge", ikon: "🏘️", om: "Nasjonale minoriteter, innvandrerreligioner og det å være få i et samfunn med én stor kirke.",
  forklar: () => [
    { t: "Religiøst mangfold i Norge er ikke nytt. Katolikker, kvekere, jøder og frikirkefolk har levd her lenge, ofte uten de samme rettighetene som flertallet. Lovene viser hvor lang tid det tok.", f: FIG.mi_tid() },
    { t: "Norge har fem **nasjonale minoriteter**, altså grupper med langvarig tilknytning til landet: jøder, kvener/norskfinner, skogfinner, rom og romani/tatere. Samene er noe annet, nemlig et **urfolk**. Jøder er den eneste av gruppene som også defineres av religion.", f: spalter([["Urfolk", "rod", ["samene"]], ["Nasjonale minoriteter", "bla", ["jøder", "kvener/norskfinner", "skogfinner", "rom", "romani/tatere"]], ["Nyere minoriteter", "gronn", ["for eksempel vietnamesere, pakistanere, tamiler og polakker"]]]) },
    { t: "Etter 1960-årene kom flere religioner til gjennom innvandring. Tallene gjelder registrerte medlemmer i 2026 (SSB). Merk at de største gruppene utenfor Den norske kirke er **kristne**: 391 292 personer, blant dem mange katolikker fra Polen, Filippinene og andre land.", f: FIG.mi_tall() },
    { t: "**Religion i diaspora** forandrer seg. Moskeen og tempelet blir også møteplass, språkskole og rådgiver. Høytider flyttes til helgen, flere tradisjoner deler lokale, og de unge spør på norsk. Forskere ser både sterkere bånd til religionen og større frihet til å velge.", f: F.bilde("gurdwara", { utforsk: true }) },
    { t: "**Identitet** er satt sammen av mange deler, og noen ganger velger andre hvilken del de ser. En minoritetsperson må ofte svare for hele gruppen. Det gjør sjelden de som tilhører flertallet.", f: FIG.mi_to() },
    { t: "**Minoriteter i minoriteten:** Ahmadiyya-muslimer regnes ikke som muslimer av mange andre muslimer. Skeive troende, konvertitter og folk som bryter ut, kan oppleve press både fra egen gruppe og fra samfunnet rundt. **Negativ sosial kontroll** er press som begrenser andres frihet, og det finnes i ulike miljøer." },
    { t: "Et samfunn kan møte mangfold på ulike måter. **Assimilering** krever at minoriteten blir lik flertallet. **Integrering** vil gi likeverdig deltakelse og samtidig rom for forskjell. **Segregering** holder gruppene fra hverandre. Den norske staten drev lenge assimilering.", f: spalter([["Assimilering", "rod", ["«Bli som oss.»"]], ["Segregering", "graa", ["«Hver for seg.»"]], ["Integrering", "gronn", ["«Delta, og vær deg selv.»"]]]) }
  ],
  B: `1 # nasjonal minoritet # gruppe med langvarig tilknytning til landet og eget vern # nasjonale minoriteter|nasjonal minoritetsgruppe
1 # diaspora # gruppe som lever spredt utenfor området den kommer fra # diasporaen
2 # assimilering # at en minoritet blir gjort lik flertallet # assimileringen|assimilasjon
2 # integrering # at alle deltar likeverdig, med rom for forskjell # integreringen|integrasjon
2 # segregering # at grupper holdes atskilt # segregeringen|segregasjon
2 # konvertitt # en som har gått over til en annen religion # konvertitten
3 # majoritet # den største gruppen i et samfunn # majoriteten|flertallet
3 # dissenter # person utenfor statskirken i eldre norsk lov # dissentere|dissenteren
3 # kven # person fra den finskættede minoriteten i Nord-Norge # kvener|kvenene
4 # negativ sosial kontroll # press eller tvang som begrenser andres frihet # =
4 # hybrid identitet # identitet satt sammen av flere kulturer # =`,
  Q: `1 # Hvilken gruppe er en nasjonal minoritet i Norge? # Jøder # Samer ~ Samene er et urfolk.|Polakker|Tamiler # De fem er jøder, kvener/norskfinner, skogfinner, rom og romani/tatere.
1 # Hva betyr integrering? # Å delta likeverdig og beholde egen identitet # Å bli helt lik flertallet ~ Det er assimilering.|Å leve atskilt fra andre grupper ~ Det er segregering.|Å flytte tilbake til opprinnelseslandet # Integrering forplikter begge parter: minoriteten og samfunnet.
1 # Hva er det største trossamfunnet utenfor Den norske kirke, hvis vi regner alle kristne samlet? # Andre kristne samfunn # De muslimske samfunnene|De buddhistiske samfunnene|De jødiske samfunnene # 391 292 var medlem av andre kristne samfunn i 2026, mot 201 899 i muslimske (SSB).
1 # Hva kalles et religiøst fellesskap som lever spredt utenfor hjemlandet? # En diaspora # En sekt|Et bispedømme|En pilegrimsferd # Ordet ble først brukt om jøder, men brukes nå om mange grupper.
2 # Hvilket forbud sto i Grunnloven fra 1814 til 1851? # Forbudet mot jøder # Forbudet mot muslimer|Forbudet mot joik|Forbudet mot ateisme # Henrik Wergeland arbeidet for å fjerne det, men døde før Stortinget vedtok endringen.
2 # Se på diagrammet. Hvorfor kan tallene være misvisende som mål på hvor mange buddhister det er i Norge? # De teller bare registrerte medlemmer # De teller alle som har besøkt et tempel|De er hentet fra kirkens egne lister|De gjelder bare Oslo # Mange med buddhistisk bakgrunn er ikke innmeldt. # Hva står det på aksen? # mi_tall
2 # Hva ga dissenterloven av 1845? # Andre kristne samfunn fikk lov til å eksistere # Full religionsfrihet for alle|Rett til å bygge moskeer|Plikt til å være medlem av statskirken # Loven gjaldt bare kristne utenfor statskirken. Full religionsfrihet kom inn i Grunnloven først i 1964.
2 # Hva er en konvertitt? # En som har skiftet religion # En som er født inn i en religion|En som leder et trossamfunn|En som studerer religion på universitetet # Man kan også konvertere mellom retninger, for eksempel fra protestantisk til katolsk.
3 # Hvorfor er samer ikke regnet blant de nasjonale minoritetene? # De har egen status som urfolk # De er for mange til å være en minoritet|De har bodd kort tid i landet|De er alle medlem av kirken # Urfolksstatusen gir sterkere rettigheter, blant annet etter ILO-konvensjon 169, som Norge godkjente i 1990.
3 # Hva er et vanlig trekk når religion flytter til et nytt land? # Gudshuset får flere oppgaver # Praksisen stivner og blir lik overalt|Alle høytider blir borte|Språket spiller ingen rolle lenger # Det blir også møtested, språkskole og hjelpesentral.
3 # Les de to intervjuene. Hvilken spenning viser de? # Mellom individets mange roller og gruppens ønske om å bevare noe # Mellom idrett og religion som to fiender|Mellom to religioner som er uenige|Mellom staten og kirken om hvem som bestemmer # Eleven ser seg selv i flere roller, lederen tenker på hva som skal overleve. Begge har gode grunner. # Hva er viktig for hver av dem? # mi_to
3 # Hvorfor er Ahmadiyya et godt eksempel på en minoritet i minoriteten? # Mange andre muslimer anerkjenner dem ikke som muslimer # De er en kristen gruppe i Midtøsten|De er størst av alle muslimske retninger|De finnes bare i Norge # De regner seg selv som muslimer, men er forfulgt i flere land.
3 # Når blir sosial kontroll negativ? # Når den begrenser andres frihet med press eller tvang # Når foreldre setter regler for små barn|Når et trossamfunn har medlemsavgift|Når naboer hilser på hverandre # All oppdragelse innebærer noe kontroll. Det avgjørende er om noen systematisk blir hindret i å ta egne valg.
34 # Hvorfor kan *både* flertall og minoritet ha interesse av å overdrive forskjeller? # Klare grenser kan styrke fellesskapet innad # Forskjeller gir alltid lavere skatt|Loven krever at grupper er ulike|Det finnes ingen likheter å vise til # Grensedragning skaper et «vi». Prisen er at de som er midt imellom, får det vanskelig.
4 # En kommune gir skolefri på eid for muslimske elever som søker. En politiker kaller det særbehandling. Hva er det beste motargumentet? # Kristne høytider er alt fridager for alle # Muslimer har kortere skoleår enn andre|Eid er en norsk høytid fra middelalderen|Skolen har ikke lov til å si nei # Kalenderen følger flertallets høytider. Å la andre søke fri kan sees som likeverd mer enn fordel.
4 # Hva er den vanligste grunnen til at trossamfunn vil ha undervisning på morsmålet? # Språket bærer tekster, bønner og familiehistorie # Barna skal ikke lære norsk|Norsk er forbudt i gudstjenester|Staten betaler mer for andre språk # Samtidig går mange over til norsk, fordi de unge forstår det best og miljøet har folk fra mange land.
4 # Hva er forskjellen på fornorskingen av kvenene og en integreringspolitikk? # Fornorskingen krevde at språk og kultur skulle bort # Fornorskingen gjaldt bare religion|Integrering er forbudt ved lov|Kvenene ba selv om å bli fornorsket # Fornorskingen var assimilering. Integrering skal gi plass til flere identiteter samtidig.
4 # Hva er mest problematisk ved å be en muslimsk elev forklare hva «dere mener om terror»? # Eleven gjøres ansvarlig for noe hen ikke har del i # Eleven er for ung til å ha en mening|Spørsmål er alltid uhøflige|Terror er ikke pensum # Flertallet blir sjelden bedt om å svare for andre i samme gruppe. Kravet forutsetter en kobling som ikke finnes.
45 # Hvilket tiltak bygger tydeligst på *integrering*? # Samisk, kvensk og romani støttes som språk i Norge # Alle elever må ta av seg religiøse plagg|Hver gruppe får sin egen bydel|Trossamfunn må holde alt på norsk # Støtte til egne språk og kulturer sammen med deltakelse i fellesskapet er kjernen.
5 # «Nasjonale minoriteter har sterkere vern enn nye innvandrergrupper.» Hva er den viktigste begrunnelsen? # Lang historie i landet og tidligere overgrep # De er flere i antall|De har samme religion som flertallet|De bor bare i grenseområder # Vernet bygger blant annet på Europarådets rammekonvensjon. Om nyere grupper bør få tilsvarende rettigheter, er omstridt.
5 # Hvordan kan staten støtte minoriteten og samtidig verne den enkelte i minoriteten? # Gi støtte, men stille krav om at rettigheter følges # Overlate alt til lederne i gruppen|La være å blande seg i noe|Forby gruppen når noen er uenige # Trossamfunnsloven lar staten nekte tilskudd ved for eksempel vold, tvang eller alvorlige krenkelser av andres rettigheter.`,
  P: `1 # Norge har fem nasjonale minoriteter. # Norge har én nasjonal minoritet.
1 # Samene er et urfolk. # Samene er en av de fem nasjonale minoritetene.
2 # De fleste i trossamfunn utenfor Den norske kirke er enten kristne eller muslimer. # De fleste i trossamfunn utenfor Den norske kirke er buddhister.
2 # Full religionsfrihet kom inn i Grunnloven i 1964. # Full religionsfrihet sto i Grunnloven fra 1814.
3 # Assimilering vil gjøre minoriteten lik flertallet. # Assimilering vil bevare minoritetens språk.
3 # Praksis kan endre seg når religion flytter til et nytt land. # Religion er alltid helt lik uansett hvor den flytter.
4 # Det finnes minoriteter også innenfor minoriteter. # Alle i en minoritet har samme makt og samme meninger.
5 # Staten kan nekte tilskudd til samfunn som krenker andres rettigheter. # Staten må gi tilskudd til alle trossamfunn uansett hva de gjør.`,
  A: `234 # Koble begrepet til eksemplet. # Assimilering = Barn får ikke bruke morsmålet på skolen|Segregering = To grupper har hver sine skoler ved lov|Integrering = Alle deltar, og flere språk får støtte|Diaspora = Tamiler i mange land feirer samme høytid|Konversjon = En katolikk blir buddhist|Hybrid identitet = «Jeg er både oslogutt og sikh»`,
  S: [ { g: "1234", sp: "Hva slags gruppe er dette i Norge?", sp1: "Urfolk, nasjonal minoritet eller nyere minoritet?", k: ["Urfolk", "Nasjonal minoritet", "Nyere minoritet"], t: `0 # Samer
0 # Sørsamer
1 # Jøder
1 # Kvener
1 # Skogfinner
1 # Rom
1 # Romani/tatere
2 # Tamiler
2 # Vietnamesere
2 # Polakker
2 # Pakistanere
2 # Somaliere` },
    { g: "2345", sp: "Assimilering, segregering eller integrering?", sp1: "Hvilken politikk er dette?", k: ["Assimilering", "Segregering", "Integrering"], t: `0 # Samiske barn får ikke snakke samisk i skolegården
0 # Bare de som bruker norsk til daglig, får kjøpe jord av staten # Slik var reglene for jordsalg i Finnmark fra 1902
0 # Staten lærer opp minoriteten til å glemme egne skikker
1 # Loven bestemmer at gruppene skal bo i hver sin bydel
1 # Egne busser og benker for hver gruppe
2 # Norskopplæring sammen med støtte til morsmålet
2 # Bunad, kofte og turban i samme barnetog
2 # Kommunen samarbeider med moskeen om leksehjelp` } ],
  R: `234 # Sett lovendringene i rekkefølge. # Jøder nektes adgang til riket i Grunnloven|Konventikkelplakaten oppheves|Dissenterloven gir andre kristne rett til å danne menigheter|Forbudet mot jøder oppheves|Religionsfriheten kommer inn i Grunnloven # 1814, 1842, 1845, 1851 og 1964.`,
  Y: `345 # Å kreve at en gruppe blir helt lik flertallet, er [assimilering|integrering|segregering]. Samene er et [urfolk|trossamfunn|kongerike], mens kvenene er en [nasjonal minoritet|diaspora av samer|kirkelig retning]. # Statusen har betydning for hvilke rettigheter gruppen har.`,
  M: `345 # Trykk på setningene som gjør enkeltpersoner ansvarlige for en hel gruppe. # Hun er med i en katolsk menighet.|*Du som er jøde, må forklare det Israel gjør.|Han feirer eid med familien.|*Dere muslimer må ta avstand fra dette.|Gruppen har egne høytider. # Å avkreve folk et standpunkt på grunn av tilhørighet er en form for forskjellsbehandling.`
});

/* ============================== RASISME OG DISKRIMINERING ============================== */
FIG.ra_ladder = () => F.flyt(["**Fordom:** en holdning", "**Hets:** ord som krenker", "**Diskriminering:** dårligere behandling", "**Vold og forfølgelse**"], { farger: ["gul", "oransje", "rod", "lilla"] });
FIG.ra_hl = () => F.utvikling([], { enhet: "prosent", serier: [["mot muslimer", [[2017, 34.1], [2022, 30.7], [2024, 31.3]], "lilla"], ["mot jøder", [[2017, 8.3], [2022, 9.3], [2024, 11.5]], "bla"]] });
FIG.ra_annonse = () => kilde("Leilighet til leie. Vi foretrekker leietakere med norsk bakgrunn og kulturforståelse.", "Fra en annonse", TENKT + "utleier");
rel({
  id: "re-rasisme", navn: "Rasisme og diskriminering", ikon: "✋", om: "Begreper, mekanismer og virkemidler, med antisemittisme, muslimfiendtlighet og samehets som eksempler.",
  forklar: () => [
    { t: "Mennesker deles ikke inn i «raser» biologisk. Likevel har ideen om rase formet lover, skolebøker og folkemord. **Rasisme** er å tillegge mennesker mindre verdi eller faste egenskaper på grunn av hudfarge, opprinnelse, kultur eller religion, og å behandle dem deretter.", f: FIG.ra_ladder() },
    { t: "Tre nivåer: **Individuell** rasisme er handlinger og ord fra personer. **Strukturell** rasisme er når systemer gir systematisk dårligere muligheter, selv om ingen ønsker det. **Hverdagsrasisme** er de små stikkene som gjentas: «Hvor kommer du *egentlig* fra?»", f: spalter([["Individuell", "rod", ["et skjellsord", "å nekte noen en jobb"]], ["Strukturell", "lilla", ["regler og vaner som slår ulikt ut"]], ["Hverdagsrasisme", "oransje", ["gjentatte stikk, spørsmål og blikk"]]]) },
    { t: "**Antisemittisme** er hat mot jøder. Gamle motiver går igjen: den hemmelige makten, grådigheten, skylden for Jesu død. Under andre verdenskrig ble ideene til folkemord. I dag dukker de opp i konspirasjonsteorier og når jøder får skylden for det staten Israel gjør." },
    { t: "**Muslimfiendtlighet** er negative fordommer mot, frykt for eller hets av muslimer *fordi* de er muslimer. Religionskritikk er noe annet: Å si at man er uenig i en lære, er lovlig og viktig. Skillet går mellom **ideer** og **mennesker**.", f: FIG.ra_hl() },
    { t: "Tallene er fra HL-senterets undersøkelser og viser andelen i befolkningen med *utpregede fordommer*. Fordommer mot muslimer er mest utbredt, men har gått litt ned siden 2017. Fordommer mot jøder økte fra 9,3 prosent i 2022 til 11,5 prosent i 2024, etter at krigen i Gaza begynte. **Samehets** og fordommer mot rom og romani er også dokumentert." },
    { t: "**Diskriminering** er å behandle noen dårligere uten saklig grunn. Den kan være **direkte** (nekte noen leie på grunn av tro) eller **indirekte** (en nøytral regel som rammer noen hardere). Forskerne Midtbøen og Rogstad sendte i 2012 rundt 1800 jobbsøknader. Et utenlandsk navn ga omtrent 25 prosent lavere sjanse for intervju.", f: FIG.ra_annonse() },
    { t: "**Vernet:** Likestillings- og diskrimineringsloven forbyr diskriminering blant annet på grunn av etnisitet, religion og livssyn. Straffeloven § 185 rammer hatefulle ytringer. Samtidig er terskelen høy, fordi ytringsfriheten også er et vern for minoriteter.", f: F.bilde("menneskerett", { utforsk: true }) },
    { t: "**Hva virker?** Kunnskap, kontakt på like fot, vitner som sier fra, og regler som håndheves. Tanken om at likeverd er noe vi har, ikke noe vi fortjener, finnes både i religionene og i menneskerettighetene." }
  ],
  B: `1 # rasisme # å tillegge mennesker mindre verdi på grunn av opprinnelse, kultur eller religion # rasismen
1 # antisemittisme # hat mot og fordommer mot jøder # antisemittismen
1 # diskriminering # å behandle noen dårligere uten saklig grunn # diskrimineringen
2 # muslimfiendtlighet # fordommer mot, frykt for eller hets av muslimer fordi de er muslimer # islamofobi|muslimfiendtligheten
2 # strukturell rasisme # når systemer gir noen grupper dårligere muligheter # =
2 # hverdagsrasisme # små, gjentatte krenkelser i dagliglivet # hverdagsrasismen
3 # indirekte diskriminering # en nøytral regel som rammer noen hardere uten god grunn # =
3 # hatefull ytring # ord som krenker noen på grunn av hvem de er # hatefulle ytringer
3 # avhumanisering # å omtale mennesker som om de ikke var fullverdige mennesker # avhumaniseringen
4 # konspirasjonsteori # påstand om at en hemmelig gruppe styrer hendelser # konspirasjonsteorier
4 # interseksjonalitet # at flere former for diskriminering virker sammen # interseksjonaliteten`,
  Q: `1 # Hva er antisemittisme? # Hat mot jøder # Kritikk av en religiøs lære|Motstand mot krig|Uenighet om matregler # Ordet ble tatt i bruk på 1870-tallet av folk som selv var fiendtlige mot jøder.
1 # Hva er diskriminering? # Å behandle noen dårligere uten saklig grunn # Å være uenig med noen|Å velge venner selv|Å stille krav til utdanning for en jobb # Å bli valgt bort fordi man mangler utdanningen, er saklig. Å bli valgt bort på grunn av navnet, er det ikke.
1 # Hva er et eksempel på hverdagsrasisme? # Å stadig bli spurt hvor man egentlig kommer fra # Å bli hørt i en diskusjon|Å få høyere lønn enn sjefen|Å ha et uvanlig navn # Spørsmålet er kanskje vennlig ment, men gjentatt ofte sier det: Du hører ikke hjemme her.
1 # Hva mener vi med at det ikke finnes biologiske menneskeraser? # Den genetiske variasjonen følger ikke slike grupper # Alle mennesker ser like ut|Ingen har hudfarge|Forskere har ikke undersøkt det # Forskjellen mellom to personer i samme gruppe er ofte større enn forskjellen mellom gruppene.
2 # Les annonsen. Hva er dette? # Ulovlig diskriminering # Et lovlig ønske om gode naboer|Religionskritikk|Positiv særbehandling # Å velge leietakere etter etnisitet er forbudt etter likestillings- og diskrimineringsloven. # Hva blir leietakeren vurdert etter? # ra_annonse
2 # Se på diagrammet fra HL-senteret. Hva stemmer? # Fordommer mot jøder økte fra 2017 til 2024 # Fordommer mot jøder er mest utbredt|Fordommer mot muslimer ble doblet fra 2017 til 2024|Begge deler er nesten borte i 2024 # Fra 8,3 til 11,5 prosent. Fordommer mot muslimer er mest utbredt, men gikk ned fra 34,1 til 31,3 prosent. # Følg hver linje fra venstre til høyre. # ra_hl
2 # Forskere sendte like gode jobbsøknader med norske og utenlandske navn. Hva viste studien fra 2012? # Utenlandsk navn ga omtrent 25 prosent lavere sjanse # Navnet hadde ingen betydning for svarene|Alle med utenlandske navn ble avvist|Norske navn ga lavere sjanse i alle yrker # Fordi alt annet var likt, viser forskjellen at navnet hadde betydning.
2 # Hva er strukturell rasisme? # At systemer og vaner gir noen dårligere muligheter # At en person roper et skjellsord på gata|At noen har planlagt å skade en gruppe|At en bygning er feil bygd # Ingen enkeltperson trenger å ville det. Derfor er det viktig å se på tall og ordninger, ikke bare hensikter.
3 # En arbeidsgiver forbyr alle hodeplagg. Hvorfor kan det være indirekte diskriminering? # Regelen er lik for alle, men rammer noen troende hardere # Regelen gjelder bare muslimer med navns nevnelse|Regelen er skrevet på engelsk|Regler om klær er alltid ulovlige # Da må arbeidsgiveren ha en god grunn, for eksempel sikkerhet, og regelen må ikke gå lenger enn nødvendig.
3 # Hvilken setning er religionskritikk, ikke muslimfiendtlighet? # Jeg er uenig i det Koranen sier om arv. # Muslimer er farlige folk.|Vi må holde muslimer ute av nabolaget.|Alle muslimer lyver om hva de mener. # Den første retter seg mot en lære. De andre retter seg mot mennesker som gruppe.
3 # Hva er et klassisk antisemittisk motiv? # At jøder i hemmelighet styrer økonomien # At jøder har egne matregler|At jøder feirer sabbat|At det finnes flere jødiske retninger # Motivet spres i konspirasjonsteorier. Et kjent eksempel er *Sions vises protokoller*, en forfalskning fra begynnelsen av 1900-tallet.
3 # Hvorfor er avhumaniserende språk farlig? # Det gjør det lettere å godta vold # Det er vanskelig å stave|Det brukes bare av leger|Det er en form for humor alle forstår # Når mennesker kalles skadedyr eller sykdom, svekkes sperren mot å skade dem. Slikt språk har gått foran flere folkemord.
34 # Hva er interseksjonalitet? # At flere former for diskriminering virker sammen # At to religioner smelter sammen|At to lover motsier hverandre|At alle grupper blir behandlet likt # En kvinne med hijab kan møte fordommer som verken en muslimsk mann eller en kvinne uten hijab møter.
4 # HL-senteret skiller mellom fordommer, motvilje og sosial avstand. Hvilket utsagn viser *sosial avstand*? # «Jeg ville mislike å få dem som naboer.» # «De er griske av natur.» ~ Det er en fordom.|«Jeg føler ubehag når jeg ser dem.» ~ Det er motvilje.|«De feirer ikke jul.» # Fordommer gjelder det vi tror, motvilje det vi føler, og sosial avstand hvem vi vil omgås.
4 # Noen sier: «Jeg er ikke rasist, for jeg kritiserer kultur, ikke rase.» Når blir dette likevel rasistisk? # Når kulturen framstilles som medfødt og lik hos alle # Når kritikken er skrevet ned|Når kritikken gjelder egen kultur|Når kritikken er godt begrunnet # Forskere snakker om kulturrasisme: Kultur overtar rollen som «rase» hadde.
4 # Hvorfor er terskelen for å straffe hatefulle ytringer høy i Norge? # Ytringsfriheten skal beskytte også støtende meninger # Hat er ikke skadelig|Loven gjelder bare for presser og aviser|Domstolene har ikke lov til å lese nettet # Høyesterett skiller mellom ytringer om et tema og kvalifisert krenkende ytringer mot mennesker.
4 # 84 prosent av jødene i en undersøkelse fra HL-senteret mente at jøder og muslimer har felles erfaringer som minoriteter. Hva kan det brukes til å vise? # At konflikter i verden ikke bestemmer forholdet mellom grupper i Norge # At jøder og muslimer har samme religion|At det ikke finnes antisemittisme blant muslimer|At undersøkelsen er feil # Funnet kan ikke brukes til å si at alt er godt, men det nyanserer et vanlig bilde.
45 # En klubb har ingen med minoritetsbakgrunn i styret og sier: «Vi velger bare de beste.» Hva bør undersøkes? # Om rekruttering og krav slår skjevt ut # Om klubben kan nekte å svare|Om minoriteter er mindre interessert av natur|Om styret bør avskaffes # Skjevheter kan oppstå uten vond vilje, for eksempel når nye medlemmer hentes fra samme nettverk.
5 # Hva er den sterkeste begrunnelsen for menneskeverdets *likhet* på tvers av livssyn? # Verdien hører til det å være menneske, ikke til egenskaper # Alle mennesker er like dyktige|Alle religioner sier nøyaktig det samme|Flertallet har stemt for det # Verdien kan begrunnes med Guds bilde, fornuft, sårbarhet eller gjensidighet. Den gjelder uansett hva personen kan eller gjør.
5 # En medelev deler en konspirasjonsteori om jøder «som en spøk». Hvilket svar er faglig best begrunnet? # Vise hvor motivet kommer fra, og hva det har ført til # Si ingenting, siden humor ikke kan skade|Svare med en spøk om en annen gruppe|Si at bare jøder får lov til å reagere # Historien viser hvordan slike motiver har gjort hat vanlig. Å si fra om det trenger ikke å være et angrep på personen.`,
  P: `1 # Antisemittisme er hat mot jøder. # Antisemittisme er uenighet om sabbaten.
1 # Diskriminering på grunn av religion er forbudt i Norge. # Diskriminering på grunn av religion er lov hvis man er høflig.
2 # Rasisme kan også finnes i regler og vaner. # Rasisme finnes bare når noen har onde hensikter.
2 # Religionskritikk retter seg mot ideer. # Religionskritikk og hets mot troende er det samme.
3 # En nøytral regel kan ramme noen grupper hardere enn andre. # En regel som er lik for alle, kan aldri diskriminere.
3 # Konspirasjonsteorier om jøder har gamle røtter. # Konspirasjonsteorier om jøder oppsto med internett.
4 # Ytringsfriheten har grenser når ord blir grov hets mot en gruppe. # Ytringsfriheten gir rett til å true andre på grunn av religion.
5 # Også mennesker som selv er utsatt for fordommer, kan ha fordommer. # Den som er utsatt for fordommer, kan ikke ha fordommer selv.`,
  A: `234 # Koble begrepet til eksemplet. # Direkte diskriminering = «Vi leier ikke ut til muslimer.»|Indirekte diskriminering = En regel om hodeplagg rammer sikher|Hverdagsrasisme = «Du snakker jammen godt norsk!» til en som er født her|Avhumanisering = Å kalle mennesker for skadedyr|Konspirasjonsteori = «En hemmelig gruppe styrer bankene.»|Strukturell rasisme = Like søknader får ulikt svar i hele bransjen`,
  S: [ { g: "2345", sp: "Religionskritikk eller hets mot mennesker?", sp1: "Religionskritikk eller hets?", k: ["Religionskritikk", "Hets mot mennesker"], t: `0 # «Jeg mener at læren om helvete er umoralsk.»
0 # «Pavens syn på prevensjon er dårlig begrunnet.»
0 # «Karmalæren kan brukes til å forklare bort urett.»
0 # «Jeg er uenig i kjønnsrollene i mange hellige tekster.»
0 # «Trossamfunnet bør åpne regnskapene sine.»
1 # «Jøder er til å gjenkjenne på grådigheten.»
1 # «Vi vil ikke ha muslimer i gata vår.»
1 # «Folk med den troen er mindre verdt.»
1 # «Alle kristne er dumme.»` },
    { g: "1234", sp: "Individuell eller strukturell?", k: ["Individuell", "Strukturell"], t: `0 # En passasjer roper et skjellsord til sjåføren
0 # En elev river av noen hijaben
0 # En utleier avviser en søker på grunn av navnet
1 # Søkere med utenlandske navn får færre svar i hele bransjen
1 # Læreplaner nevnte lenge ikke samisk historie
1 # Et dataprogram sorterer ut søkere fra enkelte bydeler` } ],
  Y: `345 # Hat mot jøder kalles [antisemittisme|sekularisme|synkretisme]. Når en lik regel slår ulikt ut, kan det være [indirekte|direkte|positiv] diskriminering. Når mennesker omtales som skadedyr, er det [avhumanisering|integrering|assimilering]. # Presise ord gjør det lettere å se hva som skjer, og hva som kan gjøres.`,
  M: `345 # Tenkt innlegg fra et kommentarfelt. Trykk på setningene som retter seg mot mennesker som gruppe. # Jeg er uenig i vedtaket om den nye moskeen.|*De kan jo ikke oppføre seg som folk.|Bygget bør ikke være høyere enn naboene.|*Slike som dem burde aldri fått komme hit.|Trafikken i gata må utredes. # Kritikk av et byggevedtak er saklig. De to merkede setningene angriper folk for hvem de er.`
});

/* ============================== FORDOMMER OG STEREOTYPIER ============================== */
FIG.fo_hjul = () => F.flyt(["Vi deler inn i «oss» og «dem»", "Vi legger merke til det som bekrefter bildet", "Unntakene glemmes", "Bildet blir til en stereotypi", "Folk blir behandlet etter bildet"], { ring: true, farger: ["bla", "oransje", "gul", "rod", "lilla"] });
FIG.fo_overskrift = () => toKilder(kilde("Muslimsk mann (32) arrestert etter innbrudd", "avis", TENKT + "overskrift A"), kilde("Mann (32) arrestert etter innbrudd", "avis", TENKT + "overskrift B"));
FIG.fo_trapp = () => spalter([["Kognitiv", "bla", ["det vi tror", "«De er alle slik.»"]], ["Affektiv", "rod", ["det vi føler", "frykt, uvilje"]], ["Atferd", "oransje", ["det vi gjør", "unngår, hånler, nekter"]]]);
rel({
  id: "re-fordommer", navn: "Fordommer og stereotypier", ikon: "🪞", om: "Hvordan bilder av «de andre» blir til, og hva som kan endre dem.",
  forklar: () => [
    { t: "Hva ser du for deg når du hører *munk*, *rabbiner* eller *prest*? Hjernen sparer tid ved å lage kategorier. Det trenger vi. Problemet begynner når kategorien blir viktigere enn mennesket.", f: F.bilde("klaer", { utforsk: { hijab: ["Hijab", "Kan være tegn på tro, tradisjon, tilhørighet eller stil. Plagget alene forteller ikke hvorfor det brukes."], kippa: ["Kippa", "Noen jøder bruker den alltid, noen bare i synagogen, noen aldri."], turban: ["Turban", "Vanlig blant sikher. Sikher blir ofte forvekslet med muslimer, og noen er blitt angrepet på grunn av det."], alba: ["Alba", "Hvitt liturgisk plagg i kirken. Det sier hvilken rolle noen har i gudstjenesten."], kofte: ["Kofte", "Samisk plagg som viser tilhørighet til familie og område. Det er ikke et religiøst plagg."] } }) },
    { t: "En **stereotypi** er et forenklet bilde av en gruppe, positivt eller negativt. En **fordom** er en vurdering vi har på forhånd, uten godt grunnlag. **Diskriminering** er handlingen. Også «snille» stereotypier, som at buddhister alltid er rolige, låser folk fast.", f: FIG.fo_trapp() },
    { t: "Tre mekanismer holder bildene i live. **Bekreftelsesfellen:** Vi husker det som passer med det vi tror. **Inngruppeeffekten:** «Vi» virker varierte, «de» virker like. **Syndebukk:** Når noe går galt, er det lettvint å gi en gruppe skylden.", f: FIG.fo_hjul() },
    { t: "Sosiologen Erving Goffman brukte ordet **stigma** om et kjennetegn som gjør at en person blir vurdert som mindre verdt. Litteraturviteren Edward Said viste i boka *Orientalism* (1978) hvordan Europa skapte et bilde av «Østen» som mystisk og tilbakeliggende. **Eksotisering** kan være beundrende og likevel skjev." },
    { t: "**Mediene** formidler det meste vi vet om folk vi ikke møter. Hvilke ord som velges, og hvilke opplysninger som tas med, former bildet. Spør: Ville religionen vært nevnt hvis personen tilhørte flertallet?", f: FIG.fo_overskrift() },
    { t: "Fordommer finnes også **mellom og innenfor** religioner og livssyn: mot ateister, mot konservative kristne, mot andre retninger i egen tradisjon. Den som selv er utsatt, kan ha fordommer mot andre." },
    { t: "**Hva hjelper?** Psykologen Gordon Allport hevdet i 1954 at kontakt demper fordommer når partene er *likestilte*, har *felles mål*, *samarbeider* og får *støtte* fra ledere. Kontakt uten dette kan gjøre vondt verre. Kunnskap hjelper mest når den viser mangfold, ikke bare fakta om høytider.", f: spalter([["Likestilling", "bla"], ["Felles mål", "gronn"], ["Samarbeid", "oransje"], ["Støtte ovenfra", "lilla"]]) }
  ],
  B: `1 # stereotypi # forenklet og fastlåst bilde av en gruppe # stereotypien|stereotyp
1 # fordom # vurdering vi har på forhånd, uten godt grunnlag # fordommen|fordommer
2 # syndebukk # en som får skylden for noe andre har ansvaret for # syndebukken
2 # stigma # kjennetegn som gjør at noen blir sett ned på # stigmaet|stigmatisering
2 # bekreftelsesfelle # å legge merke til det som støtter det vi alt tror # bekreftelsesfellen|bekreftelsestendens
3 # eksotisering # å framstille noen som spennende og fremmede # eksotiseringen
3 # orientalisme # vestlig bilde av «Østen» som mystisk og tilbakeliggende # orientalismen
3 # inngruppe # gruppen vi selv regner oss med i # inngruppen
4 # kontakthypotesen # tanken om at møter på like fot demper fordommer # =
4 # mikroaggresjon # liten krenkelse som gjerne ikke er ment vondt # mikroaggresjoner`,
  Q: `1 # Hva er en stereotypi? # Et forenklet bilde av en gruppe # En nøyaktig beskrivelse av en gruppe|En lov som gjelder for grupper|Et bilde på veggen i et gudshus # Den kan være positiv eller negativ, men den overser variasjonen.
1 # Hva er forskjellen på fordom og diskriminering? # Fordommen er en holdning, diskriminering en handling # Fordommen er lovlig bare for voksne|Diskriminering er en tanke man holder for seg selv|Det er to ord for nøyaktig det samme # Man kan ha en fordom uten å handle etter den.
1 # Hvilken setning er en stereotypi? # Buddhister er alltid rolige. # Noen buddhister er vegetarianere.|Naboen min er buddhist.|Vesak feires av mange buddhister. # Ordet «alltid» avslører det. Også positive stereotypier låser folk fast.
1 # Hva kalles den som får skylden for noe andre har gjort? # Syndebukk # Konvertitt|Dissenter|Avatar # Uttrykket kommer fra et ritual i Tredje Mosebok, der en bukk symbolsk bar folkets synder ut i ørkenen.
2 # Se på de to overskriftene. Hva gjør overskrift A? # Kobler religion til kriminalitet uten at det er relevant # Gir leseren nødvendig informasjon om motivet|Beskytter personen mot å bli gjenkjent|Retter en feil i overskrift B # Religionen forklarer ikke innbruddet. Gjentas dette ofte, former det bildet av en hel gruppe. # Hva er forskjellen på de to? # fo_overskrift
2 # Hva er bekreftelsesfellen? # Vi legger merke til det som passer med det vi tror # Vi glemmer alt vi har lært|Vi stoler på alle som bekrefter vennskapet|Vi endrer mening hver gang vi hører noe nytt # Derfor kan en fordom overleve selv om vi møter mange unntak.
2 # «Vi er så forskjellige, men de er helt like.» Hva er dette et eksempel på? # Inngruppeeffekten # Kontakthypotesen|Metodisk agnostisisme|Synkretisme # Vi kjenner variasjonen i vår egen gruppe og ser andre på avstand.
2 # Hvorfor er sikher blitt utsatt for hets rettet mot muslimer? # Turbanen blir forvekslet med islam # Sikher regner seg som muslimer|Sikhismen er en gren av islam|De bor alltid i de samme områdene # Eksemplet viser hvor lite fordommer bygger på kunnskap. Hets er like galt når den «treffer rett» gruppe.
3 # Hva mente Edward Said med orientalisme? # At Vesten skapte et bilde av Østen som underlegent # At folk i Østen er mystiske av natur|At østlige religioner er de eldste|At all kunst fra Asia er god # Bildet sa mer om Europas behov for å føle seg overlegent enn om menneskene det skulle beskrive.
3 # Hvordan kan beundring av «den spirituelle østen» være problematisk? # Den gjør folk til et eksotisk bilde # Den fører til at flere blir buddhister|Beundring er alltid falsk|Østlige religioner tåler ikke å bli omtalt # Eksotisering overser hverdag, politikk og uenighet. Mennesker blir til kulisser.
3 # Hvilke vilkår må etter Allport være til stede for at kontakt skal dempe fordommer? # Likestilling, felles mål, samarbeid og støtte # Konkurranse, avstand, premier og straff|Lik alder, lik lønn, lik tro og likt språk|Mange møter, lange møter, dyre møter og stille møter # Å være i samme rom er ikke nok. Møter preget av rivalisering kan øke fordommene.
3 # Hva er et stigma, slik Goffman bruker ordet? # Et kjennetegn som gjør at noen blir nedvurdert # Et hellig merke bare helgener har|En form for skriftlig prøve|Et sår etter en ulykke # Kjennetegnet kan være synlig eller skjult, for eksempel tro, sykdom eller bakgrunn.
34 # En skole feirer mangfold med mat og musikk fra «andre kulturer». Hvilken kritikk er mest relevant? # Forskjeller blir pynt, mens makt og rettigheter glemmes # Mat har ingenting med kultur å gjøre|Musikk er forbudt i mange religioner|Elever bør bare lære om sin egen kultur # Slike dager kan være fine, men sier lite om hverdag, uenighet og urett.
4 # En film viser alle jødiske figurer som rike advokater. Regissøren sier det er en kompliment. Hva er det beste svaret? # Bildet gjentar en gammel antisemittisk forestilling # Komplimenter kan aldri være stereotypier|Advokater er en utsatt gruppe|Film har ingen virkning på noen # Forestillingen om jøder, penger og makt har vært brukt til å rettferdiggjøre forfølgelse.
4 # Hvorfor er det ikke nok å svare på fordommer med fakta alene? # Fordommer handler også om følelser og tilhørighet # Fakta er alltid usikre|Folk med fordommer kan ikke lese|Fordommer forsvinner av seg selv # Fakta virker best sammen med møter, fortellinger og folk man stoler på.
4 # Hva er mest treffende om fordommer mot konservative kristne på en liberal skole? # Også flertallets fordommer mot en minoritet i miljøet kan stenge ute # Kristne kan ikke utsettes for fordommer i Norge|Det er greit, siden kristne er i flertall i landet|Fordommer mot religiøse er en form for religionskritikk # Hvem som er flertall, avhenger av miljøet. Kritikk av meninger er lov, men å stemple folk er noe annet.
4 # En nettavis publiserer mange korrekte saker om kriminalitet, men bare når gjerningspersonen er innvandrer. Hva er problemet? # Utvalget gir et skjevt bilde selv om hver sak er sann # Sakene er sikkert oppdiktet|Aviser har ikke lov til å skrive om kriminalitet|Det er ikke noe problem når hver sak er sann # Vinkling skjer også gjennom det som velges bort.
45 # Hva er forskjellen på en faglig generalisering og en stereotypi? # Generaliseringen bygger på undersøkelser og tar forbehold # Generaliseringen er positiv, stereotypien negativ|Generaliseringen gjelder alle uten unntak|Stereotypien er skrevet av forskere # «De fleste muslimer i Norge er sunni» er en faglig generalisering. «Muslimer er strenge» er en stereotypi.
5 # Du skal lage en undervisningstime mot fordommer. Hvilket opplegg passer best med forskningen? # Blandede grupper løser en felles oppgave med like roller # Hver gruppe presenterer hvorfor den er best|En ekspert leser opp en liste over fordommer|Klassen stemmer over hvilken religion som er mest fredelig # Opplegget oppfyller Allports vilkår. Å gjenta fordommer uten motvekt kan tvert imot styrke dem.
5 # Kan man ha fordommer uten å vite om det? Hvilken påstand er best begrunnet? # Ja, vaner og bilder kan styre oss uten at vi merker det # Nei, en fordom er alltid et bevisst valg|Ja, men bare hvis man er barn|Nei, fordi ingen kan lyve for seg selv # Derfor er det nyttig med faste rutiner, som å vurdere jobbsøknader uten navn.`,
  P: `1 # Stereotypier kan også være positive. # Stereotypier er alltid negative.
1 # Alle mennesker lager kategorier. # Bare folk med dårlig utdanning lager kategorier.
2 # Sikhismen og islam er to ulike religioner. # Sikhismen er en gren av islam.
2 # Vi husker gjerne det som bekrefter det vi tror. # Vi husker alltid best det som motsier det vi tror.
3 # Kontakt demper fordommer særlig når partene er likestilte. # All kontakt mellom grupper fjerner fordommer.
3 # Et skjevt utvalg av sanne historier kan gi et feil bilde. # Hvis hver enkelt sak er sann, blir helhetsbildet alltid riktig.
4 # Den som er utsatt for fordommer, kan selv ha fordommer. # Den som er utsatt for fordommer, er fri for fordommer.
5 # Rutiner kan motvirke fordommer vi ikke er klar over. # Fordommer vi ikke er klar over, kan ikke ha noen virkning.`,
  A: `234 # Koble begrepet til eksemplet. # Stereotypi = «Katolikker er tungsindige.»|Diskriminering = En søker får nei på grunn av navnet|Eksotisering = «Munker er så magiske og tidløse!»|Syndebukk = En gruppe får skylden for arbeidsløsheten|Inngruppeeffekt = «Vi er ulike, de er like.»|Bekreftelsesfelle = «Der ser du, det var det jeg sa!»`,
  S: [ { g: "2345", sp: "Tro, følelse eller handling?", sp1: "Kognitiv, affektiv eller atferd?", k: ["Det vi tror (kognitiv)", "Det vi føler (affektiv)", "Det vi gjør (atferd)"], t: `0 # «De er sikkert upålitelige.»
0 # «Alle prester er gammeldagse.»
0 # «Ateister har ingen moral.»
1 # Ubehag når noen snakker et fremmed språk på bussen
1 # Irritasjon ved synet av et religiøst smykke
1 # Frykt for å gå forbi en moské
2 # Å flytte seg når noen setter seg ved siden av
2 # Å velge bort en søker på grunn av navnet
2 # Å la være å invitere en i klassen` },
    { g: "1234", sp: "Stereotypi eller saklig opplysning?", sp1: "Stereotypi eller saklig opplysning?", k: ["Stereotypi", "Saklig opplysning"], t: `0 # Hinduer er alltid vegetarianere.
0 # Kristne er intolerante.
0 # Muslimske kvinner er undertrykte.
0 # Jøder er gode med penger.
1 # Mange hinduer lar være å spise storfekjøtt.
1 # Noen kristne samfunn har kvinnelige prester, andre ikke.
1 # Muslimske kvinner har ulike syn på hijab.
1 # Det finnes både religiøse og sekulære jøder.` } ],
  Y: `345 # Et fastlåst bilde av en gruppe er en [stereotypi|kontakthypotese|inngruppe]. Når en gruppe får skylden for noe den ikke står bak, blir den en [syndebukk|majoritet|diaspora]. Å framstille andre som spennende og fremmede er [eksotisering|integrering|restitusjon]. # Alle tre gjør mennesker til bilder.`,
  R: `345 # Sett leddene i en rekkefølge som viser hvordan en stereotypi kan føre til urett. # Noen deles inn i «oss» og «dem»|Et forenklet bilde fester seg|Bildet blir gjentatt i medier og samtaler|Folk regner bildet som et faktum|Gruppen blir behandlet dårligere # Kjeden kan brytes på hvert trinn: med møter, kildekritikk, motstemmer og lovvern.`
});

/* ============================== RELIGION I ENDRING ============================== */
FIG.en_kirke = () => F.utvikling([[2020, 67.7], [2025, 60.9]], { enhet: "prosent", navn: "Medlemmer i Den norske kirke, andel av folket" });
FIG.en_grunner = () => spalter([["Innenfra", "bla", ["reformatorer", "nye tolkninger", "vekkelser"]], ["Utenfra", "oransje", ["migrasjon", "politikk og lover", "vitenskap og teknologi"]]]);
FIG.en_ordfork = () => F.tidslinje([[1911, "Kvinner kan bli prester ved lov, med forbehold"], [1961, "Ingrid Bjerkås blir ordinert"], [1993, "Rosemarie Köhn blir biskop"], [2017, "Ny vigselsliturgi"]]);
rel({
  id: "re-endring", navn: "Religion i endring", ikon: "🌊", om: "Reformer, vekkelser, nye bevegelser og hva som får en gammel tradisjon til å forandre seg.",
  forklar: () => [
    { t: "«Slik har det alltid vært.» Setningen er nesten aldri riktig om religion. Kirken i Norge var katolsk i fem hundre år, så luthersk. Jødedommen skiftet form da tempelet falt. Religioner overlever ofte *fordi* de endrer seg.", f: F.tidslinje([[1024, "Kristenretten på Moster"], [1537, "Reformasjonen i Norge"], [1796, "Hauge begynner å forkynne"], [1845, "Dissenterloven"], [2012, "Statskirken avvikles i Grunnloven"]]) },
    { t: "Endring kan komme **innenfra**, når noen vil tilbake til kilden eller fram til noe nytt. Den kan komme **utenfra**, gjennom migrasjon, krig, vitenskap eller lover. Som regel virker begge samtidig.", f: FIG.en_grunner() },
    { t: "**Reform** vil forbedre en tradisjon, **vekkelse** vil gi den ny glød, og **skisma** er at den deler seg. **Tradisjonalisme** vil bevare. Mange fornyere sier at de vender tilbake til det opprinnelige. Det gjorde både Luther og Hauge, og det gjør mange i dag." },
    { t: "**Eksempel, kjønn og embete:** I Den norske kirke tok det 50 år fra loven åpnet på gløtt til den første kvinnen ble ordinert. I 1935 ble Regina Jonas i Tyskland den første kvinnelige rabbineren. I 2005 ledet Amina Wadud fredagsbønn for kvinner og menn i New York. Motstanden var stor hver gang, også fra kvinner.", f: FIG.en_ordfork() },
    { t: "**Eksempel, seksualitet og samliv:** Noen trossamfunn vier likekjønnede par, andre avviser det, og mange er delt. Tilhengere viser til kjærlighetsbudet og nye kunnskaper. Motstandere viser til skapelsen og tradisjonen. I 2023 forbød Stortinget konverteringsterapi." },
    { t: "**Nye religiøse bevegelser** oppstår hele tiden. Bahá'í vokste fram i Persia på 1800-tallet. Nyåndelighet blander yoga, stjernetegn og helbredelse. Her velger den enkelte selv, og forskere snakker om **privatisering** og «plukk og miks».", f: F.symbol("bahai", { b: 120 }) },
    { t: "**Glokalisering:** En religion blir global, men formes lokalt. Pinsekirken i Lagos, buddhisttempelet på Romerike og moskeen i Tromsø ligner på hverandre og på stedene rundt seg.", f: rekken([[F.bilde("langar", { maks: 200 }), "global tradisjon"], [F.bilde("samtale", { maks: 200 }), "lokalt fellesskap"]], 180) },
    { t: "**Til muntlig:** Vis endring med tre ledd: *Hva endret seg? Hvorfor? Hvem var for og imot?* Husk at endring ikke alltid går mot det mer liberale. Strengere tolkninger kan også være nye." }
  ],
  B: `1 # reform # endring som skal forbedre noe innenfra # reformen
1 # vekkelse # bevegelse som gir religiøst liv ny glød # vekkelsen
2 # skisma # splittelse i et trossamfunn # skismaet
2 # tradisjonalisme # ønske om å bevare det nedarvede # tradisjonalismen
2 # misjon # arbeid for å spre en religion # misjonen
3 # privatisering # at religion blir en sak for den enkelte og ikke for samfunnet # privatiseringen
3 # nyåndelighet # løst sammensatt åndelighet der den enkelte velger fra flere kilder # nyåndeligheten|new age
3 # ordinasjon # innvielse til en religiøs tjeneste # ordinasjonen
4 # glokalisering # at noe globalt får lokal form # glokaliseringen
4 # karisma # personlig autoritet som bygger på andres tro på en leder # karismaen`,
  Q: `1 # Hva er et skisma? # En splittelse # En fornyelse uten uenighet|En hellig tekst|En felles høytid # Bruddet mellom øst- og vestkirken i 1054 er et kjent eksempel.
1 # Hva er en vekkelse? # En bevegelse som gir religiøst liv ny glød # En bønn som ringer inn dagen|En lov om helligdagsfred|En avstemning i menigheten # Haugebevegelsen og læstadianismen er norske eksempler.
1 # Hva skjedde med kirken i Norge i 1537? # Den ble luthersk # Den ble katolsk|Den ble skilt fra staten|Den ble slått sammen med den ortodokse # Kong Christian 3. innførte reformasjonen i Danmark og Norge. Kongen ble kirkens overhode.
1 # Hvem ble den første kvinnelige presten i Den norske kirke? # Ingrid Bjerkås # Rosemarie Köhn ~ Hun ble den første kvinnelige biskopen, i 1993.|Regina Jonas ~ Hun var rabbiner i Tyskland.|Amina Wadud ~ Hun er muslimsk teolog. # Hun ble ordinert i 1961.
2 # Hva ble endret i Grunnloven i 2012? # Norge fikk ikke lenger en offisiell statsreligion # Kirken ble forbudt|Kongen ble sjef for alle trossamfunn|Alle ble automatisk medlemmer # Den norske kirke er fortsatt nevnt som folkekirke. I 2017 ble den et eget rettssubjekt.
2 # Hvilket argument brukes ofte *for* likekjønnet vigsel i kirken? # Kjærlighetsbudet står over enkeltvers # Kirken må alltid følge flertallet|Bibelen er ikke lenger i bruk|Staten krever det av alle trossamfunn # Trossamfunn kan ikke tvinges til det i Norge. Den norske kirke har åpnet for det, mens for eksempel Den katolske kirke ikke har det.
2 # Hvilket argument brukes ofte *mot*? # At ekteskapet er innstiftet mellom mann og kvinne # At vigsler er for dyre|At kjærlighet ikke er viktig|At kirken aldri har viet noen # Argumentet bygger på skapelsesteologi og tradisjon. Uenigheten går på tvers av kirkesamfunn.
2 # Hva kjennetegner nyåndelighet? # Den enkelte setter sammen tro fra flere kilder # Alle følger samme trosbekjennelse|Den ledes av paven|Den bygger bare på vitenskapelige forsøk # Mange kaller seg åndelige, men ikke religiøse.
3 # Hvorfor sier mange fornyere at de går *tilbake* til det opprinnelige? # Det gir endringen autoritet # Det gamle er alltid lett å gjenskape|De vil unngå å bli forstått|De kjenner ikke historien # Luther viste til Bibelen, Hauge til Luther. Slik kan noe nytt framstå som det egentlige.
3 # Hva mener vi med at religion blir *privatisert*? # Den blir et personlig valg mer enn en felles plikt # Den blir solgt til private firmaer|Den blir forbudt i hjemmet|Den blir styrt av staten # Før var tro og tilhørighet noe samfunnet tok for gitt.
3 # Hva er *glokalisering*? # Globale tradisjoner formes av stedet de lever på # Lokale religioner forbys av verdensorganisasjoner|Religioner blir helt like i alle land|Kart erstatter hellige steder # En messe i Lagos og en i Lofoten har samme oppbygning, men ulik musikk, varighet og stil.
3 # Hva var nytt med Hans Nielsen Hauge? # En lekmann forkynte og organiserte folk på tvers av bygder # Han innførte katolsk messe|Han var landets første kvinnelige prest|Han ville avskaffe Bibelen # Konventikkelplakaten forbød slike møter uten presten til stede, og Hauge satt fengslet i flere år.
34 # Se på tidslinjen om kvinner i kirken. Hva viser den best? # Lov og praksis endrer seg ikke samtidig # Kvinner fikk alt på én gang i 1911|Endringen gikk uten motstand|Biskoper må være prester i femti år # Loven åpnet i 1911, men lot embeter i kirken stå utenfor. Den første ordinasjonen kom i 1961. # Regn ut hvor lang tid det gikk mellom hendelsene. # en_ordfork
4 # Hva er den beste innvendingen mot at «religioner blir stadig mer liberale»? # Strengere retninger kan også være nye og voksende # Ingen religioner har endret seg|Liberale religioner er ikke religioner|Bare kristendommen har liberale retninger # Fundamentalisme oppsto som en reaksjon på det moderne. Endring går i flere retninger samtidig.
4 # Et trossamfunn begynner å strømme gudstjenester. Hvilken endring kan det føre til på sikt? # Tilhørighet blir mindre knyttet til stedet # Læren om Gud blir tallfestet|Bygningene får flere rom|Medlemmene mister stemmeretten # Folk kan følge en menighet i et annet land. Samtidig savner mange det fysiske fellesskapet.
4 # Hvorfor kan migrasjon gjøre en religion både mer konservativ og mer nyskapende? # Noen verner om det gamle, andre må finne nye løsninger # Folk glemmer religionen på reisen|Reglene endres av flyselskapene|Nye land har ikke lov til å ha gamle religioner # I diaspora blir tradisjonen et valg som må begrunnes, også overfor egne barn.
4 # Hva var viktigste konsekvens av at Den norske kirke ble eget rettssubjekt i 2017? # Kirken styrer seg selv og ansetter sine egne prester # Kirken mistet alle medlemmene sine|Staten begynte å utnevne alle prester|Alle kirkebygg ble solgt til kommunen # Prestene var før ansatt i staten. Staten gir fortsatt tilskudd.
45 # En menighet innfører kvinnelige ledere og mister en fjerdedel av medlemmene til en ny gruppe. Hvilke begreper passer? # Reform og skisma # Misjon og diaspora|Vekkelse og hajj|Synkretisme og askese # Reform kan føre til splittelse når noen mener at endringen bryter med det opprinnelige.
5 # Hva er en god problemstilling om religiøs endring? # Hvorfor åpnet noen kirker for likekjønnet vigsel mens andre sa nei? # Når ble kirken bygd?|Er kristendommen bra?|Hvor mange kirker finnes det? # Den ber om årsaker og sammenligning, og den kan undersøkes med kilder.
5 # Noen forskere mener at yoga og mindfulness er «religion uten å si det». Hvilken innvending er best? # Utøveren kan ha helt andre mål enn det praksisen hadde # Yoga har ingen forbindelse til India|Religion kan aldri endre seg|Bare munker kan sitte stille # Spørsmålet må avgjøres med definisjoner og ved å spørre utøverne, ikke bare med opphavet.`,
  P: `1 # Religioner endrer seg over tid. # Religioner er uforandret siden de oppsto.
1 # Reformasjonen gjorde kirken i Norge luthersk. # Reformasjonen gjorde kirken i Norge katolsk.
2 # Endring kan komme både innenfra og utenfra. # Endring i religion kommer bare utenfra.
2 # Den norske kirke er i dag et eget rettssubjekt. # Den norske kirke er i dag et statlig direktorat.
3 # Strenge tolkninger kan være nye. # Strenge tolkninger er alltid de eldste.
3 # Trossamfunn er uenige om likekjønnet vigsel. # Alle trossamfunn i Norge vier likekjønnede par.
4 # Noen kvinner har vært imot kvinnelige prester. # Bare menn har vært imot kvinnelige prester.
5 # Fornyelse blir ofte begrunnet med å vende tilbake til kilden. # Fornyere sier alltid at de bryter med alt gammelt.`,
  A: `234 # Koble begrepet til eksemplet. # Reform = En kirke endrer liturgien sin|Vekkelse = Tusenvis samles til bønnemøter på bygda|Skisma = En menighet deler seg i to|Misjon = Utsendinger forkynner i et nytt område|Tradisjonalisme = En gruppe vil beholde messen på latin|Privatisering = «Jeg har min egen tro, uten medlemskap»`,
  S: [ { g: "2345", sp: "Kommer endringen hovedsakelig innenfra eller utenfra?", sp1: "Innenfra eller utenfra?", k: ["Innenfra", "Utenfra"], t: `0 # Munker krever at klosteret går tilbake til de gamle reglene
0 # En teolog legger fram en ny tolkning av et kjent vers
0 # Kvinner i menigheten krever å få lede bønnen
0 # En lekmann starter en vekkelse
1 # Staten forbyr en religiøs praksis
1 # Krig gjør at halve menigheten må flytte til et annet land
1 # Smittevernregler stenger gudshusene
1 # Forbudet mot jøder blir opphevet av Stortinget` } ],
  R: `234 # Sett hendelsene i norsk kirkehistorie i rekkefølge. # Olav Haraldsson innfører kristen rett|Reformasjonen|Hans Nielsen Hauge begynner å forkynne|Dissenterloven|Ingrid Bjerkås blir prest|Den norske kirke blir et eget rettssubjekt # Omkring 1024, 1537, 1796, 1845, 1961 og 2017.`,
  Y: `345 # En splittelse i et trossamfunn kalles et [skisma|dogme|sakrament]. At tro blir den enkeltes egen sak, heter [privatisering|misjon|ordinasjon]. Når en verdensreligion får lokal form, snakker vi om [glokalisering|segregering|kanonisering]. # Endring er sjelden bare tap eller bare framgang.`
});

/* ============================== SEKULARISERING ============================== */
FIG.se_tro = () => F.utvikling([], { enhet: "prosent", serier: [["tror ikke på Gud", [[1991, 10], [2018, 26]], "bla"], ["vet at Gud finnes", [[1991, 20], [2018, 13]], "oransje"]] });
FIG.se_verden = () => F.soyler([["Uten religion", 24.2, "graa"], ["Med religion", 75.8, "bla"]], { enhet: "prosent", over: true, b: 420 });
FIG.se_nivaa = () => spalter([["Samfunnet", "bla", ["skole, helse og rett styres uten kirken"]], ["Trossamfunnene", "oransje", ["selv blir de mer lik andre organisasjoner"]], ["Den enkelte", "gronn", ["færre tror eller ber"]]]);
rel({
  id: "re-sekularisering", navn: "Sekularisering", ikon: "📉", om: "Mister religionen betydning, eller skifter den bare form? Teorier og tall.",
  forklar: () => [
    { t: "I 2020 var 67,7 prosent av befolkningen medlem av Den norske kirke. I 2025 var det 60,9 prosent (SSB). Er religionen på vei bort? Svaret avhenger av hva du måler: medlemskap, tro, praksis eller makt.", f: F.soyler([["2020", 67.7], ["2025", 60.9]], { enhet: "prosent", over: true, b: 380 }) },
    { t: "**Sekularisering** er at religion får mindre betydning. Det kan skje på tre nivåer, og de følger ikke alltid hverandre. Skille mellom **sekulær** (uten religiøs forankring), **sekularisering** (en prosess) og **sekularisme** (et politisk syn på at religion og stat skal holdes atskilt).", f: FIG.se_nivaa() },
    { t: "Sosiologen Max Weber skrev om verdens **avfortrylling**: Moderne mennesker forklarer sykdom, vær og ulykker med vitenskap og ikke med ånder. Lenge trodde mange forskere at modernisering *måtte* føre til at religionen døde ut." },
    { t: "Så kom **kritikken**. José Casanova viste i 1994 at religion var tilbake i offentligheten mange steder. Peter Berger, som selv hadde forsvart teorien, skrev i 1999 at den stort sett var feil. Globalt vokser islam, mens kristendommen vokser i Afrika og går tilbake i Europa.", f: FIG.se_verden() },
    { t: "I **Norge** er tallene tydelige på noen områder og ikke på andre. Færre er sikre på at Gud finnes, og flere er sikre på det motsatte (ISSP/SSB). Samtidig endret andelen som går på religiøse møter seg lite fra 1994 til 2016.", f: FIG.se_tro() },
    { t: "Grace Davie beskrev britene med uttrykket **believing without belonging**, å tro uten å høre til. I Norden er det gjerne omvendt: Mange *hører til* uten å tro så mye. De bruker kirken ved dåp, konfirmasjon, jul og begravelse. Slik blir den en **kulturell** tilhørighet." },
    { t: "Charles Taylor spør i *A Secular Age* (2007) hvordan vi gikk fra et samfunn der det nesten var umulig *ikke* å tro på Gud, til et der tro er ett valg blant flere. For ham er det selve vilkårene for å tro som er endret." },
    { t: "**Til muntlig:** Si *hvilken* sekularisering du mener, *hvor* og *når*. Bruk minst to typer tall. Begreper som **resakralisering** (religionen kommer tilbake) og **postsekulært samfunn** (Habermas) viser at du kjenner debatten." }
  ],
  B: `1 # sekularisering # at religion får mindre betydning i samfunnet eller for den enkelte # sekulariseringen
1 # sekulær # uten religiøs forankring # sekulært
2 # sekularisme # politisk syn om at stat og religion skal være atskilt # sekularismen
2 # avfortrylling # at verden forklares uten magi og ånder # avfortryllingen
2 # pluralistisk samfunn # samfunn der mange livssyn lever side om side # pluralistisk|pluralisme
3 # kulturkristen # en som føler tilhørighet til kristen kultur uten å tro så mye # kulturkristne
3 # resakralisering # at religion igjen får større plass # resakraliseringen
3 # modernisering # overgangen til industri, byer, vitenskap og utdanning # moderniseringen
4 # postsekulært samfunn # samfunn der religiøse og sekulære må regne med hverandre også framover # postsekulær|postsekulært
4 # differensiering # at skole, rett og helse blir egne områder uten kirkelig styring # differensieringen`,
  Q: `1 # Hva er sekularisering? # At religion får mindre betydning # At staten forbyr religion|At flere konverterer til islam|At kirken bygger flere kirker # Ordet kommer av latin *saeculum*, «tidsalder» eller «verden».
1 # Hva er sekularisme? # Et syn om at stat og religion skal skilles # En prosess der færre går i kirken ~ Det er sekularisering.|En religion uten gud|Et annet ord for ateisme # Også troende kan være sekularister, for eksempel fordi de vil verne trosfriheten.
1 # Hva viser tallene for Den norske kirke fra 2020 til 2025? # Andelen medlemmer har gått ned # Andelen er uendret|Andelen har økt|Under halvparten er medlem # Fra 67,7 til 60,9 prosent (SSB). Flertallet er fortsatt medlem.
1 # Hva betyr *avfortrylling* hos Max Weber? # At verden forklares uten magi og ånder # At folk slutter å se på tryllekunstnere|At religion blir mer mystisk|At eventyr blir forbudt # Vi venter forklaringer fra legen, ikke fra trollmannen.
2 # Se på diagrammet om tro på Gud. Hva har skjedd siden 1991? # Flere avviser og færre er sikre # Alle har sluttet å tro|Flere er sikre på at Gud finnes|Andelene er de samme # Andelen som ikke tror, økte fra 10 til 26 prosent. Andelen som vet at Gud finnes, sank fra 20 til 13. # Følg de to linjene hver for seg. # se_tro
2 # Hvilket tall måler *praksis*, ikke tro eller medlemskap? # Hvor mange som går på gudstjeneste # Hvor mange som er registrert i kirken|Hvor mange som sier at de tror på Gud|Hvor mange som er stemmeberettiget ved kirkevalg # De tre dimensjonene kan utvikle seg ulikt.
2 # Hva kjennetegner en «kulturkristen»? # Verdsetter tradisjonene uten å tro så mye # Går i kirken hver dag|Tror på flere guder|Er prest i en kulturkirke # Mange i Norden ønsker kirkelig begravelse og julegudstjeneste uten å kalle seg troende.
2 # Hvilken del av verden trekkes særlig fram som sekularisert? # Vest- og Nord-Europa # Afrika sør for Sahara|Sør-Asia|Latin-Amerika # Også Japan, Kina og Tsjekkia har mange uten religiøs tilhørighet, men av svært ulike historiske grunner.
3 # Hva var den klassiske sekulariseringsteorien? # At modernisering gjør religion mindre viktig # At religion alltid vil vokse|At bare fattige land blir sekulære|At staten bør styre kirken # Teorien passet godt på deler av Europa, men dårligere på USA og store deler av verden ellers.
3 # Hva mente Peter Berger på slutten av 1990-årene? # At teorien han selv hadde støttet, stort sett var feil # At all religion var borte i 1999|At Europa var verdens mest religiøse område|At teorien bare gjaldt islam # Han pekte på vekkelser over hele verden og kalte Europa et unntak.
3 # Hva innebærer *believing without belonging*? # Å tro uten å være aktiv i et trossamfunn # Å være medlem uten å tro|Å verken tro eller være medlem|Å tilhøre to trossamfunn # Grace Davie brukte uttrykket om Storbritannia i 1994.
3 # Hva er differensiering? # At samfunnsområder løsriver seg fra kirken # At religioner blir helt like|At folk får ulike navn|At kirken overtar skolen # Skolen, sykehusene og domstolene styres etter egne regler og ikke av kirken.
34 # Globalt var 75,8 prosent tilknyttet en religion i 2020 (Pew). Andelen uten tilknytning økte fra 2010. Hva kan du slutte? # Verden er religiøs, men endringen varierer mellom områder # Verden er snart uten religion|Ingen land har blitt mer sekulære|Religionen forsvinner raskest i Afrika # Skifter fra kristendom til ingen tilhørighet er en viktig årsak, særlig i Europa og Nord- og Sør-Amerika.
4 # Oppmøtet på religiøse møter i Norge var ganske stabilt 1994–2016, mens troen gikk ned. Hvordan kan det forklares? # Folk deltar av andre grunner enn tro # Tallene må være oppdiktet|Troende går dobbelt så ofte|Alle kirker har stengt # Høytider, dåp, konfirmasjon og begravelser samler også dem som ikke tror. Nye trossamfunn har dessuten høy aktivitet.
4 # Hvordan skiller Charles Taylor seg fra den som bare teller medlemmer? # Han spør hvordan vilkårene for å tro har endret seg # Han mener at tall alltid lyver|Han vil gjeninnføre statskirken|Han undersøker bare Asia # I år 1500 var tro noe man tok for gitt i Europa. I dag er det et valg som andre velger annerledes.
4 # Hva mente Habermas med det *postsekulære* samfunnet? # Religiøse og sekulære må lære av hverandre i offentligheten # Alle er blitt religiøse igjen|Religion bør holdes unna all debatt|Samfunnet har fått en ny statsreligion # Han var selv ikke religiøs. Han ba troende om å oversette argumentene sine til et språk alle kan forstå, og sekulære om å lytte.
4 # Trossamfunn driver sykehjem, rusomsorg og hjelpearbeid. Hva sier det om sekularisering? # Religion kan ha samfunnsrolle selv om troen går ned # Sekularisering finnes ikke|Staten har gitt opp velferden|Hjelpearbeid er en form for tvang # Religionens betydning kan gå ned på ett nivå og holde seg på et annet.
45 # En avis skriver: «Religionen dør i Norge.» Hvilket tall ville svekke påstanden mest? # Medlemstallet i andre trossamfunn øker # Færre blir døpt i Den norske kirke|Færre sier at de tror på Gud|Færre blir konfirmert i kirken # Antallet medlemmer i tros- og livssynssamfunn utenfor Den norske kirke var over 800 000 i 2026 (SSB), men tallet omfatter også livssynshumanister.
5 # Hvilken forklaring på nedgangen er *ikke* støttet av tallene alene? # At folk er blitt dårligere mennesker # At færre barn blir døpt|At eldre medlemmer dør|At noen melder seg ut # Det første er en moralsk vurdering. De andre kan undersøkes med statistikk.
5 # Hvordan kan sekularisering være en *fordel* for religionene, slik noen troende ser det? # Medlemskap blir et ekte valg og ikke en plikt # Kirken får mer makt over skolen|Det blir lettere å tvinge folk til å tro|Alle blir enige om læren # Noen kristne mener at en kirke uten statsmakt kan være friere og tydeligere.`,
  P: `1 # Flertallet i Norge var medlem av Den norske kirke i 2025. # Under halvparten i Norge var medlem av Den norske kirke i 2025.
1 # Sekularisering er en prosess. # Sekularisering er en trosretning.
2 # Man kan være medlem av kirken uten å tro på Gud. # Alle medlemmer av kirken svarer at de tror på Gud.
2 # Sekularister vil skille stat og religion. # Sekularister vil forby all religion.
3 # Religionens stilling varierer mye mellom verdensdeler. # Religionen er på vei bort i samme fart i hele verden.
3 # Peter Berger endret syn på sekulariseringsteorien. # Peter Berger mente hele livet at religionen ville dø ut.
4 # Tro, praksis og medlemskap kan utvikle seg ulikt. # Når medlemstallet synker, synker alltid oppmøtet like mye.
5 # Et sekulært samfunn kan ha mange religiøse borgere. # Et sekulært samfunn har ingen religiøse borgere.`,
  A: `345 # Koble tenkeren til tanken. # Max Weber = Avfortryllingen av verden|José Casanova = Religion er tilbake i offentligheten|Grace Davie = Å tro uten å høre til|Charles Taylor = Tro er blitt ett valg blant flere|Jürgen Habermas = Det postsekulære samfunnet # Tenkerne svarer på ulike spørsmål: forklaring av verden, offentlighet, tilhørighet, vilkår for tro og samtale.`,
  S: [ { g: "1234", sp: "Sier opplysningen noe om medlemskap, tro eller praksis?", sp1: "Medlemskap, tro eller praksis?", k: ["Medlemskap", "Tro", "Praksis"], t: `0 # 60,9 prosent sto i kirkens register i 2025
0 # 201 899 personer var registrert i muslimske samfunn i 2026
0 # Noen melder seg ut på nettet
1 # 13 prosent svarer at de vet at Gud finnes
1 # Mange sier at de tror på «noe»
1 # En av fire avviser at det finnes en gud
2 # Noen ber hver kveld
2 # Mange går til gudstjeneste julaften
2 # En familie faster i ramadan` },
    { g: "2345", sp: "Sekularisering, sekularisme eller resakralisering?", sp1: "Hvilket begrep passer?", k: ["Sekularisering", "Sekularisme", "Resakralisering"], t: `0 # Stadig færre i et land ber
0 # Skolen blir gradvis løsrevet fra kirken
0 # Presten er ikke lenger den viktigste rådgiveren i bygda
1 # Et parti krever fullt skille mellom stat og religion
1 # En forening vil fjerne religiøse symboler fra domstolene
1 # En borger sier at lover aldri skal begrunnes med hellige bøker
2 # Religiøse partier får ny makt etter tiår uten
2 # Kirker fylles igjen etter at et ateistisk styre faller
2 # Pilegrimsferder blir populære igjen` } ],
  Y: `345 # Weber kalte det [avfortrylling|resakralisering|glokalisering] når verden forklares uten ånder. Et politisk syn om å skille stat og religion er [sekularisme|sekularisering|synkretisme]. Et samfunn der troende og ikke-troende må regne med hverandre, kaller Habermas [postsekulært|førmoderne|teokratisk]. # Begrepene ligner, så bruk dem nøyaktig.`,
  M: `345 # Trykk på setningene som støtter påstanden «Norge sekulariseres». # *Andelen som døpes, har gått ned siden 2001.|Medlemstallet i trossamfunn utenfor kirken har økt.|*Færre enn før er sikre på at Gud finnes.|Oppmøtet på religiøse møter var ganske stabilt 1994–2016.|*Andelen medlemmer i Den norske kirke synker. # De to andre setningene nyanserer bildet. Et godt svar tar med begge deler.`
});

/* ============================== RELIGION OG POLITIKK ============================== */
FIG.po_modeller = () => F.tabell([["Modell", "Kjennetegn", "Eksempel"], ["Teokrati", "religiøse ledere har øverste makt", "Vatikanstaten, Iran delvis"], ["Statsreligion", "én religion har særstilling", "Danmark, England"], ["Samarbeid", "stat og trossamfunn atskilt, men staten støtter", "Norge, Tyskland"], ["Strengt skille", "staten holder religion på avstand", "Frankrike"]]);
FIG.po_boon = () => toKilder(kilde("Vi er alle Guds barn. Derfor kan ingen lov gjøre noen til annenrangs borgere.", "Fra en tale", TENKT + "prest i borgerrettsbevegelsen"), kilde("Kongen har makten sin av Gud. Den som setter seg opp mot kongen, setter seg opp mot Gud.", "Fra en preken", TENKT + "hoffprest på 1600-tallet"));
FIG.po_ring = () => spalter([["Støtter makten", "rod", ["gir lederen hellig rett", "gjør motstand til synd"]], ["Utfordrer makten", "gronn", ["krever rettferd for de svake", "en høyere lov enn statens"]], ["Skaper fred", "bla", ["megling og tilgivelse", "møteplasser over grenser"]], ["Skaper strid", "oransje", ["markerer hvem som er «vi»", "gjør konflikten absolutt"]]]);
rel({
  id: "re-politikk", navn: "Religion og politikk", ikon: "🏛️", om: "Stat og religion, legitimering av makt, frigjøring, konflikt og fred.",
  forklar: () => [
    { t: "Borgerrettslederen Martin Luther King var baptistprest. Prester velsignet også slaveskip. Religion kan støtte makten og utfordre den, ofte med de samme tekstene. Spørsmålet er derfor ikke *om* religion påvirker politikk, men *hvordan*, og hvem som bruker den.", f: FIG.po_ring() },
    { t: "Å **legitimere** er å gi noe rett til å gjelde. Konger har styrt «av Guds nåde», og keisere er blitt regnet som guddommelige. Den motsatte bruken er like gammel: Profetene i Det gamle testamentet refset konger som undertrykte de fattige.", f: FIG.po_boon() },
    { t: "**Stat og religion** kan ordnes på mange måter. Modellene er grove, og de fleste land er blandinger. Legg merke til at en statsreligion ikke trenger å bety mindre religionsfrihet, og at en sekulær stat ikke alltid gir mer.", f: FIG.po_modeller() },
    { t: "**Frigjøringsteologi** vokste fram i Latin-Amerika i 1960- og 70-årene. Gustavo Gutiérrez og andre leste Bibelen fra de fattiges side og talte om «strukturell synd». Vatikanet var kritisk til at noen brukte marxistisk analyse. Teologien har inspirert svarte, feministiske og palestinske teologer." },
    { t: "**Religiøs nasjonalisme** knytter nasjonen til én religion. Den finnes i kristne, hinduiske, buddhistiske, jødiske og muslimske former. Faren er at borgere med annen tro blir regnet som fremmede i eget land.", f: F.flyt(["«Landet vårt er bygd på vår tro»", "«Derfor er ekte borgere troende»", "«De andre hører ikke til»"], { farger: ["gul", "oransje", "rod"] }) },
    { t: "**Er religion årsak til krig?** Sjelden alene. Konflikten i Nord-Irland (ca. 1968–1998) fulgte skillet mellom katolikker og protestanter, men handlet om nasjonal tilhørighet, rettigheter og fordeling. Religion kan være *årsak*, *merkelapp* eller *redskap*. Spør hva konflikten ville vært uten." },
    { t: "**Religion og fred:** Desmond Tutu ledet sannhets- og forsoningskommisjonen i Sør-Afrika fra 1995 og bygde på både kristen tilgivelse og tanken om *ubuntu*. Gandhi bygde ikke-vold på ahimsa og sannhet. Kvinner fra ulike religioner var viktige i fredsarbeidet i Liberia i 2003.", f: F.bilde("menneskerett", { utforsk: true }) },
    { t: "**Til muntlig:** Unngå å gjøre én religion til problemet. Bruk eksempler fra minst to tradisjoner, og skill mellom *tekst*, *ledere* og *vanlige troende*." }
  ],
  B: `1 # legitimere # å gi makt eller handlinger rett til å gjelde # legitimering|legitimitet
1 # statsreligion # religion med særstilling i et land # statsreligionen
2 # teokrati # styreform der religiøse ledere har den øverste makten # teokratiet
2 # frigjøringsteologi # teologi som tar utgangspunkt i de fattige og undertrykte # frigjøringsteologien
2 # religiøs nasjonalisme # å knytte nasjonen til én religion # =
3 # laïcité # fransk prinsipp om skille mellom stat og religion # laicite
3 # sivil ulydighet # åpent og fredelig lovbrudd av samvittighetsgrunner # =
3 # rettferdig krig # tradisjon med vilkår for når krig kan forsvares # =
4 # politisk teologi # tenkning om forholdet mellom Gud, makt og samfunn # =
4 # sivilreligion # felles ritualer og symboler som gir nasjonen noe hellig preg # sivilreligionen`,
  Q: `1 # Hva betyr det å legitimere makt med religion? # Å gi makten hellig begrunnelse # Å avskaffe alle konger|Å holde religion utenfor politikken|Å velge ledere ved loddtrekning # «Av Guds nåde» er et eksempel.
1 # Hva er et teokrati? # Religiøse ledere har øverste makt # Folket stemmer om hver lov|Staten forbyr religion|Kongen er uten makt # Vatikanstaten styres av paven. Iran kombinerer valg med at en religiøs leder har den øverste makten.
1 # Hvilken religiøs bakgrunn hadde Martin Luther King? # Baptistprest # Katolsk munk|Muslimsk imam|Rabbiner # Han brukte både Bibelen, grunnloven og Gandhis ikke-vold i kampen for borgerrettigheter.
1 # Hvilket prinsipp bygde Gandhi motstanden sin på? # Ikke-vold # Hellig krig|Statsreligion|Lydighet mot kolonimakten # Ahimsa, ikke-vold, er et viktig ideal i flere indiske religioner. Gandhi gjorde det til politisk metode.
2 # Les de to kildene. Hvordan brukes religion? # Den ene utfordrer makten, den andre støtter den # Begge støtter kongen|Begge avviser at Gud finnes|Den ene er kristen, den andre er muslimsk # Samme tradisjon kan brukes til å rive ned og til å bygge opp en rangordning. # Hvem taler på vegne av hvem? # po_boon
2 # Hvilken modell passer best på Norge i dag? # Samarbeid mellom stat og trossamfunn # Teokrati|Forbud mot religion|Full kirkelig kontroll med skolen # Den norske kirke er eget rettssubjekt, men er nevnt i Grunnloven. Staten støtter alle tros- og livssynssamfunn på lik linje. # Hvem får støtte av staten? # po_modeller
2 # Hva kjennetegner frigjøringsteologien? # Den leser Bibelen med de fattiges øyne # Den vil frigjøre folk fra å lese Bibelen|Den støtter militærregimer|Den oppsto i Norge på 1800-tallet # Gutiérrez' bok *Frigjøringsteologi* fra 1971 ga retningen navn.
2 # Hva er religiøs nasjonalisme? # Å mene at nasjonen hører sammen med én religion # Å reise til hellige steder|Å feire nasjonaldagen|Å mene at alle religioner er like mye verdt # Den finnes i mange land og i mange religioner.
3 # Hva er den franske *laïcité*? # Et skille der staten skal være religiøst nøytral # En katolsk statskirke|En regel om at alle må være ateister|Et samarbeid mellom kirke og skole # Loven om skille kom i 1905. Kritikere mener at praksisen i dag særlig rammer muslimer, mens tilhengere ser den som vern om likhet.
3 # Hvorfor er det for enkelt å kalle konflikten i Nord-Irland en religionskrig? # Den handlet også om nasjon, makt og rettigheter # Alle involverte var ateister|Det fantes ingen kirker der|Den var over på noen få dager # Religion fungerte mye som merkelapp for to grupper. Fredsavtalen fra 1998 handlet om styresett og rettigheter.
3 # Hva kan ligge i at religion er en *merkelapp* i en konflikt? # Den viser hvem som hører til hvilken side # Den forklarer alene hvorfor de kriger|Den er trykt på uniformene|Den gjør konflikten kortere # Stridens kjerne kan være jord, makt eller rettigheter, mens religion markerer gruppene.
3 # Hva kreves etter tradisjonen om *rettferdig krig*? # Blant annet rettferdig grunn og at sivile spares # At krigen er velsignet av paven|At krigen er kort og billig|At fienden har en annen religion # Augustin og Thomas Aquinas er kjente navn. Også islamsk tradisjon har regler for krigføring. Pasifister avviser hele tanken.
34 # Hva mente frigjøringsteologene med «strukturell synd»? # At urett kan ligge i samfunnsordninger # At bygninger kan være syndige|At enkeltmennesker ikke har ansvar|At bare fattige kan synde # Synd er da ikke bare personlige feil, men også ordninger som holder folk nede.
4 # Hvordan kan sivilreligion se ut i et sekulært land? # Faner, taler og minnestunder gir nasjonen noe hellig # Alle må gå i samme kirke|Religion er straffbart|Staten ansetter noaidier # Robert Bellah brukte begrepet om USA i 1967. Man kan drøfte om 17. mai har lignende trekk.
4 # Et parti vil at loven bare skal bygge på flertallets religion. Hva er det sterkeste demokratiske motargumentet? # Loven skal også beskytte mindretallet # Flertallet har alltid feil|Religion er uten verdi|Lover trenger ingen begrunnelse # Demokrati er mer enn flertallsmakt. Rettigheter setter grenser for hva flertallet kan bestemme.
4 # Hvordan kan man best undersøke om religion var årsak til en konflikt? # Spørre hva partene ville, og hva som skjedde uten religion # Telle hvor mange ganger ordet Gud er brukt|Spørre bare vinneren|Se hvilken religion som er eldst # Se etter interesser, historie og sammenlignbare tilfeller der samme religioner lever fredelig sammen.
4 # Bør en politiker kunne begrunne et forslag med tro? Hvilket svar beskriver Habermas' syn? # Ja, men argumentet må kunne oversettes til noe alle kan vurdere # Nei, troende bør ikke delta i politikk|Ja, og ingen andre begrunnelser trengs|Nei, for tro er alltid ufornuftig # Kravet gjelder særlig når lover skal vedtas. Kritikere mener at det legger en ekstra byrde på troende.
45 # Desmond Tutu mente at tilgivelse krever at sannheten kommer fram. Hvilken innvending har ofrene noen ganger reist? # At amnesti kan gi for lite rettferdighet # At sannhet er uviktig|At kommisjonen var for streng mot ofrene|At tilgivelse er forbudt i kristendommen # Spenningen mellom forsoning og straff er et kjernepunkt i slike prosesser, også i debatten om fornorskingen i Norge.
5 # «Religion er en privatsak.» Hvilken innvending kan komme fra en troende? # Troen handler også om rettferdighet i samfunnet # Troen har ingen virkning på handlingene mine|Samfunnet eksisterer ikke|Bare staten kan ha en mening # Både frigjøringsteologer og mange muslimer og jøder vil si at tro forplikter offentlig. Andre troende ønsker selv et tydelig skille.
5 # Hvilken drøfting av religion og krig er best? # Religion kan forsterke både konflikt og fred, avhengig av bruk og vilkår # Religion er alltid årsaken til krig|Religion har aldri noe med krig å gjøre|Bare noen bestemte religioner fører til krig # Et godt svar forklarer *når* og *hvordan*, med eksempler fra flere tradisjoner.`,
  P: `1 # Religion har vært brukt både til å støtte og til å kritisere makt. # Religion har alltid stått på maktens side.
1 # Gandhi brukte ikke-vold som politisk metode. # Gandhi oppfordret til væpnet kamp mot britene.
2 # Den norske stat støtter flere tros- og livssynssamfunn. # Den norske stat støtter bare Den norske kirke.
2 # Religiøs nasjonalisme finnes i flere religioner. # Religiøs nasjonalisme finnes bare i én religion.
3 # Konflikter har som regel flere årsaker enn religion. # Når partene har ulik religion, er religionen alltid årsaken.
3 # Et land med statsreligion kan ha religionsfrihet. # Et land med statsreligion kan ikke ha religionsfrihet.
4 # Troende er uenige om hvor tett tro og politikk skal henge sammen. # Alle troende vil at religion skal styre staten.
5 # Demokrati innebærer vern om mindretallet. # Demokrati betyr at flertallet kan vedta alt det vil.`,
  A: `234 # Koble personen til det hen er kjent for. # Martin Luther King = Borgerrettskamp med ikke-vold i USA|Mahatma Gandhi = Ikke-vold mot britisk styre i India|Desmond Tutu = Sannhets- og forsoningsarbeid i Sør-Afrika|Gustavo Gutiérrez = Frigjøringsteologi|Dietrich Bonhoeffer = Kirkelig motstand mot nazismen`,
  S: [ { g: "2345", sp: "Støtter eller utfordrer religionen makten?", sp1: "Støtter eller utfordrer religionen makten?", k: ["Støtter makten", "Utfordrer makten"], t: `0 # Kongen krones i katedralen «av Guds nåde»
0 # Presten sier at de fattige har fått sin plass av Gud
0 # Keiseren regnes som etterkommer av en gudinne
0 # En statsleder lar seg fotografere med hellige bøker før valget
1 # Munker går i protesttog mot militærregimet
1 # Biskoper leser opp et brev mot apartheid
1 # En profet refser kongen for å ta jorda fra en fattig
1 # Norske prester legger ned embetene i 1942` },
    { g: "1234", sp: "Hvilken modell for stat og religion er dette?", sp1: "Hvilken modell er dette?", k: ["Teokrati", "Statsreligion", "Strengt skille"], t: `0 # Den øverste lederen er en religiøs lærd som kan stanse lover
0 # Paven er statsoverhode
1 # Monarken er overhode for den nasjonale kirken
1 # Grunnloven gir én religion særstilling, men tillater andre
2 # Lærere kan ikke bære religiøse symboler, og staten gir ikke tilskudd til trossamfunn
2 # Loven sier at republikken verken anerkjenner eller lønner noen religion` } ],
  Y: `345 # Å gi makt en hellig begrunnelse er å [legitimere|sekularisere|tolke] den. Et styre der religiøse ledere har øverste makt, er et [teokrati|demokrati|monarki]. Teologien som leser Bibelen fra de fattiges side, heter [frigjøringsteologi|naturteologi|dogmatikk]. # Bruk gjerne ett eksempel til hvert begrep.`,
  M: `345 # Tenkt valgtale. Trykk på setningene som bygger på religiøs nasjonalisme. # Vi vil ha flere sykepleiere i distriktene.|*Dette landet ble gitt til oss av Gud, og bare til oss.|Jeg er selv troende og finner styrke i det.|*Den som ikke deler vår tro, kan aldri bli en av oss.|Skattene må fordeles mer rettferdig. # Å fortelle om egen tro er noe annet enn å gjøre troen til vilkår for å høre til.`
});
}
