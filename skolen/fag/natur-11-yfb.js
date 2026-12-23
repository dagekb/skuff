/* Stjernereisen: naturfag på VG1 yrkesfag, del 2: materialer, varme og energi i bygg, elektrisk energi, stoffer. Formatet står i OPPSKRIFT.md, planen i plan/natur-11-yf.js. */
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

/* ============================== 4. MATERIALER (bygg, håndverk og teknologi) ============================== */
// Tverrsnitt av en yttervegg sett ovenfra. Lagene har nummer 1 til 6; navn viser listen under, spor setter spørsmålstegn på ett lag
const VEGG = [["kledning", "tar imot regn og sol"], ["luftespalte", "lar fuktighet tørke ut bak kledningen"], ["vindsperre", "stopper vinden, men slipper damp ut"], ["isolasjon", "holder lufta i ro så lite varme ledes ut"], ["dampsperre", "stopper fuktig romluft på den varme siden"], ["gipsplate", "gir en jevn vegg inne og sinker brann"]];
const vegg = ({ navn = true, spor = -1 } = {}) => {
  const x = [58, 84, 104, 112, 236, 244], w = [26, 20, 8, 124, 8, 24], f = ["#b5793f", "#dbeefc", "#4b8f5b", "#ffe08a", "#7fb6e8", "#e8e4dc"], y = 34, h = 118;
  let ut = F.tx(28, 98, "ute", { s: 15, f: "bla" }) + F.tx(300, 98, "inne", { s: 15, f: "rod" });
  x.forEach((a, i) => { ut += `<rect x="${a}" y="${y}" width="${w[i]}" height="${h}" fill="${f[i]}" stroke="#1d1a2f" stroke-width="1.5"/>`; });
  for (let k = 0; k < 7; k++) ut += `<path d="M${116 + k * 17} ${y + 6}q9 13 0 26t0 26t0 26t0 26" fill="none" stroke="#c9962b" stroke-width="2"/>`;
  x.forEach((a, i) => { const cx = a + w[i] / 2, ned = i === 2 || i === 4, cy = ned ? 172 : 16; ut += F.linje(cx, ned ? y + h : y, cx, ned ? 162 : 26, { b: 1.5 }) + `<circle cx="${cx}" cy="${cy}" r="10" fill="${i === spor ? "#ffd23f" : "#fff"}" stroke="#1d1a2f" stroke-width="1.5"/><text x="${cx}" y="${cy + 5}" font-size="13" font-weight="800" text-anchor="middle" fill="#1d1a2f">${i === spor ? "?" : i + 1}</text>`; });
  if (navn) VEGG.forEach((v, i) => { ut += F.tx(i % 2 ? 176 : 24, 206 + (i >> 1) * 20, `${i + 1} ${v[0]}`, { s: 14, a: "start" }); });
  return F.svg(330, navn ? 256 : 186, ut, { alt: "Tverrsnitt av en yttervegg med seks lag, fra ute til inne" + (navn ? ": " + VEGG.map(v => v[0]).join(", ") : ""), maks: 420 });
};
const TETT = [["stål", 7850], ["aluminium", 2700], ["kobber", 8960], ["betong", 2400], ["furu", 500], ["glass", 2500]];

yf({
  id: "materialer", kap: "Materialer", navn: "Velg riktig materiale", ikon: "🧱", om: "Bygg- og anleggsteknikk, håndverk, design og produktutvikling, og teknologi- og industrifag. Egenskaper, prøving og bærekraft.",
  tips: "Hvilken egenskap er viktigst her, og hva koster materialet naturen?",
  F: {
    egen: () => F.tabell([["Materiale", "Tetthet (kg/m³)", "Leder varme", "Tåler vær"], ["Furu", "500", "dårlig", "må beskyttes"], ["Stål", "7 850", "godt", "ruster"], ["Aluminium", "2 700", "svært godt", "godt"], ["Betong", "2 400", "middels", "godt"]]),
    strekk: () => F.tabell([["Prøve", "Bredde", "Røk ved"], ["A", "10 mm", "2,0 kN"], ["B", "10 mm", "2,1 kN"], ["C", "20 mm", "4,1 kN"]]), metall: () => F.bilde("metallbinding", { navn: true })
  },
  forklar: () => [
    { t: "Hvorfor er en skiftenøkkel av stål, et vinduskarm av tre og en hjelm av plast? Fordi materialer har ulike **egenskaper**. Å velge riktig handler om å vite hva tingen skal tåle. Trykk på materialene og sammenlign.", f: F.bilde("materialer", { utforsk: true }) },
    { t: "Noen egenskaper du bør kunne: **Styrke** er hvor stor kraft materialet tåler. **Hardhet** er hvor vanskelig det er å ripe. **Elastisk** betyr at det går tilbake til formen sin. **Sprøtt** betyr at det knekker uten å bøye seg først.", f: F.tabell([["Egenskap", "Høy hos", "Lav hos"], ["Hardhet", "glass, herdet stål", "bly, balsatre"], ["Elastisk", "gummi, fjærstål", "leire"], ["Sprøtt", "glass, keramikk", "kobber"]]) },
    { t: "Egenskapene kommer av hvordan atomene sitter sammen. I et **metall** kan noen elektroner bevege seg fritt. Derfor leder metaller strøm og varme, og derfor kan de bøyes uten å knekke. Trykk på delene.", f: F.bilde("metallbinding", { utforsk: true }) },
    { t: "**Tre** er lange fibrer av cellulose limt sammen av lignin. Det er sterkt langs fibrene og svakere på tvers. Tre tar opp fuktighet og sveller, og derfor må gulv ha en fuge langs veggen. **Betong** tåler mye trykk, men lite strekk. Armeringsstål tar strekket." },
    { t: "**Plast** er lange kjeder. **Termoplast** blir myk når den varmes og kan smeltes om: rør, bøtter, emballasje. **Herdeplast** har kjeder som er bundet på tvers og kan ikke smeltes om: epoksy, stikkontakter, vindmøllevinger. Det har mye å si for gjenvinningen." },
    { t: "Prøv materialene selv i modellen: Hva flyter, hva er magnetisk, og hva leder strøm? Når du **undersøker** på ordentlig, må prøvene ha samme form og størrelse. Ellers måler du formen, ikke materialet.", f: F.sim("materialtest", { test: "strom", ting: "spiker" }) },
    { t: "**Tettheten** sier hvor mye én kubikkmeter veier. Med den kan du regne ut massen før du løfter eller bestiller frakt.", f: F.steg([R`m=\rho\cdot V`, R`m=2\,400\,\text{kg/m}^3\cdot 0{,}5\,\text{m}^3`, R`m=1\,200\,\text{kg}`]) },
    { t: "Så kommer **bærekraft**: Produksjon av sement står for omtrent 7–8 % av verdens CO₂-utslipp. Nytt aluminium krever svært mye strøm, men å smelte om gammelt trenger bare rundt 5 % av den energien. Tre lagrer karbon så lenge bygget står. Men levetid teller også: Det beste er ofte det som slipper å bli byttet." }
  ],
  Q: `
1 # Hvilket materiale er **elastisk** og går tilbake til formen sin? # Gummi # Leire ~ Den beholder den nye formen.|Glass ~ Det knekker.|Betong # Elastisk betyr at materialet strekker seg og går tilbake når du slipper.
1 # Hva betyr det at glass er **sprøtt**? # Det knekker plutselig uten å bøye seg først # Det er lett å lage riper i det | Det smelter når det står i sola | Det slipper gjennom lyset # Glass er hardt og sprøtt på en gang. Hardt betyr vanskelig å ripe.
1 # Hvilke av disse er metaller? # Kobber|Aluminium|Sink # Keramikk # Keramikk er brent leire. De tre andre er metaller og leder strøm.
12 # Hvilken del av metallet gjør at det leder strøm? # De frie elektronene # De positive ionene ~ De står på faste plasser.|Tomrommene|Overflaten # Elektronene kan bevege seg gjennom hele metallet. # Hva kan flytte på seg? # metall
12 # Hvilket materiale i tabellen er lettest for størrelsen sin? # Furu # Betong|Stål|Aluminium ~ Det er lettest av metallene, men ikke av alle. # Furu har lavest tetthet: 500 kg per kubikkmeter. # Se på kolonnen for tetthet. # egen
2 # Hvorfor legger vi armeringsstål i betong? # Betong tåler lite strekk, og det gjør stålet # Betong tåler lite trykk ~ Betong er god på trykk. | Stålet gjør betongen lettere | Stålet hindrer at betongen blir våt # Når en bjelke bøyes, blir undersiden dratt ut. Der tar stålet kreftene.
2 # Hvilken plast kan smeltes og formes på nytt? # Termoplast # Herdeplast ~ Kjedene er bundet på tvers og kan ikke smelte.|Epoksy|All plast # Kjedene i termoplast kan gli forbi hverandre når den varmes opp.
2 # Hvorfor skal et tregulv ha en liten fuge langs veggen? # Treet sveller når lufta er fuktig, og da må det ha plass # Så rusk og støv kan samle seg der | Så gulvet blir varmere om vinteren | Fordi planker alltid sages for korte # Uten plass til å utvide seg kan gulvet bule opp. Lista skjuler fugen.
2 # En drill treffer en hard flis og flisen sprekker. Hvilken egenskap hos flisen ser du? # Den er sprø # Den er elastisk|Den er myk|Den leder strøm # Keramikk er hard, men sprø. Bruk riktig bor, lite trykk og ikke slag.
23 # Tre strimler av samme plast ble strukket til de røk. Hva viser prøvene? # Dobbelt så bred strimmel tåler omtrent dobbelt så mye # Plasten i C er en annen og sterkere type | Plast blir svakere jo bredere den er | Prøve A og B er av helt ulike materialer # C er dobbelt så bred og tåler 4,1 kN mot rundt 2,05 kN. Styrken per areal er den samme. # Sammenlign bredde og kraft. # strekk
3 # Hvorfor er et kasserollehåndtak ofte av plast eller tre? # Det leder varme dårlig # Det er sterkere enn stål|Det leder strøm bedre enn metall|Det smelter ved lav temperatur # Varmen fra metallet brer seg sakte i plast og tre, så du ikke brenner deg.
3 # En del av et rør er ødelagt og må byttes, men den er limt fast i resten. Hvorfor er det et problem for bærekraften? # Materialene er vanskelige å skille, så de kan ikke gjenvinnes hver for seg # Lim blir til gass og ødelegger røret | Rør kan aldri gjenvinnes uansett hva de er laget av | Det går fortere å skifte et limt rør # Skrudde eller klemte koblinger gjør at bare den ødelagte delen må byttes.
3 # Hvorfor brukes **legeringer**, som messing og rustfritt stål? # De får egenskaper metallene ikke har hver for seg # De er alltid billigere enn rene metaller | De inneholder ikke atomer av metall | De kan ikke bøyes eller smeltes # Krom gjør at stålet ikke ruster så lett. Kobber og sink sammen gir messing, som er hard og lett å bearbeide.
3 # En reiseutstiller vil ha en lett og sterk ramme som tåler regn. Hva er best? # Aluminium # Bly ~ Det er svært tungt og giftig.|Ubehandlet stål ~ Det er sterkt, men tungt, og det ruster.|Glass # Aluminium har en tredel av tettheten til stål og får et tynt oksidlag som beskytter.
34 # En stålbjelke på 10 m blir 30 °C varmere. Stål utvider seg 0,012 mm per meter per grad. Hvor mye lengre blir den? # 3,6 mm # 0,36 mm|36 mm|30 mm # 0,012 · 10 · 30 = 3,6 mm. Derfor har bruer glipper som gir plass til utvidelsen.
4 # Hvilket argument for å bygge i tre handler om **klima**? # Treet lagrer karbon så lenge bygget står # Tre er lett å skru i|Tre lukter godt|Tre er varmt å ta på # Treet tok opp CO₂ mens det vokste. Karbonet slippes ut når treet råtner eller brennes. Skogen må også vokse til igjen.
4 # Resirkulert aluminium trenger rundt 5 % av energien. Hvorfor lager vi likevel nytt? # Det finnes ikke nok gammelt til å dekke behovet, for vi bruker stadig mer # Gammelt aluminium kan bare smeltes om én eneste gang | Nytt aluminium er lettere enn gammelt | Aluminium er et materiale som ikke tåler varme # Mye aluminium står i hus, biler og fly i mange tiår før det kan smeltes om.
4 # En kunde vil ha benkeplate av heltre på badet. Hva er det viktigste du bør si? # Fukt gjør at treet sveller, så overflaten må vedlikeholdes # Tre er alltid det dårligste valget uansett hvilket rom det er snakk om | Tre leder strøm når det er tørt, så det er livsfarlig på bad | Tre på bad er forbudt i Norge, og det har det alltid vært # Kunden kan velge det likevel, men bør vite at olje eller lakk må fornyes.
45 # Et materiale er dobbelt så dyrt, men varer tre ganger så lenge. Hvilket er billigst per år? # Det dyre # Det billige|De er like|Det kan ikke regnes ut uten å vite prisen # Prisen per år blir 2/3 av det billige. I tillegg slipper du to utskiftninger med arbeid og avfall.
5 # Du skal undersøke hvilken av tre plasttyper som er seigest. Hva er den beste planen? # Like strimler, samme vekt, og flere prøver av hver # Ulike strimler, så du får prøvd flere former samtidig | Én strimmel av hver, og så gjette litt på resten | Spørre selgeren hvilken som er dyrest # Bare materialet skal være ulikt. Flere prøver viser hvor mye svaret varierer.
5 # En produsent skriver at sykkelen er av «bærekraftig bambus». Hva må du vite før du er enig? # Hvor lenge den varer, og hva den er limt med # Hvor høy bambusen var da den ble hogd | Om bambusen er grønn eller gul inni | Hvor mange gir sykkelen har # Bambus vokser fort, men mye lim, lang frakt og kort levetid kan veie opp for det.
5 # En stålskrue i en aluminiumsplate ute ved sjøen gir hvit smuldring rundt skruen. Hva er mest sannsynlig? # To ulike metaller og saltvann gir korrosjon # Skruen er skrudd for hardt og presser ut aluminium | Aluminium råtner når det blir gammelt, slik som tre | Skruen er for kort til å holde platen # Aluminium gir lettere fra seg elektroner enn stål når de har kontakt gjennom saltvann. Isoler metallene fra hverandre, eller bruk skrue som passer.`,
  P: `
1 # Hardt betyr vanskelig å ripe. # Hardt betyr det samme som sterkt.
1 # Metaller leder strøm. # All plast leder strøm.
2 # Betong tåler trykk bedre enn strekk. # Betong tåler strekk bedre enn trykk.
2 # Tre er sterkest langs fibrene. # Tre er like sterkt i alle retninger.
3 # Herdeplast kan ikke smeltes om. # All plast kan smeltes om til nye ting.
3 # En legering er en blanding med minst ett metall. # En legering er et rent metall uten noe annet i seg.
4 # De fleste materialer utvider seg når de blir varme. # Metaller krymper når de blir varme.
4 # Levetid er en del av bærekraften til et materiale. # Bare utslippet i produksjonen teller når du velger materiale.
5 # Når du sammenligner materialer, må prøvene ha lik form. # Når du sammenligner materialer, er det best med ulik form på prøvene.`,
  B: `
1 # hardhet # hvor vanskelig det er å ripe et materiale # =
1 # elastisk # går tilbake til formen sin når kraften slipper # =
2 # tetthet # masse per volum, for eksempel kilo per kubikkmeter # =
2 # legering # blanding av et metall med ett eller flere andre stoffer # =
3 # termoplast # plast som blir myk når den varmes, og kan formes på nytt # =
3 # herdeplast # plast med kjeder bundet på tvers, som ikke kan smeltes om # =
4 # armering # stål i betong som tar opp strekk # =
4 # kompositt # materiale satt sammen av to eller flere, som glassfiber og plast # =|komposittmateriale`,
  R: `
23 # Sett materialene etter tetthet, fra **lettest** til **tyngst**. # furu | vann | betong | aluminium | stål # Furu flyter. Betong er 2 400, aluminium 2 700 og stål 7 850 kg/m³.
45 # Hvordan velger du materiale til en benk ute? Sett i rekkefølge. # Finn ut hva benken skal tåle | Lag en liste over materialer som passer | Sammenlign pris, levetid og miljø | Prøv en liten del | Bygg benken # Behovet kommer først. Ellers ender du med å velge det du har på lageret.`,
  A: `
12 # Koble materialet til bruken. # glass = vindu | gummi = pakning | kobber = ledning | mineralull = isolasjon | keramikk = flis på bad #
345 # Koble bruken til egenskapen som er viktigst. # taustropp til løfting = strekkfasthet | knivblad = hardhet | støtfanger = seighet | gryte = varmeledning | bruplate ved sjøen = tåler korrosjon #`,
  Y: `
23 # Betong tåler mye [trykk|strekk|vridning]. Derfor legger vi inn stål, som tar opp [strekk|fukt|lyd]. # Sammen kalles det armert betong.
45 # En aluminiumslist utvider seg 0,023 mm per meter per grad. Er den 4 m og blir 50 °C varmere, øker lengden med [4,6 mm|0,46 mm|46 mm]. Derfor bør skruehullene være [avlange|tette|gjengede]. # 0,023 · 4 · 50 = 4,6. Avlange hull lar lista gli.`,
  M: `
34 # Trykk på setningene som er **egenskaper**, ikke meninger. # Stein er finest på gulv. | *Aluminium leder varme godt. | Furu passer best i hytter. | *Herdeplast kan ikke smeltes om. # En egenskap kan måles eller prøves.`,
  S: [{ g: "123", sp: "Hva slags materiale er dette?", k: ["Metall", "Plast", "Naturmateriale"], hint: "Leder det strøm, er det laget av lange kjeder fra olje, eller kommer det rett fra naturen?", t: `
0 # Messing
0 # Rustfritt stål
0 # Sink
1 # Epoksy
1 # Polyetylen (PE)
1 # Nylon
2 # Furu
2 # Ull
2 # Granitt
2 # Kork` },
    { g: "345", sp: "Hvilket krav er viktigst for denne tingen?", k: ["Tåle strekk", "Tåle trykk", "Isolere mot varme"], hint: "Blir den dratt, klemt, eller skal den holde på varmen?", t: `
0 # Løftestropp
0 # Vaier på en kran
0 # Sikkerhetssele
1 # Fundament under et hus
1 # Søyle i kjelleren
1 # Bein på en benk
2 # Stoffet i en termokopp
2 # Matter i ytterveggen
2 # Vegger i en kjøleboks` }],
  X: [[123, .7, paaBilde("materialer2")], [12, .6, paaBilde("egenskaper")], [23, .5, r => { const ting = r.av(["spiker", "binders"]); return { type: "valg", sp: "Hvilken påstand om ting av vanlig **stål** stemmer?", fig: F.sim("materialtest", { test: "vann", ting }, { vis: ["test"] }), hint: "Prøv vann, magnet og strøm i modellen.", svar: "En magnet trekker på dem", feil: ["De flyter på vann", "De stopper strømmen", "De er lettere enn aluminium"], losning: "Vanlig stål er mest jern. Det er magnetisk, leder strøm og synker i vann. Noen typer rustfritt stål er ikke magnetiske." }; }],
    [345, 1.5, (r, n) => { const [m, t] = r.av(TETT); if (n > 3 && r.sjanse(.5)) { const b = r.av([.1, .15, .2]), l = r.av([2, 3, 4, 5]), h = r.av([.4, .5, .6]), V = b * l * h, M = V * 2400; return regn1(`Du skal støpe en mur som er ${tall(l)} m lang, ${tall(h)} m høy og ${tall(b * 100)} cm tykk. Betong har tetthet 2 400 kg/m³. Hvor mye veier muren?`, M, "kg", [R`V=${tall(l)}\cdot ${tall(h)}\cdot ${tall(b)}=${tall(+V.toFixed(4))}\,\text{m}^3`, R`m=2\,400\cdot ${tall(+V.toFixed(4))}=${tall(+M.toFixed(2))}\,\text{kg}`], { eks: true, hint: "Gjør tykkelsen om til meter først." }); } const V = r.av([.02, .05, .1, .2, .3]), x = t * V; return regn1(`En del av ${m} har volum ${tall(V)} m³. Tettheten er ${tall(t)} kg/m³. Hvor stor er massen?`, x, "kg", [R`m=\rho\cdot V`, R`m=${tall(t)}\,\text{kg/m}^3\cdot ${tall(V)}\,\text{m}^3=${tall(+x.toFixed(2))}\,\text{kg}`], { eks: true, feil: [[t / V, "Du delte. Massen er tettheten ganger volumet."]] }); }],
    [45, .9, r => { const [m, a] = r.av([["stål", .012], ["aluminium", .023], ["kobber", .017]]), L = r.av([3, 4, 6, 8, 12]), d = r.av([20, 25, 30, 40, 50]), x = a * L * d; return regn1(`Et rør av ${m} er ${L} m langt og blir ${d} °C varmere. Materialet utvider seg ${tall(a)} mm per meter per grad. Hvor mye lengre blir røret?`, x, "mm", [R`\Delta L=${tall(a)}\cdot ${L}\cdot ${d}`, R`\Delta L=${sg(x)}\,\text{mm}`], { hint: "Gang utvidelsen per meter per grad med lengden og med temperaturøkningen." }); }]],
  rask: `
Tar strekket i betong # stål # sand|sement|vann
Kan smeltes om # termoplast # herdeplast|epoksy|keramikk
Vanskelig å ripe # hard # elastisk|myk|lett
Knekker uten å bøye seg # sprø # seig|elastisk|myk
Kobber og sink # messing # bronse|rustfritt stål|aluminium
Lettest metall her # aluminium # stål|kobber|bly
Masse per volum # tetthet # hardhet|styrke|lengde`
});

