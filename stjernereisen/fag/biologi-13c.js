/* Biologi 2, del 3: evolusjon, feltarbeid, bestander, energistrøm og stoffkretsløp. Formatet står i OPPSKRIFT.md. */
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

/* ---------- 7. Evolusjon ---------- */
const klokke = (m, s, a) => x => a * Math.exp(-((x - m) ** 2) / 2 / s / s), SELTYPE = { rettet: [klokke(6.7, 1.25, .95)], stabiliserende: [klokke(5, .75, 1.2)], splittende: [x => klokke(2.7, .8, .85)(x) + klokke(7.3, .8, .85)(x)] };
const selgraf = (t, navn) => graf({ x: [0, 10], y: [-.22, 1.35], steg: 10, stegY: 2, tallvis: false, xnavn: "", ynavn: "antall", f: [{ f: klokke(5, 1.4, 1), farge: "bla" }, { f: SELTYPE[t][0], farge: "oransje" }], tekst: [{ x: 5, y: -.16, t: navn + " →", s: 14 }, ...{ rettet: [[2.7, .75, "før"], [8.7, .8, "etter"]], stabiliserende: [[2.7, .75, "før"], [6.7, 1.15, "etter"]], splittende: [[5, 1.12, "før"], [1.1, .8, "etter"]] }[t].map(([x, y, n], i) => ({ x, y, t: n, s: 14, farge: ["bla", "oransje"][i] }))], h: 215, alt: "Fordelingen før (blå) og etter (oransje)" });
const EGENSK = ["nebblengde", "kroppsvekt", "pelslengde", "hornlengde", "stengelhøyde", "antall egg", "tykkelse på skallet", "lengde på bakbeina", "tid for blomstring", "bladstørrelse"];
bio({
  id: "seleksjon", navn: "Naturlig utvalg", ikon: "🪲", om: "Rettet, stabiliserende og splittende seleksjon, og hva fitness betyr.", tema: "om naturlig utvalg",
  forklar: () => [
    { t: "Etter istiden ble stingsild fra havet stengt inne i mange innsjøer. I havet har de et panser av beinplater. I innsjøene har de fleste bestandene nesten mistet det, i *sjø etter sjø*, på noen tusen år. Ingen fisk bestemte seg for å kaste panseret. Så hvordan skjedde det?" },
    { t: "**Naturlig utvalg** skjer av seg selv når fire ting er på plass:\n1. **Variasjon:** Individene er ulike.\n2. **Arv:** Noe av forskjellen er genetisk.\n3. **Overskudd:** Det blir født flere enn det er plass til.\n4. **Ulik suksess:** Noen egenskaper gir flere avkom enn andre akkurat der." },
    { t: "Prøv selv. Velg barkfarge og antall fugler, og se hva som skjer med billene gjennom åtte generasjoner. Prøv også med **null fugler**. Da er det ingen seleksjon, og i modellen holder andelen seg lik. Legg merke til at ingen bille skifter farge. Det er *andelen* som endrer seg.", f: F.sim("utvalg") },
    { t: "**Fitness** er hvor mange levedyktige avkom et individ bidrar med til neste generasjon. Det handler ikke om å være sterkest. En liten, forsiktig mus med ti unger har høyere fitness enn en stor og sterk en uten. Den genotypen som gjør det best, får **relativ fitness** 1, og de andre måles mot den." },
    { t: "**Rettet seleksjon:** Den ene ytterkanten har en fordel, og hele fordelingen flytter seg. Slik er det når kaldere vintre gir harer med lengre pels flest unger. (Blå er før, oransje er etter.)", f: selgraf("rettet", "pelslengde") },
    { t: "**Stabiliserende seleksjon:** Middelverdien er best, og ytterkantene får færre avkom. Fødselsvekt er et klassisk eksempel. Dette er den vanligste formen i et stabilt miljø, og derfor kan arter se like ut i millioner av år.", f: selgraf("stabiliserende", "fødselsvekt") },
    { t: "**Splittende seleksjon:** Begge ytterkantene gjør det bedre enn midten. En afrikansk finkeart har enten lite eller stort nebb, fordi frøene de spiser er enten myke eller svært harde. Middels nebb passer dårlig til begge.", f: selgraf("splittende", "nebbstørrelse") },
    { t: "**Seksuell seleksjon** gjelder egenskaper som gir flere partnere, som halen til en påfugl. Den kan gå på bekostning av overlevelse. **Kunstig utvalg** er når mennesker velger foreldre, som i husdyravl. Og vi velger ofte uten å mene det: Antibiotika gir en fordel til bakterier som tåler det.", f: F.bilde("resistens", { navn: ["motst", "medisin", "overlever"] }) },
    { t: "**Husk:** Utvalget virker på *individer*, men det er *bestanden* som utvikler seg. **Vanlige feil:** «Dyrene tilpasset seg fordi de trengte det.» Behov lager ikke mutasjoner. Variasjonen var der først, helt tilfeldig. Utvalget er *ikke* tilfeldig, og det har ikke noe mål." }
  ],
  fig: { rettet: () => selgraf("rettet", "nebblengde"), stab: () => selgraf("stabiliserende", "antall egg"), split: () => selgraf("splittende", "kroppsvekt"), torsk: () => F.tabell([["År", "Alder ved første gyting"], ["1950", "9,5 år"], ["1975", "8,5 år"], ["2000", "7 år"]]) },
  D: [{ g: "12345", b: "resistens", u: { motst: ["overlever", "former"] }, v: { motst: ["overlever"], overlever: ["motst", "former"], former: ["motst", "overlever"] }, k: { vanlig: "Individer som dør av behandlingen", motst: "Har en tilfeldig mutasjon fra før medisinen ble brukt", medisin: "Det som utøver seleksjonen", overlever: "Får god plass når konkurrentene er borte", former: "Allelet er blitt vanlig i bestanden" } }],
  Q: `
1 # Hva må til for at naturlig utvalg skal virke? # Arvelig variasjon og ulikt antall avkom # At dyrene ønsker å forandre seg|At alle individene er like|At det skjer en katastrofe # Uten variasjon er det ingenting å velge mellom, og uten arv går ikke fordelen videre. # Hva må være ulikt mellom individene?
1 # Hva betyr **fitness** i biologien? # Hvor mange levedyktige avkom man bidrar med # Hvor sterk man er ~ Styrke hjelper bare hvis den gir flere avkom.|Hvor lenge man lever ~ Et langt liv uten avkom gir fitness 0.|Hvor fort man løper # Fitness måles i bidraget til neste generasjon. # Hva havner i neste generasjon?
12 # Hva slags seleksjon viser figuren? (Blå er før, oransje er etter.) # Rettet # Stabiliserende|Splittende|Ingen seleksjon # Hele fordelingen er flyttet mot høyre. Den ene ytterkanten hadde en fordel. # Er toppen flyttet, blitt smalere eller delt? # rettet
12 # Hva slags seleksjon viser figuren? (Blå er før, oransje er etter.) # Stabiliserende # Rettet|Splittende|Ingen seleksjon # Fordelingen er smalere, men toppen står på samme sted. Ytterkantene gjorde det dårligst. # Er toppen flyttet, blitt smalere eller delt? # stab
12 # Hva slags seleksjon viser figuren? (Blå er før, oransje er etter.) # Splittende # Rettet|Stabiliserende|Ingen seleksjon # Det er blitt to topper. De middels store gjorde det dårligst. # Hvem har det gått dårligst med? # split
2 # Hvor kommer ny genetisk variasjon opprinnelig fra? # Mutasjoner # Naturlig utvalg ~ Utvalget velger bare blant det som finnes.|Behovet til dyret|Trening # Mutasjoner lager nye alleler. Meiose og befruktning blander dem på nye måter. # Hva lager et helt nytt allel?
23 # En påfuglhann har en hale som gjør det vanskeligere å flykte. Hvorfor har ikke utvalget fjernet den? # Hunnene velger hanner med flott hale # Halen gjør hannen raskere|Hannen har bestemt seg for å beholde den|Halen er ikke arvelig # Seksuell seleksjon: Flere partnere kan veie opp for høyere risiko. # Hva skal til for å få avkom?
3 # «Sjiraffen fikk lang hals fordi den strakte seg.» Hva er galt? # Egenskaper man får gjennom livet, går ikke i arv # Sjiraffer har ikke lang hals|Halsen ble lang av én mutasjon|Forklaringen er riktig # De med gener for lengre hals fikk flere avkom. Strekking endrer ikke DNA-et i kjønnscellene. # Hva havner i kjønnscellene?
3 # En lege sier at en antibiotikakur «gjør bakteriene motstandsdyktige». Hva er mer presist? # Kuren gjør at de som allerede tåler den, blir vanligere # Kuren får hver bakterie til å mutere riktig|Bakteriene lærer seg å tåle medisinen|Pasienten blir motstandsdyktig # Mutasjonene er tilfeldige og finnes før medisinen. Medisinen velger. # Var mutasjonen der før eller etter kuren?
3 # Hvorfor kan ikke naturlig utvalg lage «perfekte» dyr? # Fordeler har en pris, og utvalget kan bare bygge på det som finnes # Utvalget er helt tilfeldig ~ Mutasjonene er tilfeldige, men utvalget er det ikke.|Dyrene slutter å utvikle seg når de er gode nok|Naturen har et annet mål # Tykk pels er varm, men tung. Dessuten endrer miljøet seg hele tiden. # Hva koster en fordel?
34 # Tabellen viser alderen for første gyting hos en fiskebestand som ble fisket hardt med garn som tok store fisk. Hva er den beste forklaringen? # De som gytte før de ble store nok til å bli tatt, fikk flest avkom # Fisken skjønte at den måtte skynde seg|Garnene ga fisken mutasjoner|Vannet ble kaldere # Fisket virker som seleksjon. Undersøkelser tyder på noe slikt hos flere fiskebestander, men mer mat per fisk kan også gi tidligere gyting. (Tallene er tenkt.) # Hvem rakk å få avkom? # torsk
4 # Bestand A har stor genetisk variasjon, bestand B har liten. Klimaet blir raskt varmere. Hva venter du? # A har størst sjanse til å tilpasse seg # B har størst sjanse, for alle er like gode|De har nøyaktig samme sjanse|Ingen av dem kan utvikle seg # Med mer variasjon er det større sjanse for at noen tåler det nye. # Hva kan utvalget velge mellom?
4 # Arbeidermaur får ikke egne avkom, men hjelper dronningen. Hvordan kan det ha utviklet seg? # De hjelper slektninger som har de samme allelene # De ofrer seg for artens beste ~ Utvalget virker ikke for «artens beste».|De har ingen gener|De er for trette til å få avkom # Når søstrene får flere søsken, øker også andelen av de allelene de deler. Det kalles **slektskapsseleksjon**. # Hvem har de samme allelene som arbeideren?
4 # Hvorfor er resistens mot et middel ofte sjeldent *før* midlet blir brukt? # Resistens kan koste energi og gi færre avkom uten middelet # Mutasjonen finnes ikke før midlet kommer ~ Den kan finnes, men er sjelden.|Resistente bakterier dør av oksygen|Allelet er alltid recessivt # Ofte er det en pris å betale. Uten middelet er det en ulempe, med middelet er det en stor fordel. # Er en egenskap like nyttig i alle miljøer?
45 # Forskere flytter guppyer fra en elv med mange rovfisk til en uten. Etter mange generasjoner er hannene mer fargerike. Hva forklarer det best? # Farger er ikke lenger så farlige, og hunnene liker dem # Vannet farger fiskene|Hannene så at det var trygt og skiftet farge|Fargerike fisk er sterkere # Med rovfisk er det en avveining mellom å bli valgt og å bli spist. Uten rovfisk vinner partnervalget. # Hvilke to krefter trakk i hver sin retning?
5 # En bonde sprøyter samme middel mot en skadelarve hvert år, og det virker stadig dårligere. Hva bremser utviklingen av resistens best? # Veksle mellom ulike tiltak og la noen områder være usprøytet # Øke dosen litt hvert år|Sprøyte oftere med det samme|Velge et svakere middel hele tiden # I usprøytede områder overlever ikke-resistente larver. De parer seg med de resistente og holder allelet sjeldnere. # Hvordan kan du gjøre fordelen ved resistens mindre?
5 # Hva må forskerne vise for å si at en endring skyldes **evolusjon** og ikke bare miljøet? # At forskjellen finnes også når dyrene vokser opp under like forhold # At endringen er stor|At dyrene ser annerledes ut enn før|At det skjedde på mange steder # Like forhold (et «felles hage»-forsøk) fjerner virkningen av miljøet. Er forskjellen der fortsatt, er den arvelig. # Hvordan skiller du arv og miljø?
`,
  P: `
12 # Utvalget virker på individer, men bestanden utvikler seg. # Et individ kan utvikle seg til en ny art i løpet av livet.
12 # Mutasjoner oppstår tilfeldig. # Mutasjoner oppstår fordi dyret trenger dem.
23 # Stabiliserende seleksjon gjør variasjonen mindre. # Stabiliserende seleksjon flytter gjennomsnittet.
23 # En egenskap kan være nyttig ett sted og skadelig et annet. # En gunstig egenskap er alltid gunstig.
34 # Naturlig utvalg har ikke noe mål. # Naturlig utvalg arbeider mot stadig mer avanserte arter.
34 # Et langt liv uten avkom gir ingen fitness i seg selv. # Den som lever lengst, har alltid høyest fitness.
45 # Naturlig utvalg er ikke tilfeldig. # Evolusjon er bare tilfeldigheter.
`,
  B: `
1 # fitness # hvor mange levedyktige avkom et individ bidrar med # =
2 # rettet seleksjon # utvalg der den ene ytterkanten har en fordel
2 # stabiliserende seleksjon # utvalg der middelverdien har en fordel
2 # splittende seleksjon # utvalg der begge ytterkantene har en fordel # disruptiv seleksjon
3 # seksuell seleksjon # utvalg av egenskaper som gir flere partnere
3 # kunstig utvalg # at mennesker velger hvem som får avkom # avl
4 # slektskapsseleksjon # utvalg av atferd som hjelper slektninger med de samme allelene
4 # seleksjonstrykk # forhold i miljøet som gir noen en fordel # seleksjonstrykket
`,
  R: `
123 # Mus kommer til et område med lyst sandfjell. Sett i rekkefølge hva som skjer. # Noen mus har tilfeldigvis lysere pels|Ugler tar flest av de mørke|De lyse får flest unger|Ungene arver den lyse pelsen|Lys pels blir vanlig i bestanden # Variasjonen kommer først, så utvalget. # Hva må finnes før uglene kan velge?
`,
  S: [{ g: "2345", sp: "Hvilken type seleksjon er det?", k: ["Rettet", "Stabiliserende", "Splittende"], hint: "Hvem har fordelen: den ene kanten, midten eller begge kantene?", t: `
0 # lakselus som tåler mest avlusing, får flest avkom # den ene ytterkanten har en fordel
0 # trær som strekker seg høyest, får mest lys # den ene ytterkanten har en fordel
0 # planter med tykkest voks på bladene overlever stadig tørrere somre # den ene ytterkanten har en fordel
0 # de raskeste harene slipper oftest unna # den ene ytterkanten har en fordel
1 # fugler med middels mange egg får flest unger på vingene # få egg gir få unger, og mange egg gir svake unger
1 # nyfødte med middels fødselsvekt klarer seg best # begge ytterkantene har ulemper
1 # galler med middels størrelse blir sjeldnest spist # små og store galler blir angrepet av ulike fiender
2 # små hanner sniker seg til paring, store vinner kamper, middels taper # begge ytterkantene har en fordel
2 # finker med lite eller stort nebb får mat, middels sulter # frøene er enten små eller store
2 # helt lyse og helt mørke skjell skjuler seg best mellom hvite og svarte steiner # mellomfargen synes overalt` }],
  X: [
    ["123", 2.5, (r, n) => { const t = r.av(Object.keys(SELTYPE)), e = r.av(EGENSK), k = r.sjanse(.4); return { type: "valg", sp: k ? `Kurvene viser ${e} før (blå) og etter mange generasjoner (oransje). Hvem har fått **flest** avkom?` : `Kurvene viser ${e} før (blå) og etter mange generasjoner (oransje). Hva slags seleksjon er det?`, fig: selgraf(t, e), valg: k ? ["De med høye verdier", "De med middels verdier", "De med lave eller høye verdier", "Alle like mange"] : ["Rettet", "Stabiliserende", "Splittende", "Ingen seleksjon"], svar: k ? { rettet: "De med høye verdier", stabiliserende: "De med middels verdier", splittende: "De med lave eller høye verdier" }[t] : stor(t), hint: "Se om toppen har flyttet seg, blitt smalere eller delt seg i to.", losning: { rettet: "Hele fordelingen har flyttet seg mot høyre. De med høye verdier har fått flest avkom: rettet seleksjon.", stabiliserende: "Fordelingen er smalere, men toppen står på samme sted. De i midten har fått flest avkom: stabiliserende seleksjon.", splittende: "Fordelingen har fått to topper. De i begge ytterkantene har fått flest avkom: splittende seleksjon." }[t] }; }],
    ["12", 1.6, r => { const [sp, maal, rik, st] = r.av([["Minst 20 av de 24 billene skal være **lyse** til slutt.", { lyse: [20, 24] }, { bark: "lys", fugler: 4 }, { bark: "mork", fugler: 3 }], ["Minst 20 av de 24 billene skal være **mørke** til slutt.", { morke: [20, 24] }, { bark: "mork", fugler: 4 }, { bark: "lys", fugler: 2 }], ["Det skal være **like mange** lyse og mørke biller til slutt.", { lyse: [12, 12] }, { bark: "mork", fugler: 0 }, { bark: "mork", fugler: 4 }]]); return { type: "sim", sp: `Still inn modellen. ${sp}`, sim: "utvalg", start: st, maal, riktige: rik, hint: "Billene som er lette å se, blir tatt. Uten fugler er det ingen seleksjon.", losning: "Fuglene tar flest av dem som skiller seg ut fra barken. Uten fugler har ingen av fargene en fordel, og andelen holder seg lik." }; }],
    ["34", 3, r => { const par = r.av([["lyse", "mørke", "bjørkemålere på mørk bark"], ["brune", "hvite", "harer på snø"], ["store", "små", "øyenstikkerlarver i en dam med fisk"], ["ensfargede", "stripete", "snegler i høyt gress"], ["treige", "raske", "mus på et jorde"]]), b = r.av([40, 50, 60, 80, 100]), wb = r.av([.5, .6, .8]), a = r.av([40, 50, 60, 80, 100, 120]), wa = r.av([.1, .2, .3, .4].filter(x => x < wb)), ov = [a * wa, b * wb].map(x => Math.round(x)), rel = avr(ov[0] / a / (ov[1] / b), 2); return { type: "tall", sp: `Forskere merket ${par[2]}. Regn med at overlevelse er det eneste som betyr noe. Hva er den **relative fitnessen** til de ${par[0]}? Svar med to desimaler.`, fig: F.tabell([["", "Merket", "Overlevde"], [par[0], "" + a, "" + ov[0]], [par[1], "" + b, "" + ov[1]]]), svar: rel, tol: .006, hint: "Finn andelen som overlevde i hver gruppe. Del så på den beste.", losning: `${stor(par[0])}: $\\frac{${ov[0]}}{${a}} = ${tall(ov[0] / a)}$. ${stor(par[1])}: $\\frac{${ov[1]}}{${b}} = ${tall(ov[1] / b)}$. Relativ fitness: $\\frac{${tall(ov[0] / a)}}{${tall(ov[1] / b)}} = ${tall(rel)}$` }; }],
    ["345", 1.6, r => { const e = r.hel(7, 9), a = r.hel(2, 9), m = r.hel(5, 6), k = r.hel(3, 6), n0 = a * 10 ** (e - m), nn = r.sjanse(.5); return nn ? { type: "tall", sp: `En infeksjon består av $${a} \\cdot 10^{${e}}$ bakterier. 1 av $10^{${m}}$ har tilfeldigvis en mutasjon som gjør dem resistente. Medisinen dreper alle de andre. Hvor mange bakterier er igjen?`, svar: n0, hint: "Del antallet på 10 opphøyd i eksponenten.", losning: `$\\frac{${a} \\cdot 10^{${e}}}{10^{${m}}} = ${a} \\cdot 10^{${e - m}} = ${tall(n0)}$. De har ingen konkurrenter lenger.` } : { type: "tall", sp: `${n0} resistente bakterier er igjen etter en kur. De deler seg hvert 30. minutt. Hvor mange er det etter ${k / 2 === Math.floor(k / 2) ? k / 2 : tall(k / 2)} timer?`, svar: n0 * 2 ** k, hint: "Finn antall delinger. Hver deling dobler antallet.", losning: `Det blir ${k} delinger: $${n0} \\cdot 2^{${k}} = ${tall(n0 * 2 ** k)}$` }; }],
    ["5", 2.5, r => { const n = r.hel(2, 9), q = 1 / n, d = 1 / (n + 1); return { type: "tall", sp: `Alle individer med genotypen aa dør før de får avkom. Da blir andelen av allelet a i neste generasjon $q_1 = \\frac{q}{1 + q}$. Nå er $q = ${tall(avr(q, 3))}$. Hva er $q_1$? Svar med to desimaler.`, svar: avr(d, 2), tol: .006, hint: "Sett inn q både over og under brøkstreken.", losning: `$\\frac{${tall(avr(q, 3))}}{1 + ${tall(avr(q, 3))}} = ${tall(avr(d, 2))}$. Selv når aa er dødelig, forsvinner ikke allelet, for det er skjult hos bærerne.` }; }]
  ],
  rask: `
Midten er best # stabiliserende # rettet|splittende|seksuell
Den ene kanten er best # rettet # stabiliserende|splittende|seksuell
Begge kanter er best # splittende # stabiliserende|rettet|kunstig
Gir flere partnere # seksuell # splittende|kunstig|rettet
Mennesker velger # kunstig utvalg # genetisk drift|kobling|genflyt
Lager nye alleler # mutasjon # utvalg|genflyt|innavl
Måles i antall avkom # fitness # styrke|alder|fart
Hva utvikler seg? # bestanden # individet|cellen|maten
Beste genotype: fitness # 1 # 0|10|100
`
});

