/* Stjernereisen: naturfag på VG1 yrkesfag, del 1: trygt arbeid, helse og mat, teknologi og bærekraft. Formatet står i OPPSKRIFT.md, planen i plan/natur-11-yf.js. Materialer, bygg og strøm ligger i natur-11-yfb.js, resten i natur-11-yfc.js. */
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

/* ============================== 1. JOBB TRYGT OG FINN SVAR (alle programmene) ============================== */
yf({
  id: "problemstilling", kap: "Jobb trygt og finn svar", navn: "En problemstilling fra faget ditt", ikon: "❓", om: "Alle programmene. Gjør noe du lurer på i yrket, om til et spørsmål du kan undersøke.",
  tips: "Kan spørsmålet besvares ved å måle, telle eller sammenligne noe, med det du har på skolen?",
  F: {
    var: () => F.flyt(["Jeg endrer: vanntemperaturen", "Alt annet er likt: såpe, stoff, tid", "Jeg måler: hvor ren flekken blir"], { d: 0 }),
    tork: () => F.tabell([["Prøve", "Maling", "Temperatur", "Tørketid"], ["1", "vannbasert", "10 °C", "5 timer"], ["2", "vannbasert", "20 °C", "2 timer"], ["3", "vannbasert", "30 °C", "1 time"]]),
    deig: () => F.tabell([["Deig", "Gjær", "Vanntemperatur", "Høyde etter 40 min"], ["A", "10 g", "20 °C", "6 cm"], ["B", "20 g", "37 °C", "12 cm"]]),
    skrue: () => F.soyler([["Tørt tre", 18], ["Fuktig tre", 11], ["Impregnert", 15]], { over: true })
  },
  forklar: () => [
    { t: "På jobb dukker det hele tiden opp ting du lurer på. Hvorfor sprekker malingen på akkurat den veggen? Tåler limet varme? Hvor lenge holder batteriet til drillen? Når du gjør et slikt spørsmål om til noe du kan **undersøke**, har du en **problemstilling**. I naturfag på yrkesfag velger du den selv, fra ditt eget fag." },
    { t: "Et **tema** er bare et område, som «maling». En **problemstilling** er et presist spørsmål. Den skal kunne besvares med det du kan måle, telle eller sammenligne, og den skal være så smal at du blir ferdig.", f: F.tabell([["Tema", "Problemstilling"], ["Maling", "Hvordan virker temperaturen på hvor fort vannbasert maling tørker?"], ["Hender", "Blir det færre bakterier på hendene med såpe enn med bare vann?"], ["Batterier", "Hvor mye kortere varer drillbatteriet i kulde?"]]) },
    { t: "Test problemstillingen med fem spørsmål før du bestemmer deg. Får du nei på ett av dem, er det bedre å endre den nå enn midt i arbeidet.", f: F.tabell([["Spør deg selv", "Fordi"], ["Kan jeg måle eller telle svaret?", "Ellers blir svaret bare en mening."], ["Er den smal nok?", "Én ting om gangen gir et klart svar."], ["Har jeg utstyr og tid?", "Skolen har ikke alt."], ["Er det trygt?", "Risiko vurderes før du begynner."], ["Er den nyttig i faget mitt?", "Da er den verdt arbeidet."]]) },
    { t: "Så lager du en **hypotese**: et svar du tror på, med en grunn. «Jeg tror malingen tørker fortere når det er varmt, **fordi** vannet fordamper fortere.» En hypotese kan være feil. Det er helt greit: Da har du lært noe." },
    { t: "I et forsøk er det tre slags ting å holde styr på. Det du **endrer**, heter uavhengig variabel. Det du **måler**, heter avhengig variabel. Alt annet må være **likt**, og det kalles kontrollvariabler. Endrer du to ting på en gang, vet du ikke hvilken av dem som virket.", f: F.flyt(["Endre én ting: temperaturen", "Hold resten likt: maling, tykkelse, underlag", "Mål én ting: tørketiden"], { d: 0 }) },
    { t: "Prøv selv med denne modellen. La **næringen** stå på «mye», og endre bare temperaturen. Hva blir doblingstiden ved 7 °C, 20 °C og 37 °C? Da har du gjort en undersøkelse med én uavhengig variabel (temperatur) og én avhengig (doblingstid).", f: F.sim("bakterievekst", { temp: 20 }) },
    { t: "**Metoden** velger du etter spørsmålet. Du skal også kunne si hvorfor du valgte den, og hva den ikke kan svare på.", f: F.tabell([["Metode", "Passer når du vil vite"], ["Forsøk", "om én ting virker inn på en annen"], ["Måling og observasjon", "hvordan noe er akkurat nå, for eksempel støyen i verkstedet"], ["Spørreskjema", "hva mange gjør eller mener"], ["Intervju", "hvorfor noen få gjør som de gjør, for eksempel en mester"], ["Kilder", "det andre alt har funnet ut"]]) }
  ],
  Q: `
12 # Hvilken av disse er en problemstilling du kan undersøke i et forsøk? # Hvordan virker temperaturen på hvor fort limet tørker? # Lim og andre måter å feste ting på i verkstedet ~ Det er et tema, ikke et spørsmål. | Hvorfor er noen lim så mye bedre enn alle andre? ~ «Bedre» er ikke målbart før du sier hva du mener. | Er det egentlig riktig å bruke lim når man kan skru? ~ Det er et spørsmål om mening. # Temperatur og tørketid kan måles. De andre er et tema eller spørsmål om hva man mener.
1 # Hva er en hypotese? # Et svar du tror på, med en grunn # Et svar som alltid viser seg å være riktig ~ Hypotesen kan godt være feil. | Et spørsmål du ikke har tenkt over ennå | En liste over alt utstyret du trenger # Hypotesen er det du tror før du undersøker, og hvorfor du tror det.
1 # Du vil finne ut om varmt vann løser opp mer salt enn kaldt vann. Hva skal du endre? # Temperaturen på vannet # Mengden vann i hvert glass | Hvilken type salt du bruker | Hvor lenge du rører i glasset # Bare temperaturen skal være ulik. Resten må være likt, ellers vet du ikke hva som gjorde forskjellen.
1 # Hva kjennetegner en god problemstilling? # Den er smal og kan måles # Den er så stor at den dekker hele faget | Den har et svar du er sikker på fra før | Den er skrevet med mange vanskelige fagord # En smal og målbar problemstilling gir et klart svar innen tiden du har.
12 # Hva er forskjellen på et tema og en problemstilling? # Temaet er et område, problemstillingen er et presist spørsmål # Temaet er for lærere, mens problemstillingen er for elever og lærlinger | Temaet skrives til slutt, mens problemstillingen skrives i det du starter | Det er ingen forskjell, det er bare to ulike ord for nøyaktig det samme # «Batterier» er et tema. «Hvor mye kortere varer batteriet i kulde?» er en problemstilling.
2 # Se på tabellen. Hva er den uavhengige variabelen, altså det som er endret? # Temperaturen # Tørketiden ~ Den er målt, ikke endret. | Typen maling ~ Den er lik i alle prøvene. | Nummeret på prøven # Temperaturen er satt til 10, 20 og 30 °C. Tørketiden er det som ble målt. # Hva bestemte eleven selv, og hva ble målt etterpå? # tork
2 # Hva er den avhengige variabelen i tabellen? # Tørketiden # Temperaturen ~ Den bestemte eleven selv. | Den vannbaserte malingen | Antall prøver som er malt # Den avhengige variabelen er det du måler. Den avhenger av det du endrer. # Hva ble lest av på klokka? # tork
2 # En frisørelev vil teste to typer balsam. Hva må være likt for begge? # Mengden balsam|Hvor lenge balsamen virker|Type hår # Hvilken balsam som brukes # Bare balsamen skal være ulik. Mengde, tid og hårtype må være like, ellers kan forskjellen skyldes noe annet.
2 # Hvilken metode passer best til å finne ut hvor mye støy det er ved kappsagen? # Måle med lydmåler flere ganger # Lese om støy i et leksikon ~ Leksikonet vet ikke noe om din kappsag. | Spørre klassen om de synes det bråker ~ Det gir meninger, ikke tall. | Intervjue noen som har solgt sager # Du vil vite hvordan noe er akkurat her. Da må du måle.
3 # En kokk vil vite om deigen hever best ved 20 °C eller 37 °C. Se på tabellen. Hva er galt med forsøket? # Både gjærmengden og temperaturen er ulik # Det mangler et diagram som viser resultatet | Høyden burde vært målt etter to minutter | Begge deigene burde hatt samme temperatur ~ Da kan du ikke teste temperaturen. # Når to ting er endret, vet vi ikke om det var gjæren eller varmen som gjorde forskjellen. # Hvor mange ting er ulike mellom A og B? # deig
3 # Hvilken metode passer best når du vil vite **hvorfor** sykepleiere velger bort hansker i noen situasjoner? # Intervju med noen få av dem # Forsøk der du endrer temperaturen på hanskene | Telling av hvor mange hansker som er brukt i uka ~ Det sier hvor mange, ikke hvorfor. | Måling av hvor tykke hanskene er # «Hvorfor» krever at folk får forklare. Telling og måling viser bare hvor mye.
3 # Hypotesen din var at limet holder best i varme, men forsøket viste det motsatte. Hva gjør du? # Skriver det du fant, og drøfter hvorfor # Endrer på tallene så de passer med hypotesen ~ Det er juks. | Kaster resultatene og velger en ny problemstilling | Skriver at forsøket var mislykket og ikke kan brukes # Et resultat som går imot hypotesen, er like mye verdt. Du skal vise det og forklare det.
34 # Hvilken problemstilling er best avgrenset? # Hvor mange minutter varer drillbatteriet ved 0 °C og ved 20 °C? # Hvordan virker alle slags batterier i alle slags maskiner om vinteren? | Hva er det viktigste folk bør vite om batterier, kulde og strøm? | Hvordan kan batterier forandre måten vi arbeider på i framtiden? # Den sier hva som endres (temperatur), hva som måles (minutter), og hvilket batteri det gjelder.
3 # Hvorfor lager man gjerne flere like prøver i et forsøk? # For å se om resultatet blir omtrent det samme # For at det skal ta lengre tid og se grundigere ut | For å kunne velge den prøven som passer best ~ Da lurer du deg selv. | For at man skal slippe å skrive ned tallene # Er prøvene omtrent like, kan du stole mer på svaret. Én prøve kan være et uhell.
4 # Du skal argumentere for hvorfor du valgte forsøk og ikke spørreskjema. Hva er det beste argumentet? # Jeg ville vite om temperaturen er årsaken, og da må jeg endre bare den # Jeg liker best å arbeide praktisk, og et spørreskjema virket kjedelig å lage | Forsøk gir alltid riktig svar, mens folk som svarer på skjemaer, ofte lyver ~ Forsøk kan også gi feil svar. | Læreren hadde alt utstyret klart, og da var det enklest å bruke det # Et forsøk der bare én ting endres, kan vise årsak. Et spørreskjema viser hva folk mener.
4 # Diagrammet viser hvor mange slag som skulle til før skruen satt, i tre typer tre, med én prøve av hver. Hva er den viktigste svakheten? # Det er bare én prøve av hver type # Søylene burde hatt ulike farger | Det burde vært målt i centimeter | Fuktig tre burde ikke vært med # Med én prøve vet vi ikke om forskjellen kommer av treet eller av tilfeldigheter. # Hva ville skjedd om du gjorde det en gang til? # skrue
4 # En bilmekanikerlærling skriver: «Dekk er viktig for sikkerheten.» Hvordan kan det bli en problemstilling? # Hvordan endrer bremselengden seg når mønsterdybden blir mindre? # Hvorfor er det så viktig med gode og riktige dekk på bilen? | Hvilke dekk er de beste som er laget gjennom alle tider? | Dekk er svært viktig for sikkerheten, og det skal jeg vise # Nå er det klart hva som endres (mønsterdybde), og hva som måles (bremselengde).
45 # En barnehageansatt vil undersøke om mer utetid gir mindre sykefravær. Hun sammenligner to barnehager. Hvorfor kan hun ikke være sikker på årsaken? # Barnehagene kan være ulike på andre måter også # To barnehager er alt for mange å holde oversikt over | Sykefravær kan ikke telles, det er bare noe folk føler ~ Fravær kan telles i dager. | Utetid har ingenting med helse å gjøre uansett # Barnas alder, størrelsen på gruppene og håndvasken kan også være ulik. Da kan noe annet være årsaken.
5 # En elev finner at jo flere brannbiler som rykker ut, jo større er skadene. Hva er den beste forklaringen? # Store branner gir både flere biler og større skader # Brannbilene lager skadene når de kommer fram | Flere biler gjør at brannen får bedre tid til å spre seg | Det må være regnefeil, for slikt er umulig # Begge deler har samme årsak: størrelsen på brannen. At to ting følger hverandre, betyr ikke at den ene er årsak til den andre.
5 # Klassen tester om plantene i butikken holder seg lenger med blomsternæring. Hva trenger de for å kunne si noe om **virkningen**? # Like buketter uten næring å sammenligne med # Flere slags næring i den samme vasen | Et bilde av bukettene hver dag i en uke ~ Bilder hjelper, men uten sammenligning sier de lite. | En kunde som er fornøyd med bukettene # Bukettene uten næring er **kontrollgruppen**. Uten den vet du ikke hvordan det ville gått ellers.
5 # Hvilken problemstilling bør du endre av hensyn til **etikk**? # Hvem i klassen er sykest og oftest borte? # Hvor lenge holder smørbrødet i kjøledisken? | Hvor mye støv samler seg på gulvet i snekkerboden? | Hvor fort tørker håret med to ulike innstillinger? # Helse er personlig. Du skal ikke samle inn eller vise fram opplysninger som kan henge ut noen.
5 # Du får bare to uker og en vekt. Hvilken plan er best for «Hvor mye mat kaster kantina?» # Veie matavfallet hver dag og notere hva det er # Spørre alle på skolen hva de tror de kaster i året ~ Folk husker og gjetter dårlig om svinn. | Finne et tall for hele landet og dele på antall skoler | Veie avfallet én fredag og gange med antall dager i året ~ Én dag kan være helt uvanlig. # Veiing hver dag gir ekte tall fra din kantine, og du ser om dagene er ulike.`,
  P: `
1 # En problemstilling er et spørsmål du kan undersøke. # En problemstilling er det samme som konklusjonen.
12 # En hypotese kan vise seg å være feil. # En hypotese må alltid vise seg å være riktig.
2 # I et forsøk endrer du én ting om gangen. # I et forsøk bør du endre så mange ting som mulig på en gang.
2 # Det du måler, heter avhengig variabel. # Det du måler, heter kontrollvariabel.
3 # Metoden skal velges etter spørsmålet du har stilt. # Metoden bør være den samme uansett hva du spør om.
3 # Du skal ta med resultater som ikke passet med det du trodde. # Du bør la være å ta med resultater som ikke passet.
4 # At to ting skjer samtidig, betyr ikke at den ene er årsaken til den andre. # Når to ting skjer samtidig, er den ene alltid årsaken til den andre.
4 # Et intervju er godt til å forstå hvorfor noen gjør som de gjør. # Et intervju er godt til å finne ut hvor vanlig noe er i hele landet.
5 # En kontrollgruppe viser hva som skjer uten det du tester. # En kontrollgruppe er de som passer på at ingen jukser.`,
  B: `
1 # problemstilling # et presist spørsmål du kan undersøke # =
1 # hypotese # det du tror svaret er, med en grunn # =
2 # uavhengig variabel # det du selv endrer i forsøket #
2 # avhengig variabel # det du måler i forsøket #
2 # kontrollvariabel # noe du holder likt hele tiden #
3 # avgrensning # å gjøre et spørsmål smalere så du rekker å svare på det # =
3 # metode # måten du går fram på for å finne svaret # =
4 # kontrollgruppe # prøver som ikke får det du tester, så du har noe å sammenligne med # =`,
  R: `
12 # Sett arbeidet i riktig rekkefølge. # Finn noe du lurer på | Lag en problemstilling | Skriv en hypotese | Gjør forsøket | Skriv en konklusjon # Spørsmålet kommer først, så det du tror, så undersøkelsen. Konklusjonen svarer på spørsmålet til slutt.
345 # En elev vil teste om et rengjøringsmiddel virker bedre i varmt vann. Sett planen i rekkefølge. # Lag en problemstilling med temperatur og renhet | Bestem hva som skal være likt | Vurder risikoen | Vask flekkene i ulike temperaturer | Sammenlign flekkene og skriv resultatet # Du planlegger og vurderer risiko før du begynner. Resultatet kommer etter selve forsøket.`,
  A: `
23 # Koble spørsmålet til metoden som passer best. # Virker mer gjær på hevetiden? = forsøk | Hvor mye støy er det i hallen nå? = måling | Hva mener elevene om verneutstyret? = spørreskjema | Hvorfor valgte mesteren denne teknikken? = intervju | Hva sier regelverket om stillas? = kilder #
45 # Koble svakheten til forbedringen. # Bare én prøve = gjør forsøket flere ganger | To ting ble endret på en gang = endre bare én | Ingen å sammenligne med = lag en kontrollgruppe | «Bedre» er uklart = skriv hva som skal måles | Spurte bare vennene sine = velg flere og ulike personer #`,
  Y: `
23 # Du [endrer|måler|gjemmer] den uavhengige variabelen og [måler|endrer|gjetter] den avhengige. Resten skal være [likt|ulikt|hemmelig]. # Da kan forskjellen bare komme av det du endret.
45 # Når to ting henger sammen, kan det finnes en [felles årsak|felles løsning|felles feil] bak begge. Et forsøk med [kontrollgruppe|flere farger|kort tid] kan vise hva som virker. # Kontrollgruppen viser hva som ville skjedd uansett.`,
  M: `
34 # Trykk på setningen som er en **hypotese**. # Vi har arbeidet med isolasjon i to uker. | *Jeg tror boksen med ull holder best på varmen, fordi det er mye luft i ulla. | Vi brukte tre like bokser. | Temperaturen ble målt hvert femte minutt. # Hypotesen sier hva eleven tror, og hvorfor.
5 # Trykk på det som er **svakt** i planen. # Vi vil finne ut om stekt fisk får høyere kjernetemperatur i ovn enn i panne. | Alle fiskestykkene er like tunge. | *I ovnen bruker vi laks, og i panna bruker vi torsk. | Vi måler med samme termometer. | Hvert forsøk gjøres tre ganger. # Fiskeslaget er ulikt. Da vet vi ikke om det er metoden eller fisken som gir forskjellen.`,
  S: [{ g: "123", sp: "Er dette et tema, en problemstilling eller en mening?", k: ["Tema", "Problemstilling", "Mening"], hint: "En problemstilling er et spørsmål som kan måles eller sammenlignes.", t: `
0 # Hudpleie # bare et område
0 # Sveising av stål
0 # Dyrevelferd i fjøset
0 # Lys i butikken
1 # Hvor mye støv samles i filteret på én dag? # det kan veies
1 # Hvor mange grader stiger vannet på fem minutter? # det kan måles
1 # Tåler limet mer vekt etter 24 timer enn etter 2? # to tider kan sammenlignes
1 # Spirer frøene fortere i varm jord? # tiden kan måles
2 # Blå biler er finest # smak kan ikke måles
2 # Kokker har den viktigste jobben
2 # Alle burde lære å sy` },
    { g: "45", sp: "Målte eleven, eller holdt eleven det likt? Problemstillingen er: «Blir betong sterkere når den tørker lenger?»", k: ["Endres", "Måles", "Holdes likt"], hint: "Hva handler spørsmålet om, og hva må ikke forstyrre?", t: `
0 # Antall dager betongen herder # det er dette eleven tester
1 # Hvor stor vekt klossen tåler # det er svaret
1 # Vekten når den første sprekken kommer
2 # Mengden vann i blandingen # mer vann gir svakere betong
2 # Formen på klossene
2 # Temperaturen i rommet
2 # Typen sement` }],
  X: [[123, .8, r => { const [endr, mal, sp] = r.av([["vanntemperaturen", "hvor mye salt som løses opp", "Hvordan virker temperaturen på hvor mye salt vannet kan løse?"], ["tykkelsen på isolasjonen", "temperaturfallet etter en time", "Holder et tykkere lag ull bedre på varmen?"], ["mengden gjødsel", "høyden på plantene etter tre uker", "Vokser salaten høyere med mer gjødsel?"], ["avstanden til ruteren", "nedlastingsfarten", "Blir nettet tregere når jeg går lenger fra ruteren?"], ["tiden limet får tørke", "vekten limet tåler", "Blir limfugen sterkere når den får tørke lenger?"], ["lysstyrken i vinduet", "antall kunder som stopper", "Stopper flere kunder når utstillingen har mer lys?"], ["luftfuktigheten i tørkerommet", "hvor lenge treverket bruker på å tørke", "Tørker treverket saktere når lufta er fuktig?"]]), snu = r.sjanse(.5); return { type: "valg", sp: `«${sp}»\n\nHva er det eleven **${snu ? "måler" : "endrer"}** her?`, svar: snu ? mal : endr, feil: [snu ? endr : mal, r.av(["ingenting, for alt skal være likt", "alle tingene i forsøket på en gang"]), r.av(["det som skal være likt hele tiden", "utstyret som blir brukt til forsøket"])], hvis: { [snu ? endr : mal]: snu ? "Det er det eleven endrer. Hva leses av etterpå?" : "Det er det eleven måler. Hva bestemmer eleven selv?" }, losning: `Eleven **endrer** ${endr} og **måler** ${mal}. Alt annet holdes likt.` }; }],
    [45, .9, r => { const l = [["Hvilket lim er best?", "Hvor mange kilo tåler lim A og lim B etter ett døgn?", "«Best» er byttet ut med noe som kan måles."], ["Er det sunt å jobbe som frisør?", "Hvor mange elever får tørre hender i løpet av praksisuka?", "Det handler om én ting og kan telles."], ["Hvordan blir maten i kantina?", "Hvilken temperatur har suppa etter to timer i varmeskapet?", "Nå er det klart hva som måles, og når."], ["Er LED bra?", "Hvor mange watt bruker to lamper som gir like mye lys?", "To lamper kan sammenlignes med et måleinstrument."], ["Blir jorda bedre av kompost?", "Hvor høye blir reddikene med og uten kompost etter fire uker?", "Høyden kan måles, og reddikene uten kompost er kontrollgruppen."]], x = r.av(l); return vO(`Problemstillingen «${x[0]}» er for vag. Hvilken er den samme, men **målbar**?`, x[1], [x[0].replace("?", "") + ", helt ærlig, og hva synes de andre?", "Hva burde alle vite om dette, og hvorfor er det så viktig?", "Finnes det noe som er bedre enn dette, eller er det bra nok?"], x[2], { hint: "Se etter et tall, en tid eller en ting som telles." }); }]],
  rask: `
Det du tror svaret er # hypotese # konklusjon|metode|måling
Det du endrer i forsøket # uavhengig variabel # avhengig variabel|kontrollvariabel|resultat
Det du måler i forsøket # avhengig variabel # uavhengig variabel|kontrollvariabel|hypotese
Metode når du lurer på hvorfor noen gjør som de gjør # intervju # telling|veiing|forsøk
Metode når du vil finne en årsak # forsøk # intervju|gjetting|avstemning
Prøven som ikke får det du tester # kontrollgruppe # hypotese|feilkilde|variabel`
});

