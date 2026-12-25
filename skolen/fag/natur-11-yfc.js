/* Stjernereisen: naturfag på VG1 yrkesfag, del 3: mikroorganismer, areal og gjødsel, lyd og trådløs teknologi. Formatet står i OPPSKRIFT.md, planen i plan/natur-11-yf.js. */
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
const sif = (x, n = 2) => x ? +(x * (1 + 1e-12)).toPrecision(n) : 0, sg = (x, n = 2) => x ? tall(sif(x, n), max(0, n - 1 - floor(log10(abs(sif(x, n))) + 1e-9))) : "0";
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
    { t: "Hva kan du gjøre? Ha god håndhygiene, ta vaksinene du får tilbud om, bruk antibiotika bare når legen sier det, og ta dem slik legen har bestemt. I Norge er det lite resistens sammenlignet med mange land, men i 2025 ble 3157 personer meldt med MRSA. Det er flere enn i noe annet år fra 2017 til 2025 (FHI)." }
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
3 # Hvorfor hjelper såpe mot koronavirus og influensavirus? # Såpen ødelegger fetthinnen rundt viruset # Såpen gjør viruset større|Såpen gir viruset for mye vann|Såpen virker som antibiotika på viruset # Viruset faller fra hverandre. Virus uten hinne, som norovirus, tåler mer, og da er det skyllingen som er viktigst. # Hva er ytterst på det runde viruset? # vi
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
23 # En [bakterie|gjærsopp|hudcelle] har ikke cellekjerne. Et [virus|dyr|antistoff] er ikke en celle i det hele tatt. # Sopp har cellekjerne, slik som dyr og planter.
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
    { t: "I salongen gjelder det samme: Rent håndkle til hver kunde, rengjorte og desinfiserte kammer, kniver og sakser, og nye blad der huden kan bli skåret. Stikker du deg på noe med blod på: Vask såret med såpe og rennende vann, og kontakt lege eller legevakt med en gang." }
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
3 # Hvorfor kan utstyr som ser rent ut, likevel smitte? # Mikrober er for små til å ses # Mikrober finnes bare på ting som lukter vondt|Ny plast lager bakterier av seg selv|Det er bare utstyr av metall som kan smitte # Derfor trengs faste rutiner, ikke bare øyemål.
3 # Hvorfor sier vi at hansker kan gi **mer** smitte? # Folk tar på alt med de samme hanskene # Hansker lager mikrober | Hansker virker bare i kulde | Bakterier liker plast bedre enn hud # Skitne hansker flytter mikrober akkurat som skitne hender. Bytt og ta håndhygiene.
34 # Tre på en avdeling får omgangssyke. Hva stopper spredningen best? # Vaske hender med såpe, og holde syke fra hverandre # Åpne alle vinduer på vidt gap | Gi alle antibiotika | La de syke hjelpe til på kjøkkenet # Norovirus smitter med svært få virus. Renhold av toalett og kontaktpunkter er også viktig.
4 # En frisør kutter seg på en brukt barberkniv. Hva er riktig? # Vaske såret, og kontakte lege med en gang # Sette på plaster og glemme det ~ Blod kan smitte med for eksempel hepatitt B.|Suge ut blodet|Vente til neste uke for å se om det blir betent # Såpe og rennende vann først. Meld hendelsen, og finn ut hvordan den kan unngås.
4 # En pasient med svakt immunforsvar får besøk av noen som er litt forkjølet. Hva er best? # At den besøkende venter til de er friske # At pasienten holder seg våken|At besøket blir kort, men uten håndhygiene|At besøket kommer med mat i stedet # For friske er forkjølelse ufarlig, men ikke for alle.
4 # Hvorfor skal du ha korte negler og ingen ringer når du steller andre? # Det sitter mange mikrober under negler og ringer # Ringer gjør hendene for varme i hansker|Lange negler er forbudt i Norge|Det tar for lang tid å ta på hansker # Hånddesinfeksjon når heller ikke inn under ringen.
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
345 # Du skal vaske et bad på sykehjemmet. Sett i rekkefølge. # Ta på hansker | Vask speil og servant | Vask toalettet | Ta av hanskene | Desinfiser hendene # Fra rent til urent. Bytt klut mellom sonene.`,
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
12 # Du tar imot en leveranse. Sett i rekkefølge. # Mål temperaturen på kjølevarene | Sett kjølevarene på kjøl | Sett tørrvarene på plass | Vask hendene før du lager mat igjen # Det som er kaldt, må først inn. Er kjølevarene for varme, sendes de tilbake.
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

/* ============================== 9. GÅRD, SKOG OG HAV (naturbruk) ============================== */
yf({
  id: "arealbruk", kap: "Gård, skog og hav", navn: "Areal, natur og næring", ikon: "🌲", om: "Naturbruk. Hvordan jordbruk, skogbruk, havbruk og utbygging påvirker økosystemene, og hva vi kan gjøre.",
  tips: "Hva får vi ut av arealet, og hva mister vi?",
  F: { ar: () => F.bilde("arealbruk", { navn: true }), no: () => F.soyler([["skog", 38], ["åpen mark", 36], ["bart fjell", 9], ["myr", 5.5], ["jordbruk", 3.5], ["bebygd", 1.8]], { over: true, enhet: "%" }), my: () => F.bilde("myr", { navn: true }) },
  forklar: () => [
    { t: "Et **areal** er et stykke land eller hav som brukes til noe. Skog, beite, åker, hyttefelt og oppdrettsanlegg konkurrerer om plassen. Den som jobber i naturbruk, tar valg som påvirker både inntekten i år og naturen i hundre år." },
    { t: "Norge har mye natur, men lite jord å dyrke på. I 2026 er bare **3,5 %** av landet jordbruksareal (SSB). Matjord bruker tusenvis av år på å bli til. Bygges den ned, er den i praksis borte. I 2025 ble omtrent 1 800 dekar dyrka jord godkjent til andre formål. Målet er under 2 000 dekar i året.", f: F.soyler([["skog", 38], ["åpen mark", 36], ["bart fjell", 9], ["myr", 5.5], ["jordbruk", 3.5], ["bebygd", 1.8]], { over: true, enhet: "%" }) },
    { t: "Et **økosystem** er alt levende i et område, og det ikke-levende rundt: jord, vann, lys og klima. Alt henger sammen. Når et område deles opp av veier og hytter, kan dyr miste vandringsveier selv om det meste av skogen står igjen. Trykk på delene.", f: F.bilde("arealbruk", { utforsk: true }) },
    { t: "Endret bruk av areal er den **viktigste trusselen** mot arter i Norge. Den påvirker omtrent ni av ti truede arter (Rødlista 2021). Mange truede arter trenger gammel skog, eller enger som slås og beites. Naturen kan altså også trenge at vi **fortsetter** en gammel bruk." },
    { t: "**Myr** lagrer karbon som er samlet i tusenvis av år, holder på flomvann og er hjem for spesielle arter. Når den grøftes, slipper karbonet ut. Derfor er det som hovedregel forbudt å dyrke opp ny myr. Bonden kan søke om unntak.", f: F.bilde("myr", { utforsk: true }) },
    { t: "I **skogbruket** kan vi hogge alt på en gang (flatehogst) eller noen trær om gangen (lukket hogst). Flatehogst er ofte billigst og gir ny skog med mye lys. Lukket hogst bevarer mer av skogen, men passer ikke overalt. Uansett skal noen gamle trær stå igjen, og det skal være en kantsone mot bekken." },
    { t: "I **havet** skal fisket være så stort at bestanden kan fornye seg. Fiskere og forskere bruker kvoter, minstemål og fredning. Oppdrett gir mat og arbeid langs kysten, men lus, rømming og avfall kan skade villfisk og bunnen. Lukkede anlegg kan hjelpe, men koster mer og bruker mer energi." },
    { t: "**Samisk reindrift** og annet utmarksbruk bygger på kunnskap som er gitt videre i mange generasjoner. Reinen flytter mellom beiter gjennom året, og en ny vei kan stenge en trekkvei. En **bærekraftig løsning** tar med tre ting: natur, økonomi og menneskene som bor der. Ofte må noen gi noe." }
  ],
  Q: `
1 # Hva er et økosystem? # Alt levende i et område, og jord, vann og klima rundt # Bare dyrene i en skog|Et system for å sortere søppel|En type gjødsel # Alt påvirker hverandre: planter, dyr, mikrober, vann og lys.
1 # Hvorfor er dyrka jord så verdifull? # Den tar svært lang tid å danne # Den er lett å lage på nytt|Den finnes overalt i Norge|Den er alltid dyr å kjøpe # Matjord blir til over tusenvis av år.
1 # Hva er riktig om myr? # Den lagrer mye karbon # Den er verdiløs|Den er laget av stein|Den tørker ut hver vinter # Torva består av planter som ikke er brutt helt ned, fordi det er vått og lite oksygen.
12 # Hvor stor del av Norge er jordbruksareal? # Omtrent 3,5 % # Omtrent 38 % ~ Det er skog.|Omtrent 20 %|Omtrent 50 % # Det er derfor vi har et mål om å ta vare på jorda. # Se etter søylen som heter jordbruk. # no
2 # Hva heter det når all skogen i et område hogges samtidig? # Flatehogst # Lukket hogst|Tynning|Planting # Etterpå må det plantes eller såes ny skog. Loven krever at skogen fornyes.
2 # Hvilke tiltak kan beskytte en bekk ved hogst og jordbruk? # Kantsone med trær|Ikke pløye helt ned til vannet # Hogge helt inntil bekken|Kjøre maskiner i bekken # Røttene holder på jorda, og trærne gir skygge og mat til insekter og fisk.
2 # Hva kan skje når en vei deler et beiteområde i to? # Dyrene mister trekkveier # Beitet blir dobbelt så stort|Beitet vokser fortere|Ingenting, for dyrene kan gå rundt # Overgang eller undergang for dyr kan hjelpe noe. # Hva sier delen «vei deler opp»? # ar
2 # Hva er en **kvote** i fisket? # En grense for hvor mye som kan fiskes # En type fiskegarn|Prisen på fisken|Et kart over havet # Kvoten bygger på hvor mange fisk forskerne tror det er, og hvor mange som blir født.
23 # Hvorfor blir trærne på myra så små? # Jorda er våt og næringsfattig # De blir hogget hvert år|Det er for mye lys|De er en egen art som ikke kan bli høy # Røttene får lite oksygen, og det er lite nitrogen. Soldogg løser det ved å fange insekter. # Se på myrfurua. # my
3 # Hvorfor kan flere arter forsvinne når enger ikke lenger slås? # Busker og trær vokser til og skygger dem ut # Blomstene blir for gamle|Kua spiser opp blomstene|Bakken blir for flat # Mange arter er knyttet til gammel bruk. Slått og beite holder området åpent.
3 # Hvorfor kan en bestand kollapse selv om vi fisker litt mindre enn før? # Er det for få voksne fisk, blir det født for få nye # Fisken blir redd for båter|Havet blir for stort|Fisken blir tyngre av kulde # Uttaket må være mindre enn det som fornyes. Derfor settes kvoten før bestanden er liten.
3 # En rydningstillatelse på myr blir avslått. Hva er hovedgrunnen? # Karbon slipper ut når myra dreneres # Myr er for hard å grave i | Kyr får aldri gå på myr | Myra er eid av staten # Forbudet mot å dyrke ny myr kom i 2020. Unntak kan gis etter søknad.
34 # Et hyttefelt får vann og strøm fra en liten elv. Hvem kan bli berørt? # Fisk i elva, naboer og grunneiere # Bare hytteeierne|Bare fisken|Ingen, for vannet renner videre # Mindre vann gir mindre plass til fisk. God planlegging spør alle som bruker området.
4 # Hva er det sterkeste argumentet **for** lukket hogst i en tett granskog med gamle trær? # Arter som trenger skygge og gamle trær, kan bli # Det går alltid fortere enn flatehogst|Det gir mest tømmer i år|Skogen blir helt uberørt # Argumenter mot: høyere kostnad per kubikkmeter og fare for at trær blåser ned.
4 # Hva er en god grunn til å **tillate** oppdrett på et sted? # Mat, jobber og inntekt i kommunen # Lus finnes ikke der|Alle fjorder er like egnet|Villaksen trenger naboer # Mot dette må du veie faren for lus, rømming og utslipp, og hva andre bruker fjorden til.
4 # En vei må krysse en trekkvei for rein. Hvilket tiltak passer best? # En bred overgang som er planlagt med reindriften # Å sette opp et skilt til reinen|Å jage reinen over om natta|Et gjerde på begge sider # De som bruker området, har kunnskap om hvor flokken går. Et gjerde alene ville stengt veien.
45 # En kommune kan legge en ny vei på jordbruksareal eller i en gammel skog. Hva bør de gjøre først? # Kartlegge arter, jordkvalitet og alternative traseer # Velge den veien som er kortest på kartet | Spørre bare entreprenøren | Vente til det kommer en flom # Noen ganger finnes en tredje løsning, som å utvide den gamle veien.
5 # Et område har vært åpen eng i 300 år. Nå vokser det igjen med gran. Hva er mest riktig? # Artene endres, og noen truede engarter kan bli borte # Naturen blir alltid rikere når vi lar den være i fred | Det skjer ingen forandring i jorda eller artene | Bare dyrene påvirkes, ikke plantene # Hva som er «best», kommer an på hva vi vil ta vare på. Skog lagrer karbon, men enger har arter som ikke finnes i skogen.
5 # Grafen viser at en fiskebestand økte tre år etter at kvoten ble kuttet. Hva må du vite før du sier at kvoten var årsaken? # Om temperatur, mat eller nabobestander også endret seg # Hva fisken er verdt i butikken|Om fiskerne er enige i kvoten|Om kvoten var i kilo eller tonn # Flere ting kan ha virket samtidig. Sammenlign med et område uten endring.
5 # To løsninger: A gir mest strøm, men deler et stort naturområde. B gir litt mindre strøm langs en eksisterende vei. Hvilken begrunnelse for B er best? # Naturen er allerede påvirket der, så vi mister mindre # B er alltid best fordi det er en vei der|Strøm er ikke viktig|Naturområder kan bygges opp igjen på et år # En god begrunnelse sier både hva vi får og hva vi mister, og for hvem.`,
  P: `
1 # Norge har lite dyrka jord. # Halve Norge er dyrka jord.
1 # Dyr, planter, jord og vann hører sammen i et økosystem. # Et økosystem består bare av dyr.
2 # Myr lagrer karbon. # Myr slipper alltid ut mer karbon enn all trafikk.
2 # Kvoter skal gjøre at det er fisk igjen til neste år. # Kvoter finnes for å fange mest mulig så raskt som mulig.
3 # Endret arealbruk truer mange arter. # Bare jakt truer arter i Norge.
3 # Noen arter trenger at engene blir slått. # Alle arter får det best når mennesker ikke gjør noe.
4 # De fleste arealvalg har både fordeler og ulemper. # En løsning er enten helt god eller helt dårlig.
4 # Reindrift trenger sammenhengende områder. # Reinen klarer seg fint med små, delte områder.
5 # Bærekraft handler om natur, økonomi og mennesker. # Bærekraft betyr at natur alltid går foran alt annet.`,
  B: `
1 # økosystem # alt levende og ikke-levende i et område som påvirker hverandre # =
1 # dyrka jord # jord som er ryddet og brukes til å dyrke mat # =|dyrket jord
2 # kantsone # stripe med planter mellom åkeren eller hogstfeltet og vannet # =
2 # beite # område der dyr spiser gras # =
3 # naturmangfold # variasjonen av arter, gener og naturtyper # =|biologisk mangfold
3 # arealendring # at et område blir brukt til noe annet enn før # =|arealendringer
4 # fragmentering # at leveområder deles opp i små biter # =
4 # jordvern # å ta vare på jorda som kan brukes til mat # =`,
  R: `
12 # Hva skjer når myr blir drenert? Sett i rekkefølge. # Det graves grøfter | Vannet renner ut | Oksygen slipper ned i torva | Torva brytes ned | CO₂ slipper ut # Uten vann kommer lufta til, og mikrobene kan bryte ned torva.
345 # Sett en god planprosess i rekkefølge. # Beskriv behovet | Kartlegg natur og brukere | Lag flere forslag | Høring med dem som berøres | Beslutning # Kartlegging før forslag gjør at de beste løsningene ikke blir glemt.`,
  A: `
12 # Koble næringen til området. # skogbruk = granskog | havbruk = fjord | reindrift = fjellvidde | jordbruk = åker | turisme = skiløype #
345 # Koble utfordringen til tiltaket. # tap av matjord = strengt jordvern | lus i oppdrett = lukkede anlegg | overfiske = kvoter | gjengroing = beitedyr | delt beiteområde = overgang for dyr #`,
  Y: `
23 # Når en eng ikke lenger blir slått, vil den [gro igjen|tørke ut|bli til myr]. Da kan arter som trenger mye [lys|salt|mørke], bli borte. # Busker og trær tar over og skygger for blomstene.
45 # Dyr trenger store og [sammenhengende|oppdelte|flate] områder. Når de deles opp i små biter, heter det [fragmentering|gjødsling|forvitring]. # Små bestander er mer utsatt for tilfeldige uhell og innavl.`,
  M: `
34 # Trykk på det som taler **mot** en ny turistvei i fjellet. # Veien gir arbeid til fem personer. | *Veien deler villreinens beite. | Mange får oppleve utsikten. | *Skråningen kan rase når myra dreneres. # Et valg krever at du ser på begge listene.`,
  S: [{ g: "123", sp: "Hjelper eller skader det naturmangfoldet?", k: ["Hjelper", "Skader"], hint: "Blir leveområdet større, mindre eller mer delt?", t: `
0 # Sette igjen gamle trær
0 # Fylle igjen grøfter i en myr
0 # Beitedyr i en gammel eng
0 # Kantsone langs bekken
1 # Bygge ned våtmark
1 # Spre lupiner langs veien
1 # Fiske mer enn det som fornyes
1 # Dele skogen med mange nye veier` },
    { g: "345", sp: "Hvilken side av bærekraft handler argumentet mest om?", k: ["Natur", "Økonomi", "Mennesker"], hint: "Arter og klima, penger, eller folks liv og kultur?", t: `
0 # Hubro hekker i berget
0 # Myra slipper ut CO₂
0 # Laksen mister gyteplasser
1 # Anlegget gir 40 arbeidsplasser
1 # Tømmeret er verdt to millioner
1 # Vedlikeholdet blir dyrt
2 # Barna mister akebakken
2 # Samiske familier får flytteveien stengt
2 # Naboene får mer støy` }],
  L: [{ g: "345", tittel: "Saken om Kråkemyra (oppdiktet)", tekst: "En bonde vil dyrke opp 20 dekar myr for å få nok fôr til dyrene. «Uten mer jord må jeg kjøpe fôr utenfra», sier bonden. Et naturvernlag i bygda er imot: «Myra er to meter dyp og holder på karbon og vann.» Kommunen foreslår at bonden heller leier 25 dekar eng som ligger brakk hos naboen. Den ligger tre kilometer unna, så det blir mer kjøring.", fig: () => F.bilde("myr"), Q: `
Hva er bondens viktigste grunn? # Å få nok eget fôr # Å bli kvitt våt mark|Å få en finere utsikt|Å slippe naboen # Bonden sier at alternativet er å kjøpe fôr.
Hvilket argument handler om klima? # At myra holder på karbon # At enga ligger brakk|At dyrene trenger fôr|At det er 20 dekar # Når myra dreneres, slipper noe av karbonet ut som CO₂.
Hva er ulempen ved forslaget fra kommunen? # Det blir lengre å kjøre # Det blir mindre jord|Myra må likevel dreneres|Bonden får ikke lov til å ha dyr # 25 dekar er mer enn 20, men de ligger tre kilometer unna.` }],
  X: [[12, .7, paaBilde("arealbruk")], [234, .5, paaBilde("myr", ["myrull", "molte", "soldogg", "torvmose", "torv", "tjonn", "leire"])],
    [345, 1.1, r => { if (r.sjanse(.5)) { const B = r.av([20000, 40000, 50000, 80000]), p = r.av([10, 15, 20, 25]), x = B * p / 100; return regn1(`En fiskebestand er på ${tall(B)} tonn. Den vokser med ${p} % på et år når den ikke fiskes. Hvor mye kan fiskes i året uten at bestanden blir mindre?`, x, "tonn", [R`${tall(p / 100)}\cdot ${tall(B)}\,\text{tonn}=${tall(x)}\,\text{tonn}`], { eks: true, feil: [[B - x, "Da blir nesten hele bestanden fisket. Bare veksten kan tas ut."]], hint: "Du kan bare ta ut det som kommer til." }); } const a = r.av([1200, 1500, 1800, 2400]), y = r.av([350, 400, 500]), x = a * y; return regn1(`${tall(a)} dekar kornjord blir bygd ned. Hvert dekar kunne gitt ${y} kg korn i året. Hvor mange tonn korn mister vi hvert år?`, x / 1000, "tonn", [R`${tall(a)}\cdot ${y}\,\text{kg}=${tall(x)}\,\text{kg}`, R`${tall(x)}\,\text{kg}=${tall(x / 1000)}\,\text{tonn}`], { eks: true, feil: [[x, "Det er i kilogram. 1 tonn er 1 000 kg."]] }); }]],
  rask: `
All skog hogges på en gang # flatehogst # tynning|lukket hogst|beite
Grense for fiske # kvote # fangst|garn|merd
Torva i myra lagrer # karbon # salt|gull|oksygen
Stripe langs bekken # kantsone # åker|grøft|merd
Område som deles i små biter # fragmentering # nydyrking|gjengroing|forvitring
Jordbruksareal i Norge # ca. 3,5 % # ca. 35 %|ca. 15 %|ca. 50 %`
});

