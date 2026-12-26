/* Stjernereisen: mat og helse, 2. trinn, første del (rent og kaldt, kokkens triks, smak og måltider). Resten ligger i mathelse-2b.js. Formatet står i OPPSKRIFT.md, og planen i plan/mathelse-2.js. */
{
/* ---------- Hjelpere (de samme øverst i mathelse-2b.js) ---------- */
const del = s => s.split("|").map(x => x.trim()), linjer = s => s.trim().split("\n").map(x => x.trim()).filter(Boolean);
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => s[0].toLowerCase() + s.slice(1);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
// Utsnitt av en liste som er ordnet fra lett til vanskelig, så hver grad får sin del
const vindu = (l, n, b = .5) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(6, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
// Trekker en av flere slags oppgaver: [[vekt, () => oppgave], …]
const velg = (r, l) => { l = l.filter(x => x && x[0]); let t = r.tall() * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) < 0) return f(); return l[l.length - 1][1](); };
/* Bilder skrives som korte koder: m:gulrot (matvare), r:taco (rett), u:visp (redskap), k:melking (steg fra gård til bord), s:grotsteg/3 (rute i en bildeoppskrift), f:jul (festbord), d:mat (dunk).
   Alt annet er emoji. «kode~tekst» gir bilde med tekst under. Uten tekst får bildet ordet sitt med seg, så det kan leses høyt. */
const navnet = id => { const v = F.matvarer[id]; return (v.art ? v.art + " " : "") + v.navn; };
const KODER = {
  m: [(id, b) => F.mat(id, { b }), navnet], r: [(id, b) => F.rett(id, { b: Math.round(b * 1.25) }), id => F.retter[id].navn], u: [(id, b) => F.redskap(id, { b: Math.round(b * .95) }), id => F.REDSKAP[id].navn],
  k: [(id, b) => F.kjedesteg(id, { b: Math.round(b * 1.2), alt: "Et bilde" }), id => F.KJEDESTEG[id].navn.replace(/-\n/g, "").replace(/\n/g, " ")],
  s: [(x, b) => { const [id, nr] = x.split("/"); return F.bildesteg(id, +nr, { b: Math.round(b * 1.15), alt: "Et bilde" }); }, x => { const [id, nr] = x.split("/"); return F.bildestegtekst(id)[nr - 1][0].replace(/^\d+\. /, ""); }],
  f: [(id, b) => { const i = ["jul", "id", "paske", "diwali", "same", "nouruz"].indexOf(id); return F.bilde("hoytidsmat", { utsnitt: [6 + 128 * (i % 3), i < 3 ? 7 : 153, 122, 119], maks: Math.round(b * 1.1), alt: "Et festbord" }); }, () => "et festbord"],
  d: [(id, b) => F.dunk(id, { b: Math.round(b * .8), alt: "En dunk" }), id => "dunken til " + F.dunk.navn[id]]
};
const erKode = x => /^[mruksdf]:[a-z]+(\/\d)?$/.test(x);
const em = (e, s = 62, b = 120) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: b });
const tegn1 = (x, b = 120) => erKode(x) ? KODER[x[0]][0](x.slice(2), b) : em(x, 60, Math.min(b, 120));
const ordet = x => erKode(x) ? KODER[x[0]][1](x.slice(2)) : x;
const val = (x, b = 120) => { if (typeof x !== "string") return x; const i = x.indexOf("~"); return i > 0 ? { f: tegn1(x.slice(0, i), b), t: x.slice(i + 1) } : erKode(x) ? { f: tegn1(x, b), ord: ordet(x) } : x; };
const ren = x => x.includes("~") ? x.slice(x.indexOf("~") + 1) : ordet(x);
// Navnet slik vi sier det om maten i en oppskrift eller i skapet («linser», ikke «en linse»)
const UTEN = { egg: "egg", kikerter: "kikerter", linser: "linser", reke: "reker", blabaer: "blåbær", drue: "druer", mais: "mais", torsk: "torsk", laks: "laks", lok: "løk", tomat: "tomater", potet: "poteter", gulrot: "gulrøtter", eple: "epler", banan: "bananer", sitron: "sitron", tortilla: "tortillaer", polse: "pølser", fiskekake: "fiskekaker", brokkoli: "brokkoli", salat: "salat", kyllingfilet: "kylling", knekkebrod: "knekkebrød", flatbrod: "flatbrød" };
const uten = x => UTEN[x.slice(2)] || ordet(x);
const rad = l => `<div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap">${l.map(x => `<div style="flex:0 1 auto;min-width:50px;max-width:190px;text-align:center">${x}</div>`).join("")}</div>`;
const fg = (e, b) => { if (!e) return undefined; const l = e.split(" ").filter(Boolean); return l.length < 2 ? tegn1(l[0], b || 160) : rad(l.map(x => tegn1(x, b || (l.length > 3 ? 74 : l.length > 2 ? 94 : 120)))); };
// Bilder med tekst under, på rad: [["m:melk", "melk"], …]
const medTekst = (l, b = 90) => rad(l.map(([x, t]) => `${tegn1(x, b)}<div style="font-weight:700;font-size:.95rem">${t}</div>`));
const NAVN = ["Mia", "Ali", "Emma", "Noah", "Sara", "Jonas", "Amina", "Lukas", "Ella", "Yusuf", "Ingrid", "Mateo", "Leah", "Elias", "Zofia", "Isak", "Ánne", "Samir", "Nora", "Theo"];
// Spørsmål, ett på hver linje: spørsmål ; svar ; galt|galt|galt ; løsning ; hint ; bilder. «galt=melding» gir egen melding til det svaret. @ blir et navn.
const spm = s => linjer(s).map(l => { const [sp, svar, feil, los, hint, e] = l.split(";").map(x => x.trim()), f = del(feil).map(x => x.split("=").map(y => y.trim())); return { sp, svar, feil: f.map(x => x[0]), hvis: Object.fromEntries(f.filter(x => x[1])), los, hint, e }; });
const still = (q, n, r, o = {}) => { const navn = r.av(NAVN), s = x => x && x.replace(/@/g, navn), feil = r.trekk(q.feil, n > 2 ? 3 : 2), gale = feil.map(x => val(s(x))), hvis = Object.fromEntries(feil.map((x, i) => [typeof gale[i] === "string" ? gale[i] : JSON.stringify(gale[i]), s(q.hvis[x])]).filter(x => x[1])); return { type: "valg", sp: s(q.sp), fig: fg(q.e), svar: val(s(q.svar)), feil: gale, hint: s(q.hint), losning: s(q.los), ...(Object.keys(hvis).length ? { hvis } : {}), ...o }; };
// Påstander: «+» stemmer, «-» stemmer ikke. Etter «=» står det som er riktig i stedet.
const paast = s => linjer(s).map(l => { const [t, los] = l.slice(1).split("=").map(x => x.trim()); return { ok: l[0] === "+", t, los }; });
const stemmer = (l, n, r, sp = "Stemmer det, eller stemmer det ikke?") => { const ja = r.trekk(l.filter(x => x.ok), r.hel(1, 2) + (n > 3)), nei = r.trekk(l.filter(x => !x.ok), n < 3 ? 2 : r.hel(2, 3)); return { type: "sorter", sp, kurver: ["👍 Stemmer", "👎 Stemmer ikke"], ting: r.bland([...ja.map(x => [x.t, 0]), ...nei.map(x => [x.t, 1])]), hint: "Ta én setning om gangen. Er du helt sikker på den?", losning: `${ja.map(x => "👍 " + x.t).join("\n")}\n${nei.map(x => "👎 " + x.los).join("\n")}` }; };
// Ting som skal i to til fire kurver. l er én liste per kurv
const sort = (sp, kurver, l, n, r, hint, los, o = {}) => { const m = kurver.length > 3 ? 2 : Math.min(3, 2 + (n > 2)), v = l.map((q, i) => r.trekk(q, i || r.sjanse(.5) ? m : m - 1)); return { type: "sorter", sp, kurver, ting: r.bland(v.flatMap((q, i) => q.map(x => [val(x, 90), i]))), hint, losning: (los ? los + "\n" : "") + v.map((q, i) => `**${kurver[i]}:** ${q.map(ren).join(" · ")}`).join("\n"), ...o }; };
// Riktig rekkefølge: trekker m av stegene, men beholder rekkefølgen
const rekke = (sp, l, m, r, hint, los) => { const nr = r.trekk(l.map((_, i) => i), Math.min(m, l.length)).sort((a, b) => a - b), v = nr.map(i => l[i]); return { type: "rekke", sp, svar: v.map(x => val(x, 110)), hint, losning: (los ? los + "\n" : "") + v.map((x, i) => `**${i + 1}.** ${stor1(ren(x))}`).join("\n") }; };
// Trykk på bildet: DELER = { del: "det du skal trykke på ; forklaring" }
const trykk = (bilde, DELER, r, { sp = "Trykk på", hint, bare, o, fig } = {}) => { const alle = Object.keys(DELER), k = r.av(bare || alle), [hva, los] = DELER[k].split(";").map(x => x.trim()); return { type: "trykk", bilde, svar: k, blant: alle, sp: `${sp} ${hva.includes("**") ? hva : `**${hva}**`}.`, hint, losning: los, ...(fig ? { fig } : {}), o: { nr: false, ...o } }; };
// Egne, korte tekster til rutene i en bildeoppskrift (for utforsk)
const stegtekst = (id, l) => Object.fromEntries(Object.keys(BILDER[id].deler).map((k, i) => [k, [BILDER[id].deler[k][0], l[i]]]));
// En tegning lagt inn i en annen
const inni = (svg, x, y, b, h) => svg.replace(/^<svg /, `<svg x="${x}" y="${y}" width="${b}" height="${h}" `).replace(/ class="fig[^"]*"/, "").replace(/ style="[^"]*"/, "").replace(/ role="img" aria-label="[^"]*"/, "");
/* ---------- Kapittel 1: Rent og kaldt ---------- */
const K1 = "Rent og kaldt";
// Små, blide bakterier. De er tegnet mye større enn de er
const BFARGE = ["#7fbf5a", "#b48ad6", "#f0a24e", "#5fb6d9", "#ee8fa6"];
const bakt = (x, y, v, i, s = 1) => { const f = BFARGE[i % 5], rund = i % 3 === 1; return `<g transform="translate(${rd(x)} ${rd(y)}) rotate(${v}) scale(${s})">${rund ? `<circle r="12" fill="${f}" stroke="#4a3d5c" stroke-width="2"/>` : `<path d="M-14 -13l-4 -6M0 -9v-8M14 -13l4 -6M-14 13l-4 6M0 9v8M14 13l4 6" stroke="#4a3d5c" stroke-width="1.6" stroke-linecap="round"/><rect x="-20" y="-10" width="40" height="20" rx="10" fill="${f}" stroke="#4a3d5c" stroke-width="2"/>`}<g transform="rotate(${-v})"><circle cx="-4" cy="-2" r="1.9" fill="#2b2140"/><circle cx="4" cy="-2" r="1.9" fill="#2b2140"/><path d="M-4 3q4 4 8 0" fill="none" stroke="#2b2140" stroke-width="1.6" stroke-linecap="round"/></g></g>`; };
const lupe = (ting, plass = [[232, 66, 20], [270, 92, -30], [226, 108, 70], [262, 46, 100], [256, 122, 10], [208, 82, 0], [288, 66, 40]]) => F.svg(350, 190, `${inni(ting, 0, 30, 170, 142)}<line x1="292" y1="134" x2="334" y2="178" stroke="#6b4a2f" stroke-width="15" stroke-linecap="round"/><path d="M118 92L186 60M118 98L190 120" stroke="#8a7fa3" stroke-width="2" stroke-dasharray="5 5"/><circle cx="248" cy="84" r="68" fill="#eef7fb" stroke="#4a4560" stroke-width="7"/>${plass.map(([x, y, v], i) => A.inn(bakt(x, y, v, i, .92), .3 + i * .25)).join("")}`, { maks: 390, alt: "En lupe som viser bakterier. De er tegnet mye større enn de er" });
const flokk = (k, maks = 260) => { const kol = Math.min(k, k > 12 ? 6 : k > 6 ? 5 : 4), rader = Math.ceil(k / kol); return F.svg(kol * 52 + 12, rader * 42 + 12, Array.from({ length: k }, (_, i) => A.inn(bakt(32 + (i % kol) * 52, 27 + Math.floor(i / kol) * 42, 0, 0, .95), i * .06)).join(""), { maks: Math.min(maks, kol * 60), alt: `${k} bakterier` }); };
const VASKNAA = del("🍳 Du skal lage mat|🍽️ Du skal spise|🚽 Du har vært på do|🤧 Du har pusset nesen|🐕 Du har klappet hunden og skal spise|⚽ Du har lekt ute og skal lage mat|🍗 Du har tatt på rå kylling|🗑️ Du har tømt søpla|🥕 Du har skrelt gulrøtter med jord på|🥩 Du har laget kjøttkaker av rå deig|😷 Du har hostet i hånda|🐟 Du har tatt på rå fisk");
const VENTE = del("📖 Du skal lese en bok|🧦 Du skal ta på sokkene|🪟 Du skal se ut av vinduet|🎵 Du skal høre på musikk|🧩 Du skal legge puslespill|🛋️ Du skal sitte i sofaen|🚲 Du skal ut og sykle|🧸 Du skal leke med bamsen|✏️ Du skal tegne|🎲 Du skal spille et spill");
const RENT = del("Bruke ren skje når vi smaker|Skylle eplet i rent vann|Hoste i albuen|Sette opp langt hår|Vaske hendene med såpe|Ha plaster på såret|Bytte kluten ofte|Tørke hendene på et rent håndkle|Vaske fjøla etter rått kjøtt|Skjære salaten på en ren fjøl|La andre lage mat når du er magesyk|Ta av ringer før du elter deig");
const SPRER = del("Slikke på skjea og putte den i gryta|Nyse over maten|Tørke hendene på buksa|La katten gå på benken|Klø seg i nesa mens vi baker|Bare skylle hendene fort i vann|Legge mat fra gulvet i bollen|Tørke benken med en sur klut|Skjære salat på fjøla til rått kjøtt|Skylle rå kylling i vasken|Bruke samme klut på gulv og benk|Ta på rått kjøtt og så på brødet");
const KALDT = del("❄️ I kjøleskapet|🧊 I fryseren|🥶 I en kald kjølebag|🧊 På en seng av is"), LUNT = del("☀️ I en bil i sola|🍲 I lunken suppe på benken|🎒 I en varm skolesekk|🍗 På et bord i stua hele dagen|🪟 I en solfylt vinduskarm"), KOKER = del("♨️ I suppe som koker|🍳 I en varm stekepanne|🍗 I kylling som er stekt helt ferdig|🔥 I varm saus som bobler");
const BAKT = spm(`Hva er en bakterie?;Noe levende som er bitte lite;En liten edderkopp=Edderkopper kan vi se. Bakterier er mye, mye mindre.|En flekk på bordet|Et lite sandkorn som ligger på gulvet;Bakterier lever, men de er så små at vi ikke kan se dem.;Kan vi se den?;
Hva er best når hendene skal bli rene?;👐🧼 Såpe og vann;💧 Bare vann=Vann alene tar ikke bort alt. Såpen får skitten til å slippe.|🧻 Et tørt papir|👖 Å tørke dem på buksa;Såpen får skitt og bakterier til å løsne. Så skyller vannet dem bort.;Hva får skitten til å slippe?;s:handvask/2
Du skal spise et eple. Hva gjør du først?;Skyller det i vann;Tørker det på genseren=Genseren er ikke ren. Bruk vann.|Blåser på det et par ganger|Snur det opp ned;Eplet kan ha støv og jord på seg. Vannet skyller det bort.;Hva kan være på skallet?;m:eple
Kan du se bakteriene på et eple?;Nei, de er for små;Ja, de er røde prikker|Ja, de ser ut som maur|Ja, når det er lyst nok i rommet;Vi trenger et mikroskop for å se en bakterie.;Hvor store er bakterier?;m:eple
Er alle bakterier farlige?;Nei, de fleste er ufarlige;Ja, alle sammen=Tenk på yoghurt! Den er laget med snille bakterier.|Ja, men bare om vinteren|Nei, det finnes ingen farlige;De fleste bakteriene er ufarlige. Noen få kan gjøre oss syke.;Tenk på yoghurten.;m:yoghurt
Hvilken mat er laget med hjelp av bakterier?;m:yoghurt;m:gulrot|m:egg|m:banan|m:potet;Snille bakterier gjør melk til yoghurt.;Den er laget av melk og er litt syrlig.;
Hvilken mat har bakterier vært med på å lage?;m:hvitost;m:eple|m:havregryn|m:tomat|m:egg;Bakterier hjelper til når melk blir til ost.;Den er laget av melk.;
Hvilken finger blir ofte glemt når vi vasker hendene?;👍 Tommelen;👉 Pekefingeren|Langfingeren|Ringfingeren;Mange glemmer tommelen. Ta rundt den og gni!;Den står litt for seg selv.;
Hvor lenge bør du vaske hendene?;⏱️ Omtrent ett minutt;⚡ Ett sekund=Det er for fort. Da rekker ikke såpen å virke.|🕐 En hel time|🌙 Hele natta;Hele vasken tar 40 til 60 sekunder. Syng gjerne en sang!;Du rekker å synge en liten sang.;u:sape
Du er magesyk. Hva er lurt?;La andre lage maten;Bake boller til klassen|Lage niste til en venn|Smake på maten til de andre;Når du er magesyk, kan bakterier og virus havne i maten til andre.;Hva kan bli med fra hendene dine?;🤒
Du har et sår på fingeren og skal bake. Hva gjør du?;Tar på et plaster;Gjemmer det i deigen|Holder det under melet|Sier det til bakebollen;Et sår kan ha bakterier. Plasteret holder dem borte fra maten.;Hva kan dekke såret?;🩹
Kluten på benken lukter surt. Hva gjør du?;Tar en ren klut;Tørker bordet med den|Legger den i skuffen|Tørker deg på hendene med den;En sur klut er full av bakterier. Den må i vaskemaskinen.;Hva lager den sure lukta?;u:klut
Suppa koker og bobler. Hva skjer med bakteriene?;De dør;De blir flere=De trives i lunken mat, ikke i mat som koker.|De sovner|De hopper ut av gryta;Sterk varme dreper bakteriene.;Er det kaldt, lunkent eller veldig varmt?;r:suppe
Melka står i kjøleskapet. Hva gjør bakteriene?;De vokser sakte;De vokser veldig fort=De vokser fort når det er lunt, ikke når det er kaldt.|De koker|De blir til egg;Kulda gjør at bakteriene tar det med ro.;Liker bakterier kulde eller varme?;m:melk
Maten ser fin ut og lukter godt. Kan det være bakterier på den?;Ja, det kan det;Nei, da er den helt uten=Bakteriene er for små til å ses, og mange har ingen lukt.|Nei, bakterier lukter alltid|Bare hvis den er grønn;Vi kan ikke alltid se eller lukte bakterier. Derfor må vi vaske, kjøle og varme.;Er det lett å se en bakterie?;👃
Hvorfor tørker vi hendene etter vasken?;Våte hender sprer mer bakterier;Vannet på hendene er alltid farlig|Fingrene kan krympe og bli borte|Såpen blir ellers til is;Bakterier flytter seg lettere med vann. Tørre hender er best.;Hva kan dryppe fra våte hender?;s:handvask/6
Hvorfor steker vi kjøttkaker helt ferdige inni?;Varmen dreper bakteriene;Kjøttet blir mindre tungt|De skal bli helt runde|Da trenger vi ikke å tygge dem;Kjøttdeig kan ha bakterier inni. De dør når kjøttet er gjennomstekt.;Hva gjør sterk varme med bakterier?;r:kjottkaker
Hvorfor skyller vi ikke rå kylling i vasken?;Vannet spruter bakterier utover;Kyllingen blir for kald til å stekes|Vannet blir for dyrt|Kyllingen mister fargen sin da;Dråpene tar med seg bakterier til benken og klærne. Varmen i ovnen gjør jobben.;Hvor havner dråpene?;m:kyllinglar
Hvorfor gnir vi hendene når vi har såpe på?;Da løsner skitten;Da blir hendene større|Da lukter såpen mindre|Da blir vannet varmt;Når vi gnir, løsner skitt og bakterier fra huden.;Hva sitter fast på huden?;s:handvask/3
Hvilket råd er best når du skal smake på suppa?;Ta en ren skje hver gang;Bruk samme skje hele tida=Spyttet ditt blir med tilbake i gryta.|Dypp fingeren i gryta|Drikk rett fra øsa;På skjea du har hatt i munnen, er det bakterier.;Hva er på skjea etter at du har smakt?;r:suppe
Hvor bor det bakterier?;Nesten overalt;Bare på gulvet|Bare i søppelbøtta|Bare på doen;De bor på hender, benker, mat og inni oss. De fleste gjør ingen skade.;Kan det være noen på hendene dine?;
Hva gjør mange av bakteriene i magen din?;De hjelper oss med maten;De spiser opp tennene|De lager lyd når vi ler|De får håret til å vokse;I magen og tarmen bor det snille bakterier. De hjelper til med maten vi spiser.;Ikke alle bakterier er farlige.;`);
const BSCENE = spm(`@ smaker på suppa og putter skjea tilbake i gryta. Hva er bedre?;Ta en ren skje;Blåse på skjea|Røre litt lenger|Holde skjea i den andre hånda;Skjea har vært i munnen. Den kan ta med bakterier til gryta.;Hvor har skjea vært?;r:suppe u:spiseskje
@ vil lage smoothie rett etter fotball. Hva kommer først?;Vaske hendene;Skrelle bananen|Hente glass|Slå på musikk;Hendene har vært på ballen og bakken. De må bli rene før du tar i maten.;Hvor har hendene vært?;⚽ r:smoothie
@ må nyse mens deigen eltes. Hva er lurt?;Snu seg og nyse i albuen;Nyse i hånda og elte videre=Da er det bakterier på hånda, og de blir med i deigen.|Nyse rett ned i bollen|Holde deigen foran nesa;Bakteriene i nyset skal ikke havne i deigen.;Hvor kan nyset havne?;🤧 u:bakebolle
@ har skåret opp rå kylling. Nå skal salaten lages. Hva må til?;Ny fjøl og rene hender;Tørke fjøla med papir=Papir tar ikke bort bakteriene.|Snu kniven i hånda|Skjære salaten på samme fjøl;Rå kylling kan ha bakterier. De skal ikke over på salaten.;Salaten skal ikke stekes.;m:kyllingfilet m:salat
@ mister en gulrot på gulvet. Hva er lurt?;Skylle den godt;Legge den rett i bollen|Gi den en klem|Tørke den på sokken;Gulvet har støv og bakterier. Skyll gulrota godt, så er den fin igjen.;Hva er på gulvet?;m:gulrot
@ har langt hår og skal bake. Hva er lurt?;Sette opp håret;Klippe håret med en gang|Riste på hodet over bollen|Dyppe håret i vann;Løst hår kan falle ned i maten. En strikk hjelper!;Hva kan havne i deigen?;u:bakebolle
@ har brukt kluten på gulvet. Nå skal benken tørkes. Hva er lurt?;Ta en ren klut;Snu kluten rundt=Bakteriene fra gulvet er på begge sider.|Bruke kluten en gang til|Bruke genseren;Kluten tar med seg skitt fra gulvet til benken.;Hvor har kluten vært?;u:klut
@ vil gi hunden en klem mens deigen hever. Er det greit?;Ja, men vask hendene etterpå;Nei, det er aldri lov|Ja, og så rett i deigen=Hunden har bakterier i pelsen. Vask hendene først.|Ja, hvis hunden får elte;Hunden er god å klappe. Bakteriene i pelsen skal bare ikke i deigen.;Hva gjør vi etter at vi har klappet et dyr?;🐕
@ er tett i nesa og pusser den på kjøkkenet. Hva nå?;Vaske hendene med såpe;Røre videre som om ingenting har skjedd|Puste på hendene|Bytte sokker;Snørr er fullt av bakterier og virus. Hendene må bli rene.;Hva kom på fingrene?;🤧
@ vil smake på rå kjøttdeig. Hva sier du?;Vent til den er stekt;Bare smak, det er trygt=Rå kjøttdeig kan ha bakterier som gjør oss syke.|Ta bare en liten bit|Hold for nesa først;I rått kjøtt kan det være bakterier som gjør oss syke. Varmen dreper dem.;Hva har varmen ikke gjort ennå?;m:kjottdeig
@ har glemt matboksen med kylling i sola hele dagen. Hva er tryggest?;Ikke spise kyllingen;Lukte på den og spise=Vi kan ikke lukte alle bakteriene.|Spise litt av den|Legge den i sola til i morgen;I varm mat blir det fort mange bakterier. Da er det tryggest å la være.;Vokser bakterier fort eller sakte når det er varmt?;u:matboks ☀️
@ har skylt hendene i vann i to sekunder. Er de rene nok til å bake?;Nei, bruk såpe og god tid;Ja, vann er nok|Ja, hvis vannet var kaldt|Nei, bruk melk;Såpe og gniing må til. Hele vasken tar 40 til 60 sekunder.;Hva manglet?;s:handvask/1
@ skal røre i røra med en sleiv som lå i vasken. Hva først?;Vaske sleiva;Riste sleiva|Gjemme sleiva|Male sleiva;I vasken er det matrester og bakterier.;Er sleiva ren?;u:sleiv
@ vil holde bakteriene i maten rolige til i morgen. Hvor skal maten stå?;I kjøleskapet;På benken|Ved siden av ovnen=Lunk får bakteriene til å vokse fort.|I skolesekken;Kulde gjør at bakteriene vokser sakte.;Bakterier liker ikke kulde.;r:pasta`);
const BPAA = paast(`+Bakterier er så små at vi ikke kan se dem.
+Såpe får skitt til å slippe fra huden.
-Alle bakterier er farlige.=De fleste bakterier er ufarlige, og noen hjelper oss.
-Rene hender trenger aldri vask før vi lager mat.=Vi vasker hendene før vi lager mat, også når de ser rene ut.
+Yoghurt er laget med snille bakterier.
-Bakterier vokser fortest i kjøleskapet.=Bakterier vokser sakte i kulda.
+Vi vasker hendene etter at vi har vært på do.
-Vi kan alltid lukte om det er bakterier på maten.=Mange bakterier har ingen lukt.
+Kokende suppe dreper bakterier.
-Det er greit å smake på rå kjøttdeig.=Rå kjøttdeig kan ha bakterier. Den må stekes først.
+Tommelen må også vaskes.
-Rå kylling skal skylles i vasken.=Da spruter bakterier utover. Varmen dreper dem i stedet.
+Det bor snille bakterier i magen vår.
-En våt og sur klut er ren.=En sur klut er full av bakterier.
+Salat må skjæres på en ren fjøl.
-Bakterier dør i fryseren.=I fryseren sover bakteriene. De våkner når maten tiner.
+Når du er magesyk, bør andre lage maten.
-Et plaster på såret er bare til pynt.=Plasteret holder bakterier fra såret borte fra maten.`);
const VASKDEL = { vaat: "der hendene blir **våte**;Først gjør vi hendene våte i lunkent vann.", saape: "der vi gnir **såpe** i håndflatene;Såpen får skitten til å slippe.", mellom: "der vi vasker **mellom fingrene**;Mellom fingrene gjemmer skitten seg.", tommel: "der vi vasker **tommelen**;Tommelen blir ofte glemt. Ta rundt den og gni.", negler: "der vi vasker **fingertuppene**;Under neglene kan det være jord og bakterier.", tork: "der vi **tørker** hendene;Til slutt skyller vi av såpen og tørker hendene helt tørre." };
const FJOLDEL = { kjott: "det rå kjøttet;Rått kjøtt kan ha bakterier. De dør når kjøttet blir stekt.", bakterier: "bakteriene;Her er de tegnet store. Egentlig er bakterier så små at vi ikke ser dem.", salat: "salaten som har fått kjøttsaft på seg;Salaten stekes ikke. Derfor må den ligge på en ren fjøl.", rodfjol: "fjøla som er til rått kjøtt;Rått kjøtt får sin egen fjøl.", vask: "stedet der vi vasker mellom rått og rent;Vi vasker hender, kniv og fjøl med såpe.", gronnfjol: "den rene fjøla til grønnsaker;Grønnsaker skal ha en ren fjøl." };
const VASKREKKE = { a: ["s:handvask/1~Gjør hendene våte", "s:handvask/2~Ta såpe og gni", "s:handvask/6~Skyll og tørk"], b: ["s:handvask/1~Gjør hendene våte", "s:handvask/2~Ta såpe", "s:handvask/4~Gni såpa inn på tommelen", "s:handvask/6~Skyll og tørk"], c: ["s:handvask/1~Gjør hendene våte", "s:handvask/2~Ta såpe", "s:handvask/3~Gni såpa mellom fingrene", "s:handvask/6~Skyll og tørk", "u:bakebolle~Begynn å bake"], d: ["🚽~Gå på do", "s:handvask/1~Gjør hendene våte", "s:handvask/2~Ta såpe", "s:handvask/5~Gni såpa på fingertuppene", "s:handvask/6~Skyll og tørk"] };
ferdighet({
  id: "mh2-bakterier", fag: "mathelse", trinn: 2, kap: K1, navn: "Det vi ikke ser", ikon: "🦠", om: "Hva bakterier er, og hvordan vi holder kjøkkenet rent.",
  forklar: () => [
    { t: "Se på et eple. Det ser kanskje helt rent ut.\nMen på eplet bor det noe som er bitte lite. Vi kan ikke se det med øynene. Det er **bakterier**!", f: lupe(F.mat("eple", { b: 170 })) },
    { t: "Bakterier lever nesten overalt. De fleste er **ufarlige**, og noen hjelper oss.\nSnille bakterier gjør melk til yoghurt og ost. Andre bor i magen din og hjelper til med maten.", f: medTekst([["m:melk", "melk"], ["🦠", "bakterier"], ["m:yoghurt", "yoghurt"]], 100) },
    { t: "Noen få bakterier kan gjøre oss **syke** hvis de kommer i maten.\nHer lå det rått kjøtt på fjøla. Trykk på bildet og se hva som skjer når salaten kommer etterpå!", f: F.bilde("korshygiene", { utforsk: { kjott: ["rått kjøtt", "Rått kjøtt kan ha bakterier. De dør når kjøttet blir stekt."], bakterier: ["bakterier", "Her er de tegnet store. De blir igjen på fjøla og kniven."], salat: ["salaten", "Nå er det bakterier på salaten. Den skal ikke stekes, så de lever videre."], vask: ["vask", "Vask hender, kniv og fjøl med såpe."], rodfjol: ["fjøl til kjøtt", "Rått kjøtt får sin egen fjøl."], gronnfjol: ["fjøl til grønt", "Grønnsaker får en ren fjøl."] } }) },
    { t: "**Rene hender** er det viktigste trikset. Såpen får skitt og bakterier til å slippe. Vannet skyller dem bort.\nTrykk på bildene! Hele vasken tar omtrent ett minutt. Syng en sang så lenge.", f: F.bilde("handvask", { utforsk: { vaat: ["våte hender", "Skru på vannet. Det skal være lunkent."], saape: ["såpe", "Gni håndflatene mot hverandre til det skummer."], mellom: ["mellom fingrene", "Her gjemmer skitten seg."], tommel: ["tommelen", "Ta rundt tommelen og gni. Mange glemmer den!"], negler: ["fingertuppene", "Gni dem mot håndflaten. Under neglene er det jord og bakterier."], tork: ["skyll og tørk", "Skyll av all såpen. Tørk hendene helt tørre."] } }) },
    { t: "**Kulde** får bakterier til å vokse sakte. Sterk **varme** dreper dem.\nDerfor står maten i kjøleskapet, og derfor steker vi kjøttet helt ferdig.", f: medTekst([["u:kjoleskap", "vokser sakte"], ["r:suppe", "dør når det koker"]], 120) },
    { t: "**Prøv på kjøkkenet:** Gni litt olje og kanel på hendene. Kanelen er bakteriene i leken vår.\nVask med bare vann. Hva skjer? Vask så med såpe. Når ble hendene rene?", f: medTekst([["m:rapsolje", "olje"], ["m:kanel", "kanel"], ["u:sape", "såpe"]], 92) }
  ],
  oppgave(n, r) {
    const naar = () => sort("Når må du vaske hendene med en gang?", ["🧼 Vask nå", "👍 Kan vente"], [vindu(VASKNAA, n, .6), VENTE], n, r, "Skal du ta på mat? Har du tatt på noe skittent?", "Vi vasker hendene før vi tar i mat, og etter noe skittent.");
    const sprer = () => sort("Hva holder kjøkkenet rent, og hva sprer bakterier?", ["✨ Holder rent", "🦠 Sprer bakterier"], [vindu(RENT, n, .6), vindu(SPRER, n, .6)], n, r, "Tenk deg at bakteriene er glitter. Hvor blir det glitter nå?");
    const rekk = () => { const l = VASKREKKE[n < 2 ? "a" : n < 3 ? r.av(["a", "b"]) : r.av(["b", "c", "d"])]; return rekke("Vask hendene! Hva kommer **først**, og hva kommer etterpå?", l, 5, r, "Såpen virker best på våte hender.", "Vann, såpe, gni, skyll og tørk."); };
    const vtr = () => trykk("handvask", VASKDEL, r, { hint: "Se på hva fingrene gjør i hvert bilde.", bare: n < 3 ? ["saape", "tork", "vaat", "tommel"] : undefined });
    const ftr = () => trykk("korshygiene", FJOLDEL, r, { hint: "Se etter kjøttet først. Hvor er det rent?" });
    const varme = () => sort("Hva skjer med bakteriene her?", ["😴 Tar det med ro", "📈 Vokser fort", "💥 Dør"], [KALDT, LUNT, KOKER], n, r, "Kaldt: rolig. Lunt: vokser. Veldig varmt: dør.", "Kulde bremser, og sterk varme dreper.");
    const dobling = () => { const a = r.hel(1, n < 4 ? 5 : 8), to = n > 3 && r.sjanse(.6); return { type: "tall", sp: `En bakterie deler seg i to. Slik blir de flere!\nHer er **${a}** ${a > 1 ? "bakterier. Alle" : "bakterie. Den"} deler seg i to${to ? ". Så deler alle seg **en gang til**" : ""}.\nHvor mange er det nå?`, fig: flokk(a), svar: a * (to ? 4 : 2), hint: to ? "Finn det dobbelte. Finn så det dobbelte av det igjen." : "Finn det dobbelte.", losning: to ? `${a} + ${a} = ${2 * a}. Så ${2 * a} + ${2 * a} = **${4 * a}**. I lunken mat kan det gå fort!` : `${a} + ${a} = **${2 * a}**.` }; };
    return velg(r, [[n < 4 ? 3 : 1, naar], [n > 1 ? 3 : 1, sprer], [2, rekk], [n < 4 ? 2 : 1, vtr], [n > 1 ? 2 : 0, ftr], [4, () => still(r.av(vindu(BAKT, n)), n, r)], [n > 1 ? 3 : 0, () => still(r.av(vindu(BSCENE, n, .7)), n, r)], [n > 2 ? 2 : 0, varme], [n > 2 ? 2 : 0, dobling], [n > 1 ? 2 : 1, () => stemmer(vindu(BPAA, n, .6), n, r)]]);
  }
});