const TREARTER = [["torsk", "hyse", "laks"], ["bjørk", "or", "furu"], ["gaupe", "katt", "ulv"], ["kråke", "ravn", "and"], ["blåbær", "tyttebær", "rose"], ["hare", "kanin", "rev"], ["sel", "bjørn", "ku"], ["humle", "honningbie", "sommerfugl"], ["løvemunn", "revebjelle", "gress"], ["frosk", "padde", "salamander"]];
bio({
  id: "artsdanning", navn: "Artsdanning", ikon: "🦎", om: "Hvordan én art blir til to, og hva som holder arter fra hverandre.", tema: "om artsdanning",
  forklar: () => [
    { t: "Victoriasjøen i Afrika har hatt flere hundre arter av fargerike ciklider. Sjøen var trolig tørr for rundt 15 000 år siden. Så hvordan kan det bli hundrevis av arter på så kort tid? Først må vi vite hva en art *er*." },
    { t: "Det **biologiske artsbegrepet**: En art er en gruppe som kan få **fruktbare avkom** med hverandre i naturen. Hest og esel får muldyr, men muldyret er sterilt. Altså er de to arter. Begrepet har svakheter: Det passer ikke til bakterier og fossiler, og noen ganske nære arter får likevel fruktbare avkom." },
    { t: "**Allopatrisk artsdanning** er den vanligste veien. Trykk på delene. **1.** En bestand deles av noe, som hav, en isbre eller et fjell. **2.** Genflyten stopper. **3.** Mutasjoner, ulik seleksjon og drift gjør gruppene ulike. **4.** Møtes de igjen og ikke kan få fruktbare avkom, er de to arter.", f: F.bilde("artsdanning", { utforsk: true }) },
    { t: "**Sympatrisk artsdanning** skjer *uten* at noen flytter. Da må noe annet stoppe genflyten, som ulik føde, ulik tid for paring eller ulik smak på partner. Hos planter kan det skje på én generasjon med **polyploidi**, at kromosomtallet dobles." },
    { t: "**Eksempel:** Raps er en krysning mellom kål (18 kromosomer) og rybs (20). Kjønnscellene har 9 og 10, så hybriden får 19. Kromosomene mangler makker, og hybriden er steril. Men *dobles* tallet til 38, har alle en makker igjen. En ny, fruktbar art er til. Også brødhvete ble til slik.", f: F.steg([["9 + 10 = 19 \\text{ (steril)}"], ["2 \\cdot 19 = 38 \\text{ (fruktbar)}"]]) },
    { t: "**Det som holder arter atskilt**, kalles isolasjonsmekanismer:\n**Før befruktning:** ulik tid, ulikt sted, ulik sang eller dans, deler som ikke passer, eller kjønnsceller som ikke gjenkjenner hverandre.\n**Etter befruktning:** Fosteret dør, eller avkommet blir svakt eller sterilt." },
    { t: "Når én art kommer til et sted med mange ledige levesett, kan den dele seg i mange på kort tid. Det heter **adaptiv radiasjon**. Darwinfinkene på Galápagos er et eksempel. Trykk på nebbene og se hva de brukes til.", f: F.bilde("finker", { utforsk: true }) },
    { t: "**Hvor lenge siden skilte de lag?** Mutasjoner hoper seg opp i et noenlunde jevnt tempo. Teller vi forskjeller i DNA, får vi en **molekylær klokke**. Den må stilles etter fossiler med kjent alder. Færre forskjeller betyr nærmere slektskap." },
    { t: "**Husk:** Uten genflyt kan bestander bli arter. **Vanlige feil:** at arter er skilt av en skarp grense (overgangen er gradvis), og at en ny art er *bedre* enn den gamle. Hybrider er heller ikke alltid sterile: Italiaspurven ble til da gråspurv og middelhavsspurv krysset seg." }
  ],
  fig: { dna: () => F.tabell([["", "A", "B", "C"], ["A", "0", "4", "11"], ["B", "4", "0", "12"], ["C", "11", "12", "0"]]) },
  D: [{ g: "12", b: "artsdanning", k: { en: "Alle kan pare seg med alle, så det er genflyt", skille: "Den geografiske barrieren som stopper genflyten", ulike: "Seleksjon og drift virker forskjellig i de to gruppene", to: "De møtes igjen, men får ikke fruktbare avkom" } }, { g: "345", b: "finker", k: { fro: "Tilpasset store, harde frø", kaktus: "Tilpasset kaktusblomster og frukt", insekt: "Tilpasset små insekter på blader", pinne: "Bruker redskap for å få tak i larver", felles: "Én art som ble til mange ved adaptiv radiasjon" } }],
  Q: `
1 # Hva kjennetegner en **art** etter det biologiske artsbegrepet? # Individene kan få fruktbare avkom med hverandre # Individene er helt like ~ Det er stor variasjon innenfor en art, se bare på hunder.|Individene bor på samme sted|Individene spiser det samme # Det avgjørende er om de kan føre arvestoffet videre sammen. # Hva må avkommet kunne?
1 # Hva heter artsdanning der bestanden er delt av en **geografisk** barriere? # Allopatrisk # Sympatrisk ~ Da er de på samme sted.|Polyploid|Kunstig # «Allo» betyr annen, og «patria» er hjemland: ulike hjemsteder. # Allo betyr annen.
12 # Hvorfor er hest og esel to arter? # Avkommet deres er vanligvis sterilt # De ser ulike ut ~ Utseende er ikke nok.|De bor i ulike land|De har ulik størrelse # Hesten har 64 kromosomer og eselet 62. Muldyret får 63, og de klarer ikke å gå sammen i par i meiosen. # Kan muldyret få føll?
2 # Hva er **genflyt**? # At alleler flyttes mellom bestander # At gener blir slått av og på|At kromosomer dobles|At gener forsvinner ved en tilfeldighet ~ Det er genetisk drift. # Når noen vandrer eller pollen blåser over, blandes arvestoffet, og bestandene holder seg like. # Hva stopper når bestander skilles?
2 # Hva er **polyploidi**? # At cellene har mer enn to kromosomsett # At cellene mangler et kromosom|At to arter lever sammen|At en art har mange farger # Det er vanlig hos planter og kan gi en ny art på én generasjon. # Poly betyr mange.
2 # Hva er **adaptiv radiasjon**? # At én art gir opphav til mange på kort tid # At arter dør ut av stråling|At to arter blir likere hverandre|At dyr sprer varme # Det skjer gjerne når mange levesett er ledige, som på en ny øygruppe eller etter en masseutryddelse. # Greinene «stråler» ut fra ett punkt.
23 # To froskearter lever i samme dam. Den ene parer seg i mars, den andre i juni. Hva slags isolasjon er det? # Ulik tid, før befruktning # Sterilt avkom, etter befruktning|Geografisk barriere|Polyploidi # De møtes aldri når begge er klare. # Skjer det før eller etter at egget er befruktet?
3 # Hvorfor er hybriden mellom kål og rybs steril helt til kromosomtallet dobles? # Kromosomene har ingen makker å gå sammen med i meiosen # Hybriden har for få gener|Kål og rybs har ulik genetisk kode|Hybriden får ikke blomster # 9 fra kål og 10 fra rybs passer ikke sammen to og to. Etter dobling har alle en lik partner. # Hva må kromosomene gjøre i meiosen?
3 # Hvorfor går artsdanning ofte fortere i små, isolerte bestander? # Genetisk drift er sterkere, og ingen genflyt jevner ut # Dyrene får flere mutasjoner av å være få|Små bestander har flere kromosomer|De bestemmer seg raskere # Tilfeldigheter slår mer ut, og forholdene er ofte annerledes enn der de kom fra. # Hva betyr mest når det er få individer?
3 # En vei deler en skog i to. Hva avgjør om billene på hver side kan bli to arter? # Om genflyten stopper lenge nok # Om veien er lang|Om billene liker veien|Om det er like mange på hver side # Går det biller over nå og da, blandes allelene. Uten kontakt over svært mange generasjoner kan de bli så ulike at de ikke kan få avkom. # Hva holder to bestander like?
34 # Tabellen viser antall forskjeller i et gen hos tre arter. Hva er den beste tolkningen? # A og B er nærmest i slekt # A og C er nærmest i slekt|B og C er nærmest i slekt|Alle er like nært i slekt # Færrest forskjeller betyr kortest tid siden siste felles stamfar. A og B har bare 4. # Hvilke to har færrest forskjeller? # dna
34 # Hvorfor passer ikke det biologiske artsbegrepet for bakterier? # De formerer seg uten å pare seg # De har ikke DNA|De er for små til å telles|De dør for fort # Bakterier deler seg. Forskerne bruker likhet i DNA i stedet. # Hvordan får bakterier avkom?
4 # To fuglebestander har vært skilt i 500 000 år. Når de møtes, parer de seg, og ungene er fruktbare, men får sjelden partner fordi sangen er en blanding. Hva venter du? # Seleksjon for å velge partner fra egen gruppe # At de blir helt like på én generasjon|At hybridene tar over|At begge dør ut # De som velger feil, får færre barnebarn. Da blir forskjellene i sang ofte tydeligere der artene møtes. # Hvem får flest barnebarn?
4 # Pattedyr og fugler ble svært mange arter etter at de fleste dinosaurene døde ut for 66 millioner år siden. Hva kalles det, og hvorfor skjedde det? # Adaptiv radiasjon, fordi mange levesett ble ledige # Genetisk drift, fordi det var få dyr|Polyploidi, fordi kromosomene doblet seg|Konvergent evolusjon, fordi de ble like # Uten de store dinosaurene kunne pattedyr og fugler ta over mange roller. # Hva gjorde det mulig å leve på nye måter?
45 # I et område formerer ospa seg bare med rotskudd, ikke med frø. Hvordan kan det påvirke utviklingen der? # Det blir mindre genetisk variasjon å velge blant # Det blir raskere artsdanning|Mutasjoner slutter å oppstå|Ospa får flere kromosomer # Rotskudd er genetisk like. Uten ny blanding av alleler har utvalget mindre å arbeide med. # Hva mangler når avkommet er kloner?
5 # Den molekylære klokka tikker med ulik fart i ulike gener. Hvilket gen passer best for å sammenligne arter som skilte lag for **svært lenge siden**? # Et som endrer seg sakte # Et som endrer seg raskt ~ Da har mange steder endret seg flere ganger, og sporene er visket ut.|Et uten noen funksjon|Et som bare finnes hos den ene # Livsviktige gener endrer seg sakte og kan sammenlignes over milliarder av år. Raske gener passer for nære slektninger. # Hva skjer når samme base muterer flere ganger?
5 # Forskere finner to grupper giraffer som ser like ut, men som har svært ulikt DNA og aldri parer seg i naturen. Hva viser det? # Utseende er ikke alltid nok til å skille arter # At DNA-metoden er feil|At alle giraffer er én art|At gruppene er kloner # Arter kan være vanskelige å skille på utseendet. Slike kalles kryptiske arter. Hvor grensen settes, er forskere ofte uenige om. # Hva forteller DNA-et som øynene ikke ser?
5 # Hvorfor er det vanskelig å si akkurat **når** to bestander ble to arter? # Forskjellene vokser fram gradvis # Forskere har ikke lov til å bestemme det|Det skjer alltid i løpet av én natt|Arter finnes ikke # Det er som å spørre når på dagen det blir kveld. Et unntak er polyploidi, der det kan skje på én generasjon. # Er det et punkt eller en overgang?
`,
  P: `
12 # Uten genflyt kan to bestander bli stadig mer ulike. # Genflyt gjør to bestander stadig mer ulike.
12 # Individer av samme art kan se svært ulike ut. # Individer av samme art er alltid like.
23 # Ulik paringstid hindrer blanding før befruktning. # Ulik paringstid er en mekanisme etter befruktning.
23 # Polyploidi kan gi en ny planteart på én generasjon. # Artsdanning tar alltid millioner av år.
34 # Noen hybrider er fruktbare og kan bli til egne arter. # Alle hybrider er sterile.
34 # Nålevende arter er slektninger, ikke forfedre til hverandre. # Mennesket stammer fra sjimpansen.
45 # Den molekylære klokka må stilles etter noe med kjent alder. # Den molekylære klokka går nøyaktig like fort i alle gener.
`,
  B: `
1 # allopatrisk artsdanning # artsdanning der bestanden er delt geografisk # allopatrisk
2 # sympatrisk artsdanning # artsdanning på samme sted, uten geografisk skille # sympatrisk
2 # hybrid # avkom av to ulike arter # hybriden
2 # polyploidi # at cellene har mer enn to kromosomsett # polyploid
3 # adaptiv radiasjon # at én art gir opphav til mange på kort tid
3 # isolasjonsmekanisme # noe som hindrer to arter i å få fruktbare avkom sammen # isolasjonsmekanismer
4 # molekylær klokke # antall forskjeller i DNA brukt til å anslå tiden # den molekylære klokka
4 # koevolusjon # at to arter påvirker utviklingen til hverandre # koevolusjonen
`,
  R: `
123 # Hvordan kan én art bli til to ved allopatrisk artsdanning? # En art lever samlet i ett område|En barriere deler bestanden|Genflyten stopper|Seleksjon og drift gjør gruppene ulike|Gruppene møtes, men får ikke fruktbare avkom # Først må genflyten stoppe, så kan forskjellene vokse. # Hva må skje før gruppene kan bli ulike?
`,
  S: [{ g: "2345", sp: "Virker isolasjonen før eller etter befruktning?", k: ["Før befruktning", "Etter befruktning"], hint: "Ble det noen gang et befruktet egg?", t: `
0 # to orkideer blir besøkt av ulike insekter # pollenet kommer aldri fram
0 # hunnen svarer bare på sangen til sin egen art # de parer seg ikke
0 # den ene blomstrer i mai, den andre i august # de er aldri klare samtidig
0 # sædcellen kjenner ikke igjen egget i sjøvannet # egget blir ikke befruktet
0 # den ene lever i trekronene, den andre på bakken # de møtes ikke
0 # paringsorganene passer ikke sammen # det blir ingen paring
1 # muldyret kan ikke få føll # avkommet lever, men er sterilt
1 # fosteret slutter å vokse etter få dager # egget var befruktet
1 # hybridplantene visner før de blomstrer # avkommet er for svakt
1 # barnebarna av krysningen blir svake # problemet kommer i neste generasjon` }],
  X: [
    ["234", 3, r => { const [a, b, c] = r.av(TREARTER), l = r.bland([a, b, c]), d1 = r.hel(3, 9), d2 = r.hel(d1 + 6, 34), d3 = d2 + r.hel(-2, 2), D = (x, y) => x === y ? 0 : [x, y].includes(c) ? ([x, y].includes(a) ? d2 : d3) : d1; return { type: "valg", sp: "Tabellen viser antall forskjeller i det samme DNA-stykket hos tre arter. Hvilke to har den **nyeste** felles stamfaren?", fig: F.tabell([["", ...l], ...l.map(x => [x, ...l.map(y => "" + D(x, y))])]), svar: `${stor(l.filter(x => x !== c)[0])} og ${l.filter(x => x !== c)[1]}`, feil: l.filter(x => x !== c).map(x => { const [p, q] = l.filter(y => y === x || y === c); return `${stor(p)} og ${q}`; }).concat(["Alle er like nært i slekt"]), hint: "Færrest forskjeller betyr kortest tid siden de skilte lag.", losning: `${stor(a)} og ${b} har bare ${d1} forskjeller. ${stor(c)} skiller seg fra dem med ${d2} og ${d3}. (Tallene er tenkt.)` }; }],
    ["345", 2.5, (r, n) => { const f = r.av([.5, 1, 2, 4]), t = r.hel(2, 15), ny = f * t; return n < 4 || r.sjanse(.5) ? { type: "tall", sp: `I et gen hoper det seg opp ${tall(f)} % forskjell mellom to arter per million år. To arter er ${tall(ny)} % ulike i dette genet. For hvor mange **millioner år** siden skilte de lag?`, svar: t, hint: "Hvor mange ganger går tempoet per million år opp i forskjellen?", losning: `$\\frac{${tall(ny)}}{${tall(f)}} = ${t}$ millioner år. Det forutsetter at klokka tikker jevnt.` } : { type: "tall", sp: `Fossiler viser at to arter skilte lag for ${t} millioner år siden. De er ${tall(ny)} % ulike i et gen. To andre arter er ${tall(ny * 2)} % ulike i det samme genet. For hvor mange millioner år siden skilte **de** lag?`, svar: 2 * t, hint: "Bruk de første til å stille klokka.", losning: `Klokka: $\\frac{${tall(ny)}}{${t}} = ${tall(f)}$ % per million år. De andre: $\\frac{${tall(2 * ny)}}{${tall(f)}} = ${2 * t}$ millioner år.` }; }],
    ["2345", 2.5, (r, n) => { const a = r.hel(5, 15) * 2, b = r.hel(5, 15) * 2 + (0), bb = b === a ? b + 2 : b, k = n < 4 ? r.hel(0, 1) : r.hel(1, 2), h = a / 2 + bb / 2; const [sp, sv, lo] = [["Hvor mange kromosomer får hybriden deres?", h, `Kjønnscellene har halvparten: ${a / 2} og ${bb / 2}. $${a / 2} + ${bb / 2} = ${h}$`], ["Kromosomtallet i hybriden blir så **doblet**, og det blir en ny, fruktbar art. Hvor mange kromosomer har den?", 2 * h, `Hybriden får $${a / 2} + ${bb / 2} = ${h}$ kromosomer. Doblet blir det $2 \\cdot ${h} = ${2 * h}$.`], ["Hybriden får doblet kromosomtallet og blir en ny art. Hvor mange kromosomer er det i **pollenet** til den nye arten?", h, `Hybriden får ${h}, og doblet blir det ${2 * h}. Pollen er kjønnsceller med halvparten: ${h}.`]][k]; return { type: "tall", sp: `Planteart A har ${a} kromosomer i kroppscellene, og art B har ${bb}. De krysses. ${sp}`, svar: sv, hint: "Kjønnsceller har halvparten av kromosomene.", losning: lo }; }]
  ],
  rask: `
Delt av en barriere # allopatrisk # sympatrisk|polyploid|kunstig
På samme sted # sympatrisk # allopatrisk|geografisk|kunstig
Avkom av to arter # hybrid # klon|mutant|bærer
Flere enn to kromosomsett # polyploidi # trisomi|haploidi|meiose
Holder bestander like # genflyt # drift|mutasjon|barriere
Hest × esel # muldyr # sebra|ponni|føll
Mange arter på kort tid # radiasjon # drift|kobling|innavl
DNA som måler tid # molekylær klokke # genkart|PCR|kodontabell
Hybriden av 2n = 18 og 20 # 19 # 38|9|20
`
});

/* ---------- 8. Økologi ---------- */
const PLANTERF = ["prestekrager", "blåklokker", "engsoleier", "hvitveis", "løvetenner", "tiriltunger", "blåbærplanter"], DYRF = ["snegler", "skrukketroll", "edderkopper", "meitemark"];
const artsareal = (m, k) => graf({ x: [0, 20], y: [0, 30], steg: 5, stegY: 5, xnavn: "ruter", ynavn: "arter", f: [{ f: x => m * x / (k + x), farge: "gronn" }], alt: "Antall arter mot antall ruter. Kurven flater ut" });
bio({
  id: "feltarbeid", navn: "Feltarbeid", ikon: "🥾", om: "Ruter, transekter og feller: Slik undersøker du naturen ute.", tema: "om feltarbeid",
  forklar: () => [
    { t: "Hvor mange blåklokker er det på en eng? Du kan ikke telle alle. Men du kan telle i noen små ruter og regne deg fram. Det er som når kokken smaker på *én skje* suppe: Er suppen godt rørt, forteller skjeen om hele gryta. Er den ikke det, blir du lurt." },
    { t: "Her er utstyret. Trykk på delene for å se hva det brukes til. Skriv alltid ned sted, dato, klokkeslett, vær og metode, så andre kan gjøre det samme som deg.", f: F.bilde("feltarbeid", { utforsk: true }) },
    { t: "**Prøveruter** passer for planter og dyr som står i ro. Velger du selv «fine» steder, blir resultatet **skjevt**. Derfor trekker du plassene tilfeldig, for eksempel med tilfeldige tall langs to målebånd. Tell i alle rutene, og finn gjennomsnittet." },
    { t: "**Fra rute til eng:** Farid teller 6, 2, 4, 0 og 8 blåklokker i fem ruter på 1 m². Snittet er 4 per m². Enga er 300 m². Da er det *omtrent* 1200 blåklokker. Tallene varierer mye, så med flere ruter blir anslaget sikrere.", f: F.steg([["\\frac{6 + 2 + 4 + 0 + 8}{5} = 4"], ["4 \\cdot 300 = 1200"]]) },
    { t: "**Transekt:** Vil du se hvordan livet *endrer seg*, legger du en linje, for eksempel fra en isbre og utover, som her, eller fra vannkanten og opp på land. Så undersøker du ruter med jevn avstand. Mål de **abiotiske faktorene** i hver rute: lys, temperatur, fuktighet, pH og salt. Da kan du knytte artene til forholdene.", f: F.bilde("suksesjon", { navn: ["pioner", "gress", "lov", "gammel"] }) },
    { t: "**Hvor mange ruter er nok?** Tegn antall *arter* mot antall ruter. Først øker det fort. Når kurven flater ut, finner du nesten ingen nye arter, og du har nok.", f: artsareal(24, 2.6) },
    { t: "**Arter som beveger seg**, trenger andre metoder: fallfeller for biller, håv i vann, viltkamera, lytting etter fuglesang, fangst og gjenfangst, og **eDNA**, der man leter etter DNA som dyrene har lagt igjen i vannet. Hver metode finner noen arter lettere enn andre." },
    { t: "**Vis respekt for naturen:** Ta bilder i stedet for å plukke. Fredede arter skal stå. Legg steiner tilbake, slipp dyr ut der du fant dem, og hold avstand til reir. Gå sammen, kle deg etter været, og se etter flått etterpå." },
    { t: "**Husk:** Tilfeldige ruter for å anslå antall, transekt for å se en endring. **Vanlig feil:** å skrive at noe «er bevist» ut fra ett besøk. En art du ikke så, kan likevel være der." }
  ],
  fig: { kurve: () => artsareal(24, 2.6), trans: () => F.tabell([["Meter fra vannet", "0", "5", "10", "15"], ["Fuktighet i jorda", "92 %", "71 %", "48 %", "31 %"], ["Starr", "18", "9", "1", "0"], ["Blåbærlyng", "0", "0", "6", "14"]]) },
  D: [{ g: "1234", b: "feltarbeid", k: { haav: "Fanger smådyr i vann eller luft", rute: "Avgrenser et kjent areal, så du kan regne ut tetthet", lupe: "Trengs for å se kjennetegn som skiller like arter", bok: "Her står metode og funn, så andre kan etterprøve", balje: "Gir god oversikt over dyr fra vannprøven", term: "Måler en abiotisk faktor", kikkert: "Brukes når dyrene ikke skal forstyrres" } }],
  Q: `
1 # Hvorfor bruker vi prøveruter? # For å anslå hvor mange det er uten å telle alle # For å fange dyr som løper fort|For å beskytte plantene mot tråkk|For å velge ut de fineste plantene # Rutene er et utvalg. Fra dem regner vi oss fram til hele området. # Rakk du å telle alle blomstene på en eng?
1 # Hvilken av disse er en **abiotisk** faktor? # Lysmengden # Antall beitedyr ~ Dyr er levende, altså biotisk.|Sopp i jorda|Konkurranse fra andre planter # Abiotisk betyr ikke-levende: lys, temperatur, vann, pH, vind og jordtype. # A-biotisk = ikke-levende.
12 # Hvorfor skal rutene plasseres **tilfeldig**? # Så alle steder har samme sjanse for å bli med # Så arbeidet går fortere|Så alle rutene får like mange planter|Så du slipper å måle # Velger du selv, går du lett dit det er mest å se. Da blir anslaget for høyt. # Hva skjer hvis du velger de fineste stedene?
2 # Hva er et **transekt**? # En linje der du undersøker ruter langs en endring i miljøet # En rute på nøyaktig én kvadratmeter som legges ut tilfeldig|En felle for insekter|En tabell over arter # Et transekt passer når forholdene endrer seg, som fra strand til skog. # Tenk på en rett linje gjennom landskapet.
2 # Hva er **dekningsgrad**? # Hvor stor del av ruta en art dekker # Hvor mange arter som finnes i ruta|Hvor dypt røttene går|Hvor mange dyr som er i ruta # For moser, gress og lyng er det vanskelig å telle enkeltplanter. Da anslår vi prosent. # Hvordan «teller» du mose?
2 # Hva er fordelen med **eDNA** fra en vannprøve? # Man kan påvise arter uten å se eller fange dem # Man kan telle hvert eneste dyr|Man kan se hvor gamle dyrene er|Man får dyrene til å komme fram # Dyr legger igjen celler i vannet. DNA-et viser hvilke arter som er der, men sier lite sikkert om antall. # Hva etterlater alle dyr seg?
23 # Når har du undersøkt nok ruter? # Når nye ruter nesten ikke gir nye arter # Når du har funnet en sjelden art|Når alle rutene er helt like|Når du har brukt en time # Når kurven flater ut, har du funnet de fleste artene. # Se på formen til kurven. # kurve
3 # Hva er den beste tolkningen av tabellen? # Starr vokser der det er fuktig, og blåbærlyng der det er tørrere # Starr gjør jorda våt, og derfor trives ikke blåbærlyng der|Blåbærlyng dreper starr|Avstand til vann betyr ingenting for de to artene # Starr avtar og blåbærlyng øker når jorda blir tørrere. Det er en sammenheng. Årsaken må undersøkes nærmere. # Hva følger fuktigheten? # trans
3 # To elever teller i de samme rutene og får ulike tall. Hva bør de gjøre? # Bli enige om regler for hva som telles, og telle på nytt # Velge det høyeste tallet|Bruke tallet som passer best med hypotesen|Slette de rutene # Skal en plante på kanten telle med? Klare regler gir bedre **reliabilitet**, altså målinger man kan stole på. # Hva kan de ha gjort ulikt?
3 # Du setter fallfeller for å sammenligne biller i skog og på jorde. Hvorfor må fellene være like og stå ute like lenge? # Så forskjellen skyldes stedet og ikke metoden # Så billene ikke blir redde|Så det blir flest mulig biller å telle begge steder|Fordi loven krever det # Bare den ene faktoren skal være ulik. Alt annet må være likt. # Hva er det du vil sammenligne?
34 # Hva er en svakhet med fallfeller som mål på hvor mange biller det **er**? # De fanger også mest av arter som løper mye # De fanger ingenting om natta, når billene sover|De endrer genene til billene|De virker bare i skog # Fangsten avhenger av både antall og aktivitet. Stillesittende arter blir undervurdert. # Hvem havner lettest i en felle?
4 # Rutene viser 0, 0, 25, 0, 0, 24, 1, 0 planter. Hva forteller det om artens plassering? # Den vokser i klynger # Den vokser jevnt fordelt|Den finnes ikke der|Hver rute er talt feil # Mange tomme ruter og noen få fulle er typisk for klynger, for eksempel av planter som sprer seg med utløpere. Da trengs mange ruter for et godt anslag. # Er tallene like, eller svinger de voldsomt?
4 # Et område blir undersøkt en kald dag i april og en varm dag i juli. Det er flere arter i juli. Hva kan du **ikke** slutte? # At det har kommet flere arter til området siden april # At flere arter var synlige i juli|At tidspunktet kan påvirke resultatet|At metoden bør gjentas på samme tid neste år # Mange planter og insekter er der i april også, som frø, løker og egg. For å se en utvikling må du sammenligne samme tid i ulike år. # Var artene borte, eller bare vanskelige å se?
45 # Du skal finne ut om tråkk på en sti påvirker plantelivet. Hva er det beste opplegget? # Mange ruter på og ved siden av stien, i samme type terreng # Én rute midt på stien|Ruter på stien i skogen og ved siden av i fjellet|Å spørre folk hva de tror # Rutene må være like i alt annet enn tråkk, og det må være flere av hver. # Hva skal være ulikt, og hva skal være likt?
5 # Fem ruter ga 3, 4, 5, 4 og 44 snegler. Hva er lurest? # Undersøke hva som er spesielt med den siste, og oppgi alle tallene # Slette 44, for et tall som er så høyt, må være en feil i tellingen|Bare bruke 44|Bytte 44 med 4 # Uteliggere kan være tellefeil, men også et ekte funn, for eksempel en stein der sneglene samler seg. Median (4) kan oppgis sammen med snittet (12). # Vet du at tallet er feil?
5 # En gruppe finner ingen salamandere i en dam og skriver: «Det finnes ikke salamander i dammen.» Hva er en bedre konklusjon? # «Vi fant ingen salamandere med vår metode denne dagen» # «Dammen er for kald for salamander»|«Salamander er utryddet i kommunen»|«Metoden vår virker ikke» # At noe ikke blir funnet, er ikke bevis for at det ikke er der. De kan prøve om natta, på en annen årstid eller med eDNA. # Hva vet de sikkert?
`,
  P: `
12 # Tilfeldige ruter gir et mindre skjevt anslag. # Det er best å velge ruter der det er mange planter.
12 # Temperatur og pH er abiotiske faktorer. # Alle faktorer i naturen er biotiske.
23 # Flere ruter gir et sikrere anslag. # Antall ruter har ingen betydning.
23 # Et transekt passer for å se en gradvis endring. # Et transekt brukes for å telle alle dyrene i et land.
34 # Metoden påvirker hvilke arter vi finner. # Alle metoder finner de samme artene.
34 # At to ting endrer seg sammen, beviser ikke at den ene er årsaken. # Når to ting endrer seg sammen, er den ene alltid årsaken.
45 # En art kan være til stede uten å bli funnet. # En art som ikke blir funnet, er ikke der.
`,
  B: `
1 # prøverute # avgrenset areal der alt blir talt # prøveruten|prøveruta
1 # abiotisk faktor # noe ikke-levende i miljøet som påvirker livet
2 # transekt # linje der man undersøker ruter langs en endring # transektet
2 # dekningsgrad # hvor stor del av ruta en art dekker # dekningsgraden
3 # tetthet # antall individer per areal # tettheten|populasjonstetthet
3 # eDNA # DNA som organismer etterlater seg i miljøet # miljø-DNA
4 # uteligger # måling som skiller seg mye fra de andre # uteliggeren
`,
  R: `
234 # Du skal anslå antall prestekrager på en eng. Sett i rekkefølge. # Måle opp enga|Trekke tilfeldige plasser til rutene|Telle prestekragene i hver rute|Regne ut snittet per kvadratmeter|Gange med arealet av enga # Arealet må være kjent, både for å trekke plasser og for å regne ut svaret. # Hva trenger du for å kunne trekke plasser?
`,
  S: [{ g: "123", sp: "Biotisk eller abiotisk faktor?", k: ["Biotisk (levende)", "Abiotisk (ikke-levende)"], hint: "Kommer den fra noe levende?", t: `
0 # beitende sauer # dyr er levende
0 # konkurranse med gran # andre planter er levende
0 # sopp på røttene # sopp er levende
0 # rovdyr # dyr er levende
0 # parasitter # de lever på andre
0 # humler som bestøver # insekter er levende
1 # surhet i jorda # et kjemisk forhold
1 # antall soltimer # lys er ikke levende
1 # saltinnhold i vannet # et kjemisk forhold
1 # vind # et fysisk forhold
1 # lengden på vinteren # klima
1 # kornstørrelsen i sanden # et fysisk forhold` },
  { g: "345", sp: "Hvilken metode passer best?", k: ["Prøveruter", "Transekt", "Fangst og gjenfangst"], hint: "Står de i ro? Er du ute etter en endring? Beveger de seg?", t: `
0 # antall hvitveis i en park # plantene står i ro
0 # tettheten av maurtuer i en skog # tuene står i ro
0 # dekning av mose på et berg # mosen står i ro
0 # antall løvetenner på en plen # plantene står i ro
1 # hvordan artene skifter fra lavvann til høyvann # det er en endring langs en linje
1 # plantelivet fra dalbunnen og opp til toppen # det er en endring med høyden
1 # hvordan artene endrer seg fra veikanten og innover # det er en endring med avstanden
2 # antall ørret i et tjern # fisken svømmer rundt
2 # antall skogmus i et skogholt # musene flytter seg
2 # antall vannsalamandere i en dam # de kan merkes med bilde av mønsteret på magen` }],
  X: [
    ["234", 4, (r, n) => { const mk = r.av([1, 1, .25, .5, 4].slice(0, n < 3 ? 2 : 5)), k = r.av([4, 5]), hv = r.av(PLANTERF.concat(DYRF)); let v; const snitt = r.hel(2, 9); do { v = Array.from({ length: k - 1 }, () => r.hel(0, snitt * 2)); v.push(snitt * k - v.reduce((a, b) => a + b, 0)); } while (v[k - 1] < 0 || v[k - 1] > snitt * 2.5); v = r.bland(v); const A = r.av([100, 200, 300, 400, 500, 800]), sv = snitt / mk * A; return { type: "tall", sp: `Du teller ${hv} i ${k} tilfeldige ruter på ${tall(mk)} m²: ${v.join(", ").replace(/, (\d+)$/, " og $1")}. Området er ${A} m². Omtrent hvor mange ${hv} er det i hele området?`, svar: sv, hint: "Finn snittet per rute. Hvor mange slike ruter er det plass til?", hvis: mk !== 1 ? { [String(snitt * A)]: `Rutene er ${tall(mk)} m², ikke 1 m². Finn antallet per kvadratmeter først.` } : {}, losning: `Snitt: $\\frac{${v.reduce((a, b) => a + b, 0)}}{${k}} = ${snitt}$ per rute. ${mk !== 1 ? `Det er $${snitt} : ${tall(mk)} = ${tall(snitt / mk)}$ per m². ` : ""}$${tall(snitt / mk)} \\cdot ${A} = ${tall(sv)}$` }; }],
    ["12", 2.5, r => { const v = Array.from({ length: 4 }, () => r.hel(0, 12)), s = v.reduce((a, b) => a + b, 0), hv = r.av(PLANTERF); return { type: "tall", sp: `Du teller ${hv} i fire ruter på 1 m²: ${v[0]}, ${v[1]}, ${v[2]} og ${v[3]}. Hva er den gjennomsnittlige tettheten?`, svar: s / 4, enhet: "per m²", hint: "Legg sammen og del på antall ruter.", losning: `$\\frac{${v.join(" + ")}}{4} = \\frac{${s}}{4} = ${tall(s / 4)}$ per m²` }; }],
    ["45", 2.5, r => { const m = r.av([12, 16, 20, 24, 28]), k = r.av([1.2, 1.6, 2, 4, 6]), nok = m * 10 / (k + 10), a5 = Math.round(m * 5 / (k + 5)), a20 = Math.round(m * 20 / (k + 20)), stopp = r.sjanse(.5); const f = stopp ? x => m * (1 - Math.exp(-x / 2.4)) : x => m * x / 22; return { type: "valg", sp: "Grafen viser hvor mange arter dere har funnet etter 20 ruter. Hva bør dere gjøre?", fig: graf({ x: [0, 20], y: [0, 30], steg: 5, stegY: 5, xnavn: "ruter", ynavn: "arter", f: [{ f, farge: "gronn" }] }), svar: stopp ? "Stoppe, for flere ruter gir nesten ingen nye arter" : "Fortsette, for dere finner stadig nye arter", feil: [stopp ? "Fortsette, for dere finner stadig nye arter" : "Stoppe, for flere ruter gir nesten ingen nye arter", "Slette de første rutene", "Bytte ut artene som er vanligst"], hint: "Stiger kurven fortsatt på slutten?", losning: stopp ? `Kurven flater ut på rundt ${m} arter. Dere har trolig funnet de fleste.` : "Kurven stiger fortsatt. Det er trolig mange arter dere ikke har funnet ennå." }; }]
  ],
  rask: `
Lys, vann, pH er # abiotisk # biotisk|genetisk|levende
Rovdyr og sopp er # biotisk # abiotisk|kjemisk|fysisk
Antall per areal # tetthet # dekning|jevnhet|vekstrate
Linje gjennom naturen # transekt # prøverute|genkart|håv
DNA fra en vannprøve # eDNA # cDNA|mRNA|tRNA
Mose måles med # dekningsgrad # håv|kikkert|fallfelle
3 per m² på 200 m² # 600 # 60|203|67
Tallrike biller i skogbunnen # fallfelle # håv|kikkert|garn
Hvor velges rutene? # tilfeldig # der det er fint|langs stien|i skyggen
`
});