yf({
  id: "grunnstoffer", kap: "Gård, skog og hav", navn: "Grunnstoffer og kretsløp", ikon: "🔄", om: "Naturbruk. Karbon, nitrogen, fosfor og andre stoffer livet trenger, og hvordan vi påvirker kretsløpene.",
  tips: "Hvor er grunnstoffet nå, og hvordan kommer det videre?",
  F: { ka: () => F.bilde("karbonkretslop", { navn: true }), ni: () => F.bilde("nitrogenkretslop", { navn: true }), fo: () => F.bilde("fosforkretslop", { navn: true }), kr: () => F.tabell([["Grunnstoff", "Del av kroppen (masse)"], ["oksygen O", "65 %"], ["karbon C", "18 %"], ["hydrogen H", "10 %"], ["nitrogen N", "3 %"], ["kalsium Ca", "1,5 %"], ["fosfor P", "1 %"]]) },
  forklar: () => [
    { t: "Alt levende er bygd av de samme **grunnstoffene**. De seks viktigste er karbon, hydrogen, oksygen, nitrogen, fosfor og svovel. Oksygen veier mest i kroppen fordi vi består av mye vann.", f: F.tabell([["Grunnstoff", "Del av kroppen (masse)"], ["oksygen O", "65 %"], ["karbon C", "18 %"], ["hydrogen H", "10 %"], ["nitrogen N", "3 %"], ["kalsium Ca", "1,5 %"], ["fosfor P", "1 %"]]) },
    { t: "Hva gjør de? **Nitrogen** finnes i proteiner og DNA. **Fosfor** finnes i DNA, bein og energistoffet ATP. **Kalium** styrer vannet i plantene. **Magnesium** sitter midt i klorofyllet. **Kalsium** gir sterke bein, og **jern** frakter oksygen i blodet." },
    { t: "Atomer blir ikke brukt opp. De går i **kretsløp**. Følg karbonet: Planter tar det inn ved fotosyntese, og alt som puster, slipper det ut igjen. Trykk på pilene.", f: F.bilde("karbonkretslop", { utforsk: true }) },
    { t: "Lufta er 78 % **nitrogen**, men plantene kan ikke bruke gassen direkte. Bakterier i knoller på røttene til kløver, erter og bønner gjør den om til noe plantene kan ta opp. Fabrikker gjør det samme når de lager mineralgjødsel, men bruker mye energi.", f: F.bilde("nitrogenkretslop", { utforsk: true }) },
    { t: "**Fosfor** går ikke gjennom lufta. Det kommer fra berg og går sakte gjennom jord, planter og dyr. Fosfat til gjødsel hentes fra gruver i få land, og kilden er begrenset. Derfor er det lurt å bruke fosforet i møkk og slam på nytt.", f: F.bilde("fosforkretslop", { utforsk: true }) },
    { t: "**Vi påvirker kretsløpene.** Når vi brenner olje og kull, flytter vi karbon som har ligget i millioner av år, til lufta. Når vi gjødsler for mye, renner nitrogen og fosfor ut i vann og gir oppblomstring av alger. Når algene råtner, forsvinner oksygenet fra bunnen." },
    { t: "Jordbruket står for omtrent **10 %** av Norges utslipp av klimagasser (Miljødirektoratet, 2025), mest metan fra kyr og sau og lystgass fra gjødsel. Samtidig lager jordbruket mat, tar vare på landskap, og kan lagre karbon i jorda." },
    { t: "Karbon til CO₂: Ett karbonatom veier 12, og to oksygenatomer veier 32. 12 kg karbon blir altså 44 kg CO₂. Derfor veier gassen mer enn det som brant: Oksygenet kommer fra lufta.", f: F.steg([R`\text{C}+\text{O}_2\rightarrow\text{CO}_2`, R`12\,\text{kg}+32\,\text{kg}=44\,\text{kg}`, R`\frac{44}{12}\approx 3{,}67`]) }
  ],
  Q: `
1 # Hvilket grunnstoff finnes i alle proteiner, men ikke i sukker? # Nitrogen # Karbon ~ Det er i begge.|Jern|Kalsium # Sukker og fett består av karbon, hydrogen og oksygen. Proteiner har nitrogen i tillegg.
1 # Hvilken gass er det mest av i lufta? # Nitrogen # Oksygen ~ Det er ca. 21 %.|Karbondioksid|Hydrogen # Omtrent 78 %.
1 # Hva trenger plantene fra lufta for å lage sukker? # Karbondioksid # Nitrogengass|Metan|Edelgass # Fotosyntesen gjør karbondioksid og vann til sukker og oksygen.
12 # Hvilket grunnstoff er det mest av i kroppen din, målt i masse? # Oksygen # Karbon|Kalsium ~ Det er bare rundt 1,5 %.|Nitrogen # Vann er det meste av kroppen, og oksygen er tyngst i vannmolekylet. # Finn det største tallet. # kr
2 # Hvilken plante har bakterier som binder nitrogen fra lufta? # Kløver # Hvete|Gran|Potet # Bakteriene lever i knoller på røttene. Erter og bønner har også slike.
2 # Hva skjer når gjødsel renner ut i et vann? # Algene vokser kraftig # Vannet blir helt klart|Fisken får mer oksygen|Vannet fryser fortere # Når algene dør, bruker nedbryterne opp oksygenet på bunnen.
2 # Hvorfor er det ingen pil fra lufta i dette kretsløpet? # Fosfor finnes ikke som gass i naturen # Fosfor går så fort opp i lufta at det ikke synes|Plantene tåler ikke fosfor|Fosfor er for lett # Fosfor går fra berg til jord, planter og dyr og videre til vann. # Hva er annerledes enn i karbonkretsløpet? # fo
2 # Hvilke av disse slipper karbon ut i lufta? # Celleånding|Forbrenning av olje # Fotosyntese ~ Den tar karbon inn.|At torv dannes i myr # Alt som puster, slipper ut CO₂. Forbrenning av olje slipper ut karbon som har vært lagret lenge.
23 # Hva gjør bakteriene som er merket «denitrifikasjon»? # Gjør nitrat om til nitrogengass # Tar nitrogen fra lufta|Lager proteiner av gass|Spiser planter # Det skjer i våt jord med lite oksygen. Det kan også bli litt lystgass. # Hvilken vei går pila? # ni
3 # Hvorfor er karbon fra ved noe annet enn karbon fra kull? # Treet tok karbonet fra lufta for noen tiår siden # Ved har ikke karbon|Kull brenner ikke|Karbonet i ved er en annen isotop som er ufarlig # Er skogen like stor etterpå, tas CO₂ opp igjen. Kull har ligget i millioner av år. Men det tar tid før ny skog har vokst opp.
3 # Hvorfor får bladene til en plante som mangler magnesium, gule felter? # Klorofyllet trenger magnesium # Gule felter er tegn på mye sol|Magnesium er et gult stoff|Planten har fått for mye vann # Magnesium sitter i midten av klorofyllmolekylet. Uten det blir det mindre fotosyntese.
3 # Hvorfor er mineralgjødsel både nyttig og en utfordring? # Den gir store avlinger, men krever energi og kan renne ut # Den virker ikke på korn|Den gir bare fosfor, aldri nitrogen|Den er forbudt i Norge # Riktig mengde til riktig tid gir mye mat og lite utslipp.
3 # En ku slipper ut metan. Hvor dannes gassen? # I vomma, av mikrober som bryter ned gras # I lungene, av luft|I huden|I melka # Vomma er uten oksygen. Mikrobene gjør at kua kan leve av gras, som vi ikke kan spise.
34 # Fosfat til gjødsel er en begrenset ressurs. Hvilket tiltak hjelper mest? # Bruke møkk og slam på nytt # Gjødsle dobbelt i år|La møkka renne ut|Dyrke uten planter # Fosforet er allerede på gården. God fordeling sparer penger og vann.
4 # En bonde sår kløver sammen med graset. Hvilken fordel gir det? # Mindre behov for nitrogengjødsel # Mer ugress|Dyrere fôr|Mindre protein i fôret # Kløver binder nitrogen og har mye protein. Ulempen kan være at den tåler vinteren dårligere enn graset.
4 # Hvorfor kan jord som er full av mold, både lagre karbon og gi gode avlinger? # Mold holder på vann og næring og er laget av karbon fra planter # Mold er bare sand|Karbon gjør jorda tørr|Mold stopper alt liv # Halm, røtter og husdyrgjødsel gir mer mold. Mye pløying kan bryte den ned.
4 # Vannet i en innsjø er blitt grønt om sommeren. Hvilken måling er mest nyttig? # Fosfor i vannet og i bekkene inn # Hvor mange båter som er på vannet | Antall blader på trærne rundt | Hvor dyp innsjøen er midt på # I ferskvann er fosfor ofte det som begrenser algene. Da finner du kilden: åker, kloakk eller annet.
45 # Hvor mye CO₂ blir det når 3 kg karbon brenner helt? # 11 kg # 3 kg ~ Husk at oksygenet fra lufta også er med.|9 kg|44 kg # 3 · 44/12 = 11 kg.
5 # En dam med mye døde alger har lite oksygen på bunnen. Hva er rekkefølgen av årsaker? # For mye næring gir alger, og nedbryting bruker opp oksygenet # Algene spiser oksygenet mens de lever|Fisken puster ut for mye nitrogen|Kulde trekker oksygenet ned # Algene lager oksygen mens de lever, men når de råtner, bruker bakteriene det opp.
5 # To gårder har like mange dyr. A har lagret møkka tett og sprer om våren. B sprer om høsten på bar jord. Hva er mest sannsynlig? # B mister mer nitrogen og fosfor til vann # A mister mest fordi lageret er tett|Begge mister like mye, siden dyretallet er likt|B får høyere avling neste år # Om høsten tar ikke plantene opp næringen, og regnet vasker den ut.
5 # «Mer CO₂ i lufta er bare bra, for plantene vokser bedre.» Hva mangler i påstanden? # Klimaendringene, som kan gi tørke og flom # At planter ikke bruker CO₂|At CO₂ ikke er en gass|At planter vokser best uten lys # Noen planter kan vokse mer, men varme, tørke og skadedyr kan ta bort gevinsten.`,
  P: `
1 # Atomer brukes om igjen i kretsløp. # Atomer forsvinner når planter dør.
1 # Lufta er mest nitrogen. # Lufta er mest oksygen.
2 # Bakterier i rotknoller binder nitrogen. # Alle planter kan bruke nitrogengass rett fra lufta.
2 # For mye gjødsel kan gi algeoppblomstring. # Mer gjødsel er alltid bra for vannet.
3 # Fosfor går ikke gjennom lufta. # Fosfor er en vanlig gass i lufta.
3 # Fossilt karbon har vært lagret i millioner av år. # Olje blir dannet på noen få år.
4 # Mold inneholder karbon. # Mold er bare knust stein.
4 # Metan fra kyr dannes av mikrober i vomma. # Metan fra kyr dannes i lungene.
5 # To innsjøer kan reagere ulikt på like mye næring. # Alle innsjøer reagerer akkurat likt på næring.`,
  B: `
1 # kretsløp # at et stoff går rundt og rundt i naturen # =
1 # fotosyntese # når planter lager sukker av karbondioksid, vann og lys # =
2 # celleånding # når celler bruker sukker og oksygen til energi # =
2 # nitrogenfiksering # når bakterier gjør nitrogengass om til noe planter kan bruke # =
3 # eutrofiering # at et vann får for mye næring # =|overgjødsling
3 # nedbryter # sopp eller bakterie som bryter ned døde planter og dyr # =|nedbrytere
4 # lystgass # klimagass som blir dannet når nitrogen omdannes i jorda # =
4 # sporstoff # grunnstoff som trengs i svært små mengder # =`,
  R: `
12 # Følg et karbonatom. Sett i rekkefølge. # CO₂ i lufta | Fotosyntese i graset | Kua spiser graset | Kua puster ut CO₂ # Atomet er det samme, men sitter i ulike stoffer.
345 # Hva skjer ved overgjødsling? Sett i rekkefølge. # Næring renner ut i vannet | Algene vokser kraftig | Algene dør og synker | Bakterier bryter dem ned | Oksygenet på bunnen blir brukt opp # Til slutt kan fisk og bunndyr dø.`,
  A: `
12 # Koble grunnstoffet til jobben. # nitrogen = proteiner | kalsium = bein | jern = blod | magnesium = klorofyll | fosfor = DNA og ATP #
345 # Koble tiltaket til hva det gjør med kretsløpet. # så kløver = binder nitrogen fra lufta | bruke møkk på nytt = sparer fosfor fra gruver | kantsone = holder næring borte fra vannet | la myra være = holder karbon i torva | drenere våt åker riktig = mindre lystgass #`,
  Y: `
23 # Planter får karbon fra [lufta|jorda|vannet] og nitrogen fra [jorda|sola|steinen]. # Karbon kommer inn gjennom bladene, og nitrat og ammonium gjennom røttene.
45 # Når algene råtner, bruker bakterier opp [oksygenet|fosforet|saltet]. Da kan [fisk og bunndyr|fugler|elver] dø. # Bunnen får ikke påfyll av oksygen fra overflaten.`,
  M: `
34 # Trykk på det som **øker** mengden karbon i lufta. # Skogen vokser. | *Kull brennes i et kraftverk. | Torv blir dannet i ei myr. | *Myra blir drenert. # De to andre lagrer karbon.`,
  S: [{ g: "123", sp: "Hvilket kretsløp hører det til?", k: ["Karbon", "Nitrogen"], hint: "Handler det om CO₂, eller om gjødsel og proteiner?", t: `
0 # Fotosyntese
0 # Forbrenning av bensin
0 # Celleånding
0 # Olje blir dannet
1 # Rotknoller på kløver
1 # Nitrat i jorda
1 # Lystgass fra gjødsel
1 # Bakterier som lager ammonium` },
    { g: "345", sp: "Gir tiltaket mindre utslipp til luft, mindre til vann, eller begge deler?", k: ["Luft", "Vann", "Begge"], hint: "Tenk på gass og på avrenning.", t: `
0 # Elektrisk traktor
0 # Tett dekke som holder på gassen fra møkka
0 # Fôr som gir mindre metan
1 # Kantsone langs elva
1 # Fangdam i bekken
2 # Riktig mengde gjødsel
2 # Spre møkk når plantene vokser` }],
  X: [[123, .8, paaBilde("karbonkretslop")], [234, .7, paaBilde("nitrogenkretslop")], [345, .6, paaBilde("fosforkretslop")],
    [345, 1.1, r => { if (r.sjanse(.5)) { const m = r.av([6, 12, 24, 30, 60, 120]), x = m * 44 / 12; return regn1(`Ei myr mister ${m} kg karbon når den blir drenert. Alt blir til CO₂. Hvor mye CO₂ er det?`, x, "kg", [R`\frac{44}{12}\cdot ${m}\,\text{kg}=${sg(x)}\,\text{kg}`], { feil: [[m, "Oksygenet fra lufta kommer i tillegg."], [m * 12 / 44, "Snu brøken: CO₂ veier mer enn karbonet."]] }); } const m = r.av([50, 60, 70, 80]), [navn, p] = r.av([["oksygen", 65], ["karbon", 18], ["nitrogen", 3], ["kalsium", 1.5]]), x = m * p / 100; return regn1(`En kropp på ${m} kg er ${tall(p)} % ${navn}. Hvor mange kilogram er det?`, x, "kg", [R`${tall(+(p / 100).toFixed(4))}\cdot ${m}\,\text{kg}=${tall(+x.toFixed(3))}\,\text{kg}`], { eks: Number.isInteger(x * 100) }); }]],
  rask: `
Mest av i lufta # nitrogen # oksygen|karbondioksid|argon
Finnes i alle proteiner # nitrogen # jern|kalsium|klor
Binder nitrogen fra lufta # kløver # hvete|gran|mose
For mye næring i vann gir # alger # is|klart vann|mer fisk
Fosfor kommer opprinnelig fra # berg # lufta|sola|regn
12 kg karbon blir # 44 kg CO₂ # 12 kg CO₂|32 kg CO₂|4 kg CO₂`
});

