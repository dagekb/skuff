/* Stjernereisen: naturfag på VG1 yrkesfag, del 2: materialer, varme og energi i bygg, elektrisk energi. Formatet står i OPPSKRIFT.md, planen i plan/natur-11-yf.js. */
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
1 # Hva betyr det at glass er **sprøtt**? # Det knekker uten å bøye seg først # Det er lett å lage riper i det | Det smelter når det står i sola | Det slipper gjennom lyset # Glass er hardt og sprøtt på en gang. Hardt betyr vanskelig å ripe.
1 # Hvilke av disse er metaller? # Kobber|Aluminium|Sink # Keramikk # Keramikk er brent leire. De tre andre er metaller og leder strøm.
12 # Hvilken del av metallet gjør at det leder strøm? # De frie elektronene # De positive ionene ~ De står på faste plasser.|Tomrommene|Overflaten # Elektronene kan bevege seg gjennom hele metallet. # Hva kan flytte på seg? # metall
12 # Hvilket materiale i tabellen er lettest for størrelsen sin? # Furu # Betong|Stål|Aluminium ~ Det er lettest av metallene, men ikke av alle. # Furu har lavest tetthet: 500 kg per kubikkmeter. # Se på kolonnen for tetthet. # egen
2 # Hvorfor legger vi armeringsstål i betong? # Betong tåler lite strekk # Betong tåler lite trykk ~ Betong er god på trykk. | Stålet gjør betongen lettere | Stålet hindrer at betongen blir våt # Når en bjelke bøyes, blir undersiden dratt ut. Der tar stålet kreftene.
2 # Hvilken plast kan smeltes og formes på nytt? # Termoplast # Herdeplast ~ Kjedene er bundet på tvers og kan ikke smelte.|Epoksy|All plast # Kjedene i termoplast kan gli forbi hverandre når den varmes opp.
2 # Hvorfor skal et tregulv ha en liten fuge langs veggen? # Treet sveller når lufta er fuktig # Så rusk og støv kan samle seg der | Så gulvet blir varmere om vinteren | Fordi planker alltid sages for korte # Uten plass til å utvide seg kan gulvet bule opp. Lista skjuler fugen.
2 # En drill treffer en hard flis og flisen sprekker. Hvilken egenskap hos flisen ser du? # Den er sprø # Den er elastisk|Den er myk|Den leder strøm # Keramikk er hard, men sprø. Bruk riktig bor, lite trykk og ikke slag.
23 # Tre strimler av samme plast ble strukket til de røk. Hva viser prøvene? # Dobbelt så bred strimmel tåler omtrent dobbelt så mye # Plasten i C er en annen og sterkere type | Plast blir svakere jo bredere den er | Prøve A og B er av helt ulike materialer # C er dobbelt så bred og tåler 4,1 kN mot rundt 2,05 kN. Styrken per areal er den samme. # Sammenlign bredde og kraft. # strekk
3 # Hvorfor er et kasserollehåndtak ofte av plast eller tre? # Det leder varme dårlig # Det er sterkere enn stål|Det leder strøm bedre enn metall|Det smelter ved lav temperatur # Varmen fra metallet brer seg sakte i plast og tre, så du ikke brenner deg.
3 # Et ødelagt rør må byttes. Den gamle delen er limt fast i den nye. Hvorfor er det et problem for bærekraften? # Materialene er vanskelige å skille # Lim blir til gass og ødelegger røret | Rør kan aldri gjenvinnes uansett hva de er laget av | Det går fortere å skifte et limt rør # Skrudde eller klemte koblinger gjør at bare den ødelagte delen må byttes.
3 # Hvorfor brukes **legeringer**, som messing og rustfritt stål? # De får egenskaper metallene ikke har hver for seg # De er alltid billigere enn rene metaller | De inneholder ikke atomer av metall | De kan ikke bøyes eller smeltes # Krom gjør at stålet ikke ruster så lett. Kobber og sink sammen gir messing, som er hard og lett å bearbeide.
3 # En reiseutstiller vil ha en lett og sterk ramme som tåler regn. Hva er best? # Aluminium # Bly ~ Det er svært tungt og giftig.|Ubehandlet stål ~ Det er sterkt, men tungt, og det ruster.|Glass # Aluminium har en tredel av tettheten til stål og får et tynt oksidlag som beskytter.
34 # En stålbjelke på 10 m blir 30 °C varmere. Stål utvider seg 0,012 mm per meter per grad. Hvor mye lengre blir den? # 3,6 mm # 0,36 mm|36 mm|30 mm # 0,012 · 10 · 30 = 3,6 mm. Derfor har bruer glipper som gir plass til utvidelsen.
4 # Hvilket argument for å bygge i tre handler om **klima**? # Treet lagrer karbon så lenge bygget står # Tre er lett å skru i|Tre lukter godt|Tre er varmt å ta på # Treet tok opp CO₂ mens det vokste. Karbonet slippes ut når treet råtner eller brennes. Skogen må også vokse til igjen.
4 # Resirkulert aluminium trenger rundt 5 % av energien. Hvorfor lager vi likevel nytt? # Det finnes ikke nok gammelt til å dekke behovet # Gammelt aluminium kan bare smeltes om én eneste gang | Nytt aluminium er lettere enn gammelt | Aluminium er et materiale som ikke tåler varme # Mye aluminium står i hus, biler og fly i mange tiår før det kan smeltes om.
4 # En kunde vil ha benkeplate av heltre på badet. Hva er det viktigste du bør si? # Fukt gjør at treet sveller, så overflaten må vedlikeholdes # Tre er alltid det dårligste valget uansett hvilket rom det er snakk om | Tre leder strøm når det er tørt, så det er livsfarlig på bad | Tre på bad er forbudt i Norge, og det har det alltid vært # Kunden kan velge det likevel, men bør vite at olje eller lakk må fornyes.
45 # Et materiale er dobbelt så dyrt, men varer tre ganger så lenge. Hvilket er billigst per år? # Det dyre # Det billige|De er like|Det kan ikke regnes ut uten å vite prisen # Prisen per år blir 2/3 av det billige. I tillegg slipper du to utskiftninger med arbeid og avfall.
5 # Du skal undersøke hvilken av tre plasttyper som er seigest. Hva er den beste planen? # Like strimler, samme vekt, og flere prøver av hver # Ulike strimler, så du får prøvd flere former samtidig | Én strimmel av hver, og så gjette litt på resten | Spørre selgeren hvilken som er dyrest # Bare materialet skal være ulikt. Flere prøver viser hvor mye svaret varierer.
5 # En produsent skriver at sykkelen er av «bærekraftig bambus». Hva må du vite før du er enig? # Hvor lenge den varer, og hva den er limt med # Hvor høy bambusen var da den ble hogd | Om panda spiser akkurat denne typen bambus | Hvor mange gir sykkelen har # Bambus vokser fort, men mye lim, lang frakt og kort levetid kan veie opp for det.
5 # En stålskrue i en aluminiumsplate ute ved sjøen gir hvit smuldring rundt skruen. Hva er mest sannsynlig? # To ulike metaller og saltvann gir korrosjon # Skruen er skrudd for hardt og presser ut aluminium | Aluminium råtner når det blir gammelt, slik som tre | Skruen er laget av salt # Aluminium gir lettere fra seg elektroner enn stål når de har kontakt gjennom saltvann. Isoler metallene fra hverandre, eller bruk skrue som passer.`,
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
  X: [[123, .7, paaBilde("materialer2")], [12, .6, paaBilde("egenskaper")], [23, .5, r => { const x = r.av([["spiker", "flyter ikke, men er magnetisk og leder strøm", "magnet"], ["binders", "er magnetisk", "magnet"]]); return { type: "valg", sp: "Hvilken påstand om ting av **stål** stemmer?", fig: F.sim("materialtest", { test: x[2], ting: x[0] }, { vis: ["test"] }), svar: "En magnet trekker på dem", feil: ["De flyter på vann", "De stopper strømmen", "De er lettere enn aluminium"], losning: "Stål er mest jern. Det er magnetisk, leder strøm og synker i vann." }; }],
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
  F: { vern: () => F.bilde("korrosjonsvern", { navn: true }), rust: () => F.bilde("rust", { navn: true }), fare: () => F.fare("helsefare", { alt: "Faresymbol for alvorlig helsefare" }), test: () => F.tabell([["Prøve av stål", "Etter 8 uker ute"], ["Ubehandlet", "rust over hele"], ["Malt, uten ripe", "ingen rust"], ["Malt, med ripe", "rust i og under ripen"], ["Forsinket, med ripe", "ingen rust"]]) },
  forklar: () => [
    { t: "Det meste ødelegges fra utsiden. Regn, sol, salt, sopp og slitasje angriper **overflaten**. En god overflatebehandling kan gi et bygg eller en maskin mange tiår ekstra, og det er god bærekraft. Først må vi vite hva vi kjemper mot." },
    { t: "**Rust** trenger både vann og oksygen. Se på reagensrørene: Tar vi bort én av delene, ruster ikke spikeren. Salt gjør at det går fortere, og derfor er veisalt og sjøluft hardt for biler og bruer.", f: F.bilde("rust", { utforsk: true }) },
    { t: "Vi kan stoppe rust på tre måter. **Maling** holder vann og luft ute. **Sink** (forsinking) beskytter også når det kommer en ripe, fordi sinken gir fra seg elektroner i stedet for jernet. En **offeranode** er en klump sink som ofres. Trykk og se.", f: F.bilde("korrosjonsvern", { utforsk: true }) },
    { t: "**Aluminium** lager sitt eget tynne, tette lag av oksid. Ved **eloksering** gjøres laget tykkere, og det kan farges. **Rustfritt stål** har krom som lager et slikt lag av seg selv. Men sterke syrer, klor og salt kan skade begge.", f: F.tabell([["Materiale", "Vanlig behandling"], ["Stål ute", "forsinking eller maling"], ["Aluminium", "eloksering, pulverlakk"], ["Kledning av tre", "beis eller maling"], ["Benkeplate av tre", "olje eller lakk"], ["Terrassebord", "impregnering, olje"]]) },
    { t: "**Tre** må beskyttes mot fukt, sopp og UV-lys. **Beis** trekker inn, **maling** og **lakk** legger seg utenpå, og **olje** fyller fibrene. Trykkimpregnert tre er behandlet med kobber. Avkapp og gammelt impregnert tre er **farlig avfall** og skal aldri brennes i ovn eller på bål." },
    { t: "Mange midler er helsefarlige før de har tørket. **Løsemidler** kan skade nervesystemet, og støv fra sliping skader lungene. Noen typer to-komponents lakk, lim og byggskum har **isocyanater**, som kan gi varig astma. Den som bruker dem på jobb, må ha egen opplæring. Les databladet, bruk avsug, hansker og riktig maske.", f: F.bilde("verneutstyr", { utforsk: true }) },
    { t: "En fare mange ikke kjenner: Filler med **linolje** eller annen olje som tørker, kan **ta fyr av seg selv**. Oljen reagerer med oksygen, det blir varmt, og i en krøllet fille slipper ikke varmen ut. Legg fillene i vann i en metallboks med lokk, eller følg det som står på boksen." },
    { t: "Hvor mye trenger du? **Dekkevnen** står på spannet, for eksempel 8 m² per liter. Riktig mengde sparer både penger og farlig avfall. Vannbaserte produkter gir mindre løsemidler i lufta, men tåler ikke alltid like mye. Da må du vurdere hvor lenge behandlingen varer.", f: F.steg([R`V=\frac{\text{areal}\cdot\text{strøk}}{\text{dekkevne}}`, R`V=\frac{40\cdot 2}{8}=10\,\text{L}`]) }
  ],
  Q: `
1 # Hva må til for at jern skal ruste? # Vann og oksygen # Bare vann|Bare oksygen|Lys og varme # Mangler én av delene, ruster ikke jernet.
1 # Hvilken overflatebehandling trekker **inn** i treet? # Beis # Lakk ~ Den legger seg som en film utenpå.|Pulverlakk|Eloksering # Beis og olje trekker inn, mens maling og lakk danner en film.
1 # Hvor skal avkapp av trykkimpregnert tre leveres? # Som farlig avfall # I vedkurven ~ Røyken og asken kan være giftig.|I matavfallet|I papirdunken # Impregnert tre inneholder kobber, og gammelt kan ha arsen. Det skal aldri brennes hjemme.
12 # I hvilket rør ruster spikeren? # I røret med både vann og luft # I røret med bare tørr luft|I røret med kokt vann og olje på toppen|I alle rørene # I de to andre mangler enten vann eller oksygen. # Hvilke to ting trengs? # rust
2 # Hvorfor beskytter sink jernet selv om det er en ripe i belegget? # Sink gir lettere fra seg elektroner enn jern # Sink er hardere enn jern og stopper alle riper | Sinken smelter og renner over ripen i regnvær | Jern kan ikke ruste når det ligger ute i vinden # Sinken løses opp i stedet for jernet så lenge de har kontakt.
2 # Hva heter det når det naturlige oksidlaget på aluminium gjøres tykkere? # Eloksering # Forsinking ~ Det gjelder stål.|Impregnering|Herding # Laget er hardt og kan farges.
2 # Hvilke tiltak er riktige når du sliper gammel maling? # Støvmaske|Avsug # Blåse støvet bort med trykkluft|Slipe uten vernebriller # Gammel maling kan inneholde bly. Støvet må fanges, ikke spres.
2 # Hvor lagrer du filler med linolje til de blir levert? # I vann i en metallboks med lokk # I en plastpose med de andre fillene ~ Da holdes varmen inne, og de kan ta fyr. | Krøllet sammen på en hylle i sola | I lommen på arbeidsbuksa # Linolje gir fra seg varme når den tørker. I vann og uten luft kan den ikke ta fyr.
23 # Se på prøvene. Hva er forskjellen på maling og sink når det kommer en ripe? # Sinken beskytter også der det er ripe # Malingen beskytter best når den er skadet | Det er ingen forskjell, begge ruster like fort | Ripene gjør at stålet blir sterkere # Malt stål rustet i og under ripen, forsinket stål gjorde det ikke. # Sammenlign de to siste linjene. # test
3 # Hvorfor må stålet være rent og fritt for fett før du maler? # Malingen fester seg dårlig ellers # Fett gjør at malingen lukter mye sterkere | Stålet blir tyngre når det er skittent | Fett får stålet til å ruste på noen få sekunder # Slipper malingen, kommer det vann inn under, og rusten sprer seg der du ikke ser den.
3 # Hvorfor er det ekstra viktig med åndedrettsvern når noen sprøyter to-komponents lakk? # Isocyanater kan gi varig astma # Lakken lukter ikke godt|Lakken blir tykkere i kald luft|Farger trekker inn i huden med en gang # Blir du først overfølsom, tåler du nesten ingenting etterpå. Derfor kreves det egen opplæring og riktig utstyr.
3 # Hvorfor males trekledning også i **endene** av bordene? # Fibrene suger opp vann der # Der sitter spikrene tettest | Endene er alltid i skyggen for sola | Maling i endene holder fuglene borte # Treet er som et knippe sugerør. Endeveden tar opp mye mer vann enn flaten.
3 # Dette symbolet står på spannet. Hva betyr det? # Kan gi alvorlig skade på helsa over tid # Er etsende ~ Det symbolet viser væske som tærer på en hånd og en plate.|Er lett å tenne|Er farlig for fisk # Symbolet brukes blant annet for stoffer som kan gi kreft, astma eller skade på organer. Les databladet før du åpner. # Se på brystkassa i symbolet. # fare
34 # Du skal male 60 m² to strøk. Malingen dekker 8 m² per liter. Hvor mye trenger du? # 15 L # 7,5 L ~ Det er bare ett strøk.|30 L|480 L # 60 · 2 : 8 = 15 L.
4 # En kunde vil ha den billigste malingen, som må males på nytt hvert fjerde år. Den dyre varer i tolv. Hva bør du regne med? # Pris og arbeid per år # Bare prisen på spannet | Fargen på naboens hus | Hvor tungt spannet er å bære hjem # Arbeidet er ofte dyrere enn malingen. Tre runder med billig maling gir også mer avfall.
4 # Hvorfor velger noen kjerneved av furu i stedet for impregnert tre på terrassen? # Den har naturlige stoffer som bremser råte # Den er like hard som stål|Den råtner aldri, uansett hvor våt den er|Den trenger ikke skruer # Kjerneveden har harpiks og andre stoffer. Den er dyrere og må sorteres godt, men er vanlig treavfall etterpå.
4 # Hva er en ulempe med **vannbasert** maling i kaldt og fuktig vær? # Den tørker sakte og kan få dårlig feste # Den tar lettere fyr enn alt annet på verkstedet | Den gir fra seg mer løsemidler enn oljemaling | Den fryser til is på noen sekunder ved 10 °C # Les på spannet hvilken temperatur som trengs. Vannbasert gir til gjengjeld mindre løsemidler i lufta.
45 # Et verksted går fra løsemiddelholdig til vannbasert lakk. Hvem har størst nytte av det i hverdagen? # De som lakkerer # Kundene som henter bilen|De som lager spannene|Naboene i en annen by # De puster inn mindre løsemidler. Men sliping og sprøyting krever fortsatt verneutstyr.
5 # Malingen på en ny bu flasser etter ett år, bare på sørveggen. Hvilken forklaring er mest sannsynlig? # Sola varmet veggen, så den tørket for fort # Buas eier har malt med feil hånd | Det regner bare på sørvegger | Fargen var for lys for denne veggen # Sterk sol og varm vegg kan gi dårlig feste, og veggen får mest UV-lys etterpå. Sjekk også om treet var tørt.
5 # Du skal undersøke hvilken olje som beskytter treverk best mot vann. Hva er en god måling? # Veie bitene før og etter at de har ligget i vann # Se hvilken bit som er blankest | Lukte på bitene etter en time | Spørre hvilken olje flest har kjøpt # Økt masse er vann som er trukket inn. Bruk like biter, lik tid og en bit uten olje til sammenligning.
5 # En bro ved sjøen skal vare i 100 år. Forslagene er å male hvert 15. år, eller å bruke forsinket stål som males utenpå. Hva taler for det siste? # Sinken beskytter også der malingen sprekker # Det trengs aldri ettersyn av broen igjen | Broen blir lettere enn om den bare var malt | Det er billigst akkurat den dagen den bygges # To slags vern sammen varer lenger, og det blir færre stengninger. Det koster mer i starten.`,
  P: `
1 # Rust trenger både vann og oksygen. # Jern ruster like fort i helt tørr luft.
1 # Impregnert tre skal leveres som farlig avfall. # Impregnert tre er fin ved når det er tørt.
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
34 # Trykk på det som er gjort **feil**. # Hun leste databladet først. | *Hun tømte malingsresten i sluket. | Hun brukte avsug mens hun slipte. | *Hun kastet linoljefillene krøllet i søppelkassa. # Maling skal leveres som farlig avfall, og linoljefiller kan selvantenne.`,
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
Impregnert avkapp er # farlig avfall # ved|papir|kompost
40 m², 8 m² per liter, ett strøk # 5 L # 10 L|4 L|32 L`
});