const DARTER = ["bjørk", "gran", "osp", "rogn", "furu", "selje", "or"], DFUGL = ["kjøttmeis", "bokfink", "blåmeis", "rødstrupe", "løvsanger", "gråtrost"], DBUNN = ["døgnfluelarver", "steinfluelarver", "vårfluelarver", "fjærmygglarver", "snegler", "muslinger"];
const simpson = l => { const N = l.reduce((a, b) => a + b, 0); return 1 - l.reduce((s, n) => s + (n / N) ** 2, 0); };
const smed = l => { const N = l.reduce((a, b) => a + b, 0); return `$1 - (${l.map(n => tall(avr(n / N, 3)) + "^2").join(" + ")}) = ${tall(avr(simpson(l), 2))}$`; };
bio({
  id: "diversitet", navn: "Biologisk mangfold og indekser", ikon: "🦋", om: "Artsrikdom, jevnhet og hvordan mangfold kan måles.", tema: "om biologisk mangfold",
  forklar: () => [
    { t: "To skoger har begge ti trær og fem treslag. I den ene er det to av hvert slag. I den andre er seks av dem gran, og resten er ett av hvert. Er mangfoldet like stort? De fleste vil si nei. Går du en tur i den andre, ser du nesten bare gran. Derfor er det ikke nok å telle arter.", f: F.tabell([["", "gran", "furu", "bjørk", "osp", "rogn"], ["Skog A", "2", "2", "2", "2", "2"], ["Skog B", "6", "1", "1", "1", "1"]]) },
    { t: "**Biologisk mangfold** finnes på tre nivåer:\n**Genetisk:** variasjon innenfor en art\n**Arter:** hvor mange ulike arter det er\n**Økosystemer:** ulike naturtyper, som myr, fjell og tareskog\nAlle tre må være med. En art med liten genetisk variasjon er sårbar, selv om det er mange individer." },
    { t: "Artsmangfold har to sider: **artsrikdom** (hvor mange arter) og **jevnhet** (hvor likt fordelt individene er). **Simpsons indeks** tar med begge:\n$D = 1 - (p_1^2 + p_2^2 + …)$\nder p er andelen av hver art. Tallet er sjansen for at to tilfeldige individer er av *ulike* arter. (Det finnes flere varianter av indeksen, så se alltid etter hvilken som er brukt.)" },
    { t: "**Regn med:** I skog A er hver andel 2 av 10 = 0,2. I skog B er de 0,6 og fire ganger 0,1. Nær 1 er høyt mangfold, 0 betyr bare én art.", f: F.steg([["\\text{A: } 1 - 5 \\cdot 0{,}2^2 = 0{,}80"], ["\\text{B: } 1 - (0{,}6^2 + 4 \\cdot 0{,}1^2) = 0{,}60"]]) },
    { t: "**Hvorfor betyr mangfold noe?** Mange arter gjør jobber for hverandre og for oss: De bestøver, renser vann, bygger jord og demper flom. Det kalles **økosystemtjenester**. Med flere arter kan én ta over når en annen svikter. Mange mener også at naturen har verdi i seg selv.", f: F.bilde("nedbrytere", { navn: ["sopp", "meitemark", "skrukketroll", "bakterier"] }) },
    { t: "Noen arter betyr mer enn antallet skulle tilsi. En **nøkkelart** holder systemet sammen. Beveren demmer opp og lager dammer for frosk, insekter og fugl. Der havoteren forsvant langs kysten av Stillehavet, tok kråkebollene over og beitet ned tareskogen." },
    { t: "**Hva truer mangfoldet?** I Norge er **endret arealbruk** viktigst: Hogst, veier og utbygging deler naturen i små biter. I tillegg kommer klimaendringer, fremmede arter, forurensning og overbeskatning. Trykk på delene, og se hva rødlistekategoriene betyr.", f: F.bilde("rodliste", { utforsk: true }) },
    { t: "**Husk:** Mange arter + jevn fordeling = høy indeks. **Vanlig feil:** å tro at høyest indeks alltid er «best» natur. En høyfjellsmyr har få arter, men de finnes kanskje ikke andre steder." }
  ],
  fig: {
    ab: () => F.tabell([["", "Eng 1", "Eng 2"], ["rødkløver", "25", "85"], ["prestekrage", "25", "5"], ["blåklokke", "25", "5"], ["engsoleie", "25", "5"]]),
    elv: () => F.tabell([["", "Over utslippet", "Under utslippet"], ["steinfluer", "22", "0"], ["døgnfluer", "31", "2"], ["vårfluer", "18", "1"], ["fjærmygg", "29", "97"]])
  },
  D: [{ g: "34", b: "rodliste", k: { for: "Leveområdet henger sammen, så dyrene kan flytte seg", etter: "Små øyer av skog med små, sårbare bestander", truet: "Samlenavn for VU, EN og CR", re: "Finnes ikke lenger vilt i Norge", nt: "Kan bli truet i nær framtid", livskraftig: "Bestanden er stor nok" } }, { g: "12345", b: "nedbrytere", u: { mycel: ["mold", "strolag"], meitemark: ["mold", "undergrunn"], skrukketroll: ["mold", "strolag"] }, k: { sopp: "Bryter ned ved og døde planter med enzymer utenfor kroppen", meitemark: "Drar løv ned i jorda og lufter den", bakterier: "Gjør det siste, så mineralene blir ledige for planter", mycel: "Nettverket av hyfer nede i jorda", skrukketroll: "Et krepsdyr på land som deler opp løvet" } }],
  Q: `
1 # Hva betyr **artsrikdom**? # Hvor mange arter det er # Hvor mange individer det er|Hvor sjeldne artene er|Hvor store dyrene er # Artsrikdom er bare antall arter, uten å se på hvor mange det er av hver. # Hva er det du teller?
1 # Hvilket tall fra Simpsons indeks (1 − summen av p²) viser **lavest** mangfold? # 0,05 # 0,50|0,75|0,95 # 0 betyr at alle er av samme art. Nær 1 betyr at det er mange, jevnt fordelte arter. # Hva blir indeksen når det bare er én art?
12 # Hva er de tre nivåene av biologisk mangfold? # Gener, arter og økosystemer # Planter, dyr og sopp ~ Det er riker.|Land, vann og luft|Individ, familie og flokk # Variasjonen finnes inne i artene, mellom artene og mellom naturtypene. # Fra det minste til det største.
2 # Hvilken eng har størst mangfold? # Eng 1, for fordelingen er jevnere # Eng 2, for den har mest rødkløver|De er like, for begge har fire arter ~ Jevnheten er svært ulik.|Eng 2, for der er det flest planter # Begge har fire arter og 100 planter. Eng 1 har 1 − 4 · 0,25² = 0,75, og eng 2 har 0,27. # Begge har fire arter. Hva er ulikt? # ab
2 # Hva er en **nøkkelart**? # En art som mange andre er avhengige av # Den vanligste arten i området|En art som er fredet|En art som nylig har kommet # Beveren er et eksempel: Dammene gir leveområder for mange andre. # Hva skjer med hvelvingen når nøkkelsteinen tas ut?
2 # Hva påvirker flest truede arter i Norge? # Endret arealbruk # Jakt|Vulkaner|Plast i havet # Leveområder blir borte eller delt opp ved hogst, utbygging og gjengroing. # Hva trenger alle arter for å leve?
23 # Hva er en **økosystemtjeneste**? # Nytte mennesker har av naturen # En jobb i naturforvaltningen|Et dyr som hjelper et annet|Mat vi gir til ville dyr # Pollinering, rent vann, karbonlagring og turglede er eksempler. # Hva gjør humlene for eplebonden?
3 # Hvorfor gir genetisk variasjon *innenfor* en art større sjanse til å overleve endringer? # Noen har trolig alleler som passer i det nye miljøet # Dyrene blir sterkere av å være ulike|Mutasjoner stopper opp|Alle får de samme genene til slutt # Er alle like, kan én sykdom ramme alle. # Hva hvis det kommer en ny sykdom?
3 # Tabellen viser bunndyr i en bekk. Hva er den mest sannsynlige forklaringen? # Utslippet har gitt dårlig vann som få arter tåler # Fjærmygg spiser steinfluer, så de blir borte|Bunndyr liker seg best der det er mye kloakk|Bekken er sunnere under utslippet # Antallet er likt (100 dyr hvert sted), men mangfoldet er mye lavere. Steinfluer trenger rent, oksygenrikt vann. Fjærmygg tåler mye. # Hvilke arter er borte, og hva trenger de? # elv
3 # Hvorfor har store øyer nær land ofte flere arter enn små øyer langt ute? # Flere arter kommer dit, og færre dør ut # Store øyer har høyere temperatur|Artene på små øyer er mer aggressive|Avstand til land betyr ingenting # Nærhet gir mer innvandring, og stor plass gir større bestander som varer lenger. Det samme gjelder skogholt i et jordbruksområde. # Hva bestemmer hvor mange som kommer, og hvor mange som forsvinner?
34 # Skog A har åtte arter og D = 0,45. Skog B har fem arter og D = 0,78. Hva forteller det? # B har jevnere fordeling, A har flere arter # A har høyest mangfold uansett hvordan du måler|Tallene må være feil|B har flest arter # Noen få arter dominerer i A. Derfor er det lurt å oppgi både artsrikdom og indeks. # Hvilke to ting måler indeksen?
4 # Et område med lav indeks har den eneste bestanden i Norge av en truet plante. Hvilket argument for vern bygger på **mangfold i hele landet**? # Forsvinner planten her, mister Norge en art # Området har høyest indeks|Planten er vanlig andre steder|Lav indeks betyr at området er ødelagt # Indeksen for ett sted sier ikke alt. Et fattig område kan bidra med noe som ikke finnes andre steder. # Hva skjer med listen over norske arter?
4 # En skog blir delt i fire like store biter av veier. Arealet er nesten det samme. Hvorfor går mangfoldet likevel ned? # Små, isolerte bestander dør lettere ut, og kantene blir annerledes # Trærne vokser saktere når de er i fire biter|Veiene spiser artene|Mangfoldet går alltid ned over tid # Genflyten stopper, tilfeldigheter slår hardere ut, og langs kantene er det mer vind, lys og støy. # Hva skjer med genflyten?
45 # Mange kaller eng som slås hvert år, for artsrik. Hva skjer ofte når slåtten **stopper**? # Høye planter og busker skygger ut de lave, så det blir færre arter # Alle artene blir flere, fordi ingen planter blir skåret av lenger|Enga blir til myr|Ingenting endrer seg # Mange engplanter trenger lys og lite gjødsel. Slåttemark er en truet naturtype i Norge, og den trenger skjøtsel. # Hvem vinner kampen om lyset når ingen slår?
5 # To forskere undersøker den samme enga. Den ene har 5 ruter, den andre har 50. Den siste finner flere arter. Hva må de gjøre for å sammenligne enga med en annen? # Bruke like mange ruter begge steder # Bruke bare de sjeldne artene|Gange det første svaret med 10|Velge den enga de liker best # Artsrikdommen øker med innsatsen. Like mye innsats er nødvendig for en rettferdig sammenligning. # Hva øker når du leter lenger?
5 # Tre arter er helt jevnt fordelt. Hva er den **høyeste** Simpsons indeks (1 − summen av p²) de kan gi? # 0,67 # 1,00 ~ Da måtte det vært uendelig mange arter.|0,33 ~ Det er summen av p². Trekk den fra 1.|0,90 # Hver p er 1/3, og 1 − 3 · (1/3)² = 1 − 1/3 = 0,67. Med S jevne arter blir største verdi 1 − 1/S. # Sett inn p = 1/3 for alle tre.
`,
  P: `
12 # Mangfold finnes på gennivå, artsnivå og økosystemnivå. # Biologisk mangfold betyr bare antall arter.
12 # Jevn fordeling gir høyere indeks. # Indeksen avhenger bare av hvor mange individer det er.
23 # Fremmede arter kan fortrenge arter som var der fra før. # Flere arter er alltid bra, uansett hvor de kommer fra.
23 # Bruk av slåttemark kan holde mangfoldet oppe. # Naturen får alltid høyest mangfold uten mennesker.
34 # En art kan være viktig selv om den er fåtallig. # De vanligste artene er alltid de viktigste.
34 # To steder med like mange arter kan ha ulik indeks. # Like mange arter gir alltid lik indeks.
45 # Artsfattige naturtyper kan ha arter som ikke finnes andre steder. # Bare steder med høy indeks er verdt å ta vare på.
`,
  B: `
1 # artsrikdom # antall arter i et område # artsrikdommen
1 # jevnhet # hvor likt individene er fordelt på artene # jevnheten
2 # økosystemtjeneste # nytte mennesker har av naturen # økosystemtjenester
2 # nøkkelart # art som mange andre er avhengige av # nøkkelarten|nøkkelarter
2 # fremmed art # art som har kommet til et nytt område ved hjelp av mennesker # fremmede arter
3 # rødliste # oversikt over arter etter risikoen for å dø ut # rødlisten|rødlista
3 # fragmentering # at et leveområde blir delt opp i mindre biter # fragmenteringen|oppstykking
4 # Simpsons indeks # sjansen for at to tilfeldige individer er av ulike arter
`,
  S: [{ g: "123", sp: "Hvilket nivå av mangfold handler det om?", k: ["Genetisk", "Arter", "Økosystemer"], hint: "Gjelder det forskjeller inne i en art, antall arter eller ulike naturtyper?", t: `
0 # harer i nord og sør har ulik tid for pelsskifte # ulikt innenfor samme art
0 # blåmeiser i et parkområde har ulike blodtyper # ulikt innenfor samme art
0 # noen bygglinjer tåler tørke, andre ikke # ulikt innenfor samme art
0 # en ulvebestand der nesten alle er i nær slekt # lite variasjon innenfor arten
1 # 43 ulike lavarter på en gammel eik # det er antall arter
1 # det er seks humlearter i en hage # det er antall arter
1 # elva har både ørret, røye og harr # det er ulike arter
2 # kommunen har både myr, fjæresone og edelløvskog # det er ulike naturtyper
2 # langs kysten er det tareskog, ålegrasenger og korallrev # det er ulike naturtyper
2 # en dal med slåttemark, bekk og gammelskog # det er ulike naturtyper` }],
  X: [
    ["12", 2.5, r => { const l = r.trekk(r.av([DARTER, DFUGL]), 4), N = r.av([20, 25, 40, 50]), v = [r.hel(1, 5), r.hel(1, 6), r.hel(1, 6)], u = N - v.reduce((a, b) => a + b, 0), alle = [u, ...v], i = r.hel(0, 3), t = r.sjanse(.35); return t ? { type: "tall", sp: "Hva er **artsrikdommen** i dette området?", fig: F.tabell([["Art", "Antall"], ...l.map((x, j) => [x, "" + alle[j]])]), svar: 4, hint: "Artsrikdom er antall arter, ikke antall individer.", hvis: { [String(N)]: "Det er antall individer. Tell artene." }, losning: "Det er fire arter i tabellen. Hvor mange det er av hver, sier noe om jevnheten." } : { type: "tall", sp: `Hvor stor **andel** av individene er ${l[i]}? Svar som desimaltall.`, fig: F.tabell([["Art", "Antall"], ...l.map((x, j) => [x, "" + alle[j]])]), svar: avr(alle[i] / N, 3), tol: .001, hint: "Legg sammen alle først.", losning: `Til sammen: ${N}. $p = \\frac{${alle[i]}}{${N}} = ${tall(avr(alle[i] / N, 3))}$` }; }],
    ["345", 5, (r, n) => { const k = n === 3 ? 3 : r.hel(3, 4), N = r.av([10, 20, 50, 100].slice(n === 3 ? 0 : 1)), l = r.trekk(r.av([DARTER, DFUGL, DBUNN]), k), enhet = N / 10; let v; do { v = Array.from({ length: k - 1 }, () => r.hel(1, 7) * enhet); v.push(N - v.reduce((a, b) => a + b, 0)); } while (v[k - 1] < enhet); return { type: "tall", sp: "Regn ut Simpsons indeks, $D = 1 - (p_1^2 + p_2^2 + …)$. Svar med to desimaler.", fig: F.tabell([["Art", "Antall"], ...l.map((x, j) => [x, "" + v[j]])]), svar: avr(simpson(v), 2), tol: .006, hvis: { [String(avr(1 - simpson(v), 2))]: "Det er summen av kvadratene. Trekk den fra 1." }, hint: `Del hvert antall på ${N}, opphøy i andre, legg sammen, og trekk fra 1.`, losning: smed(v) }; }],
    ["45", 2.5, r => { const lag = () => { const k = r.hel(3, 4); let v; do { v = Array.from({ length: k - 1 }, () => r.hel(1, 8) * 5); v.push(50 - v.reduce((a, b) => a + b, 0)); } while (v[k - 1] < 5); return v; }; let a, b; do { a = lag(); b = lag(); } while (Math.abs(simpson(a) - simpson(b)) < .07); const st = simpson(a) > simpson(b), n = Math.max(a.length, b.length), l = r.trekk(DBUNN, n); return { type: "valg", sp: "Tabellen viser bunndyr fra to bekker. Hvilken har høyest Simpsons indeks (1 − summen av p²)?", fig: F.tabell([["", "Bekk A", "Bekk B"], ...l.map((x, i) => [x, "" + (a[i] || 0), "" + (b[i] || 0)])]), valg: ["Bekk A", "Bekk B", "De er like", "Kan ikke regnes ut"], svar: st ? "Bekk A" : "Bekk B", hint: "Begge har 50 dyr. Regn ut andelene.", losning: `A: ${smed(a)}\nB: ${smed(b)}` }; }]
  ],
  rask: `
Antall arter # artsrikdom # jevnhet|tetthet|dekning
Likt fordelt # jevnhet # artsrikdom|tetthet|drift
Bare én art: D = # 0 # 1|0,5|100
To arter, 50/50: D = # 0,5 # 0,25|0,75|1
Fire arter, 25 % hver # 0,75 # 0,25|0,5|1
Fem arter, 20 % hver # 0,8 # 0,2|0,5|1
CR betyr # kritisk truet # livskraftig|nær truet|sårbar
LC betyr # livskraftig # sterkt truet|nær truet|sårbar
VU betyr # sårbar # livskraftig|utdødd|nær truet
Delt i små biter # fragmentering # suksesjon|genflyt|radiasjon
`
});

