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
45 # Seig, tørket frukt på et fat # Kremet yoghurt # Karamell|Mer tørket frukt av en annen farge|Lakris # Yoghurten er myk, så ikke alt må tygges like lenge.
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

/* ---------- Karbohydrater og fiber ---------- */
FIG.c_korn = k => F.bilde("korn", { ...(k && { spor: k }), alt: "Et hvetekorn i snitt, og to boller med mel" });
FIG.c_kurve = () => F.bilde("langsomme", { alt: "To kurver for blodsukkeret de tre første timene etter at du har spist" });
FIG.c_grov = () => F.bilde("grovhet", { prosent: false, alt: "Fire brødskiver med hver sin sirkel" });
FIG.c_mat = (...l) => kol(...l.map(x => F.mat(x, { b: 110 })));
// [navn, karbohydrat, fiber] i gram per 100 g, avrundet fra Matvaretabellen
const KARB = [["havregryn", 57, 12], ["loff", 46, 4], ["ekstra grovt brød", 34, 8], ["knekkebrød av rug", 55, 18], ["kokte linser", 11, 9], ["kokte kidneybønner", 10, 15], ["kokte kikerter", 10, 8], ["banan", 20, 2], ["eple", 9, 3], ["appelsin", 8, 2], ["bringebær", 3, 4], ["gulrot", 5, 2], ["kokt egg", 0, 0], ["laks", 0, 0], ["kyllingfilet", 0, 0], ["hvitost", 0, 0], ["hvetemel", 68, 5], ["sammalt mel", 58, 13]];
const karbT = (l, i = 2) => F.tabell([["100 g", i === 2 ? "fiber" : "karbohydrat"], ...l.map(x => [x[0], x[i] + " g"])]);
const karbM = (n, r) => {
  if (n < 4) { const i = n < 3 ? 2 : r.av([1, 2]); let l, s; do { l = r.trekk(KARB, 4); s = [...l].sort((a, b) => b[i] - a[i]); } while (s[0][i] === s[1][i] || s[2][i] === s[3][i]); const mest = r.sjanse(.6), x = mest ? s[0] : s[3], o = i === 2 ? "fiber" : "karbohydrater"; return { type: "valg", sp: `Les tabellen. Hvilken mat har **${mest ? "mest" : "minst"} ${o}** i 100 g?`, fig: karbT(l, i), svar: x[0], feil: l.filter(y => y !== x).map(y => y[0]), hint: `Se etter det ${mest ? "største" : "minste"} tallet.`, losning: `**${stor1(x[0])}** har ${x[i]} g ${o} i 100 g.` }; }
  const D2 = [["ekstra grovt brød", 8, 50, "To skiver"], ["loff", 4, 50, "To skiver"], ["havregryn", 12, 50, "En porsjon grøt"], ["kokte linser", 9, 200, "En stor porsjon"], ["kokte kidneybønner", 15, 100, "En porsjon"], ["knekkebrød av rug", 18, 50, "Fire knekkebrød"], ["bringebær", 4, 150, "En skål"], ["eple", 3, 100, "Et lite eple"]], x = r.av(D2), v = x[1] * x[2] / 100;
  if (n === 4 || r.sjanse(.4)) return { type: "tall", sp: `100 g ${x[0]} har omtrent **${x[1]} g fiber**. ${x[3]} er **${x[2]} g**. Hvor mye fiber er det?`, svar: v, enhet: "g", hint: x[2] === 50 ? "50 g er halvparten av 100 g." : x[2] === 100 ? "Det er akkurat 100 g." : "Hvor mange ganger 100 g er det?", losning: `${x[1]} g i 100 g gir **${tall(v)} g** i ${x[2]} g.` };
  const [a, b] = r.trekk(D2.filter(y => y[2] !== 100), 2), s = (a[1] * a[2] + b[1] * b[2]) / 100; return { type: "tall", sp: `Tabellen viser fiber i 100 g. Lunsjen er **${a[2]} g ${a[0]}** og **${b[2]} g ${b[0]}**. Hvor mange gram fiber blir det til sammen?`, fig: F.tabell([["100 g", "fiber"], [a[0], a[1] + " g"], [b[0], b[1] + " g"]]), svar: s, enhet: "g", hint: "Regn ut hver mat for seg først.", losning: `${tall(a[1] * a[2] / 100)} + ${tall(b[1] * b[2] / 100)} = **${tall(s)} g fiber**.` }; };