yf({
  id: "metode", kap: "Jobb trygt og finn svar", navn: "Mål riktig og vis det du fant", ikon: "📏", om: "Alle programmene. Måleutstyr, gjennomsnitt, feilkilder, diagrammer og konklusjoner som holder.",
  tips: "Hva sier tallene, og hva sier de ikke noe om?",
  F: {
    batteri: () => F.soyler([["−10 °C", 24], ["0 °C", 36], ["10 °C", 45], ["20 °C", 50]], { over: true, enhet: "min" }),
    kaffe: () => F.graf({ x: [0, 60], y: [0, 100], b: 340, h: 220, steg: 10, stegY: 20, xnavn: "min", ynavn: "°C", f: [{ f: x => 20 + 70 * Math.exp(-x / 45), farge: "bla", fra: 0, til: 60 }, { f: x => 20 + 70 * Math.exp(-x / 160), farge: "rod", fra: 0, til: 60 }] }),
    avvik: () => F.tabell([["Måling", "1", "2", "3", "4"], ["Tid", "31 s", "30 s", "58 s", "29 s"]]),
    skala: () => { const s = (x, h, t) => `<rect x="${x}" y="${rd(150 - h)}" width="60" height="${rd(h)}" rx="3" fill="${FARGE.bla}"/>` + F.tx(x + 30, 170, t, { s: 14 }); return F.svg(260, 180, F.linje(46, 20, 46, 150, { b: 2 }) + F.linje(46, 150, 250, 150, { b: 2 }) + F.tx(26, 154, "95", { s: 13 }) + F.tx(26, 92, "97", { s: 13 }) + F.tx(26, 34, "99", { s: 13 }) + s(70, 30, "A") + s(160, 90, "B"), { alt: "Søylediagram med to søyler, A og B. Aksen begynner på 95" }); }
  },
  forklar: () => [
    { t: "Et måleresultat er alltid et **tall og en enhet**. «Temperaturen var 4» kan bety at maten er trygg, eller at noen glemte å skrive hva de målte. Trykk på utstyret og se hva hvert instrument måler.", f: F.bilde("maleutstyr", { utforsk: true }) },
    { t: "Les av skalaen med øyet **rett foran** streken. Ser du skrått på den, blir tallet feil. I et måleglass skal du lese av nederst i den lille buen på væska.", f: F.bilde("avlesing", { utforsk: true }) },
    { t: "Ingen målinger er helt like. Derfor måler du flere ganger og regner ut **gjennomsnittet**: Legg sammen alle tallene, og del på hvor mange det er. Tre målinger av tørketiden ga 42, 45 og 48 minutter.", f: F.steg([R`\text{snitt}=\frac{42+45+48}{3}`, R`\text{snitt}=\frac{135}{3}`, R`\text{snitt}=45\,\text{min}`]) },
    { t: "Av og til er ett tall helt annerledes enn resten. Det heter en **avviker**. Ikke bare slett den. Spør hva som skjedde: Var klokka startet for sent? Mål på nytt, og skriv hva du gjorde." },
    { t: "En **feilkilde** er noe som kan ha gjort resultatet skjevt. Den kan være i utstyret (vekta var ikke nullstilt), i måten du gjorde det på (døra sto åpen), eller i utvalget (du spurte bare vennene dine). Skriv hvilke feilkilder du kjenner, og hvordan de kan ha virket inn.", f: F.tabell([["Feilkilde", "Hva du kan gjøre"], ["Vekta viser 3 g når den er tom", "Nullstill før hver måling"], ["Du starter klokka litt ulikt", "Mål flere ganger, ta snittet"], ["Bare én prøve", "Lag flere like prøver"]]) },
    { t: "Velg **diagram** etter hva du vil vise. Søyler passer til å sammenligne ting. En linje passer når noe endrer seg jevnt, for eksempel over tid. Her er to kopper kaffe: den røde linjen er en termokopp, den blå er et vanlig krus.", f: F.graf({ x: [0, 60], y: [0, 100], b: 340, h: 220, steg: 10, stegY: 20, xnavn: "min", ynavn: "°C", f: [{ f: x => 20 + 70 * Math.exp(-x / 45), farge: "bla", fra: 0, til: 60 }, { f: x => 20 + 70 * Math.exp(-x / 160), farge: "rod", fra: 0, til: 60 }] }) },
    { t: "**Konklusjonen** svarer på problemstillingen, og bare den. Den skal bygge på tallene, og den skal ikke love for mye. «I vårt forsøk varte batteriet omtrent halvparten så lenge ved −10 °C som ved 20 °C» er bra. «Alle batterier er ubrukelige om vinteren» er ikke det." }
  ],
  Q: `
1 # Hva må alltid stå sammen med tallet når du har målt noe? # Enheten # Navnet på maskinen | Klokkeslettet på dagen | Hva du trodde på forhånd # 20 kan være 20 °C, 20 g eller 20 s. Uten enhet vet ingen hva du målte.
1 # Du måler det samme tre ganger. Hvorfor? # Fordi målinger alltid varierer litt # Fordi det første tallet alltid er feil | Fordi du da kan velge det beste tallet ~ Du skal bruke alle, ikke velge. | Fordi rapporten blir lengre av det # Flere målinger og et gjennomsnitt gir et sikrere svar enn én måling.
1 # Hva er en feilkilde? # Noe som kan gjøre resultatet skjevt # En nettside som har skrevet noe som er galt | Et regnestykke som du ikke fikk til | En kilde du glemte å skrive opp til slutt # Feilkilder ligger i utstyret, i måten du arbeidet på eller i utvalget.
12 # Hvilket diagram passer best når du skal sammenligne støyen fra fire maskiner? # Søylediagram # Linjediagram som går over tid ~ Maskinene er ulike ting, ikke tidspunkter. | Kart over skolen med farger | Tidslinje med fire årstall # Søyler er laget for å sammenligne ting som ikke henger sammen i en rekke.
12 # Hvor lenge varte batteriet ved 0 °C? # 36 minutter # 24 minutter ~ Det er ved −10 °C. | 45 minutter ~ Det er ved 10 °C. | 50 minutter ~ Det er ved 20 °C. # Søylen over 0 °C viser 36 min. # Finn riktig søyle først, og les så tallet. # batteri
2 # Hva viser diagrammet om batteriet i drillen? # Det varer kortere når det er kaldt # Det varer like lenge i all slags vær | Det varer lengst ved ti minusgrader | Det blir ødelagt når det er under null # Tiden går ned fra 50 min ved 20 °C til 24 min ved −10 °C. Diagrammet sier ikke noe om at batteriet blir ødelagt. # Se på høyden fra venstre mot høyre. # batteri
2 # Se på målingene. Hva bør du gjøre med tallet 58 s? # Undersøke hva som skjedde, og måle på nytt # Slette det uten å si noe til noen ~ Da vet ikke leseren hva du har gjort. | La det stå og regne snittet som vanlig ~ Da trekker ett uhell hele snittet opp. | Endre det til 28 s, for det er sikkert det du mente # 58 s er en avviker. Finn ut om noe gikk galt, mål igjen, og skriv det i rapporten. # Hvilke av tallene ligner på hverandre? # avvik
2 # Hvilke målinger er skrevet riktig? # 4,2 °C|85 dB|0,25 L # 230|varm|12 cirka # Et måleresultat har et tall og en enhet.
23 # Grafen viser to kopper med kaffe. Hvilken kopp holder best på varmen? # Den røde, for den synker saktest # Den blå, for den ligger nederst | Den blå, for den synker fortest | De er like, for de starter likt # Begge starter på 90 °C, men den røde linjen er fortsatt høy etter en time. # Hvilken linje har høyest temperatur etter en time? # kaffe
3 # Hvor mange grader har den blå koppen omtrent etter 30 minutter? # Rundt 56 °C # Rundt 90 °C ~ Det er ved start. | Rundt 78 °C ~ Det er den røde koppen. | Rundt 25 °C # Gå opp fra 30 min til den blå linjen, og les av på den loddrette aksen. # Start på 30 på den vannrette aksen. # kaffe
3 # En elev måler alle temperaturene med et termometer som viser 2 °C for mye. Hva slags feil gir det? # Alle målingene blir like mye for høye # Målingene blir feil bare av og til og i begge retninger | Ingen feil, for snittet retter det opp ~ Alle tallene er skjeve samme vei, så snittet blir også skjevt. | Bare den første målingen blir gal # Det heter en systematisk feil. Den forsvinner ikke om du måler flere ganger. Du må kontrollere utstyret.
3 # Hvilken konklusjon passer best når tre like forsøk viste at limet tålte mer etter 24 timer enn etter 2? # I våre forsøk ble limet sterkere av å tørke lenger # Alt lim i verden blir sterkere for hver time som går | Limet er det beste som finnes, og alle bør bruke det | Det er bevist at limet aldri kan løsne etter et døgn # Konklusjonen skal holde seg til det du testet.
34 # Du spør ti venner om hvor lenge de sover, og skriver «ungdom i Norge sover sju timer». Hva er galt? # Ti venner kan ikke stå for all ungdom # Sju timer er for lite, så tallet må være feil | Søvn kan ikke måles, bare gjettes på | Ti er for mange til å regne ut et snitt # Utvalget er lite og likt deg selv. Du kan bare si noe om dem du spurte.
4 # Diagrammet viser hvor fornøyde kundene er med salong A og B, i prosent. Hvorfor er det **villedende**? # Aksen begynner på 95, så forskjellen ser enorm ut # Søylene har samme farge og er vanskelige å skille | Prosent kan ikke vises i et søylediagram | A burde vært høyere enn B, siden den står først # 96 og 98 prosent er nesten likt. Når aksen starter på 95, ser B ut til å være tre ganger så bra. # Les tallene på aksen til venstre. # skala
4 # Hva er forskjellen på resultat og konklusjon? # Resultatet er det du målte, konklusjonen er svaret på spørsmålet # Resultatet er det du trodde, konklusjonen er det du målte til slutt | Resultatet er alltid et bilde, konklusjonen er alltid en tabell med tall | Det er to ord for det samme, så du trenger bare å skrive den ene av dem # Først viser du tallene. Så sier du hva de betyr for problemstillingen.
4 # Et digitalt kjøkkentermometer viser 71,83 °C. Usikkerheten er ±1 °C. Hvordan bør du skrive resultatet? # 72 °C ± 1 °C # 71,83 °C nøyaktig ~ Desimalene er mer nøyaktige enn termometeret. | 70 °C, for det er et pent tall | 71,8300 °C ± 1 °C # Når usikkerheten er en hel grad, har hundredelene ingen mening.
45 # To lag måler tørketiden for den samme malingen. Lag 1 får 40, 41 og 42 min. Lag 2 får 25, 41 og 57 min. Snittet er likt. Hvem kan du stole mest på? # Lag 1, for målingene ligger tett # Lag 2, for de har målt et større område | Begge like mye, for snittet er det samme ~ Se på spredningen, ikke bare snittet. | Ingen av dem, for tallene er ulike # Stor spredning betyr at noe varierte mye fra gang til gang. Da er snittet mer usikkert.
5 # En produsent skriver at en krem gir «opptil 80 % mykere hud», testet på 12 ansatte. Hva er de viktigste spørsmålene å stille? # Hvordan ble mykheten målt?|Hva fikk de som ikke brukte kremen?|Er 12 ansatte nok? # Er kremen den dyreste i butikken? # Et lite utvalg, ingen kontrollgruppe og et uklart mål gjør at tallet sier lite.
5 # Du presenterer funnene for sjefen i verkstedet, som har fem minutter. Hva bør komme først? # Hva du fant, og hva det betyr for verkstedet # Alt utstyret du brukte, i den rekkefølgen du tok det fram | En lang innledning om måleutstyrets historie | De feilene du gjorde de første to dagene # Den som skal bruke resultatet, trenger svaret først. Detaljene om metoden kan komme etterpå.
5 # Et forsøk viser at kunder kjøper mer når det spilles rolig musikk. Butikken testet rolig musikk i desember og rask musikk i januar. Hva er problemet? # Folk handler mer i desember uansett # Musikk kan ikke brukes i et forsøk | Januar har flere dager enn desember | Rolig musikk er alltid den beste # Måneden er endret sammen med musikken. Da kan forskjellen skyldes julehandelen.`,
  P: `
1 # Et måleresultat trenger både tall og enhet. # Et tall alene er nok når du har målt noe.
12 # Flere målinger gir et sikrere svar enn én. # Én måling er nok hvis den er gjort nøye.
2 # Et linjediagram passer når noe endrer seg over tid. # Et linjediagram passer best til å sammenligne fire ulike verktøy.
3 # En vekt som ikke er nullstilt, gir samme feil hver gang. # En vekt som ikke er nullstilt, gir bare feil første gang.
3 # Uventede målinger skal undersøkes og nevnes i rapporten. # Uventede målinger skal alltid slettes før du regner.
4 # Et diagram kan villede selv om alle tallene er riktige. # Et diagram kan ikke villede så lenge tallene er riktige.
4 # Konklusjonen skal ikke gjelde mer enn det du har undersøkt. # Konklusjonen bør gjelde for alle, også dem du ikke undersøkte.
5 # Liten spredning betyr at målingene ligner på hverandre. # Liten spredning betyr at målingene sikkert er riktige.`,
  B: `
1 # gjennomsnitt # summen av alle tallene delt på hvor mange det er # =|snitt
1 # feilkilde # noe som kan gjøre resultatet skjevt # =
2 # enhet # det som forteller hva tallet måles i, for eksempel gram # =
2 # avviker # en måling som er helt ulik de andre #
3 # spredning # hvor mye målingene varierer rundt snittet # =
3 # systematisk feil # en feil som er like stor og går samme vei hver gang #
4 # utvalg # de personene eller prøvene du har undersøkt # =
4 # konklusjon # svaret på problemstillingen, bygget på resultatene # =`,
  R: `
23 # Sett delene av en rapport i vanlig rekkefølge. # Problemstilling | Hypotese | Utstyr og framgangsmåte | Resultater | Drøfting og feilkilder | Konklusjon # Leseren skal først vite hva du lurte på, så hva du gjorde, hva du fant, og til slutt hva det betyr.
12 # Du skal finne snittet av fire målinger. Sett stegene i rekkefølge. # Mål fire ganger på samme måte | Skriv opp tallene med enhet | Legg sammen tallene | Del summen på fire # Snittet er summen delt på antallet.`,
  A: `
12 # Koble det du skal måle, til måleutstyret. # massen av melet = vekt | varmen i steika = termometer | spenningen i batteriet = voltmeter | hvor lenge noe varer = stoppeklokke | lengden på planken = målebånd #
34 # Koble feilkilden til det du kan gjøre. # Vekta er ikke nullstilt = nullstill før du veier | Én prøve kan være et uhell = lag flere like prøver | Døra sto åpen halve tiden = hold rommet likt hele tiden | Du leste av skrått = ha øyet rett foran streken | Du spurte bare vennene dine = spør flere og ulike personer #`,
  Y: `
34 # En feil som alltid går samme vei, heter [systematisk|tilfeldig|tullete]. Den forsvinner [ikke|alltid|som regel] om du måler flere ganger. # Da må du rette på utstyret eller måten du måler på.
12 # Når du leser av et måleglass, skal øyet være [rett foran|skrått over|langt under] streken. Du leser av [nederst|øverst|ved siden av] i buen på vannet. # Skrå avlesing gir feil tall.`,
  M: `
34 # Trykk på setningen som er en **feilkilde**. # Vi testet tre typer isolasjon. | Boksene var like store. | *Vinduet sto åpent under det siste forsøket. | Ull holdt best på varmen. # Trekken kan ha kjølt den siste boksen. Da er ikke forsøkene like.
5 # Trykk på setningen som **lover for mye**. # Vi målte støyen i verkstedet i tre dager. | Den høyeste målingen var 97 dB, ved kappsagen. | *Dette viser at alle verksteder i Norge er farlige. | Vi anbefaler hørselsvern ved kappsagen her. # Målingene gjelder ett verksted. De kan ikke si noe sikkert om alle.`,
  S: [{ g: "2345", sp: "Hva slags setning er dette i en rapport?", k: ["Resultat", "Feilkilde", "Konklusjon"], hint: "Resultatet er tall, feilkilden er noe som kan ha gått galt, og konklusjonen svarer på spørsmålet.", t: `
0 # Planken bøyde seg 12 mm med 20 kg på # et tall som er målt
0 # Deigen var 9 cm høy etter en time
0 # Batteriet var tomt etter 36 minutter
0 # Tre av ti prøver sprakk
1 # Klokka ble startet litt for sent i forsøk to # det gjør tiden for kort
1 # Prøvene var ikke like tykke
1 # Termometeret var ikke kontrollert
1 # Vi hadde bare én prøve av hver type
2 # Kryssfiner tålte mest av de tre platene vi testet # det svarer på problemstillingen
2 # Deigen hevet fortest i det varmeste vannet
2 # I våre forsøk varte batteriet kortest i kulde` }],
  X: [[123, 2, (r, n) => { const [hva, e, lo, hi] = r.av([["tørketiden for en malingsprøve", "min", 30, 60], ["høyden på planter etter tre uker", "cm", 12, 26], ["støyen ved vifta", "dB", 62, 78], ["temperaturen i kjøledisken", "°C", 2, 7], ["vekten av matavfallet per dag", "kg", 14, 32]]), k = n < 2 ? 3 : r.hel(4, 5), m = r.hel(lo + 2, hi - 2); let a = Array.from({ length: k - 1 }, () => m + r.hel(-2, 2)), s = m * k - a.reduce((x, y) => x + y, 0); if (s < lo - 4 || s > hi + 6 || s < 1) { a = a.map(() => m); s = m; a[0] = m - 1; s = m + 1; } const l = r.bland([...a, s]), sum = m * k; return regn1(`En elev måler ${hva} ${tallord(k)} ganger: ${l.slice(0, -1).join(", ")} og ${l[k - 1]} ${e}. Hva er gjennomsnittet?`, m, e, [R`\text{snitt}=\frac{${l.join("+")}}{${k}}`, R`\text{snitt}=\frac{${sum}}{${k}}`, R`\text{snitt}=${m}\,\text{${e}}`], { eks: true, feil: [[sum, "Det er summen. Husk å dele på hvor mange målinger det er."]], hint: "Legg sammen alle tallene, og del på antallet." }); }],
    [345, 1.2, r => { const a = r.av([20, 25, 30, 40, 50, 60]), p = r.av([10, 20, 30, 40, 50]), b = a * (100 - p) / 100, [hva, for0, etter] = r.av([["Batteriet varer", "i romtemperatur", "i kulda"], ["Støyfri tid per time er", "før pausene ble endret", "etterpå"], ["Matavfallet er", "før kampanjen", "etter kampanjen"]]), e = hva[0] === "M" ? "kg" : "min"; return regn1(`${hva} ${a} ${e} ${for0} og ${tall(b)} ${e} ${etter}. Hvor mange prosent har det gått ned?`, p, "%", [R`\text{nedgang}=${a}-${tall(b)}=${tall(a - b)}\,\text{${e}}`, R`\text{prosent}=\frac{${tall(a - b)}}{${a}}\cdot 100\,\%`, R`\text{prosent}=${p}\,\%`], { eks: true, feil: [[(a - b) / b * 100, "Du delte på den nye verdien. Del på den du startet med."], [100 - p, "Det er hvor mye som er igjen. Spørsmålet er hvor mye det gikk ned."]], hint: "Finn nedgangen først, og del på verdien du startet med." }); }],
    [12, .9, paaBilde("maleutstyr")]],
  rask: `
Måler spenning # voltmeter # amperemeter|kraftmåler|vekt
Måler strøm # amperemeter # voltmeter|termometer|linjal
Snittet av 4, 6 og 8 # 6 # 18|7|4
Snittet av 10 og 20 # 15 # 30|10|5
En feil som går samme vei hver gang # systematisk feil # tilfeldig feil|avviker|spredning
Passer til utvikling over tid # linjediagram # sektordiagram|kart|ordsky
Svaret på problemstillingen # konklusjon # hypotese|metode|feilkilde`
});

