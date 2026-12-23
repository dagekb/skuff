/* Matte 5, kapittel 2 og 3: hva en brøk er, og like store brøker. Figurene og hjelperne ligger i matte-5.js. */
{
const { fr, bl, M, FR, O, TX, G, R, P, C, svg, BR, TB, stang, linje, kuler, hundre, grunnriss, skjermOver, logg, rens, boks, folk, LAGET } = BOKER["matte-5"].hent();
const OR = "oransje", HV = "var(--kort)";
/* Kapittelbildet: fallskjermen på gulvet, fem av åtte felt er sydd på */
const sysalen = () => { const B = 640, H = 350; let u = `<rect width="${B}" height="${H}" rx="12" fill="#d9b48a"/>`; for (let i = 0; i < 8; i++) u += `<path d="M0 ${i * 46 + 20}H${B}" stroke="#b98d60" stroke-width="2"/><path d="M${(i * 173) % 640} ${i * 46 + 20}v46" stroke="#b98d60" stroke-width="2"/>`;
  const p = (i, r) => [212 + r * Math.cos(-Math.PI / 2 + i * Math.PI / 4), 176 + r * Math.sin(-Math.PI / 2 + i * Math.PI / 4)], felt = (i, f, r = 148) => { const a = p(i, r), b = p(i + 1, r), m = p(i + .5, r * .93); return `<path d="M212 176L${rd(a[0])} ${rd(a[1])}Q${rd(m[0])} ${rd(m[1])} ${rd(b[0])} ${rd(b[1])}z" fill="${f}" stroke="#1d1a2f" stroke-width="2.4" stroke-linejoin="round"${f === "none" ? ` stroke-dasharray="7 6"` : ""}/>`; };
  u += [0, 1, 2, 3, 4].map(i => felt(i, "#ff7a1a")).join("") + [5, 6, 7].map(i => felt(i, "none")).join("") + [0, 1, 2, 3, 4, 5].map(i => { const a = p(i, 140), b = p(i, 14); return `<path d="M${rd(a[0])} ${rd(a[1])}L${rd(b[0])} ${rd(b[1])}" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>`; }).join("") + `<circle cx="212" cy="176" r="7" fill="#fff" stroke="#1d1a2f" stroke-width="2"/>`;
  // tre felt som ligger klare, og symaskinen
  u += [[436, 48, 8], [486, 60, 16], [538, 52, 5]].map(([x, y, v]) => `<path d="M0 0L-32 78Q0 94 32 78z" transform="translate(${x} ${y}) rotate(${v})" fill="#ff7a1a" stroke="#1d1a2f" stroke-width="2.4" stroke-linejoin="round"/>`).join("");
  u += G(486, 214, 1, `<path d="M-86 78h176v18h-176z" fill="#4a5068" stroke="#1d1a2f" stroke-width="2.4"/><path d="M40 78V24h-84v22q0 6 -6 6h-14q-6 0 -6 -6V8q0 -22 22 -22h96q24 0 24 24v68z" fill="#8ec5e8" stroke="#1d1a2f" stroke-width="2.6" stroke-linejoin="round"/><path d="M-57 52v22" stroke="#1d1a2f" stroke-width="3"/><path d="M-70 76h28" stroke="#1d1a2f" stroke-width="4"/><circle cx="82" cy="34" r="14" fill="#fff" stroke="#1d1a2f" stroke-width="2.4"/><circle cx="82" cy="34" r="4" fill="#1d1a2f"/><path d="M12 -14v-16h18v16z" fill="#ff7a1a" stroke="#1d1a2f" stroke-width="2.2"/><path d="M12 -26H-57V46" fill="none" stroke="#ff7a1a" stroke-width="1.8"/><path d="M-118 70q24 -14 60 4l12 8h-64z" fill="#ff7a1a" stroke="#1d1a2f" stroke-width="2.2" stroke-linejoin="round"/>`);
  u += G(330, 300, .9, `<circle cx="-14" cy="14" r="11" fill="none" stroke="#c9402f" stroke-width="6"/><circle cx="14" cy="16" r="11" fill="none" stroke="#c9402f" stroke-width="6"/><path d="M-8 4L20 -44M8 6L-14 -46" stroke="#d9dde6" stroke-width="7" stroke-linecap="round"/><circle cx="2" cy="-14" r="3" fill="#1d1a2f"/>`);
  return svg(B, H, `<clipPath id="m5sy"><rect width="${B}" height="${H}" rx="12"/></clipPath><g clip-path="url(#m5sy)">${u}</g>`, "En oransje fallskjerm ligger på gulvet. Fem av åtte felt er sydd på. Tre felt ligger klare ved symaskinen.", 640); };
/* Fire biter med samme areal og ulik form på 4 x 4 ruter */
const fireformer = () => { const l = [[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 1], [1, 1], [0, 2], [1, 2]], [[2, 2], [0, 3], [1, 3], [2, 3]], [[2, 1], [3, 1], [3, 2], [3, 3]]], f = ["rod", "bla", "gul", "gronn"], hvem = {}, s = 34; l.forEach((c, i) => c.forEach(([x, y]) => { hvem[x + "," + y] = i; })); let u = ""; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) u += `<rect x="${6 + x * s}" y="${6 + y * s}" width="${s}" height="${s}" fill="${fv(f[hvem[x + "," + y]])}" fill-opacity=".75" stroke="var(--ink)" stroke-width=".7"/>`; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { if (hvem[x + "," + y] !== hvem[(x + 1) + "," + y]) u += F.linje(6 + (x + 1) * s, 6 + y * s, 6 + (x + 1) * s, 6 + (y + 1) * s, { b: 3.4 }); if (hvem[x + "," + y] !== hvem[x + "," + (y + 1)]) u += F.linje(6 + x * s, 6 + (y + 1) * s, 6 + (x + 1) * s, 6 + (y + 1) * s, { b: 3.4 }); } return svg(148, 148, u + R(6, 6, 136, 136, "none", { w: 3.4 }), "Et kvadrat delt i fire biter med ulik form. Hver bit dekker fire ruter.", 150); };
/* En stang med ujevne deler */
const ujevn = (deler, farget, alt) => { let x = 8, u = ""; deler.forEach((w, i) => { u += R(x, 8, w, 38, i < farget ? "rod" : HV); x += w; }); return svg(x + 8, 54, u, alt, 240); };
/* Urskive der de første minuttene er farget */
const urskive = min => { const c = 84, p = (m, r) => [c + r * Math.sin(m * Math.PI / 30), c - r * Math.cos(m * Math.PI / 30)], a = p(min, 74); let u = C(c, c, 74, HV, { w: 3 }) + P(`M${c} ${c}V10A74 74 0 ${min > 30 ? 1 : 0} 1 ${rd(a[0])} ${rd(a[1])}z`, "rod", { o: .55 }); for (let i = 0; i < 60; i++) { const q = p(i, 74), w = p(i, i % 5 ? 70 : 65); u += F.linje(q[0], q[1], w[0], w[1], { b: i % 5 ? 1.2 : 2.6 }); } for (let i = 1; i < 13; i++) { const q = p(i * 5, 53); u += F.tx(q[0], q[1] + 6, i, { s: 16 }); } return svg(168, 168, u + C(c, c, 5, "ink"), `Urskive der strekningen fra 12 til ${min / 5} er farget`, 170); };
/* Måler på gassflaska */
const maaler = (v, { n = 0, tekst = true, maks = 170, alt = "En måler som går fra tom til full" } = {}) => { const c = [90, 88], r = 70, pt = (t, q) => [c[0] - q * Math.cos(t * Math.PI), c[1] - q * Math.sin(t * Math.PI)]; let u = P(`M${c[0] - r} ${c[1]}A${r} ${r} 0 0 1 ${c[0] + r} ${c[1]}`, "none", { w: 5 }); for (let i = 0; i <= (n || 1); i++) { const a = pt(i / (n || 1), r - 12), b = pt(i / (n || 1), r + 3); u += F.linje(a[0], a[1], b[0], b[1], { b: 3 }); } const s = pt(v, r - 16); u += F.linje(c[0], c[1], s[0], s[1], { b: 5, f: "rod" }) + C(c[0], c[1], 8, "ink"); return svg(180, 116, u + (tekst ? TX(22, 110, "tom", { s: 15 }) + TX(158, 110, "full", { s: 15 }) : ""), alt, maks); };
/* Deling av ting: hver ting er en stang delt i n biter, bit k har fargen til person k */
const delt = (ting, pers, { b = 420, farger = ["rod", "bla", "gul", "gronn", "lilla", "turkis"], navn = true, alt } = {}) => { const l = Math.min(150, (b - 20 - (ting - 1) * 14) / ting); let u = ""; for (let i = 0; i < ting; i++) { const x = 8 + i * (l + 14); for (let k = 0; k < pers; k++) u += R(x + k * l / pers, 8, l / pers, 42, farger[k], { o: .8 }); if (navn) u += TX(x + l / 2, 70, `${i + 1}`, { s: 15 }); } const B = 16 + ting * l + (ting - 1) * 14; return svg(B, navn ? 78 : 58, u, alt || `${ting} like ting, hver delt i ${pers} like biter`, B); };
const hentdel = (ting, pers, { b = 420, f = "rod" } = {}) => { const l = Math.min(150, (b - 20 - (ting - 1) * 14) / ting); let u = ""; for (let i = 0; i < ting; i++) u += R(8 + i * l / pers, 8, l / pers, 42, f, { o: .8 }); return svg(l + 16, 58, u + P(`M8 8h${l}v42h${-l}z`, "none", { st: "6 5" }), `${ting} av ${pers} biter`, l + 16); };

/* Kapittelbildet: tre gassflasker med målere som er delt på ulike måter */
const flaskene = () => { const B = 640, H = 330; let u = `<rect width="${B}" height="${H}" rx="12" fill="#dfe9f2"/><rect y="282" width="${B}" height="48" fill="#a9b4c4"/><path d="M0 282H${B}" stroke="#1d1a2f" stroke-width="2.4"/>`;
  [[112, "#e2574c", 4, 3], [312, "#3d7fd6", 8, 6], [512, "#3aa35c", 8, 5]].forEach(([x, f, n, t], j) => { const c = [x, 106], r = 56, pt = (v, q) => [c[0] - q * Math.cos(v * Math.PI), c[1] - q * Math.sin(v * Math.PI)];
    u += `<path d="M${x - 46} 300V196q0 -30 30 -38v-14h32v14q30 8 30 38v104z" fill="${f}" stroke="#1d1a2f" stroke-width="2.6" stroke-linejoin="round"/><rect x="${x - 46}" y="222" width="92" height="36" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><text x="${x}" y="248" font-size="21" font-weight="800" text-anchor="middle" fill="#1d1a2f">${"ABC"[j]}</text><path d="M${x} 146v-20" stroke="#1d1a2f" stroke-width="9"/><circle cx="${x}" cy="${c[1] - 14}" r="76" fill="#fff" stroke="#1d1a2f" stroke-width="3"/><path d="M${c[0] - r} ${c[1]}A${r} ${r} 0 0 1 ${c[0] + r} ${c[1]}" fill="none" stroke="#1d1a2f" stroke-width="3.4"/>`;
    for (let i = 0; i <= n; i++) { const a = pt(i / n, r - 13), b = pt(i / n, r + 2); u += `<path d="M${rd(a[0])} ${rd(a[1])}L${rd(b[0])} ${rd(b[1])}" stroke="#1d1a2f" stroke-width="3"/>`; } const s = pt(t / n, r - 8); u += `<path d="M${c[0]} ${c[1]}L${rd(s[0])} ${rd(s[1])}" stroke="#d8452f" stroke-width="5" stroke-linecap="round"/><circle cx="${c[0]}" cy="${c[1]}" r="7" fill="#1d1a2f"/><g font-size="14" font-weight="700" fill="#1d1a2f" text-anchor="middle"><text x="${x - 48}" y="${c[1] + 20}">tom</text><text x="${x + 48}" y="${c[1] + 20}">full</text></g>`; });
  return svg(B, H, u, "Tre gassflasker med målere. Måler A er delt i fire og viser tre. Måler B er delt i åtte og viser seks. Måler C er delt i åtte og viser fem.", 640); };