yf({
  id: "gjodsling", kap: "Gård, skog og hav", navn: "Gjødsling og jord", ikon: "🌱", om: "Naturbruk, og nyttig for alle som arbeider med planter. Jordprøver, riktig mengde gjødsel og friskt vann.",
  tips: "Hva mangler planten mest, og hva skjer med det som blir til overs?",
  F: { jo: () => F.bilde("jordsmonn", { navn: true }), av: () => F.tabell([["Nitrogen", "Avling per dekar"], ["0 kg", "250 kg"], ["5 kg", "420 kg"], ["10 kg", "530 kg"], ["15 kg", "560 kg"], ["20 kg", "560 kg"]]), pr: () => F.tabell([["Skifte", "pH", "Fosfor", "Kalium"], ["A", "5,3", "middels", "lavt"], ["B", "6,3", "høyt", "middels"], ["C", "6,2", "lavt", "lavt"]]), ko: () => F.bilde("kompost", { navn: true }) },
  forklar: () => [
    { t: "Når du høster korn, gras eller grønnsaker, fjerner du også næring fra åkeren. Derfor må den fylles på. Kunsten er å gi **nok, men ikke for mye**: Det du gir for mye av, koster penger, og kan havne i vannet eller lufta." },
    { t: "**Jorda** er mer enn underlag. Den holder på vann, luft, næring og enorme mengder liv. En teskje god jord kan ha flere hundre millioner bakterier. Trykk på lagene.", f: F.bilde("jordsmonn", { utforsk: true }) },
    { t: "Tre bokstaver er viktige på sekken: **N** (nitrogen), **P** (fosfor) og **K** (kalium). Står det 22-3-10, er 22 % av massen nitrogen, 3 % fosfor og 10 % kalium.", f: F.steg([R`40\,\text{kg}\cdot 0{,}22=8{,}8\,\text{kg N}`, R`40\,\text{kg}\cdot 0{,}03=1{,}2\,\text{kg P}`, R`40\,\text{kg}\cdot 0{,}10=4{,}0\,\text{kg K}`]) },
    { t: "**Minimumsloven:** Det stoffet det er minst av i forhold til behovet, bestemmer veksten. Mangler planten kalium, hjelper det ikke å gi mer nitrogen. Tenk på en tønne av planker: Vannet når bare så høyt som den korteste planken." },
    { t: "Avlingen øker mest av de første kiloene. Så flater den ut. Det siste kiloet kan koste mer enn det gir, og renner lettere ut. Se på tabellen: Fra 15 til 20 kg nitrogen skjer det ingenting.", f: F.tabell([["Nitrogen", "Avling per dekar"], ["0 kg", "250 kg"], ["5 kg", "420 kg"], ["10 kg", "530 kg"], ["15 kg", "560 kg"], ["20 kg", "560 kg"]]) },
    { t: "**pH i jorda** avgjør hvor lett plantene får tak i næringen. De fleste kulturplanter liker pH mellom 6 og 6,5. Er jorda for sur, sprer bonden **kalk**. Blåbær og rododendron liker derimot sur jord. En jordprøve viser hva som trengs.", f: F.tabell([["Skifte", "pH", "Fosfor", "Kalium"], ["A", "5,3", "middels", "lavt"], ["B", "6,3", "høyt", "middels"], ["C", "6,2", "lavt", "lavt"]]) },
    { t: "**Husdyrgjødsel** og kompost er næring på nytt. De gir også mold. Men de må spres når plantene vokser. Nye regler fra 2025 setter frister for når møkka kan spres, og grensen for fosfor per dekar blir strengere fram mot 2033.", f: F.bilde("kompost", { utforsk: true }) },
    { t: "**HMS:** Møkk i en tank eller kjeller lager gasser. **Hydrogensulfid** kan slå ut et menneske på sekunder, og gassen kan ikke alltid luktes. Gå aldri ned i en gjødseltank, og luft godt når møkka røres. Faller noen om, skal du **ikke** gå etter. Ring 113 og 110. Mange er døde fordi de ville hjelpe." }
  ],
  Q: `
1 # Hva står N, P og K for? # Nitrogen, fosfor og kalium # Natrium, fosfor og kalsium ~ Na er natrium, og Ca er kalsium.|Nikkel, platina og krypton|Næring, plante og korn # K kommer av det latinske ordet kalium.
1 # Hvorfor må åkeren få påfyll av næring? # Avlingen tar med seg næring bort # Regnet gjør jorda lettere|Plantene lager for mye næring|Jorda blir for tung # Alt vi høster, inneholder grunnstoffer fra jorda.
1 # Hva brukes kalk til i jordbruket? # Gjøre jorda mindre sur # Gjøre jorda surere|Farge kornet|Drepe alle bakterier # Kalk er basisk og hever pH.
12 # Hvilket lag er mørkest og har mest liv? # Humuslaget # Berggrunnen|Løs stein|Undergrunnsjorda # Der brytes døde planter og dyr ned. # Se øverst i figuren. # jo
2 # En sekk er merket 22-3-10. Hva er det mest av i sekken? # Nitrogen # Fosfor|Kalium|Kalsium # Første tall er nitrogen: 22 % av massen.
2 # Hvilket skifte bør kalkes? # A # B|C|Ingen av dem # pH 5,3 er for surt for de fleste kulturplanter. # Hvilken pH er lavest? # pr
2 # Hva sier minimumsloven? # Det stoffet planten mangler mest, bestemmer veksten # Planter trenger minst mulig av alt|Den minste planten vokser fortest|Du skal alltid gi minst mulig vann # Mer av alt det andre hjelper ikke når ett stoff mangler.
2 # Når bør husdyrgjødsel spres? # Når plantene vokser og kan ta den opp # På frossen mark ~ Da renner den ut når det tiner.|Rett før et kraftig regnvær|Midt på vinteren # Da blir mest mulig av næringen til avling.
23 # Hvor mye mer avling får du når du går fra 15 til 20 kg nitrogen? # Ingenting # 5 kg|30 kg|560 kg # 560 − 560 = 0. De siste 5 kiloene er bortkastet og kan gi avrenning. # Sammenlign de to nederste radene. # av
3 # Hvorfor gir skifte B god vekst uten ekstra fosfor? # Jorda har høyt innhold fra før # Planter trenger ikke fosfor|pH er for lav til at det virker|Fosfor kommer fra lufta # Å gi mer av noe jorda har nok av, gir ikke mer avling. # Se etter ordet «høyt». # pr
3 # Hvorfor er kompost med bare gras ofte illeluktende? # Den har lite luft, så bakterier uten oksygen tar over # Gras er giftig|Kompost skal alltid lukte vondt|Bakteriene fryser # Bland inn tørt, brunt materiale som flis og løv, og vend komposten. # Hva trenger bakteriene? # ko
3 # Hvorfor kan for mye nitrogen gi korn som legger seg? # Stråene blir lange og svake # Kornet blir for tungt av regn|Røttene forsvinner|Kornet blir til gras # Da er det vanskelig å treske, og kornet kan bli mugget.
3 # En traktor kjører på våt jord. Hvorfor kan det senke avlingen i flere år? # Jorda blir pakket, og røttene får lite luft # Jorda blir for varm av dekkene|Dekkene tar med seg næringen|Traktoren gjør jorda sur # Porene med luft og vann klemmes sammen. Vent til jorda er tørr, eller bruk brede dekk med lavt trykk.
34 # Hva er best i åkeren etter høsting for å hindre utvasking? # Så en fangvekst som tar opp næring # La jorda ligge naken hele vinteren|Spre ekstra gjødsel sent på høsten|Pløye langs bratte bakker nedover # Fangveksten holder på nitrogenet og beskytter jorda mot regn.
4 # En gård har mye møkk og høyt fosfor i jorda. Naboen dyrker korn uten dyr. Hva er den beste løsningen? # Selge eller bytte møkk til naboen # Spre alt på den nærmeste åkeren|Brenne møkka|Tømme den i bekken # Da får naboen fosfor og mold, og det blir mindre avrenning.
4 # Hvorfor er en fangdam i en bekk nyttig? # Jord og fosfor synker til bunns før vannet renner videre # Den gjør vannet varmere til fisk | Den gir bonden mer regn | Den stopper alle planter # Mest fosfor er festet til jordpartikler. Dammen må tømmes av og til.
4 # To like planter får samme gjødsel, men i ulik jord: pH 5 og pH 6,5. Den i sur jord blir mindre. Hva er en god forklaring? # Næringen er vanskeligere å ta opp ved lav pH # Sur jord har ikke vann|Planter tar bare opp næring om natta|Lav pH gir for mye fosfor # Fosfor bindes lettere til andre stoffer i sur jord. Kalking løser det ofte.
45 # En kollega faller om ved en gjødselkum. Hva gjør du? # Holder meg unna og ringer 113 og 110 # Klatrer ned og drar kollegaen opp ~ Gassen kan slå deg ut på sekunder.|Holder pusten og hopper ned|Venter til gassen har luftet seg ut, og går ned # Redning i kum krever åndedrettsvern og opplæring. Å ringe raskt er det som hjelper.
5 # Åker 1 får 10 kg N og gir 530 kg. Åker 2 får 15 kg N og gir 560 kg. Nitrogen koster 20 kr per kg, og korn selges for 4 kr per kg. Hva lønner seg best? # 10 kg, for de siste 5 kiloene gir bare litt mer # 15 kg, for mest avling er alltid best | Begge er like, for prisen er den samme | Ingen av dem, for 0 kg er billigst # 5 kg N koster 100 kr og gir 30 kg korn, altså 120 kr. Differansen er bare 20 kr, og da kommer arbeid og fare for avrenning i tillegg.
5 # Jordprøven viser lavt kalium, men avlingen er god. Hva bør du gjøre? # Følge med, og gi litt kalium til neste vekst # Gi så mye nitrogen som mulig|Slutte med jordprøver|Kalke dobbelt # Avlingen fjerner kalium hvert år, så jorda blir fattigere. Ta ny prøve etter noen år.
5 # Du skal undersøke om kompost gir bedre vekst enn mineralgjødsel. Hva er den viktigste regelen? # Alt annet må være likt, og hver gruppe må ha flere planter # Alle plantene må få ulik mengde vann|Bare én plante i hver gruppe, så går det fortere|Kompostplantene bør stå i mest sol # Gi også lik mengde nitrogen, ellers måler du mengden, ikke typen.`,
  P: `
1 # NPK er nitrogen, fosfor og kalium. # NPK er natrium, platina og krypton.
1 # Kalk hever pH i jorda. # Kalk gjør jorda surere.
2 # For mye gjødsel kan renne ut i vannet. # Ekstra gjødsel blir bare liggende til neste år.
2 # En jordprøve viser hva jorda mangler. # Du kan se med øyet om jorda mangler kalium i dag.
3 # Mer nitrogen hjelper ikke når planten mangler kalium. # Mangel på ett stoff kan alltid dekkes med mer av et annet.
3 # Møkk kan lage farlige gasser. # Gass fra møkk er ufarlig så lenge du holder deg i ro.
4 # Den siste delen av gjødselen gir minst ekstra avling. # Avlingen øker like mye for hvert kilo gjødsel.
4 # Fangvekster tar opp næring om høsten. # Naken jord holder best på næringen om vinteren.
5 # Et godt forsøk har like forhold og flere planter. # Én plante er nok til å vise hva som er best.`,
  B: `
1 # mineralgjødsel # gjødsel laget i fabrikk # =|kunstgjødsel
1 # husdyrgjødsel # møkk og urin fra dyr # =
2 # kompost # rester av planter som er brutt ned til jord # =
2 # jordprøve # prøve som viser pH og næring i jorda # =
3 # avrenning # at vann tar med seg jord og næring ut av åkeren # =
3 # fangvekst # plante som sås for å holde på næring om høsten # =
4 # hydrogensulfid # svært giftig gass fra møkk # =
4 # jordpakking # at tunge maskiner trykker sammen jorda # =`,
  R: `
12 # Lag gjødslingsplan. Sett i rekkefølge. # Ta jordprøver | Finn hva jorda mangler | Beregn mengden | Spre når plantene vokser | Mål avlingen # Resultatet hjelper deg neste år.
345 # Sett lagene i jorda fra **øverst** til **nederst**. # humuslag | matjord | undergrunnsjord | løs stein | berggrunn # Jo lenger ned, jo mindre liv og mold.`,
  A: `
12 # Koble stoffet til hva det er viktigst for i planten. # nitrogen = blader og grønnfarge | fosfor = røtter og energi | kalium = vannbalanse | kalk = riktig pH #
345 # Koble problemet til tiltaket. # sur jord = kalk | næring som renner ut = kantsone og fangvekst | pakket jord = lavere trykk i dekkene | for lite mold = husdyrgjødsel og halm | gass ved røring av møkk = god lufting og avstand #`,
  Y: `
23 # Møkk bør spres når plantene [vokser|er visne|er frosset], for da tar de opp [næringen|luften|kalken]. # Ellers kan regnet vaske den ut.
45 # En sekk på 500 kg merket 22-3-10 inneholder [110 kg|22 kg|220 kg] nitrogen og [15 kg|3 kg|150 kg] fosfor. # 0,22 · 500 = 110 og 0,03 · 500 = 15.`,
  M: `
34 # Trykk på det som gir **størst fare for avrenning**. # Han sår kløver om våren. | *Hun sprer møkk på frossen mark. | De har gras langs bekken. | *Han pløyer bratt jord om høsten. # Naken og frossen jord tar ikke imot vannet.`,
  S: [{ g: "123", sp: "Gir det mer eller mindre næring i vannet?", k: ["Mer", "Mindre"], hint: "Blir næringen i jorda, eller renner den ut?", t: `
0 # Gjødsling rett før styrtregn
0 # Naken jord om vinteren
0 # Lekkasje fra gjødsellageret
0 # Dobbelt så mye som planten trenger
1 # Kantsone langs bekken
1 # Fangvekst om høsten
1 # Riktig mengde etter jordprøve
1 # Fangdam` },
    { g: "345", sp: "Mineralgjødsel eller husdyrgjødsel?", k: ["Mineral", "Husdyr"], hint: "Hvem er laget i fabrikk, og hvem gir mold?", t: `
0 # Nøyaktig innhold på sekken
0 # Lett å spre jevnt
0 # Lages med mye energi
1 # Gir mold til jorda
1 # Innholdet varierer og bør måles
1 # Finnes på gården fra før
1 # Kan lage hydrogensulfid når den røres` }],
  X: [[123, .7, paaBilde("jordsmonn", ["humus", "matjord", "under", "forvitret", "berg", "mark"])], [12, .5, paaBilde("kompost")],
    [2345, 1.5, r => { const [m, N, P, K] = r.av([["22-3-10", 22, 3, 10], ["18-3-15", 18, 3, 15], ["12-4-18", 12, 4, 18], ["25-2-6", 25, 2, 6]]), v = r.av([20, 30, 40, 50, 60]), k = r.hel(0, 2), p = [N, P, K][k], n = ["nitrogen", "fosfor", "kalium"][k], x = v * p / 100; return r.sjanse(.6) ? regn1(`Du sprer ${v} kg gjødsel per dekar. Sekken er merket ${m}. Hvor mye ${n} får hvert dekar?`, x, "kg", [R`${tall(p / 100)}\cdot ${v}\,\text{kg}=${tall(+x.toFixed(2))}\,\text{kg}`], { eks: true, feil: [[v * p, "Prosent betyr per hundre. Del på 100."], ...[N, P, K].filter((_, i) => i !== k).map(q => [v * q / 100, "Du brukte feil tall. Rekkefølgen er nitrogen, fosfor, kalium."])], hint: "Rekkefølgen på sekken er N-P-K." }) : (() => { const b = r.av([6, 8, 9, 11, 12]), y = b / (N / 100); return regn1(`Kornet trenger ${b} kg nitrogen per dekar. Gjødselen er merket ${m}. Hvor mange kilogram gjødsel trengs per dekar?`, y, "kg", [R`\frac{${b}\,\text{kg}}{${tall(N / 100)}}=${sg(y)}\,\text{kg}`], { feil: [[b * N / 100, "Du trenger mer gjødsel enn nitrogen, for bare en del av sekken er nitrogen."]], hint: "Del på andelen nitrogen." }); })(); }],
    [345, .8, r => { const a = r.av([4, 8, 12, 25, 40]), t = r.av([3, 4, 5]), x = a * t; return regn1(`Et jorde er ${a} dekar og skal ha ${t} tonn husdyrgjødsel per dekar. En vogn tar 10 tonn. Hvor mange lass må du kjøre? Det siste trenger ikke være fullt.`, Math.ceil(x / 10), "lass", [R`${a}\cdot ${t}\,\text{tonn}=${x}\,\text{tonn}`, R`\frac{${x}}{10}=${tall(x / 10)}`], { eks: true, t: x % 10 ? "Del på 10, og rund opp, for det siste lasset må også kjøres." : "Finn totalen, og del på det vogna tar.", hint: "Finn totalen først." }); }]],
  rask: `
N på gjødselsekken # nitrogen # natrium|nikkel|neon
K på gjødselsekken # kalium # kalk|krom|kalsium
Sur jord får # kalk # eddik|sand|salt
100 kg av 22-3-10 har # 22 kg nitrogen # 3 kg nitrogen|10 kg nitrogen|35 kg nitrogen
Møkk spres når # plantene vokser # det er frost|det regner mest|det er vinter
Farlig gass fra møkk # hydrogensulfid # oksygen|helium|nitrogen`
});

