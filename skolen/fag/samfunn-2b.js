/* Stjernereisen: samfunnsfag, 2. trinn, andre del (bestemme sammen, før og nå, jorda og å undersøke selv). Første del er samfunn-2.js. */
{
/* ---------- Hjelpere (de samme øverst i samfunn-2.js) ---------- */
const del = s => s.split("|").map(x => x.trim()), linjer = s => s.trim().split("\n").map(x => x.trim()).filter(Boolean);
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
// Utsnitt av en liste som er ordnet fra lett til vanskelig, så hver grad får sin del
const vindu = (l, n, b = .55) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(5, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
// Trekker en av flere slags oppgaver: [[vekt, () => oppgave], …]
const velg = (r, l) => { let t = r.tall() * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) < 0) return f(); return l[l.length - 1][1](); };
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
const bi = (e, t) => { const f = String(e)[0] === "<" ? e : em(e); return t ? { f, t } : { f }; };
const rad = l => `<div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap">${l.map(x => `<div style="flex:0 1 auto;min-width:64px;max-width:150px;text-align:center">${x}</div>`).join("")}</div>`;
const fig = e => !e ? undefined : e[0] === "<" ? e : rad(e.split(" ").map(x => em(x, 70)));
// Kort med bilde og ord på rad, med piler mellom: [["🐱", "katt"], "→", ["🏠", "hus"]]
const kort = (l, { d = .1, p = .55, s = 20 } = {}) => {
  let x = 6, ut = ""; const to = l.some(k => typeof k !== "string" && bryt(k[1] || "", 11).length > 1), H = l.some(k => typeof k !== "string" && k[1]) ? to ? 136 : 114 : 84;
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 14, 58, k, { s: 30, f: "graa" }), d + i * p); x += 32; return; }
    const [e, o = ""] = k, ord = bryt(o, 11), w = Math.max(84, Math.max(...ord.map(q => q.length)) * s * .64 + 18);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${H}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (e[0] === "<" ? e.replace(/<svg viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg viewBox="${v}" x="${rd(x + w / 2 - 38)}" y="8" width="76" height="72">`) : `<text x="${rd(x + w / 2)}" y="62" font-size="46" text-anchor="middle">${e}</text>`) + ord.map((q, j) => q ? F.tx(x + w / 2, 102 + j * 23, q, { s }) : "").join(""), d + i * p); x += w + 10;
  });
  return F.svg(x, H + 10, ut, { maks: Math.min(560, x * 1.15) });
};
// Spørsmål, ett på hver linje: spørsmål ; svar ; galt|galt|galt ; løsning ; hint ; bilde. Flere riktige svar skrives svar|svar.
const spm = s => linjer(s).map(l => { const [sp, svar, feil, los, hint, e] = l.split(";").map(x => x.trim()); return { sp, svar: del(svar), feil: del(feil), los, hint, e }; });
const still = (q, n, r, hint) => ({ ...(q.svar.length > 1 ? { type: "flervalg", riktige: q.svar, feil: r.trekk(q.feil, 3) } : { type: "valg", svar: q.svar[0], feil: r.trekk(q.feil, n < 3 ? 2 : 3) }), sp: q.sp + (q.svar.length > 1 ? " Velg alle som passer." : ""), fig: fig(q.e), hint: q.hint || hint, losning: q.los });
// Påstander: «+» stemmer, «-» stemmer ikke. Etter «=» står det som er riktig i stedet.
const paast = s => linjer(s).map(l => { const [t, los] = l.slice(1).split("=").map(x => x.trim()); return { ok: l[0] === "+", t, los }; });
const stemmer = (l, n, r, sp = "Stemmer det, eller stemmer det ikke?") => { const ja = r.trekk(l.filter(x => x.ok), r.hel(1, 2) + (n > 3)), nei = r.trekk(l.filter(x => !x.ok), n < 3 ? 2 : r.hel(2, 3)); return { type: "sorter", sp, kurver: ["👍 Stemmer", "👎 Stemmer ikke"], ting: r.bland([...ja.map(x => [x.t, 0]), ...nei.map(x => [x.t, 1])]), hint: "Les én setning om gangen. Er du helt sikker på den?", losning: `${ja.map(x => "👍 " + x.t).join("\n")}\n${nei.map(x => "👎 " + x.los).join("\n")}` }; };
// Ting som skal i to eller tre kurver. l er én liste per kurv.
const sort = (sp, kurver, l, n, r, hint, los) => { const m = Math.min(3, 2 + (n > 2)), v = l.map((q, i) => r.trekk(q, i || r.sjanse(.5) ? m : m - 1)); return { type: "sorter", sp, kurver, ting: r.bland(v.flatMap((q, i) => q.map(x => [x, i]))), hint, losning: (los ? los + "\n" : "") + v.map((q, i) => `**${kurver[i]}:** ${q.join(" · ")}`).join("\n") }; };
const NAVN = ["Mia", "Ali", "Emma", "Noah", "Sara", "Jonas", "Amina", "Lukas", "Ella", "Omar", "Ingrid", "Mateo", "Leah", "Elias", "Zofia", "Isak"];
// Et enkelt søylediagram: hvem er størst, hvor mange, hvor mange flere. Tallene er alltid ulike.
const lesSoyler = (r, n, navn, sp, alle, farger) => { const m = n < 4 ? 3 : 4, l = r.trekk(navn, m), t = r.trekk(Array.from({ length: n < 3 ? 6 : 9 }, (_, i) => i + 1), m), d = l.map((x, i) => [x, t[i], farger && farger[i]]), f = F.soyler(d, { h: 200 }), s = d.slice().sort((a, b) => b[1] - a[1]), k = r.hel(0, n < 3 ? 1 : 3), alt = d.map(x => `${x[0]}: ${x[1]}`).join(", ") + ".";
  if (k === 0) { const mest = r.sjanse(.6), v = mest ? s[0] : s[m - 1]; return { type: "valg", sp: `${sp} ${mest ? "Hva er det **flest** av?" : "Hva er det **færrest** av?"}`, fig: f, valg: l, svar: v[0], hint: mest ? "Finn den høyeste søyla." : "Finn den laveste søyla.", losning: `${alt} ${mest ? "Flest" : "Færrest"}: **${v[0]}**.` }; }
  if (k === 1) { const v = r.av(d); return { type: "tall", sp: `${sp} Hvor mange er det her: **${v[0].toLowerCase()}**?`, fig: f, svar: v[1], hint: "Finn toppen av søyla. Se bort til tallet på siden.", losning: `Søyla går opp til **${v[1]}**.` }; }
  if (k === 2) { const [a, b] = r.trekk(d, 2).sort((x, y) => y[1] - x[1]); return { type: "tall", sp: `${sp} Hvor mange **flere** er det av ${a[0].toLowerCase()} enn av ${b[0].toLowerCase()}?`, fig: f, svar: a[1] - b[1], hint: "Les av begge søylene. Trekk det minste fra det største.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]}**.` }; }
  const sum = t.reduce((a, b) => a + b, 0); return { type: "tall", sp: `${sp} ${alle}`, fig: f, svar: sum, hint: "Legg sammen tallene fra alle søylene.", losning: `${t.join(" + ")} = **${sum}**.` }; };

/* ---------- Bestemme sammen ---------- */
const STEMTING = linjer(`Hva skal klassen gjøre på fredag?;🏊 Bade|⚽ Fotball|🎨 Male|🎲 Spill
Hvilken frukt skal vi ha på festen?;🍎 Epler|🍌 Bananer|🍇 Druer|🍓 Jordbær
Hvor skal turen gå?;🌲 Skogen|🏖️ Stranda|🏰 Borgen|🐄 Gården
Hva skal klassens plante hete?;🌱 Spire|🌵 Pigg|🌻 Solan|🍀 Kløver
Hvilken bok skal vi lese?;🐉 Dragen|🏴‍☠️ Piraten|🚀 Romferden|🕵️ Mysteriet
Hva skal vi spille i gymtimen?;🏀 Basket|🤾 Håndball|⚽ Fotball|🏓 Bordtennis
Hvilken farge skal døra ha?;🔴 Rød|🔵 Blå|🟢 Grønn|🟡 Gul
Hva skal vi synge på avslutningen?;🎵 Vårsangen|🎶 Regnsangen|🎤 Bjørnesangen|🥁 Trommesangen`).map(l => { const [sp, v] = l.split(";"); return { sp, v: del(v) }; });
// Stemmesedler på bordet. l: [bilde, bilde, …]
const sedler = l => F.svg(Math.min(6, l.length) * 52 + 10, Math.ceil(l.length / 6) * 62 + 8, l.map((e, i) => A.inn(`<rect x="${8 + (i % 6) * 52}" y="${6 + Math.floor(i / 6) * 62}" width="44" height="52" rx="6" fill="#fffdf5" stroke="#1d1a2f" stroke-width="2.5"/><text x="${30 + (i % 6) * 52}" y="${43 + Math.floor(i / 6) * 62}" font-size="29" text-anchor="middle">${e}</text>`, .1 + i * .07)).join(""), { maks: 420 });
const STEMQ = spm(`Hva betyr det å stemme?;Å si hva du velger;Å synge høyt|Å være enig med alle;Når du **stemmer**, velger du det du synes er best. Alle stemmene telles.;Hva gjør vi når mange skal velge sammen?;🗳️
Hvor mange stemmer får hver elev?;Én hver;Så mange de vil|De eldste får to;Alle får **like mange** stemmer. Da er det rettferdig.;Hva er rettferdig?;🙋
Klassen skal velge. Hvem får stemme?;Alle i klassen;Bare de som er best i matte|Bare guttene;I et **demokrati** får alle være med og bestemme.;Hvem gjelder valget for?;👧 👦 🧒
Hva kaller vi det når folk bestemmer sammen, og alle kan stemme?;Demokrati;Karneval|Matematikk;**Demokrati** betyr at folket styrer.;Ordet starter på D.;🗳️
Hva er flertallet?;Mer enn halvparten;Den som er eldst|Alle unntatt én;**Flertallet** er mer enn halvparten. I en klasse på 20 er det minst 11.;Tenk på ordet «flere».;📊
Det du stemte på, vant ikke. Hva er lurt?;Bli med på det som vant;Nekte å være med|Rive stemmesedlene;Noen ganger vinner det **andre** velger. Neste gang kan det bli ditt.;Hva hvis alle gjorde det samme som deg?;😕
Hvorfor er noen valg hemmelige?;Så ingen blir presset til å stemme likt;Så ingen får vite hva som vant|Så læreren kan bestemme;I et **hemmelig valg** ser ingen hva du stemte. Da kan du velge fritt.;Er det lett å være uenig når alle ser på?;🤫 🗳️
Flertallet vil ha nøttekake på festen. Leah er allergisk mot nøtter. Hva er riktig?;Velge en kake Leah også tåler;Flertallet bestemmer alltid alt|Leah kan være hjemme;Et demokrati må også **ta vare på** dem som er få.;Hva skjer med Leah hvis flertallet får det som de vil?;🥜 🎂
Hva er lurt å gjøre før vi stemmer?;La alle si hva de mener;Bestemme hvem som skal vinne|Gå hjem;Når vi **hører på hverandre** først, kan vi velge bedre.;Kan noen ha en god grunn du ikke har tenkt på?;💬
To forslag får like mange stemmer. Hva er rettferdig?;Snakke mer og stemme på nytt;La den høyeste bestemme|Velge det første forslaget;Når det er **uavgjort**, kan man stemme på nytt, eller trekke lodd.;Hvordan kan alle være med igjen?;⚖️
Noah teller stemmene helt alene bak en dør. Hvorfor kan det være dumt?;Ingen kan se om han teller riktig;Han kan bli lei av å telle|Døra kan være tung;Når **flere** teller sammen, stoler alle på svaret.;Hva om han teller feil?;🚪
I Norge stemmer vi for å velge hvem som skal styre landet. Hvor gammel må man være for å stemme da?;18 år;8 år|80 år;Man får stemme ved stortingsvalg det året man fyller **18**. Barn kan påvirke på andre måter.;Det er når man blir voksen etter loven.;<NO>
Hvor møtes de som er valgt til å lage lovene i Norge?;På Stortinget;På kinoen|På slottet;**Stortinget** i Oslo lager lovene. Folket velger hvem som skal sitte der.;Huset har to løver foran seg.;🏛️ 🦁
Hvorfor lager klassen regler sammen?;Da blir det lettere for alle å følge dem;Da slipper læreren å jobbe|Da kan man bryte dem senere;Når vi har **vært med på å lage** en regel, forstår vi den bedre.;Hvilke regler husker du best?;📜
Tre barn bestemmer alltid alt i friminuttet. De andre får aldri velge. Hva mangler?;At alle får være med å bestemme;At de tre er strengere|At friminuttet er lenger;Det er ikke **rettferdig** når bare noen får bestemme.;Er det demokrati?;👑`).map(q => ({ ...q, e: q.e === "<NO>" ? F.flagg("NO", { b: 120 }) : q.e }));
const RETTF = del("Alle får én stemme hver|Alle får si hva de mener|Flere teller stemmene sammen|Alle vet hva de stemmer over|Ingen blir presset|De som er borte, får stemme etterpå"), URETTF = del("Den som er størst, får to stemmer|Noen får ikke stemme|En elev kaster noen av sedlene|De voksne har bestemt svaret på forhånd|Man får godteri for å stemme på noe|Bare de som sitter foran, får stemme");
ferdighet({
  id: "sf2-stemme", fag: "samfunn", trinn: 2, kap: "Vi bestemmer sammen", navn: "Stemme og bestemme", ikon: "🗳️", om: "Tell stemmer, finn flertallet, og se hva som er rettferdig.",
  forklar: () => [
    { t: "Hvordan kan mange bestemme **én** ting? Først sier alle hva de mener. Så kan vi **stemme**. Hver får én stemme.", f: kort([["💬", "snakke"], "→", ["🗳️", "stemme"], "→", ["🔢", "telle"]]) },
    { t: "Her er stemmesedlene. Tell! Tre vil ha 🍎, og fem vil ha 🍌. Det som får **flest** stemmer, vinner.", f: sedler(["🍌", "🍎", "🍌", "🍌", "🍎", "🍌", "🍎", "🍌"]) },
    { t: "**Flertallet** er mer enn halvparten. Er dere ti, må seks være enige for å ha flertall.", f: F.emoji("🙋", 6, { s: 40 }) + F.emoji("🙎", 4, { s: 40 }) },
    { t: "Dette kaller vi **demokrati**. Folket er med og bestemmer: i klassen, i kommunen og i hele Norge.", f: kort([["🏫", "klassen"], ["🏘️", "kommunen"], ["🏛️", "Norge"]]) },
    { t: "Pass på: Flertallet kan ikke bestemme **hva som helst**. Vi må ta vare på dem som er få, også. Ingen skal ha det vondt.", f: F.chat([["Mia", "Flest vil ha nøttekake!"], ["Ali", "Men Leah tåler ikke nøtter."], ["Mia", "Å! Da velger vi en annen."]]) }
  ],
  oppgave(n, r) {
    const tell = () => { const S = r.av(STEMTING), m = n < 2 ? 2 : n < 4 ? 3 : 4, v = r.trekk(S.v, m), t = r.trekk(Array.from({ length: n < 3 ? 5 : 6 }, (_, i) => i + 1), m), e = v.map(x => x.split(" ")[0]), o = v.map(x => x.split(" ").slice(1).join(" ")), f = (n < 3 || r.sjanse(.4)) && t.reduce((a, b) => a + b, 0) < 19 ? sedler(r.bland(e.flatMap((x, i) => Array(t[i]).fill(x)))) : F.soyler(o.map((x, i) => [x, t[i]]), { h: 190 }), alt = v.map((x, i) => `${x}: ${t[i]}`).join(", ") + ".", sum = t.reduce((a, b) => a + b, 0), ma = Math.max(...t), w = t.indexOf(ma), k = r.hel(0, n < 3 ? 1 : n < 4 ? 2 : 4);
      if (k === 0) return { type: "valg", sp: `${S.sp} Hva vant?`, fig: f, valg: v, svar: v[w], hint: "Tell hvor mange stemmer hvert forslag fikk.", losning: `${alt} **${o[w]}** fikk flest.` };
      if (k === 1) return { type: "tall", sp: `${S.sp} Hvor mange stemte?`, fig: f, svar: sum, hint: "Tell alle stemmene sammen.", losning: `${t.join(" + ")} = **${sum}** stemmer.` };
      if (k === 2) { const s = t.slice().sort((a, b) => b - a), j = t.indexOf(s[1]); return { type: "tall", sp: `${S.sp} Hvor mange **flere** stemmer fikk ${o[w]} enn ${o[j]}?`, fig: f, svar: s[0] - s[1], hint: "Tell begge. Trekk det minste fra det største.", losning: `${s[0]} − ${s[1]} = **${s[0] - s[1]}**.` }; }
      if (k === 3) { const fl = ma * 2 > sum; return { type: "valg", sp: `${S.sp} ${o[w]} fikk flest stemmer. Var det også mer enn halvparten av stemmene?`, fig: f, valg: [`Ja, ${ma} av ${sum}`, `Nei, bare ${ma} av ${sum}`, "Det kan vi ikke finne ut"], svar: fl ? `Ja, ${ma} av ${sum}` : `Nei, bare ${ma} av ${sum}`, hint: `Hvor mange stemte på noe annet enn ${o[w].toLowerCase()}? Er det flere eller færre enn ${ma}?`, losning: `${ma} stemte på ${o[w].toLowerCase()}, og ${sum - ma} stemte på noe annet. Da er ${ma} **${fl ? "mer enn halvparten" : ma * 2 === sum ? "akkurat halvparten, ikke mer" : "mindre enn halvparten"}**.` }; }
      const i2 = t.map((x, i) => i).filter(i => i !== w), j = r.av(i2), d = ma - t[j]; return { type: "tall", sp: `${S.sp} Hvor mange flere stemmer trengte ${o[j]} for å bli **uavgjort** med ${o[w]}?`, fig: f, svar: d, hint: "Uavgjort betyr like mange.", losning: `${o[w]} fikk ${ma}, og ${o[j]} fikk ${t[j]}. ${ma} − ${t[j]} = **${d}**.` }; };
    const sit = () => still(r.av(vindu(STEMQ, n, .6)), n, r, "Hva er rettferdig for alle?");
    const rett = () => sort("Klassen skal stemme. Hva er rettferdig, og hva er urettferdig?", ["⚖️ Rettferdig", "🚫 Urettferdig"], [RETTF, URETTF], n, r, "Får alle være med på samme måte?");
    const rek = () => { const l = r.av([["Klassen får vite hva de skal velge.", "Alle sier hva de mener.", "Alle stemmer.", "Stemmene telles.", "Klassen gjør det som vant."], ["Noen foreslår en klassetur.", "Klassen skriver opp forslagene på tavla.", "Hver elev legger en lapp i boksen.", "To elever teller lappene.", "Læreren leser opp hva som vant."], ["Klassen krangler om en lek.", "Læreren samler alle i ring.", "De blir enige om en regel.", "Regelen henges på veggen.", "Alle følger regelen i friminuttet."]]), k = n < 4 ? l.filter((x, i) => i !== (n < 3 ? 3 : 1)) : l; return { type: "rekke", sp: "Slik bestemmer vi sammen. Hva skjer først?", svar: k, hint: "Kan man telle før man har stemt?", losning: k.map((x, i) => `${i + 1}. ${x}`).join("\n") }; };
    return velg(r, n === 1 ? [[5, tell], [3, sit], [1, rett]] : n === 2 ? [[4, tell], [3, sit], [2, rett], [1, rek]] : [[4, tell], [4, sit], [2, rett], [1, rek]]);
  }
});