const karbK = kurvene(["mest stivelse", "mest sukker", "lite av begge"], `
0 # potet=kokt potet # Planten lagrer energi som stivelse i poteten. # 12345
0 # ris=ris # Riskorn er fulle av stivelse. # 12345
0 # pasta=pasta # Pasta er laget av hvetemel og har mye stivelse. # 12345
0 # loff=loff # Loff er bakt av siktet mel, og det er mest stivelse. # 123
0 # havregryn=havregryn # Havre har stivelse, og mye fiber også. # 2345
0 # knekkebrod=knekkebrød # Det er bakt av mel. # 123
0 # linser=linser # Linser har stivelse, fiber og protein. # 345
0 # flatbrod=flatbrød # Det er bakt av mel. # 345
1 # honning=honning # Honning er nesten bare sukker og litt vann. # 12345
1 # saft=saft # Sukkeret er løst opp i vannet. # 1234
1 # drue=druer # Druer har druesukker og fruktsukker. # 123
1 # banan=moden banan # Når bananen modner, blir stivelsen til sukker. # 45
1 # juice=appelsinjuice # Sukkeret er fra frukten, men det meste av fiberen er borte. # 345
1 # syltetoy=syltetøy # Det er laget av bær og sukker. # 1234
1 # brus=brus med sukker # En halv liter kan ha rundt 50 gram sukker. # 123
2 # egg=egg # Egg har protein og fett, men nesten ingen karbohydrater. # 12345
2 # torsk=torsk # Fisk har protein, men ikke karbohydrater. # 12345
2 # kyllingfilet=kylling # Kjøtt har protein, men nesten ingen karbohydrater. # 1234
2 # rapsolje=rapsolje # Olje er bare fett. # 12345
2 # smor=smør # Smør er mest fett. # 1234
2 # hvitost=hvitost # Melkesukkeret er nesten borte når osten er laget. # 345
`, { vis: bit, sp: "Hva slags karbohydrater er det mest av? Sorter.", en: t => `Hva er riktig om **${t}**?`, alle: (k, i) => ["Velg alt som har **mye stivelse**.", "Velg alt der det meste av karbohydratene er **sukker**.", "Velg alt som har **nesten ingen karbohydrater**."][i], hint: "Smaker det søtt? Er det laget av korn eller potet? Eller kommer det fra et dyr eller er bare fett?" });
const karbB = begreper(`
karbohydrater # felles navn på stivelse, sukker og fiber # 123
stivelse # mange sukkerbiter i lange kjeder, som i potet og korn # 1234
sukker # små karbohydrater som smaker søtt # 123
fiber # del av planter som tynntarmen ikke klarer å bryte ned # 1234
fullkorn # hele kornet er med: skall, kim og frøhvite # 45
kim # delen av kornet som kan bli en ny plante # 2345
kli # skallet utenpå kornet, med mye fiber # 2345
siktet mel # mel der det meste av skallet er siktet bort # 2345
sammalt mel # mel der hele kornet er malt med # 123
blodsukker # sukkeret som fraktes rundt i blodet # 2345
druesukker # den lille sukkerbiten som cellene bruker til energi # 345
energi # det kroppen trenger for å bevege seg, tenke og holde varmen # 123
tykktarm # stedet der nyttige bakterier lever av fiber # 345
`, "Tenk på kornet: Hva er ytterst, og hva er innerst?");
const karbQ = lesQ(`
12 # Hvilken mat har mye stivelse? # Potet # Laks|Smør|Agurk med mye saft # Poteten er plantens matlager, og der ligger stivelsen. # Hvilken av dem metter godt og vokser under jorda?
12 # Hva bruker kroppen karbohydrater mest til? # Energi # Å lage nye negler av stivelse|Å fryse|Å få farge på håret # Muskler og hjerne bruker sukkeret som blir til når stivelse brytes ned. # Hva trenger du for å løpe og tenke?
12 # Hvilken del av kornet har mest fiber? # Skallet # Det hvite i midten ~ Der er det mest stivelse.|Lufta mellom kornene|Bare børsten ytterst på spissen # Skallet kalles kli når det er malt. # Hva er kornet pakket inn i? # c_korn
12 # Hva er forskjellen på sammalt og siktet mel? # Skallet er med i det sammalte # Sammalt mel er tilsatt sukker|Siktet mel er laget av ris og ikke av hvete|Det er ingen forskjell # I siktet mel er det meste av skall og kim tatt bort. # Se på de to bollene. # c_korn
123 # Hva skjer med stivelsen når du spiser brød? # Den brytes ned til sukker # Den blir til fiber|Den blir til protein i musklene|Den kommer ut igjen uten å være brukt # Spytt og tarm deler de lange kjedene i små sukkerbiter som går ut i blodet. # Stivelse er en lang kjede. Hva er leddene laget av?
123 # Tygg en bit brød lenge, i et helt minutt. Hvorfor begynner det å smake litt søtt? # Spyttet bryter ned stivelse # Tennene lager sukker når de treffer hverandre|Brødet blir varmt|Brødet får smak av tunga # Et stoff i spyttet deler stivelsen i små, søte biter. Prøv! # Hva blander seg med brødet i munnen?
123 # Hva gjør fiber for magen? # Holder den i gang # Gjør den iskald|Stopper all mat i magen i mange dager ~ Det er omvendt.|Fyller den med luft # Fiber trekker til seg vann og gir mat til nyttige bakterier i tykktarmen. # Tenk på noe som gir fylde og fart.
123 # Hvor finner du fiber? # I planter # I kjøtt ~ Kjøtt har tråder, men ikke kostfiber.|I melk|I alt som er brunt # Korn, bønner, linser, grønnsaker, frukt, bær og nøtter har fiber. Dyr har det ikke. # Vokser det, eller beiter det?
234 # Kurvene viser blodsukkeret etter to slags brød. Hva skjer etter fint brød? # Det stiger fort og faller fort # Det holder seg helt likt i tre timer|Det faller før det stiger|Det stiger svært sakte og flater ut # Lite fiber gjør at stivelsen brytes ned raskt. Tegningen er en skisse, og kropper er litt ulike. # Hvilken kurve har høyest topp? # c_kurve
234 # Hvorfor holder grovt brød deg ofte mett lenger enn fint? # Fiberen gjør at det går saktere # Grovt brød er alltid større|Grovt brød har ikke stivelse ~ Det har stivelse, men også mye fiber.|Fint brød har altfor mye fiber i skorpa # Fiber tar plass, og karbohydratene brytes ned roligere. # Hva er det mer av i grovt brød?
234 # Et brød er mørkt på farge. Kan du være sikker på at det er grovt? # Nei, fargen kan komme av malt eller sirup # Ja, mørkt brød er alltid av hele korn|Ja, for siktet mel er alltid svart|Nei, for grovt brød er alltid kritthvitt # Se på Brødskala'n eller les ingrediensene i stedet. # Kan man farge en deig?
234 # Hva er best rett før en lang fjelltur? # Havregrøt med banan # En stor flaske brus ~ Den gir rask energi, men lite annet og ingen fiber.|Bare et salatblad|Bare en spiseskje olje # Havre gir energi over lang tid, og banan gir litt raskt. # Turen er lang. Hva varer?
234 # Hva har et eple som eplejuice nesten ikke har? # Fiber # Sukker ~ Begge har sukker.|Vann ~ Begge har mye vann.|Smak av eple # Fiberen blir igjen når saften presses ut. Derfor metter eplet mer. # Hva er igjen i pressa når juicen er ferdig?
234 # Knekkebrød har 18 g fiber i 100 g, og loff har 4 g. Hva forteller tallene? # Knekkebrødet er laget av mer av hele kornet # Loffen er laget uten korn|Knekkebrødet er søtere|Loffen har mer av skallet på kornet enn knekkebrødet har # Fiber sitter i skallet. Mye fiber betyr mye av skallet. # Hvor i kornet er fiberen?
345 # Bønner har mye fiber **og** protein. Hva betyr det for en middag? # De kan gjøre gryter og salater mettende # De kan bare brukes som pynt|De må alltid spises med loff for å virke|De gir ingen energi # Belgvekster hører til i flere matgrupper på en gang. # Hva gjør fiber og protein for metthet?
345 # Noen sier: «Karbohydrater er usunt.» Hva er det beste svaret? # Det kommer an på hvilken mat det er # Det er riktig, for kroppen kan ikke bruke dem|Det er riktig for alle over ti år|Det er feil, for alle karbohydrater er helt like # Grovt brød, bønner, frukt og havre gir fiber og næring. Brus og godteri gir mest sukker. # Er havregrøt og brus det samme?
345 # Hvorfor får du energi av både ris, potet og pasta, selv om de smaker lite søtt? # Stivelsen blir til sukker i kroppen # De er dynket i skjult sukker før de selges|De blir til fett med en gang|De har mye salt # Lange kjeder smaker ikke søtt, men de er bygd av sukkerbiter. # Hva er stivelse bygd av?
345 # Hvordan får du mer fiber i pannekaker uten å bytte rett? # Bytter noe av melet med sammalt # Steker dem lenger|Bruker mer smør|Bytter melka med brus og har mer sukker i røra # Sammalt mel har skallet med: omtrent 13 g fiber mot 5 g i 100 g mel. # Hvilken ingrediens er laget av korn?
345 # En venn bytter fra lite til veldig mye fiber på én dag og får luft i magen. Hva er et godt råd? # Øk litt om gangen og drikk vann # Slutt å spise planter|Spis all fiberen til frokost og ingenting resten av dagen|Drikk mindre vann # Bakteriene i tarmen må venne seg til mer fiber, og fiber trenger vann. # Hva trenger både tarmen og fiberen?
45 # Kurven med fint brød går under startstreken etter to timer. Hvordan kan det kjennes? # Som å bli sulten igjen fort # Som å være overmett i tre dager|Som å ha feber|Det kan ikke kjennes, for blodsukkeret er alltid likt # Når blodsukkeret faller fort, kan du bli slapp og sulten. Men søvn, bevegelse og resten av måltidet betyr også mye. # Hva sier kroppen når energien er brukt? # c_kurve
45 # Du skal lage et brød med omtrent dobbelt så mye fiber. Hvilken plan er best? # Bytte mye av det siktede melet med sammalt # Bruke dobbelt så mye gjær|Bruke dobbelt så mye siktet mel ~ Da blir brødet større, men like fint.|Steke det dobbelt så lenge og på mye høyere varme # Det er andelen av hele korn som bestemmer fiberen. # Hvor sitter fiberen, og hvordan får du mer av den delen?
45 # Et fint og et grovt brød har omtrent like mye energi per skive. Hvorfor anbefaler Helsedirektoratet likevel grovt? # Det har mer fiber, vitaminer og mineraler # Det er alltid billigere|Det er lettere å skjære i tynne skiver|Det har ikke noe stivelse # I skall og kim er det fiber, B-vitaminer og jern. Tallet for energi forteller ikke alt. # Hva følger med når hele kornet er med?
45 # «Uten tilsatt sukker» står det på en juice. Kan den likevel ha mye sukker? # Ja, sukker fra frukten # Nei, da er det null sukker ~ «Tilsatt» betyr bare at ingen har hatt i ekstra.|Nei, sukker finnes bare i godteri og brus|Ja, men bare hvis den er gul # Appelsinjuice har omtrent 9 gram sukker i 100 g, selv om alt kommer fra frukten. # Hva betyr ordet «tilsatt»?
`);
const karbP = lesP(`
12 # Potet, ris og pasta har mye stivelse # Potet, ris og pasta er mest protein
12 # Fiber finnes i planter # Fiber finnes i fisk og kjøtt
12 # Stivelse gir energi # Stivelse gir ingen energi
123 # Sammalt mel har med skallet på kornet # Sammalt mel er kornet uten skall
123 # Fiber hjelper magen # Fiber er farlig for magen
123 # Karbohydrater er stivelse, sukker og fiber # Karbohydrater er bare et annet ord for sukker
234 # Stivelse er lange kjeder av små sukkerbiter # Stivelse er en slags fett
234 # Mørkt brød er ikke alltid grovt # Mørkt brød er alltid grovt
234 # Et helt eple har mer fiber enn eplejuice # Eplejuice har mer fiber enn et helt eple
234 # Knekkebrød av rug har mer fiber enn loff # Loff har mer fiber enn knekkebrød av rug
345 # Bønner gir både fiber og protein # Bønner gir bare sukker
345 # Fiber blir mat for bakterier i tykktarmen # Fiber dreper alle bakterier i tykktarmen
345 # «Uten tilsatt sukker» kan ha sukker fra frukten # «Uten tilsatt sukker» betyr alltid null sukker
45 # Fett, protein og fiber sammen med brød gir roligere blodsukker # Blodsukkeret er helt likt uansett hva du spiser til brødet
45 # Blodsukkeret går opp og ned hos alle friske hver dag # Hos friske er blodsukkeret alltid helt likt
`);
const karbD = delene("korn", `
skall # skallet # Har mest fiber, og kalles kli når det er malt. # 12345
hvite # frøhviten # Er den største delen, og den er mest stivelse. # 12345
kim # kimen # Kan spire til en ny plante, og har sunt fett og vitaminer. # 12345
sammalt # det sammalte melet # Er laget av hele kornet, med skall og kim. # 12345
siktet # det siktede melet # Er laget nesten bare av det hvite inni kornet. # 12345
`, { om: "kornet", hint: "Ytterst er skallet. Den lille spiren ligger i den ene enden." });
const karbKu = (n, r) => { const x = r.av([["Trykk på kurven etter **fint brød**.", "fint", "Den kurven stiger brattest.", "Fint brød gir en høy og rask topp."], ["Trykk på kurven etter **grovt brød**.", "grovt", "Den kurven er lavere og lengre.", "Grovt brød gir en lavere og lengre kurve."], ["Trykk på kurven som har høyest topp.", "fint", "Hvilken når lengst opp?", "Etter fint brød stiger blodsukkeret raskest."], ["Du vil ha energi som varer. Trykk på kurven du ønsker deg.", "grovt", "Hvilken holder seg oppe lengst?", "Grovt brød gir en jevnere kurve som varer lenger."]]); return { type: "trykk", sp: x[0], bilde: "langsomme", svar: x[1], blant: ["fint", "grovt", "start"], hint: x[2], losning: { t: x[3], f: F.bilde("langsomme", { navn: true }) } }; };
const karbS = (n, r) => { if (r.sjanse(.55)) { const [navn, f, a, b] = r.av([["halvgrovt", 2, 26, 50], ["grovt", 3, 51, 75], ["ekstra grovt", 4, 76, 100]]); return { type: "sim", sp: `Baker du med mer sammalt mel, blir brødet grovere. Still inn så brødet blir **${navn}** på Brødskala'n.`, sim: "grovhetssim", start: { korn: r.av([0, 5, 10]) }, maal: { felt: [f, f] }, riktige: { korn: Math.round((a + b) / 2 / 5) * 5 }, hint: "Se på hvor mange felt av sirkelen som blir fylt.", losning: `Brødet er ${navn} når mellom ${a} og ${b} prosent av melet er sammalt eller hele korn.` }; }
  return { type: "sim", sp: "Velg mat og tilbehør så energien varer **lengst**, altså så toppen kommer senest.", sim: "blodsukkermat", start: { mat: r.av(["drikke", "fint"]), fiber: "nei" }, maal: { topp: [70, 80] }, riktige: { mat: "grovt", fiber: "ja" }, hint: "Hva gjør at sukkeret slipper sakte ut i blodet?", losning: "Grovt brød med tilbehør som har fiber, gir den lengste og roligste kurven i modellen. På ordentlig er kropper litt ulike." }; };
