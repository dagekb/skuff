/* Mat og helse 5. trinn, del 2: smak og munnfølelse, og hva maten gjør i kroppen.
   Hører til planen plan/mathelse-5.js. Næringstallene er avrundet fra Matvaretabellen (Mattilsynet, 2025). */
{
/* ---------- Hjelpere (de samme står i alle mathelse-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅ][a-zæøå ]/.test(s) && !/^(Norge|Norsk Folkemuseum|Kristiansund|Lofoten|Etiopia|Eritrea|India|Japan|Mexico|Tyrkia|Italia|Marokko|Nigeria|Korea|Peru|Ikeda|Nøkkelhullet)(?![a-zæøå])/.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const femte = o => ferdighet({ fag: "mathelse", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1, vis = t => t }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => String(x.t).replace(/^[@!]?\w+=/, ""), bit = x => vis(x.t);
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(bit), feil: nei.map(bit), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva betyr «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}** betyr: ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?", hva = "Hva heter delen med spørsmålstegnet?", stem = "Hva stemmer om delen med spørsmålstegnet?", trykk = x => `Trykk på **${x}**.` } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: trykk(x.navn), bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: hva, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: stem, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Trykk på tegningen, skrevet for hånd: grad # spørsmål # nøkkel (eller nøkkel|nøkkel) # hint # forklaring
const trykkene = (bilde, tekst, o = {}, blant) => { const L = R(tekst); return (n, r) => { const [, sp, k, hint, los] = r.av(L.filter(x => x[0].includes(n))), l = D(k); return { type: "trykk", sp, bilde, svar: l.length > 1 ? l : l[0], ...(blant && { blant }), o, hint, losning: { t: los, f: F.bilde(bilde, { ...o, navn: l, lys: l }) } }; }; };
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
// Bilder i svar og kurver: «gulrot=gulrot» viser matvaren, «@visp=visp» redskapet og «!dal=dal» retten
const bit = t => { const m = /^([@!]?)(\w+)=(.+)$/.exec(t); return m ? { f: (m[1] === "@" ? F.redskap : m[1] === "!" ? F.rett : F.mat)(m[2], { b: 84, alt: m[3] }), t: m[3] } : t; };
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];

/* ---------- De fem grunnsmakene ---------- */
const SMAK5 = ["salt", "søtt", "surt", "bittert", "umami"];
FIG.g_smaker = () => F.bilde("grunnsmaker", { alt: "Fem ruter med matvarer, en for hver grunnsmak" });
FIG.g_tunge = () => F.bilde("smaksloker", { alt: "En tunge og en smaksløk i snitt" });
FIG.g_sans = k => F.bilde("sansene", { ...(k && { spor: k }), alt: "Et barn som spiser knekkebrød og suppe" });
FIG.g_mat = (...l) => kol(...l.map(x => F.mat(x, { b: 110 })));
const smakK = kurvene(SMAK5, `
0 # spekeskinke=spekeskinke # Skinka er lagt i salt før den henges til tørk. # 12345
0 # salt=salt # Salt er selve grunnsmaken. # 12
0 # oliven=oliven # Oliven ligger i saltlake. De kan også være litt bitre. # 45
0 # fetaost=fetaost # Fetaost modnes i saltlake. # 12345
0 # bacon=bacon # Bacon er saltet og røykt. # 123
1 # honning=honning # Honning er nesten bare sukker. # 12345
1 # banan=banan # Moden banan har mye naturlig sukker. # 12345
1 # sukker=sukker # Sukker er det tydeligste eksempelet på søtt. # 12
1 # syltetoy=syltetøy # Bær og sukker blir søtt, men gjerne litt surt også. # 123
1 # sjokolade=melkesjokolade # Melkesjokolade har mye sukker. # 12
1 # drue=druer # Modne druer har mye sukker. # 1234
2 # sitron=sitron # Sitronsaft er en syre. # 12345
2 # eddik=eddik # Eddik er en syre som brukes i dressing og sylting. # 12345
2 # lime=lime # Lime er syrlig som sitron. # 12345
2 # tyttebaer=tyttebær # Tyttebær er syrlige, og litt bitre også. # 123
2 # yoghurt naturell # Bakterier har laget melkesyre av melkesukkeret. # 345
3 # kakao=kakaopulver # Ren kakao uten sukker er svært bitter. # 2345
3 # rosenkål # Rosenkål har stoffer som smaker bittert. # 2345
3 # kaffe # Kaffe uten sukker er bitter. # 2345
3 # grapefrukt # Grapefrukt er både sur og tydelig bitter. # 45
4 # parmesan=parmesan # Moden ost har mye umami. # 2345
4 # soyasaus=soyasaus # Soyasaus har mye umami, og den er salt. # 45
4 # sopp=sopp # Sopp gir umami til sauser og gryter. # 2345
4 # kjøttkraft # Umami betyr «god smak» og kjennes godt i kraft. # 2345
4 # tomat=soltørket tomat # Når tomaten tørker, blir umamismaken sterkere. # 345
`, { vis: bit, sp: "Hvilken grunnsmak er tydeligst? Sorter.", en: t => `Hvilken grunnsmak er tydeligst i **${t}**?`, alle: k => `Velg alt som smaker tydelig **${k}**.`, hint: "Tenk deg at du tar en liten bit på tunga. Mat kan ha flere smaker, men velg den som er sterkest." });
const smakB = begreper(`
grunnsmak # en av de fem smakene tunga kan kjenne # 123
umami # fyldig smak av for eksempel kraft og moden ost # 123
smaksløk # liten samling celler på tunga som kjenner smak # 1234
aroma # lukten som skiller jordbær fra eple # 2345
smakspreferanse # det du liker best av smaker # 345
balanse # når ingen smak tar helt over for de andre # 2345
ettersmak # smaken som sitter igjen når du har svelget # 2345
syre # stoff som gjør maten sur, som sitronsaft # 123
sterk # brennende følelse fra for eksempel chili # 123
å salte forsiktig # ha i litt, smake og vente før du tar mer # 12
smaksprøve # liten bit du tar for å kjenne etter # 12
`, "Hva kjenner du på tunga, og hva kjenner du i nesa?");
const smakQ = lesQ(`
12 # Hvor mange grunnsmaker regner vi med? # Fem # Tre|Ti|Én for hver matvare # Salt, søtt, surt, bittert og umami. # Tell rutene. # g_smaker
12 # Hvilken grunnsmak kjenner du tydelig i moden ost og sopp? # Umami # Surt ~ Det er sitron og eddik som er sure.|Søtt|Bittert # Umami er fyldig og rund, som i god kraft. # Det er den femte grunnsmaken. # g_mat:parmesan:sopp
12 # Hva kjenner tunga med? # Smaksløker # Smakstråder|Små ører som lytter til maten|Tennene # Inni hver smaksløk er det celler som kjenner smak og sender beskjed til hjernen. # Ordet begynner med smak. # g_tunge
12 # Hvilken av disse er surest? # Sitronsaft # Honning|Loff|Kokt potet uten noe på # Sitronsaft er en syre. # Hvilken får deg til å rynke hele ansiktet?
12 # Hva bør du gjøre før du salter maten ekstra? # Smake på den # Riste bøssa hardt|Vente til neste dag|Spørre naboen om de synes maten er salt # Kanskje er den salt nok alt. Du kan legge til, men ikke ta bort. # Hvordan vet du om maten trenger det?
123 # Hvor på tunga kan du kjenne surt? # Over hele tunga # Bare på sidene ~ Det sto i gamle bøker, men det er feil.|Bare på tuppen ~ Det er en gammel myte.|Bare helt bakerst i svelget # Alle smaksløker kan kjenne alle fem grunnsmakene. Prøv selv med litt sitronsaft! # Se på prikkene. Ligger hver farge på ett sted? # g_tunge
123 # Hvorfor smaker maten lite når du er tett i nesa? # Lukten når ikke fram # Tunga blir kald og sover|Smaksløkene faller av når du er syk|Maten mister saltet # Mye av det vi kaller smak, er egentlig lukt. Tunga kjenner fortsatt salt, søtt, surt, bittert og umami. # Hva er stengt?
123 # Er «sterkt», som i chili, en grunnsmak? # Nei, det er en følelse av varme # Ja, det er den femte grunnsmaken ~ Den femte er umami.|Ja, det er det samme som salt|Nei, det er bare en lukt som sitter i nesa # Et stoff i chili virker på nerver som kjenner varme og smerte. Derfor brenner det. # Hva kjenner du når du spiser chili: smak eller svie?
123 # Suppa ble litt for sur. Hva kan hjelpe? # Litt sukker eller fløte # Mer sitronsaft ~ Den gjør suppa enda surere.|Mer eddik|Å servere den i en større bolle # Søtt demper surt, og fett runder av smaken. # Hvilken smak står mot surt?
234 # Dressingen smaker flatt og kjedelig. Du har alt hatt i olje og urter. Hva prøver du først? # Litt salt og litt syre # Mye mer av den samme olja ~ Olje har nesten ingen smak alene.|Mer vann|En hel boks sukker # Salt løfter fram andre smaker, og syre gjør dem friske. # Hvilke grunnsmaker mangler?
234 # Hvorfor strør mange litt salt på karamell og sjokolade? # Salt demper bittert og løfter søtt # Salt gjør sjokoladen varm|Salt fjerner alt sukkeret i sjokoladen|Salt gjør at den smelter fortere # Små mengder salt får andre smaker til å komme bedre fram. # Hva skjer med de andre smakene?
234 # Hva er det beste å drikke hvis chilien brenner? # Melk # Vann ~ Stoffet løser seg ikke i vann, så vannet flytter det bare rundt.|Varm te|Sitronsaft # Stoffet som brenner, løser seg i fett og bindes av melk. Yoghurt og rømme hjelper også. # Hvilken drikk har fett i seg?
234 # Smeltet iskrem smaker søtere enn frossen. Hvorfor? # Kulde demper søtsmaken # Sukkeret kommer fra lufta|Isen lager nytt sukker når den smelter|Frossen is har ikke sukker # Kald mat smaker mindre. Derfor trenger is mye sukker for å smake søtt når den er iskald. # Er det mer sukker i isen når den er smeltet?
234 # Hva oppdaget den japanske forskeren Kikunae Ikeda i 1908? # Umami # At tunga har et smakskart|At sitron er sur|Hvordan man lager iskrem uten sukker # Han fant stoffet som gir den fyldige smaken i kraft av tang, og ga smaken navnet umami. # Hvilken grunnsmak har et japansk navn?
234 # Tomatsausen smaker tynt. Hva gir mer umami? # Litt soyasaus eller parmesan # Mer vann ~ Vann gjør smaken tynnere.|Mer sukker ~ Det gir søtt, ikke umami.|Isbiter # Moden ost, soyasaus, sopp og tomatpuré har mye umami. # Hvilke matvarer hører til den femte ruta? # g_smaker
345 # To elever smaker på samme rosenkål. Den ene synes den er veldig bitter, den andre knapt. Hvem har rett? # Begge, for vi kjenner bittert ulikt # Den første, for rosenkål er alltid like bitter for alle|Den andre, for rosenkål er ikke bitter|Ingen, for bittert finnes ikke # Noen er født med smaksceller som reagerer mye sterkere på visse bitre stoffer. # Kan to mennesker kjenne ulikt på det samme?
345 # Hvorfor kan det være lurt å smake på noe nytt flere ganger? # Mange venner seg til smaken # Smaken forsvinner helt til slutt|Maten blir søtere av å bli smakt på|Alle ender med å like alt # Mange trenger å smake 8–10 ganger eller mer før de liker noe nytt. Og det er lov å ikke like alt. # Hva skjer når noe blir kjent?
345 # Du skal teste hvor mye lukten betyr. Hvordan gjør du det best? # Smaker samme mat med og uten nesa klemt igjen # Smaker to helt ulike matvarer med øynene lukket hele tiden|Lukter på maten uten å smake|Smaker bare med nesa klemt igjen # Bare én ting skal være ulik: lukten. Da vet du at det er den som gir forskjellen. # Hva må være likt, og hva må være ulikt?
345 # En kokk vil bruke mindre salt i suppa, men beholde mye smak. Hva er et godt råd? # Bruke sopp, tomat, urter og sitron # Bytte saltet med soyasaus ~ Soyasaus har svært mye salt.|Koke suppa med dobbelt så mye vann|Servere den iskald ~ Kulde demper smaken. # Umami, syre og urter gir mye smak uten mye salt. # Hvilke smaker kan løfte maten i stedet?
345 # Reklame for en juice sier «naturlig søt». Hva kan du kjenne med tunga? # At den er søt, men ikke hvor sukkeret kommer fra # Om sukkeret er fra frukt eller fra en pose|Nøyaktig hvor mye sukker det er i glasset|At den er sunn # Tunga kjenner søtt. For å vite mer må du lese på pakken. # Hva er det tunga er laget for å kjenne?
45 # En rett med laks (fet), søt gulrot og salt smør smaker litt tungt. Hva ville balansert den best? # Noe surt, som sitron # Noe fett, som majones|Noe søtt, som honning|Mer salt smør # Syre gjør at fet mat kjennes friskere. Derfor hører sitron og fisk ofte sammen. # Hvilken grunnsmak finnes ikke på tallerkenen?
45 # Smakskartet i gamle bøker viste søtt på tuppen og bittert bakerst. Hvordan kan du best vise at det er feil? # Dryppe sukkervann ulike steder på tunga # Lese kartet en gang til|Spørre den som er eldst i klassen|Spise en hel middag og tenke etter # Kjenner du søtt på siden og bakerst også, stemmer ikke kartet. Et forsøk er bedre enn å gjette. # Hva kan du prøve i stedet for å tro?
45 # Hvorfor velger mange søt mat når de kan velge fritt? # Vi er født med å like søtt # Bare søt mat har smak|Søt mat er alltid billigst i butikken|Tunga kan bare kjenne søtt # Både morsmelk og moden frukt er søt. Mange andre smaker lærer vi å like. # Hva er den første maten et menneske får?
45 # Hvilken påstand kan du ikke teste med et forsøk på kjøkkenet? # At surt er en bedre smak enn salt # At kald saft smaker mindre søtt enn varm|At lukten betyr mye for smaken|At litt salt demper bittert # Hva som er best, er en mening. De andre kan du prøve ut ved å smake. # Hvilken handler om hva folk liker?
`);
const smakP = lesP(`
12 # Umami er en grunnsmak # Chili er en grunnsmak
12 # Sitron og eddik smaker surt # Sitron og eddik smaker bittert
12 # Ren kakao er bitter # Ren kakao er søt
12 # Nesa er viktig for smaken # Nesa har ingenting med smaken å gjøre
123 # Hele tunga kan kjenne søtt # Bare tungespissen kan kjenne søtt
123 # Smaksløker finnes også i ganen og svelget # Smaksløker finnes bare på tungespissen
234 # Søtt kan dempe surt # Søtt gjør surt enda surere
234 # Kald mat smaker mindre enn lunken # Kald mat smaker mer enn lunken
234 # Mynte lurer nerver som kjenner kulde # Mynte gjør munnen mange grader kaldere
234 # Soyasaus er både salt og full av umami # Soyasaus er helt uten salt
345 # Folk kan kjenne bittert ulikt sterkt # Alle kjenner bittert akkurat like sterkt
345 # Mange lærer å like nye smaker med tiden # Det du liker som liten, kan aldri endre seg
345 # Syre får fet mat til å kjennes friskere # Syre gjør fet mat enda fetere
45 # Hva som smaker best, er en mening # Det er bevist hvilken smak som er best
45 # Én matvare kan ha flere grunnsmaker # Hver matvare har bare én grunnsmak
`);
const smakB1 = trykkene("grunnsmaker", `
12 # Trykk på ruta med **surt**. # surt # Se etter sitronen. # Sitron og eddik er sure fordi de er syrer.
12 # Trykk på ruta med **umami**. # umami # Se etter moden ost og sopp. # Umami er fyldig smak, som i ost, sopp og kraft.
123 # Trykk på ruta med **bittert**. # bittert # Se etter kakao. # Kakao og rosenkål er bitre.
123 # Du har laget en dressing som er altfor sur. Trykk på smaken som demper best. # sott # Hva har du i saftmugga for å dempe sitronen? # Søtt demper surt. Derfor er det sukker i lemonade.
234 # Hvilken smak har laks nytte av når den er fet og mild? Trykk på den. # surt # Hva legger mange på fisken ved bordet? # Syre fra sitron får fet mat til å kjennes friskere.
234 # Suppa smaker tynt og mangler fylde. Trykk på smaken du vil ha mer av. # umami # Hva har kraft og moden ost? # Umami gir fylde. Sopp, tomat og ost hjelper.
234 # Trykk på smaken som ofte forteller at en plante kan være giftig. # bittert # Hvilken smak får mange til å spytte ut? # Mange giftige planter er bitre. Men ikke alt som er bittert, er giftig, og ikke alt giftig er bittert.
345 # Kaffen er for bitter. Trykk på **to** smaker som kan dempe det. # salt|sott # Den ene er vanlig i kaffe. Den andre brukes i sjokolade i små klyper. # Søtt demper bittert, og en liten klype salt gjør det også.
`, {}, ["salt", "sott", "surt", "bittert", "umami"]);
const smakB2 = trykkene("sansene", `
12 # Hvilken sans kjenner at suppa dufter av tomat? Trykk på den. # lukt # Hvilken del av ansiktet dufter med? # Lukten forteller hjernen mye om maten før du smaker.
12 # Hvilken sans hører at knekkebrødet knaser? Trykk på den. # horsel # Hva er det som lager lyd? # Lyden forteller at brødet er sprøtt.
123 # Hvilken sans ser om brødet er gyllent? Trykk på den. # syn # Hva bruker du for å se farger? # Vi spiser med øynene også.
123 # Du er tett i nesa. Trykk på sansen som er stengt. # lukt # Hva virker ikke når nesa er tett? # Uten lukt smaker jordbær og eple nesten likt: bare søtt og surt.
234 # Hvilken sans kjenner grunnsmakene? Trykk på den. # smak # Hvor er smaksløkene? # Smakssansen kjenner salt, søtt, surt, bittert og umami.
234 # Hvilken sans kjenner om suppa er kremet og varm? Trykk på den. # folelse # Det er ikke en grunnsmak. Hva kjenner du mot tunga og fingrene? # Følelsen merker tekstur og temperatur.
`);
// Retter og smakene i dem
const RSMAK = R(`
234 # Pannekaker med sukker og sitronsaft # søtt|surt # Sukkeret er søtt og sitronsaften sur.
234 # Ovnsbakt laks med sitron og salt # surt|salt # Sitronen er sur, og saltet er salt.
234 # Kakao med melk og sukker # søtt|bittert # Kakaopulveret er bittert, og sukkeret er søtt.
234 # Pasta med parmesan og sopp # umami|salt # Ost og sopp gir umami, og osten er salt.
2345 # Rømme og syltetøy på vaffel # surt|søtt # Rømme er syrlig, og syltetøyet er søtt.
345 # Rosenkål med bacon og honning # bittert|salt|søtt # Kålen er bitter, baconet salt og honningen søt.
345 # Wok med soyasaus, lime og litt sukker # umami|salt|surt|søtt # Soyasaus gir umami og salt, lime surt og sukker søtt.
345 # Salat med fetaost, eddik og druer # salt|surt|søtt # Osten er salt, eddiken sur og druene søte.
345 # Tomatsuppe med parmesan og grapefruktsaft # umami|salt|surt|bittert # Tomat og ost gir umami og salt, grapefrukt surt og bittert.
45 # Mørk sjokolade med havsalt og bringebær # bittert|salt|surt|søtt # Sjokoladen er bitter og litt søt, saltet er salt, og bærene er sure og søte.
45 # Misosuppe med sopp og en skvett lime # umami|salt|surt # Miso (gjærede soyabønner) og sopp gir umami og salt, lime gir surt.
`);
const smakR = (n, r) => { const [, rett, s, h] = r.av(RSMAK.filter(x => x[0].includes(n))), ja = D(s); return { type: "flervalg", sp: `Hvilke grunnsmaker kjenner du tydelig i denne retten?\n\n**${rett}**`, riktige: ja, feil: SMAK5.filter(x => !ja.includes(x)), hint: "Ta én ingrediens om gangen. Hva smaker den alene?", losning: h }; };
const smakD = R(`
234 # Salsaen er altfor sur. # Litt sukker # Mer lime|Mer eddik|Litt vann og mer lime # Søtt demper surt.
234 # Kakaoen er for bitter. # Litt sukker eller melk # Enda mer kakaopulver i koppen|Sitronsaft|Mer varme på plata # Søtt og fett demper bittert.
234 # Grønnsakssuppa smaker tynt og lite. # Tomatpuré og sopp # Mer vann|Mange isbiter|Mer kokt potet uten salt # Tomatpuré og sopp gir umami og fylde.
234 # Laksen er fet og tung. # Sitron # Mer smør|Majones|Honning og mer smør # Syre får fet mat til å kjennes frisk.
345 # Gryta ble for salt. # Mer grønnsaker og vann # Soyasaus|Parmesan på toppen|Buljongterning og litt mer soyasaus # Du kan ikke ta saltet ut, men du kan fordele det på mer mat.
345 # Guacamolen er blek og flat i smaken. # Lime og en klype salt # Mer avokado|Fløte|Mer avokado og litt mer olje # Avokado er mild og fet. Syre og salt vekker smaken.
345 # Yoghurtsausen er for sur til de minste. # Agurk og litt honning # Mer sitron|Eddik|En ekstra spiseskje med eddik # Søtt demper syren, og agurken gjør den mildere. Barn under ett år skal ikke ha honning.
345 # Tomatsausen er sur og litt skarp. # Revet gulrot og lang koking # Eddik|Sitronsaft|Kort koking og mer eddik # Gulrot er søt, og lang koking gjør smaken rundere.
45 # Linsegryta er mild og litt kjedelig. Du vil ikke ha mer salt. # Lime og stekt løk # Mer vann|Flere kokte linser uten krydder|Mer ris # Stekt løk er søt og full av bruningssmak, og lime gjør den frisk.
`);
const smakBal = (n, r) => { const [, sp, sv, f, h] = r.av(smakD.filter(x => x[0].includes(n))); return { type: "valg", sp: `${sp} Hva hjelper best?`, svar: sv, feil: D(f), hint: "Søtt demper surt og bittert. Surt frisker opp fett. Umami gir fylde.", losning: h }; };
const smakRek = rekkene(`
123 # Slik tester du hva nesa betyr. Sett i rekkefølge. # Klem igjen nesa|Legg biten på tunga og tygg|Kjenn etter hvilke grunnsmaker du merker|Slipp nesa mens du tygger|Kjenn at resten av smaken kommer # Når må du klemme igjen nesa? # Når du slipper nesa, stiger lukten opp fra munnen, og plutselig kjenner du hva det er.
234 # Fra maten til hjernen. Sett i rekkefølge. # Maten blandes med spytt|Smaken løses opp og når smaksløkene|Smakscellene reagerer|Nerver sender beskjed|Hjernen kjenner igjen smaken # Hva må skje før en smaksløk merker noe? # Bare det som er løst opp i spytt eller væske, når inn til smakscellene.
234 # Slik smaker du til en suppe. Sett i rekkefølge. # Ta litt suppe i en ren skje|La den kjølne litt|Smak og tenk: Hva mangler?|Ha i litt salt, syre eller sukker|Rør om og smak igjen med ren skje # Hvorfor må den kjølne først?
345 # Hvor mye salt er det i maten? Sett fra minst til mest per 100 gram. # agurk|brød|spekeskinke|soyasaus|salt # Agurk er nesten bare vann. # Agurk har nesten ikke salt, brød omtrent 1 g, spekeskinke omtrent 8 g og soyasaus rundt 15 g.
`);
femte({
  id: "mh5-grunnsmaker", kap: "Smak og munnfølelse", navn: "De fem grunnsmakene", ikon: "👅", om: "Salt, søtt, surt, bittert og umami, og hvordan de balanserer hverandre.",
  forklar: () => [
    { t: "Hvorfor er ketsjup så godt til så mye? Fordi den treffer nesten alle smakene på én gang: søtt sukker, sur eddik, salt og tomat med umami. Tunga kjenner **fem grunnsmaker**: salt, søtt, surt, bittert og umami.", f: F.bilde("grunnsmaker", { navn: true }) },
    { t: "Smaken kjennes av **smaksløkene**. Du har flere tusen på tunga, i ganen og i svelget. Trykk på delene i tegningen. I gamle bøker finnes det et «smakskart» over tunga, men det er **feil**: Du kan kjenne alle fem smakene over hele tunga.", f: F.bilde("smaksloker", { utforsk: true }) },
    { t: "Tunga gjør ikke jobben alene. Mye av det vi kaller smak, er **lukt**. Klem igjen nesa og ta en bit eple: Du kjenner søtt og surt, men ikke eple. Slipp nesa, og der kom det!", f: F.bilde("sansene", { navn: ["lukt", "smak"] }) },
    { t: "**Chili** er ikke en grunnsmak. Et stoff i chilien lurer nervene i munnen til å tro at det brenner. **Mynte** lurer dem til å kjenne kulde. Melk eller yoghurt hjelper mot chili, for stoffet løses i fett og ikke i vann.", f: F.mat("chili", { b: 150, alt: "En rød chili" }) },
    { t: "Kokker leter etter **balanse**. Søtt demper surt. Surt gjør fet mat friskere. Litt salt demper bittert og løfter de andre smakene. Umami gir fylde. Smaker maten kjedelig, spør du: *Hvilken grunnsmak mangler?*", f: F.tabell([["Maten er …", "Prøv litt …"], ["for sur", "søtt"], ["for fet og tung", "surt"], ["for bitter", "søtt eller salt"], ["tynn og flat", "umami og salt"]]) },
    { t: "Vi liker ulike ting. Noen kjenner bittert mye sterkere enn andre, og mange må smake 8–10 ganger før de liker noe nytt. Smaken påvirker hva vi velger å spise. Hva liker du nå som du ikke likte før?", f: F.mat("oliven", { b: 140, alt: "Oliven" }) },
    { t: "Lag en **smakslab**! Smak med ren skje etter hvert steg, og si høyt hvilken grunnsmak som kom. Stopp når du synes det er balanse. To kokker får ofte to ulike salsaer, og begge kan være gode.", f: F.oppskrift({ tittel: "Salsa med fem smaker", porsjoner: 4, tid: "20 min", voksen: "når du bruker kniven", bilde: F.mat("tomat", { b: 130, alt: "En tomat" }), ting: [[4, "", "modne tomater"], [0.25, "", "rødløk"], [1, "", "lime"], [0.5, "ts", "salt"], [0.5, "ts", "sukker"], [1, "dl", "ruccola"]], utstyr: ["kniv og skjærefjøl", "bolle", "flere rene skjeer"], steg: ["Skyll tomater, lime og ruccola. Kutt tomatene i små terninger. Smak: **søtt og umami**.", "Finhakk rødløken, og rør den inn.", "Press lime over, litt om gangen. Smak: **surt**.", "Dryss på salt, og rør. Vent et minutt. Smak: **salt**.", "Er den for sur? Ha i litt sukker.", "Grovhakk ruccolaen, og vend den inn. Smak: litt **bittert**."], tips: "Godt på lompe, i taco eller til fisk og bønner. La salsaen stå i ti minutter, så blander smakene seg." }) }
  ],
  oppgave: blanding(["bBvspoqqPr", "bBvspoqqPrR", "bBvsfRkqqPrh", "bRRkkfqqPrhB", "RRkkfqqqPr"], { b: smakB1, B: smakB2, v: smakK.v, s: smakK.s, f: smakK.f, p: smakB.p, o: smakB.o, h: smakB.h, q: spm(smakQ, "Tenk på hva tunga kjenner, og hva nesa gjør."), P: sanne(smakP, "Tenk på forsøkene med nesa og tunga."), r: smakRek, R: smakR, k: smakBal }),
  rask: raskAv(`
Sitron # surt
Honning # søtt
Spekeskinke # salt
Kakao uten sukker # bittert
Moden ost # umami
Eddik # surt
Moden banan # søtt
Rosenkål # bittert
Kjøttkraft # umami
Fetaost # salt
Rabarbra # surt
Sopp # umami
Mørk kaffe # bittert
Sukkertøy # søtt
Potetgull # salt
Demper chili # melk
`)
});

/* ---------- Tekstur og sanser ---------- */
FIG.t_tekst = k => F.bilde("tekstur", { ...(k && { spor: k }), alt: "Seks ruter med mat. Forstørrelsesglasset viser hvordan maten er inni" });
FIG.t_sans = k => F.bilde("sansene", { ...(k && { spor: k }), alt: "Et barn som spiser knekkebrød og suppe" });
FIG.t_mat = (...l) => kol(...l.map(x => F.mat(x, { b: 110 })));
const tekstK = kurvene(["sprø", "kremet", "seig", "saftig"], `
0 # knekkebrod=knekkebrød # Nesten alt vannet er stekt ut, så det knaser. # 12345
0 # flatbrod=flatbrød # Det er tynt og tørt, og da knekker det. # 12345
0 # chips av potet # Tynne skiver har mistet nesten alt vannet i varmen. # 123
0 # ristede nøtter # Risting tar ut vann og gir knas. # 2345
0 # nystekt, tynn pizzakant # Varmen har tørket ut skorpa. # 345
0 # ristet havre # Vannet dampet bort i panna. # 345
1 # avokado=moden avokado # Fettet og det myke fruktkjøttet kjennes glatt. # 12345
1 # hummus=hummus # Kikertene er kjørt helt glatte. # 12345
1 # yoghurt # Tykk og glatt uten biter. # 123
1 # mosede poteter med melk # Potetene er trykket fra hverandre og blandet med væske. # 2345
1 # banan=moden, most banan # Moden banan blir glatt når den moses. # 345
1 # hvit saus # Melet har svelt og gjort melka tykk. # 345
2 # karamell # Den strekker seg når du tygger. # 123
2 # tørkede aprikoser # Mye av vannet er borte, og sukkeret holder på resten. # 12345
2 # tørket reinkjøtt # Tørking gjør kjøttet fast, så du må tygge lenge. # 2345
2 # smeltet hvitost # Proteinene i osten blir til lange tråder. # 234
2 # lakris # Den er myk, men holder igjen når du tygger. # 12
2 # skorpa på dagsgammelt brød # Vann fra midten har trukket ut i skorpa. # 45
3 # vannmelon=vannmelon # Melon er nesten bare vann, og saften renner. # 12345
3 # appelsin=appelsin # Små blærer inni appelsinen er fulle av saft. # 12345
3 # tomat=moden tomat # Tomaten er full av vann og kjerner i gelé. # 12345
3 # paere=moden pære # Moden pære er myk og full av saft. # 234
3 # laks som er passe stekt # Saften er fortsatt i fisken. # 345
3 # agurk=agurk # Over 90 prosent av agurken er vann. # 45
`, { vis: bit, sp: "Hvilket ord passer best til teksturen? Sorter.", en: t => `Hvilket ord passer best til **${t}**?`, alle: k => `Velg alt som er **${k}**.`, hint: "Tenk deg at du biter i det. Knaser det, glir det, må du tygge lenge, eller renner saften?" });
const tekstS = kurvene(["synet", "lukten", "hørselen", "følelsen i munnen"], `
0 # Skorpa er gyllenbrun. # Farge ser du. # 123
0 # Suppa er oransje med grønne prikker. # Farge ser du. # 1234
0 # Saften er klar som glass. # Du ser om noe er klart. # 2345
0 # Fisken deler seg i hvite flak. # Du ser om fisken er ferdig. # 345
0 # Kanten på salatbladet henger. # Du ser at bladet har mistet vann. # 2345
1 # Kjøkkenet dufter av kanel. # Duft når nesa. # 123
1 # Melka stinker surt. # Lukten forteller at melka er gammel, før du smaker. # 1234
1 # Det er en røykaktig aroma i osten. # Aroma er lukt. # 2345
1 # Urtene dufter når du gnir dem. # Gnidningen slipper ut stoffer som når nesa. # 345
1 # Løken i panna sprer søt duft. # Duft når nesa. # 123
2 # Det knaser når du tygger. # Lyden sier at det er sprøtt. # 123
2 # Det freser i panna. # Lyden sier at det er varmt nok, og at vann damper bort. # 1234
2 # Brødet høres hult ut når du banker under. # Slik kan du høre at brødet er ferdig stekt. # 345
2 # Popkornene popper sjeldnere. # Lyden sier at de nesten er ferdige. # 2345
2 # Eplet sier knekk når du biter. # Et saftspent eple gir lyd. # 123
3 # Sausen er glatt og tykk. # Tunga kjenner om noe er glatt. # 123
3 # Grøten har klumper. # Du kjenner klumpene mot tunga. # 1234
3 # Kjøttet er seigt. # Kjeven merker at du må tygge lenge. # 123
3 # Isen er iskald og myk. # Temperatur og tekstur er følelse. # 2345
3 # Kjeksen smuldrer på tunga. # Tunga merker at den går i små biter. # 345
`, { sp: "Hvilken sans bruker du mest her? Sorter.", en: t => `Hvilken sans bruker du mest når du merker dette?\n\n«${t}»`, alle: k => `Velg alt du merker med **${k}**.`, hint: "Hvordan ville du merket det med øynene igjen? Og med nesa igjen?" });
const tekstB = begreper(`
sprø # knaser og knekker når du biter # 123
kremet # glatt og tykk, uten klumper # 123
seig # må tygges lenge, og strekker seg litt # 123
saftig # full av væske som renner når du biter # 123
tekstur # hvordan maten kjennes i munnen # 123
kontrast # to ting som er tydelig forskjellige, som sprøtt og mykt # 2345
luftig # lett og full av små bobler # 1234
kornete # med mange små, harde biter # 2345
smuldrete # går lett i små biter # 2345
mør # myk og lett å tygge # 1234
geléaktig # dirrer og er glatt som en gelé # 345
fibrete # med lange tråder du kjenner mellom tennene # 345
fløyelsmyk # helt jevn og glatt mot tunga # 345
tørr # suger opp spyttet, så det er vanskelig å svelge # 1234
`, "Tenk på en matvare som passer til ordet.");
// Grunnlag, tekstur, hva som gir kontrast, og hva som er like mykt eller like sprøtt
const KONTR = R(`
123 # Tomatsuppe som er helt glatt # Sprø brødkrutonger # En klatt rømme|Litt mer kokt og most tomat|Smeltet smør # Krutongene knaser mot den glatte suppa.
123 # Yoghurt # Ristet havre og frø # Most banan|Honning som renner|En skje glatt syltetøy til # Havre og frø knaser i den kremete yoghurten.
1234 # Kokt ris # Rå, revet gulrot # Mer kokt ris og litt ekstra vann|Glatt karrisaus|Moset squash # Rå gulrot er sprø og saftig ved siden av den myke risen.
1234 # Bønnemos på lompe # Finkuttet hodekål # Rømme|Mer bønnemos med litt mer vann i|Moden avokado # Kål er sprø selv når den er kuttet tynt.
234 # Fiskegrateng # Råkost av gulrot og eple # Hvit saus|Kokte og mosede poteter med smør|Smør på toppen # Grateng er myk. Råkosten knaser.
234 # Knekkebrød # Kremet avokado # En skive til med tørt knekkebrød|Harde frø|Ristet løk # Knekkebrødet er tørt og sprøtt. Avokado er myk og saftig.
234 # Potetmos # Sprøstekt løk # Smeltet smør|Mer melk, så mosen blir enda glattere|Brun saus # Løken gir knas til den myke mosen.
345 # Smoothie i skål # Skiver av fast eple og nøtter eller frø # Mer frossen most mango|Glatt yoghurt|En flat klatt honning på toppen # Smoothien er glatt. Eple og frø må tygges.
345 # Ovnsbakt laks # Lettkokte, sprø sukkererter # Mykkokte gulrøtter og potetmos|Rømmesaus|Potetmos # Laksen er mør. Sukkererter gir knekk.
345 # Sprø taco med hardt skjell # Kremet guacamole # Mais som er ristet hard|Knuste tortillachips|Rå, tykke løkringer med tørt krydder # Skjellet knaser. Guacamolen er myk og binder alt sammen.
45 # Seig, tørket frukt på et fat # Kremet kesam # Karamell|Mer tørket frukt av en annen farge|Lakris # Kesamen er myk, så ikke alt må tygges like lenge.
`);
const tekstKo = (n, r) => { const [, rett, sv, f, h] = r.av(KONTR.filter(x => x[0].includes(n))); return { type: "valg", sp: `**${rett}** trenger mer kontrast i munnen. Hva gir størst forskjell i tekstur?`, svar: sv, feil: D(f), hint: "Finn først ut om retten er myk eller sprø. Kontrast er det motsatte.", losning: h }; };
const tekstQ = lesQ(`
12 # Hva er tekstur? # Hvordan maten kjennes i munnen # Hvor mye maten koster|Hvor maten kommer fra|Hvilken grunnsmak maten har ~ Det er smak. Tekstur er følelse. # Sprø, myk, seig og kremet er ord for tekstur. # Tenk på forskjellen mellom chips og banan.
12 # Hva heter teksturen i ruta med spørsmålstegnet? # Sprø # Kremet|Seig|Saftig og veldig våt # Knekkebrød er tørt og knaser. # Se på sprekkene i glasset. # t_tekst:spro
12 # Hva heter teksturen i ruta med spørsmålstegnet? # Kremet # Sprø og veldig tørr|Hard|Seig # Avokado er glatt og full av mykt fett. # Tenk deg at du moser den med en gaffel. # t_tekst:kremet
12 # Hva heter teksturen i ruta med spørsmålstegnet? # Saftig # Sprø|Tørr og hard|Kremet # Melonen er full av vann som renner når du biter. # Hva renner nedover haka? # t_tekst:saftig
12 # Hvilket ord forteller mest om et eple? # Sprøtt og syrlig # Godt ~ Da vet vi bare at du liker det.|Helt greit å spise|Vanlig # Presise ord gjør at andre kan forestille seg maten. # Hvilket ord sier noe om hvordan det kjennes?
123 # Hvorfor blir kjeks myk når den ligger framme? # Den trekker til seg vann fra lufta # Den mister alt vannet ~ Da ville den blitt enda sprøere.|Sukkeret forsvinner ut i rommet|Den blir eldre og derfor varmere # Tørr mat er sprø. Når det kommer vann inn igjen, blir den myk. # Hva er det i lufta som kjeksen mangler?
123 # Hvorfor blir brød hardt når det ligger framme? # Det mister vann, og stivelsen stivner # Det får mer vann ~ Da ville det blitt mykt.|Melet blir til sand|Det blir kaldere for hver dag som går # Brød er mykt fordi det holder på vann. Pakk det inn, så holder det lenger. # Hva forsvinner fra brødet?
123 # Når bør du ha ristet havre på yoghurten? # Rett før du spiser # Kvelden før|Mens yoghurten lages på meieriet|En time før, så den får trukke godt # Havren suger vann fra yoghurten og blir myk hvis den venter. # Hva skjer med sprø mat som blir våt?
123 # Hvordan kan du høre at mat er sprø? # Den knaser når den knekker # Den er helt stille|Den plasker|Den piper når den er kald # Tørre, tynne vegger i maten sprekker og lager lyd. # Bit i et knekkebrød inni hodet ditt.
234 # Du vil ha sprø ovnspoteter. Hva hjelper mest? # Tørke dem godt og spre dem utover # Legge dem i en tett haug ~ Da damper de og blir myke.|Dekke dem med vann|Steke dem på lav varme med lokk over hele tiden # Vann må bort før overflaten blir sprø. Tørre poteter med luft rundt slipper dampen ut. # Hva er sprø mats verste fiende?
234 # Salatbladene henger. Hva kan gjøre dem sprø igjen? # Et kaldt vannbad i ti minutter # Litt salt ~ Salt trekker vann ut av bladene.|Ti minutter i varm ovn|Å la dem ligge i sola en stund # Cellene i bladet fylles med vann og blir spente igjen. # Hva har bladene mistet?
234 # Hvorfor blir en kokt gulrot mykere enn en rå? # Varmen løser opp veggene mellom cellene # Vannet i kjelen har vasket bort all smaken|Gulroten mister fargen|Gulroten får sukker av vannet # Celleveggene holder den rå gulroten sprø. Varme gjør dem svakere. # Hva er det som gjør en rå gulrot sprø?
234 # Pastaen har ligget en time i suppa. Hva har skjedd? # Den har sugd til seg vann og blitt myk # Den har blitt sprø ~ Sprø mat er tørr.|Den har blitt rå igjen av å ligge i suppa så lenge|Den har krympet # Pasta fortsetter å trekke vann. Kok den for seg hvis suppa skal stå. # Hva gjør tørr stivelse i væske?
234 # Hvorfor er knekkebrød og flatbrød sprøtt lenge etter steking? # Det er svært lite vann i dem # De er stekt av kald deig|De er laget helt uten mel|De har mye mer vann enn vanlig brød ~ Da ville de vært myke. # Lite vann gir både knas og lang holdbarhet. # Hva mangler tørr mat?
345 # Du skal beskrive en suppe for en som ikke ser den. Hvilken beskrivelse er best? # «Tykk og glatt, med små biter av sprø purre» # «Den er kjempegod, du må bare stole på meg»|«Den er sånn som suppe pleier å være»|«Oransje» ~ Fargen sier ikke hvordan den kjennes. # Den forteller både om tekstur og om hva du møter i munnen. # Hvilken kan du kjenne for deg?
345 # Kjøttet i gryta er seigt etter 30 minutter, men mørt etter to timer. Hvorfor? # Seige tråder i kjøttet blir til myk gelé # Kjøttet blir rått igjen|Vannet blir varmere og varmere i to timer ~ Vannet holder 100 °C hele tiden.|Kjøttet suger opp alt saltet # Noen kjøttstykker har mye bindevev. Det trenger lang tid i varm væske. # Hva har skjedd med trådene?
345 # Kyllingfileten ble tørr. Hva var mest sannsynlig grunnen? # Den ble varmere enn nødvendig # Den ble for lite stekt ~ Da ville den vært rå og saftig.|Den fikk hvile etter steking|Den lå i kjøleskap før den ble stekt # Over 75 °C presses mer og mer saft ut. Bruk termometer, så stopper du i tide. # Hva skjer med vannet i kjøttet når det blir veldig varmt?
345 # Du lager en matpakke med salat og brødkrutonger til klokka tolv. Hva gjør du med krutongene? # Pakker dem for seg # Blander dem inn om morgenen ~ Da er de myke til lunsj.|Legger dem nederst i dressingen|Fukter dem litt først # Sprø ting må holdes unna det våte til du skal spise. # Hva skjer hvis de ligger i dressing i fire timer?
345 # Hvorfor rører du ikke muffinsrøra lenge? # Da blir muffinsene seige # Da blir de for søte|Da blir de grønne og rare inni|Da forsvinner melet # Lang røring gjør at proteiner i melet lager et seigt nett. Det er fint i brød, men ikke i muffins. # Hva skjer med en deig når du elter den?
345 # To kokker er uenige: Er agurk «saftig» eller «sprø»? Hva er det beste svaret? # Den kan være begge deler # Bare saftig, for noe med vann kan aldri knase|Bare sprø, for den er grønn|Ingen av delene # Cellene er spente av vann. Når du biter, knekker de, og saften renner ut. # Er det bare lov med ett ord?
45 # Du skal lage en lunsj til en med tannregulering som ikke kan bite i harde ting. Hvilken kontrast er mulig? # Kremet hummus og modne, saftige tomater # Knekkebrød og hele nøtter|Harde rå gulrøtter og sprøtt flatbrød|Hele epler og ristede mandler # Kontrast kan også være kremet mot saftig. Det må ikke være hardt. # Hvilke matvarer er myke, men likevel ulike?
45 # Du lager to porsjoner pasta: 8 og 14 minutter. Hvordan finner du ut hva klassen liker best? # Alle smaker begge uten å vite hvilken som er hvilken # Du forteller først hvilken som er best, og så smaker alle|Du spør bare de som liker myk pasta|Alle ser på et bilde av pasta # Når de ikke vet det, påvirkes de ikke av hva du mener. # Hva kan påvirke svaret deres?
45 # En fabrikk vil at chipsen skal kjennes ekstra sprø. Hva er mest sannsynlig at de jobber med? # Mindre vann og mer lyd når den knekker # Mer vann i hver potetskive|Mykere pose|Tykkere skiver som er litt fuktige inni # Hjernen bruker lyden når den bedømmer hvor sprø noe er. # Hvilke to ting henger sammen med knas?
`);
const tekstP = lesP(`
12 # Sprø mat har lite vann i seg eller spente celler # Sprø mat er alltid søt
12 # Kremet betyr glatt og tykk # Kremet betyr hard og tørr
12 # Du bruker flere sanser når du spiser # Du bruker bare smakssansen når du spiser
123 # Kjeks blir myk når den trekker til seg vann # Kjeks blir myk når den tørker ut
123 # Kontrast er når teksturene er ulike # Kontrast er når alt er like mykt
123 # Lyd kan fortelle om maten er sprø # Lyd har ingenting med mat å gjøre
234 # Dressing gjør salaten slapp hvis den venter # Dressing gjør salaten sprøere jo lenger den venter
234 # En rå gulrot er sprø fordi cellene er spente # En rå gulrot er sprø fordi den er helt tørr
234 # Poteter blir sprøere når de ligger spredt i ovnen # Poteter blir sprøere når de ligger i haug i ovnen
345 # Lang koketid kan gjøre seigt kjøtt mørt # Lang koketid gjør alltid seigt kjøtt enda seigere
345 # For høy varme kan gjøre kylling tørr # For høy varme gjør kylling saftigere
345 # Presise ord hjelper andre å forstå maten # «Godt» og «vondt» er nok til å beskrive all mat
45 # To mennesker kan like ulik tekstur # Alle liker den samme teksturen best
45 # Mat kan være både sprø og saftig # Mat kan bare ha én tekstur
`);
const tekstB1 = trykkene("tekstur", `
12 # Trykk på maten som er **sprø**. # spro # Hvilken knaser og går i stykker? # Knekkebrødet er tørt og knekker lett.
12 # Trykk på maten som er **seig**. # seig # Hvilken strekker seg når du drar? # Karamellen henger sammen i lange tråder.
12 # Trykk på maten som er **kremet**. # kremet # Hvilken kan du smøre på brødet? # Avokado er myk og glatt.
123 # Trykk på maten som er **saftig**. # saftig # Hvilken er nesten bare vann? # Vannmelon er full av saft.
123 # Du trenger noe som kan gi knas på toppen av en suppe. Trykk på **to** ruter. # spro|hard # Hvilke lager lyd når du biter? # Smuldret knekkebrød og hakkede mandler knaser i en glatt suppe.
234 # Forstørrelsesglasset viser små luftrom. Trykk på maten med mye luft i. # myk # Hva har gjæren laget? # Brødet er mykt fordi det er fullt av små hull med luft.
234 # Hvilken mat blir mykere hvis den ligger framme i fuktig luft? Trykk på den. # spro # Hvilken er tørrest? # Knekkebrødet trekker til seg vann og mister knaset.
345 # Hvilken mat får glatt tekstur fordi den har mye fett? Trykk på den. # kremet # Fett kjennes glatt mot tunga. # Avokado har omtrent 20 g fett i 100 g, og det meste er umettet.
345 # Trykk på maten som ikke bør gis til små barn i hele biter, fordi den er liten og hard. # hard # Hva kan sette seg fast i halsen? # Hele nøtter skal ikke gis til barn under tre år.
`, {}, ["spro", "myk", "kremet", "seig", "saftig", "hard"]);
const tekstR = rekkene(`
123 # Sett maten fra mykest til hardest. # yoghurt|moden banan|rå gulrot|rå mandel # Hvilken trenger du ikke å tygge?
234 # Et brød ligger framme uten pose. Sett i rekkefølge. # Ferskt og mykt|Litt tørt i kanten|Hardt hele veien|Knuses til strøbrødmel # Hva skjer etter hvert som vannet forsvinner? # Brødet mister vann. Når det er helt tørt, kan det bli strøbrødmel i stedet for å kastes.
234 # Slik lager du sprø havre. Sett i rekkefølge. # Varm en tørr panne|Ha i havregrynene|Rør til de er gylne|Hell dem på en kald tallerken|Dryss dem på yoghurten # Hva må skje før de er sprø? # På en kald tallerken stopper stekingen, og dampen slipper ut.
345 # Pasta i kokende vann. Sett i rekkefølge. # Hard og tørr|Myk utenpå og hard inni|Mør med litt motstand|Myk hele veien|Klissete og faller fra hverandre # Hvor kommer vannet inn først? # Vannet trenger inn fra utsiden. Kokken stopper der pastaen er best.
345 # Du skal vurdere et nytt brød med sansene. Sett i en lur rekkefølge. # Se på farge og form|Lukt på det|Bryt det og lytt til skorpa|Ta en bit og kjenn teksturen|Smak og beskriv ettersmaken # Hva kan du gjøre før du tar en bit?
`);
femte({
  id: "mh5-tekstur", kap: "Smak og munnfølelse", navn: "Tekstur: sprøtt, mykt og kremet", ikon: "🥣", om: "Hvorfor noe knaser og noe blir seigt, og hvordan du setter ord på det.",
  forklar: () => [
    { t: "Tenk deg myk potetgull. Smaken er den samme, men lysten forsvinner! Vi spiser med **følelsen** også. Hvordan maten kjennes i munnen, heter **tekstur**.", f: F.bilde("tekstur", { navn: true }) },
    { t: "Hvorfor er noe **sprøtt**? Oftest fordi vannet er borte. Knekkebrød, flatbrød og chips er tørre og tynne, og da sprekker de med et knas. Trekker de til seg vann igjen, blir de myke. Derfor lukker vi posen.", f: kol(F.mat("knekkebrod", { b: 150, alt: "Knekkebrød" }), F.mat("flatbrod", { b: 150, alt: "Flatbrød" })) },
    { t: "Men en rå gulrot er jo full av vann, og den er sprø? Ja, der er hver lille celle som en **stappfull ballong**. Når du biter, sprekker ballongene. Mister gulroten vann, blir den slapp. Kaldt vann kan redde den.", f: kol(F.mat("gulrot", { b: 150, alt: "En gulrot" }), F.mat("salat", { b: 150, alt: "Et salathode" })) },
    { t: "Du bruker flere sanser enn du tror. Trykk på dem. Øynene ser fargen på skorpa, ørene hører knaset, nesa lukter, og tunga og tennene kjenner om det er mykt eller hardt.", f: F.bilde("sansene", { utforsk: true }) },
    { t: "Kokker lager **kontrast**: noe sprøtt til noe mykt. En glatt suppe blir mer spennende med ristet brød på toppen. Ha på det sprø **rett før** du serverer, ellers suger det opp vann.", f: kol(F.rett("suppe", { b: 170, alt: "En skål med suppe" }), F.mat("solsikkefro", { b: 130, alt: "Solsikkefrø" })) },
    { t: "«Godt» sier bare at *du* liker det. Prøv å beskrive så presist at en venn kan gjette maten: sprø, saftig, luftig, seig, kornete, fløyelsmyk. Hvilke tre ord passer på det du spiste sist?", f: F.tabell([["I stedet for", "kan du si"], ["godt eple", "sprøtt, saftig og syrlig"], ["rar grøt", "klumpete og litt tørr"], ["fin suppe", "tykk, glatt og varm"]]) },
    { t: "Lag en skål med tre teksturer: kremet, sprøtt og saftig. Rist havren sammen med en voksen, og hør når lyden i panna endrer seg. Smak med en gang, og så igjen etter ti minutter. Hva har skjedd?", f: F.oppskrift({ tittel: "Yoghurt med ristet havre og frukt", porsjoner: 4, tid: "15 min", voksen: "ved stekepanna", bilde: F.mat("havregryn", { b: 130, alt: "Havregryn" }), ting: [[2, "dl", "store havregryn"], [1, "dl", "solsikkefrø"], [1, "ss", "honning"], [1, "krm", "kanel"], [8, "dl", "yoghurt naturell"], [2, "", "epler eller pærer"], [2, "dl", "bær"]], utstyr: ["stekepanne", "sleiv av tre", "tallerken", "kniv og skjærefjøl"], steg: ["Varm en **tørr** stekepanne på middels varme.", "Rist havregryn og solsikkefrø i 5–7 minutter. Rør hele tiden, så de blir gylne og ikke brent.", "Ta panna av plata. Rør inn honning og kanel.", "Hell alt på en kald tallerken. Det blir sprøtt når det blir kaldt.", "Skyll og kutt frukten i små terninger.", "Fordel yoghurten i fire skåler. Ha på frukt og bær, og dryss havren over til slutt."], tips: "Barn under ett år skal ikke ha honning. Yoghurt av havre eller soya passer for dem som ikke tåler melk. Resten av havren holder seg sprø i en tett boks." }) }
  ],
  oppgave: blanding(["bbvspoqqP", "bvskpqqPhr", "bvskoqqPhrwf", "vkkwfqqPprb", "kkwfqqqPprb"], { b: tekstB1, v: tekstK.v, s: tekstK.s, f: tekstK.f, w: tekstS.s, p: tekstB.p, o: tekstB.o, h: tekstB.h, q: spm(tekstQ, "Tenk på hva vannet gjør, og hvordan det kjennes når du tygger."), P: sanne(tekstP, "Tenk på hva som skjer med vannet i maten."), r: tekstR, k: tekstKo })
});
}
