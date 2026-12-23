/* Stjernereisen: naturfag på VG1 yrkesfag, del 3: stoffer, mikroorganismer, areal og gjødsel, lyd og trådløs teknologi. Formatet står i OPPSKRIFT.md, planen i plan/natur-11-yf.js. */
{
/* ---------- Hjelpere (de samme står i natur-11-yf.js, natur-11-yfb.js og natur-11-yfc.js, for hver fil lastes for seg) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i F)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }
   L  { g: grader, tittel, tekst, fig, Q: spørsmål uten figur }       lesestykker med to eller tre spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]     vekt sier hvor ofte den trekkes (Q har 5) */
const R = String.raw, { abs, floor, log10, max, round } = Math;
const rader = s => (s || "").trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const HINT = { flervalg: "Vurder hver påstand for seg. Ville den stått seg på en arbeidsplass?", rekke: "Finn det som må komme først. Hva er ikke mulig før noe annet er gjort?", par: "Ta det du er sikrest på først, så blir det færre igjen.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av fagbegrepene fra forklaringen.", tall: "Skriv opp det du kjenner, med enheter, og velg formelen som gir det du skal finne.", trykk: "Hva gjør delen? Da vet du hvor den må være.", sim: "Endre én ting om gangen og se hva som skjer med tallene." };
// Gjeldende siffer: sif gir tallet, sg teksten med nuller til slutt («2,0»), mf med enhet i en formel, mt i vanlig tekst
const sif = (x, n = 2) => x ? +x.toPrecision(n) : 0, sg = (x, n = 2) => x ? tall(sif(x, n), max(0, n - 1 - floor(log10(abs(sif(x, n))) + 1e-9))) : "0";
const mf = (x, e, n = 2) => sg(x, n) + "\\,\\text{" + e + "}", mt = (x, e, n = 2) => sg(x, n) + "\u00a0" + e, tf0 = (x, e) => tall(x) + "\\,\\text{" + e + "}";
const SIFF = ["", "ett gjeldende siffer", "to gjeldende siffer", "tre gjeldende siffer", "fire gjeldende siffer"];
// Regneoppgave: spørsmål, svar, enhet og utregningen linje for linje. feil: [[galt svar, melding]]. Tåler litt avrunding underveis (1,5 %). eks: svaret går opp, og sifrene nevnes ikke
const regn1 = (sp, x, enhet, linjer, { n = 2, feil = [], t, eks = false, ...m } = {}) => {
  const s = eks ? +x.toPrecision(6) : sif(x, n), st = eks ? 0 : 10 ** (floor(log10(abs(s)) + 1e-9) - n + 1), tol = eks ? abs(s) * .004 : max(.6 * st, .015 * abs(x)), hvis = {};
  for (const [v, b] of feil) if (isFinite(v) && abs(v - s) > tol) hvis[tall(sif(v, max(n, 2)))] = b;
  return { type: "tall", sp: eks ? sp : `${sp} Svar med ${SIFF[n]}.`, svar: s, enhet, tol: +(tol * 1.002).toPrecision(4), ...(Object.keys(hvis).length ? { hvis } : {}), losning: [{ t: t || `Skriv opp formelen, sett inn tallene med enheter og regn ut. Svaret er **${eks ? tall(s) : sg(s, n)} ${enhet}**.`, f: F.steg(linjer) }], ...m };
};
const st = (t, ...l) => ({ t, f: F.steg(l) }), vO = (sp, svar, feil, losning, m = {}) => ({ type: "valg", sp, svar, feil, losning, ...m });
const delRen = t => t.replace(/-\n/g, "").replace(/\n/g, " ");
// Oppgaver om delene på en tegning: trykk på delen, finn delen som passer til forklaringen, eller navngi delen med spørsmålstegn
const paaBilde = (b, nokler, o = {}) => (r, n) => {
  const D = BILDER[b].deler, l = nokler || Object.keys(D), k = r.av(l), navn = delRen(D[k][0]), q = r.tall(), los = `**${stor(navn)}**: ${D[k][3]}`;
  if (q < .34 && !o.bareSpor) return { type: "trykk", bilde: b, blant: l, svar: k, sp: `Trykk på **${navn}**.`, hint: "Tenk på hva delen gjør, og hvor den da må være.", losning: los };
  if (q < .67 && !o.bareSpor) return { type: "trykk", bilde: b, blant: l, svar: k, sp: `Trykk på delen som passer til forklaringen:\n\n«${D[k][3]}»`, hint: "Hva er nøkkelordet i forklaringen?", losning: los };
  return { type: "valg", sp: o.sp || "Hva heter delen med spørsmålstegn?", fig: F.bilde(b, { spor: k }), svar: navn, feil: r.trekk([...new Set(l.filter(x => x !== k).map(x => delRen(D[x][0])))].filter(x => x !== navn), 3), hint: "Hva gjør denne delen? Følg det som skjer på tegningen.", losning: los };
};
// Modelloppgave: «riktig» er en innstilling som løser den. Målet er verdien der, med litt slakk til hver side
const simO = (id, sp, start, riktig, nokkel, slakk, losning, m = {}) => { const S = SIM[id], v = S.verdi({ ...S.start, ...start, ...riktig })[nokkel]; return { type: "sim", sim: id, sp, start, vis: Object.keys(riktig), maal: { [nokkel]: [+(v - slakk).toPrecision(6), +(v + slakk).toPrecision(6)] }, riktige: riktig, losning, ...m }; };
const yf = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), RR = rader(o.R), AA = rader(o.A), Y = rader(o.Y), M = rader(o.M), RA = rader(o.rask), FIG = o.F || {}, TL = (o.L || []).map(x => ({ ...x, Q: rader(x.Q) }));
  const S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => abs(g - n) < 2));
  const lagQ = (r, [sp, svar, feil, los, hint, fig]) => { const hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || (fl ? HINT.flervalg : o.tips), losning: los, fig: fig ? FIG[fig]() : undefined }; };
  const L = {
    q: (r, n) => lagQ(r, r.av(paa(Q, n)).slice(1)),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k), los = u => u.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })); return k === 1 ? { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), hint: "Sjekk hver påstand mot det du vet. Hva er byttet om eller overdrevet?", losning: los(f.slice(0, 3)) } : { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), hint: "Let etter ord som «alltid», «bare» og «aldri», og sjekk om noe er byttet om.", losning: los(f) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall(), hint = "Stryk det som ikke kan passe. Hva er kjernen i forklaringen?";
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], hint: `Det begynner på «${x[1][0]}» og har ${x[1].length} bokstaver.`, losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), hint, losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), hint, hvis: Object.fromEntries(andre.map(y => [y[2], `Det er forklaringen på «${y[1]}».`])), losning: los };
    },
    r: (r, n) => { const x = r.av(paa(RR, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(AA, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som gjør teksten riktig.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.map(t => ({ t: `**${t[0]}** → ${s.k[t[1]]}.${t[2] ? " " + pkt(stor(t[2])) : ""}` })) };
    },
    l: (r, n) => { const x = r.av(TL.filter(t => t.g.includes(n))), q = r.trekk(x.Q, Math.min(x.Q.length, 3)).sort((a, b) => x.Q.indexOf(a) - x.Q.indexOf(b)); return { passasje: { tittel: x.tittel, tekst: x.tekst, fig: x.fig ? x.fig() : undefined }, deler: q.map(y => { const d = lagQ(r, y); return { ...d, hint: y[4] || "Finn stedet i teksten som handler om dette, og les det en gang til." }; }) }; }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.4, "p", nar(P, n)], [n < 3 ? 1.7 : 1, "b", B], [1, "r", paa(RR, n)], [1, "a", paa(AA, n)], [1, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.4, "s", S.filter(s => s.g.includes(n))], [1.2, "l", TL.filter(t => t.g.includes(n))]].filter(x => x[2].length).map(x => [x[0] * ((o.vekt || {})[x[1]] ?? 1), L[x[1]]]).concat((o.X || []).filter(x => String(x[0]).includes(n)).map(x => [x[1], x[2]]));
  ferdighet({ id: "nfy-" + o.id, fag: "natur", trinn: 11, kap: o.kap || "Naturfag", navn: o.navn, ikon: o.ikon, om: o.om, forklar: o.forklar, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje ? d : { ...d, hint: d.hint || HINT[d.type] || "Stryk først de svarene du er sikker på er feil." }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};

/* ============================== 8. MIKROORGANISMER (helse- og oppvekstfag, restaurant- og matfag) ============================== */
// Bakterier som deler seg jevnt: antallet etter n delinger
const dobl = (r, o = {}) => { const T = r.av(o.T || [20, 30]), n = r.hel(o.fra || 3, o.til || 8), N = r.av([100, 200, 500, 1000]), t = T * n, x = N * 2 ** n; return { T, n, N, t, x, tid: t % 60 ? `${t} minutter` : t === 60 ? "1 time" : `${t / 60} timer` }; };

yf({
  id: "mikroorganismer", kap: "Mikroorganismer", navn: "Mikrober og kroppen", ikon: "🦠", om: "Helse- og oppvekstfag. Bakterier, virus og sopp: når de hjelper, og når de gjør oss syke.",
  tips: "Er det en bakterie, et virus eller en sopp? Det avgjør behandlingen.",
  F: { ba: () => F.bilde("bakterie", { navn: true }), vi: () => F.bilde("virus", { navn: true }), fo: () => F.bilde("forsvar", { navn: true }), re: () => F.bilde("resistens", { navn: true }), va: () => F.bilde("vaksine", { navn: true }) },
  forklar: () => [
    { t: "**Mikroorganismer**, eller mikrober, er så små at vi ikke ser dem med øyet. De fleste er ufarlige, og mange er nyttige. I og på kroppen din bor det omtrent like mange bakterier som du har egne celler. Likevel veier de til sammen bare rundt 200 gram, fordi de er så små." },
    { t: "Se på størrelsene. En **bakterie** er en hel celle. Et **virus** er mye mindre og er ingen celle: Det må inn i en levende celle for å lage flere. **Sopp**, som gjær og mugg, har celler med kjerne.", f: F.bilde("storrelser", { utforsk: true }) },
    { t: "En bakterie har ikke cellekjerne, men en vegg rundt seg. Den kan dele seg i to så ofte som hvert 20. minutt når forholdene er gode. Trykk på delene.", f: F.bilde("bakterie", { utforsk: true }) },
    { t: "**Normalfloraen** er mikrobene som alltid bor på hud, i munn og i tarm. De bryter ned fiber, lager noen vitaminer og tar plassen fra dem som gjør oss syke. Blir den forstyrret, for eksempel av antibiotika, kan du få diaré eller sopp." },
    { t: "Kroppen har et forsvar i flere lag. Først hud, slim og magesyre. Slipper noe inn, tar hvite blodceller over. I arbeid med syke, eldre og små barn er det viktig å vite at deres forsvar ofte er svakere.", f: F.bilde("forsvar", { utforsk: true }) },
    { t: "En **vaksine** lar immunforsvaret øve uten at du blir syk. Når den ekte mikroben kommer, går forsvaret fort i gang. Vaksiner gir også beskyttelse til andre, for færre kan smitte videre.", f: F.bilde("vaksine", { navn: true }) },
    { t: "**Antibiotika** virker på bakterier, ikke på virus. Derfor hjelper de ikke mot forkjølelse og influensa. Brukes de for ofte, overlever de bakteriene som tåler medisinen. Det heter **resistens**, og kan gjøre vanlige infeksjoner vanskelige å behandle.", f: F.bilde("resistens", { utforsk: true }) },
    { t: "Hva kan du gjøre? Ha god håndhygiene, ta vaksinene du får tilbud om, bruk antibiotika bare når legen sier det, og ta dem slik legen har bestemt. I Norge er det lite resistens sammenlignet med mange land, men antallet tilfeller med MRSA var i 2025 det høyeste som er registrert (FHI)." }
  ],
  Q: `
1 # Hva er **ikke** en levende celle? # Et virus # En bakterie|En gjærsopp|En hvit blodcelle # Et virus består av arvestoff i et skall. Det må inn i en celle for å formere seg.
1 # Hva heter mikrobene som alltid bor på og i en frisk kropp? # Normalfloraen # Influensa|Antistoffer|Hormoner # De hjelper oss og tar plassen fra farlige mikrober.
1 # Hvilke sykdommer skyldes virus? # Influensa|Forkjølelse # Fotsopp ~ Den skyldes sopp.|Karies ~ Den skyldes bakterier. # Virus kan ikke behandles med antibiotika.
12 # Hvilken del av bakterien gir den form? # Celleveggen # DNA i en ring|Flagellen|Ribosomene # Noen antibiotika virker nettopp ved å ødelegge veggen. Våre celler har ikke en slik vegg. # Hva er det stive skallet? # ba
2 # Hva virker antibiotika på? # Bakterier # Virus|Alle mikrober|Allergi # Virus har ikke de delene som antibiotika angriper.
2 # Hvor i kroppen er det flest mikrober? # I tykktarmen # I hjertet ~ Der skal det ikke være noen.|I blodet|I lungene # Der er det næring, fuktighet og lite oksygen.
2 # Hva gjør en vaksine? # Trener immunforsvaret # Dreper viruset du har i kroppen nå|Gir kroppen vitaminer|Fjerner normalfloraen # Kroppen lager hukommelsesceller som kjenner igjen mikroben.
2 # Hvilket forsvar møter mikrobene som du svelger? # Magesyren # Tårene|Huden|Flimmerhårene # Den er så sur at de fleste mikrober dør. # Hva finner du i magen? # fo
23 # Hva skjer etter den andre vaksinedosen? # Svaret blir sterkere og varer lengre # Kroppen glemmer den første dosen|Mikroben formerer seg|Immunforsvaret slutter å virke # Hukommelsescellene kjenner igjen stoffet, så det går fortere. # Sammenlign de to toppene. # va
3 # Hvorfor kan du få diaré av en antibiotikakur? # Den dreper også gode bakterier i tarmen # Den gir tarmen for mye vann|Den gjør magesyren basisk|Den er et virus # Når normalfloraen blir mindre, får andre mikrober bedre plass.
3 # Hvorfor får eldre på sykehjem lettere alvorlige infeksjoner? # Immunforsvaret er svakere, og mange har sår eller kateter # De har flere bakterier i maten|Vaksiner er forbudt for eldre|De spiser for sjelden # Derfor er smittevern en viktig del av jobben, også når du selv er bare litt syk.
3 # Hvorfor hjelper såpe mot koronavirus og influensavirus? # Såpen ødelegger fetthinnen rundt viruset # Såpen gjør viruset større|Såpen gir viruset for mye vann|Viruset liker ikke lukten # Viruset faller fra hverandre. Virus uten hinne, som norovirus, tåler mer, og da er det skyllingen som er viktigst. # Hva er ytterst på det runde viruset? # vi
3 # Hva er riktig om **resistens**? # Bakterien tåler medisinen, ikke mennesket # Kroppen er blitt vant til medisinen ~ Det er bakterien som er endret.|Medisinen er blitt for gammel|Viruset er blitt til en bakterie # Arvestoffet i bakterien er endret, og endringen går videre når den deler seg.
34 # En kjent sier: «Jeg er forkjølet og vil ha antibiotika.» Hva er det beste svaret? # Forkjølelse skyldes virus, så det hjelper ikke # Ta litt av det jeg har igjen fra i fjor | Ja, for antibiotika virker på alt | Nei, for antibiotika er forbudt i Norge # Blir personen mye dårligere eller får pustevansker, må lege vurdere. Del aldri medisiner.
4 # Ti av tolv barn i en barnehage får oppkast på to dager. Hva passer best? # Norovirus # Karies|Fotsopp|Pollenallergi # Det smitter svært lett og kommer brått. God håndvask og at syke holder seg hjemme, stopper det.
4 # Hvorfor er det viktig at mange i et samfunn er vaksinert mot meslinger? # Da finner ikke viruset nok folk å smitte # Da blir viruset til en bakterie|Da trengs det ikke leger|Da får barna sterkere bein # Meslinger er svært smittsomt. De som ikke kan ta vaksinen, blir beskyttet av de andre.
4 # En bakterie og et virus gir begge lungebetennelse. Hvorfor vil legen vite hvilken det er? # Behandlingen er ulik # Virus er alltid farligst|Bakterier gir aldri feber|Det er bare av interesse for forskere # Er det bakterier, kan antibiotika hjelpe. Er det virus, må kroppen klare det, noen ganger med andre medisiner.
45 # Bare 1 av 1 000 000 bakterier er resistent før kuren. Etter kuren er nesten alle resistente. Hva har skjedd? # De andre døde, og de resistente fikk plass # Medisinen lærte bakteriene å tåle den, én for én ~ Bakterier lærer ikke. De som tilfeldigvis tålte det, overlevde.|Antibiotikaen ble til mat|Bakteriene ble til virus # Det er naturlig utvalg som skjer raskt. # Følg de få som tåler medisinen. # re
5 # To pasienter får hver sin kur. A har virus og B har bakterier. Begge er friske etter en uke. Kan vi si at medisinen hjalp A? # Nei, for A ville trolig blitt frisk uansett # Ja, for A ble frisk etter å ha tatt medisinen | Ja, for begge brukte like lang tid på det | Nei, for ingen blir friske på en uke # At noe skjer **etter** noe annet, betyr ikke at det skjer **på grunn av** det. En kontrollgruppe uten medisin ville vist det.
5 # Et sykehjem ser at tilfellene av urinveisinfeksjon går ned etter bedre rutiner ved stell. Hva må de sjekke før de konkluderer? # Om noe annet også ble endret samtidig # Om bakteriene er blitt snillere mot pasientene | Om pasientene liker de nye rutinene bedre | Om det er flere vinduer i bygget enn før # Kanskje fikk de nye pasienter, eller målte på en annen måte. Sammenlign med en avdeling uten endring.
5 # Noen foreslår å vaske alt i hjemmet med desinfeksjonsmiddel hver dag. Hva er mest riktig? # Vanlig renhold holder i et friskt hjem # Alle mikrober bør fjernes, for de er farlige|Støvsuging er forbudt når du har mikrober|Vask er bortkastet # Desinfeksjon brukes målrettet, for eksempel når noen har norovirus. Unødvendig bruk belaster helse og miljø.`,
  P: `
1 # De fleste mikrober er ufarlige. # Alle mikrober gjør oss syke.
1 # Virus må inn i en celle for å formere seg. # Virus deler seg i to av seg selv, som bakterier.
2 # Antibiotika virker ikke på forkjølelse. # Antibiotika virker på forkjølelse.
2 # Gode bakterier i tarmen bryter ned fiber. # Tarmen er helt ren hos friske mennesker.
3 # Vaksiner gir hukommelsesceller. # Vaksiner er en type antibiotika.
3 # Resistens er en egenskap hos bakterien. # Resistens betyr at pasienten er blitt immun mot medisinen.
4 # Immunforsvaret er ofte svakere hos eldre og små barn. # Alle har like sterkt immunforsvar.
4 # Jo mer antibiotika som brukes, jo mer resistens får vi. # Mye bruk av antibiotika gjør at bakteriene blir borte for godt.
5 # At noen blir friske etter en medisin, beviser ikke at den virket. # Blir du frisk etter en medisin, var det alltid medisinen.`,
  B: `
1 # bakterie # encellet organisme uten cellekjerne # =
1 # virus # arvestoff i et skall som må inn i en celle for å formere seg # =
2 # normalflora # mikrobene som alltid lever på og i oss # =|normalfloraen
2 # antibiotika # medisin som virker mot bakterier # =
3 # resistens # at bakterier tåler en medisin # =|antibiotikaresistens
3 # antistoff # protein som fester seg til en bestemt mikrobe # =|antistoffer
4 # flokkimmunitet # at så mange er immune at smitten stopper opp # =
4 # inkubasjonstid # tiden fra du blir smittet til du blir syk # =`,
  R: `
12 # Sett fra **minst** til **størst**. # atom | virus | bakterie | dyrecelle | maur # Omtrent 0,1 nm, 100 nm, 1–2 µm, 10–30 µm og en halv centimeter.
345 # Sett hendelsene ved antibiotikaresistens i rekkefølge. # En bakterie får tilfeldig en endring | Pasienten får antibiotika | De vanlige bakteriene dør | De resistente formerer seg | Smitten går videre til andre # Endringen kommer først. Medisinen skaper den ikke, men sorterer ut dem som har den.`,
  A: `
12 # Koble sykdommen til årsaken. # fotsopp = sopp | influensa = virus | karies = bakterier som lager syre | borreliose = bakterier fra flått #
345 # Koble forsvaret til det det gjør. # huden = stenger mikrobene ute | magesyren = dreper det du svelger | eteceller = spiser bakterier | antistoffer = fester seg til mikroben | hukommelsesceller = husker mikroben i årevis #`,
  Y: `
23 # En [bakterie|sopp|vaksine] har ikke cellekjerne. Et [virus|dyr|antistoff] er ikke en celle i det hele tatt. # Sopp har cellekjerne, slik som dyr og planter.
45 # Antibiotika [dreper|lager|styrker] bakterier som ikke tåler medisinen. De som blir igjen, er [resistente|svake|døde], og de får mer [plass|medisin|oksygen]. # Derfor øker andelen resistente når antibiotika brukes mye.`,
  M: `
34 # Trykk på utsagnene som er **feil**. # Vaksiner trener immunforsvaret. | *Antibiotika virker på influensa. | Huden er en del av forsvaret. | *Alle bakterier er farlige. # Influensa er et virus, og de fleste bakterier er ufarlige eller nyttige.`,
  S: [{ g: "123", sp: "Nyttig eller skadelig for kroppen?", k: ["Nyttig", "Skadelig"], hint: "Gjør mikroben en jobb for oss, eller gjør den oss syke?", t: `
0 # Tarmbakterier som bryter ned fiber
0 # Bakterier på huden som holder andre borte
0 # Tarmbakterier som lager vitamin K
1 # Norovirus
1 # Salmonella
1 # Influensavirus
1 # Bakterier i et sår som er rødt og varmt` },
    { g: "345", sp: "Bakterie, virus eller sopp?", k: ["Bakterie", "Virus", "Sopp"], hint: "Tenk på om antibiotika kan hjelpe.", t: `
0 # Årsaken til tuberkulose
0 # MRSA
0 # Salmonella
1 # Årsaken til meslinger
1 # Norovirus
1 # Influensa
2 # Trøske i munnen
2 # Gjær
2 # Mugg på brødet` }],
  X: [[123, .9, paaBilde("bakterie")], [234, .6, paaBilde("forsvar")], [345, .5, paaBilde("resistens")],
    [345, 1, r => { const { T, n, N, t, x, tid } = dobl(r); return regn1(`En bakterie deler seg hvert ${T}. minutt. Du starter med ${tall(N)} bakterier. Hvor mange er det etter ${tid}, hvis alle overlever?`, x, "bakterier", [R`n=\frac{${t}}{${T}}=${n}`, R`${tall(N)}\cdot 2^{${n}}=${tall(x)}`], { eks: true, feil: [[N * 2 * n, "Antallet **dobles** hver gang. Du må gange med 2 flere ganger etter hverandre."], [N * n, "Finn antall delinger, og doble så mange ganger."]], hint: "Hvor mange delinger rekker den?" }); }]],
  rask: `
Minste av disse # virus # bakterie|sopp|dyrecelle
Antibiotika virker på # bakterier # virus|allergi|sopp
Influensa skyldes # virus # bakterier|sopp|kulde
Gode mikrober på og i oss # normalflora # antistoff|resistens|hormoner
Trener immunforsvaret # vaksine # antibiotika|plaster|vitaminer
Bakterien tåler medisinen # resistens # immunitet|allergi|feber`
});

yf({
  id: "smittevern", kap: "Mikroorganismer", navn: "Smitteveier og smittevern", ikon: "🧤", om: "Helse- og oppvekstfag, og nyttig i salong og kjøkken. Hvordan smitte sprer seg, og hvordan du stopper den.",
  tips: "Hvordan kom mikroben hit, og hvor kan kjeden brytes?",
  F: { sm: () => F.bilde("smitte", { navn: true }), kj: () => F.flyt(["Smittekilde", "Vei ut", "Smittevei", "Vei inn", "Mottakelig person"], { d: 0 }), tab: () => F.tabell([["Uke", "Syke på avdelingen", "Målt håndhygiene"], ["1", "9", "52 %"], ["2", "6", "70 %"], ["3", "3", "84 %"], ["4", "3", "85 %"]]) },
  forklar: () => [
    { t: "For at noen skal bli smittet, må en hel **smittekjede** henge sammen: en smittekilde, en vei ut, en smittevei, en vei inn, og en person som kan bli syk. Bryter du **ett** ledd, stopper smitten.", f: F.flyt(["Smittekilde", "Vei ut", "Smittevei", "Vei inn", "Mottakelig person"], { d: 0 }) },
    { t: "De vanligste smitteveiene er **dråper**, **kontakt** (hender, utstyr, dørhåndtak) og **mat og vann**. Noen få sykdommer smitter med luft over lengre avstand, og noen gjennom blod. Trykk på figuren.", f: F.bilde("smitte", { utforsk: true }) },
    { t: "**Håndhygiene** er det viktigste enkelttiltaket. I helsetjenesten bruker de mest **hånddesinfeksjon** med alkohol, fordi det går fort og virker på de fleste mikrober. Er hendene synlig skitne, må du vaske med såpe og vann. Ved omgangssyke er vask best dokumentert.", f: F.tabell([["Når?", "Hvorfor?"], ["før kontakt med pasienten", "beskytte pasienten"], ["før rene oppgaver", "for eksempel før sårstell"], ["etter kontakt med kroppsvæsker", "beskytte deg selv"], ["etter kontakt med pasienten", "ikke ta smitten videre"]]) },
    { t: "**Hansker** brukes når du kan komme i kontakt med kroppsvæsker, sår eller slimhinner. De er ikke en erstatning for håndhygiene. Bytt mellom hver pasient, og desinfiser hendene når de er av. I 2026 anbefaler FHI å bruke hansker sjeldnere, for unødvendig bruk kan gi mer smitte." },
    { t: "**Tid og temperatur** betyr mye også her. Mikrober på en benk kan leve i timer eller dager, og i mat kan de bli mange. Modellen starter med 1 000 bakterier. Se hvor mange det kan bli på 12 timer.", f: F.sim("bakterievekst", { temp: 37, mat: "mye" }) },
    { t: "Skitten vask holdes unna den rene. Du går alltid **fra rent til urent**: Begynn med det reneste, og ta det mest skitne til slutt. Fjern skitten før du desinfiserer, for middelet virker dårlig på skitt." },
    { t: "Er du syk? Har du hatt **oppkast eller diaré**, bør du ikke jobbe med mat eller pasienter før det har gått **48 timer** etter at du ble frisk. Du kan smitte selv om du føler deg fin." },
    { t: "I salongen gjelder det samme: Rent håndkle til hver kunde, rengjorte og desinfiserte kammer, kniver og sakser, og nye blad der huden kan bli skåret. Stikker du deg på noe med blod på: Vask såret med såpe og rennende vann, og kontakt lege samme dag." }
  ],
  Q: `
1 # Hva er det viktigste enkelttiltaket mot smitte på jobb? # Håndhygiene # Vitaminpiller|Å holde pusten|Å bruke samme hansker hele dagen # Hendene er den vanligste veien mellom folk, utstyr og mat.
1 # Hvor bør du hoste når du ikke har papir? # I albuen # I hendene ~ Da tar du smitten med til neste håndtak.|Rett ut i rommet|I kaffekoppen # Papir er best, men albuen er bedre enn hånda.
1 # Hvor lenge etter omgangssyke bør du vente før du lager mat til andre? # 48 timer etter at du ble frisk # Til feberen er borte ~ Du kan smitte etterpå.|En time|En måned # Norovirus skilles ut også etter at du føler deg bra.
12 # Hvilket ledd i smittekjeden bryter du når du vasker hendene? # Smitteveien # Smittekilden|Den mottakelige personen|Ingen av dem # Hendene frakter mikrobene videre. # Hvor er hånda i kjeden? # kj
2 # Når skal du bruke hansker i stell? # Når du kan ta på kroppsvæsker # Alltid, hele dagen|Aldri|Bare når du fryser # Bytt mellom hver pasient, og vask eller desinfiser hendene etterpå.
2 # Hvilke av disse er kontaktsmitte? # Smitte fra et dørhåndtak|Smitte fra en delt kam # Smitte fra et nys rett i ansiktet ~ Det er dråper.|Smitte fra vann i en brønn # Mikrobene flyttes med hender eller utstyr.
2 # Hva kommer først når et bord er skittent og skal desinfiseres? # Vaske bort skitten # Spraye på desinfeksjon|Tørke med tørt papir|Vente til neste dag # Skitt beskytter mikrobene, så middelet når ikke inn til dem.
2 # Hvor lenge bør du vaske hendene med såpe? # 40–60 sekunder # 2 sekunder|5 minutter|Til vannet er kaldt # Husk tommelen, mellom fingrene og fingertuppene. # Hva sier delen som heter «vask hendene»? # sm
23 # Hva viser tabellen tydeligst? # Flere med god håndhygiene, færre syke # Flere syke gir mer håndhygiene|Antallet syke er helt likt|Ingen er syke # Husk at tabellen viser en sammenheng. Andre ting kan også ha endret seg. # Les tallene nedover. # tab
3 # Hvorfor skal hendene desinfiseres også **etter** at hanskene er av? # Hansker kan ha små hull, og hendene kan bli skitne når du tar dem av # Hansker gir allergi mot vann|Hendene blir varme av hansker|Desinfeksjon gjør hanskene rene # Hansker er et tillegg til håndhygiene.
3 # Hvorfor går vi fra **rent til urent** når vi vasker? # Så skitten ikke dras til det som var rent # For at vannet skal være varmt lengst|For at det skal gå fortere|For å spare hansker # Begynn med det reneste og avslutt med toalett og avløp.
3 # Hvorfor kan utstyr som ser rent ut, likevel smitte? # Mikrober er for små til å ses # Rene ting tiltrekker virus|Plast lager bakterier|Mikrober er gjennomsiktige bare på natta # Derfor trengs faste rutiner, ikke bare øyemål.
3 # Hvorfor sier vi at hansker kan gi **mer** smitte? # Folk tar på alt med de samme hanskene # Hansker lager mikrober | Hansker virker bare i kulde | Bakterier liker plast bedre enn hud # Skitne hansker flytter mikrober akkurat som skitne hender. Bytt og ta håndhygiene.
34 # Tre på en avdeling får omgangssyke. Hva stopper spredningen best? # Vaske hender med såpe, og holde syke fra hverandre # Åpne alle vinduer på vidt gap | Gi alle antibiotika | La de syke hjelpe til på kjøkkenet # Norovirus smitter med svært få virus. Renhold av toalett og kontaktpunkter er også viktig.
4 # En frisør kutter seg på en brukt barberkniv. Hva er riktig? # Vaske såret, og kontakte lege samme dag # Sette på plaster og glemme det ~ Blod kan smitte med for eksempel hepatitt B.|Suge ut blodet|Vente til neste uke for å se om det blir betent # Såpe og rennende vann først. Meld hendelsen, og finn ut hvordan den kan unngås.
4 # En pasient med svakt immunforsvar får besøk av noen som er litt forkjølet. Hva er best? # At den besøkende venter til de er friske # At pasienten holder seg våken|At besøket blir kort, men uten håndhygiene|At besøket kommer med mat i stedet # For friske er forkjølelse ufarlig, men ikke for alle.
4 # Hvorfor skal neglene være korte og uten ringer når du steller andre? # Det sitter mange mikrober under negler og ringer # Ringer leder strøm|Lange negler er forbudt i Norge|Det tar for lang tid å ta på hansker # Hånddesinfeksjon når heller ikke inn under ringen.
45 # En smitte har reproduksjonstall 3: Hver syk smitter tre nye. Hvor mange nye blir smittet i **fjerde** runde, når det starter med én? # 81 # 12|27|64 # 3, 9, 27, 81. Det er 3⁴.
5 # Avdeling A innførte bedre håndhygiene i uke 2. Samtidig ble tre pasienter skrevet ut. Hva kan du si om nedgangen i smitte? # Vi vet ikke sikkert hva som var årsaken # Håndhygiene er bevist som eneste årsak | Håndhygiene hadde ingen virkning | Pasientene var smittekilden, og det er bevist # To ting ble endret samtidig. Sammenlign med en annen avdeling, eller se på flere uker.
5 # I en barnehage er det mye oppkast en uke. Hva bør prioriteres dersom tiden er knapp? # Hender, toalett og kontaktpunkter # Vinduer, tak og lampetter i alle rom | Leker som ikke er i bruk | Uteområdet og sandkassa # Der går mest av smitten. Syke barn bør hjem og være hjemme i 48 timer etter at de er friske.
5 # Hvilket tiltak bryter smitteveien, men **ikke** gjør personen mindre mottakelig? # Hånddesinfeksjon # Vaksine|God søvn|Et variert kosthold # Vaksine, søvn og mat styrker mottakeren. Håndhygiene stopper mikroben på veien.`,
  P: `
1 # Hendene kan bære smitte selv om de ser rene ut. # Rene hender er aldri smittsomme hvis de ser fine ut.
1 # Host i papir eller albue. # Host i hånda, så er det trygt.
2 # Hansker erstatter ikke håndhygiene. # Med hansker trenger du ikke håndhygiene.
2 # Skitt skal bort før desinfeksjon. # Desinfeksjon virker best oppå skitt.
3 # Bryter du ett ledd i smittekjeden, stopper smitten. # Alle leddene i smittekjeden må brytes.
3 # Du kan smitte etter at symptomene er borte. # Når du føler deg frisk, kan du aldri smitte andre.
4 # Vask fra rent til urent. # Begynn med toalettet, og ta kjøkkenbenken til slutt.
4 # Kammer og sakser skal rengjøres og desinfiseres mellom kunder. # Det holder å riste håret av kammen mellom kundene.
5 # Flere tiltak sammen virker bedre enn ett alene. # Ett tiltak er alltid nok hvis det er strengt.`,
  B: `
1 # smittekilde # der mikroben kommer fra # =
1 # smittevei # måten mikroben flytter seg på # =
2 # håndhygiene # å vaske eller desinfisere hendene # =
2 # dråpesmitte # smitte med små dråper fra hoste og nys # =
3 # desinfeksjon # å drepe mikrober på hud eller gjenstander # =
3 # kontaktpunkt # noe mange tar på, som dørhåndtak # =|kontaktpunkter
4 # isolering # å holde en smittet person for seg selv # =
4 # krysskontaminering # at mikrober flyttes fra noe skittent til noe rent # =|kryssmitte`,
  R: `
12 # Sett håndvasken i rekkefølge. # Ta av ringer og klokke | Fukt hendene | Gni inn såpen overalt | Skyll | Tørk med rent papir # Bruk papiret til å stenge krana.
345 # Du skal vaske et bad på sykehjemmet. Sett i rekkefølge. # Ta på hansker | Speil og servant | Dusj | Toalettet | Ta av hansker og desinfiser hendene # Fra rent til urent. Bytt klut mellom sonene.`,
  A: `
12 # Koble tiltaket til smitteveien det stopper. # hoste i albuen = dråper | vaske hender = kontakt | koke vannet = vann | varme maten godt = mat #
345 # Koble situasjonen til riktig tiltak. # synlig skitne hender = såpe og vann | rene hender mellom to pasienter = hånddesinfeksjon | kontakt med blod = hansker | omgangssyke hos deg = være hjemme i 48 timer etterpå | brukt saks i salongen = rengjøre og desinfisere #`,
  Y: `
23 # Hånddesinfeksjon virker dårlig når hendene er [synlig skitne|tørre|varme]. Da må du bruke [såpe og vann|hansker|parfyme]. # Alkohol løser ikke opp skitten.
45 # Smittekjeden kan brytes ved å isolere [smittekilden|vaksinen|såpen], stoppe smitteveien eller gjøre personen mindre [mottakelig|sulten|varm], for eksempel med vaksine. # Ett brudd er nok, men flere tiltak er tryggere.`,
  M: `
34 # Trykk på det som **øker** faren for smitte. # Hun byttet hansker mellom pasientene. | *Han svarte på telefonen med brukte hansker. | De luftet rommet. | *Hun brukte samme klut på toalettet og servanten. # Hansker og kluter flytter mikrober når de brukes flere steder.`,
  S: [{ g: "123", sp: "Hvilken smittevei er det?", k: ["Dråper", "Kontakt", "Mat og vann"], hint: "Gjennom lufta fra en som hoster, via hender og ting, eller med noe du svelger?", t: `
0 # En kollega nyser mot deg
0 # En syk snakker rett opp i ansiktet ditt
1 # Et dørhåndtak
1 # En delt mobil
1 # Skitne hansker på et rekkverk
2 # Kylling som er rå inni
2 # Vann fra en forurenset brønn` },
    { g: "345", sp: "Hvilket ledd i kjeden bryter tiltaket?", k: ["Smittekilden", "Smitteveien", "Mottakeren"], hint: "Er det den syke, veien mellom, eller den som kan bli syk?", t: `
0 # Den syke er hjemme
0 # Maten som er forurenset, kastes
1 # Håndvask
1 # Desinfisere saksen
1 # Bytte klut mellom rommene
2 # Vaksine
2 # Få nok søvn over tid` }],
  X: [[123, .8, paaBilde("smitte", ["draaper", "beroring", "vask", "albue"])],
    [345, 1, r => { const R0 = r.av([2, 3, 4]), n = r.hel(2, R0 === 2 ? 6 : 4), x = R0 ** n; return regn1(`Hver syk smitter ${R0} nye i hver runde. Det starter med én syk. Hvor mange **nye** blir smittet i runde ${n}?`, x, "personer", [R`${R0}^{${n}}=${tall(x)}`], { eks: true, feil: [[R0 * n, "Du ganget. Antallet ganges med tallet **i hver runde**."]], hint: "Runde 1 gir " + R0 + " nye." }); }]],
  rask: `
Viktigste tiltak mot smitte # håndhygiene # hansker hele dagen|vitaminer|stillhet
Host i # albuen # hånda|lufta|jakka til kollegaen
Etter omgangssyke, vent # 48 timer # 4 timer|en uke uten vann|ingen tid
Synlig skitne hender # såpe og vann # sprit|papir|hansker
Vask fra # rent til urent # urent til rent|topp til side|kaldt til varmt
Smitte via dørhåndtak # kontakt # dråper|mat|vann`
});

yf({
  id: "mattrygghet", kap: "Mikroorganismer", navn: "Trygg mat på kjøkkenet", ikon: "🍗", om: "Restaurant- og matfag. Temperatur, hygiene, allergener og internkontroll.",
  tips: "Hvor lenge har maten vært i den farlige sonen?",
  F: { so: () => F.tabell([["Temperatur", "Hva skjer med bakteriene?"], ["over 70 °C", "de fleste dør raskt"], ["60 °C", "ingen vekst, nok til varmholding"], ["8–60 °C", "vokser, fortest rundt 37 °C"], ["4 °C", "vokser svært sakte"], ["−18 °C", "vokser ikke, men dør heller ikke"]]), te: () => F.termometer(4), ne: () => F.graf({ x: [0, 6], y: [0, 80], b: 300, h: 210, steg: 1, stegY: 20, xnavn: "timer", ynavn: "°C", f: [{ f: x => 5 + 70 * Math.exp(-1.6 * x), farge: "bla", til: 4.5 }, { f: x => 20 + 55 * Math.exp(-.28 * x), farge: "rod" }] }) },
  forklar: () => [
    { t: "Kokken har et stort ansvar: Hundrevis av gjester stoler på at maten er trygg. De fleste matforgiftninger skyldes fire feil: for lite varme, for langsom nedkjøling, blanding av rått og ferdig, og mat laget av noen som er syke." },
    { t: "**Temperatur** er det viktigste verktøyet. Mellom omtrent 8 og 60 °C kan bakteriene vokse raskt. Prøv modellen og finn ut hvor de vokser fortest, hvor de står stille, og hvor de dør.", f: F.sim("bakterievekst", { temp: 20, mat: "mye" }) },
    { t: "Husk tallene: **Kjøleskap** 4 °C eller kaldere. **Varmholding** over 60 °C. **Oppvarming** til over 70 °C i kjernen. **Frys** −18 °C. Frysing dreper ikke bakteriene, den setter dem på pause.", f: F.tabell([["Temperatur", "Hva skjer med bakteriene?"], ["over 70 °C", "de fleste dør raskt"], ["60 °C", "ingen vekst, nok til varmholding"], ["8–60 °C", "vokser, fortest rundt 37 °C"], ["4 °C", "vokser svært sakte"], ["−18 °C", "vokser ikke, men dør heller ikke"]]) },
    { t: "**Nedkjøling** er den vanligste fella. En stor gryte med gryterett er varm i timevis midt inni. Regelen er fra 60 til 10 °C innen **to timer**. Del maten i små, lave former, bruk kaldtvannsbad eller blåsekjøl. Blå kurve i grafen er delt i små former, rød er en stor gryte på benken.", f: F.graf({ x: [0, 6], y: [0, 80], b: 300, h: 210, steg: 1, stegY: 20, xnavn: "timer", ynavn: "°C", f: [{ f: x => 5 + 70 * Math.exp(-1.6 * x), farge: "bla", til: 4.5 }, { f: x => 20 + 55 * Math.exp(-.28 * x), farge: "rod" }] }) },
    { t: "Noen bakterier lager **gift** eller **sporer**. Ris og pasta som står varmt, kan få giften til *Bacillus cereus*. Gule stafylokokker fra sår på hendene lager også gift. Disse giftene tåler koking, så **ny oppvarming redder ikke maten**. Da må den kastes." },
    { t: "**Kryssmitte** er når bakterier flyttes fra rå til ferdig mat, med hender, kniv eller fjøl. Bruk ulike fjøler, vask hendene ofte, og legg rått kjøtt **nederst** i kjøleskapet, så det ikke drypper. Kyllingen skal ikke skylles, for det spruter bakterier rundt." },
    { t: "**Allergener** kan være livsfarlige i små mengder. Serveringssteder skal opplyse **skriftlig** om 14 allergener, blant annet egg, melk, gluten, nøtter og skalldyr. Er du usikker på innholdet, sier du det og sjekker. Du gjetter aldri. Blir en gjest hoven eller får pustevansker: Ring 113." },
    { t: "**Internkontroll** er å skrive ned hva som kan gå galt, hvordan dere hindrer det, og hva dere gjør når det skjer. Stegene der dere må ha kontroll, som temperaturen i kjernen, heter **kritiske styringspunkter**. Metoden kalles HACCP.", f: F.flyt(["Finn farene", "Velg de kritiske punktene", "Sett en grense", "Mål og skriv ned", "Rett opp når noe er feil"], { d: 0 }) }
  ],
  Q: `
1 # Hvilken temperatur bør kjøleskapet på et kjøkken ha? # 4 °C eller kaldere # 10 °C ~ Der vokser mange bakterier raskt.|20 °C|−18 °C # Ved 4 °C vokser de fleste bakteriene svært sakte.
1 # Hvor bør rå kylling ligge i kjøleskapet? # Nederst # Øverst|Over salaten|I døra # Da kan ikke kjøttsaften dryppe ned på mat som ikke skal stekes.
1 # Hva skjer med bakterier når maten blir frosset? # De slutter å vokse # Alle dør ~ De våkner når maten tiner.|De blir til virus|De vokser fortere # Frysing er en pauseknapp.
12 # I hvilket område vokser bakteriene raskest? # 8–60 °C # Over 70 °C|Under 4 °C|Ved −18 °C # Romtemperatur er midt i dette området. # Finn raden der det står «vokser». # so
2 # Hva er kjernetemperaturen en burger av kjøttdeig bør ha? # Minst 70 °C # 37 °C|50 °C|100 °C # Når kjøttet er malt, er bakterier fra overflaten blandet helt inn i midten. Mål med termometer.
2 # Hvilke av disse er blant de 14 allergenene som skal opplyses om? # Egg|Melk|Peanøtter # Jordbær ~ Noen reagerer, men det er ikke ett av de 14. # Reglene gjelder også på kafé og restaurant.
2 # Du har skåret rå kylling på fjøla. Hva gjør du før du skjærer salat? # Bytter eller vasker fjøl, kniv og hender # Tørker av med et papir|Skyller kniven i kaldt vann|Snur fjøla # Bakterier fra kjøttet dør ikke i salaten, for den skal ikke varmes.
2 # Hvor lenge kan nedkjøling fra 60 til 10 °C ta? # Høyst to timer # Ett døgn|Seks timer|Ti minutter # Da rekker ikke bakteriene å bli mange.
23 # Hvilken kurve viser trygg nedkjøling? # Den blå # Den røde ~ Den er fortsatt over 30 °C etter fem timer.|Begge|Ingen av dem # Den blå er under 10 °C etter omtrent to timer. # Hvor er kurvene etter to timer? # ne
3 # Hvorfor holder det ikke å koke opp igjen ris som har stått lunkent hele dagen? # Giften fra noen bakterier tåler koking # Risen blir for myk|Koking lager nye bakterier|Vannet fordamper # Bakteriene dør, men giften er der fortsatt.
3 # Hvorfor er en hel biff tryggere rosa enn en burger? # Bakteriene sitter mest på overflaten, og den blir stekt # Biff har ikke overflate|Burgere er laget av kylling|Rosa kjøtt er kaldt og fritt for bakterier # I kjøttdeig er overflaten blandet inn. Derfor må den stekes helt gjennom.
3 # Hvorfor kjøler vi ned en stor kjele i flere små former? # Større overflate gjør at varmen kommer fortere ut # Små former er kaldere fra før|Maten veier mindre når den deles|Bakterier liker ikke små former # Midten av en stor gryte er langt fra den kalde lufta.
3 # Hvorfor kan ikke gjesten bare spørre servitøren om allergener? # Opplysningene skal også være skriftlige og lette å finne # Servitører har ikke lov til å snakke om mat|Allergi er gjestens eget ansvar alene|Det er bare kokken som får lese # Muntlig svar kan være et tillegg, men er ikke nok alene.
34 # En kokk har et betent sår på fingeren. Hva er riktig? # Dekke det til og ikke jobbe med mat som er åpen # Jobbe raskere enn vanlig|Bruke mer salt i maten|Bare vaske hendene en gang ekstra # Gule stafylokokker i såret kan lage gift i maten. Snakk med lederen om andre oppgaver.
4 # Kjøleskapet viser 11 °C mandag morgen. Hva gjør du? # Måler maten og finner ut hvor lenge det har vært varmt # Skrur ned og later som ingenting|Serverer maten før den blir dårlig|Lukter på maten og stoler på det # Skriv avviket ned. Kan du ikke dokumentere at maten har vært kald, må den kastes. Farlige bakterier lukter ofte ikke.
4 # Hvorfor er det smart å måle temperaturen **i kjernen**? # Der kommer varmen fram sist # Der er det mest smak|Overflaten er alltid kaldest|Termometeret virker bare i fett # Er kjernen varm nok, er resten det også. Vask termometeret mellom hver måling.
4 # En rett inneholder pesto. Gjesten er allergisk mot nøtter. Hva er tryggest? # Sjekke ingrediensene på pakken # Fjerne pestoen fra tallerkenen ~ Små rester er nok til en reaksjon.|Si at det sikkert går bra|Varme retten ekstra # Allergener forsvinner ikke av varme. Bruk rent utstyr når du lager en ny porsjon.
45 # En suppe ble ferdig klokka 20.00 og satt på benken. Klokka 02.00 var den 25 °C. Hva gjør du? # Kaster den # Koker den opp og serverer|Setter den i kjøleskapet|Smaker på den # Den har vært i faresonen i nesten seks timer. Det kan være dannet gift som ikke forsvinner ved koking.
5 # Tolv av tjue gjester ble syke tre timer etter maten. Hva peker det mot? # En gift som var i maten # Et virus som smittet under middagen ~ Norovirus bruker ofte et halvt til to døgn.|Allergi hos alle tolv|For kald vin # Gift virker raskt. Ta vare på matrester til Mattilsynet, og finn ut hva de tolv spiste som de åtte ikke spiste.
5 # Kjøkkenet vil spare tid ved å sette varm mat rett i kjøleskapet i store kar. Hva er det største problemet? # Maten kjøles for sakte, og resten av skapet blir varmet opp # Kjøleskapet bruker litt mer strøm enn det pleier å gjøre | Maten får trolig en annen farge i løpet av natta | Karene blir vanskelige å stable når de er fulle # Bruk små former, kaldtvannsbad eller blåsekjøl først.
5 # Et brød med spor av nøtter blir solgt som «uten nøtter». Hvilken type feil er dette? # Feil opplysning om allergen, og det kan være livsfarlig # En liten skrivefeil som ikke betyr noe | En reklame som er tillatt så lenge brødet er godt | En smakssak som gjesten må avgjøre # Stopp salget, varsle kundene og Mattilsynet, og rett opp rutinen.`,
  P: `
1 # Rått og ferdig skal holdes fra hverandre. # Rått kjøtt og salat kan ligge på samme fjøl.
1 # Kjøleskapet bør være 4 °C eller kaldere. # Kjøleskapet bør være 12 °C.
2 # Frysing dreper ikke bakteriene. # Frysing gjør maten helt fri for bakterier.
2 # Varm mat holdes over 60 °C. # Varm mat kan stå lunken i 40 °C hele dagen.
3 # Noen bakteriegifter tåler koking. # All mat blir trygg igjen når den kokes.
3 # Små former gir rask nedkjøling. # En stor, dyp gryte kjøles fortest.
4 # Farlig mat kan se, lukte og smake helt vanlig. # Du kan alltid lukte om maten er farlig.
4 # Allergener skal opplyses skriftlig. # Det er nok at servitøren husker allergenene.
5 # Avvik skal skrives ned og følges opp. # Avvik bør skjules så ingen blir bekymret.`,
  B: `
1 # kjernetemperatur # temperaturen midt inne i maten # =
1 # varmholding # å holde ferdig mat over 60 °C # =
2 # kryssmitte # at bakterier flyttes fra rå til ferdig mat # =|krysskontaminering
2 # allergen # stoff i maten som kan gi allergisk reaksjon # =
3 # internkontroll # rutiner bedriften skriver ned og følger for å ha trygg mat # =
3 # toksin # gift som er laget av for eksempel en bakterie # =
4 # spore # hvileform som gjør at en bakterie tåler varme og tørke # =|sporer
4 # avvik # noe som ikke er slik rutinen sier # =`,
  R: `
12 # Du tar imot en leveranse. Sett i rekkefølge. # Mål temperaturen på kjølevarene | Sett kjølevarene på kjøl | Sett tørrvarene på plass | Kast emballasjen | Vask hendene # Det som er kaldt, må først inn. Er kjølevarene for varme, sendes de tilbake.
345 # Sett stegene i internkontroll i rekkefølge. # Finn farene | Velg de kritiske punktene | Sett en grense | Mål og skriv ned | Rett opp når grensen er brutt # Dette er kjernen i HACCP.`,
  A: `
12 # Koble maten til temperaturen. # frossen fisk = −18 °C | melk i skapet = 4 °C | suppe på varmholding = over 60 °C | burger som stekes = 70 °C i kjernen #
345 # Koble bakterien eller viruset til typisk kilde. # campylobacter = rå kylling | norovirus = syk kokk eller rå østers | gule stafylokokker = sår på hendene | *Bacillus cereus* = ris som har stått lunken | listeria = rakfisk og myke oster #`,
  Y: `
23 # Ferdig mat skal kjøles fra [60 °C|100 °C|37 °C] til [10 °C|30 °C|60 °C] på høyst [to timer|ett døgn|ti minutter]. # Da er tiden i faresonen kort nok.
45 # Bakterier som lager [gift|farge|vitaminer], gjør at maten ikke blir trygg ved ny [oppvarming|frysing|vask]. Da må den [kastes|serveres|saltes]. # Giften tåler ofte mer varme enn bakterien.`,
  M: `
34 # Trykk på det som er **brudd på god hygiene**. # Han målte kjernetemperaturen. | *Hun skylte kyllingen i vasken. | De delte suppa i små former. | *Han smakte med samme skje flere ganger. # Skylling spruter bakterier rundt, og spytt skal ikke i maten.`,
  S: [{ g: "123", sp: "Trygt eller utrygt?", k: ["Trygt", "Utrygt"], hint: "Tenk på temperatur, tid og kryssmitte.", t: `
0 # Gryterett som holder 65 °C på buffeen
0 # Kylling stekt til 75 °C i kjernen
0 # Fisk i kjøl på 3 °C
0 # Egne fjøler til rått kjøtt
1 # Potetsalat i sola i fire timer
1 # Ris som har stått i gryta over natta
1 # Samme kniv til kylling og agurk
1 # Tine kjøtt på benken en varm dag` },
    { g: "345", sp: "Hjelper tiltaket mot vekst, mot kryssmitte eller mot allergi?", k: ["Vekst", "Kryssmitte", "Allergi"], hint: "Temperatur, flytting av bakterier, eller opplysning?", t: `
0 # Blåsekjøl etter koking
0 # Varmholding over 60 °C
0 # Mindre porsjoner på buffeen, fylt ofte på
1 # Egen kniv til rå kylling
1 # Rått nederst i skapet
1 # Vaske hender etter å ha tatt i kjøtt
2 # Liste over ingredienser på menyen
2 # Eget utstyr til glutenfri pasta # gluten finnes i vanlig pastavann
2 # Lese pakken på en ny kryddermiks` }],
  X: [[12, .8, r => { const v = r.av([[4, "Kjøleskap"], [2, "Kjøleskap"], [10, "Faresone"], [20, "Faresone"], [37, "Faresone"], [50, "Faresone"], [65, "Varmholding"], [75, "Varmholding"], [-18, "Frys"], [-20, "Frys"]]), o = { Kjøleskap: "Kaldt nok til kjøling", Faresone: "I faresonen der bakterier vokser", Varmholding: "Varmt nok til varmholding", Frys: "Kaldt nok til frysing" }; return { type: "valg", sp: "Du måler temperaturen i maten. Hva viser termometeret?", fig: F.termometer(v[0]), svar: o[v[1]], feil: Object.values(o).filter(x => x !== o[v[1]]), hint: "Kjøl er 4 °C eller kaldere, og varmholding er over 60 °C.", losning: `Termometeret viser ${tall(v[0])} °C. **${o[v[1]]}.** Faresonen er omtrent 8 til 60 °C.` }; }],
    [234, .8, r => { const v = r.av([[37, 20, "fortest mulig", "Rundt 37–40 °C vokser de fortest, med en ny dobling omtrent hvert 20. minutt."], [4, 25, "ikke, uten at de dør", "Ved 4 °C står veksten nesten stille i modellen. Derfor virker kjøleskapet."]]); return v[0] === 37 ? simO("bakterievekst", `Finn en temperatur der bakteriene vokser ${v[2]}.`, { temp: v[1], mat: "mye" }, { temp: 38 }, "m", .15, v[3]) : { type: "sim", sim: "bakterievekst", sp: "Finn en temperatur der det er like mange bakterier etter 12 timer som ved starten (1 000).", start: { temp: v[1], mat: "mye" }, vis: ["temp"], maal: { antall: [999, 1001] }, riktige: { temp: 4 }, hint: "Hvor kaldt bør et kjøleskap være?", losning: v[3] }; }],
    [345, 1.2, r => { const { T, n, N, t, x, tid } = dobl(r, { T: [20, 30, 60], fra: 3, til: 9 }); return regn1(`En salat har ${tall(N)} bakterier per gram når den settes på buffeen. Ved romtemperatur dobles de hvert ${T}. minutt. Hvor mange er det per gram etter ${tid}?`, x, "bakterier per gram", [R`n=\frac{${t}}{${T}}=${n}`, R`${tall(N)}\cdot 2^{${n}}=${tall(x)}`], { eks: true, feil: [[N * n * 2, "Antallet dobles hver gang. Du må gange med 2 flere ganger etter hverandre."]], hint: "Finn antall doblinger først." }); }]],
  rask: `
Kjøleskap # 4 °C # 14 °C|20 °C|8 °C
Varmholding # over 60 °C # 37 °C|45 °C|20 °C
Burger i kjernen # 70 °C # 50 °C|37 °C|40 °C
Fra 60 til 10 °C på # to timer # ett døgn|seks timer|ti minutter
Rått kjøtt i skapet # nederst # øverst|i midten|i døra
Antall allergener som skal merkes # 14 # 4|40|8`
});

yf({
  id: "gjaering", kap: "Mikroorganismer", navn: "Mikrober som lager mat", ikon: "🥖", om: "Restaurant- og matfag. Gjæring, syrning og konservering, og hvordan prosessen styres trygt.",
  tips: "Hva spiser mikroben, og hva lager den?",
  F: { gj: () => F.bilde("gjaer", { navn: true }), hev: () => F.tabell([["Heving", "Temperatur", "Tid til dobbel størrelse"], ["A", "4 °C", "ca. 12 timer"], ["B", "22 °C", "ca. 90 minutter"], ["C", "30 °C", "ca. 45 minutter"], ["D", "65 °C", "hever ikke"]]), so: () => F.bilde("soppcelle", { navn: true }) },
  forklar: () => [
    { t: "Brød, ost, yoghurt, surkål, soyasaus og eddik finnes fordi mikrober gjør en jobb for oss. Folk har brukt dem i tusenvis av år, lenge før noen visste at mikrober fantes. I dag velger bakeren og ysteren mikrobene, maten og temperaturen med vilje." },
    { t: "**Gjær** er en encellet sopp. Den spiser sukker. Uten nok oksygen lager den **karbondioksid** og **etanol**. I brødet er det gassen som er viktig: Den blåser opp små bobler i deigen, og alkoholen fordamper i ovnen. Trykk på delene.", f: F.bilde("gjaer", { utforsk: true }) },
    { t: "Reaksjonen heter **gjæring**. Glukose blir til etanol og karbondioksid. Tell atomene: Det er like mange av hvert slag på begge sider av pila.", f: F.steg([R`\text{C}_6\text{H}_{12}\text{O}_6\rightarrow 2\,\text{C}_2\text{H}_5\text{OH}+2\,\text{CO}_2`]) },
    { t: "**Temperaturen** styrer farten. Kald heving tar lang tid, men gir mer smak. Er vannet over omtrent 50 °C, begynner gjæren å dø. Derfor skal væsken være fingervarm når du bruker fersk gjær.", f: F.tabell([["Heving", "Temperatur", "Tid til dobbel størrelse"], ["A", "4 °C", "ca. 12 timer"], ["B", "22 °C", "ca. 90 minutter"], ["C", "30 °C", "ca. 45 minutter"], ["D", "65 °C", "hever ikke"]]) },
    { t: "**Melkesyrebakterier** lager melkesyre av sukker. Når melka blir sur nok, stivner proteinene, og du får yoghurt. I surkål og surdeig gir syren smak og stopper bakterier som kunne ødelagt maten. Under pH 4,6 kan ikke botulismebakterien lage gift.", f: F.flyt(["Melk varmes opp og kjøles til ca. 42 °C", "Bakteriekultur tilsettes", "Bakteriene lager melkesyre", "pH synker, og proteinene stivner", "Yoghurten kjøles ned"], { d: 0 }) },
    { t: "**Mugg** er sopp med tynne tråder. Den i blåmuggost er valgt ut og trygg. Mugg som kommer av seg selv, kan lage gift. Er syltetøyet eller brødet muggent, bør du kaste alt, for trådene går lenger inn enn du ser.", f: F.bilde("soppcelle", { navn: true }) },
    { t: "**Konservering** er det motsatte: å gjøre det vanskelig for mikrober. Vi kan ta bort vann (tørke, salte, sukre), senke pH (sylte, syrne), ta bort oksygen (vakuum), kjøle, eller varme opp. Ofte brukes flere **hindre** samtidig. Røyking gir også smak og litt konservering." },
    { t: "**Fare:** *Clostridium botulinum* liker seg der det er lite oksygen, lite salt og ikke surt. Hjemmelaget rakfisk og spekemat er de vanligste kildene til botulisme i Norge. Hvitløk i olje på benken er også risikabelt. Bruk nok salt eller syre, og hold det **kaldt** hele tiden. Honning skal ikke gis til barn under ett år." }
  ],
  Q: `
1 # Hva lager gjæren som får brødet til å heve? # Karbondioksid # Oksygen|Melkesyre|Vanndamp # Gassen blir fanget i bobler i deigen.
1 # Hva slags organisme er gjær? # En sopp # En bakterie|Et virus|En plante # Den består av bare én celle, men har cellekjerne.
1 # Hvilke av disse er laget med mikrober? # Yoghurt|Surdeigsbrød|Surkål # Appelsinjuice # Melkesyrebakterier og gjær gjør jobben. Juice er bare presset frukt.
12 # Hva er maten til gjæren? # Sukker # Salt ~ Mye salt bremser gjæren.|Vann|Fett # Noe av sukkeret kommer fra stivelsen i melet, som blir delt av enzymer. # Hvilken del er maten? # gj
2 # Hva heter bakteriene som lager yoghurt? # Melkesyrebakterier # Salmonella|Stafylokokker|Cyanobakterier # De gjør sukkeret i melka til melkesyre.
2 # Hvilken heving i tabellen gir ferdig deig raskest? # C # A|B|D ~ Der er gjæren død. # 30 °C gir dobbel størrelse på omtrent 45 minutter. # Finn den korteste tiden. # hev
2 # Hvorfor blir ikke deigen større når vannet var kokende? # Gjæren døde av varmen # Vannet fordampet før det traff melet|Melet ble til sukker|Gassen ble for tung # Gjær tåler omtrent 40 °C. Fingervarmt er trygt.
2 # Hvordan hindrer salt at mat blir ødelagt? # Det binder vannet som mikrobene trenger # Det gjør maten varm|Det gir mikrobene næring|Det farger maten hvit # Uten tilgjengelig vann kan ikke mikrobene vokse.
23 # Hva heter de tynne trådene som mugg består av? # Hyfer # Flageller|Antistoffer|Kapsler # Trådene vokser inn i maten, så du ser bare toppen. # Finn trådene i figuren. # so
3 # Hvorfor er alkoholen borte fra ferdig stekt brød? # Den fordamper i ovnen # Gjæren spiser den opp igjen|Den blir til sukker|Den synker til bunns i formen # Etanol koker ved 78 °C, og det blir mye varmere enn det i ovnen. Det kan være ørsmå rester.
3 # Hvorfor gir kald heving over natta ofte mer smak? # Gjæren jobber sakte, og andre reaksjoner rekker å lage smak # Kulden lager nytt sukker av vann|Mørket gir mer farge|Gjæren slutter å virke, så melet smaker mer # Bakterier og enzymer i deigen bruker tid på å lage syrer og andre smaksstoffer.
3 # Hvorfor må du kaste muggent syltetøy, selv om du skraper av toppen? # Muggen har tråder og kan lage gift nedover # Syltetøyet er blitt til alkohol|Muggen gjør glasset skjørt|Sukkeret er blitt salt # I fast mat, som hard ost, kan du skjære bort et godt stykke rundt. Myk mat bør kastes.
3 # Hvorfor stivner melka når den blir yoghurt? # Melkesyren får proteinene til å henge seg sammen # Vannet i melka blir til is|Bakteriene spiser opp proteinet|Fettet fordamper # Når pH synker mot omtrent 4,6, klumper proteinet kasein seg.
34 # Hvorfor blir surkål lenge holdbar uten kjøleskap mens den er i lake? # Melkesyren senker pH, og saltet binder vann # Kålen er for hard til å bli spist | Det finnes ikke bakterier i kål | Kålen lager sin egen kulde # Flere hindre virker sammen. Kålen må ligge under laken, så mugg ikke får luft.
4 # Hvorfor er hvitløk i olje på kjøkkenbenken risikabelt? # Olja stenger ute luft, og botulismebakterien kan vokse # Olja får hvitløken til å spire og bli bitter|Hvitløk trekker til seg mugg fra lufta|Olja blir til eddik # Bakterien liker lite oksygen og lite syre. Lag små mengder, hold det kaldt og bruk det raskt.
4 # Du vil ha en jevn surdeig hver dag. Hva må du ha mest kontroll på? # Temperatur, tid og hvor mye du mater surdeigen # Hvilken farge bollen har|Hvor høyt du legger melet|Hvor mange som er på kjøkkenet # Når forholdene er like, jobber mikrobene likt. Skriv ned hver gang.
4 # Pasteurisert melk holdes på 72 °C i 15 sekunder. Hvorfor steriliseres den ikke bare med koking i en time? # Smak og næring endres når varmen blir for sterk # Melka koker ikke | Da vokser det flere bakterier | Koking er forbudt på meieriet # Pasteurisering tar de farlige bakteriene, men ikke alle. Derfor må melka stå kaldt.
45 # Deig hever til 2 L på 90 minutter ved 22 °C. Hvor mye bør du endre tiden når kjøkkenet er 30 °C? # Kutte den til omtrent det halve # La den stå dobbelt så lenge|La den stå like lenge|Kutte den til ti minutter # Ved 30 °C går gjæringen omtrent dobbelt så fort. Se på størrelsen, ikke bare på klokka.
5 # To deiger er like, men én har dobbelt så mye salt. Den hevet langsommere. Hva er riktig konklusjon? # Mye salt bremser gjæren # Salt lager gass|Salt gjør gjæren sterkere|Resultatet betyr ingenting # Alt annet var likt, så forskjellen skyldes trolig saltet. Gjenta gjerne for å være sikker.
5 # En fermentert saus måles til pH 5,2 etter tre dager. Målet er under 4,6. Hva gjør du? # Lar den ikke stå i romtemperatur, og finner årsaken # Selger den som ekstra mild|Tilsetter mer sukker og setter den i sola|Venter en uke til på benken og smaker på den hver dag # For høy pH kan gi farlige bakterier. Kanskje var det for kaldt, for lite kultur eller for mye salt. Er du usikker, kast den.
5 # Hvilken kombinasjon av hindre er sikrest for spekepølse? # Salt, melkesyre, tørking og kjøling # Bare røyk|Bare mørke|Sukker og varme # Hvert hinder er for svakt alene, men sammen stopper de mikrobene. Det heter hinderprinsippet.`,
  P: `
1 # Gjær lager karbondioksid av sukker. # Gjær lager sukker av karbondioksid.
1 # Yoghurt lages med bakterier. # Yoghurt lages med virus.
2 # Kokende vann dreper gjæren. # Kokende vann får gjæren til å virke best.
2 # Salt og sukker gir mindre vann til mikrobene. # Salt og sukker er mat som får alle bakterier til å vokse fort.
3 # Lav pH hindrer mange farlige bakterier. # Lav pH gjør at alle bakterier trives bedre.
3 # Mugg har tråder du ikke ser. # Mugg finnes bare på overflaten.
4 # Pasteurisert melk har fortsatt noen bakterier. # Pasteurisert melk er helt steril og kan stå i sola.
4 # Botulismebakterien trives uten oksygen. # Botulismebakterien trenger mye oksygen.
5 # Flere svake hindre sammen kan gi trygg mat. # Ett svakt hinder er nok hvis maten ser fin ut.`,
  B: `
1 # gjæring # når mikrober bryter ned sukker uten oksygen # =|fermentering
1 # surdeig # deig med levende gjær og melkesyrebakterier # =
2 # konservering # å gjøre at mat holder seg lenger # =
2 # melkesyre # syren som gjør yoghurt og surkål sure # =
3 # pasteurisering # kort oppvarming som dreper de farlige bakteriene # =
3 # kultur # mikrober som er valgt ut og tilsettes i maten # =|startkultur
4 # etanol # alkoholen som gjæren lager # =
4 # botulisme # alvorlig forgiftning fra en bakterie som trives uten oksygen # =`,
  R: `
12 # Sett bakingen i rekkefølge. # Bland mel, vann og gjær | Elt deigen | La den heve | Form brødet | Stek det # Eltingen lager et nett av gluten som holder på gassen.
345 # Sett det som skjer i yoghurten, i rekkefølge. # Melka varmes opp og kjøles til ca. 42 °C | Bakteriekulturen tilsettes | Bakteriene lager melkesyre | pH synker | Proteinene stivner # Til slutt kjøles yoghurten ned, så den ikke blir for sur.`,
  A: `
12 # Koble maten til mikroben. # brød = gjær | yoghurt = melkesyrebakterier | blåmuggost = muggsopp | eddik = eddiksyrebakterier #
345 # Koble metoden til hvorfor den virker. # tørking = tar bort vann | sylting i eddik = senker pH | vakuumpakking = tar bort oksygen | kjøling = gjør veksten langsom | pasteurisering = dreper farlige bakterier #`,
  Y: `
23 # Gjæren spiser [sukker|salt|fett] og lager [karbondioksid|oksygen|nitrogen] og etanol. # Gassen hever deigen, og alkoholen fordamper i ovnen.
45 # Melkesyre gjør at pH [synker|øker|er lik]. Under pH [4,6|7|9] kan ikke botulismebakterien lage gift. # Derfor er det viktig å måle pH når mat fermenteres.`,
  M: `
34 # Trykk på det som gir **økt fare** ved konservering. # Han brukte riktig mengde salt. | *Hun lot hvitløk i olje stå på benken. | De målte pH hver dag. | *Han senket saltmengden i rakfisken på slump. # Lite oksygen, lite syre og lite salt er det botulismebakterien liker.`,
  S: [{ g: "123", sp: "Er mikroben valgt med vilje, eller er den et problem?", k: ["Valgt med vilje", "Et problem"], hint: "Har kokken eller ysteren tilsatt den?", t: `
0 # Gjær i boller
0 # Blåmugg i blåmuggost
0 # Bakterier i rømme
0 # Surdeig
1 # Mugg på et eple
1 # Salmonella i egg
1 # Bakterier som har gjort kjøttdeigen dårlig
1 # Sopp i et glass syltetøy` },
    { g: "345", sp: "Hva er det viktigste hinderet mot mikrober?", k: ["Lite vann", "Lav pH", "Temperatur"], hint: "Er maten tørr eller salt, sur, eller kald/varm?", t: `
0 # Tørrfisk
0 # Klippfisk
0 # Tørkede aprikoser
0 # Knekkebrød
1 # Sylteagurk
1 # Yoghurt
1 # Surkål
2 # Frosne erter
2 # Pasteurisert melk
2 # Fersk fisk på is` }],
  X: [[123, .9, paaBilde("gjaer")],
    [345, 1, r => { const m = r.av([10, 20, 30, 50, 100]), p = 2 * 44.01 / 180.16, x = m * p; return regn1(`Gjær bryter ned ${m} g glukose helt. Av 180 g glukose blir det 88 g karbondioksid. Hvor mye karbondioksid blir det?`, m * 88 / 180, "g", [R`\frac{88}{180}\cdot ${m}\,\text{g}=${sg(m * 88 / 180)}\,\text{g}`], { feil: [[m * 180 / 88, "Snu brøken: Det blir mindre karbondioksid enn glukose."]] }); }],
    [345, .9, r => { const br = r.av([500, 800, 1000, 2000]), p = r.av([1.5, 2, 2.5]), pct = r.av([60, 65, 70, 75]); return r.sjanse(.5) ? regn1(`En bakeoppskrift har ${tall(br)} g mel og skal ha ${pct} % vann, regnet av melet. Hvor mye vann er det?`, br * pct / 100, "g", [R`${tall(pct / 100)}\cdot ${tall(br)}\,\text{g}=${tall(br * pct / 100)}\,\text{g}`], { eks: true }) : regn1(`En deig har ${tall(br)} g mel og skal ha ${tall(p)} % salt, regnet av melet. Hvor mye salt er det?`, br * p / 100, "g", [R`${tall(+(p / 100).toFixed(3))}\cdot ${tall(br)}\,\text{g}=${tall(br * p / 100)}\,\text{g}`], { eks: true, feil: [[br * p, "Del på 100. Prosent betyr per hundre."]] }); }]],
  rask: `
Gassen som hever deigen # karbondioksid # oksygen|nitrogen|helium
Gjær er en # sopp # bakterie|plante|virus
Yoghurt lages av # melkesyrebakterier # gjær|mugg|virus
Tørking tar bort # vann # luft|lys|smak
Trives uten oksygen # botulismebakterien # mugg|muggost|eddiksyrebakterien
Kort oppvarming av melk # pasteurisering # fermentering|tørking|syrning`
});
}