/* ============================== 10. LYD OG TRÅDLØST (informasjonsteknologi og medieproduksjon) ============================== */
// Et rom sett fra siden: direkte lyd, refleksjon i taket, demping på veggen og en vegg mot naboen
const ROM = [["direkte lyd", "går rett fra høyttaleren til øret, og kommer først fram"], ["refleksjon", "lyden spretter i det harde taket og kommer litt senere"], ["demping", "tykt, porøst materiale tar opp lyden, så lite spretter tilbake"], ["lyd til naboen", "litt av lyden får veggen til å svinge og går gjennom"]];
const rom = ({ navn = true, spor = -1 } = {}) => {
  const m = [[150, 112], [116, 46], [232, 74], [304, 126]];
  let ut = `<rect x="16" y="14" width="236" height="150" fill="#fdf6e6"/><rect x="10" y="8" width="256" height="10" fill="#8b93a7"/><rect x="10" y="160" width="256" height="10" fill="#8b93a7"/><rect x="8" y="8" width="10" height="162" fill="#8b93a7"/><rect x="256" y="8" width="12" height="162" fill="#8b93a7" stroke="#1d1a2f" stroke-width="1"/>`;
  for (let i = 0; i < 6; i++) ut += `<path d="M256 ${34 + i * 20}l-13 10l13 10z" fill="#5b4fc7" stroke="#1d1a2f" stroke-width="1"/>`;
  ut += `<rect x="28" y="100" width="28" height="60" rx="3" fill="#3a3550" stroke="#1d1a2f" stroke-width="1.5"/><circle cx="42" cy="116" r="6" fill="#aab2c8"/><circle cx="42" cy="140" r="10" fill="#aab2c8"/><circle cx="200" cy="112" r="13" fill="#e8b48c" stroke="#1d1a2f" stroke-width="1.5"/><path d="M182 160c0-22 8-32 18-32s18 10 18 32z" fill="#2f8f6b" stroke="#1d1a2f" stroke-width="1.5"/>`;
  ut += F.linje(60, 118, 184, 114, { f: "#1d5fd6", b: 3, pil: true }) + F.linje(58, 108, 122, 20, { f: "#c4471b", b: 2.5 }) + F.linje(122, 20, 188, 100, { f: "#c4471b", b: 2.5, pil: true }) + F.linje(270, 146, 334, 146, { f: "#7a45c9", b: 2, stiplet: true, pil: true });
  m.forEach((a, i) => { ut += `<circle cx="${a[0]}" cy="${a[1]}" r="12" fill="${i === spor ? "#ffd23f" : "#fff"}" stroke="#1d1a2f" stroke-width="1.5"/><text x="${a[0]}" y="${a[1] + 5}" font-size="15" font-weight="800" text-anchor="middle" fill="#1d1a2f">${i === spor ? "?" : i + 1}</text>`; });
  if (navn) ROM.forEach((v, i) => { ut += F.tx(i % 2 ? 180 : 14, 194 + (i >> 1) * 20, `${i + 1} ${v[0]}`, { s: 14, a: "start" }); });
  return F.svg(340, navn ? 222 : 176, ut, { alt: "Et rom sett fra siden med en høyttaler til venstre og en person som lytter til høyre. Fire tall viser hvor lyden går" + (navn ? ": " + ROM.map(v => v[0]).join(", ") : ""), maks: 430 });
};
const IMP = "Informasjonsteknologi og medieproduksjon.";

