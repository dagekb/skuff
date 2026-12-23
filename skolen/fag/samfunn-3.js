/* Stjernereisen: samfunnsfag, 3. trinn, del 1: kartet, landet og de første menneskene i Norge. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-3.js. */
{
/* ---------- Hjelpere (de samme står i samfunn-3b.js) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Spørsmål:  nivå # spørsmål # svar # feil|feil|feil # forklaring # hint # figur (navn i FIG eller et bilde)
   Påstander: nivå # sann # usann (den usanne brukes som feil svar, og den sanne retter den) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const tegnene = e => [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length;
const em = (e, s = 62) => { const k = tegnene(e); return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
// Kort med bilde og ord på rad: [["🏠", "hus"], "→", …]
const kort = (l, { d = .1, p = .55 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => { if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 62, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; } const [e, o] = k, w = Math.max(88, tegnene(e) * 50 + 24, o.length * 12.4 + 18); ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="112" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><text x="${rd(x + w / 2)}" y="62" font-size="44" text-anchor="middle">${e}</text>` + F.tx(x + w / 2, 103, o, { s: 20 }), d + i * p); x += w + 10; });
  return F.svg(x, 122, ut, { maks: Math.min(560, x * 1.15) });
};
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : em(f);
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => ({ n: +n, sp, svar, feil: D(feil), los, hint, fig }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const spm = (Q, n, r, hint) => { const q = r.av(Q.filter(x => x.n === n)); return { type: "valg", sp: q.sp, svar: q.svar, feil: r.trekk(q.feil, 3), fig: figur(q.fig), losning: q.los, hint: q.hint || hint }; };
const sant = (S, n, r, hint, sp = "Hvilke setninger er sanne?") => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
// Ting som skal i kurver: linjer med «kurvnummer # ting # hvorfor»
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
const ogS = l => l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l) + ".";
const sort = (sp, kurver, T0, r, antall, hint) => { const br = r.bland(kurver.map((_, i) => i)), l = r.bland([...kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1))]), ut = [...l]; for (const t of r.bland(T0)) if (ut.length < antall && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [t[0], br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => `**${k}:** ${ogS(ut.filter(t => t[1] === i).map(t => t[0]))}`).join("\n") + (ut.some(t => t[2]) ? "\n" + ut.filter(t => t[2]).slice(0, 2).map(t => t[2]).join(" ") : "") }; };
const parO = (sp, L0, r, antall, hint) => { const l = []; for (const x of r.bland(L0)) if (l.length < antall && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(x => [x[0], x[1]]), hint, losning: l.map(x => `${stor1(x[0])}: ${x[1]}.`).join("\n") }; };
const rekkeO = (sp, L0, r, hint) => { const x = r.av(L0), l = x[1]; return { type: "rekke", sp: x[0] || sp, svar: l, hint: x[2] || hint, losning: "Slik blir det: " + l.map((t, i) => `${i + 1}. ${pkt(t)}`).join(" ") }; };
const fyllO = (L0, n, r, hint) => { const x = r.av(L0.filter(q => +q[0] === n)); return { type: "fyll", sp: "Velg ordet som passer.", tekst: x[1], hint: x[3] || hint, losning: `${x[1].replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x[2] ? " " + x[2] : ""}` }; };

/* ============================== 1. KARTET ============================== */
const STEDER = R(`skole # skolen # 🏫
kirke # kirka # ⛪
sykehus # sykehuset # 🏥
teltplass # teltplassen # ⛺
havn # havna # ⚓
slott # slottet # 🏰
butikk # butikken # 🛒
stasjon # stasjonen # 🚉
fotballbane # fotballbanen # ⚽
museum # museet # 🏛️
badestrand # badestranda # 🏖️
gård # gården # 🐄
bibliotek # biblioteket # 📚
fjelltopp # fjelltoppen # ⛰️
hytte # hytta # 🏡`);
const FORM = { trekant: ["den røde trekanten", "rod"], firkant: ["den blå firkanten", "bla"], sirkel: ["den grønne sirkelen", "gronn"], stjerne: ["den gule stjerna", "gul"], kryss: ["det lilla krysset", "lilla"] };
const formTegn = (k, x, y, s = 13) => { const a = `fill="${FARGE[FORM[k][1]]}" stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"`; return k === "trekant" ? `<path d="M${rd(x)} ${rd(y - s)}l${s} ${rd(s * 1.8)}h${-2 * s}z" ${a}/>` : k === "firkant" ? `<rect x="${rd(x - s * .85)}" y="${rd(y - s * .85)}" width="${rd(s * 1.7)}" height="${rd(s * 1.7)}" ${a}/>` : k === "sirkel" ? `<circle cx="${rd(x)}" cy="${rd(y)}" r="${s}" ${a}/>` : k === "stjerne" ? `<path d="M${Array.from({ length: 10 }, (_, i) => { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? s * .5 : s * 1.15; return rd(x + q * Math.cos(v)) + " " + rd(y + q * Math.sin(v)); }).join("L")}z" ${a}/>` : `<path d="M${rd(x - s * .35)} ${rd(y - s)}h${rd(s * .7)}v${rd(s * .65)}h${rd(s * .65)}v${rd(s * .7)}h${rd(-s * .65)}v${rd(s * .65)}h${rd(-s * .7)}v${rd(-s * .65)}h${rd(-s * .65)}v${rd(-s * .7)}h${rd(s * .65)}z" ${a}/>`; };
const rute = (c, y) => "ABCDEFG"[c] + (y + 1);
// Et tilfeldig kart med ruter: ting = [{ i: ubestemt, b: bestemt, e: bilde, form, c, y }], vann = ruter med vann
const nyttKart = (r, kol, rad, antall, plass) => {
  const celler = r.bland(Array.from({ length: kol * rad }, (_, i) => [i % kol, Math.floor(i / kol)])), p = plass || celler.slice(0, antall), fri = celler.filter(z => !p.some(q => q[0] === z[0] && q[1] === z[1])), st = r.trekk(STEDER, p.length), fo = r.bland(Object.keys(FORM));
  return { kol, rad, ting: p.map(([c, y], i) => ({ i: st[i][0], b: st[i][1], e: st[i][2], form: fo[i % 5], c, y })), vann: fri.slice(0, 2) };
};
const rutekart = (k, { form = false, forklaring = form, skala = "", sti = [], lys = [], d = -1 } = {}) => {
  const c = Math.min(64, 330 / k.kol), x0 = 26, y0 = 26, X = i => x0 + i * c, Y = i => y0 + i * c, W = Math.max(X(k.kol) + 34, form ? 336 : 0), H = Y(k.rad); let ut = "", k2 = 0; const inn = s => d < 0 ? s : A.inn(s, d + k2++ * .3);
  for (let y = 0; y < k.rad; y++) for (let i = 0; i < k.kol; i++) { const v = k.vann.some(q => q[0] === i && q[1] === y); ut += `<rect x="${rd(X(i))}" y="${rd(Y(y))}" width="${rd(c)}" height="${rd(c)}" fill="${v ? "#b9def5" : "#e4f1cd"}" stroke="#86a56f" stroke-width="1.4"/>`; }
  lys.forEach(([i, y]) => { ut += A.vis(`<rect x="${rd(X(i) + 2)}" y="${rd(Y(y) + 2)}" width="${rd(c - 4)}" height="${rd(c - 4)}" fill="#ffd23f" stroke="#1d1a2f" stroke-width="2.5"/>`, d < 0 ? 0 : d + 1.4); });
  for (let i = 0; i < k.kol; i++) ut += F.tx(X(i) + c / 2, 19, "ABCDEFG"[i], { s: 17, f: "rod" }); for (let y = 0; y < k.rad; y++) ut += F.tx(13, Y(y) + c / 2 + 6, y + 1, { s: 17, f: "bla" });
  if (sti.length) ut += A.tegn(`<path d="M${sti.map(([i, y]) => rd(X(i) + c / 2) + " " + rd(Y(y) + c / 2)).join("L")}" fill="none" stroke="${FARGE.rod}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, .3, 1.4);
  k.ting.forEach(t => { const x = X(t.c) + c / 2, y = Y(t.y) + c / 2; ut += inn(form ? formTegn(t.form, x, y, c * .24) : `<text x="${rd(x)}" y="${rd(y + c * .2)}" font-size="${rd(c * .56)}" text-anchor="middle">${t.e}</text>`); });
  const kx = X(k.kol) + 18; ut += F.linje(kx, 72, kx, 44, { b: 3, pil: true, f: "rod" }) + F.tx(kx, 36, "N", { s: 16, f: "rod" }); let h = H + 8;
  if (skala) { ut += `<path d="M${x0} ${H + 9}v9h${rd(c)}v-9" fill="none" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(x0 + c + 10, H + 21, skala, { s: 16, a: "start" }); h += 24; }
  if (forklaring) { k.ting.forEach((t, i) => { const q = x0 + 10 + (i % 2) * 176, y = h + 18 + Math.floor(i / 2) * 32; ut += formTegn(t.form, q, y, 11) + F.tx(q + 20, y + 6, "= " + t.i, { s: 16, a: "start", v: 600 }); }); h += 8 + Math.ceil(k.ting.length / 2) * 32; }
  return F.svg(W, h, ut, { alt: "Et kart med ruter", maks: Math.min(460, W * 1.15) });
};
const RETN = { nord: [0, -1], "øst": [1, 0], "sør": [0, 1], vest: [-1, 0] };
const retning = (dx, dy) => (dy < 0 ? "nord" : dy > 0 ? "sør" : "") + (dx > 0 ? "øst" : dx < 0 ? "vest" : "");
const ruter = v => v === 1 ? "1 rute" : v + " ruter";
const KQ = lesQ(`1 # Hva kaller vi lista som sier hva tegnene på kartet betyr? # Tegnforklaring # Kartbok|Fargelapp|Målebånd # Tegnforklaringen forklarer tegnene og fargene på kartet. # Hva gjør lista for deg? Let etter et ord som sier det.
1 # Hvilken farge har vann på de fleste kart? # Blå # Rød|Gul|Svart # Hav, innsjøer og elver er nesten alltid blå på kart. # Tenk på hvordan havet pleier å se ut på et kart.
1 # Et kart viser et sted sett … # ovenfra # forfra|bakfra|nedenfra # Et kart er tegnet som om du ser rett ned, slik en fugl gjør. # Tenk på en fugl som flyr.
1 # Hvilken himmelretning er vanligvis øverst på kartet? # Nord # Sør|Øst|Vest # Nord er nesten alltid øverst. Derfor peker N-pila oppover. # Se på N-pila på kartene i denne reisen.
2 # På et vanlig kart er nord øverst. Hvor er da sør? # Nederst # Til høyre|Til venstre|I midten # Sør er rett imot nord. Er nord øverst, er sør nederst. # Sør er rett imot nord.
2 # På et vanlig kart er nord øverst. Hvor er da vest? # Til venstre # Til høyre|Nederst|Øverst # Vest er til venstre og øst er til høyre når nord er øverst. # Husk: v for vest og venstre.
2 # Hvorfor bruker kart små tegn i stedet for ekte bilder? # Det blir plass til mye # Tegn er billigere enn foto|Bilder er ikke lov på kart|Tegnene er lettere å fargelegge # På et kart er alt veldig lite. Små tegn tar liten plass og er like overalt på kartet. # Tenk på hvor stort et hus er på et kart over en hel by.
3 # Du skal finne en bygning på et kart over hele byen. Hvilken hjelp er best? # Ruta den ligger i, som C4 # Fargen på taket|Hvem som bor der|Hvor høy bygningen er # Rutene deler kartet i små biter. Da trenger du bare å lete i én rute. # Hva peker rett på ett lite sted på kartet?
3 # Hva forteller målestokken? # Hvor mye kartet er forminsket # Hvor gammelt kartet er|Hvem som har tegnet kartet|Hvor mye kartet koster i butikken # Målestokken sier hvor langt noe på kartet er i virkeligheten. # Tenk på ordet «måle».
3 # Du skal på fottur i skogen. Hvilket kart er best? # Turkart over området # Kart over Europa|Kart over T-banen|Værkart for hele Norge # Turkartet viser stier, bekker og høyder i området du går i. # Hva trenger du å se: stier og bekker, eller land og hav?
4 # Du vil se hvilke land som ligger i Europa. Hvilket kart er best? # Europakart # Bykart over Oslo|Turkart over fjellet|Kart over skolegården # Da må kartet vise et stort område. Et bykart viser bare én by. # Hvor stort område må kartet vise?
4 # Kartet over skolegården og kartet over Norge er like store ark. Hvilket kart viser flest detaljer, som benker og trær? # Kartet over skolegården # Kartet over Norge|Begge viser like mye|Ingen kart kan vise benker # Et kart over et lite område har god plass til detaljer. # Tenk på hvor mye virkelighet som må få plass på arket.
4 # Et tall står ved siden av en fjelltopp: 1204. Hva betyr det? # Toppen er 1204 meter over havet # Det er 1204 kilometer dit|Fjellet er 1204 år gammelt|Toppen ligger i rute 1204 # Tallet ved en topp er høyden over havet, målt i meter. # Tenk på hva folk pleier å måle på et fjell.
4 # Hvorfor er det lurt å se når et kart er laget? # Veier og hus kan være endret # Gamle kart har alltid feil farge|Nye kart er alltid større|Tegnene betyr det motsatte på gamle kart # Det bygges nye veier og hus hele tiden. Et gammelt kart viser hvordan det var før. # Tenk på hva som kan skje i en by på tjue år.
5 # Et gammelt kart viser en åker. Det nye kartet viser et boligfelt på samme sted. Hva forteller det? # Stedet er blitt bebygd # Det ene kartet er tegnet av en baby|Åkeren ligger under vann|Kartene viser to forskjellige land # Når vi sammenligner gamle og nye kart, kan vi se hvordan et sted har forandret seg. # Hva bygger folk når det trengs flere steder å bo?
5 # Mina snur kartet slik at N-pila på kartet peker mot nord ute. Hvorfor gjør hun det? # Da stemmer kart og terreng # Da blir avstanden kortere|Da kan hun lese teksten bedre|Da skinner sola på kartet # Når kartet er snudd riktig vei, ligger det du ser til høyre, også til høyre på kartet. # Hva er til høyre for deg ute når nord på kartet peker feil vei?
5 # Hvilket kart hjelper deg hvis du vil vite hvor i Norge det bor flest folk? # Et kart som viser folketall # Et kart som viser regn|Et kart som viser fjelltopper|Et kart som viser fergeruter # Noen kart har et tema, for eksempel folketall, vær eller dyr. De kalles temakart. # Hva er det du vil vite noe om: vei, vær eller folk?
5 # Kartet på mobilen viser en prikk som flytter seg når du går. Hva viser prikken? # Hvor du er # Hvor du bor|Hvor nærmeste butikk er|Hvor du var i går # Mobilen finner ut hvor du er ved hjelp av satellitter, og viser stedet som en prikk. # Hva følger mobilen med på når du bærer den?`);
const KARTO = {
  spm: (n, r) => spm(KQ, n, r, "Tenk på et kart du har sett før."),
  tegn: (n, r) => { const k = nyttKart(r, 4, 3, 4), t = r.av(k.ting); return { type: "valg", sp: `Se på tegnforklaringen under kartet. Hva betyr ${FORM[t.form][0]}?`, fig: rutekart(k, { form: true }), svar: t.i, feil: k.ting.filter(x => x !== t).map(x => x.i), hint: "Finn tegnet i lista under kartet, og les ordet ved siden av.", losning: `I tegnforklaringen står det at ${FORM[t.form][0]} betyr **${t.i}**.` }; },
  hva: (n, r) => { const form = n > 1, k = nyttKart(r, n > 2 ? 5 : 4, n > 2 ? 4 : 3, 4), t = r.av(k.ting); return { type: "valg", sp: `Hva ligger i rute **${rute(t.c, t.y)}**?`, fig: rutekart(k, { form }), svar: t.i, feil: k.ting.filter(x => x !== t).map(x => x.i), hint: "Finn bokstaven øverst, og gå nedover til du er ved tallet.", losning: `Gå ned fra **${rute(t.c, t.y)[0]}** til rad **${t.y + 1}**. ${form ? "Der ligger " + FORM[t.form][0] + ", som betyr" : "Tegnet der viser"} **${t.i}**.` }; },
  hvor: (n, r) => { const k = nyttKart(r, n > 2 ? 5 : 4, n > 2 ? 4 : 3, 4), t = r.av(k.ting), f = [], legg = (c, y) => { if (c >= 0 && y >= 0 && c < k.kol && y < k.rad && !(c === t.c && y === t.y) && !f.includes(rute(c, y))) f.push(rute(c, y)); }; r.bland([[t.c + 1, t.y], [t.c - 1, t.y], [t.c, t.y + 1], [t.c, t.y - 1]]).forEach(q => legg(...q)); if (t.y < k.kol && t.c < k.rad) legg(t.y, t.c); return { type: "valg", sp: `I hvilken rute ligger **${t.b}**?`, fig: rutekart(k, { form: n > 1 }), svar: rute(t.c, t.y), feil: f.slice(-3), hint: "Finn tegnet på kartet. Se rett opp til bokstaven, og rett til venstre til tallet.", losning: `Rett over ${t.b} står bokstaven **${rute(t.c, t.y)[0]}**, og til venstre står tallet **${t.y + 1}**. Ruta heter **${rute(t.c, t.y)}**.` }; },
  skrivrute: (n, r) => { const k = nyttKart(r, 5, 4, 4), t = r.av(k.ting), s = rute(t.c, t.y); return { type: "tekst", sp: `Skriv navnet på ruta der **${t.b}** ligger. Skriv bokstaven først.`, fig: rutekart(k, { form: true }), svar: [s, s[0] + " " + s[1]], hvis: { [s[1] + s[0]]: "Riktig rute, men bokstaven skal stå først." }, hint: "Se rett opp til bokstaven, og rett til venstre til tallet.", losning: `Over ${t.b} står **${s[0]}**, og til venstre står **${s[1]}**. Ruta heter **${s}**.` }; },
  gaa: (n, r) => { const k = nyttKart(r, 5, 4, 4), t = r.av(k.ting); let dx, dy; do { dx = r.hel(-3, 3); dy = r.hel(-3, 3); } while (t.c + dx < 0 || t.c + dx > 4 || t.y + dy < 0 || t.y + dy > 3 || (n > 2 ? !dx || !dy : !!dx === !!dy) || Math.abs(dx) + Math.abs(dy) < 2); k.vann = k.vann.filter(([c, y]) => !(c === t.c && (y - t.y) * (y - t.y - dy) <= 0 || y === t.y + dy && (c - t.c) * (c - t.c - dx) <= 0)); const s = rute(t.c + dx, t.y + dy), del = [dy && `${ruter(Math.abs(dy))} mot ${dy < 0 ? "nord" : "sør"}`, dx && `${ruter(Math.abs(dx))} mot ${dx > 0 ? "øst" : "vest"}`].filter(Boolean), f = []; for (const [a, b] of [[t.c - dx, t.y - dy], [t.c - dx, t.y + dy], [t.c + dx, t.y - dy], [t.c + dx - Math.sign(dx || 1), t.y + dy], [t.c + dx, t.y + dy - Math.sign(dy || 1)], [t.c, t.y]]) if (a >= 0 && a < 5 && b >= 0 && b < 4 && rute(a, b) !== s && !f.includes(rute(a, b))) f.push(rute(a, b)); return { type: "valg", sp: `Du står ved **${t.b}**. Gå ${del.join(" og så ")}. Hvilken rute kommer du til?`, fig: rutekart(k), svar: s, feil: f.slice(0, 3), hint: "N-pila viser nord. Da er sør ned, øst til høyre og vest til venstre.", losning: { t: `Start i ${rute(t.c, t.y)}. Gå ${del.join(" og så ")}. Da er du i **${s}**.`, f: rutekart(k, { sti: [[t.c, t.y], [t.c, t.y + dy], [t.c + dx, t.y + dy]].filter((z, i, l) => !i || z.join() !== l[i - 1].join()) }) } }; },
  retn: (n, r) => { const skraa = n > 3 && r.sjanse(.6); let k, a, b; do { k = nyttKart(r, 5, 4, 4); [a, b] = r.trekk(k.ting, 2); } while (skraa ? Math.abs(a.c - b.c) !== Math.abs(a.y - b.y) : a.c !== b.c && a.y !== b.y); const s = retning(b.c - a.c, b.y - a.y); return { type: "valg", sp: `Du skal fra **${a.b}** til **${b.b}**. Hvilken retning må du gå?`, fig: rutekart(k), svar: stor1(s), feil: r.trekk((skraa ? ["nordøst", "nordvest", "sørøst", "sørvest"] : ["nord", "sør", "øst", "vest"]).filter(x => x !== s), 3).map(stor1), hint: skraa ? "Nordøst er midt mellom nord og øst. Slik er det med de andre også." : "N-pila viser nord. Da er sør ned, øst til høyre og vest til venstre.", losning: `Fra ${a.b} ligger ${b.b} ${og([b.y < a.y && "oppover (nord)", b.y > a.y && "nedover (sør)", b.c > a.c && "til høyre (øst)", b.c < a.c && "til venstre (vest)"].filter(Boolean))}. Retningen er **${s}**.` }; },
  avst: (n, r) => { let k, a, b; do { k = nyttKart(r, 5, 4, 4); [a, b] = r.trekk(k.ting, 2); } while (a.c !== b.c && a.y !== b.y || Math.abs(a.c - b.c) + Math.abs(a.y - b.y) < 2); const m = r.av(n > 3 ? [50, 200, 500] : [10, 100]), v = Math.abs(a.c - b.c) + Math.abs(a.y - b.y); return { type: "tall", sp: `Én rute på kartet er ${m} meter i virkeligheten. Hvor langt er det fra **${a.b}** til **${b.b}**?`, fig: rutekart(k, { skala: m + " meter" }), svar: v * m, enhet: "meter", hint: "Tell hvor mange ruter du må flytte deg.", losning: `Du flytter deg ${ruter(v)}. Hver rute er ${m} meter: ${v} · ${m} = **${tall(v * m)} meter**.` }; },
  vei: (n, r) => { let k, a, b; do { k = nyttKart(r, 5, 4, 4); [a, b] = r.trekk(k.ting, 2); } while (a.c === b.c || a.y === b.y); k.vann = k.vann.filter(([c, y]) => !(y === a.y && (c - a.c) * (c - b.c) <= 0 || c === b.c && (y - a.y) * (y - b.y) <= 0)); const m = r.av([10, 100, 50]), dx = Math.abs(a.c - b.c), dy = Math.abs(a.y - b.y); return { type: "tall", sp: `Én rute er ${m} meter. Du går fra **${a.b}** til **${b.b}** langs den røde streken. Hvor langt går du?`, fig: rutekart(k, { skala: m + " meter", sti: [[a.c, a.y], [b.c, a.y], [b.c, b.y]] }), svar: (dx + dy) * m, enhet: "meter", hint: "Tell rutene bortover og rutene opp eller ned. Legg dem sammen.", losning: `${ruter(dx)} bortover og ${ruter(dy)} opp eller ned er ${dx + dy} ruter til sammen. ${dx + dy} · ${m} = **${tall((dx + dy) * m)} meter**.` }; },
  naer: (n, r) => { let k, a, l; do { k = nyttKart(r, 5, 4, 4); a = k.ting[0]; l = k.ting.slice(1).map(t => [Math.abs(t.c - a.c) + Math.abs(t.y - a.y), t]).sort((p, q) => p[0] - q[0]); } while (l[0][0] === l[1][0]); return { type: "valg", sp: `Du står ved **${a.b}**. Du kan gå opp, ned og til siden, men ikke på skrå. Hva er nærmest?`, fig: rutekart(k), svar: stor1(l[0][1].b), feil: l.slice(1).map(x => stor1(x[1].b)), hint: "Tell rutene til hvert av de tre andre stedene.", losning: `${l.map(([v, t]) => `Til ${t.b} er det ${ruter(v)}`).join(". ")}. Nærmest er **${l[0][1].b}**.` }; },
  cm: (n, r) => { const km = r.av(n > 4 ? [2, 3, 5, 10] : [1, 2, 5, 10]), a = r.hel(2, 7), omv = n > 4 && r.sjanse(.6), [p, q] = r.trekk(["byen", "hytta", "havna", "fjellet", "gården", "fyret"], 2), W = 60 + a * 38, fig = F.svg(W, 74, F.linje(30, 34, 30 + a * 38, 34, { f: "rod", b: 5 }) + Array.from({ length: a + 1 }, (_, i) => F.linje(30 + i * 38, 26, 30 + i * 38, 42, { b: 2.5 })).join("") + Array.from({ length: a }, (_, i) => F.tx(49 + i * 38, 60, "1 cm", { s: 12, v: 600 })).join("") + F.tx(30, 18, "A", { s: 16, f: "bla" }) + F.tx(30 + a * 38, 18, "B", { s: 16, f: "bla" }), { maks: W * 1.2 }); return omv ? { type: "tall", sp: `På et kart er 1 cm det samme som ${km} km. Det er ${a * km} km fra ${p} til ${q}. Hvor mange cm er det på kartet?`, svar: a, enhet: "cm", hint: `Hvor mange ganger må du ta ${km} km for å komme til ${a * km} km?`, losning: `${a} · ${km} km = ${a * km} km. Derfor er det **${a} cm** på kartet.` } : { type: "tall", sp: `På et kart er 1 cm det samme som ${km} km i virkeligheten. Hvor langt er det fra A til B i virkeligheten?`, fig, svar: a * km, enhet: "km", hvis: a !== a * km ? { [tall(a)]: "Det er lengden på kartet. Hvor langt er det i virkeligheten?" } : undefined, hint: "Tell hvor mange cm streken er. Hver cm er like mange km.", losning: `Streken er ${a} cm. Hver cm er ${km} km: ${a} · ${km} = **${a * km} km**.` }; },
  sant: (n, r) => { let k, l; do { k = nyttKart(r, 5, 4, 4); const [a, b, c, e] = k.ting; l = [[`${stor1(a.b)} ligger i rute ${rute(a.c, a.y)}.`, 1], [`${stor1(b.b)} ligger i rute ${rute(b.c, (b.y + 1) % 4)}.`, 0], a.y !== c.y && [`${stor1(a.b)} ligger lenger nord enn ${c.b}.`, a.y < c.y], b.c !== e.c && [`${stor1(b.b)} ligger lenger øst enn ${e.b}.`, b.c > e.c], c.c !== e.c && [`${stor1(c.b)} ligger lenger vest enn ${e.b}.`, c.c < e.c]].filter(Boolean); } while (l.length < 5 || l.filter(x => x[1]).length < 2); return { type: "flervalg", sp: "Se nøye på kartet. Hvilke setninger er sanne?", fig: rutekart(k, { form: true }), riktige: l.filter(x => x[1]).map(x => x[0]), feil: l.filter(x => !x[1]).map(x => x[0]), hint: "Nord er opp, sør er ned, øst er til høyre og vest er til venstre.", losning: `Stedene ligger slik: ${k.ting.map(t => `${t.b} i ${rute(t.c, t.y)}`).join(", ")}.` }; }
};
const kartO = (n, r) => KARTO[r.av({ 1: ["spm", "tegn", "tegn", "hva", "hva", "hvor", "hvor"], 2: ["spm", "hva", "hvor", "skrivrute", "gaa", "retn"], 3: ["spm", "skrivrute", "gaa", "gaa", "avst", "avst", "retn"], 4: ["spm", "vei", "cm", "cm", "retn", "avst"], 5: ["spm", "naer", "cm", "sant", "vei", "sant"] }[n])](n, r);
const EKART = { kol: 4, rad: 3, vann: [[3, 0], [3, 1]], ting: [{ i: "hytte", b: "hytta", e: "🏡", form: "firkant", c: 1, y: 1 }, { i: "teltplass", b: "teltplassen", e: "⛺", form: "sirkel", c: 2, y: 2 }, { i: "fjelltopp", b: "fjelltoppen", e: "⛰️", form: "trekant", c: 0, y: 0 }] };
ferdighet({
  id: "sf3-kart", fag: "samfunn", trinn: 3, kap: "Kartet og landet", navn: "Kart, ruter og avstand", ikon: "🗺️", om: "Finn fram med tegn, ruter og målestokk.",
  forklar: () => [
    { t: "Et kart er en tegning av et sted **sett ovenfra**, slik en fugl ser det. Alt er gjort mye mindre, så det får plass på arket.", f: kort([["🦅", "ser ned"], "→", ["🗺️", "kart"]]) },
    { t: "Kartet bruker små tegn. **Tegnforklaringen** under kartet forteller hva tegnene betyr. Les den først!", f: rutekart(EKART, { form: true, d: .4 }) },
    { t: "Rutene hjelper deg å finne et sted. Bokstaven står øverst, og tallet står til venstre. Hytta ligger under B og ved siden av 2. Ruta heter **B2**.", f: rutekart(EKART, { lys: [[1, 1]], d: .1 }) },
    { t: "Pila med **N** viser nord. Oftest er nord øverst. Da er sør nederst, øst til høyre og vest til venstre.", f: F.svg(200, 200, F.linje(100, 110, 100, 42, { f: "rod", b: 5, pil: true }) + A.tegn(F.linje(100, 90, 100, 158, { b: 4 }) + F.linje(42, 100, 158, 100, { b: 4 }), .2, .8) + A.inn(F.tx(100, 30, "Nord", { s: 20, f: "rod" }), .3) + A.inn(F.tx(100, 185, "Sør", { s: 20 }), .9) + A.inn(F.tx(180, 90, "Øst", { s: 20 }), 1.4) + A.inn(F.tx(22, 90, "Vest", { s: 20 }), 1.9), { alt: "Kompass: nord opp, øst til høyre, sør ned, vest til venstre", maks: 260 }) },
    { t: "**Målestokken** sier hvor langt det er i virkeligheten. Her er én rute 100 meter. Tell rutene langs streken: 1, 2. Da er det 2 · 100 = 200 meter.", f: rutekart(EKART, { skala: "100 meter", sti: [[1, 1], [2, 1], [2, 2]], d: 0 }) },
    { t: "Pass på: Skriv alltid **bokstaven først** når du skriver navnet på en rute. Og se etter N-pila før du bestemmer retningen. Noen kart er snudd!" }
  ],
  oppgave: kartO,
  rask: (r, n) => { if (n < 3) { const x = r.av([["Opp på kartet", "nord"], ["Ned på kartet", "sør"], ["Til høyre på kartet", "øst"], ["Til venstre på kartet", "vest"]]); return { q: x[1] && x[0], svar: x[1], feil: ["nord", "sør", "øst", "vest"].filter(y => y !== x[1]) }; } const x = r.av([["Motsatt av nord", "sør"], ["Motsatt av øst", "vest"], ["Motsatt av sør", "nord"], ["Motsatt av vest", "øst"], ["Motsatt av nordøst", "sørvest"], ["Motsatt av sørøst", "nordvest"], ["Mellom nord og øst", "nordøst"], ["Mellom sør og vest", "sørvest"], ["Mellom sør og øst", "sørøst"], ["Mellom nord og vest", "nordvest"]]); return { q: x[0], svar: x[1], feil: r.trekk((x[1].length > 4 ? ["nordøst", "nordvest", "sørøst", "sørvest"] : ["nord", "sør", "øst", "vest"]).filter(y => y !== x[1]), 3) }; }
});

/* ============================== 2. LANDSDELENE ============================== */
const LD = { nord: { n: "Nord-Norge", f: ["18", "55", "56"], p: [67.6, 15.4], c: "bla" }, tro: { n: "Trøndelag", f: ["50"], p: [64.1, 11.4], c: "oransje" }, vest: { n: "Vestlandet", f: ["11", "15", "46"], p: [60.9, 6.3], c: "gronn" }, ost: { n: "Østlandet", f: ["34", "03", "32", "31", "33", "39", "40"], p: [61, 10.7], c: "rosa" }, sor: { n: "Sørlandet", f: ["42"], p: [58.55, 7.7], c: "lilla" } };
const LK = Object.keys(LD), ldFarg = (l = LK) => Object.fromEntries(l.flatMap(k => LD[k].f.map(f => [f, LD[k].c]))), ldPunkt = LK.map(k => [LD[k].n, ...LD[k].p]);
const ldKart = (l, o = {}) => F.kart("norge", { farg: ldFarg(l), ...o });
const BY = R(`Tromsø # nord # 1
Bodø # nord # 1
Hammerfest # nord # 3
Kirkenes # nord # 4
Narvik # nord # 4
Alta # nord # 3
Trondheim # tro # 1
Steinkjer # tro # 4
Røros # tro # 3
Bergen # vest # 1
Stavanger # vest # 1
Ålesund # vest # 2
Haugesund # vest # 4
Molde # vest # 3
Oslo # ost # 1
Hamar # ost # 2
Lillehammer # ost # 2
Fredrikstad # ost # 3
Drammen # ost # 3
Skien # ost # 4
Kristiansand # sor # 1
Arendal # sor # 2
Lindesnes # sor # 3`).map(([n, k, v]) => ({ n, k, v: +v }));
const LF = R(`nord # 1 # Denne landsdelen ligger lengst nord.
nord # 2 # Om sommeren kan du se sola midt på natta her.
nord # 2 # Lofoten, der mange fisker torsk om vinteren, ligger her.
nord # 2 # Nordkapp ligger her.
nord # 3 # Om vinteren er det mørketid mange steder her.
nord # 3 # Finnmarksvidda, der mange reinsdyr beiter om vinteren, ligger her.
nord # 4 # Landsdelen grenser til både Sverige, Finland og Russland.
nord # 4 # Polarsirkelen går gjennom denne landsdelen.
nord # 5 # Sametinget har huset sitt i Karasjok i denne landsdelen.
tro # 1 # Denne landsdelen ligger midt i Norge, rett sør for Nord-Norge.
tro # 2 # Nidarosdomen, en stor og gammel kirke, står her.
tro # 3 # Den gamle gruvebyen Røros ligger her.
tro # 3 # Landsdelen og fylket har samme navn.
tro # 4 # Trondheimsfjorden ligger her.
tro # 5 # Stiklestad, der Olav den hellige falt i 1030, ligger her.
vest # 1 # Denne landsdelen ligger lengst vest.
vest # 2 # Geirangerfjorden, som mange turister kommer for å se, ligger her.
vest # 2 # I den største byen her regner det veldig mye.
vest # 3 # Preikestolen, et flatt berg høyt over en fjord, ligger her.
vest # 3 # Sognefjorden, den lengste fjorden i Norge, ligger her.
vest # 4 # Jostedalsbreen, den største isbreen på fastlandet, ligger her.
vest # 5 # Bryggen, en rad med gamle trehus ved havna, står i en by her.
ost # 1 # Hovedstaden i Norge ligger her.
ost # 2 # Dette er landsdelen med flest innbyggere.
ost # 2 # Galdhøpiggen, det høyeste fjellet i Norge, ligger her.
ost # 2 # Mjøsa, den største innsjøen i Norge, ligger her.
ost # 3 # Dette er landsdelen med flest fylker.
ost # 4 # Den lange elva Glomma renner ut i havet her.
ost # 5 # Kongsberg, der de gravde etter sølv i gamle dager, ligger her.
sor # 1 # Denne landsdelen ligger lengst sør.
sor # 2 # Landsdelen er kjent for små byer med hvite trehus ved sjøen.
sor # 3 # Lindesnes, helt sør på fastlandet, ligger her.
sor # 3 # Fylket her heter Agder.
sor # 5 # Dette er den minste landsdelen.`).map(([k, v, t]) => ({ k, v: +v, t }));
const LDS = lesS(`1 # Norge har fem landsdeler. # Norge har tre landsdeler.
1 # Oslo ligger på Østlandet. # Oslo ligger på Vestlandet.
1 # Bergen ligger på Vestlandet. # Bergen ligger på Østlandet.
1 # Tromsø ligger i Nord-Norge. # Tromsø ligger på Sørlandet.
2 # Kristiansand ligger på Sørlandet. # Kristiansand ligger i Trøndelag.
2 # Trøndelag ligger midt i landet. # Trøndelag ligger helt nord i landet.
2 # Det bor flest folk på Østlandet. # Det bor flest folk på Sørlandet.
3 # Vestlandet ligger ut mot Nordsjøen. # Vestlandet grenser til Sverige.
3 # Finnmark ligger i Nord-Norge. # Finnmark ligger på Vestlandet.
3 # Skal du fra Oslo til Bergen, reiser du mot vest. # Skal du fra Oslo til Bergen, reiser du mot nord.
4 # Trøndelag grenser til Sverige. # Trøndelag grenser til Russland.
4 # Sørlandet er mye mindre enn Nord-Norge. # Sørlandet er mye større enn Nord-Norge.
4 # Nord-Norge har tre fylker. # Nord-Norge har bare ett fylke.
5 # Østlandet grenser til Sverige. # Østlandet grenser til Finland.
5 # Sørlandet ligger mellom Vestlandet og Østlandet. # Sørlandet ligger mellom Trøndelag og Nord-Norge.
5 # Du må gjennom Trøndelag for å kjøre fra Oslo til Bodø uten å forlate Norge. # Du må gjennom Sørlandet for å kjøre fra Oslo til Bodø.`);
const LDQ = lesQ(`4 # Hvilke landsdeler grenser til Trøndelag? # Nord-Norge, Vestlandet og Østlandet # Bare Sørlandet og Vestlandet|Sørlandet, Østlandet og Nord-Norge|Bare Nord-Norge og Sørlandet # Trøndelag ligger midt i landet. Nord-Norge er i nord, og Vestlandet og Østlandet er i sør. # Se for deg kartet. Hva ligger over, og hva ligger under?
4 # Hvilke landsdeler grenser til Sørlandet? # Vestlandet og Østlandet # Trøndelag og Nord-Norge|Bare Trøndelag|Østlandet og Trøndelag # Sørlandet er nederst på kartet, med Vestlandet på den ene siden og Østlandet på den andre. # Se for deg sørspissen av Norge. Hva ligger på hver side?
4 # Hvilken landsdel grenser ikke til Sverige? # Vestlandet # Nord-Norge|Trøndelag|Østlandet # Sverige ligger øst for Norge. Vestlandet ligger helt i vest, ut mot havet. # Hvor på kartet ligger Sverige?
5 # Per bor der sola ikke går ned om sommeren. Han skal besøke tante i Kristiansand. Hvilken vei reiser han? # Sørover # Nordover|Østover|Vestover # Midnattssola er i Nord-Norge, og Kristiansand ligger på Sørlandet. Han reiser fra nord til sør. # Hvor i landet er det midnattssol? Og hvor ligger Kristiansand?
5 # Hva er en god grunn til at det bor så mange på Østlandet? # Mange jobber og god jord # Der er det aldri vinter|Der er det ingen skoger|Der er det flest isbreer # På Østlandet ligger hovedstaden, mange arbeidsplasser og store flate områder der det er lett å dyrke jorda og bygge. # Hva trenger mange mennesker for å leve et sted?
5 # Hvorfor er det lettere å bygge lange, rette veier på Østlandet enn på Vestlandet? # Landet er flatere # Der er det aldri snø|Der bor det færre folk|Der er alle husene små # Vestlandet har mange fjorder og bratte fjell. Der må veiene gå i svinger, i tunneler og over bruer. # Se for deg landskapet begge steder. Hva må en vei rundt eller gjennom?
5 # Solveig vil se mørketid og nordlys. Hvilken landsdel og årstid passer best? # Nord-Norge om vinteren # Nord-Norge om sommeren|Sørlandet om sommeren|Østlandet om våren # Mørketida er om vinteren i Nord-Norge. Om sommeren er det lyst hele natta, og da kan man ikke se nordlys. # Når er natta lengst, og hvor i landet er det?`);
const ldBy = (r, maks) => r.av(BY.filter(b => b.v <= maks)), hvilkenBy = b => `**${b.n}** ligger ${/^(nord|tro)$/.test(b.k) ? "i" : "på"} **${LD[b.k].n}**.`;
const LDO = {
  trykk: (n, r) => { const k = r.av(LK); return { type: "kart", kart: "norge", farg: ldFarg(), punkt: ldPunkt, sp: `Trykk på **${LD[k].n}**.`, svar: LD[k].n, hint: "Navnet kan hjelpe deg. Nord er øverst, øst er til høyre, sør er nederst og vest er til venstre.", losning: { t: `Her ligger **${LD[k].n}**.`, f: ldKart([k], { navn: [] }) } }; },
  navn: (n, r) => { const k = r.av(LK); return { type: "valg", sp: "Hvilken landsdel har farge på kartet?", fig: ldKart([k]), svar: LD[k].n, feil: r.trekk(LK.filter(x => x !== k), 3).map(x => LD[x].n), hint: "Er den øverst, nederst, til høyre, til venstre eller i midten?", losning: `Det er **${LD[k].n}**.` }; },
  byen: (n, r) => { const b = ldBy(r, n + 1); return { type: "valg", sp: `Prikken viser **${b.n}**. Hvilken landsdel ligger ${b.n === "Lindesnes" ? "Lindesnes" : "byen"} i?`, fig: F.kart("norge", { punkt: [STED(b.n)] }), svar: LD[b.k].n, feil: r.trekk(LK.filter(x => x !== b.k), 3).map(x => LD[x].n), hint: "Se hvor på kartet prikken er. Husk de fem landsdelene.", losning: { t: hvilkenBy(b), f: ldKart([b.k], { punkt: [STED(b.n)] }) } }; },
  trykkby: (n, r) => { let l; do { l = r.trekk(BY.filter(b => b.v <= n + 1), 5); } while (l.some((a, i) => l.some((b, j) => j > i && Math.hypot(...[0, 1].map(q => kartPunkt("norge", STEDENE[a.n][0], STEDENE[a.n][1])[q] - kartPunkt("norge", STEDENE[b.n][0], STEDENE[b.n][1])[q])) < 38))); const b = l[0]; return { type: "kart", kart: "norge", punkt: l.map(x => STED(x.n)), sp: `Trykk på **${b.n}**.`, svar: b.n, hint: `${b.n} ligger ${/^(nord|tro)$/.test(b.k) ? "i" : "på"} ${LD[b.k].n}.`, losning: { t: hvilkenBy(b), f: F.kart("norge", { punkt: [STED(b.n)] }) } }; },
  fakta: (n, r) => { const f = r.av(LF.filter(x => Math.abs(x.v - n) < 2)); return { type: "valg", sp: `Hvilken landsdel er det?\n«${f.t}»`, svar: LD[f.k].n, feil: r.trekk(LK.filter(x => x !== f.k), 3).map(x => LD[x].n), hint: "Finn et navn eller et ord du kjenner igjen i setningen.", losning: { t: `Det er **${LD[f.k].n}**. ${f.t}`, f: ldKart([f.k]) } }; },
  sorter: (n, r) => { const g = r.trekk(LK, n > 2 ? 3 : 2), l = g.flatMap((k, i) => r.trekk(BY.filter(b => b.k === k && b.v <= n + 2), n > 2 ? 2 : 3).map(b => [b.n, i])); return { type: "sorter", sp: "Hvilken landsdel hører stedene til?", kurver: g.map(k => LD[k].n), ting: r.bland(l), hint: "Begynn med de byene du er sikker på.", losning: { t: g.map((k, i) => `**${LD[k].n}:** ${og(l.filter(x => x[1] === i).map(x => x[0]))}.`).join("\n"), f: ldKart(g, { punkt: l.filter((_, i) => i % 2 === 0).map(x => STED(x[0])) }) } }; },
  gaate: (n, r) => { const k = r.av(LK), l = r.trekk(LF.filter(x => x.k === k && x.v > 1), n > 4 ? 3 : 2).sort((a, b) => b.v - a.v); return { type: "valg", sp: `Hvilken landsdel er dette? ${l.map(x => x.t).join(" ")}`, svar: LD[k].n, feil: r.trekk(LK.filter(x => x !== k), 3).map(x => LD[x].n), hint: "Alle setningene handler om samme landsdel. Det holder at du kjenner igjen én av dem.", losning: { t: `Svaret er **${LD[k].n}**.`, f: ldKart([k]) } }; },
  vei: (n, r) => { let a, b, s; do { [a, b] = r.trekk(BY.filter(x => x.v < 3), 2); const [p, q] = [STEDENE[a.n], STEDENE[b.n]], dy = q[0] - p[0], dx = (q[1] - p[1]) * Math.cos((p[0] + q[0]) / 2 * Math.PI / 180), v = Math.abs(Math.atan2(dy, dx) * 180 / Math.PI); s = v < 20 ? "øst" : v > 160 ? "vest" : Math.abs(v - 90) < 20 ? dy > 0 ? "nord" : "sør" : ""; } while (!s); return { type: "valg", sp: `Du skal reise fra **${a.n}** til **${b.n}**. Hvilken vei reiser du mest?`, fig: n < 5 ? F.kart("norge", { punkt: [STED(a.n, "rod"), STED(b.n, "bla")] }) : undefined, svar: `Mot ${s}`, feil: ["nord", "sør", "øst", "vest"].filter(x => x !== s).map(x => `Mot ${x}`), hint: "Nord er øverst på kartet, sør er nederst, øst er til høyre og vest er til venstre.", losning: { t: `Fra ${a.n} til ${b.n} går turen mot **${s}**.`, f: F.kart("norge", { punkt: [STED(a.n, "rod"), STED(b.n, "bla")], linje: [{ p: [STEDENE[a.n], STEDENE[b.n]] }] }) } }; },
  rekke: (n, r) => { const [sp, l] = r.av([["Du reiser gjennom Norge fra Kristiansand til Tromsø. Du er innom Oslo og Trondheim. Hvilke landsdeler er du i?", ["Sørlandet", "Østlandet", "Trøndelag", "Nord-Norge"]], ["Du reiser gjennom Norge fra Bodø til Kristiansand. Du er innom Trondheim og Oslo. Hvilke landsdeler er du i?", ["Nord-Norge", "Trøndelag", "Østlandet", "Sørlandet"]], ["Du reiser langs kysten fra Bergen til Bodø, innom Trondheim. Hvilke landsdeler er du i?", ["Vestlandet", "Trøndelag", "Nord-Norge"]], ["Du reiser fra Hammerfest til Stavanger, innom Trondheim og Bergen. Hvor er du først, og hvor er du til slutt?", ["Nord-Norge", "Trøndelag", "Vestlandet"]], ["Du kjører fra Oslo til Bergen, innom Kristiansand og Stavanger. Hvilke landsdeler er du i?", ["Østlandet", "Sørlandet", "Vestlandet"]]]); return { type: "rekke", sp: sp + " Sett dem i riktig rekkefølge.", svar: l, hint: "Finn landsdelen til hver by, og følg reisen.", losning: `Reisen går slik: ${l.join(", så ")}.` }; },
  sant: (n, r) => sant(LDS, n, r, "Se for deg kartet over Norge med de fem landsdelene."),
  spm: (n, r) => spm(LDQ, n, r, "Se for deg kartet over Norge.")
};
ferdighet({
  id: "sf3-landsdeler", fag: "samfunn", trinn: 3, kap: "Kartet og landet", navn: "De fem landsdelene", ikon: "🧭", om: "Nord, sør, øst, vest og midt i landet.",
  forklar: () => [
    { t: "Norge er et langt land. Vi deler det i **fem landsdeler**: Nord-Norge, Trøndelag, Vestlandet, Østlandet og Sørlandet.", f: ldKart(LK, { tekst: LK.map(k => [LD[k].n, LD[k].p[0], LD[k].p[1] + ({ vest: -.2, ost: 2.6, nord: 3 }[k] || 0), "ink", 13]) }) },
    { t: "**Nord-Norge** er øverst. Der er det midnattssol om sommeren og mørketid om vinteren. Tromsø og Bodø ligger her.", f: ldKart(["nord"], { punkt: [STED("Tromsø"), STED("Bodø")] }) },
    { t: "**Trøndelag** er i midten. Der ligger Trondheim med Nidarosdomen.", f: ldKart(["tro"], { punkt: [STED("Trondheim")] }) },
    { t: "**Vestlandet** ligger mot havet i vest. Der er det lange fjorder og bratte fjell. Bergen og Stavanger ligger her.", f: ldKart(["vest"], { punkt: [STED("Bergen"), STED("Stavanger")] }) },
    { t: "**Østlandet** ligger i øst, mot Sverige. Der bor det flest folk, og der ligger hovedstaden Oslo. **Sørlandet** er nederst og er minst. Der ligger Kristiansand.", f: ldKart(["ost", "sor"], { punkt: [STED("Oslo", "rod", "h"), STED("Kristiansand", "rod", "h")] }) },
    { t: "Et triks: Navnet forteller hvor landsdelen er. **Nord**-Norge er i nord, **Vest**landet i vest, **Øst**landet i øst og **Sør**landet i sør. Trøndelag er den som er igjen, midt i landet." }
  ],
  oppgave: (n, r) => LDO[r.av({ 1: ["trykk", "navn", "byen", "byen", "fakta", "sant"], 2: ["trykkby", "byen", "fakta", "sorter", "sant"], 3: ["trykkby", "fakta", "sorter", "vei", "sant"], 4: ["trykkby", "gaate", "spm", "vei", "sorter", "sant"], 5: ["gaate", "gaate", "spm", "rekke", "vei", "sant"] }[n])](n, r),
  rask: (r, n) => { const b = ldBy(r, n + 1); return { q: b.n, svar: LD[b.k].n, feil: r.trekk(LK.filter(x => x !== b.k), 3).map(x => LD[x].n) }; }
});

/* ============================== 3. LANDSKAPET ============================== */
// Små tegninger av landskap, 220 x 130
const HAV = "#4a9fd8", GRESS = "#7dbb62", FJ = "#8b93a7", SNO = "#ffffff", JORD = "#b98a55";
const flate = (d, f, s = "#1d1a2f") => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="2" stroke-linejoin="round"/>`;
const topp = (x, y, b, sno = true) => flate(`M${x - b} 118L${x} ${y}L${x + b} 118z`, FJ) + (sno ? flate(`M${x - b * .28} ${rd(y + (118 - y) * .28)}L${x} ${y}L${x + b * .28} ${rd(y + (118 - y) * .28)}l${-b * .16} -5l${-b * .12} 7l${-b * .12} -7z`, SNO) : "");
const gran = (x, y, s = 1) => `<path d="M${x} ${y - 34 * s}l${11 * s} ${17 * s}h${-5 * s}l${8 * s} ${13 * s}h${-28 * s}l${8 * s} ${-13 * s}h${-5 * s}z" fill="#2f7d46" stroke="#1d1a2f" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x} ${y - 4 * s}v${8 * s}" stroke="#7a4a22" stroke-width="${4 * s}"/>`;
const bolger = (x0, x1, y, f = "#fff") => { let s = ""; for (let x = x0; x < x1; x += 22) s += `M${x} ${y}q5 -5 10 0`; return `<path d="${s}" fill="none" stroke="${f}" stroke-width="2" opacity=".8"/>`; };
const LSK = {
  fjord: () => flate("M0 130V48L34 14L62 60L86 88L78 130z", FJ) + flate("M220 130V40L188 10L160 62L136 88L146 130z", FJ) + flate("M34 14L46 34L36 30L24 36L22 26z", SNO) + flate("M188 10L198 26L188 24L176 34z", SNO) + flate("M86 88H136L160 130H58z", HAV) + bolger(80, 140, 104) + bolger(74, 144, 119),
  fjell: () => flate("M0 118H220V130H0z", GRESS) + topp(60, 38, 60) + topp(160, 30, 62) + topp(112, 14, 62),
  dal: () => flate("M0 130V30Q60 40 84 104L84 130z", "#5fa04c") + flate("M220 130V24Q156 40 134 104L134 130z", "#6fae58") + flate("M60 130Q84 100 96 104H124Q138 100 162 130z", GRESS) + `<path d="M109 104q-10 8 4 13t-6 13" fill="none" stroke="${HAV}" stroke-width="7"/>` + gran(36, 78, .6) + gran(188, 72, .6),
  vidde: () => flate("M0 130V74Q50 62 110 70T220 64V130z", "#c9b26a") + [[24, 88], [70, 104], [150, 92], [196, 112]].map(([x, y]) => `<path d="M${x - 8} ${y}q8 -9 16 0" fill="#9aa86a" stroke="#1d1a2f" stroke-width="1.5"/>`).join("") + `<text x="112" y="112" font-size="30" text-anchor="middle">🦌</text>`,
  isbre: () => topp(38, 26, 58, false) + topp(184, 22, 58, false) + flate("M64 40Q110 22 156 40L142 96Q110 112 78 96z", "#dff3ff") + `<path d="M76 58q34 -12 68 0M80 76q30 -10 60 0M84 92q26 -8 52 0" fill="none" stroke="#8cc6e8" stroke-width="2.5"/>` + flate("M0 130V114Q110 100 220 114V130z", GRESS),
  foss: () => flate("M0 130V30H88V104Q60 112 56 130z", FJ) + flate("M220 130V30H134V104Q160 112 166 130z", FJ) + flate("M88 26H134V108H88z", "#bfe3f7") + `<path d="M98 30v72M111 28v78M124 30v72" stroke="#fff" stroke-width="4"/>` + flate("M56 130Q60 106 111 104T166 130z", HAV) + `<circle cx="96" cy="106" r="8" fill="#fff"/><circle cx="112" cy="110" r="9" fill="#fff"/><circle cx="128" cy="106" r="8" fill="#fff"/>` + gran(24, 30, .7) + gran(186, 30, .7),
  elv: () => flate("M0 130V56Q110 40 220 56V130z", GRESS) + `<path d="M120 49Q90 62 118 74T100 100T120 134" fill="none" stroke="#1d1a2f" stroke-width="22"/><path d="M120 47Q90 62 118 74T100 100T120 136" fill="none" stroke="${HAV}" stroke-width="18"/>` + gran(34, 88, .8) + gran(190, 92, .8) + gran(164, 72, .55),
  "innsjø": () => flate("M0 130V52Q60 34 110 48T220 44V130z", GRESS) + `<ellipse cx="110" cy="92" rx="74" ry="24" fill="${HAV}" stroke="#1d1a2f" stroke-width="2"/>` + bolger(66, 150, 88) + bolger(80, 140, 100) + gran(18, 84, .8) + gran(204, 84, .8) + gran(40, 66, .5) + gran(176, 64, .5),
  "øy": () => flate("M0 62H220V130H0z", HAV, HAV) + flate("M52 92Q62 58 92 56Q112 34 136 58Q164 62 170 92Q110 108 52 92z", GRESS) + gran(88, 74, .6) + gran(134, 76, .6) + bolger(8, 50, 84) + bolger(178, 214, 80) + bolger(20, 200, 118),
  "skjærgård": () => flate("M0 40H220V130H0z", HAV, HAV) + [[36, 66, 26], [92, 56, 18], [150, 68, 30], [200, 58, 16], [66, 96, 20], [118, 92, 14], [180, 104, 22], [24, 116, 18], [108, 120, 18]].map(([x, y, b]) => flate(`M${x - b} ${y}Q${x} ${y - b * .9} ${x + b} ${y}z`, b > 24 ? GRESS : "#c3b8a4")).join(""),
  skog: () => flate("M0 130V84Q110 70 220 84V130z", GRESS) + [[20, 92], [56, 88], [96, 86], [136, 86], [176, 88], [208, 92], [38, 118], [78, 120], [118, 118], [158, 120], [196, 118]].map(([x, y]) => gran(x, y, 1)).join(""),
  slette: () => flate("M0 130V70H220V130z", "#e9cf62") + `<path d="M0 84H220M0 98H220M0 113H220" stroke="#c79f2c" stroke-width="2.5"/>` + `<text x="42" y="74" font-size="30" text-anchor="middle">🏡</text><text x="160" y="106" font-size="28" text-anchor="middle">🚜</text>`
};
const landskap = (k, { b = 220, alt = "" } = {}) => F.svg(220, 130, `<svg width="220" height="130" viewBox="0 0 220 130"><rect width="220" height="130" fill="#d6eefb"/>${LSK[k]()}</svg><rect x="1.500" y="1.500" width="217" height="127" rx="6" fill="none" stroke="#1d1a2f" stroke-width="3"/>`, { maks: b, alt });
const LA = Object.fromEntries(R(`fjord # fjorden # en lang og smal del av havet som går inn mellom fjell # fergene kjører over, og folk fisker # 1
fjell # fjellet # et høyt og ofte bratt område med en topp # folk går på topptur # 1
dal # dalen # et lavt område mellom fjell, ofte med en elv i bunnen # det bor folk på gårder langs elva # 1
vidde # vidda # et stort, åpent og ganske flatt område høyt oppe # mange reinsdyr finner mat her # 2
isbre # isbreen # snø som er blitt til tykk is, og som siger sakte nedover # smeltevann herfra gir vann til elvene # 1
foss # fossen # vann som faller rett ned et stup # kraften i vannet kan lage strøm # 1
elv # elva # vann som renner nedover i landet mot havet # folk fisker laks, og før fløtet de tømmer her # 1
innsjø # innsjøen # et stort vann med land rundt på alle kanter # mange byer henter drikkevann her # 2
øy # øya # et stykke land med vann rundt på alle kanter # folk trenger båt, bru eller tunnel for å komme hit # 1
skjærgård # skjærgården # mange små øyer og skjær langs kysten # folk drar hit med småbåt om sommeren # 3
skog # skogen # et område med mange trær # folk henter tømmer og plukker bær # 1
slette # sletta # et stort og flatt område lavt i landet # det er lett å dyrke korn her # 3
myr # myra # bløt jord med mye vann og mose # molte vokser her # 3
kyst # kysten # området der land og hav møtes # det er havner og fiskebåter her # 2
sund # sundet # et smalt stykke hav mellom to land eller øyer # det bygges ofte bru over her # 4
nes # neset # et stykke land som stikker ut i vannet # det står ofte et fyr her # 4`).map(([k, b, hva, bruk, v]) => [k, { k, b, hva, bruk, v: +v }]));
const LAK = Object.keys(LA), LAT = LAK.filter(k => LSK[k]);
const GEO = R(`Sognefjorden # fjord # 61.1 # 6.6 # den lengste fjorden i Norge
Trondheimsfjorden # fjord # 63.6 # 10.9 # en lang fjord midt i landet
Oslofjorden # fjord # 59.35 # 10.6 # fjorden inn til hovedstaden
Galdhøpiggen # fjell # 61.64 # 8.31 # det høyeste fjellet i Norge
Mjøsa # innsjø # 60.7 # 11 # den største innsjøen i Norge
Hardangervidda # vidde # 60.2 # 7.6 # et stort fjellområde med mange villrein
Finnmarksvidda # vidde # 69.3 # 24.3 # en vidde langt mot nord med mange tamrein
Jostedalsbreen # isbre # 61.67 # 7 # den største isbreen på fastlandet i Norge
Svartisen # isbre # 66.65 # 13.9 # en stor isbre nær polarsirkelen
Lofoten # øy # 68.2 # 14 # øyer med høye fjell og mye fisk
Senja # øy # 69.3 # 17.2 # en stor øy i Troms
Nordkapp # nes # 71.17 # 25.78 # et bratt berg langt mot nord
Lindesnes # nes # 57.98 # 7.05 # helt sør på fastlandet`).map(([n, k, b, l, hva]) => ({ n, k, p: [+b, +l], hva }));
// En tur sett fra siden: stykker av landskap etter hverandre, med bokstaver over
const PROF = { fjell: [[0, 60], [18, 34], [32, 8], [50, 40], [70, 60]], dal: [[0, 60], [12, 38], [30, 100], [42, 100], [58, 38], [70, 60]], vidde: [[0, 60], [10, 30], [26, 27], [44, 31], [60, 28], [70, 60]], slette: [[0, 60], [10, 88], [60, 88], [70, 60]], "innsjø": [[0, 60], [12, 74], [24, 96], [46, 96], [58, 74], [70, 60]], fjord: [[0, 60], [10, 14], [22, 70], [28, 112], [44, 112], [50, 70], [60, 14], [70, 60]] };
const profil = (l, d = .2) => { let p = "M0 128", w = ""; l.forEach((k, i) => { PROF[k].forEach(([x, y]) => { p += `L${i * 70 + x} ${y}`; }); if (k === "innsjø") w += `<path d="M${i * 70 + 12} 74L${i * 70 + 24} 96H${i * 70 + 46}L${i * 70 + 58} 74z" fill="${HAV}"/>`; if (k === "fjord") w += `<path d="M${i * 70 + 22} 72L${i * 70 + 28} 112H${i * 70 + 44}L${i * 70 + 50} 72z" fill="${HAV}"/>`; }); const B = l.length * 70; return F.svg(B, 160, `<rect width="${B}" height="134" fill="#d6eefb"/>${A.tegn(`<path d="${p}L${B} 134L0 134z" fill="#a9b88a" stroke="#1d1a2f" stroke-width="2.500" stroke-linejoin="round"/>`, d, 1)}${w}` + l.map((k, i) => F.tx(i * 70 + 35, 154, "ABCDE"[i], { s: 19, f: "rod" })).join(""), { maks: B * 1.4, alt: "Landskapet sett fra siden" }); };
const LAQ = lesQ(`1 # Hva finner du både i en elv, en foss og en innsjø? # Vann # Sand|Snø|Lyng # Alle tre er vann. Elva renner, fossen faller, og innsjøen ligger stille. # Hva blir du hvis du faller uti?
1 # Hvor er det saltvann? # I fjorden # I elva|I innsjøen|I fossen # Fjorden er en del av havet, og havet er salt. Elver, fosser og de fleste innsjøer har ferskvann. # Hva av dette er en del av havet?
2 # Hvor renner en elv til slutt? # I havet eller en innsjø # Opp på det høyeste fjellet|Rundt og rundt i ring|Tilbake der den startet # Vann renner alltid nedover, og til slutt møter det en innsjø eller havet. # Vann renner alltid nedover. Hva er lavest?
2 # Ola rusler på et stort, flatt og åpent område høyt oppe. Hvor er han? # På ei vidde # I en skjærgård|I en dal|På ei slette ved havet # Vidda er stor og åpen, og den ligger høyt. # Let etter ordet for noe som er både høyt oppe og flatt.
3 # Hva har laget de fleste fjordene i Norge? # Isbreer som gravde # Folk som gravde med spade og hakke|Et stort jordskjelv|Bølger som slo mot land # I istidene lå det tykke isbreer her. De skrapte og gravde ut daler. Da isen smeltet, kom havet inn. # Det var noe tungt og kaldt som lå over landet i istida.
3 # Navnet slutter på «vidda». Hva slags sted er det sikkert? # Et åpent fjellområde # En smal arm av havet|En gammel by ved kysten|En høy foss # Mange stedsnavn forteller hva stedet er: Hardangervidda, Sognefjorden, Jostedalsbreen. # Tenk på et landskap der du kan se langt til alle kanter.
3 # Navnet på et sted er Storfossen. Hva venter du å se der? # Vann som faller # En stor isbre|Et flatt område|Mange små øyer # Slutten av navnet forteller hva stedet er: en foss. # Navnet er satt sammen av to ord. Hva betyr hvert av dem?
4 # Hvorfor bygger folk kraftverk der det er høye fosser? # Vannet har stor kraft # Det er pent å se på fossen|Vannet er alltid varmt der|Der er det mest fisk # Vannet som faller, får hjul til å snurre, og de lager strøm. Det meste av strømmen i Norge kommer fra vann. # Hva kjenner du hvis du holder hånda under en sterk stråle?
4 # Hvorfor ligger mange gamle byer ved kysten? # Folk reiste mest med båt # Der er det nesten aldri vind|Folk likte ikke skogen|Der er det ingen fjorder # Før det kom gode veier og tog, var båten den raskeste måten å reise og frakte varer på. # Hvordan reiste folk før det fantes biler og tog?
4 # Hvorfor finner vi flest gårder i dalen og ikke på fjelltoppen? # Jorda er bedre der # Dyr får ikke gå på fjellet|Dalen er alltid større|Fjellet er laget av is # I dalen er det jord, le for vinden og vann. På toppen er det stein, vind og kaldt. # Hvor ville du ha sådd korn?
4 # Hvorfor er det mange bruer og ferger på Vestlandet? # Fjordene deler landet # Elvene er for grunne|Folk der liker å bygge ting|Det er for flatt der # Fjordene går langt inn i landet. Da må folk over vannet for å komme fram. # Hva ligger i veien når du skal rett fram der?
5 # Et foto fra 1900 viser en stor isbre. Et foto fra samme sted i dag viser en mye mindre isbre. Hva forteller bildene sammen? # Mye av breen har smeltet # Fotografen var trøtt|Breen har flyttet til en annen dal|Det snødde mer i dag # Når vi sammenligner gamle og nye bilder fra samme sted, ser vi at landskapet har forandret seg. Mange isbreer er blitt mindre fordi det er varmere. # Hva er forskjellen på de to bildene?
5 # Hva slags kilde er best hvis du vil vite hvor dyp en fjord er? # Et kart med dybdetall # Et postkort av fjorden|Et eventyr om fjorden|Et bilde av ei ferge # Sjøkart har tall som viser hvor dypt det er. Et postkort viser bare overflaten. # Hvilken av kildene viser det som er under vannflata?
5 # Et gammelt kart viser ei øy. Det nye kartet viser en vei fra øya til land. Hva har skjedd? # Det er bygd bru eller tunnel # Øya har sunket ned i havet|Fjorden er blitt til en foss|Kartet er brettet på feil måte # Veien må gå over eller under vannet. Da er øya bundet sammen med fastlandet. # Hvordan kommer biler seg over eller under vann?
5 # En dal har form som en U, med flat bunn og bratte sider. Hva forteller formen? # En isbre har gravd her # Her har det ligget en stor by|Dalen er gravd ut av kaniner|Det har aldri vært vann her # En isbre graver bredt og gir dalen form som en U. En elv graver smalere, som en V. # En elv lager oftest en dal som en V. Hva er tyngre og bredere enn vann?
5 # Hvorfor kan navnet «Kongsberg» hjelpe oss å forstå et sted? # Navn kan fortelle om fortida # Navn er alltid tilfeldige|Bare konger får lov til å bo der|Navnet sier hvor mange som bor der # Her forteller navnet om et berg og om en konge. Kongen lot folk grave etter sølv i berget. # Del opp navnet: konge og berg. Hvem har gitt stedet navn?`);
const LAS = lesS(`1 # En øy har vann rundt på alle kanter. # En øy har fjell rundt på alle kanter.
1 # En foss er vann som faller. # En foss er vann som ligger stille.
1 # En dal ligger lavere enn fjellene rundt. # En dal ligger høyere enn fjellene rundt.
2 # En fjord er en del av havet. # En fjord er en del av en isbre.
2 # En innsjø har land rundt seg. # En innsjø ligger midt i havet.
2 # Galdhøpiggen er det høyeste fjellet i Norge. # Galdhøpiggen er den lengste elva i Norge.
3 # Isbreer har vært med på å lage fjordene. # Fjordene er gravd ut av mennesker.
3 # Mjøsa er den største innsjøen i Norge. # Mjøsa er den største øya i Norge.
3 # En isbre beveger seg sakte. # En isbre står alltid helt stille.
4 # Vann som faller, kan brukes til å lage strøm. # Vann som faller, kan ikke brukes til noe.
4 # Korn vokser best på flate steder med god jord. # Korn vokser best på isbreer og fjelltopper.
4 # Elver renner fra høyt til lavt. # Elver renner fra havet og opp på fjellet.
5 # Gamle foto kan vise hvordan landskapet var før. # Et landskap ser alltid likt ut.
5 # Mange stedsnavn forteller om naturen på stedet. # Stedsnavn har aldri noe med naturen å gjøre.
5 # Skjærgården har mange små øyer. # Skjærgården er ei stor slette med korn.`);
const andreLa = (r, k, n, l = LAK) => r.trekk(l.filter(x => x !== k && !({ fjord: "sund kyst elv fjell skjærgård", sund: "fjord kyst", kyst: "skjærgård nes øy sund fjord", "skjærgård": "øy kyst nes sund fjord", "øy": "skjærgård nes kyst", nes: "kyst øy", elv: "foss innsjø sund dal fjord kyst", foss: "elv", innsjø: "elv kyst fjord skjærgård", fjell: "isbre vidde fjord", isbre: "fjell", vidde: "fjell slette myr", slette: "vidde dal", dal: "elv slette", myr: "skog", skog: "myr" }[k] || "").split(" ").includes(x)), n);
const LAO = {
  bilde: (n, r) => { const k = r.av(LAT); return { type: "valg", sp: "Hva heter dette landskapet?", fig: landskap(k, { b: 300 }), svar: stor1(k), feil: andreLa(r, k, 3).map(stor1), hint: "Se etter vann, fjell, trær og is på bildet.", losning: `Dette er **${LA[k].b}**: ${LA[k].hva}.` }; },
  finn: (n, r) => { const k = r.av(LAT); return { type: "valg", sp: `Finn bildet som viser **${LA[k].b}**.`, svar: { f: landskap(k) }, feil: andreLa(r, k, 3, LAT).map(x => ({ f: landskap(x) })), hint: `${stor1(k)}: ${LA[k].hva}.`, losning: { t: `**${stor1(LA[k].b)}** er ${LA[k].hva}.`, f: landskap(k) } }; },
  hva: (n, r) => { const k = r.av(LAK.filter(x => LA[x].v <= n + 1)); return { type: "valg", sp: `Hva er dette?\n«${stor1(LA[k].hva)}.»`, svar: stor1(k), feil: andreLa(r, k, 3).map(stor1), hint: "Se det for deg inni hodet. Er det vann, is eller land?", losning: { t: `Det er **${LA[k].b}**.`, f: LSK[k] ? landskap(k) : undefined } }; },
  par: (n, r) => { const l = []; for (const k of r.bland(LAT)) if (l.length < 4 && !l.some(x => !andreLa(r, x, 99, LAT).includes(k) || !andreLa(r, k, 99, LAT).includes(x))) l.push(k); return { type: "par", sp: "Finn ordet til hvert bilde.", par: l.map(k => [{ f: landskap(k) }, k]), hint: "Begynn med det bildet du er sikrest på.", losning: l.map(k => `${stor1(k)}: ${LA[k].hva}.`).join("\n") }; },
  bruk: (n, r) => { const k = r.av(LAK.filter(x => !["kyst", "nes", "myr", "sund"].includes(x))); return { type: "valg", sp: `Hva passer best om **${LA[k].b}**?`, svar: stor1(LA[k].bruk), feil: andreLa(r, k, 3).map(x => stor1(LA[x].bruk)), hint: `${stor1(k)}: ${LA[k].hva}. Hva kan man gjøre der?`, losning: { t: `**${stor1(LA[k].b)}** er ${LA[k].hva}. Derfor passer det at ${LA[k].bruk}.`, f: LSK[k] ? landskap(k) : undefined } }; },
  sorter: (n, r) => { const V = ["elv", "foss", "innsjø", "fjord"], L = ["dal", "vidde", "slette", "fjell", "skog"], a = r.trekk(V, 3), b = r.trekk(L, 3); return { type: "sorter", sp: "Er det vann eller land?", kurver: ["Vann", "Land"], ting: r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), hint: "Kan du svømme i det, eller kan du gå på det?", losning: `**Vann:** ${og(a)}.\n**Land:** ${og(b)}.` }; },
  profil: (n, r) => { const l = r.trekk(Object.keys(PROF), n > 3 ? 5 : 4), i = r.hel(0, l.length - 1), k = l[i]; if (n > 3) { return { type: "rekke", sp: "Du går fra A til E. Hva møter du først, og hva møter du til slutt?", fig: profil(l), svar: l.map(x => stor1(LA[x].b)), hint: "Finn det høyeste stedet, det flateste og det med vann. Se så på bokstavene.", losning: `Turen går slik: ${l.map((x, j) => `${"ABCDE"[j]} er ${LA[x].b}`).join(", ")}.` }; } return { type: "valg", sp: `Tegningen viser landskapet fra siden. Hvilken bokstav viser **${LA[k].b}**?`, fig: profil(l), valg: ["A", "B", "C", "D"], svar: "ABCD"[i], hint: `${stor1(k)}: ${LA[k].hva}.`, losning: `**${"ABCD"[i]}** er ${LA[k].b}: ${LA[k].hva}. De andre er ${og(l.map((x, j) => `${"ABCD"[j]} (${x})`).filter((_, j) => j !== i))}.` }; },
  sted: (n, r) => { let l; do { l = r.trekk(GEO, 4); } while (l.some((a, i) => l.some((b, j) => j > i && Math.hypot(...[0, 1].map(q => kartPunkt("norge", ...a.p)[q] - kartPunkt("norge", ...b.p)[q])) < 40))); const g = l[0]; return { type: "kart", kart: "norge", punkt: l.map(x => [x.n, ...x.p]), sp: `Trykk på **${g.n}**, ${g.hva}.`, svar: g.n, hint: "Tenk på om stedet er langt nord, midt i landet eller langt sør.", losning: { t: `**${g.n}** er ${g.hva}.`, f: F.kart("norge", { punkt: [[g.n, ...g.p]] }) } }; },
  slags: (n, r) => { const g = r.av(GEO.filter(x => n > 3 || !/Lofoten|Senja|Lind|Nordk/.test(x.n))); return { type: "valg", sp: `Hva slags landskap er **${g.n}**?`, fig: F.kart("norge", { punkt: [[g.n, ...g.p]] }), svar: g.n === "Lofoten" ? "Øyer" : stor1(g.k), feil: r.trekk(["fjord", "fjell", "innsjø", "vidde", "isbre", "øy", "foss"].filter(x => x !== g.k && !(g.k === "nes" && /fjell|øy/.test(x)) && !(g.k === "vidde" && x === "fjell") && !(g.k === "øy" && x === "fjell")), 3).map(stor1), hint: "Se på navnet. Noen steder sier navnet hva det er.", losning: `**${g.n}** er ${g.hva}.` }; },
  sant: (n, r) => sant(LAS, n, r, "Les én setning om gangen, og se landskapet for deg."),
  spm: (n, r) => spm(LAQ, n, r, "Se landskapet for deg. Hva er det laget av?")
};
ferdighet({
  id: "sf3-landskap", fag: "samfunn", trinn: 3, kap: "Kartet og landet", navn: "Fjord, fjell og vidde", ikon: "🏔️", om: "Kjenn igjen landskapet i Norge.",
  forklar: () => [
    { t: "**Landskap** er alt du ser når du kikker ut over et sted: fjell, vann, skog og jorder. En **fjord** er en lang og smal del av havet som går inn mellom fjellene.", f: landskap("fjord", { b: 320 }) },
    { t: "En **dal** er lav og ligger mellom fjell. Ofte renner det en elv i bunnen. Ei **vidde** er stor, åpen og ganske flat, og den ligger høyt.", f: `<div style="display:flex;gap:10px;justify-content:center">${landskap("dal", { b: 170 })}${landskap("vidde", { b: 170 })}</div>` },
    { t: "En **isbre** er snø som ikke har smeltet på mange, mange år. Den er blitt til tykk is som siger sakte nedover og graver i berget.", f: landskap("isbre", { b: 320 }) },
    { t: "Slik ble fjordene til:", f: F.flyt(["Isbreen graver ut en dyp dal", "Det blir varmere, og isen smelter", "Havet renner inn i dalen", "Vi har fått en fjord"], { farger: ["turkis", "oransje", "bla", "gronn"] }) },
    { t: "Landskapet bestemmer mye. På sletta kan vi dyrke korn. I fossen kan vi lage strøm. På vidda finner reinen mat.", f: `<div style="display:flex;gap:10px;justify-content:center">${landskap("slette", { b: 170 })}${landskap("foss", { b: 170 })}</div>` },
    { t: "Et triks: Navnet forteller ofte hva stedet er. Sogne**fjorden** er en fjord, Hardanger**vidda** er ei vidde og Svart**isen** er en isbre.", f: F.kart("norge", { punkt: [["Sognefjorden", 61.1, 6.6], ["Hardangervidda", 60.1, 7.6], ["Finnmarksvidda", 69.3, 24.3, "rod", "v"], ["Svartisen", 66.65, 13.9]] }) }
  ],
  oppgave: (n, r) => LAO[r.av({ 1: ["bilde", "bilde", "finn", "par", "spm", "sorter"], 2: ["finn", "hva", "hva", "par", "spm", "sant"], 3: ["hva", "slags", "profil", "sted", "spm", "sant"], 4: ["bruk", "sted", "profil", "spm", "spm", "sant"], 5: ["spm", "spm", "profil", "bruk", "slags", "sant", "sted"] }[n])](n, r),
  rask: r => { const [q, svar, ...feil] = r.av([["Vann som faller", "foss", "innsjø", "vidde", "dal"], ["Mellom to fjell", "dal", "øy", "isbre", "kyst"], ["Vann på alle kanter", "øy", "dal", "vidde", "skog"], ["Mange trær", "skog", "myr", "isbre", "vidde"], ["Tykk is som siger", "isbre", "elv", "fjord", "myr"], ["Høyt, flatt og åpent", "vidde", "dal", "fjord", "øy"], ["Hav mellom fjell", "fjord", "innsjø", "elv", "dal"], ["Mange små øyer", "skjærgård", "slette", "isbre", "vidde"], ["Der land og hav møtes", "kyst", "dal", "vidde", "innsjø"], ["Land rundt vannet", "innsjø", "øy", "fjord", "kyst"], ["Bløt jord med mose", "myr", "fjell", "foss", "kyst"], ["Flatt og lavt", "slette", "fjell", "foss", "vidde"]]); return { q, svar, feil }; }
});

