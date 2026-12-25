/* Biologi 2, del 1: metode, enzymer, energi i cellen og veien fra DNA til protein. Formatet står i OPPSKRIFT.md. */
{
/* ---------- Hjelpere (de samme står i biologi-13.js, biologi-13b.js og biologi-13c.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i fig)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # vanlig misforståelse (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter («=» når det bare er én; uten feltet spørres det aldri om å skrive ordet)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring # hint          A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring # hint                 M  grad # spørsmål # setning|*riktig setning|… # forklaring # hint
   S  [{ g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }]   D  [{ g, b: bilde, k: { del: "hva delen gjør" }, o: valg }]
      I D kan i: [deler] stå for dem man aldri blir bedt om å trykke på, u: { del: [andre] } for dem som ikke kan trykkes når «del» er svaret, og v på samme måte for dem som aldri er feilsvar (når de også er riktige).
   L  [{ g, tittel, tekst, fig, q: linjer som i Q uten grad }]: tekster og forsøk med flere spørsmål      X  [[grader, vekt, (r, n) => oppgave], …] */
const W = String.raw, rader = s => (s || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => /^[a-zæøå][A-Z]/.test(s) ? s : s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må komme aller først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av alternativene.", merk: "Les alt før du trykker.", tekst: "Begrepet er forklart i innledningen til temaet.", trykk: "Tenk på formen og plassen til delen.", tall: "Skriv opp hva du vet, og hva du skal finne." };
const enQ = (r, x, fig = {}) => { const [, sp, svar, feil, los, hint, fg] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || HINT[fl ? "flervalg" : "valg"], losning: los, ...(fg ? { fig: fig[fg]() } : {}) }; };
const delnavn = (b, k) => { const s = BILDER[b].deler[k][0]; return b === "reindrift" ? s.replace("\n", " (") + ")" : s.replace(/-\n/g, "").replace(/\n/g, " "); };
const bio = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), D = o.D || [], S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask);
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2)), med = (l, n) => l.filter(x => x.g.includes(n));
  const lag = {
    q: (r, n) => enQ(r, r.av(paa(Q, n)), o.fig),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k), los = f.slice(0, k === 1 ? 3 : 9).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })); return k === 1 ? { type: "valg", sp: `Hvilken påstand ${o.tema} stemmer?`, svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: los } : { type: "flervalg", sp: `Velg alle påstandene ${o.tema} som stemmer.`, riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: los }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv fagbegrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3], hint: x[4] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => { const i = p.indexOf(" = "); return [p.slice(0, i).trim(), p.slice(i + 3).trim()]; }), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2], hint: x[3] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3], hint: x[4] }; },
    s: (r, n) => { const s = r.av(med(S, n)), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t); return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(stor(t[2]))}`.replace(/([.!?»])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") }; },
    // Tegningene: trykk på en del, eller si hva delen med spørsmålstegn heter eller gjør
    d: (r, n) => {
      const x = r.av(med(D, n)), l = Object.keys(x.k), k = r.av(l), nv = delnavn(x.b, k), om = x.k[k], t = r.tall(), los = `**${stor(nv)}**: ${pkt(om)}`, f = r.trekk(l.filter(y => y !== k && !((x.v || {})[k] || []).includes(y)), 3), fig = () => F.bilde(x.b, { ...x.o, spor: k }), ikke = (x.i || []).includes(k), ut = (x.u || {})[k], bl = ut ? { blant: Object.keys(BILDER[x.b].deler).filter(y => !ut.includes(y)) } : {};
      if (!ikke && n < 3 && t < .45) return { type: "trykk", sp: `Finn dette på tegningen, og trykk på det: **${stor(nv)}**`, bilde: x.b, svar: k, ...bl, ...(x.o ? { o: x.o } : {}), losning: [{ t: los, f: F.bilde(x.b, { ...x.o, navn: [k], lys: [k] }) }] };
      if (f.length > 1 && (ikke ? t < .5 : n < 3 ? t < .8 : t < .25)) return { type: "valg", sp: "Hva heter delen med spørsmålstegnet?", fig: fig(), svar: nv, feil: f.map(y => delnavn(x.b, y)), losning: los };
      if (f.length > 1 && (ikke || t < .55)) return { type: "valg", sp: "Hva passer best om delen med spørsmålstegnet?", fig: fig(), svar: om, feil: f.map(y => x.k[y]), losning: los };
      return { type: "trykk", sp: `Trykk på delen som passer til beskrivelsen:\n\n«${pkt(om)}»`, bilde: x.b, svar: k, ...bl, ...(x.o ? { o: x.o } : {}), losning: [{ t: los, f: F.bilde(x.b, { ...x.o, navn: [k], lys: [k] }) }] };
    },
    l: (r, n) => { const x = r.av(med(o.L, n)); return { passasje: { tittel: x.tittel, tekst: x.tekst, fig: x.fig && x.fig() }, deler: rader(x.q).map(q => enQ(r, ["0", ...q], o.fig)) }; }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.2, "p", nar(P, n)], [n < 3 ? 1.5 : .8, "b", B], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [.9, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.3, "s", med(S, n)], [2.2, "d", med(D, n)], [1, "l", med(o.L || [], n)]].filter(x => x[2].length).map(x => [x[0], lag[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, R: _r, A: _a, Y: _y, M: _m, S: _s, D: _d, L: _l, X: _x, rask: _k, tema: _t, fig: _f, ...f } = o;
  ferdighet({ fag: "biologi", trinn: 13, kap: "Biologi 2", ...f, id: "bi2-" + o.id, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Genotyper med hevet skrift: G("XHXh") og G("IAi")
const G = s => "$" + (/^[XY]/.test(s) ? s.match(/X(?![XY])[A-Za-z]|X|Y/g) : s.match(/I[AB]|i/g)).map(a => a.length > 1 ? `${a[0]}^{${a[1]}}` : a).join("") + "$";
const pst = (x, d = 0) => tall(Math.round(x * 100 * 10 ** d) / 10 ** d) + " %", avr = (x, d = 0) => Math.round(x * 10 ** d + 1e-9) / 10 ** d;
// Koordinatsystem med biologiske akser
const graf = o => F.graf({ b: 370, h: 230, rute: true, ...o });
// Søyler med feilfelt (gjennomsnitt ± standardavvik): [[navn, snitt, sd], …]
const stolper = (data, { enhet = "", maks, steg, b = 380, h = 230 } = {}) => {
  const topp0 = maks || Math.max(...data.map(d => d[1] + d[2])), st = steg || [1, 2, 5, 10, 20, 25, 50, 100, 200].find(s => topp0 / s <= 6), topp = Math.ceil(topp0 / st) * st, y = v => h - 36 - v / topp * (h - 66), w = (b - 60) / data.length; let s = "";
  for (let v = 0; v <= topp + 1e-9; v += st) s += `<path d="M46 ${rd(y(v))}H${b - 6}" stroke="${FARGE.ink}" stroke-width="1" opacity=".2"/>` + F.tx(40, y(v) + 5, tall(v), { s: 13, a: "end", v: 600 });
  data.forEach(([n, m, sd], i) => { const x = 52 + (i + .5) * w; s += A.voks(`<rect x="${rd(x - w * .27)}" y="${rd(y(m))}" width="${rd(w * .54)}" height="${rd(y(0) - y(m))}" rx="4" fill="${fv(["bla", "oransje", "gronn", "lilla"][i % 4])}" stroke="#1d1a2f" stroke-width="2"/>`, "opp", .2 + i * .2) + A.vis(F.linje(x, y(m + sd), x, y(m - sd), { b: 2.6 }) + F.linje(x - 9, y(m + sd), x + 9, y(m + sd), { b: 2.6 }) + F.linje(x - 9, y(m - sd), x + 9, y(m - sd), { b: 2.6 }), .8 + i * .2) + F.tx(x, h - 14, n, { s: 14, v: 600 }); });
  return F.svg(b, h, s + F.linje(46, y(0), b - 6, y(0), { b: 2.5 }) + F.tx(6, 14, enhet, { s: 13, a: "start", v: 600 }), { alt: "Søyler med feilfelt", maks: 480 });
};

/* ---------- 1. Undersøk som en biolog ---------- */
// Tenkte forsøk: beskrivelse # det vi endrer # det vi måler # det vi holder likt # kontrollgruppe # nullhypotese
const FORSOK = rader(`
En klasse undersøker om lysstyrken påvirker hvor mye oksygen vannplanten hornblad lager. Planten får lys fra en lampe på 10, 20, 30 og 40 cm avstand, og boblene telles i to minutter. # avstanden til lampen # antall bobler på to minutter # temperaturen i vannet|mengden CO₂ i vannet|hvilken plante som brukes # en plante som står i mørke # Lysstyrken har ingen virkning på antall bobler
Bygg sås i potter som vannes med 0, 50, 100 og 200 mmol/L saltløsning. Etter tre uker veies de tørkede plantene. # saltinnholdet i vannet # tørrvekten til plantene # jordtypen i pottene|antall timer med lys|mengden vann per potte # planter som vannes med rent vann # Saltinnholdet har ingen virkning på tørrvekten
Gjær blandes med lik mengde glukose, sukrose, laktose eller stivelse. Gassen samles i 30 minutter. # typen karbohydrat # volumet av gassen # temperaturen i vannbadet|mengden gjær|hvor lenge gassen samles # gjær i vann uten sukker # Typen karbohydrat har ingen virkning på gassmengden
Potetbiter legges i sukkerløsninger med ulik konsentrasjon i en time og veies før og etter. # konsentrasjonen av sukker # endringen i masse # størrelsen på potetbitene|temperaturen i løsningen|tiden i løsningen # potetbiter i destillert vann # Konsentrasjonen har ingen virkning på massen
Forskere setter opp kasser for blåmeis med hull på 26, 28 og 32 mm og ser hvilke som blir brukt. I området er 28 mm det vanlige. # størrelsen på hullet # andelen kasser med reir # høyden på kassene|avstanden til skogkanten|når kassene henges opp # kasser med den vanlige størrelsen, 28 mm # Hullstørrelsen har ingen virkning på bruken av kassene
Amylase blandes med stivelse ved 10, 25, 37 og 60 °C. Tiden til all stivelsen er borte, blir målt med jod. # temperaturen # tiden til stivelsen er brutt ned # pH i løsningen|mengden amylase|mengden stivelse # stivelse uten amylase # Temperaturen har ingen virkning på tiden
Åtte ruter i en eng gjødsles med nitrogen, åtte får ingenting. Etter tre år telles planteartene. # tilførselen av nitrogen # antall plantearter i ruta # størrelsen på rutene|når artene telles|hvor ofte enga slås # rutene som ikke gjødsles # Nitrogen har ingen virkning på artsantallet
Vannlopper fra samme mor holdes i vann med og uten lukt av fisk. Lengden på hodet måles når de er voksne. # lukten av fisk i vannet # lengden på hodet # temperaturen i vannet|mengden alger de får|alderen når de måles # vannlopper i vann uten lukt av fisk # Lukten av fisk har ingen virkning på lengden
Karse vokser i lufttette bokser med 200, 400 og 800 ppm CO₂. Etter ti dager måles bladarealet. # innholdet av CO₂ i lufta # bladarealet # antall frø i hver boks|lysmengden per døgn|hvor mye de vannes # karse med vanlig luft, rundt 400 ppm # Mengden CO₂ har ingen virkning på bladarealet
Bakterier dyrkes på agar med små papirskiver med ulike konsentrasjoner av et antibiotikum. Den bakteriefrie ringen måles. # konsentrasjonen av antibiotikumet # diameteren på ringen # hvilken bakteriestamme som brukes|temperaturen i varmeskapet|tykkelsen på agaren # en skive uten antibiotikum # Konsentrasjonen har ingen virkning på ringen
En gruppe ungdommer måler pulsen etter to minutter med trappegang i 60, 80 og 100 trinn per minutt. # tempoet i trappa # pulsen etter to minutter # hvor lenge de går|høyden på trinnene|hvilen før neste runde # pulsen etter hvile, uten trappegang # Tempoet har ingen virkning på pulsen
Larver av øyenstikker får rumpetroll i akvarier med ingen, få eller mange vannplanter. Etter ett døgn telles rumpetrollene. # mengden vannplanter # antall rumpetroll som er igjen # antall rumpetroll ved start|størrelsen på akvariet|antall øyenstikkerlarver # akvarier uten vannplanter # Vannplantene har ingen virkning på hvor mange som overlever
`);
const forsokOppg = (r, n) => {
  const x = r.av(FORSOK), [om, uv, av, like, kon, h0] = x, L = del(like), t = r.tall(), hva = `**${stor(uv)}** er det forskerne endrer (uavhengig variabel). **${stor(av)}** er det de måler (avhengig variabel). ${stor(L.join(", "))} må være likt hver gang.`;
  if (n < 3) return t < .5 ? { type: "valg", sp: `${om}\n\nHva er den **uavhengige** variabelen?`, svar: uv, feil: [av, ...r.trekk(L, 2)], hvis: { [av]: "Det er dette de måler, altså den avhengige variabelen." }, losning: hva, hint: "Den uavhengige variabelen er det forskerne bestemmer selv." } : { type: "valg", sp: `${om}\n\nHva er den **avhengige** variabelen?`, svar: av, feil: [uv, ...r.trekk(L, 2)], hvis: { [uv]: "Dette er det de bestemmer selv, altså den uavhengige variabelen." }, losning: hva, hint: "Den avhengige variabelen er resultatet som måles." };
  if (t < .4) return { type: "sorter", sp: `${om}\n\nSorter det som inngår i forsøket.`, kurver: ["Uavhengig variabel", "Avhengig variabel", "Må holdes likt"], ting: r.bland([[uv, 0], [av, 1], ...L.map(q => [q, 2])]), losning: hva, hint: "Hva bestemmer de selv? Hva leser de av til slutt? Resten må være likt." };
  if (t < .7) { const andre = r.trekk(FORSOK.filter(y => y !== x), 1)[0]; return { type: "valg", sp: `${om}\n\nHva er nullhypotesen?`, svar: h0, feil: [`${stor(uv)} har en virkning, men vi vet ikke hvilken vei`, `${stor(av)} blir nøyaktig like i alle målingene`, `${stor(L[0])} har ingen virkning på resultatet`], losning: `Nullhypotesen sier at det vi undersøker, ikke har noen virkning: «${pkt(h0)}» Den prøver vi å forkaste med dataene.`, hint: "Nullhypotesen handler om det forskerne endrer, og sier at det ikke skjer noe." }; }
  return { type: "valg", sp: `${om}\n\nHva fungerer som kontroll her?`, svar: kon, feil: [`å gjenta målingen med ${uv === "typen karbohydrat" ? "en annen type" : "den høyeste verdien"}`, `å måle ${av} to ganger på rad`, `å la ${L[0]} variere fritt`], losning: `Kontrollen er det vi sammenligner med: ${kon}. Uten den vet vi ikke hva som ville skjedd uansett.`, hint: "Hva må resultatene sammenlignes med?" };
};
bio({
  id: "problemstilling", navn: "Problemstilling og forsøksplan", ikon: "🔍", om: "Gjør en undring om til et forsøk som kan gi et svar.", tema: "om biologiske undersøkelser",
  forklar: () => [
    { t: "Du går langs en bekk og ser at det er mange døgnfluelarver ovenfor kloakkutslippet, men nesten ingen nedenfor. **Hvorfor?** All forskning begynner slik, med en undring. Men en undring er for vid til å undersøkes. Den må gjøres om til en **problemstilling**: et avgrenset spørsmål du kan svare på med data.", f: F.bilde("feltarbeid", { lys: ["haav", "balje"] }) },
    { t: "En god problemstilling nevner det du skal **endre eller sammenligne** og det du skal **måle**.\n\nFor vid: «Hvordan har dyrene det i bekken?»\nGod: «Hvordan påvirker innholdet av oksygen antall døgnfluelarver per kvadratmeter?»", f: F.flyt(["Observasjon", "Problemstilling", "Hypotese", "Forsøk", "Drøfting"]) },
    { t: "**Hypotesen** er et mulig svar som går an å motbevise: «Lite oksygen gir færre døgnfluelarver.» **Nullhypotesen** (H₀) sier at det ikke er noen sammenheng. Statistikk virker slik: Vi spør hvor sannsynlig dataene er *hvis nullhypotesen er riktig*. Er de svært usannsynlige, forkaster vi den." },
    { t: "I et forsøk har du tre slags variabler:\n**Uavhengig**: det du bestemmer (oksygeninnholdet)\n**Avhengig**: det du måler (antall larver)\n**Kontrollerte**: alt som må være likt (temperatur, størrelsen på prøven, tid på året)\n\nEndrer du to ting på en gang, vet du ikke hvilken av dem som ga virkningen.", f: F.tabell([["Variabel", "I forsøket"], ["Uavhengig", "Oksygen i vannet"], ["Avhengig", "Antall larver"], ["Kontrollert", "Temperatur, areal, dato"]]) },
    { t: "En **kontroll** viser hva som skjer uten det du undersøker. **Gjentak** (replikater) viser hvor mye naturen varierer av seg selv. To bekker er for lite: Den ene kan være spesiell av en grunn du ikke vet om. Med tolv bekker jevner tilfeldighetene seg ut." },
    { t: "I naturen kan du ofte ikke styre noe, bare observere. Da finner du en **korrelasjon**, at to ting varierer sammen. Det betyr ikke at den ene *forårsaker* den andre. Kanskje utslippet gir både lite oksygen og giftig ammoniakk, og det er ammoniakken som tar larvene. En slik skjult årsak kalles en **bakenforliggende variabel**.", f: F.flyt(["Utslipp", "Lite oksygen", "Færre larver"]) },
    { t: "Til slutt skal du **drøfte**: Svarer dataene på problemstillingen? Hva er usikkert? **Tilfeldige feil** (litt ulik lengde på hvert håvtak) gir spredning og blir mindre viktige med flere gjentak. **Systematiske feil** (en vekt som alltid viser 2 g for mye) flytter alle tallene samme vei, og da hjelper det ikke å gjenta." },
    { t: "**Husk:** En hypotese blir aldri «bevist». Den blir **styrket** eller **svekket**. Et forsøk som ikke ga det du trodde, er ikke mislykket. Det er et resultat." }
  ],
  Q: `
12 # Hvilken problemstilling er best avgrenset? # Hvordan påvirker pH spiringen hos karsefrø? # Er det viktig med rent vann i naturen?|Hvorfor er planter så forskjellige fra dyr?|Hvordan har karse og andre planter det? # Den beste problemstillingen nevner både det du endrer (pH) og det du måler (spiring). De andre er for vide. # Se etter en som sier både hva som endres, og hva som måles.
1 # Hva er en hypotese? # Et mulig svar som kan prøves # En sannhet som alle forskere er enige om|En liste over utstyret i forsøket|En oppsummering av resultatene til slutt # En hypotese er et begrunnet forslag til svar. Den må kunne vise seg å være feil. # Den lages før forsøket.
12 # Hvorfor trenger et forsøk en kontroll? # For å ha noe å sammenligne med # For å få flere tall å regne på|For å passe på at elevene gjør det riktig|For å kunne endre to variabler samtidig # Kontrollen viser hva som skjer uten det du undersøker. Uten den vet du ikke om endringen hadde kommet uansett. # Hva ville skjedd om du ikke gjorde noe?
1 # Hva kalles den variabelen forskeren selv bestemmer verdien på? # Uavhengig variabel # Avhengig variabel ~ Den avhengige er det du måler.|Kontrollert variabel ~ Den holdes lik hele tiden.|Bakenforliggende variabel ~ Det er en skjult årsak du ikke styrer. # Den uavhengige variabelen settes av forskeren og er ikke avhengig av noe annet i forsøket. # Den er ikke avhengig av resultatet.
2 # Hvorfor må man gjøre flere gjentak i biologiske forsøk? # Levende organismer varierer naturlig # Da blir nullhypotesen alltid forkastet|Da forsvinner alle systematiske feil ~ En systematisk feil er like stor hver gang.|Da trenger man ikke noen kontrollgruppe # To planter av samme art blir aldri helt like. Med flere gjentak ser du hva som er tilfeldig variasjon, og hva som er en virkning. # Tenk på ti planter som får akkurat samme stell.
2 # Hvilken setning er en nullhypotese? # Temperaturen har ingen virkning på spiringen # Høyere temperatur gir raskere spiring|Temperaturen påvirker spiringen på en eller annen måte|Spiringen har ingen virkning på temperaturen # Nullhypotesen sier at det du undersøker, ikke har noen virkning. # Null virkning.
23 # Isbading og godt humør varierer sammen i en undersøkelse. Hva kan du slutte? # At det er en korrelasjon mellom dem # At isbading gjør folk glade ~ Det kan også være at de glade oftere isbader.|At godt humør gjør at folk isbader|At nullhypotesen er bevist # En sammenheng sier ikke hva som er årsaken. Det kan gå begge veier, eller begge deler kan ha en felles årsak. # Er det gjort et forsøk, eller bare en observasjon?
3 # En vekt viser alltid 0,5 g for mye. Hva slags feil er det? # En systematisk feil # En tilfeldig feil ~ Tilfeldige feil går litt opp og litt ned.|En feil som jevner seg ut med flere målinger|En feil i nullhypotesen # Feilen går samme vei hver gang. Flere målinger hjelper ikke. Vekten må nullstilles eller kalibreres. # Går feilen alltid i samme retning?
3 # Hvorfor bør plantene fordeles **tilfeldig** på de to behandlingene? # Så gruppene ikke er ulike fra før # Så resultatene ikke kan forutsies på forhånd|Så hver plante får begge behandlingene|Så man slipper å måle alle plantene # Velger du selv, havner kanskje de friskeste plantene i den ene gruppa. Loddtrekning hindrer det. # Hva kan skje hvis du velger plantene selv?
3 # Hva er forskjellen på hypotese og teori i naturvitenskap? # En teori er godt støttet av mange undersøkelser # En teori er bare en gjetning|En hypotese er bevist, det er ikke en teori|En hypotese gjelder dyr, en teori gjelder planter # I dagligtale betyr «teori» ofte gjetning. I naturvitenskapen er det en forklaring som har tålt svært mange prøver, som evolusjonsteorien. # Tenk på evolusjonsteorien.
34 # Du finner flere blåveis der det er mye hassel. Hva er en mulig **bakenforliggende variabel**? # Kalkrik jord som begge trives i # Antall blåveis du telte|Fargen på blåveisen|At du telte om våren # Begge artene liker kalkrik, varm jord. Da kan de opptre sammen uten at den ene hjelper den andre. # Hva kan gjøre at begge trives samme sted?
4 # Et forsøk ga ingen signifikant forskjell mellom gruppene, og det var tre planter i hver gruppe. Hva er den beste tolkningen? # Forsøket kan ha vært for lite til å vise en forskjell # Det er bevist at behandlingen ikke virker ~ Fravær av bevis er ikke bevis for fravær.|Nullhypotesen er bevist med tre planter|Plantene må ha blitt målt feil # Med få gjentak må forskjellen være svært stor for å synes. Vi kan ikke si at det ikke finnes noen virkning. # Tenk på hvor få planter det var.
4 # Hvorfor er et **blindforsøk** nyttig når elevene skal vurdere hvor grønne bladene er? # Forventningene kan påvirke vurderingen # Elevene ser fargene bedre i mørke|Plantene vokser jevnere når ingen ser på|Da trengs det ikke kontrollgruppe # Vet du hvilken plante som fikk gjødsel, er det lett å se den som litt grønnere. Derfor bør den som vurderer, ikke vite det. # Hva kan skje hvis du vet hvilken plante som fikk gjødsel?
4 # Et mål er **reliabelt**, men ikke **valid**. Hva betyr det? # Du får samme svar hver gang, men måler feil ting # Du måler riktig ting, men svarene spriker|Du får rett svar bare noen ganger|Målingen er både nøyaktig og relevant # Reliabel betyr pålitelig: målingen kan gjentas. Valid betyr gyldig: du måler det du faktisk lurer på. # Reliabel handler om å kunne gjenta.
45 # I et feltforsøk får feltet ved elva gjødsel, og feltet på toppen av bakken er kontroll. Hva er problemet? # Fuktigheten i jorda er også ulik # Det er brukt for lite gjødsel|Feltene ligger for langt fra skolen|Kontrollen burde fått dobbelt så mye # To ting er ulike på en gang: gjødsel og fuktighet. Da kan vi ikke vite hva som ga forskjellen. Begge behandlingene burde vært fordelt på begge stedene. # Hva mer er ulikt mellom de to feltene?
5 # En elev lager 30 målinger av ett blad og skriver n = 30. Hva er innvendingen? # Det er ett gjentak, målt 30 ganger # 30 målinger er for få til å regne snitt|Bladet burde vært målt i mørke|Snittet blir alltid for høyt da # Målinger av det samme bladet sier ingenting om hvor mye *blader* varierer. Dette kalles pseudoreplikasjon. n er antall uavhengige blader, altså 1. # Hvor mange uavhengige blader er undersøkt?
5 # Hva er den beste måten å undersøke om rødrev **forårsaker** nedgang hos rype på? # Fjerne rev i noen områder og sammenligne med like områder # Telle rev og rype i ett område ett år|Spørre jegere om de tror rev tar rype|Telle rype bare der det er mye rev # Bare et forsøk der du endrer mengden rev og har kontrollområder, kan skille årsak fra korrelasjon. Slike forsøk er gjort i Skandinavia. # Årsak krever at noe blir endret, og at noe annet ikke blir det.
5 # Resultatene dine passer ikke med hypotesen. Hva er riktig å gjøre? # Rapportere dem og drøfte mulige grunner # Bytte ut hypotesen og late som den var der hele tiden|Fjerne de målingene som passer dårligst|Gjenta til du får det du ventet, og vise bare det # Resultater som ikke passer, er like verdifulle. Å velge ut data som passer, er forskningsjuks. # Hva er ærlig forskning?
`,
  P: `
12 # En god hypotese kan vise seg å være feil. # En god hypotese er formulert slik at den ikke kan motbevises.
12 # Den avhengige variabelen er det du måler. # Den avhengige variabelen er det du bestemmer selv.
12 # Bare én variabel bør endres om gangen. # Det er lurt å endre flere variabler samtidig for å spare tid.
23 # Gjentak gjør det lettere å se hva som er tilfeldig variasjon. # Ett gjentak er nok hvis du måler svært nøyaktig.
23 # Kontrollgruppen behandles likt på alt unntatt det som undersøkes. # Kontrollgruppen skal stå et annet sted med andre forhold.
34 # En korrelasjon kan skyldes en tredje faktor. # En sterk korrelasjon viser at den ene tingen er årsak til den andre.
34 # Data kan styrke en hypotese, men ikke bevise den for alltid. # Ett godt forsøk er nok til å bevise en hypotese for alltid.
34 # Systematiske feil forsvinner ikke med flere målinger. # Alle feil blir borte bare man måler mange nok ganger.
45 # Loddtrekning hindrer at gruppene er ulike fra starten. # Loddtrekning brukes for å gjøre målingene mer nøyaktige.
45 # Et forsøk uten signifikant forskjell er også et resultat. # Et forsøk uten forskjell er mislykket og bør ikke rapporteres.
`,
  B: `