yf({
  id: "lyd", kap: "Lyd og trådløst", navn: "Lyd er bølger", ikon: "🎙️", om: IMP + " Frekvens, bølgelengde, desibel og hørselen din.",
  tips: "Frekvens er hvor ofte det svinger. Amplitude er hvor mye.",
  F: { ly: () => F.bilde("lyd", { navn: true }), db: () => F.bilde("desibel", { navn: true }), to: () => F.sim("tone", { f: 200, a: 6 }, { avlesning: ["svingetid", "bolgelengde"] }), tid: () => F.tabell([["Lydnivå", "Trygg tid per dag"], ["85 dB", "8 timer"], ["88 dB", "4 timer"], ["91 dB", "2 timer"], ["94 dB", "1 time"], ["97 dB", "30 min"], ["100 dB", "15 min"]]) },
  forklar: () => [
    { t: "Lyd starter med noe som **svinger**: en streng, stemmebånd eller membranen i en høyttaler. Den dytter på lufta og lager områder som er tette (**fortetninger**) og tynne (**fortynninger**). Lufta blir ikke med til øret. Det er svingningen som går videre. Trykk på delene.", f: F.bilde("lyd", { utforsk: true }) },
    { t: "**Frekvens** er antall svingninger per sekund, målt i **hertz (Hz)**. Høy frekvens gir lys tone. Unge mennesker hører fra omtrent 20 Hz til 20 000 Hz (20 kHz). **Amplituden** er hvor kraftig det svinger, og gir lydstyrken. Dra i glidebryterne.", f: F.sim("tone", { f: 200, a: 6 }) },
    { t: "Lyden går omtrent **340 m/s** i luft. **Bølgelengden** er hvor langt lyden kommer på én svingning. En basstone på 50 Hz er nesten sju meter lang, mens en lys tone på 5 000 Hz bare er noen centimeter.", f: F.steg([R`\lambda=\frac{v}{f}`, R`\lambda=\frac{340\,\text{m/s}}{50\,\text{Hz}}=6{,}8\,\text{m}`]) },
    { t: "Lyd trenger noe å gå i. I vann går den omtrent 1 500 m/s, altså over fire ganger så fort som i luft. I tomt rom er det ingen lyd. Fordi lyd er tregere enn bilde, må lyd og bilde **synkroniseres** når du filmer på lang avstand: 340 m gir et helt sekund." },
    { t: "Lydstyrke måles i **desibel (dB)**. Skalaen er ikke vanlig: **+10 dB** er ti ganger så mye lydenergi, og vi opplever det omtrent som dobbelt så høyt. To like høyttalere sammen gir bare 3 dB mer enn én.", f: F.bilde("desibel", { utforsk: true }) },
    { t: "Hørselen blir ikke reparert. Sansecellene i sneglehuset kan dø av for sterk lyd. For hver gang lyden øker med **3 dB**, halveres tiden du tåler. Arbeidstilsynet krever hørselsvern når arbeidsdagen i snitt er over 85 dB. Det gjelder også lydteknikere og folk på konsertscener.", f: F.tabell([["Lydnivå", "Trygg tid per dag"], ["85 dB", "8 timer"], ["88 dB", "4 timer"], ["91 dB", "2 timer"], ["94 dB", "1 time"], ["97 dB", "30 min"], ["100 dB", "15 min"]]) },
    { t: "En **mikrofon** gjør lyd om til et elektrisk signal, og en **høyttaler** gjør det motsatte. Datamaskinen måler signalet mange tusen ganger per sekund. For å få med en tone må du måle **mer enn dobbelt så ofte** som tonen svinger. Derfor brukes 44 100 eller 48 000 målinger per sekund.", f: F.sim("digitalisering", { m: 10, b: 3 }) }
  ],
  Q: `
1 # Hva må til for at det skal bli lyd? # Noe som svinger # Noe som er varmt|Noe som lyser|Noe som er tungt # Svingningen dytter på lufta og går videre som en bølge.
1 # Hva måles i hertz? # Frekvens # Lydstyrke ~ Den måles i desibel.|Bølgelengde|Fart # 1 Hz er én svingning per sekund.
1 # Du skrur frekvensen opp. Hva hører du? # En lysere tone # En sterkere tone ~ Det er amplituden.|En dypere tone|Ingen forandring # Høyere frekvens gir lysere tone. # Prøv i hodet: Blir bølgene tettere? # to
12 # Hvilken lyd er omtrent 60 dB? # Vanlig samtale # Hvisking|En konsert|Et jetfly # En konsert er ofte rundt 100 dB. # Finn 60 på skalaen. # db
2 # Hva skjer med luftpartiklene når lyden passerer? # De svinger fram og tilbake rundt samme sted # De flyr fra kilden til øret|De forsvinner|De blir tyngre # Det er energien som flytter seg, ikke lufta. # Les om lufta på tegningen. # ly
2 # Hvorfor hører vi ingen lyd i verdensrommet? # Det er ingen luft å svinge i # Det er for kaldt|Det er for mørkt|Lyden går for fort # Lyd må ha et stoff å gå gjennom: gass, væske eller fast stoff.
2 # Hvilke påstander er riktige? # Høyere amplitude gir sterkere lyd|Høyere frekvens gir lysere tone # Høyere amplitude gir lysere tone|Lavere frekvens gir svakere lyd # Tonehøyde og styrke er to ulike ting.
2 # Lynet kommer 3 sekunder før tordenen. Omtrent hvor langt unna er det? # 1 km # 3 km|340 m ~ Det er avstanden for ett sekund.|30 km # 3 · 340 m = 1 020 m.
23 # Hvor lenge kan du være i 94 dB uten hørselsvern på en dag? # 1 time # 8 timer|2 timer|15 minutter # Tiden halveres for hver 3 dB: 85 → 88 → 91 → 94. # Gå nedover i tabellen. # tid
3 # Hvorfor lager to like høyttalere bare 3 dB mer enn én? # Dobbel lydenergi er 3 dB på skalaen # Den ene demper den andre|Høyttalere kan ikke spille samtidig|Øret hører bare én om gangen # Desibel er en logaritmisk skala. Ti høyttalere gir 10 dB mer.
3 # Hvorfor må lyd tas opp med mer enn 40 000 målinger per sekund? # For å få med toner opp til 20 000 Hz # For at lyden skal bli høyere|For at filen skal bli mindre|Fordi mikrofonen trenger strøm # Du må måle mer enn dobbelt så ofte som den høyeste tonen svinger.
3 # Hva er riktig om å bruke hørselsvern på en konsert du jobber på? # Det skal brukes når nivået er over 85 dB # Det er bare for gamle folk | Øret venner seg til lyden etter noen konserter, så det trengs ikke | Musikk kan ikke skade hørselen # Sansecellene kommer ikke tilbake. Det finnes propper som demper likt i bass og diskant.
3 # En film er tatt opp 170 meter fra scenen. Lyden er tatt opp ved kameraet. Hva må du gjøre i redigeringen? # Flytte lyden et halvt sekund tidligere # Flytte lyden et halvt sekund senere ~ Lyden er allerede for sen.|Øke frekvensen|Ingenting, for lyd og lys er like raske # 170 m : 340 m/s = 0,5 s.
34 # Lydstyrken øker fra 60 dB til 80 dB. Hvor mange ganger større er lydenergien? # 100 # 20|2|1,3 # Hver 10 dB er ti ganger: 10 · 10 = 100. Vi opplever det omtrent som fire ganger så høyt.
4 # Du hører piping i ørene etter en jobb. Hva er mest fornuftig? # Hvile ørene, og bruke vern neste gang # Høre på høyere musikk for å dekke pipingen | Rense ørene med vattpinne | Vente til hørselen er helt borte # Piping (tinnitus) er et varsel. Varer den over et døgn eller to, bør du kontakte lege.
4 # En drone filmer mens vinden blåser. Opptaket har dyp rumling. Hvilken løsning er best? # Vindhette på mikrofonen, og filter for de laveste tonene # Å heve volumet | Å ta bort alle lyse toner | Å måle lyden sjeldnere # Vinden gir støt i mikrofonen med lav frekvens. Et lavkuttfilter fjerner dem.
4 # Mikrofon A er på 20 cm avstand fra munnen, mikrofon B på 2 m. Hvorfor høres B mer «rommete» ut? # Den får mer av lyden som har truffet veggene # Den får for mye strøm|Stemmen blir lysere på avstand|Mikrofonen står lavere # Nær munnen er den direkte lyden mye sterkere enn ekkoet.
45 # En tone på 15 000 Hz blir tatt opp med 20 000 målinger per sekund. Hva skjer? # Tonen blir gjengitt feil, som en annen tone # Den blir tatt opp helt riktig|Den blir bare svakere|Filen blir ødelagt # Du trenger mer enn 30 000 målinger. Med for få blir det en falsk tone (aliasing).
5 # Du skal undersøke om en vindhette demper bakgrunnsstøy. Hva må være likt i begge opptakene? # Avstand, sted, støykilde og innstillinger # Bare hetten|Bare personen som snakker|Ingenting, så lenge du hører forskjell # Du endrer bare én ting: med og uten hette. Gjør flere målinger.
5 # En app på mobilen viser 87 dB i et øvingsrom. Hva kan du si? # Nivået er omtrent ved grensen, og bør måles bedre # Rommet er helt trygt | Appen er like nøyaktig som et kalibrert måleapparat | Lyden er under 50 dB # Mobiler kan vise flere desibel feil. Bruk vern til du vet sikkert.
5 # Grafen fra et lydprogram viser at sangen er «klippet»: Toppene er flate. Hva er årsaken? # Signalet var sterkere enn systemet kan lagre # Sangeren hadde for lys stemme | Det ble målt for ofte | Mikrofonen var for langt unna # Det høres skurrete ut og kan ikke repareres helt. Ta opp litt svakere, og hev nivået etterpå.`,
  P: `
1 # Lyd er svingninger. # Lyd er små partikler som flyr til øret.
1 # Frekvens måles i hertz. # Frekvens måles i desibel.
2 # Lyd går raskere i vann enn i luft. # Lyd går like raskt i alt.
2 # Høy frekvens gir kort bølgelengde. # Høy frekvens gir lang bølgelengde.
3 # 10 dB mer er ti ganger så mye lydenergi. # 80 dB er dobbelt så mye energi som 40 dB.
3 # Tiden du tåler, halveres for hver 3 dB. # Du tåler 100 dB hele dagen hvis lyden er fin.
4 # Hørselsskade av lyd er oftest varig. # Døde sanseceller i øret vokser ut igjen på noen uker.
4 # Klippet lyd kan ikke repareres helt. # All dårlig lyd kan fikses i redigeringen.
5 # En app gir bare et omtrentlig lydnivå. # En app er like sikker som et kalibrert måleapparat.`,
  B: `
1 # frekvens # antall svingninger per sekund # =
1 # amplitude # hvor kraftig noe svinger # =
2 # bølgelengde # avstanden fra en topp til den neste # =
2 # desibel # enhet for lydnivå # =|dB
3 # tinnitus # piping eller susing i ørene uten en lyd utenfra # =|øresus
3 # sampling # å måle et signal mange ganger per sekund # =|punktprøving
4 # klipping # når et signal er for sterkt og toppene kuttes # =
4 # fortetning # område der luftpartiklene er presset sammen # =`,
  R: `
12 # Fra stemme til opptak. Sett i rekkefølge. # Stemmebåndene svinger | Lufta svinger | Membranen i mikrofonen svinger | Strømmen varierer i kabelen | Datamaskinen måler signalet # Når du spiller av, går det motsatt vei.
345 # Sett fra **lavest** til **høyest** lydnivå. # hvisking | samtale | trafikk | konsert | jetfly # Omtrent 30, 60, 80, 105 og 130 dB.`,
  A: `
12 # Koble ordet til det det beskriver. # frekvens = tonehøyde | amplitude = lydstyrke | hertz = svingninger per sekund | desibel = enhet for lydnivå #
345 # Koble problemet til løsningen. # klipping = senk nivået før opptak | vindstøy = hette på mikrofonen | mye romklang = flytt mikrofonen nærmere | for høyt nivå = hørselsvern og kortere tid | bilde før lyd = synkroniser i redigeringen #`,
  Y: `
23 # Når frekvensen dobles, blir bølgelengden [halvparten så lang|dobbelt så lang|den samme]. Tonen blir [lysere|dypere|sterkere]. # Farten er den samme, så flere svingninger må få plass på samme strekning.
45 # En økning på 20 dB er [100|20|2] ganger så mye lydenergi, og høres omtrent [fire|hundre|tjue] ganger så høyt ut. # Ti ganger for hver 10 dB, og omtrent dobbelt så høyt for hver 10 dB.`,
  M: `
34 # Trykk på det som gir **bedre lydopptak**. # Mikrofonen ligger på bordet to meter unna. | *Mikrofonen er 20 cm fra munnen. | Nivået står så høyt at det lyser rødt. | *Viften i rommet er slått av. # Kort avstand gir mye stemme og lite rom.`,
  S: [{ g: "123", sp: "Handler det om tonehøyde eller lydstyrke?", k: ["Tonehøyde", "Lydstyrke"], hint: "Frekvens og hertz, eller amplitude og desibel?", t: `
0 # Frekvens
0 # 440 Hz
0 # Bass og diskant
0 # Kort bølgelengde
1 # Amplitude
1 # 85 dB
1 # Volumknappen
1 # Hvisking og roping` },
    { g: "345", sp: "Trygt i åtte timer uten hørselsvern, eller ikke?", k: ["Trygt", "Bruk vern"], hint: "Grensen er 85 dB i snitt over en dag.", t: `
0 # Kontor, 45 dB
0 # Redigeringsrom, 65 dB
0 # Butikk, 60 dB
0 # Lese i stille rom, 30 dB
1 # Foran scenen, 102 dB
1 # Trommeøving, 95 dB
1 # Sirkelsag, 100 dB
1 # Lydprøve, 92 dB` }],
  X: [[123, .7, paaBilde("lyd")], [234, .4, paaBilde("desibel", ["hviske", "prat", "bil", "musikk", "jet"], { bareSpor: true, sp: "Hvilken lydkilde står ved spørsmålstegnet?" })],
    [23, .8, r => { const f = r.av([200, 500, 800, 1000, 1600]), v = r.av([["svingetid", 1000 / f, `Svingetiden skal være ${tall(+(1000 / f).toFixed(2))} ms.`]]); return simO("tone", `Still inn en tone som svinger ${tall(f)} ganger per sekund.`, { f: f === 400 ? 800 : 400 }, { f }, "frekvens", 20, `${tall(f)} svingninger per sekund er ${tall(f)} Hz. ${v[2]}`); }],
    [2345, 1.2, (r, n) => { const k = r.hel(0, n > 3 ? 2 : 1); if (k === 0) { const f = r.av([85, 100, 170, 200, 250, 400, 500, 680, 1000, 1700, 2000]), x = 340 / f; return regn1(`Lyden går 340 m/s. Hvor lang er bølgelengden til en tone på ${tall(f)} Hz?`, x, "m", [R`\lambda=\frac{v}{f}`, R`\lambda=\frac{340\,\text{m/s}}{${tall(f)}\,\text{Hz}}=${mf(x, "m")}`], { feil: [[340 * f, "Du skal dele på frekvensen, ikke gange."], [f / 340, "Snu brøken: farten står øverst."]] }); } if (k === 1) { const t = r.av([.2, .3, .5, .8, 1.5, 2, 2.5, 4]), x = 340 * t; return regn1(`Du filmer et smell langt unna, og lyden kommer ${tall(t)} s etter bildet. Hvor langt unna er det?`, x, "m", [R`s=v\cdot t`, R`s=340\,\text{m/s}\cdot ${tall(t)}\,\text{s}=${tall(+x.toFixed(1))}\,\text{m}`], { eks: true, feil: [[340 / t, "Avstand er fart ganger tid."]] }); } const s = r.av([1, 2, 5, 10]), b = r.av([16, 24]), x = 48000 * b * 2 * s * 60 / 8 / 1e6; return regn1(`Et opptak i stereo har 48 000 målinger per sekund, ${b} bit per måling og to kanaler. Det varer i ${s} min. Hvor stor er filen uten komprimering, i megabyte (MB)?`, x, "MB", [R`48\,000\cdot ${b}\cdot 2\cdot ${s * 60}=${tall(48000 * b * 2 * s * 60)}\,\text{bit}`, R`\frac{${tall(48000 * b * 2 * s * 60)}}{8\cdot 1\,000\,000}=${mf(x, "MB")}`], { feil: [[x * 8, "Det er megabit. Del på 8 for å få megabyte."], [x / 2, "Stereo har to kanaler."], [x / 60, "Gjør om minutter til sekunder."]], hint: "1 byte er 8 bit. Regn ut antall bit først." }); }]],
  rask: `
Svingninger per sekund # frekvens # amplitude|bølgelengde|fart
Lydfart i luft # ca. 340 m/s # ca. 34 m/s|ca. 3 400 m/s|300 000 km/s
Enhet for lydnivå # desibel # hertz|watt|volt
+3 dB gir trygg tid som er # halvparten # det dobbelte|det samme|en tidel
Vi hører opp til ca. # 20 000 Hz # 200 Hz|2 000 Hz|200 000 Hz
Høy tone har # kort bølgelengde # lang bølgelengde|lav frekvens|lav fart`
});

