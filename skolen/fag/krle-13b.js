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
FIG.sm_to = () => toKilder(kilde("Trommene ble samlet inn og brent, og de som hadde brukt dem, ble straffet. Slik skulle det gamle utslettes.", "Fra en fagtekst", TENKT + "historiker, vår tid"), kilde("Vi har tatt fra finnene deres djevelske trommer, og de lover nå å søke Guds ord.", "Fra en innberetning", TENKT + "misjonær, 1700-tallet. «Finner» betyr her samer"));
FIG.sm_tid = () => F.tidslinje([[1691, "Tromme beslaglagt i Nesseby"], [1852, "Kautokeino-opprøret"], [1979, "Trommen lånt til Karasjok"], [2022, "Trommen eies av samene"]]);
rel({
  id: "re-sapmi", navn: "Samisk religion før og nå", ikon: "🪘", om: "Førkristen samisk religion, misjon, læstadianisme og kirke i Sápmi i dag.",
  forklar: () => [
    { t: "I januar 2022 fikk samene igjen eiendomsretten til en tromme som ble tatt fra Anders Poulsen i Nesseby i 1691. Den hadde tilhørt danske samlinger i over 300 år. Trommen forteller hele historien om samisk religion: brukt, forbudt, bortført og vendt tilbake. Å gi tilbake noe som er tatt, kalles **restitusjon**. **Bååstede** er en norsk avtale om å føre samiske gjenstander tilbake til samiske museer.", f: FIG.sm_tid() },
    { t: "**Før kristendommen** var religionen knyttet til landskap, jakt, reindrift og slekt. Det fantes ikke én felles lære for hele Sápmi: Navn, guder og skikker varierte mellom områdene. Vanlige trekk var respekt for *Beaivi* (sola), for *Máttaráhkká* og døtrene hennes, og for de døde.", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "**Noaidien** var religiøs spesialist, hjelper og helbreder. Med tromme og joik kunne han, og noen ganger hun, søke kunnskap og kontakt med andre verdener. Mange samer og forskere fraråder ordene «sjaman» og «sjamanisme», som er hentet fra andre folk og kan gi et eksotisk og feil bilde. Noen bruker dem likevel om seg selv i dag." },
    { t: "**Sieidi** er hellige steder, ofte en særpreget stein eller et fjell, der man ga gaver for lykke i jakt og fiske. Slike steder er kulturminner i dag, og de skal behandles med respekt og ikke flyttes eller tas med.", f: F.bilde("sieidi", { utforsk: true }) },
    { t: "**Misjonen** ble trappet opp fra tidlig på 1700-tallet, blant annet med Thomas von Westen. Trommer ble brent eller tatt, og trolldomsprosessene på 1600-tallet hadde alt rammet samer. Det meste vi vet, er skrevet av folk som ville utrydde religionen. Les kildene mot formålet.", f: FIG.sm_to() },
    { t: "**Læstadianismen** er en kristen vekkelse fra 1840-årene, grunnlagt av presten Lars Levi Læstadius. Han talte samisk, brukte bilder fra hverdagen og kjempet mot brennevinet. Bevegelsen ble viktig for mange samer og kvener og bevarte språkene i en tid med fornorsking. **Kautokeino-opprøret** i 1852 hadde både religiøse og sosiale årsaker. I dag er læstadianismen delt i flere retninger." },
    { t: "**I dag** er mange samer med i Den norske kirke. Andre er læstadianere, medlem av andre samfunn eller uten religion. Kirkemøtet erkjente i 1997 at kirken hadde deltatt i fornorskingen. Samisk språk, joik og symboler har fått ny plass, men folk er uenige om joik hører hjemme i kirkerommet." },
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
2 # Hvorfor finnes det så få av de gamle trommene? # De ble brent og beslaglagt # De ble kastet av noaidiene selv etter at de var brukt én gang|De ble bare laget i noen få år på 1600-tallet|De ble solgt til turister på vintermarkedene # Bare noen titalls er bevart, de fleste i museer utenfor Sápmi.
2 # Hvorfor er mange skeptiske til ordet «sjaman» om noaidien? # Ordet er hentet fra andre folk # Ordet er et gammelt skjellsord på samisk|Ordet betyr prest på latin|Ordet er laget av Læstadius # Begrepet stammer fra Sibir og er brukt om svært ulike tradisjoner. Bruk samenes egne ord når du kan.
2 # Hva var Læstadius særlig kjent for å kjempe mot? # Brennevinet # Reindriften|Det samiske språket|Folkeskolen # Alkohol hadde store skadevirkninger i mange bygder. Mange sluttet å drikke etter vekkelsen.
2 # Hvilken betydning hadde Kirkemøtet i 1997 for forholdet til samene? # Kirken erkjente sin del i fornorskingen # Kirken forbød joik i alle kirkerom i landet|Kirken delte ut trommene den hadde lagret|Kirken opprettet Sametinget # Senere har Sannhets- og forsoningskommisjonen (2023) og Stortingets beklagelse (2024) fulgt.
2 # Hva viser variasjonen i navn på guder og skikker i Sápmi? # At det ikke fantes én felles lære # At kildene er oppdiktet|At samene var kristne fra før|At det var forbudt å snakke om gudene # Skikkene var knyttet til sted, slekt og levemåte.
3 # Les de to kildene. Hva har de felles? # Begge forteller at trommer ble tatt # Begge støtter misjonen|Begge er skrevet av samer|Begge er skrevet på 1700-tallet # Faktum er det samme, men vurderingen er motsatt. # Skill mellom det som skjedde, og det forfatterne mener om det. # sm_to
3 # Hvorfor kan læstadianismen ha bidratt til å bevare samisk og kvensk språk? # Folk fikk høre forkynnelse på eget språk # Bevegelsen fikk samisk innført som språk i alle skoler|Læstadius skrev en lov om språkrettigheter|Norsk var forbudt i forsamlingene # Mens skolen og statskirken for det meste brukte norsk, var samisk og finsk levende i forsamlingene.
3 # Hva skjedde i Kautokeino i 1852? # Et opprør mot blant annet brennevinshandel og øvrighet # Kong Oscar åpnet en ny kirke|Den første samiske bibelen kom i trykken|Sametinget ble opprettet # To menn ble drept, og to av opprørerne ble henrettet i 1854. Hva som var religiøse, sosiale og økonomiske årsaker, drøftes fortsatt.
3 # Hvorfor er spørsmålet om joik i kirken følsomt? # Noen forbinder joik med den gamle religionen # Joik er forbudt etter Grunnloven og kirkeloven|Joik er en salmesang som ble oversatt fra norsk|Bare prester har lov til å joike # Holdningen er blant annet påvirket av at misjonærer kalte joik syndig. Også samer er uenige.
34 # Hva er *restitusjon* i denne sammenhengen? # At gjenstander føres tilbake til samene # At samer flytter tilbake til byene|At misjonen begynner på nytt|At museer kjøper flere trommer # Bååstede er en slik avtale. Trommen fra Nesseby er et eksempel på at også eiendomsretten kan føres tilbake.
4 # Hvorfor er det problematisk å si at samisk religion «var naturreligion»? # Ordet kan få den til å virke primitiv # Samene hadde ikke noe forhold til naturen rundt seg|Naturen finnes ikke i de samiske fortellingene|Det er et ord bare samer får bruke # Begrepet ble brukt i en tid da forskere rangerte religioner. Beskriv heller hva folk gjorde og trodde.
4 # En turist tar med en liten stein fra en sieidi. Hva er den beste begrunnelsen for at det er galt? # Stedet er hellig og et fredet kulturminne # Steinen er tung å frakte|Staten vil selge steinen selv|Steiner må ikke flyttes i Norge # Automatisk fredede kulturminner skal ikke skades eller flyttes. I tillegg er stedet viktig for menneskers identitet i dag.
4 # Noen samer finner i dag inspirasjon i førkristen religion. Hva er det faglig ryddigste ordet for dette? # Revitalisering # Sekularisering|Kolonisering|Reformasjon # Revitalisering er å gi noe nytt liv. Det gamle blir ikke gjenskapt helt likt, men brukt på nye måter.
4 # Hva er den viktigste grunnen til at misjonærenes tekster likevel brukes? # De er ofte de eneste skriftlige kildene fra tiden # De er skrevet av nøytrale forskere|De ble godkjent av noaidiene|De er de lengste tekstene som finnes # Forskere sammenligner dem med gjenstander, stedsnavn, joik og muntlig tradisjon.
45 # Høyesterett kom i 2021 til at vindkraftanlegg på Fosen krenket reindriftssamenes rett til å utøve kultur. Hvordan kan saken knyttes til livssyn? # Landskap, levemåte og identitet henger sammen # Vindkraft er i strid med kirkens lære|Dommen gjaldt retten til å bygge kirker|Reindrift er en religion etter norsk lov # Dommen gjaldt kulturvern etter FNs konvensjon om sivile og politiske rettigheter. For mange har landet også en åndelig verdi.
5 # Du skal lage en utstilling om trommen fra Nesseby. Hva er viktigst for å unngå et kolonialt blikk? # La samiske stemmer fortelle hva den betyr # Vise den uten tekst|Vektlegge hvor uhyggelig den var|Bruke bare misjonærens ord # Samarbeid og eierskap til egen historie er like viktig som riktige årstall.
5 # Hvordan kan både misjon og læstadianisme være del av samisk historie uten at de vurderes likt? # Den ene kom ofte med tvang, den andre ble folkelig # Begge ble innført ved lov av Stortinget på 1900-tallet|Misjonen var samisk, og læstadianismen var norsk|Begge er oppdiktet i nyere tid # Religion kan være både et redskap for makt og en ressurs for dem som er underkuet.`,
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
Samisk sangform # joik # salme|kofte|sieidi|noaidi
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
    { t: "Religiøst mangfold i Norge er ikke nytt. Katolikker, kvekere, jøder og frikirkefolk har levd her lenge, ofte uten de samme rettighetene som flertallet. Kristne utenfor statskirken ble kalt **dissentere** og fikk sin egen lov i 1845. Lovene viser hvor lang tid det tok.", f: FIG.mi_tid() },
    { t: "Norge har fem **nasjonale minoriteter**, altså grupper med langvarig tilknytning til landet: jøder, kvener/norskfinner, skogfinner, rom og romani/tatere. Samene er noe annet, nemlig et **urfolk**. Jøder er den eneste av gruppene som også defineres av religion.", f: spalter([["Urfolk", "rod", ["samene"]], ["Nasjonale minoriteter", "bla", ["jøder", "kvener/norskfinner", "skogfinner", "rom", "romani/tatere"]], ["Nyere minoriteter", "gronn", ["for eksempel vietnamesere, pakistanere, tamiler og polakker"]]]) },
    { t: "Etter 1960-årene kom flere religioner til gjennom innvandring. Tallene gjelder registrerte medlemmer i 2026 (SSB). Merk at de største gruppene utenfor Den norske kirke er **kristne**: 391 292 personer, blant dem mange katolikker fra Polen, Filippinene og andre land.", f: FIG.mi_tall() },
    { t: "**Religion i diaspora** forandrer seg. Moskeen og tempelet blir også møteplass, språkskole og rådgiver. Høytider flyttes til helgen, flere tradisjoner deler lokale, og de unge spør på norsk. Forskere ser både sterkere bånd til religionen og større frihet til å velge.", f: F.bilde("gurdwara", { utforsk: true }) },
    { t: "**Identitet** er satt sammen av mange deler. Bygger den på flere kulturer, kalles den **hybrid**. Noen ganger velger andre hvilken del de ser. En minoritetsperson må ofte svare for hele gruppen. Det gjør sjelden de som tilhører flertallet.", f: FIG.mi_to() },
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
1 # Hva betyr integrering? # Å delta likeverdig og beholde egen identitet # Å bli helt lik flertallet i språk, klær og skikker ~ Det er assimilering.|Å leve for seg selv, atskilt fra andre grupper ~ Det er segregering.|Å flytte tilbake til landet familien kom fra # Integrering forplikter begge parter: minoriteten og samfunnet.
1 # Hvilke trossamfunn har til sammen flest medlemmer utenfor Den norske kirke? # Andre kristne samfunn # De muslimske samfunnene|De buddhistiske samfunnene|De jødiske samfunnene # 391 292 var medlem av andre kristne samfunn i 2026, mot 201 899 i muslimske (SSB).
1 # Hva kalles et religiøst fellesskap som lever spredt utenfor hjemlandet? # En diaspora # En sekt|Et bispedømme|En pilegrimsferd # Ordet ble først brukt om jøder, men brukes nå om mange grupper.
2 # Hvilket forbud sto i Grunnloven fra 1814 til 1851? # Forbudet mot jøder # Forbudet mot muslimer|Forbudet mot joik|Forbudet mot ateisme # Henrik Wergeland arbeidet for å fjerne det, men døde før Stortinget vedtok endringen.
2 # Se på diagrammet. Hvorfor kan tallene være misvisende som mål på hvor mange buddhister det er i Norge? # De teller bare registrerte medlemmer # De teller alle som har besøkt et tempel|De er hentet fra kirkens egne lister|De gjelder bare Oslo # Mange med buddhistisk bakgrunn er ikke innmeldt. # Hva står det på aksen? # mi_tall
2 # Hva ga dissenterloven av 1845? # Andre kristne samfunn ble lovlige # Alle fikk full religionsfrihet, også jøder og ateister|Muslimer fikk rett til å bygge moskeer i byene|Alle måtte være medlem av statskirken i minst ti år # Loven gjaldt bare kristne utenfor statskirken. Full religionsfrihet kom inn i Grunnloven først i 1964.
2 # Hva er en konvertitt? # En som har skiftet religion # En som er født inn i en religion|En som leder et trossamfunn|En som studerer religion på universitetet # Man kan også konvertere mellom retninger, for eksempel fra protestantisk til katolsk.
3 # Hvorfor er samer ikke regnet blant de nasjonale minoritetene? # De har egen status som urfolk # De er for mange til å være en minoritet|De har bodd kort tid i landet|De er alle medlem av kirken # Urfolksstatusen gir sterkere rettigheter, blant annet etter ILO-konvensjon 169, som Norge godkjente i 1990.
3 # Hva er et vanlig trekk når religion flytter til et nytt land? # Gudshuset får flere oppgaver # Praksisen stivner og blir lik overalt|Alle høytider blir borte|Språket spiller ingen rolle lenger # Det blir også møtested, språkskole og hjelpesentral.
3 # Les de to intervjuene. Hvilken spenning viser de? # Mellom mange roller og ønsket om å bevare # Mellom idrett og religion, som begge vil ha elevens fritid|Mellom to religioner som er uenige om hva som er sant|Mellom staten og kirken om hvem som skal bestemme # Eleven ser seg selv i flere roller, lederen tenker på hva som skal overleve. Begge har gode grunner. # Hva er viktig for hver av dem? # mi_to
3 # Hvorfor er Ahmadiyya et godt eksempel på en minoritet i minoriteten? # Mange muslimer anerkjenner dem ikke # De er en kristen gruppe som lever blant muslimer|De er den største av alle retninger i islam i dag|De finnes bare i Norge og har ingen kontakt med andre # De regner seg selv som muslimer, men er forfulgt i flere land.
3 # Når blir sosial kontroll negativ? # Når den begrenser andres frihet med press # Når foreldre setter grenser for hvor sent små barn er ute|Når et trossamfunn ber medlemmene betale medlemsavgift|Når naboer følger med på hvem som hilser og ikke # All oppdragelse innebærer noe kontroll. Det avgjørende er om noen systematisk blir hindret i å ta egne valg.
34 # Hvorfor kan *både* flertall og minoritet ha interesse av å overdrive forskjeller? # Klare grenser kan styrke fellesskapet innad # Forskjeller er alltid medfødte|Loven krever at grupper er ulike|Det finnes ingen likheter å vise til # Grensedragning skaper et «vi». Prisen er at de som er midt imellom, får det vanskelig.
4 # En kommune gir skolefri på eid for muslimske elever som søker. En politiker kaller det særbehandling. Hva er det beste motargumentet? # Kristne høytider er alt fridager for alle # Muslimer har kortere skoleår enn andre|Skolefri er noe hver lærer kan bestemme alene|Skolen har ikke lov til å si nei # Kalenderen følger flertallets høytider. Å la andre søke fri kan sees som likeverd mer enn fordel.
4 # Hva er en viktig grunn til at trossamfunn vil ha undervisning på morsmålet? # Språket bærer bønner og familiehistorie # Barna skal helst ikke lære norsk før de er voksne|Norsk er ikke tillatt i gudstjenester i små trossamfunn|Staten gir mer støtte til undervisning på andre språk # Samtidig går mange over til norsk, fordi de unge forstår det best og miljøet har folk fra mange land.
4 # Hva er forskjellen på fornorskingen av kvenene og en integreringspolitikk? # Fornorskingen krevde at språk og kultur skulle bort # Fornorskingen gjaldt bare religion|Integrering er forbudt ved lov|Kvenene ba selv om å bli fornorsket # Fornorskingen var assimilering. Integrering skal gi plass til flere identiteter samtidig.
4 # Hva er mest problematisk ved å be en muslimsk elev forklare hva «dere mener om terror»? # Eleven gjøres ansvarlig for andres handlinger # Eleven er for ung til å ha meninger om så store spørsmål|Spørsmål om religion er alltid uhøflige i klasserommet|Terror er et tema som ikke hører hjemme i skolen # Flertallet blir sjelden bedt om å svare for andre i samme gruppe. Kravet forutsetter en kobling som ikke finnes.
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
    { t: "**Antisemittisme** er hat mot jøder. Gamle motiver går igjen: den hemmelige makten, grådigheten, skylden for Jesu død. Nazistene drev **avhumanisering**: De omtalte jøder som skadedyr, og det endte i folkemord. I dag dukker motivene opp i **konspirasjonsteorier** og når jøder får skylden for det staten Israel gjør." },
    { t: "**Muslimfiendtlighet** er negative fordommer mot, frykt for eller hets av muslimer *fordi* de er muslimer. Religionskritikk er noe annet: Å si at man er uenig i en lære, er lovlig og viktig. Skillet går mellom **ideer** og **mennesker**." },
    { t: "Tallene er fra HL-senterets undersøkelser og viser andelen i befolkningen med *utpregede fordommer*. Fordommer mot muslimer er mest utbredt, men har gått litt ned siden 2017. Fordommer mot jøder økte fra 9,3 prosent i 2022 til 11,5 prosent i 2024, etter at krigen i Gaza begynte. **Samehets** og fordommer mot rom og romani er også dokumentert.", f: FIG.ra_hl() },
    { t: "**Diskriminering** er å behandle noen dårligere uten saklig grunn. Den er **direkte** når noen nektes leie på grunn av tro, og **indirekte** når en nøytral regel rammer noen hardere. I en undersøkelse fra 2012 sendte Midtbøen og Rogstad rundt 1800 jobbsøknader. Et utenlandsk navn ga omtrent 25 prosent lavere sjanse for intervju. Når flere former virker sammen, for eksempel kjønn og tro, kalles det **interseksjonalitet**.", f: FIG.ra_annonse() },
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
1 # Hva er diskriminering? # Å behandle noen dårligere uten saklig grunn # Å være uenig med noen i et viktig spørsmål|Å velge vennene sine selv og si nei til andre|Å stille krav om utdanning i en stillingsannonse # Å bli valgt bort fordi man mangler utdanningen, er saklig. Å bli valgt bort på grunn av navnet, er det ikke.
1 # Hva er et eksempel på hverdagsrasisme? # Å stadig bli spurt hvor man egentlig kommer fra # Å bli hørt i en diskusjon|Å få høyere lønn enn sjefen|Å ha et uvanlig navn # Spørsmålet er kanskje vennlig ment, men gjentatt ofte sier det: Du hører ikke hjemme her.
1 # Hva mener vi med at det ikke finnes biologiske menneskeraser? # Variasjonen i gener følger ikke slike grupper # Alle mennesker ser i bunn og grunn helt like ut|Hudfarge er bare noe vi tror at vi ser hos andre|Forskere har ennå ikke undersøkt spørsmålet grundig # Forskjellen mellom to personer i samme gruppe er ofte større enn forskjellen mellom gruppene.
2 # Les annonsen. Hva er dette? # Ulovlig diskriminering # Et lovlig ønske om gode naboer|Religionskritikk|Positiv særbehandling # Å velge leietakere etter etnisitet er forbudt etter likestillings- og diskrimineringsloven. # Hva blir leietakeren vurdert etter? # ra_annonse
2 # Se på diagrammet fra HL-senteret. Hva stemmer? # Fordommer mot jøder økte fra 2017 til 2024 # Fordommer mot jøder er mest utbredt|Fordommer mot muslimer ble doblet fra 2017 til 2024|Begge deler er nesten borte i 2024 # Fra 8,3 til 11,5 prosent. Fordommer mot muslimer er mest utbredt, men gikk ned fra 34,1 til 31,3 prosent. # Følg hver linje fra venstre til høyre. # ra_hl
2 # Forskere sendte like gode jobbsøknader med norske og utenlandske navn. Hva viste studien fra 2012? # Utenlandsk navn ga lavere sjanse for intervju # Navnet hadde ingen betydning for hvem som fikk svar|Alle søkerne med utenlandske navn ble avvist med en gang|Norske navn ga lavere sjanse i nesten alle yrkene # Fordi alt annet var likt, viser forskjellen at navnet hadde betydning.
2 # Hva er strukturell rasisme? # At systemer og vaner gir noen dårligere muligheter # At en person roper et skjellsord på gata|At noen har planlagt å skade en gruppe|At to grupper bor i hvert sitt land # Ingen enkeltperson trenger å ville det. Derfor er det viktig å se på tall og ordninger, ikke bare hensikter.
3 # En arbeidsgiver forbyr alle hodeplagg. Hvorfor kan det være indirekte diskriminering? # Den rammer noen troende hardere enn andre # Den gjelder bare muslimer og nevner dem ved navn|Den er skrevet på et språk ikke alle ansatte forstår|Regler om klær på jobben er alltid ulovlige i Norge # Da må arbeidsgiveren ha en god grunn, for eksempel sikkerhet, og regelen må ikke gå lenger enn nødvendig.
3 # Hvilken setning er religionskritikk, ikke muslimfiendtlighet? # Jeg er uenig i det Koranen sier om arv. # Muslimer er farlige folk.|Vi må holde muslimer ute av nabolaget.|Alle muslimer lyver om hva de mener. # Å være uenig i en regel om arv retter seg mot en lære. De andre setningene retter seg mot mennesker som gruppe.
3 # Hva er et klassisk antisemittisk motiv? # At jøder i hemmelighet styrer økonomien # At jøder har egne matregler|At jøder feirer sabbat|At det finnes flere jødiske retninger # Motivet spres i konspirasjonsteorier. Et kjent eksempel er *Sions vises protokoller*, en forfalskning fra begynnelsen av 1900-tallet.
3 # Hvorfor er avhumaniserende språk farlig? # Det gjør det lettere å godta vold # Det er upresist og vanskelig å oversette|Det er vanlig bare i medisinske fagtekster|Det gjør debatten kortere enn den burde være # Når mennesker kalles skadedyr eller sykdom, svekkes sperren mot å skade dem. Slikt språk har gått foran flere folkemord.
34 # Hva er interseksjonalitet? # At flere former for diskriminering virker sammen # At to religioner smelter sammen til en ny|At to lover motsier hverandre i samme sak|At alle grupper blir behandlet helt likt # En kvinne med hijab kan møte fordommer som verken en muslimsk mann eller en kvinne uten hijab møter.
4 # HL-senteret skiller mellom fordommer, motvilje og sosial avstand. Hvilket utsagn viser *sosial avstand*? # «Jeg ville mislike å få dem som naboer.» # «De er griske av natur.» ~ Det er en fordom.|«Jeg føler ubehag når jeg ser dem.» ~ Det er motvilje.|«De feirer ikke jul.» # Fordommer gjelder det vi tror, motvilje det vi føler, og sosial avstand hvem vi vil omgås.
4 # Noen sier: «Jeg er ikke rasist, for jeg kritiserer kultur, ikke rase.» Når blir dette likevel rasistisk? # Når kulturen framstilles som medfødt # Når kritikken gjelder ens egen kultur og ikke andres|Når kritikken er skrevet ned og ikke bare sagt høyt|Når kritikken bygger på forskning og gode eksempler # Forskere snakker om kulturrasisme: Kultur overtar rollen som «rase» hadde.
4 # Hvorfor er terskelen for å straffe hatefulle ytringer høy i Norge? # Også støtende meninger har vern # Hatefulle ytringer gjør ikke skade på dem som hører dem|Loven gjelder bare aviser og andre redigerte medier|Domstolene har ikke lov til å bruke noe fra nettet som bevis # Høyesterett skiller mellom ytringer om et tema og kvalifisert krenkende ytringer mot mennesker.
4 # I en undersøkelse fra HL-senteret i 2022 mente 84 prosent av jødene at jøder og muslimer har noen felles erfaringer som minoriteter. Hva kan det brukes til å vise? # At grupper i Norge kan se felles interesser # At jøder og muslimer egentlig har den samme religionen|At det ikke finnes antisemittisme blant muslimer i Norge|At undersøkelsen må være feil, siden det er krig i Midtøsten # Blant muslimene svarte 61 prosent det samme. Funnet kan ikke brukes til å si at alt er godt, men det nyanserer et vanlig bilde.
45 # En klubb har ingen med minoritetsbakgrunn i styret og sier: «Vi velger bare de beste.» Hva bør undersøkes? # Om rekruttering og krav slår skjevt ut # Om klubben kan nekte å svare|Om minoriteter er mindre interessert av natur|Om styret bør avskaffes # Skjevheter kan oppstå uten vond vilje, for eksempel når nye medlemmer hentes fra samme nettverk.
5 # Hva er den sterkeste begrunnelsen for menneskeverdets *likhet* på tvers av livssyn? # Verdien hører til det å være menneske, ikke til egenskaper # Alle mennesker er like dyktige|Alle religioner sier nøyaktig det samme|Flertallet har stemt for det # Verdien kan begrunnes med Guds bilde, fornuft, sårbarhet eller gjensidighet. Den gjelder uansett hva personen kan eller gjør.
5 # En medelev deler en konspirasjonsteori om jøder «som en spøk». Hvilket svar er faglig best begrunnet? # Vise hvor motivet kommer fra, og hva det har ført til # Si ingenting, siden humor aldri kan gjøre skade på noen|Svare med en like grov spøk om en helt annen gruppe|Si at det bare er jøder som har lov til å reagere # Historien viser hvordan slike motiver har gjort hat vanlig. Å si fra om det trenger ikke å være et angrep på personen.`,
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
    { t: "En **stereotypi** er et forenklet bilde av en gruppe, positivt eller negativt. En **fordom** er en vurdering vi har på forhånd, uten godt grunnlag. **Diskriminering** er handlingen. Også «snille» stereotypier, som at buddhister alltid er rolige, låser folk fast. Små stikk som gjerne ikke er vondt ment, kalles **mikroaggresjoner**.", f: FIG.fo_trapp() },
    { t: "Tre mekanismer holder bildene i live. **Bekreftelsesfellen:** Vi husker det som passer med det vi tror. **Inngruppeeffekten:** «Vi» virker varierte, «de» virker like. **Syndebukk:** Når noe går galt, er det lettvint å gi en gruppe skylden.", f: FIG.fo_hjul() },
    { t: "Sosiologen Erving Goffman brukte ordet **stigma** om et kjennetegn som gjør at en person blir vurdert som mindre verdt. Litteraturviteren Edward Said viste i boka *Orientalism* (1978) hvordan Europa skapte et bilde av «Østen» som mystisk og tilbakeliggende. **Eksotisering** kan være beundrende og likevel skjev." },
    { t: "**Mediene** formidler det meste vi vet om folk vi ikke møter. Hvilke ord som velges, og hvilke opplysninger som tas med, former bildet. Spør: Ville religionen vært nevnt hvis personen tilhørte flertallet?", f: FIG.fo_overskrift() },
    { t: "Fordommer finnes også **mellom og innenfor** religioner og livssyn: mot ateister, mot konservative kristne, mot andre retninger i egen tradisjon. Den som selv er utsatt, kan ha fordommer mot andre." },
    { t: "**Hva hjelper?** **Kontakthypotesen** til psykologen Gordon Allport (1954) sier at kontakt demper fordommer når partene er *likestilte*, har *felles mål*, *samarbeider* og får *støtte* fra ledere. Kontakt uten dette kan gjøre vondt verre. Kunnskap hjelper mest når den viser mangfold, ikke bare fakta om høytider.", f: spalter([["Likestilling", "bla", ["ingen er gjest hos den andre"]], ["Felles mål", "gronn", ["noe begge vil oppnå"]], ["Samarbeid", "oransje", ["man trenger hverandre"]], ["Støtte", "lilla", ["ledere går foran"]]]) }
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
  Q: `1 # Hva er en stereotypi? # Et forenklet bilde av en gruppe # En nøyaktig beskrivelse av en gruppe|En lov som gjelder for grupper|En regel som gruppen har laget selv # Den kan være positiv eller negativ, men den overser variasjonen.
1 # Hva er forskjellen på fordom og diskriminering? # Fordommen er en holdning, diskriminering en handling # Fordommen er lovlig bare for voksne|Diskriminering er en tanke man holder for seg selv|Det er to ord for nøyaktig det samme # Man kan ha en fordom uten å handle etter den.
1 # Hvilken setning er en stereotypi? # Buddhister er alltid rolige. # Noen buddhister er vegetarianere.|Naboen min er buddhist.|Vesak feires av mange buddhister. # Ordet «alltid» avslører det. Også positive stereotypier låser folk fast.
1 # Hva kalles den som får skylden for noe andre har gjort? # Syndebukk # Konvertitt|Dissenter|Avatar # Uttrykket kommer fra et ritual i Tredje Mosebok, der en bukk symbolsk bar folkets synder ut i ørkenen.
2 # Se på de to overskriftene. Hva gjør overskrift A? # Kobler religion til kriminalitet uten grunn # Gir leseren den opplysningen som forklarer motivet|Verner den mistenkte mot å bli gjenkjent av naboene|Retter en feilaktig opplysning i overskrift B # Religionen forklarer ikke innbruddet. Gjentas dette ofte, former det bildet av en hel gruppe. # Hva er forskjellen på de to? # fo_overskrift
2 # Hva er bekreftelsesfellen? # Vi ser og husker best det som passer med det vi tror fra før # Vi stoler mest på dem som er enige med oss i alt|Vi endrer mening hver gang vi hører noe nytt|Vi husker best det som motsier det vi har lært # Derfor kan en fordom overleve selv om vi møter mange unntak.
2 # «Vi er så forskjellige, men de er helt like.» Hva er dette et eksempel på? # Inngruppeeffekten # Kontakthypotesen|Metodisk agnostisisme|Synkretisme # Vi kjenner variasjonen i vår egen gruppe og ser andre på avstand.
2 # Hvorfor er sikher blitt utsatt for hets rettet mot muslimer? # Turbanen blir forvekslet med islam # Sikher regner seg som muslimer|Sikhismen er en gren av islam|De bor alltid i de samme områdene # Eksemplet viser hvor lite fordommer bygger på kunnskap. Hets er like galt når den «treffer rett» gruppe.
3 # Hva mente Edward Said med orientalisme? # At Vesten skapte et bilde av Østen som fremmed, mystisk og underlegent # At folk i Østen er mer åndelige av natur enn folk i Vesten|At østlige religioner er eldre og derfor riktigere|At europeere bør slutte å lese tekster fra Asia # Bildet sa mer om Europas behov for å føle seg overlegent enn om menneskene det skulle beskrive.
3 # Hvordan kan beundring av «den spirituelle østen» være problematisk? # Den gjør folk til et eksotisk bilde # Den fører til at flere blir buddhister|Beundring er alltid falsk|Østlige religioner tåler ikke å bli omtalt # Eksotisering overser hverdag, politikk og uenighet. Mennesker blir til kulisser.
3 # Hvilke vilkår må etter Allport være til stede for at kontakt skal dempe fordommer? # Likestilling, felles mål, samarbeid og støtte # Konkurranse, avstand, premier og straff|Lik alder, lik lønn, lik tro og likt språk|Mange møter, lange møter, faste møter og store møter # Å være i samme rom er ikke nok. Møter preget av rivalisering kan øke fordommene.
3 # Hva er et stigma, slik Goffman bruker ordet? # Et kjennetegn som gjør at noen blir nedvurdert # Et hellig merke bare helgener har|En rolle man velger for å få oppmerksomhet|En regel for hvem som får være med # Kjennetegnet kan være synlig eller skjult, for eksempel tro, sykdom eller bakgrunn.
34 # En skole feirer mangfold med mat og musikk fra «andre kulturer». Hvilken kritikk er mest relevant? # Makt og rettigheter blir ikke nevnt # Mat og musikk har ingenting med kultur og tilhørighet å gjøre|Elevene bør bare lære om kulturen til flertallet i landet|Slike dager gjør at elevene blir for opptatt av religion # Slike dager kan være fine, men sier lite om hverdag, uenighet og urett.
4 # En film viser alle jødiske figurer som rike advokater. Regissøren sier det er en kompliment. Hva er det beste svaret? # Bildet gjentar en gammel antisemittisk forestilling # Komplimenter kan aldri være stereotypier|Advokater er en utsatt gruppe|Film har ingen virkning på noen # Forestillingen om jøder, penger og makt har vært brukt til å rettferdiggjøre forfølgelse.
4 # Hvorfor er det ikke nok å svare på fordommer med fakta alene? # Fordommer handler også om følelser, vaner og hvem man vil høre til hos # Fakta om religioner er for usikre til å brukes i en samtale|Fordommer forsvinner av seg selv når folk blir voksne|Folk med fordommer har som regel mer kunnskap enn andre # Fakta virker best sammen med møter, fortellinger og folk man stoler på.
4 # Hva er mest treffende om fordommer mot konservative kristne på en liberal skole? # De kan stenge ute, slik andre fordommer kan # De er uproblematiske, siden kristne er i flertall i landet|De er religionskritikk og derfor alltid saklig begrunnet|Kristne kan ikke utsettes for fordommer i et kristent land # Hvem som er flertall, avhenger av miljøet. Kritikk av meninger er lov, men å stemple folk er noe annet.
4 # En nettavis publiserer mange korrekte saker om kriminalitet, men bare når gjerningspersonen er innvandrer. Hva er problemet? # Utvalget gir et skjevt bilde selv om hver sak er sann # Sakene er sikkert oppdiktet|Aviser har ikke lov til å skrive om kriminalitet|Det er ikke noe problem når hver sak er sann # Vinkling skjer også gjennom det som velges bort.
45 # Hva er forskjellen på en faglig generalisering og en stereotypi? # Generaliseringen bygger på undersøkelser # Generaliseringen er positiv, mens stereotypien er negativ|Generaliseringen gjelder alle i gruppen uten unntak|Stereotypien er formulert av forskere og kan prøves # «De fleste muslimer i Norge er sunni» er en faglig generalisering. «Muslimer er strenge» er en stereotypi.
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
FIG.en_grunner = () => spalter([["Innenfra", "bla", ["reformatorer", "nye tolkninger", "vekkelser"]], ["Utenfra", "oransje", ["migrasjon", "politikk og lover", "vitenskap og teknologi"]]]);
FIG.en_ordfork = () => F.tidslinje([[1938, "Kvinner kan bli prester, men menigheten kan si nei"], [1956, "Menigheten kan ikke lenger si nei"], [1961, "Ingrid Bjerkås ordineres"], [1993, "Rosemarie Köhn blir biskop"]]);
rel({
  id: "re-endring", navn: "Religion i endring", ikon: "🌊", om: "Reformer, vekkelser, nye bevegelser og hva som får en gammel tradisjon til å forandre seg.",
  forklar: () => [
    { t: "«Slik har det alltid vært.» Setningen er nesten aldri riktig om religion. Kirken i Norge var katolsk i fem hundre år, så luthersk. Jødedommen skiftet form da tempelet falt. Religioner overlever ofte *fordi* de endrer seg.", f: F.tidslinje([[1024, "Kristenretten på Moster"], [1537, "Reformasjonen i Norge"], [1796, "Hauge begynner å forkynne"], [1845, "Dissenterloven"], [2012, "Statskirken avvikles i Grunnloven"]]) },
    { t: "Endring kan komme **innenfra**, når noen vil tilbake til kilden eller fram til noe nytt. Den kan komme **utenfra**, gjennom **misjon**, migrasjon, krig, vitenskap eller lover. Som regel virker begge samtidig.", f: FIG.en_grunner() },
    { t: "**Reform** vil forbedre en tradisjon, **vekkelse** vil gi den ny glød, og **skisma** er at den deler seg. **Tradisjonalisme** vil bevare. Mange fornyere sier at de vender tilbake til det opprinnelige, slik både Luther og Hauge gjorde. Ofte har lederen **karisma**, en personlig autoritet som bygger på at andre tror på ham eller henne.", f: spalter([["Reform", "bla", ["forbedre"]], ["Vekkelse", "oransje", ["gi ny glød"]], ["Skisma", "rod", ["dele seg"]], ["Tradisjonalisme", "gronn", ["bevare"]]], { pause: .3 }) },
    { t: "**Eksempel, kjønn og embete:** I Den norske kirke åpnet loven for kvinner i 1938, men menigheten kunne si nei helt til 1956. Den første ble **ordinert**, altså innviet til prest, i 1961. I 1935 ble Regina Jonas i Tyskland den første kvinnelige rabbineren. I 2005 ledet Amina Wadud fredagsbønn for kvinner og menn i New York. Det var motstand hver gang, og også noen kvinner var imot.", f: FIG.en_ordfork() },
    { t: "**Eksempel, seksualitet og samliv:** Noen trossamfunn vier likekjønnede par, andre avviser det, og mange er delt. Tilhengere viser til kjærlighetsbudet og nye kunnskaper. Motstandere viser til skapelsen og tradisjonen. I 2023 forbød Stortinget konverteringsterapi.", f: spalter([["Argumenter for å vie", "gronn", ["kjærlighetsbudet", "likeverd og ny kunnskap"]], ["Argumenter mot", "oransje", ["skapelsen", "tradisjon og tekst"]]], { pause: .3 }) },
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
2 # Hvilket argument brukes ofte *for* likekjønnet vigsel i kirken? # Kjærlighetsbudet står over enkeltvers # Kirken må alltid følge det flertallet i folket mener|Bibelen er ikke lenger i bruk i kirken|Staten krever det av alle trossamfunn # Trossamfunn kan ikke tvinges til det i Norge. Den norske kirke har åpnet for det, mens for eksempel Den katolske kirke ikke har det.
2 # Hvilket argument brukes ofte *mot*? # At ekteskapet er innstiftet mellom mann og kvinne # At kirkelige vigsler er blitt altfor dyre for folk flest|At kjærlighet ikke er viktig i kristendommen|At kirken aldri har viet noen # Argumentet bygger på skapelsesteologi og tradisjon. Uenigheten går på tvers av kirkesamfunn.
2 # Hva kjennetegner nyåndelighet? # Den enkelte setter sammen sin egen tro # Alle følger den samme felles trosbekjennelsen|Den ledes av paven|Den bygger bare på vitenskapelige forsøk # Mange kaller seg åndelige, men ikke religiøse.
3 # Hvorfor sier mange fornyere at de går *tilbake* til det opprinnelige? # Det gir endringen autoritet # Det gamle er alltid lett å gjenskape nøyaktig|De vil unngå å bli forstått av andre|De kjenner ikke historien sin # Luther viste til Bibelen, Hauge til Luther. Slik kan noe nytt framstå som det egentlige.
3 # Hva mener vi med at religion blir *privatisert*? # Den blir et personlig valg # Den blir solgt til private firmaer|Den blir forbudt å utøve i hjemmet|Den blir styrt av staten # Før var tro og tilhørighet noe samfunnet tok for gitt.
3 # Hva er *glokalisering*? # Globale tradisjoner får lokal form # Lokale religioner forbys av verdensorganisasjoner|Religioner blir helt like i alle land de kommer til|Religioner slutter å ha hellige steder # En messe i Lagos og en i Lofoten har samme oppbygning, men ulik musikk, varighet og stil.
3 # Hva var nytt med Hans Nielsen Hauge? # En lekmann forkynte uten å være prest # Han innførte katolsk messe i norske bygder igjen|Han krevde at bare biskoper skulle forkynne|Han ville erstatte Bibelen med egne bøker # Konventikkelplakaten forbød slike møter uten presten til stede, og Hauge satt fengslet i flere år.
34 # Se på tidslinjen om kvinner i kirken. Hva viser den best? # Lov og praksis endrer seg ikke samtidig # Kvinner fikk full adgang på én gang i 1938|Endringen gikk uten motstand|Den første biskopen kom før den første presten # Loven åpnet i 1938, men den første ordinasjonen kom først i 1961. # Regn ut hvor lang tid det gikk mellom hendelsene. # en_ordfork
4 # Hva er den beste innvendingen mot at «religioner blir stadig mer liberale»? # Strengere retninger kan også være nye # Ingen religioner har endret seg de siste to tusen årene|Liberale religioner er egentlig ikke religioner|Bare kristendommen har liberale retninger # Fundamentalisme oppsto som en reaksjon på det moderne. Endring går i flere retninger samtidig.
4 # Et trossamfunn begynner å strømme gudstjenester. Hvilken endring kan det føre til på sikt? # Tilhørighet blir mindre knyttet til stedet # Læren blir lik i alle trossamfunn|Behovet for ledere forsvinner helt|Medlemmene mister retten til å møte opp # Folk kan følge en menighet i et annet land. Samtidig savner mange det fysiske fellesskapet.
4 # Hvorfor kan migrasjon gjøre en religion både mer konservativ og mer nyskapende? # Noen verner om det gamle, andre må finne nye løsninger # De som flytter, slutter som regel å tro|Trossamfunn må være godkjent i hjemlandet først|Nye land krever at læren blir skrevet om # I diaspora blir tradisjonen et valg som må begrunnes, også overfor egne barn.
4 # Hva var viktigste konsekvens av at Den norske kirke ble eget rettssubjekt i 2017? # Kirken ble selv arbeidsgiver for prestene # Kirken mistet alle medlemmene og måtte begynne på nytt|Staten begynte å utnevne alle prester|Alle kirkebygg ble solgt til kommunen # Prestene var før ansatt i staten. Staten gir fortsatt tilskudd.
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
    { t: "I 2021 var 64,9 prosent av befolkningen medlem av Den norske kirke. I 2025 var det 60,9 prosent (SSB). Er religionen på vei bort? Svaret avhenger av hva du måler: medlemskap, tro, praksis eller makt.", f: F.soyler([["2021", 64.9], ["2025", 60.9]], { enhet: "prosent", over: true, b: 380 }) },
    { t: "**Sekularisering** er at religion får mindre betydning. Det kan skje på tre nivåer, og de følger ikke alltid hverandre. Skill mellom **sekulær** (uten religiøs forankring), **sekularisering** (en prosess) og **sekularisme** (et politisk syn på at religion og stat skal holdes atskilt).", f: FIG.se_nivaa() },
    { t: "Sosiologen Max Weber skrev om verdens **avfortrylling**: Moderne mennesker forklarer sykdom, vær og ulykker med vitenskap og ikke med ånder. Skole, rett og helse ble egne områder uten kirkelig styring (**differensiering**). Lenge trodde mange forskere at **modernisering** *måtte* føre til at religionen døde ut." },
    { t: "Så kom **kritikken**. José Casanova viste i 1994 at religion var tilbake i offentligheten mange steder. Peter Berger, som selv hadde forsvart teorien, skrev i 1999 at den stort sett var feil. Globalt vokser islam, mens kristendommen vokser i Afrika og går tilbake i Europa.", f: FIG.se_verden() },
    { t: "I **Norge** er tallene tydelige på noen områder og ikke på andre. Færre er sikre på at Gud finnes, og flere svarer at de ikke tror på Gud (ISSP/SSB). Samtidig endret andelen som går på religiøse møter seg lite fra 1994 til 2016.", f: FIG.se_tro() },
    { t: "Grace Davie beskrev britene med uttrykket **believing without belonging**, å tro uten å høre til. I Norden er det gjerne omvendt: Mange *hører til* uten å tro så mye. De bruker kirken ved dåp, konfirmasjon, jul og begravelse. Slik blir den en **kulturell** tilhørighet, og noen kaller seg **kulturkristne**.", f: F.bilde("begravelse", { utforsk: true, maks: 380 }) },
    { t: "Charles Taylor spør i *A Secular Age* (2007) hvordan vi gikk fra et samfunn der det nesten var umulig *ikke* å tro på Gud, til et **pluralistisk samfunn** der tro er ett valg blant flere. For ham er det selve vilkårene for å tro som er endret." },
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
1 # Hva er sekularisme? # Et syn om at stat og religion skal skilles # En prosess der stadig færre går i kirken ~ Det er sekularisering.|En tro på at det ikke finnes noen gud ~ Det er ateisme.|En lære om at alle religioner er like gode veier # Også troende kan være sekularister, for eksempel fordi de vil verne trosfriheten.
1 # Hva viser tallene for Den norske kirke fra 2021 til 2025? # Andelen medlemmer har gått ned # Andelen medlemmer er uendret fra år til år|Andelen har gått litt opp de siste årene|Under halvparten av befolkningen er medlem # Fra 64,9 til 60,9 prosent (SSB). Flertallet er fortsatt medlem. Tall fra før 2021 kan ikke sammenlignes direkte, for da ble også udøpte barn av medlemmer regnet med.
1 # Hva betyr *avfortrylling* hos Max Weber? # At verden forklares uten magi og ånder # At folk slutter å se på tryllekunstnere|At religion blir mer mystisk|At eventyr blir forbudt # Vi venter forklaringer fra legen, ikke fra trollmannen.
2 # Se på diagrammet om tro på Gud. Hva har skjedd siden 1991? # Flere avviser og færre er sikre # Alle har sluttet å tro|Flere er sikre på at Gud finnes|Andelene er de samme # Andelen som ikke tror, økte fra 10 til 26 prosent. Andelen som vet at Gud finnes, sank fra 20 til 13. # Følg de to linjene hver for seg. # se_tro
2 # Hvilket tall måler *praksis*, ikke tro eller medlemskap? # Hvor mange som går på gudstjeneste # Hvor mange som er registrert i kirken|Hvor mange som sier at de tror på Gud|Hvor mange som er stemmeberettiget ved kirkevalg # De tre dimensjonene kan utvikle seg ulikt.
2 # Hva kjennetegner en «kulturkristen»? # Verdsetter tradisjonene uten å tro så mye # Går til gudstjeneste hver søndag, men ber sjelden|Arbeider med kultur i en kirke eller et kloster|Tror sterkt på Gud, men er ikke medlem av noen kirke # Mange i Norden ønsker kirkelig begravelse og julegudstjeneste uten å kalle seg troende.
2 # Hvilken del av verden trekkes særlig fram som sekularisert? # Vest- og Nord-Europa # Afrika sør for Sahara|Sør-Asia|Latin-Amerika # Også Japan, Kina og Tsjekkia har mange uten religiøs tilhørighet, men av svært ulike historiske grunner.
3 # Hva var den klassiske sekulariseringsteorien? # At modernisering gjør religion stadig mindre viktig i samfunnet # At religion vokser når folk får høyere utdanning|At bare fattige land kan bli sekulære samfunn|At staten må styre kirken for at den skal overleve # Teorien passet godt på deler av Europa, men dårligere på USA og store deler av verden ellers.
3 # Hva mente Peter Berger på slutten av 1990-årene? # At teorien han hadde støttet, var feil # At religion var i ferd med å dø ut over hele verden|At Europa var blitt verdens mest religiøse verdensdel|At teorien bare gjaldt for islam og ikke for kristendommen # Han pekte på vekkelser over hele verden og kalte Europa et unntak.
3 # Hva innebærer *believing without belonging*? # Å tro uten å være aktiv i et trossamfunn # Å være medlem uten å tro|Å verken tro eller være medlem|Å tilhøre to trossamfunn # Grace Davie brukte uttrykket om Storbritannia i 1994.
3 # Hva er differensiering? # At samfunnsområder løsriver seg fra kirken # At religioner blir helt like|At folk får ulike navn|At kirken overtar skolen # Skolen, sykehusene og domstolene styres etter egne regler og ikke av kirken.
34 # Globalt var 75,8 prosent tilknyttet en religion i 2020 (Pew). Andelen uten tilknytning økte fra 2010. Hva kan du slutte? # Utviklingen varierer mellom områder # Verden vil være uten religion om få tiår|Religionen forsvinner raskest i Afrika sør for Sahara|Ingen land er blitt mer sekulære siden 2010 # Skifter fra kristendom til ingen tilhørighet er en viktig årsak, særlig i Europa og Nord- og Sør-Amerika.
4 # Oppmøtet på religiøse møter i Norge var ganske stabilt 1994–2016, mens troen gikk ned. Hvordan kan det forklares? # Folk deltar av andre grunner enn tro # De som fortsatt tror, går dobbelt så ofte som før|Tallene om tro må være feil, siden de ikke stemmer|Folk svarer at de tror, men går aldri på møter # Høytider, dåp, konfirmasjon og begravelser samler også dem som ikke tror. Nye trossamfunn har dessuten høy aktivitet.
4 # Hvordan skiller Charles Taylor seg fra den som bare teller medlemmer? # Han spør hvordan vilkårene for å tro har endret seg # Han mener at tall alltid lyver|Han vil gjeninnføre statskirken|Han undersøker bare Asia # I år 1500 var tro noe man tok for gitt i Europa. I dag er det et valg som andre velger annerledes.
4 # Hva mente Habermas med det *postsekulære* samfunnet? # Religiøse og sekulære borgere må lytte til hverandre og lære av hverandre # Alle er blitt religiøse igjen etter en kort sekulær periode|Religiøse argumenter bør holdes helt utenfor offentligheten|Samfunnet har fått en ny, felles religion uten gud # Habermas (1929–2026) var selv ikke religiøs. Han ba troende om å oversette argumentene sine til et språk alle kan forstå, og sekulære om å lytte.
4 # Trossamfunn driver sykehjem, rusomsorg og hjelpearbeid. Hva sier det om sekularisering? # Religion kan ha en rolle selv om troen svekkes # Sekularisering er en teori uten støtte i noen tall|Staten har overlatt all velferd til trossamfunnene|De som får hjelp, blir også medlemmer i trossamfunnet # Religionens betydning kan gå ned på ett nivå og holde seg på et annet.
45 # En avis skriver: «Religionen dør i Norge.» Hvilket tall ville svekke påstanden mest? # Medlemstallet i andre trossamfunn øker # Færre blir døpt i Den norske kirke|Færre sier at de tror på Gud|Færre blir konfirmert i kirken # Antallet medlemmer i tros- og livssynssamfunn utenfor Den norske kirke var over 800 000 i 2026 (SSB), men tallet omfatter også livssynshumanister.
5 # Hvilken forklaring på nedgangen er *ikke* støttet av tallene alene? # At folk er blitt dårligere mennesker # At færre barn blir døpt|At eldre medlemmer dør|At noen melder seg ut # «Dårligere mennesker» er en moralsk vurdering. De andre forklaringene kan undersøkes med statistikk.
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
    { t: "Borgerrettslederen Martin Luther King var baptistprest. Hundre år tidligere forsvarte andre prester slaveriet med Bibelen i hånden. Religion kan støtte makten og utfordre den, ofte med de samme tekstene. Spørsmålet er derfor ikke *om* religion påvirker politikk, men *hvordan*, og hvem som bruker den.", f: FIG.po_ring() },
    { t: "Å **legitimere** er å gi noe rett til å gjelde. Konger har styrt «av Guds nåde», og keisere er blitt regnet som guddommelige. Den motsatte bruken er like gammel: Profetene i Det gamle testamentet refset konger som undertrykte de fattige.", f: FIG.po_boon() },
    { t: "**Stat og religion** kan ordnes på mange måter. Modellene er grove, og de fleste land er blandinger. Legg merke til at en statsreligion ikke trenger å bety mindre religionsfrihet, og at en sekulær stat ikke alltid gir mer.", f: FIG.po_modeller() },
    { t: "**Frigjøringsteologi** vokste fram i Latin-Amerika i 1960- og 70-årene. Gustavo Gutiérrez og andre leste Bibelen fra de fattiges side og talte om «strukturell synd». Vatikanet var kritisk til at noen brukte marxistisk analyse. Teologien har inspirert svarte, feministiske og palestinske teologer." },
    { t: "**Fem begreper til** som er nyttige når du drøfter. Tenkning om forholdet mellom Gud, makt og samfunn kalles med et samleord **politisk teologi**.", f: F.tabell([["Begrep", "Forklaring"], ["laïcité", "det franske skillet mellom stat og religion"], ["sivil ulydighet", "åpent og fredelig lovbrudd av samvittighets­grunner"], ["rettferdig krig", "vilkår for når krig kan forsvares, som rettferdig grunn og vern av sivile"], ["sivilreligion", "felles ritualer og symboler som gjør nasjonen nesten hellig"]]) },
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
1 # Hva er et teokrati? # Religiøse ledere har øverste makt # Folket stemmer over alle lover selv|Staten forbyr all organisert religion|Kongen styrer sammen med en valgt regjering # Vatikanstaten styres av paven. Iran kombinerer valg med at en religiøs leder har den øverste makten.
1 # Hvilken religiøs bakgrunn hadde Martin Luther King? # Baptistprest # Katolsk munk|Muslimsk imam|Rabbiner # Han brukte både Bibelen, grunnloven og Gandhis ikke-vold i kampen for borgerrettigheter.
1 # Hvilket prinsipp bygde Gandhi motstanden sin på? # Ikke-vold # Hellig krig|Statsreligion|Lydighet mot kolonimakten # Ahimsa, ikke-vold, er et viktig ideal i flere indiske religioner. Gandhi gjorde det til politisk metode.
2 # Les de to kildene. Hvordan brukes religion? # Den ene utfordrer makten, den andre ikke # Begge bruker religion til å støtte dem som styrer|Begge mener at staten bør være uten religion|Den ene er kristen, mens den andre er muslimsk # Samme tradisjon kan brukes til å rive ned og til å bygge opp en rangordning. # Hvem taler på vegne av hvem? # po_boon
2 # Hvilken modell passer best på Norge i dag? # Samarbeid mellom stat og trossamfunn # Teokrati|Forbud mot religion|Full kirkelig kontroll med skolen # Den norske kirke er eget rettssubjekt, men er nevnt i Grunnloven. Staten støtter alle tros- og livssynssamfunn på lik linje. # Hvem får støtte av staten? # po_modeller
2 # Hva kjennetegner frigjøringsteologien? # Den leser Bibelen med de fattiges øyne # Den vil frigjøre folk fra å lese Bibelen|Den støtter militærregimer|Den oppsto i Norge på 1800-tallet # Gutiérrez' bok *Frigjøringsteologi* fra 1971 ga retningen navn.
2 # Hva er religiøs nasjonalisme? # Å mene at nasjonen hører sammen med én religion # Å reise til hellige steder|Å feire nasjonaldagen|Å mene at alle religioner er like mye verdt # Den finnes i mange land og i mange religioner.
3 # Hva er den franske *laïcité*? # Et skille der staten skal være religiøst nøytral # En katolsk statskirke|En regel om at alle må være ateister|Et samarbeid mellom kirke og skole # Loven om skille kom i 1905. Kritikere mener at praksisen i dag særlig rammer muslimer, mens tilhengere ser den som vern om likhet.
3 # Hvorfor er det for enkelt å kalle konflikten i Nord-Irland en religionskrig? # Den handlet også om nasjon, makt og rettigheter # De som kriget, var stort sett ateister på begge sider|Den varte for kort tid til å kunne kalles en krig|Katolikker og protestanter har den samme religionen # Religion fungerte mye som merkelapp for to grupper. Fredsavtalen fra 1998 handlet om styresett og rettigheter.
3 # Hva kan ligge i at religion er en *merkelapp* i en konflikt? # Den viser hvem som hører til hvilken side # Den forklarer alene hvorfor partene begynte å krige|Den gjør at konflikten blir kortere og mindre blodig|Den er årsaken til at begge sider vil ha jorda # Stridens kjerne kan være jord, makt eller rettigheter, mens religion markerer gruppene.
3 # Hva kreves etter tradisjonen om *rettferdig krig*? # Blant annet rettferdig grunn og at sivile spares # At krigen er velsignet av paven|At krigen er kort og billig|At fienden har en annen religion # Augustin og Thomas Aquinas er kjente navn. Også islamsk tradisjon har regler for krigføring. Pasifister avviser hele tanken.
34 # Hva mente frigjøringsteologene med «strukturell synd»? # At urett kan ligge i samfunnsordninger # At bygninger og ting kan være syndige i seg selv|At den enkelte ikke har noe ansvar for det man gjør|At bare de som er fattige, kan gjøre seg skyldig i synd # Synd er da ikke bare personlige feil, men også ordninger som holder folk nede.
4 # Hvordan kan sivilreligion se ut i et sekulært land? # Faner og minnestunder får et hellig preg # Alle innbyggerne må gå i den samme kirken på søndager|Staten overtar ansvaret for å ansette alle prester|Religiøse symboler fjernes fra alle offentlige bygg # Robert Bellah brukte begrepet om USA i 1967. Man kan drøfte om 17. mai har lignende trekk.
4 # Et parti vil at loven bare skal bygge på flertallets religion. Hva er det sterkeste demokratiske motargumentet? # Loven skal også beskytte mindretallet # Flertallet har alltid feil|Religion er uten verdi|Lover trenger ingen begrunnelse # Demokrati er mer enn flertallsmakt. Rettigheter setter grenser for hva flertallet kan bestemme.
4 # Hvordan kan man best undersøke om religion var årsak til en konflikt? # Spørre hva partene ville oppnå, og sammenligne med lignende konflikter # Telle hvor mange ganger partene bruker ordet Gud|Spørre den siden som vant, hva konflikten handlet om|Finne ut hvilken av religionene som er den eldste # Se etter interesser, historie og sammenlignbare tilfeller der samme religioner lever fredelig sammen.
4 # Bør en politiker kunne begrunne et forslag med tro? Hvilket svar beskriver Habermas' syn? # Ja, men argumentet må kunne vurderes av alle # Nei, troende bør ikke ta del i politikken i et sekulært land|Ja, og da trengs det ingen andre begrunnelser enn troen|Nei, for tro er alltid ufornuftig og hører til i hjemmet # Kravet gjelder særlig når lover skal vedtas. Kritikere mener at det legger en ekstra byrde på troende.
45 # Desmond Tutu mente at tilgivelse krever at sannheten kommer fram. Hvilken innvending har ofrene noen ganger reist? # At amnesti kan gi for lite rettferdighet # At sannhet er uviktig|At kommisjonen var for streng mot ofrene|At tilgivelse er forbudt i kristendommen # Spenningen mellom forsoning og straff er et kjernepunkt i slike prosesser, også i debatten om fornorskingen i Norge.
5 # «Religion er en privatsak.» Hvilken innvending kan komme fra en troende? # Troen handler også om rettferdighet i samfunnet # Troen har ingen virkning på handlingene mine|Troen er bare en følelse uten innhold|Bare religiøse ledere bør mene noe # Både frigjøringsteologer og mange muslimer og jøder vil si at tro forplikter offentlig. Andre troende ønsker selv et tydelig skille.
5 # Hvilken drøfting av religion og krig er best? # Religion kan forsterke både konflikt og fred # Religion er alltid den egentlige årsaken til at det blir krig|Religion har aldri noe med krig å gjøre, bare med det private|Bare noen bestemte religioner fører til krig, de andre til fred # Et godt svar forklarer *når* og *hvordan*, med eksempler fra flere tradisjoner.`,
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

/* ============================== TROSFRIHET ============================== */
FIG.tf_16 = () => kilde("Alle innbyggere i riket har fri religionsutøvelse. … Alle tros- og livssynssamfunn skal understøttes på lik linje.", "Fra en lov", "Grunnloven § 16, utdrag");
FIG.tf_18 = () => kilde("Enhver har rett til tanke-, samvittighets- og religionsfrihet. Denne rett omfatter frihet til å skifte religion eller tro …", "Fra en erklæring", "FNs verdenserklæring om menneskerettigheter, artikkel 18, utdrag", "1948");
FIG.tf_to = () => spalter([["Indre frihet", "gronn", ["å tro, tvile, skifte tro", "kan aldri begrenses"]], ["Ytre frihet", "oransje", ["å utøve, forkynne, bære plagg", "kan begrenses ved lov når det er nødvendig"]]]);
FIG.tf_vekt = () => F.flyt(["Er en rettighet berørt?", "Har inngrepet hjemmel i lov?", "Verner det noe viktig, som andres rettigheter?", "Er det nødvendig, eller finnes noe mildere?"], { farger: ["bla", "lilla", "oransje", "gronn"] });
rel({
  id: "re-trosfrihet", navn: "Tros- og livssynsfrihet", ikon: "🕊️", om: "Retten til å tro, la være og skifte, og hva som skjer når rettigheter kolliderer.",
  forklar: () => [
    { t: "I 1956 fikk jesuittene lov til å komme til Norge. Først i 1964 kom religionsfriheten inn i Grunnloven. I dag står den i § 16. Friheten er altså ung, og mange i verden har den ikke.", f: FIG.tf_16() },
    { t: "**Verdenserklæringen** fra 1948 slår fast retten til å tro, til ikke å tro og til å *skifte* tro. **Positiv religionsfrihet** er retten til å utøve religion. **Negativ religionsfrihet** er retten til å slippe.", f: FIG.tf_18() },
    { t: "Skill mellom **indre** og **ytre** frihet. Det du tror, kan ingen stat bestemme. Det du *gjør* på grunn av troen, kan begrenses, men bare etter strenge vilkår i Den europeiske menneskerettskonvensjonen (EMK artikkel 9).", f: FIG.tf_to() },
    { t: "**Når rettigheter kolliderer**, må de veies. Domstolene spør om inngrepet har hjemmel i lov, verner noe viktig og er *nødvendig* og *forholdsmessig*. Et fullt forbud er sjelden forholdsmessig hvis noe mildere virker.", f: FIG.tf_vekt() },
    { t: "**Saker fra skolen:** I 2007 kom Den europeiske menneskerettsdomstolen (EMD) til at det norske KRL-faget ga for svak mulighet til fritak (Folgerø-saken). I 2011 godtok domstolen krusifikser i italienske klasserom (Lautsi-saken). Stater har et visst **skjønnsrom**." },
    { t: "**Saker fra Norge i dag:** Religiøse plagg på jobb, rituell omskjæring av gutter, slakting og **samvittighetsfritak** for helsepersonell. I 2026 ga en delt Høyesterett (tre mot to) Jehovas vitner medhold i at staten ikke hadde grunnlag for å nekte dem tilskudd og registrering. Saken gjaldt behandlingen av dem som går ut, og spørsmålet om barns rettigheter." },
    { t: "**I verden:** Mange lever med forbud mot **frafall** (å forlate en religion), lover mot **blasfemi** (bespottelse) eller forfølgelse. Blant de utsatte er kristne, muslimer (som uigurer og rohingyaer), jøder, bahá'íer, ahmadiyyaer og ateister. Alle grupper kan være minoritet et sted og majoritet et annet.", f: F.bilde("menneskerett", { utforsk: true }) },
    { t: "**Til muntlig:** Gå gjennom en sak med fire spørsmål: Hvem har hvilken rettighet? Hva står på spill for begge? Hva sier loven? Hvilke løsninger finnes mellom ja og nei?" }
  ],
  B: `1 # trosfrihet # retten til å tro, la være å tro og skifte tro # religionsfrihet|livssynsfrihet|trosfriheten
1 # menneskerettigheter # rettigheter alle har fordi de er mennesker # menneskerettighetene
2 # negativ religionsfrihet # retten til å slippe å delta i religion # =
2 # positiv religionsfrihet # retten til å utøve religion # =
2 # blasfemi # bespottelse av det som er hellig for noen # blasfemien
3 # forholdsmessig # når et inngrep ikke går lenger enn det som trengs # forholdsmessighet
3 # samvittighetsfritak # å slippe en arbeidsoppgave av moralske eller religiøse grunner # samvittighetsfritaket|reservasjon
3 # EMD # Den europeiske menneskerettsdomstolen i Strasbourg # Den europeiske menneskerettsdomstolen
4 # skjønnsmargin # rommet hver stat har til selv å vurdere hva som er nødvendig # skjønnsrom|skjønnsmarginen
4 # frafall # å forlate en religion # frafallet|apostasi`,
  Q: `1 # Hva sier artikkel 18 i Verdenserklæringen? # At man også kan skifte tro # At alle må ha en religion|At staten skal velge religion for borgerne|At bare store religioner er vernet # Retten til å skifte var omstridt da erklæringen ble laget, men kom med. # Les siste setning i kilden. # tf_18
1 # Hva er negativ religionsfrihet? # Retten til å slippe religion # Retten til å snakke stygt om religion|Et forbud mot negative religioner|Retten til å tvinge andre til å la være å tro # «Negativ» betyr her frihet *fra* noe.
1 # Når kom religionsfriheten inn i Grunnloven? # 1964 # 1814 ~ Da ble tvert imot jøder, jesuitter og munkeordener utestengt.|1851|2012 # Den gjaldt i praksis lenge før, men ble først grunnlovfestet da.
1 # Hvilken frihet kan staten aldri begrense? # Friheten til å tro det man vil # Friheten til å bære hva man vil på jobb|Friheten til å bruke høyttalere om natten|Friheten til å bygge hvor man vil # Den indre friheten er absolutt. Utøvelsen kan begrenses når det er nødvendig.
2 # Hva var problemet med KRL-faget i Folgerø-dommen fra 2007? # Fritaksordningen var for dårlig # Faget nevnte ikke kristendommen|Undervisning om religion er ulovlig|Lærerne var ikke døpt # Domstolen godtok at skolen underviser om religion, også mest om kristendom, men foreldre må få reelt fritak fra aktiviteter de opplever som utøvelse av en annen tro.
2 # Hva kom EMD til i Lautsi-saken i 2011? # At Italia kunne ha krusifikser i klasserommene # At alle skoler i Europa må ha krusifiks|At religiøse symboler alltid er tvang|At saken ikke gjaldt menneskerettigheter # Domstolen viste til statens skjønnsrom og kalte krusifikset et passivt symbol. Mange var uenige.
2 # Hva ble opphevet i Norge i 2015? # Blasfemiparagrafen # Religionsfriheten|Forbudet mot katolske munker|Retten til fritak i KRLE # Den siste dommen var fra 1912. Hatefulle ytringer mot mennesker er fortsatt straffbart.
2 # Les utdraget fra Grunnloven § 16. Hva betyr «på lik linje»? # At støtten følger samme prinsipp for alle # At alle samfunn må ha omtrent like mange medlemmer|At alle samfunn må undervise i den samme læren|At Den norske kirke ikke lenger får støtte av staten # Likebehandling gjelder både religiøse og ikke-religiøse samfunn. # Hvem skal understøttes? # tf_16
3 # Når kan staten begrense religiøs praksis? # Når det trengs for å verne andres rettigheter # Når et flertall i befolkningen synes praksisen er ubehagelig|Når religionen har svært få medlemmer i landet|Når praksisen er ukjent for dem som bestemmer # Inngrepet må dessuten stå i lov og ikke gå lenger enn nødvendig.
3 # En sykepleier ønsker å ha hijab på jobb. Hvilken løsning er mest *forholdsmessig* hvis målet er god hygiene? # Å tilby en hijab som vaskes på sykehuset # Å si opp sykepleieren og ansette en uten hodeplagg|Å forby hijab på hele sykehuset, også for besøkende|Å la være å stille noen krav til hygiene for henne # Et mildere tiltak som når målet, går foran et forbud.
3 # Hvorfor er retten til å *forlate* en religion så viktig? # Uten den er medlemskapet ikke frivillig # Fordi trossamfunn har for mange medlemmer|Fordi staten vil ha færre troende|Fordi alle bør prøve flere religioner # I 2007 ga Mellomkirkelig råd og Islamsk Råd Norge ut en felles erklæring om retten til å skifte tro uten press.
3 # Hva er samvittighetsfritak? # Å slippe en oppgave som strider mot ens moral # Å få fri på alle høytidene i sin egen religion|Å slippe straff når man angrer det man har gjort|Å hindre andre i å gjøre noe man selv er imot # I Norge kan for eksempel helsepersonell reservere seg mot å utføre abort, men ikke mot å gi stell og hjelp før og etter inngrepet.
34 # I saken om Jehovas vitner sto to hensyn mot hverandre. Hvilke? # Trossamfunnets frihet og vernet av medlemmer og barn # Kirkens eiendom og kommunens budsjett|Ytringsfrihet og personvern|Religionens alder og størrelse # Staten viste til negativ sosial kontroll. Trossamfunnet viste til religionsfriheten. En delt Høyesterett ga trossamfunnet medhold i 2026.
4 # En skoleklasse besøker en kirke rett før jul. Hvordan ivaretas både positiv og negativ religionsfrihet? # Andre får et likeverdig opplegg # Alle må delta, siden kirkebesøk før jul er norsk tradisjon|Skolen slutter å omtale jul og andre religiøse høytider|De som ikke vil, venter på gangen til de andre er tilbake # Et tilbud som oppleves som straff, er ikke et reelt fritak.
4 # Noen vil forby rituell omskjæring av gutter. Hvilke hensyn står *sterkest* mot hverandre? # Barnets kropp og foreldrenes religionsfrihet # Statens økonomi og legenes lønn|Kjønnsroller og klesmote|Språk og nasjonal identitet # I Norge er inngrepet tillatt og regulert i en egen lov fra 2014. Tilhengere viser til tradisjon, helsekrav og identitet, motstandere til at barnet ikke kan samtykke.
4 # Hvorfor beskytter menneskerettighetene *mennesker* og ikke *religioner*? # Ideer må kunne kritiseres fritt # Religioner har egne domstoler|Religioner er uten verdi|Mennesker er alltid troende # Derfor er det lov å kritisere en lære, men ikke å true eller hetse dem som tror på den.
4 # Hva er forskjellen på en stat som er *nøytral*, og en stat som er *livssynsåpen*? # Den åpne støtter livssynene aktivt og likt # Den nøytrale forbyr all religion i det offentlige rommet|Den åpne har bare én godkjent religion som alle kan følge|Det er to ord for det samme, brukt i ulike land # Et norsk offentlig utvalg brukte i 2013 uttrykket «det livssynsåpne samfunn» om idealet: Religion skal være synlig, men alle skal behandles likt.
45 # En dommer vil bære et religiøst hodeplagg i retten. Hva er det beste argumentet *mot*? # Dommeren må framstå nøytral for begge parter # Dommere har ikke religionsfrihet|Hodeplagg er forbudt i alle yrker|Bare kristne symboler er lov # Motargumentet er at rettferdighet vises i begrunnelsen, og at et mangfoldig dommerkorps kan styrke tilliten.
5 # «Religionsfrihet er retten til ikke å bli krenket.» Hva er feil? # Friheten verner ikke mot kritikk # Friheten gjelder bare dem som er medlem i et trossamfunn|Kritikk av religion er straffbart, men blir sjelden anmeldt|Bare domstolene kan avgjøre om noen er krenket # En rett til å aldri bli støtt ville gjort ytringsfriheten og religionsfriheten umulig å forene.
5 # To grupper vil leie kommunens kulturhus: en menighet og en forening mot religion. Hva følger av likebehandling? # Begge får leie på samme vilkår # Bare menigheten, for den er eldst|Ingen av dem, for livssyn er privat|Den gruppen flertallet liker best # Grunnen til å si nei må være den samme for alle, for eksempel oppfordring til vold.`,
  P: `1 # Religionsfrihet omfatter retten til ikke å tro. # Religionsfrihet gjelder bare for troende.
1 # Man har rett til å skifte religion. # Man må ha lov av foreldrene for å skifte religion som voksen.
2 # Staten kan ikke bestemme hva noen tror. # Staten kan forby en tanke hvis den er farlig.
2 # Religiøs praksis kan begrenses når loven og andres rettigheter krever det. # Religiøs praksis kan aldri begrenses.
3 # Et inngrep i religionsfriheten må være forholdsmessig. # Et inngrep i religionsfriheten er greit når flertallet ønsker det.
3 # Religionskritikk er lovlig i Norge. # Religionskritikk er forbudt i Norge.
4 # Samme gruppe kan være forfulgt i ett land og ha makt i et annet. # Bare én religion blir forfulgt i verden.
5 # Menneskerettigheter kan kollidere og må da veies mot hverandre. # Menneskerettigheter kan aldri komme i konflikt med hverandre.`,
  A: `234 # Koble saken til det den handlet om. # Folgerø-saken (2007) = Fritak i KRL-faget|Lautsi-saken (2011) = Krusifiks i italienske klasserom|Opphevingen i 1956 = Jesuitter får adgang til Norge|Opphevingen i 2015 = Blasfemi er ikke lenger straffbart|Erklæringen i 2007 = Kristne og muslimer sammen om retten til å konvertere`,
  S: [ { g: "1234", sp: "Positiv eller negativ religionsfrihet?", k: ["Positiv", "Negativ"], t: `0 # Å gå til gudstjeneste
0 # Å bygge en moské
0 # Å bære kors om halsen
0 # Å lære barna sine bønner
1 # Å slippe å delta i skolegudstjeneste
1 # Å melde seg ut av et trossamfunn
1 # Å ikke måtte oppgi livssyn til arbeidsgiveren
1 # Å slippe å sverge på en hellig bok i retten` },
    { g: "2345", sp: "Indre frihet (kan ikke begrenses) eller ytre frihet (kan begrenses)?", sp1: "Indre eller ytre frihet?", k: ["Indre frihet", "Ytre frihet"], t: `0 # Å tvile på Gud
0 # Å bytte overbevisning
0 # Å tro på gjenfødsel
0 # Å være ateist
1 # Å spille bønnerop på høyttaler
1 # Å holde prosesjon i hovedgata
1 # Å bære religiøs kniv på flyplassen
1 # Å slakte etter religiøse regler
1 # Å forkynne på torget` } ],
  Y: `345 # Retten til å slippe religion kalles [negativ|positiv|ytre] religionsfrihet. Et inngrep må ha hjemmel i lov og være [forholdsmessig|populært|gratis]. Friheten til å [tro|bygge|forkynne] kan aldri begrenses. # EMK artikkel 9 skiller mellom det indre og det ytre.`,
  R: `345 # Sett spørsmålene i den rekkefølgen en domstol gjerne vurderer dem. # Er religionsfriheten berørt?|Finnes det en lov som åpner for inngrepet?|Verner inngrepet et viktig formål?|Er inngrepet nødvendig og forholdsmessig? # Faller ett av leddene bort, er inngrepet et brudd på konvensjonen.`
});

/* ============================== MEDIER ============================== */
FIG.me_to = () => toKilder(kilde("Bråk om moskébygg: Naboer frykter det verste", "avis", TENKT + "overskrift A"), kilde("Ny moské: Naboer spør om trafikk, imamen inviterer til kaffe", "avis", TENKT + "overskrift B"));
FIG.me_ramme = () => spalter([["Konfliktramme", "rod", ["hvem er mot hvem?"]], ["Menneskeramme", "rosa", ["én persons historie"]], ["Kunnskapsramme", "bla", ["hva betyr dette?"]], ["Eksotisk ramme", "oransje", ["så fremmed og rart!"]]]);
FIG.me_feed = () => F.chat([["Amir", "Jeg så én video om en streng predikant. Nå får jeg bare slike."], ["Ida", "Algoritmen tror du vil ha mer. Den bryr seg ikke om det er typisk."], ["Amir", "Så det er sånn folk tror vi er."]]);
rel({
  id: "re-medier", navn: "Religion i mediene", ikon: "📰", om: "Vinkling, karikaturer, algoritmer og ytringsfrihet: Hvordan framstilles tro og kritikk av tro?",
  forklar: () => [
    { t: "Hvor mange hinduer, jøder eller muslimer kjenner du godt? For mange er svaret *få*. Da er det mediene som lager bildet. De speiler ikke bare religion, de **former** hva vi tenker om den. Hvordan en gruppe blir framstilt, og hvem som får framstille den, kalles **representasjon**.", f: FIG.me_to() },
    { t: "**Innramming** er å velge hva saken *handler om*. Samme hendelse kan fortelles som konflikt, som et menneskes historie eller som kunnskap. Nyheter har dragning mot det uvanlige, konflikten og det synlige. Derfor får hverdagsreligion lite plass.", f: FIG.me_ramme() },
    { t: "**Analyser en mediesak slik:** Hvem får snakke? Hvilke ord og bilder brukes? Er religionen relevant? Hva mangler? Pressens *Vær varsom-plakat* ber om respekt for menneskers egenart, identitet og livssyn, og om ikke å framheve slikt når det er uten betydning for saken.", f: F.bilde("klaer", { utforsk: true, maks: 440 }) },
    { t: "**Karikaturstriden:** I 2005 trykte den danske avisen Jyllands-Posten tolv tegninger under tittelen «Muhammeds ansikt». Året etter ble de gjengitt i Norge, det kom demonstrasjoner i mange land, og ambassader ble satt i brann. I 2015 ble tolv mennesker drept i angrepet på bladet Charlie Hebdo i Paris. Saken rommer flere spørsmål: Hva er *lov*? Hva er *klokt*? Og hva er vold? Det siste er aldri et svar på en ytring." },
    { t: "**Muslimer var delt.** Mange ble såret, både fordi Muhammed vanligvis ikke avbildes, og fordi tegningene koblet ham til terror. I Norge var protestene fredelige, og mange forsvarte ytringsfriheten samtidig. **Satire** skal kunne utfordre det folk holder hellig, mente de. Andre redaktører valgte bort tegningene av hensyn til leserne. Den som tier av *frykt*, driver **selvsensur**." },
    { t: "**Religion er også avsender.** Fra trykkekunsten under reformasjonen til radio, tv-forkynnere og imamer på nett har religiøse brukt nye medier. Autoriteten flytter seg: En influenser kan få flere spørsmål enn den lokale presten. At religion formes av medienes måte å arbeide på, kalles **medialisering**.", f: F.flyt(["Trykte skrifter: Luthers tekster spres raskt", "Radio og tv: gudstjenesten kommer hjem", "Sosiale medier: alle kan forkynne", "KI: hvem svarer egentlig?"], { farger: ["brun", "lilla", "bla", "oransje"] }) },
    { t: "**Algoritmer** løfter det som gir reaksjoner. Ytterpunkter får stor spredning, og den som ser på én video, får flere av samme slag. Resultatet kan bli **ekkokamre** og et bilde av en religion som få av de troende kjenner seg igjen i.", f: FIG.me_feed() },
    { t: "**Til muntlig:** Sammenlign to framstillinger av samme sak, gjerne en fra trossamfunnet selv og en fra en avis. Vis konkrete ord og bilder, og si hva de *gjør* med leseren." }
  ],
  B: `1 # innramming # å velge hvilken side av en sak som blir hovedsaken # innrammingen|vinkling|framing
1 # ytringsfrihet # retten til å si og spre det man mener # ytringsfriheten
2 # karikatur # tegning som overdriver trekk for å si noe # karikaturen
2 # satire # humor som kritiserer makt eller holdninger # satiren
2 # Vær varsom-plakaten # pressens egne etiske regler # Vær Varsom-plakaten
3 # ekkokammer # sted der man mest møter meninger som ligner ens egne # ekkokammeret|ekkokamre
3 # algoritme # regler som avgjør hva du får se på en nettjeneste # algoritmen
3 # selvsensur # å la være å ytre seg av frykt for følgene # selvsensuren
4 # medialisering # at religion formes av medienes måte å arbeide på # medialiseringen
4 # representasjon # hvordan en gruppe blir framstilt, og hvem som får framstille den # representasjonen`,
  Q: `1 # Hva er innramming? # Å velge hva saken skal handle om # Å gjengi alt en kilde har sagt|Å fjerne alle meninger fra en tekst|Å trykke saken på forsiden # Rammen avgjør hva leseren legger merke til.
1 # Hva er en karikatur? # En tegning som overdriver # Et nøytralt fotografi|En hellig tegning|En statistikk # Karikaturer brukes ofte til å kritisere makt.
1 # Hva heter pressens etiske regler i Norge? # Vær varsom-plakaten # Straffeloven|Verdenserklæringen|Rundskrivet # Pressens Faglige Utvalg behandler klager.
1 # Hva kan føre til at du får stadig flere videoer av samme slag? # Algoritmen # Straffeloven|Vær varsom-plakaten|Folketellingen # Den bygger på hva du har sett, likt og stoppet ved.
2 # Se på de to overskriftene om moskeen. Hva er hovedforskjellen? # Den ene bruker en konfliktramme # Den ene gjelder en kirke|Bare den ene handler om en moské|Bare den ene er på norsk # «Bråk» og «frykter» gjør naboene og moskeen til motparter. # Hvilke ord vekker følelser? # me_to
2 # Hvorfor ble Muhammed-tegningene oppfattet som krenkende av mange muslimer? # De avbildet Muhammed og koblet ham til terror # De viste moskeen i Mekka og dem som ber der|De gjenga vers fra Koranen med feil oversettelse|De var laget av muslimer som hadde forlatt islam # Begge deler spilte inn. Reaksjonene varierte likevel mye.
2 # Hvilket råd gir Vær varsom-plakaten om livssyn? # Ikke framhev det når det er irrelevant # Oppgi alltid livssynet til den som omtales i en sak|Skriv aldri om religion uten at en prest har lest saken|Nevn livssynet bare når personen tilhører flertallet # Plakaten ber pressen vise respekt for menneskers egenart, identitet og livssyn.
2 # Hvorfor får hverdagslig religiøst liv lite plass i nyhetene? # Nyheter søker det uvanlige # Det er forbudt å omtale det|Ingen har et slikt liv|Troende nekter å snakke med pressen # At mange ber i ro og mak, er ikke en nyhet. Derfor blir bildet skjevt.
3 # Hva er forskjellen på «lov» og «klokt» i karikaturdebatten? # Noe kan være lovlig og likevel kritiseres # Alt som er lovlig, er klokt|Alt som sårer, er ulovlig|Bare domstoler kan ha en mening om det # Å forsvare retten til å trykke noe er ikke det samme som å mene at det bør trykkes.
3 # Hva er selvsensur? # Å tie av frykt for følgene # Å rette egne skrivefeil|Å si nei til en jobb i en avis|Å slette en konto man ikke bruker # Noen valgte bort tegningene av redsel, andre fordi de mente at de ikke tilførte noe. Bare det første er selvsensur.
3 # Hva så Luther-tilhengerne på 1500-tallet som en stor fordel ved trykkekunsten? # Skriftene kunne spres raskt og billig # Bare prestene kunne lese dem|Paven måtte godkjenne dem|Teksten kunne ikke lenger endres # Nye medier har ofte vært med på å endre religiøs autoritet.
3 # Hva er problemet med å bruke de mest sette videoene som kilde til en religion? # De viser det som får reaksjoner # De er alltid på engelsk|Videoer kan ikke handle om religion|De er laget av staten # Det mest delte er sjelden det mest typiske. # Se hva de to skriver om algoritmen. # me_feed
34 # Hva betyr det at religion *medialiseres*? # At den formes av medienes måte å arbeide på # At alle religioner får sine egne aviser og kanaler|At mediene slutter å skrive kritisk om religion|At hellige tekster ikke lenger blir trykt på papir # Korte klipp, sterke følelser og personlige profiler kan forme budskapet, ikke bare spre det.
4 # En dokumentar om et strengt trossamfunn intervjuer bare folk som har brutt ut. Hva er den beste vurderingen? # Viktige stemmer, men bildet er ikke fullstendig # Den er verdiløs, siden de som har brutt ut, er sinte|Den viser hvordan alle medlemmene har det i dag|Den burde vært stanset før den ble vist på tv # Avhoppere kan avsløre overgrep andre tier om. Seeren bør likevel få vite hvem som mangler, og om samfunnet fikk svare.
4 # Hvordan kan et bilde av en kvinne i svart nikab brukt til en sak om skatteregler for trossamfunn villede? # Det gjør én sjelden praksis til symbol for alle # Det viser et plagg som ikke har med religion å gjøre|Det gjør leseren mer interessert i skatteregler|Det er tatt uten at noen har lov til å fotografere # Få muslimer i Norge bruker nikab. Bildevalget sier noe annet enn teksten.
4 # Hvorfor mener noen at satire bør «slå oppover»? # Den bør ramme makt, ikke de svake # Den bør bare handle om guder|Den bør være vanskelig å forstå|Den bør skrives av de mektige # Hvem som har makt, er ofte uklart: En religion kan være mektig globalt og en minoritet lokalt.
4 # Et trossamfunn legger ut en film om seg selv, og en avis lager en reportasje om det samme. Hva får du best fram ved å sammenligne dem? # Hva hver av dem velger å vise og utelate # Hvem av dem som har best kamera|Hvilken religion som er sann|Hvor mange som har sett filmen # Begge velger ut. Trossamfunnet vil gi et godt inntrykk, avisen søker en sak.
45 # En redaktør vil trykke Muhammed-tegninger i en artikkel om striden. Hvilken vurdering følger pressens etikk best? # Avveie informasjonsverdi mot unødig krenkelse # La være uansett, siden noen kan bli støtt|Trykke dem størst mulig for å vise frihet|La annonsørene bestemme # Seriøse redaksjoner har konkludert ulikt. Det viktige er begrunnelsen, og at frykt for vold ikke får styre.
5 # «Mediene gir folk det de vil ha.» Hvilken innvending er best? # Mediene er også med på å forme hva folk vil ha # Mediene har så få lesere at de ikke betyr noe|Folk vet aldri selv hva de er interessert i|Det er staten som bestemmer hva folk får lese # Tilbud og etterspørsel påvirker hverandre, særlig når algoritmer lærer av det vi klikker på.
5 # Du skal undersøke hvordan norske aviser framstiller buddhisme. Hvilken metode er best? # Kode mange artikler etter tema og ordvalg # Lese grundig den ene artikkelen du selv husker best|Spørre en buddhist om hva hen synes om norske aviser|Telle hvor mange aviser som gis ut i Norge hvert år # Et systematisk utvalg viser mønstre som enkeltsaker ikke viser.`,
  P: `1 # Mediene velger ut hva som blir en sak. # Mediene gjengir alt som skjer.
1 # Bilder kan påvirke hvordan vi leser en tekst. # Bilder har ingen betydning for hvordan vi leser en tekst.
2 # I Norge protesterte muslimer fredelig mot karikaturene. # Alle som protesterte mot karikaturene, brukte vold.
2 # Man kan forsvare retten til å ytre seg uten å være enig. # Å forsvare ytringsfriheten betyr å være enig i alt som sies.
3 # Religiøse grupper bruker selv sosiale medier. # Religiøse grupper bruker ikke sosiale medier.
3 # Det som spres mest, er ikke alltid typisk. # Det som spres mest, er alltid mest typisk.
4 # Muslimer hadde ulike syn på karikaturstriden. # Muslimer hadde ett felles syn på karikaturstriden.
5 # Vold er aldri et legitimt svar på en ytring. # Vold er et legitimt svar når en ytring er krenkende nok.`,
  A: `234 # Koble overskriften til rammen. # «Prest og biskop i åpen krangel» = Konfliktramme|«Slik mistet Mari troen og fant den igjen» = Menneskeramme|«Derfor faster muslimer» = Kunnskapsramme|«Mystiske munker på magisk fjell» = Eksotisk ramme|«Moskeen har skaffet femti unge jobb» = Løsningsramme`,
  S: [ { g: "2345", sp: "Hva slags spørsmål i karikaturdebatten er dette?", sp1: "Juss, etikk eller strategi?", k: ["Juss: Er det lov?", "Etikk: Er det rett?", "Strategi: Hva fører det til?"], t: `0 # Rammes ytringen av straffeloven § 185?
0 # Hva sier Grunnloven § 100?
0 # Finnes det fortsatt et forbud mot blasfemi?
1 # Bør vi la være av hensyn til dem som blir såret?
1 # Har redaktøren plikt til å vise hva saken gjelder?
1 # Er det feigt eller respektfullt å la være?
2 # Vil publisering gjøre konflikten større?
2 # Vil taushet gi mer makt til dem som truer?
2 # Hvilken virkning får dette på dialogen lokalt?` },
    { g: "1234", sp: "Er opplysningen om religion relevant i saken?", k: ["Relevant", "Ikke relevant"], t: `0 # Et trossamfunn mister tilskuddet sitt
0 # En skole gir fri på eid
0 # En kirke blir utsatt for hærverk med antireligiøse slagord
0 # En kokk forteller om kosher matlaging
1 # En buddhist fikk fartsbot
1 # En katolsk mann vant i lotto
1 # Jødisk kvinne kåret til årets rørlegger
1 # Muslimsk far mistet nøklene på flyplassen` } ],
  Y: `345 # Å velge hva en sak skal handle om, er [innramming|representasjon|satire]. Når vi mest møter meninger som ligner våre egne, er vi i et [ekkokammer|skisma|konsil]. Å la være å ytre seg av frykt kalles [selvsensur|medialisering|karikatur]. # Begrepene kan brukes på både aviser og sosiale medier.`,
  M: `345 # Tenkt avissak. Trykk på ordvalgene som viser at saken er vinklet mot konflikt. # Kommunen behandlet søknaden tirsdag.|*Tempelplanene har satt sinnene i kok.|Bygget får plass til to hundre personer.|*En storm av protester venter politikerne.|Tre naboer har sendt inn merknader. # Tre merknader er ikke en storm. Sammenlign alltid ordbruken med de konkrete opplysningene.`
});

/* ============================== POPKULTUR OG KUNST ============================== */
FIG.pk_reise = () => F.flyt(["Helten kalles ut fra det trygge", "Prøvelser og hjelpere", "En død eller et nederlag", "Oppstandelse eller ny kraft", "Hjemkomst med noe å gi"], { ring: true, farger: ["bla", "oransje", "graa", "gul", "gronn"] });
FIG.pk_kunst = () => F.bilde("kunst", { navn: true, maks: 420 });
FIG.pk_film = () => kilde("Den utvalgte dør for vennene sine. Tre dager senere åpner han øynene. Fienden er beseiret, og de som hadde mistet håpet, samles rundt et bord.", "Handlingen i en film", TENKT + "filmomtale");
rel({
  id: "re-popkultur", navn: "Religion i kunst og populærkultur", ikon: "🎬", om: "Messiasfigurer, ritualer, symboler og spørsmålet om hvem som kan bruke det hellige.",
  forklar: () => [
    { t: "En helt som ofrer seg og vender tilbake. En lærer som viser veien. En kamp mellom lys og mørke. Film, spill og musikk er fulle av religiøse mønstre, også når ingen nevner Gud.", f: FIG.pk_reise() },
    { t: "Religion og populærkultur møtes på fire måter: **religion i** populærkulturen (en prest i en tv-serie), **populærkultur i** religionen (rockegudstjeneste), populærkultur **som** religion (fans med pilegrimsreiser og relikvier) og **dialog eller kritikk** mellom dem.", f: spalter([["Religion i popkultur", "bla", ["en prest i en serie"]], ["Popkultur i religion", "gronn", ["rapmesse"]], ["Popkultur som religion", "oransje", ["fans med ritualer"]], ["Kritikk og samtale", "rod", ["satirefilm om tro"]]]) },
    { t: "En **messiasfigur** er en frelserskikkelse: utvalgt, misforstått, villig til å dø for andre og ofte «oppstanden». Slike likheter er **intertekstualitet**, altså at en tekst spiller på en annen. **Apokalyptiske** fortellinger om verdens undergang og **dystopier** om en skremmende framtid låner ofte bilder fra Johannes' åpenbaring.", f: FIG.pk_film() },
    { t: "**Kunst i religionene** er mer enn pynt. Et ortodoks ikon er et vindu mot det hellige. En mandala kan være et kart over et opplyst sinn. Islamsk kalligrafi gjør Guds ord synlig uten bilder. Trykk på bildene.", f: F.bilde("kunst", { utforsk: true }) },
    { t: "**Satire og forbud:** Filmen *Life of Brian* (1979) ble forbudt på norske kinoer i januar 1980, men sluppet samme høst. I dag regnes den av mange, også kristne, som en film om blind tro på ledere. Hva som oppleves som krenkende, forandrer seg." },
    { t: "**Kulturell appropriasjon** er når en gruppe med mer makt bruker symboler fra en gruppe med mindre makt uten forståelse eller samtykke. Eksempler som drøftes, er samiske symboler på suvenirer og en hinduisk guddom på badetøy. Andre advarer mot å gjøre kultur til eiendom: Utveksling er også slik kultur blir til." },
    { t: "**Tegn på at noe fungerer religiøst:** hellige gjenstander, pilegrimssteder, ritualer, fellesskap og fortellinger som gir retning. Med en funksjonell definisjon kan fankultur ligne religion. Med en substansiell kan den det sjelden.", f: rekken([[F.symbol("lotus", { b: 90 }), "symbol på et kjøpesenter?"], [F.symbol("kristendom", { b: 90 }), "smykke eller bekjennelse?"]], 170) }
  ],
  B: `1 # messiasfigur # frelserskikkelse i film eller litteratur som ofrer seg for andre # messiasfiguren
2 # intertekstualitet # at en tekst eller film spiller på en annen # intertekstualiteten
2 # ikon # hellig bilde i den ortodokse tradisjonen # ikonet|ikoner
2 # kalligrafi # kunsten å skrive vakkert, viktig i islamsk kunst # kalligrafien
2 # mandala # symmetrisk bilde brukt i hinduisk og buddhistisk praksis # mandalaen
3 # kulturell appropriasjon # når en mektigere gruppe bruker en annens symboler uten forståelse eller samtykke # =
3 # symbol # tegn som står for noe mer enn seg selv # symbolet
3 # dystopi # framstilling av et skremmende framtidssamfunn # dystopien
4 # populærkultur # kultur som når mange, som film, spill og pop # populærkulturen
4 # apokalyptisk # som handler om verdens undergang # apokalypse|apokalyptikk`,
  D: `1234 # kunst # ikon = Gir den troende et møtepunkt med den som er avbildet|mandala = Kan være laget av sand og feies bort når den er ferdig|arabesk = Mønster uten begynnelse og slutt, i stedet for bilder|mosaikk = Små biter av glass og stein som fanger lyset`,
  Q: `1 # Hva er en messiasfigur i en film? # En utvalgt som ofrer seg for andre # En skuespiller som er prest|En skurk som ber om nåde|En figur som er tegnet med glorie # Trekkene er hentet fra fortellingen om Jesus, men figuren trenger ikke å være kristen.
1 # Hva er kalligrafi? # Kunsten å skrive vakkert # Læren om sjelens reise etter døden|En mosaikk av glass og gull|En form for sang uten instrumenter # I islam er vers fra Koranen et vanlig motiv i moskeer.
1 # Hva kjennetegner en mandala? # Den er symmetrisk rundt et sentrum # Den viser alltid en helgen|Den er skrevet på arabisk|Den er en liten statue # Den brukes både i hinduiske og buddhistiske tradisjoner.
1 # Hvordan brukes et ikon i ortodoks tradisjon? # Som et vindu mot det hellige # Som pynt uten religiøs betydning|Som et portrett av den som eier det|Som en erstatning for skriftemålet # Ortodokse kristne ærer den som er avbildet, og ber ikke til selve treplaten.
2 # Les filmomtalen. Hvilken fortelling spiller den på? # Jesu død og oppstandelse # Buddhas oppvåkning|Utvandringen til Medina|Syndfloden # Tre dager, død for vennene og et måltid er tydelige spor. # Legg merke til tallet og måltidet. # pk_film
2 # Hva kalles det når en film tydelig spiller på en bibelfortelling? # Intertekstualitet # Appropriasjon|Sekularisme|Kanon # Seeren får mer ut av filmen når hen kjenner forelegget.
2 # Hvilket eksempel viser *populærkultur i religionen*? # En messe med hiphop # En tv-serie om en rabbiner|Fans som samles ved en grav|En film om en munk # Kirken tar i bruk uttrykk fra populærkulturen for å nå folk.
2 # Hvilket eksempel viser *populærkultur som religion*? # Fans som reiser til et idols hus hvert år # En prest som anmelder filmer i lokalavisen|En koransang som sendes på radio hver fredag|En dokumentar om hvordan en katedral ble bygd # Reisen har trekk fra pilegrimsferder: et særlig sted, en rute, minner og fellesskap.
3 # Hvordan endret synet på *Life of Brian* seg i Norge? # Fra forbudt til mye brukt i undervisning # Fra en barnefilm til en film med 18-årsgrense|Fra kirkens egen film til en film ingen har hørt om|Den er fortsatt forbudt å vise på kino # Den ble stanset i januar 1980 og sluppet samme høst. Mange lærere har senere brukt den i religionsfaget.
3 # Hva er en vanlig innvending mot begrepet kulturell appropriasjon? # Kulturer har alltid lånt fra hverandre # Symboler betyr aldri noe for dem som bruker dem|Bare staten kan avgjøre hvem som eier et symbol|Det finnes ingen forskjell på store og små grupper # Tilhengere av begrepet svarer at makt og historie avgjør om det er utveksling eller utnytting.
3 # Hvorfor reagerer mange samer på plastkopier av trommer og kofter i suvenirbutikker? # Det som ble tatt fra dem, tjener andre penger på # Suvenirer i plast er dyrere enn dem som er laget av skinn|Koftene har for mange farger til å passe inn i butikken|Turister bør heller kjøpe bøker om samisk historie # Historien med fornorsking gjør at makt og respekt blir viktig.
3 # Hvilket trekk gjør at en fankultur kan *ligne* religion? # At den har faste ritualer og «hellige» ting # At de fleste medlemmene er unge og bor i byer|At det koster penger å være med på samlingene|At det finnes folk som er uenige om hvem som er best # Slik vurderer du etter en funksjonell definisjon.
34 # Hvorfor er undergangsfortellinger så vanlige i film? # De gjør spørsmål om skyld og håp synlige # De er billigere å lage enn andre typer filmer|Alle religioner har forbudt fortellinger om undergangen|De bygger på forskernes sikre spådommer om framtiden # Motivet er kjent fra blant annet Johannes' åpenbaring og fra norrøne fortellinger om Ragnarok.
4 # En popartist bruker et kors som scenepynt. Hva avgjør best om det er religionskritikk? # Sammenhengen og budskapet rundt # Hvor stort korset er|Om artisten er døpt|Hvor mange som kjøpte billett # Samme symbol kan være pynt, bekjennelse, sorg eller protest.
4 # Hva er en god innvending mot å kalle enhver helt som dør, en messiasfigur? # Mønsteret blir for vidt til å forklare noe # Helter dør nesten aldri i filmer, så tilfellet er sjeldent|Bare kirken har lov til å bruke ordet om en person|Fortellingen om Jesus handler ikke om død og offer # Se etter flere trekk samtidig og tegn på at referansen er villet.
4 # En serie framstiller alltid prester som skurker. Hva er mest interessant å undersøke? # Hvilket bilde av religion dette bygger # Om skuespillerne selv er medlem av et trossamfunn|Hvor lenge serien har vært på lufta sammenlignet med andre|Hvilken kirke opptakene er gjort i # Gjentatte figurer lager stereotypier, men kan også være kritikk av virkelig maktmisbruk. Se på begge muligheter.
4 # Hvorfor kan en tegneserie om hinduiske guder være hellig for noen og underholdning for andre? # Betydningen skapes i møtet med leseren # Tegneserier om guder regnes alltid som hellige i India|Hinduer flest leser ikke tegneserier om religion|Bare tegninger uten farger kan brukes i bønn # I India har tegneserier om Ramayana gitt mange barn deres første møte med fortellingene.
45 # Et merke bruker Ganesha på badetøy. Hinduer protesterer. Hvilken vurdering tar *begge* sider på alvor? # Det er lovlig, men reaksjonen er forståelig # Det er bare et bilde, så reaksjonen til hinduene er uviktig|All bruk av religiøse symboler på klær må forbys ved lov|Hinduer har ikke rett til å protestere når de er i mindretall # Guddommen hører til det hellige, og å plassere den på visse deler av kroppen kan oppleves som nedverdigende.
5 # Du skal analysere religion i et dataspill. Hvilken problemstilling er best? # Hvordan brukes ritualer til å vise hvem som er «onde»? # Hvor mange timer tar det å fullføre alle nivåene i spillet?|Er spillet morsommere enn andre spill i samme sjanger?|Er den som laget spillet, selv medlem av en kirke? # Den kan undersøkes i spillet og sier noe om hvilke holdninger som formidles.
5 # Kan kunst uten religiøst motiv ha religiøs betydning? # Ja, når noen opplever den som hellig # Nei, bare bilder av guder og helgener kan ha det|Ja, men bare hvis den henger i en kirke eller et tempel|Nei, for kunst og religion har aldri hatt med hverandre å gjøre # Erfaringsdimensjonen er en del av religion. Teologen Paul Tillich mente at kunst kan åpne for det han kalte det ytterste.`,
  P: `1 # Film kan bruke religiøse mønstre uten å nevne Gud. # Film uten Gud kan ikke ha religiøse mønstre.
1 # Kalligrafi er viktig i islamsk kunst. # Islamsk kunst har ingen former for utsmykking.
2 # Et symbol kan ha ulik betydning i ulike sammenhenger. # Et symbol betyr alltid det samme for alle.
2 # Mange troende bruker populærmusikk i gudstjenester. # Populærmusikk er forbudt i alle trossamfunn.
3 # Life of Brian var en periode forbudt i Norge. # Life of Brian har aldri vært forbudt i Norge.
3 # Kulturell appropriasjon handler også om makt. # Kulturell appropriasjon er all form for inspirasjon.
4 # Fankultur kan ha ritualer. # Ritualer finnes bare i registrerte trossamfunn.
5 # Å finne religiøse spor i en film krever begrunnelse i filmen. # Alle filmer handler egentlig om religion.`,
  A: `234 # Koble eksemplet til forholdet mellom religion og populærkultur. # En serie om en ung prest = Religion i populærkulturen|En gudstjeneste med jazzband = Populærkultur i religionen|Fans tenner lys ved et idols grav = Populærkultur som religion|En komiker spøker med himmel og helvete = Kritikk av religion|En biskop skriver om superhelter = Religion i samtale med populærkultur`,
  S: [ { g: "1234", sp: "Hvilken tradisjon hører kunstformen først og fremst til?", sp1: "Hvilken tradisjon hører dette til?", k: ["Ortodoks kristendom", "Islam", "Hinduisme og buddhisme"], t: `0 # Ikoner malt på tre med gull
0 # Ikonostasen foran alteret
0 # Christos Pantokrator i kuppelen
1 # Koranvers i kalligrafi
1 # Arabesker og geometriske mønstre
1 # Bønneteppe med nisje
2 # Mandala av farget sand
2 # Lotusblomst under en skikkelse i meditasjon
2 # Murti med mange armer` } ],
  Y: `345 # En frelserskikkelse i en film er en [messiasfigur|dystopi|mandala]. Når filmen spiller på en kjent tekst, er det [intertekstualitet|selvsensur|ordinasjon]. Når noen med mer makt bruker andres symboler uten forståelse, drøfter vi [appropriasjon|integrering|misjon]. # Begrepene hjelper deg å gå fra «dette ligner» til en analyse.`,
  L: [ { g: "345", tittel: "Suveniren", tekst: `Tenkt debattinnlegg:

I butikken på flyplassen kan jeg kjøpe et nøkkelheng med en tromme på. Den er laget langt borte, og figurene betyr ingenting. Oldefars slektninger ble straffet for å eie en slik. Jeg vil ikke forby noen å like vår kultur. Jeg vil bare at dere skal spørre først, og at noe av pengene går til dem som bærer tradisjonen videre.

Svar fra en leser:

Kultur er ikke en låst skuff. Pizza er italiensk, julenissen er litt av alt, og ingen spør om lov. Hvis vi bare kan bruke det våre egne forfedre fant på, blir verden fattig.`, q: `Hva er kjernen i det første innlegget? # Historien gjør at bruken krever samtykke og respekt # At alle suvenirer bør forbys|At trommer er farlige|At kultur ikke kan deles i det hele tatt # Skribenten sier uttrykkelig at hen ikke vil forby. Kravet er å spørre og å dele fortjenesten.
Hvilken forskjell overser leserens svar? # Maktforholdet mellom gruppene # At trommer og pizza er laget av ulike ting|At julenissen er oppdiktet|At flyplasser er internasjonale # Ingen ble straffet av myndighetene for å lage pizza. Det er derfor sammenligningen halter.
Hva er det sterkeste poenget i leserens svar? # Kulturer lever av utveksling # Alt som selges, er lovlig|Suvenirer er bra for økonomien|Forfedrene er glemt # En god drøfting tar med dette og spør hvor grensen går.` } ]
});

/* ============================== RELIGIONSKRITIKK ============================== */
FIG.kr_tenkere = () => F.tidslinje([[-500, "Xenofanes"], [1779, "Hume"], [1841, "Feuerbach"], [1927, "Freud"], [2006, "Nyateismen"]]);
FIG.kr_marx = () => kilde("Religionen er den betrengte skapningens sukk … Den er folkets opium.", "Fra en artikkel, oversatt", "Karl Marx", "1844");
FIG.kr_fire = () => spalter([["Erkjennelse", "bla", ["Er det sant? Finnes det bevis?"]], ["Moral", "rod", ["Fører det til gode handlinger?"]], ["Samfunn", "oransje", ["Hvem tjener på det?"]], ["Psykologi", "lilla", ["Hvilket behov dekker det?"]]]);
rel({
  id: "re-kritikk", navn: "Religionskritikk", ikon: "🧐", om: "Fra Xenofanes til nyateismen: argumentene, bakgrunnen for dem og svarene på dem.",
  forklar: () => [
    { t: "«Hvis okser kunne tegne, ville gudene deres sett ut som okser.» Slik omtrent tenkte grekeren **Xenofanes** for 2500 år siden. Religionskritikk er like gammel som filosofien, og den er en del av demokratiet.", f: F.bilde("gresk", { utforsk: true, maks: 400 }) },
    { t: "Kritikken kan sorteres etter hva den går løs på: om religionen er **sann**, om den er **god**, hvem den **tjener**, og hvilket **behov** den dekker. Da ser du at to kritikere kan mene helt ulike ting.", f: FIG.kr_fire() },
    { t: "**Antikken:** Epikur mente at frykten for guder og død gjør oss ulykkelige. Gudene finnes, mente han, men de bryr seg ikke om oss. **Teodiséproblemet** knyttes gjerne til ham: Hvordan kan en god og allmektig Gud tillate det onde?" },
    { t: "**Opplysningstiden:** Empiristen David Hume (**empirisme**: kunnskap bygger på erfaring) viste i *Dialoger om naturlig religion* (1779) svakhetene i beviset fra naturens orden: Verden kan ligne mer på en plante enn på en klokke. Voltaire angrep kirkens makt og intoleranse, men trodde selv på en Gud (**deisme**)." },
    { t: "**1800-tallet, mistankens tid:** *Feuerbach* (1841): Mennesket har skapt Gud i sitt bilde (**projeksjon**). *Marx* (1844): Religionen lindrer, men hindrer folk i å endre det som gjør vondt. *Nietzsche*: «Gud er død», altså kan vi ikke lenger bygge moral på ham. Uten nye verdier venter **nihilismen**, at ingenting har mening.", f: FIG.kr_marx() },
    { t: "**Freud** (1927) kalte religion en **illusjon**, et ønske om en beskyttende far. **Nyateistene**, som Richard Dawkins (*The God Delusion*, 2006), hevdet at tro uten belegg er skadelig. Kritikere, også ateister, mente at de gjorde all religion lik den mest bokstavtro.", f: FIG.kr_tenkere() },
    { t: "**Motsvar:** At vi *ønsker* noe, viser ikke at det er usant. At religion er misbrukt, viser ikke at den alltid skader. Å forklare hvor en tro kommer fra, avgjør ikke om den er sann. Den feilen kalles en **genetisk feilslutning**. **Positivister**, som bare godtar det som kan måles og prøves (**positivisme**), får spørsmålet om selve kravet deres kan prøves slik." },
    { t: "**Til muntlig:** Gjengi først kritikken så godt at den som mener det, ville nikket. Gi så det beste motsvaret. Si til slutt hva som står igjen som åpent. Skill alltid mellom kritikk av *lære*, *institusjon* og *mennesker*.", f: F.flyt(["Hva hevder kritikeren?", "Hva bygger det på?", "Hva er det beste svaret?", "Hva står igjen?"]) }
  ],
  B: `1 # religionskritikk # argumenter mot en religions lære, praksis eller makt # religionskritikken
1 # ateisme # ikke å tro at det finnes noen gud # ateismen
2 # teodiséproblemet # spørsmålet om hvordan en god og allmektig Gud kan tillate det onde # teodise|teodicé|det ondes problem
2 # projeksjon # at mennesket legger egne egenskaper og ønsker over på Gud # projeksjonen
2 # deisme # tro på en skapergud som ikke griper inn i verden # deismen
3 # illusjon # Freuds ord for en tro som bygger på ønsker # illusjonen
3 # nihilisme # tanken om at ingenting har mening eller verdi i seg selv # nihilismen
3 # nyateisme # ateistisk bevegelse fra 2000-årene som angriper all religiøs tro # nyateismen
4 # genetisk feilslutning # å avvise en påstand på grunn av hvor den kommer fra # den genetiske feilslutningen
4 # empirisme # synet at kunnskap bygger på erfaring # empirismen
4 # positivisme # synet at bare det som kan måles og prøves, er kunnskap # positivismen`,
  H: `-500 # Xenofanes # Han hevdet at mennesker lager guder som ligner på dem selv.
-300 # Epikur # Han mente at vi ikke trenger å frykte verken guder eller død.
1779 # Hume # Dialogene hans om naturlig religion ble gitt ut etter hans død.
1841 # Feuerbach # Han skrev at Gud er en projeksjon av menneskets egne egenskaper.
1882 # Nietzsche # Han lot et galt menneske rope at Gud er død.
1927 # Freud # Han kalte religion en illusjon som bygger på ønsker.
2006 # Dawkins # Han ga ut en av nyateismens mest leste bøker.`,
  Q: `1 # Hvem skrev at religionen er «folkets opium»? # Karl Marx # Sigmund Freud|David Hume|Platon # Opium var et vanlig smertestillende middel. Religionen demper smerten, men fjerner ikke årsaken.
1 # Hva mente Feuerbach? # At mennesket har skapt Gud # At Gud har skapt mennesket|At Gud skapte verden og så gikk bort ~ Det er deisme.|At alle guder er like virkelige # Kjærlighet, visdom og makt er menneskets egne egenskaper, løftet opp til himmelen.
1 # Hva spør teodiséproblemet om? # Hvordan en god Gud kan tillate det onde # Hvem som skrev Bibelen|Hvor mange guder som finnes|Om fornuften kan bevise at Gud finnes # Problemet oppstår når Gud er både allmektig, allvitende og god.
1 # Hva kalte Freud religion? # En illusjon # En plikt|En åpenbaring|En vitenskap # Med illusjon mente han en tro drevet av ønsker. En illusjon trenger ikke å være falsk, men vi har grunn til mistanke.
2 # Hva var poenget til Xenofanes da han skrev om guder og okser? # At vi former gudene etter oss selv # At okser bør være hellige|At dyr er klokere enn mennesker|At gudene straffer dem som tviler # Han pekte på at ulike folk ga gudene sine egne trekk. Selv trodde han trolig på én gud som ikke lignet mennesker.
2 # Les sitatet. Hva mente Marx at må endres for at folk ikke skal trenge religion? # De urettferdige samfunnsforholdene # Prestenes utdanning og lønn i det gamle samfunnet|Lovene om salg av opium og andre rusmidler|Oversettelsene av Bibelen til folkets eget språk # Kritikken hans gjelder først og fremst samfunnet som skaper smerten. # Hva er det folk trenger lindring mot? # kr_marx
2 # Hva kritiserte Voltaire særlig? # Kirkens makt og intoleranse # All tanke om en skaper|Den nye vitenskapen|Retten til å skrive fritt # Han var deist og kjempet for religiøs toleranse, blant annet etter en urettferdig dødsdom i Toulouse.
2 # Hva mente Nietzsche med «Gud er død»? # At troen ikke lenger bærer moralen i Europa # At Jesus døde på korset og ikke sto opp igjen|At Gud en gang levde på jorda som et menneske|At folk var blitt lykkeligere uten tro på Gud # Han så det som en krise: Hvis grunnlaget er borte, må vi finne nye verdier eller ende i nihilisme.
3 # Hvilken type kritikk er dette? «Religion lærer folk å vente på himmelen i stedet for å kreve rettferdighet her.» # Samfunnskritikk # Erkjennelseskritikk ~ Den ville spurt om himmelen finnes.|Estetisk kritikk|Psykologisk kritikk ~ Den ville spurt hvilket indre behov troen dekker. # Tanken er i slekt med Marx: Hvem tjener på at de fattige venter?
3 # Hva er den genetiske feilslutningen? # Å avvise en tro på grunn av opphavet # Å tro at alt er arvelig|Å slutte fra én person til en gruppe|Å bruke for gamle kilder # Selv om troen på Gud skulle komme av et ønske om trygghet, følger det ikke at Gud ikke finnes.
3 # Hvordan svarte Hume på tanken om at verden må ha en skaper fordi den ligner en klokke? # Verden ligner like gjerne noe som vokser # Ingen klokker er laget av noen, bare satt sammen|Det finnes ingen orden i naturen i det hele tatt|Bare teologer kan vurdere om verden har en skaper # Han viste at analogien er svak, og at den uansett ikke viser at skaperen er én, god eller fullkommen.
3 # Hva er forskjellen på *positivistens* kritikk og Marx' kritikk? # Den ene gjelder kunnskap, den andre samfunn # Den ene gjelder kvinners stilling, den andre barnas|Den ene angriper kristendommen, den andre bare islam|Den ene vil bevise at Gud finnes, den andre ikke # Positivisten sier at religiøse påstander ikke kan prøves. Marx spør hva religionen gjør i et urettferdig samfunn.
34 # Hvilket *kristent* svar på det ondes problem viser til menneskets frie vilje? # Gud lar oss velge, også det onde # Det onde er bare innbilning|Gud har glemt verden|Det onde er straff for andre # Svaret forklarer krig bedre enn jordskjelv og barnesykdommer. Derfor finnes det flere forsøk, og noen teologer lar spørsmålet stå åpent.
4 # Hva er den beste kritikken *mot* nyateistene? # De gjør all religion lik den mest bokstavtro # De har aldri møtt eller snakket med troende folk|De er egentlig religiøse uten å ville innrømme det|De er for forsiktige i måten de skriver på # Mange religionsforskere mener at de overser mangfold og ritualer. Forsvarere svarer at også moderat religion kan gi dekning for det ytterliggående.
4 # Hva er forskjellen på å kritisere *institusjonen* og *læren*? # Den første gjelder makt, den andre innhold # Den første er ulovlig, mens den andre er lov i Norge|Den første er gammel, mens den andre er helt ny|Den første kan bare gjøres av folk som er medlemmer # Man kan være kritisk til hvordan en kirke behandlet overgrepssaker og samtidig dele troen.
4 # Hvordan kan religionskritikk ha *styrket* teologien? # Den har tvunget fram bedre begrunnelser # Den har avskaffet den|Den har gitt den støtte fra staten|Den har gjort alle enige # Mange teologer har tatt inn historisk-kritisk metode og Marx' blikk for urett.
4 # Freud mener troen bygger på ønsket om en far. Hvordan kan en troende bruke *samme* metode mot ateisten? # Ateismen kan bygge på ønsket om å være fri # Ateister har vokst opp uten en far i hjemmet|Freud skrev også bøker om troende mennesker|Ønsker har ingen betydning for hva folk mener # Eksemplet viser at psykologiske forklaringer kan snus begge veier og derfor ikke avgjør saken.
45 # Sett deg inn i Epikurs tanke: «Når døden er der, er ikke vi der.» Hva er en god innvending? # Vi kan sørge over det vi går glipp av # Vi vet ikke når vi skal dø|Også Epikur døde til slutt|Epikur levde for lenge siden # Epikur mener at døden ikke er vond for den som er død. Innvendingen er at tapet av framtid likevel er et onde.
5 # «Uten religion ville verden vært fredelig.» Hvordan bør påstanden prøves? # Sammenligne konflikter med og uten religion # Lese i de hellige bøkene hva som står der om krig|Spørre et stort utvalg om de er enige i påstanden|Undersøke nøye det verste eksemplet man kjenner # 1900-tallet hadde store overgrep under både religiøse og antireligiøse ideologier. Påstanden forutsetter dessuten at vi vet hva som ellers ville ha skjedd.
5 # Hvilken setning gjengir Marx mest *rettferdig*? # Religion er både uttrykk for nød og trøst i den # Religion er et rusmiddel som staten bør forby|Religion er årsaken til at det finnes fattige|Religion er noe bare uvitende mennesker trenger # I samme avsnitt kaller han religionen et sukk og en protest mot elendigheten. Å gjengi motparten rettferdig er en del av god drøfting.`,
  P: `1 # Religionskritikk fantes allerede i antikken. # Religionskritikk oppsto først på 1900-tallet.
1 # Voltaire trodde på en skaper. # Voltaire avviste at det finnes noen gud.
2 # Marx mente at religion lindrer nød. # Marx mente at religion skaper all nød.
2 # Å gjengi kritikk er ikke det samme som å være enig i den. # Den som gjengir en kritikk, støtter den.
3 # At noe er ønsket, viser ikke at det er usant. # At noe er ønsket, viser at det er usant.
3 # Teologer har tatt opp i seg deler av religionskritikken. # Teologer har avvist all religionskritikk.
4 # Religionskritikk kan rettes mot sekulære livssyn også. # Bare gudstro kan kritiseres, ikke livssyn uten gud.
5 # En god drøfting gjengir motparten på sitt sterkeste. # En god drøfting gjengir motparten på sitt svakeste.`,
  A: `234 # Koble tenkeren til kritikken. # Xenofanes = Folk lager guder i sitt eget bilde|Epikur = Frykten for gudene gjør oss ulykkelige|Hume = Beviset fra naturens orden er svakt|Marx = Religionen demper smerten ved urett|Freud = Troen bygger på et ønske om en far|Nietzsche = Troen bærer ikke lenger moralen vår`,
  S: [ { g: "2345", sp: "Hva retter kritikken seg mot?", sp1: "Hva slags religionskritikk er dette?", k: ["Er det sant?", "Er det godt?", "Hvem tjener på det?", "Hvilket behov dekker det?"], t: `0 # «Undre bryter med alt vi vet om naturen.»
0 # «Beviset for Guds eksistens inneholder en feil.»
0 # «Tekstene motsier hverandre om hva som skjedde.»
1 # «Læren om evig straff er grusom.»
1 # «Å følge bud uten å tenke selv er ikke moral.»
2 # «Kongen brukte presten til å holde folk i ro.»
2 # «De rike sover godt når de fattige venter på himmelen.»
3 # «Gud er en trygg far for voksne som er redde.»
3 # «Vi finner på et liv etter døden fordi vi ikke orker å miste noen.»`, hint: "Spør deg selv hva som må være sant for at kritikken skal treffe." } ],
  Y: `345 # Feuerbach mente at Gud er en [projeksjon|prosesjon|profeti]. Den som tror på en skaper som ikke griper inn, er [deist|ateist|panteist]. Å avvise en tro bare på grunn av opphavet er en [genetisk feilslutning|kanonisering|teodisé]. # Med begrepene kan du både gjengi og vurdere kritikken.`,
  rask: `«Folkets opium» # Marx # Freud|Hume|Kant|Platon
Gud som projeksjon # Feuerbach # Marx|Epikur|Voltaire|Luther
«Gud er død» # Nietzsche # Freud|Sokrates|Hume|Kant
Religion som illusjon # Freud # Feuerbach|Marx|Hume|Mill
Guder ligner oss # Xenofanes # Epikur|Aristoteles|Kant|Marx
Skaper uten inngrep # deisme # ateisme|teisme|nihilisme|monisme
Gud og det onde # teodisé # tafsir|tawhid|tora|tikkun`
});

/* ============================== KRITIKK INNENFRA ============================== */
FIG.in_to = () => toKilder(kilde("Jeg kritiserer kirken fordi jeg elsker den. Taushet ville vært å gi opp.", "Fra et debattinnlegg", TENKT + "aktivt medlem"), kilde("Jeg gikk ut og kan endelig si høyt det jeg så.", "Fra et debattinnlegg", TENKT + "tidligere medlem"));
FIG.in_tab = () => F.tabell([["Målestokk", "Religiøse samfunn", "Sekulære samfunn"], ["Sannhet", "Er læren begrunnet?", "Er menneskesynet begrunnet?"], ["Makt", "Hvem får bestemme?", "Hvem får bestemme?"], ["Handling", "Lever de som de lærer?", "Lever de som de lærer?"]]);
rel({
  id: "re-innenfra", navn: "Kritikk innenfra", ikon: "🔨", om: "Profeter, reformatorer og feministiske teologer, og kritikk av sekulære livssyn.",
  forklar: () => [
    { t: "Jeg hater festene deres, sier Gud, la heller retten strømme som vann. Omtrent slik taler profeten **Amos** i den hebraiske bibelen, på Guds vegne, *mot* sin egen tids religion. Den skarpeste religionskritikken kommer ofte innenfra.", f: FIG.in_to() },
    { t: "**Intern kritikk** har andre målestokker enn **ekstern kritikk**. Den spør: *Lever vi opp til vår egen tro?* Da må motparten svare på hjemmebane.", f: spalter([["Innenfra", "bla", ["måler mot tradisjonens egne idealer", "vil reformere"]], ["Utenfra", "oransje", ["måler mot vitenskap, etikk eller rettigheter", "vil forklare, endre eller avskaffe"]]]) },
    { t: "**Tidlige eksempler:** Buddha avviste at fødsel gjør noen høyere enn andre, og kritiserte ofringer. Luther gikk i 1517 løs på handelen med avlat. **Reformatorer** som Luther ville fornye, ikke forlate. Guru Nanak kritiserte både hinduiske og muslimske ledere for tomme ritualer." },
    { t: "**Feministisk teologi:** Mary Daly hevdet i 1973 at når Gud tenkes som mann, blir mannen som en gud. Slik støttes et **patriarkalsk** samfunn, der menn har makten. Hun forlot til slutt kristendommen. Andre blir værende og tolker på nytt: Elisabeth Schüssler Fiorenza i kristendommen, Judith Plaskow i jødedommen og Amina Wadud i islam.", f: F.bilde("helligeboker", { utforsk: true, maks: 440 }) },
    { t: "**Kaste og klasse:** Ambedkar krevde at hinduer brøt med tekster som begrunner kaste. **Dalitteologi** og **svart teologi** spør hvem Gud står sammen med. **Skeive** troende i flere religioner viser til at de er skapt slik de er." },
    { t: "**Varslere og overgrep:** I flere trossamfunn har medlemmer avslørt overgrep og dekkoperasjoner. Kritikken har ført til granskninger, blant annet i Den katolske kirke. Å kritisere maktmisbruk er ikke å angripe de troende. For mange er det tvert imot et vern om dem." },
    { t: "**Sekulære livssyn kan også kritiseres.** Humanismen kritiseres for å sette mennesket over naturen, eller for å ta over kristne verdier uten å begrunne dem. Statlig ateisme, som i Sovjetunionen, har ført til forfølgelse. Et rettferdig blikk bruker samme målestokk på alle.", f: FIG.in_tab() },
    { t: "**Til muntlig:** Vis minst én stemme innenfra når du drøfter kritikk av en religion. Da viser du at tradisjonen ikke er en mur, men en samtale." }
  ],
  B: `1 # avlat # nedsatt straff for synder, som kirken en tid solgte # avlaten|avlatsbrev
1 # reformator # en som vil fornye en religion innenfra # reformatoren
2 # profet # en som taler på Guds vegne, også mot makthavere # profeten
2 # feministisk teologi # teologi som kritiserer mannsdominans og leser tekstene på nytt # =
2 # patriarkalsk # preget av at menn har makten # patriarkat|patriarkalske
3 # intern kritikk # kritikk som måler en tradisjon mot dens egne idealer # =
3 # ekstern kritikk # kritikk som bruker en målestokk utenfra # =
3 # varsler # en som sier fra om uakseptable forhold # varsleren|varslere
4 # svart teologi # teologi som forstår Gud ut fra de svartes frigjøringskamp # =
4 # dalitteologi # kristen teologi med utgangspunkt i dalitenes erfaring # =`,
  Q: `1 # Hva kritiserte Luther i 1517? # Handelen med avlat # At messen var på tysk|At prester giftet seg|At folk leste i Bibelen # Han mente at tilgivelse ikke kan kjøpes.
1 # Hva kjennetegner kritikk innenfra? # Den bruker tradisjonens egne idealer # Den kommer alltid fra ateister|Den er skrevet i hemmelighet|Den vil alltid avskaffe religionen # Kritikeren spør om religionen lever opp til seg selv.
1 # Hva sa profeten Amos var viktigere enn fester og offer? # Rettferdighet # Sang|Rikdom|Reiser til tempelet # Profetenes samfunnskritikk er et viktig forbilde for senere reformatorer.
1 # Hva vil feministisk teologi? # Lese tekster og tradisjon kritisk ut fra kvinners erfaring # Erstatte alle hellige tekster med nye skrevet av kvinner|Forby menn å lese og tolke Bibelen i kirken|Avskaffe alle ritualer som er eldre enn 1900-tallet # Noen reformerer innenfra. Noen har forlatt religionen.
2 # Hva kritiserte Buddha i sin samtids religion? # At fødsel skulle avgjøre verdi # At folk mediterte|At noen ga mat til munker|At lidelse finnes # Han hevdet at handlinger, ikke slekt, gjør et menneske edelt.
2 # Mary Daly mente at når Gud tenkes som mann, blir mannen som en gud. Hva ville hun fram til? # Mannlige gudsbilder støtter menns makt # Menn er guddommelige av natur, og det må alle godta|Gud har et biologisk kjønn som er kjent fra Bibelen|Kvinner bør få egne kirker med egne gudsbilder # Språk om Gud former hvem vi synes har autoritet.
2 # Hvilken stemme er *ekstern* kritikk? # «Læren strider mot det biologien viser.» # «Dette er ikke slik Jesus levde.»|«Toraen krever at vi tar vare på den fremmede.»|«Buddha tillot aldri rik luksus i klosteret.» # Målestokken er vitenskapen. De tre andre måler med tradisjonens egne idealer.
2 # Les de to innleggene. Hva har de felles? # Begge vil si fra om noe galt # Begge er medlemmer i dag|Begge har forlatt troen|Begge støtter taushet # Forskjellen er posisjonen: Den ene kjemper innenfra, den andre fra utsiden. # Se etter hva de vil, ikke bare hvor de står. # in_to
3 # Hvorfor kan intern kritikk være vanskelig å avvise for ledere? # Den bygger på noe de selv tror på # Den er som regel skrevet på et språk bare lærde forstår|Den har alltid støtte i straffeloven og i domstolene|Den kommer alltid fra flertallet av medlemmene # «Du bryter med vår egen bok» er tyngre enn «jeg liker ikke boka di».
3 # Hva risikerer den som kritiserer innenfra, som den som står utenfor, slipper? # Å miste tilhørighet og familie # Å bli sitert feil i avisene|Å måtte lese hellige tekster|Å bli spurt om kilder # Utestengelse og sosialt press kan være sterke sanksjoner. Derfor er retten til å forlate et trossamfunn viktig.
3 # Hva er grunntanken i *svart teologi*? # Gud står sammen med de undertrykte # Gud har en bestemt nasjonalitet|Bare svarte kan være kristne|Religion og politikk må skilles # James Cone la grunnlaget i USA omkring 1970. Tradisjonen har også vært viktig i Sør-Afrika.
3 # Hvordan svarer en *reformist* på kritikken om at religionen er kvinnefiendtlig? # Kjernen er god, men tolkningen må endres # Religionen kan ikke reddes og bør avskaffes helt|Kritikken er ugyldig fordi den kommer utenfra|Kvinner har egentlig alltid hatt makten i religionen # Den som mener at kjernen selv er problemet, blir gjerne religionskritiker utenfra, som Daly.
34 # Hvilken kritikk rammer livssynshumanismen? # At mennesket settes for høyt over naturen # At den krever tro på flere guder enn nødvendig|At den forbyr vitenskapelig forskning på mennesker|At den ikke har noe syn på hva som er rett # Også humanister fører denne debatten, særlig om dyr og klima. Det er altså intern kritikk også her.
4 # En stat forbyr religion og stenger gudshus. Hvordan bør det vurderes med *samme målestokk*? # Som et brudd på livssynsfriheten # Som nøytralt, siden staten er ateistisk|Som religionskritikk på linje med Humes|Som en privatsak # Overgrep begått i et sekulært livssyns navn er like alvorlige som dem i religionens navn.
4 # Hvorfor blir Ambedkars kritikk regnet som både religiøs og politisk? # Kaste er begrunnet i hellige tekster og styrer samtidig hvem som har makt # Han var både øverste prest og statsminister i India|Han skrev bare om økonomi, men var svært religiøs|Han ville at India skulle innføre britenes religion # Han angrep begrunnelsen i tekstene og arbeidet samtidig for rettigheter i grunnloven.
4 # Et trossamfunn sier at varslere «skader fellesskapet». Hva er det beste motargumentet? # Det er overgrepet som skader # Fellesskapet er uviktig sammenlignet med den enkelte|Varslere har alltid rett i det de sier om andre|Trossamfunn har ikke lov til å svare på kritikk # En åpen kultur kan verne både ofrene og tilliten.
4 # Kan en ateist drive intern kritikk av kristendommen? # Ja, hvis målestokken er kristne idealer # Nei, det krever at man er døpt og medlem i kirken|Ja, men bare hvis kritikken framføres inne i en kirke|Nei, ateister mangler det som trengs for å forstå Bibelen # «Intern» handler her om målestokken, ikke om hvem som taler.
45 # Hva skiller kritikk fra hets når kritikeren selv har forlatt religionen? # Kritikken gjelder lære og handlinger # Kritikken er skrevet uten sterke ord eller sterke følelser|Kritikken er godkjent av trossamfunnet det gjelder|Kritikken kommer fra en som har vært medlem i mange år # Egen erfaring gir innsikt, men gir ikke rett til å nedvurdere en hel gruppe.
5 # Hvilken drøfting av feministisk religionskritikk er mest balansert? # Vise både dem som går, og dem som blir og tolker tradisjonen på nytt # Vise at alle religioner i bunn og grunn er kvinnefiendtlige|Vise at problemet er løst i de fleste religioner i dag|Bare sitere dem som har forlatt religionen sin # Mangfoldet i svarene er selve poenget: Samme kritikk fører til ulike valg.
5 # «Bare de som står utenfor, kan være objektive.» Hva er den beste innvendingen? # De utenfor har også et ståsted # De innenfor er alltid objektive|Objektivitet er forbudt|Ingen kan kritisere noe som helst # De som er innenfor, vet mer om hverdagen. De utenfor ser ofte det som tas for gitt. Vi trenger begge.`,
  P: `1 # Religionskritikk kan komme fra troende. # Religionskritikk kommer bare fra ateister.
1 # Luther var munk da han kritiserte avlaten. # Luther var ateist da han kritiserte avlaten.
2 # Feministisk teologi finnes i flere religioner. # Feministisk teologi finnes bare i kristendommen.
2 # Guru Nanak kritiserte tomme ritualer. # Guru Nanak ville ha flere offerritualer.
3 # Noen feministiske teologer har forlatt religionen, andre er blitt. # Alle feministiske teologer har forlatt religionen.
3 # Sekulære livssyn kan også kritiseres. # Bare religioner kan kritiseres, ikke livssynshumanisme.
4 # Ateistiske stater har også forfulgt mennesker. # Ingen stat har forfulgt noen i ateismens navn.
5 # Å bruke samme målestokk på alle er en del av rettferdig kritikk. # Rettferdig kritikk bruker strengere krav til fremmede tradisjoner.`,
  A: `234 # Koble personen til kritikken innenfra. # Amos = Offer uten rettferdighet er verdiløst|Martin Luther = Tilgivelse kan ikke kjøpes|Buddha = Handlinger, ikke slekt, gjør noen edle|Amina Wadud = Koranen må også leses med kvinners blikk|Ambedkar = Tekster som begrunner kaste, må forkastes|James Cone = Gud står sammen med de undertrykte`,
  S: [ { g: "2345", sp: "Intern eller ekstern kritikk?", sp1: "Intern eller ekstern målestokk?", k: ["Intern", "Ekstern"], t: `0 # «Jesus spiste med de utstøtte. Hvorfor gjør ikke kirken det?»
0 # «Koranen sier at det ikke er tvang i religionen.»
0 # «Buddha lærte ikke-vold. Munker kan ikke oppfordre til hat.»
0 # «Profetene krevde rett for enken og den farløse.»
1 # «Skapelsesfortellingen passer ikke med geologien.»
1 # «Praksisen bryter med menneskerettighetene.»
1 # «Læren kan ikke prøves og er derfor ikke kunnskap.»
1 # «Forskning viser at behandlingen ikke virker.»` } ],
  Y: `345 # Kritikk som måler en tradisjon mot dens egne idealer, er [intern|ekstern|statistisk]. Et samfunn der menn har makten, kalles [patriarkalsk|sekulært|pluralistisk]. Teologi fra de undertryktes side finnes blant annet som [svart teologi|dogmatikk|naturteologi] og dalitteologi. # Bruk begrepene til å forklare hvorfor kritikken treffer.`,
  M: `345 # Trykk på setningene som er kritikk av *makt og praksis*, ikke av selve troen. # Det finnes ingen bevis for engler.|*Ledelsen holdt tilbake opplysninger om overgrep.|Bønn endrer ikke været.|*Bare menn får stemme i styret.|*Regnskapet er ikke lagt fram på fem år. # En person kan støtte de tre merkede punktene og likevel dele troen fullt ut.`
});
}