yf({
  id: "overflate", kap: "Materialer", navn: "Overflaten som beskytter", ikon: "🎨", om: "Bygg- og anleggsteknikk, håndverk, design og produktutvikling, og teknologi- og industrifag. Rust, maling, sink, olje og impregnering.",
  tips: "Hva skal overflaten beskytte mot, og hva gjør midlet med deg og naturen?",
  F: { vern: () => F.bilde("korrosjonsvern", { navn: true }), rust: () => F.bilde("rust", { navn: ["propp", "olje", "torke"] }), fare: () => F.fare("kronisk", { b: 120, alt: "Faresymbol: et menneske med en stjerne på brystet" }), test: () => F.tabell([["Prøve av stål", "Etter 8 uker ute"], ["Ubehandlet", "rust over hele"], ["Malt, uten ripe", "ingen rust"], ["Malt, med ripe", "rust i og under ripen"], ["Forsinket, med ripe", "ingen rust"]]) },
  forklar: () => [
    { t: "Det meste ødelegges fra utsiden. Regn, sol, salt, sopp og slitasje angriper **overflaten**. En god overflatebehandling kan gi et bygg eller en maskin mange tiår ekstra, og det er god bærekraft. Først må vi vite hva vi kjemper mot." },
    { t: "**Rust** trenger både vann og oksygen. Se på reagensrørene: Tar vi bort én av delene, ruster ikke spikeren. Salt gjør at det går fortere, og derfor er veisalt og sjøluft hardt for biler og bruer.", f: F.bilde("rust", { utforsk: true }) },
    { t: "Vi kan stoppe rust på tre måter. **Maling** holder vann og luft ute. **Sink** (forsinking) beskytter også når det kommer en ripe, fordi sinken gir fra seg elektroner i stedet for jernet. En **offeranode** er en klump sink som ofres. Trykk og se.", f: F.bilde("korrosjonsvern", { utforsk: true }) },
    { t: "**Aluminium** lager sitt eget tynne, tette lag av oksid. Ved **eloksering** gjøres laget tykkere, og det kan farges. **Rustfritt stål** har krom som lager et slikt lag av seg selv. Men sterke syrer, klor og salt kan skade begge.", f: F.tabell([["Materiale", "Vanlig behandling"], ["Stål ute", "forsinking eller maling"], ["Aluminium", "eloksering, pulverlakk"], ["Kledning av tre", "beis eller maling"], ["Benkeplate av tre", "olje eller lakk"], ["Terrassebord", "impregnering, olje"]]) },
    { t: "**Tre** må beskyttes mot fukt, sopp og UV-lys. **Beis** trekker inn, **maling** og **lakk** legger seg utenpå, og **olje** fyller fibrene. Trykkimpregnert tre er behandlet med kobber. Eldre impregnert tre kan inneholde arsen eller kreosot og er **farlig avfall**. Fordi det er vanskelig å se forskjell, leveres alt impregnert tre for seg på gjenvinningsstasjonen. Det skal aldri brennes i ovn eller på bål." },
    { t: "Mange midler er helsefarlige før de har tørket. **Løsemidler** kan skade nervesystemet, og støv fra sliping skader lungene. Noen typer to-komponents lakk, lim og byggskum har **isocyanater**, som kan gi varig astma. Den som bruker dem på jobb, må ha egen opplæring. Les databladet, bruk avsug, hansker og riktig maske.", f: F.bilde("verneutstyr", { utforsk: true }) },
    { t: "En fare mange ikke kjenner: Filler med **linolje** eller annen olje som tørker, kan **ta fyr av seg selv**. Oljen reagerer med oksygen, det blir varmt, og i en krøllet fille slipper ikke varmen ut. Legg fillene i vann i en metallboks med lokk, eller følg det som står på boksen." },
    { t: "Hvor mye trenger du? **Dekkevnen** står på spannet, for eksempel 8 m² per liter. Riktig mengde sparer både penger og farlig avfall. Vannbaserte produkter gir mindre løsemidler i lufta, men tåler ikke alltid like mye. Da må du vurdere hvor lenge behandlingen varer.", f: F.steg([R`V=\frac{\text{areal}\cdot\text{strøk}}{\text{dekkevne}}`, R`V=\frac{40\cdot 2}{8}=10\,\text{L}`]) }
  ],
  Q: `
1 # Hva må til for at jern skal ruste? # Vann og oksygen # Bare vann|Bare oksygen|Lys og varme # Mangler én av delene, ruster ikke jernet.
1 # Hvilken overflatebehandling trekker **inn** i treet? # Beis # Lakk ~ Den legger seg som en film utenpå.|Pulverlakk|Eloksering # Beis og olje trekker inn, mens maling og lakk danner en film.
1 # Hvor skal avkapp av trykkimpregnert tre leveres? # For seg på gjenvinningsstasjonen #  I vedkurven ~ Røyken og asken kan være giftig.|I matavfallet|I papirdunken # Impregnert tre inneholder kobber. Gammelt kan ha arsen og er farlig avfall. Det skal aldri brennes hjemme.
12 # I hvilket rør ruster spikeren? # I røret med både vann og luft # I røret med bare tørr luft|I røret med kokt vann og olje på toppen|I alle rørene # I de to andre mangler enten vann eller oksygen. # Hvilke to ting trengs? # rust
2 # Hvorfor beskytter sink jernet selv om det er en ripe i belegget? # Sink gir lettere fra seg elektroner enn jern # Sink er hardere enn jern og stopper alle riper | Sinken smelter og renner over ripen i regnvær | Jern kan ikke ruste når det ligger ute i vinden # Sinken løses opp i stedet for jernet så lenge de har kontakt.
2 # Hva heter det når det naturlige oksidlaget på aluminium gjøres tykkere? # Eloksering # Forsinking ~ Det gjelder stål.|Impregnering|Herding # Laget er hardt og kan farges.
2 # Hvilke tiltak er riktige når du sliper gammel maling? # Støvmaske|Avsug # Blåse støvet bort med trykkluft|Slipe uten vernebriller # Gammel maling kan inneholde bly. Støvet må fanges, ikke spres.
2 # Hvor lagrer du filler med linolje til de blir levert? # I vann i en metallboks med lokk # I en plastpose med de andre fillene ~ Da holdes varmen inne, og de kan ta fyr. | Krøllet sammen på en hylle i sola | I lommen på arbeidsbuksa # Linolje gir fra seg varme når den tørker. I vann og uten luft kan den ikke ta fyr.
23 # Se på prøvene. Hva er forskjellen på maling og sink når det kommer en ripe? # Sinken beskytter også der det er ripe # Malingen beskytter best når den er skadet | Det er ingen forskjell, begge ruster like fort | Ripene gjør at stålet blir sterkere # Malt stål rustet i og under ripen, forsinket stål gjorde det ikke. # Sammenlign de to siste linjene. # test
3 # Hvorfor må stålet være rent og fritt for fett før du maler? # Ellers fester malingen seg dårlig, og så kommer vann til stålet # Fett gjør at malingen lukter mye sterkere | Stålet blir tyngre når det er skittent | Fett får stålet til å ruste på noen få sekunder # Slipper malingen, kommer det vann inn under, og rusten sprer seg der du ikke ser den.
3 # Hvorfor er det ekstra viktig med åndedrettsvern når noen sprøyter to-komponents lakk? # Isocyanater i lakken kan gi varig astma # Lakken lukter ikke godt|Lakken blir tykkere i kald luft|Farger trekker inn i huden med en gang # Blir du først overfølsom, tåler du nesten ingenting etterpå. Derfor kreves det egen opplæring og riktig utstyr.
3 # Hvorfor males trekledning også i **endene** av bordene? # Fibrene i treet suger opp mye vann i endene # Der sitter spikrene tettest | Endene er alltid i skyggen for sola | Maling i endene holder fuglene borte # Treet er som et knippe sugerør. Endeveden tar opp mye mer vann enn flaten.
3 # Dette symbolet står på spannet. Hva betyr det? # Kan gi alvorlig skade på helsa over tid # Er etsende ~ Det symbolet viser væske som tærer på en hånd og en plate.|Er lett å tenne|Er farlig for fisk # Symbolet brukes blant annet for stoffer som kan gi kreft, astma eller skade på organer. Les databladet før du åpner. # Se på brystkassa i symbolet. # fare
34 # Du skal male 60 m² to strøk. Malingen dekker 8 m² per liter. Hvor mye trenger du? # 15 L # 7,5 L ~ Det er bare ett strøk.|30 L|480 L # 60 · 2 : 8 = 15 L.
4 # En kunde vil ha den billigste malingen, som må males på nytt hvert fjerde år. Den dyre varer i tolv. Hva bør du regne med? # Pris og arbeid per år # Bare prisen på spannet | Fargen på naboens hus | Hvor tungt spannet er å bære hjem # Arbeidet er ofte dyrere enn malingen. Tre runder med billig maling gir også mer avfall.
4 # Hvorfor velger noen kjerneved av furu i stedet for impregnert tre på terrassen? # Den har naturlige stoffer som bremser råte, og er vanlig treavfall etterpå # Den er like hard som stål|Den råtner aldri, uansett hvor våt den er|Den trenger ikke skruer # Kjerneveden har harpiks og andre stoffer. Den er dyrere og må sorteres godt. Impregnert tre må leveres for seg.
4 # Hva er en ulempe med **vannbasert** maling i kaldt og fuktig vær? # Den tørker sakte og kan få dårlig feste # Den tar lettere fyr enn alt annet på verkstedet | Den gir fra seg mer løsemidler enn oljemaling | Den fryser til is på noen sekunder ved 10 °C # Les på spannet hvilken temperatur som trengs. Vannbasert gir til gjengjeld mindre løsemidler i lufta.
45 # Et verksted går fra løsemiddelholdig til vannbasert lakk. Hvem har størst nytte av det i hverdagen? # De som lakkerer # Kundene som henter bilen|De som lager spannene|Naboene i en annen by # De puster inn mindre løsemidler. Men sliping og sprøyting krever fortsatt verneutstyr.
5 # Malingen på en ny bu flasser etter ett år, bare på sørveggen. Hvilken forklaring er mest sannsynlig? # Sola varmet veggen, så den tørket for fort # Treet i sørveggen er yngre enn resten | Det regner bare på sørvegger | Fargen var for lys for denne veggen # Sterk sol og varm vegg kan gi dårlig feste, og veggen får mest UV-lys etterpå. Sjekk også om treet var tørt.
5 # Du skal undersøke hvilken olje som beskytter treverk best mot vann. Hva er en god måling? # Veie bitene før og etter at de har ligget i vann # Se hvilken bit som er blankest | Lukte på bitene etter en time | Spørre hvilken olje flest har kjøpt # Økt masse er vann som er trukket inn. Bruk like biter, lik tid og en bit uten olje til sammenligning.
5 # En bro ved sjøen skal vare i 100 år. Forslagene er å male hvert 15. år, eller å bruke forsinket stål som males utenpå. Hva taler for det siste? # Sinken beskytter også der malingen sprekker, så det går lenger mellom vedlikehold # Det trengs aldri ettersyn av broen igjen | Broen blir lettere enn om den bare var malt | Det er billigst akkurat den dagen den bygges # To slags vern sammen varer lenger, og det blir færre stengninger. Det koster mer i starten.`,
  P: `
1 # Rust trenger både vann og oksygen. # Jern ruster like fort i helt tørr luft.
1 # Impregnert tre skal leveres for seg og aldri brennes. # Impregnert tre er fin ved når det er tørt.
2 # Salt gjør at rust går fortere. # Salt beskytter stål mot rust.
2 # Maling må ha ren og tørr overflate. # Maling fester seg best på våte og støvete flater.
3 # Filler med linolje kan ta fyr av seg selv. # Filler med linolje er trygge å krølle sammen i en pose.
3 # Sink beskytter stål også ved små riper. # Et malt stålrør er beskyttet i ripene også.
4 # God overflatebehandling kan være et miljøtiltak. # Det er alltid best for miljøet å la være å behandle.
4 # Isocyanater kan gi varig astma. # Isocyanater er ufarlige så lenge de ikke lukter.
5 # Et vern som varer lenge, kan være best selv om det koster mer. # Det billigste spannet gir alltid lavest pris per år.`,
  B: `
1 # korrosjon # at et metall blir brutt ned av omgivelsene, for eksempel rust # =
1 # beis # behandling som trekker inn i treet og beskytter det # =
2 # forsinking # å gi stål et lag av sink # =|galvanisering
2 # eloksering # å gjøre oksidlaget på aluminium tykkere med strøm # =|anodisering
3 # løsemiddel # væske som løser opp andre stoffer, og ofte fordamper # =|løsemidler
3 # offeranode # metallbit som løses opp i stedet for det den beskytter # =
4 # dekkevne # hvor mange kvadratmeter én liter rekker til # =
4 # impregnering # å gi tre stoffer som hindrer råte og fukt # =`,
  R: `
12 # Sett arbeidet med å male en ytterdør i rekkefølge. # Vask døra | Slip og fjern støvet | Legg grunning | Mal første strøk | Mal andre strøk # Godt underarbeid avgjør hvor lenge malingen holder.
345 # Hva skjer når maling på stål får en ripe? Sett i rekkefølge. # Ripen går gjennom malingen | Vann og oksygen når stålet | Det blir rust i ripen | Rusten sprer seg under malingen | Malingen løsner i flak # Derfor lønner det seg å flekke små skader med en gang.`,
  A: `
12 # Koble materialet til en vanlig behandling. # stålrekkverk ute = forsinking | aluminiumsprofil = eloksering | trekledning = beis | skjærefjøl av tre = matolje til treverk | båtskrog av stål = maling og offeranoder #
345 # Koble faren til vernet. # løsemiddeldamp = avsug og kullfiltermaske | slipestøv = støvfilter og avsug | isocyanater ved sprøyting = friskluftmaske og opplæring | filler med linolje = metallboks med vann og lokk | sprut i øynene = vernebriller #`,
  Y: `
23 # Maling beskytter stål ved å holde [vann og luft|lys og lyd|varme og støv] ute. Sink beskytter også ved riper fordi sinken [ofrer seg|er magnetisk|er gjennomsiktig]. # Sink gir lettere fra seg elektroner enn jern.
45 # Spannet dekker 10 m² per liter. En vegg på 45 m² skal ha to strøk. Da trenger du [9 L|4,5 L|18 L]. Rester leveres som [farlig avfall|papir|matavfall]. # 45 · 2 : 10 = 9.`,
  M: `
34 # Trykk på det som er gjort **feil**. # Databladet ble lest først. | *Malingsresten ble tømt i sluket. | Avsuget sto på under slipingen. | *Linoljefillene ble krøllet sammen og kastet i søppelkassa. # Maling skal leveres som farlig avfall, og linoljefiller kan selvantenne.`,
  S: [{ g: "123", sp: "Beskytter dette mest metall eller tre?", k: ["Metall", "Tre"], hint: "Hva slags skade skal den hindre: rust eller råte?", t: `
0 # Forsinking
0 # Offeranode
0 # Eloksering
0 # Pulverlakk
0 # Et tynt lag olje på et verktøy
1 # Beis
1 # Trykkimpregnering
1 # Endeveden males
1 # Gulvolje` },
    { g: "345", sp: "Er dette trygt, eller må det stoppes?", k: ["Trygt", "Stopp"], hint: "Tenk på brann, støv, damp og avfall.", t: `
0 # Lakkboksen har lokk når den ikke brukes
0 # Avsuget står på mens du blander lakk
0 # Malingsrester leveres på miljøstasjonen
0 # Fillene ligger i vann i en metallboks
1 # Røyking ved siden av lakkskapet
1 # Impregnert avkapp i ovnen
1 # Sliping av gammel blymaling uten maske
1 # Lakkering i en kjeller uten lufting` }],
  X: [[123, .7, paaBilde("korrosjonsvern")], [23, .5, paaBilde("rust", ["begge", "kokt", "tort"])],
    [345, 1.5, r => { const l = r.av([4, 5, 6, 8, 10, 12]), h = r.av([2.4, 2.5, 3]), s = 2, d = r.av([6, 8, 10, 12]), v = r.av([0, 2, 4, 5]), A = +(l * h - v).toFixed(2), x = A * s / d; return regn1(`En vegg er ${l} m lang og ${tall(h)} m høy${v ? `, og vinduene dekker ${v} m²` : ""}. Den skal males ${s} strøk. Malingen dekker ${d} m² per liter. Hvor mye maling trengs?`, x, "L", [R`A=${l}\cdot ${tall(h)}${v ? "-" + v : ""}=${tall(A)}\,\text{m}^2`, R`V=\frac{${tall(A)}\cdot ${s}}{${d}}=${sg(x)}\,\text{L}`], { feil: [[A / d, "Det er bare ett strøk."], ...(v ? [[l * h * s / d, "Trekk fra vinduene."]] : [])], hint: "Finn arealet først. Gang med antall strøk, og del på dekkevnen." }); }]],
  rask: `
Rust trenger vann og # oksygen # nitrogen|lys|salt
Stål med lag av sink # forsinket # eloksert|impregnert|herdet
Tykkere oksidlag på aluminium # eloksering # forsinking|beising|sveising
Linoljefiller kan # ta fyr av seg selv # fryse|eksplodere i vann|ruste
Gammelt impregnert tre er # farlig avfall # ved|papir|kompost
40 m², 8 m² per liter, ett strøk # 5 L # 10 L|4 L|32 L`
});

/* ============================== 5. VARME OG ENERGI I BYGG ============================== */
yf({
  id: "varme", kap: "Varme og energi i bygg", navn: "Varme på vei ut av huset", ikon: "🌡️", om: "Bygg- og anleggsteknikk. Varmeledning, strømning, stråling, isolasjon, U-verdi og fukt.",
  tips: "Varme går alltid fra varmt til kaldt. Hvilken vei tar den her?",
  F: { vegg: () => vegg(), konv: () => F.bilde("konveksjonrom", { navn: ["ovn", "vindu"] }), termos: () => F.bilde("termos", { navn: true }), uverdi: () => F.tabell([["Bygningsdel", "U-verdi", "Areal"], ["Vegg", "0,18", "100 m²"], ["Tak", "0,13", "80 m²"], ["Vinduer", "0,80", "20 m²"], ["Gammelt vindu", "2,8", "1 m²"]]) },
  forklar: () => [
    { t: "**Temperatur** sier hvor fort partiklene beveger seg. **Varme** er energi som går fra noe varmt til noe kaldt. Kulde trenger seg altså ikke inn i huset. Det er varmen som går ut. Å isolere er å gjøre den veien langsom." },
    { t: "Varme kan flytte seg på tre måter. **Varmeledning:** Partiklene dytter på naboene sine. Metall leder godt, tre dårlig, og stillestående luft svært dårlig. Trykk og følg varmen gjennom stanga.", f: F.bilde("varmeledning", { utforsk: true }) },
    { t: "**Varmestrømning** (konveksjon): Luft eller vann flytter seg og tar varmen med. Varm luft stiger, kald luft synker. Trekk gjennom sprekker er også strømning, og den kan stå for mye av varmetapet i gamle hus.", f: F.bilde("konveksjonrom", { utforsk: true }) },
    { t: "**Varmestråling** går gjennom luft og tomrom, slik du kjenner det foran et bål. Moderne vinduer har et tynt, usynlig metallbelegg som sender varmestrålingen tilbake inn i rommet.", f: F.bilde("varmestraling", { utforsk: true }) },
    { t: "Derfor er en yttervegg bygd i **lag**, der hvert lag har sin jobb. Isolasjonen virker fordi den holder lufta i ro. Blir den våt eller klemt sammen, isolerer den dårligere. Dampsperra skal være på den **varme** siden.", f: vegg() },
    { t: "**U-verdien** sier hvor mye varme som går gjennom én kvadratmeter når det er én grads forskjell. Lav U-verdi er bra. Dagens krav til nye hus gir vegger på rundt 0,18–0,22, mens et gammelt vindu kan ha nesten 3.", f: F.steg([R`P=U\cdot A\cdot \Delta T`, R`P=0{,}18\cdot 100\cdot 20`, R`P=360\,\text{W}`]) },
    { t: "En **kuldebro** er et sted der varmen har en lettere vei ut, for eksempel en stålbjelke eller betongplate som går tvers gjennom veggen. Flaten blir kald inne. Når fuktig romluft treffer noe kaldt, blir dampen til vann (**kondens**), og det kan gi mugg og råte." },
    { t: "Vann er tregt å varme opp: Det trenger omtrent ni ganger så mye energi per kilo som jern. Derfor er vann så godt til å frakte varme i rør og radiatorer. Prøv selv i modellen, og se hvor ulikt stoffene varmes opp av samme energi.", f: F.sim("varmekapasitet", { stoff: "jern", m: 1, Q: 20 }) }
  ],
  Q: `
1 # Hvilken vei går varmen gjennom veggen om vinteren? # Fra inne til ute # Fra ute til inne|Begge veier like mye|Den står stille i veggen # Varme går alltid fra det varme til det kalde.
1 # Hva heter det når varm luft stiger og tar varmen med seg? # Varmestrømning # Varmeledning|Varmestråling|Varmetap # Et annet ord er konveksjon.
1 # Hvilket materiale isolerer best? # Mineralull # Stål|Betong|Glass # Mineralull holder mye luft i ro, og stillestående luft leder varme svært dårlig.
12 # Hvor i rommet er det varmest når ovnen har stått på en stund? # Under taket # Ved gulvet|Ved vinduet|Midt på veggen # Varm luft er lettere enn kald luft og samler seg øverst. # Følg pilene fra ovnen. # konv
2 # Hvorfor er det **tomrom** mellom veggene i en termos? # Uten luft kan varmen verken ledes eller strømme over # Da blir termosen lettere å bære på tur | Da er det plass til mer drikke inni | Da slipper varmestrålingen lettere ut # Uten partikler er det ingen som kan dytte på hverandre. Den blanke flaten sender strålingen tilbake. # Hva mangler der inne? # termos
2 # Hvilken bygningsdel i tabellen slipper ut mest varme **per kvadratmeter**? # Det gamle vinduet # Taket|Veggen|De nye vinduene # Det har høyest U-verdi, 2,8. # Finn den høyeste U-verdien. # uverdi
2 # Hvor skal dampsperra ligge i veggen? # På den varme siden # På den kalde siden ~ Da kan fukt bli stengt inne i veggen.|Midt i isolasjonen|Utenpå kledningen # Den hindrer at fuktig romluft kommer inn i isolasjonen og blir til vann der det er kaldt. # Hvor kommer den fuktige lufta fra? # vegg
2 # Hvorfor kjennes en metallskrue kaldere enn en treplanke som ligger i samme rom? # Metallet leder varmen raskere bort fra hånda enn treet gjør # Metallet har lavere temperatur enn treet ~ De har samme temperatur som rommet. | Treet lager sin egen varme | Metallet trekker til seg kald luft # Du kjenner hvor fort hånda mister varme, ikke temperaturen.
23 # Hvilke tiltak gjør at et gammelt hus holder bedre på varmen? # Tette sprekker|Etterisolere loftet|Tette vinduer med lister # Male huset i en varm farge # Fargen endrer nesten ingenting. Loftet og sprekkene er ofte det billigste å begynne med.
3 # Hvorfor virker isolasjon dårligere når den blir våt? # Vannet fyller luftlommene, og vann leder varme bedre enn luft # Vann gjør ulla tyngre og derfor kaldere|Vannet spiser opp ulla over natta|Ulla begynner å lage damp # Lufta mellom fibrene er det som isolerer. Blir den byttet ut med vann, går varmen lettere.
3 # Det drypper av et kaldt vannrør om sommeren, men røret er tett. Hva skjer? # Vanndamp i den varme lufta blir til vann når den møter det kalde røret # Vannet siver gjennom metallet når det er varmt ute | Røret smelter litt på overflaten | Røret ruster, og rust er flytende # Det er kondens. Røret kan isoleres, så lufta ikke treffer den kalde flaten.
3 # Hvorfor er en stålbjelke tvers gjennom ytterveggen et problem? # Den blir en kuldebro som leder varmen rett ut # Den blir for lett når det er kaldt|Den gjør veggen for tett for vind|Den stopper all varmestråling # Stål leder varme mye bedre enn isolasjonen rundt. Da blir flaten inne kald, og det kan bli kondens.
3 # En vegg har U-verdi 0,20. Hvor mye varme går gjennom 1 m² når det er 21 °C inne og 1 °C ute? # 4 W # 0,2 W ~ Det er for bare én grads forskjell.|20 W|4,4 W # 0,20 · 1 · 20 = 4 W. Forskjellen er 21 − 1 = 20 grader.
34 # Hvorfor må et tett hus ha ventilasjon? # Fukt og brukt luft må ut # Ellers blir det for lite varme i huset | Ellers blir trykket så lavt at dørene faller av | Ellers slutter isolasjonen å virke etter et år # Folk, matlaging og dusj gir mye fukt. God ventilasjon med varmegjenvinner tar vare på det meste av varmen.
4 # Loftet har U-verdi 0,60 og 80 m². Etter isolering er den 0,15. Hvor mye minker varmetapet gjennom loftet? # Til en firedel # Til halvparten|Til en tidel|Det blir borte # 0,15 er en firedel av 0,60. Areal og temperaturforskjell er de samme.
4 # Et hus blir etterisolert på innsiden. Hva må du passe ekstra på? # At fukt fra rommet ikke kommer inn og blir til vann i den gamle veggen, som nå er kaldere # At rommet ikke blir større enn før | At vinduene ikke slipper inn mer lys enn før | At kledningen utenpå blir varmere og tar fyr # Den gamle veggen blir kaldere når den ikke får varme innenfra. Dampsperre og fagkunnskap er viktig.
4 # Hvorfor er vann bedre enn luft til å frakte varme fra en sentral og ut i et stort bygg? # Vann kan ta med seg mye varme i små rør # Vann er lettere enn luft når det er varmt | Vann mister ikke varme når det går i rør | Vann stiger alltid av seg selv i alle retninger # Vann har høy varmekapasitet og stor tetthet. Rørene må likevel isoleres.
45 # Du måler 21 °C midt på veggen og 12 °C i hjørnet ved gulvet. Hva er den beste forklaringen? # Isolasjonen mangler eller er dårlig der # Hjørner har alltid et eget klima | Termometeret virker bare midt på veggen | Gulvet suger til seg kulde fra lufta # Forskjellen tyder på en kuldebro eller trekk. Sjekk med termografikamera, og se etter fukt.
5 # To like rom varmes med 1 000 W. I det ene blir det 24 °C, i det andre 17 °C. Hva kan du slutte? # Rom nummer to mister varme lettere, for eksempel på grunn av dårlig isolasjon # Ovnen i rom to er halvparten så sterk ~ Begge har 1 000 W. | Rom nummer to inneholder mindre luft | Varme blir borte når det er kaldt # Temperaturen slutter å stige når like mye varme går ut som inn. Rom to når den balansen ved lavere temperatur.
5 # Du undersøker hvilket materiale som isolerer best med tre glass varmt vann pakket inn i ull, plast og papir. Hvilket glass mangler? # Et glass uten innpakning # Et glass med kaldt vann|Et glass uten vann|Et større glass med ull # Uten et kontrollglass vet du ikke hvor mye innpakningen hjalp. Bruk vann fra springen som er lunkent til varmt, ikke kokende.
5 # En huseier vil bytte alle vinduene for 200 000 kr, og loftet er uisolert. Hva er et godt råd? # Få regnet på loftet først, for der er det trolig mer å spare per krone # Bytt vinduene, for de er lettest å se | Ikke gjør noe, for gamle hus skal være kalde | Mal rommene i varme farger og vent # Et uisolert loft slipper ofte ut mye, og det er billig å isolere. Vinduene kan være riktig senere, særlig hvis de er råtne.`,
  P: `
1 # Varme går fra varmt til kaldt. # Kulde går inn i huset gjennom veggen.
1 # Varm luft stiger. # Varm luft synker.
2 # Lav U-verdi betyr god isolasjon. # Høy U-verdi betyr god isolasjon.
2 # Stillestående luft leder varme dårlig. # Luft leder varme bedre enn metall.
3 # Dampsperra skal ligge på den varme siden. # Dampsperra skal ligge ytterst, rett bak kledningen.
3 # Kondens dannes når fuktig luft møter en kald flate. # Kondens dannes når tørr luft møter en varm flate.
4 # En kuldebro gir både varmetap og fare for fukt. # En kuldebro gjør huset varmere om vinteren.
4 # Tette hus trenger god ventilasjon. # Tette hus trenger ikke ventilasjon.
5 # Dobbelt så stor temperaturforskjell gir dobbelt så stort varmetap. # Temperaturen ute har ikke noe å si for varmetapet.`,
  B: `
1 # varmeledning # at varme går fra partikkel til partikkel gjennom et stoff # =
1 # varmestråling # at varme sendes som stråling, også gjennom tomrom # =
2 # konveksjon # at varme flytter seg med luft eller vann som strømmer # =|varmestrømning
2 # U-verdi # hvor mye varme som går gjennom én kvadratmeter per grad #
3 # kuldebro # sted der varmen lettere finner veien ut # =
3 # kondens # vann som dannes når fuktig luft blir avkjølt # =
4 # dampsperre # tett lag på den varme siden som stopper fuktig luft # =
4 # varmekapasitet # hvor mye energi som må til for å varme noe opp én grad # =`,
  R: `
23 # Sett lagene i ytterveggen i rekkefølge, fra **ute** til **inne**. # kledning | luftespalte | vindsperre | isolasjon | dampsperre | gipsplate # Regnet stoppes ytterst, vinden etterpå, og fuktig romluft stoppes på den varme siden.
45 # Hvordan kan trekk rundt et rør gi råte i veggen? Sett i rekkefølge. # Dampsperra har et hull rundt røret | Fuktig romluft siver inn i veggen | Lufta blir avkjølt | Damp blir til vann | Treet står vått, og det vokser sopp # Tettingen rundt gjennomføringer er en liten jobb som betyr mye.`,
  A: `
12 # Koble eksemplet til måten varmen flytter seg på. # skje som blir varm i suppa = varmeledning | varm luft som stiger fra ovnen = strømning | sola som varmer ansiktet = stråling | trekk under døra = luft som siver gjennom en sprekk #
345 # Koble laget i veggen til jobben. # kledning = tar imot regnet | luftespalte = lar fukt tørke ut | vindsperre = stopper vinden | isolasjon = holder lufta i ro | dampsperre = stopper fuktig romluft #`,
  Y: `
23 # Isolasjon virker fordi den holder [lufta|vannet|lyset] i ro. Blir den våt, leder den varme [bedre|dårligere|ikke] enn før. # Bedre varmeledning betyr dårligere isolasjon.
45 # Et vindu på 2 m² har U-verdi 1,2. Når forskjellen er 20 °C, går det [48 W|24 W|4,8 W] ut. Halveres U-verdien, blir tapet [halvert|doblet|det samme]. # 1,2 · 2 · 20 = 48.`,
  M: `
34 # Trykk på setningene som er **feil** om varme. # Varme er energi som flytter seg. | *Kulden trenger seg inn gjennom veggen. | Stråling går gjennom tomrom. | *En vinterjakke lager varme selv. # Det er varmen som går ut, og jakka bare bremser den.`,
  S: [{ g: "123", sp: "Hvordan flytter varmen seg her?", k: ["Ledning", "Strømning", "Stråling"], hint: "Går den gjennom et fast stoff, med luft eller vann, eller rett gjennom rommet?", t: `
0 # Håndtaket på stekepanna blir varmt
0 # Fingrene blir kalde av å holde i en jernstang
0 # Varmen går gjennom en betongvegg
1 # Varmtvann går rundt i radiatorene
1 # Trekk gjennom en sprekk i vinduet
1 # Varm luft samler seg under taket
2 # Bålet varmer ansiktet
2 # Sola varmer asfalten
2 # Varmelampa over maten` },
    { g: "345", sp: "Minker eller øker tiltaket varmetapet fra huset?", k: ["Minker", "Øker"], hint: "Får varmen en lettere eller vanskeligere vei ut?", t: `
0 # Tettelister rundt vinduet
0 # 10 cm mer isolasjon på loftet
0 # Senke temperaturen om natta # mindre forskjell mellom inne og ute
0 # Vinduer med lavere U-verdi
1 # Vinduet står på gløtt hele dagen
1 # Isolasjonen blir presset sammen
1 # Vann har trukket inn i isolasjonen
1 # En stålbjelke går gjennom veggen` }],
  X: [[123, .6, paaBilde("konveksjonrom")], [345, .5, paaBilde("termos", ["kork", "vakuum", "blank"])],
    [2345, 1, (r, n) => { const k = r.hel(0, 5); return r.sjanse(.5) ? { type: "valg", sp: "Hva heter laget med spørsmålstegn?", fig: vegg({ navn: false, spor: k }), svar: VEGG[k][0], feil: r.trekk(VEGG.filter((_, i) => i !== k), 3).map(v => v[0]), hint: "Start ute. Hva er det første regnet treffer?", losning: `Fra ute til inne: ${VEGG.map(v => v[0]).join(", ")}. Laget **${VEGG[k][0]}** ${VEGG[k][1]}.` } : { type: "valg", sp: "Hvilken jobb har laget med spørsmålstegn?", fig: vegg({ navn: false, spor: k }), svar: stor(VEGG[k][1]), feil: r.trekk(VEGG.filter((_, i) => i !== k), 3).map(v => stor(v[1])), hint: "Finn først ut hva laget heter.", losning: `Det er **${VEGG[k][0]}**. Den ${VEGG[k][1]}.`.replace("**kledning**. Den", "**kledningen**. Den") }; }],
    [345, 1.7, (r, n) => { const [d, U, A] = r.av([["En yttervegg", [.18, .22, .3, .4], [60, 80, 100, 120]], ["Et tak", [.13, .18, .3, .5], [50, 70, 80, 100]], ["Vinduene i et hus", [.8, 1.2, 1.6, 2.4], [10, 15, 20, 25]]]), u = r.av(U), a = r.av(A), i = r.av([20, 21, 22]), o = r.av([-10, -5, 0, 2, 5]), dT = i - o, P = u * a * dT, for_ = d === "Vinduene i et hus" ? "har" : "har"; if (n > 3 && r.sjanse(.5)) { const h = 24, E = P * h / 1000; return regn1(`${d} ${for_} U-verdi ${tall(u)} W/(m²·K) og areal ${a} m². Det er ${i} °C inne og ${tall(o)} °C ute et helt døgn. Hvor mye energi går ut på 24 timer?`, E, "kWh", [R`P=${tall(u)}\cdot ${a}\cdot ${dT}=${sg(P, 3)}\,\text{W}`, R`E=P\cdot t=\frac{${sg(P, 3)}\,\text{W}\cdot 24\,\text{h}}{1000}=${sg(E)}\,\text{kWh}`], { feil: [[P * h, "Det er i wattimer. Del på 1000 for å få kWh."]], hint: "Finn effekten først. Gang så med timene, og gjør om til kilowattimer." }); } return regn1(`${d} ${for_} U-verdi ${tall(u)} W/(m²·K) og areal ${a} m². Det er ${i} °C inne og ${tall(o)} °C ute. Hvor stort er varmetapet?`, P, "W", [R`\Delta T=${i}-${o < 0 ? `(${tall(o)})` : o}=${dT}\,\text{K}`, R`P=U\cdot A\cdot\Delta T=${tall(u)}\cdot ${a}\cdot ${dT}=${sg(P)}\,\text{W}`], { feil: o ? [[u * a * i, "Bruk forskjellen mellom inne og ute, ikke bare temperaturen inne."]] : [[u * a, "Gang med temperaturforskjellen også."]], hint: "Finn forskjellen i temperatur først." }); }],
    [45, .6, r => { const [s, n] = r.av([["jern", "jern"], ["alu", "aluminium"], ["olje", "olje"], ["vann", "vann"]]), Q = r.av(s === "vann" ? [20, 24, 30, 36, 40] : [10, 14, 20, 24]), v = SIM.varmekapasitet.verdi({ stoff: s, m: 1, Q }).endring; return simO("varmekapasitet", `Du har 1 kg ${n}. Still inn tilført varme så temperaturen øker med omtrent ${tall(v, 1)} °C.`, { stoff: s, m: 1, Q: 2 }, { Q }, "endring", v / Q * .9, `Med ${Q} kJ øker temperaturen til 1 kg ${n} med ${tall(v, 1)} °C. ${s === "vann" ? "Vann trenger mye energi for å bli varmere." : "Vann ville trengt mye mer energi for samme økning."}`); }]],
  rask: `
Varme gjennom fast stoff # ledning # strømning|stråling|kondens
Varme gjennom tomrom # stråling # ledning|strømning|trekk
God isolasjon har U-verdi som er # lav # høy|over 2|negativ
Sted der varmen lett går ut # kuldebro # dampsperre|lekte|fuge
Damp som blir vann på kald flate # kondens # fordamping|smelting|osmose
U 0,2 · 10 m² · 20 °C # 40 W # 4 W|400 W|20 W`
});