/* ============================== 4. NORDEN ============================== */
const NL = Object.fromEntries(R(`NO # Oslo # norsk # et rødt flagg med blått og hvitt kors # fjordene og den lange kysten
SE # Stockholm # svensk # et blått flagg med gult kors # de store skogene og at det bor flest folk der
DK # København # dansk # et rødt flagg med hvitt kors # flate åkrer og mange strender
FI # Helsingfors # finsk # et hvitt flagg med blått kors # alle innsjøene og badstua
IS # Reykjavik # islandsk # et blått flagg med rødt kors som har hvit kant # vulkanene og de varme kildene`).map(([k, h, s, f, kj]) => [k, { k, n: LAND[k] ? LAND[k].navn : k, h, s, f, kj }]));
const nn = k => ({ NO: "Norge", SE: "Sverige", DK: "Danmark", FI: "Finland", IS: "Island", FO: "Færøyene", GL: "Grønland", AX: "Åland" }[k]); const NK = Object.keys(NL);
const NF = R(`IS # 1 # Landet er ei øy langt ute i havet.
IS # 2 # Her er det vulkaner, og varmt vann spruter opp av bakken.
IS # 3 # Hovedstaden heter Reykjavik.
IS # 4 # Av de fem landene bor det færrest folk her.
IS # 5 # Språket her ligner mye på det vikingene snakket.
SE # 1 # Landet ligger rett øst for Norge.
SE # 2 # Norge har sin lengste grense mot dette landet.
SE # 3 # Dette er landet i Norden med flest innbyggere.
SE # 4 # Landet ligger mellom Norge og Finland.
SE # 5 # Landet har grense til to av de andre landene, men ikke til Russland.
DK # 1 # Landet ligger lengst sør i Norden.
DK # 2 # Landet er veldig flatt og har ingen høye fjell.
DK # 3 # Landet har landegrense til Tyskland.
DK # 4 # Færøyene og Grønland hører sammen med dette landet.
DK # 5 # Det høyeste punktet i landet er under 200 meter over havet.
FI # 1 # Landet ligger lengst øst av de fem landene.
FI # 2 # Her er det tusenvis av innsjøer.
FI # 3 # De fleste her snakker et språk som ikke ligner på norsk.
FI # 4 # Landet grenser til Norge, Sverige og Russland.
FI # 5 # Landet har både finsk og svensk som offisielle språk.
NO # 1 # Hovedstaden heter Oslo.
NO # 2 # Landet har en veldig lang kyst med mange fjorder.
NO # 3 # Galdhøpiggen, det høyeste fjellet i Norden på fastlandet, ligger her.
NO # 4 # Landet grenser til Sverige, Finland og Russland.
NO # 5 # Nasjonaldagen er 17. mai.`).map(([k, v, t]) => ({ k, v: +v, t }));
const NS = lesS(`1 # Danmark ligger sør for Norge. # Danmark ligger nord for Norge.
1 # Sverige er nabolandet til Norge. # Island har grense til Norge på land.
1 # Island er ei øy. # Finland er ei øy.
2 # Alle de fem landene har et kors i flagget. # Bare Norge har et kors i flagget.
2 # Stockholm er hovedstaden i Sverige. # Stockholm er hovedstaden i Finland.
2 # Norge grenser til Sverige, Finland og Russland. # Norge grenser til Danmark på land.
3 # Norsk, svensk og dansk ligner på hverandre. # Finsk og norsk er nesten samme språk.
3 # Færøyene ligger mellom Norge og Island. # Færøyene ligger mellom Sverige og Finland.
3 # Finland har tusenvis av innsjøer. # Danmark har mange høye fjell.
4 # Grønland er verdens største øy. # Island er verdens største øy.
4 # Norge, Sverige og Danmark er kongedømmer. # Finland og Island har konge eller dronning.
4 # Åland hører til Finland, men folk der snakker svensk. # Åland ligger ved Island.
5 # Folk i Norden kan bo og jobbe i de andre landene i Norden. # Du må ha lov fra kongen for å besøke et annet land i Norden.
5 # Samene bor i Norge, Sverige, Finland og Russland. # Samene bor bare i Norge.
5 # Færøyene styrer mye selv, men hører sammen med Danmark. # Færøyene hører sammen med Sverige.`);
const NQ = lesQ(`2 # Hvor mange land er det i Norden, når vi ikke teller Færøyene, Grønland og Åland? # Fem # Tre|Sju|Ti # Norge, Sverige, Danmark, Finland og Island er de fem landene. Færøyene, Grønland og Åland er også med i Norden, men de hører sammen med Danmark og Finland. # Tell på fingrene: Norge, Sverige …
3 # Hvilke land er med i Skandinavia? # Norge, Sverige og Danmark # Norge, Island og Finland|Alle landene i Norden|Finland, Sverige og Island # Skandinavia er Norge, Sverige og Danmark. Norden er større, for der er også Finland og Island med. # Skandinavia er mindre enn Norden.
3 # En dansk, en svensk og en norsk jente møtes. Hvorfor kan de forstå hverandre ganske godt? # Språkene er i slekt # De har samme flagg|De bor i samme by|De går i samme klasse # Norsk, svensk og dansk kommer fra det samme gamle språket. Derfor er mange ord like. # Et hus heter «hus» på alle tre språkene. Hva forteller det?
3 # Hvordan sier de «takk» på finsk? # Kiitos # Tack|Tak|Takk # «Kiitos» er finsk. «Tack» er svensk, «tak» er dansk og «takk» er norsk og islandsk. Finsk er ikke i slekt med de andre. # Finsk ligner ikke på norsk.
4 # Hvilke to av landene i Norden har president i stedet for konge eller dronning? # Finland og Island # Norge og Sverige|Danmark og Norge|Sverige og Danmark # Finland og Island er republikker med president. Norge, Sverige og Danmark er kongedømmer. # Det ene er det østligste landet, og det andre er ei stor øy.
4 # Hvilket hav ligger mellom Sverige og Finland? # Østersjøen # Nordsjøen|Atlanterhavet|Barentshavet # Østersjøen ligger mellom Sverige og Finland. Den går helt opp til der de to landene møtes. # Hvilket av havene ligger øst for Sverige?
4 # Hvordan kommer du deg fra Norge til Island? # Med fly eller båt # Med tog|Med buss|På sykkel # Island er ei øy langt ute i havet. Det går ingen bru eller vei dit. # Se på kartet. Hva er det mellom de to landene?
4 # Hva er likt i alle flaggene til de fem landene? # Korset står litt til venstre # Alle har fargen rød|Alle har tre farger|Alle har en stjerne # Korset kalles nordisk kors. Den loddrette streken står litt til venstre for midten. # Se for deg to av flaggene. Hva har de felles?
5 # Hvorfor samarbeider landene i Norden så mye? # De er naboer og ligner på hverandre # De har samme konge|De bruker de samme pengene|De er egentlig ett land # Landene ligger nær hverandre, har mye felles historie og språk som ligner. De har også egne penger og egne styrer. # Hva er lettere å få til med en som bor rett ved siden av?
5 # Danmark er mye mindre enn Norge, men det bor litt flere folk der. Hva kan være en grunn? # Landet er flatt og lett å bo i # Det er varmt hele året der|Danmark har flere fjell|Alle øyene er tomme # Nesten hele Danmark kan brukes til byer og jorder. I Norge er det mye fjell der ingen bor. # Hvor er det lettest å bygge hus og dyrke jord?
5 # Norge og Island har mye fisk rundt seg. Hvorfor? # Begge ligger ved store hav # Begge har mange innsjøer|Begge har president|Begge har grense til Russland # Begge landene har lang kyst mot hav med mye fisk. Derfor har fiske vært viktig begge steder. # Se på kartet. Hva har de to landene rundt seg?`);
const nkart = (l, o = {}) => F.kart("norden", { farg: Array.isArray(l) ? Object.fromEntries(l.map((k, i) => [k, FREK[i % 6]])) : l, ...o });
const NO3 = {
  trykk: (n, r) => { const k = r.av(n > 2 ? [...NK, "FO"] : NK); return { type: "kart", kart: "norden", sp: `Trykk på **${nn(k)}**.`, svar: k, hint: { NO: "Landet er langt og smalt, og ligger lengst vest på halvøya.", SE: "Landet ligger rett øst for Norge.", DK: "Landet er lite og ligger lengst sør.", FI: "Landet ligger lengst øst, inntil Russland.", IS: "Det er den store øya langt ute i havet.", FO: "Det er noen bitte små øyer mellom Norge og Island." }[k], losning: { t: `Her ligger **${nn(k)}**.`, f: nkart([k], { navn: [k] }) } }; },
  navn: (n, r) => { const k = r.av(NK); return { type: "valg", sp: "Hvilket land har farge på kartet?", fig: nkart([k]), svar: nn(k), feil: r.trekk(NK.filter(x => x !== k), 3).map(nn), hint: "Finn først Norge på kartet. Hvor ligger landet da?", losning: `Det er **${nn(k)}**.` }; },
  flagg: (n, r) => { const k = r.av(NK); return r.sjanse(.5) ? { type: "valg", sp: "Hvilket land har dette flagget?", fig: F.flagg(k, { b: 170 }), svar: nn(k), feil: r.trekk(NK.filter(x => x !== k), 3).map(nn), hint: "Se på fargene. Hvilken farge har korset?", losning: `${nn(k)} har ${NL[k].f}.` } : { type: "valg", sp: `Finn flagget til **${nn(k)}**.`, svar: { f: F.flagg(k) }, feil: r.trekk(NK.filter(x => x !== k), 3).map(x => ({ f: F.flagg(x) })), hint: `Se etter ${NL[k].f}.`, losning: `${nn(k)} har ${NL[k].f}.` }; },
  flagg2: (n, r) => { const k = r.av(n > 3 ? NK : NK.slice(1)), l = r.trekk(NK.filter(x => x !== k), 3); return { type: "valg", sp: `Et land har ${NL[k].f}. Hvilket land er det?`, svar: nn(k), feil: l.map(nn), hint: "Se flagget for deg. Er det korset eller resten av flagget som har fargen?", losning: { t: `Det er flagget til **${nn(k)}**.`, f: F.flagg(k, { b: 150 }) } }; },
  hoved: (n, r) => { const k = r.av(NK), l = r.trekk(NK.filter(x => x !== k), 3); return r.sjanse(.5) ? { type: "valg", sp: `Hva heter hovedstaden i **${nn(k)}**?`, svar: NL[k].h, feil: l.map(x => NL[x].h), hint: `Hovedstaden begynner på ${NL[k].h[0]}.`, losning: `Hovedstaden i ${nn(k)} er **${NL[k].h}**.` } : { type: "valg", sp: `Hvilket land har **${NL[k].h}** som hovedstad?`, svar: nn(k), feil: l.map(nn), hint: "Tenk på hva språket i landet heter. Høres navnet slik ut?", losning: `${NL[k].h} er hovedstaden i **${nn(k)}**.` }; },
  par: (n, r) => { const l = r.trekk(NK, n > 1 ? 5 : 4), f = r.av([["hovedstad", k => NL[k].h, "Finn hovedstaden til hvert land."], ["flagg", k => ({ f: F.flagg(k, { b: 84 }) }), "Finn flagget til hvert land."], ["språk", k => NL[k].s, "Hvilket språk snakker de fleste?"]]); return { type: "par", sp: f[2], par: l.map(k => f[0] === "flagg" ? [f[1](k), nn(k)] : [nn(k), f[1](k)]), hint: "Begynn med Norge og de landene du er sikker på.", losning: l.map(k => `${nn(k)}: ${NL[k].h}, ${NL[k].s}.`).join("\n") }; },
  punkt: (n, r) => { const k = r.av(NK), p = NK.map(x => [NL[x].h, LAND[x].b, LAND[x].l]); return { type: "kart", kart: "norden", punkt: p, sp: `Prikkene viser hovedstedene. Trykk på **${NL[k].h}**.`, svar: NL[k].h, hint: `${NL[k].h} er hovedstaden i ${nn(k)}.`, losning: { t: `**${NL[k].h}** er hovedstaden i ${nn(k)}.`, f: nkart([k], { punkt: [[NL[k].h, LAND[k].b, LAND[k].l]] }) } }; },
  fakta: (n, r) => { const f = r.av(NF.filter(x => Math.abs(x.v - n) < 2)); return { type: "valg", sp: `Hvilket land er dette?\n«${f.t}»`, svar: nn(f.k), feil: r.trekk(NK.filter(x => x !== f.k && !(/Norge/.test(f.t) && x === "NO")), 3).map(nn), hint: `Landet er kjent for ${NL[f.k].kj}.`, losning: { t: `Det er **${nn(f.k)}**. ${f.t}`, f: nkart([f.k]) } }; },
  gaate: (n, r) => { const k = r.av(NK), l = r.trekk(NF.filter(x => x.k === k && x.v > 1 && !/Hovedstaden heter|Galdhø|17\. mai/.test(x.t)), 2); return { type: "kart", kart: "norden", sp: `${l.map(x => x.t).join(" ")} Trykk på landet.`, svar: k, hint: `Landet er kjent for ${NL[k].kj}.`, losning: { t: `Det er **${nn(k)}**.`, f: nkart([k], { navn: [k] }) } }; },
  sorter: (n, r) => { const T0 = r.av([[["Konge eller dronning", "President"], [["Norge", 0], ["Sverige", 0], ["Danmark", 0], ["Finland", 1], ["Island", 1]], "Hvordan styres landene?", "Husk at to av de fem landene har president."], [["Grenser til Norge", "Grenser ikke til Norge"], [["Sverige", 0], ["Finland", 0], ["Russland", 0], ["Danmark", 1], ["Island", 1], ["Færøyene", 1]], "Hvilke land har grense til Norge på land?", "Tenk på hvilke land du kan gå til uten å krysse hav."], [["Er i Skandinavia", "Er ikke i Skandinavia"], [["Norge", 0], ["Sverige", 0], ["Danmark", 0], ["Finland", 1], ["Island", 1]], "Hvilke land er med i Skandinavia?", "Skandinavia er tre land med språk som ligner mye på hverandre."], [["I Norden", "Ikke i Norden"], r.trekk([["Norge", 0], ["Sverige", 0], ["Danmark", 0], ["Finland", 0], ["Island", 0], ["Færøyene", 0], ["Grønland", 0]], 4).concat(r.trekk([["Tyskland", 1], ["Polen", 1], ["Spania", 1], ["Russland", 1], ["Skottland", 1], ["Nederland", 1]], 3)), "Hvilke hører til Norden?", "Norden er fem land og tre områder som styrer mye selv."]]); return { type: "sorter", sp: T0[2], kurver: T0[0], ting: r.bland(T0[1]), hint: T0[3], losning: T0[0].map((k, i) => `**${k}:** ${og(T0[1].filter(x => x[1] === i).map(x => x[0]))}.`).join("\n") }; },
  skriv: (n, r) => { const k = r.av(NK); return { type: "tekst", sp: `Skriv navnet på landet som har **${NL[k].h}** som hovedstad.`, fig: n < 5 ? nkart([k]) : undefined, svar: nn(k), hint: `Landet begynner på ${nn(k)[0]}.`, losning: `${NL[k].h} er hovedstaden i **${nn(k)}**.` }; },
  sant: (n, r) => sant(NS, n, r, "Se for deg kartet over Norden."),
  spm: (n, r) => spm(NQ, n, r, "Se for deg kartet og flaggene i Norden.")
};
ferdighet({
  id: "sf3-norden", fag: "samfunn", trinn: 3, kap: "Kartet og landet", navn: "Landene i Norden", ikon: "🚩", om: "Land, flagg og hovedsteder hos naboene våre.",
  forklar: () => [
    { t: "**Norden** er Norge og naboene våre. Fem land er med: Norge, Sverige, Danmark, Finland og Island.", f: nkart(NK, { navn: NK }) },
    { t: "Hvert land har en **hovedstad**. Der holder de som styrer landet, til. Oslo, Stockholm, København, Helsingfors og Reykjavik er hovedstedene.", f: nkart({}, { tekst: [["Helsingfors", 61.6, 25.4, "ink"]], punkt: NK.map(k => [k === "FI" ? "" : NL[k].h, LAND[k].b, LAND[k].l, "rod", k === "NO" ? "v" : "h"]) }) },
    { t: "Alle de fem flaggene har et **kors** som står litt til venstre. Det kalles nordisk kors. Se på fargene, så husker du hvem som er hvem.", f: `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:380px;margin:0 auto">${NK.map(k => `<div style="width:104px;text-align:center;font-weight:700">${F.flagg(k, { b: 104 })}<div>${nn(k)}</div></div>`).join("")}</div>` },
    { t: "Færøyene, Grønland og Åland er også med i Norden. De styrer mye selv. Færøyene og Grønland hører sammen med Danmark, og Åland hører sammen med Finland.", f: `<div style="display:flex;gap:12px;justify-content:center">${["FO", "GL", "AX"].map(k => `<div style="width:104px;text-align:center;font-weight:700">${F.flagg(k, { b: 104 })}<div>${nn(k)}</div></div>`).join("")}</div>` },
    { t: "Norsk, svensk og dansk er språk i slekt. «Takk» heter **tack** på svensk og **tak** på dansk. Finsk er helt annerledes. Der sier de **kiitos**.", f: F.tabell([["Land", "Takk"], ["Norge", "takk"], ["Sverige", "tack"], ["Danmark", "tak"], ["Island", "takk"], ["Finland", "kiitos"]]) },
    { t: "Pass på: **Skandinavia** og **Norden** er ikke det samme. Skandinavia er bare Norge, Sverige og Danmark.", f: nkart({ NO: "bla", SE: "bla", DK: "bla", FI: "oransje", IS: "oransje" }) }
  ],
  oppgave: (n, r) => NO3[r.av({ 1: ["trykk", "navn", "flagg", "flagg", "par", "fakta"], 2: ["trykk", "flagg2", "hoved", "hoved", "par", "fakta", "sant"], 3: ["punkt", "hoved", "flagg2", "fakta", "spm", "sant", "trykk"], 4: ["sorter", "skriv", "gaate", "spm", "fakta", "sant"], 5: ["gaate", "gaate", "spm", "skriv", "sorter", "sant"] }[n])](n, r),
  rask: (r, n) => { const k = r.av(NK), l = r.trekk(NK.filter(x => x !== k), 3); return n < 3 ? { q: NL[k].h, svar: nn(k), feil: l.map(nn) } : r.sjanse(.5) ? { q: nn(k), svar: NL[k].h, feil: l.map(x => NL[x].h) } : { q: "Språket er " + NL[k].s, svar: nn(k), feil: l.map(nn) }; }
});