yf({
  id: "akustikk", kap: "Lyd og trådløst", navn: "Akustikk i rommet", ikon: "🎧", om: IMP + " Refleksjon, demping, etterklang og lyd som forsterker eller slukker lyd.",
  tips: "Hvor går lyden etter at den har truffet veggen?",
  F: { ro: () => rom(), mat: () => F.tabell([["Materiale", "Tar opp av lyden"], ["betong", "2 %"], ["vindu", "5 %"], ["gulvteppe", "30 %"], ["tykk gardin", "50 %"], ["akustikkplate", "90 %"]]), st: () => F.sim("staaende", { n: 2, v: 200 }, { vis: false }), et: () => F.soyler([["gymsal", 3], ["trapperom", 2.2], ["klasserom", .6], ["studio", .2]], { over: true, enhet: "s" }) },
  forklar: () => [
    { t: "**Akustikk** handler om hvordan lyd oppfører seg i et rom. Når lyden treffer en flate, skjer tre ting: Noe spretter tilbake (**refleksjon**), noe tas opp og blir til varme (**absorpsjon**), og noe går gjennom til naborommet.", f: rom() },
    { t: "Harde, glatte flater som betong, glass og fliser kaster nesten alt tilbake. Myke, porøse materialer som tepper, gardiner og akustikkplater tar opp mye. Lufta svinger inne i porene, og friksjon gjør lydenergien om til litt varme. Tallene er omtrentlige og gjelder mellomtoner. Dype basstoner går lettere gjennom tynne tepper og plater.", f: F.tabell([["Materiale", "Tar opp av lyden"], ["betong", "2 %"], ["vindu", "5 %"], ["gulvteppe", "30 %"], ["tykk gardin", "50 %"], ["akustikkplate", "90 %"]]) },
    { t: "**Etterklangstiden** er tiden det tar før lyden har sunket med 60 dB etter at kilden er stille. Tale trenger kort tid, ellers flyter ordene sammen. Kor og orgel kan gjerne ha to sekunder eller mer. I et studio er den svært kort.", f: F.soyler([["gymsal", 3], ["trapperom", 2.2], ["klasserom", .6], ["studio", .2]], { over: true, enhet: "s" }) },
    { t: "Vi kan regne ut tiden omtrent. *V* er volumet av rommet, og *A* er **absorpsjonsarealet**: arealet av hver flate ganger andelen den tar opp. Mer demping gir større *A* og kortere tid.", f: F.steg([R`T=0{,}16\cdot \frac{V}{A}`, R`T=0{,}16\cdot \frac{150}{20}=1{,}2\,\text{s}`]) },
    { t: "Når to bølger møtes, legger de seg sammen. Topp på topp gir sterkere lyd, og topp på bunn kan gi nesten stille. Det heter **interferens**. Støydempende hodetelefoner bruker det: En mikrofon hører støyen, og høyttaleren spiller den «opp ned». Flytt punktet P og se.", f: F.sim("interferens") },
    { t: "Mellom to vegger kan en basstone bli til en **stående bølge**: Noen steder i rommet er den svært sterk, andre steder nesten borte. Det samme skjer på en gitarstreng. Derfor bør du ikke mikse lyd med hodet midt i rommet eller i et hjørne.", f: F.sim("staaende", { n: 1, v: 260 }) },
    { t: "**Demping** og **isolering** er ikke det samme. Skum på veggen gir mindre klang inne i rommet, men stopper lite lyd til naboen. For å isolere trengs **tunge, tette vegger**, helst to lag uten kontakt med hverandre. Bass er vanskeligst, for lange bølger går lett rundt hjørner og får veggen til å svinge." }
  ],
  Q: `
1 # Hva er et ekko? # Lyd som er kastet tilbake # Lyd som er blitt sterkere|En ny lydkilde|Lyd som går gjennom veggen # En stor og hard flate reflekterer lyden, og du hører den litt senere.
1 # Hvilket materiale demper lyden best i et rom? # Tykke gardiner # Glass|Betong|Fliser # Myke, porøse materialer tar opp lyd.
1 # Hvilken pil viser lyden som kommer først fram til øret? # Nummer 1 # Nummer 2|Nummer 3|Nummer 4 # Den direkte lyden går den korteste veien. # Hvilken vei er kortest? # ro
12 # Hvilket rom har lengst etterklang? # Gymsalen # Klasserommet|Studioet|Trapperommet # Store rom med harde flater har lengst klang. # Høyeste søyle. # et
2 # Hvilken flate kaster tilbake mest lyd? # Betong # Gulvteppe|Tykk gardin|Akustikkplate # Betong tar bare opp 2 %, så 98 % reflekteres eller går gjennom. # Lavest tall gir mest refleksjon. # mat
2 # Hvilke tiltak gir **mindre etterklang** i et kontor? # Akustikkplater i taket|Tepper på gulvet # Større vinduer|Blanke fliser på veggen # Porøse materialer tar opp lyden.
2 # Hva er riktig om støydempende hodetelefoner? # De spiller støyen «opp ned» # De sender ut varm luft|De kutter alle høye toner med tykt skum|De slår av lyden rundt deg # Topp og bunn slukker hverandre. Det virker best på jevn, dyp støy.
2 # Hvorfor er det «hull» i lyden på noen steder i et rom? # Bølger slukker hverandre der # Lyden blir trett|Det er for mye luft der|Veggen suger lyden dit # Den direkte og den reflekterte bølgen møtes i utakt.
23 # Hva viser punktene som ligger stille på strengen? # Knuter # Buker|Lydkilder|Topper # Knutene står i ro, og bukene svinger mest. # Punktene der strengen krysser midtlinjen. # st
3 # Hvorfor hjelper ikke skumplater mot at naboen hører bassen? # Skummet er lett, og lange bølger går rett gjennom # Skummet lager bass|Bass går bare opp|Bassen blir lysere av å treffe skum # Isolering krever tunge og tette vegger, og at de ikke er festet sammen.
3 # En bil med høy musikk står bak et hus. Hvorfor hører du mest bass? # Lange bølger bøyer seg lettere rundt hindringer # Bass går fortere enn diskant ~ Alle toner går like fort i luft.|Diskanten er svakere i alle biler|Øret liker bass bedre # Det heter diffraksjon. Korte bølger blir lettere stoppet av vegger og dører.
3 # Hvorfor er tale vanskelig å forstå i en gymsal? # Klangen fra ett ord legger seg over det neste # Lyden går saktere i store rom|Luften er for tørr|Rommet er for varmt # Lyden fortsetter å sprette i flere sekunder.
3 # Et podkastrom har tre fliselagte vegger. Hva bør gjøres først? # Dekke veggene med porøst materiale # Male flisene|Flytte mikrofonen lenger unna|Bytte ut stolene med metallstoler # Det gir kortere etterklang, så stemmen blir klar.
34 # Etterklangen i et møterom er 2,0 s. Du monterer akustikkplater som dobler absorpsjonsarealet. Hva blir tiden? # 1,0 s # 4,0 s ~ Mer demping gir kortere tid.|2,0 s|0,2 s # Tiden er volum delt på absorpsjonsareal. Dobler du nederst, blir svaret halvparten.
4 # To høyttalere spiller samme basstone. Midt mellom dem er lyden svært svak. Hva er mest sannsynlig? # Den ene er koblet med motsatt polaritet # Begge er for sterke|Bass kan ikke høres midt i et rom|Lyden går for fort # Da går den ene membranen ut når den andre går inn, så bølgene slukker hverandre.
4 # Hvor bør mikrofonen stå for å få mest stemme og minst rom? # Nær munnen og vekk fra harde vegger # Midt i rommet | I et hjørne, helt inntil flisene | Høyt oppe ved taket # Kort avstand gir sterk direkte lyd. Et hjørne gir mye refleksjon og ekstra bass.
4 # Du skal spille inn i et rom uten akustikkplater. Hvilken løsning er billigst og virker? # Henge opp tepper og dyner # Åpne vinduene mot veien | Sette inn flere glassbord | Male taket blankt # Tykt stoff tar opp lyse toner godt. Bassen er vanskeligere å dempe.
45 # Etterklangstiden i en konsertsal faller når publikum kommer inn. Hvorfor? # Klær og kropper tar opp lyd # Folk lager vind|Rommet blir større|Lyden blir kaldere # Derfor blir lydprøven i tom sal annerledes enn konserten. Noen seter er laget for å dempe like mye tomme.
5 # Et kontor vil ha både åpent landskap og lite støy. Hvilken plan er mest gjennomtenkt? # Demping i taket, skjermer og egne rom for samtaler # Bare skumplater på én vegg|Harde gulv og høyere musikk|Å be alle hviske hele dagen # Flere tiltak virker sammen: mindre refleksjon, kortere vei for lyden og færre lydkilder.
5 # Du måler etterklang i et rom med ett klapp og får 0,9 s. Neste gang får du 0,6 s. Hva bør du gjøre? # Måle flere ganger og på flere steder # Velge det tallet du liker best | Si at rommet har endret størrelse | Bruke bare det høyeste tallet # Ta et gjennomsnitt, og bruk en kraftig, lik lyd hver gang.
5 # En eier vil kle alle vegger i et øvingsrom med skum «så naboen får fred». Hva svarer du? # Det gir bedre klang, men naboen trenger tunge, tette vegger # Det er perfekt, for skum stopper all lyd | Det er forbudt med skum | Skum gjør lyden sterkere hos naboen # Husk også brann: Bruk bare materialer som er godkjent til bygg. Noen typer skum brenner svært fort.`,
  P: `
1 # Harde flater reflekterer lyd. # Harde flater tar opp all lyd.
1 # Ekko er lyd som er kastet tilbake. # Ekko er en ny lyd fra fjellet.
2 # Myke materialer demper lyd. # Glass demper mer enn gardiner.
2 # Et stort, tomt rom har lang etterklang. # Et lite, møblert rom har lengst etterklang.
3 # Demping og isolering er to ulike ting. # Skum på veggen gjør rommet lydtett.
3 # To bølger kan slukke hverandre. # To lyder gir alltid sterkere lyd.
4 # Bass går lettere gjennom vegger enn lyse toner. # Lyse toner går lettest gjennom vegger.
4 # Tale trenger kort etterklang. # Tale blir tydeligst i en kirke uten tepper.
5 # Tunge og tette vegger isolerer best. # Et tynt skumlag isolerer like godt som en dobbel vegg.`,
  B: `
1 # refleksjon # at lyden kastes tilbake fra en flate # =
1 # absorpsjon # at et materiale tar opp lyden # =
2 # etterklang # lyd som henger igjen i rommet # =|etterklangstid
2 # akustikk # hvordan lyd oppfører seg i et rom # =
3 # interferens # at bølger legger seg sammen # =
3 # diffraksjon # at bølger bøyer seg rundt hindringer # =|bøyning
4 # stående bølge # bølge med faste knuter og buker # =
4 # lydisolering # å hindre at lyd går til et annet rom # =`,
  R: `
12 # Hva hører du når noen klapper i et stort rom? Sett i rekkefølge. # Den direkte lyden | Den første refleksjonen | Mange tette refleksjoner | Lyden dør ut # Den korteste veien kommer først fram.
345 # Sett materialene fra **minst** til **mest** opptak av lyd. # betong | vindu | gulvteppe | tykk gardin | akustikkplate # Se på hvor porøst materialet er.`,
  A: `
12 # Koble flaten til det den gjør med lyden. # betongvegg = reflekterer nesten alt | akustikkplate = tar opp det meste | åpen dør = slipper lyden ut | teppe = tar opp en del #
345 # Koble bølgefenomenet til eksempelet. # interferens = støydempende hodetelefoner | diffraksjon = du hører noen bak et hjørne | refleksjon = ekko fra et fjell | stående bølge = tonen fra en gitarstreng | absorpsjon = tykk gardin i studio #`,
  Y: `
23 # Et porøst materiale gjør lydenergi om til litt [varme|lys|vind]. Etterklangen blir da [kortere|lengre|sterkere]. # Lufta gnis mot fibrene i porene.
45 # Møtes topp og bunn, blir lyden [svakere|sterkere|lysere]. Møtes topp og topp, blir den [sterkere|svakere|dypere]. # Det heter interferens.`,
  M: `
34 # Trykk på tiltakene som hindrer at **naboen** hører lyden. # Tynt teppe på gulvet. | *Dobbel vegg med luft imellom. | Akustikkplater i taket. | *Tetting av sprekker rundt døra. # Lyd går lett gjennom sprekker. De to andre gir mest mindre klang inne.`,
  S: [{ g: "123", sp: "Reflekterer eller demper det mest?", k: ["Reflekterer", "Demper"], hint: "Hardt og glatt, eller mykt og porøst?", t: `
0 # Speil
0 # Betongvegg
0 # Fliser på badet
0 # Vindu
1 # Tykk gardin
1 # Sofa med stoff
1 # Mineralull
1 # Gulvteppe` },
    { g: "345", sp: "Hvilket fenomen er dette?", k: ["Refleksjon", "Interferens", "Diffraksjon"], hint: "Spretter den, legger den seg sammen, eller bøyer den seg?", t: `
0 # Ekko fra et fjell
0 # Klang i et trapperom
0 # Ultralyd som viser et foster
1 # Støydempende hodetelefoner
1 # Hull i bassen midt i rommet
1 # To like toner som gir svingende lyd
2 # Du hører noen bak hushjørnet
2 # Bassen kommer ut gjennom en smal døråpning og sprer seg` }],
  L: [{ g: "345", tittel: "Podkastrommet", tekst: "Skolen skal lage et podkastrom av et lager på 30 m³. Veggene er av betong og gulvet har fliser. I prøveopptaket er etterklangen 1,6 s. Elevene henger opp akustikkplater og legger teppe. Etterpå er absorpsjonsarealet 16 m². Klassen ved siden av hører fortsatt samtalen gjennom døra.", Q: `
Hvorfor var etterklangen så lang før? # Harde flater kastet lyden tilbake # Rommet var for stort|Mikrofonen var for god|Døra var åpen # Betong og fliser tar bare opp noen få prosent.
Hva blir etterklangstiden etterpå? # Omtrent 0,3 s # Omtrent 3 s|Omtrent 1,6 s|Omtrent 0,03 s # 0,16 · 30 / 16 = 0,3 s.
Hvorfor hører naboklassen fortsatt lyden? # Demping inne hindrer ikke at lyd går ut gjennom døra # Platene lager ny lyd|Teppet leder lyden|Etterklangen ble for kort # En tung dør med tette lister hjelper mer.` }],
  X: [[123, .7, r => { const k = r.hel(0, 3), a = ROM[k]; return r.sjanse(.5) ? vO("Hva viser tallet med spørsmålstegn?", stor(a[0]), ROM.filter(x => x !== a).map(x => stor(x[0])), `**${stor(a[0])}**: ${a[1]}.`, { fig: rom({ navn: false, spor: k }), hint: "Følg pila. Hvor kommer den fra, og hvor går den?" }) : vO(`Hvilket tall på tegningen passer? Lyden ${["går rett til øret", "spretter i taket", "blir tatt opp av materialet på veggen", "går ut til naboen"][k]}.`, String(k + 1), [1, 2, 3, 4].filter(x => x !== k + 1).map(String), `**${stor(a[0])}**: ${a[1]}.`, { fig: rom({ navn: false }), hint: "Følg pilene fra høyttaleren." }); }],
    [345, .7, r => { const n = r.av([1, 3, 4, 5]), v = r.av([200, 260, 300]); return simO("staaende", `Lag en stående bølge med ${n + 1} knuter.`, { n: 2, v }, { n }, "knuter", .4, `Endene er alltid knuter. ${n} ${n === 1 ? "buk" : "buker"} gir ${n + 1} knuter.`); }],
    [2345, 1.2, (r, n) => { const k = r.hel(n < 4 ? 0 : 1, n > 3 ? 2 : 1); if (k === 0) { const t = r.av([.1, .2, .4, .5, .6, 1, 1.2, 2]), x = 340 * t / 2; return regn1(`Du klapper mot en vegg og hører ekkoet etter ${tall(t)} s. Hvor langt unna er veggen? Lyden går 340 m/s.`, x, "m", [R`2s=340\,\text{m/s}\cdot ${tall(t)}\,\text{s}=${tall(+(340 * t).toFixed(1))}\,\text{m}`, R`s=\frac{${tall(+(340 * t).toFixed(1))}\,\text{m}}{2}=${tall(+x.toFixed(1))}\,\text{m}`], { eks: true, feil: [[340 * t, "Lyden går fram **og** tilbake. Del på 2."]] }); } if (k === 1) { const V = r.av([60, 90, 120, 150, 200, 240, 300]), A = r.av([10, 15, 20, 25, 30, 40]), x = .16 * V / A; return regn1(`Et rom er ${V} m³ og har et absorpsjonsareal på ${A} m². Hvor lang er etterklangstiden?`, x, "s", [R`T=0{,}16\cdot \frac{V}{A}`, R`T=0{,}16\cdot \frac{${V}}{${A}}=${mf(x, "s")}`], { feil: [[.16 * A / V, "Volumet skal stå øverst i brøken."], [V / A, "Du glemte tallet 0,16."]] }); } const a = r.av([20, 30, 40, 50]), al = r.av([[.9, "akustikkplater"], [.5, "tykke gardiner"], [.3, "gulvteppe"], [.02, "betong"]]), b = r.av([30, 60, 80]), be = al[0] === .02 ? .3 : .02, x = a * al[0] + b * be; return regn1(`Et rom har ${a} m² ${al[1]} som tar opp ${tall(al[0] * 100)} %, og ${b} m² ${al[0] === .02 ? "gulvteppe" : "betong"} som tar opp ${tall(be * 100)} %. Hvor stort er absorpsjonsarealet til sammen?`, x, "m²", [R`A=${tall(al[0])}\cdot ${a}+${tall(be)}\cdot ${b}`, R`A=${tall(+x.toFixed(2))}\,\text{m}^2`], { eks: true, feil: [[a + b, "Hver flate må ganges med andelen den tar opp."]] }); }]],
  rask: `
Lyd som spretter tilbake # refleksjon # absorpsjon|sampling|klipping
Lyd som henger i rommet # etterklang # frekvens|isolering|demping
Demper best # tykk gardin # glass|betong|fliser
Bølger som slukker hverandre # interferens # refleksjon|absorpsjon|sampling
Hindrer lyd til naboen # tung, tett vegg # tynt skum|gulvteppe|gardin
Bølge rundt et hjørne # diffraksjon # refleksjon|absorpsjon|klipping`
});