yf({
  id: "energibygg", kap: "Varme og energi i bygg", navn: "Spar energi i bygget", ikon: "🏠", om: "Bygg- og anleggsteknikk, og elektro og datateknologi. Energiovergang, energibevaring, virkningsgrad og lønnsomme tiltak.",
  tips: "Energi blir aldri borte. Hvor blir den av, og hvor mye gjør nytte?",
  F: { vp: () => F.bilde("varmepumpe", { navn: true }), virk: () => F.bilde("virkningsgrad", { navn: true }), hus: () => F.soyler([["Rom-\nvarme", 60], ["Varmt-\nvann", 20], ["Lys og\nutstyr", 20]], { over: true, enhet: "%" }), tiltak: () => F.tabell([["Tiltak", "Pris", "Sparer per år"], ["Isolere loftet", "30 000 kr", "5 000 kr"], ["Nye vinduer", "150 000 kr", "6 000 kr"], ["Tette sprekker", "2 000 kr", "1 000 kr"], ["Varmepumpe", "28 000 kr", "7 000 kr"]]) },
  forklar: () => [
    { t: "**Energibevaring** er en naturlov: Energi kan ikke lages eller bli borte. Den kan bare gå over fra én form til en annen. Når du «bruker» strøm, blir den til lys, bevegelse og til slutt varme.", f: F.energikjede([["vann", "stillingsenergi"], ["generator", "elektrisk energi"], ["ovn", "varme"]], { tap: true }) },
    { t: "Når energi skifter form, heter det en **energiovergang**. Bare en del blir det vi ønsker oss. **Virkningsgraden** (η) sier hvor stor del. Se på pærene: Begge gir like mye lys, men glødepæra bruker mye mer strøm.", f: F.bilde("virkningsgrad", { utforsk: true }) },
    { t: "Regnestykket er alltid det samme: nyttig energi delt på tilført energi. Svaret er mellom 0 og 100 %. Får du over 100 %, har du glemt en energikilde eller regnet feil.", f: F.steg([R`\eta=\frac{E_{\text{nyttig}}}{E_{\text{tilført}}}`, R`\eta=\frac{3\,\text{J}}{8\,\text{J}}=0{,}375\approx 38\,\%`]) },
    { t: "En **varmepumpe** gir gjerne 3 kWh varme for hver kWh strøm. Er det brudd på loven? Nei. To av de tre kommer fra lufta ute. Strømmen brukes til å **flytte** varmen. Derfor sier vi **varmefaktor**, ikke virkningsgrad. Trykk på delene. Installasjonen gjøres av fagfolk: Kuldemediet krever sertifikat, og det elektriske krever elektriker.", f: F.bilde("varmepumpe", { utforsk: true }) },
    { t: "Hvor går energien i en bolig? I en norsk undersøkelse gikk omtrent 60 % av strømmen til å varme rommene, 20 % til varmtvann og 20 % til lys og utstyr. Da vet du hvor det er mest å hente.", f: F.soyler([["Rom-\nvarme", 60], ["Varmt-\nvann", 20], ["Lys og\nutstyr", 20]], { over: true, enhet: "%" }) },
    { t: "Rekkefølgen betyr noe: **1.** Minsk behovet: isoler, tett, og ikke varm rom ingen bruker. **2.** Ta vare på varmen: varmegjenvinner i ventilasjonen. **3.** Bruk effektivt utstyr: varmepumpe, LED, sparedusj. **4.** Styr: tidsur og termostat. Da slipper du å kjøpe en stor varmepumpe til et utett hus.", f: F.flyt(["Minsk behovet", "Gjenvinn varmen", "Effektivt utstyr", "Styring"], { d: 0 }) },
    { t: "Så må du **vurdere**: Hva koster tiltaket, hva sparer det, hvor lenge varer det, og hva har det kostet naturen å lage det? Et verneverdig hus kan heller ikke bygges om hvordan som helst. Tiltak med kort tilbakebetalingstid tas ofte først." }
  ],
  Q: `
1 # Hva sier loven om **energibevaring**? # Energi kan ikke bli borte # Energi blir brukt opp når vi slår av lyset | Energi kan lages i en generator av ingenting | Energi finnes bare i strøm # Energien går over i andre former, og til slutt blir det meste til varme i omgivelsene.
1 # Hvilken energiovergang skjer i en panelovn? # Elektrisk energi til varme # Varme til elektrisk energi|Lys til bevegelse|Bevegelse til lyd # Nesten all energien blir til varme i rommet.
1 # Hva bruker en vanlig norsk bolig mest strøm til? # Å varme rommene # Lading av mobiler|Lys|TV # Romvarme sto for omtrent 60 % i undersøkelsen. # Finn den høyeste søylen. # hus
12 # Hva betyr **virkningsgrad**? # Hvor stor del av energien som gjør nytte # Hvor mye energi apparatet bruker på en time | Hvor lenge apparatet varer | Hvor varmt apparatet blir utenpå # Virkningsgrad er nyttig energi delt på tilført energi.
2 # Hvilken pære er mest energieffektiv? # LED-pæra, for den bruker minst til samme lys # Glødepæra, for den gir mest varme|De er like, for de gir like mye lys|Ingen av dem, for begge blir varme # LED-pæra får 3 J lys av 8 J, glødepæra får 3 J av 60 J. # Se hvor mye som går inn. # virk
2 # Hvor kommer det meste av varmen fra i en varmepumpe? # Fra lufta ute # Fra strømmen i stikkontakten ~ Den driver kompressoren og gir omtrent en tredel.|Fra veggen i stua|Fra vifta # Av 3 kWh varme kommer rundt 2 kWh fra uteluften. # Følg varmen inn i røret. # vp
2 # Hvilke tiltak sparer energi uten å kjøpe nytt utstyr? # Senke temperaturen om natta|Kortere dusj # Sette inn varmepumpe|Bytte vinduer # Vaner koster ingenting. De store investeringene kommer etterpå.
2 # Hva gjør en **varmegjenvinner** i ventilasjonen? # Varmer opp frisk luft med varmen i den brukte # Lager ny luft av den gamle, så ingenting må hentes inn utenfra | Slår av ovnene når det blir for varmt inne | Kjøler ned rommet om vinteren # De to luftstrømmene blandes ikke, men varmen går over fra den ene til den andre.
23 # Hvilket tiltak i tabellen har **kortest** tilbakebetalingstid? # Tette sprekker # Isolere loftet ~ 30 000 : 5 000 = 6 år.|Nye vinduer ~ 25 år.|Varmepumpe ~ 28 000 : 7 000 = 4 år. # 2 000 : 1 000 = 2 år. # Del prisen på det du sparer per år. # tiltak
3 # En vifteovn, en panelovn og en oljefylt ovn er alle på 1 000 W. Hvilken gir mest varme på en time? # De gir like mye # Vifteovnen|Panelovnen|Den oljefylte # All strømmen blir til varme i alle tre: 1 kWh. De fordeler bare varmen på ulike måter.
3 # Hvorfor er det feil å si at en varmepumpe har virkningsgrad på 300 %? # Den henter også energi fra uteluften # Den lager energi av ingenting, og det har ikke noe navn | Den bruker mer strøm enn det står på merkelappen | Den virker bare om sommeren # Regner vi med all energien som går inn, blir det aldri over 100 %. Derfor brukes ordet varmefaktor.
3 # Hvorfor bør et utett hus tettes **før** det kjøpes varmepumpe? # Da kan du klare deg med en mindre pumpe # Varmepumper virker ikke i hus med sprekker | Pumpa må ha helt stille luft for å starte | Tetting er forbudt når pumpa er montert # Når behovet er lavere, holder det med mindre effekt, og du sparer energi uansett hvordan du varmer.
3 # En lyspære lyser i et kjølerom. Hvorfor koster den mer enn strømmen til selve pæra? # Kjøleanlegget må fjerne varmen fra pæra # Lys går saktere i kald luft | Pæra bruker mer strøm når det er kaldt | Kjølerom har dyrere strøm # All energien blir varme til slutt. Derfor er LED og bryter med føler ekstra lurt der.
34 # Hvem skal koble til en ny gulvvarme på badet? # Et registrert elektrofirma # Den i huset som er flinkest med verktøy|Flisleggeren, siden den ligger under flisene|Hvem som helst, bare strømmen er av # Fast elektrisk installasjon skal gjøres av fagfolk. Feil kan gi støt og brann. Flisleggeren og elektrikeren må samarbeide.
4 # En skole står med full varme og ventilasjon hele natta. Hvilket tiltak er trolig mest lønnsomt? # Styring som senker varme og ventilasjon når skolen er tom # Bytte ut alle radiatorene med større | Male taket hvitt inne i alle klasserommene | Sette opp en plakat om å spare strøm i kjelleren # Styring er billig sammenlignet med ombygging, og virker hver natt og helg.
4 # En huseier har strømovner og får tilbud om solceller på taket. Hva bør undersøkes først? # Om huset kan bruke mindre energi # Om naboen har fått solceller|Om sola skinner i dag|Hvilken farge panelene har # Den billigste kilowattimen er ofte den du ikke bruker. Deretter regner du på solcellene, som gir mest om sommeren.
4 # Et verneverdig trehus trekker kaldt. Hvilket tiltak passer best med vernet? # Tettelister og isolering av loftet # Bytte alle vinduene med plastvinduer | Kle huset med blikk utenpå | Rive ytterveggen og bygge ny # Det synes ikke utenfra og kan gjøres om igjen. Spør kulturminneforvaltningen før noe utvendig endres.
45 # LED-lys gir mindre varme enn gamle pærer. Hva skjer med oppvarmingen i et rom om vinteren når alle pærer byttes? # Ovnen må gi litt mer varme # Rommet blir varmere av seg selv | Ingenting, for lys gir ikke varme | Ovnen kan slås helt av # Noe av varmen kom fra pærene. Likevel sparer du når det er varmt ute, i kjølte rom, og når varmen kommer fra varmepumpe.
5 # Et hus brukte 20 000 kWh i 2024 og 18 000 kWh i 2025, etter at loftet ble isolert. Hva må du sjekke før du sier at isolasjonen sparte 2 000 kWh? # Om vinteren 2025 var mildere # Om loftet er malt i samme farge | Hvor mange trapper huset har | Om strømmen kom fra vannkraft # Forbruket følger været og hvor mange som bor der. Energirådgivere retter tallene for temperatur før de sammenligner.
5 # En annonse sier: «Ny ovn sparer 50 % strøm!» Ovnen er en vanlig elektrisk ovn på 1 000 W med styring. Når kan det være sant? # Når styringen senker varmen mye av døgnet # Når ovnen lager mer varme enn strøm ~ Det går ikke, for energien må komme et sted fra. | Når ovnen er tyngre enn den gamle | Når ovnen er hvit og blank # Ovnen gir ikke mer varme per kWh enn andre. Det er lavere temperatur og kortere tid som sparer.
5 # To tiltak sparer like mye energi. A er en maskin som må byttes etter 10 år. B er isolasjon som varer i 50 år. Hva er den beste begrunnelsen for B? # Den trenger ingen utskiftning og har ingen bevegelige deler # Den er alltid billigst å kjøpe|Den er lettere å se for naboene|Isolasjon lager varme, og det gjør ikke maskinen # Se på hele levetiden. B gir også mindre avfall og vedlikehold.`,
  P: `
1 # Energi går over fra én form til en annen. # Energi blir borte når vi bruker den.
1 # LED bruker mindre strøm enn glødepærer til samme lys. # Glødepærer bruker mindre strøm enn LED til samme lys.
2 # En varmepumpe flytter varme. # En varmepumpe lager energi av ingenting.
2 # Virkningsgraden kan aldri være over 100 %. # En god maskin kan ha virkningsgrad på 150 %.
3 # Alle panelovner på 1 000 W gir like mye varme. # En dyr panelovn gir mer varme per kilowattime.
3 # Det lønner seg ofte å minske behovet først. # Det lønner seg alltid å kjøpe den største varmepumpa.
4 # Varmegjenvinning tar vare på varmen i brukt luft. # Varmegjenvinning blander skitten og ren luft.
4 # Tiltakets levetid påvirker hvor lønnsomt det er. # Bare prisen avgjør om et tiltak er lønnsomt.
5 # Forbruket må rettes for været når du sammenligner år. # Mindre strøm brukt i år betyr alltid at tiltaket virket.`,
  B: `
1 # energiovergang # at energi går fra én form til en annen # =
1 # energibevaring # at energi verken kan lages eller bli borte # =
2 # virkningsgrad # nyttig energi delt på tilført energi # =
2 # varmepumpe # maskin som flytter varme fra et kaldt sted til et varmere # =
3 # varmefaktor # hvor mange kWh varme du får per kWh strøm # =|COP
3 # varmegjenvinner # apparat som varmer frisk luft med varmen fra brukt luft # =
4 # energiøkonomisering # å bruke mindre energi til samme nytte # =|enøk
4 # etterisolering # å legge mer isolasjon i et hus som alt står # =|etterisolere`,
  R: `
23 # Følg varmen gjennom varmepumpa. Sett i rekkefølge. # Kald væske tar opp varme ute | Væska blir til gass | Kompressoren presser gassen sammen, så den blir varm | Gassen gir varmen til rommet | Trykket slippes ned, og væska blir kald igjen # Slik flyttes varme fra kaldt til varmt. Det går bare fordi kompressoren bruker strøm.
45 # I hvilken rekkefølge bør energitiltakene i et gammelt hus vanligvis vurderes? # Finne ut hvor varmen blir borte | Tette og isolere | Gjenvinne varmen fra brukt luft | Velge varmekilde til det som mangler # Først minsker du behovet. Da kan varmekilden være mindre og billigere.`,
  A: `
12 # Koble apparatet til energiovergangen. # panelovn = elektrisk energi til varme | vedovn = kjemisk energi til varme | solcelle = strålingsenergi til elektrisk energi | drill = elektrisk energi til bevegelse #
345 # Koble tiltaket til hvorfor det virker. # LED = mer av energien blir til lys | tettelister = mindre varm luft siver ut | sparedusj = mindre vann må varmes | nattsenking = mindre forskjell mellom inne og ute | varmegjenvinner = varmen i brukt luft tas vare på #`,
  Y: `
23 # En varmepumpe med varmefaktor 3 gir [3 kWh|1 kWh|9 kWh] varme av 1 kWh strøm. De [2 kWh|3 kWh|0 kWh] som ikke er strøm, kommer fra uteluften. # 3 − 1 = 2.
45 # En motor får 500 J og gir 400 J bevegelse. Virkningsgraden er [80 %|125 %|20 %]. De siste [100 J|400 J|900 J] er blitt til varme. # 400 : 500 = 0,80.`,
  M: `
34 # Trykk på det som er **galt** i selgerens tekst. # Varmepumpa bruker strøm til kompressoren. | *Den lager gratis energi av ingenting. | Den henter varme fra uteluften. | *Den virker like godt uansett hvor kaldt det er. # Energi kan ikke lages, og varmefaktoren går ned når det er veldig kaldt ute.`,
  S: [{ g: "123", sp: "Hva blir den elektriske energien **mest** brukt til?", k: ["Varme", "Lys", "Bevegelse"], hint: "Hva har du apparatet for?", t: `
0 # Kokeplate
0 # Varmtvannstank
0 # Hårføner # den har også en vifte
0 # Panelovn
1 # LED-lampe
1 # Arbeidslampe
2 # Drill
2 # Heis
2 # Ventilasjonsvifte
2 # Sirkelsag` },
    { g: "345", sp: "Hva slags tiltak er dette?", k: ["Minske behovet", "Mer effektivt utstyr", "Styring"], hint: "Slipper huset ut mindre, gjør utstyret samme jobb med mindre, eller er det på til riktig tid?", t: `
0 # Isolere loftet
0 # Tette rundt dører
0 # Vinduer med lavere U-verdi
1 # Bytte glødepærer med LED
1 # Bytte panelovn med varmepumpe
1 # Ny motor med høyere virkningsgrad
2 # Tidsur på ventilasjonen
2 # Lys som slår seg av når rommet er tomt
2 # Termostat som senker varmen om natta` }],
  X: [[123, .7, paaBilde("varmepumpe")],
    [345, 1.4, r => { const [ting, ut, n] = r.av([["En elmotor", "bevegelse", [80, 85, 90, 95]], ["En LED-lampe", "lys", [30, 35, 40]], ["En pelletskjele", "varme til huset", [70, 80, 85]], ["En vedovn", "varme til rommet", [65, 75, 80]]]), e = r.av(n), inn = r.av([200, 400, 500, 800, 1200]), nyt = inn * e / 100; return r.sjanse(.5) ? regn1(`${ting} får tilført ${tall(inn)} kJ og gir ${tall(nyt)} kJ ${ut}. Hva er virkningsgraden?`, e, "%", [R`\eta=\frac{${tall(nyt)}\,\text{kJ}}{${tall(inn)}\,\text{kJ}}=${tall(e / 100)}=${e}\,\%`], { eks: true, feil: [[inn / nyt * 100, "Snu brøken: nyttig delt på tilført."], [100 - e, "Det er den delen som ikke gjorde nytte."]] }) : regn1(`${ting} har virkningsgrad ${e} % og får tilført ${tall(inn)} kJ. Hvor mye blir til ${ut}?`, nyt, "kJ", [R`E_{\text{nyttig}}=\eta\cdot E_{\text{tilført}}`, R`E=${tall(e / 100)}\cdot ${tall(inn)}\,\text{kJ}=${tall(nyt)}\,\text{kJ}`], { eks: true, feil: [[inn - nyt, "Det er tapet. Gang med virkningsgraden."]] }); }],
    [345, 1.1, r => { const f = r.av([2.5, 3, 4]), v = r.av([6000, 9000, 12000]), s = v / f; return r.sjanse(.5) ? regn1(`Et hus trenger ${tall(v)} kWh varme i året. En varmepumpe har varmefaktor ${tall(f)}. Hvor mye strøm bruker den?`, s, "kWh", [R`E_{\text{strøm}}=\frac{${tall(v)}\,\text{kWh}}{${tall(f)}}=${tall(s)}\,\text{kWh}`], { eks: true, feil: [[v * f, "Pumpa trenger mindre strøm enn varmen den gir. Del i stedet."]] }) : regn1(`Et hus trenger ${tall(v)} kWh varme i året. Hvor mye strøm **sparer** en varmepumpe med varmefaktor ${tall(f)} sammenlignet med panelovner?`, v - s, "kWh", [R`\text{varmepumpe: }\frac{${tall(v)}}{${tall(f)}}=${tall(s)}\,\text{kWh}`, R`${tall(v)}-${tall(s)}=${tall(v - s)}\,\text{kWh}`], { eks: true, feil: [[s, "Det er strømmen pumpa bruker. Hvor mye mindre er det enn med ovner?"]], hint: "Panelovner trenger like mange kWh strøm som varmen de gir." }); }]],
  rask: `
Energi kan ikke # bli borte # skifte form|lagres|måles
Nyttig delt på tilført # virkningsgrad # effekt|spenning|varmetap
Flytter varme inn fra ute # varmepumpe # panelovn|sikring|solcelle
Får 100 J, gir 60 J nytte # 60 % # 40 %|160 %|6 %
Bør gjøres før varmepumpe # tette og isolere # male|bytte gulv|kjøpe solceller
Mest strøm i en bolig går til # romvarme # TV|lys|lading`
});

/* ============================== 6. ELEKTRISK ENERGI (elektro og datateknologi, teknologi- og industrifag) ============================== */
// Strømnettet fra kraftverk til hus, med nummer 1 til 5. navn viser listen under, spor setter spørsmålstegn på en del
const NETT = [["kraftverk", "Lager vekselstrøm med noen tusen volt."], ["transformator opp", "Hever spenningen, så strømmen i ledningen blir mindre."], ["høyspentledning", "Frakter energien langt. I hovedlinjene er spenningen 300 000 til 420 000 volt."], ["transformator ned", "Senker spenningen i flere steg, til den passer for hus og verksted."], ["hus og verksted", "Får 230 volt i stikkontakten, og ofte 400 volt til store maskiner."]];
const nett = ({ navn = true, spor = -1 } = {}) => {
  const x = [34, 100, 170, 240, 306], y = 74, S = 'stroke="#1d1a2f" stroke-width="2"', trafo = (a, s) => `<circle cx="${a - 8 * s}" cy="${y}" r="${s > 0 ? 13 : 18}" fill="none" stroke="#d9730d" stroke-width="3"/><circle cx="${a + 10 * s}" cy="${y}" r="${s > 0 ? 18 : 13}" fill="none" stroke="#2f6fd6" stroke-width="3"/>`;
  let ut = F.linje(54, y, 80, y, { b: 3 }) + F.linje(126, y - 26, 214, y - 26, { b: 2.5 }) + F.linje(126, y - 26, 122, y - 10, { b: 2.5 }) + F.linje(214, y - 26, 218, y - 10, { b: 2.5 }) + F.linje(260, y, 288, y, { b: 3 });
  ut += `<rect x="14" y="54" width="40" height="42" rx="3" fill="#cfd6e4" ${S}/><path d="M36 58l-10 18h8l-4 16 14-21h-9l5-13z" fill="#ffb21c" stroke="#1d1a2f" stroke-width="1.2"/>` + trafo(100, 1) + `<path d="M158 112L170 40L182 112M162 92H178M165 72H175M152 48H188" fill="none" stroke="#5b6480" stroke-width="3" stroke-linejoin="round"/>` + trafo(240, -1) + `<path d="M284 74L306 52L328 74V102H284Z" fill="#f3e3c8" ${S} stroke-linejoin="round"/><rect x="299" y="82" width="14" height="20" fill="#a8703c" ${S}/>`;
  x.forEach((a, i) => { ut += `<circle cx="${a}" cy="18" r="11" fill="${i === spor ? "#ffd23f" : "#fff"}" stroke="#1d1a2f" stroke-width="1.5"/><text x="${a}" y="23" font-size="14" font-weight="800" text-anchor="middle" fill="#1d1a2f">${i === spor ? "?" : i + 1}</text>`; });
  if (navn) NETT.forEach((v, i) => { ut += F.tx(i % 2 ? 182 : 12, 138 + (i >> 1) * 20, `${i + 1} ${v[0]}`, { s: 14, a: "start" }); });
  return F.svg(340, navn ? 188 : 120, ut, { alt: "Strømnettet i fem deler, fra venstre til høyre" + (navn ? ": " + NETT.map(v => v[0]).join(", ") : ""), maks: 430 });
};