1 # problemstilling # et avgrenset spørsmål som kan undersøkes med data
2 # nullhypotese # påstanden om at det ikke er noen forskjell eller sammenheng # nullhypotesen|H0
2 # kontrollgruppe # gruppen som ikke får behandlingen, og som du sammenligner med # kontrollgruppen|kontroll
3 # korrelasjon # at to størrelser varierer sammen # samvariasjon
3 # gjentak # flere uavhengige forsøksenheter med samme behandling # replikat|replikater
4 # validitet # om du måler det du faktisk lurer på # gyldighet
4 # reliabilitet # om du får samme resultat når målingen gjentas # pålitelighet
4 # systematisk feil # en feil som flytter alle målingene samme vei # systematiske feil
4 # bakenforliggende variabel # en skjult faktor som påvirker begge tingene du ser på
`,
  R: `
12 # Sett trinnene i en undersøkelse i riktig rekkefølge. # Observere noe du lurer på|Lage en problemstilling|Formulere en hypotese|Planlegge og gjøre forsøket|Tolke dataene og drøfte # Hypotesen må lages før forsøket. Ellers kan du tilpasse den til svaret. # Hva må du ha før du kan planlegge et forsøk?
45 # Klassen vil undersøke om lufttemperaturen påvirker hvor mye vann blader slipper ut. Hva er den beste rekkefølgen? # Finne ut hva som er kjent fra før|Skrive nullhypotese og hypotese|Prøve opplegget på én plante|Fordele plantene tilfeldig på behandlingene|Måle vanntapet hos alle|Teste nullhypotesen med statistikk # Pilotforsøket må komme før hovedforsøket, og loddtrekningen før målingene. # Et prøveforsøk (pilot) gjøres for å oppdage problemer tidlig.
`,
  M: `
34 # Trykk på setningene som er **resultater**, ikke tolkninger. # *I ruta med gjødsel var det 9 arter.|Nitrogen gjør at gresset tar over.|*I ruta uten gjødsel var det 17 arter.|Derfor bør enger ikke gjødsles.|Forskjellen skyldes trolig mangel på lys. # Et resultat er det du har målt eller sett. Forklaringer og råd hører til i drøftingen. # Hvilke setninger kunne et kamera og en teller ha registrert?
`,
  S: [{ g: "34", sp: "Tilfeldig eller systematisk feil?", k: ["Tilfeldig feil", "Systematisk feil"], hint: "Går feilen litt opp og ned, eller alltid samme vei?", t: `
0 # Du starter stoppeklokka litt for tidlig eller for sent # noen ganger for tidlig, andre ganger for sent
0 # Håven dras litt ulikt langt hver gang # det går begge veier
0 # Et frø er litt større enn et annet # naturlig variasjon
0 # Vinden gjør at vekten svinger litt # tallet blir litt for høyt eller litt for lavt
1 # Vekten er ikke nullstilt # alle tallene blir like mye for høye
1 # Termometeret viser alltid 2 °C for lite # alle tallene blir for lave
1 # Du teller bare fuglene du ser, aldri de som gjemmer seg # antallet blir alltid for lavt
1 # Linjalen begynner på 1 cm, men du leser som om den begynner på 0 # alle lengdene blir 1 cm for store` }],
  X: [["1234", 4, forsokOppg], ["5", 1.5, forsokOppg]]
});

// Fem målinger med pent gjennomsnitt: avvikene har kjent kvadratsum
const AVVIK = [[-2, -1, 0, 1, 2], [-3, -1, 0, 1, 3], [-4, -2, 0, 2, 4], [-2, -2, 0, 2, 2], [-4, -4, 0, 4, 4], [-3, -3, 0, 3, 3], [-1, -1, 0, 1, 1], [-5, -1, 0, 1, 5], [-3, -2, 0, 1, 4], [-6, -6, 0, 6, 6], [-4, -1, 0, 2, 3], [-5, -2, 1, 2, 4]];
const MAALT = [["Lengden på fem bjørkeblad", "mm", 34, 60], ["Vekten av fem spissmus", "g", 8, 14], ["Høyden på fem karseplanter", "mm", 30, 70], ["Antall arter i fem ruter", "arter", 10, 25, "Antall arter i fem ruter"], ["Vingelengden til fem løvsangere", "mm", 60, 72], ["Antall egg i fem reir av svartmeis", "egg", 7, 10, "Antall egg i fem reir av svartmeis"], ["Hvilepulsen til fem elever", "slag/min", 56, 78], ["Skallbredden til fem strandkrabber", "mm", 28, 60], ["Lengden på fem ørretunger", "mm", 40, 80]];
const datasett = r => { const [navn, enhet, a, b, hva = `${navn} (${enhet})`] = r.av(MAALT), dv = r.av(AVVIK.filter(d => Math.max(...d) <= a / 2)), m = r.hel(a, b), l = r.bland(dv.map(x => m + x)), ss = dv.reduce((s, x) => s + x * x, 0); return { navn, hva, enhet, m, l, dv, ss, sd: Math.sqrt(ss / 4) }; };
const sdTabell = (d, tom) => F.tabell([["Verdi", "Avvik", "Avvik²"], ...d.l.map(x => [tall(x), tom ? "?" : tall(x - d.m), tom ? "?" : tall((x - d.m) ** 2)]), ["**Sum**", "0", tom ? "?" : `**${tall(d.ss)}**`]]);
const sdLos = d => [{ t: `Gjennomsnittet er $${d.l.reduce((a, b) => a + b, 0)} : 5 = ${d.m}$. Finn avviket fra gjennomsnittet for hver verdi, og kvadrer det:`, f: sdTabell(d) }, { t: `Del kvadratsummen på $n-1 = 4$ og ta kvadratroten:\n$s = \\sqrt{\\frac{${d.ss}}{4}} = \\sqrt{${tall(d.ss / 4)}} ${Number.isInteger(d.sd) ? "=" : "\\approx"} ${tall(avr(d.sd, 2))}$` }];
const normalkurve = (m, s, o = {}) => graf({ x: [m - 4 * s, m + 4 * s], y: [-.09, .5], steg: s, stegY: .5, tallvis: false, xnavn: "", ynavn: "antall", f: [{ f: v => .4 * Math.exp(-((v - m) ** 2) / 2 / s / s), farge: "bla" }], areal: o.k ? [{ f: v => .4 * Math.exp(-((v - m) ** 2) / 2 / s / s), fra: m - o.k * s, til: m + o.k * s, farge: "oransje", d: .8 }] : [], tekst: [-2, -1, 0, 1, 2].map(k => ({ x: m + k * s, y: -.07, t: o.navn ? o.navn(k) : tall(avr(m + k * s, 1)), s: 13 })), h: 210 });
bio({
  id: "dataanalyse", navn: "Gjennomsnitt og standardavvik", ikon: "📊", om: "Regn ut spredning, les feilfelt og avgjør om en forskjell er til å stole på.", tema: "om statistikk i biologi",
  forklar: () => [
    { t: "To klasser måler fem karseplanter hver. Begge får **50 mm** i gjennomsnitt. Men se på tallene: I den ene klassen er alle plantene nesten like. I den andre spriker de voldsomt. Gjennomsnittet forteller ikke det. Vi trenger et tall for **spredningen**.", f: F.tabell([["Klasse", "Målinger (mm)", "Snitt"], ["A", "49, 50, 50, 50, 51", "50"], ["B", "30, 41, 50, 58, 71", "50"]]) },
    { t: "**Gjennomsnittet** er summen delt på antallet. **Medianen** er den midterste verdien når tallene står i rekkefølge. Har du én helt ekstrem verdi, blir gjennomsnittet dratt med, men medianen står stille. **Variasjonsbredden** er største minus minste verdi." },
    { t: `**Standardavviket (s)** sier hvor langt målingene *vanligvis* ligger fra gjennomsnittet. Slik regner du det ut:\n1. Finn avviket fra gjennomsnittet for hver verdi\n2. Kvadrer avvikene (da blir ingen negative)\n3. Legg sammen\n4. Del på n − 1\n5. Ta kvadratroten`, f: F.steg([["s=\\sqrt{\\frac{\\Sigma(x-\\overline{x})^2}{n-1}}", "x med strek over er gjennomsnittet, n er antall målinger"]]) },
    { t: "**Eksempel:** Fem blad er 46, 48, 50, 52 og 54 mm. Gjennomsnittet er 50. Kvadratsummen blir 40, vi deler på 4 og får 10. Kvadratroten av 10 er omtrent **3,16 mm**. Vi skriver resultatet som 50 ± 3,2 mm.", f: sdTabell({ l: [46, 48, 50, 52, 54], m: 50, ss: 40 }) },
    { t: "**Hvorfor n − 1?** Du måler et utvalg, ikke alle bladene i verden. Et lite utvalg får sjelden med de mest ekstreme, så spredningen ser litt for liten ut. Når vi deler på et litt mindre tall, retter vi opp det." },
    { t: "Mange egenskaper hos levende ting er **normalfordelte**: Mange er nær midten, få er svært store eller svært små. Da ligger omtrent **68 %** innenfor ett standardavvik fra gjennomsnittet, og omtrent **95 %** innenfor to.", f: normalkurve(50, 5, { k: 1, navn: k => k ? (k > 0 ? "+" : "−") + Math.abs(k) + "s" : "snitt" }) },
    { t: "I diagrammer tegnes spredningen som **feilfelt**. Her er fire søyler. Er feilfeltene små og langt fra hverandre, er det trolig en ekte forskjell. Overlapper de mye, kan forskjellen skyldes tilfeldigheter.\n\nSjekk alltid i figurteksten om feilfeltet er standardavvik eller **standardfeil** ($\\frac{s}{\\sqrt{n}}$). Standardfeilen sier hvor sikkert *gjennomsnittet* er, og blir mindre jo flere du måler.", f: stolper([["A", 20, 2], ["B", 34, 3], ["C", 24, 7], ["D", 27, 8]], { enhet: "mm" }) },
    { t: "En **statistisk test** gir en **p-verdi**: sannsynligheten for å få minst så stor forskjell hvis nullhypotesen er riktig. Er p under **0,05**, sier vi at forskjellen er **signifikant**. Det betyr ikke at den er stor eller viktig, bare at den neppe er tilfeldig.\n\n**Vanlig feil:** p = 0,03 betyr *ikke* at det er 97 % sjanse for at hypotesen din er riktig." }
  ],
  fig: { ab: () => stolper([["A", 12, 1], ["B", 21, 2]], { enhet: "g" }), cd: () => stolper([["C", 15, 6], ["D", 18, 7]], { enhet: "g" }), n1: () => normalkurve(170, 7, { k: 1 }), n2: () => normalkurve(40, 4, { k: 2 }) },
  Q: W`
1 # Hva forteller standardavviket? # Hvor mye målingene sprer seg # Hvor mange målinger som er gjort|Hvilken måling som er riktig|Hvor stor den største målingen er # Standardavviket er et mål på hvor langt målingene vanligvis ligger fra gjennomsnittet. # To klasser kan ha samme snitt, men ulik …
1 # Hva er medianen i en liste med tall? # Den midterste når de står i rekkefølge # Summen delt på antallet ~ Det er gjennomsnittet.|Det tallet som kommer flest ganger ~ Det er typetallet.|Forskjellen på største og minste ~ Det er variasjonsbredden. # Sett tallene i rekkefølge. Medianen står i midten. # Midt i.
12 # Hvilken gruppe har størst spredning rundt gjennomsnittet? # D: 18 ± 7 g # A: 12 ± 1 g|B: 21 ± 2 g ~ Den har høyest snitt, men liten spredning.|C: 15 ± 6 g # Tallet etter ± er standardavviket. 7 er størst. # Se på tallet etter ±.
2 # Målingene er 4, 5, 5, 6 og 40. Hvilket mål beskriver en vanlig verdi best? # Medianen # Gjennomsnittet ~ Snittet blir 12, og det er større enn fire av de fem målingene.|Den største verdien|Variasjonsbredden # Den ene ekstreme verdien drar gjennomsnittet opp til 12. Medianen er 5. # Hvilket mål blir ikke påvirket av tallet 40?
2 # Hva skjer med standardavviket hvis alle målingene er helt like? # Det blir 0 # Det blir 1|Det blir likt gjennomsnittet|Det kan ikke regnes ut # Ingen måling avviker fra gjennomsnittet, så kvadratsummen er 0. # Hvor store blir avvikene?
23 # Hvor stor andel ligger omtrent i det fargede området (gjennomsnitt ± ett standardavvik)? # 68 % # 50 %|95 % ~ Det gjelder to standardavvik.|34 % ~ Det er bare den ene siden. # I en normalfordeling ligger omtrent 68 % innenfor ett standardavvik på hver side. # Omtrent to av tre. # n1
3 # Skallbredden er normalfordelt med snitt 40 mm og standardavvik 4 mm. Hvor ligger omtrent 95 % av krabbene? # Mellom 32 og 48 mm # Mellom 36 og 44 mm ~ Det er ett standardavvik, altså omtrent 68 %.|Mellom 28 og 52 mm ~ Det er tre standardavvik, altså nesten alle.|Mellom 38 og 42 mm # 95 % ligger innenfor to standardavvik: 40 − 8 = 32 og 40 + 8 = 48. # Gå to standardavvik ut til hver side. # n2
3 # Hva kan du si om forskjellen mellom A og B i figuren? # Den er trolig reell, for feilfeltene er langt fra hverandre # Den er tilfeldig, for søylene er ulike|Den kan ikke vurderes uten medianen|Den er bevist å være viktig for dyrene # Feilfeltene går fra 11 til 13 og fra 19 til 23. De er langt fra å overlappe. En test bør likevel bekrefte det. # Overlapper feilfeltene? # ab
3 # Hva kan du si om forskjellen mellom C og D i figuren? # Den kan skyldes tilfeldigheter # Den er sikker, for D er høyest|C og D er helt like|D har alltid høyere verdi enn C # Feilfeltene overlapper svært mye (9 til 21 og 11 til 25). Forskjellen mellom gjennomsnittene er liten sammenlignet med spredningen. # Sammenlign forskjellen med lengden på feilfeltene. # cd
3 # Hvorfor deler vi på n − 1 og ikke på n i formelen for standardavviket? # Et utvalg viser ofte litt for liten spredning # Den største målingen skal ikke være med|Den første målingen teller aldri|Da blir standardavviket et helt tall # Et utvalg får sjelden med de mest ekstreme verdiene. Å dele på n − 1 gir et litt større og riktigere anslag. # Tenk på forskjellen mellom et utvalg og hele bestanden.
34 # Hva betyr det at en forskjell er **signifikant** på 5 %-nivået? # Så stor forskjell er sjelden hvis H₀ er riktig # Forskjellen er stor og viktig i praksis ~ En bitte liten forskjell kan også være signifikant når utvalget er stort.|Det er 95 % sjanse for at hypotesen er sann|Forskjellen er minst 5 % # p under 0,05 betyr at en så stor forskjell ville kommet av ren tilfeldighet i færre enn 5 av 100 forsøk, hvis nullhypotesen var riktig. # p-verdien regnes ut som om nullhypotesen er riktig.
4 # Hva skjer med **standardfeilen** når antall målinger blir fire ganger så stort? # Den blir omtrent halvert # Den blir fire ganger mindre ~ Vi deler på kvadratroten av n, ikke på n.|Den er uendret ~ Det gjelder standardavviket, som bare varierer litt.|Den blir dobbelt så stor # Standardfeilen er $\frac{s}{\sqrt{n}}$. Når n blir fire ganger så stor, blir kvadratroten dobbelt så stor. # Se på formelen for standardfeil.
4 # En elev tegner linjediagram over antall arter i eng, skog og myr. Hvilket diagram hadde passet bedre? # Søylediagram, for naturtypene er grupper # Spredningsdiagram, for tallene spriker|Linjediagram er best, for alt er tall|Sektordiagram, for alle artene er ulike # Linjer mellom punktene betyr at det finnes verdier imellom. Det finnes ingenting «mellom» skog og myr. # Er det noe mellom kategoriene?
4 # Når passer et **spredningsdiagram** best? # Når du vil se om to målte størrelser henger sammen # Når du skal sammenligne to grupper|Når du skal vise deler av en helhet|Når du bare har én variabel # I et spredningsdiagram er hvert punkt ett individ med to mål, for eksempel lengde og vekt. # Hvert punkt har både en x-verdi og en y-verdi.
45 # Én av åtti målinger er ti ganger større enn resten. Hva er riktig? # Undersøke om det er en målefeil, og oppgi hva du gjør # Fjerne den uten å nevne det|Alltid beholde den og ikke si noe|Bytte den ut med gjennomsnittet # En slik uteligger kan være en skrivefeil, men også et sjeldent og ekte funn. Uansett skal leseren få vite hva du gjorde. # Ærlighet og undersøkelse.
5 # En studie med 20 000 personer finner en signifikant forskjell i høyde på 0,2 cm. Hva er den beste vurderingen? # Den er trolig ekte, men betyr lite # Den er tilfeldig, siden den er så liten|Den er viktig, siden den er signifikant|Den må være en målefeil # Med svært mange målinger blir også bitte små forskjeller signifikante. Signifikant er ikke det samme som viktig. # Skill mellom «sikker» og «stor».
5 # En forsker tester 20 ulike matvarer mot kviser og finner at én av dem gir p = 0,04. Hva er innvendingen? # Ett slikt treff er ventet av ren tilfeldighet # Matvaren er bevist å gi kviser|p må være over 0,05 for å være sikker|20 tester gjør hver test mer nøyaktig # Med grensen 0,05 får du i snitt ett falskt treff per 20 tester, selv om ingenting virker. # 0,05 er 1 av 20.
5 # Hva sier p = 0,30 om nullhypotesen? # Dataene er ikke uvanlige om den er riktig # Den er bevist å være riktig|Den er feil med 30 % sannsynlighet|Forskjellen mellom gruppene er 30 % # Vi kan ikke forkaste nullhypotesen. Det er ikke det samme som å bevise den. # Vi kan forkaste eller ikke forkaste, aldri bevise.
`,
  P: `
12 # Standardavviket har samme enhet som målingene. # Standardavviket er alltid et tall uten enhet.
12 # To grupper kan ha likt gjennomsnitt, men ulik spredning. # Har to grupper likt gjennomsnitt, er spredningen også lik.
23 # Medianen påvirkes lite av én ekstrem verdi. # Gjennomsnittet påvirkes lite av én ekstrem verdi.
23 # I en normalfordeling ligger omtrent 95 % innenfor to standardavvik. # I en normalfordeling ligger omtrent 95 % innenfor ett standardavvik.
34 # Standardfeilen blir mindre når utvalget blir større. # Standardavviket går mot null når utvalget blir større.
34 # En lav p-verdi betyr at dataene passer dårlig med nullhypotesen. # En lav p-verdi betyr at forskjellen er stor.
45 # En signifikant forskjell kan være uten betydning i praksis. # En signifikant forskjell er alltid viktig.
45 # Hva feilfeltene viser, må stå i figurteksten. # Feilfelt viser alltid standardavviket.
`,
  B: `
1 # gjennomsnitt # summen av verdiene delt på antallet # gjennomsnittet|snitt|middelverdi
2 # median # den midterste verdien når tallene står i rekkefølge # medianen
2 # variasjonsbredde # forskjellen mellom største og minste verdi # variasjonsbredden
2 # standardavvik # et mål på hvor mye målingene sprer seg rundt gjennomsnittet # standardavviket
3 # normalfordeling # en klokkeformet fordeling med flest verdier nær midten # normalfordelingen|normalfordelt
4 # standardfeil # et mål på hvor usikkert gjennomsnittet er # standardfeilen
4 # p-verdi # sannsynligheten for minst så stor forskjell hvis nullhypotesen er riktig # p-verdien|p verdi
4 # uteligger # en verdi som ligger svært langt fra de andre # uteliggeren|ekstremverdi
`,
  R: `
23 # Sett trinnene i utregningen av standardavviket i riktig rekkefølge. # Regn ut gjennomsnittet|Finn avviket for hver verdi|Kvadrer avvikene|Legg sammen kvadratene|Del på n − 1|Ta kvadratroten # Kvadratroten kommer til slutt, slik at svaret får samme enhet som målingene. # Du kan ikke finne avvikene før du vet hva de avviker fra.
`,
  X: [
    ["12", 3, r => { const d = datasett(r); return { type: "tall", sp: `${d.hva}:\n**${d.l.map(x => tall(x)).join(" · ")}**\n\nHva er gjennomsnittet?`, svar: d.m, enhet: d.enhet, hint: "Legg sammen alle verdiene og del på antallet.", losning: `$${d.l.join("+")} = ${d.m * 5}$, og $${d.m * 5} : 5 = ${d.m}$. Gjennomsnittet er ${d.m} ${d.enhet}.` }; }],
    ["12", 1.5, r => { const d = datasett(r), l = d.l.slice().sort((a, b) => a - b), med = r.sjanse(.5); return { type: "tall", sp: `${d.hva}:\n**${d.l.map(x => tall(x)).join(" · ")}**\n\nHva er ${med ? "medianen" : "variasjonsbredden"}?`, svar: med ? l[2] : l[4] - l[0], enhet: d.enhet, hint: med ? "Sett tallene i rekkefølge først." : "Største minus minste.", losning: med ? `I rekkefølge: ${l.join(", ")}. Den midterste er ${l[2]}.` : `Største verdi er ${l[4]} og minste er ${l[0]}. ${l[4]} − ${l[0]} = ${l[4] - l[0]}.` }; }],
    ["2", 2, r => { const d = datasett(r); return { type: "tall", sp: `${d.navn} har gjennomsnitt ${d.m} ${d.enhet}. Hva er summen av de kvadrerte avvikene?`, fig: sdTabell(d, true), svar: d.ss, hint: "Trekk gjennomsnittet fra hver verdi, gang hvert avvik med seg selv, og legg sammen.", losning: [{ t: `Avvikene kvadreres og legges sammen. Summen blir ${d.ss}.`, f: sdTabell(d) }] }; }],
    ["34", 4, (r, n) => { let d; do d = datasett(r); while (d.ss === 4); return { type: "tall", sp: n === 3 ? `${d.hva}: Verdiene står i tabellen, og gjennomsnittet er ${d.m}. Regn ut standardavviket. Rund av til to desimaler.` : `${d.hva}:\n**${d.l.map(x => tall(x)).join(" · ")}**\n\nRegn ut standardavviket. Rund av til to desimaler.`, ...(n === 3 ? { fig: F.tabell([["Verdi", "Avvik²"], ...d.l.map(x => [tall(x), tall((x - d.m) ** 2)]), ["**Sum**", `**${d.ss}**`]]) } : {}), svar: avr(d.sd, 2), tol: .011, enhet: d.enhet, hvis: { [tall(avr(Math.sqrt(d.ss / 5), 2))]: "Du delte på n. For et utvalg deler vi på n − 1.", [tall(d.ss / 4)]: "Du har glemt å ta kvadratroten." }, hint: "Del kvadratsummen på n − 1, og ta kvadratroten.", losning: sdLos(d) }; }],
    ["34", 2, r => { const [hva, lav, hoy] = r.av([["Vekten av lemen i gram", 8, 18], ["Lengden på torskeyngel i millimeter", 8, 40], ["Lengden på furunåler i millimeter", 8, 14], ["Bredden på blad av selje i millimeter", 6, 12]]), m = r.hel(lav, hoy) * 5, s = r.hel(2, 9), k = r.hel(1, 2), opp = r.sjanse(.5); return { type: "tall", sp: `${hva} er normalfordelt med gjennomsnitt ${m} og standardavvik ${s}. Hva er ${opp ? "den øvre" : "den nedre"} grensen for området der omtrent ${k === 1 ? 68 : 95} % ligger (likt fordelt rundt snittet)?`, svar: m + (opp ? 1 : -1) * k * s, hint: `${k === 1 ? "68 % er ett standardavvik" : "95 % er omtrent to standardavvik"} ut til hver side.`, losning: `${k === 1 ? "Ett standardavvik" : "To standardavvik"} er ${k * s}. $${m} ${opp ? "+" : "-"} ${k * s} = ${m + (opp ? 1 : -1) * k * s}$.` }; }],
    ["45", 2.5, r => { const n = r.av([4, 9, 16, 25, 36, 49, 64, 100]), q = Math.sqrt(n), se = r.hel(1, 8) / r.av([1, 2, 4]), s = avr(se * q, 2); return { type: "tall", sp: `En klasse måler ${n} skjell og finner et standardavvik på ${tall(s)} mm. Hva er **standardfeilen** til gjennomsnittet?`, svar: avr(s / q, 4), tol: .006, enhet: "mm", hvis: { [tall(avr(s / n, 2))]: "Du delte på n. Standardfeilen er standardavviket delt på kvadratroten av n." }, hint: "Standardfeil = standardavvik delt på kvadratroten av antall målinger.", losning: `$\\frac{s}{\\sqrt{n}} = \\frac{${tall(s)}}{\\sqrt{${n}}} = \\frac{${tall(s)}}{${q}} = ${tall(avr(s / q, 4))}$ mm.` }; }],
    ["35", 2.5, r => { const a = r.hel(10, 30), over = r.sjanse(.5), s1 = r.hel(2, 5), s2 = r.hel(2, 5), b = over ? a + r.hel(1, Math.max(1, Math.floor((s1 + s2) / 4))) : a + s1 + s2 + r.hel(4, 10), nv = r.av([["Skygge", "Sol", "cm"], ["Før", "Etter", "arter"], ["Uten", "Med gjødsel", "g"], ["Fjell", "Lavland", "mm"], ["Surt", "Nøytralt", "mg"]]); return { type: "valg", sp: "Søylene viser gjennomsnitt, og feilfeltene viser standardavvik (20 målinger i hver gruppe). Hva er den beste konklusjonen?", fig: stolper([[nv[0], a, s1], [nv[1], b, s2]], { enhet: nv[2] }), valg: ["Det er trolig en reell forskjell", "Dataene viser ingen klar forskjell", "Forskjellen er bevist for all framtid", "Gruppene er nøyaktig like"], svar: over ? "Dataene viser ingen klar forskjell" : "Det er trolig en reell forskjell", hint: "Overlapper feilfeltene mye, eller er det god avstand mellom dem?", losning: over ? `Snittene er ${a} og ${b}, og standardavvikene er ${s1} og ${s2}. Feilfeltene overlapper mye, så forskjellen er liten sammenlignet med spredningen.` : `Feilfeltene går opp til ${a + s1} i den ene gruppa og ned til ${b - s2} i den andre. De overlapper ikke. Med 20 målinger i hver gruppe er det trolig en reell forskjell, men en test bør bekrefte det.` }; }]
  ]
});