const karbR = rekkene(`
123 # Fra brødskive til energi. Sett i rekkefølge. # Du tygger brødet|Spyttet begynner på stivelsen|Tarmen deler resten i små sukkerbiter|Sukkeret går ut i blodet|Musklene bruker det til energi # Hvor begynner maten reisen?
234 # Sett brødene fra minst til mest hele korn. # fint|halvgrovt|grovt|ekstra grovt # Tenk på hvor mye av sirkelen som er fylt.
234 # Sett maten fra minst til mest fiber i 100 gram. # laks|loff|havregryn|knekkebrød av rug # Hvilken er ikke en plante? # Laks 0 g, loff omtrent 4 g, havregryn omtrent 12 g og knekkebrød av rug omtrent 18 g.
345 # Fra korn til siktet mel. Sett i rekkefølge. # Kornet blir tresket|Kornet blir renset|Kornet blir malt|Skallet blir siktet bort|Melet blir pakket i poser # Når kan skallet siktes bort?
345 # Sett frokostene fra kortest til lengst metthet, slik modellen viser. # Bare et glass saft|To skiver loff|To grove skiver|To grove skiver med bønnemos og paprika # Hva gir mest fiber?
`);
femte({
  id: "mh5-karbo", kap: "Mat for kroppen", navn: "Karbohydrater og fiber", ikon: "🌾", om: "Stivelse, sukker og fiber: energi til hodet og beina, og mat for magen.",
  forklar: () => [
    { t: "Hvor får du krefter til å sykle, tenke og le? En stor del kommer fra **karbohydrater**. De finnes i tre slag: **stivelse**, **sukker** og **fiber**. Hjernen bruker energi hele døgnet, også når du sover.", f: F.bilde("kroppogmat", { navn: ["hjerne", "mage"] }) },
    { t: "**Stivelse** er lange kjeder av små sukkerbiter. Den finnes i potet, ris, brød og pasta. Kroppen klipper kjedene i stykker, litt etter litt, og bruker bitene til energi. Tygg en brødbit i et minutt, så kjenner du at den blir litt søt!", f: kol(F.mat("potet", { b: 120, alt: "Potet" }), F.mat("ris", { b: 120, alt: "Ris" }), F.mat("pasta", { b: 120, alt: "Pasta" })) },
    { t: "Se inni et hvetekorn. **Skallet** har fiber, **kimen** har vitaminer og sunt fett, og **frøhviten** er mest stivelse. I **sammalt** mel er alt med. I **siktet** mel er det meste av skall og kim tatt bort. Trykk på delene.", f: F.bilde("korn", { utforsk: true }) },
    { t: "**Fiber** kan ikke tynntarmen bryte ned. Er den da bortkastet? Nei! Fiber gir metthet, holder magen i gang og er mat for nyttige bakterier i **tykktarmen**. Fiber finnes bare i planter.", f: kol(F.mat("linser", { b: 120, alt: "Linser" }), F.mat("havregryn", { b: 120, alt: "Havregryn" }), F.mat("bringebaer", { b: 120, alt: "Bringebær" })) },
    { t: "Etter maten stiger **blodsukkeret**. Med fint brød går det fort opp og fort ned. Med grovt brød blir kurven lavere og varer lenger. Prøv selv: Hva skjer når du velger grønnsaker og bønner til?", f: F.sim("blodsukkermat", { mat: "fint", fiber: "nei" }) },
    { t: "Er sukker forbudt? Nei. Men saft, brus og godteri gir mye sukker og lite annet. Frukt har også sukker, og der får du vann, fiber og vitaminer på kjøpet. Vann er den beste tørstedrikken.", f: kol(F.mat("eple", { b: 120, alt: "Eple" }), F.mat("melkeglass", { b: 120, alt: "Et glass melk" }), F.mat("vann", { b: 120, alt: "Et glass vann" })) },
    { t: "Bak rundstykker der omtrent 70 prosent av melet er **sammalt**. Da er de grove. Kjenn på deigen: Grovt mel trekker til seg vann saktere, så deigen skal være litt klissete i starten.", f: F.oppskrift({ tittel: "Grove rundstykker", porsjoner: 16, enhet: "stykker", tid: "2 timer", ovn: "225 grader", voksen: "ved ovnen", bilde: F.mat("rundstykke", { b: 150, alt: "Et rundstykke" }), ting: [[500, "g", "sammalt hvetemel, fint"], [200, "g", "hvetemel"], [0.5, "pakke", "tørrgjær"], [1.5, "ts", "salt"], [5.5, "dl", "lunkent vann"], [2, "ss", "rapsolje"]], utstyr: ["kjøkkenvekt", "stor bolle", "sleiv", "kjøkkenhåndkle", "stekebrett med bakepapir"], steg: ["Bland mel, gjær og salt. Hell i vann og olje, og rør til en deig.", "Elt i 10 minutter. Ha bare på litt ekstra mel hvis du må.", "Legg et klede over bollen, og la deigen heve i 1 time.", "Form 16 rundstykker, og legg dem på bakepapir. La dem etterheve i 30 minutter. Skru på ovnen: 225 °C.", "Stek på midterste hylle i 12–15 minutter.", "Avkjøl på rist, så bunnen ikke blir fuktig."], tips: "Frys det du ikke spiser samme dag. Pensle med vann og dryss på frø før steking, hvis du vil." }) }
  ],
  oppgave: blanding(["vvspokqqPtgm", "vsfpohmqqPtgsj", "sfpohmqqPuSrsj", "fpohmqqqPSr", "fpmmqqqPSrh"], { v: karbK.v, s: karbK.s, f: karbK.f, k: karbK.v, p: karbB.p, o: karbB.o, h: karbB.h, t: karbD.t, g: karbD.g, j: karbD.s, u: karbKu, S: karbS, m: karbM, r: karbR, q: spm(karbQ, "Tenk på kornet, og på hva som skjer med maten i kroppen."), P: sanne(karbP, "Tenk på hvor i kornet fiberen sitter, og hva kroppen gjør med stivelsen.") })
});

/* ---------- Protein og fett ---------- */
FIG.f_fett = () => F.bilde("fettsyrer", { alt: "To ruter med mat over to ruter med tegnede kjeder av fettsyrer" });
FIG.f_kropp = k => F.bilde("kroppogmat", { ...(k && { spor: k }), alt: "Et barn og seks sirkler med mat, med streker til deler av kroppen" });
FIG.f_mat = (...l) => kol(...l.map(x => F.mat(x, { b: 110 })));
// [navn, protein, fett, mettet fett] i gram per 100 g, avrundet fra Matvaretabellen
const PROT = [["kokt egg", 13, 11, 3], ["torsk", 17, 1, 0], ["laks", 20, 16, 2], ["makrell", 18, 24, 5], ["kyllingfilet", 23, 2, 0], ["kjøttdeig", 19, 13, 6], ["hvitost", 27, 27, 17], ["tofu", 13, 9, 1], ["kokte linser", 8, 1, 0], ["kokte kikerter", 7, 2, 0], ["kokte kidneybønner", 9, 1, 0], ["mandler", 21, 52, 4], ["peanøtter", 26, 49, 7], ["havregryn", 14, 7, 1], ["gulrot", 1, 0, 0], ["eple", 0, 0, 0], ["avokado", 2, 20, 3]];
const FETT = [["smør", 82, 52], ["kokosfett", 100, 92], ["rapsolje", 99, 7], ["olivenolje", 99, 14], ["hvitost", 27, 17], ["laks", 16, 2], ["makrell", 24, 5], ["mandler", 52, 4], ["valnøtter", 66, 5], ["avokado", 20, 3], ["kjøttdeig", 13, 6]];
const pfTab = (o, l, i) => F.tabell([["100 g", o], ...l.map(x => [x[0], x[i] + " g"])]);
const pfM = (n, r) => {
  if (n < 4) { const fett = n > 1 && r.sjanse(.45), L = fett ? FETT : PROT, i = fett ? 2 : 1, o = fett ? "mettet fett" : "protein"; let l, s; do { l = r.trekk(L, 4); s = [...l].sort((a, b) => b[i] - a[i]); } while (s[0][i] === s[1][i] || s[2][i] === s[3][i]); const m = r.sjanse(.6), x = m ? s[0] : s[3]; return { type: "valg", sp: `Les tabellen. Hvilken mat har **${m ? "mest" : "minst"} ${o}** i 100 g?`, fig: pfTab(o, l, i), svar: x[0], feil: l.filter(y => y !== x).map(y => y[0]), hint: `Finn det ${m ? "største" : "minste"} tallet i tabellen.`, losning: `**${stor1(x[0])}** har ${x[i]} g ${o} i 100 g.` }; }
  if (r.sjanse(.55)) { const [a, ga] = r.av([["torsk", 150], ["laks", 125], ["kyllingfilet", 120], ["kokte linser", 200], ["tofu", 150], ["kokte kidneybønner", 200], ["hvitost", 20], ["kokt egg", 50]]), p = PROT.find(x => x[0] === a)[1], v = Math.round(p * ga) / 100; return { type: "tall", sp: `100 g ${a} har omtrent **${p} g protein**. Hvor mye protein er det i **${ga} g**?`, svar: v, enhet: "g", hint: "Finn først ut hvor mye det er i 10 gram, eller i halvparten av 100 gram.", losning: `${p} : 100 · ${ga} = **${tall(v)} g protein**.` }; }
  const par = r.av([["smør", "rapsolje", 10, "stekingen"], ["smør", "avokado", 20, "brødskiva"], ["kokosfett", "olivenolje", 10, "wokpanna"], ["hvitost", "mandler", 20, "salaten"]]), A1 = FETT.find(x => x[0] === par[0]), B1 = FETT.find(x => x[0] === par[1]), v = Math.round((A1[2] - B1[2]) * par[2]) / 100; return { type: "tall", sp: `Kokken bytter **${par[2]} g ${par[0]}** med **${par[2]} g ${par[1]}** til ${par[3]}. Hvor mange gram **mindre mettet fett** blir det?`, fig: F.tabell([["100 g", "mettet fett"], [A1[0], A1[2] + " g"], [B1[0], B1[2] + " g"]]), svar: v, enhet: "g", hint: `${par[2]} g er ${par[2] === 10 ? "en tidel" : "en femdel"} av 100 g.`, losning: `Forskjellen i 100 g er ${A1[2]} − ${B1[2]} = ${A1[2] - B1[2]} g. I ${par[2]} g blir det **${tall(v)} g**.` }; };