const KJOL = del("m:yoghurt|m:romme|m:flote|m:hvitost|m:skinke|m:kjottdeig|m:kyllingfilet|m:laks|m:torsk|m:egg|m:leverpostei|m:salat|m:brokkoli|m:cottagecheese|m:polse|m:reke|m:fetaost|m:fiskekake");
const SKAP = del("m:pasta|m:ris|m:hvetemel|m:havregryn|m:sukker|m:knekkebrod|m:salt|m:kakao|m:linser|m:couscous|m:nudler|m:rugmel|m:flatbrod|m:honning|m:te|m:kanel|m:bakepulver|m:torrgjaer|m:solsikkefro|m:rapsolje");
const FRYS = del("🍦~is|🧊~isbiter|m:erter~frosne erter|m:blabaer~frosne blåbær|m:torsk~frossen fisk|m:brokkoli~frossen brokkoli|m:bringebaer~frosne bringebær|m:mais~frossen mais|r:pizza~frossen pizza|m:jordbaer~frosne jordbær");
const SKDEL = { ferdig: "der **rester fra middagen** skal stå;Mat som er klar til å spises, står øverst. Da kan ingenting dryppe på den.", meieri: "der **osten og yoghurten** bor;Ost og yoghurt står midt i kjøleskapet.", raatt: "der **rått kjøtt og rå fisk** skal ligge;Rått kjøtt og rå fisk ligger nederst. Der er det kaldest, og saft kan ikke dryppe på annen mat.", gront: "der **grønnsakene** ligger;Grønnsakene ligger i skuffen. Der holder de seg friske.", dor: "der **syltetøy og ketchup** passer best;I døra er det varmest. Syltetøy og ketchup tåler det.", grader: "tallet som viser **hvor kaldt** det er;Kjøleskapet skal vise 4 grader eller kaldere." };
// Varer som skal inn i kjøleskapet: bilde, hva det er, og hylla
const VARER = linjer(`m:yoghurt;en yoghurt;meieri
m:hvitost;en hvitost;meieri
m:salat;et salathode;gront
m:brokkoli;en brokkoli;gront
m:kjottdeig;rå kjøttdeig;raatt
m:kyllingfilet;rå kylling;raatt
m:ketchup;ketchup;dor
r:pasta;pasta som ble til overs;ferdig
m:gulrot;gulrøtter;gront
m:laks;rå laks;raatt
r:suppe;suppe som ble til overs;ferdig
m:romme;en boks rømme;meieri
m:sennep;sennep;dor
m:torsk;rå torsk;raatt
r:lasagne;lasagne som ble til overs;ferdig
m:cottagecheese;cottage cheese;meieri
m:blomkal;et blomkål;gront
m:karbonade;rå karbonader;raatt
r:kjottkaker;stekte kjøttkaker fra i går;ferdig
m:reddik;reddiker;gront
m:syltetoy;et åpnet glass syltetøy;dor
r:karri;karri som ble til overs;ferdig`).map(l => { const [e, t, d] = l.split(";"); return { e, t, d }; });
const HYLLE = { ferdig: "øverst, sammen med ferdig mat", meieri: "midt i, sammen med ost og yoghurt", raatt: "nederst i kjøleskapet, der det er kaldest", gront: "i skuffen til grønnsaker", dor: "i døra" };
const KSP = spm(`Hvor er det kaldest?;u:fryser;u:kjoleskap|u:komfyr|u:brodrister;Fryseren er mye kaldere enn kjøleskapet.;Hvor lager vi isbiter?;
Hvor skal melka stå?;u:kjoleskap;u:komfyr|u:brodrister|u:vannkoker;Melk må stå kaldt, ellers blir den fort sur.;Melk er best når den er kald.;m:melk
Hvor bor isen?;u:fryser;u:kjoleskap=I kjøleskapet smelter isen.|u:komfyr|u:matboks;I fryseren er det så kaldt at isen ikke smelter.;Hva skjer med is når det ikke er kaldt nok?;🍦
Hvorfor har vi maten i kjøleskapet?;Da vokser bakterier sakte;Da blir den større|Da får den ny farge|Da slipper vi å vaske hendene;Kulda bremser bakteriene. Da holder maten seg lenger.;Hva gjør kulde med bakteriene?;u:kjoleskap
Hvorfor kan pasta stå i skapet?;Den er tørr;Den er gul|Den er lang|Den er laget i en by;Bakterier trenger vann. I tørr mat kan de ikke vokse.;Kjenn på pasta fra posen. Er den våt eller tørr?;m:pasta
Hvor kaldt skal det være i kjøleskapet?;4 grader;20 grader=Det er like varmt som i stua.|40 grader|100 grader;Kjøleskapet skal ha 4 grader eller kaldere.;Det skal være kaldt, men ikke fryse.;🌡️
Hvor kaldt er det i en vanlig fryser?;Minus 18 grader;4 grader=Det er kjøleskapet.|20 grader|Minus 2 grader;I fryseren er det 18 grader under null.;Det er mye kaldere enn i kjøleskapet.;🌡️
Hva bør stå i kjøleskapet?;m:kyllingfilet;m:ris|m:hvetemel|m:knekkebrod|m:sukker;Rå kylling må stå kaldt.;De andre er tørre.;
Hvorfor ligger rått kjøtt nederst?;Da drypper det ikke på annen mat;Kjøtt er redd for å ligge høyt oppe|Nederst er det finest lys|Da er det lettest å glemme det;Saft fra rått kjøtt kan ha bakterier. Nederst er det også kaldest.;Hva kan renne ned fra pakka?;m:kjottdeig
Hva gjør vi med døra til kjøleskapet?;Lukker den fort;Lar den stå åpen=Da slipper den varme lufta inn.|Tar den av|Maler på den;Når døra står åpen, blir det varmt inni.;Hva slipper inn når døra er åpen?;u:kjoleskap
Bananen blir brun og trist i kjøleskapet. Hvor er det bedre?;I fruktskåla;I fryseren med skall|På ovnen|Under vann;Bananer kommer fra varme land og liker seg best i romvarme.;Hvor er det ikke så kaldt?;m:banan
Middagen er spist. Det er mat igjen. Hva gjør dere?;Setter den kaldt snart;Lar den stå framme til i morgen=Bakteriene får god tid til å bli mange.|Setter den i vinduet|Legger den i skapet med mel;Maten bør i kjøleskapet før det har gått to timer.;Liker bakterier lunken mat?;r:gryterett
Hvor lenge holder rester seg i kjøleskapet?;Noen dager;Et helt år|Bare ett minutt|Til neste bursdag;To til fire dager er vanlig. Skriv gjerne dagen på boksen!;Ikke for kort og ikke for lenge.;u:matboks
Hva er lurt når du setter mat i kjøleskapet?;Ha lokk på boksen;Ta av lokket|Legge den rett på hylla|Legge en sokk over;Lokket holder maten frisk, og ingenting drypper oppi.;Hva kan dryppe eller tørke ut?;u:matboks
Dere kommer hjem fra butikken. Hva bør på plass først?;m:kyllingfilet;m:pasta|m:sukker|m:te|m:knekkebrod;Rå kylling må raskt i kulda. De andre varene kan vente.;Hva tåler ikke å stå lunt?;
Dere kommer hjem fra butikken. Hva kan vente lengst?;m:havregryn;m:melk|m:laks|m:kjottdeig|m:reke;Havregryn er tørre og står i skapet.;Hva bor ikke i kjøleskapet?;
Hva skjer med bakteriene i fryseren?;De sover;De dør alle sammen=De våkner igjen når maten tiner.|De danser|De vokser fort;I fryseren vokser ikke bakteriene. Men de våkner når maten tiner.;Hva skjer når maten tiner igjen?;u:fryser
Fisken er frossen og skal tines. Hvor er det tryggest?;I kjøleskapet;På toppen av ovnen|I solveggen=Da blir fisken varm utenpå, og bakteriene våkner.|Oppå TV-en;I kjøleskapet tiner fisken sakte og holder seg kald.;Den bør holde seg kald hele tida.;m:torsk
Hva betyr det når kjøleskapet viser 10 grader?;Det er for varmt;Det er for kaldt|Det er akkurat passe=Det skal være 4 grader eller kaldere.|Klokka er 10;4 grader eller kaldere er riktig. 10 er for varmt.;Er 10 mer eller mindre enn 4?;🌡️
Suppa er rykende varm. Hva er lurt før den skal i kjøleskapet?;La den dampe litt av seg;Sette den inn med en gang=Da varmer den opp den andre maten.|La den stå på benken hele natta|Ha den i et glass vann;Varm mat varmer opp kjøleskapet. La den kjøle seg litt, men ikke for lenge.;Hva gjør noe varmt med maten rundt?;r:suppe
Hvorfor holder tørre linser seg i flere måneder?;Bakterier trenger vann;Linser er runde|Linser er for små til å bli sett|Posen er så tung;Uten vann kan ikke bakteriene vokse.;Hva mangler i tørr mat?;m:linser`);
const KPAA = paast(`+Melk skal stå kaldt.
-Is kan stå i skapet.=Is må ligge i fryseren, ellers smelter den.
+Tørr pasta kan stå i skapet.
-Kjøleskapet skal være like varmt som stua.=Kjøleskapet skal ha 4 grader eller kaldere.
+Fryseren er kaldere enn kjøleskapet.
-Rått kjøtt skal ligge øverst.=Rått kjøtt ligger nederst, så det ikke drypper på annen mat.
+Grønnsaker ligger fint i skuffen.
-Vi lar døra til kjøleskapet stå åpen.=Vi lukker døra fort, så kulda blir inne.
+Bakterier vokser sakte når det er kaldt.
-Middagsrester kan stå på benken til neste dag.=Rester skal i kjøleskapet før det har gått to timer.
+Mel er tørt og kan stå i skapet.
-Bakterier dør alltid i fryseren.=De sover i fryseren og våkner når maten tiner.
+Det er lurt med lokk på boksen i kjøleskapet.
-Frossen kylling tiner tryggest i sola.=Den tiner tryggest i kjøleskapet.
+I døra er det litt varmere enn på hyllene.
-Mel må stå i fryseren for å holde seg.=Mel er tørt og klarer seg i skapet.`);
const skjerm = (g, frys) => F.svg(210, 118, `<rect x="8" y="8" width="194" height="102" rx="16" fill="#dfe7ef" stroke="#6b7a8c" stroke-width="4"/><rect x="26" y="24" width="158" height="70" rx="10" fill="#1e3a4d"/><text x="105" y="73" font-size="38" font-weight="800" text-anchor="middle" fill="#9ff0e0">${g < 0 ? "−" + -g : g} °C</text>`, { maks: 210, alt: `Skjermen på ${frys ? "fryseren" : "kjøleskapet"} viser ${g < 0 ? "minus " + -g : g} grader` });
ferdighet({
  id: "mh2-kjoleskap", fag: "mathelse", trinn: 2, kap: K1, navn: "Hvor bor maten?", ikon: "🧊", om: "Kjøleskap, fryser eller skap: hvor skal maten stå, og hvorfor?",
  forklar: () => [
    { t: "Melka bor i kjøleskapet. Pastaen bor i skapet, og isen bor i fryseren.\nHvorfor har de ulike hjem? Det skal vi finne ut av!", f: medTekst([["m:melk", "kjøleskap"], ["m:pasta", "skap"], ["🍦", "fryser"]], 100) },
    { t: "I lunken mat vokser bakteriene **fort**. Når det er kaldt, tar de det med ro.\nDra i temperaturen og tiden. Sett tiden på 6 timer. Hva skjer ved 4 grader, og hva skjer ved 25?", f: F.sim("matogtid", { temp: 25, timer: 0 }, { avlesning: false }) },
    { t: "Inni kjøleskapet har maten faste plasser. Trykk på hyllene!\nRått kjøtt ligger **nederst**, så det ikke kan dryppe på annen mat.", f: F.bilde("kjoleskapet", { utforsk: { grader: ["4 grader", "Så kaldt skal det være. Det kan gjerne være litt kaldere."], ferdig: ["øverst", "Her står rester og mat som er klar til å spises."], meieri: ["i midten", "Her bor ost og yoghurt."], raatt: ["nederst", "Her er det kaldest. Rått kjøtt og rå fisk ligger i tette pakker."], gront: ["skuffen", "Her holder salat og gulrøtter seg friske."], dor: ["døra", "Her er det varmest. Syltetøy og ketchup tåler det."] } }) },
    { t: "**Fryseren** er mye kaldere: minus 18 grader. Der sover bakteriene.\nMen de våkner når maten tiner! Derfor tiner vi kjøtt og fisk i kjøleskapet.", f: rad([F.redskap("fryser", { b: 120 }), skjerm(-18, true)]) },
    { t: "**Tørr mat** kan stå i skapet. Hvorfor? Bakterier trenger vann for å vokse.\nMel, ris, pasta og knekkebrød er tørre. De holder seg lenge.", f: medTekst([["m:hvetemel", "mel"], ["m:ris", "ris"], ["m:knekkebrod", "knekkebrød"], ["m:havregryn", "havregryn"]], 76) },
    { t: "**Prøv hjemme:** Hjelp til neste gang noen kommer fra butikken.\nTa det som skal **fryses**, først. Så kommer kjølevarene. Skapet kan vente til slutt. Husk å lukke døra!", f: medTekst([["u:fryser", "1. fryser"], ["u:kjoleskap", "2. kjøleskap"], ["m:pasta", "3. skap"]], 100) }
  ],
  oppgave(n, r) {
    const to = () => sort("Hvor bor maten? Sorter!", ["🧊 Kjøleskap", "🚪 Skap"], [KJOL, SKAP], n, r, "Er maten tørr? Da kan den stå i skapet.", "Tørr mat står i skapet. Mat med mye vann i må stå kaldt.");
    const tre = () => sort("Kjøleskap, fryser eller skap? Sorter maten.", ["🧊 Kjøleskap", "❄️ Fryser", "🚪 Skap"], [KJOL.filter(x => !/brokkoli|torsk/.test(x)), FRYS, SKAP], 1, r, "Tørt i skapet. Frosset i fryseren. Resten i kjøleskapet.");
    const feil = () => { const k = r.sjanse(.5), v = r.trekk(k ? SKAP : KJOL, 3), x = r.av(k ? KJOL : SKAP); return { type: "valg", sp: k ? `${n < 2 ? "To" : "Tre"} av disse kan stå i skapet. Hvilken skal i **kjøleskapet**?` : `${n < 2 ? "To" : "Tre"} av disse skal stå i kjøleskapet. Hvilken kan stå i **skapet**?`, svar: val(x), feil: v.slice(0, n < 2 ? 2 : 3).map(y => val(y)), hint: k ? "Hva blir fort dårlig når det står lunt?" : "Hvilken holder seg godt når den står i romvarme?", losning: `**${stor1(uten(x))}** hører til i ${k ? "kjøleskapet" : "skapet"}. ${k ? "Slik mat skal stå kaldt." : "Slik mat holder seg lenge i romvarme."}` }; };
    const trH = () => { const q = trykk("kjoleskapet", SKDEL, r, { hint: "Se på hva som alt står på hylla.", bare: n < 2 ? ["meieri", "raatt", "gront", "grader"] : undefined }); return q.svar === "grader" ? { ...q, hint: "Se etter et tall på en liten skjerm." } : q; };
    const inn = () => { const v = r.av(vindu(VARER, n, .7)); return { type: "trykk", bilde: "kjoleskapet", svar: v.d, blant: ["ferdig", "meieri", "raatt", "gront", "dor"], sp: `Du har **${v.t}**. Trykk på plassen der det passer best.`, fig: tegn1(v.e, 110), hint: "Er det rått, ferdig laget, en grønnsak eller laget av melk?", losning: `${stor1(v.t)} skal ${HYLLE[v.d]}.`, o: { nr: false } }; };
    const grader = () => { const frys = n > 2 && r.sjanse(.35), g = frys ? r.av([-18, -19, -20, -18, -10, -5, -2, 0]) : r.av([1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 14]), ok = frys ? g <= -18 : g <= 4; return { type: "valg", sp: `Her er skjermen på ${frys ? "fryseren" : "kjøleskapet"}. Er det kaldt nok?`, fig: skjerm(g, frys), valg: ["👍 Ja, det er kaldt nok", "👎 Nei, det er for varmt"], svar: ok ? "👍 Ja, det er kaldt nok" : "👎 Nei, det er for varmt", hint: frys ? "En fryser skal ha minus 18 grader eller kaldere." : "Kjøleskapet skal ha 4 grader eller kaldere.", losning: frys ? `Fryseren skal ha −18 grader eller kaldere. ${tall(g)} ${Math.abs(g) === 1 ? "grad" : "grader"} er ${ok ? "kaldt nok" : "for varmt"}.` : `Kjøleskapet skal ha 4 grader eller kaldere. ${g} ${g === 1 ? "grad" : "grader"} er ${ok ? "kaldt nok" : "for varmt"}.` }; };
    const still4 = () => { const f = n > 3 && r.sjanse(.5), t = r.hel(12, 30); return { type: "sim", sim: "matogtid", start: { temp: t, timer: 0 }, vis: ["temp"], avlesning: false, sp: f ? "Dra i temperaturen til den passer for en **fryser**." : "Dette kjøleskapet er for varmt! Dra i temperaturen til den passer for et **kjøleskap**.", maal: { temp: f ? [-18, -18] : [1, 4] }, riktige: { temp: f ? -18 : 4 }, hint: f ? "En fryser er mye kaldere enn null grader." : "Det skal være kaldt, men maten skal ikke fryse.", losning: f ? "Fryseren skal ha **−18** grader eller kaldere." : "Kjøleskapet skal ha **4** grader eller kaldere, men ikke så kaldt at maten fryser." }; };
    return velg(r, [[n < 4 ? 3 : 1, to], [n > 1 ? 3 : 0, tre], [n < 4 ? 2 : 1, feil], [2, trH], [n > 1 ? 3 : 0, inn], [n > 1 ? 2 : 0, grader], [n > 2 ? 1 : 0, still4], [4, () => still(r.av(vindu(KSP, n)), n, r)], [n > 1 ? 2 : 1, () => stemmer(vindu(KPAA, n, .6), n, r)]]);
  }
});
/* ---------- Kapittel 2: Kokkens triks ---------- */
const K2 = "Kokkens triks";
// Ingrediensene på rad, med mengden under: [["3 dl", "mel", "m:hvetemel"], …]
const ingr = l => rad(l.map(([m, navn, e]) => `${tegn1(e, 72)}<div style="font-weight:800;font-size:1.05rem">${m}</div><div style="font-size:.92rem">${navn}</div>`));
// Oppskrifter vi leser av: rett ; bilde ; personer ; mengder (tall mål navn bilde) ; en linje som er helt feil
const OPPSKR = linjer(`pannekaker;r:pannekaker;4;3 dl mel m:hvetemel|6 dl melk m:melk|3 _ egg m:egg;1 ts mel m:hvetemel|30 _ egg m:egg
vafler;r:vafler;4;4 dl mel m:hvetemel|4 dl melk m:melk|3 _ egg m:egg|1 dl sukker m:sukker;40 _ egg m:egg|9 l melk m:melk
havregrøt;r:havregrot;4;3 dl havregryn m:havregryn|9 dl vann m:vann|2 dl blåbær m:blabaer;1 ts havregryn m:havregryn|40 dl blåbær m:blabaer
smoothie;r:smoothie;4;2 _ bananer m:banan|4 dl bær m:blabaer|2 dl yoghurt m:yoghurt|3 dl juice m:juice;20 _ bananer m:banan|1 ts bær m:blabaer
råkost;r:rakost;4;4 _ gulrøtter m:gulrot|1 _ eple m:eple|2 ss sitronsaft m:sitron;9 dl sitronsaft m:sitron|1 ts gulrøtter m:gulrot
fruktsalat;r:fruktsalat;4;2 _ epler m:eple|2 _ bananer m:banan|3 _ klementiner m:klementin|1 dl druer m:drue;50 _ epler m:eple|9 l druer m:drue
ris;m:ris;4;3 dl ris m:ris|6 dl vann m:vann|1 ts salt m:salt;7 dl salt m:salt|1 ts vann m:vann
kakao;m:varmkakao;4;8 dl melk m:melk|3 ss kakao m:kakao|3 ss sukker m:sukker;9 dl sukker m:sukker|1 ts melk m:melk
dipp;m:romme;4;2 dl rømme m:romme|1 ss ketchup m:ketchup|1 ts karri m:karri;4 dl karri m:karri|8 dl ketchup m:ketchup`).map(l => { const [navn, e, pers, ting, tull] = l.split(";"), les = x => { const d = x.trim().split(" "); return { t: +d[0], m: d[1] === "_" ? "" : d[1], navn: d[2], e: d[3] }; }; return { navn, e, pers: +pers, ting: ting.split("|").map(les), tull: tull.split("|").map(les) }; });
const mengd = x => x.t + (x.m ? " " + x.m : ""), linja = x => mengd(x) + " " + x.navn;
// Mål: forkortelse, navn, bilde, størrelse i ml
const MAAL = [["l", "liter", "u:litermal", 1000], ["dl", "desiliter", "u:desilitermal", 100], ["ss", "spiseskje", "u:spiseskje", 15], ["ts", "teskje", "u:teskje", 5], ["krm", "kryddermål", "u:kryddermal", 1]];
const MNAVN = { l: "litermål", dl: "desilitermål", ss: "spiseskje", ts: "teskje", krm: "kryddermål" };
const HVORMYE = spm(`Hvor mye **melk** trenger vi til pannekaker for fire?;6 dl;6 ts=Det er bare noen små skjeer. Da blir røra tørr.|6 krm|60 l;Melk er en stor mengde. Den måler vi i desiliter.;Skal det mye eller lite til?;m:melk r:pannekaker
Hvor mye **salt** trenger vi i grøten til fire?;½ ts;1 dl=Så mye salt gjør grøten helt uspiselig.|1 l|5 dl;Salt smaker mye. En halv teskje holder.;Salt er sterkt. Skal det mye eller lite til?;m:salt r:havregrot
Hvor mye **mel** trenger vi til vafler for fire?;4 dl;4 ts|4 krm|40 l;Mel bruker vi mye av. Det måler vi i desiliter.;Tenk på en hel bolle med røre.;m:hvetemel r:vafler
Hvor mye **vann** skal til når vi koker ris til fire?;6 dl;6 ts|1 ss|6 krm;Risen trekker til seg mye vann. Vi bruker dobbelt så mye vann som ris.;Risen skal ligge under vann.;m:vann m:ris
Hvor mye **olje** har vi i en liten salat?;1 ss;1 l=Da svømmer salaten i olje.|5 dl|10 dl;En skje olje er nok til å gjøre salaten blank.;Skal salaten svømme?;m:olivenolje r:salat
Hvor mye **kanel** har vi på en tallerken grøt?;½ ts;½ l|3 dl|1 dl;Kanel har mye smak. Litt er nok!;Kanel er et krydder.;m:kanel
Hvor mye **bakepulver** trenger vi i en liten porsjon muffins?;2 ts;2 dl=Da smaker muffinsene bakepulver.|2 l|10 dl;Bakepulver lager bobler i røra. Bare et par små skjeer trengs.;Det er et lite pulver med stor kraft.;m:bakepulver r:muffins
Hvor mye **sitronsaft** har vi i råkosten?;2 ss;2 l|5 dl|8 dl;Sitronsaft er veldig surt. To spiseskjeer holder.;Hvor surt vil du ha det?;m:sitron r:rakost
Hvor mye **suppe** passer det å øse opp til én person?;3 dl;3 ts|3 krm|30 l;En vanlig porsjon suppe er noen desiliter.;Tenk på en bolle.;r:suppe
Hvor mye **pepper** har vi i en bolle suppe?;1 krm;1 dl=Oi, da svir det! Pepper er sterkt.|1 l|5 ss;Kryddermålet er det minste målet. Det passer til sterke krydder.;Hvilket mål er minst?;m:pepper r:suppe
Hvor mye **vann** er det i en vanlig stor flaske?;1 l;1 ts|1 ss|1 krm;En stor flaske tar ofte en liter. Det er ti desiliter.;Hvilket mål er størst?;m:vann
Hvor mye **sukker** har vi i vaffelrøra til fire?;1 dl;1 krm|10 l|1 l;En desiliter er passe i vaffelrøra.;Verken veldig mye eller veldig lite.;m:sukker r:vafler
Hvor mye **syltetøy** har vi på en brødskive?;1 ss;1 l|4 dl|6 dl;En skje rekker over hele skiva.;Tenk på størrelsen på en brødskive.;m:syltetoy m:grovbrod
Hvor mye **karri** har vi i dippen?;1 ts;1 l|2 dl=Så mye krydder blir altfor sterkt.|9 dl;Karri er krydder. Litt er nok.;Krydder har mye smak.;m:karri m:romme`);
const MSP = spm(`Hvorfor måler vi når vi lager mat?;Da blir maten passe god;Da blir bollen større|Da går klokka fortere|Da slipper vi å spise;Riktige mål gir god mat hver gang.;Hva skjer med ti skjeer salt?;u:malesett
Hva betyr **dl**?;desiliter;dyp lue|dobbelt lokk|liten dunk;dl er kort for desiliter.;D-en står for desi.;u:desilitermal
Du måler mel i et desilitermål. Det er en topp på. Hva gjør du?;Stryker av toppen;Trykker melet hardt ned=Da får du for mye mel.|Har på litt til|Rister alt ut igjen;Målet skal være fullt og flatt. En topp er mer enn 1 dl.;Når er målet akkurat fullt?;u:desilitermal m:hvetemel
Hvordan leser du best av et litermål?;Bøyer meg ned og ser rett på streken;Står og ser ned i det=Da ser streken ut til å være et annet sted.|Holder det over hodet mens jeg ser opp|Rister det og ser etterpå;Øynene skal være like høyt som væsken. Da leser du riktig.;Hvor bør øynene være?;u:litermal
Hvor skal litermålet stå når du leser av?;På et flatt bord;På fanget=Da står det skjevt.|I hånda mens du går|På en skrå bok;Når målet står rett, står væsken også rett.;Hvor står det helt rett?;u:litermal
Hvilken er **størst**?;u:spiseskje;u:teskje|u:kryddermal;En spiseskje er like mye som tre teskjeer.;Den brukes også til å spise suppe.;
Hvilken er **minst**?;u:kryddermal;u:teskje|u:spiseskje|u:desilitermal;Kryddermålet tar bare 1 krm.;Den passer til litt pepper.;
Hvor mange ts er det i 1 ss?;3;2|5|10=Ti er tallet for dl i en liter.;Tre teskjeer fyller en spiseskje.;Det er flere enn to.;u:spiseskje u:teskje
Hvor mange dl er det i 1 liter?;10;3=Tre er tallet for ts i en ss.|5|100;Ti desiliter fyller et litermål helt opp.;Tell de lange strekene på litermålet.;u:litermal u:desilitermal
Hvor mange dl er det i en halv liter?;5;2|10=Ti dl er en hel liter.|50;En liter er 10 dl. Halvparten er 5 dl.;Finn halvparten av ti.;u:litermal
@ har ikke et desilitermål, bare et litermål. Går det an å måle 3 dl?;Ja, fyll til streken for 3;Nei, det går ikke|Ja, fyll det helt opp=Da får du 10 dl.|Ja, bruk 3 skjeer i stedet;På litermålet er det en strek for hver desiliter.;Hva viser strekene?;u:litermal
@ skal ha 1 ss olje, men har bare en teskje. Hva gjør du?;Tar 3 ts;Tar 1 ts=Det er for lite. En ss er større enn en ts.|Tar 10 ts|Dropper oljen;Tre teskjeer er like mye som én spiseskje.;Hvor mange ts er det i 1 ss?;u:teskje m:rapsolje
@ har mistet tellingen på hvor mye mel som er i bollen. Hva er lurest?;Måle på nytt fra starten;Gjette og bake videre som før|Ha i litt ekstra til slutt|Bytte ut melet med sukker;Tell høyt mens du måler. Da husker du bedre.;Hva er tryggest når du ikke er sikker?;m:hvetemel u:bakebolle
Hva måler vi først når samme mål skal brukes til mel og melk?;Melet;Melka=Da blir målet vått, og melet klistrer seg fast.|Begge deler samtidig|Vi blander dem i målet;Mel fester seg i et vått mål. Ta det tørre først.;Hva skjer med mel i et vått mål?;m:hvetemel m:melk
Det står «en klype salt» i oppskriften. Hva er det?;Det du får mellom fingrene;En klesklype med salt på|En hel pose|Så mye du klarer å bære;En klype er det lille du kan ta mellom tommelen og pekefingeren.;Klyp fingrene sammen!;m:salt`);
const MPAA = paast(`+En ss er større enn en ts.
-En ts er større enn en dl.=En dl er mye større enn en ts.
+dl betyr desiliter.
-ts betyr tallerken.=ts betyr teskje.
+10 dl er det samme som 1 liter.
-Det er 5 ts i 1 ss.=Det er 3 ts i 1 ss.
+Vi stryker av toppen når vi måler mel.
-Vi leser av litermålet mens vi holder det i lufta.=Litermålet skal stå på bordet når vi leser av.
+Salt måler vi oftest i ts.
-Melk til pannekaker måler vi i ts.=Melk til pannekaker måler vi i dl.
+Et kryddermål er mindre enn en teskje.
-En halv liter er 10 dl.=En halv liter er 5 dl.
+3 ts er like mye som 1 ss.
-Dobbelt av 3 dl er 5 dl.=Dobbelt av 3 dl er 6 dl.`);
ferdighet({
  id: "mh2-maal", fag: "mathelse", trinn: 2, kap: K2, navn: "Mål opp!", ikon: "🥄", om: "Bruk desiliter, spiseskje og teskje, så blir maten passe god.",
  forklar: () => [
    { t: "Tenk deg grøt med **ti** skjeer salt. Den kan ingen spise!\nDerfor **måler** vi. Da blir maten like god hver gang.", f: medTekst([["m:salt", "litt salt"], ["r:havregrot", "god grøt"]], 120) },
    { t: "Mel, melk og havregryn måler vi i **desiliter**. Vi skriver **dl**.\nFyll målet helt opp. Stryk av toppen. Hvorfor? Med en topp får du mer enn 1 dl.", f: rad([F.redskap("desilitermal", { b: 130 }), F.mat("hvetemel", { b: 130 })]) },
    { t: "Litt olje, salt eller krydder måler vi med små skjeer.\n**ss** er en spiseskje. **ts** er en teskje. Tre teskjeer er like mye som én spiseskje!", f: F.svg(360, 110, `${[0, 1, 2].map(i => inni(F.redskap("teskje"), i * 72 - 4, 18, 84, 84)).join("")}${F.tx(238, 72, "=", { s: 40 })}${inni(F.redskap("spiseskje"), 256, 2, 104, 104)}`, { maks: 380, alt: "Tre teskjeer er like mye som én spiseskje" }) },
    { t: "På et litermål er det en strek for hver desiliter. Her er det **4 dl**.\nSett det på bordet og bøy deg ned. Øynene skal være like høyt som vannet. Ser du ovenfra, leser du lett feil.", f: F.maalebeger({ dl: 4 }) },
    { t: "Kommer det flere til bordet, må vi måle opp mer.\nDra i tallet på personer. Hva skjer med melet og melka når det blir åtte i stedet for fire?", f: F.sim("porsjoner", { n: 4, rett: "pannekaker" }, { bare: { rett: ["pannekaker"] }, avlesning: false }) },
    { t: "**Prøv på kjøkkenet:** I denne dippen får du brukt både dl, ss og ts!\nTåler du ikke melk? Bruk rømme laget av havre eller soya.", f: F.oppskrift({ tittel: "Oransje dipp", porsjoner: 4, tid: "5 min", bilde: F.mat("romme"), ting: [[2, "dl", "rømme"], [1, "ss", "ketchup"], [1, "ts", "karri"], ["", "", "grønnsaker å dyppe"]], utstyr: ["bolle", "skje", "desilitermål", "måleskjeer"], steg: ["Mål rømmen opp i bollen.", "Ha i ketchup og karri.", "Rør til dippen er oransje.", "Dypp gulrot, agurk og paprika."], bildesteg: [F.redskap("desilitermal"), F.redskap("spiseskje"), F.redskap("bolle"), F.mat("gulrot")], tips: "Smak med en ren skje. Vil du ha mer karri? Ta litt om gangen." }) }
  ],
  oppgave(n, r) {
    const les = () => { const halv = n > 3 && r.sjanse(.5), dl = r.hel(1, n < 2 ? 5 : halv ? 8 : 10) + (halv ? .5 : 0), hva = r.av([["melk", "#eef2f8"], ["vann", "#8fcbe9"], ["saft", "#e8707c"], ["juice", "#f6b445"], ["olje", "#ecd25a"]]), f = F.maalebeger({ dl, farge: hva[1] }); if (!halv) return { type: "tall", sp: `Hvor mye ${hva[0]} er det i litermålet?`, fig: f, svar: dl, enhet: "dl", hint: "Finn toppen av væsken. Hvilket tall står ved streken?", losning: `Væsken går opp til streken for **${dl} dl**.` }; const h = Math.floor(dl), v = [h + " ½ dl", h + " dl", h + 1 + " ½ dl", h + 2 + " dl"]; return { type: "valg", sp: `Hvor mye ${hva[0]} er det i litermålet?`, fig: f, svar: v[0], feil: v.slice(1), hint: "De korte strekene er halve desiliter.", losning: `Væsken står midt mellom ${h} og ${h + 1}. Det er **${h} ½ dl**.` }; };
    const hvilket = () => { const q = r.av(OPPSKR), x = r.av(q.ting.filter(y => y.m)), and = r.trekk(MAAL.filter(y => y[0] !== x.m && !(x.m === "dl" && y[0] === "l")), n < 2 ? 2 : 3), m = MAAL.find(y => y[0] === x.m), k = r.hel(1, 3); return { type: "valg", sp: `I oppskriften på ${q.navn} står det **${mengd(x)}** ${x.navn}. Hva måler du med?`, fig: tegn1(x.e, 130), svar: { f: tegn1(m[2], 100), t: MNAVN[m[0]] }, feil: and.map(y => ({ f: tegn1(y[2], 100), t: MNAVN[y[0]] })), hint: `Hvilket ord er **${x.m}** kort for?`, losning: `**${x.m}** er kort for **${m[1]}**.` }; };
    const kort = () => { const v = r.trekk(MAAL, n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: v.map(x => [`**${x[0]}**`, x[1]]), hint: "Se på den første bokstaven.", losning: v.map(x => `**${x[0]}** = ${x[1]}`).join("\n") }; };
    const stor = () => { const v = r.trekk(MAAL, n < 3 ? 3 : 4).sort((a, b) => b[3] - a[3]), ned = r.sjanse(.5), l = ned ? v : v.slice().reverse(); return { type: "rekke", sp: ned ? "Sett målene i rekkefølge. **Størst** først!" : "Sett målene i rekkefølge. **Minst** først!", svar: l.map(x => ({ f: tegn1(x[2], 100), t: x[1] })), hint: "Hvor mye får det plass til i hvert mål?", losning: `Fra ${ned ? "størst til minst" : "minst til størst"}: ${l.map(x => x[1]).join(", ")}.` }; };
    const mer = () => { const a = r.hel(n < 3 ? 3 : 5, 10), b = r.hel(1, a - 1), hva = r.av(["melk", "vann"]); return { type: "tall", sp: `Du skal ha **${a} dl** ${hva}. Så mye er det i målet nå. Hvor mange dl må du ha **i til**?`, fig: F.maalebeger({ dl: b, farge: hva === "melk" ? "#eef2f8" : "#8fcbe9" }), svar: a - b, enhet: "dl", hint: `Les av hvor mye det er. Tell videre til ${a}.`, losning: `Det er ${b} dl i målet. ${a} − ${b} = **${a - b} dl**.` }; };
    const lesO = () => { const q = r.av(OPPSKR), x = r.av(q.ting); return { type: "tall", sp: `Se på oppskriften på **${q.navn}**. Hvor ${x.m ? "mange **" + x.m + " " + x.navn + "**" : "mange **" + (x.navn === "eple" ? "epler" : x.navn) + "**"} skal vi ha?`, fig: ingr(q.ting.map(y => [mengd(y), y.navn, y.e])), svar: x.t, ...(x.m ? { enhet: x.m } : {}), hint: `Finn bildet av ${x.navn}. Hva står under?`, losning: `Under bildet står det **${linja(x)}**.` }; };
    const dobbel = () => { const q = r.av(OPPSKR), x = r.av(q.ting); return { type: "tall", sp: `Oppskriften på **${q.navn}** er til ${q.pers} personer. Vi skal lage til **${q.pers * 2}**.\nHvor mange **${x.m ? x.m + " " : ""}${x.navn === "eple" ? "epler" : x.navn}** trenger vi da?`, fig: ingr(q.ting.map(y => [mengd(y), y.navn, y.e])), svar: x.t * 2, ...(x.m ? { enhet: x.m } : {}), hint: `${q.pers * 2} er dobbelt så mange som ${q.pers}. Da må alt dobles.`, losning: `Dobbelt så mange personer trenger dobbelt så mye. ${x.t} + ${x.t} = **${x.t * 2}**.` }; };
    const tull = () => { const q = r.av(OPPSKR), t = r.av(q.tull), l = q.ting.map(x => x.navn === t.navn ? t : x); return { type: "valg", sp: `Noen har skrevet feil i oppskriften på **${q.navn}** til fire. Hvilken linje må være feil?`, fig: ingr(l.map(y => [mengd(y), y.navn, y.e])), valg: l.map(linja), svar: linja(t), hint: "Se for deg hvor mye det er av hver ting. Hva blir helt feil?", losning: `**${linja(t)}** kan ikke stemme. Det riktige er ${linja(q.ting.find(x => x.navn === t.navn))}.` }; };
    const veksle = () => { const s = r.sjanse(.5), a = r.hel(1, s ? 4 : 3); return s ? { type: "tall", sp: `1 ss er like mye som 3 ts. Hvor mange ts er **${a} ss**?`, fig: rad(Array.from({ length: a }, () => tegn1("u:spiseskje", 70))), svar: 3 * a, enhet: "ts", hint: "Ta 3 for hver spiseskje.", losning: `${Array(a).fill(3).join(" + ")} = **${3 * a} ts**.` } : { type: "tall", sp: `1 liter er 10 dl. Hvor mange dl er **${a === 1 ? "1 liter og 3 dl" : a + " liter"}**?`, fig: rad(Array.from({ length: a }, () => tegn1("u:litermal", 80))), svar: a === 1 ? 13 : 10 * a, enhet: "dl", hint: "Ta 10 for hver liter.", losning: a === 1 ? "10 + 3 = **13 dl**." : `${Array(a).fill(10).join(" + ")} = **${10 * a} dl**.` }; };
    return velg(r, [[n < 5 ? 3 : 2, les], [n < 3 ? 3 : 1, hvilket], [n < 3 ? 2 : 0, kort], [n < 4 ? 2 : 1, stor], [n > 1 ? 2 : 0, mer], [n < 4 ? 2 : 0, lesO], [n > 2 ? 2 : 0, dobbel], [n > 3 ? 3 : 0, tull], [n > 3 ? 2 : 0, veksle], [n > 1 ? 2 : 1, () => still(r.av(HVORMYE), n, r)], [2, () => still(r.av(vindu(MSP, n, .6)), n, r)], [1, () => stemmer(vindu(MPAA, n, .6), n, r)]]);
  },
  rask: (r, n) => { const k = r.hel(0, n < 3 ? 1 : 3); if (k < 2) { const x = r.av(MAAL), a = r.trekk(MAAL.filter(y => y !== x), 3); return k ? { q: x[0], svar: x[1], feil: a.map(y => y[1]) } : { q: x[1], svar: x[0], feil: a.map(y => y[0]) }; } if (k === 2) { const [a, b] = r.trekk(MAAL, 2).sort((x, y) => y[3] - x[3]); return { q: `Størst: ${a[0]} eller ${b[0]}?`.replace(/^(.*)$/, r.sjanse(.5) ? "$1" : `Størst: ${b[0]} eller ${a[0]}?`), svar: a[0], feil: [b[0], "like store"] }; } const x = r.av([["1 ss = ? ts", "3", ["2", "5", "10"]], ["1 l = ? dl", "10", ["3", "5", "100"]], ["½ l = ? dl", "5", ["2", "10", "3"]], ["2 ss = ? ts", "6", ["3", "4", "20"]], ["2 l = ? dl", "20", ["2", "12", "6"]], ["3 ts = ? ss", "1", ["3", "2", "9"]], ["10 dl = ? l", "1", ["10", "5", "100"]]]); return { q: x[0], svar: x[1], feil: x[2] }; }
});