/* ---------- 2. Enzymer ---------- */
// Energien gjennom en reaksjon, med og uten enzym. o.navn: skriver på aktiveringsenergien
const topp = (h, slutt) => x => { const s = t => 1 / (1 + Math.exp(-t)); return 40 + (h - 40) * Math.exp(-((x - 4.6) ** 2) / 1.7) + (slutt - 40) * s((x - 5.6) * 2.4) * (1 - .0 * x); };
const energikurve = ({ enzym = true, merk = "", slutt = 15, b } = {}) => graf({ x: [0, 10], y: [0, 100], steg: 10, stegY: 100, tallvis: false, xnavn: "tid", ynavn: "energi", b: b || 370, h: 230, f: [{ f: topp(88, slutt), farge: "rod" }, ...(enzym ? [{ f: topp(60, slutt), farge: "gronn", d: 1 }] : [])], tekst: [{ x: 1, y: 47, t: "stoffer inn", s: 13 }, { x: 8.6, y: slutt + 7, t: "produkter", s: 13 }, ...(merk ? [{ x: 7.1, y: 82, t: merk === "tall" ? "1" : "uten enzym", farge: "rod", s: 14 }, { x: 7.2, y: 56, t: merk === "tall" ? "2" : "med enzym", farge: "gronn", s: 14 }] : [])] });
bio({
  id: "enzymer", navn: "Enzymer og stoffskiftet", ikon: "⚙️", om: "Finn ut hvordan proteiner får livets reaksjoner til å gå fort nok.", tema: "om enzymer",
  forklar: () => [
    { t: "Legg en sukkerbit på bordet. Den ligger der i årevis uten at noe skjer. Spiser du den, er den brutt ned til CO₂ og vann i løpet av timer, ved bare 37 °C. **Hva har cellene dine som bordet mangler?** Svaret er **enzymer**: proteiner som får kjemiske reaksjoner til å gå millioner av ganger raskere, uten at de selv blir brukt opp.", f: F.bilde("enzym", { navn: ["enzym", "sete", "substrat"] }) },
    { t: "Trykk på delene. Stoffet enzymet arbeider med, heter **substrat**. Det passer i **det aktive setet**, en grop med akkurat riktig form og ladning. Når substratet legger seg inn, former enzymet seg tettere rundt det (indusert tilpasning). Så slippes **produktene**, og enzymet er klart for neste.", f: F.bilde("enzym", { utforsk: true }) },
    { t: "**Hvorfor går det fortere?** Alle reaksjoner må over en energitopp før de kommer i gang, omtrent som en stein som må dyttes over en kant før den ruller ned. Toppen heter **aktiveringsenergien**. Enzymet senker toppen ved å holde molekylene riktig vei og strekke på bindingene. Start og slutt er de samme, så enzymet endrer **ikke** hvor mye energi reaksjonen frigjør.", f: energikurve({ merk: "navn" }) },
    { t: "Enzymer er **spesifikke**. Laktase kløyver laktose, men rører ikke sukrose, for formen på setet passer bare til ett stoff. Derfor trenger cellen tusenvis av ulike enzymer. Mange har navn etter substratet og ender på **-ase**: lipase (fett, lipider), protease (protein), DNA-polymerase (bygger DNA)." },
    { t: "Alle reaksjonene i cellen kalles **metabolismen** (stoffskiftet).\n**Katabole** reaksjoner bryter ned og frigjør energi, som celleåndingen.\n**Anabole** reaksjoner bygger opp og krever energi, som proteinsyntesen.\n**ATP** er bindeleddet: Energi fra nedbryting lader ADP til ATP, og ATP driver oppbyggingen.", f: F.bilde("atp", { navn: ["atp", "adp", "inn", "ut"] }) },
    { t: "Noen enzymer trenger hjelp. En **kofaktor** er et ion eller molekyl som må være med, for eksempel jern eller sink. Er hjelperen et organisk molekyl, heter den **koenzym**. Mange koenzymer lages av vitaminer: NAD⁺ av niacin (B₃) og FAD av riboflavin (B₂). Det er en av grunnene til at vi må ha vitaminer." },
    { t: "Enzymer kan også **hemmes**. En **konkurrerende** hemmer ligner substratet og tar plassen i det aktive setet. Mer substrat hjelper, for da vinner det oftere. En **allosterisk** (ikke-konkurrerende) hemmer fester seg et annet sted og endrer formen på setet. Da hjelper det lite med mer substrat.", f: F.bilde("enzymhemming", { navn: true }) },
    { t: "Slik styrer cellen seg selv: I en reaksjonsvei lager enzym 1 stoffet B, enzym 2 gjør B til C, og så videre. Når det er nok av sluttproduktet, hemmer det det **første** enzymet. Det heter **tilbakekobling** (negativ feedback). Da sløser cellen ikke med råstoff.", f: F.flyt(["Stoff A", "Stoff B", "Stoff C", "Sluttprodukt"], { ring: false }) },
    { t: "**Husk:** Enzymet senker aktiveringsenergien, passer til bestemte stoffer, brukes om igjen, og kan reguleres. **Vanlig feil:** Enzymer *gir ikke* reaksjonen energi, og de *lever ikke*. De kan ikke dø, men de kan miste formen. Det kalles denaturering." }
  ],
  fig: { kurve: () => energikurve({ merk: "tall" }), hem: () => F.bilde("enzymhemming", { spor: "konk" }), allo: () => F.bilde("enzymhemming", { spor: "allo" }), vei: () => F.flyt(["A", "B", "C", "D"], { ring: false }) },
  D: [
    { g: "123", b: "enzym", u: { enzym: ["kompleks"], sete: ["enzym", "kompleks"], substrat: ["kompleks"] }, k: { enzym: "Proteinet som får reaksjonen til å gå raskere", sete: "Gropen der stoffet som skal omdannes, passer inn", substrat: "Stoffet enzymet arbeider med", kompleks: "Øyeblikket da stoffet er bundet, og bindingene kan brytes", produkt: "Det som slippes ut når reaksjonen er ferdig" } },
    { g: "345", b: "enzymhemming", k: { konk: "Ligner substratet og tar plassen i det aktive setet", allo: "Fester seg et annet sted og endrer formen på enzymet", vanlig: "Passer i setet og blir omdannet når ingenting er i veien", endret: "Setet har mistet formen, så substratet slipper ikke til" } },
    { g: "234", b: "atp", u: { atp: ["base", "ribose", "fosfat"], adp: ["base", "ribose", "fosfat"] }, k: { atp: "Molekylet med tre fosfatgrupper, klart til å drive arbeid i cellen", adp: "Det som er igjen når den ytterste fosfatgruppen er spaltet av", inn: "Nedbryting av mat, som lader molekylet på nytt", ut: "Sammentrekning av muskler og annet som koster energi" } }
  ],
  Q: `
1 # Hva slags stoffer er nesten alle enzymer? # Proteiner # Karbohydrater|Fettstoffer|Mineraler # Enzymer er proteiner med en bestemt form. (Noen få RNA-molekyler kan også virke som enzymer.) # De er bygd av aminosyrer.
1 # Hva skjer med enzymet når reaksjonen er ferdig? # Det kan brukes om igjen # Det blir en del av produktet|Det er brukt opp og må erstattes|Det blir omdannet til substrat # Enzymet slipper produktene og er klart for et nytt substrat. Ett enzym kan omdanne tusenvis av molekyler i sekundet. # Se på siste del av tegningen av enzymet.
12 # Hvilket stoff bryter enzymet **lipase** ned? # Fett # Protein ~ Det gjør proteaser.|Stivelse ~ Det gjør amylase.|DNA ~ Det gjør nukleaser. # Lipid betyr fett, og endelsen -ase sier at det er et enzym. # Hvilken stoffgruppe heter lipider?
12 # Hva gjør et enzym med aktiveringsenergien? # Senker den # Øker den|Fjerner den helt|Gjør den om til varme # Enzymet senker energitoppen, så flere molekyler kommer over den per sekund. # Lavere kant, lettere å komme over.
2 # Kurvene viser samme reaksjon med og uten enzym. Hvilken er med enzym? # Kurve 2 # Kurve 1 ~ Den har høyest topp, altså størst aktiveringsenergi.|Begge, for de ender likt|Ingen, for energien synker # Med enzym er toppen lavere. Start- og sluttenergien er lik. # Hva gjør enzymet med toppen? # kurve
2 # Hvorfor kløyver ikke laktase sukrose? # Sukrose passer ikke i det aktive setet # Sukrose er altfor stort for alle enzymer|Laktase virker bare i magen|Sukrose har ingen bindinger å bryte # Enzymer er spesifikke: formen og ladningene i det aktive setet passer til ett bestemt stoff eller en gruppe stoffer. # Tenk på formen på gropen.
2 # Hva er en **anabol** prosess? # Å bygge proteiner av aminosyrer # Å bryte ned glukose til CO₂ ~ Det er katabolt.|Å spalte fett til fettsyrer ~ Det er katabolt.|Å bryte ned stivelse i munnen ~ Det er katabolt. # Anabole prosesser bygger store molekyler av små, og krever energi. # Bygges noe opp?
23 # Hva er forskjellen på en katabol og en anabol reaksjon? # Den katabole bryter ned, den anabole bygger opp # Den katabole krever energi, den anabole frigjør den ~ Det er omvendt.|Den katabole skjer i dyr, den anabole i planter|Den katabole trenger enzymer, det gjør ikke den anabole # Katabol: ned og energi ut. Anabol: opp og energi inn. # Anabole steroider bygger muskler.
3 # Hva slags hemmer sitter der spørsmålstegnet er? # En konkurrerende hemmer # En allosterisk hemmer ~ Den fester seg utenfor det aktive setet.|Et koenzym|Et produkt # Den ligner substratet og sitter i det aktive setet. # Hvor på enzymet sitter den? # hem
3 # Hvordan virker hemmeren ved spørsmålstegnet? # Den endrer formen på det aktive setet # Den tar plassen til substratet i setet ~ Det gjør den konkurrerende hemmeren.|Den løser opp hele enzymet|Den gjør om substratet til produkt # En allosterisk hemmer binder et annet sted og gjør at setet ikke lenger passer. # Den sitter ikke i selve gropen. # allo
34 # Penicillin ligner stoffet et bakterieenzym bruker til å bygge celleveggen, og blir sittende i det aktive setet. Hva skjer? # Veggen blir svak, og bakterien sprekker # Bakterien får en tykkere vegg|Enzymet arbeider dobbelt så raskt|Penicillinet blir næring for bakterien # Enzymet er blokkert og kan ikke lage nye tverrbindinger i veggen. Menneskeceller har ikke cellevegg, så de blir ikke rammet. # Hva skjer når veggen ikke kan repareres?
34 # Hvorfor er vitaminet niacin (B₃) viktig for energiomsetningen? # Kroppen lager koenzymet NAD⁺ av det # Det brytes ned og gir ATP direkte|Det er byggesteinen i alle enzymer|Det er et enzym i glykolysen # Vitaminer gir ikke energi selv. NAD⁺ frakter elektroner i celleåndingen, og uten det stopper den. # Hva frakter elektroner i celleåndingen?
3 # Hvorfor trenger cellen ATP som mellomledd? # Den gir energi i små, passe porsjoner # Den lagrer energi i mange år ~ Fett og stivelse er lagre. ATP brukes opp i løpet av sekunder.|Den er det eneste stoffet med energi|Den er lettere å spise enn glukose # Ett glukosemolekyl har mye mer energi enn de fleste reaksjoner trenger. ATP er vekslepenger som passer nesten overalt i cellen. # Tenk på vekslepenger og store sedler.
4 # Sluttproduktet D hemmer enzymet som gjør A til B. Hva skjer når det blir mye D i cellen? # Hele reaksjonsveien bremses # Det lages enda mer D|A brukes opp raskere|Bare reaksjonen fra C til D stopper # Det kalles tilbakekobling. Når det første trinnet stopper, lages det heller ikke B og C. Slik sparer cellen råstoff. # Hva skjer med B og C når det første trinnet bremses? # vei
4 # Et enzym hemmes av stoff X. Når det tilsettes mye mer substrat, blir farten nesten som normalt. Hva slags hemmer er X? # Konkurrerende # Allosterisk ~ Da ville mer substrat hjulpet lite.|Irreversibel ~ Da ville enzymet vært ødelagt for godt.|Et koenzym ~ Det ville hjulpet enzymet. # Med svært mye substrat blir det sjelden at hemmeren når setet først. Det er kjennetegnet på konkurranse. # Hvem vinner kampen om setet når det er mye substrat?
45 # Metanol er giftig fordi et leverenzym gjør det om til skadelige stoffer. Hvorfor kan sykehus gi **etanol** som motgift? # Etanol konkurrerer om det samme setet # Etanol ødelegger enzymet for alltid|Etanol reagerer kjemisk med metanolen|Etanol gjør at leveren lager mer enzym # Enzymet binder etanol sterkere enn metanol. Mens det er opptatt, skiller kroppen ut metanolen uendret. I dag brukes ofte legemidlet fomepizol, som virker på samme måte. # De to stoffene ligner på hverandre.
5 # En reaksjon frigjør 30 kJ/mol uten enzym. Hvor mye frigjør den med enzym? # 30 kJ/mol # Mer enn 30 kJ/mol ~ Enzymet endrer farten, ikke energien som frigjøres.|Mindre enn 30 kJ/mol|Ingenting, enzymet tar energien # Energiforskjellen mellom start og slutt er den samme. Enzymet endrer bare hvor høy toppen på veien er. # Endrer enzymet start og slutt?
5 # Et enzym i en reaksjonsvei mangler på grunn av en mutasjon. Hva er det typiske resultatet? # Stoffet før det manglende trinnet hoper seg opp # Alle stoffene i veien forsvinner|Stoffet etter trinnet hoper seg opp|Reaksjonsveien går baklengs # Ved Føllings sykdom (PKU) mangler enzymet som omdanner aminosyren fenylalanin. Da stiger mengden fenylalanin. Det kan forebygges med tilpasset kosthold fra fødselen. # Tenk på en bilkø foran en stengt bro.
5 # Tre stoffer legges til hver sin prøve med enzym og lite substrat. Med mye substrat forsvinner virkningen av X, men ikke av Y og Z. Fjernes Y ved vasking, virker enzymet igjen, men Z blir sittende. Hva er Z? # En irreversibel hemmer # En konkurrerende hemmer ~ Det er X.|En reversibel allosterisk hemmer ~ Det er Y.|En kofaktor # Z lar seg ikke vaske bort og binder altså varig. X konkurrerer, og Y virker et annet sted, men kan fjernes. # Hva betyr det at Z blir sittende?
`,
  P: `
12 # Et enzym kan brukes mange ganger. # Et enzym blir brukt opp i reaksjonen.
12 # Enzymer senker aktiveringsenergien. # Enzymer tilfører reaksjonen energi.
12 # Hvert enzym passer til bestemte substrater. # Ett enzym kan bryte ned alle slags stoffer.
23 # Enzymer er molekyler og kan ikke dø. # Enzymer er små levende vesener som kan dø.
23 # ATP dannes når ADP får en fosfatgruppe til. # ATP dannes når ADP mister en fosfatgruppe.
34 # En allosterisk hemmer binder utenfor det aktive setet. # En allosterisk hemmer binder i det aktive setet.
34 # Enzymet endrer ikke hvor mye energi reaksjonen frigjør. # Enzymet gjør at reaksjonen frigjør mer energi.
45 # Tilbakekobling hemmer vanligvis et tidlig trinn i reaksjonsveien. # Tilbakekobling hemmer alltid det siste trinnet i reaksjonsveien.
45 # Koenzymer kan være laget av vitaminer. # Koenzymer er proteiner som bryter ned vitaminer.
`,
  B: `
1 # substrat # stoffet et enzym arbeider med # substratet
1 # aktivt sete # stedet på enzymet der stoffet passer inn # aktive setet|det aktive setet
2 # aktiveringsenergi # energien som må til for at en reaksjon skal komme i gang # aktiveringsenergien
2 # metabolisme # alle kjemiske reaksjoner i en organisme # metabolismen|stoffskifte|stoffskiftet
3 # katabol # reaksjon som bryter ned stoffer og frigjør energi # katabole|katabolsk
3 # anabol # reaksjon som bygger opp stoffer og krever energi # anabole|anabolsk
3 # koenzym # organisk molekyl som enzymet må ha hjelp av for å virke # koenzymer
4 # allosterisk hemmer # stoff som binder utenfor det aktive setet og endrer formen på enzymet
4 # konkurrerende hemmer # stoff som ligner substratet og tar plassen i det aktive setet
4 # tilbakekobling # at sluttproduktet bremser et tidlig trinn i reaksjonsveien # negativ tilbakekobling|feedback|negativ feedback
`,
  R: `
12 # Hva skjer når et enzym arbeider? Sett i rekkefølge. # Substratet kommer inn i det aktive setet|Enzymet former seg tettere rundt substratet|Bindinger i substratet brytes|Produktene slippes ut|Enzymet tar imot et nytt substrat # Enzymet er uendret til slutt og kan starte på nytt. # Hva må skje før bindinger kan brytes?
`,
  A: `
23 # Koble enzymet til det det gjør. # amylase = bryter ned stivelse|lipase = bryter ned fett|protease = bryter ned protein|laktase = bryter ned melkesukker|DNA-polymerase = bygger ny DNA-tråd|ATP-syntase = lager ATP av ADP og fosfat|cellulase = bryter ned cellulose #
`,
  Y: `
23 # Enzymet senker [aktiveringsenergien|temperaturen|konsentrasjonen], men det endrer ikke hvor mye energi reaksjonen [frigjør|starter|hemmer]. Etterpå er enzymet [uendret|brukt opp|et substrat]. # Enzymet er en katalysator: det påvirker farten, ikke start- og sluttenergien. # Tenk på energikurven.
4 # En konkurrerende hemmer sitter i [det aktive setet|membranen|kofaktoren]. Virkningen blir svakere med mer [substrat|hemmer|produkt]. En allosterisk hemmer [endrer formen på|konkurrerer om|løser opp] det aktive setet. # Konkurranse kan vinnes med mye substrat. En formendring kan ikke det. # Hvem kjemper om plassen?
`,
  S: [{ g: "234", sp: "Bryter reaksjonen ned eller bygger den opp?", k: ["Katabol (ned)", "Anabol (opp)"], hint: "Blir molekylene større eller mindre?", t: `
0 # glykogen blir til glukose # et stort molekyl blir delt i små
0 # glukose blir til CO₂ og vann # energien brukes til å lage ATP
0 # fett blir til fettsyrer og glyserol # et stort molekyl spaltes
0 # protein blir til aminosyrer # bindingene mellom aminosyrene brytes
1 # aminosyrer blir til protein # det krever energi
1 # CO₂ blir til sukker i kloroplasten # det krever ATP og NADPH
1 # glukose blir til stivelse # mange små blir til et stort
1 # nukleotider blir til en DNA-tråd # DNA-polymerase bygger tråden` }],
  rask: `
Bryter ned fett # lipase # amylase|protease|laktase
Bryter ned stivelse # amylase # lipase|protease|laktase
Bryter ned protein # protease # lipase|amylase|laktase
Bryter ned melkesukker # laktase # lipase|protease|amylase
Stoffet enzymet jobber med # substrat # produkt|koenzym|hemmer
Bygger opp # anabol # katabol|reversibel|hemmet
Bryter ned # katabol # anabol|allosterisk|passiv
Sitter i det aktive setet # substrat # allosterisk|ribosom|fosfat
ADP + fosfat gir # ATP # NADH|DNA|glukose
Ender ofte på # -ase # -ose|-ol|-in
`
});