yf({
  id: "straling", kap: "Lyd og trådløst", navn: "Elektromagnetisk stråling", ikon: "🌈", om: IMP + " Fra radiobølger til gammastråler: hva de er, hva de brukes til, og hva som er farlig.",
  tips: "Kort bølgelengde betyr høy frekvens og mye energi.",
  F: { sp: () => F.bilde("emspekter", { navn: true }), ta: () => F.tabell([["Stråling", "Frekvens"], ["Wi-Fi", "2,4 milliarder Hz"], ["infrarødt", "300 000 milliarder Hz"], ["rødt lys", "430 000 milliarder Hz"], ["ultrafiolett", "1 million milliarder Hz"], ["røntgen", "1 milliard milliarder Hz"]]) },
  forklar: () => [
    { t: "Lyset du ser, Wi-Fi-signalet og røntgenbildet hos tannlegen er samme type bølger: **elektromagnetisk stråling**. De er svingninger i elektriske og magnetiske felt. De trenger ikke luft, og går gjennom tomt rom med **lysets fart, 300 000 km/s**." },
    { t: "Det som skiller dem, er **bølgelengden** og **frekvensen**. Radiobølger kan være kilometerlange, mens gammastråler er mindre enn et atom. Trykk på delene og les hva hver type brukes til.", f: F.bilde("emspekter", { utforsk: true }) },
    { t: "Fart, frekvens og bølgelengde henger sammen. Kjenner du to av dem, kan du finne den tredje. Wi-Fi på 2,4 GHz har en bølgelengde på omtrent 12 cm. G betyr giga: en milliard.", f: F.steg([R`\lambda=\frac{c}{f}`, R`\lambda=\frac{3{,}0\cdot 10^{8}\,\text{m/s}}{2{,}4\cdot 10^{9}\,\text{Hz}}`, R`\lambda=0{,}125\,\text{m}`]) },
    { t: "Strålingen kommer i små pakker som heter **fotoner**. Jo høyere frekvens, jo mer energi har hvert foton. Et foton av UV-lys har flere hundre tusen ganger mer energi enn et foton fra Wi-Fi.", f: F.steg([R`E=h\cdot f`, R`h=6{,}63\cdot 10^{-34}\,\text{Js}`]) },
    { t: "**Ioniserende stråling** har fotoner med nok energi til å slå løs elektroner og skade DNA: røntgen, gamma og den mest energirike UV-strålingen. Også vanlig UV fra sola skader DNA og kan gi hudkreft. **Ikke-ioniserende** stråling, som radiobølger, mikrobølger og infrarødt, kan varme, men ikke bryte bindingene i DNA." },
    { t: "Hva med mobilen? Grenseverdiene skal hindre at kroppen blir varmet opp. Folkehelseinstituttet gikk gjennom forskningen i 2026 og fant ingen påviste skader av mobil og trådløse nett under grenseverdiene. Forskerne følger likevel med, for teknologien endrer seg." },
    { t: "**HMS:** Se aldri inn i en laser eller i enden av en **fiberkabel**. Lyset i fiberen er ofte infrarødt, så du ser det ikke, men det kan skade øyet. Ta ikke på kuttet fiber: Glassbitene er tynne og setter seg i huden. Jobber du ute, er skygge, klær og solkrem viktig når UV-indeksen er 3 eller høyere." }
  ],
  Q: `
1 # Hva er elektromagnetisk stråling? # Bølger som går med lysets fart # Lyd som er svært høy|Små biter av metall|Varm luft # Lys, radiobølger og røntgen er eksempler.
1 # Hvilken type stråling kan vi se? # Synlig lys # Infrarødt|Ultrafiolett|Radiobølger # Øyet ser bare en smal del av spekteret.
1 # Hvilken type har **lengst** bølgelengde? # Radiobølger # Gamma ~ Den har kortest.|Røntgen|Synlig lys # Fra lengst til kortest: radio, mikro, infrarødt, synlig, UV, røntgen, gamma. # Se helt til venstre. # sp
12 # Hva bruker en fjernkontroll til TV-en oftest? # Infrarødt lys # Røntgen|Ultralyd|Gammastråler # Derfor må du peke mot TV-en. Noen nye fjernkontroller bruker Bluetooth.
2 # Hvilke typer kan skade DNA direkte? # Røntgen|Gamma # Radiobølger|Infrarødt # Fotonene har nok energi til å slå løs elektroner. UV skader også DNA.
2 # Hvorfor går radiosignaler til en satellitt, men ikke lyd? # Elektromagnetiske bølger trenger ikke luft # Lyd kan bare gå nedover|Radiobølger er lyd med svært høy frekvens|Lufta i verdensrommet er for kald for lyd # Lyd må ha et stoff å svinge i.
2 # Hva skjer med bølgelengden når frekvensen øker? # Den blir kortere # Den blir lengre|Den er den samme|Den forsvinner # Farten er lik, så flere bølger må få plass på samme strekning.
2 # Hvilken stråling har mest energi per foton i tabellen? # Røntgen # Wi-Fi|Rødt lys|Infrarødt # Høyest frekvens gir mest energi. # Hvilken frekvens er høyest? # ta
23 # Hva kan et varmekamera se? # Infrarød stråling fra ting som er varme # Røntgenstråler inne i veggen|Lyd fra rør|Radiobølger fra ruteren # Alle ting sender ut infrarød stråling. Jo varmere, jo mer. Kameraet brukes til å finne varmetap i hus.
3 # Hvorfor kan UV gi solbrenthet, mens lyset fra en lampe ikke kan det? # UV-fotonene har mer energi og skader cellene # UV-lyset varmer huden mer enn lampa gjør|Lyset fra lampa går saktere enn UV-lyset|UV-lyset har lengre bølgelengde enn lampelys # Hvert foton må ha nok energi til å endre et molekyl i huden.
3 # Hvorfor går radiobølger gjennom en trevegg, mens lys ikke gjør det? # Stoffer tar opp ulike bølgelengder ulikt # Radiobølger er sterkere enn lys|Lys går for fort til å komme gjennom|Veggen sender ut nye radiobølger av seg selv # Glass er for eksempel gjennomsiktig for synlig lys, men stopper det meste av den UV-strålingen som gir solbrenthet.
3 # Hvorfor går personalet ut av rommet når de tar røntgenbilder? # De unngår å få små doser hver dag i mange år # De forstyrrer bildet hvis de står der inne | De blir syke med en gang av én enkelt dose | Maskinen trenger all lufta i rommet # Pasienten får en liten dose sjelden, og nytten er stor. Personalet ville ha fått den svært ofte.
3 # Hva er en god grunn til ikke å se inn i enden av en fiberkabel? # Lyset kan være usynlig og skade øyet # Øynene blir tørre av å se på glass|Du får elektrisk støt av lyset i fiberen|Kabelen mister signalet når du ser inn i den # Netthinnen kan bli varig skadet uten at du merker noe med en gang.
34 # Hvorfor blir maten varm i en mikrobølgeovn, mens glassfatet blir mindre varmt? # Vannet i maten tar opp mikrobølgene # Glass er alltid kaldt|Mikrobølgene er for lange til å treffe glass|Maten lager egen stråling # Vannmolekylene svinger og gir varme. Fatet varmes mest av maten.
4 # Mikrobølgeovnen og Wi-Fi bruker nesten samme frekvens. Hvorfor blir du ikke varmet av ruteren? # Ruteren sender med mye mindre effekt # Ruteren bruker lyd|Wi-Fi er ioniserende og går rett gjennom|Ruteren virker bare om natta # Ovnen bruker omtrent 800 W i en lukket metallboks. En ruter sender med omtrent 0,1 W i alle retninger.
4 # «5G må være farlig, for frekvensen er høyere enn 4G.» Hva er den beste kommentaren? # Frekvensen er fortsatt langt under lys og er ikke-ioniserende # Det stemmer, for stråling med høyere frekvens er alltid farlig|5G bruker ikke stråling i det hele tatt|4G har høyere frekvens, så det er 4G som er farligst # Det synlige lyset i rommet har over hundre tusen ganger høyere frekvens enn 5G på 3,6 GHz.
4 # En kollega vil ta solarium for å «lage et grunnlag» før ferien. Hva er riktig? # UV fra solarium øker faren for hudkreft # Solarium har bare trygg UV-stråling|Brun hud tåler all sol uten å ta skade|Solarium gir varme og ikke UV # Brunfargen beskytter lite. I Norge er det 18-årsgrense på solarium.
45 # Du skal velge kabel til et kontor med mange store maskiner som lager elektrisk støy. Hva er en god grunn til å velge fiber? # Lyset i fiberen blir ikke forstyrret av elektriske felt # Fiber leder strøm bedre | Fiber er laget av kobber og er sterkere | Fiber trenger ikke utstyr i endene # Kobberkabler kan fange opp støy. Fiber kan også ha svært høy hastighet over lange avstander.
5 # En nettside viser en person som ble frisk etter å ha slått av Wi-Fi. Hva mangler for å si at Wi-Fi var årsaken? # Et forsøk der deltakerne ikke vet om nettet er på # At personen fortalte det til en lege | At mange deler saken i sosiale medier | En lengre tekst om hvor vondt det var # I blindede forsøk har ikke folk klart å kjenne om senderen er av eller på. Plagene kan være ekte, men årsaken en annen.
5 # Stråling A har bølgelengde 0,1 nm og stråling B 10 cm. Hva kan du slutte? # A er røntgen og ioniserende, B er mikrobølger og ikke-ioniserende # Begge er ioniserende | B har mest energi per foton, fordi den er lengst | A er radiobølger # Kort bølgelengde gir høy frekvens og mye energi.
5 # Et selskap selger et klistremerke som «stopper all stråling fra mobilen». Hva er mest avslørende? # Uten stråling kan ikke mobilen sende eller motta # Klistremerket er billig og har fine farger|Mobilen er for ny|Det finnes ikke stråling fra mobiler # Stopper merket strålingen, virker ikke telefonen. Virker telefonen, stopper ikke merket strålingen.`,
  P: `
1 # Synlig lys er elektromagnetisk stråling. # Lyd er elektromagnetisk stråling.
1 # Radiobølger går med lysets fart. # Radiobølger går med lydens fart.
2 # Høy frekvens gir kort bølgelengde. # Høy frekvens gir lang bølgelengde.
2 # Infrarød stråling kjenner vi som varme. # Infrarød stråling kan vi se som mørkerødt lys.
3 # Røntgen er ioniserende. # Radiobølger er ioniserende.
3 # UV-stråling kan skade DNA i huden. # Bare røntgen kan skade DNA.
4 # Hvert UV-foton har mer energi enn hvert Wi-Fi-foton. # Alle fotoner har like mye energi.
4 # En ruter sender med svært lav effekt. # En ruter sender med like stor effekt som en mikrobølgeovn.
5 # Lyset i en fiberkabel kan skade øyet uten å synes. # Lys du ikke kan se, kan ikke skade øyet.`,
  B: `
1 # synlig lys # den strålingen øyet kan oppfatte # =
1 # infrarødt # stråling vi kjenner som varme # =|infrarød stråling|IR
2 # ultrafiolett # stråling fra sola som gir solbrenthet # =|UV
2 # bølgelengde # avstanden fra en topp til den neste # =
3 # foton # den minste pakken med lysenergi # =
3 # ioniserende # stråling som kan slå løs elektroner # =|ioniserende stråling
4 # elektromagnetisk spekter # alle typer elektromagnetisk stråling sortert etter frekvens # =|det elektromagnetiske spekteret
4 # grenseverdi # høyeste mengde som er tillatt # =`,
  R: `
12 # Sett fra **lengst** til **kortest** bølgelengde. # radiobølger | mikrobølger | infrarødt | synlig lys | ultrafiolett | røntgen | gamma # Energien øker samme vei.
345 # Sett fra **minst** til **mest** energi per foton. # Wi-Fi | varmestråling | rødt lys | blått lys | UV | røntgen # Blått lys har høyere frekvens enn rødt.`,
  A: `
12 # Koble strålingen til bruken. # radiobølger = musikk i bilen | mikrobølger = varme mat | infrarødt = varmekamera | røntgen = bilde av bein | gamma = behandle kreft #
345 # Koble situasjonen til vernetiltaket. # kutte fiber = samle glassbitene i en egen boks | takarbeid om sommeren = klær, skygge og solkrem | røntgen hos tannlegen = personalet går ut | arbeid nær en stor senderantenne = slå av og hold avstand | laserpeker = aldri rett den mot øyne #`,
  Y: `
23 # Kort bølgelengde betyr [høy|lav] frekvens og [mye|lite] energi per foton. # Gammastråler har den korteste bølgelengden og mest energi.
45 # Radiobølger er [ikke-ioniserende|ioniserende]. De kan gi [litt varme|DNA-skade|lyd] når effekten er høy nok. # Grenseverdiene er satt for å hindre oppvarming.`,
  M: `
34 # Trykk på det som er **ioniserende** stråling. # Signalet fra en ruter. | *Røntgenbildet hos tannlegen. | Varmen fra et bål. | *Gammastråler mot en kreftsvulst. # Bare de to har nok energi per foton til å slå løs elektroner.`,
  S: [{ g: "123", sp: "Lengre eller kortere bølgelengde enn synlig lys?", k: ["Lengre", "Kortere"], hint: "Radio er lengst og gamma er kortest.", t: `
0 # Radiobølger
0 # Mikrobølger
0 # Infrarødt
0 # Wi-Fi
0 # Bluetooth
1 # Ultrafiolett
1 # Røntgen
1 # Gammastråler` },
    { g: "345", sp: "Ioniserende eller ikke-ioniserende?", k: ["Ioniserende", "Ikke-ioniserende"], hint: "Har fotonene nok energi til å slå løs elektroner?", t: `
0 # Røntgenmaskin
0 # Gammastråler fra et radioaktivt stoff
0 # CT-undersøkelse # den bruker røntgen
1 # Mobiltelefon
1 # Varmelampe
1 # MR-undersøkelse # den bruker magneter og radiobølger
1 # Grønn laser
1 # Trådløs mikrofon` }],
  X: [[1234, .9, paaBilde("emspekter")],
    [2345, 1.3, (r, n) => { const k = r.hel(0, n > 3 ? 2 : 1); if (k === 0) { const [navn, f, e, t] = r.av([["DAB-radio", 200, 1e6, "MHz"], ["5G", 700, 1e6, "MHz"], ["5G", 3.6, 1e9, "GHz"], ["Wi-Fi", 5, 1e9, "GHz"], ["Wi-Fi", 6, 1e9, "GHz"], ["FM-radio", 100, 1e6, "MHz"], ["en trådløs mikrofon", 600, 1e6, "MHz"], ["4G", 1.8, 1e9, "GHz"], ["4G", 800, 1e6, "MHz"]]), x = 3e8 / (f * e); return regn1(`Et signal fra ${navn} har frekvensen ${tall(f)} ${t}. Farten er 3,0 · 10⁸ m/s. Hvor lang er bølgelengden?`, x, "m", [R`\lambda=\frac{c}{f}`, R`\lambda=\frac{3{,}0\cdot 10^{8}}{${tall(f)}\cdot 10^{${e === 1e9 ? 9 : 6}}}\,\text{m}=${mf(x, "m")}`], { feil: [[x * 1000, "Sjekk forstavelsen: M er en million, og G er en milliard."], [x / 1000, "Sjekk forstavelsen: M er en million, og G er en milliard."], [1 / x, "Snu brøken: farten står øverst."]], hint: "M (mega) = 10⁶ og G (giga) = 10⁹." }); } if (k === 1) { const l = r.av([.05, .1, .125, .2, .25, .5, .75]), x = .3 / l; return regn1(`En antenne tar imot bølger med bølgelengde ${tall(l * 100)} cm. Farten er 3,0 · 10⁸ m/s. Hva er frekvensen?`, x, "GHz", [R`f=\frac{c}{\lambda}=\frac{3{,}0\cdot 10^{8}\,\text{m/s}}{${tall(l)}\,\text{m}}`, R`f=${sg(x)}\cdot 10^{9}\,\text{Hz}=${mf(x, "GHz")}`], { feil: [[x / 100, "Gjør om centimeter til meter først."], [x * 1000, "Det er i megahertz. Del på 1 000."]] }); } const p = r.av([[6e14, "grønt lys", 6, 14], [1e15, "UV", 1, 15], [4.3e14, "rødt lys", 4.3, 14], [2.4e9, "Wi-Fi", 2.4, 9], [3e18, "røntgen", 3, 18]]), y = 6.63 * p[2], z = y >= 10 ? [y / 10, p[3] - 33] : [y, p[3] - 34]; return regn1(`Fotonene i ${p[1]} har frekvensen ${tall(p[2])} · 10${[...String(p[3])].map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("")} Hz. Energien er E = h · f med h = 6,63 · 10⁻³⁴ Js. Hva skal stå foran tierpotensen i svaret ▢ · 10⁻${[...String(-z[1])].map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("")} J?`, z[0], "", [R`E=6{,}63\cdot 10^{-34}\cdot ${tall(p[2])}\cdot 10^{${p[3]}}\,\text{J}`, R`E=${sg(z[0])}\cdot 10^{${z[1]}}\,\text{J}`], { t: `Gang tallene, og legg sammen eksponentene. Tallet foran tierpotensen er **${sg(z[0])}**.`, hint: "Gang tallene for seg og tierpotensene for seg." }); }]],
  rask: `
Lengst bølgelengde # radiobølger # gamma|røntgen|synlig lys
Ioniserende stråling # røntgen # radiobølger|infrarødt|Wi-Fi
Fjernkontroll bruker ofte # infrarødt # røntgen|gamma|UV
Lysets fart # 300 000 km/s # 340 m/s|3 000 km/s|30 km/s
Gir solbrenthet # UV # infrarødt|radiobølger|røde lamper
Pakke med lysenergi # foton # proton|elektron|atom`
});