// Risikomatrise med tre trinn hver vei. punkt: [[bokstav, sannsynlighet 1–3, konsekvens 1–3]]
const matrise = (punkt = []) => {
  const X = 96, Y = 20, b = 74, h = 50, farge = p => p < 3 ? "#bfe3c6" : p < 6 ? "#ffe08a" : "#f4a79d"; let s = "";
  for (let k = 1; k <= 3; k++) for (let i = 1; i <= 3; i++) s += `<rect x="${X + (i - 1) * b}" y="${Y + (3 - k) * h}" width="${b}" height="${h}" fill="${farge(k * i)}" stroke="#1d1a2f" stroke-width="1.6"/>`;
  ["liten", "middels", "stor"].forEach((t, i) => { s += F.tx(X - 8, Y + (2 - i) * h + 30, t, { s: 13, a: "end" }) + F.tx(X + i * b + b / 2, Y + 3 * h + 18, t, { s: 13 }); });
  s += F.tx(X - 8, 12, "konsekvens", { s: 13, a: "end" }) + F.tx(X + 1.5 * b, Y + 3 * h + 38, "sannsynlighet", { s: 13 });
  punkt.forEach(([t, i, k]) => { const x = X + (i - .5) * b, y = Y + (3.5 - k) * h; s += `<circle cx="${x}" cy="${y}" r="15" fill="#1d1a2f"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">${t}</text>`; });
  return F.svg(330, 214, s, { alt: "Risikomatrise med sannsynlighet bortover og konsekvens oppover" });
};
yf({
  id: "risiko", kap: "Jobb trygt og finn svar", navn: "Risikovurdering og avfall", ikon: "🦺", om: "Alle programmene. Finn faren, vurder risikoen, velg tiltak og kast avfallet riktig.",
  tips: "Hva kan gå galt, hvor sannsynlig er det, og hvor ille blir det?",
  F: { tre: () => matrise([["A", 3, 1], ["B", 1, 3], ["C", 3, 3]]), to: () => matrise([["A", 1, 1], ["B", 2, 3]]), sort: () => F.bilde("kildesortering", { navn: true }), tab: () => F.tabell([["Fare", "Sannsynlighet", "Konsekvens"], ["Papirkutt", "5", "1"], ["Søl av varmt vann", "3", "3"], ["Hår i søylebormaskin", "2", "5"]]) },
  forklar: () => [
    { t: "En **fare** er noe som kan skade: en skarp kniv, et varmt strykejern, et glatt gulv. **Risiko** er noe mer: Den sier både hvor **sannsynlig** det er at noe skjer, og hvor alvorlig **konsekvensen** blir. En brukket blyant skjer ofte, men gjør lite. En hånd i kappsagen skjer sjelden, men kan ødelegge et liv.", f: matrise([["A", 3, 1], ["B", 1, 3]]) },
    { t: "Mange arbeidsplasser gir tall fra 1 til 5 for sannsynlighet og konsekvens, og ganger dem: Risikotallet R er S ganger K. Høyest tall tas først. Tallet er et hjelpemiddel, ikke en fasit: Kan noe drepe, skal det gjøres noe med, selv om det er lite sannsynlig.", f: F.steg([R`R=S\cdot K`, R`\text{varmt vann: }R=3\cdot 3=9`, R`\text{papirkutt: }R=5\cdot 1=5`]) },
    { t: "En **risikovurdering** svarer på fire spørsmål, og du skriver den **før** du begynner.", f: F.flyt(["Hva kan gå galt?", "Hvor sannsynlig er det, og hvor ille?", "Hva gjør vi for å hindre det?", "Hva gjør vi hvis det skjer likevel?"], { d: 0 }) },
    { t: "Tiltakene har en rekkefølge. Det beste er å **fjerne** faren. Klarer du ikke det, prøver du neste. **Verneutstyr** kommer sist, for det stopper ikke uhellet. Det gjør bare skaden mindre, og bare når alle husker å bruke det.", f: F.tabell([["Tiltak", "Eksempel"], ["1. Fjern eller bytt ut", "Vannbasert maling i stedet for løsemidler"], ["2. Teknisk sperre", "Avsug, deksel, nødstopp"], ["3. Bedre rutiner", "Opplæring, ryddig gulv, to som løfter"], ["4. Verneutstyr", "Briller, hansker, hørselsvern"]]) },
    { t: "Trykk på verneutstyret og se hva det beskytter. Velg etter **faren**: Hansker er lurt når du vasker med sterke midler, men farlig ved en roterende maskin, for de kan bli dratt inn.", f: F.bilde("verneutstyr", { utforsk: true }) },
    { t: "Etterpå er det avfall. Hovedregelen er å sortere der det oppstår, og aldri helle kjemikalier i vasken. **Farlig avfall** er slikt som kan skade folk eller natur: malingrester, løsemidler, spillolje og batterier. Det samles for seg, i tett og merket beholder. Trykk på dunkene.", f: F.bilde("kildesortering", { utforsk: true }) },
    { t: "To farer mange ikke vet om: Filler med **linolje** kan bli så varme av seg selv at de tar fyr. Legg dem i en tett metallboks eller i vann. Og **skadde litiumbatterier** kan begynne å brenne. De skal ikke lades og ikke kastes i restavfallet." },
    { t: "Husk at **fast elektrisk anlegg** bare skal repareres og endres av en elektriker fra et registrert firma. I et eget forsøk bruker du batterier eller en liten strømforsyning, aldri stikkontakten.", f: F.tabell([["Ring", "Når"], ["110", "brann"], ["112", "politi"], ["113", "akutt sykdom eller skade"], ["22 59 13 00", "Giftinformasjonen, hele døgnet"]]) }
  ],
  Q: `
1 # Hva er **risiko**? # Hvor sannsynlig noe er, og hvor alvorlig det blir # Alt som er skarpt eller varmt ~ Det er farer. Risiko sier også hvor sannsynlig og alvorlig det er. | Hvor redd du er for noe ~ Du kan være redd for noe som nesten aldri skjer. | Det samme som et uhell # Risiko setter sammen to ting: sannsynlighet og konsekvens.
1 # Når skal risikovurderingen skrives? # Før arbeidet begynner # Når noen har skadet seg | Mens du rydder etterpå | Bare hvis læreren ber om det # Poenget er å hindre at noe skjer. Da må den være ferdig før du starter.
1 # Hvilket nummer ringer du når det brenner? # 110 # 112 ~ Det er politiet. | 113 ~ Det er ambulansen. | 116 111 ~ Det er Alarmtelefonen for barn og unge. # 110 brann, 112 politi, 113 ambulanse.
12 # Hvor skal en rest med løsemiddelbasert maling? # Til mottak for farlig avfall # I vasken med mye vann ~ Den skader rør, renseanlegg og fisk. | I restavfallet når lokket er på | Ut på grusen så den tørker # Malingrester og løsemidler er farlig avfall. De leveres i tett, merket beholder.
12 # Hvem skal koble om en stikkontakt som er løs i veggen? # En elektriker fra et registrert firma # Den som er flinkest med skrutrekker | Den som oppdaget at den er løs | Hvem som helst, hvis sikringen er av ~ Fast anlegg krever elektriker, også med strømmen av. # Feil i det faste anlegget kan gi brann og strømulykke. Derfor er det bare elektrikere som får gjøre det.
2 # Se på matrisen. Hvilken fare bør dere gjøre noe med først? # C # A ~ Den skjer ofte, men gjør lite skade. | B ~ Den er alvorlig, men lite sannsynlig. | Rekkefølgen spiller ingen rolle # C er både sannsynlig og alvorlig, og ligger i det røde feltet. # Hvilken er høyt oppe **og** langt til høyre? # tre
2 # Hva er det **beste** tiltaket mot damp fra et sterkt løsemiddel? # Bytte til et vannbasert produkt # Bruke hansker mens du arbeider ~ Hansker stopper ikke damp. | Åpne et vindu av og til | Holde pusten mens du påfører det # Når faren er borte, kan den ikke skade noen. Å bytte ut kalles **substitusjon**.
2 # Hvorfor skal du **ikke** bruke hansker ved en søylebormaskin? # De kan bli fanget og dra hånden inn # De blir skitne og må vaskes etter bruk | Du får dårligere tid til å bore ferdig | Boret blir sløvt av å komme borti stoff # Alt som er løst, kan bli dratt rundt av noe som roterer: hansker, ermer, langt hår og smykker.
2 # Hvilke av disse er farlig avfall? # Spillolje|Oppbrukte litiumbatterier|Rester av lynol # Tomme pappesker|Rene planker|Matrester # Olje, batterier og løsemidler kan forgifte eller ta fyr. Papp, rent trevirke og mat sorteres for seg.
23 # Hvor bør du legge filler med linolje? # I en tett metallboks eller i vann # I en krøllet haug i hjørnet ~ Der kan de bli så varme at de tar fyr. | I papirdunken under benken | I lomma til neste gang # Linolje blir varm når den tørker og reagerer med oksygen. I en haug slipper ikke varmen ut.
3 # Tallene er fra 1 til 5. Hvilken fare får høyest risikotall? # Hår i søylebormaskin, med 10 # Papirkutt, siden det skjer oftest ~ 5 · 1 = 5. | Søl av varmt vann, med 9 ~ 9 er høyt, men ikke høyest. | Alle tre får akkurat like mye # 5 · 1 = 5, 3 · 3 = 9 og 2 · 5 = 10. Fest håret, og bruk hette eller lue. # Gang sammen tallene på hver linje. # tab
3 # Hvorfor står verneutstyr **sist** på lista over tiltak? # Det tar ikke bort faren, det demper bare skaden # Det er forbudt å bruke det om andre tiltak er på plass | Det er alltid billigere enn alt det andre du kan gjøre | Det skal bare brukes av dem som er nye på jobben # Briller stopper en splint, men splinten kommer likevel. Et deksel på maskinen hindrer at den i det hele tatt flyr.
3 # En lærling i barnehage ser at det er glatt is ved porten hver morgen. Hva er det beste tiltaket? # Strø og måke før barna kommer # Si til barna at de må gå pent ~ Det hjelper litt, men isen er der fortsatt. | Henge opp et skilt med tekst ~ Små barn kan ikke lese. | Skrive opp hvor mange som faller # Å fjerne faren er bedre enn å be folk passe seg.
3 # Du skal koke vann i et begerglass på en varmeplate. Hva er den mest sannsynlige skaden? # Brannskade av varmt glass eller vann # Forgiftning av vanndampen | Hørselsskade av boblene som sprekker | Etseskade fordi vannet blir surt # Vann er ikke giftig, men 100 grader gir brannskader. Bruk tang, og la glasset stå til det er kaldt.
34 # Avfallet er fire liter vann med litt såpe og en flaske med oppbrukt avfetting (løsemiddel). Hva gjør du? # Såpevannet i vasken, avfettingen til farlig avfall # Heller alt sammen i vasken og spyler lenge etterpå | Blander begge deler på en kanne og setter den i boden | Lar begge deler stå til de har dampet bort av seg selv ~ Da går løsemidlet ut i lufta folk puster inn. # Vanlig såpevann tåler renseanlegget. Løsemidler gjør det ikke. Bland dem ikke, for da blir alt farlig avfall.
4 # En frisørsalong har sju tilfeller av såre hender på ett år. Hvilken plan følger rekkefølgen for tiltak best? # Milde produkter først, så hansker og pauser fra vann # Hansker til alle først, og se om det blir bedre av seg selv | Et skilt om håndkrem på speilet, og ellers gjøre som før | Bytte ut dem som får såre hender, med noen som tåler mer ~ Det hjelper ikke på årsaken, og det er ikke lov å behandle folk slik. # Først gjør dere faren mindre (mildere produkter), så rutinene, og til slutt verneutstyret.
4 # Verkstedet har aldri hatt en ulykke med jekken. Sjefen sier at den derfor er trygg. Hva er feil i den tankegangen? # At noe ikke har skjedd, betyr ikke at det ikke kan skje # Sjefen har rett, for erfaring er den beste risikovurderingen | Jekker er alltid farlige og burde ikke brukes i et verksted | Man kan ikke vite noe om risiko før det har skjedd en ulykke ~ Da ville risikovurdering ikke hatt noen hensikt. # Sjeldne hendelser synes ikke i statistikken på ett verksted. Bruk støttebukk, for konsekvensen er livsfarlig.
4 # Noen har fått strøm gjennom seg og sitter fast i maskinen. Hva gjør du **først**? # Bryter strømmen # Drar personen løs med hendene ~ Da kan du få strøm i deg også. | Heller vann på maskinen ~ Vann leder strøm. | Begynner med hjertekompresjoner # Tenk på din egen sikkerhet. Bryt strømmen, ring 113, og hjelp så. Den som har fått strøm gjennom seg, bør til lege, også om alt virker bra.
5 # Et lag vil teste hvilket stoff som brenner fortest, ved å tenne på tøylapper i klasserommet. Hvilken vurdering er best? # Bruk brannklasser og databøker i stedet for å tenne på # Test på et bord med papir under, og ha et glass vann klart | Gjør det ute i vind, så røyken blåser bort av seg selv | Bruk bare små lapper, for små branner kan ikke spre seg ~ En liten flamme kan antenne hår og klær. # Svaret finnes alt. Når risikoen ikke står i forhold til det du lærer, velger du en annen metode.
5 # To tiltak mot støv i snekkerboden: A) støvmaske til alle, B) avsug på sagene. Hvorfor er B bedre, selv om det koster mer? # B tar støvet ved kilden og beskytter alle, hele tiden # B gjør at ingen trenger opplæring på sagene lenger | A er forbudt å bruke når arbeidet foregår innendørs | A gjør støvet farligere enn det var fra før av # Masker må sitte riktig, byttes og huskes. Avsug virker uansett hvem som er i rommet. Det beste er ofte begge deler.
5 # En matrise viser at **B** ligger i det røde feltet og **A** i det grønne. Etter et tiltak flyttes B ett steg ned, men ikke til venstre. Hva har tiltaket gjort? # Gjort skaden mindre, men ikke uhellet sjeldnere # Gjort uhellet sjeldnere, men like alvorlig ~ Da ville den flyttet seg mot venstre. | Fjernet hele faren for alltid ~ Da ville den ikke stått der. | Gjort både uhellet sjeldnere og skaden mindre # Oppover og nedover er konsekvens. Hjelm er et slikt tiltak: Den hindrer ikke at noe faller, men skaden blir mindre. # Hva står på den loddrette aksen? # to`,
  P: `
1 # Risiko handler om både sannsynlighet og konsekvens. # Risiko handler bare om hvor ofte noe skjer.
1 # Du skal vurdere risikoen før du begynner. # Du skal vurdere risikoen når noen har skadet seg.
2 # Den beste løsningen er å fjerne faren. # Den beste løsningen er alltid mer verneutstyr.
2 # Langt hår skal være samlet ved roterende maskiner. # Hansker er alltid tryggest ved roterende maskiner.
3 # Filler med linolje kan ta fyr av seg selv. # Filler med linolje kan bare ta fyr hvis noen tenner på dem.
3 # Farlig avfall skal samles i tett og merket beholder. # Farlig avfall kan helles i vasken hvis du bruker nok vann.
4 # Et uhell som nesten skjedde, bør meldes, så andre kan lære av det. # Et uhell som nesten skjedde, er det ingen grunn til å si fra om.
4 # Alle på jobben skal si fra når de ser noe farlig. # Det er bare sjefen som skal bry seg om det som er farlig.
5 # En liten sannsynlighet er ikke nok til å godta fare for liv. # Når noe skjer sjelden, trenger man ingen tiltak uansett følge.`,
  B: `
1 # fare # noe som kan gjøre skade # =
1 # risiko # hvor sannsynlig noe er, sett sammen med hvor alvorlig det blir # =
2 # konsekvens # det som skjer hvis det går galt # =
2 # tiltak # det du gjør for å hindre skade # =
2 # farlig avfall # rester som kan skade folk eller natur, og som må samles for seg #
3 # substitusjon # å bytte ut noe farlig med noe mindre farlig # =
3 # avvik # noe som ikke er slik reglene eller rutinene sier # =
4 # verneombud # den ansatte som er valgt til å passe på arbeidsmiljøet for alle # =`,
  R: `
12 # Sett risikovurderingen i rekkefølge. # Finn farene | Vurder hvor sannsynlige og alvorlige de er | Velg tiltak | Gjør arbeidet | Rydd og sorter avfallet # Du må kjenne farene for å velge tiltak, og tiltakene må være på plass før du begynner.
34 # Sett tiltakene fra **best** til **dårligst**. # Bytt til et stoff som ikke er farlig | Sett på avsug | Lag en rutine for opplæring | Gi alle hansker og maske # Fjern faren først, så tekniske tiltak, så rutiner. Verneutstyr er det siste laget.
25 # Det begynner å brenne i en søppelbøtte i verkstedet, og brannen blir raskt for stor til å slokke. Sett det du gjør, i rekkefølge. # Varsle dem som er i rommet | Få alle ut og lukk døra | Ring 110 fra et trygt sted | Møt brannvesenet og fortell hva som er inne # Mennesker først. En lukket dør sinker røyk og flammer.`,
  A: `
12 # Koble faren til tiltaket. # støv fra sliping = avsug | støy fra kappsag = hørselsvern | glatt gulv = tørke opp med en gang | splinter fra meisel = vernebriller | tunge løft = tralle eller løft to sammen #
34 # Koble avfallet til riktig sted. # spillolje = farlig avfall | gammel drill med ledning = elektrisk avfall | rene kobberrør = metall | kapp fra gipsplater = gips for seg | matrester = matavfall #`,
  Y: `
23 # Hjelm gjør [konsekvensen|sannsynligheten|støyen] mindre. Et rekkverk gjør det [mindre|mer|like] sannsynlig at noen faller. # Rekkverket hindrer fallet. Hjelmen demper slaget.
45 # Å bytte ut et farlig stoff heter [substitusjon|dokumentasjon|konsentrasjon]. Hvis det ikke går, prøver du [tekniske tiltak|å håpe på det beste|å jobbe fortere], og til slutt [verneutstyr|en strengere sjef|et skilt]. # Rekkefølgen går fra det som stopper faren, til det som bare demper den.`,
  M: `
23 # Trykk på alt som er **farlig** på denne arbeidsplassen. # Gulvet er kostet. | *Skjøteledningen ligger tvers over gangen. | Slokkeapparatet henger ved døra. | *Dekselet på slipemaskinen er tatt av. | Vinduet er rent. # En ledning over gangen kan man snuble i. Uten deksel kan biter og fingre treffe skiva.
45 # Trykk på det som er **galt** i risikovurderingen. # Fare: kutt av skalpell. | Konsekvens: sår på hånden. | *Sannsynlighet: umulig, for vi er forsiktige. | Tiltak: skjær vekk fra kroppen på et underlag. | Hvis det skjer: press på såret og hent læreren. # Det er aldri umulig å skjære seg. Når du skriver det, hopper du over grunnen til å ha tiltak.`,
  S: [{ g: "123", sp: "Hvor skal avfallet?", k: ["Farlig avfall", "Elektrisk avfall", "Vanlig sortering"], hint: "Har det ledning eller batteri? Kan det forgifte?", t: `
0 # Rester av lakk med løsemiddel # løsemidler er helseskadelige og kan ta fyr
0 # Spillolje fra bilen
0 # Sprayboks med litt igjen # den er under trykk og kan ta fyr
0 # Rester av plantevernmiddel
1 # Ødelagt hårføner
1 # Gammel mobil
1 # Defekt drill
2 # Pappeske # papp
2 # Bananskall # matavfall
2 # Tomt syltetøyglass # glass og metall
2 # Ren plastemballasje # plastemballasje` },
    { g: "2345", sp: "Hva slags tiltak er dette?", k: ["Fjerner faren", "Teknisk sperre", "Rutine", "Verneutstyr"], hint: "Er faren borte, stengt inne, håndtert med vaner, eller bare dempet på kroppen din?", t: `
0 # Bytte til lim uten løsemidler
0 # Kjøpe planker som er ferdig kappet
0 # Slutte å bruke et stoff som gir allergi
1 # Deksel over sagbladet
1 # Avsug ved sveisebordet
1 # Rekkverk på stillaset
2 # Opplæring før noen bruker trucken
2 # Bytte på hvem som gjør det tunge arbeidet
2 # Sjekkliste før løfting
3 # Vernesko
3 # Hørselsvern
3 # Vernebriller` }],
  X: [[1234, 1.2, (r, n) => { const F1 = [["snublefaren i gangen", 4, 2], ["kutt av tapetkniv", 3, 3], ["fall fra gardintrapp", 2, 4], ["klem i porten", 2, 3], ["søl av kaffe", 5, 1], ["støv i lungene over år", 3, 4], ["hånd i roterende maskin", 1, 5], ["brannskade av strykejern", 3, 2], ["løft av for tung kasse", 4, 3]], l = r.trekk(F1, 3), p = l.map(x => x[1] * x[2]), t = F.tabell([["Fare", "Sannsynlighet", "Konsekvens"], ...l.map(x => [stor(x[0]), x[1], x[2]])]), i = p.indexOf(max(...p)); if (n > 2 && p.filter(x => x === p[i]).length === 1) return { type: "valg", sp: "Hvilken fare har høyest risikotall og bør tas først?", fig: t, svar: stor(l[i][0]), feil: l.filter((_, j) => j !== i).map(x => stor(x[0])), hint: "Gang sannsynlighet med konsekvens på hver linje.", losning: l.map((x, j) => ({ t: `${stor(x[0])}: ${x[1]} · ${x[2]} = **${p[j]}**` })) }; return regn1(`Skalaen går fra 1 til 5. Hva er risikotallet for ${l[0][0]}?`, p[0], "", [R`R=S\cdot K`, R`R=${l[0][1]}\cdot ${l[0][2]}=${p[0]}`], { eks: true, fig: t, t: `Gang tallene på linjen: **${p[0]}**.`, feil: [[l[0][1] + l[0][2], "Tallene skal ganges, ikke legges sammen."]] }); }],
    [12, .9, paaBilde("kildesortering", ["mat", "papir", "plast", "glass", "rest", "farlig"])], [23, .5, paaBilde("verneutstyr")]],
  rask: `
Brann # 110 # 112|113|22 59 13 00
Ambulanse # 113 # 110|112|116 117
Politi # 112 # 110|113|116 117
Å bytte ut noe farlig # substitusjon # konsentrasjon|sortering|isolasjon
Spillolje # farlig avfall # restavfall|matavfall|plast
Kommer sist av tiltakene # verneutstyr # avsug|substitusjon|opplæring
Sannsynlighet 4, konsekvens 3 # 12 # 7|1|43`
});