// Farten som funksjon av temperatur: stiger til optimum og faller bratt når enzymet mister formen
const tempkurve = (opt, bredde = 1) => t => 100 * Math.exp((t - opt) * .045 / bredde) / (1 + Math.exp((t - opt - 5) * .55)) * 1.07;
const phkurve = (opt, b = 1.1) => p => 100 * Math.exp(-((p - opt) ** 2) / (2 * b * b));
const metning = (vmaks, km) => s => vmaks * s / (km + s);
const PH = [["pepsin", 2, "i magesekken"], ["amylase i spytt", 7, "i munnen"], ["trypsin", 8, "i tynntarmen"], ["et enzym i en jordbakterie", 6, "i sur jord"], ["et enzym i lysosomer", 5, "i lysosomene"]];
const TEMP = [["en bakterie i en varm kilde", 72], ["et menneske", 38], ["en bakterie i kaldt havvann", 16], ["en gjærsopp", 32], ["en torsk", 14], ["en bakterie i varm kompost", 58]];
bio({
  id: "enzymfart", navn: "Hvor fort arbeider enzymet?", ikon: "🌡️", om: "Se hva temperatur, pH, substrat og hemmere gjør med farten.", tema: "om farten til enzymer",
  forklar: () => [
    { t: "Et eple brunes når du har skåret i det. Et enzym i cellene får stoffer i eplet til å reagere med oksygen fra lufta. Legg eplet i kjøleskapet, og det går saktere. Ha på sitronsaft, og det stopper nesten. **Hva er det kulden og syren gjør?** Farten til et enzym avhenger av forholdene rundt det." },
    { t: "Prøv selv: Dra i temperaturen. **Fra 0 til omtrent 37 °C** stiger farten, for molekylene beveger seg raskere og treffer oftere. **Over 40–45 °C** stuper den. Da er bindingene som holder proteinet sammen, brutt, og det aktive setet har mistet formen. Enzymet er **denaturert**.", f: F.sim("enzymfart", { temp: 20, ph: 7 }, { vis: ["temp"] }) },
    { t: "**Kulde ødelegger ikke enzymet.** Det blir bare tregt, og våkner til når det blir varmt. Sterk varme er annerledes: Et kokt egg blir ikke flytende igjen når det avkjøles. Derfor kan mat fryses og tines, mens koking stopper enzymene for godt.", f: graf({ x: [0, 70], y: [0, 110], steg: 10, stegY: 20, xnavn: "°C", ynavn: "fart (%)", f: [{ f: tempkurve(38), farge: "rod" }], tekst: [{ x: 15, y: 62, t: "raskere treff", s: 13 }, { x: 59, y: 50, t: "denatureres", s: 13 }] }) },
    { t: "Alle enzymer har også et **pH-optimum**. Feil pH endrer ladningene i det aktive setet, så substratet ikke lenger blir holdt fast. Velg pepsin og finn beste pH. Bytt så til trypsin. Hvorfor kan ikke pepsin arbeide i tynntarmen?", f: F.sim("enzymfart", { temp: 37, ph: 7, enzym: "pepsin" }, { vis: ["ph", "enzym"] }) },
    { t: "**Mer substrat** gir raskere reaksjon, men bare til et punkt. Tenk på en kasse i butikken: Er det få kunder, øker farten når det kommer flere. Er det kø, hjelper det ikke med enda flere. Når alle setene er opptatt, er enzymet **mettet**, og farten har nådd **Vmaks**.", f: graf({ x: [0, 50], y: [0, 110], steg: 10, stegY: 20, xnavn: "substrat", ynavn: "fart", f: [{ f: metning(100, 5), farge: "bla" }], asymptote: [{ y: 100, farge: "rod" }], tekst: [{ x: 28, y: 105, t: "Vmaks", farge: "rod", s: 14 }] }) },
    { t: "**Mer enzym** er som å åpne flere kasser: Vmaks blir høyere. Hemmere kjennes igjen på kurven. Med en **konkurrerende** hemmer (oransje) trengs det mer substrat, men til slutt når du samme Vmaks. Med en **allosterisk** hemmer (grønn) blir Vmaks lavere uansett hvor mye substrat du har.", f: graf({ x: [0, 50], y: [0, 110], steg: 10, stegY: 20, xnavn: "substrat", ynavn: "fart", f: [{ f: metning(100, 3), farge: "bla" }, { f: metning(100, 14), farge: "oransje" }, { f: metning(50, 3), farge: "gronn" }] }) },
    { t: "Slik måler du farten: Mål hvor mye produkt som er laget på en viss tid, *helt i starten*, og del på tiden. Etter hvert flater kurven ut fordi substratet tar slutt.\n\n**Eksempel:** 24 mL oksygen på 30 s gir $\\frac{24}{30} = 0{,}8$ mL per sekund." },
    { t: "**Husk:** Lav temperatur gjør enzymet tregt. Høy temperatur og helt feil pH ødelegger formen. Mer substrat hjelper til alle setene er opptatt. Mer enzym gir flere seter." }
  ],
  fig: {
    t1: () => graf({ x: [0, 70], y: [0, 110], steg: 10, stegY: 20, xnavn: "°C", ynavn: "fart (%)", f: [{ f: tempkurve(38), farge: "rod" }] }),
    to: () => graf({ x: [0, 100], y: [0, 110], steg: 10, stegY: 20, xnavn: "°C", ynavn: "fart (%)", f: [{ f: tempkurve(38), farge: "bla" }, { f: tempkurve(75), farge: "rod" }], tekst: [{ x: 30, y: 98, t: "A", farge: "bla", s: 17 }, { x: 66, y: 98, t: "B", farge: "rod", s: 17 }] }),
    met: () => graf({ x: [0, 50], y: [0, 110], steg: 10, stegY: 20, xnavn: "substrat", ynavn: "fart", f: [{ f: metning(100, 4), farge: "bla" }] }),
    hem: () => graf({ x: [0, 50], y: [0, 110], steg: 10, stegY: 20, xnavn: "substrat", ynavn: "fart", f: [{ f: metning(100, 3), farge: "bla" }, { f: metning(100, 14), farge: "oransje" }, { f: metning(50, 3), farge: "gronn" }], tekst: [{ x: 12, y: 90, t: "1", farge: "bla", s: 17 }, { x: 22, y: 50, t: "3", farge: "gronn", s: 17 }, { x: 30, y: 57, t: "2", farge: "oransje", s: 17 }] })
  },
  Q: `
1 # Hva skjer med farten til enzymene i maten når du fryser den? # Den blir svært lav # Den stopper fordi enzymene er ødelagt ~ Når maten tines, virker enzymene igjen.|Den øker|Den er uendret # Kulde gjør at molekylene beveger seg sakte og sjelden treffer hverandre. Enzymene er like hele. # Beveger molekylene seg raskt eller sakte i kulde?
1 # Hva betyr det at et enzym er **denaturert**? # Det har mistet formen sin # Det har fått flere aktive seter|Det er mettet med substrat|Det har delt seg i to like enzymer # Når bindingene som holder proteinet foldet, brytes, passer ikke substratet lenger. # Tenk på hva som skjer med eggehvite i stekepanna.
12 # Hvorfor øker farten når temperaturen stiger fra 10 til 30 °C? # Enzym og substrat treffer hverandre oftere # Enzymet får flere aktive seter|Det blir laget mer enzym|Substratet blir større # Høyere temperatur betyr at molekylene beveger seg raskere. Da blir det flere treff med nok energi. # Hva gjør varme med bevegelsen til molekyler?
12 # Ved hvilken temperatur arbeider dette enzymet omtrent raskest? # 40 °C # 20 °C|55 °C|70 °C # Toppen på kurven ligger rundt 40 °C. Det kalles temperaturoptimum. # Finn toppen på kurven og gå rett ned. # t1
2 # Hvorfor virker ikke pepsin fra magen i tynntarmen? # pH er for høy der # Temperaturen er for lav der ~ Temperaturen er omtrent den samme i hele kroppen.|Det finnes ikke protein der|Tarmen er for trang # Pepsin har optimum ved pH 2. I tynntarmen er pH rundt 8, og da mister pepsin formen. # Hva er forskjellen på innholdet i magen og i tynntarmen?
2 # Hvorfor flater kurven ut når det blir mye substrat? # Alle de aktive setene er opptatt # Enzymet er denaturert|Substratet er brukt opp ~ Mot høyre er det jo mest substrat.|Temperaturen har sunket # Enzymet er mettet. Hvert enzym arbeider så fort det kan. # Tenk på køen i butikken. # met
23 # Hva gir en høyere **maksimal** fart når alle setene er opptatt? # Mer enzym # Mer substrat ~ Det hjelper ikke når alle setene er opptatt.|Mer produkt|Lavere temperatur # Flere enzymer betyr flere seter, omtrent som å åpne flere kasser i butikken. # Hva mangler det, substrat eller seter?
3 # Hva er riktig om enzym B sammenlignet med A? # B er trolig fra en organisme i svært varme omgivelser # B er denaturert ved 60 °C ~ Farten er stigende der.|A virker best ved 75 °C|A og B har samme optimum # B har optimum rundt 75 °C. Slike enzymer finnes hos bakterier i varme kilder. # Les av toppen på hver kurve. # to
3 # En elev varmer enzymet til 80 °C, avkjøler det til 37 °C og tilsetter substrat. Ingenting skjer. Hvorfor? # Varmen har ødelagt formen for godt # Enzymet er fortsatt for varmt|37 °C er for kaldt for enzymet|Substratet ble brukt opp av varmen # Denatureringen går vanligvis ikke tilbake. Kontrollen ville vært enzym som aldri ble varmet opp. # Blir et kokt egg flytende igjen?
34 # Kurve 1 er enzymet alene. Hvilken kurve viser en **konkurrerende** hemmer? # Kurve 2 # Kurve 3 ~ Her blir den høyeste farten lavere. Det er en allosterisk hemmer.|Begge er like mulige|Ingen av dem # Med en konkurrerende hemmer når du nesten samme maksimale fart når det er nok substrat. # Hvilken kurve nærmer seg den samme toppen? # hem
34 # Hva har skjedd i kurve 3, sammenlignet med enzymet alene (kurve 1)? # Den høyeste farten er halvert # Enzymet trenger mer substrat, men når samme fart ~ Det er kurve 2.|Enzymet arbeider raskere ved lite substrat|Temperaturen er høyere # En allosterisk hemmer setter en del av enzymene ut av spill, uansett hvor mye substrat det er. # Sammenlign hvor kurvene flater ut. # hem
3 # Hvorfor måler vi farten helt i starten av reaksjonen? # Fordi substratet minker etter hvert # Fordi enzymet er brukt opp etter ett minutt|Fordi produktet blir til substrat|Fordi temperaturen alltid er 0 °C da # Etter en stund er det mindre substrat igjen, og farten synker av den grunn. Startfarten viser virkningen av det du undersøker. # Hva blir det mindre av mens reaksjonen går?
4 # Fisk i kaldt hav har enzymer med optimum rundt 10–15 °C. Hva skjer trolig hvis de flyttes til 30 °C? # Enzymene deres begynner å miste formen # Enzymene arbeider dobbelt så fort for alltid|Ingenting, for enzymer er like hos alle arter|De får flere enzymer med en gang # Enzymer som er myke nok til å arbeide i kulde, tåler ofte lite varme. # Hva er prisen for å være smidig i kulde?
4 # En bakterie i en varm kilde ga oss **Taq-polymerase**, som brukes i PCR. Hvorfor nettopp den? # Den tåler oppvarming til 95 °C # Den virker best ved romtemperatur|Den er billigere enn alle andre enzymer|Den kan kopiere protein # I PCR varmes blandingen opp igjen og igjen for å skille DNA-trådene. De fleste polymeraser ville blitt denaturert. # Hva skjer i hver runde av PCR?
45 # Høy feber (over 41–42 °C) er farlig. Hva er en grunn? # Proteiner i cellene kan begynne å miste formen # Enzymene fryser fast|Kroppen får for mange enzymer|Blodet får for lav pH av varmen alene # Mange av enzymene våre ligger bare noen få grader unna temperaturen der de begynner å denatureres. # Hvor på temperaturkurven er vi da?
5 # To rør har samme enzym og substrat. Rør A får dobbelt så mye enzym. Hvordan blir mengden produkt **til slutt**? # Like stor i begge # Dobbelt så stor i A ~ Enzymet bestemmer farten, ikke hvor mye substrat det er å omdanne.|Dobbelt så stor i B|Null i B # A blir ferdig raskere, men når alt substratet er brukt, er det laget like mye. # Hva er det som begrenser sluttmengden?
5 # Et forsøk viser at enzymet virker dårligere ved pH 5 enn ved pH 7. Settes pH tilbake til 7, virker det like godt som før. Hva har skjedd? # Ladningene endret seg, men folden var hel # Enzymet ble denaturert for godt|Enzymet ble brukt opp ved pH 5|Substratet ble til enzym # Små endringer i pH kan gå tilbake. Bare når folden er brutt for alvor, er skaden varig. # Kom farten tilbake?
`,
  P: `
12 # Kulde gjør enzymer tregere, men ødelegger dem ikke. # Kulde denaturerer enzymene for godt.
12 # Hvert enzym har en pH der det arbeider best. # Alle enzymer arbeider best ved pH 7.
23 # Varme over optimum gjør at enzymet mister formen. # Jo varmere det er, desto raskere arbeider enzymet, uansett.
23 # Når alle setene er opptatt, hjelper det ikke med mer substrat. # Mer substrat gir alltid raskere reaksjon.
34 # Dobbelt så mye enzym gir omtrent dobbelt så høy maksimal fart. # Dobbelt så mye enzym gir dobbelt så mye produkt til slutt.
34 # Ulike arter kan ha enzymer med ulikt optimum. # Enzymer hos alle arter virker best ved 37 °C.
45 # Mye substrat kan oppheve virkningen av en konkurrerende hemmer. # Mye substrat opphever virkningen av alle hemmere.
45 # Farten bør måles tidlig i reaksjonen. # Farten bør måles når reaksjonen har stoppet.
`,
  B: `
1 # denaturering # at et protein mister formen sin # denaturert|denaturere
2 # optimum # verdien der enzymet arbeider raskest # optimumet|temperaturoptimum
3 # metning # at alle de aktive setene er opptatt # mettet
3 # Vmaks # den høyeste farten en bestemt mengde enzym kan ha
4 # startfart # farten helt i begynnelsen, før substratet har minket # startfarten
4 # temperaturoptimum # temperaturen der enzymet er raskest
`,
  R: `
34 # Hva skjer når et enzym varmes opp fra 5 til 80 °C? # Molekylene beveger seg sakte, og farten er lav|Farten øker fordi det blir flere treff|Farten er på det høyeste|Bindinger i proteinet begynner å ryke|Det aktive setet har mistet formen # Først øker farten, så ødelegges formen. # Hva skjer ved lav temperatur?
`,
  X: [
    ["123", 2.5, (r, n) => { const e = r.av(["pepsin", "trypsin", "amylase"]), opt = { pepsin: 2, trypsin: 8, amylase: 7 }[e], temp = r.sjanse(.45), st = temp ? { enzym: e, ph: opt, temp: r.av([5, 10, 15, 60, 65]) } : { enzym: e, temp: 37, ph: r.av([opt - 4, opt + 4, opt + 3, opt - 3].filter(p => p >= 1 && p <= 12)) }; return { type: "sim", sp: temp ? `Modellen viser ${e}. pH er riktig, men temperaturen er feil. Still den inn så enzymet arbeider på minst 85 % av det beste.` : `Modellen viser ${e} ved 37 °C. Finn en pH der enzymet arbeider på minst 85 % av det beste.`, sim: "enzymfart", start: st, vis: [temp ? "temp" : "ph"], maal: { fart: [85, 100] }, riktige: temp ? { temp: 37 } : { ph: opt }, hint: temp ? "Dette enzymet kommer fra mennesker." : `Hvor i kroppen arbeider ${e}, og er det surt der?`, losning: temp ? "Enzymer fra mennesker arbeider raskest ved 35–40 °C. Over 45 °C begynner de å miste formen." : { pepsin: "Pepsin arbeider i magesekken, der saltsyre gjør pH omtrent 2.", trypsin: "Trypsin arbeider i tynntarmen, der pH er omtrent 8.", amylase: "Amylase i spytt arbeider best ved omtrent nøytral pH, rundt 7." }[e] }; }],
    ["234", 2, r => { const [hvem, opt] = r.av(TEMP); return { type: "valg", sp: "Kurven viser farten til et enzym ved ulike temperaturer. Hvor kommer det trolig fra?", fig: graf({ x: [0, 100], y: [0, 110], steg: 10, stegY: 20, xnavn: "°C", ynavn: "fart (%)", f: [{ f: tempkurve(opt, 1.2), farge: "rod" }] }), svar: hvem, feil: r.trekk(TEMP.filter(x => Math.abs(x[1] - opt) > 15), 3).map(x => x[0]), hint: "Les av temperaturen ved toppen. Hvilken organisme lever ved omtrent den temperaturen?", losning: `Toppen ligger omtrent ved ${opt} °C, og fra rundt ${opt + 5} °C faller farten bratt. Det passer med ${hvem}.` }; }],
    ["123", 1.6, r => { const [hvem, opt, hvor] = r.av(PH); return { type: "valg", sp: "Kurven viser farten til et enzym ved ulik pH. Hvilket enzym er det?", fig: graf({ x: [0, 12], y: [0, 110], steg: 1, stegY: 20, xnavn: "pH", ynavn: "fart (%)", f: [{ f: phkurve(opt), farge: "bla" }] }), svar: hvem, feil: r.trekk(PH.filter(x => Math.abs(x[1] - opt) > 1), 3).map(x => x[0]).slice(0, 3), hint: "Hvor surt er det der enzymet arbeider?", losning: `Toppen er ved pH ${opt}. Det passer med ${hvem}, som virker ${hvor}.` }; }],
    ["2345", 3, (r, n) => { const t = r.av([10, 20, 30, 40, 60]), f = r.av(n < 4 ? [2, 3, 4, 5, 6] : [.2, .4, .5, .8, 1.5, 2.5, 1.2]), v = avr(f * t, 1), [stoff, enh] = r.av([["oksygen", "mL"], ["maltose", "mg"], ["glukose", "mg"], ["karbondioksid", "mL"]]); return { type: "tall", sp: `Et enzym lager ${tall(v)} ${enh} ${stoff} de første ${t} sekundene. Hva er farten i ${enh} per sekund?`, svar: f, enhet: enh + "/s", hvis: { [tall(avr(t / v, 2))]: "Du delte tiden på mengden. Farten er mengde delt på tid." }, hint: "Del mengden på tiden.", losning: `$\\frac{${tall(v)}}{${t}} = ${tall(f)}$ ${enh} per sekund.` }; }],
    ["45", 2.5, r => { const a = r.hel(2, 8), q = r.av([1.5, 2, 2.5, 3]), b = a * q, T0 = r.av([5, 10, 15, 20]); return { type: "tall", sp: `**Q₁₀** forteller hvor mange ganger raskere en reaksjon går når temperaturen øker med 10 °C. Ved ${T0} °C er farten ${a} mg/min, og ved ${T0 + 10} °C er den ${tall(b)} mg/min. Hva er Q₁₀?`, svar: q, hvis: { [tall(b - a)]: "Du fant økningen. Q₁₀ er forholdet mellom fartene." }, hint: "Del den høyeste farten på den laveste.", losning: `$Q_{10} = \\frac{${tall(b)}}{${a}} = ${tall(q)}$. Ofte ligger verdien rundt 2, så lenge enzymet ikke blir ødelagt.` }; }]
  ],
  L: [{ g: "345", tittel: "Forsøk: Potet og hydrogenperoksid", fig: () => F.tabell([["Temperatur", "Oksygen på 30 s"], ["5 °C", "4 mL"], ["20 °C", "11 mL"], ["35 °C", "19 mL"], ["50 °C", "8 mL"], ["75 °C", "0 mL"]]), tekst: "Potetceller har enzymet katalase, som spalter hydrogenperoksid til vann og oksygen. En gruppe la like store potetbiter i like mye hydrogenperoksid ved fem temperaturer og målte oksygenet. Hver måling ble gjort én gang.", q: `
Hva er den avhengige variabelen? # Volumet av oksygen # Temperaturen ~ Den bestemmer gruppa selv.|Størrelsen på potetbitene|Mengden hydrogenperoksid # Volumet av oksygen er det de måler. # Hva leses av til slutt?
Hvorfor ble det ingen oksygen ved 75 °C? # Katalasen var denaturert # Det var ikke noe hydrogenperoksid igjen fra starten|Molekylene sto stille|Oksygenet ble til vann # Varmen ødela formen på enzymet. # Hva gjør sterk varme med proteiner?
Gruppa skriver: «Optimum er 35 °C.» Hva er den beste kommentaren? # Det kan ligge et sted mellom 20 og 50 °C # Det er bevist, for 19 mL er høyest|Det må være 50 °C|Enzymet har ikke noe optimum # De har ikke målt mellom 20 og 35, eller mellom 35 og 50. For å finne optimum trengs flere temperaturer i området. # Hvilke temperaturer ble ikke undersøkt?
Hva vil gjøre resultatet mer pålitelig? # Tre gjentak ved hver temperatur # Større potetbiter ved høy temperatur|Å måle bare ved 35 °C|Å bytte enzym for hver temperatur # Ett gjentak viser ikke hvor mye målingene varierer av seg selv. # Hvor mange ganger ble hver måling gjort?` }]
});

/* ---------- 3. Energi i cellen ---------- */
// Regnskapet per glukosemolekyl: trinn, sted, CO2, ATP direkte, NADH, FADH2
const TRINN = [["Glykolysen", "cytosol", 0, 2, 2, 0], ["Pyruvat → acetyl-CoA", "matriks", 2, 0, 2, 0], ["Krebssyklusen", "matriks", 4, 2, 6, 2]];
const andeTabell = () => F.tabell([["Trinn", "CO₂", "ATP", "NADH", "FADH₂"], ...TRINN.map(([n, , ...x]) => [n.replace("Krebss", "Krebs\u00ads"), ...x.map(String)]), ["**Sum**", "**6**", "**4**", "**10**", "**2**"]]);
bio({
  id: "celleaanding", navn: "Celleåndingen", ikon: "🔋", om: "Følg et glukosemolekyl helt til CO₂, vann og ATP.", tema: "om celleåndingen",
  forklar: () => [
    { t: "Kroppen din bruker opp og lager på nytt omtrent sin egen vekt i ATP **hver dag**. Likevel har du bare rundt 50–100 gram av det til enhver tid. Batteriene må altså lades hele tiden, og det skjer i **celleåndingen**:\n**C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O**", f: F.bilde("atp", { navn: ["atp", "adp"] }) },
    { t: "**Hvorfor ikke bare brenne sukkeret?** Et bål slipper all energien løs på en gang som varme. Cellen tar den ut i små trinn. Elektronene fra glukosen er energirike, og de fraktes av **NAD⁺** og **FAD**, som blir til **NADH** og **FADH₂**. Tenk på dem som drosjer med elektroner.", f: F.bilde("celleaanding", { navn: true }) },
    { t: "**1. Glykolysen** skjer i cytosolen (væsken utenfor mitokondriet) og trenger ikke oksygen. Glukose med 6 karbonatomer deles i to **pyruvat** med 3 karbonatomer. Det koster 2 ATP og gir 4, altså **2 ATP netto** og 2 NADH.", f: F.flyt(["Glukose (6 C)", "2 pyruvat (3 C)", "2 acetyl-CoA (2 C)", "Krebssyklusen"], { ring: false }) },
    { t: "**2. Inn i mitokondriet.** Trykk på delene, og finn **matriks** og **den indre membranen**. I matriks mister hvert pyruvat ett karbonatom som CO₂. Resten, to karbonatomer, blir festet til koenzym A og heter **acetyl-CoA**.", f: F.bilde("mitokondrie", { utforsk: true }) },
    { t: "**3. Krebssyklusen** går rundt i matriks, to ganger per glukose. Acetyl-CoA settes sammen med et stoff med 4 karbonatomer. På veien rundt slippes karbonet ut som CO₂, og elektronene lastes over på NAD⁺ og FAD. Nå er alt karbonet fra glukosen borte. CO₂-en du puster ut, er altså maten din.", f: andeTabell() },
    { t: "**4. Elektrontransportkjeden** sitter i den indre membranen. NADH og FADH₂ leverer elektronene, som går fra protein til protein mot stadig lavere energi. Energien pumper hydrogenioner (H⁺) ut i mellomrommet. Der hoper de seg opp, som vann bak en demning." },
    { t: "Ionene kan bare komme tilbake gjennom **ATP-syntase**, et protein som snurrer rundt som en turbin og lager ATP. Denne måten kalles **kjemiosmose**. Den gir 26–28 av de til sammen **30–32 ATP** per glukose. (Tallene er anslag. Eldre bøker skriver ofte 36–38.) Helt til slutt tar **oksygenet** imot elektronene og blir til vann. Uten oksygen stopper hele kjeden." },
    { t: "**Uten oksygen** må cellen få tømt NADH på en annen måte, ellers stopper også glykolysen. Det er poenget med **gjæring**: Pyruvat, eller et stoff laget av pyruvat, tar imot elektronene. Muskler og melkesyrebakterier lager **laktat**. Gjær lager **etanol og CO₂**. Det gir bare 2 ATP per glukose, men det går fort.", f: F.tabell([["", "Med oksygen", "Gjæring"], ["ATP per glukose", "30–32", "2"], ["Sluttprodukt", "CO₂ og vann", "laktat, eller etanol og CO₂"], ["Sted", "cytosol og mitokondrie", "cytosol"]]) },
    { t: "**Husk rekkefølgen:** glykolyse, acetyl-CoA, krebssyklus, elektrontransport. **Vanlig feil:** Oksygenet blir *ikke* til CO₂. Det blir til vann. Og planter har også celleånding, hele døgnet." }
  ],
  fig: { mito: () => F.bilde("mitokondrie", { tall: ["mellom", "matriks", "indre"] }), tab: andeTabell },
  D: [
    { g: "12", b: "mitokondrie", u: { indre: ["krista", "mellom"], krista: ["indre"] }, v: { indre: ["krista"], krista: ["indre"] }, k: { ytre: "Den glatte hinnen ytterst", indre: "Her sitter elektrontransportkjeden", krista: "Folder som gir plass til mange flere proteiner", matriks: "Væsken innerst, der krebssyklusen går", mellom: "Hit pumpes hydrogenionene", dna: "Arvestoff som mitokondriet har selv, og som du har fått fra moren din" } },
    { g: "2345", b: "celleaanding", k: { glykolyse: "Skjer utenfor mitokondriet og deler glukosen i to", pyruvat: "To molekyler med tre karbonatomer hver", krebs: "En ring av reaksjoner i matriks der resten av karbonet blir til CO₂", baerere: "Frakter energirike elektroner til den indre membranen", kjede: "Bruker energien i elektronene til å pumpe hydrogenioner", oksygen: "Tar imot elektronene helt til slutt", vann: "Dannes når elektroner og hydrogenioner møter oksygen", co2: "Karbonet fra glukosen forlater cellen som dette" } }
  ],
  Q: W`
1 # Hvor i cellen skjer glykolysen? # I cytosolen # I matriks ~ Der går krebssyklusen.|I cellekjernen|I den indre membranen ~ Der sitter elektrontransportkjeden. # Glykolysen skjer i væsken utenfor mitokondriet, og trenger ikke oksygen. # Bakterier har ikke mitokondrier, men de har glykolyse.
1 # Hva er hovedpoenget med celleåndingen? # Å lage ATP # Å lage oksygen ~ Oksygen blir brukt opp.|Å lage glukose ~ Glukosen brytes ned.|Å bygge proteiner # Energien i glukose blir overført til ATP, som cellen kan bruke til nesten alt. # Hva er cellens energivaluta?
12 # Hva blir oksygenet vi puster inn, til? # Vann # Karbondioksid ~ Karbonet i CO₂ kommer fra maten, og oksygenet i CO₂ kommer fra glukose og vann.|Glukose|Laktat # Oksygen tar imot elektroner og hydrogenioner i enden av elektrontransportkjeden og blir til vann. # Hva dannes når oksygen møter hydrogenioner og elektroner?
12 # Hvilke celler hos en bjørk har celleånding? # Alle de levende cellene # Bare cellene i røttene ~ Også bladene har celleånding.|Ingen, planter har fotosyntese i stedet|Bare de cellene som ikke er grønne # Fotosyntesen lager sukker, men cellene må fortsatt bryte det ned for å få ATP. # Trenger bladceller ATP om natta?
2 # Hvor går krebssyklusen? # I matriks i mitokondriet # I cytosolen|I mellomrommet mellom hinnene|I kloroplasten # Enzymene i krebssyklusen ligger i væsken innerst i mitokondriet. # Helt innerst.
2 # Hvilket stoff blir glukose delt i, i glykolysen? # To pyruvat # To laktat ~ Det dannes bare ved gjæring.|Seks CO₂|Tre acetyl-CoA # Glukose har seks karbonatomer og deles i to molekyler med tre hver. # 6 = 3 + 3.
2 # Hva heter elektronbærerne som leverer til elektrontransportkjeden? # NADH og FADH₂ # ATP og ADP ~ De frakter energi i fosfatbindingen, ikke elektroner.|NADPH og RuBP ~ De hører til fotosyntesen.|DNA og RNA # De to bærerne er fulle av energirike elektroner. Tomme heter de NAD⁺ og FAD. # Den ene er laget av vitaminet niacin.
23 # Hvor blir det høy konsentrasjon av hydrogenioner når elektrontransportkjeden arbeider? # 1 # 2 ~ Det er matriks. Ionene pumpes ut derfra.|3 ~ Det er selve membranen med pumpene.|Like mye overalt # Ionene pumpes fra matriks ut i mellomrommet. Så strømmer de tilbake gjennom ATP-syntase. # Demningen ligger mellom de to hinnene. # mito
3 # Hvorfor trengs gjæring når det ikke er oksygen? # For å lage NAD⁺ på nytt, så glykolysen kan gå videre # For å lage mye mer ATP enn vanlig ~ Gjæring gir bare 2 ATP per glukose.|For å lage oksygen til mitokondriene|For å bygge opp glukose igjen # Glykolysen trenger tomme NAD⁺. Når kjeden står stille, må NADH tømmes på en annen måte. # Hva går cellen tom for når NADH ikke blir tømt?
3 # Hvorfor er den indre membranen i mitokondriet foldet? # Det gir plass til flere proteiner i kjeden # Det gjør at mer oksygen kan lagres|Det hindrer DNA-et i å lekke ut|Det holder glukosen fast # Større overflate betyr flere elektrontransportkjeder og flere ATP-syntaser. # Hva sitter i membranen?
3 # Hva er drivkraften som får ATP-syntase til å lage ATP? # Hydrogenioner som strømmer tilbake til matriks # Glukose som presses gjennom membranen|Oksygen som strømmer ut|Varme fra musklene # Energien ligger i forskjellen i konsentrasjon og ladning på hver side av membranen. # Vannet bak demningen.
34 # Hvor mange CO₂ blir dannet fra ett glukosemolekyl i trinnet fra pyruvat til acetyl-CoA og i krebssyklusen til sammen? # 6 # 4 ~ Det er bare krebssyklusen.|2 ~ Det er bare trinnet til acetyl-CoA.|32 # Glukose har seks karbonatomer, og alle blir til CO₂: 2 i overgangen og 4 i krebssyklusen. # Hvor mange karbonatomer har glukose?
34 # Hvorfor gir FADH₂ mindre ATP enn NADH? # Elektronene kommer inn senere i kjeden # FADH₂ har ingen elektroner|FADH₂ dannes utenfor mitokondriet|FADH₂ blir til CO₂ # Elektronene fra FADH₂ hopper over den første pumpen. Da pumpes færre hydrogenioner. # Hvor mange av pumpene får elektronene passere?
4 # Røde blodceller har ikke mitokondrier. Hvordan får de ATP? # Bare fra glykolysen # Fra krebssyklusen i kjernen ~ De har heller ikke kjerne.|De trenger ikke ATP|Direkte fra oksygenet de frakter # De gjør pyruvat om til laktat. Slik bruker de heller ikke av oksygenet de frakter. # Hvilket trinn skjer utenfor mitokondriet?
4 # Cyanid binder seg til det siste proteinet i elektrontransportkjeden. Hva skjer? # Elektronene stopper opp, og ATP-produksjonen faller # Glykolysen stopper først, og resten fortsetter|Cellen lager mer ATP enn før|Oksygenet blir til CO₂ i stedet for vann # Når elektronene ikke kommer fram til oksygenet, stopper pumpingen. Derfor er cyanid svært giftig selv om det er nok oksygen i blodet. # Hva skjer bak en bilkø når veien er stengt?
4 # Brunt fett hos spedbarn lar hydrogenionene lekke tilbake uten å gå gjennom ATP-syntase. Hva blir resultatet? # Energien blir til varme i stedet for ATP # Det lages dobbelt så mye ATP|Mitokondriene slutter å bruke oksygen|Fettet blir til glukose # Proteinet UCP1 er en åpen sluse i demningen. Strømmen gir ingen ATP, bare varme. Dyr i dvale bruker det samme når de våkner. # Hvor blir det av energien når turbinen blir hoppet over?
45 # En løper har høyt innhold av laktat i blodet etter en spurt. Hva forteller det? # Mye glykolyse uten at mitokondriene holdt følge # At kroppen gikk tom for glukose|At oksygenet ble til laktat|At musklene har sluttet å lage ATP # Under harde drag lages pyruvat raskere enn mitokondriene kan ta imot. Laktat er ikke avfall: Hjertet og leveren bruker det etterpå. # Hva blir pyruvat til når det er for mye av det?
5 # Et stoff gjør den indre membranen gjennomtrengelig for H⁺. Oksygenforbruket øker, men ATP synker. Hvorfor? # Kjeden går fort, men trykket bak demningen er borte # ATP-syntase arbeider raskere enn før|Glukosen slipper ut av cellen|Oksygenet blir brukt til gjæring # Uten forskjell i konsentrasjon går pumpene uten motstand, men ingen ioner driver ATP-syntase. # Hva skjer med en turbin når demningen lekker?
5 # Gjær med litt sukker står i en flaske med gjærlås, så ny luft ikke kommer inn. Først lager gjæren CO₂ og nesten ikke etanol, så mye av begge. Hva har skjedd? # Oksygenet er brukt opp, og gjæringen har tatt over # Sukkeret er tatt slutt|Gjæren har begynt med fotosyntese|Etanolen blir til CO₂ # Med oksygen brytes sukkeret helt ned til CO₂ og vann. Når oksygenet er slutt, lager gjæren etanol og CO₂. (Med svært mye sukker gjærer bakegjær noe også når det er oksygen.) # Hva endrer seg i flaska etter hvert?
5 # Pyruvat merket med radioaktivt karbon gis til celler. Hvor finner du det merkede karbonet først utenfor cellen? # I CO₂ # I vannet ~ Vann har ikke karbon.|I oksygenet|I ATP # Karbonatomene slippes ut som CO₂ når acetyl-CoA dannes, og i krebssyklusen. # Hvilket sluttprodukt har karbon?
`,
  P: `
12 # Oksygen brukes helt til slutt og blir til vann. # Oksygenet vi puster inn, blir til karbondioksid.
12 # Planter har celleånding både dag og natt. # Planter har bare celleånding om natta.
12 # Glykolysen kan gå uten oksygen. # Ingen del av celleåndingen kan gå uten oksygen.
23 # Mesteparten av ATP-en lages i den indre membranen i mitokondriet. # Mesteparten av ATP-en lages i glykolysen.
23 # Karbonet i CO₂-en vi puster ut, kommer fra maten. # Karbonet i CO₂-en vi puster ut, kommer fra lufta vi pustet inn.
34 # Gjæring lager NAD⁺ på nytt. # Gjæring gir mer ATP enn vanlig celleånding.
34 # Hydrogenionene pumpes ut i mellomrommet. # Hydrogenionene pumpes inn i matriks av kjeden.
45 # Laktat kan brukes som drivstoff av hjertet. # Laktat er et avfallsstoff kroppen ikke kan bruke.
45 # Karbon fra fett og protein kan også gå inn i krebssyklusen. # Bare karbon fra glukose kan gå inn i krebssyklusen.
`,
  B: `
1 # glykolyse # glukose deles i to pyruvat i cytosolen # glykolysen
2 # pyruvat # stoffet med tre karbonatomer som glukose deles i # pyruvatet|pyrodruesyre
2 # matriks # væsken innerst i mitokondriet # matriksen
2 # krebssyklus # ring av reaksjoner i matriks som gir CO₂ og elektronbærere # krebssyklusen|sitronsyresyklus|sitronsyresyklusen
3 # acetyl-CoA # molekylet med to karbonatomer som går inn i krebssyklusen
3 # NADH # bærer som er lastet med elektroner fra glukosen # =
3 # gjæring # nedbryting av glukose uten oksygen, der elektronene fra NADH ender i pyruvat eller et stoff laget av det # gjæringen|fermentering
4 # kjemiosmose # at hydrogenioner strømmer gjennom en membran og driver produksjonen av ATP # kjemiosmosen
4 # ATP-syntase # proteinet som virker som en turbin og setter fosfat på ADP # ATP syntase|ATP-syntasen
`,
  R: `
12 # Sett trinnene i celleåndingen i riktig rekkefølge. # Glykolysen|Pyruvat blir til acetyl-CoA|Krebssyklusen|Elektrontransportkjeden # Glukosen må deles før den kan gå inn i mitokondriet. # Hva skjer utenfor mitokondriet?
34 # Hva skjer i den indre membranen? Sett i rekkefølge. # NADH leverer elektroner|Elektronene går fra protein til protein|Hydrogenioner pumpes ut i mellomrommet|Ionene strømmer tilbake gjennom ATP-syntase|ATP dannes # Energien går fra elektronene, via ionene, til ATP. # Hvem kommer med elektronene?
45 # Følg et karbonatom fra glukose til lufta. # Glukose|Pyruvat|Acetyl-CoA|Stoffer i krebssyklusen|CO₂ i blodet|CO₂ i lufta du puster ut # Noen karbonatomer slipper ut allerede når pyruvat blir til acetyl-CoA. Dette atomet ble med inn i krebssyklusen. # Hva har flest karbonatomer?
`,
  A: `
23 # Hvor skjer det? # glykolysen = cytosolen|krebssyklusen = matriks|elektrontransportkjeden = den indre membranen|opphoping av H⁺ = mellomrommet mellom hinnene|fotosyntesen = kloroplasten #
`,
  Y: `
23 # Glukose deles i to [pyruvat|laktat|ATP] i [cytosolen|matriks|kjernen]. Elektronene fraktes av [NADH|CO₂|ADP] til den indre membranen, og [oksygen|glukose|nitrogen] tar imot dem til slutt. # Følg elektronene: glukose, NADH, kjeden, oksygen. # Hva leverer elektroner, og hva tar imot dem?
45 # Uten oksygen kan ikke [kjeden|glykolysen|gjæringen] tømme NADH. Da tar [pyruvat|vann|ADP] imot elektronene, og musklene lager [laktat|etanol|oksygen]. Utbyttet er [2|30|6] ATP per glukose. # Gjæring redder glykolysen, men gir lite ATP. # Hva skal til for at glykolysen kan fortsette?
`,
  S: [
    { g: "23", sp: "Glykolyse, krebssyklus eller elektrontransportkjede?", k: ["Glykolyse", "Krebssyklus", "Elektrontransport"], hint: "Tenk på hvor det skjer, og hva som blir laget.", t: `
0 # skjer i cytosolen # utenfor mitokondriet
0 # glukose blir til pyruvat # sukkeret deles i to
0 # finnes også i celler uten mitokondrier # den skjer utenfor mitokondriet
1 # skjer i matriks # innerst i mitokondriet
1 # starter med acetyl-CoA # det festes til et stoff med fire karbonatomer
1 # slipper ut CO₂ # karbonet fra glukosen forsvinner her
2 # bruker oksygen direkte # oksygen tar imot elektronene
2 # lager vann # av oksygen, elektroner og H⁺
2 # pumper hydrogenioner # energien kommer fra elektronene
2 # gir mest ATP # 26–28 av 30–32` },
    { g: "45", sp: "Hva gjelder for vanlig celleånding, for gjæring, eller for begge?", k: ["Bare med oksygen", "Bare gjæring", "Begge"], hint: "Glykolysen er lik i begge.", t: `
0 # glukosen brytes helt ned til CO₂ og vann # krebssyklusen og kjeden må være med
0 # gir 30–32 ATP per glukose # mesteparten fra elektrontransportkjeden
0 # elektronene ender hos oksygen # det blir til vann
1 # elektronene ender hos pyruvat eller et stoff laget av det # slik blir NAD⁺ laget på nytt
1 # sluttproduktet kan være laktat # i muskler og melkesyrebakterier
1 # sluttproduktet kan være etanol # hos gjær
2 # starter med glykolysen # den trenger ikke oksygen
2 # lager NADH i glykolysen # bærerne må tømmes i begge tilfeller
2 # gir ATP # men svært ulike mengder` }
  ],
  X: [
    ["2345", 3, (r, n) => { const g = r.hel(2, n < 4 ? 9 : 20), k = r.hel(0, n < 3 ? 1 : 3); return [
      { type: "tall", sp: `Hvor mange CO₂-molekyler dannes når ${g} glukosemolekyler brytes helt ned?`, svar: 6 * g, hint: "Hvor mange karbonatomer er det i ett glukosemolekyl?", losning: `Hvert glukosemolekyl har 6 karbonatomer, og alle blir til CO₂: $${g} \\cdot 6 = ${6 * g}$.` },
      { type: "tall", sp: `Hvor mange pyruvat får cellen fra ${g} glukosemolekyler i glykolysen?`, svar: 2 * g, hint: "Glukose har 6 karbonatomer, pyruvat har 3.", losning: `Hvert glukosemolekyl gir 2 pyruvat: $${g} \\cdot 2 = ${2 * g}$.` },
      { type: "tall", sp: `Regn med 30 ATP per glukose med oksygen og 2 ATP ved gjæring. Hvor mange glukose må en gjærcelle bruke uten oksygen for å få like mye ATP som av ${g} glukose med oksygen?`, svar: 15 * g, hint: "Finn først hvor mye ATP cellen får med oksygen.", losning: `Med oksygen: $${g} \\cdot 30 = ${30 * g}$ ATP. Uten oksygen: $${30 * g} : 2 = ${15 * g}$ glukose. Derfor bruker gjær mye mer sukker uten oksygen.` },
      { type: "tall", sp: `En celle bryter ned ${g} glukosemolekyler. Hvor mange NADH blir laget i **krebssyklusen**?`, fig: andeTabell(), svar: 6 * g, hvis: { [String(10 * g)]: "Det er summen for alle trinnene." }, hint: "Se på raden for krebssyklusen.", losning: `Krebssyklusen gir 6 NADH per glukose (to runder med 3 hver): $${g} \\cdot 6 = ${6 * g}$.` }
    ][k]; }],
    ["45", 2, r => { const a = r.hel(2, 19); return { type: "tall", sp: `Regn med 2,5 ATP per NADH og 1,5 ATP per FADH₂. Hvor mye ATP gir elektronbærerne fra ${a} glukosemolekyler?`, fig: andeTabell(), svar: 28 * a, hint: "Finn antall NADH og FADH₂ per glukose i nederste rad.", losning: `Per glukose: $10 \\cdot 2{,}5 + 2 \\cdot 1{,}5 = 25 + 3 = 28$ ATP. For ${a} glukose: $${a} \\cdot 28 = ${28 * a}$ ATP. I tillegg kommer 4 ATP per glukose fra glykolysen og krebssyklusen, altså 32 til sammen i beste fall.` }; }],
    ["4", 1.5, r => { const t = r.av([5, 10, 15, 20]), m = r.av([2, 4, 5, 8]), v = r.hel(2, 9), s = v * t * m / 10; return { type: "tall", sp: `Spirende erter på ${m} gram bruker ${tall(s)} mL oksygen på ${t} minutter. Hva er oksygenforbruket i mL per gram per minutt?`, svar: v / 10, hint: "Del volumet på både tiden og massen.", losning: `$\\frac{${tall(s)}}{${m} \\cdot ${t}} = \\frac{${tall(s)}}{${m * t}} = ${tall(v / 10)}$ mL per gram per minutt.` }; }]
  ],
  rask: `
ATP netto i glykolysen # 2 # 4|28|0
CO₂ fra én glukose # 6 # 2|3|12
Karbonatomer i pyruvat # 3 # 2|6|4
Blir oksygen til # vann # CO₂|ATP|glukose
Krebssyklusen skjer i # matriks # cytosol|kjernen|stroma
Glykolysen skjer i # cytosol # matriks|kjernen|stroma
Gjær uten O₂ lager # etanol # laktat|oksygen|vann
Muskel uten nok O₂ # laktat # etanol|oksygen|stivelse
ATP ved gjæring # 2 # 30|12|6
Tom NADH heter # NAD⁺ # ADP|FADH₂|ATP
`
});