const BAND = () => F.tabell([["Teknologi", "Frekvens", "Rekker"], ["NFC (betaling)", "13,6 MHz", "noen cm"], ["DAB-radio", "ca. 200 MHz", "mange mil"], ["5G, lavt bånd", "700 MHz", "flere km"], ["Bluetooth", "2,4 GHz", "ca. 10 m"], ["5G, høyt bånd", "3,6 GHz", "ca. 1 km"], ["Wi-Fi", "2,4 / 5 GHz", "en bolig"]]);
yf({
  id: "tradlos", kap: "Lyd og trådløst", navn: "Trådløs kommunikasjon", ikon: "📡", om: IMP + " Modulasjon, bit, dekning, Wi-Fi og sikre nett.",
  tips: "Hva er signalet, hva bærer det, og hva kan stoppe det?",
  F: { mo: () => F.bilde("mobilnett", { navn: true }), di: () => F.bilde("digital", { navn: true }), ra: () => F.bilde("radio", { navn: true }), ba: BAND, ty: () => F.tabell([["Vegg", "Signal igjen (omtrent)"], ["gips", "50 %"], ["tre", "40 %"], ["murstein", "10 %"], ["armert betong", "1 %"]]), gp: () => F.bilde("gps", { navn: true }) },
  forklar: () => [
    { t: "Trådløs kommunikasjon er å legge informasjon på en **elektromagnetisk bølge**. En sender får elektroner i en antenne til å svinge. Da går det ut bølger, og de får elektronene i mottakerantennen til å svinge i samme takt.", f: F.bilde("radio", { utforsk: true }) },
    { t: "Bølgen som frakter informasjonen, heter **bærebølgen**. Å endre den i takt med signalet heter **modulasjon**. AM endrer høyden (amplituden), og FM endrer frekvensen. Støy endrer oftest høyden, så FM gir renere lyd. Prøv begge.", f: F.sim("modulasjon", { type: "am", f: 2, a: 80 }) },
    { t: "I dag er nesten alt **digitalt**: Lyd, bilde og tekst blir til nuller og enere, **bit**. Mottakeren trenger bare å skille mellom noen få nivåer, og ekstra kontrollbit avslører feil. Derfor er digitale signaler klare helt til de plutselig faller ut.", f: F.bilde("digital", { utforsk: true }) },
    { t: "Mobilnettet er delt i **celler** med hver sin basestasjon. Mobilen snakker med den som gir best signal, ofte den nærmeste. Resten av veien går meldingen for det meste i fiberkabler. Går strømmen, varer mange basestasjoner bare noen timer på batteri.", f: F.bilde("mobilnett", { utforsk: true }) },
    { t: "Frekvensen er et valg mellom **dekning** og **kapasitet**. Lave frekvenser rekker langt og går bedre gjennom vegger. Høye frekvenser har plass til mer data, men rekker kortere. Derfor bruker 5G begge deler.", f: BAND() },
    { t: "Signalet blir svakere med avstanden. Dobbel avstand i åpent rom gir en firedel av styrken. Vegger, vann og metall tar mer. En ruter bør stå høyt, åpent og midt i boligen, ikke i et metallskap eller bak TV-en." },
    { t: "**GPS** finner stedet med tid. Satellittene sender ut hva klokka er. Mottakeren måler hvor lenge signalet var på vei, og ganger med lysets fart. Tre avstander gir stedet, og en fjerde satellitt retter klokka i mobilen. Mobilen lytter bare: Den sender ikke noe opp. Brukes i traktorer, droner og kart. Trykk på delene.", f: F.bilde("gps", { utforsk: true }) },
    { t: "**Hastighet** måles i megabit per sekund (Mbit/s), men filer i megabyte (MB). En byte er 8 bit. En film på 3 000 MB med 100 Mbit/s tar altså fire minutter. Blir nettet delt av mange, går det saktere.", f: F.steg([R`3\,000\,\text{MB}\cdot 8=24\,000\,\text{Mbit}`, R`t=\frac{24\,000}{100}\,\text{s}=240\,\text{s}`]) },
    { t: "**Sikkerhet:** Radiobølger går ut gjennom veggene, så alle i nærheten kan fange dem. Derfor må de **krypteres**. Bruk WPA2 eller WPA3, et langt passord og et eget gjestenett. Lytt aldri på andres nett eller forstyrr signaler: Det er ulovlig, og nødnett og fly kan bli berørt." }
  ],
  Q: `
1 # Hva er en antenne til? # Å sende eller fange radiobølger # Å lage lyd|Å lagre strøm|Å kjøle ned ruteren # Elektronene i antennen svinger i takt med bølgen.
1 # Hva måles hastigheten på nettet i? # Mbit/s # Hz|dB|km/t # Megabit per sekund: hvor mange millioner bit som kommer hvert sekund.
1 # Hvilken teknologi rekker kortest? # NFC # DAB-radio|5G, lavt bånd|Wi-Fi # Derfor må kortet nesten ta på terminalen. Det gjør betalingen tryggere. # Finn det minste tallet for rekkevidde. # ba
12 # Hvordan går meldingen mellom basestasjonene? # Som lys i fiberkabler # Som lyd i lufta|Med satellitt hver gang|Den blir skrevet ut # Bare den første og siste biten av veien er trådløs. # Følg linjen under bakken. # mo
2 # Hva endrer seg i FM? # Frekvensen til bærebølgen # Høyden på bølgen ~ Det er AM.|Farten til bølgen|Fargen # F står for frekvens.
2 # Hvor bør ruteren stå? # Åpent, høyt og midt i boligen # I et metallskap|I kjelleren bak fyren|Bak TV-en på gulvet # Færre vegger og mindre metall mellom ruteren og enhetene gir bedre dekning.
2 # Hvilke gode grunner er det til å kryptere et trådløst nett? # Andre kan ellers lese det du sender|Fremmede kan bruke nettet ditt # Kryptering gir lengre rekkevidde|Kryptering bruker ikke data # Radiobølgene stopper ikke ved husveggen.
2 # Hvor mange nivåer kan tre bit skille mellom? # 8 # 3|6|16 # 2 · 2 · 2 = 8. # Tell fra 000 til 111. # di
23 # Hvorfor mister du ofte dekningen i kjelleren? # Betong og jord stopper mye av signalet # Kjelleren er for kald for radiobølger|Det er for lite luft til at bølgene går|Mobilen slår seg av under bakken # Lave frekvenser kommer litt lenger inn enn høye.
3 # Hvilken veggtype gjør at Wi-Fi blir svakest? # Armert betong # Gips|Tre|Murstein # Bare 1 % er igjen. Metallet i betongen reflekterer mye. # Finn det minste tallet. # ty
3 # Hvorfor trenger GPS-mottakeren signal fra minst fire satellitter? # Tre avstander gir stedet, og den fjerde retter klokka # Fire er et lykketall | Hver satellitt dekker en himmelretning, så alle fire må være med | Tre av dem er alltid ødelagt # Klokka i mobilen er ikke god nok alene. Et lite tidsavvik gir stor feil i avstand. # Mottakeren måler avstand med tid. # gp
3 # Hvorfor er nettet tregere når alle i klassen strømmer video? # De deler på kapasiteten i samme celle eller ruter # Signalet blir slitt av å brukes mye|Videoer bruker en annen frekvens enn Wi-Fi|Lyset fra alle skjermene forstyrrer signalet # Løsninger: flere aksesspunkter, 5 GHz eller kabel til det som står fast.
3 # Hvorfor passer det med et lavt frekvensbånd i en dal med lang avstand mellom husene? # Det rekker lenger, så færre master trengs # Det gir alltid høyest hastighet|Det bruker ikke strøm|Det kan ikke stoppes av fjell # Et høyt bånd ville krevd mange flere master.
34 # En bedrift i byen har mange brukere på et lite område. Hva er best? # Høyt frekvensbånd med flere sendere # Én stor mast på et fjell | Bare DAB | Lavt bånd og én sender # Høye frekvenser har stor kapasitet, og kort rekkevidde er ikke et problem på et lite område.
4 # Naboens ruter og din bruker samme kanal på 2,4 GHz. Hva kan hjelpe? # Bytte til en ledig kanal, eller til 5 GHz # Skru ruteren helt opp ned|Slå av krypteringen|Sette ruteren i et skap av metall # Signalene forstyrrer hverandre. På 5 GHz er det flere kanaler, og naboens signal når ikke så langt.
4 # Et kontor vil ha trådløst til alt, også serveren. Hva er en god innvending? # Kabel er raskere og mer stabil for det som står fast # Trådløst er ulovlig på kontor med mange ansatte | En server kan ikke ha både nett og strøm | Trådløst virker bare når noen er på jobb # Bruk kabel for faste maskiner, så får de trådløse enhetene mer plass.
4 # På et kafénett uten passord skal du logge inn i en bank. Hva er tryggest? # Bruke mobilnettet eller vente # Logge inn raskt, før noen ser det|Bruke det korteste passordet|Spørre naboen om å se bort # Nettbanken er kryptert, men på åpne nett kan andre lage falske innloggingssider.
45 # Digital radio er klar i bilen, men blir plutselig stille i en tunnel. FM ble gradvis mer susete. Hvorfor? # Under en grense klarer ikke mottakeren å rette feilene # Digital radio går saktere gjennom lufta enn FM|FM bruker ikke bølger, så tunneler betyr ingenting|Digitale sendere er alltid svakere enn FM-sendere # Digitalt er enten riktig lest eller borte. Mange tunneler har egne sendere for dette.
5 # Et varselsystem for flom skal sende 20 byte hvert tiende minutt fra et sted uten strøm. Hva er viktigst å velge? # Lang rekkevidde og lavt strømforbruk # Høyest mulig hastighet | Wi-Fi på 5 GHz, siden det er nyest | Bluetooth til nærmeste hytte # Dataene er få, så hastighet betyr lite. Batteriet må vare lenge.
5 # Du måler signalstyrken til 40 på 2 meter og 10 på 4 meter fra ruteren i et tomt rom. Hva forventer du på 8 meter? # 2,5 # 5 ~ Dobbel avstand gir en firedel, ikke halvparten.|0|20 # Hver gang avstanden dobles, blir styrken en firedel: 10 : 4 = 2,5. Vegger kan endre tallet.
5 # En kommune kan bygge én høy mast på en fjelltopp eller tre lave i dalen. Hva bør vurderes? # Dekning, pris, strøm, sikkerhet og hvordan mastene påvirker naturen # Bare hvor høy masten er | Bare prisen, siden dekningen alltid blir lik | Hvilken farge naboen liker # Fjell gir god oversikt, men dårlig vær og skygger i dalen. Flere master gir reserve når én faller ut.`,
  P: `
1 # Wi-Fi er radiobølger. # Wi-Fi er lyd med høy frekvens.
1 # Mobilen sender til en basestasjon. # Mobilen sender rett til den andre mobilen.
2 # Metall stopper mye av signalet. # Radiosignaler går lett gjennom metall.
2 # En byte er 8 bit. # En byte er det samme som en bit.
3 # Lave frekvenser rekker lengst. # Høye frekvenser rekker lengst.
3 # Et digitalt signal kan sjekkes for feil. # Digitale signaler kan aldri bli feil.
4 # Dobbel avstand i åpent rom gir en firedel av styrken. # Dobbel avstand gir alltid halve styrken.
4 # Et kryptert nett kan også høres utenfor huset. # Kryptering stopper radiobølgene ved veggen.
5 # Høyt frekvensbånd gir stor kapasitet, men trenger flere sendere. # Høyt frekvensbånd gir best dekning med få sendere.`,
  B: `
1 # antenne # del som sender eller fanger radiobølger # =
1 # bit # den minste enheten informasjon, 0 eller 1 # =
2 # bærebølge # bølge som frakter informasjonen # =|bærebølgen
2 # basestasjon # sender og mottaker for mobiler i et område # =
3 # modulasjon # å endre en bølge i takt med signalet # =
3 # kryptering # å gjøre data uleselige for andre # =
4 # båndbredde # hvor mye data en forbindelse kan bære # =
4 # forsinkelse # tiden fra du sender, til mottakeren får det # =|latens`,
  R: `
12 # Fra stemme til radio. Sett i rekkefølge. # Mikrofonen lager et elektrisk signal | Signalet legges på en bærebølge | Antennen sender ut bølgen | Mottakeren henter ut signalet | Høyttaleren lager lyd # Bærebølgen er bare transporten.
345 # Feilsøk et tregt trådløst nett. Sett i en lur rekkefølge. # Mål hastigheten med kabel | Mål trådløst nær ruteren | Mål der det er tregt | Finn hindringer og naboens kanaler | Gjør én endring og mål på nytt # Slik finner du ut om feilen ligger i linjen, ruteren eller dekningen.`,
  A: `
12 # Koble teknologien til bruken. # NFC = betale med kort | Bluetooth = trådløse hodetelefoner | GPS = finne hvor du er | DAB = radio i bilen | Wi-Fi = nett hjemme #
345 # Koble problemet til løsningen. # dårlig dekning i et stort hus = flere aksesspunkter | mange brukere på et lite sted = høyere frekvens | andre kan lese dataene = kryptering | støy fra naboens kanal = bytt kanal | følsomt utstyr ved strømbrudd = batterireserve #`,
  Y: `
23 # I AM endrer man [amplituden|frekvensen|farten] til bærebølgen, og i FM endrer man [frekvensen|amplituden|farten]. # A for amplitude og F for frekvens.
45 # Et høyt frekvensbånd gir [stor|liten] kapasitet, men [kort|lang] rekkevidde. # Derfor trengs flere sendere.`,
  M: `
34 # Trykk på det som gjør det trådløse nettet **tryggere**. # Du deler passordet på en plakat i vinduet. | *Du bruker WPA3 og et langt passord. | *Gjestene får et eget nett. | Du slår av krypteringen. # Passord som synes fra gata, hjelper ikke.`,
  S: [{ g: "123", sp: "Trådløst eller med kabel?", k: ["Trådløst", "Kabel"], hint: "Går signalet gjennom lufta eller i en ledning?", t: `
0 # Bluetooth
0 # Wi-Fi
0 # NFC
0 # GPS
0 # 5G
1 # Fiber
1 # Nettverkskabel av kobber
1 # HDMI til skjermen` },
    { g: "345", sp: "Hva taler for lavt, og hva taler for høyt frekvensbånd?", k: ["Lavt bånd", "Høyt bånd"], hint: "Lang rekkevidde eller stor kapasitet?", t: `
0 # Få hus i en lang dal
0 # Dekning inne i et hus med tykke vegger
0 # Flomvarsler i fjellet
0 # Dekning langs en skogsvei
1 # Mange mobiler på en festival
1 # Videomøter på ett kontor
1 # Overføring av film i samme rom
1 # Mange brukere i et klasserom` }],
  X: [[123, .7, paaBilde("mobilnett")], [23, .5, paaBilde("radio", ["studio", "sender", "bolger", "mottaker"])], [234, .4, paaBilde("digital", null, { bareSpor: true })],
    [34, .8, r => { const b = r.av([1, 2, 4, 5, 6]), T = 2 ** b; return simO("digitalisering", `Still inn slik at datamaskinen kan skille mellom ${T} trinn.`, { m: 12, b: 3 }, { b }, "trinn", .4, `${b} bit gir 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[b]} = ${T} trinn.`); }],
    [2345, 1.3, (r, n) => { const k = r.hel(0, n > 3 ? 2 : 1); if (k === 0) { const s = r.av([50, 100, 200, 500, 800, 1500, 4000]), v = r.av([20, 50, 100, 200, 500]), x = s * 8 / v; return regn1(`En fil på ${tall(s)} MB skal lastes ned med ${v} Mbit/s. Hvor lang tid tar det?`, x, "s", [R`${tall(s)}\,\text{MB}\cdot 8=${tall(s * 8)}\,\text{Mbit}`, R`t=\frac{${tall(s * 8)}\,\text{Mbit}}{${v}\,\text{Mbit/s}}=${mf(x, "s")}`], { feil: [[s / v, "Filen er i megabyte. Én byte er 8 bit."], [v / s, "Tid er mengde delt på fart."]], hint: "Gjør om til megabit først." }); } if (k === 1) { const [navn, h] = r.av([["en geostasjonær satellitt", 36000], ["en satellitt i lav bane", 550], ["en GPS-satellitt", 20000], ["en satellitt", 1200]]), x = h / 3e5 * 1000; return regn1(`Et signal går ${tall(h)} km rett ned fra ${navn} med lysets fart, 300 000 km/s. Hvor mange millisekunder tar det?`, x, "ms", [R`t=\frac{s}{v}=\frac{${tall(h)}\,\text{km}}{300\,000\,\text{km/s}}`, R`t=${sg(x / 1000)}\,\text{s}=${mf(x, "ms")}`], { feil: [[x / 1000, "Det er i sekunder. Gang med 1 000 for millisekunder."], [x * 2, "Det er tiden fram og tilbake. Her går signalet bare én vei."]] }); } const d = r.av([2, 3, 4, 5, 10]), P = r.av([100, 200, 400, 900]), x = P / d / d; return regn1(`Ved 1 meters avstand er signalstyrken ${P} enheter. Hva er den ved ${d} m i åpent rom?`, x, "enheter", [R`\frac{${P}}{${d}^2}=${mf(x, "enheter")}`], { feil: [[P / d, "Styrken deles på avstanden **i andre potens**."]], hint: "Dobbel avstand gir en firedel. Tredobbel avstand gir en niendedel." }); }]],
  rask: `
1 byte er # 8 bit # 2 bit|10 bit|100 bit
Endrer frekvensen # FM # AM|GPS|DAB
Rekker lengst # lavt frekvensbånd # høyt frekvensbånd|NFC|Bluetooth
Gjør data uleselige for andre # kryptering # modulasjon|sampling|antenne
Stopper mest signal # armert betong # gips|tre|glass
3 bit gir # 8 trinn # 3 trinn|6 trinn|9 trinn`
});
}