/* ============================== 5. VARME OG ENERGI I BYGG ============================== */
yf({
  id: "varme", kap: "Varme og energi i bygg", navn: "Varme på vei ut av huset", ikon: "🌡️", om: "Bygg- og anleggsteknikk. Varmeledning, strømning, stråling, isolasjon, U-verdi og fukt.",
  tips: "Varme går alltid fra varmt til kaldt. Hvilken vei tar den her?",
  F: { vegg: () => vegg(), konv: () => F.bilde("konveksjonrom", { navn: true }), termos: () => F.bilde("termos", { navn: true }), uverdi: () => F.tabell([["Bygningsdel", "U-verdi", "Areal"], ["Vegg", "0,18", "100 m²"], ["Tak", "0,13", "80 m²"], ["Vinduer", "0,80", "20 m²"], ["Gammelt vindu", "2,8", "1 m²"]]) },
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
2 # Hvorfor er det **tomrom** mellom veggene i en termos? # Da kan varmen verken ledes eller strømme # Da blir termosen lettere å bære på tur | Da er det plass til mer drikke inni | Da slipper varmestrålingen lettere ut # Uten partikler er det ingen som kan dytte på hverandre. Den blanke flaten sender strålingen tilbake. # Hva mangler der inne? # termos
2 # Hvilken bygningsdel i tabellen slipper ut mest varme **per kvadratmeter**? # Det gamle vinduet # Taket|Veggen|De nye vinduene # Det har høyest U-verdi, 2,8. # Finn den høyeste U-verdien. # uverdi
2 # Hvor skal dampsperra ligge i veggen? # På den varme siden # På den kalde siden ~ Da kan fukt bli stengt inne i veggen.|Midt i isolasjonen|Utenpå kledningen # Den hindrer at fuktig romluft kommer inn i isolasjonen og blir til vann der det er kaldt. # Hvor kommer den fuktige lufta fra? # vegg
2 # Hvorfor kjennes en metallskrue kaldere enn en treplanke som ligger i samme rom? # Metallet leder varmen bort fra hånda # Metallet har lavere temperatur enn treet ~ De har samme temperatur som rommet. | Treet lager sin egen varme | Metallet trekker til seg kald luft # Du kjenner hvor fort hånda mister varme, ikke temperaturen.
23 # Hvilke tiltak gjør at et gammelt hus holder bedre på varmen? # Tette sprekker|Etterisolere loftet|Tette vinduer med lister # Male huset i en varm farge # Fargen endrer nesten ingenting. Loftet og sprekkene er ofte det billigste å begynne med.
3 # Hvorfor virker isolasjon dårligere når den blir våt? # Vann leder varme bedre enn luft # Vann gjør ulla tyngre og derfor kaldere|Vannet spiser opp ulla over natta|Ulla begynner å lage damp # Lufta mellom fibrene er det som isolerer. Blir den byttet ut med vann, går varmen lettere.
3 # Det drypper av et kaldt vannrør om sommeren, men røret er tett. Hva skjer? # Damp i lufta blir til vann på det kalde røret # Vannet siver gjennom metallet når det er varmt ute | Røret smelter litt på overflaten | Røret ruster, og rust er flytende # Det er kondens. Røret kan isoleres, så lufta ikke treffer den kalde flaten.
3 # Hvorfor er en stålbjelke tvers gjennom ytterveggen et problem? # Den blir en kuldebro # Den blir for lett når det er kaldt|Den gjør veggen for tett for vind|Den stopper all varmestråling # Stål leder varme mye bedre enn isolasjonen rundt. Da blir flaten inne kald, og det kan bli kondens.
3 # En vegg har U-verdi 0,20. Hvor mye varme går gjennom 1 m² når det er 21 °C inne og 1 °C ute? # 4 W # 0,2 W ~ Det er for bare én grads forskjell.|20 W|4,4 W # 0,20 · 1 · 20 = 4 W. Forskjellen er 21 − 1 = 20 grader.
34 # Hvorfor må et tett hus ha ventilasjon? # Fukt og brukt luft må ut # Ellers blir det for lite varme i huset | Ellers blir trykket så lavt at dørene faller av | Ellers slutter isolasjonen å virke etter et år # Folk, matlaging og dusj gir mye fukt. God ventilasjon med varmegjenvinner tar vare på det meste av varmen.
4 # Loftet har U-verdi 0,60 og 80 m². Etter isolering er den 0,15. Hvor mye minker varmetapet gjennom loftet? # Til en firedel # Til halvparten|Til en tidel|Det blir borte # 0,15 er en firedel av 0,60. Areal og temperaturforskjell er de samme.
4 # Et hus blir etterisolert på innsiden. Hva må du passe ekstra på? # At det ikke blir kondens inne i den gamle veggen # At rommet ikke blir større enn før | At vinduene ikke slipper inn mer lys enn før | At kledningen utenpå blir varmere og tar fyr # Den gamle veggen blir kaldere når den ikke får varme innenfra. Dampsperre og fagkunnskap er viktig.
4 # Hvorfor er vann bedre enn luft til å frakte varme fra en sentral og ut i et stort bygg? # Vann kan ta med seg mye varme i små rør # Vann er lettere enn luft når det er varmt | Vann mister ikke varme når det går i rør | Vann stiger alltid av seg selv i alle retninger # Vann har høy varmekapasitet og stor tetthet. Rørene må likevel isoleres.
45 # Du måler 21 °C midt på veggen og 12 °C i hjørnet ved gulvet. Hva er den beste forklaringen? # Isolasjonen mangler eller er dårlig der # Hjørner har alltid et eget klima | Termometeret virker bare midt på veggen | Gulvet suger til seg kulde fra lufta # Forskjellen tyder på en kuldebro eller trekk. Sjekk med termografikamera, og se etter fukt.
5 # To like rom varmes med 1 000 W. I det ene blir det 24 °C, i det andre 17 °C. Hva kan du slutte? # Rom nummer to mister varme lettere # Ovnen i rom to er halvparten så sterk ~ Begge har 1 000 W. | Rom nummer to inneholder mindre luft | Varme blir borte når det er kaldt # Temperaturen slutter å stige når like mye varme går ut som inn. Rom to når den balansen ved lavere temperatur.
5 # Du undersøker hvilket materiale som isolerer best med tre glass varmt vann pakket inn i ull, plast og papir. Hvilket glass mangler? # Et glass uten innpakning # Et glass med kaldt vann|Et glass uten vann|Et større glass med ull # Uten et kontrollglass vet du ikke hvor mye innpakningen hjalp. Bruk vann fra springen som er lunkent til varmt, ikke kokende.
5 # En huseier vil bytte alle vinduene for 200 000 kr, og loftet er uisolert. Hva er et godt råd? # Få regnet på loftet først # Bytt vinduene, for de er lettest å se | Ikke gjør noe, for gamle hus skal være kalde | Mal rommene i varme farger og vent # Et uisolert loft slipper ofte ut mye, og det er billig å isolere. Vinduene kan være riktig senere, særlig hvis de er råtne.`,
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
34 # Trykk på setningene som er **feil** om varme. # Varme er energi som flytter seg. | *Kulden trenger seg inn gjennom veggen. | Stråling går gjennom tomrom. | *Ull lager varme av seg selv. # Det er varmen som går ut, og ulla bare bremser den.`,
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
45 # I hvilken rekkefølge bør energitiltakene i et gammelt hus vanligvis vurderes? # Tette og isolere | Gjenvinne varme | Velge effektiv oppvarming | Styre bruken med tidsur # Først minsker du behovet. Da kan resten av utstyret være mindre.`,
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
    [345, 1.4, r => { const [ting, ut, n] = r.av([["En elmotor", "bevegelse", [80, 85, 90, 95]], ["En LED-lampe", "lys", [30, 35, 40]], ["En oljekjele", "varme til huset", [70, 80, 85]], ["En vedovn", "varme til rommet", [65, 75, 80]]]), e = r.av(n), inn = r.av([200, 400, 500, 800, 1200]), nyt = inn * e / 100; return r.sjanse(.5) ? regn1(`${ting} får tilført ${tall(inn)} kJ og gir ${tall(nyt)} kJ ${ut}. Hva er virkningsgraden?`, e, "%", [R`\eta=\frac{${tall(nyt)}\,\text{kJ}}{${tall(inn)}\,\text{kJ}}=${tall(e / 100)}=${e}\,\%`], { eks: true, feil: [[inn / nyt * 100, "Snu brøken: nyttig delt på tilført."], [100 - e, "Det er den delen som ikke gjorde nytte."]] }) : regn1(`${ting} har virkningsgrad ${e} % og får tilført ${tall(inn)} kJ. Hvor mye blir til ${ut}?`, nyt, "kJ", [R`E_{\text{nyttig}}=\eta\cdot E_{\text{tilført}}`, R`E=${tall(e / 100)}\cdot ${tall(inn)}\,\text{kJ}=${tall(nyt)}\,\text{kJ}`], { eks: true, feil: [[inn - nyt, "Det er tapet. Gang med virkningsgraden."]] }); }],
    [345, 1.1, r => { const f = r.av([2.5, 3, 4]), v = r.av([6000, 9000, 12000]), s = v / f; return r.sjanse(.5) ? regn1(`Et hus trenger ${tall(v)} kWh varme i året. En varmepumpe har varmefaktor ${tall(f)}. Hvor mye strøm bruker den?`, s, "kWh", [R`E_{\text{strøm}}=\frac{${tall(v)}\,\text{kWh}}{${tall(f)}}=${tall(s)}\,\text{kWh}`], { eks: true, feil: [[v * f, "Pumpa trenger mindre strøm enn varmen den gir. Del i stedet."]] }) : regn1(`Et hus trenger ${tall(v)} kWh varme i året. Hvor mye strøm **sparer** en varmepumpe med varmefaktor ${tall(f)} sammenlignet med panelovner?`, v - s, "kWh", [R`\text{varmepumpe: }\frac{${tall(v)}}{${tall(f)}}=${tall(s)}\,\text{kWh}`, R`${tall(v)}-${tall(s)}=${tall(v - s)}\,\text{kWh}`], { eks: true, feil: [[s, "Det er strømmen pumpa bruker. Hvor mye mindre er det enn med ovner?"]], hint: "Panelovner trenger like mange kWh strøm som varmen de gir." }); }]],
  rask: `
Energi kan ikke # bli borte # skifte form|lagres|måles
Nyttig delt på tilført # virkningsgrad # effekt|spenning|varmetap
Flytter varme inn fra ute # varmepumpe # panelovn|sikring|solcelle
Får 100 J, gir 60 J nytte # 60 % # 40 %|160 %|6 %
Bør gjøres før varmepumpe # tette og isolere # male|bytte gulv|kjøpe solceller
Mest strøm i en bolig går til # romvarme # TV|lys|lading`
});
}