bio({
  id: "fotosyntese", navn: "Fotosyntesen", ikon: "🌿", om: "Fra lys til sukker: lysreaksjonene og Calvinsyklusen.", tema: "om fotosyntesen",
  forklar: () => [
    { t: "Et stort tre veier mange tonn. Hvor kommer massen fra? De fleste gjetter på jorda. Men et berømt forsøk på 1600-tallet viste at en pil la på seg over 70 kilo på fem år, mens jorda i potta bare mistet knapt 60 gram. **Treet er laget av luft og vann**, satt sammen med energi fra sola.", f: F.flyt(["CO₂ fra lufta og vann fra røttene", "Lyset gir energi", "Sukker og oksygen"], { ring: false }) },
    { t: "Alt skjer i **kloroplasten**. Trykk på delene. I hinnen til **tylakoidene** sitter klorofyllet, og der foregår **lysreaksjonene**. I væsken rundt, **stroma**, foregår **Calvinsyklusen**. De to delene er avhengige av hverandre.", f: F.bilde("kloroplast", { utforsk: true }) },
    { t: "**Lysreaksjonene, del 1.** Lys treffer klorofyllet i **fotosystem II** og løfter et elektron til høy energi. Elektronet blir sendt videre, og hullet må fylles. Det gjør planten ved å **spalte vann**: Elektronene går til klorofyllet, H⁺ blir igjen inne i tylakoiden, og **oksygen** slippes ut. Oksygenet du puster, kommer altså fra vannet, ikke fra CO₂.", f: F.bilde("lysreaksjon", { navn: ["lys", "ps2", "vann", "oksygen"] }) },
    { t: "**Lysreaksjonene, del 2.** Elektronene går gjennom en transportkjede som pumper H⁺ *inn* i tylakoiden. **Fotosystem I** gir dem et nytt løft med lys, og de ender på NADP⁺, som blir til **NADPH**. Samtidig strømmer H⁺ ut gjennom **ATP-syntase** og lager ATP, akkurat som i mitokondriet.", f: F.bilde("lysreaksjon", { navn: ["cyt", "ps1", "nadph", "syntase", "atp", "ioner"] }) },
    { t: "**Calvinsyklusen** bruker ikke lys direkte, men trenger ATP og NADPH hele tiden. Den har tre deler:\n**Fiksering:** Enzymet **rubisko** fester CO₂ til RuBP (5 C).\n**Reduksjon:** Produktet blir gjort om til det energirike sukkeret **G3P** (3 C).\n**Regenerering:** Mesteparten av G3P blir til nytt RuBP.", f: F.bilde("calvin", { utforsk: true }) },
    { t: "**Regnskapet:** 3 CO₂ inn gir 6 G3P. Bare **én** av dem går ut av syklusen. De fem andre (5 · 3 C = 15 C) blir til 3 RuBP (3 · 5 C = 15 C). Det koster 9 ATP og 6 NADPH. Ett glukosemolekyl trenger to G3P, altså **6 CO₂, 18 ATP og 12 NADPH**.", f: F.tabell([["", "For ett G3P", "For én glukose"], ["CO₂", "3", "6"], ["ATP", "9", "18"], ["NADPH", "6", "12"]]) },
    { t: "**Hvorfor er planter grønne?** Klorofyll fanger mest **blått og rødt** lys. Det grønne blir i større grad kastet tilbake til øynene våre. Karotenoider fanger litt av det klorofyllet går glipp av. Om høsten brytes klorofyllet ned, og da ser vi det gule og oransje som var der hele tiden.", f: graf({ x: [400, 700], y: [0, 110], steg: 50, stegY: 50, tallvis: true, xnavn: "nm", ynavn: "fanget lys", f: [{ f: x => 95 * Math.exp(-((x - 435) ** 2) / 700) + 80 * Math.exp(-((x - 665) ** 2) / 420) + 6, farge: "gronn" }], tekst: [{ x: 475, y: 92, t: "blått", farge: "bla", s: 14 }, { x: 550, y: 22, t: "grønt", farge: "gronn", s: 14 }, { x: 625, y: 80, t: "rødt", farge: "rod", s: 14 }] }) },
    { t: "Rubisko er tregt og gjør feil: Av og til fester det oksygen i stedet for CO₂. Det heter **fotorespirasjon** og sløser energi, særlig når det er varmt. **C₄-planter** som mais samler opp CO₂ rundt rubisko. **CAM-planter** som kaktus åpner spalteåpningene om natta og lagrer CO₂ til dagen. Begge sparer vann." },
    { t: "**Husk:** Lysreaksjonene lager ATP, NADPH og oksygen. Calvinsyklusen bruker ATP og NADPH til å gjøre CO₂ om til sukker. **Vanlig feil:** Calvinsyklusen er ikke en «nattreaksjon». Den stopper kort tid etter at lyset blir borte, for da er det ikke mer ATP og NADPH." }
  ],
  fig: { spek: () => graf({ x: [400, 700], y: [0, 110], steg: 50, stegY: 50, tallvis: true, xnavn: "nm", ynavn: "fanget lys", f: [{ f: x => 95 * Math.exp(-((x - 435) ** 2) / 700) + 80 * Math.exp(-((x - 665) ** 2) / 420) + 6, farge: "gronn" }] }), klp: () => F.bilde("kloroplast", { tall: ["tylakoid", "stroma", "stivelse"] }) },
  D: [
    { g: "12", b: "kloroplast", i: ["stroma", "tylakoid"], k: { stroma: "Væsken der Calvinsyklusen foregår", tylakoid: "En flat pose med klorofyll i hinnen", granum: "En stabel med flate poser", lamell: "En hinne som binder stablene sammen", stivelse: "Lager av sukker", ytre: "Den glatte hinnen ytterst" } },
    { g: "234", b: "lysreaksjon", k: { ps2: "Her blir vann spaltet når klorofyllet har mistet elektroner", vann: "Gir elektroner, H⁺ og oksygen når det spaltes", oksygen: "Avfallet fra lysreaksjonene, som vi er helt avhengige av", ps1: "Gir elektronene et nytt løft før de når NADP⁺", nadph: "Frakter energirike elektroner til Calvinsyklusen", syntase: "Snurrer når hydrogenioner strømmer ut av tylakoiden", ioner: "Hoper seg opp inne i tylakoiden, som vann bak en demning" } },
    { g: "345", b: "calvin", k: { rubisko: "Fester CO₂ til et stoff med fem karbonatomer", pga: "Det første stabile stoffet etter at CO₂ er festet, seks molekyler med tre karbonatomer", energi: "Kommer fra lysreaksjonene og driver syklusen", sukker: "Den ene av seks som forlater syklusen", rubp: "Startstoffet med fem karbonatomer, som må lages på nytt", co2: "Kommer inn gjennom spalteåpningene, tre per runde på tegningen" } }
  ],
  Q: W`
1 # Hvor kommer oksygenet i fotosyntesen fra? # Fra vannet # Fra karbondioksidet ~ Det trodde man lenge, men forsøk med merket oksygen viste at det kommer fra vannet.|Fra glukosen|Fra klorofyllet # Vann spaltes i fotosystem II, og da slippes oksygen ut. # Hva er det som blir spaltet?
1 # Hvor i kloroplasten foregår lysreaksjonene? # I hinnen til tylakoidene # I stroma ~ Der er Calvinsyklusen.|I den ytre membranen|I stivelseskornene # Klorofyllet sitter i tylakoidhinnen. # Hvor sitter klorofyllet?
12 # Hva er de to viktigste stoffene lysreaksjonene leverer til Calvinsyklusen? # ATP og NADPH # Glukose og oksygen|CO₂ og vann ~ De kommer utenfra.|ADP og NADP⁺ ~ De går motsatt vei. # ATP gir energi, og NADPH gir elektroner. # Det ene er energivaluta, det andre frakter elektroner.
12 # Hvilket tall peker på stedet der Calvinsyklusen foregår? # 2 # 1 ~ Det er tylakoiden, der lysreaksjonene foregår.|3 ~ Det er et stivelseskorn.|Ingen av dem # Calvinsyklusen foregår i stroma, væsken rundt tylakoidene. # Væsken rundt posene. # klp
2 # Hvilke farger lys fanger klorofyll mest av? # Blått og rødt # Grønt og gult ~ Grønt lys blir i større grad kastet tilbake. Derfor er bladene grønne.|Bare grønt|Alle farger like mye # Toppene på kurven ligger i det blå og det røde området. # Hvor er kurven høyest, og hvor er den lavest? # spek
2 # Hvilket enzym fester CO₂ i Calvinsyklusen? # Rubisko # ATP-syntase ~ Det lager ATP.|Amylase|Katalase # Rubisko er trolig det vanligste proteinet på jorda. # Navnet er en forkortelse som begynner på ru-.
23 # Hvorfor må vann spaltes i lysreaksjonene? # For å erstatte elektronene klorofyllet har mistet # For å gi planten noe å drikke|For å lage CO₂ til Calvinsyklusen|For å kjøle ned tylakoidene # Når lyset har sendt elektroner av gårde, må de erstattes. De hentes fra vann, og oksygen blir til overs. # Hva mangler klorofyllet etter at lyset har truffet det?
3 # Hva har mitokondriet og kloroplasten til felles? # Begge lager ATP når H⁺ strømmer gjennom ATP-syntase # Begge bruker lys som energikilde|Begge bruker oksygen og lager CO₂|Begge har klorofyll # Kjemiosmose finnes i begge: en kjede pumper H⁺, og ionene driver ATP-syntase på vei tilbake. # Tenk på demningen og turbinen.
3 # Hvorfor stopper Calvinsyklusen en stund etter at lyset er slått av? # Det blir slutt på ATP og NADPH # Rubisko blir ødelagt av mørke|CO₂ finnes bare i lys|RuBP blir til oksygen # Syklusen bruker ikke lys selv, men er avhengig av leveransene fra lysreaksjonene. # Hva leverer lysreaksjonene?
34 # Hvor blir det av de fem G3P-ene som ikke går ut av syklusen? # De blir til tre nye RuBP # De blir til oksygen|De slippes ut som CO₂|De blir til klorofyll # 5 · 3 = 15 karbonatomer blir til 3 · 5 = 15 karbonatomer. Uten RuBP kan ikke rubisko feste mer CO₂. # Hvor mange karbonatomer er det i fem G3P?
34 # Hvor er pH lavest i kloroplasten når det er lyst? # Inne i tylakoiden # I stroma ~ H⁺ pumpes ut av stroma og inn i tylakoiden.|I den ytre membranen|Den er lik overalt # Mange H⁺ gir lav pH. De pumpes inn i tylakoiden og dannes der når vann spaltes. # Mye H⁺ betyr surt.
4 # Hvorfor åpner kaktuser spalteåpningene om natta? # For å ta inn CO₂ uten å miste så mye vann # For å fange lys fra månen|For å slippe ut sukker|For å gjøre fotosyntesen raskere enn hos andre planter # Lufta er kjøligere og fuktigere om natta. CO₂-en lagres som syre og brukes om dagen, når det er lys. # Når fordamper det mest vann?
4 # Mais er en C₄-plante. Når har den størst fordel framfor hvete, som er en C₃-plante? # Når det er varmt, lyst og tørt # Når det er kaldt og overskyet|Når det er mørkt|Når det er svært mye CO₂ i lufta # Mais samler CO₂ rundt rubisko, så oksygenet ikke slipper til. Det koster ATP, og lønner seg når fotorespirasjonen ellers ville vært høy. # Når gjør rubisko flest feil?
4 # Planter får vann med merket oksygen, $\text{H}_2{}^{18}\text{O}$. Hvor havner det merkede oksygenet først? # I oksygengassen # I sukkeret|I CO₂|I ATP # Vann spaltes, og oksygenet slippes ut som gass. Slike forsøk rundt 1940 viste hvor oksygenet kommer fra. # Hva skjer med vannet i fotosystem II?
45 # Et stoff stopper overføringen av elektroner fra fotosystem II. Hva skjer først? # Det lages ikke lenger ATP og NADPH # Rubisko brytes ned|Planten tar opp mer CO₂|Det dannes mer oksygen # Uten strøm av elektroner pumpes det ikke H⁺, og NADP⁺ får ingen elektroner. Så stopper også Calvinsyklusen. Flere ugressmidler virker slik. # Hva er elektronene nødvendige for?
5 # Isolerte tylakoider får lys, ADP, fosfat og NADP⁺, men ingen CO₂. Hva lager de? # ATP, NADPH og oksygen # Glukose og oksygen ~ Sukker lages i stroma, og det trengs CO₂.|Bare CO₂|Ingenting, for CO₂ mangler # Lysreaksjonene trenger ikke CO₂. Så lenge det er nok ADP og NADP⁺, går de av seg selv. # Hvilken del av fotosyntesen skjer i tylakoidene?
5 # CO₂ fjernes brått fra en plante i fullt lys. Hva skjer med mengden RuBP de første sekundene? # Den øker # Den synker ~ RuBP brukes ikke når det ikke er CO₂ å feste.|Den er uendret|Den blir til CO₂ # RuBP lages fortsatt med ATP fra lyset, men rubisko har ikke noe å feste til det. Da hoper det seg opp. Slik kartla forskerne syklusen. # Hva skjer foran et stengt trinn?
5 # Lyset slås brått av, men CO₂ er til stede. Hva skjer med mengden PGA de første sekundene? # Den øker # Den synker ~ PGA lages fortsatt, men blir ikke gjort om til G3P.|Den blir null|Den er uendret # Rubisko fester CO₂ til det RuBP-et som er igjen, og lager PGA. Men uten ATP og NADPH blir ikke PGA omdannet videre. # Hvilket trinn trenger ATP og NADPH?
`,
  P: `
12 # Oksygenet i fotosyntesen kommer fra vann. # Oksygenet i fotosyntesen kommer fra CO₂.
12 # Karbonet i treet kommer fra lufta. # Karbonet i treet kommer mest fra jorda.
12 # Calvinsyklusen foregår i stroma. # Calvinsyklusen foregår i mitokondriene.
23 # Grønt lys er det klorofyllet fanger minst av. # Planter er grønne fordi de bruker mest grønt lys.
23 # Lysreaksjonene lager både ATP og NADPH. # Lysreaksjonene lager glukose direkte.
34 # Calvinsyklusen trenger stadig tilførsel av ATP og NADPH. # Calvinsyklusen går like godt hele natta uten lys.
34 # Bare én av seks G3P går ut av syklusen. # Alle de seks G3P-ene går ut og blir til glukose.
45 # Rubisko kan feste oksygen i stedet for CO₂. # Rubisko fester bare CO₂ og gjør aldri feil.
45 # Kloroplaster stammer trolig fra blågrønnbakterier. # Kloroplaster er omdannede mitokondrier.
`,
  B: `
1 # klorofyll # det grønne fargestoffet som fanger lys # klorofyllet
2 # stroma # væsken i kloroplasten # stromaet
2 # tylakoid # flat pose i kloroplasten med klorofyll i hinnen # tylakoider|tylakoiden
3 # rubisko # enzymet som fester CO₂ til RuBP # rubisco
3 # NADPH # frakter elektroner fra lysreaksjonene til Calvinsyklusen # =
3 # G3P # sukker med tre karbonatomer som er produktet av Calvinsyklusen # =
4 # fotorespirasjon # at rubisko fester oksygen i stedet for CO₂ # fotorespirasjonen
4 # fotolyse # at vann blir spaltet ved hjelp av lys # fotolysen
4 # CAM-plante # plante som tar inn CO₂ om natta og bruker den om dagen # CAM-planter
`,
  R: `
23 # Følg elektronet i lysreaksjonene. # Vann|Fotosystem II|Transportkjeden|Fotosystem I|NADPH # Elektronene hentes fra vann og ender på NADP⁺, med to løft av lys på veien. # Fotosystem II kommer først, selv om det har nummer to. Det ble bare oppdaget sist.
34 # Sett trinnene i Calvinsyklusen i rekkefølge, fra CO₂ kommer inn. # Rubisko fester CO₂ til RuBP|Det dannes PGA med tre karbonatomer|ATP og NADPH gjør PGA om til G3P|Ett G3P går ut av syklusen|Resten blir til nytt RuBP # Fiksering, reduksjon og regenerering. # Hva gjør rubisko?
`,
  Y: `
23 # Lysreaksjonene foregår i [tylakoidene|stroma|matriks] og lager ATP, [NADPH|glukose|CO₂] og oksygen. Calvinsyklusen foregår i [stroma|tylakoidene|kjernen] og bruker [CO₂|oksygen|stivelse]. # Først fanges lyset, så bygges sukkeret. # Hvor sitter klorofyllet?
45 # Når det er varmt og tørt, [lukkes|åpnes|dobles] spalteåpningene. Da synker mengden [CO₂|oksygen|lys] i bladet, og rubisko fester oftere [oksygen|nitrogen|vann]. Det sløser energi. # Fotorespirasjonen øker når det er lite CO₂ og mye O₂ rundt rubisko. # Hva gjør planten for å spare vann?
`,
  S: [{ g: "1234", sp: "Lysreaksjonene eller Calvinsyklusen?", k: ["Lysreaksjonene", "Calvinsyklusen"], hint: "Tenk på hvor det skjer, og om det trengs lys eller CO₂.", t: `
0 # vann spaltes # klorofyllet må få nye elektroner
0 # oksygen slippes ut # det kommer fra vannet
0 # klorofyll fanger energi # i fotosystemene
0 # NADP⁺ blir til NADPH # elektronene ender her
0 # H⁺ pumpes inn i tylakoiden # det driver ATP-syntase
1 # CO₂ blir festet # av rubisko
1 # ATP og NADPH blir brukt # de driver byggingen av sukker
1 # foregår i stroma # væsken rundt tylakoidene
1 # RuBP lages på nytt # syklusen må kunne starte igjen
1 # G3P dannes # sukkeret planten bygger alt av` }],
  X: [
    ["345", 3, r => { const k = r.hel(0, 3), g = r.hel(2, 12), [hva, p] = [["CO₂-molekyler", 6], ["ATP", 18], ["NADPH", 12], ["G3P", 2]][k]; return { type: "tall", sp: `Hvor mange ${hva} trengs for å lage ${g} glukosemolekyler i Calvinsyklusen?`, fig: F.tabell([["For ett G3P ut", ""], ["CO₂ inn", "3"], ["ATP brukt", "9"], ["NADPH brukt", "6"]]), svar: p * g, ...(k < 3 ? { hvis: { [String(p * g / 2)]: "Det er bare nok til ett G3P per glukose. Glukose trenger to." } } : {}), hint: "Ett glukosemolekyl trenger to G3P.", losning: k === 3 ? `Hvert glukosemolekyl er bygd av to G3P: $${g} \\cdot 2 = ${2 * g}$.` : `For én glukose trengs to G3P, altså $2 \\cdot ${p / 2} = ${p}$. For ${g} glukose: $${g} \\cdot ${p} = ${p * g}$.` }; }],
    ["234", 1.5, r => { const n = r.hel(2, 15), k = r.sjanse(.5); return { type: "tall", sp: k ? `Rubisko fester ${3 * n} CO₂-molekyler. Hvor mange PGA (3 karbonatomer) blir dannet?` : `Hvor mange karbonatomer er det til sammen i ${n} RuBP-molekyler?`, svar: k ? 6 * n : 5 * n, hint: k ? "Ett CO₂ (1 C) og ett RuBP (5 C) gir 6 C. Hvor mange molekyler med 3 C blir det?" : "RuBP har fem karbonatomer.", losning: k ? `1 C + 5 C = 6 C, som deles i to PGA. $${3 * n} \\cdot 2 = ${6 * n}$.` : `$${n} \\cdot 5 = ${5 * n}$.` }; }]
  ],
  rask: `
Oksygenet kommer fra # vann # CO₂|glukose|ATP
Fester CO₂ # rubisko # amylase|ATP-syntase|klorofyll
Lysreaksjonene skjer i # tylakoidene # stroma|matriks|cytosol
Calvinsyklusen skjer i # stroma # tylakoidene|matriks|kjernen
Karbonatomer i RuBP # 5 # 3|6|2
Karbonatomer i G3P # 3 # 5|6|1
CO₂ for én glukose # 6 # 3|12|1
Klorofyll fanger minst # grønt # blått|rødt|fiolett
CAM-planter åpner # om natta # om dagen|aldri|ved middag
Glukose lagres som # stivelse # ATP|laktat|fett
`
});