yf({
  id: "kjemikalier", kap: "Jobb trygt og finn svar", navn: "Faresymboler og sikkerhetsdatablad", ikon: "⚠️", om: "Alle programmene. Les etiketten, finn fram i databladet, velg riktig vern og gi førstehjelp.",
  tips: "Hva sier merkingen og databladet? Stol på dem, ikke på lukt og vane.",
  F: Object.fromEntries(["brannfarlig", "etsende", "giftig", "helsefare", "kronisk", "miljofare", "gass", "oksiderende", "eksplosjonsfarlig"].map(k => [k, () => F.fare(k, { b: 120, alt: "Rødt faresymbol" })])),
  forklar: () => [
    { t: "Maling, hårfarge, avfetting, oppvaskmiddel og plantevern er **kjemikalier**. De fleste arbeidsplasser har mange av dem. På etiketten står det faresymboler: røde firkanter på spissen. De er avtalt i FN og brukes i store deler av verden. Trykk på hvert symbol og les hva det betyr.", f: F.bilde("faremerker", { utforsk: true }) },
    { t: "To symboler forveksles ofte. **Utropstegnet** betyr at stoffet kan irritere, eller gi allergi på huden. Mennesket med **stjerne på brystet** betyr alvorlig skade over tid, for eksempel kreft eller astma. Den siste kjenner du ofte ikke mens du arbeider, og derfor er den lett å ta for lett på." },
    { t: "Under symbolene står korte setninger. **H-setninger** forteller hva som er farlig («Gir alvorlige etseskader på hud og øyne»). **P-setninger** forteller hva du skal gjøre («Benytt vernehansker»). H kommer av det engelske *hazard*, fare. P kommer av *precaution*, forholdsregel." },
    { t: "Alt annet står i **sikkerhetsdatabladet**. Det har alltid 16 punkter i samme rekkefølge, så du finner fram fort, også når det haster. Arbeidsgiveren skal samle databladene i et **stoffkartotek** som alle ansatte kan komme til.", f: F.tabell([["Punkt", "Der finner du"], ["2", "farene, symbolene og H-setningene"], ["4", "førstehjelp"], ["5", "hva du slokker med"], ["6", "hva du gjør ved søl"], ["7", "håndtering og lagring"], ["8", "verneutstyr og grenseverdier"], ["13", "hvor avfallet skal"]]) },
    { t: "Velg vern etter **hvordan** stoffet kommer inn i kroppen: gjennom huden, øynene, lungene eller munnen. En støvmaske stopper støv, men **ikke damp og gass**. Da trengs avsug eller en maske med riktig gassfilter. Hansker må tåle akkurat det stoffet du bruker, og det står i punkt 8.", f: F.bilde("verneutstyr", { utforsk: true }) },
    { t: "**Førstehjelp ved sprut:** Begynn med vann med en gang. Øyet skylles lenge, minst 15–20 minutter. Ta ut linser, og fortsett på vei til lege. Huden skylles minst 20 minutter, og tilsølte klær tas av. Ring **Giftinformasjonen 22 59 13 00** for råd, og **113** hvis noen er alvorlig skadet eller har svelget noe etsende.", f: F.flyt(["Skyll med vann med en gang", "Ta av linser og tilsølte klær", "Rop på hjelp og finn databladet", "Ring 22 59 13 00, eller 113 ved alvorlig skade"], { d: 0 }) },
    { t: "Har noen **svelget** noe etsende, skal du aldri få dem til å kaste opp. Da etser det en gang til på vei opp. Bland heller aldri rengjøringsmidler: Et middel med klor og et surt middel kan sammen lage giftig gass. Og tøm aldri et kjemikalie over på en brusflaske." }
  ],
  Q: `
1 # Hva betyr symbolet? # Brannfarlig # Etsende|Oksiderende ~ Det symbolet har en ring under flammen.|Miljøfare # Flammen betyr at stoffet lett tar fyr. Hold det unna gnister og varme. # Hva ser du inne i firkanten? # brannfarlig
1 # Hva betyr symbolet? # Etsende # Akutt giftig|Gass under trykk|Brannfarlig # Stoffet spiser på hud og metall. Det finnes på avløpsåpner og mange sterke vaskemidler. # Hva skjer med hånden på tegningen? # etsende
1 # Hva betyr symbolet? # Akutt giftig # Kronisk helsefare ~ Det symbolet viser et menneske med stjerne på brystet.|Etsende|Eksplosjonsfarlig # Hodeskallen betyr at små mengder kan være livsfarlige. # Dette symbolet har vært brukt som varsel i hundrevis av år. # giftig
1 # Hva betyr symbolet? # Miljøfare # Helsefare|Akutt giftig|Brannfarlig # Stoffet skader dyr og planter, særlig i vann. Det skal aldri i avløpet. # Hvem er det som er skadet på tegningen? # miljofare
12 # Hvor finner du alt om farene ved et kjemikalie? # I sikkerhetsdatabladet # I bruksanvisningen til maskinen | På kvitteringen fra butikken | I arbeidsavtalen din # Databladet følger kjemikaliet og har 16 faste punkter.
12 # Hva betyr symbolet? # Alvorlig helseskade over tid # Kan irritere hud og øyne litt ~ Det er utropstegnet. | Er bare farlig for dem med hjertesykdom | Kan bare brukes av voksne menn # Stjernen på brystet står for skader som kan komme etter lang tid, for eksempel kreft eller astma. # Skaden synes ikke utenpå. # kronisk
2 # Hva forteller en **P-setning**? # Hva du skal gjøre for å være trygg # Hva stoffet koster per liter | Hva som er farlig ved stoffet ~ Det er H-setningen. | Hvem som har produsert stoffet # P står for *precaution*, forholdsregel.
2 # Du får sprut av avløpsåpner i øyet. Hva gjør du **først**? # Skyller med rennende vann # Gnir øyet med håndkle ~ Da kommer stoffet lenger inn. | Finner databladet og leser det ~ Skyll først, så kan en annen finne databladet. | Venter for å se om det gjør vondt # Sekundene teller. Skyll minst 15–20 minutter, og fortsett på vei til lege.
2 # Hvilket punkt i databladet slår du opp for å finne riktige hansker? # Punkt 8 # Punkt 4 ~ Der står førstehjelpen. | Punkt 13 ~ Der står det om avfall. | Punkt 2 ~ Der står farene. # Punkt 8 handler om eksponering og personlig verneutstyr.
2 # Hvor lenge skal du skylle en etseskade på huden? # Minst 20 minutter # Til det slutter å svi, for eksempel ett minutt ~ Stoffet kan fortsatt etse selv om det svir mindre. | Tre ganger med ti sekunders pause | Ikke i det hele tatt, vann gjør det verre # Mye vann over lang tid tynner ut og skyller bort stoffet. Bruk ikke iskaldt vann på store områder.
3 # Du skal lakkere et bord med løsemiddelbasert lakk. Hvorfor er støvmasken **ikke** nok? # Den stopper støv, men slipper gjennom damp # Den gjør at du blir varm og svetter mer | Den stopper damp, men slipper gjennom støv ~ Det er omvendt. | Den er bare laget for sykehus # Damp er små molekyler som går rett gjennom et støvfilter. Du trenger avsug eller maske med gassfilter.
3 # En kollega har fylt grønnsåpe over på en brusflaske uten å merke den. Hvorfor er det farlig? # Noen kan tro at det er noe å drikke # Såpen blir dårligere av å stå i plast | Flasken må pantes når den er tom | Såpen kan ikke brukes til gulvvask lenger # Oppbevar alltid kjemikalier i originalemballasjen, eller i en flaske som er tydelig merket.
3 # Noen har svelget en slurk etsende middel. Hva skal du **ikke** gjøre? # Få personen til å kaste opp # Ringe 113 med en gang | Ta med flasken så legen ser hva det er | Skylle munnen til personen med vann # Oppkast fører det etsende stoffet gjennom halsen én gang til. Ring 113, og følg rådene du får.
3 # Hva betyr symbolet på en flaske som skal stå på lageret? # Får andre stoffer til å brenne kraftigere # Tar fyr av seg selv ved romtemperatur | Er under høyt trykk og kan sprekke ~ Det er gassflasken. | Slokker en brann hvis den blir varm # Flammen over en ring er **oksiderende**. Slike stoffer skal ikke stå sammen med det som kan brenne, for eksempel olje og filler. # Se nøye: Det er en ring under flammen. # oksiderende
34 # Hvorfor skal du aldri blande to rengjøringsmidler, for eksempel ett med klor og ett surt? # De kan lage en giftig gass sammen # De blir mindre skummende og vasker dårligere | De blir dyrere enn å bruke ett om gangen | De nøytraliserer hverandre og blir bare til vann ~ Klor og syre gir klorgass, ikke bare vann. # Klorgass skader lungene. Bruk ett middel om gangen, og skyll mellom.
4 # Etiketten har utropstegn og setningen «Kan utløse en allergisk hudreaksjon». Hva bør frisøren gjøre? # Bruke hansker hver gang, også til små jobber # Bruke hansker bare når huden alt er rød ~ Da er det for sent. En allergi varer som regel livet ut. | Vaske hendene i varmt vann oftere | Venne huden til stoffet, litt etter litt ~ Man venner seg ikke til det, man kan bli allergisk. # Allergi kommer av gjentatt kontakt. Den beste løsningen er et produkt uten stoffet. Den nest beste er hansker hver gang.
4 # Et stoff har symbolene for brannfarlig og miljøfare. Hvilken lagring er best? # I låst, ventilert skap med oppsamling under # Ved siden av ovnen, så det holder seg tørt | Over sluket, så søl renner unna av seg selv ~ Da havner det i vannet. | I kjøleskapet sammen med matpakkene # Ventilasjon fjerner damp som kan ta fyr, og oppsamling hindrer at søl når avløpet.
4 # Hvorfor skal en arbeidsgiver spørre «Finnes det noe mindre farlig?» før et nytt kjemikalie kjøpes? # Å bytte ut stoffet er bedre enn å beskytte seg mot det # Farlige stoffer er alltid dyrere enn de som er ufarlige | Da slipper de ansatte å lese databladet for det de bruker | Loven forbyr alle stoffer som har et faresymbol på seg ~ Merkede stoffer er lov å bruke, men risikoen skal vurderes. # Substitusjon er det første tiltaket. Finnes et tryggere alternativ, skal det vurderes.
5 # To avfettingsmidler virker like godt. A har symbolet for kronisk helsefare. B har utropstegn. Du bruker middelet hver dag. Hva velger du, og hvorfor? # B, for skader over tid veier tungt når bruken er daglig # A, for det tar mange år før noe eventuelt skjer | A, for utropstegnet er det mest alvorlige av de to ~ Det er omvendt. | Det er det samme, for begge har et symbol # Kronisk helsefare gir varig skade. Daglig bruk øker risikoen. B krever også vern, for det kan irritere.
5 # Databladet for et rengjøringsmiddel mangler. Sjefen sier: «Det går fint, vi har brukt det i årevis.» Hva er det beste svaret? # Jeg bruker det ikke før vi har skaffet databladet # Jeg bruker det, siden ingen har klaget så langt | Jeg lukter på det først og bestemmer meg da ~ Lukt sier lite om fare, og noen stoffer luktes ikke. | Jeg bruker dobbelt så mye vann, så blir det trygt # Du har rett på å vite hva du arbeider med. Leverandøren skal gi databladet, og arbeidsgiveren skal ha det klart.
5 # En lærling får hodepine hver gang hen limer gulvbelegg i et lite rom. Hva peker mest på **limet** som årsak? # Hodepinen er borte i ferien og på andre oppdrag # Limet lukter sterkere enn det gamle | Andre lærlinger har også hatt hodepine noen gang | Hodepine er vanlig hos folk som arbeider mye # Når plagene følger arbeidet med limet og forsvinner uten det, er det grunn til å tro at det er sammenhengen. Meld fra, sjekk databladet, og få avsug.`,
  P: `
1 # De samme faresymbolene brukes i mange land. # Hver fabrikk lager sine egne faresymboler.
1 # Sprut i øyet skal skylles med vann med en gang. # Sprut i øyet skal gnis ut med et tørt håndkle.
2 # Sikkerhetsdatabladet har alltid 16 punkter. # Sikkerhetsdatabladet ser helt ulikt ut for hvert stoff.
2 # Giftinformasjonen svarer hele døgnet på 22 59 13 00. # Giftinformasjonen svarer bare i kontortiden på hverdager.
3 # En støvmaske beskytter ikke mot damp fra løsemidler. # En støvmaske beskytter mot alt som kan pustes inn.
3 # Et stoff kan være farlig selv om det ikke lukter. # Et stoff som ikke lukter, er alltid trygt å bruke.
4 # Stoffkartoteket skal være lett å finne for alle som arbeider der. # Stoffkartoteket skal være låst inne hos ledelsen.
4 # Hansker må velges etter hvilket stoff de skal tåle. # Alle hansker tåler alle stoffer like godt.
5 # Skader fra kjemikalier kan komme mange år senere. # Skader fra kjemikalier merkes alltid samme dag.`,
  B: `
1 # sikkerhetsdatablad # dokument med 16 punkter om farer, vern og førstehjelp for et kjemikalie # =
1 # etsende # skader hud, øyne og metall ved kontakt # =
2 # stoffkartotek # samlingen av alle databladene på en arbeidsplass # =
2 # H-setning # setning på etiketten som sier hva som er farlig #
2 # P-setning # setning på etiketten som sier hvordan du skal beskytte deg #
3 # eksponering # at kroppen kommer i kontakt med et stoff # =
3 # grenseverdi # den høyeste mengden av et stoff det er lov å ha i lufta der folk arbeider # =
4 # allergi # at kroppens forsvar reagerer på noe som ellers er ufarlig # =`,
  R: `
23 # Du får etsende middel på underarmen. Sett handlingene i rekkefølge. # Skyll med rennende vann | Ta av klærne som er tilsølt, mens du skyller | Be en annen finne databladet | Ring 22 59 13 00 og spør om råd # Vann først, alltid. Alt annet kan skje mens du skyller.
45 # Et nytt kjemikalie kommer til verkstedet. Sett det dere gjør, i rekkefølge. # Spør om det finnes noe mindre farlig | Skaff sikkerhetsdatabladet | Vurder risikoen og velg vern | Lær opp dem som skal bruke det | Ta det i bruk # Vurderingen må komme før bruken, og databladet må være der for å kunne vurdere.`,
  A: `
23 # Koble spørsmålet til riktig punkt i databladet. # Hva gjør jeg ved sprut i øyet? = punkt 4 | Hva slokker jeg med? = punkt 5 | Hva gjør jeg ved søl på gulvet? = punkt 6 | Hvordan skal det lagres? = punkt 7 | Hvilke hansker trenger jeg? = punkt 8 | Hvor skal resten kastes? = punkt 13 #
45 # Koble veien inn i kroppen til vernet som stopper den. # damp til lungene = avsug eller gassfilter | sprut i øynene = vernebriller | væske på huden = hansker som tåler stoffet | støv til lungene = støvmaske | søl på mat = spis et annet sted enn du arbeider #`,
  Y: `
23 # H-setningen forteller hva som er [farlig|billig|nytt]. P-setningen forteller hva du skal [gjøre|betale|lukte]. # H er fare, P er forholdsregel.
45 # Utropstegnet kan bety at stoffet gir [irritasjon|kreft|eksplosjon]. Stjernen på brystet betyr alvorlig skade [over tid|med en gang|i naturen]. # Begge krever vern, men det siste er det mest alvorlige.`,
  M: `
34 # Trykk på det som er **galt** i denne førstehjelpen. # Hun fikk avfetting i øyet. | Vi skylte med en gang. | *Vi stoppet etter ett minutt, for da sved det mindre. | Vi ringte 22 59 13 00. | Hun tok ut linsene. # Øyet skal skylles minst 15–20 minutter, også når det svir mindre.`,
  S: [{ g: "123", sp: "Kan dette skade med en gang, eller først etter lang tid?", k: ["Skader med en gang", "Skader etter lang tid"], hint: "Kjenner du det mens det skjer?", t: `
0 # Avløpsåpner på huden # etser med en gang
0 # Klorgass i øynene
0 # Sterk syre på hånden
0 # Løsemiddel som tar fyr
1 # Støv fra asbest i lungene # sykdommen kan komme flere tiår senere
1 # Allergi mot et stoff i hårfarge # kommer etter gjentatt kontakt
1 # Steinstøv med kvarts hver dag # gir arr i lungene over år
1 # Stoffer som kan gi kreft` },
    { g: "345", sp: "Hvor i databladet hører opplysningen hjemme?", k: ["Farer (2)", "Førstehjelp (4)", "Lagring (7)", "Vern (8)"], hint: "Hva handler setningen om: faren, hjelpen, hylla eller utstyret?", t: `
0 # Gir alvorlig øyeskade
0 # Meget brannfarlig væske og damp
0 # Kan forårsake allergi på huden
1 # Skyll forsiktig med vann i flere minutter
1 # Få frisk luft og hvil
1 # Framkall ikke brekninger
2 # Oppbevares i tett lukket beholder
2 # Holdes unna oksiderende stoffer
2 # Oppbevares kjølig og godt ventilert
3 # Bruk hansker av nitrilgummi
3 # Bruk tettsittende vernebriller
3 # Sørg for avsug på arbeidsplassen` }],
  X: [[1234, 1.6, (r, n) => { const D = BILDER.faremerker.deler, l = Object.keys(D), k = r.av(l), an = r.trekk(l.filter(x => x !== k), 3), q = r.tall(); if (q < .45 || n > 3) return { type: "trykk", bilde: "faremerker", svar: k, sp: `Trykk på symbolet som passer:\n\n«${D[k][3]}»`, hint: "Tenk på hva tegningen inne i firkanten viser.", losning: `**${stor(D[k][0])}**: ${D[k][3]}` }; return { type: "valg", sp: "Hva kan du si om et stoff med dette symbolet?", fig: F.fare(k, { b: 120, alt: "Rødt faresymbol" }), svar: D[k][3], feil: an.map(x => D[x][3]), hvis: Object.fromEntries(an.map(x => [D[x][3], `Det er symbolet for ${D[x][0]}.`])), losning: `**${stor(D[k][0])}**: ${D[k][3]}` }; }]],
  rask: `
Punkt 4 i databladet # førstehjelp # verneutstyr|avfall|lagring
Punkt 8 i databladet # verneutstyr # førstehjelp|brann|transport
Punkt 13 i databladet # avfall # førstehjelp|verneutstyr|farer
Hodeskalle # akutt giftig # etsende|miljøfare|brannfarlig
Flamme over ring # oksiderende # brannfarlig|etsende|giftig
Dødt tre og fisk # miljøfare # helsefare|etsende|giftig
Sier hva som er farlig # H-setning # P-setning|garanti|innholdsliste`
});