/* ---------- Si fra, så noe skjer ---------- */
const HVEM = ["👪 Familien", "🏫 Skolen", "🏘️ Kommunen", "🏛️ Stortinget"], SAKER = linjer(`0;Hvem som skal vaske opp i dag
0;Når du skal legge deg
0;Hva dere skal spise på lørdag
0;Hvor mye ukepenger du får
0;Hvilken farge det skal være på rommet ditt
1;Hva man kan leke med i skolegården
1;Regler for friminuttet
1;Hvilke bøker skolebiblioteket skal kjøpe
1;Når klassen skal på tur
1;Hvor vennebenken skal stå i skolegården
2;Om parken skal få nye husker
2;Hvor det skal bygges ny skole
2;Lys langs gangveien
2;Åpningstidene på biblioteket i byen
2;Flere søppelbøtter i parken
3;En lov som gjelder i hele Norge
3;Hvor mange år barn skal gå på skole
3;Hvor mye skatt folk skal betale til staten
3;Grunnloven til Norge`).map(l => { const [k, t] = l.split(";"); return [t, +k]; });
const RAADQ = spm(`Du vil at skolen skal få flere fotballer. Hvem kan ta saken videre?;Elevrådet;Naboen|Postmannen;**Elevrådet** snakker for elevene og møter ledelsen på skolen.;Hvilken gruppe på skolen er det elever i?;⚽
Hvem sitter i elevrådet?;Elever som er valgt av klassen;Bare lærere|De som er sterkest;Klassen **velger** noen som skal snakke for alle.;Se på ordet: elev-råd.;🙋
Hva er jobben til den som er valgt til elevrådet?;Å si det klassen mener;Å bestemme alt selv|Å slippe timene;Den som er **valgt**, snakker for hele klassen, ikke bare for seg selv.;Hvem har valgt henne eller ham?;🗣️
Huska i parken er ødelagt. Hvem kan fikse den?;Kommunen;Kongen|Elevrådet;**Kommunen** passer på parker og lekeplasser.;Hvem eier parken i byen?;🌳
Hvem er sjefen på skolen?;Rektor;Vaktmesteren|Ordføreren;**Rektor** leder skolen. Elevrådet kan snakke med rektor.;Ordet starter på R.;🏫
Hvem leder kommunen?;Ordføreren;Rektor|Kapteinen;**Ordføreren** leder møtene i kommunestyret, som er valgt av folk i kommunen.;Ordet har «ord» i seg.;🏘️
Hva er lurt å ha med når du vil forandre noe?;En god grunn;En høy stemme|En lang liste med klager;Med en **god grunn** er det lettere å få andre med seg.;Hva vil rektor spørre om?;💡
Hvordan kan barn påvirke det som skal skje i kommunen?;Skrive brev|Samle underskrifter|Snakke på et møte;Stemme ved valget|Bestemme alt alene|Lage egne penger;Barn kan ikke stemme ved valg, men de har rett til å **bli hørt**.;Hva kan man gjøre uten å være 18 år?;✉️ 📝
Rektor sa nei til forslaget. Hva er lurt nå?;Spørre hvorfor og prøve en annen måte;Gi opp alt|Gjøre det i smug;Et nei er ikke alltid slutten. **Spør hvorfor**, og lag et nytt forslag.;Hva kan du lære av et nei?;🤔
Elevene ville ha en vannpost, og de fikk det etter ett år. Hva viser det?;At det kan ta tid, men nytter;At det ikke nytter|At elever bestemmer alt;Å **påvirke** tar ofte tid. Det nytter å ikke gi seg.;Fikk de det til slutt?;🚰
Hvorfor er det sterkere når mange skriver under?;Da ser man at saken er viktig for mange;Da blir arket tyngre|Da kan ingen si nei;**Underskrifter** viser hvor mange som er enige.;Hva tenker ordføreren når hun ser 200 navn?;✍️
Hvem må elevrådet høre på før de lager et forslag?;Elevene i alle klassene;Bare vennene sine|Bare de eldste;Elevrådet skal snakke for **alle**, også dem som er stille.;Hvem gjelder forslaget for?;👂
To klasser vil bruke ballbanen samtidig. Hva kan elevrådet foreslå?;En plan der de bytter på dagene;At den sterkeste klassen får den|At banen stenges;Det beste forslaget er et som er **rettferdig** for begge.;Kan begge få bruke den?;🏟️
Kommunen skal lage ny lekeplass og spør barna først. Hvorfor er det lurt?;Barna vet best hvordan de vil leke;Barna skal bygge den selv|Da slipper de voksne å tenke;De som skal **bruke** noe, vet mye om hva som trengs.;Hvem skal bruke plassen?;🏗️
Elevrådet har penger til én ting. Hva er en rettferdig måte å velge på?;Spørre klassene og så stemme;La lederen velge det hun liker|Kjøpe noe til seg selv;Når alle blir **spurt**, blir det mer riktig for flere.;Hvem eier egentlig pengene?;💰`);
const BREV = [["flere husker i parken", "det er alltid lang kø", "vi kan hjelpe til med å velge hvor de skal stå", "🌳"], ["et gangfelt ved skolen", "bilene kjører fort, og vi er redde for å gå over", "det kan stå en voksen der til gangfeltet er klart", "🚸"], ["lys på akebakken", "det blir mørkt tidlig om vinteren", "lyset kan skrus av klokka åtte", "🛷"], ["flere søppelbøtter ved stranda", "det ligger mye plast der", "klassen vår kan være med og rydde om våren", "🗑️"], ["en benk ved bussholdeplassen", "de gamle i gata blir slitne av å stå", "vi kan male benken selv", "🚏"], ["barnebøker på flere språk på biblioteket", "mange av oss snakker to språk", "vi kan lage en liste med gode bøker", "📚"], ["et tak over sykkelstativet", "syklene våre ruster i regnet", "taket kan være av gamle planker", "🚲"], ["en ballvegg på skolen", "ballene havner i veien", "veggen kan stå bak gymsalen", "🧱"]], KLASSER = ["2A", "2B", "2C"];
const VEI = [["Klassen får en idé.", "Klassen stemmer over ideen.", "Den som er valgt, tar ideen med til elevrådet.", "Elevrådet snakker med rektor.", "Rektor gir svar til elevene."], ["Barna ser at lekeplassen er farlig.", "De tar bilder og skriver et brev.", "De sender brevet til kommunen.", "Kommunen leser brevet og diskuterer det.", "Kommunen reparerer lekeplassen."], ["Mia savner bøker om hester på biblioteket.", "Hun spør om andre også vil ha det.", "Tjue barn skriver under på et ark.", "Mia gir arket til bibliotekaren.", "Bibliotekaren kjøper nye bøker."]];
ferdighet({
  id: "sf2-elevraad", fag: "samfunn", trinn: 2, kap: "Vi bestemmer sammen", navn: "Barn kan påvirke", ikon: "📣", om: "Elevråd, brev til kommunen og gode grunner som virker.",
  forklar: () => [
    { t: "Barn har rett til å bli **hørt**. Ser du noe som burde være bedre? Du kan gjøre noe med det!", f: kort([["👀", "se"], "→", ["💡", "idé"], "→", ["📣", "si fra"]]) },
    { t: "På skolen finnes det et **elevråd**. Klassene velger hvem som skal være med. På noen skoler er også de yngste med.", f: F.flyt(["Klassen har en idé", "Elevrådet", "Rektor", "Svar til klassen"]) },
    { t: "Ulike folk bestemmer ulike ting. **Rektor** leder skolen. **Kommunen** passer på parker og lekeplasser. **Stortinget** lager lovene.", f: kort([["🏫", "rektor"], ["🏘️", "kommunen"], ["🏛️", "Stortinget"]]) },
    { t: "Skriv et brev! Fortell **hva** dere vil ha, **hvorfor**, og hvordan det kan gjøres.", f: F.kilde("Vi ønsker oss en vennebenk. Noen er alene i friminuttet. Vi kan være med og male den!", { slag: "brev", tittel: "Hei, rektor!", hvem: "Hilsen 2A" }) },
    { t: "Pass på: Det holder ikke å si «vi vil!». En **god grunn** virker mye bedre. Og blir svaret nei, kan du spørre hvorfor.", f: F.chat([["Ali", "Vi vil ha ny ball!"], ["Rektor", "Hvorfor det?"], ["Ali", "Den gamle er punktert, og 40 barn vil spille."], ["Rektor", "Det var en god grunn!"]]) }
  ],
  oppgave(n, r) {
    const hvem = () => { if (r.sjanse(.5)) { const [t, k] = r.av(SAKER); return { type: "valg", sp: `Hvem bestemmer dette? «${t}»`, valg: n < 3 && k < 3 ? HVEM.slice(0, 3) : HVEM, svar: HVEM[k], hint: "Gjelder det hjemme, på skolen, i byen din eller i hele Norge?", losning: `Det er **${HVEM[k].split(" ")[1].toLowerCase().replace("stortinget", "Stortinget")}** som bestemmer. Men du kan si hva du mener!` }; } const ks = r.trekk(n < 3 ? [0, 1, 2] : [0, 1, 2, 3], n < 4 ? 2 : 3).sort(), t = ks.flatMap((k, i) => r.trekk(SAKER.filter(x => x[1] === k), 2).map(x => [x[0], i])); return { type: "sorter", sp: "Hvem bestemmer hva?", kurver: ks.map(k => HVEM[k]), ting: r.bland(t), hint: "Gjelder det hjemme, på skolen, i byen din eller i hele Norge?", losning: ks.map((k, i) => `**${HVEM[k]}:** ${t.filter(x => x[1] === i).map(x => x[0]).join(" · ")}`).join("\n") }; };
    const sit = () => still(r.av(vindu(RAADQ, n, .6)), n, r, "Hvordan får barn noe til å skje?");
    // Les brevet, og finn hva, hvorfor og hvordan
    const brev = () => { const l = r.trekk(BREV, 4), [hva, hvorfor, hvordan, e] = l[0], kl = r.av(KLASSER), til = hva.includes("skolen") && !hva.includes("ved skolen") || hva.includes("sykkel") ? "rektor" : "kommunen", f = F.kilde(`Vi ønsker oss ${hva}. Vi ønsker det fordi ${hvorfor}. Vi foreslår at ${hvordan}.`, { slag: "brev", tittel: `Til ${til}!`, hvem: `Hilsen ${kl}` }), k = r.hel(0, n < 3 ? 2 : 3);
      if (k === 0) return { type: "valg", sp: "Hva ønsker klassen seg? Les brevet.", fig: f, svar: stor1(hva), feil: r.trekk(l.slice(1), n < 3 ? 2 : 3).map(x => stor1(x[0])), hint: "Se etter «Vi ønsker oss …».", losning: `De skriver: «Vi ønsker oss **${hva}**.»` };
      if (k === 1) return { type: "valg", sp: "**Hvorfor** ønsker klassen det? Les brevet.", fig: f, svar: stor1(hvorfor), feil: r.trekk(l.slice(1), n < 3 ? 2 : 3).map(x => stor1(x[1])), hint: "Se etter ordet «fordi».", losning: `Etter «fordi» står grunnen: **${hvorfor}**.` };
      if (k === 2) return { type: "valg", sp: "Hvem skal få brevet?", fig: f, valg: n < 3 ? ["Rektor", "Kommunen", `Klasse ${kl}`] : ["Rektor", "Kommunen", "Stortinget", `Klasse ${kl}`], svar: stor1(til), hint: "Hvem står øverst i brevet, etter «Til»?", losning: `Øverst står det «Til **${til}**». Nederst står det hvem som skrev det: ${kl}.` };
      return { type: "valg", sp: "Hva **foreslår** klassen i brevet?", fig: f, svar: stor1(hvordan), feil: [stor1(hvorfor), ...r.trekk(l.slice(1), 2).map(x => stor1(x[2]))], hint: "Et forslag sier hvordan det kan gjøres.", hvis: { [stor1(hvorfor)]: "Det er grunnen, ikke forslaget." }, losning: `De foreslår at **${hvordan}**.` }; };
    const grunn = () => { const l = r.trekk(BREV, 3), [hva, hvorfor] = l[0]; return { type: "valg", sp: `Dere vil ha ${hva}. Hva er den **beste grunnen** å skrive?`, fig: fig(l[0][3]), svar: `Fordi ${hvorfor}`, feil: r.trekk(["Fordi vi har lyst, og da må dere si ja", "Fordi vi er best av alle på skolen", "Fordi det bare skal være sånn", "Fordi naboskolen er teit", "Fordi klassen vår er den største av alle"], 2 + (n > 3)), hint: "En god grunn forklarer hvilket problem dere vil løse.", losning: `«Fordi **${hvorfor}**» forklarer problemet. Da forstår den som leser.` }; };
    const vei = () => { const l = r.av(VEI), k = n < 3 ? l.filter((x, i) => i !== 1 && i !== 3) : n < 5 ? l.filter((x, i) => i !== 1) : l; return { type: "rekke", sp: "Hvordan går en idé fra start til mål?", svar: k, hint: "Hvem får ideen først?", losning: k.map((x, i) => `${i + 1}. ${x}`).join("\n") }; };
    return velg(r, n === 1 ? [[3, hvem], [4, brev], [2.5, sit]] : n === 2 ? [[3, hvem], [3, brev], [3, sit], [1, vei], [1.5, grunn]] : n === 3 ? [[2.5, hvem], [3, brev], [3, sit], [1, vei], [2, grunn]] : [[2.5, hvem], [2, brev], [4, sit], [1, vei], [2, grunn]]);
  }
});