// Lyskurve: netto fotosyntese = brutto minus celleånding. k: hvor fort den stiger, m: høyeste brutto, r: celleånding
const lyskurve = (m, k, res) => x => m * (1 - Math.exp(-x / k)) - res;
const lysgraf = (l, o = {}) => graf({ x: [0, 1000], y: [-10, 40], steg: 200, stegY: 10, xnavn: "lys", ynavn: "opptak av CO₂", f: l.map(([m, k, r0], i) => ({ f: lyskurve(m, k, r0), farge: ["gronn", "oransje", "bla"][i] })), ...o });
const rettlinje = (topp, knekk, res) => x => x < knekk ? -res + (topp + res) * x / knekk : topp;
bio({
  id: "faktorer", navn: "Hva styrer farten?", ikon: "☀️", om: "Lys, CO₂, temperatur og vann: hva er flaskehalsen for fotosyntese og celleånding?", tema: "om hva som påvirker fotosyntese og celleånding",
  forklar: () => [
    { t: "Tenk deg at du skal lage sandkaker med mel, smør og egg. Har du bare ett egg, hjelper det ikke å kjøpe mer mel. **Det du har minst av i forhold til behovet, bestemmer farten.** Slik er det også for planter. Det kalles en **begrensende faktor** (minimumsfaktor)." },
    { t: "Her er en plante som får mer og mer lys. Ved lite lys stiger kurven: Lyset er flaskehalsen. Så flater den ut (**lysmetning**). Nå er det noe annet som bremser, for eksempel CO₂ eller temperatur. Skal farten opp, må du gi mer av *det*.", f: lysgraf([[34, 180, 4]], { tekst: [{ x: 160, y: 28, t: "lys begrenser", s: 13 }, { x: 760, y: 36, t: "noe annet begrenser", s: 13 }] }) },
    { t: "Hvorfor starter kurven *under* null? I mørket har planten bare **celleånding** og slipper ut CO₂. Der kurven krysser nullinjen, er fotosyntese og celleånding like store. Det heter **lyskompensasjonspunktet**. Under det punktet taper planten sukker.", f: lysgraf([[34, 180, 6]], { punkt: [{ x: 34.9, y: 0, navn: "", farge: "rod" }], tekst: [{ x: 420, y: 5, t: "kompensasjonspunkt", farge: "rod", s: 13 }] }) },
    { t: "Det vi måler utenfor bladet, er **netto fotosyntese**. Den virkelige (**brutto**) er større, fordi planten bruker litt selv:\n**brutto = netto + celleånding**\n\n**Eksempel:** I lys tar bladet opp 12 mg CO₂ i timen. I mørke slipper det ut 3 mg. Da er brutto fotosyntese $12 + 3 = 15$ mg i timen." },
    { t: "**Skyggeplanter** som gjøkesyre har tynne blad, mye klorofyll og lav celleånding. De klarer seg med lite lys, men blir fort mettet. **Solplanter** som løvetann har høy celleånding, men kan utnytte sterkt lys. Ingen av dem er «best». Det kommer an på stedet.", f: lysgraf([[36, 260, 6], [14, 60, 1.5]], { tekst: [{ x: 800, y: 33, t: "solplante", farge: "gronn", s: 14 }, { x: 800, y: 8, t: "skyggeplante", farge: "oransje", s: 14 }] }) },
    { t: "**Temperatur** virker på enzymene. Lysreaksjonene påvirkes lite av temperatur, men Calvinsyklusen og celleåndingen styres av enzymer. Celleåndingen øker mer enn fotosyntesen når det blir varmt. Derfor kan en varm natt koste mye sukker, og netto fotosyntese går ned når det blir hett." },
    { t: "**Vann** virker på en omvei: Er det tørt, lukkes **spalteåpningene** for å spare vann. Men da kommer det heller ikke inn CO₂. Tørke bremser altså fotosyntesen mest fordi planten holder pusten, lenge før det mangler vann til å spalte.", f: F.flyt(["Tørke", "Spalte­åpningene lukkes", "Mindre CO₂ i bladet", "Mindre sukker"], { ring: false }) },
    { t: "**Celleåndingen** måles med oksygenforbruk eller utslipp av CO₂ (respirometer). Den øker med temperatur, aktivitet og vekst, og mangler det oksygen, går den ned. Frø som spirer, har mye høyere celleånding enn tørre frø." },
    { t: "**Husk:** Spør alltid «hva er flaskehalsen her?». På den bratte delen av kurven er det faktoren på x-aksen. På den flate delen er det noe annet." }
  ],
  fig: {
    en: () => lysgraf([[34, 180, 4]], { punkt: [{ x: 80, y: lyskurve(34, 180, 4)(80), navn: "A", farge: "rod" }, { x: 800, y: lyskurve(34, 180, 4)(800), navn: "B", farge: "rod" }] }),
    to: () => lysgraf([[36, 260, 6], [14, 60, 1.5]], { tekst: [{ x: 850, y: 34, t: "X", farge: "gronn", s: 17 }, { x: 850, y: 17, t: "Y", farge: "oransje", s: 17 }] }),
    co2: () => lysgraf([[40, 250, 4], [22, 130, 4]], { tekst: [{ x: 800, y: 39, t: "1000 ppm CO₂", farge: "gronn", s: 13 }, { x: 800, y: 14, t: "400 ppm CO₂", farge: "oransje", s: 13 }] }),
    temp: () => graf({ x: [0, 45], y: [0, 40], steg: 5, stegY: 10, xnavn: "°C", ynavn: "mg CO₂", f: [{ f: t => 30 * Math.exp(-((t - 26) ** 2) / 220), farge: "gronn" }, { f: t => 2 * Math.exp(t * .058), farge: "rod" }], tekst: [{ x: 14, y: 34, t: "fotosyntese", farge: "gronn", s: 13 }, { x: 36, y: 5, t: "celleånding", farge: "rod", s: 13 }] })
  },
  Q: `
1 # Hva er en **begrensende faktor**? # Det det er for lite av i forhold til behovet # Det det er mest av i miljøet|Det planten ikke trenger|Det som alltid er lyset ~ Lys kan være det, men det kan også være CO₂, vann eller varme. # Den faktoren det er minst av i forhold til behovet, bestemmer farten. # Flaskehalsen.
1 # Hvilken faktor påvirker enzymene i Calvinsyklusen mest direkte? # Temperaturen # Fargen på potta|Lufttrykket|Antall blomster # Enzymer virker saktere i kulde og mister formen når det blir for varmt. # Hva bestemmer farten til enzymer?
12 # Hva begrenser fotosyntesen i punkt A? # Lyset # CO₂ ~ Da ville det ikke hjulpet med mer lys, men her stiger kurven.|Temperaturen|Ingenting # Kurven stiger. Mer lys gir raskere fotosyntese, altså er lyset flaskehalsen. # Hjelper det med mer lys i punkt A? # en
2 # Hva kan øke fotosyntesen i punkt B? # Mer CO₂ # Mer lys ~ Kurven er flat. Mer lys hjelper ikke lenger.|Mindre CO₂|Mer mørke # I punkt B er planten lysmettet. Da er det noe annet som bremser, for eksempel CO₂ eller temperatur. # Hva betyr det at kurven er flat? # en
2 # Hvorfor er opptaket av CO₂ negativt når det er helt mørkt? # Planten har celleånding og slipper ut CO₂ # Planten puster inn oksygen gjennom røttene|Fotosyntesen går baklengs i mørke|Målingen må være feil # Celleåndingen går hele døgnet. Uten fotosyntese blir resultatet et utslipp av CO₂. # Hva gjør cellene om natta?
23 # Hva betyr **lyskompensasjonspunktet**? # Fotosyntese og celleånding er like store # Fotosyntesen er så høy som mulig ~ Det er lysmetning.|Celleåndingen stopper|Planten har fått nok lys for dagen # Planten verken tar opp eller slipper ut CO₂ til sammen. Den vokser ikke. # Der kurven krysser null.
3 # Hvilken plante er trolig skyggeplanten? # Y, for den krysser null ved lite lys og blir fort mettet # X, for den har høyest opptak|X, for den trenger mest lys for å gå i null|Begge, for begge flater ut # Lav celleånding gir lavt kompensasjonspunkt. Da klarer planten seg i skyggen. # Hvem får overskudd ved svakest lys? # to
3 # Hvorfor går fotosyntesen ned på en varm og tørr dag, selv om det er mye lys? # Spalteåpningene lukkes, og det kommer inn mindre CO₂ # Klorofyllet fordamper|Lyset er for varmt for vannet|Røttene slutter å bruke oksygen # Planten sparer vann, men stenger samtidig for CO₂. # Hva gjør planten for ikke å tørke ut?
3 # Hva er grunnen til at det hjelper å tilføre CO₂ i et opplyst drivhus? # CO₂ er ofte flaskehalsen når det er nok lys # CO₂ gjør lufta varmere, og det er det eneste som teller|CO₂ dreper alle skadedyrene|Plantene bruker CO₂ i celleåndingen ~ Celleåndingen slipper ut CO₂. # Med nok lys, varme og vann er CO₂ ofte det det er minst av. # Hvilken faktor er det lite av i lufta?
34 # Hva viser figuren om virkningen av CO₂? # Mer CO₂ hjelper mest når det er mye lys # Mer CO₂ hjelper like mye i mørke som i lys|Mer CO₂ gjør at planten trenger mindre vann|CO₂ har ingen virkning # Ved svakt lys ligger kurvene tett. Der er lyset flaskehalsen. Ved sterkt lys er det CO₂ som bremser. # Sammenlign avstanden mellom kurvene til venstre og til høyre. # co2
34 # Ved omtrent hvilken temperatur er forskjellen mellom fotosyntese og celleånding størst? # 24 °C # 10 °C|35 °C|45 °C # Avstanden mellom kurvene er netto fotosyntese. Den er størst litt før toppen på fotosyntesekurven, for celleåndingen øker hele tiden. # Se etter der avstanden loddrett mellom kurvene er størst. # temp
4 # Hvorfor er det lurt å senke temperaturen i drivhuset om natta? # Celleåndingen bruker da mindre sukker # Fotosyntesen øker i mørke når det er kaldt|Plantene tar opp mer lys neste dag|Kulde lager klorofyll # Om natta er det bare celleånding. Lavere temperatur gir lavere fart på enzymene og mindre tap. # Hvilken prosess går om natta?
4 # Skogbunnen i en tett granskog har få planter. Hva er den mest sannsynlige grunnen? # Lyset er under kompensasjonspunktet for de fleste # Det er for mye CO₂ under trærne|Barnålene gir fra seg for mye lys|Plantene mangler klorofyll # Når planten bruker mer sukker enn den lager, dør den til slutt. Bare arter med svært lav celleånding klarer seg. # Hva skjer hvis planten taper sukker hver dag?
45 # Et blad i lys får stadig mindre CO₂ i en lukket boks, men etter en stund slutter mengden å synke. Hvorfor? # Opptak og utslipp av CO₂ er blitt like store # Bladet har sluttet å puste|Alt CO₂ er brukt opp ~ Det er fortsatt litt igjen.|Lyset er blitt for sterkt # Dette er CO₂-kompensasjonspunktet: Fotosyntesen er så lav at den bare veier opp for celleåndingen. # To prosesser går hver sin vei.
45 # En klasse måler mer oksygen fra en vannplante når de setter lampa nærmere. Hva kan ha ødelagt konklusjonen om lys? # Lampa varmet også opp vannet # Vannplanter har ikke fotosyntese|Oksygen er usynlig|Avstanden var forskjellig # To faktorer endret seg samtidig. Et glass vann mellom lampa og planten, eller LED-lys og vannbad, kan løse det. # Hva mer enn lys gir en lampe?
5 # Temperaturen øker fra 15 til 25 °C uten at fotosyntesen endrer seg. Lyset er svakt. Hvorfor? # Lyset er flaskehalsen, og lysreaksjonene påvirkes lite av temperatur # Enzymene er ødelagt ved 25 °C|Planten har ikke enzymer|CO₂ blir til oksygen når det er varmt # Når lys begrenser, hjelper det ikke at Calvinsyklusen *kunne* gått raskere. Den får ikke nok ATP og NADPH. # Hva mangler Calvinsyklusen?
5 # En plante har brutto fotosyntese på 20 enheter i timen i 10 timer med lys, og celleånding på 6 enheter i timen hele døgnet. Hva er regnskapet for et døgn? # Overskudd på 56 enheter # Overskudd på 140 enheter ~ Du har glemt celleåndingen om natta.|Underskudd på 56 enheter|Overskudd på 200 enheter ~ Det er brutto, uten celleånding. # Brutto: 20 · 10 = 200. Celleånding: 6 · 24 = 144. Overskuddet er 200 − 144 = 56 enheter. # Hvor mange timer i døgnet går celleåndingen?
`,
  P: `
12 # Planten har celleånding også når det er lyst. # Når det er lyst, stopper celleåndingen.
12 # Når kurven er flat, er det noe annet enn lyset som bremser. # Mer lys gir alltid mer fotosyntese.
23 # Netto fotosyntese er mindre enn brutto fotosyntese. # Netto fotosyntese er brutto fotosyntese pluss celleånding.
23 # Lukkede spalteåpninger bremser opptaket av CO₂. # Lukkede spalteåpninger gir raskere fotosyntese.
34 # Celleåndingen øker når det blir varmere, til enzymene tar skade. # Celleåndingen er den samme ved alle temperaturer.
34 # Skyggeplanter har ofte lav celleånding. # Skyggeplanter trenger mer lys enn solplanter.
45 # Hva som er flaskehalsen, kan skifte i løpet av en dag. # En plante har den samme begrensende faktoren hele livet.
`,
  B: `
1 # begrensende faktor # det det er for lite av i forhold til behovet # begrensende faktoren|minimumsfaktor
2 # spalteåpning # åpning i bladet der gasser går inn og ut # spalteåpninger|spalteåpningen
2 # lysmetning # at mer lys ikke gir raskere fotosyntese # lysmettet
3 # netto fotosyntese # det som er igjen når celleåndingen er trukket fra # nettofotosyntese
3 # brutto fotosyntese # all fotosyntesen, også det planten bruker selv # bruttofotosyntese
4 # kompensasjonspunkt # lysstyrken der fotosyntese og celleånding er like store # kompensasjonspunktet|lyskompensasjonspunkt|lyskompensasjonspunktet
4 # respirometer # utstyr som måler hvor mye oksygen en organisme bruker # respirometeret
`,
  R: `
34 # Hva skjer når en plante mangler vann? Sett i rekkefølge. # Røttene får tak i mindre vann|Lukkecellene blir slappe|Spalteåpningene lukkes|CO₂ i bladet synker|Calvinsyklusen går saktere # Tørken virker på fotosyntesen gjennom CO₂. # Hva merker planten først?
`,
  S: [{ g: "2345", sp: "Hva skjer med **netto** fotosyntese hos en solplante i vanlig dagslys ved 20 °C?", k: ["Øker", "Minker"], hint: "Tenk på om endringen fjerner en flaskehals eller lager en ny.", t: `
0 # CO₂-innholdet i drivhuset dobles # CO₂ er ofte flaskehalsen i godt lys
0 # skyene forsvinner etter en grå dag # mer lys til lysreaksjonene
0 # planten vannes etter tørke # spalteåpningene åpnes igjen
0 # støvet på bladene vaskes av # mer lys slipper inn
1 # det blir 42 °C # enzymene svikter, og celleåndingen er høy
1 # spalteåpningene lukkes # det kommer inn mindre CO₂
1 # et stort tre skygger for planten # mindre lys
1 # planten mangler magnesium og blir gul # magnesium er en del av klorofyllet` }],
  X: [
    ["2345", 3, (r, n) => { const br = r.hel(8, 40), ce = r.hel(2, 7), ne = br - ce, k = r.hel(0, 2), enh = r.av(["mg CO₂ per time", "µmol CO₂ per minutt"]); return k === 0 ? { type: "tall", sp: `I lys tar et blad opp ${ne} ${enh}. I mørke slipper det ut ${ce} ${enh}. Hva er **brutto** fotosyntese?`, svar: br, hvis: { [String(ne - ce)]: "Du trakk fra. Bladet bruker selv av det det lager, så brutto er større enn det vi måler." }, hint: "Det bladet slipper ut i mørke, blir også sluppet ut i lys, men brukes opp av fotosyntesen.", losning: `Brutto = netto + celleånding: $${ne} + ${ce} = ${br}$ ${enh}.` } : k === 1 ? { type: "tall", sp: `Brutto fotosyntese i et blad er ${br} ${enh}, og celleåndingen er ${ce}. Hvor mye tar bladet opp fra lufta (**netto**)?`, svar: ne, hvis: { [String(br + ce)]: "Du la sammen. Netto er det som er igjen etter at celleåndingen er trukket fra." }, hint: "Netto = brutto minus celleånding.", losning: `$${br} - ${ce} = ${ne}$ ${enh}.` } : { type: "tall", sp: `I lys tar bladet opp ${ne} ${enh}. Brutto fotosyntese er ${br}. Hvor stor er celleåndingen?`, svar: ce, hint: "Brutto = netto + celleånding.", losning: `$${br} - ${ne} = ${ce}$ ${enh}.` }; }],
    ["45", 2, r => { const t = r.hel(8, 16), c = r.hel(1, 5), b = r.hel(Math.ceil((c * 24 + 20) / t), 25), s = b * t - c * 24; return { type: "tall", sp: `En plante har brutto fotosyntese på ${b} mg sukker i timen i ${t} timer med lys. Celleåndingen er ${c} mg i timen hele døgnet. Hvor stort er overskuddet i løpet av et døgn?`, svar: s, enhet: "mg", hvis: { [String(b * t - c * t)]: "Celleåndingen går hele døgnet, ikke bare når det er lyst." }, hint: "Celleåndingen går i 24 timer.", losning: `$${b} \\cdot ${t} - ${c} \\cdot 24 = ${b * t} - ${c * 24} = ${s}$ mg.` }; }],
    ["123", 2, r => { const topp = r.av([12, 16, 20, 24]), kn = r.av([200, 300, 400, 500]), res = r.av([4, 6, 8]), k = r.hel(0, 2), fig = graf({ x: [0, 1000], y: [-10, 30], steg: 100, stegY: k === 1 ? 2 : 5, xnavn: "lys", ynavn: "opptak av CO₂", f: [{ f: rettlinje(topp, kn, res), farge: "gronn" }] }), hint = ["Hvor blir kurven flat?", "Hva er opptaket når lyset er null?", "Hva er flaskehalsen når kurven stiger?"][k]; return k === 2 ? { type: "valg", sp: `Lysstyrken er ${r.av([50, 100, 150])}. Hva vil øke fotosyntesen mest?`, fig, svar: "Mer lys", feil: ["Mer CO₂", "Høyere temperatur", "Mer oksygen"], hint, losning: `Kurven stiger helt til ${kn}. Under det er lyset flaskehalsen.` } : { type: "tall", sp: k ? "Hvor mange enheter CO₂ **slipper planten ut** når det er helt mørkt?" : "Ved hvilken lysstyrke blir planten lysmettet?", fig, svar: k ? res : kn, hint, losning: k ? `Kurven starter på −${res}. Det betyr at planten slipper ut ${res} enheter. Det er celleåndingen.` : `Kurven slutter å stige ved ${kn}. Etter det hjelper det ikke med mer lys.` }; }]
  ],
  L: [{ g: "345", tittel: "Forsøk: Hva bremser salaten?", fig: () => F.tabell([["Lys", "400 ppm, 15 °C", "400 ppm, 25 °C", "1000 ppm, 25 °C"], ["Svakt", "5", "5", "6"], ["Middels", "11", "13", "18"], ["Sterkt", "12", "15", "29"]]), tekst: "En gartner måler netto fotosyntese (mg CO₂ per time) hos salat med ulik mengde lys, CO₂ og varme. Hvert tall er gjennomsnittet av ti planter.", q: `
Hva er flaskehalsen når lyset er svakt? # Lyset # CO₂|Temperaturen|Vannet # I svakt lys er tallene nesten like (5, 5 og 6) uansett CO₂ og temperatur. # Hva skjer når du øker CO₂ eller temperatur i den øverste raden?
Hva hjelper mest når lyset er sterkt og det er 25 °C? # Mer CO₂ # Enda mer lys|Lavere temperatur|Mindre CO₂ # Med 1000 ppm øker verdien fra 15 til 29. # Sammenlign de to siste tallene i nederste rad.
Strøm til lamper er dyrt. Når er det dårligst utnyttelse av sterkt lys? # Ved 400 ppm og 15 °C # Ved 1000 ppm og 25 °C|Det er likt i alle kolonnene|Ved 400 ppm og 25 °C ~ Her øker den fra 13 til 15. Det finnes en kolonne der økningen er enda mindre. # Fra middels til sterkt lys øker verdien bare fra 11 til 12 der. # Hvor mye øker tallet fra middels til sterkt lys i hver kolonne?` }]
});