const protK = kurvene(["mye protein, fra dyr", "mye protein, fra planter", "lite protein"], `
0 # egg=egg # Egg har omtrent 13 g protein i 100 g. # 12345
0 # laks=laks # Laks har omtrent 20 g protein i 100 g. # 12345
0 # torsk=torsk # Torsk er nesten bare protein og vann. # 12345
0 # kyllingfilet=kylling # Kylling har omtrent 23 g protein i 100 g. # 1234
0 # hvitost=hvitost # Ost er melk uten det meste av vannet. # 1234
0 # reinkjott=reinkjøtt # Reinkjøtt er magert og har mye protein og jern. # 2345
0 # cottagecheese=cottage cheese # Den er laget av melk. # 345
1 # linser=linser # Linser er belgvekster med både protein og fiber. # 12345
1 # kikerter=kikerter # Kikerter er belgvekster. # 12345
1 # kidneybonner=kidneybønner # Bønner er belgvekster. # 12345
1 # tofu=tofu # Tofu er laget av soyabønner. # 2345
1 # peanott=peanøtter # Peanøtter er egentlig en belgvekst. # 2345
1 # mandel=mandler # Mandler har mye protein og umettet fett. # 345
2 # agurk=agurk # Agurk er nesten bare vann. # 12345
2 # eple=eple # Eple har vann, fiber og sukker. # 1234
2 # smor=smør # Smør er nesten bare fett. # 12345
2 # rapsolje=rapsolje # Olje er bare fett. # 2345
2 # honning=honning # Honning er nesten bare sukker. # 2345
2 # potet=potet # Potet har mest stivelse og litt protein. # 45
`, { vis: bit, sp: "Hvor kommer proteinet fra? Sorter.", en: t => `Hva passer for **${t}**?`, alle: (k, i) => ["Velg alt som har mye protein og kommer fra **dyr**.", "Velg alt som har mye protein og kommer fra **planter**.", "Velg alt som har **lite protein**."][i], hint: "Fisk, egg, kjøtt og ost kommer fra dyr. Bønner, linser, kikerter og nøtter er planter." });
const fettK = kurvene(["mest umettet fett", "mest mettet fett"], `
0 # rapsolje=rapsolje # Bare 7 g av 100 g er mettet. # 12345
0 # olivenolje=olivenolje # Den er flytende og mest umettet. # 1234
0 # avokado=avokado # Omtrent 20 g fett i 100 g, og det meste er umettet. # 12345
0 # laks=laks # Fet fisk har mye umettet fett, også omega-3. # 12345
0 # makrell=makrell # Fet fisk har mye umettet fett. # 2345
0 # valnott=valnøtter # Nøtter har mye umettet fett. # 2345
0 # mandel=mandler # Nøtter har mye umettet fett. # 1234
0 # solsikkefro=solsikkefrø # Frø har mye umettet fett. # 345
1 # smor=smør # Mer enn halvparten er mettet fett. # 12345
1 # flote=fløte # Fett fra melk er mest mettet. # 12345
1 # hvitost=hvitost # Fett fra melk er mest mettet. # 1234
1 # romme=rømme # Fett fra melk er mest mettet. # 2345
1 # kokosfett # Det er fra en plante, men likevel nesten bare mettet. # 45
1 # fettkanten på bacon # Fettet er fast i kjøleskapet. # 2345
1 # iskrem med fløte # Fløte har mest mettet fett. # 345
`, { vis: bit, sp: "Hva slags fett er det mest av? Sorter.", en: t => `Hva slags fett er det mest av i **${t}**?`, alle: k => `Velg alt som har **${k}**.`, hint: "Er det flytende eller mykt i kjøleskapet, er det oftest umettet. Er det hardt, er det oftest mettet." });
const pfB = begreper(`
protein # stoff kroppen bruker til å bygge og reparere # 123
fett # stoff som gir mye energi på liten plass # 123
umettet fett # den typen det er mest av i oljer, nøtter og fet fisk # 1234
mettet fett # den typen det er mest av i smør, fløte og ost # 1234
belgvekster # bønner, linser, erter og kikerter # 123
omega-3 # umettet fett som hjernen og hjertet trenger, fra fet fisk # 2345
tofu # fast matvare laget av soyabønner # 2345
aminosyrer # små byggeklosser som protein er satt sammen av # 345
tahini # krem av malte sesamfrø # 345
vegetarianer # en som ikke spiser kjøtt og fisk # 1234
veganer # en som ikke spiser noe fra dyr # 2345
kolesterol # fettstoff i blodet # 45
hele nøtter # farlig for barn under tre år, for de kan sette seg i halsen # 345
`, "Tenk på hva kroppen bygger, og hva som er mykt eller hardt i kjøleskapet.");
const pfQ = lesQ(`
12 # Hva bruker kroppen protein til? # Bygge og reparere # Bare til å holde seg tørst|Farge på klærne dine|Lage vann til tårene og svetten # Muskler, hud, hår og blod bygges og repareres med protein. # Hva trenger en kropp som vokser?
12 # Hvilken mat fra planter har mye protein? # Linser # Agurk|Rapsolje ~ Olje er bare fett.|Honning rett fra bikuben # Linser, bønner og kikerter er belgvekster. # Hvilken er en belgvekst?
12 # Hva slags fett er flytende i flaska? # Olje # Smør|Fast margarin i pakke|Kokosfett som har stått kaldt # Oljer har mest umettet fett, og det holder seg flytende. # Hva kan du helle?
12 # Hva er tofu laget av? # Soyabønner # Fisk|Egg og hvetemel som er pisket|Reddiker # Soyabønner blir til soyamelk, som stivner til tofu. # Det er en belgvekst.
123 # Hvorfor trenger kroppen fett? # Til energi og for å ta opp noen vitaminer # Til ingenting ~ Kroppen kan ikke leve uten fett.|Bare for å holde maten blank på tallerkenen når den serveres|Til å lage bein og tenner av olje # Vitamin A, D, E og K løses i fett. Fett er også med i hver eneste celle. # Hva løses i fett, men ikke i vann?
123 # Hva er lurt å steke i til hverdags? # Rapsolje # Kokosfett ~ Det har mest mettet fett av alle.|Bare fløte|Smør, for det er alltid det beste for hjertet ~ Smør har mye mettet fett. Olje er et bedre valg til hverdags. # Rapsolje har lite mettet fett og mye umettet. # Hvilket fett er flytende og norskdyrket?
123 # Hvor mange ganger i uka anbefaler Helsedirektoratet fisk til middag? # To til tre # Aldri|Én gang i måneden, men da veldig mye|Hver dag i alle måltider # Minst én av gangene bør være fet fisk, som laks, makrell eller sild. # Det er mer enn én, men ikke hver dag.
123 # Hva er belgvekster? # Bønner, linser, erter og kikerter # Gulrot, potet og kålrot|Alle grønnsaker som vokser under jorda|Laks, sei og torsk # Frøene vokser i belger. De har protein og fiber på en gang. # Hva vokser i en belg?
234 # Hvorfor blir smør hardt i kjøleskapet mens olje holder seg flytende? # Mettet fett pakker seg tettere # Smør er laget av vann|Olja er varmere enn kjøleskapet|Oljeflaska er av glass og holder på varmen i flere uker # De rette kjedene i mettet fett ligger tett. De bøyde kjedene i umettet fett får ikke pakket seg. # Se på de rette og de bøyde kjedene. # f_fett
234 # Du er vegetarianer og vil ha protein i lunsjen. Hva passer? # Hummus på grovt brød # Kaviar|Loff med syltetøy ~ Det er mest stivelse og sukker.|Leverpostei og agurk på knekkebrød ~ Leverpostei er laget av kjøtt. # Hummus er laget av kikerter, og brødet gir også litt protein. # Hva er laget av belgvekster?
234 # Ris og bønner, hummus og pita, dal og chapati. Hva har rettene til felles? # Korn og belgvekster sammen # Alle har kjøtt|Alle er laget i Norge siden vikingtida|Alle er kalde # Korn og belgvekster har ulike byggeklosser av protein, så de utfyller hverandre. Mange kulturer har funnet ut dette. # Finn kornet i hver rett. Hva er det andre?
234 # Hvorfor blir du ofte mett lenge av egg eller bønner til frokost? # Protein metter godt # De er varme|De inneholder mest sukker, og sukker holder alle mette helt til kvelden|De veier mer enn andre # Protein brytes ned rolig. I bønner hjelper fiberen også. # Hva har egg og bønner mye av?
234 # Kan man få for lite protein i Norge? # Det er uvanlig når man spiser variert # Ja, alle trenger proteinpulver hver dag ~ Unge som spiser variert, trenger det ikke, heller ikke når de trener.|Nei, for vann har mye protein|Ja, alle som ikke spiser kjøtt til hvert måltid # Fisk, egg, melk, kjøtt, bønner, linser og korn gir til sammen mer enn nok for de fleste. # Hvor mange matvarer har protein?
345 # Du bytter smør med rapsolje i stekepanna. Hva oppnår du? # Mer umettet og mindre mettet fett # Mindre fett totalt ~ Olje har like mye fett, bare av en annen type.|Mer protein|Ingen fett i det hele tatt, siden olje er flytende # Rapsolje har 7 g mettet fett i 100 g, og smør har 52 g. Det er bra for hjertet. # Er det mengden eller typen fett som endrer seg?
345 # Vennen din tåler ikke egg. Hva kan gi protein i omeletten i stedet? # En kikertmelrøre eller tofu # Mer smør|Bare eggehvite ~ Allergi mot egg gjelder også hviten.|En dobbel porsjon paprika og agurk # Belgvekster gir protein uten egg. Bruk rene redskaper, så det ikke følger med egg. # Hvilke matvarer har protein, men ingen egg?
345 # Mandler har 52 g fett i 100 g. Er de et dårlig valg? # Nei, det meste er umettet # Ja, alt fett er like skadelig ~ Typen fett og hvor mye du spiser, betyr mye.|Ja, for nøtter er godteri|Nei, for mandler har ikke fett når de er usaltede # Nøtter har umettet fett, fiber og protein. En liten neve er passe. Den som er allergisk, må holde seg unna. # Hva slags fett er det i nøtter?
345 # Hvorfor er laks bra for både hjerne og hjerte? # Den har omega-3 # Den er rosa|Den har mye mettet fett|Den svømmer mot strømmen og er derfor sterkere enn annen mat # Omega-3 er umettet fett. Kroppen klarer ikke å lage nok selv. # Hva slags fett er det i fet fisk?
345 # Torsk og laks er begge fisk. Hva er den største forskjellen i næring? # Laksen har mye mer fett # Torsken har ikke protein|Laksen er en plante|Torsken har mye mer fett enn laksen har, siden den er hvit # Torsk har 1 g fett i 100 g, laks omtrent 16 g. Begge har mye protein. # Den ene kalles mager fisk, den andre fet fisk.
45 # Kokosfett blir reklamert for som sunt. Hva sier tallene: 92 g mettet fett i 100 g? # Det har mer mettet fett enn smør # Det er best for hjertet, siden det kommer fra en plante ~ Ikke alt fra planter er umettet.|Det har nesten bare umettet fett|Det er ikke fett # Smør har 52 g mettet fett i 100 g. Sjekk tallene, ikke bare hva reklamen sier. # Sammenlign 92 med 52.
45 # Klassen lager burger. Halvparten av kjøttdeigen byttes med bønner. Hva skjer? # Mer fiber og mindre mettet fett # Ikke noe protein igjen|Mer mettet fett|Burgeren blir laget av fisk og ikke lenger av kjøtt # Bønner har protein og fiber, men nesten ikke fett. Kjøttdeig har protein og jern, og en del mettet fett. # Hva har bønner som kjøtt ikke har?
45 # En matpakke har knekkebrød, agurk og eple. Hva kan gjøre den mer mettende? # Egg eller bønnesalat # Mer agurk|Et glass saft|To epler til og en ekstra pose med druer # Pakken har fiber og karbohydrater, men lite protein. # Hvilket næringsstoff er det lite av?
45 # Er kjøtt eller belgvekster best som protein? # Begge gir protein, og de har ulike fordeler # Bare kjøtt, for planter mangler protein|Bare belgvekster, for kjøtt gir ingen næring kroppen kan bruke|Ingen av dem # Kjøtt har jern og vitamin B12. Belgvekster har fiber, og gir oftest mindre klimagasser. Rådet er å variere og ikke spise for mye rødt kjøtt. # Må det finnes bare én vinner?
`);
const pfP = lesP(`
12 # Fisk, egg og bønner har mye protein # Agurk, eple og smør har mye protein
12 # Kroppen trenger fett # Kroppen trenger ikke fett i det hele tatt
12 # Olje har mest umettet fett # Olje har mest mettet fett
123 # Protein bygger og reparerer kroppen # Protein er det samme som sukker
123 # Smør har mye mettet fett # Smør har nesten bare umettet fett
123 # Tofu er laget av soyabønner # Tofu er laget av fisk
234 # Laks, makrell og sild er fet fisk # Torsk, sei og hyse er fet fisk
234 # Noen vitaminer trenger fett for å tas opp # Alle vitaminer tas opp best helt uten fett
234 # Vegetarmat kan gi nok protein # Vegetarmat har aldri protein
345 # Kokosfett har mye mettet fett # Kokosfett har nesten ikke mettet fett
345 # Omega-3 er umettet fett # Omega-3 er en slags sukker
345 # Korn og belgvekster utfyller hverandre # Korn og belgvekster kan aldri spises sammen
45 # Å bytte smør med olje endrer typen fett # Å bytte smør med olje fjerner alt fettet
45 # Et fettrikt matvalg kan være sunt # Alt med mye fett er usunt
`);
const pfB1 = trykkene("fettsyrer", `
123 # Trykk på ruta med mat som har mest **umettet** fett. # umettet # Se etter olje, avokado og fisk. # Oljer, nøtter, avokado og fet fisk har mest umettet fett.
123 # Trykk på ruta med mat som har mest **mettet** fett. # mettet # Se etter smør, fløte og ost. # Smør, fløte, ost og bacon har mest mettet fett.
234 # Hvilke kjeder pakker seg tett og blir til hardt fett? Trykk på dem. # rett # Er det lettest å stable rette pinner eller bøyde? # Rette kjeder ligger tett. Derfor er smør hardt i kjøleskapet.
234 # Hvilke kjeder holder olja flytende i kjøleskapet? Trykk på dem. # boyd # Prøv å stable bøyde greiner i hodet ditt. # Bøyde kjeder får ikke pakket seg, så olja renner.
345 # Du skal velge fett til hverdagsstekingen. Trykk på ruta du helst henter fra. # umettet # Hva anbefaler Helsedirektoratet mest av? # Rådet er å velge planteoljer og myk margarin framfor smør til hverdags.
`, {}, ["umettet", "mettet", "boyd", "rett"]);
const pfR = rekkene(`
123 # Fra bønneplante til hummus. Sett i rekkefølge. # Kikerten vokser i en belg|Kikertene tørkes|De bløtlegges og kokes|De moses med tahini og sitron|Hummusen smøres på brødet # Hva må gjøres før du kan mose dem?
234 # Sett maten fra minst til mest protein i 100 gram. # eple|kokte linser|kokt egg|kyllingfilet # Hvilken er nesten bare vann? # Eple 0 g, kokte linser 8 g, kokt egg 13 g og kyllingfilet 23 g.
345 # Sett fra minst til mest mettet fett i 100 gram. # rapsolje|olivenolje|smør|kokosfett # Hvilke er flytende? # Rapsolje 7 g, olivenolje 14 g, smør 52 g og kokosfett 92 g.
345 # Sett fra minst til mest fett i 100 gram. # torsk|kokt egg|laks|mandler # Hvilken er mager fisk? # Torsk 1 g, kokt egg omtrent 11 g, laks omtrent 16 g og mandler omtrent 52 g.
`);
const pfU = lista([
  ...[["123", "Hvilken kombinasjon gir både korn og belgvekster?", ["Ris og røde linser", "Pita og hummus", "Tortilla og bønner", "Grovt brød og kikertsalat", "Chapati og dal"], ["Ris og laks", "Potet og smør", "Agurk og rømme", "Egg og bacon", "Pasta og ost", "Banan og melk"], "Se etter ett korn og én belgvekst.", "Korn: ris, brød, pita, tortilla og pasta. Belgvekster: bønner, linser og kikerter."], ["234", "Hvilket bytte gir mindre mettet fett?", ["Smør til rapsolje", "Rømme til yoghurt naturell", "Bacon til makrell i tomat", "Fløte til melk i suppa", "Pølse til hummus"], ["Rapsolje til smør", "Torsk til bacon", "Yoghurt til fløte", "Avokado til smør", "Olivenolje til kokosfett"], "Finn ut hva som blir borte, og hva som kommer inn.", "Smør, fløte, bacon og kokosfett har mye mettet fett. Olje, fisk og belgvekster har lite."], ["345", "Hvilken lunsj gir protein uten noe fra dyr?", ["Bønnewrap med avokado", "Linsesuppe og grovt brød", "Nudler med tofu", "Kikertsalat med couscous", "Brød med peanøttsmør"], ["Omelett med spinat", "Laks på knekkebrød", "Yoghurt med bær", "Brød med hvitost", "Pannekaker med egg"], "Egg, melk, ost, kjøtt og fisk kommer fra dyr.", "Belgvekster, tofu og nøtter gir protein fra planter."]].map(([g, sp, ja, nei, hint, los]) => ({ g, f: (n, r) => { const j = r.av(ja); return { type: "valg", sp, svar: j, feil: r.trekk(nei, 3), hint, losning: `**${j}** er riktig. ${los}` }; } }))
]);
femte({
  id: "mh5-proteinfett", kap: "Mat for kroppen", navn: "Protein og fett", ikon: "🐟", om: "Byggeklosser fra fisk og bønner, og forskjellen på olje og smør.",
  forklar: () => [
    { t: "Kroppen din bygger om seg selv hele tiden: ny hud, nytt hår og sterkere muskler. Til det trenger den **protein**. Protein er som byggeklosser: Kroppen tar dem fra hverandre og bygger noe nytt.", f: F.bilde("kroppogmat", { navn: ["muskler", "blod", "bein"] }) },
    { t: "Protein finnes i mat fra **dyr**, som fisk, egg, melk og kjøtt. Det finnes også i mat fra **planter**, særlig i **belgvekster**: bønner, linser, erter og kikerter. De gir fiber på kjøpet.", f: kol(F.mat("egg", { b: 110, alt: "Egg" }), F.mat("torsk", { b: 110, alt: "Torsk" }), F.mat("kikerter", { b: 110, alt: "Kikerter" })) },
    { t: "Ris og bønner. Hummus og pita. Dal og chapati. Mange steder i verden setter folk **korn og belgvekster** sammen. De har litt ulike byggeklosser, så de utfyller hverandre.", f: kol(F.rett("dal", { b: 170, alt: "En skål med linsegryte" }), F.mat("pita", { b: 130, alt: "Pitabrød" })) },
    { t: "**Fett** gir mye energi på liten plass. Kroppen trenger fett i alle cellene og for å ta opp vitamin A, D, E og K. Det finnes to hovedtyper: **umettet** og **mettet**. Trykk på rutene, og se hvor de finnes.", f: F.bilde("fettsyrer", { utforsk: true }) },
    { t: "Et kjøkkentriks: Er fettet **flytende** i kjøleskapet, er det mest umettet. Er det **hardt**, er det mest mettet. Rådet er å velge umettet oftest, for det er bra for hjertet. Smør er lov, men rapsolje er et bedre hverdagsvalg.", f: kol(F.mat("rapsolje", { b: 140, alt: "En flaske rapsolje" }), F.mat("smor", { b: 140, alt: "En smørpakke" })) },
    { t: "Fet fisk som laks, makrell og sild har **omega-3**. Det er umettet fett som hjernen, synet og hjertet trenger. Rådet er fisk til middag to til tre ganger i uka. Makrell i tomat på brødskiva er også fet fisk.", f: kol(F.mat("laks", { b: 140, alt: "Laks" }), F.mat("makrell", { b: 140, alt: "Makrell" })) },
    { t: "Lag **hummus**: protein fra kikerter og umettet fett fra olje og sesam. Smak til med sitron og salt. Er du allergisk mot sesam, bytter du tahini med yoghurt eller en ekstra skje olje.", f: F.oppskrift({ tittel: "Hummus", porsjoner: 6, tid: "15 min", voksen: "med stavmikseren", bilde: F.mat("hummus", { b: 150, alt: "En skål hummus" }), ting: [[2, "bokser", "kikerter (à ca. 400 g)"], [1, "ss", "tahini (malte sesamfrø)"], [0.5, "", "sitron, saften"], [1, "", "hvitløksfedd"], [4, "ss", "raps- eller olivenolje"], [4, "ss", "kaldt vann"], [0.5, "ts", "salt"], [1, "krm", "spisskummen"]], utstyr: ["dørslag", "høy bolle", "stavmikser", "teskje til å smake med"], steg: ["Hell kikertene i et dørslag, og skyll dem i kaldt vann.", "Ha kikerter, tahini, sitronsaft, hvitløk og vann i en høy bolle.", "Kjør med stavmikser sammen med en voksen. Hold den helt nede, så det ikke spruter. **Trekk ut støpselet** før noen skraper av kniven.", "Hell i olja litt om gangen til hummusen er glatt.", "Smak til med salt, spisskummen og mer sitron. Server med gulrotstaver og grovt brød."], tips: "Holder seg 2–4 dager i tett boks i kjøleskapet. Uten mikser kan du mose med gaffel. Da blir den grovere, men like god." }) }
  ],
  oppgave: blanding(["vvspoqqPtmu", "vswpohqqPtmur", "sfWwohmqqPtur", "fWphmmqqPrut", "fWpmmqqqPru"], { v: protK.v, s: protK.s, f: protK.f, w: fettK.v, W: fettK.s, p: pfB.p, o: pfB.o, h: pfB.h, t: pfB1, m: pfM, r: pfR, u: pfU, q: spm(pfQ, "Tenk på hva kroppen bygger med, og hva som er hardt eller flytende i kjøleskapet."), P: sanne(pfP, "Tenk på hvor maten kommer fra, og hva slags fett den har.") })
});