bio({
  id: "tilpasning", navn: "Tilpasninger", ikon: "🐇", om: "Hvordan kropp, celler og atferd passer til miljøet.", tema: "om tilpasninger",
  forklar: () => [
    { t: "En hare i hvit pels på en brun mark er lett å se. Likevel har haren skiftet til hvitt hver høst i tusener av år, og det har reddet den gang på gang. En **tilpasning** er en arvelig egenskap som har blitt vanlig *fordi* den hjalp forfedrene i deres miljø. Trykk på delene.", f: F.bilde("tilpasning", { utforsk: true }) },
    { t: "Tilpasninger kan være i:\n**Bygningen:** store føtter, tykt spekk, dype røtter\n**Fysiologien** (hvordan kroppen virker): frostvæske i blodet, sterkere urin\n**Atferden:** trekk, dvale, å samle seg i flokk\nOfte virker flere sammen. En pukkelhval har både spekk, sakte puls ved dykk og lange vandringer." },
    { t: "Alle arter har grenser for hva de tåler. **Toleransekurven** viser hvor godt det går ved ulike forhold. Øverst er **optimum**. Utenfor kommer stress, og ytterst tålegrensene. En art kan tåle mye av én faktor og lite av en annen.", f: F.bilde("toleranse", { navn: ["optimum", "stress1", "stress2", "grense"] }) },
    { t: "**Nisjen** er alt arten trenger og gjør: mat, temperatur, plass og tid på døgnet. Den **fundamentale nisjen** er der arten *kunne* levd. Den **realiserte** er der den faktisk lever når konkurrenter og fiender er med. To arter kan ikke dele nøyaktig samme nisje for alltid. Den ene vil vinne, eller de deler maten mellom seg." },
    { t: "**Likhet kan ha to grunner.** Forbeina til menneske, katt, hval og flaggermus har de samme knoklene fordi de kommer fra en felles stamfar. Det kalles **homologi**. Trykk på delene, og finn de samme knoklene igjen.", f: F.bilde("forbein", { utforsk: true }) },
    { t: "Vingene til en sommerfugl og en måke ligner fordi de løser den samme oppgaven, ikke fordi en felles stamfar hadde vinger. Det er **analogi**, og veien dit heter **konvergent evolusjon**. Hai, delfin og fiskeøgle har samme form av samme grunn: Vannet belønner den." },
    { t: "**Tilpasning eller tilvenning?** Drar du til fjells, får du flere røde blodceller på noen uker. Det er **akklimatisering**. Den skjer i *din* kropp og går ikke i arv. Mange i Tibet har derimot *arvelige* varianter som gir god oksygentransport uten at blodet blir for tykt. Det er en tilpasning." },
    { t: "**Husk:** Alt har en pris. Tykk pels er varm, men tung. Store egg gir sterke unger, men færre. **Vanlig feil:** «Haren blir hvit *for å* skjule seg.» Pelsen skiftes etter dagslengden. Kommer snøen sent, står den hvit på brun mark. Tilpasningen passer til fortiden, ikke nødvendigvis til framtiden." }
  ],
  fig: { bukk: () => F.tabell([["Temperatur", "Art A", "Art B"], ["0 °C", "5 %", "40 %"], ["10 °C", "60 %", "90 %"], ["20 °C", "95 %", "30 %"], ["30 °C", "70 %", "0 %"]]) },
  D: [{ g: "12", b: "tilpasning", u: { orer: ["vinter"], fotter: ["sommer"] }, k: { sommer: "Skjuler haren når bakken er bar", vinter: "Varm, og skjuler haren i snø", fotter: "Fordeler vekten, så haren ikke synker ned", orer: "Oppdager fienden på lang avstand" } }, { g: "123", b: "toleranse", u: { grense: ["faktor"] }, k: { optimum: "Der arten trives aller best", stress1: "Arten lever, men det er for kaldt til å vokse godt", stress2: "Vannet er varmt og har mindre oksygen", grense: "Utenfor denne kan ikke arten leve lenge" } }, { g: "345", b: "forbein", u: { fingre: ["flaggermus"], hval: ["overarm", "spole", "albue", "handrot", "fingre"], flaggermus: ["overarm", "spole", "albue", "handrot", "fingre"] }, k: { overarm: "Én kraftig knokkel nærmest kroppen", fingre: "Blir spredt ut til vinge hos flaggermusa", handrot: "Små knokler i håndleddet", hval: "Har mange små fingerbein inne i luffen", flaggermus: "Huden er spent ut mellom lange fingrer" } }, { g: "345", b: "nebb", k: { orn: "Krumt nebb som river kjøtt", dompap: "Kort og tykt nebb for frø og knopper", and: "Bredt nebb som siler vann", spove: "Langt og buet nebb for mark dypt i mudderet", spett: "Hardt og rett nebb som hakker i tre", hegre: "Langt og spisst nebb som griper fisk" } }],
  Q: `
1 # Hva er en **tilpasning**? # En arvelig egenskap som gir fordel i miljøet # En vane man lærer av foreldrene|En forandring dyret bestemmer seg for|Enhver forskjell mellom to dyr # Den er blitt vanlig fordi de som hadde den, fikk flere avkom. # Må den kunne gå videre til ungene?
1 # Hva betyr **optimum** på en toleransekurve? # Der arten klarer seg best # Den høyeste temperaturen arten tåler ~ Det er tålegrensen.|Der arten dør|Gjennomsnittet av alle steder # Ved optimum vokser og formerer arten seg best. # Hvor er kurven høyest?
12 # Hvilken er en **fysiologisk** tilpasning? # Torsk i kaldt vann har stoffer i blodet som hindrer iskrystaller # Elgen har lange bein ~ Det er bygning.|Bjørnen går i hi ~ Det er mest atferd, selv om kroppen også endrer seg.|Lemen graver ganger under snøen # Fysiologi handler om hvordan kroppen virker innvendig, for eksempel stoffer i blodet. # Hva kan du ikke se utenpå eller i atferden?
2 # Hva er **homologe** organer? # De har samme opphav, men kan ha ulik oppgave # De har samme oppgave, men ulikt opphav ~ Det er analoge.|De finnes hos bare én art|De er helt like hos alle arter # Hånda di og luffen til hvalen har de samme knoklene. # Homo betyr lik. Hva er likt: opphavet eller oppgaven?
2 # Haier og delfiner har samme strømlinjeform, men er ikke i nær slekt. Hva kalles det? # Konvergent evolusjon # Homologi ~ Da måtte formen komme fra en felles stamfar.|Genflyt|Adaptiv radiasjon # Det samme miljøet belønner den samme løsningen, uavhengig av slektskap. # Konvergere betyr å møtes.
2 # Hva kalles det når kroppen din venner seg til høyden i løpet av noen uker? # Akklimatisering # Tilpasning ved evolusjon ~ Det tar mange generasjoner.|Mutasjon|Artsdanning # Du får flere røde blodceller, men DNA-et er det samme, og det går ikke i arv. # Går forandringen i arv?
23 # Hva er forskjellen på den **fundamentale** og den **realiserte** nisjen? # Den realiserte er der arten lever når andre arter er med # Den fundamentale er alltid mindre ~ Den er størst.|Den realiserte gjelder bare planter|Det er to ord for det samme # Konkurranse og rovdyr gjør at arten ofte bare bruker en del av det den kunne tålt. # Hva stopper arten fra å bruke hele området den tåler?
3 # Hvorfor har pattedyr i kalde strøk ofte små ører og rund kropp? # Mindre overflate i forhold til volumet gir mindre varmetap # De trenger ikke å høre om vinteren|De får mer varme fra sola|Store ører fryser alltid av # Varme går ut gjennom overflaten. Fjellreven har små ører, ørkenreven store. # Hvor går varmen ut?
3 # Hvorfor blir hvite harer på bar mark et større problem med kortere vintre? # Pelsskiftet styres av dagslengden, ikke av snøen # Harene velger å være hvite|Hvit pels er kaldere enn brun|Snøen gjør harene hvite # Dagslengden er den samme som før, men snøen kommer senere. Har noen harer arvelig ulik tid for skifte, kan utvalget endre bestanden over tid. # Hva er signalet for å skifte pels?
3 # Tabellen viser hvor godt to arter vokser ved ulike temperaturer (prosent av det beste). Hva passer? # Art A tåler mer varme, art B mer kulde # Art A og B har samme optimum|Art B dør ved 0 °C|Art A vokser best ved 30 °C # A har best vekst ved 20 °C og klarer seg ved 30 °C. B har best vekst ved 10 °C og ingen ved 30 °C. # Se hvor hver art har høyest tall. # bukk
34 # To meisearter lever i samme skog. Når de er sammen, leter den ene ytterst på greinene og den andre inne ved stammen. Hva er dette? # De deler nisjen mellom seg # De er i ferd med å bli én art|De er homologe|Den ene er en nøkkelart # Med ulik plass å lete på blir konkurransen mindre. Slik kan nære slektninger leve side om side. # Hva slipper de når de leter på ulike steder?
4 # Kaktuser og mange andre ørkenplanter lukker spalteåpningene om dagen og tar inn CO₂ om natta. Hva er **prisen** for denne tilpasningen? # De kan bare lagre en begrenset mengde CO₂, så de vokser sakte # De mister mer vann|De trenger ikke lys|De får for mye oksygen # De sparer vann, men veksten blir lavere enn hos planter som kan ha åpent hele dagen. # Hva trenger planten CO₂ til?
4 # Hvorfor finner vi ofte rester av bekken hos hvaler, selv om de ikke har bakbein? # Hvalene stammer fra dyr med fire bein # Hvalene er i ferd med å få bein|Beina ble slitt bort av svømming|Det er en tilfeldighet # Slike rester kalles **rudimentære** organer. Noen brukes til noe annet i dag, for eksempel som feste for muskler. # Hva var forfedrene til hvalene?
4 # Mange blomster og insekter passer usedvanlig godt sammen, som et langt sugerør og en dyp blomst. Hva heter det når to arter påvirker utviklingen til hverandre? # Koevolusjon # Akklimatisering|Polyploidi|Genetisk drift # Blomster med litt dypere rør får bedre pollinering av den ene arten, og insekter med litt lengre sugerør når mer nektar. # «Ko» betyr sammen.
45 # Bakterier i en varm kilde har enzymer med optimum på 75 °C. Hva venter du hvis de flyttes til 20 °C? # Enzymene virker, men svært sakte # Enzymene blir ødelagt av kulden ~ Kulde gjør dem trege, men ødelegger dem vanligvis ikke.|Bakteriene får straks nye enzymer|De vokser raskere # En fordel ett sted er en ulempe et annet. Enzymene er stive for å tåle varmen, og ved lav temperatur blir de trege. # Hva skjer med farten når det er langt under optimum?
5 # Du finner to øglearter med tykk hale, én i Afrika og én i Australia. Hvordan kan du finne ut om halen er homolog eller et resultat av konvergent evolusjon? # Se om nære slektninger og den felles stamfaren også hadde den # Måle hvor tykk halen er|Sammenligne hva de spiser|Se hvilken art som er størst # Bruk et slektstre fra DNA. Mangler halen hos alle slektningene imellom, har den trolig oppstått to ganger. # Hva forteller slektstreet?
5 # En forsker flytter fjellplanter ned til lavlandet. De vokser høyere der, men er fortsatt lavere enn plantene som hører hjemme der. Hva viser forsøket? # Høyden påvirkes både av miljø og arv # Bare miljøet betyr noe ~ Da ville de blitt like høye som de andre.|Bare arven betyr noe ~ Da ville de vært like lave som før.|Plantene har mutert # Den delen som endret seg, skyldes miljøet. Forskjellen som er igjen under like forhold, er arvelig. # Hva endret seg, og hva var fortsatt ulikt?
`,
  P: `
12 # En tilpasning er arvelig. # Alt et dyr lærer, er en tilpasning som går i arv.
12 # Atferd kan også være en tilpasning. # Bare kroppsbygning kan være en tilpasning.
23 # Homologe organer har samme opphav. # Homologe organer har alltid samme oppgave.
23 # Vingene til fugl og insekt er analoge. # Vingene til fugl og insekt viser at de er i nær slekt.
34 # En tilpasning kan bli en ulempe når miljøet endrer seg. # En tilpasning er alltid en fordel.
34 # Den realiserte nisjen er mindre enn eller lik den fundamentale. # Den realiserte nisjen er større enn den fundamentale.
45 # Ikke alle egenskaper er tilpasninger. # Alle egenskaper har en funksjon.
`,
  B: `
1 # tilpasning # arvelig egenskap som gir fordel i miljøet # tilpasningen
2 # nisje # alt en art trenger og hvordan den lever # nisjen|økologisk nisje
2 # homologi # likhet som skyldes felles opphav # homologe organer|homolog
2 # analogi # likhet som skyldes samme oppgave, ikke felles opphav # analoge organer|analog
3 # konvergent evolusjon # at ulike arter får lignende løsninger hver for seg
3 # akklimatisering # at kroppen venner seg til nye forhold uten at det går i arv # akklimatiseringen
3 # tålegrense # det ytterste arten kan leve med av en faktor # tålegrensen|toleransegrense
4 # rudimentært organ # rest av et organ som var viktigere hos forfedrene # rudimentære organer|rudiment
`,
  A: `
123 # Koble tilpasningen til nytten. # tykt spekk = holder på varmen i vann|nåler med vokslag = mister lite vann|store øyne = ser godt i mørket|røtter som brer seg vidt = fanger regnet raskt|truger av hår under potene = går oppå snøen|gulsvarte striper = advarer fiender #
345 # Koble utfordringen til løsningen. # lite oksygen i høyden = hemoglobin som binder oksygen sterkere|salt vann hos sjøfugl = kjertler som skiller ut salt|kort sommer = blomsterknopper som er klare fra året før|sterk strøm i elva = flat kropp og klør|lite nitrogen i myra = fanger insekter|mørkt dyphav = lager sitt eget lys #
`,
  S: [
    { g: "1234", sp: "Hva slags tilpasning er det?", k: ["Bygning", "Fysiologi", "Atferd"], hint: "Kan du se det på kroppen, skjer det inne i den, eller er det noe dyret gjør?", t: `
0 # svømmehud mellom tærne # formen på kroppen
0 # lange, tynne nebb # formen på kroppen
0 # hul pels hos rein # hårene er bygd slik
0 # torner på nyperosen # formen på planten
1 # nyrene lager svært konsentrert urin # det skjer inne i kroppen
1 # frøene spirer først etter en kuldeperiode # det styres av stoffer i frøet
1 # hjertet slår saktere under dykk # det skjer inne i kroppen
1 # muskler med mye myoglobin lagrer oksygen # et stoff i cellene
2 # trekkfugler flyr sørover om høsten # det er noe de gjør
2 # moskusene stiller seg i ring rundt kalvene # det er noe de gjør
2 # ekornet gjemmer nøtter # det er noe det gjør
2 # humla rister blomsten for å få ut pollen # det er noe den gjør` },
    { g: "345", sp: "Homologi (felles opphav) eller analogi (samme oppgave, ulikt opphav)?", k: ["Homologi", "Analogi"], hint: "Hadde den siste felles stamfaren egenskapen?", t: `
0 # hånda til et menneske og luffen til en hval # de samme knoklene fra en felles stamfar
0 # vingen til en flaggermus og beinet til en katt # de samme knoklene, ulik oppgave
0 # tornene på en kaktus og bladene på en rose # tornene er omdannede blader
0 # fjærene hos måke og hos ørn # fra en felles stamfar med fjær
1 # vingen til en fugl og vingen til en bie # stamfaren hadde ikke vinger
1 # ryggfinnen til en hai og ryggfinnen til en delfin # formen har oppstått hver for seg
1 # øyet til en blekksprut og øyet til et menneske # kameraøyet har oppstått to ganger
1 # gravepoten til en muldvarp og gravebeinet til en jordsiriss # pattedyr og insekt har ulikt opphav` }
  ],
  X: [
    ["1234", 2.5, (r, n) => { const [art, enh, o, w] = r.av([["en ørret", "°C", 14, 4], ["en krabbe", "°C", 12, 4], ["en alge", "°C", 18, 5], ["en torvmose", "pH", 4, 1], ["en blåskjellbestand", "promille salt", 25, 7], ["en fjellplante", "°C", 11, 4], ["en meitemark", "pH", 6.5, 1]]), lo = o - 2.6 * w, hi = o + 2.6 * w, st = enh === "pH" ? 1 : 5, x0 = Math.max(0, Math.floor(lo / st) * st - st), x1 = Math.ceil(hi / st) * st + st, ved = v => enh === "pH" ? `pH ${tall(v)}` : `${tall(v)} ${enh}`, k = r.hel(0, 2), t = n < 3 ? r.hel(0, 1) : 2, lav = avr(o - 2.2 * w, 1), hoy = avr(o + 2.2 * w, 1), fig = graf({ x: [x0, x1], y: [0, 110], steg: st, stegY: 20, xnavn: enh, ynavn: "trivsel (%)", f: [{ f: x => 100 * Math.exp(-((x - o) ** 2) / 2 / w / w), farge: "gronn" }], alt: "Toleransekurve for " + art }), v = [o, o + 1.5 * w, o - 1.5 * w, o + 2.9 * w].map(x => avr(Math.min(x1, Math.max(x0, x)), 1)); if (t < 2) return { type: "tall", sp: `Kurven viser hvor godt ${art} trives. Hva er **optimum**? Les av så godt du kan.`, fig, svar: o, tol: enh === "pH" ? .4 : 1.5, ...(enh === "pH" ? {} : { enhet: enh }), hint: "Finn toppen av kurven, og gå rett ned til aksen.", losning: `Toppen ligger ved ${ved(o)}.` }; const p = r.av([[o, "Trives svært godt"], [o + 1.6 * w, "Lever, men er stresset"], [o - 1.6 * w, "Lever, men er stresset"], [o + 3.3 * w, "Kan ikke leve der lenge"]]), pv = avr(p[0], enh === "pH" ? 1 : 0); return { type: "valg", sp: `Kurven viser hvor godt ${art} trives. Hva venter du ved ${ved(pv)}?`, fig, valg: ["Trives svært godt", "Lever, men er stresset", "Kan ikke leve der lenge"], svar: p[1], hint: "Finn verdien på aksen nederst, og se hvor høy kurven er der.", losning: `Ved ${ved(pv)} er kurven på rundt ${Math.round(100 * Math.exp(-((pv - o) ** 2) / 2 / w / w) / 5) * 5} %. ${p[1]}.` }; }]
  ],
  rask: `
Likhet fra felles stamfar # homologi # analogi|nisje|drift
Likhet uten slektskap # analogi # homologi|innavl|kobling
Der arten trives best # optimum # grense|minimum|nullpunkt
Vennes til høyden # akklimatisering # evolusjon|mutasjon|drift
Alt arten trenger # nisje # allel|biotop|transekt
Hai og delfin ligner # konvergent evolusjon # homologi|innavl|kloning
Rester av bekken # rudimentært # analogt|fremmed|dominant
To arter former hverandre # koevolusjon # kobling|kloning|drift
Små ører i kulde # mindre varmetap # bedre hørsel|mer lys|mer oksygen
`
});