/* ---------- 4. Fra DNA til protein ---------- */
const PAR = { A: "T", T: "A", G: "C", C: "G" }, motsatt = s => [...s].map(b => PAR[b]).join(""), baser = (r, n, l = "ACGT") => { let s = ""; while (s.length < n) { const b = r.av([...l]); if (s.slice(-2) !== b + b) s += b; } return s; };
const bytt = (s, i, b) => s.slice(0, i) + b + s.slice(i + 1);
bio({
  id: "dna", navn: "DNA og kopieringen", ikon: "🧬", om: "Bygningen til DNA, baseparene og hvordan cellen kopierer alt sammen.", tema: "om DNA",
  forklar: () => [
    { t: "I nesten hver celle du har, ligger det omtrent **to meter DNA**. Det er pakket inn i en kjerne som er mye mindre enn et sandkorn. Der ligger omtrent 20 000 gener med oppskrifter på proteiner. **Hvordan kan et molekyl være en oppskrift?** Svaret er rekkefølgen på fire små byggesteiner.", f: F.bilde("kromosom", { navn: ["kromatid", "histon", "dna", "gen"] }) },
    { t: "Trykk på delene. Byggesteinen heter **nukleotid** og består av tre ting: et **fosfat**, et sukker (**deoksyribose**) og en **base**. Fosfat og sukker danner ryggraden. Basene stikker innover, og det er de som bærer informasjonen.", f: F.bilde("dnabit", { utforsk: true }) },
    { t: "Basene passer sammen to og to: **A med T** (to hydrogenbindinger) og **G med C** (tre). Kjenner du den ene tråden, kjenner du den andre. Det betyr også at det alltid er like mye A som T, og like mye G som C.", f: F.dna("ATGCCTAG") },
    { t: "Trådene ligger **motsatt vei** (antiparallelt). Den ene går fra 5′ til 3′, den andre fra 3′ til 5′. Tallene er numre på karbonatomer i sukkeret. Det høres ut som pirk, men er viktig: Enzymene som bygger DNA, kan bare feste nye nukleotider i **3′-enden**.", f: F.bilde("dna", { navn: ["rygg", "par", "at", "gc"] }) },
    { t: "Før en celle deler seg, må alt kopieres. **Helikase** åpner spiralen. **DNA-polymerase** setter inn nye nukleotider som passer. Begge de gamle trådene blir mal for hver sin nye. Derfor får hver kopi **én gammel og én ny tråd**. Det kalles **semikonservativ** replikasjon.", f: F.bilde("replikasjon", { navn: ["helikase", "polymerase", "gammel", "spiral"] }) },
    { t: "Trykk på delene her. Siden polymerasen bare kan bygge én vei, går det greit på **ledetråden**, som lages i ett. På **lagtråden** må den stadig hoppe tilbake og lage korte biter, **Okazaki-fragmenter**. Hver bit starter med en **primer** av RNA, og **ligase** limer bitene sammen.", f: F.bilde("replikasjon", { utforsk: true }) },
    { t: "Kopieringen er svært nøyaktig. DNA-polymerasen leser korrektur, og andre enzymer reparerer etterpå. Til slutt er det igjen omtrent én feil per milliard baser. De få feilene som slipper gjennom, er **mutasjoner**, og uten dem hadde det ikke vært noen evolusjon." },
    { t: "**Husk:** Nukleotid = fosfat + sukker + base. A–T og G–C. Hver ny DNA-spiral har én gammel tråd. **RNA** er annerledes på tre måter: ribose i stedet for deoksyribose, **U** i stedet for T, og oftest bare én tråd.", f: F.tabell([["", "DNA", "RNA"], ["Sukker", "deoksyribose", "ribose"], ["Baser", "A, T, G, C", "A, U, G, C"], ["Tråder", "to", "oftest én"]]) }
  ],
  fig: { ms: () => F.tabell([["Generasjon", "Tungt", "Middels", "Lett"], ["0", "100 %", "0 %", "0 %"], ["1", "0 %", "100 %", "0 %"], ["2", "0 %", "50 %", "50 %"]]) },
  D: [
    { g: "123", b: "dnabit", u: { nukleotid: ["fosfat", "sukker", "base"], hbind: ["base"] }, k: { fosfat: "Binder sukkermolekylene sammen i ryggraden", sukker: "Deoksyribose, med fem karbonatomer", base: "Den delen av byggesteinen som bærer informasjonen", hbind: "Svake bindinger som holder de to trådene sammen", nukleotid: "Hele byggesteinen med alle de tre delene" } },
    { g: "345", b: "replikasjon", k: { helikase: "Åpner dobbelspiralen", polymerase: "Setter på nye nukleotider i 3′-enden", lede: "Den nye tråden som lages i ett stykke", fragment: "En kort bit av den tråden som må lages baklengs", primer: "En liten bit RNA som viser hvor byggingen skal starte", ligase: "Limer de korte bitene sammen" } },
    { g: "12", b: "kromosom", u: { histon: ["kromatin"] }, k: { sentromer: "Stedet der de to like halvdelene henger sammen", telomer: "Enden av kromosomet, som beskytter det", histon: "Proteiner som DNA-et er surret rundt", gen: "En strekning med oppskriften på for eksempel ett protein", kromatid: "Den ene av to like halvdeler etter kopieringen" } }
  ],
  Q: `
1 # Hvilke deler består et nukleotid av? # Fosfat, sukker og base # Aminosyre, sukker og base ~ Aminosyrer er byggesteiner i proteiner.|Fosfat, fett og base|To baser og et enzym # Fosfat og sukker danner ryggraden, og basen bærer informasjonen. # Ryggraden har to av delene.
1 # Hvor mange hydrogenbindinger er det mellom G og C? # Tre # To ~ Det er mellom A og T.|Én|Fire # G og C holdes sammen av tre, A og T av to. # Én mer enn mellom A og T.
12 # Hvilken base finnes i RNA, men ikke i DNA? # Uracil # Tymin ~ Tymin finnes i DNA.|Adenin|Guanin # I RNA er tymin (T) byttet ut med uracil (U). # Den begynner på U.
12 # Hva betyr det at replikasjonen er **semikonservativ**? # Hver ny spiral har én gammel og én ny tråd # Halvparten av genene blir kopiert ~ Hele DNA-et kopieres.|Den gamle spiralen er hel, og kopien er helt ny|Kopieringen skjer bare i halvparten av cellene # Begge de gamle trådene brukes som mal og blir med videre i hver sin spiral. # «Semi» betyr halv.
2 # Hva gjør enzymet helikase? # Åpner DNA-spiralen # Limer sammen DNA-biter ~ Det gjør ligase.|Setter på nye nukleotider ~ Det gjør DNA-polymerase.|Lager korte RNA-biter ~ Det gjør primase. # Helikase bryter hydrogenbindingene mellom basene. # Navnet ligner på helix, som betyr spiral.
2 # Hva vil det si at DNA-trådene er **antiparallelle**? # De går hver sin vei # De krysser hverandre én gang|De har helt like baser|De er ulike lange # Den ene går fra 5′ til 3′, den andre fra 3′ til 5′. # Tenk på en vei med trafikk i begge retninger.
23 # Hvorfor er G–C-rikt DNA vanskeligere å skille med varme? # Det har flere hydrogenbindinger # G og C er tyngre enn A og T|Det har ikke noen ryggrad|G og C er festet med fett # Tre bindinger per par er sterkere enn to. Derfor må temperaturen være høyere. # Hvor mange bindinger er det i hvert par?
3 # Hvorfor lages den ene nye tråden i korte biter? # DNA-polymerasen kan bare bygge i én retning # Det er for lite nukleotider i kjernen|Helikasen åpner bare én av trådene|Ligasen klipper den opp for å spare plass # Polymerasen bygger bare i 3′-enden. På lagtråden betyr det at den må bygge bort fra åpningen og stadig begynne på nytt. # I hvilken ende kan nye nukleotider festes?
3 # Hvorfor trenger DNA-polymerasen en primer? # Den kan bare forlenge en tråd som alt finnes # Den må ha energi fra primeren|Den må vite hvilke gener som er viktige|Den blir ødelagt av DNA uten primer # Primase lager en kort bit RNA. Så kan polymerasen feste nye nukleotider etter den. Senere byttes RNA-et ut med DNA. # Kan polymerasen starte helt fra bunnen av?
3 # Hvor i cellesyklusen blir DNA-et kopiert? # Før celledelingen, i S-fasen # Mens cellen deler seg i to|Rett etter at cellene er skilt|Bare i kjønnsceller # S står for syntese. Etterpå har hvert kromosom to like kromatider. # Kopien må være klar før delingen.
34 # Telomerene blir litt kortere for hver celledeling. Hvorfor? # Lagtråden kan ikke lages helt ut til enden # Helikasen spiser opp enden|Telomerene blir brukt som mat|Mutasjoner fjerner dem # Når den siste primeren fjernes, er det ingen 3′-ende å bygge videre fra. Enzymet telomerase kan forlenge endene, blant annet i kjønnsceller og stamceller. # Hva skjer når den ytterste primeren fjernes?
4 # Et virus har 23 % A, 36 % T, 21 % G og 20 % C. Hva forteller det? # DNA-et er enkelttrådet # Målingen må være feil|Viruset har bare RNA ~ RNA har U, ikke T.|DNA-et er dobbelttrådet # I dobbelttrådet DNA må A være lik T, og G lik C. Her er de ulike. Slike virus finnes. # Hva gjelder for A og T når det er to tråder?
4 # Hvorfor er et stoff som stopper DNA-polymerase i **bakterier** nyttig som medisin? # Bakteriene kan ikke formere seg # Menneskeceller kan da kopiere raskere|Bakteriene mister celleveggen|Bakteriene slutter å ta opp oksygen # Uten kopiering av DNA blir det ingen nye bakterier. Stoffet må bare ramme bakteriens enzymer, ikke våre. # Hva må skje før en celle deler seg?
45 # Bakterier vokser med tungt nitrogen og flyttes til lett nitrogen. Tabellen viser DNA-et etter 0, 1 og 2 delinger. Hva viser **generasjon 1**? # Alt DNA har én tung og én lett tråd # Halvparten er tungt og halvparten lett ~ Da ville vi sett to bånd, ikke ett middels.|Alt er nytt|Bakteriene bruker ikke nitrogen i DNA # Hadde de gamle spiralene holdt sammen, ville vi sett både tungt og lett DNA. Forsøket (Meselson og Stahl, 1958) viste at replikasjonen er semikonservativ. # Hva er vekten til en spiral med én tung og én lett tråd? # ms
5 # Hva ville tabellen vist i generasjon 3? # 25 % middels og 75 % lett # 50 % middels og 50 % lett ~ Det er generasjon 2.|100 % lett|12,5 % middels og 87,5 % lett ~ Det er generasjon 4. # De to opprinnelige tunge trådene finnes fortsatt. Etter tre delinger er det 8 spiraler, og 2 av dem har en tung tråd: 2 : 8 = 25 %. # Hvor mange spiraler er det etter tre delinger, og hvor mange tunge tråder? # ms
5 # En celle mangler ligase. Hva blir resultatet av replikasjonen? # Mange korte, løse biter på lagtråden # Ingen av trådene blir lest|Spiralen åpnes ikke|Ledetråden mangler helt # Uten ligase blir ikke Okazaki-fragmentene limt sammen. Ledetråden blir nesten hel. # Hvilken jobb har ligase?
5 # I DNA fra én organisme er 40 % av parene G–C, i DNA fra en annen er det 65 %. Hvilket DNA vil skilles i to tråder ved lavest temperatur? # Det med 40 % # Det med 65 % ~ Der er det flere par med tre bindinger.|De skilles ved samme temperatur|Ingen av delene kan skilles # Færre G–C-par gir færre hydrogenbindinger, og trådene slipper lettere. # Hvilket DNA har flest bindinger å bryte?
`,
  P: `
12 # Basen A er alltid koblet til T i DNA. # Basen A er alltid koblet til G i DNA.
12 # Fosfat og sukker danner ryggraden i DNA. # Basene danner ryggraden i DNA.
12 # Alle kroppscellene dine har i hovedsak det samme DNA-et. # Hudceller har bare genene for hud.
23 # Hver nye DNA-spiral har én gammel og én ny tråd. # Etter kopieringen er den ene spiralen helt gammel og den andre helt ny.
23 # De to trådene går i motsatt retning. # De to trådene går i samme retning og har like baser.
34 # Nye nukleotider festes i 3′-enden. # Nye nukleotider kan festes i begge ender.
34 # DNA-polymerasen retter mange av feilene selv. # DNA-polymerasen gjør aldri feil.
45 # Mye G–C gjør at det trengs høyere temperatur for å skille trådene. # Mye A–T gjør at det trengs høyere temperatur for å skille trådene.
`,
  B: `
1 # nukleotid # byggesteinen i DNA, med fosfat, sukker og base # nukleotidet|nukleotider
1 # basepar # to baser som passer sammen i DNA # baseparet
2 # replikasjon # kopieringen av DNA før celledelingen # replikasjonen|DNA-replikasjon
2 # helikase # enzymet som åpner DNA-spiralen # helikasen
3 # ligase # enzymet som limer DNA-biter sammen # ligasen|DNA-ligase
3 # primer # kort bit som viser hvor kopieringen skal starte # primeren
4 # Okazaki-fragment # kort DNA-bit på lagtråden # Okazaki-fragmenter|Okazakifragment
4 # telomer # beskyttende ende på kromosomet # telomerer|telomerene
4 # semikonservativ # at hver kopi beholder én av de gamle trådene # semikonservativt
`,
  R: `
12 # Sorter fra størst til minst. # Cellekjernen|Kromosom|Gen|Nukleotid|Base # Et gen er en del av et kromosom og består av mange nukleotider. Basen er en del av nukleotidet. # Hva er inni hva?
34 # Sett trinnene på **lagtråden** i rekkefølge. # Helikase åpner spiralen|Primase lager en primer|DNA-polymerase forlenger fra primeren|Primeren byttes ut med DNA|Ligase limer bitene sammen # Dette gjentas for hvert Okazaki-fragment. # Hva må være på plass før polymerasen kan begynne?
`,
  Y: `
23 # I DNA er sukkeret [deoksyribose|ribose|glukose], og A er koblet til [T|U|C]. I RNA er sukkeret [ribose|deoksyribose|fruktose], og T er byttet ut med [U|G|A]. # RNA har ett oksygenatom mer i sukkeret og basen uracil. # Hvilket navn passer til bokstaven D i DNA?
`,
  X: [
    ["12", 3, (r, n) => { const s = baser(r, n < 2 ? 5 : 7), rett = motsatt(s); return { type: "valg", sp: "Hvilken rekkefølge har den andre DNA-tråden (fra venstre mot høyre)?", fig: F.dna(s, { skjul: true, alt: "DNA-tråd " + s }), svar: rett, feil: [s, bytt(rett, 2, r.av([..."ACGT"].filter(b => b !== rett[2]))), motsatt(s).split("").reverse().join("") === rett ? bytt(rett, 1, r.av([..."ACGT"].filter(b => b !== rett[1]))) : motsatt(s).split("").reverse().join("")].filter((x, i, l) => x !== rett && l.indexOf(x) === i), hint: "A hører sammen med T, og G med C.", losning: [{ t: `Under **${s}** står **${rett}**.`, f: F.dna(s) }] }; }],
    ["234", 3, r => { const p = r.hel(11, 39), gitt = r.av([..."ATGC"]), spurt = r.av([..."ATGC"].filter(b => b !== gitt)), lik = PAR[gitt] === spurt, sv = lik ? p : 50 - p; return { type: "tall", sp: `I et dobbelttrådet DNA er ${p} % av basene **${gitt}**. Hvor mange prosent er **${spurt}**?`, svar: sv, enhet: "%", ...(lik ? {} : { hvis: { [String(p)]: `${gitt} og ${spurt} hører ikke sammen.`, [String(100 - 2 * p)]: `Dette er ${spurt} og ${PAR[spurt]} til sammen.` } }), hint: "A og T er like mye, og G og C er like mye. Til sammen er alt 100 %.", losning: lik ? `${gitt} er alltid koblet til ${spurt}, så det er like mye av dem: ${p} %.` : `${gitt} og ${PAR[gitt]} er til sammen $2 \\cdot ${p} = ${2 * p}$ %. Resten, $100 - ${2 * p} = ${100 - 2 * p}$ %, deles likt på ${spurt} og ${PAR[spurt]}: ${sv} %.` }; }],
    ["34", 2, r => { const at = r.hel(3, 40), gc = r.hel(3, 40), k = r.sjanse(.6); return { type: "tall", sp: k ? `En DNA-bit har ${at} A–T-par og ${gc} G–C-par. Hvor mange hydrogenbindinger holder trådene sammen?` : `En DNA-bit har ${at + gc} basepar, og ${gc} av dem er G–C. Hvor mange hydrogenbindinger er det?`, svar: 2 * at + 3 * gc, hint: "To bindinger i A–T og tre i G–C.", losning: `${k ? "" : `Det er $${at + gc} - ${gc} = ${at}$ A–T-par. `}$${at} \\cdot 2 + ${gc} \\cdot 3 = ${2 * at} + ${3 * gc} = ${2 * at + 3 * gc}$.` }; }],
    ["5", 3, r => { const g = r.hel(2, 6), ant = 2 ** g, start = r.av([1, 1, 5, 10, 20]), k = r.sjanse(.5); return { type: "tall", sp: `${start === 1 ? "Én bakterie" : start + " bakterier"} med bare tungt DNA (¹⁵N) flyttes til lett næring (¹⁴N) og deler seg ${g} ganger. ${k ? "Hvor mange DNA-spiraler inneholder fortsatt en tung tråd?" : "Hvor stor andel av DNA-spiralene inneholder en tung tråd? Svar i prosent."} (Regn med ett kromosom per bakterie.)`, svar: k ? 2 * start : 200 / ant, enhet: k ? "" : "%", hint: "De gamle trådene forsvinner aldri. Hvor mange tunge tråder var det fra starten?", losning: `Hver spiral hadde to tunge tråder, og de havner i hver sin spiral. Det blir $2 \\cdot ${start} = ${2 * start}$ spiraler med en tung tråd${k ? "" : ` av $${start} \\cdot 2^{${g}} = ${start * ant}$. Andelen er $\\frac{${2 * start}}{${start * ant}} = ${tall(200 / ant)}$ %`}.` }; }]
  ],
  rask: `
A hører sammen med # T # G|C|U
G hører sammen med # C # A|T|U
I RNA er T byttet med # U # G|A|C
Bindinger i A–T # 2 # 3|1|4
Bindinger i G–C # 3 # 2|1|4
Åpner spiralen # helikase # ligase|primase|amylase
Limer DNA-biter # ligase # helikase|lipase|primase
Lager primeren # primase # ligase|helikase|protease
Sukkeret i RNA # ribose # deoksyribose|glukose|sukrose
20 % A gir … % T # 20 # 30|80|40
`
});

// Den genetiske koden (rekkefølgen U, C, A, G i alle tre posisjoner). Norske navn på aminosyrene
const AAKODE = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", AANAVN = { F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly", "*": "stopp" };
const amino = k => AANAVN[AAKODE[16 * "UCAG".indexOf(k[0]) + 4 * "UCAG".indexOf(k[1]) + "UCAG".indexOf(k[2])]], KODON = [..."UCAG"].flatMap(a => [..."UCAG"].flatMap(b => [..."UCAG"].map(c => a + b + c))), VANLIG = KODON.filter(k => amino(k) !== "stopp" && k !== "AUG");
const rnaAv = s => s.replace(/T/g, "U"), dnaAv = s => s.replace(/U/g, "T"), oversett = m => { const ut = []; for (let i = 0; i + 2 < m.length; i += 3) { const a = amino(m.slice(i, i + 3)); if (a === "stopp") break; ut.push(a); } return ut; }, delt = s => s.replace(/(.{3})(?=.)/g, "$1 "), kjede = l => l.join("–");
const kodontab = merk => F.bilde("kodontabell", merk ? { merk } : {});
bio({
  id: "proteinsyntese", navn: "Fra gen til protein", ikon: "🏭", om: "Transkripsjon, spleising og translasjon, og hvordan du leser kodontabellen.", tema: "om proteinsyntesen",
  forklar: () => [
    { t: "Tenk på en kokebok som aldri får forlate biblioteket. Skal du bake hjemme, må du skrive av oppskriften og ta med lappen. Slik er det i cellen: **DNA** blir i kjernen, **mRNA** er lappen, og **ribosomet** er kjøkkenet. Først **transkripsjon** (avskrift), så **translasjon** (oversettelse).", f: F.flyt(["DNA", "mRNA", "Protein", "Egenskap"], { ring: false }) },
    { t: "**Transkripsjon.** Trykk på delene. **RNA-polymerase** åpner spiralen og leser den ene tråden, **templattråden**. Den bygger mRNA som passer til, men bruker **U** i stedet for T. Derfor blir mRNA-et likt den *andre* DNA-tråden, **den kodende tråden**, bare med U for T.", f: F.bilde("transkripsjon", { utforsk: true }) },
    { t: "**Eksempel:** På figuren er den nederste tråden templattråden.\nTemplattråd (3′→5′): **TAC GGA CTT**\nmRNA (5′→3′): **AUG CCU GAA**\n\nT blir til A, A blir til U, C blir til G og G blir til C.", f: F.dna("ATGCCTGAA", { alt: "Kodende tråd ATG CCT GAA øverst og templattråd TAC GGA CTT nederst" }) },
    { t: "**Spleising.** Hos planter, dyr og sopp er det første RNA-et for langt. **Intronene** klippes ut, og **eksonene** settes sammen. Det kan gjøres på flere måter. Derfor kan ett gen gi flere ulike proteiner (alternativ spleising). mRNA-et får også en hette og en hale som beskytter det.", f: F.bilde("spleising", { navn: true }) },
    { t: "**Koden.** mRNA leses tre baser om gangen. Tre baser heter et **kodon** og betyr én aminosyre. Med fire baser finnes det $4 \\cdot 4 \\cdot 4 = 64$ kodoner, men bare 20 vanlige aminosyrer. Derfor har de fleste aminosyrene flere kodoner. **AUG** er start, og **UAA, UAG og UGA** er stopp.", f: kodontab(["AUG"]) },
    { t: "**Slik leser du tabellen for GCA:** Finn G til venstre, C øverst og let etter GCA i ruta. Det står Ala (alanin). Koden er nesten lik hos alle levende ting, fra bakterier til blåhval. Det er et sterkt tegn på felles opphav, og det er grunnen til at en bakterie kan lage insulin fra mennesker.", f: kodontab(["GCA"]) },
    { t: "**Translasjon.** Trykk på delene. **tRNA** er oversetteren: I den ene enden har det tre baser, **antikodonet**, som passer til kodonet. I den andre henger riktig aminosyre. Ribosomet går langs mRNA-et, kodon for kodon, og fester aminosyrene til hverandre.", f: F.bilde("translasjon", { utforsk: true }) },
    { t: "Når ribosomet når et **stoppkodon**, slippes kjeden. Den folder seg til en bestemt form, og formen avgjør hva proteinet kan gjøre: være enzym, transportere oksygen, bygge muskler eller sende signaler." },
    { t: "**Husk:** Transkripsjon i kjernen, translasjon på ribosomet. (Bakterier har ingen kjerne, så der skjer begge deler i cytosolen.) Les alltid fra 5′ til 3′, start ved AUG, og les tre og tre. **Vanlig feil:** Kodontabellen gjelder for **mRNA**, ikke for DNA eller antikodon." }
  ],
  D: [
    { g: "123", b: "translasjon", u: { antikodon: ["trna"], kodon: ["mrna"] }, k: { kjede: "Aminosyrer som er festet etter hverandre", stor: "Leser mRNA-et og setter sammen aminosyrene", trna: "Frakter riktig aminosyre til ribosomet", antikodon: "Tre baser på fraktemolekylet som passer til mRNA-et", kodon: "Tre baser på mRNA-et som betyr én aminosyre", mrna: "Kopien av oppskriften, som har reist ut av kjernen" } },
    { g: "234", b: "transkripsjon", u: { kodende: ["polymerase"], templat: ["polymerase"] }, k: { polymerase: "Enzymet som åpner spiralen og bygger RNA", kodende: "DNA-tråden som har samme rekkefølge som mRNA-et, med T for U", templat: "DNA-tråden som blir lest", rna: "Den nye tråden som skal ut av kjernen" } },
    { g: "345", b: "spleising", i: ["pre"], u: { ekson: ["pre", "lokke", "mrna"], intron: ["pre", "lokke"], hette: ["pre", "lokke"], hale: ["pre", "lokke"] }, k: { ekson: "Delene som blir med i det ferdige RNA-et", intron: "Delene som klippes bort", hette: "Merke i 5′-enden som beskytter og hjelper ribosomet", hale: "Rekke med A-er i 3′-enden", pre: "RNA-et slik det er rett etter transkripsjonen" } }
  ],
  Q: `
1 # Hva heter prosessen der DNA skrives av til mRNA? # Transkripsjon # Translasjon ~ Det er når mRNA blir til protein.|Replikasjon ~ Det er når DNA kopieres til DNA.|Spleising ~ Det er når RNA klippes og limes. # Transkripsjon betyr avskrift. # Tenk på det engelske ordet for avskrift, «transcript».
1 # Hvor mange baser er det i ett kodon? # Tre # To ~ Da ville det bare blitt 16 kombinasjoner, og det er for få til 20 aminosyrer.|Fire|Tjue # Tre baser gir 64 kombinasjoner, og det er nok til alle aminosyrene. # Triplett.
12 # Hvor foregår translasjonen? # På ribosomene # I cellekjernen ~ Der foregår transkripsjonen.|I kloroplasten bare|I cellemembranen # Ribosomene er enten frie i cytosolen eller festet til det ru endoplasmatiske nettverket. # Hva heter proteinfabrikkene?
12 # Hva er jobben til tRNA? # Å bringe riktig aminosyre til ribosomet # Å kopiere genet i kjernen|Å bryte ned mRNA etter bruk|Å klippe ut introner # Hvert tRNA har et antikodon i den ene enden og en aminosyre i den andre. # t står for transport (transfer).
2 # Hvilket kodon er startsignalet? # AUG # UAA ~ Det er et stoppkodon.|GGG|UGA ~ Det er et stoppkodon. # AUG betyr start og gir aminosyren metionin (Met). # Det gir også metionin.
2 # Hvorfor kan flere kodoner bety samme aminosyre? # Det er 64 kodoner, men bare 20 aminosyrer # Kodonene leses på to måter samtidig|Ribosomet gjetter når det er usikkert|Alle kodoner som slutter på G, er like # Koden har «flere ord for det samme». Et kodon betyr likevel aldri to ulike aminosyrer. # Hvor mange kombinasjoner gir tre baser?
23 # Hva skjer med **intronene**? # De klippes bort før mRNA-et forlater kjernen # De blir til de viktigste aminosyrene|De beskytter mRNA-et i 5′-enden ~ Det gjør hetten.|De blir igjen på ribosomet # Bare eksonene settes sammen til det ferdige mRNA-et. # Introner blir *inne* i kjernen.
3 # Mennesket har omtrent 20 000 gener, men mange flere ulike proteiner. Hva er en viktig grunn? # Eksoner kan settes sammen på ulike måter # Hvert gen kan leses baklengs|Ribosomene lager tilfeldige proteiner|Kodontabellen er ulik i hver celle # Alternativ spleising gjør at ett gen kan gi flere mRNA. Proteiner kan også endres etter at de er laget. # Hva kan variere når RNA klippes og limes?
3 # Et bakteriegen har ingen introner. Hvorfor må forskerne bruke en intronfri kopi når et menneskegen settes inn i en bakterie? # Bakterien kan ikke klippe ut introner # Bakterien har en annen genetisk kode ~ Koden er i praksis den samme.|Introner er giftige for bakterier|Bakterien har ikke ribosomer # Bakterier mangler maskineriet for vanlig spleising. Da ville intronene blitt oversatt, og proteinet blitt feil. # Hva skjer med intronene hos oss, men ikke hos bakterien?
34 # Hva betyr det at den genetiske koden er **universell**? # Nesten alt liv bruker de samme kodonene # Alle arter har de samme genene|Alle celler lager de samme proteinene|Koden er lik på DNA og protein # UUU betyr fenylalanin hos både bjørk og bjørn. Det finnes noen få små unntak, for eksempel i mitokondriene. # Hva er likt hos en bakterie og et menneske?
4 # Mange ribosomer kan gå etter hverandre på det samme mRNA-et. Hva er fordelen? # Cellen kan lage mye protein av få mRNA # Proteinene blir lengre|mRNA-et blir reparert|Det blir færre mutasjoner i genet # En slik rekke heter et polyribosom. Ett mRNA kan gi hundrevis av proteiner. # Tenk på mange bakere som bruker samme oppskrift.
4 # Et antibiotikum fester seg til ribosomene i bakterier, men ikke til våre. Hvorfor dør bakterien eller slutter å vokse? # Den kan ikke lage proteiner # Den kan ikke kopiere DNA|Den får for mange aminosyrer|Den mister cellekjernen ~ Bakterier har ikke cellekjerne. # Uten ribosomer som virker, stopper translasjonen, og det mangler enzymer. Bakteriens ribosomer er litt annerledes enn våre. # Hva lages på ribosomene?
45 # Et mRNA mangler halen av A-er. Hva er den mest sannsynlige følgen? # Det brytes raskere ned, og det lages mindre protein # Proteinet får feil første aminosyre|Genet blir borte fra DNA-et|Intronene blir lest dobbelt # Halen beskytter enden. Uten den varer mRNA-et kortere. # Hva er oppgaven til halen?
5 # Genet til et protein på 150 aminosyrer er 6000 basepar langt hos en mus. Hvorfor er det så mye lengre enn 450? # Genet har introner og områder som ikke blir oversatt # Hver aminosyre trenger 40 baser|Musa har mange stoppkodoner etter hverandre|DNA er dobbelt, så halvparten er ekstra ~ Basepar teller allerede begge trådene som én. # 150 · 3 = 450 baser (pluss stopp) koder for proteinet. Resten er introner og områder før og etter. # Hva klippes bort?
5 # Et kunstig mRNA består bare av U (UUUUUU …). Det gir en kjede av bare fenylalanin. Hva viste forsøket? # At UUU betyr fenylalanin # At kodoner har to baser|At alle proteiner har fenylalanin|At uracil er en aminosyre # Dette forsøket fra 1961 var det første ordet som ble knekt i den genetiske koden. Slik fant forskerne etter hvert alle 64. # Hvilket kodon er det eneste mulige i dette mRNA-et?
5 # Rekkefølgen AUG UUU GGG UAA leses av et ribosom som starter én base for sent. Hva blir det første kodonet da? # UGU # AUG|UUU ~ Det ville vært tre baser for sent.|GUU ~ Det ville vært to baser for sent. # Fra base nummer 2 blir det UGU UUG GGU AA. Hele meningen endres. Derfor er riktig start så viktig. # Skriv opp basene uten mellomrom, og stryk den første.
`,
  P: `
12 # mRNA har basen U i stedet for T. # mRNA har de samme fire basene som DNA.
12 # Transkripsjonen foregår i cellekjernen hos dyr og planter. # Transkripsjonen foregår på ribosomene.
12 # Ett kodon betyr én bestemt aminosyre eller stopp. # Ett kodon kan bety flere ulike aminosyrer.
23 # Antikodonet sitter på tRNA. # Antikodonet sitter på mRNA.
23 # Eksonene blir med i det ferdige mRNA-et. # Intronene blir med i det ferdige mRNA-et.
34 # mRNA-et har samme rekkefølge som den kodende tråden, med U for T. # mRNA-et har samme rekkefølge som templattråden.
34 # Et stoppkodon gir ingen aminosyre. # Et stoppkodon gir aminosyren metionin.
45 # Ett gen kan gi flere ulike proteiner. # Ett gen gir alltid nøyaktig ett protein.
45 # Bakterier kan lage menneskeproteiner fordi koden er den samme. # Bakterier må få sin egen genetiske kode for å lage menneskeproteiner.
`,
  B: `
1 # transkripsjon # DNA skrives av til RNA # transkripsjonen
1 # translasjon # mRNA oversettes til protein på ribosomet # translasjonen
2 # kodon # tre baser på mRNA som betyr én aminosyre # kodonet
2 # antikodon # tre baser på tRNA som passer til et kodon # antikodonet
2 # ribosom # setter sammen aminosyrer etter oppskriften # ribosomet|ribosomer
3 # ekson # del av RNA-et som blir med videre # eksoner|eksonet
3 # intron # del av RNA-et som klippes bort # introner|intronet
4 # templattråd # DNA-tråden som RNA-polymerasen leser # templattråden
4 # alternativ spleising # at eksoner settes sammen på ulike måter, så ett gen gir flere proteiner
`,
  R: `
12 # Fra gen til protein: Sett i rekkefølge. # RNA-polymerase leser genet|Intronene klippes ut|mRNA går ut av kjernen|Ribosomet leser kodonene|Proteinet folder seg # Først avskrift, så klipping, så oversettelse. # Hva må skje i kjernen først?
34 # Hva skjer på ribosomet? Sett i rekkefølge. # Startkodonet AUG finnes|tRNA med Met fester seg|Neste tRNA kommer med sin aminosyre|Aminosyrene bindes sammen|Et stoppkodon nås, og kjeden slippes # Trinn tre og fire gjentas for hvert kodon. # Hvilket kodon er først?
`,
  X: [
    ["12", 3, (r, n) => { const s = baser(r, 6), m = rnaAv(motsatt(s)); return { type: "valg", sp: `Templattråden i et gen er **${delt(s)}** (3′→5′). Hvordan blir mRNA-et?`, svar: delt(m), feil: [delt(rnaAv(s)), delt(motsatt(s)), delt(rnaAv(bytt(motsatt(s), 4, r.av([..."ACG"].filter(b => b !== m[4])))))].filter(x => x !== delt(m)), hvis: { [delt(motsatt(s))]: "Nesten, men RNA har U i stedet for T.", [delt(rnaAv(s))]: "Dette er en kopi av templattråden. mRNA-et skal *passe til* den." }, hint: "A blir U, T blir A, G blir C og C blir G.", losning: `Base for base: ${[...s].map((b, i) => b + "→" + m[i]).join(", ")}. mRNA-et blir **${delt(m)}**.` }; }],
    ["2345", 4, (r, n) => { const l = r.trekk(VANLIG, n < 4 ? 2 : 3), m = "AUG" + l.join(""), rett = oversett(m), fraDna = n > 3 && r.sjanse(.6), dna = motsatt(dnaAv(m)), feil = [[...rett.slice(0, 1), ...r.trekk(VANLIG, l.length).map(amino)], [...rett.slice(0, 1), ...rett.slice(1).reverse()], [...rett.slice(0, -1), r.av(VANLIG.map(amino).filter(a => a !== rett[rett.length - 1]))], [...rett.slice(0, 1), ...r.trekk(VANLIG, l.length).map(amino)]].map(kjede).filter((x, i, q) => x !== kjede(rett) && q.indexOf(x) === i).slice(0, 3); return { type: "valg", sp: fraDna ? `Templattråden er **${delt(dna)}** (3′→5′). Hvilken aminosyrekjede gir den?` : `Hvilken aminosyrekjede gir mRNA-et **${delt(m)}**?`, fig: kodontab(), svar: kjede(rett), feil, hint: fraDna ? "Skriv først om til mRNA. Så leser du tre og tre baser i tabellen." : "Første base til venstre, andre øverst, og finn kodonet i ruta.", losning: `${fraDna ? `mRNA-et blir **${delt(m)}**. ` : ""}${[...m.match(/.{3}/g)].map(k => `${k} er ${amino(k)}`).join(", ")}.` }; }],
    ["23", 2, r => { const k = r.av(VANLIG), a = [...k].map(b => ({ A: "U", U: "A", G: "C", C: "G" })[b]).join(""); return { type: "tekst", sp: `Kodonet på mRNA-et er **${k}**. Hvilke tre baser har antikodonet på tRNA-et (skrevet i samme rekkefølge som kodonet)?`, svar: [a], hint: "Også tRNA er RNA. A hører sammen med U.", hvis: { [a.replace(/U/g, "T")]: "Husk at RNA har U i stedet for T." }, losning: `${[...k].map((b, i) => b + "–" + a[i]).join(", ")}. Antikodonet er **${a}**.` }; }],
    ["345", 2.5, (r, n) => { const a = r.hel(4, 40) * 10, k = r.hel(0, 2); return k === 0 ? { type: "tall", sp: `Et protein har ${a} aminosyrer. Hvor mange baser i mRNA-et koder for det når stoppkodonet også regnes med?`, svar: 3 * a + 3, hvis: { [String(3 * a)]: "Husk stoppkodonet. Det er også tre baser." }, hint: "Tre baser per aminosyre, og ett stoppkodon.", losning: `$${a} \\cdot 3 + 3 = ${3 * a + 3}$ baser.` } : k === 1 ? { type: "tall", sp: `Fra startkodonet til og med stoppkodonet er det ${3 * a + 3} baser. Hvor mange aminosyrer får kjeden?`, svar: a, hvis: { [String(a + 1)]: "Stoppkodonet gir ingen aminosyre." }, hint: "Finn antall kodoner, og trekk fra stopp.", losning: `$${3 * a + 3} : 3 = ${a + 1}$ kodoner. Det siste er stopp, så kjeden får ${a} aminosyrer.` } : { type: "tall", sp: `Et ribosom setter på omtrent 5 aminosyrer i sekundet. Hvor mange sekunder tar det å lage et protein med ${a} aminosyrer?`, svar: a / 5, enhet: "s", hint: "Del antall aminosyrer på farten.", losning: `$${a} : 5 = ${a / 5}$ sekunder.` }; }]
  ],
  rask: `
Startkodonet # AUG # UAA|GGG|UUU
Et stoppkodon # UAA # AUG|GCA|UUU
Baser i ett kodon # 3 # 2|4|20
Antall kodoner # 64 # 20|16|32
DNA blir til mRNA # transkripsjon # translasjon|replikasjon|spleising
mRNA blir til protein # translasjon # transkripsjon|replikasjon|spleising
Klippes bort # intron # ekson|kodon|hette
Templat A gir i mRNA # U # T|A|G
Bærer aminosyrer # tRNA # mRNA|DNA|rRNA
Lager mRNA # RNA-polymerase # helikase|ligase|lipase
`
});