yf({
  id: "effekt", kap: "Elektrisk energi", navn: "Effekt og energi", ikon: "⚡", om: "Elektro og datateknologi. Watt, kilowattimer, strømpris og energieffektive løsninger i bygg.",
  tips: "Effekt er hvor fort energien brukes. Energi er effekt ganger tid.",
  F: { app: () => F.tabell([["Apparat", "Effekt", "Tid per dag"], ["Varmtvannstank", "2 000 W", "4 h"], ["Kjøleskap", "100 W", "8 h (går av og på)"], ["LED-lys, hele huset", "60 W", "5 h"], ["Ruter", "10 W", "24 h"]]), last: () => F.soyler([["kl. 6", 2], ["kl. 8", 7], ["kl. 12", 3], ["kl. 17", 9], ["kl. 23", 2]], { over: true, enhet: "kW" }) },
  forklar: () => [
    { t: "To ord blandes ofte: **effekt** og **energi**. Tenk på en vannkran. Effekten er hvor mye som renner per sekund. Energien er hvor mye som har rent ut til slutt. En sterk stråle i kort tid kan gi like mye som en svak stråle lenge." },
    { t: "**Effekt** (P) måles i **watt** (W). 1 W er 1 joule per sekund. Effekten er spenningen ganger strømmen. Spenningen (U) er det som dytter, og måles i volt. Strømmen (I) er hvor mye ladning som går, og måles i ampere.", f: F.steg([R`P=U\cdot I`, R`P=230\,\text{V}\cdot 10\,\text{A}`, R`P=2\,300\,\text{W}`]) },
    { t: "**Elektrisk energi** (E) er effekt ganger tid. I bygg bruker vi **kilowattimer** (kWh): 1 kW i 1 time. Husk å gjøre watt om til kilowatt ved å dele på 1000.", f: F.steg([R`E=P\cdot t`, R`E=2\,\text{kW}\cdot 3\,\text{h}=6\,\text{kWh}`, R`1\,\text{kWh}=3\,600\,000\,\text{J}`]) },
    { t: "Strømregningen har to slags kostnader. Du betaler for **energien** (kWh), og i **nettleien** er det ofte også et ledd for hvor høy **effekt** du bruker på det meste. Da kan det lønne seg å ikke lade bilen, dusje og steke samtidig.", f: F.soyler([["kl. 6", 2], ["kl. 8", 7], ["kl. 12", 3], ["kl. 17", 9], ["kl. 23", 2]], { over: true, enhet: "kW" }) },
    { t: "I et bygg fordeles strømmen fra sikringsskapet. Trykk på delene. Måleren registrerer kilowattimene, og hver kurs har sin egen sikring. **Alt arbeid på faste installasjoner krever elektriker.** Det du kan gjøre selv, er for eksempel å bytte lyspære og sette på et støpsel riktig.", f: F.bilde("sikring", { utforsk: true }) },
    { t: "**Energieffektive løsninger** gir samme nytte med mindre energi: LED, varmepumpe, motorer med turtallsstyring, og lys som slår seg av selv. Først ser du etter det som har **høy effekt og går lenge**. En ruter på 10 W som står på hele året, bruker faktisk omtrent 88 kWh.", f: F.tabell([["Før", "Etter", "Spart"], ["halogen 50 W", "LED 6 W", "88 %"], ["vifte på full fart", "behovsstyrt vifte", "ofte halvparten eller mer"], ["panelovn 1 000 W", "varmepumpe 350 W", "ca. 65 %"]]) },
    { t: "En vifte er et godt eksempel på hvorfor **styring** lønner seg. Går den på halv fart, trenger den i teorien bare en åttedel av effekten. Derfor er en vifte som følger behovet, mye bedre enn en som står på fullt med et halvstengt spjeld." }
  ],
  Q: `
1 # Hvilken enhet har **effekt**? # Watt # Volt ~ Det er spenning.|Ampere ~ Det er strøm.|Kilowattime ~ Det er energi. # Effekt er energi per tid: 1 W er 1 joule per sekund.
1 # Hva måler strømmåleren i sikringsskapet? # Energi i kilowattimer # Motstanden i ledningene|Temperaturen i skapet|Farten på elektronene # Regningen bygger på hvor mange kilowattimer du har brukt.
1 # Hvem skal montere en ny fast stikkontakt? # En elektriker fra et registrert firma # Den som eier huset ~ Det er ikke lov uten fagbrev og registrert firma.|En snekker|Den som selger kontakten # Feil på faste installasjoner kan gi støt og brann.
12 # Hvilken formel gir elektrisk energi? # Effekt ganger tid # Spenning delt på tid|Strøm delt på effekt|Effekt delt på tid ~ Da blir svaret mindre jo lenger du bruker apparatet, og det stemmer ikke. # E = P · t. Dobbelt så lang tid gir dobbelt så mye energi.
2 # Hvilket apparat i tabellen bruker mest energi per dag? # Varmtvannstanken # Kjøleskapet|LED-lyset|Ruteren # 2 kW i 4 timer er 8 kWh. De andre bruker under 1 kWh hver. # Gang effekten med tiden. # app
2 # Når på dagen er effekten høyest i dette huset? # Klokka 17 # Klokka 8|Klokka 12|Klokka 23 # Da er det 9 kW. Mange lager middag, dusjer og lader bilen på samme tid. # Finn den høyeste søylen. # last
2 # En bormaskin er merket 230 V og 750 W. Hva betyr 750 W? # Hvor mye energi den bruker per sekund ved full belastning # Hvor lenge den kan gå før motoren må få hvile | Hvor mye den veier med batteri | Hvor mange omdreininger den gjør # 750 W er 750 J hvert sekund.
2 # Hvilke tiltak senker **effekttoppen** i et hus? # Lade bilen om natta|Styre varmtvannstanken til andre tider # Slå på alt samtidig|Bytte til lengre ledninger # Du bruker like mye energi, men sprer den ut i tid.
23 # Hvorfor er LED mer energieffektivt enn halogen? # En større del av energien blir til lys # LED bruker høyere spenning|LED har lengre ledning|LED lager energi av varmen i rommet # Halogenpærer gir mest varme. LED gir samme lys med en brøkdel av effekten.
3 # En vannkoker på 2 000 W bruker 3 minutter. En på 1 000 W bruker 6 minutter på det samme vannet. Hvilken bruker mest energi? # Omtrent like mye # Den på 2 000 W|Den på 1 000 W|Det går ikke an å si noe # 2 000 W i 180 s er 360 000 J, og 1 000 W i 360 s er det samme. Den langsomme mister litt mer varme på veien.
3 # Hvorfor kan nettselskapet ta betalt for høy effekt? # Nettet må bygges stort nok til å tåle timene da alle bruker mest # Strøm er tyngre når mange bruker den | Effekt sliter ut måleren i hvert enkelt hus | Høy effekt gjør strømmen skitten # Bruker alle mye samtidig, trengs det tykkere kabler og større transformatorer.
3 # En vifte i et kontorbygg går på fullt hele døgnet. Hvilket tiltak sparer mest? # La den gå saktere når få er på jobb # Rengjøre utsiden av vifta | Bytte farge på luftventilene | Flytte vifta til et annet rom # Halv fart krever i teorien bare en åttedel av effekten. Behovsstyring med CO₂-føler er vanlig.
3 # Hva er galt med setningen «Ovnen bruker 1 200 watt i timen»? # Watt er allerede energi per tid # Ovner bruker volt, og ikke watt | Det skulle stått 1 200 ampere i timen | Ingenting, det er en vanlig og riktig måte å si det på # Si «ovnen har en effekt på 1 200 W» eller «ovnen bruker 1,2 kWh på en time».
34 # En kunde har ti halogenspotter på 50 W og vil bytte til LED på 6 W. Hvor mye synker effekten når alle lyser? # 440 W # 44 W ~ Det er for én pære.|500 W|60 W # 10 · (50 − 6) = 440 W. Dimmeren må også passe til LED, så spør elektrikeren.
4 # En bedrift bruker 40 kW på dagtid og 15 kW om natta, da ingen er der. Hva bør undersøkes? # Hvilke maskiner og vifter som står på om natta uten grunn # Hvorfor de bruker strøm på dagen | Om måleren er riktig malt | Hvor mange vinduer bygget har # 15 kW i 12 timer er 180 kWh hver natt. Ventilasjon, trykkluft og lys er vanlige syndere.
4 # Hvorfor er en varmepumpe en energieffektiv løsning, selv om den bruker strøm? # Den gir flere kWh varme enn den bruker strøm # Den bruker ikke strøm når det er kaldt | Den lager strøm av varmen inne | Den har lavere spenning enn en panelovn # Resten av varmen hentes ute. Energien kommer altså fra to steder.
4 # Hva er en ulempe med lys som slår seg av med bevegelsesføler? # Det kan slukke mens noen sitter helt i ro, for eksempel ved en pult # Det bruker mer strøm enn vanlige lys hele tiden | Det kan bare brukes utendørs om sommeren | Det må skrus på med en vanlig bryter hver gang # Riktig plassering og lang nok tid løser det meste. Feil innstilling gjør at folk kobler det ut.
45 # Et hus kan bruke 14 kW før hovedsikringen går. Komfyr 7 kW, varmtvann 2 kW og elbil 7 kW er på samtidig. Hva skjer trolig? # Hovedsikringen slår ut # Spenningen i huset dobles|Alt går som normalt|Bilen lader fortere # 7 + 2 + 7 = 16 kW. En ladeboks med lastbalansering senker ladingen når resten av huset trenger strøm.
5 # To fryseskap har samme størrelse. A koster 4 000 kr og bruker 300 kWh i året. B koster 5 200 kr og bruker 180 kWh. Strømmen koster 1,50 kr per kWh. Etter hvor lang tid er B billigst? # Nesten 7 år # Nesten 2 år|Omtrent 12 år|Aldri # B sparer 120 kWh, altså 180 kr per år. 1 200 : 180 ≈ 6,7 år.
5 # Du måler at en lader trekker 0,4 W uten at noe er koblet til. En kollega sier at dette er den viktigste energityven i huset. Hva svarer du? # 0,4 W hele året er bare 3,5 kWh # Du har rett, for alt som står på, bruker like mye | Laderen bruker ikke strøm når ingenting er koblet til | 0,4 W er mer enn varmtvannstanken bruker # 0,0004 kW · 8 760 h ≈ 3,5 kWh. Trekk den gjerne ut, men begynn med varme og varmtvann.
5 # Et tiltak kutter 20 % av energien, men øker effekttoppen. For hvem kan det være et problem? # Nettselskapet og de som betaler for effekt # Ingen, for mindre energi er alltid bedre | Bare den som leser av måleren hver måned | Lampene, som lyser svakere når energien går ned # Nettet må tåle toppene. Et godt tiltak ser på både energi og tidspunkt.`,
  P: `
1 # Effekt måles i watt. # Effekt måles i kilowattimer.
1 # Fast installasjon er arbeid for elektriker. # Alle kan koble en ny stikkontakt hvis de slår av strømmen.
2 # Energi er effekt ganger tid. # Energi er effekt delt på tid.
2 # 1 000 W er det samme som 1 kW. # 1 000 W er det samme som 1 kWh.
3 # Et svakt apparat som står på hele året, kan bruke mye energi. # Bare apparater med høy effekt kan bruke mye energi.
3 # To ovner med samme effekt gir like mye varme på en time. # En stor ovn gir alltid mer varme enn en liten med samme effekt.
4 # Å flytte forbruk til natta senker effekttoppen. # Å flytte forbruk til natta senker alltid energibruken.
4 # Styring kan spare mye uten å bytte maskinen. # Du må alltid kjøpe ny maskin for å spare energi.
5 # Et godt tiltak vurderes på både energi, effekt og pris. # Det holder å se på prisen når du velger tiltak.`,
  B: `
1 # effekt # hvor mye energi som brukes eller leveres per sekund # =
1 # spenning # det som driver strømmen, målt i volt # =
2 # strøm # hvor mye ladning som går forbi per sekund, målt i ampere # =
2 # kilowattime # energien som brukes når 1 kW står på i én time # =|kWh
3 # effekttopp # det høyeste forbruket på én gang i løpet av en periode # =
3 # behovsstyring # at anlegget bare gir så mye som trengs akkurat da # =
4 # lastbalansering # at ladingen senkes når resten av huset bruker mye strøm # =
4 # tomgangsforbruk # strømmen et apparat bruker uten å gjøre nytte # =|standby`,
  R: `
23 # Sett etter hvor mye energi de bruker, fra **minst** til **mest**. # LED 6 W i 10 timer | Drill 600 W i 1 time | Vannkoker 2 000 W i 1 time | Panelovn 1 000 W i 8 timer # 0,06 kWh, 0,6 kWh, 2 kWh og 8 kWh.
45 # Hvordan går du fram for å kutte energibruken i et kontorbygg? Sett i rekkefølge. # Les av forbruket time for time | Finn det som går når ingen er der | Regn ut hva hvert tiltak sparer | Gjør de billigste først | Mål på nytt # Uten måling før og etter vet du ikke om det virket.`,
  A: `
12 # Koble størrelsen til enheten. # effekt = watt | spenning = volt | strøm = ampere | energi = kilowattime | motstand = ohm #
345 # Koble tiltaket til hvorfor det sparer. # LED = mindre av energien blir varme | turtallsstyrt vifte = går bare så fort som trengs | varmepumpe = henter varme utenfra | bevegelsesføler = lyset er av når ingen er der | flytte ladingen til natta = lavere effekttopp #`,
  Y: `
23 # En ovn på 1 500 W er [1,5 kW|15 kW|0,15 kW]. Står den på i 4 timer, bruker den [6 kWh|6 kW|600 kWh]. # 1,5 kW · 4 h = 6 kWh.
45 # Øker strømmen fra 5 A til 10 A ved samme spenning, blir effekten [doblet|halvert|den samme]. Går apparatet samtidig halvparten så lenge, blir energien [den samme|doblet|firedoblet]. # Dobbelt så stor effekt i halvparten så lang tid gir lik energi.`,
  M: `
34 # Trykk på setningene der **enheten** er feil. # Varmtvannstanken er på 2 kW. | *Vi brukte 40 kW i går. | Regningen gjaldt 900 kWh. | *Spenningen i kontakten er 230 W. # Forbruket i går måles i kWh, og spenningen i volt.`,
  S: [{ g: "123", sp: "Er dette effekt eller energi?", k: ["Effekt", "Energi"], hint: "Gjelder det akkurat nå, eller summen over tid?", t: `
0 # 60 W
0 # 7,4 kW fra ladeboksen
0 # Det som står på merkeskiltet til motoren
0 # Joule per sekund
1 # 12 kWh
1 # Det strømmåleren teller opp
1 # Batteriet på 60 kWh
1 # Det huset brukte i januar` },
    { g: "345", sp: "Hva sparer tiltaket mest av?", k: ["Energi", "Effekttopp"], hint: "Blir forbruket mindre, eller blir det bare flyttet?", t: `
0 # Bytte halogen med LED
0 # Senke romtemperaturen
0 # Kortere dusj
0 # Skru av ventilasjonen når bygget er tomt
1 # Lade truckene etter hverandre, ikke samtidig
1 # La varmtvannet varmes klokka tre om natta
1 # Batteri som lades når få bruker strøm` }],
  X: [[12, .6, paaBilde("sikring")],
    [2345, 2, (r, n) => { const [t, P] = r.av([["En panelovn", [800, 1000, 1200, 1500]], ["En varmtvannstank", [2000, 3000]], ["En arbeidslampe", [50, 100, 150]], ["Et avsug", [500, 750, 1000]], ["En kompressor", [2200, 3000, 4000]]]), p = r.av(P), h = r.av([2, 4, 5, 6, 8, 10]), E = p * h / 1000; if (n > 2 && r.sjanse(.55)) { const d = r.av(p < 200 ? [20, 30, 200] : [5, 20, 30, 200]), k = r.av([1, 1.5, 2]), x = E * d * k; return regn1(`${t} på ${tall(p)} W står på ${h} timer om dagen i ${d} dager. Strømmen koster ${tall(k)} kr per kWh med nettleie. Hva koster det?`, x, "kr", [R`E=${tall(p / 1000)}\,\text{kW}\cdot ${h}\,\text{h}\cdot ${d}=${tall(+(E * d).toFixed(3))}\,\text{kWh}`, R`${tall(+(E * d).toFixed(3))}\cdot ${tall(k)}\,\text{kr}=${tall(+x.toFixed(2))}\,\text{kr}`], { eks: true, feil: [[E * k, "Det er prisen for én dag."], [x * 1000, "Gjør watt om til kilowatt først: del på 1000."]], hint: "Finn energien i kWh først, og gang med prisen." }); } return regn1(`${t} på ${tall(p)} W står på i ${h} timer. Hvor mye energi bruker den?`.replace(/^Et avsug(.*)den\?/, "Et avsug$1det?"), E, "kWh", [R`P=${tall(p)}\,\text{W}=${tall(p / 1000)}\,\text{kW}`, R`E=P\cdot t=${tall(p / 1000)}\,\text{kW}\cdot ${h}\,\text{h}=${tall(E)}\,\text{kWh}`], { eks: true, feil: [[p * h, "Det er i wattimer. Del på 1000 for å få kWh."], [p / h / 1000, "Energien er effekt **ganger** tid."]], hint: "Gjør watt om til kilowatt først." }); }],
    [345, 1, r => { const I = r.av([2, 4, 5, 8, 10, 13, 16]), P = 230 * I; return r.sjanse(.5) ? regn1(`Et apparat er koblet til 230 V, og strømmen er ${I} A. Hvor stor er effekten?`, P, "W", [R`P=U\cdot I`, R`P=230\,\text{V}\cdot ${I}\,\text{A}=${tall(P)}\,\text{W}`], { eks: true, feil: [[230 / I, "Du delte. Effekt er spenning ganger strøm."]] }) : regn1(`Et apparat på ${tall(P)} W er koblet til 230 V. Hvor stor er strømmen?`, I, "A", [R`I=\frac{P}{U}`, R`I=\frac{${tall(P)}\,\text{W}}{230\,\text{V}}=${I}\,\text{A}`], { eks: true, feil: [[P * 230, "Del effekten på spenningen."]] }); }]],
  rask: `
Effekt måles i # watt # volt|ohm|joule
Spenning måles i # volt # watt|ampere|ohm
2 kW i 3 timer # 6 kWh # 5 kWh|1,5 kWh|0,67 kWh
230 V og 10 A # 2 300 W # 240 W|23 W|220 W
Energi er effekt ganger # tid # spenning|motstand|strøm
1 500 W i kilowatt # 1,5 kW # 15 kW|150 kW|0,15 kW
Fast installasjon gjøres av # elektriker # huseier|snekker|selger`
});

yf({
  id: "belastning", kap: "Elektrisk energi", navn: "Kurser, sikringer og spenningsfall", ikon: "🔌", om: "Elektro og datateknologi, og nyttig for alle på en byggeplass. Ohms lov, belastning og trygg bruk av strøm.",
  tips: "Hvor stor blir strømmen, og tåler ledningen og sikringen det?",
  F: { skap: () => F.bilde("sikring", { navn: true }), sp: () => F.bilde("serieparallell", { navn: true }), tromm: () => F.tabell([["Kabeltrommel", "Rullet helt ut", "Rullet sammen"], ["Høyeste effekt", "3 500 W", "1 000 W"]]), tab: () => F.tabell([["Kabel, kobber", "Lengde", "Spenning ved maskinen"], ["1,5 mm²", "20 m", "223 V"], ["1,5 mm²", "50 m", "212 V"], ["2,5 mm²", "50 m", "219 V"]]) },
  forklar: () => [
    { t: "Først det viktigste: **Strøm fra nettet kan drepe.** Faste anlegg er bare for elektrikere. Men alle som bruker verktøy, må forstå hvorfor en sikring går, hvorfor en kabeltrommel blir varm, og hvorfor saga mister kraft i enden av en lang ledning." },
    { t: "**Ohms lov** binder sammen spenning, motstand og strøm. Stor motstand gir liten strøm. Dra i spenningen og motstanden i modellen, som bruker lav og ufarlig spenning, og se hva som skjer.", f: F.sim("ohm", { u: 6, r: 20 }) },
    { t: "Regn slik: Spenningen er motstanden ganger strømmen. Vet du to av dem, finner du den tredje.", f: F.steg([R`U=R\cdot I`, R`I=\frac{U}{R}=\frac{12\,\text{V}}{6\,\Omega}=2\,\text{A}`]) },
    { t: "I et bygg er alt koblet i **parallell**. Da får hvert apparat full spenning, og ett kan slås av uten at resten stopper. Men strømmene **legges sammen** i ledningen frem til sikringen. Trykk på figuren og sammenlign med serie.", f: F.bilde("serieparallell", { utforsk: true }) },
    { t: "En **sikring** bryter strømmen før ledningen blir farlig varm. En kurs på 16 A og 230 V tåler til sammen omtrent 3 700 W. To byggtørkere på 2 000 W på samme kurs er altså for mye. Går sikringen, skal du **koble fra noe**, aldri «lure» sikringen. **Jordfeilbryteren** slår ut hvis strøm går feil vei, for eksempel gjennom et menneske.", f: F.steg([R`P_{\text{maks}}=230\,\text{V}\cdot 16\,\text{A}`, R`P_{\text{maks}}=3\,680\,\text{W}`]) },
    { t: "Ledninger har også motstand. En lang og tynn kabel «spiser» noe av spenningen, så maskinen får mindre. Det heter **spenningsfall**, og energien blir til varme i kabelen. Tykkere eller kortere kabel hjelper. ρ er resistiviteten, for kobber omtrent 0,0175 Ω·mm²/m.", f: F.steg([R`\Delta U=\frac{2\cdot\rho\cdot L\cdot I}{A}`, R`\Delta U=\frac{2\cdot 0{,}0175\cdot 50\cdot 10}{2{,}5}=7\,\text{V}`]) },
    { t: "Trygg bruk: Rull **kabeltrommelen** helt ut. Ikke koble skjøteledninger etter hverandre. Ovner og andre store apparater skal rett i veggkontakten. Elbil lades med fast ladeboks montert av elektriker. Bruk aldri utstyr med skadet ledning.", f: F.tabell([["Kabeltrommel", "Rullet helt ut", "Rullet sammen"], ["Høyeste effekt", "3 500 W", "1 000 W"]]) },
    { t: "Får noen strøm i seg: **Bryt strømmen først.** Rører du personen, kan du få støt selv. Får du ikke brutt den, må du holde avstand og ringe 113. Alle som har hatt strøm gjennom kroppen, bør til lege, også når de føler seg fine. Hjerterytmen kan bli påvirket." }
  ],
  Q: `
1 # Hva gjør en sikring? # Bryter strømmen når den blir for stor # Lager strøm når nettet er nede|Øker spenningen til maskinene|Lagrer energi til natta # Sikringen beskytter ledningen mot å bli så varm at den kan ta fyr.
1 # En kollega får strøm i seg fra en maskin. Hva gjør du **først**? # Bryter strømmen # Drar i armen til kollegaen ~ Da kan du få støt selv.|Heller vann på maskinen|Ringer sjefen og venter # Slå av bryteren eller sikringen. Så ringer du 113 og hjelper.
1 # Hvordan skal en kabeltrommel ligge når du bruker mye effekt? # Rullet helt ut # Rullet stramt sammen|Under et teppe|I en bøtte så den ikke er i veien # Når den er rullet opp, slipper ikke varmen ut, og plasten kan smelte.
12 # Hva heter det som slår ut hvis det går strøm til jord, for eksempel gjennom et menneske? # Jordfeilautomat # Strømmåler|Inntakskabel|Kurs # Den merker at det går mer strøm ut enn det kommer tilbake. # Hvilken del nevner jord? # skap
2 # Hva skjer med strømmen når motstanden blir dobbelt så stor og spenningen er den samme? # Den halveres # Den dobles|Den blir den samme|Den blir borte # I = U/R. Dobbelt så stor nevner gir halvparten så stort svar.
2 # Hvorfor er stikkontaktene i et rom koblet i parallell? # Så alle får full spenning og virker hver for seg # Så strømmen blir borte når en ting slås av | Så det trengs mindre kobber enn i en vanlig seriekobling | Så sikringen aldri kan gå # I serie ville alt stoppet når ett apparat ble slått av. # Hva skjer om én pære går i stykker? # sp
2 # Se på tabellen. Hva er den største effekten du kan bruke på trommelen når den er rullet sammen? # 1 000 W # 3 500 W ~ Det er når den er rullet helt ut.|4 500 W|2 500 W # Rullet sammen blir den fort varm. Tallene står på trommelen. # Finn riktig kolonne. # tromm
2 # Hva er **riktig** når du bruker elektrisk verktøy ute på en våt byggeplass? # Bruke jordfeilvern|Sjekke ledningen for skader # Tape over en brukket ledning|Koble tre skjøteledninger etter hverandre # Vann og skadet ledning er farlig sammen. Utstyr med skade tas ut av bruk.
23 # Hvilken kabel i tabellen gir minst spenningsfall? # 1,5 mm² på 20 m # 1,5 mm² på 50 m|2,5 mm² på 50 m|De er like # Der har maskinen 223 V, altså 7 V mindre enn 230 V. Kort og tykk kabel er best. # Hvor er spenningen høyest i enden? # tab
3 # Sirkelsaga går tregt i enden av 50 meter tynn skjøteledning. Hvorfor? # Motstanden i ledningen gir spenningsfall, så saga får for lav spenning # Strømmen blir borte ut gjennom plasten | Elektronene rekker ikke fram før saga er slått av | Motoren trenger høyere frekvens når den er langt unna # Motstanden øker med lengden. Bruk kortere eller tykkere kabel.
3 # Hvorfor er det farlig å bytte en 10 A sikring med en på 16 A uten at en elektriker har vurdert det? # Ledningen er laget for 10 A og kan bli for varm før sikringen går # Apparatene får for høy spenning og går for fort | Sikringen er for stor til å få plass i skapet | Strømmåleren slutter å telle # Sikringen skal passe til tykkelsen på ledningen i veggen.
3 # Hvorfor er strøm farligere når du er våt på hendene? # Våt hud har mindre motstand, så strømmen gjennom kroppen blir større # Vann øker spenningen i kontakten | Strømmen blir kaldere av vannet | Vann gjør at sikringen slutter å virke # Det er strømmen gjennom kroppen som skader. Tørk hendene, og bruk aldri elektrisk utstyr i vann.
3 # En ledning blir varm når den er i bruk. Hva har skjedd med energien? # Den er blitt til varme i motstanden i ledningen # Den er blitt borte, siden maskinen ikke fikk den | Den er sendt tilbake til kraftverket som varme | Den er lagret i plasten til neste gang # Energi blir ikke borte, men den gjør ingen nytte der. Kjennes en ledning varm, er belastningen for stor.
34 # Sikringen på 16 A går hver gang to byggtørkere på 2 000 W står på samme kurs. Hva er riktig løsning? # Sette dem på hver sin kurs # Holde sikringen inne med tape|Bytte til en større sikring selv|Bruke en lengre skjøteledning # 4 000 W : 230 V ≈ 17 A, altså over 16 A. Fordel lasten, eller få elektriker til å vurdere anlegget.
4 # Hvorfor bruker store maskiner ofte 400 V i stedet for 230 V? # Samme effekt krever mindre strøm # 400 V er tryggere å ta på | Da trenger de ikke sikring | 400 V gir lavere energiforbruk for all slags arbeid # P = U · I. Høyere spenning gir mindre strøm, og da holder det med tynnere kabler.
4 # Et koblingspunkt i en gammel stikkontakt er blitt brunt. Hva har trolig skjedd? # Dårlig kontakt har gitt motstand og varme over lang tid # Den er blitt solbrent | Spenningen har vært for lav | Støvet i lufta har farget den # Dårlig kontakt har stor motstand på et lite sted. Slutt å bruke den, slå av kursen og kontakt elektriker.
4 # Lengden på kabelen dobles, og tverrsnittet dobles også. Hva skjer med spenningsfallet når strømmen er lik? # Det blir uendret # Det dobles|Det halveres|Det blir fire ganger så stort # Dobbelt så lang gir dobbelt så stor motstand, og dobbelt så tykk gir halvparten. Det går opp i opp.
45 # Du måler 230 V i kontakten og 209 V ved maskinen. Hvor stort er spenningsfallet i prosent? # Omtrent 9 % # Omtrent 4 %|Omtrent 21 % ~ 21 er i volt.|Omtrent 91 % # 21 : 230 ≈ 0,091. Det er høyt. Mange regner med at det helst skal være under 4 %.
5 # Jordfeilbryteren slår ut hver gang det regner. Hvilken feil passer best? # Fukt i en utelampe eller utekontakt # For mange lamper på samtidig ~ Da er det overlast, og det henger ikke sammen med regn.|For høy strømpris|For tykk kabel # Vann gjør at litt strøm finner veien til jord. Koble fra uteutstyr og kontakt elektriker.
5 # En lærling foreslår å koble to skjøteledninger etter hverandre for å nå fram til en byggtørker på 2 000 W. Hva er det beste svaret? # Vi bruker én lang og tykk nok kabel som er rullet ut # Det er greit hvis vi legger dem i skyggen | Det er greit så lenge de har samme farge | Vi tar tre, så blir det mindre strøm på hver # Hver skjøt kan gi dårlig kontakt og varme, og spenningsfallet øker.
5 # På en byggeplass går sikringen klokka sju hver morgen, men ikke ellers. Hvordan finner du årsaken? # Skrive ned alt som slås på klokka sju, legge sammen effekten og sammenligne med det sikringen tåler # Bytte sikringen til en større, og se om det hjelper en stund | Vente en uke for å se om det går over når det blir varmere | Slå på alt på en gang flere ganger til den slutter å gå # Kanskje starter varmer, kaffetrakter og kompressor samtidig. Tallene avgjør.`,
  P: `
1 # Ovner skal rett i veggkontakten. # Ovner bør kobles til med skjøteledning.
1 # Bryt strømmen før du hjelper den som har fått støt. # Dra den som har strøm i seg, bort med hendene med en gang.
2 # Stor motstand gir liten strøm. # Stor motstand gir stor strøm.
2 # Sikringen beskytter ledningen mot overoppheting. # Sikringen øker spenningen når det trengs.
3 # Strømmene i en parallellkobling legges sammen. # Strømmen er like stor i alle grenene uansett motstand.
3 # Lang og tynn kabel gir stort spenningsfall. # Lang og tynn kabel gir mindre spenningsfall enn kort og tykk.
4 # Alle som har hatt strøm gjennom kroppen, bør til lege. # Føler du deg fin etter et støt, er det alltid trygt å la være.
4 # Dårlig kontakt kan gi brann. # Dårlig kontakt gir bare litt svakere lys.
5 # En sikring som går ofte, er et varsel om en feil. # En sikring som går ofte, bør byttes til en større.`,
  B: `
1 # sikring # bryter kretsen når strømmen blir for stor # =
1 # kurs # en egen krets i bygget med sin egen sikring # =
2 # motstand # hvor vanskelig det er for strømmen å komme fram, målt i ohm # =|resistans
2 # jordfeilbryter # slår av når strøm lekker ut til jord # =|jordfeilautomat
3 # spenningsfall # spenningen som går tapt i ledningen # =
3 # overlast # at en kurs får mer strøm enn den er laget for # =
4 # tverrsnitt # arealet av lederen, målt i kvadratmillimeter # =
4 # kortslutning # at strømmen går en snarvei med nesten ingen motstand # =`,
  R: `
12 # En kollega har fått støt. Sett det du gjør, i rekkefølge. # Bryt strømmen | Rop og rist lett for å se om personen svarer | Ring 113 og sett på høyttaleren | Følg rådene du får, til hjelpen er framme # Din egen sikkerhet først. 113 hjelper deg å sjekke pusten og å starte hjerte-lunge-redning hvis det trengs.
345 # Sikringen gikk. Hva gjør du? Sett i rekkefølge. # Trekk ut støpslene på kursen | Slå på sikringen igjen | Sett i ett apparat om gangen | Merk utstyret som får sikringen til å gå # Går sikringen uten at noe er koblet til, er feilen i anlegget. Ring elektriker.`,
  A: `
12 # Koble størrelsen til instrumentet eller enheten. # strøm = amperemeter | spenning = voltmeter | motstand = ohm | effekt = watt #
345 # Koble hendelsen til den vanligste årsaken. # sikringen går når to ovner er på = overlast | jordfeilbryteren går når det regner = fukt i utstyr ute | saga er svak i enden av lang kabel = spenningsfall | stikkontakten er brun = dårlig kontakt | lampene i lenka slukner alle = seriekobling #`,
  Y: `
23 # En kurs på 10 A og 230 V tåler [2 300 W|230 W|23 000 W]. Kobler du på mer, blir det [overlast|jordfeil|spenningsfall]. # 230 V · 10 A = 2 300 W.
45 # Dobler du tverrsnittet på kabelen, blir motstanden [halvert|doblet|firedoblet]. Dobler du lengden, blir den [doblet|halvert|den samme]. # Motstanden er resistiviteten ganger lengden, delt på tverrsnittet.`,
  M: `
34 # Trykk på det som er **farlig**. # Trommelen er rullet helt ut. | *En sprekk i ledningen er tapet over. | Jordfeilbryteren er prøvd med testknappen. | *Tre skjøteledninger er koblet etter hverandre. # Skadet utstyr skal ut av bruk, og skjøter i serie gir varme.`,
  S: [{ g: "123", sp: "Kan du gjøre dette selv, eller må det være en elektriker?", k: ["Selv", "Elektriker"], hint: "Er det fast installasjon, eller noe du plugger i?", t: `
0 # Bytte en lyspære
0 # Sette på en vanlig bordlampe
0 # Slå på en sikring som har gått
0 # Teste jordfeilbryteren med testknappen
1 # Montere ladeboks til elbil
1 # Flytte en fast stikkontakt
1 # Koble ny kurs til verkstedet
1 # Koble varmekabler på badet` },
    { g: "345", sp: "Blir spenningsfallet større eller mindre?", k: ["Større", "Mindre"], hint: "Lengde, tykkelse og strøm: Hva gjør motstanden og strømmen større?", t: `
0 # Kabelen blir dobbelt så lang
0 # Du bytter til tynnere kabel
0 # Maskinen trekker mer strøm
0 # Aluminium i stedet for kobber, samme tykkelse # aluminium har høyere resistivitet
1 # Kabelen blir kortere
1 # Du bytter til tykkere kabel
1 # Samme effekt leveres ved høyere spenning
1 # To av tre maskiner slås av` }],
  X: [[12, .6, paaBilde("serieparallell", ["serie", "parallell", "delt", "knute"])],
    [2345, 1, (r, n) => { const I = r.av([.2, .3, .4, .5]), R0 = r.av([10, 15, 20, 30].filter(x => x * I <= 12)), U = +(I * R0).toFixed(2); if (n < 4 && r.sjanse(.4)) return simO("ohm", `Motstanden er ${R0} Ω. Still inn spenningen så strømmen blir ${tall(I)} A.`, { r: R0, u: U > 6 ? 1 : 12 }, { u: U }, "strom", .5 / R0 * .9, `U = R · I = ${R0} Ω · ${tall(I)} A = ${tall(U)} V.`); const k = r.hel(0, 2), Rs = r.av([12, 23, 46, 115]), i = 230 / Rs; return k === 0 ? regn1(`En motstand på ${R0} Ω er koblet til ${tall(U)} V. Hvor stor er strømmen?`, I, "A", [R`I=\frac{U}{R}=\frac{${tall(U)}\,\text{V}}{${R0}\,\Omega}=${tall(I)}\,\text{A}`], { eks: true, feil: [[U * R0, "Del spenningen på motstanden."], [R0 / U, "Snu brøken: spenning delt på motstand."]] }) : k === 1 ? regn1(`Det går ${tall(I)} A gjennom en motstand på ${R0} Ω. Hvor stor er spenningen over den?`, U, "V", [R`U=R\cdot I=${R0}\,\Omega\cdot ${tall(I)}\,\text{A}=${tall(U)}\,\text{V}`], { eks: true, feil: [[R0 / I, "Gang motstanden med strømmen."]] }) : regn1(`Varmeelementet i en maskin har motstand ${Rs} Ω. Maskinen er koblet til 230 V. Hvor stor er strømmen?`, i, "A", [R`I=\frac{230\,\text{V}}{${Rs}\,\Omega}=${sg(i)}\,\text{A}`]); }],
    [345, 1.4, (r, n) => { const S = r.av([10, 16]), m = 230 * S, l = r.trekk([["byggtørker", 2000], ["arbeidslampe", 150], ["støvsuger", 1200], ["kaffetrakter", 1000], ["vifteovn", 1500], ["kappsag", 1400], ["lader", 200]], 3), sum = l.reduce((a, x) => a + x[1], 0), i = sum / 230; if (n > 3 && r.sjanse(.4)) { const L = r.av([20, 30, 40, 50]), I = r.av([5, 8, 10, 12]), A = r.av([1.5, 2.5, 4]), d = 2 * .0175 * L * I / A; return regn1(`En kobberkabel er ${L} m lang og har tverrsnitt ${tall(A)} mm². Strømmen er ${I} A og går fram i én leder og tilbake i en annen. Resistiviteten til kobber er 0,0175 Ω·mm²/m. Hvor stort er spenningsfallet?`, d, "V", [R`\Delta U=\frac{2\cdot\rho\cdot L\cdot I}{A}`, R`\Delta U=\frac{2\cdot 0{,}0175\cdot ${L}\cdot ${I}}{${tall(A)}}=${sg(d)}\,\text{V}`], { feil: [[d / 2, "Strømmen går både fram og tilbake. Husk 2-tallet."]], hint: "Strømmen må gjennom to ledere: fram og tilbake." }); } if (r.sjanse(.5) && abs(i - S) > .4) return { type: "valg", sp: `På samme kurs (230 V, ${S} A) står: ${l.map(x => `${x[0]} ${tall(x[1])} W`).join(", ")}. Tåler kursen det?`, svar: i < S ? `Ja, strømmen er ca. ${sg(i)} A` : `Nei, strømmen er ca. ${sg(i)} A`, feil: [i < S ? `Nei, strømmen er ca. ${sg(i)} A` : `Ja, strømmen er ca. ${sg(i)} A`, `Ja, strømmen er ca. ${sg(230 / S)} A`, `Nei, strømmen er ca. ${sg(sum / 100 + 8)} A`].filter((x, k, a) => a.indexOf(x) === k && x !== (i < S ? `Ja, strømmen er ca. ${sg(i)} A` : `Nei, strømmen er ca. ${sg(i)} A`)), losning: [st("Legg sammen effektene, og del på spenningen.", R`P=${l.map(x => tall(x[1])).join("+")}=${tall(sum)}\,\text{W}`, R`I=\frac{${tall(sum)}\,\text{W}}{230\,\text{V}}=${sg(i)}\,\text{A}`), { t: `Sikringen er på ${S} A, så dette ${i < S ? "går bra" : "er for mye"}.` }] }; return regn1(`På samme kurs står: ${l.map(x => `${x[0]} ${tall(x[1])} W`).join(", ")}. Spenningen er 230 V. Hvor stor er strømmen til sammen?`, i, "A", [R`P=${l.map(x => tall(x[1])).join("+")}=${tall(sum)}\,\text{W}`, R`I=\frac{P}{U}=\frac{${tall(sum)}\,\text{W}}{230\,\text{V}}=${sg(i)}\,\text{A}`]); }]],
  rask: `
Bryter strømmen når den er for stor # sikring # måler|transformator|bryterpanel
10 A og 230 V tåler # 2 300 W # 230 W|1 000 W|3 680 W
12 V over 6 Ω gir # 2 A # 72 A|0,5 A|18 A
Alt i huset er koblet i # parallell # serie|stjerne|rekke
Tap av spenning i lang kabel # spenningsfall # jordfeil|overlast|effekttopp
Trommel med stor last skal være # rullet helt ut # sammenrullet|tildekket|våt
Først når noen har strøm i seg # bryt strømmen # dra i dem|gi vann|ring sjefen`
});