BOKER["matte-5"].mer = [...(BOKER["matte-5"].mer || []), () => rens([
/* ==================== 2 HVA ER EN BRØK? ==================== */
{ navn: "Hva er en brøk?", f: sysalen(),
  laer: ["Forklare hva teller og nevner betyr", "Finne brøken av én ting og av mange ting", "Se at brøkstreken er et deletegn", "Plassere brøker på tallinja", "Vise den samme brøken med tegning, ord, tall og tallinje"],
  inn: [
    logg("Loggbok, 54 dager igjen", `Fallskjermen skal ha åtte felt. Tuva har tegnet ett av dem på papp, og så har hun klippet åtte helt like av oransje stoff. «Er ett av dem større enn de andre, begynner den å snurre,» sa Bjørk.

Fem felt er sydd på. Så gikk tråden tom.

Jeg ville skrive i loggen hvor langt vi er kommet. «Fem felt» sier jo ingenting til en som ikke vet hvor mange det skal være. «Litt over halvparten» er nesten bra nok. Men det finnes en måte å skrive det nøyaktig på, med bare to tall.`, "Skrevet av Johanne")
  ],
  del: [
  { navn: "Brøk som del av en hel", ferd: ["m5-brok-del"], km: "KM13266 KM13267", antall: 1, inn: [
    `Fem av åtte like store felt er sydd på. Da er fallskjermen fem åttedeler ferdig. Vi skriver det som en **brøk**:`,
    { f: svg(500, 200, G(8, 0, 1, skjermOver([OR, OR, OR, OR, OR, "", "", ""], { s: 196 }).replace(/<svg[^>]*>|<\/svg>/g, "")) + BR(270, 96, [5, 8], { s: 46 }) + F.linje(306, 72, 332, 62, { b: 2 }) + F.linje(306, 128, 332, 138, { b: 2 }) + TX(338, 58, "teller", { s: 19, a: "start", v: 800 }) + TX(338, 78, "så mange deler har vi", { s: 14, a: "start", v: 500 }) + TX(338, 140, "nevner", { s: 19, a: "start", v: 800 }) + TX(338, 160, "så mange like deler er det i alt", { s: 13, a: "start", v: 500 }), "Fallskjerm med 8 felt der 5 er oransje, og brøken fem åttedeler med teller og nevner", 540) },
    `**Nevneren** gir delene navn, akkurat som et etternavn: *åttedeler*. **Telleren** teller hvor mange vi har av dem. Tre felt mangler, så det som gjenstår, er ${fr(3, 8)}.

Når alle feltene er på plass, har vi ${fr(8, 8)}. Det er hele fallskjermen: ${M(FR(8, 8) + "=1")}. Derfor kan du alltid finne det som er igjen, uten å se på tegningen. Er ${fr(5, 8)} ferdig, mangler det 8 − 5 = 3 åttedeler.`,
    { feil: `«Fem felt er sydd, og tre er ikke sydd. Altså ${fr(5, 3)}.»`, rett: `Nevneren skal telle **alle** delene, også dem som er sydd: 5 + 3 = 8. Riktig brøk er ${fr(5, 8)}.` },
    `### Like store deler

Det er ett ord i forklaringen som er lett å hoppe over: *like*. Tuva kunne ikke klippet åtte felt på øyemål og kalt dem åttedeler. En brøk virker bare når alle delene er like store.`,
    { rad: [{ f: ujevn([96, 60, 44, 24], 1, "En stang delt i fire ulike deler. Den største er rød."), t: `Én av fire deler er rød, men det er **ikke** ${fr(1, 4)}.` }, { f: ujevn([56, 56, 56, 56], 1, "En stang delt i fire like deler. En er rød."), t: `Her er ${fr(1, 4)} rød.` }] },
    `De trenger derimot ikke ha samme *form*. Se på kvadratet under. De fire bitene ser helt ulike ut, men hver av dem dekker akkurat fire små ruter. Alle er ${fr(1, 4)} av kvadratet.`,
    { f: fireformer(), t: "Fire firedeler. Tell rutene i hver bit." },
    { eks: "Hvor stor del av det store kvadratet er blått?", f: svg(150, 150, R(6, 6, 138, 138, HV, { w: 3 }) + R(6, 6, 69, 69, "bla", { o: .7 }) + R(75, 75, 34.5, 69, "bla", { o: .7 }) + F.linje(75, 6, 75, 144, { b: 2.4 }) + F.linje(6, 75, 144, 75, { b: 2.4 }) + F.linje(109.5, 75, 109.5, 144, { b: 2.4 }), "Et kvadrat delt i fire like store ruter. Øverst til venstre er blå. Ruta nederst til høyre er delt i to på langs, og den venstre halvdelen er blå.", 150), los: ["Bitene er ikke like store, så vi kan ikke bare telle dem. Først må vi gjøre dem like.", "Del alle rutene i to, slik den nederst til høyre er delt. Da blir det 8 like biter.", "Den store blå ruta er 2 slike biter, og den smale er 1. Til sammen 3.", `**${fr(3, 8)}** er blått.`] },
    { eks: "Hvor stor del av en time er 20 minutter?", f: urskive(20), los: ["En hel time er 60 minutter. Hele runden på klokka er altså 60 like deler, og vi har 20 av dem: " + fr(20, 60) + ".", "Men klokka har også 12 tall, og det er 5 minutter mellom hvert. 20 minutter er 4 slike steg: " + fr(4, 12) + ".", `Og så kan vi dele runden i bare tre like stykker på 20 minutter: **${fr(1, 3)}** time.`, "Alle tre brøkene er riktige. I kapittel 3 lærer du hvorfor den samme mengden kan ha mange navn."] },
    { rad: [[.9], [.5], [.33], [.75]].map(([v], i) => ({ f: maaler(v, { maks: 130 }), t: "ABCD"[i] })), t: "Måleren på fire gassflasker. Det er ingen streker mellom tom og full." },
    { tenk: `Se på de fire målerne. Hvilken viser omtrent ${fr(3, 4)}? Og ${fr(1, 3)}, ${fr(9, 10)} og ${fr(1, 2)}? Hva så du etter?`, svar: `A viser ${fr(9, 10)}, B ${fr(1, 2)}, C ${fr(1, 3)} og D ${fr(3, 4)}. En lur start er å finne midten. A er nesten full, og D står midt mellom halv og full.` },
    { visste: `For fire tusen år siden skrev egypterne nesten bare brøker med 1 i telleren. Sånne brøker heter **stambrøker**. I stedet for ${fr(3, 4)} skrev de ${fr(1, 2)} + ${fr(1, 4)}. Prøv å tenke deg ${fr(5, 8)} på egyptisk: Det er en halv og en åttedel.` },
    { gjor: `Ta et ark. Brett det nøyaktig på midten én gang, og så én gang til, og én gang til. Ikke brett det ut ennå.

1. Gjett hvor mange deler arket er delt i. Brett ut og tell.
2. Fargelegg ${fr(3, 8)} av arket.
3. Hvor mange deler blir det med **fire** brett? Med fem? Lag en tabell, og se etter et mønster.
4. Ta et nytt ark, og prøv å brette det i **tredeler**. Hvorfor er det så mye vanskeligere?`, navn: "Brett en brøk" }
  ], oppg: [
    O(1, "Hvor stor del er farget?", `a) ${fr(2, 3)} b) ${fr(3, 5)} c) ${fr(5, 6)}`, { f: svg(420, 116, [["a", 2, 3, "rod"], ["b", 3, 5, "bla"], ["c", 5, 6, "gronn"]].map(([n, t, d, f], i) => TX(16, 28 + i * 36, n) + Array.from({ length: d }, (_, k) => R(36 + k * 360 / d, 10 + i * 36, 360 / d, 26, k < t ? f : HV)).join("")).join(""), "Tre stenger med fargede deler", 420) }),
    O(1, `Hva er telleren, og hva er nevneren? a) ${fr(4, 9)} b) ${fr(7, 10)}`, "a) teller 4, nevner 9 b) teller 7, nevner 10"),
    O(2, `Tegn et rektangel, og fargelegg så mye. a) ${fr(5, 6)} b) ${fr(2, 5)} c) Så mye at ${fr(1, 4)} **ikke** er farget.`, `a) 6 like deler, 5 farget b) 5 like deler, 2 farget c) 4 like deler, 3 farget`),
    O(3, `Et vannrør er delt i 12 like lange biter. Rørleggeren har skiftet 7. a) Hvor stor del er skiftet? b) Hvor stor del gjenstår?`, `a) ${fr(7, 12)} b) ${fr(5, 12)}`),
    O(3, `Hvor stor del av en time er dette? a) 30 minutter b) 15 minutter c) 10 minutter d) 45 minutter`, `a) ${fr(1, 2)} b) ${fr(1, 4)} c) ${fr(1, 6)} d) ${fr(3, 4)}`),
    O(4, "Hvor stor del er rød?", `${fr(3, 8)}. Del alt i åttedeler: Den store røde trekanten nederst er 2 slike biter, og den lille øverst er 1.`, { f: svg(150, 150, R(8, 8, 134, 134, HV, { w: 3 }) + P("M75 75L142 142H8z", "rod", { o: .7 }) + P("M75 75V8H8z", "rod", { o: .7 }) + F.linje(8, 8, 142, 142, { b: 2.4 }) + F.linje(142, 8, 8, 142, { b: 2.4 }) + F.linje(75, 8, 75, 75, { b: 2.4 }), "Et kvadrat delt av to diagonaler. Den nederste trekanten er rød. Den øverste trekanten er delt i to, og den venstre halvdelen er rød.", 150) }),
    O(4, "Finn feilen. Even skal vise en tredel. Han tegner en sirkel og setter to loddrette streker, så det blir tre felt ved siden av hverandre. Han farger det i midten.", "Feltene er ikke like store. Det midterste er større enn de to på sidene. En sirkel må deles fra midten og ut, som kakestykker."),
    O(5, `Tegn et rutenett med 4 rader og 6 ruter i hver rad. Lag et flagg der ${fr(1, 2)} er blått, ${fr(1, 4)} er rødt, ${fr(1, 8)} er gult og resten er hvitt. a) Hvor mange ruter er det av hver farge? b) Hvor stor del er hvitt?`, `a) 12 blå, 6 røde, 3 gule og 3 hvite. b) ${fr(3, 24)}, som er det samme som ${fr(1, 8)}.`)
  ] },

  { navn: "Brøk som del av en mengde", ferd: ["m5-brok-mengde"], km: "KM13266 KM13267", antall: 1, inn: [
    `I verktøyskuffen ligger det 12 batterier. Sander tester dem, og 5 er tomme. Her er det ikke én ting som er delt i biter. Den «hele» er **alle batteriene til sammen**.`,
    { f: kuler([[5, "rod"], [7, "graa"]], { kol: 12, r: 14, alt: "12 kuler på rad. 5 er røde og 7 er grå." }), t: `12 batterier i alt. 5 er tomme (røde). Det er ${fr(5, 12)}. De gode er ${fr(7, 12)}.` },
    `Nevneren er hvor mange det er **i alt**, og telleren er hvor mange av dem vi snakker om. Det er den samme regelen som før. Batteriene trenger ikke ligge pent på rad, og de røde trenger ikke ligge ved siden av hverandre.

### Når du kan lage grupper

På laget til skoleturneringen er 8 av 12 spillere fra 5. trinn. Det er ${fr(8, 12)}. Men spillerne kan også stilles opp i like store grupper, og da får brøken et enklere navn:`,
    { f: kuler([[8, "bla"], [4, "graa"]], { kol: 12, ring: 4, r: 13, alt: "12 kuler i tre grupper på fire. To av gruppene er blå." }), t: `Tre grupper med 4 i hver. To av gruppene er blå. ${M(FR(8, 12) + "=" + FR(2, 3))}` },
    `Det er de samme 12 spillerne. Vi har bare telt grupper i stedet for enkeltpersoner.`,
    { eks: "En flaskeautomat har fått 20 flasker. 15 av dem er små. Skriv brøken på to måter.", los: ["Tell enkeltvis: 15 av 20 er " + fr(15, 20) + ".", "Finnes det en gruppestørrelse som passer til både 15 og 20? Fem gjør det.", "15 er 3 femmere, og 20 er 4 femmere.", `Altså er 3 av 4 grupper små: **${M(FR(15, 20) + "=" + FR(3, 4))}**.`] },
    { feil: `På et håndballag er 3 venstrehendte og 9 høyrehendte. «Da er ${fr(3, 9)} venstrehendte.»`, rett: `Her er de venstrehendte sammenlignet med *de andre*, ikke med *alle*. Det er 3 + 9 = 12 på laget. Riktig brøk er ${fr(3, 12)}, eller ${fr(1, 4)}.`, f: kuler([[3, "oransje"], [9, "graa"]], { kol: 12, ring: 3, r: 11, alt: "12 kuler i fire grupper på tre. En gruppe er oransje." }) },
    `### Halvparten av hva?

Halvparten av en liten pose er mindre enn halvparten av en stor. Brøken alene sier ikke *hvor mange* det er. Spør alltid: av **hva**?`,
    { f: svg(480, 106, [[6, 3, 10], [20, 10, 190]].map(([n, h, x]) => { let u = ""; for (let i = 0; i < n; i++) { const k = n === 6 ? 3 : 10; u += C(x + 14 + (i % k) * 27, 24 + Math.floor(i / k) * 30, 11, i < h ? "rod" : "graa"); } return u + TX(x + (n === 6 ? 41 : 135), 96, `${h} av ${n}`, { s: 15 }); }).join(""), "Halvparten av 6 er 3. Halvparten av 20 er 10.", 460), t: `${fr(1, 2)} er 3 det ene stedet og 10 det andre.` },
    `### Baklengs

Noen ganger vet du hvor stor delen er, men ikke hvor mange det er i alt. Idris finner en eske der det står: «${fr(1, 3)} av skruene er lange.» Han teller 4 lange skruer.`,
    { eks: "4 skruer er en tredel. Hvor mange er det i alt?", f: kuler([[4, "bla"], [8, "graa"]], { kol: 12, ring: 4, r: 13, alt: "Tre grupper på fire kuler. Den første er blå." }), los: ["En tredel betyr at skruene er delt i **tre** like store grupper.", "Én gruppe er 4. Da er det 4 i hver av de to andre også.", "3 · 4 = **12 skruer**"] },
    { eks: `14 av fuglene i et tre er grønnfink. Det er ${fr(2, 5)} av alle fuglene. Hvor mange fugler er det?`, los: ["Telleren er 2, så 14 fugler er **to** grupper. Da er det 14 : 2 = 7 i hver gruppe.", "Nevneren er 5, så det er fem slike grupper i alt.", "5 · 7 = **35 fugler**", `Sjekk: ${fr(1, 5)} av 35 er 7, og to slike er 14. Det stemmer.`] },
    { tenk: `I en danseskole går nøyaktig ${fr(4, 9)} av elevene på hiphop. Kan det være 50 elever på danseskolen? Kan det være 54?`, svar: "Elevene må kunne deles i 9 like store grupper. 50 går ikke opp i nigangen, så det kan ikke være 50. 54 : 9 = 6, så da er det 4 · 6 = 24 på hiphop." },
    { gjor: `Finn brøker om dere som er her nå, for eksempel klassen eller dem rundt middagsbordet.

- Hvor stor del har på seg noe blått?
- Hvor stor del har en bokstav i navnet som ikke finnes i navnet ditt?
- Hvor stor del har bursdag i en måned med bokstaven r?

Skriv brøkene. Kan noen av dem skrives enklere med grupper? Lag tre slike spørsmål til, og la noen andre gjette svaret før dere teller.`, navn: "Brøker om oss" }
  ], oppg: [
    O(1, "Hvor stor del av kulene er gule?", `a) ${fr(3, 7)} b) ${fr(2, 10)}, eller ${fr(1, 5)}`, { f: svg(300, 84, TX(12, 26, "a") + [0, 1, 0, 0, 1, 1, 0].map((g, i) => C(40 + i * 26, 20, 10, g ? "gul" : "graa")).join("") + TX(12, 68, "b") + [0, 0, 1, 0, 0, 0, 0, 1, 0, 0].map((g, i) => C(40 + i * 26, 62, 10, g ? "gul" : "graa")).join(""), "To rader med kuler. Noen er gule.", 300) }),
    O(2, "I en korøvelse er det 9 sopraner, 6 alter og 5 basser. a) Hvor stor del synger sopran? b) Hvor stor del synger bass?", `Det er 20 i alt. a) ${fr(9, 20)} b) ${fr(5, 20)}, eller ${fr(1, 4)}`),
    O(2, `Tegn 10 ringer. Fargelegg ${fr(1, 5)} av dem grønne og ${fr(1, 2)} av dem blå. Hvor mange er uten farge?`, "2 grønne og 5 blå. 3 er uten farge."),
    O(3, `a) ${fr(1, 4)} av plassene i bussen er opptatt. Det er 9 personer. Hvor mange plasser har bussen? b) ${fr(3, 7)} av plantene i et drivhus har fått blomster. De er 12. Hvor mange planter er det i alt?`, "a) 4 · 9 = 36 plasser b) 12 : 3 = 4 i hver gruppe, 7 · 4 = 28 planter"),
    O(3, `Skriv en brøk for hver, og gjør den så enkel du kan med grupper. a) 6 av 18 frø har spirt. b) 20 av 25 oppgaver er løst.`, `a) ${M(FR(6, 18) + "=" + FR(1, 3))} b) ${M(FR(20, 25) + "=" + FR(4, 5))}`),
    O(4, `Finn feilen. «I klassen vår er det like mange katteeiere som i klassen til Mina, for hos begge er det ${fr(1, 4)} som har katt.»`, `${fr(1, 4)} av 20 er 5, men ${fr(1, 4)} av 28 er 7. Det er bare like mange hvis klassene er like store.`),
    O(5, `En pose har røde, blå og hvite klinkekuler. ${fr(1, 2)} er røde, ${fr(1, 3)} er blå, og resten er hvite. Det er 4 hvite kuler. Hvor mange kuler er det av hver farge? Tegn gjerne grupper på seks.`, `I hver gruppe på 6 er 3 røde, 2 blå og 1 hvit. 4 hvite betyr 4 grupper: 12 røde, 8 blå og 4 hvite, til sammen 24.`)
  ] },

  { navn: "Brøk er også et delestykke", ferd: ["m5-brok-divisjon"], km: "KM13266 KM13269", antall: 1, inn: [
    `Det er sen kveld i gymsalen. Tre pizzaer, og fire sultne som har sydd fallskjerm: Tuva, Idris, Mei og Sander. Hvor mye får hver?

3 : 4. «Det går ikke,» sier Sander. «Tre er mindre enn fire.»

Det går fint. Svaret blir bare ikke et helt tall. Del **hver** pizza i fire like store biter, så får hver person én bit fra hver pizza:`,
    { f: svg(520, 130, [0, 1, 2].map(i => ["rod", "bla", "gul", "gronn"].map((f, k) => { const c = [66 + i * 128, 62], a = -Math.PI / 2 + k * Math.PI / 2, b = a + Math.PI / 2; return P(`M${c[0]} ${c[1]}L${rd(c[0] + 52 * Math.cos(a))} ${rd(c[1] + 52 * Math.sin(a))}A52 52 0 0 1 ${rd(c[0] + 52 * Math.cos(b))} ${rd(c[1] + 52 * Math.sin(b))}z`, f, { o: .8 }); }).join("")).join("") + F.linje(394, 62, 424, 62, { b: 3, pil: true }) + [0, 1, 2].map(k => { const c = [474, 62], a = -Math.PI / 2 + k * Math.PI / 2, b = a + Math.PI / 2; return P(`M${c[0]} ${c[1]}L${rd(c[0] + 42 * Math.cos(a))} ${rd(c[1] + 42 * Math.sin(a))}A42 42 0 0 1 ${rd(c[0] + 42 * Math.cos(b))} ${rd(c[1] + 42 * Math.sin(b))}z`, "rod", { o: .8 }); }).join("") + TX(474, 126, "til Tuva", { s: 14 }), "Tre pizzaer delt i fire biter hver, i fire farger. Tuva får de tre røde bitene, som er tre firedeler av en pizza.", 520), t: `Tuva får de røde bitene: ${fr(1, 4)} + ${fr(1, 4)} + ${fr(1, 4)} = ${fr(3, 4)}` },
    `Altså er ${M("3:4=" + FR(3, 4))}. Det gjelder alltid, og det er grunnen til at tegnet ser ut som det gjør: **Brøkstreken er et deletegn.** Tallet som skal deles, står øverst. Det vi deler på, står nederst.`,
    { regel: `${M("3:4=" + FR(3, 4))}

Det som deles, står **over** streken. Antallet som skal dele, står **under**.`, navn: "Brøkstreken betyr «delt på»" },
    { tenk: "Idris vil ha færre kutt. Han deler to av pizzaene i halve og den siste i fire. Får alle like mye da også? Hvor mye får hver?", svar: `Ja. Det blir 4 halve og 4 firedeler, altså en halv og en firedel til hver. ${fr(1, 2)} + ${fr(1, 4)} er akkurat ${fr(3, 4)}. Det er den egyptiske måten å skrive det på.` },
    { feil: `Tre pizzaer på fire personer: «${fr(4, 3)}, for det største tallet skal stå øverst.»`, rett: `${fr(4, 3)} er mer enn én hel pizza til hver. Fire personer måtte da ha hatt mer enn fire pizzaer, og de har tre. Er det *flere personer enn ting*, får hver **mindre enn 1**.` },
    `### Når det er mer enn nok

Sju brett med boller skal fordeles på fire boder. Hver bod får først ett helt brett. Da er det tre brett igjen, og dem deler vi i fire, som pizzaene.`,
    { f: delt(7, 4, { b: 560, navn: false }), t: `Hver bod får sju biter: ${M("7:4=" + FR(7, 4) + "=1\\," + FR(3, 4))} brett` },
    { eks: "Fire løpere deler en stafett på 11 km likt. Hvor langt løper hver?", los: [`11 : 4 = ${fr(11, 4)}. Det er et riktig svar, men det sier ikke så mye til en som skal løpe.`, "Hvor mange hele? 4 går 2 ganger i 11, og da er det 3 km igjen å dele.", `De 3 siste kilometerne på fire løpere gir ${fr(3, 4)} km til hver.`, `Hver løper **${bl(2, 3, 4)} km**.`] },
    { eks: "Hva er " + fr(12, 3) + "?", los: ["Les brøkstreken som «delt på»: 12 : 3.", "Det går opp: **4**.", "En brøk kan altså være et helt tall. Tenk på det som tredeler: Tolv tredeler er nok til fire hele."] },
    `### Fra brøk til desimaltall

Tre kroner delt på fire er 75 øre, altså 0,75 kr. Så ${fr(3, 4)} og 0,75 er det samme tallet. Du kan finne det ved å fortsette å dele: 3 er 30 tideler. 30 tideler delt på 4 er 7 tideler, og 2 tideler er igjen. De to er 20 hundredeler, og det gir 5 til hver. Sju tideler og fem hundredeler: 0,75.`,
    { tab: [["Delestykke", "Brøk", "Desimaltall"], ["1 : 2", fr(1, 2), "0,5"], ["1 : 4", fr(1, 4), "0,25"], ["3 : 4", fr(3, 4), "0,75"], ["1 : 5", fr(1, 5), "0,2"], ["1 : 10", fr(1, 10), "0,1"]], t: "Verdt å kunne utenat. Du møter dem igjen i kapittel 5." },
    { snakk: `Du kommer sent til en fest, og det er tre bord å velge mellom. Pizzaen deles likt på dem som sitter ved bordet, og du regner med deg selv.

- **Bord A:** 3 pizzaer, og dere blir 4
- **Bord B:** 4 pizzaer, og dere blir 6
- **Bord C:** 2 pizzaer, og dere blir 3

Hvor får du mest? Er det noen bord der du får like mye? Tegn til dere er helt sikre.`, navn: "Hvor vil du sitte?" }
  ], oppg: [
    O(1, "Skriv som brøk. a) 2 : 5 b) 7 : 8 c) 1 : 6 d) 9 : 4", `a) ${fr(2, 5)} b) ${fr(7, 8)} c) ${fr(1, 6)} d) ${fr(9, 4)}`),
    O(1, `Skriv som et delestykke, og regn ut. a) ${fr(8, 2)} b) ${fr(15, 5)} c) ${fr(6, 6)} d) ${fr(28, 4)}`, "a) 8 : 2 = 4 b) 15 : 5 = 3 c) 6 : 6 = 1 d) 28 : 4 = 7"),
    O(2, "Får hver mindre enn én, akkurat én eller mer enn én? a) 5 appelsiner på 8 barn b) 6 pærer på 6 barn c) 10 vafler på 7 barn", `a) mindre: ${fr(5, 8)} b) akkurat 1 c) mer: ${fr(10, 7)}`),
    O(3, "Tre venner deler to plater sjokolade likt. a) Tegn platene, og vis hva den ene får. b) Skriv svaret som en brøk.", `a) Del hver plate i tre like deler. Hver venn får én del fra hver plate. b) ${fr(2, 3)} plate`),
    O(3, "Skriv svaret med hele og en brøk. a) 9 meter snor deles i 4 like lange biter. b) 13 liter saft deles på 5 kanner.", `a) ${M(FR(9, 4) + "=2\\," + FR(1, 4))} m b) ${M(FR(13, 5) + "=2\\," + FR(3, 5))} liter`),
    O(4, `Skriv svaret som et desimaltall. a) 1 : 2 b) 3 : 2 c) 5 : 4 d) 7 : 10`, "a) 0,5 b) 1,5 c) 1,25 d) 0,7"),
    O(4, `Lag en fortelling om deling der svaret er ${fr(3, 5)}. Lag en til der svaret er ${fr(5, 3)}. Hva er byttet om?`, "For eksempel: 3 liter maling deles i 5 like bokser, og 5 liter maling deles i 3 like bokser. Det som deles, og antallet det deles på, har byttet plass.", { linjer: 4 }),
    O(5, `Fem personer deler 4 kaker likt. a) Hvor mye får hver? b) Så kommer det en sjette person. De fem har ikke begynt å spise. Hvor mye får hver nå? c) Hvor stor del av én kake gir hver av de fem fra seg? Tenk deg at hver kake er kuttet i 30 like biter.`, `a) ${fr(4, 5)} kake, som er 24 biter. b) ${M(FR(4, 6) + "=" + FR(2, 3))} kake, som er 20 biter. c) 4 biter hver, altså ${fr(4, 30)} av en kake. Fem ganger 4 er 20 biter, og det er akkurat det den sjette får.`)
  ] },

  { navn: "Brøk på tallinja", ferd: ["m5-brok-tallinje"], km: "KM13266 KM13267", antall: 1, inn: [
    `Så langt har en brøk vært en del av noe: et stykke stoff, en skuff med batterier, en pizza. Men en brøk er også et **tall**. Den har sin egen plass på tallinja, akkurat som 3 og 7 har det.

Hvor ligger ${fr(3, 4)}? Del strekningen fra 0 til 1 i fire like lange biter. Hver bit er ${fr(1, 4)}. Gå så tre biter fra 0:`,
    { f: linje({ n: 4, b: 460, hopp: [[0, .25, [1, 4]], [.25, .5, [1, 4]], [.5, .75, [1, 4]]], merk: [[.75, "", "rod"]], navn: true, alt: "Tallinje fra 0 til 1 med tre hopp på en firedel" }), t: `Nevneren sier hvor mange biter det er på én hel. Telleren sier hvor mange du går.` },
    { feil: `«Det skal være firedeler, så jeg setter fire streker mellom 0 og 1.»`, rett: `Fire streker imellom gir **fem** biter, og da er det femdeler. For å få fire biter trengs det bare tre streker imellom. Tell bitene (hoppene), ikke strekene.`, f: svg(460, 150, [[0, 4, "fire streker imellom: femdeler", "rod"], [76, 3, "tre streker imellom: firedeler", "gronn"]].map(([y, n, t, f]) => F.linje(24, y + 24, 436, y + 24, { b: 2.6 }) + F.linje(40, y + 13, 40, y + 35, { b: 3 }) + F.linje(420, y + 13, 420, y + 35, { b: 3 }) + TX(40, y + 54, "0") + TX(420, y + 54, "1") + Array.from({ length: n }, (_, i) => F.linje(40 + 380 * (i + 1) / (n + 1), y + 15, 40 + 380 * (i + 1) / (n + 1), y + 33, { b: 2.4, f })).join("") + TX(230, y + 54, t, { s: 15, f })).join(""), "To tallinjer fra 0 til 1. Fire streker imellom gir fem biter. Tre streker gir fire biter.", 440) },
    `### Forbi 1

Linja stopper ikke på 1, og det gjør ikke brøkene heller. ${fr(5, 3)} er fem hopp på en tredel. Tre av dem tar deg til 1, og så er det to igjen.`,
    { f: linje({ til: 2, n: 3, b: 480, hopp: [[0, 1 / 3], [1 / 3, 2 / 3], [2 / 3, 1], [1, 4 / 3, undefined, "bla"], [4 / 3, 5 / 3, undefined, "bla"]], merk: [[5 / 3, "", "bla"]], navn: true, alt: "Tallinje fra 0 til 2 delt i tredeler, med fem hopp til fem tredeler" }), t: `Tre tredeler til 1, og to til: ${M(FR(5, 3) + "=1\\," + FR(2, 3))}` },
    `### Samme sted, ulike navn

Del den samme linja i to, og så i fire og i åtte. Se hva som skjer med midten:`,
    { f: svg(480, 190, [[2, 26], [4, 84], [8, 142]].map(([n, y], j) => F.linje(20, y, 460, y, { b: 2.6 }) + Array.from({ length: n + 1 }, (_, i) => { const x = 36 + 408 * i / n; return F.linje(x, y - 9, x, y + 9, { b: 2.6 }) + (i && i < n ? BR(x, y + 28, [i, n], { s: 13, f: i / n === .5 ? "rod" : "ink" }) : F.tx(x, y + 29, i ? 1 : 0, { s: 17 })); }).join("") + C(240, y, 6, "rod")).join(""), "Tre tallinjer fra 0 til 1, delt i halve, firedeler og åttedeler. En halv, to firedeler og fire åttedeler ligger på samme sted.", 480), t: `${M(FR(1, 2) + "=" + FR(2, 4) + "=" + FR(4, 8))}. Ett tall, tre navn.` },
    `Når to brøker ligger på samme sted, er de **likeverdige**. De er like mye verdt.`,
    { eks: "Hvilke tall er prikkene på?", f: linje({ fra: 3, til: 5, n: 5, b: 480, merk: [[3.4, "A"], [4.6, "B", "bla"]], alt: "Tallinje fra 3 til 5 delt i femdeler. A står to streker etter 3. B står tre streker etter 4." }), los: ["Linja starter på 3, ikke på 0. Se etter hvor mange **biter** det er fra 3 til 4.", "Det er 5 biter. Hver bit er altså " + fr(1, 5) + ".", `A er to biter etter 3: **${bl(3, 2, 5)}**. B er tre biter etter 4: **${bl(4, 3, 5)}**.`] },
    { eks: `Hvor er ${fr(1, 3)} på en linje som er delt i seksdeler?`, f: linje({ n: 6, b: 420, merk: [[1 / 3, [1, 3]]], alt: "Tallinje fra 0 til 1 delt i seks biter, med prikk etter to biter" }), los: ["Her er strekene tettere enn vi trenger. Vi vil ha tre like lange biter, og det er seks.", "6 : 3 = 2, så hver tredel er **to** små biter.", `${fr(1, 3)} ligger på den andre streken. Samme sted som ${fr(2, 6)}.`] },
    { tenk: `Finn en brøk som ligger mellom ${fr(1, 4)} og ${fr(1, 2)}. Er det flere? Hvor mange tror du det er?`, svar: `For eksempel ${fr(3, 8)} eller ${fr(1, 3)}. Du kan alltid dele linja i enda mindre biter og finne en ny. Det er uendelig mange brøker mellom dem.` },
    { gjor: `Dere trenger en lang hyssing, klesklyper og små lapper.

1. Spenn hyssingen mellom to stoler. Heng lappen 0 i den ene enden og 2 i den andre. Hvor skal 1 henge?
2. Skriv brøker på lappene: ${fr(1, 2)}, ${fr(3, 4)}, ${fr(5, 4)}, ${fr(1, 3)}, ${fr(3, 2)}, ${fr(7, 8)} og noen dere finner på selv.
3. Trekk en lapp hver gang, heng den opp der dere mener den hører hjemme, og forklar hvorfor.
4. Mål til slutt med målebånd. Hvem kom nærmest?`, navn: "Brøkhyssingen" }
  ], oppg: [
    O(1, "Hvilken brøk er hver prikk på?", `A ${fr(1, 5)}, B ${fr(3, 5)} og C ${fr(4, 5)}`, { f: linje({ n: 5, b: 420, merk: [[.2, "A"], [.6, "B", "bla"], [.8, "C", "gronn"]], alt: "Tallinje fra 0 til 1 delt i fem biter med tre prikker" }) }),
    O(2, `Tegn ei tallinje fra 0 til 2, og del hver hel i fire. Sett prikker på ${fr(1, 4)}, ${fr(4, 4)}, ${fr(6, 4)} og ${fr(7, 4)}.`, `${fr(1, 4)} er på den første streken etter 0, ${fr(4, 4)} er på 1, ${fr(6, 4)} er midt mellom 1 og 2, og ${fr(7, 4)} er på den siste streken før 2.`),
    O(3, "Hvilke tall er prikkene på? Svar med hele og en brøk.", `A ${bl(2, 1, 3)} og B ${bl(3, 2, 3)}`, { f: linje({ fra: 2, til: 4, n: 3, b: 420, merk: [[7 / 3, "A"], [11 / 3, "B", "bla"]], alt: "Tallinje fra 2 til 4 delt i tredeler med to prikker" }) }),
    O(3, `Hvor langt er det mellom brøkene på tallinja? a) ${fr(1, 5)} og ${fr(4, 5)} b) ${fr(3, 4)} og ${fr(5, 4)} c) ${fr(5, 6)} og 2`, `a) ${fr(3, 5)} b) ${fr(2, 4)}, som er en halv c) ${fr(7, 6)}`),
    O(4, `En løype er 2 km. Det står en post hver ${fr(1, 5)} km, og den første er ${fr(1, 5)} km fra start. Den siste står i mål. a) Hvor langt fra start er post nummer 7? b) Hvor mange poster er det?`, `a) ${M(FR(7, 5) + "=1\\," + FR(2, 5))} km b) Fem poster på hver kilometer: 10 poster`),
    O(5, `På ei linje er det bare to merker: 0 og ${fr(3, 4)}. Avstanden mellom dem er 12 cm. a) Hvor langt fra 0 er 1? b) Hvor langt fra 0 er ${fr(1, 2)}? c) Hvilket tall står 20 cm fra 0?`, `Tre firedeler er 12 cm, så én firedel er 4 cm. a) 16 cm b) 8 cm c) 5 firedeler: ${M(FR(5, 4) + "=1\\," + FR(1, 4))}`)
  ] },

  { navn: "Samme brøk på mange måter", ferd: ["m5-brok-oversett"], km: "KM13267 KM13269", antall: [1, 0, 1, 1, 1], inn: [
    `Tre femdeler. Du vet nå fem måter å vise det på, og alle betyr det samme tallet.`,
    { tab: [["Måte", "Slik ser det ut", "Hva er 5?", "Hva er 3?"], ["Del av en hel", "ei stang i 5 like biter, 3 farget", "alle bitene", "de fargede"], ["Del av en mengde", "5 kuler, 3 er blå", "alle kulene", "de blå"], ["Tallinje", "3 hopp av 5 på vei til 1", "bitene på én hel", "hoppene fra 0"], ["Delestykke", "3 pizzaer på 5 personer", "personene", "pizzaene"], ["Med ord", "tre femdeler", "navnet på delene", "antallet"]], t: "Fem måter å se " + fr(3, 5) },
    { f: svg(500, 210, TX(14, 28, "Hel", { a: "start", s: 14 }) + Array.from({ length: 5 }, (_, i) => R(110 + i * 72, 8, 72, 32, i < 3 ? "bla" : HV, { o: i < 3 ? .75 : 1 })).join("") + TX(14, 78, "Mengde", { a: "start", s: 14 }) + Array.from({ length: 5 }, (_, i) => C(146 + i * 72, 73, 13, i < 3 ? "bla" : "graa")).join("") + TX(14, 122, "Tallinje", { a: "start", s: 14 }) + F.linje(110, 118, 470, 118, { b: 2.6 }) + Array.from({ length: 6 }, (_, i) => F.linje(110 + i * 72, 110, 110 + i * 72, 126, { b: 2.4 })).join("") + C(326, 118, 7, "bla") + TX(110, 146, "0", { s: 14 }) + TX(470, 146, "1", { s: 14 }) + TX(14, 186, "Deling", { a: "start", s: 14 }) + [0, 1, 2].map(j => Array.from({ length: 5 }, (_, i) => R(110 + j * 124 + i * 22, 168, 22, 28, i === 0 ? "bla" : HV, { o: i === 0 ? .75 : 1, w: 1.6 })).join("")).join(""), "Tre femdeler vist som del av en stang, som tre av fem kuler, som punkt på tallinja og som tre ting delt på fem", 500), t: "Se hvordan den blå biten når like langt på stanga og på tallinja." },
    `Hvorfor trenger vi så mange? Fordi de er gode til ulike ting. Skal du sammenligne to brøker, er stenger fine. Skal du finne ut hvor mange elever det er snakk om, tenker du mengde. Skal du regne, trenger du tallene. Den som kan **bytte** mellom dem, sitter sjelden fast.

### Finn den hele først

Uansett hvilken tegning du får, er det første spørsmålet det samme: Hva er *den hele* her?`,
    { feil: `På bildet er det 3 blå kuler og 1 grå. «${fr(1, 3)}», sier Oda. «${fr(3, 1)}», sier Per.`, rett: `Begge har sammenlignet de blå med de grå. Den hele er **alle fire** kulene. ${fr(3, 4)} er blå, og ${fr(1, 4)} er grå.`, f: kuler([[3, "bla"], [1, "graa"]], { kol: 4, r: 14, maks: 160, alt: "Tre blå kuler og en grå" }) },
    { eks: `Vis ${fr(5, 4)} som tegning, på tallinje, som delestykke og som blandet tall.`, f: svg(460, 118, [0, 1].map(j => Array.from({ length: 4 }, (_, i) => R(20 + j * 206 + i * 49, 8, 49, 32, j * 4 + i < 5 ? "gronn" : HV, { o: j * 4 + i < 5 ? .75 : 1 })).join("")).join("") + F.linje(20, 84, 440, 84, { b: 2.6 }) + Array.from({ length: 9 }, (_, i) => F.linje(20 + i * 51.5, i % 4 ? 77 : 73, 20 + i * 51.5, i % 4 ? 91 : 95, { b: i % 4 ? 2 : 3 })).join("") + [0, 1, 2].map(i => TX(20 + i * 206 + (i ? 0 : 0), 113, i)).join("") + C(20 + 5 * 51.5, 84, 7, "gronn"), "To stenger delt i firedeler med fem biter farget, og en tallinje fra 0 til 2 med prikk på fem firedeler", 460), los: ["Fem firedeler er mer enn én hel, så vi trenger to stenger. Den første blir full, og den andre får én bit.", "På tallinja er det fem hopp på en firedel, altså ett hopp forbi 1.", "Som delestykke: 5 : 4. For eksempel 5 liter saft på 4 kanner.", `Som blandet tall: **${bl(1, 1, 4)}**.`] },
    { eks: `En oppgave sier: «Sju av ni planeter i et dataspill er besøkt.» Hvilken brøk er *ikke* besøkt? Tegn det.`, f: kuler([[7, "gul"], [2, "graa"]], { kol: 9, r: 13, maks: 290, alt: "Ni kuler. Sju er gule og to er grå." }), los: ["Den hele er alle ni planetene. Nevneren er 9.", "Det spørres om dem som *ikke* er besøkt: 9 − 7 = 2.", `**${fr(2, 9)}** er ikke besøkt.`] },
    { tenk: `En klasse har 8 hjelmer. 6 er blå og 2 er røde. 3 av de blå har lykt. Hvor stor del av **alle** hjelmene er blå med lykt? Hvor stor del av **de blå** har lykt? Hvorfor blir det to ulike svar?`, svar: `Av alle: ${fr(3, 8)}. Av de blå: ${fr(3, 6)}, altså halvparten. Den hele er ikke den samme. I det første spørsmålet er det 8 hjelmer, i det andre bare 6.` },
    { gjor: `Lag en kortstokk med brøker. Velg seks brøker, for eksempel ${fr(1, 2)}, ${fr(3, 4)}, ${fr(2, 3)}, ${fr(5, 6)}, ${fr(3, 8)} og ${fr(7, 5)}. Til hver brøk lager dere fire kort: brøken med **tall**, en **tegning**, ei **tallinje** og en liten **historie**.

**Fire like (2 til 4 spillere):** Del ut fire kort til hver. På tur trekker du ett kort fra bunken og kaster ett. Den som først har samlet minst **tre** kort som viser samme brøk, vinner runden. Du må forklare hvorfor kortene passer sammen.`, navn: "Spill: Tre om samme brøk" },
    { tenk: `**Sjekkpunkt 2.** Fallskjermen er ferdig når den er sydd (8 felt), har fått snorer (8 snorer) og er prøvd tre ganger. Laget er kommet hit: alle feltene er sydd, 6 snorer er festet, og den er prøvd én gang. Skriv hver av de tre delene som en brøk, og gjør dem så enkle du kan. Hva må gjøres før sjekkpunktet kan krysses av?`, svar: `Felt: ${M(FR(8, 8) + "=1")}. Snorer: ${M(FR(6, 8) + "=" + FR(3, 4))}. Prøver: ${fr(1, 3)}. Det mangler 2 snorer og 2 prøver.` }
  ], oppg: [
    O(1, `Skriv med ord. a) ${fr(2, 3)} b) ${fr(5, 8)} c) ${fr(1, 2)} d) ${fr(9, 10)}`, "a) to tredeler b) fem åttedeler c) en halv d) ni tideler"),
    O(2, "Hvilken brøk passer til hver tekst? a) 4 av 7 dager var det regn. b) 5 liter vann deles likt på 6 flasker. c) Du har gått 3 av 8 like lange etapper.", `a) ${fr(4, 7)} b) ${fr(5, 6)} c) ${fr(3, 8)}`),
    O(3, `Vis ${fr(2, 3)} på fire ulike måter: som del av et rektangel, som del av 12 kuler, på tallinja og som et delestykke.`, "Rektangel: 3 like deler, 2 farget. Kuler: 8 av 12. Tallinje: 3 biter fra 0 til 1, prikk etter 2. Delestykke: 2 : 3."),
    O(4, `Én av disse passer ikke sammen med de andre. Hvilken? a) 6 av 8 plasser er ledige b) 3 : 4 c) tre hopp på ${fr(1, 4)} fra 0 d) 3 røde og 4 blå ballonger, brøken som er rød`, `d) Der er brøken ${fr(3, 7)}. De andre er ${fr(3, 4)}.`),
    O(4, `Lag en historie til ${fr(4, 6)} der den hele er **én ting**, og en der den hele er **mange ting**.`, "For eksempel: En sjokoladeplate har 6 like ruter, og 4 er spist. I en eske er det 6 fargeblyanter, og 4 av dem er spisset.", { linjer: 4 }),
    O(5, `En ballong stiger fra bakken. Etter 25 minutter har den nådd ${fr(1, 4)} av høyden den skal til. Den stiger like fort hele tiden. a) Hvor lang tid tar hele turen opp? b) Hvor stor del av høyden har den nådd etter 60 minutter? Forkort hvis du kan. c) Vis det på ei tallinje der 1 er toppen.`, `a) 4 · 25 = 100 minutter b) ${M(FR(60, 100) + "=" + FR(3, 5))} c) Del linja i fem biter, og sett prikken etter tre.`)
  ] }
  ],
  samf: (() => { const u = [0, 1, 2, 3].map(i => R(20 + i * 52, 10, 52, 34, i < 3 ? "bla" : HV, { w: 2.2 })).join("") + TX(124, 66, "del av en hel", { s: 14.5 }) + [0, 1, 2, 3].map(i => R(18 + i * 54, 92, 50, 34, "none", { r: 17, w: 1.8 }) + C(31 + i * 54, 109, 9.5, i < 3 ? "bla" : "graa") + C(55 + i * 54, 109, 9.5, i < 3 ? "bla" : "graa")).join("") + TX(124, 148, "del av en mengde", { s: 14.5 }) + BR(280, 78, [3, 4], { s: 40 })
      + F.linje(328, 24, 546, 24, { b: 2.6, pil: true }) + [0, 1, 2, 3, 4].map(i => F.linje(336 + i * 48, i % 4 ? 17 : 13, 336 + i * 48, i % 4 ? 31 : 35, { b: i % 4 ? 2 : 3 })).join("") + C(480, 24, 7, "bla") + TX(336, 54, "0") + TX(528, 54, "1") + TX(432, 66, "et tall på tallinja", { s: 14.5 })
      + [0, 1, 2].map(i => { const x = 372 + i * 60; return C(x, 109, 20, HV) + P(`M${x} 109V89A20 20 0 0 1 ${x + 20} 109Z`, "bla") + F.linje(x, 89, x, 129, { b: 1.8 }) + F.linje(x - 20, 109, x + 20, 109, { b: 1.8 }); }).join("") + TX(432, 148, "3 : 4, tre delt på fire", { s: 14.5 });
    return svg(560, 158, u, "Tre firedeler vist på fire måter: tre av fire deler av en stang, tre av fire grupper kuler, et punkt på tallinja mellom 0 og 1, og tre sirkler der en firedel av hver er farget.", 560); })(),
  sam: [
    `**Nevneren** sier hvor mange like deler det er i alt. **Telleren** sier hvor mange av dem vi har.`,
    `Hele tingen er alle delene: ${M(FR(8, 8) + "=1")}.`,
    "Den hele kan være én ting eller en mengde. Spør alltid: brøk av **hva**?",
    `**Brøkstreken er et deletegn:** ${M("3:4=" + FR(3, 4))}.`,
    "En brøk er et tall med sin egen plass på tallinja. Nevneren er antall biter på én hel, og telleren er antall hopp.",
    "Brøker som ligger på samme sted på tallinja, er **likeverdige**."
  ] },

/* ==================== 3 LIKE STORE BRØKER ==================== */
{ navn: "Like store brøker", f: flaskene(),
  laer: ["Utvide og forkorte brøker, og forklare hvorfor verdien er den samme", "Gjøre om mellom uekte brøk og blandet tall", "Avgjøre hvilken av to brøker som er størst, på flere måter"],
  inn: [
    logg("Loggbok, 49 dager igjen", `Vi får låne gass fra festbutikken i byen, men bare det som er igjen i flasker de har brukt av. Det står tre flasker på lageret. «Vi trenger en som er **minst to tredeler full**,» sa Bjørk.

Målerne er delt opp ulikt. På den røde er det fire felt, på de to andre er det åtte. På den røde peker nåla på 3, på den blå peker den på 6, og på den grønne på 5.

«Ta den blå,» sa Idris. «Den har høyest tall.»

Jeg er ikke så sikker.`, "Skrevet av Johanne. Se bildet over."),
    `Målerne sier ${fr(3, 4)}, ${fr(6, 8)} og ${fr(5, 8)}. Kravet er ${fr(2, 3)}. Fire brøker, og tre ulike nevnere. For å finne ut hvem som er mest og minst, må du kunne skrive den samme brøken på nye måter. Det er det dette kapitlet handler om.`
  ],
  del: [
  { navn: "Utvide og forkorte brøk", ferd: ["m5-utvide"], km: "KM13268 KM13267", antall: [1, 1, 0, 1, 1], inn: [
    `Legg måleren på den røde flaska ved siden av den blå, og rett dem ut til to stenger:`,
    { f: stang([{ n: 4, t: 3, f: "rod", navn: [3, 4] }, { n: 8, t: 6, f: "bla", navn: [6, 8] }], { b: 480, strek: [[.75]], alt: "Tre firedeler og seks åttedeler er like langt" }), t: "Like langt. Flaskene er like fulle." },
    `Hver firedel er blitt til to åttedeler. Da blir det dobbelt så mange deler **i alt** (fra 4 til 8), og dobbelt så mange deler som er **fylt** (fra 3 til 6). Men gassen er den samme. Idris så bare på at 6 er mer enn 3, og glemte at bitene er halvparten så store.

Å gjøre det slik kaller vi å **utvide** brøken. Vi ganger teller og nevner med det samme tallet:

$$\\frac{3}{4}=\\frac{3\\cdot 2}{4\\cdot 2}=\\frac{6}{8}$$

Tallet kan være hva som helst. Kutter vi hver femdel i tre, blir ${fr(2, 5)} til ${fr(6, 15)}:`,
    { f: stang([{ n: 5, t: 2, f: "oransje", navn: [2, 5] }, { n: 15, t: 6, f: "oransje", navn: [6, 15] }], { b: 480, strek: [[.4]], alt: "To femdeler og seks femtendeler er like langt" }), t: "Tre ganger så mange biter i alt, og tre ganger så mange fargede." },
    { feil: `«${fr(1, 2)} er det samme som ${fr(2, 3)}, for jeg la til 1 både oppe og nede.»`, rett: `Å **legge til** det samme endrer brøken. Tegn, så ser du det: ${fr(2, 3)} er mer enn en halv. Du må **gange** eller **dele** med det samme oppe og nede.`, f: stang([{ n: 2, t: 1, f: "graa", navn: [1, 2] }, { n: 3, t: 2, f: "rod", navn: [2, 3] }], { b: 400, h: 28, luft: 14, strek: [[.5]], alt: "To tredeler er lenger enn en halv" }) },
    `### Motsatt vei: forkorte

Er det unødvendig mange små biter, kan du slå dem sammen til større. Da **deler** du teller og nevner på det samme tallet. Se på ${fr(12, 20)}. Fire og fire biter blir til én:`,
    { f: stang([{ n: 20, t: 12, f: "gronn", navn: [12, 20] }, { n: 5, t: 3, f: "gronn", navn: [3, 5] }], { b: 480, strek: [[.6]], alt: "Tolv tjuedeler og tre femdeler er like langt" }), t: `${M("\\frac{12:4}{20:4}=" + FR(3, 5))}` },
    { eks: `Forkort ${fr(24, 36)} så mye du kan.`, los: ["Finn et tall som går opp i **både** 24 og 36. Begge er partall, så 2 går opp: " + M(FR(24, 36) + "=" + FR(12, 18)) + ".", "2 går opp en gang til: " + M(FR(12, 18) + "=" + FR(6, 9)) + ".", "Nå går ikke 2 opp i 9, men 3 går opp i begge: " + M(FR(6, 9) + "=" + FR(2, 3)) + ".", `Bare 1 går opp i både 2 og 3. Da er vi framme: **${fr(2, 3)}**.`, "Så du med en gang at 12 går opp i begge tallene, kunne du gjort det i ett hopp. Svaret blir det samme."] },
    { eks: `En plate sjokolade har 24 ruter. Oda skal ha ${fr(5, 6)} av den. Hvor mange ruter er det?`, f: svg(300, 150, Array.from({ length: 24 }, (_, i) => R(8 + (i % 6) * 47, 8 + Math.floor(i / 6) * 33, 47, 33, i % 6 < 5 ? "brun" : HV, { o: i % 6 < 5 ? .6 : 1 })).join(""), "En sjokoladeplate med 4 rader og 6 kolonner. 5 av kolonnene er farget.", 280), los: ["Vi vil ha 24 i nevneren. 6 · 4 = 24, så vi utvider med 4.", "Telleren må ganges med det samme: 5 · 4 = 20.", `${M(FR(5, 6) + "=" + FR(20, 24))}. Det er **20 ruter**.`, "På tegningen er hver kolonne en seksdel, og det er 4 ruter i hver."] },
    { regel: `**Utvide:** Gang teller og nevner med samme tall. Flere og mindre biter.

**Forkorte:** Del teller og nevner på samme tall. Færre og større biter.

Verdien er den samme begge veier.`, navn: "To veier" },
    { tenk: `Er ${fr(10, 15)} og ${fr(14, 21)} like mye? Hvordan kan du finne det ut uten å tegne?`, svar: `Forkort begge. ${M(FR(10, 15) + "=" + FR(2, 3))} (del på 5) og ${M(FR(14, 21) + "=" + FR(2, 3))} (del på 7). De er like mye.` },
    { visste: `I noter står det ofte ${fr(3, 4)} eller ${fr(6, 8)} helt først på linja. Som tall er de like, men som **takt** er de slett ikke det. I ${fr(3, 4)}-takt teller du tre slag, som i en vals: *en*-to-tre. I ${fr(6, 8)}-takt kjennes det som to store slag med tre små i hver: *en*-to-tre-*fire*-fem-seks. En takt kan altså ikke forkortes.` },
    { gjor: `Dere er to til fire, og trenger to terninger og et ark hver.

Kast begge terningene. Lag en brøk med det **minste** tallet øverst. Kaster du 2 og 4, blir det ${fr(2, 4)}. (To like gir et nytt kast.)

- Kan brøken forkortes, får du **2 poeng** for å gjøre det.
- Kan den ikke det, må du utvide den på to ulike måter. Det gir **1 poeng**.
- Tar motspilleren deg i en feil, får motspilleren poengene.

Først til 10. Hvilke kast kan forkortes? Er det mange eller få?`, navn: "Spill: Kort eller lang" }
  ], oppg: [
    O(1, `Fyll inn tallene som mangler.`, "a) 6 b) 10 c) 3 d) 2", { f: svg(420, 78, [["a", 3, 5, "?", 10], ["b", 2, 3, "?", 15], ["c", 9, 12, "?", 4], ["d", 6, 21, "?", 7]].map(([l, a, b, c, d], i) => { const x = i * 105; return TX(x + 10, 44, l, { s: 15 }) + BR(x + 34, 38, [a, b], { s: 19 }) + TX(x + 56, 44, "=", { s: 19 }) + BR(x + 80, 38, [c, d], { s: 19 }); }).join(""), "Fire likheter der telleren i den siste brøken mangler", 420) }),
    O(2, `Utvid med 3. a) ${fr(1, 4)} b) ${fr(5, 6)} c) ${fr(2, 9)}`, `a) ${fr(3, 12)} b) ${fr(15, 18)} c) ${fr(6, 27)}`),
    O(2, `Forkort så mye du kan. a) ${fr(8, 10)} b) ${fr(9, 27)} c) ${fr(18, 24)} d) ${fr(30, 45)}`, `a) ${fr(4, 5)} b) ${fr(1, 3)} c) ${fr(3, 4)} d) ${fr(2, 3)}`),
    O(3, `Hvilke to av brøkene er like mye? ${fr(4, 6)}, ${fr(6, 8)}, ${fr(10, 15)}, ${fr(3, 5)}`, `${fr(4, 6)} og ${fr(10, 15)}. Begge er ${fr(2, 3)}.`),
    O(4, `Finn feilen. Tariq forkorter ${fr(16, 64)} ved å stryke sekserne, og får ${fr(1, 4)}. a) Er svaret riktig? b) Virker metoden på ${fr(26, 65)}? c) Virker den på ${fr(15, 54)}?`, `a) Ja, men bare av flaks: Begge kan deles på 16. b) Ja, også av flaks: ${M("\\frac{26:13}{65:13}=" + FR(2, 5))}. c) Nei. Stryker du femmerne, får du ${fr(1, 4)}, men ${M(FR(15, 54) + "=" + FR(5, 18))}. Å stryke sifre er ikke det samme som å dele.`),
    O(4, `36 av de 48 plassene på et teltområde er opptatt. a) Skriv det som en brøk, og forkort så mye du kan. b) Hvor stor del er ledig?`, `a) ${M(FR(36, 48) + "=" + FR(3, 4))} b) ${fr(1, 4)}`),
    O(5, `En brøk er like mye som ${fr(3, 4)}. Summen av telleren og nevneren er 56. Hvilken brøk er det? Finn en måte som virker for andre summer også.`, `${fr(24, 32)}. I ${fr(3, 4)} er summen 7. Utvider du med 8, blir summen 8 ganger så stor: 56. Del altså summen på 7, og utvid med det tallet.`)
  ] },

  { navn: "Uekte brøk og blandet tall", ferd: ["m5-blandet"], km: "KM13266 KM13267", antall: 1, inn: [
    `Mei trener til langløp på ei løype som er en firedels kilometer. Hun løper sju runder. Hvor langt er det?

Sju firedeler: ${fr(7, 4)} km. Det er helt riktig. Men si det til noen på gata, og de vil spørre: «Og hvor langt er *det*?»`,
    { f: stang([{ n: 4, t: 7, antall: 8, f: "lilla", s: 14, i: ["1.", "2.", "3.", "4.", "5.", "6.", "7.", ""] }], { b: 500, venstre: 10, hele: 2, h: 44, strek: [[1]], alt: "To hele kilometer delt i firedeler. Sju av de åtte bitene er farget." }), t: "Fire runder er én hel kilometer. Så er det tre runder til." },
    `Fire firedeler er én hel. Resten er tre firedeler. Altså en hel og tre firedeler, som vi skriver ${bl(1, 3, 4)}. Et slikt tall heter et **blandet tall**, for det er en blanding av et helt tall og en brøk.

${fr(7, 4)} kalles en **uekte brøk**. Det er et rart navn, for det er ingenting galt med den. Den er bare like stor som én hel eller større. Telleren er minst like stor som nevneren.

### Fra uekte brøk til blandet tall

Hvor mange hele er det i ${fr(17, 5)}? Det er fem femdeler i hver hel, så spørsmålet er: Hvor mange femmere er det i 17? Det er et delestykke med rest.`,
    { eks: `Skriv ${fr(17, 5)} som blandet tall.`, f: stang([{ n: 5, t: 17, antall: 20, f: "turkis" }], { b: 520, venstre: 10, hele: 4, h: 34, strek: [[1], [2], [3]], alt: "Fire hele delt i femdeler. 17 av 20 biter er farget." }), los: ["17 : 5 = 3 rest 2", "Det blir 3 hele, og 2 femdeler til overs.", `**${bl(3, 2, 5)}**`] },
    `### Tilbake igjen

Når du skal regne videre, er det ofte lettest å ha alt i like biter. Da går du motsatt vei: Kutt opp de hele.`,
    { eks: `Skriv ${bl(2, 1, 3)} som én brøk.`, f: stang([{ n: 3, t: 7, antall: 9, f: "rosa" }], { b: 480, venstre: 10, hele: 3, h: 38, strek: [[1], [2]], alt: "Tre hele delt i tredeler. Sju biter er farget." }), los: ["Hver hel er 3 tredeler. To hele er 2 · 3 = 6 tredeler.", "Så har vi 1 tredel til: 6 + 1 = 7.", `**${fr(7, 3)}**. Regelen er: hele ganger nevner, pluss teller. Men det er tegningen som er grunnen.`] },
    { feil: `«${bl(5, 3, 4)} er 5 + 3 = 8 firedeler.»`, rett: `Da har du regnet hver hel som *én* firedel. Hver hel er **fire** firedeler: 5 · 4 = 20, og 20 + 3 = 23. Riktig er ${fr(23, 4)}. Sjekk: ${fr(8, 4)} er bare 2, og vi startet med mer enn 5.` },
    { feil: `«${bl(2, 1, 3)} betyr 2 ganger ${fr(1, 3)}, for det står ingenting mellom dem.»`, rett: `I et blandet tall er det et **plusstegn** vi ikke skriver: ${M("2\\,\\frac{1}{3}=2+\\frac{1}{3}")}. To ganger en tredel er ${fr(2, 3)}, og det er mindre enn 1.` },
    { eks: `Mellom hvilke hele tall ligger ${fr(29, 8)}?`, f: linje({ til: 5, n: 1, fin: 8, b: 480, merk: [[29 / 8, [29, 8]]], alt: "Tallinje fra 0 til 5 med prikk på tjueni åttedeler" }), los: ["Tell åttedeler oppover i hele: 8, 16, 24, 32.", `${fr(24, 8)} er 3, og ${fr(32, 8)} er 4.`, `29 ligger mellom 24 og 32, så ${fr(29, 8)} er mellom **3 og 4**. Nøyaktig: ${bl(3, 5, 8)}.`] },
    { tab: [["Vi sier", "Blandet tall", "Uekte brøk"], ["halvannen time", bl(1, 1, 2), fr(3, 2)], ["to og en halv liter", bl(2, 1, 2), fr(5, 2)], ["én og en kvart", bl(1, 1, 4), fr(5, 4)], ["tre og to tredeler", bl(3, 2, 3), fr(11, 3)]], t: "Blandede tall er gode å snakke med. Uekte brøker er gode å regne med." },
    { tenk: `Hvilket er størst av ${fr(9, 4)}, ${bl(2, 1, 2)} og ${fr(12, 6)}? Finn ut hvor mange hele det er i hver først.`, svar: `${M(FR(9, 4) + "=2\\," + FR(1, 4))} og ${M(FR(12, 6) + "=2")}. Alle har 2 hele. ${bl(2, 1, 2)} er størst.` },
    { gjor: `Finn et kvartlitersmål (${fr(1, 4)} liter er 2,5 dl) og et stort litermål eller en bøtte.

1. Hell 5 kvartliter i bøtta. Hvor mange liter tror du det er? Skriv det både som uekte brøk og som blandet tall. Mål etterpå.
2. Hvor mange kvartlitere må til for å få ${bl(2, 3, 4)} liter?
3. Den ene finner på et blandet tall, den andre sier hvor mange kvartlitere det er. Bytt.`, navn: "Kvartlitere" }
  ], oppg: [
    O(1, `Skriv som blandet tall. a) ${fr(5, 2)} b) ${fr(4, 3)} c) ${fr(9, 4)} d) ${fr(11, 5)}`, `a) ${bl(2, 1, 2)} b) ${bl(1, 1, 3)} c) ${bl(2, 1, 4)} d) ${bl(2, 1, 5)}`),
    O(1, `Skriv som uekte brøk. a) ${bl(1, 1, 4)} b) ${bl(3, 1, 2)} c) ${bl(2, 2, 3)}`, `a) ${fr(5, 4)} b) ${fr(7, 2)} c) ${fr(8, 3)}`),
    O(2, `En kake er delt i 8 stykker. Det er spist 19 stykker på en fest. a) Hvor mange kaker er det? Skriv det som uekte brøk og som blandet tall. b) Hvor mange kaker måtte de minst ha?`, `a) ${M(FR(19, 8) + "=2\\," + FR(3, 8))} b) 3 kaker`),
    O(3, `Fra minst til størst: ${fr(7, 3)}, ${bl(1, 5, 6)}, ${fr(8, 4)}, ${bl(2, 1, 6)}`, `${bl(1, 5, 6)}, ${M(FR(8, 4) + "=2")}, ${bl(2, 1, 6)}, ${M(FR(7, 3) + "=2\\," + FR(1, 3))}`),
    O(3, `En film varer i 7 kvarter. Hvor mange timer og minutter er det?`, `${M(FR(7, 4) + "=1\\," + FR(3, 4))} time, som er 1 time og 45 minutter.`),
    O(4, `Sander har et mål på ${fr(1, 3)} dl. Han trenger ${bl(4, 2, 3)} dl mel. Hvor mange ganger må han fylle målet?`, `${M("4\\," + FR(2, 3) + "=" + FR(14, 3))}, altså 14 ganger.`),
    O(5, `Bruk sifrene 2, 3 og 5 én gang hver til å lage blandede tall, for eksempel ${bl(3, 2, 5)}. Brøken må være mindre enn 1. a) Finn alle. b) Skriv det største og det minste som uekte brøk.`, `a) ${bl(5, 2, 3)}, ${bl(3, 2, 5)} og ${bl(2, 3, 5)} b) Størst: ${fr(17, 3)}. Minst: ${fr(13, 5)}.`)
  ] },

  { navn: "Sammenligne brøker", ferd: ["m5-sammenlign"], km: "KM13268 KM13266", antall: [1, 1, 0, 1, 1], inn: [
    `Hvilken er størst av ${fr(3, 8)} og ${fr(5, 8)}? Det ser du med en gang, for bitene er like store, og 5 er flere enn 3. Så lett er det ikke alltid. Men ofte finnes det en snarvei, og da er det tallene som sier hvilken.

### 1. Samme nevner: tell bitene

Like store biter. Den som har flest, har mest: ${M(FR(5, 8) + ">" + FR(3, 8))}. Tegnet > betyr «større enn», og åpningen vender alltid mot det største.

### 2. Samme teller: se på størrelsen

${fr(2, 3)} og ${fr(2, 5)}: to biter av hver. Men tredeler er større enn femdeler, for den hele er delt i færre. Da er ${M(FR(2, 3) + ">" + FR(2, 5))}.`,
    { f: stang([{ n: 3, t: 2, f: "bla", navn: [2, 3] }, { n: 5, t: 2, f: "oransje", navn: [2, 5] }], { b: 460, h: 34, alt: "To tredeler er lenger enn to femdeler" }), t: "Like mange biter, men ulik størrelse." },
    { feil: `«${fr(1, 8)} er mer enn ${fr(1, 4)}, for 8 er mer enn 4.»`, rett: `Nevneren teller ikke hvor mye du får. Den sier hvor mange som skal **dele**. Jo flere som deler, desto mindre blir biten: ${M(FR(1, 8) + "<" + FR(1, 4))}.`, f: stang([{ n: 8, t: 1, f: "rod", navn: [1, 8] }, { n: 4, t: 1, f: "gronn", navn: [1, 4] }], { b: 400, h: 28, alt: "En åttedel er halvparten så lang som en firedel" }) },
    `### 3. Mål mot en halv

${fr(3, 7)} og ${fr(5, 9)}. Ulike tellere, ulike nevnere. Men halvparten av 7 er 3,5, så ${fr(3, 7)} er litt **mindre** enn en halv. Halvparten av 9 er 4,5, så ${fr(5, 9)} er litt **mer**. Da er det avgjort.`,
    { f: stang([{ n: 7, t: 3, f: "lilla", navn: [3, 7] }, { n: 9, t: 5, f: "gronn", navn: [5, 9] }], { b: 460, h: 34, strek: [[.5]], alt: "Tre sjudeler stopper før midten. Fem nideler går forbi midten." }), t: "Den blå streken er midten." },
    `### 4. Hvor mye mangler på en hel?

${fr(7, 8)} og ${fr(5, 6)} er begge nesten hele. Den første mangler ${fr(1, 8)}, den andre mangler ${fr(1, 6)}. En åttedel er det minste hullet, så ${fr(7, 8)} er nærmest 1 og størst.

### 5. Den som alltid virker: samme nevner

Finner du ingen snarvei, gjør du brøkene om til samme nevner. Da er vi tilbake til nummer 1. Nevneren må finnes i begge gangene. For 3 og 4 er det 12.`,
    { eks: `Hvilken er størst av ${fr(2, 3)} og ${fr(3, 4)}?`, f: stang([{ n: 12, t: 8, f: "bla", navn: [2, 3], }, { n: 12, t: 9, f: "rod", navn: [3, 4] }], { b: 460, h: 32, alt: "To tredeler er åtte tolvdeler. Tre firedeler er ni tolvdeler." }), los: ["Tregangen: 3, 6, 9, **12**. Firegangen: 4, 8, **12**. Vi bruker tolvdeler.", `${M(FR(2, 3) + "=" + FR(8, 12))} (utvidet med 4) og ${M(FR(3, 4) + "=" + FR(9, 12))} (utvidet med 3).`, `9 er mer enn 8, så **${fr(3, 4)} er størst**. Det skiller bare en tolvdel.`] },
    { eks: `Sorter ${fr(5, 6)}, ${fr(3, 8)}, ${fr(1, 2)} og ${fr(3, 5)} fra minst til størst.`, los: [`${fr(3, 8)} er mindre enn en halv, for halvparten av 8 er 4. Den kommer først, og så ${fr(1, 2)}.`, `${fr(3, 5)} og ${fr(5, 6)} er begge over en halv. ${fr(3, 5)} mangler ${fr(2, 5)} på en hel, og ${fr(5, 6)} mangler bare ${fr(1, 6)}.`, `**${fr(3, 8)}, ${fr(1, 2)}, ${fr(3, 5)}, ${fr(5, 6)}**. Vi trengte ikke regne om en eneste brøk.`] },
    { tenk: `Du har en brøk og legger til 1 både oppe og nede, slik at ${fr(2, 3)} blir ${fr(3, 4)}. Blir brøken større eller mindre? Prøv med ${fr(1, 2)}, ${fr(4, 5)} og ${fr(5, 4)}.`, svar: `Er brøken mindre enn 1, blir den større: ${M(FR(1, 2) + "<" + FR(2, 3))} og ${M(FR(4, 5) + "<" + FR(5, 6))}. Hullet opp til en hel blir mindre. Men ${fr(5, 4)} er over 1, og ${fr(6, 5)} er *mindre*. Brøken nærmer seg alltid 1.` },
    { gjor: `Dere er to og trenger kortene fra ess til ni i én eller to farger. Ess er 1.

1. Trekk to kort hver. Legg det minste over det største, så du får en brøk under 1. (Får du to like, trekker du et nytt.)
2. Hvem har den største brøken? Den som mener det, må **bevise** det med en av de fem måtene.
3. Riktig bevis gir kortene. Den som har flest til slutt, vinner.

Hvilken er den aller beste brøken du kan få? Hvilken er den dårligste?`, navn: "Spill: Brøkkrig" },
    { tenk: `**Sjekkpunkt 3.** Tilbake til gassflaskene. Rød viser ${fr(3, 4)}, blå viser ${fr(6, 8)} og grønn viser ${fr(5, 8)}. Bjørk vil ha minst ${fr(2, 3)}. Hvilke kan laget bruke? Vis hvordan du vet det.`, svar: `Rød og blå er like fulle, og ${M(FR(3, 4) + "=" + FR(9, 12))} er mer enn ${M(FR(2, 3) + "=" + FR(8, 12))}. De kan brukes begge to. Grønn: ${M(FR(5, 8) + "=" + FR(15, 24))}, og ${M(FR(2, 3) + "=" + FR(16, 24))}. Grønn er akkurat litt for tom.` }
  ], oppg: [
    O(1, `Sett inn <, > eller =. a) ${fr(4, 9)} ___ ${fr(7, 9)} b) ${fr(1, 3)} ___ ${fr(1, 5)} c) ${fr(3, 4)} ___ ${fr(3, 10)}`, "a) < b) > c) >"),
    O(2, `Er brøken mindre enn, lik eller større enn en halv? a) ${fr(4, 9)} b) ${fr(6, 12)} c) ${fr(5, 8)} d) ${fr(7, 15)}`, "a) mindre b) lik c) større d) mindre (halvparten av 15 er 7,5)"),
    O(3, `Hvilken er størst? Skriv også hvordan du tenkte. a) ${fr(3, 5)} eller ${fr(3, 7)} b) ${fr(5, 11)} eller ${fr(4, 7)} c) ${fr(9, 10)} eller ${fr(7, 8)} d) ${fr(5, 6)} eller ${fr(7, 9)}`, `a) ${fr(3, 5)}, samme teller og større biter b) ${fr(4, 7)}, den er over en halv og den andre under c) ${fr(9, 10)}, den mangler bare en tidel d) ${M(FR(5, 6) + "=" + FR(15, 18))} er mer enn ${M(FR(7, 9) + "=" + FR(14, 18))}`),
    O(3, `Priya traff på 7 av 10 straffekast, og Emil traff på 13 av 20. Hvem traff på størst del?`, `Priya. ${M(FR(7, 10) + "=" + FR(14, 20))}, og det er mer enn ${fr(13, 20)}.`),
    O(4, `Finn en brøk som ligger mellom ${fr(1, 3)} og ${fr(1, 2)}, og en som ligger mellom ${fr(3, 5)} og ${fr(4, 5)}.`, `For eksempel ${fr(2, 5)} (eller ${fr(5, 12)}) og ${fr(7, 10)}.`),
    O(4, `Finn feilen. Amina sier: «Jeg spiste ${fr(1, 2)} pizza og du ${fr(1, 4)}, så jeg spiste mest.» Hva må hun vite før hun kan si det?`, "At pizzaene er like store. En firedel av en familiepizza kan være mer enn en halv av en liten. Vi kan bare sammenligne brøker av den samme hele."),
    O(5, `Bruk fire av sifrene fra 1 til 9, hvert bare én gang, og lag to brøker som er mindre enn 1. a) Lag to brøker som er like mye. b) Lag to brøker som begge er større enn ${fr(1, 2)}, men mindre enn ${fr(3, 4)}.`, `a) For eksempel ${M(FR(1, 2) + "=" + FR(3, 6))} eller ${M(FR(2, 3) + "=" + FR(6, 9))}. b) For eksempel ${fr(3, 5)} og ${fr(4, 7)}.`)
  ] }
  ],
  sam: [
    "**Utvide:** Gang teller og nevner med samme tall. **Forkorte:** Del teller og nevner på samme tall. Verdien er den samme.",
    "Å legge til det samme oppe og nede endrer brøken.",
    `**Uekte brøk til blandet tall:** Del telleren på nevneren. Resten blir ny teller. ${M(FR(17, 5) + "=3\\," + FR(2, 5))}`,
    `**Blandet tall til uekte brøk:** Hele ganger nevner, pluss teller. ${M("2\\," + FR(1, 3) + "=" + FR(7, 3))}`,
    "**Sammenligne:** Se etter samme nevner, samme teller, en halv, eller hva som mangler på en hel.",
    "Finner du ingen snarvei, gjør du begge om til **samme nevner**."
  ] }
])];
}