const levekurver = o => graf({ x: [0, 100], y: [-14, 112], steg: 20, stegY: 200, tallvis: false, xnavn: "", ynavn: "overlevende (logaritmisk)", f: [{ f: x => 100 * (1 - (x / 100) ** 7), farge: "bla" }, { f: x => 100 - x * .97, farge: "gronn" }, { f: x => 2 + 98 * Math.exp(-x / 9), farge: "oransje" }], tekst: [{ x: 78, y: 98, t: "I", farge: "bla", s: 17 }, { x: 55, y: 56, t: "II", farge: "gronn", s: 17 }, { x: 22, y: 24, t: "III", farge: "oransje", s: 17 }, { x: 50, y: -10, t: "alder →", s: 14 }], alt: "Tre overlevelseskurver", ...o });
const logist = (K, r, N0 = 10) => t => K / (1 + (K - N0) / N0 * Math.exp(-r * t));
bio({
  id: "populasjon", navn: "Populasjoner", ikon: "🐟", om: "Vekst, bæreevne og hvordan vi teller dyr som gjemmer seg.", tema: "om populasjoner",
  forklar: () => [
    { t: "To mus blir satt ut på en øy uten rovdyr. Etter et år er de hundrevis. Etter noen år til er det stopp. Hvorfor vokser ikke bestanden for alltid? En **populasjon** (bestand) er alle individer av samme art i et område, og størrelsen styres av fire ting: **fødsler**, **dødsfall**, **innvandring** og **utvandring**." },
    { t: "Er det nok av alt, vokser bestanden med en fast *prosent*. Da blir det flere som får unger, og veksten går fortere og fortere. Det kalles **eksponentiell vekst**. Er bestanden 100 og øker 20 % i året, er den 120, 144 og 173 etter tre år.", f: F.steg([["N = N_0 \\cdot (1 + r)^t"], ["100 \\cdot 1{,}2^3 \\approx 173"]]) },
    { t: "Prøv begge typene vekst. Med **bæreevne** (K) flater kurven ut: Mat, plass og skjul tar slutt. Det kalles **logistisk vekst**. Endre K og vekstraten, og se hva som bestemmer *hvor* den flater ut, og hva som bestemmer *hvor fort*.", f: F.sim("populasjon") },
    { t: "**Når vokser bestanden raskest?** Ikke når den er liten (få som får unger) og ikke ved bæreevnen (stor konkurranse), men **midt imellom, ved K/2**. Formelen viser det: Parentesen blir mindre jo nærmere N er K.", f: F.steg([["\\text{vekst} = r \\cdot N \\cdot \\left(1 - \\frac{N}{K}\\right)"]]) },
    { t: "**Hva bremser veksten?** *Tetthetsavhengige* faktorer virker sterkere når det er mange: sult, sykdom, konkurranse og rovdyr. *Tetthetsuavhengige* rammer uansett: flom, brann og streng vinter. Hos smågnagere svinger bestanden ofte med topper hvert tredje til fjerde år." },
    { t: "**Rovdyr og bytte** påvirker hverandre. Mye hare gir flere gauper, flere gauper gir færre harer, og da sulter gaupene. Legg merke til at toppen for gaupe kommer *etter* toppen for hare.", f: F.sim("rovdyrbytte") },
    { t: "**Livsstrategier:** Noen arter får svært mange avkom og passer ikke på dem (torsk, løvetann). Andre får få og bruker mye krefter på hver (elefant, bjørn). **Overlevelseskurvene** viser det: I = de fleste lever lenge, II = jevn risiko hele livet, III = de fleste dør tidlig. (Den loddrette aksen er logaritmisk. Da blir jevn risiko en rett linje.)", f: levekurver() },
    { t: "**Fangst og gjenfangst:** Fang 50 fisk, merk dem forsiktig og slipp dem. Senere fanger du 40, og 8 er merket. Da er 8 av 40 (20 %) av bestanden merket. De 50 merkede er altså 20 % av alle: $N = \\frac{50 \\cdot 40}{8} = 250$. Det gjelder bare hvis de merkede blander seg fritt, og ingen kommer til eller forsvinner." },
    { t: "**Husk:** Prosentvis vekst gir bratte kurver, og bæreevnen setter taket. **Vanlig feil:** å tro at bæreevnen er et fast tall. Den endrer seg med vær, mat og hva vi gjør med leveområdet." }
  ],
  fig: { kurver: () => levekurver(), s: () => graf({ x: [0, 20], y: [0, 500], steg: 5, stegY: 100, xnavn: "år", ynavn: "antall", f: [{ f: logist(400, .5), farge: "bla" }], tekst: [{ x: 2, y: 95, t: "A", s: 16 }, { x: 6, y: 250, t: "B", s: 16 }, { x: 16, y: 440, t: "C", s: 16 }], punkt: [{ x: 1, y: logist(400, .5)(1) }, { x: 7.33, y: 200 }, { x: 16, y: logist(400, .5)(16) }], alt: "S-formet vekstkurve med punktene A, B og C" }) },
  Q: `
1 # Hva er en **populasjon**? # Alle individer av samme art i et område # Alle arter som lever i et område ~ Det er et samfunn.|Alle dyr av samme art i hele verden|En familie av dyr # Populasjon og bestand betyr det samme i biologien. # Er det én eller flere arter?
1 # Hva er **bæreevnen** (K)? # Hvor mange individer området kan holde liv i over tid # Hvor mye et dyr kan bære|Hvor fort bestanden vokser ~ Det er vekstraten.|Hvor mange unger som blir født # Når bestanden når bæreevnen, er fødsler og dødsfall omtrent like mange. # Hvor flater kurven ut?
12 # Hva kjennetegner **eksponentiell** vekst? # Bestanden øker med en fast prosent # Bestanden øker med et fast antall ~ Det er lineær vekst.|Bestanden flater ut ~ Det er logistisk vekst.|Bestanden synker # Med fast prosent blir økningen større og større, fordi det er flere som får avkom. # Prosent eller antall?
2 # Hvor på kurven vokser bestanden **raskest**? # B # A ~ Der er det få som får unger.|C ~ Der er bestanden nær bæreevnen.|Like fort overalt # Kurven er brattest ved halve bæreevnen. # Hvor er kurven brattest? # s
2 # Hvilken faktor er **tetthetsavhengig**? # Sykdom som smitter # Flom ~ Den rammer uansett hvor mange det er.|Skogbrann|En uvanlig kald vinter # Smitte sprer seg lettere når det er trangt. # Hva blir verre når det er mange?
2 # Hvilken overlevelseskurve passer til **torsk**, som gyter millioner av egg? # III # I|II|Ingen av dem # Nesten alle egg og yngel dør tidlig. De få som blir store, kan leve lenge. # Når i livet dør de fleste? # kurver
2 # Hvilken overlevelseskurve passer til **elefanter**? # I # II|III|Ingen av dem # Elefanter får få unger og passer på dem. De fleste lever til de er gamle. # Når i livet dør de fleste? # kurver
23 # Hvorfor kommer toppen for gauper **etter** toppen for harer? # Det tar tid før mye mat blir til flere gauper # Gaupene jakter bare når det er svært få harer igjen|Harene gjemmer seg først|Gauper liker ikke mange harer # Godt med mat gir flere unger som overlever, og de er voksne først senere. # Hva må skje før det blir flere gauper?
3 # Hva er grunnen til at en bestand nær bæreevnen vokser sakte? # Konkurransen gir færre unger og flere dødsfall # Dyrene bestemmer seg for å få færre|Alle er blitt for gamle|Mutasjoner tar over # Det er mindre mat og plass til hver. Da synker fødselsraten og dødsraten øker. # Hva må dyrene dele på?
3 # Du bruker fangst og gjenfangst. De merkede fiskene blir **sky** og er vanskeligere å fange igjen. Hvordan blir anslaget? # For høyt # For lavt|Riktig uansett|Null # Få merkede i den andre fangsten gir liten R. Da blir N = M · C : R for stor. # Hva skjer med brøken når tallet under brøkstreken blir mindre?
34 # En innført plante har vært i landet i 40 år uten å spre seg, og så eksploderer bestanden. Hva kan forklare det? # Eksponentiell vekst ser liten ut lenge, eller forholdene ble bedre # Planter teller ikke årene riktig|Bæreevnen er alltid null de første 40 årene|Det er umulig # Fra 10 til 20 planter legger ingen merke til. Fra 10 000 til 20 000 ser alle. Mildere klima kan også ha gitt et bedre levested. # Hvordan ser en eksponentiell kurve ut i starten?
4 # Rovdyrene blir borte fra et område med hjort. Hva er et sannsynlig forløp? # Bestanden øker, beitet ødelegges, og så går bestanden ned # Bestanden holder seg helt lik|Hjorten dør ut med en gang|Hjorten slutter å få kalver # Når beitet er ødelagt, er også bæreevnen lavere enn før. Slike krasj er sett flere steder der dyr er satt ut på øyer. # Hva skjer med maten når det blir svært mange?
4 # Hvorfor er en bestand på 30 dyr mer utsatt enn en på 3000, selv om begge er stabile? # Tilfeldige hendelser og innavl betyr mer når det er få # Små bestander har lavere vekstrate|Store bestander blir aldri syke|Små bestander har høyere bæreevne # Én hard vinter kan ta alle. Dessuten går genetisk variasjon fortere tapt. # Hva kan én uheldig hendelse gjøre?
4 # En art får svært mange små avkom og blir tidlig voksen. Hvor er den best tilpasset? # Ustabile steder som ofte blir forstyrret # Stabile steder med hard konkurranse|Bare i dyrehager|Dypt i grotter # Slike arter finner raskt nye steder. I stabile miljøer lønner det seg oftere å få færre og sterkere avkom. # Hva er fordelen med mange avkom?
45 # To bestander har samme størrelse. A har mange unge dyr, B har mange gamle. Hva venter du? # A vokser trolig, B kan gå tilbake # B vokser trolig, A går tilbake|De utvikler seg helt likt|Aldersfordelingen betyr ingenting # Mange unge betyr mange som snart får avkom. Derfor undersøker forvaltere alderen, ikke bare antallet. # Hvem får unger de neste årene?
5 # Populasjonen vokser med 7 % i året. Omtrent hvor lang tid tar det før den er **doblet**? # 10 år # 7 år|14 år ~ 100 : 7 er 14, men da glemmer du at veksten også vokser.|50 år # 1,07¹⁰ ≈ 1,97. En tommelfingerregel: Del 70 på prosenten. 70 : 7 = 10. # Prøv 1,07 opphøyd i antall år.
5 # To år på rad telles ryper med hund langs faste linjer. Tallet er halvert. Hva bør sjekkes **før** man sier at bestanden er halvert? # Om vær, tid og innsats var lik begge årene # Om rypene var enige|Om hundene likte rypene|Om bæreevnen er 100 # Regn og vind gjør det vanskeligere å finne fugl. Metoden må være lik for at tallene skal kunne sammenlignes. # Hva annet kan gi færre funn?
`,
  P: `
12 # Bestanden øker når fødsler og innvandring er større enn dødsfall og utvandring. # Bestanden øker alltid når det blir født unger.
12 # Logistisk vekst flater ut ved bæreevnen. # All vekst i naturen er eksponentiell for alltid.
23 # Veksten er størst ved halve bæreevnen. # Veksten er størst når bestanden er lik bæreevnen.
23 # Bæreevnen kan endre seg fra år til år. # Bæreevnen er et fast tall for hver art.
34 # Mye byttedyr kan gi flere rovdyr med litt forsinkelse. # Rovdyr og byttedyr har alltid topper samtidig.
34 # Fangst og gjenfangst forutsetter at de merkede blander seg med resten. # Fangst og gjenfangst gir det nøyaktige antallet.
45 # Aldersfordelingen sier noe om framtidig vekst. # Bare antallet dyr betyr noe for framtidig vekst.
`,
  B: `
1 # bæreevne # hvor mange individer et område kan holde liv i over tid # bæreevnen
2 # eksponentiell vekst # vekst med en fast prosent, uten grense # eksponentiell
2 # logistisk vekst # vekst som bremser og flater ut ved bæreevnen # logistisk
2 # vekstrate # hvor stor andel bestanden øker med per år # vekstraten
3 # tetthetsavhengig faktor # faktor som virker sterkere når det er mange individer
3 # tetthetsuavhengig faktor # faktor som virker likt uansett hvor mange individer det er
3 # fangst og gjenfangst # metode der merkede dyr brukes til å anslå bestanden # merking og gjenfangst
4 # overlevelseskurve # graf som viser hvor mange som er i live ved ulike aldre # overlevelseskurven
`,
  R: `
234 # Hvordan gjør du en fangst og gjenfangst? # Fange en gruppe og merke dem|Slippe dem ut og vente til de har blandet seg|Fange en ny gruppe|Telle hvor mange som er merket|Regne ut bestanden # De merkede må få tid til å blande seg med resten. # Hva må skje mellom de to fangstene?
`,
  S: [{ g: "2345", sp: "Er faktoren tetthetsavhengig eller tetthetsuavhengig?", k: ["Tetthetsavhengig", "Tetthetsuavhengig"], hint: "Rammer den hardere når det er mange dyr på samme sted?", t: `
0 # kamp om reirplasser # flere om de samme plassene
0 # parasitter som smitter mellom dyrene # smitter lettere når det er trangt
0 # nedbeiting av laven på vinterbeitet # flere munner på det samme beitet
0 # rovdyr som samler seg der det er mye bytte # rovdyrene følger tettheten
0 # stress og færre unger når det er trangt # virker sterkere jo flere det er
1 # vårflom tar reirene ved elva # flommen kommer uansett
1 # en skogbrann etter lynnedslag # brannen kommer uansett
1 # frost under blomstringen # frosten rammer uansett
1 # et utslipp av gift i bekken # utslippet rammer uansett
1 # et vulkanutbrudd # rammer uansett` }],
  X: [
    ["123", 2, r => { const K = r.hel(3, 9) * 50, v = r.sjanse(.55); return v ? { type: "sim", sp: `Still inn modellen så bestanden **flater ut på ${K} harer**, og er helt framme innen 20 år.`, sim: "populasjon", start: { type: "eks", r: .2, K: K === 250 ? 400 : 250 }, maal: { slutt: [K - 6, K], baereevne: [K, K] }, riktige: { type: "log", r: 1, K }, hint: "Hva bestemmer hvor kurven flater ut? Og er vekstraten høy nok til å komme fram i tide?", losning: `Velg vekst med bæreevne, og sett bæreevnen til ${K}. Vekstraten bestemmer hvor fort den når dit.` } : { type: "tall", sp: "Grafen viser en bestand av ryper på en øy. Hva er **bæreevnen**, omtrent?", fig: graf({ x: [0, 20], y: [0, 500], steg: 5, stegY: 100, xnavn: "år", ynavn: "antall", f: [{ f: logist(K, .7), farge: "bla" }] }), svar: K, tol: 20, hint: "Se hvor kurven flater ut.", losning: `Kurven flater ut ved omtrent ${K} ryper.` }; }],
    ["12", 2.5, r => { const N = r.hel(8, 60) * 10, f = r.hel(10, 90), d = r.hel(8, 80), i = r.hel(0, 20), u = r.hel(0, 20), [a, b] = r.av([["elger", "kalver"], ["ørreter", "yngel"], ["rådyr", "kje"]]); return { type: "tall", sp: `En bestand er på ${N} ${a}. I løpet av et år blir det født ${f} ${b}, ${d} dyr dør, ${i} vandrer inn og ${u} vandrer ut. Hvor stor er bestanden da?`, svar: N + f - d + i - u, hint: "Legg til det som kommer, og trekk fra det som forsvinner.", losning: `$${N} + ${f} + ${i} - ${d} - ${u} = ${N + f - d + i - u}$` }; }],
    ["234", 4, r => { const R = r.hel(4, 12), k = r.hel(3, 9), M = r.hel(3, 12) * 10, C = R * k, dyr = r.av(["ørret i et tjern", "skogmus i et skogholt", "salamandere i en dam", "snegler i en hage", "abbor i en innsjø", "krabber i en fjæresone"]), N = M * k; return { type: "tall", sp: `Du merker ${M} ${dyr} og slipper dem. En uke senere fanger du ${C}, og ${R} av dem er merket. Omtrent hvor stor er bestanden?`, svar: N, hint: "Andelen merkede i den andre fangsten er omtrent lik andelen i hele bestanden.", hvis: { [String(M + C)]: "Du har lagt sammen fangstene. Bruk andelen merkede i stedet." }, losning: `$N = \\frac{${M} \\cdot ${C}}{${R}} = ${N}$. ${R} av ${C} er 1 av ${k}, så de ${M} merkede er 1 av ${k} av hele bestanden.` }; }],
    ["345", 3, (r, n) => { const N = r.av([100, 200, 400, 500, 800, 1000]), p = r.av([5, 10, 20, 25, 50]), t = N * p * p < 40000 ? 4 : r.hel(2, n < 5 ? 3 : 5), f = 1 + p / 100, sv = Math.round(N * f ** t); return { type: "tall", sp: `En bestand på ${N} dyr vokser eksponentielt med ${p} % per år. Hvor mange er det etter ${t} år? Rund av til helt tall.`, svar: sv, tol: 1, hvis: { [String(N + N * p / 100 * t)]: "Du har lagt til like mange hvert år. Prosenten skal regnes av den nye bestanden." }, hint: `Vekstfaktoren er ${tall(f)}.`, losning: `$${N} \\cdot ${tall(f)}^{${t}} \\approx ${tall(sv)}$` }; }],
    ["45", 3, r => { const K = r.av([200, 400, 500, 800, 1000]), a = r.av([.1, .25, .5, .75, .9]), N = K * a, v = r.av([.2, .4, .5, .8]), sv = avr(v * N * (1 - a), 1); return { type: "tall", sp: `En bestand har bæreevne K = ${K} og vekstrate r = ${tall(v)} per år. Nå er N = ${tall(N)}. Hvor mye øker bestanden per år akkurat nå? Bruk $r \\cdot N \\cdot (1 - \\frac{N}{K})$.`, svar: sv, tol: .06, enhet: "dyr per år", hint: "Regn ut parentesen først.", losning: `$1 - \\frac{${tall(N)}}{${K}} = ${tall(avr(1 - a, 2))}$, og $${tall(v)} \\cdot ${tall(N)} \\cdot ${tall(avr(1 - a, 2))} = ${tall(sv)}$. ${a === .5 ? "Ved K/2 er veksten størst." : a > .5 ? "Nær bæreevnen bremser veksten." : "Bestanden er fortsatt liten i forhold til bæreevnen."}` }; }]
  ],
  rask: `
Flater ut ved # bæreevnen # vekstraten|optimum|null
Vekst med fast prosent # eksponentiell # lineær|logistisk|jevn
Kurve med S-form # logistisk # lineær|eksponentiell|jevn
Raskest vekst ved # K/2 # K|0|2K
Fødsler = dødsfall # stabil bestand # vekst|nedgang|utvandring
M 20, C 30, R 6: N = # 100 # 50|56|600
M 50, C 40, R 10: N = # 200 # 90|100|2000
Smitte er # tetthetsavhengig # uavhengig|abiotisk|genetisk
Lynnedslag er # tetthetsuavhengig # avhengig|biotisk|genetisk
100 dyr, +10 % i to år # 121 # 120|110|102
`
});