/* ---------- Barns rettigheter ---------- */
const RETT = linjer(`skole;📚;Rett til å gå på skole;Alle barn har rett til å lære, og skolen skal være gratis.
lek;🪁;Rett til lek og fritid;Barn har rett til å leke, hvile og ha fri.
helse;🩺;Rett til å få hjelp når du er syk;Barn har rett til lege og sykehus når de trenger det.
trygg;🛡️;Rett til å være trygg;Ingen har lov til å slå, skremme eller skade barn.
hort;📣;Rett til å bli hørt;Barn har rett til å si hva de mener, og voksne skal lytte.
navn;🏷️;Rett til et navn og et land;Alle barn har rett til et navn fra de blir født.
familie;🏠;Rett til omsorg;Barn har rett til noen som tar vare på dem.
mat;🍲;Rett til mat, vann og et sted å bo;Barn har rett til det kroppen trenger for å vokse.
privat;🔒;Rett til privatliv;Barn har rett til å ha noe for seg selv.
likt;🌈;Lik rett for alle;Rettighetene gjelder alle barn, uansett hvem de er.
sprak;💬;Rett til eget språk, egen tro og kultur;Barn har rett til å bruke språket og ha troen til familien sin.`).map(l => { const [id, e, t, los] = l.split(";"); return { id, e, t, los }; }), RT = Object.fromEntries(RETT.map(x => [x.id, x]));
const RSIT = linjer(`skole;Amina blir seks år i år. Nå skal hun lære å lese og regne sammen med de andre barna.
skole;Ali kan nesten ikke norsk ennå. Han får likevel begynne i klassen med en gang.
skole;Zofia sitter i rullestol. Skolen lager en rampe, så hun kommer inn.
lek;Noah har vært flink og jobbet hele dagen. Nå vil han ut og klatre i trær.
lek;Mia har fri etter skolen og bygger en hytte med naboen.
lek;Jonas er på sykehuset. Der finnes det et rom med leker og spill.
helse;Sara har feber og vondt i øret. Pappa tar henne med til legen.
helse;Omar brekker armen. Han får gips på sykehuset.
helse;Ella får briller, så hun kan se tavla.
trygg;Noen slår Isak hver dag. En voksen må stoppe det.
trygg;En voksen skriker og truer. Barna er redde og ringer etter hjelp.
trygg;Lukas blir plaget i friminuttet. Skolen må gjøre noe.
hort;Familien skal flytte. De spør Emma hva hun tenker om det.
hort;Mamma og pappa skal bo hver for seg. En voksen spør Leah hva hun ønsker.
hort;Kommunen skal lage lekeplass og spør barna først.
navn;En baby blir født. Foreldrene velger hva hun skal hete, og det blir skrevet ned.
navn;Elias får sitt eget pass. Der står navnet hans og landet han hører til.
familie;Foreldrene til Mateo er syke lenge. Han får bo hos noen som tar godt vare på ham.
familie;Hver kveld er det noen som passer på at Ingrid har det bra.
mat;Det er krig der Yara bor. Noen kommer med rent vann, mat og telt.
mat;Familien har lite penger. De får hjelp så barna får mat og varme klær.
privat;Noen har lest dagboka til Leah uten å spørre.
privat;Tante la ut et flaut bilde av Elias på nett. Han ville ikke det.
privat;Broren til Ella åpner et brev som er til henne.
likt;To barn vil begge være med i korpset. De får samme sjanse, selv om de er født i ulike land.
likt;Både gutter og jenter får bli med på snekkerkurset.
sprak;Máret får lære samisk på skolen.
sprak;Yusuf får fri fra skolen når familien feirer id.
sprak;Noen ler av språket Leyla snakker med mamma. Læreren sier stopp.`).map(l => { const i = l.indexOf(";"); return { id: l.slice(0, i), t: l.slice(i + 1) }; });
// Rettigheter som ligner så mye at de ikke skal stå som svar på samme spørsmål
const RNAER = { trygg: ["familie", "likt", "helse", "lek", "skole"], familie: ["trygg", "mat", "helse"], mat: ["familie", "helse", "trygg"], helse: ["familie", "mat", "trygg", "likt", "skole"], hort: ["familie", "privat", "likt", "lek"], skole: ["likt", "sprak"], likt: ["skole", "lek", "sprak", "trygg", "hort"], sprak: ["likt", "skole", "lek", "familie", "trygg", "hort"], lek: ["skole", "likt", "helse"], navn: ["likt", "familie", "sprak"], privat: ["hort", "trygg"] };
const RIKT = del("En ny mobil|Is hver dag|En egen hund|Å bestemme leggetida helt selv|Den dyreste sykkelen|Å slippe å rydde|En stor bursdagsfest på kino|Å få alt man peker på"), RRETT = del("Å gå på skole|Å leke|Å få hjelp når du er syk|Å være trygg|Å bli hørt|Å ha et navn|Rent vann og mat|Et sted å bo");
const RETTQ = spm(`Hva er barnekonvensjonen?;Regler om barns rettigheter;En fest for barn|En bok med eventyr;**Barnekonvensjonen** er en avtale mellom nesten alle land i verden. Den sier hva alle barn har rett til.;«Konvensjon» betyr avtale.;📜
Hvem gjelder barnekonvensjonen for?;Alle under 18 år;Bare barn i Norge|Bare barn som går på skole;Den gjelder **alle barn**, fra de blir født til de fyller 18.;Når er man voksen etter loven?;🌍
Hvem laget barnekonvensjonen?;FN, der land samarbeider;Kongen av Norge|En skole i Oslo;**FN** er en stor gruppe av land som jobber sammen. Avtalen ble laget i 1989.;Mange land laget den sammen.;🕊️
Hvem har mest ansvar for at barn får det de har rett til?;De voksne og landet;Barna selv|Andre barn;Det er **voksne**, og de som styrer landet, som skal passe på.;Hvem kan bestemme over skole og lege?;🧑‍⚖️
Noen slår et barn. Hva sier loven i Norge?;Det er aldri lov;Det er lov hjemme|Det er lov hvis barnet har vært dumt;I Norge er det **forbudt å slå barn**, også for foreldre.;Har barn rett til å være trygge?;🛡️
Du ser at en i klassen blir plaget hver dag. Hva kan du gjøre?;Si fra til en voksen;Se en annen vei|Vente til neste år;Alle på skolen har rett til å ha det **trygt**. De voksne må gjøre noe når de får vite det.;Hvem kan stoppe det?;🏫
Et barn har det vondt hjemme og tør ikke si det til noen det kjenner. Hvem kan barnet ringe?;Alarmtelefonen 116 111;Butikken|Værvarslinga;**116 111** er gratis og åpent hele døgnet for barn og unge.;Nummeret har bare to ulike sifre: 1 og 6.;☎️
Hvem på skolen har som jobb å snakke med barn om hvordan de har det?;Helsesykepleieren;Bussjåføren|Vaktmesteren;**Helsesykepleieren** kan du snakke med om kropp, tanker og ting som er vanskelige.;Ordet har «helse» i seg.;🩺
Et barn i et annet land må jobbe hele dagen og får ikke gå på skole. Hvilken rett mangler barnet?;Rett til skole;Rett til navn|Rett til å jobbe mer;Barn har rett til **skole og lek**, og skal ikke gjøre farlig eller tungt arbeid.;Hva får barnet ikke gjort?;🧱
Hvorfor hjelper noen organisasjoner barn i land der det er krig?;Barna har de samme rettighetene som deg;Det er feriejobben deres|Barna der har ingen rettigheter;Rettighetene gjelder **også i krig**. Da trenger barn ekstra hjelp.;Slutter rettighetene å gjelde når det er krig?;⛑️
Er det en rett å få en ny mobil?;Nei, det er et ønske;Ja, for alle over seks|Ja, hver jul;En **rett** er noe alle barn må ha for å ha det bra. Et ønske er noe som er fint å få.;Trenger alle barn i verden det for å ha det bra?;📱
Du har rett til å si hva du mener. Betyr det at du alltid får det som du vil?;Nei, men de voksne skal lytte;Ja, barn bestemmer alt|Nei, og ingen trenger å lytte;Å **bli hørt** betyr at det du sier, teller. De voksne må tenke på hva som er best for deg.;Hva er forskjellen på å lytte og å si ja?;👂
Er det ditt ansvar å fikse det hvis en voksen gjør noe galt mot deg?;Nei, men du kan fortelle det;Ja, helt alene|Ja, uten å si det til noen;Det er **de voksnes ansvar**. Det du kan gjøre, er å fortelle det til en du stoler på.;Hvem har ansvaret?;💛`);
ferdighet({
  id: "sf2-rett", fag: "samfunn", trinn: 2, kap: "Vi bestemmer sammen", navn: "Barns rettigheter", ikon: "🧒", om: "Hva har alle barn rett til, og hvem hjelper når noe er galt?",
  forklar: () => [
    { t: "En **rettighet** er noe du alltid skal ha. Ingen har lov til å ta den fra deg. Alle barn har de samme rettighetene.", f: kort([["📚", "skole"], ["🪁", "lek"], ["🛡️", "trygghet"]]) },
    { t: "Rettighetene står i **barnekonvensjonen**. Det er en avtale mellom nesten alle land i verden. Den gjelder til du er 18 år.", f: F.kart("verden", { maks: 420 }) },
    { t: "Barn har også rett til å bli **hørt**, få **hjelp** når de er syke, ha et **navn** og bruke **språket** sitt.", f: kort([["📣", "hørt"], ["🩺", "hjelp"], ["🏷️", "navn"], ["💬", "språk"]]) },
    { t: "En rett er ikke det samme som et **ønske**. Mat og skole er en rett. En ny mobil er et ønske.", f: kort([["🍲", "rett"], ["📱", "ønske"]]) },
    { t: "Er noe galt? Fortell det til en **trygg voksen**: en lærer, helsesykepleieren eller noen i familien. Du kan også ringe **116 111**.", f: kort([["💬", "fortell"], "→", ["🧑‍🏫", "voksen"], "→", ["💛", "hjelp"]]) },
    { t: "Husk: Det er aldri barnets **feil** når noen bryter rettighetene. Det er de voksnes ansvar å rydde opp.", f: F.brikker(["Ikke din feil"], { s: 30, farger: ["gronn"] }) }
  ],
  oppgave(n, r) {
    const sit = () => { const s = r.av(n < 3 ? RSIT.filter(x => !["likt", "sprak"].includes(x.id)) : RSIT), R = RT[s.id], f = r.trekk(RETT.filter(x => x.id !== s.id && !RNAER[s.id].includes(x.id)), n < 3 ? 2 : 3), v = x => n < 3 ? bi(x.e, x.t.replace("Rett til å få hjelp når du er syk", "Hjelp når du er syk").replace("Rett til mat, vann og et sted å bo", "Mat, vann og bolig").replace("Rett til et navn og et land", "Et navn").replace(/^Rett til (å )?/, "").replace(/^./, c => c.toUpperCase())) : x.t; return { type: "valg", sp: `${s.t} Hvilken rettighet handler dette om?`, svar: v(R), feil: f.map(v), hint: "Hva er det barnet trenger eller får her?", losning: `${R.e} **${R.t}.** ${R.los}` }; };
    const onske = () => sort("Hva har alle barn rett til, og hva er et ønske?", ["🛡️ Rett", "⭐ Ønske"], [RRETT, RIKT], n, r, "Trenger alle barn i verden dette for å ha det bra?");
    const vet = () => still(r.av(vindu(RETTQ, n, .65)), n, r, "Rettighetene gjelder alle barn, hele tiden.");
    // Er retten fulgt eller brutt?
    const brudd = () => { const G = del("Barna får si hva de synes om den nye skolen|Yusuf får hjelp til leksene|Mia får medisin når hun er syk|Alle i klassen får være med på tur|Lukas får fri til å leke etter skolen|En lærer stopper noen som erter|Babyen får navn og fødselsdag skrevet ned"), B = del("Et barn må jobbe i stedet for å gå på skole|En voksen slår et barn|Et barn blir plaget, og ingen gjør noe|Et barn får ikke mat|Noen leser dagboka di|En syk gutt får ikke lege|Jentene får ikke gå på skole"); return sort("Blir rettighetene fulgt eller brutt?", ["✅ Fulgt", "❌ Brutt"], [G, B], n, r, "Har barnet det slik alle barn skal ha det?", "Når en rett blir brutt, skal voksne gjøre noe med det."); };
    const par = () => { const l = r.trekk(RETT.filter(x => !["likt", "sprak", "familie", "navn"].includes(x.id)), n < 3 ? 3 : 4); return { type: "par", sp: "Hvilket bilde passer til rettigheten?", par: l.map(x => [bi(x.e), x.t.replace("Rett til å få hjelp når du er syk", "Hjelp når du er syk").replace("Rett til mat, vann og et sted å bo", "Mat, vann og bolig").replace(/^Rett til (å )?/, "").replace(/^./, c => c.toUpperCase())]), hint: "Hva ser du på bildet?", losning: l.map(x => `${x.e} ${x.t}.`).join("\n") }; };
    return velg(r, n === 1 ? [[4, sit], [2.5, onske], [2, par], [2, vet]] : n === 2 ? [[4, sit], [2, onske], [1, par], [3, vet], [1, brudd]] : n === 3 ? [[4, sit], [1, onske], [3, vet], [2, brudd]] : [[3, sit], [1, onske], [4, vet], [2.5, brudd]]);
  }
});