// Teknikker: ordet ; redskapet ; det vi skal ; hva som skjer ; ligner på (brukes ikke som galt svar)
const TEK = linjer(`røre;u:sleiv;røre i gryta;Sleiva blander maten, så den ikke brenner seg.;visp slikkepott ose spiralvisp
rive;u:rivjern;rive en gulrot i strimler;Rivjernet har mange små, skarpe hull.;skreller
skrelle;u:skreller;ta skallet av en potet;Skrelleren tar bare av det ytterste.;gronnsakskniv
vispe;u:visp;vispe luft inn i eggene;Vispen lager små bobler, så røra blir lett.;handmikser sleiv spiralvisp
kjevle;u:kjevle;gjøre deigen flat;Vi ruller kjevlet fram og tilbake.;
mose;u:potetstapper;mose kokte poteter;Vi trykker til potetene blir helt myke.;stavmikser gaffel
sile;u:dorslag;helle vannet av pastaen;Vannet renner ut gjennom hullene. Pastaen blir igjen.;sil
presse;u:sitronpresse;få saften ut av en sitron;Vi trykker og vrir. Saften renner ned.;
øse;u:ose;helle suppe over i bollen;Øsa er dyp, så suppa blir liggende.;sleiv
pensle;u:pensel;smøre egg på bollene;Penselen legger på et tynt lag.;slikkepott
snu;u:stekespade;snu en pannekake;Stekespaden er flat og kan stikkes under.;tang slikkepott sleiv
skrape;u:slikkepott;få med all røra fra bollen;Slikkepotten er myk og bøyer seg etter bollen.;sleiv
skjære;u:gronnsakskniv;dele en agurk i skiver;Kniven er skarp. Bruk fjøl, og ha en voksen med deg.;skreller rivjern pizzahjul
måle;u:desilitermal;få akkurat 2 dl mel;Målet tar akkurat 1 dl. Fyll det to ganger.;litermal
veie;u:kjokkenvekt;finne ut hvor tungt smøret er;Vekta viser hvor mange gram det er.;`).map(l => { const [ord, u, skal, los, lik] = l.split(";").map(x => x.trim()); return { ord, u, skal, los, lik: lik ? lik.split(" ") : [] }; });
const KUTT = { skiver: "gulrota som er delt i **skiver**;Skiver er runde og flate.", staver: "gulrota som er delt i **staver**;Staver er lange, som en finger.", terninger: "gulrota som er delt i **terninger**;Terninger er små klosser.", strimler: "gulrota som er delt i **tynne strimler**;Strimler er tynne som fyrstikker.", finhakk: "gulrota som er **finhakket**;Finhakket er bitte små biter.", baater: "løken som er delt i **båter**;Båter ligner på små båter eller halvmåner." };
const TUNDEL = { tommel: "tommelen;Tommelen holder på den ene siden av eplet.", fingre: "fingrene;Fingrene holder på den andre siden av eplet.", tunnel: "tunnelen;Kniven går inn under hånda, som et tog i en tunnel.", flat: "den flate siden;Den flate siden ligger ned. Da triller ikke maten.", kniv: "kniven;Kniven deler maten under tunnelen." };
const TRYGT = del("Ha en voksen ved siden av når jeg bruker kniv|Legge eplet på fjøla før jeg deler det|Skrelle bort fra meg|Stoppe før fingrene når rivjernet|Legge den flate siden ned|Se på det jeg gjør|Legge kniven flatt når jeg er ferdig|Ha en våt klut under fjøla, så den står stille|Bære kniven med spissen ned|Bruke grytekluter når noe er varmt|La en voksen helle av det kokende vannet|Si fra når noe er varmt");
const FARLIG = del("Dele et eple i hånda|Løpe med kniven|Se på TV mens jeg river ost|Prøve å gripe en kniv som faller|Rive helt til fingrene treffer|Peke på noen med kniven|Skrelle mot tommelen|Legge kniven i såpevannet|Leke med rivjernet|Skjære på et bord som vipper|Kjenne på kokeplata med hånda|Stå på en stol som vakler");
const TREKKE = [["m:gulrot~Skyll gulrota", "u:skreller~Skrell den", "u:rivjern~Riv den i strimler", "r:rakost~Bland og server"], ["m:egg~Knekk eggene i bollen", "u:visp~Visp dem sammen", "u:stekepanne~Hell i den varme panna", "r:omelett~Server omeletten"], ["u:skreller~Skrell potetene", "u:kasserolle~Kok dem møre", "u:dorslag~Hell av vannet", "u:potetstapper~Mos dem", "r:potetmos~Server mosen"], ["m:banan~Skrell bananen", "u:bolle~Legg den i en bolle", "u:gaffel~Mos den med gaffelen", "m:grovbrod~Smør mosen på brød"], ["m:sitron~Del sitronen i to", "u:sitronpresse~Press ut saften", "u:sil~Sil bort steinene", "m:vann~Bland saften med vann"], ["m:eple~Skyll eplet", "u:skjaerefjol~Legg det på fjøla", "u:gronnsakskniv~Del det i båter", "u:tallerken~Legg båtene på et fat"], ["m:hvetemel~Strø mel på bordet", "u:kjevle~Kjevle ut deigen", "m:hvitost~Ha på saus og ost", "u:komfyr~Stek pizzaen", "u:pizzahjul~Del den i biter"]];
const TSP = spm(`Hva skjer når vi **visper** egg?;Det kommer luft inn;Egget blir hardt som stein|Skallet vokser ut igjen|Egget blir kaldt;Vispen lager små luftbobler. Røra blir lett.;Se etter boblene!;u:visp m:egg
Du skal skrelle en gulrot. Hvor legger du den?;På fjøla;På fanget=Fanget er mykt, og skrelleren kan gli.|Oppå glasset|Under haka;På fjøla ligger gulrota stødig.;Hvor ligger den stille?;m:gulrot u:skreller
Hvilken vei drar du skrelleren?;Bort fra meg;Mot fingrene mine=Da kan du skjære deg.|Rundt og rundt i ring|Rett opp i lufta;Da kommer ikke fingrene i veien.;Hvor er fingrene dine?;u:skreller
Hvorfor vasker vi gulrota før vi skreller den?;Da blir det ikke jord på maten;Da blir den mye lengre enn før|Da blir gulrota søtere å spise|Skrelleren trenger også litt vann;Skrelleren drar jorda inn på gulrota hvis den ikke er skylt.;Hva sitter på skallet?;m:gulrot
Hvorfor deler vi grønnsaker i like store biter?;Da blir de ferdige samtidig;Da blir de lettere å telle etterpå|Da smaker alle bitene akkurat likt|Da får vi flere farger;Små biter blir fort møre. Store biter trenger lengre tid.;Tenk på en liten og en stor bit i kokende vann.;s:kutt/3
Gulrotbiten er blitt liten, og fingrene er nær rivjernet. Hva gjør du?;Stopper og spiser biten;River fort ferdig=Rivjernet er skarpt. Ikke la fingrene komme borti.|Lukker øynene og river videre|River med den andre hånda;Den siste biten kan du bare spise!;Hva er viktigst, biten eller fingrene?;u:rivjern
Hva gjør vi når noe koker, så det ikke brenner seg?;Rører i det;Synger for det|Ser en annen vei|Skrur på mer varme;Når vi rører, ligger ikke maten stille på den varme bunnen.;Hva bruker vi sleiva til?;u:sleiv
Hvorfor er slikkepotten myk?;Da følger den kanten på bollen;Da er den god å tygge på etterpå|Da flyter den når vi vasker opp|Den skal ligne på en liten pute;Den myke kanten får med seg nesten all røra.;Se på formen til bollen.;u:slikkepott
Du skal bruke kniv for første gang. Hvem er med?;En voksen;Ingen|En katt|En yngre bror;En voksen viser deg hvordan du holder kniven trygt.;Hvem kan vise deg det?;u:gronnsakskniv
@ skal dele et rundt eple. Hva er lurt å gjøre først?;Be en voksen dele det i to;Holde det i lufta og skjære fort|Trille det bortover bordet|Skjære mens det ruller;Når eplet er delt, kan den flate siden ligge ned. Da ligger det stille.;Hva gjør at eplet triller?;m:eple
@ har ikke potetstapper. Hva kan mose en banan like godt?;u:gaffel;u:glass|u:serviett|u:kjoleskap;En moden banan er myk. En gaffel er nok.;Hva finnes i bestikkskuffen?;m:banan
Hva skjer når du elter en deig med hendene?;Den blir glatt og seig;Den blir til suppe|Den blir hard som stein|Den blir grønn;Når vi elter, blir melet og vannet til en deig som henger sammen.;Kjenn på en deig!;🤲
@ får klumper i vaffelrøra. Hva hjelper?;u:visp;u:kjevle|u:skreller|u:tang;Vispen slår klumpene i stykker.;Hva kan røre fort?;r:vafler
Hva skal vi gjøre før vi sier «Alt er ferdig»?;Vaske opp og rydde;Slå av lyset og gå ut|Gjemme redskapen i en skuff|Skru på ovnen;Et ryddig kjøkken er klart til neste gang.;Hvordan ser kjøkkenet ut?;u:oppvaskkost`);
const TPAA = paast(`+Vi bruker rivjern til å rive ost.
-Vi skreller poteter med en øse.=Vi skreller poteter med en skreller.
+Kjevlet gjør deigen flat.
-Vispen gjør deigen flat.=Kjevlet gjør deigen flat. Vispen lager bobler.
+Vi deler mat på en skjærefjøl.
-Vi kan dele eplet mens vi holder det i hånda.=Eplet skal ligge på fjøla.
+Vi skreller bort fra oss.
-Vi river til fingrene treffer rivjernet.=Vi stopper i god tid før fingrene.
+Små biter blir fortere møre enn store.
-En kniv som faller, skal vi gripe.=Vi flytter oss og lar kniven falle.
+Den flate siden skal ligge ned når vi skjærer.
-Et dørslag har ingen hull.=Dørslaget har mange hull, så vannet renner ut.`);
ferdighet({
  id: "mh2-teknikker", fag: "mathelse", trinn: 2, kap: K2, navn: "Røre, skrelle, rive, dele", ikon: "🥕", om: "Lær kokkens triks, og gjør dem trygt.",
  forklar: () => [
    { t: "En kokk kan mange triks. Vi kaller dem **teknikker**.\nMed sleiva **rører** vi, så maten ikke brenner seg. Med vispen **visper** vi inn luft. Se etter boblene!", f: medTekst([["u:sleiv", "røre"], ["u:visp", "vispe"], ["u:skreller", "skrelle"], ["u:rivjern", "rive"]], 82) },
    { t: "Når vi **skreller**, ligger gulrota på fjøla. Dra skrelleren **bort fra deg**. Snu gulrota litt, og dra igjen.\nHvorfor bort fra deg? Da er ikke fingrene i veien.", f: rad([F.redskap("skreller", { b: 110 }), F.mat("gulrot", { b: 130 }), F.redskap("skjaerefjol", { b: 110 })]) },
    { t: "Et **rivjern** har mange små, skarpe hull. Hold godt i toppen, og dra gulrota nedover.\n**Stopp** når biten er liten. Den siste biten kan du spise!", f: rad([F.redskap("rivjern", { b: 130 }), F.bildesteg("kutt", 4, { b: 150, alt: "Tynne strimler av gulrot" })]) },
    { t: "Når vi **deler** mat med kniv, er en voksen med. Lag en **tunnel** med hånda, og la kniven kjøre inn under.\nTrykk på bildet og se hvordan!", f: F.bilde("tunnelgrep", { utforsk: { tommel: ["tommelen", "Den holder på den ene siden."], fingre: ["fingrene", "De holder på den andre siden."], tunnel: ["tunnelen", "Kniven går inn under hånda, som et tog."], flat: ["flat side ned", "Da ligger maten stille og triller ikke."], kniv: ["kniven", "Dra den rolig mot deg."] } }) },
    { t: "Vi kan dele den samme gulrota på mange måter. Trykk på bitene!\nLike store biter blir ferdige samtidig. Små biter blir fortere møre enn store.", f: F.bilde("kutt", { utforsk: { skiver: ["skiver", "Runde og flate."], staver: ["staver", "Lange, som en finger. Fine til dipp."], terninger: ["terninger", "Små klosser. Fine i suppe."], strimler: ["strimler", "Tynne som fyrstikker. Fine i råkost."], finhakk: ["finhakket", "Bitte små biter."], baater: ["båter", "Her er det en rødløk."] } }) },
    { t: "**Prøv på kjøkkenet:** I råkost får du både skrelle, rive og presse!\nEn voksen er med når dere bruker rivjern og kniv.", f: F.oppskrift({ tittel: "Råkost", porsjoner: 4, tid: "15 min", voksen: true, bilde: F.rett("rakost"), ting: [[4, "", "gulrøtter"], [1, "", "eple"], ["½", "", "sitron"], [2, "ss", "rosiner"]], utstyr: ["skreller", "rivjern", "sitronpresse", "bolle"], steg: ["Skyll gulrøttene og eplet.", "Skrell gulrøttene.", "Riv gulrøttene og eplet.", "Press sitronen over.", "Bland inn rosinene. Ferdig!"], bildesteg: [F.mat("gulrot"), F.redskap("skreller"), F.redskap("rivjern"), F.redskap("sitronpresse"), F.redskap("bolle")], tips: "Sitronen gjør at eplet ikke blir brunt. Liker du ikke rosiner? Bruk biter av appelsin." }) }
  ],
  oppgave(n, r) {
    const andre = (q, m) => r.trekk(TEK.filter(x => x !== q && !q.lik.includes(x.u.slice(2)) && !x.lik.includes(q.u.slice(2))), m);
    const hva = () => { const q = r.av(vindu(TEK, n, .7)); return { type: "valg", sp: `Vi skal **${q.skal}**. Hva bruker vi?`, svar: val(q.u), feil: andre(q, n < 3 ? 2 : 3).map(x => val(x.u)), hint: "Tenk på hva hvert redskap kan gjøre.", losning: `Vi bruker **${ordet(q.u)}**. ${q.los}` }; };
    const verb = () => { const q = r.av(vindu(TEK, n, .7)); return { type: "valg", sp: "Hva gjør vi med dette redskapet?", fig: tegn1(q.u, 150), svar: `Vi ${tid(q.ord)}`, feil: andre(q, n < 3 ? 2 : 3).map(x => `Vi ${tid(x.ord)}`), hint: "Se på formen. Er den skarp, flat, hul eller myk?", losning: `Dette heter **${ordet(q.u)}**. ${q.los}` }; }, tid = v => ({ røre: "rører", rive: "river", skrelle: "skreller", vispe: "visper", kjevle: "kjevler", mose: "moser", sile: "siler", presse: "presser", øse: "øser", pensle: "pensler", snu: "snur", skrape: "skraper", skjære: "skjærer", måle: "måler", veie: "veier" })[v];
    const par = () => { const v = []; for (const x of r.bland(TEK.filter(x => ordet(x.u) !== x.ord && ordet(x.u).slice(0, 4) !== x.ord.slice(0, 4)))) if (v.length < (n < 3 ? 3 : 4) && !v.some(y => y.lik.includes(x.u.slice(2)) || x.lik.includes(y.u.slice(2)))) v.push(x); return { type: "par", sp: "Hva hører sammen?", par: v.map(x => [val(x.u, 84), x.ord]), stille: true, hint: "Start med det redskapet du kjenner best.", losning: v.map(x => `**${stor1(x.ord)}:** ${ordet(x.u)}`).join("\n") }; };
    const kutt = () => { const k = Object.keys(KUTT), i = r.hel(0, n < 3 ? 2 : 5), navn = ["skiver", "staver", "terninger", "strimler", "bitte små biter", "båter"]; return { type: "valg", sp: "Hva har kokken laget?", fig: tegn1("s:kutt/" + (i + 1), 190), svar: stor1(navn[i]), feil: r.trekk(navn.filter((_, j) => j !== i && j < (n < 3 ? 3 : 6)), n < 3 ? 2 : 3).map(stor1), hint: "Er bitene runde, lange, firkantede eller bitte små?", losning: `Det er **${navn[i]}**. ${KUTT[k[i]].split(";")[1]}` }; };
    const kuttTr = () => trykk("kutt", KUTT, r, { hint: "Se på formen på bitene.", bare: n < 2 ? ["skiver", "staver", "terninger"] : undefined });
    const tun = () => trykk("tunnelgrep", TUNDEL, r, { hint: "Se på hånda og kniven. Hva holder, og hva deler?" });
    const trygt = () => sort("Er det trygt, eller er det ikke trygt?", ["👍 Trygt", "⚠️ Ikke trygt"], [vindu(TRYGT, n, .6), vindu(FARLIG, n, .6)], n, r, "Hvor er fingrene? Ligger maten stille?");
    const steg = () => rekke("Hva gjør vi **først**, og hva gjør vi etterpå?", r.av(n < 3 ? TREKKE.slice(0, 4) : TREKKE), n < 2 ? 3 : n < 4 ? 4 : 5, r, "Hva må være gjort før du kan gjøre det neste?");
    return velg(r, [[n < 4 ? 4 : 2, hva], [n < 3 ? 2 : 1, verb], [2, par], [2, kutt], [2, kuttTr], [n > 1 ? 1.5 : 0, tun], [n > 1 ? 3 : 1, trygt], [n > 1 ? 3 : 1, steg], [n > 1 ? 4 : 2, () => still(r.av(vindu(TSP, n, .65)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(TPAA, n, .7), n, r)]]);
  },
  rask: r => { const T1 = TEK.filter(x => !["skjære", "måle"].includes(x.ord)), q = r.av(T1), a = r.trekk(T1.filter(x => x !== q && !q.lik.includes(x.u.slice(2)) && !x.lik.includes(q.u.slice(2))), 3); return r.sjanse(.5) ? { q: ordet(q.u), svar: q.ord, feil: a.map(x => x.ord) } : { q: `Å ${q.ord}`, svar: ordet(q.u), feil: a.map(x => ordet(x.u)) }; }
});

// Bildeoppskrifter: retten og stegene i den eneste rekkefølgen som går
const BO = [["brødskive med ost", "r:brodskiver", ["m:grovbrod~Skjær en skive brød", "m:margarin~Smør på margarin", "m:hvitost~Legg på ost", "m:paprika~Pynt med paprika på toppen"]],
  ["havregrøt", "r:havregrot", ["s:grotsteg/1~Mål opp havregryn", "s:grotsteg/2~Hell i vann", "s:grotsteg/3~Kok opp", "s:grotsteg/4~Rør i fem minutter", "s:grotsteg/6~Ha på bær og spis"]],
  ["pannekaker", "r:pannekaker", ["s:pannekakesteg/1~Visp mel og melk", "s:pannekakesteg/2~Visp inn eggene", "s:pannekakesteg/3~La røra hvile", "s:pannekakesteg/4~Hell røre i panna", "s:pannekakesteg/5~Snu pannekaka", "s:pannekakesteg/6~Server"]],
  ["smoothie", "r:smoothie", ["m:banan~Skrell bananen", "u:miksebolle~Ha banan, bær og yoghurt i bollen", "u:stavmikser~Miks til det er glatt", "u:glass~Hell i glass"]],
  ["kokt egg", "m:koktegg", ["u:kasserolle~Kok opp vannet", "m:egg~Legg eggene i det kokende vannet", "u:minuttur~Vent til klokka ringer", "💧~Skyll eggene i kaldt vann", "m:koktegg~Skrell og spis"]],
  ["grønnsaksuppe", "r:suppe", ["s:suppesteg/1~Del grønnsakene", "s:suppesteg/2~Stek løken myk", "s:suppesteg/3~Hell i vann og grønnsaker", "s:suppesteg/4~La suppa koke", "s:suppesteg/6~Server med brød"]],
  ["pasta", "r:pasta", ["u:kasserolle~Kok opp vannet", "m:pasta~Ha pastaen i det kokende vannet", "u:minuttur~Vent til den er myk", "u:dorslag~Hell av vannet", "r:pasta~Ha på saus og spis"]],
  ["pizza", "r:pizza", ["u:kjevle~Kjevle ut deigen", "m:tomat~Smør på tomatsaus", "m:hvitost~Strø ost over sausen", "u:komfyr~Stek i ovnen", "u:pizzahjul~Del pizzaen i biter"]],
  ["vafler", "r:vafler", ["u:visp~Visp sammen røra", "u:ose~Hell røre i det varme jernet", "u:vaffeljern~Lukk jernet og stek", "r:vafler~Ta ut vaffelen og spis"]],
  ["kake", "🎂", ["s:kakesteg/1~Pisk egg og sukker", "s:kakesteg/2~Sikt i mel", "s:kakesteg/3~Vend forsiktig", "s:kakesteg/4~Hell røra i formen", "s:kakesteg/5~Stek kaken", "s:kakesteg/6~Pynt kaken"]],
  ["boller", "r:boller", ["s:deigsteg/1~Bland deigen", "s:deigsteg/2~Elt deigen", "s:deigsteg/3~La deigen heve", "s:deigsteg/4~Form boller", "s:deigsteg/6~Stek bollene"]]];
// Hva trenger vi? Rett ; dette trenger vi ; dette trenger vi ikke
const TRENGER = linjer(`pannekaker;r:pannekaker;m:hvetemel m:melk m:egg;m:tomat m:torsk m:agurk m:lok m:ketchup
havregrøt;r:havregrot;m:havregryn m:vann m:salt;m:polse m:sennep m:tomat m:laks m:ris
pizza;r:pizza;m:hvetemel m:tomat m:hvitost;m:banan m:havregryn m:drue m:sjokolade m:te
smoothie;r:smoothie;m:banan m:yoghurt m:blabaer;m:potet m:lok m:kjottdeig m:pasta m:egg
fruktsalat;r:fruktsalat;m:eple m:banan m:drue;m:salt m:lok m:gulrot m:hvetemel m:laks
vafler;r:vafler;m:hvetemel m:egg m:melk;m:agurk m:reke m:hvitlok m:sopp m:ris
råkost;r:rakost;m:gulrot m:eple m:sitron;m:sjokolade m:pasta m:egg m:laks m:hvetemel
omelett;r:omelett;m:egg m:melk m:salt;m:drue m:havregryn m:kakao m:jordbaer m:te
fiskesuppe;r:fiskesuppe;m:torsk m:gulrot m:flote;m:banan m:sjokolade m:syltetoy m:knekkebrod m:jordbaer
potetmos;r:potetmos;m:potet m:melk m:smor;m:blabaer m:pasta m:drue m:kakao m:agurk
taco;r:taco;m:tortilla m:kjottdeig m:mais;m:havregryn m:banan m:kakao m:te m:syltetoy
hummus;r:hummus;m:kikerter m:sitron m:olivenolje;m:melk m:egg m:pasta m:jordbaer m:kjottdeig
pasta med tomatsaus;r:pasta;m:pasta m:tomat m:lok;m:banan m:kakao m:drue m:havregryn m:yoghurt`).map(l => { const [navn, e, ja, nei] = l.split(";"); return { navn, e, ja: ja.split(" "), nei: nei.split(" ") }; });
const SELV = del("Skylle druer|Måle opp mel|Røre sammen røra|Dekke bordet|Skrelle en banan|Smøre en brødskive|Strø bær på grøten|Finne fram ingrediensene|Vaske hendene|Lese hva neste steg er|Tørke av bordet|Hente melk i kjøleskapet");
const MEDV = del("Skjære med en skarp kniv|Slå på stekeovnen|Helle av kokende vann|Steke pannekaker|Ta kaken ut av ovnen|Bruke stavmikseren|Løfte en varm kjele|Steke egg i panna|Røre i gryta som koker|Åpne en hermetikkboks med skarp kant");
const OSP = spm(`Hva er en oppskrift?;Noe som viser hvordan vi lager mat;En liste over hvem som skal spise i dag|Et navn på en skarp kniv|En sang om mat;Oppskriften sier hva vi trenger, og hva vi gjør.;Hva hjelper den deg med?;📖
Hva gjør du **aller først** med en oppskrift?;Ser på hele;Slår på ovnen med en gang=Vent litt! Først må du vite hva du skal gjøre.|Knekker eggene|Dekker på bordet;Da vet du hva du trenger, og hva som skal skje.;Hva må du vite før du begynner?;📖
Hvorfor finner vi fram alt før vi begynner?;Da slipper vi å lete underveis;Da blir maten mye billigere å lage|Da kan vi gjemme alt sammen igjen|Da blir bordet tyngre;Mens du leter etter egg, kan maten bli brent.;Hva skjer i panna mens du leter?;m:egg m:melk m:hvetemel
Oppskriften på pannekaker sier at røra skal hvile. Hva skjer da?;Melet suger opp melka;Røra sovner og snorker litt|Egget kryper inn i skallet igjen|Røra blir til brød;Etter en liten hvil blir røra tykkere, og pannekakene holder bedre sammen.;Melet er tørt. Hva gjør det med melka?;s:pannekakesteg/3
Hvem er med når ovnen eller kokeplata er på?;En voksen;Bare bamsen|Ingen|Naboens katt;Ovnen og plata blir veldig varme. Da er en voksen med.;Hvem kan hjelpe hvis noe blir for varmt?;u:komfyr
Hva er lurt å gjøre før du begynner å lage mat?;Vaske hendene;Spise all pålegget|Skru av lyset|Ta på votter;Rene hender hører til i hver eneste oppskrift.;Hva har du på fingrene?;u:sape
Det står «4 porsjoner» i oppskriften. Hva betyr det?;Maten passer til fire;Du skal spise fire ganger|Det tar fire dager|Du trenger fire kjeler;Fire personer kan spise seg mette.;Hvor mange tallerkener dekker du på?;u:tallerken
Det står «10 min» i oppskriften. Hva forteller det?;Hvor lang tid det tar;Hvor mange egg vi skal ha|Hvor mange som spiser|Hvor varm ovnen er;min er kort for minutter.;Hva måler vi i minutter?;u:minuttur
@ glemmer bakepulveret i kaken. Hva skjer?;Kaken blir flat;Kaken blir blå|Kaken blir for salt|Kaken blir til is;Bakepulver lager bobler. Uten bobler løfter ikke kaken seg.;Hva gjør boblene med kaken?;m:bakepulver
@ glemmer eggene i pannekakene. Hva skjer lett?;De ramler fra hverandre;De blir til vafler i stedet|De blir helt grønne i midten|De koker over;Egget holder pannekaka sammen når den blir varm.;Hva gjør egget når det blir stekt?;r:pannekaker
@ heller røra i panna før den er varm. Hva skjer?;Pannekaka setter seg fast;Pannekaka hopper opp av panna|Panna blir mye større enn før|Røra blir til vann;I en varm panne stivner røra fort, og den slipper lettere.;Hvorfor venter vi til panna er varm?;s:pannekakesteg/4
@ steker kaken i fem minutter i stedet for tretti. Hvordan blir den?;Rå i midten;Svart og hard=Det skjer når den står for lenge.|Akkurat passe|Full av hull;Varmen må få tid til å nå helt inn.;Når varmen fram på fem minutter?;s:kakesteg/5
@ mangler melk til havregrøten. Hva kan brukes i stedet?;m:vann;m:ketchup|m:brus|m:eddik;Mange koker grøt på vann. Det går helt fint!;Hva er vått og smaker mildt?;r:havregrot
@ tåler ikke egg. Hvilken mat kan @ lage?;r:fruktsalat;r:omelett=Omelett er laget av egg.|m:koktegg|r:eggerore;Fruktsalat er bare frukt og bær.;Hvilken er uten egg?;
Pastaen er kokt. Hva gjør en voksen nå?;Heller av vannet;Har i mer salt|Setter kjelen i fryseren|Heller vannet i glass;Vannet er kokende varmt. Derfor er det en voksen som heller.;Hva skal ikke være med på tallerkenen?;u:dorslag r:pasta
Kjøkkenet er fullt av mel, og maten er ferdig. Hva hører også med?;Å rydde og vaske opp;Å lage mer rot|Å slå på ovnen igjen|Å gjemme bollen;Å rydde er det siste steget i alle oppskrifter.;Hva gjør vi til slutt?;u:oppvaskkost u:bakebolle`);
const OPAA = paast(`+Vi ser på hele oppskriften før vi begynner.
-Vi kan ta stegene i den rekkefølgen vi vil.=Stegene må komme i riktig rekkefølge.
+Vi finner fram alt vi trenger, først.
-Vi vasker hendene bare etter at maten er ferdig.=Vi vasker hendene før vi begynner.
+«4 porsjoner» betyr at maten passer til fire.
-Barn steker alene på varm plate.=En voksen er med når plata er varm.
+En bildeoppskrift viser hva vi skal gjøre.
-Når maten er ferdig, lar vi rotet ligge.=Vi rydder og vasker opp til slutt.
+Røra til pannekaker blir bedre når den får hvile.
-Kaken er ferdig når den er rå i midten.=Kaken må stekes helt inn til midten.
+Vi kan bytte ut noe vi ikke tåler.
-«10 min» betyr 10 egg.=min er kort for minutter.`);
ferdighet({
  id: "mh2-bildeoppskrift", fag: "mathelse", trinn: 2, kap: K2, navn: "Følg bildeoppskriften", ikon: "📖", om: "Finn fram, følg bildene og lag maten steg for steg.",
  forklar: () => [
    { t: "Vil du lage pannekaker? Da trenger du en **oppskrift**.\nDen forteller hva du trenger, og hva du skal gjøre. En **bildeoppskrift** viser det med bilder.", f: rad([F.rett("pannekaker", { b: 190 }), em("📖", 60, 90)]) },
    { t: "**Før du begynner:** Se på alle bildene. Vask hendene. Finn fram alt.\nHvorfor? Da slipper du å lete etter egg mens panna blir for varm.", f: medTekst([["📖", "se"], ["u:sape", "vask"], ["m:egg", "finn fram"]], 92) },
    { t: "Så tar vi ett steg om gangen, i **riktig rekkefølge**. Trykk på bildene i tur og orden!\nHva hadde skjedd hvis vi stekte pannekakene først og hadde i eggene etterpå?", f: F.bilde("pannekakesteg", { utforsk: stegtekst("pannekakesteg", ["Visp mel og melk til røra er glatt.", "Ha i eggene. De holder pannekaka sammen.", "Røra må hvile. Melet suger opp melka.", "Nå er en voksen med. Hell røre i den varme panna.", "Snu når kanten er tørr.", "Ha på bær eller syltetøy. Smak!"]) }) },
    { t: "Her er en ordentlig bildeoppskrift på **havregrøt** til to. Les den sammen med noen.\nTåler du ikke gluten? Kjøp havregryn der det står «glutenfri».", f: F.oppskrift({ tittel: "Havregrøt", porsjoner: 2, tid: "10 min", voksen: "ved komfyren", bilde: F.rett("havregrot"), ting: [[2, "dl", "havregryn"], [6, "dl", "vann eller melk"], ["", "", "en klype salt"], ["", "", "bær, banan eller kanel"]], utstyr: ["kjele", "sleiv", "desilitermål"], steg: ["Mål opp havregryn i kjelen.", "Hell i vann eller melk.", "Kok opp. En voksen er med.", "Skru ned, og rør i fem minutter.", "Ha i saltet, og smak.", "Ha på bær og spis!"], bildesteg: F.bildesteg("grotsteg"), tips: "Blir grøten for tykk, kan du ha i litt mer vann." }) },
    { t: "**Prøv selv:** Lag din egen bildeoppskrift! Velg noe enkelt, for eksempel en brødskive med ost.\nTegn fire ruter, og sett tall på dem. Klarer noen andre å følge den?", f: medTekst([["m:grovbrod", "1"], ["m:margarin", "2"], ["m:hvitost", "3"], ["m:paprika", "4"]], 78) }
  ],
  oppgave(n, r) {
    const steg = () => { const q = r.av(n < 2 ? BO.slice(0, 5) : n < 4 ? BO.slice(0, 9) : BO); return rekke(`Vi lager **${q[0]}**. Sett bildene i riktig rekkefølge.`, q[2], n < 2 ? 3 : n < 4 ? 4 : 6, r, "Hva må være gjort før det neste kan skje?"); };
    const neste = () => { if (n > 3 && r.sjanse(.6)) { const q = r.av(BO), l = q[2], i = r.hel(1, l.length - 1); return { type: "valg", sp: `Vi lager **${q[0]}**. Nå skal vi gjøre dette: ${ren(l[i])}. Hva gjorde vi **rett før**?`, fig: tegn1(l[i].split("~")[0], 160), svar: val(l[i - 1], 100), feil: r.trekk(l.filter((_, j) => j !== i && j !== i - 1), 3).map(x => val(x, 100)), hint: "Gå gjennom oppskriften fra starten i tankene.", losning: `Rett før «${ren(l[i])}» kommer **«${ren(l[i - 1])}»**.` }; } const q = r.av(BO), i = r.hel(0, q[2].length - 2), l = q[2], feil = l.filter((_, j) => j < i || j > i + 1); return { type: "valg", sp: `Vi lager **${q[0]}**. Nå har vi gjort dette: ${ren(l[i])}. Hva er **neste** steg?`, fig: tegn1(l[i].split("~")[0], 160), svar: val(l[i + 1], 100), feil: r.trekk(feil, 2).map(x => val(x, 100)), hint: "Se for deg maten. Hva kan vi gjøre nå?", losning: `Etter «${ren(l[i])}» kommer **«${ren(l[i + 1])}»**.` }; };
    const tidlig = () => { const q = r.av(BO), l = q[2], i = r.hel(2, Math.min(4, l.length - 1)), v = l.slice(0, i); v.splice(r.hel(0, i - 2), 0, l[i]); return { type: "valg", sp: `Her er det noe rart! Vi skal lage **${q[0]}**. Hvilket steg kommer **for tidlig**?`, fig: rad(v.map((x, k) => `${tegn1(x.split("~")[0], v.length > 3 ? 84 : 100)}<div style="font-weight:800">${k + 1}</div>`)), svar: ren(l[i]), feil: r.trekk(l.slice(0, i), 3).map(ren), hint: "Ta ett bilde om gangen. Kan vi gjøre det nå, eller mangler det noe først?", losning: `**«${ren(l[i])}»** kommer for tidlig. Først må vi gjøre dette: «${ren(l[i - 1])}».` }; };
    const mangler = () => { const q = r.av(TRENGER), v = r.bland(q.ja), x = v[0]; return { type: "valg", sp: `Vi skal lage **${q.navn}**. Dette har vi funnet fram. Hva **mangler** vi?`, fig: rad([...v.slice(1).map(y => tegn1(y, 92)), em("❓", 50, 80)]), svar: val(x), feil: r.trekk(q.nei, n < 3 ? 2 : 3).map(y => val(y)), hint: `Tenk på hvordan ${q.navn} smaker og ser ut.`, losning: `Til ${q.navn} trenger vi blant annet ${og(q.ja.map(uten))}. Her manglet **${uten(x)}**.` }; };
    const trenger = () => { const q = r.av(TRENGER); return { ...sort(`Vi skal lage **${q.navn}**. Hva trenger vi?`, ["✅ Trenger vi", "❌ Trenger vi ikke"], [q.ja, q.nei], Math.max(n, 2), r, "Lukk øynene og se for deg retten. Hva er i den?"), fig: tegn1(q.e, 150) }; };
    const hvem = () => sort("Hva kan du gjøre selv, og når må en voksen være med?", ["🙂 Selv", "🧑‍🍳 Med en voksen"], [SELV, MEDV], n, r, "Er det skarpt eller veldig varmt?", "Skarpe kniver, varme ting og maskiner bruker vi sammen med en voksen.");
    return velg(r, [[4, steg], [n > 1 ? 3 : 1, neste], [n > 2 ? 3 : 0, tidlig], [n < 4 ? 3 : 1.5, mangler], [2, trenger], [2, hvem], [n > 1 ? 4 : 2, () => still(r.av(vindu(OSP, n, .65)), n, r)], [1.5, () => stemmer(vindu(OPAA, n, .7), n, r)]]);
  }
});
/* ---------- Kapittel 3: Smak og gode måltider ---------- */
const K3 = "Smak og gode måltider";
const SOTT = del("m:banan|m:honning|m:sukker|m:drue|m:vannmelon|m:syltetoy|m:fersken|m:melon"), SURT = del("m:sitron|m:lime|m:eddik|m:rips"), SALT = del("m:spekeskinke|m:bacon|m:kaviar|m:fetaost|🥨~saltkringle"), BITTERT = del("m:kakao~kakao uten sukker|☕~kaffe|m:te~sterk te");
// Gjett maten: det vi kjenner ; svaret ; gale svar (bilder) ; forklaring
const GJETT = linjer(`Den er lang og myk. Den smaker søtt.;m:banan;m:gulrot m:sitron m:knekkebrod;Bananen er lang, myk og søt.
Den er så sur at øynene knipes igjen.;m:sitron;m:banan m:honning m:brunost;Sitronen er veldig sur.
Det knaser når du tygger. Den er oransje og litt søt.;m:gulrot;m:banan m:hvitost m:loff;Rå gulrot knaser. Den er litt søt også.
Den renner sakte og er veldig søt. Bier har laget den.;m:honning;m:melk m:eddik m:rapsolje;Honning er tykk og søt.
Den er kjølig, sprø og full av vann. Den smaker mildt.;m:agurk;m:brunost m:sjokolade m:loff;Agurk er nesten bare vann. Derfor er den kjølig og sprø.
Det er tynt og tørt. Det sier **knekk** når du biter.;m:knekkebrod;m:loff m:yoghurt m:banan;Du kan høre at det er sprøtt!
Den er liten og blå. Tunga kan bli blå også.;m:blabaer;m:jordbaer m:erter m:drue;Fargen i blåbær setter seg på tunga.
Den lukter skarpt. Øynene kan renne når du deler den.;m:lok;m:eple m:potet m:agurk;Løken slipper ut en gass som svir i øynene.
Den er rød med små, gule prikker utenpå. Den smaker søtt.;m:jordbaer;m:tomat m:eple m:kirsebaer;Jordbæret har de små frøene utenpå.
Den er kremete og litt syrlig. Du trenger en skje.;m:yoghurt;m:knekkebrod m:gulrot m:hvitost;Yoghurt er myk og litt syrlig, for den er laget med snille bakterier.
Den er brun, søt og smelter i munnen.;m:sjokolade;m:grovbrod m:potet m:kjottdeig;Sjokolade smelter når den blir varm som munnen.
Den er rosa inni, med grønt skall. Saften renner!;m:vannmelon;m:tomat m:squash m:laks;Vannmelon er saftig, for det meste er vann.
Den er rund og grønn. Mange av dem bor i en belg.;m:erter;m:drue m:salat m:lime;Ertene ligger på rad inni belgen.
Den lukter varmt og godt. Vi har den på boller og grøt.;m:kanel;m:salt m:pepper m:sukker;Kanel er bark fra et tre.
Den er gul, stiv og salt. Vi legger skiver av den på brødet.;m:hvitost;m:banan m:smor m:sitron;Osten er laget av melk, og den har litt salt i seg.`).map(l => { const [t, svar, feil, los] = l.split(";"); return { t, svar, feil: feil.split(" "), los }; });
const VENNLIG = del("«Det smaker nytt for meg.»|«Nei takk, jeg er mett.»|«Kan jeg få en liten smak?»|«Denne er ikke min favoritt.»|«Takk for maten!»|«Hva er det i denne?»|«Så god lukt det er her!»|«Jeg liker best den andre.»|«Kan du lære meg å lage den?»|«Jeg prøver kanskje en annen gang.»");
const UVENNLIG = del("«Æsj, så ekkelt!»|«Den maten ser rar ut!»|«Du må like det, alle liker det!»|«Den lukter stygt, matpakka di!»|«Bare babyer liker det der.»|«Hvordan kan du spise sånt?»|«Spis opp, ellers er du dum!»|«Ingen liker den maten.»|«Bæ, den er brun!»");
const SMSP = spm(`Hva kjenner vi smaken med?;👅 Tunga;👂 Øret|👣 Tærne|✋ Hånda;På tunga er det tusenvis av små smaksløker.;Hva stikker du ut når du slikker på en is?;
Hvilken del av ansiktet hjelper tunga mest når vi smaker?;👃 Nesa;👂 Øret=Øret hører at det knaser, men nesa hjelper mest med smaken.|👁️ Øyet|Panna;Mye av det vi kaller smak, er egentlig lukt.;Hva skjer med smaken når du er forkjølet?;
@ er forkjølet og tett i nesa. Hvordan smaker maten?;Svakere enn vanlig;Mye sterkere enn ellers|Bare salt|Som såpe;Når nesa er tett, kommer ikke lukten fram. Da smaker maten mindre.;Hva hjelper tunga når vi smaker?;🤧
Hold for nesa og tygg en bit eple. Slipp nesa. Hva merker du?;Smaken blir sterkere;Eplet blir varmt|Eplet blir til en pære|Smaken forsvinner helt;Lukten slipper fram til nesa igjen. Prøv selv!;Hva slipper fram når du slipper nesa?;m:eple 👃
@ synes rosenkål er bittert. Vennen synes den er god. Hvem har rett?;Begge to;Bare @=Vi kjenner smaken på hver vår måte.|Bare vennen|Ingen av dem;Vi har ulike tunger. Det som er bittert for én, kan være mildt for en annen.;Kan to smake det samme og kjenne det ulikt?;m:rosenkal
Hvorfor smaker vi ulikt?;Kroppene våre er ulike;Noen har finere skjeer enn andre|Noen har mat fra et annet kjøkken|Alle smaker helt likt;Noen kjenner bitter smak sterkere enn andre. Slik er vi født.;Er alle tunger helt like?;👅
@ likte ikke spinat i fjor. Kan @ like det nå?;Ja, smaken kan endre seg;Nei, det er bestemt for alltid|Ja, men bare på en onsdag|Nei, spinat smaker aldri noe;Vi kan bli vant til nye smaker. Noen trenger å smake mange ganger, og noe liker vi kanskje aldri. Det er greit!;Har du begynt å like noe nytt?;m:spinat
Hva er lurt når du smaker på noe nytt?;Ta en liten bit;Ta så mye du klarer|Lukke munnen og si æsj|Kaste det under bordet;En liten bit er nok. Så kjenner du etter.;Hvor mye trenger du for å kjenne smaken?;u:gaffel
@ vil ikke smake på fisken i dag. Hva er greit å si?;«Det er helt i orden.»;«Nå må du svelge den!»=Vi presser ingen til å smake.|«Så barnslig du er!»|«Da får du aldri mat igjen!»;Vi bestemmer selv hva vi vil putte i munnen. Kanskje vil @ prøve en annen gang.;Hvordan vil du selv bli snakket til?;m:fisk
Hvilken smak har **sitron**?;Surt;Salt|Bittert|Ingen;Sitronen er sur. Munnen lager ekstra spytt når vi smaker på den.;Tenk på ansiktet du lager!;m:sitron
Hvilken smak har **honning**?;Søtt;Surt|Salt|Bittert;Honning er full av sukker som biene har samlet.;Smaker den som sukker eller som sitron?;m:honning
Hvilken smak har **kaffe** uten noe i?;Bittert;Søtt|Salt|Ingen;Kaffe er bitter. Mange barn synes den smaker sterkt, og kaffe er for voksne.;Smaker den som sukker eller som mørk kakao?;☕
Hvilken smak har **spekeskinke**?;Salt;Surt|Søtt|Bittert;Spekeskinke har ligget i salt. Da holder den seg lenge.;Hva har skinka ligget i?;m:spekeskinke
Chili svir i munnen. Hva er det du kjenner?;En svie, nesten som varme;Bare søt smak|At tunga fryser|At chilien beveger seg;Chili lurer kroppen til å tro at det er varmt. Det er ikke en vanlig smak.;Kjenner du det som salt og søtt, eller på en annen måte?;m:chili
Hvor på tunga kjenner vi søt smak?;Over hele tunga;Bare på tuppen=Det trodde folk før, men det er feil.|Bare helt bakerst|Bare på siden;Alle smakene kan kjennes over hele tunga.;Prøv med litt sukker på flere steder!;👅
Dere skal leke smakslek med bind for øynene. Hva må dere spørre om **først**?;Om noen er allergiske;Om noen kan synge en sang|Hvem som er eldst|Hvem som har nye sko;Noen kan bli syke av nøtter, melk eller egg. Spør alltid først.;Hva kan være farlig for noen?;🙈
Hvorfor er det lurt å bruke bind for øynene i smaksleken?;Da må tunga og nesa jobbe;Da blir maten mye varmere enn før|Da smaker alt søtt|Da er det lettere å sove;Øynene røper ofte svaret. Uten dem må vi kjenne godt etter.;Hva gjør øynene når vi ser maten?;🙈`);
const SMPAA = paast(`+Sitron smaker surt.
-Honning smaker salt.=Honning smaker søtt.
+Nesa hjelper oss med å smake.
-Alle liker den samme maten.=Vi liker ulik mat, og det er helt greit.
+Vi kan begynne å like noe vi ikke likte før.
-Vi smaker bare på tuppen av tunga.=Vi smaker med hele tunga.
+Når nesa er tett, smaker maten mindre.
-Hvis jeg ikke liker noe, liker ingen det.=Andre kan like det godt.
+Noen kjenner bitter smak sterkere enn andre.
-Vi må tvinge andre til å smake.=Vi spør, men presser ingen.
+Chili gir en svie i munnen.
-Vi vet om vi liker maten når vi bare ser på den.=Vi må smake for å vite det.
+På tunga er det små smaksløker.
-Kaffe er søt uten sukker.=Kaffe uten sukker er bitter.`);
// Hvem liker hva? En tabell som må leses
const SMAKEN = ["m:sitron", "m:oliven", "m:brokkoli", "m:reke", "m:tomat", "m:sopp", "m:brunost", "m:fisk", "m:spinat", "m:makrell"];
const FLERT = { "m:sitron": "sitron", "m:oliven": "oliven", "m:brokkoli": "brokkoli", "m:reke": "reker", "m:tomat": "tomat", "m:sopp": "sopp", "m:brunost": "brunost", "m:fisk": "fisk", "m:spinat": "spinat", "m:makrell": "makrell" };
const likeTab = (r, n) => { const mat = r.trekk(SMAKEN, n < 3 ? 2 : 3), hvem = r.trekk(NAVN, n < 3 ? 3 : 4), L = hvem.map(() => mat.map(() => r.sjanse(.5))); return { mat, hvem, L, fig: `<div class="ftabb"><table class="ftab"><tr><th></th>${mat.map(m => `<th style="text-align:center">${tegn1(m, 58)}<div>${FLERT[m]}</div></th>`).join("")}</tr>${hvem.map((h, i) => `<tr><td><b>${h}</b></td>${mat.map((_, j) => `<td style="text-align:center;font-size:1.5rem">${L[i][j] ? "😋" : "😖"}</td>`).join("")}</tr>`).join("")}</table></div>` }; };
ferdighet({
  id: "mh2-smakslek", fag: "mathelse", trinn: 2, kap: K3, navn: "Vi smaker ulikt", ikon: "👅", om: "Hvorfor sitron er moro for noen og fælt for andre.",
  forklar: () => [
    { t: "To venner smaker på sitron. Den ene ler og vil ha mer. Den andre skjærer en grimase.\nDe smakte på den **samme** sitronen! Hvordan kan det ha seg?", f: rad([em("😋", 60, 90), F.mat("sitron", { b: 120 }), em("😖", 60, 90)]) },
    { t: "På tunga har du tusenvis av små **smaksløker**. De kjenner om maten er søt, sur, salt eller bitter.\nTrykk på maten! Hvilken smak liker du best?", f: F.bilde("grunnsmaker", { utforsk: { salt: ["salt", "Salt kjenner du i spekemat og salte kringler."], sott: ["søtt", "Frukt, honning og sukker er søtt."], surt: ["surt", "Sitron og eddik er surt. Da knipes øynene igjen!"], bittert: ["bittert", "Kakao uten sukker er bittert. Mange synes rosenkål er det også."], umami: ["umami", "En rund, god smak i kjøtt, ost og sopp. Den lærer du mer om i 3. klasse."] } }) },
    { t: "**Nesa** hjelper tunga. Prøv selv: Hold for nesa og tygg en bit eple. Slipp nesa. Kjenner du forskjellen?\nDerfor smaker maten så lite når du er tett i nesa.", f: medTekst([["m:eple", "tygg"], ["👃", "hold for"], ["😮", "slipp!"]], 100) },
    { t: "Vi er **født ulike**. Noen kjenner bitter smak mye sterkere enn andre. Da er det ikke rart at de lar brokkolien ligge.\nSmaken kan også endre seg. Noen trenger å smake mange ganger, kanskje åtte eller ti, før de liker noe nytt. Og noe liker vi kanskje aldri. Det er helt greit!", f: medTekst([["m:brokkoli", "bitter for noen"], ["m:oliven", "ny for mange"], ["m:sitron", "sur for alle"]], 96) },
    { t: "Ordene våre betyr noe. «Æsj» kan gjøre den som har laget maten, lei seg.\nSi heller: «Denne er ikke min favoritt.» Ingen skal presses, og ingen skal ertes.", f: F.chat([["Nora", "Vil du smake på oliven?"], ["Ali", "Ja, en liten bit. Hm, den er ikke min favoritt."], ["Nora", "Det er greit! Vil du ha tomat?"]]) },
    { t: "**Prøv en smakslek hjemme:** Spør først om noen er allergiske. Én har bind for øynene. En voksen gir små biter av fire ting, for eksempel banan, agurk, ost og sitron.\nHva kjenner du med tunga? Med nesa? Med fingrene?", f: medTekst([["🙈", "ikke kikk"], ["m:banan", "?"], ["m:agurk", "?"], ["m:hvitost", "?"]], 74) }
  ],
  oppgave(n, r) {
    const sm = () => n < 2 ? sort("Er det søtt eller surt?", ["🍯 Søtt", "🍋 Surt"], [SOTT, SURT], n, r, "Tenk på ansiktet du lager når du smaker.") : n < 4 ? sort("Hvordan smaker det? Sorter maten.", ["🍯 Søtt", "🍋 Surt", "🧂 Salt"], [SOTT, SURT, SALT], 1, r, "Tenk deg at du legger det på tunga.") : sort("Hvordan smaker det? Sorter i fire smaker.", ["🍯 Søtt", "🍋 Surt", "🧂 Salt", "☕ Bittert"], [SOTT, SURT, SALT, BITTERT], 1, r, "Bittert er smaken av kaffe. Surt er smaken av sitron.");
    const gjett = () => { const q = r.av(GJETT); return { type: "valg", sp: `Gjett maten! ${q.t}\nHva er det?`, svar: val(q.svar), feil: r.trekk(q.feil, n < 2 ? 2 : 3).map(x => val(x)), hint: "Se på ett bilde om gangen. Passer alt som står, til det?", losning: `Det er **${ordet(q.svar)}**. ${q.los}` }; };
    const like = () => { const t = likeTab(r, n), [a, b] = r.trekk(t.mat.map((_, j) => j), 2), beg = t.hvem.filter((_, i) => t.L[i][a] && t.L[i][b]); if (n > 1 && beg.length === 1 && r.sjanse(.8)) return { type: "valg", sp: `😋 betyr «liker». Hvem liker **både** ${FLERT[t.mat[a]]} og ${FLERT[t.mat[b]]}?`, fig: t.fig, valg: t.hvem, svar: beg[0], hint: "Finn én rad med to blide fjes i de riktige kolonnene.", losning: `**${beg[0]}** har 😋 både under ${FLERT[t.mat[a]]} og under ${FLERT[t.mat[b]]}.` }; const ja = r.sjanse(.6), k = t.hvem.filter((_, i) => t.L[i][a] === ja); return { type: "tall", sp: `😋 betyr «liker». 😖 betyr «liker ikke ennå». Hvor mange ${ja ? "**liker**" : "liker **ikke**"} ${FLERT[t.mat[a]]}?`, fig: t.fig, svar: k.length, hint: `Se nedover i kolonnen under ${FLERT[t.mat[a]]}. Tell ${ja ? "😋" : "😖"}.`, losning: k.length ? `Det er **${k.length}**: ${og(k)}.` : "Det er ingen. Svaret er **0**." }; };
    const ord = () => sort("Hva er fint å si ved bordet, og hva kan gjøre noen lei seg?", ["💛 Fint å si", "💔 Kan såre"], [VENNLIG, UVENNLIG], n, r, "Hvordan hadde det kjentes å høre dette?");
    const stemte = () => { const l = r.trekk(["Eple", "Banan", "Mango", "Pære", "Kiwi", "Drue", "Melon", "Plomme"], n < 4 ? 3 : 4), t = r.trekk(Array.from({ length: n < 3 ? 7 : 10 }, (_, i) => i + 1), l.length), i = r.hel(0, 2), f = F.soyler(l.map((x, j) => [x, t[j]]), { h: 200, over: n < 3 }), d = l.map((x, j) => [x, t[j]]).sort((a, b) => b[1] - a[1]), start = "Klassen smakte på frukt. Alle stemte på den beste. "; if (i === 0) return { type: "valg", sp: start + "Hvilken frukt fikk **flest** stemmer?", fig: f, valg: l, svar: d[0][0], hint: "Finn den høyeste søyla.", losning: `**${d[0][0]}** fikk ${d[0][1]} stemmer. Det er flest.` }; if (i === 1) return { type: "tall", sp: start + `Hvor mange **flere** stemte på ${liten1(d[0][0])} enn på ${liten1(d[1][0])}?`, fig: f, svar: d[0][1] - d[1][1], hint: "Les av begge søylene. Trekk det minste fra det største.", losning: `${d[0][1]} − ${d[1][1]} = **${d[0][1] - d[1][1]}**.` }; const sum = t.reduce((a, x) => a + x, 0); return { type: "tall", sp: start + "Hvor mange stemte **til sammen**?", fig: f, svar: sum, hint: "Legg sammen tallene fra alle søylene.", losning: `${t.join(" + ")} = **${sum}**. Klassen liker mange slags frukt!` }; };
    const sans = () => { const D = { syn: "det vi **ser** maten med;Øynene ser farger og former.", lukt: "det vi **lukter** med;Nesa kjenner lukten, og den hjelper tunga.", smak: "det vi **smaker** med;På tunga sitter smaksløkene.", horsel: "det vi **hører** at knekkebrødet knaser med;Ørene hører om maten er sprø.", folelse: "det vi **kjenner** at suppa er varm med;Huden og munnen kjenner om maten er varm, kald, hard eller myk." }; return trykk("sansene", D, r, { hint: "Se på ansiktet og hendene.", bare: n > 3 ? ["horsel", "folelse", "lukt"] : undefined }); };
    return velg(r, [[3, sm], [n < 4 ? 2.5 : 1.2, gjett], [n > 1 ? 3 : 1, like], [2, ord], [n > 1 ? 1.5 : 0, stemte], [1.5, sans], [4, () => still(r.av(vindu(SMSP, n, .6)), n, r)], [n > 1 ? 2 : 1, () => stemmer(vindu(SMPAA, n, .7), n, r)]]);
  }
});

// Frukt som ingen forveksler med pålegg. Agurk, tomat, paprika og banan ligger ofte på brødskiva
const BAREFRUKT = del("m:eple|m:appelsin|m:kiwi|m:paere|m:blabaer|m:gulrot");
// Delene i en frokost
const FG = { grovt: ["noe grovt", del("m:grovbrod|m:knekkebrod|m:havregryn|r:havregrot"), "Grovt brød og havregryn metter lenge."], paalegg: ["pålegg", del("m:hvitost|m:koktegg|m:makrell|m:leverpostei|m:hummus|m:skinke|m:brunost"), "Ost, egg, fisk og hummus hjelper kroppen med å vokse."], gront: ["frukt eller grønt", del("m:eple|m:banan|m:paprika|m:agurk|m:gulrot|m:blabaer|m:tomat|m:appelsin|m:kiwi|m:paere"), "Frukt og grønt gir farge, saft og vitaminer."], drikke: ["noe å drikke", del("m:vann|m:melkeglass"), "Vann og melk er gode drikker til frokost."] };
const FDEL = { grot: "havregrøten;Havregrøt metter lenge. Bærene gir farge og smak.", brod: "brødskivene;Grove brødskiver med pålegg er en vanlig frokost i Norge.", melk: "melka;Melk har byggesteiner til bein og tenner.", vann: "vannet;Vann er best når du er tørst.", frukt: "frukten;Frukt smaker søtt og friskt.", gront: "grønnsakene;Gulrot, agurk og paprika er sprøtt og godt.", egg: "eggene;Egg har byggesteiner til musklene." };
const FVERDEN = { norge: "bordet med brødskiver, eple og melk. Det er vanlig i **Norge**;Mange i Norge spiser brødskiver eller knekkebrød.", japan: "bordet med ris, suppe, fisk og spisepinner. Det finnes i **Japan**;Mange i Japan spiser ris og suppe til frokost.", tyrkia: "bordet med mange små skåler: ost, oliven, tomat og egg. Det er vanlig i **Tyrkia**;I Tyrkia deler mange på små retter og drikker te.", mexico: "tallerkenen med tortillabiter, egg og bønner. Den finnes i **Mexico**;Mange i Mexico spiser tortilla til frokost.", india: "de runde, hvite kakene av ris og linser. De finnes i **India**;Kakene heter idli. De er vanlige sør i India.", etiopia: "den faste grøten med smør i midten. Den finnes i **Etiopia**;Grøten heter genfo. Man tar biter av den og dypper i smøret." };
const FREK = [["🛏️~Stå opp", "s:handvask/2~Vask hendene", "u:tallerken~Dekk bordet", "r:brodskiver~Spis sammen", "🪥~Puss tennene"], ["s:handvask/2~Vask hendene", "m:grovbrod~Skjær en skive brød", "m:margarin~Smør på margarin", "m:koktegg~Legg på egg", "😋~Spis"], ["u:bolle~Finn fram en bolle", "m:yoghurt~Hell i yoghurt", "m:havregryn~Strø havregryn over", "u:spiseskje~Spis med skje", "u:oppvaskkost~Vask bollen"], ["s:grotsteg/1~Mål opp havregryn", "s:grotsteg/2~Hell i vann", "s:grotsteg/3~Kok opp", "s:grotsteg/4~Rør i fem minutter", "s:grotsteg/6~Ha på bær"]];
const TRIV = del("Dekke på bordet kvelden før|Si god morgen til alle|Spise sammen med noen|Ha god tid|Sende brødet videre|Hjelpe til med å rydde|Tenne et lys sammen med en voksen|Snakke om det vi gleder oss til"), UTRIV = del("Stå og spise i full fart|Spille høy lyd fra nettbrettet|Krangle om den siste skiva|La andre rydde alt|Dra stolen bort fra bordet|Ta alt pålegget selv|Skynde på dem som spiser sakte");
const FSP = spm(`Hva er frokost?;Dagens første måltid;Maten vi spiser midt på natta|En kake til kaffen|Det siste vi spiser om kvelden;Frokost spiser vi om morgenen.;Når på dagen spiser vi frokost?;🌅
Hvorfor er kroppen klar for mat om morgenen?;Den har ikke fått mat på lenge;Den har spist hele natta mens vi sov|Den er blitt til en stor bil|Den har glemt hvordan den tygger;Kroppen jobber mens vi sover. Om morgenen er det lenge siden kveldsmaten.;Hvor lenge er det siden du spiste sist?;🛏️
Hva gir frokosten deg?;Krefter til dagen;Større føtter enn i går|Nye tenner hver dag|Lengre hår;Hjernen og musklene bruker energi fra maten.;Hva trenger du til å leke og lære?;🏃
Hvilken mat er grov og metter lenge?;m:havregryn;m:loff=Loff er fin og lys. Den metter kortere.|m:syltetoy|m:sukker;Havregryn er hele korn som er valset flate.;Hva koker vi grøt av?;
Hvilket brød er grovest?;m:grovbrod;m:loff|m:naan;Grovt brød har hele korn og er laget av mer av kornet.;Se etter korn i brødet.;
Hva passer best når du er tørst til frokost?;m:vann;m:brus|m:energidrikk|m:ketchup;Vann er best når du er tørst.;Hva kommer rett fra springen?;
Hva kan du legge på brødskiva for å få litt grønt?;m:agurk;m:sjokolade|m:margarin|m:sukker;Agurk er en grønnsak. Den er frisk og sprø.;Hvilken er en grønnsak?;m:grovbrod
@ er ikke sulten når dagen starter. Hva er lurt?;Ta med maten og spise senere;Spise så fort at magen gjør vondt|Ikke spise noe før det blir kveld|Bare spise godteri til kvelden;Noen er sultne med en gang. Andre trenger litt tid. Begge deler er greit.;Må alle spise akkurat likt?;u:matboks
@ tåler ikke melk. Hva kan @ ha på grøten?;m:blabaer;m:yoghurt=Yoghurt er laget av melk.|m:flote|m:smor;Bær er uten melk. Det finnes også drikke laget av havre.;Hvilken er ikke laget av melk?;r:havregrot
@ tåler ikke gluten. Hvilken frokost passer?;r:eggerore;m:grovbrod=Vanlig brød er laget av hvete, og der er det gluten.|m:rundstykke|m:knekkebrod;Egg har ikke gluten. Det finnes også brød som er glutenfritt.;Hvilken er ikke laget av mel?;
I Tyrkia er frokosten ofte et bord med mange små skåler. Hva er fint med det?;Alle kan dele og velge;Da slipper vi å vaske opp|Da blir maten kaldere|Da trenger ingen å snakke;Når maten står midt på bordet, kan alle ta litt av det de liker.;Hva kan vi gjøre når det er mange skåler?;m:oliven m:tomat m:fetaost
Er det riktig at alle i Norge spiser brød til frokost?;Nei, vi spiser ulik frokost;Ja, det er bestemt i loven|Ja, for det finnes ikke annet|Nei, ingen spiser brød;Noen spiser grøt, noen spiser ris, og noen spiser yoghurt eller egg.;Kjenner du noen som spiser noe annet?;🌍
Hvordan kan du hjelpe til med frokosten?;Dekke på bordet;Sove så lenge du kan|Gjemme skjeene for de andre|Spise opp alt før de andre;Alle kan gjøre noe! Da blir det tid til å sitte sammen.;Hva kan du gjøre før de andre kommer?;u:tallerken u:glass
Hva gjør vi med melka når frokosten er ferdig?;Setter den kaldt;Lar den stå framme til middag=Da blir den lunken, og bakteriene vokser.|Heller den i vasken|Setter den i skapet;Melk må stå kaldt.;Hvor bor melka?;m:melk
@ har en skål med yoghurt. Hva gjør frokosten sprø?;m:solsikkefro;m:honning|m:syltetoy|m:banan;Frø knaser når du tygger.;Hva sier **knas**?;m:yoghurt`);
const FPAA = paast(`+Frokost er det første måltidet på dagen.
-Kroppen bruker ikke energi om natta.=Kroppen jobber hele natta, også når vi sover.
+Havregrøt er laget av korn.
-Alle i hele verden spiser det samme til frokost.=Frokost er ulik i ulike land og familier.
+Frukt og bær passer til frokost.
-Loff metter lenger enn grovt brød.=Grovt brød metter lenger enn loff.
+Vann er godt å drikke til maten.
-Egg vokser på busker.=Egg kommer fra høna.
+Noen er ikke sultne med en gang de våkner.
-I Japan er det bare grøt til frokost.=Mange i Japan spiser ris, suppe og fisk.
+Vi kan dekke bordet kvelden før.
-Melka kan stå framme til neste dag.=Melka må tilbake i kjøleskapet.`);
ferdighet({
  id: "mh2-frokost", fag: "mathelse", trinn: 2, kap: K3, navn: "God morgen, frokost!", ikon: "🥣", om: "Sett sammen en frokost, dekk bordet og se hva andre spiser.",
  forklar: () => [
    { t: "God morgen! Mens du sov, jobbet kroppen hele natta. Hjertet slo, og du pustet.\nNå er det lenge siden kveldsmaten. **Frokosten** gir nye krefter til å leke og lære.", f: rad([em("🌅", 62, 100), F.rett("havregrot", { b: 160 })]) },
    { t: "Her er et frokostbord. Trykk på maten!\nHva hadde du tatt først?", f: F.bilde("frokost", { utforsk: { grot: ["havregrøt", "Metter lenge. Bærene gir farge og smak."], brod: ["grove brødskiver", "Grovt brød metter lenger enn loff."], melk: ["melk", "Har byggesteiner til bein og tenner."], vann: ["vann", "Best når du er tørst."], frukt: ["frukt", "Søtt og friskt."], gront: ["grønnsaker", "Sprøtt og godt på brødskiva."], egg: ["egg", "Har byggesteiner til musklene."] } }) },
    { t: "En fin frokost kan ha fire deler: noe **grovt**, noe **pålegg**, litt **frukt eller grønt** og noe å **drikke**.\nHvorfor flere deler? De gir kroppen ulike ting. Grovt metter lenge, og pålegget hjelper kroppen med å vokse.", f: medTekst([["m:grovbrod", "grovt"], ["m:koktegg", "pålegg"], ["m:paprika", "grønt"], ["m:vann", "drikke"]], 78) },
    { t: "Rundt i verden er frokosten ulik. I Norge spiser vi også ulikt fra hus til hus.\nTrykk på bordene. Finner du noe du har lyst til å smake på?", f: F.bilde("frokostverden", { utforsk: { norge: ["Norge", "Mange spiser brødskiver med pålegg."], japan: ["Japan", "Mange spiser ris, suppe og fisk."], tyrkia: ["Tyrkia", "Små skåler med ost, oliven, tomat og egg. Alle deler."], mexico: ["Mexico", "Biter av tortilla med egg og bønner."], india: ["India", "Myke kaker av ris og linser. De heter idli."], etiopia: ["Etiopia", "En fast grøt med smør i midten. Den heter genfo."] } }) },
    { t: "**Lag den selv:** Denne frokosten trenger ikke komfyr.\nTåler du ikke melk? Bruk yoghurt av havre eller soya. Dekk gjerne på til noen andre også!", f: F.oppskrift({ tittel: "Frokostskål", porsjoner: 1, tid: "5 min", bilde: F.mat("yoghurt"), ting: [[2, "dl", "yoghurt naturell"], [1, "dl", "havregryn"], ["½", "dl", "bær"], [1, "ss", "solsikkefrø"]], utstyr: ["bolle", "desilitermål", "spiseskje"], steg: ["Vask hendene.", "Mål yoghurten opp i bollen.", "Strø på havregryn og frø.", "Topp med bær. Spis!"], bildesteg: [F.redskap("sape"), F.mat("yoghurt"), F.mat("havregryn"), F.mat("blabaer")], tips: "Norske bær kan du bruke rett fra fryseren. Utenlandske frosne bær må kokes i ett minutt først." }) }
  ],
  oppgave(n, r) {
    const K = Object.keys(FG);
    const mangler = () => { const k = r.av(K), har = K.filter(x => x !== k), L = x => x === "gront" && k === "paalegg" ? BAREFRUKT : FG[x][1], b = har.map(x => r.av(L(x))); return { type: "valg", sp: n < 3 ? `Her er en frokost. Vi vil gjerne ha **${FG[k][0]}** også. Hva passer?` : "En frokost kan ha noe grovt, pålegg, frukt eller grønt og drikke. Hva **mangler** her?", fig: rad(b.map(x => tegn1(x, 96))), svar: val(r.av(FG[k][1])), feil: (n < 3 ? har : [...har]).map(x => val(r.av(L(x).filter(y => !b.includes(y) && !b.map(z => z.slice(2, 7)).includes(y.slice(2, 7)))) || b[0])).slice(0, n < 2 ? 2 : 3), hint: n < 3 ? "Se på bildene. Hvilket passer til ordet?" : "Finn det grove, pålegget, det grønne og drikken. Hva er ikke der?", losning: `Vi manglet **${FG[k][0]}**. ${FG[k][2]}` }; };
    const slag = () => { const v = n < 3 ? r.trekk(K, 2) : r.trekk(K, 3); return sort("Sorter maten på frokostbordet.", v.map(x => ({ grovt: "🌾 Grovt", paalegg: "🧀 Pålegg", gront: "🍎 Frukt og grønt", drikke: "🥛 Drikke" })[x]), v.map(x => x === "gront" && v.includes("paalegg") ? BAREFRUKT : FG[x][1]), n < 3 ? n : 2, r, "Hva ligger på brødet? Hva er i glasset?", "", {}); };
    const tr = () => trykk("frokost", FDEL, r, { hint: "Se på hele bordet, fra side til side." });
    const verd = () => trykk("frokostverden", FVERDEN, r, { hint: "Se på maten i hver rute.", o: { navn: false } });
    const klokka = () => { const min = r.av(n < 4 ? [30, 60] : [15, 30, 45, 60]), ut = r.av(n < 4 ? [[7, 30], [8, 0], [8, 30], [9, 0]] : [[7, 30], [7, 45], [8, 0], [8, 15], [8, 30]]), t = ut[0] * 60 + ut[1] - min, tekst = { 15: "et kvarter", 30: "en halv time", 45: "tre kvarter", 60: "en time" }[min], kl = m => { const h = Math.floor(m / 60), x = m % 60; return x === 0 ? "" + h : x === 30 ? "halv " + (h + 1) : x === 15 ? "kvart over " + h : "kvart på " + (h + 1); }; return { type: "klokke", sp: `@ skal gå til skolen **klokka ${kl(t + min)}**. Frokosten tar **${tekst}**. Når må frokosten begynne?`.replace("@", r.av(NAVN)), svar: [Math.floor(t / 60), t % 60], hint: `Start på klokka ${kl(t + min)}. Gå ${tekst} bakover.`, losning: `${stor1(tekst)} før klokka ${kl(t + min)} er klokka **${kl(t)}**.` }; };
    const rekk = () => rekke("Hva gjør vi først? Sett bildene i riktig rekkefølge.", r.av(n < 2 ? FREK.slice(0, 2) : FREK), n < 2 ? 3 : n < 4 ? 4 : 5, r, "Hva må være gjort før det neste kan skje?");
    const triv = () => sort("Hva gjør frokosten hyggelig?", ["💛 Hyggelig", "🙁 Ikke så hyggelig"], [TRIV, UTRIV], n, r, "Hvordan er det for de andre ved bordet?");
    const skaal = () => { const p = r.hel(n < 4 ? 2 : 3, n < 4 ? 4 : 6), x = r.av([["dl", "yoghurt", 2, "m:yoghurt"], ["dl", "havregryn", 1, "m:havregryn"], ["ss", "solsikkefrø", 1, "m:solsikkefro"], ["ss", "rosiner", 2, "m:drue"]].slice(0, 3)); return { type: "tall", sp: `Til **én** frokostskål trenger vi 2 dl yoghurt, 1 dl havregryn og 1 ss solsikkefrø.\nVi skal lage til **${p}**. Hvor mange **${x[0]} ${x[1]}** trenger vi?`, fig: ingr([["2 dl", "yoghurt", "m:yoghurt"], ["1 dl", "havregryn", "m:havregryn"], ["1 ss", "frø", "m:solsikkefro"]]), svar: p * x[2], enhet: x[0], hint: `Ta ${x[2]} ${x[0]} til hver.`, losning: `${Array(p).fill(x[2]).join(" + ")} = **${p * x[2]} ${x[0]}**.` }; };
    return velg(r, [[3, mangler], [2, slag], [n < 4 ? 2 : 1, tr], [n > 1 ? 2 : 0.5, verd], [n > 2 ? 2 : 0, klokka], [2, rekk], [1.5, triv], [n > 2 ? 2 : 0, skaal], [4, () => still(r.av(vindu(FSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(FPAA, n, .7), n, r)]]);
  }
});

const VAATT = del("m:vann|💧🍋~vann med sitron|🧊~vann med isbiter|💧🥒~vann med agurk|💧🌿~vann med mynte"), SUKRET = del("m:brus|m:saft|🧋~iste med sukker|m:energidrikk");
const EKSTRA = del("Det er en varm sommerdag|Du har løpt lenge|Du har feber|Du har spilt fotball|Du går en lang tur på fjellet|Du har danset i en time|Du har syklet langt|Du har hatt oppkast"), SOMVANLIG = del("Du har lest en bok|Du har sett en film|Du har lagt puslespill|Du har spilt sjakk|Du har tegnet|Du har hørt på musikk|Du har bygd med klosser");
const DSP = spm(`Hva er best når du er tørst?;m:vann;m:brus|m:ketchup|m:energidrikk;Vann er det kroppen trenger når du er tørst.;Hva kommer fra springen?;
Hvordan sier kroppen fra at den trenger vann?;Du blir tørst;Tærne klør|Du får lengre hår|Du begynner å plystre;Når munnen er tørr og du er tørst, trenger kroppen vann.;Hva kjenner du i munnen?;👄
Hva er mer enn halvparten av kroppen din?;💧 Vann;🍞 Brød|🪨 Stein|🧂 Salt;Det er vann i blodet, musklene og huden din.;Hva er det mye av i blodet?;🧍
Hvor går vannet ut av kroppen?;I svette, tiss og pust;Gjennom håret når vi grer det|Ut av ørene|Det går aldri ut igjen;Når vi svetter, tisser og puster, mister vi litt vann. Derfor må vi drikke.;Hva skjer med vinduet når du puster på det?;💦
Du har løpt og er svett. Hva trenger kroppen?;m:vann;m:salt|m:knekkebrod|m:kaviar;Du har mistet vann når du svettet. Nå må du fylle på.;Hva rant nedover panna?;🏃
Hvor kan du få godt vann på skolen?;🚰 I springen;🌧️ I sølepytten|🐠 I akvariet|🪣 I vaskebøtta;I Norge er det som regel rent vann i springen.;Hvor fyller du flaska?;
Melk har byggesteiner til en del av kroppen. Hvilken?;🦴 Bein og tenner;💇 Hår og øyenbryn|👂 Ører og nese|👣 Neglene på tærne;I melk er det kalsium. Det gjør bein og tenner sterke.;Hva er hardt i kroppen?;m:melkeglass
Hva liker bakteriene i munnen aller best?;Sukker;Vann|Tannkrem=Tannkremen hjelper tennene, ikke bakteriene.|Agurk;De spiser sukker og lager syre. Syren kan gi hull i tennene.;Hva er det mye av i brus?;🦷
Når passer det best med brus?;Når vi koser oss;Hver gang vi er tørste=Vann er best for tørsten.|Hver dag|Rett etter tannpussen om kvelden;Brus er godt til kos. Til hverdags er vann best.;Er det en drikk til hver dag?;m:brus
Energidrikk er laget for voksne. Hvem bør ikke drikke den?;Barn og ungdom;Bare de som spiller fotball|Bussjåfører|Lærere;Energidrikk har mye koffein. Det kan gi dårlig søvn og en urolig kropp.;Hvem trenger god søvn for å vokse?;m:energidrikk
Hva er lurt å ha med på tur?;En flaske med vann;En flaske med eddik|En tung flaske som er helt tom|En pose med salt;Når vi går, svetter vi. Da er det godt med vann.;Hva trenger kroppen når du går langt?;🎒
@ har fått vondt i hodet etter en lang dag i sola. Hva hjelper?;Vann, skygge og hvile;Løpe enda mer|Spise noe som er veldig salt|Sitte litt lenger i sola;Kroppen har mistet vann. Drikk, hvil i skyggen og si fra til en voksen.;Hva har kroppen mistet?;☀️
@ synes vann er kjedelig. Hva kan gjøre det friskere uten sukker?;m:sitron;m:sukker|m:honning|m:syltetoy;En skive sitron gir vannet smak.;Hvilken gir frisk smak uten å være søt?;m:vann
Hvor kommer vannet i springen fra?;Fra en innsjø eller elv;Rett fra havet=Vannet i havet er salt.|Fra en fabrikk som lager vann av luft|Rett fra skyene og ned i springen;Vannet blir hentet i en innsjø, en elv eller i grunnen. Så blir det renset.;Hvor er det mye vann uten salt?;🚰
@ tåler ikke melk. Hva kan @ drikke til maten?;Vann eller havredrikk;Bare brus til alle måltider|Ingenting|Fløte=Fløte er laget av melk.;Havredrikk er laget av korn. Den har ofte fått byggesteiner til beina.;Hva er ikke laget av melk?;u:glass
I en flaske brus på en halv liter er det omtrent 27 sukkerbiter. Hvor mange er det i like mye vann?;Ingen;27|10|2;Det er ikke noe sukker i vann.;Smaker vann søtt?;m:vann m:brus
Du er på hyttetur. Kan du drikke av alt vann du ser?;Nei, spør en voksen;Ja, alt vann ute er rent=Vann ute kan ha bakterier.|Ja, alltid|Nei, vann er alltid farlig;I vann ute kan det være bakterier. En voksen kan koke det.;Hva kan vi ikke se i vannet?;🏞️`);
const DPAA = paast(`+Vann er best når vi er tørste.
-Brus er den beste drikken når vi er tørste.=Vann er best når vi er tørste.
+Mer enn halvparten av kroppen er vann.
-Vi mister aldri vann fra kroppen.=Vi mister vann når vi svetter, tisser og puster.
+Vi trenger mer å drikke når det er varmt.
-Det er mye sukker i vann.=Det er ikke noe sukker i vann.
+Melk har byggesteiner til bein og tenner.
-Energidrikk er laget for barn.=Barn og ungdom bør ikke drikke energidrikk.
+Bakterier i munnen liker sukker.
-Det er alltid farlig å drikke brus.=Brus er greit til kos av og til.
+I Norge er det som regel rent vann i springen.
-Når du er svett, trenger kroppen mindre vann.=Når du svetter, trenger kroppen mer vann.`);
const biter = (d, ml) => SIM.sukkerbiter.verdi({ drikke: d, ml }).biter;
ferdighet({
  id: "mh2-drikke", fag: "mathelse", trinn: 2, kap: K3, navn: "Tørst?", ikon: "💧", om: "Hvorfor kroppen trenger vann, og hva som er i drikken.",
  forklar: () => [
    { t: "Du har løpt og lekt. Munnen er tørr, og du er **tørst**. Hva skjer?\nMer enn halvparten av kroppen din er vann! Tørsten er kroppens måte å si: Nå må du fylle på.", f: rad([em("🏃", 62, 100), em("💦", 62, 90), F.mat("vann", { b: 110 })]) },
    { t: "Hvor blir det av vannet? Du **svetter**, du **tisser**, og du **puster** det ut.\nPust på et vindu eller et speil. Ser du duggen? Det er vann fra deg!", f: medTekst([["💦", "svette"], ["🚽", "tiss"], ["🌬️", "pust"]], 92) },
    { t: "Når du er tørst, er **vann** best. I Norge er det som regel rent og godt vann i springen.\nMelk passer fint til maten. Den har byggesteiner til bein og tenner. Tåler du ikke melk? Da kan du velge for eksempel havredrikk.", f: medTekst([["m:vann", "til tørsten"], ["m:melkeglass", "til maten"]], 110) },
    { t: "Hva er det i drikken? Velg en drikk og se på tallerkenen.\nHver bit er en sukkerbit. Hvilken drikk har ingen? Dra i mengden også!", f: F.sim("sukkerbiter", { drikke: "brus", ml: 500 }, { bare: { drikke: ["vann", "saft", "iste", "brus"] }, avlesning: false }) },
    { t: "Brus og saft er godt når vi **koser oss** av og til. Til hverdags er vann best.\nHvorfor? Bakteriene i munnen elsker sukker. De lager syre, og den kan gi hull i tennene.", f: medTekst([["m:brus", "til kos"], ["🦷", "tennene liker vann"]], 110) },
    { t: "**Lag fargerikt vann:** Det smaker friskt, helt uten sukker.\nEn voksen hjelper deg med kniven.", f: F.oppskrift({ tittel: "Fruktvann", porsjoner: 5, tid: "5 min", voksen: true, bilde: F.mat("vann"), ting: [[1, "l", "kaldt vann"], ["½", "", "sitron eller agurk"], [1, "dl", "bær"]], utstyr: ["mugge", "skjærefjøl", "kniv"], steg: ["Skyll frukt og bær.", "Skjær frukten i tynne skiver.", "Ha skiver og bær i mugga.", "Hell i vann. La det stå kaldt en halv time."], bildesteg: [F.mat("sitron"), F.redskap("gronnsakskniv"), F.mat("bringebaer"), F.mat("vann")], tips: "Drikk det samme dag, og spis bærene til slutt. Utenlandske frosne bær må kokes i ett minutt først." }) }
  ],
  oppgave(n, r) {
    const suk = () => sort("Hva er uten sukker, og hva har mye sukker?", ["💧 Uten sukker", "🍬 Mye sukker"], [VAATT, SUKRET], n, r, "Smaker det søtt? Eller smaker det mest som vann?", "Det er ikke noe sukker i vann, heller ikke når vi har i sitron eller is.");
    const ekst = () => sort("Når trenger kroppen **ekstra** mye vann?", ["💧 Ekstra vann", "🙂 Som vanlig"], [EKSTRA, SOMVANLIG], n, r, "Når blir vi svette eller varme?", "Når vi svetter, har feber eller mister vann, må vi fylle på.");
    const soyle = () => { const ml = r.av([200, 300, 400, 500]), v = r.bland([["Vann", "vann"], ["Iste", "iste"], ["Saft", "saft"], ["Brus", "brus"]]).slice(0, n < 3 ? 3 : 4).map(([t, d]) => [t, biter(d, ml)]), hva = ml === 500 ? "en halv liter" : ml === 200 ? "et glass" : ml === 400 ? "to glass" : "et krus", f = F.soyler(v, { h: 200, over: true }), s = v.slice().sort((a, b) => b[1] - a[1]), k = r.hel(0, n < 3 ? 1 : 2), st = `Søylene viser omtrent hvor mange **sukkerbiter** det er i ${hva}. `; if (k === 0) { const m = r.sjanse(.5); return { type: "valg", sp: st + (m ? "Hvor er det **mest** sukker?" : "Hvor er det **minst** sukker?"), fig: f, valg: v.map(x => x[0]), svar: (m ? s[0] : s[s.length - 1])[0], hint: m ? "Finn den høyeste søyla." : "Finn den laveste søyla. Kanskje er det ingen søyle!", losning: `${v.map(x => `${x[0]}: ${x[1]}`).join(", ")}. Svaret er **${(m ? s[0] : s[s.length - 1])[0].toLowerCase()}**.` }; } if (k === 1) { const x = r.av(v); return { type: "tall", sp: st + `Hvor mange er det i **${x[0].toLowerCase()}**?`, fig: f, svar: x[1], hint: "Les tallet over søyla.", losning: x[1] ? `Det er omtrent **${x[1]}** sukkerbiter.` : "Vann har ikke noe sukker. Svaret er **0**." }; } const [a, b] = [s[0], s[r.hel(1, s.length - 1)]]; return { type: "tall", sp: st + `Hvor mange **flere** er det i ${a[0].toLowerCase()} enn i ${b[0].toLowerCase()}?`, fig: f, svar: a[1] - b[1], hint: "Trekk det minste tallet fra det største.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]}** ${a[1] - b[1] === 1 ? "sukkerbit" : "sukkerbiter"}.` }; };
    const glass = () => { const navn = r.av(NAVN), k = r.hel(0, n < 4 ? 1 : 2), a = r.hel(n < 3 ? 2 : 3, n < 3 ? 4 : 7); if (k === 0) return { type: "tall", sp: `Et glass tar **2 dl**. ${navn} drikker **${a} glass** vann i løpet av dagen. Hvor mange dl er det?`, fig: rad(Array.from({ length: a }, () => tegn1("m:vann", a > 4 ? 46 : 62))), svar: 2 * a, enhet: "dl", hint: "Tell to for hvert glass.", losning: `${Array(a).fill(2).join(" + ")} = **${2 * a} dl**.` }; if (k === 1) { const m = r.av(n < 3 ? [4, 6, 8, 10] : [6, 8, 10, 12, 14]); return { type: "tall", sp: `Det er **${m} dl** vann i mugga. Hvert glass tar **2 dl**. Hvor mange glass kan ${navn} fylle?`, fig: m <= 10 ? F.maalebeger({ dl: m }) : tegn1("m:vann", 110), svar: m / 2, hint: "Tell to og to til du kommer fram.", losning: `${Array(m / 2).fill(2).join(" + ")} = ${m}. Det blir **${m / 2} glass**.` }; } const s = r.hel(1, 4), l = r.hel(1, 2); return { type: "tall", sp: `Flaska til ${navn} tar **${l === 1 ? "1 liter" : "2 liter"}**. ${navn} har drukket **${s} dl**. Hvor mange dl er igjen?`, fig: tegn1("m:vann", 110), svar: 10 * l - s, enhet: "dl", hint: "1 liter er 10 dl.", losning: `${10 * l} − ${s} = **${10 * l - s} dl**.` }; };
    const finn = () => { const q = r.av(n < 4 ? [["uten sukker", 0, 0, "vann", 200]] : [["uten sukker", 0, 0, "vann", 200], ["mellom 8 og 12 sukkerbiter", 8, 12, "saft", 200], ["mer enn 20 sukkerbiter", 21, 40, "brus", 500], ["mellom 4 og 6 sukkerbiter", 4, 6, "brus", 100]]); return { type: "sim", sim: "sukkerbiter", start: { drikke: q[3] === "saft" ? "brus" : q[1] ? "saft" : r.av(["brus", "saft", "iste"]), ml: r.av([250, 300]) }, bare: { drikke: ["vann", "saft", "iste", "brus"] }, avlesning: false, maal: { biter: [q[1], q[2]] }, riktige: { drikke: q[3], ml: q[4] }, sp: `Still inn en drikk ${q[1] === 0 ? "**uten sukker**" : `med **${q[0]}**`}.`, hint: q[1] === 0 ? "Hvilken drikk smaker ikke søtt?" : "Velg en drikk først. Dra så i mengden.", losning: q[1] === 0 ? "**Vann** har ingen sukkerbiter, uansett hvor mye du heller i." : `For eksempel ${q[4] / 100} dl ${q[3]}. Det er omtrent **${biter(q[3], q[4])}** sukkerbiter.` }; };
    return velg(r, [[n < 4 ? 2 : 1, suk], [2, ekst], [n > 1 ? 3 : 1, soyle], [n > 1 ? 3 : 1, glass], [n > 1 ? 1 : .5, finn], [5, () => still(r.av(vindu(DSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(DPAA, n, .7), n, r)]]);
  }
});
}