// Saker der ulike hensyn står mot hverandre. [sak, argumenter for, argumenter mot]. Siden velger ikke
const BSAKER = [
  ["Å felle ulv utenfor ulvesonen", ["Sau på utmarksbeite blir bedre beskyttet", "Folk i området kan føle seg tryggere"], ["Ulven er kritisk truet i Norge (rødlista 2021)", "Færre dyr gir mer innavl i en liten bestand"]],
  ["Vindkraft i et område med villrein", ["Mer strøm uten utslipp av CO₂ i drift", "Kommunen får inntekter"], ["Reinen holder seg unna veier og turbiner", "Naturen kan bruke svært lang tid på å komme tilbake"]],
  ["Å øke elgjakta i en kommune", ["Mindre beiteskader på ung furuskog", "Færre påkjørsler på veien"], ["Færre elger å oppleve for dem som går på tur", "For hardt uttak kan gi en skjev bestand"]],
  ["Å stenge laksefisket i en elv i ett år", ["Flere laks får gyte", "Bestanden får tid til å ta seg opp"], ["Grunneiere og utleiere mister inntekter", "Mange mister en tradisjon og et friluftsliv"]],
  ["Hyttefelt i fjellskogen", ["Bygda får arbeidsplasser og handel", "Flere får oppleve fjellet"], ["Leveområder blir delt opp", "Økt ferdsel forstyrrer dyr om vinteren"]],
  ["Å gjøre en gammel skog til naturreservat", ["Arter som trenger død ved, får leve videre", "Karbonet blir liggende i trær og jord"], ["Skogeieren kan ikke hogge", "Næringen får mindre tømmer"]],
  ["Å fjerne fremmed gran fra en øy", ["Kystlynghei kan komme tilbake", "Truede fugler får hekkeplasser"], ["Lokale mister ly og en skog de er glad i", "Hogsten er dyr og må følges opp"]],
  ["Å utvide fisket etter kongekrabbe", ["Flere fiskere får inntekt", "Den fremmede arten blir holdt nede"], ["Bestanden kan bli for liten til et stabilt fiske", "Mer redskap på bunnen kan skade andre arter"]],
  ["Ferdselsforbud ved et fuglefjell om våren", ["Fuglene får hekke i ro", "Måker tar færre egg når ingen skremmer opp de voksne fuglene"], ["Turister og turfirma mister en opplevelse", "Folk kan få mindre kjennskap til naturen"]],
  ["Å demme opp et vassdrag til vannkraft", ["Regulerbar strøm som kan brukes når det trengs", "Magasinet kan dempe flom"], ["Fisk mister gyteplasser", "Fossen og livet i sprutsonen blir borte"]]
];
bio({
  id: "interesser", navn: "Forvaltning og interessekonflikter", ikon: "🐺", om: "Hvem bestemmer over ville dyr, og hva veier de mot hverandre?", tema: "om forvaltning av natur",
  forklar: () => [
    { t: "En sauebonde finner fire døde lam. En biolog vet at rovdyret som tok dem, er sterkt truet. En familie drømmer om å se det en gang i livet. Alle tre bryr seg om naturen, men på ulike måter. **Forvaltning** er å bestemme hvordan vi bruker og tar vare på bestander, også når folk er uenige." },
    { t: "**Slik kan du analysere en konflikt:**\n1. Hva er *fakta* om bestanden? Størrelse, trend og årsaker\n2. *Hvem* blir berørt?\n3. Hva er *målet*? Hvor stor skal bestanden være?\n4. Hvilke *tiltak* finnes, og hva fører de til?\n5. Hvordan *følger* vi med og endrer kurs?", f: F.flyt(["Telle", "Sette mål", "Velge tiltak", "Gjennomføre", "Sjekke igjen"], { ring: true }) },
    { t: "**Eksempel: rovdyr.** Stortinget har bestemt mål for hvor mange kull det skal være: 65 familiegrupper av gaupe, 39 kull av jerv og 13 av bjørn (2026). Tallene er *kompromisser*. De er ikke bare biologi, og ikke bare politikk. Noen synes de er for høye, andre at de er for lave." },
    { t: "**Tiltak er mer enn jakt.** Vern av leveområder, tettere gjerder og tilsyn, erstatning, dyrepassasjer over veier, fiskekvoter, minstemål og fredningstid er også virkemidler. **Høstbart overskudd** er det vi kan ta uten at bestanden går ned." },
    { t: "**Hvor mye kan høstes?** Tenk på en sparekonto: Tar du bare rentene, varer den. En bestand på 1000 dyr som vokser 20 %, gir 200 dyr. Veksten er størst ved halve bæreevnen. Men tall er usikre, og et dårlig år kan komme. Derfor er det klokt å ta mindre enn det beregnede.", f: F.steg([["1000 \\cdot 1{,}2 = 1200"], ["1200 - 1000 = 200"]]) },
    { t: "**Rein og beiteland.** Samisk reindrift bygger på rettigheter etter lang tids bruk og på kunnskap om snø, beite og dyr gjennom åtte årstider. I 2021 slo Høyesterett fast at tillatelsene til to vindkraftanlegg på Fosen krenket retten reindriftssamene har til å utøve kulturen sin. Turbinene ble stående, og partene ble enige om avtaler i 2023 og 2024. Trykk på årstidene.", f: F.bilde("reindrift", { utforsk: true }) },
    { t: "**Når sykdom rammer:** Nord i Nordfjella ble hele villreinbestanden, rundt 2000 dyr, tatt ut vinteren 2017/2018 for å stanse skrantesjuke. Myndighetene mente det var nødvendig for å beskytte resten av villreinen. Andre syntes det var et for hardt inngrep. Slik er det ofte: Man må velge før alt er kjent." },
    { t: "**Husk:** Skill mellom hva vi *vet*, og hva vi *vil*. Finn det beste argumentet på *begge* sider. **Vanlig feil:** å tro at den som er uenig, ikke kjenner fakta. Ofte legger de bare vekt på andre ting." }
  ],
  fig: { fisk: () => graf({ x: [0, 10], y: [0, 500], steg: 2, stegY: 100, xnavn: "år", ynavn: "tusen tonn", f: [{ f: x => x < 4 ? 420 - 65 * x : 160 + 42 * (x - 4), farge: "bla" }], linje: [{ x1: 4, y1: 0, x2: 4, y2: 480, farge: "rod", stiplet: true }], tekst: [{ x: 6.2, y: 60, t: "kvoten kuttes", farge: "rod", s: 14 }], alt: "Bestanden synker i fire år og øker etter at kvoten er kuttet" }) },
  D: [{ g: "123", b: "reindrift", k: { var: "Kalvene blir født, og flokken trenger ro", sommer: "Kalvene merkes, og reinen søker til snø for å slippe insekter", host: "Reinen parer seg, og flokkene samles og skilles", vinter: "Reinen graver fram lav under snøen", varvinter: "Flokken flytter mot kalvingslandet mens snøen bærer" } }],
  Q: `
1 # Hva er **forvaltning** av en bestand? # Å bestemme hvordan den skal brukes og tas vare på # Å telle dyrene en gang ~ Telling er en viktig del, men ikke alt.|Å forby all jakt|Å la naturen styre alt selv # Forvaltning bygger på kunnskap om bestanden og på mål som samfunnet har satt. # Hva må noen ta stilling til?
1 # Hva er en **interessekonflikt**? # Ulike hensyn eller behov står mot hverandre # Noen forstår ikke fakta|To dyr slåss om mat ~ Det er konkurranse.|En måling er feil # Folk kan ønske ulike ting for det samme området eller den samme bestanden. # Hva skjer når to vil bruke det samme på ulik måte?
12 # Hva er **høstbart overskudd**? # Det som kan tas ut uten at bestanden går ned # Alle dyrene i bestanden|Det som blir igjen etter jakta|Dyr som er syke # Som å bruke bare rentene på en sparekonto. # Hva skjer med sparekontoen hvis du bare tar rentene?
2 # Hvorfor finnes det **minstemål** på fisk? # Så fisken får gyte før den blir tatt # Fordi liten fisk smaker dårlig|Så fiskerne skal bruke lengre tid|Fordi liten fisk er farlig # Slippes småfisken fri, rekker flere å få avkom. For noen arter er det også et største mål, fordi store hunner gir mange egg. # Hva må fisken rekke?
2 # Hva kan redusere tap av sau til rovdyr uten at rovdyr blir felt? # Rovdyrsikre gjerder og mer tilsyn # Flere sauer på fjellet|Færre biologer|Å ta bort leveområdene til byttedyrene # Slike tiltak heter forebyggende tiltak. De koster penger og arbeid og passer ikke like godt overalt. # Hva kan bonden og staten gjøre før skaden skjer?
2 # Hvem har bestemt målet for hvor mange kull av gaupe, jerv og bjørn det skal være i Norge? # Stortinget # Forskerne alene ~ Forskerne gir råd og tall.|Hver enkelt bonde|EU # Folkevalgte veier hensynene mot hverandre. Forskere gir kunnskapen de bygger på. # Hvem vedtar mål for hele landet?
23 # Hva viser grafen over fiskebestanden? # Den økte etter at kvoten ble kuttet # Den ble utryddet|Kvoten hadde ingen sammenheng med bestanden|Den økte hele tiden # Bestanden sank i fire år og vokste etterpå. Det passer med at kuttet virket, men temperatur og mat kan også ha betydd noe. # Hva skjer før og etter streken? # fisk
3 # Hvorfor setter man ofte kvoten **lavere** enn det beregnede overskuddet? # Tallene er usikre, og dårlige år kan komme # For å irritere jegerne|Fordi bestanden alltid er større enn man tror|Fordi loven krever halv kvote # Tar man akkurat hele overskuddet og har regnet litt feil, går bestanden ned. # Hvor sikre er vi på antallet?
3 # En gruppe sier: «Rovdyr har rett til å være her.» En annen sier: «Beitenæringen har rett til å være her.» Hva slags uenighet er det? # Om verdier # Om målinger|Om hvor mange dyr det er|Om hvilken art det er # Begge snakker om hva som er rett. Fakta kan hjelpe, men avgjør det ikke alene. # Kan påstandene måles?
3 # Hvorfor må Norge og Sverige samarbeide om ulv? # Dyrene krysser grensen og er én bestand # Språkene ligner|Sverige har ikke ulv|Ulven finnes bare på grensen # Også fisk, trekkfugler og hjort krysser grenser. Da må flere land være enige for at tiltak skal virke. # Vet ulven hvor grensen går?
34 # Forskere kan gi tre svar på om hyttebygging skader villrein: hva som skjer med reinen, hvor sikkert det er, og … # hva ulike valg trolig vil føre til # hva politikerne må velge ~ Valget avhenger også av verdier.|hvem som har rett|hvor pene hyttene blir # Forskning kan vise følgene. Hvilke følger som er verdt det, må samfunnet avgjøre. # Hva er det forskning ikke kan bestemme?
4 # Flere bestander av gaupe går ned i et område, mens rådyrene øker. En jeger, en skogeier og en turgåer reagerer ulikt. Hva er mest nyttig for å komme videre? # Finne ut hva de er enige om, og hvilke tall som mangler # Stemme over hva som er sant|Velge den som roper høyest|La være å telle dyrene # Felles tall og felles mål gjør det lettere å diskutere tiltakene. # Hva kan de være enige om?
4 # Et tiltak mot en art blir prøvd i tre områder, og tre like områder er uten tiltaket. Hvorfor? # Da kan forvaltningen se om det virker # Da får flere områder skylda|Da koster det mindre|Da slipper man å telle # Å prøve, måle og justere heter **adaptiv forvaltning**. # Hva er de tre andre områdene til for?
4 # Hvorfor er lokal og tradisjonell kunnskap, for eksempel hos reindriftsutøvere, verdifull i forvaltningen? # Den bygger på observasjoner over lang tid på samme sted # Den er alltid riktig i alle spørsmål|Den gjør målinger unødvendige|Den gjelder bare for rein # Slik kunnskap og vitenskapelige målinger kan utfylle hverandre. # Hva vet den som har fulgt et område i flere generasjoner?
45 # Mange fiskere deler det samme havet. Den som tar mest, får gevinsten, men alle deler tapet når bestanden går ned. Hva kalles dette problemet? # Allmenningens tragedie # Bæreevnens paradoks|Genetisk drift|Føre var-prinsippet # Felles regler, kvoter eller avtaler kan løse det. Det er også vist at lokale brukere ofte klarer å lage gode regler selv. # Hvem eier fisken i havet?
5 # «Bestanden er 312 dyr.» Hvilket spørsmål er viktigst for den som skal sette kvoten? # Hvor stor er usikkerheten i tallet? # Hvem telte raskest?|Hva heter dyrene?|Er 312 et pent tall? # Er det mellom 300 og 325 eller mellom 200 og 450? Det kan gi svært ulik kvote. # Kan man telle ville dyr helt nøyaktig?
5 # En kommune velger å bygge i en skog med en truet sopp, og betaler for å verne en annen skog. Hva er et relevant **motargument**? # Den andre skogen erstatter ikke soppen som blir borte her # Sopp er ikke planter|Alle skoger er like|Vern av skog er forbudt # Slik **økologisk kompensasjon** kan være bedre enn ingenting, men gammel natur med sjeldne arter er vanskelig å erstatte. Tilhengerne vil si at samfunnet også trenger boliger og veier. # Finnes soppen i den andre skogen?
`,
  P: `
12 # Forvaltning trenger både kunnskap og mål. # Forvaltning er bare å telle dyr.
12 # Flere tiltak enn jakt kan løse konflikter. # Jakt er det eneste tiltaket i forvaltningen.
23 # To personer kan være enige om tallene og uenige om målet. # Uenighet betyr at en av dem har feil tall.
23 # En kvote bør ta hensyn til usikkerhet. # En kvote skal alltid være lik hele tilveksten.
34 # Dyr som krysser grenser, krever samarbeid mellom land. # Hvert land kan alltid forvalte dyrene sine alene.
34 # Bestandsmål er et resultat av både fag og politikk. # Bestandsmål kan regnes ut med biologi alene.
45 # Å la være å velge er også et valg med følger. # Når kunnskapen er usikker, har det ingen følger å vente.
`,
  B: `
1 # forvaltning # å styre hvordan en bestand eller et område brukes og bevares # forvaltningen
1 # kvote # hvor mye det er lov å høste # kvoten
2 # høstbart overskudd # det som kan tas ut uten at bestanden går ned
2 # bestandsmål # tallet på dyr eller kull myndighetene vil ha # bestandsmålet
3 # adaptiv forvaltning # å prøve tiltak, måle virkningen og justere
3 # overbeskatning # å ta ut mer enn bestanden klarer å erstatte # overbeskatningen|overhøsting
4 # allmenningens tragedie # at en felles ressurs blir overbrukt fordi hver enkelt tjener på å ta mer
4 # økologisk kompensasjon # å verne eller reparere natur ett sted for å veie opp for skade et annet
`,
  R: `
234 # En kommune skal forvalte hjortestammen. Sett i rekkefølge. # Telle og finne ut hvordan bestanden utvikler seg|Høre hva de berørte mener|Sette et mål for bestanden|Bestemme kvoter og andre tiltak|Måle virkningen og justere # Målet må være klart før man kan velge tiltak. # Hva må du vite før du kan sette et mål?
`,
  S: [
    { g: "123", sp: "Faktum eller verdi?", k: ["Faktum (kan undersøkes)", "Verdi (hva som er rett)"], hint: "Kan det telles eller måles? Eller sier det hva vi bør?", t: `
0 # Bestanden økte med 12 % i fjor # det kan telles
0 # Halvparten av kalvene døde første vinter # det kan telles
0 # Reinen holder seg unna i en avstand på to kilometer # det kan måles med GPS
0 # Bonden mistet 14 lam denne sommeren # det kan telles
0 # Sju av ti i bygda støtter forslaget # det kan telles, selv om det handler om meninger
1 # Vi har ansvar for alle arter # det er en plikt noen mener vi har
1 # Tradisjoner bør gå foran turisme # «bør» viser en prioritering
1 # Det er galt å jakte for moro skyld # «galt» er en vurdering
1 # Barna våre fortjener levende elver # det handler om rettferd mellom generasjoner
1 # Folk i området skal bestemme mest # det handler om hvem som bør bestemme` },
    { g: "345", sp: "Hva slags hensyn er det først og fremst?", k: ["Biologi", "Økonomi", "Kultur og opplevelse"], hint: "Handler det om bestanden, om penger, eller om tradisjon og livskvalitet?", t: `
0 # bestanden har liten genetisk variasjon # det gjelder bestanden
0 # arten er viktig for mange andre arter # det gjelder økosystemet
0 # dyrene får færre unger når de blir forstyrret # det gjelder bestanden
0 # hunner over ti år gir flest egg # det gjelder bestanden
1 # fiskeflåten trenger forutsigbare inntekter # det gjelder penger og arbeid
1 # skadene på skogen koster eieren mye # det gjelder penger
1 # hyttene gir arbeid til håndverkere # det gjelder arbeid
2 # jakta samler familien hver høst # det gjelder tradisjon
2 # stillheten i fjellet betyr mye for folk # det gjelder opplevelse
2 # språket og håndverket er knyttet til reindrifta # det gjelder kultur` }
  ],
  X: [
    ["1234", 3.5, r => { const s = r.av(BSAKER), side = r.hel(0, 1), l = s[1 + side], a = s[2 - side]; return r.sjanse(.5) ? { type: "valg", sp: `Sak: **${s[0]}**.\n\nHvilket utsagn er et argument **${side ? "mot" : "for"}**?`, svar: r.av(l), feil: [...a, "Saken skal opp på et møte i kommunen"], hint: "To av svarene er på den andre siden, og ett er ikke et argument.", losning: `Argumenter for: ${s[1].map(x => "«" + x + "»").join(" og ")}.\nArgumenter mot: ${s[2].map(x => "«" + x + "»").join(" og ")}.\nHva som veier tyngst, må du vurdere selv.` } : { type: "sorter", sp: `Sak: **${s[0]}**.\n\nSorter argumentene.`, kurver: ["For", "Mot"], ting: r.bland([...s[1].map(x => [x, 0]), ...s[2].map(x => [x, 1])]), hint: "Taler det for å gjøre det, eller for å la være?", losning: "Begge sider har gode argumenter. Hva som veier tyngst, avhenger av fakta i saken og av verdiene dine." }; }],
    ["2345", 3.5, (r, n) => { const N = r.hel(2, 15) * 100, p = r.av([10, 20, 30, 40]), dyr = r.av(["hjort", "elg", "rådyr", "villrein"]), et = N * (1 + p / 100), k = n < 4 ? r.hel(0, 1) : r.hel(1, 2), mal = k === 0 ? N : k === 1 ? N + r.av([-.1, .04, .06, .08]) * N : N, stab = r.av([10, 20]), sv = k === 2 ? Math.round((et - N) * (1 - stab / 100)) : Math.round(et - mal); return { type: "tall", sp: `En bestand på ${tall(N)} ${dyr} øker med ${p} % fram til jakta hvis ingen blir felt. ${k === 0 ? "Hvor mange kan felles hvis bestanden skal være like stor etterpå?" : k === 1 ? `Målet er at det skal være ${tall(Math.round(mal))} etter jakta. Hvor mange må felles?` : `Tellingen er usikker, så kommunen vil ta ${stab} % mindre enn overskuddet. Hvor mange kan felles?`}`, svar: sv, hint: "Finn hvor mange det er rett før jakta.", losning: `Før jakta: $${N} \\cdot ${tall(1 + p / 100)} = ${tall(Math.round(et))}$. ${k === 2 ? `Overskuddet er ${tall(Math.round(et - N))}. $${Math.round(et - N)} \\cdot ${tall(1 - stab / 100)} = ${tall(sv)}$` : `$${Math.round(et)} - ${Math.round(mal)} = ${sv}$`}` }; }],
    ["45", 2.5, r => { const s = r.av(BSAKER), side = r.hel(0, 1), x = r.av(s[1 + side]), sp = s[2 - side]; return { type: "valg", sp: `Sak: **${s[0]}**.\n\nNoen sier: «${x}.» Hva er et relevant **motargument**?`, svar: r.av(sp), feil: [s[1 + side].find(y => y !== x), "Den som sier det, har aldri vært i området", "De fleste i en avstemning på nett er uenige"], hint: "Et motargument handler om saken og peker andre veien.", losning: `«${sp[0]}» og «${sp[1]}» peker den andre veien. Å angripe personen eller vise til en tilfeldig avstemning er ikke et svar på argumentet.` }; }],
    ["5", 2.5, r => { const K = r.hel(2, 20) * 1000, v = r.av([.2, .4, .6, .8]), sv = v * K / 4; return { type: "tall", sp: `En fiskebestand vokser logistisk med vekstrate r = ${tall(v)} per år og bæreevne K = ${tall(K)} tonn. Veksten er størst når bestanden er K/2. Hvor mange tonn kan da høstes per år uten at bestanden endrer seg?`, svar: sv, enhet: "tonn", hint: "Sett N = K/2 inn i r · N · (1 − N/K).", losning: `$${tall(v)} \\cdot ${K / 2} \\cdot (1 - 0{,}5) = ${tall(sv)}$ tonn. I praksis er det klokt å ta mindre, for både tallene og naturen er usikre.` }; }]
  ],
  L: [{ g: "2345", tittel: "Hjorten i dalen (en tenkt sak)", tekst: "Hjortestammen i en dal er doblet på ti år. Kommunen har samlet innspill:\n\n**Gårdbrukeren Kari:** «Hjorten spiste en tredel av graset mitt i fjor vår.»\n\n**Jegeren Tomasz:** «Bukkene er mindre enn før. Vi bør ta ut flere hunndyr.»\n\n**Turlederen Aisha:** «Gjestene mine kommer for å se hjort. Den gir bygda inntekter.»\n\n**Biologen Per:** «Gjennomsnittsvekten har gått ned 11 % på ti år. Det passer med at det er lite mat til hver.»", q: `
Hva tyder vekttallene på? # At bestanden nærmer seg bæreevnen # At hjorten er blitt en ny art|At det er for få hjort|At jakta har stoppet helt # Mindre mat per dyr gir lavere vekt, et typisk tegn på tetthetsavhengig begrensning. # Hva skjer når mange deler på maten?
Hvorfor foreslår Tomasz å felle **hunndyr**? # Antall hunner bestemmer hvor mange kalver som blir født # Hunner er lettere å treffe|Hunner spiser mest|Bukker er fredet # Én bukk kan pare seg med mange hunner. Derfor påvirker uttak av hunner veksten mest. # Hvem føder kalvene?
Kari og Aisha er uenige. Hva handler det mest om? # Hvem som får nytten og hvem som får ulempene # Hvor mange kalver en hind får|Om hjort spiser gras|Hva hjorten veier # Kari har tapet, og Aisha har inntektene. En løsning kan være å fordele kostnader og inntekter annerledes. # Hvem taper, og hvem tjener?
Hvilken opplysning ville vært **mest** nyttig før kvoten blir satt? # Hvor mange kalver og voksne hunner det er # Hvilken farge hjorten har|Hvor mange turister som tok bilder|Hva hjorten heter på latin # Da kan kommunen regne ut hvor mye bestanden vil vokse. # Hva bestemmer veksten?` }]
});

const EKJEDER = [["gress", "hare", "rev"], ["gress", "mus", "hoggorm"], ["planteplankton", "dyreplankton", "sild", "sel"], ["alger", "blaaskjell", "sjostjerne"], ["bjork", "larve", "kjottmeis"], ["planteplankton", "krill", "sild", "torsk"], ["gress", "lemen", "fjellrev"]];
const ENAVN = { gress: "gress", hare: "hare", rev: "rev", mus: "mus", hoggorm: "hoggorm", planteplankton: "planteplankton", dyreplankton: "dyreplankton", sild: "sild", sel: "sel", alger: "alger", blaaskjell: "blåskjell", sjostjerne: "sjøstjerne", bjork: "bjørk", larve: "larver", kjottmeis: "kjøttmeis", krill: "krill", torsk: "torsk", lemen: "lemen", fjellrev: "fjellrev" };
bio({
  id: "energistrom", navn: "Energistrøm i økosystemer", ikon: "☀️", om: "Hvor blir det av energien fra sola?", tema: "om energistrøm",
  forklar: () => [
    { t: "Hvorfor finnes det tusener av mus for hver ugle, og ikke omvendt? Og hvorfor finnes det ingen dyr som lever av å spise ugler? Svaret er det samme på begge: Det er **ikke nok energi igjen**." },
    { t: "Nesten all energi i naturen kommer fra **sola**. Plantene fanger rundt 1 % av lyset som treffer dem. Alt de binder i fotosyntesen, heter **brutto primærproduksjon (BPP)**. Plantene bruker en del selv i celleåndingen. Det som er igjen til vekst, er **netto primærproduksjon (NPP)**, og det er alt resten av økosystemet har å leve av.", f: F.steg([["\\text{NPP = BPP − celleånding}"], ["2000 - 1100 = 900 \\text{ g/m}^2"]]) },
    { t: "Hvert ledd i en næringskjede er et **trofisk nivå**. Når haren spiser gress, blir bare en liten del til ny hare. Resten går til bevegelse og varme, eller ut som avføring. Som tommelfingerregel går **omtrent 10 %** videre til neste nivå. I virkeligheten varierer det fra rundt 5 til 20 %.", f: F.energipyramide(["gress", "hare", "rev"], { start: 10000, andel: .1 }) },
    { t: "Trykk på nivåene i pyramiden. Legg merke til hvor lite som er igjen øverst. Derfor har kjedene sjelden mer enn fire eller fem ledd, og derfor trenger topprovdyr så store områder.", f: F.bilde("pyramide", { utforsk: true }) },
    { t: "**Energi strømmer, stoff går i kretsløp.** Energien kommer inn som lys, blir til kjemisk energi og ender som varme ut i verdensrommet. Den kan ikke brukes om igjen. Karbon og nitrogen brukes derimot om og om igjen, fordi **nedbryterne** gjør døde rester om til stoffer plantene kan ta opp.", f: F.naeringskjede(["gress", "hare", "rev"], { sol: true, nedbrytere: true }) },
    { t: "**Tre slags pyramider:** *Energi*pyramiden er alltid bredest nederst. *Antall*pyramiden kan være snudd: Ett tre kan mette tusener av larver. *Biomasse*pyramiden kan også være snudd i havet: Planteplankton veier lite akkurat nå, men deler seg så fort at det likevel kan mette mye dyreplankton." },
    { t: "Det samme tapet har en bakside. Stoffer som **ikke** brytes ned, blir ikke borte underveis. De samles i færre og færre kilo dyr. Det heter **biomagnifikasjon**. Derfor finner vi mest PCB og kvikksølv hos dyr øverst.", f: F.bilde("miljogift", { navn: ["plankton", "lodde", "torsk", "sel"] }) },
    { t: "**Husk:** NPP = BPP − celleånding. Omtrent 10 % går videre. **Vanlige feil:** at energien «blir borte» (den blir til varme), og at rovdyr får energi fra sola uten planter. Uten planter og alger stopper nesten alt." }
  ],
  fig: { krets: () => F.naeringskjede(["planteplankton", "dyreplankton", "sild", "torsk"], {}), hav: () => F.tabell([["", "Biomasse nå", "Produksjon per år"], ["planteplankton", "4 g/m²", "600 g/m²"], ["dyreplankton", "10 g/m²", "70 g/m²"]]) },
  D: [{ g: "123", b: "pyramide", k: { gress: "Fanger energien fra sola og har mest av den", mus: "Får energien direkte fra planter", kjottmeis: "Spiser dyr som spiser planter", ugle: "Øverst, med minst energi tilgjengelig" } }, { g: "345", b: "miljogift", u: { sel: ["gift"] }, k: { plankton: "Laveste konsentrasjon av giften", lodde: "Samler gift fra mye plankton", torsk: "Samler gift fra mange lodder", sel: "Høyeste konsentrasjon av giften" } }],
  Q: `
1 # Hva er **netto primærproduksjon**? # Det plantene har igjen etter sin egen celleånding # Alt plantene binder i fotosyntesen ~ Det er brutto primærproduksjon.|Alt dyrene spiser|Lyset som treffer bakken # Netto er det som er igjen etter eget forbruk, som lønn etter skatt. # Netto er det som er igjen når noe er trukket fra.
1 # Omtrent hvor mye av energien går videre til neste trofiske nivå? # 10 % # 90 % ~ Så mye blir omtrent brukt eller tapt.|50 %|100 % # Resten går til å leve og blir varme, eller blir ikke spist og fordøyd. # Det meste blir brukt underveis.
12 # Hva skjer med energien som ikke går videre? # Det meste blir til varme # Den går tilbake til sola|Den blir ødelagt ~ Energi kan ikke forsvinne, bare bli til andre former.|Den blir til nitrogen # Celleåndingen gjør kjemisk energi om til arbeid og varme. Resten blir mat for nedbrytere. # Hva kjenner du når du løper?
2 # Hva er riktig om energi og stoff i et økosystem? # Energi strømmer gjennom, stoff går i kretsløp # Energi går i kretsløp, stoff strømmer gjennom|Begge går i kretsløp|Ingen av dem kan gå videre # Energien må fylles på fra sola hele tiden. Atomene blir brukt om igjen. # Hva må sola fylle på med hver dag?
2 # Hvilket trofisk nivå er **sild** på i denne kjeden? # Tredje # Første ~ Der er planteplanktonet.|Andre|Fjerde # Planteplankton er nivå 1, dyreplankton 2, sild 3 og torsk 4. # Tell fra produsenten. # krets
23 # Hvorfor finnes det sjelden næringskjeder med ti ledd? # Det er for lite energi igjen til flere ledd # Dyrene ville blitt for store|Det finnes ikke nok arter|Solenergien når ikke så langt opp # Med 10 % per ledd er det bare en milliarddel igjen etter ni overganger. # Hvor mye er igjen etter fem ledd?
3 # Hvorfor kan 100 kg gress gi flere kilo **gresshopper** enn **mus**? # Gresshopper bruker ikke energi på å holde kroppen varm # Gresshopper spiser mer enn mus|Mus kan ikke fordøye gress i det hele tatt|Gresshopper har fotosyntese # Fugler og pattedyr bruker mye energi på jevn kroppstemperatur. Hos vekselvarme dyr går en større del til vekst. # Hvem fyrer hele døgnet?
3 # Tabellen viser planteplankton og dyreplankton i et havområde. Hvordan kan 4 g mette 10 g? # Planteplanktonet deler seg så fort at det stadig kommer nytt # Dyreplanktonet spiser ikke|Tallene må være feil|Dyreplankton får energi fra sola # Det er *produksjonen* som betyr noe, ikke hvor mye som er der akkurat nå. Som en liten kiosk som får nye varer hver time. # Se på produksjonen per år. # hav
3 # Hvorfor er nedbrytere nødvendige i alle økosystemer? # De gjør stoffene tilgjengelige for planter igjen # De lager ny energi|De fanger sollys i jorda|De hindrer planter i å vokse # Uten dem ville næringsstoffene blitt liggende i døde rester. # Hva skjer med bladene som faller om høsten?
34 # En innsjø har BPP på 500 g/m² og en samlet celleånding (alle organismer) på 650 g/m². Hva må være sant? # Det kommer organisk stoff inn utenfra # Sola skinner sterkere der|Plantene bryter lovene for energi|Innsjøen har ingen dyr # Mer brytes ned enn det som lages. Forskjellen må komme fra blader, elver eller lagret stoff. # Hvor kan resten komme fra?
4 # Hvilket argument om kjøtt og planter bygger på energistrøm? # Det trengs ofte mer dyrket mark for å lage kjøtt enn plantemat med samme energi # Kjøtt inneholder ikke energi|Planter inneholder ikke protein|Kyr bruker sollys direkte # Et ekstra ledd gir tap. Samtidig kan beitedyr spise gress på steder der det ikke går an å dyrke mat til mennesker. Begge deler er relevant. # Hvor mange ledd er det mellom sola og maten?
4 # Konsentrasjonen av et stoff er 0,01 i plankton, 0,1 i fisk og 1,5 i sel. Hvilke egenskaper har stoffet trolig? # Det løses i fett og brytes ned svært sakte # Det løses lett i vann og tisses ut|Det brytes ned på noen timer|Det er et vitamin # Fettløselige stoffer som brytes sakte ned, blir værende i kroppen og går videre når dyret blir spist. # Hvorfor blir det ikke skilt ut?
4 # Hva skjer med en energipyramide når det blir kaldere, og plantene produserer halvparten så mye? # Det blir plass til færre dyr på alle nivåer over # Bare topprovdyrene påvirkes|Dyrene spiser mindre, så alt blir som før|Pyramiden snus # Alt over får omtrent halvparten så mye energi. Topprovdyr har små bestander og merker det ofte hardest. # Hva lever alle nivåene av til slutt?
45 # Du måler oksygen i en lukket flaske med vann og alger. Lys flaske: +6 mg. Mørk flaske: −2 mg. Hva er BPP målt i oksygen? # 8 mg # 6 mg ~ Det er netto, for algene puster også i lyset.|4 mg|2 mg ~ Det er celleåndingen. # Netto i lyset (6) pluss det algene brukte i celleåndingen (2) gir brutto: 8 mg. # Brutto = netto + celleånding.
5 # Et bål i skogen og en rev får begge energi fra skogen. Hva er likt? # Energien ble bundet i fotosyntese og blir til slutt varme # Begge får energi fra jorda|Begge lager ny energi|Begge bruker klorofyll # Forbrenning og celleånding bryter bindinger i organiske stoffer. I begge tilfeller ender energien som varme. # Hvor kom energien i veden og maten fra?
5 # I et forsøk fjernes all fisk som spiser dyreplankton. Hva venter du med planteplanktonet på kort sikt? # Det blir mindre, for det blir mer dyreplankton # Det blir mer, for det blir mindre dyreplankton|Ingen endring|Det dør ut fordi fisken lager lyset # Virkninger som går nedover i kjeden, heter **trofisk kaskade**. Færre fisk → mer dyreplankton → mindre planteplankton. # Gå ett ledd om gangen.
`,
  P: `
12 # Omtrent 90 % av energien går ikke videre til neste ledd. # All energien i maten blir til nytt dyr.
12 # Planter driver også celleånding. # Planter driver bare fotosyntese.
23 # Energien ender som varme. # Energien går i kretsløp og brukes om igjen.
23 # Antallspyramiden kan være snudd. # Alle pyramider er alltid bredest nederst.
34 # Stoffer som brytes sakte ned, hoper seg opp øverst i kjeden. # Miljøgifter tynnes ut jo høyere opp i kjeden man kommer.
34 # Vekselvarme dyr gjør en større del av maten om til vekst. # Jevnvarme dyr gjør en større del av maten om til vekst.
45 # Fjerner man et topprovdyr, kan plantene også bli påvirket. # Topprovdyr påvirker bare det de selv spiser.
`,
  B: `
1 # produsent # organisme som lager sin egen mat, som en plante # produsenten|produsenter
1 # trofisk nivå # ledd i en næringskjede # trofiske nivåer
2 # brutto primærproduksjon # alt produsentene binder i fotosyntesen # BPP
2 # netto primærproduksjon # det produsentene har igjen etter celleåndingen # NPP
3 # biomasse # samlet masse av levende organismer # biomassen
3 # biomagnifikasjon # at miljøgifter blir mer konsentrert oppover i kjeden # oppkonsentrering
4 # trofisk kaskade # virkning som går nedover flere ledd i næringskjeden
2 # nedbryter # organisme som bryter ned døde rester # nedbrytere
`,
  R: `
12 # Følg energien. Sett i rekkefølge. # Sollys|Kjemisk energi i gress|Kjemisk energi i en hare|Kjemisk energi i en rev|Varme fra revens celleånding # Energien kommer inn som lys og ender som varme. # Hva er energikilden til gresset?
`,
  S: [{ g: "123", sp: "Hvilket trofisk nivå?", k: ["Produsent", "Førsteforbruker", "Høyere forbruker"], hint: "Lager den maten selv, spiser den planter, eller spiser den dyr?", t: `
0 # blåbærlyng # lager sukker med fotosyntese
0 # sukkertare # lager sukker med fotosyntese
0 # planteplankton # lager sukker med fotosyntese
0 # mose # lager sukker med fotosyntese
1 # lemen # spiser planter
1 # dyreplankton som siler alger # spiser produsenter
1 # rein # spiser lav og planter
1 # kråkebolle på tang # spiser produsenter
2 # gaupe # spiser dyr
2 # ørret som tar insekter # spiser dyr
2 # edderkopp # spiser dyr
2 # havørn # spiser dyr` },
  { g: "345", sp: "Strømmer det gjennom økosystemet, eller går det i kretsløp?", k: ["Strømmer gjennom", "Går i kretsløp"], hint: "Er det energi eller atomer?", t: `
0 # lys fra sola # det er energi
0 # varme fra dyrene # det er energi som forlater systemet
0 # kjemisk energi i maten # den brukes opp ledd for ledd
0 # energien i en flamme fra ved # den blir til varme
1 # karbon # atomene brukes om igjen
1 # nitrogen # atomene brukes om igjen
1 # fosfor # atomene brukes om igjen
1 # vann # molekylene brukes om igjen
1 # kalium i jorda # atomene brukes om igjen` }],
  X: [
    ["12", 3, r => { const k = r.av(EKJEDER), st = r.av([1000, 5000, 10000, 20000, 50000, 100000]), i = r.hel(1, k.length - 1), sv = st / 10 ** i; return { type: "tall", sp: `Omtrent 10 % av energien går videre til hvert ledd. ${stor(ENAVN[k[0]])} har ${tall(st)} kJ. Hvor mye energi når **${ENAVN[k[i]]}**?`, fig: F.naeringskjede(k, {}), svar: sv, enhet: "kJ", hint: "Del på 10 for hvert ledd.", losning: [{ t: `${stor(ENAVN[k[i]])} er ${i} ledd etter ${ENAVN[k[0]]}: $${tall(st)} \\cdot 0{,}1${i > 1 ? `^{${i}}` : ""} = ${tall(sv)}$ kJ`, f: F.energipyramide(k, { start: st, andel: .1 }) }] }; }],
    ["234", 3, r => { const b = r.hel(8, 60) * 50, a = Math.round(b * r.av([.4, .5, .6, .3]) / 10) * 10, k = r.hel(0, 2), sted = r.av(["Et jorde", "En skog", "En innsjø", "En tareskog", "Et kornfelt"]); const [sp, sv, lo] = [[`${sted} har brutto primærproduksjon på ${tall(b)} g/m² per år. Plantene bruker ${a} g/m² i celleåndingen. Hva er **netto** primærproduksjon?`, b - a, `$${tall(b)} - ${a} = ${tall(b - a)}$`], [`${sted} har netto primærproduksjon på ${tall(b - a)} g/m² per år. Plantene bruker ${a} g/m² i celleåndingen. Hva er **brutto** primærproduksjon?`, b, `$${tall(b - a)} + ${a} = ${tall(b)}$`], [`${sted} har brutto primærproduksjon på ${tall(b)} og netto på ${tall(b - a)} g/m² per år. Hvor mye bruker plantene i **celleåndingen**?`, a, `$${tall(b)} - ${tall(b - a)} = ${a}$`]][k]; return { type: "tall", sp, svar: sv, enhet: "g/m²", hint: "Netto = brutto − celleånding.", losning: lo + " g/m² per år" }; }],
    ["345", 3.5, r => { const a = r.av([2000, 4000, 5000, 8000, 10000, 20000]), p = r.hel(5, 20), b = a * p / 100, u = r.sjanse(.6); return u ? { type: "tall", sp: `Plantene i et område produserer ${tall(a)} kJ/m² per år. Planteeterne produserer ${tall(b)} kJ/m². Hvor mange prosent av energien gikk videre?`, svar: p, enhet: "%", tol: .05, hint: "Del det øverste nivået på det nederste.", losning: `$\\frac{${tall(b)}}{${tall(a)}} = ${tall(p / 100)} = ${p}$ %` } : { type: "tall", sp: `I et område går ${p} % av energien videre fra planter til planteetere, og 10 % videre til rovdyr. Plantene produserer ${tall(a)} kJ/m² per år. Hvor mye når rovdyrene?`, svar: avr(b / 10, 1), enhet: "kJ/m²", tol: .06, hint: "Ta én overgang om gangen.", losning: `Planteetere: $${tall(a)} \\cdot ${tall(p / 100)} = ${tall(b)}$. Rovdyr: $${tall(b)} \\cdot 0{,}1 = ${tall(avr(b / 10, 1))}$ kJ/m²` }; }],
    ["45", 2.5, r => { const c = r.av([.002, .005, .01, .02]), f = r.av([5, 8, 10]), n = r.hel(2, 3), sv = avr(c * f ** n, 4), m = r.sjanse(.4); return m ? (() => { const kg = r.hel(1, 9) * 10; return { type: "tall", sp: `Omtrent 10 % av massen går videre til hvert ledd. En sel har lagt på seg ${kg} kg ved å spise fisk. Fisken levde av dyreplankton. Omtrent hvor mange kilo **dyreplankton** måtte til?`, svar: kg * 100, enhet: "kg", hint: "Gå to ledd ned.", losning: `$${kg} \\cdot 10 = ${kg * 10}$ kg fisk, og $${kg * 10} \\cdot 10 = ${tall(kg * 100)}$ kg dyreplankton.` }; })() : { type: "tall", sp: `En miljøgift har konsentrasjonen ${tall(c)} mg/kg i dyreplankton. Den blir ${f} ganger så høy for hvert ledd oppover. Hva er den ${n} ledd høyere?`, svar: sv, enhet: "mg/kg", tol: sv * .01, hint: `Gang med ${f} for hvert ledd.`, losning: `$${tall(c)} \\cdot ${f}^{${n}} = ${tall(sv)}$ mg/kg` }; }]
  ],
  rask: `
Går videre til neste ledd # ca. 10 % # ca. 50 %|ca. 90 %|100 %
Energien ender som # varme # lys|gress|oksygen
1000 kJ, to ledd opp # 10 kJ # 100 kJ|1 kJ|500 kJ
BPP 800, ånding 300 # 500 # 1100|300|800
NPP 400, ånding 200: BPP # 600 # 200|400|800
Lager maten selv # produsent # forbruker|nedbryter|parasitt
Bryter ned døde rester # nedbryter # produsent|rovdyr|virus
Mest miljøgift i # topprovdyr # plankton|planter|planteetere
Karbon og nitrogen går i # kretsløp # tap|oppløsning|pyramide
`
});