/* ---------- Tallerkenmodellen og andre kostmodeller ---------- */
FIG.m_sirkel = k => F.bilde("matsirkel", { ...(k && { spor: k }), alt: "En sirkel delt i felter med mat, med et vannglass i midten" });
FIG.m_tall = () => F.bilde("tallerkener", { alt: "Tre tallerkener med ulike middager" });
FIG.m_mat = (...l) => kol(...l.map(x => F.mat(x, { b: 110 })));
const DELER = ["grønnsaker, frukt og bær", "korn eller potet", "proteinrik mat"];
const modK = kurvene(DELER, `
0 # brokkoli=brokkoli # Brokkoli er en grønnsak. # 123
0 # tomat=tomat # Tomat hører til i den store, grønne halvdelen. # 123
0 # gulrot=gulrot # En gulrot er én porsjon. # 1234
0 # blabaer=blåbær # Bær teller med i halvdelen. # 1234
0 # paprika=paprika # Paprika er en grønnsak med mye vitamin C. # 123
0 # sukkererter=sukkererter # Sukkererter spises med belgen og regnes som grønnsak. # 45
0 # hodekal=hodekål # Kål er en billig norsk grønnsak. # 2345
0 # tomatsaus av hermetiske tomater # Grønnsaker på boks teller også. # 345
0 # frosne erter og mais # Frosne grønnsaker er like gode som ferske. # 2345
1 # potet=potet # Potet hører til sammen med kornet, og ikke i den grønne halvdelen. # 12345
1 # fullkornsris=fullkornsris # Ris er korn. # 1234
1 # fullkornspasta=fullkornspasta # Pasta er laget av korn. # 1234
1 # grovbrod=grovt brød # Brød er laget av korn. # 123
1 # tortilla=grov tortilla # Tortilla er laget av mais eller hvete. # 2345
1 # couscous=couscous # Couscous er laget av hvete. # 2345
1 # byggryn=byggryn # Bygg er korn og passer godt i suppe og salat. # 345
2 # laks=laks # Fisk er proteinrik. # 123
2 # egg=egg # Egg er proteinrikt. # 123
2 # linser=linser # Linser er belgvekster med mye protein. # 2345
2 # kidneybonner=bønner # Bønner er belgvekster med mye protein. # 1234
2 # kyllingfilet=kylling # Kylling er proteinrik. # 123
2 # tofu=tofu # Tofu er laget av soyabønner. # 2345
2 # cottagecheese=cottage cheese # Meieriprodukter kan også være den proteinrike delen. # 345
2 # makrell=makrell # Makrell er fet fisk. # 2345
`, { vis: bit, sp: "Hvor på tallerkenen hører maten til? Sorter.", en: t => `Hvor på tallerkenmodellen hører **${t}** til?`, alle: k => `Velg alt som hører til i delen **${k}**.`, hint: "Potet hører sammen med kornet. Bønner og linser hører sammen med fisk, egg og kjøtt." });
// Middager: rett, hva den har av de tre delene, og et godt forslag til det som mangler
const MIDD = R(`
123 # Fiskepinner og kokte poteter # 1|2 # Revet gulrot og erter
123 # Pasta med tomatsaus og grønnsaker # 0|1 # Linser i sausen
123 # Omelett med spinat og tomat # 0|2 # En skive grovt brød
123 # Kylling og ris # 1|2 # Wokede grønnsaker
1234 # Laks og brokkoli # 0|2 # Kokte poteter
1234 # Grønnsakssuppe med gulrot og kålrot # 0 # Bønner i suppa og grovt brød
234 # Pannekaker med skinke # 1|2 # Råkost av kål og eple
234 # Risgrøt med kanel # 1 # Grønnsaksstaver, og egg eller fisk på brødskive
234 # Taco med kjøttdeig og lefse # 1|2 # Mye salat, mais og tomat
345 # Wok med grønnsaker og tofu # 0|2 # Nudler eller fullkornsris
345 # Pita med hummus # 1|2 # Agurk, tomat og salat
345 # Bakt potet med smør # 1 # Bønner i tomatsaus og en stor salat
345 # Salat med tomat, agurk og melon # 0 # Kikerter og byggryn
45 # Fiskesuppe med mest fløte og fisk # 2 # Mange grønnsaker og et stykke grovt brød
`);
const modH = (n, r) => { const [, rett, har, fors] = r.av(MIDD.filter(x => x[0].includes(n))), h = D(har).map(Number), mangler = [0, 1, 2].filter(i => !h.includes(i));
  if (n < 4 || r.sjanse(.4)) return { type: "flervalg", sp: `**${rett}**\n\nHvilke deler av tallerkenmodellen mangler?`, riktige: mangler.map(i => DELER[i]), feil: h.map(i => DELER[i]), hint: "Finn fram alle tre: noe grønt, noe av korn eller potet, og noe med protein.", losning: `Her mangler **${og(mangler.map(i => DELER[i]))}**. Et godt forslag: ${liten1(fors)}.` };
  const f = MIDD.filter(x => { const m = [0, 1, 2].filter(i => !D(x[2]).map(Number).includes(i)); return x[1] !== rett && !mangler.every(i => m.includes(i)); }).map(x => x[3]); return { type: "valg", sp: `**${rett}**\n\nHva gjør måltidet mest likt tallerkenmodellen?`, svar: fors, feil: r.trekk([...new Set(f)], 3), hint: "Finn ut hvilke av de tre delene som mangler først.", losning: `Måltidet mangler ${og(mangler.map(i => DELER[i]))}. **${fors}** fyller det som mangler.` }; };