/* ---------- Da oldemor var liten ---------- */
// Tegninger av gamle ting som ikke finnes som emoji
const GT = (alt, g) => F.svg(92, 84, `<g stroke="#1d1a2f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${g}</g>`, { alt, maks: 120 });
const TING = {
  vaskebrett: GT("Vaskebrett", `<path d="M22 6h48v72h-8V66H30v12h-8z" fill="#c98f55"/><rect x="30" y="18" width="32" height="44" fill="#dfe6ee"/><path d="M30 25h32M30 32h32M30 39h32M30 46h32M30 53h32" fill="none" stroke="#7d8a99"/>`),
  vaskemaskin: GT("Vaskemaskin", `<rect x="16" y="6" width="60" height="72" rx="6" fill="#fff"/><path d="M16 22h60" fill="none"/><circle cx="66" cy="14" r="3.5" fill="#ff5a5f"/><path d="M23 14h18" fill="none"/><circle cx="46" cy="50" r="21" fill="#dfe6ee"/><circle cx="46" cy="50" r="15" fill="#5ab0ff"/><path d="M34 51q6-6 12 0t12 0" fill="none" stroke="#fff"/>`),
  parafinlampe: GT("Parafinlampe", `<path d="M34 78h24l-4-8H38z" fill="#b5762f"/><path d="M28 58q18-10 36 0q0 12-18 12T28 58z" fill="#e0a93f"/><path d="M36 54V34q0-6 4-10V8h12v16q4 4 4 10v20z" fill="#eaf6ff" fill-opacity=".85"/><path d="M46 50q-7-8 0-18q7 10 0 18z" fill="#ffb03a"/>`),
  trehest: GT("Trehest", `<path d="M14 74q32 12 64 0" fill="none" stroke-width="5" stroke="#8a5a2b"/><path d="M26 72V44H18l4-8h38l6-18 12 4 2 10-12 2-6 14v24h-8V52H34v20z" fill="#c98f55"/><path d="M60 34l6-16" fill="none" stroke="#7a3b10" stroke-width="5"/><circle cx="72" cy="25" r="1.6" fill="#1d1a2f"/>`)
};
const IAAR = new Date().getFullYear();
// ting før ; det vi bruker nå ; hva det ble brukt til
const FORNA = linjer(`vaskebrett;🧼;vaskemaskin;🧺;Før gned man klærne rene for hånd. Nå gjør maskinen jobben.
brev;✉️;melding;💬;Før skrev man brev og ventet i flere dager på svar.
telefon med snor;☎️;mobil;📱;Den gamle telefonen sto fast hjemme, og man måtte bli stående ved den.
kart på papir;🗺️;kart på mobilen;📍;Før måtte man brette ut kartet og finne veien selv.
radio;📻;video på skjerm;📺;Før satt familien rundt radioen og hørte på barnetimen.
parafinlampe;🪔;lampe med strøm;💡;Før strømmen kom til gården, måtte man tenne lys.
hest og plog;🐴;traktor;🚜;Hesten gjorde det tunge arbeidet på gården.
mynter og sedler;🪙;bankkort;💳;Før betalte nesten alle med mynter og sedler.
kamera med film;🎞️;kamera i mobilen;🤳;Før måtte filmen fremkalles, og bildene kom på papir etter noen dager.
hjemmelaget trehest;🪵;leke fra butikken;🧸;Mange leker var laget hjemme, av tre, kongler og stoffrester.`).map(l => { const [a, ae, b, be, los] = l.split(";"); return { a, ae: TING[a.replace("hjemmelaget ", "")] || ae, b, be: TING[b] || be, los }; });
const FORL = del("Få hadde TV hjemme|Mange vasket klær for hånd|Mange gikk til skolen, også når det var langt|Barn gikk på skole på lørdager også|Noen hadde do i et lite hus ute|Mange leker var laget hjemme|Man skrev brev for å fortelle nytt|Mange familier hadde ikke bil|Man hørte på barnetimen i radioen|Klær ble lappet og arvet mange ganger"), NAL = del("Nesten alle har mobil|Vi kan ha videosamtale|De fleste har vaskemaskin|Mange kjører elbil|Vi søker etter svar på nettet|Vi kan strømme film|Mange betaler med kort|Vi har fri på lørdager|Klassen har nettbrett eller PC"), ALLTID = del("Barn leker sisten|Folk spiser brød|Man går på ski om vinteren|Foreldre trøster barna sine|Folk forteller historier|Barn synger sanger");
// Korte minner. F = det vi kan lese ut av teksten: [spørsmål, svar, galt|galt|galt]
const MINNE = linjer(`Vi var fem søsken i ett soverom. Jeg delte seng med søsteren min. Om morgenen var det så kaldt at det var is på innsiden av vinduet.;Oldemor;1953;Hvorfor delte hun seng?;Det var lite plass;Hun var redd for mørket|De hadde for mange senger|Søsteren var syk;Hvordan var det om morgenen?;Kaldt;Varmt|Bråkete|Lyst
Vi hadde ikke TV. Naboen fikk den første i gata. Da satt ti barn på gulvet hos dem og så på!;Bestefar;1962;Hvor så barna på TV?;Hos naboen;På skolen|På kino|Hjemme;Hvor mange i gata hadde TV først?;Bare én familie;Alle|Ingen|Ti familier
Jeg gikk tre kilometer til skolen. Om vinteren gikk jeg på ski. I sekken hadde jeg brødskiver og melk på flaske.;Oldefar;1951;Hvordan kom han til skolen om vinteren?;På ski;Med buss|På sykkel|Med bil;Hva hadde han i sekken?;Brød og melk;Pizza og brus|Is og frukt|Ingenting
Mandag var vaskedag. Mor kokte klærne i en stor gryte og gned dem på et brett. Det tok hele dagen.;Oldemor;1949;Hvor lang tid tok klesvasken?;Hele dagen;Ti minutter|En time|En uke;Hva brukte mor?;Gryte og brett;En vaskemaskin|En støvsuger|En robot
Vi lekte ute til det ble mørkt. Vi hoppet paradis, hoppet tau og bygde demning i bekken. Vi kom inn når noen ropte.;Bestemor;1965;Hvor lekte de mest?;Ute;I kjelleren|Foran en skjerm|På kjøpesenteret;Når gikk de inn?;Når noen ropte;Når mobilen ringte|Når filmen var slutt|Klokka tolv
Telefonen sto hos kjøpmannen. Skulle vi ringe, måtte vi gå dit. Alle i butikken kunne høre hva vi sa!;Oldefar;1950;Hvor var telefonen?;I butikken;I lomma|På soverommet|I sekken;Hva var dumt med det?;Alle hørte på;Den var for liten|Den var for ny|Ingen kunne snakke
Jeg fikk buksa etter storebror. Da den ble hullete, sydde mor på en lapp. Etterpå fikk lillebror den.;Bestefar;1958;Hvem hadde buksa først?;Storebror;Lillebror|Bestefar|Mor;Hva gjorde mor med hullet?;Hun sydde på en lapp;Hun kastet buksa|Hun kjøpte ny|Hun klippet hullet større
Vi hadde to kyr, en gris og ti høner. Før skolen måtte jeg gi dem mat. Eggene solgte vi i butikken.;Oldemor;1948;Hva gjorde hun før skolen?;Ga dyrene mat;Så på TV|Sov lenge|Spilte spill;Hva solgte de?;Egg;Melk|Ull|Fisk`).map(l => { const [t, hvem, aar, q1, s1, f1, q2, s2, f2] = l.split(";"); return { t, hvem, aar: +aar, q: [[q1, s1, del(f1)], [q2, s2, del(f2)]] }; });
const FORQ = spm(`Hvordan kan du best finne ut hvordan det var da oldemor var liten?;Spørre henne;Gjette|Se en tegnefilm;Den som **var der**, kan fortelle. Vi kan også se på bilder og gamle ting.;Hvem vet hvordan det var?;👵
Hva er lurt å se på hvis du vil vite hvordan folk kledde seg før?;Gamle bilder;Værmeldingen|Et nytt motebilde;Et **gammelt bilde** viser klær, hus og ting fra den gangen.;Hvor kan du se klærne?;📷
Hvorfor vasket ikke alle klærne i vaskemaskin i 1950?;Mange hadde ikke maskin ennå;Klærne ble aldri møkkete|De syntes maskiner var stygge;Maskinene var nye og dyre. Etter hvert fikk **flere og flere** en.;Hva manglet hjemme hos folk?;🧺
Hvorfor ble klær lappet og arvet før?;Klær kostet mye;Det var gøy med hull|Ingen kunne sy;Folk tok vare på det de hadde. Det er **lurt i dag også**!;Hva hvis man ikke hadde råd til nytt?;🧵
Hvorfor kjørte så få barn bil til skolen i 1950?;Mange familier hadde ikke bil;Bilen var alltid ute av bensin|Barna ville ikke;Først i **1960** kunne hvem som helst få kjøpe en ny bil i Norge.;Hva hadde ikke alle?;🚗
Hva er likt for barn før og nå?;De leker og har venner;De har mobil|De ser på TV hver dag;Mye er nytt, men barn har **alltid** lekt.;Hva har barn gjort til alle tider?;🪀
Hvorfor hjalp barn mye til hjemme før?;Det var mye å gjøre;De fikk høy lønn|Skolen ba dem om det;Uten vaskemaskin og traktor tok arbeidet **lang tid**. Alle måtte hjelpe.;Hvor lang tid tok det å vaske for hånd?;🪣
Når begynte TV-en for alvor i Norge?;I 1960;I 1814|I 2010;NRK åpnet TV-sendingene i **1960**. Før det hørte folk på radio.;Oldemor var barn før det kom.;📺
Hva kan vi lære av hvordan folk levde før?;Å ta vare på ting;Å kaste mer|Å slutte å leke sammen;Før ble ting **reparert** og brukt lenge. Det er bra for miljøet også.;Hva gjorde de når noe gikk i stykker?;🔧
Bestemor sier at skolen var streng. Bestefar sier at den var fin. Hvem har rett?;Begge kan ha rett;Bare den eldste av dem|Ingen av dem;Folk **opplever** ting ulikt. Derfor er det lurt å spørre flere.;Synes alle i klassen din det samme om skolen?;👵 👴`);
ferdighet({
  id: "sf2-for", fag: "samfunn", trinn: 2, kap: "Da oldemor var liten", navn: "Ting og hverdag før og nå", ikon: "📻", om: "Hvordan levde barn før, og hvordan vet vi det?",
  forklar: () => [
    { t: "Tenk deg Norge i **1950**. Oldemor var barn. Det fantes ikke mobil eller nettbrett, og nesten ingen hadde TV.", f: F.tidslinje([[1950, "Oldemor er barn"], [IAAR, "Du er barn"]]) },
    { t: "Mange ting har blitt byttet ut. Vaskebrettet ble til vaskemaskin. Brevet ble til en melding.", f: kort([["☎️", "før"], "→", ["📱", "nå"]]) + kort([["🐴", "før"], "→", ["🚜", "nå"]]) },
    { t: "Hvordan vet vi det? Vi kan **spørre** noen som var der, se på **gamle bilder** og undersøke **ting** på museum.", f: F.kilde("Vi hørte på barnetimen i radioen. Da måtte alle være helt stille!", { slag: "intervju", hvem: "Oldemor", naar: "om 1950" }) },
    { t: "Hvorfor var det slik? Maskiner var nye og dyre. Derfor tok arbeidet lang tid, og barna måtte **hjelpe til**.", f: F.flyt(["Ingen vaskemaskin", "Klesvask tar hele dagen", "Barna hjelper til"]) },
    { t: "Pass på: Ikke **alt** var annerledes. Barn lekte, kranglet, lo og var glad i foreldrene sine. Akkurat som deg!", f: kort([["🪀", "lek"], ["😂", "latter"], ["💛", "familie"]]) }
  ],
  oppgave(n, r) {
    const par = () => { const l = r.trekk(FORNA, n < 3 ? 3 : 4); return { type: "par", sp: "Hva bruker vi **nå** i stedet?", par: l.map(x => [bi(x.ae, stor1(x.a)), bi(x.be, stor1(x.b))]), hint: "Hva gjorde man med den gamle tingen? Hva gjør samme jobb i dag?", losning: l.map(x => `${stor1(x.a)} → **${x.b}**. ${x.los}`).join("\n") }; };
    const ting = () => { const l = r.trekk(FORNA, 4), x = l[0], bak = r.sjanse(.4); return bak ? { type: "valg", sp: `Nå bruker vi dette: **${x.b}**. Hva brukte mange før?`, fig: fig(x.be), svar: bi(x.ae, stor1(x.a)), feil: r.trekk(l.slice(1), n < 3 ? 2 : 3).map(y => bi(y.ae, stor1(y.a))), hint: "Hva gjør samme jobb?", losning: x.los } : { type: "valg", sp: `Før brukte mange dette: **${x.a}**. Hva bruker de fleste nå?`, fig: fig(x.ae), svar: bi(x.be, stor1(x.b)), feil: r.trekk(l.slice(1), n < 3 ? 2 : 3).map(y => bi(y.be, stor1(y.b))), hint: "Hva gjør samme jobb?", losning: x.los }; };
    const fornaa = () => n < 4 ? sort("Var det slik da oldemor var liten, eller er det slik nå?", ["👵 Før", "📱 Nå"], [FORL, NAL], n, r, "Fantes det mobil og nett da oldemor var liten?") : (() => { const a = r.trekk(FORL, 2), b = r.trekk(NAL, 2), c = r.trekk(ALLTID, 2); return { type: "sorter", sp: "Før, nå, eller både før og nå?", kurver: ["👵 Mest før", "📱 Bare nå", "♾️ Både før og nå"], ting: r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1]), ...c.map(x => [x, 2])]), hint: "Noe har barn gjort til alle tider.", losning: `**Mest før:** ${a.join(" · ")}\n**Bare nå:** ${b.join(" · ")}\n**Både før og nå:** ${c.join(" · ")}` }; })();
    const minne = () => { const m = r.av(MINNE), f = F.kilde(m.t, { slag: "intervju", hvem: m.hvem, naar: `om ${m.aar}` }), L = n > 2 && r.sjanse(.35); if (L) { const siden = IAAR - m.aar, ti = Math.round(siden / 10) * 10; return { type: "valg", sp: `Hvor lenge er det siden ${m.hvem.toLowerCase()} opplevde dette?`, fig: f, svar: `Omtrent ${ti} år`, feil: r.trekk([`Omtrent ${ti - 50} år`, "Omtrent 5 år", `Omtrent ${ti + 200} år`, "Omtrent 1000 år"], 3), hint: `Det var i ${m.aar}. Nå er det ${IAAR}.`, losning: { t: `Fra ${m.aar} til ${IAAR} er det ${siden} år. Det er omtrent **${ti} år**.`, f: F.tidslinje([[m.aar, m.hvem], [IAAR, "Nå"]]) } }; } const [q, s, fe] = r.av(m.q); return { type: "valg", sp: `${q} Les det ${m.hvem.toLowerCase()} forteller.`, fig: f, svar: s, feil: r.trekk(fe, n < 3 ? 2 : 3), hint: "Svaret står i teksten. Les den én gang til.", losning: `${m.hvem} forteller om ${m.aar}. Svaret er **${s[0].toLowerCase() + s.slice(1)}**.` }; };
    const hvorfor = () => still(r.av(vindu(FORQ, n, .6)), n, r, "Hva hadde folk den gangen, og hva manglet?");
    // I 1967 spurte noen hva folk hadde hjemme (SSB, historisk statistikk, tabell 13.4: 44, 69 og 74 av 100)
    const hjem = () => { const D = [["Telefon", 44], ["Vaskemaskin", 69], ["Kjøleskap", 74]], k = r.hel(0, 3), f = F.soyler(D, { h: 200, steg: 20 }), L = "Av 100 hjem hadde omtrent 44 telefon, 69 vaskemaskin og 74 kjøleskap."; if (k === 0) return { type: "valg", sp: "Slik var det i 100 norske hjem i **1967**. Hva var det flest som hadde?", fig: f, valg: D.map(x => x[0]), svar: "Kjøleskap", hint: "Finn den høyeste søyla.", losning: `${L} Flest hadde **kjøleskap**.` }; if (k === 1) return { type: "valg", sp: "Slik var det i 100 norske hjem i **1967**. Hva var det færrest som hadde?", fig: f, valg: D.map(x => x[0]), svar: "Telefon", hint: "Finn den laveste søyla.", losning: `${L} Færrest hadde **telefon**.` }; if (k === 2) return { type: "valg", sp: "Slik var det i 100 norske hjem i **1967**. Hvor mange hadde telefon?", fig: f, svar: "Litt under halvparten", feil: ["Alle sammen", "Nesten ingen av dem", "Mye mer enn halvparten"], hint: "50 er halvparten av 100.", losning: `44 er litt under **halvparten** av 100.` }; return { type: "valg", sp: "Slik var det i 100 norske hjem i **1967**. Hva kan vi si sikkert ut fra søylene?", fig: f, svar: "Noen manglet kjøleskap", feil: ["Alle hadde vaskemaskin", "Ingen hadde telefon", "De fleste hadde mobil"], hint: "Nådde noen av søylene helt opp til 100?", losning: `${L} Altså **manglet** omtrent 26 av 100 hjem kjøleskap.` }; };
    return velg(r, n === 1 ? [[2, par], [4, ting], [2, fornaa], [2, minne]] : n === 2 ? [[2, par], [2.5, ting], [2, fornaa], [3, minne], [1.5, hvorfor]] : n === 3 ? [[1, par], [1, ting], [2, fornaa], [4, minne], [2.5, hvorfor], [.6, hjem]] : [[2.5, fornaa], [3, minne], [3.5, hvorfor], [1, hjem], [.5, par]]);
  },
  rask: r => { const l = r.trekk(FORNA.filter(x => x.b.length < 15 && x.a.length < 17), 3), x = l[0]; return { q: `Før: ${x.a}`, svar: stor1(x.b), feil: l.slice(1).map(y => stor1(y.b)) }; }
});