/* ============================== 5. TID OG TIDSLINJER ============================== */
const HEND = R(`1030 # Slaget på Stiklestad
1349 # Svartedauden kommer til Norge
1814 # Norge får sin egen grunnlov
1854 # Den første jernbanen i Norge åpner
1905 # Unionen med Sverige tar slutt
1911 # Roald Amundsen kommer til Sørpolen
1913 # Kvinner og menn får lik stemmerett
1945 # Freden kommer etter krigen
1960 # Fjernsynet åpner i Norge
1969 # Mennesker går på månen
1989 # FN vedtar barnekonvensjonen
1994 # Vinter-OL på Lillehammer`).map(([y, t]) => [+y, t]);
const KORTH = { 1030: "Stiklestad", 1349: "Svartedauden", 1814: "Grunnloven", 1854: "Jernbane", 1905: "Fri fra Sverige", 1911: "Sørpolen", 1913: "Lik stemmerett", 1945: "Freden", 1960: "Fjernsyn", 1969: "På månen", 1989: "Barnas rettigheter", 1994: "OL" };
const NAVN = "Nora Amir Elias Sofie Leila Jonas Aisha Emil Maja Yusuf Tiril Noah Ella Omar Ingrid Lukas Mina Birk".split(" ");
const LIV = (r, n0) => { const a = r.hel(2010, 2016), l = [[a, "født"], [a + 1, "lærte å gå"], [a + r.hel(3, 4), "lærte å sykle"], [a + 6, "begynte på skolen"], [a + r.hel(8, 9), "fikk en lillesøster"]]; return l; };
const TIDQ = lesQ(`1 # Hva viser en tidslinje? # Når ting skjedde # Hvor ting skjedde på kartet|Hvor varmt det var|Hvem som var høyest # På en tidslinje står hendelsene i rekkefølge, med årstall. # Hva står det ved merkene på linja?
1 # Hvor på tidslinja står det som skjedde for lengst siden? # Lengst til venstre # Lengst til høyre|Helt i midten|Det kommer an på fargen # Tida går fra venstre mot høyre, akkurat som når du leser. # Vi leser linja samme vei som ei bok.
1 # Hva kaller vi tida som har vært? # Fortid # Nåtid|Framtid|Fritid # Fortid er det som har vært, nåtid er nå, og framtid er det som kommer. # Hva i ordet sier at noe er forbi?
1 # Hvem er oftest eldst? # Oldemor # Mamma|Bestemor|Storesøster # Oldemor er mor til bestemor eller bestefar. # Hvem ble født først av disse?
2 # Hvor mange år er et tiår? # 10 år # 5 år|100 år|20 år # Et tiår er ti år. 1990-årene er ett tiår. # Hør på den første delen av ordet: ti.
2 # Hvor mange år er et hundreår? # 100 år # 10 år|1000 år|50 år # Et hundreår er hundre år. Det heter også et århundre. # Hør på den første delen av ordet: hundre.
2 # Hva kaller vi foreldrene dine, og alle som er omtrent like gamle som dem? # En generasjon # Et tiår|Et årstall|En tidslinje # Du og vennene dine er én generasjon, foreldrene er en annen, og besteforeldrene er en tredje. # Ordet brukes også om besteforeldre: de er en annen …
3 # Hva betyr f.Kr.? # Før Kristus # Før kongen|Født i Kristiansand|Fri fra krig # Vi teller årene fra omtrent da Jesus ble født. Det som skjedde før det, er før Kristus. # De to bokstavene er starten på et navn.
3 # Hvilke år er med i 1800-tallet? # 1800 til 1899 # 1700 til 1799|1850 til 1950|1899 til 1999 # Alle årstallene som begynner på 18, hører til 1800-tallet. # Se på de to første sifrene i 1800.
3 # Et hus ble bygd i 1910. Hvilket hundreår er det? # 1900-tallet # 1800-tallet|2000-tallet|1000-tallet # Årstallet begynner på 19. Da er det 1900-tallet. # Hvilke to sifre begynner årstallet med?
4 # Hva kom først, år 500 f.Kr. eller år 200 f.Kr.? # 500 f.Kr. # 200 f.Kr.|De er samme år|Det går ikke an å vite # Før Kristus teller vi baklengs mot år 1. Jo større tall, jo lenger siden er det. # Tenk på nedtelling: 10, 9, 8 … Hva sier du først?
4 # Hvorfor teller årene «baklengs» før Kristus? # Vi teller ned mot år 1 # Klokkene gikk feil vei|Folk kunne ikke telle|Årene var kortere før # Det er som en nedtelling. 300 f.Kr. kommer før 200 f.Kr., som kommer før 100 f.Kr. # Tenk på en rakett som skal ta av: 3, 2, 1 …
4 # En kirke er fra 1200-tallet. Omtrent hvor gammel er den? # 800 år # 80 år|200 år|1200 år # Fra 1200-tallet til 2000-tallet er det omtrent 800 år. # Regn fra 1200 til 2000.
5 # Hvorfor deler vi historien i perioder, som steinalder og middelalder? # Det blir lettere å holde oversikt # Fordi alle perioder er like lange|For da slipper vi årstall|Fordi folk den gangen bestemte det # Periodene får navn etter noe som var viktig da. Folk i steinalderen visste ikke at de levde i «steinalderen». # Hvorfor deler vi ei tykk bok i kapitler?
5 # Bestemor er født i 1950-årene. Hvilken ting fantes ikke da hun var liten? # Smarttelefon # Radio|Sykkel|Tog # Smarttelefoner ble vanlige først etter 2007. Radio, sykkel og tog er eldre enn bestemor. # Hvilken av tingene er den nyeste?
5 # To klasser lager tidslinje. Den ene viser 100 år, den andre viser 10 000 år. Arkene er like store. Hva er forskjellen? # Ett år får ulik plass # Den ene er feil|Bare den ene kan ha årstall|Den ene går fra høyre # Når 10 000 år skal få plass på samme ark, blir hvert år mye mindre. Tidslinjer har målestokk, akkurat som kart. # Hvor mye av arket får ett år på hver av linjene?`);
const TIDO = {
  spm: (n, r) => spm(TIDQ, n, r, "Tenk på tidslinja. Hva står lengst til venstre?"),
  liv: (n, r) => { const N = r.av(NAVN), alle = LIV(r, N), l = alle.filter((x, i) => i === 0 || i === 3 || i === (n % 2 ? 2 : 4) || i === 2).slice(0, 4), v = r.hel(0, 2), fig = F.tidslinje(l.map(([y, t]) => [y, stor1(t)]), { fra: l[0][0] - 1, til: l[l.length - 1][0] + 1 }), i = r.hel(1, l.length - 1), sp = v === 0 ? "Hva skjedde først?" : v === 1 ? "Hva skjedde sist?" : `Hva skjedde rett etter at ${N} ${i === 1 ? "ble født" : l[i - 1][1]}?`, s = v === 0 ? 0 : v === 1 ? l.length - 1 : i; return { type: "valg", sp: `Tidslinja viser livet til ${N}. ${sp}`, fig, svar: stor1(l[s][1]), feil: l.filter((_, j) => j !== s && !(v === 2 && j === i - 1)).map(x => stor1(x[1])).concat(v === 2 && l.length < 5 ? [stor1(l[i - 1][1])] : []).filter((x, j, a) => a.indexOf(x) === j), hint: "Les fra venstre mot høyre. Det minste årstallet kom først.", losning: `I rekkefølge: ${l.map(([y, t]) => `${y} ${t}`).join(", ")}. Svaret er **${l[s][1]}**.` }; },
  rekke: (n, r) => { const l = r.av([["Oldefar var liten", "Bestemor ble født", "Mamma ble født", "Du ble født"], ["Jeg ble født", "Jeg begynte i barnehagen", "Jeg begynte på skolen", "Jeg begynte i 3. klasse"], ["Du er baby", "Du er skolebarn", "Du er ungdom", "Du er voksen", "Du er gammel"], ["Huset blir tegnet", "Tomta blir gravd ut", "Veggene blir bygd", "Familien flytter inn"], ["Folk gikk til fots", "Folk kjørte med hest og vogn", "Folk kjørte de første bilene", "Folk kjører elbil"], ["Folk skrev brev for hånd", "Folk ringte med telefon på veggen", "Folk sendte tekstmelding på mobil"]]); return { type: "rekke", sp: "Hva kom først? Sett det i riktig rekkefølge.", svar: l, hint: "Finn det som skjedde for lengst siden, og begynn der.", losning: `Rekkefølgen er: ${l.map(x => x[0].toLowerCase() + x.slice(1)).join(", så ")}.` }; },
  aarrekke: (n, r) => { const l = (n > 3 ? r.trekk([-4000, -1800, -500, -300, -100, 200, 500, 800, 1000], 4) : r.trekk(Array.from({ length: 40 }, (_, i) => 1620 + i * 10 + r.hel(0, 9)), 4)).sort((a, b) => a - b); return { type: "rekke", sp: n > 3 ? "Sett årene i rekkefølge. Det som er lengst siden, skal stå først." : "Sett årstallene i rekkefølge. Det eldste skal stå først.", svar: l.map(aar), hint: n > 3 ? "Årene f.Kr. kommer først. Der er det største tallet lengst siden." : "Se på de to første sifrene i hvert årstall først.", losning: `Slik blir det: ${pkt(l.map(aar).join(", "))}${n > 3 && l[1] < 0 ? " Før Kristus er det største tallet eldst." : ""}` }; },
  linje: (n, r) => { if (n > 3) { const v = r.av([-900, -800, -700, -600, -400, -300, -200, 100, 200, 300, 400, 600, 700]); return { type: "tallinje", sp: `Sett merket ved år **${v < 0 ? aar(v) : v + " e.Kr."}**`, fra: -1000, til: 1000, steg: 100, vis: 500, svar: v, fmt: aar, hint: `Hver strek er 100 år. ${v < 0 ? "f.Kr. betyr før Kristus. De årene er til venstre for 0." : "e.Kr. betyr etter Kristus. De årene er til høyre for 0."}`, losning: v < 0 ? `Start ved 0 og gå ${-v / 100} ${v === -100 ? "strek" : "streker"} mot venstre. Der er **${aar(v)}**` : `Start ved 0 og gå ${v / 100} ${v === 100 ? "strek" : "streker"} mot høyre. Der er år **${v}**.` }; } const a = r.av([1800, 1900]), v = a + r.hel(1, 9) * 10 + (n > 2 ? 5 : 0), h = HEND.find(x => x[0] === v); return { type: "tallinje", sp: `Sett merket ved året **${v}**.`, fra: a, til: a + 100, steg: n > 2 ? 5 : 10, vis: 50, svar: v, fmt: aar, hint: `Hver strek er ${n > 2 ? 5 : 10} år.`, losning: `Fra ${a} til ${v} er det ${v - a} år. Det er ${(v - a) / (n > 2 ? 5 : 10)} ${v - a === 10 && n < 3 ? "strek" : "streker"}.` }; },
  mellom: (n, r) => { const [a, b] = r.trekk(HEND.filter(x => n > 4 || x[0] >= 1814), 2).sort((p, q) => p[0] - q[0]); return { type: "tall", sp: `Hvor mange år gikk det mellom de to hendelsene?`, fig: F.tidslinje([[a[0], KORTH[a[0]]], [b[0], KORTH[b[0]]]]), svar: b[0] - a[0], enhet: "år", hint: "Tell oppover fra det første årstallet til det siste.", losning: `Fra ${a[0]} til ${b[0]}: ${b[0]} − ${a[0]} = **${b[0] - a[0]} år**.` }; },
  alder: (n, r) => { const [A, B] = r.trekk(NAVN, 2), h = r.av([["mamma", 25, 38], ["pappa", 25, 40], ["bestemor", 50, 66], ["farfar", 52, 68]]), y = r.hel(2014, 2018), d = r.hel(h[1], h[2]); return r.sjanse(.5) ? { type: "tall", sp: `${stor1(h[0])} er født i ${y - d}. ${A} er født i ${y}. Hvor gammel fylte ${h[0]} det året ${A} ble født?`, svar: d, enhet: "år", hint: `Hvor mange år er det fra ${y - d} til ${y}?`, losning: `${y} − ${y - d} = **${d} år**.` } : { type: "tall", sp: `${A} er født i ${y}. ${stor1(h[0])} er ${d} år eldre. Hvilket år er ${h[0]} født?`, svar: y - d, aar: true, hint: `Gå ${d} år tilbake fra ${y}.`, losning: `${y} − ${d} = **${y - d}**.` }; },
  siden: (n, r) => { const [v, s] = r.av([[-500, 2500], [-1800, 3800], [-4000, 6000], [-10000, 12000], [-1000, 3000], [-3000, 5000], [-200, 2200], [-2500, 4500], [-1500, 3500], [-6000, 8000]]); return { type: "valg", sp: `Omtrent hvor lenge siden er **${tall(-v)} f.Kr.**?`, svar: `${tall(s)} år`, feil: [...new Set([-v, Math.abs(2000 + v) || 1000, s + 2000, s + 1000])].filter(x => x !== s && x > 0).slice(0, 3).map(x => `${tall(x)} år`), hint: "Det er omtrent 2000 år siden Kristus ble født. Legg til årene før det.", losning: `Først går det ${tall(-v)} år til Kristus blir født. Så går det omtrent 2000 år til nå. ${tall(-v)} + 2000 = **${tall(s)} år**.` }; },
  tallet: (n, r) => { const [y, t] = r.av(HEND.filter(x => x[0] !== 1030)), h = Math.floor(y / 100) * 100; return { type: "valg", sp: `${t}. Det skjedde i ${y}. Hvilket hundreår er det?`, svar: `${h}-tallet`, feil: r.trekk([h - 100, h + 100, h - 200, h - 300], 3).map(x => `${x}-tallet`), hint: "Se på de to første sifrene i årstallet.", losning: `${y} begynner på ${h / 100}. Da er det **${h}-tallet**.` }; },
  hvilken: (n, r) => { let l; do { l = r.trekk(HEND.filter(x => x[0] > 1800), 4).sort((a, b) => a[0] - b[0]); } while (l.some((x, i) => i && x[0] - l[i - 1][0] < 12)); const s = r.av(l), fig = F.tidslinje(l.map(x => [x[0], KORTH[x[0]]]), { skjul: [s[0]] }), [a, b] = [l[l.indexOf(s) - 1], l[l.indexOf(s) + 1]]; const F0 = [s[0] - 100, s[0] + 100, a ? a[0] - 8 : s[0] - 200, b ? b[0] + 9 : s[0] + 60].filter(x => x > 1500 && x !== s[0] && !l.some(q => q[0] === x) && (a && x < a[0] || b && x > b[0])); return { type: "valg", sp: "Ett årstall mangler på tidslinja. Hvilket årstall passer?", fig, svar: String(s[0]), feil: [...new Set(F0)].slice(0, 3).map(String), hint: a && b ? `Året må være mellom ${a[0]} og ${b[0]}.` : a ? `Året må være etter ${a[0]}.` : `Året må være før ${b[0]}.`, losning: `${s[1]} i **${s[0]}**. ${a && b ? `Det passer mellom ${a[0]} og ${b[0]}` : a ? `Det er etter ${a[0]}` : `Det er før ${b[0]}`}, slik tidslinja viser.` }; }
};
ferdighet({
  id: "sf3-tid", fag: "samfunn", trinn: 3, kap: "De første i Norge", navn: "Tidslinja", ikon: "⏳", om: "Årstall, hundreår og før Kristus.",
  forklar: () => [
    { t: "En **tidslinje** viser hva som skjedde når. Det eldste står til venstre, og det nyeste står til høyre.", f: F.tidslinje([[2016, "Født"], [2020, "Lærte å sykle"], [2022, "Startet på skolen"]], { fra: 2014, til: 2024 }) },
    { t: "Et **tiår** er 10 år. Et **hundreår** er 100 år. Alle år som begynner på 18, hører til **1800-tallet**: 1800, 1801, 1802 og helt til 1899.", f: F.tidslinje([[1814, "Grunnloven"], [1905, "Fri fra Sverige"], [1994, "OL"]], { fra: 1795, til: 2010, perioder: [[1800, 1899, "1800-tallet", "bla"], [1900, 1999, "1900-tallet", "oransje"]] }) },
    { t: "Hvor mange år er det mellom to årstall? Tell oppover! Fra 1905 til 1945: først 5 år til 1910, så 35 år til 1945. Det er 40 år.", f: F.tallinje({ fra: 1900, til: 1950, steg: 5, vis: 10, fmt: aar, hopp: [[1905, 1910, "+5"], [1910, 1945, "+35"]], merk: [1905, 1945] }) },
    { t: "Vi teller årene fra omtrent da Jesus ble født. Det som skjedde før det, skriver vi **f.Kr.**, før Kristus. Da teller årene baklengs, som en nedtelling.", f: F.tidslinje([[-500, "Jernalderen starter"], [-200, ""], [1, "Her starter tellingen"], [800, "Vikingtida starter"]].filter(x => x[1]), { fra: -650, til: 1000 }) },
    { t: "Pass på! Før Kristus er det **største** tallet lengst siden. 500 f.Kr. er eldre enn 200 f.Kr.", f: F.tallinje({ fra: -600, til: 200, steg: 100, vis: 200, fmt: aar, merk: [[-500, "rod", "eldst"], [-200, "bla", "nyere"]] }) }
  ],
  oppgave: (n, r) => TIDO[r.av({ 1: ["liv", "liv", "liv", "rekke", "spm"], 2: ["linje", "aarrekke", "aarrekke", "spm", "liv", "hvilken"], 3: ["mellom", "mellom", "tallet", "linje", "spm", "hvilken"], 4: ["aarrekke", "aarrekke", "linje", "spm", "alder", "mellom"], 5: ["siden", "mellom", "alder", "alder", "spm", "aarrekke"] }[n])](n, r),
  rask: r => { const v = r.hel(0, 2); if (!v) { const y = r.hel(1500, 1999), h = Math.floor(y / 100) * 100; return { q: `${y} er på …`, svar: `${h}-tallet`, feil: [h - 100, h + 100, h - 200].map(x => `${x}-tallet`) }; } if (v === 1) { const [a, b, c] = r.trekk([100, 200, 300, 400, 500, 600, 700, 800], 3).sort((p, q) => q - p); return { q: "Hva er lengst siden?", svar: `${a} f.Kr.`, feil: [`${b} f.Kr.`, `${c} f.Kr.`, `${a} e.Kr.`] }; } const [q, svar, ...feil] = r.av([["10 år", "tiår", "hundreår", "tusenår"], ["100 år", "hundreår", "tiår", "tusenår"], ["1000 år", "tusenår", "tiår", "hundreår"], ["Det som har vært", "fortid", "nåtid", "framtid"], ["Det som kommer", "framtid", "fortid", "nåtid"]]); return { q, svar, feil }; }
});