yf({
  id: "stromtyper", kap: "Elektrisk energi", navn: "Vekselstrøm og likestrøm", ikon: "〰️", om: "Elektro og datateknologi. Hvor de to strømtypene brukes, og hva det betyr for fornybar energi.",
  tips: "Går strømmen samme vei hele tiden, eller snur den?",
  F: { ac: () => F.bilde("vekselstrom", { navn: true }), gen: () => F.bilde("generator", { navn: true }), sol: () => F.bilde("solcelle", { navn: true }), virk: () => F.tabell([["Energikilde", "Virkningsgrad (omtrent)"], ["Vannkraft", "90 %"], ["Vindkraft", "40–45 %"], ["Solceller", "20–23 %"], ["Kullkraft", "35–45 %"]]) },
  forklar: () => [
    { t: "**Likestrøm** (DC) går samme vei hele tiden. Batterier og solceller gir likestrøm, og alt med elektronikk inni bruker den: mobil, LED, datamaskin. **Vekselstrøm** (AC) skifter retning hele tiden. Det er den du får i stikkontakten.", f: F.tabell([["", "Likestrøm (DC)", "Vekselstrøm (AC)"], ["Retning", "samme hele tiden", "snur 100 ganger i sekundet"], ["Kilde", "batteri, solcelle", "generator i kraftverk"], ["Brukes i", "elektronikk, elbilbatteri", "stikkontakt, store motorer"]]) },
    { t: "I Norge er **frekvensen** 50 hertz (Hz): 50 hele svingninger i sekundet. Vi sier 230 V, men det er en slags gjennomsnittsverdi (**effektivverdi**). På det høyeste er spenningen omtrent 325 V. Trykk på kurven.", f: F.bilde("vekselstrom", { utforsk: true }) },
    { t: "Vekselstrøm kommer av at noe **snurrer**. Når en spole roterer i et magnetfelt, blir det spenning i den. Det heter **induksjon**. Vann, vind eller damp får generatoren til å gå rundt.", f: F.bilde("generator", { utforsk: true }) },
    { t: "Hvorfor valgte verden vekselstrøm? Fordi en **transformator** kan heve og senke spenningen lett, og den virker bare med vekselspenning. Forholdet mellom vindingene bestemmer. Prøv modellen.", f: F.sim("transformator", { u: 230, n1: 1000, n2: 100 }) },
    { t: "Vi kan bytte fram og tilbake. En **likeretter** gjør AC om til DC, for eksempel i mobilladeren. En **vekselretter** gjør DC om til AC, for eksempel fra solcellene på taket til huset. Hver omforming gir et lite tap, ofte 2–10 %.", f: F.flyt(["Solceller: likestrøm", "Vekselretter", "Huset: vekselstrøm 230 V", "Lader (likeretter)", "Mobil: likestrøm"], { d: 0 }) },
    { t: "En **solcelle** gjør lys rett om til likestrøm, uten noe som snurrer. Trykk på delene. Solcelleanlegg på tak monteres av fagfolk, og det elektriske må kobles av elektriker, fordi panelene gir spenning så lenge det er lyst.", f: F.bilde("solcelle", { utforsk: true }) },
    { t: "**Virkningsgraden** varierer mye. Men en lav virkningsgrad er ikke alltid dårlig: Sola er gratis, så 20 % av mye sollys er nyttig. Det viktige er hvor mye **areal**, materialer og penger som går med, og om vi får energien når vi trenger den.", f: F.tabell([["Energikilde", "Virkningsgrad (omtrent)"], ["Vannkraft", "90 %"], ["Vindkraft", "40–45 %"], ["Solceller", "20–23 %"], ["Kullkraft", "35–45 %"]]) },
    { t: "I 2025 kom omtrent 90 % av norsk kraftproduksjon fra vann, 9 % fra vind og 0,2 % fra sol (SSB). Hver kilde har fordeler og ulemper. Vannkraft kan reguleres, men endrer elver. Vindkraft trenger areal, og noen steder reinbeite. Sol på tak tar lite plass, men gir minst om vinteren." }
  ],
  Q: `
1 # Hva slags strøm gir et batteri? # Likestrøm # Vekselstrøm ~ Den får du i stikkontakten.|Begge deler samtidig|Trefasestrøm # I et batteri er plusspolen alltid pluss, så strømmen går samme vei.
1 # Hvor mange hele svingninger gjør vekselstrømmen i Norge per sekund? # 50 # 230 ~ Det er spenningen i volt.|100 ~ Den snur 100 ganger, men det blir 50 hele svingninger.|1 000 # Frekvensen er 50 Hz.
1 # Hvilke apparater bruker likestrøm inni seg? # Mobil|LED-lampe|Bærbar datamaskin # Panelovn uten elektronikk # Elektronikk trenger likestrøm. En enkel varmeovn virker med begge, og får vekselstrøm fra kontakten.
12 # Hva heter det høyeste punktet på kurven for vekselspenning? # Toppverdi # Effektivverdi ~ Det er 230 V.|Periode|Frekvens # Toppverdien er omtrent 325 V. # Hva heter toppen? # ac
2 # Hva gjør en vekselretter i et solcelleanlegg? # Gjør likestrøm om til vekselstrøm # Gjør vekselstrøm om til likestrøm ~ Det er en likeretter.|Lagrer strømmen til natta|Snur panelene mot sola # Solcellene gir DC, og huset trenger AC.
2 # Hva må snurre i en generator for at det skal bli spenning? # Spolen, i et magnetfelt # Lampa|Batteriet|Ledningen ut til huset # Bevegelse i magnetfelt gir induksjon. I store kraftverk er det ofte magneten som går rundt inne i spolene. # Hvilken del ligger mellom magnetpolene? # gen
2 # Hvorfor blir mobilladeren litt varm? # Noe av energien går tapt som varme når laderen gjør vekselstrøm om til likestrøm # Den varmer opp batteriet med vilje for å lade raskere | Strømmen slites når den går gjennom en kabel | Den tar varme fra rommet for å lade mobilen # Ingen omforming har virkningsgrad på 100 %.
2 # Hva kaller vi verdien på 230 V, når spenningen egentlig varierer? # Effektivverdi # Toppverdi|Frekvens|Periode # 230 V likespenning ville gitt like mye varme. Derfor kan vi bruke 230 V når vi regner ut effekt.
23 # Hvilken energikilde i tabellen utnytter mest av energien den får inn? # Vannkraft # Vindkraft|Solceller|Kullkraft # Omtrent 90 % av energien i vannet blir til strøm. # Finn det høyeste tallet. # virk
3 # Hvorfor virker ikke en transformator med likestrøm? # Det trengs et magnetfelt som endrer seg hele tiden # Likestrøm er for svak til å gå gjennom kobber | Likestrøm finnes bare i batterier | Vindingene smelter når strømmen ikke snur # Spenning blir bare indusert når feltet endrer seg. Med likestrøm står feltet stille.
3 # Hvorfor lager solceller likestrøm? # Det elektriske feltet i cella sender elektronene én vei # Det er likestrøm i sollyset før det treffer panelet | Solcellene er laget av batterier | Panelene snurrer bare én vei # Grensesjiktet mellom n- og p-laget virker som en enveisdør for elektronene. # Se på grensesjiktet i figuren. # sol
3 # En transformator har 1 000 vindinger inn og 50 vindinger ut. Hva skjer med 230 V? # Den blir 11,5 V # Den blir 4 600 V ~ Da måtte det vært flest vindinger på utsiden.|Den blir 115 V|Den er fortsatt 230 V # 230 · 50/1 000 = 11,5 V.
3 # Hvorfor er det nyttig at vannkraft kan **reguleres**? # Da kan vannet spares og brukes når vind og sol gir lite # Da kan vi få mer regn når vi trenger det | Da trenger vi ikke strømnett mellom byene | Da blir virkningsgraden over 100 % # Vannet i magasinet venter til vi trenger det. Vind og sol kommer når de kommer.
34 # Et solcellepanel får 400 W sollys og gir 84 W. Hva er virkningsgraden? # 21 % # 84 %|4,8 %|316 % # 84 : 400 = 0,21.
4 # Et argument mot vindkraft er arealbruk. Hva er et argument **for** i samme sak? # Lite utslipp av klimagasser for hver kilowattime # Vinden blåser alltid like mye | Turbiner bråker ikke | Det trengs ikke veier for å bygge dem # En god drøfting veier klima og strømbehov mot natur, reindrift og naboer.
4 # Hvorfor er det fordelaktig å bruke likestrøm hele veien fra solceller til et batteri i huset? # Da slipper man tap i omforminger # Da blir spenningen høyere enn i nettet av seg selv | Da kan batteriet lagre vekselstrøm | Da lades batteriet om natta # Hver omforming mellom AC og DC koster noen prosent.
4 # I lange kabler under havet brukes ofte likestrøm med svært høy spenning. Hva er hovedgrunnen? # Tapene blir mindre enn med vekselstrøm # Vekselstrøm kan ikke gå i kabler|Likestrøm kan ikke brukes på land|Likestrøm trenger ikke isolasjon # Vekselstrøm i lange sjøkabler må hele tiden lade kabelen opp og ut, og det koster strøm. Kabelen mellom Norge og Tyskland er et eksempel.
45 # Et solcelleanlegg gir 900 kWh per år for hver installert kilowatt. Et hus vil ha 5 400 kWh. Hvor stort må anlegget være? # 6 kW # 0,17 kW|4 500 kW|60 kW # 5 400 : 900 = 6 kW. Hvor mye det gir, avhenger av sted, retning og skygge.
5 # Et anlegg på 10 kW ga bare 4 kW en solrik dag i juni. Hvilke forklaringer er rimelige? # Skygge på noen paneler|Smuss på panelene # Det er for varmt til at sola skinner|Likestrømmen er brukt opp # Skygge på ett panel kan dra ned flere. Retning og høy temperatur på panelene kan også senke effekten litt.
5 # En annonse sier: «Solceller med 22 % virkningsgrad er dårligere enn kullkraft med 40 %.» Hva er det beste svaret? # Tallene kan ikke brukes til å rangere miljøet, for sollys er gratis og gir ikke utslipp # Det stemmer, for høyest virkningsgrad er alltid best for klimaet, uansett hva som blir brent | Det stemmer ikke, for solceller har høyere virkningsgrad enn alle andre kilder i hele verden | Virkningsgrad betyr hvor mange år et anlegg varer, så tallene handler om noe annet # Virkningsgrad sier hvor stor del vi får ut. For kull betyr lav virkningsgrad mer brensel og mer utslipp.
5 # Du måler spenningen fra et lite solcellepanel gjennom dagen: kl. 9: 5,1 V, kl. 12: 5,9 V, kl. 15: 1,2 V. Hva bør du sjekke først? # Om noe skygget for panelet da du målte klokka 15 # Om sola er i ferd med å slukne|Om voltmeteret måler i ampere|Om panelet har brukt opp lyset # Spenningen faller lite når det er skyet, men mye i tung skygge. Skriv ned vær og skygge hver gang.`,
  P: `
1 # Stikkontakten gir vekselstrøm. # Stikkontakten gir likestrøm.
1 # Likestrøm går samme vei hele tiden. # Likestrøm snur 50 ganger i sekundet.
2 # En likeretter gjør vekselstrøm om til likestrøm. # En likeretter gjør spenningen dobbelt så høy.
2 # Generatorer virker ved induksjon. # Generatorer virker ved at magneter blir brukt opp.
3 # Transformatorer trenger vekselspenning. # Transformatorer virker best med likestrøm fra batteri.
3 # Hver omforming mellom AC og DC gir litt tap. # Å bytte mellom AC og DC gir gratis energi.
4 # Vannkraft med magasin kan reguleres etter behovet. # Solceller kan reguleres opp om natta.
4 # Alle energikilder har både fordeler og ulemper. # Fornybar energi påvirker aldri naturen.
5 # Virkningsgrad alene sier ikke hva som er best for miljøet. # Den energikilden som har høyest virkningsgrad, er alltid best.`,
  B: `
1 # likestrøm # strøm som går samme vei hele tiden # =|DC
1 # vekselstrøm # strøm som skifter retning hele tiden # =|AC
2 # frekvens # hvor mange svingninger det er per sekund, målt i hertz # =
2 # transformator # apparat som hever eller senker vekselspenning # =|trafo
3 # vekselretter # gjør likestrøm om til vekselstrøm # =|inverter
3 # likeretter # gjør vekselstrøm om til likestrøm # =
4 # induksjon # at det blir spenning i en spole når magnetfeltet endrer seg # =
4 # effektivverdi # likespenningen som ville gitt like mye varme # =`,
  R: `
12 # Følg energien fra fjellet til lampa. Sett i rekkefølge. # vann i magasinet | turbinen snurrer | generatoren lager vekselstrøm | spenningen heves | strømmen går i nettet | lampa lyser # Vannets stillingsenergi blir til bevegelse og så til elektrisk energi.
345 # Hva skjer fra sollys til kaffe? Sett i rekkefølge. # Lyset treffer solcella | Elektroner gir likestrøm | Vekselretteren lager vekselstrøm | Kaffetrakteren varmer vannet # Panelene gir DC, og stikkontakten gir AC.`,
  A: `
12 # Koble tingen til strømtypen eller jobben. # stikkontakt = 230 V vekselstrøm | bilbatteri = 12 V likestrøm | generator = lager strøm av bevegelse | solcelle = lager strøm av lys #
345 # Koble energikilden til en utfordring. # vannkraft = endrer vannføringen i elver | vindkraft på land = trenger areal og veier | solceller = gir lite om vinteren | kullkraft = store utslipp av karbondioksid | kjernekraft = avfall som er radioaktivt lenge #`,
  Y: `
23 # En mobillader gjør [vekselstrøm|likestrøm|trykkluft] om til [likestrøm|vekselstrøm|varme]. Derfor heter den en likeretter. # Batteriet i mobilen kan bare lades med likestrøm.
45 # En transformator med 200 vindinger inn og 1 000 ut [hever|senker|stopper] spenningen [fem ganger|to ganger|ti ganger]. # 1 000 : 200 = 5.`,
  M: `
45 # Trykk på argumentene som handler om **natur og areal**. # Vindkraft gir inntekter til kommunen. | *Veiene deler opp leveområdet til reinen. | Prisen på solceller har falt. | *Mindre vann i elva gjør det vanskelig for laksen. # De to andre er økonomiske argumenter.`,
  S: [{ g: "123", sp: "Er det likestrøm eller vekselstrøm?", k: ["Likestrøm", "Vekselstrøm"], hint: "Batteri og solcelle, eller nettet?", t: `
0 # Batteriet i en drill
0 # Et solcellepanel
0 # USB-kabelen til mobilen
0 # Startbatteriet i en bil
1 # Stikkontakten på veggen
1 # Ledningene i kraftnettet over land
1 # Rett ut av en generator i et vannkraftverk
1 # 400 V-kontakten på verkstedet` },
    { g: "345", sp: "Er dette en fordel eller en ulempe med solceller på tak?", k: ["Fordel", "Ulempe"], hint: "Gjør det valget lettere eller vanskeligere?", t: `
0 # Tar ikke ekstra areal i naturen
0 # Ingen bevegelige deler
0 # Kan dekke noe av forbruket i eget hus
0 # Lite vedlikehold
1 # Gir minst når vi bruker mest, om vinteren
1 # Høy pris i starten
1 # Krever energi og metaller å lage
1 # Skygge gir mindre strøm` }],
  X: [[123, .6, paaBilde("generator")], [234, .5, paaBilde("vekselstrom", ["topp", "effektiv", "periode", "snur"])], [345, .4, paaBilde("solcelle", ["glass", "n", "p", "felt", "kontakt", "elektron"])],
    [345, 1.4, (r, n) => { const N1 = r.av([200, 400, 500, 1000]), N2 = r.av([50, 100, 200, 250]), U = r.av([230, 200, 100, 120]), x = U * N2 / N1; if (r.sjanse(.35)) return simO("transformator", `Du har ${U} V inn og ${N1} vindinger på primærsiden. Still inn sekundærsiden så du får omtrent ${sg(x, 3)} V ut.`, { u: U, n1: N1, n2: N2 > 500 ? 50 : 1000 }, { n2: N2 }, "ut", U / N1 * 20, `Spenningen ut er ${U} V · ${N2}/${tall(N1)} = ${sg(x, 3)} V. Du trenger ${N2} vindinger.`); return regn1(`En transformator har ${tall(N1)} vindinger på primærsiden og ${N2} på sekundærsiden. Spenningen inn er ${U} V vekselspenning. Hva er spenningen ut?`, x, "V", [R`\frac{U_2}{U_1}=\frac{N_2}{N_1}`, R`U_2=${U}\,\text{V}\cdot\frac{${N2}}{${tall(N1)}}=${sg(x)}\,\text{V}`], { feil: [[U * N1 / N2, "Du snudde brøken. Flere vindinger ut gir høyere spenning, og færre gir lavere."]] }); }],
    [345, 1, r => { const [k, l] = r.av([["et solcelleanlegg", [18, 20, 21, 22]], ["en vindturbin", [40, 42, 45]], ["et vannkraftverk", [88, 90, 92]]]), e = r.av(l), inn = r.av([200, 500, 1000, 2000, 5000]), ut = inn * e / 100, en = k === "et solcelleanlegg" ? "W" : "kW"; return r.sjanse(.5) ? regn1(`${stor(k)} får inn ${tall(inn)} ${en} og gir ${tall(ut)} ${en} elektrisk effekt. Hva er virkningsgraden?`, e, "%", [R`\eta=\frac{P_{\text{ut}}}{P_{\text{inn}}}=\frac{${tall(ut)}}{${tall(inn)}}=${e}\,\%`], { eks: true, feil: [[100 - e, "Det er tapet."]] }) : regn1(`${stor(k)} får inn ${tall(inn)} ${en} og har virkningsgrad ${e} %. Hvor stor er den elektriske effekten ut?`, ut, en, [R`P_{\text{ut}}=\eta\cdot P_{\text{inn}}=${tall(e / 100)}\cdot ${tall(inn)}=${tall(ut)}\,\text{${en}}`], { eks: true, feil: [[inn - ut, "Det er det som går tapt."]] }); }]],
  rask: `
Batteri gir # likestrøm # vekselstrøm|trefase|induksjon
Stikkontakten gir # vekselstrøm # likestrøm|statisk strøm|solstrøm
Frekvensen i nettet # 50 Hz # 230 Hz|100 Hz|400 Hz
DC til AC # vekselretter # likeretter|sikring|måler
AC til DC # likeretter # vekselretter|generator|spole
Hever og senker spenning # transformator # batteri|sikring|solcelle
Størst del av norsk strøm # vannkraft # solkraft|kullkraft|kjernekraft`
});

