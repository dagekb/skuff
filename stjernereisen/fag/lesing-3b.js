/* Stjernereisen: lesing, 3. trinn, del 2: ferdighetene som kom til da planen ble laget. Hjelperne er de samme som i lesing-3.js. */
{
/* ---------- Hjelpere ---------- */
// Utsnitt av en liste som er ordnet fra lett til vanskelig
const vindu = (l, n, b = .4) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(4, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
// En hel setning med fargede ord på én linje: setn(["Er is ", ["varm", "rod"], "?"])
const setn = (d, s = 30) => { const l = d.map(x => Array.isArray(x) ? x : [x]), b = Math.max(180, l.map(x => x[0]).join("").length * s * .58 + 20); return F.svg(b, s * 1.5, `<text x="${rd(b / 2)}" y="${rd(s * 1.05)}" font-size="${s}" font-weight="800" text-anchor="middle" style="white-space:pre">${l.map(([t, f]) => `<tspan fill="${f ? FARGE[f] : "var(--ink)"}">${escT(t)}</tspan>`).join("")}</text>`, { maks: b }); };
const storT = (t, s = 30) => `<div style="font-size:${s}px;font-weight:800;line-height:1.35;text-align:center;max-width:480px">${T(t)}</div>`;
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^(Emma|Marius|Per|Jonas) /.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const andre = (r, l, n, ikke = () => false) => r.bland(l).filter(x => !ikke(x)).slice(0, n);
const deler = t => t.split("|");
// Deler en tekst i linjer
const bryt = (t, m) => { const ut = [""]; String(t).split(" ").forEach(o => { const l = ut[ut.length - 1]; if (l && (l + " " + o).length > m) ut.push(o); else ut[ut.length - 1] = l ? l + " " + o : o; }); return ut; };
const erE = t => /\p{Extended_Pictographic}|\u20e3/u.test(t);
// Kort med bilde og ord på rad: [["🏠", ["h", ["us", "rod"]]], "→", …]. Ordet kan ha farge på deler.
const kort = (l, { d = .1, p = .55, s = 27 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 64, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; }
    const [e, o] = k, dl = (Array.isArray(o) ? o : [o || ""]).map(q => Array.isArray(q) ? q : [q]), lengde = dl.reduce((a, q) => a + q[0].length, 0), w = Math.max(84, lengde * s * .6 + 18);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${o ? 116 : 84}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (erE(e) ? `<text x="${rd(x + w / 2)}" y="63" font-size="48" text-anchor="middle">${e}</text>` : F.tx(x + w / 2, 64, e, { s: 46, f: "lilla" })) + (o ? `<text x="${rd(x + w / 2)}" y="104" font-size="${s}" font-weight="800" text-anchor="middle">${dl.map(([t, f]) => `<tspan fill="${fv(f)}">${escT(t)}</tspan>`).join("")}</text>` : ""), d + i * p); x += w + 10;
  });
  return F.svg(x, l.some(k => typeof k !== "string" && k[1]) ? 126 : 94, ut, { maks: Math.min(560, x * 1.15) });
};
// Snakkebobler: [["🐻", "tekst"], …]. Annenhver står til høyre, som i en tegneserie.
const snakk = (l, { d = .1, p = 1.1, m = 27 } = {}) => {
  let y = 6, ut = "";
  l.forEach(([e, t], i) => {
    const li = bryt(t, m), h = li.length * 22 + 18, w = Math.max(60, Math.max(...li.map(q => [...q].reduce((s, c) => s + (/[mwæMW]/.test(c) ? 1.5 : /[ijlt.,!' ]/.test(c) ? .6 : 1), 0))) * 10.2 + 26), hoyre = i % 2, bx = hoyre ? 308 - w : 72, H = Math.max(h, 52);
    ut += A.inn(`<text x="${hoyre ? 344 : 34}" y="${y + H / 2 + 16}" font-size="46" text-anchor="middle">${e}</text><path d="M${hoyre ? 306 : 74} ${y + H / 2 - 7}l${hoyre ? 14 : -14} 9 ${hoyre ? -14 : 14} 7z" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${rd(bx)}" y="${rd(y + (H - h) / 2)}" width="${rd(w)}" height="${h}" rx="15" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + li.map((q, j) => F.tx(bx + w / 2, y + (H - h) / 2 + 24 + j * 22, q, { s: 18, v: 600 })).join(""), d + i * p); y += H + 12;
  });
  const B = l.length > 1 ? 380 : Math.min(380, 90 + Math.max(...bryt(l[0][1], m).map(q => q.length)) * 10.4); return F.svg(B, y, ut, { maks: B * 1.2 });
};
// En bokside der noen setninger får gul strek etter tur: ["vanlig", ["merket"], …]
// Omtrentlig bredde på fet tekst i størrelse 17,5, så merkingen dekker hele ordet
const bokb = t => [...t].reduce((s, c) => s + (/[mwMW]/.test(c) ? 16 : /[iljI.,:;!'|]/.test(c) ? 5.4 : /[frt ()«»-]/.test(c) ? 7 : /[A-ZÆØÅæ]/.test(c) ? 12.8 : 10.2), 14);
const side = (l, { d = .5, p = 1.1, tittel, m = 35 } = {}) => {
  let y = tittel ? 48 : 22, ut = tittel ? F.tx(20, 32, tittel, { s: 20, a: "start", v: 800 }) : "", k = 0;
  l.forEach(q => { const mk = Array.isArray(q), li = bryt(mk ? q[0] : q, m); li.forEach(t => { if (mk) ut += A.voks(`<rect x="14" y="${y - 3}" width="${Math.min(334, bokb(t))}" height="23" rx="6" fill="#ffd23f" opacity=".75"/>`, "hoyre", d + k * p, .6); ut += `<text x="20" y="${y + 14}" font-size="17.5" font-weight="${mk ? 800 : 600}" fill="${mk ? "#1d1a2f" : "var(--ink)"}">${escT(t)}</text>`; y += 25; }); if (mk) k++; y += 3; });
  return F.svg(360, y + 10, `<rect x="4" y="4" width="352" height="${y + 2}" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + ut, { maks: 460 });
};

// Tekstbank i kortform: «## Tittel | bilde | nivå 1–5», så teksten, så én linje per spørsmål: «V: spørsmål | svar | feil | feil // løsning // hint». Har spørsmålet eget hint, må man tenke selv.
// V valg · J ja/nei · R rekkefølge · F flere riktige (riktig | riktig || feil) · P par (a = b) · S sorter (kurv: ting; ting) · U fyll inn [riktig/feil], ny linje med ¶ · M trykk på setningen (* foran den riktige) · T skriv svaret
const dl = (s, t) => String(s).split(t).map(x => x.trim());
const LESQ = {
  V: ([sp, svar, ...feil]) => ({ type: "valg", sp, svar, feil }), J: ([sp, svar]) => ({ type: "valg", sp, valg: ["Ja", "Nei"], svar }), R: ([sp, ...svar]) => ({ type: "rekke", sp, svar }),
  F: ([sp, ...l]) => { const [a, b] = dl(l.join("|"), "||"); return { type: "flervalg", sp, riktige: dl(a, "|").filter(Boolean), feil: dl(b, "|").filter(Boolean) }; }, P: ([sp, ...l]) => ({ type: "par", sp, par: l.map(x => dl(x, " = ")) }),
  S: ([sp, ...l]) => ({ type: "sorter", sp, kurver: l.map(x => dl(x, ": ")[0]), ting: l.flatMap((x, i) => dl(x.slice(x.indexOf(": ") + 2), ";").map(t => [t, i])) }), U: ([sp, tekst]) => ({ type: "fyll", sp, tekst: tekst.replace(/ ¶ /g, "\n").replace(/\[[^\]]+\]/g, m => m.replace(/\//g, "|")) }),
  M: ([sp, ...l]) => ({ type: "merk", sp, biter: l.map(x => x.replace(/^\*(?!\*)/, "")), svar: l.flatMap((x, i) => /^\*(?!\*)/.test(x) ? [i] : []) }), T: ([sp, ...svar]) => ({ type: "tekst", sp, svar, haand: false })
};
const HINT = { V: "Les teksten en gang til. Let etter ord fra spørsmålet.", J: "Finn stedet i teksten der det står.", R: "Følg teksten ovenfra. Hva kommer aller først?", F: "Det er flere enn ett riktig svar.", P: "Begynn med det du er sikrest på.", S: "Ta ett kort om gangen, og se etter i teksten.", U: "Les hele setningen med ordet på plass.", M: "Les én setning om gangen, og tenk på spørsmålet.", T: "Svaret er et ord som står i teksten." };
const tekster = s => s.trim().split(/\n(?=## )/).map(b => { const l = b.split("\n"), [t, e, niv] = dl(l[0].slice(3), "|"), k = l.findIndex(x => /^[VJRFPSUMT]: /.test(x)); return { t, e, niv: +niv || 3, x: l.slice(1, k).join("\n").trim(), sp: l.slice(k).filter(Boolean).map(q => { const [a, losning, hint] = dl(q.slice(3), " // "); return { ...LESQ[q[0]](q[0] === "F" ? a.split(/ \| (.*)/s) : dl(a, " | ")), losning, hint: hint || HINT[q[0]] }; }) }; }).sort((a, b) => a.niv - b.niv);
const VANLIG = new Set(Object.values(HINT));
// En tekst på riktig nivå. Lett: mest det som står i teksten. Vanskelig: mest det man må tenke seg til.
const lesG = (l, n, r, { maks = n > 4 ? 5 : 4, b = .45, fig } = {}) => { const t = r.av(vindu(l, n, b)), tenk = q => q.hint && !VANLIG.has(q.hint), a = r.bland(t.sp.filter(tenk)), c = r.bland(t.sp.filter(q => !tenk(q))), valgt = new Set([...a.slice(0, [1, 1, 2, 3, 4][n - 1]), ...c, ...a].slice(0, 99)), ut = [...valgt].slice(0, maks); return { passasje: { tittel: t.t, tekst: t.x, fig: fig ? fig(t) : t.f ? t.f() : t.e ? em(t.e) : undefined }, deler: t.sp.filter(q => ut.includes(q)) }; };
const linjer = t => t.split("\n").map(s => s.split("|"));
const L3a = s => s.split(";");

/* ---------- Små ord som styrer ---------- */
// Tekst|spørsmål|svar|feil|feil|det lille ordet
const SM3 = linjer(`Alle unntatt Per fikk is.|Hvem fikk ikke is?|Per|Alle|Ingen|unntatt
Hunden er ikke farlig.|Er hunden farlig?|Nei|Ja|Det står ikke|ikke
Mina vasket hendene før hun spiste.|Hva gjorde Mina først?|Vasket hendene|Spiste|Begge på én gang|før
Etter at vi hadde badet, spiste vi vafler.|Hva gjorde vi først?|Badet|Spiste vafler|Stekte vafler|etter
Bare Noor kunne danse baklengs.|Hvor mange kunne danse baklengs?|Én|Alle|Ingen|bare
Ali rakk nesten bussen.|Kom Ali med bussen?|Nei|Ja|Ja, akkurat i tide|nesten
Vi spiser alltid pannekaker på lørdag.|Hvor ofte spiser vi pannekaker på lørdag?|Hver gang|Av og til|Aldri|alltid
Bestemor går ut uten paraply.|Hva har ikke bestemor med seg?|Paraply|Sko|Veska|uten
Leo ville bade, men vannet var for kaldt.|Badet Leo?|Nei|Ja|Ja, lenge|men
Hvis det regner, blir vi inne.|Det skinner sol hele dagen. Hva gjør vi nok?|Går ut|Blir inne|Venter på regnet|hvis
Per sang mens han vasket opp.|Når sang Per?|Samtidig som han vasket opp|Før oppvasken|Etter oppvasken|mens
Katten sover fortsatt.|Sov katten for litt siden?|Ja|Nei|Det kan vi ikke vite|fortsatt
Ella har allerede gjort leksene.|Må Ella gjøre leksene i kveld?|Nei, de er gjort|Ja, alle sammen|Ja, halvparten|allerede
Selv om det snødde, syklet Omar til skolen.|Stoppet snøen Omar?|Nei|Ja|Ja, men bare litt|selv om
Verken Ida eller Jens likte suppa.|Hvem likte suppa?|Ingen av dem|Bare Ida|Begge to|verken
Både Hana og Tor kan svømme.|Hvem kan svømme?|Begge to|Bare Hana|Ingen av dem|både
Pappa ringte for at vi skulle slippe å vente.|Hvorfor ringte pappa?|Så vi ikke måtte vente|Så vi måtte vente lenger|Fordi vi hadde ventet|for at
Butikken er åpen til klokka åtte.|Klokka er ni. Er butikken åpen?|Nei|Ja|Ja, en time til|til
Vi dro ikke før gjestene kom.|Når dro vi?|Etter at gjestene kom|Før gjestene kom|Vi dro aldri|ikke før
Hun løp fort, enda hun hadde vondt i foten.|Hva er rart her?|At hun løp fort med vond fot|At hun hadde en fot|At hun hadde vondt|enda
Det tok minst en time.|Hvor lang tid kan det ha tatt?|To timer|Tjue minutter|Fem minutter|minst
Du kan ta høyst to boller.|Hvor mange boller kan du ta?|En eller to|To eller flere|Minst tre|høyst
Ingen andre enn Yusuf visste svaret.|Hvem visste svaret?|Bare Yusuf|Alle unntatt Yusuf|Ingen|ingen andre enn
Jeg tar med jakke i tilfelle det blir kaldt.|Vet jeg at det blir kaldt?|Nei, men det kan bli det|Ja, det er helt sikkert|Nei, det blir varmt|i tilfelle
Vi gikk til tross for at det blåste.|Hva gjorde vi da det blåste?|Gikk likevel|Ble hjemme|Ventet til det stilnet|til tross for`);
// Betyr de to setningene det samme?
const LIKT3 = linjer(`Jeg spiste før jeg badet.|Jeg badet før jeg spiste.|n|Rekkefølgen er byttet om.
Ida kom etter Jens.|Jens kom før Ida.|j|Begge sier at Jens kom først.
Alle fikk kake.|Ingen gikk hjem uten kake.|j|Var det ingen som manglet kake, må alle ha fått.
Bare Ola kan svømme.|Ola kan bare svømme.|n|I den første er Ola den eneste som kan svømme. I den andre er svømming det eneste Ola kan.
Boka er nesten ny.|Boka er helt ny.|n|«Nesten» betyr ikke helt.
Hun lo mens hun leste.|Hun leste og lo samtidig.|j|«Mens» betyr på samme tid.
Han er like høy som meg.|Vi er like høye.|j|Begge sier at vi er like høye.
Jeg vil ikke sove.|Jeg vil være våken.|j|Å ikke sove er å være våken.
Vi går hvis det blir sol.|Vi går selv om det blir regn.|n|I den første går vi bare når det er sol.
Døra var ikke lukket.|Døra var åpen.|j|En dør som ikke er lukket, er åpen.
Hun kommer alltid for sent.|Hun kommer av og til for sent.|n|«Alltid» er hver gang. «Av og til» er bare noen ganger.
Alle unntatt Sara lo.|Sara lo ikke, men det gjorde de andre.|j|«Unntatt» betyr at Sara ikke er med.
Han hadde minst ti kroner.|Han hadde høyst ti kroner.|n|«Minst» er ti eller mer. «Høyst» er ti eller mindre.
Kampen er ikke over ennå.|Kampen varer fortsatt.|j|Begge sier at de spiller videre.
Vi venter til mamma kommer.|Vi går ikke før mamma kommer.|j|Begge sier at vi blir stående helt til mamma er der.
Det er ikke lett.|Det er lett.|n|Ordet «ikke» snur hele meningen.`);
// Rekkefølgen i setningen er ikke alltid rekkefølgen det skjedde i
const REK3 = linjer(`Før Ali la seg, pusset han tennene. Etterpå leste han i senga.|Ali pusset tennene.|Ali la seg.|Ali leste.
Etter at Ida hadde matet hunden, tok hun på seg støvler. Hun gikk ikke ut før hun hadde funnet båndet.|Ida matet hunden.|Ida tok på seg støvler.|Ida fant båndet.|Ida gikk ut.
Vi spiste is da vi kom til stranda. Før det hadde vi syklet i en time. Til slutt badet vi.|Vi syklet.|Vi spiste is.|Vi badet.
Før kampen begynte, varmet laget opp. Dommeren blåste i fløyta. Men aller først måtte noen finne ballen.|Noen fant ballen.|Laget varmet opp.|Dommeren blåste i fløyta.
Omar tok ut kaka etter at klokka ringte. Mens den ble kald, vasket han bollen. Så pyntet han den med bær.|Klokka ringte.|Omar tok ut kaka.|Omar vasket bollen.|Omar pyntet kaka.
Lea ringte på døra. Da hadde hun allerede plukket en bukett. Ingen åpnet før hun hadde ringt tre ganger.|Lea plukket en bukett.|Lea ringte på for første gang.|Lea ringte på for tredje gang.|Noen åpnet.
Før Mina kunne male gjerdet, måtte det vaskes. Og før det kunne vaskes, måtte noen fjerne klatreplanten.|Klatreplanten ble fjernet.|Gjerdet ble vasket.|Gjerdet ble malt.`);
ferdighet({
  id: "l3-smaaord", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Små ord som styrer", ikon: "🚦", om: "Ikke, før, bare og nesten: små ord som snur hele meningen.",
  forklar: () => [
    { t: "Noen ord er så små at vi hopper over dem. Men de **bestemmer** hva setningen betyr!", f: snakk([["🧒", "Hunden er farlig?!"], ["👵", "Nei! Hunden er IKKE farlig."]]) },
    { t: "Ordet **ikke** snur alt på hodet. Derfor må du lese hvert lite ord.", f: setn(["Suppa er ", ["ikke", "rod"], " varm."], 28) },
    { t: "**Før** og **etter** forteller hva som skjedde først. Her vasket Mina hendene **først**, enda det står sist.", f: setn(["Mina spiste ", ["etter at", "rod"]], 26) + setn(["hun hadde vasket hendene."], 26) },
    { t: "**Bare** og **nesten** er lure. «Ali rakk **nesten** bussen» betyr at bussen kjørte fra ham!", f: kort([["🏃", "nesten"], "→", ["🚌", [["borte!", "rod"]]]], { s: 22 }) },
    { t: "Vanlig feil: å gjette på hva det står. Triks: Legg stemmen på det lille ordet når du leser.", f: setn([["Bare", "rod"], " Noor kunne danse."], 26) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 0, 0, 1], [0, 0, 1, 2], [0, 1, 2, 3], [0, 0, 1, 2, 3], [0, 0, 1, 3]][n - 1]);
    if (k === 1) { const [a, b, j, h] = r.av(vindu(LIKT3, n, .7)); return { type: "valg", sp: "Betyr de to setningene det samme?", fig: storT(`${a}\n${b}`, 22), valg: ["Ja", "Nei"], svar: j === "j" ? "Ja" : "Nei", hint: "Se for deg det som skjer i den første setningen. Så gjør du det samme med den andre.", losning: `**${j === "j" ? "Ja" : "Nei"}.** ${h}` }; }
    if (k === 3) { const [t, ...l] = r.av(vindu(REK3, n - 1, .6)); return { type: "rekke", sp: `${t} Hva skjedde i virkeligheten? Sett det i rekkefølge.`, svar: l, hint: "Ordene **før**, **etter** og **først** forteller mer enn plassen i setningen.", losning: "Riktig rekkefølge: " + l.map((x, i) => `${i + 1}. ${x}`).join(" ") }; }
    const [t, q, s, a, b, o] = r.av(vindu(SM3, n, .5)), los = `${o.includes(" ") ? "De små ordene" : "Det lille ordet"} **${o}** bestemmer. Svaret er: **${s}**.`;
    if (k === 2 && !o.includes(" ")) { const m = t.replace(new RegExp(`(^|[^a-zæøå])(${o})(?![a-zæøå])`, "i"), "$1[$2]"); if (m.includes("[")) return { type: "merk", sp: `${q} Svaret er **${s}**. Trykk på det **lille ordet** som forteller det.`, tekst: m, hint: "Prøv å ta bort ett ord om gangen. Når forandrer meningen seg?", losning: los }; }
    return { type: "valg", sp: q, fig: storT(t, 23), svar: s, feil: [a, b], hint: "Les setningen én gang til, og legg ekstra stemme på de små ordene.", losning: los };
  }
});

/* ---------- Hvem er han, den og det? ---------- */
// Tekst med {ordet}|hvem|feil|feil. Ordet i [ ] er det det peker på
const PEK3 = linjer(`[Sofie] fant en skilpadde. {Hun} løftet den forsiktig opp.|Sofie|skilpadda|vi vet ikke
Sofie fant ei [skilpadde]. {Den} gjemte seg i skallet.|skilpadda|Sofie|skallet til Sofie
[Omar] ga hunden et kjøttbein. {Han} klappet den på hodet.|Omar|kjøttbeinet|en annen mann
Omar ga [hunden] et kjøttbein. {Den} logret med halen.|hunden|Omar|kjøttbeinet
[Mamma og pappa] er ute. {De} kommer hjem klokka åtte.|mamma og pappa|klokka og døra|barna
Per mistet [brillene]. {De} lå i suppa.|brillene|Per og vennen|suppene
Lea tegnet et [slott]. {Det} hadde tolv tårn.|slottet|Lea|tårnet
Bussen kjørte forbi [Ali]. {Han} ropte og vinket.|Ali|bussen|sjåføren
[Bestemor] strikket en genser til Mia. {Hun} var ferdig på to dager.|bestemor|Mia|genseren
Bestemor strikket en [genser] til Mia. {Den} klødde litt.|genseren|bestemor|Mia
Læreren leste for [klassen]. {Den} var helt stille.|klassen|læreren|boka hjemme
Vi satte [koppen] på bordet. Plutselig falt {den} i gulvet.|koppen|bordet|lampa
Tante Ragna kjøpte en [papegøye]. {Den} kunne si «god dag» på tre språk.|papegøya|tante Ragna|dagen
Fatima og [Ida] byttet jakker. «Din er varmest», sa Fatima til {henne}.|Ida|Fatima|jakka
Det satt en [katt] på bilen. Da far startet motoren, hoppet {den} ned.|katten|bilen|motoren
Emil hjalp [Tor] fordi {han} hadde brukket armen.|Tor|Emil|armen
[Emil] hjalp Tor fordi {han} liker å hjelpe andre.|Emil|Tor|begge to
Pokalen fikk ikke plass i [skapet] fordi {det} var for lite.|skapet|pokalen|rommet
[Pokalen] fikk ikke plass i skapet fordi {den} var for stor.|pokalen|skapet|døra
[Hana] ringte søsteren sin fordi {hun} ville låne en sykkel.|Hana|søsteren|sykkelen
Vi fant et gammelt [kart] i flaska. Da jeg tok på {det}, smuldret kanten opp.|kartet|flaska|kanten
Farfar ga Leon [en gammel klokke]. «Pass godt på {henne}», sa han og blunket.|klokka|farfar|mora til Leon
Ulven løp etter [reven] hele natta. Men {den} var raskest og kom seg unna.|reven|ulven|haren`);
// Setning med flere småord: tekst|ord = hvem;…
const PEKP3 = linjer(`Mia fant en katt. **Den** var våt, så **hun** tok den med inn. **Det** likte ikke hunden!|den=katten;hun=Mia;det=at katten kom inn
Far og Ida bygde en båt. **Hun** malte **den**, og så satte **de** den på vannet.|hun=Ida;den=båten;de=far og Ida
Ali lånte bøker av Tuva. **Han** leste **dem** på en uke og ga dem tilbake til **henne**.|han=Ali;dem=bøkene;henne=Tuva
Kongen ropte på dronningen. **Hun** hørte **ham** ikke, for **hun** hadde ørepropper.|ham=kongen;hun=dronningen
Naboene kjøpte en hest. **De** ga **den** gulrøtter, men **den** ville heller ha blomstene i vinduet.|de=naboene;den=hesten
Per ga Sara et brev. **Hun** åpnet **det** først da **han** var gått.|hun=Sara;det=brevet;han=Per
Snømannen sto ved siden av huset. **Det** kastet skygge på **ham**, og derfor smeltet **han** sist.|det=huset;ham=snømannen
Jentene fant et egg. **De** la **det** i en lue, og etter en stund begynte **den** å bevege seg.|de=jentene;det=egget;den=lua`).map(([t, p]) => ({ t, p: p.split(";").map(x => x.split("=")) }));
const PEKF3 = linjer(`Marius har en søster. [Hun|Han|Det] heter Vilde.
Jeg har to brødre. [De|Den|Hun] er eldre enn meg.
Huset er gammelt. [Det|Den|Han] ble bygd for hundre år siden.
Boka er spennende. [Den|Det|De] handler om en skatt.
Når jeg ser morfar, løper jeg bort til [ham|henne|den].
Bestemor har bursdag. Vi har laget kake til [henne|ham|det].
Kattungene er tre uker. Mora passer på [dem|den|ham].
Jeg mistet votten min. Har du sett [den|det|dem]?
Vi plukket mange epler. Mamma lagde saft av [dem|det|henne].
Toget var forsinket. [Det|Den|De] kom ikke før klokka ni.
Naboen vår er snill. [Hun|Den|Det] låner oss alltid stigen sin.
Skoene er for små. Jeg må gi [dem|den|det] til broren min.`).map(x => x.join("|"));
const pek = t => t.replace(/\[([^\]]+)\]/g, "$1");
ferdighet({
  id: "l3-hvemer", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Hvem er «han» og «den»?", ikon: "👉", om: "Følg pekeordene, så mister du ikke tråden.",
  forklar: () => [
    { t: "Det blir kjedelig å skrive navnet hver gang. Derfor bruker vi små **pekeord**: han, hun, den, det, de.", f: setn(["Omar har en hund."], 26) + setn([["Omar", "rod"], " går tur med"], 26) + setn([["hunden", "bla"], " hver dag."], 26) },
    { t: "Slik blir det bedre! **Han** peker på Omar, og **den** peker på hunden.", f: setn(["Omar har en hund."], 26) + setn([["Han", "rod"], " går tur med"], 26) + setn([["den", "bla"], " hver dag."], 26) },
    { t: "**Han** og **hun** peker oftest på mennesker. **Den** og **det** peker på dyr eller ting. **De** peker på flere.", f: F.tabell([["Ord", "Peker på"], ["han, ham", "👨 en mann eller gutt"], ["hun, henne", "👩 ei dame eller jente"], ["den, det", "🐶 🏠 et dyr eller en ting"], ["de, dem", "👨‍👩‍👧 flere"]]) },
    { t: "Triks: Bytt ut pekeordet med navnet. Gir det mening? Da har du funnet den riktige.", f: kort([["👉", "den"], "→", ["🐶", [["hunden", "rod"]]], "→", ["👍", "ja!"]], { s: 22 }) },
    { t: "Pass på: Noen ganger er det to å velge mellom. «Emil hjalp Tor fordi **han** hadde brukket armen.» Hvem trengte hjelp? **Tor!**", f: kort([["🤕", [["Tor", "rod"]]], "←", ["🤝", "Emil"]], { s: 24 }) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 0, 1, 2], [0, 1, 1, 2], [0, 1, 2, 3], [0, 0, 1, 3], [0, 0, 1, 3]][n - 1]);
    if (k === 2) { const l = r.trekk(PEKF3, n < 2 ? 1 : 2); return { type: "fyll", sp: l.length > 1 ? "Hvilke pekeord passer?" : "Hvilket pekeord passer?", tekst: l.join("\n"), hint: "Er det én eller flere? Er det et menneske eller en ting?", losning: "Slik blir det: " + l.map(x => x.replace(/\[([^|]+)\|[^\]]+\]/g, "**$1**")).join(" ") }; }
    if (k === 3) { const x = r.av(PEKP3); return { type: "par", sp: "Hvem eller hva peker ordene på?", fig: storT(x.t, 20), par: x.p, hint: "Les teksten, og bytt ut ett pekeord om gangen.", losning: x.p.map(([a, b]) => `**${a}** peker på ${b}.`).join(" ") }; }
    const [t, s, a, b] = r.av(vindu(PEK3, n, .5)), o = /\{(.+?)\}/.exec(t)[1], los = `Bytt ut ordet: *${pek(t).replace(/\{.+?\}/, `**${/^[A-ZÆØÅ]/.test(o) ? stor1(s) : s}**`)}*`;
    if (k === 1) return { type: "merk", sp: `Hvem eller hva peker **${o.toLowerCase()}** på? Trykk på det i teksten.`, tekst: (() => { const m = /\[(.+?)\]/.exec(t)[1], w = m.split(" ").pop(); return t.replace(/\{(.+?)\}/, "$1").replace(/\[(.+?)\]/, m.includes(" ") ? m.split(" ").map(x => x === w || /^[A-ZÆØÅ]/.test(x) ? `[${x}]` : x).join(" ") : `[${m}]`); })(), hint: "Prøv å bytte ut pekeordet med ett ord om gangen.", losning: los };
    return { type: "valg", sp: `Hvem eller hva er **${o.toLowerCase()}** her?`, fig: storT(pek(t).replace(/\{(.+?)\}/, "{rod:$1}"), 22), svar: s, feil: [a, b], hint: "Bytt ut det røde ordet med hvert av svarene. Hva gir mening?", losning: los };
  }
});

/* ---------- Hva skjer nå? ---------- */
// Tekst med * foran sporet|hva skjer|feil|feil
const NESTE3 = linjer(`Himmelen ble mørk. / *Det rumlet langt borte. / Vi tok sakene våre og løp mot hytta.|Det blir tordenvær|Det blir sol resten av dagen|Det blir jul
Kaka sto i ovnen. / Klokka ringte og ringte. / *Men Ida satt med musikk på ørene.|Kaka blir brent|Kaka blir spist av Ida|Kaka blir rå
*Ballen trillet ned bakken mot elva. / Leo så en annen vei. / Han lette etter jakka si.|Ballen havner i elva|Ballen sprekker|Leo scorer mål med en gang
Sjakkbrettet var stilt opp. / *Katten hoppet opp på bordet. / Den strakte seg.|Brikkene faller ned|Katten vinner i sjakk|Bordet knekker
Mor hadde gjemt gaven i skapet. / *Døra sto litt på gløtt. / Isak kom inn for å hente jakka si.|Isak ser gaven|Mor glemmer bursdagen|Skapet er tomt
*Isen på vannet var tynn og full av sprekker. / «Vent!» ropte farfar. / Hunden stoppet og snudde.|De går en annen vei|De går på skøyter|De bader
Emma satte seg bakerst i bussen. / Hun var så trøtt etter turen. / *Øynene falt igjen.|Hun kjører forbi stoppet sitt|Hun begynner å synge|Hun går av med en gang
Alle hadde fått hver sin replikk. / *Yusuf hadde ikke fått øvd på sin. / Nå gikk teppet opp.|Yusuf husker ikke hva han skal si|Yusuf synger falskt så alle må le|Alle går hjem
*Steinen under foten til Mari vippet. / Hun hadde sekken full av egg. / Bekken var ikke dyp, men den var våt.|Mari sklir uti|Mari finner gull|Mari går på vannet
Trollet telte: «Tre, to, én …» / *Reven hadde byttet ut gullet i sekken med stein. / Nå åpnet trollet sekken.|Trollet blir lurt og sint|Trollet blir rikt|Reven får straff med en gang
«Bare én til», sa Oskar. / *Han hadde alt spist ti boller, og magen laget en rar lyd. / Men det var jo så godt.|Oskar får vondt i magen|Oskar blir sulten|Oskar baker flere boller
*Den lille fuglen hadde øvd på å slå med vingene hele uka. / Nå satt den helt ytterst på kanten av reiret. / Mora ropte på den fra greina ved siden av.|Den flyr for første gang|Den legger et egg|Den sovner i reiret igjen
De gikk og gikk. / *Etter en time så Lise de samme tre steinene en gang til. / «Har ikke vi vært her før?» spurte hun.|De skjønner at de går i ring|De er snart hjemme|De bygger et hus av steinene
Bilen hostet to ganger. / *Den lille nåla pekte helt ned på null. / Det var langt til nærmeste tettsted.|Bilen stopper|Bilen kjører fortere|Bilen blir vasket
Hver kveld la Karim en brødbit på steinen. / Hver morgen var den borte. / *I dag la han seg på magen bak busken med kikkert.|Han får se hvem som tar brødet|Han spiser brødet selv|Han glemmer brødet
*«Bare ikke åpne den grønne døra», sa tanta og dro. / Tvillingene så på hverandre. / Så så de på den grønne døra.|De åpner døra|De maler døra|De ringer etter pizza
Hele uka hadde Jo skrytt av hvor fort han løp. / *Han stoppet midt i løypa for å vinke til publikum. / Bak ham løp lille Kim, sakte og jevnt.|Kim går forbi Jo|Jo vinner stort|Løpet blir avlyst
Kongen lovte halve riket til den som fikk ham til å le. / Den første prøvde og feilet. Den andre prøvde og feilet. / *Så kom den tredje, den som ingen hadde trodd på.|Den tredje får kongen til å le|Den tredje feiler også|Kongen reiser bort
Det sto en liten lapp på kakefatet: «Til gjestene!» / *Da mamma kom inn, var det smuler på nesa til Bamse. / Fatet var tomt.|Mamma skjønner at hunden har spist kaka|Mamma baker brød til Bamse|Gjestene spiser kaka
*Fyrlykta blinket ikke lenger. / Tåka lå tett over sjøen. / Et stort skip var på vei inn mot land.|Noen må varsle skipet fort|Skipet får fint vær|Fyret blir solgt`);
const TITTEL3 = linjer(`Den hemmelige tunnelen under skolen|en spennende fortelling om noen som finner noe skjult|en faktabok om kaniner|en kokebok
Alt om hai|en faktabok om dyr i havet|et eventyr om en prinsesse|en bok med vitser
Bak selv! 50 boller og brød|en kokebok|en krimfortelling|en diktsamling
Hun som snakket med stjernene|en fortelling om ei jente og verdensrommet|en bok om hvordan man reparerer bilmotorer|et kart
Verdens rareste rekorder|en faktabok med korte, morsomme fakta|en trist fortelling|en bok med sanger
Spøkelset som var redd for barn|en morsom fortelling|en bok om hagearbeid|en ordbok
Tegn hunder på fem minutter|en bok som lærer deg å tegne|en fortelling om en syk hund|en bok om å telle til fem
Hvem tok klokka?|en krim der du kan gjette hvem tyven er|en bok som lærer deg å stille og lese av klokka|en bok om bjørner
Riket bak speilet|en fantasifortelling|en bok om møbler|en bok om å pusse vinduer
Slik levde vikingene|en faktabok om historie|en bok om romfart|en tegneserie om en and
Nora og den grusomme mandagen|en fortelling fra hverdagen der alt går galt|en almanakk|en bok om vær
Regn på alle språk: dikt for små og store|en diktsamling|en ordbok i matematikk|en bok om paraplyer`);
ferdighet({
  id: "l3-gjett", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Hva skjer nå?", ikon: "🔮", om: "Bruk sporene, og gjett hva som kommer på neste side.",
  forklar: () => [
    { t: "Gode lesere gjetter hele tiden: **Hva skjer nå?** Da blir det spennende å lese videre.", f: em("🔮") },
    { t: "Men du gjetter ikke vilt. Forfatteren legger ut **spor**.", f: side(["Kaka sto i ovnen.", ["Klokka ringte og ringte."], ["Men Ida hadde musikk på ørene."]], { d: .7 }) },
    { t: "Klokka ringer, og Ida hører den ikke. Da tenker du: **Å nei, kaka blir brent!**", f: kort([["⏰", "ringer"], "+", ["🎧", "hører ikke"], "→", ["🔥", [["brent!", "rod"]]]], { s: 19 }) },
    { t: "Også **tittelen** er et spor. «Den hemmelige tunnelen» er nok ikke en kokebok!", f: kort([["🕳️", "tunnel"], "→", ["😮", "spennende"]], { s: 21 }) },
    { t: "Vanlig feil: å bli lei seg når du gjetter feil. Det gjør ingenting! Forfattere elsker å **overraske** oss.", f: snakk([["🧒", "Jeg trodde det var en bjørn!"], ["📖", "Det var bare pappa."]]) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 0, 1, 2], [0, 1, 2, 2], [0, 1, 1, 2, 3], [0, 1, 3, 3], [0, 1, 3, 3]][n - 1]);
    if (k === 2) { if (n > 2 && r.sjanse(.5) || n === 2 && r.sjanse(.3)) { const l = r.trekk(TITTEL3, 3); return { type: "par", sp: "Hva slags bok er det?", par: l.map(x => [x[0], x[1]]), hint: "Let etter ord i tittelen som røper noe.", losning: l.map(x => `«${x[0]}» er nok ${x[1]}.`).join("\n") }; } const [t, s, a, b] = r.av(TITTEL3); return { type: "valg", sp: `Boka heter «${t}». Hva slags bok er det nok?`, svar: s, feil: [a, b], hint: "Hvilke ord i tittelen er spor?", losning: `«${t}» er nok ${s}.` }; }
    const [t, s, a, b] = r.av(vindu(NESTE3, n, .5)), st = t.split(" / "), ren = st.map(x => x.replace(/^\*/, "")), i = st.findIndex(x => x[0] === "*"), los = `Sporet er: *${ren[i]}* Derfor tenker vi: **${s}.**`;
    if (k === 1) return { type: "merk", sp: `Vi kan gjette dette: **${s}.** Trykk på setningen som er det viktigste sporet.`, biter: ren, svar: [i], hint: "Hvilken setning ville du tatt bort hvis ingen skulle kunne gjette det?", losning: los };
    if (k === 3) { const l = r.trekk(vindu(NESTE3, n, .7), 3).map(x => { const m = x[0].split(" / "); return [m.find(y => y[0] === "*").slice(1), x[1]]; }); return { type: "par", sp: "Hvilken slutt hører til hvilket spor?", par: l, hint: "Se for deg det første sporet som en film. Hva skjer?", losning: l.map(x => `*${x[0]}* → **${x[1]}**`).join("\n") }; }
    return { type: "valg", sp: "Hva skjer nok nå?", fig: storT(ren.join(" "), 21), svar: s, feil: [a, b], hint: "Hva er det viktigste sporet i teksten?", losning: los };
  }
});

/* ---------- Eventyr ---------- */
const EVENTYR3 = tekster(`
## Bukken og månen | 🌝 | 1
Det var en gang en liten bukk som ville ha månen.

Første kveld hoppet han fra en stein. Han nådde ikke opp. Andre kveld hoppet han fra taket på fjøset. Han nådde ikke opp. Tredje kveld klatret han til toppen av det høyeste fjellet og hoppet av all sin makt.

Han nådde ikke opp da heller. Men på veien hjem så han månen ligge i dammen, stor og rund.

«Så du kom ned til meg, du», sa bukken. Og så drakk han litt av den hver kveld så lenge han levde.

Snipp, snapp, snute, så er eventyret ute.
V: Hvor mange kvelder prøvde bukken å hoppe? | tre | to | sju // Første, andre og tredje kveld. I eventyr skjer ting ofte **tre** ganger.
V: Hva så bukken i dammen? | Månen som speilte seg | Den ekte månen som hadde falt ned | En hvit ost // Vannet er som et speil om kvelden. // Hva ser du når du bøyer deg over blankt vann?
R: Hvor hoppet han fra? Sett det i rekkefølge. | en stein | taket på fjøset | toppen av fjellet // Hver gang hoppet han fra et høyere sted.
M: Trykk på setningen som viser at dette er **starten** på et eventyr. | *Det var en gang en liten bukk som ville ha månen. | Han nådde ikke opp. | Andre kveld hoppet han fra taket på fjøset. // «Det var en gang» er den vanligste starten.
V: Hvordan slutter mange eventyr? | «Snipp, snapp, snute» | «Kapittel 1» | «Du trenger tre egg» // Det sier vi når eventyret er ferdig.
## Jenta som ikke ville si takk | 👑 | 1.5
Det var en gang en prinsesse som aldri sa takk.

En dag kom en gammel kone til slottet med et brød. Prinsessen spiste det, men sa ikke takk. Dagen etter kom kona med et varmt teppe. Prinsessen tok det, men sa ikke takk.

Den tredje dagen kom kona med en liten, grå stein. «Hva skal jeg med den?» ropte prinsessen.

«Si takk, så får du se», sa kona.

Prinsessen bet tennene sammen. Hun ble rød, og hun ble hvit. «T … takk», sa hun til slutt.

Da sprakk steinen, og ut hoppet en bitte liten drage som passet akkurat i hånda. Den ble hos prinsessen hele livet. Og det eneste ordet den kunne, var «takk».
V: Hva fikk prinsessen den tredje dagen? | en stein | et brød | et teppe // Først brød, så teppe og til slutt steinen.
V: Hvorfor var det vanskelig å si takk? | Hun var ikke vant til det | Hun kunne ikke snakke | Hun hadde vondt i tennene // Hun «sa aldri takk». Det første ordet var det verste! // Hva står det om prinsessen i den første setningen?
V: Hva var det i steinen? | en liten drage | en ring | ingenting // Steinen sprakk, og ut hoppet en liten drage.
V: Hva vil eventyret lære oss? | Det lønner seg å være takknemlig | Man må samle på steiner hele livet | Prinsesser er farlige // Det gode skjer først når hun sier takk. // Hva måtte hun gjøre før steinen sprakk?
P: Hva fikk hun når? | første dag = brød | andre dag = teppe | tredje dag = stein // Tretallet igjen! Tre dager og tre gaver.
## Trollet som telte feil | 🧌 | 2
Det var en gang tre søstre som skulle over en bro. Under broen bodde et troll.

«Jeg spiser den tredje som går over!» brølte trollet. Det syntes det var en rettferdig regel.

Den eldste gikk over. «Én», sa trollet. Den mellomste gikk over. «To», sa trollet og slikket seg om munnen.

Den yngste het Liv, og hun var lur. Hun gikk over broen **baklengs**.

«Tr …», begynte trollet. Så klødde det seg i hodet. «Kommer du, eller går du?»

«Jeg går», sa Liv. «Da må du trekke fra én.»

«To minus én», mumlet trollet. «Det blir … én.» Så satte det seg ned for å vente på nummer tre. Der sitter det visst ennå.
V: Hvem ville trollet spise? | Den tredje | Den eldste | Alle sammen // «Jeg spiser den tredje som går over!»
V: Hvordan lurte Liv trollet? | Hun gikk baklengs og fikk det til å telle feil | Hun slo det med en kjepp | Hun ga det en bolle så det glemte å telle // Trollet trodde at hun gikk **fra** det, og trakk fra én.
V: Hva er vanlig for troll i eventyr? | De er store, men lette å lure | De er små og kloke | De er snille mot alle de møter // Trollet er sterkt, men helten er smartest. // Hvem vinner oftest i eventyr, trollet eller den lure?
V: Hvem av søstrene er helten? | Den yngste | Den eldste | Den mellomste // I eventyr er det ofte den minste eller yngste som klarer det. // Hvem fant på løsningen?
T: Hva het den yngste søsteren? | Liv // Hun het **Liv**, og hun var lur.
U: Fullfør det som er typisk for eventyr. | Det er [tre/åtte] søsken. Den [yngste/eldste] klarer det til slutt. Under broen bor et [troll/tog]. // Dette går igjen i mange eventyr.
## Mannen som byttet bort alt | 🐄 | 2.5
Det var en gang en mann som skulle til byen for å selge kua.

På veien møtte han en gutt med en gris. «Grisen spiser mindre enn kua», tenkte mannen, og så byttet han. Litt lenger framme møtte han ei jente med ei høne. «Høna tar mindre plass enn grisen», tenkte han, og så byttet han igjen. Til slutt møtte han en gammel mann med en fløyte. «Fløyta trenger ikke mat i det hele tatt!»

Da han kom hjem, sto kona i døra.

«Hva fikk du for kua?» spurte hun.

Mannen turte ikke å svare. I stedet satte han fløyta til munnen og spilte. Tonene var så vakre at folk kom fra hele dalen. De hadde med seg brød, ost og smør, og en av dem hadde med seg ei ku.

«Vi gir deg gjerne kua», sa de, «om du spiller for oss hver søndag.»
R: Hva hadde mannen? Sett det i rekkefølge. | ei ku | en gris | ei høne | ei fløyte // Hver gang byttet han til noe mindre.
V: Hvorfor turte ikke mannen å svare kona? | Han hadde gjort et dårlig bytte | Han hadde mistet stemmen i skogen | Han var sint på henne // Ei ku er verdt mye mer enn ei fløyte. // Er ei fløyte verdt like mye som ei ku?
V: Hva fikk han til slutt? | ei ku | en gris | mange penger // Folk ga ham ei ku for at han skulle spille.
V: Hva synes du passer best som overskrift på siste del? | Det gikk bra likevel | Mannen blir fattig | Kona reiser // Det så ut som et dårlig bytte, men fløyta ga dem alt de trengte. // Hvordan ender det?
V: Hvor mange ganger byttet mannen? | tre | to | fire // Ku → gris → høne → fløyte. Tre bytter! // Tell hver gang han gir fra seg noe og får noe annet.
## De tre dørene | 🚪 | 3
Det var en gang en gutt som het Aslak. Han skulle hente vann, men brønnen var tørr. På bunnen var det tre dører.

Over den første sto det: *Her er gull nok til hele livet.* Aslak gløttet inn. Der satt en konge på en haug av gull, og han så ikke engang opp.

Over den andre sto det: *Her blir du aldri gammel.* Aslak gløttet inn. Der lekte det barn, men latteren deres var tom, og alle hadde glemt hva de het.

Over den tredje sto det ingenting. Døra var liten og skjev. Aslak måtte krype.

Bak den lå en kilde, og ved kilden satt en sliten kvinne. «Hele landet er tørt fordi ingen har orket å åpne den stygge døra», sa hun. «Hvorfor valgte du den?»

«Jeg skulle jo bare hente vann», sa Aslak.

Da hoppet kilden opp som en fontene, og snart rant det vann i alle brønner i landet.
P: Hva var bak dørene? | den første = en konge på en haug av gull | den andre = barn som hadde glemt navnet sitt | den tredje = en kilde // Les én del om gangen.
V: Hvorfor valgte Aslak den tredje døra? | Han skulle hente vann, ikke gull | Han så ikke de andre | Den var penest og lettest å åpne // Han husket hva han egentlig skulle. // Hva sier Aslak når kvinnen spør?
V: Hvorfor er de to første dørene farlige? | Du får noe, men mister noe viktigere | Det bor troll bak dem | De er låst, og ingen har nøkkelen // Kongen er ensom, og barna har glemt hvem de er. // Hvordan har kongen og barna det?
V: Hva skjedde med landet til slutt? | Brønnene ble fulle av vann | Alle ble rike | Alle ble unge og sterke igjen // «Snart rant det vann i alle brønner i landet.»
V: Hvilket ord passer best om Aslak? | beskjeden | grådig | redd // Han vil ikke ha mer enn det han trenger. // Tok Aslak noe til seg selv?
M: Trykk på det som er **umulig i virkeligheten**. | Aslak skulle hente vann. | *På bunnen av brønnen var det tre dører. | Døra var liten og skjev. | Brønnen var tørr. // I eventyr finnes det magi. // Hva kan bare skje i eventyr?
## Ulven som mistet skyggen | 🐺 | 3.5
Det var en gang en ulv som var redd for sin egen skygge. Den var så stor og svart! Uansett hvor fort ulven løp, løp skyggen like fort.

«Ta den fra meg», ba han heksa i skogen.

«Gjerne», sa heksa. «Men det koster.» Hun klippet av skyggen med ei saks og puttet den i sekken.

Nå var ulven glad. Men da han kom hjem, kjente ikke mora ham igjen. «En ulv uten skygge er ikke noen ulv», sa hun. Vennene snudde seg bort. Og når sola stekte på det varmeste, kunne ikke ungene hans lenger ligge i skyggen av faren sin.

Da løp ulven tilbake. «Jeg vil ha den igjen!»

«Da må du si noe pent om den», sa heksa.

Ulven tenkte lenge. «Den har alltid fulgt meg», sa han til slutt.

Heksa sydde skyggen fast. Og nå, når månen er oppe, kan du høre ulven synge. Han synger for den som aldri går fra ham.
V: Hvorfor ville ulven bli kvitt skyggen? | Han var redd for den | Den var for liten | Heksa ville ha den // Den var stor og svart, og den løp like fort som ham.
F: Hva ble vanskelig uten skygge? | Mora kjente ham ikke igjen | Vennene snudde seg bort | Ungene fikk ikke ligge i skyggen || Han kunne ikke løpe | Han frøs // Tre ting gikk galt. Tretallet igjen!
V: Hva lærte ulven? | Det han var redd for, var en del av ham selv | Man må aldri gå til en heks | Skygger er farlige // Uten skyggen var han ikke seg selv. // Hva sier ulven som er pent om skyggen?
V: Hva prøver eventyret å forklare? | Hvorfor ulver uler mot månen | Hvorfor heksa har saks | Hvorfor sola er varm om sommeren // «Når månen er oppe, kan du høre ulven synge.» // Hva pleier vi å si at ulver gjør når det er fullmåne?
R: Sett det i rekkefølge. | Heksa klipper av skyggen. | Mora kjenner ham ikke igjen. | Ulven sier noe pent om skyggen. | Heksa syr den fast. // Først mister han den, så angrer han, og så får han den tilbake.
## Dronningen som samlet på stillhet | 🤫 | 4
Dronningen i Nordriket samlet på stillhet. Hun hadde den på krukker i kjelleren: stillheten etter snøfall, stillheten før tordenvær og stillheten i en tom kirke.

For å få mer måtte hun gjøre det stille i landet. Først forbød hun trommer. Så forbød hun hunder. Til slutt forbød hun latter, og da ble den siste krukka full.

Den natta fikk hun ikke sove. Det var så stille at hun hørte sitt eget hjerte. Det hørtes ensomt ut.

Neste morgen banket det på porten. Utenfor sto en jente med en bikkje og ei tromme. «Jeg vet at det er forbudt», sa jenta. «Men hunden min har fått sju valper, og jeg måtte bare si det til noen.»

En av valpene nyste.

Det kom en rar lyd ut av dronningen. Den hadde ligget der så lenge at den var blitt litt rusten. Hun lo.

I kjelleren sprakk krukkene, én etter én. Og siden den dagen har det vært stille i Nordriket bare når noen trenger det.
R: Hva forbød dronningen? Sett det i rekkefølge. | trommer | hunder | latter // Først trommer, så hunder og til slutt latter.
V: Hva var det som hørtes ensomt ut? | Hjertet til dronningen | Tromma | Vinden // «Hun hørte sitt eget hjerte. Det hørtes ensomt ut.»
V: Hvorfor var latteren «rusten»? | Hun hadde ikke ledd på lenge | Hun var forkjølet | Hun hadde drukket rustent vann // Noe som ikke blir brukt på lenge, ruster. Slik var det med latteren også. // Hva skjer med en sykkel som aldri blir brukt?
V: Hvilke tre forbudte ting hadde jenta med seg? | en hund, ei tromme og noe å le av | en katt, en kake og en gammel krukke | tre valper // Hun hadde alt det dronningen hadde forbudt. // Hva hadde dronningen forbudt?
V: Hvorfor sprakk krukkene? | Stillheten var ikke til å samle på lenger | Jenta kastet stein på dem da ingen så på | Det var jordskjelv // Da dronningen lo, var det slutt på tvangen. // Hva skjedde rett før de sprakk?
V: Er stillhet alltid dårlig i eventyret? | Nei, den er fin når noen trenger den | Ja, ingen liker noen gang stillhet | Nei, den er alltid best // Les den siste setningen. // Hva står det i den aller siste setningen?
## Skomakeren og den fjerde natta | 👞 | 5
Alle kjenner eventyr der noe skjer tre ganger. Dette handler om den fjerde.

En fattig skomaker hjalp en frossen fugl inn i varmen. Som takk la den et gullegg den første natta. Den andre natta la den et til. Den tredje natta kom det tredje.

«Nå er det slutt», sa kona. «I eventyr er det alltid tre.»

Men skomakeren satt oppe den fjerde natta også. Ikke for gullets skyld. Fuglen hadde hostet, og han var urolig.

Midt på natta åpnet fuglen øynene. «Du venter på et egg til», sa den.

«Nei», sa skomakeren. «Jeg venter på at du skal bli frisk.»

Fuglen var stille lenge. «Jeg har bodd hos en konge, en kjøpmann og en general», sa den. «Alle passet på meg i tre netter.»

Så la den hodet under vingen og sovnet i hånda hans. Den la aldri flere egg. Men den ble.
V: Hva var annerledes med skomakeren? | Han brydde seg også da han ikke fikk noe igjen | Han var rikere enn de andre | Han trodde ikke på eventyr // De andre passet på fuglen bare så lenge det kom egg. // Hvorfor satt han oppe den fjerde natta?
V: Hvorfor sier kona at det er slutt? | Hun vet at tretallet er vanlig i eventyr | Hun er lei av fuglen og vil ha fred i huset | Fuglen har reist // «I eventyr er det alltid tre.»
V: Hva mener fuglen med «i tre netter»? | De andre sluttet å bry seg da det var slutt på eggene | De andre sov i tre netter | Den liker tallet tre // Etter tre netter kom det ingen flere egg, og da var de ikke snille lenger. // Hva hendte etter den tredje natta hos de andre?
V: Hva betyr den siste setningen, «Men den ble»? | Fuglen flyttet ikke | Fuglen ble til noe annet | Fuglen ble syk // Å bli kan bety å **ikke dra**. Det var den egentlige gaven. // Hva er det motsatte av å reise?
V: Hva slags eventyr er dette? | Et som leker med reglene for eventyr | Et helt vanlig eventyr | En faktatekst om hvordan fugler lever // Forfatteren vet at vi venter tre, og så skjer det noe den fjerde natta. // Hva sier de to første setningene?
S: Hvem gjør hva? | skomakeren: sitter oppe; er urolig for hosten | kona: sier at det er slutt // Se på hvem som snakker og handler.
`);
const EVTREKK3 = L3a("Det var en gang en konge som hadde tre døtre.;Trollet sprakk da sola rant.;Snipp, snapp, snute, så er eventyret ute.;Reven kunne snakke og hadde en plan.;Den yngste broren klarte det de andre ikke klarte.;Han fikk prinsessen og halve riket.;Den tredje natta gikk døra opp av seg selv.;Heksa ga henne en gryte som aldri ble tom.;Og så levde de lykkelig alle sine dager.;Langt, langt borte sto det et slott av gull."), IKKEEV3 = L3a("Elgen veier omtrent like mye som en hest.;Sett ovnen på 200 grader.;Bussen går klokka 14.30.;Oslo er hovedstaden i Norge.;Til salgs: rød sykkel, lite brukt.;Hei, mamma! Jeg er hos Emil.;Kampen endte 3–1 til gjestene.;Husk innesko og matpakke på mandag.;I morgen blir det regn på Vestlandet.;Bland mel, sukker og egg.");
ferdighet({
  id: "l3-eventyr", fag: "lesing", trinn: 3, kap: "Fortellinger og dikt", navn: "Det var en gang", ikon: "🏰", om: "Les eventyr, og finn ut hva som går igjen i dem.",
  forklar: () => [
    { t: "Eventyr er gamle som fjell. Folk fortalte dem til hverandre lenge før det fantes bøker til alle.", f: em("🏰") },
    { t: "Du kjenner dem igjen på **starten** og **slutten**.", f: side([["Det var en gang …"], "Så skjer det mye rart.", ["Snipp, snapp, snute,"], ["så er eventyret ute."]], { d: .4, p: .7 }) },
    { t: "Ting skjer ofte **tre** ganger: tre brødre, tre netter, tre prøver. Da er det lett å huske, og vi venter spent på den tredje!", f: kort([["1️⃣", "nei"], ["2️⃣", "nei"], ["3️⃣", [["JA!", "rod"]]]], { s: 22, p: .9 }) },
    { t: "Dyr kan snakke, og det finnes troll og magi. Og ofte er det **den minste** som klarer det til slutt.", f: kort([["🧌", "stor"], ["🧒", [["lur", "rod"]]], ["🦊", "snakker"]], { s: 22 }) },
    { t: "Vanlig feil: å tro at alt som er gammelt eller rart, er eventyr. En **faktabok** om drager i eldre tid er ikke et eventyr. Se etter kjennetegnene!", f: F.tabell([["Eventyr", "Fakta"], ["Det var en gang en rev …", "Reven er et rovdyr."]]) }
  ],
  oppgave(n, r) {
    if (n < 4 && r.sjanse([.4, .3, .2][n - 1])) {
      const k = r.hel(0, 2);
      if (k === 0) { const a = r.trekk(EVTREKK3, 3), b = r.trekk(IKKEEV3, n < 2 ? 2 : 3); return { type: "sorter", sp: "Hvilke setninger kommer fra et eventyr?", kurver: ["eventyr", "noe annet"], ting: [...a.map(x => [x, 0]), ...b.map(x => [x, 1])], hint: "Se etter magi, troll, konger og tretallet.", losning: `Fra eventyr: ${a.map(x => `*${x}*`).join(" ")} Resten er fakta, beskjeder eller oppskrifter.` }; }
      if (k === 1) { const s = r.av(EVTREKK3), f = r.trekk(IKKEEV3, 2); return { type: "valg", sp: "Hvilken setning står nok i et eventyr?", svar: s, feil: f, hint: "De andre finner du i aviser, oppskrifter og beskjeder.", losning: `*${s}* Slik høres eventyr ut.` }; }
      const l = [["starten", "«Det var en gang»"], ["slutten", "«Snipp, snapp, snute»"], ["tallet", "tre"], ["helten", "ofte den yngste"], ["fienden", "et troll eller en heks"], ["hjelpen", "noe magisk"]]; const v = r.trekk(l, n < 3 ? 3 : 4); return { type: "par", sp: "Hva er vanlig i eventyr?", par: v, hint: "Tenk på et eventyr du kjenner godt.", losning: v.map(x => `**${stor1(x[0])}:** ${x[1]}`).join("\n") };
    }
    return lesG(EVENTYR3, n, r);
  }
});

/* ---------- Meldinger, lapper og brev ---------- */
const MELD3 = tekster(`
## Lapp på kjøleskapet | 🧲 | 1
Hei, Ella!

Jeg er på butikken. Kommer hjem klokka fire. Det står suppe i kjøleskapet. Husk å gi vann til katten.

Klem fra mamma
V: Hvem har skrevet lappen? | mamma | Ella | katten // Navnet til den som skriver, står nederst.
V: Hvem er lappen til? | Ella | mamma | naboen // Den begynner med «Hei, Ella!».
V: Hva skal Ella gjøre? | Gi vann til katten | Lage suppe | Gå på butikken etter melk // «Husk å gi vann til katten.»
V: Hvor er mamma nå? | På butikken | På jobb | I stua // Det står i den første setningen etter hilsenen.
U: Fullfør setningen. | Mamma kommer hjem klokka [fire/fem/tre], og maten står i [kjøleskapet/ovnen/sekken]. // Begge svarene står på lappen.
## Bursdag! | 🎈 | 1.5
Kjære Sami!

Du er invitert til bursdagen min.

**Når:** lørdag 8. mars klokka 13–15
**Hvor:** svømmehallen
**Ta med:** badetøy, håndkle og godt humør

Si fra til pappaen min innen torsdag om du kommer. Er du allergisk mot noe?

Hilsen Oda
V: Hva slags tekst er dette? | en invitasjon | en regning | et eventyr // Oda ber Sami i bursdagen sin.
F: Hva må Sami ha med? | badetøy | håndkle || pute | kart // Det står etter «Ta med».
V: Hvorfor spør Oda om allergi? | Så alle kan spise maten | Så hun kan velge film | Fordi hun er lege // De skal nok spise kake eller pizza etterpå. // Hva er det vi kan være allergiske mot i en bursdag?
V: Når må Sami svare? | senest på torsdag | på lørdag | når festen er over // «Innen torsdag» betyr på torsdag eller før.
P: Hvilket spørsmål svarer det på? | Når? = lørdag klokka 13 | Hvor? = i svømmehallen | Hvem? = Oda // De tre spørsmålene må en invitasjon alltid svare på.
## Postkort fra Lofoten | 🏔️ | 2
Hei, farfar!

Her er fjellene så bratte at de ser ut som tenner. I går var vi ute med båt, og jeg fikk en torsk som var lengre enn armen min! Lillebror fikk en støvel. Han var kjempestolt.

Det regner litt, men vi har en ny regel: Ingen får klage på været før klokka tolv.

Vi er hjemme på søndag. Da skal du få høre resten.

Klem fra Tobias
V: Hvem får kortet? | farfar | Tobias | lillebror // Det begynner med «Hei, farfar!».
V: Hva fikk lillebror på kroken? | en støvel | en torsk | ingenting // «Lillebror fikk en støvel.»
V: Hvordan har Tobias det på turen? | Han har det gøy | Han vil hjem | Han er syk // Han forteller om fisken og den morsomme regelen, og han vil fortelle mer. // Klager Tobias, eller forteller han om noe morsomt?
V: Hva sammenligner han fjellene med? | tenner | armer | støvler // Bratte og spisse, akkurat som tenner.
V: Hvorfor har de laget regelen om å klage? | Fordi været er dårlig og de vil ha det hyggelig | Fordi det er forbudt å snakke | Fordi klokka er ødelagt // Regelen er litt på tull, men den hjelper på humøret. // Hvordan blir stemningen hvis alle klager hele dagen?
## Klassechatten | 💬 | 2.5
**Vilde:** Noen som har lyst til å gå på ski etter skolen?
**Amir:** Jaaa! Men jeg har ikke ski.
**Vilde:** Broren min har et par du kan låne. Hvilken størrelse bruker du i sko?
**Amir:** 34
**Vilde:** Perfekt. Møtes ved skiløypa klokka tre?
**Nora:** Kan jeg være med? Jeg går ganske sakte …
**Vilde:** Klart det! Sakte er lov. Jeg tar med kakao.
V: Hva mangler Amir? | ski | sko | kakao // «Men jeg har ikke ski.»
V: Hvorfor spør Vilde om skostørrelsen? | For å se om skistøvlene til broren passer | Fordi hun selger sko | Fordi hun vil vite hvor gammel han er // Skistøvler må ha riktig størrelse. // Hva følger med når du låner ski?
V: Hvorfor skriver Nora «Jeg går ganske sakte …»? | Hun er redd for å være til bry | Hun vil ikke være med | Hun vil at de skal gå fortere // De tre prikkene viser at hun er litt usikker. // Hvorfor tror du hun setter tre prikker?
V: Hva skriver Vilde for å gjøre Nora trygg? | «Sakte er lov.» | «Perfekt.» | «Klokka tre.» // Da vet Nora at det er greit. // Hva svarer Vilde til Nora?
R: Hvem skriver når? Sett det i rekkefølge. | Vilde spør om noen vil gå på ski. | Amir sier at han ikke har ski. | De bestemmer tid og sted. | Nora spør om å få være med. // Les meldingene ovenfra.
## Kjære tannfe | 🧚 | 3
Kjære tannfe

Jeg har dessverre ingen tann til deg i dag. Den falt ut da jeg spiste et eple, og så svelget jeg den. Jeg har lett på gulvet, under stolen og i skåla til Pus, men jeg tror den er i magen min.

Mamma sier at du sikkert forstår det. Jeg legger ved en tegning av tanna, så du kan se at den var fin. Den hadde ingen hull!

Hvis du ikke kan gi penger for tegninger, er det greit. Men kan du i så fall skrive et svar? Jeg har alltid lurt på hva du bruker alle tennene til.

Hilsen Iver, 7 år

PS: Pus sover ved puta. Hun er snill.
V: Hvorfor er det ingen tann under puta? | Iver har svelget den | Pus har tatt den | Iver har solgt den // Han tror den er i magen hans.
V: Hva har Iver lagt ved i stedet? | en tegning av tanna | et eple | penger // Så tannfeen kan se at den var fin.
V: Hvorfor skriver han at tanna ikke hadde hull? | For å vise at det var en god tann | Fordi han er tannlege | Fordi han håper å få en ny tann // Han håper at tannfeen skal bli fornøyd likevel. // Hva håper Iver at tannfeen tenker?
V: Hvorfor forteller han om Pus til slutt? | Så tannfeen ikke skal bli redd | Så tannfeen kan mate henne | Fordi Pus har mistet en tann // «Hun er snill.» En katt kan jo være skummel for en liten fe! // Hvordan er det å møte en katt hvis man er veldig liten?
V: Hva betyr PS? | Noe man kommer på etter at brevet er ferdig | Navnet på katten | På skolen // PS står etter hilsenen og er en liten tilføyelse.
M: Trykk på setningen der Iver **spør om en tjeneste**. | Jeg har dessverre ingen tann til deg i dag. | Den hadde ingen hull! | *Men kan du i så fall skrive et svar? | Hun er snill. // En tjeneste er noe du ber noen om å gjøre for deg.
## Feil skøyter | ⛸️ | 3.5
Til den som eier de svarte skøytene i garderoben

Jeg heter Selma og går i 3B. I dag tok jeg feil av skøytene dine og mine. De er helt like! Jeg merket det først da jeg kom hjem, for da passet de plutselig ikke. Tærne mine er fortsatt litt sure på meg.

Skøytene dine henger på knaggen min, nummer 14. Jeg har tørket dem godt.

Kanskje du har mine? De har en liten stjerne under den venstre hælen.

Unnskyld, og ha en fin dag!

Selma
V: Hvorfor tok Selma feil? | Skøytene var helt like | Hun ville bytte | Det var mørkt i garderoben // «De er helt like!»
V: Hvordan kan den andre kjenne igjen skøytene til Selma? | Det er en stjerne under hælen | De er røde med hvite lisser | De har nummer 14 // Under den venstre hælen er det en liten stjerne.
V: Hva mener hun med at tærne er «sure på meg»? | Det gjorde vondt fordi skøytene var for små | Tærne lukter | Hun er sint på tærne // Skøytene passet ikke, og da klemmer det. // Hvordan kjennes det når skoene er for små?
V: Hvorfor skriver hun ikke navnet på den hun skriver til? | Hun vet ikke hvem det er | Hun har glemt hvordan man hilser | Det er en hemmelighet // Hun skriver «Til den som eier de svarte skøytene». // Hva står det helt øverst?
V: Hvilket ord passer om Selma? | ærlig | slurvete og sur | redd // Hun sier fra selv, tørker skøytene og ber om unnskyldning. // Hva kunne hun ha gjort i stedet for å skrive lappen?
U: Fullfør. | Skøytene henger på knagg nummer [14/3/12]. Selma har [tørket/vasket/slipt] dem. // Les den andre delen av lappen.
## Til den som bor her i framtida | 🏠 | 4
Hei, du!

Fant du brevet bak listen i vinduet? Da har du gode øyne. Jeg heter Jamal, og jeg er ni år mens jeg skriver dette. I morgen flytter vi.

Det er tre ting du bør vite:

1. Det tredje trinnet i trappa knirker. Vil du snike deg ned om natta, må du hoppe over det.
2. Epletreet ser dødt ut hver vår. Ikke hugg det ned! Det bare bruker litt tid.
3. Naboen i nummer seks virker streng, men hun har verdens beste kjeks. Du må bare si hei først.

Jeg vet ikke hvem du er. Kanskje er du ikke født ennå. Kan du passe på rommet mitt? Det er det beste i hele huset, for sola kommer inn her først.

Hilsen Jamal
V: Hvem er brevet til? | Den som flytter inn etterpå | Naboen i nummer seks | Vennen til Jamal på den nye skolen // «Til den som bor her i framtida.»
V: Hvorfor gjemte han brevet? | Så bare en som bor der og ser nøye etter, skulle finne det | Fordi det var stygt skrevet | Fordi han skammet seg // «Da har du gode øyne», skriver han. // Hvem kunne ha funnet det hvis det lå på bordet?
P: Hva er rådet? | trinn nummer tre = hopp over det | epletreet = vent litt | naboen = si hei først // Se på lista med tre punkter.
V: Hvordan har Jamal det nok med å flytte? | Han er litt trist, for han er glad i huset | Han gleder seg til å slippe unna det gamle huset | Han bryr seg ikke // Han kjenner hvert trinn og vil at noen skal passe på rommet. // Hva sier han om rommet sitt?
V: Hva kan vi lære av punkt 3? | Folk kan være annerledes enn de virker | Man må aldri snakke med naboer man ikke kjenner | Kjeks er usunt // Naboen virker streng, men hun er snill. // Hvordan virker naboen, og hvordan er hun egentlig?
V: Hva mener han med at epletreet «bruker litt tid»? | Det blomstrer senere enn andre trær | Det har en klokke | Det vokser fortere enn de andre trærne // Det ser dødt ut om våren, men det er det ikke. // Hva skjer med treet litt senere på året?
## Svar fra kommunen | 📨 | 5
Emne: Svar på ønske om ny klatrevegg

Hei, klasse 3A!

Tusen takk for brevet deres om klatreveggen. Det er lenge siden vi har fått et brev med så gode grunner, og tegningen henger nå på veggen på kontoret.

Vi må dessverre si at vi ikke har penger til en ny klatrevegg i år. Den koster mer enn hele beløpet vi har til lekeplasser.

Men dere skrev også at det gamle klatrestativet er rustent. Det visste vi ikke. Vi skal sende noen for å se på det allerede neste uke, og er det farlig, blir det byttet ut.

Til høsten bestemmer politikerne hva pengene skal brukes til neste år. Møtet er åpent for alle. Kanskje noen av dere vil komme og fortelle om veggen?

Vennlig hilsen
Tone Berg, park og lekeplasser
V: Får klassen klatrevegg i år? | Nei | Ja | Det står ikke // «Vi må dessverre si at vi ikke har penger.»
V: Hvilken god nyhet er det i brevet? | Klatrestativet blir sjekket | De får en ny lekeplass | Politikerne kommer på besøk // Noen skal se på det rustne stativet neste uke. // Hva skal kommunen gjøre allerede neste uke?
V: Hvordan sier Tone nei på en hyggelig måte? | Hun takker, forklarer hvorfor og gir et råd | Hun skriver bare nei | Hun later som hun ikke har lest brevet // Da er det lettere å ta imot et nei. // Hva skriver hun før og etter at hun sier nei?
V: Hva kan klassen gjøre videre? | Gå på møtet til høsten | Kjøpe veggen selv i dag | Rive stativet // Der kan de prøve å overbevise politikerne.
R: Hvordan er brevet bygd opp? | Hun takker for brevet. | Hun forklarer at det ikke er penger. | Hun lover å sjekke stativet. | Hun forteller om møtet. // Hver del av brevet har sin egen oppgave.
M: Trykk på setningen som viser at brevet fra klassen **virket**, selv om svaret var nei. | Møtet er åpent for alle. | *Vi skal sende noen for å se på det allerede neste uke. | Den koster mer enn hele beløpet vi har til lekeplasser. // Klassen fortalte noe kommunen ikke visste, og nå blir det gjort noe. // Hva skjer som ikke hadde skjedd uten brevet?
`);
// Melding|godt svar|dårlig svar|dårlig svar
const SVAR3 = linjer(`Kan du kjøpe melk på vei hjem?|Ja, jeg er på butikken om ti minutter.|Melk er hvitt, og den kommer fra kua.|Gratulerer med dagen!
Jeg er syk og kan ikke komme i dag.|Så synd! God bedring!|Flott, da ses vi klokka tre!|Hvilken farge har den?
Hvor møtes vi?|Ved flaggstanga klokka fire.|Ja, det har jeg veldig lyst til!|Jeg heter Emil.
Jeg mistet kosekaninen min på bussen.|Å nei! Skal vi ringe til busselskapet?|Bussen er blå og har plass til femti.|Så bra! Ha det gøy!
Takk for sist! Det var kjempegøy.|Ja, vi må gjøre det igjen snart!|Hvem er du sint på?|Det var synd.
Kan jeg låne sykkelen din i morgen?|Ja, men husk å låse den.|Sykkel har to hjul.|Klokka er snart halv åtte.
Du glemte lua di her.|Tusen takk! Jeg henter den i morgen.|Jeg liker suppe.|Nei takk, jeg er mett.
Jeg vant konkurransen!|Gratulerer! Så flink du er!|God bedring! Hils moren din.|Ha en trist dag.
Beklager at jeg var sur i går.|Det går fint. Takk for at du sier det.|I går var det tirsdag.|Kan du kjøpe brød på vei hjem i dag?
Når begynner filmen?|Klokka seks. Vær der litt før.|Den handler om en hest som rømmer.|Med tog.
Bestefar har falt og er på sykehuset.|Så leit å høre. Hvordan går det med ham?|Hurra!|Hvor kjøpte du den?
Hva slags kake liker du best?|Sjokoladekake, helt klart!|Klokka fem.|Ja.`);
const HILS3 = [L3a("Hei, bestemor!;Heisann, Ali!;Klem fra Lea;Ses i morgen!;Glad i deg!;Hallo, alle sammen!"), L3a("Til rektor;Med vennlig hilsen;Til kommunen;På forhånd takk for svar;Vi viser til brevet deres;Til den det gjelder")];
ferdighet({
  id: "l3-melding", fag: "lesing", trinn: 3, kap: "Tekster i hverdagen", navn: "Lapper, meldinger og brev", ikon: "✉️", om: "Hvem skriver til hvem, og hva vil de?",
  forklar: () => [
    { t: "Lapper, meldinger og brev er små tekster mellom **folk**. Spør alltid: Hvem skriver? Til hvem? Hva vil de?", f: em("✉️") },
    { t: "Øverst står det hvem brevet er **til**. Nederst står det hvem det er **fra**.", f: side([["Hei, farfar!"], "Jeg fikk en torsk som var", "lengre enn armen min!", ["Klem fra Tobias"]], { d: .6 }) },
    { t: "Et godt svar **passer** til spørsmålet. Spør noen «hvor?», må svaret være et sted.", f: F.chat([["Ali", "Hvor møtes vi?"], ["Lea", "Ved flaggstanga klokka fire."]], { d: .2, tempo: .9 }) },
    { t: "Til venner skriver vi slik vi snakker. Til noen vi ikke kjenner, skriver vi mer **høflig**.", f: F.tabell([["Til en venn", "Til rektor"], ["Heisann!", "Kjære rektor"], ["Klem fra Lea", "Med vennlig hilsen Lea"]]) },
    { t: "Pass på: På skjermen kan vi ikke høre stemmen. «Fint!» kan være glad eller sur. Er du i tvil, så **spør**.", f: F.chat([["Ali", "Jeg kommer litt sent."], ["Lea", "Fint."], ["Ali", "Er du sur?"], ["Lea", "Nei da! 😀"]], { d: .2, tempo: .8 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.35, .3, .25, .15, .1][n - 1])) {
      const k = r.av(n < 3 ? [0, 0, 1] : [0, 1, 2]);
      if (k === 0) { const [q, s, a, b] = r.av(SVAR3), hv = r.trekk(["Ida", "Omar", "Tuva", "Jonas", "Noor"], 2); return { type: "valg", sp: "Hvilket svar passer til meldingen?", fig: F.chat([[hv[0], q], [hv[1], "…"]]), svar: s, feil: [a, b], hint: "Hva er det den andre vil vite eller trenger?", losning: `«${q}» – «${s}»` }; }
      if (k === 1) { const l = r.trekk(SVAR3, 3); return { type: "par", sp: "Hvilket svar hører til hvilken melding?", par: l.map(x => [x[0], x[1]]), hint: "Se på det første ordet: **hvor**, **når** eller **kan**?", losning: l.map(x => `«${x[0]}» – «${x[1]}»`).join("\n") }; }
      const a = r.trekk(HILS3[0], 3), b = r.trekk(HILS3[1], 3); return { type: "sorter", sp: "Hvem ville du skrevet dette til?", kurver: ["venner og familie", "noen du ikke kjenner"], ting: [...a.map(x => [x, 0]), ...b.map(x => [x, 1])], hint: "Hva ville du aldri skrevet til kommunen?", losning: `Til venner og familie: ${a.join(" · ")}\nTil noen du ikke kjenner: ${b.join(" · ")}` };
    }
    return lesG(MELD3, n, r);
  }
});

/* ---------- Bilde og tekst sammen ---------- */
// En liten scene: himmel, bakke og ting på faste plasser. ting = [[emoji, x, y, størrelse], …]
const scene = (ting, { natt = false, sno = false } = {}) => F.svg(320, 190, `<rect x="4" y="4" width="312" height="182" rx="14" fill="${FARGE[natt ? "lilla" : "bla"]}" opacity="${natt ? .4 : .16}"/><path d="M4 138q80 -16 156 -4t156 -6v44a14 14 0 0 1 -14 14H18a14 14 0 0 1 -14 -14z" fill="${FARGE[sno ? "graa" : "gronn"]}" opacity="${sno ? .25 : .38}"/><rect x="4" y="4" width="312" height="182" rx="14" fill="none" stroke="${FARGE.ink}" stroke-width="2.5"/>` + ting.map(([e, x, y, s = 40], i) => A.inn(`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`, .1 + i * .12)).join(""), { maks: 400 });
const VAER3 = [["☀️", "Sola skinner"], ["🌧️", "Det regner"], ["🌨️", "Det snør"], ["🌙", "Det er natt"]], STED3 = [["🏠", "et hus"], ["⛺", "et telt"], ["🌲", "et grantre"], ["🏰", "et slott"], ["🚌", "en buss"], ["🎪", "et sirkustelt"]];
const HVEM3 = [["🐶", "hund"], ["🐱", "katt"], ["🐰", "kanin"], ["🦊", "rev"], ["🐻", "bjørn"], ["🐸", "frosk"], ["🐔", "høne"]], TING3 = [["🍎", "epler"], ["⚽", "baller"], ["🎈", "ballonger"], ["🌷", "blomster"], ["🍄", "sopper"], ["🥕", "gulrøtter"], ["🎁", "gaver"]], TALL3 = ["null", "én", "to", "tre", "fire", "fem"];
const lagScene = r => { const v = r.av(VAER3), s = r.av(STED3), h = r.av(HVEM3), t = r.av(TING3), a = r.hel(2, 5); return { v, s, h, t, a }; };
const visScene = c => scene([[c.v[0], 262, 54, 40], [c.s[0], 82, 134, 78], [c.h[0], 172, 158, 46], ...Array.from({ length: c.a }, (_, i) => [c.t[0], 212 + i * 21, 168 - (i % 2) * 11, 23])], { natt: c.v[0] === "🌙", sno: c.v[0] === "🌨️" });
const art = h => h === "høne" ? "Ei" : "En", sceneT = c => [`${c.v[1]}.`, `${art(c.h[1])} ${c.h[1]} står foran ${c.s[1]}.`, `Ved siden av er det ${TALL3[c.a]} ${c.t[1]}.`];
const byttScene = (r, c, k) => k === 0 ? { ...c, v: r.av(VAER3.filter(x => x !== c.v)) } : k === 1 ? { ...c, h: r.av(HVEM3.filter(x => x !== c.h)) } : k === 2 ? { ...c, t: r.av(TING3.filter(x => x !== c.t)) } : k === 3 ? { ...c, a: r.av([2, 3, 4, 5].filter(x => x !== c.a)) } : { ...c, s: r.av(STED3.filter(x => x !== c.s)) };
// Teksten sier én ting, bildet en annen: [tekst, ting i bildet, spørsmål, svar, feil, feil, hvorfor]
const IRONI3 = [
  ["«Rommet mitt er alltid ryddig», sier Per.", [["🧒", 60, 120, 60], ["🧦", 130, 160], ["👕", 180, 120], ["🧸", 230, 165], ["📚", 270, 110], ["🍌", 160, 80, 30], ["🧦", 100, 60, 30]], "Hva forteller bildet?", "At rommet er rotete", "At Per har rett", "At Per sover", "Klær, bøker og et bananskall ligger overalt."],
  ["«Jeg er ikke redd for hunder!»", [["🧒", 62, 60, 50], ["🌳", 70, 150, 110], ["🐕", 220, 160, 46]], "Hvordan har barnet det egentlig?", "Redd", "Modig", "Søvnig", "Barnet sitter oppe i treet, og hunden står på bakken."],
  ["Bestemor sa at hun bare skulle ha et lite stykke kake.", [["👵", 80, 140, 70], ["🍽️", 180, 160, 50], ["🎂", 250, 150, 70]], "Hva er morsomt?", "Kaka hun har foran seg, er kjempestor", "Bestemor er på jobb", "Det er ingen kake", "Teksten sier «et lite stykke», men bildet viser hele kaka."],
  ["Katten hadde ingenting med den ødelagte vasen å gjøre.", [["🐈", 90, 150, 60], ["🏺", 220, 165, 40], ["🐾", 140, 170, 26], ["🐾", 175, 172, 26]], "Hva tror du når du ser bildet?", "At katten veltet vasen", "At vasen er ny", "At katten har sovet hele dagen", "Det er potespor helt bort til vasen."],
  ["«For en rolig tur på sjøen!» skrev far på kortet.", [["🌊", 60, 160, 60], ["⛵", 160, 120, 80], ["🌊", 260, 160, 60], ["⛈️", 160, 48, 46]], "Hva viser bildet?", "At det var storm", "At sjøen var blank", "At de var på fjellet", "Det er store bølger og tordenvær."],
  ["Leo løp så fort at ingen kunne ta ham igjen.", [["🏃", 80, 150, 60], ["🐢", 180, 160, 40], ["🐇", 260, 150, 44]], "Hvem er rett bak Leo på bildet?", "En skilpadde", "En hund", "Ingen", "Det er ikke så mye å skryte av å løpe fra en skilpadde!"],
  ["Nå hadde de pakket bare det aller viktigste.", [["🚗", 160, 160, 60], ["🛋️", 150, 110, 40], ["🎹", 190, 108, 34], ["🧸", 172, 78, 30], ["🚲", 130, 78, 34]], "Hva forteller bildet?", "At de har pakket altfor mye", "At bilen er tom", "At de har glemt alt", "På taket er det sofa, piano, sykkel og bamse!"],
  ["Valpen var veldig lei seg for det den hadde gjort.", [["🐶", 100, 150, 66], ["👟", 190, 165, 36], ["🦴", 235, 165, 30], ["🎉", 60, 70, 36]], "Er valpen lei seg på bildet?", "Nei, den ser ganske fornøyd ut", "Ja, den gråter", "Den er ikke på bildet", "Valpen har en sko å tygge på og ser blid ut."],
  ["«Det var helt mørkt, og jeg så ingenting», fortalte hun.", [["🌕", 250, 60, 50], ["👧", 80, 150, 54], ["🔦", 125, 150, 34], ["🦉", 200, 90, 34], ["🌲", 270, 160, 60]], "Hva på bildet passer **ikke** med det hun sier?", "Månen og lommelykta lyser", "Det er et tre der", "Hun er ute", "Med fullmåne og lommelykt er det ikke helt mørkt."],
  ["Trollet Tuss var skogens skumleste.", [["🧌", 90, 150, 70], ["🌸", 55, 82, 26], ["🦋", 135, 78, 28], ["🐿️", 200, 160, 36], ["🐰", 250, 160, 36]], "Hvordan virker trollet på bildet?", "Snilt", "Farlig", "Sint", "Det har en blomst ved øret, og dyrene er ikke redde."]
];
// Bilde|bildetekst som forteller mest|for lite|galt
const BTEKST3 = [
  [[["🐕", 170, 160, 60], ["🌳", 80, 150, 100], ["💤", 215, 110, 30]], "Trygg (12) tar seg en lur i skyggen.", "En hund.", "Trygg (12) løper etter en ball."],
  [[["👧", 100, 150, 60], ["🥇", 140, 165, 34], ["⛷️", 230, 140, 56]], "Hana er stolt av sitt første skigull.", "Ei jente og en medalje.", "Hana tapte svømmekonkurransen."],
  [[["🚒", 110, 160, 76], ["🐈", 235, 90, 36], ["🌳", 240, 160, 90]], "Brannvesenet rykket ut for å redde en katt.", "En bil og et tre.", "Brannvesenet slukket en stor brann."],
  [[["🏖️", 90, 150, 80], ["🌧️", 230, 60, 50], ["☂️", 210, 160, 46]], "Badegjestene måtte finne fram paraplyene.", "En strand.", "Det var en solrik dag på stranda."],
  [[["🐧", 70, 160, 44], ["🐧", 120, 160, 44], ["🐧", 170, 160, 44], ["🐟", 250, 160, 34]], "Klokka tolv står pingvinene i kø for å få fisk.", "Noen pingviner.", "Pingvinene sover hele dagen."],
  [[["👴", 90, 150, 60], ["🍅", 170, 165, 60], ["📏", 230, 150, 40]], "Tor måler tomaten som kan bli årets største.", "En mann og en tomat.", "Tor spiser en vanlig, liten tomat."],
  [[["🌉", 160, 130, 110], ["👷", 80, 165, 40], ["👷", 240, 165, 40]], "Den nye broen blir ferdig til sommeren.", "En bro.", "Ingen jobber på broen i dag."],
  [[["🧒", 90, 150, 56], ["🥁", 170, 165, 50], ["🙉", 250, 150, 56]], "Emil øver hver dag, og naboen hører det godt.", "Et barn med tromme.", "Emil spiller fiolin i en stille kirke."],
  [[["🚲", 100, 160, 60], ["🌉", 230, 130, 70], ["🧑", 170, 160, 50]], "Leon syklet over broen for første gang i går.", "En sykkel.", "Leon tok bussen over broen."],
  [[["🐄", 80, 160, 60], ["🚌", 210, 160, 76]], "Bussen måtte vente i en halv time på kua Dagros.", "Ei ku og en buss.", "Kua Dagros sto trygt inne i fjøset."],
  [[["👩‍🍳", 80, 150, 60], ["🍲", 170, 165, 50], ["🧅", 235, 165, 34], ["😢", 270, 80, 34]], "Løk får selv den beste kokken til å gråte.", "En kokk og en gryte.", "Kokken gråter fordi gryta er tom."],
  [[["⛄", 90, 155, 70], ["☀️", 262, 54, 40], ["💧", 150, 170, 24], ["🧣", 200, 170, 34]], "Snømannen overlevde ikke påskesola.", "En snømann.", "Det ble kaldere, og snømannen vokste."],
  [[["🐘", 90, 155, 80], ["🐭", 240, 165, 30]], "Musa Pip er den eneste som får sitte på ryggen til Jumbolina.", "To dyr.", "Musa er større enn elefanten."],
  [[["👨‍🚀", 90, 150, 60], ["🚀", 200, 140, 80], ["🌍", 280, 56, 44]], "Om en uke er mannskapet hjemme på jorda igjen.", "En mann og en rakett.", "Mannskapet er på vei til stranda med båt."]
];
ferdighet({
  id: "l3-bilde", fag: "lesing", trinn: 3, kap: "Tekster i hverdagen", navn: "Bilde og tekst sammen", ikon: "🖼️", om: "Bildet og teksten er et lag. Hva forteller de hver for seg?",
  forklar: () => [
    { t: "I mange bøker må du lese **både** ordene og bildet. De er et lag!", f: scene([["🌧️", 262, 54, 40], ["🏠", 82, 134, 78], ["🦊", 180, 160, 50]]) },
    { t: "Teksten sier: «En rev står foran et hus.» Hva forteller **bildet** i tillegg? At det **regner**.", f: kort([["📖", "rev, hus"], "+", ["🖼️", [["regn", "rod"]]]], { s: 22 }) },
    { t: "Noen ganger sier de **ulike** ting. Da er det ofte ment å være morsomt. «Rommet mitt er alltid ryddig!»", f: scene(IRONI3[0][1]) },
    { t: "Under bilder i aviser og fagbøker står det en **bildetekst**. En god bildetekst forteller noe du ikke kan se: hvem, hvor og hvorfor.", f: F.tabell([["Kjedelig", "Bra"], ["En hund.", "Trygg (12) tar seg en lur."]]) },
    { t: "Vanlig feil: å bare se på bildet og gjette hva teksten sier. Les begge, og sammenlign.", f: kort([["👀", "se"], "+", ["📖", "les"], "→", ["💡", [["aha!", "rod"]]]], { s: 22 }) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 0, 0, 1], [0, 1, 1, 2], [1, 2, 2, 3], [2, 3, 3, 4], [2, 3, 4, 4]][n - 1]);
    if (k === 3 && r.sjanse(.35)) { const ja = r.sjanse(.5), B = r.av(BTEKST3.filter(x => !/^(Musa|Snømannen)/.test(x[1]))), x = r.av(IRONI3.filter(y => !/^Leo/.test(y[0]))); return { type: "valg", sp: `${ja ? B[1] : x[0]} Passer bildet og teksten sammen?`, fig: scene(ja ? B[0] : x[1]), valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", hint: "Les teksten, og let etter noe på bildet som ikke passer.", losning: ja ? "**Ja.** Ingenting på bildet sier noe annet enn teksten." : `**Nei.** ${x[6]}` }; }
    if (k === 3) { const [t, ting, q, s, a, b, h] = r.av(IRONI3); return { type: "valg", sp: `${t} ${q}`, fig: scene(ting), svar: s, feil: [a, b], hint: "Stol på bildet. Hva ser du der?", losning: h }; }
    if (k === 4) { const [ting, bra, lite, galt] = r.av(BTEKST3), q = r.sjanse(.6); return q ? { type: "valg", sp: "Hvilken bildetekst forteller **mest** og passer til bildet?", fig: scene(ting), svar: bra, feil: [lite, galt], hint: "En god bildetekst forteller noe du ikke kan se. Men den må stemme!", losning: `*${bra}* Den stemmer med bildet og forteller noe mer enn vi ser. «${lite}» er riktig, men sier nesten ingenting.` } : { type: "sorter", sp: "Passer bildeteksten til bildet?", fig: scene(ting), kurver: ["passer", "passer ikke"], ting: [[bra, 0], [lite, 0], [galt, 1]], hint: "Sjekk hvert ord mot bildet.", losning: `«${galt}» stemmer ikke med det vi ser.` }; }
    const c = lagScene(r), l = sceneT(c);
    if (k === 0) { const kk = r.trekk([0, 1, 2, 3, 4], n < 2 ? 2 : 3), f = kk.map(x => sceneT(byttScene(r, c, x)).join(" ")); return { type: "valg", sp: "Hvilken tekst passer til bildet?", fig: visScene(c), svar: l.join(" "), feil: f, hint: "Sjekk én ting om gangen: været, dyret, stedet og antallet.", losning: `Alt i denne teksten stemmer: *${l.join(" ")}*` }; }
    if (k === 1) { const x = r.hel(1, 3), d = byttScene(r, c, x), gal = sceneT(d), o = x === 1 ? d.h[1] : x === 2 ? d.t[1] : TALL3[d.a], rett = x === 1 ? c.h[1] : x === 2 ? c.t[1] : TALL3[c.a]; return { type: "merk", sp: "Ett ord i teksten stemmer **ikke** med bildet. Trykk på det.", fig: visScene(c), tekst: gal.join(" ").replace(new RegExp(` ${o}(?= |\\.)`), ` [${o}]`), hint: "Les ett ord, og se på bildet. Så leser du det neste.", losning: `Det står **${o}**, men på bildet er det **${rett}**.` }; }
    const ute = r.trekk([0, 1, 2], 2), med = [0, 1, 2].find(i => !ute.includes(i)), d = byttScene(r, byttScene(r, c, 1), 0), fd = sceneT(d); return { type: "flervalg", sp: `I boka står det bare: «${l[med]}» Hva forteller **bildet** i tillegg?`, fig: visScene(c), riktige: ute.map(i => l[i]), feil: [l[med], fd[ute.find(i => i < 2)]], hint: "Ta bort det som alt står i teksten. Og sjekk at resten stemmer med bildet.", losning: `Bildet forteller også: ${ute.map(i => `*${l[i]}*`).join(" ")}` };
  }
});

/* ---------- Finn boka på biblioteket ---------- */
// Tittel|forfatter (etternavn først)|slag|sider|om
const BOK3 = linjer(`Hvalen som gikk på land|Berg, Tove|fortelling|96|en hval som vil se byen
Alt om blekkspruter|Aune, Per|fakta|40|livet i havet
Mysteriet i kjelleren|Dahl, Samira|krim|112|to venner og en forsvunnet nøkkel
Superkatta slår til|Eide, Kim|tegneserie|48|ei katt med kappe
Vitser for hele året|Foss, Lene|vitser|64|365 vitser
Slik virker kroppen|Gran, Ali|fakta|56|hjertet, magen og hjernen
Dragen på kvisten|Haug, Mette|fortelling|32|en liten drage som er redd for høyder
Fotballens historie|Iversen, Jon|fakta|88|baller, regler og kamper
Tyven i sirkuset|Juul, Nadia|krim|72|en klovn som vet for mye
Robotgjengen|Krogh, Tim|tegneserie|60|tre roboter uten batteri
Regn og andre dikt|Lie, Amina|dikt|44|vær, venner og vinduer
Hesten Stjerne|Moen, Ida|fortelling|120|ei jente og hesten hennes
Vulkaner og jordskjelv|Nes, Omar|fakta|64|når jorda rister
Den usynlige gutten|Olsen, Ruth|fortelling|144|en gutt som blir borte når han er redd
Bak med barna|Pham, Linh|kokebok|50|boller, brød og kaker
Hvem stjal pulken?|Ruud, Leif|krim|80|to søsken og en pulk som er borte
Bier, humler og veps|Strand, Eva|fakta|36|insekter som stikker
Tegn med tall|Tveit, Bo|lær deg noe|28|tegn dyr av tallene 1 til 9`).map(x => ({ t: x[0], f: x[1], s: x[2], p: +x[3], o: x[4] }));
const VIL3 = { fakta: "vil lære noe som er sant", fortelling: "vil lese en fortelling", krim: "vil løse et mysterium", tegneserie: "liker best tegneserier", dikt: "liker rim og rytme", vitser: "vil ha noe å le av", kokebok: "vil bake" };
const LETING3 = linjer(`Jonas lurer på hvorfor bier stikker.|Bier, humler og veps
Leila har fått sin første ball og vil vite mer om sporten.|Fotballens historie
Magnus har lest om at jorda kan riste.|Vulkaner og jordskjelv
Ronja skal ha besøk og vil servere noe hun har laget selv.|Bak med barna
Isak elsker å tegne, men synes det er vanskelig.|Tegn med tall
Sana vil finne ut hvem tyven er før boka forteller det.|Tyven i sirkuset
Theo vil vite hva som skjer med maten når han har svelget.|Slik virker kroppen
Yara drømmer om å ri hver dag.|Hesten Stjerne
Oliver vil lese om noen som får til noe han var redd for.|Dragen på kvisten
Mia lurer på hvor mange armer dyrene i havet kan ha.|Alt om blekkspruter
Adam er på hyttetur og vil få hele familien til å le.|Vitser for hele året
Frida vil ha korte tekster som rimer.|Regn og andre dikt`);
// Innholdsfortegnelser: tittel|kapittel = side;…|spørsmål = kapittel;…
const INNH3 = linjer(`Boka om ulven|Slik ser ulven ut=4;Hva ulven spiser=10;Flokken=16;Valpene=23;Ulv og mennesker=30|Hvor mye veier en ulv?=Slik ser ulven ut;Jakter ulven på elg?=Hva ulven spiser;Når åpner ungene øynene?=Valpene;Hvem bestemmer i gruppa?=Flokken
Alt om sykkelen|Delene på sykkelen=5;Lapp et dekk=11;Trafikkregler=18;Sykkelens historie=26;På tur med sykkel=34|Hva gjør jeg når det siger luft ut?=Lapp et dekk;Hvem har vikeplikt?=Trafikkregler;Når ble sykkelen funnet opp?=Sykkelens historie;Hva heter det som holder kjedet?=Delene på sykkelen
Sola og planetene|Sola=6;De små planetene=12;De store planetene=20;Måner=29;Reiser i verdensrommet=37|Hvor varm er sola?=Sola;Hvilken planet er størst?=De store planetene;Hvem gikk på månen først?=Reiser i verdensrommet;Hvor mange måner har Mars?=Måner
Lær å bake|Før du begynner=3;Boller=8;Brød=15;Kaker=24;Når noe går galt=36|Hvorfor ble deigen flat?=Når noe går galt;Hvordan lager jeg sjokoladekake?=Kaker;Trenger jeg forkle?=Før du begynner;Hvor mye gjær skal det i loff?=Brød
Dyr i natta|Øyne som ser i mørket=5;Ugla=11;Flaggermusen=17;Reven=25;Lytt etter lyder=31|Hvordan flyr ugla så stille?=Ugla;Hvorfor henger den opp ned?=Flaggermusen;Hvordan kan katter se om natta?=Øyne som ser i mørket;Hva var det som hylte i skogen?=Lytt etter lyder`).map(x => ({ t: x[0], k: x[1].split(";").map(y => { const [a, b] = y.split("="); return [a, +b]; }), q: x[2].split(";").map(y => y.split("=")) }));
const hylle = l => F.tabell([["Bok", "Slag", "Sider"], ...l.map(b => [b.t, b.s, String(b.p)])]);
ferdighet({
  id: "l3-bibliotek", fag: "lesing", trinn: 3, kap: "Tekster i hverdagen", navn: "Finn boka som passer", ikon: "📚", om: "Lær å lete på biblioteket, og velg en bok du får lyst til å lese ferdig.",
  forklar: () => [
    { t: "På biblioteket er det bøker om **alt**. Trikset er å finne en som passer for **deg**.", f: em("📚") },
    { t: "Først: Hva har du **lyst** til? Vil du lære noe, le, grøsse eller løse et mysterium?", f: kort([["🔬", "fakta"], ["🕵️", "krim"], ["😂", "vitser"], ["🐉", "fortelling"]], { s: 20 }) },
    { t: "Så prøver du **femfingertrikset**: Les én side. Ta opp én finger for hvert ord du ikke skjønner.", f: kort([["☝️", "1 ord"], ["✌️", "2 ord"], ["🖐️", [["5 ord", "rod"]]]], { s: 22 }) },
    { t: "**Ingen eller én** finger: lett bok. **To, tre eller fire**: passe. **Fem eller flere**: kanskje litt for vanskelig nå. Les den sammen med noen, eller ta den senere.", f: F.tabell([["Fingre", "Boka er"], ["0–1", "lett"], ["2–4", "passe"], ["5 eller flere", "vanskelig nå"]]) },
    { t: "Fortellinger står etter **etternavnet** til forfatteren, fra A til Å. I en faktabok finner du fram med **innholdsfortegnelsen**.", f: F.tabell([["Boka om ulven", "Side"], ["Slik ser ulven ut", "4"], ["Hva ulven spiser", "10"], ["Valpene", "23"]]) },
    { t: "Vanlig feil: å velge etter forsida alene. Les baksida og den første siden også!", f: kort([["📕", "forsida"], "+", ["📖", "side 1"], "→", ["👍", [["ja!", "rod"]]]], { s: 22 }) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 1, 2, 5], [0, 1, 2, 3, 5], [1, 2, 3, 4, 5], [1, 3, 4, 4, 5], [1, 3, 4, 4]][n - 1]), hv = r.av(["Kasper", "Amina", "Selma", "Noah", "Maja", "Idris", "Linnea", "Aron"]);
    if (k === 0) { const [q, t] = r.av(LETING3), f = andre(r, BOK3, n < 2 ? 2 : 3, b => b.t === t || b.s === BOK3.find(y => y.t === t).s).map(b => b.t); return { type: "valg", sp: `${q} Hvilken bok passer?`, svar: t, feil: f, hint: "Hvilken tittel har noe med ønsket å gjøre?", losning: `**${t}** handler om ${BOK3.find(b => b.t === t).o}.` }; }
    if (k === 1) {
      // Ønske om slag og lengde. Bare én av bøkene passer til begge.
      const s = r.av(["fakta", "fortelling", "krim", "fakta", "fortelling"]), l = BOK3.filter(b => b.s === s).sort((a, b) => a.p - b.p), kort1 = r.sjanse(.5), rett = kort1 ? l[0] : l[l.length - 1], gal = kort1 ? r.av(l.slice(1)) : r.av(l.slice(0, -1)), grense = kort1 ? Math.ceil((rett.p + 1) / 10) * 10 : Math.floor((rett.p - 1) / 10) * 10, passer = b => b.s === s && (kort1 ? b.p <= grense : b.p >= grense);
      const rest = andre(r, BOK3, n < 3 ? 1 : 2, b => b.s === s), v = r.bland([rett, ...(passer(gal) ? [] : [gal]), ...rest, ...andre(r, BOK3, passer(gal) ? 1 : 0, b => b.s === s || rest.includes(b))]);
      return { type: "valg", sp: `${hv} ${VIL3[s]}. Boka skal ha ${kort1 ? "høyst" : "minst"} ${grense} sider. Hvilken bok passer?`, fig: hylle(v), svar: rett.t, feil: v.filter(b => b !== rett).map(b => b.t), hint: "Finn først bøkene av riktig slag. Så ser du på sidetallet.", losning: `**${rett.t}** er ${s === "fakta" ? "en faktabok" : s === "krim" ? "en krim" : "en fortelling"} på ${rett.p} sider.` };
    }
    if (k === 2) { const a = r.trekk(BOK3.filter(b => b.s === "fakta"), 2), b = r.trekk(BOK3.filter(b => b.s === "fortelling"), 2), c = n > 1 ? r.trekk(BOK3.filter(b => b.s === "krim"), 2) : []; return { type: "sorter", sp: "Hjelp bibliotekaren! Hvilken hylle skal bøkene stå i?", kurver: ["fakta", "fortellinger", ...(n > 1 ? ["krim"] : [])], ting: [...a.map(x => [x.t, 0]), ...b.map(x => [x.t, 1]), ...c.map(x => [x.t, 2])], hint: "Kan det stå i en bok som er helt sann? Er det et mysterium?", losning: `Fakta: ${a.map(x => x.t).join(", ")}. Fortellinger: ${b.map(x => x.t).join(", ")}.${n > 1 ? ` Krim: ${c.map(x => x.t).join(", ")}.` : ""}` }; }
    if (k === 3) { const l = r.trekk(BOK3, n < 4 ? 3 : n < 5 ? 4 : 5).sort((a, b) => a.f.localeCompare(b.f, "nb")); return { type: "rekke", sp: "På hylla står bøkene etter **etternavnet** til forfatteren. Sett dem i riktig rekkefølge.", svar: l.map(b => `${b.f}: ${b.t}`), hint: "Se bare på den første bokstaven i etternavnet. Tenk på alfabetet.", losning: "Riktig rekkefølge: " + l.map(b => b.f.split(",")[0]).join(" – ") }; }
    if (k === 5) { const f = r.hel(0, 8), s = f < 2 ? "Boka er lett" : f < 5 ? "Boka passer fint" : "Boka er nok litt vanskelig nå"; return { type: "valg", sp: `${hv} leser én side i ${r.av(BOK3.filter(b => b.s !== "vitser")).t.replace(/^(.*)$/, "«$1»")} og finner ${f === 0 ? "ingen vanskelige ord" : f === 1 ? "ett vanskelig ord" : `${tallord(f)} vanskelige ord`}. Hva sier femfingertrikset?`, svar: s, feil: ["Boka er lett", "Boka passer fint", "Boka er nok litt vanskelig nå"].filter(x => x !== s), hint: "Ingen eller én er lett. To til fire er passe. Fem eller flere er mye.", losning: `${stor1(f === 0 ? "ingen" : tallord(f))} ${f === 1 ? "finger" : "fingre"}: **${s.toLowerCase()}**.` }; }
    const b = r.av(INNH3), fig = F.tabell([[b.t, "Side"], ...b.k.map(x => [x[0], String(x[1])])]), z = r.av(n < 4 ? [0, 0, 1] : [1, 1, 2]);
    if (z === 0) { const x = r.av(b.k); return { type: "tall", sp: `På hvilken side begynner kapitlet «${x[0]}»?`, fig, svar: x[1], hint: "Finn navnet til venstre, og gå rett bort til tallet.", losning: `«${x[0]}» begynner på side **${x[1]}**.` }; }
    if (z === 1) { const [q, s] = r.av(b.q); return { type: "valg", sp: `Du lurer på: «${q}» I hvilket kapittel leter du først?`, fig, svar: s, feil: r.trekk(b.k.map(x => x[0]).filter(x => x !== s), 3), hint: "Hvilken overskrift handler om det samme som spørsmålet?", losning: `Svaret står nok i «${s}», på side ${b.k.find(x => x[0] === s)[1]} eller litt etter.` }; }
    const i = r.hel(0, b.k.length - 2), p = r.hel(b.k[i][1] + 1, b.k[i + 1][1] - 1); return { type: "valg", sp: `Du åpner boka på side ${p}. Hvilket kapittel er du i?`, fig, svar: b.k[i][0], feil: b.k.filter((_, j) => j !== i).map(x => x[0]).slice(0, 4), hint: "Kapitlet varer helt til det neste begynner.", losning: `«${b.k[i][0]}» begynner på side ${b.k[i][1]}, og det neste begynner på side ${b.k[i + 1][1]}. Side ${p} ligger mellom dem.` };
  }
});

/* ---------- Nynorsk: de første ordene ---------- */
// bokmål = nynorsk, fra vanligst til litt sjeldnere
const NNORD3 = `jeg=eg;ikke=ikkje;hva=kva;hun=ho;de=dei;bare=berre;hjem=heim;noe=noko;mye=mykje;hvem=kven;melk=mjølk;skole=skule;gutt=gut;fra=frå;hvordan=korleis;uke=veke;hjemme=heime;være=vere;hvorfor=kvifor;hvor=kvar;nå=no;også=òg;sammen=saman;se=sjå;høy=høg;gjøre=gjere;morgen=morgon;begynne=byrje;kjærlighet=kjærleik;noen=nokon`.split(";").map(x => x.split("="));
// nynorsk|bokmål|feil|feil
const NNSET3 = linjer(`Eg er glad.|Jeg er glad.|Jeg er sint.|Hun er glad.
Kva heiter du?|Hva heter du?|Hvor bor du?|Hvem er du sint på?
Ho et eit eple.|Hun spiser et eple.|Hun ser et eple.|De spiser epler.
Guten ser ein rev.|Gutten ser en rev.|Gutten er en rev.|Reven ser en katt.
Hunden søv i senga mi.|Hunden sover i senga mi.|Hunden spiser i senga mi.|Hunden svømmer i sjøen.
Vi har ikkje mjølk.|Vi har ikke melk.|Vi har mye melk.|Vi vil ikke ha melk.
Eg kjem heim klokka tre.|Jeg kommer hjem klokka tre.|Jeg går hjemmefra klokka tre.|De kommer hjem klokka fire.
Dei spelar fotball på skulen.|De spiller fotball på skolen.|Han spiller fotball på skolen.|De ser fotball på kino.
Kven har teke lua mi?|Hvem har tatt lua mi?|Hva har skjedd med lua mi?|Hvor er lua mi?
Kvar er boka mi?|Hvor er boka mi?|Hvem er boka til?|Hver bok er min.
Berre éin bolle er att.|Bare én bolle er igjen.|Alle bollene er borte.|Bollene er bra.
Korleis har du det?|Hvordan har du det?|Hvor har du det?|Hvorfor har du det?
Det var mykje snø i går.|Det var mye snø i går.|Det blir snø i morgen.|Det var ikke noe snø i går.
Jenta les ei bok om dyr.|Jenta leser ei bok om dyr.|Jenta lager ei bok om dyr.|Jentene leser om biler.
No må vi gå heim.|Nå må vi gå hjem.|Nei, vi må ikke gå hjem.|Nå må vi bli her.
Kvifor græt du?|Hvorfor gråter du?|Hvordan griner du?|Hvor graver du?
Eg veit ikkje korleis det går.|Jeg vet ikke hvordan det går.|Jeg vet hvordan det går.|Jeg vet ikke hvor de går.
Om ei veke reiser vi til bestemor.|Om en uke reiser vi til bestemor.|Om ei vik reiser vi med bestemor.|Bestemor reiste for en uke siden.
Dei er heime i kveld.|De er hjemme i kveld.|De går hjem i kveld.|Du er hjemme i kveld.
Eg såg noko rart i skogen.|Jeg så noe rart i skogen.|Jeg så noen i skogen.|Jeg sa noe rart i skogen.
Ho er høgare enn bror sin.|Hun er høyere enn broren sin.|Hun er lavere enn broren sin.|Broren er høyere enn henne.
Vi byrjar i morgon tidleg.|Vi begynner i morgen tidlig.|Vi slutter i morgen tidlig.|Vi begynte tidlig i dag.
Vi gjer det saman.|Vi gjør det sammen.|Vi gir det bort.|Vi gjorde det alene.`);
// nynorsk setning med ord som må velges
const NNFYLL3 = linjer(`[Eg|Jeg|Æg] er ni år.
Vi har [ikkje|ikke|ikkj] sett katten i dag.
[Kva|Hva|Kvem] er klokka?
[Ho|Hun|Hu] syng i kor.
Han går på [skulen|skolen|skålen].
Det er [berre|bare|bærre] to dagar til ferie.
[Dei|De|Di] kjem frå Bergen.
Eg vil ha eit glas [mjølk|melk|mølk].
Når kjem du [heim|hjem|heime]?
[Kven|Hvem|Kva] er den nye læraren?
Det er [mykje|mye|mykke] vatn i elva.
Eg fann [noko|noe|nåke] under steinen.`).map(x => x.join("|"));
const NNTEKST3 = tekster(`
## Katten på taket | 🐈 | 1
Eg har ein katt som heiter Pus.

I går sat ho på taket og mjaua. Ho torde ikkje hoppe ned.

Pappa henta ein stige. Han klatra heilt opp. Då hoppa Pus ned på graset av seg sjølv.

No sit pappa på taket. Han tør ikkje gå ned.
V: Hvem satt på taket først? | Pus | Pappa | En fugl // «I går sat ho på taket.» **Ho** betyr hun, og det er Pus.
V: Hva betyr **ikkje**? | ikke | alltid | litt // «Ho torde ikkje hoppe ned» betyr at hun **ikke** turte.
V: Hva hentet pappa? | en stige | en kopp melk | en fisk // «Pappa henta ein stige.»
V: Hvem sitter på taket til slutt? | Pappa | Pus | Ingen // Pus hoppet ned, men nå tør ikke pappa. // Les de to siste setningene.
R: Sett det i rekkefølge. | Pus sitter på taket. | Pappa klatrer opp. | Pus hopper ned. | Pappa tør ikke gå ned. // Det morsomme er at de bytter plass!
## På skulen | 🎒 | 1.5
Eg heiter Synnøve og går i tredje klasse. Skulen vår er liten. Vi er berre elleve elevar!

I dag regnar det mykje. Då får vi leike inne. Olav og eg byggjer eit tårn av klossar. Det blir høgare enn læraren.

«Kva er det?» spør ho.

«Det er den nye skulen vår», seier Olav.
V: Hvor mange elever er det på skolen? | elleve | tre | tjue // «Vi er berre elleve elevar!»
V: Hvorfor er de inne? | Det regner mye | De er syke | De har prøve // «I dag regnar det mykje.»
P: Hva betyr ordene? | berre = bare | mykje = mye | skulen = skolen // Ordene ligner, men er skrevet litt annerledes.
V: Hvor høyt blir tårnet? | Høyere enn læreren | Like høyt som skolen | Lavere enn Olav // «Det blir høgare enn læraren.» // Finn ordet **høgare**.
V: Er læreren en mann eller en kvinne? | en kvinne | en mann | det står ikke // «Kva er det? spør **ho**.» Ho betyr hun. // Hva heter «hun» på nynorsk?
## Brevet frå havet | 📜 | 2.5
Mari gjekk langs stranda. Då såg ho ei flaske mellom steinane. Inni låg det eit brev.

*Hei! Eg heiter Jónas og bur på Island. Eg kasta denne flaska i sjøen den dagen eg fylte åtte år. Kven er du? Kvar bur du? Skriv til meg!*

Mari sprang heim. «Mamma! Eg har fått ein ven på Island!»

Ho skreiv svar same kvelden. Men ho kasta ikkje flaska i sjøen. Ho brukte frimerke. «Eg vil jo ikkje vente i tre år», sa ho.
V: Hva fant Mari? | ei flaske med brev | en fisk | et frimerke // «Inni låg det eit brev.»
V: Hva spør Jónas om? | Hvem du er, og hvor du bor | Hva du heter, og hva du spiser | Hvor gammel du er // «**Kven** er du? **Kvar** bur du?» Kven er hvem, og kvar er hvor.
V: Hvorfor brukte Mari frimerke? | Det går fortere | Hun hadde ingen flaske | Mamma sa nei til flaske // «Eg vil jo ikkje vente i tre år.» // Hvor lang tid kan en flaske bruke over havet?
V: Hva betyr «Mari sprang heim»? | Mari løp hjem | Mari sang hjemme | Mari hoppet i sjøen // Å springe er å løpe, og **heim** er hjem.
T: Skriv ordet **ven** på bokmål. | venn // På nynorsk kan det skrives **ven** eller **venn**. På bokmål er det **venn**.
## Bjørnen og bringebæra | 🐻 | 3
Ein bjørn og ei jente ville plukke bringebær på same staden.

«Dette er mi side av bekken», brumma bjørnen.

«Ja, men bæra er på mi side», sa jenta.

Dei såg lenge på kvarandre. Begge var svoltne.

«Eg når dei øvste», sa bjørnen til slutt.

«Og eg kjem inn mellom tornane», sa jenta.

Då sola gjekk ned, var korga full og bjørnemagen òg. Sidan har dei plukka saman kvart år.
V: Hva vil begge to ha? | bringebær | fisk | honning // «Ein bjørn og ei jente ville plukke bringebær på same staden.»
V: Hva betyr **svoltne**? | sultne | sinte | svette // De vil ha bær, og magen til bjørnen blir full til slutt. // Hvorfor vil de ha bær?
S: Hvem kan hva? | bjørnen: brumme; nå de øverste bærene | jenta: komme inn mellom tornene // Bjørnen er høy, og jenta er liten og smidig. // Hvem er høyest?
V: Hvorfor gikk det bra? | De samarbeidet | Bjørnen gikk sin vei | Jenta fant andre bær // Hver av dem kunne noe den andre ikke kunne. // Hva skjedde i stedet for krangel?
V: Hva betyr **saman**? | sammen | samme | sann // «Sidan har dei plukka **saman** kvart år.»
## Kvifor er sjøen salt? | 🌊 | 4
Har du svelgt sjøvatn nokon gong? Æsj! Men kvifor er sjøen salt når elvane ikkje er det?

Svaret er at elvane òg har litt salt i seg, berre så lite at vi ikkje kjenner det. Saltet kjem frå steinane. Når det regnar, tek vatnet med seg bitte små delar av fjellet ned til havet.

Så varmar sola opp havet. Vatnet stig opp og blir til skyer, men saltet blir att. Slik har det gått i mange millionar år. Difor er sjøen salt.
V: Hvor kommer saltet fra? | steinene | skyene | fiskene // «Saltet kjem frå steinane.»
V: Er det salt i elvene? | Ja, men bare litt | Nei, ikke noe | Ja, mer enn i sjøen // «… elvane òg har litt salt i seg.» **Òg** betyr også.
R: Hvordan kommer saltet i havet? | Det regner på fjellet. | Vannet tar med seg litt salt. | Elva renner ut i havet. | Vannet stiger opp, men saltet blir igjen. // Vannet går i ring, men saltet samler seg i havet.
V: Hva betyr **difor**? | derfor | dit | da // «**Difor** er sjøen salt.» Det kommer etter forklaringen. // Prøv å bytte ut ordet med hvert av svarene.
V: Hva betyr det at saltet «blir att»? | Det blir igjen | Det blir borte | Det blir varmt // Vannet drar, men saltet er der fortsatt. // Hvorfor blir havet saltere og saltere?
## Snakk så eg skjønar | 📞 | 5
Farfar til Eline bur på Voss, og Eline bur i Oslo. Kvar søndag ringjer dei til kvarandre.

«Korleis har du det?» spør farfar.

«Jeg har det bra», seier Eline. «Jeg har vært på hytta en uke.»

«Ei heil veke!» seier farfar. «Då har du nok ikkje gjort så mange lekser.»

Når dei skriv til kvarandre, skriv farfar nynorsk og Eline bokmål. Dei har aldri tenkt på at det er rart. «Det er to måtar å skrive det same språket på», seier farfar. «Som to par sko. Du kjem fram i begge.»

I sommar skal Eline bu hos farfar i to veker. Ho har alt byrja å seie **eg** av og til. Berre for å kjenne korleis det er.
V: Hvor bor farfar? | på Voss | i Oslo | på hytta // «Farfar til Eline bur på Voss.»
V: Hva sammenligner farfar nynorsk og bokmål med? | to par sko | to telefoner | to hytter // «Som to par sko. Du kjem fram i begge.»
V: Hva mener farfar med at «du kjem fram i begge»? | Begge er like bra å skrive på | Man må ha på seg sko | Nynorsk er for lange turer // Folk forstår deg uansett hvilket av dem du bruker. // Hva er viktigst når du skriver til noen?
S: Hvem skriver hva? | farfar: ei veke; korleis | Eline: en uke; hvordan // Farfar skriver nynorsk, og Eline skriver bokmål. // Hva heter «uke» på nynorsk?
V: Hvorfor sier Eline **eg** av og til? | Hun prøver å snakke litt som farfar | Hun har glemt hvordan man snakker norsk | Farfar har bestemt det // Hun vil kjenne hvordan det er. // Hvem er det som sier «eg» i teksten?
`);
ferdighet({
  id: "l3-nynorsk", fag: "lesing", trinn: 3, kap: "Språk rundt oss", navn: "Nynorsk: de første ordene", ikon: "eg", om: "Eg, ikkje og kva: les norsk på en ny måte.",
  forklar: () => [
    { t: "Norsk kan skrives på **to** måter: **bokmål** og **nynorsk**. Det er det samme språket!", f: kort([["📘", "bokmål"], ["📗", [["nynorsk", "rod"]]]], { s: 20 }) },
    { t: "Mange ord er helt like: sol, katt, fisk. Andre er litt forskjellige.", f: F.tabell([["Bokmål", "Nynorsk"], ["jeg", "eg"], ["ikke", "ikkje"], ["hva", "kva"], ["hun", "ho"]]) },
    { t: "Lurt triks: Mange spørreord på **hv** begynner med **k** på nynorsk. Hva → kva. Hvem → kven.", f: F.brikker(["hva", "→", "kva"], { s: 28, farger: [undefined, "graa", "rod"] }) },
    { t: "Les hele setningen høyt. Da **hører** du ofte hva det betyr!", f: snakk([["👴", "Kva heiter du?"], ["🧒", "Jeg heter Eline!"]]) },
    { t: "Vanlig feil: å tro at det er skrivefeil. «Mjølk» er helt riktig på nynorsk.", f: kort([["🥛", "melk"], "=", ["🥛", [["mjølk", "rod"]]]], { s: 23 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.25, .3, .4, .45, .5][n - 1])) return lesG(NNTEKST3, n, r, { b: .5 });
    const k = r.av([[0, 0, 1], [0, 1, 1], [1, 1, 2, 3], [1, 2, 2, 3], [1, 2, 3, 3]][n - 1]), l = vindu(NNORD3, n, .55);
    if (k === 0) { const v = r.trekk(l, n < 2 ? 3 : 4); return { type: "par", sp: "Hvilke ord betyr det samme? Bokmål til venstre, nynorsk til høyre.", par: v, hint: "Si ordene høyt. De høres ofte litt like ut.", losning: v.map(x => `${x[0]} = **${x[1]}**`).join(" · ") }; }
    if (k === 2) { const t = r.av(NNFYLL3), [a] = /\[([^|]+)/.exec(t).slice(1); return { type: "fyll", sp: "Skriv det på **nynorsk**. Hvilket ord passer?", tekst: t, hint: "Ett av ordene er bokmål, og ett passer ikke i setningen.", losning: `På nynorsk: *${t.replace(/\[([^|]+)\|[^\]]+\]/, "**$1**")}*` }; }
    if (k === 3) { const [b, nn] = r.av(l); return r.sjanse(.5) ? { type: "tekst", sp: `Hva heter **${nn}** på bokmål?`, svar: [b, ...({ kvar: ["hver"], dei: ["dem"], heim: ["heim"], heime: ["heime"], høg: ["høg"], byrje: ["starte", "byrje"], mjølk: ["mjølk"] }[nn] || [])], haand: false, hint: "Si ordet høyt, og bruk det i en setning.", losning: `**${stor1(nn)}** på nynorsk er **${b}** på bokmål.` } : { type: "valg", sp: `Hva heter **${b}** på nynorsk?`, svar: nn, feil: andre(r, NNORD3, 3, x => x[0] === b).map(x => x[1]), hint: "Hvilket ord ligner mest?", losning: `**${stor1(b)}** på bokmål er **${nn}** på nynorsk.` }; }
    const [a, s, x, y] = r.av(vindu(NNSET3, n, .6)); return { type: "valg", sp: "Dette er nynorsk. Hva betyr setningen?", fig: storT(a, 26), svar: s, feil: [x, y], hint: "Finn ordene du kjenner igjen først.", losning: `*${a}* = *${s}*` };
  }
});

/* ---------- Dialekter ---------- */
// Slik noen sier det|slik vi skriver det på bokmål|feil|feil|hvor du kan høre det
const DIA3 = linjer(`Eg e trøtt.|Jeg er trøtt.|Jeg er tørst.|Hun er trøtt.|på Vestlandet
Æ e sulten.|Jeg er sulten.|Du er sulten.|Jeg er sulten på is.|i Nord-Norge og Trøndelag
Ka du gjør?|Hva gjør du?|Hvor går du?|Hvem er du?|i Nord-Norge
Kem e du?|Hvem er du?|Hvor er du?|Hva er det?|i Bergen og Nord-Norge
Åssen går det?|Hvordan går det?|Hvor går det?|Når går det?|på Østlandet
Eg veit ikkje.|Jeg vet ikke.|Jeg vil ikke.|Jeg vet det.|på Vestlandet
Æ veit itj.|Jeg vet ikke.|Jeg vet alt.|Jeg vil ha is.|i Trøndelag
Je trur itte det.|Jeg tror ikke det.|Jeg tror det.|Jeg trenger ikke det.|på Innlandet
Æ ska heim no.|Jeg skal hjem nå.|Jeg skal ut nå.|Jeg er hjemme nå.|i Nord-Norge og Trøndelag
Ho e ikkje heime.|Hun er ikke hjemme.|Hun er hjemme.|Han er ikke hjemme.|på Vestlandet og i Nord-Norge
Me kjem i morgon.|Vi kommer i morgen.|Vi kom i går.|De kommer i morgen.|på Vestlandet
Kor ska dokker?|Hvor skal dere?|Hva vil dere?|Hvem skal dere besøke?|i Nord-Norge
Koffor græt ho?|Hvorfor gråter hun?|Hvor går hun?|Hvordan griner han?|i Nord-Norge`);
const DORD3 = [["jeg", ["eg", "æ", "je"]], ["ikke", ["ikkje", "itj", "itte"]], ["hva", ["ka", "kva"]], ["hvem", ["kem", "kven"]], ["vi", ["me", "vi"]], ["hvordan", ["korleis", "åssen"]]];
const DTEKST3 = tekster(`
## Mjau på dialekt | 🐈‍⬛ | 1
Oda flyttet fra Tromsø til Oslo. Den første dagen sa hun: «Æ heite Oda.»

«Hva sa du?» spurte Emil.

«Æ. Det betyr jeg», sa Oda.

Emil tenkte seg om. «Hva sier katten din, da?»

«Mjau», sa Oda. «Akkurat som din.»
V: Hva betyr «æ»? | jeg | du | katt // Oda forklarer det selv: «Det betyr jeg.»
V: Hvor kommer Oda fra? | Tromsø | Oslo | Bergen // «Oda flyttet fra Tromsø til Oslo.»
V: Hva er morsomt til slutt? | Katter snakker likt overalt | Katten kan snakke mange språk | Emil har ikke katt // Mennesker har dialekter, men mjau er mjau! // Hva spør Emil om?
V: Hvorfor spurte Emil «Hva sa du?» | Han hadde ikke hørt ordet før | Han var sint på den som spurte | Han hørte dårlig // Når vi hører et nytt ord, er det lurt å spørre. // Hvordan snakker folk der Emil bor?
## Tante Sigrun og potetene | 🥔 | 2
Tante Sigrun er fra Voss. Når hun er på besøk, lærer vi nye ord.

I går ropte hun fra kjøkkenet: «Kan du henta eit par jordeple?»

Jeg lette i fruktskåla. Der var det bare vanlige epler. Jeg tok med to.

Tante lo så hun måtte sette seg. «Jordeple er poteter!» sa hun.

Vi fikk eplekake til dessert.
V: Hva er jordeple? | poteter | epler | gulrøtter // Tante forklarer det til slutt.
V: Hvorfor kan man kalle poteten et «jordeple»? | Den er rund og vokser i jorda | Den smaker akkurat som et eple | Den vokser på trær // Jord + eple. Det er egentlig et fint navn! // Hvor vokser poteter?
V: Hvorfor lo tante? | Barnet hadde misforstått på en søt måte | Barnet hadde sølt mat på den fine duken | Maten var brent // Hun lo ikke for å være slem.
V: Hva tror du de laget av eplene? | eplekake | potetmos | suppe // «Vi fikk eplekake til dessert.»
U: Fullfør. | Tante ville ha [poteter/epler], men fikk [epler/poteter]. // Ordet betydde noe annet enn barnet trodde.
## Elleve språk i 3B | 🌍 | 3
I klasse 3B spurte læreren: «Hvilke språk snakker dere hjemme?»

De lagde en liste på tavla. Først kom norsk, så engelsk, polsk, arabisk og somali. Så kom tamilsk, samisk, urdu og spansk. Til slutt rakte Jonas opp hånda.

«Mamma og jeg snakker tegnspråk», sa han. «Det er også et språk.»

«Det er ti», sa læreren. «Noen flere?»

Det ble stille. Så sa lille Kaja: «Jeg snakker røverspråket med storesøster.»

Læreren tenkte seg om. Så skrev hun det opp hun også.
V: Hvor mange språk ble det på lista? | elleve | ti | ni // Ti ekte språk, og så røverspråket. // Hva skrev læreren opp helt til slutt?
V: Hvem snakker tegnspråk? | Jonas og mamma | Kaja og storesøster | Læreren // «Mamma og jeg snakker tegnspråk.»
V: Hvordan snakker man tegnspråk? | Med hender, ansikt og kropp | Ved å hviske | Ved å tegne bokstaver på papir // Tegnspråk er et helt språk med egne ord og regler. // Hvilket ord ligger inni «tegnspråk»?
V: Hvorfor måtte læreren tenke seg om? | Røverspråket er en språklek, ikke et vanlig språk | Hun kunne ikke skrive det | Hun likte ikke Kaja // Men det var hyggelig av henne å ta det med. // Er røverspråket et språk som noen har som morsmål?
V: Hva viser teksten? | Det finnes mange språk i en klasse | Alle må snakke likt | Norsk er vanskeligere enn alle andre språk // Lista ble lang! // Hva kunne en annen klasse ha på lista si?
## Den nye på laget | ⚽ | 4
«Ka du heite?» spurte den nye gutten på håndballaget.

Noen fniste. «Kaka?» sa Trym. «Heter jeg kaka?»

Gutten så ned. Resten av treningen sa han ingenting. Han scoret fem mål, men han sa ingenting.

I garderoben satte Leah seg ved siden av ham. «Bestemora mi er fra Bodø», sa hun. «Hun sier også **ka**. Når hun ringer, begynner jeg å snakke sånn selv, uten å merke det.»

«Æ har prøvd å snakke som dokker», sa gutten. «Men da høres æ ut som en på tv.»

Trym hadde hørt det. Han klødde seg i nakken. «Du», sa han. «Unnskyld for det med kaka. Ka du heite?»

Gutten smilte. «Isak», sa han.
V: Hva betyr «Ka du heite?» | Hva heter du? | Liker du kake? | Hvor bor du? // **Ka** betyr hva.
V: Hvorfor sluttet Isak å snakke? | Noen lo av måten han snakket på | Han var sliten | Han hadde vondt i halsen den dagen // Det gjør vondt når noen ler av stemmen din. // Hva gjorde de andre rett før han ble stille?
V: Hvordan hjalp Leah? | Hun fortalte at bestemora snakker på samme måte | Hun kjeftet på Trym | Hun ga ham en kake // Da skjønte Isak at han ikke var alene.
V: Hvorfor sier Trym «Ka du heite?» til slutt? | For å være vennlig og vise at det er greit | For å erte ham mer | Fordi han kommer fra Bodø // Først sier han unnskyld. // Hva sier Trym rett før?
V: Hva mener Isak med at han «høres ut som en på tv»? | At det ikke er ekte for ham | At han vil bli skuespiller | At han snakker for høyt // Dialekten hans er en del av hvem han er. // Hvordan er det å snakke på en måte som ikke er din egen?
## Hva heter det hos deg? | 🗣️ | 5
Det finnes ikke ett riktig navn på alt. I Norge kan en og samme ting ha mange navn, alt etter hvor du er.

Ta den aller første skiva på brødet, den med skorpe på hele den ene siden. Mange kaller den **skalken**. Andre sier **endestykket**.

Eller tenk på leken der én skal løpe etter de andre og røre ved dem. Noen kaller den **sisten**. Andre sier **har'n** eller **tikken**. Alle mener den samme leken!

Derfor er det lurt å spørre når du er på et nytt sted: «Hva heter det hos deg?» Da får du et nytt ord, og kanskje en ny venn.

Dialekter er ikke gale eller riktige. De forteller hvor vi kommer fra.
V: Hva er skalken? | den første skiva på brødet | den myke midten av brødet | smøret // Det står i den andre delen.
V: Hva er sisten, har'n og tikken? | tre navn på samme lek | tre ulike leker med ball | tre navn på brød // Én løper etter de andre og prøver å ta dem.
P: Hva er det samme? | skalk = endestykke | sisten = tikken // To ord kan være navn på den samme tingen. // Hvilke ord handler om brød?
V: Hva er forfatteren mest opptatt av? | At alle måter å snakke på er like gode | At alle bør slutte å si ulike ord for skalk | At brød er sunt // Les de to siste setningene. // Hva står det helt til slutt?
V: Hva er lurt når du ikke forstår et ord? | Spørre hva det betyr | Le av det | Late som ingenting // «Hva heter det hos deg?»
`);
ferdighet({
  id: "l3-dialekt", fag: "lesing", trinn: 3, kap: "Språk rundt oss", navn: "Vi snakker ulikt", ikon: "🗣️", om: "Æ, eg, je og jeg: dialekter og språk rundt oss.",
  forklar: () => [
    { t: "I Norge snakker vi på mange måter. Det kalles **dialekter**.", f: snakk([["👩", "Æ e trøtt."], ["👨", "Eg e trøtt."], ["🧒", "Jeg er trøtt."]]) },
    { t: "Alle tre sa det samme! **Æ**, **eg** og **jeg** er samme ord på ulike dialekter.", f: kort([["👩", [["æ", "rod"]]], "=", ["👨", [["eg", "bla"]]], "=", ["🧒", [["jeg", "gronn"]]]], { s: 28 }) },
    { t: "Hører du et ord du ikke kan? Se på **resten** av setningen, eller spør: Hva betyr det?", f: snakk([["👩", "Ka du gjør?"], ["🧒", "Jeg leser! Hva gjør du?"]]) },
    { t: "Noen har enda flere språk hjemme: samisk, polsk, tegnspråk eller somali. Å kunne flere språk er en **superkraft**.", f: em("🦸") },
    { t: "Vanlig feil: å tro at én dialekt er mer riktig enn en annen. **Ingen dialekt er feil.** De forteller hvor vi kommer fra.", f: snakk([["👨", "Kem snakker rart?"], ["🧒", "Ingen!"]]) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.25, .3, .35, .45, .55][n - 1])) return lesG(DTEKST3, n, r, { b: .6 });
    const k = r.av([[0, 0, 1], [0, 1, 1, 2], [0, 1, 2], [0, 1, 2, 3], [0, 2, 3, 3]][n - 1]), [d, s, a, b, hvor] = r.av(DIA3), los = `«${d}» betyr **${s}** Slik kan du høre det ${hvor}.`;
    if (k === 1) { const l = r.trekk(DIA3.filter((x, i, q) => q.findIndex(y => y[1] === x[1]) === i), n < 3 ? 3 : 4); return { type: "par", sp: "Hva betyr det folk sier?", par: l.map(x => [`«${x[0]}»`, x[1]]), hint: "Les det høyt. Hva ligner det på?", losning: l.map(x => `«${x[0]}» = ${x[1]}`).join("\n") }; }
    if (k === 2) { const v = r.trekk(DORD3.slice(0, n < 4 ? 3 : 4), n < 4 ? 2 : 3); return { type: "sorter", sp: "Hvilke ord betyr det samme?", kurver: v.map(x => x[0]), ting: v.flatMap((x, i) => x[1].filter(y => y !== x[0]).map(y => [y, i])), hint: "Prøv ordet i en setning: «… er trøtt.» «Jeg vet …»", losning: v.map(x => `**${x[0]}**: ${x[1].join(", ")}`).join("\n") }; }
    if (k === 3) { const ja = r.sjanse(.5); return { type: "valg", sp: `«${d}» Betyr det «${ja ? s : a}»?`, valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", hint: "Les hvert ord høyt.", losning: los }; }
    return { type: "valg", sp: `Noen sier: «${d}» Hva betyr det?`, svar: s, feil: n < 2 ? [a] : [a, b], hint: "Les det høyt, og bytt ut ett ord om gangen.", losning: los };
  }
});

/* ---------- Ord på mange språk ---------- */
// Rekkefølge: norsk, svensk, dansk, engelsk, tysk, fransk, spansk, polsk, finsk, nordsamisk
const SPRAK3 = ["norsk", "svensk", "dansk", "engelsk", "tysk", "fransk", "spansk", "polsk", "finsk", "nordsamisk"], FLAGG3 = { svensk: "🇸🇪", dansk: "🇩🇰", engelsk: "🇬🇧", tysk: "🇩🇪", fransk: "🇫🇷", spansk: "🇪🇸", polsk: "🇵🇱", finsk: "🇫🇮" };
const ORD10 = linjer(`hei|hej|hej|hello|hallo|bonjour|hola|cześć|hei|bures
takk|tack|tak|thank you|danke|merci|gracias|dziękuję|kiitos|giitu
én|en|en|one|eins|un|uno|jeden|yksi|okta
to|två|to|two|zwei|deux|dos|dwa|kaksi|guokte
tre|tre|tre|three|drei|trois|tres|trzy|kolme|golbma
ja|ja|ja|yes|ja|oui|sí|tak|kyllä|juo
nei|nej|nej|no|nein|non|no|nie|ei|-`);
// Ord som ligner på norsk: norsk|språk=ord;…|emoji
const LIK3 = linjer(`hus|svensk=hus;engelsk=house;tysk=Haus|🏠
melk|svensk=mjölk;dansk=mælk;engelsk=milk;tysk=Milch|🥛
eple|svensk=äpple;dansk=æble;engelsk=apple;tysk=Apfel|🍎
fisk|svensk=fisk;engelsk=fish;tysk=Fisch|🐟
hånd|svensk=hand;engelsk=hand;tysk=Hand|✋
brød|svensk=bröd;engelsk=bread;tysk=Brot|🍞
katt|svensk=katt;dansk=kat;engelsk=cat;tysk=Katze;fransk=chat|🐱
bok|svensk=bok;dansk=bog;engelsk=book;tysk=Buch|📕
natt|svensk=natt;dansk=nat;engelsk=night;tysk=Nacht|🌙
måne|svensk=måne;engelsk=moon;tysk=Mond|🌕
ball|svensk=boll;dansk=bold;engelsk=ball;tysk=Ball|⚽
båt|svensk=båt;dansk=båd;engelsk=boat;tysk=Boot|⛵
stein|svensk=sten;dansk=sten;engelsk=stone;tysk=Stein|🪨
mus|svensk=mus;engelsk=mouse;tysk=Maus|🐭`).map(x => ({ o: x[0], l: x[1].split(";").map(y => y.split("=")), e: x[2] }));
ferdighet({
  id: "l3-hei", fag: "lesing", trinn: 3, kap: "Språk rundt oss", navn: "Hei på ti språk", ikon: "🌍", om: "Hej, hello, bures og hola: finn ord som ligner på våre.",
  forklar: () => [
    { t: "Folk hilser over hele verden, men ordene er forskjellige.", f: snakk([["🧒", "Hei!"], ["👧", "Hola!"], ["👦", "Bures!"], ["👩", "Hej!"]], { p: .8 }) },
    { t: "Noen språk er i **slekt**. Norsk, svensk og dansk er som søsken. Engelsk og tysk er søskenbarn.", f: F.tabell([["språk", "🐱", "📕"], ["norsk", "katt", "bok"], ["svensk", "katt", "bok"], ["dansk", "kat", "bog"], ["engelsk", "cat", "book"], ["tysk", "Katze", "Buch"]]) },
    { t: "Derfor kan du ofte **gjette** hva et ord betyr. Hvilket dyr er en «mouse»?", f: kort([["🐭", "mus"], "=", ["🐭", [["mouse", "rod"]]], "=", ["🐭", [["Maus", "bla"]]]], { s: 22 }) },
    { t: "Andre språk er ikke i slekt med norsk. **Samisk** og **finsk** ligner på hverandre. Se på tallet tre!", f: F.tabell([["norsk", "finsk", "nordsamisk"], ["tre", "kolme", "golbma"], ["to", "kaksi", "guokte"]]) },
    { t: "Pass på: Noen ord **lurer** deg! På polsk betyr «tak» **ja**, men på dansk betyr «tak» **takk**.", f: kort([["🇵🇱", "tak = ja"], ["🇩🇰", "tak = takk"]], { s: 20 }) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 1, 1, 2], [0, 1, 2, 2], [0, 1, 2, 3], [0, 2, 3, 4], [2, 3, 4, 4]][n - 1]), er = x => x !== "-";
    if (k === 0) { const l = r.trekk(LIK3, n < 2 ? 3 : 4), s = r.av(["engelsk", "tysk", "svensk"]); return { type: "par", sp: `Hvilke ord betyr det samme? Til høyre står det **${s}**.`, par: l.map(x => [`${x.e} ${x.o}`, x.l.find(y => y[0] === s)[1]]), hint: "Se på den første bokstaven, og si ordet høyt.", losning: l.map(x => `${x.o} = **${x.l.find(y => y[0] === s)[1]}**`).join(" · ") }; }
    if (k === 1) { const x = r.av(LIK3), [s, o] = r.av(x.l.filter(y => y[1] !== x.o)), f = andre(r, LIK3, n < 2 ? 2 : 3, y => y === x); return { type: "valg", sp: `Hva betyr det ${s}e ordet **${o}**?`, svar: `${x.e} ${x.o}`, feil: f.map(y => `${y.e} ${y.o}`), hint: "Hvilket norsk ord ligner mest?", losning: `**${o}** er ${s} og betyr **${x.o}**.` }; }
    if (k === 2) { const rad = r.av(ORD10.slice(0, 2)), i = r.hel(1, n < 3 ? 6 : 9), an = ORD10.filter(x => x !== rad && er(x[i]) && x[i] !== rad[i]); return { type: "valg", sp: `Hvordan sier man **${rad[0]}** på ${SPRAK3[i]}?`, svar: rad[i], feil: r.trekk(an, n < 3 ? 2 : 3).map(x => x[i]), hint: "Har du hørt noen si det? Det er et ord man sier til andre.", losning: `**${stor1(rad[i])}** er **${rad[0]}** på ${SPRAK3[i]}.` }; }
    if (k === 3) { const v = r.trekk(ORD10.slice(0, 5), 2), ns = r.trekk([1, 2, 3, 4, 5, 6, 7, 8, 9], 6), a = [...new Set(ns.slice(0, 3).map(i => v[0][i]))], b = [...new Set(ns.slice(3).map(i => v[1][i]))]; if (a.length + b.length > 3 && !a.some(x => b.includes(x)) && !a.includes(v[0][0]) && !b.includes(v[1][0])) return { type: "sorter", sp: `Betyr ordet **${v[0][0]}** eller **${v[1][0]}**?`, kurver: [v[0][0], v[1][0]], ting: [...a.map(x => [x, 0]), ...b.map(x => [x, 1])], hint: "Begynn med dem som ligner på norsk.", losning: `${stor1(v[0][0])}: ${a.join(", ")}. ${stor1(v[1][0])}: ${b.join(", ")}.` }; }
    const i = r.av([1, 3, 4, 5, 6, 7, 8, 9]); if (r.sjanse(.5)) return { type: "rekke", sp: `Tell til tre på **${SPRAK3[i]}**. Sett ordene i rekkefølge.`, svar: [ORD10[2][i], ORD10[3][i], ORD10[4][i]], hint: `Tre på ${SPRAK3[i]} er **${ORD10[4][i]}**.`, losning: `${stor1(SPRAK3[i])}: ${ORD10[2][i]}, ${ORD10[3][i]}, ${ORD10[4][i]}.` };
    const x = r.av(LIK3.filter(y => y.l.length > 2)), [a, b] = r.trekk(x.l, 2), z = r.av(LIK3.filter(y => y !== x)), gal = r.av(z.l); return { type: "valg", sp: "Hvilket ord betyr **ikke** det samme som de andre?", svar: gal[1], feil: [...new Set([x.o, a[1], b[1]])], hint: "Si ordene høyt. Hvilke høres ut som slektninger?", losning: `De andre betyr **${x.o}**. **${gal[1]}** er ${gal[0]} og betyr ${z.o}.` };
  }
});
}