const PORSJ = [["1 gulrot", 1], ["1 lite eple", 1], ["1 liten banan", 1], ["½ appelsin", 1], ["7 cherrytomater", 1], ["5 jordbær", 1], ["20 bringebær", 1], ["3 buketter brokkoli", 1], ["1 dl juice", 1], ["2 små epler", 2], ["14 cherrytomater", 2], ["10 jordbær", 2], ["1 appelsin", 2], ["2 kokte poteter", 0], ["en neve rosiner", 0]];
const modP = (n, r) => { const k = n < 3 ? 3 : n < 5 ? 4 : 5, u = PORSJ.filter((x, i) => n > 2 || i < 9), l = r.trekk(u, k), s = l.reduce((a, x) => a + x[1], 0);
  if (n > 3 && r.sjanse(.5)) { const v = l.filter(x => x[1]), sum = v.reduce((a, x) => a + x[1], 0); if (sum < 5 && sum > 0) return { type: "tall", sp: `Rådet er minst **5 porsjoner** frukt, bær og grønnsaker om dagen. Én porsjon er 100 g. Så langt i dag:\n\n${v.map(x => "• " + x[0]).join("\n")}\n\nHvor mange **gram** mangler for å nå 5 porsjoner?`, svar: (5 - sum) * 100, enhet: "g", hint: "Tell porsjonene først. Gang det som mangler, med 100.", losning: `${v.map(x => `${x[0]}: ${x[1]}`).join("\n")}\nTil sammen ${sum}. Det mangler ${5 - sum} ${5 - sum === 1 ? "porsjon" : "porsjoner"}, altså **${(5 - sum) * 100} g**.` }; }
  return { type: "tall", sp: `Hvor mange porsjoner frukt, bær og grønnsaker er dette til sammen?\n\n${l.map(x => "• " + x[0]).join("\n")}`, svar: s, enhet: s === 1 ? "porsjon" : "porsjoner", hint: n < 3 ? "Én liten frukt eller én gulrot er én porsjon." : "7 cherrytomater eller 5 jordbær er én porsjon. Potet og tørket frukt teller ikke.", losning: `${l.map(x => `${x[0]}: ${x[1]}`).join("\n")}\nTil sammen **${s}**.` }; };