yf({
  id: "lagring", kap: "Elektrisk energi", navn: "Lagre energi til senere", ikon: "🔋", om: "Elektro og datateknologi, og teknologi- og industrifag. Batteri, vannmagasin, hydrogen, varme og fjær.",
  tips: "Hvor mye energi kommer ut igjen, hvor lenge kan den ligge, og hva er faren?",
  F: { batt: () => F.bilde("ladebatteri", { navn: true }), hyd: () => F.bilde("hydrogenenergi", { navn: ["strom", "elek", "oks", "tank", "celle", "motor"] }), sam: () => F.tabell([["Lager", "Ut igjen (omtrent)", "Passer til"], ["Litiumbatteri", "90 %", "timer og døgn"], ["Pumpekraft", "70–80 %", "døgn til sesong"], ["Hydrogen", "en tredel til halvparten", "tung transport, lang tid"]]) },
  forklar: () => [
    { t: "Strøm må lages i samme øyeblikk som den brukes. Men sola skinner ikke om natta, og vinden tar pauser. Derfor trenger vi **energilagre**. Du har mange rundt deg: batteriet i drillen, varmtvannstanken og fjæra i en klokke." },
    { t: "Et **litiumionbatteri** lagrer energien kjemisk. Når du bruker det, går ionene gjennom væska inni og elektronene gjennom ledningen utenpå. Laderen presser dem tilbake. Trykk på delene.", f: F.bilde("ladebatteri", { utforsk: true }) },
    { t: "Prøv å lade og bruke batteriet i modellen, og følg litiumet. Batterier slites litt for hver runde. De varer lenger når de ikke blir svært varme, og ikke står helt fulle eller helt tomme lenge.", f: F.sim("litiumlading", { ladet: 70, hva: "bruk" }) },
    { t: "**Faren:** Et skadet litiumbatteri kan ta fyr, og brannen er vanskelig å slokke. Bruk riktig lader, lad på et underlag som ikke brenner, og ikke mens du sover. Er batteriet bulkete, hovent eller varmt: Slutt å bruke det, og lever det som **farlig avfall**." },
    { t: "**Vannkraft med magasin** er Norges største energilager. I et **pumpekraftverk** pumpes vannet opp igjen når det er mye billig strøm. Energien er stillingsenergi. Regnestykket viser 1 000 kg vann som er løftet 367 m.", f: F.steg([R`E=m\cdot g\cdot h`, R`E=1\,000\cdot 9{,}81\cdot 367`, R`E\approx 3{,}6\,\text{MJ}=1\,\text{kWh}`]) },
    { t: "**Hydrogen** lages ved å dele vann med strøm (elektrolyse). I en brenselcelle blir det til strøm igjen. Mer enn halvparten av energien går ofte tapt på veien, men hydrogen kan passe der batterier blir for tunge. Gassen er svært brennbar, så den krever egne regler og opplæring.", f: F.bilde("hydrogenenergi", { utforsk: true }) },
    { t: "Andre lagre er **varme** (tank, stein, borehull), **trykkluft**, **svinghjul** og **fjærer**. Hvilket som er best, kommer an på bruken. Total virkningsgrad finner du ved å gange virkningsgradene med hverandre.", f: F.steg([R`\eta=0{,}65\cdot 0{,}55`, R`\eta\approx 0{,}36=36\,\%`]) },
    { t: "Batterier trenger blant annet litium, kobber, nikkel og noen ganger kobolt. Utvinning kan skade natur og folk der gruvene er. Derfor er lang levetid, ombruk og **gjenvinning** viktig. Når du vurderer, ta med både det vi sparer og det vi må lage." }
  ],
  Q: `
1 # Hva slags energi er lagret i et batteri? # Kjemisk energi # Stillingsenergi ~ Den er i vann og ting som er høyt oppe.|Lydenergi|Kjerneenergi # Stoffene i batteriet reagerer, og da går det strøm.
1 # Hvor er energien lagret i et vannkraftverk? # I vannet høyt oppe i magasinet # I ledningene ned til byen|I generatoren mens den står stille|I turbinen # Vannet har stillingsenergi fordi det ligger høyt.
1 # Hvor leverer du et ødelagt litiumbatteri? # Som farlig avfall # I restavfallet ~ Det kan ta fyr i søppelbilen.|I plastavfallet|I matavfallet # Butikker som selger batterier, må også ta imot brukte.
12 # Hva går gjennom ledningen når batteriet brukes? # Elektroner # Litiumioner ~ De går inne i batteriet.|Atomkjerner|Luft # Elektronene går ute, og ionene går inni. # Hva er strøm i en metalltråd? # batt
2 # Hvilke av disse lagrer energi? # Varmtvannstank|Spent fjær|Vannmagasin # Stikkontakt # Kontakten leder bare strømmen videre. De andre har energi som kan brukes senere.
2 # Hva kommer ut av eksosrøret på en bil med brenselcelle? # Vanndamp # Karbondioksid|Hydrogen|Bensindamp # Hydrogen og oksygen blir til vann og strøm. # Hva går inn i brenselcella, og hva blir det til? # hyd
2 # Hvilket lager i tabellen gir mest av energien tilbake? # Litiumbatteri # Hydrogen|Pumpekraft|De er like # Omtrent 90 % kommer ut igjen. # Finn det høyeste tallet. # sam
2 # Batteriet i drillen er blitt hovent. Hva er riktig? # Slutte å bruke det og levere det inn # Stikke hull så gassen kommer ut ~ Det kan starte en brann. | Lade det en gang til for å se om det går over | Legge det i fryseren til neste dag # Et hovent batteri er skadet inni og kan ta fyr.
23 # Hvorfor bruker vi ikke bare batterier til å lagre strøm fra sommer til vinter? # Det ville kreve enormt mange batterier # Batterier virker ikke når det er sommer | Batterier kan bare lagre vekselstrøm | Loven forbyr å lagre strøm lenge # Batterier egner seg for timer og døgn. Store magasin passer bedre for lang tid.
3 # Hvorfor blir batteriet i en elbil svakere om vinteren? # Kjemien går saktere i kulde # Elektronene fryser fast i ledningen | Batteriet lekker strøm ut i snøen | Bilen blir tyngre når den er kald # Noe energi går også til å varme bilen. Rekkevidden kommer tilbake når det blir varmere.
3 # Et varmtvannslager på 200 liter varmes om natta. Hva er fordelen? # Mindre belastning på nettet om dagen # Vannet blir varmere om natta | Vannet veier mindre om natta | Det trengs ikke isolasjon # Varme er lett å lagre i vann, men tanken må være godt isolert. Tanken må også varmes til minst 70 °C jevnlig, så legionella ikke får vokse.
3 # Hvorfor er hydrogen mer aktuelt for skip enn for vanlige personbiler? # Skip trenger mye energi på lange turer # Skip kan ikke bruke strøm når de er i saltvann | Hydrogen fryser ikke på havet | Personbiler er for lette til å kjøre på hydrogen # Batterier ville blitt svært store og tunge. På korte strekninger går ferger fint på batteri.
3 # Hva er galt med setningen «Batteriet er en energikilde»? # Batteriet må først lades med energi fra noe annet # Batteriet har ingen energi, bare spenning | Batterier er alltid tomme når de er nye | Energi kan ikke være inne i ting # Et batteri er et **lager**. Kilden er for eksempel vannkraft eller sol.
34 # Et batteri på 50 kWh tar imot 55 kWh under ladingen. Hva er det nærmeste til virkningsgraden? # 91 % # 110 %|50 %|5 % # 50 : 55 ≈ 0,91. Resten ble til varme i lader og batteri.
4 # Du trenger et lager til en hytte uten strømnett, med solceller. Hva er mest praktisk? # Et batteri # Et pumpekraftverk|En hydrogentank med elektrolyse|Et svinghjul på taket # Batteriet passer til døgn og små mengder. Anlegg med høy strøm bør vurderes av elektriker.
4 # Hvilket argument taler **mot** å bygge et pumpekraftverk? # Vannstanden endres ofte og kan skade livet i vannet # Vann kan ikke pumpes oppover | Det gir lavere virkningsgrad enn å la være å lagre noe | Vannet blir ødelagt og kan ikke brukes igjen # Fordelen er at vi kan lagre mye energi og støtte vind og sol. Begge deler må veies.
4 # Hvorfor er det bedre for miljøet å bruke et gammelt elbilbatteri som lager i et bygg enn å smelte det om med en gang? # Energien som gikk med til å lage det, utnyttes lenger # Gamle batterier har mer energi enn nye | Omsmelting av batterier er forbudt i hele Europa | Batteriet blir nytt av å stå stille # Ombruk går foran gjenvinning. Kapasiteten er lavere, men bygget trenger ikke et lett batteri.
45 # Strøm går gjennom elektrolyse (70 %), trykklagring (90 %) og brenselcelle (50 %). Hva er samlet virkningsgrad? # Omtrent 32 % # Omtrent 70 %|Omtrent 210 %|Omtrent 50 % # 0,70 · 0,90 · 0,50 = 0,315. Gang, ikke legg sammen.
5 # Et verksted vil lade ti litiumbatterier om natta i et trangt trelager. Hva er den viktigste innvendingen? # Brann kan spre seg uten at noen merker det # Batteriene lader saktere i mørket | Lageret blir for kaldt av ladingen | Strømmen er dyrere om natta ~ Den er oftest billigere. # Lad der noen er til stede, på et sted som ikke brenner, med røykvarsler og avstand fra brennbare ting.
5 # En leverandør oppgir at batteriet tåler «6 000 sykluser». Det lades én gang i døgnet. Hvor lenge varer det omtrent? # Rundt 16 år # Rundt 6 år|Rundt 60 år|Rundt 1,6 år # 6 000 : 365 ≈ 16,4. Batteriet virker fortsatt etterpå, men har mistet noe av kapasiteten.
5 # En fergerute tar 20 minutter og går 30 ganger i døgnet. Hvilken løsning er best begrunnet? # Batteri, fordi turene er korte og den kan lade ved kai # Hydrogen, fordi det er det nyeste|Diesel, fordi motoren finnes fra før|Svinghjul, fordi det går rundt # Batteri gir høy virkningsgrad på korte strekninger. Kaia må ha nok effekt til hurtiglading.`,
  P: `
1 # Batterier lagrer kjemisk energi. # Batterier lager energi av ingenting.
1 # Vann høyt oppe er et energilager. # Vann kan ikke brukes til å lagre energi.
2 # Et hovent batteri skal ikke brukes. # Et hovent batteri er bare ekstra fullt.
2 # Et batteri mister litt kapasitet med årene. # Et batteri blir bedre for hver gang det lades.
3 # Batteri er best til timer og døgn, magasin til lang tid. # Batteri er best til å lagre strøm fra sommer til vinter.
3 # Hydrogen lages ved å bruke energi. # Hydrogen er en gratis energikilde som ligger klar i vannet.
4 # Samlet virkningsgrad finner du ved å gange. # Samlet virkningsgrad finner du ved å legge sammen.
4 # Utvinning av metaller til batterier påvirker natur og folk. # Batterier er helt uten virkning på miljøet.
5 # Valg av lager avhenger av mengde, tid, vekt og sikkerhet. # Det finnes ett energilager som er best til alt.`,
  B: `
1 # batteri # lagrer energi kjemisk og gir likestrøm # =
1 # magasin # kunstig eller regulert innsjø der vann spares til kraftverket # =|vannmagasin
2 # elektrolyse # å dele et stoff med strøm, for eksempel vann # =
2 # brenselcelle # lager strøm av hydrogen og oksygen # =
3 # pumpekraftverk # kraftverk som kan pumpe vannet opp igjen # =
3 # kapasitet # hvor mye energi et lager kan romme # =
4 # svinghjul # tungt hjul som lagrer bevegelsesenergi # =
4 # energitetthet # hvor mye energi det er plass til per kilo eller liter # =`,
  R: `
23 # Sett veien for hydrogen i rekkefølge. # Vindkraft gir strøm | Strømmen deler vann | Hydrogenet lagres i en tank | Brenselcella lager strøm | Motoren driver bilen # Det er mange ledd, og det går tapt energi i hvert av dem.
45 # Hvordan virker et pumpekraftverk gjennom et døgn? Sett i rekkefølge. # Strømmen er billig om natta | Pumpene løfter vannet opp i magasinet | Folk står opp, og forbruket øker | Vannet slippes ned gjennom turbinen | Kraftverket selger strøm # Kraftverket får igjen omtrent 70–80 % av energien, men til en høyere pris.`,
  A: `
12 # Koble lageret til energiformen. # vannmagasin = stillingsenergi | batteri = kjemisk energi | varmtvannstank = varme | svinghjul = bevegelsesenergi | spent fjær = elastisk energi #
345 # Koble bruken til lageret som passer best. # drill = litiumbatteri | strøm til hele landet i en tørr vinter = vannmagasin | gulvvarme fra solfangere = vanntank | nødstrøm på sykehus de første minuttene = batteri i nødstrømsanlegg | spikerpistol = trykkluft #`,
  Y: `
23 # Når batteriet brukes, blir [kjemisk|elektrisk|kinetisk] energi til [elektrisk|kjemisk|lagret] energi. Når det lades, går det motsatt vei. # Laderen må bruke litt mer energi enn batteriet får lagret.
45 # Et lager får 200 kWh inn og gir 150 kWh ut. Virkningsgraden er [75 %|50 %|133 %]. Det tapte, [50 kWh|150 kWh|350 kWh], er blitt til varme. # 150 : 200 = 0,75.`,
  M: `
34 # Trykk på det som er **utrygt** med litiumbatterier. # Drillen lades med laderen som fulgte med. | *Telefonen lades i sofaen om natta. | Brukte batterier leveres i butikken. | *Et batteri med bulk i er fortsatt i bruk. # Mykt underlag gir varme, og et skadet batteri kan ta fyr.`,
  S: [{ g: "123", sp: "Hva slags energi er lagret her?", k: ["Kjemisk", "Stilling", "Varme"], hint: "Er det stoffer som kan reagere, noe høyt oppe, eller noe varmt?", t: `
0 # Batteriet i drillen
0 # Hydrogen i en tank
0 # En sekk med ved
1 # Vann bak en demning
1 # Et lodd som er heist opp
1 # Snø høyt oppe i fjellet
2 # Vannet i varmtvannstanken
2 # Varme steiner i en badstue
2 # En kjeller med borehull som er varmet opp` },
    { g: "345", sp: "Er dette en fordel med batteri eller med hydrogen?", k: ["Batteri", "Hydrogen"], hint: "Hvem har lite tap, og hvem har mye energi per kilo?", t: `
0 # Omtrent 90 % av energien kommer ut igjen
0 # Kan lades rett fra solceller
0 # Enkelt å ha i en drill
1 # Rask påfylling av store kjøretøy
1 # Mye energi per kilo drivstoff
1 # Kan lagres lenge uten å lades ut` }],
  X: [[123, .8, paaBilde("ladebatteri")], [234, .5, paaBilde("hydrogenenergi")],
    [345, 1.3, r => { const a = r.av([60, 65, 70, 75, 80]), b = r.av([40, 50, 55, 60]), c = r.sjanse(.4) ? 90 : 0, x = a * b * (c || 100) / 10000; return regn1(`Strøm lagres som hydrogen. Elektrolysen har virkningsgrad ${a} %${c ? ", kompresjon og lagring " + c + " %," : ""} og brenselcella ${b} %. Hva er den samlede virkningsgraden?`, x, "%", [R`\eta=${tall(a / 100)}${c ? `\\cdot ${tall(c / 100)}` : ""}\cdot ${tall(b / 100)}`, R`\eta=${sg(x / 100)}=${sg(x)}\,\%`], { feil: [[(a + b) / 2, "Du tok gjennomsnittet. Virkningsgradene skal ganges."], [a + b - 100, "Virkningsgradene skal ganges, ikke legges sammen."]], hint: "Gjør prosentene om til desimaltall og gang dem." }); }],
    [345, 1.2, (r, n) => { if (r.sjanse(.5)) { const k = r.av([20, 40, 50, 60, 77]), p = r.av([2.3, 3.6, 7.4, 11]), t = k / p; return regn1(`Et batteri på ${k} kWh er tomt og skal lades med ${tall(p)} kW. Hvor lang tid tar det, hvis vi ser bort fra tap?`, t, "h", [R`t=\frac{E}{P}=\frac{${k}\,\text{kWh}}{${tall(p)}\,\text{kW}}=${sg(t)}\,\text{h}`], { feil: [[k * p, "Del energien på effekten."]] }); } const m = r.av([2000, 5000, 10000, 20000]), h = r.av([50, 100, 200, 400]), E = m * 9.81 * h / 1e6; return regn1(`Et pumpekraftverk løfter ${tall(m)} kg vann ${h} m opp. Hvor mye stillingsenergi får vannet?`, E, "MJ", [R`E=m\cdot g\cdot h=${tall(m)}\cdot 9{,}81\cdot ${h}`, R`E=${sg(E)}\,\text{MJ}`], { feil: [[m * h / 1e6, "Husk å gange med 9,81."]], hint: "Regn ut i joule først. 1 MJ er 1 000 000 J." }); }]],
  rask: `
Lagrer energi kjemisk # batteri # magasin|svinghjul|fjær
Deler vann med strøm # elektrolyse # induksjon|forbrenning|filtrering
Lager strøm av hydrogen # brenselcelle # solcelle|generator|transformator
Hovent batteri er # farlig avfall # restavfall|ekstra fullt|som nytt
40 kWh lades med 10 kW # 4 h # 400 h|0,25 h|30 h
Vann pumpes opp igjen # pumpekraftverk # vindkraftverk|varmekraftverk|solcelleanlegg`
});

yf({
  id: "overforing", kap: "Elektrisk energi", navn: "Energi på reise", ikon: "🗼", om: "Teknologi- og industrifag. Strømnett, tannhjul, hydraulikk, trykkluft og fjernvarme.",
  tips: "Hvordan kommer energien fram, og hvor mye går tapt på veien?",
  F: { nett: () => nett(), sys: () => F.tabell([["Overføring", "Virkningsgrad (omtrent)"], ["Tannhjul", "95–99 %"], ["Reim eller kjede", "90–98 %"], ["Hydraulikk", "70–85 %"], ["Trykkluft", "5–15 %"]]), hyd: () => F.tabell([["", "Lite stempel", "Stort stempel"], ["Areal", "5 cm²", "100 cm²"], ["Kraft", "200 N", "4 000 N"], ["Flytter seg", "40 cm", "2 cm"]]) },
  forklar: () => [
    { t: "En maskin i verkstedet får energien sin langveisfra. Først gjennom strømnettet, så kanskje gjennom en motor, en olje under trykk eller et tannhjul. Hvert ledd gir et **tap**. Å velge riktig måte å **overføre** energi på er en stor del av industrifaget." },
    { t: "**Strømnettet:** Transformatoren hever spenningen før den lange reisen og senker den før husene. I Norge går tapet i nettet samlet på rundt 5–8 % av strømmen, og det blir til varme i ledningene.", f: nett() },
    { t: "**Hvorfor høy spenning?** Samme effekt kan sendes med mye spenning og lite strøm. Tapet avhenger av strømmen **i andre**: Tidelen av strømmen gir en hundredel av tapet.", f: F.steg([R`I=\frac{P}{U}`, R`P_{\text{tap}}=R\cdot I^2`]) },
    { t: "**Mekanisk overføring:** Tannhjul, reimer og aksler. Et lite hjul som driver et stort, gir lavere fart, men større dreiemoment. Tell tennene og prøv.", f: F.sim("tannhjul", { z1: 12, z2: 24, kob: "tenner" }) },
    { t: "**Hydraulikk:** Olje kan nesten ikke presses sammen, så trykket er likt overalt. Et lite stempel gir stor kraft på et stort stempel. Men du får ingenting gratis: Det store flytter seg kortere. Prøv jekken.", f: F.sim("hydraulikk", { F: 200, A1: 5, A2: 300, s: 0 }) },
    { t: "**Fare:** En tynn stråle av hydraulikkolje under høyt trykk kan gå rett gjennom huden. Det kan se ut som et lite stikk, men er **alltid** en akutt skade: Ring 113. Let aldri etter lekkasje med hånda, bruk et papp- eller trestykke. Slipp ut trykket før du åpner et anlegg." },
    { t: "**Trykkluft** er praktisk og trygg i våte og eksplosjonsfarlige rom, men dyr: Det meste av strømmen blir til varme i kompressoren, og lekkasjer kan være store. Derfor lønner det seg å tette lekkasjer og ikke bruke trykkluft til å feie gulv.", f: F.tabell([["Overføring", "Virkningsgrad (omtrent)"], ["Tannhjul", "95–99 %"], ["Reim eller kjede", "90–98 %"], ["Hydraulikk", "70–85 %"], ["Trykkluft", "5–15 %"]]) },
    { t: "Varme kan også sendes: I et **fjernvarmenett** går varmt vann i isolerte rør fra for eksempel et forbrenningsanlegg eller en fabrikk til boliger. Da brukes varme som ellers ville gått til spille. Det lønner seg når avstanden er kort og mange bor tett." }
  ],
  Q: `
1 # Hva gjør en transformator før strømmen sendes langt? # Hever spenningen # Senker spenningen ~ Det skjer nær husene.|Lagrer strømmen|Gjør vekselstrøm om til likestrøm # Høyere spenning gir mindre strøm og mindre tap.
1 # Hva fører energien videre i en hydraulisk jekk? # Olje under trykk # Luft|Et tau|Magneter # Olje kan nesten ikke presses sammen, så trykket går rett til det store stempelet.
1 # Hva blir tapet i strømledningene til? # Varme # Lys|Ny strøm|Ingenting # Elektronene støter mot metallionene, og ledningen blir litt varmere.
12 # Hvor i nettet er spenningen høyest? # I høyspentledningen # I huset|I stikkontakten|I kraftverket # Hovedlinjene har 300 000–420 000 V. # Hvilket nummer har de høye mastene? # nett
2 # Hva skjer når et tannhjul med 10 tenner driver et med 40? # Det store går saktere, men med større dreiemoment # Det store går fortere, men med mindre dreiemoment | Begge går like fort, siden tennene er like store | Det store står stille til det lille har gått hundre ganger rundt # Forholdet er 40 : 10 = 4. Farten blir en firedel og dreiemomentet fire ganger så stort.
2 # Hvilken overføring i tabellen har størst tap? # Trykkluft # Tannhjul|Hydraulikk|Reim # Bare 5–15 % av strømmen blir til nyttig arbeid. Resten blir mest varme i kompressoren. # Lavest virkningsgrad betyr størst tap. # sys
2 # Hvordan skal du lete etter lekkasje på en hydraulikkslange? # Med et stykke papp # Med bar hånd ~ Strålen kan gå gjennom huden.|Med tunga|Med en lighter # Olje under høyt trykk skjærer seg inn i huden. Slipp ut trykket før reparasjon.
2 # Hvilke fordeler har fjernvarme? # Kan bruke spillvarme|Mange deler ett anlegg # Virker best langt ute på bygda|Trenger ingen rør # Varmen må fraktes i isolerte rør, så det lønner seg der folk bor tett.
23 # Se på tabellen for jekken. Hva må du «betale» for at kraften blir 20 ganger så stor? # Du må trykke 20 ganger så langt # Du må bruke 20 ganger så mye energi|Du må vente 20 timer|Du må ha 20 ganger så varm olje # Arbeidet er likt: 200 N · 0,40 m = 80 J og 4 000 N · 0,02 m = 80 J. # Sammenlign hvor langt stemplene flytter seg. # hyd
3 # Samme effekt sendes med ti ganger så høy spenning. Hva skjer med tapet i ledningen? # Det blir en hundredel # Det blir en tidel ~ Strømmen blir en tidel, men tapet følger strømmen i andre.|Det blir ti ganger så stort|Det er uendret # Tapet er R · I². (1/10)² = 1/100.
3 # Hvorfor brukes verktøy med trykkluft i rom der det sprøytelakkeres, selv om det er dyrt? # Verktøyet gir ikke elektriske gnister som kan tenne på lakkdampen # Luft er lettere enn strøm å måle | Lakken tørker av trykket i slangen | Trykkluft har høyere virkningsgrad enn elektrisk verktøy # I lufta kan det være brennbar damp. Da veier sikkerhet tyngre enn energi.
3 # Hvorfor er rør i et fjernvarmenett isolert? # For å minske varmetapet på veien til byggene # For å holde vannet flytende om sommeren | For at vannet skal gå fortere nedover | For å hindre at rørene lager strøm # Varmen går ellers ut i den kalde jorda.
3 # En kompressor går hele helga selv om ingen er på jobb. Hva er trolig grunnen? # Det lekker luft et sted, så trykket må fylles på # Den holder seg varm til mandag | Lufta blir tyngre når det er stille | Det er for lite strøm i kontakten # Trykket faller, og kompressoren må fylle på. Lytt etter hvesing, og steng ventilen når dere går.
34 # En jekk har stempler på 4 cm² og 80 cm². Du trykker med 150 N. Hvor stor blir kraften på det store? # 3 000 N # 7,5 N|600 N|12 000 N # 80 : 4 = 20, og 20 · 150 N = 3 000 N.
4 # Et område skal få mer strøm. Valget står mellom luftledning og jordkabel. Hva taler for luftledningen? # Den koster mindre og er lettere å reparere # Den er usynlig|Den tar ikke plass i terrenget|Den tåler alltid vind og is bedre # Jordkabel synes mindre, men er dyrere og tar lengre tid å reparere. Både natur, naboer og kostnad må med.
4 # En produksjonslinje kan bruke elektriske eller trykkluftdrevne sylindre. Hvordan bør du sammenligne? # Energibruk, sikkerhet og vedlikehold over hele levetiden # Bare hva sylindrene koster å kjøpe | Hvilken som lager mest lyd | Hvilken som er tyngst # Trykkluft er ofte billig å kjøpe, men dyrt å bruke.
4 # Hvorfor går det tapt mindre energi med tannhjul enn med hydraulikk? # Oljen må gjennom trange ventiler og slanger, og der blir en del av energien til varme # Tannhjul har ingen friksjon, uansett hvor mye de brukes | Tannhjul lager litt ny energi hver gang de treffer hverandre | Oljen fordamper når den blir presset sammen # Hydraulikk er likevel best når det trengs stor kraft på et trangt sted.
45 # En motor (90 %) driver en pumpe (80 %) som driver en sylinder (90 %). Hvor stor del av strømmen blir til arbeid? # Omtrent 65 % # Omtrent 87 % ~ Det er gjennomsnittet. Virkningsgradene skal ganges.|Omtrent 260 %|Omtrent 80 % # 0,90 · 0,80 · 0,90 = 0,648.
5 # En lærling fikk et lite stikk i hånda fra en hydraulikkslange. Det gjør ikke vondt. Hva er riktig? # Ringe 113 med en gang # Sette på plaster og jobbe videre ~ Oljen kan ødelegge vevet inni hånda på få timer.|Skylle hånda og vente til i morgen|Klemme ut oljen # Slike skader ser ofte ufarlige ut, men trenger rask operasjon.
5 # Du måler at en trykkluftmaskin bruker like mye strøm om natta som halvparten av dagforbruket. Hvor mye av dagforbruket kan være lekkasje? # Opptil halvparten # Ingenting|Alt sammen|En tidel # Når ingen bruker luft, går all strømmen til lekkasjer. De lekker like mye om dagen.
5 # Et smelteverk har mye varmt vann til overs på 40 °C. Naboen er et veksthus. Hva er det beste forslaget? # Sende varmen i rør til veksthuset # Bruke vannet til å drive en dampturbin ~ 40 °C er for lav temperatur til det. | Slippe det i elva, siden det er rent | Varme det opp mer og lagre det i en bøtte # Lunkent vann har lav energikvalitet, men passer godt til å varme luft og jord til planter.`,
  P: `
1 # Høy spenning gir lite tap over lange avstander. # Lav spenning gir minst tap over lange avstander.
1 # Tapt energi i ledninger blir til varme. # Tapt energi i ledninger er borte for alltid.
2 # Trykket er likt overalt i en hydraulisk jekk. # Trykket er størst under det store stempelet.
2 # Et lite tannhjul som driver et stort, gir lavere fart. # Et lite tannhjul som driver et stort, gir høyere fart.
3 # Trykkluft har lav virkningsgrad. # Trykkluft er den billigste energien i et verksted.
3 # Hydraulikkolje gjennom huden er en akutt skade. # Hydraulikkolje gjennom huden går over av seg selv.
4 # Dobbelt så stor strøm gir fire ganger så stort tap. # Dobbelt så stor strøm gir dobbelt så stort tap.
4 # Hydraulikk gir større kraft, men kortere bevegelse. # Hydraulikk gir både større kraft og lengre bevegelse.
5 # Spillvarme må brukes i nærheten for å lønne seg. # Lunkent vann kan sendes over hele landet uten tap.`,
  B: `
1 # høyspentledning # frakter strøm langt med svært høy spenning # =
1 # tannhjul # hjul med tenner som overfører bevegelse til et annet # =
2 # hydraulikk # overføring av kraft med olje under trykk # =
2 # pneumatikk # bruk av trykkluft til å gjøre arbeid # =|trykkluft
3 # utveksling # forholdet mellom antall tenner på to tannhjul # =|girutveksling
3 # nettap # energien som blir til varme i strømnettet # =
4 # dreiemoment # hvor sterkt noe vris rundt # =
4 # spillvarme # varme som blir til overs og ellers går tapt # =`,
  R: `
12 # Sett strømmens vei i rekkefølge. # kraftverk | transformator som hever spenningen | høyspentledning | transformator som senker spenningen | stikkontakt # Spenningen heves for reisen og senkes for bruken.
345 # Sett rekkefølgen for trygt arbeid på et hydraulisk anlegg. # Senk det som henger, helt ned | Stopp maskinen | Lås og merk bryteren | Slipp ut trykket | Åpne koblingen # Trykk kan være lagret i anlegget lenge etter at motoren er stoppet.`,
  A: `
12 # Koble overføringen til eksemplet. # kjede = sykkel | hydraulikk = gravemaskin | trykkluft = muttertrekker | aksel = propell på båt | fjernvarme = radiatorer i en blokk #
345 # Koble overføringen til den viktigste ulempen. # trykkluft = lav virkningsgrad | hydraulikk = kan lekke olje | reim = kan slure | luftledning = synes i landskapet | fjernvarme = krever at mange bor tett #`,
  Y: `
23 # Et tannhjul med 20 tenner driver et med 60. Det store går rundt [en tredel|tre|en halv] ganger så fort, og dreiemomentet blir [tre ganger|en tredel|halvparten] så stort. # 60 : 20 = 3.
45 # Dobles spenningen og effekten er den samme, blir strømmen [halvert|doblet|firedoblet]. Da blir tapet i ledningen [en firedel|halvert|doblet]. # Tapet følger strømmen i andre: (1/2)² = 1/4.`,
  M: `
34 # Trykk på det som er **farlig**. # Lekkasjen ble funnet med et stykke papp. | *Lekkasjen ble kjent etter med fingeren. | Bryteren ble låst før anlegget ble åpnet. | *Støvet på klærne ble blåst av med trykkluft. # Trykkluft mot kroppen kan skade øyne, ører og hud, og presse luft inn i kroppen.`,
  S: [{ g: "123", sp: "Hva fører energien videre?", k: ["Væske", "Luft", "Faste deler"], hint: "Er det en slange med væske, en slange med trykkluft, eller hjul og kjeder?", t: `
0 # Gravemaskin
0 # Biljekk med stempel
0 # Bremsene i en personbil # pedalen trykker på bremsevæske
1 # Spikerpistol med slange
1 # Dørene på mange busser
1 # Muttertrekker med slange
2 # Girkasse
2 # Sykkelkjede
2 # Kilereim på en vifte` },
    { g: "345", sp: "Minker eller øker tiltaket tapene?", k: ["Minker", "Øker"], hint: "Blir det mindre friksjon, mindre strøm eller mindre lekkasje?", t: `
0 # Heve spenningen i nettet
0 # Smøre tannhjulene
0 # Tette lekkasjer i luftslangene
0 # Isolere fjernvarmerørene
1 # Bruke tynnere kabel
1 # Skru opp lufttrykket mer enn nødvendig
1 # La reimen være slakk så den slurer
1 # Dra slangen gjennom mange skarpe bøyer` }],
  X: [[123, 1, r => { const k = r.hel(0, 4); return r.sjanse(.5) ? { type: "valg", sp: "Hva heter delen med spørsmålstegn?", fig: nett({ navn: false, spor: k }), svar: NETT[k][0], feil: r.trekk(NETT.filter((_, i) => i !== k), 3).map(v => v[0]), hint: "Følg strømmen fra venstre mot høyre.", losning: `Fra venstre: ${NETT.map(v => v[0]).join(", ")}. **${stor(NETT[k][0])}**: ${NETT[k][1]}` } : { type: "valg", sp: "Hva skjer ved delen med spørsmålstegn?", fig: nett({ navn: false, spor: k }), svar: NETT[k][1], feil: r.trekk(NETT.filter((_, i) => i !== k), 3).map(v => v[1]), hint: "Finn først ut hva delen heter.", losning: `Det er **${NETT[k][0]}**. ${NETT[k][1]}` }; }],
    [2345, 1, (r, n) => { const z1 = r.av([10, 12, 16, 20]), f = r.av([2, 3, 4].filter(x => z1 * x <= 40)), z2 = z1 * f, u = z2 / z1, o = r.av([600, 900, 1200, 1500]), x = o / u; if (r.sjanse(.4)) return simO("tannhjul", `Det blå hjulet har ${z1} tenner. Still inn det oransje så det går rundt ${u === 2 ? "halvparten" : tall(sif(1 / u, 2))}${u === 2 ? "" : " ganger"} så fort.`, { z1, z2: z2 === 8 ? 40 : 8 }, { z2 }, "forhold", 1.9 / z1, `Utvekslingen skal være ${tall(sif(u, 3))}. ${z1} · ${tall(sif(u, 3))} = ${z2} tenner.`); return regn1(`En motor går ${tall(o)} omdreininger per minutt og har et tannhjul med ${z1} tenner. Det driver et hjul med ${z2} tenner. Hvor fort går det store hjulet?`, x, "omdreininger per minutt", [R`i=\frac{${z2}}{${z1}}=${tall(sif(u, 3))}`, R`n=\frac{${tall(o)}}{${tall(sif(u, 3))}}=${sg(x)}`], { feil: [[o * u, "Et større hjul går saktere, ikke fortere."]] }); }],
    [345, 1.2, r => { const A1 = r.av([2, 4, 5, 10]), f = r.av([10, 20, 25, 40]), A2 = A1 * f, F1 = r.av([100, 150, 200, 300]), F2 = F1 * f; return r.sjanse(.5) ? regn1(`En hydraulisk jekk har stempler på ${A1} cm² og ${A2} cm². Du trykker med ${F1} N på det lille. Hvor stor blir kraften på det store?`, F2, "N", [R`\frac{F_2}{A_2}=\frac{F_1}{A_1}`, R`F_2=${F1}\,\text{N}\cdot\frac{${A2}}{${A1}}=${tall(F2)}\,\text{N}`], { eks: true, feil: [[F1 / f, "Det store stempelet får **større** kraft. Snu brøken."]] }) : regn1(`En jekk har stempler på ${A1} cm² og ${A2} cm². Den skal løfte noe som krever ${tall(F2)} N. Hvor hardt må du trykke på det lille stempelet?`, F1, "N", [R`F_1=${tall(F2)}\,\text{N}\cdot\frac{${A1}}{${A2}}=${F1}\,\text{N}`], { eks: true, feil: [[F2 * f, "Du trenger mindre kraft enn lasten, ikke mer."]] }); }],
    [45, 1, r => { const P = r.av([10000, 20000, 46000]), U = r.av([230, 400, 1000, 10000]), Rl = r.av([.2, .5, 1]), I = P / U, T = Rl * I * I; return T > 0 && T < .4 * P ? regn1(`En ledning har motstand ${tall(Rl)} Ω. Den skal frakte ${tall(P / 1000)} kW ved ${tall(U)} V. Hvor stor effekt går tapt i ledningen?`, T, "W", [R`I=\frac{P}{U}=\frac{${tall(P)}\,\text{W}}{${tall(U)}\,\text{V}}=${sg(I, 3)}\,\text{A}`, R`P_{\text{tap}}=R\cdot I^2=${tall(Rl)}\cdot ${sg(I, 3)}^2=${sg(T)}\,\text{W}`], { feil: [[Rl * I, "Husk at strømmen skal opphøyes i andre."]], hint: "Finn strømmen først." }) : regn1(`En ledning skal frakte ${tall(P / 1000)} kW ved ${tall(U)} V. Hvor stor blir strømmen?`, I, "A", [R`I=\frac{P}{U}=\frac{${tall(P)}\,\text{W}}{${tall(U)}\,\text{V}}=${sg(I)}\,\text{A}`]); }]],
  rask: `
Hever spenningen før nettet # transformator # generator|sikring|måler
Kraft med olje under trykk # hydraulikk # pneumatikk|elektronikk|mekanikk
Kraft med trykkluft # pneumatikk # hydraulikk|optikk|akustikk
Halv strøm gir tap som er # en firedel # halvparten|dobbelt|likt
10 tenner driver 30, farten blir # en tredel # tre ganger så stor|lik|en tidel
Lavest virkningsgrad # trykkluft # tannhjul|kjede|hydraulikk`
});