/* ---------- Spor fra gamle dager ---------- */
const ST = (alt, g) => F.svg(130, 100, `<rect width="130" height="100" rx="10" fill="#cfe9f7"/><path d="M0 80q30-8 65-2t65-2v14q0 10-10 10H10q-10 0-10-10z" fill="#8fc46a"/><g stroke="#1d1a2f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${g}</g>`, { alt, maks: 190 });
const strek = (d, f = "#c4452f", b = 2.6) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}"/>`;
// navn, tegning, alder i år (omtrent), hva det ble brukt til, hva det forteller
const SPOR = [
  ["helleristning", ST("Helleristning", `<path d="M8 88Q6 40 34 24t60 2q32 14 28 62z" fill="#a9b0b8"/>` + strek("M26 66q18 10 40 0M30 66v-8M38 68v-9M46 69v-9M54 68v-9M62 66v-8") + strek("M76 52h18M78 52v10M92 52v10M94 52l6-9M98 45l-3-7M100 43l5-5")), 5000, "Å vise dyr og båter med bilder", "Hvilke dyr og båter folk så", "🪨"],
  ["runestein", ST("Runestein", `<path d="M44 88V34q0-18 22-22t22 20v56z" fill="#a9b0b8"/>` + strek("M56 36v14M56 38l6 4-6 4M72 34v14M72 40l7-5M72 45l7-5M56 58v14M56 62l6-4M72 56v14M66 60l12 6")), 1000, "Å skrive et minne med runer", "Navn på folk som levde da", "🪨"],
  ["gravhaug", ST("Gravhaug", `<path d="M12 86Q30 34 66 32t54 54z" fill="#6fae4c"/><path d="M60 32l3-22 8 2 1 20z" fill="#a9b0b8"/>` + strek("M34 70l3-7M52 60l3-7M84 58l3-7M96 74l3-7", "#3f7a2a")), 1200, "Å gravlegge noen viktige", "At noen mektige bodde i nærheten", "⛰️"],
  ["stavkirke", ST("Stavkirke", `<rect x="28" y="70" width="74" height="18" fill="#8a5a2b"/><path d="M20 72L34 58H96L110 72z" fill="#4d2f17"/><rect x="42" y="46" width="46" height="13" fill="#8a5a2b"/><path d="M34 52L65 18L96 52L88 52L65 28L42 52z" fill="#4d2f17"/><path d="M42 52L65 28L88 52z" fill="#a06a35"/><rect x="59" y="14" width="12" height="12" fill="#8a5a2b"/><path d="M55 16L65 2L75 16z" fill="#4d2f17"/><path d="M58 88V74q7-9 14 0v14z" fill="#2b190b"/><circle cx="65" cy="42" r="4" fill="#2b190b"/>` + [34, 44, 80, 90].map(x => `<path d="M${x} 84v-7q3-4 6 0v7z" fill="#4d2f17"/>`).join("") + strek("M34 52q-7 0-8-7t-5-3M96 52q7 0 8-7t5-3M30 65h70", "#4d2f17", 3)), 850, "Å holde gudstjeneste", "At folk var svært flinke med tre", "⛪"],
  ["stabbur", ST("Stabbur", `<path d="M46 88l2-12h6l2 12zM80 88l2-12h6l2 12z" fill="#a9b0b8"/><rect x="44" y="56" width="48" height="20" fill="#b5762f"/><rect x="36" y="36" width="64" height="20" fill="#c98f55"/><path d="M28 38L68 14L108 38z" fill="#6fae4c"/><rect x="62" y="60" width="12" height="16" fill="#5b3414"/>` + strek("M44 63h18M74 63h18M44 70h18M74 70h18M36 43h64M36 50h64", "#7a4a22", 1.6)), 250, "Å lagre mat trygt for mus", "Hvordan folk tok vare på maten", "🧀"],
  ["steingjerde", ST("Steingjerde", [[4, 70, 24], [28, 72, 20], [48, 69, 26], [74, 71, 22], [96, 70, 28], [14, 56, 22], [36, 57, 22], [58, 55, 24], [82, 57, 24], [22, 43, 24], [48, 43, 22], [70, 43, 24]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="15" rx="6" fill="${["#a9b0b8", "#c2c8ce", "#949ca5"][i % 3]}"/>`).join("")), 200, "Å holde dyra på riktig side", "Hvor gården og jordet var", "🐑"],
  ["kvern", ST("Kvern ved en bekk", `<path d="M0 74q30 6 60 2t70 4v14H0z" fill="#5ab0ff" stroke="none"/><rect x="16" y="42" width="46" height="34" fill="#b5762f"/><path d="M8 44L39 22L70 44z" fill="#6fae4c"/><circle cx="88" cy="62" r="23" fill="#c98f55"/><circle cx="88" cy="62" r="15" fill="#cfe9f7"/>` + strek("M88 39v46M65 62h46M72 46l32 32M104 46L72 78", "#7a4a22", 3.6) + `<rect x="33" y="54" width="12" height="22" fill="#5b3414"/>`), 180, "Å male korn til mel", "Hvordan folk brukte kraften i vannet", "🌾"],
  ["fyr", ST("Fyr", `<path d="M0 80h130v20H0z" fill="#5ab0ff" stroke="none"/><path d="M36 90q28-22 60 0z" fill="#949ca5"/><path d="M54 80l5-48h14l5 48z" fill="#fff"/><path d="M57 62h18l1 9H56zM58 45h15l1 9H57z" fill="#e2483d"/><rect x="58" y="20" width="16" height="13" fill="#ffd23f"/><path d="M55 21L66 10l11 11z" fill="#e2483d"/>` + strek("M80 24l24-8M80 28h26M52 24l-24-8M52 28H26", "#ffb03a", 3.4)), 150, "Å vise vei for båter", "Hvor det var farlig å seile", "🚢"],
  ["gamme", ST("Gamme", `<path d="M14 88Q20 38 64 34t54 54z" fill="#5c9440"/><path d="M54 88V60q12-12 24 0v28z" fill="#8a5a2b"/><path d="M58 34l3-9h8l3 9z" fill="#6b4a2b"/>` + strek("M65 22q-6-6 0-10t0-9", "#8b93a0", 3.4) + strek("M28 74l3-8M40 58l3-8M92 58l3-8M100 76l3-8", "#3f7a2a")), 120, "Å bo varmt og tørt i", "Hvordan samer holdt varmen uten strøm", "🔥"],
  ["bunker", ST("Bunker fra krigen", `<path d="M14 88V56l16-14h70l16 14v32z" fill="#a9b0b8"/><rect x="36" y="56" width="58" height="9" fill="#2a2f38"/>` + strek("M22 74h20M58 78h24M96 72h12", "#7d8a99", 2)), 80, "Å holde vakt under krigen", "At det har vært krig i Norge", "🕊️"],
  ["melkerampe", ST("Melkerampe", `<path d="M30 88V62M100 88V62" stroke-width="7" stroke="#7a4a22"/><rect x="20" y="56" width="90" height="9" fill="#c98f55"/>` + [28, 54, 80].map(x => `<path d="M${x + 1} 40h-4v7h4M${x + 21} 40h4v7h-4" fill="none"/><path d="M${x} 56V38q0-4 4-6v-5h14v5q4 2 4 6v18z" fill="#dfe6ee"/><path d="M${x} 50h22" fill="none" stroke="#8b93a0"/><rect x="${x + 2}" y="21" width="18" height="6" rx="2" fill="#a9b0b8"/><path d="M${x + 8} 21v-4h6v4" fill="none"/>`).join("")), 70, "Å sette ut melk til melkebilen", "At mange gårder hadde kyr", "🥛"]
].map(([n, f, aar, bruk, fort, e]) => ({ n, f, aar, bruk, fort, e }));
// Spor som forteller nesten det samme, og derfor ikke skal være gale svar for hverandre
const LIGNER = { runestein: ["gravhaug"], gravhaug: ["runestein", "steingjerde"], stavkirke: ["gravhaug"], stabbur: ["stavkirke", "steingjerde", "kvern", "melkerampe"], steingjerde: ["gravhaug", "stabbur", "kvern", "melkerampe"], kvern: ["stavkirke", "stabbur", "steingjerde"], melkerampe: ["stabbur", "steingjerde"] };
const BEST = { helleristning: ["en", "helleristningen"], runestein: ["en", "runesteinen"], gravhaug: ["en", "gravhaugen"], stavkirke: ["ei", "stavkirka"], stabbur: ["et", "stabburet"], steingjerde: ["et", "steingjerdet"], kvern: ["ei", "kverna"], fyr: ["et", "fyret"], gamme: ["en", "gammen"], bunker: ["en", "bunkeren"], melkerampe: ["ei", "melkerampa"] }, artikkel = x => `${BEST[x][0]} ${x}`, bestemt = x => BEST[x][1];
const SPN = linjer(`Kvernbekken;🌾;Ei kvern som malte korn
Smiebakken;🔨;Ei smie
Kirkevika;⛪;Ei kirke
Naustholmen;🚣;Naust til båter
Seterveien;🐐;En vei til setra
Skolejordet;🏫;Et skolehus
Sagfossen;🪚;Ei sag som laget planker
Brugata;🌉;Ei bru
Fergeodden;⛴️;En fergeplass
Teglverksveien;🧱;En fabrikk for murstein
Stasjonsgata;🚉;En togstasjon
Torvmyra;🌿;Et sted der folk hentet torv
Hestehagen;🐴;Et beite for hester
Gruvelia;⛏️;Ei gruve
Garverigata;👞;Et sted der skinn ble til lær
Fyrneset;🚨;Et fyr`).map(l => { const [n, e, s] = l.split(";"); return { n, e: { Kvernbekken: SPOR.find(x => x.n === "kvern").f, Fyrneset: SPOR.find(x => x.n === "fyr").f }[n] || e, s }; });
const NATUR = del("En fjelltopp|En foss|En fjord|En myr|Ei strand|En ur med stein|En isbre|En innsjø"), KULTUR = del("Et steingjerde|Ei steinbru|En åker|En vei|Ei kirke|En fyrlykt|En gravhaug|Ei gammel brygge|Et stabbur");
const FINT = del("Se på dem|Ta bilder|Følge stien|Spørre en som kan mye om dem|Lese på skiltet|Fortelle andre om dem|Rydde opp etter seg"), IKKEF = del("Klatre på dem|Ta med en stein hjem|Skrive navnet sitt på dem|Tegne på helleristningen med kritt|Grave i gravhaugen|Tenne bål inntil veggen|Flytte på steinene");
const SPORQ = spm(`Hva er et kulturminne?;Et spor etter folk som levde før;En sang på radioen|En ny leke i butikken;Et **kulturminne** er noe mennesker har laget eller brukt før i tida.;Hvem har laget det?;🏚️
Du finner en gammel perle i jorda. Hva gjør du?;Lar den ligge og sier fra;Tar den med hjem|Kaster den i elva;Stedet er **viktig** for dem som forsker. Ta et bilde, og spør en voksen om å melde fra.;Hvem kan finne ut hvor gammel den er?;📿
Hvor kan du finne kulturminner?;Nesten overalt, også der du bor;Bare i Oslo|Bare på museum;Se etter gamle hus, bruer, murer og navn på veier. De finnes **i nærheten** av deg.;Finnes det noe gammelt på veien til skolen?;🔎
Hvorfor tar vi vare på gamle hus?;De forteller hvordan folk levde;De er alltid varme|Nye hus er forbudt;Når et gammelt hus er borte, kan vi ikke få det **tilbake**.;Hva kan vi lære av huset?;🏚️
Hvorfor står stabburet på høye stolper?;Så mus ikke skal komme inn;Så huset skal se morsomt ut|Så kuene kan gå opp;I stabburet lå **maten** for hele vinteren.;Hvem har lyst på ost og mel?;🐭 🧀
Hvorfor bygde bøndene gjerder av stein?;Steinene måtte bort fra jordet;Steinene var fine å se på|De hadde ikke annet å gjøre;Stein i jorda ødela plogen. Bøndene flyttet dem, og så fikk de **gjerde** av dem.;Hvor kom alle steinene fra?;🪨
En vei heter «Møllebakken», men der er det ingen mølle. Hva kan navnet fortelle?;At det har vært en mølle der før;At noen skrev feil|At det snart kommer en mølle;**Navn på steder** er også spor. De blir ofte lenge etter at huset er borte.;Hvorfor fikk veien det navnet?;🪧
Hvordan kan en vik ha blitt laget av naturen og likevel vise spor av folk?;Det kan ligge en gammel brygge der;Vannet er salt|Det vokser tang der;**Naturen** laget vika. Folk bygde brygga. Landskapet har spor av begge.;Hva kan folk ha bygd ved vannet?;⚓
Du finner tre spor nær en bekk: en mur, et stort steinhjul og et navn med «kvern». Hva var nok der?;Et sted der de malte korn;Et svømmebasseng|En togstasjon;Når **flere spor** peker samme vei, kan vi være sikrere.;Hva gjør et stort hjul av stein?;🕵️
Hvor mange stavkirker fra middelalderen står igjen i Norge?;28;3|900;Det er bevart **28**. Før var det flere hundre. Derfor passer vi godt på dem.;Det er mer enn 20 og mindre enn 30.;⛪
Hvem kan vi spørre om gamle ting i nærheten?;Museet|En som har bodd der lenge|Biblioteket;Isbilen|En app for vær|En maskot;**Folk og museer** i nærheten vet ofte mye. Biblioteket har gamle bilder og bøker.;Hvem vet noe om stedet?;🏛️`);
ferdighet({
  id: "sf2-spor", fag: "samfunn", trinn: 2, kap: "Da oldemor var liten", navn: "Spor fra gamle dager", ikon: "🛖", om: "Finn kulturminner, og tenk ut hva de forteller.",
  forklar: () => [
    { t: "Et **kulturminne** er et spor etter mennesker som levde før oss. Det kan være et hus, en stein, ei bru eller et navn.", f: rad(["stavkirke", "helleristning"].map(x => SPOR.find(y => y.n === x).f)) },
    { t: "Hvert spor forteller noe. **Stabburet** står på stolper. Da kom ikke musene til maten! Nå vet vi hvordan folk tok vare på maten.", f: SPOR.find(x => x.n === "stabbur").f },
    { t: "Noe i landskapet har **naturen** laget, som fjell og fosser. Noe har **mennesker** laget, som steingjerder og åkrer.", f: kort([["🏔️", "natur"], ["🌾", "kultur"]]) },
    { t: "Triks: Se på **navnene**! Heter det «Kvernbekken», var det nok ei kvern der. Der malte de korn til mel.", f: SPOR.find(x => x.n === "kvern").f },
    { t: "Pass på: Vi kan **se og ta bilder**, men aldri klatre, skrive eller ta med noe hjem. Et ødelagt kulturminne kommer ikke tilbake.", f: kort([["👀", "se"], ["📷", "bilde"], ["🚫", "ikke ta"]]) }
  ],
  oppgave(n, r) {
    const navn = () => { const l = r.trekk(SPOR, 4), x = l[0], m = n < 3 ? 2 : 3; return r.sjanse(.5) ? { type: "valg", sp: "Hva er dette?", fig: x.f, svar: stor1(x.n), feil: l.slice(1, 1 + m).map(y => stor1(y.n)), hint: `Det ble brukt til dette: ${x.bruk[0].toLowerCase() + x.bruk.slice(1)}.`, losning: `Det er **${artikkel(x.n)}**. ${BEST[x.n][0] === "et" ? "Det" : "Den"} ble brukt til ${x.bruk[0].toLowerCase() + x.bruk.slice(1)}.` } : { type: "valg", sp: `Trykk på bildet av **${bestemt(x.n)}**.`, svar: { f: x.f }, feil: l.slice(1, 1 + m).map(y => ({ f: y.f })), hint: `Det ble brukt til dette: ${x.bruk[0].toLowerCase() + x.bruk.slice(1)}.`, losning: { t: `Dette er **${bestemt(x.n)}**.`, f: x.f } }; };
    const bruk = () => { const x = r.av(SPOR), l = SPOR.filter(y => y !== x && !(LIGNER[x.n] || []).includes(y.n)), fo = n > 2 && r.sjanse(.5); return { type: "valg", sp: fo ? `Hva kan ${bestemt(x.n)} fortelle oss?` : `Hva var dette til? Det er ${artikkel(x.n)}.`, fig: x.f, svar: fo ? x.fort : x.bruk, feil: r.trekk(l, n < 3 ? 2 : 3).map(y => fo ? y.fort : y.bruk), hint: "Se nøye på bildet. Hvor ligger det, og hvordan ser det ut?", losning: `**${fo ? x.fort : x.bruk}.** ${stor1(bestemt(x.n))} ${fo ? `ble brukt til ${x.bruk[0].toLowerCase() + x.bruk.slice(1)}` : `forteller oss ${x.fort[0].toLowerCase() + x.fort.slice(1)}`}.` }; };
    const alder = () => { const l = r.trekk(SPOR, n < 4 ? 3 : 4).sort((a, b) => b.aar - a.aar); if (l.some((x, i) => i && l[i - 1].aar < x.aar * 1.2)) return alder(); const v = x => `${stor1(x.n)}: omtrent ${String(x.aar).replace(/^(\d)(\d{3})$/, "$1 $2")} år`; return { type: "rekke", sp: "Klassen har funnet disse sporene. På skiltene står det hvor gamle de er. Start med det **eldste**.", svar: l.map(v), hint: "Jo flere år, jo eldre.", losning: { t: `${stor1(l.map(x => x.n).join(", så "))}. Det eldste sporet her er omtrent ${String(l[0].aar).replace(/^(\d)(\d{3})$/, "$1 $2")} år.`, f: rad(l.slice(0, 2).map(x => x.f)) } }; };
    const stednavn = () => { const l = r.trekk(SPN, 4), x = l[0]; return r.sjanse(.6) ? { type: "valg", sp: `Et sted heter **${x.n}**. Hva har det nok vært der før?`, fig: fig("🪧"), svar: x.s, feil: r.trekk(l.slice(1), n < 3 ? 2 : 3).map(y => y.s), hint: "Se på den første delen av navnet.", losning: `Navnet er et spor. ${x.n}: **${x.s}**.` } : { type: "par", sp: "Hva har det nok vært på stedene før?", par: l.slice(0, 3 + (n > 3)).map(y => [y.n, bi(y.e, y.s)]), hint: "Se på den første delen av navnet.", losning: l.slice(0, 3 + (n > 3)).map(y => `**${y.n}:** ${y.s}`).join("\n") }; };
    const nk = () => sort("Hva har naturen laget, og hva har mennesker laget?", ["🏔️ Naturen", "🧑‍🌾 Mennesker"], [NATUR, KULTUR], n, r, "Ville det vært der hvis det aldri hadde bodd folk?");
    const pass = () => sort("Dere besøker et gammelt sted. Hva er greit, og hva er ikke greit?", ["👍 Greit", "🚫 Ikke greit"], [FINT, IKKEF], n, r, "Blir stedet likt etterpå?", "Vi skal la gamle ting være, så de som kommer etter oss, også får se dem.");
    const vet = () => still(r.av(vindu(SPORQ, n, .6)), n, r, "Hva har folk laget, og hvorfor?");
    return velg(r, n === 1 ? [[5, navn], [2, nk], [1.5, pass], [1.5, vet]] : n === 2 ? [[3, navn], [3, bruk], [1.5, nk], [1.5, pass], [1.5, vet]] : n === 3 ? [[1, navn], [3, bruk], [2, alder], [2, stednavn], [1.5, vet], [1, pass]] : [[2.5, bruk], [2, alder], [3, stednavn], [3, vet], [1, pass], [n < 5 ? 1 : 0, nk]]);
  }
});

/* ---------- Klimaet ---------- */
// Jorda med et teppe av gass rundt seg. tykt: hvor tykt teppet er
const teppe = tykt => F.svg(300, 180, `<rect width="300" height="180" rx="14" fill="#16244d"/><circle cx="42" cy="42" r="24" fill="#ffd23f" stroke="#1d1a2f" stroke-width="2.5"/>` + A.vis(`<circle cx="190" cy="94" r="${48 + tykt}" fill="#ff8a5b" fill-opacity=".45"/>`, .8) + `<circle cx="190" cy="94" r="46" fill="#5ab0ff" stroke="#1d1a2f" stroke-width="3"/><path d="M160 74q14-20 32-12t10 18-16 14-10 22-16-14zM204 104q16-8 24 4t-14 20-16-6z" fill="#6fae4c" stroke="#1d1a2f" stroke-width="2"/>` + A.tegn(`<path d="M68 52L${132 - tykt} 76" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>`, .2) + (tykt > 14 ? A.vis(`<rect x="12" y="136" width="104" height="32" rx="10" fill="#ff5a5f" stroke="#1d1a2f" stroke-width="2.5"/>` + `<text x="64" y="159" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">varmere</text>`, 1.4) : ""), { maks: 400 });
// Tre måter å gjøre det samme på, fra minst til mest klimagass
const SAMMEN = linjer(`Du skal til skolen, én kilometer unna.;🚶 Gå|🚌 Buss full av folk|🚗 Bensinbil med én passasjer
Familien skal fra Oslo til Trondheim.;🚆 Tog|🚗 Bil med bensin|✈️ Fly
Du skal på trening på andre siden av byen.;🚲 Sykle|🚌 Buss full av folk|🚗 Bensinbil med én passasjer
Klassen skal ha middag på tur.;🥕 Grønnsaksuppe|🍗 Kylling|🥩 Biff av storfe
Mobilen er treg.;🔧 Reparere den|♻️ Kjøpe en brukt|📱 Kjøpe en helt ny
Du trenger en genser.;👕 Bruke den du har|🛍️ Kjøpe brukt|🏷️ Kjøpe ny
Ferien skal bli fin.;⛺ Telttur med tog|🚗 Biltur med bensinbil|✈️ Fly til Thailand
Vi har mat igjen i gryta.;🍲 Spise alt i morgen|🥣 Spise halvparten|🗑️ Kaste alt sammen`).map(l => { const [t, v] = l.split(";"); return { t, v: del(v) }; });
const BRA = del("Å sykle til trening|Å ta toget|Å spise opp maten|Å reparere sykkelen|Å arve klær|Å plante trær|Å lage strøm av sol og vind|Å gå til butikken|Å bruke ting lenge"), MYE = del("Å fly langt|Å kjøre bensinbil hver dag|Å brenne kull|Å hogge ned regnskog|Å kaste mye mat|Å kjøpe nye klær hver uke|Å spise storfekjøtt hver dag|Å bruke olje til å lage strøm");
// Fire ledd som fører til hverandre ; gale svar som er feil for alle leddene
const FOLGE = linjer(`Vi brenner bensin og kull|Det blir mer klimagass i lufta|Jorda blir varmere|Isen smelter;Jorda blir kaldere|Lufta blir renere|Det blir mer is ved polene
Det kommer kraftig regn|Elva blir for full|Vannet renner over kanten|Kjellere blir våte;Elva tørker ut|Jorda blir tørr|Vannet i elva synker
Det regner ikke på lenge|Jorda blir tørr|Maisen vokser ikke|Maten blir dyrere;Elva renner over|Maisen vokser ekstra fort|Maten blir gratis
Isbreer smelter|Det kommer mer vann i havet|Havet stiger|Lave øyer får problemer;Havet synker|Havet blir til is|Lave øyer blir høyere
Flere tar bussen|Det blir færre biler på veien|Det kommer mindre eksos|Lufta blir renere;Det kommer mer eksos|Det blir lengre kø av biler|Lufta blir skitnere
Klassen planter trær|Trærne vokser og får blader|Bladene tar opp klimagass|Det blir litt mindre klimagass i lufta;Det blir mer klimagass i lufta|Trærne lager eksos|Bladene slipper ut røyk`).map(x => { const [l, f] = x.split(";"); return { l: del(l), f: del(f) }; });
const KLIMAQ = spm(`Hva er klima?;Hvordan været pleier å være;Hvordan været er akkurat nå|Et slags kompass;**Vær** er det du ser ut av vinduet i dag. **Klima** er hvordan det pleier å være gjennom mange år.;Er det én dag eller mange år?;🌦️ 📅
Hva skjer med klimaet på jorda nå?;Det blir varmere;Det blir kaldere|Ingenting;Jorda er blitt **varmere** de siste hundre årene. Forskere måler det over hele verden.;Smelter isen eller vokser den?;🌡️
Hva gjør klimagasser?;De holder på varmen;De gir oss mat|De lager lyn og torden;Klimagassene ligger som et **teppe** rundt jorda. Mer gass gir tykkere teppe.;Hva gjør dyna di om natta?;🛌
Hvem har laget mesteparten av den ekstra klimagassen?;Mennesker;Isbjørner|Skyene;Den kommer særlig når vi **brenner** kull, olje og gass.;Hvem kjører bil og bygger fabrikker?;🏭
Hva kommer bensin fra?;Olje;Vann|Sand;Bensin lages av **olje**. Når vi brenner den, kommer det klimagass.;Den pumpes opp fra havbunnen.;⛽
Hvordan kan trær hjelpe klimaet?;De tar opp klimagass;De blåser bort varmen|De skremmer sola;Trær tar **CO₂** fra lufta når de vokser.;Hva bruker trærne lufta til?;🌳
Hvordan merker vi klimaendringer i Norge?;Kraftigere regn og kortere vinter;Mer sol midt på natta|Fjellene blir høyere og høyere;Det regner mer enn før, og mange steder ligger snøen **kortere tid**.;Hva skjer med snøen når det blir varmere?;🌧️ ❄️
Hvor kan vi se spor av kraftig regn i nærheten?;Der stien er vasket bort;I et tørt klasserom|På toppen av en lyktestolpe;Vi kan ta **bilder** av stedet før og etter, og vise dem fram.;Hvor går det mye vann?;📷
Hvorfor er klimaet noe alle land må samarbeide om?;Lufta er den samme for alle;Alle land er omtrent like store|Alle land har samme språk;Gassen fra ett land blir ikke der. Den **sprer seg** i lufta over hele jorda.;Stopper lufta ved grensa?;🌍 🤝
Hvem har mest ansvar for å stoppe klimaendringene?;Voksne som styrer land og bedrifter;Barna som går i andre klasse|De som bor alene på en øy;De som **bestemmer mest**, må gjøre mest. Barn kan hjelpe til, men trenger ikke bære det alene.;Hvem kan bestemme hvor strømmen skal komme fra?;🏛️
Leah er redd når hun tenker på klimaet. Hva kan hjelpe?;Snakke om det og gjøre noe sammen;Holde de vonde tankene for seg selv|Tenke at alt er hennes feil;Mange tusen forskere, land og folk **jobber med det** hver dag. Det er ikke for sent å gjøre noe.;Hvordan blir tunge tanker lettere?;💚
Hva lager strøm nesten uten klimagass?;Vann, vind og sol;Kull|Bensin;I Norge kommer det meste av strømmen fra **vannkraft**.;Hva finnes i naturen og tar ikke slutt?;💧 🌬️ ☀️
Hvorfor er det lurt å bruke ting lenge?;Da må vi lage færre nye;Da blir de finere for hver dag|Da blir de lettere å bære;Hver ny ting må **lages og fraktes**. Det gir klimagass.;Hva skal til for å lage en ny ting?;🧥
Det var kaldt i går. Noen sier: «Da blir ikke jorda varmere!» Hva er galt med det?;Én dag er vær, ikke klima;Det var egentlig varmt|Jorda har ikke noe klima;Klima er **mange år**. Det kan godt være kaldt en dag, selv om det blir varmere til sammen.;Kan én dag fortelle om hundre år?;🥶`);
ferdighet({
  id: "sf2-klima", fag: "samfunn", trinn: 2, kap: "Jorda vi deler", navn: "Klimaet og oss", ikon: "🌡️", om: "Hvorfor blir jorda varmere, og hva kan vi gjøre med det?",
  forklar: () => [
    { t: "**Vær** er det du ser ut av vinduet i dag. **Klima** er hvordan været pleier å være gjennom mange år.", f: kort([["🌧️", "i dag"], ["📅", "mange år"]]) },
    { t: "Rundt jorda ligger det **gasser** som et teppe. De holder på varmen. Det er bra, ellers hadde vi frosset!", f: teppe(10) },
    { t: "Men når vi brenner bensin, kull og olje, blir teppet **tykkere**. Da blir jorda varmere.", f: teppe(30) },
    { t: "Én ting fører til en annen. Se på pilene!", f: F.flyt(["Vi brenner bensin", "Mer klimagass", "Jorda blir varmere", "Isen smelter"]) },
    { t: "Vi kan gjøre mye: sykle, ta toget, reparere ting og spise opp maten. Land lager strøm av **vann, vind og sol**.", f: kort([["🚲", "sykle"], ["🔧", "reparere"], ["🌬️", "vindkraft"]]) },
    { t: "Husk: Du er ikke **alene** om dette. De voksne har det største ansvaret, og mange jobber med det hver dag.", f: kort([["👩‍🔬", "forskere"], ["🏛️", "land"], ["🧒", "deg"]]) }
  ],
  oppgave(n, r) {
    const minst = () => { const s = r.av(SAMMEN), mest = n > 2 && r.sjanse(.35), d = mest ? s.v[2] : s.v[0]; return { type: "valg", sp: `${s.t} Hva gir **${mest ? "mest" : "minst"}** klimagass?`, svar: d, feil: s.v.filter(x => x !== d), hint: "Hva må brennes, lages eller fraktes?", losning: `Fra minst til mest: ${s.v.join(", så ")}.` }; };
    const rekke = () => { const s = r.av(SAMMEN); return { type: "rekke", sp: `${s.t} Start med det som gir **minst** klimagass.`, svar: s.v, hint: "Hva må brennes, lages eller fraktes?", losning: `Fra minst til mest: ${s.v.join(", så ")}.` }; };
    const sorter = () => sort("Hva gir lite klimagass, og hva gir mye?", ["💚 Lite", "🏭 Mye"], [BRA, MYE], n, r, "Tenk på hva som må brennes, lages på nytt eller fraktes langt.");
    const folge = () => { const { l, f } = r.av(FOLGE), k = n < 4 ? l.slice(r.hel(0, 1)).slice(0, 3) : l; if (r.sjanse(.5)) return { type: "rekke", sp: "Hva fører til hva? Sett dem i rekkefølge.", svar: k, hint: "Hva må skje først for at det neste skal skje?", losning: { t: "Den ene fører til den neste.", f: F.flyt(k) } }; const i = r.hel(0, l.length - 2); return { type: "valg", sp: `«${l[i]}.» Hva fører det til?`, svar: l[i + 1], feil: r.trekk(f, n < 3 ? 2 : 3), hint: "Se det for deg. Hva skjer rett etterpå?", losning: { t: "Slik henger det sammen:", f: F.flyt(l) } }; };
    const vet = () => still(r.av(vindu(KLIMAQ, n, .6)), n, r, "Tenk på teppet rundt jorda.");
    const vaer = () => { const V = del("Det regner i dag.|I går var det tolv grader.|I morgen blir det storm.|Nå snør det!|Det er tåke denne morgenen."), K = del("Her er det vanligvis snø i januar.|I ørkenen regner det sjelden.|Vintrene er blitt kortere siden oldemor var liten.|Ved ekvator er det varmt hele året.|På Vestlandet regner det mye hvert år."); return sort("Er det vær eller klima?", ["🌧️ Vær", "📅 Klima"], [V, K], n, r, "Er det akkurat nå, eller gjennom mange år?", "Vær er nå. Klima er mange år."); };
    return velg(r, n === 1 ? [[4, minst], [2.5, sorter], [2.5, vet], [1.5, vaer]] : n === 2 ? [[3, minst], [2, sorter], [3, vet], [1.5, vaer], [2, folge]] : n === 3 ? [[2, minst], [1.5, sorter], [3, vet], [1, vaer], [3, folge], [1, rekke]] : [[1.5, minst], [1.5, sorter], [4, vet], [1, vaer], [3, folge], [2, rekke]]);
  }
});

/* ---------- Hvor kommer tingene fra? ---------- */
// ting ; bilde ; land der mye av det kommer fra ; stegene fra start til oss ; hvorfor akkurat der
const VARER = linjer(`kakao;🍫;CI:7.5:-5.5|GH:7.9:-1;Bonden plukker kakaofrukten|Bønnene tørkes i sola|Et skip frakter bønnene|En fabrikk lager sjokolade|Du kjøper den i butikken;Kakaotreet trenger varme og regn hele året.
kaffe;☕;BR:-15:-47|CO:4.5:-74|VN:13:108;Bonden plukker kaffebærene|Bønnene tørkes|Et skip frakter sekkene|Bønnene brennes og males|Pappa lager kaffe;Kaffebusken fryser i hjel hos oss.
bananer;🍌;EC:-1.5:-79.5|CO:7:-75;Bananene plukkes mens de er grønne|De vaskes og pakkes|Et kjøleskip frakter dem|De blir gule på lager|Du tar en med i sekken;Bananplanter trenger varme hele året.
T-skjorte;👕;BD:24:90|CN:32:114;Bomull plukkes på jordet|Bomullen blir til tråd|Tråden blir til stoff|Noen syr skjorta på en fabrikk|Skjorta henger i butikken;Mange klesfabrikker ligger der.
roser;🌹;KE:-0.7:36.4|ET:8.5:39;Rosene klippes tidlig om morgenen|De kjøles ned|Et fly frakter dem til Europa|Butikken binder buketter|Mormor får blomster;Ved ekvator er det sol nok hele året.
ris;🍚;IN:22:80|TH:15.5:101|PK:30.5:71;Risen plantes i vann|Den høstes når den er gul|Skallet tas av|Et skip frakter sekkene|Vi koker ris til middag;Ris vokser best i varme og mye vann.
appelsiner;🍊;ES:39.3:-0.8|MA:31.5:-7;Appelsinene plukkes av treet|De sorteres etter størrelse|En lastebil kjører dem nordover|Butikken legger dem i en kasse|Du skreller en appelsin;Appelsintrær tåler nesten ikke frost.
vanilje;🍦;MG:-18.5:47;Blomstene bestøves for hånd|De grønne stengene plukkes|De tørkes i flere måneder|De sendes ut i verden|Vaniljen blir med i isen;Vaniljeplanten vokser i varm og fuktig skog.
te;🫖;KE:-0.4:35.3|IN:26.5:93|LK:7.3:80.7;Bladene plukkes|Bladene tørkes|Et skip frakter teen|Teen pakkes i poser|Vi heller på varmt vann;Tebusken liker varme fjellsider med regn.`).map(l => { const [n, e, land, steg, hv] = l.split(";"); return { n, e, land: del(land).map(x => { const [k, a, b] = x.split(":"); return [k, +a, +b]; }), steg: del(steg), hv }; });
const LEDE = { kakao: "Den blir til noe søtt og brunt.", kaffe: "Mange voksne drikker det om morgenen.", bananer: "De er gule og krumme.", "T-skjorte": "Du kan ha den på deg.", roser: "De lukter godt, men de kan stikke.", ris: "Den vokser i vann, og kornene er små og hvite.", appelsiner: "De er runde og fulle av saft.", vanilje: "Den gir god smak til is.", te: "Bladene får varmt vann over seg." };
// Gale svar som er trygt gale: varer det ikke kommer mye av fra landene, og noe fra kalde land
const GALE = { kakao: ["te", "vanilje", "appelsiner"], kaffe: ["vanilje"], bananer: ["te", "vanilje", "appelsiner"], "T-skjorte": ["kakao"], roser: ["kakao", "ris"], ris: ["kakao", "vanilje"], appelsiner: ["kakao", "kaffe", "vanilje"], vanilje: ["te", "appelsiner"], te: ["kakao", "vanilje"] }, KALDT = [["🐟", "Laks"], ["🧀", "Brunost"], ["🍁", "Lønnesirup"]], vnavn = x => x.n === "T-skjorte" ? "klær" : x.n;
const HJEMME = del("Poteter|Melk|Gulrøtter|Laks|Jordbær om sommeren|Egg|Brunost|Epler om høsten"), UTE = del("Bananer|Kaffe|Kakao|Ris|Appelsiner|Ananas|Bomull|Te");
const vkart = (x, o = {}) => F.kart("verden", { maks: 520, farg: Object.fromEntries(x.land.map(l => [l[0], "rod"])), punkt: [["Norge", 60, 9, "bla"], ...x.land.map((l, i) => [x.land.slice(0, i).some(q => Math.abs(kartPunkt("verden", q[1], q[2])[1] - kartPunkt("verden", l[1], l[2])[1]) < 17 && Math.abs(q[2] - l[2]) < 55) ? "" : LAND[l[0]].navn, l[1], l[2], "rod", l[0] === "CI" ? "v" : undefined])], linje: [{ p: [[x.land[0][1], x.land[0][2]], [55, 3]] }], ...o });
const VARQ = spm(`Hvorfor dyrker vi ikke kakao i Norge?;Det er for kaldt;Det er for bratt|Vi liker ikke sjokolade;**Kakaotreet** trenger varme hele året.;Hvordan er vinteren her?;🍫
Hvem har vært med på å lage T-skjorta di?;Mange folk i mange land;Bare den som står i butikken|Bare en stor maskin;Noen dyrket **bomull**, noen lagde stoff, noen sydde, og noen fraktet.;Kan én person gjøre alt?;👕
Det regner ikke på lenge i Ghana. Hva kan skje her?;Sjokoladen kan bli dyrere;Det slutter å regne i Norge|Kuene gir mindre melk;Når det blir **lite kakao**, må fabrikkene betale mer. Da stiger prisen her.;Hva dyrker de i Ghana?;☀️ 🍫
Hvorfor er det bra at noen kjøper norsk fisk?;Folk her får jobb;Da blir havet tomt|Da må vi flytte;Norge selger **laks og torsk** til mange land. Det gir jobb langs kysten.;Hvem jobber med fisk?;🐟
Hva kan vi gjøre for at de som lager klærne, skal ha det bra?;Spørre hvordan klærne er laget;Kaste alle klærne vi har i skapet|Kjøpe det billigste hver uke;Når mange **spør og bryr seg**, må de som selger, passe bedre på.;Hvem vet hvor klærne kommer fra?;🧵
Hva betyr det at en vare er rettferdig handel?;Bonden får bedre betalt;Den er laget i en norsk by|Den er gratis for barn;Varer med merke for **rettferdig handel** skal gi bønder og arbeidere bedre lønn og tryggere arbeid.;Hvem skal det være rettferdig for?;⚖️
Hvordan kommer de fleste varene langveis fra til Norge?;Med skip;Med sykkel|Med drage;Et stort **skip** har plass til tusenvis av kasser.;Hva har plass til mest?;🚢
Et stort skip står fast i en kanal, og hundre andre skip må vente. Hva kan skje?;Butikken kan gå tom;Alle varer blir gratis|Havet blir borte;I 2021 sto et skip fast i **Suezkanalen** i seks dager. Mange land måtte vente på varene sine.;Hva er om bord i skipene?;🚢 ⏳
Du kaster en mobil, og den blir sendt til et annet land. Hvem kan det gå ut over?;De som bor der;Bare deg|Ingen i det hele tatt;Gammel **elektronikk** kan være giftig. Lever den i butikken, så blir den tatt trygt hånd om.;Hvor blir det av søppelet?;📱 🗑️
Hva kan reise fra land til land, uten å være en vare?;Sanger|Språk|Ideer;Fjell|Innsjøer|Årstider;Vi får også **musikk, ord, mat og leker** fra hverandre. «Pizza» er et ord fra Italia.;Hva kan du ha med deg i hodet?;🎶 💡
Hva har Norge som mange andre land kjøper?;Fisk|Olje og gass;Bananer|Kaffe|Kakao;Norge selger mye **olje, gass og fisk**.;Hva finnes i og under havet?;🌊
Barn i et annet land har samlet inn penger til dem som mistet huset i en flom. Hva viser det?;Folk langt borte bryr seg om hverandre;Flommen var deres skyld|De har for mye penger;Vi kan **hjelpe** hverandre selv om vi aldri har møttes.;Kjenner de dem de hjelper?;🤝 🌍
Regnskogen i Brasil blir hogd. Hvorfor angår det oss også?;Trærne er bra for hele jorda;Vi får altfor mye skygge i Norge|Alle trærne flytter hit;**Regnskogen** tar opp klimagass, og lufta deler vi med alle.;Hva gjør trær med lufta?;🌴`);
ferdighet({
  id: "sf2-varer", fag: "samfunn", trinn: 2, kap: "Jorda vi deler", navn: "Tingene som har reist langt", ikon: "🚢", om: "Hvor kommer sjokoladen fra, og hvem har laget T-skjorta?",
  forklar: () => [
    { t: "Se på frokosten din. Bananen og kakaoen har reist **over havet**. De vokser ikke i Norge, for her er det for kaldt.", f: vkart(VARER.find(x => x.n === "bananer")) },
    { t: "Kakao kommer mest fra **Elfenbenskysten** og **Ghana** i Afrika. Der er det varmt og regner mye.", f: vkart(VARER[0]) },
    { t: "Mange mennesker er med på veien, fra **bonden** til **butikken**.", f: F.flyt(["Bonden plukker", "Skipet frakter", "Fabrikken lager", "Du spiser"]) },
    { t: "Vi sender også ting ut! **Norsk laks** blir spist i Polen, Frankrike, Japan og mange andre land.", f: F.kart("verden", { maks: 520, punkt: [["Norge", 62, 7, "rod"], ["Japan", 36, 138, "bla"]], linje: [{ p: [[62, 7], [36, 138]] }] }) },
    { t: "Derfor henger vi **sammen**. Får bonden i Ghana tørke, kan sjokoladen bli dyrere her. Og det vi kjøper, betyr noe for dem.", f: kort([["☀️", "tørke"], "→", ["🌱", "lite kakao"], "→", ["🍫", "dyrere"]]) }
  ],
  oppgave(n, r) {
    const hvor = () => { const x = r.av(VARER), [k, a, b] = r.av(x.land), L = LAND[k].navn, f = r.trekk(VARER.filter(y => y !== x && !y.land.some(z => x.land.some(q => q[0] === z[0]))).map(y => y.land[0]).filter((z, i, l) => l.findIndex(q => q[0] === z[0]) === i), 8); if (n < 3 || r.sjanse(.5)) { const B = kartUtsnitt("verden")[2], pt = [[k, a, b]]; f.forEach(q => { if (pt.length < (n < 3 ? 3 : 4) && pt.every(p => { const u = kartPunkt("verden", p[1], p[2]), v = kartPunkt("verden", q[1], q[2]); return Math.hypot(u[0] - v[0], u[1] - v[1]) > B / 13; })) pt.push(q); }); return { type: "kart", kart: "verden", sp: `${/er$/.test(x.n) || x.n === "T-skjorte" ? "Mange" : "Mye"} **${vnavn(x)}** kommer fra ${L}. Trykk på ${L}.`, punkt: r.bland(pt).map(p => [LAND[p[0]].navn, p[1], p[2]]), svar: L, hint: `${L} ligger i ${LAND[k].del}.`, losning: { t: `${L} ligger i **${LAND[k].del}**. ${x.hv}`, f: vkart(x) } }; } const g = r.av(GALE[x.n]); return { type: "valg", sp: `Hva kommer det mye av fra ${x.land.length > 1 ? "de røde landene på kartet? De" : "det røde landet på kartet? Det"} heter ${og(x.land.map(l => LAND[l[0]].navn))}.`, fig: vkart(x, { punkt: [["Norge", 60, 9, "bla"]] }), svar: bi(x.e, stor1(vnavn(x))), feil: [bi(VARER.find(y => y.n === g).e, stor1(g)), bi(...r.av(KALDT))], hint: LEDE[x.n], losning: { t: `**${stor1(vnavn(x))}** kommer blant annet fra ${og(x.land.map(l => LAND[l[0]].navn))}.`, f: vkart(x) } }; };
    const rekke = () => { const x = r.av(VARER), k = n < 3 ? [x.steg[0], x.steg[2], x.steg[4]] : n < 5 ? x.steg.filter((s, i) => i !== 1) : x.steg; return { type: "rekke", sp: `Hvordan kommer ${x.n === "T-skjorte" ? "T-skjorta" : { kakao: "sjokoladen", kaffe: "kaffen", bananer: "bananene", roser: "rosene", ris: "risen", appelsiner: "appelsinene", vanilje: "vaniljen", te: "teen" }[x.n]} til deg?`, fig: fig(x.e), svar: k, hint: "Hvor starter reisen? Hvem får den til slutt?", losning: { t: "Slik er reisen:", f: F.flyt(k) } }; };
    const hjem = () => sort("Vokser eller lages det i Norge, eller må det komme langveis fra?", ["🏔️ Fra Norge", "🚢 Langveis fra"], [HJEMME, UTE], n, r, "Tåler planten eller dyret norsk vinter?");
    const vet = () => still(r.av(vindu(VARQ, n, .6)), n, r, "Hvem er med på veien, og hva skjer hos dem?");
    const hvorfor = () => { const l = r.trekk(VARER.filter(x => x.n !== "T-skjorte" && x.n !== "roser"), 1), x = l[0]; return { type: "valg", sp: `Hvorfor dyrker vi ikke ${x.n} til hele Norge her hjemme?`, fig: fig(x.e), svar: r.av(["Vinteren er for kald", "Planten trenger varme"]), feil: r.trekk(["Det er ingen som liker det her", "Det er ikke lov å dyrke mat", "Alle bøndene har fri hele året", "Det er for langt til havet", "Vi har ikke jord i Norge"], n < 3 ? 2 : 3), hint: "Hvordan er været der den vokser?", losning: x.hv }; };
    const verdensdel = () => { const x = r.av(VARER.filter(y => new Set(y.land.map(l => LAND[l[0]].del)).size === 1)), d = LAND[x.land[0][0]].del; return { type: "valg", sp: `${stor1(vnavn(x))} fra ${og(x.land.map(l => LAND[l[0]].navn))} skal til Norge. Hvilken verdensdel starter reisen i?`, fig: vkart(x), svar: d, feil: r.trekk(["Afrika", "Asia", "Europa", "Oseania", "Sør-Amerika", "Nord-Amerika"].filter(y => y !== d), n < 3 ? 2 : 3), hint: "Se hvor pila starter.", losning: `${og(x.land.map(l => LAND[l[0]].navn))} ligger i **${d}**.` }; };
    return velg(r, n === 1 ? [[4, hvor], [3, hjem], [1.5, rekke], [2, hvorfor]] : n === 2 ? [[3, hvor], [2, hjem], [2, rekke], [1.5, hvorfor], [2.5, vet], [1, verdensdel]] : n === 3 ? [[3, hvor], [1, hjem], [2, rekke], [3, vet], [1.5, verdensdel]] : [[2.5, hvor], [2.5, rekke], [4, vet], [1.5, verdensdel]]);
  }
});

/* ---------- Miljødetektiven ---------- */
const SOP = [["📄", "Papirlapper"], ["🥤", "Kopper"], ["🥫", "Bokser"], ["🧴", "Plastflasker"], ["🍌", "Bananskall"], ["🧤", "Votter"]], STED2 = ["Parken", "Stranda", "Skolegården", "Busstoppet", "Stien", "Ballbanen"];
// Tellestreker: fem og fem
const streker = m => { const b = Math.max(24, Math.ceil(m / 5) * 46), g = Array.from({ length: m }, (_, i) => { const k = Math.floor(i / 5) * 46, j = i % 5; return j < 4 ? `<path d="M${6 + k + j * 8} 5v22"/>` : `<path d="M${1 + k} 24l34-17"/>`; }).join(""); return `<svg viewBox="0 0 ${b} 32" width="${b}" height="32" role="img" aria-label="${m} streker" style="vertical-align:middle"><g stroke="${FARGE.ink}" stroke-width="3" stroke-linecap="round" fill="none">${g}</g></svg>`; };
const skjema = l => `<div class="ftabb"><table class="ftab"><tr><th>Vi fant</th><th>Antall</th></tr>${l.map(([e, n, m]) => `<tr><td>${e} ${n}</td><td style="text-align:left">${streker(m)}</td></tr>`).join("")}</table></div>`;
const GODT = del("Noen har laget et insekthotell|Klassen har plukket søppel|Det er plantet trær langs veien|Det er laget sykkelvei|Folk leverer flasker og får pant|Bekken er gravd fram igjen|Noen har hengt opp fuglekasser|En blomstereng får stå til høsten"), DAARLIG = del("Plast flyter i bekken|Lufta lukter eksos|Noen har brukket greinene på et tre|Olje renner ut i grøfta|Sneiper ligger på bakken|En bil står på tomgang utenfor skolen|Fuglene får snøre rundt beina|Noen har kjørt moped over blomsterenga");
const MILJOQ = spm(`Hva er miljøet?;Naturen rundt oss;Bare søppel på bakken|Bare dyr i Afrika;**Miljøet** er luft, vann, jord, planter og dyr, også der du bor.;Hva ser du når du går ut?;🌳 💧
Hvor skal plast og papir fra turen?;I søppelbøtta;Under en stein|I bekken;Alt vi tar med ut, tar vi med **hjem igjen**.;Hva hvis alle la det igjen?;🎒 🗑️
Hvorfor er plast i havet farlig for fugler?;De tror det er mat;De liker ikke fargen|De blir våte;Mange sjøfugler får **plast i magen**. Da får de ikke plass til mat.;Hva gjør en sulten fugl når den ser noe lite som flyter?;🐦 🌊
Klassen vil vise at det er mye søppel ved busstoppet. Hva er best bevis?;Et bilde og en telling;Å si at det er ekkelt|En tegning av en drage;Å **dokumentere** er å samle bevis: bilder, tall og notater.;Hva kan andre se og sjekke?;📷 🔢
Hvorfor bør dere telle på samme sted to ganger?;Da ser dere om det er blitt bedre;Da blir dere flinke til å telle|Da blir søppelet borte;Når vi måler **før og etter**, ser vi om noe har forandret seg.;Hva kan dere sammenligne?;🔁
Hva hører med når du dokumenterer?;Hvor|Når|Hva du så;Hva du drømte|Hva du ønsker deg|Hvem som er kulest;Skriv alltid **sted, dato og hva du så**. Da kan andre stole på det.;Hva må andre vite for å finne stedet?;📝
Dere fant mest brusbokser ved ballbanen. Hva er et godt forslag?;Sette opp en pantekasse der;Forby fotball|Flytte ballbanen til skogen;Et godt forslag løser **akkurat det problemet** dere fant.;Hva kan man gjøre med tomme bokser?;🥫
En bil står og går utenfor skolen uten å kjøre. Hva er problemet?;Den lager eksos til ingen nytte;Den tar for liten plass|Den lager for lite lyd;Det kalles **tomgang**. Eksosen er dårlig å puste i og gir klimagass.;Hva kommer ut av eksosrøret?;🚗 💨
Det lå færre insekter på plenen enn i blomsterenga. Hvorfor?;Det er mer mat i enga;Insekter er redde for gress|Plenen er for myk;I en **blomstereng** finner bier og sommerfugler nektar. En klipt plen har lite mat.;Hva spiser en bie?;🐝 🌼
Det kommer en ny vei der det var skog. Hva kan skje med dyrene?;De kan miste hjemmet sitt;De får kortere hale|De begynner å kjøre bil;Mennesker **påvirker** naturen når de bygger. Noen ganger lager de tunneler så dyrene kommer trygt over.;Hvor bodde dyrene før?;🦊 🛣️
Klassen talte biler foran skolen klokka åtte og klokka ti. Hvorfor var det flest klokka åtte?;Mange kjører barn til skolen da;Bilene er mye raskere da|Veien er lengre om morgenen;Tallene viser **når** det er mest trafikk. Så kan man finne en løsning, for eksempel gå sammen.;Hva skjer på skolen klokka åtte?;🚗 🕗
Elva i byen var skitten før. Nå fisker folk laks der. Hva viser det?;At naturen kan bli frisk igjen;At fisk liker søppel|At elva har flyttet seg;Mange elver er blitt **renere** fordi folk sluttet å slippe ut skitt. Det nytter!;Hva har folk sluttet med?;🐟 💚`);
const DOK = linjer(`Hvor mye søppel ligger på stranda?;🔢 Telle og skrive ned;🎤 Synge om det|😴 Vente til i morgen|🎨 Male søpla blå
Hvordan ser det ødelagte treet ut?;📷 Ta et bilde;🔢 Telle til hundre|🌡️ Måle feberen|🎵 Spille en sang
Hvor varmt er vannet i bekken?;🌡️ Måle med termometer;📷 Ta et bilde av himmelen|👃 Lukte på det|🎲 Gjette
Hvor i nærheten er det mest bråk?;🗺️ Sette kryss på et kart;🌡️ Måle med et termometer|🍞 Spise matpakke|🎨 Male et tre
Hvordan var stranda før i tida?;👵 Spørre en som bodde der;🔢 Telle måker i dag|🎲 Gjette|📷 Ta et bilde i dag
Er bekken blitt renere på ett år?;📷📷 Ta to bilder med et år imellom;📷 Ta ett bilde nå, og ikke noe mer|🎲 Gjette|🎵 Lage en sang
Hvor mange biler kjører forbi på ti minutter?;🔢 Sette strek for hver bil;📷 Ta bilde av én bil|👃 Lukte på veien|🗺️ Tegne et stort kart over Afrika
Hvilke dyr bruker stien i skogen?;👣 Se etter spor og ta bilder;🎤 Rope på dem mens dere går|🎲 Gjette|🍞 Legge ut hele matpakka`).map(l => { const [q, s, f] = l.split(";"); return { q, s, f: del(f) }; });
ferdighet({
  id: "sf2-miljo", fag: "samfunn", trinn: 2, kap: "Undersøk og vis fram", navn: "Miljødetektiven", ikon: "🔍", om: "Finn spor av mennesker der du bor, tell dem, og foreslå noe bedre.",
  forklar: () => [
    { t: "En **miljødetektiv** leter etter spor av mennesker i naturen. Noe er bra for naturen, og noe er dårlig.", f: kort([["🔍", "lete"], ["🌳", "bra"], ["🗑️", "dårlig"]]) },
    { t: "Vi samler **bevis**. Tell med streker. Den femte streken går på skrå. Da er det lett å telle: 5, 10, 15.", f: skjema([["🥤", "Kopper", 7], ["🥫", "Bokser", 5], ["📄", "Papirlapper", 11]]) },
    { t: "Ta **bilder**, og skriv ned **hvor** og **når**. Det kalles å dokumentere. Da kan andre se det samme som deg.", f: F.kilde("Ved bekken bak skolen. Mandag klokka ti. Vi fant sju kopper og fem bokser.", { slag: "Fra detektivboka" }) },
    { t: "Mål **før og etter**. Da ser dere om det nyttet!", f: F.soyler([["Før", 9, "rod"], ["Etter", 3, "gronn"]], { h: 170 }) },
    { t: "Pass på: Bruk hansker, og la glass og skarpe ting ligge til en **voksen** tar dem. Og ikke bare let etter det dårlige. Se etter det fine også!", f: kort([["🧤", "hansker"], ["🧑‍🏫", "voksen"], ["🐝", "det fine"]]) }
  ],
  oppgave(n, r) {
    const tell = () => { const m = n < 3 ? 3 : 4, s = r.trekk(SOP, m), t = r.trekk(Array.from({ length: n < 3 ? 8 : 13 }, (_, i) => i + 2), m), l = s.map((x, i) => [...x, t[i]]), f = skjema(l), k = r.hel(0, n < 3 ? 1 : 3), alt = l.map(x => `${x[0]} ${x[2]}`).join(", ") + ".", o = l.slice().sort((a, b) => b[2] - a[2]);
      if (k === 0) { const x = r.av(l); return { type: "tall", sp: `Hvor mange **${x[1].toLowerCase()}** ${x[0]} fant klassen?`, fig: f, svar: x[2], hint: "Hver bunt er fem. Tell bunter først, og så resten.", losning: `${x[2] > 4 ? `${Math.floor(x[2] / 5)} ${x[2] < 10 ? "bunt" : "bunter"} med 5${x[2] % 5 ? `, og ${x[2] % 5} til` : ""}. ` : ""}Det er **${x[2]}**.` }; }
      if (k === 1) return { type: "valg", sp: "Hva fant klassen **flest** av?", fig: f, valg: l.map(x => `${x[0]} ${x[1]}`), svar: `${o[0][0]} ${o[0][1]}`, hint: "Hver bunt er fem streker.", losning: `${alt} Flest: **${o[0][1].toLowerCase()}**.` };
      if (k === 2) return { type: "tall", sp: `Hvor mange **flere** ${o[0][1].toLowerCase()} enn ${o[1][1].toLowerCase()} fant klassen?`, fig: f, svar: o[0][2] - o[1][2], hint: "Tell begge, og trekk fra.", losning: `${o[0][2]} − ${o[1][2]} = **${o[0][2] - o[1][2]}**.` };
      const sum = t.reduce((a, b) => a + b, 0); return { type: "tall", sp: "Hvor mange ting fant klassen til sammen?", fig: f, svar: sum, hint: "Finn hvert tall først. Legg dem så sammen.", losning: `${t.join(" + ")} = **${sum}**.` }; };
    // Før og etter: hjalp det?
    const foretter = () => { const s = r.trekk(STED2, 3), fo = r.trekk([6, 7, 8, 9, 10, 11, 12], 3), d = r.trekk([-3, 1, 4, 5], 3), et = fo.map((x, i) => x - d[i]), f = F.tabell([["Sted", "Før", "Etter"], ...s.map((x, i) => [x, String(fo[i]), String(et[i])])]), be = d.indexOf(Math.max(...d)), ve = d.findIndex(x => x < 0), L = s.map((x, i) => `${x}: fra ${fo[i]} til ${et[i]}`).join(". ") + ".", intro = "Klassen talte søppel før og etter en ryddeuke."; if (ve >= 0 && r.sjanse(.4)) return { type: "valg", sp: `${intro} Hvor ble det **mer** søppel?`, fig: f, valg: s, svar: s[ve], hint: "Se på hver rad. Er tallet til høyre større?", losning: `${L} Mer ble det bare her: **${s[ve]}**.` }; if (r.sjanse(.5)) return { type: "valg", sp: `${intro} Hvor hjalp det **mest**?`, fig: f, valg: s, svar: s[be], hint: "Hvor gikk tallet mest ned?", hvis: Object.fromEntries(s.filter((x, i) => i !== be && et[i] === Math.min(...et)).map(x => [x, "Der er det minst søppel nå. Men hvor gikk tallet mest ned?"])), losning: `${L} Mest ned gikk **${s[be]}**: ${fo[be]} − ${et[be]} = ${d[be]}.` }; const i = r.av([0, 1, 2].filter(q => d[q] > 0)); return { type: "tall", sp: `${intro} Hvor mange færre var det på dette stedet: **${s[i].toLowerCase()}**?`, fig: f, svar: d[i], hint: "Trekk tallet etter fra tallet før.", losning: `${fo[i]} − ${et[i]} = **${d[i]}**.` }; };
    const gb = () => sort("Hva er bra for naturen, og hva er dårlig?", ["💚 Bra", "🚫 Dårlig"], [GODT, DAARLIG], n, r, "Får dyr og planter det bedre eller verre?");
    const vet = () => still(r.av(vindu(MILJOQ, n, .6)), n, r, "Hva gjør en god detektiv?");
    const dok = () => { const x = r.av(DOK); return { type: "valg", sp: `Klassen lurer på: «${x.q}» Hva er lurest å gjøre?`, svar: x.s, feil: r.trekk(x.f, n < 3 ? 2 : 3), hint: "Hva gir et svar dere kan vise fram?", losning: `«${x.q}» Da er det lurest å gjøre dette: **${x.s.replace(/^[^a-zæøå]+(?=[A-ZÆØÅ])/i, "").replace(/^./, c => c.toLowerCase())}**.` }; };
    return velg(r, n === 1 ? [[4, tell], [3, gb], [2, vet], [1.5, dok]] : n === 2 ? [[3, tell], [2, gb], [3, vet], [2, dok]] : n === 3 ? [[2.5, tell], [1.5, gb], [3, vet], [1.5, dok], [2, foretter]] : [[2, tell], [1, gb], [3.5, vet], [1.5, dok], [3.5, foretter]]);
  }
});

/* ---------- Vis fram det du fant ut ---------- */
// Lite søylebilde til å velge mellom
const mini = (l, tall) => { const b = 40; return F.svg(l.length * b + 22, tall ? 134 : 132, `<path d="M12 104H${l.length * b + 16}" stroke="${FARGE.ink}" stroke-width="3"/>` + l.map(([e, v], i) => `<rect x="${16 + i * b}" y="${104 - v * 13}" width="28" height="${v * 13}" fill="${fv(["bla", "oransje", "gronn", "rosa"][i])}" stroke="${FARGE.ink}" stroke-width="2"/><text x="${30 + i * b}" y="126" font-size="20" text-anchor="middle">${e}</text>` + (tall ? F.tx(30 + i * b, 100 - v * 13, v, { s: 14 }) : "")).join(""), { maks: 200, alt: "Søyler: " + l.map(x => `${x[0]} ${x[1]}`).join(", ") }); };
const PTEMA = linjer(`Hva lekte barn med for 70 år siden?;🪀;Mange leker var hjemmelaget|Barn hoppet paradis og tau|Bestefar hadde en trehest;Det regner i Bergen|Hunden min heter Pelle|En sykkel har to hjul
Hvilke fugler bor ved skolen?;🐦;Vi så tolv spurver|Skjæra har rede i bjørka|Meisene hekker i fuglekassa;Bestemor liker kaffe|Fisker har gjeller|Vi har gym på torsdag
Hvordan kommer vi oss til skolen?;🚲;Ti elever går|Fire elever tar buss|Flest går når det er sol;Blått er en fin farge|Katten sover mye|Månen er langt unna
Hvorfor heter det Kirkegata?;⛪;Det sto ei kirke der før|Et gammelt kart viser kirka|Navnet er over hundre år;Kari liker is|Det er mandag i dag|Biler har fire hjul
Hvor kommer bananen fra?;🍌;Mange kommer fra Ecuador|De fraktes med skip|De plukkes når de er grønne;Apekatter er morsomme|Jeg har gul jakke|Epler vokser på trær
Hva spiser folk på fest i ulike land?;🎉;Mange i Mexico spiser tamales|Bidos er samisk festmat|Klassen smakte på åtte retter;Jeg er god i fotball|Klokka er ti|Bussen er rød
Hvem bor i gata vår?;🏘️;Det bor folk fra seks land der|Den eldste er 91 år|Tre familier har hund;Sola er en stjerne|Is er kaldt|Jeg liker mandager
Hvor mye mat kaster vi på skolen?;🍞;Vi veide tre kilo på en uke|Mest var brødskorper|Fredag kastet vi minst;Pizza er rundt|Gulvet er grønt|Læreren har briller`).map(l => { const [t, e, a, b] = l.split(";"); return { t, e, a: del(a), b: del(b) }; });
const FORM = spm(`Du vil vise hvor i byen det finnes lekeplasser. Hva passer best?;Et kart;En sang|Et regnestykke;Et **kart** viser hvor ting er.;Spørsmålet er «hvor».;🗺️
Du vil vise hvor mange som liker eple, pære og banan. Hva passer best?;Søyler;Et kart|Et dikt;Med **søyler** ser alle fort hva det er mest av.;Du har tall å vise.;🍎 🍐 🍌
Du vil vise hvordan bestefar forteller om skolen før. Hva passer best?;Et opptak av stemmen hans;Et kart over Norge|En tabell med tall;Et **opptak** lar andre høre det slik han fortalte det. Husk å spørre ham først.;Hvordan får andre høre ham?;🎙️ 👴
Du vil vise hvordan en gammel gryte ser ut. Hva passer best?;Et bilde;Et søylediagram|En lydfil;Et **bilde** viser hvordan noe ser ut.;Hva kan man se på?;📷
Du vil vise hva som skjedde først, og hva som skjedde sist. Hva passer best?;En tidslinje;Et kart|En matliste;En **tidslinje** viser rekkefølgen.;Det handler om tid.;⏳
Hva gjør en god overskrift?;Sier hva det handler om;Er så lang som mulig|Skjuler svaret;En god **overskrift** er kort og forteller hva temaet er.;Hva leser folk først på en plakat?;📰
Du skal snakke for klassen. Hva hjelper dem som hører på?;Snakke tydelig og se på dem;Hviske ned i arket|Snakke så fort du kan;Ta det **rolig**, se opp, og snakk så de bakerst hører.;Hva liker du når andre snakker?;🗣️
Hvorfor bør du si hvor du fant det ut?;Da kan andre sjekke det;Da blir det lengre|Da slipper du å øve;Det heter å oppgi **kilden**. «Dette fortalte bestemor.» «Dette sto i boka.»;Hvordan vet andre at det er sant?;📚
Et barn spør om noe du ikke vet. Hva er et godt svar?;«Det vet jeg ikke, men jeg kan finne det ut.»;«Det er et dumt spørsmål.»|«Jeg finner bare på noe, så blir du fornøyd.»;Ingen vet alt. En god forsker sier fra når hun **ikke vet**.;Er det greit å ikke vite?;🤷
En på gruppa er redd for å snakke høyt. Hva kan dere gjøre?;La ham holde bildet eller peke;Si at han må|Si at han ikke får være med;Alle kan bidra på **sin måte**.;Hva annet må gjøres når dere viser fram?;👥
Hvorfor er det lurt å øve før dere viser fram?;Da vet alle hva de skal si;Da blir temaet et annet|Da slipper dere å ha med plakaten;Når vi har **øvd**, blir vi tryggere.;Hva er lett når du har gjort det før?;🔁
Hva kan du gjøre etter at du har vist fram noe?;Spørre hva de andre lurer på;Rive plakaten|Gå før noen sier noe;**Spørsmål** fra andre gir nye ting å undersøke.;Hvordan kan du lære enda mer?;🙋
Du vil vise at det er blitt færre sommerfugler. Hva trenger du?;Tall fra to ulike år;Et bilde av én sommerfugl|En sang om sommeren;Ordet **færre** betyr at noe er endret. Da må vi sammenligne før og nå.;Kan ett tall vise en forandring?;🦋
En plakat har tolv temaer, små bokstaver og ingen bilder. Hva er det beste rådet?;Velg ett tema og ta med bilder;Skriv enda mindre bokstaver|Legg til flere temaer;Det er lettere å forstå **litt og tydelig** enn alt på en gang.;Hva ville du orket å lese?;📋`);
const PSETT = [["Vi velger et spørsmål.", "Vi leter etter svar.", "Vi lager en plakat.", "Vi viser den for klassen."], ["Vi lurer på hvordan skolen var før.", "Vi spør bestefar.", "Vi skriver ned det han sier.", "Vi leser det høyt for de andre."], ["Vi teller biler i en uke.", "Vi skriver tallene i en tabell.", "Vi lager søyler av tallene.", "Vi forteller hva søylene viser."], ["Vi finner et gammelt bilde av gata.", "Vi går til samme sted og tar et nytt.", "Vi henger bildene ved siden av hverandre.", "Vi forklarer hva som er forandret."], ["Vi sier hva vi skal snakke om.", "Vi forteller det vi fant ut.", "Vi sier hvor vi fant det ut.", "Vi spør om noen lurer på noe."]];
ferdighet({
  id: "sf2-presentere", fag: "samfunn", trinn: 2, kap: "Undersøk og vis fram", navn: "Vis fram det du fant ut", ikon: "📊", om: "Lag plakat, søyler og overskrift, så andre forstår.",
  forklar: () => [
    { t: "Du har funnet ut noe. Nå skal andre få vite det! Det kalles å **presentere**.", f: kort([["❓", "spør"], "→", ["🔎", "finn ut"], "→", ["📢", "vis fram"]]) },
    { t: "Velg en måte som **passer**. Kart viser hvor. Søyler viser hvor mange. Bilder viser hvordan noe ser ut.", f: kort([["🗺️", "hvor"], ["📊", "antall"], ["📷", "utseende"]]) },
    { t: "Slik blir tall til **søyler**. Tre liker 🍎, fem liker 🍌, og to liker 🍐. Høy søyle betyr mange.", f: mini([["🍎", 3], ["🍌", 5], ["🍐", 2]]) },
    { t: "En god plakat har en **overskrift**, et bilde og det viktigste du fant ut. Skriv også **hvor** du fant det.", f: F.ark("Barn hoppet paradis og tau.\n\nMange leker var laget hjemme.\n\nKilde: oldemor", { tittel: "Lek for 70 år siden" }) },
    { t: "Pass på: Ikke ta med **alt** du vet. Spør deg selv: Handler dette om spørsmålet mitt?", f: kort([["🐦", "fugler"], ["🐤", "passer"], ["🍕", "passer ikke"]]) }
  ],
  oppgave(n, r) {
    // Hvilke søyler viser tallene?
    const soyler = () => { const e = r.trekk(del("🍎|🍌|🍐|🍇|🍓|🐶|🐱|🐰|🐟|⚽|🎨|🎲"), n < 4 ? 3 : 4), t = r.trekk([1, 2, 3, 4, 5, 6, 7], e.length), vis = l => ({ f: mini(e.map((x, i) => [x, l[i]])) }), bytt = l => { const a = l.slice(), [i, j] = r.trekk(l.map((_, i) => i), 2); [a[i], a[j]] = [a[j], a[i]]; return a; }, s = new Set([t.join()]), f = []; for (let v = 0; v < 60 && f.length < 2; v++) { const a = bytt(r.sjanse(.4) ? bytt(t) : t); if (!s.has(a.join())) { s.add(a.join()); f.push(a); } } return { type: "valg", sp: "Klassen har talt hva elevene liker. Hvilke søyler viser tallene?", fig: F.tabell([e, t.map(String)], { topp: false }), svar: vis(t), feil: f.map(vis), hint: "Finn det største tallet i tabellen. Hvilken søyle må være høyest?", losning: { t: `${e.map((x, i) => `${x} ${t[i]}`).join(", ")}. Høyest er ${e[t.indexOf(Math.max(...t))]}, og lavest er ${e[t.indexOf(Math.min(...t))]}.`, f: mini(e.map((x, i) => [x, t[i]])) } }; };
    // Er setningen riktig ut fra søylene?
    const les = () => { const e = r.trekk([["🍎", "eple"], ["🍌", "banan"], ["🍐", "pære"], ["🍇", "druer"], ["🍓", "jordbær"], ["🍊", "appelsin"]], 3), t = r.trekk([1, 2, 3, 4, 5, 6], 3), o = e.map((x, i) => [x[1], t[i]]).sort((a, b) => b[1] - a[1]), sum = t.reduce((a, b) => a + b, 0), sant = r.av([`Flest liker ${o[0][0]}`, `Færrest liker ${o[2][0]}`, `${o[0][1]} elever liker ${o[0][0]}`, `Flere liker ${o[1][0]} enn ${o[2][0]}`]).replace(/^1 elever/, "1 elev"), galt = r.trekk([`Flest liker ${o[1][0]}`, `Færrest liker ${o[0][0]}`, `Ingen liker ${o[2][0]}`, `Like mange liker ${o[0][0]} og ${o[1][0]}`, `Flere liker ${o[2][0]} enn ${o[0][0]}`], n < 3 ? 2 : 3); return { type: "valg", sp: "Hva kan du skrive under søylene?", fig: mini(e.map((x, i) => [x[0], t[i]]), true), svar: sant, feil: galt, hint: "Sjekk hver setning mot søylene.", losning: `${stor1(o.map(x => `${x[0]}: ${x[1]}`).join(", "))}. Derfor stemmer det at **${sant[0].toLowerCase() + sant.slice(1)}**.` }; };
    const passer = () => { const p = r.av(PTEMA); return { ...sort(`Plakaten heter «${p.t}» Hva skal med?`, ["📌 Skal med", "🚫 Passer ikke"], [p.a, p.b], n, r, "Handler setningen om spørsmålet i overskriften?"), fig: fig(p.e) }; };
    const tittel = () => { const l = r.trekk(PTEMA, 4), p = l[0]; return { type: "valg", sp: "Hva er den beste **overskriften** på plakaten?", fig: F.ark(r.bland(p.a).map(x => x + ".").join("\n\n")), svar: p.t, feil: r.trekk(l.slice(1), n < 3 ? 2 : 3).map(x => x.t), hint: "Hva handler alle setningene om?", losning: `Alle setningene svarer på spørsmålet **«${p.t}»**` }; };
    const rekke = () => { const k = r.av(PSETT); return { type: "rekke", sp: "Hva gjør vi først, og hva gjør vi til slutt?", svar: n < 3 ? k.filter((x, i) => i !== 1) : k, hint: "Kan vi vise fram noe før vi har funnet det ut?", losning: (n < 3 ? k.filter((x, i) => i !== 1) : k).map((x, i) => `${i + 1}. ${x}`).join("\n") }; };
    const vet = () => still(r.av(vindu(FORM, n, .6)), n, r, "Tenk på dem som skal se og høre på.");
    return velg(r, n === 1 ? [[4, soyler], [2, les], [2.5, vet], [1.5, tittel]] : n === 2 ? [[3, soyler], [2, les], [2.5, vet], [1.5, passer], [1.5, tittel]] : n === 3 ? [[2, soyler], [2, les], [3, vet], [2, passer], [1.5, tittel], [1.5, rekke]] : [[2, soyler], [2, les], [4, vet], [2, passer], [1, tittel], [1.5, rekke]]);
  }
});
}