/* ============================== 6. STEINALDEREN ============================== */
// Egne tegninger av helleristninger, rødbrune streker på grå stein
const BERG = {
  rein: "M42 80Q86 72 130 78M48 80V112M60 79V112M112 78V112M124 78V112M130 78L150 56L168 60M150 56Q150 34 132 22M150 56Q160 34 178 24M144 38L128 38M160 40L176 42",
  fisk: "M36 66Q86 18 150 66Q86 114 36 66zM150 66L180 42V90zM62 62h1",
  "båt": "M32 82Q110 110 188 82M32 82L22 56M188 82L200 56M32 82H188M62 82V60M86 82V58M110 82V58M134 82V58M158 82V60",
  "skiløper": "M22 114H188Q202 112 202 100M88 112L102 84L98 52M118 112L102 84M98 56L136 72M140 30V114M98 38m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0",
  "bjørn": "M30 72Q36 44 74 46H140Q162 38 176 54L192 62L180 74H160V110M146 78V110M74 78V110M54 76V110M34 72V108",
  sol: "M110 65m-40 0a40 40 0 1 0 80 0a40 40 0 1 0 -80 0M70 65H150M110 25V105",
  "føtter": "M74 20q22 6 18 50q-2 38 -18 38q-18 0 -20 -38q0 -46 20 -50M146 20q22 6 18 50q-2 38 -18 38q-18 0 -20 -38q0 -46 20 -50"
};
const ristning = (k, { b = 260, d = .2 } = {}) => F.svg(220, 130, `<rect x="2" y="2" width="216" height="126" rx="22" fill="#b7b1a8" stroke="#1d1a2f" stroke-width="3"/><path d="M20 24q40 10 60 -4M150 116q30 -10 54 0" stroke="#9c958b" stroke-width="3" fill="none"/>` + A.tegn(`<path d="${BERG[k]}" fill="none" stroke="#a3341f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, d, 1.6), { maks: b, alt: "En helleristning" });
for (const k of Object.keys(BERG)) FIG["r-" + k] = () => ristning(k);
FIG.perioder = () => F.tidslinje([], { perioder: [[-10000, -1800, "Steinalder", "graa"], [-1800, -500, "Bronsealder", "oransje"], [-500, 1050, "Jernalder", "bla"]] });
const STQ = lesQ(`1 # Hva brukte folk til å lage kniver i steinalderen? # Stein # Plast|Jern|Glass # Perioden har fått navn etter steinen. Flint var den beste steinen, for den blir skarp. # Hva har gitt navn til hele tida?
1 # Hvordan fikk folk mat da de første kom til Norge? # De jaktet, fisket og sanket # De handlet i butikken|De dyrket poteter og gulrøtter|De bestilte fra byen # De fanget fisk, jaktet på dyr og plukket bær, nøtter og skjell. # De kunne ikke dyrke eller kjøpe mat ennå.
1 # Hva brukte folk til å lage lys og varme? # Bål # Lommelykt|Panelovn|Stearinlys fra butikken # Bålet ga lys, varme og mat, og det holdt ville dyr unna. # Hva kan gi både lys og varme uten strøm?
1 # Hva var klærne laget av? # Skinn # Plast|Papir|Bomull # De sydde klær av skinn fra dyrene de jaktet på. # Hva fikk de fra dyrene de jaktet på?
1 # Hva heter bilder som er hogd inn i berget? # Helleristninger # Frimerker|Tegneserier|Malebøker # Helleristninger finnes mange steder i Norge. De viser for eksempel dyr, båter og mennesker. # Ei helle er en flat stein. Hvilket ord begynner slik?
2 # Hva ser du på helleristningen? # En rein # En fisk|En båt|Et hus # Du ser gevir og fire bein. Rein var viktig mat, og skinnet ble til klær. # Se etter gevir. # r-rein
2 # Hva ser du på helleristningen? # En båt med folk # En kam|En sag|Et tre # Strekene som står opp, er folk som sitter i båten. # Strekene som står rett opp, er mennesker. # r-båt
2 # Hva ser du på helleristningen? # Et menneske på ski # En fugl|En hest|En fisk # Den lange streken under personen er en ski. Folk gikk på ski allerede i steinalderen. # Se på den lange streken nederst. # r-skiløper
2 # Hva ser du på helleristningen? # En fisk # Et tre|En båt|Et menneske # Du ser en flat fisk med hale. Folk fisket langs hele kysten. # Se på halen. # r-fisk
2 # Hvor i Norge er det flere tusen helleristninger på samme sted? # Alta # Oslo|Kristiansand|Hamar # Helleristningene i Alta er så viktige at de står på verdensarvlista. # Stedet ligger langt nord, i Finnmark.
2 # Hvor bodde folk først da de kom til Norge? # Langs kysten # På toppen av Galdhøpiggen|I store byer|Midt på isbreen # Isen smeltet først langs kysten. Der var det fisk, sel og fugl å spise. # Hvor smeltet isen først?
2 # Hvorfor var flint en god stein å lage redskap av? # Den får skarpe kanter # Den er myk som leire|Den kan smeltes på bål|Den flyter på vannet # Når man slår på flint, løsner tynne og skarpe fliser. De ble til kniver og pilspisser. # Hva må en kniv kunne?
3 # Hvorfor flyttet folk ofte i eldre steinalder? # De fulgte etter maten # De var redde for mørket|De skulle på skolen|Husene brant opp # Dyr og fisk er på ulike steder til ulik tid på året. Folk flyttet dit maten var. # Dyrene sto ikke stille. Hva måtte folk gjøre da?
3 # Hva var nytt i yngre steinalder? # Noen ble bønder # Alle flyttet til byer|Folk begynte å skrive bøker|Folk laget sverd av jern # Noen begynte å dyrke korn og holde husdyr. Da kunne de bo på samme sted hele året. # Hva må man gjøre hvis man vil ha korn?
3 # Hva brukte folk krukker av leire til? # Å lagre og koke mat # Å bygge båter|Å jakte på rein|Å skrive brev # I krukkene kunne de ha korn og koke mat. Det var nyttig da de begynte å dyrke jorda. # Hva har du i krukker og gryter hjemme?
3 # Hvorfor var det is over nesten hele Norge før folk kom hit? # Det var istid # Det var vinterferie|Havet hadde frosset til bunns|Sola fantes ikke # I istida lå det en tykk is over landet. Da den smeltet, kunne planter, dyr og folk komme. # Hvordan var været da: varmt eller kaldt?
3 # Hvem var de beste hjelperne på jakt? # Hundene # Hestene|Kattene|Kyrne # Hunden var det første dyret som ble tamt. Den kunne finne spor og passe på leiren. # De har fire bein, god nese og er tamme.
4 # Vi finner mange redskaper av stein, men få av tre. Hvorfor? # Treet har råtnet # Folk likte ikke tre|Det fantes ikke trær|Steinene er finere # Tre, skinn og tau råtner i jorda. Stein kan ligge i tusenvis av år. # Hva skjer med en grein som ligger lenge på bakken?
4 # Folk i steinalderen skrev ikke. Hvordan kan vi vite noe om dem? # Vi ser på det de la igjen # Vi leser dagbøkene deres|Vi ser film av dem|Vi spør oldeforeldrene våre # Redskaper, bein, bål og helleristninger forteller hvordan de levde. # Tenk på hva en arkeolog finner i jorda.
4 # Hvorfor ligger mange boplasser fra steinalderen langt fra sjøen i dag? # Landet har hevet seg # Folk flyttet steinene opp|Havet har fordampet|Folk hadde dårlig utsikt # Den tunge isen presset landet ned. Da isen smeltet, hevet landet seg sakte. Stranda fra den gang ligger høyere nå. # Tenk på den tunge isen. Hva skjedde med landet da den ble borte?
4 # Hva måtte til for at folk kunne bo på samme sted hele året? # At de hadde nok mat der # At de hadde vei dit|At alle var i slekt|At det aldri snødde # Med korn og husdyr kunne de lagre mat til vinteren. Da slapp de å flytte etter dyrene. # Hva må du ha hver dag, også om vinteren?
4 # Hvorfor tror du folk laget helleristninger av dyr de jaktet på? # Dyrene var viktige for dem # De hadde ikke noe annet å gjøre|De solgte dem på nettet|Kongen sa at de måtte # Ingen vet helt sikkert. Kanskje ville de ønske seg jaktlykke, kanskje fortalte de historier. Men dyrene var viktige. # Hva tegner du selv helst: noe viktig eller noe du ikke bryr deg om?
5 # Arkeologer finner flint høyt til fjells, langt fra strendene der flinten lå. Hva kan det bety? # Folk har tatt den med seg # Flint vokser på trær|Noen lurer arkeologene|Alle steiner er flint # Is fra havet tok med seg flint til strendene. Folk bar den videre eller byttet den til seg. # Kan en stein gå opp på fjellet av seg selv?
5 # Hva var både bra og vanskelig med å bli bonde? # Mer mat, men mye arbeid # Mindre mat og mye fritid|Mer reising og mindre jobb|Flere dyr å jakte på # Korn og dyr ga mat som kunne lagres. Men jorda måtte ryddes, og en dårlig sommer kunne gi sult. # Tenk på både middagsbordet og hvor mye som måtte gjøres.
5 # På en helleristning i Alta ser vi mange rein inni et gjerde. Hva kan det fortelle? # At folk jaktet sammen # At reinen var redd for snø|At folk hadde fotballbane|At reinen kunne hoppe høyt # Et stort gjerde krever at mange hjelper til. Bildet forteller at folk samarbeidet om å fange dyr. # Hvor mange folk trengs for å bygge et langt gjerde?
5 # Hva er mest likt mellom et barn i steinalderen og et barn i dag? # Begge trenger mat, varme og folk # Begge går på skole hver dag|Begge spiser brødskive til frokost|Begge har egen seng # Mye er annerledes, men mennesker trenger de samme viktige tingene. # Tenk på hva alle mennesker trenger, uansett når de lever.
5 # Hvorfor er det vanskelig å vite hva folk i steinalderen tenkte og trodde? # De skrev ingenting ned # De tenkte ikke|De ville ikke fortelle det|De snakket for fort # Ting kan vise hva folk gjorde, men tanker setter få spor. Derfor må arkeologene ofte si «kanskje». # Hvordan får vi vite hva folk tenkte i gamle dager?`);
const STS = lesS(`1 # Folk i steinalderen laget redskaper av stein. # Folk i steinalderen laget redskaper av plast.
1 # De første menneskene i Norge jaktet og fisket. # De første menneskene i Norge handlet i butikk.
1 # Folk sydde klær av skinn. # Folk kjøpte klær på nettet.
2 # Helleristninger er bilder hogd inn i stein. # Helleristninger er bilder tegnet på papir.
2 # Isen smeltet først langs kysten. # Isen smeltet først høyt oppe på fjellet.
2 # Folk hadde pil og bue i steinalderen. # Folk hadde sverd av jern i steinalderen.
3 # I yngre steinalder begynte noen å dyrke korn. # I yngre steinalder begynte folk å kjøre traktor.
3 # Steinalderen er den lengste perioden i historien vår. # Steinalderen varte bare i hundre år.
3 # Hunden var et tamt dyr allerede i steinalderen. # Det fantes ingen tamme dyr i steinalderen.
4 # Tre og skinn råtner lettere enn stein. # Stein råtner lettere enn tre og skinn.
4 # Med korn og husdyr kunne folk bo på samme sted. # Med korn og husdyr måtte folk flytte oftere.
4 # Folk jaktet og fisket også etter at noen ble bønder. # Alle sluttet å fiske da noen ble bønder.
5 # Noen redskaper forteller at folk byttet ting med hverandre. # Folk i steinalderen møtte aldri andre grupper.
5 # Vi vet ikke sikkert hvorfor folk laget helleristninger. # Folk skrev ned hvorfor de laget helleristninger.
5 # Landet har hevet seg siden istida. # Landet har ligget helt stille siden istida.`);
const STFANTES = lesT(`0 # fiskekrok av bein
0 # øks av stein
0 # klær av skinn
0 # pil og bue
0 # bål
0 # båt laget av skinn eller tre
0 # tam hund
0 # nål av bein
0 # telt av skinn
0 # smykke av tenner
1 # sverd av jern
1 # mynter
1 # bøker
1 # poteter # Potetene kom til Norge for bare noen hundre år siden.
1 # vindu av glass
1 # tog
1 # sykkel
1 # spiker av jern
1 # seddel på 100 kroner
1 # kirke # Kirkene kom først i vikingtida, mange tusen år senere.`);
const STEY = lesT(`0 # alle levde av jakt, fiske og sanking
0 # folk flyttet mye etter dyrene
0 # de første menneskene kom til Norge
0 # isen var nettopp smeltet langs kysten
0 # ingen hadde korn eller sauer ennå
1 # noen begynte å dyrke korn
1 # noen fikk sauer og kyr
1 # folk ble boende på gården
1 # folk laget krukker av leire
1 # skogen ble ryddet til åker`);
const STPAR = R(`skarp flint # kniver og pilspisser
bein og gevir # fiskekroker og nåler
skinn # klær og telt
tre # buer og skaft
leire # krukker
sener fra dyr # tråd til å sy med`), STRE = [["Slik laget de en pil. Sett det i riktig rekkefølge.", ["Finne en god flintstein", "Slå løs en tynn flis", "Forme flisa til en spiss", "Feste spissen til et skaft"], "Du må ha steinen før du kan forme den."], ["Slik laget de klær. Sett det i riktig rekkefølge.", ["Jakte på et dyr", "Ta av og skrape skinnet", "Gjøre skinnet tørt og mykt", "Sy med nål av bein"], "Skinnet må være klart før noen kan sy."], ["Hva skjedde først? Begynn med det eldste.", ["Isen lå tykk over landet", "Isen smeltet langs kysten", "De første menneskene kom", "Noen begynte å dyrke korn"], "Folk kunne ikke bo her så lenge isen lå overalt."], ["Slik ble korn til mat i yngre steinalder. Sett det i riktig rekkefølge.", ["Rydde skogen", "Så korn i jorda", "Høste kornet", "Male kornet til mel", "Koke grøt"], "Du må ha en åker før du kan så."], ["Slik fanget de fisk. Sett det i riktig rekkefølge.", ["Lage en krok av bein", "Feste kroken til et snøre", "Ro ut i båten", "Dra opp fisken", "Steke fisken på bålet"], "Kroken må være ferdig før de kan ro ut."]];
const STF = R(`1 # I steinalderen laget folk kniver av [flint|jern|plast]. # Flint blir veldig skarp når man slår på den.
1 # De første menneskene bodde langs [kysten|motorveien|isbreen]. # Der var isen borte, og der var det mat.
2 # Bilder som er hogd inn i berget, heter [helleristninger|runesteiner|frimerker]. # De finnes mange steder i Norge.
2 # Folk brukte skinn til å lage [klær og telt|vinduer|mynter]. # Skinn holder på varmen og stopper vinden.
3 # I [yngre|eldre] steinalder begynte noen å dyrke korn. I [eldre|yngre] steinalder levde alle av jakt, fiske og sanking. # «Yngre» betyr nærmere vår egen tid.
3 # Folk flyttet mye fordi de fulgte etter [dyrene|bussen|sola]. # Reinen vandrer, og fisken kommer til ulike steder.
4 # Folk som dyrket korn, kunne [bli boende|slutte å spise|flytte hver uke]. Kornet kunne de [lagre til vinteren|bruke som klær|hogge i stein]. # Lagret mat gjorde at de slapp å flytte.
4 # Redskaper av [stein|tre|skinn] er det vi finner mest av, for de andre tingene har [råtnet|fløyet bort|smeltet]. # Det som lever, råtner. Stein blir liggende.
5 # Isen presset landet [ned|opp]. Da isen smeltet, [hevet|senket] landet seg. Derfor ligger gamle strender [høyere|lavere] nå. # Landet hever seg faktisk litt ennå noen steder.`);
const STH = "Tenk på en familie uten butikk, strøm og metall. Hva hadde de?";
const STO = {
  spm: (n, r) => spm(STQ, n, r, STH), sant: (n, r) => sant(STS, n, r, STH), fyll: (n, r) => fyllO(STF, n, r, "Prøv ordene i setningen. Hvilket gir mening?"),
  fantes: (n, r) => sort("Fantes dette i steinalderen?", ["Fantes", "Fantes ikke"], STFANTES, r, 6, "Kan det lages av stein, bein, skinn eller tre, uten metall og fabrikk?"),
  eldre: (n, r) => sort("Passer det til eldre eller yngre steinalder?", ["Eldre steinalder", "Yngre steinalder"], STEY, r, n > 4 ? 7 : 5, "Yngre steinalder er nærmest vår tid. Da ble noen bønder."),
  par: (n, r) => parO("Hva laget folk av de ulike tingene?", STPAR, r, n > 2 ? 5 : 4, "Hva er mykt, hva er skarpt, og hva er hardt?"),
  rekke: (n, r) => rekkeO("", STRE, r),
  bilde: (n, r) => { const N = { rein: "rein", fisk: "fisk", "båt": "båt", "skiløper": "skiløper", "bjørn": "bjørn" }, k = r.av(Object.keys(N)), l = r.trekk(Object.keys(N).filter(x => x !== k && !(k === "rein" && x === "bjørn" && n < 2)), 3); return { type: "valg", sp: `Finn helleristningen som viser ${/^(rein|fisk|båt|skiløper|bjørn)$/.test(k) ? "en " : ""}**${k}**.`, svar: { f: ristning(k, { d: 0 }) }, feil: l.map(x => ({ f: ristning(x, { d: 0 }) })), hint: { rein: "Se etter gevir.", fisk: "Se etter en hale og ingen bein.", "båt": "Se etter folk som sitter på rad.", "skiløper": "Se etter en lang strek under et menneske.", "bjørn": "Se etter et stort dyr uten gevir." }[k], losning: { t: `Dette er en **${k}**.`, f: ristning(k) } }; }
};
ferdighet({
  id: "sf3-steinalder", fag: "samfunn", trinn: 3, kap: "De første i Norge", navn: "Steinalderen", ikon: "🪨", om: "Hvordan de første i Norge levde.",
  forklar: () => [
    { t: "For lenge siden lå det tykk is over hele Norge. Da isen smeltet, kom de første menneskene. Det er over **11 000 år** siden.", f: FIG.perioder() },
    { t: "De laget kniver, økser og pilspisser av **stein**. Derfor kaller vi tida steinalderen. Flint var best, for den får skarpe kanter.", f: F.flyt(["Finn en flintstein", "Slå løs en skarp flis", "Form en pilspiss", "Fest den til et skaft"]) },
    { t: "I **eldre steinalder** levde alle av jakt, fiske og sanking. De fulgte etter dyrene og bodde i telt og små hytter.", f: kort([["🦌", "jakte"], ["🐟", "fiske"], ["🫐", "sanke"]]) },
    { t: "I **yngre steinalder** begynte noen å dyrke korn og holde sauer og kyr. Da kunne de bo på samme sted og lagre mat til vinteren.", f: kort([["🌾", "korn"], ["🐑", "sauer"], ["🏡", "gård"]]) },
    { t: "De skrev ikke, men de laget **helleristninger**: bilder hogd inn i berget. I Alta er det flere tusen av dem.", f: ristning("rein", { b: 300 }) },
    { t: "Pass på: Folk i steinalderen var like smarte som oss. De hadde bare andre redskaper. Det er ikke lett å lage en skarp kniv av en stein!" }
  ],
  oppgave: (n, r) => STO[r.av({ 1: ["spm", "fantes", "fantes", "bilde", "fyll", "sant"], 2: ["spm", "spm", "par", "fantes", "sant", "bilde", "fyll"], 3: ["spm", "eldre", "rekke", "par", "sant", "fyll"], 4: ["spm", "spm", "eldre", "rekke", "sant", "fyll"], 5: ["spm", "spm", "eldre", "sant", "sant", "fyll"] }[n])](n, r)
});

/* ============================== 7. BRONSEALDER OG JERNALDER ============================== */
const BJQ = lesQ(`1 # Hva er bronse? # Et metall # En stein|Et tre|Et dyr # Bronse er et gulbrunt metall. Man lager det av kobber og tinn. # Det kan smeltes, helles i en form og bli blankt.
1 # Hva kom først? # Steinalderen # Jernalderen|Bronsealderen|Vikingtida # Rekkefølgen er steinalder, bronsealder og jernalder. Vikingtida er siste del av jernalderen. # Hvilket stoff kan man finne på bakken og bruke med en gang?
1 # Hvilket metall har gitt navn til jernalderen? # Jern # Gull|Sølv|Bronse # Da lærte folk å lage redskaper og våpen av jern. # Se på den første delen av ordet.
1 # Hva het de store husene der folk og dyr bodde under samme tak? # Langhus # Blokk|Igloer|Slott # Langhusene var lange. Folk bodde i den ene enden, og dyrene sto ofte i den andre. # Hvordan så husene ut: korte eller lange?
2 # Hvilke to metaller blir til bronse når de smeltes sammen? # Kobber og tinn # Gull og sølv|Jern og stein|Sølv og jern # Kobber og tinn er myke hver for seg. Sammen blir de hardere. # Ingen av dem er gull eller jern.
2 # Hvem hadde råd til ting av bronse? # De rike og mektige # Alle barna|Bare bøndene|Ingen i Norge # Bronse måtte byttes til seg fra andre land og var dyrt. De fleste brukte fortsatt stein. # Tingene var dyre og kom langveisfra.
2 # Hva er en gravhaug? # En stor haug over en grav # Et hus for dyr|Et sted å lagre korn|En haug med søppel # Viktige folk ble gravlagt under store hauger av jord eller stein. Mange av dem kan du se ennå. # Se på den siste delen av ordet: haug.
2 # Hva ser du på helleristningen fra bronsealderen? # Et hjul som kan være sola # En ball|En pannekake|En klokke # Mange tror at hjulet betyr sola. Sola var viktig for bøndene, for den fikk kornet til å vokse. # Hva på himmelen er rundt? # r-sol
2 # Hva ser du på helleristningen fra bronsealderen? # To føtter # To fisker|To båter|To hus # Føtter er hogd inn mange steder. Ingen vet helt hva de betyr. # Du har to av dem selv. # r-føtter
3 # Hvor fant folk i Norge jern? # I myra # I trærne|I sjøen|I isbreen # I noen myrer er det jern i jorda. Det heter myrmalm. Den ble varmet opp i en ovn til jernet kom ut. # Det er et vått sted med mose og molter.
3 # Hvorfor kunne flere få redskaper av jern enn av bronse? # Jern fantes i Norge # Jern var gratis i butikken|Jern vokser på trær|Bronse var for tungt # Kobber og tinn måtte komme fra andre land. Jern kunne de lage selv av myrmalm. # Hvor kom kobber og tinn fra, og hvor kom jernet fra?
3 # Hva er runer? # Gamle skrifttegn # Små steinøkser|En slags mat|Båter med seil # Runer er bokstaver som ble risset i tre, bein, metall og stein. De er de eldste skrifttegnene vi kjenner fra Norge. # Folk risset dem inn på store steiner.
3 # Hva var viktig for å bli høvding? # Å ha makt og rikdom # Å være yngst|Å kunne lese bøker|Å bo alene # Høvdinger hadde mye jord, mange dyr og folk som hjalp dem. # Hva hadde en leder som de andre ikke hadde?
3 # Hva kaller vi den siste delen av jernalderen, fra omtrent år 800 til 1050? # Vikingtida # Istida|Steinalderen|Bronsealderen # Da reiste folk fra Norden langt med skip. # De reiste langt med skip.
4 # Hvorfor ble det lettere å være bonde da man fikk jern? # Redskapene ble sterkere # Dyrene ble større|Det regnet mindre|Kornet ble til jern # Med øks av jern kunne de rydde mer skog, og med redskap av jern kunne de grave bedre i jorda. Da fikk de mer mat. # Hva er best til å hogge trær: stein eller jern?
4 # Arkeologer finner bronse i en grav i Norge. Hva forteller det? # At folk byttet varer # At bronse vokser i Norge|At alle folk var like rike|At graven er helt ny # Kobberet og tinnet kom langveisfra. Kanskje byttet de til seg bronse mot skinn og pels. # Kobber og tinn kom fra andre land. Hvordan kom det hit?
4 # Hvorfor la folk sverd, smykker og mat i graven til en høvding? # Den døde kunne trenge det # De ville bli kvitt gamle ting|De glemte alle tingene der|De skulle hente dem dagen etter # Mange trodde på et liv etter døden. Gavene viste også hvor mektig den døde var. # Mange trodde på et liv etter døden.
4 # Hvorfor ble store gravhauger ofte lagt høyt eller ved sjøen? # For at alle skulle se dem # For at dyr ikke skulle gå der|For at de skulle gli ut i havet|Fordi det var lite plass # En stor haug som syntes godt, viste at slekta var viktig. # Hvem skulle legge merke til haugen?
5 # To graver fra bronsealderen blir funnet. I den ene ligger et sverd av bronse. I den andre ligger en steinøks. Hva kan det fortelle? # At noen var rikere # At den ene er fra i går|At alle hadde like mye|At stein var dyrere enn bronse # Ulike ting i gravene kan vise at noen hadde mye og andre lite. # Sammenlign tingene. Hva var dyrest?
5 # Glass og kar fra Romerriket er funnet i graver fra jernalderen i Norge. Hva er den beste forklaringen? # Varer gikk fra hånd til hånd # Romerne bodde på alle gårder i Norge|Tingene fløt hit med havet|Noen har kjøpt dem i dag # Folk byttet varer og ga hverandre gaver. Slik gikk tingene gjennom Europa helt til Norge. # Tenk på hvordan en ting kan komme langt uten at én person reiser hele veien.
5 # Hva er både likt og ulikt med et langhus og huset ditt? # Begge gir ly, men ett hadde dyr # Begge har bad og vannklosett inne|Langhuset hadde mange flere etasjer|Begge er bygd av stål og betong # Langhuset hadde bål på gulvet og dyr i den ene enden. Men begge beskytter mot vind og kulde. # Tenk på hva alle hus gjør for oss, og på hvem som bodde der.
5 # Hvorfor vet vi mer om høvdinger enn om vanlige folk i jernalderen? # Høvdingene la igjen mer # Vanlige folk fantes ikke|Høvdingene skrev bøker|Vanlige folk ville være hemmelige # Store graver med metall blir funnet i dag. Små hus og ting av tre er ofte helt borte. # Hva finner arkeologene lettest: store graver eller små hus av tre?`);
const BJS = lesS(`1 # Jern og bronse er metaller. # Jern og bronse er steiner.
1 # Bronsealderen kom etter steinalderen. # Bronsealderen kom før steinalderen.
1 # I et langhus bodde folk og dyr under samme tak. # I et langhus bodde bare hester.
2 # Bronse lages av kobber og tinn. # Bronse lages av jern og gull.
2 # Bronse var dyrt, så de fleste brukte fortsatt stein. # Alle hadde bronse, også de fattigste.
2 # Mange gravhauger kan vi se ennå. # Alle gravhaugene er borte.
3 # Folk laget jern av malm fra myra. # Folk laget jern av vann fra havet.
3 # Runer er de eldste skrifttegnene vi kjenner fra Norge. # Folk skrev med runer i eldre steinalder.
3 # Vikingtida er den siste delen av jernalderen. # Vikingtida er den første delen av steinalderen.
4 # Jernet gjorde det lettere å rydde skog. # Jernet gjorde det vanskeligere å rydde skog.
4 # Kobber og tinn kom til Norge fra andre land. # Kobber og tinn ble laget av myrmalm.
4 # Ting i en grav kan vise hvor mektig den døde var. # Ting i en grav forteller aldri noe om den døde.
5 # Folk brukte stein lenge etter at de første fikk metall. # Folk sluttet med stein samme dag som metallet kom.
5 # Varer kunne reise langt fra hånd til hånd. # Alle ting i Norge var laget i Norge.
5 # Store graver viser at noen hadde mer makt enn andre. # Store graver viser at alle var like rike.`);
const BJT = lesT(`0 # øks av stein
0 # noen blir de første bøndene
0 # de første menneskene kommer til Norge
0 # pilspiss av flint
0 # isen smelter langs kysten
1 # sverd av bronse
1 # solhjul hogd inn i berget
1 # folk lærer å lage bronse
1 # bronse er det nyeste metallet
2 # myrmalm blir til metall
2 # runer på stein
2 # øks av jern
2 # vikingene reiser med skip
2 # glass fra Romerriket i graver`);
const BJR = [["Slik laget de et sverd av bronse. Sett det i riktig rekkefølge.", ["Smelte kobber og tinn over ild", "Helle metallet i en form", "La det bli kaldt og hardt", "Slipe kanten skarp"], "Metallet må være flytende før det kan helles."], ["Slik laget de en kniv av jern. Sett det i riktig rekkefølge.", ["Hente malm i myra", "Varme malmen i en ovn", "Banke ut jernet", "Smi jernet til en kniv", "Sette på et skaft"], "Alt starter med å hente malmen."], ["Hvilken tid kom først? Begynn med det eldste.", ["Eldre steinalder", "Yngre steinalder", "Bronsealder", "Jernalder"], "Steinen kom før metallene, og bronse kom før jern."], ["Hva kom først? Begynn med det eldste.", ["Folk kommer til Norge", "Noen begynner å dyrke korn", "Rike folk får bronse", "Folk lager jern av myrmalm", "Vikingene reiser med skip"], "Tenk på navnene: steinalder, bronsealder, jernalder."], ["Slik ble det mer mat i jernalderen. Sett det i riktig rekkefølge.", ["Folk lærte å lage jern", "De fikk sterkere økser", "De ryddet mer skog", "Åkrene ble større", "Flere fikk nok å spise"], "Øksene måtte komme før skogen kunne ryddes."]];
const BJF = R(`1 # Etter steinalderen kom [bronsealderen|istida|romalderen]. # Så kom jernalderen.
1 # Bronse og jern er to slags [metall|stein|tre]. # Metall kan smeltes eller varmes og formes.
2 # Bronse er laget av [kobber|jern|gull] og [tinn|sølv|stein]. # Begge deler kom fra andre land.
2 # Viktige folk ble lagt i en [gravhaug|båt på havet|hule]. # Haugene synes godt ennå.
3 # Jern kunne folk lage selv av [myrmalm|sjøvann|flint]. Derfor fikk [flere|færre] råd til redskaper av metall. # Malmen lå i myra mange steder i Norge.
3 # De gamle skrifttegnene heter [runer|ruter|ruiner]. Folk risset dem i [stein og tre|papir|snø]. # Rette streker er lettest å risse.
4 # Med øks av jern ble det [lettere|vanskeligere] å rydde skog. Da ble åkrene [større|mindre], og folk fikk [mer|mindre] mat. # Én ny ting kan forandre mye.
5 # Finner vi noe fra Romerriket i en grav i Norge, har folk hatt [kontakt|krig|skole] med folk langt borte. Tingene kan ha [gått fra hånd til hånd|vokst i jorda|falt ned fra månen]. # Det kalles byttehandel når man bytter ting uten penger.`);
const BJPAR = R(`steinalder # flint og bein
bronsealder # kobber og tinn
jernalder # myrmalm fra Norge
gravhaug # grav for viktige folk
langhus # hus for folk og dyr
runer # gamle skrifttegn
høvding # leder med makt
solhjul # helleristning med ring og kors`);
const BJH = "Husk rekkefølgen: stein, bronse, jern.";
const BJO = {
  spm: (n, r) => spm(BJQ, n, r, BJH), sant: (n, r) => sant(BJS, n, r, BJH), fyll: (n, r) => fyllO(BJF, n, r, "Prøv ordene i setningen. Hvilket gir mening?"),
  sorter: (n, r) => n < 3 ? sort("Passer det best til steinalderen eller bronsealderen?", ["Steinalder", "Bronsealder"], BJT.filter(t => t[1] < 2), r, 5, "Se etter ordene. Er tingen av stein eller av metall?") : sort("Hvilken tid passer det best til?", ["Steinalder", "Bronsealder", "Jernalder"], BJT, r, n > 3 ? 7 : 6, BJH),
  par: (n, r) => parO("Hva hører sammen?", BJPAR, r, n > 2 ? 5 : 4, "Begynn med de ordene du kjenner best."),
  rekke: (n, r) => rekkeO("", BJR, r),
  linje: (n, r) => { const v = n < 3 ? r.av([[-5000, "Steinalder"], [-3000, "Steinalder"], [-8000, "Steinalder"], [-1200, "Bronsealder"], [-1000, "Bronsealder"], [200, "Jernalder"], [600, "Jernalder"], [900, "Jernalder"]]) : r.av([[-6000, "Steinalder"], [-2500, "Steinalder"], [-4000, "Steinalder"], [-1500, "Bronsealder"], [-900, "Bronsealder"], [-700, "Bronsealder"], [-300, "Jernalder"], [-100, "Jernalder"], [300, "Jernalder"], [800, "Jernalder"]]), hva = r.av(["En kniv", "En krukke", "Et hus", "Et smykke", "En grav", "En båt"]); return { type: "valg", sp: `${hva} er fra omtrent **${v[0] < 0 ? aar(v[0]) + "**" : "år " + v[0] + "**."} Se på tidslinja og tabellen. Hvilken tid er det?`, fig: "<div>" + F.tidslinje([], { fra: -10500, til: 1500, perioder: [[-10000, -1800, "Steinalder", "graa"], [-1800, -500, "Bronsealder", "oransje"], [-500, 1050, "Jernalder", "bla"]] }) + F.tabell([["Tid", "Starter omtrent"], ["Steinalder", "10 000 f.Kr."], ["Bronsealder", "1800 f.Kr."], ["Jernalder", "500 f.Kr."]]) + "</div>", valg: ["Steinalder", "Bronsealder", "Jernalder"], svar: v[1], hint: "Før Kristus er det største tallet lengst siden. Hvilken tid hadde startet da?", losning: `${v[0] < 0 ? aar(v[0]) : "År " + v[0]} ligger ${{ Steinalder: "før 1800 f.Kr.", Bronsealder: "mellom 1800 f.Kr. og 500 f.Kr.", Jernalder: "etter 500 f.Kr." }[v[1]]} Derfor er det **${v[1].toLowerCase()}**.` }; }
};
ferdighet({
  id: "sf3-bronsejern", fag: "samfunn", trinn: 3, kap: "De første i Norge", navn: "Bronse og jern", ikon: "⚔️", om: "Da metallet kom og forandret livet.",
  forklar: () => [
    { t: "Etter steinalderen lærte folk å bruke **metall**. Først kom bronsealderen, og så kom jernalderen. Se på tidslinja: Steinalderen varte mye lenger enn de to andre.", f: FIG.perioder() },
    { t: "**Bronse** lages av kobber og tinn som smeltes sammen. De metallene kom fra andre land, så bronse var dyrt. Bare de rike hadde sverd og smykker av bronse.", f: F.flyt(["Smelt kobber og tinn", "Hell det i en form", "La det bli hardt", "Slip kanten skarp"], { farger: ["oransje", "rod", "bla", "graa"] }) },
    { t: "Mektige folk ble lagt i store **gravhauger**. Folk hogde også skip, føtter og solhjul inn i berget. Sola var viktig for bøndene.", f: ristning("sol", { b: 280 }) },
    { t: "**Jern** kunne folk lage selv, av malm fra myra. Da fikk mange flere sterke redskaper. Se hva det førte til:", f: F.flyt(["Folk lager økser av jern", "De rydder mer skog", "Åkrene blir større", "Flere får nok mat"], { farger: ["bla", "gronn", "oransje", "gronn"] }) },
    { t: "I jernalderen bodde mange i **langhus** sammen med dyrene. Noen kunne skrive med **runer**. Den siste delen av jernalderen er vikingtida.", f: kort([["🏠", "langhus"], ["🐄", "dyrene"], ["ᚱ", "rune"]]) },
    { t: "Pass på: Folk byttet ikke fra stein til metall på én dag. Mange brukte steinredskaper lenge etter at de første fikk bronse." }
  ],
  oppgave: (n, r) => BJO[r.av({ 1: ["spm", "sorter", "sorter", "linje", "sant", "par", "fyll"], 2: ["spm", "spm", "linje", "par", "sant", "fyll", "sorter"], 3: ["spm", "sorter", "sorter", "linje", "rekke", "sant", "fyll"], 4: ["spm", "spm", "rekke", "sorter", "sant", "fyll"], 5: ["spm", "spm", "spm", "rekke", "sant", "sorter", "fyll"] }[n])](n, r)
});

/* ============================== 8. ARKEOLOGEN ============================== */
const LAG = [R(`plastlokk # 🥤 # plastlokket
mobildeksel # 📱 # mobildekselet
brusboks # 🥫 # brusboksen
lekebil av plast # 🚙 # lekebilen
ballpenn # 🖊️ # ballpennen`), R(`tallerken av porselen # 🍽️ # tallerkenen
oljelampe # 🪔 # oljelampa
gammel nøkkel # 🗝️ # nøkkelen
hestesko # 🐎 # hesteskoen
knapp av messing # 🔘 # knappen`), R(`sverd av jern # ⚔️ # sverdet
perle av glass # 🔵 # glassperla
smykke av sølv # 📿 # smykket
spyd av jern # 🔱 # spydet
kam av bein # 🦴 # kammen`), R(`pilspiss av flint # 🔺 # pilspissen
øks av stein # 🪨 # steinøksa
fiskekrok av bein # 🐟 # fiskekroken
skall fra skjell # 🐚 # skjellene
kull fra et bål # 🔥 # kullet`)];
const jord = (l, { d = .2, merk = -1 } = {}) => { const f = ["#a98758", "#8d6b43", "#735437", "#59412f"]; return F.svg(330, 30 + l.length * 54, `<rect x="4" y="8" width="322" height="20" rx="6" fill="#6fae58" stroke="#1d1a2f" stroke-width="2.500"/>` + l.map(([t, e], i) => `<rect x="4" y="${28 + i * 54}" width="322" height="54" fill="${f[i % 4]}" stroke="#1d1a2f" stroke-width="2.500"/>` + A.vis(`<rect x="46" y="${37 + i * 54}" width="270" height="36" rx="10" fill="${i === merk ? "#ffd23f" : "#fff8e8"}" stroke="#1d1a2f" stroke-width="2"/><text x="66" y="${62 + i * 54}" font-size="21" text-anchor="middle">${e}</text><text x="88" y="${61 + i * 54}" font-size="18" font-weight="700" fill="#1d1a2f">${escT(t)}</text>`, d + (l.length - i) * .35) + `<text x="25" y="${62 + i * 54}" font-size="19" font-weight="800" text-anchor="middle" fill="#fff">${i + 1}</text>`).join(""), { maks: 420, alt: "Lag i jorda, med funn i hvert lag" }); };
const ARQ = lesQ(`1 # Hva gjør en arkeolog? # Undersøker spor etter folk # Bygger nye hus|Lager mat til skolen|Passer på ville dyr # Arkeologer graver fram ting og steder og finner ut hvordan folk levde. # Tenk på en detektiv som arbeider i jorda.
1 # Hva kaller vi ting og steder som forteller hvordan folk levde før? # Kulturminner # Søppelplasser|Værmeldinger|Leketøy # En gravhaug, en stavkirke og en steinøks er alle kulturminner. # Ordet er satt sammen av «kultur» og noe vi husker.
1 # Hvilket redskap bruker arkeologen til å børste vekk jord? # En pensel # En hammer|Ei øks|En gravemaskin # Penselen er myk, så funnet ikke blir ødelagt. # Funnene kan være skjøre. Hva er mykt?
2 # Hvorfor graver arkeologer så sakte og forsiktig? # Så ingenting blir ødelagt # Fordi de er late|Fordi det er morsomt å vente|Fordi jorda er farlig # Funnene er gamle og skjøre. Dessuten må de se nøyaktig hvor alt ligger. # Hva kan skje hvis man graver fort med stor spade?
2 # Du finner noe i skogen som ser veldig gammelt ut. Hva bør du gjøre? # Vise en voksen hvor det ligger # Vaske det og ta det med hjem|Grave etter mer|Selge det til en venn # La tingen ligge, ta gjerne et bilde, og si fra. En voksen kan ringe til fylkeskommunen eller et museum. # Hvem kan hjelpe deg uten at noe blir flyttet?
2 # Hvem eier et sverd fra vikingtida som blir funnet på et jorde? # Staten, altså alle sammen # Den som fant det|Den som er sterkest|Naboen til jordet # Løse funn fra før 1537 tilhører staten. Da kan museet ta vare på dem så alle kan se dem. # Er det finneren, bonden eller noe større?
2 # Hvor er det best å se gamle funn? # På et museum # På et kjøpesenter|I en svømmehall|På en bensinstasjon # Museet tar vare på tingene og forteller historien deres. # Hvor stiller folk ut gamle ting i glassmontre?
3 # Hvorfor tar arkeologen bilde og skriver opp hvor hver ting lå? # Stedet forteller mye om tingen # Bildene skal selges|Det er moro med bilder|Tingene kan flytte seg selv # Ligger en kniv ved et bål eller i en grav? Det betyr noe helt forskjellig. # Tenk på jordlagene. Hva sier plassen om alderen?
3 # Hvorfor er de fleste gamle ting under bakken? # Jord har lagt seg oppå # Folk gravde ned alt de eide|Tingene er laget der|Regnet drar dem ned # Løv, sand og jord samler seg år etter år. Derfor blir lagene tykkere. # Hva samler seg på bakken hver høst?
3 # Hva har størst sjanse for å bli funnet etter 5000 år? # En øks av stein # Et tau av gress|Ei lue av skinn|En kurv av tre # Stein råtner ikke. Skinn, tre og gress blir nesten alltid borte. # Hva råtner ikke?
3 # En vei skal bygges over en gravhaug fra jernalderen. Hva sier loven? # Haugen er fredet # Veien kommer alltid først|Haugen må flyttes til en park|Barna i nærheten bestemmer # Kulturminner fra før 1537 er fredet av seg selv. Man må spørre om lov, og ofte flyttes veien. # Er gamle graver noe vi tar vare på eller fjerner?
4 # I myra finner arkeologer noen ganger skinn og tre som er tusenvis av år gamle. Hvorfor akkurat der? # Det er lite luft i myra # Myra er varm hele året|Dyr passer på dem|Tingene er laget av plast # Uten luft råtner ting mye saktere. Derfor kan myr og is ta vare på gamle ting. # Hva trenger ting for å råtne, i tillegg til vann?
4 # Isbreer og snø i fjellet smelter. Hvorfor har arkeologene det travelt? # Gamle ting kommer fram og kan råtne # Det blir for varmt å arbeide der|Museene stenger om sommeren|Isen er dyr å kjøpe # Piler og ski som har ligget i isen, kan bli ødelagt når de kommer ut i lufta. # Hva skjer med tre og skinn når det tiner?
4 # To arkeologer er uenige om hva en ting ble brukt til. Hva bør de gjøre? # Lete etter flere spor # Kaste tingen|Trekke lodd|La den sterkeste bestemme # Flere spor kan støtte den ene eller den andre forklaringen. # Hva gjør en detektiv som ikke er sikker?
4 # Hva kan et søppellager fra steinalderen fortelle oss? # Hva folk spiste # Hva folk het|Hva folk drømte om|Hvilket språk folk snakket # I avfallet ligger bein, skjell og nøtteskall. Da vet vi hva som var mat. # Hva kaster folk etter et måltid?
5 # Et plastlokk ligger dypere enn en øks fra steinalderen. Hva er den beste forklaringen? # Noen har gravd her før # Lokket er fra steinalderen|Øksa har klatret opp|Plast er eldre enn stein # Når noen graver et hull, blandes lagene. Derfor ser arkeologer etter spor av gamle hull. # Hvordan kan jordlagene bli blandet?
5 # Arkeologen finner tjue par sko under gulvet i et gammelt hus. Ti er bittesmå. Hva kan hun si sikkert? # At noen la fra seg små sko der # At det bodde akkurat ti barn der|At alle var glade i å gå|At skoene var nye og dyre # Små sko tyder på barn. Men hvor mange barn, vet hun ikke. Ett barn kan ha mange sko. # Pass på ordet «sikkert». Hva ser du, og hva bare gjetter du?
5 # Hvorfor lar arkeologer noen ganger deler av et sted ligge urørt? # Framtida har bedre metoder # De blir trette|Det er mørkt i jorda|Stedet er kjedelig # Når noe først er gravd ut, kan det ikke gjøres på nytt. Kanskje finner folk ut mer om hundre år. # Tenk på hva arkeologer kan få av nye maskiner om hundre år.
5 # Hva kan ei skolejente om 1000 år lære av en matboks fra i dag? # Hva slags mat barn hadde med # Hva alle barn i verden spiste|Hvilken dag det regnet|Hvem som var snillest i klassen # Én ting kan fortelle om ett barn og én tid. Men den forteller ikke om alle. # Hva ligger i en matboks, og hvem bruker den?`);
const ARS = lesS(`1 # En arkeolog leter etter spor fra fortida. # En arkeolog leter etter ville dyr.
1 # Steinøkser og gravhauger er kulturminner. # Bare helt nye ting er kulturminner.
2 # Det som ligger dypest i jorda, er oftest eldst. # Det som ligger øverst i jorda, er oftest eldst.
2 # Gamle funn skal ligge til en voksen har sagt fra. # Gamle funn kan du bare ta med hjem.
3 # Stein varer lenger enn tre og skinn. # Tre og skinn varer lenger enn stein.
3 # Arkeologen skriver opp hvor hver ting lå. # Det er ikke viktig hvor tingen lå.
4 # Is og myr kan ta godt vare på gamle ting. # Is og myr ødelegger alltid gamle ting.
4 # Matrester kan fortelle hva folk spiste. # Matrester kan fortelle hva folk het.
4 # Kulturminner fra før 1537 er fredet. # Alle har lov til å grave i gravhauger.
5 # Noen ganger må arkeologen si «kanskje». # Arkeologen vet alltid helt sikkert hva alt betyr.
5 # Hvis noen har gravd før, kan lagene være blandet. # Lagene i jorda kan aldri bli blandet.
5 # Når noe er gravd ut, kan det ikke graves ut på nytt. # Et sted kan graves ut så mange ganger man vil.`);
const FUNN = R(`fiskebein og en krok av bein # De fisket
store hauger med skjell # De spiste skjell
kull og steiner som er svarte av ild # De hadde bål
mange fliser av flint på ett sted # Noen laget redskaper
korn som er brent og svart # De dyrket korn
hull etter stolper i to lange rader # Det sto et stort hus der
bein fra sau og ku # De hadde husdyr
en nål av bein # De sydde klær
bitte små leker av tre # Det bodde barn der
en mynt fra et annet land # Noen hadde kontakt med andre land
bein av rein og mange pilspisser # De jaktet på rein
en rad med ben etter mennesker i en haug # Folk ble gravlagt der`).filter(x => !/^en rad/.test(x[0]));
const ARVERK = R(`pensel # børste jorda forsiktig vekk
graveskje # grave litt og litt
såld # finne små ting i jorda
målebånd # måle hvor funnet lå
kamera # ta bilde av funnet
notatbok # skrive opp alt som blir funnet
merkelapp # huske hvilket lag tingen lå i`), FORNA = R(`bål # komfyr
steinøks # motorsag
beinnål # symaskin
leirkrukke # matboks
helleristning # foto
runer på en pinne # tekstmelding
båt av skinn # motorbåt
telt av skinn # hus av tre
pil og bue # butikkens kjøttdisk`).slice(0, 8), ARVARE = lesT(`0 # øks av stein
0 # perle av glass
0 # mynt av gull
0 # krukke av brent leire
0 # sverd av bronse
0 # pilspiss av flint
0 # smykke av sølv
1 # tau av gress
1 # lue av skinn
1 # kurv av kvister
1 # brød
1 # genser av ull
1 # skaft av tre
1 # teppe av pels`);
const trekkLag = (r, antall = 4) => { const i = antall === 4 ? [0, 1, 2, 3] : r.trekk([0, 1, 2, 3], antall).sort(); return i.map(q => r.av(LAG[q])); };
const ARREK = [["Slik arbeider en arkeolog. Sett det i riktig rekkefølge.", ["Finne et sted med spor", "Grave forsiktig, lag for lag", "Ta bilde og måle funnet", "Undersøke funnet på museet", "Fortelle hva man tror det betyr"], "Du må finne stedet før du kan grave."], ["Et barn finner en gammel ting. Hva bør skje? Sett det i riktig rekkefølge.", ["Barnet ser tingen", "Barnet lar den ligge og tar bilde", "Barnet sier fra til en voksen", "Den voksne ringer museet", "Arkeologen kommer og ser på stedet"], "Hvem får vite det først, og hvem kommer til slutt?"], ["Slik havner en steinøks på museet. Sett det i riktig rekkefølge.", ["Noen mister ei øks i steinalderen", "Jord legger seg over øksa", "En arkeolog graver den fram", "Øksa blir vasket og undersøkt", "Folk ser øksa på museet"], "Begynn for mange tusen år siden."]];
const ARH = "Tenk som en detektiv. Hva forteller sporene?";
const ARO = {
  spm: (n, r) => spm(ARQ, n, r, ARH), sant: (n, r) => sant(ARS, n, r, ARH),
  eldst: (n, r) => { const l = trekkLag(r, n > 1 ? 4 : 3), e = r.sjanse(.6), s = e ? l[l.length - 1] : l[0]; return { type: "valg", sp: `Arkeologen har gravd et hull. Hvilken ting har ligget ${e ? "lengst" : "kortest tid"} i jorda?`, fig: jord(l), svar: stor1(s[0]), feil: l.filter(x => x !== s).map(x => stor1(x[0])), hint: "Ny jord legger seg øverst. Hvor er da den eldste jorda?", losning: `Det eldste ligger dypest, og det nyeste ligger øverst. ${e ? "Nederst" : "Øverst"} ligger **${s[2]}**.` }; },
  lagrekke: (n, r) => { const l = trekkLag(r); return { type: "rekke", sp: "Sett funnene i rekkefølge fra eldst til nyest.", fig: jord(l), svar: l.map(x => stor1(x[0])).reverse(), hint: "Begynn nederst i jorda.", losning: `Det dypeste laget er eldst: ${l.map(x => x[2]).reverse().join(", så ")}.` }; },
  mellom: (n, r) => { const l = trekkLag(r), i = r.hel(0, 2); return { type: "valg", sp: `Arkeologen finner en ting til, midt mellom lag ${i + 1} og lag ${i + 2}. Hvor gammel er den, hvis ingen har gravd der før?`, fig: jord(l), svar: `Eldre enn ${l[i][2]}, men yngre enn ${l[i + 1][2]}`, feil: [`Yngre enn ${l[i][2]}, men eldre enn ${l[i + 1][2]}`, ...[0, 1, 2].filter(j => j !== i).map(j => `Eldre enn ${l[j][2]}, men yngre enn ${l[j + 1][2]}`)], hint: "Jo dypere, jo eldre. Hva ligger over tingen, og hva ligger under?", losning: `Tingen ligger under **${l[i][2]}**, så den er eldre. Den ligger over **${l[i + 1][2]}**, så den er yngre.` }; },
  funn: (n, r) => { const f = r.av(FUNN), l = r.trekk(FUNN.filter(x => x !== f && !(/redskaper/.test(x[1]) && /nål|pilsp|krok/.test(f[0])) && !(/bål/.test(x[1]) && /brent/.test(f[0])) && !(/bål/.test(f[1]) && /redskaper/.test(x[1]))), 3); return { type: "valg", sp: `Arkeologen finner dette: **${f[0]}**. Hva forteller det om folk som bodde der?`, svar: f[1], feil: l.map(x => x[1]), hint: "Hva ble tingene brukt til?", losning: `Funnet er ${f[0]}. Da kan vi tenke oss dette: **${f[1].toLowerCase()}**.` }; },
  funnpar: (n, r) => parO("Hva forteller funnene? Finn det som hører sammen.", FUNN, r, 4, "Hva ble tingene brukt til?"),
  tofunn: (n, r) => { const G = r.trekk([["Her bodde det bønder", ["korn som er brent", "bein fra sau og ku", "hull etter stolper til et stort hus", "en stein til å male korn på"]], ["Her bodde det fiskere", ["fiskebein", "kroker av bein", "steiner brukt som søkke", "store hauger med skjell"]], ["Her var det reinsjegere", ["bein av rein", "mange pilspisser", "redskap til å skrape skinn", "steiner fra en teltring høyt på fjellet"]], ["Her var det en smie", ["rester av jern", "en hammer", "mye kull", "en ovn av leire"]], ["Her er noen gravlagt", ["en stor haug av jord", "et sverd lagt ved siden av et skjelett", "perler på rad", "ei kiste av stein"]]], 4), a = G[0], t = r.trekk(a[1], 3); return { type: "valg", sp: `Arkeologen finner tre ting på samme sted: ${og(t)}. Hva er den beste forklaringen?`, svar: a[0], feil: G.slice(1).map(x => x[0]), hint: "Forklaringen må passe med alle tre funnene.", losning: `Alle tre passer med samme forklaring: ${og(t)}. Derfor er svaret «${a[0]}».` }; },
  verk: (n, r) => parO("Hva bruker arkeologen redskapene til?", ARVERK, r, 4, "Hva er mykt, hva kan måle, og hva kan huske for deg?"),
  forna: (n, r) => { const o = parO("Hva brukte folk før, og hva bruker mange nå til det samme?", FORNA, r, 4, "Tenk på hva tingen skal gjøre: lage mat, sy, bygge eller sende beskjed."); o.losning = o.par.map(([a, b]) => `Før: ${a}. Nå: ${b}.`).join("\n"); return o; },
  varer: (n, r) => sort("Hva kan arkeologen finne etter 3000 år i vanlig jord?", ["Blir ofte funnet", "Har oftest råtnet"], ARVARE, r, 6, "Kommer det fra en plante eller et dyr? Da råtner det oftest."),
  rekke: (n, r) => rekkeO("", ARREK, r)
};
ferdighet({
  id: "sf3-arkeolog", fag: "samfunn", trinn: 3, kap: "De første i Norge", navn: "Arkeologen", ikon: "🔎", om: "Bli detektiv, og les sporene i jorda.",
  forklar: () => [
    { t: "En **arkeolog** er en detektiv for fortida. Arkeologen leter etter ting og steder som forteller hvordan folk levde. Slike spor heter **kulturminner**.", f: kort([["🏺", "krukke"], ["🪨", "steinøks"], ["🔥", "bålplass"]]) },
    { t: "Hvert år legger det seg litt ny jord øverst. Derfor ligger det **eldste dypest** og det nyeste øverst.", f: jord([LAG[0][0], LAG[1][1], LAG[2][0], LAG[3][0]], { merk: 3 }) },
    { t: "Arkeologen graver sakte, måler og tar bilder. Hvor tingen lå, er like viktig som selve tingen.", f: kort([["🖌️", "børste"], ["📏", "måle"], ["📷", "ta bilde"]]) },
    { t: "Så må arkeologen tenke: Hva forteller sporene **sammen**?", f: F.flyt(["Bein av rein", "Mange pilspisser", "Steiner i ring etter et telt", "Kanskje bodde det reinsjegere her!"], { farger: ["bla", "bla", "bla", "gronn"] }) },
    { t: "Stein, glass og gull varer lenge. Tre, skinn og mat råtner. Derfor mangler det alltid noe i historien, og arkeologen må ofte si «kanskje»." },
    { t: "Finner du noe gammelt? La det ligge, ta et bilde og si fra til en voksen. Gamle funn tilhører alle, og gravhauger er fredet.", f: kort([["📷", "ta bilde"], "→", ["🗣️", "si fra"], "→", ["🏛️", "museum"]]) }
  ],
  oppgave: (n, r) => ARO[r.av({ 1: ["eldst", "eldst", "eldst", "verk", "spm", "forna"], 2: ["eldst", "lagrekke", "spm", "verk", "sant", "forna", "varer"], 3: ["lagrekke", "funn", "funnpar", "spm", "varer", "sant", "rekke"], 4: ["funn", "tofunn", "mellom", "spm", "sant", "rekke", "varer"], 5: ["tofunn", "tofunn", "mellom", "spm", "spm", "sant"] }[n])](n, r)
});
}