const modQ = lesQ(`
12 # Hvor stor del av tallerkenen bør være grønnsaker, frukt og bær? # Halvparten # En firedel ~ Så mye er det av korn og av protein.|En tidel|Hele tallerkenen, hver eneste dag # Halvparten grønt, en firedel korn eller potet og en firedel protein. # Det er den største delen.
12 # Hvor hører poteten til i tallerkenmodellen? # Sammen med korn # Sammen med grønnsakene ~ Potet har mye stivelse, så den hører til hos kornet.|Sammen med fisk og egg|Den er ikke lov å ha på tallerkenen # Potet gir energi fra stivelse, akkurat som ris, pasta og brød. # Hvilket næringsstoff har poteten mest av?
12 # Hva er den beste drikken når du er tørst? # Vann # Saft|Brus uten kullsyre|Eplejuice til alle måltidene # «Drikk vann!» er ett av de sju kostrådene. # Se i midten av matsirkelen. # m_sirkel
12 # Hva viser de tre tallerkenene? # At mye ulik mat passer i modellen # At bare laks er sunt|At alle må spise det samme|At maten må være norsk for at tallerkenen skal være riktig # Laks og poteter, dal med ris og bønner med tortilla har alle grønt, korn eller potet og protein. # Se om du finner de tre delene på hver tallerken. # m_tall
123 # Hva er en kostmodell? # En enkel tegning som viser gode mengder # En person som viser fram klær|En regel med straff hvis du bryter den|En oppskrift på middag for hver dag i året # Modellen hjelper deg å velge, men den bestemmer ikke akkurat hva du skal spise. # Hva er et modellfly i forhold til et ekte fly?
123 # Lapskaus er alt blandet i én gryte. Kan tallerkenmodellen brukes? # Ja, tenk på hva som er i gryta # Nei, modellen gjelder bare mat som ligger hver for seg|Nei, lapskaus er ikke mat|Ja, men bare hvis lapskausen sorteres med gaffel # Se etter nok grønnsaker, poteter og litt kjøtt eller bønner. # Hva er retten laget av?
123 # Du er ikke glad i brokkoli. Hva kan du gjøre? # Velge en annen grønnsak # La den grønne halvdelen stå tom resten av livet|Spise bare potet ~ Potet er i en annen del.|Bytte den med saft # Modellen sier «grønnsaker, frukt og bær», ikke hvilke. Det finnes hundrevis å velge i. # Er brokkoli den eneste grønnsaken?
123 # Hvor mange porsjoner frukt, bær og grønnsaker anbefales om dagen? # Minst fem # Nøyaktig én|Høyst to|Minst femti små porsjoner # Minst fem, og gjerne åtte. Én porsjon er omtrent 100 gram når du er over ti år. # Rådet kalles ofte det samme som antall fingre på én hånd.
234 # Hvilken av disse teller **ikke** som en porsjon frukt eller grønt? # En kokt potet # En gulrot|Frosne erter og mais i en liten bolle|Hermetiske tomater # Potet er sunt, men regnes sammen med korn. Frossent og hermetisk grønt teller. # Hvilken har mest stivelse?
234 # Må hvert eneste måltid se ut som tallerkenmodellen? # Nei, det er helheten som teller # Ja, ellers virker ikke maten|Ja, også når du bare spiser en gulrot på vei hjem fra skolen|Nei, modellen gjelder bare i helgene # Hva du spiser over dager og uker, betyr mest. Er frokosten uten grønt, kan du ta mer til middag. # Spiser vi likt hele uka?
234 # Hvorfor er den grønne delen størst? # Den gir vitaminer, mineraler og fiber # Grønt er den vakreste fargen|Den er dyrest og bør derfor få mest plass|Den har mest protein # Grønnsaker og frukt gir mye næring, og mange spiser for lite av dem. # Hva har grønnsaker mye av?
234 # Hva er mest bærekraftig og i tråd med kostrådene? # Mer belgvekster og fisk, mindre rødt kjøtt # Mer bacon og mindre bønner|Bare mat som er fløyet langt|Å kjøpe dobbelt så mye mat, så alle er sikre på å ha nok # Å dyrke belgvekster gir lite klimagasser, og rådet er å velge fisk, bønner og linser oftere enn rødt kjøtt. # Hvilke råvarer er bra for både kropp og klima?
234 # Matsirkelen har flere felter enn tallerkenmodellen. Hva passer den best til? # Å tenke på hele dagen # Å måle temperaturen på maten|Å bestemme hvor stor tallerkenen bør være på restaurant|Å finne prisen # Matsirkelen har med melk, olje og nøtter også, som du får i løpet av dagen. # Hvilke felter mangler på en middagstallerken? # m_sirkel
345 # En gammel plakat viser tallerkenen delt i tre like deler. Hva er nytt nå? # Den grønne delen er blitt større # Kornet er tatt helt bort|Proteinet skal fylle halve tallerkenen|Det er ingen forskjell på en tredel og en halv # Nå er rådet halvparten grønt. Forskning gjør at råd av og til endres. # Hva er størst, en tredel eller en halv?
345 # To venner lager middag. Den ene er vegetarianer, den andre er vant til fisk. Hvilken plan passer best? # Tacobord med både bønner og fisk # Bare laks, så kan vegetarianeren spise potet|To helt ulike middager i to rom|Bare salatblader til begge, så ingen får protein # Med et bord der alle velger, kan begge få alle tre delene. # Hvordan kan begge få protein?
345 # Hvilken lunsj er nærmest tallerkenmodellen? # Grovt brød, egg, paprika og eple # Loff med syltetøy og et glass saft|To bananer og en juice med ekstra mye fruktkjøtt|Skinke på en hvit bagett # Brød er korn, egg er protein, og paprika og eple er den grønne delen. # Let etter alle tre delene.
345 # Hva er en svakhet ved tallerkenmodellen? # Den viser ikke hvor godt maten er laget # Den er for vanskelig til at noen kan huske den|Den gjelder bare i Norge|Den sier at alle må spise fisk # Den viser mengder, men ikke salt, sukker eller type fett. Da hjelper Nøkkelhullet og innholdet på pakken. # Hva kan du ikke se på en tegning av en tallerken?
345 # Hvorfor er det greit at tallerkener ser ulike ut rundt i verden? # Samme næring finnes i mye ulik mat # Fordi modellen bare gjelder for noen folk|Fordi mat ikke har næring i andre land|Fordi alle land har akkurat de samme råvarene hele året # Korn kan være ris, mais, hvete eller teff. Protein kan være fisk, linser eller kjøtt. # Hva kan være kornet i India, i Mexico og i Etiopia?
45 # En familie vil spise mer bærekraftig, men ingen vil bytte alt på en gang. Hva er en god start? # Bytte halve kjøttdeigen med linser i sausen # Kaste alt kjøttet i fryseren ~ Å kaste mat er dårlig for klimaet.|Slutte å spise middag på hverdager|Kjøpe nye tallerkener som er mye mindre # Små bytter er lette å fortsette med, og retten er fortsatt kjent. # Hvilket forslag klarer man å gjøre hver uke?
45 # Du har 300 gram mat på tallerkenen. Hvor mye bør være grønt etter modellen? # Omtrent 150 g # Omtrent 75 g ~ Det er en firedel.|Omtrent 100 g ~ Det er en tredel.|Omtrent 300 g # Halvparten av 300 er 150. Modellen handler egentlig om plass på tallerkenen, så dette er et omtrentlig tall. # Hva er halvparten av 300?
45 # En pizza med tykk bunn har ost, skinke og litt tomatsaus. Hvordan får du den nærmere modellen uten å droppe pizza? # Grov, tynnere bunn og mye grønnsaker # Dobbelt med ost og skinke|Kutte den i flere og mye mindre biter|Fjerne tomatsausen # Du kan endre deler av en rett du liker. Salat ved siden av hjelper også. # Hvilken del av modellen er det for lite av?
45 # En app gir hver matvare grønn eller rød farge. En avokado ble rød fordi den har mye fett. Hva er problemet? # Appen ser bare på én ting # Avokado er en rød frukt|Alle apper tar alltid feil|Avokado har ikke fett, så appen må ha målt noe helt annet # Fettet i avokado er mest umettet, og den har fiber. En modell som ser på bare ett tall, kan bomme. # Hva slags fett er det i avokado?
`);
const modP2 = lesP(`
12 # Halve tallerkenen bør være grønt, frukt og bær # Halve tallerkenen bør være kjøtt
12 # Potet hører sammen med korn # Potet hører sammen med fisk
12 # Vann er den beste tørstedrikken # Saft er den beste tørstedrikken
123 # Bønner kan være den proteinrike delen # Bønner kan bare være pynt
123 # Frosne grønnsaker teller med # Bare ferske grønnsaker teller
123 # En gulrot er omtrent én porsjon # Du må spise fem gulrøtter for å få én porsjon
234 # Modellen passer for gryteretter også # Modellen gjelder bare når maten ligger hver for seg
234 # Det du spiser over tid, teller mest # Ett måltid bestemmer om du spiser sunt
234 # Fisk, bønner og linser anbefales oftere enn rødt kjøtt # Rødt kjøtt anbefales oftere enn fisk og bønner
345 # Kostråd kan endres når vi vet mer # Kostråd kan aldri endres
345 # Mat fra mange kulturer passer i modellen # Bare norsk mat passer i modellen
45 # En modell er en forenkling # En modell viser alt om maten
45 # Tallerkenmodellen viser ikke hvor mye salt det er i maten # Tallerkenmodellen viser nøyaktig hvor mye salt det er
`);
const modT = trykkene("matsirkel", `
12 # Trykk på det største feltet i matsirkelen. # gront # Se etter grønnsaker, frukt og bær. # Mest av maten bør være fra planter.
12 # Hvor står drikken du bør velge når du er tørst? Trykk der. # vann # Se i midten. # Vann står i midten fordi vi trenger det til alle måltider.
123 # Trykk på feltet der **poteten** hører til. # korn # Poteten bor sammen med brødet. # Potet og korn gir stivelse.
123 # Trykk på feltet der **linser** hører til. # protein # De har mye av det samme som fisk og egg. # Belgvekster er proteinrike.
234 # Trykk på feltet der **yoghurt** hører til. # meieri # Hva er yoghurt laget av? # Melk, yoghurt og ost gir blant annet kalsium og jod.
234 # Trykk på feltet som er minst, men likevel viktig. # fett # Du trenger bare litt olje og en liten neve nøtter. # Olje og nøtter gir umettet fett.
345 # Frokosten er grovt brød med makrell i tomat. Trykk på **to** felter den dekker best. # korn|protein # Hva er brødet, og hva er fisken? # Brødet er korn, og makrellen er proteinrik. Litt tomat er med også, men mest smak.
345 # Lunsjen er havregrøt med melk og eple. Trykk på **tre** felter. # korn|meieri|gront # Ta én ingrediens om gangen. # Havre er korn, melk er meieri, og eple er frukt.
`, {}, ["gront", "korn", "meieri", "protein", "fett", "vann"]);
const modS = (n, r) => { const [navn, k] = r.av([["poteter", "potet"], ["fullkornsris", "ris"], ["fullkornspasta", "pasta"], ["grovt brød", "brod"]]), [pn, p] = r.av([["laks", "laks"], ["bønner", "bonner"], ["egg", "egg"], ["kylling", "kylling"]]); return { type: "sim", sp: `På kjøkkenbenken ligger ${navn} og ${pn}. Bygg ferdig tallerkenen etter tallerkenmodellen: alle tre delene, og riktig plass til det grønne.`, sim: "tallerkenbygger", start: { gront: "ingen", korn: k, protein: p, del: "kvart" }, maal: { gront: [50, 50], grupper: [3, 3] }, riktige: { gront: r.av(["salat", "brokkoli", "gulrot", "erter"]), del: "halv" }, hint: "Velg en grønnsak. Hvor stor del av tallerkenen skal den ha?", losning: "Velg en grønnsak, og gi den **halve tallerkenen**. Resten deles likt mellom korn eller potet og proteinrik mat." }; };
const modB = begreper(`
kostråd # råd fra myndighetene om hva som er bra å spise # 123
tallerkenmodellen # viser hvor mye plass hver matgruppe bør få # 123
matsirkelen # viser hva du bør få i deg i løpet av en dag # 123
porsjon frukt eller grønt # omtrent 100 g når du er over ti år # 2345
variert # mange ulike slags mat i løpet av uka # 1234
bærekraftig # noe som ikke bruker opp jorda for dem som kommer etter oss # 2345
planterik # mye mat fra planter, som korn, bønner og grønnsaker # 2345
Helsedirektoratet # gir de norske kostrådene # 345
forenkling # en tegning eller regel som utelater detaljer # 45
rødt kjøtt # kjøtt fra storfe, sau, geit og svin # 345
`, "Tenk på hva som er en tegning, hva som er et råd, og hva som er mat.");
const modR = rekkene(`
123 # Slik planlegger du en middag med tallerkenmodellen. Sett i rekkefølge. # Se hva du har i kjøleskapet|Velg grønnsaker til halve tallerkenen|Velg korn eller potet|Velg noe proteinrikt|Lag mat og smak til # Hva er lurt å gjøre før du velger?
234 # Sett feltene på tallerkenen fra minst til størst for denne middagen: 50 g bønner, 70 g ris og 150 g grønnsaker. # bønner|ris|grønnsaker # Se på tallene.
345 # Sett middagene fra minst til mest lik tallerkenmodellen. # Bare hvit loff|Loff med hvitost|Grovt brød med egg og litt agurk|Grovt brød med egg og en stor salat # Hvor mange deler har hver, og hvor mye grønt? # Først én del, så to, så alle tre med lite grønt, og til slutt alle tre med mye grønt.
`);
femte({
  id: "mh5-modeller", kap: "Mat for kroppen", navn: "Tallerkenmodellen og matsirkelen", ikon: "🍽️", om: "Halvparten grønt, en firedel korn eller potet og en firedel protein.",
  forklar: () => [
    { t: "Hvor mye av hver mat er passe? Det kan være vanskelig å huske gram. Derfor finnes **modeller**: enkle tegninger som viser det på et blikk. Den vanligste er **tallerkenmodellen**. Den har tre deler.", f: F.sektor([["grønt og frukt", 50, "gronn"], ["korn eller potet", 25, "gul"], ["proteinrikt", 25, "rosa"]]) },
    { t: "Bygg en tallerken selv. Velg noe til hver del, og prøv med **en firedel** og **halve tallerkenen** grønt. Når er den i balanse? Finn to ulike tallerkener du har lyst på.", f: F.sim("tallerkenbygger", { gront: "ingen", korn: "potet", protein: "laks", del: "kvart" }) },
    { t: "Modellen passer til mat fra hele verden. Laks med poteter, dal med ris og bønner med tortilla ser helt ulike ut. Men alle tre har noe grønt, noe av korn eller potet og noe med protein.", f: F.bilde("tallerkener", { navn: true }) },
    { t: "**Matsirkelen** viser hele dagen. Den har med melk, olje, nøtter og vann også. Hva spiser du ofte, og hva finner du ikke i sirkelen? Godteri og brus er ikke med, for det er ikke noe vi trenger hver dag.", f: F.bilde("matsirkel", { navn: true }) },
    { t: "Rådet er minst **fem porsjoner** frukt, bær og grønnsaker om dagen, og gjerne åtte. Når du er over ti år, er én porsjon omtrent **100 gram**: en gulrot, sju cherrytomater eller en halv appelsin. Potet teller ikke her. Den bor sammen med kornet.", f: kol(F.mat("gulrot", { b: 110, alt: "En gulrot" }), F.mat("appelsin", { b: 110, alt: "Appelsin" }), F.mat("bringebaer", { b: 110, alt: "Bringebær" })) },
    { t: "En modell er en **forenkling**. Er alt blandet i ei gryte, tenker du på hva som er *i* gryta. Er ett måltid uten grønt, tar du mer senere. Og **bærekraftig** blir det når planter får mest plass og fisk, bønner og linser kommer oftere enn rødt kjøtt.", f: F.rett("gryterett", { b: 180, alt: "En gryterett" }) },
    { t: "Sett tallerkenmodellen på bordet: grove tortillaer, bønner og masse grønt. Alle fyller sin egen, så den passer for vegetarianere også. Prøv å få halve tortillaen full av grønnsaker. Tåler noen ikke hvete, bruker dere maistortilla.", f: F.oppskrift({ tittel: "Bønnetortilla med kål og gulrot", porsjoner: 4, tid: "30 min", voksen: "ved komfyren og med kniven", bilde: F.rett("taco", { b: 150, alt: "Fylte tortillaer" }), ting: [[8, "", "små, grove tortillaer"], [1, "", "løk"], [1, "ss", "rapsolje"], [2, "bokser", "kidneybønner eller svarte bønner"], [1, "boks", "hakkede tomater"], [2, "ts", "malt spisskummen"], [0.5, "ts", "salt"], "Grønt", [0.25, "", "hodekål"], [2, "", "gulrøtter"], [2, "dl", "mais"], [1, "", "lime"], [2, "dl", "yoghurt naturell"]], utstyr: ["stekepanne", "dørslag", "rivjern", "kniv og skjærefjøl"], steg: ["Finhakk løken, og fres den blank i olja.", "Skyll bønnene i dørslaget. Ha bønner, tomater og spisskummen i panna, og la det småkoke i 10 minutter.", "Snitt kålen tynt, og riv gulrøttene. Bland med mais og limesaft.", "Mos litt av bønnene med en gaffel, så blir fyllet kremet. Smak til med salt.", "Varm tortillaene. Fyll dem med mest grønt, så bønner og en skje yoghurt."], tips: "Rester av bønnefyllet blir en god suppe neste dag. Spe med buljong og kok opp." }) }
  ],
  oppgave: blanding(["vvsqqPtthBk", "vsfqqPthhkBr", "fsqqPthhkBrS", "fqqqPthhkkBS", "qqqPtBhhkkrS"], { v: modK.v, s: modK.s, f: modK.f, h: modH, k: modP, q: spm(modQ, "Tenk på de tre delene: grønt, korn eller potet, og protein."), P: sanne(modP2, "Tenk på tallerkenen med de tre delene."), t: modT, S: modS, B: (n, r) => r.av([modB.p, modB.o, modB.h])(n, r), r: modR })
});
}