/* ============================== 2. KROPP, HELSE OG MAT (alle programmene) ============================== */
yf({
  id: "helse", kap: "Kropp, helse og mat", navn: "Helse og vaner i arbeidslivet", ikon: "💪", om: "Alle programmene. Søvn, bevegelse, belastning, nikotin og psykisk helse, og det du kan gjøre noe med.",
  tips: "Hva gjør det med kroppen over tid, og hva sier rådene fra helsemyndighetene?",
  F: {
    lunge: () => F.bilde("roykelunger", { navn: true }), hud: () => F.bilde("hud", { lys: "overhud" }),
    rygg: () => F.tabell([["Avstand fra kroppen til kassa", "Belastning på ryggen (kassa på 15 kg)"], ["20 cm", "liten"], ["40 cm", "omtrent dobbelt så stor"], ["60 cm", "omtrent tre ganger så stor"]])
  },
  forklar: () => [
    { t: "Kroppen er det viktigste verktøyet du har i jobben, og du skal bruke den i kanskje femti år. **Helse** er både det du er født med, det du gjør hver dag, og hvordan du har det rundt deg: hjem, venner, penger og arbeidsmiljø. Noe kan du styre selv, og noe må andre legge til rette." },
    { t: "**Søvn:** Mens du sover, blir minner lagret og kroppen reparert. Ungdom på 14–17 år trenger gjerne 8–10 timer. Etter for lite søvn reagerer du saktere og tar dårligere valg. Det merkes når du kjører truck, står ved en sag eller gir medisin." },
    { t: "**Bevegelse:** Barn og unge bør være i aktivitet i snitt 60 minutter om dagen, så man blir andpusten. Voksne bør ha 150–300 minutter i uka med rask gange eller lignende. Fysisk arbeid er ikke alltid nok: Det kan være tungt og ensidig uten at hjertet får trent. Hvordan det kjennes, er viktigere enn hvordan det ser ut.", f: F.tabell([["Hvem", "Råd (Helsedirektoratet)"], ["6–17 år", "i snitt 60 min per dag"], ["Voksne", "150–300 min per uke, moderat"], ["Alle", "styrke, og litt mindre stillesitting"]]) },
    { t: "**Belastning:** Muskler og ledd får vondt når de gjør samme bevegelse om og om igjen, holder noe i ro lenge, eller løfter tungt langt fra kroppen. Muskel- og skjelettplager er blant de vanligste grunnene til at folk blir sykmeldt. Trykk på leddet og se hva som slites.", f: F.bilde("ledd", { utforsk: true }) },
    { t: "Derfor er **ergonomi** en del av faget, ikke noe ekstra. Hold det tunge **tett inntil kroppen**, bruk beina, still inn arbeidshøyden, og bytt mellom oppgaver. Små pauser ofte hjelper mer enn én lang pause til slutt.", f: F.tabell([["Fag", "Lett å overse", "Tiltak"], ["Frisør", "armene høyt lenge", "senk stolen til kunden"], ["Helsearbeider", "å dra pasienten opp i senga", "bruk glidelaken eller heis"], ["Murer", "bøyd rygg", "løft opp steinen på et stativ"]]) },
    { t: "**Nikotin** finnes i sigaretter, snus og mange e-sigaretter. Det er sterkt avhengighetsskapende, og noen blir avhengige fort. Røyking gir størst skade: Tjære legger seg i lungene, og røyken gir kreft, hjertesykdom og KOLS. Snus er ikke uten risiko, særlig for den som er gravid. Trykk på lungene.", f: F.bilde("roykelunger", { utforsk: true }) },
    { t: "**Psykisk helse** hører også til. Litt stress er normalt og gjør deg skjerpet. Varer det i ukevis, sover du dårlig, blir sliten og gjør flere feil. Snakk med noen tidlig: en kollega, lærer, helsesykepleier eller fastlege. **Alarmtelefonen 116 111** er gratis og åpen hele døgnet." },
    { t: "Et helsespørsmål har ofte flere sider. Bør skolen starte senere, så elever får sove? Bør kantina slutte med brus? For å **drøfte** må du se på hva forskningen sier, hva det koster, hvem som bestemmer over kroppen til hvem, og så si hva du mener og hvorfor." }
  ],
  Q: `
1 # Hvor mye søvn trenger de fleste på 14–17 år? # 8–10 timer # 5–6 timer | 12–14 timer | 3–4 timer # Behovet varierer litt, men 8–10 timer er det vanlige rådet i denne alderen.
1 # Hvordan bør du holde en tung kasse når du løfter? # Tett inntil kroppen # Med strake armer foran deg | Høyt over hodet | Så langt ut til siden som mulig # Jo lenger unna kassa er, desto tyngre blir det for ryggen.
1 # Hvilket stoff i snus og sigaretter gjør deg avhengig? # Nikotin # Tjære ~ Tjæra skader lungene, men det er ikke den som gir avhengigheten. | Karbonmonoksid | Koffein ~ Det finnes i kaffe og energidrikk. # Nikotin virker på hjernen og er sterkt avhengighetsskapende.
12 # Hvilket nummer har Alarmtelefonen for barn og unge? # 116 111 # 116 117 ~ Det er legevakten. | 113 ~ Det er ambulansen. | 22 59 13 00 ~ Det er Giftinformasjonen. # Alarmtelefonen er gratis og åpen hele døgnet på telefon. Du kan ringe også når du er usikker på om det er alvorlig nok.
12 # Hva er **ergonomi**? # Å tilpasse arbeidet så kroppen ikke tar skade # Å arbeide raskest mulig med det utstyret man har | Å trene styrke etter jobb for å tåle tyngre løft | Å regne ut hvor mye energi et bygg bruker # Riktig arbeidshøyde, gode hjelpemidler og variasjon er ergonomi.
2 # Hvorfor er det farligere å kjøre truck etter en natt med fire timers søvn? # Du reagerer saktere # Trucken bruker mer strøm når du er trøtt | Synet blir borte når du sover for lite | Musklene blir for sterke til å styre rolig # Lite søvn gjør at du reagerer saktere og følger dårligere med. Du merker det ofte ikke selv.
2 # Bildet viser en frisk lunge og en lunge etter mange års røyking. Hva er det svarte belegget? # Tjære # Blod | Nikotin ~ Nikotin går over i blodet. | Luft # Tjære er en blanding av stoffer fra røyken. Flere av dem kan gi kreft. # Hva i røyken er klissete? # lunge
2 # Hva er mest skånsomt for skuldrene til en frisør som klipper hele dagen? # Senke stolen til kunden # Holde saksa med begge hendene | Klippe alle de lange hårene først | Stå på tå så armene når bedre fram # Når armene kommer under skulderhøyde, slipper musklene å holde dem oppe hele tiden.
2 # Hvilke av disse er vanlige tegn på at stresset har vart for lenge? # Sover dårlig|Gjør flere feil enn før|Er sliten hele tiden # Får bedre hukommelse # Kortvarig stress kan skjerpe deg. Langvarig stress sliter på søvn, hukommelse og humør.
23 # Se på tabellen. Hva bør du gjøre før du løfter kassa? # Gå helt inntil den # Strekke armene så langt du kan | Ta et skritt tilbake for å få fart | Vri ryggen mens du løfter # Tre ganger så lang avstand gir omtrent tre ganger så stor belastning. Kom nær, og løft med beina. # Hva skjer med belastningen når avstanden øker? # rygg
3 # Hvorfor er ikke tungt arbeid alltid god trening? # Det er ofte ensidig, og hjertet får ikke trent nok # Man kan ikke bli sterkere av å bruke musklene på jobb | Trening virker bare når man har på seg treningsklær | Kroppen teller bare bevegelse som skjer etter klokka fire # Like bevegelser hele dagen sliter på de samme stedene. Variert trening bygger opp det jobben ikke bruker.
3 # Du skal flytte en pasient oppover i senga alene. Hva er best? # Bruke glidelaken og be pasienten hjelpe til # Ta tak under armene og dra så raskt du klarer ~ Det kan skade både deg og pasienten. | Be pasienten ligge helt stille mens du løfter | Vente til neste vakt, og ikke si noe om det # Mindre friksjon og hjelp fra pasienten gjør kraften mye mindre. Trengs det, er dere to eller bruker heis.
3 # Hvorfor er røyking i ungdommen ekstra uheldig for avhengigheten? # Hjernen er under utvikling og påvirkes lettere # Ungdom har ikke lunger som er store nok ennå | Nikotin finnes bare i røyk som er laget for unge | Unge kjenner ikke lukten av røyken like godt # Hjernen modnes til langt opp i tjueårene. De fleste som røyker eller snuser som voksne, begynte som unge.
3 # Siden 2026 er det 16-årsgrense for å kjøpe energidrikk i Norge. Hva er det i drikken som er grunnen? # Mye koffein # Mye vann ~ Vann er ikke noe problem. | Fargestoffet | Boblene # Koffein kan gi hjertebank, uro og dårligere søvn, og mindre kropper tåler mindre.
34 # Du jobber ute hele sommeren. Hva beskytter huden best mot kreft over mange år? # Skygge, klær og solkrem når sola er sterk # Å bli brun i solarium før sommeren begynner ~ Solarium gir også UV-stråling som øker risikoen. | Å smøre seg med olje, så sola glir av huden | Å jobbe i kort bukse, så huden venner seg til det # UV-stråling skader arvestoffet i cellene i overhuden. Skygge og klær er det viktigste. # Hva er det i sollyset som gir skade? # hud
4 # Et verksted har mye sykefravær med vonde rygger. Hvilket tiltak virker trolig best? # Skaffe løftebord, og bytte på oppgavene # Henge opp en plakat med «Løft riktig!» | Gi en bonus til dem som aldri er borte ~ Da kommer folk på jobb med skade. | Be alle ta smertestillende før tunge løft ~ Smerten er et varsel. # Når de tyngste løftene blir borte, får alle det bedre, også de som ikke husker plakaten.
4 # Argument **for** at skolen skal starte senere: Ungdom blir trøtte senere på kvelden enn barn. Hva er et saklig argument **mot**? # Noen foreldre og busser må tilpasse arbeidstiden # Ungdom er late og kunne bare lagt seg tidligere ~ Det er ikke saklig, og døgnrytmen forskyves i tenårene. | Det er alltid blitt gjort slik, så det må være riktig | Den som er trøtt, har sikkert ikke lyst til å lære noe # Et saklig motargument peker på en reell ulempe. Så kan du veie den mot fordelene.
4 # En kollega sier: «Snus er helt ufarlig, siden det ikke er røyk.» Hva er det beste svaret? # Den gir ikke røykskader, men nikotinen er ikke ufarlig # Det stemmer, og derfor er den godkjent som medisin mot stress | Snus er farligere enn røyk på alle måter man kan tenke seg ~ Røyking gir størst risiko samlet sett. | Det vet ingen noe om, for det er aldri blitt undersøkt noe sted # Du slipper tjære i lungene, men blir avhengig, og bruk i svangerskapet øker risikoen for fosteret.
45 # Nattevakter får oftere søvnproblemer enn andre. Hvorfor er det vanskelig å sove om dagen? # Lyset stiller kroppens klokke på «dag» # Kroppen har ikke noen klokke, det er bare en vane | Man er alltid mett om dagen, og da kan man ikke sove | Lufta inneholder mindre oksygen midt på dagen # Lys demper søvnhormonet melatonin. Mørke gardiner og faste rutiner hjelper noe.
5 # Hvem har ansvar for at en lærling ikke får vond rygg? # Både arbeidsgiveren og lærlingen # Bare lærlingen, for kroppen er hens egen | Bare arbeidsgiveren, så lærlingen kan løfte som hen vil | Ingen, for vond rygg hører med til yrket # Arbeidsgiveren skal legge til rette og lære opp. Lærlingen skal bruke utstyret og si fra tidlig.
5 # Hva er den største svakheten i utsagnet «Jeg kjenner en på 90 som har røykt hele livet, så det kan ikke være farlig»? # Én person sier ikke noe om risikoen for mange # Personen har sikkert ikke røykt så mye som hun sier | 90 år er ikke så gammelt i våre dager likevel | Røyking er lov, og da må det være ufarlig # Risiko handler om hva som skjer med mange. Noen vinner i lotteriet også, men de fleste gjør det ikke.
5 # Kommunen vil forby brus i alle kantiner på videregående. Hvilken konklusjon er best **drøftet**? # Jeg er for, fordi vann er bedre for tennene, men elevene bør få være med og bestemme # Jeg er imot, fordi brus er godt, og alle som mener noe annet, har ikke skjønt noe | Jeg er for, fordi alle vet at det er riktig, og da trengs det ingen begrunnelse | Det er umulig å mene noe, siden det finnes argumenter på begge sider # En drøfting viser grunnen, tar motargumentet på alvor og ender likevel med et standpunkt.`,
  P: `
1 # Lite søvn gjør at du reagerer saktere. # Lite søvn gjør at du reagerer raskere.
1 # Tunge ting skal holdes nær kroppen. # Tunge ting skal holdes langt fra kroppen.
2 # Nikotin er sterkt avhengighetsskapende. # Nikotin finnes bare i sigaretter.
2 # Voksne bør bevege seg minst 150 minutter i uka. # Voksne trenger ikke å bevege seg hvis de har en jobb.
3 # Ensidig arbeid sliter på de samme musklene og leddene. # Ensidig arbeid er skånsomt fordi kroppen blir vant til det.
3 # Smerte er et varsel om at noe bør endres. # Smerte betyr alltid at du bør trene hardere.
4 # Arbeidsgiveren skal legge til rette så folk ikke blir skadet. # Helse er bare noe hver enkelt har ansvar for selv.
4 # Kortvarig stress kan gjøre deg mer våken. # Alt stress er farlig, også det som varer i to minutter.
5 # Et godt helseråd bygger på undersøkelser av mange mennesker. # Et godt helseråd bygger på det som virket for én person.`,
  B: `
1 # ergonomi # å tilpasse arbeidet så kroppen ikke tar skade # =
1 # nikotin # det avhengighetsskapende stoffet i tobakk # =
2 # belastning # det kroppen må holde ut av tyngde, bevegelser og stillinger # =
2 # avhengighet # at kroppen eller hjernen krever noe for å fungere som vanlig # =
3 # døgnrytme # kroppens indre klokke som styrer når du er våken og trøtt # =
3 # KOLS # sykdom der lungene blir varig trangere, oftest etter røyking # =
4 # levekår # hvordan folk har det med bolig, arbeid, penger og utdanning # =
4 # forebygging # å hindre skade og sykdom før de oppstår # =`,
  R: `
23 # Sett løftet i riktig rekkefølge. # Sjekk vekten og at veien er fri | Gå helt inntil kassa | Bøy knærne og ta godt tak | Løft med beina, med kassa inntil kroppen | Sett ned uten å vri ryggen # Planlegg først. En vridd rygg med tung last er det du vil unngå.
45 # Hvordan kan dårlig søvn føre til en skade på jobb? Sett i rekkefølge. # Du sover for lite flere netter | Du følger dårligere med | Du glemmer å låse dekselet på maskinen | Hånden kommer for nær skiva # Kjeden kan brytes flere steder: med mer søvn, med en kollega som sjekker, eller med et deksel som må være låst for at maskinen skal gå.`,
  A: `
12 # Koble plagen til et tiltak i yrket. # tørre, såre hender = hansker og fuktighetskrem | vond nakke ved dataskjerm = løft skjermen til øyehøyde | vonde knær på gulvet = knebeskyttere | sliten rygg av løft = løftebord | piping i ørene = hørselsvern #
34 # Koble vanen til det den kan føre til over mange år. # røyking = KOLS og lungekreft | mye soling uten vern = hudkreft | daglig støy uten vern = hørselstap | lite bevegelse = større risiko for hjertesykdom | tunge løft med vridd rygg = slitte rygger #`,
  Y: `
12 # Nikotin gjør deg [avhengig|sterkere|mindre trøtt i årevis]. Det er [tjæra|vannet|sukkeret] i røyken som legger seg i lungene. # Avhengigheten kommer av nikotin, mye av lungeskaden av tjære og annet i røyken.
45 # Å drøfte betyr å [veie argumenter mot hverandre|skrive det motsatte av de andre|gjengi én kilde]. Til slutt skal du [konkludere og begrunne|la være å mene noe|telle hvor mange som er enige]. # En drøfting viser flere sider og ender i et begrunnet svar.`,
  M: `
34 # Trykk på de setningene som er **råd**, ikke fakta. # Hjernen utvikler seg til langt opp i tjueårene. | *Legg bort mobilen en time før du skal sove. | Nikotin virker på hjernen. | *Ta en liten pause hver halvtime. # Fakta kan sjekkes. Et råd sier hva du bør gjøre.`,
  S: [{ g: "123", sp: "Hva kan du styre selv, og hva må arbeidsplassen ordne?", k: ["Mest deg selv", "Mest arbeidsplassen"], hint: "Hvem kjøper utstyret og lager planene?", t: `
0 # Når du legger deg
0 # Om du bruker utstyret du har fått
0 # Hva du gjør på fritiden
0 # Om du sier fra når noe gjør vondt
1 # At det finnes løftebord # arbeidsgiveren skal skaffe det
1 # At støyen måles
1 # Hvor mange nattevakter på rad som settes opp
1 # At nye får opplæring` },
    { g: "345", sp: "Er dette et argument om helse, økonomi eller frihet?", k: ["Helse", "Økonomi", "Frihet"], hint: "Handler det om kroppen, om penger, eller om hvem som får bestemme?", t: `
0 # Mindre brus gir færre hull i tennene
0 # Senere skolestart kan gi mer søvn
0 # Færre nattevakter gir bedre søvn
1 # Et løftebord koster 12 000 kroner
1 # Sykefravær gir ekstra lønnsutgifter
1 # Kantina tjener mest på brus
2 # Elever på 17 må få velge drikke selv
2 # Ansatte bestemmer selv om de vil trene
2 # Ingen skal måtte fortelle sjefen om helsa si` }],
  X: [[12, .7, paaBilde("ledd")], [123, .9, r => { const t = r.av([20, 25, 30, 40, 45]), d = r.hel(3, 5), v = t * d; return regn1(`Rådet til voksne er minst 150 minutter bevegelse i uka. En elektriker sykler ${t} minutter til og fra jobb til sammen, ${d} dager i uka. Hvor mange minutter blir det på en uke?`, v, "min", [R`${t}\,\text{min}\cdot ${d}=${v}\,\text{min}`], { eks: true, t: `Gang minuttene per dag med antall dager: **${v} min**. ${v >= 150 ? "Det er nok til å nå minstemålet." : `Det mangler ${150 - v} minutter, som kan komme fra noe annet.`}` }); }],
    [345, .8, r => { const l = r.hel(6, 14), a = r.av([80, 100, 120, 150]), s = l * a; return regn1(`En lærling løfter en sekk på ${l} kg fra gulvet til hylla ${a} ganger på en dag. Hvor mange kilo blir det til sammen?`, s, "kg", [R`${l}\,\text{kg}\cdot ${a}=${tall(s)}\,\text{kg}`], { eks: true, t: `Hver sekk er ikke så tung, men summen blir **${tall(s)} kg**. Derfor er et løftebord verdt pengene.` }); }]],
  rask: `
Avhengighetsskapende stoff i snus # nikotin # tjære|koffein|kalsium
Søvn for 14–17 år # 8–10 timer # 5–6 timer|3–4 timer|13–14 timer
Voksnes bevegelse per uke # minst 150 min # 15 min|45 min|1 000 min
Å tilpasse arbeidet til kroppen # ergonomi # økonomi|økologi|elektronikk
Legevakt # 116 117 # 110|112|113
Best måte å løfte # nær kroppen # strake armer|vridd rygg|langt ut`
});