/* ============================== 7. STOFFER I SALONG, SYKEHJEM OG KJØKKEN (helse, frisør/blomster/interiør, mat) ============================== */
// En fettdråpe i vann med tensider rundt: 1 vann, 2 fett, 3 hodet, 4 halen. navn viser listen under, spor setter spørsmålstegn på en del
const EMUL = [["vann", "Er polart og blander seg ikke med fett."], ["fett", "Er upolart og samler seg i dråper når det er i vann."], ["hodet på tensidet", "Liker vann og vender derfor utover."], ["halen på tensidet", "Liker fett og stikker derfor inn i dråpen."]];
const emul = ({ navn = true, spor = -1 } = {}) => {
  let ut = `<rect x="10" y="6" width="300" height="168" rx="12" fill="#cfe8fb" stroke="#1d1a2f" stroke-width="1.5"/><circle cx="160" cy="90" r="52" fill="#ffd977" stroke="#c9962b" stroke-width="2"/>`;
  for (let i = 0; i < 16; i++) { const v = i * Math.PI / 8 + .2, c = Math.cos(v), s = Math.sin(v), p = d => [160 + c * d, 90 + s * d].map(x => +x.toFixed(1)), [a, b] = p(32), [e, f] = p(58), [g, h] = p(64), q = [160 + c * 46 - s * 5, 90 + s * 46 + c * 5].map(x => +x.toFixed(1)); ut += `<path d="M${a} ${b}Q${q[0]} ${q[1]} ${e} ${f}" fill="none" stroke="#8a4b12" stroke-width="3" stroke-linecap="round"/><circle cx="${g}" cy="${h}" r="7.5" fill="#2f6fd6" stroke="#1d1a2f" stroke-width="1.5"/>`; }
  const m = [[40, 34], [160, 90], [280, 34], [280, 146]], til = [null, null, [215, 57], [197, 109]];
  m.forEach((a, i) => { if (til[i]) ut += F.linje(a[0], a[1], til[i][0], til[i][1], { b: 1.6 }); });
  m.forEach((a, i) => { ut += `<circle cx="${a[0]}" cy="${a[1]}" r="12" fill="${i === spor ? "#ff8a5c" : "#fff"}" stroke="#1d1a2f" stroke-width="1.5"/><text x="${a[0]}" y="${a[1] + 5}" font-size="15" font-weight="800" text-anchor="middle" fill="#1d1a2f">${i === spor ? "?" : i + 1}</text>`; });
  if (navn) EMUL.forEach((v, i) => { ut += F.tx(i % 2 ? 166 : 14, 198 + (i >> 1) * 20, `${i + 1} ${v[0]}`, { s: 14, a: "start" }); });
  return F.svg(320, navn ? 228 : 180, ut, { alt: "En dråpe i vann med mange små molekyler rundt. Hvert molekyl har et hode ute i vannet og en hale inne i dråpen" + (navn ? ": " + EMUL.map(v => v[0]).join(", ") : ""), maks: 420 });
};
const PROG7 = "Helse- og oppvekstfag, frisør, blomster, interiør og eksponeringsdesign, og restaurant- og matfag.";

yf({
  id: "stoffer", kap: "Stoffer i salong, sykehjem og kjøkken", navn: "Stoffer som reagerer", ikon: "🧴", om: PROG7 + " Såpe, hår, mat og blomster: Hva skjer med stoffene?",
  tips: "Er stoffet det samme etterpå, eller har det blitt et nytt?",
  F: { em: () => emul(), pr: () => F.bilde("proteinstruktur", { navn: true }), bl: () => F.bilde("blanding", { navn: true }), egg: () => F.tabell([["Temperatur", "Hva skjer i egget"], ["62–65 °C", "hviten begynner å stivne"], ["65–70 °C", "plommen blir tykk og stivner"], ["over 80 °C", "hviten blir fast og litt gummiaktig"]]) },
  forklar: () => [
    { t: "Shampo, hårfarge, egg, melk, håndsprit og blomsternæring er **stoffer** med egenskaper du kan lære å bruke. Vet du hva som skjer, kan du velge riktig produkt, unngå skader og forklare det for en kunde eller en pasient." },
    { t: "Først to typer endringer. Ved en **fysisk endring** er stoffet det samme: Smør smelter, og salt løser seg i vann. Ved en **kjemisk reaksjon** blir det nye stoffer: Brødskorpa blir brun, og hårfarge utvikler farge. Kan du få tilbake det du startet med, er det ofte fysisk." },
    { t: "**Såpe** virker fordi den består av **tensider**. Hvert molekyl har et hode som liker vann, og en hale som liker fett. Halene går inn i fettdråpen, og da kan vannet skylle den bort. Det samme skjer i majones, der stoffer i eggeplommen holder oljedråpene fra hverandre. En slik blanding heter en **emulsjon**.", f: emul() },
    { t: "**Proteiner** er lange kjeder som er foldet. Varme, syre eller alkohol kan ødelegge foldingen. Det heter **denaturering**. Da blir egget fast, og kjøttet endrer farge. Alkoholen i håndsprit gjør det samme med proteinene i mikrobene. Trykk på nivåene.", f: F.bilde("proteinstruktur", { utforsk: true }) },
    { t: "**Hår** er laget av proteinet keratin. Kjedene holdes sammen av hydrogenbindinger, som brytes av vann og varme, og av sterke **svovelbroer**. Derfor varer en føn til neste vask, mens en permanent varer lenge: Den bryter svovelbroene og bygger dem opp igjen i ny form.", f: F.flyt(["Håret rulles på spoler", "Permanentvæska bryter svovelbroer", "Fikseringen lager nye svovelbroer", "Håret beholder formen"], { d: 0 }) },
    { t: "**Bleking og hårfarge** virker ved **oksidasjon**. Hydrogenperoksid reagerer med fargestoffet i håret, melanin, og bryter det ned. Da blir håret lysere. I varig hårfarge får peroksidet små stoffer til å reagere inne i håret og bli til store, fargede molekyler som ikke vaskes ut så lett. Middelet er basisk, så det ytterste laget av håret åpner seg. Det kan irritere og etse: Følg pakningen, bruk hansker, hold det unna øynene, og bruk det aldri på sår hodebunn.", f: F.flyt(["Basisk middel åpner det ytterste laget", "Peroksid trenger inn i håret", "Bleking: melanin brytes ned", "Farging: nye fargestoffer dannes"], { d: 0 }) },
    { t: "**Enzymer** er proteiner som får reaksjoner til å gå fortere. De finnes i mel, kjøtt, frukt og i kroppen. Prøv modellen: Litt varme gir fart, men for mye varme ødelegger enzymet. Rå ananas har enzymer som bryter ned protein, så gelatin stivner ikke med den. Med hermetisk ananas går det bra.", f: F.sim("enzymfart", { temp: 20, ph: 7, enzym: "amylase" }) },
    { t: "**Bruning** skjer når proteiner og sukker reagerer ved høy temperatur, ofte over 140 °C. Det gir farge og smak på brød og stekt kjøtt. Vannet må bort først, derfor tørker vi av kjøttet før steking. Blir det svart, er det brent, og da dannes det stoffer du ikke bør spise mye av." },
    { t: "**Snittblomster** lever fortsatt. Et rent, skrått snitt gir vannet vei inn. Blader under vann råtner, og bakterier tetter stilken. Moden frukt gir fra seg gassen **eten** (etylen), som får blomster til å visne fortere. Derfor bør roser ikke stå ved fruktfatet." }
  ],
  Q: `
1 # Hvilket stoff er håret laget av? # Proteinet keratin # Sukker|Fett|Kalk # Hår, negler og det ytterste av huden består mest av keratin.
1 # Hva skjer med proteinene i et egg når det kokes? # De mister foldingen og blir faste # De blir til sukker|De fordamper når vannet koker bort|De blir til fett # Det heter denaturering, og egget blir ikke flytende igjen når det kjøles.
1 # Hvilke av disse er kjemiske reaksjoner? # Et brød blir brunt|En hårfarge utvikler farge # Smør smelter ~ Det er det samme stoffet, bare flytende.|Isbiter tiner # Ved en kjemisk reaksjon dannes det nye stoffer.
12 # Hvilken del av såpemolekylet stikker inn i fettet? # Halen # Hodet ~ Det liker vann og vender utover.|Begge deler|Ingen av dem # Halen liker fett, og hodet liker vann. # Hvor er nummer 4? # em
2 # Hvorfor holder krøller fra krølltang bare til neste vask? # Vann bryter hydrogenbindingene i håret # Krølltangen har fjernet alt proteinet | Håret har vokst ut igjen | Såpen farger håret # Varme og vann påvirker bare de svake bindingene. En permanent endrer de sterke svovelbroene.
23 # Hvorfor blir håret lysere når det blekes? # Hydrogenperoksid bryter ned fargestoffet melanin # Kremen legger seg som maling utenpå | Fargen blir vasket ut av varmt vann | Svovelbroene i håret blir hvite # Det er en oksidasjon. Fargestoffet blir til andre stoffer uten farge, så håret blir ikke mørkt igjen av å skylles.
2 # Hva er majones? # En emulsjon av olje i vann # En løsning av olje i eddik|En gass i en væske|Et rent stoff # Små dråper av olje er spredt i eddik og eggeplomme. Stoffer i plommen hindrer dråpene i å flyte sammen.
2 # Hvorfor skal snittblomster ikke stå ved siden av modne epler? # Eplene gir fra seg eten # Eplene tar opp alt vannet|Eplene lager for mye oksygen|Fargen smitter # Eten er et plantehormon som setter fart på modning og visning.
2 # Hvorfor blir kjøttet brunere når du tørker det før steking? # Vann holder temperaturen nede på 100 °C # Tørt kjøtt har mer farge i seg fra før av | Vann gjør stekepanna helt kald | Tørkepapiret avgir farge # Bruning krever ofte over 140 °C. Så lenge det er vann på overflaten, går varmen til å fordampe det.
23 # Når begynner hviten å stivne? # Ved omtrent 62–65 °C # Ved omtrent 40 °C|Først ved 100 °C|Ved romtemperatur # Derfor kan et egg bli mykt og kremete ved lav temperatur over tid. # Se på den første raden. # egg
3 # Hvorfor kan ikke et stekt egg bli rått igjen? # Proteinene har foldet seg ut og hengt seg sammen på en ny måte # Skallet er borte | Det er blitt for kaldt | Vannet er blitt til fett # Endringen er så stor at den ikke går tilbake av seg selv.
3 # Hvorfor stivner ikke gelé av gelatin når du bruker rå ananas? # Enzymer i ananasen bryter ned gelatinen # Ananas er for tung til å flyte i geleen|Ananas inneholder for lite vann til at noe stivner|Gelatin tåler ikke gult # Gelatin er protein. Bruker du hermetisk ananas, virker det, for varmen har ødelagt enzymene.
3 # En bris fra vinduet får varmebølgene til å falle ut på en fuktig dag. Hva skjer i håret? # Vanndamp bryter de svake bindingene # Svovelbroene brytes av vinden|Keratinet fordamper|Håret slutter å vokse # Hydrogenbindinger brytes lett av vann, også av vann i lufta.
3 # Hva er forskjellen på å **løse** sukker og å **karamellisere** det? # Det første er en blanding, det andre lager nye stoffer # Det er to ord for det samme | Karamell er bare sukker uten vann | Når sukker løses, blir det til salt # Løst sukker kan du få tilbake ved å dampe bort vannet. Karamell har ny farge, lukt og smak.
34 # Hvorfor hjelper bare vann dårlig når gulvet er fett? # Vann er polart og fett er upolart # Vannet er for kaldt til å renne|Fett er tyngre enn vann|Vann har for høy pH # Et tensid har én ende for hvert av stoffene, så det kan binde dem sammen.
4 # En kunde sier at sprit alltid er bedre enn såpe. Når er såpe og vann best? # Når hendene er synlig skitne # Når hendene er helt rene|Når du har dårlig tid og ingen vask|Når det er kaldt ute # Sprit løser ikke opp skitt. Ved omgangssyke er grundig vask også bedre dokumentert.
4 # Hvorfor brukes 70–85 % alkohol til hånddesinfeksjon, og ikke 100 %? # Litt vann hjelper alkoholen med å ødelegge proteinene # 100 % alkohol er for tykk til å smøre utover | Vannet dreper bakteriene, og alkoholen er bare med for lukta | 100 % alkohol har ingen lukt # Ren alkohol fordamper raskt og virker dårligere på proteinene. Produktet skal ha dokumentert effekt.
4 # Kjøtt som har ligget lenge i sitronsaft, blir hvitt og fast uten varme. Er det trygt å spise? # Ikke nødvendigvis, for syren dreper ikke alle bakterier # Ja, for når kjøttet er hvitt tvers igjennom, er det ferdig stekt | Ja, for sitron gjør all mat steril | Nei, for sitron er giftig sammen med kjøtt # Syre denaturerer proteiner, akkurat som varme. Men farge og fasthet sier ikke om mikrobene er døde.
45 # En hårfarge utvikler farge når to produkter blandes. Hvorfor må blandingen brukes med en gang? # Reaksjonen er i gang og kan ikke settes på pause # Fargen blir usynlig i lys | Blandingen blir for kald | Oppskriften gjelder bare én dag # Det lages også gass i mange slike blandinger, så rester skal aldri oppbevares i en tett flaske.
5 # Majonesen «skiller seg» og blir tynn. Hva har trolig skjedd? # Oljedråpene har rent sammen # Eggene er blitt til olje|Eddiken har fordampet|Proteinene er blitt til sukker # Oljen ble nok tilsatt for fort. Begynn på nytt med en plomme, og rør inn den skilte massen litt etter litt.
5 # To vaser har like roser. Vann A skiftes hver dag, vann B aldri. B visner først. Hva er den beste forklaringen? # Bakterier i B har tettet stilkene, så vannet ikke kommer opp # B har fått for mye vann, og rosene har druknet i det | A har fått mer sol fordi vannet er klart og friskt | B hadde trolig for lite farge i bladene fra starten av # For å være sikker bør begge stå på samme sted og ha like mange roser.
5 # En fiskerett skal være mør og hel. Hvorfor er 50–60 °C i kjernen bedre enn 90 °C for smaken? # Ved 90 °C trekker proteinene seg sammen og presser ut vannet # Ved 90 °C blir fisken rå igjen | Ved 50 °C fordamper alt fettet | Ved 90 °C blir proteinet til stivelse # Fisk til friske folk kan ha lavere kjernetemperatur, men på sykehjem og til gravide er kravene strengere: Varm den godt gjennom.`,
  P: `
1 # Såpe har én ende som liker vann, og én som liker fett. # Såpe er et rent fett.
1 # Koking gjør at proteinene i egg denaturerer. # Koking gjør at proteinene i egg blir til vann.
2 # Når smør smelter, er det samme stoff. # Når smør smelter, blir det et nytt stoff.
2 # Permanent endrer svovelbroene i håret. # Permanent endrer bare fargen på håret.
3 # Enzymer blir ødelagt av sterk varme. # Enzymer virker bedre jo varmere det blir.
3 # Moden frukt gir fra seg eten. # Moden frukt holder snittblomster friske lenger.
4 # Farge og fasthet er ikke bevis for at maten er trygg. # Er maten hvit og fast, er alle bakterier døde.
4 # Hårfarge er en kjemisk reaksjon som må få riktig tid. # Dobbelt så lang tid med hårfarge gir alltid et bedre resultat.
5 # Vil du sammenligne to produkter, må resten være likt. # Du kan sammenligne to produkter selv om alt er ulikt.`,
  B: `
1 # tensid # stoff med én ende som liker vann, og én som liker fett # =
1 # keratin # proteinet i hår, hud og negler # =
2 # denaturering # at et protein mister foldingen sin # =
2 # emulsjon # små dråper av en væske spredt i en annen # =
3 # enzym # protein som får en reaksjon til å gå fortere # =
3 # svovelbro # sterk binding mellom to proteinkjeder i håret # =|disulfidbinding
4 # oksidasjon # reaksjon der et stoff gir fra seg elektroner, ofte til oksygen # =
4 # etylen # gass fra moden frukt som får blomster til å visne # =|eten`,
  R: `
23 # Hva skjer når du vasker fett av hendene? Sett i rekkefølge. # Du fordeler såpen på våte hender | Halene fester seg i fettet | Fettet blir til små dråper | Vannet skyller dråpene bort # Derfor må du gni en stund før du skyller.
45 # Sett arbeidet med en permanent i rekkefølge. # Sjekk hodebunnen og spør om allergi | Rull håret på spoler | Permanentvæska bryter svovelbroer | Skyll godt | Fikseringen lager nye svovelbroer # Er hodebunnen sår, skal behandlingen utsettes. Følg alltid bruksanvisningen.`,
  A: `
12 # Koble produktet til det det gjør. # såpe = løser fett | håndsprit = dreper mange mikrober | gelatin = gjør væske stiv | gjær = lager gass i deigen #
345 # Koble hendelsen til forklaringen. # egget stivner = proteiner denaturerer | brødskorpa blir brun = protein og sukker reagerer | majonesen holder seg jevn = stoffer i plommen omslutter oljen | rosen visner ved fruktfatet = etylen | geleen med rå ananas er flytende = enzymer bryter ned proteinet #`,
  Y: `
23 # Såpe har et hode som liker [vann|fett|luft] og en hale som liker [fett|vann|metall]. # Derfor kan den binde sammen stoffer som ellers skiller seg.
45 # Varme over omtrent 60 °C får proteiner til å [denaturere|fryse|fordampe]. Et enzym som er blitt ødelagt av varme, virker [ikke lenger|raskere|baklengs]. # Enzymer er proteiner, så de tåler heller ikke for mye varme.`,
  M: `
34 # Trykk på setningene som beskriver en **kjemisk reaksjon**. # Sukkeret løser seg i kaffen. | *Karamellen blir brun og bitter. | Gelatinen blir myk i vann. | *Hårfargen blir mørkere mens den virker. # Ny farge, ny lukt eller gass er vanlige tegn på nye stoffer.`,
  S: [{ g: "123", sp: "Fysisk endring eller kjemisk reaksjon?", k: ["Fysisk", "Kjemisk"], hint: "Er det samme stoff etterpå?", t: `
0 # Sjokolade smelter
0 # Håndsprit fordamper
0 # Salt løses i vann
0 # Fløte blir pisket til krem # det er luft som blir fanget i fettet
1 # Brød blir stekt og får skorpe
1 # Hår blir bleket
1 # Natron og eddik bruser
1 # Et eple blir brunt i lufta` },
    { g: "345", sp: "Hvilken binding eller hvilket stoff er viktigst her?", k: ["Hydrogenbindinger", "Svovelbroer", "Tensider"], hint: "Vann og varme, permanent, eller såpe?", t: `
0 # Håret krøller seg i fuktig vær
0 # Rette ut håret med varme
0 # Føne inn volum
1 # Permanent krøll
1 # Kjemisk glatting som varer i måneder
2 # Fjerne fett fra en stekepanne
2 # Skylle voks ut av håret
2 # Holde olje og eddik sammen i en dressing` }],
  X: [[1234, 1, r => { const k = r.hel(0, 3), a = EMUL.map(v => v[0]); return r.sjanse(.5) ? { type: "valg", sp: "Hva heter delen med spørsmålstegn?", fig: emul({ navn: false, spor: k }), svar: a[k], feil: a.filter((_, i) => i !== k), hint: "Hvilken del er inne i dråpen, og hvilken er ute i vannet?", losning: `**${stor(a[k])}**: ${EMUL[k][1]}` } : { type: "valg", sp: "Hvilken egenskap har delen med spørsmålstegn?", fig: emul({ navn: false, spor: k }), svar: EMUL[k][1], feil: EMUL.filter((_, i) => i !== k).map(v => v[1]), hint: "Finn først ut hva delen heter.", losning: `Det er **${a[k]}**. ${EMUL[k][1]}` }; }],
    [345, .8, r => { const e = r.av([["amylase", 7, "Amylase finnes i spytt og mel"], ["trypsin", 8, "Trypsin virker i tarmen"]]), v = r.av([15, 20, 60, 65]); return simO("enzymfart", `${e[2]}. Finn en temperatur der enzymet virker så fort det kan.`, { temp: v, ph: e[1], enzym: e[0] }, { temp: 37 }, "fart", 8, "Rundt 37–40 °C går det fortest. Er det varmere enn omtrent 50 °C, blir enzymet ødelagt."); }]],
  rask: `
Stoffet i hår og negler # keratin # kalk|sukker|stivelse
Proteiner mister foldingen # denaturering # fordampning|filtrering|smelting
Olje i små dråper i vann # emulsjon # legering|gass|krystall
Smør smelter er en # fysisk endring # kjemisk reaksjon|forbrenning|gjæring
Får blomster til å visne # eten # oksygen|nitrogen|helium
Ødelegger enzymer # sterk varme # litt varme|mørke|stillhet`
});