const KTILTAK = [["Karbonfangst og lagring ved en sementfabrikk", ["Hindrer CO₂ som ellers er vanskelig å unngå", "Teknologien kan brukes ved flere fabrikker"], ["Anleggene er dyre og krever energi", "Noen frykter at det tar oppmerksomheten bort fra å kutte bruken"]], ["Å plante skog på åpent land", ["Trærne binder karbon mens de vokser", "Kan gi tømmer senere"], ["Kan fortrenge arter som lever i åpent landskap", "Karbonet slippes ut igjen hvis skogen brenner"]], ["Å tette grøfter i en drenert myr", ["Torva slutter å råtne og slippe ut CO₂", "Myra demper flom"], ["Myra kan slippe ut mer metan de første årene", "Grunneieren mister areal til jord- eller skogbruk"]], ["Høyere avgift på utslipp av CO₂", ["Det lønner seg å slippe ut mindre", "Pengene kan brukes til nytte for alle"], ["Kan ramme dem som har dårlig råd og få valg", "Fabrikker kan flytte til land uten avgift"]], ["Å bytte bensinbiler med elbiler", ["Mindre utslipp i bruk når strømmen er fornybar", "Mindre forurenset luft i byen"], ["Det koster energi og mineraler å lage batterier", "Løser ikke kø og bruk av areal"]], ["Å la gammel skog stå", ["Store lagre i trær og jord blir bevart", "Truede arter får beholde leveområdet"], ["Mindre tre til å erstatte stål og betong", "Skogeieren mister inntekt"]]];
bio({
  id: "karbon", navn: "Karbonkretsløpet", ikon: "🌍", om: "Lagre, strømmer og hvordan vi har endret balansen.", tema: "om karbonkretsløpet",
  forklar: () => [
    { t: "Karbonatomene i pusten din har vært med på mye. Noen satt kanskje i en bregne for 300 millioner år siden. Karbon går i **kretsløp**: Det flytter seg mellom luft, hav, jord og levende ting, men blir ikke borte. Trykk på delene, og følg veiene.", f: F.bilde("karbonkretslop", { utforsk: true }) },
    { t: "Et kretsløp har **lagre** (hvor det ligger) og **strømmer** (hvor fort det flytter seg). Nesten alt karbon ligger i bergarter. Havet har mange ganger så mye som lufta. Lufta er et *lite* lager. Derfor merkes det fort når vi fyller på der.", f: F.tabell([["Lager", "Milliarder tonn karbon (omtrent)"], ["bergarter", "over 60 000 000"], ["havet", "38 000"], ["jord og permafrost", "3000"], ["lufta", "900"], ["levende planter", "450"]]) },
    { t: "**Det raske kretsløpet:** Fotosyntesen tar CO₂ ut av lufta. Celleånding, nedbryting og brann sender den tilbake. Det går fra timer til hundrevis av år. **Det langsomme:** Kalkskall og døde rester blir til kalkstein, kull, olje og gass, og kommer tilbake gjennom vulkaner og forvitring. Det tar millioner av år." },
    { t: "**Hva har vi gjort?** Vi flytter karbon fra det langsomme til det raske kretsløpet ved å brenne kull, olje og gass, og ved å hogge skog. CO₂ i lufta har økt fra omtrent 280 ppm før industrialiseringen til rundt 425 ppm i 2025. (ppm betyr milliondeler.)", f: graf({ x: [1750, 2025], y: [250, 450], steg: 50, stegY: 50, xnavn: "år", ynavn: "ppm CO₂", f: [{ f: x => 278 + 147 * Math.exp((x - 2025) / 48), farge: "rod" }], alt: "CO₂ i lufta har økt fra rundt 280 til 425 ppm, raskest etter 1950" }) },
    { t: "Bare **knapt halvparten** av det vi slipper ut, blir igjen i lufta. Resten tas opp av havet og av planter og jord på land. Slike steder kalles **karbonsluk**. Havet betaler en pris: CO₂ og vann blir til karbonsyre, og havet blir **surere**. Da må dyr med kalkskall bruke mer energi på skallet.", f: F.steg([["\\text{CO₂ + H₂O ⇌ H₂CO₃}"], ["\\text{H₂CO₃ ⇌ H⁺ + HCO₃⁻}"]]) },
    { t: "**Tilbakekoblinger** kan forsterke eller dempe endringer. *Forsterkende:* Varmere vær tiner permafrost, råtnende rester gir CO₂ og metan, og det blir enda varmere. *Dempende:* Mer CO₂ kan gi raskere plantevekst, så lenge det er nok vann og næring." },
    { t: "**Tiltak** virker på to måter: *mindre inn* (kutte utslipp, bevare skog og myr) eller *mer ut* (plante skog, fange og lagre CO₂). Hvert tiltak har fordeler og ulemper. I denne delen skal du kunne forklare hva det gjør med kretsløpet, og veie argumentene." },
    { t: "**Husk:** Karbon blir ikke borte, det flytter seg. **Vanlige feil:** at planter bare tar opp CO₂ (de slipper også ut i celleåndingen), og at en skog alltid er et sluk. En skog i balanse tar opp omtrent like mye som den slipper ut, men den har et stort *lager*." }
  ],
  fig: { lager: () => F.tabell([["Lager", "Mrd. tonn karbon"], ["lufta", "900"], ["planter", "450"], ["jord og permafrost", "3000"], ["havet", "38 000"]]), dogn: () => F.tabell([["Klokka", "CO₂ over skogbunnen"], ["04", "460 ppm"], ["12", "395 ppm"], ["16", "390 ppm"], ["22", "430 ppm"]]) },
  D: [{ g: "12345", b: "karbonkretslop", k: { foto: "Tar CO₂ ut av lufta og bygger sukker", ande: "Alle levende celler sender CO₂ tilbake", ned: "Sopp og bakterier frigjør karbonet i døde rester", brenn: "Rask oksidasjon av ved eller fossilt karbon", hav: "Gassen løser seg i vann, og går også andre veien", lag: "Døde rester blir til kull, olje og gass på millioner av år", opp: "Flytter karbon fra det langsomme til det raske kretsløpet", luft: "Lite lager som påvirker temperaturen" } }],
  Q: `
1 # Hvilken prosess tar CO₂ **ut** av lufta? # Fotosyntese # Celleånding ~ Den slipper ut CO₂.|Forbrenning|Nedbryting # Planter, alger og cyanobakterier bygger CO₂ inn i sukker. # Hva gjør grønne planter i lys?
1 # Hva er et **karbonsluk**? # Noe som tar opp mer karbon enn det slipper ut # Et hull i ozonlaget|En fabrikk som slipper ut CO₂ ~ Det er en kilde.|Et sted uten karbon # Havet og voksende skog er viktige sluk. # Et sluk tar imot.
12 # Hva er forskjellen på det raske og det langsomme karbonkretsløpet? # Det langsomme går gjennom bergarter og tar millioner av år # Det langsomme skjer bare om natta|Det raske gjelder bare dyr|Det langsomme gjelder bare CO₂ i havet # Kalkstein, kull, olje og gass er en del av det langsomme. # Hvor lang tid tar det å lage kull?
2 # Hvor finnes mest karbon av disse? # Havet # Lufta|Planter|Jord og permafrost # Havet har over førti ganger så mye som lufta. Bare bergartene har mer. # Finn det største tallet. # lager
2 # Hvorfor er karbon fra ved og karbon fra olje ulikt for CO₂ i lufta? # Oljen har vært ute av det raske kretsløpet i millioner av år # Karbonatomene i ved er lettere|Olje inneholder ikke karbon|Ved gir ikke CO₂ når den brenner # Veden tok opp CO₂ for noen tiår siden. Oljen legger *nytt* karbon til i det raske kretsløpet. Ved er bare omtrent i balanse hvis skogen får vokse opp igjen. # Når ble CO₂-en tatt ut av lufta?
2 # Hva skjer når havet tar opp mer CO₂? # Det blir surere # Det blir saltere|Det blir mer basisk|Det skjer ingenting # CO₂ og vann danner karbonsyre, som gir fra seg H⁺. pH synker. # Hvilken syre dannes?
23 # Hvorfor er CO₂ nær skogbunnen høyest om **natta**? # Det er bare celleånding og ingen fotosyntese # Trærne slipper ut mest CO₂ i sollys|Kulden lager CO₂|Dyrene puster bare om natta # Om dagen tar fotosyntesen opp mer enn celleåndingen slipper ut. Om natta samler det seg opp. # Hvilken prosess trenger lys? # dogn
3 # Hvorfor er en myr et stort karbonlager? # Uten oksygen går nedbrytingen svært sakte # Myrplanter har raskere fotosyntese enn alle andre|Myrer er kaldere enn is|Torvmose inneholder olje # Døde planter hoper seg opp som torv gjennom tusener av år. Dreneres myra, kommer oksygenet til, og torva råtner. # Hva mangler nedbryterne i vannmettet jord?
3 # En gammel skog tar opp omtrent like mye CO₂ som den slipper ut. Hvorfor kan den likevel være viktig for klimaet? # Den har lagret mye karbon som slippes ut hvis den blir hogd # Den lager oksygen til hele jorda|Den tar opp mer og mer for hvert år uansett|Den avgir ikke CO₂ # Skill mellom strøm (inn og ut) og lager (det som ligger der). # Hva er forskjellen på lønn og sparepenger?
3 # CO₂ i lufta svinger litt opp og ned hvert år. Hvorfor er den lavest på **slutten av sommeren** på den nordlige halvkule? # Plantene har tatt opp mye i vekstsesongen # Folk puster mindre om sommeren|Havet er tomt for CO₂|Fabrikkene er stengt # Det meste av landjorda og skogen er på den nordlige halvkule. Om vinteren er det mest nedbryting og lite fotosyntese. # Hva har plantene gjort hele sommeren?
34 # Hva er en **forsterkende** tilbakekobling? # Tinende permafrost gir CO₂ og metan, som gir mer oppvarming # Mer CO₂ gir mer plantevekst, som tar opp CO₂ ~ Den er dempende.|Kaldere vær gir mer snø, som smelter|Vind gir strøm, som gir lys # Endringen gir en virkning som gjør endringen enda større. # Hvilken virkning gir enda mer av det samme?
4 # Hvordan påvirker havforsuring **kalkdannende** dyr, som skjell og koraller? # De må bruke mer energi på å bygge skall # Skallene blir straks til CO₂|De får tykkere skall|De slutter å trenge næring # H⁺ binder seg til karbonat, så det blir mindre av det dyrene trenger. Kaldt vann tar opp mest CO₂, så våre havområder er utsatt. # Hva reagerer H⁺ med?
4 # To land teller utslipp. Det ene lager stål som det andre kjøper. Hvorfor kan de være uenige om hvem som har utslippet? # Det kan regnes der varen blir laget eller der den blir brukt # Stål inneholder ikke karbon|CO₂ blir værende i landet der den ble laget|Bare ett av landene har fabrikker # Begge måtene er mulige og gir ulike svar. Internasjonalt telles det vanligvis der utslippet skjer. # Hvem hadde nytte av stålet?
4 # Et flyselskap vil «nulle ut» utslippene ved å plante trær. Hva må være oppfylt for at det skal stemme? # Trærne må være ekstra og stå i svært lang tid # Trærne må være av samme art|Trærne må stå ved flyplassen|Flyene må fly om dagen # Ville skogen kommet uansett, eller blir den hogd eller brent, er ikke utslippet nullet ut. CO₂ fra olje blir værende svært lenge. # Hva skjer hvis skogen brenner om 20 år?
45 # Andelen av karbonisotopen ¹³C i CO₂ i lufta synker. Planter, og kull og olje laget av planter, har lite ¹³C. Hva viser det? # At mye av økningen kommer fra gamle og nye planterester # At havet slipper ut mer enn før|At vulkaner står for økningen ~ CO₂ fra vulkaner har mer ¹³C.|At sola er blitt sterkere # Sammen med at ¹⁴C blir fortynnet, viser det at fossilt karbon er hovedårsaken. Fossilt karbon er så gammelt at ¹⁴C er borte. # Hvem har lite ¹³C?
5 # Gjødsler man havet med jern, kan alger blomstre og ta opp CO₂. Hvorfor er forskere **usikre** på om det virker over tid? # Mye brytes ned nær overflaten, så CO₂ kommer tilbake # Alger kan ikke ta opp CO₂|Jern er giftig for alle alger|Havet har ikke plass til alger # Bare det som synker dypt, blir lagret lenge. Dessuten kan næringsnettet endres på måter vi ikke kan forutsi. # Hvor havner de døde algene?
5 # En lukket glasskule har planter, jord og bakterier. Den står i lys i ti år, og plantene lever. Hva viser det om karbon og energi? # Karbon ble brukt om igjen, men lyset måtte komme hele tiden # Både karbon og energi ble brukt om igjen|Plantene laget nytt karbon|Bakteriene trengte ikke mat # Ingen atomer kom inn, men energi gjorde det. Akkurat som på jorda. # Hva kom gjennom glasset?
`,
  P: `
12 # Planter slipper også ut CO₂ i celleåndingen. # Planter tar bare opp CO₂.
12 # Karbon flytter seg mellom lagre, men blir ikke borte. # Karbon blir borte når noe brenner.
23 # Knapt halvparten av utslippene våre blir igjen i lufta. # Alt vi slipper ut, blir igjen i lufta.
23 # Mer CO₂ i havet gjør det surere. # Mer CO₂ i havet gjør det mer basisk.
34 # Drenert myr kan bli en kilde til CO₂. # Myr er bare et sluk, uansett hva vi gjør med den.
34 # Lager og opptak er to ulike ting. # En skog som ikke vokser, inneholder ikke karbon.
45 # Fossilt karbon inneholder nesten ikke ¹⁴C. # Fossilt karbon har mer ¹⁴C enn levende planter.
`,
  B: `
1 # karbonsluk # noe som tar opp mer karbon enn det slipper ut # karbonsluket
1 # karbonkilde # noe som slipper ut mer karbon enn det tar opp # karbonkilden
2 # fossilt brensel # kull, olje og gass laget av gamle organismer # fossile brensler
2 # havforsuring # at pH i havet synker fordi havet tar opp CO₂ # havforsuringen
3 # tilbakekobling # at en virkning påvirker sin egen årsak # tilbakekoblingen
3 # permafrost # bakke som er frossen hele året # permafrosten
4 # karbonfangst # å skille ut CO₂ fra en skorstein eller fra lufta # karbonfangst og lagring
`,
  R: `
23 # Følg et karbonatom. Sett i rekkefølge. # CO₂ i lufta|Sukker i et blad|Protein i en larve|Døde rester i jorda|CO₂ fra bakterier # Bladet bygger det inn, larven spiser det, og nedbrytere slipper det ut igjen. # Hvordan kommer atomet inn i levende ting?
34 # Hvordan ble oljen i Nordsjøen til? # Alger og plankton døde og sank|De ble dekket av leire uten oksygen|Lagene ble tykke, og det ble varmere og høyere trykk|Restene ble til olje og gass|Oljen steg og ble fanget under tett berg # Det tok millioner av år. # Hva må skje før restene kan begraves?
`,
  S: [{ g: "123", sp: "Tar det CO₂ ut av lufta, eller sender det CO₂ til lufta?", k: ["Ut av lufta", "Til lufta"], hint: "Bygges karbonet inn i noe, eller brytes noe ned?", t: `
0 # alger som vokser i havet # fotosyntesen binder CO₂
0 # en ungskog som vokser # trærne bygger karbonet inn i ved
0 # korn som spirer og blir grønt # fotosyntesen binder CO₂
0 # CO₂ som løser seg i kaldt hav # havet tar opp gassen
1 # en ku som puster # celleånding
1 # en komposthaug # nedbrytere driver celleånding
1 # en skogbrann # karbonet i trærne blir til CO₂
1 # et kullkraftverk # fossilt karbon blir til CO₂
1 # en vulkan # karbon fra jordas indre kommer ut
1 # en myr som blir drenert # torva råtner når oksygen kommer til` },
  { g: "345", sp: "Hvordan virker tiltaket?", k: ["Mindre inn i lufta", "Mer ut av lufta"], hint: "Hindrer det utslipp, eller fjerner det CO₂ som alt er der?", t: `
0 # isolere hus så det trengs mindre fyring # utslippet blir mindre
0 # sykle i stedet for å kjøre # utslippet blir mindre
0 # la være å drenere en myr # karbonet blir liggende
0 # bytte kull med vindkraft # utslippet blir mindre
0 # kaste mindre mat # det må produseres mindre
1 # plante skog der det ikke var skog før # trærne tar opp CO₂
1 # suge CO₂ rett fra lufta og lagre den under bakken # gassen fjernes fra lufta
1 # få jorda til å lagre mer mold # planterester blir til et lager
1 # la tareskog vokse opp igjen # taren tar opp CO₂` }],
  X: [
    ["1234", 2.5, r => { const s = r.av(KTILTAK), side = r.hel(0, 1), l = s[1 + side], a = s[2 - side]; return r.sjanse(.5) ? { type: "valg", sp: `Tiltak: **${s[0]}**.\n\nHvilket utsagn er et argument **${side ? "mot" : "for"}**?`, svar: r.av(l), feil: [...a, "Tiltaket er omtalt i en rapport"], hint: "To av svarene er på den andre siden, og ett er ikke et argument.", losning: `Argumenter for: ${s[1].map(x => "«" + x + "»").join(" og ")}.\nArgumenter mot: ${s[2].map(x => "«" + x + "»").join(" og ")}.\nHva som veier tyngst, må du vurdere selv.` } : { type: "sorter", sp: `Tiltak: **${s[0]}**.\n\nSorter argumentene.`, kurver: ["For", "Mot"], ting: r.bland([...s[1].map(x => [x, 0]), ...s[2].map(x => [x, 1])]), hint: "Taler det for å gjøre det, eller for å la være?", losning: "Begge sider har gode argumenter. De fleste planer bruker flere tiltak samtidig." }; }],
    ["234", 3, r => { const f = r.hel(20, 90) * 10, a = Math.round(f * r.av([.4, .45, .5]) / 10) * 10, n = Math.round(f * r.av([.3, .4, .5, .6, .7]) / 10) * 10, net = f - a - n, sted = r.av(["En granskog", "En bjørkeskog", "Et jorde", "En myr", "En eng"]); const nett = net === 0 ? [f, a, n - 10, 10] : [f, a, n, net]; const k = r.sjanse(.45); return k ? { type: "valg", sp: `${sted} tar opp ${f} g karbon per m² i året i fotosyntesen. Plantene slipper ut ${a} g, og nedbryterne ${nett[2]} g. Hva er riktig?`, svar: nett[3] > 0 ? `Et sluk på ${nett[3]} g` : `En kilde på ${-nett[3]} g`, feil: [nett[3] > 0 ? `En kilde på ${nett[3]} g` : `Et sluk på ${-nett[3]} g`, `Et sluk på ${f} g`, `En kilde på ${a + nett[2]} g`], hint: "Regn ut det som går inn, minus det som går ut.", losning: `$${f} - ${a} - ${nett[2]} = ${nett[3]}$. ${nett[3] > 0 ? "Det går mest inn, så det er et sluk." : "Det går mest ut, så det er en kilde."}` } : { type: "tall", sp: `${sted} tar opp ${f} g karbon per m² i året i fotosyntesen. Plantene slipper ut ${a} g i celleåndingen, og nedbryterne slipper ut ${nett[2]} g. Hvor mye øker lageret per år? (Bruk minus hvis det minker.)`, svar: nett[3], enhet: "g/m²", hint: "Inn minus ut.", losning: `$${f} - ${a} - ${nett[2]} = ${nett[3]}$ g/m²` }; }],
    ["345", 3, (r, n) => { const c = r.hel(1, 20) * (n > 4 ? 12 : 3), co = c * 44 / 12, k = r.sjanse(.5); return k ? { type: "tall", sp: `Karbon har atommassen 12, og CO₂ har molekylmassen 44. Et tre har bundet ${c} kg karbon. Hvor mange kilo CO₂ har det tatt opp?`, svar: co, enhet: "kg", tol: .1, hint: "Hvert kilo karbon svarer til 44/12 kilo CO₂.", losning: `$${c} \\cdot \\frac{44}{12} = ${tall(co)}$ kg` } : { type: "tall", sp: `Karbon har atommassen 12, og CO₂ har molekylmassen 44. En bil slipper ut ${tall(co)} kg CO₂. Hvor mange kilo karbon var det i drivstoffet?`, svar: c, enhet: "kg", tol: .1, hint: "Hvert kilo CO₂ inneholder 12/44 kilo karbon.", losning: `$${tall(co)} \\cdot \\frac{12}{44} = ${c}$ kg` }; }],
    ["5", 2.5, r => { const u = r.hel(36, 44), p = r.av([45, 48, 50]), igjen = u * p / 100, ppm = avr(igjen / 7.8, 1); return { type: "tall", sp: `Tenk at menneskene slipper ut ${u} milliarder tonn CO₂ på et år, og at ${p} % blir igjen i lufta. 7,8 milliarder tonn CO₂ gir 1 ppm mer. Hvor mange ppm øker CO₂ i lufta det året? Svar med én desimal.`, svar: ppm, tol: .06, enhet: "ppm", hint: "Finn først hvor mye som blir igjen.", losning: `$${u} \\cdot ${tall(p / 100)} = ${tall(avr(igjen, 2))}$ milliarder tonn. $\\frac{${tall(avr(igjen, 2))}}{7{,}8} \\approx ${tall(ppm)}$ ppm` }; }]
  ],
  rask: `
Tar CO₂ ut av lufta # fotosyntese # celleånding|brann|råtning
Tar opp mer enn det avgir # sluk # kilde|filter|lager
Avgir mer enn det tar opp # kilde # sluk|filter|lager
CO₂ i havet gir # lavere pH # høyere pH|mer salt|mer oksygen
CO₂ før 1750 # 280 ppm # 425 ppm|100 ppm|1000 ppm
CO₂ rundt 2025 # 425 ppm # 280 ppm|1000 ppm|42 ppm
Største lager av disse # havet # lufta|plantene|jorda
12 kg karbon gir # 44 kg CO₂ # 12 kg CO₂|32 kg CO₂|24 kg CO₂
Karbon i våt myr # torv # olje|kalk|leire
`
});