yf({
  id: "kilder", kap: "Kropp, helse og mat", navn: "Kan du stole på helserådet?", ikon: "🔎", om: "Alle programmene. Reklame, influensere, forskning og tall som lurer deg.",
  tips: "Hvem står bak, hva vil de, og hvordan vet de det?",
  F: {
    ann: () => F.kilde("«Etter bare to uker med kollagenpulveret vårt var leddsmertene mine helt borte! Bruk koden min og få 20 % rabatt.»", { slag: "Innlegg i sosiale medier", tittel: "Aldri mer vonde ledd", hvem: "influenser med 80 000 følgere", tenkt: true }),
    myn: () => F.kilde("«Vi har samlet 24 studier med til sammen 9 000 deltakere. Effekten er liten og usikker. Vi anbefaler ikke tilskudd til friske.»", { slag: "Rapport", tittel: "Tilskudd og leddsmerter", hvem: "et offentlig helseinstitutt, 2025", tenkt: true }),
    risiko: () => F.tabell([["Gruppe", "Syke av 1 000"], ["Spiser ikke produktet", "2"], ["Spiser produktet hver dag", "3"]]),
    trapp: () => F.tabell([["Styrke", "Slag kilde"], ["Svakest", "én persons erfaring"], ["", "undersøkelse som sammenligner grupper"], ["", "forsøk med kontrollgruppe"], ["Sterkest", "mange gode studier samlet"]])
  },
  forklar: () => [
    { t: "Som frisør, trener, barnehageansatt eller butikkmedarbeider kommer du til å få spørsmål om helse. Som ung får du helseråd rett i mobilen, hver dag. Noen er gode. Noen er reklame. Noen er farlige. Fire spørsmål hjelper deg å skille.", f: F.tabell([["Spør", "Fordi"], ["Hvem står bak?", "Har de kunnskap om akkurat dette?"], ["Hva vil de?", "Selge, overtale eller opplyse?"], ["Hvordan vet de det?", "Forskning, eller bare en opplevelse?"], ["Er andre enige?", "Sjekk med en uavhengig kilde."]]) },
    { t: "Se på dette innlegget. Personen kan mene det ærlig, men **tjener penger** når du kjøper. Det heter **interessekonflikt**. Den gjør ikke at alt er galt, men at du må sjekke et annet sted. Reklame skal være merket i Norge.", f: F.kilde("«Etter bare to uker med kollagenpulveret vårt var leddsmertene mine helt borte! Bruk koden min og få 20 % rabatt.»", { slag: "Innlegg i sosiale medier", tittel: "Aldri mer vonde ledd", hvem: "influenser med 80 000 følgere", tenkt: true }) },
    { t: "Hvorfor er ikke én persons erfaring nok? Smerter går ofte over av seg selv. Noen ganger blir vi også bedre bare fordi vi **tror** at noe virker. Det heter **placeboeffekt**. Derfor gir forskere noen deltakere en juksepille som ser helt lik ut, og sammenligner gruppene.", f: F.tabell([["Styrke", "Slag kilde"], ["Svakest", "én persons erfaring"], ["", "undersøkelse som sammenligner grupper"], ["", "forsøk med kontrollgruppe"], ["Sterkest", "mange gode studier samlet"]]) },
    { t: "«De som spiser frokost, får bedre karakterer.» Det kan være sant uten at frokosten er **årsaken**. Kanskje de også sover mer eller har roligere morgener. At to ting henger sammen, heter **korrelasjon**. For å vise årsak må man prøve ut én ting om gangen." },
    { t: "Pass på tall som skremmer. «Dobbelt så stor risiko!» høres mye ut. Men dobbelt av **hva**? Går det fra 1 til 2 av 10 000, er det fortsatt svært sjelden. Spør alltid etter tallene bak.", f: F.steg([R`\text{fra }\frac{1}{10\,000}\text{ til }\frac{2}{10\,000}`, R`\text{økning}=100\,\%`, R`\text{men bare 1 ekstra av }10\,000`]) },
    { t: "Gode steder å begynne: **helsenorge.no** og **fhi.no** for helse, **ung.no** for unge, **mattilsynet.no** for mat, og **arbeidstilsynet.no** for jobben. Et svar fra en KI-tjeneste kan høres sikkert ut og likevel være galt. Be om kilden, og åpne den." },
    { t: "Vær ekstra på vakt når et råd lover raske resultater, sier at «legene ikke vil at du skal vite dette», ber deg slutte med medisin eller vil selge deg noe. Er du usikker på noe med egen kropp, spør helsesykepleier, apotek eller fastlege." }
  ],
  Q: `
1 # En influenser anbefaler et pulver og gir deg rabattkode. Hva heter det når hun tjener på at du tror henne? # Interessekonflikt # Placeboeffekt|Korrelasjon|Kontrollgruppe # Hun kan ha rett, men hun har en grunn til å overdrive. Sjekk et uavhengig sted.
1 # Hvor finner du helseråd fra norske helsemyndigheter? # helsenorge.no # Kommentarfeltet i en app | Nettbutikken som selger produktet | En video med mange visninger # Helsenorge er den offentlige siden om helse. Mange visninger betyr bare at mange har sett noe.
1 # Hva er **placeboeffekten**? # At noen blir bedre fordi de tror at noe virker # At medisinen virker dobbelt så godt om kvelden | At to medisiner ødelegger virkningen for hverandre | At kroppen blir allergisk mot en medisin # Derfor sammenligner forskere med en juksepille.
12 # Hvilken kilde veier tyngst? # Mange studier samlet # Én person som ble bedre | En lege som er med i en reklame ~ Tittelen hjelper ikke når noen betaler for svaret. | Et innlegg med mange hjerter # Når mange gode studier peker samme vei, er sjansen liten for at det er tilfeldig.
12 # Hvem har skrevet teksten, og hva vil de? # En som får betalt for å selge # En forsker som vil opplyse | En lege som behandler ledd | En myndighet som gir råd # Rabattkoden viser at innlegget er reklame. # Se etter noe du kan kjøpe. # ann
2 # Hvilke spørsmål bør du stille til et helseråd? # Hvem står bak?|Hva vil de?|Hvordan vet de det? # Hvor fin er siden? # Fin design er lett å kjøpe. Avsender, hensikt og bevis er det som teller.
2 # Barn som har store sko, leser bedre. Hva er forklaringen? # Eldre barn har både større føtter og mer trening # Store sko gir bedre balanse når man leser | Det må være feil, for sko og lesing kan ikke måles | Flinke lesere får kjøpt dyrere og større sko # Alderen er en felles årsak. Skoene gjør ingen bedre til å lese.
2 # Hva er faresignalet i «Legene vil ikke at du skal vite dette»? # Den vil ha deg til å mistro alle andre kilder # Den er skrevet av en lege som er usikker | Den er for kort til å inneholde noe nyttig | Den handler om noe som er forbudt å fortelle # Når noen ber deg la være å sjekke andre steder, er det nettopp det du bør gjøre.
23 # Hva skiller de to kildene om ledd mest? # Den ene bygger på mange, den andre på én # Den ene er ny, mens den andre er svært gammel | Den ene er skrevet på norsk, og den andre er det ikke | Den ene har bilder, og det gjør den mer pålitelig # Rapporten bygger på 24 studier med 9 000 deltakere. Innlegget bygger på én person som selger produktet. # Hvor mange mennesker bygger rapporten på? # myn
3 # «Forskning viser at sjokolade gjør deg glad», skriver en sjokoladefabrikk. Hva bør du sjekke først? # Hvem som betalte for forskningen # Hvor mye sjokolade du selv har spist i dag | Om fabrikken lager andre ting også | Om du blir glad når du ser sjokolade ~ Din egen følelse sier lite om alle andre. # Betalt forskning kan være god, men pengene skal oppgis, og andre bør ha funnet det samme.
3 # Tabellen viser hvor mange som ble syke. Hvor mange **ekstra** syke per 1 000 blir det blant dem som spiser produktet? # 1 # 3 ~ Det er alle syke i den gruppen. Trekk fra dem som ville blitt syke uansett.|2|50 # 3 − 2 = 1. Avisen kan skrive «50 % høyere risiko», og det er også riktig, men høres mye verre ut. # Sammenlign de to linjene. # risiko
3 # Hvorfor får noen i forsøket en juksepille? # For å se om medisinen virker bedre enn troen på den # For å spare penger når medisinen er dyr å lage | For å straffe dem som ikke følger reglene i forsøket | For å gjøre forsøket kortere, så det blir billigere # Blir begge gruppene like mye bedre, er det ikke medisinen som virker.
3 # En kunde sier: «Jeg så på nettet at man blir frisk av astma med urter, så jeg slutter med medisinen.» Hva bør du som butikkmedarbeider si? # Snakk med lege eller apotek før du endrer noe # Så bra, naturlige ting er alltid best for kroppen ~ Naturlig er ikke det samme som trygt. | Du kan ta halve dosen, så ser du hvordan det går | Det er sikkert lurt, siden det sto på nettet # Astma kan være livstruende. Du skal ikke gi medisinske råd, men du kan sende kunden til noen som kan det.
34 # En KI-tjeneste gir deg et tydelig svar om dosen av et smertestillende middel. Hva gjør du? # Sjekker pakningsvedlegget eller spør apoteket # Stoler på det, for den har lest hele internett | Tar litt mindre enn den sier for sikkerhets skyld | Spør den en gang til og ser om svaret er likt ~ Samme feil kan komme to ganger. # KI lager tekst som høres sannsynlig ut. Den kan ta feil uten å si fra. Dosen må komme fra en sikker kilde.
4 # «7 av 10 hudpleiere anbefaler kremen.» Hva vil du helst vite? # Hvor mange som ble spurt, og hvem som spurte dem # Hva slags farge og lukt kremen har | Hvor mange hudpleiere det finnes i verden | Om de tre siste er dårligere hudpleiere enn de andre # 7 av 10 kan være sju personer på et seminar som produsenten betalte for.
4 # En undersøkelse finner at folk som bor nær parker, er friskere. Hvilken forklaring må forskerne utelukke før de kan si at det er **parken**? # At folk der har bedre råd og levekår # At parken er grønn om sommeren | At noen av dem ikke liker trær | At det finnes parker i andre land også # Boliger nær parker kan være dyrere, og god råd henger sammen med bedre helse. Det er en mulig felles årsak.
4 # To aviser skriver om samme studie. A: «Dobbelt så stor risiko!» B: «Fra 1 til 2 av 10 000.» Hvem har rett? # Begge, men B gir deg det du trenger for å vurdere faren # Bare A, for dobbelt er et tydeligere og mer nøyaktig tall | Bare B, for prosent og «dobbelt» er alltid løgn i aviser | Ingen, siden de to avisene skriver to helt ulike tall # Dobbelt av noe svært lite er fortsatt lite. Den absolutte risikoen viser hvor mye det betyr for deg.
45 # Hva er den beste grunnen til å åpne kilden selv, og ikke bare lese overskriften? # Overskriften sier ofte mer enn studien gjør # Overskriften er alltid løgn, så den skal du hoppe over | Da ser det ut som du har gjort arbeidet grundig | Artikler blir borte fra nettet etter en time # Studien kan være gjort på mus, på åtte personer eller med svært usikkert svar.
5 # En studie av 40 000 ansatte finner at de som drikker litt kaffe, har færre skader enn de som ikke drikker noe. Hva kan du **ikke** si ut fra dette? # At kaffen hindrer skadene # At det er en sammenheng i denne gruppen | At mange personer var med i studien | At noen ansatte ikke drikker kaffe # Studien viser korrelasjon. Kanskje de som ikke drikker kaffe, oftere har nattevakt eller helseproblemer.
5 # Du skal lage en plakat om hørsel til verkstedet. Hvilken kombinasjon av kilder er best? # Arbeidstilsynet, og målinger dere har gjort selv # Et innlegg fra en musiker og en reklame for ørepropper | Bare det du husker fra ungdomsskolen | En KI-tjeneste, for den oppsummerer alt på ett sted # Reglene kommer fra den som har ansvaret, og målingene viser hvordan det er hos dere.
5 # To gode studier gir ulikt svar på om et tilskudd virker. Hva er den beste holdningen? # Vente på flere studier, og si at det er usikkert # Velge den studien du liker svaret i best | Si at forskning ikke er til å stole på uansett | Ta tilskuddet, for det skader sikkert ikke ~ Tilskudd kan også ha bivirkninger. # Uenighet er normalt i forskning. Når mange studier er samlet, blir bildet klarere.`,
  P: `
1 # Reklame skal være merket. # Influensere kan reklamere i skjul så mye de vil.
1 # En kilde kan være ærlig og likevel ta feil. # Når noen er ærlige, er det de sier, alltid riktig.
2 # Mange visninger betyr ikke at noe er sant. # Det som deles mest, er som regel det som er mest riktig.
2 # Naturlige stoffer kan også være skadelige. # Naturlige stoffer er alltid trygge for kroppen.
3 # At to ting henger sammen, betyr ikke at den ene er årsaken. # At to ting henger sammen, beviser at den ene er årsaken.
3 # Et forsøk med kontrollgruppe er sterkere enn én persons erfaring. # Én persons erfaring er sterkere enn et forsøk, for den er ekte.
4 # «Dobbelt så stor risiko» kan bety svært få ekstra syke. # «Dobbelt så stor risiko» betyr at halvparten blir syke.
4 # Den som betaler for en studie, skal oppgis. # Det har ingenting å si hvem som betaler for en studie.
5 # Et svar fra en KI-tjeneste må sjekkes mot en kilde. # Et svar fra en KI-tjeneste er kontrollert av fagfolk.`,
  B: `
1 # interessekonflikt # at den som gir rådet, selv tjener på at du følger det # =
1 # placeboeffekt # at noen blir bedre fordi de tror at behandlingen virker # =|placebo
2 # korrelasjon # at to ting henger sammen og endrer seg i takt # =
2 # årsak # det som gjør at noe annet skjer # =
3 # kontrollgruppe # deltakere som ikke får behandlingen, så man kan sammenligne # =
3 # absolutt risiko # hvor mange av alle som faktisk blir rammet #
4 # relativ risiko # hvor mange ganger større eller mindre risikoen er i en gruppe #
4 # uavhengig kilde # noen som ikke har noe å tjene på svaret #`,
  R: `
23 # Sett kildene fra **svakest** til **sterkest** bevis. # Én person forteller at pulveret hjalp | Et spørreskjema til hundre brukere | Et forsøk med kontrollgruppe | Mange gode forsøk samlet i én oversikt # Jo flere personer og jo bedre sammenligning, jo sikrere svar.
45 # Du ser påstanden «Hvitløk kurerer influensa». Hvordan går du fram? # Finn hvem som har skrevet det | Se om de selger noe | Let etter studien det vises til | Sjekk hva fhi.no eller helsenorge.no sier | Bestem hva du tror, og hvorfor # Først avsender og hensikt, så bevis, så en uavhengig kilde, og til slutt din egen vurdering.`,
  A: `
23 # Koble spørsmålet til den beste kilden. # Er vannet i kommunen trygt? = kommunen og Mattilsynet | Hvor mye støy er lov på jobb? = Arbeidstilsynet | Er vaksinen anbefalt for meg? = Folkehelseinstituttet | Hva er bivirkningene av tablettene mine? = apoteket | Hvem kan jeg snakke med om noe vanskelig? = Alarmtelefonen 116 111 #
45 # Koble lureriet til navnet. # «Alle vet at det virker» = viser til mange i stedet for bevis | «Hun er lege, så kremen er bra» = viser til en person i stedet for bevis | «300 % mer!» uten å si av hva = tall uten noe å sammenligne med | «Det virket på meg» = én erfaring brukt som bevis | «Kjemifritt!» = ord som høres trygt ut, men ikke betyr noe # Alt er laget av kjemiske stoffer, også vann. «Kjemifritt» gir ikke mening.`,
  Y: `
23 # Når to ting følger hverandre, heter det [korrelasjon|kontroll|konsentrasjon]. For å vise [årsak|alder|avstand] trengs et forsøk der bare én ting er ulik. # Sammenheng er et spor, ikke et bevis.
45 # Går risikoen fra 2 til 3 av 1 000, har den økt med [50 %|1 %|300 %]. Det er [én ekstra|femti ekstra|tre ekstra] syk per 1 000. # Begge tallene er riktige. Det siste er lettere å forstå.`,
  M: `
34 # Trykk på **faresignalene** i teksten. # Hudpleiepakken består av tre kremer. | *Resultater på 24 timer, garantert! | Pakken koster 899 kroner. | *Dette vil ikke hudlegene at du skal vite. # Garantier og hemmeligheter er typisk når noen vil selge mer enn de kan bevise.`,
  S: [{ g: "123", sp: "Er dette reklame, forskning eller en personlig erfaring?", k: ["Reklame", "Forskning", "Erfaring"], hint: "Vil noen selge? Er mange undersøkt? Eller er det én som forteller?", t: `
0 # «Kjøp to, betal for én denne uka»
0 # «Årets beste krem, nå i nettbutikken vår»
0 # «Bruk koden min ved betaling»
1 # 600 deltakere, halvparten fikk juksepille
1 # Målinger av støy på 40 byggeplasser
1 # Tolv studier er samlet og sammenlignet
2 # «Jeg sluttet med melk og fikk mindre kviser»
2 # «Moren min har alltid gjort det slik»
2 # «Etter en uke kjente jeg meg bedre»` },
    { g: "345", sp: "Kan dette si noe om årsak, eller bare om sammenheng?", k: ["Årsak", "Bare sammenheng"], hint: "Er det noen som har endret én ting og sammenlignet?", t: `
0 # To like grupper: bare den ene fikk ørepropper
0 # Halvparten trakk lodd om å få ny krem
0 # Samme rom, bare lyset ble endret
1 # De som eier hund, går mer
1 # Folk med store hus lever lenger
1 # Byer med mange leger har flere syke # store byer har mer av begge deler
1 # Salget av is og antall drukninger øker samtidig # varmen er felles årsak` }],
  L: [{ g: "345", tittel: "To tekster om vonde håndledd", tekst: "TEKST A (fra en nettbutikk): Lei av vonde håndledd etter en lang dag i salongen? Magnetarmbåndet vårt trekker ut smerten og gir deg energien tilbake. Over 5 000 fornøyde kunder! Bestill i dag, så får du et ekstra armbånd gratis.\n\nTEKST B (fra en rapport): Vi delte 120 frisører i to grupper. Den ene fikk armbånd med magnet, den andre fikk helt like armbånd uten magnet. Ingen visste hvilket de hadde. Etter åtte uker var smertene like mye mindre i begge gruppene.", Q: `
Hva vil tekst A først og fremst? # Selge armbånd # Forklare hvorfor håndledd blir vonde | Hjelpe frisører gratis | Vise hva forskningen sier # «Bestill i dag» og «gratis» er salgsspråk. Teksten viser ikke til noen undersøkelse.
Hvorfor fikk den ene gruppen armbånd **uten** magnet? # For å se om magneten gjorde noen forskjell # Fordi det ikke var nok magneter til alle | For å lure dem som klaget mest | Fordi magneter er farlige for frisører # Da er magneten den eneste forskjellen mellom gruppene.
Smertene ble mindre i begge gruppene. Hva er den beste forklaringen? # Tid og forventning hjalp, ikke magneten # Magneten virket også på dem som ikke hadde den | Frisørene løy om hvor vondt de hadde | Åtte uker er for kort tid til å måle noe # Smerter går ofte over, og tro på en behandling kan hjelpe. Magneten gjorde ingen forskjell.
Hva er galt med argumentet «Over 5 000 fornøyde kunder»? # Vi vet ikke hvor mange som ikke ble fornøyde # 5 000 er et for lite tall til å bety noe | Kunder har ikke lov til å si hva de mener | Tallet burde vært skrevet med bokstaver # Uten de misfornøyde og uten sammenligning sier tallet lite.` },
    { g: "2345", tittel: "En overskrift og det som står under", tekst: "OVERSKRIFT: «Kaffe gjør deg sterkere!»\n\nLENGER NEDE: Forskerne lot 14 friske menn løfte vekter to ganger. Den ene gangen hadde de drukket kaffe en time før, den andre gangen ikke. Med kaffe klarte de i snitt én løfting til. Forskerne skriver at gruppen var liten, at bare menn var med, og at det trengs flere studier før noen kan gi råd.", Q: `
Hvor mange var med i studien? # 14 # 1|100|140 # Det står «14 friske menn».
Hva fant forskerne egentlig? # Én løfting mer i snitt, i en liten gruppe # At alle blir varig sterkere av kaffe | At kaffe er skadelig for menn som trener | At kvinner ikke bør drikke kaffe før trening # Overskriften lover mye mer enn studien viser.
Hvorfor kan vi ikke si at det gjelder for alle? # Bare 14 menn ble testet # Kaffe finnes i for mange ulike slag | Vektene var sikkert for lette | Forskerne liker ikke kaffe selv # Kvinner, eldre og folk med sykdom var ikke med. Gruppen var også svært liten.` }],
  X: [[345, 1.6, r => { const N = r.av([1000, 10000]), a = r.hel(2, 8), b = a + r.hel(1, 4) * (r.sjanse(.5) ? 1 : 2), hva = r.av(["en hudplage", "en betennelse i senene", "en lungesykdom", "en allergi"]); if (r.sjanse(.5)) return regn1(`Uten tiltak får ${b} av ${tall(N)} ansatte ${hva}. Med tiltak får ${a} av ${tall(N)} det. Hvor mange færre blir syke per ${tall(N)}?`, b - a, "personer", [R`${b}-${a}=${b - a}`], { eks: true, t: `Trekk det ene tallet fra det andre: **${b - a}** færre per ${tall(N)}.` }); const p = (b - a) / a * 100; return regn1(`Risikoen for ${hva} går fra ${a} til ${b} av ${tall(N)}. Hvor mange prosent har den økt?`, p, "%", [R`\text{økning}=${b}-${a}=${b - a}`, R`\frac{${b - a}}{${a}}\cdot 100\,\%=${sg(p)}\,\%`], { feil: [[(b - a) / b * 100, "Del på risikoen du startet med, ikke på den nye."]], hint: "Finn økningen, og del på tallet du startet med." }); }],
    [12, .8, r => { const l = [["«Mist alle plagene på tre dager!»", "Lover raske og store resultater"], ["«9 av 10 anbefaler det!»", "Sier ikke hvem eller hvor mange som er spurt"], ["«Helt kjemifritt!»", "Bruker et ord som ikke betyr noe"], ["«Klikk nå, bare to igjen!»", "Presser deg til å skynde deg"], ["«Naboen ble frisk av det!»", "Bygger på bare én person"]], x = r.av(l); return vO(`Hva er faresignalet i denne reklamen?\n\n${x[0]}`, x[1], r.trekk(l.filter(y => y !== x), 3).map(y => y[1]), `${x[0]} ${x[1].toLowerCase()}. Da bør du sjekke et uavhengig sted før du kjøper.`); }]],
  rask: `
Noen tjener på rådet # interessekonflikt # placebo|korrelasjon|årsak
Bedre fordi man tror det virker # placeboeffekt # bivirkning|allergi|diagnose
To ting endrer seg i takt # korrelasjon # kontrollgruppe|konklusjon|reklame
Fra 1 til 2 av 1 000 # 1 ekstra syk # 100 ekstra syke|2 ekstra syke|50 ekstra syke
Side for unge om helse # ung.no # en nettbutikk|et kommentarfelt|en influenser
Sterkest bevis # mange studier samlet # én erfaring|en annonse|en overskrift`
});