yf({
  id: "ph", kap: "Stoffer i salong, sykehjem og kjøkken", navn: "Surt og basisk i arbeidet", ikon: "🍋", om: PROG7 + " pH i hud, hår, rengjøring og mat.",
  tips: "Under 7 er surt, over 7 er basisk, og ett trinn er ti ganger.",
  F: { sk: () => F.bilde("phskala", { navn: true }), sb: () => F.bilde("syrebase", { navn: true }), tab: () => F.tabell([["Produkt", "pH"], ["Avkalkingsmiddel", "1–2"], ["Shampo", "5–6"], ["Oppvaskmiddel til hånd", "7–8"], ["Permanentvæske, basisk", "8–9,5"], ["Ovnsrens", "13–14"]]), et: () => F.fare("etsende", { b: 120, alt: "Et rødt og hvitt faremerke" }) },
  forklar: () => [
    { t: "**pH** sier hvor surt eller basisk noe er. 7 er nøytralt, lavere er surt, høyere er basisk. Trykk på eksemplene.", f: F.bilde("phskala", { utforsk: true }) },
    { t: "Skalaen er ikke jevn: **Hvert trinn er ti ganger.** Et middel med pH 2 er ti ganger så surt som et med pH 3, og hundre ganger så surt som et med pH 4. Derfor er små tallforskjeller viktige.", f: F.tabell([["Forskjell i pH", "Så mange ganger surere"], ["1", "10"], ["2", "100"], ["3", "1 000"]]) },
    { t: "**Huden** er litt sur, omtrent pH 5. Det holder hudbarrieren sterk og gir dårligere forhold for mange bakterier. Vanlig fast såpe er basisk og tørker huden når du vasker deg ofte. Derfor finnes det milde såper med lavere pH, og derfor er håndkrem en del av jobben." },
    { t: "**Hår** har også lav pH, rundt 4,5–5,5. Basiske produkter får det ytterste laget til å svelle og åpne seg, så farge eller permanentvæske kommer inn. Sure produkter får laget til å legge seg, så håret kjennes glatt." },
    { t: "I **rengjøring** velger du etter skitten. Kalk, rust og urinstein løses av **sure** midler. Fett og brent mat løses av **basiske** midler. Prøv indikatoren, som skifter farge med pH.", f: F.sim("indikator", { ph: 7, ind: "universal" }) },
    { t: "**Bland aldri rengjøringsmidler.** Klorholdig middel sammen med syre gir giftig klorgass. Klor sammen med salmiakk gir også giftige gasser. Skjer det likevel: Gå ut i frisk luft, og ring Giftinformasjonen på 22 59 13 00. Ved pustevansker ringer du 113.", f: F.fare("etsende", { b: 120, alt: "Faremerke som viser væske som renner på en hånd og et metallstykke" }) },
    { t: "**Både** sterke syrer og sterke baser etser. Baser er ekstra farlige for øynene, for de trenger fort inn. Skyll straks med lunkent vann: minst 20 minutter for både hud og øyne, og fortsett med øynene på vei til lege. Bruk hansker og vernebriller når databladet sier det." },
    { t: "I **mat** gir syre smak og holdbarhet. Under pH 4,6 kan ikke botulismebakterien vokse og lage gift. Derfor er sylteagurk trygg lenger enn grønnsaker i olje. I baking reagerer natron med syre, for eksempel surmelk, og lager CO₂ som hever.", f: F.bilde("bakepulver", { utforsk: true }) }
  ],
  Q: `
1 # Hva er pH i rent vann? # 7 # 0|14|1 # 7 er nøytralt: verken surt eller basisk.
1 # Hvilke av disse er sure? # Sitronsaft|Eddik # Salmiakk|Avløpsåpner # De sure har pH under 7. Salmiakk og avløpsåpner er basiske.
1 # Hva betyr dette faremerket? # Etsende # Brannfarlig|Miljøfarlig|Gass under trykk # Stoffet kan skade hud, øyne og metaller. # Hva skjer med hånda på merket? # et
12 # Hvilket produkt i tabellen er mest basisk? # Ovnsrens # Avkalkingsmiddel ~ Det er det sureste.|Shampo|Oppvaskmiddel til hånd # pH 13–14 er sterkt basisk og etsende. # Mest basisk har høyest pH. # tab
2 # Hvilket middel passer best til kalk i kaffetrakteren? # Et surt middel # Et basisk middel ~ Det passer til fett.|Et middel med pH 7|Et middel med fett # Syre reagerer med kalk og løser den opp. Skyll godt etterpå.
2 # Hvilket middel passer best til brent fett i en stekeovn? # Et basisk middel # Et surt middel|Rent vann|Sitronsaft # Baser bryter ned fett. Bruk hansker, vernebriller og god lufting, og følg etiketten.
2 # Hva kan skje når klor blandes med et surt rengjøringsmiddel? # Det blir giftig klorgass # Det blir ekstra rent|Det blir vanlig saltvann uten fare|Ingenting # Bland aldri rengjøringsmidler. Skyll godt mellom to ulike produkter.
2 # Hvorfor blir hendene tørre av mye vask med vanlig såpe? # Såpen fjerner fett og er basisk # Vannet er surt|Såpen lager nye hudceller|Skitten holdt på fuktigheten # Huden er litt sur fra naturen. Bruk mild såpe, tørk godt og smør deg.
23 # Kaffe har pH 5 på skalaen, og sitron pH 2. Hvor mye surere er sitronen? # 1 000 ganger # 3 ganger ~ Forskjellen er tre trinn, og hvert trinn er ti ganger.|30 ganger|2,5 ganger # 10 · 10 · 10 = 1 000. # Hvert trinn er ti ganger. # sk
3 # Hvorfor er hårfarge ofte basisk? # Det ytterste hårlaget åpner seg, så fargen slipper inn # Da lukter den bedre | Da trenger du ikke skylle | Fargestoffer finnes bare i basiske planter # Etterpå brukes ofte et surt produkt, som får laget til å legge seg igjen.
3 # Hvorfor er baser ekstra farlige for øynene? # De løser opp fett og protein og trenger dypt inn i øyet # De er alltid varmere enn syrer|De har lavere pH enn syrer|De kan ikke skylles bort # Skyll straks i minst 20 minutter, og fortsett på vei til lege.
3 # Hvorfor holder syltet agurk seg lenge? # Eddiken gir så lav pH at de fleste bakterier ikke vokser # Agurken er for hard for bakteriene|Eddiken fjerner alt vannet|Sukker gjør den basisk # Under pH 4,6 kan ikke botulismebakterien lage gift. Salt og sukker hjelper også.
3 # Du heller 1 dl av en sur løsning med pH 3 i 9 dl rent vann. Hva blir pH omtrent? # 4 # 3|0,3|10 # Løsningen er ti ganger så tynn, altså ett trinn nærmere 7. Dette gjelder for sterke syrer. # Hvor mange ganger tynnere blir den?
34 # Et avkalkingsmiddel har søplet på et gulv av marmor. Hvorfor blir gulvet matt? # Marmor er kalk og løses av syre # Marmor tåler ikke vann|Syren farger steinen hvit|Marmor er laget av fett # Bruk pH-nøytralt middel på kalkholdig stein. Sjekk alltid materialet først.
4 # Rekkefølgen i salongen er basisk farge og så sur etterbehandling. Hva er begrunnelsen? # Først åpnes det ytterste hårlaget, og så legges det ned igjen # Syren fjerner fargen som ble satt | Kunden skal kjenne at det svir | Syren gjør håret mer basisk til neste gang # Et lag som ligger ned, gjør at håret holder bedre på fargen og blir blankere.
4 # Etiketten sier «pH 13». Hvilket utstyr er riktig når du fyller på dunken? # Hansker og vernebriller # Bare bomullshansker|Ingenting, for det er ikke en syre ~ Sterke baser etser like mye.|Bare forkle # Sjekk databladet, avsnitt 8, for hvilken type hansker som tåler stoffet.
4 # Du skal nøytralisere et lite søl av eddik i en skuff. Hva virker? # Natron # Sitronsaft|Mer eddik|Salt # Natron er svakt basisk. Ved søl av sterke kjemikalier skal du følge databladet og ikke eksperimentere.
45 # Et sykehjem bytter fra fast såpe til mild såpe med pH 5,5. Hva er den beste grunnen? # Den er nærmere pH i huden, så den tørker mindre når du vasker ofte # Den dreper alle bakterier på huden | Den er nøytral og virker derfor best | Den gjør at de kan slutte å skylle hendene # Eldre har ofte tynn og tørr hud, så dette er viktig i stell.
5 # Du måler pH i badebasseng for terapi: 8,2. Målet er 7,2–7,6. Hva må gjøres, og av hvem? # Senke pH, av en som har opplæring, med godkjent middel # Heve pH, av den som bader|Ingenting, for 8,2 er nøytralt|Tømme i eddik fra kjøkkenet # For høy pH gjør at kloren virker dårligere. Kjemikalier til bassenget skal aldri blandes med hverandre.
5 # En kollega vil bruke mer og sterkere middel «for å være sikker». Hva er det beste svaret? # Riktig dose er testet, og mer kan skade både deg og overflaten # Ja, for jo sterkere middel, desto renere blir det alltid til slutt | Ja, men bare hvis du blander det med et annet middel først | Nei, for alle midler virker best når de er helt uten virkestoff # For sterkt middel gir rester, slitasje og helsefare. Følg doseringen.
5 # Kaken med natron ble flat og smakte såpe. Hva manglet trolig? # Noe surt, som surmelk eller yoghurt # Mer natron|Mer salt|Mer vann # Natron må reagere med en syre for å gi nok CO₂. Rester av natron smaker bittert og såpeaktig. Bakepulver har syre fra før.`,
  P: `
1 # pH under 7 er surt. # pH under 7 er basisk.
1 # Rengjøringsmidler skal ikke blandes. # To rengjøringsmidler sammen virker dobbelt så godt.
2 # Huden er litt sur. # Huden er sterkt basisk.
2 # Kalk løses av sure midler. # Kalk løses best av basiske midler.
3 # Ett trinn på pH-skalaen er ti ganger. # Ett trinn på pH-skalaen er dobbelt.
3 # Sterke baser etser. # Bare syrer kan etse.
4 # Basiske produkter åpner hårets ytterste lag. # Sure produkter åpner hårets ytterste lag mest.
4 # Marmor tåler ikke syre. # Marmor bør avkalkes med eddik.
5 # Riktig dose og tid er tryggere enn sterkere middel. # Sterkere middel er alltid tryggere fordi det dreper mer.`,
  B: `
1 # syre # stoff som gir pH under 7 i vann # =
1 # base # stoff som gir pH over 7 i vann # =
2 # nøytral # verken sur eller basisk, pH 7 # =
2 # indikator # stoff som skifter farge etter pH # =
3 # nøytralisering # når en syre og en base opphever hverandre # =
3 # etsende # ødelegger hud og andre materialer ved kontakt # =
4 # klorgass # giftig gass som kan dannes av klor og syre # =
4 # hudbarriere # det ytterste laget som holder vann inne og mikrober ute # =`,
  R: `
12 # Sett fra **surest** til **mest basisk**. # sitronsaft | kaffe | rent vann | håndsåpe | avløpsåpner # pH er omtrent 2, 5, 7, 9–10 og nesten 14.
345 # Du får sterkt basisk middel i øyet. Sett i rekkefølge. # Skyll straks med lunkent vann | Ta ut linser hvis det går lett | Fortsett å skylle i minst 20 minutter | Ta med etiketten til lege # Noen andre ringer 113 eller Giftinformasjonen mens du skyller.`,
  A: `
12 # Koble stoffet til pH. # sitronsaft = 2 | rent vann = 7 | huden = 5 | salmiakk = 11 | avløpsåpner = 14 #
345 # Koble problemet til løsningen. # kalk i dusjen = surt middel | brent fett = basisk middel | marmorgulv = nøytralt middel | flatt hår etter farging = surt etterprodukt | tørre hender = mild såpe og krem #`,
  Y: `
23 # Klor og [syre|vann|olje] gir giftig [klorgass|oksygen|damp uten fare]. Da skal du gå ut i frisk luft. # Etiketten på klorholdige midler advarer mot dette.
45 # En løsning med pH 9 er [100|2|20] ganger mer basisk enn en med pH 7. Fortynner du den, blir pH [lavere|høyere|den samme]. # To trinn er 10 · 10. Fortynning med vann trekker pH mot 7.`,
  M: `
34 # Trykk på det som er **feil bruk**. # Han luftet godt mens han vasket ovnen. | *Hun helte klor oppi avkalkeren. | De brukte briller da de fylte på. | *Han helte resten over i en brusflaske. # Blanding kan gi giftig gass. Kjemikalier i matemballasje fører til forgiftninger.`,
  S: [{ g: "123", sp: "Surt eller basisk?", k: ["Surt", "Basisk"], hint: "Tenk på smak, lukt og hva det brukes til.", t: `
0 # Eddik
0 # Sitronsaft
0 # Cola
0 # Avkalkingsmiddel
1 # Ovnsrens
1 # Natron i vann
1 # Salmiakk
1 # Avløpsåpner` },
    { g: "345", sp: "Hvilken type middel passer til jobben?", k: ["Surt", "Nøytralt", "Basisk"], hint: "Kalk, ømfintlig flate eller fett?", t: `
0 # Kalk på en dusjvegg av glass
0 # Urinstein i et toalett
0 # Belegg i vannkokeren
1 # Daglig vask av marmorgulv
1 # Vask av benkeplate i kalkstein
2 # Fett på en stekeplate
2 # Fettbelegg i avtrekksvifta
2 # Innbrent mat i en gryte` }],
  X: [[12, .7, paaBilde("syrebase", ["sitron", "eddik", "sape", "natron", "salmiakk", "avlop"])], [123, .4, paaBilde("bakepulver")],
    [2345, .9, r => { const a = r.hel(1, 6), d = r.hel(1, 4), b = a + d, x = 10 ** d; if (r.sjanse(.5)) return regn1(`Løsning A har pH ${a}, og løsning B har pH ${b}. Hvor mange ganger så sur er A?`, x, "ganger", [R`${b}-${a}=${d}`, R`10^{${d}}=${tall(x)}`], { eks: true, feil: d > 1 ? [[10 * d, "Hvert trinn er ti ganger, så du må **gange** ti med seg selv."], [d, "Det er antall trinn. Hvert trinn er ti ganger."]] : [[d, "Det er antall trinn. Hvert trinn er ti ganger."]] }); return { type: "tall", sp: `En sterk syre har pH ${a}. Den blir fortynnet ${tall(x)} ganger med vann. Hva blir pH?`, svar: b, hvis: { [String(a - d)]: "Fortynning gjør løsningen **mindre** sur, så pH øker." }, hint: "Hver tier flytter pH ett trinn.", losning: [st(`${tall(x)} er ${d === 1 ? "én tier" : `${d} tiere ganget sammen`}, så pH øker med ${d}.`, R`\text{pH}=${a}+${d}=${b}`)] }; }]],
  rask: `
pH 7 er # nøytralt # surt|basisk|etsende
pH 2 er # surt # basisk|nøytralt|mildt
Kalk løses av # syre # fett|sprit|base
Brent fett løses av # base # syre|kaldt vann|salt
Ett trinn i pH er # ti ganger # to ganger|én prosent|hundre ganger
Klor og syre gir # giftig gass # rent vann|såpe|mer skum`
});

yf({
  id: "blanding", kap: "Stoffer i salong, sykehjem og kjøkken", navn: "Blandingsforhold og styrke", ikon: "🥄", om: PROG7 + " Fortynning, prosent og riktig dose.",
  tips: "Hvor mange deler er det til sammen?",
  F: { et: () => F.tabell([["Bruk", "Dose per 5 liter vann"], ["Daglig vask", "25 ml"], ["Grovvask", "50 ml"], ["Kantinegulv med fett", "100 ml"]]), lo: () => F.bilde("losning", { navn: true }), sl: () => F.tabell([["Temperatur", "Salt i 1 dl vann", "Sukker i 1 dl vann"], ["0 °C", "36 g", "179 g"], ["20 °C", "36 g", "204 g"], ["80 °C", "38 g", "362 g"]]) },
  forklar: () => [
    { t: "Riktig blanding er forskjellen på et pent resultat og en skade. Hårfarge, rengjøringsmiddel, saltlake, kraft og fargestoff følger alle de samme reglene. **Etiketten bestemmer**, og matematikken hjelper deg å treffe." },
    { t: "**1 : 4** leses «en til fire»: 1 del konsentrat og 4 deler vann. Det blir **5 deler** til sammen. En vanlig feil er å dele på 4.", f: F.steg([R`1+4=5`, R`\frac{10\,\text{L}}{5}=2\,\text{L konsentrat}`, R`4\cdot 2\,\text{L}=8\,\text{L vann}`]) },
    { t: "**Masseprosent** er hvor mange gram stoff det er i 100 gram ferdig blanding. Husk å regne med stoffet i totalen. 50 g salt i 950 g vann er 1 000 g lake.", f: F.steg([R`\frac{50\,\text{g}}{1\,000\,\text{g}}=0{,}05`, R`0{,}05=5\,\%`]) },
    { t: "Når du **fortynner**, er mengden stoff den samme, men den er i et større volum. Styrken ganger volumet er derfor lik før og etter.", f: F.steg([R`c_1\cdot V_1=c_2\cdot V_2`, R`6\,\%\cdot 50\,\text{mL}=c_2\cdot 100\,\text{mL}`, R`c_2=3\,\%`]) },
    { t: "En væske kan bare løse en viss mengde. Når ikke mer løses, er den **mettet**. Som regel løses mer når det er varmt. Trykk på delene i saltvannet.", f: F.bilde("losning", { utforsk: true }) },
    { t: "Forskjellen på salt og sukker er stor. Salt løses nesten like godt i kaldt og varmt vann. Sukker løses mye bedre i varmt. Derfor lages sukkerlake ved oppvarming.", f: F.tabell([["Temperatur", "Salt i 1 dl vann", "Sukker i 1 dl vann"], ["0 °C", "36 g", "179 g"], ["20 °C", "36 g", "204 g"], ["80 °C", "38 g", "362 g"]]) },
    { t: "**Sterkere er ikke bedre.** For mye middel gir rester på gulvet, irriterte luftveier og unødvendige utslipp. For lite kan gjøre at desinfeksjonen ikke virker. Tiden stoffet får virke, er like viktig som styrken." },
    { t: "Trygg blanding: Les etiketten, ta på verneutstyr, mål i stedet for å gjette, hell **konsentrat i vann** (ikke omvendt), og merk flasken med innhold og dato. Medisiner blandes bare av dem som har opplæring og fullmakt, og de dobbeltsjekker." }
  ],
  Q: `
1 # Et middel skal blandes 1 : 9. Hvor mange deler blir det til sammen? # 10 # 9 ~ Du må regne med konsentratet også.|8|19 # 1 del konsentrat og 9 deler vann er 10 deler.
1 # Hva skal alltid stå på en flaske du har blandet? # Innhold og dato # Bare navnet ditt|Bare fargen|Ingenting hvis du husker det # Umerkede flasker fører til feilbruk og forgiftning. Farlige stoffer må også ha faremerker.
1 # Hva betyr det at en løsning er **mettet**? # Det løses ikke mer stoff i den, uansett hvor mye du rører # Den er for varm til å brukes|Den er tom for vann|Den er blitt gammel # Heller du oppi mer, blir det liggende på bunnen.
12 # Hvor mye middel trengs til daglig vask i 10 liter vann? # 50 ml # 25 ml ~ Det er til 5 liter.|100 ml|250 ml # 25 ml per 5 liter blir 50 ml til 10 liter. # Tabellen gjelder 5 liter. # et
2 # Du skal lage 6 dl saft i forholdet 1 : 5. Hvor mye konsentrat trengs? # 1 dl # 1,2 dl ~ Du delte på 5, men det er 6 deler.|5 dl|0,5 dl # 1 + 5 = 6 deler, og 6 dl : 6 = 1 dl.
2 # Hva skjer med styrken når du dobler mengden vann i en løsning, slik at volumet blir dobbelt? # Den blir halvert # Den blir doblet|Den blir den samme|Den blir null # Like mye stoff i dobbelt så stort volum.
2 # Hvor mye salt løser seg i 1 dl vann på 20 °C? # 36 g # 204 g ~ Det er sukker.|100 g|3,6 g # Mer enn det blir liggende på bunnen. # Finn raden for 20 °C. # sl
2 # Hva er riktig når du fortynner et etsende konsentrat? # Helle konsentratet i vannet # Helle vannet i konsentratet ~ Da kan det koke og sprute.|Helle begge deler samtidig fra høyden|Smake på det for å sjekke styrken # Det gir mye varme når sterke stoffer møter vann. Mye vann tar imot varmen.
23 # En saltlake har 100 g salt og 900 g vann. Hva er masseprosenten? # 10 % # 11 % ~ Da delte du på vannet, ikke på hele laken.|9 %|90 % # 100 : 1 000 = 0,10.
3 # Hvorfor må desinfeksjonsmiddel ha riktig **virketid**? # Det tar tid å ødelegge mikrobene # Det må få farge før det virker|Vannet må bli kaldt|Da rekker det å lukte godt # Tørkes det av for fort, overlever mange mikrober. Tiden står på etiketten.
3 # Hvorfor lages sukkerlake på varmt vann? # Mer sukker løses når vannet er varmt # Varmt vann er søtere|Sukker finnes bare i varmt vann|Kaldt vann ødelegger sukkeret # Molekylene beveger seg raskere og river krystallene fra hverandre.
3 # Du kan ikke se saltet i saltvann. Hvor er det blitt av? # Ionene er spredt mellom vannmolekylene # Saltet er blitt til vann|Saltet har fordampet|Saltet er blitt til sukker # Smaken er der, og damper du bort vannet, kommer krystallene tilbake. # Se hva vannmolekylene gjør med krystallen. # lo
3 # En hårfarge blandes 1 : 1 med 6 % hydrogenperoksid. Hvorfor blir blandingen 3 %? # Samme mengde peroksid er i dobbelt så mye blanding # Halvparten av peroksidet fordamper|Fargen spiser 3 %|Peroksid blir svakere av lys # 6 % · 1 del = c · 2 deler, så c = 3 %.
34 # Du har et konsentrat som skal brukes 1 : 49. Hvor mye trengs til 5 liter ferdig blanding? # 100 ml # 1 dl vann og resten middel|49 ml|10 ml # 50 deler: 5 000 ml : 50 = 100 ml.
4 # En renholder bruker dobbel dose for å bli raskere ferdig. Hva er den viktigste ulempen? # Rester gjør gulvet glatt, og lufta blir verre å puste i # Gulvet blir for rent til å gå på | Vannet blir varmere og kan gi brannsår | Det tar alltid dobbelt så lang tid å tørke # Riktig dose er billigere, tryggere og bedre for miljøet.
4 # En kokk skal lage 2 kg lake med 6 % salt. Hvor mye salt og vann? # 120 g salt og 1 880 g vann # 60 g salt og 1 940 g vann|120 g salt og 2 000 g vann ~ Da blir laken mer enn 2 kg og litt svakere.|600 g salt og 1 400 g vann # 0,06 · 2 000 g = 120 g. Resten er vann.
4 # Hvorfor er det tryggere å bruke doseringspumpe enn øyemål? # Dosen blir lik hver gang # Pumpa gjør middelet sterkere|Øyemål er forbudt i alle yrker|Da trenger du ikke lese etiketten # Lik dose gir likt resultat og mindre søl på huden. Pumpa må også sjekkes av og til.
45 # Saltvann til skylling skal ha 9 g salt per liter. En student løser 9 g i 250 ml. Hvor mange ganger for sterk er løsningen? # 4 ganger # 2,5 ganger|Riktig styrke|9 ganger # 1 000 : 250 = 4. På sykehjem brukes ferdig, steril saltvannsløsning til sår.
5 # To kolleger blander 1 : 3. A tar 1 L konsentrat og 3 L vann. B tar 1 L konsentrat og fyller vann opp til 3 L. Hvem gjør rett? # A, og B får for sterk blanding # B, og A får for svak blanding|Begge gjør rett|Ingen av dem # B har 1 L av 3, altså en tredel. A har 1 av 4, altså en firedel.
5 # Etiketten sier «2 % løsning». Du har brukt 1 dl konsentrat i 5 L vann. Er det riktig? # Omtrent, for 0,1 L av 5,1 L er nesten 2 % # Nei, for da skulle det vært hele 2 L konsentrat i bøtta | Nei, for det blir 20 % konsentrat når du regner det ut | Ja, for all blanding blir 2 % når du bruker et litermål # 0,1 : 5,1 ≈ 0,0196. I praksis er det nært nok for vanlig rengjøring.
5 # En resept på fargeblanding til 60 g er 1 : 2. Håret er langt, så du trenger 90 g. Hva gjør du? # 30 g farge og 60 g fremkaller # 30 g farge og 90 g fremkaller|45 g av hver|20 g farge og 70 g fremkaller # 1 + 2 = 3 deler, og 90 : 3 = 30 g. Forholdet må være det samme.`,
  P: `
1 # 1 : 3 betyr 4 deler til sammen. # 1 : 3 betyr 3 deler til sammen.
1 # Konsentrat skal i vann. # Vann skal i konsentrat.
2 # Mer vann gir svakere løsning. # Mer vann gir sterkere løsning.
2 # Varmt vann løser mer sukker enn kaldt. # Kaldt vann løser mest sukker.
3 # I masseprosent deler du på hele blandingen. # I masseprosent deler du bare på vannet.
3 # Stoffmengden er lik før og etter fortynning. # Noe av stoffet forsvinner når du fortynner.
4 # For lite middel kan gjøre at desinfeksjonen ikke virker. # Virketiden er uviktig så lenge middelet er sterkt.
4 # Riktig dose sparer både helse, miljø og penger. # Dobbel dose er en lur forsikring.
5 # 1 L konsentrat fylt opp til 3 L er forholdet 1 : 2. # 1 L konsentrat fylt opp til 3 L er forholdet 1 : 3.`,
  B: `
1 # konsentrat # sterk væske som skal tynnes ut før bruk # =
1 # løsning # jevn blanding der et stoff er løst i et annet # =
2 # mettet # når det ikke løses mer stoff # =
2 # fortynning # å gjøre en løsning svakere med mer væske # =
3 # masseprosent # gram stoff per 100 gram blanding # =
3 # virketid # tiden et middel må få ligge på # =|virketiden
4 # løselighet # hvor mye av et stoff som kan løses # =
4 # heterogen # blanding der du kan se de ulike delene # =`,
  R: `
12 # Sett arbeidet i rekkefølge når du blander et middel. # Les etiketten | Ta på hansker og briller | Mål opp vannet | Hell konsentratet i vannet | Merk flasken # Mål opp i stedet for å gjette, og sett konsentratet tilbake med en gang.
345 # Sett løsningene fra **svakest** til **sterkest**. # 5 g salt i 995 g vann | 20 g salt i 980 g vann | 50 g salt i 450 g vann | 200 g salt i 800 g vann # 0,5 %, 2 %, 10 % og 20 %.`,
  A: `
12 # Koble forholdet til antall deler. # 1 : 1 = 2 deler | 1 : 4 = 5 deler | 1 : 9 = 10 deler | 1 : 19 = 20 deler | 2 : 5 = 7 deler #
345 # Koble blandingen til styrken. # 1 : 1 = 50 % | 1 : 3 = 25 % | 1 : 4 = 20 % | 1 : 9 = 10 % | 1 : 99 = 1 % #`,
  Y: `
23 # Et middel skal blandes 1 : 4 til 5 liter. Da trenger du [1 L|1,25 L|4 L] konsentrat og [4 L|5 L|1 L] vann. # Fem deler til sammen, og én liter i hver del.
45 # 20 g salt i 380 g vann gir [5 %|5,3 %|20 %]. Fordobler du hele blandingen med rent vann, blir det [2,5 %|10 %|5 %]. # 20 : 400 = 0,05. Dobbelt så stor masse gir halv styrke.`,
  M: `
34 # Trykk på setningene med **feil** i utregningen eller bruken. # 1 : 1 gir halv styrke. | *1 : 4 av 10 L krever 2,5 L konsentrat. | 5 g i 100 g blanding er 5 %. | *Jeg tar litt ekstra så det virker bedre. # 1 : 4 er fem deler, så 10 L krever 2 L. Dosen på etiketten er den som er testet.`,
  S: [{ g: "123", sp: "Løsning eller blanding der du kan se delene?", k: ["Løsning", "Ser delene"], hint: "Er det likt overalt?", t: `
0 # Sukker i varm te
0 # Saltvann
0 # Saft og vann
0 # Eddik (syre i vann)
1 # Olje og vann
1 # Salat med dressing
1 # Sand i vann
1 # Suppe med grønnsaker` },
    { g: "345", sp: "Er styrken under 5 %, akkurat 5 % eller over 5 %?", k: ["Under", "Akkurat", "Over"], hint: "Del på hele blandingen.", t: `
0 # 2 g i 100 g blanding
0 # 5 ml i 1 liter blanding
0 # Forholdet 1 : 99
1 # 50 g i 1 kg blanding
1 # Forholdet 1 : 19
1 # 5 g salt og 95 g vann
2 # Forholdet 1 : 5
2 # 100 g i 1 kg blanding
2 # 5 g salt og 45 g vann` }],
  X: [[1, 1.4, r => { const d = r.av([1, 2, 3, 4, 5, 9]), k = r.av([1, 2, 3, 5]), v = k * d; return r.sjanse(.5) ? regn1(`Forholdet er 1 : ${d}. Du tar ${k} dl konsentrat. Hvor mye vann skal du ha i?`, v, "dl", [R`${d}\cdot ${k}\,\text{dl}=${v}\,\text{dl}`], { eks: true, feil: d > 1 ? [[v + k, "Det er hele blandingen. Vannet er bare sin del."]] : [] }) : regn1(`Forholdet er 1 : ${d}. Du tar ${k} dl konsentrat og riktig mengde vann. Hvor mye blanding får du?`, v + k, "dl", [R`1+${d}=${d + 1}\text{ deler}`, R`${d + 1}\cdot ${k}\,\text{dl}=${v + k}\,\text{dl}`], { eks: true, feil: [[v, "Det er bare vannet. Regn med konsentratet også."]] }); }],
    [234, 1.6, r => { const d = r.av([1, 2, 3, 4, 7, 9, 19, 49]), x = r.av([10, 20, 25, 50, 100, 200]), t = x * (d + 1), [h, s] = r.av([["Rengjøringsmiddel", "konsentrat"], ["Desinfeksjonsmiddel", "konsentrat"], ["Glassrens", "konsentrat"]]); return regn1(`${h} skal blandes 1 : ${d}. Du skal ha ${tall(t)} ml ferdig blanding. Hvor mye ${s} trengs?`, x, "ml", [R`1+${d}=${d + 1}\text{ deler}`, R`\frac{${tall(t)}\,\text{ml}}{${d + 1}}=${x}\,\text{ml}`], { eks: true, feil: [[t / d, `Du delte på ${d}. Det er ${d + 1} deler til sammen.`]], hint: "Hvor mange deler er det til sammen?" }); }],
    [345, 1.4, r => { if (r.sjanse(.5)) { const p = r.av([2, 3, 5, 6, 8, 10]), m = r.av([500, 800, 1000, 1500, 2000]), x = p * m / 100; return r.sjanse(.5) ? regn1(`Du skal lage ${tall(m)} g lake med ${p} % salt. Hvor mye salt trengs?`, x, "g", [R`${tall(p / 100)}\cdot ${tall(m)}\,\text{g}=${tall(x)}\,\text{g}`], { eks: true, hint: "Prosenten gjelder hele laken." }) : regn1(`En lake er laget av ${tall(x)} g salt og ${tall(m - x)} g vann. Hva er masseprosenten?`, p, "%", [R`${tall(x)}+${tall(m - x)}=${tall(m)}\,\text{g}`, R`\frac{${tall(x)}}{${tall(m)}}=${tall(p / 100)}=${p}\,\%`], { eks: true, feil: [[+(x / (m - x) * 100).toFixed(2), "Du delte på vannet. Del på hele laken."]] }); } const c = r.av([12, 9, 6, 40, 20]), V = r.av([20, 30, 50, 100]), f = r.av([2, 3, 4, 5]), x = c / f; return regn1(`${V} ml av en ${c} % løsning blir fylt opp til ${V * f} ml med vann. Hvor sterk blir den?`, x, "%", [R`c_2=\frac{c_1\cdot V_1}{V_2}`, R`c_2=\frac{${c}\,\%\cdot ${V}}{${V * f}}=${tall(+x.toFixed(3))}\,\%`], { eks: Number.isInteger(x * 10), feil: [[c * f, "Løsningen blir svakere, ikke sterkere."]] }); }]],
  rask: `
1 : 4 er til sammen # 5 deler # 4 deler|3 deler|14 deler
1 : 1 gir styrken # 50 % # 11 %|100 %|1 %
10 g i 200 g blanding # 5 % # 10 %|2 %|20 %
Dobbelt volum gir styrken # halvert # doblet|uendret|firedoblet
Hell alltid # konsentrat i vann # vann i konsentrat|alt samtidig|fra høyden
Mer stoff løses ikke # mettet # tynnet|frosset|filtrert`
});
}