// Endringer i et mRNA, klassifisert med den genetiske koden
const mutasjon = (r, slag) => { for (;;) { const l = r.trekk(VANLIG, 3), m = "AUG" + l.join(""), i = r.hel(3, 11), b = r.av([..."UCAG"].filter(x => x !== m[i])), ny = bytt(m, i, b), k = Math.floor(i / 3), f = amino(m.slice(3 * k, 3 * k + 3)), e = amino(ny.slice(3 * k, 3 * k + 3)), type = f === e ? "taus" : e === "stopp" ? "stopp" : "bytte"; if (!slag || type === slag) return { m, ny, k, i, f, e, type }; } };
// Aminosyrene et kodon kan bli til når én base byttes
const naboer = k => [0, 1, 2].flatMap(i => [..."UCAG"].filter(b => b !== k[i]).map(b => amino(bytt(k, i, b))));
const MTYPE = { taus: "Den er taus: aminosyren er den samme", bytte: "En aminosyre er byttet ut", stopp: "Kjeden blir for kort på grunn av et stoppkodon", ramme: "Leserammen er forskjøvet" };
bio({
  id: "mutasjoner", navn: "Mutasjoner og variasjon", ikon: "🎲", om: "Hvorfor vi er ulike: endringer i DNA, meiosen og miljøet.", tema: "om mutasjoner og variasjon",
  forklar: () => [
    { t: "Du har omtrent **60 mutasjoner** som verken moren eller faren din har. Det har alle. De aller fleste merkes ikke. Uten slike feil i kopieringen ville alle levende ting fortsatt vært like den første cellen. **Mutasjoner er kilden til alle nye alleler.**", f: F.bilde("replikasjon", { navn: ["polymerase", "helikase"] }) },
    { t: "Prøv modellen: Bytt mellom ingen endring, **én base byttet**, **byttet til stopp** og **én base borte**. Trykk på «Spill av» og se hva som skjer med proteinet. Hvorfor gjør det så stor forskjell om en base er byttet eller borte?", f: F.sim("proteinbygging", { endring: "nei" }) },
    { t: "**Punktmutasjon** (én base byttes) kan være:\n**Taus**: samme aminosyre, for koden har flere kodoner for samme aminosyre\n**Endret aminosyre** (missense): proteinet kan virke dårligere, likt eller en sjelden gang bedre\n**Stopp** (nonsense): kjeden blir for kort", f: F.tabell([["Kodon", "Blir til", "Følge"], ["GCU (Ala)", "GCC (Ala)", "taus"], ["GAG (Glu)", "GUG (Val)", "endret"], ["UGG (Trp)", "UGA (stopp)", "for kort"]]) },
    { t: "**Tap eller tilføyelse** av én base er ofte verre. Kodonene leses tre og tre, så alt etter endringen blir forskjøvet. Det heter **leserammemutasjon**.\n**HAN SÅR TRE**\nuten S: **HAN ÅRT RE**\nMangler det **tre** baser på rad, faller som regel bare én aminosyre ut, og resten er som før." },
    { t: "Hele kromosomer kan også endres. Hvis et kromosompar ikke skilles i meiosen, får kjønnscellen ett for mye eller ett for lite. Kromosomsettet her har tre av kromosom 21 (**trisomi 21**), som gir Downs syndrom. Sjansen for det øker med alderen til den eggcellen kommer fra.", f: F.bilde("karyotype", { kjonn: "XX", ekstra: 21 }) },
    { t: "**Hvor** mutasjonen skjer, har alt å si. I en **kroppscelle** påvirker den bare cellene som stammer fra den, og kan bidra til kreft. I en **kjønnscelle** kan den arves. UV-stråling, radioaktiv stråling og stoffer i tobakksrøyk øker antallet mutasjoner. Slikt kalles **mutagener**." },
    { t: "Mutasjoner lager nye alleler. **Meiosen** blander dem. Trykk på bildene i rekkefølge. **Overkrysning** bytter biter mellom kromosomene fra mor og far. Så er det tilfeldig hvilken vei hvert par legger seg. Med 23 par gir det $2^{23}$, mer enn **8 millioner** ulike kjønnsceller, før vi regner med overkrysningen.", f: F.bilde("meiosefaser", { utforsk: true }) },
    { t: "**Genotype** er allelene du har. **Fenotype** er det som synes eller kan måles. Miljøet påvirker fenotypen: To stiklinger av samme plante har lik genotype, men blir ulike i sol og skygge. Høyde hos mennesker styres av tusenvis av genvarianter *og* av kosthold. Slikt gir jevn, normalfordelt variasjon." },
    { t: "**Husk:** Mutasjoner er **tilfeldige**. De kommer ikke fordi organismen trenger dem. Miljøet avgjør etterpå om de er til nytte. **Vanlig feil:** Ordet mutasjon betyr ikke noe farlig. Det betyr bare endring." }
  ],
  fig: { t21: () => F.bilde("karyotype", { kjonn: "XY", ekstra: 21, alt: "Et kromosomsett" }), x: () => F.bilde("karyotype", { kjonn: "X", alt: "Et kromosomsett" }), xxy: () => F.bilde("karyotype", { kjonn: "XXY", alt: "Et kromosomsett" }), klok: () => graf({ x: [150, 210], y: [0, .5], steg: 10, stegY: .5, tallvis: true, xnavn: "cm", ynavn: "antall", f: [{ f: v => .4 * Math.exp(-((v - 180) ** 2) / 98), farge: "bla" }] }) },
  D: [
    { g: "123", b: "meiosefaser", k: { bytte: "Biter av kromosomene fra mor og far bytter plass", rekke: "Det er tilfeldig hvilken vei hvert par vender", forste: "Hele kromosomer skilles, så antallet halveres", andre: "De to kromatidene skilles, som i vanlig celledeling", fire: "Resultatet: celler med halvt kromosomtall som alle er ulike" } },
    { g: "2345", b: "overkrysning", i: ["allel"], k: { kryss: "Her brekker kromatidene og limes sammen på kryss", allel: "En utgave av et gen", ny: "Kromatidene som er en blanding av begge foreldrene" } }
  ],
  Q: `
1 # Hva er en mutasjon? # En endring i DNA # En sykdom som alltid er farlig ~ De fleste mutasjoner har ingen virkning.|En ny art|En endring som miljøet har bestilt # Mutasjon betyr bare endring i arvestoffet. Den kan være skadelig, nøytral eller nyttig. # Hva er det som endres?
1 # Hvilken mutasjon kan gå i arv til barna? # En i en eggcelle eller sædcelle # En i en hudcelle|En i en muskelcelle|En i en levercelle # Bare arvestoffet i kjønnscellene går videre til neste generasjon. # Hvilke celler blir til et barn?
12 # Hva er et **mutagen**? # Noe som øker antallet mutasjoner # Et gen som har mutert|Et enzym som retter mutasjoner|En person med en mutasjon # UV-stråling, radioaktiv stråling og flere stoffer i tobakksrøyk er mutagener. # Tenk på hvorfor vi bruker solkrem.
12 # Hva er forskjellen på **genotype** og **fenotype**? # Genotypen er allelene, fenotypen er egenskapene som viser seg # Genotypen er synlig, fenotypen er skjult ~ Det er omvendt.|Genotypen gjelder planter, fenotypen gjelder dyr|Genotypen endrer seg hver dag, fenotypen er fast # AA og Aa er genotyper. Lilla blomst er en fenotype. # Hva kan du se på planten?
2 # Hvorfor er noen punktmutasjoner **tause**? # Flere kodoner gir samme aminosyre # De skjer i celler som ikke hører|Ribosomet retter dem opp|De skjer bare i menn # Byttes GCU til GCC, blir det fortsatt alanin. # Hvor mange kodoner er det, og hvor mange aminosyrer?
2 # Hva viser kromosomsettet? # Trisomi 21 # Monosomi 21 ~ Da ville det vært bare ett kromosom 21.|Vanlig antall kromosomer|Tre kjønnskromosomer # Det er tre av kromosom 21, altså 47 kromosomer til sammen. Personer med Downs syndrom er like ulike som alle andre, og har egne evner og interesser. # Tell kromosomene i hvert par nederst. # t21
23 # Hvor mange kromosomer er det i kjernen her? # 45 # 46 ~ Det er det vanligste antallet, men her mangler det ett.|47|23 ~ Det er antallet i en kjønnscelle. # Det er 22 vanlige par og bare ett X-kromosom: 44 + 1 = 45. Det heter Turner syndrom. # Se på kjønnskromosomene. # x
3 # Hva har skjedd når et barn får 47 kromosomer, som her? # Et kromosompar ble ikke skilt i meiosen # En base ble byttet ut|DNA-et ble kopiert for mange ganger etter fødselen|Kromosomene brakk i to # Feilen heter nondisjunksjon. Da får kjønnscellen ett kromosom for mye. Her er det XXY (Klinefelter syndrom). # Hva skal skje med hvert par når kjønnscellene lages? # xxy
3 # Hvorfor er tap av **én** base ofte verre enn tap av **tre**? # Alle kodonene etterpå blir lest feil # Tre baser er lettere å lime inn igjen|Én base betyr mer enn tre baser|Tre baser er alltid et intron # Tap av tre baser på rad fjerner én aminosyre og kan endre naboen, men resten blir lest riktig. Tap av én forskyver leserammen for alt som kommer etter. # Hvor mange baser er det i et kodon?
3 # Hvordan bidrar meiosen til variasjon? # Gjennom overkrysning og tilfeldig fordeling av kromosomene # Ved å lage mange like celler ~ Det gjør mitosen.|Ved å øke antallet mutagener|Ved å velge de beste allelene # Meiosen lager ikke nye alleler, men nye *kombinasjoner* av dem. # Hva skjer med kromosomene fra mor og far?
34 # Genetisk like stiklinger av en plante blir 40 cm høye i lavlandet og 15 cm på fjellet. Hva viser det? # Miljøet påvirker fenotypen # Stiklingene har mutert på fjellet|Genene har ingenting å si|Genotypen endres med høyden # Arvestoffet er likt. Forskjellen må komme av miljøet: varme, næring, vind og lys. # Hva er likt, og hva er ulikt?
34 # Høyden i en stor gruppe voksne menn fordeler seg slik. Hva tyder det på? # Mange gener og miljøet virker sammen # Ett gen med to alleler bestemmer høyden ~ Da ville vi fått noen få tydelige grupper.|Høyden er tilfeldig og ikke arvelig|Alle med samme høyde er i slekt # Når mange gener bidrar litt hver, blir det en jevn fordeling. Det heter polygen arv. # Er det tydelige grupper eller en jevn overgang? # klok
4 # Bakterier som får antibiotika, blir ofte resistente. Hva er riktig forklaring? # Mutasjonen fantes hos noen få før medisinen kom # Medisinen fikk bakteriene til å lage den mutasjonen de trengte|Bakteriene øvde seg på å tåle medisinen|Alle bakteriene endret seg litt hver # Mutasjoner er tilfeldige. Medisinen fjerner de andre, så de få som tåler den, blir tilbake og formerer seg. # Kommer mutasjoner på bestilling?
4 # Hvorfor er skadelige recessive alleler vanskelige å bli kvitt i en bestand? # De skjuler seg hos dem som har ett av dem # De muterer raskere enn andre|De er alltid koblet til Y-kromosomet|De arves av alle barna # En bærer (Aa) har ingen ulempe og gir allelet videre til omtrent halvparten av barna. # Hvordan er fenotypen til Aa?
45 # Mange kreftceller har mutasjoner i gener som bremser celledelingen. Hvorfor trengs det som regel **flere** mutasjoner før det blir kreft? # Cellen har flere sikringer som alle må svikte # Én mutasjon er for liten til å oppdages|Hver mutasjon dreper cellen|Kreft er alltid arvelig # Det er bremser, reparasjon og programmert celledød. Derfor øker risikoen med alderen. Mange krefttyper kan i dag behandles godt. # Hvor mange sikkerhetsbelter har cellen?
45 # Noen proteiner er nesten helt like hos alle dyr. Hvorfor ser vi så få mutasjoner i dem? # De fleste endringene er skadelige og forsvinner # Dette genet kan ikke mutere|Alle dyrene er i nær slekt|DNA-polymerasen kopierer dette genet ekstra nøye # Mutasjoner skjer der også, men de som ødelegger et livsviktig protein, blir ikke ført videre. # Skjer det ingen mutasjoner, eller blir de borte?
5 # En mutasjon legger til én base tidlig i genet. Litt senere forsvinner én base. Hva blir følgen? # Bare aminosyrene mellom de to endringene blir feil # Alt etter den første blir feil ~ Den andre endringen setter leserammen tilbake.|Proteinet blir helt som før|Det blir ikke laget mRNA # Den andre mutasjonen retter opp leserammen. Slike forsøk viste i 1961 at koden leses tre og tre. # Hva skjer med leserammen etter +1 og −1?
5 # Hvorfor har barn av eldre fedre i snitt noen flere nye mutasjoner? # Cellene som lager sædceller, har delt seg flere ganger # Sædcellene er eldre enn mannen|Fedre har dårligere DNA-polymerase i alle celler|Eldre fedre har flere kromosomer # Hver kopiering er en ny mulighet for feil. Stamcellene i testiklene deler seg hele livet. Forskjellen er liten for hvert barn. # Når oppstår de fleste kopieringsfeilene?
`,
  P: `
12 # De fleste mutasjoner merkes ikke. # Alle mutasjoner er skadelige.
12 # Mutasjoner er tilfeldige. # Mutasjoner kommer når organismen trenger dem.
12 # Miljøet kan påvirke fenotypen. # Fenotypen bestemmes bare av genene.
23 # En taus mutasjon endrer ikke aminosyren. # En taus mutasjon stopper hele proteinet.
23 # Tap av én base forskyver leserammen. # Tap av én base endrer alltid bare én aminosyre.
34 # Overkrysning gir nye kombinasjoner av alleler. # Overkrysning gir helt nye alleler.
34 # Hos mennesker går ikke mutasjoner i kroppsceller i arv. # Mutasjoner fra soling går i arv til barna.
45 # Egenskaper som styres av mange gener, varierer ofte jevnt. # Egenskaper som styres av mange gener, gir alltid to klare grupper.
45 # En mutasjon kan være nyttig i ett miljø og skadelig i et annet. # En mutasjon er enten alltid nyttig eller alltid skadelig.
`,
  B: `
1 # mutasjon # endring i arvestoffet # mutasjonen|mutasjoner
1 # genotype # hvilke alleler et individ har # genotypen
1 # fenotype # egenskapene som viser seg # fenotypen
2 # mutagen # stråling eller stoff som øker antallet mutasjoner # mutagener|mutagenet
2 # allel # én utgave av et gen # allelet|alleler
3 # overkrysning # like kromosomer fra mor og far bytter biter # overkrysningen|crossing over
3 # punktmutasjon # endring av én enkelt base # punktmutasjonen
4 # leserammemutasjon # tap eller tilføyelse av baser som forskyver kodonene # leserammemutasjonen|rammeforskyvning
4 # trisomi # tre kromosomer av samme slag i stedet for to # trisomien
4 # polygen arv # egenskap som styres av mange gener
`,
  R: `
23 # Sett stegene i meiosen i rekkefølge. # DNA-et kopieres|Like kromosomer legger seg sammen|Overkrysning|Kromosomparene skilles|Kromatidene skilles|Fire kjønnsceller # Paret skilles først, kromatidene etterpå. # Hva må skje før kromosomene kan bytte biter?
`,
  S: [{ g: "2345", sp: "Hva er forskjellen mest et resultat av?", k: ["Mest arv", "Mest miljø", "Tydelig begge deler"], hint: "Kunne to eneggede tvillinger blitt ulike på dette punktet?", t: `
0 # blodtype # den bestemmes av allelene for AB0
0 # om du er rød-grønn-fargeblind fra fødselen # allelet sitter vanligvis på X-kromosomet
0 # lilla eller hvite blomster hos erter # ett gen med to alleler
1 # hvilket språk du snakker # det lærer du
1 # et arr på kneet # det kommer av en skade
1 # brunfargen etter en sommerferie, sammenlignet med deg selv om vinteren # sola utløser den
2 # høyden din # mange gener og kosthold i oppveksten
2 # risikoen for diabetes type 2 # gener, kosthold og aktivitet
2 # hvor mye melk en ku gir # avl og fôr` }],
  X: [
    ["234", 3.5, (r, n) => { const ramme = n > 2 && r.sjanse(.3), slag = r.av(["taus", "bytte", "stopp"]); let q = mutasjon(r, slag), ny = q.ny, type = q.type, los; if (ramme) { while (oversett(q.m.slice(0, 5) + q.m.slice(6)).length < 3) q = mutasjon(r); ny = q.m.slice(0, 5) + q.m.slice(6); type = "ramme"; los = `Det mangler én base i den nye tråden (${ny.length} i stedet for 12). Alle kodonene etter tapet blir lest feil.`; } else los = `Kodon nummer ${q.k + 1} er endret fra ${q.m.slice(3 * q.k, 3 * q.k + 3)} (${q.f}) til ${q.ny.slice(3 * q.k, 3 * q.k + 3)} (${q.e}).`; return { type: "valg", sp: `mRNA før: **${delt(q.m)}**\nmRNA etter: **${delt(ny)}**\n\nHva er følgen av mutasjonen?`, fig: kodontab(), svar: MTYPE[type], feil: Object.keys(MTYPE).filter(k => k !== type).map(k => MTYPE[k]), hint: "Finn kodonet som er ulikt, og slå opp begge i tabellen. Tell også basene.", losning: los }; }],
    ["1", 1.5, r => { const l = r.trekk(VANLIG, 3), m = "AUG" + l.join(""), i = r.hel(0, 11), b = r.av([..."UCAG"].filter(x => x !== m[i])), ny = bytt(m, i, b); return { type: "valg", sp: `Før: **${delt(m)}**\nEtter: **${delt(ny)}**\n\nHvilket kodon er endret?`, valg: ["nummer 1", "nummer 2", "nummer 3", "nummer 4"], svar: "nummer " + (Math.floor(i / 3) + 1), hint: "Sammenlign tre og tre baser.", losning: `${m.slice(3 * Math.floor(i / 3), 3 * Math.floor(i / 3) + 3)} er blitt til ${ny.slice(3 * Math.floor(i / 3), 3 * Math.floor(i / 3) + 3)}. Base nummer ${i + 1} er byttet fra ${m[i]} til ${b}.` }; }],
    ["2345", 2, (r, n) => { const [dyr, par] = r.av([["bananflue", 4], ["ert", 7], ["løk", 8], ["mais", 10], ["myggen Aedes", 3], ["rug", 7], ["gulrot", 9], ["melon", 12], ["ris", 12], ["kanin", 22], ["katt", 19]]), k = n > 2 && par <= 12 && r.sjanse(.6); return { type: "tall", sp: k ? `Kroppscellene hos ${dyr} har ${2 * par} kromosomer. Hvor mange ulike kombinasjoner av mors og fars kromosomer kan en kjønnscelle få, når vi ser bort fra overkrysning?` : `Kroppscellene hos ${dyr} har ${2 * par} kromosomer. Hvor mange er det i en kjønnscelle?`, svar: k ? 2 ** par : par, hint: k ? "Hvert par kan legge seg på to måter. Hvor mange par er det?" : "Meiosen halverer antallet.", losning: k ? `Det er ${par} par, og hvert par har 2 muligheter: $2^{${par}} = ${tall(2 ** par)}$.` : `$${2 * par} : 2 = ${par}$.` }; }],
    ["345", 2, r => { const slag = r.av(["bytte", "stopp", "en", "tre"]), T4 = { bytte: "Én base er byttet, så én aminosyre er endret", stopp: "Én base er byttet, så det ble et stoppkodon", en: "Én base er falt ut, så leserammen er forskjøvet", tre: "Tre baser er falt ut, så én aminosyre mangler" }; let l, p, q, k; do { l = r.trekk(VANLIG, 6); p = l.map(amino); k = r.hel(1, 3); const s = l.join(""); q = slag === "bytte" ? p.map((a, i) => i === k ? r.av(naboer(l[k]).filter(x => x !== a && x !== "stopp")) : a) : slag === "stopp" ? p.slice(0, k + 1) : slag === "tre" ? p.filter((_, i) => i !== k) : oversett(s.slice(0, 3 * k) + s.slice(3 * k + 1)); } while (new Set(p).size < 6 || slag === "stopp" && !naboer(l[k + 1]).includes("stopp") || slag === "en" && (q.length < 5 || q.slice(k).some((a, i) => a === p[k + i] || a === p[k + i + 1]))); p.unshift("Met"); q.unshift("Met"); return { type: "valg", sp: `Vanlig protein: **${kjede(p)}**\nEtter mutasjonen: **${kjede(q)}**\n\nHva har trolig skjedd i genet?`, svar: T4[slag], feil: Object.keys(T4).filter(x => x !== slag).map(x => T4[x]), hint: "Er kjeden like lang? Er bare én aminosyre ulik, eller alle etter et bestemt punkt?", losning: { bytte: `Bare aminosyre nummer ${k + 2} er ulik, og lengden er den samme. Da er én base byttet.`, stopp: `Kjeden er lik så langt den går, men slutter etter ${q.length} aminosyrer. Da er et kodon blitt til stopp.`, en: `Alt fra aminosyre nummer ${k + 2} er ulikt. Da er leserammen forskjøvet.`, tre: `Aminosyre nummer ${k + 2} er borte, og resten er helt lik. Da mangler et helt kodon, altså tre baser.` }[slag] }; }]
  ],
  rask: `
Endring i arvestoffet # mutasjon # meiose|mitose|enzym
Allelene du har # genotype # fenotype|karyotype|ribosom
Det som synes # fenotype # genotype|intron|kodon
Samme aminosyre som før # taus mutasjon # trisomi|stoppkodon|polygen arv
Kromosomer i en eggcelle # 23 # 46|44|47
Kromosomer ved trisomi 21 # 47 # 45|46|48
Bytter biter i meiosen # overkrysning # spleising|replikasjon|translasjon
UV-stråling er et # mutagen # allel|enzym|kodon
Kan gå i arv # i sædcelle # i hudcelle|i levercelle|i benmarg
GUG for GAG er # punktmutasjon # trisomi|spleising|taus mutasjon
`
});
}