yf({
  id: "naring", kap: "Kropp, helse og mat", navn: "Næringsstoffene og jobben de gjør", ikon: "🍞", om: "Alle programmene. Hva karbohydrater, fett, proteiner, vitaminer og mineraler brukes til i kroppen.",
  tips: "Er det drivstoff, byggestein eller noe som får prosessene til å gå?",
  F: { ferd: () => F.bilde("fordoyelse", { navn: true }), stoff: () => F.bilde("naeringsstoffer", { navn: true }), dekl: () => F.tabell([["Per 100 g", "Brød A", "Brød B"], ["Fiber", "8 g", "3 g"], ["Sukker", "2 g", "6 g"], ["Protein", "11 g", "9 g"], ["Salt", "0,9 g", "1,2 g"]]) },
  forklar: () => [
    { t: "Mat er tre ting på en gang: **drivstoff** til å arbeide og holde varmen, **byggesteiner** til nye celler, og små mengder stoffer som får kroppens prosesser til å gå. Trykk på matvarene og se hva de er gode kilder til.", f: F.bilde("naeringsstoffer", { utforsk: true }) },
    { t: "**Karbohydrater** er stivelse, sukker og fiber. Stivelse i brød, poteter og pasta er lange kjeder av druesukker (glukose). Fordøyelsen klipper dem opp litt etter litt, så du får jevn energi. Sukker går fort over i blodet. Hjernen bruker mest glukose, og musklene bruker det når det er tungt." },
    { t: "**Fiber** er også karbohydrater, men dem klarer ikke enzymene våre å bryte ned. Fiber holder tarmen i gang og er mat for de gode bakteriene der. Det meste finnes i grovt brød, havregryn, bønner, grønnsaker og frukt." },
    { t: "**Proteiner** er kjeder av aminosyrer. Kroppen tar dem fra hverandre og bygger egne: muskler, hud, hår, enzymer og antistoffer. Det finnes tjue aminosyrer, og ni må vi få ferdige i maten. Kjøtt, fisk, egg og melk har alle ni. Det får du også ved å **kombinere** planter, for eksempel bønner og korn." },
    { t: "**Fett** gir mer enn dobbelt så mye energi per gram som karbohydrater og proteiner. Fett bygger også cellemembraner, og vi trenger det for å ta opp vitamin A, D, E og K. Umettet fett fra fisk, nøtter og planteoljer er bedre for hjertet enn mye mettet fett.", f: F.soyler([["Karbohydrat", 17], ["Protein", 17], ["Fett", 37]], { over: true, enhet: "kJ/g" }) },
    { t: "**Vitaminer og mineraler** trenger vi bare litt av, men uten dem går det galt. Tabellen viser noen du vil møte i yrket.", f: F.tabell([["Stoff", "Jobb", "Finnes i"], ["Vitamin C", "sterkt bindevev, hjelper jernopptak", "paprika, appelsin, poteter"], ["Vitamin D", "tar opp kalsium", "fet fisk, tran, sol på huden"], ["Kalsium", "skjelett og tenner", "melk, ost, brokkoli"], ["Jern", "frakter oksygen i blodet", "kjøtt, bønner, grovt brød"], ["Jod", "stoffskiftet", "hvit fisk, melk"]]) },
    { t: "Alt skilles ut fra maten på vei gjennom kroppen. Trykk på organene og følg et brød: Munnen begynner med stivelsen, magesekken med proteinene, og i tynntarmen går næringen over i blodet.", f: F.bilde("fordoyelse", { utforsk: true }) },
    { t: "For noen er helt vanlig mat farlig. Ved **allergi** reagerer immunforsvaret, og en alvorlig reaksjon kan stoppe pusten: ring 113. Ved **cøliaki** skader gluten tarmen. Ved **laktoseintoleranse** mangler enzymet som bryter ned melkesukker. Serveringssteder skal kunne opplyse om 14 bestemte allergener." }
  ],
  Q: `
1 # Hvilket næringsstoff er kroppens byggestein til muskler og hud? # Proteiner # Karbohydrater ~ De er mest drivstoff.|Vann|Vitamin C # Proteiner bygges av aminosyrer, og kroppen setter dem sammen til egne proteiner.
1 # Hva er den viktigste jobben til karbohydrater? # Å gi energi # Å bygge skjelettet ~ Der trengs kalsium og protein.|Å frakte oksygen ~ Det gjør jern i blodet.|Å lage hår og negler # Stivelse og sukker blir til glukose, som cellene bruker som drivstoff.
1 # Hvilke matvarer er gode kilder til fiber? # Grovt brød|Bønner|Eple med skall # Egg|Ost # Fiber finnes bare i planter. Egg og ost har ikke fiber.
12 # Hvilket mineral trenger du til skjelettet og tennene? # Kalsium # Jern ~ Det trengs i blodet.|Jod ~ Det trengs til stoffskiftet.|Koffein ~ Det er ikke et mineral. # Melk, ost og noen grønnsaker har mye kalsium. Vitamin D hjelper kroppen å ta det opp.
12 # Hvor går det meste av næringen over i blodet? # I tynntarmen # I magesekken ~ Der blir maten most og proteinene klippes.|I munnen|I endetarmen # Tynntarmen er flere meter lang og full av folder, så overflaten blir stor. # Hvilket organ er lengst? # ferd
2 # Hvilket næringsstoff gir mest energi per gram? # Fett # Protein|Karbohydrat|Vann ~ Vann gir ikke energi i det hele tatt. # Fett gir 37 kJ per gram. Karbohydrater og proteiner gir 17 kJ per gram.
2 # Hvilket brød er best for tarmen? # A, for det har mest fiber # B, for det har mest sukker|B, for det har mest salt|De er like bra # Brød A har 8 g fiber per 100 g, brød B har 3 g. # Se på linjen for fiber. # dekl
2 # Hva skjer hvis kroppen får for lite jern over lang tid? # Blodet frakter mindre oksygen, og du blir sliten # Skjelettet blir mykt ~ Det skjer ved mangel på vitamin D. | Huden blir gul av at jernet samler seg | Du blir tørst hele tiden, også om natta # Jern er en del av hemoglobin i de røde blodcellene. Mangel gir blodmangel.
2 # Hvorfor er appelsinjuice til havregrøten lurt for den som trenger mer jern? # Vitamin C hjelper kroppen å ta opp jern fra planter # Juicen har mer jern enn noen annen drikke | Syren gjør at jernet går rett ut av kroppen igjen | Juicen gjør at grøten får flere kalorier # Jern fra planter er vanskeligere å ta opp enn jern fra kjøtt. Vitamin C hjelper.
23 # En veganer spør deg i kantina om et måltid med alle aminosyrene. Hva foreslår du? # Bønnegryte med ris # Ris med ketchup ~ Ris alene har lite av én viktig aminosyre. | Salat med olje | Pommes frites og saus # Bønner har mye av det ris har lite av, og omvendt. Sammen dekker de alle ni.
3 # Hvorfor gir grovt brød energi over lengre tid enn saft? # Stivelsen klippes opp litt etter litt # Brødet har mindre karbohydrater enn saft | Saften inneholder ikke energi i det hele tatt | Brødet blir liggende urørt i magesekken til neste dag # Sukkeret i saften er ferdig oppdelt og går rett i blodet. Fiberen i grovt brød bremser i tillegg.
3 # Hvorfor får eldre som sjelden er ute, ofte råd om vitamin D? # Huden lager vitamin D av sollys # Vitamin D ødelegges når man blir eldre enn seksti | De spiser for mye fisk, og må ha noe å veie opp med | Vitamin D erstatter behovet for mat # Uten sol må D-vitaminet komme fra maten eller tilskudd. Uten det tar kroppen opp mindre kalsium, og beina blir skjørere.
3 # En gjest sier at hun har **cøliaki**. Hva må du passe på? # At maten ikke har vært borti hvetemel # At maten ikke inneholder laktose ~ Det gjelder laktoseintoleranse. | At kjøttet er godt stekt på begge sider | At det er lite salt og sukker i maten # Selv små smuler av hvete, rug og bygg kan skade tarmen. Bruk rent utstyr og egen panne.
3 # Hva er forskjellen på allergi mot melk og laktoseintoleranse? # Allergi er immunforsvaret, intoleranse er et enzym som mangler # Allergi gjelder bare barn, og intoleranse gjelder bare voksne | Det er to navn på det samme, og begge er like farlige | Intoleranse er livsfarlig, mens allergi bare gir litt vondt i magen ~ Det er omvendt: allergi kan være livsfarlig. # Den som er allergisk, reagerer på melkeproteinet og kan ikke drikke laktosefri melk.
34 # Hvorfor må vi ha **noe** fett i maten? # Til cellemembraner og for å ta opp noen vitaminer # Bare fordi det smaker godt og gjør maten saftig | For å få nok fiber til tarmen | Fordi fett er det eneste som gir energi # Vitamin A, D, E og K er fettløselige. Uten fett får kroppen dem ikke godt nok inn.
4 # Du serverer lunsj til et lag som støper betong hele dagen. Hvilken lunsj gir jevnest energi? # Grove brødskiver med egg og grønnsaker # Kake og brus | Bare kaffe til alle klokka tolv | Hvit loff med syltetøy ~ Det gir fort energi, men den varer ikke lenge. # Stivelse, fiber og protein sammen gjør at energien slippes ut over flere timer.
4 # Mange på sykehjem får i seg for lite protein. Hva er et godt tiltak når matlysten er liten? # Små, næringsrike måltider flere ganger om dagen # Ett stort måltid om dagen, og ikke noe mellom | Bare grønnsaker, siden det er sunt for alle ~ Eldre med dårlig matlyst trenger mer energi og protein. | Vente til de blir sultne av seg selv # Eldre mister muskler lettere. Egg, ost, fisk og yoghurt gir protein uten at porsjonen blir stor.
4 # Etiketten sier «uten tilsatt sukker», men saften har 10 g sukker per 100 g. Hvordan går det an? # Sukkeret kommer fra frukten selv # Etiketten må være feil, for det er ulovlig | Sukker dannes i flasken mens den står på hylla | 10 g er så lite at det regnes som null # «Uten tilsatt» betyr bare at ingen har puttet i mer. Naturlig fruktsukker telles i næringsinnholdet.
45 # Hvorfor er det lurt å spise **variert** i stedet for å lete etter én perfekt matvare? # Ingen matvare har alt i riktige mengder # Kroppen går lei av den samme maten og slutter å virke | Variert mat har alltid færre kalorier enn ensidig mat | Fordi hver matvare bare har ett eneste næringsstoff # Fisk har jod og D-vitamin, men ikke fiber. Grovt brød har fiber, men ikke vitamin D. Til sammen dekker de mer.
5 # En reklame sier at proteinpulver er nødvendig for dem som arbeider tungt. Hva er den beste vurderingen? # Vanlig mat med litt mer protein er nok for de fleste # Det er riktig, for kroppen kan ikke lage muskler av vanlig mat | Pulver er farlig og er forbudt å selge til folk med fysisk jobb | Protein har ingenting med muskler å gjøre, så det er helt bortkastet # Fisk, egg, melk, bønner og kjøtt har det du trenger. Den som selger pulveret, har noe å tjene på å si noe annet.
5 # Etter en fiskegryte får en gjest hovne lepper og puster tungt. Hva er riktig? # Ringe 113 med en gang # Gi et stort glass melk og vente litt ~ Det hjelper ikke mot allergi, og tiden er kritisk. | La gjesten hvile alene på et stille rom | Be gjesten spise litt brød for å roe magen # Det kan være en alvorlig allergisk reaksjon som stenger luftveiene. Spør om gjesten har adrenalinpenn, og bli hos hen.
5 # En kokk bytter ut halvparten av kjøttdeigen i tacoen med bønner. Hva skjer med næringsinnholdet? # Mer fiber og mindre mettet fett, fortsatt mye protein # Mindre fiber, men mer mettet fett | Alt proteinet blir borte | Ingenting, for bønner og kjøtt er likt # Bønner har både protein og mye fiber, og nesten ikke mettet fett. Jernet er litt vanskeligere å ta opp, så paprika til er lurt.`,
  P: `
1 # Proteiner er byggesteiner til muskler og hud. # Proteiner er bare drivstoff og brukes ikke til å bygge noe.
1 # Fiber holder tarmen i gang. # Fiber er et fettstoff som finnes i kjøtt.
2 # Fett gir mer energi per gram enn karbohydrater. # Karbohydrater gir mer energi per gram enn fett.
2 # Kroppen trenger vitaminer i små mengder. # Kroppen trenger flere hundre gram vitaminer hver dag.
3 # Vitamin D hjelper kroppen å ta opp kalsium. # Vitamin D er et mineral som bygger tennene.
3 # Planter kan dekke behovet for protein når de kombineres. # Det finnes ikke protein i planter.
4 # Allergi mot melk er en reaksjon på melkeproteinet. # Den som er allergisk mot melk, tåler laktosefri melk.
4 # Jern trengs for at blodet skal frakte oksygen. # Jern trengs først og fremst for å bygge negler.
5 # Den som får pusteproblemer etter å ha spist, trenger 113. # Den som får pusteproblemer etter å ha spist, bør sove litt.`,
  B: `
1 # protein # byggestein til muskler, hud og enzymer # =|proteiner
1 # stivelse # lange kjeder av glukose i korn og poteter # =
2 # fiber # karbohydrater som enzymene våre ikke klarer å bryte ned # =
2 # aminosyre # de små delene proteiner er bygd av # =|aminosyrer
2 # vitamin # stoff kroppen trenger litt av, men ikke lager nok av selv # =|vitaminer
3 # enzym # protein som får en kjemisk reaksjon i kroppen til å gå fortere # =|enzymer
3 # umettet fett # fett fra fisk, nøtter og planteoljer #
4 # cøliaki # sykdom der gluten skader tynntarmen # =`,
  R: `
12 # Følg maten gjennom kroppen. # munnen | spiserøret | magesekken | tynntarmen | tykktarmen # Næringen tas opp i tynntarmen, og vann i tykktarmen.
345 # Hva skjer med stivelsen i en brødskive? Sett i rekkefølge. # Enzymer i spyttet begynner å klippe kjedene | Enzymer i tynntarmen gjør ferdig jobben | Glukose går over i blodet | Cellene bruker glukosen til energi # Stivelse må klippes til glukose før den kan komme gjennom tarmveggen.`,
  A: `
12 # Koble næringsstoffet til jobben. # protein = bygger muskler | karbohydrat = gir energi | kalsium = styrker skjelettet | jern = frakter oksygen i blodet | fiber = holder tarmen i gang #
345 # Koble næringsstoffet til en god kilde. # jod = hvit fisk og melk | vitamin D = laks og tran | vitamin C = paprika | fiber = havregryn og bønner | umettet fett = rapsolje og nøtter #`,
  Y: `
23 # Stivelse er lange kjeder av [glukose|aminosyrer|fett]. Proteiner er kjeder av [aminosyrer|glukose|vitaminer]. # Fordøyelsen klipper kjedene i biter som er små nok til å gå over i blodet.
45 # Vitamin A, D, E og K løses i [fett|vann|salt]. Uten litt av dette i maten tar kroppen opp [mindre|mer|like mye] av dem. # Derfor er litt olje på gulrøttene lurt.`,
  M: `
34 # Trykk på det kokken gjør **feil** for gjesten med nøtteallergi. # Hun spør gjesten hva hen ikke tåler. | *Hun tar bort nøttene som ligger på toppen av salaten. | Hun leser innholdslista på pestoen. | *Hun bruker den samme skjea som i nøttesausen. # Spor av nøtter er nok til en alvorlig reaksjon. Lag en ny porsjon med rent utstyr.`,
  S: [{ g: "123", sp: "Hva er maten **mest** kjent som kilde til?", k: ["Protein", "Karbohydrater", "Fett"], hint: "Tenk på hva maten er laget av: korn, dyr eller olje.", t: `
0 # Torsk
0 # Kyllingfilet
0 # Mager kesam
1 # Kokt ris
1 # Poteter
1 # Havregryn
1 # Pasta
2 # Rapsolje
2 # Smør
2 # Majones` },
    { g: "2345", sp: "Hva slags plage er dette?", k: ["Allergi", "Intoleranse", "Mangel"], hint: "Er det immunforsvaret, et enzym, eller for lite av noe?", t: `
0 # Hovne lepper av én peanøtt # immunforsvaret reagerer
0 # Elveblest etter reker
0 # Pustevansker etter litt melkeprotein
1 # Luft i magen av melkesukker # enzymet laktase mangler
1 # Diaré etter vanlig melk, men ikke av laktosefri
2 # Sliten fordi blodet har for lite jern
2 # Skjøre bein etter mange år med lite vitamin D
2 # Blødende tannkjøtt av å få nesten ikke vitamin C` }],
  X: [[123, .9, paaBilde("naeringsstoffer", null, { sp: "Hvilket næringsstoff er dette maten viser?" })], [123, .7, paaBilde("fordoyelse", ["munn", "spiseror", "magesekk", "tynntarm", "tykktarm", "lever"])],
    [2345, 1.7, (r, n) => { const [m, p, hva] = r.av([["kokte linser", 9, "protein"], ["kyllingfilet", 23, "protein"], ["egg", 12, "protein"], ["kokte bønner", 8, "protein"], ["torskefilet", 18, "protein"], ["havregryn", 11, "fiber"], ["grovt brød", 8, "fiber"], ["erter", 5, "fiber"]]), g = r.av([50, 150, 200, 250, 300]), x = p * g / 100; if (n > 3 && r.sjanse(.55)) { const N = r.av([12, 20, 25, 40, 60]); return regn1(`Du lager lunsj til ${N} personer. Hver skal ha ${g} g ${m}. Hvor mange kilo ${m} trenger du?`, N * g / 1000, "kg", [R`${N}\cdot ${g}\,\text{g}=${tall(N * g)}\,\text{g}`, R`${tall(N * g)}\,\text{g}=${tall(N * g / 1000)}\,\text{kg}`], { eks: true, feil: [[N * g, "Det er gram. Del på 1000 for å få kilo."]] }); } return regn1(`I 100 g ${m} er det ${p} g ${hva}. Hvor mange gram ${hva} er det i en porsjon på ${g} g?`, x, "g", [R`\frac{${p}\,\text{g}}{100\,\text{g}}\cdot ${g}\,\text{g}=${tall(x)}\,\text{g}`], { eks: true, hint: "Finn hvor mye det er i 1 g, og gang med porsjonen.", feil: [[p, "Det er mengden i 100 g. Porsjonen er en annen størrelse."]] }); }],
    [45, .8, r => { const s = r.av([.8, 1.1, 1.4, 1.8, 2.2]), g = r.av([250, 300, 350, 400]), x = s * g / 100; return regn1(`En ferdigrett har ${tall(s)} g salt per 100 g. Verdens helseorganisasjon anbefaler voksne under 5 g salt per dag. Hvor mye salt er det i en porsjon på ${g} g?`, x, "g", [R`\frac{${tall(s)}\,\text{g}}{100\,\text{g}}\cdot ${g}\,\text{g}=${tall(x)}\,\text{g}`], { eks: true, t: `Porsjonen har **${tall(x)} g** salt. ${x > 5 ? "Det er mer enn rådet for hele dagen." : "Rådet gjelder all maten den dagen, også brød, ost og saus."}` }); }]],
  rask: `
Byggesteiner i proteiner # aminosyrer # glukose|fettsyrer|vitaminer
Stivelse er kjeder av # glukose # aminosyrer|kalsium|fett
Mest energi per gram # fett # protein|stivelse|fiber
Trengs i blodet for oksygen # jern # kalsium|jod|fiber
Trengs til skjelettet # kalsium # jern|jod|koffein
Laget i huden av sol # vitamin D # vitamin C|jern|jod
Næringen tas opp her # tynntarmen # munnen|magesekken|endetarmen`
});