const NPROS = [["nitrogenfiksering", "N₂ → ammonium", "bakterier i rotknoller og jord"], ["ammonifikasjon", "protein i døde rester → ammonium", "sopp og bakterier"], ["nitrifikasjon", "ammonium → nitritt → nitrat", "bakterier som trenger oksygen"], ["denitrifikasjon", "nitrat → N₂", "bakterier uten oksygen"], ["opptak i røtter", "nitrat i jorda → protein i planten", "planter"]];
bio({
  id: "nitrogen", navn: "Nitrogen og fosfor", ikon: "🌱", om: "Bakteriene som gjør nitrogen brukbart, og hva som skjer når det blir for mye.", tema: "om nitrogen og fosfor",
  forklar: () => [
    { t: "78 % av lufta du puster inn, er nitrogen. Likevel kan en plante stå midt i den og ha *mangel* på nitrogen. Hvorfor? I N₂ sitter de to atomene sammen med en trippelbinding, og nesten ingen levende ting kan bryte den. Uten nitrogen blir det verken protein, DNA eller klorofyll." },
    { t: "Trykk på delene, og følg nitrogenet rundt. Det er **bakterier** som gjør nesten alle jobbene. Prøv å finne ut hvilke som gir plantene nitrogen, og hvilke som tar det fra dem.", f: F.bilde("nitrogenkretslop", { utforsk: true }) },
    { t: "**De fem stegene:**\n**Fiksering:** N₂ → ammonium\n**Opptak:** plantene bygger protein og DNA\n**Ammonifikasjon:** døde rester → ammonium\n**Nitrifikasjon:** ammonium → nitritt → nitrat (krever oksygen)\n**Denitrifikasjon:** nitrat → N₂ (uten oksygen)", f: F.tabell([["Form", "Formel"], ["nitrogengass", "N₂"], ["ammonium", "NH₄⁺"], ["nitritt", "NO₂⁻"], ["nitrat", "NO₃⁻"], ["lystgass", "N₂O"]]) },
    { t: "**Samarbeid:** Kløver og erter har **rotknoller** med bakterier. Planten gir sukker, bakteriene gir ammonium. Derfor kan kløver i enga erstatte noe av gjødselen. Bøtter man jorda med vann, forsvinner oksygenet, og bakteriene som driver denitrifikasjon, stjeler nitrogenet." },
    { t: "**Fosfor** er annerledes: Det finnes ingen gass i kretsløpet. Fosfat kommer fra berg som forvitrer, og ender på havbunnen. Det tar millioner av år før det er land igjen. Derfor er fosfor ofte det som begrenser veksten i **ferskvann**, mens nitrogen ofte gjør det i **havet**.", f: F.bilde("fosforkretslop", { navn: ["forv", "opp", "ren", "sed"] }) },
    { t: "**Hva har vi gjort?** I fabrikker gjør vi N₂ om til gjødsel (Haber–Bosch-metoden). Forskere regner med at omtrent halvparten av menneskene i verden får mat som er avhengig av slik gjødsel. Samtidig renner noe av den ut i vann, og noe blir til **lystgass**, en klimagass som varmer omtrent 270 ganger så mye som CO₂ per kilo over hundre år." },
    { t: "**Eutrofiering** er at vannet får for mye næring: Alger blomstrer → lyset stenges ute → algene dør og synker → bakterier bryter dem ned og **bruker opp oksygenet** → fisk og bunndyr dør eller flykter. Det er altså nedbrytingen som bruker opp det meste av oksygenet, ikke algene selv.", f: F.flyt(["Mye næring", "Algene blomstrer", "Algene dør og synker", "Bakterier bruker oksygenet", "Bunndyr dør"], { ring: false }) },
    { t: "**Tiltak og avveininger:** Gjødsle etter målinger, dekke jorda med planter om vinteren (fangvekster), lage våtmark der denitrifikasjonen fjerner nitrat, og rense avløp. **Husk:** **nitrifikasjon** lager nitrat, **denitrifikasjon** fjerner det. **Vanlig feil:** å tro at planter tar opp N₂ gjennom bladene." }
  ],
  fig: { lys: () => F.tabell([["Forsøk", "Algevekst"], ["bare vann", "1,0"], ["+ nitrat", "1,1"], ["+ fosfat", "4,6"], ["+ begge", "6,8"]]), dyp: () => F.tabell([["Dyp", "Mai", "September"], ["1 m", "11 mg/L", "10 mg/L"], ["10 m", "11 mg/L", "6 mg/L"], ["20 m", "10 mg/L", "0,8 mg/L"]]) },
  D: [{ g: "12345", b: "nitrogenkretslop", k: { luft: "N₂, som de fleste planter ikke kan bruke", fiks: "N₂ blir til ammonium, blant annet i rotknoller", ned: "Proteiner i døde rester blir til ammonium", nitri: "Ammonium blir til nitrat når det er oksygen", opp: "Røttene henter nitrat og ammonium til protein og DNA", deni: "Nitrat blir til N₂ når det mangler oksygen", dyr: "Får nitrogen fra protein i maten" } }, { g: "345", b: "fosforkretslop", k: { forv: "Løser fosfat ut av berg", jord: "Her finnes fosfor som fosfat, aldri som gass", ren: "Tar med fosfat til innsjøer og hav", sed: "Fosfat blir til bergart på havbunnen", hev: "Bringer gammel havbunn opp på land igjen" } }],
  Q: `
1 # Hvorfor kan ikke planter bruke nitrogenet i lufta direkte? # Bindingen mellom atomene i N₂ er for sterk # Det er for lite nitrogen i lufta ~ 78 % av lufta er nitrogen.|Nitrogen er giftig|Bladene er for små # Bare noen bakterier og arkeer har enzymet som bryter trippelbindingen. # Hva holder de to atomene sammen?
1 # Hvem driver **nitrogenfiksering** i naturen? # Bakterier # Meitemark|Trær uten hjelp|Rovdyr # Noen lever fritt i jorda, andre i rotknoller. Lyn binder også litt nitrogen. # Hvem lever i rotknollene?
12 # Hva bruker plantene nitrogen til? # Protein, DNA og klorofyll # Sukker og stivelse ~ De har bare karbon, hydrogen og oksygen.|Bare vann|Cellulose # Aminosyrer, baser i DNA og klorofyll inneholder alle nitrogen. Mangel gir gule blader. # Hvilke stoffer inneholder N?
2 # Hva gjør bakteriene i **nitrifikasjonen**? # Ammonium om til nitrat # Nitrat om til N₂ ~ Det er denitrifikasjon.|N₂ om til ammonium ~ Det er fiksering.|Protein om til ammonium ~ Det er ammonifikasjon. # Det skjer i to steg, med nitritt imellom, og krever oksygen. # Hva er sluttstoffet i navnet?
2 # Hvilken prosess **fjerner** nitrogen fra jorda og sender det til lufta? # Denitrifikasjon # Nitrifikasjon|Ammonifikasjon|Nitrogenfiksering # Bakterier i jord uten oksygen bruker nitrat i stedet for oksygen, og N₂ slipper ut. # «De» betyr å ta bort.
2 # Hvordan skiller fosforkretsløpet seg fra nitrogenkretsløpet? # Det har ingen gass # Det går mye raskere|Det trenger ingen levende organismer|Det finnes bare i havet # Fosfor følger berg, jord, vann og levende ting. Støv i lufta kan frakte litt. # Kan du puste inn fosfor som gass?
23 # Hvorfor dør fisk når en innsjø får for mye næring? # Bakterier bruker opp oksygenet når algene brytes ned # Algene spiser fisken|Fisken får for mye mat|Næringen kveler fisken direkte # Døde alger synker, og nedbryterne bruker oksygenet i dypet. # Hva trenger bakteriene når de bryter ned?
3 # Hvilket næringsstoff **begrenser** algeveksten i denne innsjøen? # Fosfat # Nitrat|Begge like mye|Ingen av dem # Nitrat alene gir nesten ingen vekst, men fosfat alene gir stor vekst. Slik er det ofte i ferskvann. # Hva skjedde da stoffene ble tilsatt hver for seg? # lys
3 # Tabellen viser oksygen i en fjord. Hva er den mest sannsynlige forklaringen på tallet fra 20 meter i september? # Nedbryting av alger har brukt opp oksygenet der nede # Algene lager mindre oksygen på bunnen om våren|Fisken har pustet inn alt på 1 meter|Vannet på bunnen er blandet godt # Lagdelt vann blandes lite om sommeren, så nytt oksygen når ikke ned. # Hva synker til bunns gjennom sommeren? # dyp
3 # En bonde pløyer ned kløver før det sås korn. Hvorfor? # Kløverens protein blir til ammonium og nitrat for kornet # Kløveren gjør jorda surere, og det liker korn|Kløver stopper all nedbryting|Kløverfrøene blir til korn # Rotknollene har bundet nitrogen, og nedbryterne frigjør det. Det kalles grønngjødsling. # Hva har bakteriene i rotknollene laget?
34 # Hvorfor mister vannmettet jord ofte nitrogen? # Uten oksygen gjør bakterier nitrat om til N₂ og lystgass # Vannet gjør nitrat om til fosfat|Plantene tar opp mer nitrat enn før|Meitemarken tar med seg nitrogenet # God drenering og luftig jord gir mindre denitrifikasjon. I våtmark kan den samme prosessen være til nytte, fordi den renser vannet. # Hvilke bakterier trives uten oksygen?
4 # Hvorfor blir nitrat lettere vasket ut av jorda enn ammonium? # Nitrat er negativt og blir ikke holdt fast av leire # Nitrat er tyngre enn vann|Ammonium er en gass|Nitrat løses ikke i vann # Leire og mold har negativ ladning og holder på positive ioner som NH₄⁺. Like ladninger frastøter hverandre. # Hvilken ladning har de to ionene?
4 # Hva er en **ulempe** med å lage våtmark for å fjerne nitrat fra bekken? # Den tar plass fra dyrket mark, og litt lystgass kan slippe ut # Nitraten blir til fosfat|Det blir færre fugler|Vannet blir saltere # Fordelene er renere vann, flomdemping og leveområder. Avveiningen avhenger av stedet. # Hva kunne arealet ellers vært brukt til?
4 # Lyngheier og myrer er tilpasset lite næring. Hva skjer når nitrogen faller ned med regnet fra biler og husdyr langt unna? # Gress tar over for de nøysomme artene # Alle artene øker like mye|Ingenting, for nitrogen betyr ikke noe der|Myrene tørker opp # Arter som vokser raskt med mye næring, skygger ut de andre. Mer næring kan gi *mindre* mangfold. # Hvem vinner når det plutselig er nok næring?
45 # Et renseanlegg lar vannet gå først gjennom en tank **med** luft og så en **uten**. Hvorfor? # Først blir ammonium til nitrat, så blir nitrat til N₂ # Først dør bakteriene, så drikkes vannet|Først fjernes N₂, så fosfor|Først blir nitrat til ammonium, så til protein # Nitrifikasjon trenger oksygen, og denitrifikasjon trenger at det mangler. # Hvilken prosess krever oksygen?
5 # Kan oppdrett av blåskjell redusere eutrofiering i en fjord? # Ja, skjellene siler ut alger, og næringen fjernes når de høstes # Ja, for skjell lager oksygen|Nei, for skjell spiser ikke alger|Nei, for skjell slipper ut fosfor i lufta # Nitrogen og fosfor i skjellene blir tatt ut av vannet. Under anlegget kan det samle seg avføring, så plasseringen betyr mye. # Hvor havner næringen når skjellene tas på land?
5 # To like jorder får like mye gjødsel. Det ene får alt om høsten, det andre om våren når kornet vokser. Hva venter du? # Mest avrenning fra det som ble gjødslet om høsten # Mest avrenning fra det som ble gjødslet om våren|Likt, for mengden er lik|Ingen avrenning fra noen av dem # Om høsten er det ingen planter som tar opp nitraten, og regnet vasker den ut. # Hvem tar opp nitraten på hver årstid?
`,
  P: `
12 # De fleste planter får nitrogen gjennom røttene. # Plantene tar opp nitrogengass gjennom bladene.
12 # Nitrifikasjon krever oksygen. # Nitrifikasjon skjer bare uten oksygen.
23 # Fosfor har ingen gass i kretsløpet sitt. # Fosfor kommer til plantene fra lufta.
23 # Ved eutrofiering er det nedbrytingen som bruker opp oksygenet. # Ved eutrofiering bruker levende alger opp oksygenet om dagen.
34 # Mer næring kan gi færre arter. # Mer næring gir alltid flere arter.
34 # Denitrifikasjon kan være nyttig i et renseanlegg. # Denitrifikasjon er alltid skadelig.
45 # Lystgass er en sterk klimagass. # Lystgass er det samme som nitrogengass og påvirker ikke klimaet.
`,
  B: `
1 # nitrogenfiksering # å gjøre N₂ om til ammonium # nitrogenfikseringen
2 # nitrifikasjon # å gjøre ammonium om til nitrat # nitrifikasjonen
2 # denitrifikasjon # å gjøre nitrat om til nitrogengass # denitrifikasjonen
2 # ammonifikasjon # å gjøre protein i døde rester om til ammonium # ammonifikasjonen
2 # eutrofiering # at vannet får for mye næring # overgjødsling
3 # rotknoll # utvekst på røtter der bakterier binder nitrogen # rotknoller
3 # begrensende faktor # det stoffet det er minst av i forhold til behovet
4 # fangvekst # plante som tar opp næring etter at hovedveksten er høstet # fangvekster
`,
  R: `
12 # Hva skjer ved eutrofiering? Sett i rekkefølge. # Næring renner ut i vannet|Algene blomstrer|Algene dør og synker|Bakterier bryter dem ned og bruker oksygen|Fisk og bunndyr mangler oksygen # Næringen kommer først og oksygenmangelen sist. # Hva starter det hele?
345 # Følg et nitrogenatom fra lufta og tilbake. # N₂ i lufta|Ammonium i en rotknoll|Protein i kløver|Protein i en ku|Ammonium fra nedbrytingen av møkk|Nitrat etter nitrifikasjon|N₂ etter denitrifikasjon # Bakterier er med i fire av overgangene. # Hvordan kommer atomet inn i levende ting?
`,
  A: `
12 # Koble prosessen til det den gjør. # nitrogenfiksering = N₂ blir til ammonium|nitrifikasjon = ammonium blir til nitrat|denitrifikasjon = nitrat blir til N₂|ammonifikasjon = døde rester blir til ammonium|opptak = nitrat blir til protein i planten #
`,
  S: [{ g: "2345", sp: "Gir det mer eller mindre nitrogen som planter kan bruke i jorda?", k: ["Mer", "Mindre"], hint: "Kommer det til nitrat eller ammonium, eller blir det borte?", t: `
0 # kløver med rotknoller # bakteriene binder N₂
0 # lynnedslag # litt nitrogen blir bundet og regner ned
0 # nedbryting av en død meitemark # protein blir til ammonium
0 # husdyrgjødsel på åkeren # den inneholder ammonium og organisk nitrogen
0 # kunstgjødsel # den inneholder nitrat og ammonium
1 # denitrifikasjon i våt jord # nitrat blir til N₂
1 # kraftig regn på bar åker # nitraten vaskes ut
1 # korn som høstes og kjøres bort # nitrogenet i proteinet følger med
1 # ammoniakk som fordamper fra møkk # nitrogenet går til lufta` }],
  X: [
    ["123", 2.5, r => { const p = r.av(NPROS), k = r.hel(0, 2), andre = r.trekk(NPROS.filter(x => x !== p), 3); return k === 0 ? { type: "valg", sp: `Hva heter prosessen **${p[1]}**?`, svar: stor(p[0]), feil: andre.map(x => stor(x[0])), hint: "Hvilket stoff blir det til?", losning: `${stor(p[0])}: ${p[1]}. Utføres av ${p[2]}.` } : k === 1 ? { type: "valg", sp: `Hva skjer i **${p[0]}**?`.replace("i **opptak i røtter**", "ved **opptak i røtter**"), svar: stor(p[1]), feil: andre.map(x => stor(x[1])), hint: "Hvilket stoff er det til slutt?", losning: `${stor(p[0])}: ${p[1]}. Utføres av ${p[2]}.` } : { type: "valg", sp: `Hvem står for **${p[1]}**? Velg det som passer best.`, svar: stor(p[2]), feil: andre.filter(x => x[2] !== p[2]).map(x => stor(x[2])), hint: "Tenk på om prosessen trenger oksygen.", losning: `Det er ${p[0]}, og den utføres av ${p[2]}.` }; }],
    ["234", 3.5, r => { const g = r.hel(10, 20) * 10, f = r.hel(1, 6) * 5, h = Math.round(g * r.av([.5, .55, .6, .65]) / 5) * 5, d = r.hel(2, 6) * 5, ut = r.hel(2, 8) * 5, rest = g + f - h - d - ut, k = r.sjanse(.4); return k ? { type: "tall", sp: `En åker får ${g} kg nitrogen per hektar. Avlingen tar med seg ${h} kg. Hvor mange prosent av gjødselen ble utnyttet? Rund av til helt tall.`, svar: Math.round(h / g * 100), tol: .6, enhet: "%", hint: "Del det avlingen tok, på det som ble tilført.", losning: `$\\frac{${h}}{${g}} \\approx ${Math.round(h / g * 100)}$ %. Resten kan bli i jorda, renne ut eller bli til gass.` } : { type: "tall", sp: "Tabellen viser nitrogenet på en åker et år (kg per hektar). Hvor mye **endrer** lageret i jorda seg? Bruk minus hvis det minker.", fig: F.tabell([["", "kg N"], ["gjødsel inn", "" + g], ["fiksering inn", "" + f], ["avling ut", "" + h], ["denitrifikasjon ut", "" + d], ["utvasking ut", "" + ut]]), svar: rest, enhet: "kg", hint: "Legg sammen det som kommer inn, og trekk fra det som går ut.", losning: `$${g} + ${f} - ${h} - ${d} - ${ut} = ${rest}$ kg per hektar` }; }],
    ["45", 3.5, r => { const P = r.hel(1, 9), forhold = r.av([4, 6, 8, 10, 24, 30, 40]), N = P * forhold; const k = r.sjanse(.6); return k ? { type: "valg", sp: `Alger trenger omtrent 16 nitrogenatomer for hvert fosforatom. I en vannprøve er det ${N} µmol/L nitrogen og ${P} µmol/L fosfor. Hva begrenser algeveksten trolig?`, valg: ["Nitrogen", "Fosfor", "Begge er akkurat passe", "Karbon"], svar: forhold < 16 ? "Nitrogen" : "Fosfor", hint: `Regn ut ${N} : ${P}, og sammenlign med 16.`, losning: `$${N} : ${P} = ${forhold}$. Det er ${forhold < 16 ? "mindre enn 16, så det er for lite nitrogen i forhold til fosfor" : "mer enn 16, så det er for lite fosfor i forhold til nitrogen"}.` } : { type: "tall", sp: `Alger trenger 16 nitrogenatomer for hvert fosforatom. Et utslipp gir ${P * 10} mol fosfor til en fjord der fosfor begrenser veksten. Hvor mange mol nitrogen kan algene da bruke i tillegg?`, svar: P * 160, enhet: "mol", hint: "Gang med 16.", losning: `$${P * 10} \\cdot 16 = ${tall(P * 160)}$ mol. Derfor kan små utslipp av fosfor gi mye alger.` }; }]
  ],
  rask: `
N₂ → ammonium # fiksering # nitrifikasjon|opptak|avrenning
Ammonium → nitrat # nitrifikasjon # fiksering|opptak|gjæring
Nitrat → N₂ # denitrifikasjon # fiksering|opptak|avrenning
Nitrogen i lufta # 78 % # 21 %|0,04 %|50 %
Har rotknoller # kløver # gran|bygg|mose
Uten gass i kretsløpet # fosfor # nitrogen|karbon|oksygen
For mye næring i vann # eutrofiering # forsuring|suksesjon|drift
Begrenser ofte i ferskvann # fosfor # nitrogen|karbon|jern
Klimagass fra gjødsel # lystgass # ozon|oksygen|argon
`
});
}
