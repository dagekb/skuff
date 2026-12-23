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
    { t: "Mange arbeidsplasser gir tall fra 1 til 5 for sannsynlighet og konsekvens, og ganger dem. Høyest tall tas først. Tallet er et hjelpemiddel, ikke en fasit: Kan noe drepe, skal det gjøres noe med, selv om det er lite sannsynlig.", f: F.steg([R`\text{risiko}=\text{sannsynlighet}\cdot\text{konsekvens}`, R`\text{søl av varmt vann}=3\cdot 3=9`]) },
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
  X: [[1234, 1.2, (r, n) => { const F1 = [["snublefaren i gangen", 4, 2], ["kutt av tapetkniv", 3, 3], ["fall fra gardintrapp", 2, 4], ["klem i porten", 2, 3], ["søl av kaffe", 5, 1], ["støv i lungene over år", 3, 4], ["hånd i roterende maskin", 1, 5], ["brannskade av strykejern", 3, 2], ["løft av for tung kasse", 4, 3]], l = r.trekk(F1, 3), p = l.map(x => x[1] * x[2]), t = F.tabell([["Fare", "Sannsynlighet", "Konsekvens"], ...l.map(x => [stor(x[0]), x[1], x[2]])]), i = p.indexOf(max(...p)); if (n > 2 && p.filter(x => x === p[i]).length === 1) return { type: "valg", sp: "Hvilken fare har høyest risikotall og bør tas først?", fig: t, svar: stor(l[i][0]), feil: l.filter((_, j) => j !== i).map(x => stor(x[0])), hint: "Gang sannsynlighet med konsekvens på hver linje.", losning: l.map((x, j) => ({ t: `${stor(x[0])}: ${x[1]} · ${x[2]} = **${p[j]}**` })) }; return regn1(`Skalaen går fra 1 til 5. Hva er risikotallet for ${l[0][0]}?`, p[0], "", [R`\text{risiko}=\text{sannsynlighet}\cdot\text{konsekvens}`, R`\text{risiko}=${l[0][1]}\cdot ${l[0][2]}=${p[0]}`], { eks: true, fig: t, t: `Gang tallene på linjen: **${p[0]}**.`, feil: [[l[0][1] + l[0][2], "Tallene skal ganges, ikke legges sammen."]] }); }],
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
    { t: "Maling, hårfarge, avfetting, oppvaskmiddel og plantevern er **kjemikalier**. De fleste arbeidsplasser har mange av dem. På etiketten står det faresymboler: røde firkanter på spissen. De er like i hele verden. Trykk på hvert symbol og les hva det betyr.", f: F.bilde("faremerker", { utforsk: true }) },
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
1 # Faresymbolene er like i hele verden. # Hvert land har sine egne faresymboler.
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
}