yf({
  id: "kosthold", kap: "Kropp, helse og mat", navn: "Variert mat for folk og klode", ikon: "🥕", om: "Alle programmene. Kostråd, matsvinn og klima: velg mat som er bra for både kroppen og naturen.",
  tips: "Tenk på begge deler: Hva gjør det med kroppen, og hva koster det naturen?",
  F: {
    klima: () => F.soyler([["Storfe", 99], ["Lam", 40], ["Ost", 24], ["Svin", 12], ["Kylling", 10], ["Erter", 1]], { over: true }),
    svinn: () => F.tabell([["Kantine", "Servert", "Kastet"], ["Mandag", "40 kg", "4 kg"], ["Tirsdag", "50 kg", "10 kg"], ["Onsdag", "30 kg", "3 kg"]]),
    tall: () => F.bilde("tallerken", { spor: "gront" })
  },
  forklar: () => [
    { t: "Et kosthold skal gi kroppen det den trenger, smake godt og passe til livet ditt. Rådene fra Helsedirektoratet handler om **helheten**, ikke om enkeltmåltider. Trykk på tallerkenen: omtrent en tredel av hver er en grei huskeregel.", f: F.bilde("tallerken", { utforsk: true }) },
    { t: "Hovedlinjene er enkle: mye grønnsaker, frukt og bær, grove kornprodukter hver dag, fisk til middag to eller tre ganger i uka, og lite av bearbeidet kjøtt, salt og sukker. Vann er den beste tørstedrikken.", f: F.tabell([["Mat", "Råd (Helsedirektoratet)"], ["Frukt, bær, grønt", "5–8 porsjoner per dag"], ["Fisk", "300–450 g per uke"], ["Rødt kjøtt", "høyst 350 g per uke"], ["Grove kornvarer", "hver dag"]]) },
    { t: "**Hvorfor variert?** Ingen matvare har alt. Fisk gir jod og vitamin D, grønnsaker gir vitamin C og fiber, og bønner gir protein og jern. Spiser du mye forskjellig, trenger du ikke regne på det. Det er heller ikke farlig med en kake. Det er vanene over tid som betyr noe." },
    { t: "Mat påvirker også naturen: Den trenger areal, vann og energi. Tallene viser omtrent hvor mye klimagass som slippes ut for hver kilo mat, som gjennomsnitt i **hele verden** (Poore og Nemecek, 2018). Drøvtyggere som storfe og sau slipper ut **metan** når de fordøyer gress.", f: F.soyler([["Storfe", 99], ["Lam", 40], ["Ost", 24], ["Svin", 12], ["Kylling", 10], ["Erter", 1]], { over: true, enhet: "kg CO₂-ekv." }) },
    { t: "Men ett tall forteller ikke alt. Utslippet varierer mye fra gård til gård, og norsk storfekjøtt ligger som regel lavere enn verdenssnittet. Beitedyr kan lage mat av gress fra steder der det er for bratt eller kaldt til å dyrke korn, og beiting holder landskapet åpent. På den andre siden spiser mange dyr også kraftfôr som kunne gitt mat direkte." },
    { t: "**Matsvinn** er mat vi kunne ha spist, men kaster. I 2024 ble det kartlagt omtrent 407 000 tonn i Norge, eller 73 kg per person (Matvett). Målet er å halvere svinnet innen 2030. Da er både arbeid, areal og energi brukt til ingen nytte. I et storkjøkken er svinnet i tillegg rene penger i søpla.", f: F.flyt(["Planlegg: hvor mange kommer?", "Lagre riktig: eldst først", "Server litt om gangen, fyll på", "Bruk restene trygt neste dag"], { d: 0 }) },
    { t: "«Best før» betyr at varen er best før datoen, men ofte er bra lenge etter: Se, lukt og smak. «**Siste forbruksdag**» er noe annet. Den står på varer som kan bli farlige, som kjøttdeig og fersk kylling. Etter den datoen skal maten ikke spises." },
    { t: "Folk spiser ulikt på grunn av kultur, tro, helse, smak og økonomi. På et sykehjem, i en barnehage eller en kantine skal alle kunne få noe de kan spise. Derfor må du kunne tilpasse, og fortelle hva som er i maten, uten å dømme noen for det de velger." }
  ],
  Q: `
1 # Hvilken drikk er best når du er tørst på jobb? # Vann # Juice ~ Den har mye sukker, også når det er fra frukt.|Brus|Energidrikk # Vann dekker behovet uten sukker og koffein.
1 # Hvor ofte råder Helsedirektoratet deg til å spise fisk til middag? # To til tre ganger i uka # Hver dag hele året|En gang i måneden|Bare i ferier # Fisk gir blant annet protein, jod, vitamin D og sunt fett.
1 # Hva er **matsvinn**? # Mat vi kunne ha spist, men kaster # Alt matavfall, også kaffegrut og bein ~ Skall, bein og grut er ikke spiselig. | Mat som er blitt dyrere i butikken | Mat uten næring # Skall og bein er matavfall, men ikke matsvinn. Middagsrester i søpla er matsvinn.
12 # Hva heter den delen av tallerkenen som er skjult? # Grønnsaker # Poteter eller pasta|Fisk, bønner eller kjøtt|Saus og brød # Minst en tredel av tallerkenen bør være grønnsaker. # Hvilken farge har maten der? # tall
12 # Melka gikk ut på «best før» i går. Hva gjør du hjemme? # Ser, lukter og smaker før du bestemmer deg # Kaster den uten å åpne, for den er farlig nå | Drikker den fort uten å kjenne etter | Fryser den, så blir den som ny # «Best før» handler om kvalitet. Er det **siste forbruksdag**, skal varen ikke brukes etterpå.
2 # Hva betyr «siste forbruksdag»? # Maten kan bli farlig etterpå # Maten smaker litt mindre etterpå ~ Det er best før. | Butikken må selge den til halv pris den dagen | Maten må varmes opp før den datoen # Den brukes på lett bedervelige varer, som kjøttdeig og fersk kylling. Farlige bakterier lukter ikke alltid.
2 # Hvor stor del av maten kastet kantina på tirsdag? # 20 % # 10 % ~ Det gjelder mandag og onsdag.|50 %|2 % # 10 kg av 50 kg er 10/50 = 20 %. # Del det som ble kastet, på det som ble servert. # svinn
2 # Hva kan du servere i stedet for storfebiff hvis du vil ha lavere klimagassutslipp, men fortsatt mye protein? # Bønnegryte|Kylling|Fisk # Vannmelon # Bønner, kylling og fisk har mye protein og som regel mye lavere utslipp per kilo enn storfekjøtt.
2 # Hvilken gass slipper kyr ut når de fordøyer gress? # Metan # Oksygen|Helium|Nitrogen # Mikrober i vomma lager metan. Den er en sterk klimagass, men brytes ned i løpet av noen tiår.
23 # Hva viser diagrammet over klimagasser per kilo mat? # Erter har mye lavere utslipp enn storfekjøtt # Kylling har høyere utslipp enn svin | Ost har lavere utslipp enn kylling ~ Ost har 24 og kylling 10. | Alle animalske matvarer har like store utslipp # Erter har omtrent 1 og storfe omtrent 99 kg CO₂-ekvivalenter per kilo, i verdenssnitt. # Finn den høyeste og den laveste søylen. # klima
3 # Hvorfor kan et kosthold som er bra for helsa, også være bra for klimaet? # Mer planter og mindre rødt kjøtt gir begge deler # Sunn mat fraktes alltid kortere enn usunn mat | Sunn mat veier mindre og lager mindre søppel | Grønnsaker trenger ikke areal eller vann # Mye grønt, korn og bønner gir fiber og lavere utslipp. Men det finnes unntak, som fisk som er fraktet med fly.
3 # Et kjøkken setter fram små fat og fyller på når de er tomme. Hvorfor blir svinnet mindre? # Mat som har stått framme, må ofte kastes # Gjestene spiser mer når fatene er små | Små fat gjør at maten blir mer næringsrik | Maten holder seg lenger når den er på små fat # Det som er igjen i kjøla, kan brukes neste dag. Det som har stått lenge på buffeten, kan ikke det.
3 # Hvorfor sier noen at norsk beitekjøtt har fordeler som ikke synes i klimatallet? # Dyr kan lage mat av gress der korn ikke kan dyrkes # Norske kyr slipper ikke ut metan i det hele tatt ~ Alle drøvtyggere gjør det. | Kjøtt fra beite har ikke fett eller salt i seg | Beitedyr trenger ikke areal # Store deler av Norge egner seg til gras, men ikke til matkorn. Samtidig bruker mange dyr også kraftfôr.
3 # Du planlegger lunsj i en barnehage der noen ikke spiser svin og noen er vegetarianere. Hva er den enkleste gode løsningen? # Én rett alle kan spise, for eksempel linsegryte # Egen mat til hvert barn hver dag i året | Skinke til alle, og så kan noen la være å spise | Hoppe over lunsj de dagene det er vanskelig # Når utgangspunktet er plantebasert, passer det for mange, og alle spiser det samme.
34 # En restaurant kaster 12 kg mat hver dag. Hvilket tiltak bør prøves **først**? # Veie og skrive ned hva som kastes # Bytte ut hele menyen med en gang | Slutte å servere frokost | Kjøpe større søppeldunker # Når du vet om det er pasta, brød eller saus som kastes, kan du gjøre noe med riktig ting.
4 # Hva er et motargument mot «vi bør bare spise lokal mat av hensyn til klimaet»? # Frakt er ofte en liten del av utslippet # Lokal mat inneholder ikke vitaminer | Mat blir bedre jo lenger den er fraktet | Lokal mat er ikke lov å selge i butikk # Hvordan maten er produsert, betyr som regel mer enn hvor langt den har reist med båt eller bil. Flyfrakt er unntaket.
4 # En skolekantine vil ha mer fisk på menyen. Hvilke argumenter handler om **helse**? # Fisk har jod og vitamin D|Fisk har sunt, umettet fett # Fisken kommer fra nabokommunen|Fisk har ofte lavere utslipp enn storfe # Det tredje handler om lokalt næringsliv og det fjerde om klima. En god drøfting skiller dem.
4 # Hvorfor er det ofte riktig å bruke mer energi på god kjøling av mat? # Mat som går til spille, har brukt mye mer energi # Kjøleskap bruker ikke strøm når de er fulle | Kald mat gir kroppen mer energi enn varm mat | Kjøling fjerner alle bakteriene i maten ~ Kulde bremser bakterier, men dreper dem ikke. # Hele kjeden fra åker til kjøkken er bortkastet når maten kastes. Da lønner kjølingen seg.
5 # «Å spise mindre kjøtt er det eneste rette for alle.» Hvorfor er dette en svak konklusjon? # Den ser ikke på helse, økonomi og hvor folk bor # Den er skrevet uten tall, og da er den alltid feil | Kjøtt har ingen virkning på klimaet, så den bommer | Alle er jo enige, så det trengs ingen konklusjon # Mange kan spise mindre kjøtt uten problemer. Men en eldre med dårlig matlyst eller en familie i et beiteområde har andre hensyn.
5 # En kantine bytter ut halvparten av storfekjøttet med bønner. Per kilo er utslippet omtrent 99 kg for storfe og 1 kg for tørre bønner. Hva skjer med utslippet per kilo blanding? # Det blir omtrent halvert # Det blir borte|Det øker litt|Det blir en tidel # Halvparten storfe gir 0,5 · 99 ≈ 50, og bønnene legger til 0,5. Det er omtrent halvparten av før.
5 # En butikk selger grønnsaker med feil form til lavere pris. Hvem har nytte av det? # Bonden, butikken, kunden og miljøet # Bare kunden som får billige varer | Ingen, for slike varer har mindre næring ~ Formen har ikke noe å si for næringen. | Bare miljøet, mens butikken taper på det # Bonden får solgt mer av avlingen, butikken får kunder, kunden sparer, og mindre mat går til spille.`,
  P: `
1 # Skjeve grønnsaker har like mye næring som rette. # Skjeve grønnsaker har mye mindre næring enn rette.
1 # Vann er den beste tørstedrikken. # Juice er bedre enn vann når du er tørst.
2 # «Best før» handler om kvalitet. # «Best før» betyr at maten er farlig dagen etter.
2 # Drøvtyggere slipper ut metan. # Bare biler og fly slipper ut klimagasser.
3 # Frakt er ofte en liten del av utslippet fra mat. # Frakt er alltid den største delen av utslippet fra mat.
3 # Utslippet fra samme slags mat varierer mye fra gård til gård. # Alt storfekjøtt i verden har nøyaktig det samme utslippet.
4 # Mindre matsvinn sparer både penger og areal. # Matsvinn er bare et problem for den som må bære søpla.
4 # Beiting kan holde landskapet åpent for mange arter. # Beiting har ingen virkning på naturen rundt.
5 # Gode kostråd ser på hele kostholdet over tid. # Ett måltid avgjør om kostholdet ditt er sunt.`,
  B: `
1 # matsvinn # mat som kunne vært spist, men blir kastet # =
1 # kostråd # anbefalinger om hva folk bør spise mer og mindre av # =
2 # metan # klimagass fra drøvtyggere, myrer og søppelfyllinger # =
2 # siste forbruksdag # datoen da en lett bedervelig vare ikke lenger skal spises #
3 # kraftfôr # dyremat laget av blant annet korn og soya # =
3 # drøvtygger # dyr som fordøyer gress i flere mager, som ku og sau # =|drøvtyggere
4 # klimaavtrykk # hvor mye klimagass noe fører til fra start til slutt # =
4 # selvforsyning # at et land dyrker og fanger maten det trenger selv # =`,
  R: `
12 # Sett planen for å bruke rester trygt i rekkefølge. # Kjøl ned maten raskt etter servering | Merk boksen med dato | Bruk det som er eldst, først | Varm opp til det er rykende varmt # Rask kjøling stopper bakteriene, og datoen gjør at du vet hva som må brukes først.
345 # Sett matvarene etter utslipp per kilo, fra **lavest** til **høyest** (verdenssnitt). # erter | kylling | ost | storfekjøtt # Erter ca. 1, kylling ca. 10, ost ca. 24 og storfe ca. 99 kg CO₂-ekvivalenter per kilo.`,
  A: `
23 # Koble gjesten til en middag som passer. # er allergisk mot fisk = linsegryte med ris | spiser ikke svin = kyllinggryte | har cøliaki = stekt torsk med poteter | er veganer og tåler ikke belgfrukter = grønnsakpasta uten ost #
45 # Koble tiltaket til den viktigste virkningen. # mer grønt på tallerkenen = mer fiber og vitaminer | riktig antall porsjoner = mindre matsvinn | mer hvit fisk = mer jod | mindre salt i sausen = bedre for blodtrykket | mindre storfekjøtt = lavere klimagassutslipp #`,
  Y: `
23 # Mat merket med [siste forbruksdag|best før|tilbud] skal ikke spises etter datoen. Mat merket med [best før|siste forbruksdag|frysevare] kan du se, lukte og smake på. # Farlige bakterier kan verken ses eller luktes. Derfor er skillet viktig.
45 # Å spise mer planter gir ofte [lavere|høyere|samme] utslipp og [mer|mindre|ikke noe] fiber. For noen eldre er det likevel viktigere å få nok [protein|vann i maten|variasjon i fargen]. # Samme råd passer ikke for alle i alle situasjoner.`,
  M: `
45 # Trykk på argumentene som handler om **miljø**. # Bønner er billigere enn kjøtt. | *Drøvtyggere slipper ut metan. | Fiber er bra for tarmen. | *Kastet mat har brukt opp areal til ingen nytte. | Mange liker bedre taco med kjøtt. # Pris, helse og smak er også argumenter, men de handler om noe annet.`,
  S: [{ g: "123", sp: "Er dette matsvinn, eller avfall som ikke kan spises?", k: ["Matsvinn", "Ikke spiselig avfall"], hint: "Kunne noen ha spist det?", t: `
0 # Middagsrester
0 # Brødskorper som ble tørre
0 # Melk som ble glemt på benken
0 # Myke gulrøtter som kunne blitt suppe
1 # Kaffegrut
1 # Eggeskall
1 # Fiskebein
1 # Skallet på en avokado` },
    { g: "345", sp: "Handler argumentet om helse, miljø eller økonomi?", k: ["Helse", "Miljø", "Økonomi"], hint: "Handler det om kroppen, naturen eller pengene?", t: `
0 # Grove kornvarer gir fiber
0 # Hvit fisk gir jod
0 # Mye salt kan gi høyt blodtrykk
1 # Drøvtyggere slipper ut metan
1 # Beiting holder landskapet åpent
1 # Dyrking av fôr trenger areal
2 # Tørre bønner koster mindre enn biff
2 # Mindre svinn gir større overskudd
2 # Store innkjøp gir lavere kilopris` }],
  X: [[2345, 2, (r, n) => { if (n > 3 && r.sjanse(.5)) { const k = r.av([6, 8, 12, 15]), p = r.av([60, 70, 80, 90]), d = r.av([200, 220, 250]); return regn1(`Et kjøkken kaster ${k} kg mat hver dag. Råvarene koster i snitt ${p} kr per kilo, og kjøkkenet har åpent ${d} dager i året. Hvor mye koster svinnet på ett år?`, k * p * d, "kr", [R`${k}\,\text{kg}\cdot ${p}\,\text{kr/kg}=${tall(k * p)}\,\text{kr}`, R`${tall(k * p)}\,\text{kr}\cdot ${d}=${tall(k * p * d)}\,\text{kr}`], { eks: true, feil: [[k * p, "Det er prisen for én dag. Gang med antall dager."]] }); } const s = r.av([20, 40, 50, 60, 80]), p = r.av([5, 10, 15, 20, 25]), k = s * p / 100; return regn1(`En kantine serverte ${s} kg mat, og ${tall(k)} kg ble kastet. Hvor mange prosent ble kastet?`, p, "%", [R`\frac{${tall(k)}\,\text{kg}}{${s}\,\text{kg}}\cdot 100\,\%=${p}\,\%`], { eks: true, hint: "Del det som ble kastet, på det som ble servert.", feil: [[k, "Det er antall kilo. Del på det som ble servert, og gang med 100."], [100 - p, "Det er andelen som ble spist."]] }); }],
    [345, .9, r => { const U = [["storfekjøtt", 99], ["lammekjøtt", 40], ["ost", 24], ["svinekjøtt", 12], ["kylling", 10]], [m, u] = r.av(U), g = r.av([100, 150, 200]), x = u * g / 1000; return regn1(`I verdenssnitt gir én kilo ${m} omtrent ${u} kg CO₂-ekvivalenter. Hvor mye gir en porsjon på ${g} g?`, x, "kg", [R`${g}\,\text{g}=${tall(g / 1000)}\,\text{kg}`, R`${u}\cdot ${tall(g / 1000)}=${tall(x)}\,\text{kg}`], { eks: true, feil: [[u * g, "Husk å gjøre gram om til kilo først."]], hint: "Gjør gram om til kilo, og gang med utslippet per kilo." }); }],
    [12, .7, paaBilde("tallerken")]],
  rask: `
Kan være bra lenge etter datoen # best før # siste forbruksdag|pakkedato|åpnet dato
Skal ikke spises etter datoen # siste forbruksdag # best før|produsert|fryst
Gass fra drøvtyggere # metan # oksygen|nitrogen|helium
Lavest utslipp per kilo # erter # storfe|ost|lam
Mat som kunne vært spist # matsvinn # restavfall|kompost|kraftfôr
Kaster 5 av 50 kg # 10 % # 5 %|50 %|45 %`
});
}
